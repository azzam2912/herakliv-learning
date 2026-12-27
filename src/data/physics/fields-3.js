// Electromagnetics, part 3: radiation, antennas, diffraction, optical fibre and lasers. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const RADIATION = [
lesson('eg-dipol', 'eg-antena', 'Radiasi ¦ Radiation', 'Muatan yang dipercepat melepaskan sebagian medannya, dan bagian itu nggak pernah kembali. ¦ An accelerated charge lets go of part of its field, and that part never comes back.', String.raw`
. Medan muatan diam turun $\frac{1}{r^2}$, jadi daya yang lewat bola besar, $\sim E^2r^2$, menuju nol. Supaya ada energi yang **pergi**, medannya harus turun hanya $\frac1r$. Dari mana datangnya? ¦ The field of a charge at rest falls as $\frac{1}{r^2}$, so the power through a large sphere, $\sim E^2r^2$, goes to zero. For energy to **leave**, the field must fall only as $\frac1r$. Where does that come from?
# Potensial tertunda ¦ Retarded potentials
{! Solusi $\nabla^2\vec A - \frac{1}{c^2}\frac{\partial^2\vec A}{\partial t^2} = -\mu_0\vec J$ adalah $\vec A(\vec r, t) = \frac{\mu_0}{4\pi}\iiint\frac{\vec J(\vec r', t - R/c)}{R}dV'$ dengan $R = |\vec r - \vec r'|$. ¦ The solution of $\nabla^2\vec A - \frac{1}{c^2}\frac{\partial^2\vec A}{\partial t^2} = -\mu_0\vec J$ is $\vec A(\vec r, t) = \frac{\mu_0}{4\pi}\iiint\frac{\vec J(\vec r', t - R/c)}{R}dV'$ with $R = |\vec r - \vec r'|$.
. **Asumsi:** ruang bebas, dan nggak ada gelombang yang datang dari tak hingga. ¦ **Assumption:** free space, and no waves arriving from infinity.
. Cukup untuk satu sumber titik $q(t)$ di pusat, lalu jumlahkan. Di luar pusat, untuk $\psi(r,t)$ persamaannya $\frac{\partial^2(r\psi)}{\partial r^2} = \frac{1}{c^2}\frac{\partial^2(r\psi)}{\partial t^2}$, jadi $\psi = \frac{f(t - r/c)}{r}$. ¦ One point source $q(t)$ at the origin is enough, then add. Away from the origin, for $\psi(r,t)$ the equation is $\frac{\partial^2(r\psi)}{\partial r^2} = \frac{1}{c^2}\frac{\partial^2(r\psi)}{\partial t^2}$, so $\psi = \frac{f(t - r/c)}{r}$.
. Di bola yang sangat kecil penundaannya hilang dan yang tersisa persamaan Poisson, jadi $f = \frac{\mu_0q}{4\pi}$. $\blacksquare$ ¦ On a very small sphere the delay vanishes and what is left is Poisson's equation, so $f = \frac{\mu_0q}{4\pi}$. $\blacksquare$
. Bacaannya: medan di sini, sekarang, ditentukan oleh arus di sana, $\frac Rc$ yang lalu. ¦ Read it as: the field here and now is set by the current over there, a time $\frac Rc$ ago.
. **Batas berlakunya:** $\frac{f(t+r/c)}{r}$ juga solusi matematis (gelombang yang datang sebelum sumbernya menyala). Kita membuangnya karena sebab-akibat, bukan karena persamaannya. ¦ **Where it stops:** $\frac{f(t+r/c)}{r}$ is also a mathematical solution (waves arriving before the source turns on). We drop it because of causality, not because of the equation.
}
# Dipol Hertz ¦ The Hertzian dipole
{! Kawat pendek $\ell \ll \lambda$ berarus $I\cos\omega t$ memberi di kejauhan $E_\theta = \eta_0\frac{kI\ell}{4\pi r}\sin\theta$ (amplitudo), dan memancarkan $P = \frac{\eta_0k^2I^2\ell^2}{12\pi}$. ¦ A short wire $\ell \ll \lambda$ with current $I\cos\omega t$ gives, far away, $E_\theta = \eta_0\frac{kI\ell}{4\pi r}\sin\theta$ (amplitude), and radiates $P = \frac{\eta_0k^2I^2\ell^2}{12\pi}$.
. **Asumsi:** arus seragam di sepanjang kawat (muatan menumpuk di bola ujungnya), $r \gg \lambda$. ¦ **Assumption:** uniform current along the wire (charge piles up on end caps), $r \gg \lambda$.
. $\vec A = \frac{\mu_0I\ell}{4\pi r}e^{-jkr}\hat z$. Jauh sekali, $\nabla$ hanya mengenai $e^{-jkr}$ (turunan $\frac1r$ memberi $\frac{1}{r^2}$), jadi $\nabla \to -jk\hat r$: $\vec H = \frac{1}{\mu_0}\nabla\times\vec A$ besarnya $\frac{kI\ell}{4\pi r}\sin\theta$, dan $\vec E = \eta_0\vec H\times\hat r$. ¦ $\vec A = \frac{\mu_0I\ell}{4\pi r}e^{-jkr}\hat z$. Far away $\nabla$ acts only on $e^{-jkr}$ (differentiating $\frac1r$ gives $\frac{1}{r^2}$), so $\nabla \to -jk\hat r$: $\vec H = \frac{1}{\mu_0}\nabla\times\vec A$ has size $\frac{kI\ell}{4\pi r}\sin\theta$, and $\vec E = \eta_0\vec H\times\hat r$.
. $P = \int\frac{E_\theta^2}{2\eta_0}r^2d\Omega = \frac{\eta_0k^2I^2\ell^2}{32\pi^2}\cdot2\pi\int_0^\pi\sin^3\theta\,d\theta$, dan integralnya $\frac43$. $\blacksquare$ ¦ $P = \int\frac{E_\theta^2}{2\eta_0}r^2d\Omega = \frac{\eta_0k^2I^2\ell^2}{32\pi^2}\cdot2\pi\int_0^\pi\sin^3\theta\,d\theta$, and the integral is $\frac43$. $\blacksquare$
. Dilihat dari sumbernya, daya itu tampak seperti resistor $P = \frac12R_rI^2$: ¦ Seen from the source that power looks like a resistor, $P = \frac12R_rI^2$:
= R_r = 80\pi^2\left(\frac\ell\lambda\right)^2\ \Omega
. **Batas berlakunya:** pada $r \lesssim \frac{\lambda}{2\pi}$ suku $\frac{1}{r^2}$ dan $\frac{1}{r^3}$ menang. Itu **medan dekat**: energinya bolak-balik, nggak pergi. Kartu NFC hidup di sana. ¦ **Where it stops:** at $r \lesssim \frac{\lambda}{2\pi}$ the $\frac{1}{r^2}$ and $\frac{1}{r^3}$ terms win. That is the **near field**: its energy sloshes back and forth and does not leave. NFC cards live there.
}
{= Antena $\ell = \frac{\lambda}{50}$ dengan resistansi kawat 0.5 Ω. Resistansi radiasi dan efisiensinya? ¦ An antenna with $\ell = \frac{\lambda}{50}$ and 0.5 Ω of wire resistance. Its radiation resistance and efficiency?
. $R_r = 790\cdot0.0004 = 0.316$ Ω, efisiensinya $\frac{0.316}{0.816} = 39\%$. Antena kecil bukan "lebih jelek arahnya"; ia kalah oleh kawatnya sendiri, dan susah dicocokkan. ¦ $R_r = 790\cdot0.0004 = 0.316$ Ω, the efficiency $\frac{0.316}{0.816} = 39\%$. A small antenna does not "aim worse"; it loses to its own wire, and is hard to match.
}
& eg-pola Pola pancaran dipol setegak sumbu vertikal. Geser panjangnya: lewat $\lambda$ ia pecah jadi beberapa berkas. ¦ The radiation pattern of an upright dipole. Move its length: beyond $\lambda$ it breaks up into several beams.
# Satu muatan ¦ A single charge
. Ganti $I\ell$ dengan $q\dot x$: $\omega I\ell \to q\ddot x$. Daya rata-ratanya menjadi **rumus Larmor**, $P = \frac{q^2a^2}{6\pi\varepsilon_0c^3}$. Yang memancar adalah **percepatan**. ¦ Replace $I\ell$ by $q\dot x$: $\omega I\ell \to q\ddot x$. The power becomes **Larmor's formula**, $P = \frac{q^2a^2}{6\pi\varepsilon_0c^3}$. What radiates is **acceleration**.
{= Kenapa atom klasik mustahil? Hitung umur atom hidrogen yang elektronnya mengorbit di $a_0$. ¦ Why is a classical atom impossible? Find the lifetime of a hydrogen atom whose electron orbits at $a_0$.
. $E = -\frac{e^2}{8\pi\varepsilon_0r}$ dan $a = \frac{e^2}{4\pi\varepsilon_0mr^2}$. $\frac{dE}{dt} = -P$ memberi $\dot r = -\frac{4r_e^2c}{3r^2}$ dengan $r_e = 2.82$ fm. ¦ $E = -\frac{e^2}{8\pi\varepsilon_0r}$ and $a = \frac{e^2}{4\pi\varepsilon_0mr^2}$. $\frac{dE}{dt} = -P$ gives $\dot r = -\frac{4r_e^2c}{3r^2}$ with $r_e = 2.82$ fm.
= t = \frac{a_0^3}{4r_e^2c} = 1.6\cdot10^{-11}\ \text{s}
. Kamu masih ada, jadi mekanika klasik salah. ¦ You still exist, so classical mechanics is wrong.
}
# Tantangan ¦ Challenges
{ (Langit biru) Molekul udara yang jauh lebih kecil dari $\lambda$ menjadi dipol $p = \alpha E$ di cahaya matahari. Buktikan daya yang disebarkannya $\propto \frac{1}{\lambda^4}$, dan bandingkan 450 nm dengan 650 nm. ¦ (The blue sky) Air molecules, far smaller than $\lambda$, become dipoles $p = \alpha E$ in sunlight. Prove that the power they scatter is $\propto \frac{1}{\lambda^4}$, and compare 450 nm with 650 nm.
. $I\ell = \dot p$, amplitudo $\omega\alpha E$. $P \propto k^2(\omega\alpha E)^2 \propto \omega^4$. $\blacksquare$ $\left(\frac{650}{450}\right)^4 = 4.35$. ¦ $I\ell = \dot p$ with amplitude $\omega\alpha E$. $P \propto k^2(\omega\alpha E)^2 \propto \omega^4$. $\blacksquare$ $\left(\frac{650}{450}\right)^4 = 4.35$.
. Dipol nggak memancar sepanjang sumbunya, jadi langit pada $90°$ dari matahari terpolarisasi. Lebah menavigasi dengan itu. ¦ A dipole does not radiate along its axis, so the sky at $90°$ from the Sun is polarised. Bees navigate by it.
}
{ (Loop kecil) Loop arus berluas $S$ adalah dipol magnet $m = IS$. Dengan menukar $\vec E \leftrightarrow \eta_0\vec H$ dan $I\ell \to kIS$, cari resistansi radiasinya, lalu bandingkan loop berkeliling $\frac{\lambda}{10}$ dengan dipol sepanjang $\frac{\lambda}{10}$. ¦ (The small loop) A current loop of area $S$ is a magnetic dipole $m = IS$. Swapping $\vec E \leftrightarrow \eta_0\vec H$ and $I\ell \to kIS$, find its radiation resistance, then compare a loop of circumference $\frac{\lambda}{10}$ with a dipole $\frac{\lambda}{10}$ long.
. $R_r = 80\pi^2\left(\frac{kS}{\lambda}\right)^2 = 320\pi^4\left(\frac{S}{\lambda^2}\right)^2$. $\blacksquare$ ¦ $R_r = 80\pi^2\left(\frac{kS}{\lambda}\right)^2 = 320\pi^4\left(\frac{S}{\lambda^2}\right)^2$. $\blacksquare$
. $S = \frac{(\lambda/10)^2}{4\pi} = 7.96\cdot10^{-4}\lambda^2$: 0.0197 Ω, lawan 7.9 Ω. Loop memancar 400 kali lebih buruk: rangkaian di PCB-mu selamat karena jalur baliknya dekat. ¦ $S = \frac{(\lambda/10)^2}{4\pi} = 7.96\cdot10^{-4}\lambda^2$: 0.0197 Ω against 7.9 Ω. A loop radiates 400 times worse: the circuits on your PCB stay quiet because their return path is close.
}
{ Dipol setengah gelombang berarus $I\cos kz$. Buktikan pola medannya $\frac{\cos\left(\frac\pi2\cos\theta\right)}{\sin\theta}$, dan nyatakan $R_r$ sebagai satu integral. ¦ A half-wave dipole carries $I\cos kz$. Prove that its field pattern is $\frac{\cos\left(\frac\pi2\cos\theta\right)}{\sin\theta}$, and write $R_r$ as one integral.
. Jumlahkan dipol kecil dengan beda jalan $z\cos\theta$: $\sin\theta\int_{-\lambda/4}^{\lambda/4}\cos kz\,e^{jkz\cos\theta}dz = \frac{2}{k}\cdot\frac{\cos\left(\frac\pi2\cos\theta\right)}{\sin\theta}$. $\blacksquare$ ¦ Add up small dipoles with path difference $z\cos\theta$: $\sin\theta\int_{-\lambda/4}^{\lambda/4}\cos kz\,e^{jkz\cos\theta}dz = \frac{2}{k}\cdot\frac{\cos\left(\frac\pi2\cos\theta\right)}{\sin\theta}$. $\blacksquare$
= R_r = 60\int_0^\pi\frac{\cos^2\left(\frac\pi2\cos\theta\right)}{\sin\theta}d\theta = 60\cdot1.219 = 73.1\ \Omega
. Langsung cocok dengan kabel 75 Ω. Itu sebabnya dipol setengah gelombang ada di mana-mana. ¦ A direct match for 75 Ω cable. That is why the half-wave dipole is everywhere.
}
? Medan radiasi turun dengan jarak seperti? ¦ A radiation field falls with distance as?
+ $\frac1r$
- $\frac{1}{r^2}$
- $\frac{1}{r^3}$
- $e^{-r}$
^ Supaya $E^2r^2$ tetap. ¦ So that $E^2r^2$ stays constant.
? Muatan bergerak lurus dengan kecepatan tetap di ruang hampa memancar? ¦ A charge moving at constant velocity in empty space radiates?
+ Nggak ¦ No
- Ya, sebanding $v$ ¦ Yes, as $v$
- Ya, sebanding $v^2$ ¦ Yes, as $v^2$
- Ya, ke belakang ¦ Yes, backwards
^ Ikut bergerak bersamanya, ia diam. ¦ Move along with it and it is at rest.
? Frekuensi digandakan, dipol Hertz dan arusnya tetap. Dayanya? ¦ The frequency doubles, the Hertzian dipole and its current stay. The power?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- 16 kali ¦ 16 times
- Tetap ¦ Unchanged
^ $k^2$.
? Antena tegak memancar paling lemah ke arah? ¦ An upright antenna radiates least towards?
+ Atas ¦ Straight up
- Cakrawala ¦ The horizon
- Utara ¦ North
- $45°$
^ $\sin\theta$ nol di sumbunya. ¦ $\sin\theta$ is zero on its axis.
? $\ell = \frac{\lambda}{20}$. $R_r$ dipol Hertz? ¦ $\ell = \frac{\lambda}{20}$. $R_r$ of a Hertzian dipole?
+ 2.0 Ω
- 39 Ω
- 0.2 Ω
- 73 Ω
^ $\frac{790}{400}$.
? Medan dekat NFC (13.56 MHz) berakhir di sekitar? ¦ The near field of NFC (13.56 MHz) ends at about?
+ 3.5 m
- 22 m
- 10 cm
- 1 km
^ $\frac{\lambda}{2\pi}$.
`),

lesson('eg-antena', 'eg-antena', 'Antena dan susunan ¦ Antennas and arrays', 'Penguatan, luas efektif, dan persamaan yang menjelaskan kenapa Voyager masih terdengar dari luar tata surya. ¦ Gain, effective area, and the equation that explains why Voyager can still be heard from beyond the solar system.', String.raw`
. **Penguatan** $G$ adalah berapa kali lebih kuat antena memancar ke satu arah dibanding kalau dayanya dibagi rata ke segala arah. Antena nggak menambah daya. Ia mengarahkannya. ¦ The **gain** $G$ is how many times more strongly an antenna radiates in one direction than if its power went out evenly. An antenna adds no power. It aims it.
= S = \frac{P_tG_t}{4\pi r^2}, \qquad P_r = SA_e
# Memancar dan menerima itu sama ¦ Sending and receiving are the same
{! Untuk **setiap** antena, luas efektif saat menerima dan penguatan saat memancar terhubung oleh $A_e = \frac{\lambda^2}{4\pi}G$. ¦ For **every** antenna the effective area when receiving and the gain when sending are tied by $A_e = \frac{\lambda^2}{4\pi}G$.
. **Asumsi:** antena tanpa rugi, cocok, polarisasi searah, dan di antaranya bahan yang biasa (resiprokal). ¦ **Assumption:** lossless, matched antennas of the same polarisation, with ordinary (reciprocal) matter between them.
. **Perbandingannya sama untuk semua.** Antena 1 dan 2 berjauhan $r$. Kirim dari 1: $\frac{P_2}{P_1} = \frac{G_1A_2}{4\pi r^2}$. Kirim dari 2: $\frac{G_2A_1}{4\pi r^2}$. Resiprositas (matriks impedansi simetris) membuat keduanya sama, jadi $\frac{A_1}{G_1} = \frac{A_2}{G_2}$. ¦ **The ratio is the same for all.** Antennas 1 and 2 stand $r$ apart. Send from 1: $\frac{P_2}{P_1} = \frac{G_1A_2}{4\pi r^2}$. Send from 2: $\frac{G_2A_1}{4\pi r^2}$. Reciprocity (a symmetric impedance matrix) makes them equal, so $\frac{A_1}{G_1} = \frac{A_2}{G_2}$.
. **Hitung untuk satu antena.** Dipol Hertz: $G = \frac{\sin^2\theta}{\text{rata-ratanya}} = \frac32$ di khatulistiwa. Medan $E$ memberi tegangan $E\ell$, dan beban yang cocok menerima $\frac{(E\ell)^2}{8R_r}$. Dengan $S = \frac{E^2}{2\eta_0}$ dan $R_r = \frac{2\pi\eta_0}{3}\frac{\ell^2}{\lambda^2}$: $A_e = \frac{\eta_0\ell^2}{4R_r} = \frac{3\lambda^2}{8\pi}$. Perbandingannya $\frac{\lambda^2}{4\pi}$. $\blacksquare$ ¦ **Compute it for one antenna.** Hertzian dipole: $G = \frac{\sin^2\theta}{\text{its average}} = \frac32$ at the equator. A field $E$ gives a voltage $E\ell$, and a matched load takes $\frac{(E\ell)^2}{8R_r}$. With $S = \frac{E^2}{2\eta_0}$ and $R_r = \frac{2\pi\eta_0}{3}\frac{\ell^2}{\lambda^2}$: $A_e = \frac{\eta_0\ell^2}{4R_r} = \frac{3\lambda^2}{8\pi}$. The ratio is $\frac{\lambda^2}{4\pi}$. $\blacksquare$
. Yang mengejutkan: luas efektif dipol nggak bergantung pada panjangnya. Kawat 1 mm menangkap sama banyak dengan 1 cm, **kalau** rugi dan pencocokannya sempurna. ¦ The surprise: a dipole's effective area does not depend on its length. A 1 mm wire catches as much as 1 cm, **if** loss and matching are perfect.
. **Batas berlakunya:** isolator ferit melanggar resiprositas, dan rumus ini butuh medan jauh, $r > \frac{2D^2}{\lambda}$. ¦ **Where it stops:** ferrite isolators break reciprocity, and the formula needs the far field, $r > \frac{2D^2}{\lambda}$.
}
. Gabungkan jadi **persamaan Friis**: $\frac{P_r}{P_t} = G_tG_r\left(\frac{\lambda}{4\pi r}\right)^2$. ¦ Together they make the **Friis equation**: $\frac{P_r}{P_t} = G_tG_r\left(\frac{\lambda}{4\pi r}\right)^2$.
{= Voyager 1: 23 W di 8.4 GHz, antena 48 dBi, jarak $2.4\cdot10^{10}$ km. Bumi memakai piringan 70 m (74 dBi). Daya yang diterima? ¦ Voyager 1: 23 W at 8.4 GHz, a 48 dBi antenna, $2.4\cdot10^{10}$ km away. Earth uses a 70 m dish (74 dBi). The power received?
. Rugi jalur: $20\log\frac{4\pi\cdot2.4\cdot10^{13}}{0.0357} = 318.5$ dB. $43.6 + 48 + 74 - 318.5 = -152.9$ dBm. ¦ Path loss: $20\log\frac{4\pi\cdot2.4\cdot10^{13}}{0.0357} = 318.5$ dB. $43.6 + 48 + 74 - 318.5 = -152.9$ dBm.
. Itu $5\cdot10^{-19}$ W. Derau penerima 20 K di lebar 1 Hz hanya $2.8\cdot10^{-22}$ W, jadi masih ada ruang untuk sekitar ratusan bit per detik. ¦ That is $5\cdot10^{-19}$ W. The noise of a 20 K receiver in 1 Hz is only $2.8\cdot10^{-22}$ W, so there is room left for hundreds of bits per second.
}
# Susunan antena ¦ Antenna arrays
{! $N$ antena sama berjarak $d$ dengan beda fase $\alpha$ antar tetangga memancarkan pola satu antena dikali $|AF| = \left|\frac{\sin(N\psi/2)}{\sin(\psi/2)}\right|$, $\psi = kd\sin\theta + \alpha$. Berkas utamanya di $\sin\theta_0 = -\frac{\alpha}{kd}$. ¦ $N$ equal antennas a distance $d$ apart with phase step $\alpha$ between neighbours radiate the pattern of one antenna times $|AF| = \left|\frac{\sin(N\psi/2)}{\sin(\psi/2)}\right|$, $\psi = kd\sin\theta + \alpha$. The main beam lies at $\sin\theta_0 = -\frac{\alpha}{kd}$.
. **Asumsi:** medan jauh, dan antena nggak saling memengaruhi (kopling diabaikan). $\theta$ dihitung dari tegak lurus barisannya. ¦ **Assumption:** the far field, and antennas that do not affect each other (coupling ignored). $\theta$ is measured from the perpendicular of the row.
. Medannya $\sum_{n=0}^{N-1}e^{jn\psi}$, deret geometri. Terbesar $N$ di $\psi = 0$. $\blacksquare$ ¦ The field is $\sum_{n=0}^{N-1}e^{jn\psi}$, a geometric series. Greatest, $N$, at $\psi = 0$. $\blacksquare$
. Persis respons [filter FIR](#/signals/lessons/transformasi-fourier) rata-rata: ruang menggantikan waktu, arah menggantikan frekuensi. Berkasnya selebar $\approx\frac{0.886\lambda}{Nd\cos\theta_0}$. ¦ It is exactly the response of an averaging [FIR filter](#/signals/lessons/transformasi-fourier): space replaces time, direction replaces frequency. The beam is about $\frac{0.886\lambda}{Nd\cos\theta_0}$ wide.
. **Batas berlakunya:** kalau $\frac d\lambda > \frac{1}{1+|\sin\theta_0|}$, berkas kedua yang sama kuat muncul (*grating lobe*). Itu aliasing, di ruang. Karena itu $d = \frac\lambda2$. ¦ **Where it stops:** if $\frac d\lambda > \frac{1}{1+|\sin\theta_0|}$ a second beam of equal strength appears (a grating lobe). That is aliasing, in space. Hence $d = \frac\lambda2$.
}
& eg-susunan Pola 8 antena berjarak $\frac\lambda2$ (skala medan). Geser arah berkasnya, tanpa ada yang bergerak. ¦ The pattern of 8 antennas $\frac\lambda2$ apart (field scale). Move the beam, with nothing moving.
{= Susunan 8 antena, $d = \frac\lambda2$, diarahkan ke $30°$. Beda fase dan lebar berkasnya? ¦ An array of 8 antennas, $d = \frac\lambda2$, aimed at $30°$. Its phase step and beam width?
. $\alpha = -\pi\sin30° = -90°$. Lebarnya $\frac{0.886}{4\cos30°} = 0.256$ rad $= 14.7°$. ¦ $\alpha = -\pi\sin30° = -90°$. Its width is $\frac{0.886}{4\cos30°} = 0.256$ rad $= 14.7°$.
. Menara 5G dan Starlink menggerakkan berkas begini ribuan kali per detik. ¦ 5G towers and Starlink move beams like this thousands of times per second.
}
# Tantangan ¦ Challenges
{ (Radar) Sasaran berpenampang $\sigma$ memantulkan daya yang mengenainya ke segala arah. Buktikan $P_r = \frac{P_tG^2\lambda^2\sigma}{(4\pi)^3r^4}$. Untuk menggandakan jangkauan, daya harus naik berapa kali? ¦ (Radar) A target of cross-section $\sigma$ scatters the power that hits it in all directions. Prove that $P_r = \frac{P_tG^2\lambda^2\sigma}{(4\pi)^3r^4}$. To double the range, by how much must the power rise?
. $\frac{P_tG}{4\pi r^2}\cdot\sigma\cdot\frac{1}{4\pi r^2}\cdot\frac{\lambda^2G}{4\pi}$. $\blacksquare$ 16 kali. Pesawat siluman yang mengurangi $\sigma$ seribu kali hanya memendekkan jangkauan 5.6 kali. ¦ $\frac{P_tG}{4\pi r^2}\cdot\sigma\cdot\frac{1}{4\pi r^2}\cdot\frac{\lambda^2G}{4\pi}$. $\blacksquare$ 16 times. A stealth aircraft that cuts $\sigma$ a thousandfold shortens the range only 5.6 times.
}
{ (Kardioid) Dua antena berjarak $\frac\lambda4$. Pilih fasenya supaya nggak ada yang dipancarkan ke satu arah sepanjang barisan. Berapa medan ke arah sebaliknya? ¦ (The cardioid) Two antennas $\frac\lambda4$ apart. Choose the phase so that nothing is radiated in one direction along the row. What is the field in the opposite direction?
. Sepanjang barisan $\psi = \pm\frac\pi2 + \alpha$. Dengan $\alpha = -\frac\pi2$: satu arah $\psi = 0$ (medan 2 kali), arah lain $\psi = -\pi$ (nol). Penundaan ruang dan penundaan fase saling menambah atau menghapus. $\blacksquare$ ¦ Along the row $\psi = \pm\frac\pi2 + \alpha$. With $\alpha = -\frac\pi2$: one way $\psi = 0$ (twice the field), the other $\psi = -\pi$ (zero). Delay in space and delay in phase add or cancel. $\blacksquare$
}
{ Buktikan rata-rata $G$ ke semua arah tepat 1 untuk antena tanpa rugi, dan simpulkan rata-rata $A_e$ setiap antena adalah $\frac{\lambda^2}{4\pi}$. Apa artinya untuk ponsel di 28 GHz dibanding 2.8 GHz? ¦ Prove that $G$ averaged over all directions is exactly 1 for a lossless antenna, and conclude that the average $A_e$ of any antenna is $\frac{\lambda^2}{4\pi}$. What does that mean for a phone at 28 GHz compared with 2.8 GHz?
. $\frac{1}{4\pi}\int G\,d\Omega = \frac{1}{4\pi}\int\frac{4\pi r^2S}{P}d\Omega = \frac PP = 1$. $\blacksquare$ ¦ By definition $\frac{1}{4\pi}\int G\,d\Omega = \frac{1}{4\pi}\int\frac{4\pi r^2S}{P}d\Omega = \frac PP = 1$. $\blacksquare$
. Di 28 GHz satu antena segala arah menangkap 100 kali lebih sedikit. Yang "hilang" bukan di udara, tapi di luas antenanya. Obatnya mengisi luas yang sama dengan 100 antena kecil, dan harus mengarahkannya. ¦ At 28 GHz one all-round antenna catches 100 times less. The "loss" is not in the air but in the antenna's area. The cure is to fill the same area with 100 small antennas, which must then be aimed.
}
? Penguatan 20 dBi berarti? ¦ A gain of 20 dBi means?
+ 100 kali lebih kuat di arah terbaiknya ¦ 100 times stronger in its best direction
- Daya total 100 kali ¦ 100 times the total power
- 20 kali lebih kuat ¦ 20 times stronger
- Tegangan 100 kali ¦ 100 times the voltage
^ Dayanya dikumpulkan, bukan ditambah. ¦ The power is gathered, not added.
? Jarak digandakan di ruang bebas. Daya terima turun? ¦ The distance doubles in free space. The received power drops by?
+ 6 dB
- 3 dB
- 12 dB
- 2 dB
^ $\frac{1}{r^2}$.
? Piringan 10 m di 3 GHz, efisiensi 100%. $G$? ¦ A 10 m dish at 3 GHz, 100% efficient. $G$?
+ 99 000 (50 dB)
- 9900 (40 dB)
- 314 (25 dB)
- 31 400 (45 dB)
^ $\left(\frac{\pi D}{\lambda}\right)^2$.
? 16 antena dibanding 1, daya total sama. Kerapatan daya di puncak berkas? ¦ 16 antennas compared with 1, same total power. The power density at the peak of the beam?
+ 16 kali ¦ 16 times
- 4 kali ¦ 4 times
- 256 kali ¦ 256 times
- Sama ¦ The same
^ Medan per antena $\frac14$, jumlahnya 4 kali, dikuadratkan 16. ¦ Field per antenna $\frac14$, the sum 4 times, squared 16.
? $d = \lambda$ dan berkas ke depan ($0°$). Berkas lain yang sama kuat ada di? ¦ $d = \lambda$ and the beam straight ahead ($0°$). Another beam of equal strength lies at?
+ $\pm90°$
- $\pm45°$
- $\pm30°$
- Nggak ada ¦ Nowhere
^ $kd\sin\theta = 2\pi$.
? Antena polarisasi tegak dan mendatar saling berhadapan. Daya yang diterima? ¦ A vertical and a horizontal antenna face each other. The received power?
+ Hampir nol ¦ Almost zero
- Setengah ¦ Half
- Penuh ¦ All
- Seperempat ¦ A quarter
^ $\vec E\cdot\hat\ell = 0$.
`),

lesson('eg-difraksi', 'eg-antena', 'Celah dan difraksi ¦ Apertures and diffraction', 'Medan jauh adalah transformasi Fourier dari bukaannya. Setiap piringan, lensa, dan teleskop tunduk padanya. ¦ The far field is the Fourier transform of the opening. Every dish, lens and telescope obeys it.', String.raw`
. Piringan parabola, lensa, dan lubang di layar melakukan hal yang sama: mereka memberi medan tertentu di sebuah bidang. Apa yang terjadi jauh di sana sudah ditentukan oleh bidang itu saja. ¦ A parabolic dish, a lens and a hole in a screen all do the same thing: they set up some field on a plane. What happens far away is decided by that plane alone.
# Medan jauh adalah Fourier ¦ The far field is Fourier
{! Bukaan dengan medan $E(x)$ memberi di arah $\theta$ yang jauh $F(\theta) \propto \int E(x)e^{jkx\sin\theta}dx$. ¦ An aperture with field $E(x)$ gives, in a distant direction $\theta$, $F(\theta) \propto \int E(x)e^{jkx\sin\theta}dx$.
. **Asumsi:** $r > \frac{2D^2}{\lambda}$, bukaannya beberapa $\lambda$ atau lebih, sudut kecil. ¦ **Assumption:** $r > \frac{2D^2}{\lambda}$, an aperture of several $\lambda$ or more, small angles.
. (Huygens) Tiap potong memancar $\frac{e^{-jkR}}{R}$. Dari jauh $R \approx r - x\sin\theta + \frac{x^2}{2r}$. Suku ketiga memberi fase paling besar $\frac{kD^2}{8r}$, yang di bawah $\frac{\pi}{8}$ kalau $r > \frac{2D^2}{\lambda}$. Buang, dan yang tersisa integral di atas. $\blacksquare$ ¦ (Huygens) Every piece radiates $\frac{e^{-jkR}}{R}$. From afar $R \approx r - x\sin\theta + \frac{x^2}{2r}$. The third term gives a phase of at most $\frac{kD^2}{8r}$, below $\frac{\pi}{8}$ if $r > \frac{2D^2}{\lambda}$. Drop it, and the integral above remains. $\blacksquare$
. Jadi semua hukum Fourier berlaku: bukaan sempit, berkas lebar. Bukaan tajam, lobus samping besar. ¦ So every Fourier law applies: a narrow aperture, a wide beam. A sharp-edged aperture, large sidelobes.
. **Batas berlakunya:** sebuah lensa membawa medan jauh itu ke titik apinya. Di antara keduanya ada difraksi Fresnel, dengan suku kuadratnya. ¦ **Where it stops:** a lens brings that far field to its focus. In between lies Fresnel diffraction, quadratic term included.
}
| Bukaan ¦ Aperture | Lebar setengah daya ¦ Half-power width | Lobus samping ¦ Sidelobe
| Celah seragam ¦ Uniform slit | $0.886\frac\lambda D$ | $-13.3$ dB
| Celah kosinus ¦ Cosine slit | $1.189\frac\lambda D$ | $-23.0$ dB
| Lingkaran seragam ¦ Uniform circle | $1.03\frac\lambda D$ | $-17.6$ dB
{= Teleskop Hubble: 2.4 m, 550 nm. Seberapa kecil yang bisa dibedakannya di bulan? ¦ The Hubble telescope: 2.4 m, 550 nm. How small a detail can it make out on the Moon?
. Nol pertama lingkaran seragam di $\frac{1.22\lambda}{D} = 2.8\cdot10^{-7}$ rad. Di 384 000 km: 107 m. Bendera Apollo mustahil terlihat, seberapa pun bagus kameranya. ¦ The first zero of a uniform circle is at $\frac{1.22\lambda}{D} = 2.8\cdot10^{-7}$ rad. At 384,000 km: 107 m. The Apollo flag cannot be seen, however good the camera.
}
# Penguatan terbesar ¦ The greatest gain
{! Bukaan seluas $A$ punya penguatan paling besar $G = \frac{4\pi A}{\lambda^2}$, dan itu hanya tercapai dengan medan seragam. ¦ An aperture of area $A$ has a gain of at most $G = \frac{4\pi A}{\lambda^2}$, reached only with a uniform field.
. **Asumsi:** bukaan besar dibanding $\lambda$, fase hanya boleh linear. ¦ **Assumption:** an aperture large compared with $\lambda$, with at most a linear phase.
. Medan di depan pada jarak $r$: $\frac{1}{\lambda r}\left|\iint E\,dA\right|$. Daya yang lewat: $\iint\frac{|E|^2}{2\eta_0}dA$. Jadi ¦ The field straight ahead at distance $r$: $\frac{1}{\lambda r}\left|\iint E\,dA\right|$. The power passing: $\iint\frac{|E|^2}{2\eta_0}dA$. So
= G = \frac{4\pi r^2S}{P} = \frac{4\pi}{\lambda^2}\cdot\frac{\left|\iint E\,dA\right|^2}{\iint|E|^2dA} \le \frac{4\pi A}{\lambda^2}
. dengan Cauchy-Schwarz terhadap fungsi 1, sama hanya kalau $E$ konstan. $\blacksquare$ ¦ by Cauchy–Schwarz against the function 1, with equality only for constant $E$. $\blacksquare$
. Perbandingannya adalah **efisiensi bukaan**. Dan hasilnya cocok dengan $A_e = \frac{\lambda^2}{4\pi}G$. ¦ The ratio is the **aperture efficiency**. And the result agrees with $A_e = \frac{\lambda^2}{4\pi}G$.
. **Batas berlakunya:** antena kecil bisa melampaui $\frac{4\pi A}{\lambda^2}$ secara teori (*supergain*) dengan arus yang luar biasa besar dan berlawanan arah, yang mati oleh rugi. ¦ **Where it stops:** a small antenna can in theory exceed $\frac{4\pi A}{\lambda^2}$ (supergain) with enormous opposing currents, which loss then kills.
}
{= Celah dengan medan $\cos\frac{\pi x}{D}$ dibanding seragam. Efisiensinya, dan kenapa mau memakainya? ¦ A slit with field $\cos\frac{\pi x}{D}$ compared with uniform. Its efficiency, and why use it?
. $\frac{\left(\int\cos\right)^2}{D\int\cos^2} = \frac{(2D/\pi)^2}{D\cdot D/2} = \frac{8}{\pi^2} = 81\%$. Rugi 0.9 dB, tapi lobus sampingnya turun dari $-13$ ke $-23$ dB. Radar yang nggak mau tertipu pantulan dari samping dengan senang hati membayar. ¦ $\frac{\left(\int\cos\right)^2}{D\int\cos^2} = \frac{(2D/\pi)^2}{D\cdot D/2} = \frac{8}{\pi^2} = 81\%$. It costs 0.9 dB, but sidelobes fall from $-13$ to $-23$ dB. A radar that does not want to be fooled by echoes from the side gladly pays.
}
& eg-bukaan Pola celah dengan medan $c + (1-c)\cos\frac{\pi x}{D}$, dalam dB. Geser $c$ dari seragam ke kosinus. ¦ The pattern of a slit with field $c + (1-c)\cos\frac{\pi x}{D}$, in dB. Move $c$ from uniform to cosine.
# Tantangan ¦ Challenges
{ (Ruze) Permukaan piringan meleset acak dengan rms $\epsilon$. Buktikan penguatannya turun $e^{-(4\pi\epsilon/\lambda)^2}$ dan cari ketelitian yang dibutuhkan supaya rugi 1 dB. ¦ (Ruze) A dish's surface is off by random errors with rms $\epsilon$. Prove that its gain falls by $e^{-(4\pi\epsilon/\lambda)^2}$ and find the accuracy needed for a loss of 1 dB.
. Pantulan menggandakan galatnya, jadi fasenya $\phi = \frac{4\pi}{\lambda}\cdot$ galat. Medan di depan rata-rata $\overline{e^{j\phi}} = e^{-\sigma^2/2}$ untuk galat Gauss (banyak petak bebas). Dayanya $e^{-\sigma^2}$, $\sigma = \frac{4\pi\epsilon}{\lambda}$. $\blacksquare$ ¦ Reflection doubles the error, so the phase is $\phi = \frac{4\pi}{\lambda}\cdot$ error. The field straight ahead averages $\overline{e^{j\phi}} = e^{-\sigma^2/2}$ for Gaussian errors (many independent patches). Power: $e^{-\sigma^2}$, $\sigma = \frac{4\pi\epsilon}{\lambda}$. $\blacksquare$
. 1 dB: $\sigma^2 = 0.230$, $\epsilon = \frac{\lambda}{26}$. Piringan 70 m di 8.4 GHz harus benar sampai 1.4 mm. ¦ 1 dB: $\sigma^2 = 0.230$, $\epsilon = \frac{\lambda}{26}$. A 70 m dish at 8.4 GHz must be true to 1.4 mm.
}
{ (Pelat zona) Gambar lingkaran berjari-jari $r_n = \sqrt{n\lambda f}$ dan gelapkan tiap cincin kedua. Buktikan ia memfokuskan cahaya di jarak $f$. Berapa kali lebih terang dari tanpa pelat kalau 10 cincin terbuka? ¦ (The zone plate) Draw circles of radius $r_n = \sqrt{n\lambda f}$ and blacken every other ring. Prove that it focuses light at a distance $f$. How many times brighter than without the plate if 10 rings are open?
. Jarak dari cincin ke fokus $\sqrt{f^2+r_n^2} \approx f + \frac{r_n^2}{2f} = f + \frac{n\lambda}{2}$: cincin bertetangga berlawanan fase, dan luasnya sama. Buang yang ganjil dan sisanya searah. $\blacksquare$ ¦ The distance from a ring to the focus is $\sqrt{f^2+r_n^2} \approx f + \frac{r_n^2}{2f} = f + \frac{n\lambda}{2}$: neighbouring rings have opposite phase and equal area. Remove the odd ones and the rest line up. $\blacksquare$
. Tiap cincin menyumbang $\pm2$ kali medan tanpa halangan (deret selang-seling $2 - 2 + 2 - \dots$ berjumlah 1). Sepuluh cincin: medan 20 kali, terang **400 kali**. Lensa sinar X dibuat begini, karena nggak ada kaca untuk sinar X. ¦ Each ring contributes $\pm2$ times the unobstructed field (the alternating series $2 - 2 + 2 - \dots$ sums to 1). Ten rings: 20 times the field, **400 times** as bright. X-ray lenses are made this way, since there is no glass for X-rays.
}
{ (Berkas Gauss) Berkas berprofil $e^{-x^2/w_0^2}$ melebar. Buktikan setengah sudutnya $\frac{\lambda}{\pi w_0}$ dan bahwa nggak ada bentuk lain dengan hasil kali $\Delta x\,\Delta k_x$ lebih kecil. Sebesar apa titik laser pointer ($w_0 = 0.5$ mm, 650 nm) di dinding 100 m? ¦ (The Gaussian beam) A beam with profile $e^{-x^2/w_0^2}$ spreads. Prove that its half-angle is $\frac{\lambda}{\pi w_0}$ and that no other shape has a smaller product $\Delta x\,\Delta k_x$. How big is a laser pointer's spot ($w_0 = 0.5$ mm, 650 nm) on a wall 100 m away?
. Fourier dari $e^{-x^2/w_0^2}$ adalah $e^{-k_x^2w_0^2/4}$, jadi jatuh ke $\frac1e$ di $k_x = \frac{2}{w_0}$ dan $\theta = \frac{k_x}{k} = \frac{\lambda}{\pi w_0}$. Batas bawahnya adalah [ketidakpastian](#/quantum/lessons/ku-ketidakpastian), dan Gauss mencapainya. $\blacksquare$ ¦ The Fourier transform of $e^{-x^2/w_0^2}$ is $e^{-k_x^2w_0^2/4}$, falling to $\frac1e$ at $k_x = \frac{2}{w_0}$, and $\theta = \frac{k_x}{k} = \frac{\lambda}{\pi w_0}$. The lower bound is the [uncertainty principle](#/quantum/lessons/ku-ketidakpastian), and the Gaussian reaches it. $\blacksquare$
. $\theta = 0.414$ mrad: jari-jari 4.1 cm di 100 m. Lebarkan dulu berkasnya sepuluh kali dan titiknya di sana malah lebih kecil. ¦ $\theta = 0.414$ mrad: a radius of 4.1 cm at 100 m. Widen the beam tenfold first and the spot over there gets smaller.
}
? Diameter piringan digandakan. $G$ naik? ¦ The diameter of a dish is doubled. $G$ rises by?
+ 6 dB
- 3 dB
- 12 dB
- 2 dB
^ Luasnya 4 kali. ¦ Four times the area.
? Kenapa lensa HP kecil kabur oleh difraksi di $f/8$ tapi nggak di $f/2$? ¦ Why is a phone's small lens blurred by diffraction at $f/8$ but not at $f/2$?
+ Titik fokusnya selebar $\approx\lambda\cdot f/\#$ ¦ Its focal spot is about $\lambda\cdot f/\#$ wide
- Karena cahayanya kurang ¦ Because there is less light
- Karena kedalamannya ¦ Because of depth of field
- Karena lensanya plastik ¦ Because the lens is plastic
^ $\frac\lambda D\cdot f$. Di $f/8$ itu 4 sampai 5 µm, piksel hanya 1 µm. ¦ $\frac\lambda D\cdot f$. At $f/8$ that is 4 to 5 µm, while a pixel is only 1 µm.
? Medan jauh piringan 3 m di 12 GHz mulai di sekitar? ¦ The far field of a 3 m dish at 12 GHz begins at about?
+ 720 m
- 120 m
- 3 m
- 7 km
^ $\frac{2D^2}{\lambda}$.
? Lobus samping rendah dibayar dengan? ¦ Low sidelobes are paid for with?
+ Berkas utama yang lebih lebar ¦ A wider main beam
- Daya yang lebih besar ¦ More power
- Panjang gelombang yang lebih pendek ¦ A shorter wavelength
- Nggak ada ¦ Nothing
^ Sama dengan jendela di [analisis spektrum](#/signals). ¦ The same as windows in [spectral analysis](#/signals).
? Bukaan digeser 1 m ke samping. Pola dayanya di kejauhan? ¦ An aperture is shifted 1 m sideways. Its distant power pattern?
+ Sama, hanya fasenya berubah ¦ The same, only its phase changes
- Bergeser 1 m ¦ Shifts by 1 m
- Berputar ¦ Rotates
- Melebar ¦ Widens
^ Geseran di $x$ adalah faktor fase di Fourier. ¦ A shift in $x$ is a phase factor in Fourier.
? Dua teleskop radio berjarak 1000 km dipakai bersama. Ketajamannya setara piringan sebesar? ¦ Two radio telescopes 1000 km apart are used together. Their sharpness equals a dish of?
+ 1000 km
- 500 km
- Jumlah diameternya ¦ The sum of their diameters
- Satu piringan ¦ One dish
^ Yang menentukan jarak terjauh. Kepekaannya tetap menurut luas. ¦ The longest separation decides. Sensitivity still follows area.
`),

lesson('eg-serat', 'eg-antena', 'Serat optik dan laser ¦ Optical fibres and lasers', 'Sehelai kaca yang menuntun cahaya ribuan kilometer, dan resonator yang mulai berosilasi sendiri. ¦ A strand of glass that guides light for thousands of kilometres, and a resonator that starts to oscillate by itself.', String.raw`
. Serat optik adalah pandu gelombang tanpa logam. Dindingnya pantulan total, dan medannya keluar sedikit ke selubung. ¦ An optical fibre is a waveguide without metal. Its walls are total reflection, and its field reaches a little way into the cladding.
# Mode di lembaran ¦ Modes of a slab
{! Lembaran setebal $d$ berindeks $n_1$ di antara $n_2 < n_1$ memandu $1 + \left\lfloor\frac{2V}{\pi}\right\rfloor$ mode TE, dengan $V = \frac{\pi d}{\lambda_0}\sqrt{n_1^2 - n_2^2}$. Paling sedikit selalu satu. ¦ A slab of thickness $d$ and index $n_1$ between $n_2 < n_1$ guides $1 + \left\lfloor\frac{2V}{\pi}\right\rfloor$ TE modes, with $V = \frac{\pi d}{\lambda_0}\sqrt{n_1^2 - n_2^2}$. There is always at least one.
. **Asumsi:** bahan tanpa rugi, lembaran tak hingga lebar, $\vec E$ sejajar lembaran. ¦ **Assumption:** lossless materials, an infinitely wide slab, $\vec E$ parallel to it.
. Di dalam $E \propto \cos\kappa x$ atau $\sin\kappa x$, di luar $e^{-\gamma|x|}$, dengan $\kappa^2 + \gamma^2 = \left(\frac{2\pi}{\lambda_0}\right)^2(n_1^2 - n_2^2)$. Tulis $u = \frac{\kappa d}{2}$, $w = \frac{\gamma d}{2}$: $u^2 + w^2 = V^2$. ¦ Inside $E \propto \cos\kappa x$ or $\sin\kappa x$, outside $e^{-\gamma|x|}$, with $\kappa^2 + \gamma^2 = \left(\frac{2\pi}{\lambda_0}\right)^2(n_1^2 - n_2^2)$. Write $u = \frac{\kappa d}{2}$, $w = \frac{\gamma d}{2}$: $u^2 + w^2 = V^2$.
. $E$ dan $\frac{dE}{dx}$ kontinu di tepi: $w = u\tan u$ (genap) atau $w = -u\cot u$ (ganjil). Tiap selang $u$ selebar $\frac\pi2$ memuat tepat satu cabang yang naik dari 0 ke $\infty$, dan lingkaran berjari-jari $V$ memotongnya sekali kalau cabang itu mulai sebelum $V$. $\blacksquare$ ¦ $E$ and $\frac{dE}{dx}$ continuous at the edge: $w = u\tan u$ (even) or $w = -u\cot u$ (odd). Each interval of $u$ of width $\frac\pi2$ holds exactly one branch rising from 0 to $\infty$, and the circle of radius $V$ cuts it once if the branch starts before $V$. $\blacksquare$
. Persamaannya sama persis dengan [sumur kuantum berhingga](#/quantum/lessons/ku-sumur): $n$ yang besar adalah lubang tempat foton terjebak. ¦ The equations are exactly those of the [finite quantum well](#/quantum/lessons/ku-sumur): a large $n$ is a hole in which photons are trapped.
. **Batas berlakunya:** untuk serat bundar cosinus diganti fungsi Bessel. Syarat satu modenya $V = \frac{2\pi a}{\lambda_0}\sqrt{n_1^2-n_2^2} < 2.405$, dengan $a$ jari-jari inti. ¦ **Where it stops:** in a round fibre cosines become Bessel functions. Its single-mode condition is $V = \frac{2\pi a}{\lambda_0}\sqrt{n_1^2-n_2^2} < 2.405$, with $a$ the core radius.
}
& eg-serat-mode Kedua ruas syarat batas: lingkaran $u^2 + w^2 = V^2$ dan cabang-cabangnya. Tiap perpotongan satu mode. Geser $V$. ¦ Both sides of the boundary condition: the circle $u^2 + w^2 = V^2$ and the branches. Each crossing is one mode. Move $V$.
{= Serat standar: $n_1 = 1.4504$, $n_2 = 1.4447$, jari-jari inti 4.1 µm. Satu mode di 1550 nm? Di 1310? Di 850? ¦ A standard fibre: $n_1 = 1.4504$, $n_2 = 1.4447$, core radius 4.1 µm. Single-mode at 1550 nm? At 1310? At 850?
. $\sqrt{n_1^2 - n_2^2} = 0.1285$. $V = 2.14$ di 1550: ya. Potongannya di $\lambda = \frac{2\pi\cdot4.1\cdot0.1285}{2.405} = 1.376$ µm, jadi di 1310 sedikit di bawahnya: dua mode, walau yang kedua nyaris nggak terikat dan hilang di tikungan. Di 850: beberapa mode. ¦ $\sqrt{n_1^2 - n_2^2} = 0.1285$. $V = 2.14$ at 1550: yes. The cutoff is $\lambda = \frac{2\pi\cdot4.1\cdot0.1285}{2.405} = 1.376$ µm, so 1310 lies slightly below: two modes, though the second is barely bound and is lost in bends. At 850: several modes.
}
. Rugi terendah kaca 0.2 dB/km di 1550 nm: setelah 100 km masih tersisa 1%. Koaksial kehilangan sebanyak itu dalam 100 m. Yang membatasi laju bit bukan ruginya, tapi **dispersi**: pulsa melebar $\Delta t = D L\,\Delta\lambda$. ¦ The lowest loss of glass is 0.2 dB/km at 1550 nm: after 100 km 1% is still left. Coax loses that much in 100 m. What limits the bit rate is not loss but **dispersion**: a pulse spreads by $\Delta t = D L\,\Delta\lambda$.
# Syarat laser ¦ The laser condition
{! Laser mulai menyala saat penguatannya $g_{th} = \alpha + \frac{1}{2L}\ln\frac{1}{R_1R_2}$, di frekuensi $f_m = \frac{mc}{2nL}$. Di atas ambang, penguatannya **tetap** di $g_{th}$ dan semua arus tambahan jadi cahaya. ¦ A laser starts when its gain is $g_{th} = \alpha + \frac{1}{2L}\ln\frac{1}{R_1R_2}$, at frequencies $f_m = \frac{mc}{2nL}$. Above threshold the gain **stays** at $g_{th}$ and all extra current becomes light.
. **Asumsi:** rongga sepanjang $L$, cermin berpantulan daya $R_1, R_2$, rugi dalam $\alpha$ dan penguatan $g$ per panjang untuk daya, keadaan tunak. ¦ **Assumption:** a cavity of length $L$, mirrors of power reflectance $R_1, R_2$, internal loss $\alpha$ and gain $g$ per length for power, steady state.
. Medan harus mengulangi dirinya setelah satu bolak-balik: $\sqrt{R_1R_2}\,e^{(g-\alpha)L}e^{-2jknL} = 1$. Besarnya memberi $g_{th}$, fasenya $2knL = 2\pi m$. ¦ The field must repeat itself after one round trip: $\sqrt{R_1R_2}\,e^{(g-\alpha)L}e^{-2jknL} = 1$. The size gives $g_{th}$, the phase $2knL = 2\pi m$.
. Kalau $g > g_{th}$, cahayanya tumbuh, memakan elektron tereksitasi lewat emisi terstimulasi, dan $g$ turun. Kalau $g < g_{th}$, cahayanya mati. Titik setimbangnya $g = g_{th}$ tepat. Maka pasangan elektron yang ditambahkan per detik harus keluar sebagai foton. $\blacksquare$ ¦ If $g > g_{th}$ the light grows, eats excited electrons by stimulated emission, and $g$ falls. If $g < g_{th}$ the light dies. The balance is exactly $g = g_{th}$. So every electron pair added per second must leave as a photon. $\blacksquare$
. Ini osilator umpan balik: syarat $|L(j\omega)| = 1$ yang sama dengan di [kontrol](#/signals/lessons/ko-nyquist), dengan kejenuhan yang menstabilkannya. ¦ It is a feedback oscillator: the same condition $|L(j\omega)| = 1$ as in [control](#/signals/lessons/ko-nyquist), with saturation keeping it stable.
. **Batas berlakunya:** di ambang, emisi spontan membulatkan sudut kurvanya, dan kalau panas, $\alpha$ naik dan kurvanya melengkung turun. ¦ **Where it stops:** at threshold spontaneous emission rounds the corner of the curve, and with heat $\alpha$ rises and the curve bends down.
}
{= Laser dioda: $L = 300$ µm, $n = 3.6$, kedua ujungnya permukaan belah ($R = 0.32$), $\alpha = 10$ /cm. Penguatan ambang, jarak mode di 850 nm, dan daya per ampere? ¦ A laser diode: $L = 300$ µm, $n = 3.6$, cleaved facets at both ends ($R = 0.32$), $\alpha = 10$ /cm. Its threshold gain, mode spacing at 850 nm, and power per ampere?
. Rugi cermin $\frac{\ln(1/0.32)}{0.03\ \text{cm}} = 38$ /cm, jadi $g_{th} = 48$ /cm. Laser dioda butuh penguatan besar karena pendek. ¦ The mirror loss is $\frac{\ln(1/0.32)}{0.03\ \text{cm}} = 38$ /cm, so $g_{th} = 48$ /cm. A laser diode needs large gain because it is short.
. $\Delta\lambda = \frac{\lambda^2}{2nL} = 0.33$ nm. ¦ The modes are $\Delta\lambda = \frac{\lambda^2}{2nL} = 0.33$ nm apart.
. Tiap elektron memberi satu foton 1.459 eV, dan bagian $\frac{38}{48}$ keluar lewat cermin: $1.459\cdot0.791 = 1.15$ W/A di atas ambang, dari kedua ujung bersama. ¦ Each electron gives one photon of 1.459 eV, and a share $\frac{38}{48}$ leaves through the mirrors: $1.459\cdot0.791 = 1.15$ W/A above threshold, both ends together.
}
& eg-laser Daya keluar laser itu terhadap arus (ambang 5 mA per 48 /cm penguatan). Geser pantulan cerminnya. ¦ The output of that laser against current (threshold 5 mA per 48 /cm of gain). Move the reflectance of its mirrors.
# Tantangan ¦ Challenges
{ (Kenapa satu mode?) Di serat tebal, sinar lurus dan sinar yang memantul di sudut kritis menempuh jarak berbeda. Buktikan selisih waktunya $\frac{Ln_1}{c}\cdot\frac{n_1-n_2}{n_2}$. Berapa laju bit terbesar lewat 1 km kalau $n_1 = 1.48$, $n_2 = 1.465$? ¦ (Why single-mode?) In a thick fibre the straight ray and the one bouncing at the critical angle travel different distances. Prove that they arrive $\frac{Ln_1}{c}\cdot\frac{n_1-n_2}{n_2}$ apart. What is the highest bit rate over 1 km for $n_1 = 1.48$, $n_2 = 1.465$?
. Sinar miring menempuh $\frac{L}{\sin\theta_c} = L\frac{n_1}{n_2}$. Selisihnya $\frac{n_1}{c}\left(\frac{Ln_1}{n_2} - L\right)$. $\blacksquare$ ¦ The slanted ray covers $\frac{L}{\sin\theta_c} = L\frac{n_1}{n_2}$. The difference is $\frac{n_1}{c}\left(\frac{Ln_1}{n_2} - L\right)$. $\blacksquare$
. 50.6 ns per km, jadi sekitar 20 Mbit/s. Serat satu mode di 1550 nm ($D = 17$ ps/nm/km, sumber 0.1 nm) hanya melebar 1.7 ps per km: tiga puluh ribu kali lebih baik. ¦ 50.6 ns per km, so about 20 Mbit/s. A single-mode fibre at 1550 nm ($D = 17$ ps/nm/km, a 0.1 nm source) spreads by only 1.7 ps per km: thirty thousand times better.
}
{ (Anggaran link) Pemancar 0 dBm, penerima butuh $-28$ dBm di 10 Gbit/s, serat 0.2 dB/km, 17 ps/nm/km, lebar spektrum sinyal 0.08 nm. Mana yang membatasi jaraknya, rugi atau dispersi (boleh melebar 50 ps)? ¦ (A link budget) A 0 dBm transmitter, a receiver needing $-28$ dBm at 10 Gbit/s, fibre with 0.2 dB/km and 17 ps/nm/km, a signal 0.08 nm wide. Which limits the distance, loss or dispersion (a spread of 50 ps is allowed)?
. Rugi: 140 km. Dispersi: $\frac{50}{17\cdot0.08} = 37$ km. Dispersi menang jauh sebelum cahayanya habis. ¦ Loss: 140 km. Dispersion: $\frac{50}{17\cdot0.08} = 37$ km. Dispersion wins long before the light runs out.
. Dispersi itu linear dan diketahui, jadi bisa dibalik: dengan serat berdispersi negatif, atau dengan [filter digital](#/signals) di penerima. Rugi dibalik dengan penguat serat erbium tiap 80 km. Begitulah kabel laut. ¦ Dispersion is linear and known, so it can be undone: with fibre of negative dispersion, or with [digital filters](#/signals) in the receiver. Loss is undone by erbium fibre amplifiers every 80 km. That is a submarine cable.
}
{ (Coupler) Dua inti serat berdekatan bertukar daya karena ekor medannya tumpang tindih. Daya di inti pertama $\cos^2\kappa z$. Setelah 5 mm dayanya terbagi 50:50. Berapa $\kappa$, dan sepanjang apa supaya pindah semua? Kenapa intinya harus identik? ¦ (A coupler) Two fibre cores close together trade power because the tails of their fields overlap. The power in the first is $\cos^2\kappa z$. After 5 mm it is split 50:50. What is $\kappa$, and how long until all has crossed? Why must the cores be identical?
. $\kappa\cdot5\ \text{mm} = \frac\pi4$: $\kappa = 157$ /m. Pindah penuh di 10 mm. ¦ $\kappa\cdot5\ \text{mm} = \frac\pi4$: $\kappa = 157$ /m. All across at 10 mm.
. Kalau $\beta_1 \ne \beta_2$, persamaannya $\dot a_1 = -j\beta_1a_1 - j\kappa a_2$ dan pasangannya, dengan daya pindah paling banyak $\frac{\kappa^2}{\kappa^2 + (\Delta\beta/2)^2} < 1$: sumbangan dari tempat berbeda datang dengan fase berbeda. Ubah $\Delta\beta$ dengan tegangan dan jadilah saklar optik. ¦ If $\beta_1 \ne \beta_2$, the equations $\dot a_1 = -j\beta_1a_1 - j\kappa a_2$ and its partner move at most $\frac{\kappa^2}{\kappa^2 + (\Delta\beta/2)^2} < 1$ of the power: contributions from different places arrive with different phases. Change $\Delta\beta$ with a voltage and you have an optical switch.
}
? Silikon setebal 220 nm ($n = 3.48$) di kaca (1.44), 1550 nm. Jumlah mode TE? ¦ Silicon 220 nm thick ($n = 3.48$) in glass (1.44), 1550 nm. The number of TE modes?
+ 1
- 2
- 0
- 3
^ $V = 1.41 < \frac\pi2$. Itulah kenapa chip fotonik memakai 220 nm. ¦ $V = 1.41 < \frac\pi2$. That is why photonic chips use 220 nm.
? Rugi 0.2 dB/km. Setelah 50 km tersisa? ¦ A loss of 0.2 dB/km. After 50 km there is left?
+ 10%
- 50%
- 1%
- 80%
^ 10 dB.
? Laser jauh di atas ambang. Arus digandakan, penguatannya? ¦ A laser far above threshold. The current doubles, its gain?
+ Tetap ¦ Stays
- Dua kali ¦ Doubles
- Setengah ¦ Halves
- Turun ke nol ¦ Drops to zero
^ Terjepit di $g_{th}$. ¦ Clamped at $g_{th}$.
? Rongga laser diperpanjang dua kali, cermin sama. Rugi cermin per panjang? ¦ A laser cavity is made twice as long with the same mirrors. The mirror loss per length?
+ Setengah ¦ Halves
- Dua kali ¦ Doubles
- Sama ¦ Stays
- Seperempat ¦ A quarter
^ $\frac{1}{2L}\ln\frac{1}{R_1R_2}$.
? Kenapa selubung serat harus dari kaca, bukan udara saja? ¦ Why must a fibre's cladding be glass and not simply air?
+ $\Delta n$ kecil membuat inti yang cukup besar tetap satu mode ¦ A small $\Delta n$ keeps a reasonably large core single-mode
- Udara menyerap cahaya ¦ Air absorbs light
- Pantulan total nggak terjadi di udara ¦ Total reflection does not happen in air
- Supaya cahayanya lebih cepat ¦ To make the light faster
^ Dengan udara, inti satu mode hanya setebal setengah mikrometer. ¦ With air, a single-mode core would be only half a micrometre thick.
? $D = 17$ ps/nm/km, 60 km, 0.2 nm. Pulsanya melebar? ¦ $D = 17$ ps/nm/km, 60 km, 0.2 nm. The pulse spreads by?
+ 204 ps
- 17 ps
- 1.02 ns
- 5.1 ns
^ $17\cdot60\cdot0.2$.
`),
];
