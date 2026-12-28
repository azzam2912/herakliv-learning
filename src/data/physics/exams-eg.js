// Exam and olympiad problems of the electromagnetics lessons; format in ../circuits/exam.js.
// tests/electrodynamics.test.js works out every answer a second way.
import { exam, part, r } from '../circuits/exam.js';

const { PI, asin, atan, atan2, cos, floor, hypot, log, log10, sin, sinh, sqrt, tan } = Math;
const D = PI / 180;
const C = 2.998e8; const E0 = 8.854e-12; const U0 = 4e-7 * PI; const N0 = 376.7;
const e = 1.602e-19; const me = 9.109e-31; const h = 6.626e-34; const kB = 1.381e-23;
const src = (name, url) => ({ source: { name, url } });
/** x where f changes sign on [a, b]. */
const root = (f, a, b) => { const up = f(a) < 0; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if ((f(m) < 0) === up) a = m; else b = m; } return (a + b) / 2; };

const pull = (V) => root((x) => 4 * x - (E0 * 4e-8 * V * V) / (2 * (3e-6 - x) ** 2), 0, 1e-6);
const wide = (() => { let s = 0; for (let n = 1; n < 80; n += 2) s += ((400 / (n * PI)) * (((n - 1) / 2) % 2 ? -1 : 1) * sinh((n * PI) / 4)) / sinh((n * PI) / 2); return s; })();

const MATERIAL = [
  exam('eg-x-maxwell', 'eg-maxwell', 35, ['Lima medan di dalam bahan', 'Five fields inside matter'],
    [r`Soal ini berisi lima keadaan yang tidak saling bergantung. Semuanya memakai persamaan Maxwell di dalam bahan. Muatan bebas dan arus bebas ditulis lewat dua medan tambahan: $\vec D=\varepsilon_r\varepsilon_0\vec E$ dengan $\nabla\cdot\vec D=\rho_f$, dan $\vec H=\frac{\vec B}{\mu_0}-\vec M$ dengan $\vec M$ magnetisasi, yaitu momen magnet per volume.

**Arus hantaran** per luas adalah $\sigma\vec E$, dengan $\sigma$ konduktivitas bahan. **Arus pergeseran** per luas adalah $\frac{\partial\vec D}{\partial t}$. Medan listrik diperoleh dari potensial $\phi$ dan $\vec A$ sebagai $\vec E=-\nabla\phi-\frac{\partial\vec A}{\partial t}$.

Pakai $\varepsilon_0=8.854\cdot10^{-12}$ F/m dan $c=2.998\cdot10^8$ m/s.`, r`This problem holds five situations that do not depend on each other. All use Maxwell's equations inside matter. Free charge and free current are written with two extra fields: $\vec D=\varepsilon_r\varepsilon_0\vec E$ with $\nabla\cdot\vec D=\rho_f$, and $\vec H=\frac{\vec B}{\mu_0}-\vec M$ with $\vec M$ the magnetisation, the magnetic moment per volume.

The **conduction current** per area is $\sigma\vec E$, with $\sigma$ the conductivity of the material. The **displacement current** per area is $\frac{\partial\vec D}{\partial t}$. The electric field follows from the potentials $\phi$ and $\vec A$ as $\vec E=-\nabla\phi-\frac{\partial\vec A}{\partial t}$.

Use $\varepsilon_0=8.854\cdot10^{-12}$ F/m and $c=2.998\cdot10^8$ m/s.`], {},
    [r`Untuk magnet cakram, ganti magnetisasinya dengan arus yang setara di sekeliling tepinya.`, r`For the disc magnet, replace its magnetisation by the equivalent current around its rim.`],
    part([r`Sebuah lembar isolator yang luasnya tak hingga setebal 4 cm, dengan $\varepsilon_r=3$. Di dalamnya ada muatan bebas dengan rapat $\rho_f=\rho_0\cos\frac{\pi x}{4\text{ cm}}$, dengan $\rho_0=30$ µC/m³ dan $x$ jarak dari bidang tengahnya. Berapa medan listrik di dalam lembar, tepat sebelum permukaannya (dalam kV/m)?`, r`A slab of insulator, infinite in extent, is 4 cm thick and has $\varepsilon_r=3$. It holds free charge of density $\rho_f=\rho_0\cos\frac{\pi x}{4\text{ cm}}$, with $\rho_0=30$ µC/m³ and $x$ the distance from its middle plane. What is the electric field inside the slab, just before its surface (in kV/m)?`], '', (30e-6 * 0.04) / PI / (3 * E0) / 1000, [r`Susunannya simetris, jadi $D=0$ di bidang tengah. Hukum Gauss memberi $D$ di permukaan sebagai muatan per luas dari tengah sampai ke sana:

$$D=\int_0^{2\text{ cm}}\rho_0\cos\frac{\pi x}{4\text{ cm}}\,dx=\rho_0\frac{4\text{ cm}}\pi$$

Medannya $E=\frac D{3\varepsilon_0}=14.4$ kV/m. Tepat di luar permukaan medannya tiga kali lebih besar.`, r`The arrangement is symmetric, so $D=0$ on the middle plane. Gauss's law gives $D$ at the surface as the charge per area from the middle up to there:

$$D=\int_0^{2\text{ cm}}\rho_0\cos\frac{\pi x}{4\text{ cm}}\,dx=\rho_0\frac{4\text{ cm}}\pi$$

The field is $E=\frac D{3\varepsilon_0}=14.4$ kV/m. Just outside the surface it is three times larger.`]),
    part([r`Tanah lembap punya $\sigma=0.01$ S/m dan $\varepsilon_r=15$. Di frekuensi berapa amplitudo arus hantaran dan arus pergeserannya sama besar (dalam MHz)?`, r`Moist soil has $\sigma=0.01$ S/m and $\varepsilon_r=15$. At what frequency do its conduction and displacement currents have equal amplitudes (in MHz)?`], '', 0.01 / (2 * PI * 15 * E0) / 1e6, [r`Untuk medan yang berosilasi amplitudo arus hantarannya $\sigma E$ dan arus pergeserannya $\omega\varepsilon_r\varepsilon_0E$. Keduanya sama kalau $f=\frac\sigma{2\pi\varepsilon_r\varepsilon_0}=12.0$ MHz.

Di bawah frekuensi ini tanah lebih mirip penghantar, dan di atasnya lebih mirip isolator.`, r`For an oscillating field the amplitude of the conduction current is $\sigma E$ and that of the displacement current $\omega\varepsilon_r\varepsilon_0E$. They are equal when $f=\frac\sigma{2\pi\varepsilon_r\varepsilon_0}=12.0$ MHz.

Below this frequency the soil is more like a conductor, above it more like an insulator.`]),
    part([r`Di ruang hampa potensialnya $\phi=0$ dan $\vec A=2\cdot10^{-6}\cos(\omega t-kx)\,\hat y$ dalam satuan SI, dengan frekuensi 100 MHz. Berapa amplitudo medan listriknya (dalam V/m)?`, r`In empty space the potentials are $\phi=0$ and $\vec A=2\cdot10^{-6}\cos(\omega t-kx)\,\hat y$ in SI units, at a frequency of 100 MHz. What is the amplitude of the electric field (in V/m)?`], '', 2 * PI * 1e8 * 2e-6, [r`Karena $\phi=0$, berlaku $\vec E=-\frac{\partial\vec A}{\partial t}=\omega A_0\sin(\omega t-kx)\,\hat y$. Amplitudonya $\omega A_0=2\pi\cdot10^8\cdot2\cdot10^{-6}=1.26\cdot10^3$ V/m.

Potensial ini memenuhi syarat Lorenz $\nabla\cdot\vec A+\frac1{c^2}\frac{\partial\phi}{\partial t}=0$, sebab $\vec A$ mengarah ke $y$ tetapi hanya berubah terhadap $x$.`, r`Since $\phi=0$, $\vec E=-\frac{\partial\vec A}{\partial t}=\omega A_0\sin(\omega t-kx)\,\hat y$. The amplitude is $\omega A_0=2\pi\cdot10^8\cdot2\cdot10^{-6}=1.26\cdot10^3$ V/m.

These potentials satisfy the Lorenz condition $\nabla\cdot\vec A+\frac1{c^2}\frac{\partial\phi}{\partial t}=0$, because $\vec A$ points along $y$ but varies only with $x$.`]),
    part([r`Sebuah kapasitor punya pelat bundar berjari-jari 5 cm dengan udara di antaranya. Medan listrik di celahnya seragam dan berosilasi dengan amplitudo 100 kV/m di 10 MHz. Berapa amplitudo medan magnet $B$ di tepi celahnya (dalam µT)?`, r`A capacitor has circular plates of radius 5 cm with air between them. The electric field in its gap is uniform and oscillates with an amplitude of 100 kV/m at 10 MHz. What is the amplitude of the magnetic field $B$ at the edge of the gap (in µT)?`], '', ((2 * PI * 1e7 * 0.05 * 1e5) / (2 * C * C)) * 1e6, [r`Pakai hukum Ampère-Maxwell pada lingkaran berjari-jari $r$ di tepi celah. Yang menembusnya hanya arus pergeseran:

$$2\pi rB=\frac{\pi r^2}{c^2}\omega E$$

Jadi $B=\frac{\omega rE}{2c^2}=1.75$ µT.`, r`Use the Ampère-Maxwell law on a circle of radius $r$ at the edge of the gap. Only displacement current passes through it:

$$2\pi rB=\frac{\pi r^2}{c^2}\omega E$$

So $B=\frac{\omega rE}{2c^2}=1.75$ µT.`]),
    part([r`Sebuah magnet berbentuk cakram berjari-jari $R=1$ cm dan tebal $t=1$ mm. Magnetisasinya $M=800$ kA/m, seragam dan searah sumbunya. Berapa medan $H$ di pusat cakram (dalam kA/m, positif kalau searah $\vec M$)?`, r`A magnet has the shape of a disc of radius $R=1$ cm and thickness $t=1$ mm. Its magnetisation is $M=800$ kA/m, uniform and along the axis. What is the field $H$ at the centre of the disc (in kA/m, positive along $\vec M$)?`], '', 800 * (0.5e-3 / hypot(0.01, 0.5e-3) - 1), [r`Magnetisasi seragam setara dengan arus $M$ per meter tebal di sekeliling tepinya, seperti kumparan pendek. Medan di pusat kumparan seperti itu

$$B=\mu_0M\frac{t/2}{\sqrt{R^2+t^2/4}}=0.050\text{ T}$$

Jadi $H=\frac B{\mu_0}-M=40-800=-760$ kA/m. Di dalam magnet yang pipih $\vec H$ melawan $\vec M$ dan cenderung menghapus kemagnetannya. Karena itu magnet tipis perlu bahan yang sulit dihilangkan magnetnya.`, r`A uniform magnetisation is equivalent to a current of $M$ per metre of thickness around the rim, like a short coil. The field at the centre of such a coil is

$$B=\mu_0M\frac{t/2}{\sqrt{R^2+t^2/4}}=0.050\text{ T}$$

So $H=\frac B{\mu_0}-M=40-800=-760$ kA/m. Inside a flat magnet $\vec H$ opposes $\vec M$ and tends to erase the magnetisation. That is why thin magnets need a material that is hard to demagnetise.`])),

  exam('eg-x-batas', 'eg-batas', 40, ['Medan yang membelok dan muatan yang terlambat', 'Fields that bend and charge that comes late'],
    [r`Di batas dua bahan medannya harus memenuhi **syarat batas**. Komponen $\vec E$ yang sejajar batas sama di kedua sisi. Kalau tidak ada muatan bebas di batas, komponen $\vec D=\varepsilon_r\varepsilon_0\vec E$ yang tegak lurus juga sama. Untuk medan magnet tanpa arus di batas, komponen $\vec B$ yang tegak lurus dan komponen $\vec H=\frac{\vec B}{\mu_r\mu_0}$ yang sejajar sama di kedua sisi. Sudut selalu diukur dari normal, yaitu garis yang tegak lurus batas.

Empat bagian terakhir memakai isolasi yang terdiri dari dua lapis di antara dua elektroda. Lapis A tebalnya 0.5 mm, dengan $\varepsilon_r=3$ dan konduktivitas $\sigma=2\cdot10^{-13}$ S/m. Lapis B tebalnya 1.5 mm, dengan $\varepsilon_r=5$ dan $\sigma=1\cdot10^{-13}$ S/m. Tegangan 600 V dipasang di $t=0$ dan dijaga tetap, dengan kutub positif di sisi A. Kedua lapis sedikit menghantar, jadi muatan bebas perlahan terkumpul di batasnya.

Pakai $\varepsilon_0=8.854\cdot10^{-12}$ F/m.`, r`At the boundary of two materials the fields must satisfy **boundary conditions**. The component of $\vec E$ along the boundary is the same on both sides. If there is no free charge on the boundary, the perpendicular component of $\vec D=\varepsilon_r\varepsilon_0\vec E$ is the same too. For magnetic fields without a current on the boundary, the perpendicular component of $\vec B$ and the parallel component of $\vec H=\frac{\vec B}{\mu_r\mu_0}$ are the same on both sides. Angles are always measured from the normal, the line perpendicular to the boundary.

The last four parts use insulation made of two layers between two electrodes. Layer A is 0.5 mm thick, with $\varepsilon_r=3$ and conductivity $\sigma=2\cdot10^{-13}$ S/m. Layer B is 1.5 mm thick, with $\varepsilon_r=5$ and $\sigma=1\cdot10^{-13}$ S/m. A voltage of 600 V is applied at $t=0$ and kept constant, with the positive pole on the side of A. Both layers conduct slightly, so free charge slowly gathers at their boundary.

Use $\varepsilon_0=8.854\cdot10^{-12}$ F/m.`], {},
    [r`Sesaat setelah tegangan dipasang belum ada muatan di batas, jadi $D$ sama di kedua lapis. Setelah lama muatannya berhenti bertambah, jadi rapat arus $J=\sigma E$ yang sama.`, r`Just after the voltage is applied there is no charge on the boundary yet, so $D$ is the same in both layers. After a long time the charge stops growing, so the current density $J=\sigma E$ is the same.`],
    part([r`Medan listrik di minyak ($\varepsilon_r=2.2$) bertemu permukaan keramik ($\varepsilon_r=10$) dengan sudut $40°$ terhadap normal. Berapa sudutnya di dalam keramik?`, r`An electric field in oil ($\varepsilon_r=2.2$) meets the surface of a ceramic ($\varepsilon_r=10$) at $40°$ to the normal. What is its angle inside the ceramic?`], '°', atan((tan(40 * D) * 10) / 2.2) / D, [r`$E_\parallel$ sama dan $\varepsilon_rE_\perp$ sama. Karena $\tan\theta=\frac{E_\parallel}{E_\perp}$, didapat $\frac{\tan\theta_2}{\tan\theta_1}=\frac{\varepsilon_2}{\varepsilon_1}$.

$\tan\theta_2=\frac{10}{2.2}\tan40°=3.81$, jadi $\theta_2=75.3°$. Medan membelok menjauhi normal di bahan dengan $\varepsilon_r$ yang lebih besar.`, r`$E_\parallel$ is the same and $\varepsilon_rE_\perp$ is the same. As $\tan\theta=\frac{E_\parallel}{E_\perp}$, we get $\frac{\tan\theta_2}{\tan\theta_1}=\frac{\varepsilon_2}{\varepsilon_1}$.

$\tan\theta_2=\frac{10}{2.2}\tan40°=3.81$, so $\theta_2=75.3°$. The field bends away from the normal in the material with larger $\varepsilon_r$.`]),
    part([r`Berapa besar medan di keramik itu dibagi besar medan di minyak?`, r`What is the size of the field in that ceramic divided by its size in the oil?`], '', hypot(sin(40 * D), 0.22 * cos(40 * D)), [r`Misalkan medan di minyak $E$. Di keramik komponen sejajarnya tetap $E\sin40°$, dan komponen tegak lurusnya mengecil menjadi $\frac{2.2}{10}E\cos40°$. Besarnya $\sqrt{\sin^2 40°+(0.22\cos40°)^2}=0.664$ kali $E$.`, r`Let the field in the oil be $E$. In the ceramic its parallel component is still $E\sin40°$, and its perpendicular component shrinks to $\frac{2.2}{10}E\cos40°$. The size is $\sqrt{\sin^2 40°+(0.22\cos40°)^2}=0.664$ times $E$.`]),
    part([r`Medan magnet $\vec B$ di dalam besi ($\mu_r=2000$) membentuk sudut $89°$ dengan normal permukaan besi, jadi hampir sejajar permukaan. Berapa sudutnya di udara di luar besi?`, r`The magnetic field $\vec B$ inside iron ($\mu_r=2000$) makes an angle of $89°$ with the normal of the iron surface, so it is almost parallel to it. What is its angle in the air outside the iron?`], '°', atan(tan(89 * D) / 2000) / D, [r`$B_\perp$ sama di kedua sisi, sedangkan $B_\parallel=\mu_r\mu_0H_\parallel$ di udara 2000 kali lebih kecil. Jadi $\tan\theta=\frac{\tan89°}{2000}$ dan $\theta=1.64°$. Medan magnet meninggalkan besi hampir tegak lurus permukaannya, dari arah mana pun datangnya di dalam.`, r`$B_\perp$ is the same on both sides, while $B_\parallel=\mu_r\mu_0H_\parallel$ is 2000 times smaller in air. So $\tan\theta=\frac{\tan89°}{2000}$ and $\theta=1.64°$. A magnetic field leaves iron almost perpendicular to its surface, whatever its direction inside.`]),
    part([r`Sekarang isolasi dua lapis. Berapa medan di lapis A sesaat setelah 600 V dipasang (dalam V/mm)?`, r`Now the two-layer insulation. What is the field in layer A just after the 600 V is applied (in V/mm)?`], '', (600 * 5) / (0.5 * 5 + 1.5 * 3), [r`Belum ada muatan di batas, jadi $3E_A=5E_B$. Jumlah tegangannya $0.5E_A+1.5E_B=600$ V, dengan tebal dalam mm.

Masukkan $E_B=0.6E_A$: $1.4E_A=600$, sehingga $E_A=429$ V/mm.`, r`There is no charge on the boundary yet, so $3E_A=5E_B$. The voltages add to $0.5E_A+1.5E_B=600$ V, with the thicknesses in mm.

Insert $E_B=0.6E_A$: $1.4E_A=600$, so $E_A=429$ V/mm.`]),
    part([r`Berapa medan di lapis A setelah tegangan itu terpasang sangat lama (dalam V/mm)?`, r`What is the field in layer A after that voltage has been applied for a very long time (in V/mm)?`], '', 600 / (0.5 + 1.5 * 2), [r`Dalam keadaan tetap arus lewat kedua lapis sama, $\sigma_AE_A=\sigma_BE_B$, jadi $E_B=2E_A$. Masukkan ke $0.5E_A+1.5E_B=600$: $E_A=\frac{600}{3.5}=171$ V/mm.

Untuk tegangan searah pembagian medannya ditentukan oleh konduktivitas, bukan oleh permitivitas.`, r`In the steady state the current through both layers is the same, $\sigma_AE_A=\sigma_BE_B$, so $E_B=2E_A$. Insert this into $0.5E_A+1.5E_B=600$: $E_A=\frac{600}{3.5}=171$ V/mm.

For a constant voltage the field is divided by the conductivities, not by the permittivities.`]),
    part([r`Perubahan dari keadaan awal ke keadaan akhir berjalan eksponensial. Berapa konstanta waktunya?`, r`The change from the first state to the final one is exponential. What is its time constant?`], 's', (E0 * (0.5 * 5 + 1.5 * 3)) / (0.5 * 1e-13 + 1.5 * 2e-13), [r`Muatan di batas adalah $\sigma_f=\varepsilon_BE_B-\varepsilon_AE_A$, dan bertambah sebesar selisih arusnya: $\frac{d\sigma_f}{dt}=\sigma_AE_A-\sigma_BE_B$. Dengan $d_AE_A+d_BE_B=V$ yang tetap, ini persamaan diferensial orde satu dengan

$$\tau=\frac{d_A\varepsilon_B+d_B\varepsilon_A}{d_A\sigma_B+d_B\sigma_A}=\frac{7\varepsilon_0}{3.5\cdot10^{-13}}=177\text{ s}$$`, r`The charge on the boundary is $\sigma_f=\varepsilon_BE_B-\varepsilon_AE_A$, and it grows by the difference of the currents: $\frac{d\sigma_f}{dt}=\sigma_AE_A-\sigma_BE_B$. With $d_AE_A+d_BE_B=V$ constant, this is a first-order differential equation with

$$\tau=\frac{d_A\varepsilon_B+d_B\varepsilon_A}{d_A\sigma_B+d_B\sigma_A}=\frac{7\varepsilon_0}{3.5\cdot10^{-13}}=177\text{ s}$$`]),
    part([r`Berapa rapat muatan bebas di batas kedua lapis pada akhirnya (dalam µC/m²)?`, r`What is the density of free charge on the boundary of the two layers in the end (in µC/m²)?`], '', E0 * (5 * 342857.142857 - 3 * 171428.571429) * 1e6, [r`Pada akhirnya $E_A=171$ kV/m dan $E_B=343$ kV/m, karena 1 V/mm sama dengan 1 kV/m. Lompatan $D$ di batas adalah muatan bebasnya: $\sigma_f=\varepsilon_0(5\cdot343-3\cdot171)\cdot10^3=10.6$ µC/m².

Kalau sumbernya dilepas dan elektrodanya dihubung singkat sebentar, muatan ini masih tertinggal dan perlahan memunculkan tegangan lagi. Karena itu kapasitor besar tetap berbahaya setelah dikosongkan, dan disimpan dengan kaki-kakinya tersambung.`, r`In the end $E_A=171$ kV/m and $E_B=343$ kV/m, as 1 V/mm equals 1 kV/m. The jump of $D$ at the boundary is the free charge: $\sigma_f=\varepsilon_0(5\cdot343-3\cdot171)\cdot10^3=10.6$ µC/m².

If the source is removed and the electrodes are shorted briefly, this charge is still there and slowly brings a voltage back. That is why large capacitors remain dangerous after being discharged, and are stored with their terminals connected.`])),

  exam('eg-x-bidang', 'eg-bidang', 35, ['Gelombang miring dan elips', 'A slanted wave and an ellipse'],
    [r`Gelombang bidang ditulis $\vec E=\vec E_0\cos(\omega t-\vec k\cdot\vec r)$. **Vektor gelombang** $\vec k$ menunjuk ke arah jalannya, dan besarnya $k=\frac{2\pi}\lambda=\frac{\omega\sqrt{\varepsilon_r}}c$ di bahan tanpa kemagnetan. Daya rata-rata per luasnya $\frac{E_0^2}{2\eta}$, dengan $\eta=\frac{376.7\ \Omega}{\sqrt{\varepsilon_r}}$ **impedansi gelombang** bahan itu.

Bagian pertama dan kedua membahas gelombang dengan $\vec k=\pi(2,2,1)$ rad/m di bahan dengan $\varepsilon_r=4$ dan $\mu_r=1$.

Bagian ketiga sampai kelima membahas gelombang lain yang berjalan ke arah $z$. Di satu titik medannya $E_x=3\cos\omega t$ dan $E_y=2\cos(\omega t+60°)$, dalam V/m. Ujung vektor medannya menggambar sebuah elips, dan gelombang seperti ini disebut terpolarisasi elips. Tulis $a=3$, $b=2$ dan $\varphi=60°$.

Pakai $c=2.998\cdot10^8$ m/s.`, r`A plane wave is written $\vec E=\vec E_0\cos(\omega t-\vec k\cdot\vec r)$. The **wave vector** $\vec k$ points along its direction of travel, and its size is $k=\frac{2\pi}\lambda=\frac{\omega\sqrt{\varepsilon_r}}c$ in a non-magnetic material. Its average power per area is $\frac{E_0^2}{2\eta}$, with $\eta=\frac{376.7\ \Omega}{\sqrt{\varepsilon_r}}$ the **wave impedance** of the material.

Parts one and two are about a wave with $\vec k=\pi(2,2,1)$ rad/m in a material with $\varepsilon_r=4$ and $\mu_r=1$.

Parts three to five are about another wave, travelling along $z$. At one point its field is $E_x=3\cos\omega t$ and $E_y=2\cos(\omega t+60°)$, in V/m. The tip of the field vector draws an ellipse, and such a wave is called elliptically polarised. Write $a=3$, $b=2$ and $\varphi=60°$.

Use $c=2.998\cdot10^8$ m/s.`], {},
    [r`Tulis elipsnya sebagai jumlah dua lingkaran yang berputar berlawanan arah. Setengah sumbu panjangnya adalah jumlah kedua jari-jari itu.`, r`Write the ellipse as a sum of two circles turning opposite ways. Its semi-major axis is the sum of the two radii.`],
    part([r`Berapa frekuensi gelombang yang pertama (dalam MHz)?`, r`What is the frequency of the first wave (in MHz)?`], '', (3 * PI * C) / 2 / (2 * PI) / 1e6, [r`Besar vektor gelombangnya $k=\pi\sqrt{4+4+1}=3\pi$ rad/m. Dari $\omega=\frac{kc}{\sqrt{\varepsilon_r}}$ didapat $f=\frac{3\pi c}{2\cdot2\pi}=\frac{3c}4=225$ MHz.`, r`The size of the wave vector is $k=\pi\sqrt{4+4+1}=3\pi$ rad/m. From $\omega=\frac{kc}{\sqrt{\varepsilon_r}}$ we get $f=\frac{3\pi c}{2\cdot2\pi}=\frac{3c}4=225$ MHz.`]),
    part([r`Amplitudo medan listrik gelombang pertama itu 20 V/m. Berapa daya rata-rata per luasnya (dalam W/m²)?`, r`The electric field of that first wave has an amplitude of 20 V/m. What is its average power per area (in W/m²)?`], '', 400 / N0, [r`Impedansi bahannya $\eta=\frac{376.7}2=188$ Ω, jadi $\frac{E_0^2}{2\eta}=\frac{400}{2\cdot188.35}=1.06$ W/m².`, r`The impedance of the material is $\eta=\frac{376.7}2=188$ Ω, so $\frac{E_0^2}{2\eta}=\frac{400}{2\cdot188.35}=1.06$ W/m².`]),
    part([r`Untuk gelombang yang kedua: berapa setengah sumbu panjang elipsnya (dalam V/m)?`, r`For the second wave: what is the semi-major axis of its ellipse (in V/m)?`], '', sqrt((13 + sqrt(61)) / 2), [r`Kuadrat panjang vektornya $E_x^2+E_y^2=\frac{a^2+b^2}2+\frac12\left(a^2\cos2\omega t+b^2\cos(2\omega t+2\varphi)\right)$. Nilai terbesar kurung itu $\sqrt{a^4+b^4+2a^2b^2\cos2\varphi}$. Jadi setengah sumbu panjangnya

$$\sqrt{\tfrac12\left(13+\sqrt{81+16+72\cos120°}\right)}=\sqrt{10.4}=3.23\text{ V/m}$$`, r`The squared length of the vector is $E_x^2+E_y^2=\frac{a^2+b^2}2+\frac12\left(a^2\cos2\omega t+b^2\cos(2\omega t+2\varphi)\right)$. The largest value of the bracket is $\sqrt{a^4+b^4+2a^2b^2\cos2\varphi}$. So the semi-major axis is

$$\sqrt{\tfrac12\left(13+\sqrt{81+16+72\cos120°}\right)}=\sqrt{10.4}=3.23\text{ V/m}$$`]),
    part([r`Berapa sudut antara sumbu panjang elips itu dan sumbu $x$?`, r`What is the angle between the major axis of that ellipse and the $x$ axis?`], '°', atan(6 / 5) / 2 / D, [r`Putar sumbu koordinat sebesar $\psi$ sampai kedua komponen medannya berbeda fase tepat $90°$. Syaratnya $\tan2\psi=\frac{2ab\cos\varphi}{a^2-b^2}=\frac65$, jadi $\psi=25.1°$.`, r`Turn the coordinate axes by $\psi$ until the two field components differ in phase by exactly $90°$. The condition is $\tan2\psi=\frac{2ab\cos\varphi}{a^2-b^2}=\frac65$, so $\psi=25.1°$.`]),
    part([r`Antena yang terpolarisasi melingkar hanya menangkap bagian gelombang yang berputar searah dengannya. Kalau arah putar antena itu sesuai dengan elipsnya, berapa persen daya gelombang yang ditangkap?`, r`A circularly polarised antenna catches only the part of a wave that turns the same way as itself. If the antenna matches the sense of the ellipse, what percentage of the wave's power does it catch?`], '%', (100 * (13 + 12 * sin(60 * D))) / 26, [r`Uraikan medannya menjadi dua gelombang melingkar yang berputar berlawanan. Dayanya sebanding dengan $a^2+b^2\pm2ab\sin\varphi$. Bagian yang searah

$$\frac{a^2+b^2+2ab\sin\varphi}{2(a^2+b^2)}=\frac{23.4}{26}=90.0\%$$`, r`Split the field into two circular waves turning opposite ways. Their powers are proportional to $a^2+b^2\pm2ab\sin\varphi$. The share turning the right way is

$$\frac{a^2+b^2+2ab\sin\varphi}{2(a^2+b^2)}=\frac{23.4}{26}=90.0\%$$`]),
    part([r`Cahaya yang tidak terpolarisasi melewati enam polarisator, yaitu lembar yang hanya meloloskan satu arah medan. Setiap polarisator diputar $18°$ terhadap yang sebelumnya, jadi yang terakhir tegak lurus yang pertama. Berapa persen cahayanya yang lolos?`, r`Unpolarised light passes through six polarisers, sheets that let through only one direction of the field. Each polariser is turned by $18°$ from the one before, so the last is perpendicular to the first. What percentage of the light gets through?`], '%', 50 * cos(18 * D) ** 10, [r`Polarisator pertama meloloskan setengahnya. Setiap polarisator berikutnya meloloskan bagian $\cos^218°$, menurut hukum Malus, dan ada lima: $\frac12\cos^{10}18°=30.3\%$.

Tanpa empat polarisator di tengah tidak ada cahaya yang lolos sama sekali. Lembar tambahan memutar arah medannya sedikit demi sedikit.`, r`The first polariser lets through half. Each of the next five lets through the share $\cos^218°$, by Malus's law: $\frac12\cos^{10}18°=30.3\%$.

Without the four polarisers in the middle no light would get through at all. The extra sheets turn the direction of the field bit by bit.`])),

  exam('eg-x-poynting', 'eg-poynting', 40, ['Dari kabel ke layar surya', 'From a cable to a solar sail'],
    [r`**Vektor Poynting** $\vec S=\vec E\times\vec H$ menyatakan daya per luas yang dibawa medan. Untuk gelombang berjalan rata-ratanya $\frac{E^2}{2\eta}$, dengan $E$ amplitudo dan $\eta=\frac{\eta_0}{\sqrt{\varepsilon_r}}$ impedansi gelombangnya, $\eta_0=376.7$ Ω.

Di dua bagian pertama sebuah kabel koaksial, yaitu kawat di dalam tabung penghantar yang sepusat, membawa gelombang berjalan dengan puncak 50 V. Jari-jari kawat dalamnya $a=0.5$ mm dan jari-jari dalam tabungnya $b=1.75$ mm, dengan isolator $\varepsilon_r=2.2$ di antaranya. Impedansi karakteristiknya, yaitu perbandingan tegangan dan arus gelombang berjalan, adalah $Z_0=\frac{\eta}{2\pi}\ln\frac ba$.

Bagian ketiga dan keempat memakai hubungan antara impedansi sebuah komponen dan energi medan di sekitarnya: $Z=\frac{2P+4j\omega(W_m-W_e)}{|I|^2}$. Di sini $I$ nilai puncak arus, $P$ daya rata-rata yang hilang, dan $W_m$ dan $W_e$ rata-rata energi magnet dan listrik yang tersimpan.

Cahaya juga membawa momentum, sebesar energinya dibagi $c=2.998\cdot10^8$ m/s.`, r`The **Poynting vector** $\vec S=\vec E\times\vec H$ states the power per area carried by the fields. For a travelling wave its average is $\frac{E^2}{2\eta}$, with $E$ the amplitude and $\eta=\frac{\eta_0}{\sqrt{\varepsilon_r}}$ the wave impedance, $\eta_0=376.7$ Ω.

In the first two parts a coaxial cable, a wire inside a concentric conducting tube, carries a travelling wave with a peak of 50 V. The radius of its inner wire is $a=0.5$ mm and the inner radius of the tube $b=1.75$ mm, with an insulator of $\varepsilon_r=2.2$ between them. Its characteristic impedance, the ratio of voltage to current of a travelling wave, is $Z_0=\frac{\eta}{2\pi}\ln\frac ba$.

Parts three and four use the relation between the impedance of a component and the energy of the field around it: $Z=\frac{2P+4j\omega(W_m-W_e)}{|I|^2}$. Here $I$ is the peak of the current, $P$ the average power lost, and $W_m$ and $W_e$ the averages of the stored magnetic and electric energy.

Light also carries momentum, equal to its energy divided by $c=2.998\cdot10^8$ m/s.`], {},
    [r`Cahaya yang dipantulkan membalikkan momentumnya, jadi gayanya dua kali lebih besar daripada kalau diserap. Pada pantulan miring hanya komponen yang tegak lurus cermin yang berbalik.`, r`Reflected light reverses its momentum, so the force is twice that of absorbed light. In a slanted reflection only the component perpendicular to the mirror is reversed.`],
    part([r`Berapa daya rata-rata yang dibawa kabel itu?`, r`What average power does that cable carry?`], 'W', 2500 / (2 * ((N0 * log(3.5)) / (2 * PI * sqrt(2.2)))), [r`$Z_0=\frac{376.7}{2\pi\sqrt{2.2}}\ln3.5=50.6$ Ω. Untuk nilai puncak $V$ daya rata-ratanya $P=\frac{V^2}{2Z_0}=\frac{2500}{101.3}=24.7$ W.`, r`$Z_0=\frac{376.7}{2\pi\sqrt{2.2}}\ln3.5=50.6$ Ω. For a peak value $V$ the average power is $P=\frac{V^2}{2Z_0}=\frac{2500}{101.3}=24.7$ W.`]),
    part([r`Berapa daya rata-rata per luas di tempat yang paling kuat di dalam kabel itu (dalam W/mm²)?`, r`What is the average power per area at the strongest place inside that cable (in W/mm²)?`], '', ((50 / (0.5e-3 * log(3.5))) ** 2 * sqrt(2.2)) / (2 * N0) / 1e6, [r`Medan di antara kedua penghantar $E(r)=\frac V{r\ln(b/a)}$, jadi paling kuat di permukaan kawat dalam: $E(a)=79.8$ kV/m.

Daya per luasnya $\frac{E^2\sqrt{2.2}}{2\eta_0}=1.25\cdot10^7$ W/m² $=12.5$ W/mm². Seluruh daya ini mengalir di isolatornya, bukan di logamnya.`, r`The field between the conductors is $E(r)=\frac V{r\ln(b/a)}$, so it is strongest at the surface of the inner wire: $E(a)=79.8$ kV/m.

The power per area is $\frac{E^2\sqrt{2.2}}{2\eta_0}=1.25\cdot10^7$ W/m² $=12.5$ W/mm². All of this power flows in the insulator, not in the metal.`]),
    part([r`Sebuah komponen dialiri arus dengan puncak 50 mA di 100 MHz. Energi rata-rata di sekitarnya $W_m=2$ nJ dan $W_e=5$ nJ. Berapa reaktansinya, yaitu bagian khayal impedansinya, lengkap dengan tandanya?`, r`A component carries a current with a peak of 50 mA at 100 MHz. The average energies around it are $W_m=2$ nJ and $W_e=5$ nJ. What is its reactance, the imaginary part of its impedance, with its sign?`], 'Ω', (4 * 2 * PI * 1e8 * -3e-9) / 0.0025, [r`$X=\frac{4\omega(W_m-W_e)}{|I|^2}=\frac{4\cdot2\pi\cdot10^8\cdot(-3\cdot10^{-9})}{0.05^2}=-3.02\cdot10^3$ Ω. Tandanya negatif karena energi listriknya lebih besar, jadi komponen ini bersifat kapasitif.`, r`$X=\frac{4\omega(W_m-W_e)}{|I|^2}=\frac{4\cdot2\pi\cdot10^8\cdot(-3\cdot10^{-9})}{0.05^2}=-3.02\cdot10^3$ Ω. The sign is negative because the electric energy is larger, so the component is capacitive.`]),
    part([r`Kapasitor sebesar berapa yang punya reaktansi yang sama di frekuensi itu?`, r`What capacitor has the same reactance at that frequency?`], 'F', 0.0025 / (4 * (2 * PI * 1e8) ** 2 * 3e-9), [r`Reaktansi kapasitor $-\frac1{\omega C}$, jadi $C=\frac1{\omega|X|}=\frac1{2\pi\cdot10^8\cdot3016}=0.528$ pF. Tulis jawabannya dengan awalan p.`, r`The reactance of a capacitor is $-\frac1{\omega C}$, so $C=\frac1{\omega|X|}=\frac1{2\pi\cdot10^8\cdot3016}=0.528$ pF. Write the answer with the prefix p.`]),
    part([r`Layar surya adalah cermin tipis yang didorong oleh cahaya matahari. Layar seluas 400 m² yang memantul sempurna menarik wahana, dan massa seluruhnya 10 kg. Di jarak bumi intensitas cahayanya 1361 W/m². Berapa percepatannya kalau layar menghadap lurus ke matahari (dalam mm/s²)?`, r`A solar sail is a thin mirror pushed by sunlight. A perfectly reflecting sail of 400 m² pulls a craft, and the total mass is 10 kg. At the Earth's distance the intensity of the light is 1361 W/m². What is the acceleration if the sail faces the Sun directly (in mm/s²)?`], '', ((2 * 1361 * 400) / (C * 10)) * 1000, [r`Tekanan cahaya yang dipantulkan $\frac{2S}c$, jadi $a=\frac{2SA}{cm}=3.63\cdot10^{-4}$ m/s² $=0.363$ mm/s².

Percepatan sekecil ini terus bekerja. Dalam setahun kecepatannya bertambah sekitar 11 km/s, tanpa bahan bakar.`, r`The pressure of reflected light is $\frac{2S}c$, so $a=\frac{2SA}{cm}=3.63\cdot10^{-4}$ m/s² $=0.363$ mm/s².

So small an acceleration keeps acting. In a year the velocity grows by about 11 km/s, without fuel.`]),
    part([r`Berkas laser 1 W dipantulkan sempurna oleh cermin, dengan sudut datang $60°$ dari normalnya. Berapa gaya pada cermin itu (dalam nN)?`, r`A laser beam of 1 W is perfectly reflected by a mirror, at $60°$ from its normal. What is the force on the mirror (in nN)?`], '', 1e9 / C, [r`Momentum per detik berkas itu $\frac Pc$. Komponen yang sejajar cermin tidak berubah, dan komponen normalnya $\frac Pc\cos60°$ berbalik arah. Gayanya $\frac{2P\cos60°}c=\frac Pc=3.34$ nN.`, r`The beam carries the momentum $\frac Pc$ per second. The component along the mirror does not change, and the normal component $\frac Pc\cos60°$ is reversed. The force is $\frac{2P\cos60°}c=\frac Pc=3.34$ nN.`])),

  exam('eg-x-gaya', 'eg-gaya', 40, ['Pelat, magnet, dan relai', 'Plates, magnets and a relay'],
    [r`Gaya pada bagian yang bisa bergerak dapat dihitung dari energi medan. Untuk kapasitor dengan tegangan tetap gayanya $\frac12V^2\frac{dC}{dx}$, dan untuk kumparan dengan arus tetap $\frac12I^2\frac{dL}{dx}$. Di celah magnet tarikan per luas kutubnya $\frac{B^2}{2\mu_0}$.

Di dua bagian pertama sebuah **MEMS**, yaitu mesin berukuran mikrometer di dalam chip, terdiri dari dua pelat $200\times200$ µm. Pelat bawahnya tetap. Pelat atasnya digantung pada pegas dengan konstanta $k=4$ N/m, dan tanpa tegangan celahnya $g=3$ µm. Kalau tegangan $V$ dipasang, pelat atas tertarik sejauh $x$ sampai gaya pegas $kx$ mengimbangi tarikan $\frac{\varepsilon_0AV^2}{2(g-x)^2}$.

Pakai $\varepsilon_0=8.854\cdot10^{-12}$ F/m dan $\mu_0=4\pi\cdot10^{-7}$ H/m.`, r`The force on a movable part can be found from the energy of the field. For a capacitor at constant voltage it is $\frac12V^2\frac{dC}{dx}$, and for a coil at constant current $\frac12I^2\frac{dL}{dx}$. In the gap of a magnet the pull per area of the pole is $\frac{B^2}{2\mu_0}$.

In the first two parts a **MEMS** device, a machine of micrometre size on a chip, consists of two plates of $200\times200$ µm. The lower plate is fixed. The upper plate hangs on a spring of constant $k=4$ N/m, and without a voltage the gap is $g=3$ µm. When a voltage $V$ is applied, the upper plate is pulled down by $x$ until the spring force $kx$ balances the pull $\frac{\varepsilon_0AV^2}{2(g-x)^2}$.

Use $\varepsilon_0=8.854\cdot10^{-12}$ F/m and $\mu_0=4\pi\cdot10^{-7}$ H/m.`], {},
    [r`Pelat MEMS kehilangan keseimbangannya di sepertiga celah, $x=\frac g3$. Di bawah tegangan itu ada dua titik seimbang, dan yang stabil adalah yang simpangannya lebih kecil.`, r`The MEMS plate loses its equilibrium at a third of the gap, $x=\frac g3$. Below that voltage there are two equilibrium points, and the stable one is the one with the smaller displacement.`],
    part([r`Di atas tegangan tertentu gaya pegas tidak pernah cukup, dan pelat atas jatuh ke pelat bawah. Berapa tegangan itu?`, r`Above a certain voltage the spring force is never enough, and the upper plate snaps onto the lower one. What is that voltage?`], 'V', sqrt((8 * 4 * 27e-18) / (27 * E0 * 4e-8)), [r`Dari keseimbangan $V^2=\frac{2kx(g-x)^2}{\varepsilon_0A}$. Ruas kanan paling besar kalau turunannya terhadap $x$ nol, yaitu di $x=\frac g3$. Nilainya di sana memberi tegangan terbesar yang masih punya titik seimbang:

$$V=\sqrt{\frac{8kg^3}{27\varepsilon_0A}}=9.51\text{ V}$$`, r`From the balance $V^2=\frac{2kx(g-x)^2}{\varepsilon_0A}$. The right side is largest where its derivative in $x$ is zero, at $x=\frac g3$. Its value there gives the largest voltage that still has an equilibrium:

$$V=\sqrt{\frac{8kg^3}{27\varepsilon_0A}}=9.51\text{ V}$$`]),
    part([r`Berapa simpangan stabil pelat itu di tegangan 8 V (dalam µm)?`, r`What is the stable displacement of that plate at a voltage of 8 V (in µm)?`], '', pull(8) * 1e6, [r`Persamaan $kx=\frac{\varepsilon_0AV^2}{2(g-x)^2}$ adalah persamaan pangkat tiga dalam $x$. Selesaikan secara numerik dan ambil akar yang lebih kecil dari $\frac g3=1$ µm: $x=0.428$ µm.

Periksa: gaya pegasnya $4\cdot0.428\cdot10^{-6}=1.71$ µN, dan tarikannya $\frac{8.854\cdot10^{-12}\cdot4\cdot10^{-8}\cdot64}{2\cdot(2.572\cdot10^{-6})^2}=1.71$ µN.`, r`The equation $kx=\frac{\varepsilon_0AV^2}{2(g-x)^2}$ is a cubic in $x$. Solve it numerically and take the root below $\frac g3=1$ µm: $x=0.428$ µm.

Check: the spring force is $4\cdot0.428\cdot10^{-6}=1.71$ µN, and the pull $\frac{8.854\cdot10^{-12}\cdot4\cdot10^{-8}\cdot64}{2\cdot(2.572\cdot10^{-6})^2}=1.71$ µN.`]),
    part([r`Sebuah elektromagnet berbentuk huruf U menarik batang besi lewat dua celah, masing-masing $g=0.5$ mm. Kumparannya 500 lilitan dengan arus 0.5 A. Medannya melewati besi sepanjang $\ell=30$ cm dengan $\mu_r=3000$, dan setiap kutub luasnya 5 cm². Berapa gaya tarik totalnya (dalam N)?`, r`A U-shaped electromagnet pulls an iron bar across two gaps of $g=0.5$ mm each. Its coil has 500 turns with a current of 0.5 A. The field passes through $\ell=30$ cm of iron with $\mu_r=3000$, and each pole has an area of 5 cm². What is the total pull (in N)?`], '', (((U0 * 250) / 1.1e-3) ** 2 * 5e-4) / U0, [r`Hukum Ampère di sepanjang jalur medan memberi $\frac B{\mu_0}\left(2g+\frac\ell{\mu_r}\right)=NI$, jadi $B=\frac{\mu_0\cdot250}{1.1\cdot10^{-3}}=0.286$ T.

Ada dua kutub, masing-masing dengan gaya $\frac{B^2A}{2\mu_0}$, jadi totalnya $F=\frac{B^2A}{\mu_0}=32.5$ N.`, r`Ampère's law along the path of the field gives $\frac B{\mu_0}\left(2g+\frac\ell{\mu_r}\right)=NI$, so $B=\frac{\mu_0\cdot250}{1.1\cdot10^{-3}}=0.286$ T.

There are two poles, each with a force $\frac{B^2A}{2\mu_0}$, so the total is $F=\frac{B^2A}{\mu_0}=32.5$ N.`]),
    part([r`Sebuah relai, yaitu sakelar yang digerakkan kumparan, punya induktansi $L(x)=\frac{40\text{ mH}}{1+x/(1\text{ mm})}$, dengan $x$ lebar celah udaranya. Arusnya 0.8 A. Berapa besar gaya tariknya di $x=0.5$ mm (dalam N)?`, r`A relay, a switch moved by a coil, has the inductance $L(x)=\frac{40\text{ mH}}{1+x/(1\text{ mm})}$, with $x$ the width of its air gap. Its current is 0.8 A. How large is its pull at $x=0.5$ mm (in N)?`], '', (0.32 * 40) / 2.25, [r`Turunannya $\left|\frac{dL}{dx}\right|=\frac{40}{(1+x)^2}$ mH/mm dengan $x$ dalam mm, dan 1 mH/mm sama dengan 1 H/m. Jadi $F=\frac12I^2\left|\frac{dL}{dx}\right|=0.32\cdot\frac{40}{1.5^2}=5.69$ N, ke arah celah yang menutup.`, r`The derivative is $\left|\frac{dL}{dx}\right|=\frac{40}{(1+x)^2}$ mH/mm with $x$ in mm, and 1 mH/mm equals 1 H/m. So $F=\frac12I^2\left|\frac{dL}{dx}\right|=0.32\cdot\frac{40}{1.5^2}=5.69$ N, towards a closing gap.`]),
    part([r`Relai itu menutup dari $x=0.5$ mm sampai $x=0$, dan arusnya dijaga tetap 0.8 A oleh sumber arus. Berapa energi yang diberikan **sumber arus** selama itu, di luar panas di kawat (dalam mJ)?`, r`That relay closes from $x=0.5$ mm to $x=0$, with the current held at 0.8 A by a current source. How much energy does the **current source** deliver meanwhile, apart from heat in the wire (in mJ)?`], '', 0.64 * (40 - 40 / 1.5), [r`Fluks total kumparan $\lambda=LI$ berubah, jadi timbul tegangan $\frac{d\lambda}{dt}$ yang harus dilawan sumbernya. Energinya $\int I\,d\lambda=I^2\Delta L=0.64\cdot(40-26.7)=8.53$ mJ.

Setengahnya menjadi kerja gaya tarik, dan setengahnya menambah energi medan. Pembagian sama rata ini selalu berlaku pada arus tetap kalau bahannya linear.`, r`The total flux of the coil $\lambda=LI$ changes, so a voltage $\frac{d\lambda}{dt}$ appears that the source must work against. Its energy is $\int I\,d\lambda=I^2\Delta L=0.64\cdot(40-26.7)=8.53$ mJ.

Half becomes work done by the pull, and half adds to the energy of the field. This even split always holds at constant current if the material is linear.`]),
    part([r`Berapa tekanan medan magnet pada lilitan solenoida yang menghasilkan 12 T (dalam MPa)?`, r`What is the pressure of the magnetic field on the winding of a solenoid that produces 12 T (in MPa)?`], '', 144 / (2 * U0) / 1e6, [r`$\frac{B^2}{2\mu_0}=\frac{144}{2\mu_0}=57.3$ MPa, sekitar 570 kali tekanan udara. Tekanan ini sebanding dengan $B^2$, dan kekuatan bahan lilitannya akhirnya membatasi medan yang bisa dibuat.`, r`$\frac{B^2}{2\mu_0}=\frac{144}{2\mu_0}=57.3$ MPa, about 570 times atmospheric pressure. This pressure is proportional to $B^2$, and the strength of the winding material in the end limits the fields that can be made.`])),

  exam('eg-x-laplace', 'eg-laplace', 40, ['Kotak, celah, dan bola', 'A box, a slot and a sphere'],
    [r`Di daerah tanpa muatan potensial memenuhi **persamaan Laplace** $\nabla^2V=0$. Penyelesaiannya ditentukan sepenuhnya oleh nilai $V$ di tepi daerah itu. Karena persamaannya linear, penyelesaian untuk beberapa sisi bertegangan adalah jumlah penyelesaian untuk masing-masing sisi.

Kotak dan celah di tiga bagian pertama sangat panjang ke arah tegak lurus gambar, jadi potensialnya hanya bergantung pada $x$ dan $y$. Untuk kotak selebar $a$ dan setinggi $b$, dengan tutup bertegangan $V_0$ dan sisi lainnya nol, penyelesaiannya

$$V(x,y)=\sum_{n\text{ ganjil}}\frac{4V_0}{n\pi}\sin\frac{n\pi x}a\cdot\frac{\sinh(n\pi y/a)}{\sinh(n\pi b/a)}$$

Tiga bagian terakhir membahas bola isolator berjari-jari $R=2$ mm dengan $\kappa=6$, di medan $E_0=500$ kV/m yang seragam sebelum bola itu dipasang. Di dalam bola seperti itu medannya seragam juga. Pakai $\varepsilon_0=8.854\cdot10^{-12}$ F/m.`, r`In a region without charge the potential satisfies **Laplace's equation** $\nabla^2V=0$. Its solution is fixed completely by the values of $V$ on the edge of the region. As the equation is linear, the solution for several live sides is the sum of the solutions for each side.

The boxes and the slot of the first three parts are very long perpendicular to the drawing, so the potential depends only on $x$ and $y$. For a box of width $a$ and height $b$, with its lid at $V_0$ and the other sides at zero, the solution is

$$V(x,y)=\sum_{n\text{ odd}}\frac{4V_0}{n\pi}\sin\frac{n\pi x}a\cdot\frac{\sinh(n\pi y/a)}{\sinh(n\pi b/a)}$$

The last three parts are about an insulating sphere of radius $R=2$ mm with $\kappa=6$, in a field $E_0=500$ kV/m that was uniform before the sphere was placed there. Inside such a sphere the field is uniform too. Use $\varepsilon_0=8.854\cdot10^{-12}$ F/m.`], {},
    [r`Untuk kotak persegi pakai simetri: kalau keempat sisinya bertegangan sama, pusatnya juga bertegangan sebesar itu.`, r`For the square box use symmetry: if all four sides are at the same voltage, the centre is at that voltage too.`],
    part([r`Penampang sebuah kotak berbentuk persegi. Tutupnya bertegangan 80 V, sisi kanannya 40 V, dan dua sisi lainnya 0 V. Berapa tegangan di pusatnya?`, r`The cross-section of a box is a square. Its lid is at 80 V, its right side at 40 V, and the other two sides at 0 V. What is the voltage at its centre?`], 'V', 30, [r`Kalau keempat sisi bertegangan $V$, seluruh isi kotak bertegangan $V$. Karena simetri setiap sisi menyumbang jumlah yang sama di pusat, yaitu seperempat tegangannya.

Jadi di pusat $\frac{80}4+\frac{40}4=20+10=30$ V.`, r`If all four sides are at $V$, the whole inside of the box is at $V$. By symmetry each side contributes equally at the centre, a quarter of its voltage.

So at the centre $\frac{80}4+\frac{40}4=20+10=30$ V.`]),
    part([r`Kotak yang lain dua kali lebih lebar daripada tingginya. Tutupnya 100 V dan ketiga sisi lainnya 0 V. Berapa tegangan di pusatnya?`, r`Another box is twice as wide as it is high. Its lid is at 100 V and the other three sides at 0 V. What is the voltage at its centre?`], 'V', wide, [r`Masukkan $x=\frac a2$, $y=\frac b2$ dan $b=\frac a2$ ke deretnya:

$$\sum_{n\text{ ganjil}}\frac{400}{n\pi}\sin\frac{n\pi}2\cdot\frac{\sinh(n\pi/4)}{\sinh(n\pi/2)}=48.1-3.99+0.50-\dots=44.5\text{ V}$$

Hasilnya mendekati 50 V, yaitu tegangan di tengah dua pelat yang sangat lebar. Di kotak persegi pusatnya hanya 25 V, sebab sisi sampingnya lebih dekat.`, r`Insert $x=\frac a2$, $y=\frac b2$ and $b=\frac a2$ into the series:

$$\sum_{n\text{ odd}}\frac{400}{n\pi}\sin\frac{n\pi}2\cdot\frac{\sinh(n\pi/4)}{\sinh(n\pi/2)}=48.1-3.99+0.50-\dots=44.5\text{ V}$$

The result is close to 50 V, the voltage midway between two very wide plates. In a square box the centre is only at 25 V, because its side walls are closer.`]),
    part([r`Sebuah celah yang sangat dalam selebar $a$ berdinding 0 V, dan mulutnya ditutup penghantar bertegangan $V_0$ yang tidak menyentuh dinding. Di kedalaman berapa, dalam satuan $a$, tegangan di tengah celah tinggal 1% dari $V_0$?`, r`A very deep slot of width $a$ has walls at 0 V, and its mouth is covered by a conductor at $V_0$ that does not touch the walls. At what depth, in units of $a$, has the voltage in the middle of the slot fallen to 1% of $V_0$?`], '', log(400 / PI) / PI, [r`Untuk celah yang sangat dalam perbandingan $\sinh$ menjadi $e^{-n\pi y/a}$, dengan $y$ kedalaman dari mulut. Suku $n=3$ turun jauh lebih cepat, jadi cukup suku pertama:

$$\frac4\pi e^{-\pi y/a}=0.01\quad\Rightarrow\quad\frac ya=\frac1\pi\ln\frac{400}\pi=1.54$$

Celah yang dalamnya hanya satu setengah kali lebarnya sudah melindungi isinya dari medan luar.`, r`For a very deep slot the ratio of $\sinh$ becomes $e^{-n\pi y/a}$, with $y$ the depth from the mouth. The term $n=3$ falls much faster, so the first term is enough:

$$\frac4\pi e^{-\pi y/a}=0.01\quad\Rightarrow\quad\frac ya=\frac1\pi\ln\frac{400}\pi=1.54$$

A slot only one and a half times as deep as it is wide already shields its contents from the field outside.`]),
    part([r`Berapa medan di dalam bola isolator itu (dalam kV/m)?`, r`What is the field inside that insulating sphere (in kV/m)?`], '', 187.5, [r`Cari potensial $-Ar\cos\theta$ di dalam dan $-E_0r\cos\theta+\frac{B\cos\theta}{r^2}$ di luar. Syarat batasnya, $V$ dan $D_\perp$ yang sama di $r=R$, memberi

$$E=A=\frac{3E_0}{\kappa+2}=\frac{1500}8=188\text{ kV/m}$$`, r`Look for the potential $-Ar\cos\theta$ inside and $-E_0r\cos\theta+\frac{B\cos\theta}{r^2}$ outside. The boundary conditions, equal $V$ and $D_\perp$ at $r=R$, give

$$E=A=\frac{3E_0}{\kappa+2}=\frac{1500}8=188\text{ kV/m}$$`]),
    part([r`Berapa medan terbesar tepat di luar bola itu (dalam kV/m)?`, r`What is the greatest field just outside that sphere (in kV/m)?`], '', 1125, [r`Medan paling kuat di kedua kutub, yaitu titik tempat medan di dalam tegak lurus permukaan. Di sana $D_\perp$ sama di kedua sisi, jadi medan di luar $\kappa$ kali medan di dalam: $6\cdot187.5=1.13\cdot10^3$ kV/m, lebih dari dua kali medan aslinya.`, r`The field is strongest at the two poles, the points where the field inside is perpendicular to the surface. There $D_\perp$ is the same on both sides, so the field outside is $\kappa$ times the field inside: $6\cdot187.5=1.13\cdot10^3$ kV/m, more than twice the original field.`]),
    part([r`Dari luar bola itu tampak seperti dipol di pusatnya. Berapa momen dipolnya (dalam pC·m)?`, r`From outside the sphere looks like a dipole at its centre. What is its dipole moment (in pC·m)?`], '', 4 * PI * E0 * 8e-9 * (5 / 8) * 5e5 * 1e12, [r`Suku $\frac{B\cos\theta}{r^2}$ di luar adalah potensial dipol, dengan $B=\frac{p}{4\pi\varepsilon_0}$. Syarat batas memberi $B=\frac{\kappa-1}{\kappa+2}R^3E_0$, jadi $p=4\pi\varepsilon_0R^3\frac{\kappa-1}{\kappa+2}E_0=0.278$ pC·m.`, r`The term $\frac{B\cos\theta}{r^2}$ outside is the potential of a dipole, with $B=\frac{p}{4\pi\varepsilon_0}$. The boundary conditions give $B=\frac{\kappa-1}{\kappa+2}R^3E_0$, so $p=4\pi\varepsilon_0R^3\frac{\kappa-1}{\kappa+2}E_0=0.278$ pC·m.`])),
];

const tissue = 0.94 / (2 * PI * 9e8 * 55 * E0);
const [sea1, sea2] = (() => { const c = cos(75 * D); const k = sqrt(1 - (sin(75 * D) / 1.33) ** 2); return [((c - 1.33 * k) / (c + 1.33 * k)) ** 2, ((1.33 * c - k) / (1.33 * c + k)) ** 2]; })();
const WAVES = [
  exam('eg-x-rugi', 'eg-rugi', 45, ['Tembaga, daging, dan pulsar', 'Copper, flesh and a pulsar'],
    [r`Di bahan yang menghantar gelombang melemah sebagai $e^{-\alpha z}$, dengan $z$ kedalaman dan $\alpha$ **konstanta redaman**. Untuk bahan dengan konduktivitas $\sigma$ dan permitivitas $\varepsilon=\varepsilon_r\varepsilon_0$ rumus lengkapnya

$$\alpha=\frac{\omega\sqrt{\varepsilon_r}}c\sqrt{\frac12\left(\sqrt{1+\left(\frac\sigma{\omega\varepsilon}\right)^2}-1\right)}$$

Untuk logam yang baik ini menyederhana menjadi $\alpha=\frac1\delta$ dengan **kedalaman kulit** $\delta=\sqrt{\frac2{\omega\mu_0\sigma}}$.

**Plasma** adalah gas berisi elektron bebas, sebanyak $n$ per m³. Elektron itu ikut bergetar dengan medan, dan gelombang hanya bisa lewat kalau frekuensi sudutnya di atas **frekuensi plasma** $\omega_p=\sqrt{\frac{ne^2}{\varepsilon_0m_e}}$.

Tembaga punya $\sigma=5.8\cdot10^7$ S/m. Otot punya $\varepsilon_r=55$ dan $\sigma=0.94$ S/m di 900 MHz. Pakai $m_e=9.109\cdot10^{-31}$ kg, $e=1.602\cdot10^{-19}$ C, $\varepsilon_0=8.854\cdot10^{-12}$ F/m, $\mu_0=4\pi\cdot10^{-7}$ H/m dan $c=2.998\cdot10^8$ m/s.`, r`In a conducting material a wave weakens as $e^{-\alpha z}$, with $z$ the depth and $\alpha$ the **attenuation constant**. For a material of conductivity $\sigma$ and permittivity $\varepsilon=\varepsilon_r\varepsilon_0$ the full formula is

$$\alpha=\frac{\omega\sqrt{\varepsilon_r}}c\sqrt{\frac12\left(\sqrt{1+\left(\frac\sigma{\omega\varepsilon}\right)^2}-1\right)}$$

For a good metal this simplifies to $\alpha=\frac1\delta$ with the **skin depth** $\delta=\sqrt{\frac2{\omega\mu_0\sigma}}$.

A **plasma** is a gas containing free electrons, $n$ per m³. These electrons oscillate with the field, and a wave can pass only if its angular frequency is above the **plasma frequency** $\omega_p=\sqrt{\frac{ne^2}{\varepsilon_0m_e}}$.

Copper has $\sigma=5.8\cdot10^7$ S/m. Muscle has $\varepsilon_r=55$ and $\sigma=0.94$ S/m at 900 MHz. Use $m_e=9.109\cdot10^{-31}$ kg, $e=1.602\cdot10^{-19}$ C, $\varepsilon_0=8.854\cdot10^{-12}$ F/m, $\mu_0=4\pi\cdot10^{-7}$ H/m and $c=2.998\cdot10^8$ m/s.`], {},
    [r`Hitung dulu $\frac\sigma{\omega\varepsilon}$ untuk otot. Nilainya bukan jauh lebih besar dan bukan jauh lebih kecil dari 1, jadi pakai rumus yang lengkap.`, r`First compute $\frac\sigma{\omega\varepsilon}$ for muscle. It is neither much larger nor much smaller than 1, so use the full formula.`],
    part([r`Berapa kedalaman kulit tembaga di 2.4 GHz (dalam µm)?`, r`What is the skin depth of copper at 2.4 GHz (in µm)?`], '', sqrt(2 / (2 * PI * 2.4e9 * U0 * 5.8e7)) * 1e6, [r`$\delta=\sqrt{\frac2{\omega\mu_0\sigma}}$ dengan $\omega=2\pi\cdot2.4\cdot10^9$ rad/s memberi 1.35 µm.`, r`$\delta=\sqrt{\frac2{\omega\mu_0\sigma}}$ with $\omega=2\pi\cdot2.4\cdot10^9$ rad/s gives 1.35 µm.`]),
    part([r`Berapa hambatan per meter kawat tembaga berdiameter $d=0.5$ mm di 2.4 GHz?`, r`What is the resistance per metre of copper wire of diameter $d=0.5$ mm at 2.4 GHz?`], 'Ω', sqrt((PI * 2.4e9 * U0) / 5.8e7) / (PI * 0.5e-3), [r`Arusnya hanya mengalir di kulit setebal $\delta$, dan karena $\delta\ll d$ penampangnya $\pi d\,\delta$. Hambatannya $\frac1{\sigma\,\delta\,\pi d}=8.14$ Ω per meter.

Untuk arus searah seluruh penampang terpakai, dan hambatannya hanya 0.088 Ω per meter.`, r`The current flows only in a skin of thickness $\delta$, and as $\delta\ll d$ its cross-section is $\pi d\,\delta$. The resistance is $\frac1{\sigma\,\delta\,\pi d}=8.14$ Ω per metre.

For direct current the whole cross-section is used, and the resistance is only 0.088 Ω per metre.`]),
    part([r`Gelombang ponsel 900 MHz masuk ke otot. Di kedalaman berapa medannya tinggal $\frac1e$ dari nilainya di permukaan (dalam cm)?`, r`A phone's 900 MHz wave enters muscle. At what depth is its field $\frac1e$ of its value at the surface (in cm)?`], '', 100 / (((2 * PI * 9e8 * sqrt(55)) / C) * sqrt((sqrt(1 + tissue ** 2) - 1) / 2)), [r`$\frac\sigma{\omega\varepsilon}=\frac{0.94}{2\pi\cdot9\cdot10^8\cdot55\varepsilon_0}=0.341$. Masukkan ke rumus lengkapnya: $\alpha=\frac{\omega\sqrt{55}}c\sqrt{\frac{\sqrt{1.117}-1}2}=23.5$ per meter.

Kedalamannya $\frac1\alpha=4.25$ cm. Di sana dayanya tinggal $e^{-2}$, sekitar 14%.`, r`$\frac\sigma{\omega\varepsilon}=\frac{0.94}{2\pi\cdot9\cdot10^8\cdot55\varepsilon_0}=0.341$. Insert this into the full formula: $\alpha=\frac{\omega\sqrt{55}}c\sqrt{\frac{\sqrt{1.117}-1}2}=23.5$ per metre.

The depth is $\frac1\alpha=4.25$ cm. There the power has fallen to $e^{-2}$, about 14%.`]),
    part([r`Wahana antariksa yang masuk atmosfer diselimuti plasma yang panas. Rapat elektron berapa yang tepat memutus hubungan radio 10 GHz, dalam $10^{18}$ per m³?`, r`A spacecraft entering the atmosphere is wrapped in hot plasma. What electron density just cuts off 10 GHz radio contact, in $10^{18}$ per m³?`], '', (E0 * me * (2 * PI * 1e10) ** 2) / (e * e) / 1e18, [r`Hubungan terputus kalau $\omega_p=\omega$. Selesaikan untuk rapatnya: $n=\frac{\varepsilon_0m_e\omega^2}{e^2}=1.24\cdot10^{18}$ per m³. Di bawah rapat ini radionya masih bisa lewat.`, r`Contact is lost when $\omega_p=\omega$. Solve for the density: $n=\frac{\varepsilon_0m_e\omega^2}{e^2}=1.24\cdot10^{18}$ per m³. Below this density the radio still gets through.`]),
    part([r`Pulsar adalah bintang yang memancarkan pulsa radio secara teratur. Dalam perjalanan ke bumi pulsanya melewati elektron di antara bintang, sebanyak $N=9.26\cdot10^{23}$ per m² di sepanjang jalurnya. Elektron itu memperlambat gelombang sebesar $\frac{40.3N}{cf^2}$ detik dalam satuan SI, jadi frekuensi rendah tiba lebih lambat. Berapa lama pulsa 400 MHz tertinggal dari pulsa 1400 MHz?`, r`A pulsar is a star that sends out radio pulses regularly. On their way to the Earth the pulses pass electrons between the stars, $N=9.26\cdot10^{23}$ per m² along the path. These electrons delay a wave by $\frac{40.3N}{cf^2}$ seconds in SI units, so low frequencies arrive later. How long does the pulse at 400 MHz lag behind the one at 1400 MHz?`], 's', ((40.3 * 9.26e23) / C) * (1 / 1.6e17 - 1 / 1.96e18), [r`$\frac{40.3N}c\left(\frac1{f_1^2}-\frac1{f_2^2}\right)=1.245\cdot10^{17}\cdot(6.25-0.51)\cdot10^{-18}=0.714$ s.

Kelambatan ini memberi $N$, dan dengan perkiraan rapat elektron di antara bintang astronom memperoleh jarak pulsarnya.`, r`$\frac{40.3N}c\left(\frac1{f_1^2}-\frac1{f_2^2}\right)=1.245\cdot10^{17}\cdot(6.25-0.51)\cdot10^{-18}=0.714$ s.

This lag gives $N$, and with an estimate of the electron density between the stars astronomers obtain the distance of the pulsar.`])),

  exam('eg-x-fresnel', 'eg-fresnel', 40, ['Silau dan lapisan silikon', 'Glare and coated silicon'],
    [r`Cahaya yang jatuh ke batas dua bahan sebagian dipantulkan. Arah biasnya mengikuti hukum Snell, $n_1\sin\theta_1=n_2\sin\theta_2$, dengan sudut diukur dari normal. Bagian yang dipantulkan bergantung pada arah medan listriknya. **Polarisasi s** punya $\vec E$ tegak lurus bidang datang, dan **polarisasi p** punya $\vec E$ di dalam bidang datang. Koefisien pantul medannya, menurut **Fresnel**,

$$r_s=\frac{n_1\cos\theta_1-n_2\cos\theta_2}{n_1\cos\theta_1+n_2\cos\theta_2},\qquad r_p=\frac{n_2\cos\theta_1-n_1\cos\theta_2}{n_2\cos\theta_1+n_1\cos\theta_2}$$

Bagian daya yang dipantulkan adalah kuadratnya. Di permukaan air yang datar cahaya s punya medan listrik mendatar.

Di tiga bagian pertama cahaya matahari yang tidak terpolarisasi, jadi setengah s dan setengah p, jatuh ke danau ($n=1.33$) dengan sudut $75°$. Di bagian lainnya silikon punya $n=3.48$ dan kaca $n=1.44$.`, r`Light falling on the boundary of two materials is partly reflected. Its refracted direction follows Snell's law, $n_1\sin\theta_1=n_2\sin\theta_2$, with angles measured from the normal. The share reflected depends on the direction of the electric field. In **s polarisation** $\vec E$ is perpendicular to the plane of incidence, and in **p polarisation** $\vec E$ lies in that plane. The reflection coefficients of the field, by **Fresnel**, are

$$r_s=\frac{n_1\cos\theta_1-n_2\cos\theta_2}{n_1\cos\theta_1+n_2\cos\theta_2},\qquad r_p=\frac{n_2\cos\theta_1-n_1\cos\theta_2}{n_2\cos\theta_1+n_1\cos\theta_2}$$

The share of power reflected is their square. On a flat water surface s light has a horizontal electric field.

In the first three parts unpolarised sunlight, so half s and half p, falls on a lake ($n=1.33$) at $75°$. In the other parts silicon has $n=3.48$ and glass $n=1.44$.`], {},
    [r`Kacamata polarisasi menahan $\vec E$ yang mendatar, yaitu seluruh cahaya s. Lapisan setebal seperempat panjang gelombang berindeks $n$ membuat bahan di bawahnya, berindeks $n_s$, tampak seperti bahan dengan indeks $\frac{n^2}{n_s}$.`, r`Polarised sunglasses block horizontal $\vec E$, which is all of the s light. A coating a quarter of a wavelength thick, of index $n$, makes the material below it, of index $n_s$, look like a material of index $\frac{n^2}{n_s}$.`],
    part([r`Berapa persen daya cahaya s yang dipantulkan danau?`, r`What percentage of the power of the s light does the lake reflect?`], '%', 100 * sea1, [r`Hukum Snell memberi $\sin\theta_2=\frac{\sin75°}{1.33}=0.726$ dan $\cos\theta_2=0.687$. Jadi $r_s=\frac{0.259-1.33\cdot0.687}{0.259+1.33\cdot0.687}=\frac{0.259-0.914}{0.259+0.914}=-0.559$. Kuadratnya 31.2%.`, r`Snell's law gives $\sin\theta_2=\frac{\sin75°}{1.33}=0.726$ and $\cos\theta_2=0.687$. So $r_s=\frac{0.259-1.33\cdot0.687}{0.259+1.33\cdot0.687}=\frac{0.259-0.914}{0.259+0.914}=-0.559$. Its square is 31.2%.`]),
    part([r`Berapa persen daya cahaya p yang dipantulkan?`, r`What percentage of the power of the p light is reflected?`], '%', 100 * sea2, [r`$r_p=\frac{1.33\cdot0.259-0.687}{1.33\cdot0.259+0.687}=\frac{0.344-0.687}{0.344+0.687}=-0.333$, dan kuadratnya 11.1%. Cahaya p dipantulkan jauh lebih sedikit.`, r`$r_p=\frac{1.33\cdot0.259-0.687}{1.33\cdot0.259+0.687}=\frac{0.344-0.687}{0.344+0.687}=-0.333$, and its square is 11.1%. Far less of the p light is reflected.`]),
    part([r`Berapa persen silau dari danau itu yang dihilangkan kacamata polarisasi?`, r`What percentage of the glare from that lake do polarised sunglasses remove?`], '%', (100 * sea1) / (sea1 + sea2), [r`Cahaya yang datang berisi s dan p sama banyak, jadi bagian s di dalam pantulannya $\frac{31.2}{31.2+11.1}=73.8\%$, dan inilah yang ditahan.

Tepat 100% hanya terjadi di sudut Brewster, $\arctan1.33=53°$, sebab di sana cahaya p sama sekali tidak dipantulkan.`, r`The incoming light holds equal amounts of s and p, so the share of s in the reflection is $\frac{31.2}{31.2+11.1}=73.8\%$, and this is what is blocked.

Exactly 100% happens only at Brewster's angle, $\arctan1.33=53°$, because there no p light is reflected at all.`]),
    part([r`Cahaya di dalam silikon jatuh ke batasnya dengan kaca. Mulai sudut berapa, yaitu **sudut kritisnya**, cahaya itu dipantulkan seluruhnya?`, r`Light inside silicon falls on its boundary with glass. From what angle on, the **critical angle**, is it reflected completely?`], '°', asin(1.44 / 3.48) / D, [r`Di sudut kritis cahaya yang dibiaskan tepat sejajar batas, $\theta_2=90°$. Hukum Snell memberi $\sin\theta_c=\frac{1.44}{3.48}$, jadi $\theta_c=24.4°$.`, r`At the critical angle the refracted light runs exactly along the boundary, $\theta_2=90°$. Snell's law gives $\sin\theta_c=\frac{1.44}{3.48}$, so $\theta_c=24.4°$.`]),
    part([r`Cahaya dengan panjang gelombang 1550 nm di ruang hampa jatuh ke batas silikon dan kaca itu dengan sudut $60°$, jadi dipantulkan total. Medannya tetap masuk sedikit ke kaca dan melemah secara eksponensial. Di kedalaman berapa medan itu tinggal $\frac1e$ (dalam nm)?`, r`Light with a vacuum wavelength of 1550 nm falls on that silicon-glass boundary at $60°$, so it is totally reflected. Its field still enters the glass a little and decays exponentially. At what depth has it fallen to $\frac1e$ (in nm)?`], '', 1550 / (2 * PI * sqrt(3.48 ** 2 * 0.75 - 1.44 ** 2)), [r`Komponen vektor gelombang yang sejajar batas, $\frac{2\pi}{\lambda_0}n_1\sin\theta$, sama di kedua sisi dan lebih besar daripada $\frac{2\pi}{\lambda_0}n_2$. Komponen tegak lurusnya di kaca karena itu khayal, dan medannya meluruh dengan kedalaman

$$\frac{\lambda_0}{2\pi\sqrt{n_1^2\sin^2\theta-n_2^2}}=93.2\text{ nm}$$`, r`The component of the wave vector along the boundary, $\frac{2\pi}{\lambda_0}n_1\sin\theta$, is the same on both sides and larger than $\frac{2\pi}{\lambda_0}n_2$. Its perpendicular component in the glass is therefore imaginary, and the field decays with the depth

$$\frac{\lambda_0}{2\pi\sqrt{n_1^2\sin^2\theta-n_2^2}}=93.2\text{ nm}$$`]),
    part([r`Sel surya dari silikon di udara dilapisi silikon nitrida berindeks 1.9 setebal seperempat panjang gelombang. Berapa persen cahaya yang datang tegak lurus masih dipantulkan di panjang gelombang itu?`, r`A silicon solar cell in air is coated with silicon nitride of index 1.9, a quarter of a wavelength thick. What percentage of light arriving head on is still reflected at that wavelength?`], '%', 100 * ((3.61 - 3.48) / (3.61 + 3.48)) ** 2, [r`Dengan lapisan itu silikon tampak berindeks $\frac{1.9^2}{3.48}$. Pantulan tegak lurusnya dari udara

$$\left(\frac{1-1.9^2/3.48}{1+1.9^2/3.48}\right)^2=\left(\frac{3.61-3.48}{3.61+3.48}\right)^2=0.0336\%$$

Tanpa lapisan silikon memantulkan 30.6%. Pantulannya tepat nol kalau indeks lapisannya $\sqrt{3.48}=1.87$.`, r`With that coating the silicon looks as if it had the index $\frac{1.9^2}{3.48}$. The head-on reflection from air is

$$\left(\frac{1-1.9^2/3.48}{1+1.9^2/3.48}\right)^2=\left(\frac{3.61-3.48}{3.61+3.48}\right)^2=0.0336\%$$

Uncoated silicon reflects 30.6%. The reflection would be exactly zero for a coating of index $\sqrt{3.48}=1.87$.`])),
];


const gl = [(-45 * 105 + 45 * 45) / (105 ** 2 + 45 ** 2), (-45 * 105 - 45 * 45) / (105 ** 2 + 45 ** 2)]; // (30 − j45 − 75)/(30 − j45 + 75)
const size = hypot(...gl); const swr = (1 + size) / (1 - size);
const [wa, wb] = [10.668e-3, 4.318e-3]; const wc = C / (2 * wa); const wq = sqrt(1 - (wc / 20e9) ** 2);
const box = (m, n, p) => (C / 2) * hypot(m / 0.04, n / 0.02, p / 0.05);
const counted = (() => { let s = 0; for (let m = 0; m < 9; m++) for (let n = 0; n < 9; n++) for (let p = 0; p < 9; p++) { const z = [m, n, p].filter((v) => !v).length; if (z < 2 && box(m, n, p) < 12e9) s += z ? 1 : 2; } return s; })();
const cube = C / (Math.SQRT2 * 0.05);
const LINES = [
  exam('eg-x-tl-waktu', 'eg-tl-waktu', 40, ['Jalur yang berdering', 'A trace that rings'],
    [r`Driver 1.8 V dengan $R_s=15$ Ω menyalakan saluran 60 Ω yang butuh $T=0.8$ ns sekali jalan. Ujungnya 240 Ω.`, r`A 1.8 V driver with $R_s=15$ Ω switches a 60 Ω line with a one-way delay $T=0.8$ ns. Its end is 240 Ω.`], {},
    [r`Gambar diagram pantulannya sampai $3T$.`, r`Draw the lattice diagram up to $3T$.`],
    part([r`Tegangan gelombang pertama?`, r`The voltage of the first wave?`], 'V', 1.44, [r`$1.8\cdot\frac{60}{75}=1.44$.`, r`$1.8\cdot\frac{60}{75}=1.44$.`]),
    part([r`Tegangan beban di $t=1.5T$?`, r`The load voltage at $t=1.5T$?`], 'V', 2.304, [r`$\Gamma_L=0.6$: $1.44\cdot1.6=2.30$. Lebih besar dari sumbernya.`, r`$\Gamma_L=0.6$: $1.44\cdot1.6=2.30$. More than the source.`]),
    part([r`Dan di $t=3.5T$?`, r`And at $t=3.5T$?`], 'V', 2.304 * 0.64, [r`$\Gamma_s=-0.6$: $2.304(1-0.36)=1.47$.`, r`$\Gamma_s=-0.6$: $2.304(1-0.36)=1.47$.`]),
    part([r`Berapa daya yang akhirnya diberikan driver terus-menerus, total (mW)?`, r`How much power does the driver finally deliver for good, in total (mW)?`], '', (1.8 ** 2 / 255) * 1000, [r`Tinggal pembagi tegangan: $\frac{1.8^2}{255}=12.7$.`, r`Only the divider is left: $\frac{1.8^2}{255}=12.7$.`]),
    part([r`Ujungnya diganti gerbang CMOS 5 pF (tanpa resistor), dan drivernya diberi seri 45 Ω. Berapa lama setelah gelombang tiba tegangan gerbang mencapai 0.9 V (ns)?`, r`The end is replaced by a 5 pF CMOS gate (no resistor), and the driver gets 45 Ω in series. How long after the wave arrives does the gate reach 0.9 V (ns)?`], '', 0.3 * log(2), [r`Gerbang melihat sumber 1.8 V lewat $Z_0$: $\tau=Z_0C=0.3$ ns, $t=\tau\ln2=0.208$.`, r`The gate sees a 1.8 V source through $Z_0$: $\tau=Z_0C=0.3$ ns, $t=\tau\ln2=0.208$.`]),
    part([r`TDR melihat pantulan terbalik 37 ns setelah pulsanya dikirim ke kabel dengan $\varepsilon_r=2.3$. Sejauh apa hubung singkatnya (m)?`, r`A TDR sees an inverted echo 37 ns after sending its pulse into a cable with $\varepsilon_r=2.3$. How far away is the short (m)?`], '', (C / sqrt(2.3)) * 18.5e-9, [r`$\frac12\cdot\frac c{\sqrt{2.3}}\cdot37$ ns $=3.66$.`, r`$\frac12\cdot\frac c{\sqrt{2.3}}\cdot37$ ns $=3.66$.`])),

  exam('eg-x-tl-frekuensi', 'eg-tl-frekuensi', 40, ['Mencocokkan antena', 'Matching an antenna'],
    [r`Antena $30-j45$ Ω dihubungkan ke saluran 75 Ω.`, r`An antenna of $30-j45$ Ω is connected to a 75 Ω line.`], {},
    [r`$V$ terkecil saat $\Gamma e^{-2j\beta d}$ negatif. Di sana impedansinya nyata.`, r`$V$ is smallest where $\Gamma e^{-2j\beta d}$ is negative. There the impedance is real.`],
    part([r`$|\Gamma|$?`, r`$|\Gamma|$?`], '', size, [r`$\left|\frac{-45-j45}{105-j45}\right|=0.557$.`, r`$\left|\frac{-45-j45}{105-j45}\right|=0.557$.`]),
    part([r`VSWR?`, r`VSWR?`], '', swr, [r`$\frac{1.557}{0.443}=3.52$.`, r`$\frac{1.557}{0.443}=3.52$.`]),
    part([r`Berapa persen daya sampai ke antena?`, r`What percentage of the power reaches the antenna?`], '%', 100 * (1 - size * size), [r`$1-|\Gamma|^2=69.0\%$.`, r`$1-|\Gamma|^2=69.0\%$.`]),
    part([r`Jarak tegangan minimum pertama dari antena, dalam $\lambda$?`, r`The distance of the first voltage minimum from the antenna, in $\lambda$?`], '', (PI + atan2(gl[1], gl[0])) / (4 * PI), [r`$\angle\Gamma=-111.8°$, dan $-111.8°-2\beta d=-180°$: $d=\frac{68.2}{720}=0.0947$.`, r`$\angle\Gamma=-111.8°$, and $-111.8°-2\beta d=-180°$: $d=\frac{68.2}{720}=0.0947$.`]),
    part([r`Impedansi di titik itu?`, r`The impedance at that point?`], 'Ω', 75 / swr, [r`$\frac{Z_0}{\text{VSWR}}=21.3$.`, r`$\frac{Z_0}{\text{VSWR}}=21.3$.`]),
    part([r`Impedansi potongan $\frac\lambda4$ yang dipasang di sana supaya cocok?`, r`The impedance of a $\frac\lambda4$ section inserted there for a match?`], 'Ω', 75 / sqrt(swr), [r`$\sqrt{75\cdot21.3}=40.0$.`, r`$\sqrt{75\cdot21.3}=40.0$.`])),

  exam('eg-x-resonator', 'eg-resonator', 45, ['Tiga resonator', 'Three resonators'],
    [r`Resonator kedua: 6 GHz, memantulkan 16% daya saat resonansi, lebar setengah daya energinya 3 MHz, dan koplingnya berlebih ($\beta>1$).`, r`The second resonator: 6 GHz, reflecting 16% of the power at resonance, half-power width of its energy 3 MHz, over-coupled ($\beta>1$).`], {},
    [r`$\frac1{Q_L}=\frac1{Q_0}+\frac1{Q_e}$, dan energi tersimpan $\frac{4\beta}{(1+\beta)^2}\cdot\frac{PQ_0}{\omega_0}$.`, r`$\frac1{Q_L}=\frac1{Q_0}+\frac1{Q_e}$, and the stored energy is $\frac{4\beta}{(1+\beta)^2}\cdot\frac{PQ_0}{\omega_0}$.`],
    part([r`Potongan $\frac\lambda2$ kabel dengan $\varepsilon_r=2.1$ dan rugi 0.5 dB/m di 3 GHz. Q-nya?`, r`A $\frac\lambda2$ piece of cable with $\varepsilon_r=2.1$ and 0.5 dB/m of loss at 3 GHz. Its Q?`], '', ((2 * PI * 3e9 * sqrt(2.1)) / C) / (2 * ((0.5 * log(10)) / 20)), [r`$Q=\frac\beta{2\alpha}=\frac{91.1}{2\cdot0.0576}=791$.`, r`$Q=\frac\beta{2\alpha}=\frac{91.1}{2\cdot0.0576}=791$.`]),
    part([r`$Q_0$ resonator kedua?`, r`$Q_0$ of the second resonator?`], '', (2000 * 10) / 3, [r`$Q_L=2000$, $\beta=\frac{1+0.4}{1-0.4}=2.33$: $Q_0=Q_L(1+\beta)=6.67\cdot10^3$.`, r`$Q_L=2000$, $\beta=\frac{1+0.4}{1-0.4}=2.33$: $Q_0=Q_L(1+\beta)=6.67\cdot10^3$.`]),
    part([r`$Q_e$-nya?`, r`Its $Q_e$?`], '', 20000 / 7, [r`$\frac{Q_0}\beta=2.86\cdot10^3$.`, r`$\frac{Q_0}\beta=2.86\cdot10^3$.`]),
    part([r`Energi yang tersimpan kalau gelombang datangnya 2 W (µJ)?`, r`The energy stored for an incoming 2 W (µJ)?`], '', ((0.84 * 2 * (20000 / 3)) / (2 * PI * 6e9)) * 1e6, [r`84% masuk dan jadi panas: $W=\frac{1.68Q_0}{\omega_0}=0.297$.`, r`84% enters and becomes heat: $W=\frac{1.68Q_0}{\omega_0}=0.297$.`]),
    part([r`Sumbernya mati. Berapa lama sampai energinya tinggal 1% (µs)?`, r`The source stops. How long until 1% of the energy is left (µs)?`], '', ((2000 * log(100)) / (2 * PI * 6e9)) * 1e6, [r`Dengan $Q_L$, karena ia juga bocor ke saluran: $\frac{Q_L\ln100}{\omega_0}=0.244$.`, r`With $Q_L$, since it also leaks into the line: $\frac{Q_L\ln100}{\omega_0}=0.244$.`]),
    part([r`Dua cermin $R=0.98$ berjarak 5 cm di udara. Lebar garis resonansinya (MHz)?`, r`Two mirrors of $R=0.98$ stand 5 cm apart in air. The width of its resonances (MHz)?`], '', ((C / 0.1) * 0.02) / (PI * sqrt(0.98)) / 1e6, [r`Jarak resonansi $\frac c{2L}=3.00$ GHz, finesse $\frac{\pi\sqrt R}{1-R}=155$: 19.3.`, r`Resonance spacing $\frac c{2L}=3.00$ GHz, finesse $\frac{\pi\sqrt R}{1-R}=155$: 19.3.`])),

  exam('eg-x-pandu', 'eg-pandu', 40, ['Pandu gelombang satelit', 'A satellite waveguide'],
    [r`Pandu WR-42: $10.668\times4.318$ mm, berisi udara, dipakai di 20 GHz.`, r`Waveguide WR-42: $10.668\times4.318$ mm, filled with air, used at 20 GHz.`], {},
    [r`Di bawah cutoff, $\alpha=\sqrt{\left(\frac\pi a\right)^2-\left(\frac\omega c\right)^2}$.`, r`Below cutoff, $\alpha=\sqrt{\left(\frac\pi a\right)^2-\left(\frac\omega c\right)^2}$.`],
    part([r`Frekuensi cutoff mode terendahnya (GHz)?`, r`The cutoff frequency of its lowest mode (GHz)?`], '', wc / 1e9, [r`$\frac c{2a}=14.1$.`, r`$\frac c{2a}=14.1$.`]),
    part([r`Di atas frekuensi berapa mode kedua mulai ikut (GHz)?`, r`Above which frequency does a second mode join (GHz)?`], '', (2 * wc) / 1e9, [r`TE₂₀ di $\frac ca=28.1$, sebelum TE₀₁ di $\frac c{2b}=34.7$.`, r`TE₂₀ at $\frac ca=28.1$, before TE₀₁ at $\frac c{2b}=34.7$.`]),
    part([r`Panjang gelombang di pandu pada 20 GHz (mm)?`, r`The guide wavelength at 20 GHz (mm)?`], '', (C / 20e9 / wq) * 1000, [r`$\frac{15.0}{\sqrt{1-0.4937}}=21.1$.`, r`$\frac{15.0}{\sqrt{1-0.4937}}=21.1$.`]),
    part([r`Waktu pulsa 20 GHz melewati 3 m (ns)?`, r`The time a 20 GHz pulse needs for 3 m (ns)?`], '', (3 / (C * wq)) * 1e9, [r`$v_g=0.712c$: 14.1.`, r`$v_g=0.712c$: 14.1.`]),
    part([r`Pelemahan gangguan 10 GHz setelah 20 mm?`, r`The attenuation of 10 GHz interference after 20 mm?`], 'dB', (20 / log(10)) * 0.02 * sqrt((PI / wa) ** 2 - ((2 * PI * 1e10) / C) ** 2), [r`$\alpha=207$ /m, $8.686\alpha\ell=35.9$. Pandu adalah filter lolos-tinggi gratis.`, r`$\alpha=207$ /m, $8.686\alpha\ell=35.9$. A waveguide is a free high-pass filter.`]),
    part([r`Daya terbesar di 20 GHz sebelum udaranya tembus, 3 MV/m (kW)?`, r`The greatest power at 20 GHz before its air breaks down, 3 MV/m (kW)?`], '', ((9e12 * wa * wb * wq) / (4 * N0)) / 1000, [r`$\frac{E_0^2ab}{4\eta_{TE}}$ dengan $\eta_{TE}=\frac{377}{0.712}=529$ Ω: 196.`, r`$\frac{E_0^2ab}{4\eta_{TE}}$ with $\eta_{TE}=\frac{377}{0.712}=529$ Ω: 196.`])),

  exam('eg-x-rongga', 'eg-rongga', 45, ['Menghitung mode sebuah kotak', 'Counting the modes of a box'],
    [r`Kotak logam $40\times20\times50$ mm. Kubus di dua bagian terakhir: 5 cm, perak ($\sigma=6.1\cdot10^7$ S/m), mode TE₁₀₁.`, r`A metal box of $40\times20\times50$ mm. The cube of the last two parts: 5 cm, silver ($\sigma=6.1\cdot10^7$ S/m), TE₁₀₁ mode.`], {},
    [r`Mode dengan satu indeks nol dihitung sekali, tanpa nol dua kali (TE dan TM), dua nol nggak ada.`, r`A mode with one zero index counts once, without zeros twice (TE and TM), with two zeros it does not exist.`],
    part([r`Frekuensi terendahnya (GHz)?`, r`Its lowest frequency (GHz)?`], '', box(1, 0, 1) / 1e9, [r`$\frac c2\sqrt{25^2+20^2}=4.80$.`, r`$\frac c2\sqrt{25^2+20^2}=4.80$.`]),
    part([r`Yang kedua (GHz)?`, r`The second (GHz)?`], '', box(1, 0, 2) / 1e9, [r`TE₁₀₂: $\frac c2\sqrt{25^2+40^2}=7.07$. TE₀₁₁ dan TE₂₀₁ baru di 8.07.`, r`TE₁₀₂: $\frac c2\sqrt{25^2+40^2}=7.07$. TE₀₁₁ and TE₂₀₁ come only at 8.07.`]),
    part([r`Berapa mode di bawah 12 GHz, dihitung satu-satu?`, r`How many modes lie below 12 GHz, counted one by one?`], '', counted, [r`$\left(\frac m{40}\right)^2+\left(\frac n{20}\right)^2+\left(\frac p{50}\right)^2<\left(\frac{2f}c\right)^2=0.0801^2$ /mm². Daftarkan per $n$: $n=0$ memberi 101, 102, 103, 201, 202, 203, 301. $n=1$ memberi 011, 012, 013, 110, 210, lalu 111, 112, 211 masing-masing dua. Jumlahnya 18.`, r`$\left(\frac m{40}\right)^2+\left(\frac n{20}\right)^2+\left(\frac p{50}\right)^2<\left(\frac{2f}c\right)^2=0.0801^2$ /mm². List them by $n$: $n=0$ gives 101, 102, 103, 201, 202, 203, 301. $n=1$ gives 011, 012, 013, 110, 210, then 111, 112, 211 twice each. The total is 18.`], 0),
    part([r`Menurut rumus $\frac{8\pi Vf^3}{3c^3}$?`, r`According to the formula $\frac{8\pi Vf^3}{3c^3}$?`], '', (8 * PI * 4e-5 * 12e9 ** 3) / (3 * C ** 3), [r`21.5, tiga lebih banyak. Koreksi berikutnya $-\frac{(a+b+d)f}c+\frac12$ membuatnya 17.6. Untuk kotak besar koreksi itu tenggelam.`, r`21.5, three too many. The next correction, $-\frac{(a+b+d)f}c+\frac12$, makes it 17.6. In a large box it is negligible.`]),
    part([r`Q kubus itu?`, r`The Q of the cube?`], '', ((Math.SQRT2 * PI) / 6) * (N0 / sqrt((PI * cube * U0) / 6.1e7)), [r`$f=4.24$ GHz, $R_s=16.6$ mΩ, $0.740\frac{\eta_0}{R_s}=1.68\cdot10^4$.`, r`$f=4.24$ GHz, $R_s=16.6$ mΩ, $0.740\frac{\eta_0}{R_s}=1.68\cdot10^4$.`]),
    part([r`Manik kecil 2 mm³ dengan $\varepsilon_r=10$ dipasang di pusat kubus. Frekuensinya turun berapa (kHz)?`, r`A small bead of 2 mm³ with $\varepsilon_r=10$ is placed at the centre of the cube. By how much does its frequency fall (kHz)?`], '', (cube * 6 * 1.6e-5 * 0.75) / 1000, [r`$\frac{6v}V\cdot\frac{\varepsilon_r-1}{\varepsilon_r+2}=7.2\cdot10^{-5}$ dari 4.24 GHz: 305.`, r`$\frac{6v}V\cdot\frac{\varepsilon_r-1}{\varepsilon_r+2}=7.2\cdot10^{-5}$ of 4.24 GHz: 305.`])),
];

const lam10 = C / 1e7; const Rr = 80 * PI * PI * (3 / lam10) ** 2;
const dish = 20 * log10((PI * 0.6 * 12e9) / C) + 10 * log10(0.65);
const NA = sqrt(1.46 ** 2 - 1.455 ** 2);
const AIR = [
  exam('eg-x-dipol', 'eg-dipol', 45, ['Antena, elektron, dan langit', 'An antenna, an electron and the sky'],
    [r`Dipol Hertz di tiga bagian pertama: 3 m, 10 MHz, arus 1.5 A (puncak). $\eta_0=376.7$ Ω, $e=1.602\cdot10^{-19}$ C, $m_e=9.109\cdot10^{-31}$ kg.`, r`The Hertzian dipole of the first three parts: 3 m, 10 MHz, a current of 1.5 A (peak). $\eta_0=376.7$ Ω, $e=1.602\cdot10^{-19}$ C, $m_e=9.109\cdot10^{-31}$ kg.`], {},
    [r`Energi elektron yang berputar turun sebanding dengan energinya sendiri, jadi hasilnya eksponensial.`, r`A circling electron loses energy in proportion to its own energy, so the result is exponential.`],
    part([r`Resistansi radiasinya?`, r`Its radiation resistance?`], 'Ω', Rr, [r`$80\pi^2\left(\frac3{29.98}\right)^2=7.91$.`, r`$80\pi^2\left(\frac3{29.98}\right)^2=7.91$.`]),
    part([r`Daya yang dipancarkannya?`, r`The power it radiates?`], 'W', (Rr * 2.25) / 2, [r`$\frac12R_rI^2=8.89$.`, r`$\frac12R_rI^2=8.89$.`]),
    part([r`Amplitudo medannya 5 km jauhnya, tegak lurus kawatnya (mV/m)?`, r`The amplitude of its field 5 km away, at right angles to the wire (mV/m)?`], '', ((N0 * ((2 * PI) / lam10) * 1.5 * 3) / (4 * PI * 5000)) * 1000, [r`$\frac{\eta_0kI\ell}{4\pi r}=5.65$.`, r`$\frac{\eta_0kI\ell}{4\pi r}=5.65$.`]),
    part([r`Penguatan dipol setengah gelombang ke samping (kali, bukan dB)? Pakai $\int_0^\pi\frac{\cos^2(\frac\pi2\cos\theta)}{\sin\theta}d\theta=1.219$.`, r`The gain of a half-wave dipole sideways (a factor, not dB)? Use $\int_0^\pi\frac{\cos^2(\frac\pi2\cos\theta)}{\sin\theta}d\theta=1.219$.`], '', 2 / 1.2188, [r`Rata-rata polanya ke segala arah $\frac{1.219}2$, puncaknya 1: 1.64 (2.15 dB).`, r`Its pattern averages $\frac{1.219}2$ over all directions with a peak of 1: 1.64 (2.15 dB).`]),
    part([r`Elektron lambat berputar di medan 3 T. Dalam waktu berapa radiasinya membuat energinya tinggal $\frac1e$?`, r`A slow electron circles in a 3 T field. In what time does radiation reduce its energy to $\frac1e$?`], 's', (3 * PI * E0 * me ** 3 * C ** 3) / (e ** 4 * 9), [r`$P=\frac{e^2a^2}{6\pi\varepsilon_0c^3}$ dengan $a=\frac{eBv}m$ dan $E=\frac12mv^2$: $\tau=\frac{3\pi\varepsilon_0m^3c^3}{e^4B^2}=0.287$. Begitulah perangkap antimateri mendinginkan positron.`, r`$P=\frac{e^2a^2}{6\pi\varepsilon_0c^3}$ with $a=\frac{eBv}m$ and $E=\frac12mv^2$: $\tau=\frac{3\pi\varepsilon_0m^3c^3}{e^4B^2}=0.287$. That is how antimatter traps cool positrons.`]),
    part([r`Udara menyebarkan 400 nm berapa kali lebih kuat dari 700 nm?`, r`How many times more strongly does air scatter 400 nm than 700 nm?`], '', (7 / 4) ** 4, [r`$\left(\frac74\right)^4=9.38$. Matahari terbenam merah karena yang biru sudah tersebar di jalan.`, r`$\left(\frac74\right)^4=9.38$. Sunsets are red because the blue was scattered on the way.`])),

  exam('eg-x-antena', 'eg-antena', 45, ['TV satelit dan radar', 'Satellite TV and radar'],
    [r`Satelit memancarkan 60 W di 12 GHz lewat antena 33 dBi. Piringan rumahmu 37500 km jauhnya: 60 cm, efisiensi 65%. Susunan di bagian (c) dan (d): 16 antena berjarak $\frac\lambda2$, diarahkan ke $45°$.`, r`A satellite sends 60 W at 12 GHz through a 33 dBi antenna. The dish on your house is 37500 km away: 60 cm, 65% efficient. The array of parts (c) and (d): 16 antennas $\frac\lambda2$ apart, aimed at $45°$.`], {},
    [r`Nol pertama susunan $N$ antena ada di $\psi=\pm\frac{2\pi}N$.`, r`The first zero of an array of $N$ antennas lies at $\psi=\pm\frac{2\pi}N$.`],
    part([r`Penguatan piringanmu?`, r`The gain of your dish?`], 'dB', dish, [r`$0.65\left(\frac{\pi D}\lambda\right)^2=3.7\cdot10^3$: 35.7.`, r`$0.65\left(\frac{\pi D}\lambda\right)^2=3.7\cdot10^3$: 35.7.`]),
    part([r`Daya yang diterimanya (dBm)?`, r`The power it receives (dBm)?`], '', 10 * log10(60000) + 33 + dish - 20 * log10((4 * PI * 3.75e7 * 12e9) / C), [r`$47.8+33+35.7-205.5=-89.0$. Sekitar 1.2 pW, dan itu cukup untuk ratusan saluran TV.`, r`$47.8+33+35.7-205.5=-89.0$. About 1.2 pW, and that is enough for hundreds of TV channels.`]),
    part([r`Besar beda fase antar antena bertetangga di susunan itu?`, r`The size of the phase step between neighbours in that array?`], '°', 180 * sin(45 * D), [r`$kd\sin45°=127°$.`, r`$kd\sin45°=127°$.`]),
    part([r`Jarak sudut dari puncak berkasnya ke nol pertama di sisi luarnya?`, r`The angle from the peak of its beam to the first zero on the outer side?`], '°', asin(sin(45 * D) + 1 / 8) / D - 45, [r`$\sin\theta=\sin45°+\frac{\lambda}{Nd}=0.832$: $56.3°$, jadi $11.3°$.`, r`$\sin\theta=\sin45°+\frac{\lambda}{Nd}=0.832$: $56.3°$, so $11.3°$.`]),
    part([r`Susunan harus bisa diarahkan sampai $\pm60°$ tanpa berkas kembar. Jarak antena terbesar, dalam $\lambda$?`, r`An array must steer to $\pm60°$ without a twin beam. The greatest spacing, in $\lambda$?`], '', 1 / (1 + sin(60 * D)), [r`$\frac1{1+\sin60°}=0.536$.`, r`$\frac1{1+\sin60°}=0.536$.`]),
    part([r`Radar 100 kW, 35 dB, $\lambda=3$ cm bisa mendeteksi 0.1 pW. Jangkauannya untuk sasaran 2 m² (km)?`, r`A radar with 100 kW, 35 dB, $\lambda=3$ cm can detect 0.1 pW. Its range for a 2 m² target (km)?`], '', ((1e5 * 1e7 * 9e-4 * 2) / ((4 * PI) ** 3 * 1e-13)) ** 0.25 / 1000, [r`$r=\left(\frac{PG^2\lambda^2\sigma}{(4\pi)^3P_{min}}\right)^{1/4}=54.9$.`, r`$r=\left(\frac{PG^2\lambda^2\sigma}{(4\pi)^3P_{min}}\right)^{1/4}=54.9$.`])),

  exam('eg-x-difraksi', 'eg-difraksi', 40, ['Teleskop, piringan, dan laser ke bulan', 'A telescope, a dish and a laser to the Moon'],
    [r`Piringan di bagian (b) sampai (d): 34 m di 32 GHz, diterangi merata.`, r`The dish of parts (b) to (d): 34 m at 32 GHz, uniformly lit.`], {},
    [r`Efisiensi celah: $\frac{(\int E\,dx)^2}{D\int E^2dx}$.`, r`The efficiency of a slit: $\frac{(\int E\,dx)^2}{D\int E^2dx}$.`],
    part([r`Teleskop James Webb: 6.5 m, 2 µm. Jari-jari nol pertama bintangnya (detik busur)?`, r`The James Webb telescope: 6.5 m, 2 µm. The radius of the first zero around a star (arcseconds)?`], '', ((1.21967 * 2e-6) / 6.5 / D) * 3600, [r`$\frac{1.22\lambda}D=3.75\cdot10^{-7}$ rad $=0.0774$.`, r`$\frac{1.22\lambda}D=3.75\cdot10^{-7}$ rad $=0.0774$.`]),
    part([r`Penguatan terbesar piringan itu?`, r`The greatest gain of that dish?`], 'dB', 20 * log10((PI * 34 * 32e9) / C), [r`$\left(\frac{\pi D}\lambda\right)^2=1.3\cdot10^8$: 81.1.`, r`$\left(\frac{\pi D}\lambda\right)^2=1.3\cdot10^8$: 81.1.`]),
    part([r`Berapa dB hilang karena permukaannya meleset 0.3 mm (rms)?`, r`How many dB are lost because its surface is off by 0.3 mm (rms)?`], 'dB', (10 / log(10)) * ((4 * PI * 0.3e-3 * 32e9) / C) ** 2, [r`$4.34\left(\frac{4\pi\epsilon}\lambda\right)^2=0.703$.`, r`$4.34\left(\frac{4\pi\epsilon}\lambda\right)^2=0.703$.`]),
    part([r`Mulai jarak berapa penguatannya bisa diukur dengan benar, $\frac{2D^2}\lambda$ (km)?`, r`From which distance can its gain be measured properly, $\frac{2D^2}\lambda$ (km)?`], '', (2 * 34 * 34 * 32e9) / C / 1000, [r`247. Karena itu piringan besar diuji dengan bintang radio.`, r`247. That is why large dishes are tested on radio stars.`]),
    part([r`Medan di celah turun lurus dari tengah ke nol di tepinya. Berapa persen efisiensinya?`, r`The field in a slit falls linearly from its middle to zero at its edges. Its efficiency, in percent?`], '%', 75, [r`$\frac{(D/2)^2}{D\cdot D/3}=75\%$. Polanya $\mathrm{sinc}^2$, lobus sampingnya $-26.5$ dB.`, r`$\frac{(D/2)^2}{D\cdot D/3}=75\%$. Its pattern is $\mathrm{sinc}^2$, with sidelobes at $-26.5$ dB.`]),
    part([r`Laser 532 nm dikirim lewat teleskop sebagai berkas Gauss $w_0=1$ m. Jari-jari berkasnya di bulan, 384000 km (m)?`, r`A 532 nm laser leaves a telescope as a Gaussian beam with $w_0=1$ m. The radius of the beam on the Moon, 384000 km away (m)?`], '', hypot(1, (532e-9 * 3.84e8) / PI), [r`$\frac{\lambda z}{\pi w_0}=65.0$. Udara mengacaukannya jadi kilometer, tapi cerminnya tetap menjawab: jarak bulan diketahui sampai milimeter.`, r`$\frac{\lambda z}{\pi w_0}=65.0$. Air blurs it to kilometres, yet the mirrors there still answer: the distance of the Moon is known to millimetres.`])),

  exam('eg-x-serat', 'eg-serat', 45, ['Serat, chip foton, dan laser', 'A fibre, a photonic chip and a laser'],
    [r`Serat: $n_1=1.460$, $n_2=1.455$, jari-jari inti 3.5 µm. Laser: $L=500$ µm, $R_1=0.32$, $R_2=0.9$, $\alpha=12$ /cm, $\lambda=1310$ nm, indeks 3.7 untuk jarak mode.`, r`The fibre: $n_1=1.460$, $n_2=1.455$, core radius 3.5 µm. The laser: $L=500$ µm, $R_1=0.32$, $R_2=0.9$, $\alpha=12$ /cm, $\lambda=1310$ nm, index 3.7 for the mode spacing.`], {},
    [r`Serat bundar satu mode kalau $V<2.405$. Lembaran punya $1+\left\lfloor\frac{2V}\pi\right\rfloor$ mode TE, dengan $V=\frac{\pi d}{\lambda_0}\sqrt{n_1^2-n_2^2}$.`, r`A round fibre is single-mode if $V<2.405$. A slab has $1+\left\lfloor\frac{2V}\pi\right\rfloor$ TE modes, with $V=\frac{\pi d}{\lambda_0}\sqrt{n_1^2-n_2^2}$.`],
    part([r`Sudut terbesar (dari sumbu, di udara) yang masih ditangkap serat itu menurut optika sinar?`, r`The greatest angle (from the axis, in air) which that fibre still catches according to ray optics?`], '°', asin(NA) / D, [r`$\sin\theta=\sqrt{n_1^2-n_2^2}=0.121$: $6.93°$.`, r`$\sin\theta=\sqrt{n_1^2-n_2^2}=0.121$: $6.93°$.`]),
    part([r`Panjang gelombang terpendek yang masih satu mode (µm)?`, r`The shortest wavelength that is still single-mode (µm)?`], '', (2 * PI * 3.5 * NA) / 2.405, [r`$\frac{2\pi a\cdot0.1207}{2.405}=1.10$.`, r`$\frac{2\pi a\cdot0.1207}{2.405}=1.10$.`]),
    part([r`Lembaran silikon nitrida ($n=2.0$) setebal 800 nm di dalam kaca (1.44), 1550 nm. Jumlah mode TE?`, r`A silicon nitride slab ($n=2.0$), 800 nm thick inside glass (1.44), 1550 nm. The number of TE modes?`], '', 1 + floor(((2 * 800) / 1550) * sqrt(4 - 1.44 ** 2)), [r`$V=2.25$, $\frac{2V}\pi=1.43$: 2.`, r`$V=2.25$, $\frac{2V}\pi=1.43$: 2.`], 0),
    part([r`Penguatan ambang laser itu (/cm)?`, r`The threshold gain of that laser (/cm)?`], '', 12 + 10 * log(1 / 0.288), [r`$\alpha+\frac1{2L}\ln\frac1{R_1R_2}=12+12.4=24.4$.`, r`$\alpha+\frac1{2L}\ln\frac1{R_1R_2}=12+12.4=24.4$.`]),
    part([r`Dayanya per ampere di atas ambang, dari kedua ujung (W/A)?`, r`Its power per ampere above threshold, both ends together (W/A)?`], '', ((h * C) / (1.31e-6 * e)) * ((10 * log(1 / 0.288)) / (12 + 10 * log(1 / 0.288))), [r`Foton 0.947 eV kali bagian yang keluar $\frac{12.4}{24.4}$: 0.482.`, r`A photon of 0.947 eV times the share that gets out, $\frac{12.4}{24.4}$: 0.482.`]),
    part([r`Jarak antar mode laser itu (nm)?`, r`The mode spacing of that laser (nm)?`], '', 1310 ** 2 / (2 * 3.7 * 500e3), [r`$\frac{\lambda^2}{2nL}=0.464$.`, r`$\frac{\lambda^2}{2nL}=0.464$.`])),
];

const w200 = 2 * PI * 2e8; const tank = 1 / (w200 ** 2 * 0.5e-12); const on = w200 * 4e4 * 0.5e-12;
const seen = [4e4 / (1 + on * on), w200 * tank - (4e4 * on) / (1 + on * on)]; // impedance of the matched read-out circuit
const eddy = 0.5 * U0 * 3.5e7 * 1e-4 * 0.03 * 5e-3; // resistance per ω²
const cell = sqrt(1e-4 * 1e-9); const step = 2 * asin((2 * PI * 5e5 * cell) / 2);
const near = root((x) => sin(x) / x - 0.99, 1, 0.01); // half the phase step where the velocity has fallen by 1%

const OLYMPIAD = [
  exam('eg-o-elektron', 'eg-tl-frekuensi', 70, ['Melihat satu elektron dengan pantulan', 'Seeing one electron by reflection'],
    [r`Soal ini membahas cara mengamati satu elektron dengan mengirim gelombang radio ke sebuah alat kecil dan memeriksa pantulannya.

**Kabelnya.** Gelombang dikirim lewat kabel koaksial: inti tembaga berjari-jari $a$, dikelilingi pelindung yang dibumikan dengan jari-jari dalam $b$. Di antara keduanya ada isolator dengan permitivitas relatif $\varepsilon_r$. Kerugian di kabel diabaikan. Perbandingan tegangan dan arus dari gelombang yang berjalan ke satu arah disebut **impedansi karakteristik** $Z_0$. Di sini $Z_0=50$ Ω. Kalau kabel berakhir di impedansi $Z$, sebagian gelombang dipantulkan. Perbandingan tegangan pantulan dan tegangan datang adalah **koefisien pantul** $\Gamma=\frac{Z-Z_0}{Z+Z_0}$.

**Alatnya.** Sebuah **transistor elektron-tunggal** berisi titik logam yang sangat kecil. Kapasitansi titik itu terhadap sekelilingnya $C_g=2.0$ aF, dan $1$ aF $=10^{-18}$ F. Elektron bisa masuk dan keluar dengan menerobos dua isolator tipis. Untuk memasukkan satu elektron ke titik yang netral diperlukan energi. Kalau energi itu tidak tersedia, tidak ada arus yang lewat dan alatnya **tertutup**: hambatannya tak hingga. Dengan tegangan gerbang yang tepat alatnya **terbuka**, dan hambatannya $R=40$ kΩ. Muatan satu elektron di dekatnya cukup untuk mengubah alat itu dari terbuka ke tertutup.

**Masalahnya.** 40 kΩ dan tak hingga sama-sama jauh lebih besar dari 50 Ω, jadi pantulannya hampir sama. Selain itu ada kapasitansi liar $C=0.50$ pF yang paralel dengan alatnya. Obatnya adalah sebuah induktor $L$ yang dipasang seri di antara kabel dan alat itu. Gelombangnya berfrekuensi 200 MHz.

Pakai $e=1.602\times10^{-19}$ C, $k_B=1.381\times10^{-23}$ J/K, dan $\sqrt{\frac{\mu_0}{\varepsilon_0}}=376.7$ Ω.`, r`This problem treats a way to observe a single electron, by sending a radio wave to a tiny device and examining its reflection.

**The cable.** The wave is sent through a coaxial cable: a copper core of radius $a$, surrounded by a grounded shield of inner radius $b$. Between them is an insulator with the relative permittivity $\varepsilon_r$. Losses in the cable are neglected. The ratio of voltage to current of a wave travelling in one direction is called the **characteristic impedance** $Z_0$. Here $Z_0=50$ Ω. If the cable ends in an impedance $Z$, part of the wave is reflected. The ratio of the reflected to the incoming voltage is the **reflection coefficient** $\Gamma=\frac{Z-Z_0}{Z+Z_0}$.

**The device.** A **single-electron transistor** contains a very small metal dot. The capacitance of this dot to its surroundings is $C_g=2.0$ aF, and $1$ aF $=10^{-18}$ F. Electrons can enter and leave by tunnelling through two thin insulators. Putting one electron on the neutral dot takes energy. If this energy is not available, no current passes and the device is **closed**: its resistance is infinite. With the right gate voltage the device is **open**, and its resistance is $R=40$ kΩ. The charge of a single electron nearby is enough to change the device from open to closed.

**The problem.** 40 kΩ and infinity are both much larger than 50 Ω, so the reflections are almost equal. There is also a stray capacitance $C=0.50$ pF in parallel with the device. The cure is an inductor $L$ placed in series between the cable and the device. The wave has the frequency 200 MHz.

Use $e=1.602\times10^{-19}$ C, $k_B=1.381\times10^{-23}$ J/K and $\sqrt{\frac{\mu_0}{\varepsilon_0}}=376.7$ Ω.`],
    src('APhO 2019, soal 1 (ditulis ulang, angka diganti; bagian tentang titik dengan satu elektrode tidak diambil)', 'https://cpho.pku.edu.cn/assets/pdf/Q1-Solution.pdf'),
    [r`Untuk kabel: cari kapasitansi dan induktansi per meter, lalu pakai $Z_0=\sqrt{\frac{L_x}{C_x}}$. Untuk pembacaannya: pilih $L$ supaya alat yang tertutup terlihat sebagai hubung singkat. Lalu hitung impedansi untuk alat yang terbuka.`, r`For the cable: find the capacitance and the inductance per metre, then use $Z_0=\sqrt{\frac{L_x}{C_x}}$. For the readout: choose $L$ so that the closed device looks like a short circuit. Then calculate the impedance for the open device.`],
    part([r`Isolator kabelnya punya $\varepsilon_r=2.9$ dan $\mu_r=1$. Cari kapasitansi $C_x$ dan induktansi $L_x$ per meter. Berapa perbandingan $\frac ba$ supaya $Z_0=50$ Ω?`, r`The insulator of the cable has $\varepsilon_r=2.9$ and $\mu_r=1$. Find the capacitance $C_x$ and the inductance $L_x$ per metre. Which ratio $\frac ba$ gives $Z_0=50$ Ω?`], '', Math.exp((50 * 2 * PI * sqrt(2.9)) / N0), [r`**Kapasitansinya.** Muatan $\Lambda$ per meter di inti membuat medan $E=\frac\Lambda{2\pi\varepsilon_0\varepsilon_rs}$ pada jarak $s$. Integralnya dari $a$ sampai $b$ adalah tegangannya, jadi $C_x=\frac{2\pi\varepsilon_0\varepsilon_r}{\ln(b/a)}$.

**Induktansinya.** Arus $I$ membuat medan $B=\frac{\mu_0I}{2\pi s}$, dan fluks per meter di antara inti dan pelindung $\frac{\mu_0I}{2\pi}\ln\frac ba$. Jadi $L_x=\frac{\mu_0}{2\pi}\ln\frac ba$. Kecepatan gelombangnya $\frac1{\sqrt{L_xC_x}}=\frac c{\sqrt{\varepsilon_r}}$.

**Impedansinya.** Sepotong pendek kabel $\Delta x$ adalah induktor seri $L_x\Delta x$ dan kapasitor paralel $C_x\Delta x$. Kabel yang tak berujung tidak berubah kalau ditambah satu potong lagi. Dari syarat itu, untuk $\Delta x\to0$, didapat $Z_0=\sqrt{\frac{L_x}{C_x}}$:

$$Z_0=\frac{376.7}{2\pi\sqrt{\varepsilon_r}}\ln\frac ba=50\quad\Rightarrow\quad\ln\frac ba=1.42,\qquad\frac ba=4.14$$`, r`**The capacitance.** A charge $\Lambda$ per metre on the core makes the field $E=\frac\Lambda{2\pi\varepsilon_0\varepsilon_rs}$ at the distance $s$. Its integral from $a$ to $b$ is the voltage, so $C_x=\frac{2\pi\varepsilon_0\varepsilon_r}{\ln(b/a)}$.

**The inductance.** A current $I$ makes the field $B=\frac{\mu_0I}{2\pi s}$, and the flux per metre between core and shield is $\frac{\mu_0I}{2\pi}\ln\frac ba$. So $L_x=\frac{\mu_0}{2\pi}\ln\frac ba$. The speed of the wave is $\frac1{\sqrt{L_xC_x}}=\frac c{\sqrt{\varepsilon_r}}$.

**The impedance.** A short piece $\Delta x$ of the cable is a series inductor $L_x\Delta x$ and a parallel capacitor $C_x\Delta x$. An endless cable does not change if one more piece is added. From this condition, for $\Delta x\to0$, follows $Z_0=\sqrt{\frac{L_x}{C_x}}$:

$$Z_0=\frac{376.7}{2\pi\sqrt{\varepsilon_r}}\ln\frac ba=50\quad\Rightarrow\quad\ln\frac ba=1.42,\qquad\frac ba=4.14$$`]),
    part([r`Titik logamnya netral, dan tegangan gerbangnya nol. Berapa energi yang diperlukan untuk memasukkan satu elektron, dalam meV?`, r`The metal dot is neutral, and the gate voltage is zero. How much energy does it take to put in one electron, in meV?`], '', (e / 4e-18) * 1000, [r`Waktu titik itu sudah bermuatan $q$, potensialnya $\frac q{C_g}$. Usaha untuk memasukkan muatan dari 0 sampai $e$:

$$E=\int_0^e\frac q{C_g}\,dq=\frac{e^2}{2C_g}$$

Dibagi $e$ itu $\frac e{2C_g}=40.1$ mV, jadi energinya 40.1 meV. Dengan tegangan gerbang $V_g$ energi untuk elektron ke-$(n+1)$ menjadi $\frac{e^2}{C_g}\left(n+\frac12\right)-eV_g$. Jadi alatnya bisa dibuka dan ditutup dengan gerbang itu.`, r`When the dot already carries the charge $q$, its potential is $\frac q{C_g}$. The work of putting in charge from 0 to $e$ is

$$E=\int_0^e\frac q{C_g}\,dq=\frac{e^2}{2C_g}$$

Divided by $e$ this is $\frac e{2C_g}=40.1$ mV, so the energy is 40.1 meV. With a gate voltage $V_g$ the energy for the $(n+1)$-th electron becomes $\frac{e^2}{C_g}\left(n+\frac12\right)-eV_g$. So the device can be opened and closed with this gate.`]),
    part([r`Kalau energi panas $k_BT$ sama besar dengan energi di (b), elektron bisa masuk secara acak, dan alatnya tidak bekerja. Pada suhu berapa itu terjadi, dalam K?`, r`If the thermal energy $k_BT$ is as large as the energy in (b), electrons can enter at random, and the device does not work. At which temperature does this happen, in K?`], '', (e * e) / (4e-18 * kB), [r`$$T=\frac{e^2}{2C_gk_B}=465\text{ K}$$

Jadi titik sekecil ini bekerja pada suhu ruangan, walaupun $k_BT$ sebaiknya jauh lebih kecil dari energinya. Titik yang lebih besar, dengan 1 fF, harus didinginkan sampai di bawah 1 K.

**Syarat kedua.** Elektron juga tidak boleh terlalu mudah lewat. Waktu penerobosannya kira-kira $RC_g$, dan menurut ketidakpastian energi dan waktu tingkatnya melebar sebesar $\frac h{RC_g}$. Supaya itu lebih kecil dari $\frac{e^2}{C_g}$ hambatannya harus lebih besar dari $\frac h{e^2}=25.8$ kΩ. Hambatan 40 kΩ memenuhinya.`, r`$$T=\frac{e^2}{2C_gk_B}=465\text{ K}$$

So a dot this small works at room temperature, although $k_BT$ should really be much smaller than the energy. A larger dot, with 1 fF, must be cooled below 1 K.

**A second condition.** Electrons must also not pass too easily. The tunnelling time is about $RC_g$, and by the uncertainty of energy and time the level broadens by $\frac h{RC_g}$. For this to be smaller than $\frac{e^2}{C_g}$ the resistance must exceed $\frac h{e^2}=25.8$ kΩ. A resistance of 40 kΩ meets this.`]),
    part([r`Alatnya dipasang langsung di ujung kabel 50 Ω, tanpa $L$ dan tanpa kapasitansi liar. Berapa selisih koefisien pantulnya, $\lvert\Delta\Gamma\rvert$, antara terbuka dan tertutup?`, r`The device is attached directly to the end of the 50 Ω cable, without $L$ and without stray capacitance. What is the difference in the reflection coefficient, $\lvert\Delta\Gamma\rvert$, between open and closed?`], '', 100 / 40050, [r`Rumus $\Gamma$ berasal dari dua syarat di ujung kabel: tegangannya $V_i+V_r=V_t$, dan arusnya $\frac{V_i-V_r}{Z_0}=\frac{V_t}Z$. Untuk $Z\to\infty$ hasilnya $\Gamma=1$. Jadi

$$\lvert\Delta\Gamma\rvert=1-\frac{40\,000-50}{40\,000+50}=0.0025$$

Perubahan seperempat persen ini tenggelam di dalam derau.`, r`The formula of $\Gamma$ comes from two conditions at the end of the cable: the voltage is $V_i+V_r=V_t$, and the current $\frac{V_i-V_r}{Z_0}=\frac{V_t}Z$. For $Z\to\infty$ the result is $\Gamma=1$. So

$$\lvert\Delta\Gamma\rvert=1-\frac{40\,000-50}{40\,000+50}=0.0025$$

This change of a quarter of a percent drowns in the noise.`]),
    part([r`Sekarang kapasitansi liar 0.50 pF ada, dan induktor $L$ dipasang. Berapa $L$ supaya alat yang tertutup terlihat dari kabel sebagai hubung singkat, dalam µH?`, r`Now the stray capacitance of 0.50 pF is present, and the inductor $L$ is added. Which $L$ makes the closed device look like a short circuit from the cable, in µH?`], '', tank * 1e6, [r`Kalau alatnya tertutup, yang tersisa hanya $L$ dan $C$ seri. Impedansinya nol di resonansi:

$$j\omega L+\frac1{j\omega C}=0\quad\Rightarrow\quad L=\frac1{\omega^2C}=1.27\text{ µH}$$

Lalu $\Gamma=-1$: gelombang dipantulkan seluruhnya, dengan fase yang terbalik.`, r`If the device is closed, only $L$ and $C$ in series are left. Their impedance is zero at resonance:

$$j\omega L+\frac1{j\omega C}=0\quad\Rightarrow\quad L=\frac1{\omega^2C}=1.27\text{ µH}$$

Then $\Gamma=-1$: the wave is completely reflected, with its phase reversed.`]),
    part([r`Berapa bagian real impedansi yang dilihat kabel kalau alatnya terbuka?`, r`What is the real part of the impedance seen by the cable if the device is open?`], 'Ω', seen[0], [r`Hambatan $R$ paralel dengan $C$, lalu seri dengan $L$:

$$Z=j\omega L+\frac R{1+j\omega RC}=\frac R{1+(\omega RC)^2}+j\left(\omega L-\frac{\omega R^2C}{1+(\omega RC)^2}\right)$$

Dengan $\omega RC=25.1$ bagian realnya $\frac{40\,000}{1+25.1^2}=63.2$ Ω. Bagian imajinernya hanya 2.5 Ω. Jadi rangkaian ini mengubah 40 kΩ menjadi nilai yang dekat dengan 50 Ω, yang bisa dilihat oleh kabelnya.`, r`The resistance $R$ is in parallel with $C$, and then in series with $L$:

$$Z=j\omega L+\frac R{1+j\omega RC}=\frac R{1+(\omega RC)^2}+j\left(\omega L-\frac{\omega R^2C}{1+(\omega RC)^2}\right)$$

With $\omega RC=25.1$ the real part is $\frac{40\,000}{1+25.1^2}=63.2$ Ω. The imaginary part is only 2.5 Ω. So this circuit turns 40 kΩ into a value close to 50 Ω, which the cable can see.`]),
    part([r`Berapa $\lvert\Delta\Gamma\rvert$ sekarang?`, r`What is $\lvert\Delta\Gamma\rvert$ now?`], '', (2 * hypot(...seen)) / hypot(seen[0] + 50, seen[1]), [r`Untuk alat yang tertutup $\Gamma=-1$, jadi

$$\lvert\Delta\Gamma\rvert=\left\lvert\frac{Z-50}{Z+50}+1\right\rvert=\left\lvert\frac{2Z}{Z+50}\right\rvert=1.12$$

Itu 450 kali lebih besar daripada di (d). Cara ini dipakai untuk membaca qubit di komputer kuantum dalam waktu kurang dari satu mikrodetik.`, r`For the closed device $\Gamma=-1$, so

$$\lvert\Delta\Gamma\rvert=\left\lvert\frac{Z-50}{Z+50}+1\right\rvert=\left\lvert\frac{2Z}{Z+50}\right\rvert=1.12$$

This is 450 times larger than in (d). The method is used to read qubits in quantum computers in less than a microsecond.`]),
    part([r`Di atas chip sinyalnya mengalir lewat kawat tipis berjari-jari $a$, pada ketinggian $d=100a$ di atas bidang logam yang dibumikan. Semuanya terbenam di dalam silikon dengan $\varepsilon_r=11.7$. Berapa impedansi karakteristik saluran itu?`, r`On the chip the signal flows through a thin wire of radius $a$, at the height $d=100a$ above a grounded metal plane. All of it is embedded in silicon with $\varepsilon_r=11.7$. What is the characteristic impedance of this line?`], 'Ω', (N0 * log(200)) / (2 * PI * sqrt(11.7)), [r`Bidang logamnya bisa diganti dengan kawat bayangan bermuatan berlawanan pada kedalaman $d$ di bawah permukaan. Beda potensial antara kawat dan bidang lalu

$$V=\frac\Lambda{2\pi\varepsilon_0\varepsilon_r}\ln\frac{2d}a$$

Ini rumus kabel koaksial dengan $\frac ba$ diganti $\frac{2d}a$. Hal yang sama berlaku untuk induktansinya. Jadi

$$Z=\frac{376.7}{2\pi\sqrt{\varepsilon_r}}\ln\frac{2d}a=\frac{376.7}{2\pi\sqrt{11.7}}\ln200=92.9\text{ Ω}$$`, r`The metal plane can be replaced by an image wire of opposite charge at the depth $d$ below the surface. The potential difference between wire and plane is then

$$V=\frac\Lambda{2\pi\varepsilon_0\varepsilon_r}\ln\frac{2d}a$$

This is the formula of the coaxial cable with $\frac ba$ replaced by $\frac{2d}a$. The same is true for the inductance. So

$$Z=\frac{376.7}{2\pi\sqrt{\varepsilon_r}}\ln\frac{2d}a=\frac{376.7}{2\pi\sqrt{11.7}}\ln200=92.9\text{ Ω}$$`])),

  exam('eg-o-silinder', 'eg-poynting', 60, ['Solenoida di atas pipa logam', 'A solenoid on a metal pipe'],
    [r`**Faktor kualitas** $Q$ mengukur seberapa sedikit energi yang hilang di sebuah induktor. Definisinya

$$Q=2\pi\cdot\frac{\text{energi terbesar yang tersimpan}}{\text{energi yang hilang per periode}}$$

Arus di soal ini selalu $I(t)=I_0\cos\omega t$.

Sebuah solenoida panjang dengan $N$ lilitan, panjang $\ell$, dan induktansi $L=5.0$ mH dililitkan pada pipa aluminium yang tipis. Pipa itu berjari-jari $a=3.0$ cm, dengan dinding setebal $\tau=0.10$ mm dan konduktivitas $\sigma=3.5\times10^7$ S/m. Kawat solenoidanya superkonduktor, jadi kawat itu sendiri tidak menghilangkan energi.

Medan magnet yang berubah membuat medan listrik yang melingkar, dan medan itu mengalirkan arus melingkar di dinding pipanya. Arus itu memanaskan pipanya. Anggap arus itu belum cukup besar untuk mengubah medan magnetnya. Efek ujung solenoida dan efek kulit diabaikan.

Mulai bagian (c) solenoida itu dihubungkan seri dengan sebuah hambatan $R=0.20$ Ω.`, r`The **quality factor** $Q$ measures how little energy is lost in an inductor. Its definition is

$$Q=2\pi\cdot\frac{\text{largest energy stored}}{\text{energy lost per period}}$$

The current in this problem is always $I(t)=I_0\cos\omega t$.

A long solenoid with $N$ turns, the length $\ell$ and the inductance $L=5.0$ mH is wound on a thin aluminium pipe. The pipe has the radius $a=3.0$ cm, with a wall of thickness $\tau=0.10$ mm and the conductivity $\sigma=3.5\times10^7$ S/m. The wire of the solenoid is superconducting, so the wire itself loses no energy.

The changing magnetic field makes a circulating electric field, and this field drives a current around the wall of the pipe. The current heats the pipe. Assume that this current is still too small to change the magnetic field. The end effects of the solenoid and the skin effect are neglected.

From part (c) on, the solenoid is connected in series with a resistance $R=0.20$ Ω.`],
    src('USAPhO 2026, soal B3 (ditulis ulang, dengan angka)', 'https://www.aapt.org/physicsteam/2026/upload/2026-USAPhO-Solutions.pdf'),
    [r`Cari dahulu $Q$ untuk induktor dan hambatan yang seri. Lalu untuk pipanya: medan listrik di dindingnya punya amplitudo $\frac12a\omega B$. Bandingkan energi yang hilang di dinding dengan energi di dalam medan magnetnya.`, r`First find $Q$ for an inductor and a resistance in series. Then for the pipe: the electric field in its wall has the amplitude $\frac12a\omega B$. Compare the energy lost in the wall with the energy in the magnetic field.`],
    part([r`Berapa $Q$ solenoida itu pada 50 Hz, kalau energi hanya hilang di pipanya?`, r`What is the $Q$ of this solenoid at 50 Hz, if energy is lost only in the pipe?`], '', 2 / (U0 * 3.5e7 * 1e-4 * 0.03 * 100 * PI), [r`Tulis $B$ untuk amplitudo medan di dalam solenoida.

**Energi terbesar.** $\frac{B^2}{2\mu_0}\cdot\pi a^2\ell$.

**Kerugiannya.** Menurut hukum Faraday $E\cdot2\pi a=\omega B\cdot\pi a^2$, jadi $E=\frac12a\omega B$. Daya rata-rata per volume di dinding $\frac12\sigma E^2$, dan volume dindingnya $2\pi a\tau\ell$:

$$P=\frac12\sigma\left(\frac{a\omega B}2\right)^2\cdot2\pi a\tau\ell$$

**Hasilnya.** Energi yang hilang per periode $P\cdot\frac{2\pi}\omega$, jadi

$$Q=\frac{\omega\cdot\text{energi}}P=\frac2{\mu_0\sigma\tau a\,\omega}=48.3$$

Jumlah lilitan dan panjang solenoidanya tidak berpengaruh.`, r`Write $B$ for the amplitude of the field inside the solenoid.

**The largest energy.** $\frac{B^2}{2\mu_0}\cdot\pi a^2\ell$.

**The loss.** By Faraday's law $E\cdot2\pi a=\omega B\cdot\pi a^2$, so $E=\frac12a\omega B$. The mean power per volume in the wall is $\frac12\sigma E^2$, and the volume of the wall is $2\pi a\tau\ell$:

$$P=\frac12\sigma\left(\frac{a\omega B}2\right)^2\cdot2\pi a\tau\ell$$

**The result.** The energy lost per period is $P\cdot\frac{2\pi}\omega$, so

$$Q=\frac{\omega\cdot\text{energy}}P=\frac2{\mu_0\sigma\tau a\,\omega}=48.3$$

The number of turns and the length of the solenoid do not matter.`]),
    part([r`Pengaruh pipa bisa digambarkan sebagai sebuah hambatan seri $R_{\text{eff}}$ di rangkaian solenoidanya. Berapa hambatan itu pada 50 Hz, dalam mΩ?`, r`The effect of the pipe can be described as a series resistance $R_{\text{eff}}$ in the circuit of the solenoid. What is this resistance at 50 Hz, in mΩ?`], '', eddy * (100 * PI) ** 2 * 1000, [r`**Untuk hambatan seri.** Energi terbesar $\frac12LI_0^2$, dan energi yang hilang per periode $\frac12R_{\text{eff}}I_0^2\cdot\frac{2\pi}\omega$. Jadi $Q=\frac{\omega L}{R_{\text{eff}}}$.

**Samakan dengan (a).**

$$R_{\text{eff}}=\frac{\omega L}Q=\frac12\mu_0\sigma\tau aL\,\omega^2=32.6\text{ mΩ}$$

Hambatan ini naik dengan kuadrat frekuensinya, karena medan listriknya sebanding dengan $\omega$ dan dayanya dengan kuadrat medan itu.`, r`**For a series resistance.** The largest energy is $\frac12LI_0^2$, and the energy lost per period is $\frac12R_{\text{eff}}I_0^2\cdot\frac{2\pi}\omega$. So $Q=\frac{\omega L}{R_{\text{eff}}}$.

**Compare with (a).**

$$R_{\text{eff}}=\frac{\omega L}Q=\frac12\mu_0\sigma\tau aL\,\omega^2=32.6\text{ mΩ}$$

This resistance grows with the square of the frequency, because the electric field is proportional to $\omega$ and the power to the square of this field.`]),
    part([r`Sekarang hambatan $R=0.20$ Ω dipasang seri. Berapa $Q$ seluruh rangkaian pada 50 Hz?`, r`Now the resistance $R=0.20$ Ω is put in series. What is the $Q$ of the whole circuit at 50 Hz?`], '', (100 * PI * 5e-3) / (0.2 + eddy * (100 * PI) ** 2), [r`Kedua hambatannya dijumlahkan:

$$Q=\frac{\omega L}{R+R_{\text{eff}}}=\frac{1.571}{0.200+0.0326}=6.75$$`, r`The two resistances add up:

$$Q=\frac{\omega L}{R+R_{\text{eff}}}=\frac{1.571}{0.200+0.0326}=6.75$$`]),
    part([r`Pada frekuensi berapa $Q$ rangkaian itu paling besar?`, r`At which frequency is the $Q$ of this circuit largest?`], 'Hz', sqrt(0.2 / eddy) / (2 * PI), [r`Tulis $R_{\text{eff}}=\kappa\omega^2$. Maka $Q=\frac L{R/\omega+\kappa\omega}$. Penyebutnya paling kecil kalau kedua sukunya sama, karena hasil kalinya tetap:

$$\kappa\omega^2=R\quad\Rightarrow\quad\omega=\sqrt{\frac R\kappa}=779\text{ rad/s}$$

Itu 124 Hz.`, r`Write $R_{\text{eff}}=\kappa\omega^2$. Then $Q=\frac L{R/\omega+\kappa\omega}$. The denominator is smallest if its two terms are equal, because their product is constant:

$$\kappa\omega^2=R\quad\Rightarrow\quad\omega=\sqrt{\frac R\kappa}=779\text{ rad/s}$$

This is 124 Hz.`]),
    part([r`Berapa $Q$ terbesar itu?`, r`What is this largest $Q$?`], '', (sqrt(0.2 / eddy) * 5e-3) / 0.4, [r`Di puncaknya kedua hambatan sama, jadi $Q=\frac{\omega L}{2R}=\frac{779\cdot0.0050}{0.40}=9.73$.`, r`At the peak the two resistances are equal, so $Q=\frac{\omega L}{2R}=\frac{779\cdot0.0050}{0.40}=9.73$.`]),
    part([r`Bandingkan dengan solenoida yang sama **tanpa** pipa, seri dengan 0.20 Ω. Berapa $Q$-nya pada 300 Hz?`, r`Compare with the same solenoid **without** the pipe, in series with 0.20 Ω. What is its $Q$ at 300 Hz?`], '', (600 * PI * 5e-3) / 0.2, [r`$$Q=\frac{\omega L}R=\frac{2\pi\cdot300\cdot0.0050}{0.20}=47.1$$

Tanpa pipa $Q$ terus naik sebanding dengan frekuensinya.`, r`$$Q=\frac{\omega L}R=\frac{2\pi\cdot300\cdot0.0050}{0.20}=47.1$$

Without the pipe $Q$ keeps rising in proportion to the frequency.`]),
    part([r`Berapa $Q$ pada 300 Hz **dengan** pipanya? Jelaskan dengan kata-kata kenapa $Q$ bergantung pada frekuensi dengan cara yang berbeda di kedua kasus itu.`, r`What is $Q$ at 300 Hz **with** the pipe? Explain in words why $Q$ depends on the frequency in different ways in the two cases.`], '', (600 * PI * 5e-3) / (0.2 + eddy * (600 * PI) ** 2), [r`Pada 300 Hz $R_{\text{eff}}=1.17$ Ω, jadi

$$Q=\frac{9.42}{0.20+1.17}=6.87$$

**Penjelasannya.** Pada frekuensi rendah hampir semua energi hilang di hambatan $R$. Kerugian per periode lalu turun seperti $\frac1\omega$, dan $Q$ naik sebanding dengan $\omega$. Pada frekuensi tinggi yang menentukan adalah arus di pipa. Dayanya naik seperti $\omega^2$, jadi kerugian per periodenya naik seperti $\omega$, dan $Q$ turun seperti $\frac1\omega$. Di antaranya ada puncak. Induktor di dalam chip dibatasi dengan cara yang sama: oleh kawatnya pada frekuensi rendah, dan oleh silikon di bawahnya pada frekuensi tinggi.`, r`At 300 Hz $R_{\text{eff}}=1.17$ Ω, so

$$Q=\frac{9.42}{0.20+1.17}=6.87$$

**The explanation.** At low frequency almost all energy is lost in the resistance $R$. The loss per period then falls like $\frac1\omega$, and $Q$ rises in proportion to $\omega$. At high frequency the current in the pipe decides. Its power grows like $\omega^2$, so its loss per period grows like $\omega$, and $Q$ falls like $\frac1\omega$. In between there is a peak. Inductors on chips are limited in the same way: by their wire at low frequency, and by the silicon under them at high frequency.`])),

  exam('eg-o-kisi', 'eg-tl-waktu', 60, ['Rantai LC yang tak berujung', 'An endless LC chain'],
    [r`Sebuah rantai yang tak berujung terdiri dari sel-sel yang sama. Setiap sel berisi sebuah induktor $L=0.10$ mH di jalur atas dan sebuah kapasitor $C=1.0$ nF dari jalur atas ke tanah. Komponennya ideal, tanpa hambatan. Panjang satu sel $A=1.0$ cm.

Gelombang sinus dengan frekuensi sudut $\omega$ berjalan di sepanjang rantai itu. Tegangan di setiap kapasitor lalu punya amplitudo yang sama, tetapi tegangan di dua kapasitor yang bertetangga berbeda fase sebesar $\Phi$. Jadi kalau $V_n$ tegangan di kapasitor ke-$n$, berlaku $V_{n\pm1}=V_ne^{\mp j\Phi}$.

Rumus berikut boleh dipakai: $1-\cos\Phi=2\sin^2\frac\Phi2$.`, r`An endless chain consists of equal cells. Each cell holds an inductor $L=0.10$ mH in the upper line and a capacitor $C=1.0$ nF from the upper line to ground. The components are ideal, without resistance. The length of one cell is $A=1.0$ cm.

A sine wave with the angular frequency $\omega$ travels along this chain. The voltages of all capacitors then have the same amplitude, but the voltages of two neighbouring capacitors differ in phase by $\Phi$. So if $V_n$ is the voltage of the $n$-th capacitor, we have $V_{n\pm1}=V_ne^{\mp j\Phi}$.

The following formula may be used: $1-\cos\Phi=2\sin^2\frac\Phi2$.`],
    src('IPhO 1987, soal 3 (ditulis ulang, dengan angka; kecepatan grup dan frekuensi batas ditambahkan)', 'https://martin.hi.is/raunvis/ipho_problems/ipho_1987_T3-P.pdf'),
    [r`Tulis hukum arus di simpul ke-$n$: arus dari induktor di kiri dikurangi arus ke induktor di kanan sama dengan arus ke kapasitornya.`, r`Write the current law at the $n$-th node: the current from the inductor on the left minus the current into the inductor on the right equals the current into the capacitor.`],
    part([r`Cari hubungan antara $\Phi$ dan $\omega$, $L$, $C$. Berapa $\Phi$ pada 500 kHz, dalam derajat?`, r`Find the relation between $\Phi$ and $\omega$, $L$, $C$. What is $\Phi$ at 500 kHz, in degrees?`], '°', step / D, [r`Arus di induktor kiri $\frac{V_{n-1}-V_n}{j\omega L}$, di induktor kanan $\frac{V_n-V_{n+1}}{j\omega L}$, dan di kapasitor $j\omega CV_n$. Hukum arusnya

$$\frac{V_{n-1}-2V_n+V_{n+1}}{j\omega L}=j\omega C\,V_n$$

Masukkan $V_{n\pm1}=V_ne^{\mp j\Phi}$ dan pakai $e^{j\Phi}+e^{-j\Phi}=2\cos\Phi$:

$$2-2\cos\Phi=\omega^2LC\quad\Rightarrow\quad\sin\frac\Phi2=\frac{\omega\sqrt{LC}}2$$

Pada 500 kHz ruas kanannya 0.497, jadi $\Phi=59.6°$.`, r`The current in the left inductor is $\frac{V_{n-1}-V_n}{j\omega L}$, in the right one $\frac{V_n-V_{n+1}}{j\omega L}$, and in the capacitor $j\omega CV_n$. The current law is

$$\frac{V_{n-1}-2V_n+V_{n+1}}{j\omega L}=j\omega C\,V_n$$

Insert $V_{n\pm1}=V_ne^{\mp j\Phi}$ and use $e^{j\Phi}+e^{-j\Phi}=2\cos\Phi$:

$$2-2\cos\Phi=\omega^2LC\quad\Rightarrow\quad\sin\frac\Phi2=\frac{\omega\sqrt{LC}}2$$

At 500 kHz the right side is 0.497, so $\Phi=59.6°$.`]),
    part([r`Berapa kecepatan gelombang itu (kecepatan fasenya) pada 500 kHz, dalam km/s?`, r`What is the velocity of this wave (its phase velocity) at 500 kHz, in km/s?`], '', (2 * PI * 5e5 * 0.01) / step / 1000, [r`Sebuah puncak gelombang berjalan satu sel, sepanjang $A$, selama waktu $\frac\Phi\omega$. Jadi

$$v=\frac{\omega A}\Phi=\frac{\omega A}{2\arcsin\left(\frac12\omega\sqrt{LC}\right)}=30.2\text{ km/s}$$

dengan $\Phi=1.041$ dalam radian.`, r`A crest of the wave travels one cell, of length $A$, in the time $\frac\Phi\omega$. So

$$v=\frac{\omega A}\Phi=\frac{\omega A}{2\arcsin\left(\frac12\omega\sqrt{LC}\right)}=30.2\text{ km/s}$$

with $\Phi=1.041$ in radians.`]),
    part([r`Kapan kecepatannya hampir tidak bergantung pada $\omega$, dan berapa kecepatan itu, dalam km/s?`, r`When is the velocity almost independent of $\omega$, and what is it then, in km/s?`], '', 0.01 / cell / 1000, [r`Kalau $\omega\ll\frac2{\sqrt{LC}}$, sudut $\Phi$ kecil dan $\sin\frac\Phi2\approx\frac\Phi2$. Lalu $\Phi\approx\omega\sqrt{LC}$, dan

$$v=\frac A{\sqrt{LC}}=31.6\text{ km/s}$$

untuk semua frekuensi yang rendah. Panjang gelombangnya lalu jauh lebih besar dari satu sel, dan rantai ini berperilaku seperti saluran transmisi biasa dengan $\frac LA$ dan $\frac CA$ per meter.`, r`If $\omega\ll\frac2{\sqrt{LC}}$, the angle $\Phi$ is small and $\sin\frac\Phi2\approx\frac\Phi2$. Then $\Phi\approx\omega\sqrt{LC}$, and

$$v=\frac A{\sqrt{LC}}=31.6\text{ km/s}$$

for all low frequencies. The wavelength is then much longer than a cell, and the chain behaves like an ordinary transmission line with $\frac LA$ and $\frac CA$ per metre.`]),
    part([r`Sebuah paket gelombang yang pendek bergerak dengan **kecepatan grup** $v_g=A\frac{d\omega}{d\Phi}$. Berapa itu pada 500 kHz, dalam km/s?`, r`A short wave packet moves with the **group velocity** $v_g=A\frac{d\omega}{d\Phi}$. What is it at 500 kHz, in km/s?`], '', ((0.01 / cell) * cos(step / 2)) / 1000, [r`Dari (a) $\omega=\frac2{\sqrt{LC}}\sin\frac\Phi2$. Turunkan:

$$v_g=\frac A{\sqrt{LC}}\cos\frac\Phi2=31.6\cdot\cos29.8°=27.4\text{ km/s}$$

Paketnya bergerak lebih lambat daripada puncak-puncak di dalamnya, jadi bentuknya berubah waktu berjalan.`, r`From (a) $\omega=\frac2{\sqrt{LC}}\sin\frac\Phi2$. Differentiate:

$$v_g=\frac A{\sqrt{LC}}\cos\frac\Phi2=31.6\cdot\cos29.8°=27.4\text{ km/s}$$

The packet moves more slowly than the crests inside it, so its shape changes as it travels.`]),
    part([r`Berapa frekuensi tertinggi yang masih bisa berjalan di rantai ini, dalam MHz?`, r`What is the highest frequency that can still travel along this chain, in MHz?`], '', 1 / (PI * cell) / 1e6, [r`Sinus tidak bisa lebih besar dari 1. Batasnya di $\frac{\omega\sqrt{LC}}2=1$:

$$f_{\max}=\frac1{\pi\sqrt{LC}}=1.01\text{ MHz}$$

Di situ $\Phi=180°$, jadi kapasitor yang bertetangga berayun berlawanan. Di atasnya $\Phi$ tidak real lagi, dan tegangannya menurun secara eksponensial dari sel ke sel.`, r`A sine cannot be larger than 1. The limit is at $\frac{\omega\sqrt{LC}}2=1$:

$$f_{\max}=\frac1{\pi\sqrt{LC}}=1.01\text{ MHz}$$

There $\Phi=180°$, so neighbouring capacitors swing oppositely. Above it $\Phi$ is no longer real, and the voltage falls exponentially from cell to cell.`]),
    part([r`Sampai frekuensi berapa kecepatan fasenya masih berbeda kurang dari 1% dari nilai di (c), dalam kHz?`, r`Up to which frequency does the phase velocity still differ by less than 1% from the value of (c), in kHz?`], '', sin(near) / (PI * cell) / 1000, [r`Dari (b) dan (c), dengan $\omega\sqrt{LC}=2\sin\frac\Phi2$:

$$\frac v{A/\sqrt{LC}}=\frac{\sin(\Phi/2)}{\Phi/2}$$

Untuk sudut kecil itu $1-\frac16\left(\frac\Phi2\right)^2$. Nilainya 0.99 di $\frac\Phi2=0.245$. Frekuensinya $f=f_{\max}\sin0.245=245$ kHz, kira-kira seperempat dari frekuensi batasnya.`, r`From (b) and (c), with $\omega\sqrt{LC}=2\sin\frac\Phi2$:

$$\frac v{A/\sqrt{LC}}=\frac{\sin(\Phi/2)}{\Phi/2}$$

For small angles this is $1-\frac16\left(\frac\Phi2\right)^2$. It is 0.99 at $\frac\Phi2=0.245$. The frequency is $f=f_{\max}\sin0.245=245$ kHz, about a quarter of the limiting frequency.`]),
    part([r`Usulkan sebuah sistem mekanis yang mengikuti persamaan yang sama. Sebagai contoh, beban 10 g yang tersusun di satu garis dihubungkan oleh pegas dengan tetapan 100 N/m. Berapa frekuensi tertinggi yang bisa berjalan di sepanjang baris itu?`, r`Propose a mechanical system that follows the same equations. As an example, weights of 10 g arranged in a line are connected by springs with the constant 100 N/m. What is the highest frequency that can travel along this row?`], 'Hz', 100 / PI, [r`**Persamaannya.** Tulis $x_n$ untuk simpangan beban ke-$n$, dengan massa $m$ dan tetapan pegas $K$. Hukum Newton memberi

$$m\ddot x_n=K\left(x_{n-1}-2x_n+x_{n+1}\right)$$

Untuk gelombang sinus $\ddot x_n=-\omega^2x_n$. Di (a) kita punya $V_{n-1}-2V_n+V_{n+1}=-\omega^2LC\,V_n$. Kedua persamaan itu sama kalau $LC$ diganti dengan $\frac mK$. Jadi beban berperan seperti induktor, dan pegas seperti kapasitor.

**Contohnya.** $\sqrt{\frac mK}=0.010$ s, jadi $f_{\max}=\frac1\pi\sqrt{\frac Km}=31.8$ Hz. Atom di sebuah kristal tersusun dengan cara ini. Karena itu getaran kristal juga punya frekuensi tertinggi.`, r`**The equations.** Write $x_n$ for the displacement of the $n$-th weight, with the mass $m$ and the spring constant $K$. Newton's law gives

$$m\ddot x_n=K\left(x_{n-1}-2x_n+x_{n+1}\right)$$

For a sine wave $\ddot x_n=-\omega^2x_n$. In (a) we had $V_{n-1}-2V_n+V_{n+1}=-\omega^2LC\,V_n$. The two equations are the same if $LC$ is replaced by $\frac mK$. So the weights play the part of the inductors, and the springs that of the capacitors.

**The example.** $\sqrt{\frac mK}=0.010$ s, so $f_{\max}=\frac1\pi\sqrt{\frac Km}=31.8$ Hz. The atoms in a crystal are arranged in this way. That is why the vibrations of a crystal also have a highest frequency.`])),
];

export const EG_EXAM_TOPICS = [
  { id: 'eg-medan', items: MATERIAL }, { id: 'eg-gelombang', items: WAVES }, { id: 'eg-saluran', items: LINES }, { id: 'eg-antena', items: AIR }, { id: 'eg-olimpiade', items: OLYMPIAD },
];
