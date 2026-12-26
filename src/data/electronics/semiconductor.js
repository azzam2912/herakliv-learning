// Electronics 5–9: carriers, drift and diffusion, the five equations, the p-n junction in equilibrium and forward biased.
// Notation: ../notation.js. Constants: 300 K, kT/q = 25.85 mV, n_i = 10¹⁰ /cm³, ε_s = 1.036 pF/cm, q = 1.602·10⁻¹⁹ C.
import { lesson } from '../notation.js';

export const SEMICONDUCTOR = [
lesson('dv-doping', 'dv-fisika', 'Elektron, hole, dan doping ¦ Electrons, holes and doping', 'Dari mana pembawa arus datang, dan kenapa menambah elektron berarti mengurangi hole. ¦ Where the current carriers come from, and why adding electrons takes holes away.', String.raw`
. Silikon punya $5\cdot10^{22}$ atom per cm³, tapi di suhu ruang hanya ada satu ikatan putus per $5\cdot10^{12}$ atom. Ganti **satu atom per sejuta** dengan fosfor dan hambatannya turun jutaan kali. Nggak ada bahan lain yang bisa diatur seluas itu dengan resep sesederhana itu. ¦ Silicon has $5\cdot10^{22}$ atoms per cm³, but at room temperature there is only one broken bond per $5\cdot10^{12}$ atoms. Replace **one atom in a million** with phosphorus and the resistance falls by a factor of millions. No other class of material can be tuned that far with a recipe that simple.
# Dua pembawa ¦ Two carriers
. Ikatan yang putus menghasilkan **dua** pembawa: elektron yang bebas, dan tempat kosong yang ditinggalkannya. Elektron tetangga mengisi tempat itu, tempatnya pindah, dan yang bergerak tampak seperti muatan $+q$: **hole**. Energi untuk memutus ikatan silikon adalah celah pita $E_g=1.12$ eV. ¦ A broken bond gives **two** carriers: the free electron, and the empty place it leaves. A neighbouring electron fills the place, the place moves, and what travels looks like a charge $+q$: a **hole**. Breaking a silicon bond costs the band gap, $E_g=1.12$ eV.
| Doping ¦ Doping | Atom ¦ Atom | Ion yang tertinggal ¦ Ion left behind | Mayoritas ¦ Majority |
| n | P, As (5 elektron valensi) ¦ P, As (5 valence electrons) | $N_d^+$, positif, diam ¦ $N_d^+$, positive, fixed | elektron ¦ electrons |
| p | B (3 elektron valensi) ¦ B (3 valence electrons) | $N_a^-$, negatif, diam ¦ $N_a^-$, negative, fixed | hole ¦ holes |
. Bahan tipe n tetap **netral**: tiap elektron bebas punya ion positif pasangannya. Ion itu bagian kristal dan nggak ikut mengalir. ¦ n-type material stays **neutral**: every free electron has its positive ion. The ion is part of the crystal and carries no current.
# Hukum aksi massa ¦ The law of mass action
{! Dalam kesetimbangan $np=n_i^2$, berapa pun dopingnya. ¦ In equilibrium $np=n_i^2$, whatever the doping.
. **Asumsi:** kesetimbangan termal (tanpa cahaya, tanpa tegangan), dan pembawanya jauh lebih jarang dari tempat yang tersedia. ¦ **Assumption:** thermal equilibrium (no light, no voltage), and carriers far scarcer than the places available to them.
. Ikatan putus karena getaran kristal, dengan laju $G(T)$ yang hanya bergantung suhu: hampir semua ikatan masih utuh, jadi doping nggak mengubahnya. Rekombinasi butuh satu elektron **bertemu** satu hole, jadi lajunya $r(T)\,np$. Setimbang berarti kedua laju itu sama: ¦ Bonds are broken by the vibration of the crystal at a rate $G(T)$ that depends on temperature only: nearly every bond is still intact, so doping does not change it. Recombination needs an electron to **meet** a hole, so its rate is $r(T)\,np$. In equilibrium the two rates are equal:
= G(T)=r(T)\,np\quad\Rightarrow\quad np=\frac{G(T)}{r(T)}
. Ruas kanan sama untuk semua doping. Untuk silikon murni $n=p$, dan nilainya kita sebut $n_i^2$. $\blacksquare$ ¦ The right-hand side is the same for every doping. In pure silicon $n=p$, and we call its value $n_i^2$. $\blacksquare$
. **Batas berlakunya:** gagal di bawah cahaya atau saat ada arus (materi berikutnya hidup dari kegagalan ini), dan meleset di atas kira-kira $10^{19}$ cm⁻³, saat elektronnya mulai berebut keadaan. ¦ **Where it stops:** it fails under light or with a current flowing (the next lessons live off that failure), and drifts off above roughly $10^{19}$ cm⁻³, where electrons start competing for states.
}
{! Dengan donor $N_d$ dan akseptor $N_a$ yang semuanya terionisasi, $n=\frac{N}{2}+\sqrt{\frac{N^2}4+n_i^2}$, $N=N_d-N_a$. ¦ With donors $N_d$ and acceptors $N_a$ all ionised, $n=\frac{N}{2}+\sqrt{\frac{N^2}4+n_i^2}$, $N=N_d-N_a$.
. **Asumsi:** doping merata, setimbang, semua atom doping terionisasi. ¦ **Assumption:** uniform doping, equilibrium, every dopant ionised.
. Netral: $p+N_d=n+N_a$, jadi $n-p=N$. Masukkan $p=\frac{n_i^2}n$: ¦ Neutrality: $p+N_d=n+N_a$, so $n-p=N$. Substitute $p=\frac{n_i^2}n$:
= n^2-Nn-n_i^2=0
. Hasil kali akar-akarnya $-n_i^2<0$, jadi tepat satu akar positif, yaitu rumus di atas. Kalau $N\gg n_i$: $n\approx N$ dan $p\approx\frac{n_i^2}N$. $\blacksquare$ ¦ The roots multiply to $-n_i^2<0$, so exactly one is positive: the formula above. For $N\gg n_i$: $n\approx N$ and $p\approx\frac{n_i^2}N$. $\blacksquare$
. **Batas berlakunya:** di suhu sangat rendah elektron donor nggak sempat lepas, jadi $n<N_d$ (pembekuan). ¦ **Where it stops:** at very low temperature the donor electrons no longer escape, so $n<N_d$ (freeze-out).
}
{= Silikon didoping boron $3\cdot10^{15}$ dan fosfor $10^{15}$ per cm³. Berapa $n$ dan $p$ di 300 K? ¦ Silicon is doped with $3\cdot10^{15}$ boron and $10^{15}$ phosphorus per cm³. What are $n$ and $p$ at 300 K?
. $N_a-N_d=2\cdot10^{15}\gg n_i=10^{10}$, jadi tipe p dengan $p=2\cdot10^{15}$ dan $n=\frac{10^{20}}{2\cdot10^{15}}=5\cdot10^4$ cm⁻³. ¦ $N_a-N_d=2\cdot10^{15}\gg n_i=10^{10}$, so it is p-type with $p=2\cdot10^{15}$ and $n=\frac{10^{20}}{2\cdot10^{15}}=5\cdot10^4$ cm⁻³.
. Doping saling **mengurangi**. Itu yang membuat pabrik bisa mengubah bagian wafer tipe p jadi tipe n: cukup tanam donor lebih banyak. ¦ Dopants **cancel**. That lets a factory turn part of a p-type wafer into n-type: just implant more donors.
}
# Suhu ¦ Temperature
. $n_i$ naik eksponensial karena harus membayar $E_g$ untuk **dua** pembawa: ¦ $n_i$ rises exponentially, because one $E_g$ pays for **two** carriers:
= n_i=\sqrt{N_cN_v}\,e^{-E_g/2kT},\qquad n=N_c\,e^{-(E_c-E_F)/kT}
{! $N_c=2\left(\frac{2\pi m^*kT}{h^2}\right)^{3/2}$, sekitar $2.8\cdot10^{19}$ cm⁻³ untuk silikon. ¦ $N_c=2\left(\frac{2\pi m^*kT}{h^2}\right)^{3/2}$, about $2.8\cdot10^{19}$ cm⁻³ for silicon.
. **Asumsi:** di dasar pita, elektron bergerak seperti partikel bebas bermassa efektif $m^*$, dan peluang mengisi tiap keadaan $\approx e^{-(E-E_F)/kT}$. ¦ **Assumption:** near the band edge electrons move like free particles of effective mass $m^*$, and each state is filled with probability $\approx e^{-(E-E_F)/kT}$.
. Di kotak bervolume $L^3$ tiap momentum menempati $\left(\frac hL\right)^3$, dan spin memberi faktor 2. Jumlahkan peluangnya, dengan $E=E_c+\frac{p^2}{2m^*}$: ¦ In a box of volume $L^3$ each momentum state takes up $\left(\frac hL\right)^3$, and spin gives a factor 2. Add up the probabilities, with $E=E_c+\frac{p^2}{2m^*}$:
= n=\frac2{h^3}e^{-(E_c-E_F)/kT}\left(\int_{-\infty}^{\infty}e^{-p_x^2/2m^*kT}dp_x\right)^3=\frac2{h^3}(2\pi m^*kT)^{3/2}e^{-(E_c-E_F)/kT}\qquad\blacksquare
. Integralnya integral Gauss. Hal yang sama untuk hole memberi $N_v$, dan $np=N_cN_ve^{-E_g/kT}$: hukum aksi massa lagi, sekarang lengkap dengan nilainya. ¦ The integral is Gaussian. The same for holes gives $N_v$, and $np=N_cN_ve^{-E_g/kT}$: the law of mass action again, now with its value.
. **Batas berlakunya:** kalau $E_F$ mendekati $E_c$ kurang dari sekitar $3kT$, prinsip Pauli harus ikut dihitung. ¦ **Where it stops:** once $E_F$ comes within about $3kT$ of $E_c$, the Pauli principle has to be included.
}
& dv-suhu Elektron dalam silikon tipe n terhadap suhu. Ada tiga daerah: membeku, ekstrinsik (datar, tempat kerja semua chip), dan intrinsik. Doping yang lebih tinggi menggeser batas panasnya. ¦ Electrons in n-type silicon against temperature. Three regions: frozen out, extrinsic (flat, where every chip works) and intrinsic. Heavier doping moves the hot limit up.
{= Berapa $n_i$ di 400 K, dan berapa kali lipat per 10 K di sekitar suhu ruang? $E_g=1.12$ eV, anggap tetap. ¦ What is $n_i$ at 400 K, and by what factor does it grow per 10 K near room temperature? $E_g=1.12$ eV, taken as constant.
= \frac{n_i(T)}{n_i(300)}=\left(\frac T{300}\right)^{3/2}\exp\left[-\frac{E_g}{2k}\left(\frac1T-\frac1{300}\right)\right]
. Di 400 K: $1.54\cdot e^{5.42}=346$, jadi $3.5\cdot10^{12}$ cm⁻³. Dari 300 ke 310 K: 2.1 kali. Arus bocor banyak divais sebanding dengan $n_i$ atau $n_i^2$: itu sebabnya chip panas makin bocor, dan makin bocor makin panas. ¦ At 400 K: $1.54\cdot e^{5.42}=346$, so $3.5\cdot10^{12}$ cm⁻³. From 300 to 310 K: a factor 2.1. Leakage in many devices is proportional to $n_i$ or $n_i^2$: a hot chip leaks more, and leaking makes it hotter.
}
# Tantangan ¦ Challenges
{ Doping berapa yang membuat silikon **paling buruk** menghantar? $\mu_n=1400$, $\mu_p=450$ cm²/Vs. ¦ Which doping makes silicon conduct **worst**? $\mu_n=1400$, $\mu_p=450$ cm²/Vs.
. $\sigma=q\left(\mu_nn+\mu_p\frac{n_i^2}n\right)\ge2qn_i\sqrt{\mu_n\mu_p}$ menurut AM-GM, tercapai di $n=n_i\sqrt{\frac{\mu_p}{\mu_n}}=0.567\,n_i$. ¦ $\sigma=q\left(\mu_nn+\mu_p\frac{n_i^2}n\right)\ge2qn_i\sqrt{\mu_n\mu_p}$ by AM-GM, attained at $n=n_i\sqrt{\frac{\mu_p}{\mu_n}}=0.567\,n_i$.
. Jadi **bukan** silikon murni, tapi yang sedikit tipe p: hambatan jenisnya 393 kΩ cm, sedangkan yang murni 337 kΩ cm. ¦ So **not** pure silicon but slightly p-type: a resistivity of 393 kΩ cm against 337 kΩ cm for pure material.
}
{ Perlakukan elektron kelima fosfor seperti atom hidrogen di dalam silikon: $\epsilon_r=11.7$, $m^*=0.26m$. Berapa energi ikat dan jari-jarinya, dan mulai doping berapa atom-atom itu saling menyentuh? ¦ Treat phosphorus's fifth electron like a hydrogen atom inside silicon: $\epsilon_r=11.7$, $m^*=0.26m$. What are its binding energy and radius, and at what doping do these atoms start to touch?
. Dari [atom hidrogen](#/quantum/lessons/ku-hidrogen): $E\propto\frac{m^*}{\epsilon_r^2}$ dan $a\propto\frac{\epsilon_r}{m^*}$. ¦ From the [hydrogen atom](#/quantum/lessons/ku-hidrogen): $E\propto\frac{m^*}{\epsilon_r^2}$ and $a\propto\frac{\epsilon_r}{m^*}$.
= E=13.6\cdot\frac{0.26}{11.7^2}=26\ \text{meV},\qquad a=0.0529\cdot\frac{11.7}{0.26}=2.4\ \text{nm}
. Hanya sekitar satu $kT$ suhu ruang, jadi hampir semua donor lepas (terukur: 45 meV untuk P). Percobaan menunjukkan silikon jadi logam saat $aN^{1/3}\approx0.25$: $N\approx10^{18}$ cm⁻³, cocok dengan terukurnya $3.7\cdot10^{18}$ dalam faktor beberapa. ¦ Only about one room-temperature $kT$, so nearly every donor is ionised (measured: 45 meV for P). Experiments show materials turn metallic when $aN^{1/3}\approx0.25$: $N\approx10^{18}$ cm⁻³, within a small factor of the measured $3.7\cdot10^{18}$.
}
{ Kanal transistor berukuran 20 × 20 × 20 nm didoping $10^{18}$ cm⁻³. Berapa atom doping di dalamnya, dan kenapa itu jadi masalah? ¦ A transistor channel measures 20 × 20 × 20 nm and is doped at $10^{18}$ cm⁻³. How many dopant atoms does it hold, and why is that a problem?
. Volumenya $8\cdot10^{-18}$ cm³: rata-rata **8 atom**. Letaknya acak, jadi jumlahnya Poisson dengan simpangan $\sqrt8=2.8$, atau 35%. Dua transistor bersebelahan bisa berisi 5 dan 11. ¦ The volume is $8\cdot10^{-18}$ cm³: **8 atoms** on average. They land at random, so the number is Poisson with deviation $\sqrt8=2.8$, or 35%. Two neighbouring transistors may hold 5 and 11.
. Tegangan ambangnya jadi berbeda-beda, dan sel memori yang tegangannya paling meleset gagal lebih dulu. Karena itu transistor modern kanalnya dibuat hampir **tanpa** doping dan ambangnya diatur lewat logam gerbangnya. ¦ Threshold voltages then differ from one to the next, and the memory cells that miss by most fail first. So modern transistors leave the channel almost **undoped** and set the threshold through the gate metal.
}
? $N_d=10^{17}$ cm⁻³ di 300 K. Berapa $p$? ¦ $N_d=10^{17}$ cm⁻³ at 300 K. What is $p$?
+ $10^3$ cm⁻³
- $10^{10}$ cm⁻³
- $10^{17}$ cm⁻³
- 0
^ $\frac{n_i^2}{N_d}=\frac{10^{20}}{10^{17}}$.
? Silikon tipe n yang netral. Muatan totalnya? ¦ A neutral piece of n-type silicon. Its total charge?
+ Nol: elektronnya dibayar ion donor ¦ Zero: the donor ions balance the electrons
- Negatif, karena elektronnya banyak ¦ Negative, because it has many electrons
- Positif, karena donornya ion positif ¦ Positive, because the donors are positive ions
- Bergantung suhu ¦ It depends on temperature
^ Tipe n berarti pembawanya negatif, bukan bendanya. ¦ n-type means negative carriers, not a negative object.
? Doping naik 10 kali di silikon tipe n. Konsentrasi hole? ¦ The doping of n-type silicon rises tenfold. The hole concentration?
+ Turun 10 kali ¦ Falls tenfold
- Tetap ¦ Stays the same
- Naik 10 kali ¦ Rises tenfold
- Turun 100 kali ¦ Falls a hundredfold
^ $p=\frac{n_i^2}n$: elektron tambahan menghabiskan hole. ¦ $p=\frac{n_i^2}n$: the extra electrons use up holes.
? Donor $10^{16}$ dan akseptor $10^{16}$ di potongan yang sama. Hasilnya? ¦ Donors $10^{16}$ and acceptors $10^{16}$ in the same piece. The result?
+ $n=p=n_i$, seperti silikon murni ¦ $n=p=n_i$, as in pure silicon
- $n=p=10^{16}$
- $n=2\cdot10^{16}$
- Nggak ada pembawa sama sekali ¦ No carriers at all
^ $N=0$ di rumusnya. Mobilitasnya tetap lebih buruk, karena ionnya $2\cdot10^{16}$. ¦ $N=0$ in the formula. The mobility is still worse, because of the $2\cdot10^{16}$ ions.
? Kenapa eksponennya $\frac{E_g}{2kT}$, bukan $\frac{E_g}{kT}$? ¦ Why is the exponent $\frac{E_g}{2kT}$ and not $\frac{E_g}{kT}$?
+ Satu ikatan putus memberi dua pembawa, jadi $np\propto e^{-E_g/kT}$ ¦ One broken bond gives two carriers, so $np\propto e^{-E_g/kT}$
- Karena elektron punya dua spin ¦ Because electrons have two spins
- Karena massa hole dua kali massa elektron ¦ Because a hole weighs twice as much as an electron
- Karena energi rata-ratanya $\frac12kT$ ¦ Because the mean energy is $\frac12kT$
^ $n_i$ adalah akar dari $np$. ¦ $n_i$ is the square root of $np$.
? Bahan mana yang bisa bekerja di suhu paling tinggi dengan doping yang sama? ¦ Which material works at the highest temperature for the same doping?
+ SiC, $E_g=3.3$ eV
- Si, $E_g=1.12$ eV
- Ge, $E_g=0.66$ eV
- Semuanya sama ¦ All the same
^ $n_i$ yang jauh lebih kecil menunda daerah intrinsik. ¦ A far smaller $n_i$ postpones the intrinsic region.
`),
lesson('dv-gerak', 'dv-fisika', 'Drift, difusi, dan pembawa berlebih ¦ Drift, diffusion and excess carriers', 'Dua cara pembawa bergerak, satu relasi yang mengikat keduanya, dan umur pembawa minoritas. ¦ Two ways for carriers to move, one relation that ties them together, and how long a minority carrier lives.', String.raw`
. Elektron di silikon melesat acak sekitar $2\cdot10^7$ cm/s, tapi rata-ratanya nol. Arus hanya datang dari penyimpangan kecil: didorong medan, atau menyebar dari tempat ramai ke tempat sepi. ¦ Electrons in silicon dart about at some $2\cdot10^7$ cm/s, yet on average go nowhere. Current comes from small biases only: pushed by a field, or spreading from crowded places to empty ones.
# Drift ¦ Drift
. Di antara tumbukan, tiap $\tau_c$, medan memberi tambahan kecepatan. Rata-ratanya sebanding dengan medan: ¦ Between collisions, every $\tau_c$, the field adds some velocity. Its average is proportional to the field:
= v=\mu E,\qquad\mu=\frac{q\tau_c}{m^*},\qquad J=q(\mu_nn+\mu_pp)E,\qquad\rho=\frac1{q(\mu_nn+\mu_pp)}
. Untuk silikon yang doping ringan $\mu_n\approx1400$ dan $\mu_p\approx450$ cm²/Vs. Di atas kira-kira $10^4$ V/cm kecepatannya jenuh di sekitar $10^7$ cm/s, dan hukum Ohm berhenti berlaku. ¦ For lightly doped silicon $\mu_n\approx1400$ and $\mu_p\approx450$ cm²/Vs. Above roughly $10^4$ V/cm the velocity saturates near $10^7$ cm/s and Ohm's law stops.
{= Batang tipe n, $N_d=10^{16}$ cm⁻³, $\mu_n=1200$ cm²/Vs, panjang 10 µm, penampang 1 µm². Berapa hambatannya? ¦ An n-type bar, $N_d=10^{16}$ cm⁻³, $\mu_n=1200$ cm²/Vs, 10 µm long with a cross-section of 1 µm². What is its resistance?
. $\rho=\frac1{1.602\cdot10^{-19}\cdot10^{16}\cdot1200}=0.52$ Ω cm. $R=\rho\frac LA=0.52\cdot\frac{10^{-3}}{10^{-8}}=52$ kΩ. Pakai cm di mana-mana, karena seluruh industri melakukannya. ¦ $\rho=\frac1{1.602\cdot10^{-19}\cdot10^{16}\cdot1200}=0.52$ Ω cm. $R=\rho\frac LA=0.52\cdot\frac{10^{-3}}{10^{-8}}=52$ kΩ. Use cm throughout, because the whole industry does.
}
# Difusi ¦ Diffusion
{! Pembawa yang bergerak acak mengalir sebesar $-D\frac{dn}{dx}$, dengan $D=\frac{\ell^2}{2\tau_c}$. ¦ Carriers that move at random flow at a rate $-D\frac{dn}{dx}$, with $D=\frac{\ell^2}{2\tau_c}$.
. **Asumsi:** tiap $\tau_c$ sebuah pembawa melompat $\ell$ ke kiri atau ke kanan dengan peluang sama, nggak bergantung satu sama lain. ¦ **Assumption:** every $\tau_c$ a carrier hops $\ell$ to the left or right with equal probability, independently of the others.
. Yang melewati bidang $x$ dari kiri adalah separuh isi lapisan $(x-\ell,x)$; dari kanan separuh isi $(x,x+\ell)$. Selisihnya per satuan luas dan waktu: ¦ Half of the layer $(x-\ell,x)$ crosses the plane $x$ from the left, half of $(x,x+\ell)$ from the right. The difference per unit area and time:
= F=\frac{\ell}{2\tau_c}\left[n\!\left(x-\tfrac\ell2\right)-n\!\left(x+\tfrac\ell2\right)\right]\approx-\frac{\ell^2}{2\tau_c}\frac{dn}{dx}\qquad\blacksquare
. Nggak ada yang mendorong: tiap pembawa nggak tahu apa-apa tentang gradien. Arusnya murni statistik. ¦ Nothing pushes: no carrier knows about the gradient. The current is pure statistics.
. **Batas berlakunya:** gradiennya harus landai dalam jarak satu lompatan. Kanal transistor sependek 10 nm sudah melanggarnya. ¦ **Where it stops:** the gradient must be gentle over one hop. A 10 nm transistor channel already breaks this.
}
. Arus listriknya, dengan tanda muatan masing-masing: ¦ The electric current, with the sign of each charge:
= J_n=q\mu_nnE+qD_n\frac{dn}{dx},\qquad J_p=q\mu_ppE-qD_p\frac{dp}{dx}
{! (Relasi Einstein) $\frac D\mu=\frac{kT}q$ untuk elektron maupun hole. ¦ (Einstein relation) $\frac D\mu=\frac{kT}q$ for electrons and for holes.
. **Asumsi:** kesetimbangan bisa ada bersama medan, dan konsentrasinya mengikuti Boltzmann. ¦ **Assumption:** equilibrium can coexist with a field, and the concentration follows Boltzmann.
. Doping yang nggak rata menimbulkan medan bawaan. Setimbang berarti $J_n=0$ di **setiap** titik, kalau nggak, benda yang didiamkan mengalirkan arus selamanya. Energi elektron $-q\phi$, jadi $n\propto e^{q\phi/kT}$ dan $\frac{dn}{dx}=\frac{q}{kT}n\frac{d\phi}{dx}=-\frac q{kT}nE$: ¦ Uneven doping creates a built-in field. Equilibrium means $J_n=0$ at **every** point, or an object left alone would carry current for ever. An electron's energy is $-q\phi$, so $n\propto e^{q\phi/kT}$ and $\frac{dn}{dx}=\frac{q}{kT}n\frac{d\phi}{dx}=-\frac q{kT}nE$:
= 0=q\mu_nnE-qD_n\frac{q}{kT}nE\quad\Rightarrow\quad D_n=\frac{kT}q\mu_n\qquad\blacksquare
. Tumbukan yang menghambat drift adalah tumbukan yang sama yang menyebarkan. Ini kasus khusus teorema fluktuasi-disipasi, seperti [derau termal](#/circuits/lessons/derau) dan hambatan. ¦ The collisions that hinder drift are the same ones that spread carriers out. It is a special case of the fluctuation-dissipation theorem, like [thermal noise](#/circuits/lessons/derau) and resistance.
. **Batas berlakunya:** di doping sangat tinggi statistik Boltzmann gagal dan rasionya lebih besar dari $\frac{kT}q$. ¦ **Where it stops:** at very heavy doping Boltzmann statistics fail and the ratio exceeds $\frac{kT}q$.
}
# Pembawa berlebih ¦ Excess carriers
. Cahaya membuat pasangan elektron-hole. Di bahan tipe n, **minoritasnya** yang berubah drastis: dari $10^4$ jadi, misalnya, $10^{14}$ hole, sementara elektronnya tetap $10^{16}$. Kelebihannya $\Delta p$ hilang dengan laju $\frac{\Delta p}{\tau}$: tiap hole dikepung elektron, jadi umurnya $\tau$ tetap. ¦ Light makes electron-hole pairs. In n-type material the **minority** changes drastically: from $10^4$ to, say, $10^{14}$ holes, while the electrons stay at $10^{16}$. The excess $\Delta p$ disappears at a rate $\frac{\Delta p}{\tau}$: each hole is surrounded by electrons, so its lifetime $\tau$ is constant.
= \frac{\partial\Delta p}{\partial t}=D_p\frac{\partial^2\Delta p}{\partial x^2}-\mu_pE\frac{\partial\Delta p}{\partial x}+G-\frac{\Delta p}\tau
{= Sebuah batang tipe n disinari hanya di permukaan kirinya. $\mu_p=450$ cm²/Vs, $\tau=1$ µs. Sejauh apa kelebihan hole masuk? ¦ An n-type bar is lit at its left face only. $\mu_p=450$ cm²/Vs, $\tau=1$ µs. How far do the excess holes reach?
. Tunak, tanpa medan, tanpa $G$ di dalam: $D_p\Delta p''=\frac{\Delta p}\tau$. Solusi yang nggak meledak: ¦ Steady, no field, no $G$ inside: $D_p\Delta p''=\frac{\Delta p}\tau$. The solution that does not blow up:
= \Delta p=\Delta p(0)\,e^{-x/L_p},\qquad L_p=\sqrt{D_p\tau}=\sqrt{11.6\cdot10^{-6}}\ \text{cm}=34\ \mu\text{m}
. Hampir 1000 kali lebih jauh dari ukuran transistor. Karena itulah basis BJT yang tipis bisa dilewati hampir semua pembawa. ¦ Nearly 1000 times the size of a transistor. That is why almost every carrier makes it across the thin base of a BJT.
}
& dv-paket Percobaan Haynes-Shockley: satu kilatan cahaya membuat paket hole yang didorong medan, menyebar, dan mati. Geser waktunya. ¦ The Haynes-Shockley experiment: a flash of light makes a packet of holes that is pushed by a field, spreads and dies. Slide the time.
# Tantangan ¦ Challenges
{ Di percobaan Haynes-Shockley, puncak paket tiba di detektor sejauh $d=1$ cm setelah 40 µs dengan medan 50 V/cm, dan simpangan baku lebarnya di ruang saat itu 0.33 mm. Ukur $\mu$ dan $D$, lalu uji relasi Einstein. ¦ In a Haynes-Shockley experiment the peak reaches a detector $d=1$ cm away after 40 µs in a field of 50 V/cm, and its standard deviation in space is then 0.33 mm. Measure $\mu$ and $D$, then test the Einstein relation.
. $\mu=\frac d{Et}=\frac1{50\cdot4\cdot10^{-5}}=500$ cm²/Vs. Difusi melebarkan Gauss dengan $\sigma^2=2Dt$: $D=\frac{0.033^2}{8\cdot10^{-5}}=13.6$ cm²/s. ¦ $\mu=\frac d{Et}=\frac1{50\cdot4\cdot10^{-5}}=500$ cm²/Vs. Diffusion widens a Gaussian by $\sigma^2=2Dt$: $D=\frac{0.033^2}{8\cdot10^{-5}}=13.6$ cm²/s.
. $\frac D\mu=27$ mV, sedangkan $\frac{kT}q=25.9$ mV: cocok dalam 5%. Dua pengukuran yang nggak ada hubungannya, geseran dan lebar, memberi suhu ruangan. ¦ $\frac D\mu=27$ mV against $\frac{kT}q=25.9$ mV: agreement within 5%. Two unrelated measurements, a shift and a width, give the temperature of the room.
}
{ Batang tipe n setebal $W$ disinari di $x=0$ dan di $x=W$ ada logam, tempat kelebihan pembawa langsung hilang. Cari $\Delta p(x)$, dan sederhanakan untuk $W\ll L_p$. ¦ An n-type bar of thickness $W$ is lit at $x=0$ and has metal at $x=W$, where excess carriers vanish at once. Find $\Delta p(x)$ and simplify it for $W\ll L_p$.
. Solusi umumnya kombinasi $e^{\pm x/L_p}$. Syarat $\Delta p(W)=0$ memilih sinus hiperbolik: ¦ The general solution combines $e^{\pm x/L_p}$. The condition $\Delta p(W)=0$ selects a hyperbolic sine:
= \Delta p=\Delta p(0)\frac{\sinh\frac{W-x}{L_p}}{\sinh\frac W{L_p}}\;\xrightarrow{W\ll L_p}\;\Delta p(0)\left(1-\frac xW\right)
. **Garis lurus**, arusnya $\frac{qD_p\Delta p(0)}W$: batangnya terlalu tipis untuk rekombinasi. Bentuk segitiga ini kembali di dioda dan BJT. ¦ A **straight line**, with current $\frac{qD_p\Delta p(0)}W$: the bar is too thin for recombination to matter. This triangle returns in diodes and BJTs.
}
{ Pada 1 V di sepanjang 10 µm, mana yang lebih cepat menyeberang: hole yang drift atau yang difusi? Pada tegangan berapa keduanya sama? ¦ With 1 V across 10 µm, which crosses faster: a drifting hole or a diffusing one? At which voltage are they equal?
. Drift: $t=\frac{L^2}{\mu V}$. Difusi: $t=\frac{L^2}{2D}$. Rasionya $\frac{t_{difusi}}{t_{drift}}=\frac{\mu V}{2D}=\frac{V}{2kT/q}=19$ pada 1 V. ¦ Drift: $t=\frac{L^2}{\mu V}$. Diffusion: $t=\frac{L^2}{2D}$. The ratio is $\frac{t_{diff}}{t_{drift}}=\frac{\mu V}{2D}=\frac{V}{2kT/q}=19$ at 1 V.
. Sama pada $V=\frac{2kT}q=52$ mV, **berapa pun** panjang dan mobilitasnya. Di bawah beberapa $\frac{kT}q$ difusi menang, dan itu ambang alami semua divais. ¦ Equal at $V=\frac{2kT}q=52$ mV, **whatever** the length and the mobility. Below a few $\frac{kT}q$ diffusion wins, and that is the natural scale of every device.
}
? $\mu_n=1000$ cm²/Vs di 300 K. Berapa $D_n$? ¦ $\mu_n=1000$ cm²/Vs at 300 K. What is $D_n$?
+ 25.9 cm²/s
- 38.7 cm²/s
- 1000 cm²/s
- 2.59 cm²/s
^ $D=\mu\frac{kT}q$.
? Konsentrasi elektron naik ke arah $+x$, tanpa medan. Arah arus difusinya? ¦ The electron concentration rises towards $+x$, with no field. Which way does the diffusion current flow?
+ Ke $+x$: elektronnya ke kiri, muatannya negatif ¦ Towards $+x$: the electrons go left and are negative
- Ke $-x$ ¦ Towards $-x$
- Nol tanpa medan ¦ Zero without a field
- Bergantung mobilitas hole ¦ It depends on the hole mobility
^ $J_n=+qD_n\frac{dn}{dx}$.
? Cahaya merata membuat $G=10^{20}$ pasangan/cm³s, $\tau=1$ µs. $\Delta p$ tunaknya? ¦ Uniform light makes $G=10^{20}$ pairs/cm³s, $\tau=1$ µs. The steady $\Delta p$?
+ $10^{14}$ cm⁻³
- $10^{20}$ cm⁻³
- $10^{26}$ cm⁻³
- $10^{10}$ cm⁻³
^ $\Delta p=G\tau$.
? Umur pembawa naik 4 kali. Panjang difusinya? ¦ The lifetime rises fourfold. The diffusion length?
+ Naik 2 kali ¦ Doubles
- Naik 4 kali ¦ Rises fourfold
- Naik 16 kali ¦ Rises sixteenfold
- Tetap ¦ Is unchanged
^ $L=\sqrt{D\tau}$: jalan acak. ¦ $L=\sqrt{D\tau}$: a random walk.
? Suhu naik dan mobilitas turun karena getaran kristal. Hambatan resistor silikon terdoping? ¦ The temperature rises and lattice vibration lowers the mobility. The resistance of a doped silicon resistor?
+ Naik, seperti logam ¦ Rises, like a metal
- Turun, karena $n_i$ naik ¦ Falls, because $n_i$ rises
- Tetap, karena $n=N_d$ ¦ Stays, because $n=N_d$
- Jadi nol ¦ Becomes zero
^ Di daerah ekstrinsik $n$ tetap, jadi hanya $\mu$ yang berubah. ¦ In the extrinsic region $n$ is fixed, so only $\mu$ changes.
? Kenapa pembawa **minoritas** yang penting di bawah cahaya lemah? ¦ Why do the **minority** carriers matter under weak light?
+ Jumlahnya berubah jutaan kali, mayoritasnya hampir tetap ¦ Their number changes a millionfold while the majority barely moves
- Mereka lebih cepat ¦ They are faster
- Mayoritas nggak bisa berdifusi ¦ The majority cannot diffuse
- Hanya mereka yang bermuatan ¦ Only they carry charge
^ Tambahan $10^{14}$ di atas $10^{16}$ hanya 1%, di atas $10^4$ adalah $10^{10}$ kali. ¦ Adding $10^{14}$ to $10^{16}$ is 1%; to $10^4$ it is a factor of $10^{10}$.
`),
lesson('dv-lima', 'dv-fisika', 'Lima persamaan ¦ The five equations', 'Semua divais semikonduktor adalah solusi dari lima persamaan yang sama. Dua di antaranya membuat hidupmu mudah. ¦ Every semiconductor device solves the same five equations. Two consequences make them manageable.', String.raw`
. Dioda, transistor, sel surya, laser: bedanya hanya profil doping dan syarat batasnya. Simulator divais seperti yang dipakai pabrik chip menyelesaikan persis lima baris ini. ¦ Diode, transistor, solar cell, laser: they differ only in doping profile and boundary conditions. The device simulators used by chip makers solve exactly these five lines.
# Lima baris ¦ Five lines
| Persamaan ¦ Equation | Artinya ¦ Meaning |
| $J_n=q\mu_nnE+qD_n\frac{\partial n}{\partial x}$ | elektron: drift dan difusi ¦ electrons: drift and diffusion |
| $J_p=q\mu_ppE-qD_p\frac{\partial p}{\partial x}$ | hole: drift dan difusi ¦ holes: drift and diffusion |
| $\frac{\partial n}{\partial t}=\frac1q\frac{\partial J_n}{\partial x}+G-R$ | elektron nggak hilang tanpa jejak ¦ electrons are conserved |
| $\frac{\partial p}{\partial t}=-\frac1q\frac{\partial J_p}{\partial x}+G-R$ | hole juga ¦ so are holes |
| $\frac{\partial E}{\partial x}=\frac q{\epsilon}(p-n+N_d-N_a)$ | Gauss, alias Poisson ¦ Gauss, also known as Poisson |
. Lima anu ($n,p,J_n,J_p,E$), lima persamaan, dan **nonlinear** karena $n$ dikali $E$. Nggak ada solusi umum. Yang ada adalah dua kenyataan yang memecahnya jadi potongan mudah. ¦ Five unknowns ($n,p,J_n,J_p,E$), five equations, and **nonlinear** because $n$ multiplies $E$. There is no general solution. What there is: two facts that break it into easy pieces.
# Netral hampir di mana-mana ¦ Neutral almost everywhere
{! Muatan berlebih di bahan berkonduktivitas $\sigma$ hilang dengan konstanta waktu $\tau_d=\frac\epsilon\sigma$. ¦ Excess charge in a material of conductivity $\sigma$ disappears with time constant $\tau_d=\frac\epsilon\sigma$.
. **Asumsi:** $\sigma$ merata dan difusinya diabaikan. ¦ **Assumption:** uniform $\sigma$, diffusion neglected.
. Kurangkan kedua persamaan kontinuitas: $\frac{\partial\rho}{\partial t}=-\frac{\partial J}{\partial x}$. Dengan $J=\sigma E$ dan Gauss: ¦ Subtract the two continuity equations: $\frac{\partial\rho}{\partial t}=-\frac{\partial J}{\partial x}$. With $J=\sigma E$ and Gauss:
= \frac{\partial\rho}{\partial t}=-\sigma\frac{\partial E}{\partial x}=-\frac\sigma\epsilon\rho\quad\Rightarrow\quad\rho=\rho_0e^{-t\sigma/\epsilon}\qquad\blacksquare
. Untuk $\rho=0.52$ Ω cm: $\tau_d=0.54$ ps. Umur pembawa minoritas mikrosekon, sejuta kali lebih lama. Jadi mayoritas **selalu sempat** menetralkan, dan kelebihan $\Delta n=\Delta p$. ¦ For 0.52 Ω cm: $\tau_d=0.54$ ps. Minority lifetimes are microseconds, a million times longer. So the majority **always has time** to neutralise, and the excesses obey $\Delta n=\Delta p$.
. **Batas berlakunya:** gagal di tempat yang kosong pembawa ($\sigma\approx0$), yaitu daerah deplesi. Seluruh isi materi berikutnya ada di pengecualian itu. ¦ **Where it stops:** it fails where there are no carriers ($\sigma\approx0$), in a depletion region. The next lesson lives entirely in that exception.
}
. Ada skala panjang pasangannya. Gangguan potensial kecil di bahan tipe n meluruh dalam **panjang Debye**: ¦ There is a matching length. A small disturbance of the potential in n-type material dies out over the **Debye length**:
= \phi''=\frac{qN_d}\epsilon\left(e^{q\phi/kT}-1\right)\approx\frac{\phi}{L_D^2},\qquad L_D=\sqrt{\frac{\epsilon kT}{q^2N_d}}
. $L_D=41$ nm untuk $10^{16}$, 4.1 nm untuk $10^{18}$ cm⁻³. Lebih jauh dari beberapa $L_D$ dari gangguan apa pun, bahannya netral. ¦ $L_D=41$ nm at $10^{16}$, 4.1 nm at $10^{18}$ cm⁻³. A few $L_D$ away from any disturbance, the material is neutral.
# Aturan 60 mV ¦ The 60 mV rule
{! Dalam kesetimbangan, beda potensial dua titik ditentukan rasio konsentrasinya saja: $\phi_2-\phi_1=\frac{kT}q\ln\frac{n_2}{n_1}$. ¦ In equilibrium the potential difference between two points depends on the ratio of concentrations only: $\phi_2-\phi_1=\frac{kT}q\ln\frac{n_2}{n_1}$.
. **Asumsi:** $J_n=0$ di setiap titik. ¦ **Assumption:** $J_n=0$ at every point.
. $q\mu_nnE=-qD_n\frac{dn}{dx}$, dengan $E=-\frac{d\phi}{dx}$ dan relasi Einstein: ¦ $q\mu_nnE=-qD_n\frac{dn}{dx}$, with $E=-\frac{d\phi}{dx}$ and the Einstein relation:
= \frac{d\phi}{dx}=\frac{kT}q\frac1n\frac{dn}{dx}\quad\Rightarrow\quad\phi_2-\phi_1=\frac{kT}q\ln\frac{n_2}{n_1}\qquad\blacksquare
. Pilih $\phi=0$ di silikon murni: $\phi=\frac{kT}q\ln\frac n{n_i}=-\frac{kT}q\ln\frac p{n_i}$. Tiap **dekade** konsentrasi bernilai $\frac{kT}q\ln10=59.5$ mV. ¦ Choose $\phi=0$ in pure silicon: $\phi=\frac{kT}q\ln\frac n{n_i}=-\frac{kT}q\ln\frac p{n_i}$. Each **decade** of concentration is worth $\frac{kT}q\ln10=59.5$ mV.
. **Batas berlakunya:** hanya untuk kesetimbangan. Begitu ada arus, elektron dan hole masing-masing punya potensialnya sendiri (potensial kuasi-Fermi). ¦ **Where it stops:** equilibrium only. Once current flows, electrons and holes each get their own potential (the quasi-Fermi potentials).
}
{= Berapa potensial silikon dengan $N_d=10^{17}$? Dengan $N_a=10^{15}$? Hitung tanpa kalkulator. ¦ What is the potential of silicon with $N_d=10^{17}$? With $N_a=10^{15}$? Without a calculator.
. $10^{17}$ adalah 7 dekade di atas $n_i$: $+7\cdot60=420$ mV. $10^{15}$ tipe p adalah 5 dekade: $-300$ mV. Sambungkan keduanya dan beda potensialnya 0.72 V. Itu sudah jawaban separuh materi berikutnya. ¦ $10^{17}$ is 7 decades above $n_i$: $+7\cdot60=420$ mV. $10^{15}$ p-type is 5 decades: $-300$ mV. Join them and the difference is 0.72 V. That already answers half of the next lesson.
}
{= Basis BJT didoping dari $10^{18}$ turun eksponensial ke $10^{16}$ cm⁻³ dalam 0.1 µm. Berapa medan bawaannya, dan untuk apa? ¦ The base of a BJT is doped from $10^{18}$ falling exponentially to $10^{16}$ cm⁻³ over 0.1 µm. What is the built-in field, and what is it good for?
. Dua dekade: 119 mV dalam $10^{-5}$ cm, jadi 11.9 kV/cm dan merata, karena $\ln p$ lurus. ¦ Two decades: 119 mV over $10^{-5}$ cm, so 11.9 kV/cm, and uniform because $\ln p$ is a straight line.
. Medan ini mendorong elektron minoritas ke arah kolektor. Transitnya beberapa kali lebih cepat dari difusi saja, tanpa tegangan tambahan. ¦ The field pushes minority electrons towards the collector. Transit is several times faster than by diffusion alone, with no extra voltage.
}
& dv-tangga Elektron di sekitar loncatan doping, solusi persis Poisson-Boltzmann. Elektron merembes dari sisi yang padat, dan rembesan itu menimbulkan beda potensial 60 mV per dekade. ¦ Electrons around a doping step, the exact Poisson-Boltzmann solution. Electrons spill out of the dense side, and the spill sets up 60 mV of potential per decade.
# Tantangan ¦ Challenges
{ Loncatan doping dari $N_1$ (kiri) ke $N_2=rN_1$ (kanan). Buktikan potensial tepat di loncatannya, relatif ke sisi kiri, adalah $\frac{kT}q\left(\frac{r\ln r}{r-1}-1\right)$. ¦ The doping steps from $N_1$ (left) to $N_2=rN_1$ (right). Prove that the potential right at the step, relative to the left side, is $\frac{kT}q\left(\frac{r\ln r}{r-1}-1\right)$.
. Dengan $u=\frac{q\phi}{kT}$ dan panjang dalam $L_{D1}$: $u''=e^u-1$ di kiri dan $u''=e^u-r$ di kanan. Kalikan dengan $u'$ dan integralkan dari tempat yang jauh ($u'=0$): ¦ With $u=\frac{q\phi}{kT}$ and lengths in $L_{D1}$: $u''=e^u-1$ on the left, $u''=e^u-r$ on the right. Multiply by $u'$ and integrate from far away ($u'=0$):
= \tfrac12u'^2=e^u-u-1\ \text{(L)},\qquad\tfrac12u'^2=e^u-ru-r+r\ln r\ \text{(R)}
. Di $x=0$ medannya menyambung, jadi keduanya sama: $u(r-1)=r\ln r-r+1$. Bagi dengan $r-1$. $\blacksquare$ ¦ The field is continuous at $x=0$, so the two are equal: $u(r-1)=r\ln r-r+1$. Divide by $r-1$. $\blacksquare$
. Untuk $r=100$: $3.65\frac{kT}q=94$ mV dari total 119 mV. Sebagian besar jatuhnya ada di sisi yang dopingnya ringan. ¦ For $r=100$: $3.65\frac{kT}q=94$ mV of the total 119 mV. Most of the drop sits on the lightly doped side.
}
{ (Dari USAPhO 2019) Muatan positif mengalir di celah $d$ antara dua pelat dengan beda tegangan $V$, dan medannya datang dari muatan itu **sendiri**. Dengan $v=\mu E$, tunjukkan $J=\frac{9\epsilon\mu V^2}{8d^3}$. Kenapa bukan hukum Ohm? ¦ (After USAPhO 2019) Positive charge flows across a gap $d$ between two plates with voltage $V$, and the field comes from that charge **itself**. With $v=\mu E$, show that $J=\frac{9\epsilon\mu V^2}{8d^3}$. Why is it not Ohm's law?
. $J=\rho\mu E$ tetap, dan $\epsilon E'=\rho$: $\epsilon\mu EE'=J$, jadi $E=\sqrt{\frac{2Jx}{\epsilon\mu}}$ kalau medannya nol di pelat yang memancarkan. Integralkan: ¦ $J=\rho\mu E$ is constant and $\epsilon E'=\rho$: $\epsilon\mu EE'=J$, so $E=\sqrt{\frac{2Jx}{\epsilon\mu}}$ if the field vanishes at the emitting plate. Integrate:
= V=\frac23\sqrt{\frac{2J}{\epsilon\mu}}\,d^{3/2}\quad\Rightarrow\quad J=\frac98\frac{\epsilon\mu V^2}{d^3}\qquad\blacksquare
. Hukum Ohm butuh pembawa yang sudah ada. Di sini tegangan harus **membawa masuk** pembawanya juga, jadi satu $V$ untuk jumlahnya ($\frac{\epsilon V}{d^2}$) dan satu untuk kecepatannya. Ini hukum Mott-Gurney, dipakai mengukur mobilitas bahan OLED. Sumber: [USAPhO 2019, A3](https://www.aapt.org/physicsteam/upload/USAPhO-2019-Solutions.pdf). ¦ Ohm's law needs carriers that are already there. Here the voltage has to **bring in** the carriers as well, so one $V$ for their number ($\frac{\epsilon V}{d^2}$) and one for their speed. This is the Mott-Gurney law, used to measure mobility in OLED materials. Source: [USAPhO 2019, A3](https://www.aapt.org/physicsteam/upload/USAPhO-2019-Solutions.pdf).
}
{ Kenapa simulator menyimpan $\phi$ dan **logaritma** $n$ sebagai anu, bukan $n$? Tunjukkan apa yang salah kalau $n$ didekati lurus di antara dua titik grid yang beda potensialnya 0.5 V. ¦ Why do simulators store $\phi$ and the **logarithm** of $n$ as unknowns instead of $n$? Show what goes wrong if $n$ is taken as linear between two grid points 0.5 V apart.
. 0.5 V adalah 8.4 dekade: $n$ berubah 240 juta kali di satu sel. Rata-rata lurusnya separuh nilai yang besar, padahal $n$ di tengah sel hanya $\sqrt{n_1n_2}$, sekitar 8000 kali lebih kecil. Arusnya salah ribuan kali dan bisa berayun ke $n<0$. ¦ 0.5 V is 8.4 decades: $n$ changes 240 million times within one cell. Its linear average is half the large value, while the true mid-cell $n$ is $\sqrt{n_1n_2}$, about 8000 times smaller. The current is off by thousands and may even swing to $n<0$.
. Metode Scharfetter-Gummel mengandaikan **arusnya** yang tetap di tiap sel, lalu menyelesaikan persamaan drift-difusi persis di dalamnya. Hasilnya bobot $\frac{x}{e^x-1}$ dan $n$ yang selalu positif. Semua simulator divais memakainya sejak 1969. ¦ The Scharfetter-Gummel method assumes the **current** is constant in each cell and solves the drift-diffusion equation exactly inside it. Out come weights $\frac{x}{e^x-1}$ and an $n$ that is always positive. Every device simulator has used it since 1969.
}
? Berapa beda potensial antara daerah n dengan $10^{18}$ dan $10^{15}$ cm⁻³ dalam kesetimbangan? ¦ What is the potential difference between n regions of $10^{18}$ and $10^{15}$ cm⁻³ in equilibrium?
+ 179 mV
- 60 mV
- 1.0 V
- 0
^ Tiga dekade kali 59.5 mV. ¦ Three decades times 59.5 mV.
? Potensial tadi bisa menyalakan lampu lewat kabel? ¦ Can that potential light a lamp through wires?
+ Nggak: kontak logamnya punya beda potensial yang tepat meniadakannya ¦ No: the metal contacts have potential steps that cancel it exactly
- Bisa, sampai dopingnya habis ¦ Yes, until the doping runs out
- Bisa, asal hambatannya kecil ¦ Yes, if the resistance is low
- Nggak, karena arusnya AC ¦ No, because the current is AC
^ Benda setimbang nggak bisa melakukan kerja. ¦ An object in equilibrium cannot do work.
? Doping naik 100 kali. Panjang Debye? ¦ The doping rises a hundredfold. The Debye length?
+ Turun 10 kali ¦ Falls tenfold
- Turun 100 kali ¦ Falls a hundredfold
- Naik 10 kali ¦ Rises tenfold
- Tetap ¦ Is unchanged
^ $L_D\propto\frac1{\sqrt N}$.
? Di mana $\Delta n=\Delta p$ **gagal**? ¦ Where does $\Delta n=\Delta p$ **fail**?
+ Di daerah yang kosong pembawa ¦ In regions empty of carriers
- Di tengah batang yang disinari ¦ In the middle of an illuminated bar
- Di bahan tipe n ¦ In n-type material
- Di suhu ruang ¦ At room temperature
^ Tanpa $\sigma$, muatan nggak bisa cepat dinetralkan. ¦ Without $\sigma$, charge cannot be neutralised quickly.
? $\phi=-0.36$ V relatif ke silikon murni. Dopingnya kira-kira? ¦ $\phi=-0.36$ V relative to pure silicon. The doping is about?
+ Tipe p, $10^{16}$ ¦ p-type, $10^{16}$
- Tipe n, $10^{16}$ ¦ n-type, $10^{16}$
- Tipe p, $10^{6}$ ¦ p-type, $10^{6}$
- Tipe n, $10^{4}$ ¦ n-type, $10^{4}$
^ 6 dekade di atas $n_i$, dan tandanya negatif untuk tipe p. ¦ 6 decades above $n_i$, and the sign is negative for p-type.
? Apa yang membuat kelima persamaan itu sulit? ¦ What makes the five equations hard?
+ Hasil kali $nE$: nonlinear ¦ The product $nE$: nonlinear
- Terlalu banyak anu untuk persamaannya ¦ Too many unknowns for the equations
- Bilangan kompleks ¦ Complex numbers
- Relativitas ¦ Relativity
^ Pembawa membuat medan, dan medan menggerakkan pembawa. ¦ Carriers make the field, and the field moves the carriers.
`),
lesson('dv-sambungan', 'dv-fisika', 'Sambungan p-n setimbang ¦ The p-n junction in equilibrium', 'Tempelkan tipe p dan tipe n: muncul daerah kosong, medan, dan kapasitor yang nilainya bisa diatur tegangan. ¦ Join p-type and n-type: out come an empty region, a field, and a capacitor tuned by voltage.', String.raw`
. Begitu disambung, elektron menyeberang ke sisi p dan hole ke sisi n karena difusi. Mereka saling menghabiskan dan meninggalkan **ion** yang nggak bisa bergerak. Muatan ion itu membuat medan yang melawan. Difusinya berhenti saat medan itu tepat mengimbanginya. ¦ Once joined, electrons cross to the p side and holes to the n side by diffusion. They annihilate and leave behind **ions** that cannot move. The charge of those ions makes an opposing field. Diffusion stops when the field exactly balances it.
# Potensial bawaan ¦ The built-in potential
. Pakai aturan 60 mV dari tiap sisi: ¦ Apply the 60 mV rule on each side:
= \phi_B=\phi_n-\phi_p=\frac{kT}q\ln\frac{N_aN_d}{n_i^2}
{= $N_a=10^{17}$ dan $N_d=10^{16}$ cm⁻³. Berapa $\phi_B$? ¦ $N_a=10^{17}$ and $N_d=10^{16}$ cm⁻³. What is $\phi_B$?
. $7+6=13$ dekade: $13\cdot59.5=774$ mV. Voltmeter di kedua ujungnya tetap menunjukkan nol, karena sambungan logam ke silikon punya beda potensialnya sendiri dan jumlah semuanya nol. ¦ $7+6=13$ decades: $13\cdot59.5=774$ mV. A voltmeter across the ends still reads zero, because the metal-to-silicon contacts have steps of their own and all of them add up to zero.
}
# Daerah deplesi ¦ The depletion region
{! Lebar daerah kosongnya $W=\sqrt{\frac{2\epsilon\phi_B}q\left(\frac1{N_a}+\frac1{N_d}\right)}$. ¦ The empty region has width $W=\sqrt{\frac{2\epsilon\phi_B}q\left(\frac1{N_a}+\frac1{N_d}\right)}$.
. **Asumsi (aproksimasi deplesi):** di $-x_p<x<x_n$ nggak ada pembawa sama sekali, di luarnya netral sempurna. Dopingnya merata di tiap sisi. ¦ **Assumption (depletion approximation):** for $-x_p<x<x_n$ there are no carriers at all, outside it is perfectly neutral. The doping is uniform on each side.
. Muatannya dua kotak: $-qN_a$ dan $+qN_d$. Medan di luar nol, jadi totalnya nol: $N_ax_p=N_dx_n$. Menurut Gauss medannya segitiga dengan puncak ¦ The charge is two boxes: $-qN_a$ and $+qN_d$. The field outside is zero, so the total is zero: $N_ax_p=N_dx_n$. By Gauss the field is a triangle with peak
= E_{max}=\frac{qN_dx_n}\epsilon=\frac{qN_ax_p}\epsilon
. Beda potensialnya luas segitiga itu: $\phi_B=\frac12E_{max}W$. Dari dua syarat tadi $x_n=\frac{N_a}{N_a+N_d}W$, jadi ¦ The potential difference is the area of the triangle: $\phi_B=\frac12E_{max}W$. The two conditions give $x_n=\frac{N_a}{N_a+N_d}W$, so
= \phi_B=\frac q{2\epsilon}\frac{N_aN_d}{N_a+N_d}W^2\qquad\blacksquare
. **Batas berlakunya:** tepi yang sebenarnya melebar beberapa panjang Debye, dan koreksinya mengganti $\phi_B$ dengan $\phi_B-\frac{2kT}q$. ¦ **Where it stops:** the true edges are smeared over a few Debye lengths, and the correction replaces $\phi_B$ by $\phi_B-\frac{2kT}q$.
}
. Untuk contoh tadi $W=0.33$ µm: $x_n=0.30$ µm dan $x_p=0.03$ µm. Daerah deplesinya hampir seluruhnya di sisi yang dopingnya **ringan**. $E_{max}=47$ kV/cm. ¦ In the example $W=0.33$ µm: $x_n=0.30$ µm and $x_p=0.03$ µm. The depletion region lies almost entirely on the **lightly** doped side. $E_{max}=47$ kV/cm.
. Tegangan mundur $V_R$ menambah beda potensialnya: ganti $\phi_B$ dengan $\phi_B+V_R$. ¦ A reverse voltage $V_R$ adds to the potential difference: replace $\phi_B$ with $\phi_B+V_R$.
& dv-deplesi Muatan, medan, dan potensial di sekitar sambungan ($N_a=10^{17}$, $N_d=10^{16}$). Geser tegangan mundurnya. ¦ Charge, field and potential around the junction ($N_a=10^{17}$, $N_d=10^{16}$). Slide the reverse voltage.
# Kapasitor yang bisa diatur ¦ A tunable capacitor
{! Kapasitansi sinyal kecilnya $C_j=\frac{\epsilon}{W}$ per luas, untuk profil doping **apa pun**. ¦ The small-signal capacitance is $C_j=\frac{\epsilon}{W}$ per area, for **any** doping profile.
. **Asumsi:** aproksimasi deplesi. ¦ **Assumption:** the depletion approximation.
. Naikkan $V_R$ sedikit. Kedua tepi bergeser dan membuka muatan $+dQ$ di tepi n dan $-dQ$ di tepi p, dan di antaranya nggak ada yang berubah. Jadi medan di seluruh daerah deplesi bertambah $\frac{dQ}\epsilon$, dan $dV=\frac{dQ}\epsilon W$. $\blacksquare$ ¦ Raise $V_R$ slightly. Both edges move and uncover $+dQ$ at the n edge and $-dQ$ at the p edge, with nothing changed in between. So the field rises by $\frac{dQ}\epsilon$ throughout the depletion region, and $dV=\frac{dQ}\epsilon W$. $\blacksquare$
= C_j=\frac{C_{j0}}{\sqrt{1+V_R/\phi_B}}\quad\text{(uniform)}
. Contoh tadi: $31.2$ nF/cm² di 0 V, $11.4$ nF/cm² di 5 V. ¦ In the example: $31.2$ nF/cm² at 0 V, $11.4$ nF/cm² at 5 V.
. **Batas berlakunya:** pada tegangan maju pembawa membanjiri daerah itu dan kapasitansi difusi (materi berikutnya) mengambil alih. ¦ **Where it stops:** under forward bias carriers flood the region and the diffusion capacitance (next lesson) takes over.
}
{= Kapasitansi sebuah sambungan $p^+n$ diukur: 25 nF/cm² di 0 V dan 12.5 nF/cm² di 2.4 V. Cari $\phi_B$ dan $N_d$. ¦ The capacitance of a $p^+n$ junction is measured: 25 nF/cm² at 0 V and 12.5 nF/cm² at 2.4 V. Find $\phi_B$ and $N_d$.
. $\frac1{C^2}=\frac{2(\phi_B+V_R)}{q\epsilon N_d}$ **lurus** terhadap $V_R$. Rasionya 4: $\phi_B+2.4=4\phi_B$, jadi $\phi_B=0.8$ V. ¦ $\frac1{C^2}=\frac{2(\phi_B+V_R)}{q\epsilon N_d}$ is **linear** in $V_R$. The ratio is 4: $\phi_B+2.4=4\phi_B$, so $\phi_B=0.8$ V.
. $N_d=\frac{2\phi_BC^2}{q\epsilon}=\frac{1.6\cdot(2.5\cdot10^{-8})^2}{1.602\cdot10^{-19}\cdot1.036\cdot10^{-12}}=6.0\cdot10^{15}$ cm⁻³. Begini doping di dalam wafer diukur tanpa memotongnya. ¦ $N_d=\frac{2\phi_BC^2}{q\epsilon}=\frac{1.6\cdot(2.5\cdot10^{-8})^2}{1.602\cdot10^{-19}\cdot1.036\cdot10^{-12}}=6.0\cdot10^{15}$ cm⁻³. This is how doping inside a wafer is measured without cutting it.
}
# Tantangan ¦ Challenges
{ Silikon jebol saat medannya sekitar 400 kV/cm. Berapa tegangan mundur maksimum contoh kita, dan bagaimana dioda 1000 V dibuat? ¦ Silicon breaks down at about 400 kV/cm. What is the largest reverse voltage of our example, and how do you make a 1000 V diode?
. $E_{max}=\frac{2(\phi_B+V_R)}W$ dan rumus $W$ memberi $\phi_B+V_R=\frac{\epsilon E^2}{2q}\left(\frac1{N_a}+\frac1{N_d}\right)=56.9$ V: jebol di sekitar 56 V. ¦ $E_{max}=\frac{2(\phi_B+V_R)}W$ and the formula for $W$ give $\phi_B+V_R=\frac{\epsilon E^2}{2q}\left(\frac1{N_a}+\frac1{N_d}\right)=56.9$ V: breakdown near 56 V.
. Tegangan jebol $\propto\frac1N$ sisi yang ringan. 1000 V butuh sekitar $5\cdot10^{14}$ cm⁻³ dan daerah deplesi 50 µm. Bahan itu hambatannya besar saat maju: tegangan tinggi selalu dibayar dengan hambatan. SiC tahan medan 7 kali lebih besar, jadi untuk tegangan yang sama dopingnya bisa hampir 50 kali. ¦ Breakdown voltage goes as $\frac1N$ of the light side. 1000 V needs about $5\cdot10^{14}$ cm⁻³ and a 50 µm depletion region. That material is resistive when forward biased: high voltage is always paid for in resistance. SiC stands 7 times the field, so for the same voltage it can be doped almost 50 times as heavily.
}
{ Doping yang berubah **lurus** melewati sambungan: $N_d-N_a=ax$. Buktikan $W\propto(\phi_B+V_R)^{1/3}$. ¦ The doping changes **linearly** through the junction: $N_d-N_a=ax$. Prove that $W\propto(\phi_B+V_R)^{1/3}$.
. Simetris: deplesinya $-\frac W2$ sampai $\frac W2$. $E(x)=-\frac{qa}{2\epsilon}\left(\frac{W^2}4-x^2\right)$, dan integralnya ¦ It is symmetric: depleted from $-\frac W2$ to $\frac W2$. $E(x)=-\frac{qa}{2\epsilon}\left(\frac{W^2}4-x^2\right)$, and its integral is
= \phi_B+V_R=\frac{qa}{2\epsilon}\left(\frac{W^3}4-\frac{W^3}{12}\right)=\frac{qaW^3}{12\epsilon}\qquad\blacksquare
. Jadi $C\propto V^{-1/3}$. Pangkatnya memberi tahu profil dopingnya: $\frac12$ untuk loncatan, $\frac13$ untuk lereng. Varaktor di osilator radio sengaja dibuat berpangkat 2, supaya $f=\frac1{2\pi\sqrt{LC}}$ lurus terhadap tegangan. ¦ So $C\propto V^{-1/3}$. The exponent reveals the profile: $\frac12$ for a step, $\frac13$ for a ramp. Varactors in radio oscillators are built for exponent 2 on purpose, so that $f=\frac1{2\pi\sqrt{LC}}$ is linear in voltage.
}
{ Berapa muatan yang dibutuhkan untuk menaikkan $V_R$ dari 0 ke $V$ di sambungan yang dopingnya merata? Berapa kapasitansi **rata-ratanya**, kalau $V\gg\phi_B$? ¦ How much charge does it take to raise $V_R$ from 0 to $V$ on a uniformly doped junction? What is the **average** capacitance for $V\gg\phi_B$?
. $Q=\int_0^VC_j\,dV=2C_{j0}\phi_B\left(\sqrt{1+\frac V{\phi_B}}-1\right)$. ¦ Integrate: $Q=\int_0^VC_j\,dV=2C_{j0}\phi_B\left(\sqrt{1+\frac V{\phi_B}}-1\right)$.
. Untuk $V\gg\phi_B$: $\frac QV\to2C_{j0}\sqrt{\frac{\phi_B}V}=2C_j(V)$. Kapasitansi rata-ratanya **dua kali** nilai di ujung. Memakai $C_j(V)$ untuk menghitung tunda gerbang salah separuh. ¦ For $V\gg\phi_B$: $\frac QV\to2C_{j0}\sqrt{\frac{\phi_B}V}=2C_j(V)$. The average is **twice** the value at the end. Using $C_j(V)$ to estimate a gate delay is wrong by half.
}
? $N_a=N_d=10^{16}$. $\phi_B$ kira-kira? ¦ $N_a=N_d=10^{16}$. $\phi_B$ is about?
+ 0.71 V
- 0.36 V
- 0.96 V
- 0.60 V
^ 12 dekade kali 59.5 mV. ¦ 12 decades times 59.5 mV.
? $N_a=100N_d$. Berapa bagian deplesinya di sisi n? ¦ $N_a=100N_d$. What share of the depletion region lies on the n side?
+ 99%
- 1%
- 50%
- 90%
^ $\frac{x_n}W=\frac{N_a}{N_a+N_d}$.
? $V_R+\phi_B$ naik 4 kali. Kapasitansi sambungan merata? ¦ $V_R+\phi_B$ rises fourfold. The capacitance of a uniform junction?
+ Jadi separuh ¦ Halves
- Jadi seperempat ¦ Falls to a quarter
- Jadi dua kali ¦ Doubles
- Tetap ¦ Is unchanged
^ $W\propto\sqrt V$, $C\propto\frac1W$.
? Arus apa yang ada di sambungan setimbang? ¦ Which currents exist in a junction in equilibrium?
+ Drift dan difusi yang saling meniadakan, untuk elektron dan hole masing-masing ¦ Drift and diffusion that cancel, for electrons and holes separately
- Nggak ada pembawa yang bergerak sama sekali ¦ No carrier moves at all
- Hanya drift ¦ Drift only
- Arus elektron yang meniadakan arus hole ¦ An electron current that cancels the hole current
^ Kesetimbangan terinci: tiap jenis pembawa imbang sendiri. ¦ Detailed balance: each kind of carrier balances by itself.
? Daerah deplesi berisi muatan apa? ¦ What charge does the depletion region hold?
+ Ion doping yang diam ¦ Fixed dopant ions
- Elektron bebas ¦ Free electrons
- Elektron dan hole yang banyak ¦ Many electrons and holes
- Nggak ada muatan ¦ No charge
^ Deplesi berarti kosong **pembawa**, bukan kosong muatan. ¦ Depleted means empty of **carriers**, not of charge.
? Doping kedua sisi naik 4 kali. Medan maksimumnya ($\phi_B$ dianggap tetap)? ¦ Both dopings rise fourfold. The peak field ($\phi_B$ taken as fixed)?
+ Naik 2 kali ¦ Doubles
- Naik 4 kali ¦ Rises fourfold
- Tetap ¦ Is unchanged
- Turun 2 kali ¦ Halves
^ $E_{max}=\frac{2\phi_B}W$ dan $W\propto\frac1{\sqrt N}$. ¦ $E_{max}=\frac{2\phi_B}W$ and $W\propto\frac1{\sqrt N}$.
`),
lesson('dv-dioda', 'dv-fisika', 'Dioda bias maju ¦ The forward-biased diode', 'Turunan persamaan Shockley, dari mana $I_s$ datang, dan muatan tersimpan yang membuat dioda lambat. ¦ The Shockley equation derived, where $I_s$ comes from, and the stored charge that makes a diode slow.', String.raw`
. Tegangan maju menurunkan bukit potensial dari $\phi_B$ jadi $\phi_B-V$. Pembawa yang cukup berenergi untuk menyeberang bertambah **eksponensial**. Sampai di seberang mereka jadi minoritas, lalu berdifusi menjauh. Difusi itulah yang membatasi arusnya. ¦ A forward voltage lowers the potential hill from $\phi_B$ to $\phi_B-V$. The number of carriers with enough energy to cross grows **exponentially**. Once across they are minority carriers, and they diffuse away. That diffusion is what limits the current.
# Hukum sambungan ¦ The law of the junction
{! Di tepi daerah deplesi, konsentrasi minoritas naik jadi $p_n(x_n)=\frac{n_i^2}{N_d}e^{qV/kT}$. ¦ At the edge of the depletion region the minority concentration rises to $p_n(x_n)=\frac{n_i^2}{N_d}e^{qV/kT}$.
. **Asumsi:** arusnya jauh lebih kecil dari drift dan difusi yang hampir saling meniadakan di dalam deplesi (kuasi-kesetimbangan), dan injeksinya rendah: $p_n\ll N_d$. ¦ **Assumption:** the current is far smaller than the drift and diffusion that nearly cancel inside the depletion region (quasi-equilibrium), and injection is low: $p_n\ll N_d$.
. Kalau begitu aturan 60 mV masih berlaku menyeberangi deplesi, dengan bukit $\phi_B-V$: ¦ Then the 60 mV rule still holds across the depletion region, with a hill of $\phi_B-V$:
= p_n(x_n)=N_a\,e^{-q(\phi_B-V)/kT}=N_a\frac{n_i^2}{N_aN_d}e^{qV/kT}=\frac{n_i^2}{N_d}e^{qV/kT}\qquad\blacksquare
. Difusinya sebesar $\frac{qD_pN_a}{L_D}\sim10^5$ A/cm², jadi arus 100 A/cm² memang gangguan kecil. ¦ The diffusion alone is about $\frac{qD_pN_a}{L_D}\sim10^5$ A/cm², so a current of 100 A/cm² really is a small disturbance.
. **Batas berlakunya:** saat $p_n$ mendekati $N_d$, mayoritasnya ikut naik dan eksponennya melemah jadi $\frac{qV}{2kT}$. ¦ **Where it stops:** as $p_n$ approaches $N_d$ the majority rises too, and the exponent weakens to $\frac{qV}{2kT}$.
}
# Persamaan Shockley ¦ The Shockley equation
{! $J=J_s\left(e^{qV/kT}-1\right)$ dengan $J_s=qn_i^2\left(\frac{D_n}{N_aW_p}+\frac{D_p}{N_dW_n}\right)$. ¦ $J=J_s\left(e^{qV/kT}-1\right)$ with $J_s=qn_i^2\left(\frac{D_n}{N_aW_p}+\frac{D_p}{N_dW_n}\right)$.
. **Asumsi:** daerah netralnya pendek ($W_n,W_p\ll L$) dengan kontak logam di ujungnya, dan nggak ada rekombinasi di dalam deplesi. ¦ **Assumption:** short neutral regions ($W_n,W_p\ll L$) with metal contacts at their ends, and no recombination inside the depletion region.
. Di sisi n, medan hampir nol dan rekombinasi diabaikan, jadi $\Delta p$ garis lurus dari $\frac{n_i^2}{N_d}(e^{qV/kT}-1)$ ke nol di kontak. Arus difusinya ¦ On the n side the field is nearly zero and recombination is neglected, so $\Delta p$ is a straight line from $\frac{n_i^2}{N_d}(e^{qV/kT}-1)$ to zero at the contact. Its diffusion current is
= J_p=qD_p\frac{\Delta p(x_n)}{W_n}=\frac{qD_pn_i^2}{N_dW_n}\left(e^{qV/kT}-1\right)
. Hal yang sama untuk elektron di sisi p. Keduanya melewati deplesi tanpa berkurang, jadi di sana arus totalnya jumlah keduanya, dan arus total sama di mana-mana. $\blacksquare$ ¦ The same for electrons on the p side. Both pass through the depletion region undiminished, so there the total is their sum, and the total current is the same everywhere. $\blacksquare$
. **Batas berlakunya:** untuk dioda panjang, ganti $W$ dengan panjang difusi $L$. Di arus kecil, rekombinasi di deplesi menambah suku $e^{qV/2kT}$; di arus besar hambatan seri mengambil sisanya. ¦ **Where it stops:** for a long diode replace $W$ by the diffusion length $L$. At low currents, recombination in the depletion region adds a term $e^{qV/2kT}$; at high currents series resistance takes the rest.
}
{= $N_a=10^{17}$, $N_d=10^{16}$, $W_n=W_p=0.5$ µm, $D_n=20$, $D_p=10$ cm²/s, luas 100 µm². Berapa $I_s$, dan berapa $V$ untuk 0.1 mA? ¦ $N_a=10^{17}$, $N_d=10^{16}$, $W_n=W_p=0.5$ µm, $D_n=20$, $D_p=10$ cm²/s, area 100 µm². What is $I_s$, and which $V$ gives 0.1 mA?
= J_s=1.602\cdot10^{-19}\cdot10^{20}\left(\frac{20}{10^{17}\cdot5\cdot10^{-5}}+\frac{10}{10^{16}\cdot5\cdot10^{-5}}\right)=3.84\cdot10^{-10}\ \tfrac{\text A}{\text{cm}^2}
. $I_s=3.84\cdot10^{-16}$ A dan $V=\frac{kT}q\ln\frac{10^{-4}}{3.84\cdot10^{-16}}=0.679$ V. Suku kedua lima kali suku pertama: arusnya didominasi pembawa yang disuntikkan dari sisi yang dopingnya **berat**. Periksa asumsinya: $p_n(x_n)=10^4e^{0.679/0.02585}=2.6\cdot10^{15}<N_d$, masih injeksi rendah. Di 1 mA sudah nggak. ¦ $I_s=3.84\cdot10^{-16}$ A and $V=\frac{kT}q\ln\frac{10^{-4}}{3.84\cdot10^{-16}}=0.679$ V. The second term is five times the first: the current is dominated by carriers injected from the **heavily** doped side. Check the assumption: $p_n(x_n)=10^4e^{0.679/0.02585}=2.6\cdot10^{15}<N_d$, still low injection. At 1 mA it no longer is.
}
& dv-iv Arus dioda contoh di skala logaritma. Garis lurusnya 60 mV per dekade. Di kiri rekombinasi (120 mV per dekade) yang menang, di kanan hambatan seri. ¦ The example diode's current on a log scale. The straight part is 60 mV per decade. On the left recombination (120 mV per decade) wins, on the right series resistance.
# Muatan tersimpan ¦ Stored charge
. Segitiga minoritas di sisi n berisi muatan $Q_p=\frac12qA\,\Delta p(x_n)\,W_n$, dan arusnya $I_p=qAD_p\frac{\Delta p(x_n)}{W_n}$. Bagi keduanya: ¦ The minority triangle on the n side holds charge $Q_p=\frac12qA\,\Delta p(x_n)\,W_n$, and its current is $I_p=qAD_p\frac{\Delta p(x_n)}{W_n}$. Divide the two:
= \tau_T=\frac{Q_p}{I_p}=\frac{W_n^2}{2D_p},\qquad C_d=\frac{dQ}{dV}=\tau_T\frac{I}{kT/q}=\tau_Tg_d
. $\tau_T$ adalah **waktu transit**: 125 ps di contoh kita. Di 0.1 mA, $C_d\approx125\ \text{ps}\cdot3.87\ \text{mS}=0.48$ pF, belasan kali kapasitansi sambungannya (31 fF). ¦ $\tau_T$ is the **transit time**: 125 ps in our example. At 0.1 mA, $C_d\approx125\ \text{ps}\cdot3.87\ \text{mS}=0.48$ pF, some fifteen times the junction capacitance (31 fF).
{= Dioda tadi mengalirkan 0.1 mA, lalu tiba-tiba ditarik mundur 0.1 mA. Berapa lama ia **tetap menghantar** ke arah yang salah? ¦ That diode carries 0.1 mA and is suddenly pulled backwards with 0.1 mA. For how long does it **keep conducting** the wrong way?
. Muatannya $Q=I\tau_T=12.5$ fC. Selama muatan itu ada, hukum sambungan bilang tegangannya masih positif. Arus mundur 0.1 mA mengurasnya dalam sekitar $\frac{12.5\ \text{fC}}{0.1\ \text{mA}}=125$ ps. ¦ The charge is $Q=I\tau_T=12.5$ fC. While it is there, the law of the junction says the voltage is still positive. A reverse 0.1 mA drains it in about $\frac{12.5\ \text{fC}}{0.1\ \text{mA}}=125$ ps.
. Dioda daya punya $\tau$ mikrosekon dan pulih selambat itu juga. Dioda Schottky nggak menyuntikkan minoritas sama sekali, jadi nggak punya masalah ini. ¦ Power diodes have $\tau$ of microseconds and recover just as slowly. A Schottky diode injects no minority carriers at all, so it does not have the problem.
}
# Tantangan ¦ Challenges
{ Arusnya dijaga tetap. Buktikan $\frac{dV}{dT}=\frac{V-\frac{E_g}q-3\frac{kT}q}{T}$ dan hitung di 0.7 V. ¦ The current is held constant. Prove $\frac{dV}{dT}=\frac{V-\frac{E_g}q-3\frac{kT}q}{T}$ and evaluate it at 0.7 V.
. $I=I_se^{qV/kT}$ dengan $I_s\propto n_i^2\propto T^3e^{-E_g/kT}$ ($D$ dianggap tetap). Ambil logaritma dan turunkan, dengan $I$ tetap: ¦ $I=I_se^{qV/kT}$ with $I_s\propto n_i^2\propto T^3e^{-E_g/kT}$ ($D$ taken as constant). Take logarithms and differentiate at constant $I$:
= 0=\frac3T+\frac{E_g}{kT^2}+\frac q{kT}\frac{dV}{dT}-\frac{qV}{kT^2}\qquad\blacksquare
. Di 300 K: $\frac{0.7-1.12-0.078}{300}=-1.66$ mV/K. Ini termometer di dalam setiap prosesor. ¦ At 300 K: $\frac{0.7-1.12-0.078}{300}=-1.66$ mV/K. This is the thermometer inside every processor.
}
{ Dua dioda yang sama dialiri $I$ dan $8I$. Buktikan beda tegangannya sebanding suhu mutlak dan nggak bergantung $I_s$, lalu gabungkan dengan soal tadi jadi acuan yang nggak peduli suhu. ¦ Two equal diodes carry $I$ and $8I$. Prove that their voltage difference is proportional to absolute temperature and independent of $I_s$, then combine it with the previous problem into a reference that ignores temperature.
. $\Delta V=\frac{kT}q\ln8=53.8$ mV di 300 K, naik $0.179$ mV/K. $I_s$ dan luasnya hilang dari rasionya. ¦ $\Delta V=\frac{kT}q\ln8=53.8$ mV at 300 K, rising by $0.179$ mV/K. $I_s$ and the area drop out of the ratio.
. Kalikan dengan $K=\frac{1.66}{0.179}=9.27$ dan jumlahkan: $V+K\Delta V=0.7+0.498=1.20$ V, dengan kemiringan nol. Nilainya selalu dekat $\frac{E_g}q$, karena $V+\frac{3kT}q-\frac{E_g}q=T\frac{dV}{dT}$: ini **acuan celah pita**, ada di hampir semua chip. ¦ Multiply by $K=\frac{1.66}{0.179}=9.27$ and add: $V+K\Delta V=0.7+0.498=1.20$ V, with zero slope. The value is always close to $\frac{E_g}q$, because $V+\frac{3kT}q-\frac{E_g}q=T\frac{dV}{dT}$: the **bandgap reference** in almost every chip.
}
{ Kurva dari pengukuran: 0.40 V memberi 1.05 nA, 0.52 V memberi 100 nA. Berapa faktor idealitasnya $n$ di $I\propto e^{qV/nkT}$, dan mekanisme apa yang dominan? ¦ From a measurement: 0.40 V gives 1.05 nA, 0.52 V gives 100 nA. What is the ideality factor $n$ in $I\propto e^{qV/nkT}$, and which mechanism dominates?
= n=\frac{0.12}{0.02585\cdot\ln\frac{100}{1.05}}=\frac{0.12}{0.1178}=1.02
. Difusi yang hampir ideal. Kalau hasilnya mendekati 2, rekombinasi di daerah deplesi yang menang, tanda sambungannya banyak cacat. ¦ Nearly ideal diffusion. A result close to 2 would mean recombination in the depletion region wins, the sign of a junction full of defects.
}
? Arus dioda ideal naik 1000 kali. Tegangannya naik? ¦ The current of an ideal diode rises a thousandfold. Its voltage rises by?
+ 179 mV
- 60 mV
- 1000 kali ¦ A factor of 1000
- 0.7 V
^ Tiga dekade. ¦ Three decades.
? Sambungan $p^+n$ (sisi p berat). Arus majunya kebanyakan? ¦ A $p^+n$ junction (heavy p side). Its forward current is mostly?
+ Hole yang disuntikkan ke sisi n ¦ Holes injected into the n side
- Elektron yang disuntikkan ke sisi p ¦ Electrons injected into the p side
- Drift ion ¦ Drift of ions
- Setengah-setengah ¦ Half and half
^ $J_p\propto\frac1{N_d}$ dan $J_n\propto\frac1{N_a}$. ¦ $J_p\propto\frac1{N_d}$ and $J_n\propto\frac1{N_a}$.
? Suhu naik 10 K, tegangan tetap 0.6 V. Arusnya naik kira-kira? ¦ The temperature rises by 10 K at a fixed 0.6 V. The current grows by roughly?
+ 2 kali ¦ A factor of 2
- 1.03 kali ¦ A factor of 1.03
- 100 kali ¦ A factor of 100
- Turun separuh ¦ It halves
^ $\frac{dV}{dT}\approx-2$ mV/K, jadi seperti menambah 20 mV: $e^{20/25.85}=2.2$. ¦ $\frac{dV}{dT}\approx-2$ mV/K, so it is like adding 20 mV: $e^{20/25.85}=2.2$.
? Tegangan mundur 5 V di dioda ideal. Arusnya? ¦ A reverse voltage of 5 V on an ideal diode. The current?
+ $-I_s$, nggak bergantung tegangan ¦ $-I_s$, independent of voltage
- Tepat nol ¦ Exactly zero
- $-5I_s$
- Eksponensial terhadap 5 V ¦ Exponential in 5 V
^ $e^{-193}-1\approx-1$.
? Daerah netral dipendekkan jadi separuh. Waktu transitnya? ¦ The neutral region is halved in length. The transit time?
+ Jadi seperempat ¦ Falls to a quarter
- Jadi separuh ¦ Halves
- Tetap ¦ Is unchanged
- Jadi dua kali ¦ Doubles
^ $\tau_T=\frac{W^2}{2D}$: waktu difusi selalu kuadrat jarak. ¦ $\tau_T=\frac{W^2}{2D}$: diffusion time always goes as distance squared.
? Kenapa celah pita yang lebih besar memberi tegangan nyala yang lebih besar? ¦ Why does a larger band gap mean a larger turn-on voltage?
+ $I_s\propto n_i^2\propto e^{-E_g/kT}$ jauh lebih kecil ¦ $I_s\propto n_i^2\propto e^{-E_g/kT}$ is far smaller
- Elektronnya lebih berat ¦ The electrons are heavier
- Hambatannya lebih besar ¦ The resistance is higher
- Dopingnya nggak bisa tinggi ¦ It cannot be doped heavily
^ LED biru ($E_g\approx2.8$ eV) butuh sekitar 3 V. ¦ A blue LED ($E_g\approx2.8$ eV) needs about 3 V.
`),
];
