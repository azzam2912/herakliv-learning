// Electricity and magnetism 7–9: Biot–Savart, Ampère, magnetic force. Notation: ../notation.js. μ₀ = 4π·10⁻⁷.
import { lesson } from '../notation.js';

export const MAGNETS = [
lesson('em-biot', 'em-magnet', 'Medan magnet dari arus ¦ The magnetic field of currents', 'Tiap potong kawat berarus memberi sumbangan ke medan. Jumlahkan, dan keluar medan kawat, loop, dan kumparan Helmholtz. ¦ Every piece of current-carrying wire adds to the field. Sum them up and out come wires, loops and Helmholtz coils.', String.raw`
. Nggak ada "muatan magnet" yang pernah ditemukan. Medan magnet datang dari muatan yang **bergerak**. Hukum Biot-Savart adalah versi magnetik dari hukum Coulomb: turun seperti $\frac1{r^2}$, tapi arahnya memutar. ¦ Nobody has ever found a "magnetic charge". Magnetic fields come from **moving** charge. The Biot–Savart law is the magnetic version of Coulomb's: it falls as $\frac1{r^2}$, but its direction goes round.
= d\vec B=\frac{\mu_0}{4\pi}\,\frac{I\,d\vec\ell\times\hat r}{r^2}\qquad\frac{\mu_0}{4\pi}=10^{-7}\ \text{T m/A}
. $\hat r$ menunjuk dari potong kawat ke titik yang ditanya. Genggam kawat dengan tangan kanan, jempol searah arus: jari-jarimu searah $\vec B$. ¦ $\hat r$ points from the piece of wire to the point in question. Grip the wire with your right hand, thumb along the current: your fingers curl along $\vec B$.
# Kawat lurus ¦ A straight wire
{! Kawat lurus berarus $I$ di jarak $d$: $B=\frac{\mu_0I}{4\pi d}(\sin\theta_1+\sin\theta_2)$, dengan $\theta_{1,2}$ sudut ke kedua ujungnya diukur dari garis tegak lurus. Kawat panjang: $B=\frac{\mu_0I}{2\pi d}$. ¦ A straight wire with current $I$ at distance $d$: $B=\frac{\mu_0I}{4\pi d}(\sin\theta_1+\sin\theta_2)$, where $\theta_{1,2}$ are the angles to its ends, measured from the perpendicular. A long wire: $B=\frac{\mu_0I}{2\pi d}$.
. **Asumsi:** arus tetap, kawat tipis. ¦ **Assumption:** a steady current, a thin wire.
. $x=d\tan\theta$, $dx=\frac{d\,d\theta}{\cos^2\theta}$, $r=\frac d{\cos\theta}$, dan $|d\vec\ell\times\hat r|=dx\cos\theta$. Jadi $dB=\frac{\mu_0I}{4\pi}\cdot\frac{\cos\theta\,d\theta}d$. Integralkan dari $-\theta_1$ ke $\theta_2$. $\blacksquare$ ¦ $x=d\tan\theta$, $dx=\frac{d\,d\theta}{\cos^2\theta}$, $r=\frac d{\cos\theta}$, and $|d\vec\ell\times\hat r|=dx\cos\theta$. So $dB=\frac{\mu_0I}{4\pi}\cdot\frac{\cos\theta\,d\theta}d$. Integrate from $-\theta_1$ to $\theta_2$. $\blacksquare$
. **Batas berlakunya:** arus tetap nggak bisa mulai dan berhenti begitu saja, jadi kawat pendek selalu bagian dari rangkaian tertutup. Rumus ini memberi sumbangan sisinya, bukan medan totalnya. ¦ **Where it stops:** a steady current cannot simply start and stop, so a short wire is always part of a closed circuit. The formula gives the share of that side, not the whole field.
}
{= Medan di pusat loop persegi bersisi 10 cm berarus 5 A? ¦ The field at the centre of a square loop with 10 cm sides carrying 5 A?
. Empat sisi, $d=\frac a2$, $\theta=45°$: $B=4\cdot\frac{\mu_0I}{4\pi(a/2)}\cdot\sqrt2=\frac{2\sqrt2\mu_0I}{\pi a}=56.6$ µT. Kira-kira sebesar medan bumi. ¦ Four sides, $d=\frac a2$, $\theta=45°$: $B=4\cdot\frac{\mu_0I}{4\pi(a/2)}\cdot\sqrt2=\frac{2\sqrt2\mu_0I}{\pi a}=56.6$ µT. About as strong as the Earth's field.
}
# Loop lingkaran ¦ A circular loop
{! Di sumbu loop berjari-jari $R$: $B=\frac{\mu_0IR^2}{2(R^2+z^2)^{3/2}}$. Jauh sekali: $B=\frac{\mu_0}{4\pi}\cdot\frac{2m}{z^3}$ dengan $m=I\pi R^2$. ¦ On the axis of a loop of radius $R$: $B=\frac{\mu_0IR^2}{2(R^2+z^2)^{3/2}}$. Very far away: $B=\frac{\mu_0}{4\pi}\cdot\frac{2m}{z^3}$ with $m=I\pi R^2$.
. **Asumsi:** titiknya di sumbu. ¦ **Assumption:** the point lies on the axis.
. Setiap $d\vec\ell\perp\hat r$, jadi $dB=\frac{\mu_0I\,d\ell}{4\pi(R^2+z^2)}$. Komponen mendatarnya saling hapus. Komponen sumbunya dikali $\frac R{\sqrt{R^2+z^2}}$, dan $\oint d\ell=2\pi R$. $\blacksquare$ ¦ Every $d\vec\ell\perp\hat r$, so $dB=\frac{\mu_0I\,d\ell}{4\pi(R^2+z^2)}$. The sideways parts cancel. The part along the axis carries a factor $\frac R{\sqrt{R^2+z^2}}$, and $\oint d\ell=2\pi R$. $\blacksquare$
. **Batas berlakunya:** di luar sumbu integralnya eliptik dan nggak punya bentuk sederhana. Tapi jauh dari loop, medannya persis pola dipol listrik dengan $\vec p\to\vec m$ dan $\frac1{\varepsilon_0}\to\mu_0$: dari jauh, loop arus **adalah** magnet batang. ¦ **Where it stops:** off the axis the integral is elliptic, with no simple form. But far away the field is exactly the electric dipole pattern with $\vec p\to\vec m$ and $\frac1{\varepsilon_0}\to\mu_0$: from afar a current loop **is** a bar magnet.
}
& em-helmholtz Dua loop sejajar berjari-jari 1, arusnya searah. Di jarak persis satu jari-jari, puncak di tengahnya jadi datar. ¦ Two parallel loops of radius 1 with currents in the same direction. At a spacing of exactly one radius the middle becomes flat.
{= Kumparan Helmholtz: dua kumparan 100 lilitan, $R=15$ cm, berjarak $R$, arus 1 A. Medan di tengahnya? ¦ Helmholtz coils: two coils of 100 turns, $R=15$ cm, a distance $R$ apart, current 1 A. The field in the middle?
. $B=2\cdot\frac{\mu_0NIR^2}{2(R^2+R^2/4)^{3/2}}=\left(\frac45\right)^{3/2}\frac{\mu_0NI}R=0.7155\cdot8.378\cdot10^{-4}=0.599$ mT. ¦ $B=2\cdot\frac{\mu_0NIR^2}{2(R^2+R^2/4)^{3/2}}=\left(\frac45\right)^{3/2}\frac{\mu_0NI}R=0.7155\cdot8.378\cdot10^{-4}=0.599$ mT.
}
# Tantangan ¦ Challenges
{ Buktikan bahwa jarak $s=R$ membuat medan dua loop paling datar di tengah: turunan pertama, kedua, **dan** ketiganya nol. ¦ Prove that a spacing $s=R$ makes the field of two loops flattest in the middle: the first, second **and** third derivatives vanish.
. Medan totalnya genap terhadap titik tengah, jadi semua turunan ganjil nol. Dengan $f(z)=(R^2+z^2)^{-3/2}$: $f''=\frac{3(4z^2-R^2)}{(R^2+z^2)^{7/2}}$, nol di $z=\pm\frac R2$. Kedua loop ada di $\pm\frac s2$, jadi $s=R$. $\blacksquare$ ¦ The total field is even about the middle, so all odd derivatives vanish. With $f(z)=(R^2+z^2)^{-3/2}$: $f''=\frac{3(4z^2-R^2)}{(R^2+z^2)^{7/2}}$, zero at $z=\pm\frac R2$. The loops sit at $\pm\frac s2$, so $s=R$. $\blacksquare$
. Penyimpangan pertama baru muncul di orde keempat: dalam $\frac R{10}$ dari tengah medannya seragam sampai sekitar 0.01%. ¦ The first deviation appears at fourth order: within $\frac R{10}$ of the middle the field is uniform to about 0.01%.
}
{ Solenoida berhingga dengan $n$ lilitan per meter. Buktikan di sumbunya $B=\frac{\mu_0nI}2(\cos\alpha_1+\cos\alpha_2)$, dengan $\alpha_{1,2}$ sudut dari sumbu ke tepi kedua ujungnya. Berapa di mulutnya? ¦ A finite solenoid with $n$ turns per metre. Prove that on its axis $B=\frac{\mu_0nI}2(\cos\alpha_1+\cos\alpha_2)$, with $\alpha_{1,2}$ the angles from the axis to the rims of its two ends. What is it at the mouth?
. Jumlahkan loop $nI\,dz$: $B=\frac{\mu_0nI}2\int\frac{R^2dz}{(R^2+z^2)^{3/2}}=\frac{\mu_0nI}2\left[\frac z{\sqrt{R^2+z^2}}\right]$, dan pecahannya adalah kosinus sudut itu. $\blacksquare$ ¦ Sum loops $nI\,dz$: $B=\frac{\mu_0nI}2\int\frac{R^2dz}{(R^2+z^2)^{3/2}}=\frac{\mu_0nI}2\left[\frac z{\sqrt{R^2+z^2}}\right]$, and the fraction is the cosine of that angle. $\blacksquare$
. Panjang sekali: $\mu_0nI$ di tengah, dan di mulutnya **separuh**. ¦ Very long: $\mu_0nI$ in the middle, and **half** of that at the mouth.
}
{ Dua proton bergerak sejajar dengan laju $v$, berdampingan. Bandingkan gaya magnet dan gaya listrik di antara mereka. ¦ Two protons move side by side at speed $v$. Compare the magnetic and electric forces between them.
. Muatan bergerak: $B=\frac{\mu_0}{4\pi}\cdot\frac{ev}{r^2}$ (untuk $v\ll c$). $F_B=evB$, $F_E=\frac{e^2}{4\pi\varepsilon_0r^2}$. Perbandingannya $\mu_0\varepsilon_0v^2=\frac{v^2}{c^2}$. ¦ A moving charge: $B=\frac{\mu_0}{4\pi}\cdot\frac{ev}{r^2}$ (for $v\ll c$). $F_B=evB$, $F_E=\frac{e^2}{4\pi\varepsilon_0r^2}$. Their ratio is $\mu_0\varepsilon_0v^2=\frac{v^2}{c^2}$.
. Untuk elektron di kabel ($v\sim1$ mm/s) itu $10^{-23}$. Motor listrik tetap kuat karena gaya listriknya saling hapus di kabel yang netral, sehingga koreksi relativitas sekecil itu yang tersisa. ¦ For electrons in a wire ($v\sim1$ mm/s) that is $10^{-23}$. Electric motors are strong all the same, because the electric forces cancel in a neutral wire and this tiny relativistic correction is what is left.
}
? Medan di pusat loop lingkaran berarus $I$? ¦ The field at the centre of a circular loop with current $I$?
+ $\frac{\mu_0I}{2R}$
- $\frac{\mu_0I}{2\pi R}$
- $\frac{\mu_0I}{4\pi R}$
- $0$
^ Rumus sumbu di $z=0$. ¦ The axis formula at $z=0$.
? Medan yang dibuat sepotong kawat di titik pada **garis perpanjangan**nya? ¦ The field of a piece of wire at a point on its own **extension**?
+ Nol ¦ Zero
- $\frac{\mu_0I}{2\pi d}$
- Tak hingga ¦ Infinite
- Searah kawatnya ¦ Along the wire
^ $d\vec\ell\times\hat r=0$.
? Dua kawat panjang sejajar berarus **searah**? ¦ Two long parallel wires with currents in the **same** direction?
+ Tarik-menarik ¦ Attract
- Tolak-menolak ¦ Repel
- Nggak saling memengaruhi ¦ Do not affect each other
- Berputar jadi tegak lurus ¦ Turn at right angles
^ $\vec I\times\vec B$ menunjuk ke kawat lainnya. ¦ $\vec I\times\vec B$ points to the other wire.
? Setengah lingkaran berarus (jari-jari $R$) memberi medan di pusatnya sebesar? ¦ A half circle of current (radius $R$) gives a field at its centre of?
+ $\frac{\mu_0I}{4R}$
- $\frac{\mu_0I}{2R}$
- $\frac{\mu_0I}{\pi R}$
- $\frac{\mu_0I}{8R}$
^ Separuh dari loop penuh. ¦ Half of a full loop.
? Medan jauh loop turun seperti? ¦ The far field of a loop falls as?
+ $r^{-3}$
- $r^{-2}$
- $r^{-1}$
- $r^{-4}$
^ Dipol, karena nggak ada muatan magnet. ¦ A dipole, since there is no magnetic charge.
? Jari-jari loop digandakan, arusnya tetap. Momen magnetnya? ¦ The radius of a loop doubles at the same current. Its magnetic moment?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- 8 kali ¦ 8 times
- Tetap ¦ Unchanged
^ $m=I\pi R^2$.
`),

lesson('em-ampere', 'em-magnet', 'Hukum Ampère ¦ Ampère\'s law', 'Pasangan hukum Gauss untuk magnet: kelilingi arusnya, dan medannya langsung keluar. ¦ The magnetic partner of Gauss\'s law: go round the current and the field drops out.', String.raw`
. Jumlahkan komponen $\vec B$ di sepanjang lingkaran tertutup apa pun. Hasilnya hanya bergantung pada arus yang menembus lingkaran itu. ¦ Add up the component of $\vec B$ along any closed loop. The result depends only on the current that passes through it.
= \oint\vec B\cdot d\vec\ell=\mu_0I_{\text{in}}\qquad\Longleftrightarrow\qquad\nabla\times\vec B=\mu_0\vec J
{! Untuk kawat panjang lurus berapa pun jumlahnya, $\oint\vec B\cdot d\vec\ell=\mu_0I_{\text{in}}$ di sepanjang kurva tertutup **apa pun**. ¦ For any number of long straight wires, $\oint\vec B\cdot d\vec\ell=\mu_0I_{\text{in}}$ along **any** closed curve.
. **Asumsi:** arus tetap, kawat panjang, $\vec B$ satu kawat $\frac{\mu_0I}{2\pi s}\hat\theta$ dari Biot-Savart. ¦ **Assumption:** steady currents, long wires, and $\vec B$ of one wire $\frac{\mu_0I}{2\pi s}\hat\theta$ from Biot–Savart.
. $\hat\theta\cdot d\vec\ell=s\,d\theta$, jadi $\oint\vec B\cdot d\vec\ell=\frac{\mu_0I}{2\pi}\oint d\theta$. Kurva yang mengelilingi kawat sekali: $\oint d\theta=2\pi$. Yang nggak mengelilingi: $0$. Jumlahkan semua kawat. $\blacksquare$ ¦ $\hat\theta\cdot d\vec\ell=s\,d\theta$, so $\oint\vec B\cdot d\vec\ell=\frac{\mu_0I}{2\pi}\oint d\theta$. A curve once round the wire: $\oint d\theta=2\pi$. One that does not enclose it: $0$. Sum over the wires. $\blacksquare$
. Untuk arus tetap berbentuk lain, hasilnya sama; buktinya mengambil curl dari Biot-Savart. ¦ Steady currents of any other shape give the same result; the proof takes the curl of Biot–Savart.
. **Batas berlakunya:** gagal kalau muatan menumpuk di suatu tempat, misalnya di pelat kapasitor yang sedang diisi. Maxwell menambalnya dengan arus perpindahan. ¦ **Where it stops:** it fails when charge piles up somewhere, such as on the plates of a charging capacitor. Maxwell repaired it with the displacement current.
}
# Kabel dan solenoida ¦ Cables and solenoids
{= Kabel koaksial: inti berjari-jari 1 mm membawa 10 A, selubung antara 4 dan 5 mm membawanya balik. Medan di $r=2$, $4.5$, dan $6$ mm? ¦ A coaxial cable: the core, 1 mm in radius, carries 10 A, and the shield between 4 and 5 mm brings it back. The field at $r=2$, $4.5$ and $6$ mm?
. $r=2$: $\frac{\mu_0I}{2\pi r}=\frac{2\cdot10^{-7}\cdot10}{0.002}=1.00$ mT. ¦ $r=2$: $\frac{\mu_0I}{2\pi r}=\frac{2\cdot10^{-7}\cdot10}{0.002}=1.00$ mT.
. $r=4.5$: bagian selubung yang terlingkupi $\frac{4.5^2-4^2}{5^2-4^2}=0.472$, arus bersihnya 5.28 A: $0.235$ mT. ¦ $r=4.5$: the share of the shield inside is $\frac{4.5^2-4^2}{5^2-4^2}=0.472$, the net current 5.28 A: $0.235$ mT.
. $r=6$: arus bersih nol, medannya nol. Kabel koaksial nggak membocorkan medan dan nggak menangkap gangguan. ¦ $r=6$: no net current, no field. A coaxial cable neither leaks a field nor picks one up.
}
{! Solenoida panjang: $B=\mu_0nI$ di dalam, seragam, dan nol di luar. Toroida: $B=\frac{\mu_0NI}{2\pi r}$ di dalam lilitannya, nol di luar. ¦ A long solenoid: $B=\mu_0nI$ inside, uniform, and zero outside. A toroid: $B=\frac{\mu_0NI}{2\pi r}$ within its windings, zero outside.
. **Asumsi:** solenoidanya sangat panjang dan lilitannya rapat. ¦ **Assumption:** the solenoid is very long and tightly wound.
. Simetri geser dan putar: $B$ sejajar sumbu dan hanya bergantung pada $s$. Persegi yang seluruhnya di luar: $B(s_1)=B(s_2)$, dan jauh sekali nol, jadi di luar nol. Persegi yang menembus dindingnya: $BL=\mu_0nLI$. ¦ Symmetry under shifts and turns: $B$ is along the axis and depends on $s$ only. A rectangle wholly outside: $B(s_1)=B(s_2)$, and far away it is zero, so it is zero outside. A rectangle through the wall: $BL=\mu_0nLI$.
. Toroida: lingkaran berjari-jari $r$ di dalam lilitan menembus $NI$. Di luar, arus masuk dan keluar sama banyak. $\blacksquare$ ¦ Toroid: a circle of radius $r$ inside the windings encloses $NI$. Outside, as much current goes in as comes out. $\blacksquare$
. **Batas berlakunya:** solenoida nyata bocor di ujungnya, dan di mulutnya medannya separuh. Toroida nggak punya ujung, makanya dipakai kalau kebocoran nggak boleh ada. ¦ **Where it stops:** a real solenoid leaks at its ends, and at its mouth the field is half. A toroid has no ends, so it is the choice when nothing may leak.
}
. Solenoida 1000 lilitan per meter dengan 1 A memberi 1.26 mT. Inti besi mengalikannya ribuan kali, sampai besinya jenuh di sekitar 1.5 sampai 2 T. ¦ A solenoid of 1000 turns per metre carrying 1 A gives 1.26 mT. An iron core multiplies that by thousands, until the iron saturates at about 1.5 to 2 T.
{= Di kawat berjari-jari $a$ rapat arusnya $J=J_0\frac ra$. Cari $B(r)$ di dalam. ¦ In a wire of radius $a$ the current density is $J=J_0\frac ra$. Find $B(r)$ inside.
. $I_{\text{in}}=\int_0^rJ_0\frac sa2\pi s\,ds=\frac{2\pi J_0r^3}{3a}$. $B=\frac{\mu_0I_{\text{in}}}{2\pi r}=\frac{\mu_0J_0r^2}{3a}$. ¦ $I_{\text{in}}=\int_0^rJ_0\frac sa2\pi s\,ds=\frac{2\pi J_0r^3}{3a}$. $B=\frac{\mu_0I_{\text{in}}}{2\pi r}=\frac{\mu_0J_0r^2}{3a}$.
. Cek di permukaan: arus total $\frac{2\pi J_0a^2}3$, $B=\frac{\mu_0J_0a}3$. Sama dari dalam dan dari luar. ¦ Check at the surface: total current $\frac{2\pi J_0a^2}3$, $B=\frac{\mu_0J_0a}3$. The same from inside and outside.
}
# Tantangan ¦ Challenges
{ Elektromagnet: inti besi sepanjang 40 cm ($\mu_r=4000$) punya celah udara 1 mm dan 500 lilitan berarus 2 A. Berapa medan di celahnya? Bagian mana yang menentukan? ¦ An electromagnet: an iron core 40 cm long ($\mu_r=4000$) has a 1 mm air gap and 500 turns carrying 2 A. What is the field in the gap? Which part decides it?
. $B$ menembus celah tanpa berubah ($\nabla\cdot\vec B=0$). Di besi arus terikatnya membuat $\frac B{\mu_0\mu_r}$ yang masuk ke hukum Ampère untuk arus bebas: $\frac B{\mu_0}\left(\frac\ell{\mu_r}+g\right)=NI$. ¦ $B$ crosses the gap unchanged ($\nabla\cdot\vec B=0$). In the iron the bound currents make $\frac B{\mu_0\mu_r}$ the quantity in Ampère's law for free currents: $\frac B{\mu_0}\left(\frac\ell{\mu_r}+g\right)=NI$.
. $B=\frac{4\pi\cdot10^{-7}\cdot1000}{0.0001+0.001}=1.14$ T. Celah 1 mm sepuluh kali lebih "berat" daripada 40 cm besi. ¦ $B=\frac{4\pi\cdot10^{-7}\cdot1000}{0.0001+0.001}=1.14$ T. The 1 mm gap "weighs" ten times as much as 40 cm of iron.
}
{ Kawat tebal dengan rapat arus $J$ seragam punya lubang silinder yang sumbunya bergeser $\vec d$. Buktikan medan di lubang itu seragam. ¦ A thick wire of uniform current density $J$ has a cylindrical hole whose axis is shifted by $\vec d$. Prove that the field in the hole is uniform.
. Di dalam kawat penuh: $\vec B=\frac{\mu_0}2\vec J\times\vec r$. Lubang = kawat penuh $+\vec J$ ditambah kawat kecil $-\vec J$: $\frac{\mu_0}2\vec J\times[\vec r-(\vec r-\vec d)]=\frac{\mu_0}2\vec J\times\vec d$. $\blacksquare$ ¦ Inside a full wire: $\vec B=\frac{\mu_0}2\vec J\times\vec r$. The hole is a full wire of $+\vec J$ plus a small one of $-\vec J$: $\frac{\mu_0}2\vec J\times[\vec r-(\vec r-\vec d)]=\frac{\mu_0}2\vec J\times\vec d$. $\blacksquare$
}
{ Buktikan dinding solenoida didorong **keluar** dengan tekanan $\frac{B^2}{2\mu_0}$. Berapa di magnet 10 T? ¦ Prove that the wall of a solenoid is pushed **outwards** with pressure $\frac{B^2}{2\mu_0}$. How much is it in a 10 T magnet?
. Arus permukaan $K=nI$ (per meter). Di dalam $B$, di luar 0; bagian yang bukan dari potongan itu sendiri rata-ratanya, $\frac B2$. Gaya per luas $K\frac B2=\frac{B^2}{2\mu_0}$. $\blacksquare$ ¦ The surface current is $K=nI$ (per metre). Inside the field is $B$, outside 0; the part not made by the patch itself is the average, $\frac B2$. Force per area $K\frac B2=\frac{B^2}{2\mu_0}$. $\blacksquare$
. $\frac{100}{8\pi\cdot10^{-7}}=39.8$ MPa, hampir 400 atmosfer. Magnet kuat bukan dibatasi listriknya, tapi kekuatan bajanya. ¦ $\frac{100}{8\pi\cdot10^{-7}}=39.8$ MPa, almost 400 atmospheres. Strong magnets are limited not by electricity but by the strength of steel.
}
? Lingkaran Ampère melingkupi $+3$ A dan $-3$ A. Pasti benar bahwa? ¦ An Ampère loop encloses $+3$ A and $-3$ A. What must be true?
+ $\oint\vec B\cdot d\vec\ell=0$
- $\vec B=0$ di seluruh lingkaran ¦ $\vec B=0$ all along the loop
- $\oint\vec B\cdot d\vec\ell=6\mu_0$
- $\vec B$ sama besar di seluruh lingkaran ¦ $\vec B$ is equally large all along the loop
^ Integralnya nol nggak berarti medannya nol. ¦ A zero integral does not mean a zero field.
? Di dalam kawat dengan arus merata, $B$ naik seperti? ¦ Inside a wire with uniform current, $B$ grows as?
+ $r$
- $\frac1r$
- $r^2$
- Konstan ¦ Constant
^ $I_{\text{in}}\propto r^2$ dibagi $r$. ¦ $I_{\text{in}}\propto r^2$ divided by $r$.
? Jari-jari solenoida panjang digandakan, $n$ dan $I$ tetap. Medannya? ¦ The radius of a long solenoid doubles at fixed $n$ and $I$. Its field?
+ Tetap ¦ Unchanged
- 2 kali ¦ 2 times
- $\frac12$ kali ¦ $\frac12$ times
- 4 kali ¦ 4 times
^ $B=\mu_0nI$ nggak memuat jari-jari. ¦ $B=\mu_0nI$ contains no radius.
? Medan di toroida paling besar di? ¦ The field in a toroid is largest at?
+ Sisi dalam lilitannya ¦ The inner side of the windings
- Sisi luar lilitannya ¦ The outer side of the windings
- Pusat donatnya ¦ The centre of the doughnut
- Sama di mana-mana ¦ The same everywhere
^ $B\propto\frac1r$; di pusat donat nol. ¦ $B\propto\frac1r$; at the centre of the doughnut it is zero.
? Kapan hukum Ampère (tanpa tambahan Maxwell) gagal? ¦ When does Ampère's law (without Maxwell's addition) fail?
+ Saat kapasitor sedang diisi ¦ While a capacitor is charging
- Untuk kawat yang bengkok ¦ For bent wires
- Untuk arus yang sangat besar ¦ For very large currents
- Di dalam logam ¦ Inside metal
^ Di celahnya nggak ada arus, tapi medannya ada. ¦ There is no current in the gap, but there is a field.
? Selembar luas berarus $K$ per meter. Medannya di jarak $d$? ¦ A wide sheet carries $K$ per metre. Its field at distance $d$?
+ $\frac{\mu_0K}2$, nggak bergantung $d$ ¦ $\frac{\mu_0K}2$, whatever $d$ is
- $\frac{\mu_0K}{2\pi d}$
- $\mu_0K$
- $\frac{\mu_0K}{d^2}$
^ Persegi di kedua sisinya: $2BL=\mu_0KL$. ¦ A rectangle across it: $2BL=\mu_0KL$.
`),

lesson('em-gaya', 'em-magnet', 'Gaya magnet dan dipol ¦ Magnetic force and dipoles', 'Gaya yang selalu tegak lurus gerak: ia membelokkan, menyaring, dan memutar motor, tapi nggak pernah melakukan kerja. ¦ A force always at right angles to the motion: it bends, filters and turns motors, but never does work.', String.raw`
. Muatan yang bergerak di medan listrik dan magnet merasakan gaya Lorentz. ¦ A charge moving in electric and magnetic fields feels the Lorentz force.
= \vec F=q\left(\vec E+\vec v\times\vec B\right)\qquad\text{kawat / wire: }\ d\vec F=I\,d\vec\ell\times\vec B
. Karena $\vec v\times\vec B\perp\vec v$, gaya magnet nggak pernah mengubah laju. Di medan seragam muatan berputar dengan jari-jari $r=\frac{mv}{qB}$ dan frekuensi sudut $\omega_c=\frac{qB}m$, yang **nggak bergantung lajunya**. ¦ Since $\vec v\times\vec B\perp\vec v$, a magnetic force never changes the speed. In a uniform field a charge circles with radius $r=\frac{mv}{qB}$ and angular frequency $\omega_c=\frac{qB}m$, which **does not depend on its speed**.
{= Elektron dipercepat 2 kV lalu masuk ke medan 5 mT. Jari-jari lintasannya? ¦ An electron is accelerated by 2 kV and enters a 5 mT field. The radius of its path?
. $v=\sqrt{\frac{2eV}m}=2.65\cdot10^7$ m/s, $r=\frac{mv}{eB}=\frac{9.109\cdot10^{-31}\cdot2.65\cdot10^7}{1.602\cdot10^{-19}\cdot0.005}=3.0$ cm. ¦ $v=\sqrt{\frac{2eV}m}=2.65\cdot10^7$ m/s, $r=\frac{mv}{eB}=\frac{9.109\cdot10^{-31}\cdot2.65\cdot10^7}{1.602\cdot10^{-19}\cdot0.005}=3.0$ cm.
. Lajunya 9% laju cahaya, jadi koreksi relativitasnya masih di bawah setengah persen. ¦ Its speed is 9% of that of light, so the relativistic correction is still below half a percent.
}
# Medan silang ¦ Crossed fields
{! Di $\vec E\perp\vec B$ yang seragam, gerak muatan apa pun adalah geseran tetap $\vec u=\frac{\vec E\times\vec B}{B^2}$ ditambah gerak melingkar biasa. ¦ In uniform $\vec E\perp\vec B$, the motion of any charge is a steady drift $\vec u=\frac{\vec E\times\vec B}{B^2}$ plus ordinary circular motion.
. **Asumsi:** $E\ll cB$, dan nggak ada kecepatan sejajar $\vec B$. ¦ **Assumption:** $E\ll cB$, and no velocity along $\vec B$.
. Tulis $\vec v=\vec u+\vec w$. $\vec u\times\vec B=\frac{(\vec E\times\vec B)\times\vec B}{B^2}=-\vec E$ karena $\vec E\perp\vec B$. Jadi $m\dot{\vec w}=q(\vec E+\vec u\times\vec B+\vec w\times\vec B)=q\vec w\times\vec B$: gerak melingkar. $\blacksquare$ ¦ Write $\vec v=\vec u+\vec w$. $\vec u\times\vec B=\frac{(\vec E\times\vec B)\times\vec B}{B^2}=-\vec E$ because $\vec E\perp\vec B$. So $m\dot{\vec w}=q(\vec E+\vec u\times\vec B+\vec w\times\vec B)=q\vec w\times\vec B$: circular motion. $\blacksquare$
. Muatan yang tepat berlaju $\frac EB$ lewat lurus: itulah filter kecepatan. Massanya dan muatannya nggak berpengaruh. ¦ A charge moving at exactly $\frac EB$ goes straight through: that is a velocity filter. Neither mass nor charge matters.
. **Batas berlakunya:** kalau $E>cB$ geserannya melebihi laju cahaya, tandanya rumus ini nggak berlaku lagi dan muatannya terus dipercepat. ¦ **Where it stops:** for $E>cB$ the drift would exceed the speed of light, a sign that the formula no longer holds and the charge keeps accelerating.
}
{= (Efek Hall) Lapisan silikon setebal 10 µm dengan $n=10^{22}$ m⁻³ dialiri 1 mA di medan 0.1 T. Tegangan melintangnya? ¦ (The Hall effect) A silicon layer 10 µm thick with $n=10^{22}$ m⁻³ carries 1 mA in a 0.1 T field. The voltage across it?
. Muatan menumpuk di sisi sampai $E=v_dB$. $V_H=v_dBw=\frac I{nqwt}Bw=\frac{IB}{nqt}=\frac{10^{-4}}{10^{22}\cdot1.602\cdot10^{-19}\cdot10^{-5}}=6.2$ mV. ¦ Charge piles up on the sides until $E=v_dB$. $V_H=v_dBw=\frac I{nqwt}Bw=\frac{IB}{nqt}=\frac{10^{-4}}{10^{22}\cdot1.602\cdot10^{-19}\cdot10^{-5}}=6.2$ mV.
. Tembaga hanya memberi 0.7 nV. Tandanya memberi tahu apakah pembawanya negatif atau positif: begitulah *hole* di semikonduktor dibuktikan. ¦ Copper would give a mere 0.7 nV. The sign tells whether the carriers are negative or positive: that is how holes in semiconductors were shown to be real.
}
# Torsi pada loop ¦ Torque on a loop
{! Loop datar berbentuk **apa pun** di medan seragam: gaya totalnya nol, torsinya $\vec\tau=\vec m\times\vec B$ dengan $\vec m=I\vec A$, dan energinya $U=-\vec m\cdot\vec B$. ¦ A flat loop of **any** shape in a uniform field: no net force, torque $\vec\tau=\vec m\times\vec B$ with $\vec m=I\vec A$, and energy $U=-\vec m\cdot\vec B$.
. **Asumsi:** $\vec B$ seragam, arus dijaga tetap. ¦ **Assumption:** $\vec B$ is uniform and the current is held fixed.
. Gaya: $I\left(\oint d\vec\ell\right)\times\vec B=0$, karena kurvanya tertutup. ¦ Force: $I\left(\oint d\vec\ell\right)\times\vec B=0$, because the curve closes.
. Torsi: $I\oint\vec r\times(d\vec\ell\times\vec B)$. Loop di bidang $xy$, $\vec B=(B_x,0,B_z)$: $\tau_y=I\oint(z\,dF_x-x\,dF_z)=-I\oint x\,dF_z$ dengan $dF_z=-dy\,B_x$, jadi $\tau_y=IB_x\oint x\,dy=IAB_x$ menurut [Green](#/math/lessons/mv-green). Itu $(\vec m\times\vec B)_y$. Komponen lainnya nol dengan cara sama. ¦ Torque: $I\oint\vec r\times(d\vec\ell\times\vec B)$. Loop in the $xy$ plane, $\vec B=(B_x,0,B_z)$: $\tau_y=I\oint(z\,dF_x-x\,dF_z)=-I\oint x\,dF_z$ with $dF_z=-dy\,B_x$, so $\tau_y=IB_x\oint x\,dy=IAB_x$ by [Green](#/math/lessons/mv-green). That is $(\vec m\times\vec B)_y$. The other components vanish in the same way.
. Energi: $\int\tau\,d\theta=\int mB\sin\theta\,d\theta=-mB\cos\theta$. $\blacksquare$ ¦ Energy: $\int\tau\,d\theta=\int mB\sin\theta\,d\theta=-mB\cos\theta$. $\blacksquare$
. **Batas berlakunya:** di medan yang nggak seragam ada gaya total $\nabla(\vec m\cdot\vec B)$, ke arah medan yang lebih kuat kalau $\vec m\parallel\vec B$. Itulah yang menarik paku ke magnet. ¦ **Where it stops:** in a non-uniform field there is a net force $\nabla(\vec m\cdot\vec B)$, towards the stronger field when $\vec m\parallel\vec B$. That is what pulls a nail to a magnet.
}
# Tantangan ¦ Challenges
{ (Magnetron) Elektron lepas diam dari katoda datar. Anoda berjarak $d$ di tegangan $V$, dan ada medan $B$ sejajar pelat. Di atas $B$ berapa arusnya berhenti? Hitung untuk 1 kV dan 1 cm. ¦ (The magnetron) Electrons leave a flat cathode at rest. The anode is at distance $d$ and voltage $V$, and a field $B$ runs parallel to the plates. Above which $B$ does the current stop? Compute it for 1 kV and 1 cm.
. Geseran $\frac EB$ ditambah lingkaran berlaju $\frac EB$: sikloida setinggi $2r=\frac{2mE}{eB^2}$. Mentok di $d$ dengan $E=\frac Vd$: $B_c=\frac1d\sqrt{\frac{2mV}e}=10.7$ mT. ¦ A drift of $\frac EB$ plus a circle at speed $\frac EB$: a cycloid of height $2r=\frac{2mE}{eB^2}$. It just reaches $d$ with $E=\frac Vd$: $B_c=\frac1d\sqrt{\frac{2mV}e}=10.7$ mT.
. Cara lain tanpa sikloida: $mv_x=eBy$ kekal, dan di puncak $\frac12mv_x^2=eV$. ¦ Another way, without the cycloid: $mv_x=eBy$ is conserved, and at the top $\frac12mv_x^2=eV$.
}
{ (Cermin magnet) Muatan berputar di medan yang makin kuat perlahan. Fluks yang dilingkari orbitnya tetap. Buktikan ia berbalik kalau $\sin^2\theta_0>\frac{B_0}{B_m}$, dengan $\theta_0$ sudut kecepatannya terhadap $\vec B$ di tempat yang lemah. ¦ (The magnetic mirror) A charge spirals into a slowly strengthening field. The flux through its orbit stays constant. Prove that it turns back when $\sin^2\theta_0>\frac{B_0}{B_m}$, where $\theta_0$ is the angle of its velocity to $\vec B$ in the weak region.
. $\pi r^2B\propto\frac{v_\perp^2}B$ tetap, jadi $v_\perp^2=v^2\sin^2\theta_0\frac B{B_0}$. Lajunya tetap $v$. Berbalik saat $v_\perp=v$, yaitu di $B=\frac{B_0}{\sin^2\theta_0}$. Tercapai kalau itu $<B_m$. $\blacksquare$ ¦ $\pi r^2B\propto\frac{v_\perp^2}B$ is constant, so $v_\perp^2=v^2\sin^2\theta_0\frac B{B_0}$. The speed stays $v$. It turns when $v_\perp=v$, at $B=\frac{B_0}{\sin^2\theta_0}$. That is reached if it is $<B_m$. $\blacksquare$
. Muatan dengan $\theta_0$ kecil lolos di kutub: itulah aurora. ¦ Charges with small $\theta_0$ escape at the poles: that is the aurora.
}
{ Kawat melengkung sembarang dari $P$ ke $Q$ berarus $I$ di medan seragam. Buktikan gayanya sama dengan kawat lurus $PQ$. Berapa gaya pada setengah lingkaran berjari-jari 20 cm, 3 A, 0.5 T tegak lurus bidangnya? ¦ A wire of any shape from $P$ to $Q$ carries $I$ in a uniform field. Prove that the force equals that on the straight wire $PQ$. What is the force on a half circle of radius 20 cm, 3 A, with 0.5 T perpendicular to its plane?
. $\vec F=I\left(\int d\vec\ell\right)\times\vec B=I\,\vec{PQ}\times\vec B$. $\blacksquare$ $F=I\cdot2R\cdot B=0.6$ N. ¦ $\vec F=I\left(\int d\vec\ell\right)\times\vec B=I\,\vec{PQ}\times\vec B$. $\blacksquare$ $F=I\cdot2R\cdot B=0.6$ N.
}
? Proton masuk tegak lurus ke medan magnet seragam. Lajunya? ¦ A proton enters a uniform magnetic field at right angles. Its speed?
+ Tetap ¦ Unchanged
- Naik ¦ Increases
- Turun ¦ Decreases
- Naik lalu turun ¦ Rises, then falls
^ $\vec F\perp\vec v$: kerjanya nol. ¦ $\vec F\perp\vec v$: no work.
? Energi kinetik proton di siklotron digandakan. Waktu satu putarannya? ¦ The kinetic energy of a proton in a cyclotron doubles. The time for one turn?
+ Tetap ¦ Unchanged
- $\sqrt2$ kali ¦ $\sqrt2$ times
- 2 kali ¦ 2 times
- $\frac12$ kali ¦ $\frac12$ times
^ $T=\frac{2\pi m}{qB}$, selama jauh di bawah laju cahaya. ¦ $T=\frac{2\pi m}{qB}$, as long as it is far below the speed of light.
? Partikel lolos lurus di filter $E=6$ kV/m, $B=0.02$ T. Lajunya? ¦ A particle goes straight through a filter with $E=6$ kV/m, $B=0.02$ T. Its speed?
+ $3\cdot10^5$ m/s
- $120$ m/s
- $3\cdot10^3$ m/s
- $1.2\cdot10^5$ m/s
^ $v=\frac EB$.
? Loop di medan seragam setimbang stabil kalau $\vec m$? ¦ A loop in a uniform field is in stable equilibrium when $\vec m$ is?
+ Searah $\vec B$ ¦ Along $\vec B$
- Berlawanan $\vec B$ ¦ Opposite to $\vec B$
- Tegak lurus $\vec B$ ¦ Perpendicular to $\vec B$
- Ke mana saja ¦ In any direction
^ $U=-\vec m\cdot\vec B$ paling kecil di sana. ¦ $U=-\vec m\cdot\vec B$ is smallest there.
? Tegangan Hall lebih besar kalau pembawa muatannya? ¦ The Hall voltage is larger when the charge carriers are?
+ Lebih sedikit ¦ Fewer
- Lebih banyak ¦ More numerous
- Lebih berat ¦ Heavier
- Lebih ringan ¦ Lighter
^ $V_H=\frac{IB}{nqt}$: arus yang sama butuh kecepatan lebih besar. ¦ $V_H=\frac{IB}{nqt}$: the same current needs a higher speed.
? Gaya total pada loop tertutup di medan **seragam**? ¦ The net force on a closed loop in a **uniform** field?
+ Selalu nol ¦ Always zero
- $IAB$
- Bergantung bentuknya ¦ It depends on its shape
- Bergantung arahnya ¦ It depends on its direction
^ $\oint d\vec\ell=0$.
`),
];
