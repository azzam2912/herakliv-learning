// Exam problems on semiconductor devices and their circuits; format in ../circuits/exam.js, checks in tests/devices.js.
// 300 K: V_t = 25.85 mV, n_i = 10¹⁰ /cm³, ε_s = 1.036 pF/cm, ε_ox = 0.3453 pF/cm, q = 1.602·10⁻¹⁹ C.
import { exam, part, r } from '../circuits/exam.js';

const { exp, log, sqrt } = Math;
const [VT, Q, EPS, OX] = [0.02585, 1.602e-19, 1.036e-12, 3.453e-13];
const HINT = [r`$V_t=25.85$ mV, $n_i=10^{10}$ cm⁻³, $\epsilon_s=1.036$ pF/cm, $\epsilon_{ox}=0.3453$ pF/cm, $q=1.602\cdot10^{-19}$ C.`, r`$V_t=25.85$ mV, $n_i=10^{10}$ cm⁻³, $\epsilon_s=1.036$ pF/cm, $\epsilon_{ox}=0.3453$ pF/cm, $q=1.602\cdot10^{-19}$ C.`];
const phiF = VT * log(3e17 / 1e10);
const depth = sqrt((4 * EPS * phiF) / (Q * 3e17));
const threshold = -0.55 + phiF + (Q * 3e17 * depth) / (OX / 5e-7);

export const PHYSICS_EXAMS = [
  exam('dv-x-doping', 'dv-doping', 35, ['Satu batang silikon, dua suhu', 'One silicon bar, two temperatures'],
    [r`Sebatang silikon didoping dengan dua macam atom sekaligus: $N_d=5\cdot10^{16}$ atom fosfor per cm³, yang masing-masing menyumbang satu elektron (donor), dan $N_a=10^{16}$ atom boron per cm³, yang masing-masing menangkap satu elektron (akseptor). Semua atom itu dianggap terionisasi.

Di suhu 300 K konsentrasi pembawa silikon murni adalah $n_i=10^{10}$ cm⁻³, dan mobilitas elektron di batang ini $\mu_n=1000$ cm²/Vs. Dalam kesetimbangan konsentrasi elektron $n$ dan hole $p$ memenuhi $np=n_i^2$.

Tingkat Fermi menyatakan perbandingan $\frac n{n_i}$ dalam bentuk energi: $n=n_ie^{\phi/V_t}$, dengan $q\phi$ jarak tingkat Fermi dari tengah celah pita.`,
    r`A bar of silicon is doped with two kinds of atoms at once: $N_d=5\cdot10^{16}$ phosphorus atoms per cm³, each of which gives one electron (donors), and $N_a=10^{16}$ boron atoms per cm³, each of which captures one electron (acceptors). All these atoms are taken to be ionised.

At 300 K the carrier concentration of pure silicon is $n_i=10^{10}$ cm⁻³, and the electron mobility in this bar is $\mu_n=1000$ cm²/Vs. In equilibrium the concentrations of electrons $n$ and holes $p$ satisfy $np=n_i^2$.

The Fermi level expresses the ratio $\frac n{n_i}$ as an energy: $n=n_ie^{\phi/V_t}$, with $q\phi$ the distance of the Fermi level from the middle of the band gap.`], {}, HINT,
    part([r`Berapa konsentrasi hole di 300 K, dalam cm⁻³?`, r`What is the hole concentration at 300 K, in cm⁻³?`], '', 2500,
      [r`Boron menghabiskan sebagian elektron dari fosfor, sehingga yang tersisa $n=N_d-N_a=4\cdot10^{16}$ cm⁻³. Lalu $p=\frac{n_i^2}n=\frac{10^{20}}{4\cdot10^{16}}=2500$ cm⁻³.`, r`The boron uses up part of the electrons from the phosphorus, which leaves $n=N_d-N_a=4\cdot10^{16}$ cm⁻³. Then $p=\frac{n_i^2}n=\frac{10^{20}}{4\cdot10^{16}}=2500$ cm⁻³.`]),
    part([r`Berapa hambatan jenis batang itu, dalam Ω cm?`, r`What is the resistivity of the bar, in Ω cm?`], '', 1 / (Q * 4e16 * 1000),
      [r`Hole terlalu sedikit untuk ikut mengalirkan arus. Konduktivitasnya $q\mu_nn$, sehingga $\rho=\frac1{q\mu_nn}=\frac1{1.602\cdot10^{-19}\cdot1000\cdot4\cdot10^{16}}=0.156$ Ω cm.`, r`There are too few holes to carry any noticeable current. The conductivity is $q\mu_nn$, so $\rho=\frac1{q\mu_nn}=\frac1{1.602\cdot10^{-19}\cdot1000\cdot4\cdot10^{16}}=0.156$ Ω cm.`]),
    part([r`Berapa jauh tingkat Fermi di atas tengah celah, dinyatakan sebagai potensial $\phi$?`, r`How far above the middle of the gap is the Fermi level, expressed as the potential $\phi$?`], 'V', VT * log(4e6),
      [r`Dari $n=n_ie^{\phi/V_t}$ didapat $\phi=V_t\ln\frac n{n_i}=25.85\ \text{mV}\cdot\ln(4\cdot10^6)=0.393$ V. Itu 6.6 dekade, dan setiap dekade bernilai 59.5 mV.`, r`From $n=n_ie^{\phi/V_t}$ we get $\phi=V_t\ln\frac n{n_i}=25.85\ \text{mV}\cdot\ln(4\cdot10^6)=0.393$ V. That is 6.6 decades of 59.5 mV each.`]),
    part([r`Potongan silikon lain hanya punya $N_d=10^{15}$ donor per cm³. Potongan ini dipanaskan sampai $n_i=4.7\cdot10^{14}$ cm⁻³ (sekitar 550 K). Berapa **persen** $n$ lebih besar daripada $N_d$?`, r`Another piece of silicon has only $N_d=10^{15}$ donors per cm³. It is heated until $n_i=4.7\cdot10^{14}$ cm⁻³ (about 550 K). By what **percentage** does $n$ exceed $N_d$?`], '%', (sqrt(0.25 + 0.47 ** 2) - 0.5) * 100,
      [r`Sekarang hole tidak boleh diabaikan. Muatan yang netral berarti $n=N_d+p$, dan $p=\frac{n_i^2}n$. Itu persamaan kuadrat dengan jawaban

$$n=\frac{N_d}2+\sqrt{\frac{N_d^2}4+n_i^2}=1.186\cdot10^{15}\ \text{cm}^{-3}$$

Jadi $n$ 18.6% lebih besar daripada $N_d$. Pada suhu yang lebih tinggi lagi pembawa dari panas akan mengalahkan doping, dan pirantinya berhenti bekerja.`, r`Now the holes may not be neglected. Neutral charge means $n=N_d+p$, and $p=\frac{n_i^2}n$. This is a quadratic equation with the solution

$$n=\frac{N_d}2+\sqrt{\frac{N_d^2}4+n_i^2}=1.186\cdot10^{15}\ \text{cm}^{-3}$$

So $n$ is 18.6% larger than $N_d$. At still higher temperatures the thermal carriers outnumber the doping, and the device stops working.`]),
    part([r`Dari batang pertama kita ambil sebuah kubus dengan sisi 50 nm. Letak setiap atom fosfor acak dan tidak bergantung pada yang lain. Berapa simpangan baku jumlah atom fosfor di kubus seperti itu, dalam persen dari rata-ratanya?`, r`From the first bar we take a cube with sides of 50 nm. The position of every phosphorus atom is random and independent of the others. What is the standard deviation of the number of phosphorus atoms in such a cube, as a percentage of its average?`], '%', 40,
      [r`Volume kubusnya $(5\cdot10^{-6}\ \text{cm})^3=1.25\cdot10^{-16}$ cm³, sehingga rata-rata isinya $5\cdot10^{16}\cdot1.25\cdot10^{-16}=6.25$ atom.

Banyaknya atom mengikuti sebaran Poisson. Simpangan bakunya akar dari rata-ratanya, sehingga nilai relatifnya $\frac1{\sqrt{6.25}}=40\%$. Karena itu dua transistor kecil yang dirancang sama tidak pernah benar-benar sama.`, r`The volume of the cube is $(5\cdot10^{-6}\ \text{cm})^3=1.25\cdot10^{-16}$ cm³, so on average it holds $5\cdot10^{16}\cdot1.25\cdot10^{-16}=6.25$ atoms.

The number of atoms follows a Poisson distribution. Its standard deviation is the square root of the average, so the relative value is $\frac1{\sqrt{6.25}}=40\%$. This is why two small transistors of the same design are never really equal.`])),
  exam('dv-x-gerak', 'dv-gerak', 40, ['Batang yang disinari satu ujungnya', 'A bar lit at one end'],
    [r`Sebatang silikon tipe n punya $N_d=2\cdot10^{16}$ donor per cm³. Ujung kirinya, di $x=0$, disinari. Cahayanya hanya diserap di permukaan dan menjaga kelebihan hole di sana pada $\Delta p(0)=10^{14}$ cm⁻³. Jumlah ini jauh lebih kecil daripada elektron yang ada, sehingga berlaku injeksi rendah.

Hole itu berdifusi ke dalam batang dan rata-rata bergabung lagi dengan elektron setelah $\tau=4$ µs. Mobilitas hole $\mu_p=400$ cm²/Vs, dan suhunya 300 K. Medan listrik di dalam batang dianggap nol, kecuali di bagian terakhir.

Dalam keadaan tunak $\Delta p$ memenuhi $D_p\frac{d^2\Delta p}{dx^2}=\frac{\Delta p}\tau$, dengan $D_p$ koefisien difusi hole.`,
    r`An n-type silicon bar has $N_d=2\cdot10^{16}$ donors per cm³. Its left end, at $x=0$, is illuminated. The light is absorbed only at the surface and holds the excess of holes there at $\Delta p(0)=10^{14}$ cm⁻³. This is far less than the number of electrons present, so low injection applies.

The holes diffuse into the bar and recombine with electrons after $\tau=4$ µs on average. The hole mobility is $\mu_p=400$ cm²/Vs, and the temperature is 300 K. The electric field inside the bar is taken as zero, except in the last part.

In the steady state $\Delta p$ satisfies $D_p\frac{d^2\Delta p}{dx^2}=\frac{\Delta p}\tau$, with $D_p$ the diffusion coefficient of the holes.`], {}, HINT,
    part([r`Berapa koefisien difusi $D_p$, dalam cm²/s?`, r`What is the diffusion coefficient $D_p$, in cm²/s?`], '', 10.34, [r`Hubungan Einstein menyatakan $D=\mu V_t$. Jadi $D_p=400\cdot0.02585=10.34$ cm²/s.`, r`The Einstein relation says $D=\mu V_t$. So $D_p=400\cdot0.02585=10.34$ cm²/s.`]),
    part([r`Berapa panjang difusi $L_p$, dalam µm?`, r`What is the diffusion length $L_p$, in µm?`], '', 64.31, [r`Persamaan tunaknya punya penyelesaian $e^{\pm x/L_p}$ dengan $L_p=\sqrt{D_p\tau}=\sqrt{10.34\cdot4\cdot10^{-6}}=6.43\cdot10^{-3}$ cm $=64.3$ µm.`, r`The steady-state equation has solutions $e^{\pm x/L_p}$ with $L_p=\sqrt{D_p\tau}=\sqrt{10.34\cdot4\cdot10^{-6}}=6.43\cdot10^{-3}$ cm $=64.3$ µm.`]),
    part([r`Batangnya jauh lebih panjang daripada $L_p$. Berapa rapat arus hole di $x=0$, dalam mA/cm²?`, r`The bar is much longer than $L_p$. What is the hole current density at $x=0$, in mA/cm²?`], '', 25.76,
      [r`Di batang yang panjang hanya $\Delta p=\Delta p(0)e^{-x/L_p}$ yang tetap terhingga. Arus difusinya $J=-qD_p\frac{d\Delta p}{dx}$, dan di $x=0$:

$$J=\frac{qD_p\Delta p(0)}{L_p}=\frac{1.602\cdot10^{-19}\cdot10.34\cdot10^{14}}{6.43\cdot10^{-3}}=25.8\ \text{mA/cm}^2$$`, r`In a long bar only $\Delta p=\Delta p(0)e^{-x/L_p}$ stays finite. The diffusion current is $J=-qD_p\frac{d\Delta p}{dx}$, and at $x=0$:

$$J=\frac{qD_p\Delta p(0)}{L_p}=\frac{1.602\cdot10^{-19}\cdot10.34\cdot10^{14}}{6.43\cdot10^{-3}}=25.8\ \text{mA/cm}^2$$`]),
    part([r`Berapa persen dari $\Delta p(0)$ yang masih tersisa di kedalaman 100 µm?`, r`What percentage of $\Delta p(0)$ is left at a depth of 100 µm?`], '%', 21.12, [r`$\frac{\Delta p(x)}{\Delta p(0)}=e^{-x/L_p}=e^{-100/64.3}=21.1\%$.`, r`$\frac{\Delta p(x)}{\Delta p(0)}=e^{-x/L_p}=e^{-100/64.3}=21.1\%$.`]),
    part([r`Sekarang panjang batangnya hanya $W=20$ µm, dan di ujung kanannya ada kontak logam yang membuat $\Delta p(W)=0$. Berapa rapat arus hole di $x=0$, dalam mA/cm²?`, r`Now the bar is only $W=20$ µm long, and at its right end is a metal contact that makes $\Delta p(W)=0$. What is the hole current density at $x=0$, in mA/cm²?`], '', 82.82 * (20 / 64.31) / Math.tanh(20 / 64.31),
      [r`Gabungan $e^{x/L_p}$ dan $e^{-x/L_p}$ yang nol di $x=W$ adalah $\Delta p=\Delta p(0)\frac{\sinh\frac{W-x}{L_p}}{\sinh\frac W{L_p}}$. Turunannya di $x=0$ memberi

$$J=\frac{qD_p\Delta p(0)}{L_p}\coth\frac W{L_p}=85.5\ \text{mA/cm}^2$$

Kalau rekombinasinya diabaikan, $\Delta p$ menjadi garis lurus dan $J=\frac{qD_p\Delta p(0)}W=82.8$ mA/cm². Pendekatan itu hanya meleset 3%.`, r`The combination of $e^{x/L_p}$ and $e^{-x/L_p}$ that vanishes at $x=W$ is $\Delta p=\Delta p(0)\frac{\sinh\frac{W-x}{L_p}}{\sinh\frac W{L_p}}$. Its derivative at $x=0$ gives

$$J=\frac{qD_p\Delta p(0)}{L_p}\coth\frac W{L_p}=85.5\ \text{mA/cm}^2$$

If recombination is neglected, $\Delta p$ becomes a straight line and $J=\frac{qD_p\Delta p(0)}W=82.8$ mA/cm². That approximation is off by only 3%.`]),
    part([r`Kembali ke batang yang panjang. Medan listrik sebesar berapa, dalam V/cm, yang membuat arus **drift** kelebihan hole di permukaan sama besar dengan arus difusinya?`, r`Back to the long bar. What electric field, in V/cm, makes the **drift** current of the excess holes at the surface as large as their diffusion current?`], '', VT / 64.31e-4,
      [r`Arus drift-nya $q\mu_p\Delta p(0)E$ dan arus difusinya $\frac{qD_p\Delta p(0)}{L_p}$. Keduanya sama kalau $E=\frac{D_p}{\mu_pL_p}=\frac{V_t}{L_p}=\frac{0.02585}{6.43\cdot10^{-3}}=4.0$ V/cm.

Medan sekecil ini mudah muncul, sehingga anggapan "tidak ada medan" perlu selalu diperiksa.`, r`The drift current is $q\mu_p\Delta p(0)E$ and the diffusion current $\frac{qD_p\Delta p(0)}{L_p}$. They are equal when $E=\frac{D_p}{\mu_pL_p}=\frac{V_t}{L_p}=\frac{0.02585}{6.43\cdot10^{-3}}=4.0$ V/cm.

A field this small arises easily, so the assumption "there is no field" always has to be checked.`])),
  exam('dv-x-lima', 'dv-lima', 40, ['Potensial tanpa baterai', 'Potential without a battery'],
    [r`Sepotong silikon punya tiga daerah yang saling bersambungan. Yang pertama tipe p dengan $2\cdot10^{18}$ akseptor per cm³. Yang kedua tipe n dengan $3\cdot10^{16}$ donor per cm³. Yang ketiga tipe n juga, dengan $3\cdot10^{19}$ donor per cm³.

Tidak ada sumber tegangan dan tidak ada arus: semuanya setimbang di 300 K. Meskipun begitu, di antara daerah-daerah itu ada beda potensial. Dalam kesetimbangan potensial dan konsentrasi elektron dihubungkan oleh $n_1/n_2=e^{(\phi_1-\phi_2)/V_t}$, karena arus drift dan arus difusi harus saling menghapus di setiap titik.

Untuk daerah yang didoping sebanyak $3\cdot10^{19}$ kita tetap memakai hubungan Boltzmann ini, walaupun di doping setinggi itu hubungannya hanya pendekatan.`,
    r`A piece of silicon has three regions joined to each other. The first is p-type with $2\cdot10^{18}$ acceptors per cm³. The second is n-type with $3\cdot10^{16}$ donors per cm³. The third is n-type as well, with $3\cdot10^{19}$ donors per cm³.

There is no voltage source and no current: everything is in equilibrium at 300 K. Even so, there are potential differences between the regions. In equilibrium the potential and the electron concentration are linked by $n_1/n_2=e^{(\phi_1-\phi_2)/V_t}$, because the drift and diffusion currents must cancel at every point.

For the region doped with $3\cdot10^{19}$ we still use this Boltzmann relation, although at such high doping it is only an approximation.`], {}, HINT,
    part([r`Berapa beda potensial antara kedua daerah tipe n?`, r`What is the potential difference between the two n-type regions?`], 'V', VT * log(1000), [r`Konsentrasi elektronnya berbeda $\frac{3\cdot10^{19}}{3\cdot10^{16}}=1000$ kali, sehingga $\Delta\phi=V_t\ln1000=179$ mV. Daerah yang dopingnya lebih tinggi punya potensial yang lebih tinggi.`, r`Their electron concentrations differ by a factor $\frac{3\cdot10^{19}}{3\cdot10^{16}}=1000$, so $\Delta\phi=V_t\ln1000=179$ mV. The more heavily doped region has the higher potential.`]),
    part([r`Berapa beda potensial antara daerah n dengan $3\cdot10^{16}$ donor dan daerah p?`, r`What is the potential difference between the n region with $3\cdot10^{16}$ donors and the p region?`], 'V', 0.8796,
      [r`Daerah n berada $V_t\ln\frac{N_d}{n_i}$ di atas silikon murni, dan daerah p $V_t\ln\frac{N_a}{n_i}$ di bawahnya. Jumlahnya $V_t\left(\ln(3\cdot10^6)+\ln(2\cdot10^8)\right)=0.880$ V.`, r`The n region lies $V_t\ln\frac{N_d}{n_i}$ above pure silicon, and the p region $V_t\ln\frac{N_a}{n_i}$ below it. The sum is $V_t\left(\ln(3\cdot10^6)+\ln(2\cdot10^8)\right)=0.880$ V.`]),
    part([r`Doping di antara kedua daerah n berubah secara eksponensial sepanjang 0.2 µm. Berapa medan listrik di sana, dalam kV/cm?`, r`The doping between the two n regions changes exponentially over 0.2 µm. What is the electric field there, in kV/cm?`], '', 8.93,
      [r`Kalau $n$ berubah secara eksponensial, $\ln n$ berubah secara lurus, dan potensialnya juga. Medannya merata: $\frac{0.179\ \text V}{2\cdot10^{-5}\ \text{cm}}=8.93$ kV/cm.`, r`If $n$ changes exponentially, $\ln n$ changes linearly, and so does the potential. The field is uniform: $\frac{0.179\ \text V}{2\cdot10^{-5}\ \text{cm}}=8.93$ kV/cm.`]),
    part([r`Misalkan sekarang peralihan di antara kedua daerah n itu sebuah loncatan yang tajam. Berapa persen dari beda potensialnya jatuh di sisi yang dopingnya ringan?`, r`Now suppose that the transition between the two n regions is an abrupt step. What percentage of the potential difference falls on the lightly doped side?`], '%', ((1000 * log(1000)) / 999 - 1) / log(1000) * 100,
      [r`Kita ukur potensial $u$ dalam satuan $V_t$. Di setiap sisi persamaan Poisson $u''\propto e^{u-u_i}-1$ dikalikan $u'$ lalu diintegralkan dari jauh di dalam daerah itu. Hasilnya $\frac12u'^2\propto N_i\left(e^{u-u_i}-1-(u-u_i)\right)$.

Medannya bersambung di loncatan itu. Kita tulis $r=1000$ untuk perbandingan doping, dan $a$ untuk bagian di sisi ringan, sehingga di sisi berat jatuhnya $\ln r-a$:

$$e^a-1-a=r\left(e^{a-\ln r}-1-a+\ln r\right)$$

Suku $e^a$ saling menghapus, dan sisanya memberi $a=\frac{r\ln r}{r-1}-1=5.91$. Dari $\ln r=6.91$ itu 86%.`, r`We measure the potential $u$ in units of $V_t$. On either side Poisson's equation $u''\propto e^{u-u_i}-1$ is multiplied by $u'$ and integrated from deep inside that region. The result is $\frac12u'^2\propto N_i\left(e^{u-u_i}-1-(u-u_i)\right)$.

The field is continuous at the step. We write $r=1000$ for the doping ratio and $a$ for the part on the light side, so that $\ln r-a$ falls on the heavy side:

$$e^a-1-a=r\left(e^{a-\ln r}-1-a+\ln r\right)$$

The terms with $e^a$ cancel, and the rest gives $a=\frac{r\ln r}{r-1}-1=5.91$. Out of $\ln r=6.91$ this is 86%.`]),
    part([r`Panjang Debye adalah jarak tempat gangguan kecil pada potensial meluruh menjadi $\frac1e$. Berapa panjang Debye di daerah dengan $3\cdot10^{16}$ donor, dalam nm?`, r`The Debye length is the distance over which a small disturbance of the potential decays to $\frac1e$. What is the Debye length in the region with $3\cdot10^{16}$ donors, in nm?`], '', 23.6, [r`$L_D=\sqrt{\frac{\epsilon_sV_t}{qN}}=\sqrt{\frac{1.036\cdot10^{-12}\cdot0.02585}{1.602\cdot10^{-19}\cdot3\cdot10^{16}}}=2.36\cdot10^{-6}$ cm $=23.6$ nm.`, r`$L_D=\sqrt{\frac{\epsilon_sV_t}{qN}}=\sqrt{\frac{1.036\cdot10^{-12}\cdot0.02585}{1.602\cdot10^{-19}\cdot3\cdot10^{16}}}=2.36\cdot10^{-6}$ cm $=23.6$ nm.`]),
    part([r`Ke dalam silikon lain, dengan hambatan jenis $\rho=5$ Ω cm, tiba-tiba dimasukkan kelebihan muatan pembawa mayoritas. Setelah berapa lama tersisa $\frac1e$ dari muatan itu?`, r`Into another piece of silicon, with a resistivity of $\rho=5$ Ω cm, an excess charge of majority carriers is suddenly introduced. After how long is $\frac1e$ of that charge left?`], 's', 5.18e-12,
      [r`Muatan $\varrho$ menimbulkan medan, dan medan itu mendorong arus $\frac E\rho$ yang membawanya pergi: $\frac{d\varrho}{dt}=-\frac{\varrho}{\epsilon_s\rho}$. Tetapan waktunya $\epsilon_s\rho=1.036\cdot10^{-12}\cdot5=5.18$ ps. Karena waktu ini begitu singkat, bagian dalam silikon hampir selalu boleh dianggap netral.`, r`A charge $\varrho$ creates a field, and that field drives a current $\frac E\rho$ that carries it away: $\frac{d\varrho}{dt}=-\frac{\varrho}{\epsilon_s\rho}$. The time constant is $\epsilon_s\rho=1.036\cdot10^{-12}\cdot5=5.18$ ps. Because this is so short, the interior of silicon may nearly always be taken as neutral.`])),
  exam('dv-x-sambungan', 'dv-sambungan', 40, ['Sambungan yang diukur dan dirusak', 'A junction measured, then broken'],
    [r`Sebuah sambungan p-n punya doping yang merata di kedua sisinya dan beralih secara tajam: $N_a=4\cdot10^{17}$ akseptor per cm³ di sisi p, dan $N_d=2\cdot10^{16}$ donor per cm³ di sisi n. Suhunya 300 K.

Di sekitar batasnya pembawa muatan habis, sehingga di sana hanya tersisa muatan ion doping. Daerah ini disebut daerah deplesi. Kita memakai pendekatan deplesi: di dalam daerah itu tidak ada pembawa sama sekali, dan di luarnya silikonnya netral. Kedua sisinya menyimpan muatan yang sama besar dengan tanda berlawanan.

Tegangan mundur $V_R$ ditambahkan ke potensial bawaan $\phi_B$, sehingga beda potensial totalnya $\phi_B+V_R$.`,
    r`A p-n junction has uniform doping on both sides and an abrupt transition: $N_a=4\cdot10^{17}$ acceptors per cm³ on the p side, and $N_d=2\cdot10^{16}$ donors per cm³ on the n side. The temperature is 300 K.

Around the boundary the carriers are depleted, so that only the charge of the doping ions remains there. This is called the depletion region. We use the depletion approximation: inside the region there are no carriers at all, and outside it the silicon is neutral. The two sides hold charges of equal size and opposite sign.

A reverse voltage $V_R$ adds to the built-in potential $\phi_B$, so that the total potential difference is $\phi_B+V_R$.`], {}, HINT,
    part([r`Berapa potensial bawaan $\phi_B$?`, r`What is the built-in potential $\phi_B$?`], 'V', 0.8275, [r`$\phi_B=V_t\ln\frac{N_aN_d}{n_i^2}=25.85\ \text{mV}\cdot\ln\frac{8\cdot10^{33}}{10^{20}}=0.828$ V.`, r`$\phi_B=V_t\ln\frac{N_aN_d}{n_i^2}=25.85\ \text{mV}\cdot\ln\frac{8\cdot10^{33}}{10^{20}}=0.828$ V.`]),
    part([r`Berapa lebar daerah deplesi tanpa tegangan dari luar, dalam µm?`, r`What is the width of the depletion region without an external voltage, in µm?`], '', 0.2370,
      [r`Medannya berbentuk segitiga dengan puncak $E_m=\frac{qN_dx_n}{\epsilon_s}=\frac{qN_ax_p}{\epsilon_s}$, dan luas segitiganya $\frac12E_mW=\phi_B$. Dengan $W=x_n+x_p$ hasilnya

$$W=\sqrt{\frac{2\epsilon_s\phi_B}q\left(\frac1{N_a}+\frac1{N_d}\right)}=2.37\cdot10^{-5}\ \text{cm}=0.237\ \mu\text m$$`, r`The field has the shape of a triangle with its peak $E_m=\frac{qN_dx_n}{\epsilon_s}=\frac{qN_ax_p}{\epsilon_s}$, and the area of the triangle is $\frac12E_mW=\phi_B$. With $W=x_n+x_p$ the result is

$$W=\sqrt{\frac{2\epsilon_s\phi_B}q\left(\frac1{N_a}+\frac1{N_d}\right)}=2.37\cdot10^{-5}\ \text{cm}=0.237\ \mu\text m$$`]),
    part([r`Berapa bagian dari lebar itu yang ada di sisi p, dalam nm?`, r`How much of that width lies on the p side, in nm?`], '', 11.29, [r`Muatan yang sama besar berarti $N_ax_p=N_dx_n$. Jadi $x_p=W\frac{N_d}{N_a+N_d}=\frac{237}{21}=11.3$ nm. Hampir seluruh daerah deplesi ada di sisi yang dopingnya ringan.`, r`Equal charges mean $N_ax_p=N_dx_n$. So $x_p=W\frac{N_d}{N_a+N_d}=\frac{237}{21}=11.3$ nm. Nearly all of the depletion region lies on the lightly doped side.`]),
    part([r`Berapa kapasitansi sambungan per luas pada tegangan mundur 3 V, dalam nF/cm²?`, r`What is the junction capacitance per area at a reverse voltage of 3 V, in nF/cm²?`], '', 20.32,
      [r`Daerah deplesi bekerja seperti kapasitor pelat dengan jarak $W$, sehingga $C=\frac{\epsilon_s}W$. Tanpa tegangan nilainya $\frac{1.036\cdot10^{-12}}{2.37\cdot10^{-5}}=43.7$ nF/cm². Karena $W\propto\sqrt{\phi_B+V_R}$, pada 3 V nilainya $\frac{43.7}{\sqrt{1+3/0.8275}}=20.3$ nF/cm².`, r`The depletion region acts like a plate capacitor with a spacing $W$, so $C=\frac{\epsilon_s}W$. Without a voltage this is $\frac{1.036\cdot10^{-12}}{2.37\cdot10^{-5}}=43.7$ nF/cm². Since $W\propto\sqrt{\phi_B+V_R}$, at 3 V it is $\frac{43.7}{\sqrt{1+3/0.8275}}=20.3$ nF/cm².`]),
    part([r`Sambungan ini jebol kalau puncak medannya mencapai 400 kV/cm. Pada tegangan mundur berapa itu terjadi?`, r`This junction breaks down when its peak field reaches 400 kV/cm. At what reverse voltage does that happen?`], 'V', 26.33,
      [r`Dari $\phi_B+V_R=\frac12E_mW$ dan $W=\frac{\epsilon_sE_m}q\left(\frac1{N_a}+\frac1{N_d}\right)$ didapat

$$\phi_B+V_R=\frac{\epsilon_sE_m^2}{2q}\left(\frac1{N_a}+\frac1{N_d}\right)=27.2\ \text V$$

Dikurangi $\phi_B$ hasilnya $V_R=26.3$ V.`, r`From $\phi_B+V_R=\frac12E_mW$ and $W=\frac{\epsilon_sE_m}q\left(\frac1{N_a}+\frac1{N_d}\right)$ we get

$$\phi_B+V_R=\frac{\epsilon_sE_m^2}{2q}\left(\frac1{N_a}+\frac1{N_d}\right)=27.2\ \text V$$

Subtracting $\phi_B$ leaves $V_R=26.3$ V.`])),
  exam('dv-x-dioda', 'dv-dioda', 45, ['Dari doping ke arus', 'From doping to current'],
    [r`Sebuah dioda p-n punya $N_a=2\cdot10^{17}$ akseptor per cm³ di sisi p dan $N_d=5\cdot10^{16}$ donor per cm³ di sisi n. Daerah netral di sisi p panjangnya $W_p=1$ µm, dan di sisi n $W_n=0.8$ µm. Di ujung keduanya ada kontak logam, tempat kelebihan pembawa minoritas selalu nol. Luas diodanya $A=400$ µm², dan suhunya 300 K.

Koefisien difusi elektron di sisi p adalah $D_n=15$ cm²/s, dan koefisien difusi hole di sisi n $D_p=8$ cm²/s. Kedua daerah netral itu jauh lebih pendek daripada panjang difusinya (dioda pendek), sehingga rekombinasi di dalamnya boleh diabaikan.

Tegangan maju $V$ menaikkan konsentrasi minoritas di tepi daerah deplesi sebesar $e^{V/V_t}$ kali: $n_p=\frac{n_i^2}{N_a}e^{V/V_t}$ dan $p_n=\frac{n_i^2}{N_d}e^{V/V_t}$.`,
    r`A p-n diode has $N_a=2\cdot10^{17}$ acceptors per cm³ on the p side and $N_d=5\cdot10^{16}$ donors per cm³ on the n side. The neutral region on the p side is $W_p=1$ µm long, and on the n side $W_n=0.8$ µm. Both end in a metal contact, where the excess of minority carriers is always zero. The area of the diode is $A=400$ µm², and the temperature is 300 K.

The diffusion coefficient of electrons on the p side is $D_n=15$ cm²/s, and that of holes on the n side $D_p=8$ cm²/s. Both neutral regions are much shorter than the diffusion lengths (a short diode), so recombination inside them may be neglected.

A forward voltage $V$ raises the minority concentration at the edges of the depletion region by a factor $e^{V/V_t}$: $n_p=\frac{n_i^2}{N_a}e^{V/V_t}$ and $p_n=\frac{n_i^2}{N_d}e^{V/V_t}$.`], {}, HINT,
    part([r`Berapa arus jenuh $I_s$ dioda ini?`, r`What is the saturation current $I_s$ of this diode?`], 'A', 1.762e-16,
      [r`Tanpa rekombinasi konsentrasi minoritas turun secara lurus sampai nol di kontak. Arus difusinya sebanding dengan kemiringannya, sehingga

$$I_s=qn_i^2A\left(\frac{D_n}{N_aW_p}+\frac{D_p}{N_dW_n}\right)$$

Dalam cm: $\frac{15}{2\cdot10^{13}}=0.75\cdot10^{-12}$ dan $\frac8{4\cdot10^{12}}=2\cdot10^{-12}$. Jadi $I_s=16.02\cdot4\cdot10^{-6}\cdot2.75\cdot10^{-12}=1.76\cdot10^{-16}$ A.`, r`Without recombination the minority concentration falls in a straight line to zero at the contact. The diffusion current is proportional to the slope, so

$$I_s=qn_i^2A\left(\frac{D_n}{N_aW_p}+\frac{D_p}{N_dW_n}\right)$$

In cm: $\frac{15}{2\cdot10^{13}}=0.75\cdot10^{-12}$ and $\frac8{4\cdot10^{12}}=2\cdot10^{-12}$. So $I_s=16.02\cdot4\cdot10^{-6}\cdot2.75\cdot10^{-12}=1.76\cdot10^{-16}$ A.`]),
    part([r`Berapa persen dari arus itu dibawa oleh hole?`, r`What percentage of this current is carried by holes?`], '%', 72.73, [r`Suku hole adalah yang kedua: $\frac2{0.75+2}=72.7\%$. Arus terutama dibawa oleh pembawa dari sisi yang dopingnya lebih tinggi, yaitu sisi p.`, r`The hole term is the second one: $\frac2{0.75+2}=72.7\%$. The current is carried mainly by carriers from the more heavily doped side, the p side.`]),
    part([r`Berapa arus dioda ini pada tegangan maju 0.65 V?`, r`What is the current of this diode at a forward voltage of 0.65 V?`], 'A', 1.467e-5, [r`$I=I_se^{V/V_t}=1.762\cdot10^{-16}\cdot e^{0.65/0.02585}=1.762\cdot10^{-16}\cdot e^{25.15}=14.7$ µA.`, r`$I=I_se^{V/V_t}=1.762\cdot10^{-16}\cdot e^{0.65/0.02585}=1.762\cdot10^{-16}\cdot e^{25.15}=14.7$ µA.`]),
    part([r`Berapa waktu transit hole di sisi n, yaitu muatan hole yang tersimpan dibagi arus hole?`, r`What is the transit time of the holes on the n side, that is, the stored hole charge divided by the hole current?`], 's', 4e-10,
      [r`Muatannya luas segitiga $\frac12qAp_nW_n$, dan arusnya $\frac{qAD_pp_n}{W_n}$. Perbandingannya $\frac{W_n^2}{2D_p}=\frac{(0.8\cdot10^{-4})^2}{16}=0.4$ ns.`, r`The charge is the area of the triangle, $\frac12qAp_nW_n$, and the current is $\frac{qAD_pp_n}{W_n}$. Their ratio is $\frac{W_n^2}{2D_p}=\frac{(0.8\cdot10^{-4})^2}{16}=0.4$ ns.`]),
    part([r`Rumus-rumus ini hanya berlaku kalau pembawa minoritas jauh lebih sedikit daripada mayoritas (injeksi rendah). Pada tegangan berapa $p_n$ di tepi daerah deplesi mencapai 10% dari $N_d$?`, r`These formulas hold only while the minority carriers are far fewer than the majority carriers (low injection). At what voltage does $p_n$ at the edge of the depletion region reach 10% of $N_d$?`], 'V', VT * log(5e15 / 2000), [r`Tanpa tegangan $p_n=\frac{10^{20}}{5\cdot10^{16}}=2000$ cm⁻³. Nilainya harus naik ke $5\cdot10^{15}$, sehingga $V=V_t\ln\frac{5\cdot10^{15}}{2000}=0.738$ V.`, r`Without a voltage $p_n=\frac{10^{20}}{5\cdot10^{16}}=2000$ cm⁻³. It has to rise to $5\cdot10^{15}$, so $V=V_t\ln\frac{5\cdot10^{15}}{2000}=0.738$ V.`]),
    part([r`Dua dioda seperti ini dialiri arus $I$ dan $20I$ pada suhu yang sama. Berapa beda tegangan keduanya?`, r`Two such diodes carry the currents $I$ and $20I$ at the same temperature. What is the difference between their voltages?`], 'V', VT * log(20), [r`$V_2-V_1=V_t\ln\frac{20I}{I_s}-V_t\ln\frac I{I_s}=V_t\ln20=77.4$ mV. Nilai $I_s$ hilang dari hasilnya. Karena $V_t$ sebanding dengan suhu mutlak, beda tegangan ini bisa dipakai sebagai termometer yang tidak bergantung pada doping.`, r`$V_2-V_1=V_t\ln\frac{20I}{I_s}-V_t\ln\frac I{I_s}=V_t\ln20=77.4$ mV. The value of $I_s$ drops out. Because $V_t$ is proportional to the absolute temperature, this voltage difference can serve as a thermometer that does not depend on the doping.`])),
];

export const DEVICE_EXAMS = [
  exam('dv-x-bjt', 'dv-bjt', 40, ['Merancang basis', 'Designing a base'],
    [r`Sebuah transistor bipolar npn punya emitor dengan $N_E=10^{19}$ donor per cm³ dan basis dengan $N_B=2\cdot10^{17}$ akseptor per cm³. Lebar daerah netral emitornya $W_E=0.2$ µm dan basisnya $W_B=0.15$ µm. Luas sambungan emitornya $A=4$ µm², dan suhunya 300 K.

Koefisien difusi elektron di basis $D_n=18$ cm²/s, dan koefisien difusi hole di emitor $D_p=3$ cm²/s. Kapasitansi sambungan basis-kolektor per luas adalah $C_{jC}=30$ nF/cm².

Transistor ini bekerja di daerah aktif. Penguatan arusnya $\beta=\frac{I_C}{I_B}$. Tegangan Early $V_A$ menyatakan seberapa sedikit arus kolektor berubah dengan tegangan kolektor: hambatan keluarannya $r_o=\frac{V_A}{I_C}$. Penyempitan pita di emitor yang didoping tinggi diabaikan.`,
    r`An npn bipolar transistor has an emitter with $N_E=10^{19}$ donors per cm³ and a base with $N_B=2\cdot10^{17}$ acceptors per cm³. The neutral region of its emitter is $W_E=0.2$ µm wide and that of its base $W_B=0.15$ µm. The area of its emitter junction is $A=4$ µm², and the temperature is 300 K.

The diffusion coefficient of electrons in the base is $D_n=18$ cm²/s, and that of holes in the emitter $D_p=3$ cm²/s. The capacitance per area of the base-collector junction is $C_{jC}=30$ nF/cm².

The transistor works in the active region. Its current gain is $\beta=\frac{I_C}{I_B}$. The Early voltage $V_A$ expresses how little the collector current changes with the collector voltage: the output resistance is $r_o=\frac{V_A}{I_C}$. Bandgap narrowing in the heavily doped emitter is neglected.`], {}, HINT,
    part([r`Berapa $\beta$ kalau tidak ada rekombinasi di basis?`, r`What is $\beta$ if there is no recombination in the base?`], '', 400,
      [r`Arus kolektor adalah elektron yang menyeberangi basis, $I_C=\frac{qAD_nn_i^2}{N_BW_B}e^{V_{BE}/V_t}$. Arus basis adalah hole yang masuk ke emitor, $I_B=\frac{qAD_pn_i^2}{N_EW_E}e^{V_{BE}/V_t}$. Perbandingannya

$$\beta=\frac{D_n}{D_p}\cdot\frac{N_E}{N_B}\cdot\frac{W_E}{W_B}=6\cdot50\cdot1.333=400$$`, r`The collector current consists of electrons crossing the base, $I_C=\frac{qAD_nn_i^2}{N_BW_B}e^{V_{BE}/V_t}$. The base current consists of holes entering the emitter, $I_B=\frac{qAD_pn_i^2}{N_EW_E}e^{V_{BE}/V_t}$. Their ratio is

$$\beta=\frac{D_n}{D_p}\cdot\frac{N_E}{N_B}\cdot\frac{W_E}{W_B}=6\cdot50\cdot1.333=400$$`]),
    part([r`Berapa $V_{BE}$ yang diperlukan untuk $I_C=50$ µA?`, r`What $V_{BE}$ is needed for $I_C=50$ µA?`], 'V', 0.7806, [r`Arus jenuhnya $I_S=\frac{qAD_nn_i^2}{N_BW_B}=\frac{1.602\cdot10^{-19}\cdot4\cdot10^{-8}\cdot18\cdot10^{20}}{2\cdot10^{17}\cdot1.5\cdot10^{-5}}=3.84\cdot10^{-18}$ A. Maka $V_{BE}=V_t\ln\frac{50\cdot10^{-6}}{3.84\cdot10^{-18}}=0.781$ V.`, r`The saturation current is $I_S=\frac{qAD_nn_i^2}{N_BW_B}=\frac{1.602\cdot10^{-19}\cdot4\cdot10^{-8}\cdot18\cdot10^{20}}{2\cdot10^{17}\cdot1.5\cdot10^{-5}}=3.84\cdot10^{-18}$ A. Then $V_{BE}=V_t\ln\frac{50\cdot10^{-6}}{3.84\cdot10^{-18}}=0.781$ V.`]),
    part([r`Berapa waktu transit basis, yaitu waktu rata-rata yang diperlukan elektron untuk menyeberangi basis?`, r`What is the base transit time, the average time an electron takes to cross the base?`], 's', 6.25e-12, [r`Muatan elektron di basis dibagi arusnya: $\tau_F=\frac{W_B^2}{2D_n}=\frac{(1.5\cdot10^{-5})^2}{36}=6.25$ ps.`, r`The electron charge in the base divided by the current: $\tau_F=\frac{W_B^2}{2D_n}=\frac{(1.5\cdot10^{-5})^2}{36}=6.25$ ps.`]),
    part([r`Basisnya ternyata cacat, sehingga umur elektron di sana hanya $\tau_n=1$ ns. Berapa $\beta$ sekarang?`, r`The base turns out to be defective, so that electrons live there for only $\tau_n=1$ ns. What is $\beta$ now?`], '', 114.3,
      [r`Selama menyeberang, sebagian elektron sebesar $\frac{\tau_F}{\tau_n}=\frac{6.25}{1000}$ bergabung dengan hole, dan hole itu harus dipasok arus basis. Kedua sumber arus basis dijumlahkan: $\frac1\beta=\frac1{400}+\frac{6.25}{1000}=0.00875$, sehingga $\beta=114$.`, r`During the crossing a fraction $\frac{\tau_F}{\tau_n}=\frac{6.25}{1000}$ of the electrons recombines with holes, which the base current has to supply. The two sources of base current add: $\frac1\beta=\frac1{400}+\frac{6.25}{1000}=0.00875$, so $\beta=114$.`]),
    part([r`Berapa tegangan Early transistor ini?`, r`What is the Early voltage of this transistor?`], 'V', 16.02,
      [r`Kenaikan $V_{CB}$ sebesar $dV$ menghapus muatan basis sebesar $C_{jC}\,dV$ per luas, dari muatan total $qN_BW_B$. Arusnya berbanding terbalik dengan muatan itu, sehingga $V_A=\frac{qN_BW_B}{C_{jC}}=\frac{4.806\cdot10^{-7}}{30\cdot10^{-9}}=16.0$ V.`, r`A rise $dV$ of $V_{CB}$ removes a base charge $C_{jC}\,dV$ per area, out of a total charge $qN_BW_B$. The current is inversely proportional to that charge, so $V_A=\frac{qN_BW_B}{C_{jC}}=\frac{4.806\cdot10^{-7}}{30\cdot10^{-9}}=16.0$ V.`]),
    part([r`Berapa penguatan intrinsiknya, $g_mr_o$?`, r`What is its intrinsic gain, $g_mr_o$?`], '', 16.02 / VT, [r`$g_m=\frac{I_C}{V_t}$ dan $r_o=\frac{V_A}{I_C}$, sehingga $g_mr_o=\frac{V_A}{V_t}=\frac{16.02}{0.02585}=620$. Arusnya hilang dari hasilnya.`, r`$g_m=\frac{I_C}{V_t}$ and $r_o=\frac{V_A}{I_C}$, so $g_mr_o=\frac{V_A}{V_t}=\frac{16.02}{0.02585}=620$. The current drops out of the result.`])),
  exam('dv-x-surya', 'dv-surya', 40, ['Dari sel ke panel', 'From cell to panel'],
    [r`Sel surya adalah sebuah sambungan p-n yang disinari. Cahaya membangkitkan pasangan elektron dan hole, dan sambungannya memisahkan keduanya. Per luas arus yang keluar dari sel adalah

$$J=J_L-J_0\left(e^{V/V_t}-1\right)$$

dengan $J_L=40$ mA/cm² arus dari cahaya dan $J_0=5\cdot10^{-13}$ A/cm² arus jenuh diodanya. Sinar yang datang membawa 100 mW/cm², dan suhu selnya 300 K. Hambatan seri dan kebocorannya diabaikan.

$V_{oc}$ adalah tegangan saat tidak ada arus yang diambil, dan $J_{sc}=J_L$ arus saat selnya dihubung singkat. Faktor isi adalah daya terbesar yang bisa diambil dibagi $V_{oc}J_{sc}$.`,
    r`A solar cell is an illuminated p-n junction. Light generates pairs of electrons and holes, and the junction separates them. The current per area leaving the cell is

$$J=J_L-J_0\left(e^{V/V_t}-1\right)$$

with $J_L=40$ mA/cm² the current from the light and $J_0=5\cdot10^{-13}$ A/cm² the saturation current of the diode. The incoming light carries 100 mW/cm², and the cell is at 300 K. Series resistance and leakage are neglected.

$V_{oc}$ is the voltage when no current is drawn, and $J_{sc}=J_L$ the current when the cell is short-circuited. The fill factor is the largest power that can be drawn divided by $V_{oc}J_{sc}$.`], {}, HINT,
    part([r`Berapa tegangan hubung terbuka $V_{oc}$?`, r`What is the open-circuit voltage $V_{oc}$?`], 'V', 0.6490, [r`Dengan $J=0$: $V_{oc}=V_t\ln\left(\frac{J_L}{J_0}+1\right)=V_t\ln(8\cdot10^{10})=0.649$ V.`, r`With $J=0$: $V_{oc}=V_t\ln\left(\frac{J_L}{J_0}+1\right)=V_t\ln(8\cdot10^{10})=0.649$ V.`]),
    part([r`Pada tegangan berapa daya yang diambil paling besar?`, r`At what voltage is the power drawn the largest?`], 'V', 0.56795,
      [r`Daya $VJ$ paling besar kalau turunannya nol: $J_L+J_0=J_0e^v(1+v)$ dengan $v=\frac V{V_t}$. Logaritmanya memberi $v+\ln(1+v)=\ln\left(\frac{J_L}{J_0}+1\right)=25.1$.

Mulai dari $v=22$ dan hitung berulang $v=25.1-\ln(1+v)$. Hasilnya cepat menetap di $v=21.97$, sehingga $V_m=0.568$ V.`, r`The power $VJ$ is largest where its derivative is zero: $J_L+J_0=J_0e^v(1+v)$ with $v=\frac V{V_t}$. Taking logarithms gives $v+\ln(1+v)=\ln\left(\frac{J_L}{J_0}+1\right)=25.1$.

Start from $v=22$ and repeat $v=25.1-\ln(1+v)$. The result soon settles at $v=21.97$, so $V_m=0.568$ V.`], 0.005),
    part([r`Berapa efisiensi sel itu?`, r`What is the efficiency of the cell?`], '%', 21.73, [r`Di titik itu $J_m=J_L\frac v{1+v}=40\cdot\frac{21.97}{22.97}=38.26$ mA/cm². Dayanya $0.568\cdot38.26=21.7$ mW/cm² dari 100 mW/cm², yaitu 21.7%.`, r`At that point $J_m=J_L\frac v{1+v}=40\cdot\frac{21.97}{22.97}=38.26$ mA/cm². The power is $0.568\cdot38.26=21.7$ mW/cm² out of 100 mW/cm², which is 21.7%.`]),
    part([r`Berapa faktor isinya, dalam persen?`, r`What is its fill factor, in percent?`], '%', 83.7, [r`$FF=\frac{V_mJ_m}{V_{oc}J_{sc}}=\frac{21.73}{0.649\cdot40}=83.7\%$.`, r`$FF=\frac{V_mJ_m}{V_{oc}J_{sc}}=\frac{21.73}{0.649\cdot40}=83.7\%$.`]),
    part([r`Sel-sel yang sama dihubungkan seri menjadi panel. Paling sedikit berapa sel yang diperlukan supaya tegangan di titik daya terbesarnya di atas 36 V?`, r`Equal cells are connected in series to form a panel. At least how many cells are needed so that the voltage at the point of largest power exceeds 36 V?`], '', 64, [r`Tegangan sel yang seri dijumlahkan: $\frac{36}{0.568}=63.4$, sehingga diperlukan 64 sel.`, r`The voltages of cells in series add: $\frac{36}{0.568}=63.4$, so 64 cells are needed.`], 0),
    part([r`Dalam sel yang ideal semua rekombinasi memancarkan foton. Di sel ini hanya sebagian sebesar $10^{-4}$ yang memancar, dan sisanya menjadi panas. Berapa volt $V_{oc}$ yang hilang dibandingkan dengan sel ideal itu?`, r`In an ideal cell all recombination emits a photon. In this cell only a fraction of $10^{-4}$ does so, and the rest turns into heat. How many volts of $V_{oc}$ are lost compared with that ideal cell?`], 'V', 0.2381, [r`Rekombinasi yang memancar punya batas yang tetap, sehingga $J_0$ sel ini $10^4$ kali lebih besar daripada sel ideal. $V_{oc}$ bergantung pada logaritma $J_0$, sehingga yang hilang $V_t\ln10^4=0.238$ V.`, r`The radiative recombination is fixed, so $J_0$ of this cell is $10^4$ times that of the ideal cell. $V_{oc}$ depends on the logarithm of $J_0$, so the loss is $V_t\ln10^4=0.238$ V.`])),
  exam('dv-x-moscap', 'dv-moscap', 45, ['Tegangan ambang dari nol', 'A threshold voltage from scratch'],
    [r`Sebuah kapasitor MOS terdiri dari tiga lapisan: gerbang dari silikon $n^+$, oksida setebal $t_{ox}=5$ nm, dan badan silikon tipe p dengan $N_a=3\cdot10^{17}$ akseptor per cm³. Suhunya 300 K. Tidak ada muatan yang terjebak di oksidanya.

Potensial silikon diukur terhadap silikon murni. Gerbang $n^+$ berada di $+0.55$ V, dan badan tipe p di $-\phi_F$ dengan $\phi_F=V_t\ln\frac{N_a}{n_i}$. Tegangan pita datar $V_{FB}=-(0.55+\phi_F)$ adalah tegangan gerbang yang menghapus beda potensial bawaan ini.

Tegangan ambang $V_T$ adalah tegangan gerbang saat permukaan silikonnya menjadi tipe n sebanyak badannya tipe p, yaitu saat potensial permukaannya berubah sebesar $2\phi_F$. Di atas ambang setiap tambahan muatan gerbang diimbangi elektron di permukaan, dan daerah deplesinya tidak melebar lagi.`,
    r`A MOS capacitor consists of three layers: a gate of $n^+$ silicon, an oxide of thickness $t_{ox}=5$ nm, and a p-type silicon body with $N_a=3\cdot10^{17}$ acceptors per cm³. The temperature is 300 K. No charge is trapped in the oxide.

The potential of silicon is measured relative to pure silicon. The $n^+$ gate is at $+0.55$ V, and the p-type body at $-\phi_F$ with $\phi_F=V_t\ln\frac{N_a}{n_i}$. The flat-band voltage $V_{FB}=-(0.55+\phi_F)$ is the gate voltage that cancels this built-in difference.

The threshold voltage $V_T$ is the gate voltage at which the silicon surface becomes as strongly n-type as the body is p-type, that is, at which the surface potential has changed by $2\phi_F$. Above threshold every additional gate charge is balanced by electrons at the surface, and the depletion region no longer widens.`], {}, HINT,
    part([r`Berapa kapasitansi oksida per luas $C_{ox}$, dalam nF/cm²?`, r`What is the oxide capacitance per area $C_{ox}$, in nF/cm²?`], '', 690.6, [r`$C_{ox}=\frac{\epsilon_{ox}}{t_{ox}}=\frac{3.453\cdot10^{-13}}{5\cdot10^{-7}}=691$ nF/cm².`, r`$C_{ox}=\frac{\epsilon_{ox}}{t_{ox}}=\frac{3.453\cdot10^{-13}}{5\cdot10^{-7}}=691$ nF/cm².`]),
    part([r`Berapa lebar terbesar daerah deplesinya, dalam nm?`, r`What is the largest width of its depletion region, in nm?`], '', depth * 1e7, [r`$\phi_F=25.85\ \text{mV}\cdot\ln(3\cdot10^7)=0.445$ V. Daerah deplesi terlebar saat potensial permukaannya $2\phi_F$: $W_m=\sqrt{\frac{2\epsilon_s\cdot2\phi_F}{qN_a}}=61.9$ nm.`, r`$\phi_F=25.85\ \text{mV}\cdot\ln(3\cdot10^7)=0.445$ V. The depletion region is widest when the surface potential is $2\phi_F$: $W_m=\sqrt{\frac{2\epsilon_s\cdot2\phi_F}{qN_a}}=61.9$ nm.`]),
    part([r`Berapa tegangan ambang $V_T$?`, r`What is the threshold voltage $V_T$?`], 'V', threshold,
      [r`Tegangan gerbang terdiri dari tiga bagian: tegangan pita datar, potensial permukaan, dan tegangan di oksida yang menahan muatan deplesi $qN_aW_m$:

$$V_T=V_{FB}+2\phi_F+\frac{qN_aW_m}{C_{ox}}=-0.995+0.890+0.431=0.326\ \text V$$`, r`The gate voltage has three parts: the flat-band voltage, the surface potential, and the oxide voltage that holds the depletion charge $qN_aW_m$:

$$V_T=V_{FB}+2\phi_F+\frac{qN_aW_m}{C_{ox}}=-0.995+0.890+0.431=0.326\ \text V$$`]),
    part([r`Berapa banyak elektron per cm² di permukaan saat $V_G=1$ V, dalam satuan $10^{12}$?`, r`How many electrons per cm² are at the surface when $V_G=1$ V, in units of $10^{12}$?`], '', 2.905, [r`$\frac{C_{ox}(V_G-V_T)}q=\frac{690.6\cdot10^{-9}\cdot0.674}{1.602\cdot10^{-19}}=2.9\cdot10^{12}$ cm⁻².`, r`$\frac{C_{ox}(V_G-V_T)}q=\frac{690.6\cdot10^{-9}\cdot0.674}{1.602\cdot10^{-19}}=2.9\cdot10^{12}$ cm⁻².`]),
    part([r`Kapasitansinya diukur dengan sinyal berfrekuensi tinggi, sehingga elektron di permukaan tidak sempat mengikuti. Berapa kapasitansi terkecilnya, dalam nF/cm²?`, r`The capacitance is measured with a high-frequency signal, too fast for the electrons at the surface to follow. What is the smallest capacitance, in nF/cm²?`], '', 134.6, [r`Hanya tepi daerah deplesi yang bergerak. Jadi oksida dan daerah deplesi terlebar bekerja seri: $\frac{\epsilon_s}{W_m}=167$ nF/cm², dan $\frac{691\cdot167}{691+167}=135$ nF/cm².`, r`Only the edge of the depletion region moves. So the oxide and the widest depletion region act in series: $\frac{\epsilon_s}{W_m}=167$ nF/cm², and $\frac{691\cdot167}{691+167}=135$ nF/cm².`]),
    part([r`Struktur ini dipakai sebagai gerbang sebuah NMOS. Berapa volt $V_T$ naik kalau tegangan source 1 V lebih tinggi daripada badannya, $V_{SB}=1$ V?`, r`This structure is used as the gate of an NMOS transistor. By how many volts does $V_T$ rise if the source is 1 V above the body, $V_{SB}=1$ V?`], 'V', 0.1971,
      [r`Potensial permukaannya sekarang $2\phi_F+V_{SB}$, sehingga muatan deplesinya lebih besar. Dengan $\gamma=\frac{\sqrt{2q\epsilon_sN_a}}{C_{ox}}=0.457\ \sqrt{\text V}$:

$$\Delta V_T=\gamma\left(\sqrt{2\phi_F+V_{SB}}-\sqrt{2\phi_F}\right)=0.457\left(\sqrt{1.890}-\sqrt{0.890}\right)=0.197\ \text V$$`, r`The surface potential is now $2\phi_F+V_{SB}$, so the depletion charge is larger. With $\gamma=\frac{\sqrt{2q\epsilon_sN_a}}{C_{ox}}=0.457\ \sqrt{\text V}$:

$$\Delta V_T=\gamma\left(\sqrt{2\phi_F+V_{SB}}-\sqrt{2\phi_F}\right)=0.457\left(\sqrt{1.890}-\sqrt{0.890}\right)=0.197\ \text V$$`])),
  exam('dv-x-mosfet', 'dv-mosfet', 45, ['Panjang, lalu pendek', 'Long, then short'],
    [r`Sebuah transistor NMOS punya mobilitas elektron $\mu=400$ cm²/Vs di kanalnya, kapasitansi oksida $C_{ox}=690.6$ nF/cm², perbandingan lebar dan panjang kanal $\frac WL=8$, dan tegangan ambang $V_T=0.5$ V. Gerbangnya dijaga di $V_{GS}=1.7$ V, sehingga $V_{ov}=V_{GS}-V_T=1.2$ V.

Mula-mula kanalnya panjang, sehingga hukum kuadrat berlaku. Untuk $V_{DS}<V_{ov}$ (triode):

$$I_D=\mu C_{ox}\frac WL\left(V_{ov}V_{DS}-\frac{V_{DS}^2}2\right)$$

dan untuk $V_{DS}\ge V_{ov}$ (jenuh) arusnya tetap di nilai puncak rumus itu. Modulasi panjang kanal diabaikan ($\lambda=0$).

Di dua bagian terakhir kanalnya hanya $L=0.25$ µm. Medannya sekarang begitu besar sehingga kecepatan elektron tidak lagi sebanding dengannya: $v=\frac{\mu E}{1+\mu E/v_{sat}}$ dengan kecepatan jenuh $v_{sat}=10^7$ cm/s.`,
    r`An NMOS transistor has an electron mobility of $\mu=400$ cm²/Vs in its channel, an oxide capacitance $C_{ox}=690.6$ nF/cm², a ratio of channel width to length $\frac WL=8$, and a threshold voltage $V_T=0.5$ V. Its gate is held at $V_{GS}=1.7$ V, so that $V_{ov}=V_{GS}-V_T=1.2$ V.

At first the channel is long, so the square law holds. For $V_{DS}<V_{ov}$ (triode):

$$I_D=\mu C_{ox}\frac WL\left(V_{ov}V_{DS}-\frac{V_{DS}^2}2\right)$$

and for $V_{DS}\ge V_{ov}$ (saturation) the current stays at the peak value of this formula. Channel-length modulation is neglected ($\lambda=0$).

In the last two parts the channel is only $L=0.25$ µm long. The field is now so large that the electron velocity is no longer proportional to it: $v=\frac{\mu E}{1+\mu E/v_{sat}}$ with the saturation velocity $v_{sat}=10^7$ cm/s.`], {}, HINT,
    part([r`Berapa hambatan kanal $R_{on}$ kalau $V_{DS}$ sangat kecil?`, r`What is the channel resistance $R_{on}$ when $V_{DS}$ is very small?`], 'Ω', 377.1, [r`Suku $\frac{V_{DS}^2}2$ boleh diabaikan, sehingga $R_{on}=\frac1{\mu C_{ox}\frac WLV_{ov}}$. Dengan $\mu C_{ox}=276$ µA/V² hasilnya $\frac1{276\cdot10^{-6}\cdot8\cdot1.2}=377$ Ω.`, r`The term $\frac{V_{DS}^2}2$ may be neglected, so $R_{on}=\frac1{\mu C_{ox}\frac WLV_{ov}}$. With $\mu C_{ox}=276$ µA/V² this is $\frac1{276\cdot10^{-6}\cdot8\cdot1.2}=377$ Ω.`]),
    part([r`Berapa $I_D$ pada $V_{DS}=0.4$ V?`, r`What is $I_D$ at $V_{DS}=0.4$ V?`], 'A', 0.88397e-3, [r`$0.4<1.2$, sehingga transistornya di daerah triode. Dengan $\mu C_{ox}\frac WL=2.21$ mA/V²: $I_D=2.21(1.2\cdot0.4-0.08)=0.884$ mA.`, r`$0.4<1.2$, so the transistor is in the triode region. With $\mu C_{ox}\frac WL=2.21$ mA/V²: $I_D=2.21(1.2\cdot0.4-0.08)=0.884$ mA.`]),
    part([r`Berapa $I_D$ pada $V_{DS}=2$ V?`, r`What is $I_D$ at $V_{DS}=2$ V?`], 'A', 1.5911e-3, [r`$2>1.2$, sehingga transistornya jenuh: $I_D=\frac12\mu C_{ox}\frac WLV_{ov}^2=\frac12\cdot2.21\cdot1.44=1.59$ mA.`, r`$2>1.2$, so the transistor is saturated: $I_D=\frac12\mu C_{ox}\frac WLV_{ov}^2=\frac12\cdot2.21\cdot1.44=1.59$ mA.`]),
    part([r`Misalkan $L=2$ µm. Berapa lama elektron menyeberangi kanal saat transistornya jenuh?`, r`Let $L=2$ µm. How long does an electron take to cross the channel when the transistor is saturated?`], 's', 1.1111e-10,
      [r`Waktu transit adalah muatan di kanal dibagi arusnya. Saat jenuh muatannya $\frac23WLC_{ox}V_{ov}$, sehingga $\frac{\frac23WLC_{ox}V_{ov}}{\frac12\mu C_{ox}\frac WLV_{ov}^2}=\frac43\frac{L^2}{\mu V_{ov}}=0.111$ ns.`, r`The transit time is the charge in the channel divided by the current. In saturation the charge is $\frac23WLC_{ox}V_{ov}$, so $\frac{\frac23WLC_{ox}V_{ov}}{\frac12\mu C_{ox}\frac WLV_{ov}^2}=\frac43\frac{L^2}{\mu V_{ov}}=0.111$ ns.`]),
    part([r`Sekarang $L=0.25$ µm dengan $\frac WL$ yang sama. Pada $V_{DS}$ berapa arusnya mulai jenuh?`, r`Now $L=0.25$ µm with the same $\frac WL$. At what $V_{DS}$ does the current begin to saturate?`], 'V', 0.75,
      [r`Memasukkan rumus kecepatan yang baru membagi arus triode dengan $1+\frac{V_{DS}}{E_cL}$, dengan $E_c=\frac{v_{sat}}\mu=25$ kV/cm dan $E_cL=0.625$ V. Arusnya jenuh di puncak fungsi itu. Turunan yang nol memberi

$$V_{Dsat}=E_cL\left(\sqrt{1+\frac{2V_{ov}}{E_cL}}-1\right)=0.625\left(\sqrt{4.84}-1\right)=0.75\ \text V$$`, r`Using the new velocity formula divides the triode current by $1+\frac{V_{DS}}{E_cL}$, with $E_c=\frac{v_{sat}}\mu=25$ kV/cm and $E_cL=0.625$ V. The current saturates at the peak of that function. Setting its derivative to zero gives

$$V_{Dsat}=E_cL\left(\sqrt{1+\frac{2V_{ov}}{E_cL}}-1\right)=0.625\left(\sqrt{4.84}-1\right)=0.75\ \text V$$`]),
    part([r`Berapa arus jenuh kanal pendek itu?`, r`What is the saturation current of that short channel?`], 'A', 0.62154e-3, [r`Kalau $V_{Dsat}$ dimasukkan ke rumusnya, hasilnya $I_D=\frac12\mu C_{ox}\frac WLV_{Dsat}^2=\frac12\cdot2.21\cdot0.75^2=0.622$ mA. Itu hanya 39% dari arus yang diramalkan hukum kuadrat.`, r`Inserting $V_{Dsat}$ in the formula gives $I_D=\frac12\mu C_{ox}\frac WLV_{Dsat}^2=\frac12\cdot2.21\cdot0.75^2=0.622$ mA. That is only 39% of the current the square law predicts.`])),
  exam('dv-x-ambang', 'dv-ambang', 40, ['Lima miliar transistor yang mati', 'Five billion transistors that are off'],
    [r`Transistor MOS di bawah ambang tidak benar-benar mati. Arusnya turun secara eksponensial: $I_D=I_Te^{(V_{GS}-V_T)/(nV_t)}$, dengan $I_T$ arus tepat di $V_{GS}=V_T$. Kemiringan subthreshold $S$ adalah penurunan $V_{GS}$ yang diperlukan untuk mengecilkan arus sepuluh kali.

Faktor $n=1+\frac{C_{dep}}{C_{ox}}$ muncul karena gerbang mengatur permukaan silikon lewat pembagi kapasitif. Di sini kapasitansi oksidanya $C_{ox}=1000$ nF/cm² dan kapasitansi daerah deplesinya $C_{dep}=250$ nF/cm². Tegangan ambangnya $V_T=0.3$ V, dan $I_T=200$ nA.

Sebuah chip punya $5\cdot10^9$ transistor seperti ini yang sedang mati, masing-masing dengan $V_{GS}=0$ dan tegangan catu 0.75 V di antara drain dan source.`,
    r`A MOS transistor below threshold is not really off. Its current falls exponentially: $I_D=I_Te^{(V_{GS}-V_T)/(nV_t)}$, with $I_T$ the current exactly at $V_{GS}=V_T$. The subthreshold swing $S$ is the decrease of $V_{GS}$ needed to make the current ten times smaller.

The factor $n=1+\frac{C_{dep}}{C_{ox}}$ arises because the gate controls the silicon surface through a capacitive divider. Here the oxide capacitance is $C_{ox}=1000$ nF/cm² and the capacitance of the depletion region $C_{dep}=250$ nF/cm². The threshold voltage is $V_T=0.3$ V, and $I_T=200$ nA.

A chip has $5\cdot10^9$ such transistors that are off, each with $V_{GS}=0$ and the supply voltage of 0.75 V between drain and source.`], {},
    [r`$V_t=\frac{kT}q=25.85$ mV di 300 K, dan nilainya sebanding dengan suhu mutlak.`, r`$V_t=\frac{kT}q=25.85$ mV at 300 K, and it is proportional to the absolute temperature.`],
    part([r`Berapa kemiringan subthreshold $S$ di 300 K, dalam mV per dekade?`, r`What is the subthreshold swing $S$ at 300 K, in mV per decade?`], '', 74.4, [r`$n=1+\frac{250}{1000}=1.25$, dan $S=nV_t\ln10=1.25\cdot59.5=74.4$ mV per dekade.`, r`$n=1+\frac{250}{1000}=1.25$, and $S=nV_t\ln10=1.25\cdot59.5=74.4$ mV per decade.`]),
    part([r`Berapa arus satu transistor yang mati?`, r`What is the current of one transistor that is off?`], 'A', 1.8574e-11, [r`Gerbangnya 300 mV di bawah ambang, yaitu $\frac{300}{74.4}=4.03$ dekade: $200\ \text{nA}\cdot10^{-4.03}=18.6$ pA.`, r`The gate is 300 mV below threshold, which is $\frac{300}{74.4}=4.03$ decades: $200\ \text{nA}\cdot10^{-4.03}=18.6$ pA.`]),
    part([r`Berapa daya bocor seluruh chip itu?`, r`What is the leakage power of the whole chip?`], 'W', 0.06965, [r`$5\cdot10^9\cdot0.75\ \text V\cdot18.6\ \text{pA}=70$ mW.`, r`$5\cdot10^9\cdot0.75\ \text V\cdot18.6\ \text{pA}=70$ mW.`]),
    part([r`Chipnya memanas sampai 358 K (85 °C). $V_T$ turun menjadi 0.242 V, sedangkan $I_T$ dianggap tetap. Berapa arus bocor satu transistor sekarang?`, r`The chip heats up to 358 K (85 °C). $V_T$ falls to 0.242 V, while $I_T$ is taken as unchanged. What is the leakage current of one transistor now?`], 'A', 3.762e-10, [r`Kemiringannya sebanding dengan suhu: $S=74.4\cdot\frac{358}{300}=88.8$ mV. Jaraknya ke ambang tinggal $\frac{242}{88.8}=2.73$ dekade, sehingga arusnya $200\ \text{nA}\cdot10^{-2.73}=376$ pA. Itu 20 kali lebih besar daripada di 300 K.`, r`The swing is proportional to temperature: $S=74.4\cdot\frac{358}{300}=88.8$ mV. The distance to threshold is only $\frac{242}{88.8}=2.73$ decades, so the current is $200\ \text{nA}\cdot10^{-2.73}=376$ pA. That is 20 times as much as at 300 K.`]),
    part([r`Kembali ke 300 K. Berapa $V_T$ terkecil supaya daya bocor chipnya paling banyak 1 W?`, r`Back to 300 K. What is the smallest $V_T$ for which the chip's leakage power is at most 1 W?`], 'V', 0.2139, [r`Setiap transistor boleh membocorkan $\frac1{5\cdot10^9\cdot0.75}=267$ pA. Itu $\log_{10}\frac{200\ \text{nA}}{267\ \text{pA}}=2.875$ dekade di bawah $I_T$, sehingga $V_T=2.875\cdot74.4=214$ mV.`, r`Every transistor may leak $\frac1{5\cdot10^9\cdot0.75}=267$ pA. That is $\log_{10}\frac{200\ \text{nA}}{267\ \text{pA}}=2.875$ decades below $I_T$, so $V_T=2.875\cdot74.4=214$ mV.`]),
    part([r`Perbandingan $\frac{g_m}{I_D}$ menyatakan berapa transkonduktansi yang didapat dari setiap ampere. Berapa nilai terbesarnya untuk transistor ini di 300 K, dalam 1/V?`, r`The ratio $\frac{g_m}{I_D}$ states how much transconductance each ampere buys. What is its largest value for this transistor at 300 K, in 1/V?`], '', 30.95, [r`Nilai terbesarnya tercapai di bawah ambang, tempat arusnya eksponensial: $\frac{g_m}{I_D}=\frac{d\ln I_D}{dV_{GS}}=\frac1{nV_t}=\frac1{1.25\cdot0.02585}=30.9$ /V. Untuk transistor bipolar nilainya $\frac1{V_t}=38.7$ /V.`, r`The largest value is reached below threshold, where the current is exponential: $\frac{g_m}{I_D}=\frac{d\ln I_D}{dV_{GS}}=\frac1{nV_t}=\frac1{1.25\cdot0.02585}=30.9$ /V. For a bipolar transistor it is $\frac1{V_t}=38.7$ /V.`])),
];

export const CIRCUIT_EXAMS = [
  exam('dv-x-model', 'dv-model', 35, ['Kartu identitas sebuah transistor', "A transistor's identity card"],
    [r`Seorang perancang ingin mengetahui semua angka sinyal kecil sebuah transistor NMOS sebelum memakainya di penguat. Transistornya jenuh, dengan mobilitas $\mu=350$ cm²/Vs, $C_{ox}=700$ nF/cm², panjang kanal $L=0.25$ µm, dan lebar $W=10$ µm. Tegangan lebihnya $V_{ov}=V_{GS}-V_T=0.25$ V.

Arusnya mengikuti hukum kuadrat, dengan modulasi panjang kanal $\lambda=0.08$ /V. Gerbang menutupi source dan drain sedikit, dan tumpang tindih itu menambah kapasitansi 0.3 fF untuk setiap µm lebar di masing-masing sisi. $C_{gd}$ di keadaan jenuh hanya terdiri dari tumpang tindih ini.

Frekuensi transit $f_T$ adalah frekuensi saat penguatan arus transistor dengan keluaran terhubung singkat menjadi 1.`,
    r`A designer wants to know all small-signal numbers of an NMOS transistor before using it in an amplifier. The transistor is saturated, with a mobility $\mu=350$ cm²/Vs, $C_{ox}=700$ nF/cm², a channel length $L=0.25$ µm and a width $W=10$ µm. Its overdrive voltage is $V_{ov}=V_{GS}-V_T=0.25$ V.

The current follows the square law, with a channel-length modulation of $\lambda=0.08$ /V. The gate covers the source and drain a little, and this overlap adds 0.3 fF of capacitance for every µm of width on each side. In saturation $C_{gd}$ consists of this overlap only.

The transit frequency $f_T$ is the frequency at which the current gain of the transistor with a short-circuited output becomes 1.`], {}, HINT,
    part([r`Berapa arus $I_D$, kalau $\lambda$ diabaikan?`, r`What is the current $I_D$, neglecting $\lambda$?`], 'A', 306.25e-6, [r`$\mu C_{ox}=245$ µA/V² dan $\frac WL=40$, sehingga $I_D=\frac12\mu C_{ox}\frac WLV_{ov}^2=\frac12\cdot245\cdot40\cdot0.0625=306$ µA.`, r`$\mu C_{ox}=245$ µA/V² and $\frac WL=40$, so $I_D=\frac12\mu C_{ox}\frac WLV_{ov}^2=\frac12\cdot245\cdot40\cdot0.0625=306$ µA.`]),
    part([r`Berapa transkonduktansi $g_m$, dalam mS?`, r`What is the transconductance $g_m$, in mS?`], '', 2.45, [r`$g_m=\frac{dI_D}{dV_{GS}}=\mu C_{ox}\frac WLV_{ov}=\frac{2I_D}{V_{ov}}=\frac{2\cdot0.30625}{0.25}=2.45$ mS.`, r`$g_m=\frac{dI_D}{dV_{GS}}=\mu C_{ox}\frac WLV_{ov}=\frac{2I_D}{V_{ov}}=\frac{2\cdot0.30625}{0.25}=2.45$ mS.`]),
    part([r`Berapa kapasitansi kanalnya, yaitu $C_{gs}$ tanpa tumpang tindih?`, r`What is the capacitance of its channel, that is, $C_{gs}$ without the overlap?`], 'F', 11.667e-15, [r`Saat jenuh muatan kanal $\frac23WLC_{ox}V_{ov}$, sehingga $C_{gs}=\frac23WLC_{ox}$. Dengan $WL=2.5\cdot10^{-8}$ cm² hasilnya $\frac23\cdot17.5=11.7$ fF.`, r`In saturation the channel charge is $\frac23WLC_{ox}V_{ov}$, so $C_{gs}=\frac23WLC_{ox}$. With $WL=2.5\cdot10^{-8}$ cm² this is $\frac23\cdot17.5=11.7$ fF.`]),
    part([r`Berapa $f_T$, kalau kapasitansi kanal ditambah satu tumpang tindih ($C_{gd}$) dihitung sebagai beban gerbang?`, r`What is $f_T$, if the channel capacitance plus one overlap ($C_{gd}$) counts as the load at the gate?`], 'Hz', 26.586e9, [r`Tumpang tindihnya $0.3\cdot10=3$ fF. Arus gerbang $\omega(C_{gs}+C_{gd})v_{gs}$ sama besar dengan $g_mv_{gs}$ saat $f_T=\frac{g_m}{2\pi(11.67+3)\ \text{fF}}=26.6$ GHz. Kalau tumpang tindih di sisi source juga dihitung, bebannya 17.67 fF dan $f_T$ turun menjadi 22.1 GHz.`, r`The overlap is $0.3\cdot10=3$ fF. The gate current $\omega(C_{gs}+C_{gd})v_{gs}$ equals $g_mv_{gs}$ at $f_T=\frac{g_m}{2\pi(11.67+3)\ \text{fF}}=26.6$ GHz. If the overlap on the source side is counted as well, the load is 17.67 fF and $f_T$ falls to 22.1 GHz.`]),
    part([r`Berapa penguatan intrinsiknya, $g_mr_o$?`, r`What is its intrinsic gain, $g_mr_o$?`], '', 100, [r`$r_o=\frac1{\lambda I_D}$, sehingga $g_mr_o=\frac{2I_D}{V_{ov}}\cdot\frac1{\lambda I_D}=\frac2{\lambda V_{ov}}=\frac2{0.08\cdot0.25}=100$.`, r`$r_o=\frac1{\lambda I_D}$, so $g_mr_o=\frac{2I_D}{V_{ov}}\cdot\frac1{\lambda I_D}=\frac2{\lambda V_{ov}}=\frac2{0.08\cdot0.25}=100$.`]),
    part([r`Sinyal sinus dengan amplitudo $a=8$ mV ditambahkan ke gerbangnya. Berapa persen harmonik kedua di arusnya, dibandingkan dengan arus di frekuensi dasarnya?`, r`A sine of amplitude $a=8$ mV is added to the gate. How large is the second harmonic in the current, in percent of the current at the fundamental frequency?`], '%', 0.8,
      [r`$I_D\propto(V_{ov}+a\cos\omega t)^2$. Suku dasarnya $2V_{ov}a$, dan $a^2\cos^2\omega t$ mengandung $\frac{a^2}2\cos2\omega t$. Perbandingannya $\frac a{4V_{ov}}=\frac8{4\cdot250}=0.8\%$.`, r`$I_D\propto(V_{ov}+a\cos\omega t)^2$. The fundamental term is $2V_{ov}a$, and $a^2\cos^2\omega t$ contains $\frac{a^2}2\cos2\omega t$. Their ratio is $\frac a{4V_{ov}}=\frac8{4\cdot250}=0.8\%$.`])),
  exam('dv-x-inverter', 'dv-inverter', 45, ['Inverter yang miring', 'A lopsided inverter'],
    [r`Sebuah inverter CMOS terdiri dari satu NMOS ke ground dan satu PMOS ke catu $V_{DD}=1.2$ V. Kedua gerbangnya dihubungkan ke masukan, dan kedua drain-nya ke keluaran. PMOS-nya tidak dibuat cukup lebar, sehingga $k_p=0.8$ mA/V² lebih kecil daripada $k_n=2$ mA/V². Di sini $k=\mu C_{ox}\frac WL$.

Kedua tegangan ambangnya sama besar, $V_{Tn}=\lvert V_{Tp}\rvert=0.35$ V. Transistornya mengikuti hukum kuadrat tanpa modulasi panjang kanal ($\lambda=0$). Beban di keluarannya 80 fF.

Titik pindah $V_M$ adalah tegangan masukan yang sama dengan tegangan keluarannya. Di sana kedua transistor jenuh dan mengalirkan arus yang sama.`,
    r`A CMOS inverter consists of one NMOS transistor to ground and one PMOS transistor to the supply $V_{DD}=1.2$ V. Both gates are connected to the input, and both drains to the output. The PMOS transistor was not made wide enough, so $k_p=0.8$ mA/V² is smaller than $k_n=2$ mA/V². Here $k=\mu C_{ox}\frac WL$.

Both threshold voltages have the same size, $V_{Tn}=\lvert V_{Tp}\rvert=0.35$ V. The transistors follow the square law without channel-length modulation ($\lambda=0$). The load at the output is 80 fF.

The switching point $V_M$ is the input voltage that equals the output voltage. There both transistors are saturated and carry the same current.`], {},
    [r`Untuk rantai inverter di bagian terakhir: setiap tahap sama banyak kali lebih besar daripada tahap sebelumnya, tundanya sebanding dengan beban dibagi ukuran, dan kapasitansi keluaran inverternya sendiri diabaikan.`, r`For the chain of inverters in the last part: every stage is larger than the one before by the same factor, the delay is proportional to load divided by size, and the inverters' own output capacitance is neglected.`],
    part([r`Berapa titik pindah $V_M$?`, r`What is the switching point $V_M$?`], 'V', 0.5437,
      [r`Arus yang sama berarti $\frac{k_n}2(V_M-V_{Tn})^2=\frac{k_p}2(V_{DD}-V_M-\lvert V_{Tp}\rvert)^2$. Dengan $r=\sqrt{k_p/k_n}=0.632$:

$$V_M=\frac{V_{Tn}+r(V_{DD}-\lvert V_{Tp}\rvert)}{1+r}=\frac{0.35+0.632\cdot0.85}{1.632}=0.544\ \text V$$

NMOS yang lebih kuat menggeser titik pindahnya ke bawah 0.6 V.`, r`Equal currents mean $\frac{k_n}2(V_M-V_{Tn})^2=\frac{k_p}2(V_{DD}-V_M-\lvert V_{Tp}\rvert)^2$. With $r=\sqrt{k_p/k_n}=0.632$:

$$V_M=\frac{V_{Tn}+r(V_{DD}-\lvert V_{Tp}\rvert)}{1+r}=\frac{0.35+0.632\cdot0.85}{1.632}=0.544\ \text V$$

The stronger NMOS transistor shifts the switching point below 0.6 V.`]),
    part([r`Selama masukannya berpindah perlahan, arus mengalir langsung dari catu ke ground. Berapa puncak arus itu?`, r`While the input switches slowly, a current flows straight from the supply to ground. What is its peak?`], 'A', 37.52e-6, [r`Di bawah $V_M$ arusnya dibatasi NMOS dan naik dengan masukan, dan di atasnya dibatasi PMOS dan turun. Puncaknya di $V_M$: $\frac12k_n(V_M-V_{Tn})^2=\frac12\cdot2\cdot0.1937^2=37.5$ µA.`, r`Below $V_M$ the current is limited by the NMOS transistor and rises with the input, and above it by the PMOS transistor and falls. The peak is at $V_M$: $\frac12k_n(V_M-V_{Tn})^2=\frac12\cdot2\cdot0.1937^2=37.5$ µA.`]),
    part([r`Masukannya melompat dari 0 ke $V_{DD}$. Berapa lama keluarannya turun dari $V_{DD}$ ke $\frac{V_{DD}}2$?`, r`The input jumps from 0 to $V_{DD}$. How long does the output take to fall from $V_{DD}$ to $\frac{V_{DD}}2$?`], 's', 67.28e-12,
      [r`Hanya NMOS yang bekerja, dengan $V_{ov}=0.85$ V. Selama keluarannya di atas 0.85 V transistornya jenuh dan arusnya tetap $\frac12k_nV_{ov}^2$. Bagian ini memakan $\frac C{k_nV_{ov}}\cdot\frac{2\cdot0.35}{0.85}$.

Di bawah 0.85 V transistornya triode. Mengintegralkan $\frac{C\,dV}{k_n(V_{ov}V-V^2/2)}$ sampai 0.6 V memberi $\frac C{k_nV_{ov}}\ln\frac{2V_{ov}-0.6}{0.6}$. Jumlahnya

$$t=\frac{80\ \text{fF}}{1.7\ \text{mS}}\left(0.824+\ln1.833\right)=67.3\ \text{ps}$$`, r`Only the NMOS transistor works, with $V_{ov}=0.85$ V. While the output is above 0.85 V it is saturated and its current stays at $\frac12k_nV_{ov}^2$. This part takes $\frac C{k_nV_{ov}}\cdot\frac{2\cdot0.35}{0.85}$.

Below 0.85 V the transistor is in the triode region. Integrating $\frac{C\,dV}{k_n(V_{ov}V-V^2/2)}$ down to 0.6 V gives $\frac C{k_nV_{ov}}\ln\frac{2V_{ov}-0.6}{0.6}$. The sum is

$$t=\frac{80\ \text{fF}}{1.7\ \text{mS}}\left(0.824+\ln1.833\right)=67.3\ \text{ps}$$`]),
    part([r`Masukannya melompat kembali ke 0. Berapa lama keluarannya naik dari 0 ke $\frac{V_{DD}}2$?`, r`The input jumps back to 0. How long does the output take to rise from 0 to $\frac{V_{DD}}2$?`], 's', 168.2e-12, [r`PMOS-nya punya tegangan ambang yang sama besar, sehingga rumusnya sama dengan $k_p$ di tempat $k_n$: $67.3\cdot\frac2{0.8}=168$ ps.`, r`The PMOS transistor has a threshold of the same size, so the formula is the same with $k_p$ in place of $k_n$: $67.3\cdot\frac2{0.8}=168$ ps.`]),
    part([r`Keluarannya naik dan turun sekali dalam setiap periode clock 2 GHz. Berapa daya yang dipakai untuk mengisi bebannya?`, r`The output rises and falls once in every period of a 2 GHz clock. What power goes into charging the load?`], 'W', 230.4e-6, [r`$P=CV_{DD}^2f=80\cdot10^{-15}\cdot1.44\cdot2\cdot10^9=230$ µW.`, r`$P=CV_{DD}^2f=80\cdot10^{-15}\cdot1.44\cdot2\cdot10^9=230$ µW.`]),
    part([r`Sebuah beban 500 kali lebih besar daripada kapasitansi masukan sebuah inverter kecil. Beban itu bisa digerakkan langsung oleh inverter kecil itu, atau oleh rantai **5 tahap** yang membesar secara merata. Berapa kali lebih cepat rantai itu?`, r`A load is 500 times larger than the input capacitance of a small inverter. The load can be driven by that small inverter directly, or by a chain of **5 stages** of evenly growing size. How many times faster is the chain?`], '', 28.85, [r`Tunda satu inverter kecil sebanding dengan 500. Di rantai setiap tahap menggerakkan $500^{1/5}=3.47$ kali ukurannya sendiri, sehingga jumlah tundanya $5\cdot3.47=17.3$. Perbandingannya $\frac{500}{17.3}=28.9$.`, r`The delay of one small inverter is proportional to 500. In the chain every stage drives $500^{1/5}=3.47$ times its own size, so the delays add up to $5\cdot3.47=17.3$. The ratio is $\frac{500}{17.3}=28.9$.`])),
  exam('dv-x-tahap', 'dv-tahap', 40, ['Menggerakkan beban 200 Ω', 'Driving a 200 Ω load'],
    [r`Kita ingin memperkuat sinyal kecil dan mengirimkannya ke beban 200 Ω. Penguatnya common-source: sinyalnya masuk ke gerbang NMOS, source-nya di-ground, dan drain-nya dihubungkan ke catu $V_{DD}=2.5$ V lewat resistor $R_D$. Keluarannya diambil dari drain.

Titik kerja NMOS itu $I_D=0.4$ mA dengan $V_{ov}=0.2$ V. Di sana transkonduktansinya $g_m=4$ mS dan hambatan keluarannya $r_o=25$ kΩ.

Bebannya dihubungkan lewat kapasitor besar, sehingga tidak mengubah titik kerja. Semua penguatan dihitung dengan model sinyal kecil, dan kapasitansi transistornya diabaikan. Efek badan juga diabaikan.`,
    r`We want to amplify a small signal and deliver it to a load of 200 Ω. The amplifier is a common-source stage: the signal enters the gate of an NMOS transistor, its source is grounded, and its drain is connected to the supply $V_{DD}=2.5$ V through a resistor $R_D$. The output is taken from the drain.

The operating point of the transistor is $I_D=0.4$ mA with $V_{ov}=0.2$ V. There its transconductance is $g_m=4$ mS and its output resistance $r_o=25$ kΩ.

The load is connected through a large capacitor, so it does not change the operating point. All gains are calculated with the small-signal model, and the capacitances of the transistor are neglected. The body effect is neglected too.`], {},
    [r`Penguatannya kurang lebih hambatan di drain dibagi hambatan total di source, termasuk $\frac1{g_m}$. Kalau soalnya meminta nilai yang persis, $r_o$ harus ikut dihitung.`, r`The gain is roughly the resistance at the drain divided by the total resistance at the source, including $\frac1{g_m}$. Where the question asks for the exact value, $r_o$ has to be included.`],
    part([r`Berapa $R_D$ supaya besar penguatannya 15 tanpa beban?`, r`What $R_D$ gives a gain of size 15 without the load?`], 'Ω', 4411.8, [r`$\lvert A\rvert=g_m(r_o\parallel R_D)=15$, sehingga $r_o\parallel R_D=\frac{15}{4\ \text{mS}}=3.75$ kΩ. Maka $\frac1{R_D}=\frac1{3.75}-\frac1{25}$ per kΩ, dan $R_D=4.41$ kΩ.`, r`$\lvert A\rvert=g_m(r_o\parallel R_D)=15$, so $r_o\parallel R_D=\frac{15}{4\ \text{mS}}=3.75$ kΩ. Then $\frac1{R_D}=\frac1{3.75}-\frac1{25}$ per kΩ, and $R_D=4.41$ kΩ.`]),
    part([r`Berapa tegangan drain saat tidak ada sinyal?`, r`What is the drain voltage when there is no signal?`], 'V', 0.7353, [r`$V_D=V_{DD}-I_DR_D=2.5-0.4\cdot4.41=0.735$ V. Ini masih di atas $V_{ov}=0.2$ V, sehingga transistornya tetap jenuh.`, r`$V_D=V_{DD}-I_DR_D=2.5-0.4\cdot4.41=0.735$ V. This is still above $V_{ov}=0.2$ V, so the transistor stays saturated.`]),
    part([r`Beban 200 Ω dihubungkan langsung ke drain. Berapa besar penguatannya sekarang?`, r`The 200 Ω load is connected directly to the drain. What is the size of the gain now?`], '', 0.7595, [r`Bebannya paralel dengan 3.75 kΩ tadi: $4\ \text{mS}\cdot(3750\parallel200)\ \Omega=4\cdot10^{-3}\cdot189.9=0.76$. Hampir seluruh penguatannya hilang.`, r`The load is in parallel with the 3.75 kΩ: $4\ \text{mS}\cdot(3750\parallel200)\ \Omega=4\cdot10^{-3}\cdot189.9=0.76$. Nearly all of the gain is lost.`]),
    part([r`Sebuah pengikut source dengan $g_m=25$ mS dipasang di antara drain dan beban. Beban 200 Ω menjadi resistor source-nya, dan $r_o$ pengikut ini diabaikan. Berapa besar penguatan totalnya?`, r`A source follower with $g_m=25$ mS is placed between the drain and the load. The 200 Ω load is its source resistor, and the $r_o$ of this follower is neglected. What is the size of the total gain?`], '', 12.5, [r`Gerbang pengikut itu tidak membebani drain, sehingga tahap pertamanya kembali memberi 15. Penguatan pengikutnya $\frac{g_mR}{1+g_mR}=\frac5{1+5}=0.833$. Totalnya $15\cdot\frac56=12.5$.`, r`The gate of the follower does not load the drain, so the first stage again gives 15. The gain of the follower is $\frac{g_mR}{1+g_mR}=\frac5{1+5}=0.833$. The total is $15\cdot\frac56=12.5$.`]),
    part([r`Kembali ke common-source tanpa beban dengan $R_D$ yang sama. Sekarang ada resistor $R_S=500$ Ω di antara source dan ground, dan titik kerjanya dijaga tetap. Berapa besar penguatannya, persis dengan $r_o$?`, r`Back to the common-source stage without load, with the same $R_D$. Now there is a resistor $R_S=500$ Ω between the source and ground, and the operating point is kept the same. What is the size of its gain, exactly, with $r_o$?`], '', 5.5208,
      [r`Arus sinyal $i$ mengalir lewat $R_D$, transistor, dan $R_S$. Tegangan source-nya $iR_S$, sehingga $v_{gs}=v_{in}-iR_S$. Jumlah tegangan sepanjang jalur itu memberi $iR_D+(i-g_mv_{gs})r_o+iR_S=0$, dan

$$\lvert A\rvert=\frac{g_mr_oR_D}{r_o(1+g_mR_S)+R_S+R_D}=5.52$$

Rumus cepat $\frac{R_D}{R_S+1/g_m}$ memberi 5.88, karena mengabaikan $r_o$.`, r`The signal current $i$ flows through $R_D$, the transistor and $R_S$. The source voltage is $iR_S$, so $v_{gs}=v_{in}-iR_S$. Adding the voltages along that path gives $iR_D+(i-g_mv_{gs})r_o+iR_S=0$, and

$$\lvert A\rvert=\frac{g_mr_oR_D}{r_o(1+g_mR_S)+R_S+R_D}=5.52$$

The quick formula $\frac{R_D}{R_S+1/g_m}$ gives 5.88, because it neglects $r_o$.`])),
  exam('dv-x-diferensial', 'dv-diferensial', 45, ['Op-amp dua tahap', 'A two-stage op-amp'],
    [r`Sebuah op-amp terdiri dari dua tahap. Tahap pertama adalah pasangan diferensial: dua NMOS yang sama dengan source yang disatukan ke sebuah sumber arus $I_{SS}=200$ µA. Bebannya cermin arus dari dua PMOS, dan keluarannya diambil dari satu sisi. Tanpa selisih tegangan di masukan, setiap cabang membawa separuh dari $I_{SS}$.

Tahap kedua adalah common-source yang membawa 400 µA, dengan sumber arus sebagai bebannya. Semua transistor punya $V_{ov}=0.25$ V dan $\lambda=0.05$ /V, sehingga $g_m=\frac{2I_D}{V_{ov}}$ dan $r_o=\frac1{\lambda I_D}$.

Di antara masukan dan keluaran tahap kedua dipasang kapasitor kompensasi $C_c=2$ pF. Di frekuensi tinggi seluruh arus sinyal tahap pertama mengalir ke kapasitor ini.`,
    r`An op-amp consists of two stages. The first is a differential pair: two equal NMOS transistors whose sources are joined at a current source $I_{SS}=200$ µA. Its load is a current mirror of two PMOS transistors, and the output is taken from one side. Without a voltage difference at the input, each branch carries half of $I_{SS}$.

The second stage is a common-source stage carrying 400 µA, with a current source as its load. All transistors have $V_{ov}=0.25$ V and $\lambda=0.05$ /V, so $g_m=\frac{2I_D}{V_{ov}}$ and $r_o=\frac1{\lambda I_D}$.

A compensation capacitor $C_c=2$ pF is connected between the input and the output of the second stage. At high frequencies all signal current of the first stage flows into this capacitor.`], {},
    [r`Arus setiap transistor di tahap pertama $\frac{I_{SS}}2=100$ µA. Untuk pasangan diferensial yang selisih tegangannya $v_{id}$, selisih arusnya $\frac k2v_{id}\sqrt{\frac{4I_{SS}}k-v_{id}^2}$ dengan $k=\frac{I_{SS}}{V_{ov}^2}$.`, r`The current of every transistor in the first stage is $\frac{I_{SS}}2=100$ µA. For a differential pair with an input difference $v_{id}$, the difference of the currents is $\frac k2v_{id}\sqrt{\frac{4I_{SS}}k-v_{id}^2}$ with $k=\frac{I_{SS}}{V_{ov}^2}$.`],
    part([r`Berapa besar penguatan tahap pertama?`, r`What is the size of the gain of the first stage?`], '', 80, [r`$g_{m1}=\frac{2\cdot100\ \mu\text A}{0.25\ \text V}=0.8$ mS. Di keluarannya ada $r_o$ NMOS dan PMOS yang paralel, masing-masing $\frac1{0.05\cdot100\ \mu}=200$ kΩ. Jadi $0.8\ \text{mS}\cdot100\ \text{kΩ}=80$.`, r`$g_{m1}=\frac{2\cdot100\ \mu\text A}{0.25\ \text V}=0.8$ mS. At the output the $r_o$ of an NMOS and a PMOS transistor are in parallel, each $\frac1{0.05\cdot100\ \mu}=200$ kΩ. So $0.8\ \text{mS}\cdot100\ \text{kΩ}=80$.`]),
    part([r`Berapa penguatan total op-ampnya, dalam dB?`, r`What is the total gain of the op-amp, in dB?`], 'dB', 20 * Math.log10(6400), [r`Penguatan setiap tahap $\frac{g_mr_o}2=\frac1{\lambda V_{ov}}=80$, berapa pun arusnya. Jadi tahap kedua juga memberi 80. Totalnya $80\cdot80=6400$, yaitu $20\log_{10}6400=76.1$ dB.`, r`The gain of each stage is $\frac{g_mr_o}2=\frac1{\lambda V_{ov}}=80$, whatever its current. So the second stage gives 80 as well. The total is $80\cdot80=6400$, which is $20\log_{10}6400=76.1$ dB.`]),
    part([r`Pada selisih tegangan masukan berapa seluruh $I_{SS}$ mengalir di satu sisi?`, r`At what input difference does all of $I_{SS}$ flow on one side?`], 'V', 0.35355, [r`Transistor yang membawa seluruh $I_{SS}$ punya dua kali arus semula, sehingga tegangan lebihnya $\sqrt2V_{ov}$. Yang lain tepat di ambang, dengan tegangan lebih nol. Selisihnya $\sqrt2\cdot0.25=0.354$ V.`, r`The transistor carrying all of $I_{SS}$ has twice its original current, so its overdrive is $\sqrt2V_{ov}$. The other is exactly at threshold, with zero overdrive. The difference is $\sqrt2\cdot0.25=0.354$ V.`]),
    part([r`Selisih tegangan masukannya $v_{id}=0.1$ V. Berapa arus di sisi yang lebih besar?`, r`The input difference is $v_{id}=0.1$ V. What is the current on the larger side?`], 'A', 139.19e-6, [r`$k=\frac{200\ \mu}{0.0625}=3.2$ mA/V². Selisih arusnya $\frac{3.2}2\cdot0.1\sqrt{0.25-0.01}=0.0784$ mA. Sisi yang lebih besar membawa $\frac{200+78.4}2=139$ µA.`, r`$k=\frac{200\ \mu}{0.0625}=3.2$ mA/V². The difference of the currents is $\frac{3.2}2\cdot0.1\sqrt{0.25-0.01}=0.0784$ mA. The larger side carries $\frac{200+78.4}2=139$ µA.`]),
    part([r`Pada frekuensi berapa penguatan op-ampnya turun menjadi 1?`, r`At what frequency has the gain of the op-amp fallen to 1?`], 'Hz', 63.66e6, [r`Arus $g_{m1}v_{id}$ mengalir ke $C_c$, sehingga penguatannya $\frac{g_{m1}}{2\pi fC_c}$. Nilainya 1 di $f=\frac{0.8\ \text{mS}}{2\pi\cdot2\ \text{pF}}=63.7$ MHz.`, r`The current $g_{m1}v_{id}$ flows into $C_c$, so the gain is $\frac{g_{m1}}{2\pi fC_c}$. It equals 1 at $f=\frac{0.8\ \text{mS}}{2\pi\cdot2\ \text{pF}}=63.7$ MHz.`]),
    part([r`Berapa cepat keluarannya paling cepat bisa berubah saat masukannya melompat jauh (slew rate), dalam V/µs?`, r`What is the fastest rate at which the output can change after a large jump at the input (the slew rate), in V/µs?`], '', 100, [r`Paling banyak seluruh $I_{SS}$ mengisi $C_c$: $\frac{I_{SS}}{C_c}=\frac{200\ \mu\text A}{2\ \text{pF}}=10^8$ V/s $=100$ V/µs.`, r`At most all of $I_{SS}$ charges $C_c$: $\frac{I_{SS}}{C_c}=\frac{200\ \mu\text A}{2\ \text{pF}}=10^8$ V/s $=100$ V/µs.`])),
  exam('dv-x-frekuensi', 'dv-frekuensi', 45, ['Mencari pencuri lebar pita', 'Finding the bandwidth thief'],
    [r`Sebuah penguat common-source digerakkan oleh sumber sinyal dengan hambatan dalam $R_s=2$ kΩ. Transistornya punya $g_m=5$ mS, kapasitansi gerbang ke source $C_{gs}=200$ fF, dan kapasitansi gerbang ke drain $C_{gd}=30$ fF. Hambatan total di drain, termasuk $r_o$, adalah $R_L=4$ kΩ, dan di sana ada beban $C_L=150$ fF ke ground.

Di frekuensi rendah besar penguatannya $g_mR_L=20$. Lebar pita adalah frekuensi saat penguatannya turun 3 dB, yaitu menjadi $\frac1{\sqrt2}$ kali nilai itu.

Taksiran lebar pita yang cepat menjumlahkan tetapan waktu setiap kapasitor. Untuk setiap kapasitor kita hitung hambatan yang dilihatnya saat kapasitor lain dilepas, lalu $f\approx\frac1{2\pi\sum\tau}$. Dengan cara ini kita bisa melihat kapasitor mana yang paling merugikan.`,
    r`A common-source amplifier is driven by a signal source with an internal resistance $R_s=2$ kΩ. Its transistor has $g_m=5$ mS, a gate-source capacitance $C_{gs}=200$ fF and a gate-drain capacitance $C_{gd}=30$ fF. The total resistance at the drain, including $r_o$, is $R_L=4$ kΩ, and there is a load $C_L=150$ fF to ground.

At low frequencies the size of the gain is $g_mR_L=20$. The bandwidth is the frequency at which the gain has fallen by 3 dB, that is, to $\frac1{\sqrt2}$ of that value.

A quick estimate of the bandwidth adds the time constants of all capacitors. For every capacitor we find the resistance it sees while the others are removed, and then $f\approx\frac1{2\pi\sum\tau}$. In this way we can see which capacitor does the most harm.`], {},
    [r`$C_{gd}$ terhubung di antara gerbang dan drain, sehingga hambatan yang dilihatnya $R_s+R_L+g_mR_sR_L$.`, r`$C_{gd}$ is connected between gate and drain, so the resistance it sees is $R_s+R_L+g_mR_sR_L$.`],
    part([r`Menurut pendekatan Miller, berapa kapasitansi total yang terlihat di gerbang?`, r`According to the Miller approximation, what total capacitance is seen at the gate?`], 'F', 830e-15, [r`Kalau gerbangnya naik 1 V, drain-nya turun 20 V, sehingga tegangan di $C_{gd}$ berubah 21 V. Jadi $C_{gd}$ terlihat 21 kali lebih besar: $200+30\cdot21=830$ fF.`, r`If the gate rises by 1 V, the drain falls by 20 V, so the voltage across $C_{gd}$ changes by 21 V. So $C_{gd}$ looks 21 times larger: $200+30\cdot21=830$ fF.`]),
    part([r`Berapa tetapan waktu $C_{gd}$ dalam taksiran cepat itu?`, r`What is the time constant of $C_{gd}$ in the quick estimate?`], 's', 1.38e-9, [r`Hambatan yang dilihatnya $2+4+5\cdot2\cdot4=46$ kΩ, sehingga $\tau=30\ \text{fF}\cdot46\ \text{kΩ}=1.38$ ns.`, r`The resistance it sees is $2+4+5\cdot2\cdot4=46$ kΩ, so $\tau=30\ \text{fF}\cdot46\ \text{kΩ}=1.38$ ns.`]),
    part([r`Berapa taksiran lebar pita dari jumlah ketiga tetapan waktu?`, r`What bandwidth follows from the sum of the three time constants?`], 'Hz', 66.87e6, [r`$C_{gs}$ melihat $R_s$ (0.4 ns) dan $C_L$ melihat $R_L$ (0.6 ns). Jumlahnya $0.4+1.38+0.6=2.38$ ns, sehingga $f=\frac1{2\pi\cdot2.38\ \text{ns}}=66.9$ MHz. Lebih dari separuh jumlah itu berasal dari $C_{gd}$, kapasitor yang paling kecil.`, r`$C_{gs}$ sees $R_s$ (0.4 ns) and $C_L$ sees $R_L$ (0.6 ns). The sum is $0.4+1.38+0.6=2.38$ ns, so $f=\frac1{2\pi\cdot2.38\ \text{ns}}=66.9$ MHz. More than half of the sum comes from $C_{gd}$, the smallest capacitor.`]),
    part([r`Berapa lebar pita yang **persis**, dalam MHz?`, r`What is the **exact** bandwidth, in MHz?`], '', 70.91,
      [r`Persamaan simpul di gerbang dan drain memberi penyebut $1+as+bs^2$ dengan $a=2.38$ ns dan

$$b=R_sR_L\left(C_{gs}C_{gd}+C_{gs}C_L+C_{gd}C_L\right)=8\cdot10^6\cdot4.05\cdot10^{-26}=0.324\ \text{ns}^2$$

Akar-akarnya adalah kutub di 71.2 dan 1098 MHz. Kutub kedua masih mengurangi penguatannya sedikit, sehingga titik −3 dB-nya di 70.9 MHz. Taksiran cepatnya 6% terlalu kecil.`, r`The node equations at gate and drain give the denominator $1+as+bs^2$ with $a=2.38$ ns and

$$b=R_sR_L\left(C_{gs}C_{gd}+C_{gs}C_L+C_{gd}C_L\right)=8\cdot10^6\cdot4.05\cdot10^{-26}=0.324\ \text{ns}^2$$

Its roots are poles at 71.2 and 1098 MHz. The second pole still lowers the gain slightly, so the −3 dB point is at 70.9 MHz. The quick estimate is 6% too low.`], 0.01),
    part([r`Sebuah transistor kaskode dipasang di antara drain dan beban. Sekarang penguatan dari gerbang ke drain hanya $-1$, sehingga $C_{gd}$ terlihat dua kali lebih besar di gerbang. $C_{gd}$ transistor kaskodenya, juga 30 fF, menempel ke $C_L$. Berapa taksiran lebar pitanya kalau simpul di antara kedua transistor diabaikan?`, r`A cascode transistor is placed between the drain and the load. Now the gain from gate to drain is only $-1$, so $C_{gd}$ looks twice as large at the gate. The $C_{gd}$ of the cascode transistor, also 30 fF, adds to $C_L$. What is the estimated bandwidth if the node between the two transistors is neglected?`], 'Hz', 128.35e6, [r`$\tau=R_s(C_{gs}+2C_{gd})+R_L(C_L+C_{gd})=2\cdot0.26+4\cdot0.18=0.52+0.72=1.24$ ns, sehingga $f=128$ MHz. Penguatannya tetap 20, tetapi lebar pitanya hampir dua kali lipat.`, r`$\tau=R_s(C_{gs}+2C_{gd})+R_L(C_L+C_{gd})=2\cdot0.26+4\cdot0.18=0.52+0.72=1.24$ ns, so $f=128$ MHz. The gain is still 20, but the bandwidth has nearly doubled.`]),
    part([r`Rangkaian tanpa kaskode juga punya sebuah nol di setengah bidang kanan. Pada frekuensi berapa?`, r`The circuit without the cascode also has a zero in the right half-plane. At what frequency?`], 'Hz', 26.53e9, [r`Keluarannya nol kalau arus lewat $C_{gd}$ tepat menyamai arus transistornya: $sC_{gd}v_{gs}=g_mv_{gs}$. Jadi $f_z=\frac{g_m}{2\pi C_{gd}}=26.5$ GHz, jauh di atas lebar pitanya.`, r`The output is zero when the current through $C_{gd}$ exactly equals the transistor current: $sC_{gd}v_{gs}=g_mv_{gs}$. So $f_z=\frac{g_m}{2\pi C_{gd}}=26.5$ GHz, far above the bandwidth.`])),
];

const conduct = Math.PI - 2 * Math.asin(1.6 / 12);
export const OLYMPIAD_EXAMS = [
  exam('dv-o-muatan-ruang', 'dv-lima', 60, ['Arus yang membuat medannya sendiri', 'A current that makes its own field'],
    [r`Dua pelat besar yang sejajar dan luasnya sama berdiri di $x=0$ dan $x=d$. Di antaranya ada bahan yang tidak punya pembawa muatan sendiri. Pelat di $x=0$ di-ground dan bisa melepas muatan positif sebanyak yang diperlukan. Pelat di $x=d$ ada di potensial $-V_0$, jadi muatan positif itu tertarik ke sana dan mengalir terus-menerus.

Muatan yang sedang menyeberang juga membuat medan listrik. Medan ini menentukan gerak muatan itu, jadi keduanya harus dihitung bersama. Di setiap titik ada tiga besaran: rapat muatan $\rho(x)$, medan listrik $E(x)$, dan besar potensial $V(x)$ yang diukur dari pelat pertama, dengan $V(0)=0$ dan $V(d)=V_0$. Aliran itu **tunak**: tidak ada yang berubah terhadap waktu.

Dua hukum berlaku di mana-mana. Hukum Gauss: $\epsilon\frac{dE}{dx}=\rho$, dengan $E=\frac{dV}{dx}$ dihitung searah gerak muatan. Kekekalan muatan: rapat arus $J$ sama di setiap $x$.

Muatan bisa bergerak dengan dua cara. Pada tegangan besar yang berperan **drift**: medan mendorong muatan melawan gesekan bahan, dengan kecepatan $v=\mu E$. Bilangan $\mu$ disebut **mobilitas**. Pada tegangan kecil yang berperan **difusi**: muatan menyebar dari tempat yang padat ke tempat yang renggang, dengan $\lvert J\rvert=D\left\lvert\frac{d\rho}{dx}\right\rvert$. Menurut hubungan Einstein $D=\mu\frac{kT}q$.

Carilah untuk kedua cara itu solusi yang berbentuk pangkat, $V(x)=V_0\left(\frac xd\right)^b$, dan arusnya.

Data untuk bahan OLED (bahan di layar ponsel): $\epsilon=2.656\cdot10^{-13}$ F/cm, $\mu=10^{-3}$ cm²/Vs, $d=100$ nm, dan $V_0=5$ V. Pada 300 K $\frac{kT}q=25.85$ mV.`, r`Two large parallel plates of equal area stand at $x=0$ and $x=d$. Between them is a material with no charge carriers of its own. The plate at $x=0$ is grounded and can release as much positive charge as is needed. The plate at $x=d$ is at the potential $-V_0$, so this positive charge is attracted to it and flows steadily.

The charge on its way across also makes an electric field. This field determines the motion of the charge, so the two must be computed together. At every point there are three quantities: the charge density $\rho(x)$, the electric field $E(x)$, and the size $V(x)$ of the potential measured from the first plate, with $V(0)=0$ and $V(d)=V_0$. The flow is **steady**: nothing changes with time.

Two laws hold everywhere. Gauss's law: $\epsilon\frac{dE}{dx}=\rho$, with $E=\frac{dV}{dx}$ counted along the motion of the charge. Conservation of charge: the current density $J$ is the same at every $x$.

The charge can move in two ways. At large voltages **drift** matters: the field pushes the charge against the friction of the material, with the velocity $v=\mu E$. The number $\mu$ is called the **mobility**. At small voltages **diffusion** matters: the charge spreads from dense places to thin ones, with $\lvert J\rvert=D\left\lvert\frac{d\rho}{dx}\right\rvert$. By the Einstein relation $D=\mu\frac{kT}q$.

For each of the two, look for a solution in the form of a power, $V(x)=V_0\left(\frac xd\right)^b$, and find the current.

Data for an OLED material (the material in a phone screen): $\epsilon=2.656\cdot10^{-13}$ F/cm, $\mu=10^{-3}$ cm²/Vs, $d=100$ nm and $V_0=5$ V. At 300 K $\frac{kT}q=25.85$ mV.`],
    { source: { name: 'USAPhO 2019, soal A3 (ditulis ulang, dengan angka; (c) dan (d) ditambahkan)', url: 'https://www.aapt.org/physicsteam/upload/USAPhO-2019-Solutions.pdf' } },
    [r`Tulis $E$ dan $\rho$ sebagai pangkat dari $x$. Untuk drift $\rho\mu E$ harus tetap, dan untuk difusi $\frac{d\rho}{dx}$ harus tetap. Jadi pangkat $x$ di sana harus 0.`, r`Write $E$ and $\rho$ as powers of $x$. For drift $\rho\mu E$ must be constant, and for diffusion $\frac{d\rho}{dx}$ must be constant. So the power of $x$ there must be 0.`],
    part([r`Kalau arusnya drift, berapa pangkat $b$?`, r`If the current is drift, what is the power $b$?`], '', 1.5, [r`Dari $V\propto x^b$ didapat $E=\frac{dV}{dx}\propto x^{b-1}$, dan dari hukum Gauss $\rho\propto\frac{dE}{dx}\propto x^{b-2}$. Rapat arusnya

$$J=\rho v=\rho\mu E\propto x^{b-2}\cdot x^{b-1}=x^{2b-3}$$

Ini harus sama di setiap $x$, jadi $2b-3=0$ dan $b=\frac32$. Nilai $b=0$ dan $b=1$ juga membuat $J$ tetap, tetapi dengan $J=0$: di sana tidak ada muatan.`, r`From $V\propto x^b$ we get $E=\frac{dV}{dx}\propto x^{b-1}$, and from Gauss's law $\rho\propto\frac{dE}{dx}\propto x^{b-2}$. The current density is

$$J=\rho v=\rho\mu E\propto x^{b-2}\cdot x^{b-1}=x^{2b-3}$$

This must be the same at every $x$, so $2b-3=0$ and $b=\frac32$. The values $b=0$ and $b=1$ also make $J$ constant, but with $J=0$: there is no charge then.`], 0.001),
    part([r`Berapa rapat arus drift itu, dalam A/cm²?`, r`What is this drift current density, in A/cm²?`], '', 7.4706, [r`Dengan $V=V_0\left(\frac xd\right)^{3/2}$:

$$E=\frac{3V_0}{2d}\left(\frac xd\right)^{1/2},\qquad\rho=\epsilon\frac{dE}{dx}=\frac{3\epsilon V_0}{4d^2}\left(\frac xd\right)^{-1/2}$$

Kalikan keduanya dengan $\mu$. Pangkat $x$ saling menghapus:

$$J=\rho\mu E=\frac98\,\frac{\epsilon\mu V_0^2}{d^3}$$

Dengan $d=10^{-5}$ cm: $J=\frac98\cdot\frac{2.656\cdot10^{-13}\cdot10^{-3}\cdot25}{10^{-15}}=7.47$ A/cm². Arus ini sebanding dengan $V_0^2$, bukan dengan $V_0$ seperti di hukum Ohm.`, r`With $V=V_0\left(\frac xd\right)^{3/2}$:

$$E=\frac{3V_0}{2d}\left(\frac xd\right)^{1/2},\qquad\rho=\epsilon\frac{dE}{dx}=\frac{3\epsilon V_0}{4d^2}\left(\frac xd\right)^{-1/2}$$

Multiply the two by $\mu$. The powers of $x$ cancel:

$$J=\rho\mu E=\frac98\,\frac{\epsilon\mu V_0^2}{d^3}$$

With $d=10^{-5}$ cm: $J=\frac98\cdot\frac{2.656\cdot10^{-13}\cdot10^{-3}\cdot25}{10^{-15}}=7.47$ A/cm². This current is proportional to $V_0^2$, not to $V_0$ as in Ohm's law.`]),
    part([r`Berapa lama sebuah muatan menyeberang dari $x=0$ ke $x=d$ pada 5 V?`, r`How long does a charge take to cross from $x=0$ to $x=d$ at 5 V?`], 's', 2.6667e-8, [r`Kecepatannya $v=\mu E=v_d\sqrt{\frac xd}$, dengan $v_d=\frac{3\mu V_0}{2d}$ di ujungnya. Jadi

$$t=\int_0^d\frac{dx}v=\frac1{v_d}\int_0^d\sqrt{\frac dx}\,dx=\frac{2d}{v_d}=\frac{4d^2}{3\mu V_0}$$

$$t=\frac{4\cdot10^{-10}}{3\cdot10^{-3}\cdot5}=2.67\cdot10^{-8}\text{ s}$$

yaitu 27 ns. Kecepatannya nol di awal, tetapi integralnya tetap berhingga.`, r`The velocity is $v=\mu E=v_d\sqrt{\frac xd}$, with $v_d=\frac{3\mu V_0}{2d}$ at the end. So

$$t=\int_0^d\frac{dx}v=\frac1{v_d}\int_0^d\sqrt{\frac dx}\,dx=\frac{2d}{v_d}=\frac{4d^2}{3\mu V_0}$$

$$t=\frac{4\cdot10^{-10}}{3\cdot10^{-3}\cdot5}=2.67\cdot10^{-8}\text{ s}$$

which is 27 ns. The velocity is zero at the start, but the integral is still finite.`]),
    part([r`Muatan yang ada di celah itu, per satuan luas, berapa kali muatan $\frac{\epsilon V_0}d$ dari kapasitor pelat biasa pada tegangan yang sama?`, r`The charge in the gap, per unit area, is how many times the charge $\frac{\epsilon V_0}d$ of an ordinary plate capacitor at the same voltage?`], '', 1.5, [r`Jumlahkan hukum Gauss dari 0 sampai $d$: $\int_0^d\rho\,dx=\epsilon\left(E(d)-E(0)\right)$. Di pelat pertama $E(0)=0$, dan di pelat kedua $E(d)=\frac{3V_0}{2d}$. Jadi muatannya $\frac32\cdot\frac{\epsilon V_0}d$.

Periksa: muatan dibagi waktu seberang harus memberi arusnya. $\frac{3\epsilon V_0}{2d}\cdot\frac{3\mu V_0}{4d^2}=\frac98\frac{\epsilon\mu V_0^2}{d^3}$, sama dengan (b).`, r`Add up Gauss's law from 0 to $d$: $\int_0^d\rho\,dx=\epsilon\left(E(d)-E(0)\right)$. At the first plate $E(0)=0$, and at the second $E(d)=\frac{3V_0}{2d}$. So the charge is $\frac32\cdot\frac{\epsilon V_0}d$.

Check: the charge divided by the crossing time must give the current. $\frac{3\epsilon V_0}{2d}\cdot\frac{3\mu V_0}{4d^2}=\frac98\frac{\epsilon\mu V_0^2}{d^3}$, the same as (b).`], 0.005),
    part([r`Kalau arusnya difusi, berapa pangkat $b$?`, r`If the current is diffusion, what is the power $b$?`], '', 3, [r`Sekarang $J\propto\frac{d\rho}{dx}$ yang harus tetap. Karena $\rho\propto x^{b-2}$, turunannya sebanding dengan $x^{b-3}$. Jadi $b=3$. Rapat muatannya naik lurus, $\rho=\frac{6\epsilon V_0x}{d^3}$, dan

$$\lvert J\rvert=D\frac{d\rho}{dx}=\frac{6\epsilon\mu V_0}{d^3}\cdot\frac{kT}q$$

Muatannya mengalir dari tempat yang padat ke tempat yang renggang, jadi ke arah $x=0$, berlawanan dengan arus drift.`, r`Now $J\propto\frac{d\rho}{dx}$ must be constant. Since $\rho\propto x^{b-2}$, its derivative is proportional to $x^{b-3}$. So $b=3$. The charge density rises along a straight line, $\rho=\frac{6\epsilon V_0x}{d^3}$, and

$$\lvert J\rvert=D\frac{d\rho}{dx}=\frac{6\epsilon\mu V_0}{d^3}\cdot\frac{kT}q$$

The charge flows from the dense place to the thin one, so towards $x=0$, opposite to the drift current.`], 0),
    part([r`Pada tegangan berapa kedua rumus arus itu sama besar, pada 300 K?`, r`At which voltage are the two current formulas equal in size, at 300 K?`], 'V', 0.13787, [r`Samakan keduanya:

$$\frac{9\,\epsilon\mu V_0^2}{8d^3}=\frac{6\,\epsilon\mu V_0}{d^3}\cdot\frac{kT}q\quad\Rightarrow\quad V_0=\frac{16}3\cdot\frac{kT}q=0.138\text{ V}$$

Jarak, mobilitas, dan $\epsilon$ semuanya hilang. Di sekitar tegangan ini peralihan dari difusi ke drift terjadi, untuk bahan apa pun. Pada 5 V drift jauh lebih kuat, jadi (b) boleh dipakai.`, r`Set the two equal:

$$\frac{9\,\epsilon\mu V_0^2}{8d^3}=\frac{6\,\epsilon\mu V_0}{d^3}\cdot\frac{kT}q\quad\Rightarrow\quad V_0=\frac{16}3\cdot\frac{kT}q=0.138\text{ V}$$

The distance, the mobility and $\epsilon$ all cancel. Around this voltage the change from diffusion to drift takes place, for any material. At 5 V drift is far stronger, so (b) may be used.`])),
  exam('dv-o-penyearah', 'dv-dioda', 55, ['Dari kurva dioda ke catu daya', 'From a diode curve to a power supply'],
    [r`Sebuah komponen dengan dua kaki punya arus

$$I=I_0\,e^{-qV_0/kT}\left(e^{qV/kT}-1\right)$$

$V$ adalah tegangan di antara kedua kakinya, dihitung positif kalau kaki kiri lebih tinggi. $q$ adalah muatan elementer, $k$ konstanta Boltzmann, $T$ suhunya, dan $I_0$ serta $V_0$ dua tetapan milik komponen itu. Di sini $V_0=0.8$ V.

Karena $kT\ll qV_0$, kurva ini sangat tajam. Di bawah $V_0$ arusnya hampir nol, dan di $V_0$ arusnya naik hampir tegak. Jadi kita pakai model berikut: komponen itu memutus arus selama tegangannya di bawah 0.8 V, dan kalau menghantar tegangannya tepat 0.8 V. Komponen seperti ini disebut **dioda**.

Empat dioda disusun menjadi **jembatan penyearah** di antara titik A, B, C, dan D. Sumber $V_{AB}=12\sin(2\pi\cdot50t)$ volt dipasang di antara A dan B. Dioda pertama menghantar dari A ke C, yang kedua dari B ke C, yang ketiga dari D ke A, dan yang keempat dari D ke B. Beban $R=20$ Ω dipasang di antara C dan D. Yang dicari adalah tegangan beban $V_{CD}$, mula-mula tanpa kapasitor. Di bagian (d) sebuah kapasitor 47 mF dipasang sejajar dengan beban, dan rangkaiannya sudah lama menyala.`, r`A component with two legs carries the current

$$I=I_0\,e^{-qV_0/kT}\left(e^{qV/kT}-1\right)$$

$V$ is the voltage between its two legs, counted positive if the left leg is higher. $q$ is the elementary charge, $k$ Boltzmann's constant, $T$ the temperature, and $I_0$ and $V_0$ are two constants of the component. Here $V_0=0.8$ V.

Since $kT\ll qV_0$, this curve is very sharp. Below $V_0$ the current is almost zero, and at $V_0$ it rises almost vertically. So we use the following model: the component blocks as long as its voltage is below 0.8 V, and when it conducts its voltage is exactly 0.8 V. Such a component is called a **diode**.

Four diodes form a **bridge rectifier** between the points A, B, C and D. The source $V_{AB}=12\sin(2\pi\cdot50t)$ volts is connected between A and B. The first diode conducts from A to C, the second from B to C, the third from D to A, and the fourth from D to B. The load $R=20$ Ω is connected between C and D. We look for the load voltage $V_{CD}$, first without a capacitor. In part (d) a 47 mF capacitor is connected across the load, and the circuit has been on for a long time.`],
    { source: { name: 'USAPhO 2018, soal A2 (ditulis ulang, dengan angka lain; (c), (e), (f), dan (g) ditambahkan)', url: 'https://www.aapt.org/physicsteam/upload/USAPhO-2018-Solutions.pdf' } },
    [r`Ikuti arus dari A ke B lewat beban. Arus itu selalu lewat **dua** dioda, jadi beban mendapat $\lvert V_{AB}\rvert-1.6$ V, atau nol kalau itu negatif.`, r`Follow the current from A to B through the load. It always passes through **two** diodes, so the load receives $\lvert V_{AB}\rvert-1.6$ V, or zero if that is negative.`],
    part([r`Berapa tegangan puncak di beban?`, r`What is the peak voltage across the load?`], 'V', 10.4, [r`Kalau A lebih tinggi daripada B, arusnya berjalan A, C, beban, D, B. Kalau B lebih tinggi, jalannya B, C, beban, D, A. Di kedua keadaan arus masuk ke beban di C, jadi $V_{CD}$ tidak pernah negatif. Itu yang dimaksud dengan menyearahkan.

Di jalan itu ada dua dioda yang masing-masing mengambil 0.8 V:

$$V_{CD}=\lvert V_{AB}\rvert-1.6\text{ V}$$

Puncaknya $12-1.6=10.4$ V.`, r`If A is higher than B, the current runs A, C, load, D, B. If B is higher, it runs B, C, load, D, A. In both cases the current enters the load at C, so $V_{CD}$ is never negative. This is what rectifying means.

On this path there are two diodes that take 0.8 V each:

$$V_{CD}=\lvert V_{AB}\rvert-1.6\text{ V}$$

Its peak is $12-1.6=10.4$ V.`]),
    part([r`Berapa persen dari seluruh waktu ada arus yang mengalir?`, r`For what percentage of the whole time does a current flow?`], '%', (conduct / Math.PI) * 100, [r`Arus mengalir selama $\lvert12\sin\theta\rvert>1.6$, dengan $\theta=2\pi\cdot50t$. Di setiap setengah periode arus mulai di $\alpha=\arcsin\frac{1.6}{12}=0.1337$ dan berhenti di $\pi-\alpha$. Jadi bagiannya

$$\frac{\pi-2\alpha}\pi=1-\frac{2\cdot0.1337}\pi=0.915$$

atau 91.5%.`, r`Current flows as long as $\lvert12\sin\theta\rvert>1.6$, with $\theta=2\pi\cdot50t$. In each half period the current starts at $\alpha=\arcsin\frac{1.6}{12}=0.1337$ and stops at $\pi-\alpha$. So the fraction is

$$\frac{\pi-2\alpha}\pi=1-\frac{2\cdot0.1337}\pi=0.915$$

or 91.5%.`], 0.005),
    part([r`Berapa tegangan rata-rata di beban?`, r`What is the average voltage across the load?`], 'V', 6.1074, [r`Rata-ratakan $12\sin\theta-1.6$ selama arus mengalir, dan bagi dengan seluruh setengah periode $\pi$:

$$\frac1\pi\int_\alpha^{\pi-\alpha}(12\sin\theta-1.6)\,d\theta=\frac{24\cos\alpha-1.6(\pi-2\alpha)}\pi=\frac{23.79-4.60}\pi=6.11\text{ V}$$`, r`Average $12\sin\theta-1.6$ while the current flows, and divide by the whole half period $\pi$:

$$\frac1\pi\int_\alpha^{\pi-\alpha}(12\sin\theta-1.6)\,d\theta=\frac{24\cos\alpha-1.6(\pi-2\alpha)}\pi=\frac{23.79-4.60}\pi=6.11\text{ V}$$`], 0.01),
    part([r`Sekarang kapasitor 47 mF dipasang sejajar dengan beban. **Riak** adalah selisih tegangan tertinggi dan terendah di beban. Berapa riaknya? Taksiran yang meleset sampai 10% diterima.`, r`Now the 47 mF capacitor is connected across the load. The **ripple** is the difference between the highest and the lowest voltage at the load. How large is it? An estimate within 10% is accepted.`], 'V', 0.1054, [r`Di setiap puncak kapasitor terisi sampai 10.4 V. Setelah itu tegangan sumber turun lebih cepat daripada tegangan kapasitor, jadi semua dioda memutus. Kapasitor lalu mengosong lewat beban dengan tetapan waktu $RC=20\cdot0.047=0.94$ s.

Pengosongan itu berlangsung kira-kira setengah periode, 10 ms. Itu jauh lebih singkat daripada $RC$, jadi penurunannya hampir lurus:

$$\Delta V\approx10.4\cdot\frac{0.010}{0.94}=0.111\text{ V}$$

Pengisian berikutnya sebenarnya mulai sedikit sebelum puncak. Simulasi yang menghitung ini memberi 0.105 V.`, r`At every peak the capacitor charges to 10.4 V. After that the source voltage falls faster than the capacitor voltage, so all diodes block. The capacitor then discharges through the load with the time constant $RC=20\cdot0.047=0.94$ s.

This discharge lasts about half a period, 10 ms. That is much shorter than $RC$, so the fall is almost a straight line:

$$\Delta V\approx10.4\cdot\frac{0.010}{0.94}=0.111\text{ V}$$

The next charging actually starts slightly before the peak. A simulation that takes this into account gives 0.105 V.`], 0.1),
    part([r`Dioda yang sedang memutus mendapat tegangan ke arah yang salah, yang disebut **tegangan mundur**. Berapa tegangan mundur terbesar yang harus ditahan satu dioda?`, r`A diode that is blocking receives a voltage in the wrong direction, called the **reverse voltage**. What is the largest reverse voltage that one diode must withstand?`], 'V', 11.2, [r`Ambil saat A ada 12 V di atas B. Dioda dari A ke C menghantar, jadi C ada 0.8 V di bawah A. Dioda dari B ke C sekarang memutus, dan tegangan mundurnya $V_{CB}=12-0.8=11.2$ V. Dioda dari D ke A mendapat nilai yang sama menurut simetri.`, r`Take the moment when A is 12 V above B. The diode from A to C conducts, so C is 0.8 V below A. The diode from B to C now blocks, and its reverse voltage is $V_{CB}=12-0.8=11.2$ V. The diode from D to A gets the same value by symmetry.`]),
    part([r`Tanpa kapasitor, berapa persen dari daya sumber menjadi panas di dioda pada saat puncak?`, r`Without the capacitor, what percentage of the source's power becomes heat in the diodes at the moment of the peak?`], '%', 13.33, [r`Arus yang sama lewat sumber, kedua dioda, dan beban. Jadi dayanya terbagi seperti tegangannya: dioda mendapat $\frac{1.6}{12}=13.3\%$. Untuk tegangan sumber yang rendah kerugian ini besar, dan di sana dioda sering diganti dengan transistor.`, r`The same current passes through the source, the two diodes and the load. So the power divides as the voltage does: the diodes receive $\frac{1.6}{12}=13.3\%$. For low source voltages this loss is large, and there the diodes are often replaced by transistors.`]),
    part([r`Seberapa tajam kurva di awal soal itu? Berapa **milivolt** yang harus ditambahkan pada tegangannya supaya arusnya naik dari $I_0$ menjadi $1000I_0$, pada 300 K dengan $\frac{kT}q=25.85$ mV?`, r`How sharp is the curve at the beginning of the problem? By how many **millivolts** must the voltage rise for the current to grow from $I_0$ to $1000I_0$, at 300 K with $\frac{kT}q=25.85$ mV?`], '', 25.85 * Math.log(1000), [r`Untuk $V\gg\frac{kT}q$ angka 1 di dalam kurung bisa diabaikan, jadi $I=I_0e^{q(V-V_0)/kT}$. Arusnya $I_0$ di $V=V_0$, dan $1000I_0$ kalau

$$V-V_0=\frac{kT}q\ln1000=25.85\cdot6.908=179\text{ mV}$$

Dibandingkan dengan 12 V dari sumber itu kecil. Itu sebabnya model dengan tegangan yang tetap cukup baik di sini.`, r`For $V\gg\frac{kT}q$ the 1 inside the brackets can be neglected, so $I=I_0e^{q(V-V_0)/kT}$. The current is $I_0$ at $V=V_0$, and $1000I_0$ if

$$V-V_0=\frac{kT}q\ln1000=25.85\cdot6.908=179\text{ mV}$$

Compared with the 12 V of the source this is small. That is why the model with a constant voltage is good enough here.`])),
];
