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
    [r`Elektron InAs, $m^*=0.023m_0$, energi 0.15 eV di atas dasar pita, melewati kanal 30 nm. Paketnya mula-mula bersimpangan baku 6 nm. Anggap pitanya parabola sampai bagian terakhir.`, r`An InAs electron, $m^*=0.023m_0$, with energy 0.15 eV above the band edge, crosses a 30 nm channel. Its packet starts with a standard deviation of 6 nm. Take the band as parabolic until the last parts.`], {}, WAVE,
    part([r`Kecepatannya?`, r`Its velocity?`], 'm/s', 1.51466e6, [r`$\frac{2}{\hbar}\sqrt{\frac{0.0381\cdot0.15}{0.023}}=1.51$ nm/fs.`, r`$\frac{2}{\hbar}\sqrt{\frac{0.0381\cdot0.15}{0.023}}=1.51$ nm/fs.`]),
    part([r`Berapa **fs** ia di kanal?`, r`How many **fs** does it spend in the channel?`], '', 19.806, [r`$\frac{30}{1.515}$.`, r`$\frac{30}{1.515}$.`]),
    part([r`Berapa **nm** simpangan baku paketnya saat tiba?`, r`How many **nm** is the standard deviation of the packet on arrival?`], '', 10.248, [r`$\frac{\hbar t}{2m^*\sigma_0^2}=1.38$, jadi $6\sqrt{1+1.38^2}$.`, r`$\frac{\hbar t}{2m^*\sigma_0^2}=1.38$, so $6\sqrt{1+1.38^2}$.`]),
    part([r`Berapa **nm** seharusnya simpangan baku awalnya supaya paketnya paling sempit saat tiba?`, r`How many **nm** should the initial standard deviation be for the narrowest packet on arrival?`], '', 7.0603, [r`$\sqrt{\frac{\hbar t}{2m^*}}$. Ia tiba selebar 9.98 nm: hampir nggak ada untungnya.`, r`$\sqrt{\frac{\hbar t}{2m^*}}$. It arrives 9.98 nm wide: hardly a gain.`]),
    part([r`Sebenarnya $E(1+\alpha E)=\frac{\hbar^2k^2}{2m^*}$ dengan $\alpha=2.5$ /eV. Kecepatan yang benar di 0.15 eV?`, r`In truth $E(1+\alpha E)=\frac{\hbar^2k^2}{2m^*}$ with $\alpha=2.5$ /eV. The correct velocity at 0.15 eV?`], 'm/s', 1.01491e6, [r`$v=\frac{\hbar k}{m^*(1+2\alpha E)}$ dengan $1+2\alpha E=1.75$. Sepertiga lebih lambat.`, r`$v=\frac{\hbar k}{m^*(1+2\alpha E)}$ with $1+2\alpha E=1.75$. A third slower.`]),
    part([r`Kecepatan tertinggi yang mungkin di pita itu?`, r`The highest velocity possible in that band?`], 'm/s', 1.23672e6, [r`$\frac{1}{\sqrt{2\alpha m^*}}$.`, r`$\frac{1}{\sqrt{2\alpha m^*}}$.`])),
  exam('na-x-sumur', 'na-sumur', 50, ['Sumur yang nggak dalam', 'A well that is not deep'],
    [r`Sumur InGaAs selebar 8 nm, $m^*=0.042m_0$, dengan dinding 0.5 eV di kedua sisi. Massanya sama di dinding.`, r`An InGaAs well 8 nm wide, $m^*=0.042m_0$, with 0.5 eV walls on both sides. The mass is the same in the walls.`], {},
    [r`Dengan $\theta=\frac{kw}2$: $\tan\theta=\sqrt{\frac{\theta_0^2}{\theta^2}-1}$ (genap), $-\cot\theta=\sqrt{\frac{\theta_0^2}{\theta^2}-1}$ (ganjil). $\frac{\hbar^2}{2m_0}=0.0381$ eV·nm².`, r`With $\theta=\frac{kw}2$: $\tan\theta=\sqrt{\frac{\theta_0^2}{\theta^2}-1}$ (even), $-\cot\theta=\sqrt{\frac{\theta_0^2}{\theta^2}-1}$ (odd). $\frac{\hbar^2}{2m_0}=0.0381$ eV·nm².`],
    part([r`Berapa tingkat yang terikat?`, r`How many levels are bound?`], '', 2, [r`$\left\lceil\frac{8}{\pi}\sqrt{\frac{0.042\cdot0.5}{0.0381}}\right\rceil=\lceil1.89\rceil$.`, r`$\left\lceil\frac{8}{\pi}\sqrt{\frac{0.042\cdot0.5}{0.0381}}\right\rceil=\lceil1.89\rceil$.`], 0),
    part([r`Berapa **meV** $E_1$ kalau dindingnya tak hingga tinggi?`, r`How many **meV** would $E_1$ be with infinitely high walls?`], '', 139.893, [r`$\frac{0.0381\pi^2}{0.042\cdot64}$.`, r`$\frac{0.0381\pi^2}{0.042\cdot64}$.`]),
    part([r`Berapa **meV** $E_1$ yang sebenarnya?`, r`How many **meV** is the true $E_1$?`], '', 77.208, [r`$\theta_0=2.970$, akarnya $\theta=1.167$: $500\left(\frac{1.167}{2.970}\right)^2$. Hampir setengahnya.`, r`$\theta_0=2.970$, the root is $\theta=1.167$: $500\left(\frac{1.167}{2.970}\right)^2$. Nearly half.`]),
    part([r`Berapa **meV** $E_2$?`, r`How many **meV** is $E_2$?`], '', 292.403, [r`Cabang ganjil: $\theta=2.271$.`, r`The odd branch: $\theta=2.271$.`]),
    part([r`Berapa **µm** panjang gelombang yang diserap antara keduanya? ($hc=1.2398$ eV·µm)`, r`How many **µm** is the wavelength absorbed between them? ($hc=1.2398$ eV·µm)`], '', 5.7615, [r`$\frac{1.2398}{0.2152}$. Dinding tak hingga memberi 2.95 µm, dua kali meleset.`, r`$\frac{1.2398}{0.2152}$. Infinite walls would give 2.95 µm, off by a factor of two.`]),
    part([r`Berapa persen peluang elektron di $E_1$ ada **di luar** sumur?`, r`What is the chance, in percent, that an electron in $E_1$ is **outside** the well?`], '%', 4.13897, [r`Luar: $\frac{\cos^2\theta}{\kappa}$. Dalam: $\frac w2+\frac{\sin2\theta}{2k}$.`, r`Outside: $\frac{\cos^2\theta}{\kappa}$. Inside: $\frac w2+\frac{\sin2\theta}{2k}$.`]),
    part([r`Berapa **nm** lebar terkecil supaya ada tingkat ketiga?`, r`How many **nm** is the least width with a third level?`], '', 2 * PI * sqrt(A / 0.021), [r`$\frac{2\pi\hbar}{\sqrt{2m^*V}}$.`, r`$\frac{2\pi\hbar}{\sqrt{2m^*V}}$.`])),
  exam('na-x-terobos', 'na-terobos', 45, ['Oksida terowongan', 'A tunnel oxide'],
    [r`Memori flash: oksida terowongan 8 nm dengan penghalang $\phi=3.2$ eV dan $m^*=0.42m_0$.`, r`A flash memory: an 8 nm tunnel oxide with a barrier $\phi=3.2$ eV and $m^*=0.42m_0$.`], {}, WAVE,
    part([r`Berapa **per nm** $\kappa$ di puncak penghalangnya?`, r`How many **per nm** is $\kappa$ for the full barrier?`], '', sqrt((0.42 * 3.2) / A), [r`$\sqrt{\frac{0.42\cdot3.2}{0.0381}}$.`, r`$\sqrt{\frac{0.42\cdot3.2}{0.0381}}$.`]),
    part([r`Di oksida gerbang tipis dari bahan yang sama, berapa kali bocornya naik kalau 0.15 nm lebih tipis?`, r`In a thin gate oxide of the same material, by what factor does the leakage rise when it is 0.15 nm thinner?`], '', 5.94053, [r`$e^{2\cdot5.94\cdot0.15}$.`, r`$e^{2\cdot5.94\cdot0.15}$.`]),
    part([r`Saat menulis, medannya 1.1 V/nm. Eksponen Fowler-Nordheim-nya (tanpa tanda)?`, r`While writing, the field is 1.1 V/nm. The Fowler-Nordheim exponent (size only)?`], '', 23.0374, [r`$\frac43\kappa\frac{\phi}{qF}=\frac43\cdot5.94\cdot2.91$.`, r`$\frac43\kappa\frac{\phi}{qF}=\frac43\cdot5.94\cdot2.91$.`]),
    part([r`Medannya naik 5%. Berapa kali arus tulisnya naik (eksponennya saja)?`, r`The field rises by 5%. By what factor does the writing current rise (exponent only)?`], '', 2.99522, [r`$e^{23.04\left(1-\frac1{1.05}\right)}$: variasi tebal 5% membuat sel yang satu tiga kali lebih cepat dari yang lain.`, r`$e^{23.04\left(1-\frac1{1.05}\right)}$: a 5% variation in thickness makes one cell three times faster than another.`]),
    part([r`Elektron 0.5 eV menabrak penghalang **kotak** 3.2 eV setebal 1 nm, massa $0.42m_0$ di mana-mana. Berapa **per juta** peluangnya lewat, tepat?`, r`An electron of 0.5 eV hits a **square** barrier of 3.2 eV, 1 nm thick, mass $0.42m_0$ everywhere. Its exact chance of passing, in **parts per million**?`], '', 38.5001, [r`$\left[1+\frac{V^2\sinh^2\kappa d}{4E(V-E)}\right]^{-1}$ dengan $\kappa=5.456$ /nm.`, r`$\left[1+\frac{V^2\sinh^2\kappa d}{4E(V-E)}\right]^{-1}$ with $\kappa=5.456$ /nm.`]),
    part([r`Dua penghalang dengan transmisi $10^{-2}$ dan $3\cdot10^{-3}$ berurutan. Transmisi tertinggi bersama, saat resonansi?`, r`Two barriers with transmissions $10^{-2}$ and $3\cdot10^{-3}$ in a row. Their highest transmission together, at resonance?`], '', 0.71, [r`$\frac{4\cdot10\cdot3}{13^2}=0.71$. Bersama jauh lebih tembus dari sendiri-sendiri.`, r`$\frac{4\cdot10\cdot3}{13^2}=0.71$. Together they are far more transparent than either alone.`])),
  exam('na-x-fermi', 'na-fermi', 45, ['Emas, GaAs, dan satu orbital', 'Gold, GaAs and one orbital'],
    [r`Emas punya 59 elektron bebas per nm³ (massa bebas). Lapisan GaAs ($0.067m_0$, satu subpita) punya $5\cdot10^{11}$ elektron per cm² di 77 K.`, r`Gold has 59 free electrons per nm³ (free mass). A GaAs layer ($0.067m_0$, one subband) holds $5\cdot10^{11}$ electrons per cm² at 77 K.`], {}, WAVE.map((t) => `${t} $k=0.0861733$ meV/K.`),
    part([r`Berapa **eV** energi Fermi emas?`, r`How many **eV** is gold's Fermi energy?`], '', 5.52637, [r`$k_F=(3\pi^2\cdot59)^{1/3}=12.04$ /nm.`, r`$k_F=(3\pi^2\cdot59)^{1/3}=12.04$ /nm.`]),
    part([r`Kecepatan Ferminya?`, r`Its Fermi velocity?`], 'm/s', 1.3943e6, [r`$\frac{2\cdot0.0381\cdot12.04}{0.6582}=1.39$ nm/fs, walaupun di suhu nol.`, r`$\frac{2\cdot0.0381\cdot12.04}{0.6582}=1.39$ nm/fs, even at zero temperature.`]),
    part([r`Berapa **meV** potensial kimia lapisan GaAs di atas dasar subpitanya?`, r`How many **meV** is the chemical potential of the GaAs layer above the bottom of its subband?`], '', 17.3996, [r`$\frac{n}{DkT}=2.692$, $6.635\ln\left(e^{2.692}-1\right)$.`, r`$\frac{n}{DkT}=2.692$, $6.635\ln\left(e^{2.692}-1\right)$.`]),
    part([r`Berapa **meV** lebar jendela $-\frac{df}{dE}$ di setengah tinggi pada 77 K?`, r`How many **meV** wide is the window $-\frac{df}{dE}$ at half its height at 77 K?`], '', 4 * log(1 + Math.SQRT2) * 6.63534, [r`$3.53kT$.`, r`$3.53kT$.`]),
    part([r`Berapa $kT$ di atas $\mu$ sebuah keadaan yang terisi 1%?`, r`How many $kT$ above $\mu$ is a state that is 1% filled?`], '', log(99), [r`$\ln\frac{1-f}f$.`, r`$\ln\frac{1-f}f$.`]),
    part([r`Satu orbital terletak $1kT$ **di bawah** $\mu$. Elektron kedua butuh tambahan $U=4kT$. Rata-rata isinya?`, r`One orbital lies $1kT$ **below** $\mu$. A second electron costs an extra $U=4kT$. Its mean occupation?`], '', (2 * exp(1) + 2 * exp(-2)) / (1 + 2 * exp(1) + exp(-2)), [r`Bobot $1,\,2e^{1},\,e^{2-4}$. Tanpa $U$ isinya 1.46.`, r`Weights $1,\,2e^{1},\,e^{2-4}$. Without $U$ it would hold 1.46.`])),
  exam('na-x-keadaan', 'na-keadaan', 45, ['Kanal yang cepat tapi kosong', 'A channel that is fast but empty'],
    [r`Kanal InAs setebal 8 nm (dinding tak hingga, $m^*=0.023m_0$, parabola) di suhu nol.`, r`An InAs channel 8 nm thick (infinite walls, $m^*=0.023m_0$, parabolic) at zero temperature.`], {}, WAVE,
    part([r`Rapat keadaan satu subpita, dalam **per eV·nm²**?`, r`The density of states of one subband, in **per eV·nm²**?`], '', 0.0960778, [r`$\frac{0.023}{2\pi\cdot0.0381}$.`, r`$\frac{0.023}{2\pi\cdot0.0381}$.`]),
    part([r`Berapa **meV** energi Fermi di atas $E_1$ untuk $n=10^{12}$ /cm²?`, r`How many **meV** is the Fermi energy above $E_1$ for $n=10^{12}$ /cm²?`], '', 104.083, [r`$\frac{0.01}{0.0961}$. Silikon hanya butuh 6 meV.`, r`$\frac{0.01}{0.0961}$. Silicon needs only 6 meV.`]),
    part([r`Mulai kerapatan berapa, dalam $10^{12}$ **per cm²**, subpita kedua terisi?`, r`From which density, in $10^{12}$ **per cm²**, does the second subband fill?`], '', 7.36311, [r`$3E_1D$ dengan $E_1=255$ meV.`, r`$3E_1D$ with $E_1=255$ meV.`]),
    part([r`Berapa **µF/cm²** kapasitansi kuantumnya?`, r`How many **µF/cm²** is its quantum capacitance?`], '', 1.53934, [r`$q^2D$.`, r`$q^2D$.`]),
    part([r`$C_{ox}=3$ µF/cm². Berapa **µF/cm²** yang tersisa?`, r`$C_{ox}=3$ µF/cm². How many **µF/cm²** remain?`], '', 1.01733, [r`$3\parallel1.54$. Dua pertiga oksidanya terbuang.`, r`3 in series with 1.54. Two thirds of the oxide is wasted.`]),
    part([r`Grafena ($\hbar v=0.575$ eV·nm) dengan $n=3\cdot10^{12}$ /cm². Berapa **meV** energi Ferminya?`, r`Graphene ($\hbar v=0.575$ eV·nm) with $n=3\cdot10^{12}$ /cm². How many **meV** is its Fermi energy?`], '', 176.524, [r`$575\sqrt{0.03\pi}$.`, r`$575\sqrt{0.03\pi}$.`])),
];

export const NANO_TRANSPORT_EXAMS = [
  exam('na-x-dua', 'na-dua', 45, ['Molekul yang nggak seimbang', 'A lopsided molecule'],
    [r`Molekul dengan satu tingkat (dua spin) 0.15 eV di atas potensial kimia, $\gamma_1=0.3$ meV dan $\gamma_2=0.2$ meV. Tegangan terbagi rata, $\mu_1=+\frac{qV}2$. Abaikan tolakan antar elektron.`, r`A molecule with one level (two spins) 0.15 eV above the chemical potential, $\gamma_1=0.3$ meV and $\gamma_2=0.2$ meV. The voltage splits evenly, $\mu_1=+\frac{qV}2$. Neglect repulsion between electrons.`], {}, CARRY,
    part([r`Arus terbesarnya di tegangan tinggi?`, r`Its largest current at high voltage?`], 'A', 5.84203e-8, [r`$\frac{2q}\hbar\cdot\frac{0.3\cdot0.2}{0.5}$ meV.`, r`$\frac{2q}\hbar\cdot\frac{0.3\cdot0.2}{0.5}$ meV.`]),
    part([r`Rata-rata isi tingkatnya saat itu?`, r`The mean occupation of the level then?`], '', 1.2, [r`$2\frac{\gamma_1}{\gamma_1+\gamma_2}$. Dengan tegangan terbalik 0.8.`, r`$2\frac{\gamma_1}{\gamma_1+\gamma_2}$. With reversed voltage, 0.8.`]),
    part([r`Arus di 0.2 V dan 300 K?`, r`The current at 0.2 V and 300 K?`], 'A', 7.37378e-9, [r`$f(50\ \text{meV})-f(250\ \text{meV})=0.126$.`, r`$f(50\ \text{meV})-f(250\ \text{meV})=0.126$.`]),
    part([r`Gerbang menurunkan tingkatnya tepat ke $\mu$, suhunya hampir nol. Transmisi puncaknya?`, r`A gate brings the level right to $\mu$, and the temperature is almost zero. The peak transmission?`], '', 0.96, [r`$\frac{4\cdot0.3\cdot0.2}{0.5^2}$.`, r`$\frac{4\cdot0.3\cdot0.2}{0.5^2}$.`]),
    part([r`Konduktansinya saat itu, dalam **µS**?`, r`Its conductance then, in **µS**?`], '', 74.3817, [r`$0.96\cdot77.48$.`, r`$0.96\cdot77.48$.`]),
    part([r`Derau tembakannya di tegangan tinggi, sebagai bagian dari $2qI$ (tiap spin sendiri)?`, r`Its shot noise at high voltage, as a fraction of $2qI$ (each spin on its own)?`], '', 0.52, [r`$\frac{0.3^2+0.2^2}{0.5^2}$.`, r`$\frac{0.3^2+0.2^2}{0.5^2}$.`])),
  exam('na-x-coulomb', 'na-coulomb', 45, ['Titik emas di dalam oksida', 'A gold dot in oxide'],
    [r`Bola emas berjari-jari 2 nm di dalam SiO₂ ($\epsilon_r=3.9$). Dua sambungan terowongan 1 MΩ dan sebuah gerbang $C_g=0.4$ aF menyentuhnya. Anggap kapasitansi totalnya kapasitansi bola itu.`, r`A gold sphere of radius 2 nm inside SiO₂ ($\epsilon_r=3.9$). Two 1 MΩ tunnel junctions and a gate $C_g=0.4$ aF couple to it. Take its total capacitance to be that of the sphere.`], {}, HEAT,
    part([r`Berapa **aF** kapasitansinya?`, r`How many **aF** is its capacitance?`], '', 0.867867, [r`$4\pi\epsilon r$.`, r`$4\pi\epsilon r$.`]),
    part([r`Tegangan yang ditambahkan satu elektron?`, r`The voltage one electron adds?`], 'V', 0.184611, [r`$\frac qC$.`, r`$\frac qC$.`]),
    part([r`Sampai berapa **kelvin** berlaku $\frac{q^2}C\ge10kT$?`, r`Up to how many **kelvin** does $\frac{q^2}C\ge10kT$ hold?`], '', 214.232, [r`$\frac{18.46\ \text{meV}}{k}$. Sayang, belum suhu ruang.`, r`$\frac{18.46\ \text{meV}}{k}$. A pity, not quite room temperature.`]),
    part([r`Jarak dua puncak konduktansi di tegangan gerbang?`, r`The spacing of two conductance peaks in gate voltage?`], 'V', 0.400544, [r`$\frac q{C_g}$.`, r`$\frac q{C_g}$.`]),
    part([r`Berapa **miliar kali per detik** elektron lewat satu sambungan kalau itu membebaskan 50 meV, di 77 K?`, r`How many **billion times a second** do electrons cross one junction if that releases 50 meV, at 77 K?`], '', 312.242, [r`$\frac{0.05}{1.6\cdot10^{-19}\cdot10^6}$, dan $e^{-7.5}$ nggak terasa.`, r`$\frac{0.05}{1.6\cdot10^{-19}\cdot10^6}$, and $e^{-7.5}$ does not matter.`]),
    part([r`Titik itu dipakai sebagai pompa yang memindahkan **dua** elektron per siklus di 500 MHz. Berapa **pA**?`, r`The dot serves as a pump that moves **two** electrons per cycle at 500 MHz. How many **pA**?`], '', 160.218, [r`$2qf$.`, r`$2qf$.`])),
  exam('na-x-landauer', 'na-landauer', 45, ['Lima jalur', 'Five paths'],
    [r`Gas elektron GaAs dengan $n=2.5\cdot10^{11}$ /cm² dijepit menjadi celah 130 nm berdinding tegak, di 1 K. Sebuah pengotor membuat tiap jalur meneruskan peluang 0.8.`, r`A GaAs electron gas with $n=2.5\cdot10^{11}$ /cm² is squeezed to a 130 nm opening with steep walls, at 1 K. An impurity lets each path transmit with probability 0.8.`], {}, [r`$\frac{h}{2q^2}=12.906$ kΩ. $h=6.62607\cdot10^{-34}$ Js, $k=1.380649\cdot10^{-23}$ J/K.`, r`$\frac{h}{2q^2}=12.906$ kΩ. $h=6.62607\cdot10^{-34}$ Js, $k=1.380649\cdot10^{-23}$ J/K.`],
    part([r`Berapa jalur yang terbuka?`, r`How many paths are open?`], '', 5, [r`$k_F=0.1253$ /nm, $\frac{k_FW}\pi=5.19$.`, r`$k_F=0.1253$ /nm, $\frac{k_FW}\pi=5.19$.`], 0),
    part([r`Hambatannya kalau pengotor itu nggak ada?`, r`Its resistance without the impurity?`], 'Ω', RQ / 5, [r`$\frac{12906}5$.`, r`$\frac{12906}5$.`]),
    part([r`Hambatannya dengan pengotor?`, r`Its resistance with the impurity?`], 'Ω', RQ / 4, [r`$\frac{12906}{5\cdot0.8}$.`, r`$\frac{12906}{5\cdot0.8}$.`]),
    part([r`Hambatan empat titik, milik pengotornya saja?`, r`The four-point resistance, that of the impurity alone?`], 'Ω', RQ / 20, [r`$\frac{12906}5\cdot\frac{0.2}{0.8}$. Selisih dua jawaban sebelumnya.`, r`$\frac{12906}5\cdot\frac{0.2}{0.8}$. The difference of the two previous answers.`]),
    part([r`1 mV dipasang. Berapa **mV** jatuh di **satu** kontak?`, r`1 mV is applied. How many **mV** drop at **one** contact?`], '', 0.4, [r`$\frac{\mathcal T}2$. Pengotornya hanya 0.2 mV.`, r`$\frac{\mathcal T}2$. The impurity takes only 0.2 mV.`]),
    part([r`Berapa **pW/K** konduktansi panas elektronnya?`, r`How many **pW/K** is the thermal conductance of its electrons?`], '', 7.57145, [r`$5\cdot0.8\cdot\frac{2\pi^2k^2T}{3h}$.`, r`$5\cdot0.8\cdot\frac{2\pi^2k^2T}{3h}$.`])),
  exam('na-x-ohm', 'na-ohm', 45, ['Dari satu pengukuran', 'From one measurement'],
    [r`Tabung nano karbon (dua jalur, kontak sempurna) sepanjang 200 nm terukur 10.1 kΩ. Lalu bahan lain: InAs dengan $\mu=10\,000$ cm²/Vs, $m^*=0.023m_0$, di 300 K dan nondegenerate.`, r`A carbon nanotube (two paths, perfect contacts) 200 nm long measures 10.1 kΩ. Then another material: InAs with $\mu=10\,000$ cm²/Vs, $m^*=0.023m_0$, at 300 K and nondegenerate.`], {}, CARRY,
    part([r`Berapa **nm** lintasan bebas tabung itu?`, r`How many **nm** is the tube's mean free path?`], '', 353.91, [r`$10.1=6.453\left(1+\frac{200}\lambda\right)$.`, r`$10.1=6.453\left(1+\frac{200}\lambda\right)$.`]),
    part([r`Hambatannya kalau panjangnya 1 µm?`, r`Its resistance at a length of 1 µm?`], 'Ω', 24687.2, [r`$6.453\left(1+\frac{1000}{354}\right)$ kΩ.`, r`$6.453\left(1+\frac{1000}{354}\right)$ kΩ.`]),
    part([r`Kecepatan termal satu arah InAs, $\sqrt{\frac{2kT}{\pi m^*}}$?`, r`The one-way thermal velocity of InAs, $\sqrt{\frac{2kT}{\pi m^*}}$?`], 'm/s', 354746, [r`Hampir tiga kali silikon.`, r`Almost three times silicon's.`]),
    part([r`Berapa **nm** lintasan bebasnya?`, r`How many **nm** is its mean free path?`], '', 145.738, [r`$\frac{2V_t\mu}{v_T}$.`, r`$\frac{2V_t\mu}{v_T}$.`]),
    part([r`Berapa **cm²/Vs** mobilitas yang terbaca di kanal 30 nm?`, r`How many **cm²/Vs** does a 30 nm channel seem to have?`], '', 1707.09, [r`$\frac{10\,000}{1+145.7/30}$. Di kanal pendek mobilitas besar nggak lagi berguna.`, r`$\frac{10\,000}{1+145.7/30}$. In a short channel a high mobility no longer helps.`]),
    part([r`30 penghalang dengan $\mathcal T_1=0.9$ di jarak acak, sangat dingin. Berapa kali transmisi khasnya ($e^{\langle\ln\mathcal T\rangle}$) **lebih kecil** dari ramalan yang menjumlahkan peluang?`, r`30 barriers with $\mathcal T_1=0.9$ at random distances, very cold. By what factor is the typical transmission ($e^{\langle\ln\mathcal T\rangle}$) **below** the prediction from adding probabilities?`], '', 1 / (1 + 30 / 9) / 0.9 ** 30, [r`$\frac{0.2308}{0.9^{30}}=\frac{0.2308}{0.0424}$.`, r`$\frac{0.2308}{0.9^{30}}=\frac{0.2308}{0.0424}$.`])),
  exam('na-x-fet', 'na-fet', 50, ['Batas sebuah FET InGaAs', 'The limit of an InGaAs FET'],
    [r`FET InGaAs: $m^*=0.045m_0$, $\mu=4000$ cm²/Vs, $C_{ox}=2.2$ µF/cm² (sudah termasuk kapasitansi kuantum), $V_{GS}-V_T=0.4$ V, 300 K, nondegenerate.`, r`An InGaAs FET: $m^*=0.045m_0$, $\mu=4000$ cm²/Vs, $C_{ox}=2.2$ µF/cm² (quantum capacitance included), $V_{GS}-V_T=0.4$ V, 300 K, nondegenerate.`], {}, CARRY,
    part([r`Kecepatan suntiknya $v_T$?`, r`Its injection velocity $v_T$?`], 'm/s', 253615, [r`$\sqrt{\frac{2kT}{\pi m^*}}$.`, r`$\sqrt{\frac{2kT}{\pi m^*}}$.`]),
    part([r`Berapa **mA/µm** arus jenuh balistiknya?`, r`How many **mA/µm** is its ballistic saturation current?`], '', 2.23181, [r`$C_{ox}(V_{GS}-V_T)v_T$.`, r`$C_{ox}(V_{GS}-V_T)v_T$.`]),
    part([r`Dan di $V_{DS}=50$ mV, berapa **mA/µm**?`, r`And at $V_{DS}=50$ mV, how many **mA/µm**?`], '', 1.66813, [r`$\tanh\frac{50}{51.7}=0.747$. Sudah tiga perempat jenuh.`, r`$\tanh\frac{50}{51.7}=0.747$. Three quarters saturated already.`]),
    part([r`Berapa **Ω·µm** hambatan nyala terkecilnya?`, r`How many **Ω·µm** is its least on-resistance?`], '', 23.165, [r`$\frac{2V_t}{2.232\ \text{mA/µm}}$.`, r`$\frac{2V_t}{2.232\ \text{mA/µm}}$.`]),
    part([r`Dengan daerah kritis $\ell=15$ nm, berapa **mA/µm** arus jenuh sebenarnya?`, r`With a critical region $\ell=15$ nm, how many **mA/µm** is the true saturation current?`], '', 1.63154, [r`$\lambda=81.5$ nm, $\mathcal T=0.845$, $\frac{\mathcal T}{2-\mathcal T}=0.731$.`, r`$\lambda=81.5$ nm, $\mathcal T=0.845$, $\frac{\mathcal T}{2-\mathcal T}=0.731$.`]),
    part([r`Saat mati bukitnya 0.35 eV. Pada panjang berapa **nm** penerowongan $e^{-2\kappa L}$ menyamai bocor termal $e^{-0.35/V_t}$?`, r`When off, the hill is 0.35 eV. At which length in **nm** does tunnelling $e^{-2\kappa L}$ equal thermal leakage $e^{-0.35/V_t}$?`], '', 10.5293, [r`$\kappa=\sqrt{\frac{0.045\cdot0.35}{0.0381}}=0.643$ /nm, $L=\frac{13.54}{1.286}$.`, r`$\kappa=\sqrt{\frac{0.045\cdot0.35}{0.0381}}=0.643$ /nm, $L=\frac{13.54}{1.286}$.`])),
];

export const NANO_LIMIT_EXAMS = [
  exam('na-x-skala', 'na-skala', 45, ['Empat generasi', 'Four generations'],
    [r`Sebuah pabrik mengecilkan proses 1.3 kali per generasi. Transistor terbarunya bergerbang ganda: badan silikon 6 nm, oksida 1.2 nm, gerbang 14 nm.`, r`A fab shrinks its process by 1.3 per generation. Its latest transistor has two gates: a 6 nm silicon body, 1.2 nm of oxide, a 14 nm gate.`], {}, [r`$\epsilon_r$: silikon 11.7, oksida 3.9. $V_t=25.85$ mV.`, r`$\epsilon_r$: silicon 11.7, oxide 3.9. $V_t=25.85$ mV.`],
    part([r`Dengan skala Dennard penuh, berapa kali energi per operasi **turun** setelah empat generasi?`, r`With full Dennard scaling, by what factor does energy per operation **fall** after four generations?`], '', 1.3 ** 12, [r`$1.3^{3\cdot4}$.`, r`$1.3^{3\cdot4}$.`]),
    part([r`Kalau tegangannya tetap dan frekuensinya naik 1.3 kali per generasi, berapa kali daya per luasnya naik setelah empat generasi?`, r`If the voltage stays and the frequency rises by 1.3 per generation, by what factor does the power per area rise after four generations?`], '', 1.3 ** 8, [r`$1.3^{2\cdot4}$.`, r`$1.3^{2\cdot4}$.`]),
    part([r`Berapa **nm** panjang alami transistornya?`, r`How many **nm** is the natural length of its transistor?`], '', 3.28634, [r`$\sqrt{\frac{11.7}{2\cdot3.9}\cdot6\cdot1.2}$.`, r`$\sqrt{\frac{11.7}{2\cdot3.9}\cdot6\cdot1.2}$.`]),
    part([r`Berapa persen potensial drain tersisa di tengah kanalnya ($e^{-L/2\Lambda}$)?`, r`What percentage of the drain potential is left in the middle of its channel ($e^{-L/2\Lambda}$)?`], '%', 11.8833, [r`Terlalu banyak: badannya harus lebih tipis.`, r`Too much: the body must get thinner.`]),
    part([r`Setebal berapa **nm** badannya supaya tersisa 5%?`, r`How many **nm** thick may the body be for 5% to remain?`], '', (14 / (2 * log(20))) ** 2 / 1.8, [r`$\Lambda=\frac{14}{2\ln20}=2.34$ nm, $t_s=\frac{\Lambda^2}{1.5\cdot1.2}$.`, r`$\Lambda=\frac{14}{2\ln20}=2.34$ nm, $t_s=\frac{\Lambda^2}{1.5\cdot1.2}$.`]),
    part([r`Transistor lama di chip yang sama punya kanal $18\times18\times8$ nm³ dengan $2.5\cdot10^{18}$ dopan/cm³ yang menyumbang 0.35 V ke $V_T$. Simpangan baku $V_T$-nya?`, r`An old transistor on the same chip has a channel of $18\times18\times8$ nm³ with $2.5\cdot10^{18}$ dopants/cm³ that contribute 0.35 V to $V_T$. The standard deviation of its $V_T$?`], 'V', 0.137493, [r`6.5 atom: $\frac{0.35}{\sqrt{6.48}}$.`, r`6.5 atoms: $\frac{0.35}{\sqrt{6.48}}$.`]),
    part([r`Energi per operasi chip itu $\propto V^2\left(1+1000e^{-V/1.2V_t}\right)$. Catu paling hematnya?`, r`The chip's energy per operation is $\propto V^2\left(1+1000e^{-V/1.2V_t}\right)$. Its thriftiest supply?`], 'V', 0.248397, [r`$2e^x=1000(x-2)$: $x=8.01$.`, r`$2e^x=1000(x-2)$: $x=8.01$.`])),
  exam('na-x-termo', 'na-termo', 45, ['Mendekati batas', 'Approaching the limit'],
    [r`Sebuah chip bekerja di 350 K. Gerbangnya punya beban 0.05 fF dan catu 0.6 V. Jalur jamnya: 2 fF lewat 20 kΩ, dengan bocor 200 MΩ.`, r`A chip runs at 350 K. Its gates have a load of 0.05 fF and a 0.6 V supply. Its clock line: 2 fF through 20 kΩ, with a leakage of 200 MΩ.`], {}, HEAT,
    part([r`Berapa **meV** batas Landauer di chip itu?`, r`How many **meV** is Landauer's limit on that chip?`], '', 20.9058, [r`$kT\ln2$.`, r`$kT\ln2$.`]),
    part([r`Berapa kali $CV^2$ gerbangnya lebih besar?`, r`How many times larger is $CV^2$ of its gates?`], '', 5373.98, [r`$1.8\cdot10^{-17}$ J, 112 eV.`, r`$1.8\cdot10^{-17}$ J, 112 eV.`]),
    part([r`Bit yang 90% pasti nol dihapus. Batas panasnya, dalam **meV**?`, r`A bit that is 90% sure to be zero is erased. The least heat, in **meV**?`], '', 9.80472, [r`$h(0.1)=0.469$ kali jawaban pertama.`, r`$h(0.1)=0.469$ times the first answer.`]),
    part([r`Jalur jam diisi dengan tanjakan 5 ns. Berapa kali lebih sedikit panas di resistornya dibanding saklar mendadak?`, r`The clock line is charged by a 5 ns ramp. How many times less heat goes into the resistor than with a sudden switch?`], '', 63.004, [r`$\frac{T}{2RC}=62.5$ dengan $RC=40$ ps. Transien di awal menambah kurang dari 1%.`, r`$\frac{T}{2RC}=62.5$ with $RC=40$ ps. The transient at the start adds less than 1%.`]),
    part([r`Berapa **ns** tanjakan yang paling hemat kalau bocornya ikut dihitung ($\frac{RC}T+\frac{T}{3R_bC}$)?`, r`How many **ns** is the thriftiest ramp once leakage counts ($\frac{RC}T+\frac{T}{3R_bC}$)?`], '', 6.9282, [r`$C\sqrt{3RR_b}$.`, r`$C\sqrt{3RR_b}$.`]),
    part([r`Bit disimpan setahun ($3.156\cdot10^7$ s) dan mencoba lolos $10^{12}$ kali per detik. Berapa **eV** penghalang yang memberi rata-rata satu kegagalan?`, r`A bit is kept for a year ($3.156\cdot10^7$ s) and tries to escape $10^{12}$ times a second. How many **eV** of barrier give one failure on average?`], '', 1.35417, [r`$kT\ln(3.156\cdot10^{19})=44.9kT$.`, r`$kT\ln(3.156\cdot10^{19})=44.9kT$.`])),
  exam('na-x-pita', 'na-pita', 45, ['Dari rantai ke tabung', 'From chain to tube'],
    [r`Rantai atom berjarak 0.4 nm dengan lompatan $t=0.8$ eV, sebuah rantai dengan lompatan bergantian, dan sebuah tabung nano (10, 5).`, r`A chain of atoms 0.4 nm apart with hopping $t=0.8$ eV, a chain with alternating hoppings, and a (10, 5) nanotube.`], {}, [r`$\frac{\hbar^2}{2m_0}=0.0381$ eV·nm², $h=4.1357$ eV·fs, $\hbar v=0.575$ eV·nm, kisi grafena 0.246 nm.`, r`$\frac{\hbar^2}{2m_0}=0.0381$ eV·nm², $h=4.1357$ eV·fs, $\hbar v=0.575$ eV·nm, graphene lattice 0.246 nm.`],
    part([r`Berapa $m_0$ massa efektif di dasar pita rantai pertama?`, r`How many $m_0$ is the effective mass at the bottom of the first chain's band?`], '', A / (0.8 * 0.16), [r`$\frac{\hbar^2}{2ta^2}$.`, r`$\frac{\hbar^2}{2ta^2}$.`]),
    part([r`Kecepatan tertinggi di pita itu?`, r`The highest velocity in that band?`], 'm/s', ((2 * 0.8 * 0.4) / HBAR) * 1e6, [r`$\frac{2ta}\hbar$ di $ka=\frac\pi2$.`, r`$\frac{2ta}\hbar$ at $ka=\frac\pi2$.`]),
    part([r`Lompatannya sekarang bergantian 1 eV dan 0.7 eV. Berapa **eV** celahnya?`, r`The hoppings now alternate between 1 eV and 0.7 eV. How many **eV** is the gap?`], '', 0.6, [r`$2|t_1-t_2|$.`, r`$2|t_1-t_2|$.`]),
    part([r`Berapa **eV** celah tabung (10, 5)?`, r`How many **eV** is the gap of the (10, 5) tube?`], '', 0.74012, [r`$10-5=5$, bukan kelipatan 3. $d=1.036$ nm.`, r`$10-5=5$ is no multiple of 3. $d=1.036$ nm.`]),
    part([r`Dari semua tabung $(n,0)$ dengan $8\le n\le25$, berapa yang logam?`, r`Of all $(n,0)$ tubes with $8\le n\le25$, how many are metallic?`], '', 6, [r`$n=9,12,15,18,21,24$.`, r`$n=9,12,15,18,21,24$.`], 0),
    part([r`Kisi super berperiode 8 nm di medan $1.5\cdot10^7$ V/m. Berapa **fs** periode osilasi Bloch-nya?`, r`A superlattice of period 8 nm in a field of $1.5\cdot10^7$ V/m. How many **fs** is its Bloch oscillation period?`], '', 34.4642, [r`$\frac{h}{qFa}=\frac{4.1357}{0.12}$.`, r`$\frac{h}{qFa}=\frac{4.1357}{0.12}$.`])),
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
