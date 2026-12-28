// Level "deep" in textbook style: where the laws and theorems come from. Continues in deep-2.js.
// Notation: ../notation.js; drawings in drawings.js and drawings-deep.js.
import { lesson } from '../notation.js';
import { simTime } from '../blocks.js';

export const DEEP_1 = [
lesson('maxwell-kirchhoff', 'deep', 'Dari Maxwell ke Kirchhoff ¦ From Maxwell to Kirchhoff', 'Asal hukum Kirchhoff, syarat berlakunya, dan contoh ketika hukum itu gagal. ¦ Where Kirchhoff\'s laws come from, when they hold, and what it looks like when they fail.', String.raw`
. Di [bab hukum Kirchhoff](#/circuits/lessons/kirchhoff) kita menerima KCL dan KVL dari dua alasan sederhana: muatan tidak hilang, dan sebuah titik hanya punya satu tegangan. Kedua alasan itu sebenarnya hanya berlaku kira-kira. Hukum yang mendasarinya adalah persamaan Maxwell, yang mengatur semua gejala listrik dan magnet. ¦ In [the chapter on Kirchhoff's laws](#/circuits/lessons/kirchhoff) we accepted KCL and KVL for two simple reasons: charge does not vanish, and a point has only one voltage. Both reasons are in fact only approximately true. The underlying laws are Maxwell's equations, which govern all electric and magnetic phenomena.
. Bab ini menurunkan KCL dan KVL dari persamaan Maxwell, dan mencatat apa yang diabaikan di setiap langkah. Dengan begitu kita tahu kapan analisis rangkaian boleh dipercaya. Kalau integral garis dan divergensi belum kamu kenal, baca dulu [hukum Faraday](#/physics/lessons/em-faraday) dan [persamaan Maxwell](#/physics/lessons/em-maxwell) di jalur Fisika, atau ambil hasil di setiap kotak bukti tanpa membuktikannya. ¦ This chapter derives KCL and KVL from Maxwell's equations and notes what is neglected at each step. That tells us when circuit analysis can be trusted. If line integrals and divergence are new to you, first read [Faraday's law](#/physics/lessons/em-faraday) and [Maxwell's equations](#/physics/lessons/em-maxwell) in the Physics track, or accept the result of each proof box without the proof.
# Besaran yang dipakai ¦ The quantities used
| Simbol ¦ Symbol | Nama ¦ Name | Satuan ¦ Unit
| $\mathbf E$ | medan listrik: gaya per muatan ¦ electric field: force per charge | V/m
| $\mathbf J$ | rapat arus: arus per luas penampang ¦ current density: current per cross-section | A/m²
| $\rho$ | rapat muatan: muatan per volume ¦ charge density: charge per volume | C/m³
| $\mathbf B$ | medan magnet ¦ magnetic field | T
| $\mathbf H$ | $\mathbf B/\mu_0$ di udara ¦ $\mathbf B/\mu_0$ in air | A/m
| $\Phi_B$ | fluks magnet: banyaknya medan magnet yang menembus sebuah luasan ¦ magnetic flux: how much magnetic field passes through a surface | Wb
# KCL: muatan yang tidak sempat menumpuk ¦ KCL: charge that has no time to pile up
. Persamaan Maxwell mengandung kekekalan muatan. Kalau arus yang keluar dari sebuah volume lebih besar daripada yang masuk, muatan di dalamnya pasti berkurang. Untuk volume yang membungkus satu simpul rangkaian, pernyataan itu menjadi: ¦ Maxwell's equations contain the conservation of charge. If more current leaves a volume than enters it, the charge inside must decrease. For a volume around one node of a circuit this statement becomes:
= \sum_k i_k=-\frac{dQ}{dt}
. Di sini $i_k$ adalah arus yang **keluar** lewat kawat ke-$k$, dan $Q$ muatan yang ada di simpul itu. ¦ Here $i_k$ is the current that **leaves** through wire $k$, and $Q$ the charge on the node.
{! Turunkan persamaan itu dari hukum Ampère-Maxwell. ¦ Derive that equation from the Ampère-Maxwell law.
. **Langkah 1.** Hukumnya $\nabla\times\mathbf H=\mathbf J+\frac{\partial\mathbf D}{\partial t}$, dengan $\mathbf D=\varepsilon\mathbf E$. Ambil divergensi kedua ruas. Divergensi dari sebuah curl selalu nol, dan $\nabla\cdot\mathbf D=\rho$ menurut hukum Gauss: ¦ **Step 1.** The law is $\nabla\times\mathbf H=\mathbf J+\frac{\partial\mathbf D}{\partial t}$, with $\mathbf D=\varepsilon\mathbf E$. Take the divergence of both sides. The divergence of a curl is always zero, and $\nabla\cdot\mathbf D=\rho$ by Gauss's law:
= 0=\nabla\cdot\mathbf J+\frac{\partial\rho}{\partial t}
. **Langkah 2.** Integralkan pada volume yang membungkus simpul. Teorema divergensi mengubah integral $\nabla\cdot\mathbf J$ menjadi arus yang menembus permukaannya. Arus itu hanya ada di kawat, jadi hasilnya $\sum_ki_k$. Integral $\rho$ adalah muatan $Q$. $\blacksquare$ ¦ **Step 2.** Integrate over a volume around the node. The divergence theorem turns the integral of $\nabla\cdot\mathbf J$ into the current through its surface. That current exists only in the wires, so it is $\sum_ki_k$. The integral of $\rho$ is the charge $Q$. $\blacksquare$
}
. Sampai di sini tidak ada pendekatan. KCL menambahkan satu asumsi, yaitu $\frac{dQ}{dt}\approx0$. Seberapa baik asumsi itu? Setiap simpul membentuk kapasitor kecil dengan benda-benda di sekitarnya. ¦ So far nothing has been approximated. KCL adds one assumption, $\frac{dQ}{dt}\approx0$. How good is it? Every node forms a small capacitor with the objects around it.
: Kapasitansi parasit ¦ Parasitic capacitance :: Kapasitansi $C_p$ yang tidak sengaja ada antara sebuah simpul dan sekitarnya, karena setiap dua penghantar yang terpisah membentuk kapasitor. Nilainya biasanya beberapa pikofarad. ¦ The unintended capacitance $C_p$ between a node and its surroundings, which exists because any two separated conductors form a capacitor. It is typically a few picofarads.
. Muatan simpulnya $Q=C_pv$, jadi arus yang "hilang" dari KCL adalah $C_p\frac{dv}{dt}$. ¦ The charge on the node is $Q=C_pv$, so the current "missing" from KCL is $C_p\frac{dv}{dt}$.
{= Tegangan sebuah simpul dengan $C_p=1$ pF naik 1 V. Berapa arus yang hilang kalau kenaikannya berlangsung 1 µs? Kalau 100 ps? ¦ The voltage of a node with $C_p=1$ pF rises by 1 V. How much current is missing if the rise takes 1 µs? If it takes 100 ps?
. Untuk 1 µs: $10^{-12}\cdot\frac1{10^{-6}}=1$ µA. Dalam rangkaian dengan arus beberapa miliampere, angka ini boleh diabaikan. ¦ For 1 µs: $10^{-12}\cdot\frac1{10^{-6}}=1$ µA. In a circuit with currents of milliamperes this may be neglected.
. Untuk 100 ps: $10^{-12}\cdot\frac1{10^{-10}}=10$ mA. Angka ini tidak boleh diabaikan. ¦ For 100 ps: $10^{-12}\cdot\frac1{10^{-10}}=10$ mA. This may not be neglected.
}
. Cara mengatasinya sederhana: gambarlah $C_p$ sebagai kapasitor biasa di dalam rangkaian. Muatannya sekarang ada di kapasitor itu, bukan di simpul, sehingga KCL berlaku lagi. ¦ The remedy is simple: draw $C_p$ as an ordinary capacitor in the circuit. The charge now sits on that capacitor and not on the node, so KCL holds again.
# KVL: fluks yang diabaikan ¦ KVL: the flux that is neglected
. Tegangan antara dua titik adalah integral medan listrik sepanjang jalur yang menghubungkannya. Kalau kita berjalan mengelilingi loop dan kembali ke titik awal, hukum Faraday memberi: ¦ The voltage between two points is the integral of the electric field along a path that joins them. If we go around a loop and return to the start, Faraday's law gives:
= \oint\mathbf E\cdot d\boldsymbol\ell=-\frac{d\Phi_B}{dt}
. Ruas kiri adalah jumlah semua tegangan di sepanjang loop. KVL menyatakan jumlah itu nol. Jadi KVL adalah hukum Faraday dengan asumsi bahwa fluks magnet yang menembus loop **tidak berubah**. ¦ The left side is the sum of all voltages around the loop. KVL says that this sum is zero. So KVL is Faraday's law under the assumption that the magnetic flux through the loop **does not change**.
. Bagaimana dengan induktor, yang kerjanya justru bergantung pada fluks yang berubah? Untuk induktor, kita menganggap semua fluksnya berada di dalam sebuah kotak. Loop kita tidak masuk ke kotak itu, melainkan melewati bagian luarnya dari satu terminal ke terminal lain. Tegangan $L\frac{di}{dt}$ di antara kedua terminal itu sudah memuat seluruh pengaruh fluksnya. ¦ What about inductors, which work precisely by a changing flux? For an inductor we suppose that all its flux stays inside a box. Our loop does not enter the box but passes outside it, from one terminal to the other. The voltage $L\frac{di}{dt}$ between the terminals already contains the whole effect of the flux.
! Kalau ada fluks yang berubah di antara dua jalur, tegangan antara dua titik bergantung pada jalurnya. "Tegangan antara A dan B" tidak lagi satu angka. Tantangan pertama di bawah menunjukkan contohnya. ¦ If there is changing flux between two paths, the voltage between two points depends on the path. "The voltage between A and B" is no longer one number. The first challenge below shows an example.
# Syarat ketiga: rangkaiannya kecil ¦ The third condition: the circuit is small
. Perubahan medan listrik dan magnet merambat dengan kecepatan yang terbatas. Di udara kecepatannya $c=3\times10^8$ m/s, dan di papan rangkaian biasa kira-kira setengahnya. Kalau rangkaiannya kecil, perubahan di satu ujung hampir seketika terasa di ujung lain. Kalau besar, sinyal di kedua ujung kawat bisa berbeda pada saat yang sama. ¦ Changes of the electric and magnetic field travel at a finite speed. In air it is $c=3\times10^8$ m/s, and on an ordinary circuit board about half of that. In a small circuit a change at one end is felt almost at once at the other. In a large one, the signals at the two ends of a wire can differ at the same moment.
: Panjang gelombang ¦ Wavelength :: Jarak $\lambda=\frac vf$ yang ditempuh sinyal berfrekuensi $f$ dalam satu ayunan, dengan $v$ kecepatan rambatnya. ¦ The distance $\lambda=\frac vf$ that a signal of frequency $f$ travels in one oscillation, where $v$ is its speed.
: Rangkaian tergumpal ¦ Lumped circuit :: Rangkaian yang ukurannya jauh lebih kecil daripada panjang gelombang, sehingga setiap kawat boleh dianggap satu simpul. Aturan praktisnya $d\lesssim\frac\lambda{10}$. ¦ A circuit much smaller than the wavelength, so that each wire may be treated as one node. The rule of thumb is $d\lesssim\frac\lambda{10}$.
| Sinyal ¦ Signal | $f$ | $\lambda$ ($v=\frac c2$) | $\frac\lambda{10}$
| Listrik rumah ¦ Mains | 50 Hz | 3000 km | 300 km
| Audio | 20 kHz | 7.5 km | 750 m
| Wi-Fi | 2.4 GHz | 6.2 cm | 6.2 mm
. Jaringan listrik Pulau Jawa, yang panjangnya sekitar 1000 km, sudah melewati batas ini pada 50 Hz. Jalur 5 cm di papan rangkaian melewatinya pada 2,4 GHz. Untuk keadaan seperti itu dipakai teori [saluran transmisi](#/circuits/lessons/saluran-transmisi). ¦ The power grid of Java, about 1000 km long, already exceeds this limit at 50 Hz. A 5 cm trace on a circuit board exceeds it at 2.4 GHz. Such cases call for the theory of [transmission lines](#/circuits/lessons/saluran-transmisi).
# Lewat mana energi mengalir ¦ Where the energy flows
. Karena lampu menyala begitu saklar ditekan, mudah dikira elektron melaju kencang dari saklar ke lampu. Di [bab pertama](#/circuits/lessons/besaran-dasar) kita sudah melihat bahwa itu tidak benar: untuk 1 A di tembaga 1 mm² kecepatannya hanya sekitar 0,07 mm/s. Yang bergerak cepat adalah medannya, dan medan itulah yang membawa energi. ¦ Since a lamp lights as soon as the switch is pressed, it is easy to imagine electrons racing from switch to lamp. In [the first chapter](#/circuits/lessons/besaran-dasar) we saw that this is false: for 1 A in 1 mm² of copper their speed is only about 0.07 mm/s. What moves fast is the field, and it is the field that carries the energy.
: Vektor Poynting ¦ Poynting vector :: $\mathbf S=\mathbf E\times\mathbf H$, daya per satuan luas yang dibawa medan, dalam W/m². Arahnya adalah arah aliran energi. ¦ $\mathbf S=\mathbf E\times\mathbf H$, the power per unit area carried by the field, in W/m². Its direction is that of the energy flow.
{! Daya yang masuk ke resistor silinder lewat permukaannya sama dengan $VI$. ¦ The power that enters a cylindrical resistor through its surface equals $VI$.
. **Asumsi:** panjangnya $\ell$, jari-jarinya $a\ll\ell$, dan arusnya tetap. ¦ **Assumption:** its length is $\ell$, its radius $a\ll\ell$, and the current is constant.
. **Langkah 1.** Di permukaannya medan listrik sejajar sumbu, dengan besar $E=\frac V\ell$. Medan magnetnya melingkari sumbu, dengan besar $H=\frac I{2\pi a}$ menurut hukum Ampère. ¦ **Step 1.** At its surface the electric field is parallel to the axis, with size $E=\frac V\ell$. The magnetic field circles the axis, with size $H=\frac I{2\pi a}$ by Ampère's law.
. **Langkah 2.** Kedua medan itu saling tegak lurus, dan aturan tangan kanan memberi $\mathbf E\times\mathbf H$ yang mengarah **ke dalam** resistor. ¦ **Step 2.** The two fields are perpendicular, and the right-hand rule gives an $\mathbf E\times\mathbf H$ that points **into** the resistor.
. **Langkah 3.** Kalikan dengan luas selimutnya: ¦ **Step 3.** Multiply by the area of the side:
= P=\frac V\ell\cdot\frac I{2\pi a}\cdot2\pi a\ell=VI\qquad\blacksquare
. Jadi rumus $p=vi$ dalam teori rangkaian adalah ringkasan dari aliran energi di ruang sekitar komponen. ¦ So the formula $p=vi$ of circuit theory is a summary of the energy flow in the space around the component.
}
# Ringkasan ¦ Summary
| Hukum ¦ Law | Yang diabaikan ¦ What is neglected | Cara memperbaikinya ¦ The remedy
| KCL | $\frac{dQ}{dt}$ di simpul ¦ $\frac{dQ}{dt}$ on the node | gambar kapasitansi parasit ¦ draw the parasitic capacitance
| KVL | $\frac{d\Phi_B}{dt}$ lewat loop ¦ $\frac{d\Phi_B}{dt}$ through the loop | gambar induktansi ¦ draw an inductance
| keduanya ¦ both | waktu rambat ¦ travel time | saluran transmisi ¦ transmission lines
# Tantangan ¦ Challenges
{ Sebuah solenoida panjang berada di tengah loop yang terdiri dari $R_1=100$ Ω di sisi kiri dan $R_2=900$ Ω di sisi kanan. Fluksnya berubah sehingga tegangan total di sekeliling loop (ggl) 1 V. Dua voltmeter ideal dihubungkan ke **dua titik yang sama**, A dan B, tempat kedua resistor bertemu. Kabel voltmeter pertama lewat di sebelah kiri solenoida, yang kedua di sebelah kanan. Berapa yang terbaca? ¦ A long solenoid stands inside a loop made of $R_1=100$ Ω on the left and $R_2=900$ Ω on the right. Its flux changes so that the total voltage around the loop (the EMF) is 1 V. Two ideal voltmeters are connected to **the same two points** A and B, where the resistors meet. The leads of the first pass to the left of the solenoid, those of the second to the right. What do they read?
. Arus loopnya $I=\frac1{100+900}=1$ mA. ¦ The loop current is $I=\frac1{100+900}=1$ mA.
. Loop yang dibentuk voltmeter kiri dan $R_1$ tidak mengelilingi solenoida, jadi KVL berlaku di sana. Voltmeter itu menunjukkan tegangan $R_1$: 0,1 V. Dengan alasan yang sama voltmeter kanan menunjukkan tegangan $R_2$: 0,9 V. ¦ The loop formed by the left meter and $R_1$ does not enclose the solenoid, so KVL holds there. That meter shows the voltage of $R_1$: 0.1 V. By the same reasoning the right meter shows the voltage of $R_2$: 0.9 V.
. Arusnya mengelilingi loop. Jadi di satu sisi ia mengalir dari A ke B, dan di sisi lain dari B ke A. Dengan kutub yang dipasang sama, bacaannya $+0.1$ V dan $-0.9$ V. Selisihnya 1 V, persis ggl di dalam loop yang dibentuk kedua voltmeter. Kedua alat bekerja dengan benar. Yang tidak tunggal adalah "tegangan antara A dan B" itu sendiri. ¦ The current runs around the loop. So on one side it flows from A to B and on the other from B to A. With their poles connected the same way the readings are $+0.1$ V and $-0.9$ V. They differ by 1 V, exactly the EMF inside the loop formed by the two meters. Both instruments work correctly. It is "the voltage between A and B" itself that is not unique.
}
{ Seberapa cepat muatan yang berlebih menghilang dari bagian dalam sepotong logam? Turunkan, lalu hitung untuk tembaga ($\sigma=5.96\times10^7$ S/m) dan untuk kaca ($\sigma\approx10^{-12}$ S/m, $\varepsilon\approx5\varepsilon_0$). ¦ How fast does excess charge vanish from the inside of a piece of metal? Derive it, and compute it for copper ($\sigma=5.96\times10^7$ S/m) and for glass ($\sigma\approx10^{-12}$ S/m, $\varepsilon\approx5\varepsilon_0$).
. Hukum Ohm untuk bahan berbunyi $\mathbf J=\sigma\mathbf E$, dengan $\sigma$ konduktivitasnya. Hukum Gauss memberi $\nabla\cdot\mathbf E=\frac\rho\varepsilon$. Masukkan ke $\nabla\cdot\mathbf J+\frac{\partial\rho}{\partial t}=0$: ¦ Ohm's law for a material reads $\mathbf J=\sigma\mathbf E$, with $\sigma$ its conductivity. Gauss's law gives $\nabla\cdot\mathbf E=\frac\rho\varepsilon$. Put these into $\nabla\cdot\mathbf J+\frac{\partial\rho}{\partial t}=0$:
= \frac{\partial\rho}{\partial t}=-\frac\sigma\varepsilon\rho\quad\Rightarrow\quad\rho=\rho_0e^{-t\sigma/\varepsilon}
. Untuk tembaga $\frac{\varepsilon_0}\sigma=1.5\times10^{-19}$ s. Angka ini terlalu kecil untuk dipercaya, karena hukum Ohm sendiri baru berlaku untuk waktu yang lebih panjang daripada waktu antara dua tumbukan elektron, sekitar $10^{-14}$ s. Yang pasti, muatan itu pindah ke permukaan jauh lebih cepat daripada sinyal apa pun yang kita ukur. ¦ For copper $\frac{\varepsilon_0}\sigma=1.5\times10^{-19}$ s. This is too small to be believed, as Ohm's law itself only holds for times longer than the time between two electron collisions, about $10^{-14}$ s. What is certain is that the charge moves to the surface far faster than any signal we measure.
. Untuk kaca $\frac{5\varepsilon_0}\sigma\approx44$ s. Karena itu kaca yang digosok tetap bermuatan cukup lama. ¦ For glass $\frac{5\varepsilon_0}\sigma\approx44$ s. That is why rubbed glass stays charged for quite a while.
}
{ Kabel probe osiloskop dan kabel ground-nya membentuk loop seluas 10 cm² di dekat trafo. Medan magnetnya di sana 1 mT pada 100 kHz. Berapa tegangan palsu yang muncul, dan bagaimana menguranginya? ¦ The lead of an oscilloscope probe and its ground wire form a loop of 10 cm² near a transformer. The magnetic field there is 1 mT at 100 kHz. How large is the false voltage, and how can it be reduced?
. $\Phi_B=BA\cos\omega t$ dengan $BA=10^{-3}\cdot10^{-3}=10^{-6}$ Wb. Amplitudo ggl-nya $\omega BA=2\pi\cdot10^5\cdot10^{-6}=0.63$ V. ¦ $\Phi_B=BA\cos\omega t$ with $BA=10^{-3}\cdot10^{-3}=10^{-6}$ Wb. The amplitude of the EMF is $\omega BA=2\pi\cdot10^5\cdot10^{-6}=0.63$ V.
. Tegangan ini muncul walaupun ujung probe menempel pada ground. Kurangi luas loopnya: pakai kabel ground yang sangat pendek, atau pilin kedua kabel supaya fluks di lilitan yang berdekatan saling menghapus. ¦ This voltage appears even when the tip of the probe touches ground. Reduce the loop area: use a very short ground wire, or twist the two wires so that the fluxes of neighbouring turns cancel.
}
? Jumlah tegangan di sekeliling sebuah loop tidak nol. Apa penyebabnya? ¦ The voltages around a loop do not add up to zero. What is the cause?
+ Fluks magnet yang menembus loop berubah ¦ The magnetic flux through the loop is changing
- Ada elemen nonlinear di dalamnya ¦ There is a nonlinear element in it
- Arusnya terlalu besar ¦ The current is too large
- Ada sumber dependen ¦ There is a dependent source
^ KVL adalah hukum Faraday dengan $\frac{d\Phi_B}{dt}=0$. Jenis elemennya tidak berpengaruh. ¦ KVL is Faraday's law with $\frac{d\Phi_B}{dt}=0$. The kind of element does not matter.
? Simpul dengan kapasitansi parasit 2 pF naik 5 V dalam 1 ns. Berapa arus yang hilang dari KCL kalau kapasitansinya tidak digambar? ¦ A node with 2 pF of parasitic capacitance rises by 5 V in 1 ns. How much current is missing from KCL if the capacitance is not drawn?
+ 10 mA
- 10 µA
- 0.4 mA
- 2.5 mA
^ $2\times10^{-12}\cdot\frac5{10^{-9}}=10$ mA.
? Jalur 3 cm di papan rangkaian ($v=\frac c2$) membawa sinyal 500 MHz. Bolehkah ia dianggap satu simpul? ¦ A 3 cm trace on a circuit board ($v=\frac c2$) carries 500 MHz. May it be treated as one node?
+ Tepat di batas aturan $\frac\lambda{10}$ ¦ Just at the limit of the $\frac\lambda{10}$ rule
- Ya, jauh di bawah batas ¦ Yes, far below the limit
- Tidak, sepuluh kali di atas batas ¦ No, ten times above the limit
- Tidak pernah boleh di atas 100 MHz ¦ Never allowed above 100 MHz
^ $\lambda=\frac{1.5\times10^8}{5\times10^8}=30$ cm, dan sepersepuluhnya 3 cm. ¦ $\lambda=\frac{1.5\times10^8}{5\times10^8}=30$ cm, and a tenth of it is 3 cm.
? KCL adalah akibat dari… ¦ KCL is a consequence of…
+ kekekalan muatan, dengan muatan simpul dianggap tetap ¦ the conservation of charge, with the node charge taken as constant
- kekekalan energi ¦ the conservation of energy
- hukum Ohm ¦ Ohm's law
- hukum Faraday ¦ Faraday's law
^ Yang diabaikan adalah $\frac{dQ}{dt}$ di simpul. ¦ What is neglected is $\frac{dQ}{dt}$ on the node.
? Dari mana energi masuk ke dalam resistor? ¦ From where does the energy enter a resistor?
+ Dari samping, lewat medan di sekitarnya ¦ From the side, through the surrounding field
- Dari ujungnya, dibawa elektron yang cepat ¦ From its end, carried by fast electrons
- Dari dalam logamnya sendiri ¦ From the metal itself
- Dari ground ¦ From ground
^ $\mathbf E\times\mathbf H$ mengarah tegak lurus ke dalam permukaan sampingnya. ¦ $\mathbf E\times\mathbf H$ points perpendicularly into its side surface.
? Mengapa KVL tetap berlaku untuk loop yang berisi induktor? ¦ Why does KVL still hold for a loop with an inductor?
+ Loopnya lewat di luar induktor, dan pengaruh fluksnya sudah ada di $L\frac{di}{dt}$ ¦ The loop passes outside the inductor, and the effect of its flux is contained in $L\frac{di}{dt}$
- Fluks induktor tidak pernah berubah ¦ The flux of an inductor never changes
- Induktor tidak punya medan magnet ¦ An inductor has no magnetic field
- Hukum Faraday tidak berlaku untuk kumparan ¦ Faraday's law does not apply to coils
^ Itulah arti model elemen tergumpal. ¦ That is what the lumped element model means.
`),

lesson('graf-mna', 'deep', 'Graf, Tellegen, dan MNA ¦ Graphs, Tellegen and MNA', 'Menulis hukum Kirchhoff sebagai matriks, dan cara simulator rangkaian menyelesaikannya. ¦ Writing Kirchhoff\'s laws as matrices, and how a circuit simulator solves them.', String.raw`
. [Analisis simpul](#/circuits/lessons/analisis-simpul) adalah langkah-langkah yang kita kerjakan dengan tangan. Untuk seribu simpul, langkah itu harus dikerjakan komputer, dan kita ingin yakin bahwa jawabannya ada dan hanya satu. Untuk itu hukum Kirchhoff ditulis dengan matriks. Kalau perkalian matriks belum kamu kenal, mulailah dari [aljabar linear](#/math). ¦ [Nodal analysis](#/circuits/lessons/analisis-simpul) is a series of steps that we carry out by hand. For a thousand nodes a computer must do them, and we want to be sure that a solution exists and that there is only one. For this we write Kirchhoff's laws with matrices. If matrix multiplication is new to you, begin with [linear algebra](#/math).
# Rangkaian sebagai graf ¦ A circuit as a graph
. Hukum Kirchhoff tidak menyebut jenis elemen. Yang dipakai hanya cara elemen-elemen itu terhubung. Jadi kita boleh mengganti setiap elemen dengan sebuah garis. ¦ Kirchhoff's laws do not mention the kind of element. They only use how the elements are connected. So we may replace every element by a line.
: Graf berarah ¦ Directed graph :: Kumpulan titik (simpul) yang dihubungkan garis (cabang), dan setiap cabang diberi arah. Banyak simpul ditulis $n$, banyak cabang $b$. ¦ A set of points (nodes) joined by lines (branches), each branch having a direction. The number of nodes is $n$, the number of branches $b$.
. Arah cabang adalah arah acuan arusnya. Tegangan cabang diukur dari pangkal ke ujungnya, sesuai konvensi tanda pasif. Satu simpul dipilih sebagai ground. ¦ The direction of a branch is the reference direction of its current. The branch voltage is measured from its start to its end, following the passive sign convention. One node is chosen as ground.
: Matriks insidensi ¦ Incidence matrix :: Matriks $A$ dengan satu baris untuk setiap simpul selain ground dan satu kolom untuk setiap cabang. Isinya $+1$ kalau cabang itu keluar dari simpulnya, $-1$ kalau masuk, dan 0 kalau tidak terhubung. ¦ The matrix $A$ with one row for each node other than ground and one column for each branch. An entry is $+1$ if the branch leaves the node, $-1$ if it enters, and 0 if they are not connected.
{= Tiga cabang: cabang 1 dari simpul 1 ke ground, cabang 2 dari simpul 1 ke simpul 2, cabang 3 dari simpul 2 ke ground. Tulis $A$, lalu baca KCL dan KVL darinya. ¦ Three branches: branch 1 from node 1 to ground, branch 2 from node 1 to node 2, branch 3 from node 2 to ground. Write $A$, and read KCL and KVL from it.
= A=\begin{bmatrix}1&1&0\\0&-1&1\end{bmatrix}
. Baris pertama kali vektor arus: $i_1+i_2=0$, yaitu KCL di simpul 1. Baris kedua: $-i_2+i_3=0$, KCL di simpul 2. ¦ The first row times the vector of currents: $i_1+i_2=0$, which is KCL at node 1. The second row: $-i_2+i_3=0$, KCL at node 2.
. Sekarang baca kolomnya. Kolom kedua adalah $(1,-1)$, dan tegangan cabang 2 memang $e_1-e_2$, dengan $e_1$ dan $e_2$ tegangan simpulnya. ¦ Now read the columns. The second column is $(1,-1)$, and the voltage of branch 2 is indeed $e_1-e_2$, where $e_1$ and $e_2$ are the node voltages.
}
. Contoh itu menunjukkan pola yang berlaku umum. Dengan $\mathbf i$ vektor arus cabang, $\mathbf v$ vektor tegangan cabang, dan $\mathbf e$ vektor tegangan simpul: ¦ The example shows a pattern that holds in general. With $\mathbf i$ the vector of branch currents, $\mathbf v$ that of branch voltages and $\mathbf e$ that of node voltages:
= \text{KCL:}\quad A\,\mathbf i=0\qquad\qquad\text{KVL:}\quad\mathbf v=A^T\mathbf e
. $A^T$ adalah **transpos** dari $A$, yaitu matriks yang baris dan kolomnya ditukar. Perhatikan bahwa **matriks yang sama** muncul di kedua hukum. Hampir semua teorema di bab ini berasal dari kenyataan itu. ¦ $A^T$ is the **transpose** of $A$, the matrix with rows and columns exchanged. Notice that **the same matrix** appears in both laws. Almost every theorem of this chapter comes from that fact.
. Apakah persamaannya cukup? Yang dicari ada $2b$ angka, yaitu tegangan dan arus setiap cabang. KCL memberi $n-1$ persamaan, KVL memberi $b-(n-1)$ persamaan (satu untuk setiap loop yang independen), dan setiap elemen memberi satu hubungan antara $v$ dan $i$, jadi $b$ persamaan. Jumlahnya tepat $2b$. ¦ Are there enough equations? We look for $2b$ numbers, the voltage and current of each branch. KCL gives $n-1$ equations, KVL gives $b-(n-1)$ (one for every independent loop), and each element gives one relation between $v$ and $i$, so $b$ equations. The total is exactly $2b$.
# Teorema Tellegen ¦ Tellegen's theorem
. Di [bab pertama](#/circuits/lessons/besaran-dasar) kita memeriksa bahwa jumlah semua daya dalam rangkaian nol. Sekarang kita bisa membuktikannya. ¦ In [the first chapter](#/circuits/lessons/besaran-dasar) we checked that all powers in a circuit add up to zero. Now we can prove it.
{! **(Tellegen)** Kalau $\mathbf v$ memenuhi KVL dan $\mathbf i$ memenuhi KCL pada graf yang sama, maka $\mathbf v^T\mathbf i=\sum_kv_ki_k=0$. ¦ **(Tellegen)** If $\mathbf v$ satisfies KVL and $\mathbf i$ satisfies KCL on the same graph, then $\mathbf v^T\mathbf i=\sum_kv_ki_k=0$.
. Pakai $\mathbf v=A^T\mathbf e$, lalu aturan $(A^T\mathbf e)^T=\mathbf e^TA$: ¦ Use $\mathbf v=A^T\mathbf e$, and then the rule $(A^T\mathbf e)^T=\mathbf e^TA$:
= \mathbf v^T\mathbf i=(A^T\mathbf e)^T\mathbf i=\mathbf e^T(A\,\mathbf i)=\mathbf e^T\,\mathbf 0=0\qquad\blacksquare
. **Batas berlakunya:** hanya KCL dan KVL yang dipakai. Jenis elemennya bebas: resistor, dioda, transistor, bahkan elemen yang nilainya berubah terhadap waktu. ¦ **Where it stops:** only KCL and KVL were used. The elements may be of any kind: resistors, diodes, transistors, even elements that change with time.
}
. Teorema ini lebih kuat daripada kekekalan energi. $\mathbf v$ boleh diambil dari satu rangkaian dan $\mathbf i$ dari rangkaian **lain**, asal grafnya sama. Jumlah $\sum_kv_ki_k$ tetap nol, walaupun hasil kali itu tidak lagi berarti daya. Hal ini dipakai di [bab tentang teorema](#/circuits/lessons/teorema). ¦ The theorem is stronger than the conservation of energy. $\mathbf v$ may be taken from one circuit and $\mathbf i$ from **another**, as long as the graphs are the same. The sum $\sum_kv_ki_k$ is still zero, although the products no longer mean power. This is used in [the chapter on theorems](#/circuits/lessons/teorema).
# Mengapa jawabannya tunggal ¦ Why the solution is unique
. Misalkan setiap cabang berisi resistor, dan sumber arus $\mathbf j$ dimasukkan ke simpul-simpulnya. Tulis hukum Ohm sebagai $\mathbf i=G\mathbf v$, dengan $G$ matriks diagonal berisi konduktansi $\frac1{R_k}$. KCL sekarang berbunyi $A\mathbf i=\mathbf j$. Gabungkan ketiganya: ¦ Suppose that every branch holds a resistor and that source currents $\mathbf j$ are fed into the nodes. Write Ohm's law as $\mathbf i=G\mathbf v$, where $G$ is the diagonal matrix of the conductances $\frac1{R_k}$. KCL now reads $A\mathbf i=\mathbf j$. Combine the three:
= \underbrace{A\,G\,A^T}_{G_n}\,\mathbf e=\mathbf j
: Matriks konduktansi simpul ¦ Node conductance matrix :: $G_n=AGA^T$. Isi diagonalnya adalah jumlah semua konduktansi yang menempel pada simpul itu. Isi di luar diagonal adalah minus konduktansi antara kedua simpulnya. ¦ $G_n=AGA^T$. A diagonal entry is the sum of all conductances touching that node. An off-diagonal entry is minus the conductance between the two nodes.
{! Kalau semua $R_k>0$ dan setiap simpul terhubung ke ground lewat resistor, persamaan $G_n\mathbf e=\mathbf j$ punya tepat satu jawaban. ¦ If all $R_k>0$ and every node is connected to ground through resistors, the equation $G_n\mathbf e=\mathbf j$ has exactly one solution.
. **Langkah 1.** Matriks persegi punya jawaban tunggal kalau hanya $\mathbf x=0$ yang memenuhi $G_n\mathbf x=0$. Jadi itu yang harus dibuktikan. ¦ **Step 1.** A square matrix gives a unique solution if only $\mathbf x=0$ satisfies $G_n\mathbf x=0$. So this is what must be shown.
. **Langkah 2.** Anggap $\mathbf x$ sebagai tegangan simpul. Tegangan cabangnya $\mathbf u=A^T\mathbf x$, dan ¦ **Step 2.** Read $\mathbf x$ as node voltages. The branch voltages are $\mathbf u=A^T\mathbf x$, and
= \mathbf x^TG_n\mathbf x=\mathbf u^TG\,\mathbf u=\sum_k\frac{u_k^2}{R_k}
. Itu daya total yang menjadi panas. ¦ This is the total power turned into heat.
. **Langkah 3.** Kalau $G_n\mathbf x=0$, jumlah itu nol. Semua sukunya tidak negatif, jadi setiap $u_k=0$: tidak ada beda tegangan di resistor mana pun. Setiap simpul terhubung ke ground lewat resistor, jadi semuanya setegangan dengan ground, artinya $\mathbf x=0$. $\blacksquare$ ¦ **Step 3.** If $G_n\mathbf x=0$ this sum is zero. None of its terms is negative, so every $u_k=0$: no resistor has a voltage across it. Every node is connected to ground through resistors, so all are at ground potential, that is $\mathbf x=0$. $\blacksquare$
. **Batas berlakunya:** alasannya bergantung pada resistor yang selalu menyerap daya. Sumber dependen bisa memberi daya, jadi dengan sumber dependen rangkaian bisa tidak punya jawaban, atau punya banyak jawaban. ¦ **Where it stops:** the argument relies on resistors always absorbing power. Dependent sources can deliver it, so with them a circuit can have no solution, or many.
}
# MNA: cara simulator menulis persamaan ¦ MNA: how a simulator writes the equations
. Sumber tegangan tidak bisa ditulis sebagai $i=Gv$, karena arusnya bisa berapa saja. Dalam analisis dengan tangan kita memakai supersimpul. Komputer memakai cara lain yang lebih seragam. ¦ A voltage source cannot be written as $i=Gv$, because its current can be anything. By hand we used a supernode. Computers use another, more uniform method.
: Modified nodal analysis (MNA) ¦ Modified nodal analysis (MNA) :: Analisis simpul dengan arus setiap sumber tegangan sebagai variabel tambahan, dan persamaan $e_a-e_b=V_s$ sebagai baris tambahan. ¦ Nodal analysis with the current of each voltage source as an extra unknown, and the equation $e_a-e_b=V_s$ as an extra row.
. Kelebihannya: setiap elemen menambahkan beberapa angka ke matriks tanpa perlu tahu tentang elemen lain. Angka-angka itu disebut **cap** (stamp) elemen tersebut. Program SPICE bekerja dengan cara ini, dan begitu juga [lab di situs ini](#/circuits/lab). ¦ Its advantage: each element adds a few numbers to the matrix without knowing about the others. Those numbers are called the element's **stamp**. The program SPICE works this way, and so does [the lab on this site](#/circuits/lab).
| Elemen ¦ Element | Cap ¦ Stamp
| $R$ antara $a$ dan $b$ ¦ $R$ between $a$ and $b$ | $+\frac1R$ di $(a,a)$ dan $(b,b)$, $-\frac1R$ di $(a,b)$ dan $(b,a)$ ¦ $+\frac1R$ at $(a,a)$ and $(b,b)$, $-\frac1R$ at $(a,b)$ and $(b,a)$
| $I$ dari $a$ ke $b$ ¦ $I$ from $a$ to $b$ | ruas kanan: $-I$ di $a$, $+I$ di $b$ ¦ right side: $-I$ at $a$, $+I$ at $b$
| $V$ antara $a$ dan $b$ ¦ $V$ between $a$ and $b$ | kolom baru $\pm1$, baris baru $\pm1$, ruas kanan $V$ ¦ new column $\pm1$, new row $\pm1$, right side $V$
| $g_mv_{cd}$ dari $a$ ke $b$ ¦ $g_mv_{cd}$ from $a$ to $b$ | $\pm g_m$ di baris $a$, $b$ dan kolom $c$, $d$ ¦ $\pm g_m$ in rows $a$, $b$ and columns $c$, $d$
{= Tulis persamaan matriks rangkaian ini langsung dari gambarnya, lalu selesaikan. ¦ Write the matrix equation of this circuit straight from the drawing, and solve it.
@ skema/nodal
. Ubah $V_1$ dan $R_1$ menjadi setara Norton: 6 A paralel 2 Ω. Sekarang semua sumbernya sumber arus. Di simpul A menempel konduktansi $\frac12$, $\frac14$, dan $\frac12$. Di simpul B menempel $\frac12$ dan 1. Di antara keduanya ada $\frac12$: ¦ Turn $V_1$ and $R_1$ into their Norton equivalent: 6 A in parallel with 2 Ω. Now all sources are current sources. Conductances $\frac12$, $\frac14$ and $\frac12$ touch node A. At node B there are $\frac12$ and 1. Between them lies $\frac12$:
= \begin{bmatrix}\tfrac54&-\tfrac12\\-\tfrac12&\tfrac32\end{bmatrix}\begin{bmatrix}V_A\\V_B\end{bmatrix}=\begin{bmatrix}6\\1.5\end{bmatrix}
. Determinannya $\frac54\cdot\frac32-\frac14=\frac{13}8$. Aturan Cramer memberi $V_A=\frac{6\cdot1.5+0.5\cdot1.5}{13/8}=6$ V dan $V_B=\frac{1.25\cdot1.5+0.5\cdot6}{13/8}=3$ V, sama dengan jawaban di bab analisis simpul. ¦ The determinant is $\frac54\cdot\frac32-\frac14=\frac{13}8$. Cramer's rule gives $V_A=\frac{6\cdot1.5+0.5\cdot1.5}{13/8}=6$ V and $V_B=\frac{1.25\cdot1.5+0.5\cdot6}{13/8}=3$ V, the same as in the chapter on nodal analysis.
}
# Ringkasan ¦ Summary
| Hasil ¦ Result | Rumus ¦ Formula | Syarat ¦ Condition
| KCL | $A\mathbf i=0$ | selalu ¦ always
| KVL | $\mathbf v=A^T\mathbf e$ | selalu ¦ always
| loop independen ¦ independent loops | $b-n+1$ | graf terhubung ¦ connected graph
| Tellegen | $\mathbf v^T\mathbf i=0$ | elemen apa pun ¦ any elements
| jawaban tunggal ¦ unique solution | $G_n\mathbf e=\mathbf j$ | $R_k>0$, tanpa sumber dependen ¦ $R_k>0$, no dependent sources
# Tantangan ¦ Challenges
. Matriks menyelesaikan rangkaian apa pun, tetapi pada rangkaian yang simetris sering ada cara yang jauh lebih pendek. Tiga soal terkenal berikut diselesaikan tanpa matriks. ¦ Matrices solve any circuit, but for symmetric ones there is often a much shorter way. The three famous problems below are solved without a matrix.
{ Dua belas resistor 1 Ω membentuk rusuk-rusuk sebuah kubus. Berapa hambatan antara dua sudut yang berseberangan lewat diagonal ruang? ¦ Twelve 1 Ω resistors form the edges of a cube. What is the resistance between two corners opposite each other along the space diagonal?
. **Langkah 1.** Masukkan arus $I$ di sudut A dan keluarkan di sudut B. Kubus tidak berubah kalau diputar 120° mengelilingi diagonal AB, jadi ketiga rusuk di A membawa arus yang sama, $\frac I3$. ¦ **Step 1.** Send a current $I$ in at corner A and take it out at corner B. The cube is unchanged by a 120° turn about the diagonal AB, so the three edges at A carry equal currents, $\frac I3$.
. **Langkah 2.** Di ujung tiap rusuk itu arusnya terbagi dua dengan alasan simetri yang sama: $\frac I6$. Lalu arus-arus itu bertemu berpasangan, dan tiga rusuk menuju B membawa $\frac I3$. ¦ **Step 2.** At the end of each of these edges the current splits in two, again by symmetry: $\frac I6$. The currents then meet in pairs, and the three edges into B carry $\frac I3$.
. **Langkah 3.** Jumlahkan tegangan sepanjang satu jalur dari A ke B: ¦ **Step 3.** Add the voltages along one path from A to B:
= V_{AB}=\frac I3+\frac I6+\frac I3=\frac56I\quad\Rightarrow\quad R=\tfrac56\ \Omega
}
{ Sebuah tangga tak hingga terdiri dari resistor seri $R$ dan resistor paralel $R$ yang berulang selamanya. Berapa hambatan masuknya? ¦ An infinite ladder consists of a series resistor $R$ and a shunt resistor $R$, repeated for ever. What is its input resistance?
. Menambahkan satu anak tangga di depan tangga tak hingga menghasilkan tangga yang sama. Jadi hambatannya $R_\infty$ memenuhi: ¦ Adding one rung in front of an infinite ladder gives the same ladder. So its resistance $R_\infty$ satisfies:
= R_\infty=R+\frac{R\,R_\infty}{R+R_\infty}\quad\Rightarrow\quad R_\infty^2-R\,R_\infty-R^2=0
. Akar positifnya $R_\infty=\frac{1+\sqrt5}2R\approx1.618R$, rasio emas. Untuk benar-benar yakin bahwa nilainya ada, perhatikan tangga berhingga dengan 1, 2, 3 anak tangga: $2R$, $\frac53R$, $\frac{13}8R$, … yang memang mendekati $1.618R$. ¦ The positive root is $R_\infty=\frac{1+\sqrt5}2R\approx1.618R$, the golden ratio. To be sure that the value exists, look at finite ladders with 1, 2, 3 rungs: $2R$, $\frac53R$, $\frac{13}8R$, … which do approach $1.618R$.
}
{ Kisi persegi tak hingga dibuat dari resistor $R$. Berapa hambatan antara dua simpul yang **bertetangga**, P dan Q? ¦ An infinite square grid is made of resistors $R$. What is the resistance between two **adjacent** nodes P and Q?
. **Langkah 1.** Masukkan 1 A di P dan biarkan arusnya pergi ke tak hingga. Keempat cabang di P setara, jadi cabang PQ membawa $\frac14$ A dari P ke Q. ¦ **Step 1.** Send 1 A in at P and let it flow away to infinity. The four branches at P are equivalent, so branch PQ carries $\frac14$ A from P to Q.
. **Langkah 2.** Sebagai keadaan kedua, ambil 1 A di Q yang datang dari tak hingga. Dengan alasan yang sama, cabang PQ membawa $\frac14$ A, juga dari P ke Q. ¦ **Step 2.** As a second situation, take 1 A out at Q, coming from infinity. By the same reasoning branch PQ carries $\frac14$ A, also from P to Q.
. **Langkah 3.** Jumlahkan kedua keadaan. Arus di tak hingga saling menghapus, jadi 1 A masuk di P dan keluar di Q. Cabang PQ membawa $\frac12$ A dan tegangannya $\frac R2$. Hambatannya $\frac R2$. ¦ **Step 3.** Superpose the two. The currents at infinity cancel, so 1 A enters at P and leaves at Q. Branch PQ carries $\frac12$ A, and the voltage across it is $\frac R2$. The resistance is $\frac R2$.
. Untuk dua simpul yang berseberangan secara diagonal jawabannya $\frac{2R}\pi$, dan simetri saja tidak cukup lagi. Di sana diperlukan deret Fourier. ¦ For two diagonal neighbours the answer is $\frac{2R}\pi$, and symmetry alone no longer suffices. That case needs Fourier series.
}
? Teorema Tellegen berlaku untuk rangkaian yang… ¦ Tellegen's theorem holds for circuits that…
+ memenuhi KCL dan KVL, elemennya apa pun ¦ obey KCL and KVL, whatever their elements
- linear saja ¦ are linear
- hanya berisi resistor ¦ contain only resistors
- tidak punya sumber dependen ¦ have no dependent sources
^ Buktinya hanya memakai $A\mathbf i=0$ dan $\mathbf v=A^T\mathbf e$. ¦ The proof uses only $A\mathbf i=0$ and $\mathbf v=A^T\mathbf e$.
? Rangkaian planar punya 6 simpul dan 10 cabang. Berapa banyak mesh-nya? ¦ A planar circuit has 6 nodes and 10 branches. How many meshes does it have?
+ 5
- 4
- 6
- 10
^ $b-n+1=10-6+1$.
? Matriks simpul sebuah rangkaian tidak simetris. Pasti ada… ¦ The node matrix of a circuit is not symmetric. There must be a…
+ sumber dependen ¦ dependent source
- kapasitor ¦ capacitor
- sumber arus independen ¦ independent current source
- resistor yang sangat besar ¦ very large resistor
^ $AGA^T$ dengan $G$ diagonal selalu simetris. ¦ $AGA^T$ with a diagonal $G$ is always symmetric.
? Sumber tegangan ideal 5 V dan 6 V dipasang paralel. Persamaan MNA-nya… ¦ Ideal voltage sources of 5 V and 6 V are connected in parallel. The MNA equations…
+ tidak punya jawaban ¦ have no solution
- memberi 5.5 V ¦ give 5.5 V
- punya banyak jawaban ¦ have many solutions
- memberi 11 V ¦ give 11 V
^ Ada baris $e_a=5$ dan baris $e_a=6$, dan keduanya bertentangan. ¦ There is a row $e_a=5$ and a row $e_a=6$, and these contradict each other.
? Apa isi diagonal matriks $G_n$ untuk simpul yang menempel pada resistor 2 Ω, 4 Ω, dan 4 Ω? ¦ What is the diagonal entry of $G_n$ for a node touched by resistors of 2 Ω, 4 Ω and 4 Ω?
+ 1 S
- 10 S
- 0.1 S
- −1 S
^ $\frac12+\frac14+\frac14$.
? Arus apa yang menjadi variabel tambahan dalam MNA? ¦ Which currents become extra unknowns in MNA?
+ Arus sumber tegangan ¦ Those of the voltage sources
- Arus semua resistor ¦ Those of all resistors
- Arus sumber arus ¦ Those of the current sources
- Tidak ada ¦ None
^ Arus resistor bisa ditulis dari tegangan simpul, arus sumber tegangan tidak bisa. ¦ Resistor currents follow from the node voltages, those of voltage sources do not.
`),

lesson('sumber-dependen', 'deep', 'Sumber dependen dan hambatan negatif ¦ Dependent sources and negative resistance', 'Sumber yang nilainya diatur dari tempat lain dalam rangkaian, dan perilaku tidak biasa yang dihasilkannya. ¦ Sources whose value is controlled from elsewhere in the circuit, and the unusual behaviour they produce.', String.raw`
. Dalam transistor, tegangan kecil di satu kaki mengatur arus yang besar di kaki lain. Dalam op-amp, selisih dua masukan mengatur tegangan keluaran. Resistor dan sumber biasa tidak bisa menggambarkan pengaturan jarak jauh seperti itu, jadi kita memerlukan elemen baru. ¦ In a transistor a small voltage at one leg controls a large current at another. In an op-amp the difference of two inputs controls the output voltage. Resistors and ordinary sources cannot describe such remote control, so we need a new element.
# Empat jenis sumber dependen ¦ The four kinds of dependent source
: Sumber dependen ¦ Dependent source :: Sumber yang nilainya sebanding dengan tegangan atau arus di tempat lain dalam rangkaian yang sama. Simbolnya berbentuk belah ketupat. ¦ A source whose value is proportional to a voltage or current elsewhere in the same circuit. Its symbol is a diamond.
. Yang diatur bisa tegangan atau arus, dan yang mengatur juga bisa tegangan atau arus. Jadi ada empat jenis. Singkatannya dibaca dari bahasa Inggris, misalnya VCCS = voltage-controlled current source. ¦ The controlled quantity can be a voltage or a current, and so can the controlling one. That makes four kinds. Their names are abbreviated, for example VCCS = voltage-controlled current source.
| Jenis ¦ Kind | Hubungan ¦ Relation | Satuan tetapannya ¦ Unit of its constant | Contoh pemakaian ¦ Example of use
| VCVS | $v_o=\mu\,v_x$ | tanpa satuan ¦ none | op-amp
| VCCS | $i_o=g_mv_x$ | siemens | MOSFET
| CCCS | $i_o=\beta\,i_x$ | tanpa satuan ¦ none | transistor BJT ¦ BJT transistor
| CCVS | $v_o=r\,i_x$ | ohm ¦ ohms | generator
. Di tabel itu $v_x$ dan $i_x$ adalah besaran yang mengatur, dan $v_o$ atau $i_o$ yang diatur. ¦ In the table $v_x$ and $i_x$ are the controlling quantities, and $v_o$ or $i_o$ the controlled ones.
! Dalam superposisi dan waktu mencari $R_{th}$, sumber dependen **tidak pernah dimatikan**. Ia bukan masukan dari luar, melainkan bagian dari hubungan di dalam rangkaian, seperti resistor. ¦ In superposition and when finding $R_{th}$, a dependent source is **never switched off**. It is not an input from outside but part of the relations inside the circuit, like a resistor.
# Hambatan yang terlihat dari satu terminal ¦ The resistance seen from a terminal
. Dengan sumber dependen, aturan seri dan paralel tidak cukup. Kita kembali ke arti hambatan yang sebenarnya, yaitu perbandingan tegangan dan arus. ¦ With dependent sources the series and parallel rules are not enough. We return to what resistance means, the ratio of voltage to current.
: Hambatan masuk ¦ Input resistance :: Perbandingan $R_{in}=\frac vi$ antara tegangan uji $v$ yang dipasang di terminal dan arus $i$ yang masuk, dengan semua sumber independen di dalam dimatikan. ¦ The ratio $R_{in}=\frac vi$ of a test voltage $v$ applied at the terminals to the current $i$ that enters, with all independent sources inside switched off.
{= Rangkaian ini adalah model sederhana sebuah transistor yang disebut **pengikut emitor**. Arus $i_b$ masuk lewat $R_b$, dan sumber dependen menambahkan $\beta i_b$ dengan $\beta=99$ ke simpul yang sama. Cari hambatan masuknya, lalu hambatan yang terlihat dari sisi $R_e$. ¦ This circuit is a simple model of a transistor stage called an **emitter follower**. The current $i_b$ enters through $R_b$, and the dependent source adds $\beta i_b$, with $\beta=99$, to the same node. Find the input resistance, and then the resistance seen from the side of $R_e$.
@ skema/follower
. **Dari masukan.** KCL di simpul $R_e$: arus yang turun adalah $i_b+\beta i_b=(\beta+1)i_b$. KVL dari masukan ke ground: ¦ **From the input.** KCL at the node of $R_e$: the current flowing down is $i_b+\beta i_b=(\beta+1)i_b$. KVL from the input to ground:
= v=i_bR_b+(\beta+1)i_bR_e\quad\Rightarrow\quad R_{in}=R_b+(\beta+1)R_e=1000+100\cdot100=11\ \text{k}\Omega
. **Dari $R_e$.** Hubungkan masukan ke ground dan pasang tegangan uji $v$ pada $R_e$. Sekarang $i_b=-\frac v{R_b}$. Arus yang masuk dari sumber uji adalah arus $R_e$ dikurangi yang datang dari kedua cabang lain: ¦ **From $R_e$.** Connect the input to ground and apply a test voltage $v$ across $R_e$. Now $i_b=-\frac v{R_b}$. The current from the test source is the current of $R_e$ minus what arrives from the other two branches:
= i=\frac v{R_e}-(\beta+1)i_b=\frac v{R_e}+(\beta+1)\frac v{R_b}
. Itu dua hambatan paralel: $R_{out}=R_e\parallel\frac{R_b}{\beta+1}=100\parallel10=9.09$ Ω. ¦ This is two resistances in parallel: $R_{out}=R_e\parallel\frac{R_b}{\beta+1}=100\parallel10=9.09$ Ω.
. **Artinya.** Faktor $\beta+1$ mengalikan hambatan ke satu arah dan membaginya ke arah lain. Bagi sumber, beban 100 Ω terasa seperti 10 kΩ. Bagi beban, sumber dengan hambatan 1 kΩ terasa seperti 10 Ω. Jadi rangkaian ini bekerja seperti penyangga. ¦ **What it means.** The factor $\beta+1$ multiplies a resistance in one direction and divides it in the other. To the source, a 100 Ω load feels like 10 kΩ. To the load, a source with 1 kΩ of resistance feels like 10 Ω. So the circuit acts as a buffer.
}
# Kalau hambatannya menjadi negatif ¦ When the resistance becomes negative
@ skema/negres Sumber dependen memasukkan arus $gv_a$ ke simpul $a$, sebanding dengan tegangan $a$ sendiri. Di gambar $g=0.25$ S. ¦ The dependent source feeds a current $gv_a$ into node $a$, proportional to the voltage of $a$ itself. In the drawing $g=0.25$ S.
{! Setara Thévenin rangkaian ini punya $V_{th}=\dfrac{V_1}{1-gR_1}$ dan $R_{th}=\dfrac{R_1}{1-gR_1}$. ¦ The Thévenin equivalent of this circuit has $V_{th}=\dfrac{V_1}{1-gR_1}$ and $R_{th}=\dfrac{R_1}{1-gR_1}$.
. **Langkah 1, terminal terbuka.** Arus lewat $R_1$ dan arus dari sumber dependen harus berjumlah nol di $a$: ¦ **Step 1, open terminals.** The current through $R_1$ and that of the dependent source must cancel at $a$:
= \frac{V_1-V_{oc}}{R_1}+gV_{oc}=0\quad\Rightarrow\quad V_{oc}=\frac{V_1}{1-gR_1}
. **Langkah 2, terminal dihubung singkat.** $v_a=0$, jadi sumber dependennya tidak memberi arus: $I_{sc}=\frac{V_1}{R_1}$. ¦ **Step 2, terminals shorted.** $v_a=0$, so the dependent source gives no current: $I_{sc}=\frac{V_1}{R_1}$.
. **Langkah 3.** $R_{th}=\frac{V_{oc}}{I_{sc}}$. $\blacksquare$ ¦ **Step 3.** $R_{th}=\frac{V_{oc}}{I_{sc}}$. $\blacksquare$
. **Batas berlakunya:** $gR_1\ne1$. ¦ **Where it stops:** $gR_1\ne1$.
}
. Untuk gambar di atas $gR_1=0.5$, jadi $V_{th}=20$ V dan $R_{th}=4$ Ω. Tegangan terbukanya dua kali tegangan sumber, karena sumber dependen juga memberi daya. Sekarang bayangkan $g$ dinaikkan: ¦ For the drawing $gR_1=0.5$, so $V_{th}=20$ V and $R_{th}=4$ Ω. The open-circuit voltage is twice that of the source, because the dependent source delivers power as well. Now imagine raising $g$:
| $g$ | $R_{th}$ | Artinya ¦ Meaning
| 0.25 S | 4 Ω | rangkaian biasa ¦ an ordinary circuit
| 0.5 S | $\infty$ | bersikap seperti sumber arus ideal ¦ behaves like an ideal current source
| 0.75 S | −4 Ω | hambatan negatif ¦ a negative resistance
: Hambatan negatif ¦ Negative resistance :: Perilaku terminal yang perubahan arusnya berlawanan dengan perubahan tegangannya, $\frac{\Delta v}{\Delta i}<0$. Elemen seperti ini **memberi** daya, sedangkan resistor biasa menyerapnya. ¦ The behaviour of a terminal whose current changes opposite to its voltage, $\frac{\Delta v}{\Delta i}<0$. Such an element **delivers** power, where an ordinary resistor absorbs it.
. Energinya tentu tidak muncul dari ketiadaan. Dalam rangkaian sungguhan energi itu berasal dari catu daya yang menghidupkan transistor atau op-amp di dalamnya. ¦ The energy does not come from nothing, of course. In a real circuit it comes from the power supply that runs the transistor or op-amp inside.
{! Kapasitor $C$ yang dipasang pada terminal dengan $R_{th}<0$ membuat rangkaiannya **tidak stabil**: tegangannya menjauh dari keadaan setimbang. ¦ A capacitor $C$ connected to a terminal with $R_{th}<0$ makes the circuit **unstable**: its voltage moves away from equilibrium.
. Tulis persamaan pengisian kapasitor dari [bab transien](#/circuits/lessons/transien): $C\frac{dv}{dt}=\frac{V_{th}-v}{R_{th}}$. Untuk simpangan $y=v-V_{th}$: ¦ Write the charging equation from [the chapter on transients](#/circuits/lessons/transien): $C\frac{dv}{dt}=\frac{V_{th}-v}{R_{th}}$. For the deviation $y=v-V_{th}$:
= \frac{dy}{dt}=-\frac y{R_{th}C}\quad\Rightarrow\quad y=y(0)\,e^{-t/R_{th}C}
. Kalau $R_{th}$ negatif, pangkatnya positif, jadi simpangan sekecil apa pun membesar secara eksponensial. $\blacksquare$ ¦ If $R_{th}$ is negative the exponent is positive, so any deviation, however small, grows exponentially. $\blacksquare$
. **Batas berlakunya:** pertumbuhan itu berhenti ketika elemen aktifnya jenuh, karena sejak saat itu modelnya tidak linear lagi. ¦ **Where it stops:** the growth ends when the active element saturates, for from then on the model is no longer linear.
}
. Sifat ini berguna sekaligus berbahaya. Osilator memulai ayunannya dengan cara ini, dan penguat yang salah rancang bisa berubah menjadi osilator. ¦ This property is both useful and dangerous. An oscillator starts its oscillation this way, and a badly designed amplifier can turn into an oscillator.
# Membuat hambatan negatif ¦ Making a negative resistance
. Satu op-amp dan tiga resistor sudah cukup. ¦ One op-amp and three resistors are enough.
@ skema/nic Konverter impedansi negatif. $R_1=R_2$, dan $R_3$ menghubungkan keluaran ke masukan $+$. ¦ A negative impedance converter. $R_1=R_2$, and $R_3$ joins the output to the $+$ input.
{= Cari hambatan masuk rangkaian itu. ¦ Find the input resistance of this circuit.
. $R_1$ dan $R_2$ membentuk [penguat tak membalik](#/circuits/lessons/op-amp) dengan penguatan $1+\frac{R_2}{R_1}=2$, jadi $v_{out}=2v_{in}$. ¦ $R_1$ and $R_2$ form [a non-inverting amplifier](#/circuits/lessons/op-amp) with a gain of $1+\frac{R_2}{R_1}=2$, so $v_{out}=2v_{in}$.
. Tidak ada arus yang masuk ke op-amp, jadi seluruh $i_{in}$ melewati $R_3$ menuju keluaran: ¦ No current enters the op-amp, so all of $i_{in}$ passes through $R_3$ to the output:
= i_{in}=\frac{v_{in}-2v_{in}}{R_3}=-\frac{v_{in}}{R_3}\quad\Rightarrow\quad R_{in}=-R_3
. Dengan $R_3=2$ kΩ dan masukan 1 V, arus 0,5 mA **keluar** dari terminal menuju sumbernya. ¦ With $R_3=2$ kΩ and a 1 V input, a current of 0.5 mA flows **out** of the terminal towards the source.
}
# Ringkasan ¦ Summary
| Yang dicari ¦ Wanted | Caranya ¦ How
| $R_{in}$ atau $R_{th}$ ¦ $R_{in}$ or $R_{th}$ | matikan sumber independen saja, pasang sumber uji, hitung $\frac vi$ ¦ switch off only independent sources, apply a test source, compute $\frac vi$
| cara lain ¦ another way | $\frac{V_{oc}}{I_{sc}}$, kalau ada sumber independen ¦ $\frac{V_{oc}}{I_{sc}}$, if there is an independent source
| $R_{th}<0$ dengan kapasitor ¦ $R_{th}<0$ with a capacitor | tidak stabil ¦ unstable
# Tantangan ¦ Challenges
{ **Pompa arus Howland.** Ambil konverter di atas dengan $R_3=R$. Hubungkan sumber $V_s$ ke masukan $+$ lewat resistor $R$, dan pasang beban $R_L$ antara masukan $+$ dan ground. Tunjukkan bahwa arus beban tidak bergantung pada $R_L$. Berapa hambatan keluarannya kalau resistornya 1% tidak tepat? ¦ **The Howland current pump.** Take the converter above with $R_3=R$. Connect a source $V_s$ to the $+$ input through a resistor $R$, and a load $R_L$ between the $+$ input and ground. Show that the load current does not depend on $R_L$. What is the output resistance if the resistors are off by 1%?
. Setara Norton dari $V_s$ dan $R$ adalah sumber arus $\frac{V_s}R$ paralel $R$. Konverternya memberi $-R$, juga paralel. Kedua konduktansi itu saling menghapus: ¦ The Norton equivalent of $V_s$ and $R$ is a current source $\frac{V_s}R$ in parallel with $R$. The converter contributes $-R$, also in parallel. The two conductances cancel:
= \frac1R+\frac1{-R}=0\quad\Rightarrow\quad I_L=\frac{V_s}R
. Yang tersisa hanya sumber arus ideal, jadi beban apa pun menerima arus yang sama. ¦ All that is left is an ideal current source, so every load receives the same current.
@ skema/howland $V_s=1$ V dan $R=1$ kΩ: beban menerima 1 mA berapa pun nilainya. ¦ $V_s=1$ V and $R=1$ kΩ: the load receives 1 mA whatever its value.
. Kalau resistornya tidak tepat, konduktansi keluarannya $\frac1{R_4}-\frac{R_2}{R_1R_3}$. Dalam kasus terburuk dengan ketelitian 1%: $\frac1R\left(\frac1{0.99}-\frac{0.99}{1.01^2}\right)=\frac{0.04}R$. Hambatan keluarannya hanya $25R$, dan tandanya bahkan bisa negatif. Penghapusan dua angka besar selalu menuntut ketelitian. ¦ If the resistors are not exact, the output conductance is $\frac1{R_4}-\frac{R_2}{R_1R_3}$. In the worst case with a tolerance of 1%: $\frac1R\left(\frac1{0.99}-\frac{0.99}{1.01^2}\right)=\frac{0.04}R$. The output resistance is only $25R$, and its sign can even be negative. Cancelling two large numbers always demands precision.
}
{ Sebuah rangkaian tanpa sumber independen berisi resistor 6 Ω antara $a$ dan ground, dan CCVS $v=2i_x$ yang seri dengan resistor 3 Ω, juga antara $a$ dan ground (kutub positif CCVS di sisi $a$). $i_x$ adalah arus yang turun lewat 6 Ω. Cari $R_{th}$ di $a$. Mengapa $\frac{V_{oc}}{I_{sc}}$ tidak bisa dipakai? ¦ A circuit without independent sources has a 6 Ω resistor between $a$ and ground, and a CCVS $v=2i_x$ in series with a 3 Ω resistor, also between $a$ and ground (positive pole of the CCVS on the side of $a$). $i_x$ is the current down through the 6 Ω. Find $R_{th}$ at $a$. Why can $\frac{V_{oc}}{I_{sc}}$ not be used?
. Tanpa sumber independen $V_{oc}=0$ dan $I_{sc}=0$, jadi hasilnya $\frac00$. ¦ Without an independent source $V_{oc}=0$ and $I_{sc}=0$, which gives $\frac00$.
. Pasang tegangan uji $v$. Maka $i_x=\frac v6$, dan arus di cabang lain $\frac{v-2i_x}3=\frac{v-v/3}3=\frac{2v}9$. Total $i=\frac v6+\frac{2v}9=\frac{7v}{18}$, jadi $R_{th}=\frac{18}7=2.57$ Ω. ¦ Apply a test voltage $v$. Then $i_x=\frac v6$, and the other branch carries $\frac{v-2i_x}3=\frac{v-v/3}3=\frac{2v}9$. In total $i=\frac v6+\frac{2v}9=\frac{7v}{18}$, so $R_{th}=\frac{18}7=2.57$ Ω.
}
{ Gulungan kawat dan kapasitor seri berayun pada frekuensi resonansinya, tetapi ayunannya padam karena hambatan kawat $r=20$ Ω. Berapa hambatan negatif yang harus dipasang seri supaya ayunannya bertahan? Apa yang terjadi kalau dipilih sedikit lebih negatif? ¦ A coil in series with a capacitor swings at its resonance frequency, but the oscillation dies out because of the wire resistance $r=20$ Ω. What negative resistance must be added in series for the oscillation to last? What happens if it is chosen slightly more negative?
. Redaman berasal dari hambatan total. Dengan $-20$ Ω totalnya nol, jadi tidak ada energi yang hilang dan ayunannya bertahan. ¦ The damping comes from the total resistance. With $-20$ Ω the total is zero, so no energy is lost and the oscillation lasts.
. Dalam praktik nilainya tidak pernah tepat. Karena itu osilator dibuat sedikit lebih negatif. Ayunannya tumbuh dari derau yang sangat kecil sampai elemen aktifnya mulai jenuh, dan di situ hambatan negatif rata-ratanya menjadi tepat $-20$ Ω. ¦ In practice the value is never exact. So oscillators are made slightly more negative. The oscillation grows out of tiny noise until the active element begins to saturate, and there the average negative resistance becomes exactly $-20$ Ω.
}
? Waktu mencari $R_{th}$ dengan sumber dependen, yang dimatikan adalah… ¦ When finding $R_{th}$ with dependent sources, one switches off…
+ hanya sumber independen ¦ only the independent sources
- semua sumber ¦ all sources
- hanya sumber dependen ¦ only the dependent sources
- tidak ada ¦ nothing
^ Setelah itu pasang sumber uji. ¦ Then a test source is applied.
? Pengikut emitor: $R_b=2$ kΩ, $\beta=199$, $R_e=50$ Ω. Berapa $R_{in}$? ¦ Emitter follower: $R_b=2$ kΩ, $\beta=199$, $R_e=50$ Ω. What is $R_{in}$?
+ 12 kΩ
- 2.05 kΩ
- 398 kΩ
- 10 kΩ
^ $2000+200\cdot50=12\,000$ Ω.
? Resistor 1 kΩ dipasang paralel dengan hambatan −1 kΩ. Berapa hambatan totalnya? ¦ A 1 kΩ resistor is connected in parallel with a resistance of −1 kΩ. What is the total?
+ Tak hingga ¦ Infinite
- 0
- 500 Ω
- −500 Ω
^ Jumlah konduktansinya nol. ¦ Their conductances add up to zero.
? Apa satuan tetapan $g_m$ pada VCCS? ¦ What is the unit of the constant $g_m$ of a VCCS?
+ Siemens ¦ Siemens
- Ohm ¦ Ohm
- Volt ¦ Volt
- Tanpa satuan ¦ No unit
^ Arus dibagi tegangan. ¦ Current divided by voltage.
? Elemen dengan hambatan −4 Ω dilewati arus 2 A. Dayanya… ¦ An element with a resistance of −4 Ω carries 2 A. Its power is…
+ −16 W, jadi ia memberi daya ¦ −16 W, so it delivers power
- 16 W, jadi ia menyerap daya ¦ 16 W, so it absorbs power
- 0
- −8 W
^ $i^2R=4\cdot(-4)$.
? $R_{th}=-10$ Ω dan $C=1$ µF. Dalam berapa lama simpangan kecil membesar $e$ kali? ¦ $R_{th}=-10$ Ω and $C=1$ µF. How long does a small deviation take to grow by a factor of $e$?
+ 10 µs
- 10 ms
- 0.1 µs
- Tidak pernah ¦ Never
^ $|R_{th}|C=10^{-5}$ s.
`),

lesson('teorema', 'deep', 'Membuktikan teorema ¦ Proving the theorems', 'Superposisi, substitusi, resiprositas, daya, dan sensitivitas dari satu gagasan: persamaannya linear. ¦ Superposition, substitution, reciprocity, power and sensitivity from one idea: the equations are linear.', String.raw`
. Di bagian dasar kita memakai superposisi dan teorema Thévenin sebagai alat. Setelah [matriks rangkaian](#/circuits/lessons/graf-mna) tersedia, semuanya bisa dibuktikan dari satu persamaan, dan beberapa teorema baru muncul dengan sendirinya. ¦ In the basic part we used superposition and Thévenin's theorem as tools. With [circuit matrices](#/circuits/lessons/graf-mna) at hand, all of them follow from one equation, and some new theorems appear along the way.
. Persamaan itu adalah $M\mathbf x=\mathbf z$. Vektor $\mathbf x$ berisi semua yang dicari, yaitu tegangan simpul dan arus sumber tegangan. Matriks $M$ berisi elemennya, termasuk sumber dependen. Vektor $\mathbf z$ berisi nilai sumber independen. ¦ That equation is $M\mathbf x=\mathbf z$. The vector $\mathbf x$ holds everything we look for: node voltages and the currents of voltage sources. The matrix $M$ holds the elements, dependent sources included. The vector $\mathbf z$ holds the values of the independent sources.
# Superposisi ¦ Superposition
{! Kalau $M$ punya invers, jawaban untuk beberapa sumber adalah jumlah jawaban untuk setiap sumber. ¦ If $M$ is invertible, the solution for several sources is the sum of the solutions for each source.
. Tulis $\mathbf z=\mathbf z_1+\mathbf z_2$, dengan sumber pertama di $\mathbf z_1$ dan sumber kedua di $\mathbf z_2$. Perkalian matriks bersifat distributif: ¦ Write $\mathbf z=\mathbf z_1+\mathbf z_2$, with the first source in $\mathbf z_1$ and the second in $\mathbf z_2$. Matrix multiplication is distributive:
= \mathbf x=M^{-1}(\mathbf z_1+\mathbf z_2)=M^{-1}\mathbf z_1+M^{-1}\mathbf z_2\qquad\blacksquare
. Sekarang terlihat mengapa sumber dependen tidak boleh dimatikan: ia berada di $M$, bukan di $\mathbf z$. Terlihat juga mengapa daya tidak bisa dijumlahkan begitu saja: daya adalah hasil kali dua isi $\mathbf x$, jadi tidak linear. ¦ Now it is clear why dependent sources may not be switched off: they are in $M$, not in $\mathbf z$. It is also clear why powers cannot simply be added: a power is a product of two entries of $\mathbf x$, and so is not linear.
}
. Ada satu pengecualian yang penting. Kalau dua sumber sinus punya frekuensi **berbeda**, daya rata-ratanya boleh dijumlahkan. Suku silangnya $\cos\omega_1t\cos\omega_2t$ adalah jumlah dua kosinus dengan frekuensi $\omega_1\pm\omega_2$, dan rata-rata keduanya nol. Perhitungan derau bergantung pada kenyataan ini. ¦ There is one important exception. If two sine sources have **different** frequencies, their average powers may be added. The cross term $\cos\omega_1t\cos\omega_2t$ is a sum of two cosines with frequencies $\omega_1\pm\omega_2$, both of which average to zero. Noise calculations rely on this.
# Teorema substitusi ¦ The substitution theorem
. Waktu membuktikan teorema Thévenin, kita memasang sumber arus sebagai pengganti beban. Mengapa itu boleh? ¦ When proving Thévenin's theorem we attached a current source in place of the load. Why is that allowed?
{! **(Substitusi)** Sebuah elemen yang dilewati arus $i$ boleh diganti sumber arus bernilai $i$, dan semua tegangan dan arus lain tidak berubah. ¦ **(Substitution)** An element carrying a current $i$ may be replaced by a current source of value $i$ without changing any other voltage or current.
. **Asumsi:** rangkaian setelah diganti punya jawaban tunggal. ¦ **Assumption:** the circuit after the replacement has a unique solution.
. Ambil jawaban rangkaian semula. Jawaban itu memenuhi KCL dan KVL, karena grafnya sama. Ia juga memenuhi hubungan semua elemen yang tidak diganti, dan di tempat sumber arus baru nilainya memang $i$. Jadi ia adalah jawaban rangkaian yang baru. Karena jawabannya tunggal, tidak ada jawaban lain. $\blacksquare$ ¦ Take the solution of the original circuit. It satisfies KCL and KVL, as the graph is the same. It also satisfies the relations of all unreplaced elements, and at the new current source its value is $i$ by construction. So it is a solution of the new circuit. As the solution is unique, there is no other. $\blacksquare$
. Elemen yang diganti tidak perlu linear. Karena itu teorema Thévenin boleh dipakai untuk beban seperti dioda. ¦ The replaced element need not be linear. That is why Thévenin's theorem may be used with loads such as diodes.
}
# Resiprositas ¦ Reciprocity
. Pasang sumber di satu tempat dan ukur akibatnya di tempat lain. Lalu tukar tempat sumber dan alat ukurnya. Apakah hasilnya sama? Untuk rangkaian yang tidak simetris, orang biasanya menjawab tidak. ¦ Put a source in one place and measure its effect in another. Then exchange the source and the meter. Is the result the same? For an unsymmetric circuit most people would say no.
: Rangkaian resiprokal ¦ Reciprocal circuit :: Rangkaian yang memberi hasil ukur yang sama kalau tempat sumber dan tempat pengukuran ditukar. ¦ A circuit that gives the same measurement when the places of source and measurement are exchanged.
{! Rangkaian yang hanya berisi resistor (atau $R$, $L$, $C$) bersifat resiprokal: arus 1 A yang masuk di simpul $k$ menghasilkan tegangan di $j$ yang sama dengan tegangan di $k$ akibat 1 A yang masuk di $j$. ¦ A circuit made only of resistors (or $R$, $L$, $C$) is reciprocal: 1 A fed into node $k$ produces a voltage at $j$ equal to the voltage at $k$ produced by 1 A fed into $j$.
. **Langkah 1.** Tegangan di $j$ akibat 1 A di $k$ adalah isi baris $j$ kolom $k$ dari $G_n^{-1}$. ¦ **Step 1.** The voltage at $j$ due to 1 A at $k$ is the entry in row $j$, column $k$ of $G_n^{-1}$.
. **Langkah 2.** $G_n=AGA^T$ dengan $G$ diagonal, jadi $G_n^T=AG^TA^T=G_n$. Matriksnya simetris. ¦ **Step 2.** $G_n=AGA^T$ with $G$ diagonal, so $G_n^T=AG^TA^T=G_n$. The matrix is symmetric.
. **Langkah 3.** Invers matriks simetris juga simetris, karena $(G_n^{-1})^T=(G_n^T)^{-1}=G_n^{-1}$. Jadi isi $(j,k)$ sama dengan isi $(k,j)$. $\blacksquare$ ¦ **Step 3.** The inverse of a symmetric matrix is symmetric too, as $(G_n^{-1})^T=(G_n^T)^{-1}=G_n^{-1}$. So entry $(j,k)$ equals entry $(k,j)$. $\blacksquare$
. **Batas berlakunya:** sumber dependen membuat matriksnya tidak simetris, jadi transistor dan penguat tidak resiprokal. Memang itu tugas penguat: meneruskan sinyal ke satu arah saja. ¦ **Where it stops:** dependent sources make the matrix unsymmetric, so transistors and amplifiers are not reciprocal. That is precisely the job of an amplifier: to pass signals in one direction only.
}
{= Pada rangkaian ini sumber 10 V ada di kiri dan arus $I_2$ diukur di kanan. Hitung $I_2$. Lalu pindahkan sumbernya ke kanan, seri dengan $R_2$, dan hitung arus di $R_1$ dengan sisi kiri dihubung singkat. ¦ In this circuit the 10 V source is on the left and the current $I_2$ is measured on the right. Find $I_2$. Then move the source to the right, in series with $R_2$, and find the current in $R_1$ with the left side shorted.
@ skema/tee
. **Sumber di kiri.** Hambatan totalnya $1+\frac{2\cdot3}{2+3}=2.2$ kΩ, jadi arusnya 4,545 mA. Pembagi arus memberi $R_2$ bagian $\frac3{3+2}$: $I_2=2.727$ mA. ¦ **Source on the left.** The total resistance is $1+\frac{2\cdot3}{2+3}=2.2$ kΩ, so the current is 4.545 mA. The current divider gives $R_2$ the share $\frac3{3+2}$: $I_2=2.727$ mA.
. **Sumber di kanan.** Hambatan totalnya $2+\frac{1\cdot3}{1+3}=2.75$ kΩ, jadi arusnya 3,636 mA. Bagian $R_1$ adalah $\frac3{3+1}$: $I_1=2.727$ mA. ¦ **Source on the right.** The total resistance is $2+\frac{1\cdot3}{1+3}=2.75$ kΩ, so the current is 3.636 mA. The share of $R_1$ is $\frac3{3+1}$: $I_1=2.727$ mA.
. Arus totalnya berbeda, tetapi hasil ukurnya persis sama. ¦ The total currents differ, yet the measured results are exactly equal.
}
. Teorema ini juga berlaku untuk medan. Akibatnya, antena yang memancar paling kuat ke suatu arah juga paling peka terhadap sinyal dari arah itu. ¦ The theorem holds for fields as well. As a consequence, an antenna that radiates most strongly in some direction is also most sensitive to signals from that direction.
# Seberapa peka daya maksimum ¦ How sensitive maximum power is
. Kita sudah tahu daya beban paling besar di $R_L=R_{th}$. Bentuk berikut juga menunjukkan apa yang hilang kalau bebannya tidak tepat. Mulai dari $P=\frac{V_{th}^2R_L}{(R_{th}+R_L)^2}$, lalu pakai $4R_{th}R_L=(R_{th}+R_L)^2-(R_L-R_{th})^2$: ¦ We already know that the load power is greatest at $R_L=R_{th}$. The following form also shows what is lost when the load is not exact. Start from $P=\frac{V_{th}^2R_L}{(R_{th}+R_L)^2}$ and use $4R_{th}R_L=(R_{th}+R_L)^2-(R_L-R_{th})^2$:
= P=\frac{V_{th}^2}{4R_{th}}\left[1-\left(\frac{R_L-R_{th}}{R_L+R_{th}}\right)^2\right]
. Pecahan di dalam kurung adalah ukuran ketidakcocokan. Untuk $R_L=2R_{th}$ nilainya $\frac13$, jadi yang hilang hanya $\frac19=11\%$. Puncaknya datar, sehingga bebannya tidak perlu tepat. Di teori saluran transmisi pecahan yang sama disebut **koefisien pantul**. ¦ The fraction in brackets measures the mismatch. For $R_L=2R_{th}$ it is $\frac13$, so only $\frac19=11\%$ is lost. The peak is flat, so the load need not be exact. In the theory of transmission lines the same fraction is called the **reflection coefficient**.
# Sensitivitas ¦ Sensitivity
. Setiap resistor punya toleransi, misalnya 1%. Seberapa besar pengaruhnya pada keluaran $v_o$? ¦ Every resistor has a tolerance, for example 1%. How much does it affect the output $v_o$?
: Sensitivitas ¦ Sensitivity :: Turunan $\frac{\partial v_o}{\partial R_k}$, yaitu perubahan keluaran per ohm perubahan pada resistor ke-$k$, dengan yang lain tetap. ¦ The derivative $\frac{\partial v_o}{\partial R_k}$, the change of the output per ohm of change in resistor $k$, with all others fixed.
. Untuk seribu resistor, cara langsungnya adalah menghitung ulang rangkaian seribu kali. Ternyata dua kali sudah cukup. ¦ For a thousand resistors the direct way is to solve the circuit again a thousand times. It turns out that solving it twice is enough.
: Rangkaian adjoin ¦ Adjoint circuit :: Rangkaian yang sama dengan semua sumber independen dimatikan dan arus 1 A dimasukkan ke simpul keluaran. Besaran di dalamnya diberi tanda topi, misalnya $\hat\imath_k$. ¦ The same circuit with all independent sources off and 1 A fed into the output node. Its quantities carry a hat, for example $\hat\imath_k$.
{! $\dfrac{\partial v_o}{\partial R_k}=\hat\imath_k\,i_k$, dengan $i_k$ arus di $R_k$ dalam rangkaian asli dan $\hat\imath_k$ arus di $R_k$ dalam rangkaian adjoin. ¦ $\dfrac{\partial v_o}{\partial R_k}=\hat\imath_k\,i_k$, where $i_k$ is the current of $R_k$ in the original circuit and $\hat\imath_k$ that in the adjoint circuit.
. **Asumsi:** hanya ada resistor dan sumber independen, dan arus kedua rangkaian diukur ke arah yang sama. ¦ **Assumption:** there are only resistors and independent sources, and both currents are measured in the same direction.
. **Langkah 1.** Ubah $R_k$ menjadi $R_k+\delta$, dengan $\delta$ kecil. Tegangan tambahannya kira-kira $\delta\,i_k$. Menurut teorema substitusi, akibatnya sama dengan memasang sumber tegangan kecil $\delta\,i_k$ seri dengan $R_k$ yang lama. ¦ **Step 1.** Change $R_k$ to $R_k+\delta$ with $\delta$ small. The extra voltage is about $\delta\,i_k$. By the substitution theorem the effect is that of a small voltage source $\delta\,i_k$ in series with the old $R_k$.
. **Langkah 2.** Menurut superposisi, perubahan keluarannya adalah tegangan akibat sumber kecil itu saja. Ubah sumbernya menjadi bentuk Norton: arus $\frac{\delta\,i_k}{R_k}$ yang paralel dengan $R_k$, mendorong arus dari ujung ke pangkalnya. ¦ **Step 2.** By superposition the change of the output is the voltage due to that small source alone. Turn it into Norton form: a current $\frac{\delta\,i_k}{R_k}$ in parallel with $R_k$, driving current from its end to its start.
. **Langkah 3.** Menurut resiprositas, tegangan keluaran akibat arus 1 A di sepanjang $R_k$ sama dengan tegangan $\hat v_k$ di $R_k$ akibat 1 A di keluaran. Jadi perubahannya $\hat v_k\cdot\frac{\delta\,i_k}{R_k}=\hat\imath_k\,i_k\,\delta$. $\blacksquare$ ¦ **Step 3.** By reciprocity the output voltage due to 1 A applied across $R_k$ equals the voltage $\hat v_k$ across $R_k$ due to 1 A at the output. So the change is $\hat v_k\cdot\frac{\delta\,i_k}{R_k}=\hat\imath_k\,i_k\,\delta$. $\blacksquare$
}
{= Periksa rumus itu untuk pembagi tegangan 12 V dengan $R_1=1$ kΩ dan $R_2=2$ kΩ, dengan keluaran di $R_2$. ¦ Check the formula for a 12 V voltage divider with $R_1=1$ kΩ and $R_2=2$ kΩ, with the output across $R_2$.
. **Rangkaian asli:** arus di $R_2$ adalah $\frac{12}{3000}=4$ mA. ¦ **Original circuit:** the current in $R_2$ is $\frac{12}{3000}=4$ mA.
. **Rangkaian adjoin:** sumber 12 V menjadi kawat, jadi 1 A di keluaran terbagi antara $R_1$ dan $R_2$. Bagian $R_2$ adalah $\frac1{1+2}=\frac13$ A. ¦ **Adjoint circuit:** the 12 V source becomes a wire, so 1 A at the output splits between $R_1$ and $R_2$. The share of $R_2$ is $\frac1{1+2}=\frac13$ A.
. Hasil kalinya $\frac13\cdot4\ \text{mA}=1.333$ mV/Ω. Turunan langsung dari $\frac{VR_2}{R_1+R_2}$ adalah $\frac{VR_1}{(R_1+R_2)^2}=\frac{12\,000}{9\times10^6}=1.333$ mV/Ω. Cocok. Jadi toleransi 1%, yaitu 20 Ω, mengubah keluaran 27 mV. ¦ The product is $\frac13\cdot4\ \text{mA}=1.333$ mV/Ω. Direct differentiation of $\frac{VR_2}{R_1+R_2}$ gives $\frac{VR_1}{(R_1+R_2)^2}=\frac{12\,000}{9\times10^6}=1.333$ mV/Ω. They agree. So a tolerance of 1%, which is 20 Ω, changes the output by 27 mV.
}
. Kalau kamu pernah melatih jaringan saraf, cara ini mungkin terasa akrab. Backpropagation bekerja dengan prinsip yang sama: satu perhitungan maju, satu perhitungan mundur dengan matriks yang ditranspos, lalu setiap turunan diperoleh dari hasil kali setempat. Dalam teori rangkaian cara ini sudah dipakai sejak 1969. ¦ If you have ever trained a neural network, this may feel familiar. Backpropagation works on the same principle: one forward calculation, one backward calculation with the transposed matrix, and then every derivative from a local product. In circuit theory the method has been in use since 1969.
# Ringkasan ¦ Summary
| Teorema ¦ Theorem | Yang dibutuhkan ¦ What it needs
| superposisi ¦ superposition | persamaan linear dengan jawaban tunggal ¦ linear equations with a unique solution
| substitusi ¦ substitution | jawaban tunggal, elemennya bebas ¦ a unique solution, any element
| Thévenin | keduanya ¦ both of these
| resiprositas ¦ reciprocity | matriks simetris: tanpa sumber dependen ¦ a symmetric matrix: no dependent sources
| Tellegen | hanya KCL dan KVL ¦ only KCL and KVL
# Tantangan ¦ Challenges
{ Sebuah kotak linear memberi 8 V pada beban 2 Ω dan 12 V pada beban 6 Ω. Berapa daya terbesar yang bisa diambil, dan berapa tegangannya pada beban 14 Ω? ¦ A linear box gives 8 V across a 2 Ω load and 12 V across a 6 Ω load. What is the greatest power that can be drawn, and what is the voltage across a 14 Ω load?
. $v=V_{th}-R_{th}i$ adalah garis lurus, jadi dua titik sudah cukup. Titiknya $(4\ \text A,\ 8\ \text V)$ dan $(2\ \text A,\ 12\ \text V)$. Kemiringannya $-2$, jadi $R_{th}=2$ Ω dan $V_{th}=8+2\cdot4=16$ V. ¦ $v=V_{th}-R_{th}i$ is a straight line, so two points suffice. They are $(4\ \text A,\ 8\ \text V)$ and $(2\ \text A,\ 12\ \text V)$. The slope is $-2$, so $R_{th}=2$ Ω and $V_{th}=8+2\cdot4=16$ V.
. $P_{maks}=\frac{16^2}{4\cdot2}=32$ W, dan pada 14 Ω tegangannya $16\cdot\frac{14}{16}=14$ V. ¦ $P_{max}=\frac{16^2}{4\cdot2}=32$ W, and at 14 Ω the voltage is $16\cdot\frac{14}{16}=14$ V.
}
{ Dalam sebuah kotak hanya ada resistor, dengan dua pasang terminal. Percobaan 1: sumber 10 V di pasangan pertama, pasangan kedua dihubung singkat, dan di sana mengalir 2 A. Percobaan 2: sumber 5 V di pasangan kedua, dan pasangan pertama dihubungkan ke sebuah sumber 4 V. Apa yang bisa dikatakan tentang arus di pasangan pertama akibat sumber 5 V saja? ¦ A box contains only resistors and has two pairs of terminals. Experiment 1: a 10 V source at the first pair, the second pair shorted, where 2 A flows. Experiment 2: a 5 V source at the second pair, and the first pair connected to a 4 V source. What can be said about the current at the first pair due to the 5 V source alone?
. Akibat sumber 5 V saja berarti sumber 4 V diganti kawat, jadi pasangan pertama dihubung singkat. Itu percobaan 1 dengan tempat yang ditukar. ¦ Due to the 5 V source alone means that the 4 V source is replaced by a wire, so the first pair is shorted. That is experiment 1 with the places exchanged.
. Menurut resiprositas, 10 V di pasangan kedua akan menghasilkan 2 A di pasangan pertama. Karena linear, 5 V menghasilkan 1 A. Arus akibat sumber 4 V sendiri tidak bisa diketahui dari data ini. ¦ By reciprocity 10 V at the second pair would produce 2 A at the first. By linearity 5 V produces 1 A. The current due to the 4 V source itself cannot be found from these data.
}
{ Buktikan resiprositas untuk pasangan sumber tegangan dan arus hubung singkat dengan teorema Tellegen, tanpa matriks. ¦ Prove reciprocity for the pair voltage source and short-circuit current with Tellegen's theorem, without matrices.
. Sebut besaran percobaan pertama $v$, $i$ dan percobaan kedua $\hat v$, $\hat\imath$. Grafnya sama, jadi $\sum v_k\hat\imath_k=0$ dan $\sum\hat v_ki_k=0$, dengan jumlah atas semua cabang termasuk kedua pasangan terminal. ¦ Call the quantities of the first experiment $v$, $i$ and those of the second $\hat v$, $\hat\imath$. The graphs are the same, so $\sum v_k\hat\imath_k=0$ and $\sum\hat v_ki_k=0$, summed over all branches including the two terminal pairs.
. Untuk setiap resistor $v_k\hat\imath_k=R_ki_k\hat\imath_k=\hat v_ki_k$. Kurangkan kedua jumlah, dan semua resistor hilang: ¦ For every resistor $v_k\hat\imath_k=R_ki_k\hat\imath_k=\hat v_ki_k$. Subtract the two sums, and all resistors cancel:
= v_1\hat\imath_1+v_2\hat\imath_2=\hat v_1i_1+\hat v_2i_2
. Percobaan pertama: $v_1=V$, $v_2=0$. Percobaan kedua: $\hat v_1=0$, $\hat v_2=V$. Yang tersisa $V\hat\imath_1=Vi_2$, jadi $\hat\imath_1=i_2$. $\blacksquare$ ¦ First experiment: $v_1=V$, $v_2=0$. Second experiment: $\hat v_1=0$, $\hat v_2=V$. What is left is $V\hat\imath_1=Vi_2$, so $\hat\imath_1=i_2$. $\blacksquare$
}
? Apakah teorema Thévenin mengharuskan bebannya linear? ¦ Does Thévenin's theorem require a linear load?
+ Tidak, hanya bagian yang diganti yang harus linear ¦ No, only the replaced part must be linear
- Ya ¦ Yes
- Ya, dan bebannya harus resistor ¦ Yes, and the load must be a resistor
- Hanya untuk arus tetap ¦ Only for constant currents
^ Bebannya diganti sumber arus lewat teorema substitusi. ¦ The load is replaced by a current source through the substitution theorem.
? $R_L=3R_{th}$. Berapa bagian dari daya maksimum yang diterima beban? ¦ $R_L=3R_{th}$. What share of the maximum power does the load receive?
+ 75%
- 33%
- 50%
- 25%
^ $1-\left(\frac24\right)^2=0.75$.
? Sumber 1 kHz saja memberi 3 W pada $R$, dan sumber 2 kHz saja memberi 5 W. Berapa daya rata-rata kalau keduanya bekerja? ¦ A 1 kHz source alone gives 3 W in $R$, and a 2 kHz source alone gives 5 W. What is the average power with both?
+ 8 W
- 15.7 W
- 4 W
- Tidak bisa ditentukan ¦ It cannot be determined
^ Frekuensinya berbeda, jadi suku silangnya rata-rata nol. ¦ The frequencies differ, so the cross term averages to zero.
? Resiprositas gagal pada rangkaian yang berisi… ¦ Reciprocity fails in circuits that contain…
+ MOSFET (VCCS) ¦ a MOSFET (a VCCS)
- induktor ¦ inductors
- kapasitor ¦ capacitors
- banyak resistor ¦ many resistors
^ Sumber dependen membuat matriksnya tidak simetris. ¦ Dependent sources make the matrix unsymmetric.
? Berapa kali rangkaian harus diselesaikan untuk memperoleh sensitivitas terhadap 500 resistor? ¦ How many times must a circuit be solved to get its sensitivity to 500 resistors?
+ 2
- 500
- 501
- 1000
^ Sekali rangkaian asli dan sekali rangkaian adjoin. ¦ Once for the original and once for the adjoint circuit.
? Mengapa daya tidak memenuhi superposisi? ¦ Why does power not obey superposition?
+ Daya adalah hasil kali dua besaran linear ¦ Power is a product of two linear quantities
- Daya selalu positif ¦ Power is always positive
- Daya bergantung pada ground ¦ Power depends on ground
- Sumber dependen memberi daya ¦ Dependent sources deliver power
^ $(i_1+i_2)^2\ne i_1^2+i_2^2$.
`),
];

// Two nodes with the same capacitor, one with a positive and one with a negative Thévenin resistance.
const dependent = DEEP_1.find((l) => l.id === 'sumber-dependen');
const making = dependent.blocks.findIndex((b) => b.type === 'h' && b.text.id === 'Membuat hambatan negatif');
dependent.blocks.splice(making, 0,
  simTime('V1 s 0 10m\nR1 s a 2\nG1 0 a a 0 0.75\nC1 a 0 1m\nG2 0 b b 0 0.25\nR2 s b 2\nC2 b 0 1m', { tEnd: 0.012, nodes: ['a', 'b'], check: [{ node: 'a', t: 0.012, v: -0.02 * (1 - Math.exp(3)), tol: 2e-3 }, { node: 'b', t: 0.012, v: 0.02 * (1 - Math.exp(-3)), tol: 1e-4 }] },
    'Sumbernya hanya 10 mV dan kapasitornya 1 mF. Dengan $g=0.25$ S (simpul b) tegangannya menetap di 20 mV. Dengan $g=0.75$ S (simpul a) tegangannya terus membesar.', 'The source is only 10 mV and the capacitors are 1 mF. With $g=0.25$ S (node b) the voltage settles at 20 mV. With $g=0.75$ S (node a) it keeps growing.'));
