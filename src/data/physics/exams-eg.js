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
    [r`Lima soal lepas. Pakai $\varepsilon_0=8.854\cdot10^{-12}$, $c=2.998\cdot10^8$ m/s.`, r`Five separate questions. Use $\varepsilon_0=8.854\cdot10^{-12}$, $c=2.998\cdot10^8$ m/s.`], {},
    [r`Untuk magnet cakram: ganti magnetisasinya dengan arus di tepinya.`, r`For the magnet disc: replace its magnetisation by a current around its rim.`],
    part([r`Lembar tak hingga setebal 4 cm ($\varepsilon_r=3$) bermuatan bebas $\rho_0\cos\frac{\pi x}{4\text{ cm}}$ dengan $\rho_0=30$ µC/m³ dan $x$ dari tengahnya. Medan di dalam, tepat di permukaan (kV/m)?`, r`An infinite slab 4 cm thick ($\varepsilon_r=3$) holds free charge $\rho_0\cos\frac{\pi x}{4\text{ cm}}$ with $\rho_0=30$ µC/m³ and $x$ from its middle. The field inside, right at the surface (kV/m)?`], '', (30e-6 * 0.04) / PI / (3 * E0) / 1000, [r`Simetri: $D(0)=0$. $D=\int_0^{2\text{ cm}}\rho_f\,dx=\rho_0\frac{4\text{ cm}}\pi$, jadi $E=\frac D{3\varepsilon_0}=14.4$.`, r`By symmetry $D(0)=0$. $D=\int_0^{2\text{ cm}}\rho_f\,dx=\rho_0\frac{4\text{ cm}}\pi$, so $E=\frac D{3\varepsilon_0}=14.4$.`]),
    part([r`Tanah lembap punya $\sigma=0.01$ S/m dan $\varepsilon_r=15$. Di frekuensi berapa arus hantaran dan arus pergeserannya sama besar (MHz)?`, r`Moist soil has $\sigma=0.01$ S/m and $\varepsilon_r=15$. At which frequency are its conduction and displacement currents equal (MHz)?`], '', 0.01 / (2 * PI * 15 * E0) / 1e6, [r`$\sigma E=\omega\varepsilon E$: $f=\frac\sigma{2\pi\varepsilon}=12.0$.`, r`$\sigma E=\omega\varepsilon E$: $f=\frac\sigma{2\pi\varepsilon}=12.0$.`]),
    part([r`Di ruang hampa $\phi=0$ dan $\vec A=2\cdot10^{-6}\cos(\omega t-kx)\,\hat y$ (SI) di 100 MHz. Amplitudo $\vec E$ (V/m)?`, r`In empty space $\phi=0$ and $\vec A=2\cdot10^{-6}\cos(\omega t-kx)\,\hat y$ (SI) at 100 MHz. The amplitude of $\vec E$ (V/m)?`], '', 2 * PI * 1e8 * 2e-6, [r`$\vec E=-\frac{\partial\vec A}{\partial t}$: $\omega A_0=1.26\cdot10^3$. Potensial ini memenuhi syarat Lorenz karena $\nabla\cdot\vec A=0$.`, r`$\vec E=-\frac{\partial\vec A}{\partial t}$: $\omega A_0=1.26\cdot10^3$. These potentials meet the Lorenz condition since $\nabla\cdot\vec A=0$.`]),
    part([r`Kapasitor pelat bundar berjari-jari 5 cm punya medan 100 kV/m (amplitudo) di 10 MHz. Amplitudo $B$ di tepinya (µT)?`, r`A capacitor with circular plates of radius 5 cm has a field of 100 kV/m (amplitude) at 10 MHz. The amplitude of $B$ at its edge (µT)?`], '', ((2 * PI * 1e7 * 0.05 * 1e5) / (2 * C * C)) * 1e6, [r`$2\pi rB=\frac{\pi r^2}{c^2}\omega E$: $B=\frac{\omega rE}{2c^2}=1.75$.`, r`$2\pi rB=\frac{\pi r^2}{c^2}\omega E$: $B=\frac{\omega rE}{2c^2}=1.75$.`]),
    part([r`Magnet cakram berjari-jari 1 cm dan tebal 1 mm bermagnetisasi $M=800$ kA/m searah sumbunya. $H$ di pusatnya (kA/m, positif kalau searah $\vec M$)?`, r`A disc magnet of radius 1 cm and thickness 1 mm has magnetisation $M=800$ kA/m along its axis. $H$ at its centre (kA/m, positive along $\vec M$)?`], '', 800 * (0.5e-3 / hypot(0.01, 0.5e-3) - 1), [r`Tepinya seperti kumparan berarus $M$ per meter: $B=\mu_0M\frac{t/2}{\sqrt{R^2+t^2/4}}=0.050$ T. $H=\frac B{\mu_0}-M=-760$: di dalam magnet pipih, $\vec H$ melawan $\vec M$ dan berusaha menghapusnya.`, r`Its rim acts like a coil with $M$ amperes per metre: $B=\mu_0M\frac{t/2}{\sqrt{R^2+t^2/4}}=0.050$ T. $H=\frac B{\mu_0}-M=-760$: inside a flat magnet $\vec H$ opposes $\vec M$ and tries to erase it.`])),

  exam('eg-x-batas', 'eg-batas', 40, ['Medan yang membelok dan muatan yang terlambat', 'Fields that bend and charge that comes late'],
    [r`Bagian terakhir memakai isolasi dua lapis: A 0.5 mm ($\varepsilon_r=3$, $\sigma=2\cdot10^{-13}$ S/m) dan B 1.5 mm ($\varepsilon_r=5$, $\sigma=1\cdot10^{-13}$ S/m), dengan 600 V dipasang di $t=0$, positif di sisi A.`, r`The last parts use two-layer insulation: A 0.5 mm ($\varepsilon_r=3$, $\sigma=2\cdot10^{-13}$ S/m) and B 1.5 mm ($\varepsilon_r=5$, $\sigma=1\cdot10^{-13}$ S/m), with 600 V applied at $t=0$, positive on the side of A.`], {},
    [r`Awalnya $D$ sama di kedua lapis. Akhirnya $J$ yang sama.`, r`At first $D$ is the same in both layers. In the end it is $J$.`],
    part([r`Medan listrik di minyak ($\varepsilon_r=2.2$) bersudut $40°$ terhadap normal keramik ($\varepsilon_r=10$). Sudutnya di dalam keramik?`, r`An electric field in oil ($\varepsilon_r=2.2$) makes $40°$ with the normal of a ceramic ($\varepsilon_r=10$). Its angle inside the ceramic?`], '°', atan((tan(40 * D) * 10) / 2.2) / D, [r`$\tan\theta_2=\frac{10}{2.2}\tan40°$: $75.3°$.`, r`$\tan\theta_2=\frac{10}{2.2}\tan40°$: $75.3°$.`]),
    part([r`Besar medan di keramik dibagi yang di minyak?`, r`The size of the field in the ceramic divided by that in the oil?`], '', hypot(sin(40 * D), 0.22 * cos(40 * D)), [r`$\sqrt{\sin^2 40°+(0.22\cos40°)^2}=0.664$.`, r`$\sqrt{\sin^2 40°+(0.22\cos40°)^2}=0.664$.`]),
    part([r`$\vec B$ di besi ($\mu_r=2000$) bersudut $89°$ terhadap normal permukaannya. Sudutnya di udara?`, r`$\vec B$ in iron ($\mu_r=2000$) makes $89°$ with the normal of its surface. Its angle in the air?`], '°', atan(tan(89 * D) / 2000) / D, [r`$\tan\theta=\frac{\tan89°}{2000}$: $1.64°$. Medan magnet meninggalkan besi hampir tegak lurus.`, r`$\tan\theta=\frac{\tan89°}{2000}$: $1.64°$. A magnetic field leaves iron almost at right angles.`]),
    part([r`Medan di lapis A sesaat setelah 600 V dipasang (V/mm)?`, r`The field in layer A just after the 600 V is applied (V/mm)?`], '', (600 * 5) / (0.5 * 5 + 1.5 * 3), [r`$3E_A=5E_B$ dan $0.5E_A+1.5E_B=600$: $E_A=429$.`, r`$3E_A=5E_B$ and $0.5E_A+1.5E_B=600$: $E_A=429$.`]),
    part([r`Medan di lapis A lama setelahnya (V/mm)?`, r`The field in layer A long afterwards (V/mm)?`], '', 600 / (0.5 + 1.5 * 2), [r`$2E_A=E_B$: $E_A=\frac{600}{3.5}=171$.`, r`$2E_A=E_B$: $E_A=\frac{600}{3.5}=171$.`]),
    part([r`Konstanta waktu peralihannya?`, r`The time constant of that change?`], 's', (E0 * (0.5 * 5 + 1.5 * 3)) / (0.5 * 1e-13 + 1.5 * 2e-13), [r`$\tau=\frac{d_A\varepsilon_B+d_B\varepsilon_A}{d_A\sigma_B+d_B\sigma_A}=\frac{7\varepsilon_0}{3.5\cdot10^{-13}}=177$.`, r`$\tau=\frac{d_A\varepsilon_B+d_B\varepsilon_A}{d_A\sigma_B+d_B\sigma_A}=\frac{7\varepsilon_0}{3.5\cdot10^{-13}}=177$.`]),
    part([r`Muatan bebas di batasnya pada akhirnya (µC/m²)?`, r`The free charge at the boundary in the end (µC/m²)?`], '', E0 * (5 * 342857.142857 - 3 * 171428.571429) * 1e6, [r`$\sigma_f=\varepsilon_0(5\cdot343-3\cdot171)$ kV/m $=10.6$. Cabut baterainya, hubung singkat sebentar, dan muatan ini memunculkan tegangan lagi. Kapasitor besar bisa membunuh begitu.`, r`$\sigma_f=\varepsilon_0(5\cdot343-3\cdot171)$ kV/m $=10.6$. Disconnect the battery, short it briefly, and this charge brings a voltage back. That is how large capacitors kill.`])),

  exam('eg-x-bidang', 'eg-bidang', 35, ['Gelombang miring dan elips', 'A slanted wave and an ellipse'],
    [r`Dua bagian pertama: gelombang dengan $\vec k=\pi(2,2,1)$ rad/m di bahan $\varepsilon_r=4$, $\mu_r=1$. Bagian (c) sampai (e): $E_x=3\cos\omega t$, $E_y=2\cos(\omega t+60°)$ V/m.`, r`The first two parts: a wave with $\vec k=\pi(2,2,1)$ rad/m in a material with $\varepsilon_r=4$, $\mu_r=1$. Parts (c) to (e): $E_x=3\cos\omega t$, $E_y=2\cos(\omega t+60°)$ V/m.`], {},
    [r`Tulis elipsnya sebagai jumlah dua lingkaran yang berputar berlawanan.`, r`Write the ellipse as a sum of two circles turning opposite ways.`],
    part([r`Frekuensinya (MHz)?`, r`Its frequency (MHz)?`], '', (3 * PI * C) / 2 / (2 * PI) / 1e6, [r`$|\vec k|=3\pi$, $\omega=\frac{kc}{\sqrt{\varepsilon_r}}$: $f=\frac{3c}4=225$.`, r`$|\vec k|=3\pi$, $\omega=\frac{kc}{\sqrt{\varepsilon_r}}$: $f=\frac{3c}4=225$.`]),
    part([r`Amplitudonya 20 V/m. Kerapatan dayanya (W/m²)?`, r`Its amplitude is 20 V/m. Its power density (W/m²)?`], '', 400 / N0, [r`$\frac{E^2}{2\eta}$ dengan $\eta=188$ Ω: 1.06.`, r`$\frac{E^2}{2\eta}$ with $\eta=188$ Ω: 1.06.`]),
    part([r`Setengah sumbu panjang elipsnya (V/m)?`, r`The semi-major axis of the ellipse (V/m)?`], '', sqrt((13 + sqrt(61)) / 2), [r`$\sqrt{\frac12\left(13+\sqrt{81+16+72\cos120°}\right)}=\sqrt{10.4}=3.23$.`, r`$\sqrt{\frac12\left(13+\sqrt{81+16+72\cos120°}\right)}=\sqrt{10.4}=3.23$.`]),
    part([r`Sudut sumbu panjang itu terhadap $x$?`, r`The angle of that axis with $x$?`], '°', atan(6 / 5) / 2 / D, [r`$\tan2\psi=\frac{2ab\cos\varphi}{a^2-b^2}=\frac65$: $25.1°$.`, r`$\tan2\psi=\frac{2ab\cos\varphi}{a^2-b^2}=\frac65$: $25.1°$.`]),
    part([r`Antena melingkar yang cocok arah putarnya menangkap berapa persen dayanya?`, r`A circular antenna of the matching sense catches what percentage of its power?`], '%', (100 * (13 + 12 * sin(60 * D))) / 26, [r`$\frac{a^2+b^2+2ab\sin\varphi}{2(a^2+b^2)}=\frac{23.4}{26}=90.0\%$.`, r`$\frac{a^2+b^2+2ab\sin\varphi}{2(a^2+b^2)}=\frac{23.4}{26}=90.0\%$.`]),
    part([r`Cahaya tak terpolarisasi lewat enam polarisator, masing-masing diputar $18°$ dari yang sebelumnya, jadi yang terakhir tegak lurus yang pertama. Berapa persen yang lolos?`, r`Unpolarised light passes six polarisers, each turned $18°$ from the one before, so the last is perpendicular to the first. What percentage gets through?`], '%', 50 * cos(18 * D) ** 10, [r`$\frac12\cos^{10}18°=30.3\%$. Tanpa empat yang di tengah: nol.`, r`$\frac12\cos^{10}18°=30.3\%$. Without the four in the middle: zero.`])),

  exam('eg-x-poynting', 'eg-poynting', 40, ['Dari kabel ke layar surya', 'From a cable to a solar sail'],
    [r`Kabel di dua bagian pertama: koaksial $a=0.5$ mm, $b=1.75$ mm, $\varepsilon_r=2.2$, membawa gelombang berjalan 50 V (puncak).`, r`The cable of the first two parts: coaxial, $a=0.5$ mm, $b=1.75$ mm, $\varepsilon_r=2.2$, carrying a travelling wave of 50 V (peak).`], {},
    [r`$Z=\frac{2P+4j\omega(W_m-W_e)}{|I|^2}$ dengan $I$ nilai puncak.`, r`$Z=\frac{2P+4j\omega(W_m-W_e)}{|I|^2}$ with $I$ the peak value.`],
    part([r`Daya rata-rata yang dibawanya?`, r`The average power it carries?`], 'W', 2500 / (2 * ((N0 * log(3.5)) / (2 * PI * sqrt(2.2)))), [r`$Z_0=\frac{\eta_0}{2\pi\sqrt{2.2}}\ln3.5=50.6$ Ω, $P=\frac{V^2}{2Z_0}=24.7$.`, r`$Z_0=\frac{\eta_0}{2\pi\sqrt{2.2}}\ln3.5=50.6$ Ω, $P=\frac{V^2}{2Z_0}=24.7$.`]),
    part([r`Kerapatan daya rata-rata terbesar di kabel itu (W/mm²)?`, r`The greatest average power density in that cable (W/mm²)?`], '', ((50 / (0.5e-3 * log(3.5))) ** 2 * sqrt(2.2)) / (2 * N0) / 1e6, [r`Di kawat dalam $E=\frac V{a\ln(b/a)}=79.8$ kV/m, $\frac{E^2\sqrt{2.2}}{2\eta_0}=12.5$.`, r`At the inner wire $E=\frac V{a\ln(b/a)}=79.8$ kV/m, $\frac{E^2\sqrt{2.2}}{2\eta_0}=12.5$.`]),
    part([r`Komponen dialiri 50 mA (puncak) di 100 MHz, dengan energi rata-rata $W_m=2$ nJ dan $W_e=5$ nJ. Reaktansinya (dengan tanda)?`, r`A component carries 50 mA (peak) at 100 MHz, with average energies $W_m=2$ nJ and $W_e=5$ nJ. Its reactance (with sign)?`], 'Ω', (4 * 2 * PI * 1e8 * -3e-9) / 0.0025, [r`$\frac{4\omega(-3\text{ nJ})}{0.0025}=-3.02\cdot10^3$.`, r`$\frac{4\omega(-3\text{ nJ})}{0.0025}=-3.02\cdot10^3$.`]),
    part([r`Kapasitor yang setara dengannya di frekuensi itu?`, r`The capacitor equal to it at that frequency?`], 'F', 0.0025 / (4 * (2 * PI * 1e8) ** 2 * 3e-9), [r`$\frac1{\omega|X|}=0.528$ pF. Pakai awalan p.`, r`$\frac1{\omega|X|}=0.528$ pF. Use the prefix p.`]),
    part([r`Layar surya 400 m² yang memantul sempurna menarik wahana; massa totalnya 10 kg. Percepatannya di jarak Bumi, 1361 W/m² (mm/s²)?`, r`A perfectly reflecting 400 m² solar sail pulls a craft; the total mass is 10 kg. Its acceleration at the Earth's distance, 1361 W/m² (mm/s²)?`], '', ((2 * 1361 * 400) / (C * 10)) * 1000, [r`$\frac{2SA}{cm}=0.363$. Setahun: 11 km/s, tanpa bahan bakar.`, r`$\frac{2SA}{cm}=0.363$. In a year: 11 km/s, without fuel.`]),
    part([r`Laser 1 W memantul sempurna dari cermin pada sudut datang $60°$. Gaya pada cermin (nN)?`, r`A 1 W laser reflects perfectly off a mirror at $60°$ incidence. The force on the mirror (nN)?`], '', 1e9 / C, [r`Hanya komponen normal yang berbalik: $\frac{2P\cos60°}c=3.34$.`, r`Only the normal component turns round: $\frac{2P\cos60°}c=3.34$.`])),

  exam('eg-x-gaya', 'eg-gaya', 40, ['Pelat, magnet, dan relai', 'Plates, magnets and a relay'],
    [r`Pelat MEMS di dua bagian pertama: $200\times200$ µm, celah 3 µm, pegas 4 N/m.`, r`The MEMS plate of the first two parts: $200\times200$ µm, gap 3 µm, spring 4 N/m.`], {},
    [r`Titik jatuhnya di sepertiga celah. Di bawahnya cari titik potong yang stabil.`, r`It snaps at a third of the gap. Below that, look for the stable crossing.`],
    part([r`Tegangan yang membuatnya jatuh?`, r`The voltage at which it snaps down?`], 'V', sqrt((8 * 4 * 27e-18) / (27 * E0 * 4e-8)), [r`$\sqrt{\frac{8kg^3}{27\varepsilon_0A}}=9.51$.`, r`$\sqrt{\frac{8kg^3}{27\varepsilon_0A}}=9.51$.`]),
    part([r`Pergeseran stabilnya di 8 V (µm)?`, r`Its stable displacement at 8 V (µm)?`], '', pull(8) * 1e6, [r`$kx=\frac{\varepsilon_0AV^2}{2(g-x)^2}$ diselesaikan secara numerik, akar yang lebih kecil dari 1 µm: 0.428.`, r`Solve $kx=\frac{\varepsilon_0AV^2}{2(g-x)^2}$ numerically, the root below 1 µm: 0.428.`]),
    part([r`Elektromagnet U: 500 lilitan, 0.5 A, dua celah 0.5 mm, jalur besi 30 cm dengan $\mu_r=3000$, kutub 5 cm². Gaya tariknya (N)?`, r`A U-shaped electromagnet: 500 turns, 0.5 A, two 0.5 mm gaps, 30 cm of iron with $\mu_r=3000$, poles of 5 cm². Its pull (N)?`], '', (((U0 * 250) / 1.1e-3) ** 2 * 5e-4) / U0, [r`$B=\frac{\mu_0NI}{2g+\ell/\mu_r}=0.286$ T, $F=\frac{B^2A}{\mu_0}=32.5$.`, r`$B=\frac{\mu_0NI}{2g+\ell/\mu_r}=0.286$ T, $F=\frac{B^2A}{\mu_0}=32.5$.`]),
    part([r`Induktansi relai $L(x)=\frac{40\text{ mH}}{1+x/(1\text{ mm})}$ dengan $x$ celahnya, dan arusnya 0.8 A. Besar gayanya di $x=0.5$ mm (N)?`, r`A relay has $L(x)=\frac{40\text{ mH}}{1+x/(1\text{ mm})}$ with $x$ its gap, and carries 0.8 A. The size of its force at $x=0.5$ mm (N)?`], '', (0.32 * 40) / 2.25, [r`$\frac12I^2\left|\frac{dL}{dx}\right|=0.32\cdot\frac{40}{1.5^2}=5.69$.`, r`$\frac12I^2\left|\frac{dL}{dx}\right|=0.32\cdot\frac{40}{1.5^2}=5.69$.`]),
    part([r`Relai itu menutup dari $x=0.5$ mm ke 0 dengan arus dijaga 0.8 A. Energi yang diberikan **sumber arusnya** selama itu, di luar rugi kawat (mJ)?`, r`That relay closes from $x=0.5$ mm to 0 with the current held at 0.8 A. The energy delivered by the **current source** meanwhile, apart from wire loss (mJ)?`], '', 0.64 * (40 - 40 / 1.5), [r`$\int I\,d\lambda=I^2\Delta L=0.64\cdot13.3=8.53$. Setengahnya jadi kerja, setengahnya jadi energi medan.`, r`$\int I\,d\lambda=I^2\Delta L=0.64\cdot13.3=8.53$. Half becomes work, half becomes field energy.`]),
    part([r`Tekanan pada kumparan solenoida 12 T (MPa)?`, r`The pressure on the winding of a 12 T solenoid (MPa)?`], '', 144 / (2 * U0) / 1e6, [r`$\frac{B^2}{2\mu_0}=57.3$: 570 kali tekanan udara. Itulah batas magnet kuat.`, r`$\frac{B^2}{2\mu_0}=57.3$: 570 times air pressure. That is what limits strong magnets.`])),

  exam('eg-x-laplace', 'eg-laplace', 40, ['Kotak, celah, dan bola', 'A box, a slot and a sphere'],
    [r`Bola di tiga bagian terakhir: $\kappa=6$, jari-jari 2 mm, di medan merata 500 kV/m.`, r`The sphere of the last three parts: $\kappa=6$, radius 2 mm, in a uniform field of 500 kV/m.`], {},
    [r`Superposisi: kotak dengan beberapa sisi bertegangan adalah jumlah kotak bersisi satu.`, r`Superposition: a box with several live sides is a sum of boxes with one.`],
    part([r`Penampang kotak panjang: persegi. Tutupnya 80 V, sisi kanannya 40 V, dua yang lain 0 V. Tegangan di pusatnya?`, r`A long box of square cross-section. Its lid is at 80 V, the right side at 40 V, the other two at 0 V. The voltage at the centre?`], 'V', 30, [r`Dengan simetri, tiap sisi menyumbang seperempat tegangannya: $20+10=30$.`, r`By symmetry each side contributes a quarter of its voltage: $20+10=30$.`]),
    part([r`Kotak lain dua kali lebih lebar daripada tingginya, tutupnya 100 V, sisanya 0 V. Tegangan di pusatnya?`, r`Another box is twice as wide as it is high, its lid at 100 V, the rest at 0 V. The voltage at its centre?`], 'V', wide, [r`$\sum\frac{4V}{n\pi}\sin\frac{n\pi}2\cdot\frac{\sinh(n\pi/4)}{\sinh(n\pi/2)}=48.1-3.99+0.50-\dots=44.5$. Mendekati 50, seperti di antara dua pelat.`, r`$\sum\frac{4V}{n\pi}\sin\frac{n\pi}2\cdot\frac{\sinh(n\pi/4)}{\sinh(n\pi/2)}=48.1-3.99+0.50-\dots=44.5$. Near 50, as between two plates.`]),
    part([r`Celah dalam selebar $a$ berdinding 0 V dan bermulut $V$. Di kedalaman berapa (dalam $a$) tegangan di tengahnya tinggal 1% dari $V$?`, r`A deep slot of width $a$ has walls at 0 V and $V$ across its mouth. At what depth (in units of $a$) has the voltage in its middle fallen to 1% of $V$?`], '', log(400 / PI) / PI, [r`Suku pertama saja: $\frac4\pi e^{-\pi y/a}=0.01$, $\frac ya=1.54$.`, r`The first term alone: $\frac4\pi e^{-\pi y/a}=0.01$, $\frac ya=1.54$.`]),
    part([r`Medan di dalam bola (kV/m)?`, r`The field inside the sphere (kV/m)?`], '', 187.5, [r`$\frac{3E_0}{\kappa+2}=188$.`, r`$\frac{3E_0}{\kappa+2}=188$.`]),
    part([r`Medan terbesar tepat di luar bola (kV/m)?`, r`The greatest field just outside the sphere (kV/m)?`], '', 1125, [r`Di kutubnya $D$ kontinu: $6\cdot188=1.13\cdot10^3$.`, r`At its poles $D$ is continuous: $6\cdot188=1.13\cdot10^3$.`]),
    part([r`Momen dipolnya (pC·m)?`, r`Its dipole moment (pC·m)?`], '', 4 * PI * E0 * 8e-9 * (5 / 8) * 5e5 * 1e12, [r`$4\pi\varepsilon_0R^3\frac{\kappa-1}{\kappa+2}E_0=0.278$.`, r`$4\pi\varepsilon_0R^3\frac{\kappa-1}{\kappa+2}E_0=0.278$.`])),
];

const tissue = 0.94 / (2 * PI * 9e8 * 55 * E0);
const [sea1, sea2] = (() => { const c = cos(75 * D); const k = sqrt(1 - (sin(75 * D) / 1.33) ** 2); return [((c - 1.33 * k) / (c + 1.33 * k)) ** 2, ((1.33 * c - k) / (1.33 * c + k)) ** 2]; })();
const WAVES = [
  exam('eg-x-rugi', 'eg-rugi', 45, ['Tembaga, daging, dan pulsar', 'Copper, flesh and a pulsar'],
    [r`Tembaga: $\sigma=5.8\cdot10^7$ S/m. Otot di 900 MHz: $\varepsilon_r=55$, $\sigma=0.94$ S/m. $m_e=9.109\cdot10^{-31}$ kg, $e=1.602\cdot10^{-19}$ C.`, r`Copper: $\sigma=5.8\cdot10^7$ S/m. Muscle at 900 MHz: $\varepsilon_r=55$, $\sigma=0.94$ S/m. $m_e=9.109\cdot10^{-31}$ kg, $e=1.602\cdot10^{-19}$ C.`], {},
    [r`Otot bukan penghantar baik dan bukan isolator: pakai rumus lengkapnya.`, r`Muscle is neither a good conductor nor an insulator: use the full formula.`],
    part([r`Kedalaman kulit tembaga di 2.4 GHz (µm)?`, r`The skin depth of copper at 2.4 GHz (µm)?`], '', sqrt(2 / (2 * PI * 2.4e9 * U0 * 5.8e7)) * 1e6, [r`$\sqrt{\frac2{\omega\mu_0\sigma}}=1.35$.`, r`$\sqrt{\frac2{\omega\mu_0\sigma}}=1.35$.`]),
    part([r`Resistansi per meter kawat tembaga berdiameter 0.5 mm di 2.4 GHz?`, r`The resistance per metre of copper wire 0.5 mm in diameter at 2.4 GHz?`], 'Ω', sqrt((PI * 2.4e9 * U0) / 5.8e7) / (PI * 0.5e-3), [r`$\frac1{\sigma\delta\pi d}=8.14$, lawan 0.088 di DC.`, r`$\frac1{\sigma\delta\pi d}=8.14$, against 0.088 at DC.`]),
    part([r`Kedalaman saat medan ponsel di otot turun ke $\frac1e$ (cm)?`, r`The depth at which a phone's field in muscle has fallen to $\frac1e$ (cm)?`], '', 100 / (((2 * PI * 9e8 * sqrt(55)) / C) * sqrt((sqrt(1 + tissue ** 2) - 1) / 2)), [r`$\frac\sigma{\omega\varepsilon}=0.341$, $\alpha=\frac{\omega\sqrt{\varepsilon_r}}c\sqrt{\frac{\sqrt{1.117}-1}2}=23.5$ /m: 4.25.`, r`$\frac\sigma{\omega\varepsilon}=0.341$, $\alpha=\frac{\omega\sqrt{\varepsilon_r}}c\sqrt{\frac{\sqrt{1.117}-1}2}=23.5$ /m: 4.25.`]),
    part([r`Wahana yang masuk atmosfer diselimuti plasma. Kerapatan elektron berapa yang memutus radio 10 GHz ($10^{18}$ /m³)?`, r`A craft entering the atmosphere is wrapped in plasma. Which electron density cuts off 10 GHz radio ($10^{18}$ /m³)?`], '', (E0 * me * (2 * PI * 1e10) ** 2) / (e * e) / 1e18, [r`$n=\frac{\varepsilon_0m\omega^2}{e^2}=1.24$.`, r`$n=\frac{\varepsilon_0m\omega^2}{e^2}=1.24$.`]),
    part([r`Pulsa pulsar melewati $9.26\cdot10^{23}$ elektron per m². Berapa lama 400 MHz tertinggal dari 1400 MHz? (Pakai $\frac{40.3N}{cf^2}$.)`, r`A pulsar's pulse passes $9.26\cdot10^{23}$ electrons per m². How long does 400 MHz lag behind 1400 MHz? (Use $\frac{40.3N}{cf^2}$.)`], 's', ((40.3 * 9.26e23) / C) * (1 / 1.6e17 - 1 / 1.96e18), [r`$\frac{40.3N}c\left(\frac1{f_1^2}-\frac1{f_2^2}\right)=0.714$. Dari selisih ini astronom mengukur jarak pulsar.`, r`$\frac{40.3N}c\left(\frac1{f_1^2}-\frac1{f_2^2}\right)=0.714$. From this lag astronomers measure the distance of pulsars.`])),

  exam('eg-x-fresnel', 'eg-fresnel', 40, ['Silau dan lapisan silikon', 'Glare and coated silicon'],
    [r`Tiga bagian pertama: cahaya matahari jatuh ke danau ($n=1.33$) pada $75°$ dari garis normal. Silikon: $n=3.48$. Kaca: $n=1.44$.`, r`The first three parts: sunlight falls on a lake ($n=1.33$) at $75°$ from the normal. Silicon: $n=3.48$. Glass: $n=1.44$.`], {},
    [r`Kacamata polarisasi menahan $\vec E$ mendatar, yaitu $s$.`, r`Polarised sunglasses stop horizontal $\vec E$, which is $s$.`],
    part([r`Berapa persen cahaya $s$ yang memantul?`, r`What percentage of the $s$ light reflects?`], '%', 100 * sea1, [r`$\cos\theta_2=0.687$, $r_s=\frac{0.259-0.914}{0.259+0.914}=-0.559$: 31.2%.`, r`$\cos\theta_2=0.687$, $r_s=\frac{0.259-0.914}{0.259+0.914}=-0.559$: 31.2%.`]),
    part([r`Dan cahaya $p$?`, r`And of the $p$ light?`], '%', 100 * sea2, [r`$r_p=\frac{0.344-0.687}{0.344+0.687}=-0.333$: 11.1%.`, r`$r_p=\frac{0.344-0.687}{0.344+0.687}=-0.333$: 11.1%.`]),
    part([r`Berapa persen silau danau yang dihapus kacamata polarisasi?`, r`What percentage of the lake's glare do polarised sunglasses remove?`], '%', (100 * sea1) / (sea1 + sea2), [r`$\frac{31.2}{31.2+11.1}=73.8\%$. Tepat 100% hanya di sudut Brewster, $53°$.`, r`$\frac{31.2}{31.2+11.1}=73.8\%$. Exactly 100% only at Brewster's angle, $53°$.`]),
    part([r`Sudut kritis dari silikon ke kaca?`, r`The critical angle from silicon to glass?`], '°', asin(1.44 / 3.48) / D, [r`$\arcsin\frac{1.44}{3.48}=24.4°$.`, r`$\arcsin\frac{1.44}{3.48}=24.4°$.`]),
    part([r`Cahaya 1550 nm memantul total di batas itu pada $60°$. Kedalaman $\frac1e$ medannya di kaca (nm)?`, r`Light of 1550 nm reflects totally at that boundary at $60°$. The $\frac1e$ depth of its field in the glass (nm)?`], '', 1550 / (2 * PI * sqrt(3.48 ** 2 * 0.75 - 1.44 ** 2)), [r`$\frac{\lambda_0}{2\pi\sqrt{n_1^2\sin^2\theta-n_2^2}}=93.2$.`, r`$\frac{\lambda_0}{2\pi\sqrt{n_1^2\sin^2\theta-n_2^2}}=93.2$.`]),
    part([r`Sel surya silikon di udara dilapisi $\frac\lambda4$ silikon nitrida berindeks 1.9. Berapa persen yang masih memantul, tegak lurus?`, r`A silicon solar cell in air is coated with $\frac\lambda4$ of silicon nitride of index 1.9. What percentage still reflects, head on?`], '%', 100 * ((3.61 - 3.48) / (3.61 + 3.48)) ** 2, [r`$\frac\lambda4$ mengubah $n_s$ jadi $\frac{n^2}{n_s}$: $\left(\frac{3.61-3.48}{3.61+3.48}\right)^2=0.0336\%$, dari 30.6% tanpa lapisan.`, r`$\frac\lambda4$ turns $n_s$ into $\frac{n^2}{n_s}$: $\left(\frac{3.61-3.48}{3.61+3.48}\right)^2=0.0336\%$, down from 30.6% uncoated.`])),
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
