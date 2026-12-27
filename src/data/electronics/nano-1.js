// Nanoelectronics, part 1: wave packets, wells, tunnelling, Fermi statistics, density of states. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const NANO_WAVES = [
lesson('na-paket', 'na-gelombang', 'Elektron sebagai paket gelombang ¦ The electron as a wave packet', 'Kecepatannya kemiringan pita, massanya kelengkungannya, dan ukurannya nggak bisa dijaga tetap kecil. ¦ Its velocity is the slope of the band, its mass the curvature, and its size cannot be kept small.', String.raw`
. Di transistor 1990-an elektron boleh dianggap bola kecil. Di kanal sepanjang 20 nm nggak lagi: panjang gelombangnya sudah sebanding dengan divaisnya. ¦ In a transistor of the 1990s an electron could pass for a small ball. In a 20 nm channel it no longer can: its wavelength is comparable to the device.
. Yang perlu diingat dari [kuantum](#/quantum/lessons/ku-paket): gelombang $e^{i(kx-\omega t)}$ punya momentum $\hbar k$ dan energi $\hbar\omega$. Di kristal hubungan $E(k)$-nya bukan lagi $\frac{\hbar^2k^2}{2m_0}$, melainkan pita. Di dekat dasar pita $E = \frac{\hbar^2k^2}{2m^*}$ dengan **massa efektif** $m^*$. ¦ What to remember from [quantum physics](#/quantum/lessons/ku-paket): a wave $e^{i(kx-\omega t)}$ has momentum $\hbar k$ and energy $\hbar\omega$. In a crystal $E(k)$ is no longer $\frac{\hbar^2k^2}{2m_0}$ but a band. Near its bottom $E = \frac{\hbar^2k^2}{2m^*}$, with an **effective mass** $m^*$.
. Dua angka untuk seluruh mata kuliah ini: $\frac{\hbar^2}{2m_0} = 0.0381$ eV·nm² dan $kT = 25.85$ meV (300 K). ¦ Two numbers for the whole course: $\frac{\hbar^2}{2m_0} = 0.0381$ eV·nm² and $kT = 25.85$ meV (300 K).
# Kecepatan dan massa ¦ Velocity and mass
{! Puncak paket gelombang bergerak dengan $v = \frac1\hbar\frac{dE}{dk}$, dan di bawah gaya $F$ berlaku $\hbar\frac{dk}{dt} = F$, jadi $\frac{1}{m^*} = \frac{1}{\hbar^2}\frac{d^2E}{dk^2}$. ¦ The peak of a wave packet moves at $v = \frac1\hbar\frac{dE}{dk}$, and under a force $F$ it obeys $\hbar\frac{dk}{dt} = F$, so $\frac{1}{m^*} = \frac{1}{\hbar^2}\frac{d^2E}{dk^2}$.
. **Asumsi:** paketnya sempit di $k$ (jauh lebih lebar dari satu sel kristal), dan gayanya berubah pelan. ¦ **Assumption:** the packet is narrow in $k$ (much wider than one crystal cell), and the force varies slowly.
. $\psi = \int A(k)e^{i(kx - E(k)t/\hbar)}dk$ besar hanya kalau fasenya diam terhadap $k$: $x - \frac{t}{\hbar}\frac{dE}{dk} = 0$. Lalu kerja per detik $Fv = \frac{dE}{dt} = \frac{dE}{dk}\frac{dk}{dt} = \hbar v\frac{dk}{dt}$. Bagi $v$. Turunkan $v$: ¦ $\psi = \int A(k)e^{i(kx - E(k)t/\hbar)}dk$ is large only where the phase is stationary in $k$: $x - \frac{t}{\hbar}\frac{dE}{dk} = 0$. The power is $Fv = \frac{dE}{dt} = \frac{dE}{dk}\frac{dk}{dt} = \hbar v\frac{dk}{dt}$. Divide by $v$. Differentiate $v$:
= \frac{dv}{dt} = \frac1\hbar\frac{d^2E}{dk^2}\frac{dk}{dt} = \frac{1}{\hbar^2}\frac{d^2E}{dk^2}F \qquad\blacksquare
. Semua pengaruh jutaan atom kristal tersembunyi di satu angka: 0.067 $m_0$ di GaAs, 0.19 $m_0$ (melintang) di silikon. ¦ The influence of millions of atoms hides in one number: 0.067 $m_0$ in GaAs, 0.19 $m_0$ (transverse) in silicon.
. **Batas berlakunya:** jauh dari dasar pita kelengkungannya berubah, bahkan jadi negatif. ¦ **Where it stops:** far from the bottom of the band the curvature changes and even turns negative.
}
# Melebar sambil jalan ¦ Spreading on the way
{! Paket Gauss dengan simpangan baku $\sigma_0$ melebar menjadi $\sigma(t) = \sigma_0\sqrt{1 + \left(\frac{\hbar t}{2m^*\sigma_0^2}\right)^2}$. ¦ A Gaussian packet of standard deviation $\sigma_0$ spreads to $\sigma(t) = \sigma_0\sqrt{1 + \left(\frac{\hbar t}{2m^*\sigma_0^2}\right)^2}$.
. **Asumsi:** pita parabola, nggak ada gaya, paket awal berketidakpastian minimum ($\sigma_x\sigma_k = \frac12$). ¦ **Assumption:** a parabolic band, no force, an initial packet of minimum uncertainty ($\sigma_x\sigma_k = \frac12$).
. $x(t) = x_0 + \frac{\hbar k}{m^*}t$ berlaku untuk operatornya. Variansinya $\sigma_0^2 + \left(\frac{\hbar t}{m^*}\right)^2\sigma_k^2$, karena korelasi silang $x_0$ dan $k$ nol untuk paket Gauss real. Masukkan $\sigma_k = \frac{1}{2\sigma_0}$. $\blacksquare$ ¦ $x(t) = x_0 + \frac{\hbar k}{m^*}t$ holds for the operators. The variance is $\sigma_0^2 + \left(\frac{\hbar t}{m^*}\right)^2\sigma_k^2$, since the cross-correlation of $x_0$ and $k$ is zero for a real Gaussian. Insert $\sigma_k = \frac{1}{2\sigma_0}$. $\blacksquare$
. Makin sempit awalnya, makin cepat ia melebar. ¦ The narrower it starts, the faster it spreads.
. **Batas berlakunya:** di bahan nyata tumbukan dengan getaran kristal "mengukur" elektronnya terus-menerus dan memotong pelebaran itu. ¦ **Where it stops:** in a real material collisions with crystal vibrations keep "measuring" the electron and cut the spreading short.
}
{= Elektron GaAs ($m^* = 0.067m_0$) berenergi 0.1 eV melewati kanal 20 nm. Berapa lama, dan selebar apa paket yang awalnya $\sigma_0 = 5$ nm? ¦ A GaAs electron ($m^* = 0.067m_0$) of 0.1 eV crosses a 20 nm channel. How long does it take, and how wide does a packet of $\sigma_0 = 5$ nm become?
. $v = \sqrt{\frac{2E}{m^*}} = 7.25\cdot10^5$ m/s, jadi 27.6 fs. $\frac{\hbar t}{2m^*\sigma_0^2} = 0.954$, dan $\sigma = 6.9$ nm. Ia tiba dengan ekor yang menutupi seluruh kanal. ¦ $v = \sqrt{\frac{2E}{m^*}} = 7.25\cdot10^5$ m/s, so 27.6 fs. $\frac{\hbar t}{2m^*\sigma_0^2} = 0.954$, and $\sigma = 6.9$ nm. It arrives with tails that cover the whole channel.
}
{= Panjang gelombang elektron berenergi $kT$ di GaAs pada 300 K? ¦ The wavelength of an electron of energy $kT$ in GaAs at 300 K?
. $\lambda = \frac{2\pi}{k} = 2\pi\sqrt{\frac{0.0381}{0.067\cdot0.02585}} = 29$ nm. Di ruang hampa 7.6 nm. Massa kecil membuat efek kuantum terlihat pada ukuran yang bisa dibuat. ¦ $\lambda = \frac{2\pi}{k} = 2\pi\sqrt{\frac{0.0381}{0.067\cdot0.02585}} = 29$ nm. In vacuum 7.6 nm. A small mass shows quantum effects at sizes one can build.
}
& na-paket Paket yang bergerak dan melebar di GaAs. Geser waktunya. ¦ A packet that moves and spreads in GaAs. Move the time.
# Tantangan ¦ Challenges
{ (Paket terbaik) Kamu ingin elektron tiba setelah waktu $t$ dengan paket sesempit mungkin. Buktikan $\sigma_0 = \sqrt{\frac{\hbar t}{2m^*}}$ dan lebar akhirnya $\sqrt2\sigma_0$. Hitung untuk GaAs dan 100 fs. ¦ (The best packet) You want the electron to arrive after time $t$ in as narrow a packet as possible. Prove that $\sigma_0 = \sqrt{\frac{\hbar t}{2m^*}}$ and that the final width is $\sqrt2\sigma_0$. Work it out for GaAs and 100 fs.
. $\sigma^2 = \sigma_0^2 + \frac{a^2}{\sigma_0^2}$ dengan $a = \frac{\hbar t}{2m^*}$. Rata-rata aritmetika dan geometri: $\ge 2a$, sama di $\sigma_0^2 = a$. $\blacksquare$ 9.3 nm menjadi 13.1 nm. ¦ $\sigma^2 = \sigma_0^2 + \frac{a^2}{\sigma_0^2}$ with $a = \frac{\hbar t}{2m^*}$. By the arithmetic-geometric mean it is $\ge 2a$, with equality at $\sigma_0^2 = a$. $\blacksquare$ 9.3 nm becomes 13.1 nm.
}
{ (Pita yang nggak parabola) Di InAs $E(1+\alpha E) = \frac{\hbar^2k^2}{2m^*}$. Buktikan $v = \frac{\hbar k}{m^*(1+2\alpha E)}$ dan bahwa kecepatannya nggak pernah melewati $\frac{1}{\sqrt{2\alpha m^*}}$. ¦ (A band that is not parabolic) In InAs $E(1+\alpha E) = \frac{\hbar^2k^2}{2m^*}$. Prove $v = \frac{\hbar k}{m^*(1+2\alpha E)}$ and that the velocity never exceeds $\frac{1}{\sqrt{2\alpha m^*}}$.
. Turunkan: $(1+2\alpha E)\frac{dE}{dk} = \frac{\hbar^2k}{m^*}$. Kuadratkan: $v^2 = \frac{2E(1+\alpha E)}{m^*(1+2\alpha E)^2} = \frac{1}{2\alpha m^*}\left[1 - \frac{1}{(1+2\alpha E)^2}\right]$. $\blacksquare$ Bentuknya persis relativitas, dengan $\frac{1}{2\alpha}$ sebagai energi diam. ¦ Differentiate: $(1+2\alpha E)\frac{dE}{dk} = \frac{\hbar^2k}{m^*}$. Square: $v^2 = \frac{2E(1+\alpha E)}{m^*(1+2\alpha E)^2} = \frac{1}{2\alpha m^*}\left[1 - \frac{1}{(1+2\alpha E)^2}\right]$. $\blacksquare$ This is relativity exactly, with $\frac{1}{2\alpha}$ as the rest energy.
}
{ (Seberapa kecil itu kuantum?) Aturan jempol: efek kurungan terlihat kalau lebar kotaknya kurang dari setengah $\lambda$ termal. Buktikan bahwa pada saat itu tingkat dasarnya tepat $kT$, dan hitung ukurannya untuk Si ($0.19m_0$) dan logam ($m_0$, energi Fermi 7 eV). ¦ (How small is quantum?) A rule of thumb: confinement shows once the box is narrower than half the thermal $\lambda$. Prove that its ground level is then exactly $kT$, and find the size for Si ($0.19m_0$) and for a metal ($m_0$, Fermi energy 7 eV).
. Kotak $w = \frac\lambda2$ punya $k_1 = \frac\pi w = \frac{2\pi}\lambda$, jadi $E_1 = kT$. $\blacksquare$ Si: $\lambda = 17.5$ nm, jadi 8.7 nm. Di logam yang berperan elektron di 7 eV, $\lambda = 0.46$ nm: kawat logam 5 nm hampir nggak merasakan kurungan. ¦ The box $w = \frac\lambda2$ has $k_1 = \frac\pi w = \frac{2\pi}\lambda$, so $E_1 = kT$. $\blacksquare$ Si: $\lambda = 17.5$ nm, hence 8.7 nm. In a metal the electrons at 7 eV matter, $\lambda = 0.46$ nm: a 5 nm metal wire hardly feels confinement.
}
? $E(k)$ mendatar di suatu $k$. Kecepatan elektron di sana? ¦ $E(k)$ is flat at some $k$. The electron's velocity there?
+ Nol ¦ Zero
- Terbesar ¦ Largest
- $\frac{\hbar k}{m_0}$
- Tak hingga ¦ Infinite
^ Kecepatan adalah kemiringan. ¦ Velocity is the slope.
? Pita yang melengkung tajam di dasarnya berarti? ¦ A band that curves sharply at its bottom means?
+ Massa efektif kecil ¦ A small effective mass
- Massa efektif besar ¦ A large effective mass
- Kecepatan nol di mana-mana ¦ Zero velocity everywhere
- Isolator ¦ An insulator
^ $\frac1{m^*} \propto$ kelengkungan. ¦ $\frac1{m^*} \propto$ curvature.
? $\sigma_0$ dibelah dua, waktu lama. Lebar akhirnya? ¦ $\sigma_0$ is halved, after a long time. The final width?
+ Dua kali ¦ Doubles
- Setengah ¦ Halves
- Tetap ¦ Unchanged
- Empat kali ¦ Four times
^ $\sigma \to \frac{\hbar t}{2m^*\sigma_0}$.
? Dua pembawa bermassa 0.5 dan 0.1. Mana yang melebar lebih cepat? ¦ Two carriers have masses 0.5 and 0.1. Which spreads faster?
+ Yang 0.1 ¦ The 0.1 one
- Yang 0.5 ¦ The 0.5 one
- Sama ¦ Equally fast
- Nggak ada yang melebar ¦ Neither spreads
^ $\frac{\hbar}{m^*}$.
? $\hbar\frac{dk}{dt} = F$ memakai gaya yang mana? ¦ Which force enters $\hbar\frac{dk}{dt} = F$?
+ Gaya luar saja ¦ The external one only
- Gaya dari atom kristal ¦ That of the crystal atoms
- Keduanya ¦ Both
- Gaya gesek ¦ Friction
^ Kristalnya sudah masuk ke $E(k)$. ¦ The crystal is already inside $E(k)$.
? Energi digandakan di pita parabola. Kecepatannya? ¦ The energy doubles in a parabolic band. The velocity?
+ $\sqrt2$ kali ¦ $\sqrt2$ times
- 2 kali ¦ Twice
- 4 kali ¦ Four times
- Tetap ¦ Unchanged
^ $v = \sqrt{2E/m^*}$.
`),

lesson('na-sumur', 'na-gelombang', 'Sumur kuantum di divais ¦ Quantum wells in devices', 'Lapisan setipis 10 nm punya tangga energi. Laser memakainya, dan MOSFET membayarnya. ¦ A layer 10 nm thin has a ladder of energies. Lasers use it, and MOSFETs pay for it.', String.raw`
. Jepit lapisan GaAs di antara AlGaAs yang celah pitanya lebih besar, dan elektron terkurung ke satu arah. Ke dua arah lain ia tetap bebas. ¦ Sandwich a GaAs layer between AlGaAs with its larger band gap, and electrons are confined in one direction. In the other two they stay free.
# Tangga energi ¦ A ladder of energies
{! Sumur berdinding tinggi selebar $w$ punya $E_n = \frac{\hbar^2\pi^2n^2}{2m^*w^2}$, dan energi totalnya $E = E_n + \frac{\hbar^2(k_x^2+k_y^2)}{2m^*}$: setiap tingkat adalah dasar sebuah **subpita** dua dimensi. ¦ A well with high walls and width $w$ has $E_n = \frac{\hbar^2\pi^2n^2}{2m^*w^2}$, and the total energy is $E = E_n + \frac{\hbar^2(k_x^2+k_y^2)}{2m^*}$: every level is the bottom of a two-dimensional **subband**.
. **Asumsi:** dinding tak hingga tinggi, massa sama ke semua arah. ¦ **Assumption:** infinitely high walls, equal mass in all directions.
. Persamaan Schrödinger-nya terpisah: $\psi = \chi(z)e^{i(k_xx+k_yy)}$. $\chi$ harus nol di kedua dinding, jadi setengah gelombang harus muat bulat: $w = n\frac\lambda2$, $k_z = \frac{n\pi}w$. $\blacksquare$ ¦ Schrödinger's equation separates: $\psi = \chi(z)e^{i(k_xx+k_yy)}$. $\chi$ vanishes at both walls, so a whole number of half waves must fit: $w = n\frac\lambda2$, $k_z = \frac{n\pi}w$. $\blacksquare$
. **Batas berlakunya:** dinding sungguhan sekitar 0.3 eV. Gelombangnya merembes keluar, dan semua tingkat turun. ¦ **Where it stops:** real walls are about 0.3 eV high. The wave leaks out, and every level drops.
}
{! Sumur setinggi $V$ (kedua sisi) punya $N = \left\lceil\frac{w\sqrt{2m^*V}}{\pi\hbar}\right\rceil$ tingkat terikat: **selalu paling sedikit satu**. ¦ A well of depth $V$ (on both sides) has $N = \left\lceil\frac{w\sqrt{2m^*V}}{\pi\hbar}\right\rceil$ bound levels: **always at least one**.
. **Asumsi:** massa sama di sumur dan dinding, potensial kotak simetris. ¦ **Assumption:** equal mass in well and walls, a symmetric square potential.
. Dengan $\theta = \frac{kw}2$ dan $\theta_0 = \frac w2\frac{\sqrt{2m^*V}}\hbar$, menyambung $\psi$ dan $\psi'$ memberi $\tan\theta = \sqrt{\frac{\theta_0^2}{\theta^2}-1}$ (genap) atau $-\cot\theta$ sama dengan itu (ganjil). Ruas kanan turun dari $\infty$ ke 0 di $\theta_0$. Setiap selang $\left[(j-1)\frac\pi2, j\frac\pi2\right)$ yang dimulai sebelum $\theta_0$ menyumbang tepat satu perpotongan. $\blacksquare$ ¦ With $\theta = \frac{kw}2$ and $\theta_0 = \frac w2\frac{\sqrt{2m^*V}}\hbar$, matching $\psi$ and $\psi'$ gives $\tan\theta = \sqrt{\frac{\theta_0^2}{\theta^2}-1}$ (even), or $-\cot\theta$ equal to it (odd). The right side falls from $\infty$ to 0 at $\theta_0$. Every interval $\left[(j-1)\frac\pi2, j\frac\pi2\right)$ that starts before $\theta_0$ gives exactly one crossing. $\blacksquare$
. **Batas berlakunya:** kalau satu dinding lebih rendah (sumur asimetris), sumur yang terlalu tipis bisa nggak punya tingkat sama sekali. ¦ **Where it stops:** if one wall is lower (an asymmetric well), a well that is too thin may have no level at all.
}
{= Sumur GaAs 10 nm. $E_1$ dan panjang gelombang yang diserap antara $E_1$ dan $E_2$ (dinding tak hingga)? Dengan dinding 0.3 eV berapa tingkatnya? ¦ A 10 nm GaAs well. $E_1$, and the wavelength absorbed between $E_1$ and $E_2$ (infinite walls)? How many levels with 0.3 eV walls?
. $E_1 = \frac{0.376}{0.067\cdot100} = 56$ meV. $3E_1 = 168$ meV, $\lambda = \frac{1.24}{0.168} = 7.4$ µm: inframerah panas. Laser *quantum cascade* dan kamera termal memakai lompatan ini. Tingkatnya $\lceil2.31\rceil = 3$. ¦ $E_1 = \frac{0.376}{0.067\cdot100} = 56$ meV. $3E_1 = 168$ meV, $\lambda = \frac{1.24}{0.168} = 7.4$ µm: thermal infrared. Quantum cascade lasers and heat cameras use this jump. The number of levels is $\lceil2.31\rceil = 3$.
}
& na-sumur Tingkat dan gelombang di sumur GaAs berdinding 0.3 eV. Geser lebarnya. ¦ Levels and waves in a GaAs well with 0.3 eV walls. Move the width.
# Sumur segitiga di MOSFET ¦ The triangular well in a MOSFET
. Di bawah gerbang medan listrik $F$ menekan elektron ke oksida: sumur segitiga $qFz$. Tingkatnya dari fungsi Airy, $E_1 = 2.338\left(\frac{\hbar^2q^2F^2}{2m^*}\right)^{1/3}$. ¦ Under a gate the field $F$ presses the electrons against the oxide: a triangular well $qFz$. Its levels come from the Airy function, $E_1 = 2.338\left(\frac{\hbar^2q^2F^2}{2m^*}\right)^{1/3}$.
{= Silikon, $m^* = 0.916m_0$ tegak lurus permukaan, $F = 0.1$ V/nm. Berapa $E_1$, dan akibatnya? ¦ Silicon, $m^* = 0.916m_0$ normal to the surface, $F = 0.1$ V/nm. What is $E_1$, and what does it cause?
. $\left(\frac{0.0381}{0.916}\cdot0.01\right)^{1/3} = 74.6$ meV, $E_1 = 175$ meV. Elektron baru ada di permukaan kalau pitanya ditekuk 175 mV lebih jauh, jadi **ambangnya naik**. Jarak rata-ratanya $\frac{2E_1}{3qF} = 1.2$ nm dari oksida: seolah oksidanya 0.4 nm lebih tebal ($1.2\cdot\frac{3.9}{11.7}$). ¦ $\left(\frac{0.0381}{0.916}\cdot0.01\right)^{1/3} = 74.6$ meV, $E_1 = 175$ meV. Electrons appear at the surface only once the band bends 175 mV further, so the **threshold rises**. Their mean distance is $\frac{2E_1}{3qF} = 1.2$ nm from the oxide: as if the oxide were 0.4 nm thicker ($1.2\cdot\frac{3.9}{11.7}$).
}
# Tantangan ¦ Challenges
{ (Virial) Buktikan jarak rata-rata di sumur segitiga adalah $\langle z\rangle = \frac{2E}{3qF}$ untuk setiap tingkat, dengan mengubah skala $\psi(z) \to \sqrt s\,\psi(sz)$. ¦ (Virial) Prove that the mean distance in a triangular well is $\langle z\rangle = \frac{2E}{3qF}$ for every level, by rescaling $\psi(z) \to \sqrt s\,\psi(sz)$.
. Energi kinetik jadi $s^2K$, potensial $\frac Us$. Di keadaan stasioner turunannya nol di $s = 1$: $2K = U$. Karena $K + U = E$, $U = qF\langle z\rangle = \frac23E$. $\blacksquare$ ¦ The kinetic energy becomes $s^2K$, the potential one $\frac Us$. A stationary state has zero derivative at $s = 1$: $2K = U$. As $K + U = E$, $U = qF\langle z\rangle = \frac23E$. $\blacksquare$
}
{ (Kasar satu atom) Lebar sumur GaAs 10 nm berfluktuasi satu lapis atom, 0.28 nm. Seberapa lebar garis serapan antara $E_1$ dan $E_2$? Buktikan kenapa di sumur 5 nm delapan kali lebih buruk. ¦ (One atom rough) The width of a 10 nm GaAs well fluctuates by one atomic layer, 0.28 nm. How wide is the absorption line between $E_1$ and $E_2$? Prove why it is eight times worse in a 5 nm well.
. $E \propto w^{-2}$: $|dE| = \frac{2E}{w}dw = 2\cdot168\cdot0.028 = 9.4$ meV. $\frac{dE}{dw} \propto w^{-3}$. $\blacksquare$ Mobilitas di kanal setipis 3 nm jatuh karena sebab yang sama, sebagai $w^6$. ¦ $E \propto w^{-2}$: $|dE| = \frac{2E}{w}dw = 2\cdot168\cdot0.028 = 9.4$ meV. $\frac{dE}{dw} \propto w^{-3}$. $\blacksquare$ Mobility in 3 nm channels collapses for the same reason, as $w^6$.
}
{ (Sumur dangkal) Buktikan bahwa sumur sangat dangkal ($\theta_0 \ll 1$) mengikat dengan energi $\frac{m^*w^2V^2}{2\hbar^2}$ saja. Untuk sumur GaAs 2 nm sedalam 50 meV, berapa? ¦ (A shallow well) Prove that a very shallow well ($\theta_0 \ll 1$) binds with an energy of only $\frac{m^*w^2V^2}{2\hbar^2}$. How much is that for a 2 nm GaAs well 50 meV deep?
. $\tan\theta \approx \theta$: $\theta^2 \approx \sqrt{\theta_0^2 - \theta^2}$, jadi $\theta_0^2 - \theta^2 \approx \theta_0^4$. Energi ikatnya $V\frac{\theta_0^2-\theta^2}{\theta_0^2} \approx V\theta_0^2 = \frac{m^*w^2V^2}{2\hbar^2}$. $\blacksquare$ $\frac{0.067\cdot4\cdot0.0025}{4\cdot0.0381} = 4.4$ meV, jauh di bawah $kT$. ¦ $\tan\theta \approx \theta$: $\theta^2 \approx \sqrt{\theta_0^2 - \theta^2}$, so $\theta_0^2 - \theta^2 \approx \theta_0^4$. The binding energy is $V\frac{\theta_0^2-\theta^2}{\theta_0^2} \approx V\theta_0^2 = \frac{m^*w^2V^2}{2\hbar^2}$. $\blacksquare$ $\frac{0.067\cdot4\cdot0.0025}{4\cdot0.0381} = 4.4$ meV, far below $kT$.
}
? Lebar sumur dibelah dua. $E_1$? ¦ The width of a well is halved. $E_1$?
+ 4 kali ¦ 4 times
- 2 kali ¦ Twice
- 8 kali ¦ 8 times
- Setengah ¦ Half
^ $w^{-2}$.
? $E_3 - E_2$ di sumur tak hingga? ¦ $E_3 - E_2$ in an infinite well?
+ $5E_1$
- $3E_1$
- $E_1$
- $9E_1$
^ $9 - 4$.
? Di sumur kuantum elektron bebas bergerak ke berapa arah? ¦ In a quantum well electrons move freely in how many directions?
+ 2
- 1
- 3
- 0
^ Hanya satu arah yang terkurung. ¦ Only one direction is confined.
? Dinding berhingga dibanding tak hingga, tingkatnya? ¦ Finite walls against infinite ones: the levels are?
+ Lebih rendah ¦ Lower
- Lebih tinggi ¦ Higher
- Sama ¦ The same
- Nggak ada ¦ Absent
^ Gelombangnya punya ruang lebih. ¦ The wave has more room.
? Kurungan di MOSFET membuat ambangnya? ¦ Confinement makes a MOSFET's threshold?
+ Naik ¦ Rise
- Turun ¦ Fall
- Tetap ¦ Stay
- Nol ¦ Zero
^ Elektron harus mencapai $E_1$, bukan dasar pita. ¦ Electrons must reach $E_1$, not the band edge.
? Medan di sumur segitiga 8 kali lebih kuat. $E_1$? ¦ The field of a triangular well grows 8 times. $E_1$?
+ 4 kali ¦ 4 times
- 8 kali ¦ 8 times
- 2 kali ¦ Twice
- 64 kali ¦ 64 times
^ $F^{2/3}$.
`),

lesson('na-terobos', 'na-gelombang', 'Penerowongan di divais ¦ Tunnelling in devices', 'Kenapa gerbang bocor, kenapa memori flash ingat sepuluh tahun, dan kenapa satu atom terlihat. ¦ Why gates leak, why flash memory remembers for ten years, and why a single atom can be seen.', String.raw`
. Di dalam penghalang gelombangnya nggak hilang, ia meluruh sebagai $e^{-\kappa x}$ dengan $\kappa = \frac{\sqrt{2m^*\phi}}\hbar = 5.12\sqrt{\frac{m^*}{m_0}\phi_{eV}}$ per nm. ¦ Inside a barrier the wave does not vanish, it decays as $e^{-\kappa x}$ with $\kappa = \frac{\sqrt{2m^*\phi}}\hbar = 5.12\sqrt{\frac{m^*}{m_0}\phi_{eV}}$ per nm.
# Eksponen yang menguasai ¦ The exponent rules
{! Penghalang kotak setinggi $V$ setebal $d$ meneruskan $T = \left[1 + \frac{V^2\sinh^2\kappa d}{4E(V-E)}\right]^{-1} \approx \frac{16E(V-E)}{V^2}e^{-2\kappa d}$. ¦ A square barrier of height $V$ and thickness $d$ transmits $T = \left[1 + \frac{V^2\sinh^2\kappa d}{4E(V-E)}\right]^{-1} \approx \frac{16E(V-E)}{V^2}e^{-2\kappa d}$.
. **Asumsi:** $E < V$, massa sama di mana-mana, satu dimensi. ¦ **Assumption:** $E < V$, equal mass everywhere, one dimension.
. Sambungkan $\psi$ dan $\psi'$ di kedua sisi. Dengan $\psi = te^{ikx}$ di kanan ($x > d$, ukur dari $d$), di dalam $\psi = t\left[\cosh\kappa(x-d) + \frac{ik}\kappa\sinh\kappa(x-d)\right]$. Di $x = 0$ ruas kiri $1 + r$ dan $ik(1-r)$. Jumlahkan: ¦ Match $\psi$ and $\psi'$ on both sides. With $\psi = te^{ikx}$ on the right ($x > d$, measured from $d$), inside $\psi = t\left[\cosh\kappa(x-d) + \frac{ik}\kappa\sinh\kappa(x-d)\right]$. At $x = 0$ the left side has $1 + r$ and $ik(1-r)$. Add them:
= \frac2t = 2\cosh\kappa d - i\left(\frac k\kappa - \frac\kappa k\right)\sinh\kappa d
. $\frac{1}{|t|^2} = 1 + \sinh^2\kappa d\left[1 + \frac14\left(\frac k\kappa - \frac\kappa k\right)^2\right] = 1 + \frac{(k^2+\kappa^2)^2}{4k^2\kappa^2}\sinh^2\kappa d$. $\blacksquare$ ¦ $\frac{1}{|t|^2} = 1 + \sinh^2\kappa d\left[1 + \frac14\left(\frac k\kappa - \frac\kappa k\right)^2\right] = 1 + \frac{(k^2+\kappa^2)^2}{4k^2\kappa^2}\sinh^2\kappa d$. $\blacksquare$
. **Batas berlakunya:** penghalang nyata miring dan massanya berubah. Faktor depannya jadi kasar, tapi eksponennya tetap andal: $T \sim e^{-2\int\kappa\,dx}$ (WKB). ¦ **Where it stops:** real barriers are tilted and the mass changes. The prefactor turns rough, but the exponent stays reliable: $T \sim e^{-2\int\kappa\,dx}$ (WKB).
}
{= SiO₂: $\phi = 3.1$ eV, $m^* = 0.4m_0$. Berapa kali bocornya naik kalau oksidanya 0.2 nm lebih tipis? ¦ SiO₂: $\phi = 3.1$ eV, $m^* = 0.4m_0$. By what factor does leakage rise if the oxide gets 0.2 nm thinner?
. $\kappa = 5.12\sqrt{1.24} = 5.70$ /nm. $e^{2\cdot5.70\cdot0.2} = 9.8$: **sepuluh kali per lapis atom**. Itu yang menghentikan penipisan oksida di 1.2 nm sekitar 2005. ¦ $\kappa = 5.12\sqrt{1.24} = 5.70$ /nm. $e^{2\cdot5.70\cdot0.2} = 9.8$: **tenfold per atomic layer**. That stopped the thinning of oxides at 1.2 nm around 2005.
}
& na-terobos Bocor oksida relatif terhadap 3 nm: SiO₂ dan HfO₂ dengan kapasitansi yang sama. Geser massa efektif di oksida. ¦ Oxide leakage relative to 3 nm: SiO₂ and HfO₂ of equal capacitance. Move the effective mass in the oxide.
# Penghalang yang dimiringkan ¦ A tilted barrier
{! (Fowler-Nordheim) Di medan kuat penghalangnya jadi segitiga, dan $T \sim \exp\left(-\frac{4\sqrt{2m^*}\phi^{3/2}}{3\hbar qF}\right)$. ¦ (Fowler-Nordheim) In a strong field the barrier becomes a triangle, and $T \sim \exp\left(-\frac{4\sqrt{2m^*}\phi^{3/2}}{3\hbar qF}\right)$.
. **Asumsi:** WKB, medan rata $F$, oksida lebih tebal dari $\frac{\phi}{qF}$. ¦ **Assumption:** WKB, a uniform field $F$, an oxide thicker than $\frac{\phi}{qF}$.
. Tingginya $\phi - qFx$ sampai $x_1 = \frac{\phi}{qF}$: ¦ The height is $\phi - qFx$ up to $x_1 = \frac{\phi}{qF}$:
= 2\int_0^{x_1}\frac{\sqrt{2m^*(\phi-qFx)}}\hbar dx = \frac{2\sqrt{2m^*}}{\hbar qF}\cdot\frac23\phi^{3/2} \qquad\blacksquare
. **Batas berlakunya:** kalau tegangan di oksida kurang dari $\frac\phi q$, elektron keluar dari sisi yang masih tinggi (trapesium), dan bocornya hampir nggak bergantung medan. ¦ **Where it stops:** if the oxide voltage is below $\frac\phi q$, the electron leaves through a side that is still high (a trapezoid), and leakage hardly depends on the field.
}
{= Memori flash menulis dengan $F = 1$ V/nm dan membaca di bawah 0.3 V/nm. Bandingkan eksponennya. ¦ Flash memory writes at $F = 1$ V/nm and reads below 0.3 V/nm. Compare the exponents.
. $\frac43\kappa\frac{\phi}{qF} = \frac43\cdot5.70\cdot3.1 = 23.6$ di 1 V/nm, 78.6 di 0.3. Rasio arusnya $e^{55} \approx 10^{24}$: mikrodetik melawan milyaran tahun. Eksponensial itulah yang membuat ingatan mungkin. ¦ $\frac43\kappa\frac{\phi}{qF} = \frac43\cdot5.70\cdot3.1 = 23.6$ at 1 V/nm, 78.6 at 0.3. The currents differ by $e^{55} \approx 10^{24}$: microseconds against billions of years. That exponential is what makes memory possible.
}
# Tantangan ¦ Challenges
{ (Melihat atom) Mikroskop terowongan (STM) punya $\phi = 4.5$ eV di ruang hampa. Berapa kali arusnya berubah per 0.1 nm? Kalau arusnya dijaga dalam 2%, seteliti apa tingginya? ¦ (Seeing atoms) A tunnelling microscope (STM) has $\phi = 4.5$ eV in vacuum. By what factor does the current change per 0.1 nm? If the current is held within 2%, how precisely is the height known?
. $2\kappa = 21.7$ /nm: $e^{2.17} = 8.8$ kali. $dz = \frac{0.02}{21.7} = 0.9$ pm, seperseratus atom. Eksponensial bekerja sebagai kaca pembesar. ¦ $2\kappa = 21.7$ /nm: a factor of $e^{2.17} = 8.8$. $dz = \frac{0.02}{21.7} = 0.9$ pm, a hundredth of an atom. The exponential works as a magnifying glass.
}
{ (Dua penghalang) Dua penghalang identik meneruskan $T_1 = 10^{-3}$ masing-masing. Buktikan bahwa pada energi tertentu keduanya bersama meneruskan **semuanya**, dan bahwa untuk penghalang yang berbeda puncaknya $\frac{4T_1T_2}{(T_1+T_2)^2}$ (untuk $T_i \ll 1$). ¦ (Two barriers) Two identical barriers transmit $T_1 = 10^{-3}$ each. Prove that at certain energies the pair transmits **everything**, and that for different barriers the peak is $\frac{4T_1T_2}{(T_1+T_2)^2}$ (for $T_i \ll 1$).
. Jumlahkan semua pantulan di antaranya: $t = \frac{t_1t_2e^{i\theta}}{1 - r_1r_2e^{2i\theta}}$. Kalau fase satu putaran kelipatan $2\pi$: $T = \frac{T_1T_2}{\left(1 - \sqrt{R_1R_2}\right)^2}$, dan $\sqrt{(1-T_1)(1-T_2)} \approx 1 - \frac{T_1+T_2}2$. $\blacksquare$ Sama: tepat 1. Inilah dioda terowongan resonan. ¦ Add all the reflections in between: $t = \frac{t_1t_2e^{i\theta}}{1 - r_1r_2e^{2i\theta}}$. When the phase of a round trip is a multiple of $2\pi$: $T = \frac{T_1T_2}{\left(1 - \sqrt{R_1R_2}\right)^2}$, and $\sqrt{(1-T_1)(1-T_2)} \approx 1 - \frac{T_1+T_2}2$. $\blacksquare$ Equal ones: exactly 1. This is the resonant tunnelling diode.
}
{ (Oksida yang lebih baik) HfO₂ punya $\epsilon_r = 22$, tapi $\phi = 1.5$ eV dan $m^* = 0.2m_0$. Dengan kapasitansi yang sama dengan 1.2 nm SiO₂, bandingkan $2\kappa d$. Ukuran apa dari sebuah bahan yang harus dimaksimalkan? ¦ (A better oxide) HfO₂ has $\epsilon_r = 22$, but $\phi = 1.5$ eV and $m^* = 0.2m_0$. At the same capacitance as 1.2 nm of SiO₂, compare $2\kappa d$. Which figure of merit should a material maximise?
. $d = 6.77$ nm: $2\kappa d = 38.0$ lawan 13.7: bocornya $e^{24}$ kali lebih kecil. Karena $d \propto \epsilon_r$, yang harus dimaksimalkan $\epsilon_r\sqrt{m^*\phi}$. Sayangnya bahan dengan $\epsilon_r$ besar biasanya punya $\phi$ kecil. ¦ $d = 6.77$ nm: $2\kappa d = 38.0$ against 13.7: leakage is smaller by $e^{24}$. As $d \propto \epsilon_r$, maximise $\epsilon_r\sqrt{m^*\phi}$. Alas, materials of large $\epsilon_r$ tend to have a small $\phi$.
}
? Penghalang dua kali lebih tebal. $T \approx 10^{-4}$ jadi? ¦ The barrier gets twice as thick. $T \approx 10^{-4}$ becomes?
+ $10^{-8}$
- $5\cdot10^{-5}$
- $2.5\cdot10^{-5}$
- $10^{-6}$
^ Eksponennya dua kali, faktor depannya diabaikan. ¦ The exponent doubles, prefactor aside.
? $\phi$ empat kali lebih tinggi. $\kappa$? ¦ $\phi$ is four times higher. $\kappa$?
+ 2 kali ¦ Twice
- 4 kali ¦ 4 times
- 16 kali ¦ 16 times
- Tetap ¦ Unchanged
^ $\sqrt\phi$.
? Eksponen Fowler-Nordheim saat medannya digandakan? ¦ The Fowler-Nordheim exponent when the field doubles?
+ Setengah ¦ Halves
- Dua kali ¦ Doubles
- Seperempat ¦ A quarter
- Tetap ¦ Unchanged
^ $\propto\frac1F$.
? Kenapa gerbang modern memakai HfO₂? ¦ Why do modern gates use HfO₂?
+ Kapasitansi sama dengan lapisan yang lebih tebal ¦ The same capacitance from a thicker layer
- Penghalangnya lebih tinggi ¦ Its barrier is higher
- Lebih murah ¦ It is cheaper
- Konduktor lebih baik ¦ It conducts better
^ $\epsilon_r = 22$.
? Elektron berat atau ringan yang lebih mudah menerowong? ¦ Which tunnel more easily, heavy or light electrons?
+ Ringan ¦ Light ones
- Berat ¦ Heavy ones
- Sama ¦ Equally
- Hanya yang bermuatan positif ¦ Only positive charges
^ $\kappa \propto \sqrt{m^*}$.
? Dua penghalang dengan $T_1 = 0.01$ dan $T_2 = 0.04$ di resonansi? ¦ Two barriers with $T_1 = 0.01$ and $T_2 = 0.04$, at resonance?
+ 0.64
- 0.0004
- 1
- 0.05
^ $\frac{4\cdot4}{25}$.
`),

lesson('na-fermi', 'na-gelombang', 'Statistik Fermi ¦ Fermi statistics', 'Satu elektron per keadaan. Dari situ datang logam, isolator, dan arus. ¦ One electron per state. From that come metals, insulators and current.', String.raw`
. Elektron nggak bisa berbagi keadaan (Pauli). Di suhu nol mereka mengisi dari bawah sampai **energi Fermi**. ¦ Electrons cannot share a state (Pauli). At zero temperature they fill up from the bottom to the **Fermi energy**.
{! Sebuah keadaan berenergi $E$ yang bisa bertukar elektron dan energi dengan reservoir berpotensial kimia $\mu$ terisi dengan peluang $f = \frac{1}{1+e^{(E-\mu)/kT}}$. ¦ A state of energy $E$ that can exchange electrons and energy with a reservoir of chemical potential $\mu$ is filled with probability $f = \frac{1}{1+e^{(E-\mu)/kT}}$.
. **Asumsi:** kesetimbangan, reservoir besar, elektron nggak saling tolak. ¦ **Assumption:** equilibrium, a large reservoir, electrons that do not repel each other.
. Peluang sistem kecil $\propto$ banyak keadaan reservoir, $e^{S_R/k}$. Mengambil satu elektron berenergi $E$ mengubah $S_R$ sebesar $-\frac{E-\mu}{T}$ (dari $dU = TdS + \mu dN$). Hanya ada dua kemungkinan, kosong (1) atau terisi $\left(e^{-(E-\mu)/kT}\right)$. Normalkan. $\blacksquare$ ¦ The probability of a small system is $\propto$ the number of reservoir states, $e^{S_R/k}$. Taking one electron of energy $E$ changes $S_R$ by $-\frac{E-\mu}{T}$ (from $dU = TdS + \mu dN$). There are only two cases, empty (1) or filled $\left(e^{-(E-\mu)/kT}\right)$. Normalise. $\blacksquare$
. **Batas berlakunya:** di titik kuantum kecil elektron kedua butuh energi tambahan dari tolakan yang pertama. Di sana rumus ini gagal, dan muncul [blokade Coulomb](#/electronics/lessons/na-coulomb). ¦ **Where it stops:** in a small quantum dot a second electron costs extra energy because the first repels it. There this formula fails, and [Coulomb blockade](#/electronics/lessons/na-coulomb) appears.
}
& na-fermi $f(E)$ dan jendela $-\frac{df}{dE}$. Geser suhunya. ¦ $f(E)$ and the window $-\frac{df}{dE}$. Move the temperature.
# Siapa yang membawa arus? ¦ Who carries the current?
{! Untuk dua kontak dengan potensial kimia $\mu_1, \mu_2$ di suhu berapa pun $\int_{-\infty}^\infty(f_1 - f_2)\,dE = \mu_1 - \mu_2$. ¦ For two contacts with chemical potentials $\mu_1, \mu_2$, at any temperature $\int_{-\infty}^\infty(f_1 - f_2)\,dE = \mu_1 - \mu_2$.
. **Asumsi:** kedua kontak bersuhu sama. ¦ **Assumption:** both contacts have the same temperature.
. $f_2(E) = f_1(E + \mu_1 - \mu_2)$: kurva yang sama digeser $\Delta$. $\int[g(E) - g(E+\Delta)]dE = \int_0^\Delta\int-g'(E+s)\,dE\,ds = \int_0^\Delta[g(-\infty) - g(\infty)]ds = \Delta$. $\blacksquare$ ¦ $f_2(E) = f_1(E + \mu_1 - \mu_2)$: the same curve shifted by $\Delta$. $\int[g(E) - g(E+\Delta)]dE = \int_0^\Delta\int-g'(E+s)\,dE\,ds = \int_0^\Delta[g(-\infty) - g(\infty)]ds = \Delta$. $\blacksquare$
. Jadi suhu **mengoleskan** jendelanya tapi nggak mengubah luasnya. Kalau jumlah jalur nggak bergantung energi, konduktansinya nggak bergantung suhu. ¦ So temperature **smears** the window without changing its area. If the number of paths does not depend on energy, the conductance does not depend on temperature.
. **Batas berlakunya:** kalau suhunya beda, luasnya tetap $\mu_1 - \mu_2$, tapi sekarang bagian atas dan bawahnya berlawanan tanda: itu asal termolistrik. ¦ **Where it stops:** with unequal temperatures the area is still $\mu_1 - \mu_2$, but parts above and below now have opposite signs: the origin of thermoelectricity.
}
{= Tembaga punya $84.9$ elektron bebas per nm³. Energi dan suhu Ferminya? ¦ Copper has $84.9$ free electrons per nm³. Its Fermi energy and temperature?
. Keadaan di bola berjari-jari $k_F$: $n = \frac{2}{(2\pi)^3}\frac43\pi k_F^3$, jadi $k_F = (3\pi^2n)^{1/3} = 13.6$ /nm, $E_F = 0.0381\,k_F^2 = 7.0$ eV, $T_F = 82\,000$ K. Di suhu ruang elektronnya masih "beku": hanya sekitar $\frac{T}{T_F} = 0.4\%$ yang ikut bermain. ¦ States in a sphere of radius $k_F$: $n = \frac{2}{(2\pi)^3}\frac43\pi k_F^3$, so $k_F = (3\pi^2n)^{1/3} = 13.6$ /nm, $E_F = 0.0381\,k_F^2 = 7.0$ eV, $T_F = 82\,000$ K. At room temperature the electrons are still "frozen": only about $\frac{T}{T_F} = 0.4\%$ take part.
}
{= Pada jarak berapa dari $\mu$ hampiran Boltzmann $e^{-(E-\mu)/kT}$ meleset 5%? ¦ How far from $\mu$ is Boltzmann's approximation $e^{-(E-\mu)/kT}$ off by 5%?
. $\frac{e^{-x}}{f} = 1 + e^{-x} = 1.05$: $x = 3.0$, yaitu 78 meV. Di transistor modern yang menyala, $\mu$ sering ada **di dalam** pita, dan Boltzmann nggak berlaku lagi. ¦ $\frac{e^{-x}}{f} = 1 + e^{-x} = 1.05$: $x = 3.0$, or 78 meV. In a modern transistor that is on, $\mu$ often lies **inside** the band, and Boltzmann no longer holds.
}
# Logam, isolator, semikonduktor ¦ Metal, insulator, semiconductor
. Kalau $\mu$ ada di dalam pita, selalu ada keadaan kosong tepat di sebelah: logam. Kalau $\mu$ di tengah celah yang jauh lebih besar dari $kT$, nggak ada yang bisa bergerak: isolator. Transistor adalah bahan yang bisa dipindah dari satu ke yang lain dengan tegangan gerbang. ¦ If $\mu$ lies in a band, empty states are always next door: a metal. If $\mu$ is in the middle of a gap much larger than $kT$, nothing can move: an insulator. A transistor is a material that a gate voltage moves from one to the other.
# Tantangan ¦ Challenges
{ (Dua dimensi, tepat) Rapat keadaan dua dimensi tetap, $D = \frac{m^*}{\pi\hbar^2}$. Buktikan $\mu = kT\ln\left(e^{n/DkT} - 1\right)$, tanpa hampiran. ¦ (Two dimensions, exactly) The two-dimensional density of states is a constant, $D = \frac{m^*}{\pi\hbar^2}$. Prove that $\mu = kT\ln\left(e^{n/DkT} - 1\right)$, without approximation.
. $n = D\int_0^\infty\frac{dE}{1+e^{(E-\mu)/kT}} = DkT\ln\left(1+e^{\mu/kT}\right)$. Balikkan. $\blacksquare$ Untuk $n \gg DkT$, $\mu \to \frac nD$. ¦ $n = D\int_0^\infty\frac{dE}{1+e^{(E-\mu)/kT}} = DkT\ln\left(1+e^{\mu/kT}\right)$. Invert. $\blacksquare$ For $n \gg DkT$, $\mu \to \frac nD$.
}
{ (Lebar jendela) Buktikan $-\frac{df}{dE} = \frac{1}{4kT}\text{sech}^2\frac{E-\mu}{2kT}$ dan lebar setengah tingginya $3.53kT$. Berapa di 300 K dan di 1 K? ¦ (Width of the window) Prove $-\frac{df}{dE} = \frac{1}{4kT}\text{sech}^2\frac{E-\mu}{2kT}$ and that its width at half height is $3.53kT$. How much is that at 300 K and at 1 K?
. $-f' = \frac{1}{kT}f(1-f)$, dan $f(1-f) = \frac{1}{(e^{x/2}+e^{-x/2})^2}$. Setengahnya di $\cosh\frac x2 = \sqrt2$: $x = 2\ln(1+\sqrt2) = 1.763$. $\blacksquare$ 91 meV dan 0.30 meV. Itu sebabnya fisika nano dilakukan dalam helium cair. ¦ $-f' = \frac{1}{kT}f(1-f)$, and $f(1-f) = \frac{1}{(e^{x/2}+e^{-x/2})^2}$. Half height at $\cosh\frac x2 = \sqrt2$: $x = 2\ln(1+\sqrt2) = 1.763$. $\blacksquare$ 91 meV and 0.30 meV. That is why nanophysics is done in liquid helium.
}
{ (Dua orbital yang saling tolak) Satu tingkat dengan dua spin, dan terisi dua butuh energi tambahan $U$. Buktikan rata-rata isinya $\langle N\rangle = \frac{2e^{-x} + 2e^{-2x-u}}{1 + 2e^{-x} + e^{-2x-u}}$ dengan $x = \frac{E-\mu}{kT}$, $u = \frac{U}{kT}$, dan periksa kedua batas $U = 0$ dan $U \to \infty$. ¦ (Two repelling orbitals) A level holds two spins, and double filling costs an extra energy $U$. Prove that its mean occupation is $\langle N\rangle = \frac{2e^{-x} + 2e^{-2x-u}}{1 + 2e^{-x} + e^{-2x-u}}$ with $x = \frac{E-\mu}{kT}$, $u = \frac{U}{kT}$, and check the limits $U = 0$ and $U \to \infty$.
. Empat keadaan berbobot $1, e^{-x}, e^{-x}, e^{-2x-u}$ dengan isi 0, 1, 1, 2. $\blacksquare$ $U = 0$: $\frac{2e^{-x}(1+e^{-x})}{(1+e^{-x})^2} = 2f$. $U \to \infty$: $\frac{1}{1+\frac12e^x}$: Fermi dengan faktor $\frac12$, persis statistik donor di silikon. ¦ Four states of weights $1, e^{-x}, e^{-x}, e^{-2x-u}$ holding 0, 1, 1, 2. $\blacksquare$ $U = 0$: $\frac{2e^{-x}(1+e^{-x})}{(1+e^{-x})^2} = 2f$. $U \to \infty$: $\frac{1}{1+\frac12e^x}$: Fermi with a factor $\frac12$, exactly the statistics of donors in silicon.
}
? $f$ di $E = \mu$?
+ 0.5
- 0
- 1
- Bergantung suhu ¦ Depends on temperature
^ $\frac1{1+1}$.
? $f(\mu + \Delta) + f(\mu - \Delta)$?
+ 1
- 0
- 0.5
- 2
^ Simetri elektron dan hole. ¦ Symmetry of electrons and holes.
? Suhu digandakan. Luas di bawah $-\frac{df}{dE}$? ¦ The temperature doubles. The area under $-\frac{df}{dE}$?
+ Tetap 1 ¦ Stays 1
- Dua kali ¦ Doubles
- Setengah ¦ Halves
- Nol ¦ Zero
^ $f(-\infty) - f(\infty)$.
? Elektron yang jauh **di bawah** $\mu$ nggak membawa arus neto karena? ¦ Electrons far **below** $\mu$ carry no net current because?
+ Kedua kontak mengisinya sama penuh ¦ Both contacts fill those states equally
- Mereka diam ¦ They are at rest
- Mereka terlalu berat ¦ They are too heavy
- Tidak ada keadaan di sana ¦ There are no states there
^ $f_1 - f_2 = 0$.
? Rapat elektron logam 8 kali lebih besar. $E_F$? ¦ A metal's electron density grows 8 times. $E_F$?
+ 4 kali ¦ 4 times
- 8 kali ¦ 8 times
- 2 kali ¦ Twice
- 64 kali ¦ 64 times
^ $n^{2/3}$.
? Peluang terisi 10% terjadi di? ¦ An occupation of 10% occurs at?
+ $\mu + 2.2kT$
- $\mu - 2.2kT$
- $\mu + 10kT$
- $\mu + 0.1kT$
^ $\ln9 = 2.197$.
`),

lesson('na-keadaan', 'na-gelombang', 'Rapat keadaan ¦ Density of states', 'Berapa banyak tempat duduk per elektronvolt, dan kenapa jawabannya bergantung pada jumlah dimensinya. ¦ How many seats per electronvolt, and why the answer depends on the number of dimensions.', String.raw`
. $f$ mengatakan seberapa mungkin sebuah tempat duduk terisi. $D(E)$ mengatakan ada berapa tempat duduk. Rapat elektron adalah $n = \int D(E)f(E)\,dE$. ¦ $f$ says how likely a seat is taken. $D(E)$ says how many seats there are. The electron density is $n = \int D(E)f(E)\,dE$.
# Menghitung titik di ruang k ¦ Counting points in k space
{! Di pita parabola, termasuk dua spin: $D_3 = \frac{1}{2\pi^2}\left(\frac{2m^*}{\hbar^2}\right)^{3/2}\sqrt E$, $D_2 = \frac{m^*}{\pi\hbar^2}$, $D_1 = \frac{1}{\pi\hbar}\sqrt{\frac{2m^*}{E}}$. ¦ In a parabolic band, including both spins: $D_3 = \frac{1}{2\pi^2}\left(\frac{2m^*}{\hbar^2}\right)^{3/2}\sqrt E$, $D_2 = \frac{m^*}{\pi\hbar^2}$, $D_1 = \frac{1}{\pi\hbar}\sqrt{\frac{2m^*}{E}}$.
. **Asumsi:** bahan besar, jadi titik-titik $k$ rapat, satu lembah. ¦ **Assumption:** a large sample, so that $k$ points are dense, and a single valley.
. Syarat batas periodik di panjang $L$ memberi $k = \frac{2\pi}Lj$: satu titik per $\left(\frac{2\pi}L\right)^d$. Jumlah keadaan per volume sampai $k$: ¦ Periodic boundaries over a length $L$ give $k = \frac{2\pi}Lj$: one point per $\left(\frac{2\pi}L\right)^d$. States per volume up to $k$:
= N_3 = \frac{2}{8\pi^3}\cdot\frac{4\pi k^3}3, \qquad N_2 = \frac{2}{4\pi^2}\cdot\pi k^2, \qquad N_1 = \frac{2}{2\pi}\cdot2k
. Masukkan $k = \frac{\sqrt{2m^*E}}\hbar$ dan turunkan terhadap $E$. $\blacksquare$ ¦ Insert $k = \frac{\sqrt{2m^*E}}\hbar$ and differentiate with respect to $E$. $\blacksquare$
. Pangkatnya $E^{d/2-1}$: naik, datar, lalu menukik. Di titik kuantum (0 dimensi) yang tersisa garis-garis tajam. ¦ The power is $E^{d/2-1}$: rising, flat, then falling. In a quantum dot (0 dimensions) only sharp lines remain.
. **Batas berlakunya:** pita yang nggak parabola. Di [grafena](#/electronics/lessons/na-pita) $E \propto k$, dan $D \propto E$. ¦ **Where it stops:** bands that are not parabolic. In [graphene](#/electronics/lessons/na-pita) $E \propto k$, and $D \propto E$.
}
& na-keadaan Rapat keadaan sebuah lapisan GaAs: tangga dua dimensi, dan kurva tiga dimensi yang didekatinya. Geser tebalnya. ¦ The density of states of a GaAs layer: a two-dimensional staircase, and the three-dimensional curve it approaches. Move the thickness.
{= Gas elektron dua dimensi di GaAs dengan $n = 4\cdot10^{11}$ /cm². Energi Ferminya di suhu rendah? ¦ A two-dimensional electron gas in GaAs with $n = 4\cdot10^{11}$ /cm². Its Fermi energy at low temperature?
. $D_2 = 4.18\cdot0.067 = 0.280$ per eV·nm² dan $n = 0.004$ /nm²: $E_F = \frac nD = 14.3$ meV. Kurang dari $kT$ di suhu ruang, tapi 170 K: di helium cair ia logam dua dimensi yang bersih. ¦ $D_2 = 4.18\cdot0.067 = 0.280$ per eV·nm² and $n = 0.004$ /nm²: $E_F = \frac nD = 14.3$ meV. Less than $kT$ at room temperature, yet 170 K: in liquid helium it is a clean two-dimensional metal.
}
# Keajaiban satu dimensi ¦ The one-dimensional miracle
{! Di satu dimensi, untuk **pita apa pun**, keadaan yang bergerak ke kanan punya $D_+(E)\,v(E) = \frac2h$. ¦ In one dimension, for **any band**, the right-moving states obey $D_+(E)\,v(E) = \frac2h$.
. **Asumsi:** satu dimensi, dua spin, satu cabang $k > 0$. ¦ **Assumption:** one dimension, two spins, one branch $k > 0$.
. $D_+ = \frac{2}{2\pi}\frac{dk}{dE}$ dan $v = \frac1\hbar\frac{dE}{dk}$. Kalikan: $\frac{1}{\pi\hbar} = \frac2h$. $\blacksquare$ ¦ $D_+ = \frac{2}{2\pi}\frac{dk}{dE}$ and $v = \frac1\hbar\frac{dE}{dk}$. Multiply: $\frac{1}{\pi\hbar} = \frac2h$. $\blacksquare$
. Pita yang datar punya banyak keadaan yang lambat, pita curam sedikit yang cepat, dan hasil kalinya selalu sama. Dari sinilah [kuantum konduktansi](#/electronics/lessons/na-landauer) berasal. ¦ A flat band has many slow states, a steep one a few fast ones, and the product is always the same. This is where the [conductance quantum](#/electronics/lessons/na-landauer) comes from.
. **Batas berlakunya:** di dua dan tiga dimensi arah geraknya bermacam-macam, dan kamu harus menghitung dulu berapa jalur satu dimensi yang muat. ¦ **Where it stops:** in two and three dimensions directions vary, and you first have to count how many one-dimensional paths fit in.
}
{= Lapisan GaAs tebal punya $D_3$ berapa di 0.1 eV di atas dasar pita? Bandingkan dengan $D_2$ sumur 10 nm dibagi tebalnya. ¦ What is $D_3$ of thick GaAs 0.1 eV above the band edge? Compare with $D_2$ of a 10 nm well divided by its thickness.
. $\frac{1}{2\pi^2}\left(\frac{0.067}{0.0381}\right)^{3/2}\sqrt{0.1} = 0.0374$ /eV·nm³, yaitu $3.7\cdot10^{19}$ /eV·cm³. Sumurnya di bawah $E_2$: $\frac{0.280}{10} = 0.028$. Setiap anak tangga menyentuh kurva 3D dari bawah. ¦ $\frac{1}{2\pi^2}\left(\frac{0.067}{0.0381}\right)^{3/2}\sqrt{0.1} = 0.0374$ /eV·nm³, that is $3.7\cdot10^{19}$ /eV·cm³. The well below $E_2$: $\frac{0.280}{10} = 0.028$. Every stair touches the 3D curve from below.
}
# Tantangan ¦ Challenges
{ (Tangga menyentuh kurva) Buktikan bahwa di $E = E_n$, tepat setelah anak tangga ke-$n$, $\frac{n D_2}{w} = D_3(E_n)$ untuk sumur tak hingga selebar berapa pun. ¦ (Stairs touch the curve) Prove that at $E = E_n$, just after the $n$-th stair, $\frac{nD_2}{w} = D_3(E_n)$ for an infinite well of any width.
. $\sqrt{E_n} = \frac{\hbar\pi n}{w\sqrt{2m^*}}$: $D_3 = \frac{1}{2\pi^2}\cdot\frac{2m^*}{\hbar^2}\cdot\frac{\pi n}w = \frac{m^*n}{\pi\hbar^2w}$. $\blacksquare$ Jadi lapisan tebal pelan-pelan menjadi 3D, dari bawah. ¦ $\sqrt{E_n} = \frac{\hbar\pi n}{w\sqrt{2m^*}}$: $D_3 = \frac{1}{2\pi^2}\cdot\frac{2m^*}{\hbar^2}\cdot\frac{\pi n}w = \frac{m^*n}{\pi\hbar^2w}$. $\blacksquare$ So a thick layer gradually becomes 3D, from below.
}
{ (Kapasitansi kuantum) Menambah muatan ke kanal juga menaikkan $\mu$. Buktikan gerbang melihat $C_{ox}$ seri dengan $C_q = q^2D_2$. Hitung $C_q$ GaAs, dan berapa persen yang hilang kalau $C_{ox} = 2$ µF/cm². ¦ (Quantum capacitance) Adding charge to a channel also raises $\mu$. Prove that a gate sees $C_{ox}$ in series with $C_q = q^2D_2$. Work out $C_q$ for GaAs, and how many percent are lost with $C_{ox} = 2$ µF/cm².
. $qV_G = \frac{q^2n}{C_{ox}} + \mu$, dan $d\mu = \frac{dn}{D_2}$: $\frac{dV_G}{d(qn)} = \frac{1}{C_{ox}} + \frac{1}{q^2D_2}$. $\blacksquare$ 4.48 µF/cm², dan totalnya 1.38: **31% hilang**. Massa kecil bagus untuk kecepatan, tapi buruk untuk muatan. ¦ $qV_G = \frac{q^2n}{C_{ox}} + \mu$, and $d\mu = \frac{dn}{D_2}$: $\frac{dV_G}{d(qn)} = \frac{1}{C_{ox}} + \frac{1}{q^2D_2}$. $\blacksquare$ 4.48 µF/cm², and the total is 1.38: **31% is lost**. A small mass is good for speed but bad for charge.
}
{ (Kerucut) Di grafena $E = \hbar v|k|$ dengan 2 spin dan 2 lembah. Buktikan $D = \frac{2E}{\pi(\hbar v)^2}$ dan, pada $T = 0$, $n = \frac{E_F^2}{\pi(\hbar v)^2}$. Berapa $E_F$ untuk $n = 10^{12}$ /cm² dengan $\hbar v = 0.575$ eV·nm? ¦ (A cone) In graphene $E = \hbar v|k|$ with 2 spins and 2 valleys. Prove $D = \frac{2E}{\pi(\hbar v)^2}$ and, at $T = 0$, $n = \frac{E_F^2}{\pi(\hbar v)^2}$. What is $E_F$ for $n = 10^{12}$ /cm² with $\hbar v = 0.575$ eV·nm?
. $N = \frac{4}{4\pi^2}\pi k^2 = \frac{E^2}{\pi(\hbar v)^2}$, lalu turunkan. $\blacksquare$ $E_F = 0.575\sqrt{0.01\pi} = 102$ meV. ¦ $N = \frac{4}{4\pi^2}\pi k^2 = \frac{E^2}{\pi(\hbar v)^2}$, then differentiate. $\blacksquare$ $E_F = 0.575\sqrt{0.01\pi} = 102$ meV.
}
? $D(E)$ dua dimensi terhadap energi? ¦ How does the two-dimensional $D(E)$ depend on energy?
+ Tetap ¦ It is constant
- Naik sebagai $\sqrt E$ ¦ Rises as $\sqrt E$
- Turun sebagai $\frac1{\sqrt E}$ ¦ Falls as $\frac1{\sqrt E}$
- Naik linear ¦ Rises linearly
^ $\frac{m^*}{\pi\hbar^2}$.
? Massa 4 kali. $D_3$ di energi yang sama? ¦ The mass grows 4 times. $D_3$ at the same energy?
+ 8 kali ¦ 8 times
- 4 kali ¦ 4 times
- 2 kali ¦ Twice
- 16 kali ¦ 16 times
^ $m^{3/2}$.
? $n$ di 2D digandakan pada $T = 0$. $E_F$? ¦ $n$ doubles in 2D at $T = 0$. $E_F$?
+ 2 kali ¦ Twice
- $\sqrt2$ kali ¦ $\sqrt2$ times
- 4 kali ¦ 4 times
- $2^{2/3}$ kali ¦ $2^{2/3}$ times
^ $n = DE_F$.
? Satuan $D_1$? ¦ The units of $D_1$?
+ Per energi per panjang ¦ Per energy per length
- Per energi per volume ¦ Per energy per volume
- Per panjang ¦ Per length
- Energi per panjang ¦ Energy per length
^ Dikali energi memberi elektron per panjang. ¦ Times energy it gives electrons per length.
? Laser titik kuantum punya ambang rendah karena? ¦ Quantum dot lasers have low thresholds because?
+ Semua keadaannya menumpuk di energi yang sama ¦ All their states pile up at one energy
- Titiknya besar ¦ The dots are large
- Nggak punya celah pita ¦ They have no band gap
- Elektronnya lebih berat ¦ Their electrons are heavier
^ $D(E)$ berupa garis. ¦ $D(E)$ is a line.
? Di satu dimensi pita dibuat dua kali lebih datar. $D_+v$? ¦ In one dimension a band is made twice as flat. $D_+v$?
+ Tetap $\frac2h$ ¦ Stays $\frac2h$
- Dua kali ¦ Doubles
- Setengah ¦ Halves
- Empat kali ¦ Four times
^ Keadaan dua kali lebih banyak, dua kali lebih lambat. ¦ Twice the states, half the speed.
`),
];
