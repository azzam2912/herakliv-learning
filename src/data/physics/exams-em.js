// Exam and olympiad problems of the electricity and magnetism lessons; format in ../circuits/exam.js.
// tests/electromagnetism.test.js works out every answer a second way. g = 9.8 m/s².
import { exam, part, r } from '../circuits/exam.js';

const { PI, SQRT2, asin, atan, exp, log, sin, sqrt, tan } = Math;
const D = PI / 180;
const K = 8.988e9; const E0 = 8.854e-12; const U0 = 4e-7 * PI; const C = 2.998e8;
const e = 1.602e-19; const me = 9.109e-31; const mp = 1.6726e-27;
const src = (name, url) => ({ source: { name, url } });

const CHARGES = [
  exam('em-x-medan', 'em-medan', 35, ['Enam susunan muatan', 'Six arrangements of charge'],
    [r`Pakai $k=8.988\cdot10^9$, $e=1.602\cdot10^{-19}$ C, $m_e=9.109\cdot10^{-31}$ kg. Bagian kedua dan ketiga memakai cincin yang sama: 5 nC, jari-jari 4 cm.`, r`Use $k=8.988\cdot10^9$, $e=1.602\cdot10^{-19}$ C, $m_e=9.109\cdot10^{-31}$ kg. Parts two and three share one ring: 5 nC, radius 4 cm.`], {},
    [r`Cari dulu komponen yang saling hapus. Untuk elektron, uraikan medan cincin di dekat $z=0$.`, r`Look for the components that cancel first. For the electron, expand the field of the ring near $z=0$.`],
    part([r`Tiga muatan 2 nC di sudut segitiga sama sisi 6 cm. Gaya pada salah satunya (µN)?`, r`Three 2 nC charges at the corners of an equilateral triangle of side 6 cm. The force on one of them (µN)?`], '', (sqrt(3) * K * 4e-18 / 0.0036) * 1e6, [r`Dua gaya $\frac{kq^2}{a^2}=9.99$ µN dengan sudut $60°$: $\sqrt3\cdot9.99=17.3$.`, r`Two forces $\frac{kq^2}{a^2}=9.99$ µN at $60°$: $\sqrt3\cdot9.99=17.3$.`]),
    part([r`Medan terbesar di sumbu cincin itu (V/m)?`, r`The largest field on the axis of the ring (V/m)?`], '', (2 * K * 5e-9) / (3 * sqrt(3) * 0.0016), [r`Di $z=\frac R{\sqrt2}$: $\frac{2kQ}{3\sqrt3R^2}=1.08\cdot10^4$.`, r`At $z=\frac R{\sqrt2}$: $\frac{2kQ}{3\sqrt3R^2}=1.08\cdot10^4$.`]),
    part([r`Elektron dilepas di sumbu, dekat pusat cincin. Frekuensi getarannya (MHz)?`, r`An electron is released on the axis near the centre of the ring. Its frequency (MHz)?`], '', sqrt((e * K * 5e-9) / (me * 0.04 ** 3)) / (2 * PI) / 1e6, [r`$E\approx\frac{kQz}{R^3}$, jadi $\omega=\sqrt{\frac{ekQ}{mR^3}}=3.51\cdot10^8$ rad/s, 55.9 MHz.`, r`$E\approx\frac{kQz}{R^3}$, so $\omega=\sqrt{\frac{ekQ}{mR^3}}=3.51\cdot10^8$ rad/s, 55.9 MHz.`]),
    part([r`Cakram bermuatan merata berjari-jari 10 cm. Di jarak berapa di sumbunya medannya tinggal separuh dari yang di permukaan (cm)?`, r`A uniformly charged disc of radius 10 cm. At what distance on its axis is the field half of that at the surface (cm)?`], '', 10 / sqrt(3), [r`$\frac z{\sqrt{z^2+R^2}}=\frac12$: $z=\frac R{\sqrt3}=5.77$.`, r`$\frac z{\sqrt{z^2+R^2}}=\frac12$: $z=\frac R{\sqrt3}=5.77$.`]),
    part([r`Seperempat lingkaran berjari-jari 5 cm bermuatan 3 nC per meter. Medan di pusatnya (V/m)?`, r`A quarter circle of radius 5 cm carries 3 nC per metre. The field at its centre (V/m)?`], '', (SQRT2 * K * 3e-9) / 0.05, [r`$\int_{-\pi/4}^{\pi/4}\frac{k\lambda}R\cos\theta\,d\theta=\frac{\sqrt2k\lambda}R=763$.`, r`$\int_{-\pi/4}^{\pi/4}\frac{k\lambda}R\cos\theta\,d\theta=\frac{\sqrt2k\lambda}R=763$.`]),
    part([r`Ion Na⁺ berjarak 0.3 nm dari molekul air ($p=6.2\cdot10^{-30}$ C m) yang menghadapnya. Gayanya, dengan hampiran dipol (nN)?`, r`A Na⁺ ion is 0.3 nm from a water molecule ($p=6.2\cdot10^{-30}$ C m) that faces it. The force in the dipole approximation (nN)?`], '', (e * 2 * K * 6.2e-30) / 0.3e-9 ** 3 * 1e9, [r`$F=e\cdot\frac{2kp}{r^3}=0.661$. Tarikan inilah yang melarutkan garam.`, r`$F=e\cdot\frac{2kp}{r^3}=0.661$. This attraction is what dissolves salt.`])),

  exam('em-x-potensial', 'em-potensial', 35, ['Energi, bukan gaya', 'Energy, not force'],
    [r`Pakai $k=8.988\cdot10^9$ dan $ke^2=1.44$ MeV fm.`, r`Use $k=8.988\cdot10^9$ and $ke^2=1.44$ MeV fm.`], {},
    [r`Hitung pasangan, bukan muatan. Untuk bagian terakhir, cari dua titik $V=0$ di garis yang melewati kedua muatan.`, r`Count pairs, not charges. For the last part, find the two points with $V=0$ on the line through both charges.`],
    part([r`$V=2x^2y-3z$ (V, dengan jarak dalam m). $|\vec E|$ di $(1,2,1)$ (V/m)?`, r`$V=2x^2y-3z$ (V, distances in m). $|\vec E|$ at $(1,2,1)$ (V/m)?`], '', sqrt(77), [r`$-\nabla V=-(4xy,2x^2,-3)=(-8,-2,3)$: $\sqrt{77}=8.77$.`, r`$-\nabla V=-(4xy,2x^2,-3)=(-8,-2,3)$: $\sqrt{77}=8.77$.`]),
    part([r`Partikel alfa ($Z=2$) 5.5 MeV menuju inti emas ($Z=79$) yang diam. Jarak terdekatnya (fm)?`, r`A 5.5 MeV alpha particle ($Z=2$) heads for a gold nucleus ($Z=79$) at rest. The closest distance (fm)?`], '', (2 * 79 * 1.44) / 5.5, [r`$\frac{2\cdot79\cdot1.44}{5.5}=41.4$. Rutherford memakainya untuk membatasi ukuran inti.`, r`$\frac{2\cdot79\cdot1.44}{5.5}=41.4$. Rutherford used this to bound the size of the nucleus.`]),
    part([r`Energi listrik proton kalau ia bola bermuatan merata 0.84 fm (MeV)?`, r`The electric energy of a proton if it were a uniform ball of 0.84 fm (MeV)?`], '', (0.6 * 1.44) / 0.84, [r`$\frac35\cdot\frac{1.44}{0.84}=1.03$, seperseribu dari energi massanya.`, r`$\frac35\cdot\frac{1.44}{0.84}=1.03$, a thousandth of its mass energy.`]),
    part([r`Kerja untuk menaruh empat muatan 3 µC di sudut tetrahedron beraturan bersisi 20 cm (J)?`, r`The work to put four 3 µC charges at the corners of a regular tetrahedron of side 20 cm (J)?`], '', (6 * K * 9e-12) / 0.2, [r`Enam pasangan: $\frac{6kq^2}a=2.43$.`, r`Six pairs: $\frac{6kq^2}a=2.43$.`]),
    part([r`Salah satunya, 10 g, dilepas sementara tiga lainnya ditahan. Laju akhirnya (m/s)?`, r`One of them, 10 g, is released while the other three are held. Its final speed (m/s)?`], '', sqrt((6 * K * 9e-12) / 0.2 / 0.01), [r`Hanya tiga pasangan yang dilepas: $1.21$ J, $v=\sqrt{\frac{2U}m}=15.6$.`, r`Only three pairs let go: $1.21$ J, $v=\sqrt{\frac{2U}m}=15.6$.`]),
    part([r`$+3$ nC di titik asal dan $-1$ nC di $x=8$ cm. Jari-jari bola tempat $V=0$ (cm)?`, r`$+3$ nC at the origin and $-1$ nC at $x=8$ cm. The radius of the sphere on which $V=0$ (cm)?`], '', 3, [r`$r_1=3r_2$: di $x=6$ dan $x=12$. Garis tengahnya 6.`, r`$r_1=3r_2$: at $x=6$ and $x=12$. The diameter is 6.`])),

  exam('em-x-gauss', 'em-gauss', 35, ['Hitung yang di dalam', 'Count what is inside'],
    [r`Pakai $\varepsilon_0=8.854\cdot10^{-12}$ F/m.`, r`Use $\varepsilon_0=8.854\cdot10^{-12}$ F/m.`], {},
    [r`Kalau muatannya tepat di permukaan, tambahkan benda kedua supaya ia ada di dalam. Untuk hidrogen, muatan awan di dalam jari-jari $a$ adalah $1-5e^{-2}$ dari totalnya.`, r`If the charge sits right on the surface, add a second body so that it lies inside. For hydrogen, the share of the cloud within radius $a$ is $1-5e^{-2}$.`],
    part([r`Muatan 4 nC di **tengah satu sisi** kubus. Fluks total lewat kubus itu (V m)?`, r`A 4 nC charge at the **middle of one face** of a cube. The total flux through the cube (V m)?`], '', 2e-9 / E0, [r`Tempelkan kubus kembarannya: muatannya di dalam, jadi masing-masing separuh: $\frac q{2\varepsilon_0}=226$.`, r`Attach a twin cube: the charge is now inside, half for each: $\frac q{2\varepsilon_0}=226$.`]),
    part([r`Bola 10 cm dengan $\rho=\rho_0\frac rR$, $\rho_0=2$ µC/m³. Medan di $r=5$ cm (V/m)?`, r`A 10 cm ball with $\rho=\rho_0\frac rR$, $\rho_0=2$ µC/m³. The field at $r=5$ cm (V/m)?`], '', (2e-6 * 0.0025) / (4 * E0 * 0.1), [r`$Q_{\text{in}}=\frac{\pi\rho_0r^4}R$, $E=\frac{\rho_0r^2}{4\varepsilon_0R}=1.41\cdot10^3$.`, r`$Q_{\text{in}}=\frac{\pi\rho_0r^4}R$, $E=\frac{\rho_0r^2}{4\varepsilon_0R}=1.41\cdot10^3$.`]),
    part([r`Dua bidang luas sejajar bermuatan $+3$ dan $-1$ nC/m². Medan di **luar** keduanya (V/m)?`, r`Two wide parallel planes carry $+3$ and $-1$ nC/m². The field **outside** the pair (V/m)?`], '', 1e-9 / E0, [r`$\frac{3-1}{2\varepsilon_0}\cdot10^{-9}=113$. Di antaranya dua kali itu.`, r`$\frac{3-1}{2\varepsilon_0}\cdot10^{-9}=113$. Between them it is twice as much.`]),
    part([r`Silinder panjang berjari-jari 3 cm bermuatan merata 5 µC/m³. Beda potensial sumbu dan permukaannya (V)?`, r`A long cylinder of radius 3 cm is uniformly charged at 5 µC/m³. The voltage between axis and surface (V)?`], '', (5e-6 * 9e-4) / (4 * E0), [r`$E=\frac{\rho r}{2\varepsilon_0}$, $\int_0^RE\,dr=\frac{\rho R^2}{4\varepsilon_0}=127$.`, r`$E=\frac{\rho r}{2\varepsilon_0}$, $\int_0^RE\,dr=\frac{\rho R^2}{4\varepsilon_0}=127$.`]),
    part([r`Bola bermuatan merata 4 µC/m³ punya rongga bola yang pusatnya bergeser 2 cm. Medan di dalam rongga (V/m)?`, r`A uniformly charged ball, 4 µC/m³, has a spherical cavity whose centre is shifted by 2 cm. The field in the cavity (V/m)?`], '', (4e-6 * 0.02) / (3 * E0), [r`$\frac{\rho a}{3\varepsilon_0}=3.01\cdot10^3$, sama di setiap titik rongga.`, r`$\frac{\rho a}{3\varepsilon_0}=3.01\cdot10^3$, the same at every point of the cavity.`]),
    part([r`Medan di atom hidrogen (proton dan awan elektronnya) di $r=a=0.0529$ nm (V/nm)? ($ke=1.44$ V nm.)`, r`The field in a hydrogen atom (proton plus electron cloud) at $r=a=0.0529$ nm (V/nm)? ($ke=1.44$ V nm.)`], '', (1.44 * 5 * exp(-2)) / 0.0529 ** 2, [r`Muatan bersih di dalam $5e^{-2}=0.677$ dari $e$: $\frac{1.44\cdot0.677}{0.0529^2}=348$, seratus ribu kali medan tembus udara.`, r`The net charge inside is $5e^{-2}=0.677$ of $e$: $\frac{1.44\cdot0.677}{0.0529^2}=348$, a hundred thousand times the breakdown field of air.`])),
];

const MATTER = [
  exam('em-x-konduktor', 'em-konduktor', 35, ['Logam dan bayangannya', 'Metal and its images'],
    [r`Pakai $k=8.988\cdot10^9$. Dua bagian terakhir memakai bola yang sama: jari-jari 4 cm, dengan muatan 10 nC berjarak 10 cm dari pusatnya.`, r`Use $k=8.988\cdot10^9$. The last two parts share a sphere: radius 4 cm, with a 10 nC charge 10 cm from its centre.`], {},
    [r`Bola netral yang nggak dibumikan: tambahkan bayangan kedua di pusatnya supaya muatan totalnya nol.`, r`For a neutral, ungrounded sphere add a second image at its centre, so that its total charge is zero.`],
    part([r`Konduktor bermuatan total $+2$ nC punya rongga berisi muatan $+3$ nC. Muatan di permukaan luarnya (nC)?`, r`A conductor with a total charge of $+2$ nC has a cavity that holds a $+3$ nC charge. The charge on its outer surface (nC)?`], '', 5, [r`Dinding rongga $-3$, jadi luarnya $2+3$.`, r`The cavity wall has $-3$, so the outside has $2+3$.`], 0),
    part([r`Bola logam 6 cm bermuatan 8 nC dihubungkan kawat panjang ke bola netral 2 cm. Medan di permukaan bola **kecil** (V/m)?`, r`A 6 cm metal sphere with 8 nC is joined by a long wire to a neutral 2 cm sphere. The field at the surface of the **small** one (V/m)?`], '', (K * 2e-9) / 4e-4, [r`Muatannya terbagi 3 : 1, jadi 2 nC: $\frac{kQ}{R^2}=4.49\cdot10^4$.`, r`The charge splits 3 : 1, so 2 nC: $\frac{kQ}{R^2}=4.49\cdot10^4$.`]),
    part([r`Muatan 20 nC berada 5 cm di atas bidang yang dibumikan. Gayanya (µN)?`, r`A 20 nC charge is 5 cm above a grounded plane. The force on it (µN)?`], '', ((K * 4e-16) / 0.01) * 1e6, [r`$\frac{kq^2}{(2h)^2}=360$.`, r`$\frac{kq^2}{(2h)^2}=360$.`]),
    part([r`Bagian mana dari muatan induksi di bidang itu yang ada di dalam lingkaran berjari-jari 5 cm tepat di bawah muatannya?`, r`What fraction of the induced charge on that plane lies within a circle of radius 5 cm right below the charge?`], '', 1 - 1 / SQRT2, [r`$1-\frac h{\sqrt{h^2+s^2}}=1-\frac1{\sqrt2}=0.293$.`, r`$1-\frac h{\sqrt{h^2+s^2}}=1-\frac1{\sqrt2}=0.293$.`]),
    part([r`Gaya tarik kalau bolanya **dibumikan** (µN)?`, r`The attraction if the sphere is **grounded** (µN)?`], '', ((K * 4e-17) / 0.084 ** 2) * 1e6, [r`Bayangan $-4$ nC di $\frac{R^2}d=1.6$ cm dari pusat, jadi 8.4 cm dari muatan: $51.0$.`, r`An image of $-4$ nC at $\frac{R^2}d=1.6$ cm from the centre, 8.4 cm from the charge: $51.0$.`]),
    part([r`Gaya tarik kalau bolanya **netral dan terisolasi** (µN)?`, r`The attraction if the sphere is **neutral and isolated** (µN)?`], '', K * 4e-17 * (1 / 0.084 ** 2 - 1 / 0.01) * 1e6, [r`Tambahkan $+4$ nC di pusat: $51.0-36.0=15.0$. Masih tarik-menarik.`, r`Add $+4$ nC at the centre: $51.0-36.0=15.0$. Still an attraction.`])),

  exam('em-x-kapasitor', 'em-kapasitor', 35, ['Isi celahnya', 'Fill the gap'],
    [r`Pakai $\varepsilon_0=8.854\cdot10^{-12}$ F/m. Dua bagian pertama: pelat 100 cm² berjarak 2 mm, dengan bahan $\kappa=4$ sebanyak **separuh** celahnya.`, r`Use $\varepsilon_0=8.854\cdot10^{-12}$ F/m. The first two parts: plates of 100 cm², 2 mm apart, with $\kappa=4$ material filling **half** of the gap.`], {},
    [r`Tentukan dulu: medannya yang sama (paralel) atau muatannya yang sama (seri)?`, r`Decide first: is it the field that is shared (parallel) or the charge (series)?`],
    part([r`Bahannya mengisi separuh **luas** pelat. Kapasitansinya (pF)?`, r`The material fills half of the **area**. The capacitance (pF)?`], '', ((E0 * 0.01) / 0.002) * 2.5e12, [r`Paralel: $\frac{\varepsilon_0A}d\cdot\frac{4+1}2=44.3\cdot2.5=111$.`, r`Parallel: $\frac{\varepsilon_0A}d\cdot\frac{4+1}2=44.3\cdot2.5=111$.`]),
    part([r`Bahannya mengisi separuh **tebal** celah. Kapasitansinya (pF)?`, r`The material fills half of the **thickness**. The capacitance (pF)?`], '', ((E0 * 0.01) / 0.002) * 1.6e12, [r`Seri: $\frac{\varepsilon_0A}d\cdot\frac{2\kappa}{\kappa+1}=44.3\cdot1.6=70.8$.`, r`Series: $\frac{\varepsilon_0A}d\cdot\frac{2\kappa}{\kappa+1}=44.3\cdot1.6=70.8$.`]),
    part([r`Dua bola logam sepusat, 5 dan 6 cm. Kapasitansinya (pF)?`, r`Two concentric metal spheres, 5 and 6 cm. The capacitance (pF)?`], '', 4 * PI * E0 * 0.3e12, [r`$\frac{4\pi\varepsilon_0ab}{b-a}=33.4$.`, r`$\frac{4\pi\varepsilon_0ab}{b-a}=33.4$.`]),
    part([r`Gaya tarik terbesar yang bisa dicapai pelat 100 cm² di udara, dibatasi medan tembus 3 MV/m (N)?`, r`The largest attraction 100 cm² plates can reach in air, limited by the breakdown field of 3 MV/m (N)?`], '', 0.5 * E0 * 9e12 * 0.01, [r`$\frac12\varepsilon_0E^2A=0.398$. Itu sebabnya motor elektrostatik hanya masuk akal di skala mikron, tempat udara tahan medan lebih besar.`, r`$\frac12\varepsilon_0E^2A=0.398$. That is why electrostatic motors make sense only at the micron scale, where air withstands larger fields.`]),
    part([r`Satu bit DRAM: 10 fF pada 1.1 V. Berapa ribu elektron?`, r`One DRAM bit: 10 fF at 1.1 V. How many thousand electrons?`], '', 1.1e-14 / e / 1000, [r`$\frac{CV}e=6.87\cdot10^4$, jadi 68.7 ribu, dan bocor habis dalam sepersekian detik. Karena itu DRAM harus disegarkan terus.`, r`$\frac{CV}e=6.87\cdot10^4$, so 68.7 thousand, and they leak away in a fraction of a second. That is why DRAM must be refreshed.`]),
    part([r`Kapasitor 50 pF berisi penuh $\kappa=5$ diisi 100 V lalu dilepas dari baterai. Kerja untuk mencabut dielektriknya (µJ)?`, r`A 50 pF capacitor fully filled with $\kappa=5$ is charged to 100 V and disconnected. The work to pull out the dielectric (µJ)?`], '', 1, [r`$Q$ tetap: $U$ naik dari 0.25 ke $5\cdot0.25=1.25$.`, r`$Q$ is fixed: $U$ rises from 0.25 to $5\cdot0.25=1.25$.`])),

  exam('em-x-arus', 'em-arus', 35, ['Hambatan berbentuk aneh', 'Resistance of odd shapes'],
    [r`Tembaga: $\sigma=5.96\cdot10^7$ S/m, $n=8.5\cdot10^{28}$ m⁻³. $\varepsilon_0=8.854\cdot10^{-12}$ F/m.`, r`Copper: $\sigma=5.96\cdot10^7$ S/m, $n=8.5\cdot10^{28}$ m⁻³. $\varepsilon_0=8.854\cdot10^{-12}$ F/m.`], {},
    [r`Untuk kaca, pakai $RC=\rho\kappa\varepsilon_0$ yang nggak bergantung bentuk.`, r`For the glass use $RC=\rho\kappa\varepsilon_0$, which does not depend on the shape.`],
    part([r`Kerucut karbon terpotong ($\rho=3.5\cdot10^{-5}$ Ωm) sepanjang 10 cm, jari-jari ujungnya 1 dan 2 mm. Hambatannya?`, r`A truncated carbon cone ($\rho=3.5\cdot10^{-5}$ Ωm) is 10 cm long with end radii of 1 and 2 mm. Its resistance?`], 'Ω', 3.5e-6 / (PI * 2e-6), [r`$\int_0^L\frac{\rho\,dx}{\pi r(x)^2}=\frac{\rho L}{\pi ab}=0.557$.`, r`$\int_0^L\frac{\rho\,dx}{\pi r(x)^2}=\frac{\rho L}{\pi ab}=0.557$.`]),
    part([r`Elektron di tembaga melaju $1.57\cdot10^6$ m/s di antara tumbukan. Jarak bebas rata-ratanya menurut Drude (nm)?`, r`Electrons in copper move at $1.57\cdot10^6$ m/s between collisions. Their mean free path according to Drude (nm)?`], '', ((me * 5.96e7) / (8.5e28 * e * e)) * 1.57e15, [r`$\tau=\frac{m\sigma}{ne^2}=2.49\cdot10^{-14}$ s, jaraknya 39.1. Kabel chip yang lebih sempit dari itu hambatan jenisnya naik tajam.`, r`$\tau=\frac{m\sigma}{ne^2}=2.49\cdot10^{-14}$ s, a path of 39.1. Chip wires narrower than that become sharply more resistive.`]),
    part([r`Elektroda pembumian setengah bola berjari-jari 0.5 m di tanah 100 Ωm. Hambatannya?`, r`A half-sphere earth electrode of radius 0.5 m in soil of 100 Ωm. Its resistance?`], 'Ω', 100 / PI, [r`$\int_a^\infty\frac{\rho\,dr}{2\pi r^2}=\frac\rho{2\pi a}=31.8$.`, r`$\int_a^\infty\frac{\rho\,dr}{2\pi r^2}=\frac\rho{2\pi a}=31.8$.`]),
    part([r`Probe empat titik di lapisan 0.5 mm: 1 mA memberi 4.4 mV. Hambatan jenisnya (mΩ m)?`, r`A four-point probe on a 0.5 mm layer: 1 mA gives 4.4 mV. Its resistivity (mΩ m)?`], '', ((PI * 0.5e-3) / log(2)) * 4.4 * 1000, [r`$\frac{\pi t}{\ln2}\cdot\frac VI=4.53\cdot0.0005\cdot4.4=9.97\cdot10^{-3}$ Ωm.`, r`$\frac{\pi t}{\ln2}\cdot\frac VI=4.53\cdot0.0005\cdot4.4=9.97\cdot10^{-3}$ Ωm.`]),
    part([r`Kapasitor berisi kaca ($\kappa=6$, $\rho=10^{12}$ Ωm) dilepas dari baterai. Tegangannya jadi separuh setelah (s)?`, r`A capacitor filled with glass ($\kappa=6$, $\rho=10^{12}$ Ωm) is disconnected. Its voltage halves after (s)?`], 's', 6e12 * E0 * log(2), [r`$\rho\kappa\varepsilon_0\ln2=53.1\cdot0.693=36.8$, berapa pun ukurannya.`, r`$\rho\kappa\varepsilon_0\ln2=53.1\cdot0.693=36.8$, whatever its size.`]),
    part([r`Lapisan tipis berhambatan 100 Ω per persegi berbentuk cincin, jari-jari 1 dan 5 mm. Hambatan dari tepi dalam ke tepi luar?`, r`A thin film of 100 Ω per square is shaped as a ring, radii 1 and 5 mm. The resistance from the inner to the outer edge?`], 'Ω', (100 * log(5)) / (2 * PI), [r`$\int_a^b\frac{R_s\,dr}{2\pi r}=\frac{R_s}{2\pi}\ln5=25.6$.`, r`$\int_a^b\frac{R_s\,dr}{2\pi r}=\frac{R_s}{2\pi}\ln5=25.6$.`])),
];

const MAGNETS = [
  exam('em-x-biot', 'em-biot', 35, ['Kawat yang dibengkokkan', 'Bent wires'],
    [r`Dua bagian pertama: 5 A, jari-jari lengkungan 2 cm, medan ditanya di pusat lengkungan.`, r`The first two parts: 5 A, arcs of radius 2 cm, the field wanted at the centre of the arc.`], {},
    [r`Bagian lurus yang menunjuk ke pusat nggak menyumbang apa-apa. Cakram berputar adalah tumpukan cincin berarus.`, r`Straight parts that point at the centre contribute nothing. A spinning disc is a stack of current rings.`],
    part([r`Tiga perempat lingkaran, kedua ujungnya disambung kawat radial. Medannya (µT)?`, r`Three quarters of a circle, both ends connected to radial wires. The field (µT)?`], '', ((0.75 * U0 * 5) / 0.04) * 1e6, [r`$\frac34\cdot\frac{\mu_0I}{2R}=118$.`, r`$\frac34\cdot\frac{\mu_0I}{2R}=118$.`]),
    part([r`Jepit rambut: dua kawat sejajar panjang disambung setengah lingkaran. Medannya (µT)?`, r`A hairpin: two long parallel wires joined by a half circle. The field (µT)?`], '', ((U0 * 5) / 0.08 + (U0 * 5) / (2 * PI * 0.02)) * 1e6, [r`Setengah lingkaran 78.5, dua setengah kawat panjang $2\cdot\frac{\mu_0I}{4\pi R}=50$: total 129.`, r`The half circle gives 78.5, two half-infinite wires $2\cdot\frac{\mu_0I}{4\pi R}=50$: 129 in total.`]),
    part([r`Cakram berjari-jari 10 cm bermuatan 2 µC/m² berputar 1000 rad/s. Medan di pusatnya (pT)?`, r`A disc of radius 10 cm with 2 µC/m² spins at 1000 rad/s. The field at its centre (pT)?`], '', ((U0 * 2e-6 * 1000 * 0.1) / 2) * 1e12, [r`Cincin $dI=\sigma\omega s\,ds$ memberi $\frac{\mu_0dI}{2s}$: $B=\frac{\mu_0\sigma\omega R}2=126$.`, r`A ring $dI=\sigma\omega s\,ds$ gives $\frac{\mu_0dI}{2s}$: $B=\frac{\mu_0\sigma\omega R}2=126$.`]),
    part([r`Di jarak berapa di sumbu loop 10 cm medannya tinggal $\frac18$ dari yang di pusat (cm)?`, r`How far along the axis of a 10 cm loop is the field down to $\frac18$ of that at the centre (cm)?`], '', 10 * sqrt(3), [r`$\left(1+\frac{z^2}{R^2}\right)^{3/2}=8$: $z=\sqrt3R=17.3$.`, r`$\left(1+\frac{z^2}{R^2}\right)^{3/2}=8$: $z=\sqrt3R=17.3$.`]),
    part([r`Solenoida panjang 20 cm, jari-jari 5 cm, 2000 lilitan per meter, 1.5 A. Medan di tengahnya (mT)?`, r`A solenoid 20 cm long, 5 cm in radius, 2000 turns per metre, 1.5 A. The field at its middle (mT)?`], '', ((U0 * 3000 * 0.1) / sqrt(0.0125)) * 1000, [r`$\mu_0nI\cos\alpha=3.77\cdot0.894=3.37$. Rumus "sangat panjang" kelebihan 12%.`, r`$\mu_0nI\cos\alpha=3.77\cdot0.894=3.37$. The "very long" formula is 12% too large.`]),
    part([r`Medan bumi di kutub 62 µT. Momen dipolnya ($R=6371$ km), dalam $10^{22}$ A m²?`, r`The Earth's field at the pole is 62 µT. Its dipole moment ($R=6371$ km), in $10^{22}$ A m²?`], '', (62e-6 * 6.371e6 ** 3) / 2e-7 / 1e22, [r`$B=\frac{\mu_0}{4\pi}\cdot\frac{2m}{R^3}$: $m=\frac{BR^3}{2\cdot10^{-7}}=8.0\cdot10^{22}$.`, r`$B=\frac{\mu_0}{4\pi}\cdot\frac{2m}{R^3}$: $m=\frac{BR^3}{2\cdot10^{-7}}=8.0\cdot10^{22}$.`])),

  exam('em-x-ampere', 'em-ampere', 30, ['Arus yang terlingkupi', 'The current inside'],
    [r`Pakai $\mu_0=4\pi\cdot10^{-7}$. Dua bagian pertama: kawat berjari-jari 2 mm dengan 30 A yang merata.`, r`Use $\mu_0=4\pi\cdot10^{-7}$. The first two parts: a wire 2 mm in radius carrying 30 A evenly.`], {},
    [r`Untuk inti bercelah: $\frac B{\mu_0}\left(\frac\ell{\mu_r}+g\right)=NI$.`, r`For the core with a gap: $\frac B{\mu_0}\left(\frac\ell{\mu_r}+g\right)=NI$.`],
    part([r`Medan 1 mm dari sumbunya (mT)?`, r`The field 1 mm from its axis (mT)?`], '', 1.5, [r`$\frac{\mu_0Ir}{2\pi a^2}=1.5$.`, r`$\frac{\mu_0Ir}{2\pi a^2}=1.5$.`]),
    part([r`Di jarak berapa **di luar** kawat medannya sama besar dengan itu (mm)?`, r`At which distance **outside** the wire is the field equally strong (mm)?`], '', 4, [r`$\frac1r=\frac{1}{a^2}\cdot1$ mm: $r=\frac{a^2}{1}=4$.`, r`$\frac1r=\frac{1}{a^2}\cdot1$ mm: $r=\frac{a^2}{1}=4$.`]),
    part([r`Pipa berjari-jari 1 dan 2 mm membawa 12 A merata di dindingnya. Medan di 1.5 mm (mT)?`, r`A pipe with radii 1 and 2 mm carries 12 A evenly in its wall. The field at 1.5 mm (mT)?`], '', 2 / 3, [r`Terlingkupi $\frac{1.5^2-1}{4-1}\cdot12=5$ A: $\frac{2\cdot10^{-7}\cdot5}{0.0015}=0.667$.`, r`Enclosed: $\frac{1.5^2-1}{4-1}\cdot12=5$ A: $\frac{2\cdot10^{-7}\cdot5}{0.0015}=0.667$.`]),
    part([r`Toroida 400 lilitan berarus 3 A, penampangnya persegi panjang dari $r=5$ ke 8 cm dan setinggi 1 cm. Fluks lewat satu lilitan (µWb)?`, r`A toroid of 400 turns carries 3 A; its cross-section is a rectangle from $r=5$ to 8 cm, 1 cm high. The flux through one turn (µWb)?`], '', 2e-7 * 1200 * 0.01 * log(1.6) * 1e6, [r`$\int\frac{\mu_0NI}{2\pi r}h\,dr=\frac{\mu_0NIh}{2\pi}\ln1.6=1.13$.`, r`$\int\frac{\mu_0NI}{2\pi r}h\,dr=\frac{\mu_0NIh}{2\pi}\ln1.6=1.13$.`]),
    part([r`Inti 30 cm ($\mu_r=3000$) dengan celah 2 mm. Berapa ampere-lilitan untuk 0.8 T di celahnya?`, r`A 30 cm core ($\mu_r=3000$) with a 2 mm gap. How many ampere-turns for 0.8 T in the gap?`], '', (0.8 * 0.0021) / U0, [r`$\frac{0.8}{\mu_0}(0.0001+0.002)=1.34\cdot10^3$.`, r`$\frac{0.8}{\mu_0}(0.0001+0.002)=1.34\cdot10^3$.`]),
    part([r`Tekanan pada dinding solenoida 3 T (MPa)?`, r`The pressure on the wall of a 3 T solenoid (MPa)?`], '', 9 / (2 * U0) / 1e6, [r`$\frac{B^2}{2\mu_0}=3.58$.`, r`$\frac{B^2}{2\mu_0}=3.58$.`])),

  exam('em-x-gaya', 'em-gaya', 35, ['Muatan yang dibelokkan', 'Bending charges'],
    [r`Proton: $1.6726\cdot10^{-27}$ kg. $e=1.602\cdot10^{-19}$ C. Satuan massa atom $1.6605\cdot10^{-27}$ kg. Semua nggak relativistik.`, r`Proton: $1.6726\cdot10^{-27}$ kg. $e=1.602\cdot10^{-19}$ C. Atomic mass unit $1.6605\cdot10^{-27}$ kg. Everything is non-relativistic.`], {},
    [r`Tulis $p=qBR$, lalu $\frac{p^2}{2m}$ untuk energi.`, r`Write $p=qBR$, then $\frac{p^2}{2m}$ for the energy.`],
    part([r`Proton angin matahari, 400 km/s, di medan 50 µT. Jari-jari lintasannya (m)?`, r`A solar wind proton at 400 km/s in a 50 µT field. The radius of its path (m)?`], '', (mp * 4e5) / (e * 5e-5), [r`$\frac{mv}{eB}=83.5$, jauh lebih kecil dari bumi: medan bumi melindungi kita.`, r`$\frac{mv}{eB}=83.5$, far smaller than the Earth: its field shields us.`]),
    part([r`Siklotron 1.2 T berjari-jari 0.5 m. Energi proton terbesarnya (MeV)?`, r`A 1.2 T cyclotron of radius 0.5 m. The largest proton energy (MeV)?`], '', (e * 0.36) / (2 * mp) / 1e6, [r`$\frac{(eBR)^2}{2m}=17.2$.`, r`$\frac{(eBR)^2}{2m}=17.2$.`]),
    part([r`Frekuensi yang harus dipasang di siklotron itu (MHz)?`, r`The frequency that cyclotron needs (MHz)?`], '', (e * 1.2) / (2 * PI * mp) / 1e6, [r`$\frac{eB}{2\pi m}=18.3$, sama dari awal sampai akhir.`, r`$\frac{eB}{2\pi m}=18.3$, the same from beginning to end.`]),
    part([r`Lapisan 100 µm dialiri 5 mA di 0.3 T, tegangan Hall-nya 2.5 mV. Rapat pembawanya, dalam $10^{22}$ m⁻³?`, r`A 100 µm layer carries 5 mA in 0.3 T with a Hall voltage of 2.5 mV. Its carrier density, in $10^{22}$ m⁻³?`], '', 1.5e-3 / (e * 1e-4 * 2.5e-3) / 1e22, [r`$n=\frac{IB}{eV_Ht}=3.75\cdot10^{22}$.`, r`$n=\frac{IB}{eV_Ht}=3.75\cdot10^{22}$.`]),
    part([r`Ion ¹²C⁺ dan ¹⁴C⁺ dipercepat 1 kV lalu berputar setengah lingkaran di 0.1 T. Jarak jatuhnya di detektor (cm)?`, r`¹²C⁺ and ¹⁴C⁺ ions are accelerated by 1 kV and make a half turn in 0.1 T. How far apart do they land on the detector (cm)?`], '', 2 * 10 * (sqrt(14) - sqrt(12)) * sqrt((2 * 1.6605e-27 * 1000) / e) * 100, [r`$r=\frac1B\sqrt{\frac{2mV}e}$: 15.8 dan 17.0 cm. Selisih garis tengahnya 2.53.`, r`$r=\frac1B\sqrt{\frac{2mV}e}$: 15.8 and 17.0 cm. The diameters differ by 2.53.`]),
    part([r`Batang 20 g sepanjang 25 cm melayang di medan mendatar 0.4 T yang tegak lurus batangnya. Arusnya?`, r`A 20 g rod 25 cm long hovers in a horizontal 0.4 T field perpendicular to it. Its current?`], 'A', 1.96, [r`$IB\ell=mg$: $\frac{0.196}{0.1}$.`, r`$IB\ell=mg$: $\frac{0.196}{0.1}$.`])),
];

const WAVES = [
  exam('em-x-faraday', 'em-faraday', 40, ['Batang, rel, dan loop', 'Rods, rails and loops'],
    [r`Bagian ketiga sampai kelima memakai batang 0.1 kg di rel berjarak 0.5 m tanpa gesekan, di medan 0.8 T yang tegak lurus.`, r`Parts three to five use a 0.1 kg rod on frictionless rails 0.5 m apart, in a perpendicular 0.8 T field.`], {},
    [r`Dengan kapasitor, arusnya $C\frac{d(B\ell v)}{dt}$: gayanya sebanding percepatan, seperti tambahan massa.`, r`With a capacitor the current is $C\frac{d(B\ell v)}{dt}$: the force is proportional to the acceleration, like extra mass.`],
    part([r`Kumparan 100 lilitan, 5 cm², total 4 Ω, di medan 0.8 T dibalik $180°$. Muatan yang lewat (mC)?`, r`A coil of 100 turns, 5 cm², 4 Ω in all, is flipped by $180°$ in a 0.8 T field. The charge that passes (mC)?`], '', 20, [r`$\frac{2NBA}R=0.02$ C.`, r`$\frac{2NBA}R=0.02$ C.`]),
    part([r`Batang 0.5 m berputar di satu ujungnya dengan 40 rad/s, tegak lurus medan 0.6 T. Tegangan antara ujungnya?`, r`A 0.5 m rod turns about one end at 40 rad/s, perpendicular to a 0.6 T field. The voltage between its ends?`], 'V', 3, [r`$\int_0^\ell B\omega x\,dx=\frac12B\omega\ell^2$.`, r`$\int_0^\ell B\omega x\,dx=\frac12B\omega\ell^2$.`]),
    part([r`Rel ditutup 0.5 Ω, batang mulai dengan 4 m/s. Jarak totalnya sampai berhenti (m)?`, r`The rails are closed by 0.5 Ω and the rod starts at 4 m/s. How far does it go in all (m)?`], '', 1.25, [r`$v_0\frac{mR}{B^2\ell^2}=4\cdot\frac{0.05}{0.16}$.`, r`$v_0\frac{mR}{B^2\ell^2}=4\cdot\frac{0.05}{0.16}$.`]),
    part([r`Kapan lajunya tinggal separuh (s)?`, r`When has its speed halved (s)?`], 's', 0.3125 * log(2), [r`$\frac{mR}{B^2\ell^2}\ln2=0.217$.`, r`$\frac{mR}{B^2\ell^2}\ln2=0.217$.`]),
    part([r`Hambatannya diganti kapasitor 0.25 F dan batang ditarik 0.3 N dari diam. Percepatannya (m/s²)?`, r`The resistor is replaced by a 0.25 F capacitor and the rod is pulled with 0.3 N from rest. Its acceleration (m/s²)?`], '', 0.3 / 0.14, [r`$F=(m+CB^2\ell^2)a$: $\frac{0.3}{0.1+0.04}=2.14$, tetap.`, r`$F=(m+CB^2\ell^2)a$: $\frac{0.3}{0.1+0.04}=2.14$, constant.`]),
    part([r`Loop persegi 10 cm, 10 g, 0.02 Ω jatuh tegak, sisi bawahnya sudah di bawah batas medan 1 T. Kecepatan akhirnya selama sisi atasnya masih di dalam medan (m/s)?`, r`A square loop of 10 cm, 10 g, 0.02 Ω falls upright with its lower side already below the edge of a 1 T field. Its terminal speed while the upper side is still in the field (m/s)?`], '', 0.196, [r`$v=\frac{mgR}{B^2\ell^2}=\frac{0.098\cdot0.02}{0.01}$.`, r`$v=\frac{mgR}{B^2\ell^2}=\frac{0.098\cdot0.02}{0.01}$.`])),

  exam('em-x-induktansi', 'em-induktansi', 35, ['Dari geometri ke henry', 'From geometry to henries'],
    [r`Pakai $\mu_0=4\pi\cdot10^{-7}$ H/m.`, r`Use $\mu_0=4\pi\cdot10^{-7}$ H/m.`], {},
    [r`Dua kumparan seri: $L_1+L_2\pm2M$.`, r`Two coils in series: $L_1+L_2\pm2M$.`],
    part([r`Toroida udara 500 lilitan, jari-jari 4 sampai 6 cm, tinggi 2 cm. $L$ (mH)?`, r`An air toroid of 500 turns, radii 4 to 6 cm, 2 cm high. $L$ (mH)?`], '', 2e-7 * 2.5e5 * 0.02 * log(1.5) * 1000, [r`$\frac{\mu_0N^2h}{2\pi}\ln\frac ba=0.405$.`, r`$\frac{\mu_0N^2h}{2\pi}\ln\frac ba=0.405$.`]),
    part([r`Intinya diganti ferit $\mu_r=1000$ bercelah 1 mm. Dengan panjang rata-rata 31.4 cm dan luas 4 cm², $L$ (mH)?`, r`The core is replaced by ferrite, $\mu_r=1000$, with a 1 mm gap. With a mean length of 31.4 cm and an area of 4 cm², $L$ (mH)?`], '', ((U0 * 2.5e5 * 4e-4) / (0.314 / 1000 + 0.001)) * 1000, [r`$\frac{\mu_0N^2A}{\ell/\mu_r+g}=95.6$.`, r`$\frac{\mu_0N^2A}{\ell/\mu_r+g}=95.6$.`]),
    part([r`Energi magnet MRI 1.5 T dalam volume 0.3 m³ (kJ)?`, r`The energy of a 1.5 T MRI magnet in a volume of 0.3 m³ (kJ)?`], '', ((2.25 * 0.3) / (2 * U0)) / 1000, [r`$\frac{B^2}{2\mu_0}\cdot0.3=269$: energi mobil 1 ton di 83 km/jam.`, r`$\frac{B^2}{2\mu_0}\cdot0.3=269$: that of a 1 tonne car at 83 km/h.`]),
    part([r`Dua kawat sejajar berjari-jari 1 mm, sumbunya berjarak 10 mm, arusnya berlawanan. Induktansi per meter dari medan di antaranya (µH)?`, r`Two parallel wires of radius 1 mm, axes 10 mm apart, with opposite currents. The inductance per metre from the field between them (µH)?`], '', 0.4 * log(9), [r`$2\int_a^{d-a}\frac{\mu_0I}{2\pi r}dr$: $\frac{\mu_0}\pi\ln\frac{d-a}a=0.879$.`, r`$2\int_a^{d-a}\frac{\mu_0I}{2\pi r}dr$: $\frac{\mu_0}\pi\ln\frac{d-a}a=0.879$.`]),
    part([r`40 lilitan dililitkan di luar solenoida panjang (1500 lilitan per meter, jari-jari 2 cm). $M$ (µH)?`, r`40 turns are wound around a long solenoid (1500 turns per metre, 2 cm in radius). $M$ (µH)?`], '', U0 * 6e4 * PI * 4e-4 * 1e6, [r`$\mu_0nN\pi R^2=94.7$. Nggak masalah seberapa longgar lilitan luarnya.`, r`$\mu_0nN\pi R^2=94.7$. It does not matter how loose the outer turns are.`]),
    part([r`Dua kumparan seri memberi 9 mH searah dan 3 mH kalau salah satunya dibalik. $L_1=2$ mH. Koefisien koplingnya $\frac M{\sqrt{L_1L_2}}$?`, r`Two coils in series give 9 mH one way and 3 mH with one of them reversed. $L_1=2$ mH. The coupling coefficient $\frac M{\sqrt{L_1L_2}}$?`], '', 1.5 / sqrt(8), [r`$4M=6$, $L_1+L_2=6$: $M=1.5$, $L_2=4$, $\frac{1.5}{\sqrt8}=0.530$.`, r`$4M=6$, $L_1+L_2=6$: $M=1.5$, $L_2=4$, $\frac{1.5}{\sqrt8}=0.530$.`])),

  exam('em-x-maxwell', 'em-maxwell', 40, ['Di dalam celah kapasitor', 'Inside the gap of a capacitor'],
    [r`Empat bagian pertama: pelat lingkaran berjari-jari 6 cm berjarak 2 mm, diberi $200\sin\omega t$ V di 1 MHz.`, r`The first four parts: circular plates of 6 cm radius, 2 mm apart, driven with $200\sin\omega t$ V at 1 MHz.`], {},
    [r`$2\pi rB=\mu_0\varepsilon_0\pi r^2\dot E$ di dalam celah.`, r`$2\pi rB=\mu_0\varepsilon_0\pi r^2\dot E$ inside the gap.`],
    part([r`Puncak arus perpindahan totalnya?`, r`The peak total displacement current?`], 'A', ((E0 * PI * 0.0036) / 0.002) * 200 * 2e6 * PI, [r`$C=50.1$ pF, $\omega CV_0=0.0629$.`, r`$C=50.1$ pF, $\omega CV_0=0.0629$.`]),
    part([r`Puncak medan magnet di tepi pelat (µT)?`, r`The peak magnetic field at the edge of the plates (µT)?`], '', ((2e-7 * ((E0 * PI * 0.0036) / 0.002) * 200 * 2e6 * PI) / 0.06) * 1e6, [r`$\frac{\mu_0I}{2\pi R}=0.210$.`, r`$\frac{\mu_0I}{2\pi R}=0.210$.`]),
    part([r`Dan 2 cm dari sumbunya (µT)?`, r`And 2 cm from the axis (µT)?`], '', ((2e-7 * ((E0 * PI * 0.0036) / 0.002) * 200 * 2e6 * PI) / 0.18) * 1e6, [r`Sebanding $r$: sepertiganya, 0.0699.`, r`Proportional to $r$: a third, 0.0699.`]),
    part([r`Energi magnet puncak di celah dibagi energi listrik puncaknya, dikali $10^7$?`, r`The peak magnetic energy in the gap over the peak electric energy, times $10^7$?`], '', (((2e6 * PI * 0.06) / C) ** 2 / 8) * 1e7, [r`$\frac{\omega^2R^2}{8c^2}=1.98\cdot10^{-7}$. Sekecil itu sampai pelatnya sebesar panjang gelombang: itulah kenapa ia boleh disebut "kapasitor".`, r`$\frac{\omega^2R^2}{8c^2}=1.98\cdot10^{-7}$. It stays small until the plates are as large as a wavelength: that is why we may call it a "capacitor".`]),
    part([r`Medan di udara bersudut $60°$ dari normal kaca ($\kappa=5$, tanpa muatan bebas). Sudutnya di dalam kaca?`, r`The field in air makes $60°$ with the normal of a glass surface ($\kappa=5$, no free charge). Its angle inside the glass?`], '°', atan(5 * tan(60 * D)) / D, [r`$E_\parallel$ sama, $\kappa E_\perp$ sama: $\tan\theta_2=5\tan60°$, $83.4°$.`, r`$E_\parallel$ is equal and so is $\kappa E_\perp$: $\tan\theta_2=5\tan60°$, $83.4°$.`]),
    part([r`Tanah basah: $\sigma=0.01$ S/m, $\kappa=10$. Arus konduksi dibagi arus perpindahan di 1 MHz?`, r`Moist soil: $\sigma=0.01$ S/m, $\kappa=10$. Conduction current over displacement current at 1 MHz?`], '', 0.01 / (2e6 * PI * 10 * E0), [r`$\frac\sigma{\omega\kappa\varepsilon_0}=18.0$: konduktor untuk radio AM, tapi hampir isolator untuk radar.`, r`$\frac\sigma{\omega\kappa\varepsilon_0}=18.0$: a conductor for AM radio, yet almost an insulator for radar.`])),

  exam('em-x-gelombang', 'em-gelombang', 35, ['Cahaya yang mendorong', 'Light that pushes'],
    [r`$\mu_0c=376.7$ Ω, $c=2.998\cdot10^8$ m/s. Sinar matahari 1361 W/m², dan gravitasi matahari di sini $5.93\cdot10^{-3}$ m/s².`, r`$\mu_0c=376.7$ Ω, $c=2.998\cdot10^8$ m/s. Sunlight is 1361 W/m², and the Sun's gravity here is $5.93\cdot10^{-3}$ m/s².`], {},
    [r`Untuk debu: tekanan bekerja di $\pi a^2$, gravitasi di $\frac43\pi a^3\rho$.`, r`For the dust grain: pressure acts on $\pi a^2$, gravity on $\frac43\pi a^3\rho$.`],
    part([r`Wi-Fi 100 mW memancar merata ke segala arah. Amplitudo medannya 3 m dari sana (V/m)?`, r`A 100 mW Wi-Fi transmitter radiates evenly in all directions. The field amplitude 3 m away (V/m)?`], '', sqrt((2 * U0 * C * 0.1) / (36 * PI)), [r`$\bar S=\frac{0.1}{4\pi\cdot9}$, $E_0=\sqrt{2\mu_0c\bar S}=0.816$.`, r`$\bar S=\frac{0.1}{4\pi\cdot9}$, $E_0=\sqrt{2\mu_0c\bar S}=0.816$.`]),
    part([r`Penunjuk laser 5 mW dengan penampang 1 mm². Amplitudo medannya (V/m)?`, r`A 5 mW laser pointer with a beam of 1 mm². Its field amplitude (V/m)?`], '', sqrt(2 * U0 * C * 5000), [r`$\sqrt{2\cdot376.7\cdot5000}=1.94\cdot10^3$, lebih besar dari sinar matahari.`, r`$\sqrt{2\cdot376.7\cdot5000}=1.94\cdot10^3$, more than that of sunlight.`]),
    part([r`Gaya laser pemotong 1 kW di cermin (µN)?`, r`The force of a 1 kW cutting laser on a mirror (µN)?`], '', (2000 / C) * 1e6, [r`$\frac{2P}c=6.67$.`, r`$\frac{2P}c=6.67$.`]),
    part([r`Kedalaman kulit aluminium ($2.65\cdot10^{-8}$ Ωm) di 50 Hz (mm)?`, r`The skin depth of aluminium ($2.65\cdot10^{-8}$ Ωm) at 50 Hz (mm)?`], '', sqrt((2 * 2.65e-8) / (100 * PI * U0)) * 1000, [r`$\sqrt{\frac{2\rho}{\omega\mu_0}}=11.6$. Kabel jaringan yang jauh lebih tebal dari ini membuang bahan.`, r`$\sqrt{\frac{2\rho}{\omega\mu_0}}=11.6$. A power line much thicker than this wastes metal.`]),
    part([r`Seperempat panjang gelombang di PCB ($\kappa=4$) di 2.4 GHz (mm)?`, r`A quarter wavelength in a circuit board ($\kappa=4$) at 2.4 GHz (mm)?`], '', (C / (8 * 2.4e9)) * 1000, [r`$\frac{c}{4\sqrt\kappa f}=15.6$.`, r`$\frac{c}{4\sqrt\kappa f}=15.6$.`]),
    part([r`Jari-jari debu hitam (2000 kg/m³) yang tepat seimbang antara cahaya dan gravitasi matahari (µm)?`, r`The radius of a black dust grain (2000 kg/m³) for which sunlight just balances the Sun's gravity (µm)?`], '', ((3 * 1361) / (4 * C * 2000 * 5.93e-3)) * 1e6, [r`$\frac{\bar S}c\pi a^2=\frac43\pi a^3\rho g_\odot$: $a=0.287$. Yang lebih kecil terdorong pergi: itulah ekor debu komet.`, r`$\frac{\bar S}c\pi a^2=\frac43\pi a^3\rho g_\odot$: $a=0.287$. Smaller ones are blown away: that is a comet's dust tail.`])),

  exam('em-x-interferensi', 'em-interferensi', 35, ['Kisi, film, dan antena', 'Gratings, films and antennas'],
    [r`Semua gelombang jatuh tegak lurus kecuali disebut lain.`, r`All waves arrive head on unless stated otherwise.`], {},
    [r`Pantulan berbalik tanda hanya di batas menuju indeks yang lebih **besar**.`, r`A reflection flips sign only at a boundary towards a **larger** index.`],
    part([r`Kisi 500 garis per mm, 633 nm. Sudut orde kedua?`, r`A grating of 500 lines per mm, 633 nm. The angle of the second order?`], '°', asin(0.633) / D, [r`$\sin\theta=\frac{2\cdot633}{2000}$: $39.3°$.`, r`$\sin\theta=\frac{2\cdot633}{2000}$: $39.3°$.`]),
    part([r`Orde tertinggi yang terlihat di kisi itu?`, r`The highest order visible with that grating?`], '', 3, [r`$\frac{2000}{633}=3.16$.`, r`$\frac{2000}{633}=3.16$.`], 0),
    part([r`Celah tunggal 0.1 mm, 532 nm, layar 1.5 m. Lebar pita terang tengahnya (mm)?`, r`A single 0.1 mm slit, 532 nm, a screen at 1.5 m. The width of the central bright band (mm)?`], '', 15.96, [r`$\frac{2\lambda L}a=16.0$.`, r`$\frac{2\lambda L}a=16.0$.`]),
    part([r`Lapisan minyak ($n=1.45$) paling tipis di atas air ($1.33$) yang memantulkan 580 nm paling kuat (nm)?`, r`The thinnest film of oil ($n=1.45$) on water ($1.33$) that reflects 580 nm most strongly (nm)?`], '', 100, [r`Hanya pantulan atas yang berbalik tanda, jadi $2nt=\frac\lambda2$.`, r`Only the upper reflection flips sign, so $2nt=\frac\lambda2$.`]),
    part([r`Empat celah sempit, beda fase tetangga $60°$. Intensitasnya dibagi intensitas puncak?`, r`Four narrow slits with $60°$ of phase between neighbours. The intensity over that of the peak?`], '', 0.1875, [r`$\frac{\sin^2120°}{16\sin^230°}=\frac{0.75}{4}$.`, r`$\frac{\sin^2120°}{16\sin^230°}=\frac{0.75}{4}$.`]),
    part([r`Susunan antena berjarak $\frac\lambda2$. Beda fase tetangga untuk mengarahkan sinar ke $25°$?`, r`An antenna array with spacing $\frac\lambda2$. The phase step that steers the beam to $25°$?`], '°', 180 * sin(25 * D), [r`$\psi=\frac{2\pi d}\lambda\sin25°=180°\cdot0.423=76.1°$.`, r`$\psi=\frac{2\pi d}\lambda\sin25°=180°\cdot0.423=76.1°$.`])),
];

// The bouncing disc: χ = charge per volt, A = χV²/m and G = gd for 5 kV and 1 cm.
const chi = (E0 * PI * 1e-4) / 0.01; const [A, G] = [(chi * 2.5e7) / 1e-5, 0.098];
const up = sqrt((2 * 0.64 * A) / 0.36 + (2 * 0.64 * G) / 1.64); const top = sqrt(up * up + 2 * (A - G));
const down = 0.8 * top; const low = sqrt(down * down + 2 * (A + G));
const drop = Math.cbrt((3 * 0.072 * 0.001) / (4 * 9800));
const m0 = (PI / 6) * 0.005 ** 3 * 1.2e6; const touch = (6e-7 * m0 * m0) / 0.005 ** 4;

// The disc in the limit of high voltage (current = gammaV · V²) and at the voltage where it just stops.
const gammaV = chi * sqrt((chi * 1.8) / (2e-5 * 1e-4 * 0.2)); const AC = (0.36 / 1.64) * G; const VC = sqrt((AC * 1e-5) / chi);
const stopI = (2 * chi * VC) / (0.02 / sqrt(2 * (G - AC)) + 0.02 / sqrt(2 * (G + AC)));
const mDisc = 1.2e6 * PI * 1e-4 * 0.002; const lose = (3 * PI * (U0 * 100) ** 2) / (32 * 0.01 * 0.05 * 6.72e-3);

const OLYMPIAD = [
  exam('em-o-pingpong', 'em-kapasitor', 70, ['Bola pingpong listrik', 'Electric ping-pong'],
    [r`Dua pelat logam bundar yang mendatar dan sejajar punya jari-jari $R=10$ cm dan jarak $d=1.0$ cm. Pelat bawah dibumikan. Pelat atas dihubungkan ke sumber tegangan yang menjaganya di potensial $V$. Ruang di antara keduanya hampa.

Di tengah pelat bawah terletak sebuah cakram logam kecil yang tipis, dengan jari-jari $r=1.0$ cm dan massa $m=10$ mg. Cakram itu jauh lebih kecil dari pelatnya, dan tebalnya jauh lebih kecil dari $d$ dan $r$.

Selama menyentuh sebuah pelat cakram menjadi bagian dari pelat itu, dan mendapat muatan yang sebanding dengan tegangannya: $q=\chi V$. Kalau tegangannya cukup besar, cakram terangkat, terbang ke pelat atas, menabraknya, dan melepaskan muatannya. Di situ ia langsung mendapat muatan dengan tanda yang berlawanan, lalu didorong kembali ke bawah. Begitu seterusnya. Jadi cakram ini memindahkan muatan bolak-balik di antara kedua pelat, seperti bola pingpong, dan rangkaiannya dialiri arus rata-rata $I$.

Setiap tumbukan mengurangi laju cakram menjadi $\eta=0.8$ kali laju sebelumnya. Cakram selalu bergerak tegak dan tidak miring. Pemindahan muatan di setiap tumbukan sempurna dan seketika. Abaikan efek tepi pelat, dan abaikan pengaruh cakram pada medan di antara kedua pelat. Percepatan gravitasi $g=9.8$ m/s².`, r`Two round, horizontal, parallel metal plates have the radius $R=10$ cm and the distance $d=1.0$ cm. The lower plate is grounded. The upper plate is connected to a voltage source that keeps it at the potential $V$. The space between them is a vacuum.

At the centre of the lower plate lies a small, thin metal disc, with the radius $r=1.0$ cm and the mass $m=10$ mg. The disc is much smaller than the plates, and its thickness is much smaller than $d$ and $r$.

While it touches a plate, the disc is part of that plate, and takes on a charge proportional to the voltage: $q=\chi V$. If the voltage is large enough, the disc is lifted, flies to the upper plate, hits it, and gives off its charge. There it immediately receives a charge of the opposite sign, and is pushed down again. This goes on and on. So the disc carries charge back and forth between the plates, like a ping-pong ball, and a mean current $I$ flows in the circuit.

Every collision reduces the speed of the disc to $\eta=0.8$ times its previous value. The disc always moves vertically and does not tilt. The transfer of charge at each collision is complete and instantaneous. Neglect the edge effects of the plates, and the effect of the disc on the field between the plates. The acceleration of gravity is $g=9.8$ m/s².`],
    src('IPhO 2004, soal 1 (ditulis ulang, dengan angka)', 'https://martin.hi.is/raunvis/ipho_problems/ipho_2004_T1-S.pdf'),
    [r`Medan yang bekerja pada muatan di permukaan sebuah konduktor hanya **setengah** dari medan di luarnya, karena setengah yang lain berasal dari muatan itu sendiri. Setelah cakram terbang, medan penuh $\frac Vd$ bekerja padanya. Di keadaan tunak laju cakram setelah setiap pantulan di pelat bawah selalu sama. Tulis persamaan energi untuk perjalanan naik dan untuk perjalanan turun.`, r`The field that acts on the charge at the surface of a conductor is only **half** of the field outside it, because the other half comes from that charge itself. Once the disc is flying, the full field $\frac Vd$ acts on it. In the steady state the speed of the disc after every bounce on the lower plate is the same. Write the energy equation for the way up and for the way down.`],
    part([r`Cakram terletak di pelat bawah. Nyatakan $\chi$ dalam $r$ dan $d$. Berapa muatan cakram pada $V=3.0$ kV, dalam nC?`, r`The disc lies on the lower plate. Express $\chi$ in terms of $r$ and $d$. What is the charge of the disc at $V=3.0$ kV, in nC?`], '', chi * 3e12, [r`Cakram yang menempel hanyalah sebagian dari permukaan pelatnya, dengan luas $\pi r^2$. Medan di atasnya $E=\frac Vd$, dan rapat muatan di permukaan konduktor $\varepsilon_0E$. Jadi

$$q=\varepsilon_0\frac Vd\,\pi r^2\quad\Rightarrow\quad\chi=\frac{\varepsilon_0\pi r^2}d=2.78\times10^{-13}\text{ F}$$

Pada 3.0 kV muatannya $q=0.835$ nC.`, r`The attached disc is simply part of the surface of the plate, with the area $\pi r^2$. The field above it is $E=\frac Vd$, and the charge density on the surface of a conductor is $\varepsilon_0E$. So

$$q=\varepsilon_0\frac Vd\,\pi r^2\quad\Rightarrow\quad\chi=\frac{\varepsilon_0\pi r^2}d=2.78\times10^{-13}\text{ F}$$

At 3.0 kV the charge is $q=0.835$ nC.`]),
    part([r`Tegangannya dinaikkan pelan-pelan dari nol. Pada tegangan berapa, $V_{\text{th}}$, cakram yang diam mulai terangkat, dalam kV?`, r`The voltage is slowly raised from zero. At which voltage, $V_{\text{th}}$, does the resting disc begin to lift, in kV?`], '', sqrt((2e-5 * 9.8 * 0.01) / chi) / 1000, [r`Medan di permukaan cakram $\frac Vd$ di luar dan nol di dalam logam. Yang bekerja pada muatannya adalah rata-ratanya, $\frac V{2d}$. Cakram terangkat kalau gaya itu melebihi beratnya:

$$\frac12\,\chi V\cdot\frac Vd=mg\quad\Rightarrow\quad V_{\text{th}}=\sqrt{\frac{2mgd}\chi}=2.65\text{ kV}$$`, r`The field at the surface of the disc is $\frac Vd$ outside and zero inside the metal. What acts on the charge is the mean, $\frac V{2d}$. The disc is lifted if this force exceeds its weight:

$$\frac12\,\chi V\cdot\frac Vd=mg\quad\Rightarrow\quad V_{\text{th}}=\sqrt{\frac{2mgd}\chi}=2.65\text{ kV}$$`]),
    part([r`Pada $V=5.0$ kV cakram akhirnya bergerak dengan pola yang berulang. Lajunya tepat setelah memantul dari pelat **bawah** memenuhi $v_s^2=\alpha+\beta V^2$. Cari $\alpha$ dan $\beta$, lalu hitung $v_s$ dalam m/s.`, r`At $V=5.0$ kV the disc finally moves in a repeating pattern. Its speed just after bouncing off the **lower** plate satisfies $v_s^2=\alpha+\beta V^2$. Find $\alpha$ and $\beta$, then calculate $v_s$ in m/s.`], '', up, [r`Selama terbang gaya listriknya $\frac{qV}d$, jadi usahanya sepanjang $d$ adalah $qV=\chi V^2$. Tulis $A=\frac{\chi V^2}m$ dan $G=gd$.

**Naik.** Laju waktu tiba di atas: $v_a^2=v_s^2+2(A-G)$. Setelah memantul lajunya $\eta v_a$.

**Turun.** Sekarang gravitasi membantu: $v_b^2=\eta^2v_a^2+2(A+G)$. Setelah memantul di bawah lajunya $\eta v_b$, dan itu harus sama dengan $v_s$.

**Gabungkan.** $v_s^2=\eta^4\left[v_s^2+2(A-G)\right]+2\eta^2(A+G)$. Selesaikan untuk $v_s^2$, dan pakai $1-\eta^4=(1-\eta^2)(1+\eta^2)$:

$$v_s^2=\frac{2\eta^2}{1-\eta^2}\,A+\frac{2\eta^2}{1+\eta^2}\,G$$

Jadi $\alpha=\frac{2\eta^2}{1+\eta^2}gd$ dan $\beta=\frac{2\eta^2}{1-\eta^2}\cdot\frac\chi m$.

**Bilangannya.** Pada 5.0 kV $A=0.695$ dan $G=0.098$ m²/s², jadi $v_s^2=2.55$ dan $v_s=1.60$ m/s.`, r`While it flies, the electric force is $\frac{qV}d$, so its work over the distance $d$ is $qV=\chi V^2$. Write $A=\frac{\chi V^2}m$ and $G=gd$.

**Up.** The speed on arriving at the top: $v_a^2=v_s^2+2(A-G)$. After bouncing it is $\eta v_a$.

**Down.** Now gravity helps: $v_b^2=\eta^2v_a^2+2(A+G)$. After bouncing at the bottom the speed is $\eta v_b$, and this must equal $v_s$.

**Combine.** $v_s^2=\eta^4\left[v_s^2+2(A-G)\right]+2\eta^2(A+G)$. Solve for $v_s^2$, using $1-\eta^4=(1-\eta^2)(1+\eta^2)$:

$$v_s^2=\frac{2\eta^2}{1-\eta^2}\,A+\frac{2\eta^2}{1+\eta^2}\,G$$

So $\alpha=\frac{2\eta^2}{1+\eta^2}gd$ and $\beta=\frac{2\eta^2}{1-\eta^2}\cdot\frac\chi m$.

**The numbers.** At 5.0 kV $A=0.695$ and $G=0.098$ m²/s², so $v_s^2=2.55$ and $v_s=1.60$ m/s.`]),
    part([r`Berapa arus rata-rata yang dibawa cakram pada 5.0 kV, dalam µA?`, r`What mean current does the disc carry at 5.0 kV, in µA?`], '', ((2 * chi * 5000) / (0.02 / (up + top) + 0.02 / (down + low))) * 1e6, [r`Percepatannya tetap di setiap perjalanan, jadi laju rata-ratanya setengah dari jumlah laju awal dan laju akhir.

**Naik:** dari 1.60 ke 1.93 m/s, waktunya $\frac{2d}{1.60+1.93}=5.66$ ms.

**Turun:** dari $0.8\cdot1.93=1.55$ ke 2.00 m/s, waktunya $\frac{2d}{1.55+2.00}=5.64$ ms.

Di setiap putaran penuh $+q$ naik dan $-q$ turun, jadi yang berpindah $2q=2\cdot1.39$ nC $=2.78$ nC. Arusnya

$$I=\frac{2.78\text{ nC}}{11.3\text{ ms}}=0.246\text{ µA}$$`, r`The acceleration is constant on each way, so the mean speed is half the sum of the initial and the final speed.

**Up:** from 1.60 to 1.93 m/s, taking $\frac{2d}{1.60+1.93}=5.66$ ms.

**Down:** from $0.8\cdot1.93=1.55$ to 2.00 m/s, taking $\frac{2d}{1.55+2.00}=5.64$ ms.

In every full round $+q$ goes up and $-q$ comes down, so $2q=2\cdot1.39$ nC $=2.78$ nC is moved. The current is

$$I=\frac{2.78\text{ nC}}{11.3\text{ ms}}=0.246\text{ µA}$$`]),
    part([r`Setelah cakram bergerak, tegangannya diturunkan sangat pelan. Di bawah tegangan berapa, $V_c$, cakram berhenti membawa muatan, dalam volt?`, r`Once the disc is moving, the voltage is lowered very slowly. Below which voltage, $V_c$, does the disc stop carrying charge, in volts?`], '', sqrt((0.098 * 0.36 * 1e-5) / (1.64 * chi)), [r`Pada tegangan rendah gaya listrik waktu naik lebih kecil dari beratnya, jadi cakram melambat waktu naik. Ia masih sampai di atas selama $v_a^2\ge0$. Di batasnya $v_a=0$:

$$v_s^2+2(A-G)=0$$

Karena cakram lalu mulai turun dari keadaan diam, $v_s^2=\eta^2\cdot2(A+G)$. Gabungkan keduanya:

$$\eta^2(A+G)=G-A\quad\Rightarrow\quad A=\frac{1-\eta^2}{1+\eta^2}\,G=\frac{0.36}{1.64}\,G$$

$$V_c=\sqrt{\frac{1-\eta^2}{1+\eta^2}\cdot\frac{mgd}\chi}=879\text{ V}$$

Itu hanya sepertiga dari $V_{\text{th}}$. Di antara $V_c$ dan $V_{\text{th}}$ arusnya bergantung pada riwayatnya: cakram yang sudah bergerak terus bergerak, tetapi cakram yang diam tetap diam. Sifat ini disebut **histeresis**.`, r`At low voltage the electric force on the way up is smaller than the weight, so the disc slows down as it rises. It still reaches the top as long as $v_a^2\ge0$. At the limit $v_a=0$:

$$v_s^2+2(A-G)=0$$

As the disc then starts down from rest, $v_s^2=\eta^2\cdot2(A+G)$. Combine the two:

$$\eta^2(A+G)=G-A\quad\Rightarrow\quad A=\frac{1-\eta^2}{1+\eta^2}\,G=\frac{0.36}{1.64}\,G$$

$$V_c=\sqrt{\frac{1-\eta^2}{1+\eta^2}\cdot\frac{mgd}\chi}=879\text{ V}$$

This is only a third of $V_{\text{th}}$. Between $V_c$ and $V_{\text{th}}$ the current depends on the history: a disc that is moving keeps moving, but one at rest stays at rest. This property is called **hysteresis**.`]),
    part([r`Untuk tegangan yang sangat besar, $qV\gg mgd$, arusnya $I\approx\gamma V^2$. Nyatakan $\gamma$ dalam $m$, $\chi$, $d$, dan $\eta$. Berapa nilainya, dalam $10^{-15}$ A/V²?`, r`For a very large voltage, $qV\gg mgd$, the current is $I\approx\gamma V^2$. Express $\gamma$ in terms of $m$, $\chi$, $d$ and $\eta$. What is its value, in $10^{-15}$ A/V²?`], '', gammaV * 1e15, [r`Gravitasi bisa diabaikan, jadi perjalanan naik dan turun sama. Setelah memantul lajunya $v_s=\sqrt{\frac{2\eta^2A}{1-\eta^2}}$, dan waktu tiba $\frac{v_s}\eta$. Laju rata-ratanya

$$\frac{v_s}2\left(1+\frac1\eta\right)=\frac{1+\eta}2\sqrt{\frac{2A}{1-\eta^2}}=\sqrt{\frac{(1+\eta)A}{2(1-\eta)}}$$

Setiap perjalanan sepanjang $d$ memindahkan $q=\chi V$. Dengan $A=\frac{\chi V^2}m$:

$$I=\frac{\chi V}d\sqrt{\frac{(1+\eta)\chi V^2}{2(1-\eta)m}}\quad\Rightarrow\quad\gamma=\sqrt{\frac{1+\eta}{1-\eta}\cdot\frac{\chi^3}{2md^2}}$$

Nilainya $9.84\times10^{-15}$ A/V². Pada 5.0 kV ini memberi 0.246 µA, jadi di (d) gravitasi memang hampir tidak berpengaruh.`, r`Gravity can be neglected, so the ways up and down are alike. After a bounce the speed is $v_s=\sqrt{\frac{2\eta^2A}{1-\eta^2}}$, and on arrival it is $\frac{v_s}\eta$. The mean speed is

$$\frac{v_s}2\left(1+\frac1\eta\right)=\frac{1+\eta}2\sqrt{\frac{2A}{1-\eta^2}}=\sqrt{\frac{(1+\eta)A}{2(1-\eta)}}$$

Every trip over the distance $d$ moves $q=\chi V$. With $A=\frac{\chi V^2}m$:

$$I=\frac{\chi V}d\sqrt{\frac{(1+\eta)\chi V^2}{2(1-\eta)m}}\quad\Rightarrow\quad\gamma=\sqrt{\frac{1+\eta}{1-\eta}\cdot\frac{\chi^3}{2md^2}}$$

Its value is $9.84\times10^{-15}$ A/V². At 5.0 kV this gives 0.246 µA, so in (d) gravity hardly matters indeed.`]),
    part([r`Berapa arus $I_c$ tepat sebelum cakram berhenti, pada tegangan $V_c$ dari (e), dalam nA? Pakai hasil ini untuk menggambar arus terhadap tegangan waktu $V$ naik dari 0 ke $3V_{\text{th}}$ dan waktu turun kembali.`, r`What is the current $I_c$ just before the disc stops, at the voltage $V_c$ of (e), in nA? Use this result to draw the current against the voltage while $V$ rises from 0 to $3V_{\text{th}}$ and while it falls back.`], '', stopI * 1e9, [r`Di $V_c$ kita punya $A=0.0215$ dan $G=0.098$ m²/s².

**Naik:** dari $v_s=\sqrt{2(G-A)}=0.391$ m/s ke 0, waktunya $\frac{2d}{0.391}=51.1$ ms.

**Turun:** dari 0 ke $\sqrt{2(G+A)}=0.489$ m/s, waktunya $\frac{2d}{0.489}=40.9$ ms.

$$I_c=\frac{2\chi V_c}{92.0\text{ ms}}=\frac{0.489\text{ nC}}{92.0\text{ ms}}=5.31\text{ nA}$$

**Grafiknya.** Waktu $V$ naik, arusnya nol sampai $V_{\text{th}}=2.65$ kV. Di situ ia melompat ke sekitar $\gamma V_{\text{th}}^2=0.07$ µA, lalu naik seperti $\gamma V^2$. Waktu $V$ turun, arusnya mengikuti lengkungan yang sama, tetapi terus melewati $V_{\text{th}}$ sampai $V_c$. Di situ ia jatuh dari $I_c$ ke nol.`, r`At $V_c$ we have $A=0.0215$ and $G=0.098$ m²/s².

**Up:** from $v_s=\sqrt{2(G-A)}=0.391$ m/s to 0, taking $\frac{2d}{0.391}=51.1$ ms.

**Down:** from 0 to $\sqrt{2(G+A)}=0.489$ m/s, taking $\frac{2d}{0.489}=40.9$ ms.

$$I_c=\frac{2\chi V_c}{92.0\text{ ms}}=\frac{0.489\text{ nC}}{92.0\text{ ms}}=5.31\text{ nA}$$

**The graph.** While $V$ rises, the current is zero up to $V_{\text{th}}=2.65$ kV. There it jumps to about $\gamma V_{\text{th}}^2=0.07$ µA, and then rises like $\gamma V^2$. While $V$ falls, the current follows the same curve, but goes on past $V_{\text{th}}$ down to $V_c$. There it drops from $I_c$ to zero.`]),
    part([r`Sekarang cakramnya dikeluarkan. Berapa gaya listrik di antara kedua pelat pada $V=3.0$ kV, dalam mN?`, r`Now the disc is taken out. What is the electric force between the two plates at $V=3.0$ kV, in mN?`], '', (E0 * PI * 0.01 * 9e6) / 2e-4 * 1000, [r`Setiap pelat bermuatan $Q=\varepsilon_0\frac Vd\pi R^2$. Muatan itu berada di dalam medan pelat **yang lain**, yaitu setengah dari medan seluruhnya:

$$F=Q\cdot\frac V{2d}=\frac{\varepsilon_0\pi R^2V^2}{2d^2}=12.5\text{ mN}$$

Alasan yang sama dipakai di (b) untuk cakramnya.`, r`Each plate has the charge $Q=\varepsilon_0\frac Vd\pi R^2$. This charge is in the field of the **other** plate, which is half of the whole field:

$$F=Q\cdot\frac V{2d}=\frac{\varepsilon_0\pi R^2V^2}{2d^2}=12.5\text{ mN}$$

The same reasoning was used in (b) for the disc.`])),

  exam('em-o-gelembung', 'em-konduktor', 60, ['Gelembung sabun bermuatan', 'A charged soap bubble'],
    [r`Sebuah gelembung sabun berbentuk bola punya jari-jari $R_0=1.50$ cm. Lapisan sabunnya setebal $t=100$ nm, jauh lebih tipis dari jari-jarinya, dan rapat massanya $\rho_s=1000$ kg/m³. Tegangan permukaan air sabun $\gamma=0.0250$ N/m. Itu berarti: untuk menambah luas permukaan antara sabun dan udara sebesar $dA$ diperlukan energi $\gamma\,dA$. Sebuah gelembung punya **dua** permukaan seperti itu, di dalam dan di luar.

Udara di luar punya tekanan $P_a=1.013\times10^5$ Pa, rapat massa $\rho_a=1.30$ kg/m³, dan suhu $T_a=300$ K. Kecuali disebut lain, udara di dalam punya suhu yang sama.

Mulai bagian (b) gelembungnya diberi muatan listrik $q$ yang tersebar merata di permukaannya. Lapisan sabun itu menghantarkan listrik. Suhunya tetap waktu muatannya ditambahkan. Pakai $\varepsilon_0=8.85\times10^{-12}$ F/m dan $g=9.8$ m/s².`, r`A spherical soap bubble has the radius $R_0=1.50$ cm. Its film of soap is $t=100$ nm thick, much thinner than the radius, and has the density $\rho_s=1000$ kg/m³. The surface tension of the soapy water is $\gamma=0.0250$ N/m. This means: enlarging the surface between soap and air by $dA$ takes the energy $\gamma\,dA$. A bubble has **two** such surfaces, one inside and one outside.

The air outside has the pressure $P_a=1.013\times10^5$ Pa, the density $\rho_a=1.30$ kg/m³ and the temperature $T_a=300$ K. Unless stated otherwise, the air inside has the same temperature.

From part (b) on, the bubble is given an electric charge $q$ spread evenly over its surface. The film conducts electricity. The temperature stays constant while the charge is added. Use $\varepsilon_0=8.85\times10^{-12}$ F/m and $g=9.8$ m/s².`],
    src('IPhO 2011, soal 2 (ditulis ulang, jari-jari diganti; (b), (c), dan (f) ditambahkan)', 'https://noic.com.br/wp-content/uploads/2023/05/IPhO-2011-Sol.pdf'),
    [r`Bayangkan jari-jarinya bertambah sedikit, dan samakan usaha tekanannya dengan pertambahan energi permukaan. Muatan di sebuah konduktor mendorong permukaannya keluar dengan tekanan $\frac{\sigma^2}{2\varepsilon_0}$, dengan $\sigma$ rapat muatannya. Untuk pertambahan jari-jari: jumlah dan suhu udara di dalam tetap, jadi $PR^3$ tetap.`, r`Imagine the radius growing slightly, and set the work of the pressure equal to the increase in surface energy. Charge on a conductor pushes its surface outwards with the pressure $\frac{\sigma^2}{2\varepsilon_0}$, with $\sigma$ the charge density. For the growth of the radius: the amount and the temperature of the air inside are constant, so $PR^3$ is constant.`],
    part([r`Berapa Pa tekanan di dalam gelembung yang tidak bermuatan lebih besar dari tekanan di luar? Berapa besar pengaruhnya pada perbandingan $\frac{\rho_iT_i}{\rho_aT_a}$, dengan $\rho_i$ dan $T_i$ rapat massa dan suhu udara di dalam?`, r`By how many Pa is the pressure inside the uncharged bubble larger than outside? How much does this affect the ratio $\frac{\rho_iT_i}{\rho_aT_a}$, with $\rho_i$ and $T_i$ the density and temperature of the air inside?`], '', 0.1 / 0.015, [r`**Kelebihan tekanannya.** Kalau jari-jarinya bertambah $dR$, luas kedua permukaan bersama-sama bertambah $2\cdot8\pi R\,dR$. Usaha dari kelebihan tekanan $\Delta P$ adalah $\Delta P\cdot4\pi R^2dR$. Samakan:

$$\Delta P\cdot4\pi R^2=16\pi R\gamma\quad\Rightarrow\quad\Delta P=\frac{4\gamma}{R_0}=6.67\text{ Pa}$$

**Perbandingannya.** Untuk gas ideal $\rho T$ sebanding dengan tekanannya, jadi

$$\frac{\rho_iT_i}{\rho_aT_a}=1+\frac{4\gamma}{R_0P_a}=1+6.6\times10^{-5}$$

Untuk soal ini tegangan permukaan boleh diabaikan dibandingkan dengan tekanan udara.`, r`**The excess pressure.** If the radius grows by $dR$, the area of the two surfaces together grows by $2\cdot8\pi R\,dR$. The work of the excess pressure $\Delta P$ is $\Delta P\cdot4\pi R^2dR$. Set them equal:

$$\Delta P\cdot4\pi R^2=16\pi R\gamma\quad\Rightarrow\quad\Delta P=\frac{4\gamma}{R_0}=6.67\text{ Pa}$$

**The ratio.** For an ideal gas $\rho T$ is proportional to the pressure, so

$$\frac{\rho_iT_i}{\rho_aT_a}=1+\frac{4\gamma}{R_0P_a}=1+6.6\times10^{-5}$$

For this problem surface tension may be neglected compared with the pressure of the air.`]),
    part([r`Gelembung diberi muatan 40 nC. Berapa tekanan listrik yang mendorong permukaannya ke luar, dalam Pa?`, r`The bubble is given a charge of 40 nC. What electric pressure pushes its surface outwards, in Pa?`], '', (4e-8 / (4 * PI * 2.25e-4)) ** 2 / (2 * E0), [r`Medan tepat di luar permukaan $\frac\sigma{\varepsilon_0}$, dan di dalam nol. Muatan di permukaan merasakan rata-ratanya, $\frac\sigma{2\varepsilon_0}$, jadi tekanannya $\sigma\cdot\frac\sigma{2\varepsilon_0}$.

Rapat muatannya $\sigma=\frac q{4\pi R_0^2}=14.1$ µC/m². Jadi

$$\frac{\sigma^2}{2\varepsilon_0}=\frac{q^2}{32\pi^2\varepsilon_0R_0^4}=11.3\text{ Pa}$$`, r`The field just outside the surface is $\frac\sigma{\varepsilon_0}$, and inside it is zero. The charge on the surface feels the mean, $\frac\sigma{2\varepsilon_0}$, so the pressure is $\sigma\cdot\frac\sigma{2\varepsilon_0}$.

The charge density is $\sigma=\frac q{4\pi R_0^2}=14.1$ µC/m². So

$$\frac{\sigma^2}{2\varepsilon_0}=\frac{q^2}{32\pi^2\varepsilon_0R_0^4}=11.3\text{ Pa}$$`]),
    part([r`Pada muatan berapa tekanan udara di dalam gelembung sama dengan di luar, dalam nC? Anggap jari-jarinya tetap $R_0$.`, r`At which charge is the pressure of the air inside the bubble equal to that outside, in nC? Take the radius to stay $R_0$.`], '', 4 * PI * 2.25e-4 * sqrt((2 * E0 * 0.1) / 0.015) * 1e9, [r`Tegangan permukaan menarik lapisan sabun ke dalam dengan $\frac{4\gamma}{R_0}$, dan muatannya mendorong ke luar dengan $\frac{\sigma^2}{2\varepsilon_0}$. Tekanan di dalam dan di luar sama kalau keduanya saling mengimbangi:

$$\frac{\sigma^2}{2\varepsilon_0}=\frac{4\gamma}{R_0}\quad\Rightarrow\quad q=4\pi R_0^2\sqrt{\frac{8\varepsilon_0\gamma}{R_0}}=30.7\text{ nC}$$`, r`Surface tension pulls the film inwards with $\frac{4\gamma}{R_0}$, and the charge pushes outwards with $\frac{\sigma^2}{2\varepsilon_0}$. The pressures inside and outside are equal if the two balance:

$$\frac{\sigma^2}{2\varepsilon_0}=\frac{4\gamma}{R_0}\quad\Rightarrow\quad q=4\pi R_0^2\sqrt{\frac{8\varepsilon_0\gamma}{R_0}}=30.7\text{ nC}$$`]),
    part([r`Tulis persamaan untuk jari-jari baru $R_1$ setelah gelembung diberi muatan $q$. Lalu cari pertambahannya, $\Delta R=R_1-R_0$, untuk $\Delta R\ll R_0$. Berapa µm untuk 40 nC?`, r`Write an equation for the new radius $R_1$ after the bubble is given the charge $q$. Then find its growth, $\Delta R=R_1-R_0$, for $\Delta R\ll R_0$. How many µm is it for 40 nC?`], '', (((4e-8 / (4 * PI * 2.25e-4)) ** 2 / (2 * E0) / 3.039e5) * 0.015) * 1e6, [r`**Persamaan lengkapnya.** Sebelumnya tekanan di dalam $P_a+\frac{4\gamma}{R_0}$, dan sesudahnya $P_a+\frac{4\gamma}{R_1}-\frac{q^2}{32\pi^2\varepsilon_0R_1^4}$. Karena $PR^3$ tetap:

$$\left(P_a+\frac{4\gamma}{R_1}-\frac{q^2}{32\pi^2\varepsilon_0R_1^4}\right)R_1^3=\left(P_a+\frac{4\gamma}{R_0}\right)R_0^3$$

**Pendekatannya.** Suku dengan $\gamma$ sangat kecil terhadap $P_a$, dan hampir sama di kedua sisi. Pakai $R_1^3\approx R_0^3\left(1+\frac{3\Delta R}{R_0}\right)$:

$$3P_a\frac{\Delta R}{R_0}=\frac{q^2}{32\pi^2\varepsilon_0R_0^4}\quad\Rightarrow\quad\Delta R=\frac{q^2}{96\pi^2\varepsilon_0R_0^3P_a}$$

Untuk 40 nC hasilnya $\frac{11.3}{3\cdot1.013\times10^5}\cdot1.5\text{ cm}=0.558$ µm. Yang menahan gelembung supaya tidak membesar terutama udara di sekitarnya, bukan lapisan sabunnya.`, r`**The full equation.** Before, the pressure inside is $P_a+\frac{4\gamma}{R_0}$, and afterwards $P_a+\frac{4\gamma}{R_1}-\frac{q^2}{32\pi^2\varepsilon_0R_1^4}$. As $PR^3$ is constant:

$$\left(P_a+\frac{4\gamma}{R_1}-\frac{q^2}{32\pi^2\varepsilon_0R_1^4}\right)R_1^3=\left(P_a+\frac{4\gamma}{R_0}\right)R_0^3$$

**The approximation.** The terms with $\gamma$ are very small compared with $P_a$, and almost equal on the two sides. Use $R_1^3\approx R_0^3\left(1+\frac{3\Delta R}{R_0}\right)$:

$$3P_a\frac{\Delta R}{R_0}=\frac{q^2}{32\pi^2\varepsilon_0R_0^4}\quad\Rightarrow\quad\Delta R=\frac{q^2}{96\pi^2\varepsilon_0R_0^3P_a}$$

For 40 nC the result is $\frac{11.3}{3\cdot1.013\times10^5}\cdot1.5\text{ cm}=0.558$ µm. What keeps the bubble from growing is mainly the air around it, not the film of soap.`]),
    part([r`Berapa muatan yang diperlukan supaya gelembung melayang diam di udara yang tenang, dalam nC? Sebelum dimuati rapat massa udara di dalam $\rho_a$.`, r`What charge is needed for the bubble to float motionless in still air, in nC? Before charging the density of the air inside is $\rho_a$.`], '', sqrt(96 * PI * PI * E0 * 0.015 ** 3 * 1.013e5 * (1e-4 / 1.3)) * 1e9, [r`**Gaya yang diperlukan.** Udara di dalam tetap sama banyak, jadi beratnya tetap sama dengan berat udara di volume semula. Pertambahan volumenya, $4\pi R_0^2\Delta R$, memindahkan udara tambahan. Gaya angkat dari udara itu harus menahan berat lapisan sabunnya:

$$\rho_a\cdot4\pi R_0^2\,\Delta R=\rho_s\cdot4\pi R_0^2\,t\quad\Rightarrow\quad\Delta R=\frac{\rho_s}{\rho_a}t=76.9\text{ µm}$$

**Muatannya.** Masukkan ke hasil (d):

$$q=\sqrt{\frac{96\pi^2\varepsilon_0R_0^3P_a\,\rho_st}{\rho_a}}=470\text{ nC}$$`, r`**The force needed.** The amount of air inside stays the same, so its weight still equals that of the air in the original volume. The added volume, $4\pi R_0^2\Delta R$, displaces additional air. The lift from this air must carry the weight of the film:

$$\rho_a\cdot4\pi R_0^2\,\Delta R=\rho_s\cdot4\pi R_0^2\,t\quad\Rightarrow\quad\Delta R=\frac{\rho_s}{\rho_a}t=76.9\text{ µm}$$

**The charge.** Insert this into the result of (d):

$$q=\sqrt{\frac{96\pi^2\varepsilon_0R_0^3P_a\,\rho_st}{\rho_a}}=470\text{ nC}$$`]),
    part([r`Udara mulai menghantarkan listrik di medan sekitar 3 MV/m. Berapa kali lebih besar medan di permukaan gelembung di (e)?`, r`Air begins to conduct electricity in a field of about 3 MV/m. How many times larger is the field at the surface of the bubble in (e)?`], '', sqrt(96 * PI * PI * E0 * 0.015 ** 3 * 1.013e5 * (1e-4 / 1.3)) / (4 * PI * E0 * 2.25e-4) / 3e6, [r`Medan di permukaannya

$$E=\frac q{4\pi\varepsilon_0R_0^2}=1.88\times10^7\text{ V/m}$$

Itu 6.25 kali 3 MV/m. Jadi di udara biasa gelembung kehilangan muatannya jauh sebelum bisa melayang. Soal aslinya tidak membahas batas ini.`, r`The field at its surface is

$$E=\frac q{4\pi\varepsilon_0R_0^2}=1.88\times10^7\text{ V/m}$$

This is 6.25 times 3 MV/m. So in ordinary air the bubble loses its charge long before it can float. The original problem does not discuss this limit.`]),
    part([r`Ada cara lain untuk melayang tanpa muatan: isi gelembung dengan udara yang lebih hangat. Berapa K suhu udara di dalamnya paling sedikit, supaya gelembung yang berjari-jari $R_0$ melayang di udara yang tenang?`, r`There is another way to float, without charge: fill the bubble with warmer air. What must be the temperature of the air inside at least, in K, for a bubble of radius $R_0$ to float in still air?`], '', (300 * 1.3 * (1 + 0.1 / 0.015 / 1.013e5)) / (1.3 - 0.02), [r`**Rapat massanya.** Berat udara di dalam ditambah berat lapisan sabun harus sama dengan berat udara yang dipindahkan:

$$\frac43\pi R_0^3\rho_i+4\pi R_0^2t\rho_s=\frac43\pi R_0^3\rho_a\quad\Rightarrow\quad\rho_i=\rho_a-\frac{3\rho_st}{R_0}=1.28\text{ kg/m}^3$$

**Suhunya.** Dari perbandingan di (a):

$$T_i=T_a\,\frac{\rho_a}{\rho_i}\left(1+\frac{4\gamma}{R_0P_a}\right)=300\cdot\frac{1.30}{1.28}=304.7\text{ K}$$

Kurang dari lima derajat lebih hangat sudah cukup. Napas manusia lebih hangat dari itu, jadi gelembung yang baru ditiup sering naik dulu.`, r`**The density.** The weight of the air inside plus the weight of the film must equal the weight of the air displaced:

$$\frac43\pi R_0^3\rho_i+4\pi R_0^2t\rho_s=\frac43\pi R_0^3\rho_a\quad\Rightarrow\quad\rho_i=\rho_a-\frac{3\rho_st}{R_0}=1.28\text{ kg/m}^3$$

**The temperature.** From the ratio in (a):

$$T_i=T_a\,\frac{\rho_a}{\rho_i}\left(1+\frac{4\gamma}{R_0P_a}\right)=300\cdot\frac{1.30}{1.28}=304.7\text{ K}$$

Less than five degrees warmer is already enough. Human breath is warmer than that, so a freshly blown bubble often rises at first.`], 0.002),
    part([r`Setelah udara di dalam mendingin ke suhu $T_a$, gelembung yang tidak bermuatan itu jatuh. Berapa m/s kecepatan angin ke atas yang menahannya di tempat? Untuk bola yang lambat gaya gesek udaranya $6\pi\eta R_0u$ (hukum Stokes), dengan viskositas udara $\eta=1.8\times10^{-5}$ kg/(m s).`, r`Once the air inside has cooled to $T_a$, the uncharged bubble falls. What upward wind speed holds it in place, in m/s? For a slow sphere the drag of the air is $6\pi\eta R_0u$ (Stokes's law), with the viscosity of air $\eta=1.8\times10^{-5}$ kg/(m s).`], 'm/s', (4 * 1000 * 0.015 * 1e-7 * 9.8) / (6 * 1.8e-5), [r`Berat udara di dalam hampir sama dengan gaya angkatnya, jadi yang tersisa berat lapisan sabun:

$$6\pi\eta R_0u=4\pi R_0^2t\rho_sg\quad\Rightarrow\quad u=\frac{2\rho_sR_0tg}{3\eta}=0.544\text{ m/s}$$

Tekanan di dalam yang sedikit lebih tinggi membuat udara di dalam sedikit lebih berat, tetapi itu hanya mengubah hasilnya 0.4%.`, r`The weight of the air inside almost equals the lift, so the weight of the film is left:

$$6\pi\eta R_0u=4\pi R_0^2t\rho_sg\quad\Rightarrow\quad u=\frac{2\rho_sR_0tg}{3\eta}=0.544\text{ m/s}$$

The slightly higher pressure inside makes the air inside a little heavier, but this changes the result by only 0.4%.`])),

  exam('em-o-kelvin', 'em-potensial', 60, ['Badai petir dari keran', 'A thunderstorm from a tap'],
    [r`Lord Kelvin menemukan alat sederhana yang membuat tegangan ribuan volt hanya dari air yang menetes. Alat itu dipelajari di sini dalam dua langkah.

**Satu pipa.** Air menetes pelan dari ujung sebuah pipa logam tegak dengan garis tengah dalam $d=1.0$ mm. Setetes air yang hampir berbentuk bola tergantung di ujungnya dan membesar, sampai beratnya melepaskannya. Tetesnya jauh lebih besar dari garis tengah pipanya. Air menghantarkan listrik. Tegangan permukaannya $\sigma=0.072$ N/m, dan rapat massanya $\rho=1000$ kg/m³. Dua bagian permukaan yang dipisahkan oleh garis sepanjang $l$ saling menarik dengan gaya $\sigma l$.

**Dua pipa.** Sekarang ada dua pipa seperti itu, yang keduanya dibumikan. Setiap ujung pipa berada di tengah sebuah cincin logam berbentuk tabung, dan tetesnya jatuh melalui cincin itu ke sebuah mangkuk logam. Setiap cincin dihubungkan dengan kabel ke mangkuk di **seberang**nya. Misalkan satu cincin kebetulan sedikit positif. Lalu tetes di dalamnya mendapat muatan negatif, dan membawanya ke mangkuk di bawahnya. Mangkuk itu terhubung ke cincin yang lain, yang menjadi negatif, dan membuat tetesnya positif. Tetes itu jatuh ke mangkuk yang terhubung ke cincin pertama. Jadi ketidakseimbangan yang kecil memperkuat dirinya sendiri.

Setiap pasang cincin dan mangkuk punya kapasitansi $C=20$ pF terhadap tanah, dan setiap pipa memberi $n=2$ tetes per detik. Kedua pasang selalu punya potensial yang sama besar dengan tanda yang berlawanan, $+U$ dan $-U$. Cincinnya jauh lebih tinggi dari garis tengahnya, dan garis tengah itu jauh lebih besar dari tetesnya. Karena itu di sekitar tetes potensial yang disebabkan cincin adalah $U$. Tetes jatuh $H=30$ cm dari pipa ke mangkuk. Pakai $g=9.8$ m/s².`, r`Lord Kelvin invented a simple device that makes thousands of volts from nothing but dripping water. It is studied here in two steps.

**One pipe.** Water drips slowly from the end of a vertical metal pipe with the inner diameter $d=1.0$ mm. A drop of water, almost a sphere, hangs from the end and grows until its weight detaches it. The drop is much larger than the diameter of the pipe. Water conducts electricity. Its surface tension is $\sigma=0.072$ N/m, and its density is $\rho=1000$ kg/m³. Two parts of a surface separated by a line of length $l$ pull on each other with the force $\sigma l$.

**Two pipes.** Now there are two such pipes, both grounded. The end of each pipe is at the centre of a metal ring in the shape of a tube, and its drops fall through this ring into a metal bowl. Each ring is wired to the bowl on the **opposite** side. Suppose that one ring happens to be slightly positive. Then a drop inside it receives a negative charge, and carries it to the bowl below. This bowl is connected to the other ring, which becomes negative, and makes its drops positive. These fall into the bowl connected to the first ring. So a small imbalance amplifies itself.

Every pair of ring and bowl has the capacitance $C=20$ pF to ground, and each pipe gives $n=2$ drops per second. The two pairs always have potentials of the same size and opposite sign, $+U$ and $-U$. The rings are much taller than their diameter, and this diameter is much larger than the drops. So around the drop the potential caused by the ring is $U$. The drops fall $H=30$ cm from the pipe to the bowl. Use $g=9.8$ m/s².`],
    src('IPhO 2012, soal T2 (ditulis ulang, dengan angka)', 'https://noic.com.br/wp-content/uploads/2023/05/IPhO-2012-Ingles.pdf'),
    [r`Tetes lepas kalau beratnya sama dengan gaya tegangan permukaan di sepanjang keliling pipa, $\pi d\sigma$. Tetes yang masih menempel di pipa punya potensial nol, padahal ia berada di dalam cincin dengan potensial $U$. Jadi muatannya sendiri harus menyumbang $-U$.`, r`A drop detaches when its weight equals the force of surface tension along the circumference of the pipe, $\pi d\sigma$. A drop still attached to the pipe is at zero potential, although it is inside a ring at the potential $U$. So its own charge must contribute $-U$.`],
    part([r`Berapa jari-jari tetes $r$ tepat sebelum lepas dari pipanya, dalam mm?`, r`What is the radius $r$ of a drop just before it detaches from the pipe, in mm?`], '', drop * 1000, [r`Permukaan air menahan tetes di sepanjang lingkaran di ujung pipa, yang panjangnya $\pi d$. Di batasnya

$$\frac43\pi r^3\rho g=\pi d\sigma\quad\Rightarrow\quad r=\sqrt[3]{\frac{3\sigma d}{4\rho g}}=1.77\text{ mm}$$

Itu memang lebih besar dari jari-jari pipanya, 0.5 mm.`, r`The surface of the water holds the drop along the circle at the end of the pipe, whose length is $\pi d$. At the limit

$$\frac43\pi r^3\rho g=\pi d\sigma\quad\Rightarrow\quad r=\sqrt[3]{\frac{3\sigma d}{4\rho g}}=1.77\text{ mm}$$

This is indeed larger than the radius of the pipe, 0.5 mm.`]),
    part([r`Satu pipa tanpa cincin diberi potensial $\varphi$ terhadap sekelilingnya yang jauh. Berapa muatan tetes dengan jari-jari $r$? Kalau $\varphi$ dinaikkan pelan-pelan, tekanan di dalam tetes turun. Tetes menjadi tidak stabil dan pecah kalau tekanan itu turun di bawah tekanan udara. Pada $\varphi$ berapa itu terjadi, dalam kV? Pakai $r$ dari (a).`, r`A single pipe without a ring is given the potential $\varphi$ relative to its distant surroundings. What is the charge of a drop of radius $r$? If $\varphi$ is slowly raised, the pressure inside the drop falls. The drop becomes unstable and breaks up if this pressure falls below that of the air. At which $\varphi$ does this happen, in kV? Use the $r$ of (a).`], '', (2 * sqrt((0.072 * drop) / E0)) / 1000, [r`**Muatannya.** Potensial sebuah bola bermuatan $Q$ di permukaannya $\frac Q{4\pi\varepsilon_0r}$, jadi $Q=4\pi\varepsilon_0r\varphi$.

**Dua tekanan.** Tegangan permukaan menaikkan tekanan di dalam sebesar $\frac{2\sigma}r$, karena tetes hanya punya satu permukaan. Muatannya mendorong permukaan ke luar dengan $\frac12\varepsilon_0E^2$, dengan $E=\frac\varphi r$. Di batasnya keduanya sama:

$$\frac{2\sigma}r=\frac12\varepsilon_0\left(\frac\varphi r\right)^2\quad\Rightarrow\quad\varphi_{\max}=2\sqrt{\frac{\sigma r}{\varepsilon_0}}=7.58\text{ kV}$$`, r`**The charge.** The potential of a sphere with the charge $Q$ at its surface is $\frac Q{4\pi\varepsilon_0r}$, so $Q=4\pi\varepsilon_0r\varphi$.

**Two pressures.** Surface tension raises the pressure inside by $\frac{2\sigma}r$, because a drop has only one surface. The charge pushes the surface outwards with $\frac12\varepsilon_0E^2$, with $E=\frac\varphi r$. At the limit the two are equal:

$$\frac{2\sigma}r=\frac12\varepsilon_0\left(\frac\varphi r\right)^2\quad\Rightarrow\quad\varphi_{\max}=2\sqrt{\frac{\sigma r}{\varepsilon_0}}=7.58\text{ kV}$$`]),
    part([r`Sekarang alat dengan dua pipa. Berapa besar muatan tetes waktu lepas dari pipanya, kalau cincinnya punya potensial $U=2.0$ kV, dalam nC?`, r`Now the device with two pipes. What is the size of the charge of a drop when it detaches from its pipe, if its ring is at the potential $U=2.0$ kV, in nC?`], '', 4 * PI * E0 * drop * 2e12, [r`Tetes masih terhubung ke pipa yang dibumikan, jadi potensial seluruhnya nol. Potensial itu jumlah dari sumbangan cincin, $U$, dan sumbangan muatan tetes sendiri:

$$U+\frac Q{4\pi\varepsilon_0r}=0\quad\Rightarrow\quad\lvert Q\rvert=4\pi\varepsilon_0rU=0.393\text{ nC}$$

Tandanya berlawanan dengan tanda cincinnya.`, r`The drop is still connected to the grounded pipe, so its total potential is zero. This potential is the sum of the contribution of the ring, $U$, and that of the drop's own charge:

$$U+\frac Q{4\pi\varepsilon_0r}=0\quad\Rightarrow\quad\lvert Q\rvert=4\pi\varepsilon_0rU=0.393\text{ nC}$$

Its sign is opposite to that of the ring.`]),
    part([r`Anggap muatan di setiap pasang cincin dan mangkuk sebagai fungsi waktu yang mulus, $q(t)$, dengan nilai awal $q_0$ yang sangat kecil. Cari $q(t)$. Berapa lama sampai tegangannya menjadi 1000 kali lebih besar?`, r`Treat the charge on each pair of ring and bowl as a smooth function of time, $q(t)$, with a very small initial value $q_0$. Find $q(t)$. How long does it take for the voltage to become 1000 times larger?`], 's', (log(1000) * 20e-12) / (4 * PI * E0 * drop * 2), [r`Setiap detik $n$ tetes jatuh ke sebuah mangkuk, masing-masing dengan muatan $4\pi\varepsilon_0rU$ dari (c). Tandanya sama dengan tanda mangkuk itu. Dengan $U=\frac qC$:

$$\frac{dq}{dt}=n\cdot4\pi\varepsilon_0r\cdot\frac qC\quad\Rightarrow\quad q(t)=q_0\,e^{kt},\qquad k=\frac{4\pi\varepsilon_0rn}C=0.0197\text{ per detik}$$

Untuk faktor 1000 diperlukan $t=\frac{\ln1000}k=352$ s. Pertumbuhannya eksponensial, jadi muatan awal yang sangat kecil pun cukup.`, r`Every second $n$ drops fall into a bowl, each with the charge $4\pi\varepsilon_0rU$ from (c). Its sign is the same as that of the bowl. With $U=\frac qC$:

$$\frac{dq}{dt}=n\cdot4\pi\varepsilon_0r\cdot\frac qC\quad\Rightarrow\quad q(t)=q_0\,e^{kt},\qquad k=\frac{4\pi\varepsilon_0rn}C=0.0197\text{ per second}$$

A factor of 1000 takes $t=\frac{\ln1000}k=352$ s. The growth is exponential, so even a tiny initial charge is enough.`]),
    part([r`Pertumbuhan itu berhenti kalau tetes tidak lagi sanggup mencapai mangkuknya, karena keduanya bermuatan dengan tanda yang sama. Berapa tegangan $U$ terbesar yang mungkin, dalam kV? Abaikan gesekan udara, dan abaikan dulu batas di (b).`, r`This growth stops when a drop can no longer reach its bowl, because the two carry charges of the same sign. What is the largest possible voltage $U$, in kV? Neglect air friction, and for now neglect the limit of (b).`], '', (drop * sqrt((9800 * 0.3) / (3 * E0))) / 1000, [r`Tetes mulai di potensial **total** nol, dan energi listriknya di dalam medan cincin dan mangkuk bertambah kira-kira $Q\cdot U$ waktu ia sampai di mangkuk dengan potensial yang setanda. Yang membayarnya adalah energi gravitasi:

$$4\pi\varepsilon_0rU\cdot U=\frac43\pi r^3\rho gH\quad\Rightarrow\quad U_{\max}=r\sqrt{\frac{\rho gH}{3\varepsilon_0}}=18.6\text{ kV}$$

Di sini kita menghitung energi tetes sebagai muatannya kali potensial mangkuk, seperti di soal aslinya. Batas ini lebih tinggi dari batas di (b). Jadi di alat yang sungguhan tetesnya sudah pecah, atau udaranya sudah menghantar, sebelum tegangan ini tercapai.`, r`A drop starts at zero **total** potential, and its electric energy in the field of rings and bowls grows by about $Q\cdot U$ by the time it reaches a bowl whose potential has the same sign. This is paid for by gravitational energy:

$$4\pi\varepsilon_0rU\cdot U=\frac43\pi r^3\rho gH\quad\Rightarrow\quad U_{\max}=r\sqrt{\frac{\rho gH}{3\varepsilon_0}}=18.6\text{ kV}$$

Here we count the energy of the drop as its charge times the potential of the bowl, as in the original problem. This limit is higher than the one of (b). So in a real device the drops break up, or the air begins to conduct, before this voltage is reached.`])),

  exam('em-o-magnet', 'em-gaya', 70, ['Rantai bola magnet', 'A chain of magnetic balls'],
    [r`Magnet yang kuat dibuat dari paduan neodimium. Di dalamnya **magnetisasi** $M$, yaitu momen dipol per satuan volume, tersebar merata. Di soal ini $M=1.2\times10^6$ A/m.

Medan sebuah dipol dengan momen $m$ pada jarak $r$ adalah $B=\frac{\mu_0}{4\pi r^3}\,(2m_\parallel-m_\perp)$. Di sini $m_\parallel$ dan $m_\perp$ adalah komponen momen yang sejajar dan tegak lurus terhadap garis penghubungnya. Pakai $\mu_0=4\pi\times10^{-7}$ N/A².

**Bola magnet.** Sebuah bola punya garis tengah $\delta=5.0$ mm dan rapat massa $\rho=7500$ kg/m³. Di luar bola yang termagnetkan merata, medannya sama persis dengan medan sebuah dipol di pusatnya. Bola-bola seperti ini saling menempel, dan bisa membentuk rantai yang panjang dengan semua momennya searah.

**Magnet cakram.** Bagian (f) dan (g) memakai dua magnet berbentuk cakram dengan garis tengah $D=20$ mm dan tebal $h=2.0$ mm, bermagnetisasi searah sumbunya. Keduanya terletak di satu sumbu, dengan momen yang searah.

Pakai $g=9.8$ m/s². Kalau perlu, $\sum_{k=1}^\infty\frac1{k^4}=\frac{\pi^4}{90}$.`, r`Strong magnets are made of neodymium alloys. Inside them the **magnetisation** $M$, the dipole moment per unit volume, is uniform. In this problem $M=1.2\times10^6$ A/m.

The field of a dipole with the moment $m$ at the distance $r$ is $B=\frac{\mu_0}{4\pi r^3}\,(2m_\parallel-m_\perp)$. Here $m_\parallel$ and $m_\perp$ are the components of the moment parallel and perpendicular to the connecting line. Use $\mu_0=4\pi\times10^{-7}$ N/A².

**Magnetic balls.** A ball has the diameter $\delta=5.0$ mm and the density $\rho=7500$ kg/m³. Outside a uniformly magnetised ball the field is exactly that of a dipole at its centre. Such balls stick together, and can form a long chain with all moments pointing the same way.

**Disc magnets.** Parts (f) and (g) use two magnets in the shape of discs with the diameter $D=20$ mm and the thickness $h=2.0$ mm, magnetised along their axis. Both lie on one axis, with their moments pointing the same way.

Use $g=9.8$ m/s². If needed, $\sum_{k=1}^\infty\frac1{k^4}=\frac{\pi^4}{90}$.`],
    src('IPhO 2022, soal 1 (ditulis ulang, sebagian angka diganti; bagian yang memerlukan gambar tidak diambil)', 'https://ipho.physics.bme.hu/pdfs/ipho_probs/2022/T_solution.pdf'),
    [r`Dua dipol yang segaris saling menarik dengan $F=\frac{3\mu_0m^2}{2\pi r^4}$. Pelat besi yang tebal bekerja seperti cermin: ia menarik magnet seperti magnet kedua di tempat bayangannya. Dari jauh rantai yang panjang terlihat seperti dua kutub di kedua ujungnya. Dan cakram yang termagnetkan sama dengan arus $Mh$ yang mengalir di tepinya.`, r`Two dipoles in line attract with $F=\frac{3\mu_0m^2}{2\pi r^4}$. A thick iron plate acts like a mirror: it attracts a magnet like a second magnet at the place of its image. From afar a long chain looks like two poles at its two ends. And a magnetised disc is the same as a current $Mh$ flowing around its rim.`],
    part([r`Berapa momen dipol $m$ dari satu bola, dalam mA m²?`, r`What is the dipole moment $m$ of one ball, in mA m²?`], '', m0 * 1000, [r`Momennya adalah magnetisasi kali volume:

$$m=M\cdot\frac\pi6\delta^3=78.5\text{ mA m}^2$$`, r`The moment is the magnetisation times the volume:

$$m=M\cdot\frac\pi6\delta^3=78.5\text{ mA m}^2$$`]),
    part([r`Dua bola bersentuhan, dengan momen yang segaris dan searah. Berapa newton gaya tariknya?`, r`Two balls touch, with their moments in line and pointing the same way. What is their attraction in newtons?`], '', touch, [r`Medan dipol pertama di sumbunya $B=\frac{\mu_0m}{2\pi r^3}$. Energi dipol kedua di dalam medan itu $-mB$, jadi gayanya

$$F=\left\lvert\frac d{dr}\left(-\frac{\mu_0m^2}{2\pi r^3}\right)\right\rvert=\frac{3\mu_0m^2}{2\pi r^4}$$

Untuk dua bola yang bersentuhan jarak pusatnya $r=\delta$, dan $F=5.92$ N. Itu lebih dari seribu kali berat satu bola.`, r`The field of the first dipole on its axis is $B=\frac{\mu_0m}{2\pi r^3}$. The energy of the second dipole in this field is $-mB$, so the force is

$$F=\left\lvert\frac d{dr}\left(-\frac{\mu_0m^2}{2\pi r^3}\right)\right\rvert=\frac{3\mu_0m^2}{2\pi r^4}$$

For two touching balls the distance of the centres is $r=\delta$, and $F=5.92$ N. This is more than a thousand times the weight of one ball.`]),
    part([r`Sebuah rantai lurus dari bola-bola itu digantung di bola teratasnya. Berapa meter panjang terbesarnya sebelum putus karena beratnya sendiri?`, r`A straight chain of such balls hangs from its top ball. What is its greatest length in metres before it breaks under its own weight?`], '', ((touch * PI ** 4) / 90 / ((PI / 6) * 0.005 ** 3 * 7500 * 9.8)) * 0.005, [r`**Di mana putusnya.** Beban paling besar ada tepat di bawah bola teratas, karena di situ tergantung semua bola yang lain. Di situ pula gaya tariknya paling kecil: di atas sambungan hanya ada satu bola. Jadi rantai putus di situ.

**Gaya tariknya.** Bola teratas menarik bola ke-$k$ di bawahnya dari jarak $k\delta$, dengan gaya $\frac F{k^4}$:

$$F\left(1+\frac1{2^4}+\frac1{3^4}+\cdots\right)=\frac{\pi^4}{90}F=6.41\text{ N}$$

**Panjangnya.** Satu bola beratnya $\rho\frac\pi6\delta^3g=4.81$ mN. Jadi bisa tergantung $\frac{6.41}{0.00481}=1332$ bola, sepanjang $1332\cdot5$ mm $=6.66$ m.`, r`**Where it breaks.** The load is greatest just below the top ball, because all the other balls hang there. The attraction is also smallest there: above the joint is only one ball. So the chain breaks at that place.

**The attraction.** The top ball attracts the $k$-th ball below it from the distance $k\delta$, with the force $\frac F{k^4}$:

$$F\left(1+\frac1{2^4}+\frac1{3^4}+\cdots\right)=\frac{\pi^4}{90}F=6.41\text{ N}$$

**The length.** One ball weighs $\rho\frac\pi6\delta^3g=4.81$ mN. So $\frac{6.41}{0.00481}=1332$ balls can hang, over a length of $1332\cdot5$ mm $=6.66$ m.`]),
    part([r`Satu bola menempel di sebuah pelat besi yang tebal dan sangat luas, dengan momen yang tegak lurus terhadap pelatnya. Permeabilitas besinya sangat besar, jadi garis medan masuk tegak lurus ke permukaannya. Berapa mJ usaha untuk melepaskan bola itu sampai jauh?`, r`One ball sticks to a thick and very wide iron plate, with its moment perpendicular to the plate. The permeability of the iron is very large, so the field lines enter its surface at right angles. How many mJ of work does it take to pull the ball far away?`], '', ((6e-7 * m0 * m0) / (48 * 0.0025 ** 3)) * 1000, [r`**Bayangannya.** Syarat bahwa medan tegak lurus di permukaan dipenuhi oleh sebuah dipol bayangan di seberang permukaannya, dengan momen yang searah untuk dipol yang tegak lurus. Kalau pusat bola berjarak $x$ dari pelat, jarak ke bayangannya $2x$, dan gaya tariknya $\frac{3\mu_0m^2}{2\pi(2x)^4}$. Waktu menempel $x=\frac\delta2$, jadi gayanya sama dengan di (b).

**Usahanya.**

$$W=\int_{\delta/2}^\infty\frac{3\mu_0m^2}{2\pi(2x)^4}\,dx=\frac{\mu_0m^2}{4\pi\delta^3}=4.93\text{ mJ}$$

Itu setengah dari usaha untuk memisahkan dua bola yang sungguhan, karena bayangannya ikut menjauh. Arah momen yang tegak lurus memang yang stabil: untuk momen yang sejajar dengan pelat tarikannya hanya setengahnya.`, r`**The image.** The condition that the field is perpendicular at the surface is met by an image dipole on the other side of the surface, with the moment pointing the same way for a perpendicular dipole. If the centre of the ball is at the distance $x$ from the plate, the distance to its image is $2x$, and the attraction is $\frac{3\mu_0m^2}{2\pi(2x)^4}$. In contact $x=\frac\delta2$, so the force is the same as in (b).

**The work.**

$$W=\int_{\delta/2}^\infty\frac{3\mu_0m^2}{2\pi(2x)^4}\,dx=\frac{\mu_0m^2}{4\pi\delta^3}=4.93\text{ mJ}$$

This is half of the work for separating two real balls, because the image moves away too. The perpendicular direction of the moment is indeed the stable one: for a moment parallel to the plate the attraction is only half as large.`]),
    part([r`Titik $P$ berjarak $r$ dari ujung $O$ sebuah rantai yang sangat panjang. Tunjukkan bahwa besar medan di $P$ tidak bergantung pada sudut antara rantai dan garis $OP$, selama $P$ jauh dari rantainya dibandingkan dengan $\delta$. Berapa µT medan itu untuk $r=10$ cm?`, r`The point $P$ is at the distance $r$ from the end $O$ of a very long chain. Show that the size of the field at $P$ does not depend on the angle between the chain and the line $OP$, as long as $P$ is far from the chain compared with $\delta$. How many µT is this field for $r=10$ cm?`], '', ((U0 * 1.2e6 * 25e-6) / 0.24) * 1e6, [r`**Dari dipol ke kutub.** Bayangkan setiap bola sebagai sepasang kutub, $+q_m$ dan $-q_m$, dengan jarak $\delta$. Supaya momennya $m$ harus berlaku $q_m=\frac m\delta$. Di dalam rantai kutub $+$ dari satu bola bertemu dengan kutub $-$ dari bola berikutnya, dan keduanya saling menghapus. Yang tersisa hanya satu kutub di setiap ujung.

**Medannya.** Ujung yang lain sangat jauh, jadi yang terasa hanya kutub di $O$. Medannya ke segala arah sama besar:

$$B=\frac{\mu_0}{4\pi}\cdot\frac{m/\delta}{r^2}=\frac{\mu_0M\delta^2}{24\,r^2}=157\text{ µT}$$

Medan ini turun seperti $\frac1{r^2}$, bukan $\frac1{r^3}$. Jadi ujung rantai panjang berperilaku seperti sebuah monopol magnet.`, r`**From dipoles to poles.** Imagine every ball as a pair of poles, $+q_m$ and $-q_m$, at the distance $\delta$. For the moment to be $m$ we need $q_m=\frac m\delta$. Inside the chain the $+$ pole of one ball meets the $-$ pole of the next, and the two cancel. All that is left is one pole at each end.

**The field.** The other end is very far away, so only the pole at $O$ is felt. Its field is equally large in every direction:

$$B=\frac{\mu_0}{4\pi}\cdot\frac{m/\delta}{r^2}=\frac{\mu_0M\delta^2}{24\,r^2}=157\text{ µT}$$

This field falls like $\frac1{r^2}$, not $\frac1{r^3}$. So the end of a long chain behaves like a magnetic monopole.`]),
    part([r`Kedua magnet cakram berjarak $L=20$ cm, dihitung dari pusat ke pusat. Berapa mN gaya di antara keduanya?`, r`The two disc magnets are $L=20$ cm apart, counted from centre to centre. What is the force between them, in mN?`], '', ((6e-7 * mDisc ** 2) / 0.2 ** 4) * 1000, [r`Jaraknya jauh lebih besar dari ukuran cakramnya, jadi keduanya boleh dianggap dipol. Momen satu cakram $M\cdot\frac\pi4D^2h=0.754$ A m². Dengan rumus dari (b):

$$F=\frac{3\mu_0m^2}{2\pi L^4}=0.213\text{ mN}$$

Untuk $L$ dua kali lebih besar gayanya 16 kali lebih kecil.`, r`The distance is much larger than the size of the discs, so both may be treated as dipoles. The moment of one disc is $M\cdot\frac\pi4D^2h=0.754$ A m². With the formula from (b):

$$F=\frac{3\mu_0m^2}{2\pi L^4}=0.213\text{ mN}$$

For twice the $L$ the force is 16 times smaller.`]),
    part([r`Sekarang kedua cakram didekatkan sampai $L=5.0$ mm. Dari luar setiap cakram sama dengan sebuah arus $I$ yang mengalir di tepinya. Cari $I$. Lalu taksir gayanya, dalam newton, dengan menganggap $D\gg L\gg h$.`, r`Now the two discs are brought closer, to $L=5.0$ mm. From outside each disc is the same as a current $I$ flowing around its rim. Find $I$. Then estimate the force, in newtons, by assuming $D\gg L\gg h$.`], '', (U0 * 2400 ** 2 * 0.02) / (2 * 0.005), [r`**Arusnya.** Sebuah loop dengan arus $I$ punya momen $I\cdot\frac\pi4D^2$. Itu harus sama dengan $M\cdot\frac\pi4D^2h$, jadi $I=Mh=2400$ A.

**Gayanya.** Karena $L\ll D$, kedua loop dilihat dari dekat seperti dua kawat lurus yang sejajar, dengan panjang $\pi D$. Gaya per panjangnya $\frac{\mu_0I^2}{2\pi L}$:

$$F\approx\frac{\mu_0I^2}{2\pi L}\cdot\pi D=\frac{\mu_0I^2D}{2L}=14.5\text{ N}$$

Untuk ukuran ini $D$ hanya 4 kali $L$, jadi hasilnya taksiran, bukan nilai yang tepat.`, r`**The current.** A loop with the current $I$ has the moment $I\cdot\frac\pi4D^2$. This must equal $M\cdot\frac\pi4D^2h$, so $I=Mh=2400$ A.

**The force.** As $L\ll D$, the two loops look from close by like two straight parallel wires of length $\pi D$. The force per length is $\frac{\mu_0I^2}{2\pi L}$:

$$F\approx\frac{\mu_0I^2}{2\pi L}\cdot\pi D=\frac{\mu_0I^2D}{2L}=14.5\text{ N}$$

For these sizes $D$ is only 4 times $L$, so the result is an estimate, not an exact value.`]),
    part([r`Bola-bola dari (a) disusun rapat di satu bidang dalam kisi persegi. Di setiap baris semua momen mengarah di sepanjang baris itu, dan di baris berikutnya ke arah yang berlawanan. Berapa mJ usaha untuk mengambil satu bola dari tengahnya, kalau hanya keempat tetangga terdekat yang dihitung dan bola yang lain ditahan di tempatnya?`, r`The balls of (a) are packed in a plane as a square lattice. In every row all moments point along the row, and in the next row they point the opposite way. How many mJ of work does it take to remove one ball from the middle, if only the four nearest neighbours count and the other balls are held in place?`], '', ((6e-7 * m0 * m0) / 0.005 ** 3) * 1000, [r`Tulis $w=\frac{\mu_0m^2}{4\pi\delta^3}=4.93$ mJ. Dari rumus medannya:

**Tetangga di baris yang sama.** Momennya segaris dan searah, jadi energinya $-2w$. Ada dua tetangga seperti itu.

**Tetangga di baris sebelah.** Momennya tegak lurus terhadap garis penghubungnya, dan berlawanan arah. Energinya $-w$. Ada dua juga.

Jumlahnya $-4w-2w=-6w$, jadi usahanya

$$6w=\frac{3\mu_0m^2}{2\pi\delta^3}=29.6\text{ mJ}$$

Medan dari keempat tetangga di tempat bola itu searah dengan momennya, jadi susunannya stabil terhadap putaran satu bola. Karena momen di baris-baris yang bersebelahan saling menghapus, susunan ini disebut **antiferomagnetik**.`, r`Write $w=\frac{\mu_0m^2}{4\pi\delta^3}=4.93$ mJ. From the formula of the field:

**Neighbours in the same row.** The moments are in line and point the same way, so the energy is $-2w$. There are two such neighbours.

**Neighbours in the next rows.** The moments are perpendicular to the connecting line, and opposite. The energy is $-w$. There are two of these as well.

The sum is $-4w-2w=-6w$, so the work is

$$6w=\frac{3\mu_0m^2}{2\pi\delta^3}=29.6\text{ mJ}$$

The field of the four neighbours at the place of the ball points along its moment, so the arrangement is stable against turning one ball. As the moments of neighbouring rows cancel, this arrangement is called **antiferromagnetic**.`])),

  exam('em-o-monopol', 'em-faraday', 60, ['Menangkap monopol', 'Catching a monopole'],
    [r`Setiap magnet yang pernah diamati punya dua kutub. Belum pernah ada yang menemukan **monopol magnet**, yaitu sebuah kutub yang berdiri sendiri. Soal ini menanyakan bagaimana monopol akan ketahuan kalau ia ada.

Monopol dengan muatan magnet $q_m$ membuat medan ke segala arah, $B=\frac{\mu_0q_m}{4\pi r^2}$, seperti muatan listrik membuat medan listrik. Di dalam medan magnet dari luar ia mendapat gaya $F=q_mB$.

Monopol itu bergerak di sepanjang sumbu sebuah loop kawat dengan jari-jari $b=5.0$ cm. Tulis $x$ untuk jaraknya dari pusat loop, dan $v$ untuk lajunya.

**Bagian (a) sampai (c)** memakai monopol yang diramalkan Dirac, dengan $\mu_0q_m=\frac he$, yang lewat satu kali dengan laju 1.0 km/s. Di sini $h=6.626\times10^{-34}$ J s.

**Bagian (d) sampai (f)** memakai sebuah benda bermassa $m=10$ g dengan muatan magnet $q_m=100$ A m. Benda itu meluncur tanpa gesekan di sebuah lintasan berbentuk U yang tidak menghantarkan listrik. Ia dilepaskan dari keadaan diam di ketinggian $H=20$ cm. Loopnya berada di dasar lintasan, yang di situ boleh dianggap lurus. Loop ini dari kawat tembaga dengan jari-jari kawat $a=0.50$ mm dan hambatan jenis $\rho=1.68\times10^{-8}$ Ωm. Induktansinya diabaikan. Pakai $g=9.8$ m/s².`, r`Every magnet ever observed has two poles. Nobody has yet found a **magnetic monopole**, a pole that stands alone. This problem asks how a monopole would be noticed if it existed.

A monopole with the magnetic charge $q_m$ makes a field in all directions, $B=\frac{\mu_0q_m}{4\pi r^2}$, as an electric charge makes an electric field. In an external magnetic field it feels the force $F=q_mB$.

The monopole moves along the axis of a wire loop with the radius $b=5.0$ cm. Write $x$ for its distance from the centre of the loop, and $v$ for its speed.

**Parts (a) to (c)** use the monopole predicted by Dirac, with $\mu_0q_m=\frac he$, which passes once at a speed of 1.0 km/s. Here $h=6.626\times10^{-34}$ J s.

**Parts (d) to (f)** use a body of the mass $m=10$ g with the magnetic charge $q_m=100$ A m. It slides without friction on a U-shaped track that does not conduct electricity. It is released from rest at the height $H=20$ cm. The loop is at the bottom of the track, which may be taken as straight there. This loop is of copper wire with the wire radius $a=0.50$ mm and the resistivity $\rho=1.68\times10^{-8}$ Ωm. Its inductance is neglected. Use $g=9.8$ m/s².`],
    src('USAPhO 2012, soal B2 (ditulis ulang, dengan angka; bagian (a) dan (c) ditambahkan)', 'https://www.aapt.org/physicsteam/upload/USAPhO-2012-Solutions.pdf'),
    [r`Cari dahulu fluks melalui loop waktu monopolnya berada di jarak $x$. Hitung berapa bagian dari bola di sekitar monopol yang ditutupi oleh loop itu: $\Phi=\frac{\mu_0q_m}2\left(1-\frac x{\sqrt{x^2+b^2}}\right)$. GGL-nya adalah laju perubahan fluks. Energi yang hilang dari monopol sama dengan panas yang timbul di loop.`, r`First find the flux through the loop when the monopole is at the distance $x$. Work out which part of a sphere around the monopole is covered by the loop: $\Phi=\frac{\mu_0q_m}2\left(1-\frac x{\sqrt{x^2+b^2}}\right)$. The emf is the rate of change of the flux. The energy lost by the monopole equals the heat produced in the loop.`],
    part([r`Integralkan GGL di loop terhadap waktu selama seluruh lintasan monopol Dirac, dari sangat jauh sampai sangat jauh. Berapa hasilnya, dalam satuan kuantum fluks $\frac h{2e}$?`, r`Integrate the emf in the loop over time for the whole passage of the Dirac monopole, from very far to very far. What is the result, in units of the flux quantum $\frac h{2e}$?`], '', 2, [r`Waktu monopol datang dari jauh, fluksnya naik dari 0 sampai $\frac{\mu_0q_m}2$ di $x=0$. Itu setengah dari seluruh garis medannya. Setelah ia lewat garis medan menembus loop dari sisi yang lain. Untuk magnet biasa fluksnya lalu kembali ke nol dan integralnya nol.

Untuk monopol sebuah "arus kutub" sungguh-sungguh menembus loop, dan hukum Faraday mendapat suku tambahan, seperti hukum Ampère dengan arus listrik. GGL-nya punya tanda yang sama sebelum dan sesudah lewat, jadi

$$\int\mathcal E\,dt=\mu_0q_m=\frac he=2\cdot\frac h{2e}$$

Hasilnya tepat 2 kuantum fluks, berapa pun lajunya.`, r`As the monopole comes from afar, the flux rises from 0 to $\frac{\mu_0q_m}2$ at $x=0$. This is half of all its field lines. After it has passed, the field lines cross the loop from the other side. For an ordinary magnet the flux then returns to zero and the integral is zero.

For a monopole a "current of poles" really passes through the loop, and Faraday's law gets an additional term, like Ampère's law with an electric current. The emf has the same sign before and after the passage, so

$$\int\mathcal E\,dt=\mu_0q_m=\frac he=2\cdot\frac h{2e}$$

The result is exactly 2 flux quanta, whatever the speed.`], 0),
    part([r`Cari GGL di loop sebagai fungsi $x$ dan $v$. Berapa nilai terbesarnya untuk monopol Dirac itu, dalam pV?`, r`Find the emf in the loop as a function of $x$ and $v$. What is its largest value for this Dirac monopole, in pV?`], '', ((6.626e-34 / e) * 1000) / 0.1 * 1e12, [r`Turunkan fluks di petunjuk terhadap waktu, dengan $\left\lvert\frac{dx}{dt}\right\rvert=v$:

$$\mathcal E=\frac{\mu_0q_m\,v\,b^2}{2(b^2+x^2)^{3/2}}$$

Nilai terbesarnya di $x=0$:

$$\mathcal E_{\max}=\frac{\mu_0q_mv}{2b}=41.4\text{ pV}$$`, r`Differentiate the flux in the hint with respect to time, with $\left\lvert\frac{dx}{dt}\right\rvert=v$:

$$\mathcal E=\frac{\mu_0q_m\,v\,b^2}{2(b^2+x^2)^{3/2}}$$

Its largest value is at $x=0$:

$$\mathcal E_{\max}=\frac{\mu_0q_mv}{2b}=41.4\text{ pV}$$`]),
    part([r`Misalkan loopnya superkonduktor, tanpa hambatan, dengan induktansi $L=0.20$ µH. Berapa nA arus yang tertinggal di dalamnya setelah monopol Dirac lewat?`, r`Suppose the loop is superconducting, without resistance, with the inductance $L=0.20$ µH. How many nA of current are left in it after the Dirac monopole has passed?`], '', (6.626e-34 / e / 0.2e-6) * 1e9, [r`Tanpa hambatan $\mathcal E=L\frac{dI}{dt}$. Integralkan atas seluruh lintasannya, dan pakai (a):

$$LI=\mu_0q_m=\frac he\quad\Rightarrow\quad I=20.7\text{ nA}$$

Arus ini mengalir terus. Magnet biasa yang lewat tidak meninggalkan apa-apa, jadi lompatan yang menetap adalah tanda dari sebuah monopol. Pada tahun 1982 satu lompatan sebesar ini tercatat di Stanford, tetapi tidak pernah terulang.`, r`Without resistance $\mathcal E=L\frac{dI}{dt}$. Integrate over the whole passage, and use (a):

$$LI=\mu_0q_m=\frac he\quad\Rightarrow\quad I=20.7\text{ nA}$$

This current keeps flowing. An ordinary magnet that passes leaves nothing behind, so a lasting jump is the sign of a monopole. In 1982 one jump of this size was recorded at Stanford, but it never happened again.`]),
    part([r`Sekarang loop tembaganya. Berapa hambatannya, dalam mΩ?`, r`Now the copper loop. What is its resistance, in mΩ?`], '', 6.72, [r`Panjang kawatnya $2\pi b$, dan luas penampangnya $\pi a^2$:

$$R=\frac{\rho\cdot2\pi b}{\pi a^2}=\frac{2\rho b}{a^2}=6.72\text{ mΩ}$$`, r`The length of the wire is $2\pi b$, and its cross-section is $\pi a^2$:

$$R=\frac{\rho\cdot2\pi b}{\pi a^2}=\frac{2\rho b}{a^2}=6.72\text{ mΩ}$$`]),
    part([r`Berapa laju benda itu berkurang setiap kali lewat loop, dalam mm/s? Anggap perubahannya kecil dibandingkan dengan lajunya.`, r`By how much does the speed of the body fall every time it passes the loop, in mm/s? Take the change to be small compared with the speed.`], '', lose * 1000, [r`**Daya di loop.** Panas yang timbul setiap detik $\frac{\mathcal E^2}R$, dan itu diambil dari energi gerak: $mv\frac{dv}{dt}=-\frac{\mathcal E^2}R$. Dengan $\mathcal E=v\,\Phi'(x)$ dan $dx=v\,dt$:

$$m\,dv=-\frac{\Phi'(x)^2}R\,dx$$

Laju $v$ sudah hilang dari ruas kanan.

**Integralnya.** Dengan $\int_{-\infty}^\infty\frac{du}{(1+u^2)^3}=\frac{3\pi}8$:

$$\Delta v=\frac1{mR}\int_{-\infty}^\infty\frac{(\mu_0q_m)^2b^4}{4(b^2+x^2)^3}\,dx=\frac{3\pi\,\mu_0^2q_m^2}{32\,mbR}=1.38\text{ mm/s}$$

Setiap kali lewat benda itu kehilangan laju yang sama, berapa pun lajunya.`, r`**The power in the loop.** The heat produced per second is $\frac{\mathcal E^2}R$, and it is taken from the energy of motion: $mv\frac{dv}{dt}=-\frac{\mathcal E^2}R$. With $\mathcal E=v\,\Phi'(x)$ and $dx=v\,dt$:

$$m\,dv=-\frac{\Phi'(x)^2}R\,dx$$

The speed $v$ has disappeared from the right side.

**The integral.** With $\int_{-\infty}^\infty\frac{du}{(1+u^2)^3}=\frac{3\pi}8$:

$$\Delta v=\frac1{mR}\int_{-\infty}^\infty\frac{(\mu_0q_m)^2b^4}{4(b^2+x^2)^3}\,dx=\frac{3\pi\,\mu_0^2q_m^2}{32\,mbR}=1.38\text{ mm/s}$$

At every passage the body loses the same speed, whatever its speed is.`]),
    part([r`Kira-kira berapa kali benda itu melewati loop sebelum berhenti?`, r`About how many times does the body pass the loop before it stops?`], '', sqrt(2 * 9.8 * 0.2) / lose, [r`Lintasannya tanpa gesekan, jadi di antara dua lintasan lajunya di dasar tidak berubah. Laju pertamanya $v_0=\sqrt{2gH}=1.98$ m/s, dan setiap kali lewat berkurang $\Delta v$ yang sama:

$$N=\frac{\sqrt{2gH}}{\Delta v}=\frac{32\,mbR\sqrt{2gH}}{3\pi\,\mu_0^2q_m^2}\approx1430$$

Hasil ini boleh dipakai karena $\Delta v$ memang jauh lebih kecil dari $v_0$.`, r`The track is without friction, so between two passages the speed at the bottom does not change. Its first speed is $v_0=\sqrt{2gH}=1.98$ m/s, and every passage reduces it by the same $\Delta v$:

$$N=\frac{\sqrt{2gH}}{\Delta v}=\frac{32\,mbR\sqrt{2gH}}{3\pi\,\mu_0^2q_m^2}\approx1430$$

This result may be used because $\Delta v$ is indeed much smaller than $v_0$.`])),
];

export const EM_EXAM_TOPICS = [
  { id: 'em-muatan', items: CHARGES }, { id: 'em-bahan', items: MATTER }, { id: 'em-magnet', items: MAGNETS }, { id: 'em-maxwell', items: WAVES }, { id: 'em-olimpiade', items: OLYMPIAD },
];
