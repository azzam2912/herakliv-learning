// Electricity and magnetism 4–6: conductors, capacitors and dielectrics, current. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const MATTER = [
lesson('em-konduktor', 'em-bahan', 'Konduktor dan metode bayangan ¦ Conductors and the method of images', 'Muatan di logam mengatur diri sampai medan di dalamnya nol. Dari syarat itu saja semua sifatnya keluar. ¦ Charge on metal rearranges itself until the field inside is zero. Everything else follows from that alone.', String.raw`
. Di logam ada elektron yang bebas bergerak. Selama masih ada medan di dalamnya, elektron itu mengalir. Jadi kalau sudah diam, medannya pasti nol. Untuk tembaga, "sudah diam" butuh waktu yang jauh lebih pendek dari sepersejuta detik. ¦ Metal holds electrons that are free to move. As long as there is a field inside, they flow. So once everything is at rest, the field must be zero. For copper, "at rest" takes far less than a millionth of a second.
# Empat akibat ¦ Four consequences
{! Di konduktor yang seimbang: (1) $\vec E=0$ di dalam, (2) seluruh benda satu potensial, (3) muatan bersih hanya di permukaan, (4) tepat di luar, $\vec E=\frac\sigma{\varepsilon_0}\hat n$. ¦ In a conductor at equilibrium: (1) $\vec E=0$ inside, (2) the whole body is at one potential, (3) net charge sits only on the surface, (4) just outside, $\vec E=\frac\sigma{\varepsilon_0}\hat n$.
. **Asumsi:** muatannya sudah berhenti bergerak dan ada cukup elektron bebas. ¦ **Assumption:** the charges have stopped moving and there are enough free electrons.
. (1) adalah arti seimbang, dan (2) karena $\Delta V=-\int\vec E\cdot d\vec r=0$ lewat bagian dalam. ¦ (1) is what equilibrium means, and (2) follows from $\Delta V=-\int\vec E\cdot d\vec r=0$ through the inside.
. (3): permukaan Gauss mana pun di dalam logam punya fluks nol, jadi muatan di dalamnya nol. (4): permukaan satu potensial, jadi $\vec E\parallel\hat n$. Kotak tipis menembus permukaan: fluks hanya lewat tutup luarnya, $EA=\frac{\sigma A}{\varepsilon_0}$. $\blacksquare$ ¦ (3): any Gaussian surface within the metal has zero flux, so zero charge inside. (4): the surface is at one potential, so $\vec E\parallel\hat n$. A thin box through the surface: flux only through its outer lid, $EA=\frac{\sigma A}{\varepsilon_0}$. $\blacksquare$
. **Batas berlakunya:** kalau arus mengalir, medan di dalamnya nggak nol (pelajaran arus). Di semikonduktor elektron bebasnya sedikit, jadi medan masuk sampai beberapa nanometer atau mikrometer: dari situ transistor bekerja. ¦ **Where it stops:** when a current flows, the field inside is not zero (the lesson on current). In a semiconductor free electrons are few, so the field reaches in by nanometres or micrometres: that is how transistors work.
}
. Akibat kelima, sangkar Faraday: di rongga kosong di dalam konduktor medannya nol, apa pun yang terjadi di luar. Kalau ada garis medan di rongga, ia harus mulai dan berakhir di dinding, dan sepanjang garis itu $V$ turun, padahal dindingnya satu potensial. ¦ A fifth consequence, the Faraday cage: in an empty cavity inside a conductor the field is zero whatever happens outside. A field line in the cavity would start and end on the wall, and $V$ would fall along it, although the wall is at one potential.
{= Dua bola logam, jari-jari 10 cm dan 1 cm, dihubungkan kawat panjang dan diberi total 11 nC. Bandingkan medan di permukaannya. ¦ Two metal spheres of radius 10 cm and 1 cm are joined by a long wire and given 11 nC in total. Compare the fields at their surfaces.
. Potensial sama: $\frac{kQ_1}{R_1}=\frac{kQ_2}{R_2}$, jadi 10 nC dan 1 nC. $E=\frac{kQ}{R^2}=\frac VR$: $8.99$ kV/m dan $89.9$ kV/m. ¦ Equal potentials: $\frac{kQ_1}{R_1}=\frac{kQ_2}{R_2}$, so 10 nC and 1 nC. $E=\frac{kQ}{R^2}=\frac VR$: $8.99$ kV/m and $89.9$ kV/m.
. Muatannya sedikit, tapi medannya sepuluh kali. Itulah kenapa penangkal petir runcing dan sudut tajam di PCB tegangan tinggi dibulatkan. ¦ Less charge, yet ten times the field. That is why lightning rods are thin and why sharp corners on high-voltage boards are rounded.
}
# Metode bayangan ¦ The method of images
. Taruh muatan $q$ di atas bidang logam yang dibumikan. Muatan induksinya tersebar entah bagaimana. Triknya: cari susunan muatan **lain** yang juga memberi $V=0$ di bidang itu. Karena jawabannya [tunggal](#/math/lessons/mv-divergensi), medan di atas bidang pasti sama. ¦ Put a charge $q$ above a grounded metal plane. The induced charge spreads out somehow. The trick: find **another** set of charges that also gives $V=0$ on that plane. Because the solution is [unique](#/math/lessons/mv-divergensi), the field above the plane must be the same.
{! Muatan $q$ setinggi $h$ di atas bidang yang dibumikan ditarik dengan $F=\frac{kq^2}{4h^2}$, dan rapat muatan induksinya $\sigma(s)=-\frac{qh}{2\pi(s^2+h^2)^{3/2}}$, totalnya $-q$. ¦ A charge $q$ at height $h$ above a grounded plane is attracted with $F=\frac{kq^2}{4h^2}$, and the induced charge density is $\sigma(s)=-\frac{qh}{2\pi(s^2+h^2)^{3/2}}$, adding up to $-q$.
. **Asumsi:** bidangnya luas sekali dan $V=0$, muatannya diam. ¦ **Assumption:** the plane is very large with $V=0$, and the charge is at rest.
. Taruh $-q$ di kedalaman $h$. Tiap titik di bidang sama jauh dari keduanya, jadi $V=0$ di sana, dan di atas bidang muatannya memang hanya $q$. Keunikan: inilah medannya. Gayanya dari $-q$ berjarak $2h$. ¦ Put $-q$ at depth $h$. Every point of the plane is equally far from both, so $V=0$ there, and above the plane the only charge is $q$. By uniqueness this is the field. The force comes from $-q$ at a distance $2h$.
. Di bidang: $E_n=-2\cdot\frac{kq}{s^2+h^2}\cdot\frac h{\sqrt{s^2+h^2}}$ dan $\sigma=\varepsilon_0E_n$. Totalnya $\int_0^\infty\sigma\,2\pi s\,ds=-qh\left[-\frac1{\sqrt{s^2+h^2}}\right]_0^\infty=-q$. $\blacksquare$ ¦ On the plane: $E_n=-2\cdot\frac{kq}{s^2+h^2}\cdot\frac h{\sqrt{s^2+h^2}}$ and $\sigma=\varepsilon_0E_n$. The total is $\int_0^\infty\sigma\,2\pi s\,ds=-qh\left[-\frac1{\sqrt{s^2+h^2}}\right]_0^\infty=-q$. $\blacksquare$
. **Batas berlakunya:** hanya di atas bidang. Di bawahnya medan sebenarnya nol, bukan medan dua muatan. Energinya juga separuh dari pasangan muatan sungguhan, karena separuh ruangnya kosong. ¦ **Where it stops:** above the plane only. Below it the true field is zero, not that of two charges. The energy too is half that of a real pair, because half of space is empty.
}
& em-bayangan Muatan induksi di bidang logam di bawah muatan 1 nC. Makin dekat muatannya, makin terpusat, tapi luas totalnya selalu $-1$ nC. ¦ The induced charge on a metal plane below a 1 nC charge. The closer the charge, the more it is concentrated, but the total is always $-1$ nC.
{= Elektron ada 1 nm di luar permukaan logam. Berapa gaya tariknya, dan berapa energi untuk menariknya lepas? ($ke^2=1.44$ eV nm.) ¦ An electron is 1 nm outside a metal surface. How strongly is it attracted, and how much energy frees it? ($ke^2=1.44$ eV nm.)
. $F=\frac{1.44}{4\cdot1^2}=0.36$ eV/nm $=57.7$ pN. Energinya $\int_h^\infty\frac{ke^2}{4x^2}dx=\frac{ke^2}{4h}=0.36$ eV. ¦ $F=\frac{1.44}{4\cdot1^2}=0.36$ eV/nm $=57.7$ pN. The energy is $\int_h^\infty\frac{ke^2}{4x^2}dx=\frac{ke^2}{4h}=0.36$ eV.
. Tarikan bayangan ini menurunkan penghalang yang harus ditembus elektron saat keluar dari logam (efek Schottky). ¦ This image attraction lowers the barrier an electron must cross to leave a metal (the Schottky effect).
}
# Tantangan ¦ Challenges
{ Muatan $q$ berjarak $d$ dari pusat bola logam yang dibumikan, jari-jari $R<d$. Cari bayangannya dan gayanya. ¦ A charge $q$ is a distance $d$ from the centre of a grounded metal sphere of radius $R<d$. Find its image and the force.
. Coba $q'$ di jarak $b$ dari pusat. Syarat $V=0$ di dua titik bola yang segaris: $\frac q{d-R}=-\frac{q'}{R-b}$ dan $\frac q{d+R}=-\frac{q'}{R+b}$. Hasilnya $b=\frac{R^2}d$, $q'=-\frac{qR}d$. ¦ Try $q'$ at distance $b$ from the centre. $V=0$ at the two points of the sphere on the line: $\frac q{d-R}=-\frac{q'}{R-b}$ and $\frac q{d+R}=-\frac{q'}{R+b}$. This gives $b=\frac{R^2}d$, $q'=-\frac{qR}d$.
. Permukaan $V=0$ dari dua muatan adalah bola (Apollonius), jadi dua titik cukup. $F=\frac{kq^2Rd}{(d^2-R^2)^2}$. $\blacksquare$ ¦ The surface $V=0$ of two charges is a sphere (Apollonius), so two points are enough. $F=\frac{kq^2Rd}{(d^2-R^2)^2}$. $\blacksquare$
}
{ Buktikan permukaan konduktor ditarik **keluar** dengan tekanan $\frac{\sigma^2}{2\varepsilon_0}$, dan cari gaya yang memisahkan dua belahan bola bermuatan $Q$. ¦ Prove that the surface of a conductor is pulled **outwards** with pressure $\frac{\sigma^2}{2\varepsilon_0}$, and find the force that separates the two halves of a sphere of charge $Q$.
. Sepotong kecil permukaan memberi $\pm\frac\sigma{2\varepsilon_0}$ di kedua sisinya. Supaya di dalam nol dan di luar $\frac\sigma{\varepsilon_0}$, muatan **lain** memberi $\frac\sigma{2\varepsilon_0}$. Gaya per luas $\sigma\cdot\frac\sigma{2\varepsilon_0}$. $\blacksquare$ ¦ A small patch gives $\pm\frac\sigma{2\varepsilon_0}$ on its two sides. For zero inside and $\frac\sigma{\varepsilon_0}$ outside, the **other** charges must give $\frac\sigma{2\varepsilon_0}$. Force per area $\sigma\cdot\frac\sigma{2\varepsilon_0}$. $\blacksquare$
. Tekanan seragam di setengah bola: tekanan kali luas bayangannya, $\frac{\sigma^2}{2\varepsilon_0}\pi R^2=\frac{kQ^2}{8R^2}$. ¦ Uniform pressure on a hemisphere: pressure times its shadow, $\frac{\sigma^2}{2\varepsilon_0}\pi R^2=\frac{kQ^2}{8R^2}$.
}
{ Dua bidang logam dibumikan bertemu tegak lurus. Muatan $q$ berjarak $a$ dari keduanya. Gayanya? ¦ Two grounded metal planes meet at a right angle. A charge $q$ is a distance $a$ from both. The force on it?
. Bayangan: $-q$ di $(-a,a)$ dan $(a,-a)$, lalu $+q$ di $(-a,-a)$ supaya **kedua** bidang nol. ¦ Images: $-q$ at $(-a,a)$ and $(a,-a)$, then $+q$ at $(-a,-a)$ so that **both** planes are at zero.
. Menuju sudut: $\sqrt2\cdot\frac{kq^2}{4a^2}-\frac{kq^2}{8a^2}=\frac{(2\sqrt2-1)kq^2}{8a^2}$. ¦ Towards the corner: $\sqrt2\cdot\frac{kq^2}{4a^2}-\frac{kq^2}{8a^2}=\frac{(2\sqrt2-1)kq^2}{8a^2}$.
}
? Muatan $+q$ ditaruh di rongga konduktor netral. Muatan di permukaan **luar**nya? ¦ A charge $+q$ is placed in a cavity of a neutral conductor. The charge on its **outer** surface?
+ $+q$
- $-q$
- $0$
- $+2q$
^ Dinding rongga $-q$ (fluks di dalam logam nol), sisanya $+q$ di luar. ¦ The cavity wall has $-q$ (no flux within the metal), which leaves $+q$ outside.
? Medan tepat di luar konduktor dengan rapat muatan $\sigma$? ¦ The field just outside a conductor of charge density $\sigma$?
+ $\frac\sigma{\varepsilon_0}$
- $\frac\sigma{2\varepsilon_0}$
- $0$
- $\frac{\sigma}{4\pi\varepsilon_0}$
^ Hanya ada fluks di satu sisi. ¦ There is flux on one side only.
? Muatan $q$ dibawa mendekat ke logam **netral** yang nggak dibumikan. Gayanya? ¦ A charge $q$ is brought near a **neutral**, ungrounded piece of metal. The force?
+ Selalu tarik-menarik ¦ Always attractive
- Selalu tolak-menolak ¦ Always repulsive
- Nol ¦ Zero
- Bergantung tanda $q$ ¦ It depends on the sign of $q$
^ Muatan yang berlawanan selalu tertarik ke sisi yang dekat. ¦ The opposite charge is always drawn to the near side.
? Jarak muatan ke bidang logam jadi setengahnya. Gaya bayangannya? ¦ The distance from a charge to a metal plane is halved. The image force?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- 8 kali ¦ 8 times
- Tetap ¦ Unchanged
^ $F=\frac{kq^2}{4h^2}$.
? Kenapa medan di permukaan konduktor harus tegak lurus? ¦ Why must the field at a conductor's surface be perpendicular to it?
+ Kalau nggak, muatannya masih mengalir ¦ Otherwise charge would still be flowing
- Karena permukaannya halus ¦ Because the surface is smooth
- Karena muatannya positif ¦ Because the charge is positive
- Karena hukum Coulomb gagal di sana ¦ Because Coulomb's law fails there
^ Komponen sejajar akan mendorong elektron di sepanjang permukaan. ¦ A parallel component would push electrons along the surface.
? Di mana metode bayangan memberi medan yang salah? ¦ Where does the method of images give the wrong field?
+ Di dalam logamnya ¦ Inside the metal
- Di dekat muatan aslinya ¦ Near the real charge
- Tepat di permukaan ¦ Right at the surface
- Jauh sekali di atas bidang ¦ Very far above the plane
^ Di dalam logam medannya nol, bukan medan dua muatan. ¦ Inside the metal the field is zero, not that of two charges.
`),

lesson('em-kapasitor', 'em-bahan', 'Kapasitor, energi, dan dielektrik ¦ Capacitors, energy and dielectrics', 'Dari mana C datang, di mana energinya disimpan, dan kenapa plastik di antara pelat memperbesarnya. ¦ Where C comes from, where the energy is stored, and why plastic between the plates makes it larger.', String.raw`
. Dua konduktor dengan muatan $\pm Q$ punya beda potensial yang sebanding $Q$, karena semua medannya sebanding $Q$. Perbandingannya, $C=\frac QV$, hanya soal geometri dan bahan. Yang di [jalur Rangkaian](#/circuits/lessons/transien) cuma satu huruf, di sini dihitung. ¦ Two conductors carrying $\pm Q$ have a potential difference proportional to $Q$, because every field is proportional to $Q$. The ratio $C=\frac QV$ is pure geometry and material. What is a single letter in the [Circuits track](#/circuits/lessons/transien) is computed here.
| Bentuk ¦ Shape | $C$
| Pelat sejajar ¦ Parallel plates | $\frac{\varepsilon_0A}d$
| Kabel koaksial, per meter ¦ Coaxial cable, per metre | $\frac{2\pi\varepsilon_0}{\ln(b/a)}$
| Dua bola sepusat ¦ Concentric spheres | $\frac{4\pi\varepsilon_0ab}{b-a}$
| Satu bola sendirian ¦ A lone sphere | $4\pi\varepsilon_0R$
. Tubuhmu kira-kira bola berjari-jari 1 m: sekitar 100 pF. Sengatan listrik statis 10 kV berarti kira-kira 5 mJ. ¦ Your body is roughly a sphere 1 m in radius: about 100 pF. A 10 kV static shock is then some 5 mJ.
# Energi ada di medannya ¦ The energy is in the field
{! Energi elektrostatik apa pun bisa ditulis $U=\int\frac12\varepsilon_0E^2dV$, diambil di seluruh ruang. ¦ Any electrostatic energy can be written as $U=\int\frac12\varepsilon_0E^2dV$ over all space.
. **Asumsi:** ruang hampa, muatannya di daerah berhingga. ¦ **Assumption:** empty space, charges in a finite region.
. $U=\frac12\int\rho V\,d^3r$, dan $\rho=\varepsilon_0\nabla\cdot\vec E$. Aturan hasil kali: $V\nabla\cdot\vec E=\nabla\cdot(V\vec E)-\vec E\cdot\nabla V=\nabla\cdot(V\vec E)+E^2$. ¦ $U=\frac12\int\rho V\,d^3r$, and $\rho=\varepsilon_0\nabla\cdot\vec E$. The product rule: $V\nabla\cdot\vec E=\nabla\cdot(V\vec E)-\vec E\cdot\nabla V=\nabla\cdot(V\vec E)+E^2$.
. Suku pertama jadi fluks $V\vec E$ lewat bola raksasa: $V\sim\frac1r$, $E\sim\frac1{r^2}$, luas $\sim r^2$, jadi menuju nol. Sisanya $\frac12\varepsilon_0\int E^2dV$. $\blacksquare$ ¦ The first term becomes the flux of $V\vec E$ through a huge sphere: $V\sim\frac1r$, $E\sim\frac1{r^2}$, area $\sim r^2$, so it goes to zero. What is left is $\frac12\varepsilon_0\int E^2dV$. $\blacksquare$
. **Batas berlakunya:** energi ini nggak bisa dijumlahkan seperti medan: dua medan yang bertemu punya suku silang $\varepsilon_0\vec E_1\cdot\vec E_2$, dan suku itulah energi interaksinya. ¦ **Where it stops:** unlike fields, these energies do not add: two overlapping fields have a cross term $\varepsilon_0\vec E_1\cdot\vec E_2$, and that term is their interaction energy.
}
. Pengecekan untuk pelat: $\frac12\varepsilon_0E^2\cdot Ad=\frac12\frac{\varepsilon_0A}dV^2=\frac12CV^2$. Medan tembus udara $3\cdot10^6$ V/m membatasi rapat energi di $40$ J/m³, sepersemiliar dari bensin. ¦ A check for plates: $\frac12\varepsilon_0E^2\cdot Ad=\frac12\frac{\varepsilon_0A}dV^2=\frac12CV^2$. The breakdown field of air, $3\cdot10^6$ V/m, caps the energy density at $40$ J/m³, a billionth of petrol.
# Dielektrik ¦ Dielectrics
. Di isolator, elektron nggak bisa pergi, tapi bisa bergeser sedikit. Setiap molekul jadi dipol kecil yang searah medan. Di dalam bahan muatannya saling hapus, tapi di permukaannya tersisa muatan **terikat** yang melawan medan. ¦ In an insulator electrons cannot leave, but they can shift a little. Every molecule becomes a small dipole along the field. Inside the material the charges cancel, but on its surface a **bound** charge remains that opposes the field.
{! Isi penuh ruang antara pelat dengan bahan linear berkonstanta $\kappa$. Pada $Q$ tetap medannya turun jadi $\frac{E_0}\kappa$ dan $C=\kappa C_0$. Muatan terikatnya $\sigma_b=\sigma\left(1-\frac1\kappa\right)$. ¦ Fill the space between the plates with a linear material of constant $\kappa$. At fixed $Q$ the field falls to $\frac{E_0}\kappa$ and $C=\kappa C_0$. The bound charge is $\sigma_b=\sigma\left(1-\frac1\kappa\right)$.
. **Asumsi:** dipol per volume sebanding medan total: $P=\varepsilon_0(\kappa-1)E$. ¦ **Assumption:** the dipole moment per volume is proportional to the total field: $P=\varepsilon_0(\kappa-1)E$.
. Lempeng dengan $P$ seragam sama dengan dua permukaan bermuatan $\pm\sigma_b$: momen totalnya $PAd=\sigma_bA\cdot d$, jadi $\sigma_b=P$. ¦ A slab of uniform $P$ equals two charged surfaces $\pm\sigma_b$: its total moment is $PAd=\sigma_bA\cdot d$, so $\sigma_b=P$.
. Gauss: $\varepsilon_0E=\sigma-\sigma_b=\sigma-\varepsilon_0(\kappa-1)E$, jadi $E=\frac\sigma{\kappa\varepsilon_0}$ dan $\sigma_b=\sigma\left(1-\frac1\kappa\right)$. $V=Ed$ turun $\kappa$ kali, $C$ naik $\kappa$ kali. $\blacksquare$ ¦ Gauss: $\varepsilon_0E=\sigma-\sigma_b=\sigma-\varepsilon_0(\kappa-1)E$, so $E=\frac\sigma{\kappa\varepsilon_0}$ and $\sigma_b=\sigma\left(1-\frac1\kappa\right)$. $V=Ed$ drops by $\kappa$, $C$ rises by $\kappa$. $\blacksquare$
. **Batas berlakunya:** medan kecil dan frekuensi rendah. Air punya $\kappa=80$ untuk medan tetap tapi hanya 1.8 untuk cahaya, karena molekulnya terlalu lambat berputar. ¦ **Where it stops:** weak fields and low frequencies. Water has $\kappa=80$ for steady fields but only 1.8 for light, because its molecules turn too slowly.
}
{= Gerbang transistor modern: 1 nm SiO₂ ($\kappa=3.9$) ditambah 3 nm HfO₂ ($\kappa=22$). Berapa kapasitansi per luas, dan setara SiO₂ setebal berapa? ¦ A modern transistor gate: 1 nm of SiO₂ ($\kappa=3.9$) plus 3 nm of HfO₂ ($\kappa=22$). What is the capacitance per area, and which thickness of SiO₂ would match it?
. Dua kapasitor seri: $\frac CA=\frac{\varepsilon_0}{d_1/\kappa_1+d_2/\kappa_2}=\frac{8.854\cdot10^{-12}}{0.2564+0.1364}\cdot10^9=0.0225$ F/m² $=2.25$ µF/cm². ¦ Two capacitors in series: $\frac CA=\frac{\varepsilon_0}{d_1/\kappa_1+d_2/\kappa_2}=\frac{8.854\cdot10^{-12}}{0.2564+0.1364}\cdot10^9=0.0225$ F/m² $=2.25$ µF/cm².
. Setara $3.9\cdot0.3928=1.53$ nm SiO₂, padahal tebal fisiknya 4 nm. Elektron jauh lebih sulit [menerobos](#/quantum/lessons/ku-terobos) 4 nm daripada 1.5 nm: itu alasan industri pindah ke HfO₂ di 2007. ¦ It matches $3.9\cdot0.3928=1.53$ nm of SiO₂, although it is 4 nm thick. Electrons [tunnel](#/quantum/lessons/ku-terobos) far less easily through 4 nm than through 1.5 nm: that is why the industry moved to HfO₂ in 2007.
}
{= Lempeng $\kappa=5$ masuk sebagian di antara pelat selebar 10 cm berjarak 1 mm pada 1000 V. Berapa gaya yang menariknya masuk? ¦ A slab of $\kappa=5$ is partly inserted between plates 10 cm wide and 1 mm apart at 1000 V. With what force is it pulled in?
. $C(x)=\frac{\varepsilon_0w}d[L+(\kappa-1)x]$. Pada $V$ tetap, baterai memberi $V\,dQ=V^2dC$, separuhnya jadi energi medan, separuhnya kerja: $F=\frac12V^2\frac{dC}{dx}=\frac{\varepsilon_0(\kappa-1)wV^2}{2d}=1.77$ mN. ¦ $C(x)=\frac{\varepsilon_0w}d[L+(\kappa-1)x]$. At fixed $V$ the battery supplies $V\,dQ=V^2dC$, half of which becomes field energy and half work: $F=\frac12V^2\frac{dC}{dx}=\frac{\varepsilon_0(\kappa-1)wV^2}{2d}=1.77$ mN.
}
# Kalau bentuknya nggak simetris ¦ When there is no symmetry
. Di ruang kosong $\nabla^2V=0$, dan itu berarti tiap titik sama dengan rata-rata tetangganya. Jadi komputer cukup mengulang satu perintah: ganti tiap titik dengan rata-rata empat tetangganya. Ini kapasitansi tabung persegi dengan batang persegi di tengahnya, di pure Python. ¦ In empty space $\nabla^2V=0$, which means that every point equals the average of its neighbours. So a computer only has to repeat one command: replace each point by the average of its four neighbours. Here is the capacitance of a square tube with a square rod in the middle, in pure Python.
$ laplace.py
> laplace
. Konvergensinya lambat karena medannya sangat besar di sudut batang. Perhatikan juga hasilnya mendekat **dari atas**: medan yang sebenarnya adalah yang energinya paling kecil, jadi tiap tebakan memberi $C$ yang terlalu besar. ¦ It converges slowly because the field is very strong at the corners of the rod. Note too that the result comes down **from above**: the true field is the one with the least energy, so every guess gives a $C$ that is too large.
# Tantangan ¦ Challenges
{ Hitung gaya antara pelat kapasitor pada $Q$ tetap, lalu pada $V$ tetap. Kenapa sama, padahal energinya berubah ke arah berlawanan? ¦ Compute the force between capacitor plates at fixed $Q$, then at fixed $V$. Why do they agree, although the energy changes in opposite directions?
. $Q$ tetap: $U=\frac{Q^2x}{2\varepsilon_0A}$, $F=-\frac{dU}{dx}=-\frac{Q^2}{2\varepsilon_0A}$. $V$ tetap: $U=\frac{\varepsilon_0AV^2}{2x}$, dan baterai menerima $V\,dQ=2dU$, jadi $F\,dx=V\,dQ-dU=+dU$: $F=-\frac{\varepsilon_0AV^2}{2x^2}$. ¦ Fixed $Q$: $U=\frac{Q^2x}{2\varepsilon_0A}$, $F=-\frac{dU}{dx}=-\frac{Q^2}{2\varepsilon_0A}$. Fixed $V$: $U=\frac{\varepsilon_0AV^2}{2x}$, and the battery exchanges $V\,dQ=2dU$, so $F\,dx=V\,dQ-dU=+dU$: $F=-\frac{\varepsilon_0AV^2}{2x^2}$.
. Sama, karena gaya hanya tahu muatan yang ada **sekarang**. Mikrofon MEMS dan sensor gerak di ponselmu memakai gaya ini. ¦ The same, because the force only knows the charge that is there **now**. The MEMS microphone and motion sensor in your phone rely on it.
}
{ Pelat tegak berjarak 1 mm dicelup di minyak ($\kappa=2.2$, 800 kg/m³) dan diberi 3 kV. Setinggi apa minyaknya naik? ¦ Vertical plates 1 mm apart are dipped in oil ($\kappa=2.2$, 800 kg/m³) and set to 3 kV. How high does the oil rise?
. Gaya per lebar $\frac{\varepsilon_0(\kappa-1)V^2}{2d}$ melawan berat $\rho g\,d\,h$: $h=\frac{\varepsilon_0(\kappa-1)V^2}{2\rho gd^2}=\frac{8.854\cdot10^{-12}\cdot1.2\cdot9\cdot10^6}{2\cdot800\cdot9.8\cdot10^{-6}}=6.1$ mm. ¦ The force per width $\frac{\varepsilon_0(\kappa-1)V^2}{2d}$ against the weight $\rho g\,d\,h$: $h=\frac{\varepsilon_0(\kappa-1)V^2}{2\rho gd^2}=\frac{8.854\cdot10^{-12}\cdot1.2\cdot9\cdot10^6}{2\cdot800\cdot9.8\cdot10^{-6}}=6.1$ mm.
}
{ Bola logam berjari-jari $R$ bermuatan $Q$. Di dalam bola berjari-jari berapa separuh energinya tersimpan? ¦ A metal sphere of radius $R$ carries charge $Q$. Within what radius is half of its energy stored?
. $U(r)=\int_R^r\frac12\varepsilon_0\left(\frac{kQ}{s^2}\right)^24\pi s^2ds=\frac{kQ^2}2\left(\frac1R-\frac1r\right)$. Separuh dari $\frac{kQ^2}{2R}$ di $r=2R$: energinya menempel dekat permukaan. ¦ $U(r)=\int_R^r\frac12\varepsilon_0\left(\frac{kQ}{s^2}\right)^24\pi s^2ds=\frac{kQ^2}2\left(\frac1R-\frac1r\right)$. Half of $\frac{kQ^2}{2R}$ at $r=2R$: the energy hugs the surface.
}
? Kapasitor dilepas dari baterai, lalu pelatnya dijauhkan. Yang tetap? ¦ A capacitor is disconnected from its battery and its plates are pulled apart. What stays the same?
+ Muatan dan medan ¦ The charge and the field
- Tegangan ¦ The voltage
- Energi ¦ The energy
- Kapasitansi ¦ The capacitance
^ $E=\frac\sigma{\varepsilon_0}$ nggak bergantung jarak; $V$ dan $U$ naik karena kamu bekerja. ¦ $E=\frac\sigma{\varepsilon_0}$ does not depend on the distance; $V$ and $U$ rise because you do work.
? Dielektrik $\kappa=3$ dimasukkan **penuh** saat baterai masih terpasang. Energinya? ¦ A dielectric with $\kappa=3$ is inserted **fully** while the battery stays connected. The energy?
+ 3 kali ¦ 3 times
- $\frac13$ kali ¦ $\frac13$ times
- Tetap ¦ Unchanged
- 9 kali ¦ 9 times
^ $\frac12CV^2$ dengan $V$ tetap. ¦ $\frac12CV^2$ at fixed $V$.
? Medan digandakan. Rapat energinya? ¦ The field is doubled. Its energy density?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- 8 kali ¦ 8 times
- $\sqrt2$ kali ¦ $\sqrt2$ times
^ $\frac12\varepsilon_0E^2$.
? Lempeng **logam** setebal $\frac d2$ disisipkan di antara pelat berjarak $d$. Kapasitansinya? ¦ A **metal** slab of thickness $\frac d2$ is slid between plates a distance $d$ apart. The capacitance?
+ 2 kali ¦ 2 times
- Tetap ¦ Unchanged
- $\frac12$ kali ¦ $\frac12$ times
- 4 kali ¦ 4 times
^ Medan di logam nol, jadi celah efektifnya $\frac d2$. ¦ The field in the metal is zero, so the effective gap is $\frac d2$.
? Muatan terikat di dielektrik $\kappa=4$, dibanding muatan bebas di pelat? ¦ The bound charge on a $\kappa=4$ dielectric, compared with the free charge on the plates?
+ $\frac34$
- $\frac14$
- $4$
- $3$
^ $1-\frac1\kappa$.
? Kenapa metode "rata-rata tetangga" bekerja? ¦ Why does the "average of the neighbours" method work?
+ Karena $\nabla^2V=0$ di ruang kosong ¦ Because $\nabla^2V=0$ in empty space
- Karena $V$ selalu linear ¦ Because $V$ is always linear
- Karena muatannya nol di logam ¦ Because metals carry no charge
- Karena $\vec E$ konstan ¦ Because $\vec E$ is constant
^ Fungsi harmonik sama dengan rata-ratanya di sekitar titik itu. ¦ A harmonic function equals its average around the point.
`),

lesson('em-arus', 'em-bahan', 'Arus dan hambatan ¦ Current and resistance', 'Kenapa hukum Ohm berlaku, kenapa elektron merayap padahal lampu langsung menyala, dan hambatan benda berbentuk aneh. ¦ Why Ohm\'s law holds, why electrons crawl although the lamp lights at once, and the resistance of odd shapes.', String.raw`
. Rapat arus $\vec J$ (A/m²) adalah muatan yang lewat per luas per detik. Untuk pembawa bermuatan $q$ sebanyak $n$ per m³ yang bergerak rata-rata $\vec v_d$: $\vec J=nq\vec v_d$. ¦ The current density $\vec J$ (A/m²) is the charge that passes per area per second. For carriers of charge $q$, $n$ of them per m³, drifting at $\vec v_d$ on average: $\vec J=nq\vec v_d$.
{= Kabel tembaga 1 mm² membawa 10 A. Seberapa cepat elektronnya hanyut ($n=8.5\cdot10^{28}$ m⁻³)? ¦ A 1 mm² copper wire carries 10 A. How fast do its electrons drift ($n=8.5\cdot10^{28}$ m⁻³)?
. $v_d=\frac J{ne}=\frac{10^7}{8.5\cdot10^{28}\cdot1.602\cdot10^{-19}}=7.3\cdot10^{-4}$ m/s: kurang dari 1 mm per detik, lebih lambat dari siput. ¦ $v_d=\frac J{ne}=\frac{10^7}{8.5\cdot10^{28}\cdot1.602\cdot10^{-19}}=7.3\cdot10^{-4}$ m/s: less than 1 mm per second, slower than a snail.
. Lampunya langsung menyala karena **medan**nya yang merambat hampir secepat cahaya. Semua elektron di kabel mulai bergerak hampir bersamaan, seperti air di selang yang sudah penuh. ¦ The lamp lights at once because the **field** travels at nearly the speed of light. All the electrons in the wire start to move almost together, like water in a hose that is already full.
}
# Hukum Ohm dari tumbukan ¦ Ohm's law from collisions
{! (Drude) Kalau elektron bebas dipercepat medan dan rata-rata menumbuk tiap $\tau$ detik, maka $\vec J=\sigma\vec E$ dengan $\sigma=\frac{ne^2\tau}m$. ¦ (Drude) If free electrons are accelerated by the field and collide every $\tau$ seconds on average, then $\vec J=\sigma\vec E$ with $\sigma=\frac{ne^2\tau}m$.
. **Asumsi:** tiap tumbukan menghapus ingatan elektron tentang arahnya, dan $\tau$ nggak bergantung pada $E$. ¦ **Assumption:** each collision wipes out the electron's memory of its direction, and $\tau$ does not depend on $E$.
. Momentum rata-rata $\vec p$: dalam $dt$ medan menambah $-e\vec E\,dt$, dan bagian $\frac{dt}\tau$ dari elektron kembali ke nol. $\frac{d\vec p}{dt}=-e\vec E-\frac{\vec p}\tau$. ¦ The average momentum $\vec p$: during $dt$ the field adds $-e\vec E\,dt$, and a fraction $\frac{dt}\tau$ of the electrons is reset to zero. $\frac{d\vec p}{dt}=-e\vec E-\frac{\vec p}\tau$.
. Tunak: $\vec p=-e\tau\vec E$, $\vec J=-ne\frac{\vec p}m=\frac{ne^2\tau}m\vec E$. Untuk batang: $V=EL$, $I=JA$, jadi $R=\frac L{\sigma A}$. $\blacksquare$ ¦ Steady state: $\vec p=-e\tau\vec E$, $\vec J=-ne\frac{\vec p}m=\frac{ne^2\tau}m\vec E$. For a bar: $V=EL$, $I=JA$, so $R=\frac L{\sigma A}$. $\blacksquare$
. **Batas berlakunya:** gagal di medan kuat (kecepatan jenuh di transistor pendek), di atas frekuensi $\frac1\tau$, dan pada nilai $\tau$ itu sendiri: elektron melewati ratusan atom tanpa menumbuk, yang hanya dijelaskan mekanika kuantum. ¦ **Where it stops:** it fails in strong fields (velocity saturation in short transistors), above the frequency $\frac1\tau$, and on the value of $\tau$ itself: electrons pass hundreds of atoms without colliding, which only quantum mechanics explains.
}
. Untuk tembaga $\sigma=5.96\cdot10^7$ S/m memberi $\tau=2.5\cdot10^{-14}$ s. Persamaan $\frac{dp}{dt}=-eE-\frac p\tau$ sama persis dengan benda jatuh di udara kental: elektron punya kecepatan terminal. ¦ For copper $\sigma=5.96\cdot10^7$ S/m gives $\tau=2.5\cdot10^{-14}$ s. The equation $\frac{dp}{dt}=-eE-\frac p\tau$ is exactly that of a body falling through a viscous fluid: electrons have a terminal velocity.
# Bentuk yang nggak lurus ¦ Shapes that are not straight
. Potong jadi lapisan tipis yang ditembus arus tegak lurus, lalu jumlahkan serinya: $R=\int\frac{\rho\,dx}{A(x)}$. ¦ Cut into thin layers that the current crosses at right angles, and add them in series: $R=\int\frac{\rho\,dx}{A(x)}$.
{= Isolasi kabel koaksial 100 m: jari-jari 0.5 dan 2 mm, $\rho=10^{13}$ Ωm. Berapa hambatan bocornya? ¦ The insulation of a 100 m coaxial cable: radii 0.5 and 2 mm, $\rho=10^{13}$ Ωm. What is its leakage resistance?
. Arus mengalir radial: $R=\int_a^b\frac{\rho\,dr}{2\pi rL}=\frac\rho{2\pi L}\ln\frac ba=\frac{10^{13}}{628}\ln4=2.2\cdot10^{10}$ Ω. Kabel dua kali lebih panjang bocor dua kali lebih banyak. ¦ The current flows radially: $R=\int_a^b\frac{\rho\,dr}{2\pi rL}=\frac\rho{2\pi L}\ln\frac ba=\frac{10^{13}}{628}\ln4=2.2\cdot10^{10}$ Ω. A cable twice as long leaks twice as much.
}
{! Muatan yang ditaruh di dalam konduktor hilang ke permukaan menurut $\rho(t)=\rho_0e^{-t/T}$ dengan $T=\frac{\varepsilon_0}\sigma$. ¦ Charge placed inside a conductor leaves for the surface as $\rho(t)=\rho_0e^{-t/T}$ with $T=\frac{\varepsilon_0}\sigma$.
. **Asumsi:** $\vec J=\sigma\vec E$ dengan $\sigma$ seragam. ¦ **Assumption:** $\vec J=\sigma\vec E$ with uniform $\sigma$.
. Kekekalan muatan: $\frac{\partial\rho}{\partial t}=-\nabla\cdot\vec J=-\sigma\nabla\cdot\vec E=-\frac\sigma{\varepsilon_0}\rho$. $\blacksquare$ ¦ Conservation of charge: $\frac{\partial\rho}{\partial t}=-\nabla\cdot\vec J=-\sigma\nabla\cdot\vec E=-\frac\sigma{\varepsilon_0}\rho$. $\blacksquare$
. **Batas berlakunya:** untuk tembaga $T=1.5\cdot10^{-19}$ s, jauh lebih pendek dari $\tau$, jadi hukum Ohm sendiri sudah gagal di skala waktu itu. Untuk kaca ($\sigma\sim10^{-12}$) rumusnya sah dan $T$ beberapa puluh detik. ¦ **Where it stops:** for copper $T=1.5\cdot10^{-19}$ s, far shorter than $\tau$, so Ohm's law itself has already failed on that time scale. For glass ($\sigma\sim10^{-12}$) the formula holds and $T$ is some tens of seconds.
}
# Tantangan ¦ Challenges
{ Buktikan $RC=\rho\varepsilon$ untuk dua elektroda berbentuk **apa pun** di bahan yang sama. ¦ Prove that $RC=\rho\varepsilon$ for two electrodes of **any** shape in the same material.
. Medannya sama di kedua soal (sama-sama $\nabla^2V=0$ dengan potensial tetap di elektroda). $I=\oiint\sigma\vec E\cdot\hat n\,dS$ dan $Q=\oiint\varepsilon\vec E\cdot\hat n\,dS$ mengelilingi elektroda yang sama, jadi $\frac QI=\frac\varepsilon\sigma$. $\frac QV\cdot\frac VI=\varepsilon\rho$. $\blacksquare$ ¦ The field is the same in both problems (both $\nabla^2V=0$ with fixed potentials on the electrodes). $I=\oiint\sigma\vec E\cdot\hat n\,dS$ and $Q=\oiint\varepsilon\vec E\cdot\hat n\,dS$ around the same electrode, so $\frac QI=\frac\varepsilon\sigma$. $\frac QV\cdot\frac VI=\varepsilon\rho$. $\blacksquare$
. Jadi waktu bocor kapasitor nggak bergantung ukurannya, hanya bahannya. ¦ So the time in which a capacitor leaks does not depend on its size, only on its material.
}
{ Petir 20 kA masuk ke tanah ($\rho=100$ Ωm) lewat satu titik. Kamu berdiri 20 m dari sana dengan kaki terbuka 0.8 m. Berapa beda potensial kedua kakimu? ¦ A 20 kA lightning stroke enters the ground ($\rho=100$ Ωm) at one point. You stand 20 m away with your feet 0.8 m apart. What is the voltage between your feet?
. Arus menyebar setengah bola: $J=\frac I{2\pi r^2}$, $V(r)=\frac{\rho I}{2\pi r}$. Bedanya $\frac{\rho I}{2\pi}\left(\frac1{20}-\frac1{20.8}\right)=612$ V. ¦ The current spreads over half spheres: $J=\frac I{2\pi r^2}$, $V(r)=\frac{\rho I}{2\pi r}$. The difference is $\frac{\rho I}{2\pi}\left(\frac1{20}-\frac1{20.8}\right)=612$ V.
. Karena itu saat petir: rapatkan kaki. Sapi lebih sering jadi korban karena kaki depan dan belakangnya berjauhan. ¦ Hence the advice in a thunderstorm: feet together. Cows are hit harder because their front and hind legs are far apart.
}
{ (Probe empat titik) Empat jarum segaris berjarak sama menyentuh lapisan luas setebal $t$. Arus $I$ masuk di jarum 1 dan keluar di jarum 4, tegangan $V$ diukur antara 2 dan 3. Buktikan $\rho=\frac{\pi t}{\ln2}\cdot\frac VI$. ¦ (The four-point probe) Four needles in a line, equally spaced, touch a wide layer of thickness $t$. Current $I$ enters at needle 1 and leaves at 4; the voltage $V$ is measured between 2 and 3. Prove that $\rho=\frac{\pi t}{\ln2}\cdot\frac VI$.
. Dari satu jarum arus menyebar dalam lingkaran: $J=\frac I{2\pi rt}$, jadi $V(r)=-\frac{\rho I}{2\pi t}\ln r$. Superposisi: $V_2-V_3=\frac{\rho I}{2\pi t}\left[\ln\frac{2s}s+\ln\frac{2s}s\right]=\frac{\rho I}{\pi t}\ln2$. $\blacksquare$ ¦ From one needle the current spreads in circles: $J=\frac I{2\pi rt}$, so $V(r)=-\frac{\rho I}{2\pi t}\ln r$. Superposition: $V_2-V_3=\frac{\rho I}{2\pi t}\left[\ln\frac{2s}s+\ln\frac{2s}s\right]=\frac{\rho I}{\pi t}\ln2$. $\blacksquare$
. Jarak jarumnya hilang, dan hambatan kontaknya nggak ikut terukur karena jarum tegangan nggak dialiri arus. Setiap wafer silikon diperiksa begini. ¦ The spacing drops out, and contact resistance is not measured because the voltage needles carry no current. Every silicon wafer is tested this way.
}
? Kawat ditarik jadi dua kali lebih panjang, volumenya tetap. Hambatannya? ¦ A wire is stretched to twice its length at constant volume. Its resistance?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- Tetap ¦ Unchanged
- 8 kali ¦ 8 times
^ $L$ dua kali, $A$ setengah. ¦ $L$ doubles, $A$ halves.
? Kecepatan hanyut elektron di kabel rumah kira-kira? ¦ The drift speed of electrons in house wiring is about?
+ Milimeter per detik atau kurang ¦ Millimetres per second or less
- Kecepatan suara ¦ The speed of sound
- Sepersepuluh laju cahaya ¦ A tenth of the speed of light
- Laju cahaya ¦ The speed of light
^ Banyaknya elektron yang membuat arusnya besar. ¦ It is their number that makes the current large.
? Di model Drude, kalau suhu tembaga naik, $\tau$ dan hambatannya? ¦ In the Drude model, when copper heats up, $\tau$ and its resistance?
+ $\tau$ turun, hambatan naik ¦ $\tau$ falls, resistance rises
- $\tau$ naik, hambatan naik ¦ $\tau$ rises, resistance rises
- $\tau$ turun, hambatan turun ¦ $\tau$ falls, resistance falls
- Keduanya tetap ¦ Both stay the same
^ Atom yang bergetar lebih kuat lebih sering ditumbuk. ¦ Atoms that vibrate more are hit more often.
? Arus tetap lewat kawat yang menyempit. Di bagian sempit, medannya? ¦ A steady current flows through a wire that narrows. In the narrow part the field is?
+ Lebih besar ¦ Larger
- Lebih kecil ¦ Smaller
- Sama ¦ The same
- Nol ¦ Zero
^ $J=\frac IA$ naik dan $E=\rho J$. ¦ $J=\frac IA$ rises and $E=\rho J$.
? Kenapa probe empat titik memakai jarum tegangan yang terpisah? ¦ Why does the four-point probe use separate voltage needles?
+ Supaya hambatan kontak nggak ikut terukur ¦ So that contact resistance is not measured
- Supaya arusnya lebih besar ¦ To get a larger current
- Supaya lapisannya nggak panas ¦ To keep the layer cool
- Supaya jaraknya bisa diabaikan ¦ So that the spacing can be neglected
^ Tanpa arus nggak ada jatuh tegangan di kontak. ¦ Without current there is no voltage drop at the contact.
? Hambatan bocor kabel yang panjangnya digandakan? ¦ The leakage resistance of a cable of twice the length?
+ Setengahnya ¦ Half
- Dua kali ¦ Double
- Tetap ¦ Unchanged
- Empat kali ¦ Four times
^ Luas yang dilewati arus bocor dua kali lebih besar. ¦ The leak has twice the area to flow through.
`),
];
