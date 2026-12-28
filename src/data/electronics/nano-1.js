// Nanoelectronics, part 1: wave packets, wells, tunnelling, Fermi statistics, density of states. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const NANO_WAVES = [
lesson('na-paket', 'na-gelombang', 'Elektron sebagai paket gelombang ¦ The electron as a wave packet', 'Bab ini menjelaskan bagaimana gelombang elektron bergerak di dalam kristal, dari mana massa efektif berasal, dan mengapa sebuah paket gelombang selalu melebar. ¦ This chapter explains how the wave of an electron moves inside a crystal, where the effective mass comes from, and why a wave packet always spreads.', String.raw`
. Di transistor tahun 1990-an, panjang kanalnya ratusan nanometer, dan elektron boleh dibayangkan sebagai bola kecil yang bergerak di dalamnya. Di kanal sepanjang 20 nm gambaran itu tidak cukup lagi. Panjang gelombang elektronnya sudah sebanding dengan ukuran transistornya. ¦ In a transistor of the 1990s the channel was hundreds of nanometres long, and an electron could be pictured as a small ball moving through it. In a 20 nm channel that picture is no longer enough. The wavelength of the electron is already comparable to the size of the transistor.
. Bab ini memakai beberapa hal dari [fisika kuantum](#/quantum/lessons/ku-paket). Sebuah elektron digambarkan oleh **fungsi gelombang** $\psi(x,t)$, dan $|\psi|^2$ adalah rapat peluang menemukan elektron itu di $x$. Gelombang $e^{i(kx-\omega t)}$ dengan bilangan gelombang $k=\frac{2\pi}\lambda$ dan frekuensi sudut $\omega$ punya momentum $\hbar k$ dan energi $\hbar\omega$. $\hbar$ adalah konstanta Planck dibagi $2\pi$. ¦ This chapter uses a few facts from [quantum physics](#/quantum/lessons/ku-paket). An electron is described by a **wave function** $\psi(x,t)$, and $|\psi|^2$ is the probability density of finding it at $x$. A wave $e^{i(kx-\omega t)}$ with wave number $k=\frac{2\pi}\lambda$ and angular frequency $\omega$ has momentum $\hbar k$ and energy $\hbar\omega$. $\hbar$ is Planck's constant divided by $2\pi$.
: Paket gelombang ¦ Wave packet :: jumlah banyak gelombang dengan $k$ yang berdekatan, yang saling menguatkan hanya di satu daerah kecil. Paket seperti ini menggambarkan elektron yang letaknya kira-kira diketahui. ¦ a sum of many waves with nearby $k$ that reinforce one another only in one small region. Such a packet describes an electron whose position is roughly known.
: Pita energi $E(k)$ ¦ Energy band $E(k)$ :: energi yang boleh dimiliki elektron di dalam kristal untuk setiap $k$. Di ruang hampa $E=\frac{\hbar^2k^2}{2m_0}$, dengan $m_0$ massa elektron bebas. Di dalam kristal atom-atomnya mengubah bentuk ini. ¦ the energy an electron may have inside a crystal for each $k$. In vacuum $E=\frac{\hbar^2k^2}{2m_0}$, with $m_0$ the free electron mass. In a crystal the atoms change this shape.
: Massa efektif $m^*$ ¦ Effective mass $m^*$ :: massa yang membuat rumus $E = \frac{\hbar^2k^2}{2m^*}$ cocok dengan pita di dekat titik terendahnya. ¦ the mass that makes the formula $E = \frac{\hbar^2k^2}{2m^*}$ fit the band near its lowest point.
. Dua angka dipakai di seluruh kuliah ini: $\frac{\hbar^2}{2m_0} = 0.0381$ eV·nm², dan energi panas $kT = 25.85$ meV pada 300 K. Di $kT$, huruf $k$ adalah konstanta Boltzmann, bukan bilangan gelombang. ¦ Two numbers are used throughout this course: $\frac{\hbar^2}{2m_0} = 0.0381$ eV·nm², and the thermal energy $kT = 25.85$ meV at 300 K. In $kT$, the letter $k$ is Boltzmann's constant, not the wave number.
# Kecepatan dan massa ¦ Velocity and mass
{! Puncak paket gelombang bergerak dengan kecepatan $v = \frac1\hbar\frac{dE}{dk}$. Di bawah gaya luar $F$ berlaku $\hbar\frac{dk}{dt} = F$, sehingga $\frac{1}{m^*} = \frac{1}{\hbar^2}\frac{d^2E}{dk^2}$. ¦ The peak of a wave packet moves with velocity $v = \frac1\hbar\frac{dE}{dk}$. Under an external force $F$ it obeys $\hbar\frac{dk}{dt} = F$, so $\frac{1}{m^*} = \frac{1}{\hbar^2}\frac{d^2E}{dk^2}$.
. **Asumsi:** paketnya hanya memuat $k$ yang berdekatan, sehingga jauh lebih lebar daripada satu sel kristal, dan gayanya berubah pelan. ¦ **Assumption:** the packet contains only nearby values of $k$, so it is much wider than one crystal cell, and the force varies slowly.
. **Langkah 1: letak puncaknya.** Paketnya $\psi = \int A(k)e^{i(kx - E(k)t/\hbar)}dk$, dengan $A(k)$ amplitudo setiap gelombang. Gelombang-gelombang itu saling menguatkan hanya di tempat fasenya tidak berubah dengan $k$: $x - \frac{t}{\hbar}\frac{dE}{dk} = 0$. Titik ini bergerak dengan kecepatan $\frac1\hbar\frac{dE}{dk}$. ¦ **Step 1: the position of the peak.** The packet is $\psi = \int A(k)e^{i(kx - E(k)t/\hbar)}dk$, with $A(k)$ the amplitude of each wave. The waves reinforce one another only where their phase does not change with $k$: $x - \frac{t}{\hbar}\frac{dE}{dk} = 0$. This point moves with velocity $\frac1\hbar\frac{dE}{dk}$.
. **Langkah 2: pengaruh gaya.** Daya yang diberikan gaya adalah $Fv = \frac{dE}{dt} = \frac{dE}{dk}\frac{dk}{dt} = \hbar v\frac{dk}{dt}$. Bagi dengan $v$ untuk memperoleh $F=\hbar\frac{dk}{dt}$. ¦ **Step 2: the effect of a force.** The power delivered by the force is $Fv = \frac{dE}{dt} = \frac{dE}{dk}\frac{dk}{dt} = \hbar v\frac{dk}{dt}$. Divide by $v$ to obtain $F=\hbar\frac{dk}{dt}$.
. **Langkah 3: percepatannya.** Turunkan $v$ terhadap waktu dan bandingkan dengan hukum Newton $\frac{dv}{dt}=\frac F{m^*}$: ¦ **Step 3: the acceleration.** Differentiate $v$ with respect to time and compare with Newton's law $\frac{dv}{dt}=\frac F{m^*}$:
= \frac{dv}{dt} = \frac1\hbar\frac{d^2E}{dk^2}\frac{dk}{dt} = \frac{1}{\hbar^2}\frac{d^2E}{dk^2}F \qquad\blacksquare
. **Artinya.** Kecepatan elektron adalah kemiringan pitanya, dan massanya ditentukan oleh kelengkungan pitanya. Pengaruh jutaan atom kristal terkumpul dalam satu angka. Nilainya $0.067m_0$ di GaAs (galium arsenida), dan $0.19m_0$ untuk gerak melintang di silikon. ¦ **What it means.** The velocity of the electron is the slope of its band, and its mass is set by the curvature of the band. The influence of millions of crystal atoms is collected in one number. It is $0.067m_0$ in GaAs (gallium arsenide), and $0.19m_0$ for transverse motion in silicon.
. **Batas berlakunya:** jauh dari titik terendah pita, kelengkungannya berubah dan bahkan bisa negatif. Satu nilai $m^*$ lalu tidak cukup lagi. ¦ **Where it stops:** far from the lowest point of the band the curvature changes and can even be negative. A single value of $m^*$ is then no longer enough.
}
# Paket yang melebar ¦ The packet that spreads
. Sebuah paket memuat banyak nilai $k$, dan setiap $k$ bergerak dengan kecepatannya sendiri. Bagian yang cepat makin jauh di depan, sehingga paketnya melebar seiring waktu. Ukuran lebarnya adalah **simpangan baku** $\sigma$ dari $|\psi|^2$. ¦ A packet contains many values of $k$, and each $k$ moves with its own velocity. The fast parts get further and further ahead, so the packet widens with time. Its width is measured by the **standard deviation** $\sigma$ of $|\psi|^2$.
{! Paket Gauss dengan simpangan baku awal $\sigma_0$ melebar menjadi $\sigma(t) = \sigma_0\sqrt{1 + \left(\frac{\hbar t}{2m^*\sigma_0^2}\right)^2}$. ¦ A Gaussian packet with initial standard deviation $\sigma_0$ spreads to $\sigma(t) = \sigma_0\sqrt{1 + \left(\frac{\hbar t}{2m^*\sigma_0^2}\right)^2}$.
. **Asumsi:** pitanya parabola, tidak ada gaya, dan paket awalnya punya ketidakpastian terkecil yang diizinkan mekanika kuantum, $\sigma_x\sigma_k = \frac12$. ¦ **Assumption:** the band is parabolic, there is no force, and the initial packet has the smallest uncertainty that quantum mechanics allows, $\sigma_x\sigma_k = \frac12$.
. **Langkah 1: gerak setiap bagian.** Tanpa gaya, letaknya $x(t) = x_0 + \frac{\hbar k}{m^*}t$. Hubungan ini juga berlaku untuk operator letak dan momentum di mekanika kuantum. ¦ **Step 1: the motion of each part.** Without a force, the position is $x(t) = x_0 + \frac{\hbar k}{m^*}t$. This relation also holds for the position and momentum operators of quantum mechanics.
. **Langkah 2: jumlahkan variansinya.** Variansi adalah kuadrat simpangan baku. Untuk paket Gauss yang real, $x_0$ dan $k$ tidak berkorelasi, sehingga $\sigma^2=\sigma_0^2 + \left(\frac{\hbar t}{m^*}\right)^2\sigma_k^2$. ¦ **Step 2: add the variances.** A variance is the square of a standard deviation. For a real Gaussian packet $x_0$ and $k$ are uncorrelated, so $\sigma^2=\sigma_0^2 + \left(\frac{\hbar t}{m^*}\right)^2\sigma_k^2$.
. **Langkah 3: masukkan $\sigma_k = \frac{1}{2\sigma_0}$.** $\blacksquare$ ¦ **Step 3: insert $\sigma_k = \frac{1}{2\sigma_0}$.** $\blacksquare$
. **Artinya.** Makin sempit paket awalnya, makin lebar sebaran kecepatannya, dan makin cepat ia melebar. Ukuran elektron tidak bisa dijaga tetap kecil. ¦ **What it means.** The narrower the packet starts, the wider its spread of velocities, and the faster it widens. The size of an electron cannot be kept small.
. **Batas berlakunya:** di bahan sungguhan elektron bertumbukan dengan getaran kristal. Setiap tumbukan memutus fase gelombangnya, sehingga pelebarannya tidak berlanjut tanpa batas. ¦ **Where it stops:** in a real material the electron collides with crystal vibrations. Each collision breaks the phase of its wave, so the spreading does not go on without limit.
}
{= Sebuah elektron di GaAs ($m^* = 0.067m_0$) dengan energi 0.1 eV melewati kanal 20 nm. Berapa lama, dan selebar apa paket yang awalnya punya $\sigma_0 = 5$ nm? ¦ An electron in GaAs ($m^* = 0.067m_0$) with an energy of 0.1 eV crosses a 20 nm channel. How long does it take, and how wide does a packet that starts with $\sigma_0 = 5$ nm become?
. **Waktunya.** $v = \sqrt{\frac{2E}{m^*}} = 7.25\cdot10^5$ m/s, sehingga 27.6 fs. ¦ **The time.** $v = \sqrt{\frac{2E}{m^*}} = 7.25\cdot10^5$ m/s, so 27.6 fs.
. **Lebarnya.** $\frac{\hbar t}{2m^*\sigma_0^2} = 0.954$, sehingga $\sigma = 6.9$ nm. ¦ **The width.** $\frac{\hbar t}{2m^*\sigma_0^2} = 0.954$, so $\sigma = 6.9$ nm.
. **Artinya.** Saat tiba, paket itu sudah tersebar di hampir seluruh panjang kanalnya. ¦ **What it means.** On arrival the packet is spread over almost the whole length of the channel.
}
{= Berapa panjang gelombang elektron di GaAs yang energinya $kT$ pada 300 K? ¦ What is the wavelength of an electron in GaAs whose energy is $kT$ at 300 K?
. **Hitungannya.** Dari $E=\frac{\hbar^2k^2}{2m^*}$, $\lambda = \frac{2\pi}{k} = 2\pi\sqrt{\frac{0.0381}{0.067\cdot0.02585}} = 29$ nm. Di ruang hampa nilainya 7.6 nm. ¦ **The calculation.** From $E=\frac{\hbar^2k^2}{2m^*}$, $\lambda = \frac{2\pi}{k} = 2\pi\sqrt{\frac{0.0381}{0.067\cdot0.02585}} = 29$ nm. In vacuum it is 7.6 nm.
. **Artinya.** Massa efektif yang kecil membuat gelombangnya panjang, sehingga efek kuantum terlihat pada ukuran yang bisa dibuat di pabrik. ¦ **What it means.** A small effective mass makes the wave long, so quantum effects show at sizes that a factory can make.
}
& na-paket Sebuah paket yang bergerak dan melebar di GaAs. Geser waktunya. ¦ A packet that moves and spreads in GaAs. Slide the time.
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Kecepatan ¦ Velocity | $v=\frac1\hbar\frac{dE}{dk}$ |
| Hukum gerak ¦ Law of motion | $\hbar\frac{dk}{dt}=F$ |
| Massa efektif ¦ Effective mass | $\frac1{m^*}=\frac1{\hbar^2}\frac{d^2E}{dk^2}$ |
| Lebar paket ¦ Packet width | $\sigma_0\sqrt{1 + \left(\frac{\hbar t}{2m^*\sigma_0^2}\right)^2}$ |
# Tantangan ¦ Challenges
{ Kita ingin elektron tiba setelah waktu $t$ dengan paket yang sesempit mungkin. Buktikan bahwa lebar awal yang terbaik $\sigma_0 = \sqrt{\frac{\hbar t}{2m^*}}$, dan bahwa lebar akhirnya $\sqrt2\sigma_0$. Hitung untuk GaAs dan 100 fs. ¦ We want an electron to arrive after time $t$ in as narrow a packet as possible. Prove that the best initial width is $\sigma_0 = \sqrt{\frac{\hbar t}{2m^*}}$, and that the final width is $\sqrt2\sigma_0$. Evaluate it for GaAs and 100 fs.
. **Langkah 1: lebar akhirnya.** $\sigma^2 = \sigma_0^2 + \frac{a^2}{\sigma_0^2}$, dengan $a = \frac{\hbar t}{2m^*}$. ¦ **Step 1: the final width.** $\sigma^2 = \sigma_0^2 + \frac{a^2}{\sigma_0^2}$, with $a = \frac{\hbar t}{2m^*}$.
. **Langkah 2: nilai terkecilnya.** Rata-rata aritmetik paling sedikit sama dengan rata-rata geometrik, sehingga $\sigma^2\ge 2a$. Kesamaan terjadi di $\sigma_0^2 = a$, dan di sana $\sigma=\sqrt2\sigma_0$. $\blacksquare$ ¦ **Step 2: its smallest value.** An arithmetic mean is at least the geometric mean, so $\sigma^2\ge 2a$. Equality holds at $\sigma_0^2 = a$, where $\sigma=\sqrt2\sigma_0$. $\blacksquare$
. **Langkah 3: angkanya.** Paket 9.3 nm menjadi 13.1 nm. ¦ **Step 3: the numbers.** A packet of 9.3 nm becomes 13.1 nm.
}
{ Di InAs (indium arsenida) pitanya bukan parabola, melainkan $E(1+\alpha E) = \frac{\hbar^2k^2}{2m^*}$ dengan tetapan $\alpha$. Buktikan bahwa $v = \frac{\hbar k}{m^*(1+2\alpha E)}$, dan bahwa kecepatannya tidak pernah melebihi $\frac{1}{\sqrt{2\alpha m^*}}$. ¦ In InAs (indium arsenide) the band is not a parabola, but $E(1+\alpha E) = \frac{\hbar^2k^2}{2m^*}$ with a constant $\alpha$. Prove that $v = \frac{\hbar k}{m^*(1+2\alpha E)}$, and that the velocity never exceeds $\frac{1}{\sqrt{2\alpha m^*}}$.
. **Langkah 1: turunkan terhadap $k$.** $(1+2\alpha E)\frac{dE}{dk} = \frac{\hbar^2k}{m^*}$. Bagi dengan $\hbar(1+2\alpha E)$ untuk memperoleh $v$. ¦ **Step 1: differentiate with respect to $k$.** $(1+2\alpha E)\frac{dE}{dk} = \frac{\hbar^2k}{m^*}$. Divide by $\hbar(1+2\alpha E)$ to obtain $v$.
. **Langkah 2: kuadratkan.** $v^2 = \frac{2E(1+\alpha E)}{m^*(1+2\alpha E)^2} = \frac{1}{2\alpha m^*}\left[1 - \frac{1}{(1+2\alpha E)^2}\right]$. Isi kurungnya selalu di bawah 1. $\blacksquare$ ¦ **Step 2: square it.** $v^2 = \frac{2E(1+\alpha E)}{m^*(1+2\alpha E)^2} = \frac{1}{2\alpha m^*}\left[1 - \frac{1}{(1+2\alpha E)^2}\right]$. The bracket is always below 1. $\blacksquare$
. **Artinya.** Bentuknya sama persis dengan teori relativitas khusus, dengan $\frac{1}{2\alpha}$ sebagai energi diam dan kecepatan terbesar itu sebagai kecepatan cahaya. ¦ **What it means.** The form is exactly that of special relativity, with $\frac{1}{2\alpha}$ as the rest energy and that greatest velocity as the speed of light.
}
{ Sebuah aturan praktis mengatakan bahwa efek kurungan terlihat kalau lebar kotaknya kurang dari setengah panjang gelombang elektron berenergi $kT$. Buktikan bahwa pada batas itu tingkat energi terendah kotaknya tepat $kT$. Hitung ukurannya untuk silikon ($0.19m_0$) dan untuk logam ($m_0$, dengan elektron berenergi 7 eV yang menentukan). ¦ A rule of thumb says that confinement shows when the width of a box is less than half the wavelength of an electron with energy $kT$. Prove that at this limit the lowest energy level of the box is exactly $kT$. Compute the size for silicon ($0.19m_0$) and for a metal ($m_0$, where electrons with an energy of 7 eV matter).
. **Langkah 1.** Di tingkat terendah tepat setengah gelombang muat di dalam kotak. Dengan $w = \frac\lambda2$, $k_1 = \frac\pi w = \frac{2\pi}\lambda$, yaitu bilangan gelombang elektron berenergi $kT$ tadi. Jadi $E_1 = kT$. $\blacksquare$ ¦ **Step 1.** At the lowest level exactly half a wave fits in the box. With $w = \frac\lambda2$, $k_1 = \frac\pi w = \frac{2\pi}\lambda$, which is the wave number of that electron with energy $kT$. So $E_1 = kT$. $\blacksquare$
. **Langkah 2: angkanya.** Untuk silikon $\lambda = 17.5$ nm, sehingga batasnya 8.7 nm. Untuk logam $\lambda = 0.46$ nm. ¦ **Step 2: the numbers.** For silicon $\lambda = 17.5$ nm, so the limit is 8.7 nm. For the metal $\lambda = 0.46$ nm.
. **Artinya.** Kawat logam setebal 5 nm hampir tidak merasakan kurungan, sedangkan lapisan silikon setebal itu merasakannya dengan jelas. ¦ **What it means.** A metal wire 5 nm thick hardly feels confinement, while a silicon layer of that thickness clearly does.
}
? Di suatu nilai $k$, kurva $E(k)$ mendatar. Berapa kecepatan elektron di sana? ¦ At some value of $k$ the curve $E(k)$ is flat. What is the velocity of an electron there?
+ Nol ¦ Zero
- Nilai yang terbesar ¦ The largest value
- $\frac{\hbar k}{m_0}$
- Tak hingga ¦ Infinite
^ Kecepatannya sebanding dengan kemiringan pita. ¦ The velocity is proportional to the slope of the band.
? Apa artinya kalau sebuah pita melengkung tajam di titik terendahnya? ¦ What does it mean if a band curves sharply at its lowest point?
+ Massa efektifnya kecil ¦ The effective mass is small
- Massa efektifnya besar ¦ The effective mass is large
- Kecepatannya nol di semua $k$ ¦ The velocity is zero for every $k$
- Bahannya isolator ¦ The material is an insulator
^ $\frac1{m^*}$ sebanding dengan kelengkungan pitanya. ¦ $\frac1{m^*}$ is proportional to the curvature of the band.
? Lebar awal $\sigma_0$ sebuah paket dibuat setengahnya. Bagaimana lebarnya setelah waktu yang lama? ¦ The initial width $\sigma_0$ of a packet is halved. How wide is it after a long time?
+ Dua kali lebih lebar ¦ Twice as wide
- Setengah lebarnya ¦ Half as wide
- Tidak berubah ¦ Unchanged
- Empat kali lebih lebar ¦ Four times as wide
^ Untuk waktu yang lama $\sigma \to \frac{\hbar t}{2m^*\sigma_0}$. ¦ After a long time $\sigma \to \frac{\hbar t}{2m^*\sigma_0}$.
? Dua elektron punya massa efektif $0.5m_0$ dan $0.1m_0$, dengan lebar paket awal yang sama. Mana yang melebar lebih cepat? ¦ Two electrons have effective masses $0.5m_0$ and $0.1m_0$, with equal initial packet widths. Which spreads faster?
+ Yang bermassa $0.1m_0$ ¦ The one of mass $0.1m_0$
- Yang bermassa $0.5m_0$ ¦ The one of mass $0.5m_0$
- Keduanya sama cepat ¦ Both equally fast
- Tidak ada yang melebar ¦ Neither spreads
^ Pelebarannya bergantung pada $\frac{\hbar}{m^*}$. ¦ The spreading depends on $\frac{\hbar}{m^*}$.
? Gaya apa yang dimasukkan ke $\hbar\frac{dk}{dt} = F$? ¦ Which force enters $\hbar\frac{dk}{dt} = F$?
+ Hanya gaya luar, misalnya dari medan listrik ¦ Only the external force, for example from an electric field
- Hanya gaya dari atom-atom kristal ¦ Only the force of the crystal atoms
- Jumlah kedua gaya itu ¦ The sum of both forces
- Hanya gaya gesek ¦ Only friction
^ Pengaruh atom kristal sudah termasuk di dalam $E(k)$. ¦ The influence of the crystal atoms is already contained in $E(k)$.
? Energi sebuah elektron di pita parabola digandakan. Apa yang terjadi pada kecepatannya? ¦ The energy of an electron in a parabolic band is doubled. What happens to its velocity?
+ Naik $\sqrt2$ kali ¦ It rises by a factor $\sqrt2$
- Naik 2 kali ¦ It rises by a factor 2
- Naik 4 kali ¦ It rises by a factor 4
- Tetap ¦ It is unchanged
^ $v = \sqrt{2E/m^*}$. ¦ $v = \sqrt{2E/m^*}$.
`),

lesson('na-sumur', 'na-gelombang', 'Sumur kuantum di divais ¦ Quantum wells in devices', 'Bab ini menghitung tingkat energi elektron di lapisan yang sangat tipis, dan akibatnya untuk laser dan untuk MOSFET. ¦ This chapter computes the energy levels of electrons in very thin layers, and what they mean for lasers and for MOSFETs.', String.raw`
. Pabrik bisa menumbuhkan lapisan kristal setebal beberapa nanometer saja. Kalau lapisan GaAs dijepit di antara dua lapisan AlGaAs, yang celah pitanya lebih besar, elektron di dalam GaAs memerlukan energi tambahan untuk keluar. Elektron itu terkurung. ¦ A factory can grow crystal layers only a few nanometres thick. If a GaAs layer is sandwiched between two layers of AlGaAs, whose band gap is larger, the electrons in the GaAs need extra energy to get out. They are confined.
: Sumur kuantum ¦ Quantum well :: lapisan yang begitu tipis sehingga elektron terkurung ke satu arah, sedangkan ke dua arah lainnya elektron bebas bergerak. ¦ a layer so thin that electrons are confined in one direction, while in the other two directions they move freely.
. Di bab [sebelumnya](#/electronics/lessons/na-paket) kita melihat bahwa panjang gelombang elektron di GaAs pada suhu ruang sekitar 29 nm. Di lapisan 10 nm gelombang itu tidak lagi bebas memilih panjangnya. Apa akibatnya untuk energinya? ¦ The [previous chapter](#/electronics/lessons/na-paket) showed that the wavelength of an electron in GaAs at room temperature is about 29 nm. In a 10 nm layer the wave can no longer choose its length freely. What does that do to its energy?
# Tingkat energi di dalam sumur ¦ Energy levels inside a well
: Subpita ¦ Subband :: semua keadaan elektron dengan tingkat kurungan yang sama tetapi dengan gerak bebas yang berbeda di sepanjang lapisan. ¦ all electron states with the same confinement level but different free motion along the layer.
{! Sumur dengan dinding tak hingga tinggi dan lebar $w$ punya tingkat $E_n = \frac{\hbar^2\pi^2n^2}{2m^*w^2}$ dengan $n=1,2,3,\dots$ Energi totalnya $E = E_n + \frac{\hbar^2(k_x^2+k_y^2)}{2m^*}$, sehingga setiap tingkat adalah dasar sebuah **subpita** dua dimensi. ¦ A well with infinitely high walls and width $w$ has levels $E_n = \frac{\hbar^2\pi^2n^2}{2m^*w^2}$ with $n=1,2,3,\dots$ The total energy is $E = E_n + \frac{\hbar^2(k_x^2+k_y^2)}{2m^*}$, so every level is the bottom of a two-dimensional **subband**.
. **Asumsi:** dindingnya tak hingga tinggi, dan massa efektifnya sama ke semua arah. ¦ **Assumption:** the walls are infinitely high, and the effective mass is the same in all directions.
. **Langkah 1: pisahkan arahnya.** Potensialnya hanya bergantung pada $z$, arah tegak lurus lapisan. Persamaan Schrödinger-nya lalu terpisah, dan penyelesaiannya $\psi = \chi(z)e^{i(k_xx+k_yy)}$. Energi ketiga arah dijumlahkan. ¦ **Step 1: separate the directions.** The potential depends only on $z$, the direction across the layer. Schrödinger's equation then separates, with solutions $\psi = \chi(z)e^{i(k_xx+k_yy)}$. The energies of the three directions add.
. **Langkah 2: syarat di dinding.** Elektron tidak bisa berada di dalam dinding yang tak hingga tinggi, sehingga $\chi$ harus nol di kedua dinding. Jadi tepat $n$ setengah gelombang harus muat: $w = n\frac\lambda2$, atau $k_z = \frac{n\pi}w$. Masukkan ke $E=\frac{\hbar^2k_z^2}{2m^*}$. $\blacksquare$ ¦ **Step 2: the condition at the walls.** The electron cannot be inside an infinitely high wall, so $\chi$ must vanish at both walls. So exactly $n$ half waves must fit: $w = n\frac\lambda2$, or $k_z = \frac{n\pi}w$. Insert this in $E=\frac{\hbar^2k_z^2}{2m^*}$. $\blacksquare$
. **Artinya.** Energi elektron tidak bisa nol di dalam sumur. Makin tipis lapisannya, makin tinggi tingkat terendahnya, dan makin besar jarak antar tingkatnya. ¦ **What it means.** The energy of an electron in the well cannot be zero. The thinner the layer, the higher its lowest level, and the further apart its levels.
. **Batas berlakunya:** dinding AlGaAs yang sebenarnya hanya sekitar 0.3 eV. Gelombangnya merembes sedikit ke dalam dinding, sehingga semua tingkatnya lebih rendah daripada rumus ini. ¦ **Where it stops:** the real AlGaAs walls are only about 0.3 eV high. The wave leaks slightly into the walls, so every level is lower than this formula says.
}
. Dengan dinding yang tingginya terbatas, hanya sejumlah tingkat yang muat di bawah puncak dindingnya. Sebuah keadaan yang energinya di bawah puncak dinding disebut **terikat**. ¦ With walls of finite height, only a certain number of levels fit below the top of the wall. A state whose energy lies below the top of the wall is called **bound**.
{! Sumur dengan kedalaman $V$ di kedua sisinya punya $N = \left\lceil\frac{w\sqrt{2m^*V}}{\pi\hbar}\right\rceil$ tingkat terikat, jadi **selalu paling sedikit satu**. Lambang $\lceil\cdot\rceil$ berarti dibulatkan ke atas. ¦ A well of depth $V$ on both sides has $N = \left\lceil\frac{w\sqrt{2m^*V}}{\pi\hbar}\right\rceil$ bound levels, so **always at least one**. The symbol $\lceil\cdot\rceil$ means rounded up.
. **Asumsi:** massa efektifnya sama di dalam sumur dan di dinding, dan potensialnya berbentuk kotak yang simetris. ¦ **Assumption:** the effective mass is the same in the well and in the walls, and the potential is a symmetric square box.
. **Langkah 1: sambungkan gelombangnya.** Di dalam dinding $\psi$ meluruh eksponensial. $\psi$ dan turunannya harus tersambung di setiap tepi. Sebut $\theta = \frac{kw}2$ dan $\theta_0 = \frac w2\frac{\sqrt{2m^*V}}\hbar$. Untuk gelombang yang genap syaratnya $\tan\theta = \sqrt{\frac{\theta_0^2}{\theta^2}-1}$. Untuk gelombang yang ganjil, $-\cot\theta$ harus sama dengan ruas kanan itu. ¦ **Step 1: join the waves.** Inside the walls $\psi$ decays exponentially. $\psi$ and its derivative must match at each edge. Call $\theta = \frac{kw}2$ and $\theta_0 = \frac w2\frac{\sqrt{2m^*V}}\hbar$. For even waves the condition is $\tan\theta = \sqrt{\frac{\theta_0^2}{\theta^2}-1}$. For odd waves, $-\cot\theta$ must equal that right-hand side.
. **Langkah 2: hitung perpotongannya.** Ruas kanan turun terus dari $\infty$ sampai 0 di $\theta_0$. Ruas kiri naik dari 0 ke $\infty$ di setiap selang $\left[(j-1)\frac\pi2, j\frac\pi2\right)$. Jadi setiap selang yang dimulai sebelum $\theta_0$ memberi tepat satu perpotongan, dan banyaknya $\left\lceil\frac{2\theta_0}\pi\right\rceil$. $\blacksquare$ ¦ **Step 2: count the crossings.** The right side falls steadily from $\infty$ to 0 at $\theta_0$. The left side rises from 0 to $\infty$ in every interval $\left[(j-1)\frac\pi2, j\frac\pi2\right)$. So every interval that starts before $\theta_0$ gives exactly one crossing, and their number is $\left\lceil\frac{2\theta_0}\pi\right\rceil$. $\blacksquare$
. **Artinya.** Sumur yang dangkal atau tipis sekalipun tetap mengikat satu elektron, walaupun dengan energi ikat yang kecil. ¦ **What it means.** Even a shallow or thin well still binds an electron, though with a small binding energy.
. **Batas berlakunya:** kalau satu dindingnya lebih rendah daripada yang lain (sumur asimetris), sumur yang terlalu tipis bisa tidak punya tingkat terikat sama sekali. ¦ **Where it stops:** if one wall is lower than the other (an asymmetric well), a well that is too thin may have no bound level at all.
}
{= Sebuah sumur GaAs lebarnya 10 nm. Dengan dinding tak hingga, berapa $E_1$, dan berapa panjang gelombang cahaya yang diserap saat elektron naik dari $E_1$ ke $E_2$? Kalau dindingnya 0.3 eV, berapa tingkat terikatnya? ¦ A GaAs well is 10 nm wide. With infinite walls, what is $E_1$, and which wavelength of light is absorbed when an electron rises from $E_1$ to $E_2$? If the walls are 0.3 eV high, how many bound levels are there?
. **Tingkat pertama.** $\pi^2\cdot0.0381=0.376$ eV·nm², sehingga $E_1 = \frac{0.376}{0.067\cdot100}$ eV, yaitu 56 meV. ¦ **The first level.** $\pi^2\cdot0.0381=0.376$ eV·nm², so $E_1 = \frac{0.376}{0.067\cdot100}$ eV, which is 56 meV.
. **Cahayanya.** Selisihnya $E_2-E_1=3E_1 = 168$ meV. Panjang gelombangnya, dalam µm, 1.24 dibagi energi dalam eV: 7.4 µm. ¦ **The light.** The difference is $E_2-E_1=3E_1 = 168$ meV. The wavelength, in µm, is 1.24 divided by the energy in eV: 7.4 µm.
. **Artinya.** Ini inframerah panas. Laser kaskade kuantum dan kamera termal memakai lompatan seperti ini. ¦ **What it means.** This is thermal infrared. Quantum cascade lasers and thermal cameras use jumps like this.
. **Banyaknya tingkat.** Dengan dinding 0.3 eV hasilnya $\lceil2.31\rceil = 3$. ¦ **The number of levels.** With 0.3 eV walls it is $\lceil2.31\rceil = 3$.
}
& na-sumur Tingkat energi dan gelombangnya di sumur GaAs dengan dinding 0.3 eV. Geser lebarnya, dan perhatikan gelombang yang merembes ke dinding. ¦ Energy levels and their waves in a GaAs well with 0.3 eV walls. Slide the width, and watch the waves leak into the walls.
# Sumur segitiga di MOSFET ¦ The triangular well in a MOSFET
. Di MOSFET, sumur kuantum terbentuk dengan sendirinya. Gerbang menarik elektron ke permukaan silikon dengan medan listrik $F$, sedangkan oksida menahannya. Energi potensialnya naik lurus dengan jarak $z$ dari oksida, $qFz$, sehingga sumurnya berbentuk segitiga. ¦ In a MOSFET a quantum well forms by itself. The gate pulls the electrons to the silicon surface with an electric field $F$, while the oxide stops them. The potential energy rises linearly with the distance $z$ from the oxide, $qFz$, so the well is triangular.
. Persamaan Schrödinger untuk sumur ini diselesaikan oleh fungsi Airy, sebuah fungsi khusus yang nilainya tersedia di tabel. Tingkat terendahnya, dengan 2.338 nol pertama fungsi itu: ¦ Schrödinger's equation for this well is solved by the Airy function, a special function whose values are tabulated. Its lowest level, with 2.338 the first zero of that function, is:
= E_1 = 2.338\left(\frac{\hbar^2q^2F^2}{2m^*}\right)^{1/3}
{= Untuk silikon, massa tegak lurus permukaannya $m^* = 0.916m_0$. Medannya $F = 0.1$ V/nm. Berapa $E_1$, dan apa akibatnya untuk transistornya? ¦ For silicon, the mass perpendicular to the surface is $m^* = 0.916m_0$. The field is $F = 0.1$ V/nm. What is $E_1$, and what does it do to the transistor?
. **Tingkatnya.** $\left(\frac{0.0381}{0.916}\cdot0.01\right)^{1/3}$ eV adalah 74.6 meV, sehingga $E_1 = 175$ meV. ¦ **The level.** $\left(\frac{0.0381}{0.916}\cdot0.01\right)^{1/3}$ eV is 74.6 meV, so $E_1 = 175$ meV.
. **Akibat pertama.** Elektron baru ada di permukaan kalau pitanya ditekuk 175 mV lebih jauh. Tegangan ambangnya karena itu **naik**. ¦ **The first effect.** Electrons appear at the surface only when the band is bent 175 mV further. The threshold voltage therefore **rises**.
. **Akibat kedua.** Jarak rata-rata elektron dari oksida $\frac{2E_1}{3qF} = 1.2$ nm. Lapisan silikon itu menambah hambatan bagi medan gerbang, seolah oksidanya $1.2\cdot\frac{3.9}{11.7}=0.4$ nm lebih tebal. Angka 3.9 dan 11.7 adalah permitivitas relatif SiO₂ dan silikon. ¦ **The second effect.** The mean distance of the electrons from the oxide is $\frac{2E_1}{3qF} = 1.2$ nm. That layer of silicon weakens the gate, as if the oxide were $1.2\cdot\frac{3.9}{11.7}=0.4$ nm thicker. The numbers 3.9 and 11.7 are the relative permittivities of SiO₂ and silicon.
}
# Ringkasan ¦ Summary
| Sumur ¦ Well | Tingkatnya ¦ Its levels |
| Dinding tak hingga ¦ Infinite walls | $E_n=\frac{\hbar^2\pi^2n^2}{2m^*w^2}$ |
| Dinding setinggi $V$ ¦ Walls of height $V$ | $\left\lceil\frac{w\sqrt{2m^*V}}{\pi\hbar}\right\rceil$ tingkat terikat ¦ $\left\lceil\frac{w\sqrt{2m^*V}}{\pi\hbar}\right\rceil$ bound levels |
| Segitiga ¦ Triangular | $E_1=2.338\left(\frac{\hbar^2q^2F^2}{2m^*}\right)^{1/3}$ |
| Gerak di sepanjang lapisan ¦ Motion along the layer | ditambah $\frac{\hbar^2(k_x^2+k_y^2)}{2m^*}$ ¦ adds $\frac{\hbar^2(k_x^2+k_y^2)}{2m^*}$ |
# Tantangan ¦ Challenges
{ Buktikan bahwa jarak rata-rata elektron di sumur segitiga adalah $\langle z\rangle = \frac{2E}{3qF}$ untuk setiap tingkat, dengan mengubah skala gelombangnya, $\psi(z) \to \sqrt s\,\psi(sz)$. ¦ Prove that the mean distance of an electron in a triangular well is $\langle z\rangle = \frac{2E}{3qF}$ for every level, by rescaling its wave, $\psi(z) \to \sqrt s\,\psi(sz)$.
. **Langkah 1: energi setelah diubah skalanya.** Gelombang yang dimampatkan $s$ kali punya energi kinetik $s^2K$ dan energi potensial $\frac Us$, dengan $K$ dan $U$ nilai aslinya. ¦ **Step 1: the energy after rescaling.** A wave compressed by a factor $s$ has kinetic energy $s^2K$ and potential energy $\frac Us$, with $K$ and $U$ the original values.
. **Langkah 2: keadaan stasioner.** Energi sebuah tingkat tidak berubah untuk perubahan gelombang yang kecil. Jadi turunannya terhadap $s$ nol di $s = 1$: $2K = U$. ¦ **Step 2: a stationary state.** The energy of a level does not change for small changes of its wave. So the derivative with respect to $s$ is zero at $s = 1$: $2K = U$.
. **Langkah 3: hasilnya.** Karena $K + U = E$, $U = qF\langle z\rangle = \frac23E$. $\blacksquare$ Hubungan seperti $2K=U$ ini disebut teorema virial. ¦ **Step 3: the result.** Since $K + U = E$, $U = qF\langle z\rangle = \frac23E$. $\blacksquare$ A relation like $2K=U$ is called a virial theorem.
}
{ Lebar sebuah sumur GaAs 10 nm berbeda satu lapis atom, 0.28 nm, dari satu tempat ke tempat lain. Seberapa lebar garis serapan antara $E_1$ dan $E_2$ karenanya? Buktikan bahwa di sumur 5 nm hasilnya delapan kali lebih lebar. ¦ The width of a 10 nm GaAs well varies by one atomic layer, 0.28 nm, from place to place. How wide does the absorption line between $E_1$ and $E_2$ become? Prove that in a 5 nm well it is eight times wider.
. **Langkah 1: turunannya.** Karena $E \propto w^{-2}$, $|dE| = \frac{2E}{w}dw = 2\cdot168\cdot0.028 = 9.4$ meV. ¦ **Step 1: the derivative.** Since $E \propto w^{-2}$, $|dE| = \frac{2E}{w}dw = 2\cdot168\cdot0.028 = 9.4$ meV.
. **Langkah 2: ketergantungannya pada $w$.** $\frac{dE}{dw} \propto w^{-3}$, sehingga setengah lebarnya berarti $2^3=8$ kali. $\blacksquare$ ¦ **Step 2: its dependence on $w$.** $\frac{dE}{dw} \propto w^{-3}$, so half the width means $2^3=8$ times. $\blacksquare$
. **Artinya.** Permukaan yang kasar juga menghamburkan elektron yang bergerak di sepanjang lapisan. Hamburannya sebanding dengan $\left(\frac{dE}{dw}\right)^2$, sehingga mobilitas di kanal setipis 3 nm turun sebagai $w^6$. ¦ **What it means.** A rough surface also scatters electrons that move along the layer. The scattering goes as $\left(\frac{dE}{dw}\right)^2$, so the mobility in 3 nm channels falls as $w^6$.
}
{ Buktikan bahwa sumur yang sangat dangkal ($\theta_0 \ll 1$) mengikat elektron dengan energi hanya $\frac{m^*w^2V^2}{2\hbar^2}$. Berapa nilainya untuk sumur GaAs selebar 2 nm dan sedalam 50 meV? ¦ Prove that a very shallow well ($\theta_0 \ll 1$) binds an electron with an energy of only $\frac{m^*w^2V^2}{2\hbar^2}$. How much is that for a GaAs well 2 nm wide and 50 meV deep?
. **Langkah 1: hampiran untuk sudut kecil.** $\tan\theta \approx \theta$, sehingga syaratnya menjadi $\theta^2 \approx \sqrt{\theta_0^2 - \theta^2}$. Karena $\theta\approx\theta_0$, $\theta_0^2 - \theta^2 \approx \theta_0^4$. ¦ **Step 1: the small-angle approximation.** $\tan\theta \approx \theta$, so the condition becomes $\theta^2 \approx \sqrt{\theta_0^2 - \theta^2}$. Since $\theta\approx\theta_0$, $\theta_0^2 - \theta^2 \approx \theta_0^4$.
. **Langkah 2: energi ikatnya.** Energi ikat adalah jarak dari tingkat itu ke puncak dinding: $V\frac{\theta_0^2-\theta^2}{\theta_0^2} \approx V\theta_0^2 = \frac{m^*w^2V^2}{2\hbar^2}$. $\blacksquare$ ¦ **Step 2: the binding energy.** The binding energy is the distance from the level to the top of the wall: $V\frac{\theta_0^2-\theta^2}{\theta_0^2} \approx V\theta_0^2 = \frac{m^*w^2V^2}{2\hbar^2}$. $\blacksquare$
. **Langkah 3: angkanya.** $\frac{0.067\cdot4\cdot0.0025}{4\cdot0.0381}$ eV, yaitu 4.4 meV. Itu jauh di bawah $kT$ pada suhu ruang, sehingga elektronnya mudah keluar. ¦ **Step 3: the number.** $\frac{0.067\cdot4\cdot0.0025}{4\cdot0.0381}$ eV, which is 4.4 meV. That is far below $kT$ at room temperature, so the electron escapes easily.
}
? Lebar sebuah sumur berdinding tak hingga dibuat setengahnya. Apa yang terjadi pada $E_1$? ¦ The width of a well with infinite walls is halved. What happens to $E_1$?
+ Menjadi 4 kali ¦ It becomes 4 times larger
- Menjadi 2 kali ¦ It becomes 2 times larger
- Menjadi 8 kali ¦ It becomes 8 times larger
- Menjadi setengah ¦ It halves
^ $E_n$ sebanding dengan $w^{-2}$. ¦ $E_n$ is proportional to $w^{-2}$.
? Berapa selisih $E_3 - E_2$ di sumur berdinding tak hingga? ¦ What is the difference $E_3 - E_2$ in a well with infinite walls?
+ $5E_1$
- $3E_1$
- $E_1$
- $9E_1$
^ $E_n=n^2E_1$, sehingga selisihnya $(9 - 4)E_1$. ¦ $E_n=n^2E_1$, so the difference is $(9 - 4)E_1$.
? Ke berapa arah elektron di dalam sumur kuantum bebas bergerak? ¦ In how many directions do electrons in a quantum well move freely?
+ 2
- 1
- 3
- 0
^ Hanya arah tegak lurus lapisan yang terkurung. ¦ Only the direction across the layer is confined.
? Bagaimana tingkat energi di sumur berdinding terbatas dibandingkan dengan dinding tak hingga? ¦ How do the levels in a well with finite walls compare with those for infinite walls?
+ Lebih rendah ¦ They are lower
- Lebih tinggi ¦ They are higher
- Sama ¦ They are the same
- Tidak ada tingkat sama sekali ¦ There are no levels at all
^ Gelombangnya merembes ke dinding, sehingga ruangnya lebih lebar dan energinya lebih rendah. ¦ The wave leaks into the walls, so it has more room and a lower energy.
? Bagaimana pengaruh kurungan kuantum pada tegangan ambang sebuah MOSFET? ¦ How does quantum confinement affect the threshold voltage of a MOSFET?
+ Tegangan ambangnya naik ¦ The threshold voltage rises
- Tegangan ambangnya turun ¦ The threshold voltage falls
- Tegangan ambangnya tetap ¦ The threshold voltage stays the same
- Tegangan ambangnya menjadi nol ¦ The threshold voltage becomes zero
^ Elektron harus mencapai $E_1$, bukan hanya dasar pitanya. ¦ The electrons must reach $E_1$, not just the bottom of the band.
? Medan di sebuah sumur segitiga menjadi 8 kali lebih kuat. Apa yang terjadi pada $E_1$? ¦ The field of a triangular well becomes 8 times stronger. What happens to $E_1$?
+ Menjadi 4 kali ¦ It becomes 4 times larger
- Menjadi 8 kali ¦ It becomes 8 times larger
- Menjadi 2 kali ¦ It becomes 2 times larger
- Menjadi 64 kali ¦ It becomes 64 times larger
^ $E_1\propto F^{2/3}$, dan $8^{2/3}=4$. ¦ $E_1\propto F^{2/3}$, and $8^{2/3}=4$.
`),

lesson('na-terobos', 'na-gelombang', 'Penerowongan di divais ¦ Tunnelling in devices', 'Bab ini menghitung peluang elektron menembus penghalang tipis, lalu memakainya untuk arus bocor gerbang, memori flash, dan mikroskop yang bisa melihat atom. ¦ This chapter computes the probability that an electron passes through a thin barrier, and applies it to gate leakage, flash memory and the microscope that can see atoms.', String.raw`
. Oksida gerbang sebuah MOSFET adalah isolator. Menurut fisika klasik, elektron yang energinya lebih rendah daripada penghalang oksida tidak bisa melewatinya. Kenyataannya, oksida setebal 1 nm bocor dengan arus yang besar. ¦ The gate oxide of a MOSFET is an insulator. In classical physics an electron whose energy is lower than the barrier of the oxide cannot pass it. In reality, an oxide 1 nm thick leaks a large current.
. Penyebabnya adalah sifat gelombang elektron. Di dalam penghalang gelombangnya tidak langsung nol, melainkan meluruh secara eksponensial. Kalau penghalangnya tipis, masih ada sisa gelombang di sisi lainnya, jadi ada peluang elektron muncul di sana. Gejala ini disebut **penerowongan** (tunnelling), dan dasarnya dibahas di [fisika kuantum](#/quantum/lessons/ku-terobos). ¦ The cause is the wave nature of the electron. Inside the barrier its wave is not zero at once, but decays exponentially. If the barrier is thin, some of the wave is left on the other side, so there is a chance that the electron appears there. This is called **tunnelling**, and its basis is in [quantum physics](#/quantum/lessons/ku-terobos).
: Tinggi penghalang $\phi$ ¦ Barrier height $\phi$ :: energi yang masih kurang supaya elektron bisa melewati penghalangnya secara klasik, biasanya dalam eV. ¦ the energy an electron still lacks to pass the barrier classically, usually in eV.
: Laju peluruhan $\kappa$ ¦ Decay rate $\kappa$ :: gelombang di dalam penghalang sebanding dengan $e^{-\kappa x}$, dengan $\kappa = \frac{\sqrt{2m^*\phi}}\hbar = 5.12\sqrt{\frac{m^*}{m_0}\phi_{eV}}$ per nm. ¦ the wave inside the barrier is proportional to $e^{-\kappa x}$, with $\kappa = \frac{\sqrt{2m^*\phi}}\hbar = 5.12\sqrt{\frac{m^*}{m_0}\phi_{eV}}$ per nm.
: Peluang terusan $T$ ¦ Transmission probability $T$ :: peluang sebuah elektron yang datang ke penghalang keluar di sisi lainnya. ¦ the probability that an electron arriving at a barrier leaves on the other side.
# Penghalang kotak ¦ The square barrier
{! Penghalang kotak setinggi $V$ dan setebal $d$ meneruskan $T = \left[1 + \frac{V^2\sinh^2\kappa d}{4E(V-E)}\right]^{-1} \approx \frac{16E(V-E)}{V^2}e^{-2\kappa d}$, dengan $E$ energi elektronnya. ¦ A square barrier of height $V$ and thickness $d$ transmits $T = \left[1 + \frac{V^2\sinh^2\kappa d}{4E(V-E)}\right]^{-1} \approx \frac{16E(V-E)}{V^2}e^{-2\kappa d}$, with $E$ the energy of the electron.
. **Asumsi:** $E < V$, massanya sama di semua tempat, dan geraknya satu dimensi. Di sini $\kappa=\frac{\sqrt{2m^*(V-E)}}\hbar$ dan $k=\frac{\sqrt{2m^*E}}\hbar$. ¦ **Assumption:** $E < V$, the mass is the same everywhere, and the motion is one-dimensional. Here $\kappa=\frac{\sqrt{2m^*(V-E)}}\hbar$ and $k=\frac{\sqrt{2m^*E}}\hbar$.
. **Langkah 1: gelombang di setiap daerah.** Di kiri ada gelombang datang $e^{ikx}$ dan gelombang pantul $re^{-ikx}$. Di kanan hanya ada $te^{ik(x-d)}$. $\psi$ dan turunannya harus tersambung di $x=d$, sehingga di dalam penghalang $\psi = t\left[\cosh\kappa(x-d) + \frac{ik}\kappa\sinh\kappa(x-d)\right]$. ¦ **Step 1: the wave in each region.** On the left there is an incoming wave $e^{ikx}$ and a reflected wave $re^{-ikx}$. On the right there is only $te^{ik(x-d)}$. $\psi$ and its derivative must match at $x=d$, so inside the barrier $\psi = t\left[\cosh\kappa(x-d) + \frac{ik}\kappa\sinh\kappa(x-d)\right]$.
. **Langkah 2: sambungkan di $x=0$.** Di kiri nilainya $1 + r$ dan turunannya $ik(1-r)$. Bagi turunannya dengan $ik$ dan jumlahkan kedua persamaannya supaya $r$ hilang: ¦ **Step 2: match at $x=0$.** On the left the value is $1 + r$ and the derivative $ik(1-r)$. Divide the derivative by $ik$ and add the two equations, so that $r$ drops out:
= \frac2t = 2\cosh\kappa d - i\left(\frac k\kappa - \frac\kappa k\right)\sinh\kappa d
. **Langkah 3: besarnya.** Dengan $\cosh^2=1+\sinh^2$, $\frac{1}{|t|^2} = 1 + \sinh^2\kappa d\left[1 + \frac14\left(\frac k\kappa - \frac\kappa k\right)^2\right] = 1 + \frac{(k^2+\kappa^2)^2}{4k^2\kappa^2}\sinh^2\kappa d$. Masukkan $k^2\propto E$ dan $\kappa^2\propto V-E$. Untuk $\kappa d\gg1$, $\sinh^2\kappa d\approx\frac14e^{2\kappa d}$. $\blacksquare$ ¦ **Step 3: its magnitude.** With $\cosh^2=1+\sinh^2$, $\frac{1}{|t|^2} = 1 + \sinh^2\kappa d\left[1 + \frac14\left(\frac k\kappa - \frac\kappa k\right)^2\right] = 1 + \frac{(k^2+\kappa^2)^2}{4k^2\kappa^2}\sinh^2\kappa d$. Insert $k^2\propto E$ and $\kappa^2\propto V-E$. For $\kappa d\gg1$, $\sinh^2\kappa d\approx\frac14e^{2\kappa d}$. $\blacksquare$
. **Artinya.** Faktor eksponensialnya jauh lebih penting daripada faktor di depannya. Tebal penghalang yang berubah sedikit mengubah arusnya beberapa kali lipat. ¦ **What it means.** The exponential matters far more than the factor in front. A small change in thickness changes the current several times over.
. **Batas berlakunya:** penghalang yang sebenarnya miring karena ada tegangan, dan massanya berbeda di setiap bahan. Faktor depannya lalu hanya kasar. Eksponennya tetap bisa dihitung dengan hampiran WKB, $T \sim e^{-2\int\kappa\,dx}$, yaitu menjumlahkan peluruhan di setiap irisan tipis. ¦ **Where it stops:** a real barrier is tilted by the applied voltage, and the mass differs between materials. The factor in front is then only rough. The exponent can still be computed with the WKB approximation, $T \sim e^{-2\int\kappa\,dx}$, which adds up the decay in every thin slice.
}
{= Untuk SiO₂ (oksida silikon) $\phi = 3.1$ eV dan $m^* = 0.4m_0$. Berapa kali arus bocornya naik kalau oksidanya 0.2 nm lebih tipis? ¦ For SiO₂ (silicon oxide) $\phi = 3.1$ eV and $m^* = 0.4m_0$. By what factor does the leakage current rise if the oxide is 0.2 nm thinner?
. **Laju peluruhannya.** $\kappa = 5.12\sqrt{0.4\cdot3.1} = 5.70$ /nm. ¦ **The decay rate.** $\kappa = 5.12\sqrt{0.4\cdot3.1} = 5.70$ /nm.
. **Kenaikannya.** $e^{2\cdot5.70\cdot0.2} = 9.8$ kali. ¦ **The increase.** $e^{2\cdot5.70\cdot0.2} = 9.8$ times.
. **Artinya.** Arus bocornya naik sekitar sepuluh kali untuk setiap lapis atom yang hilang. Inilah yang menghentikan penipisan oksida pada sekitar 1.2 nm di tahun 2005. ¦ **What it means.** The leakage rises about tenfold for every atomic layer removed. This is what stopped the thinning of oxides at about 1.2 nm around 2005.
}
& na-terobos Arus bocor oksida relatif terhadap 3 nm, untuk SiO₂ dan untuk HfO₂ dengan kapasitansi yang sama. Geser massa efektif di dalam oksida. ¦ Oxide leakage relative to 3 nm, for SiO₂ and for HfO₂ of the same capacitance. Slide the effective mass in the oxide.
# Penghalang yang miring ¦ The tilted barrier
. Memori flash menyimpan data sebagai elektron di sebuah gerbang yang seluruhnya dikelilingi oksida. Untuk menulis, tegangan yang tinggi memiringkan penghalang oksidanya, sehingga bagian yang harus ditembus menjadi lebih tipis. ¦ Flash memory stores data as electrons on a gate that is completely surrounded by oxide. To write, a high voltage tilts the oxide barrier, so that the part that must be tunnelled through becomes thinner.
: Penerowongan Fowler-Nordheim ¦ Fowler-Nordheim tunnelling :: penerowongan lewat penghalang yang dimiringkan medan listrik kuat sampai berbentuk segitiga. ¦ tunnelling through a barrier that a strong electric field tilts into a triangle.
{! Di medan $F$ yang kuat penghalangnya menjadi segitiga, dan $T \sim \exp\left(-\frac{4\sqrt{2m^*}\phi^{3/2}}{3\hbar qF}\right)$ (rumus Fowler-Nordheim). ¦ In a strong field $F$ the barrier becomes a triangle, and $T \sim \exp\left(-\frac{4\sqrt{2m^*}\phi^{3/2}}{3\hbar qF}\right)$ (the Fowler-Nordheim formula).
. **Asumsi:** hampiran WKB berlaku, medannya seragam, dan oksidanya lebih tebal daripada $\frac{\phi}{qF}$, sehingga elektron keluar di dalam oksida. ¦ **Assumption:** the WKB approximation holds, the field is uniform, and the oxide is thicker than $\frac{\phi}{qF}$, so the electron emerges inside the oxide.
. **Langkah 1: bentuk penghalangnya.** Tingginya $\phi - qFx$, dan habis di $x_1 = \frac{\phi}{qF}$. ¦ **Step 1: the shape of the barrier.** Its height is $\phi - qFx$, which reaches zero at $x_1 = \frac{\phi}{qF}$.
. **Langkah 2: jumlahkan peluruhannya.** ¦ **Step 2: add up the decay.**
= 2\int_0^{x_1}\frac{\sqrt{2m^*(\phi-qFx)}}\hbar dx = \frac{2\sqrt{2m^*}}{\hbar qF}\cdot\frac23\phi^{3/2} \qquad\blacksquare
. **Artinya.** Eksponennya berbanding terbalik dengan medannya. Medan yang tiga kali lebih kecil karena itu mengubah arusnya dengan faktor yang luar biasa besar. ¦ **What it means.** The exponent is inversely proportional to the field. A field three times weaker therefore changes the current by an enormous factor.
. **Batas berlakunya:** kalau tegangan di oksida kurang dari $\frac\phi q$, penghalangnya berbentuk trapesium, bukan segitiga. Arus bocornya lalu hampir tidak bergantung pada medan. ¦ **Where it stops:** if the voltage across the oxide is below $\frac\phi q$, the barrier is a trapezoid, not a triangle. The leakage then hardly depends on the field.
}
{= Sebuah memori flash ditulis dengan $F = 1$ V/nm dan menyimpan datanya pada paling besar 0.3 V/nm. Bandingkan eksponennya untuk SiO₂. ¦ A flash memory is written at $F = 1$ V/nm and keeps its data at no more than 0.3 V/nm. Compare the exponents for SiO₂.
. **Eksponennya.** Rumus tadi sama dengan $\frac43\kappa\frac{\phi}{qF}$. Pada 1 V/nm nilainya $\frac43\cdot5.70\cdot3.1 = 23.6$, dan pada 0.3 V/nm 78.6. ¦ **The exponents.** The formula above equals $\frac43\kappa\frac{\phi}{qF}$. At 1 V/nm it is $\frac43\cdot5.70\cdot3.1 = 23.6$, and at 0.3 V/nm 78.6.
. **Perbandingan arusnya.** $e^{55} \approx 10^{24}$. ¦ **The ratio of the currents.** $e^{55} \approx 10^{24}$.
. **Artinya.** Menulis memerlukan mikrodetik, sedangkan kebocoran lewat jalan ini memerlukan miliaran tahun. Perbedaan sebesar itu membuat memori ini mungkin. Dalam praktik cacat di oksidanya membatasi umur data sampai sekitar sepuluh tahun. ¦ **What it means.** Writing takes microseconds, while leakage by this route would take billions of years. A difference this large makes the memory possible. In practice defects in the oxide limit the data to about ten years.
}
# Ringkasan ¦ Summary
| Penghalang ¦ Barrier | Peluang terusan ¦ Transmission |
| Kotak ¦ Square | $\approx\frac{16E(V-E)}{V^2}e^{-2\kappa d}$ |
| Bentuk apa pun ¦ Any shape | $\sim e^{-2\int\kappa\,dx}$ |
| Segitiga ¦ Triangular | $\sim\exp\left(-\frac{4\sqrt{2m^*}\phi^{3/2}}{3\hbar qF}\right)$ |
| Laju peluruhan ¦ Decay rate | $\kappa=5.12\sqrt{\frac{m^*}{m_0}\phi_{eV}}$ /nm |
# Tantangan ¦ Challenges
{ Mikroskop terowongan (STM, scanning tunnelling microscope) menggerakkan jarum yang sangat tajam di atas permukaan dan mengukur arus terowongan lewat celah hampa, dengan $\phi = 4.5$ eV dan $m^*=m_0$. Berapa kali arusnya berubah untuk setiap 0.1 nm? Kalau arusnya dijaga dalam 2%, seberapa teliti tinggi permukaannya diketahui? ¦ A scanning tunnelling microscope (STM) moves a very sharp needle over a surface and measures the tunnelling current through the vacuum gap, with $\phi = 4.5$ eV and $m^*=m_0$. By what factor does the current change for every 0.1 nm? If the current is held within 2%, how precisely is the height of the surface known?
. **Langkah 1: kepekaannya.** $2\kappa = 2\cdot5.12\sqrt{4.5}=21.7$ /nm, sehingga arusnya berubah $e^{2.17} = 8.8$ kali. ¦ **Step 1: the sensitivity.** $2\kappa = 2\cdot5.12\sqrt{4.5}=21.7$ /nm, so the current changes by a factor $e^{2.17} = 8.8$.
. **Langkah 2: ketelitiannya.** $dz = \frac{0.02}{21.7}$ nm, yaitu 0.9 pm, kurang dari seperseratus ukuran atom. ¦ **Step 2: the precision.** $dz = \frac{0.02}{21.7}$ nm, which is 0.9 pm, less than a hundredth of the size of an atom.
. **Artinya.** Fungsi eksponensialnya bekerja seperti kaca pembesar untuk tinggi. Karena itulah atom satu per satu bisa terlihat. ¦ **What it means.** The exponential works as a magnifying glass for height. That is why single atoms can be seen.
}
{ Dua penghalang yang sama masing-masing hanya meneruskan $T_1 = 10^{-3}$. Buktikan bahwa pada energi tertentu keduanya bersama-sama meneruskan **semuanya**. Lalu buktikan bahwa untuk dua penghalang yang berbeda puncaknya $\frac{4T_1T_2}{(T_1+T_2)^2}$, kalau $T_1,T_2 \ll 1$. ¦ Two equal barriers each transmit only $T_1 = 10^{-3}$. Prove that at certain energies the pair transmits **everything**. Then prove that for two different barriers the peak is $\frac{4T_1T_2}{(T_1+T_2)^2}$, if $T_1,T_2 \ll 1$.
. **Langkah 1: jumlahkan semua pantulan.** Gelombang di antara kedua penghalang dipantulkan bolak-balik. Deret geometrisnya memberi $t = \frac{t_1t_2e^{i\theta}}{1 - r_1r_2e^{2i\theta}}$, dengan $\theta$ fase yang terkumpul dalam satu lintasan. ¦ **Step 1: add all the reflections.** The wave between the barriers is reflected back and forth. The geometric series gives $t = \frac{t_1t_2e^{i\theta}}{1 - r_1r_2e^{2i\theta}}$, with $\theta$ the phase collected in one crossing.
. **Langkah 2: pada resonansi.** Kalau fase satu putaran penuh kelipatan $2\pi$, penyebutnya terkecil: $T = \frac{T_1T_2}{\left(1 - \sqrt{R_1R_2}\right)^2}$, dengan $R_i=1-T_i$ peluang pantulnya. ¦ **Step 2: at resonance.** If the phase of a full round trip is a multiple of $2\pi$, the denominator is smallest: $T = \frac{T_1T_2}{\left(1 - \sqrt{R_1R_2}\right)^2}$, with $R_i=1-T_i$ the reflection probabilities.
. **Langkah 3: hampirannya.** $\sqrt{(1-T_1)(1-T_2)} \approx 1 - \frac{T_1+T_2}2$, yang memberi rumusnya. Untuk $T_1=T_2$ penyebutnya tepat $T_1^2$, sehingga $T=1$. $\blacksquare$ ¦ **Step 3: the approximation.** $\sqrt{(1-T_1)(1-T_2)} \approx 1 - \frac{T_1+T_2}2$, which gives the formula. For $T_1=T_2$ the denominator is exactly $T_1^2$, so $T=1$. $\blacksquare$
. **Artinya.** Divais yang memakai gejala ini disebut dioda terowongan resonan. ¦ **What it means.** The device that uses this effect is called the resonant tunnelling diode.
}
{ HfO₂ (oksida hafnium) punya permitivitas relatif $\epsilon_r = 22$, sedangkan SiO₂ 3.9. Tetapi penghalangnya hanya $\phi = 1.5$ eV, dengan $m^* = 0.2m_0$. Bandingkan $2\kappa d$ untuk HfO₂ yang kapasitansinya sama dengan 1.2 nm SiO₂. Besaran apa dari sebuah bahan yang harus dibuat sebesar mungkin? ¦ HfO₂ (hafnium oxide) has a relative permittivity $\epsilon_r = 22$, against 3.9 for SiO₂. But its barrier is only $\phi = 1.5$ eV, with $m^* = 0.2m_0$. Compare $2\kappa d$ for HfO₂ with the same capacitance as 1.2 nm of SiO₂. Which quantity of a material should be as large as possible?
. **Langkah 1: tebalnya.** Kapasitansi per luas $\frac{\epsilon_r\epsilon_0}d$ yang sama memberi $d = 1.2\cdot\frac{22}{3.9}=6.77$ nm. ¦ **Step 1: the thickness.** The same capacitance per area $\frac{\epsilon_r\epsilon_0}d$ gives $d = 1.2\cdot\frac{22}{3.9}=6.77$ nm.
. **Langkah 2: eksponennya.** $2\kappa d = 38.0$ dibandingkan dengan 13.7 untuk SiO₂. Arus bocornya $e^{24}$ kali lebih kecil. ¦ **Step 2: the exponent.** $2\kappa d = 38.0$ against 13.7 for SiO₂. The leakage is smaller by a factor $e^{24}$.
. **Langkah 3: ukuran mutunya.** Karena $d \propto \epsilon_r$ dan $\kappa\propto\sqrt{m^*\phi}$, yang harus besar adalah $\epsilon_r\sqrt{m^*\phi}$. Sayangnya bahan dengan $\epsilon_r$ besar biasanya punya $\phi$ yang kecil. ¦ **Step 3: the figure of merit.** Since $d \propto \epsilon_r$ and $\kappa\propto\sqrt{m^*\phi}$, the quantity to maximise is $\epsilon_r\sqrt{m^*\phi}$. Unfortunately, materials with a large $\epsilon_r$ usually have a small $\phi$.
}
? Sebuah penghalang dengan $T \approx 10^{-4}$ dibuat dua kali lebih tebal. Kira-kira berapa $T$-nya sekarang? ¦ A barrier with $T \approx 10^{-4}$ is made twice as thick. What is $T$ now, roughly?
+ $10^{-8}$
- $5\cdot10^{-5}$
- $2.5\cdot10^{-5}$
- $10^{-6}$
^ Eksponennya menjadi dua kali, sehingga $T$ dikuadratkan, kalau faktor di depannya diabaikan. ¦ The exponent doubles, so $T$ is squared, if the factor in front is ignored.
? Tinggi penghalang $\phi$ dibuat empat kali lebih besar. Apa yang terjadi pada $\kappa$? ¦ The barrier height $\phi$ is made four times larger. What happens to $\kappa$?
+ Menjadi 2 kali ¦ It becomes 2 times larger
- Menjadi 4 kali ¦ It becomes 4 times larger
- Menjadi 16 kali ¦ It becomes 16 times larger
- Tetap ¦ It is unchanged
^ $\kappa$ sebanding dengan $\sqrt\phi$. ¦ $\kappa$ is proportional to $\sqrt\phi$.
? Medan di sebuah oksida digandakan. Apa yang terjadi pada eksponen Fowler-Nordheim? ¦ The field in an oxide is doubled. What happens to the Fowler-Nordheim exponent?
+ Menjadi setengah ¦ It halves
- Menjadi dua kali ¦ It doubles
- Menjadi seperempat ¦ It falls to a quarter
- Tetap ¦ It is unchanged
^ Eksponennya sebanding dengan $\frac1F$. ¦ The exponent is proportional to $\frac1F$.
? Mengapa gerbang transistor modern memakai HfO₂? ¦ Why do the gates of modern transistors use HfO₂?
+ Karena kapasitansi yang sama bisa diperoleh dengan lapisan yang lebih tebal ¦ Because a thicker layer gives the same capacitance
- Karena penghalangnya lebih tinggi ¦ Because its barrier is higher
- Karena harganya lebih murah ¦ Because it is cheaper
- Karena bahannya konduktor yang lebih baik ¦ Because it is a better conductor
^ Permitivitasnya sekitar 22, hampir enam kali SiO₂. ¦ Its permittivity is about 22, almost six times that of SiO₂.
? Mana yang lebih mudah menerowong, elektron dengan massa efektif kecil atau besar? ¦ Which tunnels more easily, an electron with a small or with a large effective mass?
+ Yang massa efektifnya kecil ¦ The one with the small effective mass
- Yang massa efektifnya besar ¦ The one with the large effective mass
- Keduanya sama mudah ¦ Both equally easily
- Tidak satu pun, hanya muatan positif yang bisa ¦ Neither, only positive charges can
^ $\kappa$ sebanding dengan $\sqrt{m^*}$. ¦ $\kappa$ is proportional to $\sqrt{m^*}$.
? Dua penghalang punya $T_1 = 0.01$ dan $T_2 = 0.04$. Berapa terusannya pada resonansi? ¦ Two barriers have $T_1 = 0.01$ and $T_2 = 0.04$. What do they transmit at resonance?
+ 0.64
- 0.0004
- 1
- 0.05
^ $\frac{4T_1T_2}{(T_1+T_2)^2}=\frac{4\cdot4}{25}$. ¦ $\frac{4T_1T_2}{(T_1+T_2)^2}=\frac{4\cdot4}{25}$.
`),

lesson('na-fermi', 'na-gelombang', 'Statistik Fermi ¦ Fermi statistics', 'Bab ini menurunkan peluang sebuah keadaan terisi elektron, dan memakainya untuk menjelaskan logam, isolator, dan elektron mana yang membawa arus. ¦ This chapter derives the probability that a state is filled by an electron, and uses it to explain metals, insulators, and which electrons carry current.', String.raw`
. Bab [sumur kuantum](#/electronics/lessons/na-sumur) menunjukkan energi mana yang boleh dimiliki elektron. Pertanyaan berikutnya adalah mana dari keadaan itu yang benar-benar terisi. ¦ The chapter on [quantum wells](#/electronics/lessons/na-sumur) showed which energies an electron may have. The next question is which of those states are actually filled.
. Menurut **asas larangan Pauli**, setiap keadaan paling banyak ditempati satu elektron. Spin, yaitu putaran bawaan elektron yang punya dua arah, dihitung sebagai bagian dari keadaannya. Jadi satu tingkat energi bisa memuat dua elektron dengan spin yang berlawanan. ¦ By the **Pauli exclusion principle**, each state holds at most one electron. Spin, the built-in rotation of an electron with its two directions, counts as part of the state. So one energy level can hold two electrons with opposite spins.
: Energi Fermi $E_F$ ¦ Fermi energy $E_F$ :: energi keadaan tertinggi yang terisi pada suhu nol mutlak, saat elektron mengisi semua keadaan dari yang paling rendah. ¦ the energy of the highest filled state at absolute zero, when electrons fill all states from the lowest one up.
: Potensial kimia $\mu$ ¦ Chemical potential $\mu$ :: energi yang diperlukan untuk menambahkan satu elektron ke sebuah benda besar pada entropi yang tetap. Pada suhu nol $\mu=E_F$. Di divais, tegangan di antara dua kontak adalah selisih $\mu$ keduanya dibagi $q$. ¦ the energy needed to add one electron to a large body at fixed entropy. At zero temperature $\mu=E_F$. In a device, the voltage between two contacts is the difference of their $\mu$ divided by $q$.
: Reservoir ¦ Reservoir :: benda yang begitu besar sehingga suhu dan potensial kimianya tidak berubah saat elektron keluar atau masuk, misalnya kontak logam. ¦ a body so large that its temperature and chemical potential do not change when electrons leave or enter, for example a metal contact.
# Fungsi Fermi ¦ The Fermi function
{! Sebuah keadaan berenergi $E$ yang bisa bertukar elektron dan energi dengan reservoir berpotensial kimia $\mu$ terisi dengan peluang $f = \frac{1}{1+e^{(E-\mu)/kT}}$. ¦ A state of energy $E$ that can exchange electrons and energy with a reservoir of chemical potential $\mu$ is filled with probability $f = \frac{1}{1+e^{(E-\mu)/kT}}$.
. **Asumsi:** ada kesetimbangan, reservoirnya besar, dan elektronnya tidak saling tolak. ¦ **Assumption:** there is equilibrium, the reservoir is large, and the electrons do not repel each other.
. **Langkah 1: peluang dan entropi.** Peluang sebuah keadaan sistem kecil sebanding dengan banyaknya keadaan reservoir yang cocok dengannya, yaitu $e^{S_R/k}$, dengan $S_R$ entropi reservoirnya. ¦ **Step 1: probability and entropy.** The probability of a state of the small system is proportional to the number of matching reservoir states, $e^{S_R/k}$, with $S_R$ the entropy of the reservoir.
. **Langkah 2: ambil satu elektron.** Dari hukum termodinamika $dU = TdS + \mu dN$, mengambil satu elektron berenergi $E$ dari reservoir mengubah $S_R$ sebesar $-\frac{E-\mu}{T}$. ¦ **Step 2: take one electron.** From the thermodynamic law $dU = TdS + \mu dN$, taking one electron of energy $E$ from the reservoir changes $S_R$ by $-\frac{E-\mu}{T}$.
. **Langkah 3: normalkan.** Hanya ada dua kemungkinan, yaitu kosong dengan bobot 1, dan terisi dengan bobot $e^{-(E-\mu)/kT}$. Peluang terisi adalah bobot kedua dibagi jumlah keduanya. $\blacksquare$ ¦ **Step 3: normalise.** There are only two cases, empty with weight 1, and filled with weight $e^{-(E-\mu)/kT}$. The probability of being filled is the second weight divided by the sum of both. $\blacksquare$
. **Artinya.** Keadaan yang jauh di bawah $\mu$ hampir pasti terisi, yang jauh di atasnya hampir pasti kosong, dan tepat di $\mu$ peluangnya $\frac12$. Peralihannya selebar beberapa $kT$. ¦ **What it means.** States far below $\mu$ are almost certainly filled, states far above it almost certainly empty, and exactly at $\mu$ the probability is $\frac12$. The transition is a few $kT$ wide.
. **Batas berlakunya:** di titik kuantum yang kecil, elektron kedua memerlukan energi tambahan karena ditolak oleh elektron pertama. Rumus ini lalu tidak berlaku, dan muncul gejala [blokade Coulomb](#/electronics/lessons/na-coulomb). ¦ **Where it stops:** in a small quantum dot a second electron needs extra energy because the first repels it. This formula then fails, and [Coulomb blockade](#/electronics/lessons/na-coulomb) appears.
}
& na-fermi Fungsi $f(E)$ dan jendela $-\frac{df}{dE}$, yang menunjukkan di mana $f$ berubah. Geser suhunya. ¦ The function $f(E)$ and the window $-\frac{df}{dE}$, which shows where $f$ changes. Slide the temperature.
{= Pada jarak berapa dari $\mu$ hampiran Boltzmann $e^{-(E-\mu)/kT}$ meleset 5% dari $f$? ¦ How far from $\mu$ is Boltzmann's approximation $e^{-(E-\mu)/kT}$ off by 5% from $f$?
. **Hitungannya.** Dengan $x=\frac{E-\mu}{kT}$, $\frac{e^{-x}}{f} = 1 + e^{-x} = 1.05$, sehingga $x = 3.0$, yaitu 78 meV pada 300 K. ¦ **The calculation.** With $x=\frac{E-\mu}{kT}$, $\frac{e^{-x}}{f} = 1 + e^{-x} = 1.05$, so $x = 3.0$, which is 78 meV at 300 K.
. **Artinya.** Di transistor modern yang menyala, $\mu$ sering berada **di dalam** pita. Hampiran Boltzmann, yang dipakai di bab [doping](#/electronics/lessons/dv-doping), tidak berlaku lagi di sana. ¦ **What it means.** In a modern transistor that is on, $\mu$ often lies **inside** the band. Boltzmann's approximation, used in the chapter on [doping](#/electronics/lessons/dv-doping), no longer holds there.
}
# Elektron mana yang membawa arus? ¦ Which electrons carry the current?
. Sebuah divais kecil terhubung ke dua kontak dengan potensial kimia $\mu_1$ dan $\mu_2$. Kontak pertama mengisi keadaan yang bergerak ke kanan dengan peluang $f_1$, dan kontak kedua mengisi yang bergerak ke kiri dengan peluang $f_2$. Di energi tempat $f_1=f_2$ kedua aliran itu saling menghapus. Jadi arusnya hanya berasal dari energi tempat $f_1-f_2$ tidak nol. ¦ A small device is connected to two contacts with chemical potentials $\mu_1$ and $\mu_2$. The first contact fills states moving right with probability $f_1$, the second fills those moving left with probability $f_2$. At energies where $f_1=f_2$ the two flows cancel. So the current comes only from energies where $f_1-f_2$ is not zero.
{! Untuk dua kontak dengan potensial kimia $\mu_1$ dan $\mu_2$, pada suhu berapa pun, $\int_{-\infty}^\infty(f_1 - f_2)\,dE = \mu_1 - \mu_2$. ¦ For two contacts with chemical potentials $\mu_1$ and $\mu_2$, at any temperature, $\int_{-\infty}^\infty(f_1 - f_2)\,dE = \mu_1 - \mu_2$.
. **Asumsi:** kedua kontaknya bersuhu sama. ¦ **Assumption:** both contacts have the same temperature.
. **Langkah 1: satu kurva yang digeser.** $f_2(E) = f_1(E + \Delta)$ dengan $\Delta=\mu_1 - \mu_2$, jadi $f_2$ adalah kurva $f_1$ yang digeser. ¦ **Step 1: one shifted curve.** $f_2(E) = f_1(E + \Delta)$ with $\Delta=\mu_1 - \mu_2$, so $f_2$ is the curve $f_1$ shifted.
. **Langkah 2: hitung luasnya.** Tulis selisihnya sebagai integral turunannya dan tukar urutan integralnya: $\int[f_1(E) - f_1(E+\Delta)]dE = \int_0^\Delta\int-f_1'(E+s)\,dE\,ds = \int_0^\Delta[f_1(-\infty) - f_1(\infty)]ds = \Delta$. $\blacksquare$ ¦ **Step 2: compute the area.** Write the difference as an integral of the derivative and swap the order of integration: $\int[f_1(E) - f_1(E+\Delta)]dE = \int_0^\Delta\int-f_1'(E+s)\,dE\,ds = \int_0^\Delta[f_1(-\infty) - f_1(\infty)]ds = \Delta$. $\blacksquare$
. **Artinya.** Suhu yang lebih tinggi melebarkan jendela energinya tetapi tidak mengubah luasnya. Kalau banyaknya jalur di divais tidak bergantung pada energi, konduktansinya tidak bergantung pada suhu. ¦ **What it means.** A higher temperature widens the energy window but does not change its area. If the number of paths in the device does not depend on energy, its conductance does not depend on temperature.
. **Batas berlakunya:** kalau suhu kedua kontaknya berbeda, $f_1-f_2$ punya tanda yang berlawanan di atas dan di bawah $\mu$. Dari sinilah gejala [termolistrik](#/electronics/lessons/na-termo) berasal. ¦ **Where it stops:** if the temperatures of the contacts differ, $f_1-f_2$ has opposite signs above and below $\mu$. This is the origin of [thermoelectric](#/electronics/lessons/na-termo) effects.
}
# Logam, isolator, semikonduktor ¦ Metal, insulator, semiconductor
. Letak $\mu$ terhadap pita menentukan jenis bahannya. Kalau $\mu$ berada di dalam sebuah pita, selalu ada keadaan kosong tepat di atas keadaan yang terisi. Medan listrik yang kecil sudah bisa menggerakkan elektronnya. Itu **logam**. ¦ The position of $\mu$ relative to the bands determines the kind of material. If $\mu$ lies inside a band, there are always empty states just above the filled ones. Even a small electric field can move the electrons. That is a **metal**.
. Kalau $\mu$ berada di tengah celah yang jauh lebih besar daripada $kT$, semua keadaan di bawahnya terisi dan semua di atasnya kosong. Tidak ada elektron yang bisa mempercepat. Itu **isolator**. ¦ If $\mu$ lies in the middle of a gap much larger than $kT$, all states below are filled and all above are empty. No electron can speed up. That is an **insulator**.
. **Semikonduktor** punya celah yang cukup kecil sehingga $\mu$ bisa digeser dengan doping atau dengan tegangan gerbang. Transistor adalah bahan yang bisa dipindahkan dari keadaan isolator ke keadaan logam dan kembali. ¦ A **semiconductor** has a gap small enough that $\mu$ can be moved by doping or by a gate voltage. A transistor is a material that can be switched between insulating and metallic and back.
{= Tembaga punya 84.9 elektron bebas per nm³. Berapa energi Ferminya, dan setara dengan suhu berapa? ¦ Copper has 84.9 free electrons per nm³. What is its Fermi energy, and to which temperature does it correspond?
. **Bilangan gelombangnya.** Elektron mengisi bola berjari-jari $k_F$ di ruang $k$. Banyaknya per volume $n = \frac{2}{(2\pi)^3}\frac43\pi k_F^3$, dengan 2 untuk spin. Jadi $k_F = (3\pi^2n)^{1/3} = 13.6$ /nm. ¦ **The wave number.** The electrons fill a sphere of radius $k_F$ in $k$ space. Their number per volume is $n = \frac{2}{(2\pi)^3}\frac43\pi k_F^3$, with 2 for spin. So $k_F = (3\pi^2n)^{1/3} = 13.6$ /nm.
. **Energinya.** $E_F = 0.0381\,k_F^2 = 7.0$ eV, atau $T_F=\frac{E_F}k = 82\,000$ K. ¦ **The energy.** $E_F = 0.0381\,k_F^2 = 7.0$ eV, or $T_F=\frac{E_F}k = 82\,000$ K.
. **Artinya.** Dibandingkan dengan suhu itu, 300 K sangat dingin. Hanya sekitar $\frac{T}{T_F} = 0.4\%$ elektronnya punya keadaan kosong dalam jangkauan energi panasnya. ¦ **What it means.** Compared with that temperature, 300 K is very cold. Only about $\frac{T}{T_F} = 0.4\%$ of the electrons have an empty state within reach of their thermal energy.
}
# Ringkasan ¦ Summary
| Konsep ¦ Concept | Hasil ¦ Result |
| Peluang terisi ¦ Probability of being filled | $f=\frac1{1+e^{(E-\mu)/kT}}$ |
| Hampiran Boltzmann ¦ Boltzmann's approximation | $e^{-(E-\mu)/kT}$, untuk $E-\mu>3kT$ ¦ $e^{-(E-\mu)/kT}$, for $E-\mu>3kT$ |
| Lebar jendela ¦ Width of the window | $3.53kT$ |
| Luas jendela di antara dua kontak ¦ Area of the window between two contacts | $\mu_1-\mu_2$ |
# Tantangan ¦ Challenges
{ Di lapisan dua dimensi, banyaknya keadaan per energi per luas adalah tetapan $D = \frac{m^*}{\pi\hbar^2}$, seperti ditunjukkan bab berikutnya. Buktikan tanpa hampiran bahwa untuk rapat elektron $n$ per luas, $\mu = kT\ln\left(e^{n/DkT} - 1\right)$, dengan energi diukur dari dasar pitanya. ¦ In a two-dimensional layer the number of states per energy per area is a constant $D = \frac{m^*}{\pi\hbar^2}$, as the next chapter shows. Prove without approximation that for an electron density $n$ per area, $\mu = kT\ln\left(e^{n/DkT} - 1\right)$, with energies measured from the bottom of the band.
. **Langkah 1: jumlahkan elektronnya.** $n = D\int_0^\infty\frac{dE}{1+e^{(E-\mu)/kT}} = DkT\ln\left(1+e^{\mu/kT}\right)$. ¦ **Step 1: add up the electrons.** $n = D\int_0^\infty\frac{dE}{1+e^{(E-\mu)/kT}} = DkT\ln\left(1+e^{\mu/kT}\right)$.
. **Langkah 2: selesaikan untuk $\mu$.** $e^{n/DkT}=1+e^{\mu/kT}$. $\blacksquare$ Untuk $n \gg DkT$ hasilnya mendekati nilai di suhu nol, $\mu \to \frac nD$. ¦ **Step 2: solve for $\mu$.** $e^{n/DkT}=1+e^{\mu/kT}$. $\blacksquare$ For $n \gg DkT$ the result approaches the zero-temperature value, $\mu \to \frac nD$.
}
{ Buktikan bahwa $-\frac{df}{dE} = \frac{1}{4kT}\text{sech}^2\frac{E-\mu}{2kT}$, dan bahwa lebarnya pada setengah tinggi $3.53kT$. Berapa lebarnya pada 300 K dan pada 1 K? ¦ Prove that $-\frac{df}{dE} = \frac{1}{4kT}\text{sech}^2\frac{E-\mu}{2kT}$, and that its width at half height is $3.53kT$. How wide is it at 300 K and at 1 K?
. **Langkah 1: turunannya.** Dengan $x=\frac{E-\mu}{kT}$, $-\frac{df}{dE} = \frac{1}{kT}f(1-f)$, dan $f(1-f) = \frac{1}{(e^{x/2}+e^{-x/2})^2}=\frac14\text{sech}^2\frac x2$. ¦ **Step 1: the derivative.** With $x=\frac{E-\mu}{kT}$, $-\frac{df}{dE} = \frac{1}{kT}f(1-f)$, and $f(1-f) = \frac{1}{(e^{x/2}+e^{-x/2})^2}=\frac14\text{sech}^2\frac x2$.
. **Langkah 2: setengah tingginya.** Itu terjadi di $\cosh\frac x2 = \sqrt2$, sehingga $x = 2\ln(1+\sqrt2) = 1.763$. Lebar totalnya dua kali itu. $\blacksquare$ ¦ **Step 2: half its height.** That is where $\cosh\frac x2 = \sqrt2$, so $x = 2\ln(1+\sqrt2) = 1.763$. The full width is twice that. $\blacksquare$
. **Langkah 3: angkanya.** 91 meV pada 300 K, dan 0.30 meV pada 1 K. Karena itu percobaan yang mencari struktur energi yang halus dilakukan di dalam helium cair. ¦ **Step 3: the numbers.** 91 meV at 300 K, and 0.30 meV at 1 K. This is why experiments that look for fine energy structure are done in liquid helium.
}
{ Sebuah tingkat energi $E$ bisa memuat dua elektron dengan spin yang berlawanan, tetapi kalau keduanya ada, energinya bertambah $U$ karena saling tolak. Buktikan bahwa rata-rata isinya $\langle N\rangle = \frac{2e^{-x} + 2e^{-2x-u}}{1 + 2e^{-x} + e^{-2x-u}}$, dengan $x = \frac{E-\mu}{kT}$ dan $u = \frac{U}{kT}$. Periksa kedua batasnya, $U = 0$ dan $U \to \infty$. ¦ An energy level $E$ can hold two electrons with opposite spins, but if both are present the energy rises by $U$ because they repel. Prove that the mean occupation is $\langle N\rangle = \frac{2e^{-x} + 2e^{-2x-u}}{1 + 2e^{-x} + e^{-2x-u}}$, with $x = \frac{E-\mu}{kT}$ and $u = \frac{U}{kT}$. Check both limits, $U = 0$ and $U \to \infty$.
. **Langkah 1: empat keadaan.** Kosong punya bobot 1. Dua keadaan dengan satu elektron masing-masing punya bobot $e^{-x}$. Keadaan dengan dua elektron punya bobot $e^{-2x-u}$. Isinya 0, 1, 1, dan 2, dan rata-rata berbobotnya memberi rumus itu. $\blacksquare$ ¦ **Step 1: four states.** Empty has weight 1. The two states with one electron each have weight $e^{-x}$. The state with two electrons has weight $e^{-2x-u}$. They hold 0, 1, 1 and 2, and the weighted mean gives the formula. $\blacksquare$
. **Langkah 2: $U = 0$.** $\frac{2e^{-x}(1+e^{-x})}{(1+e^{-x})^2} = 2f$, yaitu dua keadaan yang bebas satu sama lain. ¦ **Step 2: $U = 0$.** $\frac{2e^{-x}(1+e^{-x})}{(1+e^{-x})^2} = 2f$, two independent states.
. **Langkah 3: $U \to \infty$.** $\frac{1}{1+\frac12e^x}$. Ini fungsi Fermi dengan tambahan faktor $\frac12$, persis statistik atom donor di silikon. ¦ **Step 3: $U \to \infty$.** $\frac{1}{1+\frac12e^x}$. This is a Fermi function with an extra factor $\frac12$, exactly the statistics of donor atoms in silicon.
}
? Berapa nilai $f$ di $E = \mu$? ¦ What is the value of $f$ at $E = \mu$?
+ 0.5
- 0
- 1
- Bergantung pada suhu ¦ It depends on the temperature
^ Eksponennya nol, sehingga $f=\frac1{1+1}$. ¦ The exponent is zero, so $f=\frac1{1+1}$.
? Berapa $f(\mu + \Delta) + f(\mu - \Delta)$? ¦ What is $f(\mu + \Delta) + f(\mu - \Delta)$?
+ 1
- 0
- 0.5
- 2
^ Fungsi Fermi simetris. Peluang terisi di atas $\mu$ sama dengan peluang kosong di bawahnya pada jarak yang sama. ¦ The Fermi function is symmetric. The probability of being filled above $\mu$ equals that of being empty at the same distance below.
? Suhunya digandakan. Apa yang terjadi pada luas di bawah kurva $-\frac{df}{dE}$? ¦ The temperature is doubled. What happens to the area under the curve $-\frac{df}{dE}$?
+ Luasnya tetap 1 ¦ The area stays 1
- Luasnya menjadi dua kali ¦ The area doubles
- Luasnya menjadi setengah ¦ The area halves
- Luasnya menjadi nol ¦ The area becomes zero
^ Luasnya $f(-\infty) - f(\infty)=1-0$. ¦ The area is $f(-\infty) - f(\infty)=1-0$.
? Mengapa elektron yang energinya jauh **di bawah** $\mu$ tidak membawa arus neto? ¦ Why do electrons with energies far **below** $\mu$ carry no net current?
+ Karena kedua kontak mengisi keadaan itu sama penuh ¦ Because both contacts fill those states equally
- Karena elektron itu diam ¦ Because those electrons are at rest
- Karena elektron itu terlalu berat ¦ Because those electrons are too heavy
- Karena tidak ada keadaan di sana ¦ Because there are no states there
^ Di energi itu $f_1 - f_2 = 0$, sehingga aliran ke kanan dan ke kiri saling menghapus. ¦ At those energies $f_1 - f_2 = 0$, so the flows to the right and to the left cancel.
? Rapat elektron sebuah logam menjadi 8 kali lebih besar. Apa yang terjadi pada $E_F$? ¦ The electron density of a metal becomes 8 times larger. What happens to $E_F$?
+ Menjadi 4 kali ¦ It becomes 4 times larger
- Menjadi 8 kali ¦ It becomes 8 times larger
- Menjadi 2 kali ¦ It becomes 2 times larger
- Menjadi 64 kali ¦ It becomes 64 times larger
^ $E_F\propto n^{2/3}$, dan $8^{2/3}=4$. ¦ $E_F\propto n^{2/3}$, and $8^{2/3}=4$.
? Pada energi berapa sebuah keadaan terisi dengan peluang 10%? ¦ At which energy is a state filled with a probability of 10%?
+ $\mu + 2.2kT$
- $\mu - 2.2kT$
- $\mu + 10kT$
- $\mu + 0.1kT$
^ $1+e^x=10$ memberi $x=\ln9 = 2.197$. ¦ $1+e^x=10$ gives $x=\ln9 = 2.197$.
`),

lesson('na-keadaan', 'na-gelombang', 'Rapat keadaan ¦ Density of states', 'Bab ini menghitung berapa banyak keadaan elektron yang ada di setiap selang energi, dan menunjukkan mengapa jawabannya berbeda di tiga, dua, dan satu dimensi. ¦ This chapter computes how many electron states exist in each interval of energy, and shows why the answer differs in three, two and one dimensions.', String.raw`
. Bab [sebelumnya](#/electronics/lessons/na-fermi) memberi peluang $f(E)$ bahwa sebuah keadaan terisi. Untuk mengetahui banyaknya elektron, kita juga harus tahu ada berapa keadaan. Bandingkan dengan sebuah gedung pertunjukan: jumlah penonton di setiap baris adalah banyaknya kursi di baris itu dikalikan bagian kursi yang terisi. ¦ The [previous chapter](#/electronics/lessons/na-fermi) gave the probability $f(E)$ that a state is filled. To know the number of electrons, we must also know how many states there are. Compare a theatre: the audience in each row is the number of seats in that row times the share of seats taken.
: Rapat keadaan $D(E)$ ¦ Density of states $D(E)$ :: banyaknya keadaan per satuan energi di sekitar $E$, per satuan volume (tiga dimensi), luas (dua dimensi), atau panjang (satu dimensi). ¦ the number of states per unit energy around $E$, per unit volume (three dimensions), area (two dimensions) or length (one dimension).
. Rapat elektronnya lalu $n = \int D(E)f(E)\,dE$. ¦ The electron density is then $n = \int D(E)f(E)\,dE$.
# Menghitung titik di ruang $k$ ¦ Counting points in $k$ space
. Elektron bebas di dalam bahan selebar $L$ tidak bisa punya $k$ sembarang. Supaya gelombangnya cocok dengan tepi bahannya, $k$ harus kelipatan $\frac{2\pi}L$. Setiap nilai $k$ yang diizinkan adalah sebuah titik di **ruang $k$**, dan setiap titik memuat dua elektron dengan spin yang berlawanan. ¦ A free electron in a material of width $L$ cannot have just any $k$. For its wave to fit the edges of the material, $k$ must be a multiple of $\frac{2\pi}L$. Every allowed value of $k$ is a point in **$k$ space**, and each point holds two electrons with opposite spins.
{! Di pita parabola, dengan kedua spin dihitung, $D_3 = \frac{1}{2\pi^2}\left(\frac{2m^*}{\hbar^2}\right)^{3/2}\sqrt E$ di tiga dimensi, $D_2 = \frac{m^*}{\pi\hbar^2}$ di dua dimensi, dan $D_1 = \frac{1}{\pi\hbar}\sqrt{\frac{2m^*}{E}}$ di satu dimensi. Energinya diukur dari dasar pita. ¦ In a parabolic band, with both spins counted, $D_3 = \frac{1}{2\pi^2}\left(\frac{2m^*}{\hbar^2}\right)^{3/2}\sqrt E$ in three dimensions, $D_2 = \frac{m^*}{\pi\hbar^2}$ in two dimensions, and $D_1 = \frac{1}{\pi\hbar}\sqrt{\frac{2m^*}{E}}$ in one dimension. Energies are measured from the bottom of the band.
. **Asumsi:** bahannya besar, sehingga titik-titik $k$ berdekatan, dan pitanya hanya punya satu titik terendah (satu lembah). ¦ **Assumption:** the material is large, so the $k$ points are close together, and the band has only one lowest point (one valley).
. **Langkah 1: ruang untuk setiap titik.** Di $d$ dimensi setiap titik menempati $\left(\frac{2\pi}L\right)^d$ di ruang $k$. ¦ **Step 1: the space for each point.** In $d$ dimensions each point takes up $\left(\frac{2\pi}L\right)^d$ of $k$ space.
. **Langkah 2: hitung semua keadaan sampai $k$.** Titik-titik itu mengisi bola di tiga dimensi, lingkaran di dua dimensi, dan ruas garis dari $-k$ sampai $k$ di satu dimensi. Dikalikan 2 untuk spin dan dibagi volume bahannya: ¦ **Step 2: count all states up to $k$.** The points fill a sphere in three dimensions, a disc in two, and a segment from $-k$ to $k$ in one. Times 2 for spin and divided by the volume of the material:
= N_3 = \frac{2}{8\pi^3}\cdot\frac{4\pi k^3}3, \qquad N_2 = \frac{2}{4\pi^2}\cdot\pi k^2, \qquad N_1 = \frac{2}{2\pi}\cdot2k
. **Langkah 3: ubah menjadi energi.** Masukkan $k = \frac{\sqrt{2m^*E}}\hbar$ dan turunkan terhadap $E$. $\blacksquare$ ¦ **Step 3: turn it into energy.** Insert $k = \frac{\sqrt{2m^*E}}\hbar$ and differentiate with respect to $E$. $\blacksquare$
. **Artinya.** $D$ sebanding dengan $E^{d/2-1}$. Ia naik di tiga dimensi, tetap di dua dimensi, dan turun di satu dimensi. Di titik kuantum, yang terkurung ke semua arah (0 dimensi), hanya tersisa garis-garis energi yang tajam. ¦ **What it means.** $D$ is proportional to $E^{d/2-1}$. It rises in three dimensions, is constant in two, and falls in one. In a quantum dot, confined in all directions (0 dimensions), only sharp energy lines remain.
. **Batas berlakunya:** rumus ini tidak berlaku untuk pita yang bukan parabola. Di [grafena](#/electronics/lessons/na-pita), misalnya, $E \propto k$, sehingga $D \propto E$. ¦ **Where it stops:** the formula does not hold for bands that are not parabolic. In [graphene](#/electronics/lessons/na-pita), for example, $E \propto k$, so $D \propto E$.
}
. Sebuah [sumur kuantum](#/electronics/lessons/na-sumur) punya banyak subpita, dan setiap subpita menambahkan $D_2$ mulai dari dasarnya, $E_n$. Rapat keadaannya karena itu berbentuk tangga. ¦ A [quantum well](#/electronics/lessons/na-sumur) has many subbands, and each adds $D_2$ from its own bottom $E_n$ on. Its density of states is therefore a staircase.
& na-keadaan Rapat keadaan sebuah lapisan GaAs: tangga dua dimensi, dan kurva tiga dimensi yang didekatinya. Geser tebal lapisannya. ¦ The density of states of a GaAs layer: a two-dimensional staircase, and the three-dimensional curve it approaches. Slide the thickness of the layer.
{= Sebuah gas elektron dua dimensi di GaAs punya $n = 4\cdot10^{11}$ /cm². Berapa energi Ferminya pada suhu rendah? ¦ A two-dimensional electron gas in GaAs has $n = 4\cdot10^{11}$ /cm². What is its Fermi energy at low temperature?
. **Rapat keadaannya.** $\frac{m_0}{\pi\hbar^2}=4.18$ per eV·nm², sehingga $D_2 = 4.18\cdot0.067 = 0.280$ per eV·nm². ¦ **The density of states.** $\frac{m_0}{\pi\hbar^2}=4.18$ per eV·nm², so $D_2 = 4.18\cdot0.067 = 0.280$ per eV·nm².
. **Energinya.** $n = 0.004$ /nm², dan karena $D_2$ tetap, $E_F = \frac nD = 14.3$ meV. ¦ **The energy.** $n = 0.004$ /nm², and because $D_2$ is constant, $E_F = \frac nD = 14.3$ meV.
. **Artinya.** Nilai ini kurang dari $kT$ pada suhu ruang, dan setara dengan 170 K. Di dalam helium cair lapisan ini berperilaku sebagai logam dua dimensi. ¦ **What it means.** This is less than $kT$ at room temperature, and corresponds to 170 K. In liquid helium the layer behaves as a two-dimensional metal.
}
{= Berapa $D_3$ di GaAs yang tebal, 0.1 eV di atas dasar pita? Bandingkan dengan $D_2$ sebuah sumur 10 nm dibagi tebalnya. ¦ What is $D_3$ in thick GaAs, 0.1 eV above the bottom of the band? Compare it with the $D_2$ of a 10 nm well divided by its thickness.
. **Tiga dimensi.** $\frac{1}{2\pi^2}\left(\frac{0.067}{0.0381}\right)^{3/2}\sqrt{0.1} = 0.0374$ /eV·nm³, yaitu $3.7\cdot10^{19}$ /eV·cm³. ¦ **Three dimensions.** $\frac{1}{2\pi^2}\left(\frac{0.067}{0.0381}\right)^{3/2}\sqrt{0.1} = 0.0374$ /eV·nm³, which is $3.7\cdot10^{19}$ /eV·cm³.
. **Sumurnya.** Di bawah $E_2$ hanya ada satu subpita, sehingga $\frac{0.280}{10} = 0.028$ /eV·nm³. ¦ **The well.** Below $E_2$ there is only one subband, so $\frac{0.280}{10} = 0.028$ /eV·nm³.
. **Artinya.** Tangga itu selalu berada di bawah kurva tiga dimensinya, dan menyentuhnya di setiap anak tangga. Tantangan pertama membuktikannya. ¦ **What it means.** The staircase always lies below the three-dimensional curve, and touches it at every step. The first challenge proves this.
}
# Hasil kali yang tetap di satu dimensi ¦ A constant product in one dimension
. Arus adalah banyaknya elektron dikalikan kecepatannya. Di satu dimensi, hasil kali rapat keadaan dan kecepatan ternyata sama untuk semua bahan. ¦ A current is the number of electrons times their velocity. In one dimension the product of density of states and velocity turns out to be the same for all materials.
{! Di satu dimensi, untuk **pita apa pun**, keadaan yang bergerak ke kanan memenuhi $D_+(E)\,v(E) = \frac2h$, dengan $h=2\pi\hbar$ konstanta Planck. ¦ In one dimension, for **any band**, the states moving to the right obey $D_+(E)\,v(E) = \frac2h$, with $h=2\pi\hbar$ Planck's constant.
. **Asumsi:** satu dimensi, dua spin, dan satu cabang pita dengan $k > 0$. ¦ **Assumption:** one dimension, two spins, and one branch of the band with $k > 0$.
. **Langkah 1: kedua faktornya.** Dari penghitungan titik, $D_+ = \frac{2}{2\pi}\frac{dk}{dE}$. Dari bab [paket gelombang](#/electronics/lessons/na-paket), $v = \frac1\hbar\frac{dE}{dk}$. ¦ **Step 1: the two factors.** From counting points, $D_+ = \frac{2}{2\pi}\frac{dk}{dE}$. From the chapter on [wave packets](#/electronics/lessons/na-paket), $v = \frac1\hbar\frac{dE}{dk}$.
. **Langkah 2: kalikan.** Kemiringan pitanya saling menghapus: $\frac{1}{\pi\hbar} = \frac2h$. $\blacksquare$ ¦ **Step 2: multiply.** The slope of the band cancels: $\frac{1}{\pi\hbar} = \frac2h$. $\blacksquare$
. **Artinya.** Pita yang datar punya banyak keadaan yang lambat. Pita yang curam punya sedikit keadaan yang cepat. Hasil kalinya selalu sama, dan dari sini [kuantum konduktansi](#/electronics/lessons/na-landauer) berasal. ¦ **What it means.** A flat band has many slow states. A steep band has a few fast ones. The product is always the same, and this is where the [conductance quantum](#/electronics/lessons/na-landauer) comes from.
. **Batas berlakunya:** di dua dan tiga dimensi elektron bergerak ke banyak arah. Kita lalu harus menghitung dulu berapa jalur satu dimensi yang muat di dalam bahannya. ¦ **Where it stops:** in two and three dimensions electrons move in many directions. We must then first count how many one-dimensional paths fit into the material.
}
# Ringkasan ¦ Summary
| Dimensi ¦ Dimensions | Rapat keadaan ¦ Density of states | Bentuknya ¦ Its shape |
| 3 | $\frac{1}{2\pi^2}\left(\frac{2m^*}{\hbar^2}\right)^{3/2}\sqrt E$ | naik ¦ rising |
| 2 | $\frac{m^*}{\pi\hbar^2}$ | tetap di setiap subpita ¦ constant in each subband |
| 1 | $\frac{1}{\pi\hbar}\sqrt{\frac{2m^*}{E}}$ | turun ¦ falling |
| 0 | garis tajam ¦ sharp lines | tingkat satu per satu ¦ single levels |
# Tantangan ¦ Challenges
{ Buktikan bahwa di $E = E_n$, tepat setelah anak tangga ke-$n$, $\frac{n D_2}{w} = D_3(E_n)$ untuk sumur berdinding tak hingga selebar berapa pun. ¦ Prove that at $E = E_n$, just after the $n$-th step, $\frac{nD_2}{w} = D_3(E_n)$ for a well with infinite walls of any width.
. **Langkah 1.** Dari $E_n=\frac{\hbar^2\pi^2n^2}{2m^*w^2}$, $\sqrt{E_n} = \frac{\hbar\pi n}{w\sqrt{2m^*}}$. ¦ **Step 1.** From $E_n=\frac{\hbar^2\pi^2n^2}{2m^*w^2}$, $\sqrt{E_n} = \frac{\hbar\pi n}{w\sqrt{2m^*}}$.
. **Langkah 2.** Masukkan ke $D_3$: $\frac{1}{2\pi^2}\cdot\frac{2m^*}{\hbar^2}\cdot\frac{\pi n}w = \frac{m^*n}{\pi\hbar^2w}$, yang sama dengan $\frac{nD_2}w$. $\blacksquare$ ¦ **Step 2.** Insert this in $D_3$: $\frac{1}{2\pi^2}\cdot\frac{2m^*}{\hbar^2}\cdot\frac{\pi n}w = \frac{m^*n}{\pi\hbar^2w}$, which equals $\frac{nD_2}w$. $\blacksquare$
. **Artinya.** Kalau lapisannya makin tebal, anak tangganya makin rapat, dan tangga itu berubah menjadi kurva tiga dimensi. ¦ **What it means.** As the layer gets thicker, the steps get closer together, and the staircase turns into the three-dimensional curve.
}
{ **Kapasitansi kuantum.** Menambah elektron ke sebuah kanal dua dimensi juga menaikkan $\mu$-nya. Buktikan bahwa gerbang karena itu melihat $C_{ox}$ yang terpasang seri dengan $C_q = q^2D_2$. Hitung $C_q$ untuk GaAs, dan berapa persen kapasitansi yang hilang kalau $C_{ox} = 2$ µF/cm². ¦ **Quantum capacitance.** Adding electrons to a two-dimensional channel also raises its $\mu$. Prove that the gate therefore sees $C_{ox}$ in series with $C_q = q^2D_2$. Compute $C_q$ for GaAs, and how many percent of the capacitance are lost if $C_{ox} = 2$ µF/cm².
. **Langkah 1: tegangan gerbangnya.** Tegangan itu terbagi antara oksida dan kenaikan $\mu$: $qV_G = \frac{q^2n}{C_{ox}} + \mu$. ¦ **Step 1: the gate voltage.** It divides between the oxide and the rise of $\mu$: $qV_G = \frac{q^2n}{C_{ox}} + \mu$.
. **Langkah 2: turunkan terhadap muatannya.** Pada suhu rendah $d\mu = \frac{dn}{D_2}$, sehingga $\frac{dV_G}{d(qn)} = \frac{1}{C_{ox}} + \frac{1}{q^2D_2}$. Itu rumus dua kapasitor seri. $\blacksquare$ ¦ **Step 2: differentiate with respect to the charge.** At low temperature $d\mu = \frac{dn}{D_2}$, so $\frac{dV_G}{d(qn)} = \frac{1}{C_{ox}} + \frac{1}{q^2D_2}$. This is the formula for two capacitors in series. $\blacksquare$
. **Langkah 3: angkanya.** $C_q=4.48$ µF/cm², dan totalnya 1.38 µF/cm². Jadi 31% hilang. ¦ **Step 3: the numbers.** $C_q=4.48$ µF/cm², and the total is 1.38 µF/cm². So 31% is lost.
. **Artinya.** Massa efektif yang kecil membuat elektron cepat, tetapi juga mengurangi banyaknya elektron yang bisa ditarik gerbang. ¦ **What it means.** A small effective mass makes electrons fast, but it also reduces how many of them the gate can attract.
}
{ Di grafena energinya $E = \hbar v|k|$, dengan 2 spin dan 2 lembah. Buktikan bahwa $D = \frac{2E}{\pi(\hbar v)^2}$, dan bahwa pada $T = 0$ $n = \frac{E_F^2}{\pi(\hbar v)^2}$. Berapa $E_F$ untuk $n = 10^{12}$ /cm² dengan $\hbar v = 0.575$ eV·nm? ¦ In graphene the energy is $E = \hbar v|k|$, with 2 spins and 2 valleys. Prove that $D = \frac{2E}{\pi(\hbar v)^2}$, and that at $T = 0$ $n = \frac{E_F^2}{\pi(\hbar v)^2}$. What is $E_F$ for $n = 10^{12}$ /cm² with $\hbar v = 0.575$ eV·nm?
. **Langkah 1: hitung titiknya.** Setiap titik $k$ memuat $2\cdot2=4$ elektron, sehingga $N = \frac{4}{4\pi^2}\pi k^2 = \frac{E^2}{\pi(\hbar v)^2}$. Di $E=E_F$ itulah $n$, dan turunannya terhadap $E$ adalah $D$. $\blacksquare$ ¦ **Step 1: count the points.** Each $k$ point holds $2\cdot2=4$ electrons, so $N = \frac{4}{4\pi^2}\pi k^2 = \frac{E^2}{\pi(\hbar v)^2}$. At $E=E_F$ this is $n$, and its derivative with respect to $E$ is $D$. $\blacksquare$
. **Langkah 2: angkanya.** $n=0.01$ /nm², sehingga $E_F = 0.575\sqrt{0.01\pi}$ eV, yaitu 102 meV. ¦ **Step 2: the number.** $n=0.01$ /nm², so $E_F = 0.575\sqrt{0.01\pi}$ eV, which is 102 meV.
}
? Bagaimana rapat keadaan satu subpita dua dimensi bergantung pada energi? ¦ How does the density of states of one two-dimensional subband depend on energy?
+ Tetap ¦ It is constant
- Naik sebagai $\sqrt E$ ¦ It rises as $\sqrt E$
- Turun sebagai $\frac1{\sqrt E}$ ¦ It falls as $\frac1{\sqrt E}$
- Naik sebanding dengan $E$ ¦ It rises in proportion to $E$
^ $D_2=\frac{m^*}{\pi\hbar^2}$ tidak memuat $E$. ¦ $D_2=\frac{m^*}{\pi\hbar^2}$ does not contain $E$.
? Massa efektifnya menjadi 4 kali lebih besar. Apa yang terjadi pada $D_3$ di energi yang sama? ¦ The effective mass becomes 4 times larger. What happens to $D_3$ at the same energy?
+ Menjadi 8 kali ¦ It becomes 8 times larger
- Menjadi 4 kali ¦ It becomes 4 times larger
- Menjadi 2 kali ¦ It becomes 2 times larger
- Menjadi 16 kali ¦ It becomes 16 times larger
^ $D_3$ sebanding dengan $(m^*)^{3/2}$. ¦ $D_3$ is proportional to $(m^*)^{3/2}$.
? Rapat elektron di sebuah lapisan dua dimensi digandakan pada $T = 0$. Apa yang terjadi pada $E_F$? ¦ The electron density in a two-dimensional layer is doubled at $T = 0$. What happens to $E_F$?
+ Menjadi 2 kali ¦ It becomes 2 times larger
- Menjadi $\sqrt2$ kali ¦ It becomes $\sqrt2$ times larger
- Menjadi 4 kali ¦ It becomes 4 times larger
- Menjadi $2^{2/3}$ kali ¦ It becomes $2^{2/3}$ times larger
^ Di dua dimensi $n = DE_F$ dengan $D$ yang tetap. ¦ In two dimensions $n = DE_F$ with a constant $D$.
? Apa satuan $D_1$? ¦ What are the units of $D_1$?
+ Keadaan per energi per panjang ¦ States per energy per length
- Keadaan per energi per volume ¦ States per energy per volume
- Keadaan per panjang ¦ States per length
- Energi per panjang ¦ Energy per length
^ Kalau dikalikan dengan selang energi, hasilnya banyaknya keadaan per panjang. ¦ Multiplied by an energy interval it gives the number of states per length.
? Mengapa laser dengan titik kuantum memerlukan arus yang kecil untuk mulai menyala? ¦ Why does a laser with quantum dots need only a small current to start?
+ Karena semua keadaannya terkumpul di energi yang sama ¦ Because all its states are gathered at the same energy
- Karena titiknya besar ¦ Because the dots are large
- Karena bahannya tidak punya celah pita ¦ Because the material has no band gap
- Karena elektronnya lebih berat ¦ Because its electrons are heavier
^ $D(E)$ sebuah titik kuantum berupa garis, sehingga sedikit elektron sudah cukup untuk mengisi keadaan yang dipakai laser. ¦ The $D(E)$ of a quantum dot is a line, so a few electrons are enough to fill the states the laser uses.
? Di satu dimensi sebuah pita dibuat dua kali lebih datar. Apa yang terjadi pada $D_+v$? ¦ In one dimension a band is made twice as flat. What happens to $D_+v$?
+ Tetap $\frac2h$ ¦ It stays $\frac2h$
- Menjadi dua kali ¦ It doubles
- Menjadi setengah ¦ It halves
- Menjadi empat kali ¦ It becomes four times larger
^ Keadaannya dua kali lebih banyak, dan kecepatannya setengahnya. ¦ There are twice as many states, moving at half the velocity.
`),
];
