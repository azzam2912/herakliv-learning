// Exam problems of quantum physics 2; format in ../circuits/exam.js. Numbers inside the solutions are computed
// here too. tests/spin.js works out every answer a second way.
import { exam, part, r } from '../circuits/exam.js';
import { strength, tilted } from './graphs-sp.js';

const { PI, cos, exp, hypot, log, log10, sin, sqrt } = Math;
const deg = PI / 180;
const f = (x, d = 3) => String(Number(x.toPrecision(d)));
const root = (g, a, b) => { const up = g(a) < 0; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if ((g(m) < 0) === up) a = m; else b = m; } return (a + b) / 2; };
const [H, HB, E0, KB, ME, U, MUB, MN] = [6.62607015e-34, 1.054571817e-34, 1.602176634e-19, 1.380649e-23, 9.1093837e-31, 1.66053907e-27, 9.2740101e-24, 1.67492750e-27];

// 1: a neutron on a mirror
const F = MN * 9.8; const wallA = ((2 * HB ** 2) / (3 * MN * F)) ** (1 / 3); const wallE = (1.5 * HB ** 2) / (MN * wallA ** 2); const wallTrue = 2.338107 * ((HB * F) ** 2 / (2 * MN)) ** (1 / 3);
const mean = 2 * sqrt(2 / PI); const bellS = (0.75 / mean) ** (1 / 3); const bellE = (3 / 8 / bellS ** 2 + mean * bellS) * ((HB * F) ** 2 / MN) ** (1 / 3);
// 2: a potassium beam
const acc = (MUB * 1500) / (38.964 * U); const tm = 0.05 / 800; const ts = 0.3 / 800;
// 5: electrons in a box and between two deltas
const k0 = sqrt(2 * ME * 2 * E0) / HB * 1e-9; const kEven = root((k) => k - k0 * (1 + exp(-k * 0.3)), k0, 2 * k0); const kOdd = root((k) => k - k0 * (1 - exp(-k * 0.3)), 0.3 * k0, k0);
// 6: a tilted arrow
const [ax, ay, az] = [sin(50 * deg) * cos(30 * deg), sin(50 * deg) * sin(30 * deg), cos(50 * deg)];
// 7: Landau levels, mirrors, lenses
const mIn = 0.014 * ME; const cyc = (HB * E0 * 5) / mIn; const unit = (ME * 1e-16) / HB;
// 8: a beryllium ion
const x0 = sqrt(HB / (2 * 9.0122 * U * 2 * PI * 2e6)); const jump = (15e-9 / (2 * x0)) ** 2;
// 9: two levels
const lz = exp((-(PI ** 2) * 1.2 ** 2) / 40); const phase = 1.267 * 2.5e-3 * 295 / 0.9;
// 10: pairs
const sq = (n) => 1 / 3 - 1 / (2 * PI * PI * n * n); const x12 = 16 / (9 * PI * PI);
// 12: HCl
const mu = ((1.007825 * 34.968853) / (1.007825 + 34.968853)) * U; const B = 313e9;
// 13: caesium and hydrogen
const Acs = 9192.63177 / 4; const Ah = 1420.4058; const bField = 28.02495e3 * 1e-4;

export const SP_STATE_EXAMS = [
  exam('sp-x-variasi', 'sp-variasi', 35, ['Neutron yang memantul di cermin', 'A neutron bouncing on a mirror'],
    [r`Neutron yang sangat dingin bergerak begitu lambat sehingga ia memantul di atas sebuah cermin mendatar, seperti bola di lantai. Karena tingginya hanya beberapa mikrometer, geraknya mengikuti mekanika kuantum. Pada tahun 2002 sebuah percobaan di Grenoble mengukur tingkat energinya.

Misalkan $z$ tinggi neutron di atas cermin. Energi potensialnya $V=mgz$ untuk $z>0$. Neutron tidak bisa masuk ke dalam cermin, jadi $\psi=0$ untuk $z\le0$. Massanya $m=1.675\times10^{-27}$ kg, dan $g=9.8$ m/s².

Di bagian (a) sampai (d) kita memakai prinsip variasi dengan fungsi coba $\psi\propto z\,e^{-z/a}$, dengan $a>0$ sebuah panjang yang boleh kita pilih. $\langle T\rangle$ berarti energi kinetik rata-rata dan $\langle V\rangle$ energi potensial rata-rata.`,
    r`Very cold neutrons move so slowly that they bounce on a horizontal mirror, like a ball on a floor. As the height is only a few micrometres, the motion follows quantum mechanics. In 2002 an experiment in Grenoble measured the energy levels.

Let $z$ be the height of the neutron above the mirror. Its potential energy is $V=mgz$ for $z>0$. The neutron cannot enter the mirror, so $\psi=0$ for $z\le0$. Its mass is $m=1.675\times10^{-27}$ kg, and $g=9.8$ m/s².

In parts (a) to (d) we use the variational principle with the trial function $\psi\propto z\,e^{-z/a}$, where $a>0$ is a length that we may choose. $\langle T\rangle$ means the mean kinetic energy and $\langle V\rangle$ the mean potential energy.`], {},
    [r`Semua integralnya berbentuk $\int_0^\infty z^ne^{-2z/a}\,dz=n!\left(\frac a2\right)^{n+1}$. Energi kinetik rata-ratanya bisa dihitung sebagai $\frac{\hbar^2}{2m}\frac{\int\psi'^2dz}{\int\psi^2dz}$.`, r`All integrals have the form $\int_0^\infty z^ne^{-2z/a}\,dz=n!\left(\frac a2\right)^{n+1}$. The mean kinetic energy can be computed as $\frac{\hbar^2}{2m}\frac{\int\psi'^2dz}{\int\psi^2dz}$.`],
    part([r`Nilai $a$ berapa yang memberi energi rata-rata paling rendah? Jawab dalam **µm**.`, r`Which value of $a$ gives the lowest mean energy? Answer in **µm**.`], '', wallA * 1e6,
      [r`Hitung dulu normalisasinya: $\int z^2e^{-2z/a}dz=\frac{a^3}4$.

Energi kinetik: $\psi'=(1-\frac za)e^{-z/a}$, dan $\int\psi'^2dz=\frac a4$. Jadi $\langle T\rangle=\frac{\hbar^2}{2m}\cdot\frac{a/4}{a^3/4}=\frac{\hbar^2}{2ma^2}$.

Energi potensial: $\int z^3e^{-2z/a}dz=\frac{3a^4}8$, jadi $\langle V\rangle=mg\cdot\frac{3a^4/8}{a^3/4}=\frac32mga$.

Turunan jumlahnya terhadap $a$ nol kalau

$$a^3=\frac{2\hbar^2}{3m^2g}$$

Dengan angkanya $a=${f(wallA * 1e6)}$ µm.`,
      r`First the normalisation: $\int z^2e^{-2z/a}dz=\frac{a^3}4$.

Kinetic energy: $\psi'=(1-\frac za)e^{-z/a}$, and $\int\psi'^2dz=\frac a4$. So $\langle T\rangle=\frac{\hbar^2}{2m}\cdot\frac{a/4}{a^3/4}=\frac{\hbar^2}{2ma^2}$.

Potential energy: $\int z^3e^{-2z/a}dz=\frac{3a^4}8$, so $\langle V\rangle=mg\cdot\frac{3a^4/8}{a^3/4}=\frac32mga$.

The derivative of the sum with respect to $a$ is zero when

$$a^3=\frac{2\hbar^2}{3m^2g}$$

With the numbers $a=${f(wallA * 1e6)}$ µm.`]),
    part([r`Berapa batas atas untuk energi keadaan dasar yang diberikan oleh $a$ itu? Jawab dalam **peV** (1 peV = $10^{-12}$ eV).`, r`What upper bound on the ground state energy does this $a$ give? Answer in **peV** (1 peV = $10^{-12}$ eV).`], '', (wallE / E0) * 1e12,
      [r`Dari syarat di (a), $mga=\frac{2\hbar^2}{3ma^2}$. Masukkan ke jumlah kedua energi:

$$E=\frac{\hbar^2}{2ma^2}+\frac32\cdot\frac{2\hbar^2}{3ma^2}=\frac{3\hbar^2}{2ma^2}$$

Itu ${f((wallE / E0) * 1e12)} peV. Energi ini kira-kira sepertriliun energi sebuah ikatan kimia, tetapi tetap bisa diukur.`,
      r`From the condition in (a), $mga=\frac{2\hbar^2}{3ma^2}$. Insert this in the sum of the two energies:

$$E=\frac{\hbar^2}{2ma^2}+\frac32\cdot\frac{2\hbar^2}{3ma^2}=\frac{3\hbar^2}{2ma^2}$$

That is ${f((wallE / E0) * 1e12)} peV. This energy is about a trillionth of that of a chemical bond, and yet it can be measured.`]),
    part([r`Penyelesaian tepat memberi energi keadaan dasar $E_0=2.338\left(\frac{\hbar^2mg^2}2\right)^{1/3}$. Berapa persen batas atas dari (b) lebih tinggi dari nilai ini?`, r`The exact solution gives the ground state energy $E_0=2.338\left(\frac{\hbar^2mg^2}2\right)^{1/3}$. By what percentage is the upper bound of (b) higher than this value?`], '%', 100 * (wallE / wallTrue - 1),
      [r`Dengan angkanya $E_0=${f((wallTrue / E0) * 1e12, 4)}$ peV. Batas atas dari (b) lebih tinggi ${f(100 * (wallE / wallTrue - 1))}%. Hasil prinsip variasi selalu di atas nilai yang benar, dan di sini memang begitu.`,
      r`With the numbers $E_0=${f((wallTrue / E0) * 1e12, 4)}$ peV. The upper bound of (b) is higher by ${f(100 * (wallE / wallTrue - 1))}%. A variational result always lies above the true value, and so it does here.`]),
    part([r`Dengan $a$ terbaik dari (a), berapa persen dari energi rata-ratanya yang berupa energi potensial?`, r`With the best $a$ of (a), what percentage of the mean energy is potential energy?`], '%', 200 / 3,
      [r`Di minimum $\langle T\rangle=\frac{\hbar^2}{2ma^2}$ dan $\langle V\rangle=\frac{\hbar^2}{ma^2}$, jadi $\langle V\rangle=2\langle T\rangle$. Bagian potensialnya $\frac23$ dari seluruhnya.

Ini sesuai dengan teorema virial: untuk $V\propto z^k$ berlaku $2\langle T\rangle=k\langle V\rangle$, di sini dengan $k=1$.`,
      r`At the minimum $\langle T\rangle=\frac{\hbar^2}{2ma^2}$ and $\langle V\rangle=\frac{\hbar^2}{ma^2}$, so $\langle V\rangle=2\langle T\rangle$. The potential part is $\frac23$ of the whole.

This agrees with the virial theorem: for $V\propto z^k$ it says $2\langle T\rangle=k\langle V\rangle$, here with $k=1$.`]),
    part([r`Sekarang pakai fungsi coba yang lain, $\psi\propto z\,e^{-z^2/4s^2}$, dan pilih $s$ yang terbaik. Berapa persen energinya lebih tinggi dari nilai yang tepat?`, r`Now use another trial function, $\psi\propto z\,e^{-z^2/4s^2}$, and choose the best $s$. By what percentage is its energy higher than the exact value?`], '%', 100 * (bellE / wallTrue - 1),
      [r`Dengan integral Gauss, $\langle T\rangle=\frac{3\hbar^2}{8ms^2}$ dan $\langle z\rangle=2\sqrt{\frac2\pi}\,s$. Yang harus dibuat minimum adalah

$$E(s)=\frac{3\hbar^2}{8ms^2}+2\sqrt{\tfrac2\pi}\,mgs$$

Turunannya nol di $s^3=\frac{3\hbar^2}{4m^2g\cdot2\sqrt{2/\pi}}$, dan di sana $E=${f((bellE / E0) * 1e12, 4)}$ peV. Itu hanya ${f(100 * (bellE / wallTrue - 1), 2)}% di atas nilai yang tepat.

Tebakan ini lebih baik karena fungsi gelombang yang sebenarnya turun lebih cepat dari eksponensial di tempat yang tinggi.`,
      r`With Gaussian integrals, $\langle T\rangle=\frac{3\hbar^2}{8ms^2}$ and $\langle z\rangle=2\sqrt{\frac2\pi}\,s$. We have to minimise

$$E(s)=\frac{3\hbar^2}{8ms^2}+2\sqrt{\tfrac2\pi}\,mgs$$

The derivative is zero at $s^3=\frac{3\hbar^2}{4m^2g\cdot2\sqrt{2/\pi}}$, where $E=${f((bellE / E0) * 1e12, 4)}$ peV. That is only ${f(100 * (bellE / wallTrue - 1), 2)}% above the exact value.

This guess is better because the true wave function falls faster than an exponential at large heights.`]),
    part([r`Terakhir, cara yang sama untuk sistem lain. Sebuah partikel berada di kotak $0<x<a$ dengan dinding tak hingga. Pakai fungsi coba $\psi\propto x(a-x)$. Berapa persen energinya lebih tinggi dari energi keadaan dasar yang tepat, $\frac{\pi^2\hbar^2}{2ma^2}$?`, r`Finally, the same method for another system. A particle is in a box $0<x<a$ with infinite walls. Use the trial function $\psi\propto x(a-x)$. By what percentage is its energy higher than the exact ground state energy, $\frac{\pi^2\hbar^2}{2ma^2}$?`], '%', 100 * (10 / PI ** 2 - 1),
      [r`$\int_0^a(a-2x)^2dx=\frac{a^3}3$ dan $\int_0^ax^2(a-x)^2dx=\frac{a^5}{30}$. Perbandingannya $\frac{10}{a^2}$, jadi $E=\frac{10\hbar^2}{2ma^2}$. Dibandingkan dengan $\frac{\pi^2\hbar^2}{2ma^2}$ itu lebih tinggi ${f(100 * (10 / PI ** 2 - 1))}%.`,
      r`$\int_0^a(a-2x)^2dx=\frac{a^3}3$ and $\int_0^ax^2(a-x)^2dx=\frac{a^5}{30}$. Their ratio is $\frac{10}{a^2}$, so $E=\frac{10\hbar^2}{2ma^2}$. Compared with $\frac{\pi^2\hbar^2}{2ma^2}$ this is higher by ${f(100 * (10 / PI ** 2 - 1))}%.`])),

  exam('sp-x-stern', 'sp-stern', 35, ['Berkas kalium', 'A potassium beam'],
    [r`Di sebuah alat Stern-Gerlach atom kalium bergerak mendatar melalui magnet yang medannya makin kuat ke arah $z$. Setiap atom punya spin $\frac12$. Komponen $z$ momen magnetnya $\mu_z=\pm9.274\times10^{-24}$ J/T, dan gayanya $F_z=\mu_z\frac{dB}{dz}$.

Datanya: massa atom 38.96 u (1 u = $1.6605\times10^{-27}$ kg), laju 800 m/s, panjang magnet 5 cm, gradien medan 1500 T/m di seluruh magnet. Sesudah magnet atomnya terbang bebas 30 cm ke sebuah layar. Gravitasi boleh diabaikan.

Bagian (a) dan (b) tentang alat ini. Bagian (c) sampai (f) tentang beberapa magnet yang disusun berurutan. Tulisan "$+z$" berarti spin yang pasti $+$ di arah $z$.`,
    r`In a Stern-Gerlach apparatus potassium atoms move horizontally through a magnet whose field grows stronger along $z$. Each atom has spin $\frac12$. The $z$ component of its magnetic moment is $\mu_z=\pm9.274\times10^{-24}$ J/T, and the force is $F_z=\mu_z\frac{dB}{dz}$.

The data: atomic mass 38.96 u (1 u = $1.6605\times10^{-27}$ kg), speed 800 m/s, length of the magnet 5 cm, field gradient 1500 T/m throughout the magnet. After the magnet the atoms fly freely for 30 cm to a screen. Gravity may be neglected.

Parts (a) and (b) are about this apparatus. Parts (c) to (f) are about several magnets placed one after another. "$+z$" means a spin that is certainly $+$ along $z$.`], {},
    [r`Di dalam magnet gayanya tetap, jadi geraknya seperti benda yang jatuh. Di luar magnet atomnya bergerak lurus. Untuk spin $\frac12$ peluang $+$ di arah yang membentuk sudut $\theta$ dengan spinnya adalah $\cos^2\frac\theta2$.`, r`Inside the magnet the force is constant, so the motion is like that of a falling body. Outside the magnet the atoms go straight. For a spin $\frac12$ the probability of $+$ along a direction at the angle $\theta$ from the spin is $\cos^2\frac\theta2$.`],
    part([r`Berapa jarak antara kedua berkas ketika keluar dari magnet? Jawab dalam **mm**.`, r`What is the distance between the two beams as they leave the magnet? Answer in **mm**.`], '', acc * tm ** 2 * 1000,
      [r`Percepatannya $a=\frac{\mu_z}{m}\frac{dB}{dz}=${f(acc / 1e5)}\times10^5$ m/s², ke atas untuk satu berkas dan ke bawah untuk yang lain. Waktu di dalam magnet $t=\frac{0.05}{800}=62.5$ µs.

Setiap berkas menyimpang $\frac12at^2$, jadi jaraknya $2\cdot\frac12at^2=at^2=${f(acc * tm ** 2 * 1000)}$ mm.`,
      r`The acceleration is $a=\frac{\mu_z}{m}\frac{dB}{dz}=${f(acc / 1e5)}\times10^5$ m/s², upwards for one beam and downwards for the other. The time inside the magnet is $t=\frac{0.05}{800}=62.5$ µs.

Each beam is deflected by $\frac12at^2$, so the distance is $2\cdot\frac12at^2=at^2=${f(acc * tm ** 2 * 1000)}$ mm.`]),
    part([r`Berapa jarak antara kedua noda di layar? Jawab dalam **mm**.`, r`What is the distance between the two spots on the screen? Answer in **mm**.`], '', (acc * tm ** 2 + 2 * acc * tm * ts) * 1000,
      [r`Ketika keluar, setiap berkas punya laju tegak $at$. Waktu terbang ke layar $t'=\frac{0.3}{800}=375$ µs. Jaraknya bertambah $2at\,t'$:

$$at^2+2at\,t'=${f((acc * tm ** 2 + 2 * acc * tm * ts) * 1000)}\text{ mm}$$`,
      r`On leaving, each beam has the vertical speed $at$. The flight to the screen takes $t'=\frac{0.3}{800}=375$ µs. The distance grows by $2at\,t'$:

$$at^2+2at\,t'=${f((acc * tm ** 2 + 2 * acc * tm * ts) * 1000)}\text{ mm}$$`]),
    part([r`Berkas $+z$ masuk ke magnet yang arahnya $\mathbf n$, miring 40° dari $z$. Hanya bagian yang $+$ di arah $\mathbf n$ yang diteruskan ke magnet ketiga, yang arahnya $z$. Berapa bagian dari berkas $+z$ semula yang akhirnya ditemukan $-z$?`, r`The $+z$ beam enters a magnet with the direction $\mathbf n$, tilted by 40° from $z$. Only the part that is $+$ along $\mathbf n$ goes on to a third magnet with the direction $z$. What fraction of the original $+z$ beam is finally found as $-z$?`], '', sin(40 * deg) ** 2 / 4,
      [r`Peluang $+$ di $\mathbf n$ adalah $\cos^220^\circ$. Sesudah itu spinnya menunjuk ke $\mathbf n$, dan peluang $-z$ adalah $\sin^220^\circ$. Kedua peluang dikalikan:

$$\cos^220^\circ\,\sin^220^\circ=\tfrac14\sin^240^\circ=${f(sin(40 * deg) ** 2 / 4)}$$`,
      r`The probability of $+$ along $\mathbf n$ is $\cos^220^\circ$. After that the spin points along $\mathbf n$, and the probability of $-z$ is $\sin^220^\circ$. The two probabilities multiply:

$$\cos^220^\circ\,\sin^220^\circ=\tfrac14\sin^240^\circ=${f(sin(40 * deg) ** 2 / 4)}$$`]),
    part([r`Sekarang **kedua** keluaran magnet yang miring itu disatukan lagi menjadi satu berkas, tanpa pernah mencatat jalan mana yang dilewati atomnya. Berkas itu lalu masuk magnet ketiga. Berapa bagian yang ditemukan $-z$?`, r`Now **both** outputs of the tilted magnet are brought together into one beam again, without ever recording which way an atom went. This beam then enters the third magnet. What fraction is found as $-z$?`], '', 0,
      [r`Karena tidak ada yang mencatat jalannya, amplitudo kedua jalan dijumlahkan, bukan peluangnya. Kedua proyektornya memenuhi $P_{\mathbf n}+P_{-\mathbf n}=1$, jadi keadaannya kembali menjadi $+z$ yang semula. Bagian yang $-z$ nol.`,
      r`As nothing records the way, the amplitudes of the two ways add, not the probabilities. The two projectors satisfy $P_{\mathbf n}+P_{-\mathbf n}=1$, so the state is the original $+z$ again. The fraction of $-z$ is zero.`], 0),
    part([r`Sebuah berkas $+z$ melewati 6 magnet berturut-turut. Arah setiap magnet diputar 15° dari yang sebelumnya, sehingga yang terakhir tegak lurus terhadap $z$. Di setiap magnet hanya bagian $+$ yang diteruskan. Berapa bagian yang lolos dari keenamnya?`, r`A $+z$ beam passes 6 magnets in a row. The direction of each magnet is turned by 15° from the one before, so that the last is perpendicular to $z$. At each magnet only the $+$ part goes on. What fraction passes all six?`], '', cos(7.5 * deg) ** 12,
      [r`Di setiap magnet peluangnya $\cos^2\frac{15^\circ}2$. Enam kali berturut-turut:

$$\left(\cos^27.5^\circ\right)^6=${f(cos(7.5 * deg) ** 12)}$$

Kalau hanya dipakai satu magnet di 90°, yang lolos 0.5. Jadi putaran dengan banyak langkah kecil kehilangan lebih sedikit atom.`,
      r`At each magnet the probability is $\cos^2\frac{15^\circ}2$. Six times in a row:

$$\left(\cos^27.5^\circ\right)^6=${f(cos(7.5 * deg) ** 12)}$$

With just one magnet at 90°, 0.5 would pass. So turning in many small steps loses fewer atoms.`]),
    part([r`Berkas lain berisi atom dengan spin 1, yang punya tiga hasil: $m=1,0,-1$. Hanya atom dengan $m=0$ di arah $z$ yang diteruskan ke magnet yang miring 60°. Berapa peluang atom itu mendapat $m=0$ lagi, di arah yang baru?`, r`Another beam contains atoms of spin 1, with three results: $m=1,0,-1$. Only the atoms with $m=0$ along $z$ go on to a magnet tilted by 60°. What is the probability that such an atom gives $m=0$ again, along the new direction?`], '', 0.25,
      [r`Untuk spin 1, keadaan dengan $m=0$ di arah $\mathbf n$ berperilaku seperti vektor biasa $\mathbf n$ di ruang tiga dimensi. (Contohnya fungsi $Y_{10}\propto\cos\theta=\frac zr$ untuk orbit.) Jadi hasil kali dalam dua keadaan seperti itu sama dengan hasil kali titik kedua arahnya, $\cos60^\circ=\frac12$, dan peluangnya $\frac14$.

Di 90° peluangnya nol, berbeda dengan spin $\frac12$.`,
      r`For spin 1 the state with $m=0$ along $\mathbf n$ behaves like the ordinary vector $\mathbf n$ in three-dimensional space. (An example is the function $Y_{10}\propto\cos\theta=\frac zr$ for orbits.) So the inner product of two such states equals the dot product of their directions, $\cos60^\circ=\frac12$, and the probability is $\frac14$.

At 90° the probability is zero, unlike for spin $\frac12$.`])),

  exam('sp-x-vektor', 'sp-vektor', 35, ['Mendekati sudut yang tajam', 'Approaching a sharp corner'],
    [r`Fungsi $|x|$ punya sudut yang tajam di $x=0$. Kita ingin mendekatinya di $[-1,1]$ dengan sebuah polinomial $p(x)$. Ukuran kesalahannya adalah **galat kuadrat** $\int_{-1}^1(|x|-p)^2dx$, yaitu kuadrat panjang dari $|x|-p$ di ruang vektor fungsi dengan hasil kali dalam $\langle f,g\rangle=\int_{-1}^1fg\,dx$.

Basis ortogonalnya polinomial Legendre:

$$P_0=1,\quad P_2=\frac{3x^2-1}2,\quad P_4=\frac{35x^4-30x^2+3}8$$

dengan $\lVert P_k\rVert^2=\frac2{2k+1}$. Kita tulis $p=\sum c_kP_k$. Polinomial $P_1$ dan $P_3$ ganjil dan tidak diperlukan, karena $|x|$ genap.

Bagian (f) berdiri sendiri, dan memakai aturan yang sama untuk vektor kompleks.`,
    r`The function $|x|$ has a sharp corner at $x=0$. We want to approximate it on $[-1,1]$ by a polynomial $p(x)$. The measure of the error is the **squared error** $\int_{-1}^1(|x|-p)^2dx$, the squared length of $|x|-p$ in the vector space of functions with the inner product $\langle f,g\rangle=\int_{-1}^1fg\,dx$.

An orthogonal basis is formed by the Legendre polynomials:

$$P_0=1,\quad P_2=\frac{3x^2-1}2,\quad P_4=\frac{35x^4-30x^2+3}8$$

with $\lVert P_k\rVert^2=\frac2{2k+1}$. We write $p=\sum c_kP_k$. The polynomials $P_1$ and $P_3$ are odd and are not needed, because $|x|$ is even.

Part (f) stands on its own, and uses the same rules for complex vectors.`], {},
    [r`Pendekatan terbaik adalah proyeksi, jadi $c_k=\frac{\langle P_k,|x|\rangle}{\lVert P_k\rVert^2}$. Galat kuadratnya bisa dihitung dengan teorema Pythagoras: $\lVert|x|\rVert^2-\sum c_k^2\lVert P_k\rVert^2$.`, r`The best approximation is the projection, so $c_k=\frac{\langle P_k,|x|\rangle}{\lVert P_k\rVert^2}$. The squared error follows from Pythagoras' theorem: $\lVert|x|\rVert^2-\sum c_k^2\lVert P_k\rVert^2$.`],
    part([r`Berapa koefisien $c_2$ di pendekatan terbaik?`, r`What is the coefficient $c_2$ of the best approximation?`], '', 0.625,
      [r`$\lVert P_2\rVert^2=\frac25$. Fungsinya genap, jadi integralnya dua kali integral dari 0 sampai 1:

$$c_2=\frac52\cdot2\int_0^1x\cdot\frac{3x^2-1}2\,dx=5\left(\frac38-\frac14\right)=\frac58$$`,
      r`$\lVert P_2\rVert^2=\frac25$. The function is even, so the integral is twice that from 0 to 1:

$$c_2=\frac52\cdot2\int_0^1x\cdot\frac{3x^2-1}2\,dx=5\left(\frac38-\frac14\right)=\frac58$$`]),
    part([r`Parabola terbaik adalah $p=c_0P_0+c_2P_2$. Berapa nilainya di $x=0$?`, r`The best parabola is $p=c_0P_0+c_2P_2$. What is its value at $x=0$?`], '', 0.1875,
      [r`$c_0=\frac12\int_{-1}^1|x|\,dx=\frac12$, dan $P_2(0)=-\frac12$. Jadi $p(0)=\frac12-\frac58\cdot\frac12=\frac3{16}$. Nilai $|x|$ di sana 0, jadi parabolanya memotong sudutnya.`,
      r`$c_0=\frac12\int_{-1}^1|x|\,dx=\frac12$, and $P_2(0)=-\frac12$. So $p(0)=\frac12-\frac58\cdot\frac12=\frac3{16}$. The value of $|x|$ there is 0, so the parabola cuts off the corner.`]),
    part([r`Berapa galat kuadrat parabola terbaik itu?`, r`What is the squared error of that best parabola?`], '', 1 / 96,
      [r`$\lVert|x|\rVert^2=\int_{-1}^1x^2dx=\frac23$. Kurangi dengan kuadrat panjang kedua komponennya:

$$\frac23-\frac14\cdot2-\frac{25}{64}\cdot\frac25=\frac1{96}=${f(1 / 96)}$$`,
      r`$\lVert|x|\rVert^2=\int_{-1}^1x^2dx=\frac23$. Subtract the squared lengths of the two components:

$$\frac23-\frac14\cdot2-\frac{25}{64}\cdot\frac25=\frac1{96}=${f(1 / 96)}$$`]),
    part([r`Sekarang kita tambahkan suku $c_4P_4$. Berapa $c_4$?`, r`Now we add a term $c_4P_4$. What is $c_4$?`], '', -0.1875,
      [r`$\lVert P_4\rVert^2=\frac29$, jadi

$$c_4=\frac92\cdot2\int_0^1xP_4\,dx=\frac98\left(\frac{35}6-\frac{30}4+\frac32\right)=-\frac3{16}$$

Koefisien $c_0$ dan $c_2$ tidak berubah, karena basisnya ortogonal.`,
      r`$\lVert P_4\rVert^2=\frac29$, so

$$c_4=\frac92\cdot2\int_0^1xP_4\,dx=\frac98\left(\frac{35}6-\frac{30}4+\frac32\right)=-\frac3{16}$$

The coefficients $c_0$ and $c_2$ do not change, because the basis is orthogonal.`]),
    part([r`Setelah $c_4P_4$ ditambahkan, galat kuadratnya menjadi berapa persen dari galat kuadrat di (c)?`, r`After $c_4P_4$ is added, what percentage of the squared error in (c) remains?`], '%', 25,
      [r`Galatnya berkurang sebesar $c_4^2\lVert P_4\rVert^2=\frac9{256}\cdot\frac29=\frac1{128}$. Yang tersisa $\frac1{96}-\frac1{128}=\frac1{384}$, yaitu $\frac14$ dari yang semula.`,
      r`The error drops by $c_4^2\lVert P_4\rVert^2=\frac9{256}\cdot\frac29=\frac1{128}$. What remains is $\frac1{96}-\frac1{128}=\frac1{384}$, which is $\frac14$ of the earlier value.`]),
    part([r`Di $\mathbb C^2$ hasil kali dalamnya $\langle u,v\rangle=\bar u_1v_1+\bar u_2v_2$. Dua keadaan yang belum dinormalkan adalah $u=(1,2i)$ dan $v=(3,1-i)$. Berapa peluang $\frac{|\langle u,v\rangle|^2}{\lVert u\rVert^2\lVert v\rVert^2}$ untuk menemukan keadaan $v$ sebagai $u$?`, r`In $\mathbb C^2$ the inner product is $\langle u,v\rangle=\bar u_1v_1+\bar u_2v_2$. Two states, not yet normalised, are $u=(1,2i)$ and $v=(3,1-i)$. What is the probability $\frac{|\langle u,v\rangle|^2}{\lVert u\rVert^2\lVert v\rVert^2}$ of finding the state $v$ to be $u$?`], '', 5 / 55,
      [r`Komponen $u$ dikonjugatkan: $\langle u,v\rangle=1\cdot3+(-2i)(1-i)=3-2i-2=1-2i$. Kuadrat modulusnya 5. Kuadrat panjangnya $\lVert u\rVert^2=5$ dan $\lVert v\rVert^2=9+2=11$. Peluangnya $\frac5{55}=\frac1{11}$.`,
      r`The components of $u$ are conjugated: $\langle u,v\rangle=1\cdot3+(-2i)(1-i)=3-2i-2=1-2i$. Its squared modulus is 5. The squared lengths are $\lVert u\rVert^2=5$ and $\lVert v\rVert^2=9+2=11$. The probability is $\frac5{55}=\frac1{11}$.`])),

  exam('sp-x-spektral', 'sp-spektral', 35, ['Satu matriks, enam fungsi', 'One matrix, six functions'],
    [r`Sebuah sistem dua keadaan punya hamiltonian

$$H=\begin{bmatrix}2&1-i\\1+i&3\end{bmatrix}$$

dalam satuan tempat $\hbar=1$. Untuk matriks Hermitian, sebuah fungsi $f(H)$ dihitung dengan mengganti setiap nilai eigen $\lambda$ dengan $f(\lambda)$, sedangkan vektor eigennya tetap.

$\operatorname{tr}$ berarti jumlah elemen diagonal, dan $H_{12}$ elemen di baris 1 dan kolom 2. Tulisan $\lVert\cdot\rVert$ di bagian (f) berarti norma operator, yaitu faktor perbesaran terbesar yang bisa diberikan operator itu kepada sebuah vektor.`,
    r`A two-state system has the Hamiltonian

$$H=\begin{bmatrix}2&1-i\\1+i&3\end{bmatrix}$$

in units with $\hbar=1$. For a Hermitian matrix a function $f(H)$ is computed by replacing each eigenvalue $\lambda$ by $f(\lambda)$, while the eigenvectors stay the same.

$\operatorname{tr}$ means the sum of the diagonal elements, and $H_{12}$ is the element in row 1 and column 2. In part (f) $\lVert\cdot\rVert$ means the operator norm, the largest factor by which the operator can stretch a vector.`], {},
    [r`Cari dulu kedua nilai eigennya. Karena hanya ada dua, setiap fungsi $f(H)$ bisa ditulis sebagai $\alpha H+\beta$, dengan $\alpha$ dan $\beta$ dipilih supaya cocok di kedua nilai eigen.`, r`Find the two eigenvalues first. As there are only two, every function $f(H)$ can be written as $\alpha H+\beta$, with $\alpha$ and $\beta$ chosen to fit at both eigenvalues.`],
    part([r`Berapa elemen kiri atas dari $\sqrt H$, yaitu akar dengan nilai eigen positif?`, r`What is the top left element of $\sqrt H$, the root with positive eigenvalues?`], '', 4 / 3,
      [r`Jumlah diagonalnya 5 dan determinannya $6-|1-i|^2=4$. Jadi $\lambda^2-5\lambda+4=0$, dan nilai eigennya 1 dan 4.

Fungsi linear yang memberi $\sqrt1=1$ di $\lambda=1$ dan $\sqrt4=2$ di $\lambda=4$ adalah $\frac{\lambda+2}3$. Jadi $\sqrt H=\frac{H+2}3$, dan elemen kiri atasnya $\frac{2+2}3=\frac43$.`,
      r`The trace is 5 and the determinant $6-|1-i|^2=4$. So $\lambda^2-5\lambda+4=0$, and the eigenvalues are 1 and 4.

The linear function that gives $\sqrt1=1$ at $\lambda=1$ and $\sqrt4=2$ at $\lambda=4$ is $\frac{\lambda+2}3$. So $\sqrt H=\frac{H+2}3$, and its top left element is $\frac{2+2}3=\frac43$.`]),
    part([r`Berapa $\operatorname{tr}e^{-H}$? (Di fisika statistik ini fungsi partisi pada $k_BT=1$.)`, r`What is $\operatorname{tr}e^{-H}$? (In statistical physics this is the partition function at $k_BT=1$.)`], '', exp(-1) + exp(-4),
      [r`Trace adalah jumlah nilai eigen, dan nilai eigen $e^{-H}$ adalah $e^{-1}$ dan $e^{-4}$. Jumlahnya ${f(exp(-1) + exp(-4), 4)}.`, r`The trace is the sum of the eigenvalues, and the eigenvalues of $e^{-H}$ are $e^{-1}$ and $e^{-4}$. Their sum is ${f(exp(-1) + exp(-4), 4)}.`]),
    part([r`Pada waktu 0 sistemnya berada di keadaan $(1,0)$. Keadaannya berkembang menurut $e^{-iHt}$. Berapa peluang terbesar, sepanjang waktu, untuk menemukannya di $(0,1)$?`, r`At time 0 the system is in the state $(1,0)$. It evolves by $e^{-iHt}$. What is the largest probability, over all times, of finding it in $(0,1)$?`], '', 8 / 9,
      [r`Tulis $e^{-iHt}=\alpha H+\beta$. Kemiringannya $\alpha=\frac{e^{-4it}-e^{-it}}{4-1}$. Elemen di luar diagonal hanya datang dari $\alpha H$, jadi amplitudonya $\alpha H_{21}$ dengan $|H_{21}|=\sqrt2$.

Selisih dua bilangan bermodulus 1 paling besar 2. Jadi modulus amplitudonya paling besar $\frac{2\sqrt2}3$, dan peluangnya $\frac89$.`,
      r`Write $e^{-iHt}=\alpha H+\beta$. The slope is $\alpha=\frac{e^{-4it}-e^{-it}}{4-1}$. The off-diagonal element comes from $\alpha H$ only, so the amplitude is $\alpha H_{21}$ with $|H_{21}|=\sqrt2$.

The difference of two numbers of modulus 1 is at most 2. So the modulus of the amplitude is at most $\frac{2\sqrt2}3$, and the probability $\frac89$.`]),
    part([r`Pada waktu $t$ berapa peluang terbesar itu tercapai untuk pertama kali?`, r`At which time $t$ is that largest probability reached for the first time?`], '', PI / 3,
      [r`$e^{-4it}$ dan $e^{-it}$ harus berlawanan, jadi beda fasenya $3t=\pi$. Hasilnya $t=\frac\pi3=${f(PI / 3, 4)}$.`, r`$e^{-4it}$ and $e^{-it}$ must be opposite, so their phase difference is $3t=\pi$. The result is $t=\frac\pi3=${f(PI / 3, 4)}$.`]),
    part([r`Sebuah besaran $K$ komut dengan $H$. Diketahui $K_{11}=0$ dan $\operatorname{tr}K=1$. Berapa nilai eigen $K$ yang terbesar?`, r`A quantity $K$ commutes with $H$. Given $K_{11}=0$ and $\operatorname{tr}K=1$. What is the largest eigenvalue of $K$?`], '', 2,
      [r`Kedua nilai eigen $H$ berbeda, jadi setiap matriks yang komut dengannya punya vektor eigen yang sama, dan bisa ditulis $K=\alpha H+\beta$.

Dari $K_{11}=0$: $2\alpha+\beta=0$. Dari trace-nya: $5\alpha+2\beta=1$. Penyelesaiannya $\alpha=1$ dan $\beta=-2$, jadi $K=H-2$. Nilai eigennya $1-2=-1$ dan $4-2=2$.`,
      r`The two eigenvalues of $H$ differ, so every matrix that commutes with it has the same eigenvectors, and can be written $K=\alpha H+\beta$.

From $K_{11}=0$: $2\alpha+\beta=0$. From the trace: $5\alpha+2\beta=1$. The solution is $\alpha=1$ and $\beta=-2$, so $K=H-2$. Its eigenvalues are $1-2=-1$ and $4-2=2$.`], 0),
    part([r`Komputer kuantum sering memecah $H=A+B$ dan menjalankan kedua bagiannya bergantian. $e^{-iHt}$ untuk $t=1$ didekati dengan $\left(e^{-iA/n}e^{-iB/n}\right)^n$. Galat satu langkah paling besar $\frac{\lVert[A,B]\rVert}{2n^2}$, dan galat dari $n$ langkah paling besar jumlahnya. Misalkan $\lVert[A,B]\rVert=2.83$. Berapa $n$ terkecil yang **menjamin** galat total tidak lebih dari 0.01?`, r`Quantum computers often split $H=A+B$ and run the two parts in turn. $e^{-iHt}$ for $t=1$ is approximated by $\left(e^{-iA/n}e^{-iB/n}\right)^n$. The error of one step is at most $\frac{\lVert[A,B]\rVert}{2n^2}$, and the error of $n$ steps at most their sum. Let $\lVert[A,B]\rVert=2.83$. What is the smallest $n$ that **guarantees** a total error of no more than 0.01?`], '', 142,
      [r`Galat totalnya paling besar $n\cdot\frac{2.83}{2n^2}=\frac{1.415}n$. Syarat $\frac{1.415}n\le0.01$ memberi $n\ge141.5$. Bilangan bulat terkecil adalah 142.`, r`The total error is at most $n\cdot\frac{2.83}{2n^2}=\frac{1.415}n$. The condition $\frac{1.415}n\le0.01$ gives $n\ge141.5$. The smallest integer is 142.`], 0)),
];

export const SP_MOTION_EXAMS = [
  exam('sp-x-dirac', 'sp-dirac', 40, ['Serapan dan ikatan', 'Absorption and binding'],
    [r`Soal ini punya tiga bagian yang memakai kelengkapan dengan cara berbeda.

**Serapan, bagian (a) dan (b).** Sebuah elektron berada di kotak satu dimensi dengan dinding tak hingga, di tingkat $k$. Kekuatan osilator untuk pindah ke tingkat $n$ adalah

$$f_{nk}=\frac{64n^2k^2}{\pi^2(n^2-k^2)^3}$$

kalau $n-k$ ganjil, dan nol kalau $n-k$ genap. Nilainya positif untuk serapan ($n>k$) dan negatif untuk pancaran ($n<k$). Jumlah $f_{nk}$ atas semua $n$ selalu 1.

**Ikatan, bagian (c) sampai (e).** Sebuah elektron berada di dekat dua sumur delta yang sama kuat, dengan jarak $d=0.3$ nm. Kalau hanya ada **satu** sumur, elektron terikat dengan energi 2 eV. Untuk dua sumur berlaku $\kappa=\kappa_0(1\pm e^{-\kappa d})$, dengan tanda $+$ untuk keadaan genap dan $-$ untuk keadaan ganjil. Energi ikatnya $\frac{\hbar^2\kappa^2}{2m}$, dan $\kappa_0$ adalah nilai $\kappa$ untuk satu sumur. Pakai $\frac{\hbar^2}{2m}=0.0381$ eV nm².

**Fase, bagian (f).** Amplitudo partikel bebas untuk menempuh jarak $x$ dalam waktu $t$ punya fase $\frac{mx^2}{2\hbar t}$.`,
    r`This problem has three pieces that use completeness in different ways.

**Absorption, parts (a) and (b).** An electron is in a one-dimensional box with infinite walls, in the level $k$. The oscillator strength for going to the level $n$ is

$$f_{nk}=\frac{64n^2k^2}{\pi^2(n^2-k^2)^3}$$

if $n-k$ is odd, and zero if $n-k$ is even. It is positive for absorption ($n>k$) and negative for emission ($n<k$). The sum of $f_{nk}$ over all $n$ is always 1.

**Binding, parts (c) to (e).** An electron is near two delta wells of equal strength, a distance $d=0.3$ nm apart. If there is only **one** well, the electron is bound with an energy of 2 eV. For two wells $\kappa=\kappa_0(1\pm e^{-\kappa d})$, with the sign $+$ for the even state and $-$ for the odd state. The binding energy is $\frac{\hbar^2\kappa^2}{2m}$, and $\kappa_0$ is the value of $\kappa$ for one well. Use $\frac{\hbar^2}{2m}=0.0381$ eV nm².

**Phase, part (f).** The amplitude for a free particle to cover the distance $x$ in the time $t$ has the phase $\frac{mx^2}{2\hbar t}$.`], {},
    [r`Jangan menjumlahkan deret tak hingga: pakai aturan bahwa jumlahnya 1. Persamaan untuk $\kappa$ bisa diselesaikan dengan mencoba: masukkan sebuah tebakan di ruas kanan, dan pakai hasilnya sebagai tebakan berikutnya.`, r`Do not add up an infinite series: use the rule that the sum is 1. The equation for $\kappa$ can be solved by trial: put a guess into the right side, and use the result as the next guess.`],
    part([r`Elektron berada di keadaan dasar, $k=1$. Berapa persen dari serapan total yang ada di **semua** garis selain $1\to2$?`, r`The electron is in the ground state, $k=1$. What percentage of the total absorption is in **all** lines other than $1\to2$?`], '%', 100 * (1 - strength(2, 1)),
      [r`Untuk $k=1$ dan $n=2$: $f_{21}=\frac{64\cdot4}{\pi^2\cdot27}=\frac{256}{27\pi^2}=${f(strength(2, 1), 4)}$. Totalnya 1, jadi sisanya ${f(100 * (1 - strength(2, 1)))}%.`,
      r`For $k=1$ and $n=2$: $f_{21}=\frac{64\cdot4}{\pi^2\cdot27}=\frac{256}{27\pi^2}=${f(strength(2, 1), 4)}$. The total is 1, so the rest is ${f(100 * (1 - strength(2, 1)))}%.`]),
    part([r`Sekarang elektron berada di $k=2$. Berapa jumlah kekuatan osilator untuk semua transisi **naik**, yaitu ke $n=3,5,7,\dots$?`, r`Now the electron is in $k=2$. What is the sum of the oscillator strengths of all **upward** transitions, to $n=3,5,7,\dots$?`], '', 1 - strength(1, 2),
      [r`Satu-satunya transisi turun adalah ke $n=1$, dengan $f_{12}=\frac{256}{\pi^2(1-4)^3}=${f(strength(1, 2))}$. Totalnya tetap 1, jadi semua transisi naik bersama berjumlah $1-f_{12}=${f(1 - strength(1, 2), 4)}$.`,
      r`The only downward transition is to $n=1$, with $f_{12}=\frac{256}{\pi^2(1-4)^3}=${f(strength(1, 2))}$. The total is still 1, so all upward transitions together add up to $1-f_{12}=${f(1 - strength(1, 2), 4)}$.`]),
    part([r`Berapa energi ikat keadaan **genap** di kedua sumur? Jawab dalam **eV**.`, r`What is the binding energy of the **even** state in the two wells? Answer in **eV**.`], '', 2 * (kEven / k0) ** 2,
      [r`Untuk satu sumur $\kappa_0=\sqrt{\frac{2}{0.0381}}=${f(k0, 4)}$ per nm.

Selesaikan $\kappa=\kappa_0(1+e^{-0.3\kappa})$ dengan mencoba berulang. Hasilnya $\kappa=${f(kEven, 4)}$ per nm. Energinya sebanding dengan $\kappa^2$, jadi $2\left(\frac\kappa{\kappa_0}\right)^2=${f(2 * (kEven / k0) ** 2)}$ eV. Elektronnya terikat lebih kuat daripada di satu sumur.`,
      r`For one well $\kappa_0=\sqrt{\frac{2}{0.0381}}=${f(k0, 4)}$ per nm.

Solve $\kappa=\kappa_0(1+e^{-0.3\kappa})$ by repeated trial. The result is $\kappa=${f(kEven, 4)}$ per nm. The energy is proportional to $\kappa^2$, so $2\left(\frac\kappa{\kappa_0}\right)^2=${f(2 * (kEven / k0) ** 2)}$ eV. The electron is bound more strongly than in one well.`]),
    part([r`Berapa energi ikat keadaan **ganjil**? Jawab dalam **eV**.`, r`What is the binding energy of the **odd** state? Answer in **eV**.`], '', 2 * (kOdd / k0) ** 2,
      [r`Dengan tanda minus penyelesaiannya $\kappa=${f(kOdd, 4)}$ per nm (bukan penyelesaian $\kappa=0$, yang tidak menggambarkan keadaan terikat). Energinya ${f(2 * (kOdd / k0) ** 2)} eV.`,
      r`With the minus sign the solution is $\kappa=${f(kOdd, 4)}$ per nm (not the solution $\kappa=0$, which describes no bound state). The energy is ${f(2 * (kOdd / k0) ** 2)} eV.`]),
    part([r`Kedua sumur didekatkan. Di bawah jarak berapa keadaan ganjil tidak lagi ada? Jawab dalam **nm**.`, r`The two wells are brought closer. Below which distance does the odd state no longer exist? Answer in **nm**.`], '', 1 / k0,
      [r`Kedua ruas $\kappa=\kappa_0(1-e^{-\kappa d})$ nol di $\kappa=0$. Penyelesaian lain dengan $\kappa>0$ hanya ada kalau ruas kanan mula-mula naik lebih cepat dari ruas kiri. Kemiringannya di nol $\kappa_0d$, jadi syaratnya $\kappa_0d>1$. Batasnya $d=\frac1{\kappa_0}=${f(1 / k0)}$ nm.`,
      r`Both sides of $\kappa=\kappa_0(1-e^{-\kappa d})$ are zero at $\kappa=0$. Another solution with $\kappa>0$ exists only if the right side at first rises faster than the left. Its slope at zero is $\kappa_0d$, so the condition is $\kappa_0d>1$. The limit is $d=\frac1{\kappa_0}=${f(1 / k0)}$ nm.`]),
    part([r`Sebuah elektron bebas menempuh 1 µm dalam 1 ps. Berapa fase amplitudonya, dalam radian?`, r`A free electron covers 1 µm in 1 ps. What is the phase of its amplitude, in radians?`], '', (ME * 1e-12) / (2 * HB * 1e-12),
      [r`$\frac{mx^2}{2\hbar t}=\frac{9.11\times10^{-31}\cdot(10^{-6})^2}{2\cdot1.055\times10^{-34}\cdot10^{-12}}=${f((ME * 1e-12) / (2 * HB * 1e-12), 4)}$ radian, yaitu ratusan putaran.

Lintasan yang sedikit berbeda punya fase yang sangat berbeda, jadi sumbangannya saling menghapus. Hanya di sekitar lintasan klasik fasenya hampir sama. Karena itu elektron ini tampak bergerak menurut mekanika klasik.`,
      r`$\frac{mx^2}{2\hbar t}=\frac{9.11\times10^{-31}\cdot(10^{-6})^2}{2\cdot1.055\times10^{-34}\cdot10^{-12}}=${f((ME * 1e-12) / (2 * HB * 1e-12), 4)}$ radians, which is hundreds of turns.

Paths that differ a little have very different phases, so their contributions cancel. Only around the classical path are the phases nearly equal. That is why this electron appears to move by classical mechanics.`])),

  exam('sp-x-cocok', 'sp-cocok', 30, ['Urutan pertanyaan', 'The order of questions'],
    [r`Sebuah spin $\frac12$ pasti $+$ di arah yang membentuk sudut $\theta=50^\circ$ dengan sumbu $z$, dan yang bayangannya di bidang $xy$ membentuk sudut $\varphi=30^\circ$ dengan sumbu $x$. Vektor Bloch-nya $(x,y,z)=(\langle\sigma_x\rangle,\langle\sigma_y\rangle,\langle\sigma_z\rangle)$ menunjuk ke arah itu dan panjangnya 1.

Bagian (a) sampai (d) tentang spin ini. Hasil pengukuran $\sigma_x$ atau $\sigma_y$ selalu $+1$ atau $-1$.

Bagian (e) dan (f) tentang sistem lain: osilator harmonik dengan keadaan energi $|n\rangle$, dan atom hidrogen.`,
    r`A spin $\frac12$ is certainly $+$ along a direction that makes the angle $\theta=50^\circ$ with the $z$ axis, and whose shadow in the $xy$ plane makes the angle $\varphi=30^\circ$ with the $x$ axis. Its Bloch vector $(x,y,z)=(\langle\sigma_x\rangle,\langle\sigma_y\rangle,\langle\sigma_z\rangle)$ points that way and has length 1.

Parts (a) to (d) are about this spin. A measurement of $\sigma_x$ or $\sigma_y$ always gives $+1$ or $-1$.

Parts (e) and (f) are about other systems: the harmonic oscillator with its energy states $|n\rangle$, and the hydrogen atom.`], {},
    [r`$x=\sin\theta\cos\varphi$, $y=\sin\theta\sin\varphi$, $z=\cos\theta$. Peluang $+$ di sebuah sumbu adalah $\frac{1+\text{komponennya}}2$. Setelah pengukuran, vektor Bloch-nya berada di sumbu yang diukur.`, r`$x=\sin\theta\cos\varphi$, $y=\sin\theta\sin\varphi$, $z=\cos\theta$. The probability of $+$ along an axis is $\frac{1+\text{the component}}2$. After the measurement the Bloch vector lies along the measured axis.`],
    part([r`Berapa hasil kali ketidakpastian $\Delta\sigma_x\,\Delta\sigma_y$?`, r`What is the product of uncertainties $\Delta\sigma_x\,\Delta\sigma_y$?`], '', sqrt((1 - ax * ax) * (1 - ay * ay)),
      [r`$\sigma_x^2=1$, jadi $(\Delta\sigma_x)^2=1-x^2$ dan $(\Delta\sigma_y)^2=1-y^2$. Dengan $x=${f(ax)}$ dan $y=${f(ay)}$:

$$\sqrt{(1-${f(ax * ax)})(1-${f(ay * ay)})}=${f(sqrt((1 - ax * ax) * (1 - ay * ay)))}$$`,
      r`$\sigma_x^2=1$, so $(\Delta\sigma_x)^2=1-x^2$ and $(\Delta\sigma_y)^2=1-y^2$. With $x=${f(ax)}$ and $y=${f(ay)}$:

$$\sqrt{(1-${f(ax * ax)})(1-${f(ay * ay)})}=${f(sqrt((1 - ax * ax) * (1 - ay * ay)))}$$`]),
    part([r`Prinsip ketidakpastian yang biasa memberi batas $\Delta\sigma_x\,\Delta\sigma_y\ge\frac12\left|\langle[\sigma_x,\sigma_y]\rangle\right|$. Berapa persen hasil dari (a) di atas batas itu?`, r`The usual uncertainty principle gives the bound $\Delta\sigma_x\,\Delta\sigma_y\ge\frac12\left|\langle[\sigma_x,\sigma_y]\rangle\right|$. By what percentage does the result of (a) exceed this bound?`], '%', 100 * (sqrt((1 - ax * ax) * (1 - ay * ay)) / az - 1),
      [r`$[\sigma_x,\sigma_y]=2i\sigma_z$, jadi batasnya $|z|=\cos50^\circ=${f(az)}$. Hasil dari (a) lebih besar ${f(100 * (sqrt((1 - ax * ax) * (1 - ay * ay)) / az - 1))}%. Selisihnya datang dari kovariansi, dan ketaksamaan Schrödinger memberi nilai (a) dengan tepat.`,
      r`$[\sigma_x,\sigma_y]=2i\sigma_z$, so the bound is $|z|=\cos50^\circ=${f(az)}$. The result of (a) is larger by ${f(100 * (sqrt((1 - ax * ax) * (1 - ay * ay)) / az - 1))}%. The difference comes from the covariance, and Schrödinger's inequality gives the value of (a) exactly.`]),
    part([r`$\sigma_x$ diukur, dan segera sesudahnya $\sigma_y$. Berapa peluang mendapat $+$ dan kemudian $+$?`, r`$\sigma_x$ is measured, and $\sigma_y$ immediately after it. What is the probability of getting $+$ and then $+$?`], '', (1 + ax) / 4,
      [r`Peluang $+$ yang pertama $\frac{1+x}2$. Sesudah itu spinnya menunjuk ke $x$, dan komponen $y$-nya nol, jadi peluang $+$ yang kedua $\frac12$. Hasil kalinya $\frac{1+x}4=${f((1 + ax) / 4)}$.`,
      r`The probability of the first $+$ is $\frac{1+x}2$. After that the spin points along $x$ and its $y$ component is zero, so the probability of the second $+$ is $\frac12$. The product is $\frac{1+x}4=${f((1 + ax) / 4)}$.`]),
    part([r`Sekarang urutannya dibalik: $\sigma_y$ diukur dulu, kemudian $\sigma_x$. Berapa peluang mendapat $+$ dan kemudian $+$?`, r`Now the order is reversed: $\sigma_y$ is measured first, and then $\sigma_x$. What is the probability of getting $+$ and then $+$?`], '', (1 + ay) / 4,
      [r`Dengan cara yang sama $\frac{1+y}2\cdot\frac12=${f((1 + ay) / 4)}$. Hasilnya berbeda dari (c). Itu harus begitu, karena $\sigma_x$ dan $\sigma_y$ tidak komut.`,
      r`In the same way $\frac{1+y}2\cdot\frac12=${f((1 + ay) / 4)}$. The result differs from (c). It has to, because $\sigma_x$ and $\sigma_y$ do not commute.`]),
    part([r`Untuk osilator harmonik kita tulis semua elemen matriks $\langle n|\hat x^2|k\rangle$ dengan $n,k=0,1,\dots,5$. Itu 36 bilangan. Berapa banyak yang **tidak** nol?`, r`For the harmonic oscillator we write down all matrix elements $\langle n|\hat x^2|k\rangle$ with $n,k=0,1,\dots,5$. These are 36 numbers. How many are **not** zero?`], '', 14,
      [r`$\hat x^2$ sebanding dengan $(a+a^\dagger)^2=a^2+a^{\dagger2}+aa^\dagger+a^\dagger a$. Suku-sukunya mengubah $k$ sebanyak $-2$, $+2$, atau 0.

Untuk $n=k$ ada 6 elemen. Untuk $n=k+2$ ada 4 (dari $k=0$ sampai 3), dan untuk $n=k-2$ juga 4. Semuanya 14.

Paritas saja masih mengizinkan 18 elemen. Empat sisanya, yaitu $n=k\pm4$, nol karena operator tangganya hanya bisa melangkah dua kali.`,
      r`$\hat x^2$ is proportional to $(a+a^\dagger)^2=a^2+a^{\dagger2}+aa^\dagger+a^\dagger a$. Its terms change $k$ by $-2$, $+2$ or 0.

For $n=k$ there are 6 elements. For $n=k+2$ there are 4 (from $k=0$ to 3), and for $n=k-2$ also 4. In total 14.

Parity alone would still allow 18 elements. The remaining four, $n=k\pm4$, vanish because the ladder operators can take only two steps.`], 0),
    part([r`Elektron di atom hidrogen berada di keadaan dengan $n=4$, $\ell=2$, dan $m=1$. Kita menghitung spin elektron, tetapi tidak spin inti. Berapa banyak keadaan yang punya energi, $L^2$, dan $L_z$ yang sama dengan itu?`, r`The electron of a hydrogen atom is in a state with $n=4$, $\ell=2$ and $m=1$. We count the spin of the electron, but not that of the nucleus. How many states have the same energy, $L^2$ and $L_z$ as this one?`], '', 2,
      [r`Himpunan lengkapnya $(n,\ell,m,m_s)$. Tiga yang pertama sudah ditentukan, dan yang tersisa $m_s=\pm\frac12$. Jadi ada 2 keadaan. Sebagai perbandingan, seluruh tingkat $n=4$ berisi $2n^2=32$ keadaan.`,
      r`The complete set is $(n,\ell,m,m_s)$. The first three are fixed, and $m_s=\pm\frac12$ is left. So there are 2 states. For comparison, the whole level $n=4$ contains $2n^2=32$ states.`], 0)),

  exam('sp-x-waktu', 'sp-waktu', 40, ['Dari tingkat Landau ke lensa elektron', 'From Landau levels to an electron lens'],
    [r`**Bagian (a) sampai (c).** Elektron bergerak di lapisan tipis indium antimonida (InSb), tegak lurus terhadap medan magnet $B=5$ T. Di dalam kristal ini elektron berperilaku seolah-olah massanya $m^*=0.014m_e$. Energinya tingkat Landau, $E_n=\hbar\omega_c\left(n+\frac12\right)$ dengan $\omega_c=\frac{eB}{m^*}$.

**Bagian (d).** Sebuah cermin bermassa 1 gram bergerak bebas. Posisinya diukur dua kali, dan ketelitian bersama kedua pengukuran dibatasi oleh $\sqrt{\frac{\hbar t}m}$.

**Bagian (e) dan (f).** Paket gelombang sebuah elektron bebas berbentuk Gauss, dengan $\Delta x=10$ nm pada $t=0$. Kovariansinya $C=\frac12\langle xp+px\rangle-\langle x\rangle\langle p\rangle=-2\hbar$. Tanda minus berarti bagian depan paketnya lebih lambat daripada bagian belakangnya. Lebarnya berubah menurut

$$(\Delta x)^2(t)=(\Delta x)_0^2+\frac{2Ct}m+\frac{(\Delta p)^2t^2}{m^2}$$

Untuk paket Gauss ketaksamaan Schrödinger menjadi persamaan: $(\Delta x)^2(\Delta p)^2=C^2+\frac{\hbar^2}4$.`,
    r`**Parts (a) to (c).** Electrons move in a thin layer of indium antimonide (InSb), perpendicular to a magnetic field $B=5$ T. In this crystal an electron behaves as if its mass were $m^*=0.014m_e$. Its energies are the Landau levels, $E_n=\hbar\omega_c\left(n+\frac12\right)$ with $\omega_c=\frac{eB}{m^*}$.

**Part (d).** A mirror of mass 1 gram moves freely. Its position is measured twice, and the joint precision of the two measurements is limited by $\sqrt{\frac{\hbar t}m}$.

**Parts (e) and (f).** The wave packet of a free electron is Gaussian, with $\Delta x=10$ nm at $t=0$. Its covariance is $C=\frac12\langle xp+px\rangle-\langle x\rangle\langle p\rangle=-2\hbar$. The minus sign means that the front of the packet is slower than its back. Its width changes as

$$(\Delta x)^2(t)=(\Delta x)_0^2+\frac{2Ct}m+\frac{(\Delta p)^2t^2}{m^2}$$

For a Gaussian packet Schrödinger's inequality becomes an equality: $(\Delta x)^2(\Delta p)^2=C^2+\frac{\hbar^2}4$.`], {},
    [r`Untuk (e) cari dulu $(\Delta p)^2$ dari persamaan terakhir, lalu titik terendah parabolanya.`, r`For (e) first find $(\Delta p)^2$ from the last equation, and then the lowest point of the parabola.`],
    part([r`Berapa jarak antara dua tingkat Landau yang berurutan? Jawab dalam **meV**.`, r`What is the spacing between two neighbouring Landau levels? Answer in **meV**.`], '', (cyc / E0) * 1000,
      [r`$\hbar\omega_c=\frac{\hbar eB}{m^*}=\frac{1.055\times10^{-34}\cdot1.602\times10^{-19}\cdot5}{0.014\cdot9.11\times10^{-31}}$ J, yaitu ${f((cyc / E0) * 1000)} meV.`, r`$\hbar\omega_c=\frac{\hbar eB}{m^*}=\frac{1.055\times10^{-34}\cdot1.602\times10^{-19}\cdot5}{0.014\cdot9.11\times10^{-31}}$ J, which is ${f((cyc / E0) * 1000)} meV.`]),
    part([r`Supaya tingkat-tingkatnya terlihat jelas, energi termal $k_BT$ harus jauh lebih kecil dari jaraknya. Pada suhu berapa $k_BT$ tepat sepersepuluh dari jarak itu? Jawab dalam **K**.`, r`For the levels to be seen clearly, the thermal energy $k_BT$ must be much smaller than their spacing. At which temperature is $k_BT$ exactly one tenth of the spacing? Answer in **K**.`], '', cyc / 10 / KB,
      [r`$T=\frac{\hbar\omega_c}{10k_B}=${f(cyc / 10 / KB)}$ K. Untuk elektron dengan massa biasa hasilnya hanya ${f((cyc * 0.014) / 10 / KB, 2)} K. Massa efektif yang kecil membuat percobaannya jauh lebih mudah.`,
      r`$T=\frac{\hbar\omega_c}{10k_B}=${f(cyc / 10 / KB)}$ K. For electrons of ordinary mass the result would be only ${f((cyc * 0.014) / 10 / KB, 2)} K. The small effective mass makes the experiment much easier.`]),
    part([r`Setiap tingkat Landau bisa menampung $\frac{eB}h$ elektron per meter persegi untuk setiap arah spin. Lapisannya berisi $3\times10^{15}$ elektron per meter persegi. Berapa tingkat yang terisi, kalau setiap arah spin dihitung sebagai tingkat sendiri? (Jawabannya tidak harus bulat.)`, r`Each Landau level can hold $\frac{eB}h$ electrons per square metre for each spin direction. The layer contains $3\times10^{15}$ electrons per square metre. How many levels are filled, counting each spin direction as a separate level? (The answer need not be a whole number.)`], '', (3e15 * H) / (E0 * 5),
      [r`$\frac{eB}h=${f((E0 * 5) / H / 1e15)}\times10^{15}$ per m². Pembagiannya memberi ${f((3e15 * H) / (E0 * 5))}. Jadi dua tingkat penuh, dan yang ketiga terisi sebagian.`,
      r`$\frac{eB}h=${f((E0 * 5) / H / 1e15)}\times10^{15}$ per m². The division gives ${f((3e15 * H) / (E0 * 5))}. So two levels are full, and the third is partly filled.`]),
    part([r`Kedua pengukuran cermin 1 gram berjarak 1 ms. Berapa batas $\sqrt{\frac{\hbar t}m}$? Jawab dalam **am** (1 am = $10^{-18}$ m).`, r`The two measurements of the 1 gram mirror are 1 ms apart. What is the limit $\sqrt{\frac{\hbar t}m}$? Answer in **am** (1 am = $10^{-18}$ m).`], '', sqrt((HB * 1e-3) / 1e-3) * 1e18,
      [r`$\sqrt{\frac{1.055\times10^{-34}\cdot10^{-3}}{10^{-3}}}$ m $=${f(sqrt(HB) * 1e18)}$ am. Itu kira-kira seperseratus ukuran proton.`, r`$\sqrt{\frac{1.055\times10^{-34}\cdot10^{-3}}{10^{-3}}}$ m $=${f(sqrt(HB) * 1e18)}$ am. That is about one hundredth of the size of a proton.`]),
    part([r`Paket elektronnya mula-mula menyusut. Berapa lebar $\Delta x$ yang tersempit? Jawab dalam **nm**.`, r`The electron packet shrinks at first. What is its smallest width $\Delta x$? Answer in **nm**.`], '', 10 * sqrt(0.25 / 4.25),
      [r`Titik terendah parabolanya $(\Delta x)^2_{\min}=(\Delta x)_0^2-\frac{C^2}{(\Delta p)^2}$. Dengan $(\Delta x)_0^2(\Delta p)^2=4\hbar^2+\frac{\hbar^2}4=\frac{17}4\hbar^2$:

$$(\Delta x)^2_{\min}=(\Delta x)_0^2\left(1-\frac{4}{17/4}\right)=\frac{(\Delta x)_0^2}{17}$$

Lebarnya $\frac{10}{\sqrt{17}}=${f(10 / sqrt(17))}$ nm.`,
      r`The lowest point of the parabola is $(\Delta x)^2_{\min}=(\Delta x)_0^2-\frac{C^2}{(\Delta p)^2}$. With $(\Delta x)_0^2(\Delta p)^2=4\hbar^2+\frac{\hbar^2}4=\frac{17}4\hbar^2$:

$$(\Delta x)^2_{\min}=(\Delta x)_0^2\left(1-\frac{4}{17/4}\right)=\frac{(\Delta x)_0^2}{17}$$

The width is $\frac{10}{\sqrt{17}}=${f(10 / sqrt(17))}$ nm.`]),
    part([r`Berapa lama setelah $t=0$ paketnya paling sempit? Jawab dalam **fs** (1 fs = $10^{-15}$ s).`, r`How long after $t=0$ is the packet narrowest? Answer in **fs** (1 fs = $10^{-15}$ s).`], '', (2 / 4.25) * unit * 1e15,
      [r`Turunan parabolanya nol di

$$t=\frac{m|C|}{(\Delta p)^2}=\frac{2}{17/4}\cdot\frac{m(\Delta x)_0^2}\hbar=${f((2 / 4.25) * unit * 1e15)}\text{ fs}$$

Sesudah itu paketnya melebar, seperti cahaya di belakang titik fokus sebuah lensa.`,
      r`The derivative of the parabola is zero at

$$t=\frac{m|C|}{(\Delta p)^2}=\frac{2}{17/4}\cdot\frac{m(\Delta x)_0^2}\hbar=${f((2 / 4.25) * unit * 1e15)}\text{ fs}$$

After that the packet spreads, like light behind the focus of a lens.`])),

  exam('sp-x-koheren', 'sp-koheren', 40, ['Satu ion, tiga gangguan', 'One ion, three disturbances'],
    [r`Sebuah ion berilium bermassa 9.012 u (1 u = $1.6605\times10^{-27}$ kg) berada di keadaan dasar sebuah jebakan. Jebakannya osilator harmonik dengan frekuensi 2 MHz, jadi $\omega=2\pi\cdot2\times10^6$ per detik.

Ion itu diganggu dengan beberapa cara. Setiap percobaan mulai lagi dari keadaan dasar. "Kuantum" berarti satu satuan energi $\hbar\omega$ di atas keadaan dasar.

**Gangguan pertama, bagian (b) dan (c).** Pusat jebakannya tiba-tiba melompat sejauh $d$. Dilihat dari pusat yang baru, ion berada di keadaan koheren dengan $\alpha=\frac d{2x_0}$, dengan $x_0=\Delta x$ di keadaan dasar.

**Gangguan kedua, bagian (d) dan (e).** Frekuensinya tiba-tiba melompat dari $\omega_1$ ke $\omega_2$. Ion lalu berada di vakum terperas dengan $e^{2r}=\frac{\omega_2}{\omega_1}$.

**Bagian (f)** tentang cahaya terperas yang kehilangan sebagian fotonnya.`,
    r`A beryllium ion of mass 9.012 u (1 u = $1.6605\times10^{-27}$ kg) is in the ground state of a trap. The trap is a harmonic oscillator with a frequency of 2 MHz, so $\omega=2\pi\cdot2\times10^6$ per second.

The ion is disturbed in several ways. Every experiment starts again from the ground state. A "quantum" means one unit of energy $\hbar\omega$ above the ground state.

**First disturbance, parts (b) and (c).** The centre of the trap suddenly jumps by the distance $d$. Seen from the new centre, the ion is in a coherent state with $\alpha=\frac d{2x_0}$, where $x_0=\Delta x$ in the ground state.

**Second disturbance, parts (d) and (e).** The frequency suddenly jumps from $\omega_1$ to $\omega_2$. The ion is then in a squeezed vacuum with $e^{2r}=\frac{\omega_2}{\omega_1}$.

**Part (f)** is about squeezed light that loses some of its photons.`], {},
    [r`Keadaan dasar punya $x_0=\sqrt{\frac\hbar{2m\omega}}$. Jumlah kuanta di keadaan koheren mengikuti sebaran Poisson dengan rata-rata $|\alpha|^2$. Di vakum terperas rata-ratanya $\sinh^2r$.`, r`The ground state has $x_0=\sqrt{\frac\hbar{2m\omega}}$. The number of quanta in a coherent state follows a Poisson distribution with mean $|\alpha|^2$. In a squeezed vacuum the mean is $\sinh^2r$.`],
    part([r`Berapa ketidakpastian posisi $\Delta x$ ion di keadaan dasar? Jawab dalam **nm**.`, r`What is the uncertainty of position $\Delta x$ of the ion in the ground state? Answer in **nm**.`], '', x0 * 1e9,
      [r`$x_0=\sqrt{\frac{1.055\times10^{-34}}{2\cdot9.012\cdot1.6605\times10^{-27}\cdot2\pi\cdot2\times10^6}}$ m $=${f(x0 * 1e9)}$ nm.`, r`$x_0=\sqrt{\frac{1.055\times10^{-34}}{2\cdot9.012\cdot1.6605\times10^{-27}\cdot2\pi\cdot2\times10^6}}$ m $=${f(x0 * 1e9)}$ nm.`]),
    part([r`Pusat jebakan melompat sejauh $d=15$ nm. Berapa rata-rata jumlah kuanta sesudahnya?`, r`The centre of the trap jumps by $d=15$ nm. What is the mean number of quanta afterwards?`], '', jump,
      [r`$|\alpha|^2=\left(\frac{15}{2\cdot${f(x0 * 1e9)}}\right)^2=${f(jump)}$. Secara klasik ini energi pegas $\frac12m\omega^2d^2$ dibagi $\hbar\omega$.`, r`$|\alpha|^2=\left(\frac{15}{2\cdot${f(x0 * 1e9)}}\right)^2=${f(jump)}$. Classically this is the spring energy $\frac12m\omega^2d^2$ divided by $\hbar\omega$.`]),
    part([r`Setelah lompatan yang sama, berapa peluang menemukan tepat satu kuantum?`, r`After the same jump, what is the probability of finding exactly one quantum?`], '', jump * exp(-jump),
      [r`Sebaran Poisson dengan $n=1$: $P(1)=|\alpha|^2e^{-|\alpha|^2}=${f(jump * exp(-jump))}$.`, r`The Poisson distribution with $n=1$: $P(1)=|\alpha|^2e^{-|\alpha|^2}=${f(jump * exp(-jump))}$.`]),
    part([r`Dalam percobaan lain frekuensinya melompat dari 2 MHz ke 6 MHz, sedangkan pusatnya tetap. Berapa peluang ion berada di keadaan dasar jebakan yang baru?`, r`In another experiment the frequency jumps from 2 MHz to 6 MHz, while the centre stays in place. What is the probability that the ion is in the ground state of the new trap?`], '', sqrt(12) / 4,
      [r`Fungsi gelombangnya tidak sempat berubah. Hasil kali dalam kedua fungsi Gauss memberi

$$P=\frac{2\sqrt{\omega_1\omega_2}}{\omega_1+\omega_2}=\frac{2\sqrt{2\cdot6}}{2+6}=${f(sqrt(12) / 4)}$$`,
      r`The wave function has no time to change. The inner product of the two Gaussian functions gives

$$P=\frac{2\sqrt{\omega_1\omega_2}}{\omega_1+\omega_2}=\frac{2\sqrt{2\cdot6}}{2+6}=${f(sqrt(12) / 4)}$$`]),
    part([r`Berapa rata-rata jumlah kuanta (dari jebakan yang baru) setelah lompatan frekuensi itu?`, r`What is the mean number of quanta (of the new trap) after that jump of the frequency?`], '', 1 / 3,
      [r`$e^{2r}=\frac62=3$. Maka

$$\sinh^2r=\frac{e^{2r}+e^{-2r}-2}4=\frac{3+\frac13-2}4=\frac13$$`,
      r`$e^{2r}=\frac62=3$. Then

$$\sinh^2r=\frac{e^{2r}+e^{-2r}-2}4=\frac{3+\frac13-2}4=\frac13$$`]),
    part([r`Seberkas cahaya punya perasan yang sama, $e^{2r}=3$, jadi variansi deraunya $\frac13$ dari variansi vakum. Di jalan 20% cahayanya hilang. Berapa perasan yang tersisa, dalam dB di bawah vakum?`, r`A beam of light has the same squeezing, $e^{2r}=3$, so the variance of its noise is $\frac13$ of the vacuum's. On the way 20% of the light is lost. How much squeezing is left, in dB below the vacuum?`], 'dB', -10 * log10(0.8 / 3 + 0.2),
      [r`Bagian yang hilang diganti derau vakum, jadi variansinya $\eta V+1-\eta$ dengan $\eta=0.8$ dan $V=\frac13$: $\frac{0.8}3+0.2=${f(0.8 / 3 + 0.2)}$. Dalam desibel $-10\log_{10}(${f(0.8 / 3 + 0.2)})=${f(-10 * log10(0.8 / 3 + 0.2))}$ dB. Semula 4.77 dB.`,
      r`The lost part is replaced by vacuum noise, so the variance is $\eta V+1-\eta$ with $\eta=0.8$ and $V=\frac13$: $\frac{0.8}3+0.2=${f(0.8 / 3 + 0.2)}$. In decibels $-10\log_{10}(${f(0.8 / 3 + 0.2)})=${f(-10 * log10(0.8 / 3 + 0.2))}$ dB. It was 4.77 dB before.`])),

  exam('sp-x-amonia', 'sp-amonia', 40, ['Persilangan yang dihindari', 'Avoided crossings'],
    [r`**Bagian (a) sampai (d).** Sebuah qubit punya dua keadaan yang tersambung oleh elemen matriks $V$. Tanpa sambungan, selisih frekuensi kedua keadaan $\delta=\frac{E_1-E_2}h$ bisa diubah dengan medan luar. Dengan sambungan, jarak kedua tingkatnya $\sqrt{\delta^2+g^2}$ dengan $g=\frac{2V}h$. Jarak terkecilnya, di $\delta=0$, adalah $g=1.2$ MHz.

Medan luarnya diubah sehingga $\delta$ berjalan dari jauh di bawah nol sampai jauh di atas nol dengan laju tetap $\dot\delta=40$ MHz/µs. Menurut rumus Landau-Zener peluang qubit **tetap** di keadaan semula ($|1\rangle$ tetap $|1\rangle$) adalah

$$P=e^{-2\pi V^2/\hbar v}=e^{-\pi^2g^2/\dot\delta},\qquad v=h\dot\delta$$

**Bagian (e).** Neutrino jenis muon berubah menjadi jenis lain selama perjalanannya. Peluang neutrino itu tetap berjenis muon setelah jarak $L$ adalah $1-\sin^22\theta\,\sin^2\left(1.267\frac{\Delta m^2L}E\right)$, dengan $\Delta m^2$ dalam eV², $L$ dalam km, dan $E$ dalam GeV.

**Bagian (f).** Sebuah elektron di cincin $N$ atom punya energi $E_k=-2t\cos\frac{2\pi k}N$ dengan $k=0,1,\dots,N-1$. Setiap tingkat bisa diisi dua elektron.`,
    r`**Parts (a) to (d).** A qubit has two states that are coupled by a matrix element $V$. Without coupling, the frequency difference of the two states $\delta=\frac{E_1-E_2}h$ can be changed with an outside field. With coupling, the gap between the two levels is $\sqrt{\delta^2+g^2}$ with $g=\frac{2V}h$. The smallest gap, at $\delta=0$, is $g=1.2$ MHz.

The field is changed so that $\delta$ runs from far below zero to far above zero at the constant rate $\dot\delta=40$ MHz/µs. By the Landau-Zener formula the probability that the qubit **stays** in its original state ($|1\rangle$ remains $|1\rangle$) is

$$P=e^{-2\pi V^2/\hbar v}=e^{-\pi^2g^2/\dot\delta},\qquad v=h\dot\delta$$

**Part (e).** Neutrinos of the muon kind turn into other kinds on their way. The probability that such a neutrino is still of the muon kind after the distance $L$ is $1-\sin^22\theta\,\sin^2\left(1.267\frac{\Delta m^2L}E\right)$, with $\Delta m^2$ in eV², $L$ in km and $E$ in GeV.

**Part (f).** An electron on a ring of $N$ atoms has the energies $E_k=-2t\cos\frac{2\pi k}N$ with $k=0,1,\dots,N-1$. Each level can hold two electrons.`], {},
    [r`Kalau $g$ dalam MHz dan $\dot\delta$ dalam MHz/µs, eksponennya sudah tanpa satuan. Untuk (d) jumlahkan peluang kedua jalan menuju hasil itu.`, r`If $g$ is in MHz and $\dot\delta$ in MHz/µs, the exponent already has no unit. For (d) add the probabilities of the two ways to that result.`],
    part([r`Berapa jarak kedua tingkat ketika $\delta=2$ MHz? Jawab dalam **MHz**.`, r`What is the gap between the two levels when $\delta=2$ MHz? Answer in **MHz**.`], '', hypot(2, 1.2),
      [r`$\sqrt{2^2+1.2^2}=${f(hypot(2, 1.2))}$ MHz.`, r`$\sqrt{2^2+1.2^2}=${f(hypot(2, 1.2))}$ MHz.`]),
    part([r`Berapa peluang qubit tetap di keadaan semula setelah satu kali melewati persilangan?`, r`What is the probability that the qubit stays in its original state after passing the crossing once?`], '', lz,
      [r`$P=e^{-\pi^2\cdot1.2^2/40}=e^{-0.355}=${f(lz)}$.`, r`$P=e^{-\pi^2\cdot1.2^2/40}=e^{-0.355}=${f(lz)}$.`]),
    part([r`Kita ingin qubit **berganti** keadaan dengan peluang paling sedikit 99%. Berapa laju $\dot\delta$ tercepat yang masih memenuhinya? Jawab dalam **MHz/µs**.`, r`We want the qubit to **change** its state with a probability of at least 99%. What is the fastest rate $\dot\delta$ that still achieves this? Answer in **MHz/µs**.`], '', (PI ** 2 * 1.44) / log(100),
      [r`Peluang tetap paling besar 0.01, jadi $\frac{\pi^2g^2}{\dot\delta}\ge\ln100$. Maka $\dot\delta\le\frac{\pi^2\cdot1.44}{\ln100}=${f((PI ** 2 * 1.44) / log(100))}$ MHz/µs.`, r`The probability of staying is at most 0.01, so $\frac{\pi^2g^2}{\dot\delta}\ge\ln100$. Hence $\dot\delta\le\frac{\pi^2\cdot1.44}{\ln100}=${f((PI ** 2 * 1.44) / log(100))}$ MHz/µs.`]),
    part([r`Dengan laju 40 MHz/µs $\delta$ dibawa melewati nol, lalu kembali lagi. Di antara kedua lintasan itu fasenya menjadi acak, jadi peluangnya boleh dijumlahkan. Berapa peluang qubit akhirnya berada di keadaan yang **lain** dari keadaan awal?`, r`At the rate 40 MHz/µs $\delta$ is taken through zero, and then back again. Between the two passages the phase becomes random, so probabilities may be added. What is the probability that the qubit ends in the **other** state than the initial one?`], '', 2 * lz * (1 - lz),
      [r`Ada dua jalan: berganti di lintasan pertama dan tetap di yang kedua, atau sebaliknya. Masing-masing berpeluang $P(1-P)$, jadi jumlahnya $2P(1-P)=${f(2 * lz * (1 - lz))}$.

Kalau fasenya terjaga, kedua jalan berinterferensi, dan hasilnya berubah-ubah antara 0 dan $4P(1-P)$ menurut fasenya. Satu qubit lalu bekerja seperti interferometer.`,
      r`There are two ways: change in the first passage and stay in the second, or the reverse. Each has the probability $P(1-P)$, so the sum is $2P(1-P)=${f(2 * lz * (1 - lz))}$.

If the phase is preserved, the two ways interfere, and the result varies between 0 and $4P(1-P)$ according to the phase. A single qubit then works like an interferometer.`]),
    part([r`Di Jepang neutrino jenis muon dengan energi 0.9 GeV dikirim dari Tokai ke detektor di Kamioka, sejauh 295 km. Ambil $\Delta m^2=2.5\times10^{-3}$ eV² dan $\sin^22\theta=1$. Berapa peluang neutrinonya tiba masih berjenis muon?`, r`In Japan neutrinos of the muon kind with an energy of 0.9 GeV are sent from Tokai to a detector in Kamioka, 295 km away. Take $\Delta m^2=2.5\times10^{-3}$ eV² and $\sin^22\theta=1$. What is the probability that a neutrino arrives still as the muon kind?`], '', cos(phase) ** 2,
      [r`Isi sinusnya $1.267\cdot\frac{2.5\times10^{-3}\cdot295}{0.9}=${f(phase, 4)}$ radian, hampir seperempat putaran. Peluangnya $1-\sin^2=\cos^2=${f(cos(phase) ** 2)}$. Jarak dan energinya memang dipilih supaya hampir semua neutrino berganti jenis.`,
      r`The argument of the sine is $1.267\cdot\frac{2.5\times10^{-3}\cdot295}{0.9}=${f(phase, 4)}$ radians, almost a quarter turn. The probability is $1-\sin^2=\cos^2=${f(cos(phase) ** 2)}$. The distance and the energy were chosen so that almost all neutrinos change their kind.`]),
    part([r`Ion siklopentadienil adalah cincin dengan $N=5$ atom dan enam elektron seperti ini. Berapa energi total keenam elektron di keadaan dasarnya, dalam satuan $-t$?`, r`The cyclopentadienyl ion is a ring of $N=5$ atoms with six such electrons. What is the total energy of the six electrons in the ground state, in units of $-t$?`], '', 4 + 8 * cos(72 * deg),
      [r`Tingkat terendah $k=0$ punya energi $-2t$. Berikutnya sepasang tingkat yang sama, $k=1$ dan $k=4$, dengan $-2t\cos72^\circ$. Enam elektron tepat mengisi ketiganya:

$$2\cdot2+4\cdot2\cos72^\circ=${f(4 + 8 * cos(72 * deg), 4)}$$

Di atas tingkat terendah semua tingkat datang berpasangan. Jadi cincin yang stabil memerlukan $4p+2$ elektron, dengan $p=0,1,2,\dots$. Ini disebut aturan Hückel.`,
      r`The lowest level $k=0$ has the energy $-2t$. Next comes a pair of equal levels, $k=1$ and $k=4$, with $-2t\cos72^\circ$. Six electrons exactly fill these three:

$$2\cdot2+4\cdot2\cos72^\circ=${f(4 + 8 * cos(72 * deg), 4)}$$

Above the lowest level all levels come in pairs. So a stable ring needs $4p+2$ electrons, with $p=0,1,2,\dots$. This is called Hückel's rule.`])),
];

export const SP_PAIR_EXAMS = [
  exam('sp-x-tensor', 'sp-tensor', 35, ['Kembar atau bukan', 'Twins or not'],
    [r`**Bagian (a) dan (b).** Dua partikel identik berada di kotak satu dimensi selebar $a=10$ nm dengan dinding tak hingga, satu di tingkat $n$ dan satu di tingkat $k$. Boson punya keadaan yang simetris, dan fermion dengan spin searah punya bagian ruang yang antisimetris. Kuadrat jarak rata-ratanya

$$\langle(x_1-x_2)^2\rangle=\langle x^2\rangle_n+\langle x^2\rangle_k-\frac{a^2}2\mp2\left|\langle n|x|k\rangle\right|^2$$

dengan tanda atas untuk boson dan tanda bawah untuk fermion. Di dalam kotak $\langle x^2\rangle_n=a^2\left(\frac13-\frac1{2\pi^2n^2}\right)$ dan $\left|\langle1|x|2\rangle\right|=\frac{16a}{9\pi^2}$.

**Bagian (c).** Dua foton masuk ke cermin setengah tembus dari kedua sisinya. $F=|\langle u|v\rangle|^2$ mengukur seberapa mirip kedua fotonnya: 1 kalau identik, dan 0 kalau bisa dibedakan sepenuhnya.

**Bagian (d).** Dua spin $\frac12$ berinteraksi melalui $H=J\,\boldsymbol\sigma_1\cdot\boldsymbol\sigma_2$, dengan energi $J$ untuk triplet dan $-3J$ untuk singlet.

**Bagian (e).** Dua osilator yang sama dihubungkan sebuah pegas. Seluruh sistemnya punya dua ragam getaran dengan frekuensi sudut $\omega_+$ dan $\omega_-$. Di keadaan dasar kemurnian satu osilator, $\operatorname{tr}\rho_1^2$, adalah $\frac{2\sqrt{\omega_+\omega_-}}{\omega_++\omega_-}$.

**Bagian (f)** soal menghitung keadaan.`,
    r`**Parts (a) and (b).** Two identical particles are in a one-dimensional box of width $a=10$ nm with infinite walls, one in the level $n$ and one in the level $k$. Bosons have a symmetric state, and fermions with parallel spins an antisymmetric spatial part. The mean squared distance is

$$\langle(x_1-x_2)^2\rangle=\langle x^2\rangle_n+\langle x^2\rangle_k-\frac{a^2}2\mp2\left|\langle n|x|k\rangle\right|^2$$

with the upper sign for bosons and the lower for fermions. In the box $\langle x^2\rangle_n=a^2\left(\frac13-\frac1{2\pi^2n^2}\right)$ and $\left|\langle1|x|2\rangle\right|=\frac{16a}{9\pi^2}$.

**Part (c).** Two photons enter a half-silvered mirror from its two sides. $F=|\langle u|v\rangle|^2$ measures how similar the two photons are: 1 if identical, and 0 if fully distinguishable.

**Part (d).** Two spins $\frac12$ interact through $H=J\,\boldsymbol\sigma_1\cdot\boldsymbol\sigma_2$, with the energy $J$ for the triplet and $-3J$ for the singlet.

**Part (e).** Two equal oscillators are joined by a spring. The whole system has two modes of vibration with the angular frequencies $\omega_+$ and $\omega_-$. In the ground state the purity of one oscillator, $\operatorname{tr}\rho_1^2$, is $\frac{2\sqrt{\omega_+\omega_-}}{\omega_++\omega_-}$.

**Part (f)** is about counting states.`], {},
    [r`Untuk (b) periksa dulu paritas kedua tingkat terhadap tengah kotak. Untuk (d) cari kapan fase relatif singlet dan triplet menjadi $\pi$.`, r`For (b) first check the parity of the two levels about the middle of the box. For (d) find when the relative phase of singlet and triplet becomes $\pi$.`],
    part([r`Dua **boson** berada di tingkat 1 dan 2. Berapa akar dari kuadrat jarak rata-ratanya? Jawab dalam **nm**.`, r`Two **bosons** are in the levels 1 and 2. What is the root of their mean squared distance? Answer in **nm**.`], '', 10 * sqrt(sq(1) + sq(2) - 0.5 - 2 * x12 ** 2),
      [r`Dalam satuan $a^2$: $\langle x^2\rangle_1=${f(sq(1), 4)}$, $\langle x^2\rangle_2=${f(sq(2), 4)}$, dan $2\left(\frac{16}{9\pi^2}\right)^2=${f(2 * x12 ** 2, 4)}$. Untuk boson suku terakhir dikurangkan. Akarnya memberi ${f(10 * sqrt(sq(1) + sq(2) - 0.5 - 2 * x12 ** 2))} nm.`,
      r`In units of $a^2$: $\langle x^2\rangle_1=${f(sq(1), 4)}$, $\langle x^2\rangle_2=${f(sq(2), 4)}$, and $2\left(\frac{16}{9\pi^2}\right)^2=${f(2 * x12 ** 2, 4)}$. For bosons the last term is subtracted. The root gives ${f(10 * sqrt(sq(1) + sq(2) - 0.5 - 2 * x12 ** 2))} nm.`]),
    part([r`Dua **fermion** dengan spin searah berada di tingkat 1 dan 3. Berapa akar dari kuadrat jarak rata-ratanya? Jawab dalam **nm**.`, r`Two **fermions** with parallel spins are in the levels 1 and 3. What is the root of their mean squared distance? Answer in **nm**.`], '', 10 * sqrt(sq(1) + sq(3) - 0.5),
      [r`Terhadap tengah kotak tingkat 1 dan 3 sama-sama genap, sedangkan $x-\frac a2$ ganjil. Jadi $\langle1|x|3\rangle=0$, dan suku tambahannya hilang. Hasilnya ${f(10 * sqrt(sq(1) + sq(3) - 0.5))} nm, sama seperti untuk partikel yang berbeda jenis.

Bentuk sebaran jaraknya tetap berbeda: fermion tidak pernah ditemukan di jarak nol.`,
      r`About the middle of the box the levels 1 and 3 are both even, while $x-\frac a2$ is odd. So $\langle1|x|3\rangle=0$, and the extra term disappears. The result is ${f(10 * sqrt(sq(1) + sq(3) - 0.5))} nm, the same as for particles of different kinds.

The shape of the distribution of distances still differs: fermions are never found at distance zero.`]),
    part([r`Untuk kedua foton $F=0.92$. Berapa peluang keduanya keluar di sisi yang **berbeda**?`, r`For the two photons $F=0.92$. What is the probability that they leave on **different** sides?`], '%', 4,
      [r`Untuk foton yang bisa dibedakan peluangnya $\frac12$, dan untuk foton identik nol. Di antaranya $\frac{1-F}2=\frac{0.08}2=4\%$.`, r`For distinguishable photons the probability is $\frac12$, and for identical ones zero. In between it is $\frac{1-F}2=\frac{0.08}2=4\%$.`]),
    part([r`Interaksi kedua spin dinyalakan dengan $J=25$ µeV. Berapa lama sampai keduanya tepat bertukar untuk pertama kali? Jawab dalam **ps**.`, r`The interaction of the two spins is switched on with $J=25$ µeV. How long does it take until they are exactly swapped for the first time? Answer in **ps**.`], '', ((PI * HB) / (4 * 25e-6 * E0)) * 1e12,
      [r`Operator tukar memberi $+1$ untuk triplet dan $-1$ untuk singlet. Jadi pertukaran terjadi ketika fase relatif keduanya $\pi$. Selisih energinya $4J$, sehingga $\frac{4Jt}\hbar=\pi$:

$$t=\frac{\pi\hbar}{4J}=${f(((PI * HB) / (4 * 25e-6 * E0)) * 1e12)}\text{ ps}$$`,
      r`The swap operator gives $+1$ for the triplet and $-1$ for the singlet. So a swap happens when their relative phase is $\pi$. The energy difference is $4J$, hence $\frac{4Jt}\hbar=\pi$:

$$t=\frac{\pi\hbar}{4J}=${f(((PI * HB) / (4 * 25e-6 * E0)) * 1e12)}\text{ ps}$$`]),
    part([r`Pegasnya dipilih sehingga $\omega_-=3\omega_+$. Berapa kemurnian satu osilator di keadaan dasar seluruh sistem?`, r`The spring is chosen so that $\omega_-=3\omega_+$. What is the purity of one oscillator in the ground state of the whole system?`], '', sqrt(3) / 2,
      [r`$\frac{2\sqrt{1\cdot3}}{1+3}=\frac{\sqrt3}2=${f(sqrt(3) / 2)}$. Nilainya di bawah 1, jadi kedua osilator terbelit.`, r`$\frac{2\sqrt{1\cdot3}}{1+3}=\frac{\sqrt3}2=${f(sqrt(3) / 2)}$. This is below 1, so the two oscillators are entangled.`]),
    part([r`Tiga boson identik bisa menempati enam keadaan satu partikel. Berapa banyak keadaan gabungan yang berbeda? (Untuk tiga fermion jawabannya $\binom63=20$.)`, r`Three identical bosons can occupy six one-particle states. How many different combined states are there? (For three fermions the answer is $\binom63=20$.)`], '', 56,
      [r`Untuk boson yang penting hanya berapa kali setiap keadaan terisi. Banyaknya cara membagi 3 benda yang sama ke dalam 6 kotak adalah $\binom{6+3-1}3=\binom83=56$.`, r`For bosons only the number of times each state is filled matters. The number of ways to put 3 equal objects into 6 boxes is $\binom{6+3-1}3=\binom83=56$.`], 0)),

  exam('sp-x-bell', 'sp-bell', 40, ['Menguji lokalitas di laboratorium', 'Testing locality in the laboratory'],
    [r`Sebuah laboratorium ingin menguji apakah partikel bisa membawa jawabannya sejak awal. Alice dan Bob, yang saling berjauhan, menerima masing-masing satu spin dari setiap pasangan.

Sumbernya tidak sempurna. Dengan peluang $v$ pasangannya singlet, dan dengan peluang $1-v$ kedua hasilnya sepenuhnya acak. Bilangan $v$ kita sebut kemurnian. Kalau $\theta$ sudut antara arah pengukuran keduanya, maka

$$P({+},{+})=\frac{1-v\cos\theta}4,\qquad\langle AB\rangle=-v\cos\theta$$

**Ketaksamaan Wigner** untuk tiga arah $a$, $b$, $c$: jawaban yang dibawa memberi $P(a{+},b{+})\le P(a{+},c{+})+P(c{+},b{+})$. Huruf pertama arah Alice, huruf kedua arah Bob.

**CHSH:** Alice dan Bob masing-masing memilih satu dari dua arah, dan empat korelasinya digabung menjadi $S$. Jawaban yang dibawa memberi $|S|\le2$, dan singlet sempurna memberi $2\sqrt2$.

**Rantai:** dengan $N$ arah untuk setiap orang, berselang-seling dengan jarak sudut $\frac\pi{2N}$, jumlah $2N$ korelasi tetangga paling besar $2N-2$ untuk jawaban yang dibawa, dan $2N\cos\frac\pi{2N}$ untuk singlet sempurna.`,
    r`A laboratory wants to test whether particles can carry their answers from the start. Alice and Bob, who are far apart, each receive one spin of every pair.

The source is not perfect. With probability $v$ the pair is a singlet, and with probability $1-v$ both results are completely random. We call the number $v$ the purity. If $\theta$ is the angle between their directions of measurement, then

$$P({+},{+})=\frac{1-v\cos\theta}4,\qquad\langle AB\rangle=-v\cos\theta$$

**Wigner's inequality** for three directions $a$, $b$, $c$: carried answers give $P(a{+},b{+})\le P(a{+},c{+})+P(c{+},b{+})$. The first letter is Alice's direction, the second Bob's.

**CHSH:** Alice and Bob each choose one of two directions, and the four correlations are combined into $S$. Carried answers give $|S|\le2$, and a perfect singlet gives $2\sqrt2$.

**The chain:** with $N$ directions for each person, interleaved at the angle $\frac\pi{2N}$, the sum of the $2N$ neighbouring correlations is at most $2N-2$ for carried answers, and $2N\cos\frac\pi{2N}$ for a perfect singlet.`], {},
    [r`Untuk (b) tulis syarat pelanggarannya sebagai $v\cdot g(\theta)>1$, dan cari $\theta$ yang membuat $g$ paling besar.`, r`For (b) write the condition for a violation as $v\cdot g(\theta)>1$, and find the $\theta$ that makes $g$ largest.`],
    part([r`Ambil $v=1$, dengan $c$ tepat di tengah antara $a$ dan $b$, 45° dari masing-masing. Berapa ruas kiri ketaksamaan Wigner dikurangi ruas kanannya?`, r`Take $v=1$, with $c$ exactly halfway between $a$ and $b$, 45° from each. What is the left side of Wigner's inequality minus its right side?`], '', 0.25 - (1 - cos(45 * deg)) / 2,
      [r`Sudut antara $a$ dan $b$ 90°, jadi ruas kiri $\frac14$. Ruas kanan $2\cdot\frac{1-\cos45^\circ}4$. Selisihnya

$$\frac14-\frac{1-\cos45^\circ}2=${f(0.25 - (1 - cos(45 * deg)) / 2)}$$

Nilainya positif, jadi ketaksamaannya dilanggar.`,
      r`The angle between $a$ and $b$ is 90°, so the left side is $\frac14$. The right side is $2\cdot\frac{1-\cos45^\circ}4$. The difference is

$$\frac14-\frac{1-\cos45^\circ}2=${f(0.25 - (1 - cos(45 * deg)) / 2)}$$

It is positive, so the inequality is violated.`]),
    part([r`Sekarang $c$ berada di sudut $\theta$ dari $a$ dan dari $b$, dan $\theta$ boleh dipilih bebas. Di atas kemurnian $v$ berapa ketaksamaan Wigner masih bisa dilanggar?`, r`Now $c$ is at the angle $\theta$ from $a$ and from $b$, and $\theta$ may be chosen freely. Above which purity $v$ can Wigner's inequality still be violated?`], '', 2 / 3,
      [r`Pelanggaran berarti $1-v\cos2\theta>2(1-v\cos\theta)$, atau $v\,(2\cos\theta-\cos2\theta)>1$. Turunan tanda kurungnya nol kalau $\sin2\theta=\sin\theta$, jadi di $\theta=60^\circ$. Di sana nilainya $1+\frac12=\frac32$, sehingga $v>\frac23$.

Hati-hati dengan artinya: bukti ketaksamaan ini mengandaikan hasil yang selalu berlawanan di arah yang sama, dan itu tidak berlaku untuk $v<1$. Percobaan yang sebenarnya karena itu memakai CHSH, yang memerlukan $v>\frac1{\sqrt2}=0.707$.`,
      r`A violation means $1-v\cos2\theta>2(1-v\cos\theta)$, or $v\,(2\cos\theta-\cos2\theta)>1$. The derivative of the bracket is zero when $\sin2\theta=\sin\theta$, so at $\theta=60^\circ$. There it is $1+\frac12=\frac32$, so $v>\frac23$.

Be careful with the meaning: the proof of this inequality assumes results that are always opposite along equal directions, which does not hold for $v<1$. Real experiments therefore use CHSH, which needs $v>\frac1{\sqrt2}=0.707$.`]),
    part([r`Untuk percobaan CHSH dengan singlet sempurna setiap detektor menangkap 90% partikelnya. Partikel yang tidak tertangkap dicatat sebagai hasil $+1$. Kalau hanya satu dari kedua partikel yang tertangkap, korelasinya 0. Berapa $S$?`, r`In a CHSH experiment with perfect singlets each detector catches 90% of its particles. A particle that is not caught is recorded as the result $+1$. If only one of the two particles is caught, the correlation is 0. What is $S$?`], '', 0.81 * 2 * sqrt(2) + 0.02,
      [r`Keduanya tertangkap dengan peluang $0.9^2=0.81$, dan memberi $2\sqrt2$. Keduanya hilang dengan peluang $0.1^2=0.01$, dan memberi $1+1+1-1=2$. Jadi

$$S=0.81\cdot2.828+0.01\cdot2=${f(0.81 * 2 * sqrt(2) + 0.02)}$$

Itu masih di atas 2, jadi batasnya tetap dilanggar.`,
      r`Both are caught with probability $0.9^2=0.81$, giving $2\sqrt2$. Both are missed with probability $0.1^2=0.01$, giving $1+1+1-1=2$. So

$$S=0.81\cdot2.828+0.01\cdot2=${f(0.81 * 2 * sqrt(2) + 0.02)}$$

This is still above 2, so the bound is still violated.`]),
    part([r`Laboratorium memakai rantai dengan $N=4$ arah untuk setiap orang, dan detektor yang sempurna. Di atas kemurnian $v$ berapa batas untuk jawaban yang dibawa dilanggar?`, r`The laboratory uses a chain with $N=4$ directions for each person, and perfect detectors. Above which purity $v$ is the bound for carried answers violated?`], '', 6 / (8 * cos(PI / 8)),
      [r`Semua korelasi dikalikan $v$, jadi syaratnya $v\cdot8\cos22.5^\circ>6$. Dengan $8\cos22.5^\circ=${f(8 * cos(PI / 8))}$ hasilnya $v>${f(6 / (8 * cos(PI / 8)))}$.

Untuk $N=2$ syaratnya hanya 0.707. Rantai yang lebih panjang lebih mudah dirusak oleh derau.`,
      r`All correlations are multiplied by $v$, so the condition is $v\cdot8\cos22.5^\circ>6$. With $8\cos22.5^\circ=${f(8 * cos(PI / 8))}$ the result is $v>${f(6 / (8 * cos(PI / 8)))}$.

For $N=2$ the condition is only 0.707. A longer chain is more easily spoiled by noise.`]),
    part([r`Sebuah permainan memakai keadaan GHZ $\frac{|000\rangle-|111\rangle}{\sqrt2}$. Seorang wasit memilih secara acak salah satu dari $xxx$, $xyy$, $yxy$, $yyx$, dan memberi tahu setiap pemain hanya hurufnya sendiri. Setiap pemain menjawab $+1$ atau $-1$. Tim menang kalau hasil kali jawabannya $-1$ untuk $xxx$, dan $+1$ untuk ketiga yang lain. Berapa persen kemenangan terbaik **tanpa** keterbelitan?`, r`A game uses the GHZ state $\frac{|000\rangle-|111\rangle}{\sqrt2}$. A referee picks one of $xxx$, $xyy$, $yxy$, $yyx$ at random, and tells each player only their own letter. Each player answers $+1$ or $-1$. The team wins if the product of the answers is $-1$ for $xxx$, and $+1$ for the other three. What is the best winning percentage **without** entanglement?`], '%', 75,
      [r`Tanpa keterbelitan setiap pemain punya jawaban tetap $x_i$ dan $y_i$. Kalikan keempat hasil kalinya. Setiap $x_i$ dan $y_i$ muncul dua kali, jadi hasilnya $+1$. Tetapi menurut aturan permainan hasilnya harus $(-1)\cdot1\cdot1\cdot1=-1$. Jadi keempat syarat tidak bisa benar bersama.

Tiga bisa: kalau semua pemain selalu menjawab $+1$, hanya $xxx$ yang gagal. Yang terbaik 75%. Dengan keadaan GHZ tim menang 100%.`,
      r`Without entanglement each player has fixed answers $x_i$ and $y_i$. Multiply the four products. Each $x_i$ and $y_i$ occurs twice, so the result is $+1$. But by the rules of the game it should be $(-1)\cdot1\cdot1\cdot1=-1$. So the four conditions cannot hold together.

Three can: if all players always answer $+1$, only $xxx$ fails. The best is 75%. With the GHZ state the team wins 100%.`]),
    part([r`Di percobaan Hardy ada hasil yang mustahil untuk jawaban yang dibawa, tetapi muncul pada 9.017% pasangan. Berapa pasangan paling sedikit yang diperlukan supaya hasil itu terlihat setidaknya satu kali dengan peluang 99%?`, r`In Hardy's experiment there is a result that is impossible for carried answers, yet occurs for 9.017% of the pairs. What is the least number of pairs needed to see it at least once with a probability of 99%?`], '', 49,
      [r`Peluang tidak pernah melihatnya dalam $n$ pasangan adalah $0.90983^n$, dan harus paling besar 0.01. Jadi $n\ge\frac{\ln0.01}{\ln0.90983}=${f(log(0.01) / log(1 - 0.09017), 4)}$. Bilangan bulat terkecil adalah 49.`,
      r`The probability of never seeing it in $n$ pairs is $0.90983^n$, and must be at most 0.01. So $n\ge\frac{\ln0.01}{\ln0.90983}=${f(log(0.01) / log(1 - 0.09017), 4)}$. The smallest integer is 49.`], 0)),

  exam('sp-x-sudut', 'sp-sudut', 40, ['Molekul HCl yang berputar', 'The rotating HCl molecule'],
    [r`Molekul hidrogen klorida, $^1$H$^{35}$Cl, berputar seperti sebuah batang kecil. Tingkat energinya $E_J=hBJ(J+1)$ dengan $J=0,1,2,\dots$, dan setiap tingkat berisi $2J+1$ keadaan. Konstanta rotasinya

$$B=\frac{\hbar}{4\pi\mu r^2},\qquad\mu=\frac{m_Hm_{Cl}}{m_H+m_{Cl}}$$

dengan $r$ jarak kedua atom. Massanya $m_H=1.008$ u dan $m_{Cl}=34.97$ u (1 u = $1.6605\times10^{-27}$ kg). Ketika turun dari $J=1$ ke $J=0$ molekul ini memancarkan gelombang dengan frekuensi 626 GHz.

Bagian (d) sampai (f) memakai sifat momentum sudut secara umum. Sebuah spin $j$ yang "menunjuk" ke suatu arah berarti komponennya di arah itu pasti $j\hbar$.`,
    r`The hydrogen chloride molecule, $^1$H$^{35}$Cl, rotates like a small rod. Its energy levels are $E_J=hBJ(J+1)$ with $J=0,1,2,\dots$, and each level contains $2J+1$ states. Its rotational constant is

$$B=\frac{\hbar}{4\pi\mu r^2},\qquad\mu=\frac{m_Hm_{Cl}}{m_H+m_{Cl}}$$

with $r$ the distance of the two atoms. The masses are $m_H=1.008$ u and $m_{Cl}=34.97$ u (1 u = $1.6605\times10^{-27}$ kg). When it falls from $J=1$ to $J=0$ the molecule emits a wave with a frequency of 626 GHz.

Parts (d) to (f) use the general properties of angular momentum. That a spin $j$ "points" in a direction means that its component along that direction is certainly $j\hbar$.`], {},
    [r`Garis dari $J$ ke $J-1$ punya frekuensi $2BJ$. Jumlah molekul di tingkat $J$ sebanding dengan $(2J+1)e^{-E_J/k_BT}$.`, r`The line from $J$ to $J-1$ has the frequency $2BJ$. The number of molecules in the level $J$ is proportional to $(2J+1)e^{-E_J/k_BT}$.`],
    part([r`Berapa jarak antara atom H dan Cl? Jawab dalam **pm** (1 pm = $10^{-12}$ m).`, r`What is the distance between the H and Cl atoms? Answer in **pm** (1 pm = $10^{-12}$ m).`], '', sqrt(HB / (4 * PI * mu * B)) * 1e12,
      [r`Garis $1\to0$ ada di $2B$, jadi $B=313$ GHz. Massa tereduksinya $\mu=${f(mu / U, 4)}$ u, hampir sama dengan massa hidrogen. Maka

$$r=\sqrt{\frac{\hbar}{4\pi\mu B}}=${f(sqrt(HB / (4 * PI * mu * B)) * 1e12)}\text{ pm}$$`,
      r`The line $1\to0$ is at $2B$, so $B=313$ GHz. The reduced mass is $\mu=${f(mu / U, 4)}$ u, almost the mass of hydrogen. Hence

$$r=\sqrt{\frac{\hbar}{4\pi\mu B}}=${f(sqrt(HB / (4 * PI * mu * B)) * 1e12)}\text{ pm}$$`]),
    part([r`Di frekuensi berapa garis $J=4\to3$? Jawab dalam **THz**.`, r`At what frequency is the line $J=4\to3$? Answer in **THz**.`], '', 2.504,
      [r`$2BJ=2\cdot313\text{ GHz}\cdot4=2.504$ THz.`, r`$2BJ=2\cdot313\text{ GHz}\cdot4=2.504$ THz.`]),
    part([r`Di tingkat $J$ mana terdapat paling banyak molekul pada suhu 300 K?`, r`In which level $J$ are there the most molecules at a temperature of 300 K?`], '', 3,
      [r`Anggap $J$ bilangan sembarang, dan turunkan $(2J+1)e^{-hBJ(J+1)/k_BT}$. Turunannya nol di $J=\sqrt{\frac{k_BT}{2hB}}-\frac12=${f(sqrt((KB * 300) / (2 * H * B)) - 0.5)}$.

Karena $J$ harus bulat, bandingkan kedua tetangganya: untuk $J=2$ bobotnya $5e^{-0.300}=3.70$, dan untuk $J=3$ bobotnya $7e^{-0.601}=3.84$. Jadi $J=3$.`,
      r`Treat $J$ as any number, and differentiate $(2J+1)e^{-hBJ(J+1)/k_BT}$. The derivative is zero at $J=\sqrt{\frac{k_BT}{2hB}}-\frac12=${f(sqrt((KB * 300) / (2 * H * B)) - 0.5)}$.

As $J$ must be an integer, compare the two neighbours: for $J=2$ the weight is $5e^{-0.300}=3.70$, and for $J=3$ it is $7e^{-0.601}=3.84$. So $J=3$.`], 0),
    part([r`Sebuah sistem berada di keadaan dengan $\ell=3$ dan $m=1$. Berapa ketidakpastian $\Delta L_x$, dalam satuan $\hbar$?`, r`A system is in the state with $\ell=3$ and $m=1$. What is the uncertainty $\Delta L_x$, in units of $\hbar$?`], '', sqrt(5.5),
      [r`$\langle L_x\rangle=0$, dan karena simetri $\langle L_x^2\rangle=\langle L_y^2\rangle$. Jumlah keduanya $\langle L^2-L_z^2\rangle=\hbar^2(12-1)$. Jadi $\Delta L_x=\hbar\sqrt{\frac{11}2}=${f(sqrt(5.5))}\,\hbar$.`,
      r`$\langle L_x\rangle=0$, and by symmetry $\langle L_x^2\rangle=\langle L_y^2\rangle$. Their sum is $\langle L^2-L_z^2\rangle=\hbar^2(12-1)$. So $\Delta L_x=\hbar\sqrt{\frac{11}2}=${f(sqrt(5.5))}\,\hbar$.`]),
    part([r`Inti $^{35}$Cl punya spin $j=\frac32$. Spin itu menunjuk ke arah 60° dari sumbu $z$. Berapa peluang mendapat $m=\frac32$ kalau $J_z$ diukur?`, r`The nucleus $^{35}$Cl has the spin $j=\frac32$. This spin points in a direction 60° from the $z$ axis. What is the probability of $m=\frac32$ when $J_z$ is measured?`], '', tilted(3, 3, 60 * deg),
      [r`Spin $\frac32$ bisa dianggap sebagai tiga spin $\frac12$ yang searah. $m=\frac32$ berarti ketiganya $\uparrow$, masing-masing dengan peluang $\cos^230^\circ=\frac34$. Jadi $\left(\frac34\right)^3=\frac{27}{64}=${f(27 / 64)}$.`,
      r`A spin $\frac32$ can be regarded as three parallel spins $\frac12$. $m=\frac32$ means that all three are $\uparrow$, each with probability $\cos^230^\circ=\frac34$. So $\left(\frac34\right)^3=\frac{27}{64}=${f(27 / 64)}$.`]),
    part([r`Sebuah spin $j$ yang besar menunjuk ke arah mendatar, 90° dari $z$. Berapa besar $j$ supaya simpangan baku $\frac mj$ hanya 0.01?`, r`A large spin $j$ points in a horizontal direction, 90° from $z$. How large must $j$ be for the standard deviation of $\frac mj$ to be only 0.01?`], '', 5000,
      [r`Simpangan baku $\frac mj$ adalah $\frac{\sin\theta}{\sqrt{2j}}$, dan $\sin90^\circ=1$. Dari $\frac1{\sqrt{2j}}=0.01$ didapat $2j=10^4$, jadi $j=5000$.`, r`The standard deviation of $\frac mj$ is $\frac{\sin\theta}{\sqrt{2j}}$, and $\sin90^\circ=1$. From $\frac1{\sqrt{2j}}=0.01$ we get $2j=10^4$, so $j=5000$.`])),

  exam('sp-x-jumlah', 'sp-jumlah', 40, ['Jam sesium dan garis hidrogen', 'The caesium clock and the hydrogen line'],
    [r`**Sesium, bagian (a) dan (b).** Atom sesium-133 punya spin inti $I=\frac72$. Elektron terluarnya berada di keadaan $s$, jadi hanya punya spin $S=\frac12$. Kedua spin berinteraksi melalui

$$H=\frac A{\hbar^2}\,\mathbf I\cdot\mathbf S$$

Spin totalnya $\mathbf F=\mathbf I+\mathbf S$, dengan $F^2=\hbar^2F(F+1)$. Interaksi ini membelah keadaan dasar menjadi dua tingkat. Selisih frekuensinya 9192.63177 MHz, dan bilangan inilah yang **mendefinisikan** satu detik.

**Hidrogen, bagian (c) dan (d).** Di sini $I=\frac12$ dan $\frac Ah=1420.4$ MHz. Sebuah medan magnet $B$ menambah energi $\frac{g\mu_BB}\hbar S_z$, dengan $\frac{g\mu_B}h=28.025$ GHz/T. Selisih energi antara kedua keadaan dengan $M=0$ adalah $\sqrt{A^2+b^2}$, dengan $b=g\mu_BB$.

**Satu elektron, bagian (e) dan (f).** Elektron dengan bilangan kuantum orbit $\ell$ punya momentum sudut total $J=\ell\pm\frac12$. Bagian (g) soal menghitung keadaan.`,
    r`**Caesium, parts (a) and (b).** The atom caesium-133 has the nuclear spin $I=\frac72$. Its outer electron is in an $s$ state, so it has only its spin $S=\frac12$. The two spins interact through

$$H=\frac A{\hbar^2}\,\mathbf I\cdot\mathbf S$$

The total spin is $\mathbf F=\mathbf I+\mathbf S$, with $F^2=\hbar^2F(F+1)$. This interaction splits the ground state into two levels. Their frequency difference is 9192.63177 MHz, and this number **defines** the second.

**Hydrogen, parts (c) and (d).** Here $I=\frac12$ and $\frac Ah=1420.4$ MHz. A magnetic field $B$ adds the energy $\frac{g\mu_BB}\hbar S_z$, with $\frac{g\mu_B}h=28.025$ GHz/T. The energy difference between the two states with $M=0$ is $\sqrt{A^2+b^2}$, with $b=g\mu_BB$.

**One electron, parts (e) and (f).** An electron with the orbital quantum number $\ell$ has the total angular momentum $J=\ell\pm\frac12$. Part (g) is about counting states.`], {},
    [r`$\mathbf I\cdot\mathbf S=\frac12(F^2-I^2-S^2)$. Untuk (e) pakai koefisien Clebsch-Gordan untuk $\ell$ bersama spin $\frac12$. Untuk (g) hitung keadaan dengan $M=0$ dan dengan $M=1$.`, r`$\mathbf I\cdot\mathbf S=\frac12(F^2-I^2-S^2)$. For (e) use the Clebsch-Gordan coefficients for $\ell$ together with a spin $\frac12$. For (g) count the states with $M=0$ and with $M=1$.`],
    part([r`Berapa $\frac Ah$ untuk sesium? Jawab dalam **MHz**.`, r`What is $\frac Ah$ for caesium? Answer in **MHz**.`], '', Acs,
      [r`Dari $\frac72$ dan $\frac12$ muncul $F=4$ dan $F=3$. $I^2$ dan $S^2$ sama untuk keduanya, jadi selisih energinya $\frac A2\left(4\cdot5-3\cdot4\right)=4A$. Maka $\frac Ah=\frac{9192.63}4=${f(Acs, 5)}$ MHz.`,
      r`From $\frac72$ and $\frac12$ arise $F=4$ and $F=3$. $I^2$ and $S^2$ are the same for both, so the energy difference is $\frac A2\left(4\cdot5-3\cdot4\right)=4A$. Hence $\frac Ah=\frac{9192.63}4=${f(Acs, 5)}$ MHz.`]),
    part([r`Seberapa jauh tingkat $F=4$ naik dari energi tanpa interaksi? Jawab sebagai frekuensi dalam **MHz**.`, r`How far does the level $F=4$ rise above the energy without the interaction? Answer as a frequency in **MHz**.`], '', 1.75 * Acs,
      [r`$I(I+1)=\frac{63}4$ dan $S(S+1)=\frac34$, jadi geserannya $\frac A2\left(20-\frac{63}4-\frac34\right)=\frac74A$, yaitu ${f(1.75 * Acs, 5)} MHz.

Pemeriksaan: $F=4$ punya 9 keadaan yang naik $\frac74A$, dan $F=3$ punya 7 keadaan yang turun $\frac94A$. $9\cdot\frac74=7\cdot\frac94$, jadi rata-ratanya nol.`,
      r`$I(I+1)=\frac{63}4$ and $S(S+1)=\frac34$, so the shift is $\frac A2\left(20-\frac{63}4-\frac34\right)=\frac74A$, which is ${f(1.75 * Acs, 5)} MHz.

A check: $F=4$ has 9 states that rise by $\frac74A$, and $F=3$ has 7 states that fall by $\frac94A$. $9\cdot\frac74=7\cdot\frac94$, so the mean is zero.`]),
    part([r`Atom hidrogen berada di medan liar yang kecil, 0.1 mT. Berapa frekuensi garis di antara kedua keadaan $M=0$ bergeser? Jawab dalam **kHz**.`, r`A hydrogen atom is in a small stray field of 0.1 mT. By how much does the frequency of the line between the two states $M=0$ shift? Answer in **kHz**.`], '', 1000 * (hypot(Ah, bField) - Ah),
      [r`$\frac bh=28.025\text{ GHz/T}\cdot10^{-4}\text{ T}=${f(bField)}$ MHz, jauh lebih kecil dari $\frac Ah$. Maka

$$\sqrt{A^2+b^2}-A\approx\frac{b^2}{2A}$$

yaitu ${f(1000 * (hypot(Ah, bField) - Ah))} kHz. Garis yang lain bergeser sebesar $\frac b2$, sekitar 1.4 MHz: lima ratus kali lebih jauh.`,
      r`$\frac bh=28.025\text{ GHz/T}\cdot10^{-4}\text{ T}=${f(bField)}$ MHz, much smaller than $\frac Ah$. Hence

$$\sqrt{A^2+b^2}-A\approx\frac{b^2}{2A}$$

which is ${f(1000 * (hypot(Ah, bField) - Ah))} kHz. The other lines shift by $\frac b2$, about 1.4 MHz: five hundred times as far.`]),
    part([r`Pada medan berapa selisih kedua keadaan $M=0$ hidrogen menjadi dua kali nilainya tanpa medan? Jawab dalam **mT**.`, r`At what field does the difference of the two $M=0$ states of hydrogen become twice its value without a field? Answer in **mT**.`], '', (sqrt(3) * Ah) / 28.02495,
      [r`$\sqrt{A^2+b^2}=2A$ memberi $b=\sqrt3A$. Jadi $B=\frac{\sqrt3\cdot1420.4\text{ MHz}}{28.025\text{ GHz/T}}=${f((sqrt(3) * Ah) / 28.02495)}$ mT.`, r`$\sqrt{A^2+b^2}=2A$ gives $b=\sqrt3A$. So $B=\frac{\sqrt3\cdot1420.4\text{ MHz}}{28.025\text{ GHz/T}}=${f((sqrt(3) * Ah) / 28.02495)}$ mT.`]),
    part([r`Sebuah elektron dengan $\ell=2$ berada di keadaan $|J=\frac52,M=\frac32\rangle$. Berapa peluang spinnya $\uparrow$?`, r`An electron with $\ell=2$ is in the state $|J=\frac52,M=\frac32\rangle$. What is the probability that its spin is $\uparrow$?`], '', 0.8,
      [r`Untuk $J=\ell+\frac12$ peluang $\uparrow$ adalah $\frac{\ell+\frac12+M}{2\ell+1}=\frac{2+\frac12+\frac32}5=0.8$.`, r`For $J=\ell+\frac12$ the probability of $\uparrow$ is $\frac{\ell+\frac12+M}{2\ell+1}=\frac{2+\frac12+\frac32}5=0.8$.`]),
    part([r`Momen magnet elektron sebanding dengan $L_z+2S_z$, dan di keadaan dengan $J$ tertentu rata-ratanya $g_J\hbar M$. Berapa $g_J$ untuk $\ell=2$ dan $J=\frac32$?`, r`The magnetic moment of the electron is proportional to $L_z+2S_z$, and in a state of definite $J$ its mean is $g_J\hbar M$. What is $g_J$ for $\ell=2$ and $J=\frac32$?`], '', 0.8,
      [r`$L_z+2S_z=J_z+S_z$. Untuk $J=\ell-\frac12$ koefisien Clebsch-Gordan memberi $\langle S_z\rangle=-\frac{\hbar M}{2\ell+1}$. Jadi $g_J=1-\frac1{2\ell+1}=1-\frac15=0.8$.`, r`$L_z+2S_z=J_z+S_z$. For $J=\ell-\frac12$ the Clebsch-Gordan coefficients give $\langle S_z\rangle=-\frac{\hbar M}{2\ell+1}$. So $g_J=1-\frac1{2\ell+1}=1-\frac15=0.8$.`]),
    part([r`Enam spin $\frac12$ digabung. Berapa banyak keadaan yang punya spin total $J=0$?`, r`Six spins $\frac12$ are combined. How many states have the total spin $J=0$?`], '', 5,
      [r`Setiap keluarga dengan $J\ge1$ punya satu keadaan dengan $M=0$ dan satu dengan $M=1$. Keluarga dengan $J=0$ hanya punya $M=0$. Jadi yang dicari adalah jumlah keadaan dengan $M=0$ dikurangi jumlah dengan $M=1$.

$M=0$ berarti tiga $\uparrow$ dari enam, dan $M=1$ berarti empat: $\binom63-\binom64=20-15=5$.`,
      r`Every family with $J\ge1$ has one state with $M=0$ and one with $M=1$. A family with $J=0$ has only $M=0$. So the answer is the number of states with $M=0$ minus the number with $M=1$.

$M=0$ means three $\uparrow$ out of six, and $M=1$ means four: $\binom63-\binom64=20-15=5$.`], 0)),
];
