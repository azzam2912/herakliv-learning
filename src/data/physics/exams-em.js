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
    [r`Medan listrik muatan titik $q$ di jarak $r$ besarnya $\frac{kq}{r^2}$, dan medan beberapa muatan dijumlahkan sebagai vektor. Muatan yang tersebar dibagi menjadi potongan-potongan kecil, lalu medan semua potongan diintegralkan. Soal ini melatih cara itu untuk enam susunan yang berbeda, semuanya di ruang hampa.

Pakai $k=8.988\cdot10^9$ N m²/C², muatan elementer $e=1.602\cdot10^{-19}$ C, dan massa elektron $m_e=9.109\cdot10^{-31}$ kg.

Bagian kedua dan ketiga memakai cincin tipis yang sama. Jari-jarinya $R=4$ cm dan muatannya $Q=5$ nC, tersebar merata. Sumbunya, yaitu garis yang tegak lurus bidang cincin lewat pusatnya, dipilih sebagai sumbu $z$. Di sumbu itu medannya $E(z)=\frac{kQz}{(z^2+R^2)^{3/2}}$.`, r`The electric field of a point charge $q$ at distance $r$ has size $\frac{kq}{r^2}$, and the fields of several charges add as vectors. Charge that is spread out is divided into small pieces, and the fields of all pieces are integrated. This problem practises that for six different arrangements, all in empty space.

Use $k=8.988\cdot10^9$ N m²/C², the elementary charge $e=1.602\cdot10^{-19}$ C, and the electron mass $m_e=9.109\cdot10^{-31}$ kg.

Parts two and three use the same thin ring. Its radius is $R=4$ cm and its charge $Q=5$ nC, evenly spread. Its axis, the line perpendicular to the plane of the ring through its centre, is chosen as the $z$ axis. On that axis the field is $E(z)=\frac{kQz}{(z^2+R^2)^{3/2}}$.`], {},
    [r`Cari dulu komponen-komponen yang saling menghapus karena simetri. Untuk elektron, dekati medan cincin di dekat $z=0$ dengan fungsi linear.`, r`First look for the components that cancel by symmetry. For the electron, approximate the field of the ring near $z=0$ by a linear function.`],
    part([r`Tiga muatan titik, masing-masing 2 nC, berada di ketiga sudut segitiga sama sisi dengan panjang sisi 6 cm. Berapa besar gaya listrik pada salah satunya (dalam µN)?`, r`Three point charges of 2 nC each sit at the three corners of an equilateral triangle with sides of 6 cm. How large is the electric force on one of them (in µN)?`], '', (sqrt(3) * K * 4e-18 / 0.0036) * 1e6, [r`Setiap muatan lain mendorong dengan gaya $\frac{kq^2}{a^2}=9.99$ µN. Kedua gaya itu membentuk sudut $60°$, jadi komponen sepanjang garis tengahnya masing-masing dikalikan $\cos30°$, dan komponen melintangnya saling menghapus.

Jumlahnya $2\cos30°\cdot9.99=\sqrt3\cdot9.99=17.3$ µN, menjauhi pusat segitiga.`, r`Each of the other charges pushes with a force $\frac{kq^2}{a^2}=9.99$ µN. The two forces make an angle of $60°$, so the components along the line between them are each multiplied by $\cos30°$, and the sideways components cancel.

The sum is $2\cos30°\cdot9.99=\sqrt3\cdot9.99=17.3$ µN, away from the centre of the triangle.`]),
    part([r`Di sumbu cincin medannya nol di pusat dan nol di kejauhan, jadi ada nilai terbesar di antaranya. Berapa medan terbesar itu (dalam V/m)?`, r`On the axis of the ring the field is zero at the centre and zero far away, so there is a greatest value in between. What is that greatest field (in V/m)?`], '', (2 * K * 5e-9) / (3 * sqrt(3) * 0.0016), [r`Turunan $E(z)$ nol kalau $(z^2+R^2)-3z^2=0$, yaitu di $z=\frac R{\sqrt2}=2.8$ cm. Masukkan ke rumus medannya:

$$E=\frac{2kQ}{3\sqrt3R^2}=1.08\cdot10^4\text{ V/m}$$`, r`The derivative of $E(z)$ is zero when $(z^2+R^2)-3z^2=0$, that is, at $z=\frac R{\sqrt2}=2.8$ cm. Insert this into the formula for the field:

$$E=\frac{2kQ}{3\sqrt3R^2}=1.08\cdot10^4\text{ V/m}$$`]),
    part([r`Sebuah elektron dilepas dari diam di sumbu cincin, sangat dekat dengan pusatnya. Elektron itu bergetar bolak-balik di sepanjang sumbu. Berapa frekuensinya (dalam MHz)?`, r`An electron is released from rest on the axis of the ring, very close to its centre. It oscillates back and forth along the axis. What is its frequency (in MHz)?`], '', sqrt((e * K * 5e-9) / (me * 0.04 ** 3)) / (2 * PI) / 1e6, [r`Untuk $z\ll R$ medannya $E\approx\frac{kQz}{R^3}$. Muatan elektron negatif, jadi gayanya $-\frac{ekQ}{R^3}z$, menuju pusat dan sebanding dengan simpangan. Ini getaran selaras dengan

$$\omega=\sqrt{\frac{ekQ}{m_eR^3}}=3.51\cdot10^8\text{ rad/s}$$

Frekuensinya $\frac\omega{2\pi}=55.9$ MHz.`, r`For $z\ll R$ the field is $E\approx\frac{kQz}{R^3}$. The electron's charge is negative, so the force is $-\frac{ekQ}{R^3}z$, towards the centre and proportional to the displacement. This is simple harmonic motion with

$$\omega=\sqrt{\frac{ekQ}{m_eR^3}}=3.51\cdot10^8\text{ rad/s}$$

The frequency is $\frac\omega{2\pi}=55.9$ MHz.`]),
    part([r`Sebuah cakram tipis berjari-jari $R=10$ cm bermuatan merata dengan rapat $\sigma$ per luas. Di sumbunya medannya $E(z)=2\pi k\sigma\left(1-\frac z{\sqrt{z^2+R^2}}\right)$. Pada jarak $z$ berapa dari cakram medannya tinggal separuh dari medan tepat di permukaannya (dalam cm)?`, r`A thin disc of radius $R=10$ cm is evenly charged with density $\sigma$ per area. On its axis the field is $E(z)=2\pi k\sigma\left(1-\frac z{\sqrt{z^2+R^2}}\right)$. At what distance $z$ from the disc is the field half of the field right at its surface (in cm)?`], '', 10 / sqrt(3), [r`Di permukaan ($z\to0$) isi kurungnya 1. Jadi kita mencari $\frac z{\sqrt{z^2+R^2}}=\frac12$. Kuadratkan: $4z^2=z^2+R^2$, sehingga $z=\frac R{\sqrt3}=5.77$ cm. Rapat muatannya tidak perlu diketahui.`, r`At the surface ($z\to0$) the bracket is 1. So we look for $\frac z{\sqrt{z^2+R^2}}=\frac12$. Square it: $4z^2=z^2+R^2$, so $z=\frac R{\sqrt3}=5.77$ cm. The charge density need not be known.`]),
    part([r`Sepotong kawat dibengkokkan menjadi seperempat lingkaran berjari-jari $R=5$ cm. Kawat itu bermuatan merata $\lambda=3$ nC per meter panjangnya. Berapa besar medan di pusat lingkarannya (dalam V/m)?`, r`A piece of wire is bent into a quarter of a circle of radius $R=5$ cm. It is evenly charged with $\lambda=3$ nC per metre of length. How large is the field at the centre of the circle (in V/m)?`], '', (SQRT2 * K * 3e-9) / 0.05, [r`Potongan bersudut $d\theta$ bermuatan $\lambda R\,d\theta$ dan memberi medan $\frac{k\lambda}R\,d\theta$. Ukur $\theta$ dari garis simetri kawat. Komponen yang tegak lurus garis itu saling menghapus, dan yang tersisa

$$E=\int_{-\pi/4}^{\pi/4}\frac{k\lambda}R\cos\theta\,d\theta=\frac{\sqrt2k\lambda}R=763\text{ V/m}$$`, r`A piece of angle $d\theta$ carries the charge $\lambda R\,d\theta$ and gives a field $\frac{k\lambda}R\,d\theta$. Measure $\theta$ from the line of symmetry of the wire. The components perpendicular to that line cancel, and what remains is

$$E=\int_{-\pi/4}^{\pi/4}\frac{k\lambda}R\cos\theta\,d\theta=\frac{\sqrt2k\lambda}R=763\text{ V/m}$$`]),
    part([r`Molekul air adalah **dipol**: muatan positif dan negatifnya sedikit terpisah, dengan momen dipol $p=6.2\cdot10^{-30}$ C m. Sebuah ion Na⁺ (muatan $+e$) berada 0.3 nm dari molekul air yang sumbunya mengarah ke ion itu. Berapa gaya di antara keduanya (dalam nN)? Pakai rumus medan dipol di sumbunya, $\frac{2kp}{r^3}$.`, r`A water molecule is a **dipole**: its positive and negative charges are slightly separated, with dipole moment $p=6.2\cdot10^{-30}$ C m. A Na⁺ ion (charge $+e$) is 0.3 nm from a water molecule whose axis points at the ion. What is the force between them (in nN)? Use the formula for the field of a dipole on its axis, $\frac{2kp}{r^3}$.`], '', (e * 2 * K * 6.2e-30) / 0.3e-9 ** 3 * 1e9, [r`Gaya pada ion adalah muatannya kali medan dipol: $F=e\cdot\frac{2kp}{r^3}=0.661$ nN. Molekul air mengarahkan ujung negatifnya ke ion, jadi gayanya tarik-menarik. Tarikan dari banyak molekul air inilah yang melarutkan garam.

Rumus ini hanya perkiraan, karena 0.3 nm tidak jauh lebih besar dari ukuran molekulnya.`, r`The force on the ion is its charge times the field of the dipole: $F=e\cdot\frac{2kp}{r^3}=0.661$ nN. The water molecule turns its negative end to the ion, so the force is attractive. This attraction by many water molecules is what dissolves salt.

The formula is only an approximation, because 0.3 nm is not much larger than the molecule itself.`])),

  exam('em-x-potensial', 'em-potensial', 35, ['Energi, bukan gaya', 'Energy, not force'],
    [r`Potensial listrik $V$ di suatu titik adalah energi per muatan yang dibutuhkan untuk membawa muatan uji dari tempat yang sangat jauh ke titik itu. Untuk muatan titik $V=\frac{kq}r$, dan potensial dari beberapa muatan dijumlahkan sebagai bilangan biasa. Medannya diperoleh kembali dari $\vec E=-\nabla V$.

Energi dua muatan berjarak $r$ adalah $\frac{kq_1q_2}r$. Untuk banyak muatan energinya jumlah untuk semua **pasangan**. Untuk partikel yang bergerak, energi gerak ditambah energi listriknya tetap.

Pakai $k=8.988\cdot10^9$ N m²/C². Untuk inti atom lebih mudah memakai $ke^2=1.44$ MeV fm, dengan 1 fm $=10^{-15}$ m.`, r`The electric potential $V$ at a point is the energy per charge needed to bring a test charge from very far away to that point. For a point charge $V=\frac{kq}r$, and the potentials of several charges add as ordinary numbers. The field is recovered from $\vec E=-\nabla V$.

The energy of two charges a distance $r$ apart is $\frac{kq_1q_2}r$. For many charges the energy is the sum over all **pairs**. For a moving particle, kinetic plus electric energy stays constant.

Use $k=8.988\cdot10^9$ N m²/C². For atomic nuclei it is easier to use $ke^2=1.44$ MeV fm, with 1 fm $=10^{-15}$ m.`], {},
    [r`Hitung banyaknya pasangan, bukan banyaknya muatan. Untuk bagian terakhir, cari dua titik dengan $V=0$ di garis yang melewati kedua muatan. Kedua titik itu adalah ujung garis tengah bola.`, r`Count the pairs, not the charges. For the last part, find the two points with $V=0$ on the line through both charges. These two points are the ends of a diameter of the sphere.`],
    part([r`Di suatu daerah potensialnya $V=2x^2y-3z$, dalam volt kalau $x$, $y$ dan $z$ dalam meter. Berapa besar medan listrik di titik $(1,2,1)$ (dalam V/m)?`, r`In some region the potential is $V=2x^2y-3z$, in volts when $x$, $y$ and $z$ are in metres. How large is the electric field at the point $(1,2,1)$ (in V/m)?`], '', sqrt(77), [r`Medannya dikurangi gradien: $\vec E=-(4xy,\,2x^2,\,-3)$. Di titik $(1,2,1)$ hasilnya $(-8,-2,3)$ V/m, dan besarnya $\sqrt{64+4+9}=\sqrt{77}=8.77$ V/m.`, r`The field is minus the gradient: $\vec E=-(4xy,\,2x^2,\,-3)$. At the point $(1,2,1)$ this is $(-8,-2,3)$ V/m, with size $\sqrt{64+4+9}=\sqrt{77}=8.77$ V/m.`]),
    part([r`Partikel alfa adalah inti helium dengan muatan $+2e$. Partikel itu ditembakkan dengan energi gerak 5.5 MeV lurus ke arah inti emas yang bermuatan $+79e$. Inti emas dianggap diam. Berapa jarak terdekat yang dicapainya (dalam fm)?`, r`An alpha particle is a helium nucleus with charge $+2e$. It is fired with a kinetic energy of 5.5 MeV straight at a gold nucleus of charge $+79e$. The gold nucleus is taken to stay at rest. What is the closest distance it reaches (in fm)?`], '', (2 * 79 * 1.44) / 5.5, [r`Di jarak terdekat $r$ partikel alfa berhenti sesaat, dan seluruh energi geraknya sudah menjadi energi listrik: $\frac{2\cdot79\cdot ke^2}r=5.5$ MeV. Jadi $r=\frac{2\cdot79\cdot1.44}{5.5}=41.4$ fm.

Karena partikelnya terpantul seperti oleh muatan titik, inti emas pasti lebih kecil dari jarak ini. Begitulah Rutherford menemukan bahwa inti atom sangat kecil.`, r`At the closest distance $r$ the alpha particle stops for a moment, and all its kinetic energy has become electric energy: $\frac{2\cdot79\cdot ke^2}r=5.5$ MeV. So $r=\frac{2\cdot79\cdot1.44}{5.5}=41.4$ fm.

As the particle is scattered as if by a point charge, the gold nucleus must be smaller than this distance. This is how Rutherford found that atomic nuclei are very small.`]),
    part([r`Bayangkan proton sebagai bola berjari-jari $R=0.84$ fm dengan muatan $e$ yang tersebar merata di seluruh volumenya. Energi listrik bola seperti itu $\frac35\cdot\frac{ke^2}R$. Berapa nilainya (dalam MeV)?`, r`Picture the proton as a ball of radius $R=0.84$ fm with charge $e$ spread evenly through its volume. The electric energy of such a ball is $\frac35\cdot\frac{ke^2}R$. What is its value (in MeV)?`], '', (0.6 * 1.44) / 0.84, [r`$\frac35\cdot\frac{1.44}{0.84}=1.03$ MeV.

Faktor $\frac35$ datang dari menyusun bola lapis demi lapis: lapisan di jari-jari $r$ ditambahkan pada bola yang muatannya sudah $e\frac{r^3}{R^3}$. Energi ini hanya sekitar seperseribu dari energi massa proton, 938 MeV.`, r`$\frac35\cdot\frac{1.44}{0.84}=1.03$ MeV.

The factor $\frac35$ comes from building the ball layer by layer: the layer at radius $r$ is added to a ball that already has charge $e\frac{r^3}{R^3}$. This energy is only about a thousandth of the proton's mass energy, 938 MeV.`]),
    part([r`Tetrahedron beraturan punya empat sudut yang jaraknya sama satu sama lain. Berapa kerja yang dibutuhkan untuk membawa empat muatan 3 µC dari tempat yang sangat jauh ke sudut-sudut tetrahedron dengan rusuk $a=20$ cm (dalam J)?`, r`A regular tetrahedron has four corners, all equally far from each other. How much work is needed to bring four charges of 3 µC from very far away to the corners of a tetrahedron with edges $a=20$ cm (in J)?`], '', (6 * K * 9e-12) / 0.2, [r`Empat muatan membentuk $\frac{4\cdot3}2=6$ pasangan, dan semuanya berjarak $a$. Jadi kerjanya $W=\frac{6kq^2}a=2.43$ J.`, r`Four charges form $\frac{4\cdot3}2=6$ pairs, all a distance $a$ apart. So the work is $W=\frac{6kq^2}a=2.43$ J.`]),
    part([r`Setelah keempat muatan itu terpasang, salah satunya dilepas sedangkan tiga lainnya tetap ditahan. Massa muatan yang dilepas 10 g, dan gravitasi diabaikan. Berapa lajunya setelah sangat jauh (dalam m/s)?`, r`Once the four charges are in place, one of them is released while the other three are held. The released charge has mass 10 g, and gravity is neglected. What is its speed when it is very far away (in m/s)?`], '', sqrt((6 * K * 9e-12) / 0.2 / 0.01), [r`Hanya tiga pasangan yang memuat muatan itu, jadi energi yang menjadi energi gerak $\frac{3kq^2}a=1.21$ J. Tiga pasangan lainnya tetap di tempat.

Dari $\frac12mv^2=1.21$ J didapat $v=15.6$ m/s.`, r`Only three pairs contain that charge, so the energy that becomes kinetic is $\frac{3kq^2}a=1.21$ J. The other three pairs stay in place.

From $\frac12mv^2=1.21$ J we get $v=15.6$ m/s.`]),
    part([r`Sebuah muatan $+3$ nC berada di titik asal dan muatan $-1$ nC di $x=8$ cm. Semua titik dengan $V=0$ di sekitar muatan negatif membentuk sebuah bola. Berapa jari-jarinya (dalam cm)?`, r`A charge of $+3$ nC sits at the origin and a charge of $-1$ nC at $x=8$ cm. All points with $V=0$ around the negative charge form a sphere. What is its radius (in cm)?`], '', 3, [r`$V=0$ berarti $\frac3{r_1}=\frac1{r_2}$, jadi $r_1=3r_2$, dengan $r_1$ dan $r_2$ jarak ke kedua muatan. Tempat titik-titik dengan perbandingan jarak yang tetap adalah sebuah bola.

Di garis lewat kedua muatan ada dua titik seperti itu. Di antara keduanya $x=3(8-x)$ memberi $x=6$, dan di luarnya $x=3(x-8)$ memberi $x=12$. Garis tengahnya 6 cm, jadi jari-jarinya 3 cm.`, r`$V=0$ means $\frac3{r_1}=\frac1{r_2}$, so $r_1=3r_2$, with $r_1$ and $r_2$ the distances to the two charges. The points with a fixed ratio of distances lie on a sphere.

On the line through both charges there are two such points. Between them $x=3(8-x)$ gives $x=6$, and outside $x=3(x-8)$ gives $x=12$. The diameter is 6 cm, so the radius is 3 cm.`])),

  exam('em-x-gauss', 'em-gauss', 35, ['Hitung yang di dalam', 'Count what is inside'],
    [r`**Hukum Gauss** mengatakan bahwa fluks medan listrik lewat permukaan tertutup sama dengan muatan di dalamnya dibagi $\varepsilon_0$:

$$\oint\vec E\cdot d\vec A=\frac{Q_{\text{in}}}{\varepsilon_0}$$

Kalau susunan muatannya cukup simetris, kita bisa memilih permukaan tempat $E$ sama besar di mana-mana. Medannya lalu mengikuti dari luas permukaan dan muatan di dalamnya, tanpa integral vektor.

Pakai $\varepsilon_0=8.854\cdot10^{-12}$ F/m. Semua muatan di bawah ini berada di ruang hampa, dan $\rho$ adalah muatan per volume.`, r`**Gauss's law** says that the flux of the electric field through a closed surface equals the charge inside divided by $\varepsilon_0$:

$$\oint\vec E\cdot d\vec A=\frac{Q_{\text{in}}}{\varepsilon_0}$$

If the arrangement of charge is symmetric enough, we can choose a surface on which $E$ is equally large everywhere. The field then follows from the area of the surface and the charge inside, without a vector integral.

Use $\varepsilon_0=8.854\cdot10^{-12}$ F/m. All charges below are in empty space, and $\rho$ is the charge per volume.`], {},
    [r`Kalau sebuah muatan tepat di permukaan, tambahkan benda kedua sehingga muatan itu ada di dalam gabungannya. Untuk rongga, anggap bola berongga sebagai bola utuh ditambah bola bermuatan negatif.`, r`If a charge sits right on the surface, add a second body so that the charge lies inside the two together. For the cavity, regard the hollowed ball as a full ball plus a ball of negative charge.`],
    part([r`Sebuah muatan titik 4 nC berada tepat di **tengah salah satu sisi** sebuah kubus. Berapa fluks total medan listriknya lewat permukaan kubus itu, tanpa menghitung sisi tempat muatannya berada karena medannya sejajar dengan sisi itu (dalam V m)?`, r`A point charge of 4 nC sits exactly at the **middle of one face** of a cube. What is the total flux of its electric field through the cube, not counting the face that holds the charge, because the field is parallel to that face (in V m)?`], '', 2e-9 / E0, [r`Tempelkan kubus kembarannya di sisi itu. Muatannya kini berada di dalam gabungan kedua kubus, dan fluks totalnya $\frac q{\varepsilon_0}$. Karena simetri setengahnya lewat di kubus yang pertama: $\frac q{2\varepsilon_0}=226$ V m.`, r`Attach a twin cube to that face. The charge now lies inside the two cubes together, and the total flux is $\frac q{\varepsilon_0}$. By symmetry half of it passes through the first cube: $\frac q{2\varepsilon_0}=226$ V m.`]),
    part([r`Sebuah bola berjari-jari $R=10$ cm bermuatan dengan rapat yang bertambah ke arah luar, $\rho(r)=\rho_0\frac rR$, dengan $\rho_0=2$ µC/m³. Berapa medannya di dalam bola, pada $r=5$ cm dari pusat (dalam V/m)?`, r`A ball of radius $R=10$ cm carries a charge density that increases outwards, $\rho(r)=\rho_0\frac rR$, with $\rho_0=2$ µC/m³. What is the field inside the ball at $r=5$ cm from the centre (in V/m)?`], '', (2e-6 * 0.0025) / (4 * E0 * 0.1), [r`Pilih bola Gauss berjari-jari $r$. Muatan di dalamnya

$$Q_{\text{in}}=\int_0^r\rho_0\frac{s}R\,4\pi s^2ds=\frac{\pi\rho_0r^4}R$$

Dari $E\cdot4\pi r^2=\frac{Q_{\text{in}}}{\varepsilon_0}$ didapat $E=\frac{\rho_0r^2}{4\varepsilon_0R}=1.41\cdot10^3$ V/m. Muatan di luar bola Gauss tidak berpengaruh.`, r`Choose a Gaussian sphere of radius $r$. The charge inside it is

$$Q_{\text{in}}=\int_0^r\rho_0\frac{s}R\,4\pi s^2ds=\frac{\pi\rho_0r^4}R$$

From $E\cdot4\pi r^2=\frac{Q_{\text{in}}}{\varepsilon_0}$ we get $E=\frac{\rho_0r^2}{4\varepsilon_0R}=1.41\cdot10^3$ V/m. The charge outside the Gaussian sphere has no influence.`]),
    part([r`Dua bidang yang sangat luas dan sejajar bermuatan merata, yang satu $+3$ nC/m² dan yang lain $-1$ nC/m². Berapa besar medan di daerah di **luar** kedua bidang (dalam V/m)?`, r`Two very wide parallel planes are evenly charged, one with $+3$ nC/m² and the other with $-1$ nC/m². How large is the field in the region **outside** both planes (in V/m)?`], '', 1e-9 / E0, [r`Satu bidang memberi medan $\frac\sigma{2\varepsilon_0}$ di kedua sisinya, berapa pun jaraknya. Di luar pasangan itu medan bidang positif dan negatif berlawanan arah, jadi besarnya $\frac{(3-1)\cdot10^{-9}}{2\varepsilon_0}=113$ V/m.

Di antara kedua bidang medannya searah dan jumlahnya $\frac{(3+1)\cdot10^{-9}}{2\varepsilon_0}$, dua kali lebih besar.`, r`One plane gives a field $\frac\sigma{2\varepsilon_0}$ on both sides, at any distance. Outside the pair the fields of the positive and negative plane point opposite ways, so the size is $\frac{(3-1)\cdot10^{-9}}{2\varepsilon_0}=113$ V/m.

Between the planes the fields point the same way and add to $\frac{(3+1)\cdot10^{-9}}{2\varepsilon_0}$, twice as large.`]),
    part([r`Sebuah silinder yang sangat panjang berjari-jari $R=3$ cm bermuatan merata di seluruh volumenya, dengan $\rho=5$ µC/m³. Berapa beda potensial antara sumbu dan permukaannya (dalam V)?`, r`A very long cylinder of radius $R=3$ cm is evenly charged throughout its volume, with $\rho=5$ µC/m³. What is the potential difference between its axis and its surface (in V)?`], '', (5e-6 * 9e-4) / (4 * E0), [r`Pilih silinder Gauss berjari-jari $r$ dan panjang $\ell$: $E\cdot2\pi r\ell=\frac{\rho\pi r^2\ell}{\varepsilon_0}$, jadi $E=\frac{\rho r}{2\varepsilon_0}$ di dalam.

Beda potensialnya $\int_0^RE\,dr=\frac{\rho R^2}{4\varepsilon_0}=127$ V.`, r`Choose a Gaussian cylinder of radius $r$ and length $\ell$: $E\cdot2\pi r\ell=\frac{\rho\pi r^2\ell}{\varepsilon_0}$, so $E=\frac{\rho r}{2\varepsilon_0}$ inside.

The potential difference is $\int_0^RE\,dr=\frac{\rho R^2}{4\varepsilon_0}=127$ V.`]),
    part([r`Sebuah bola bermuatan merata dengan $\rho=4$ µC/m³ punya rongga kosong berbentuk bola di dalamnya. Pusat rongga itu bergeser $a=2$ cm dari pusat bola. Berapa medan di dalam rongga (dalam V/m)?`, r`A ball evenly charged with $\rho=4$ µC/m³ has an empty spherical cavity inside. The centre of the cavity is shifted by $a=2$ cm from the centre of the ball. What is the field inside the cavity (in V/m)?`], '', (4e-6 * 0.02) / (3 * E0), [r`Anggap bola berongga itu sebagai bola utuh dengan rapat $\rho$ ditambah bola kecil dengan rapat $-\rho$ di tempat rongga. Medan di dalam bola yang merata adalah $\frac{\rho\vec r}{3\varepsilon_0}$, dihitung dari pusatnya.

Di dalam rongga jumlahnya $\frac{\rho}{3\varepsilon_0}(\vec r_1-\vec r_2)=\frac{\rho\vec a}{3\varepsilon_0}$. Besarnya $3.01\cdot10^3$ V/m, sama besar dan searah di setiap titik rongga.`, r`Regard the hollowed ball as a full ball of density $\rho$ plus a small ball of density $-\rho$ in place of the cavity. The field inside an evenly charged ball is $\frac{\rho\vec r}{3\varepsilon_0}$, measured from its centre.

Inside the cavity the sum is $\frac{\rho}{3\varepsilon_0}(\vec r_1-\vec r_2)=\frac{\rho\vec a}{3\varepsilon_0}$. Its size is $3.01\cdot10^3$ V/m, with the same size and direction at every point of the cavity.`]),
    part([r`Atom hidrogen terdiri dari proton bermuatan $+e$ di pusat dan awan elektron bermuatan $-e$. Di dalam jari-jari Bohr $a=0.0529$ nm terletak bagian $1-5e^{-2}$ dari awan itu, dengan $e=2.718$ di pangkat ini bilangan Euler. Berapa medan listrik di $r=a$ (dalam V/nm)? Pakai $k$ kali muatan elementer $=1.44$ V nm.`, r`A hydrogen atom consists of a proton of charge $+e$ at the centre and an electron cloud of charge $-e$. Within the Bohr radius $a=0.0529$ nm lies the share $1-5e^{-2}$ of that cloud, where $e=2.718$ in this power is Euler's number. What is the electric field at $r=a$ (in V/nm)? Use $k$ times the elementary charge $=1.44$ V nm.`], '', (1.44 * 5 * exp(-2)) / 0.0529 ** 2, [r`Muatan bersih di dalam jari-jari $a$ adalah muatan proton dikurangi awan di dalamnya: $1-(1-5e^{-2})=0.677$ muatan elementer. Awan di luar $a$ tidak berpengaruh, karena bentuknya bola.

$E=\frac{1.44\cdot0.677}{0.0529^2}=348$ V/nm. Ini seratus ribu kali medan yang membuat udara tembus.`, r`The net charge within radius $a$ is that of the proton minus the cloud inside: $1-(1-5e^{-2})=0.677$ elementary charges. The cloud outside $a$ has no influence, because it is spherical.

$E=\frac{1.44\cdot0.677}{0.0529^2}=348$ V/nm. This is a hundred thousand times the field at which air breaks down.`])),
];

const MATTER = [
  exam('em-x-konduktor', 'em-konduktor', 35, ['Logam dan bayangannya', 'Metal and its images'],
    [r`Di dalam konduktor yang seimbang medan listriknya nol, dan muatannya hanya ada di permukaan. Seluruh konduktor punya potensial yang sama. Konduktor yang **dibumikan** tersambung ke bumi, jadi potensialnya nol dan muatan bisa mengalir masuk atau keluar.

Muatan titik $q$ di dekat konduktor menarik muatan berlawanan tanda ke permukaannya. Pengaruh muatan induksi itu bisa dihitung dengan **muatan bayangan**: muatan khayalan di sisi lain permukaan yang membuat potensial permukaannya tepat. Untuk bidang yang dibumikan bayangannya $-q$, sejauh jarak yang sama di balik bidang. Untuk bola yang dibumikan berjari-jari $R$ dengan muatan di jarak $d$ dari pusat, bayangannya $-\frac Rdq$ di jarak $\frac{R^2}d$ dari pusat.

Pakai $k=8.988\cdot10^9$ N m²/C². Dua bagian terakhir memakai bola logam yang sama, berjari-jari 4 cm, dengan muatan 10 nC sejauh 10 cm dari pusatnya.`, r`Inside a conductor in equilibrium the electric field is zero, and its charge sits only on the surface. The whole conductor has the same potential. A **grounded** conductor is connected to the Earth, so its potential is zero and charge can flow in or out.

A point charge $q$ near a conductor attracts charge of opposite sign to its surface. The effect of that induced charge can be computed with an **image charge**: an imaginary charge on the other side of the surface that gives the surface the right potential. For a grounded plane the image is $-q$, equally far behind the plane. For a grounded sphere of radius $R$ with the charge at distance $d$ from the centre, the image is $-\frac Rdq$ at distance $\frac{R^2}d$ from the centre.

Use $k=8.988\cdot10^9$ N m²/C². The last two parts use the same metal sphere, of radius 4 cm, with a charge of 10 nC at 10 cm from its centre.`], {},
    [r`Untuk bola yang netral dan tidak dibumikan, tambahkan bayangan kedua di pusatnya sehingga jumlah muatan bayangannya nol. Bayangan di pusat membuat potensial permukaannya tetap seragam.`, r`For a neutral sphere that is not grounded, add a second image at its centre so that the image charges sum to zero. An image at the centre keeps the potential of the surface uniform.`],
    part([r`Sebuah konduktor dengan muatan total $+2$ nC punya rongga di dalamnya. Di dalam rongga itu, tanpa menyentuh dindingnya, ada muatan $+3$ nC. Berapa muatan di permukaan **luar** konduktor (dalam nC)?`, r`A conductor with a total charge of $+2$ nC has a cavity inside. In that cavity, without touching the wall, there is a charge of $+3$ nC. What charge is on the **outer** surface of the conductor (in nC)?`], '', 5, [r`Ambil permukaan Gauss di dalam logam yang mengelilingi rongga. Medannya nol di sana, jadi jumlah muatan di dalamnya nol. Dinding rongga karena itu bermuatan $-3$ nC.

Muatan total konduktor $+2$ nC, jadi permukaan luarnya $2-(-3)=5$ nC.`, r`Take a Gaussian surface inside the metal that surrounds the cavity. The field there is zero, so the total charge inside is zero. The wall of the cavity therefore carries $-3$ nC.

The total charge of the conductor is $+2$ nC, so its outer surface has $2-(-3)=5$ nC.`], 0),
    part([r`Sebuah bola logam berjari-jari 6 cm bermuatan 8 nC. Bola itu dihubungkan dengan kawat yang panjang dan tipis ke bola logam netral berjari-jari 2 cm. Setelah muatannya berhenti mengalir, berapa medan di permukaan bola yang **kecil** (dalam V/m)?`, r`A metal sphere of radius 6 cm carries 8 nC. It is joined by a long thin wire to a neutral metal sphere of radius 2 cm. After the charge has stopped flowing, what is the field at the surface of the **small** sphere (in V/m)?`], '', (K * 2e-9) / 4e-4, [r`Kawat menyamakan potensial kedua bola: $\frac{kQ_1}{R_1}=\frac{kQ_2}{R_2}$. Jadi muatannya terbagi menurut jari-jari, $3:1$, dan bola kecil mendapat 2 nC.

Medannya $\frac{kQ_2}{R_2^2}=4.49\cdot10^4$ V/m, tiga kali medan di bola yang besar. Itu sebabnya percikan listrik muncul lebih dulu di ujung yang runcing.`, r`The wire makes the potentials of the two spheres equal: $\frac{kQ_1}{R_1}=\frac{kQ_2}{R_2}$. So the charge splits in proportion to the radii, $3:1$, and the small sphere gets 2 nC.

The field is $\frac{kQ_2}{R_2^2}=4.49\cdot10^4$ V/m, three times that at the large sphere. That is why sparks first appear at sharp points.`]),
    part([r`Sebuah muatan titik 20 nC berada $h=5$ cm di atas bidang logam yang luas dan dibumikan. Berapa besar gaya tarik pada muatan itu (dalam µN)?`, r`A point charge of 20 nC is $h=5$ cm above a wide grounded metal plane. How large is the attraction on the charge (in µN)?`], '', ((K * 4e-16) / 0.01) * 1e6, [r`Bidang itu bekerja seperti bayangan $-20$ nC sejauh 5 cm di bawahnya. Jarak kedua muatan jadi $2h=10$ cm:

$$F=\frac{kq^2}{(2h)^2}=360\ \mu\text{N}$$`, r`The plane acts like an image of $-20$ nC, 5 cm below it. So the two charges are $2h=10$ cm apart:

$$F=\frac{kq^2}{(2h)^2}=360\ \mu\text{N}$$`]),
    part([r`Bidang di bagian ketiga mendapat muatan induksi total $-20$ nC. Berapa bagian dari muatan itu (sebagai pecahan) yang terletak di dalam lingkaran berjari-jari 5 cm tepat di bawah muatan titiknya?`, r`The plane of the third part receives a total induced charge of $-20$ nC. What fraction of it lies within a circle of radius 5 cm directly below the point charge?`], '', 1 - 1 / SQRT2, [r`Muatan titik dan bayangannya memberi medan tegak lurus bidang, dan darinya rapat muatan $\sigma(s)=-\frac{qh}{2\pi(s^2+h^2)^{3/2}}$ di jarak $s$ dari kaki garis tegak.

Integralkan sampai $s=5$ cm. Bagiannya $1-\frac h{\sqrt{h^2+s^2}}=1-\frac1{\sqrt2}=0.293$.`, r`The point charge and its image give a field perpendicular to the plane, and from it the charge density $\sigma(s)=-\frac{qh}{2\pi(s^2+h^2)^{3/2}}$ at distance $s$ from the point below the charge.

Integrate up to $s=5$ cm. The fraction is $1-\frac h{\sqrt{h^2+s^2}}=1-\frac1{\sqrt2}=0.293$.`]),
    part([r`Sekarang bola logamnya: jari-jari 4 cm, dengan muatan 10 nC sejauh 10 cm dari pusatnya. Berapa gaya tarik pada muatan itu kalau bolanya **dibumikan** (dalam µN)?`, r`Now the metal sphere: radius 4 cm, with a charge of 10 nC at 10 cm from its centre. What is the attraction on the charge if the sphere is **grounded** (in µN)?`], '', ((K * 4e-17) / 0.084 ** 2) * 1e6, [r`Bayangannya $-\frac4{10}\cdot10=-4$ nC, di jarak $\frac{R^2}d=1.6$ cm dari pusat. Jaraknya ke muatan $10-1.6=8.4$ cm, jadi $F=\frac{k\cdot10\cdot4\cdot10^{-18}}{0.084^2}=51.0$ µN.`, r`The image is $-\frac4{10}\cdot10=-4$ nC, at distance $\frac{R^2}d=1.6$ cm from the centre. It is $10-1.6=8.4$ cm from the charge, so $F=\frac{k\cdot10\cdot4\cdot10^{-18}}{0.084^2}=51.0$ µN.`]),
    part([r`Berapa gaya tariknya kalau bola yang sama **netral dan terisolasi**, tidak tersambung ke bumi (dalam µN)?`, r`What is the attraction if the same sphere is **neutral and isolated**, not connected to the Earth (in µN)?`], '', K * 4e-17 * (1 / 0.084 ** 2 - 1 / 0.01) * 1e6, [r`Bola netral harus tetap bermuatan nol, jadi tambahkan bayangan kedua $+4$ nC di pusatnya, 10 cm dari muatan. Bayangan ini menolak dengan $\frac{k\cdot10\cdot4\cdot10^{-18}}{0.1^2}=36.0$ µN.

Gaya bersihnya $51.0-36.0=15.0$ µN, masih tarik-menarik, karena muatan yang berlawanan tanda berada lebih dekat.`, r`A neutral sphere must keep zero charge, so add a second image of $+4$ nC at its centre, 10 cm from the charge. This image repels with $\frac{k\cdot10\cdot4\cdot10^{-18}}{0.1^2}=36.0$ µN.

The net force is $51.0-36.0=15.0$ µN, still an attraction, because the charge of opposite sign is closer.`])),

  exam('em-x-kapasitor', 'em-kapasitor', 35, ['Isi celahnya', 'Fill the gap'],
    [r`Kapasitansi $C=\frac QV$ menyatakan berapa muatan yang disimpan dua konduktor untuk setiap volt. Dua pelat seluas $A$ berjarak $d$ di udara punya $C=\frac{\varepsilon_0A}d$. Energi yang tersimpan $\frac12CV^2=\frac{Q^2}{2C}$.

Bahan isolator di dalam celah, yang disebut **dielektrik**, memperbesar kapasitansi. Kalau seluruh celah terisi, faktornya adalah tetapan dielektrik $\kappa$ bahan itu.

Pakai $\varepsilon_0=8.854\cdot10^{-12}$ F/m dan muatan elementer $1.602\cdot10^{-19}$ C. Di dua bagian pertama pelatnya seluas 100 cm² dan berjarak 2 mm. Bahan dengan $\kappa=4$ mengisi tepat **separuh** volume celahnya, dan sisanya udara. Efek tepi diabaikan.`, r`Capacitance $C=\frac QV$ states how much charge two conductors store for every volt. Two plates of area $A$ a distance $d$ apart in air have $C=\frac{\varepsilon_0A}d$. The stored energy is $\frac12CV^2=\frac{Q^2}{2C}$.

An insulating material in the gap, called a **dielectric**, increases the capacitance. If the whole gap is filled, the factor is the dielectric constant $\kappa$ of the material.

Use $\varepsilon_0=8.854\cdot10^{-12}$ F/m and the elementary charge $1.602\cdot10^{-19}$ C. In the first two parts the plates have an area of 100 cm² and are 2 mm apart. A material of $\kappa=4$ fills exactly **half** of the volume of the gap, and the rest is air. Edge effects are neglected.`], {},
    [r`Tentukan dulu apa yang sama di kedua bagian celah. Kalau tegangannya sama, keduanya paralel. Kalau muatannya sama, keduanya seri.`, r`First decide what the two parts of the gap share. If it is the voltage, they are in parallel. If it is the charge, they are in series.`],
    part([r`Bahan itu mengisi separuh **luas** pelat, dari pelat yang satu sampai pelat yang lain. Berapa kapasitansinya (dalam pF)?`, r`The material fills half of the **area** of the plates, from one plate to the other. What is the capacitance (in pF)?`], '', ((E0 * 0.01) / 0.002) * 2.5e12, [r`Kedua belahan berada di antara pelat yang sama, jadi tegangannya sama: susunan paralel. Setiap belahan luasnya $\frac A2$:

$$C=\frac{\varepsilon_0A}d\cdot\frac{\kappa+1}2=44.3\cdot2.5=111\text{ pF}$$`, r`Both halves lie between the same plates, so they share the voltage: a parallel arrangement. Each half has area $\frac A2$:

$$C=\frac{\varepsilon_0A}d\cdot\frac{\kappa+1}2=44.3\cdot2.5=111\text{ pF}$$`]),
    part([r`Bahan yang sama banyaknya sekarang berbentuk lempeng yang menutupi seluruh luas pelat, tetapi hanya mengisi separuh **tebal** celah. Berapa kapasitansinya (dalam pF)?`, r`The same amount of material is now a slab that covers the whole area of the plates but fills only half of the **thickness** of the gap. What is the capacitance (in pF)?`], '', ((E0 * 0.01) / 0.002) * 1.6e12, [r`Kedua lapisan dilewati medan dari muatan yang sama, jadi susunannya seri. Setiap lapisan setebal $\frac d2$ punya kapasitansi $\frac{2\varepsilon_0A}d$ dan $\frac{2\kappa\varepsilon_0A}d$. Gabungannya

$$C=\frac{\varepsilon_0A}d\cdot\frac{2\kappa}{\kappa+1}=44.3\cdot1.6=70.8\text{ pF}$$

Dengan bahan yang sama banyaknya, letaknya berpengaruh besar.`, r`Both layers are crossed by the field of the same charge, so the arrangement is a series one. The layers, each $\frac d2$ thick, have capacitances $\frac{2\varepsilon_0A}d$ and $\frac{2\kappa\varepsilon_0A}d$. Together

$$C=\frac{\varepsilon_0A}d\cdot\frac{2\kappa}{\kappa+1}=44.3\cdot1.6=70.8\text{ pF}$$

With the same amount of material, its position matters a great deal.`]),
    part([r`Sebuah kapasitor dibuat dari dua kulit bola logam yang sepusat, berjari-jari $a=5$ cm dan $b=6$ cm, dengan udara di antaranya. Berapa kapasitansinya (dalam pF)?`, r`A capacitor is made of two concentric metal shells, of radii $a=5$ cm and $b=6$ cm, with air between them. What is its capacitance (in pF)?`], '', 4 * PI * E0 * 0.3e12, [r`Dengan muatan $Q$ di kulit dalam, medan di antaranya $\frac{Q}{4\pi\varepsilon_0r^2}$. Beda potensialnya $V=\frac Q{4\pi\varepsilon_0}\left(\frac1a-\frac1b\right)$. Jadi

$$C=\frac{4\pi\varepsilon_0ab}{b-a}=33.4\text{ pF}$$`, r`With charge $Q$ on the inner shell, the field between them is $\frac{Q}{4\pi\varepsilon_0r^2}$. The potential difference is $V=\frac Q{4\pi\varepsilon_0}\left(\frac1a-\frac1b\right)$. So

$$C=\frac{4\pi\varepsilon_0ab}{b-a}=33.4\text{ pF}$$`]),
    part([r`Dua pelat seluas 100 cm² di udara diberi tegangan, sehingga saling menarik. Udara menjadi tembus kalau medannya 3 MV/m. Berapa gaya tarik terbesar yang bisa dicapai (dalam N)?`, r`Two plates of 100 cm² in air are given a voltage, so that they attract each other. Air breaks down at a field of 3 MV/m. What is the largest attraction that can be reached (in N)?`], '', 0.5 * E0 * 9e12 * 0.01, [r`Medan di celah berisi energi $\frac12\varepsilon_0E^2$ per volume. Kalau pelatnya dipisahkan sedikit lebih jauh, volume itu bertambah, jadi gaya per luasnya juga $\frac12\varepsilon_0E^2$.

$F=\frac12\varepsilon_0E^2A=0.398$ N, dan ini tidak bergantung pada jaraknya. Gaya sekecil itu menjelaskan mengapa motor elektrostatik hanya berguna di ukuran mikrometer, tempat udara tahan medan yang lebih besar.`, r`The field in the gap holds an energy $\frac12\varepsilon_0E^2$ per volume. If the plates are pulled slightly further apart, that volume grows, so the force per area is also $\frac12\varepsilon_0E^2$.

$F=\frac12\varepsilon_0E^2A=0.398$ N, independent of the distance. So small a force explains why electrostatic motors are useful only at the size of micrometres, where air withstands larger fields.`]),
    part([r`Sel memori DRAM menyimpan satu bit sebagai muatan di kapasitor 10 fF dengan tegangan 1.1 V. Berapa ribu elektron tersimpan di sana?`, r`A DRAM memory cell stores one bit as charge on a 10 fF capacitor at 1.1 V. How many thousand electrons are stored there?`], '', 1.1e-14 / e / 1000, [r`Muatannya $Q=CV=1.1\cdot10^{-14}$ C. Dibagi muatan elementer hasilnya $6.87\cdot10^4$, yaitu 68.7 ribu elektron.

Elektron sebanyak ini bocor habis dalam waktu kurang dari sedetik. Karena itu isi DRAM harus dibaca dan ditulis ulang terus-menerus.`, r`The charge is $Q=CV=1.1\cdot10^{-14}$ C. Divided by the elementary charge this is $6.87\cdot10^4$, or 68.7 thousand electrons.

This many electrons leak away in less than a second. That is why the contents of DRAM must be read and rewritten continually.`]),
    part([r`Sebuah kapasitor yang seluruh celahnya terisi bahan $\kappa=5$ punya kapasitansi 50 pF. Kapasitor itu diisi sampai 100 V, lalu dilepas dari baterainya. Berapa kerja yang dibutuhkan untuk menarik keluar dielektriknya (dalam µJ)?`, r`A capacitor whose whole gap is filled with material of $\kappa=5$ has a capacitance of 50 pF. It is charged to 100 V, then disconnected from the battery. How much work is needed to pull out the dielectric (in µJ)?`], '', 1, [r`Tanpa baterai muatannya tetap. Energinya $\frac{Q^2}{2C}$, dan tanpa dielektrik $C$ menjadi lima kali lebih kecil, jadi energinya lima kali lebih besar.

Mula-mula $\frac12\cdot50\cdot10^{-12}\cdot100^2=0.25$ µJ, dan akhirnya 1.25 µJ. Selisih 1 µJ diberikan oleh yang menarik, sebab dielektrik itu tertarik ke dalam celah.`, r`Without the battery the charge is fixed. The energy is $\frac{Q^2}{2C}$, and without the dielectric $C$ is five times smaller, so the energy is five times larger.

At first it is $\frac12\cdot50\cdot10^{-12}\cdot100^2=0.25$ µJ, and in the end 1.25 µJ. The difference of 1 µJ is supplied by whoever pulls, because the dielectric is attracted into the gap.`])),

  exam('em-x-arus', 'em-arus', 35, ['Hambatan berbentuk aneh', 'Resistance of odd shapes'],
    [r`Hambatan sepotong bahan yang penampangnya $A$ dan panjangnya $L$ adalah $R=\frac{\rho L}A$. Di sini $\rho$ **hambatan jenis** bahan itu, dan $\sigma=\frac1\rho$ konduktivitasnya. Kalau penampangnya berubah di sepanjang arus, bagi benda menjadi irisan-irisan tipis yang tersusun seri dan integralkan hambatannya.

Model **Drude** menganggap elektron di logam bertumbukan rata-rata setiap $\tau$ detik, dan memberi $\sigma=\frac{ne^2\tau}m$, dengan $n$ banyaknya elektron per volume.

Pakai untuk tembaga $\sigma=5.96\cdot10^7$ S/m dan $n=8.5\cdot10^{28}$ m⁻³, serta $\varepsilon_0=8.854\cdot10^{-12}$ F/m, $e=1.602\cdot10^{-19}$ C dan $m=9.109\cdot10^{-31}$ kg.`, r`The resistance of a piece of material of cross-section $A$ and length $L$ is $R=\frac{\rho L}A$. Here $\rho$ is the **resistivity** of the material, and $\sigma=\frac1\rho$ its conductivity. If the cross-section changes along the current, divide the body into thin slices in series and integrate their resistance.

The **Drude** model assumes that electrons in a metal collide on average every $\tau$ seconds, and gives $\sigma=\frac{ne^2\tau}m$, with $n$ the number of electrons per volume.

For copper use $\sigma=5.96\cdot10^7$ S/m and $n=8.5\cdot10^{28}$ m⁻³, along with $\varepsilon_0=8.854\cdot10^{-12}$ F/m, $e=1.602\cdot10^{-19}$ C and $m=9.109\cdot10^{-31}$ kg.`], {},
    [r`Untuk kapasitor berisi kaca, pakai $RC=\rho\kappa\varepsilon_0$. Hasil kali ini tidak bergantung pada bentuknya, sebab arus dan medan mengikuti garis yang sama.`, r`For the capacitor filled with glass use $RC=\rho\kappa\varepsilon_0$. This product does not depend on the shape, because current and field follow the same lines.`],
    part([r`Sebuah kerucut terpotong dari karbon ($\rho=3.5\cdot10^{-5}$ Ωm) panjangnya 10 cm. Jari-jari kedua ujungnya $a=1$ mm dan $b=2$ mm, dan arus mengalir dari ujung ke ujung. Berapa hambatannya?`, r`A truncated cone of carbon ($\rho=3.5\cdot10^{-5}$ Ωm) is 10 cm long. The radii of its two ends are $a=1$ mm and $b=2$ mm, and the current flows from end to end. What is its resistance?`], 'Ω', 3.5e-6 / (PI * 2e-6), [r`Jari-jarinya berubah linear, $r(x)=a+(b-a)\frac xL$. Jumlahkan irisan-irisannya:

$$R=\int_0^L\frac{\rho\,dx}{\pi r(x)^2}=\frac{\rho L}{\pi ab}=0.557\ \Omega$$

Rumusnya sama dengan silinder yang luas penampangnya $\pi ab$. Hasil ini berlaku kalau kerucutnya ramping, sehingga arus menyebar rata di setiap irisan.`, r`The radius varies linearly, $r(x)=a+(b-a)\frac xL$. Add up the slices:

$$R=\int_0^L\frac{\rho\,dx}{\pi r(x)^2}=\frac{\rho L}{\pi ab}=0.557\ \Omega$$

The formula is that of a cylinder with cross-section $\pi ab$. The result holds if the cone is slender, so that the current is spread evenly over every slice.`]),
    part([r`Elektron yang menghantarkan arus di tembaga bergerak dengan laju $1.57\cdot10^6$ m/s di antara dua tumbukan. Berapa **jarak bebas rata-rata**, yaitu jarak yang ditempuhnya di antara dua tumbukan, menurut model Drude (dalam nm)?`, r`The electrons that carry current in copper move at $1.57\cdot10^6$ m/s between two collisions. What is their **mean free path**, the distance covered between two collisions, according to the Drude model (in nm)?`], '', ((me * 5.96e7) / (8.5e28 * e * e)) * 1.57e15, [r`Dari $\sigma=\frac{ne^2\tau}m$ waktu di antara tumbukan $\tau=\frac{m\sigma}{ne^2}=2.49\cdot10^{-14}$ s. Dikalikan lajunya hasilnya 39.1 nm.

Kawat di chip modern lebih sempit dari jarak ini. Elektronnya lebih sering menabrak dinding kawat, sehingga hambatan jenis tembaganya naik tajam.`, r`From $\sigma=\frac{ne^2\tau}m$ the time between collisions is $\tau=\frac{m\sigma}{ne^2}=2.49\cdot10^{-14}$ s. Multiplied by the speed this is 39.1 nm.

Wires in modern chips are narrower than this distance. Their electrons hit the walls of the wire more often, so the resistivity of the copper rises sharply.`]),
    part([r`Sebuah elektroda pembumian berbentuk setengah bola logam berjari-jari $a=0.5$ m ditanam rata dengan permukaan tanah. Hambatan jenis tanahnya 100 Ωm. Berapa hambatan dari elektroda itu ke bagian tanah yang sangat jauh?`, r`An earth electrode, a metal half-sphere of radius $a=0.5$ m, is buried flush with the surface of the ground. The resistivity of the soil is 100 Ωm. What is the resistance from the electrode to soil very far away?`], 'Ω', 100 / PI, [r`Arus menyebar ke segala arah di bawah tanah, jadi melewati kulit setengah bola seluas $2\pi r^2$. Kulit-kulit itu tersusun seri:

$$R=\int_a^\infty\frac{\rho\,dr}{2\pi r^2}=\frac\rho{2\pi a}=31.8\ \Omega$$

Setengah dari hambatan ini berasal dari tanah di dalam jarak $2a$ saja.`, r`The current spreads in all directions below ground, so it passes through half-spherical shells of area $2\pi r^2$. These shells are in series:

$$R=\int_a^\infty\frac{\rho\,dr}{2\pi r^2}=\frac\rho{2\pi a}=31.8\ \Omega$$

Half of this resistance comes from the soil within a distance $2a$ alone.`]),
    part([r`Hambatan jenis lapisan semikonduktor diukur dengan empat jarum yang berjajar dengan jarak sama. Arus $I$ dialirkan lewat dua jarum luar, dan tegangan $V$ diukur di antara dua jarum dalam. Untuk lapisan yang jauh lebih tipis dari jarak jarumnya, dengan tebal $t$, berlaku $\rho=\frac{\pi t}{\ln2}\cdot\frac VI$. Di lapisan setebal 0.5 mm arus 1 mA memberi 4.4 mV. Berapa hambatan jenisnya (dalam mΩ m)?`, r`The resistivity of a semiconductor layer is measured with four equally spaced needles in a row. A current $I$ is sent through the two outer needles, and the voltage $V$ is measured between the two inner ones. For a layer of thickness $t$, much thinner than the spacing of the needles, $\rho=\frac{\pi t}{\ln2}\cdot\frac VI$. In a layer 0.5 mm thick a current of 1 mA gives 4.4 mV. What is the resistivity (in mΩ m)?`], '', ((PI * 0.5e-3) / log(2)) * 4.4 * 1000, [r`$\rho=4.53\cdot0.0005\cdot4.4=9.97\cdot10^{-3}$ Ωm, yaitu 9.97 mΩ m.

Empat jarum dipakai supaya hambatan sentuh jarumnya tidak ikut terukur: di jarum pengukur tegangan hampir tidak ada arus.`, r`$\rho=4.53\cdot0.0005\cdot4.4=9.97\cdot10^{-3}$ Ωm, or 9.97 mΩ m.

Four needles are used so that their contact resistance is not measured too: almost no current flows through the needles that measure the voltage.`]),
    part([r`Celah sebuah kapasitor terisi penuh dengan kaca, dengan $\kappa=6$ dan $\rho=10^{12}$ Ωm. Kapasitor itu diisi lalu dilepas dari baterainya, dan muatannya perlahan bocor lewat kaca. Berapa lama sampai tegangannya tinggal separuh?`, r`The gap of a capacitor is completely filled with glass of $\kappa=6$ and $\rho=10^{12}$ Ωm. The capacitor is charged and disconnected from its battery, and its charge slowly leaks through the glass. How long does it take until its voltage has halved?`], 's', 6e12 * E0 * log(2), [r`Untuk pelat sejajar $R=\frac{\rho d}A$ dan $C=\frac{\kappa\varepsilon_0A}d$, jadi $RC=\rho\kappa\varepsilon_0=53.1$ s. Luas dan jaraknya saling menghapus.

Tegangannya turun sebagai $e^{-t/RC}$, jadi waktu paruhnya $53.1\cdot\ln2=36.8$ s, berapa pun ukuran kapasitornya.`, r`For parallel plates $R=\frac{\rho d}A$ and $C=\frac{\kappa\varepsilon_0A}d$, so $RC=\rho\kappa\varepsilon_0=53.1$ s. Area and distance cancel.

The voltage falls as $e^{-t/RC}$, so its half-life is $53.1\cdot\ln2=36.8$ s, whatever the size of the capacitor.`]),
    part([r`Hambatan lapisan yang tipis sering diberikan **per persegi**: hambatan $R_s$ sebuah persegi dari lapisan itu, yang sama untuk persegi sebesar apa pun. Sebuah lapisan dengan $R_s=100$ Ω per persegi berbentuk cincin datar berjari-jari $a=1$ mm dan $b=5$ mm. Berapa hambatan dari tepi dalam ke tepi luarnya?`, r`The resistance of a thin film is often given **per square**: the resistance $R_s$ of a square of that film, which is the same for a square of any size. A film with $R_s=100$ Ω per square has the shape of a flat ring with radii $a=1$ mm and $b=5$ mm. What is the resistance from the inner to the outer edge?`], 'Ω', (100 * log(5)) / (2 * PI), [r`Cincin tipis berjari-jari $r$ dan selebar $dr$ dilewati arus di sepanjang kelilingnya $2\pi r$. Hambatannya $R_s\frac{dr}{2\pi r}$, yaitu panjang dibagi lebar kali $R_s$. Jumlahkan:

$$R=\int_a^b\frac{R_s\,dr}{2\pi r}=\frac{R_s}{2\pi}\ln\frac ba=25.6\ \Omega$$`, r`A thin ring of radius $r$ and width $dr$ is crossed by the current along its whole circumference $2\pi r$. Its resistance is $R_s\frac{dr}{2\pi r}$, length over width times $R_s$. Add up:

$$R=\int_a^b\frac{R_s\,dr}{2\pi r}=\frac{R_s}{2\pi}\ln\frac ba=25.6\ \Omega$$`])),
];

const MAGNETS = [
  exam('em-x-biot', 'em-biot', 35, ['Kawat yang dibengkokkan', 'Bent wires'],
    [r`Menurut hukum **Biot-Savart** sepotong kawat $d\vec\ell$ yang membawa arus $I$ memberi medan magnet

$$d\vec B=\frac{\mu_0}{4\pi}\cdot\frac{I\,d\vec\ell\times\hat r}{r^2}$$

di titik sejauh $r$ darinya, dengan $\hat r$ arah dari potongan itu ke titiknya. Dari sini mengikuti medan di pusat loop lingkaran, $\frac{\mu_0I}{2R}$, dan medan di sumbunya sejauh $z$, $\frac{\mu_0IR^2}{2(z^2+R^2)^{3/2}}$. Kawat lurus yang sangat panjang memberi $\frac{\mu_0I}{2\pi r}$.

Pakai $\mu_0=4\pi\cdot10^{-7}$ T m/A. Di dua bagian pertama arusnya 5 A, jari-jari lengkungannya 2 cm, dan yang dicari adalah medan di pusat lengkungan itu.`, r`By the law of **Biot and Savart** a piece of wire $d\vec\ell$ carrying a current $I$ gives a magnetic field

$$d\vec B=\frac{\mu_0}{4\pi}\cdot\frac{I\,d\vec\ell\times\hat r}{r^2}$$

at a point a distance $r$ away, with $\hat r$ the direction from the piece to the point. From this follow the field at the centre of a circular loop, $\frac{\mu_0I}{2R}$, and the field on its axis at distance $z$, $\frac{\mu_0IR^2}{2(z^2+R^2)^{3/2}}$. A very long straight wire gives $\frac{\mu_0I}{2\pi r}$.

Use $\mu_0=4\pi\cdot10^{-7}$ T m/A. In the first two parts the current is 5 A, the radius of the bends is 2 cm, and the field at the centre of the bend is wanted.`], {},
    [r`Kawat lurus yang mengarah ke titik pengamatan tidak memberi medan, sebab $d\vec\ell\times\hat r=0$. Cakram bermuatan yang berputar bisa dianggap sebagai banyak cincin berarus.`, r`A straight wire that points at the point of observation gives no field, because $d\vec\ell\times\hat r=0$. A spinning charged disc can be regarded as many rings of current.`],
    part([r`Sebuah kawat membentuk tiga perempat lingkaran. Arus masuk dan keluar lewat dua kawat lurus yang arahnya radial, yaitu mengarah ke pusat lingkaran. Berapa medan di pusatnya (dalam µT)?`, r`A wire forms three quarters of a circle. The current enters and leaves through two straight wires that run radially, pointing at the centre of the circle. What is the field at the centre (in µT)?`], '', ((0.75 * U0 * 5) / 0.04) * 1e6, [r`Kedua kawat radial tidak memberi medan di pusat. Setiap potongan lengkungan memberi medan yang sama besar dan searah, jadi tiga perempat lingkaran memberi tiga perempat medan satu loop: $\frac34\cdot\frac{\mu_0I}{2R}=118$ µT.`, r`The two radial wires give no field at the centre. Every piece of the arc gives an equal field in the same direction, so three quarters of a circle give three quarters of the field of a loop: $\frac34\cdot\frac{\mu_0I}{2R}=118$ µT.`]),
    part([r`Sebuah kawat berbentuk jepit rambut: dua kawat sejajar yang sangat panjang, terpisah 4 cm, disambung di satu ujungnya oleh setengah lingkaran berjari-jari 2 cm. Berapa medan di pusat setengah lingkaran itu (dalam µT)?`, r`A wire has the shape of a hairpin: two very long parallel wires, 4 cm apart, joined at one end by a half circle of radius 2 cm. What is the field at the centre of that half circle (in µT)?`], '', ((U0 * 5) / 0.08 + (U0 * 5) / (2 * PI * 0.02)) * 1e6, [r`Setengah lingkaran memberi $\frac12\cdot\frac{\mu_0I}{2R}=78.5$ µT.

Setiap kawat lurus mulai tepat di samping pusat dan panjangnya tak hingga ke satu arah saja, jadi memberi setengah medan kawat panjang, $\frac{\mu_0I}{4\pi R}=25$ µT. Arus di kedua kawat berlawanan dan berada di sisi yang berlawanan, sehingga medannya searah. Totalnya $78.5+50=129$ µT.`, r`The half circle gives $\frac12\cdot\frac{\mu_0I}{2R}=78.5$ µT.

Each straight wire starts right beside the centre and is infinite in one direction only, so it gives half the field of a long wire, $\frac{\mu_0I}{4\pi R}=25$ µT. The currents in the two wires are opposite and on opposite sides, so their fields point the same way. In total $78.5+50=129$ µT.`]),
    part([r`Sebuah cakram tipis berjari-jari $R=10$ cm bermuatan merata $\sigma=2$ µC/m². Cakram itu berputar pada sumbunya dengan $\omega=1000$ rad/s. Berapa medan magnet di pusatnya (dalam pT)?`, r`A thin disc of radius $R=10$ cm is evenly charged with $\sigma=2$ µC/m². It spins about its axis at $\omega=1000$ rad/s. What is the magnetic field at its centre (in pT)?`], '', ((U0 * 2e-6 * 1000 * 0.1) / 2) * 1e12, [r`Cincin berjari-jari $s$ dan selebar $ds$ bermuatan $\sigma2\pi s\,ds$ dan lewat $\frac\omega{2\pi}$ kali per detik. Jadi arusnya $dI=\sigma\omega s\,ds$, dan medannya di pusat $\frac{\mu_0dI}{2s}=\frac12\mu_0\sigma\omega\,ds$.

Jumlahkan dari 0 sampai $R$: $B=\frac{\mu_0\sigma\omega R}2=126$ pT. Muatan statis yang digerakkan dengan tangan memberi medan magnet yang sangat kecil.`, r`A ring of radius $s$ and width $ds$ carries the charge $\sigma2\pi s\,ds$, which passes $\frac\omega{2\pi}$ times per second. So its current is $dI=\sigma\omega s\,ds$, and its field at the centre $\frac{\mu_0dI}{2s}=\frac12\mu_0\sigma\omega\,ds$.

Add up from 0 to $R$: $B=\frac{\mu_0\sigma\omega R}2=126$ pT. Static charge moved mechanically gives a very small magnetic field.`]),
    part([r`Sebuah loop lingkaran berjari-jari $R=10$ cm dialiri arus. Pada jarak $z$ berapa di sepanjang sumbunya medannya tinggal $\frac18$ dari medan di pusat loop (dalam cm)?`, r`A circular loop of radius $R=10$ cm carries a current. At what distance $z$ along its axis is the field $\frac18$ of the field at the centre of the loop (in cm)?`], '', 10 * sqrt(3), [r`Perbandingan medan di pusat dan di jarak $z$ adalah $\left(1+\frac{z^2}{R^2}\right)^{3/2}$. Ini sama dengan 8 kalau isi kurungnya 4, jadi $z=\sqrt3R=17.3$ cm.`, r`The ratio of the field at the centre to that at distance $z$ is $\left(1+\frac{z^2}{R^2}\right)^{3/2}$. This equals 8 when the bracket is 4, so $z=\sqrt3R=17.3$ cm.`]),
    part([r`Sebuah solenoida, yaitu kumparan yang panjang, berukuran panjang 20 cm dan jari-jari 5 cm. Lilitannya 2000 per meter dan arusnya 1.5 A. Berapa medan tepat di tengahnya (dalam mT)?`, r`A solenoid, a long coil, is 20 cm long and 5 cm in radius. It has 2000 turns per metre and carries 1.5 A. What is the field exactly at its middle (in mT)?`], '', ((U0 * 3000 * 0.1) / sqrt(0.0125)) * 1000, [r`Jumlahkan medan semua lilitannya. Di tengah solenoida hasilnya $B=\mu_0nI\cos\alpha$, dengan $\alpha$ sudut antara sumbu dan garis dari titik tengah ke tepi ujungnya: $\cos\alpha=\frac{10}{\sqrt{10^2+5^2}}=0.894$.

$B=3.77\cdot0.894=3.37$ mT. Rumus untuk solenoida yang sangat panjang, $\mu_0nI$, di sini 12% terlalu besar.`, r`Add up the fields of all turns. At the middle of a solenoid the result is $B=\mu_0nI\cos\alpha$, with $\alpha$ the angle between the axis and the line from the middle to the rim of an end: $\cos\alpha=\frac{10}{\sqrt{10^2+5^2}}=0.894$.

$B=3.77\cdot0.894=3.37$ mT. The formula for a very long solenoid, $\mu_0nI$, is 12% too large here.`]),
    part([r`Medan magnet bumi mirip medan sebuah dipol magnet di pusatnya. Di kutub medannya 62 µT, dan jari-jari bumi $R=6371$ km. Berapa momen dipol $m$ bumi, dalam $10^{22}$ A m²? Di sumbu dipol berlaku $B=\frac{\mu_0}{4\pi}\cdot\frac{2m}{r^3}$.`, r`The Earth's magnetic field resembles that of a magnetic dipole at its centre. At the pole the field is 62 µT, and the Earth's radius is $R=6371$ km. What is the dipole moment $m$ of the Earth, in $10^{22}$ A m²? On the axis of a dipole $B=\frac{\mu_0}{4\pi}\cdot\frac{2m}{r^3}$.`], '', (62e-6 * 6.371e6 ** 3) / 2e-7 / 1e22, [r`Selesaikan untuk $m$: $m=\frac{BR^3}{2\cdot10^{-7}}=8.0\cdot10^{22}$ A m². Arus yang menghasilkannya mengalir di inti luar bumi, yang terbuat dari besi cair.`, r`Solve for $m$: $m=\frac{BR^3}{2\cdot10^{-7}}=8.0\cdot10^{22}$ A m². The currents that produce it flow in the Earth's outer core, which is made of liquid iron.`])),

  exam('em-x-ampere', 'em-ampere', 30, ['Arus yang terlingkupi', 'The current inside'],
    [r`**Hukum Ampère** mengatakan bahwa integral medan magnet di sepanjang lintasan tertutup sama dengan $\mu_0$ kali arus yang menembus lintasan itu:

$$\oint\vec B\cdot d\vec\ell=\mu_0I_{\text{in}}$$

Untuk susunan yang simetris terhadap sebuah sumbu lintasannya dipilih berupa lingkaran berjari-jari $r$, sehingga $B\cdot2\pi r=\mu_0I_{\text{in}}$. Pakai $\mu_0=4\pi\cdot10^{-7}$ T m/A.

Di dua bagian pertama sebuah kawat lurus yang panjang berjari-jari $a=2$ mm membawa arus 30 A, yang tersebar merata di seluruh penampangnya.`, r`**Ampère's law** says that the integral of the magnetic field along a closed path equals $\mu_0$ times the current passing through that path:

$$\oint\vec B\cdot d\vec\ell=\mu_0I_{\text{in}}$$

For arrangements that are symmetric about an axis the path is chosen as a circle of radius $r$, so that $B\cdot2\pi r=\mu_0I_{\text{in}}$. Use $\mu_0=4\pi\cdot10^{-7}$ T m/A.

In the first two parts a long straight wire of radius $a=2$ mm carries a current of 30 A, evenly spread over its cross-section.`], {},
    [r`Untuk inti besi dengan celah, medan $B$ sama besar di inti dan di celah. Hukum Ampère lalu memberi $\frac B{\mu_0}\left(\frac\ell{\mu_r}+g\right)=NI$, dengan $\ell$ panjang inti dan $g$ lebar celah.`, r`For the iron core with a gap, the field $B$ is equally large in core and gap. Ampère's law then gives $\frac B{\mu_0}\left(\frac\ell{\mu_r}+g\right)=NI$, with $\ell$ the length of the core and $g$ the width of the gap.`],
    part([r`Berapa medan magnet di dalam kawat itu, 1 mm dari sumbunya (dalam mT)?`, r`What is the magnetic field inside that wire, 1 mm from its axis (in mT)?`], '', 1.5, [r`Lingkaran berjari-jari $r<a$ hanya melingkupi bagian $\frac{r^2}{a^2}$ dari arusnya. Jadi $B=\frac{\mu_0Ir}{2\pi a^2}=1.5$ mT. Di dalam kawat medannya bertambah sebanding dengan $r$.`, r`A circle of radius $r<a$ encloses only the share $\frac{r^2}{a^2}$ of the current. So $B=\frac{\mu_0Ir}{2\pi a^2}=1.5$ mT. Inside the wire the field grows in proportion to $r$.`]),
    part([r`Di jarak berapa dari sumbu, di **luar** kawat, medannya sama besar dengan di bagian pertama (dalam mm)?`, r`At what distance from the axis, **outside** the wire, is the field as large as in the first part (in mm)?`], '', 4, [r`Di luar kawat seluruh arusnya terlingkupi, $B=\frac{\mu_0I}{2\pi r'}$. Samakan dengan medan di dalam: $\frac1{r'}=\frac r{a^2}$, jadi $r'=\frac{a^2}r=\frac{4}{1}=4$ mm.`, r`Outside the wire the whole current is enclosed, $B=\frac{\mu_0I}{2\pi r'}$. Set this equal to the field inside: $\frac1{r'}=\frac r{a^2}$, so $r'=\frac{a^2}r=\frac{4}{1}=4$ mm.`]),
    part([r`Sebuah pipa logam yang panjang berjari-jari dalam 1 mm dan jari-jari luar 2 mm. Pipa itu membawa 12 A yang tersebar merata di dindingnya. Berapa medan di dalam dinding, 1.5 mm dari sumbunya (dalam mT)?`, r`A long metal pipe has inner radius 1 mm and outer radius 2 mm. It carries 12 A, evenly spread over its wall. What is the field inside the wall, 1.5 mm from the axis (in mT)?`], '', 2 / 3, [r`Bagian dinding yang terlingkupi, menurut luasnya, $\frac{1.5^2-1^2}{2^2-1^2}=\frac{1.25}3$, jadi arus di dalamnya 5 A.

$B=\frac{\mu_0\cdot5}{2\pi\cdot0.0015}=\frac{2\cdot10^{-7}\cdot5}{0.0015}=0.667$ mT. Di lubang pipa medannya nol, karena tidak ada arus yang terlingkupi.`, r`The enclosed share of the wall, by area, is $\frac{1.5^2-1^2}{2^2-1^2}=\frac{1.25}3$, so the current inside is 5 A.

$B=\frac{\mu_0\cdot5}{2\pi\cdot0.0015}=\frac{2\cdot10^{-7}\cdot5}{0.0015}=0.667$ mT. In the bore of the pipe the field is zero, because no current is enclosed.`]),
    part([r`Toroida adalah kumparan yang dililitkan di inti berbentuk cincin. Toroida ini punya $N=400$ lilitan dengan arus 3 A dan inti udara. Penampang cincinnya persegi panjang, dari $r=5$ cm sampai 8 cm dan setinggi $h=1$ cm. Berapa fluks magnet lewat satu lilitan (dalam µWb)?`, r`A toroid is a coil wound on a ring-shaped core. This one has $N=400$ turns with a current of 3 A and an air core. The cross-section of the ring is a rectangle, from $r=5$ cm to 8 cm and of height $h=1$ cm. What is the magnetic flux through one turn (in µWb)?`], '', 2e-7 * 1200 * 0.01 * log(1.6) * 1e6, [r`Lingkaran berjari-jari $r$ di dalam cincin melingkupi arus $NI$, jadi $B=\frac{\mu_0NI}{2\pi r}$. Medannya tidak seragam, sehingga fluksnya diintegralkan:

$$\Phi=\int_{0.05}^{0.08}\frac{\mu_0NI}{2\pi r}h\,dr=\frac{\mu_0NIh}{2\pi}\ln1.6=1.13\ \mu\text{Wb}$$`, r`A circle of radius $r$ inside the ring encloses the current $NI$, so $B=\frac{\mu_0NI}{2\pi r}$. The field is not uniform, so the flux is an integral:

$$\Phi=\int_{0.05}^{0.08}\frac{\mu_0NI}{2\pi r}h\,dr=\frac{\mu_0NIh}{2\pi}\ln1.6=1.13\ \mu\text{Wb}$$`]),
    part([r`Sebuah elektromagnet punya inti besi sepanjang $\ell=30$ cm dengan $\mu_r=3000$ dan celah udara selebar $g=2$ mm. Medan di celahnya harus 0.8 T. Berapa $NI$ yang dibutuhkan, yaitu banyaknya lilitan kali arus dalam ampere-lilitan?`, r`An electromagnet has an iron core of length $\ell=30$ cm with $\mu_r=3000$ and an air gap $g=2$ mm wide. The field in the gap must be 0.8 T. What $NI$ is needed, the number of turns times the current, in ampere-turns?`], '', (0.8 * 0.0021) / U0, [r`Pakai rumus di petunjuk: $NI=\frac{0.8}{\mu_0}(0.0001+0.002)=1.34\cdot10^3$.

Suku pertama berasal dari besi sepanjang 30 cm dan suku kedua dari celah 2 mm. Celah yang tipis itu membutuhkan dua puluh kali lebih banyak daripada seluruh besinya.`, r`Use the formula in the hint: $NI=\frac{0.8}{\mu_0}(0.0001+0.002)=1.34\cdot10^3$.

The first term comes from the 30 cm of iron and the second from the 2 mm gap. That thin gap needs twenty times as much as all of the iron.`]),
    part([r`Medan magnet di dalam solenoida yang panjang mendorong lilitannya ke luar. Tekanannya sama dengan rapat energi medan, $\frac{B^2}{2\mu_0}$. Berapa tekanan pada dinding solenoida dengan medan 3 T (dalam MPa)?`, r`The magnetic field inside a long solenoid pushes its turns outwards. The pressure equals the energy density of the field, $\frac{B^2}{2\mu_0}$. What is the pressure on the wall of a solenoid with a field of 3 T (in MPa)?`], '', 9 / (2 * U0) / 1e6, [r`$\frac{9}{2\mu_0}=3.58$ MPa, sekitar 35 kali tekanan udara. Karena tekanannya sebanding dengan $B^2$, magnet yang sangat kuat bisa hancur oleh medannya sendiri.`, r`$\frac{9}{2\mu_0}=3.58$ MPa, about 35 times atmospheric pressure. As the pressure is proportional to $B^2$, very strong magnets can be destroyed by their own field.`])),

  exam('em-x-gaya', 'em-gaya', 35, ['Muatan yang dibelokkan', 'Bending charges'],
    [r`Muatan $q$ yang bergerak dengan kecepatan $\vec v$ di medan magnet mengalami **gaya Lorentz** $q\vec v\times\vec B$. Gaya ini tegak lurus kecepatan, jadi hanya membelokkan dan tidak mengubah laju. Kalau $\vec v$ tegak lurus $\vec B$, lintasannya lingkaran berjari-jari $R$ dengan $\frac{mv^2}R=qvB$, atau $mv=qBR$.

Kawat lurus sepanjang $\ell$ dengan arus $I$ yang tegak lurus medan mengalami gaya $IB\ell$.

Pakai massa proton $1.6726\cdot10^{-27}$ kg, $e=1.602\cdot10^{-19}$ C, satuan massa atom $1.6605\cdot10^{-27}$ kg, dan $g=9.8$ m/s². Semua laju di sini jauh lebih kecil dari laju cahaya, jadi relativitas tidak diperlukan.`, r`A charge $q$ moving with velocity $\vec v$ in a magnetic field feels the **Lorentz force** $q\vec v\times\vec B$. This force is perpendicular to the velocity, so it only deflects and does not change the speed. If $\vec v$ is perpendicular to $\vec B$, the path is a circle of radius $R$ with $\frac{mv^2}R=qvB$, or $mv=qBR$.

A straight wire of length $\ell$ carrying a current $I$ perpendicular to the field feels a force $IB\ell$.

Use the proton mass $1.6726\cdot10^{-27}$ kg, $e=1.602\cdot10^{-19}$ C, the atomic mass unit $1.6605\cdot10^{-27}$ kg, and $g=9.8$ m/s². All speeds here are far below the speed of light, so relativity is not needed.`], {},
    [r`Tulis momentumnya sebagai $p=qBR$, lalu dapatkan energinya dari $\frac{p^2}{2m}$.`, r`Write the momentum as $p=qBR$, then get the energy from $\frac{p^2}{2m}$.`],
    part([r`Angin matahari berisi proton yang bergerak dengan 400 km/s. Berapa jari-jari lintasan proton seperti itu di medan 50 µT, yaitu medan di dekat permukaan bumi (dalam m)?`, r`The solar wind contains protons moving at 400 km/s. What is the radius of the path of such a proton in a field of 50 µT, the field near the surface of the Earth (in m)?`], '', (mp * 4e5) / (e * 5e-5), [r`$R=\frac{mv}{eB}=83.5$ m. Ini jauh lebih kecil dari ukuran bumi, jadi proton-proton itu berbelok jauh sebelum sampai ke tanah. Medan bumi melindungi kita dari angin matahari.`, r`$R=\frac{mv}{eB}=83.5$ m. This is far smaller than the Earth, so these protons are turned away long before they reach the ground. The Earth's field shields us from the solar wind.`]),
    part([r`**Siklotron** mempercepat partikel dengan tegangan bolak-balik, sementara medan magnet membuatnya berputar di lingkaran yang makin besar. Sebuah siklotron punya medan 1.2 T dan jari-jari terbesar 0.5 m. Berapa energi gerak terbesar yang bisa dicapai proton di dalamnya (dalam MeV)?`, r`A **cyclotron** accelerates particles with an alternating voltage, while a magnetic field makes them go round in ever larger circles. A cyclotron has a field of 1.2 T and a largest radius of 0.5 m. What is the largest kinetic energy a proton can reach in it (in MeV)?`], '', (e * 0.36) / (2 * mp) / 1e6, [r`Di jari-jari terbesar momentumnya $p=eBR$, jadi energinya $\frac{(eBR)^2}{2m}=17.2$ MeV. Tegangan yang mempercepatnya tidak muncul di sini. Tegangan itu hanya menentukan berapa putaran yang diperlukan.`, r`At the largest radius the momentum is $p=eBR$, so the energy is $\frac{(eBR)^2}{2m}=17.2$ MeV. The accelerating voltage does not appear here. It only decides how many turns are needed.`]),
    part([r`Berapa frekuensi tegangan bolak-balik yang harus dipasang di siklotron itu, supaya setiap putaran proton dipercepat pada saat yang tepat (dalam MHz)?`, r`What frequency must the alternating voltage of that cyclotron have, so that the proton is accelerated at the right moment in every turn (in MHz)?`], '', (e * 1.2) / (2 * PI * mp) / 1e6, [r`Dari $mv=eBR$ kecepatan sudutnya $\frac vR=\frac{eB}m$, sehingga $f=\frac{eB}{2\pi m}=18.3$ MHz. Frekuensi ini tidak bergantung pada laju atau jari-jari, jadi tegangannya tidak perlu disesuaikan dari awal sampai akhir.`, r`From $mv=eBR$ the angular velocity is $\frac vR=\frac{eB}m$, so $f=\frac{eB}{2\pi m}=18.3$ MHz. This frequency depends on neither speed nor radius, so the voltage need not be adjusted from beginning to end.`]),
    part([r`Sebuah lapisan semikonduktor setebal $t=100$ µm dialiri arus 5 mA. Medan 0.3 T tegak lurus lapisan mendorong muatan ke satu sisi, sehingga di antara kedua sisinya timbul **tegangan Hall** $V_H=\frac{IB}{net}$, di sini 2.5 mV. Berapa rapat pembawa muatan $n$, dalam $10^{22}$ m⁻³?`, r`A semiconductor layer $t=100$ µm thick carries a current of 5 mA. A field of 0.3 T perpendicular to the layer pushes the charges to one side, so that a **Hall voltage** $V_H=\frac{IB}{net}$ appears between the two sides, here 2.5 mV. What is the density $n$ of charge carriers, in $10^{22}$ m⁻³?`], '', 1.5e-3 / (e * 1e-4 * 2.5e-3) / 1e22, [r`Selesaikan untuk $n$: $n=\frac{IB}{eV_Ht}=3.75\cdot10^{22}$ m⁻³. Ini jutaan kali lebih sedikit daripada di logam, dan karena itulah tegangan Hall di semikonduktor mudah diukur.`, r`Solve for $n$: $n=\frac{IB}{eV_Ht}=3.75\cdot10^{22}$ m⁻³. This is millions of times less than in a metal, which is why the Hall voltage of a semiconductor is easy to measure.`]),
    part([r`Dalam spektrometer massa ion ¹²C⁺ dan ¹⁴C⁺, bermassa 12 dan 14 satuan massa atom, dipercepat dari diam oleh tegangan 1 kV. Keduanya lalu masuk tegak lurus ke medan 0.1 T dan berputar tepat setengah lingkaran sebelum mengenai detektor. Berapa jarak antara kedua titik jatuhnya (dalam cm)?`, r`In a mass spectrometer ¹²C⁺ and ¹⁴C⁺ ions, of 12 and 14 atomic mass units, are accelerated from rest by a voltage of 1 kV. Both then enter a field of 0.1 T perpendicularly and make exactly a half circle before hitting a detector. How far apart are their landing points (in cm)?`], '', 2 * 10 * (sqrt(14) - sqrt(12)) * sqrt((2 * 1.6605e-27 * 1000) / e) * 100, [r`Tegangan memberi energi $eV=\frac{p^2}{2m}$, jadi $p=\sqrt{2meV}$. Jari-jarinya $r=\frac p{eB}=\frac1B\sqrt{\frac{2mV}e}$, yaitu 15.8 cm dan 17.0 cm.

Setiap ion mendarat sejauh satu garis tengah dari tempat masuknya. Selisih garis tengahnya 2.53 cm. Beginilah umur benda kuno ditentukan dari kandungan karbon-14.`, r`The voltage gives an energy $eV=\frac{p^2}{2m}$, so $p=\sqrt{2meV}$. The radius is $r=\frac p{eB}=\frac1B\sqrt{\frac{2mV}e}$, that is, 15.8 cm and 17.0 cm.

Each ion lands one diameter away from where it entered. The diameters differ by 2.53 cm. This is how the age of ancient objects is found from their carbon-14 content.`]),
    part([r`Sebuah batang logam bermassa 20 g sepanjang 25 cm terletak mendatar di medan magnet mendatar 0.4 T yang tegak lurus batang itu. Berapa arus yang harus mengalir di batang supaya melayang, tanpa ditopang?`, r`A metal rod of mass 20 g and length 25 cm lies horizontally in a horizontal magnetic field of 0.4 T perpendicular to the rod. What current must flow in the rod for it to hover without support?`], 'A', 1.96, [r`Gaya magnetnya harus tepat menahan berat batang: $IB\ell=mg$. Jadi $I=\frac{0.02\cdot9.8}{0.4\cdot0.25}=\frac{0.196}{0.1}=1.96$ A, dengan arah arus yang membuat gayanya ke atas.`, r`The magnetic force must exactly balance the weight of the rod: $IB\ell=mg$. So $I=\frac{0.02\cdot9.8}{0.4\cdot0.25}=\frac{0.196}{0.1}=1.96$ A, with the current in the direction that makes the force point upwards.`])),
];

const WAVES = [
  exam('em-x-faraday', 'em-faraday', 40, ['Batang, rel, dan loop', 'Rods, rails and loops'],
    [r`**Hukum Faraday** mengatakan bahwa tegangan yang timbul di sebuah loop sama dengan laju perubahan fluks magnet $\Phi$ yang menembusnya, $\mathcal E=-\frac{d\Phi}{dt}$. Batang sepanjang $\ell$ yang bergerak dengan laju $v$ tegak lurus medan $B$ jadi punya tegangan $B\ell v$ di antara ujung-ujungnya. Kalau arus $I$ mengalir di batang itu, medan menariknya dengan gaya $IB\ell$, yang melawan geraknya.

Bagian ketiga sampai kelima memakai susunan yang sama. Dua rel logam yang sejajar terletak mendatar dengan jarak $\ell=0.5$ m, dan medan $B=0.8$ T tegak lurus bidangnya. Batang logam bermassa $m=0.1$ kg meluncur di atas rel tanpa gesekan. Ujung rel dihubungkan oleh komponen yang disebut di setiap bagian, dan hambatan rel dan batang diabaikan. Pakai $g=9.8$ m/s².`, r`**Faraday's law** says that the voltage induced in a loop equals the rate of change of the magnetic flux $\Phi$ through it, $\mathcal E=-\frac{d\Phi}{dt}$. A rod of length $\ell$ moving at speed $v$ perpendicular to a field $B$ therefore has a voltage $B\ell v$ between its ends. If a current $I$ flows in the rod, the field pulls on it with a force $IB\ell$ that opposes the motion.

Parts three to five use the same arrangement. Two parallel metal rails lie horizontally, $\ell=0.5$ m apart, with a field $B=0.8$ T perpendicular to their plane. A metal rod of mass $m=0.1$ kg slides on the rails without friction. The ends of the rails are joined by the component named in each part, and the resistance of rails and rod is neglected. Use $g=9.8$ m/s².`], {},
    [r`Dengan kapasitor di ujung rel arusnya $C\frac{d(B\ell v)}{dt}$. Gaya magnetnya jadi sebanding dengan percepatan, seolah-olah massa batang bertambah.`, r`With a capacitor at the end of the rails the current is $C\frac{d(B\ell v)}{dt}$. The magnetic force is then proportional to the acceleration, as if the rod had extra mass.`],
    part([r`Sebuah kumparan dengan 100 lilitan dan luas 5 cm² berada di medan 0.8 T, dengan bidangnya tegak lurus medan. Hambatan rangkaian tertutupnya 4 Ω. Kumparan itu dibalik $180°$. Berapa muatan total yang mengalir selama pembalikan (dalam mC)?`, r`A coil of 100 turns and area 5 cm² is in a field of 0.8 T, with its plane perpendicular to the field. The resistance of its closed circuit is 4 Ω. The coil is flipped by $180°$. What total charge flows during the flip (in mC)?`], '', 20, [r`Muatannya $\int I\,dt=\frac1R\int\mathcal E\,dt=\frac{\Delta\Phi}R$, dan ini tidak bergantung pada seberapa cepat kumparan dibalik.

Fluksnya berubah dari $+NBA$ menjadi $-NBA$, jadi $Q=\frac{2NBA}R=\frac{2\cdot100\cdot0.8\cdot5\cdot10^{-4}}4=0.02$ C $=20$ mC.`, r`The charge is $\int I\,dt=\frac1R\int\mathcal E\,dt=\frac{\Delta\Phi}R$, which does not depend on how fast the coil is flipped.

The flux changes from $+NBA$ to $-NBA$, so $Q=\frac{2NBA}R=\frac{2\cdot100\cdot0.8\cdot5\cdot10^{-4}}4=0.02$ C $=20$ mC.`]),
    part([r`Sebuah batang logam sepanjang 0.5 m berputar pada salah satu ujungnya dengan 40 rad/s. Bidang putarnya tegak lurus medan 0.6 T. Berapa tegangan antara kedua ujung batang?`, r`A metal rod 0.5 m long rotates about one of its ends at 40 rad/s. Its plane of rotation is perpendicular to a field of 0.6 T. What is the voltage between the two ends of the rod?`], 'V', 3, [r`Titik sejauh $x$ dari poros bergerak dengan laju $\omega x$, jadi potongan $dx$ menyumbang $B\omega x\,dx$. Jumlahnya $\int_0^\ell B\omega x\,dx=\frac12B\omega\ell^2=\frac12\cdot0.6\cdot40\cdot0.25=3$ V.`, r`A point at distance $x$ from the pivot moves at speed $\omega x$, so a piece $dx$ contributes $B\omega x\,dx$. The sum is $\int_0^\ell B\omega x\,dx=\frac12B\omega\ell^2=\frac12\cdot0.6\cdot40\cdot0.25=3$ V.`]),
    part([r`Ujung rel dihubungkan dengan resistor $R=0.5$ Ω. Batang didorong sampai lajunya $v_0=4$ m/s lalu dilepas. Berapa jarak yang ditempuhnya sampai berhenti (dalam m)?`, r`The ends of the rails are joined by a resistor $R=0.5$ Ω. The rod is pushed to a speed $v_0=4$ m/s and then released. How far does it travel until it stops (in m)?`], '', 1.25, [r`Arusnya $\frac{B\ell v}R$, jadi gaya yang menahannya $\frac{B^2\ell^2}Rv$. Hukum kedua Newton memberi $m\dot v=-\frac{B^2\ell^2}Rv$.

Karena $v=\dot x$, kedua ruas bisa langsung diintegralkan terhadap waktu: $mv_0=\frac{B^2\ell^2}Rx$. Jadi $x=\frac{mRv_0}{B^2\ell^2}=4\cdot\frac{0.05}{0.16}=1.25$ m.`, r`The current is $\frac{B\ell v}R$, so the braking force is $\frac{B^2\ell^2}Rv$. Newton's second law gives $m\dot v=-\frac{B^2\ell^2}Rv$.

Since $v=\dot x$, both sides can be integrated over time directly: $mv_0=\frac{B^2\ell^2}Rx$. So $x=\frac{mRv_0}{B^2\ell^2}=4\cdot\frac{0.05}{0.16}=1.25$ m.`]),
    part([r`Dalam susunan bagian ketiga, berapa lama sampai laju batang tinggal separuh dari $v_0$?`, r`In the arrangement of the third part, how long does it take until the speed of the rod is half of $v_0$?`], 's', 0.3125 * log(2), [r`Penyelesaian persamaan geraknya $v=v_0e^{-t/\tau}$ dengan $\tau=\frac{mR}{B^2\ell^2}=0.3125$ s. Waktu paruhnya $\tau\ln2=0.217$ s, dan tidak bergantung pada laju awalnya.`, r`The solution of the equation of motion is $v=v_0e^{-t/\tau}$ with $\tau=\frac{mR}{B^2\ell^2}=0.3125$ s. The half-life is $\tau\ln2=0.217$ s, independent of the initial speed.`]),
    part([r`Resistornya diganti kapasitor kosong sebesar 0.25 F. Batang yang mula-mula diam ditarik dengan gaya tetap 0.3 N di sepanjang rel. Berapa percepatannya (dalam m/s²)?`, r`The resistor is replaced by an uncharged capacitor of 0.25 F. The rod, first at rest, is pulled along the rails with a constant force of 0.3 N. What is its acceleration (in m/s²)?`], '', 0.3 / 0.14, [r`Tegangan kapasitor selalu $B\ell v$, jadi arusnya $C B\ell a$ dan gaya magnetnya $CB^2\ell^2a$. Hukum kedua menjadi $F-CB^2\ell^2a=ma$:

$$a=\frac F{m+CB^2\ell^2}=\frac{0.3}{0.1+0.04}=2.14\text{ m/s}^2$$

Percepatannya tetap. Kapasitor menyimpan sebagian energi, dan bagi yang menarik rasanya seperti tambahan massa 0.04 kg.`, r`The voltage of the capacitor is always $B\ell v$, so the current is $C B\ell a$ and the magnetic force $CB^2\ell^2a$. The second law becomes $F-CB^2\ell^2a=ma$:

$$a=\frac F{m+CB^2\ell^2}=\frac{0.3}{0.1+0.04}=2.14\text{ m/s}^2$$

The acceleration is constant. The capacitor stores part of the energy, and to whoever pulls it feels like an extra mass of 0.04 kg.`]),
    part([r`Sebuah loop kawat berbentuk persegi dengan sisi 10 cm, massa 10 g dan hambatan 0.02 Ω jatuh dengan bidangnya tegak. Medan mendatar 1 T tegak lurus loop hanya ada di atas sebuah garis batas. Sisi bawah loop sudah di bawah batas itu, sedangkan sisi atasnya masih di dalam medan. Berapa laju akhirnya selama keadaan ini berlangsung (dalam m/s)?`, r`A square wire loop with 10 cm sides, mass 10 g and resistance 0.02 Ω falls with its plane vertical. A horizontal field of 1 T perpendicular to the loop exists only above a certain boundary line. The lower side of the loop is already below that boundary, while the upper side is still in the field. What is its terminal speed while this lasts (in m/s)?`], '', 0.196, [r`Hanya sisi atas yang memotong medan, jadi tegangannya $B\ell v$ dan gaya yang menahannya $\frac{B^2\ell^2v}R$. Kedua sisi tegaknya merasakan gaya ke samping yang saling menghapus.

Laju akhirnya tercapai kalau gaya itu sama dengan berat: $v=\frac{mgR}{B^2\ell^2}=\frac{0.098\cdot0.02}{0.01}=0.196$ m/s.`, r`Only the upper side cuts through the field, so the voltage is $B\ell v$ and the braking force $\frac{B^2\ell^2v}R$. The two vertical sides feel sideways forces that cancel.

Terminal speed is reached when that force equals the weight: $v=\frac{mgR}{B^2\ell^2}=\frac{0.098\cdot0.02}{0.01}=0.196$ m/s.`])),

  exam('em-x-induktansi', 'em-induktansi', 35, ['Dari geometri ke henry', 'From geometry to henries'],
    [r`**Induktansi** $L$ sebuah kumparan adalah fluks total lewat semua lilitannya dibagi arusnya, $L=\frac{N\Phi}I$. Satuannya henry. Nilainya hanya bergantung pada bentuk dan bahan inti. Energi yang tersimpan $\frac12LI^2$, dan per volume $\frac{B^2}{2\mu_0}$ di udara.

**Induktansi bersama** $M$ dua kumparan adalah fluks total di kumparan yang satu per ampere arus di kumparan yang lain. Nilainya sama ke dua arah.

Pakai $\mu_0=4\pi\cdot10^{-7}$ H/m. Untuk inti magnetik, $\mu_r$ menyatakan berapa kali lebih mudah medan lewat di bahan itu dibandingkan di udara.`, r`The **inductance** $L$ of a coil is the total flux through all its turns divided by its current, $L=\frac{N\Phi}I$. Its unit is the henry. It depends only on the shape and the core material. The stored energy is $\frac12LI^2$, and per volume $\frac{B^2}{2\mu_0}$ in air.

The **mutual inductance** $M$ of two coils is the total flux in one coil per ampere of current in the other. It is the same both ways.

Use $\mu_0=4\pi\cdot10^{-7}$ H/m. For a magnetic core, $\mu_r$ tells how many times more easily the field passes through that material than through air.`], {},
    [r`Dua kumparan yang disambung seri punya induktansi total $L_1+L_2\pm2M$. Tandanya bergantung pada apakah medannya searah atau berlawanan.`, r`Two coils connected in series have the total inductance $L_1+L_2\pm2M$. The sign depends on whether their fields point the same or opposite ways.`],
    part([r`Sebuah toroida dengan inti udara punya $N=500$ lilitan. Penampang cincinnya persegi panjang, dari jari-jari $a=4$ cm sampai $b=6$ cm dan setinggi $h=2$ cm. Berapa induktansinya (dalam mH)?`, r`A toroid with an air core has $N=500$ turns. The cross-section of its ring is a rectangle, from radius $a=4$ cm to $b=6$ cm and of height $h=2$ cm. What is its inductance (in mH)?`], '', 2e-7 * 2.5e5 * 0.02 * log(1.5) * 1000, [r`Hukum Ampère memberi $B=\frac{\mu_0NI}{2\pi r}$ di dalam cincin. Fluks satu lilitannya $\frac{\mu_0NIh}{2\pi}\ln\frac ba$. Dikalikan $N$ dan dibagi $I$:

$$L=\frac{\mu_0N^2h}{2\pi}\ln\frac ba=0.405\text{ mH}$$`, r`Ampère's law gives $B=\frac{\mu_0NI}{2\pi r}$ inside the ring. The flux of one turn is $\frac{\mu_0NIh}{2\pi}\ln\frac ba$. Multiplied by $N$ and divided by $I$:

$$L=\frac{\mu_0N^2h}{2\pi}\ln\frac ba=0.405\text{ mH}$$`]),
    part([r`Inti toroida itu diganti dengan ferit yang punya $\mu_r=1000$, dengan celah udara $g=1$ mm. Panjang rata-rata intinya $\ell=31.4$ cm dan luas penampangnya $A=4$ cm². Berapa induktansinya sekarang (dalam mH)?`, r`The core of that toroid is replaced by ferrite with $\mu_r=1000$ and an air gap of $g=1$ mm. The mean length of the core is $\ell=31.4$ cm and its cross-section $A=4$ cm². What is its inductance now (in mH)?`], '', ((U0 * 2.5e5 * 4e-4) / (0.314 / 1000 + 0.001)) * 1000, [r`Medannya sama besar di ferit dan di celah. Dari hukum Ampère $B=\frac{\mu_0NI}{\ell/\mu_r+g}$, dan $L=\frac{NBA}I$:

$$L=\frac{\mu_0N^2A}{\ell/\mu_r+g}=95.6\text{ mH}$$

Celah 1 mm berpengaruh tiga kali lebih besar daripada seluruh feritnya. Karena itu $L$ hampir hanya ditentukan oleh lebar celah, yang bisa dibuat dengan tepat.`, r`The field is equally large in ferrite and gap. By Ampère's law $B=\frac{\mu_0NI}{\ell/\mu_r+g}$, and $L=\frac{NBA}I$:

$$L=\frac{\mu_0N^2A}{\ell/\mu_r+g}=95.6\text{ mH}$$

The 1 mm gap matters three times as much as all of the ferrite. So $L$ is set almost entirely by the width of the gap, which can be made precisely.`]),
    part([r`Magnet sebuah alat MRI menghasilkan medan 1.5 T yang kira-kira seragam di volume 0.3 m³. Berapa energi yang tersimpan di medan itu (dalam kJ)?`, r`The magnet of an MRI scanner produces a field of 1.5 T that is roughly uniform over a volume of 0.3 m³. How much energy is stored in that field (in kJ)?`], '', ((2.25 * 0.3) / (2 * U0)) / 1000, [r`Rapat energinya $\frac{B^2}{2\mu_0}$ dikali volumenya: $\frac{2.25}{2\mu_0}\cdot0.3=269$ kJ. Energi sebesar ini dimiliki mobil 1 ton yang berjalan 83 km/jam. Kalau magnetnya tiba-tiba berhenti superkonduktor, semua energi itu menjadi panas.`, r`The energy density $\frac{B^2}{2\mu_0}$ times the volume: $\frac{2.25}{2\mu_0}\cdot0.3=269$ kJ. A 1 tonne car travelling at 83 km/h has this much energy. If the magnet suddenly stops superconducting, all of it turns into heat.`]),
    part([r`Dua kawat lurus yang sejajar berjari-jari $a=1$ mm, dan sumbunya berjarak $d=10$ mm. Arusnya sama besar dan berlawanan arah. Berapa induktansinya per meter, kalau hanya medan di ruang di antara kedua kawat yang dihitung (dalam µH)?`, r`Two straight parallel wires have radius $a=1$ mm, and their axes are $d=10$ mm apart. Their currents are equal and opposite. What is their inductance per metre, counting only the field in the space between the wires (in µH)?`], '', 0.4 * log(9), [r`Di antara kedua kawat medan keduanya searah. Fluks per meter jadi dua kali fluks dari satu kawat, dari permukaannya di $a$ sampai permukaan kawat lain di $d-a$:

$$L=\frac2I\int_a^{d-a}\frac{\mu_0I}{2\pi r}dr=\frac{\mu_0}\pi\ln\frac{d-a}a=0.879\ \mu\text{H}$$`, r`Between the wires both fields point the same way. The flux per metre is therefore twice the flux of one wire, from its surface at $a$ to the surface of the other wire at $d-a$:

$$L=\frac2I\int_a^{d-a}\frac{\mu_0I}{2\pi r}dr=\frac{\mu_0}\pi\ln\frac{d-a}a=0.879\ \mu\text{H}$$`]),
    part([r`Sebuah solenoida yang sangat panjang punya 1500 lilitan per meter dan jari-jari 2 cm. Di sekeliling luarnya dililitkan kumparan kedua dengan 40 lilitan. Berapa induktansi bersama $M$ keduanya (dalam µH)?`, r`A very long solenoid has 1500 turns per metre and radius 2 cm. A second coil of 40 turns is wound around the outside. What is the mutual inductance $M$ of the two (in µH)?`], '', U0 * 6e4 * PI * 4e-4 * 1e6, [r`Medan solenoida $\mu_0nI$ hanya ada di dalam jari-jarinya. Setiap lilitan luar dilewati fluks $\mu_0nI\cdot\pi R^2$, jadi $M=\mu_0nN\pi R^2=94.7$ µH.

Longgarnya lilitan luar tidak berpengaruh, karena di luar solenoida medannya nol.`, r`The field $\mu_0nI$ of the solenoid exists only within its radius. Each outer turn is crossed by the flux $\mu_0nI\cdot\pi R^2$, so $M=\mu_0nN\pi R^2=94.7$ µH.

How loose the outer turns are does not matter, because the field outside the solenoid is zero.`]),
    part([r`Dua kumparan yang berdekatan disambung seri, dan induktansi totalnya 9 mH. Kalau sambungan salah satunya dibalik, totalnya 3 mH. Diketahui $L_1=2$ mH. Berapa **koefisien kopling** $\frac M{\sqrt{L_1L_2}}$, yang menyatakan bagian fluks yang dipakai bersama?`, r`Two coils close together are connected in series, with a total inductance of 9 mH. If the connections of one are reversed, the total is 3 mH. It is known that $L_1=2$ mH. What is the **coupling coefficient** $\frac M{\sqrt{L_1L_2}}$, which states the share of flux they have in common?`], '', 1.5 / sqrt(8), [r`$L_1+L_2+2M=9$ dan $L_1+L_2-2M=3$. Selisihnya memberi $M=1.5$ mH dan jumlahnya $L_1+L_2=6$ mH, jadi $L_2=4$ mH.

Koefisiennya $\frac{1.5}{\sqrt{2\cdot4}}=0.530$. Nilainya selalu di antara 0 dan 1.`, r`$L_1+L_2+2M=9$ and $L_1+L_2-2M=3$. The difference gives $M=1.5$ mH and the sum $L_1+L_2=6$ mH, so $L_2=4$ mH.

The coefficient is $\frac{1.5}{\sqrt{2\cdot4}}=0.530$. It always lies between 0 and 1.`])),

  exam('em-x-maxwell', 'em-maxwell', 40, ['Di dalam celah kapasitor', 'Inside the gap of a capacitor'],
    [r`Di celah sebuah kapasitor tidak ada muatan yang lewat, tetapi medan listriknya berubah. Maxwell menemukan bahwa medan listrik yang berubah menghasilkan medan magnet seperti sebuah arus. **Arus perpindahan** lewat luas $A$ adalah $\varepsilon_0A\frac{dE}{dt}$. Kalau arus ini dihitung, hukum Ampère berlaku juga di celah.

Di empat bagian pertama kapasitornya terdiri dari dua pelat bundar berjari-jari $R=6$ cm yang berjarak $d=2$ mm di udara. Tegangannya $200\sin\omega t$ volt, dengan frekuensi 1 MHz. Medan listriknya dianggap seragam di antara pelat.

Pakai $\varepsilon_0=8.854\cdot10^{-12}$ F/m, $\mu_0=4\pi\cdot10^{-7}$ T m/A dan $c=2.998\cdot10^8$ m/s.`, r`No charge passes through the gap of a capacitor, but the electric field there changes. Maxwell found that a changing electric field produces a magnetic field just like a current. The **displacement current** through an area $A$ is $\varepsilon_0A\frac{dE}{dt}$. If this current is counted, Ampère's law holds in the gap too.

In the first four parts the capacitor consists of two circular plates of radius $R=6$ cm, $d=2$ mm apart in air. The voltage is $200\sin\omega t$ volts, at a frequency of 1 MHz. The electric field between the plates is taken as uniform.

Use $\varepsilon_0=8.854\cdot10^{-12}$ F/m, $\mu_0=4\pi\cdot10^{-7}$ T m/A and $c=2.998\cdot10^8$ m/s.`], {},
    [r`Pakai hukum Ampère pada lingkaran berjari-jari $r$ di dalam celah: $2\pi rB=\mu_0\varepsilon_0\pi r^2\dot E$.`, r`Use Ampère's law on a circle of radius $r$ inside the gap: $2\pi rB=\mu_0\varepsilon_0\pi r^2\dot E$.`],
    part([r`Berapa nilai puncak arus perpindahan total di celah?`, r`What is the peak value of the total displacement current in the gap?`], 'A', ((E0 * PI * 0.0036) / 0.002) * 200 * 2e6 * PI, [r`$\varepsilon_0A\frac{dE}{dt}=\frac{\varepsilon_0A}d\cdot\frac{dV}{dt}=C\frac{dV}{dt}$, yang tepat sama dengan arus di kabel. Kapasitansinya $C=\frac{\varepsilon_0\pi R^2}d=50.1$ pF, jadi puncaknya $\omega CV_0=0.0629$ A.`, r`$\varepsilon_0A\frac{dE}{dt}=\frac{\varepsilon_0A}d\cdot\frac{dV}{dt}=C\frac{dV}{dt}$, exactly equal to the current in the leads. The capacitance is $C=\frac{\varepsilon_0\pi R^2}d=50.1$ pF, so the peak is $\omega CV_0=0.0629$ A.`]),
    part([r`Berapa nilai puncak medan magnet di tepi pelat, yaitu di $r=6$ cm (dalam µT)?`, r`What is the peak magnetic field at the edge of the plates, at $r=6$ cm (in µT)?`], '', ((2e-7 * ((E0 * PI * 0.0036) / 0.002) * 200 * 2e6 * PI) / 0.06) * 1e6, [r`Lingkaran di tepi pelat melingkupi seluruh arus perpindahan, jadi medannya sama seperti di sekitar kawat dengan arus itu: $B=\frac{\mu_0I}{2\pi R}=0.210$ µT.`, r`The circle at the edge of the plates encloses the whole displacement current, so the field is that around a wire with this current: $B=\frac{\mu_0I}{2\pi R}=0.210$ µT.`]),
    part([r`Berapa nilai puncak medan magnet di dalam celah, 2 cm dari sumbunya (dalam µT)?`, r`What is the peak magnetic field inside the gap, 2 cm from the axis (in µT)?`], '', ((2e-7 * ((E0 * PI * 0.0036) / 0.002) * 200 * 2e6 * PI) / 0.18) * 1e6, [r`Arus yang terlingkupi sebanding dengan $r^2$ dan kelilingnya dengan $r$, jadi di dalam celah $B$ sebanding dengan $r$. Di sepertiga jari-jari medannya sepertiga dari yang di tepi: 0.0699 µT.`, r`The enclosed current is proportional to $r^2$ and the circumference to $r$, so inside the gap $B$ is proportional to $r$. At a third of the radius the field is a third of that at the edge: 0.0699 µT.`]),
    part([r`Bandingkan energi yang tersimpan di celah: puncak energi magnetnya dibagi puncak energi listriknya. Berapa hasilnya, dikalikan $10^7$?`, r`Compare the energies stored in the gap: the peak magnetic energy divided by the peak electric energy. What is the result, multiplied by $10^7$?`], '', (((2e6 * PI * 0.06) / C) ** 2 / 8) * 1e7, [r`Di dalam celah $B(r)=\frac{\mu_0\varepsilon_0\omega E_0}2r$. Rapat energi magnetnya $\frac{B^2}{2\mu_0}$ dirata-ratakan di seluruh cakram, dengan rata-rata $r^2$ sama dengan $\frac{R^2}2$. Dibagi rapat energi listrik $\frac12\varepsilon_0E_0^2$ hasilnya

$$\frac{\omega^2R^2}{8c^2}=1.98\cdot10^{-7}$$

Energi magnetnya baru berarti kalau pelatnya hampir sebesar panjang gelombang, di sini 300 m. Karena itu benda ini boleh disebut kapasitor saja.`, r`Inside the gap $B(r)=\frac{\mu_0\varepsilon_0\omega E_0}2r$. The magnetic energy density $\frac{B^2}{2\mu_0}$ is averaged over the disc, where the mean of $r^2$ is $\frac{R^2}2$. Divided by the electric energy density $\frac12\varepsilon_0E_0^2$ this gives

$$\frac{\omega^2R^2}{8c^2}=1.98\cdot10^{-7}$$

The magnetic energy matters only when the plates are almost as large as the wavelength, here 300 m. That is why we may simply call this object a capacitor.`]),
    part([r`Medan listrik di udara mengenai permukaan kaca dengan $\kappa=5$. Di udara arah medan membentuk sudut $60°$ dengan normal, yaitu garis yang tegak lurus permukaan. Tidak ada muatan bebas di permukaan. Berapa sudut medan terhadap normal di dalam kaca?`, r`An electric field in air meets the surface of glass with $\kappa=5$. In air the field makes an angle of $60°$ with the normal, the line perpendicular to the surface. There is no free charge on the surface. What angle does the field make with the normal inside the glass?`], '°', atan(5 * tan(60 * D)) / D, [r`Menurut syarat batas komponen yang sejajar permukaan, $E_\parallel$, sama di kedua sisi. Tanpa muatan bebas $\kappa E_\perp$ juga sama, jadi komponen tegak lurus di kaca lima kali lebih kecil.

Karena $\tan\theta=\frac{E_\parallel}{E_\perp}$, didapat $\tan\theta_2=5\tan60°$ dan $\theta_2=83.4°$.`, r`By the boundary conditions the component along the surface, $E_\parallel$, is the same on both sides. Without free charge $\kappa E_\perp$ is the same too, so the perpendicular component in the glass is five times smaller.

Since $\tan\theta=\frac{E_\parallel}{E_\perp}$, we get $\tan\theta_2=5\tan60°$ and $\theta_2=83.4°$.`]),
    part([r`Tanah yang basah punya $\sigma=0.01$ S/m dan $\kappa=10$. Sebuah gelombang radio 1 MHz masuk ke dalamnya. Berapa perbandingan arus biasa (arus konduksi) dan arus perpindahan di tanah itu?`, r`Moist soil has $\sigma=0.01$ S/m and $\kappa=10$. A radio wave of 1 MHz enters it. What is the ratio of the ordinary (conduction) current to the displacement current in the soil?`], '', 0.01 / (2e6 * PI * 10 * E0), [r`Per luas arus konduksinya $\sigma E$ dan arus perpindahannya $\omega\kappa\varepsilon_0E$. Perbandingannya $\frac\sigma{\omega\kappa\varepsilon_0}=18.0$.

Untuk radio AM tanah basah jadi berperilaku seperti konduktor. Untuk radar di beberapa GHz perbandingannya ribuan kali lebih kecil, dan tanah yang sama lebih mirip isolator.`, r`Per area the conduction current is $\sigma E$ and the displacement current $\omega\kappa\varepsilon_0E$. Their ratio is $\frac\sigma{\omega\kappa\varepsilon_0}=18.0$.

For AM radio moist soil therefore behaves like a conductor. For radar at a few GHz the ratio is thousands of times smaller, and the same soil is more like an insulator.`])),

  exam('em-x-gelombang', 'em-gelombang', 35, ['Cahaya yang mendorong', 'Light that pushes'],
    [r`Gelombang elektromagnetik membawa energi dan momentum. **Intensitas** rata-ratanya, yaitu daya per luas, adalah $\bar S=\frac{E_0^2}{2\mu_0c}$, dengan $E_0$ amplitudo medan listriknya. Kalau diserap seluruhnya, gelombang itu menekan permukaan dengan **tekanan radiasi** $\frac{\bar S}c$. Kalau dipantulkan seluruhnya, tekanannya dua kali lipat.

Pakai $\mu_0c=376.7$ Ω, $c=2.998\cdot10^8$ m/s dan $\mu_0=4\pi\cdot10^{-7}$ H/m. Di jarak bumi intensitas cahaya matahari 1361 W/m², dan gravitasi **matahari** memberi percepatan $5.93\cdot10^{-3}$ m/s².`, r`An electromagnetic wave carries energy and momentum. Its average **intensity**, power per area, is $\bar S=\frac{E_0^2}{2\mu_0c}$, with $E_0$ the amplitude of its electric field. If it is completely absorbed, the wave presses on the surface with the **radiation pressure** $\frac{\bar S}c$. If it is completely reflected, the pressure is twice as large.

Use $\mu_0c=376.7$ Ω, $c=2.998\cdot10^8$ m/s and $\mu_0=4\pi\cdot10^{-7}$ H/m. At the Earth's distance the intensity of sunlight is 1361 W/m², and the gravity of the **Sun** gives an acceleration of $5.93\cdot10^{-3}$ m/s².`], {},
    [r`Untuk butir debu, cahaya menekan penampangnya $\pi a^2$, sedangkan gravitasi menarik seluruh massanya $\frac43\pi a^3\rho$.`, r`For the dust grain, light presses on its cross-section $\pi a^2$, while gravity pulls on its whole mass $\frac43\pi a^3\rho$.`],
    part([r`Sebuah pemancar Wi-Fi memancarkan 100 mW merata ke segala arah. Berapa amplitudo medan listriknya sejauh 3 m (dalam V/m)?`, r`A Wi-Fi transmitter radiates 100 mW evenly in all directions. What is the amplitude of its electric field at a distance of 3 m (in V/m)?`], '', sqrt((2 * U0 * C * 0.1) / (36 * PI)), [r`Dayanya tersebar di bola berjari-jari 3 m: $\bar S=\frac{0.1}{4\pi\cdot9}=8.84\cdot10^{-4}$ W/m². Jadi $E_0=\sqrt{2\mu_0c\bar S}=0.816$ V/m.`, r`The power is spread over a sphere of radius 3 m: $\bar S=\frac{0.1}{4\pi\cdot9}=8.84\cdot10^{-4}$ W/m². So $E_0=\sqrt{2\mu_0c\bar S}=0.816$ V/m.`]),
    part([r`Sebuah penunjuk laser memancarkan 5 mW dalam berkas dengan penampang 1 mm². Berapa amplitudo medan listrik di dalam berkasnya (dalam V/m)?`, r`A laser pointer emits 5 mW in a beam with a cross-section of 1 mm². What is the amplitude of the electric field in the beam (in V/m)?`], '', sqrt(2 * U0 * C * 5000), [r`Intensitasnya $\frac{5\cdot10^{-3}}{10^{-6}}=5000$ W/m², hampir empat kali cahaya matahari. $E_0=\sqrt{2\cdot376.7\cdot5000}=1.94\cdot10^3$ V/m. Karena itu berkas laser sekecil ini pun tidak boleh diarahkan ke mata.`, r`Its intensity is $\frac{5\cdot10^{-3}}{10^{-6}}=5000$ W/m², almost four times that of sunlight. $E_0=\sqrt{2\cdot376.7\cdot5000}=1.94\cdot10^3$ V/m. That is why even so weak a laser beam must not be pointed at eyes.`]),
    part([r`Laser pemotong berdaya 1 kW mengenai cermin secara tegak lurus dan dipantulkan seluruhnya. Berapa gaya cahaya pada cermin itu (dalam µN)?`, r`A cutting laser of 1 kW hits a mirror head on and is completely reflected. What force does the light exert on the mirror (in µN)?`], '', (2000 / C) * 1e6, [r`Cahaya berdaya $P$ membawa momentum $\frac Pc$ per detik. Karena dipantulkan, perubahan momentumnya dua kali itu: $F=\frac{2P}c=6.67$ µN, kira-kira berat sebutir pasir yang besar.`, r`Light of power $P$ carries the momentum $\frac Pc$ per second. As it is reflected, the change of momentum is twice that: $F=\frac{2P}c=6.67$ µN, about the weight of a large grain of sand.`]),
    part([r`**Kedalaman kulit** $\delta=\sqrt{\frac{2\rho}{\omega\mu_0}}$ adalah kedalaman tempat medan di dalam logam mengecil $e$ kali. Aluminium punya hambatan jenis $\rho=2.65\cdot10^{-8}$ Ωm. Berapa kedalaman kulitnya di frekuensi listrik rumah, 50 Hz (dalam mm)?`, r`The **skin depth** $\delta=\sqrt{\frac{2\rho}{\omega\mu_0}}$ is the depth at which the field in a metal has shrunk by a factor $e$. Aluminium has resistivity $\rho=2.65\cdot10^{-8}$ Ωm. What is its skin depth at the frequency of mains electricity, 50 Hz (in mm)?`], '', sqrt((2 * 2.65e-8) / (100 * PI * U0)) * 1000, [r`Dengan $\omega=2\pi\cdot50$ rad/s hasilnya $\delta=11.6$ mm. Kabel jaringan listrik yang jauh lebih tebal dari ini membuang bahan, sebab arus bolak-balik hampir tidak mengalir di tengahnya.`, r`With $\omega=2\pi\cdot50$ rad/s the result is $\delta=11.6$ mm. A power line much thicker than this wastes metal, because alternating current hardly flows in its middle.`]),
    part([r`Sebuah antena di papan rangkaian dibuat sepanjang seperempat panjang gelombang. Bahan papannya punya $\kappa=4$, dan frekuensinya 2.4 GHz. Berapa panjangnya, kalau gelombangnya dianggap seluruhnya berjalan di bahan papan (dalam mm)?`, r`An antenna on a circuit board is made a quarter of a wavelength long. The board material has $\kappa=4$, and the frequency is 2.4 GHz. How long is it, if the wave is taken to travel entirely in the board material (in mm)?`], '', (C / (8 * 2.4e9)) * 1000, [r`Di bahan itu gelombang berjalan dengan $\frac c{\sqrt\kappa}=\frac c2$. Panjang gelombangnya $\frac c{2f}$, dan seperempatnya $\frac{c}{4\sqrt\kappa f}=15.6$ mm.`, r`In this material the wave travels at $\frac c{\sqrt\kappa}=\frac c2$. Its wavelength is $\frac c{2f}$, and a quarter of it $\frac{c}{4\sqrt\kappa f}=15.6$ mm.`]),
    part([r`Butir debu berbentuk bola yang hitam, dengan massa jenis 2000 kg/m³, ditekan menjauh oleh cahaya matahari dan ditarik mendekat oleh gravitasi matahari. Pada jari-jari $a$ berapa kedua gaya itu tepat seimbang (dalam µm)?`, r`A black spherical dust grain of density 2000 kg/m³ is pushed away by sunlight and pulled in by the Sun's gravity. At which radius $a$ do the two forces exactly balance (in µm)?`], '', ((3 * 1361) / (4 * C * 2000 * 5.93e-3)) * 1e6, [r`Butir yang hitam menyerap semua cahaya, jadi $\frac{\bar S}c\pi a^2=\frac43\pi a^3\rho g_\odot$, dengan $g_\odot$ percepatan gravitasi matahari. Selesaikan: $a=\frac{3\bar S}{4c\rho g_\odot}=0.287$ µm.

Kedua gaya mengecil sebagai $\frac1{r^2}$, jadi keseimbangannya berlaku di semua jarak. Butir yang lebih kecil didorong pergi, dan itulah yang membentuk ekor debu komet.`, r`A black grain absorbs all light, so $\frac{\bar S}c\pi a^2=\frac43\pi a^3\rho g_\odot$, with $g_\odot$ the acceleration of the Sun's gravity. Solve: $a=\frac{3\bar S}{4c\rho g_\odot}=0.287$ µm.

Both forces shrink as $\frac1{r^2}$, so the balance holds at every distance. Smaller grains are blown away, and that is what forms the dust tail of a comet.`])),

  exam('em-x-interferensi', 'em-interferensi', 35, ['Kisi, film, dan antena', 'Gratings, films and antennas'],
    [r`Kalau dua gelombang bertemu, medannya dijumlahkan. Hasilnya bergantung pada **beda jalan**, yaitu selisih jarak yang ditempuh keduanya. Beda jalan kelipatan bulat dari $\lambda$ membuat keduanya saling memperkuat, dan setengah $\lambda$ membuatnya saling menghapus.

Gelombang yang memantul di batas menuju bahan dengan indeks bias yang lebih **besar** berbalik tanda, dan ini setara dengan tambahan beda jalan $\frac\lambda2$. Pantulan menuju indeks yang lebih kecil tidak berbalik tanda. Di dalam bahan berindeks $n$ panjang gelombangnya $\frac\lambda n$.

Semua gelombang di soal ini datang tegak lurus ke celah, kisi atau lapisannya, kecuali disebut lain.`, r`When two waves meet, their fields add. The result depends on the **path difference**, the difference of the distances they have travelled. A path difference of a whole multiple of $\lambda$ makes them reinforce each other, and half of $\lambda$ makes them cancel.

A wave reflected at a boundary towards a material of **larger** refractive index changes sign, which equals an extra path difference of $\frac\lambda2$. A reflection towards a smaller index does not change sign. Inside a material of index $n$ the wavelength is $\frac\lambda n$.

All waves in this problem arrive perpendicular to the slit, grating or film, unless stated otherwise.`], {},
    [r`Untuk setiap bagian tulis dulu beda jalan atau beda fase antara dua gelombang yang bertetangga.`, r`For each part first write down the path or phase difference between two neighbouring waves.`],
    part([r`Sebuah **kisi**, yaitu lempeng dengan sangat banyak celah yang berjarak sama, punya 500 garis per mm. Kisi itu disinari cahaya 633 nm. Pada sudut berapa muncul berkas orde kedua, yaitu yang beda jalannya $2\lambda$?`, r`A **grating**, a plate with very many equally spaced slits, has 500 lines per mm. It is lit with light of 633 nm. At what angle does the second-order beam appear, the one with a path difference of $2\lambda$?`], '°', asin(0.633) / D, [r`Jarak celahnya $d=\frac1{500}$ mm $=2000$ nm. Beda jalan celah yang bertetangga $d\sin\theta$, jadi $\sin\theta=\frac{2\cdot633}{2000}=0.633$ dan $\theta=39.3°$.`, r`The slit spacing is $d=\frac1{500}$ mm $=2000$ nm. The path difference of neighbouring slits is $d\sin\theta$, so $\sin\theta=\frac{2\cdot633}{2000}=0.633$ and $\theta=39.3°$.`]),
    part([r`Berapa orde tertinggi yang masih terlihat dengan kisi dan cahaya itu?`, r`What is the highest order still visible with that grating and light?`], '', 3, [r`$\sin\theta$ tidak bisa lebih dari 1, jadi $m\le\frac d\lambda=\frac{2000}{633}=3.16$. Orde terbesar yang bulat adalah 3.`, r`$\sin\theta$ cannot exceed 1, so $m\le\frac d\lambda=\frac{2000}{633}=3.16$. The largest whole order is 3.`], 0),
    part([r`Cahaya laser 532 nm lewat di celah tunggal selebar $a=0.1$ mm dan jatuh di layar sejauh $L=1.5$ m. Berapa lebar pita terang di tengah, diukur di antara dua garis gelap di sampingnya (dalam mm)?`, r`Laser light of 532 nm passes through a single slit $a=0.1$ mm wide and falls on a screen $L=1.5$ m away. How wide is the central bright band, measured between the dark lines on either side (in mm)?`], '', 15.96, [r`Garis gelap pertama ada di tempat paruh atas dan paruh bawah celah tepat saling menghapus: $a\sin\theta=\lambda$. Di layar ini berjarak $\frac{\lambda L}a$ dari tengah.

Lebar pitanya dua kali itu: $\frac{2\lambda L}a=16.0$ mm, jauh lebih lebar dari celahnya sendiri.`, r`The first dark line is where the upper and lower half of the slit exactly cancel: $a\sin\theta=\lambda$. On the screen this is a distance $\frac{\lambda L}a$ from the middle.

The band is twice as wide: $\frac{2\lambda L}a=16.0$ mm, far wider than the slit itself.`]),
    part([r`Selapis minyak ($n=1.45$) mengapung di atas air ($n=1.33$). Berapa tebal terkecil lapisan itu yang memantulkan cahaya 580 nm paling kuat (dalam nm)?`, r`A film of oil ($n=1.45$) floats on water ($n=1.33$). What is the smallest thickness of the film that reflects light of 580 nm most strongly (in nm)?`], '', 100, [r`Pantulan di permukaan atas, dari udara ke minyak, berbalik tanda. Pantulan di bawah, dari minyak ke air, tidak. Supaya keduanya saling memperkuat, perjalanan bolak-balik di dalam minyak harus menambah setengah panjang gelombang.

Jadi $2nt=\frac\lambda2$ dan $t=\frac{580}{4\cdot1.45}=100$ nm.`, r`The reflection at the top, from air to oil, changes sign. The reflection at the bottom, from oil to water, does not. For the two to reinforce each other, the round trip inside the oil must add half a wavelength.

So $2nt=\frac\lambda2$ and $t=\frac{580}{4\cdot1.45}=100$ nm.`]),
    part([r`Cahaya lewat di empat celah sempit yang berjarak sama. Di suatu arah beda fase antara celah yang bertetangga $60°$. Berapa intensitas di arah itu dibagi intensitas di puncak utama?`, r`Light passes through four narrow, equally spaced slits. In some direction the phase difference between neighbouring slits is $60°$. What is the intensity in that direction divided by the intensity at the main peak?`], '', 0.1875, [r`Untuk $N$ celah dengan beda fase $\delta$ jumlah medannya deret geometri, dan intensitasnya $\left(\frac{\sin(N\delta/2)}{N\sin(\delta/2)}\right)^2$ dibandingkan puncaknya.

Dengan $N=4$ dan $\delta=60°$: $\frac{\sin^2120°}{16\sin^230°}=\frac{0.75}{4}=0.1875$.`, r`For $N$ slits with phase difference $\delta$ the sum of the fields is a geometric series, and the intensity is $\left(\frac{\sin(N\delta/2)}{N\sin(\delta/2)}\right)^2$ relative to the peak.

With $N=4$ and $\delta=60°$: $\frac{\sin^2120°}{16\sin^230°}=\frac{0.75}{4}=0.1875$.`]),
    part([r`Sebuah susunan antena berjajar dengan jarak $d=\frac\lambda2$. Setiap antena memancar dengan fase yang digeser terhadap tetangganya. Berapa besar geseran fase yang mengarahkan berkasnya $25°$ dari garis yang tegak lurus barisan?`, r`An array of antennas stands in a row with spacing $d=\frac\lambda2$. Each antenna transmits with a phase shifted relative to its neighbour. What size of phase shift steers the beam $25°$ away from the line perpendicular to the row?`], '°', 180 * sin(25 * D), [r`Di arah $25°$ beda jalan antena yang bertetangga $d\sin25°$, yaitu beda fase $\frac{2\pi d}\lambda\sin25°=180°\cdot0.423=76.1°$. Geseran fase yang sama besar dan berlawanan membuat semua gelombang tiba sefase di arah itu. Rumusnya sama dengan kisi, hanya dibaca terbalik.`, r`In the direction $25°$ the path difference of neighbouring antennas is $d\sin25°$, a phase difference of $\frac{2\pi d}\lambda\sin25°=180°\cdot0.423=76.1°$. An equal and opposite phase shift makes all waves arrive in phase in that direction. The formula is that of a grating, only read the other way round.`])),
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
