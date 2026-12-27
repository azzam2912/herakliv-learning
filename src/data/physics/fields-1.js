// Electromagnetics, part 1: fields in matter, energy, force, potential. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const FIELDS = [
lesson('eg-maxwell', 'eg-medan', 'Maxwell di dalam bahan ¦ Maxwell inside matter', 'Triliunan muatan terikat dilipat jadi dua huruf, dan empat persamaan dilipat jadi dua potensial. ¦ Trillions of bound charges folded into two letters, and four equations folded into two potentials.', String.raw`
. Di [Listrik dan magnet](#/physics/lessons/em-maxwell) persamaan Maxwell memuat **semua** muatan dan arus, termasuk yang terikat di atom kaca atau besi. Nggak ada yang mau menghitung itu. Mata kuliah ini mulai dengan menyembunyikannya. ¦ In [Electricity and magnetism](#/physics/lessons/em-maxwell) Maxwell's equations hold **all** charges and currents, including those bound in the atoms of glass or iron. Nobody wants to count those. This course starts by hiding them.
# D dan H ¦ D and H
{! Dengan $\vec D = \varepsilon_0\vec E + \vec P$ dan $\vec H = \frac{\vec B}{\mu_0} - \vec M$, persamaan Maxwell hanya memuat muatan dan arus **bebas**: $\nabla\cdot\vec D = \rho_f$ dan $\nabla\times\vec H = \vec J_f + \frac{\partial\vec D}{\partial t}$. Dua yang lain tetap. ¦ With $\vec D = \varepsilon_0\vec E + \vec P$ and $\vec H = \frac{\vec B}{\mu_0} - \vec M$, Maxwell's equations contain only **free** charge and current: $\nabla\cdot\vec D = \rho_f$ and $\nabla\times\vec H = \vec J_f + \frac{\partial\vec D}{\partial t}$. The other two stay as they are.
. **Asumsi:** bahannya dijelaskan rata-rata oleh momen dipol listrik per volume $\vec P$ dan momen magnet per volume $\vec M$. ¦ **Assumption:** the material is described on average by electric dipole moment per volume $\vec P$ and magnetic moment per volume $\vec M$.
. Muatan terikat adalah dipol yang ujungnya nggak saling hapus: $\rho_b = -\nabla\cdot\vec P$. Kalau $\vec P$ berubah, muatan itu bergerak: $\vec J_P = \frac{\partial\vec P}{\partial t}$, yang memang memenuhi $\nabla\cdot\vec J_P = -\frac{\partial\rho_b}{\partial t}$. Loop arus atom memberi $\vec J_M = \nabla\times\vec M$, tanpa muatan karena divergensinya nol. ¦ Bound charge is dipole ends that do not cancel: $\rho_b = -\nabla\cdot\vec P$. If $\vec P$ changes, that charge moves: $\vec J_P = \frac{\partial\vec P}{\partial t}$, which indeed satisfies $\nabla\cdot\vec J_P = -\frac{\partial\rho_b}{\partial t}$. Atomic current loops give $\vec J_M = \nabla\times\vec M$, with no charge since its divergence is zero.
. Gauss: $\varepsilon_0\nabla\cdot\vec E = \rho_f - \nabla\cdot\vec P$. Pindahkan suku terakhir. ¦ Gauss: $\varepsilon_0\nabla\cdot\vec E = \rho_f - \nabla\cdot\vec P$. Move the last term across.
. Ampère: $\frac{1}{\mu_0}\nabla\times\vec B = \vec J_f + \nabla\times\vec M + \frac{\partial\vec P}{\partial t} + \varepsilon_0\frac{\partial\vec E}{\partial t}$. Kumpulkan rotasi di kiri dan turunan waktu di kanan. $\blacksquare$ ¦ Ampère: $\frac{1}{\mu_0}\nabla\times\vec B = \vec J_f + \nabla\times\vec M + \frac{\partial\vec P}{\partial t} + \varepsilon_0\frac{\partial\vec E}{\partial t}$. Collect the curls on the left and the time derivatives on the right. $\blacksquare$
. **Batas berlakunya:** persamaan ini belum lengkap tanpa hubungan bahan. Untuk bahan linear $\vec D = \varepsilon\vec E$ dan $\vec B = \mu\vec H$. Feromagnet, medan laser yang kuat, dan frekuensi yang mendekati resonansi atom semuanya melanggar itu. ¦ **Where it stops:** these equations are incomplete without a law for the material. For linear matter $\vec D = \varepsilon\vec E$ and $\vec B = \mu\vec H$. Ferromagnets, strong laser fields and frequencies near atomic resonance all break that.
}
| Integral | Lokal ¦ Local | Fasor ¦ Phasor
| $\oiint\vec D\cdot d\vec A = Q_f$ | $\nabla\cdot\vec D = \rho_f$ | $\nabla\cdot\vec D = \rho_f$
| $\oiint\vec B\cdot d\vec A = 0$ | $\nabla\cdot\vec B = 0$ | $\nabla\cdot\vec B = 0$
| $\oint\vec E\cdot d\vec\ell = -\frac{d}{dt}\iint\vec B\cdot d\vec A$ | $\nabla\times\vec E = -\frac{\partial\vec B}{\partial t}$ | $\nabla\times\vec E = -j\omega\vec B$
| $\oint\vec H\cdot d\vec\ell = I_f + \frac{d}{dt}\iint\vec D\cdot d\vec A$ | $\nabla\times\vec H = \vec J_f + \frac{\partial\vec D}{\partial t}$ | $\nabla\times\vec H = \vec J_f + j\omega\vec D$
{= Silinder panjang berjari-jari $a = 1$ cm dari plastik ($\varepsilon_r = 2.2$) menyimpan muatan bebas $\rho_f = \rho_0\frac ra$ dengan $\rho_0 = 50$ µC/m³. Medan di dalam? ¦ A long cylinder of radius $a = 1$ cm made of plastic ($\varepsilon_r = 2.2$) holds free charge $\rho_f = \rho_0\frac ra$ with $\rho_0 = 50$ µC/m³. The field inside?
= 2\pi r D = \int_0^r\rho_0\frac{r'}{a}2\pi r'\,dr' = \frac{2\pi\rho_0r^3}{3a} \ \Rightarrow\ E = \frac{\rho_0r^2}{3\varepsilon a}
. Di tepi: $\frac{50\cdot10^{-6}\cdot0.01}{3\cdot2.2\cdot8.85\cdot10^{-12}} = 8.6$ kV/m. Cek dengan bentuk lokal: $\frac1r\frac{d}{dr}(rD) = \rho_0\frac ra$. ✓ ¦ At the edge: $\frac{50\cdot10^{-6}\cdot0.01}{3\cdot2.2\cdot8.85\cdot10^{-12}} = 8.6$ kV/m. Check with the local form: $\frac1r\frac{d}{dr}(rD) = \rho_0\frac ra$. ✓
}
# Potensial ¦ Potentials
{! Medan apa pun bisa ditulis $\vec B = \nabla\times\vec A$ dan $\vec E = -\nabla\phi - \frac{\partial\vec A}{\partial t}$. Dengan **syarat Lorenz** $\nabla\cdot\vec A = -\mu\varepsilon\frac{\partial\phi}{\partial t}$, persamaan Maxwell jadi empat persamaan gelombang yang terpisah. ¦ Any field can be written as $\vec B = \nabla\times\vec A$ and $\vec E = -\nabla\phi - \frac{\partial\vec A}{\partial t}$. With the **Lorenz condition** $\nabla\cdot\vec A = -\mu\varepsilon\frac{\partial\phi}{\partial t}$ Maxwell's equations become four separate wave equations.
= \nabla^2\phi - \mu\varepsilon\frac{\partial^2\phi}{\partial t^2} = -\frac{\rho}{\varepsilon}, \qquad \nabla^2\vec A - \mu\varepsilon\frac{\partial^2\vec A}{\partial t^2} = -\mu\vec J
. **Asumsi:** bahan linear dengan $\varepsilon$ dan $\mu$ tetap, di ruang tanpa lubang. ¦ **Assumption:** linear matter with constant $\varepsilon$ and $\mu$, in a region without holes.
. $\nabla\cdot\vec B = 0$ memberi $\vec A$. Faraday jadi $\nabla\times\left(\vec E + \frac{\partial\vec A}{\partial t}\right) = 0$, jadi isi kurungnya gradien, $-\nabla\phi$. Dua dari empat persamaan sudah terpenuhi otomatis. ¦ $\nabla\cdot\vec B = 0$ gives $\vec A$. Faraday becomes $\nabla\times\left(\vec E + \frac{\partial\vec A}{\partial t}\right) = 0$, so the bracket is a gradient, $-\nabla\phi$. Two of the four equations now hold automatically.
. Gauss: $-\nabla^2\phi - \frac{\partial}{\partial t}\nabla\cdot\vec A = \frac\rho\varepsilon$. Ampère, dengan $\nabla\times\nabla\times\vec A = \nabla(\nabla\cdot\vec A) - \nabla^2\vec A$: ¦ Gauss: $-\nabla^2\phi - \frac{\partial}{\partial t}\nabla\cdot\vec A = \frac\rho\varepsilon$. Ampère, with $\nabla\times\nabla\times\vec A = \nabla(\nabla\cdot\vec A) - \nabla^2\vec A$:
= \nabla\left(\nabla\cdot\vec A + \mu\varepsilon\frac{\partial\phi}{\partial t}\right) - \nabla^2\vec A + \mu\varepsilon\frac{\partial^2\vec A}{\partial t^2} = \mu\vec J
. Syarat Lorenz menghapus kurungnya dan memisahkan keduanya. Syarat itu selalu bisa dipenuhi (Tantangan 2). $\blacksquare$ ¦ The Lorenz condition removes the bracket and separates the two. It can always be met (Challenge 2). $\blacksquare$
. **Batas berlakunya:** $\phi$ di sini bukan lagi "kerja per muatan": dengan medan yang berubah, tegangan bergantung pada jalannya. Potensial adalah alat hitung; yang terukur medannya. ¦ **Where it stops:** $\phi$ is no longer "work per charge" here: with changing fields a voltage depends on the path. Potentials are a tool for computing; what is measured is the field.
}
{= Mungkinkah $\vec E = E_0e^{-ax}\cos(\omega t - \beta z)\,\hat y$ ada di ruang hampa? ¦ Can $\vec E = E_0e^{-ax}\cos(\omega t - \beta z)\,\hat y$ exist in empty space?
. $\nabla\cdot\vec E = 0$ ✓. Persamaan gelombang: $a^2 - \beta^2 + \frac{\omega^2}{c^2} = 0$. Jadi boleh, asal $\beta^2 = \frac{\omega^2}{c^2} + a^2$. ¦ $\nabla\cdot\vec E = 0$ ✓. The wave equation: $a^2 - \beta^2 + \frac{\omega^2}{c^2} = 0$. So yes, provided $\beta^2 = \frac{\omega^2}{c^2} + a^2$.
. Itu gelombang yang merambat **lebih lambat** dari cahaya sepanjang $z$ dan menempel di permukaan $x = 0$. Kita bertemu lagi dengannya di pantulan total dan di serat optik. Medan magnetnya punya komponen $z$, searah rambatannya. ¦ It is a wave that travels **slower** than light along $z$ and clings to the surface $x = 0$. We meet it again in total reflection and in optical fibres. Its magnetic field has a $z$ component, along its direction of travel.
}
# Tantangan ¦ Challenges
{ (Kapan rangkaian berhenti jadi rangkaian?) Kapasitor berpelat lingkaran digerakkan $E_0\cos\omega t$ di sumbunya. Buktikan koreksi pertamanya $E(r) \approx E_0\left(1 - \frac{\omega^2r^2}{4c^2}\right)$. Untuk pelat berjari-jari 10 cm, di frekuensi berapa medan di tepinya meleset 1%? ¦ (When does a circuit stop being a circuit?) A capacitor with circular plates is driven with $E_0\cos\omega t$ on its axis. Prove that the first correction is $E(r) \approx E_0\left(1 - \frac{\omega^2r^2}{4c^2}\right)$. For plates of 10 cm radius, at which frequency is the field at the edge off by 1%?
. Ampère-Maxwell: $2\pi rB = \frac{1}{c^2}\pi r^2\dot E$, jadi $B = \frac{r}{2c^2}\dot E$. Faraday pada persegi dari sumbu ke $r$: $E(r) - E(0) = \int_0^r\dot B\,dr' = \frac{r^2}{4c^2}\ddot E = -\frac{\omega^2r^2}{4c^2}E_0$. $\blacksquare$ ¦ Ampère–Maxwell: $2\pi rB = \frac{1}{c^2}\pi r^2\dot E$, so $B = \frac{r}{2c^2}\dot E$. Faraday on a rectangle from the axis to $r$: $E(r) - E(0) = \int_0^r\dot B\,dr' = \frac{r^2}{4c^2}\ddot E = -\frac{\omega^2r^2}{4c^2}E_0$. $\blacksquare$
. $\frac{\omega r}{2c} = 0.1$: $f = \frac{0.2c}{2\pi\cdot0.1} = 95$ MHz. Mengulang langkahnya memberi deret fungsi Bessel $J_0\left(\frac{\omega r}{c}\right)$, yang nol di $\frac{\omega r}{c} = 2.405$: kapasitornya sudah jadi rongga resonansi. ¦ $\frac{\omega r}{2c} = 0.1$: $f = \frac{0.2c}{2\pi\cdot0.1} = 95$ MHz. Repeating the steps gives the series of the Bessel function $J_0\left(\frac{\omega r}{c}\right)$, which is zero at $\frac{\omega r}{c} = 2.405$: the capacitor has become a resonant cavity.
}
{ (Kebebasan gauge) Buktikan $\vec A' = \vec A + \nabla\lambda$, $\phi' = \phi - \frac{\partial\lambda}{\partial t}$ memberi medan yang sama untuk fungsi $\lambda$ apa pun, dan bahwa syarat Lorenz selalu bisa dipenuhi. ¦ (Gauge freedom) Prove that $\vec A' = \vec A + \nabla\lambda$, $\phi' = \phi - \frac{\partial\lambda}{\partial t}$ gives the same fields for any function $\lambda$, and that the Lorenz condition can always be met.
. $\nabla\times\nabla\lambda = 0$, dan di $\vec E$ kedua suku $\nabla\frac{\partial\lambda}{\partial t}$ saling hapus. ¦ $\nabla\times\nabla\lambda = 0$, and in $\vec E$ the two terms $\nabla\frac{\partial\lambda}{\partial t}$ cancel.
. Kita mau $\nabla^2\lambda - \mu\varepsilon\frac{\partial^2\lambda}{\partial t^2} = -\left(\nabla\cdot\vec A + \mu\varepsilon\frac{\partial\phi}{\partial t}\right)$. Itu persamaan gelombang dengan sumber yang diketahui, dan selalu punya solusi (potensial tertunda, materi [Radiasi](#/physics/lessons/eg-dipol)). $\blacksquare$ ¦ We want $\nabla^2\lambda - \mu\varepsilon\frac{\partial^2\lambda}{\partial t^2} = -\left(\nabla\cdot\vec A + \mu\varepsilon\frac{\partial\phi}{\partial t}\right)$. That is a wave equation with a known source, and it always has a solution (retarded potentials, lesson [Radiation](#/physics/lessons/eg-dipol)). $\blacksquare$
}
{ Buktikan dua hukum Gauss nggak perlu diselesaikan ulang tiap saat: kalau benar di $t = 0$, dua persamaan rotasi menjaganya benar selamanya. ¦ Prove that the two Gauss laws need not be solved again at every instant: if true at $t = 0$, the two curl equations keep them true for ever.
. $\frac{\partial}{\partial t}\nabla\cdot\vec B = -\nabla\cdot\nabla\times\vec E = 0$. ¦ The first: $\frac{\partial}{\partial t}\nabla\cdot\vec B = -\nabla\cdot\nabla\times\vec E = 0$.
. $\frac{\partial}{\partial t}(\nabla\cdot\vec D - \rho_f) = \nabla\cdot(\nabla\times\vec H - \vec J_f) - \frac{\partial\rho_f}{\partial t} = -\left(\nabla\cdot\vec J_f + \frac{\partial\rho_f}{\partial t}\right) = 0$. $\blacksquare$ ¦ The second: $\frac{\partial}{\partial t}(\nabla\cdot\vec D - \rho_f) = \nabla\cdot(\nabla\times\vec H - \vec J_f) - \frac{\partial\rho_f}{\partial t} = -\left(\nabla\cdot\vec J_f + \frac{\partial\rho_f}{\partial t}\right) = 0$. $\blacksquare$
. Simulator elektromagnetik (FDTD) hanya melangkahkan dua persamaan rotasi, dan jaring Yee-nya disusun supaya bukti ini berlaku tepat juga di komputer. ¦ Electromagnetic simulators (FDTD) step only the two curl equations, and their Yee grid is arranged so that this proof holds exactly on the computer too.
}
? Muatan terikat muncul di mana di bahan yang $\vec P$-nya seragam? ¦ Where does bound charge appear in a material with uniform $\vec P$?
+ Hanya di permukaannya ¦ Only on its surface
- Merata di dalam ¦ Evenly inside
- Di pusatnya ¦ At its centre
- Nggak ada ¦ Nowhere
^ $\nabla\cdot\vec P = 0$ di dalam. ¦ $\nabla\cdot\vec P = 0$ inside.
? Turunan waktu di dunia fasor menjadi? ¦ In phasors a time derivative becomes?
+ $j\omega$
- $\frac{1}{j\omega}$
- $-\omega^2$
- $\omega$
^ $\frac{d}{dt}e^{j\omega t}$.
? $\vec E = -\nabla\phi$ saja benar kalau? ¦ $\vec E = -\nabla\phi$ alone is right when?
+ $\vec B$ nggak berubah ¦ $\vec B$ does not change
- Nggak ada muatan ¦ There is no charge
- Bahannya linear ¦ The material is linear
- Frekuensinya tinggi ¦ The frequency is high
^ Suku $\frac{\partial\vec A}{\partial t}$ hilang. ¦ The term $\frac{\partial\vec A}{\partial t}$ disappears.
? Sebatang magnet permanen tanpa arus bebas. Yang pasti benar? ¦ A permanent magnet with no free current. What is certainly true?
+ $\nabla\times\vec H = 0$
- $\vec H = 0$
- $\vec B = \mu_0\vec H$ di dalamnya ¦ $\vec B = \mu_0\vec H$ inside it
- $\nabla\cdot\vec H = 0$
^ Tapi $\nabla\cdot\vec H = -\nabla\cdot\vec M \ne 0$ di kedua ujungnya. ¦ But $\nabla\cdot\vec H = -\nabla\cdot\vec M \ne 0$ at its two ends.
? $\varepsilon_r = 4$, $\mu_r = 1$. Kecepatan gelombangnya? ¦ $\varepsilon_r = 4$, $\mu_r = 1$. The wave speed?
+ $\frac c2$
- $\frac c4$
- $2c$
- $c$
^ $\frac{1}{\sqrt{\mu\varepsilon}}$.
? Berapa persamaan gelombang skalar yang tersisa di gauge Lorenz? ¦ How many scalar wave equations are left in the Lorenz gauge?
+ 4
- 6
- 2
- 8
^ Satu untuk $\phi$, tiga untuk $\vec A$. ¦ One for $\phi$, three for $\vec A$.
`),

lesson('eg-batas', 'eg-medan', 'Media dan syarat batas ¦ Media and boundary conditions', 'Medan patah di batas dua bahan, dan muatan menumpuk pelan-pelan di sana. ¦ Fields bend where two materials meet, and charge piles up there slowly.', String.raw`
. Hampir semua soal elektromagnetik adalah: persamaan mudah di dalam tiap bahan, lalu **disambung** di batasnya. Sambungannya selalu empat syarat yang sama. ¦ Nearly every problem in electromagnetics is: easy equations inside each material, then **joined** at the boundary. The joints are always the same four conditions.
| Komponen ¦ Component | Syarat ¦ Condition | Dari ¦ From
| Normal | $D_{1n} - D_{2n} = \sigma_f$ | Gauss
| Normal | $B_{1n} = B_{2n}$ | Gauss magnetik ¦ Magnetic Gauss
| Sejajar ¦ Tangential | $\vec E_{1t} = \vec E_{2t}$ | Faraday
| Sejajar ¦ Tangential | $\hat n\times(\vec H_1 - \vec H_2) = \vec K_f$ | Ampère
# Garis medan yang patah ¦ Bent field lines
{! Tanpa muatan bebas di batasnya, sudut medan listrik terhadap normal memenuhi $\frac{\tan\theta_1}{\tan\theta_2} = \frac{\varepsilon_1}{\varepsilon_2}$. Untuk medan magnet: ganti $\varepsilon$ dengan $\mu$. ¦ Without free charge at the boundary, the angle of the electric field to the normal obeys $\frac{\tan\theta_1}{\tan\theta_2} = \frac{\varepsilon_1}{\varepsilon_2}$. For the magnetic field replace $\varepsilon$ by $\mu$.
. **Asumsi:** bahan linear dan isotropik, medan berhingga di batas. ¦ **Assumption:** linear, isotropic materials, finite fields at the boundary.
. Kotak dan persegi pipih yang menembus batas (tingginya $\to0$) memberi $\varepsilon_1E_1\cos\theta_1 = \varepsilon_2E_2\cos\theta_2$ dan $E_1\sin\theta_1 = E_2\sin\theta_2$. Bagi yang kedua dengan yang pertama. $\blacksquare$ ¦ A flat box and a flat rectangle through the boundary (height $\to0$) give $\varepsilon_1E_1\cos\theta_1 = \varepsilon_2E_2\cos\theta_2$ and $E_1\sin\theta_1 = E_2\sin\theta_2$. Divide the second by the first. $\blacksquare$
. **Batas berlakunya:** ini bukan hukum Snellius. Snellius bicara soal arah **rambat** gelombang, ini soal arah medan di satu titik. ¦ **Where it stops:** this is not Snell's law. Snell is about the direction in which a wave **travels**, this is about the direction of the field at a point.
}
. Dengan $\mu_r = 5000$ di besi, garis $\vec B$ keluar hampir tegak lurus permukaannya, dan garis di dalam hampir sejajar dinding. Besi menuntun fluks seperti pipa: itulah inti trafo. ¦ With $\mu_r = 5000$ in iron, lines of $\vec B$ leave almost perpendicular to its surface, and lines inside run almost parallel to the walls. Iron guides flux like a pipe: that is a transformer core.
{= Medan di udara membuat $30°$ dengan normal lalu masuk ke bahan $\varepsilon_r = 4$. Sudut dan besarnya di dalam? ¦ A field in air makes $30°$ with the normal and enters a material with $\varepsilon_r = 4$. Its angle and size inside?
. $\tan\theta_2 = 4\tan30° = 2.309$, $\theta_2 = 66.6°$. Komponen sejajar tetap $0.5E_1$, normalnya $\frac{0.866}{4}E_1$: $E_2 = 0.545E_1$. ¦ $\tan\theta_2 = 4\tan30° = 2.309$, $\theta_2 = 66.6°$. The tangential part stays $0.5E_1$, the normal part is $\frac{0.866}{4}E_1$: $E_2 = 0.545E_1$.
}
# Muatan yang datang terlambat ¦ Charge that arrives late
{! Di bahan dengan konduktivitas $\sigma$, muatan bebas di dalam meluruh $\rho = \rho_0e^{-t/\tau}$ dengan $\tau = \frac\varepsilon\sigma$. Di batas dua bahan yang dilewati arus tetap $J$ menumpuk $\sigma_f = J\left(\frac{\varepsilon_2}{\sigma_2} - \frac{\varepsilon_1}{\sigma_1}\right)$, arus mengalir dari 1 ke 2. ¦ In a material with conductivity $\sigma$ free charge inside decays as $\rho = \rho_0e^{-t/\tau}$ with $\tau = \frac\varepsilon\sigma$. At a boundary crossed by a steady current $J$ from 1 to 2 a charge $\sigma_f = J\left(\frac{\varepsilon_2}{\sigma_2} - \frac{\varepsilon_1}{\sigma_1}\right)$ piles up.
. **Asumsi:** $\varepsilon$ dan $\sigma$ tetap di tiap bahan, $\vec J = \sigma\vec E$. ¦ **Assumption:** constant $\varepsilon$ and $\sigma$ in each material, $\vec J = \sigma\vec E$.
. $\frac{\partial\rho}{\partial t} = -\nabla\cdot\vec J = -\sigma\nabla\cdot\vec E = -\frac\sigma\varepsilon\rho$. ¦ $\frac{\partial\rho}{\partial t} = -\nabla\cdot\vec J = -\sigma\nabla\cdot\vec E = -\frac\sigma\varepsilon\rho$, the equation of a decay.
. Tunak berarti $J$ sama di kedua sisi, jadi $E_i = \frac{J}{\sigma_i}$ dan $\sigma_f = \varepsilon_2E_2 - \varepsilon_1E_1$. $\blacksquare$ ¦ Steady means the same $J$ on both sides, so $E_i = \frac{J}{\sigma_i}$ and $\sigma_f = \varepsilon_2E_2 - \varepsilon_1E_1$. $\blacksquare$
. $\tau$ tembaga $10^{-19}$ s, air suling mikrodetik, kaca menit sampai jam. ¦ $\tau$ is $10^{-19}$ s for copper, microseconds for distilled water, minutes to hours for glass.
. **Batas berlakunya:** untuk logam $\tau$ itu lebih pendek dari waktu tumbukan elektronnya sendiri ($10^{-14}$ s), jadi angkanya nggak bermakna: hukum Ohm sudah gagal di situ. Kesimpulannya ("seketika") tetap benar. ¦ **Where it stops:** for a metal that $\tau$ is shorter than its own electrons' collision time ($10^{-14}$ s), so the number is meaningless: Ohm's law has already failed there. The conclusion ("at once") still stands.
}
{= Isolasi dua lapis: 1 mm ($\varepsilon_r = 2$, $\sigma = 10^{-12}$ S/m) dan 2 mm ($\varepsilon_r = 4$, $\sigma = 4\cdot10^{-12}$ S/m). 300 V dipasang. Medan di lapis pertama, sekarang dan besok? ¦ Two-layer insulation: 1 mm ($\varepsilon_r = 2$, $\sigma = 10^{-12}$ S/m) and 2 mm ($\varepsilon_r = 4$, $\sigma = 4\cdot10^{-12}$ S/m). 300 V is applied. The field in the first layer, now and tomorrow?
. Sekarang belum ada $\sigma_f$: $2E_1 = 4E_2$ dan $E_1 + 2E_2 = 300$ V/mm, jadi $E_1 = 150$ V/mm. ¦ Now there is no $\sigma_f$ yet: $2E_1 = 4E_2$ and $E_1 + 2E_2 = 300$ V/mm, so $E_1 = 150$ V/mm.
. Besok $J$ sama: $E_1 = 4E_2$, jadi $E_1 = 200$ V/mm, dan di batas ada $\sigma_f = \varepsilon_0(4\cdot50 - 2\cdot200)$ V/mm $= -1.8$ µC/m². Perpindahannya makan waktu $\frac{\varepsilon_1/d_1 + \varepsilon_2/d_2}{\sigma_1/d_1 + \sigma_2/d_2} = 11.8$ s. ¦ Tomorrow $J$ is equal: $E_1 = 4E_2$, so $E_1 = 200$ V/mm, and the boundary holds $\sigma_f = \varepsilon_0(4\cdot50 - 2\cdot200)$ V/mm $= -1.8$ µC/m². The change takes $\frac{\varepsilon_1/d_1 + \varepsilon_2/d_2}{\sigma_1/d_1 + \sigma_2/d_2} = 11.8$ s.
. Isolasi yang lolos tes satu detik bisa jebol semenit kemudian. Uji tegangan DC selalu ditahan lama karena ini. ¦ Insulation that passes a one-second test can break down a minute later. That is why DC voltage tests are always held for a long time.
}
& eg-lapisan Medan di kedua lapis itu setelah 300 V dipasang. Geser perbandingan konduktivitasnya. ¦ The fields in those two layers after 300 V is applied. Move the ratio of the conductivities.
# Tantangan ¦ Challenges
{ (Rongga di isolasi) Di dalam plastik $\varepsilon_r = \kappa$ bermedan $E$ ada rongga udara. Berapa medan di rongga berbentuk celah pipih tegak lurus medan? Berbentuk jarum sejajar medan? Kenapa gelembung kecil merusak kabel tegangan tinggi? ¦ (A void in insulation) Inside plastic with $\varepsilon_r = \kappa$ and field $E$ there is an air void. What is the field in a flat crack perpendicular to the field? In a needle along the field? Why do tiny bubbles ruin high-voltage cables?
. Celah: $D$ kontinu, jadi $\kappa E$. Jarum: $E_t$ kontinu, jadi $E$. Bola ada di antaranya: $\frac{3\kappa}{2\kappa+1}E$ (materi [Persamaan Laplace](#/physics/lessons/eg-laplace)). ¦ Crack: $D$ is continuous, so $\kappa E$. Needle: $E_t$ is continuous, so $E$. A sphere lies between: $\frac{3\kappa}{2\kappa+1}E$ (lesson [Laplace's equation](#/physics/lessons/eg-laplace)).
. Udara jebol di 3 kV/mm, plastik di 20 atau lebih. Di celah medannya malah $\kappa$ kali lebih besar, jadi udaranya memercik berkali-kali tiap siklus dan menggerogoti plastiknya. ¦ Air breaks down at 3 kV/mm, plastic at 20 or more. In the crack the field is even $\kappa$ times larger, so the air sparks again and again each cycle and eats into the plastic.
}
{ (Muatan bayangan di dielektrik) Muatan $q$ berada $h$ di atas setengah ruang $\varepsilon_r = \kappa$. Buktikan medan di udara sama dengan medan $q$ ditambah bayangan $-q\frac{\kappa-1}{\kappa+1}$ di kedalaman $h$. Gaya untuk $q = 1$ nC, $h = 1$ cm, $\kappa = 4$? ¦ (An image in a dielectric) A charge $q$ sits $h$ above a half-space with $\varepsilon_r = \kappa$. Prove that the field in the air equals that of $q$ plus an image $-q\frac{\kappa-1}{\kappa+1}$ at depth $h$. The force for $q = 1$ nC, $h = 1$ cm, $\kappa = 4$?
. Coba: di udara $q$ dan $q'$ di $-h$; di bahan, seolah satu muatan $q''$ di $+h$ di ruang hampa. Di permukaan dengan jarak sama ke semuanya: $E_t$: $q + q' = q''$. $D_n$: $q - q' = \kappa q''$. Jadi $q' = -q\frac{\kappa-1}{\kappa+1}$, $q'' = \frac{2q}{\kappa+1}$. ¦ Try: in the air $q$ and $q'$ at $-h$; in the material, as if one charge $q''$ at $+h$ in empty space. On the surface all are equally far: $E_t$: $q + q' = q''$. $D_n$: $q - q' = \kappa q''$. So $q' = -q\frac{\kappa-1}{\kappa+1}$, $q'' = \frac{2q}{\kappa+1}$.
. Semua syarat batas terpenuhi di semua titik, dan solusinya tunggal, jadi inilah medannya. $\blacksquare$ $F = \frac{0.6q^2}{4\pi\varepsilon_0(2h)^2} = 13.5$ µN, tarik. Balon menempel di dinding karena ini. ¦ Every boundary condition holds at every point, and the solution is unique, so this is the field. $\blacksquare$ $F = \frac{0.6q^2}{4\pi\varepsilon_0(2h)^2} = 13.5$ µN, attractive. That is why a balloon sticks to the wall.
}
{ Buktikan bahwa di permukaan konduktor sempurna $\vec E$ tegak lurus dan $\vec H$ sejajar permukaannya, juga untuk medan yang berubah waktu. Berapa tekanan yang dialami permukaannya? ¦ Prove that at the surface of a perfect conductor $\vec E$ is normal and $\vec H$ tangential, also for changing fields. What pressure does the surface feel?
. Di dalam $\vec E = 0$ (kalau nggak, arusnya tak hingga), jadi $\frac{\partial\vec B}{\partial t} = 0$ dan bagian yang berubah nol. $E_t$ dan $B_n$ kontinu, jadi keduanya nol di luar juga. $\blacksquare$ ¦ Inside $\vec E = 0$ (or the current would be infinite), so $\frac{\partial\vec B}{\partial t} = 0$ and the changing part is zero. $E_t$ and $B_n$ are continuous, so both vanish outside too. $\blacksquare$
. Muatan $\sigma_f = \varepsilon_0E$ merasakan medan rata-rata $\frac E2$: tarikan $\frac{\varepsilon_0E^2}{2}$. Arus $K = H$ merasakan $\frac B2$: dorongan $\frac{\mu_0H^2}{2}$. Medan listrik **menarik** permukaan, medan magnet **menekan**nya. ¦ The charge $\sigma_f = \varepsilon_0E$ feels the average field $\frac E2$: a pull of $\frac{\varepsilon_0E^2}{2}$. The current $K = H$ feels $\frac B2$: a push of $\frac{\mu_0H^2}{2}$. An electric field **pulls** on the surface, a magnetic one **presses** on it.
}
? Medan tegak lurus pelat kaca ($\varepsilon_r = 5$). Di dalam kaca medannya? ¦ A field is perpendicular to a glass plate ($\varepsilon_r = 5$). Inside the glass the field is?
+ $\frac15$ kali ¦ $\frac15$ times
- 5 kali ¦ 5 times
- Sama ¦ The same
- Nol ¦ Zero
^ $D_n$ kontinu. ¦ $D_n$ is continuous.
? Medan sejajar pelat kaca itu. Di dalam? ¦ The field is parallel to that glass plate. Inside?
+ Sama ¦ The same
- $\frac15$ kali ¦ $\frac15$ times
- 5 kali ¦ 5 times
- Nol ¦ Zero
^ $E_t$ kontinu. ¦ $E_t$ is continuous.
? $\varepsilon_r = 80$, $\sigma = 5\cdot10^{-6}$ S/m. Waktu relaksasinya? ¦ $\varepsilon_r = 80$, $\sigma = 5\cdot10^{-6}$ S/m. The relaxation time?
+ 142 µs
- 142 ns
- 1.4 s
- 7 ms
^ $\frac{80\cdot8.85\cdot10^{-12}}{5\cdot10^{-6}}$.
? Kapan $\vec H$ sejajar permukaan nggak kontinu? ¦ When is the tangential $\vec H$ discontinuous?
+ Kalau ada arus permukaan bebas ¦ When there is a free surface current
- Kalau $\mu$ berbeda ¦ When $\mu$ differs
- Kalau $\varepsilon$ berbeda ¦ When $\varepsilon$ differs
- Selalu ¦ Always
^ Hukum Ampère pada persegi pipih. ¦ Ampère's law on a flat rectangle.
? Dua lapis isolasi, tegangan **AC** 50 Hz, $\tau$ kedua bahan berjam-jam. Medannya dibagi menurut? ¦ Two insulating layers, 50 Hz **AC**, both $\tau$ of many hours. The field divides according to?
+ $\varepsilon$
- $\sigma$
- Tebalnya saja ¦ The thickness alone
- $\mu$
^ Muatan batas nggak sempat menumpuk. ¦ The boundary charge has no time to pile up.
? Permukaan konduktor bermedan 1 MV/m. Tarikannya? ¦ A conductor's surface has a field of 1 MV/m. The pull on it?
+ 4.4 Pa
- 8.9 Pa
- 4.4 kPa
- 0.44 Pa
^ $\frac{\varepsilon_0E^2}{2}$.
`),

lesson('eg-bidang', 'eg-medan', 'Gelombang bidang dan polarisasi ¦ Plane waves and polarisation', 'Satu vektor k, satu impedansi, dan dua cara bergetar yang menjelaskan kacamata 3D sampai antena satelit. ¦ One vector k, one impedance, and two ways to vibrate that explain everything from 3D glasses to satellite antennas.', String.raw`
. Jauh dari sumbernya, setiap gelombang tampak datar. Jadi gelombang bidang adalah alfabetnya: medan apa pun bisa disusun dari jumlah gelombang bidang, persis seperti sinyal dari sinus. ¦ Far from its source every wave looks flat. So plane waves are the alphabet: any field can be built as a sum of plane waves, just as a signal is built from sines.
# Tiga vektor yang saling tegak lurus ¦ Three perpendicular vectors
{! $\vec E = \mathrm{Re}\left[\vec E_0e^{j(\omega t-\vec k\cdot\vec r)}\right]$ memenuhi Maxwell di bahan $\varepsilon, \mu$ jika dan hanya jika $k = \omega\sqrt{\mu\varepsilon}$, $\vec k\cdot\vec E_0 = 0$, dan $\vec H = \frac1\eta\hat k\times\vec E$ dengan $\eta = \sqrt{\frac\mu\varepsilon}$. ¦ $\vec E = \mathrm{Re}\left[\vec E_0e^{j(\omega t-\vec k\cdot\vec r)}\right]$ satisfies Maxwell in a material $\varepsilon, \mu$ if and only if $k = \omega\sqrt{\mu\varepsilon}$, $\vec k\cdot\vec E_0 = 0$, and $\vec H = \frac1\eta\hat k\times\vec E$ with $\eta = \sqrt{\frac\mu\varepsilon}$.
. **Asumsi:** bahan linear, seragam, tanpa rugi, tanpa muatan bebas. ¦ **Assumption:** a linear, uniform, lossless material without free charge.
. Pada $e^{-j\vec k\cdot\vec r}$, operator $\nabla$ menjadi perkalian dengan $-j\vec k$. Maxwell menjadi aljabar: ¦ On $e^{-j\vec k\cdot\vec r}$ the operator $\nabla$ becomes multiplication by $-j\vec k$. Maxwell turns into algebra:
= \vec k\cdot\vec E = 0, \quad \vec k\cdot\vec H = 0, \quad \vec k\times\vec E = \omega\mu\vec H, \quad \vec k\times\vec H = -\omega\varepsilon\vec E
. Yang ketiga memberi $\vec H$. Masukkan ke yang keempat: $\vec k\times(\vec k\times\vec E) = -k^2\vec E = -\omega^2\mu\varepsilon\vec E$. $\blacksquare$ ¦ The third gives $\vec H$. Put it into the fourth: $\vec k\times(\vec k\times\vec E) = -k^2\vec E = -\omega^2\mu\varepsilon\vec E$. $\blacksquare$
. Di ruang hampa $\eta_0 = \sqrt{\frac{\mu_0}{\varepsilon_0}} = 376.7$ Ω, dan $\bar S = \frac{|E_0|^2}{2\eta}$ persis $\frac{V^2}{2R}$. ¦ In empty space $\eta_0 = \sqrt{\frac{\mu_0}{\varepsilon_0}} = 376.7$ Ω, and $\bar S = \frac{|E_0|^2}{2\eta}$ is just $\frac{V^2}{2R}$.
. **Batas berlakunya:** gelombang bidang mengisi seluruh ruang dan energinya tak hingga. Berkas nyata adalah jumlah banyak $\vec k$, dan karena itu melebar (materi [Celah dan difraksi](#/physics/lessons/eg-difraksi)). ¦ **Where it stops:** a plane wave fills all space and has infinite energy. A real beam is a sum of many $\vec k$, and spreads because of it (lesson [Apertures and diffraction](#/physics/lessons/eg-difraksi)).
}
{= Gelombang 2.4 GHz berjalan di plastik $\varepsilon_r = 2.25$ dengan amplitudo 10 V/m. Panjang gelombang, $H$, dan dayanya? ¦ A 2.4 GHz wave travels in plastic with $\varepsilon_r = 2.25$ at an amplitude of 10 V/m. Its wavelength, $H$ and power?
. Indeksnya 1.5: $\lambda = \frac{12.5}{1.5} = 8.33$ cm. $\eta = \frac{376.7}{1.5} = 251$ Ω, $H = 39.8$ mA/m, $\bar S = \frac{100}{2\cdot251} = 0.199$ W/m². ¦ Its index is 1.5: $\lambda = \frac{12.5}{1.5} = 8.33$ cm. $\eta = \frac{376.7}{1.5} = 251$ Ω, $H = 39.8$ mA/m, $\bar S = \frac{100}{2\cdot251} = 0.199$ W/m².
}
# Polarisasi ¦ Polarisation
. Ujung $\vec E$ di satu titik menggambar elips: $E_x = a\cos\omega t$, $E_y = b\cos(\omega t + \delta)$. $\delta = 0$: garis. $a = b$, $\delta = \pm90°$: lingkaran. ¦ The tip of $\vec E$ at one point draws an ellipse: $E_x = a\cos\omega t$, $E_y = b\cos(\omega t + \delta)$. $\delta = 0$: a line. $a = b$, $\delta = \pm90°$: a circle.
& eg-polarisasi Jejak ujung $\vec E$ untuk $a = 1$, $b = 0.8$. Geser beda fasenya. ¦ The path of the tip of $\vec E$ for $a = 1$, $b = 0.8$. Move the phase difference.
{! Setiap polarisasi adalah jumlah satu gelombang lingkaran kanan dan satu lingkaran kiri, dan daya keduanya dijumlahkan tanpa suku silang. ¦ Every polarisation is the sum of one right-hand and one left-hand circular wave, and their powers add without a cross term.
. **Asumsi:** satu frekuensi, satu arah rambat. ¦ **Assumption:** one frequency, one direction of travel.
. Vektor $\hat e_\pm = \frac{\hat x \mp j\hat y}{\sqrt2}$ ortonormal terhadap hasil kali dalam kompleks: $\hat e_+^*\cdot\hat e_- = \frac{1 + j^2}{2} = 0$. Jadi keduanya basis dari ruang dua dimensi $\{(E_x, E_y)\}$, dan $\vec E = c_+\hat e_+ + c_-\hat e_-$ dengan $c_\pm = \frac{E_x \pm jE_y}{\sqrt2}$. ¦ The vectors $\hat e_\pm = \frac{\hat x \mp j\hat y}{\sqrt2}$ are orthonormal for the complex inner product: $\hat e_+^*\cdot\hat e_- = \frac{1 + j^2}{2} = 0$. So they are a basis of the two-dimensional space $\{(E_x, E_y)\}$, and $\vec E = c_+\hat e_+ + c_-\hat e_-$ with $c_\pm = \frac{E_x \pm jE_y}{\sqrt2}$.
. Karena basisnya ortonormal, $|E_x|^2 + |E_y|^2 = |c_+|^2 + |c_-|^2$, dan $\bar S$ sebanding dengan itu. $\blacksquare$ ¦ Since the basis is orthonormal, $|E_x|^2 + |E_y|^2 = |c_+|^2 + |c_-|^2$, and $\bar S$ is proportional to that. $\blacksquare$
. Jari-jari kedua lingkarannya $r_\pm = \frac{|c_\pm|}{\sqrt2}$; sumbu elipsnya $r_+ + r_-$ dan $|r_+ - r_-|$. ¦ The two circles have radii $r_\pm = \frac{|c_\pm|}{\sqrt2}$; the axes of the ellipse are $r_+ + r_-$ and $|r_+ - r_-|$.
. **Batas berlakunya:** cahaya lampu berganti polarisasi tiap nanodetik. Itu "nggak terpolarisasi", dan butuh rata-rata, bukan satu vektor. ¦ **Where it stops:** lamp light changes its polarisation every nanosecond. That is "unpolarised", and needs averages rather than one vector.
}
{= $E_x = 2\cos\omega t$, $E_y = \sin\omega t$. Berapa bagian daya yang ditangkap antena lingkaran yang cocok arahnya? ¦ $E_x = 2\cos\omega t$, $E_y = \sin\omega t$. Which share of the power does a matching circular antenna catch?
. Sumbu elips 2 dan 1: $r_+ = 1.5$, $r_- = 0.5$. Bagiannya $\frac{1.5^2}{1.5^2+0.5^2} = 90\%$. Antena lingkaran yang salah arah hanya dapat 10%. ¦ Ellipse axes 2 and 1: $r_+ = 1.5$, $r_- = 0.5$. The share is $\frac{1.5^2}{1.5^2+0.5^2} = 90\%$. A circular antenna of the wrong hand gets only 10%.
. Rasio aksialnya $\frac21$, atau 6 dB. GPS memakai polarisasi lingkaran supaya penerimanya boleh menghadap mana saja, dan pantulan (yang membalik arah putarnya) tertolak sendiri. ¦ Its axial ratio is $\frac21$, or 6 dB. GPS uses circular polarisation so that the receiver may face any way, and reflections (which reverse the hand) are rejected for free.
}
# Tantangan ¦ Challenges
{ Kristal punya indeks berbeda untuk dua arah getar, $\Delta n = 0.009$ (kuarsa, 590 nm). Setebal apa ia mengubah polarisasi garis $45°$ menjadi lingkaran? ¦ A crystal has different indices for two directions of vibration, $\Delta n = 0.009$ (quartz, 590 nm). How thick must it be to turn linear polarisation at $45°$ into circular?
. Beda fasenya $\frac{2\pi}{\lambda}\Delta n\,d = \frac\pi2$: $d = \frac{\lambda}{4\Delta n} = 16.4$ µm, atau itu ditambah kelipatan $\frac{\lambda}{\Delta n} = 65.6$ µm. Namanya pelat seperempat gelombang. ¦ The phase difference $\frac{2\pi}{\lambda}\Delta n\,d = \frac\pi2$: $d = \frac{\lambda}{4\Delta n} = 16.4$ µm, or that plus multiples of $\frac{\lambda}{\Delta n} = 65.6$ µm. It is called a quarter-wave plate.
}
{ Dua polarisator saling silang memadamkan cahaya. Selipkan $N - 1$ polarisator di antaranya, masing-masing berputar $\frac{90°}{N}$. Berapa yang lolos, dan ke mana batasnya untuk $N \to \infty$? ¦ Two crossed polarisers block all light. Slip $N - 1$ polarisers between them, each turned by $\frac{90°}{N}$. How much gets through, and what is the limit as $N \to \infty$?
. Tiap langkah meloloskan $\cos^2\frac{\pi}{2N}$ (relatif terhadap cahaya setelah polarisator pertama): $\cos^{2N}\frac{\pi}{2N}$. $N = 2$: 0.25. $N = 20$: 0.884. ¦ Each step passes $\cos^2\frac{\pi}{2N}$ (relative to the light after the first polariser): $\cos^{2N}\frac{\pi}{2N}$. $N = 2$: 0.25. $N = 20$: 0.884.
. $\ln = 2N\ln\cos\frac{\pi}{2N} \approx -\frac{\pi^2}{4N} \to 0$, jadi semuanya lolos dengan polarisasi yang sudah diputar $90°$. Kristal cair di layarmu melakukan ini secara kontinu, dan tegangan menghentikannya. $\blacksquare$ ¦ $\ln = 2N\ln\cos\frac{\pi}{2N} \approx -\frac{\pi^2}{4N} \to 0$, so everything passes with its polarisation turned by $90°$. The liquid crystal in your screen does this continuously, and a voltage stops it. $\blacksquare$
}
{ (Rotasi Faraday) Di sebuah bahan, gelombang lingkaran kanan dan kiri punya $k_R \ne k_L$. Buktikan polarisasi garis berputar $\frac{(k_L-k_R)L}{2}$ setelah jarak $L$. ¦ (Faraday rotation) In some material right and left circular waves have $k_R \ne k_L$. Prove that linear polarisation turns by $\frac{(k_L-k_R)L}{2}$ over a distance $L$.
. Garis adalah dua lingkaran sama besar. Yang satu diputar fasenya $-k_RL$, yang lain $-k_LL$. Jumlah dua vektor yang berputar berlawanan, dengan fase $\alpha$ dan $\beta$, selalu garis di sudut $\frac{\alpha-\beta}{2}$. Di sini $\frac{(-k_R + k_L)L}{2}$. $\blacksquare$ ¦ A line is two equal circles. One has its phase turned by $-k_RL$, the other by $-k_LL$. The sum of two counter-rotating vectors with phases $\alpha$ and $\beta$ is always a line at the angle $\frac{\alpha-\beta}{2}$. Here $\frac{(-k_R + k_L)L}{2}$. $\blacksquare$
. Kalau penyebabnya medan magnet, arah putarnya sama untuk gelombang yang berbalik, jadi putarannya jadi dua kali, bukan batal. Dari situ dibuat **isolator**: katup satu arah untuk cahaya. ¦ If a magnetic field is the cause, the sense of rotation is the same for the returning wave, so it doubles instead of cancelling. That makes an **isolator**: a one-way valve for light.
}
? $\vec E$ sepanjang $\hat y$, $\vec H$ sepanjang $\hat x$. Arah rambatnya? ¦ $\vec E$ along $\hat y$, $\vec H$ along $\hat x$. The direction of travel?
+ $-\hat z$
- $+\hat z$
- $\hat y$
- $\hat x$
^ $\hat y\times\hat x = -\hat z$.
? $\varepsilon_r = 9$, $\mu_r = 1$. $\eta$? ¦ $\varepsilon_r = 9$, $\mu_r = 1$. $\eta$?
+ 126 Ω
- 42 Ω
- 377 Ω
- 1130 Ω
^ $\frac{376.7}{3}$.
? $E_x = \cos\omega t$, $E_y = \cos(\omega t + 180°)$. Polarisasinya? ¦ $E_x = \cos\omega t$, $E_y = \cos(\omega t + 180°)$. The polarisation?
+ Garis di $-45°$ ¦ Linear at $-45°$
- Lingkaran ¦ Circular
- Garis di $+45°$ ¦ Linear at $+45°$
- Elips ¦ Elliptical
^ $E_y = -E_x$ setiap saat. ¦ $E_y = -E_x$ at all times.
? Antena garis menerima gelombang lingkaran. Berapa daya yang hilang? ¦ A linear antenna receives a circular wave. How much power is lost?
+ 3 dB
- 0 dB
- 6 dB
- Semuanya ¦ All of it
^ Setengah dayanya ada di arah getar yang lain. ¦ Half the power is in the other direction of vibration.
? $\vec k = (3, 0, 4)$ rad/m di ruang hampa. Frekuensinya? ¦ $\vec k = (3, 0, 4)$ rad/m in empty space. The frequency?
+ 239 MHz
- 1.5 GHz
- 334 MHz
- 143 MHz
^ $k = 5$, $f = \frac{5c}{2\pi}$.
? Tiga polarisator di 0°, 45°, 90°. Cahaya tak terpolarisasi yang lolos? ¦ Three polarisers at 0°, 45°, 90°. The share of unpolarised light that passes?
+ $\frac18$
- 0
- $\frac14$
- $\frac12$
^ $\frac12\cdot\frac12\cdot\frac12$.
`),

lesson('eg-poynting', 'eg-medan', 'Aliran energi dan teorema Poynting ¦ Energy flow and Poynting\'s theorem', 'Kabel nggak membawa energi, ruang di antaranya yang membawa. Versi kompleksnya memberi R, X, dan Q dari medan. ¦ Wires do not carry the energy, the space between them does. The complex version gives R, X and Q straight from the fields.', String.raw`
. Teorema Poynting sudah dibuktikan di [Gelombang elektromagnetik](#/physics/lessons/em-gelombang): energi mengalir sebesar $\vec S = \vec E\times\vec H$ per luas. Sekarang kita pakai untuk hal yang lebih sulit. ¦ Poynting's theorem was proved in [Electromagnetic waves](#/physics/lessons/em-gelombang): energy flows at $\vec S = \vec E\times\vec H$ per area. Now we use it for harder things.
# Kabel koaksial ¦ The coaxial cable
{! Di kabel koaksial tanpa rugi, $\iint\vec S\cdot d\vec A$ di celah antara kedua konduktornya tepat $VI$. ¦ In a lossless coaxial cable $\iint\vec S\cdot d\vec A$ over the gap between the conductors is exactly $VI$.
. **Asumsi:** konduktor sempurna berjari-jari $a$ dan $b$, medannya hanya bergantung pada $r$. ¦ **Assumption:** perfect conductors of radii $a$ and $b$, fields that depend on $r$ only.
. Gauss: $E_r = \frac{V}{r\ln(b/a)}$. Ampère: $H_\varphi = \frac{I}{2\pi r}$. Keduanya tegak lurus dan $\vec S$ sejajar kabel: ¦ Gauss: $E_r = \frac{V}{r\ln(b/a)}$. Ampère: $H_\varphi = \frac{I}{2\pi r}$. They are perpendicular and $\vec S$ points along the cable:
= \int_a^b\frac{V}{r\ln(b/a)}\cdot\frac{I}{2\pi r}\,2\pi r\,dr = \frac{VI}{\ln(b/a)}\int_a^b\frac{dr}{r} = VI \qquad\blacksquare
. Di dalam tembaga $\vec E = 0$, jadi $\vec S = 0$: nggak ada energi yang lewat logamnya. ¦ Inside the copper $\vec E = 0$, so $\vec S = 0$: no energy passes through the metal.
. **Batas berlakunya:** dengan resistansi, $\vec E$ punya komponen kecil sejajar kawat dan $\vec S$ sedikit miring ke dalam. Bagian itulah yang menjadi panas. ¦ **Where it stops:** with resistance $\vec E$ has a small part along the wire and $\vec S$ tilts slightly inwards. That part becomes heat.
}
{= Kabel dengan $a = 1$ mm, $b = 3.5$ mm membawa 100 V, 2 A. Rapat daya terbesarnya? ¦ A cable with $a = 1$ mm, $b = 3.5$ mm carries 100 V, 2 A. Its greatest power density?
. $S = \frac{VI}{2\pi r^2\ln(b/a)}$, terbesar di $r = a$: $\frac{200}{2\pi\cdot10^{-6}\cdot1.253} = 25$ MW/m², 19 ribu kali sinar matahari, di kabel biasa. ¦ $S = \frac{VI}{2\pi r^2\ln(b/a)}$, greatest at $r = a$: $\frac{200}{2\pi\cdot10^{-6}\cdot1.253} = 25$ MW/m², 19 thousand times sunlight, in an ordinary cable.
}
# Versi kompleks ¦ The complex version
{! Untuk medan sinus dengan fasor puncak, $\vec S_c = \frac12\vec E\times\vec H^*$ memenuhi: daya kompleks yang masuk lewat permukaan tertutup $= P_{rugi} + 2j\omega(W_m - W_e)$, dengan $W$ energi rata-rata waktu. ¦ For sinusoidal fields with peak phasors, $\vec S_c = \frac12\vec E\times\vec H^*$ satisfies: the complex power entering a closed surface $= P_{loss} + 2j\omega(W_m - W_e)$, with $W$ the time-averaged energies.
. **Asumsi:** bahan linear dengan $\varepsilon, \mu$ real dan $\vec J = \sigma\vec E$. ¦ **Assumption:** linear material with real $\varepsilon, \mu$ and $\vec J = \sigma\vec E$.
. $\nabla\cdot(\vec E\times\vec H^*) = \vec H^*\cdot\nabla\times\vec E - \vec E\cdot\nabla\times\vec H^* = -j\omega\mu|\vec H|^2 - \sigma|\vec E|^2 + j\omega\varepsilon|\vec E|^2$. ¦ Start from $\nabla\cdot(\vec E\times\vec H^*) = \vec H^*\cdot\nabla\times\vec E - \vec E\cdot\nabla\times\vec H^* = -j\omega\mu|\vec H|^2 - \sigma|\vec E|^2 + j\omega\varepsilon|\vec E|^2$.
. Rata-rata energi: $W_m = \iiint\frac{\mu|\vec H|^2}{4}dV$, $W_e = \iiint\frac{\varepsilon|\vec E|^2}{4}dV$, $P = \iiint\frac{\sigma|\vec E|^2}{2}dV$. Integralkan $-\frac12\nabla\cdot(\cdot)$ dan pakai teorema divergensi. $\blacksquare$ ¦ Average energies: $W_m = \iiint\frac{\mu|\vec H|^2}{4}dV$, $W_e = \iiint\frac{\varepsilon|\vec E|^2}{4}dV$, $P = \iiint\frac{\sigma|\vec E|^2}{2}dV$. Integrate $-\frac12\nabla\cdot(\cdot)$ and use the divergence theorem. $\blacksquare$
. Untuk komponen dengan dua terminal, daya kompleks yang masuk adalah $\frac12VI^* = \frac12Z|I|^2$. Jadi ¦ For a component with two terminals the complex power entering is $\frac12VI^* = \frac12Z|I|^2$. So
= Z = \frac{2P + 4j\omega(W_m - W_e)}{|I|^2}
. **Induktansi dan kapasitansi adalah kelebihan energi**, bukan bentuk benda. Resonansi berarti $W_m = W_e$. ¦ **Inductance and capacitance are surpluses of energy**, not shapes. Resonance means $W_m = W_e$.
. **Batas berlakunya:** kalau permukaannya dilewati radiasi, daya yang pergi muncul di bagian real, sebagai **resistansi radiasi**. ¦ **Where it stops:** if radiation crosses the surface, the power that leaves shows up in the real part, as a **radiation resistance**.
}
{= Sebuah komponen dialiri 0.2 A (puncak) di 10 MHz. Simulator medan melaporkan $W_m = 60$ nJ, $W_e = 10$ nJ, rugi 0.1 W. Impedansi dan Q-nya? ¦ A component carries 0.2 A (peak) at 10 MHz. A field simulator reports $W_m = 60$ nJ, $W_e = 10$ nJ, a loss of 0.1 W. Its impedance and Q?
. $R = \frac{0.2}{0.04} = 5$ Ω. $X = \frac{4\cdot2\pi\cdot10^7\cdot50\cdot10^{-9}}{0.04} = 314$ Ω, seperti 5 µH. ¦ $R = \frac{0.2}{0.04} = 5$ Ω. $X = \frac{4\cdot2\pi\cdot10^7\cdot50\cdot10^{-9}}{0.04} = 314$ Ω, like 5 µH.
. Induktansi sebenarnya $\frac{4W_m}{|I|^2} = 6$ µH; energi listrik antar lilitan menguranginya. $\frac XR = 63$. ¦ The true inductance is $\frac{4W_m}{|I|^2} = 6$ µH; the electric energy between the turns takes some away. $\frac XR = 63$.
}
# Momentum ¦ Momentum
. Medan juga membawa momentum: $\vec g = \frac{\vec S}{c^2}$ per volume. Cahaya yang diserap mendorong dengan $\frac Pc$, yang dipantulkan dengan $\frac{2P}{c}$. ¦ Fields carry momentum too: $\vec g = \frac{\vec S}{c^2}$ per volume. Absorbed light pushes with $\frac Pc$, reflected light with $\frac{2P}{c}$.
# Tantangan ¦ Challenges
{ (Daya terbesar koaksial) Udara jebol di $E_m$. Untuk $b$ tetap, cari $\frac ba$ yang membuat daya terbesar yang bisa lewat, dan impedansinya. ($Z_0 = \frac{\eta_0}{2\pi}\ln\frac ba$, $P = \frac{V^2}{2Z_0}$.) ¦ (The strongest coax) Air breaks down at $E_m$. For fixed $b$ find the $\frac ba$ that lets the most power through, and its impedance. ($Z_0 = \frac{\eta_0}{2\pi}\ln\frac ba$, $P = \frac{V^2}{2Z_0}$.)
. Medan terbesar di konduktor dalam: $V = E_ma\ln\frac ba$. Dengan $x = \frac ba$: $P \propto \frac{a^2\ln^2x}{\ln x} = b^2\frac{\ln x}{x^2}$. ¦ The field is greatest at the inner conductor: $V = E_ma\ln\frac ba$. With $x = \frac ba$: $P \propto \frac{a^2\ln^2x}{\ln x} = b^2\frac{\ln x}{x^2}$.
. Turunannya nol di $\ln x = \frac12$: $x = \sqrt e = 1.65$, $Z_0 = 60\cdot\frac12 = 30$ Ω. $\blacksquare$ Redaman paling kecil justru di 77 Ω (materi [Saluran di ranah frekuensi](#/physics/lessons/eg-tl-frekuensi)), dan 50 Ω adalah komprominya. ¦ The derivative is zero at $\ln x = \frac12$: $x = \sqrt e = 1.65$, $Z_0 = 60\cdot\frac12 = 30$ Ω. $\blacksquare$ The lowest attenuation is at 77 Ω instead (lesson [Lines in the frequency domain](#/physics/lessons/eg-tl-frekuensi)), and 50 Ω is the compromise.
}
{ (Ekor komet) Butir debu bulat (massa jenis 2000 kg/m³) menyerap semua sinar matahari yang mengenainya. Mulai jari-jari berapa ke bawah cahaya mengalahkan gravitasi matahari? ($L_\odot = 3.83\cdot10^{26}$ W, $GM_\odot = 1.33\cdot10^{20}$ m³/s².) ¦ (Comet tails) A round dust grain (density 2000 kg/m³) absorbs all sunlight that hits it. Below which radius does light beat the Sun's gravity? ($L_\odot = 3.83\cdot10^{26}$ W, $GM_\odot = 1.33\cdot10^{20}$ m³/s².)
. $\frac{L}{4\pi R^2c}\pi r^2 = \frac{GM}{R^2}\cdot\frac43\pi r^3\rho$. Jarak $R$ hilang: $r = \frac{3L}{16\pi cGM\rho} = 0.29$ µm. ¦ $\frac{L}{4\pi R^2c}\pi r^2 = \frac{GM}{R^2}\cdot\frac43\pi r^3\rho$. The distance $R$ drops out: $r = \frac{3L}{16\pi cGM\rho} = 0.29$ µm.
. Itu sudah lebih kecil dari panjang gelombangnya, jadi penampang geometrisnya hanya perkiraan. Tapi ordenya benar: ekor debu komet memang menjauhi matahari. ¦ That is already below the wavelength, so the geometric cross-section is only an estimate. But the order is right: a comet's dust tail does point away from the Sun.
}
{ Kapasitor pelat lingkaran diisi arus $I$. Buktikan energi masuk dari **samping**, lewat celahnya, dengan laju tepat $\frac{d}{dt}\left(\frac12CV^2\right)$. ¦ A capacitor with circular plates is charged by a current $I$. Prove that the energy enters from the **side**, through the gap, at exactly the rate $\frac{d}{dt}\left(\frac12CV^2\right)$.
. Di tepi $r = a$: $E = \frac Vd$ dan $H = \frac{1}{2\pi a}\cdot\pi a^2\varepsilon\dot E = \frac{\varepsilon a\dot V}{2d}$. $\vec E\times\vec H$ menunjuk ke dalam: ¦ At the edge $r = a$: $E = \frac Vd$ and $H = \frac{1}{2\pi a}\cdot\pi a^2\varepsilon\dot E = \frac{\varepsilon a\dot V}{2d}$. $\vec E\times\vec H$ points inwards:
= S\cdot2\pi ad = \frac Vd\cdot\frac{\varepsilon a\dot V}{2d}\cdot2\pi ad = \frac{\varepsilon\pi a^2}{d}V\dot V = CV\dot V \qquad\blacksquare
. Dari kabelnya sendiri energi yang masuk nol. ¦ Along the wires themselves no energy arrives at all.
}
? Energi dari baterai ke lampu mengalir terutama di? ¦ Energy from a battery to a lamp flows mainly in?
+ Ruang di sekitar kabel ¦ The space around the wires
- Elektron di tembaga ¦ The electrons in the copper
- Kabel positif saja ¦ The positive wire only
- Inti kabel ¦ The core of the wire
^ $\vec S \ne 0$ hanya di tempat $\vec E$ dan $\vec H$ ada. ¦ $\vec S \ne 0$ only where $\vec E$ and $\vec H$ are.
? $W_e > W_m$. Komponennya tampak seperti? ¦ $W_e > W_m$. The component looks like?
+ Kapasitor ¦ A capacitor
- Induktor ¦ An inductor
- Resistor ¦ A resistor
- Rangkaian resonansi ¦ A resonant circuit
^ $X < 0$.
? Laser 5 mW diserap kertas hitam. Gayanya? ¦ A 5 mW laser is absorbed by black paper. The force?
+ 17 pN
- 17 nN
- 5 mN
- 1.7 fN
^ $\frac Pc$.
? Di gelombang bidang yang merambat, $W_m - W_e$ per volume? ¦ In a travelling plane wave, $W_m - W_e$ per volume?
+ 0
- $\frac{\varepsilon E^2}{2}$
- $\frac{\mu H^2}{2}$
- Negatif ¦ Negative
^ $\mu H^2 = \varepsilon E^2$, karena itu $\eta$ real. ¦ $\mu H^2 = \varepsilon E^2$, which is why $\eta$ is real.
? $\frac12\mathrm{Re}(\vec E\times\vec H^*)$ di gelombang berdiri di depan cermin sempurna? ¦ $\frac12\mathrm{Re}(\vec E\times\vec H^*)$ in the standing wave in front of a perfect mirror?
+ 0
- $\frac{E_0^2}{2\eta}$
- $\frac{2E_0^2}{\eta}$
- $-\frac{E_0^2}{2\eta}$
^ $E$ dan $H$ berbeda fase $90°$. ¦ $E$ and $H$ are $90°$ apart.
? Koaksial yang membawa daya terbesar punya impedansi sekitar? ¦ The coax that carries the most power has an impedance of about?
+ 30 Ω
- 50 Ω
- 77 Ω
- 377 Ω
^ $\ln\frac ba = \frac12$.
`),

lesson('eg-gaya', 'eg-medan', 'Gaya, motor, dan sensor ¦ Forces, motors and sensors', 'Turunkan energi terhadap posisi, dan kamu dapat gaya di MEMS, elektromagnet, dan motor tanpa sekali pun menjumlahkan gaya Coulomb. ¦ Differentiate the energy with respect to position, and you get the force in MEMS, electromagnets and motors without ever adding up Coulomb forces.', String.raw`
. Menjumlahkan gaya pada tiap muatan di pelat yang tepinya rumit itu mustahil dengan tangan. Energi jauh lebih mudah: satu angka, lalu turunkan. ¦ Adding the force on every charge of a plate with awkward edges is hopeless by hand. Energy is far easier: one number, then differentiate.
# Gaya listrik ¦ Electric force
{! Gaya pada bagian yang bergerak ke arah $x$ adalah $F = \frac12V^2\frac{dC}{dx}$, baik saat baterainya terpasang maupun tidak. ¦ The force on a part that moves along $x$ is $F = \frac12V^2\frac{dC}{dx}$, whether or not the battery is connected.
. **Asumsi:** gerakannya lambat (tanpa radiasi), $C$ hanya bergantung pada $x$, tanpa rugi. ¦ **Assumption:** slow motion (no radiation), $C$ depends on $x$ only, no loss.
. **Tanpa baterai** ($Q$ tetap): energi $W = \frac{Q^2}{2C}$ hanya bisa jadi kerja: $F = -\frac{dW}{dx} = \frac{Q^2}{2C^2}\frac{dC}{dx} = \frac12V^2\frac{dC}{dx}$. ¦ **No battery** ($Q$ fixed): the energy $W = \frac{Q^2}{2C}$ can only turn into work: $F = -\frac{dW}{dx} = \frac{Q^2}{2C^2}\frac{dC}{dx} = \frac12V^2\frac{dC}{dx}$.
. **Dengan baterai** ($V$ tetap): baterai memberi $V\,dQ = V^2dC$, energi medan naik $\frac12V^2dC$, sisanya kerja: $F\,dx = \frac12V^2dC$. Sama, seperti seharusnya: gayanya ditentukan muatan yang ada di sana sekarang, bukan apa yang terpasang di luar. $\blacksquare$ ¦ **With a battery** ($V$ fixed): the battery supplies $V\,dQ = V^2dC$, the field energy grows by $\frac12V^2dC$, the rest is work: $F\,dx = \frac12V^2dC$. The same, as it must be: the force is set by the charge that is there now, not by what is connected outside. $\blacksquare$
. **Batas berlakunya:** di kasus kedua $F = +\frac{dW}{dx}$, bukan minus. Lupa menghitung baterainya adalah kesalahan paling umum di topik ini. ¦ **Where it stops:** in the second case $F = +\frac{dW}{dx}$, not minus. Forgetting the battery is the most common mistake of this topic.
}
. Untuk pelat sejajar $F = \frac{\varepsilon AV^2}{2g^2}$, yaitu tarikan $\frac{\varepsilon E^2}{2}$ per luas. ¦ For parallel plates $F = \frac{\varepsilon AV^2}{2g^2}$, a pull of $\frac{\varepsilon E^2}{2}$ per area.
{= (MEMS) Pelat $100\times100$ µm digantung pegas 1 N/m, 2 µm di atas elektroda. Di tegangan berapa ia jatuh menempel? ¦ (MEMS) A $100\times100$ µm plate hangs on a 1 N/m spring, 2 µm above an electrode. At which voltage does it snap down?
. Setimbang: $kx = \frac{\varepsilon_0AV^2}{2(g-x)^2}$, jadi $V^2 = \frac{2k}{\varepsilon_0A}x(g-x)^2$. Ruas kanan punya maksimum di $x = \frac g3$. Di atas itu nggak ada titik setimbang. ¦ Balance: $kx = \frac{\varepsilon_0AV^2}{2(g-x)^2}$, so $V^2 = \frac{2k}{\varepsilon_0A}x(g-x)^2$. The right side has a maximum at $x = \frac g3$. Above that there is no balance.
= V_{PI} = \sqrt{\frac{8kg^3}{27\varepsilon_0A}} = 5.17\ \text{V}
. Karena itu pelat MEMS hanya bisa dikendalikan sepertiga celahnya. Saklar RF MEMS sengaja melewatinya. ¦ That is why a MEMS plate can only be positioned over a third of its gap. RF MEMS switches cross it on purpose.
}
& eg-tarik Gaya listrik dan gaya pegas di MEMS itu. Geser tegangannya: dua titik potong bertemu di $\frac g3$, lalu hilang. ¦ Electric force and spring force in that MEMS device. Move the voltage: two crossings meet at $\frac g3$ and vanish.
# Gaya magnet ¦ Magnetic force
{! Dengan arus tetap $F = \frac12I^2\frac{dL}{dx}$, dan di celah udara sempit sebuah inti tariknya $\frac{B^2A}{2\mu_0}$ per permukaan kutub. ¦ At constant current $F = \frac12I^2\frac{dL}{dx}$, and in a narrow air gap of a core the pull is $\frac{B^2A}{2\mu_0}$ per pole face.
. **Asumsi:** inti linear dengan $\mu \gg \mu_0$, tanpa kejenuhan dan tanpa histeresis. ¦ **Assumption:** a linear core with $\mu \gg \mu_0$, no saturation and no hysteresis.
. Sumber arus memberi $I\,d\lambda = I^2dL$; energi medan naik $\frac12I^2dL$; sisanya kerja. ¦ The current source supplies $I\,d\lambda = I^2dL$; the field energy grows by $\frac12I^2dL$; the rest is work.
. Tutup celah sejauh $dx$ sambil menjaga fluksnya: energi $\frac{B^2}{2\mu_0}A\,dx$ hilang dari celah dan jadi kerja (di besi, $\frac{B^2}{2\mu}$ bisa diabaikan). $\blacksquare$ ¦ Close the gap by $dx$ at fixed flux: the energy $\frac{B^2}{2\mu_0}A\,dx$ leaves the gap and becomes work (in the iron $\frac{B^2}{2\mu}$ is negligible). $\blacksquare$
. **Batas berlakunya:** besi jenuh di sekitar 1.5 sampai 2 T, jadi tarikannya mentok di 10 sampai 16 atm. Udara jebol di 3 MV/m, yang hanya 40 Pa. **Karena itu motor besar magnetis, bukan listrik.** Di skala mikrometer udaranya kuat menahan medan jauh lebih besar, dan keadaannya terbalik. ¦ **Where it stops:** iron saturates around 1.5 to 2 T, so the pull tops out at 10 to 16 atm. Air breaks down at 3 MV/m, which is only 40 Pa. **That is why big motors are magnetic, not electric.** At micrometre scale air stands far larger fields, and the tables turn.
}
{= Elektromagnet U: 200 lilitan, 1 A, dua celah 1 mm, tiap kutub 4 cm². Gaya angkatnya? ¦ A U-shaped electromagnet: 200 turns, 1 A, two 1 mm gaps, each pole 4 cm². Its lifting force?
. $B = \frac{\mu_0NI}{2g} = 0.126$ T. $F = 2\cdot\frac{B^2A}{2\mu_0} = 5.0$ N. Tempelkan ($g \to 0.1$ mm) dan gayanya 100 kali lipat, sampai besinya jenuh. ¦ $B = \frac{\mu_0NI}{2g} = 0.126$ T. $F = 2\cdot\frac{B^2A}{2\mu_0} = 5.0$ N. Bring it closer ($g \to 0.1$ mm) and the force is 100 times larger, until the iron saturates.
}
# Tantangan ¦ Challenges
{ (Sisir elektrostatik) $N$ jari setebal $h$ masuk di antara jari lawan dengan celah $g$ di kedua sisi. Buktikan gayanya $\frac{N\varepsilon_0hV^2}{g}$, nggak bergantung pada posisinya. Hitung untuk 100 jari, $h = 20$ µm, $g = 2$ µm, 30 V. ¦ (The comb drive) $N$ fingers of height $h$ slide between opposing fingers with a gap $g$ on both sides. Prove that the force is $\frac{N\varepsilon_0hV^2}{g}$, independent of position. Work it out for 100 fingers, $h = 20$ µm, $g = 2$ µm, 30 V.
. $C = 2N\frac{\varepsilon_0hx}{g}$, jadi $\frac{dC}{dx} = \frac{2N\varepsilon_0h}{g}$ tetap. $\blacksquare$ $F = \frac{100\cdot8.85\cdot10^{-12}\cdot20\cdot10^{-6}\cdot900}{2\cdot10^{-6}} = 8.0$ µN. ¦ $C = 2N\frac{\varepsilon_0hx}{g}$, so $\frac{dC}{dx} = \frac{2N\varepsilon_0h}{g}$ is constant. $\blacksquare$ $F = \frac{100\cdot8.85\cdot10^{-12}\cdot20\cdot10^{-6}\cdot900}{2\cdot10^{-6}} = 8.0$ µN.
. Dibaca terbalik, struktur yang sama adalah akselerometer di HP-mu: percepatan menggeser sisirnya dan $C$ yang diukur. ¦ Read backwards, the same structure is the accelerometer in your phone: acceleration moves the comb and $C$ is measured.
}
{ (Motor reluktansi) Rotor besi tanpa magnet membuat $L = L_0 + L_2\cos2\theta$. Arusnya $I\cos\omega t$ dan rotor berputar serempak, $\theta = \omega t - \delta$. Hitung torsi rata-ratanya. ¦ (Reluctance motor) An iron rotor without magnets makes $L = L_0 + L_2\cos2\theta$. The current is $I\cos\omega t$ and the rotor turns in step, $\theta = \omega t - \delta$. Find the average torque.
. $\tau = \frac12i^2\frac{dL}{d\theta} = -L_2I^2\cos^2\omega t\,\sin(2\omega t - 2\delta)$. Dengan $\cos^2 = \frac{1+\cos2\omega t}{2}$, hanya suku $\cos2\omega t\sin(2\omega t-2\delta)$ yang punya rata-rata, yaitu $-\frac12\sin2\delta$. ¦ $\tau = \frac12i^2\frac{dL}{d\theta} = -L_2I^2\cos^2\omega t\,\sin(2\omega t - 2\delta)$. With $\cos^2 = \frac{1+\cos2\omega t}{2}$, only the term $\cos2\omega t\sin(2\omega t-2\delta)$ has an average, $-\frac12\sin2\delta$.
= \bar\tau = \tfrac14L_2I^2\sin2\delta \qquad\blacksquare
. Paling besar di $\delta = 45°$. Bebani lebih dari itu dan rotornya lepas dari langkah. ¦ Largest at $\delta = 45°$. Load it beyond that and the rotor falls out of step.
}
{ (Cairan yang naik) Pelat kapasitor tegak dicelupkan ke minyak ($\kappa = 2.2$, 850 kg/m³). Setinggi apa minyaknya naik di medan 1 MV/m? ¦ (The climbing liquid) Upright capacitor plates dip into oil ($\kappa = 2.2$, 850 kg/m³). How high does the oil rise in a field of 1 MV/m?
. Lebar $w$, celah $d$: $\frac{dC}{dh} = \frac{(\kappa-1)\varepsilon_0w}{d}$, jadi $F = \frac12(\kappa-1)\varepsilon_0E^2wd$, melawan berat $\rho ghwd$: ¦ Width $w$, gap $d$: $\frac{dC}{dh} = \frac{(\kappa-1)\varepsilon_0w}{d}$, so $F = \frac12(\kappa-1)\varepsilon_0E^2wd$, against the weight $\rho ghwd$:
= h = \frac{(\kappa-1)\varepsilon_0E^2}{2\rho g} = 0.64\ \text{mm}
. Gayanya bekerja di tepi, di medan yang nggak seragam. Kita dapat jawabannya tanpa pernah tahu bentuk medan tepi itu. ¦ The force acts at the edge, in the non-uniform field. We got the answer without ever knowing what that fringe field looks like.
}
? Tegangan di aktuator elektrostatik digandakan. Gayanya? ¦ The voltage on an electrostatic actuator is doubled. The force?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- Sama ¦ The same
- 8 kali ¦ 8 times
^ $F \propto V^2$. Tandanya juga nggak berubah kalau $V$ dibalik. ¦ $F \propto V^2$. Its sign does not change either if $V$ is reversed.
? $Q$ tetap, pelat dijauhkan. Energi medannya? ¦ $Q$ fixed, the plates are pulled apart. The field energy?
+ Naik, dari kerjamu ¦ Rises, from your work
- Turun ¦ Falls
- Tetap ¦ Stays
- Naik, dari baterai ¦ Rises, from the battery
^ $W = \frac{Q^2}{2C}$ dan $C$ turun. ¦ $W = \frac{Q^2}{2C}$ and $C$ falls.
? Tarikan magnet di celah bermedan 1 T? ¦ The magnetic pull in a 1 T gap?
+ 398 kPa
- 4 kPa
- 796 Pa
- 40 MPa
^ $\frac{1}{2\mu_0}$, sekitar 4 atm. ¦ $\frac{1}{2\mu_0}$, about 4 atm.
? Pelat MEMS bercelah 3 µm. Simpangan stabil terbesarnya? ¦ A MEMS plate with a 3 µm gap. Its largest stable travel?
+ 1 µm
- 1.5 µm
- 3 µm
- 0.5 µm
^ Sepertiga celah. ¦ A third of the gap.
? Sebatang besi ditarik solenoida ke arah? ¦ A solenoid pulls an iron rod towards?
+ Induktansi yang lebih besar ¦ Greater inductance
- Induktansi yang lebih kecil ¦ Smaller inductance
- Arus yang lebih besar ¦ Greater current
- Bergantung arah arusnya ¦ It depends on the direction of current
^ $\frac12I^2\frac{dL}{dx}$, dan $I^2$ nggak punya tanda. ¦ $\frac12I^2\frac{dL}{dx}$, and $I^2$ has no sign.
? $L$ naik linear dari 10 ke 30 mH dalam 2 cm. Gaya di 3 A? ¦ $L$ rises linearly from 10 to 30 mH over 2 cm. The force at 3 A?
+ 4.5 N
- 9 N
- 1.5 N
- 0.09 N
^ $\frac12\cdot9\cdot\frac{0.02}{0.02}$.
`),

lesson('eg-laplace', 'eg-medan', 'Persamaan Laplace ¦ Laplace\'s equation', 'Satu teorema keunikan membuat tebakan jadi bukti, dan pemisahan variabel menyelesaikan kotak dan bola. ¦ One uniqueness theorem turns a guess into a proof, and separation of variables solves boxes and spheres.', String.raw`
. Di ruang tanpa muatan $\nabla^2\phi = 0$. Tegangan di elektrodanya kamu yang tentukan. Berapa medan di antaranya? Soal yang sama muncul untuk suhu tunak, aliran air, dan arus di pelat resistif. ¦ Where there is no charge $\nabla^2\phi = 0$. You set the voltages on the electrodes. What is the field between them? The same problem appears for steady temperature, water flow and current in a resistive sheet.
# Keunikan ¦ Uniqueness
{! Solusi $\nabla^2\phi = 0$ di sebuah volume dengan $\phi$ ditentukan di seluruh batasnya hanya ada satu. ¦ In a volume with $\phi$ prescribed on its whole boundary, $\nabla^2\phi = 0$ has only one solution.
. **Asumsi:** volumenya terbatas (atau $\phi \to 0$ cukup cepat di jauh), $\varepsilon$ tetap. ¦ **Assumption:** a bounded volume (or $\phi \to 0$ fast enough far away), constant $\varepsilon$.
. Misalkan ada dua, dan $u = \phi_1 - \phi_2$. Maka $\nabla^2u = 0$ di dalam dan $u = 0$ di batas. Teorema divergensi pada $u\nabla u$: ¦ Suppose there are two, and $u = \phi_1 - \phi_2$. Then $\nabla^2u = 0$ inside and $u = 0$ on the boundary. The divergence theorem on $u\nabla u$:
= \iiint|\nabla u|^2dV = \oiint u\nabla u\cdot d\vec A - \iiint u\nabla^2u\,dV = 0
. Integran yang nggak negatif berintegral nol, jadi $\nabla u = 0$ di mana-mana, dan $u = 0$. $\blacksquare$ ¦ A non-negative integrand with zero integral, so $\nabla u = 0$ everywhere, and $u = 0$. $\blacksquare$
. Bukti yang sama jalan kalau yang ditentukan $\frac{\partial\phi}{\partial n}$ (sampai konstanta). ¦ The same proof works if $\frac{\partial\phi}{\partial n}$ is prescribed (up to a constant).
. **Batas berlakunya:** ini izin untuk menebak: kalau tebakanmu memenuhi persamaan dan batasnya, ia **satu-satunya** jawaban. Muatan bayangan sah karena ini. ¦ **Where it stops:** it is a licence to guess: if your guess meets the equation and the boundary, it is the **only** answer. Image charges are legal because of it.
}
. Akibat lain: nilai $\phi$ di suatu titik adalah rata-ratanya di bola mana pun di sekelilingnya, jadi $\phi$ **nggak punya** maksimum atau minimum di dalam. ¦ Another consequence: $\phi$ at a point is its average over any sphere around it, so $\phi$ has **no** maximum or minimum inside.
# Kotak: pemisahan variabel ¦ The box: separating variables
. Cari solusi berbentuk $X(x)Y(y)$: $\frac{X''}{X} = -\frac{Y''}{Y}$, jadi keduanya konstan. Dinding di $x = 0, a$ yang ditanahkan memilih $\sin\frac{n\pi x}{a}$, dan ke arah $y$ ia harus $\sinh$. Jumlahkan dengan koefisien Fourier. ¦ Look for solutions $X(x)Y(y)$: $\frac{X''}{X} = -\frac{Y''}{Y}$, so both are constant. Grounded walls at $x = 0, a$ select $\sin\frac{n\pi x}{a}$, and along $y$ it must be $\sinh$. Add them with Fourier coefficients.
= \phi(x,y) = \sum_{n = 1,3,5,\dots}\frac{4V}{n\pi}\,\sin\frac{n\pi x}{a}\,\frac{\sinh(n\pi y/a)}{\sinh(n\pi b/a)}
{= Kotak persegi: tiga sisi 0 V, sisi atas 100 V. Tegangan di pusatnya? ¦ A square box: three sides at 0 V, the top at 100 V. The voltage at its centre?
. Tanpa deret: jumlahkan empat kotak yang diputar $90°$. Totalnya semua sisi 100 V, yang solusi tunggalnya 100 V di mana-mana. Keempatnya sama di pusat, jadi masing-masing **25 V**. ¦ Without the series: add four boxes rotated by $90°$. Their sum has all sides at 100 V, whose only solution is 100 V everywhere. All four agree at the centre, so each gives **25 V**.
. Deretnya setuju: suku pertama 25.37, kedua $-0.38$, ketiga $+0.01$. ¦ The series agrees: first term 25.37, second $-0.38$, third $+0.01$.
}
& eg-kotak Tegangan melintang di kotak persegi itu pada beberapa ketinggian. Dekat tutupnya kotak, makin ke bawah tinggal satu sinus. ¦ The voltage across that square box at different heights. Near the lid it is square, lower down only one sine is left.
# Bola di dalam medan ¦ A sphere in a field
{! Bola dielektrik $\kappa$ di medan seragam $E_0$ punya medan **seragam** di dalamnya, $E_{dalam} = \frac{3E_0}{\kappa+2}$, dan di luar ditambah medan dipol $p = 4\pi\varepsilon_0R^3\frac{\kappa-1}{\kappa+2}E_0$. ¦ A dielectric sphere $\kappa$ in a uniform field $E_0$ has a **uniform** field inside, $E_{in} = \frac{3E_0}{\kappa+2}$, and outside a dipole field $p = 4\pi\varepsilon_0R^3\frac{\kappa-1}{\kappa+2}E_0$ is added.
. **Asumsi:** bola linear di ruang hampa, sumber $E_0$ jauh sekali dan nggak terganggu. ¦ **Assumption:** a linear sphere in empty space, with the sources of $E_0$ far away and undisturbed.
. Tebak: $\phi_{dalam} = -Er\cos\theta$ dan $\phi_{luar} = -E_0r\cos\theta + \frac{B\cos\theta}{r^2}$. Keduanya memenuhi Laplace. ¦ Guess: $\phi_{in} = -Er\cos\theta$ and $\phi_{out} = -E_0r\cos\theta + \frac{B\cos\theta}{r^2}$. Both satisfy Laplace.
. $\phi$ kontinu di $R$: $E = E_0 - \frac{B}{R^3}$. $D_n$ kontinu: $\kappa E = E_0 + \frac{2B}{R^3}$. Jumlahkan dua kali yang pertama dengan yang kedua: $(\kappa+2)E = 3E_0$. Keunikan menutup buktinya. $\blacksquare$ ¦ $\phi$ continuous at $R$: $E = E_0 - \frac{B}{R^3}$. $D_n$ continuous: $\kappa E = E_0 + \frac{2B}{R^3}$. Add twice the first to the second: $(\kappa+2)E = 3E_0$. Uniqueness closes the proof. $\blacksquare$
. **Batas berlakunya:** elips juga bermedan seragam, bentuk lain nggak. Dan kalau frekuensinya tinggi, bolanya harus jauh lebih kecil dari $\lambda$. ¦ **Where it stops:** ellipsoids also have a uniform field, other shapes do not. And at high frequency the sphere must be much smaller than $\lambda$.
}
{= Tetes air ($\kappa = 80$) di medan awan $E_0$. Medan terbesar di permukaannya? ¦ A water drop ($\kappa = 80$) in a cloud's field $E_0$. The greatest field at its surface?
. Di kutubnya $\kappa E_{dalam} = \frac{3\kappa}{\kappa+2}E_0 = 2.93E_0$, hampir sama dengan konduktor ($3E_0$). Udara di sekitar tetes jebol di medan sepertiga dari biasanya: satu alasan petir mulai lebih mudah di awan basah. ¦ At its poles $\kappa E_{in} = \frac{3\kappa}{\kappa+2}E_0 = 2.93E_0$, almost the same as a conductor ($3E_0$). Air around a drop breaks down at a third of the usual field: one reason lightning starts more easily in wet clouds.
}
# Tantangan ¦ Challenges
{ (Teorema Earnshaw) Buktikan muatan nggak bisa ditahan diam hanya oleh medan elektrostatik. ¦ (Earnshaw's theorem) Prove that a charge cannot be held at rest by electrostatic fields alone.
. Setimbang stabil butuh minimum $q\phi$ di ruang tanpa muatan. Tapi $\phi$ sama dengan rata-ratanya di bola kecil mana pun, jadi ada titik di sekitar yang lebih rendah (atau $\phi$ konstan). $\blacksquare$ ¦ A stable balance needs a minimum of $q\phi$ in charge-free space. But $\phi$ equals its average over any small sphere, so some nearby point is lower (or $\phi$ is constant). $\blacksquare$
. Jalan keluarnya: medan yang berubah cepat. Perangkap Paul memutar pelananya sebelum ionnya sempat jatuh, dan komputer kuantum ion memakainya. ¦ The way out: rapidly changing fields. A Paul trap turns the saddle over before the ion can fall, and ion quantum computers use it.
}
{ (Celah di pelindung) Alur panjang selebar $a$ dan dalam, dindingnya ditanahkan, mulutnya $V$. Sedalam apa tegangannya turun jadi sepersejuta $V$? ¦ (A slot in a shield) A deep, long groove of width $a$ has grounded walls and $V$ across its mouth. How deep down has the voltage fallen to a millionth of $V$?
. Untuk alur dalam tinggal suku pertama: $\frac{4V}{\pi}e^{-\pi y/a}$ di tengah. $y = \frac a\pi\ln\frac{4\cdot10^6}{\pi} = 4.5a$. ¦ In a deep groove only the first term is left: $\frac{4V}{\pi}e^{-\pi y/a}$ in the middle. $y = \frac a\pi\ln\frac{4\cdot10^6}{\pi} = 4.5a$.
. Tiap lebar celah mengurangi 27 dB. Aturan praktis: lubang yang dalamnya lima kali lebarnya kedap medan statis. ¦ Each slot width takes off 27 dB. A rule of thumb: a hole five times deeper than it is wide is tight to static fields.
}
{ Selesaikan silinder **konduktor** panjang tegak lurus medan $E_0$. Berapa medan terbesarnya, dan kenapa lebih kecil dari bola? ¦ Solve a long **conducting** cylinder perpendicular to a field $E_0$. What is its greatest field, and why is it below that of a sphere?
. Di dua dimensi solusi yang mengecil adalah $\frac{\cos\theta}{r}$: $\phi = -E_0\left(r - \frac{R^2}{r}\right)\cos\theta$, nol di $r = R$. $E_r = E_0\left(1 + \frac{R^2}{r^2}\right)\cos\theta$: paling besar $2E_0$. $\blacksquare$ ¦ In two dimensions the decaying solution is $\frac{\cos\theta}{r}$: $\phi = -E_0\left(r - \frac{R^2}{r}\right)\cos\theta$, zero at $r = R$. $E_r = E_0\left(1 + \frac{R^2}{r^2}\right)\cos\theta$: at most $2E_0$. $\blacksquare$
. Garis medan berkumpul dari satu arah samping saja, bukan dua. Penguatannya $1 + (d-1)$ dengan $d$ dimensi. ¦ Field lines crowd in from one sideways direction only, not two. The enhancement is $1 + (d-1)$ in $d$ dimensions.
}
? $\phi$ di batas sebuah ruang kosong berkisar 0 sampai 10 V. Di dalam mungkinkah 12 V? ¦ $\phi$ on the boundary of an empty region runs from 0 to 10 V. Can it be 12 V inside?
+ Nggak pernah ¦ Never
- Ya, di pusatnya ¦ Yes, at the centre
- Ya, kalau ruangnya besar ¦ Yes, if the region is large
- Hanya di 3D ¦ Only in 3D
^ Nggak ada maksimum di dalam. ¦ There is no maximum inside.
? Kubus dengan satu sisi 60 V dan lima sisi 0 V. Pusatnya? ¦ A cube with one face at 60 V and five at 0 V. Its centre?
+ 10 V
- 12 V
- 15 V
- 30 V
^ Enam kubus yang diputar berjumlah 60 V. ¦ Six rotated cubes add up to 60 V.
? Bola $\kappa = 4$ di medan 6 kV/m. Medan di dalamnya? ¦ A sphere with $\kappa = 4$ in a field of 6 kV/m. The field inside?
+ 3 kV/m
- 1.5 kV/m
- 6 kV/m
- 4 kV/m
^ $\frac{3}{6}\cdot6$.
? Kenapa di soal kotak arah $y$ memakai $\sinh$, bukan $\sin$? ¦ Why does the box use $\sinh$ along $y$, not $\sin$?
+ Jumlah kedua turunan keduanya harus nol ¦ The two second derivatives must add to zero
- Karena kotaknya tinggi ¦ Because the box is tall
- Karena batasnya kotak ¦ Because the boundary is square
- Supaya deretnya konvergen ¦ To make the series converge
^ Kalau $X'' = -k^2X$, maka $Y'' = +k^2Y$. ¦ If $X'' = -k^2X$ then $Y'' = +k^2Y$.
? Dekat bola konduktor di medan 1 MV/m, medan terbesarnya? ¦ Near a conducting sphere in a 1 MV/m field, the greatest field?
+ 3 MV/m
- 2 MV/m
- 1 MV/m
- 9 MV/m
^ $\kappa \to \infty$: $3E_0$.
? Dua metode memberi dua rumus berbeda untuk $\phi$ yang sama-sama memenuhi Laplace dan batasnya. Artinya? ¦ Two methods give two different formulas for $\phi$, both meeting Laplace and the boundary. So?
+ Keduanya sama di semua titik ¦ They agree at every point
- Salah satunya salah ¦ One is wrong
- Dua-duanya boleh, medannya beda ¦ Both are fine, with different fields
- Batasnya kurang ¦ The boundary is incomplete
^ Itu isi teorema keunikan. ¦ That is what uniqueness says.
`),
];
