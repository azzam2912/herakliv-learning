// Exam problems on nanoelectronics; format in ../circuits/exam.js, checks in tests/nano.js.
import { exam, part, r } from '../circuits/exam.js';

const { PI, exp, log, sqrt } = Math;
const A = 0.0381; // ħ²/2m₀, eV·nm²
const HBAR = 0.6582; // eV·fs
const VT = 0.02585;
const RQ = 12906.4; // h/2q²
const WAVE = [r`$\frac{\hbar^2}{2m_0}=0.0381$ eV·nm², $\hbar=0.6582$ eV·fs, $h=4.1357$ eV·fs.`, r`$\frac{\hbar^2}{2m_0}=0.0381$ eV·nm², $\hbar=0.6582$ eV·fs, $h=4.1357$ eV·fs.`];
const CARRY = [r`$\frac{h}{2q^2}=12.906$ kΩ, $V_t=25.85$ mV di 300 K.`, r`$\frac{h}{2q^2}=12.906$ kΩ, $V_t=25.85$ mV at 300 K.`];
const HEAT = [r`$k=1.380649\cdot10^{-23}$ J/K $=0.0861733$ meV/K.`, r`$k=1.380649\cdot10^{-23}$ J/K $=0.0861733$ meV/K.`];

export const NANO_WAVE_EXAMS = [
  exam('na-x-paket', 'na-paket', 45, ['Kanal InAs', 'An InAs channel'],
    [r`Sebuah transistor punya kanal dari InAs sepanjang 30 nm. Kita mengikuti satu elektron yang menyeberanginya tanpa menabrak apa pun. Energinya $E=0.15$ eV di atas dasar pita.

Di dalam kristal elektron bergerak seolah-olah punya massa lain, **massa efektif** $m^*$. Untuk InAs $m^*=0.023m_0$, dengan $m_0$ massa elektron bebas. Selama pitanya boleh dianggap parabola, energinya $E=\frac{\hbar^2k^2}{2m^*}$ dengan $k$ bilangan gelombangnya.

Elektron itu bukan titik, melainkan **paket gelombang**. Peluang menemukannya berbentuk Gauss dengan simpangan baku $\sigma$. Mula-mula $\sigma_0=6$ nm. Paket itu melebar selama bergerak:

$$\sigma(t)=\sigma_0\sqrt{1+\left(\frac{\hbar t}{2m^*\sigma_0^2}\right)^2}$$

Bagian a sampai d memakai pita parabola. Dua bagian terakhir memakai pita InAs yang lebih teliti.`,
    r`A transistor has a channel of InAs that is 30 nm long. We follow one electron that crosses it without hitting anything. Its energy is $E=0.15$ eV above the band edge.

Inside a crystal an electron moves as if it had another mass, the **effective mass** $m^*$. For InAs $m^*=0.023m_0$, with $m_0$ the mass of a free electron. As long as the band may be taken as a parabola, the energy is $E=\frac{\hbar^2k^2}{2m^*}$ with $k$ the wave number.

The electron is not a point but a **wave packet**. The probability of finding it is Gaussian with a standard deviation $\sigma$. At first $\sigma_0=6$ nm. The packet widens as it moves:

$$\sigma(t)=\sigma_0\sqrt{1+\left(\frac{\hbar t}{2m^*\sigma_0^2}\right)^2}$$

Parts a to d use the parabolic band. The last two parts use a more accurate band for InAs.`], {}, WAVE,
    part([r`Berapa kecepatan elektron itu?`, r`What is the velocity of the electron?`], 'm/s', 1.51466e6, [r`Kecepatan paket adalah kecepatan grup $v=\frac1\hbar\frac{dE}{dk}=\frac{\hbar k}{m^*}=\sqrt{\frac{2E}{m^*}}$. Dengan $\frac{\hbar^2}{2m_0}=0.0381$ eV·nm²: $v=\frac{2}{\hbar}\sqrt{\frac{0.0381\cdot0.15}{0.023}}=1.51$ nm/fs, yaitu $1.51\cdot10^6$ m/s.`, r`A packet moves with the group velocity $v=\frac1\hbar\frac{dE}{dk}=\frac{\hbar k}{m^*}=\sqrt{\frac{2E}{m^*}}$. With $\frac{\hbar^2}{2m_0}=0.0381$ eV·nm²: $v=\frac{2}{\hbar}\sqrt{\frac{0.0381\cdot0.15}{0.023}}=1.51$ nm/fs, that is, $1.51\cdot10^6$ m/s.`]),
    part([r`Berapa **fs** elektron itu berada di kanal?`, r`How many **fs** does the electron spend in the channel?`], '', 19.806, [r`$t=\frac{30}{1.515}=19.8$ fs.`, r`$t=\frac{30}{1.515}=19.8$ fs.`]),
    part([r`Berapa **nm** simpangan baku paketnya saat tiba di ujung kanal?`, r`How many **nm** is the standard deviation of the packet when it reaches the end of the channel?`], '', 10.248, [r`$\frac{\hbar t}{2m^*\sigma_0^2}=1.38$, sehingga $\sigma=6\sqrt{1+1.38^2}=10.2$ nm.`, r`$\frac{\hbar t}{2m^*\sigma_0^2}=1.38$, so $\sigma=6\sqrt{1+1.38^2}=10.2$ nm.`]),
    part([r`Berapa **nm** simpangan baku awal yang membuat paketnya paling sempit saat tiba?`, r`How many **nm** should the initial standard deviation be to make the packet as narrow as possible on arrival?`], '', 7.0603, [r`Tulis $\beta=\frac{\hbar t}{2m^*}$. Lalu $\sigma^2=\sigma_0^2+\frac{\beta^2}{\sigma_0^2}$, dan itu paling kecil di $\sigma_0=\sqrt\beta=7.06$ nm. Paketnya lalu tiba dengan simpangan baku $\sqrt{2\beta}=9.98$ nm. Paket yang lebih sempit di awal justru lebih lebar di akhir, dan keuntungannya di sini kecil.`, r`Write $\beta=\frac{\hbar t}{2m^*}$. Then $\sigma^2=\sigma_0^2+\frac{\beta^2}{\sigma_0^2}$, which is smallest at $\sigma_0=\sqrt\beta=7.06$ nm. The packet then arrives with a standard deviation of $\sqrt{2\beta}=9.98$ nm. A packet that is narrower at the start is wider at the end, and the gain here is small.`]),
    part([r`Pita InAs sebenarnya tidak parabola: $E(1+\alpha E)=\frac{\hbar^2k^2}{2m^*}$ dengan $\alpha=2.5$ /eV. Berapa kecepatan yang benar di $E=0.15$ eV?`, r`The band of InAs is in fact not a parabola: $E(1+\alpha E)=\frac{\hbar^2k^2}{2m^*}$ with $\alpha=2.5$ /eV. What is the correct velocity at $E=0.15$ eV?`], 'm/s', 1.01491e6, [r`Turunkan kedua sisi terhadap $k$: $(1+2\alpha E)\frac{dE}{dk}=\frac{\hbar^2k}{m^*}$, sehingga $v=\frac{\hbar k}{m^*(1+2\alpha E)}$. $k$-nya sekarang mengikuti dari $E(1+\alpha E)=0.206$ eV, dan $1+2\alpha E=1.75$. Hasilnya $1.01\cdot10^6$ m/s, sepertiga lebih lambat daripada perkiraan parabola.`, r`Differentiate both sides with respect to $k$: $(1+2\alpha E)\frac{dE}{dk}=\frac{\hbar^2k}{m^*}$, so $v=\frac{\hbar k}{m^*(1+2\alpha E)}$. Now $k$ follows from $E(1+\alpha E)=0.206$ eV, and $1+2\alpha E=1.75$. The result is $1.01\cdot10^6$ m/s, a third slower than the parabolic estimate.`]),
    part([r`Berapa kecepatan tertinggi yang mungkin di pita itu, berapa pun energinya?`, r`What is the highest velocity possible in that band, whatever the energy?`], 'm/s', 1.23672e6, [r`$v^2=\frac{2E(1+\alpha E)}{m^*(1+2\alpha E)^2}$. Karena $(1+2\alpha E)^2=1+4\alpha E(1+\alpha E)$, ini naik terus menuju $\frac1{2\alpha m^*}$. Jadi $v\to\frac{1}{\sqrt{2\alpha m^*}}=1.24\cdot10^6$ m/s. Medan yang lebih besar tidak bisa membuat elektronnya lebih cepat dari ini.`, r`$v^2=\frac{2E(1+\alpha E)}{m^*(1+2\alpha E)^2}$. Because $(1+2\alpha E)^2=1+4\alpha E(1+\alpha E)$, this rises steadily towards $\frac1{2\alpha m^*}$. So $v\to\frac{1}{\sqrt{2\alpha m^*}}=1.24\cdot10^6$ m/s. No larger field can make the electron faster than this.`])),
  exam('na-x-sumur', 'na-sumur', 50, ['Sumur yang tidak dalam', 'A well that is not deep'],
    [r`Lapisan InGaAs setebal $w=8$ nm terjepit di antara dua lapisan bahan lain. Di dalam lapisan itu energi terendah elektron 0.5 eV lebih rendah daripada di kedua sisinya. Untuk gerak tegak lurus lapisan, elektron merasakan **sumur kuantum**: dasar datar selebar 8 nm dengan dinding setinggi $V=0.5$ eV. Massa efektifnya $m^*=0.042m_0$ di dalam sumur maupun di dinding.

Energi $E$ diukur dari dasar sumur. Tingkat dengan $E<V$ terikat: elektronnya tidak bisa pergi. Di dalam sumur gelombangnya sinus atau kosinus dengan $k=\frac{\sqrt{2m^*E}}\hbar$. Di dinding gelombang itu mengecil seperti $e^{-\kappa x}$ dengan $\kappa=\frac{\sqrt{2m^*(V-E)}}\hbar$, sehingga ada peluang kecil elektron berada di luar sumur.

Gelombang dan kemiringannya harus sambung di kedua tepi sumur. Dengan $\theta=\frac{kw}2$ dan $\theta_0=\frac w{2\hbar}\sqrt{2m^*V}$ syarat itu menjadi

$$\tan\theta=\sqrt{\frac{\theta_0^2}{\theta^2}-1}\ (E_1,E_3,\dots),\qquad-\cot\theta=\sqrt{\frac{\theta_0^2}{\theta^2}-1}\ (E_2,E_4,\dots)$$`,
    r`A layer of InGaAs, $w=8$ nm thick, is sandwiched between two layers of another material. Inside the layer the lowest energy of an electron is 0.5 eV lower than on either side. For motion across the layer the electron feels a **quantum well**: a flat bottom 8 nm wide with walls of height $V=0.5$ eV. The effective mass is $m^*=0.042m_0$ in the well as well as in the walls.

The energy $E$ is measured from the bottom of the well. Levels with $E<V$ are bound: the electron cannot leave. Inside the well the wave is a sine or a cosine with $k=\frac{\sqrt{2m^*E}}\hbar$. In the walls it decays as $e^{-\kappa x}$ with $\kappa=\frac{\sqrt{2m^*(V-E)}}\hbar$, so there is a small probability of finding the electron outside the well.

The wave and its slope must be continuous at both edges of the well. With $\theta=\frac{kw}2$ and $\theta_0=\frac w{2\hbar}\sqrt{2m^*V}$ this condition becomes

$$\tan\theta=\sqrt{\frac{\theta_0^2}{\theta^2}-1}\ (E_1,E_3,\dots),\qquad-\cot\theta=\sqrt{\frac{\theta_0^2}{\theta^2}-1}\ (E_2,E_4,\dots)$$`], {},
    [r`Persamaannya tidak punya penyelesaian tertutup: cari $\theta$ secara numerik. Setiap selang $\frac\pi2$ di bawah $\theta_0$ berisi satu akar. $\frac{\hbar^2}{2m_0}=0.0381$ eV·nm².`, r`The equations have no closed solution: find $\theta$ numerically. Every interval of $\frac\pi2$ below $\theta_0$ contains one root. $\frac{\hbar^2}{2m_0}=0.0381$ eV·nm².`],
    part([r`Berapa tingkat yang terikat di sumur itu?`, r`How many levels are bound in this well?`], '', 2, [r`$\theta_0=4\sqrt{\frac{0.042\cdot0.5}{0.0381}}=2.970$. Selang $\frac\pi2$ yang dimulai di bawah $\theta_0$ ada $\left\lceil\frac{2.970}{\pi/2}\right\rceil=\lceil1.89\rceil=2$, sehingga ada dua tingkat.`, r`$\theta_0=4\sqrt{\frac{0.042\cdot0.5}{0.0381}}=2.970$. The number of intervals of $\frac\pi2$ that begin below $\theta_0$ is $\left\lceil\frac{2.970}{\pi/2}\right\rceil=\lceil1.89\rceil=2$, so there are two levels.`], 0),
    part([r`Berapa **meV** $E_1$ kalau dindingnya tak hingga tinggi?`, r`How many **meV** would $E_1$ be if the walls were infinitely high?`], '', 139.893, [r`Lalu tepat setengah panjang gelombang muat di sumur, $k=\frac\pi w$: $E_1=\frac{0.0381\pi^2}{0.042\cdot64}=0.140$ eV.`, r`Then exactly half a wavelength fits in the well, $k=\frac\pi w$: $E_1=\frac{0.0381\pi^2}{0.042\cdot64}=0.140$ eV.`]),
    part([r`Berapa **meV** $E_1$ yang sebenarnya?`, r`How many **meV** is the true $E_1$?`], '', 77.208, [r`Akar cabang tangen untuk $\theta_0=2.970$ adalah $\theta=1.167$. Karena $E\propto\theta^2$: $E_1=500\left(\frac{1.167}{2.970}\right)^2=77.2$ meV. Itu sekitar separuh dari nilai dinding tak hingga, karena gelombangnya merembes ke dinding dan dengan begitu menjadi lebih panjang.`, r`The root of the tangent branch for $\theta_0=2.970$ is $\theta=1.167$. Because $E\propto\theta^2$: $E_1=500\left(\frac{1.167}{2.970}\right)^2=77.2$ meV. That is about half of the value for infinite walls, because the wave leaks into the walls and thus becomes longer.`]),
    part([r`Berapa **meV** $E_2$?`, r`How many **meV** is $E_2$?`], '', 292.403, [r`Akar cabang kotangen $\theta=2.271$: $E_2=500\left(\frac{2.271}{2.970}\right)^2=292$ meV.`, r`The root of the cotangent branch is $\theta=2.271$: $E_2=500\left(\frac{2.271}{2.970}\right)^2=292$ meV.`]),
    part([r`Cahaya bisa mengangkat elektron dari $E_1$ ke $E_2$. Berapa **µm** panjang gelombang yang diserap? ($hc=1.2398$ eV·µm)`, r`Light can lift an electron from $E_1$ to $E_2$. How many **µm** is the wavelength that is absorbed? ($hc=1.2398$ eV·µm)`], '', 5.7615, [r`$\lambda=\frac{1.2398}{0.2924-0.0772}=\frac{1.2398}{0.2152}=5.76$ µm, inframerah tengah. Dengan dinding tak hingga jawabannya 2.95 µm, dua kali terlalu kecil.`, r`$\lambda=\frac{1.2398}{0.2924-0.0772}=\frac{1.2398}{0.2152}=5.76$ µm, in the mid-infrared. Infinite walls would give 2.95 µm, too small by a factor of two.`]),
    part([r`Berapa persen peluang elektron di $E_1$ berada **di luar** sumur?`, r`What is the probability, in percent, that an electron in $E_1$ is **outside** the well?`], '%', 4.13897, [r`Ambil gelombang $\cos kx$ di dalam. Luas kuadratnya di dalam $\frac w2+\frac{\sin2\theta}{2k}=5.24$ nm. Di tepi kuadratnya $\cos^2\theta$, dan kedua ekornya bersama-sama memberi $\frac{\cos^2\theta}{\kappa}=0.226$ nm. Jadi $\frac{0.226}{5.24+0.226}=4.1\%$.`, r`Take the wave inside to be $\cos kx$. The area under its square inside is $\frac w2+\frac{\sin2\theta}{2k}=5.24$ nm. At the edge the square is $\cos^2\theta$, and the two tails together give $\frac{\cos^2\theta}{\kappa}=0.226$ nm. So $\frac{0.226}{5.24+0.226}=4.1\%$.`]),
    part([r`Berapa **nm** lebar terkecil sumur yang punya tingkat terikat ketiga?`, r`How many **nm** is the smallest width at which the well has a third bound level?`], '', 2 * PI * sqrt(A / 0.021), [r`Tingkat ketiga muncul saat $\theta_0=\pi$, sehingga $w=\frac{2\pi\hbar}{\sqrt{2m^*V}}=2\pi\sqrt{\frac{0.0381}{0.021}}=8.46$ nm.`, r`The third level appears when $\theta_0=\pi$, so $w=\frac{2\pi\hbar}{\sqrt{2m^*V}}=2\pi\sqrt{\frac{0.0381}{0.021}}=8.46$ nm.`])),
  exam('na-x-terobos', 'na-terobos', 45, ['Oksida terowongan', 'A tunnel oxide'],
    [r`Memori flash menyimpan bit sebagai muatan di gerbang yang terbungkus oksida. Muatan itu masuk dan keluar dengan **menerobos** oksida, yang sebenarnya terlarang bagi elektron. Penghalangnya $\phi=3.2$ eV tinggi, dan massa efektif di dalamnya $m^*=0.42m_0$. Oksida terowongannya setebal 8 nm.

Di dalam penghalang gelombang elektron mengecil seperti $e^{-\kappa x}$ dengan $\kappa=\frac{\sqrt{2m^*\phi}}\hbar$. Peluangnya adalah kuadrat gelombang itu, sehingga untuk penghalang setebal $d$ kira-kira $e^{-2\kappa d}$.

Saat menulis, medan $F$ di oksida memiringkan penghalangnya. Elektron lalu hanya perlu menembus bagian segitiga setebal $\frac\phi{qF}$. Ini disebut penerobosan Fowler-Nordheim, dan arusnya sebanding dengan $e^{-B}$ dengan

$$B=\frac43\,\kappa\,\frac\phi{qF}$$

Dua bagian terakhir membahas penghalang lain: sebuah penghalang kotak yang tipis, dan dua penghalang berurutan.`,
    r`A flash memory stores a bit as charge on a gate that is wrapped in oxide. That charge gets in and out by **tunnelling** through the oxide, which is actually forbidden to electrons. The barrier is $\phi=3.2$ eV high, and the effective mass in it is $m^*=0.42m_0$. The tunnel oxide is 8 nm thick.

Inside the barrier the wave of the electron decays as $e^{-\kappa x}$ with $\kappa=\frac{\sqrt{2m^*\phi}}\hbar$. The probability is the square of that wave, so for a barrier of thickness $d$ it is roughly $e^{-2\kappa d}$.

During writing the field $F$ in the oxide tilts the barrier. The electron then only has to get through a triangular part of thickness $\frac\phi{qF}$. This is called Fowler-Nordheim tunnelling, and the current is proportional to $e^{-B}$ with

$$B=\frac43\,\kappa\,\frac\phi{qF}$$

The last two parts deal with other barriers: a thin square one, and two barriers in a row.`], {}, WAVE,
    part([r`Berapa **per nm** $\kappa$ untuk elektron yang menghadapi penghalang setinggi penuh?`, r`How many **per nm** is $\kappa$ for an electron facing the full height of the barrier?`], '', sqrt((0.42 * 3.2) / A), [r`$\kappa=\sqrt{\frac{0.42\cdot3.2}{0.0381}}=5.94$ /nm.`, r`$\kappa=\sqrt{\frac{0.42\cdot3.2}{0.0381}}=5.94$ /nm.`]),
    part([r`Oksida gerbang yang tipis dari bahan yang sama bocor karena penerobosan langsung. Berapa kali bocornya naik kalau oksida itu 0.15 nm lebih tipis?`, r`A thin gate oxide of the same material leaks by direct tunnelling. By what factor does the leakage rise if that oxide is 0.15 nm thinner?`], '', 5.94053, [r`$e^{2\kappa\,\Delta d}=e^{2\cdot5.94\cdot0.15}=5.9$ kali, hanya karena berkurang kurang dari satu lapis atom.`, r`$e^{2\kappa\,\Delta d}=e^{2\cdot5.94\cdot0.15}=5.9$ times, for losing less than one layer of atoms.`]),
    part([r`Saat menulis, medan di oksida terowongannya 1.1 V/nm. Berapa eksponen Fowler-Nordheim $B$?`, r`While writing, the field in the tunnel oxide is 1.1 V/nm. What is the Fowler-Nordheim exponent $B$?`], '', 23.0374, [r`Bagian segitiganya setebal $\frac{3.2}{1.1}=2.91$ nm. $B=\frac43\cdot5.94\cdot2.91=23.0$.`, r`The triangular part is $\frac{3.2}{1.1}=2.91$ nm thick. $B=\frac43\cdot5.94\cdot2.91=23.0$.`]),
    part([r`Medannya naik 5%. Berapa kali arus tulisnya naik, kalau hanya eksponennya yang dihitung?`, r`The field rises by 5%. By what factor does the writing current rise, counting only the exponent?`], '', 2.99522, [r`$B$ berbanding terbalik dengan $F$: $e^{23.04\left(1-\frac1{1.05}\right)}=e^{1.097}=3.0$. Karena itu selisih tebal 5% di antara dua sel sudah membuat yang satu tiga kali lebih cepat tertulis daripada yang lain.`, r`$B$ is inversely proportional to $F$: $e^{23.04\left(1-\frac1{1.05}\right)}=e^{1.097}=3.0$. So a difference of 5% in thickness between two cells already makes one of them three times as fast to write as the other.`]),
    part([r`Elektron dengan energi $E=0.5$ eV datang ke penghalang **kotak** setinggi $V=3.2$ eV dan setebal 1 nm. Massanya $0.42m_0$ di mana-mana. Berapa **per juta** peluangnya lewat, dihitung dengan tepat?`, r`An electron with an energy of $E=0.5$ eV arrives at a **square** barrier of height $V=3.2$ eV and thickness 1 nm. Its mass is $0.42m_0$ everywhere. What is its exact probability of passing, in **parts per million**?`], '', 38.5001, [r`Menyambung gelombang di kedua tepi memberi $\mathcal T=\left[1+\frac{V^2\sinh^2\kappa d}{4E(V-E)}\right]^{-1}$. Di sini $\kappa=\sqrt{\frac{0.42\cdot2.7}{0.0381}}=5.456$ /nm, sehingga $\sinh^2\kappa d=1.37\cdot10^4$ dan $\frac{V^2}{4E(V-E)}=1.90$. Hasilnya $3.85\cdot10^{-5}$, atau 38.5 per juta.`, r`Matching the wave at both edges gives $\mathcal T=\left[1+\frac{V^2\sinh^2\kappa d}{4E(V-E)}\right]^{-1}$. Here $\kappa=\sqrt{\frac{0.42\cdot2.7}{0.0381}}=5.456$ /nm, so $\sinh^2\kappa d=1.37\cdot10^4$ and $\frac{V^2}{4E(V-E)}=1.90$. The result is $3.85\cdot10^{-5}$, or 38.5 parts per million.`]),
    part([r`Dua penghalang berurutan punya peluang tembus $\mathcal T_1=10^{-2}$ dan $\mathcal T_2=3\cdot10^{-3}$. Gelombang yang memantul di antara keduanya bisa saling menguatkan (resonansi). Berapa peluang tembus tertinggi keduanya bersama-sama?`, r`Two barriers in a row have transmission probabilities $\mathcal T_1=10^{-2}$ and $\mathcal T_2=3\cdot10^{-3}$. The waves bouncing between them can reinforce each other (resonance). What is the highest probability of passing both?`], '', 0.71, [r`Untuk peluang yang kecil puncaknya $\frac{4\mathcal T_1\mathcal T_2}{(\mathcal T_1+\mathcal T_2)^2}=\frac{4\cdot10\cdot3}{13^2}=0.71$. Bersama-sama keduanya jauh lebih mudah ditembus daripada masing-masing, tetapi hanya di sekitar satu energi.`, r`For small probabilities the peak is $\frac{4\mathcal T_1\mathcal T_2}{(\mathcal T_1+\mathcal T_2)^2}=\frac{4\cdot10\cdot3}{13^2}=0.71$. Together they are far easier to pass than either alone, but only near one energy.`])),
  exam('na-x-fermi', 'na-fermi', 45, ['Emas, GaAs, dan satu orbital', 'Gold, GaAs and one orbital'],
    [r`Elektron adalah fermion: setiap keadaan hanya bisa diisi satu elektron. Peluang sebuah keadaan berenergi $E$ terisi diberikan oleh fungsi Fermi

$$f(E)=\frac1{1+e^{(E-\mu)/kT}}$$

$\mu$ adalah potensial kimia, energi tempat peluang itu tepat separuh. Di suhu nol semua keadaan terisi sampai $\mu$, yang lalu disebut energi Fermi $E_F$.

Soal ini memakainya di tiga sistem. **Emas** punya 59 elektron bebas per nm³ dengan massa elektron bebas. Sebuah **lapisan GaAs** ($m^*=0.067m_0$) punya $n=5\cdot10^{11}$ elektron per cm² di 77 K, semuanya di satu subpita. Rapat keadaan sebuah subpita dua dimensi tetap, $D=\frac{m^*}{\pi\hbar^2}$ per energi dan luas, dengan kedua spin dihitung. Yang ketiga adalah **satu orbital** sebuah molekul yang bisa menampung dua elektron dengan spin berlawanan.`,
    r`Electrons are fermions: each state can hold only one electron. The probability that a state of energy $E$ is filled is given by the Fermi function

$$f(E)=\frac1{1+e^{(E-\mu)/kT}}$$

$\mu$ is the chemical potential, the energy at which that probability is exactly one half. At zero temperature all states are filled up to $\mu$, which is then called the Fermi energy $E_F$.

This problem uses it for three systems. **Gold** has 59 free electrons per nm³ with the mass of a free electron. A **layer of GaAs** ($m^*=0.067m_0$) has $n=5\cdot10^{11}$ electrons per cm² at 77 K, all in one subband. The density of states of a two-dimensional subband is constant, $D=\frac{m^*}{\pi\hbar^2}$ per energy and area, counting both spins. The third is **a single orbital** of a molecule that can hold two electrons with opposite spins.`], {}, WAVE.map((t) => `${t} $k=0.0861733$ meV/K.`),
    part([r`Berapa **eV** energi Fermi emas?`, r`How many **eV** is the Fermi energy of gold?`], '', 5.52637, [r`Di suhu nol elektron mengisi bola di ruang $k$ dengan jari-jari $k_F=(3\pi^2n)^{1/3}=(3\pi^2\cdot59)^{1/3}=12.04$ /nm. $E_F=0.0381\cdot12.04^2=5.53$ eV.`, r`At zero temperature the electrons fill a sphere in $k$ space of radius $k_F=(3\pi^2n)^{1/3}=(3\pi^2\cdot59)^{1/3}=12.04$ /nm. $E_F=0.0381\cdot12.04^2=5.53$ eV.`]),
    part([r`Berapa kecepatan elektron di energi Fermi emas?`, r`What is the velocity of the electrons at the Fermi energy of gold?`], 'm/s', 1.3943e6, [r`$v_F=\frac{\hbar k_F}{m_0}=\frac{2\cdot0.0381\cdot12.04}{0.6582}=1.39$ nm/fs. Elektron bergerak secepat itu bahkan di suhu nol, karena semua keadaan yang lebih lambat sudah terisi.`, r`$v_F=\frac{\hbar k_F}{m_0}=\frac{2\cdot0.0381\cdot12.04}{0.6582}=1.39$ nm/fs. Electrons move this fast even at zero temperature, because all slower states are already filled.`]),
    part([r`Berapa **meV** potensial kimia lapisan GaAs itu di atas dasar subpitanya?`, r`How many **meV** is the chemical potential of the GaAs layer above the bottom of its subband?`], '', 17.3996, [r`Dengan $D$ yang tetap, $n=\int_0^\infty D f\,dE=DkT\ln\left(1+e^{\mu/kT}\right)$. $kT=6.635$ meV dan $\frac n{DkT}=2.692$, sehingga $\mu=6.635\ln\left(e^{2.692}-1\right)=17.4$ meV.`, r`With a constant $D$, $n=\int_0^\infty D f\,dE=DkT\ln\left(1+e^{\mu/kT}\right)$. $kT=6.635$ meV and $\frac n{DkT}=2.692$, so $\mu=6.635\ln\left(e^{2.692}-1\right)=17.4$ meV.`]),
    part([r`Hanya elektron dengan energi di sekitar $\mu$ yang ikut menghantar. Bobotnya $-\frac{df}{dE}$, sebuah puncak di $\mu$. Berapa **meV** lebar puncak itu di setengah tingginya pada 77 K?`, r`Only electrons with energies near $\mu$ take part in conduction. Their weight is $-\frac{df}{dE}$, a peak at $\mu$. How many **meV** wide is that peak at half its height at 77 K?`], '', 4 * log(1 + Math.SQRT2) * 6.63534, [r`$-\frac{df}{dE}=\frac1{4kT\cosh^2\frac{E-\mu}{2kT}}$. Separuh tingginya tercapai di $\cosh=\sqrt2$, yaitu $\frac{E-\mu}{2kT}=\pm\ln(1+\sqrt2)$. Lebarnya $4\ln(1+\sqrt2)\,kT=3.53kT=23.4$ meV.`, r`$-\frac{df}{dE}=\frac1{4kT\cosh^2\frac{E-\mu}{2kT}}$. Half the height is reached at $\cosh=\sqrt2$, that is, $\frac{E-\mu}{2kT}=\pm\ln(1+\sqrt2)$. The width is $4\ln(1+\sqrt2)\,kT=3.53kT=23.4$ meV.`]),
    part([r`Berapa $kT$ di atas $\mu$ letak keadaan yang terisi dengan peluang 1%?`, r`How many $kT$ above $\mu$ lies a state that is filled with a probability of 1%?`], '', log(99), [r`Dari fungsi Fermi $\frac{E-\mu}{kT}=\ln\frac{1-f}f=\ln99=4.60$.`, r`From the Fermi function $\frac{E-\mu}{kT}=\ln\frac{1-f}f=\ln99=4.60$.`]),
    part([r`Orbital molekul itu terletak $1kT$ **di bawah** $\mu$. Kedua elektronnya saling menolak, sehingga elektron kedua memerlukan energi tambahan $U=4kT$. Berapa elektron rata-rata di orbital itu?`, r`The orbital of the molecule lies $1kT$ **below** $\mu$. Its two electrons repel each other, so the second electron costs an additional energy of $U=4kT$. How many electrons are in the orbital on average?`], '', (2 * exp(1) + 2 * exp(-2)) / (1 + 2 * exp(1) + exp(-2)), [r`Setiap keadaan orbital itu punya bobot $e^{-(E-N\mu)/kT}$ dengan $N$ elektron. Kosong: 1. Satu elektron, dengan dua pilihan spin: $2e^1$. Dua elektron: $e^{2-4}=e^{-2}$. Rata-ratanya $\frac{2e+2e^{-2}}{1+2e+e^{-2}}=0.87$. Tanpa tolakan isinya 1.46.`, r`Every state of the orbital has the weight $e^{-(E-N\mu)/kT}$ with $N$ electrons. Empty: 1. One electron, with two choices of spin: $2e^1$. Two electrons: $e^{2-4}=e^{-2}$. The average is $\frac{2e+2e^{-2}}{1+2e+e^{-2}}=0.87$. Without repulsion it would be 1.46.`])),
  exam('na-x-keadaan', 'na-keadaan', 45, ['Kanal yang cepat tetapi kosong', 'A channel that is fast but empty'],
    [r`Elektron di InAs ringan ($m^*=0.023m_0$) dan karena itu cepat. Soal ini menunjukkan harganya: bahan dengan massa kecil hanya punya sedikit keadaan yang bisa diisi.

Kanalnya setebal $w=8$ nm, dan dindingnya dianggap tak hingga tinggi. Tegak lurus kanal energinya $E_j=\frac{\hbar^2\pi^2j^2}{2m^*w^2}$ dengan $j=1,2,\dots$ Sejajar kanal elektron bergerak bebas. Setiap $j$ dengan demikian menjadi satu **subpita** yang dimulai di $E_j$ dan punya rapat keadaan tetap $D=\frac{m^*}{\pi\hbar^2}$ per energi dan luas, dengan kedua spin dihitung. Pitanya dianggap parabola dan suhunya nol.

Gerbang menarik elektron ke kanal lewat oksida dengan kapasitansi $C_{ox}$. Tetapi setiap elektron tambahan harus masuk ke keadaan yang lebih tinggi, dan itu juga memerlukan tegangan gerbang. Akibatnya sama seperti kapasitor lain yang seri dengan oksidanya, **kapasitansi kuantum** $C_q=q^2D$.`,
    r`Electrons in InAs are light ($m^*=0.023m_0$) and therefore fast. This problem shows the price: a material with a small mass has only few states to fill.

The channel is $w=8$ nm thick, and its walls are taken to be infinitely high. Across the channel the energy is $E_j=\frac{\hbar^2\pi^2j^2}{2m^*w^2}$ with $j=1,2,\dots$ Along the channel the electrons move freely. Every $j$ thus becomes a **subband** that starts at $E_j$ and has a constant density of states $D=\frac{m^*}{\pi\hbar^2}$ per energy and area, counting both spins. The band is taken as parabolic and the temperature as zero.

The gate attracts electrons into the channel through an oxide of capacitance $C_{ox}$. But every additional electron has to go into a higher state, and that takes gate voltage as well. The effect is the same as that of another capacitor in series with the oxide, the **quantum capacitance** $C_q=q^2D$.`], {}, WAVE,
    part([r`Berapa rapat keadaan satu subpita, dalam **per eV·nm²**?`, r`What is the density of states of one subband, in **per eV·nm²**?`], '', 0.0960778, [r`$D=\frac{m^*}{\pi\hbar^2}=\frac{0.023}{2\pi\cdot0.0381}=0.0961$ /(eV·nm²).`, r`$D=\frac{m^*}{\pi\hbar^2}=\frac{0.023}{2\pi\cdot0.0381}=0.0961$ /(eV·nm²).`]),
    part([r`Berapa **meV** energi Fermi di atas $E_1$ untuk $n=10^{12}$ elektron per cm²?`, r`How many **meV** is the Fermi energy above $E_1$ for $n=10^{12}$ electrons per cm²?`], '', 104.083, [r`$n=0.01$ per nm² mengisi subpita pertama sampai $\frac nD=\frac{0.01}{0.0961}=104$ meV. Di silikon, dengan rapat keadaan yang jauh lebih besar, cukup 6 meV.`, r`$n=0.01$ per nm² fills the first subband up to $\frac nD=\frac{0.01}{0.0961}=104$ meV. In silicon, with its far larger density of states, 6 meV is enough.`]),
    part([r`Mulai kerapatan berapa, dalam $10^{12}$ **per cm²**, subpita kedua ikut terisi?`, r`From what density, in $10^{12}$ **per cm²**, does the second subband begin to fill?`], '', 7.36311, [r`$E_1=\frac{0.0381\pi^2}{0.023\cdot64}=255$ meV dan $E_2=4E_1$. Subpita pertama harus terisi setinggi $3E_1=766$ meV: $n=3E_1D=0.0736$ per nm² $=7.36\cdot10^{12}$ per cm².`, r`$E_1=\frac{0.0381\pi^2}{0.023\cdot64}=255$ meV and $E_2=4E_1$. The first subband has to be filled to a height of $3E_1=766$ meV: $n=3E_1D=0.0736$ per nm² $=7.36\cdot10^{12}$ per cm².`]),
    part([r`Berapa **µF/cm²** kapasitansi kuantum kanal itu?`, r`How many **µF/cm²** is the quantum capacitance of the channel?`], '', 1.53934, [r`$C_q=q^2D$. Rapat $9.61\cdot10^{12}$ per cm² dan per volt, dikali $1.602\cdot10^{-19}$ C: $1.54\cdot10^{-6}$ F/cm².`, r`$C_q=q^2D$. The density $9.61\cdot10^{12}$ per cm² and per volt times $1.602\cdot10^{-19}$ C gives $1.54\cdot10^{-6}$ F/cm².`]),
    part([r`Oksidanya punya $C_{ox}=3$ µF/cm². Berapa **µF/cm²** kapasitansi gerbang yang tersisa?`, r`The oxide has $C_{ox}=3$ µF/cm². How many **µF/cm²** of gate capacitance remain?`], '', 1.01733, [r`Dua kapasitor seri: $\frac{3\cdot1.54}{3+1.54}=1.02$ µF/cm². Hanya sepertiga dari kapasitansi oksidanya yang berguna, dan oksida yang lebih tipis hampir tidak menolong lagi.`, r`Two capacitors in series: $\frac{3\cdot1.54}{3+1.54}=1.02$ µF/cm². Only a third of the oxide capacitance is of use, and a thinner oxide would hardly help any more.`]),
    part([r`Di grafena energinya sebanding dengan bilangan gelombang, $E=\hbar vk$, dengan $\hbar v=0.575$ eV·nm. Setiap keadaan ada empat kali (dua spin dan dua lembah), sehingga $n=\frac{k_F^2}\pi$. Berapa **meV** energi Ferminya untuk $n=3\cdot10^{12}$ per cm²?`, r`In graphene the energy is proportional to the wave number, $E=\hbar vk$, with $\hbar v=0.575$ eV·nm. Every state exists four times (two spins and two valleys), so $n=\frac{k_F^2}\pi$. How many **meV** is the Fermi energy for $n=3\cdot10^{12}$ per cm²?`], '', 176.524, [r`$n=0.03$ per nm², sehingga $k_F=\sqrt{0.03\pi}=0.307$ /nm dan $E_F=575\cdot0.307=177$ meV.`, r`$n=0.03$ per nm², so $k_F=\sqrt{0.03\pi}=0.307$ /nm and $E_F=575\cdot0.307=177$ meV.`])),
];

export const NANO_TRANSPORT_EXAMS = [
  exam('na-x-dua', 'na-dua', 45, ['Molekul yang tidak seimbang', 'A lopsided molecule'],
    [r`Sebuah molekul terletak di antara dua elektroda logam. Arus lewat molekul itu melalui satu tingkat energi, yang bisa diisi dua elektron dengan spin berlawanan. Tanpa tegangan tingkat itu $\varepsilon=0.15$ eV di atas potensial kimia kedua elektroda. Tolakan di antara elektron diabaikan, sehingga kedua spin bekerja sendiri-sendiri.

Molekul itu tidak tersambung sama kuat ke kedua sisi. Laju elektron berpindah dari tingkat itu ke elektroda 1 adalah $\frac{\gamma_1}\hbar$, dan ke elektroda 2 $\frac{\gamma_2}\hbar$, dengan $\gamma_1=0.3$ meV dan $\gamma_2=0.2$ meV.

Tegangan $V$ terbagi rata: potensial kimia elektroda 1 naik ke $\mu_1=+\frac{qV}2$ dan elektroda 2 turun ke $\mu_2=-\frac{qV}2$. Setiap elektroda mencoba mengisi tingkat itu sesuai fungsi Ferminya, $f_1$ dan $f_2$. Arusnya

$$I=\frac{2q}\hbar\cdot\frac{\gamma_1\gamma_2}{\gamma_1+\gamma_2}\,(f_1-f_2)$$`,
    r`A molecule lies between two metal electrodes. Current passes through it by way of one energy level, which can hold two electrons with opposite spins. Without a voltage the level is $\varepsilon=0.15$ eV above the chemical potential of both electrodes. Repulsion between the electrons is neglected, so the two spins act independently.

The molecule is not connected equally well on both sides. The rate at which an electron moves from the level to electrode 1 is $\frac{\gamma_1}\hbar$, and to electrode 2 $\frac{\gamma_2}\hbar$, with $\gamma_1=0.3$ meV and $\gamma_2=0.2$ meV.

The voltage $V$ divides evenly: the chemical potential of electrode 1 rises to $\mu_1=+\frac{qV}2$ and that of electrode 2 falls to $\mu_2=-\frac{qV}2$. Each electrode tries to fill the level according to its own Fermi function, $f_1$ and $f_2$. The current is

$$I=\frac{2q}\hbar\cdot\frac{\gamma_1\gamma_2}{\gamma_1+\gamma_2}\,(f_1-f_2)$$`], {}, CARRY,
    part([r`Berapa arus terbesarnya di tegangan yang tinggi?`, r`What is its largest current, at high voltage?`], 'A', 5.84203e-8, [r`Di tegangan tinggi $f_1=1$ dan $f_2=0$. $\frac{0.3\cdot0.2}{0.5}=0.12$ meV, sehingga $I=\frac{2q}\hbar\cdot0.12\ \text{meV}=58$ nA. Sambungan yang lebih lemah lebih menentukan.`, r`At high voltage $f_1=1$ and $f_2=0$. $\frac{0.3\cdot0.2}{0.5}=0.12$ meV, so $I=\frac{2q}\hbar\cdot0.12\ \text{meV}=58$ nA. The weaker connection matters more.`]),
    part([r`Berapa elektron rata-rata di tingkat itu saat arusnya terbesar?`, r`How many electrons are in the level on average at that largest current?`], '', 1.2, [r`Dalam keadaan tunak yang masuk sama dengan yang keluar. Untuk setiap spin $\gamma_1(1-N)=\gamma_2N$, sehingga $N=\frac{\gamma_1}{\gamma_1+\gamma_2}=0.6$. Kedua spin bersama-sama 1.2. Dengan tegangan terbalik isinya 0.8.`, r`In the steady state what comes in equals what goes out. For each spin $\gamma_1(1-N)=\gamma_2N$, so $N=\frac{\gamma_1}{\gamma_1+\gamma_2}=0.6$. Both spins together give 1.2. With the voltage reversed it would be 0.8.`]),
    part([r`Berapa arusnya di 0.2 V dan 300 K?`, r`What is the current at 0.2 V and 300 K?`], 'A', 7.37378e-9, [r`$\mu_1=+0.1$ eV dan $\mu_2=-0.1$ eV, sehingga tingkatnya 50 meV di atas yang satu dan 250 meV di atas yang lain. $f_1-f_2=\frac1{1+e^{1.934}}-\frac1{1+e^{9.67}}=0.126$. $I=0.126\cdot58.4=7.4$ nA.`, r`$\mu_1=+0.1$ eV and $\mu_2=-0.1$ eV, so the level is 50 meV above one and 250 meV above the other. $f_1-f_2=\frac1{1+e^{1.934}}-\frac1{1+e^{9.67}}=0.126$. $I=0.126\cdot58.4=7.4$ nA.`]),
    part([r`Sebuah gerbang menggeser tingkat itu tepat ke potensial kimia, dan suhunya sekarang hampir nol. Berapa peluang tembus sebuah elektron di puncaknya?`, r`A gate shifts the level exactly to the chemical potential, and the temperature is now almost zero. What is the transmission probability of an electron at the peak?`], '', 0.96, [r`Transmisinya $\mathcal T(E)=\frac{\gamma_1\gamma_2}{(E-\varepsilon)^2+\left(\frac{\gamma_1+\gamma_2}2\right)^2}$. Di $E=\varepsilon$ nilainya $\frac{4\gamma_1\gamma_2}{(\gamma_1+\gamma_2)^2}=\frac{4\cdot0.3\cdot0.2}{0.5^2}=0.96$. Hanya molekul yang seimbang yang mencapai 1.`, r`The transmission is $\mathcal T(E)=\frac{\gamma_1\gamma_2}{(E-\varepsilon)^2+\left(\frac{\gamma_1+\gamma_2}2\right)^2}$. At $E=\varepsilon$ it is $\frac{4\gamma_1\gamma_2}{(\gamma_1+\gamma_2)^2}=\frac{4\cdot0.3\cdot0.2}{0.5^2}=0.96$. Only a balanced molecule reaches 1.`]),
    part([r`Berapa **µS** konduktansinya saat itu?`, r`How many **µS** is its conductance then?`], '', 74.3817, [r`Satu jalur dengan dua spin punya konduktansi $\frac{2q^2}h=\frac1{12.906\ \text{kΩ}}=77.48$ µS kali transmisinya: $0.96\cdot77.48=74.4$ µS.`, r`One path with two spins has a conductance of $\frac{2q^2}h=\frac1{12.906\ \text{kΩ}}=77.48$ µS times its transmission: $0.96\cdot77.48=74.4$ µS.`]),
    part([r`Elektron lewat satu demi satu, sehingga arusnya berderau. Kalau setiap elektron lewat tanpa bergantung pada yang lain, rapat derau tembakannya $2qI$. Berapa bagian dari $2qI$ derau molekul ini di tegangan tinggi, dengan setiap spin bekerja sendiri?`, r`Electrons pass one at a time, so the current is noisy. If every electron passed independently of the others, the density of this shot noise would be $2qI$. What fraction of $2qI$ is the noise of this molecule at high voltage, with each spin acting on its own?`], '', 0.52, [r`Elektron berikutnya baru bisa masuk setelah yang sebelumnya pergi. Itu membuat arusnya lebih teratur. Waktu di antara dua elektron adalah jumlah dua waktu tunggu acak dengan laju $\gamma_1$ dan $\gamma_2$. Varians waktu itu dibagi kuadrat rata-ratanya $\frac{\gamma_1^2+\gamma_2^2}{(\gamma_1+\gamma_2)^2}=\frac{0.09+0.04}{0.25}=0.52$.`, r`The next electron can only enter once the previous one has left. That makes the current more regular. The time between two electrons is the sum of two random waiting times with the rates $\gamma_1$ and $\gamma_2$. The variance of that time divided by the square of its mean is $\frac{\gamma_1^2+\gamma_2^2}{(\gamma_1+\gamma_2)^2}=\frac{0.09+0.04}{0.25}=0.52$.`])),
  exam('na-x-coulomb', 'na-coulomb', 45, ['Titik emas di dalam oksida', 'A gold dot in oxide'],
    [r`Sebuah bola emas berjari-jari $r=2$ nm terkubur di dalam SiO₂, dengan permitivitas relatif $\epsilon_r=3.9$. Dua sambungan terowongan, masing-masing 1 MΩ, menghubungkannya ke dua elektroda. Sebuah gerbang mempengaruhinya lewat kapasitansi $C_g=0.4$ aF ($1\ \text{aF}=10^{-18}$ F) tanpa bisa mengalirkan arus.

Bola sekecil itu punya kapasitansi $C$ yang sangat kecil. Karena itu satu elektron saja sudah mengubah tegangannya dengan jelas, dan elektron berikutnya memerlukan energi tambahan $\frac{q^2}C$. Kalau energi itu jauh lebih besar daripada $kT$, elektron hanya bisa lewat satu demi satu. Ini disebut **blokade Coulomb**. Kita menganggap kapasitansi totalnya sama dengan kapasitansi bola itu sendiri, $C=4\pi\epsilon_r\epsilon_0r$.

Laju elektron melewati sebuah sambungan dengan hambatan $R$ yang membebaskan energi $\Delta E$ adalah

$$\Gamma=\frac{\Delta E}{q^2R}\cdot\frac1{1-e^{-\Delta E/kT}}$$`,
    r`A gold sphere of radius $r=2$ nm is buried in SiO₂, with a relative permittivity of $\epsilon_r=3.9$. Two tunnel junctions of 1 MΩ each connect it to two electrodes. A gate influences it through a capacitance of $C_g=0.4$ aF ($1\ \text{aF}=10^{-18}$ F) without being able to pass a current.

A sphere this small has a tiny capacitance $C$. A single electron therefore changes its voltage noticeably, and the next electron needs an additional energy of $\frac{q^2}C$. If that energy is much larger than $kT$, electrons can only pass one at a time. This is called the **Coulomb blockade**. We take the total capacitance to be that of the sphere itself, $C=4\pi\epsilon_r\epsilon_0r$.

The rate at which electrons cross a junction of resistance $R$ when this releases an energy $\Delta E$ is

$$\Gamma=\frac{\Delta E}{q^2R}\cdot\frac1{1-e^{-\Delta E/kT}}$$`], {}, HEAT,
    part([r`Berapa **aF** kapasitansi bola itu?`, r`How many **aF** is the capacitance of the sphere?`], '', 0.867867, [r`$C=4\pi\cdot3.9\cdot8.854\cdot10^{-12}\cdot2\cdot10^{-9}=8.7\cdot10^{-19}$ F $=0.87$ aF.`, r`$C=4\pi\cdot3.9\cdot8.854\cdot10^{-12}\cdot2\cdot10^{-9}=8.7\cdot10^{-19}$ F $=0.87$ aF.`]),
    part([r`Berapa tegangan bola itu berubah karena satu elektron?`, r`By how much does one electron change the voltage of the sphere?`], 'V', 0.184611, [r`$\frac qC=\frac{1.602\cdot10^{-19}}{8.68\cdot10^{-19}}=0.185$ V.`, r`$\frac qC=\frac{1.602\cdot10^{-19}}{8.68\cdot10^{-19}}=0.185$ V.`]),
    part([r`Untuk blokade yang jelas kita menuntut $\frac{q^2}C\ge10kT$. Sampai berapa **kelvin** syarat itu terpenuhi?`, r`For a clear blockade we demand $\frac{q^2}C\ge10kT$. Up to how many **kelvin** is this met?`], '', 214.232, [r`$kT\le\frac{184.6}{10}=18.46$ meV, sehingga $T\le\frac{18.46}{0.08617}=214$ K. Untuk suhu ruang bolanya harus lebih kecil lagi.`, r`$kT\le\frac{184.6}{10}=18.46$ meV, so $T\le\frac{18.46}{0.08617}=214$ K. For room temperature the sphere would have to be smaller still.`]),
    part([r`Kalau tegangan gerbangnya dinaikkan, konduktansinya menunjukkan puncak yang berulang, satu untuk setiap elektron yang ditambahkan. Berapa jarak dua puncak di tegangan gerbang?`, r`When the gate voltage is raised, the conductance shows repeating peaks, one for every electron added. How far apart in gate voltage are two peaks?`], 'V', 0.400544, [r`Gerbang harus menarik muatan satu elektron lewat $C_g$: $\frac q{C_g}=\frac{1.602\cdot10^{-19}}{0.4\cdot10^{-18}}=0.40$ V.`, r`The gate has to attract the charge of one electron through $C_g$: $\frac q{C_g}=\frac{1.602\cdot10^{-19}}{0.4\cdot10^{-18}}=0.40$ V.`]),
    part([r`Sebuah perpindahan membebaskan 50 meV, di 77 K. Berapa **miliar kali per detik** elektron melewati sambungannya?`, r`A crossing releases 50 meV, at 77 K. How many **billion times per second** do electrons cross the junction?`], '', 312.242, [r`$\frac{\Delta E}{q^2R}=\frac{0.05\ \text V}{1.602\cdot10^{-19}\ \text C\cdot10^6\ \text Ω}=3.12\cdot10^{11}$ per detik. $\frac{\Delta E}{kT}=7.5$, sehingga faktor keduanya hanya menambah 0.05%.`, r`$\frac{\Delta E}{q^2R}=\frac{0.05\ \text V}{1.602\cdot10^{-19}\ \text C\cdot10^6\ \text Ω}=3.12\cdot10^{11}$ per second. $\frac{\Delta E}{kT}=7.5$, so the second factor adds only 0.05%.`]),
    part([r`Dengan mengatur kedua sambungannya bergantian, titik itu menjadi pompa yang memindahkan tepat **dua** elektron per siklus. Berapa **pA** arusnya di 500 MHz?`, r`By controlling its two junctions in turn, the dot becomes a pump that moves exactly **two** electrons per cycle. How many **pA** is its current at 500 MHz?`], '', 160.218, [r`$I=2qf=2\cdot1.602\cdot10^{-19}\cdot5\cdot10^8=160$ pA. Arusnya hanya bergantung pada $q$ dan frekuensi, sehingga pompa seperti ini bisa dipakai sebagai baku arus.`, r`$I=2qf=2\cdot1.602\cdot10^{-19}\cdot5\cdot10^8=160$ pA. The current depends only on $q$ and a frequency, so such a pump can serve as a current standard.`])),
  exam('na-x-landauer', 'na-landauer', 45, ['Lima jalur', 'Five paths'],
    [r`Elektron di lapisan tipis GaAs bergerak bebas di dua dimensi. Kerapatannya $n=2.5\cdot10^{11}$ per cm² dan suhunya 1 K. Dua gerbang di atasnya menjepit lapisan itu menjadi celah selebar $W=130$ nm dengan dinding yang tegak. Celah itu jauh lebih pendek daripada lintasan bebas elektronnya.

Melintang celah, gelombang elektron harus muat di antara kedua dindingnya: setengah panjang gelombang, dua kali setengah, dan seterusnya. Setiap cara itu adalah satu **jalur**. Menurut rumus Landauer setiap jalur menyumbang konduktansi $\frac{2q^2}h$ dikali peluang tembusnya, dan $\frac h{2q^2}=12.906$ kΩ. Untuk $M$ jalur dengan peluang tembus $\mathcal T$ hambatannya

$$R=\frac h{2q^2}\cdot\frac1{M\mathcal T}$$

Bahkan tanpa hamburan ($\mathcal T=1$) masih ada hambatan. Hambatan itu terletak di kedua kontak, tempat banyak jalur menyempit menjadi $M$. Di celah ini ada sebuah pengotor yang membuat setiap jalur punya $\mathcal T=0.8$.`,
    r`Electrons in a thin layer of GaAs move freely in two dimensions. Their density is $n=2.5\cdot10^{11}$ per cm² and the temperature is 1 K. Two gates on top squeeze the layer into an opening of width $W=130$ nm with steep walls. The opening is much shorter than the mean free path of the electrons.

Across the opening the wave of an electron has to fit between the two walls: half a wavelength, two halves, and so on. Each of these ways is a **path**. By Landauer's formula every path contributes a conductance of $\frac{2q^2}h$ times its transmission probability, and $\frac h{2q^2}=12.906$ kΩ. For $M$ paths with a transmission probability $\mathcal T$ the resistance is

$$R=\frac h{2q^2}\cdot\frac1{M\mathcal T}$$

Even without scattering ($\mathcal T=1$) there is a resistance. It sits at the two contacts, where many paths narrow down to $M$. In this opening an impurity gives every path $\mathcal T=0.8$.`], {}, [r`Di dua dimensi, dengan dua spin, $k_F=\sqrt{2\pi n}$. $h=6.62607\cdot10^{-34}$ Js, $k=1.380649\cdot10^{-23}$ J/K.`, r`In two dimensions, with two spins, $k_F=\sqrt{2\pi n}$. $h=6.62607\cdot10^{-34}$ Js, $k=1.380649\cdot10^{-23}$ J/K.`],
    part([r`Berapa jalur yang terbuka?`, r`How many paths are open?`], '', 5, [r`Jalur ke-$j$ punya bilangan gelombang melintang $\frac{j\pi}W$, yang tidak boleh melebihi $k_F=\sqrt{2\pi\cdot0.0025}=0.1253$ /nm. $\frac{k_FW}\pi=5.19$, sehingga 5 jalur.`, r`Path $j$ has the transverse wave number $\frac{j\pi}W$, which may not exceed $k_F=\sqrt{2\pi\cdot0.0025}=0.1253$ /nm. $\frac{k_FW}\pi=5.19$, so 5 paths.`], 0),
    part([r`Berapa hambatan celah itu kalau pengotornya tidak ada?`, r`What would the resistance of the opening be without the impurity?`], 'Ω', RQ / 5, [r`$\frac{12\,906}5=2581$ Ω.`, r`$\frac{12\,906}5=2581$ Ω.`]),
    part([r`Berapa hambatannya dengan pengotor itu?`, r`What is its resistance with the impurity?`], 'Ω', RQ / 4, [r`$\frac{12\,906}{5\cdot0.8}=3227$ Ω.`, r`$\frac{12\,906}{5\cdot0.8}=3227$ Ω.`]),
    part([r`Pengukuran empat titik mengukur tegangan tepat sebelum dan sesudah pengotor, sehingga hambatan kontaknya tidak ikut. Berapa hambatan pengotor itu sendiri?`, r`A four-point measurement takes the voltage just before and just after the impurity, so the contact resistance is left out. What is the resistance of the impurity alone?`], 'Ω', RQ / 20, [r`$\frac h{2q^2M}\cdot\frac{1-\mathcal T}{\mathcal T}=2581\cdot\frac{0.2}{0.8}=645$ Ω. Itu memang selisih kedua jawaban sebelumnya.`, r`$\frac h{2q^2M}\cdot\frac{1-\mathcal T}{\mathcal T}=2581\cdot\frac{0.2}{0.8}=645$ Ω. That is indeed the difference of the two previous answers.`]),
    part([r`Di antara kedua elektroda dipasang 1 mV. Berapa **mV** jatuh di **satu** kontak?`, r`A voltage of 1 mV is applied between the two electrodes. How many **mV** drop at **one** contact?`], '', 0.4, [r`Kedua kontak bersama-sama punya $\frac{2581}{3227}=\mathcal T=0.8$ dari hambatannya, sehingga satu kontak $\frac{\mathcal T}2=0.4$ mV. Pengotornya hanya mendapat 0.2 mV.`, r`The two contacts together have $\frac{2581}{3227}=\mathcal T=0.8$ of the resistance, so one contact takes $\frac{\mathcal T}2=0.4$ mV. The impurity gets only 0.2 mV.`]),
    part([r`Elektron juga membawa panas. Setiap jalur yang terbuka penuh punya konduktansi panas $\frac{2\pi^2k^2T}{3h}$, dengan kedua spin dihitung. Berapa **pW/K** konduktansi panas elektron di celah itu di 1 K?`, r`Electrons also carry heat. Every fully open path has a thermal conductance of $\frac{2\pi^2k^2T}{3h}$, counting both spins. How many **pW/K** is the thermal conductance of the electrons in this opening at 1 K?`], '', 7.57145, [r`Satu jalur memberi $\frac{2\pi^2\cdot(1.381\cdot10^{-23})^2}{3\cdot6.626\cdot10^{-34}}=1.89$ pW/K. Dengan $M\mathcal T=4$: 7.6 pW/K.`, r`One path gives $\frac{2\pi^2\cdot(1.381\cdot10^{-23})^2}{3\cdot6.626\cdot10^{-34}}=1.89$ pW/K. With $M\mathcal T=4$: 7.6 pW/K.`])),
  exam('na-x-ohm', 'na-ohm', 45, ['Dari satu pengukuran', 'From one measurement'],
    [r`Hukum Ohm mengatakan bahwa hambatan sebanding dengan panjang. Di benda yang sangat pendek itu tidak benar lagi, karena hambatan kontaknya tetap ada. Untuk kanal sepanjang $L$ dengan $M$ jalur dan lintasan bebas $\lambda$ berlaku

$$R=\frac h{2q^2M}\left(1+\frac L\lambda\right)$$

$\lambda$ adalah jarak rata-rata sebelum sebuah elektron dihamburkan balik.

Bagian a dan b membahas **tabung nano karbon** dengan $M=2$ jalur dan kontak yang sempurna. Dengan panjang 200 nm hambatannya terukur 10.1 kΩ. Bagian c sampai e membahas **InAs** dengan mobilitas $\mu=10\,000$ cm²/Vs dan $m^*=0.023m_0$ di 300 K. Elektronnya jarang (nondegenerate), sehingga kecepatan rata-rata ke satu arah adalah $v_T=\sqrt{\frac{2kT}{\pi m^*}}$, dan $\lambda=\frac{2V_t\mu}{v_T}$ dengan $V_t=\frac{kT}q$. Bagian f membahas deretan penghalang di suhu yang sangat rendah.`,
    r`Ohm's law says that resistance is proportional to length. In very short objects this is no longer true, because the contact resistance remains. For a channel of length $L$ with $M$ paths and a mean free path $\lambda$,

$$R=\frac h{2q^2M}\left(1+\frac L\lambda\right)$$

$\lambda$ is the average distance before an electron is scattered back.

Parts a and b deal with a **carbon nanotube** that has $M=2$ paths and perfect contacts. At a length of 200 nm its resistance is measured as 10.1 kΩ. Parts c to e deal with **InAs** of mobility $\mu=10\,000$ cm²/Vs and $m^*=0.023m_0$ at 300 K. Its electrons are sparse (nondegenerate), so the average velocity in one direction is $v_T=\sqrt{\frac{2kT}{\pi m^*}}$, and $\lambda=\frac{2V_t\mu}{v_T}$ with $V_t=\frac{kT}q$. Part f deals with a row of barriers at a very low temperature.`], {}, CARRY,
    part([r`Berapa **nm** lintasan bebas elektron di tabung itu?`, r`How many **nm** is the mean free path of the electrons in the tube?`], '', 353.91, [r`$\frac{12.906}2=6.453$ kΩ. $\frac{10.1}{6.453}=1.565=1+\frac{200}\lambda$, sehingga $\lambda=\frac{200}{0.565}=354$ nm.`, r`$\frac{12.906}2=6.453$ kΩ. $\frac{10.1}{6.453}=1.565=1+\frac{200}\lambda$, so $\lambda=\frac{200}{0.565}=354$ nm.`]),
    part([r`Berapa hambatan tabung yang sama kalau panjangnya 1 µm?`, r`What is the resistance of the same kind of tube at a length of 1 µm?`], 'Ω', 24687.2, [r`$6.453\left(1+\frac{1000}{354}\right)=24.7$ kΩ. Lima kali lebih panjang, tetapi hanya 2.4 kali lebih besar hambatannya.`, r`$6.453\left(1+\frac{1000}{354}\right)=24.7$ kΩ. Five times as long, but only 2.4 times the resistance.`]),
    part([r`Berapa $v_T$ di InAs?`, r`What is $v_T$ in InAs?`], 'm/s', 354746, [r`$\sqrt{\frac{2\cdot4.14\cdot10^{-21}}{\pi\cdot0.023\cdot9.109\cdot10^{-31}}}=3.55\cdot10^5$ m/s, hampir tiga kali silikon.`, r`$\sqrt{\frac{2\cdot4.14\cdot10^{-21}}{\pi\cdot0.023\cdot9.109\cdot10^{-31}}}=3.55\cdot10^5$ m/s, almost three times that of silicon.`]),
    part([r`Berapa **nm** lintasan bebasnya di InAs?`, r`How many **nm** is the mean free path in InAs?`], '', 145.738, [r`$\lambda=\frac{2\cdot0.02585\cdot1}{3.55\cdot10^5}=1.46\cdot10^{-7}$ m $=146$ nm, dengan $\mu=1$ m²/Vs.`, r`$\lambda=\frac{2\cdot0.02585\cdot1}{3.55\cdot10^5}=1.46\cdot10^{-7}$ m $=146$ nm, with $\mu=1$ m²/Vs.`]),
    part([r`Seorang peneliti mengukur kanal InAs sepanjang 30 nm dan menghitung mobilitasnya dengan hukum Ohm biasa, tanpa memperhitungkan kontak. Berapa **cm²/Vs** yang didapatnya?`, r`A researcher measures an InAs channel of 30 nm and works out its mobility with the ordinary Ohm's law, without allowing for the contacts. How many **cm²/Vs** do they find?`], '', 1707.09, [r`Hambatannya $1+\frac\lambda L$ kali lebih besar daripada yang dari hamburan saja, sehingga mobilitasnya tampak $\frac{10\,000}{1+145.7/30}=1707$ cm²/Vs. Di kanal yang pendek mobilitas yang tinggi tidak lagi berguna.`, r`The resistance is $1+\frac\lambda L$ times larger than that from scattering alone, so the mobility appears to be $\frac{10\,000}{1+145.7/30}=1707$ cm²/Vs. In a short channel a high mobility is no longer of use.`]),
    part([r`30 penghalang dengan peluang tembus $\mathcal T_1=0.9$ berdiri di jarak yang acak. Kalau **peluangnya** dijumlahkan, peluang tembus semuanya $\frac1{1+N\frac{1-\mathcal T_1}{\mathcal T_1}}$. Di suhu yang sangat rendah **gelombangnya** yang dijumlahkan, dan nilai khasnya $e^{\langle\ln\mathcal T\rangle}=\mathcal T_1^N$ (lokalisasi). Berapa kali lebih kecil nilai kedua daripada yang pertama?`, r`30 barriers with a transmission probability of $\mathcal T_1=0.9$ stand at random distances. If **probabilities** are added, the transmission of them all is $\frac1{1+N\frac{1-\mathcal T_1}{\mathcal T_1}}$. At a very low temperature it is the **waves** that add, and the typical value is $e^{\langle\ln\mathcal T\rangle}=\mathcal T_1^N$ (localisation). How many times smaller is the second value than the first?`], '', 1 / (1 + 30 / 9) / 0.9 ** 30, [r`Dengan peluang: $\frac1{1+30/9}=0.2308$. Dengan gelombang: $0.9^{30}=0.0424$. Perbandingannya 5.4, dan itu tumbuh secara eksponensial dengan panjangnya: hukum Ohm tidak berlaku lagi.`, r`With probabilities: $\frac1{1+30/9}=0.2308$. With waves: $0.9^{30}=0.0424$. The ratio is 5.4, and it grows exponentially with the length: Ohm's law no longer holds.`])),
  exam('na-x-fet', 'na-fet', 50, ['Batas sebuah FET InGaAs', 'The limit of an InGaAs FET'],
    [r`Di transistor yang sangat pendek elektron menyeberangi kanalnya hampir tanpa hamburan. Arusnya lalu ditentukan di puncak penghalang di dekat source. Di sana elektron hanya bisa datang dari source dengan kecepatan termal satu arah, $v_T=\sqrt{\frac{2kT}{\pi m^*}}$. Muatan di tempat itu $C_{ox}(V_{GS}-V_T)$ per luas. Batas **balistik** arusnya per lebar kanal

$$\frac IW=C_{ox}(V_{GS}-V_T)\,v_T\tanh\frac{V_{DS}}{2V_t}$$

Kalau ada hamburan, sebagian elektron kembali ke source. Peluang tembusnya $\mathcal T=\frac\lambda{\lambda+\ell}$, dengan lintasan bebas $\lambda=\frac{2V_t\mu}{v_T}$ dan $\ell$ panjang daerah kritis di dekat puncak itu. Arus jenuhnya dikali $\frac{\mathcal T}{2-\mathcal T}$.

Transistornya dari InGaAs: $m^*=0.045m_0$, $\mu=4000$ cm²/Vs, $C_{ox}=2.2$ µF/cm² (kapasitansi kuantumnya sudah dihitung), $V_{GS}-V_T=0.4$ V, di 300 K. Elektronnya dianggap nondegenerate.`,
    r`In a very short transistor the electrons cross the channel almost without scattering. The current is then decided at the top of the barrier near the source. Electrons can only arrive there from the source, with the thermal velocity in one direction, $v_T=\sqrt{\frac{2kT}{\pi m^*}}$. The charge at that place is $C_{ox}(V_{GS}-V_T)$ per area. The **ballistic** limit of the current per channel width is

$$\frac IW=C_{ox}(V_{GS}-V_T)\,v_T\tanh\frac{V_{DS}}{2V_t}$$

If there is scattering, some electrons return to the source. The transmission probability is $\mathcal T=\frac\lambda{\lambda+\ell}$, with the mean free path $\lambda=\frac{2V_t\mu}{v_T}$ and $\ell$ the length of the critical region near the top. The saturation current is multiplied by $\frac{\mathcal T}{2-\mathcal T}$.

The transistor is made of InGaAs: $m^*=0.045m_0$, $\mu=4000$ cm²/Vs, $C_{ox}=2.2$ µF/cm² (with its quantum capacitance included), $V_{GS}-V_T=0.4$ V, at 300 K. Its electrons are taken to be nondegenerate.`], {}, CARRY,
    part([r`Berapa kecepatan suntik $v_T$?`, r`What is the injection velocity $v_T$?`], 'm/s', 253615, [r`$\sqrt{\frac{2\cdot4.14\cdot10^{-21}}{\pi\cdot0.045\cdot9.109\cdot10^{-31}}}=2.54\cdot10^5$ m/s.`, r`$\sqrt{\frac{2\cdot4.14\cdot10^{-21}}{\pi\cdot0.045\cdot9.109\cdot10^{-31}}}=2.54\cdot10^5$ m/s.`]),
    part([r`Berapa **mA/µm** arus jenuh balistiknya?`, r`How many **mA/µm** is its ballistic saturation current?`], '', 2.23181, [r`Untuk $V_{DS}\gg2V_t$ tanh-nya 1. $C_{ox}=0.022$ F/m², sehingga $0.022\cdot0.4\cdot2.54\cdot10^5=2230$ A/m $=2.23$ mA/µm. Panjang kanalnya tidak muncul.`, r`For $V_{DS}\gg2V_t$ the tanh is 1. $C_{ox}=0.022$ F/m², so $0.022\cdot0.4\cdot2.54\cdot10^5=2230$ A/m $=2.23$ mA/µm. The channel length does not appear.`]),
    part([r`Berapa **mA/µm** arus balistiknya di $V_{DS}=50$ mV?`, r`How many **mA/µm** is its ballistic current at $V_{DS}=50$ mV?`], '', 1.66813, [r`$\tanh\frac{50}{51.7}=0.747$, sehingga $0.747\cdot2.23=1.67$ mA/µm. Transistor balistik sudah hampir jenuh di beberapa $V_t$.`, r`$\tanh\frac{50}{51.7}=0.747$, so $0.747\cdot2.23=1.67$ mA/µm. A ballistic transistor nearly saturates within a few $V_t$.`]),
    part([r`Berapa **Ω·µm** hambatan nyala terkecilnya, yaitu di $V_{DS}\to0$?`, r`How many **Ω·µm** is its smallest on-resistance, that is, at $V_{DS}\to0$?`], '', 23.165, [r`Untuk $V_{DS}$ kecil $\tanh x\approx x$, sehingga $\frac{V_{DS}}{I/W}=\frac{2V_t}{2.232\ \text{mA/µm}}=23.2$ Ω·µm.`, r`For small $V_{DS}$ we have $\tanh x\approx x$, so $\frac{V_{DS}}{I/W}=\frac{2V_t}{2.232\ \text{mA/µm}}=23.2$ Ω·µm.`]),
    part([r`Daerah kritisnya $\ell=15$ nm. Berapa **mA/µm** arus jenuhnya dengan hamburan?`, r`The critical region is $\ell=15$ nm long. How many **mA/µm** is the saturation current with scattering?`], '', 1.63154, [r`$\lambda=\frac{2\cdot0.02585\cdot0.4}{2.54\cdot10^5}=81.5$ nm, $\mathcal T=\frac{81.5}{96.5}=0.845$, dan $\frac{\mathcal T}{2-\mathcal T}=0.731$. Jadi $0.731\cdot2.23=1.63$ mA/µm.`, r`$\lambda=\frac{2\cdot0.02585\cdot0.4}{2.54\cdot10^5}=81.5$ nm, $\mathcal T=\frac{81.5}{96.5}=0.845$, and $\frac{\mathcal T}{2-\mathcal T}=0.731$. So $0.731\cdot2.23=1.63$ mA/µm.`]),
    part([r`Saat transistornya mati penghalangnya 0.35 eV. Elektron bisa melompatinya karena panas, dengan peluang $e^{-0.35/V_t}$, atau menerobosnya, dengan peluang $e^{-2\kappa L}$. Pada panjang kanal berapa **nm** keduanya sama besar?`, r`When the transistor is off the barrier is 0.35 eV. Electrons can jump over it thermally, with a probability of $e^{-0.35/V_t}$, or tunnel through it, with a probability of $e^{-2\kappa L}$. At what channel length in **nm** are the two equal?`], '', 10.5293, [r`$\kappa=\sqrt{\frac{0.045\cdot0.35}{0.0381}}=0.643$ /nm, dengan $\frac{\hbar^2}{2m_0}=0.0381$ eV·nm². $2\kappa L=\frac{0.35}{0.02585}=13.54$ memberi $L=\frac{13.54}{1.286}=10.5$ nm. Massa yang kecil membuat transistornya cepat, tetapi juga mudah ditembus.`, r`$\kappa=\sqrt{\frac{0.045\cdot0.35}{0.0381}}=0.643$ /nm, with $\frac{\hbar^2}{2m_0}=0.0381$ eV·nm². $2\kappa L=\frac{0.35}{0.02585}=13.54$ gives $L=\frac{13.54}{1.286}=10.5$ nm. A small mass makes the transistor fast, but also easy to tunnel through.`])),
];

export const NANO_LIMIT_EXAMS = [
  exam('na-x-skala', 'na-skala', 45, ['Empat generasi', 'Four generations'],
    [r`Sebuah pabrik mengecilkan semua ukuran transistornya $S=1.3$ kali di setiap generasi. Menurut aturan **Dennard** tegangannya ikut turun $S$ kali, sehingga medan listrik di dalam transistor tetap sama. Kapasitansi satu transistor turun $S$ kali, frekuensinya bisa naik $S$ kali, dan di luas yang sama muat $S^2$ kali lebih banyak transistor.

Transistor terbarunya punya gerbang di kedua sisi badan silikon. Badannya $t_s=6$ nm tebal, oksidanya $t_{ox}=1.2$ nm, dan gerbangnya $L=14$ nm panjang. Gangguan dari drain mengecil di sepanjang kanal seperti $e^{-x/\Lambda}$. Untuk dua gerbang **panjang alaminya**

$$\Lambda=\sqrt{\frac{\epsilon_s}{2\epsilon_{ox}}\,t_s\,t_{ox}}$$

Transistor yang lama di chip yang sama tersebar karena hal lain: $V_T$-nya bergantung pada atom dopan yang jumlahnya sedikit dan acak. Kalau rata-ratanya $N$ atom, jumlahnya menyimpang $\sqrt N$ (sebaran Poisson).`,
    r`A fab shrinks all dimensions of its transistors by $S=1.3$ in every generation. By **Dennard's** rule the voltage falls by $S$ as well, so the electric field inside the transistor stays the same. The capacitance of one transistor falls by $S$, its frequency can rise by $S$, and $S^2$ times as many transistors fit in the same area.

Its latest transistor has gates on both sides of a silicon body. The body is $t_s=6$ nm thick, the oxide $t_{ox}=1.2$ nm, and the gate $L=14$ nm long. The disturbance from the drain decays along the channel as $e^{-x/\Lambda}$. With two gates the **natural length** is

$$\Lambda=\sqrt{\frac{\epsilon_s}{2\epsilon_{ox}}\,t_s\,t_{ox}}$$

The older transistors on the same chip vary for another reason: their $V_T$ depends on dopant atoms, which are few and random in number. If their average number is $N$, the number deviates by $\sqrt N$ (the Poisson distribution).`], {}, [r`$\epsilon_r$: silikon 11.7, oksida 3.9. $V_t=25.85$ mV.`, r`$\epsilon_r$: silicon 11.7, oxide 3.9. $V_t=25.85$ mV.`],
    part([r`Dengan aturan Dennard, berapa kali energi per operasi **turun** setelah empat generasi?`, r`With Dennard's rule, by what factor does the energy per operation **fall** after four generations?`], '', 1.3 ** 12, [r`Energinya $CV^2$, yang turun $S\cdot S^2=S^3$ kali per generasi. $1.3^{12}=23.3$.`, r`The energy is $CV^2$, which falls by $S\cdot S^2=S^3$ per generation. $1.3^{12}=23.3$.`]),
    part([r`Sejak sekitar 2005 tegangannya hampir tidak turun lagi. Kalau tegangannya tetap dan frekuensinya tetap naik 1.3 kali per generasi, berapa kali daya per luas naik setelah empat generasi?`, r`Since about 2005 the voltage has hardly fallen any more. If the voltage stays the same and the frequency still rises by 1.3 per generation, by what factor does the power per area rise after four generations?`], '', 1.3 ** 8, [r`Per luas ada $S^2$ kali lebih banyak transistor dengan $\frac CS$, dan frekuensinya $S$ kali: $CV^2f$ naik $S^2$ kali. $1.3^8=8.2$. Karena itu frekuensi prosesor berhenti naik.`, r`Per area there are $S^2$ times as many transistors with $\frac CS$, and the frequency is $S$ times higher: $CV^2f$ rises by $S^2$. $1.3^8=8.2$. That is why the frequency of processors stopped rising.`]),
    part([r`Berapa **nm** panjang alami transistor itu?`, r`How many **nm** is the natural length of the transistor?`], '', 3.28634, [r`$\Lambda=\sqrt{\frac{11.7}{2\cdot3.9}\cdot6\cdot1.2}=\sqrt{10.8}=3.29$ nm.`, r`$\Lambda=\sqrt{\frac{11.7}{2\cdot3.9}\cdot6\cdot1.2}=\sqrt{10.8}=3.29$ nm.`]),
    part([r`Berapa persen gangguan dari drain yang tersisa di tengah kanalnya, di $x=\frac L2$?`, r`What percentage of the disturbance from the drain is left in the middle of the channel, at $x=\frac L2$?`], '%', 11.8833, [r`$e^{-L/2\Lambda}=e^{-14/6.57}=11.9\%$. Itu terlalu banyak: drain ikut mengatur penghalangnya.`, r`$e^{-L/2\Lambda}=e^{-14/6.57}=11.9\%$. That is too much: the drain has a say in the height of the barrier.`]),
    part([r`Berapa **nm** badannya boleh tebal supaya yang tersisa 5%?`, r`How many **nm** thick may the body be for 5% to be left?`], '', (14 / (2 * log(20))) ** 2 / 1.8, [r`$e^{-14/2\Lambda}=0.05$ memberi $\Lambda=\frac{14}{2\ln20}=2.34$ nm. $t_s=\frac{\Lambda^2}{1.5\cdot1.2}=3.03$ nm, hanya sekitar 22 lapis atom silikon.`, r`$e^{-14/2\Lambda}=0.05$ gives $\Lambda=\frac{14}{2\ln20}=2.34$ nm. $t_s=\frac{\Lambda^2}{1.5\cdot1.2}=3.03$ nm, only about 22 layers of silicon atoms.`]),
    part([r`Transistor lama itu punya kanal $18\times18\times8$ nm³ dengan $2.5\cdot10^{18}$ atom dopan per cm³. Dopan itu menyumbang 0.35 V ke $V_T$, sebanding dengan jumlahnya. Berapa simpangan baku $V_T$-nya?`, r`The old transistor has a channel of $18\times18\times8$ nm³ with $2.5\cdot10^{18}$ dopant atoms per cm³. The dopants contribute 0.35 V to $V_T$, in proportion to their number. What is the standard deviation of its $V_T$?`], 'V', 0.137493, [r`Rata-ratanya hanya $2592\ \text{nm}^3\cdot0.0025=6.48$ atom. Simpangan relatifnya $\frac1{\sqrt{6.48}}=39\%$, sehingga $0.39\cdot0.35=0.137$ V. Karena itu kanal modern tidak didoping.`, r`On average there are only $2592\ \text{nm}^3\cdot0.0025=6.48$ atoms. The relative deviation is $\frac1{\sqrt{6.48}}=39\%$, so $0.39\cdot0.35=0.137$ V. That is why modern channels are not doped.`]),
    part([r`Energi per operasi chip itu sebanding dengan $V^2\left(1+1000e^{-V/1.2V_t}\right)$: pengalihan ditambah kebocoran selama operasinya. Pada catu berapa energi itu paling kecil?`, r`The energy per operation of the chip is proportional to $V^2\left(1+1000e^{-V/1.2V_t}\right)$: switching plus the leakage during the operation. At what supply is it smallest?`], 'V', 0.248397, [r`Tulis $x=\frac V{1.2V_t}$. Turunannya nol kalau $2e^x=1000(x-2)$, dengan akar $x=8.01$ di atas 3. $V=8.01\cdot1.2\cdot25.85=248$ mV. Di bawah itu operasinya begitu lambat sehingga kebocorannya menang.`, r`Write $x=\frac V{1.2V_t}$. The derivative vanishes when $2e^x=1000(x-2)$, with the root $x=8.01$ above 3. $V=8.01\cdot1.2\cdot25.85=248$ mV. Below that the operation is so slow that the leakage wins.`])),
  exam('na-x-termo', 'na-termo', 45, ['Mendekati batas', 'Approaching the limit'],
    [r`Menghapus satu bit yang tidak diketahui selalu menghasilkan panas sekurang-kurangnya $kT\ln2$. Ini batas **Landauer**, dan berlaku untuk mesin apa pun. Soal ini membandingkannya dengan sebuah chip yang bekerja di 350 K.

Gerbang chip itu punya beban 0.05 fF di catu $V=0.6$ V. Satu siklus pengisian dan pengosongan memakan $CV^2$ dari catu.

Jalur clocknya berbeda. Kapasitansinya $C=2$ fF, diisi lewat hambatan $R=20$ kΩ. Kalau catunya disambungkan tiba-tiba, separuh energi yang diambil, $\frac12CV^2$, menjadi panas di $R$, berapa pun $R$. Tetapi kalau tegangannya dinaikkan perlahan dalam waktu $T$ yang jauh lebih lama daripada $RC$, arusnya kecil dan panasnya kira-kira hanya $\frac{RC}T\,CV^2$. Ini disebut pengisian **adiabatik**. Terlalu perlahan juga tidak baik, karena jalur itu bocor lewat $R_b=200$ MΩ.`,
    r`Erasing one bit of unknown value always produces a heat of at least $kT\ln2$. This is **Landauer's** limit, and it holds for any machine. This problem compares it with a chip running at 350 K.

The gates of the chip have a load of 0.05 fF at a supply of $V=0.6$ V. One cycle of charging and discharging takes $CV^2$ from the supply.

The clock line is different. Its capacitance is $C=2$ fF, charged through a resistance of $R=20$ kΩ. If the supply is connected suddenly, half of the energy drawn, $\frac12CV^2$, becomes heat in $R$, whatever $R$ is. But if the voltage is raised slowly over a time $T$ much longer than $RC$, the current is small and the heat is only about $\frac{RC}T\,CV^2$. This is called **adiabatic** charging. Too slow is not good either, because the line leaks through $R_b=200$ MΩ.`], {}, HEAT,
    part([r`Berapa **meV** batas Landauer di chip itu?`, r`How many **meV** is Landauer's limit on that chip?`], '', 20.9058, [r`$kT=0.08617\cdot350=30.16$ meV, dan $30.16\ln2=20.9$ meV.`, r`$kT=0.08617\cdot350=30.16$ meV, and $30.16\ln2=20.9$ meV.`]),
    part([r`Berapa kali lebih besar $CV^2$ gerbangnya daripada batas itu?`, r`How many times larger is $CV^2$ of its gates than that limit?`], '', 5373.98, [r`$0.05\ \text{fF}\cdot0.36=1.8\cdot10^{-17}$ J $=112$ eV. Dibagi 20.9 meV: 5374 kali.`, r`$0.05\ \text{fF}\cdot0.36=1.8\cdot10^{-17}$ J $=112$ eV. Divided by 20.9 meV: 5374 times.`]),
    part([r`Sebuah bit yang bernilai 0 dengan peluang 90% dihapus. Berapa **meV** panas terkecilnya?`, r`A bit that is 0 with a probability of 90% is erased. How many **meV** is the least heat?`], '', 9.80472, [r`Yang dihapus adalah ketidaktahuannya, $h(0.1)=-0.1\log_20.1-0.9\log_20.9=0.469$ bit. Jadi $0.469\cdot20.9=9.8$ meV. Bit yang sudah diketahui bisa dihapus tanpa panas.`, r`What is erased is the uncertainty, $h(0.1)=-0.1\log_20.1-0.9\log_20.9=0.469$ bit. So $0.469\cdot20.9=9.8$ meV. A bit that is known can be erased without heat.`]),
    part([r`Jalur clock diisi dengan tanjakan lurus selama $T=5$ ns. Berapa kali lebih sedikit panas di $R$ daripada dengan sakelar yang tiba-tiba?`, r`The clock line is charged by a straight ramp of $T=5$ ns. How many times less heat goes into $R$ than with a sudden switch?`], '', 63.004, [r`$RC=40$ ps, sehingga $\frac{\frac12CV^2}{\frac{RC}TCV^2}=\frac T{2RC}=62.5$. Di awal tanjakan arusnya belum mencapai nilai tetapnya, dan itu mengurangi panasnya dengan faktor $1-\frac{RC}T$: $\frac{62.5}{0.992}=63.0$.`, r`$RC=40$ ps, so $\frac{\frac12CV^2}{\frac{RC}TCV^2}=\frac T{2RC}=62.5$. At the start of the ramp the current has not yet reached its steady value, which reduces the heat by a factor of $1-\frac{RC}T$: $\frac{62.5}{0.992}=63.0$.`]),
    part([r`Selama tanjakan itu $R_b$ juga membuang energi, $\frac{T}{3R_bC}\,CV^2$. Berapa **ns** tanjakan yang membuat jumlah kedua kerugiannya paling kecil?`, r`During the ramp $R_b$ wastes energy too, $\frac{T}{3R_bC}\,CV^2$. How many **ns** is the ramp that makes the sum of the two losses smallest?`], '', 6.9282, [r`Turunan $\frac{RC}T+\frac T{3R_bC}$ nol di $T=C\sqrt{3RR_b}=2\ \text{fF}\cdot3.46\ \text{MΩ}=6.9$ ns.`, r`The derivative of $\frac{RC}T+\frac T{3R_bC}$ vanishes at $T=C\sqrt{3RR_b}=2\ \text{fF}\cdot3.46\ \text{MΩ}=6.9$ ns.`]),
    part([r`Sebuah bit disimpan selama setahun ($3.156\cdot10^7$ s) di belakang penghalang energi $E_b$. Bit itu mencoba lolos $10^{12}$ kali per detik, setiap kali dengan peluang $e^{-E_b/kT}$. Berapa **eV** $E_b$ yang memberi rata-rata satu kegagalan?`, r`A bit is stored for a year ($3.156\cdot10^7$ s) behind an energy barrier $E_b$. It tries to escape $10^{12}$ times per second, each time with a probability of $e^{-E_b/kT}$. How many **eV** must $E_b$ be for one failure on average?`], '', 1.35417, [r`Ada $3.156\cdot10^{19}$ percobaan, sehingga $E_b=kT\ln(3.156\cdot10^{19})=44.9kT=1.35$ eV. Menyimpan untuk waktu lama jauh lebih mahal daripada menghapus.`, r`There are $3.156\cdot10^{19}$ attempts, so $E_b=kT\ln(3.156\cdot10^{19})=44.9kT=1.35$ eV. Storing for a long time is far more expensive than erasing.`])),
  exam('na-x-pita', 'na-pita', 45, ['Dari rantai ke tabung', 'From chain to tube'],
    [r`Model ikatan kuat menggambarkan kristal sebagai deretan atom. Elektron berada di salah satu atom dan bisa melompat ke tetangganya. Besarnya lompatan itu dinyatakan dengan energi $t$. Untuk rantai atom yang sama dengan jarak $a$ energinya

$$E(k)=\varepsilon-2t\cos ka$$

Bagian a dan b membahas rantai dengan $a=0.4$ nm dan $t=0.8$ eV. Di bagian c lompatannya bergantian kuat dan lemah, sehingga satu sel berisi dua atom dan pitanya terbelah menjadi dua.

**Tabung nano karbon** $(n,m)$ adalah lembar grafena yang digulung. Diameternya $d=\frac{a_g}\pi\sqrt{n^2+nm+m^2}$ dengan $a_g=0.246$ nm. Kalau $n-m$ kelipatan 3, tabung itu logam. Kalau tidak, tabung itu semikonduktor dengan celah $\frac{4\hbar v}{3d}$, dengan $\hbar v=0.575$ eV·nm.

**Kisi super** di bagian f adalah lapisan-lapisan tipis yang berulang. Di medan listrik $F$ momentum kristal elektron tumbuh dengan laju tetap, dan setelah berubah sebesar $\frac ha$ elektronnya kembali ke keadaan semula (osilasi Bloch).`,
    r`The tight-binding model describes a crystal as a row of atoms. An electron sits on one of the atoms and can hop to a neighbour. The strength of the hopping is given by an energy $t$. For a chain of equal atoms at a distance $a$ the energy is

$$E(k)=\varepsilon-2t\cos ka$$

Parts a and b deal with a chain of $a=0.4$ nm and $t=0.8$ eV. In part c the hoppings alternate between strong and weak, so a cell contains two atoms and the band splits in two.

A **carbon nanotube** $(n,m)$ is a rolled-up sheet of graphene. Its diameter is $d=\frac{a_g}\pi\sqrt{n^2+nm+m^2}$ with $a_g=0.246$ nm. If $n-m$ is a multiple of 3, the tube is a metal. Otherwise it is a semiconductor with a gap of $\frac{4\hbar v}{3d}$, with $\hbar v=0.575$ eV·nm.

The **superlattice** in part f consists of thin layers that repeat. In an electric field $F$ the crystal momentum of an electron grows at a constant rate, and once it has changed by $\frac ha$ the electron is back in its original state (Bloch oscillation).`], {}, [r`Massa efektif $\frac1{m^*}=\frac1{\hbar^2}\frac{d^2E}{dk^2}$ dan kecepatan $v=\frac1\hbar\frac{dE}{dk}$. $\frac{\hbar^2}{2m_0}=0.0381$ eV·nm², $h=4.1357$ eV·fs, $\hbar=0.6582$ eV·fs.`, r`The effective mass is $\frac1{m^*}=\frac1{\hbar^2}\frac{d^2E}{dk^2}$ and the velocity $v=\frac1\hbar\frac{dE}{dk}$. $\frac{\hbar^2}{2m_0}=0.0381$ eV·nm², $h=4.1357$ eV·fs, $\hbar=0.6582$ eV·fs.`],
    part([r`Berapa kali $m_0$ massa efektif di dasar pita rantai pertama?`, r`How many times $m_0$ is the effective mass at the bottom of the band of the first chain?`], '', A / (0.8 * 0.16), [r`Di $k=0$ turunan keduanya $2ta^2$, sehingga $m^*=\frac{\hbar^2}{2ta^2}$. Dibagi $m_0$: $\frac{0.0381}{0.8\cdot0.16}=0.298$. Lompatan yang mudah berarti massa yang kecil.`, r`At $k=0$ the second derivative is $2ta^2$, so $m^*=\frac{\hbar^2}{2ta^2}$. Divided by $m_0$: $\frac{0.0381}{0.8\cdot0.16}=0.298$. Easy hopping means a small mass.`]),
    part([r`Berapa kecepatan tertinggi di pita itu?`, r`What is the highest velocity in that band?`], 'm/s', ((2 * 0.8 * 0.4) / HBAR) * 1e6, [r`$v=\frac{2ta}\hbar\sin ka$, paling besar di $ka=\frac\pi2$: $\frac{2\cdot0.8\cdot0.4}{0.6582}=0.972$ nm/fs $=9.7\cdot10^5$ m/s.`, r`$v=\frac{2ta}\hbar\sin ka$, largest at $ka=\frac\pi2$: $\frac{2\cdot0.8\cdot0.4}{0.6582}=0.972$ nm/fs $=9.7\cdot10^5$ m/s.`]),
    part([r`Lompatannya sekarang bergantian 1 eV dan 0.7 eV. Berapa **eV** celah di antara kedua pitanya?`, r`The hoppings now alternate between 1 eV and 0.7 eV. How many **eV** is the gap between the two bands?`], '', 0.6, [r`Energinya $\pm\lvert t_1+t_2e^{ika}\rvert$ dengan $a$ sekarang panjang satu sel. Yang terkecil $\lvert t_1-t_2\rvert=0.3$ eV, sehingga celahnya $2\cdot0.3=0.6$ eV.`, r`The energies are $\pm\lvert t_1+t_2e^{ika}\rvert$ with $a$ now the length of a cell. The smallest size is $\lvert t_1-t_2\rvert=0.3$ eV, so the gap is $2\cdot0.3=0.6$ eV.`]),
    part([r`Berapa **eV** celah tabung nano $(10,5)$?`, r`How many **eV** is the gap of the $(10,5)$ nanotube?`], '', 0.74012, [r`$10-5=5$ bukan kelipatan 3, sehingga tabung itu semikonduktor. $d=\frac{0.246}\pi\sqrt{175}=1.036$ nm, dan celahnya $\frac{4\cdot0.575}{3\cdot1.036}=0.74$ eV.`, r`$10-5=5$ is not a multiple of 3, so the tube is a semiconductor. $d=\frac{0.246}\pi\sqrt{175}=1.036$ nm, and the gap is $\frac{4\cdot0.575}{3\cdot1.036}=0.74$ eV.`]),
    part([r`Dari semua tabung $(n,0)$ dengan $8\le n\le25$, berapa yang logam?`, r`Of all $(n,0)$ tubes with $8\le n\le25$, how many are metals?`], '', 6, [r`$n$ harus kelipatan 3: 9, 12, 15, 18, 21, dan 24. Itu sepertiga dari 18 tabung.`, r`$n$ has to be a multiple of 3: 9, 12, 15, 18, 21 and 24. That is a third of the 18 tubes.`], 0),
    part([r`Kisi super itu punya periode 8 nm, dan medannya $1.5\cdot10^7$ V/m. Berapa **fs** periode osilasi Bloch-nya?`, r`The superlattice has a period of 8 nm, and the field is $1.5\cdot10^7$ V/m. How many **fs** is its period of Bloch oscillation?`], '', 34.4642, [r`Momentumnya tumbuh dengan laju $qF$ dan harus berubah $\frac ha$: $T=\frac h{qFa}$. $qFa=0.015\cdot8=0.12$ eV, sehingga $T=\frac{4.1357}{0.12}=34.5$ fs.`, r`The momentum grows at the rate $qF$ and has to change by $\frac ha$: $T=\frac h{qFa}$. $qFa=0.015\cdot8=0.12$ eV, so $T=\frac{4.1357}{0.12}=34.5$ fs.`])),
];


export const NANO_OLYMPIAD = [
  exam('na-o-bloch', 'na-pita', 65, ['Elektron yang tidak mau maju', 'An electron that refuses to move on'],
    [r`Di ruang kosong energi elektron adalah $\frac{p^2}{2m_0}$, dengan $p$ momentumnya dan $m_0$ massanya. Di dalam kristal hubungan ini berubah, karena elektron juga merasakan deretan atom. Di soal ini hubungannya

$$E(p)=V\left(1-\cos pb\right)$$

$V$ dan $b$ dua tetapan milik bahan itu, dan $p$ disebut **momentum kristal**. Dua hukum tetap berlaku seperti biasa: gaya $F_e$ mengubah momentum menurut $\frac{dp}{dt}=F_e$, dan kecepatan elektron adalah $v=\frac{dE}{dp}$.

Bahannya sebuah **kisi super**: lapisan-lapisan tipis yang berulang dengan jarak $a=10$ nm. Untuk bahan ini $V=30$ meV dan $b=\frac a\hbar$. Batangnya sangat panjang ke arah $x$. Elektron-elektronnya tidak saling mempengaruhi.

Pada $t=0$ sebuah elektron diam di $x=0$ dengan $p=0$. Lalu medan listrik dinyalakan. Arah $x$ kita pilih searah dengan gaya pada elektron, jadi gayanya $+eF$ dengan $F=5\cdot10^5$ V/m. Bagian (a) sampai (d) mengabaikan semua tumbukan. Di bagian (e) dan (f) setiap elektron menabrak sesuatu secara teratur, dan sesudah itu momentumnya kembali nol.`, r`In empty space the energy of an electron is $\frac{p^2}{2m_0}$, with $p$ its momentum and $m_0$ its mass. Inside a crystal this relation changes, because the electron also feels the rows of atoms. In this problem it is

$$E(p)=V\left(1-\cos pb\right)$$

$V$ and $b$ are two constants of the material, and $p$ is called the **crystal momentum**. Two laws hold as usual: a force $F_e$ changes the momentum according to $\frac{dp}{dt}=F_e$, and the velocity of the electron is $v=\frac{dE}{dp}$.

The material is a **superlattice**: thin layers that repeat with the distance $a=10$ nm. For this material $V=30$ meV and $b=\frac a\hbar$. The bar is very long in the $x$ direction. The electrons do not influence each other.

At $t=0$ an electron is at rest at $x=0$ with $p=0$. Then an electric field is switched on. We choose the $x$ direction along the force on the electron, so the force is $+eF$ with $F=5\cdot10^5$ V/m. Parts (a) to (d) neglect all collisions. In parts (e) and (f) every electron hits something at regular times, and its momentum is zero again afterwards.`],
    { source: { name: 'USAPhO 2022, soal B3 (ditulis ulang, dengan angka)', url: 'https://www.aapt.org/physicsteam/upload/2022-USAPhO-solutions.pdf' } },
    [r`Cari dahulu $v(p)$, lalu $p(t)$, dan gabungkan. Pakai $\hbar=0.6582$ eV·fs, $h=4.1357$ eV·fs, dan $\frac{\hbar^2}{2m_0}=0.0381$ eV·nm². Medan $5\cdot10^5$ V/m sama dengan $5\cdot10^{-4}$ V/nm.`, r`First find $v(p)$, then $p(t)$, and combine them. Use $\hbar=0.6582$ eV·fs, $h=4.1357$ eV·fs and $\frac{\hbar^2}{2m_0}=0.0381$ eV·nm². A field of $5\cdot10^5$ V/m equals $5\cdot10^{-4}$ V/nm.`],
    part([r`**Massa efektif** $m^*$ adalah bilangan yang memenuhi $F_e=m^*\frac{dv}{dt}$. Cari $m^*$ sebagai fungsi dari $p$. Berapa kali $m_0$ nilainya di dekat $p=0$?`, r`The **effective mass** $m^*$ is the number that satisfies $F_e=m^*\frac{dv}{dt}$. Find $m^*$ as a function of $p$. How many times $m_0$ is it near $p=0$?`], '', 0.0254, [r`Kecepatannya $v=\frac{dE}{dp}=Vb\sin pb$. Menurut aturan rantai $\frac{dv}{dt}=\frac{dv}{dp}\cdot\frac{dp}{dt}=Vb^2\cos(pb)\,F_e$. Jadi

$$m^*(p)=\frac1{Vb^2\cos pb}$$

Di $p=0$ nilainya $\frac1{Vb^2}=\frac{\hbar^2}{Va^2}$. Dibagi $m_0$:

$$\frac{m^*}{m_0}=\frac{2\cdot0.0381}{0.030\cdot10^2}=0.0254$$

Elektron ini mulai bergerak seolah-olah 40 kali lebih ringan daripada di ruang kosong.`, r`The velocity is $v=\frac{dE}{dp}=Vb\sin pb$. By the chain rule $\frac{dv}{dt}=\frac{dv}{dp}\cdot\frac{dp}{dt}=Vb^2\cos(pb)\,F_e$. So

$$m^*(p)=\frac1{Vb^2\cos pb}$$

At $p=0$ it is $\frac1{Vb^2}=\frac{\hbar^2}{Va^2}$. Divided by $m_0$:

$$\frac{m^*}{m_0}=\frac{2\cdot0.0381}{0.030\cdot10^2}=0.0254$$

This electron starts to move as if it were 40 times lighter than in empty space.`]),
    part([r`Berapa kecepatan tertinggi yang dicapai elektron itu?`, r`What is the highest velocity that the electron reaches?`], 'm/s', 455789, [r`$v=Vb\sin pb$ paling besar $Vb$, yaitu saat $pb=\frac\pi2$:

$$Vb=\frac{Va}\hbar=\frac{0.030\cdot10}{0.6582}=0.456\ \frac{\text{nm}}{\text{fs}}=4.56\cdot10^5\text{ m/s}$$

Sesudah itu gaya yang sama justru memperlambat elektron.`, r`$v=Vb\sin pb$ is at most $Vb$, when $pb=\frac\pi2$:

$$Vb=\frac{Va}\hbar=\frac{0.030\cdot10}{0.6582}=0.456\ \frac{\text{nm}}{\text{fs}}=4.56\cdot10^5\text{ m/s}$$

After that the same force slows the electron down.`]),
    part([r`Cari $x(t)$. Berapa jarak terjauh elektron itu dari titik awalnya, dalam nanometer?`, r`Find $x(t)$. What is the greatest distance of the electron from its starting point, in nanometres?`], '', 120, [r`Gayanya tetap, jadi $p=eFt$ dan $v=Vb\sin(eFbt)$. Integralnya, dengan $x(0)=0$:

$$x(t)=\frac V{eF}\left(1-\cos eFbt\right)$$

Yang terbesar $\frac{2V}{eF}=\frac{0.060}{5\cdot10^{-4}}=120$ nm. Setelah itu elektron **kembali** ke $x=0$ dan mulai lagi. Gerak ini disebut osilasi Bloch. Energinya cocok: gaya melakukan usaha $eFx$, dan energi elektron di bahan ini tidak bisa lebih dari $2V$.`, r`The force is constant, so $p=eFt$ and $v=Vb\sin(eFbt)$. The integral, with $x(0)=0$, is

$$x(t)=\frac V{eF}\left(1-\cos eFbt\right)$$

Its largest value is $\frac{2V}{eF}=\frac{0.060}{5\cdot10^{-4}}=120$ nm. After that the electron **returns** to $x=0$ and starts again. This motion is called a Bloch oscillation. The energy agrees: the force does the work $eFx$, and the energy of an electron in this material cannot exceed $2V$.`]),
    part([r`Berapa frekuensi osilasi itu? Berapa arus rata-ratanya kalau tidak ada tumbukan?`, r`What is the frequency of this oscillation? What is the average current if there are no collisions?`], 'Hz', 1.20899e12, [r`Satu periode selesai kalau $eFbt=2\pi$. Jadi

$$f=\frac{eFb}{2\pi}=\frac{eFa}h=\frac{5\cdot10^{-4}\cdot10}{4.1357\cdot10^{-15}}=1.21\cdot10^{12}\text{ Hz}$$

Setiap elektron kembali ke tempatnya sesudah satu periode. Jadi kecepatan rata-ratanya nol, dan arus rata-ratanya juga **nol**, walaupun ada medan. Tanpa tumbukan kristal yang sempurna tidak menghantar arus searah.`, r`One period is complete when $eFbt=2\pi$. So

$$f=\frac{eFb}{2\pi}=\frac{eFa}h=\frac{5\cdot10^{-4}\cdot10}{4.1357\cdot10^{-15}}=1.21\cdot10^{12}\text{ Hz}$$

Every electron returns to its place after one period. So its average velocity is zero, and the average current is **zero** too, even though there is a field. Without collisions a perfect crystal does not carry a direct current.`]),
    part([r`Sekarang tumbukan mengembalikan momentum setiap elektron ke nol tepat setiap $\tau=0.2$ ps. Berapa kecepatan rata-ratanya?`, r`Now a collision returns the momentum of every electron to zero exactly every $\tau=0.2$ ps. What is its average velocity?`], 'm/s', 284556, [r`Di antara dua tumbukan elektron menempuh $x(\tau)$ dari (c). Jadi

$$\bar v=\frac{x(\tau)}\tau=\frac V{eF\tau}\left(1-\cos\frac{eFa\tau}\hbar\right)$$

Sudutnya $\frac{5\cdot10^{-4}\cdot10\cdot200}{0.6582}=1.519$ radian, dan $\frac V{eF\tau}=\frac{0.030}{0.1}=0.30$ nm/fs. Hasilnya $0.30\cdot0.9485=0.2846$ nm/fs, atau $2.85\cdot10^5$ m/s.

Untuk $\tau$ yang sangat pendek $1-\cos u\approx\frac{u^2}2$, dan $\bar v=\frac12eFVb^2\tau$. Itu sebanding dengan medannya: hukum Ohm. Dengan $n$ elektron per volume dan luas penampang $A$ arusnya $neA\bar v$.`, r`Between two collisions the electron travels $x(\tau)$ of (c). So

$$\bar v=\frac{x(\tau)}\tau=\frac V{eF\tau}\left(1-\cos\frac{eFa\tau}\hbar\right)$$

The angle is $\frac{5\cdot10^{-4}\cdot10\cdot200}{0.6582}=1.519$ radians, and $\frac V{eF\tau}=\frac{0.030}{0.1}=0.30$ nm/fs. The result is $0.30\cdot0.9485=0.2846$ nm/fs, or $2.85\cdot10^5$ m/s.

For very short $\tau$ we have $1-\cos u\approx\frac{u^2}2$, and $\bar v=\frac12eFVb^2\tau$. This is proportional to the field: Ohm's law. With $n$ electrons per volume and the cross-section $A$, the current is $neA\bar v$.`]),
    part([r`Dengan $\tau$ yang sama, pada medan berapa kV/cm kecepatan rata-rata itu paling besar?`, r`With the same $\tau$, at which field in kV/cm is this average velocity largest?`], '', 7.67172, [r`Tulis $u=\frac{eFa\tau}\hbar$. Maka $\bar v=Vb\cdot\frac{1-\cos u}u$. Turunannya nol kalau $u\sin u=1-\cos u$. Persamaan ini diselesaikan dengan angka: $u=2.331$. Jadi

$$F=\frac{u\hbar}{ea\tau}=\frac{2.331\cdot0.6582}{10\cdot200}=7.67\cdot10^{-4}\ \frac{\text V}{\text{nm}}=7.67\ \frac{\text{kV}}{\text{cm}}$$

Pada medan yang lebih tinggi arusnya **turun**, karena elektron sempat berbalik sebelum tumbukan berikutnya. Kecepatan rata-rata terbesarnya $0.725\,Vb$. Soal aslinya hanya meminta taksiran bahwa puncaknya di $eFb\tau\approx1$ dan arus terbesarnya kira-kira $neAVb$.`, r`Write $u=\frac{eFa\tau}\hbar$. Then $\bar v=Vb\cdot\frac{1-\cos u}u$. Its derivative is zero if $u\sin u=1-\cos u$. This equation is solved numerically: $u=2.331$. So

$$F=\frac{u\hbar}{ea\tau}=\frac{2.331\cdot0.6582}{10\cdot200}=7.67\cdot10^{-4}\ \frac{\text V}{\text{nm}}=7.67\ \frac{\text{kV}}{\text{cm}}$$

At higher fields the current **falls**, because the electron has time to turn back before the next collision. The largest average velocity is $0.725\,Vb$. The original problem asks only for the estimate that the peak is at $eFb\tau\approx1$ and that the largest current is about $neAVb$.`]),
    part([r`Berapa kali $m_0$ massa efektifnya di $pb=\pi$? Perhatikan tandanya. Apakah ini melanggar kekekalan momentum?`, r`How many times $m_0$ is the effective mass at $pb=\pi$? Mind the sign. Does this violate the conservation of momentum?`], '', -0.0254, [r`Menurut (a) $m^*=\frac1{Vb^2\cos\pi}$, jadi $-0.0254\,m_0$. Massa yang negatif berarti bahwa elektron dipercepat **berlawanan** dengan gayanya. Itu yang membuatnya berbalik di (c).

Momentum tetap kekal. Gaya medan memberi momentum kepada elektron dan kisi bersama-sama, dan kisi mengambil bagian yang tidak terlihat di gerak elektron.`, r`By (a) $m^*=\frac1{Vb^2\cos\pi}$, so $-0.0254\,m_0$. A negative mass means that the electron accelerates **against** its force. This is what makes it turn back in (c).

Momentum is still conserved. The force of the field gives momentum to the electron and the lattice together, and the lattice takes the part that does not show in the motion of the electron.`])),
  exam('na-o-film', 'na-ohm', 60, ['Film yang tersumbat muatannya sendiri', 'A film clogged by its own charge'],
    [r`Sebuah film isolator setebal $d=100$ nm dijepit di antara dua pelat logam yang besar, di $x=0$ dan $x=d$. Film itu tidak punya muatan bebas sendiri. Pelat di $x=0$ bisa melepas elektron ke dalam film sebanyak yang bisa dibawa film. Pelat di $x=d$ ada di potensial $V_0=5$ V lebih tinggi, jadi elektron-elektron itu mengalir ke sana.

Elektron yang ada di dalam film saling menolak, dan juga menolak elektron yang akan masuk. Pelat pertama terus melepas elektron sampai medan yang mendorong elektron keluar darinya habis. Jadi dalam keadaan tunak medan di $x=0$ adalah **nol**. Arus yang dibatasi oleh muatannya sendiri seperti ini disebut arus **terbatas muatan ruang**.

Tulis $E(x)$ untuk besar medan, $\rho(x)$ untuk besar rapat muatan, dan $V(x)$ untuk potensial terhadap pelat pertama. Yang berlaku: hukum Gauss $\epsilon\frac{dE}{dx}=\rho$, hubungan $\frac{dV}{dx}=E$, gerak dengan gesekan $v=\mu E$, dan rapat arus $J=\rho v$ yang sama di setiap $x$.

Data: permitivitas relatif film $\epsilon_r=3$, jadi $\epsilon=3\cdot8.854\cdot10^{-12}$ F/m. Mobilitasnya $\mu=10^{-8}$ m²/Vs. Pada 300 K $V_t=\frac{kT}q=25.85$ mV.`, r`An insulating film of thickness $d=100$ nm is held between two large metal plates, at $x=0$ and $x=d$. The film has no free charge of its own. The plate at $x=0$ can release as many electrons into the film as the film can carry. The plate at $x=d$ is at a potential $V_0=5$ V higher, so these electrons flow to it.

The electrons inside the film repel each other, and they also repel the electrons that are about to enter. The first plate keeps releasing electrons until the field that pulls electrons out of it is used up. So in the steady state the field at $x=0$ is **zero**. A current limited by its own charge in this way is called **space-charge limited**.

Write $E(x)$ for the size of the field, $\rho(x)$ for the size of the charge density and $V(x)$ for the potential relative to the first plate. What holds: Gauss's law $\epsilon\frac{dE}{dx}=\rho$, the relation $\frac{dV}{dx}=E$, motion with friction $v=\mu E$, and a current density $J=\rho v$ that is the same at every $x$.

Data: the relative permittivity of the film is $\epsilon_r=3$, so $\epsilon=3\cdot8.854\cdot10^{-12}$ F/m. Its mobility is $\mu=10^{-8}$ m²/Vs. At 300 K $V_t=\frac{kT}q=25.85$ mV.`],
    { source: { name: 'USAPhO 2019, soal A3 (ditulis ulang, dengan angka; (a), (b), dan (d) ditambahkan)', url: 'https://www.aapt.org/physicsteam/upload/USAPhO-2019-Solutions.pdf' } },
    [r`Gabungkan kedua hukumnya: $J=\epsilon\mu E\frac{dE}{dx}$. Ruas kanannya adalah turunan dari $\frac{\epsilon\mu E^2}2$.`, r`Combine the two laws: $J=\epsilon\mu E\frac{dE}{dx}$. The right side is the derivative of $\frac{\epsilon\mu E^2}2$.`],
    part([r`Berapa potensial di seperempat tebal film, di $x=\frac d4$?`, r`What is the potential a quarter of the way through the film, at $x=\frac d4$?`], 'V', 0.625, [r`Masukkan $\rho=\epsilon\frac{dE}{dx}$ ke $J=\rho\mu E$:

$$J=\epsilon\mu E\frac{dE}{dx}=\frac{d}{dx}\left(\frac{\epsilon\mu E^2}2\right)$$

$J$ tetap dan $E(0)=0$, jadi $E^2=\frac{2Jx}{\epsilon\mu}$. Medannya sebanding dengan $\sqrt x$, dan potensialnya sebanding dengan $x^{3/2}$:

$$V(x)=V_0\left(\frac xd\right)^{3/2}\quad\Rightarrow\quad V\left(\tfrac d4\right)=\frac58=0.625\text{ V}$$

Tanpa muatan di dalam film nilainya 1.25 V. Muatan itu menahan potensial di dekat pelat pertama tetap rendah.`, r`Insert $\rho=\epsilon\frac{dE}{dx}$ into $J=\rho\mu E$:

$$J=\epsilon\mu E\frac{dE}{dx}=\frac{d}{dx}\left(\frac{\epsilon\mu E^2}2\right)$$

$J$ is constant and $E(0)=0$, so $E^2=\frac{2Jx}{\epsilon\mu}$. The field is proportional to $\sqrt x$, and the potential to $x^{3/2}$:

$$V(x)=V_0\left(\frac xd\right)^{3/2}\quad\Rightarrow\quad V\left(\tfrac d4\right)=\frac58=0.625\text{ V}$$

Without charge in the film the value would be 1.25 V. The charge keeps the potential near the first plate low.`]),
    part([r`Berapa besar medan di pelat seberang, dalam MV/m?`, r`How large is the field at the far plate, in MV/m?`], '', 75, [r`Turunkan $V(x)$ dari (a):

$$E(x)=\frac{3V_0}{2d}\sqrt{\frac xd}\quad\Rightarrow\quad E(d)=\frac{3\cdot5}{2\cdot10^{-7}}=7.5\cdot10^7\text{ V/m}$$

Itu 75 MV/m, satu setengah kali medan rata-ratanya, $\frac{V_0}d=50$ MV/m.`, r`Differentiate $V(x)$ of (a):

$$E(x)=\frac{3V_0}{2d}\sqrt{\frac xd}\quad\Rightarrow\quad E(d)=\frac{3\cdot5}{2\cdot10^{-7}}=7.5\cdot10^7\text{ V/m}$$

This is 75 MV/m, one and a half times the average field, $\frac{V_0}d=50$ MV/m.`]),
    part([r`Berapa rapat arusnya, dalam A/m²?`, r`What is the current density, in A/m²?`], '', 7470.72, [r`Dari (a) $J=\frac{\epsilon\mu E(d)^2}{2d}$. Masukkan $E(d)=\frac{3V_0}{2d}$:

$$J=\frac98\,\frac{\epsilon\mu V_0^2}{d^3}=\frac{9\cdot2.656\cdot10^{-11}\cdot10^{-8}\cdot25}{8\cdot10^{-21}}=7.47\cdot10^3\text{ A/m²}$$

Ini bukan hukum Ohm. Tegangan dua kali memberi arus empat kali, dan film yang dua kali lebih tebal memberi arus delapan kali lebih kecil. Rumus ini disebut hukum Mott–Gurney.`, r`From (a) $J=\frac{\epsilon\mu E(d)^2}{2d}$. Insert $E(d)=\frac{3V_0}{2d}$:

$$J=\frac98\,\frac{\epsilon\mu V_0^2}{d^3}=\frac{9\cdot2.656\cdot10^{-11}\cdot10^{-8}\cdot25}{8\cdot10^{-21}}=7.47\cdot10^3\text{ A/m²}$$

This is not Ohm's law. Twice the voltage gives four times the current, and a film twice as thick gives one eighth of the current. This formula is called the Mott–Gurney law.`]),
    part([r`Berapa lama satu elektron menyeberangi film?`, r`How long does one electron take to cross the film?`], 's', 2.66667e-7, [r`$$t=\int_0^d\frac{dx}{\mu E}=\frac{2d}{3\mu V_0}\int_0^d\sqrt{\frac dx}\,dx=\frac{4d^2}{3\mu V_0}$$

Dengan angka: $\frac{4\cdot10^{-14}}{3\cdot10^{-8}\cdot5}=2.67\cdot10^{-7}$ s, atau 0.27 µs. Waktu seperti ini menentukan seberapa cepat transistor organik bisa bekerja.`, r`$$t=\int_0^d\frac{dx}{\mu E}=\frac{2d}{3\mu V_0}\int_0^d\sqrt{\frac dx}\,dx=\frac{4d^2}{3\mu V_0}$$

With numbers: $\frac{4\cdot10^{-14}}{3\cdot10^{-8}\cdot5}=2.67\cdot10^{-7}$ s, or 0.27 µs. Times like this decide how fast an organic transistor can work.`]),
    part([r`Pada tegangan yang sangat kecil, $V_0=10$ mV, muatan bergerak karena **difusi**: ia menyebar dari tempat yang padat ke yang renggang, dengan $J=D\frac{d\rho}{dx}$ dan $D=\mu V_t$. Rapat muatannya naik lurus dari nol. Berapa besar arusnya, dalam A/m²?`, r`At a very small voltage, $V_0=10$ mV, the charge moves by **diffusion**: it spreads from dense places to thin ones, with $J=D\frac{d\rho}{dx}$ and $D=\mu V_t$. The charge density rises along a straight line from zero. How large is the current, in A/m²?`], '', 0.411985, [r`Supaya $J$ sama di setiap $x$, $\frac{d\rho}{dx}$ harus tetap: $\rho=cx$. Dua kali integral hukum Gauss memberi $V=\frac{cx^3}{6\epsilon}$. Dari $V(d)=V_0$ didapat $c=\frac{6\epsilon V_0}{d^3}$. Jadi

$$J=\mu V_tc=\frac{6\epsilon\mu V_tV_0}{d^3}=\frac{6\cdot2.656\cdot10^{-11}\cdot10^{-8}\cdot0.02585\cdot0.01}{10^{-21}}=0.412\text{ A/m²}$$

Di sini arusnya sebanding dengan tegangan.`, r`For $J$ to be the same at every $x$, $\frac{d\rho}{dx}$ must be constant: $\rho=cx$. Integrating Gauss's law twice gives $V=\frac{cx^3}{6\epsilon}$. From $V(d)=V_0$ we get $c=\frac{6\epsilon V_0}{d^3}$. So

$$J=\mu V_tc=\frac{6\epsilon\mu V_tV_0}{d^3}=\frac{6\cdot2.656\cdot10^{-11}\cdot10^{-8}\cdot0.02585\cdot0.01}{10^{-21}}=0.412\text{ A/m²}$$

Here the current is proportional to the voltage.`]),
    part([r`Pada tegangan berapa rumus di (c) dan rumus di (e) memberi arus yang sama besar?`, r`At which voltage do the formulas of (c) and (e) give the same current?`], 'V', (16 / 3) * VT, [r`$$\frac98V_0^2=6V_tV_0\quad\Rightarrow\quad V_0=\frac{16}3V_t=0.138\text{ V}$$

Semua sifat film saling menghapus, dan hanya suhu yang tersisa. Di bawah tegangan ini difusi yang menentukan arusnya, dan di atasnya drift.`, r`$$\frac98V_0^2=6V_tV_0\quad\Rightarrow\quad V_0=\frac{16}3V_t=0.138\text{ V}$$

All properties of the film cancel, and only the temperature is left. Below this voltage diffusion decides the current, and above it drift does.`])),
];
