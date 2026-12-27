// Chip fabrication, part 1: yield, oxidation, diffusion, ion implantation. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const FAB_HEAT = [
lesson('fb-alur', 'fb-panas', 'Alur proses dan hasil produksi ¦ Process flow and yield', 'Seribu langkah, dan setiap langkah harus hampir sempurna. ¦ A thousand steps, and each one has to be nearly perfect.', String.raw`
. Sebuah chip dibuat dengan mengulang empat hal ratusan kali: **tumbuhkan atau endapkan** lapisan, **cetak** pola dengan cahaya, **etsa** yang nggak tertutup, lalu **ubah** silikonnya (doping, panas). Semuanya di atas wafer selebar 300 mm yang berisi ratusan chip sekaligus. ¦ A chip is made by repeating four things hundreds of times: **grow or deposit** a layer, **print** a pattern with light, **etch** what is not covered, then **change** the silicon (doping, heat). All of it happens on a 300 mm wafer that carries hundreds of chips at once.
. Itu sebabnya chip murah: satu langkah mengerjakan triliunan transistor bersamaan. Dan itu sebabnya satu butir debu mahal. ¦ That is why chips are cheap: one step works on trillions of transistors together. It is also why one speck of dust is expensive.
# Berapa yang hidup? ¦ How many survive?
{! Kalau cacat mematikan jatuh acak dengan rapat $D$, chip seluas $A$ hidup dengan peluang $Y = e^{-AD}$. ¦ If killer defects fall at random with density $D$, a chip of area $A$ survives with probability $Y = e^{-AD}$.
. **Asumsi:** cacat jatuh saling bebas dan merata, dan satu cacat cukup untuk mematikan chip. ¦ **Assumption:** defects fall independently and evenly, and one is enough to kill a chip.
. Potong luasnya jadi $n$ petak kecil. Tiap petak kena dengan peluang $\frac{AD}n$, jadi semuanya bersih dengan peluang $\left(1-\frac{AD}n\right)^n \to e^{-AD}$. $\blacksquare$ ¦ Cut the area into $n$ tiny squares. Each is hit with probability $\frac{AD}n$, so all are clean with probability $\left(1-\frac{AD}n\right)^n \to e^{-AD}$. $\blacksquare$
. **Batas berlakunya:** cacat sungguhan menggerombol (satu goresan, satu sudut wafer). Lihat bukti berikutnya. ¦ **Where it stops:** real defects cluster (one scratch, one corner of the wafer). See the next proof.
}
{! Kalau $D$ sendiri bervariasi dari tempat ke tempat dengan rata-rata $\bar D$, hasilnya **selalu lebih baik**: $Y \ge e^{-A\bar D}$. Untuk variasi berdistribusi gamma dengan parameter $\alpha$, $Y = \left(1+\frac{A\bar D}\alpha\right)^{-\alpha}$. ¦ If $D$ itself varies from place to place around a mean $\bar D$, the yield is **always better**: $Y \ge e^{-A\bar D}$. For a gamma-distributed variation with parameter $\alpha$, $Y = \left(1+\frac{A\bar D}\alpha\right)^{-\alpha}$.
. **Asumsi:** $D$ hampir tetap di dalam satu chip. ¦ **Assumption:** $D$ is nearly constant within one chip.
. $e^{-AD}$ cembung terhadap $D$, jadi rata-ratanya paling kecil $e^{-A\bar D}$ (Jensen). Untuk gamma, $p(D) = \frac{D^{\alpha-1}e^{-D/\beta}}{\Gamma(\alpha)\beta^\alpha}$ dengan $\beta = \frac{\bar D}\alpha$: ¦ $e^{-AD}$ is convex in $D$, so its mean is at least $e^{-A\bar D}$ (Jensen). For the gamma, $p(D) = \frac{D^{\alpha-1}e^{-D/\beta}}{\Gamma(\alpha)\beta^\alpha}$ with $\beta = \frac{\bar D}\alpha$:
= \int_0^\infty p(D)e^{-AD}dD = \frac{1}{\Gamma(\alpha)\beta^\alpha}\int_0^\infty D^{\alpha-1}e^{-D(A+1/\beta)}dD = (1+A\beta)^{-\alpha} \qquad\blacksquare
. Cacat yang menumpuk di chip yang sudah mati nggak merugikan siapa pun. ¦ Defects that pile up on chips that are already dead hurt nobody.
. **Batas berlakunya:** $\alpha$ harus diukur dari pabriknya (biasanya 1 sampai 3). $\alpha \to \infty$ mengembalikan $e^{-AD}$. ¦ **Where it stops:** $\alpha$ has to be measured at the fab (usually 1 to 3). $\alpha \to \infty$ gives back $e^{-AD}$.
}
{= $D = 0.1$ /cm². Hasil untuk chip 8 cm²? Kalau dipotong jadi delapan *chiplet* 1 cm² yang diuji dulu? ¦ $D = 0.1$ /cm². The yield of an 8 cm² chip? And if it is split into eight 1 cm² chiplets that are tested first?
. $e^{-0.8} = 45\%$ lawan $e^{-0.1} = 90\%$. Delapan chiplet acak tetap hidup semua hanya 45%. Untungnya datang dari **menguji sebelum merakit**: yang mati dibuang satu-satu, bukan delapan-delapan. ¦ $e^{-0.8} = 45\%$ against $e^{-0.1} = 90\%$. Eight random chiplets are still all alive only 45% of the time. The gain comes from **testing before assembly**: dead ones are thrown away one by one, not eight at a time.
}
{= 600 langkah, masing-masing berhasil 99%. Hasil akhirnya? Berapa per langkah supaya akhirnya 80%? ¦ 600 steps, each 99% successful. The final yield? What must each step reach for 80% at the end?
. $0.99^{600} = 0.24\%$. Untuk 80%: $0.8^{1/600} = 99.963\%$. Nggak ada langkah yang boleh "cukup bagus". ¦ $0.99^{600} = 0.24\%$. For 80%: $0.8^{1/600} = 99.963\%$. No step may be merely "good enough".
}
& fb-hasil Hasil produksi terhadap luas chip: acak dan menggerombol. Geser rapat cacatnya. ¦ Yield against chip area: random and clustered. Move the defect density.
# Kenapa pakai baju kelinci? ¦ Why the bunny suits?
. Cacat 20 nm sudah bisa memutus kawat. Ruangan bersih menyaring udaranya terus-menerus, dan wafer berjalan di dalam kotak tertutup. Orang adalah sumber debu terbesar, jadi pabrik modern hampir nggak punya orang di dekat wafer. ¦ A 20 nm defect can already cut a wire. A cleanroom filters its air without pause, and wafers travel inside sealed boxes. People are the largest source of dust, so a modern fab has almost nobody near the wafers.
# Tantangan ¦ Challenges
{ (Ukuran chiplet terbaik) Tiap chiplet butuh luas tambahan $a$ untuk sambungannya. Buktikan ongkos silikon per luas yang berguna paling kecil di $A(A+a) = \frac aD$. Hitung untuk $a = 0.1$ cm², $D = 0.1$ /cm². ¦ (The best chiplet) Every chiplet needs extra area $a$ for its connections. Prove that silicon cost per useful area is least at $A(A+a) = \frac aD$. Work it out for $a = 0.1$ cm², $D = 0.1$ /cm².
. Ongkos $\propto \frac{A+a}{A}e^{(A+a)D}$. Turunan logaritmanya: $\frac{1}{A+a} - \frac1A + D = 0$, yaitu $\frac{a}{A(A+a)} = D$. $\blacksquare$ $A^2 + 0.1A - 1 = 0$: 0.95 cm², ongkosnya 1.23. Satu chip 8 cm² : 2.28. ¦ Cost $\propto \frac{A+a}{A}e^{(A+a)D}$. The derivative of its logarithm: $\frac{1}{A+a} - \frac1A + D = 0$, that is $\frac{a}{A(A+a)} = D$. $\blacksquare$ $A^2 + 0.1A - 1 = 0$: 0.95 cm², at a cost of 1.23. One 8 cm² chip: 2.28.
}
{ (Baris cadangan) Sebuah memori punya rata-rata $m$ cacat dan bisa mengganti sampai $s$ baris yang rusak. Hasilnya untuk $m = 1$, $s = 2$? Kenapa memori bisa dibuat dengan proses yang lebih muda dari prosesor? ¦ (Spare rows) A memory has $m$ defects on average and can replace up to $s$ broken rows. Its yield for $m = 1$, $s = 2$? Why can memories be made on a younger process than processors?
. $\sum_{k=0}^2\frac{e^{-1}}{k!} = 2.5e^{-1} = 92\%$, dari 37% tanpa cadangan. Memori teratur, jadi satu baris cadangan bisa menggantikan baris mana pun. Prosesor harus membuang satu inti utuh. ¦ $\sum_{k=0}^2\frac{e^{-1}}{k!} = 2.5e^{-1} = 92\%$, up from 37% without spares. A memory is regular, so one spare row can stand in for any row. A processor has to give up a whole core.
}
{ (Debu yang jatuh) Ruang ISO 5 boleh punya 3520 butir per m³ berukuran 0.5 µm. Dengan hukum Stokes (rapat 2000 kg/m³, viskositas udara $1.8\cdot10^{-5}$), berapa butir jatuh di wafer 300 mm terbuka selama satu jam? ¦ (Falling dust) An ISO 5 room may hold 3520 particles of 0.5 µm per m³. With Stokes' law (density 2000 kg/m³, viscosity of air $1.8\cdot10^{-5}$), how many land on an open 300 mm wafer in an hour?
. $v = \frac{2r^2\rho g}{9\eta} = 1.5\cdot10^{-5}$ m/s. $3520\cdot0.0707\cdot1.5\cdot10^{-5}\cdot3600 = 13.5$. Tiga belas cacat per jam per wafer: karena itu wafer nggak pernah terbuka ke ruangan. ¦ $v = \frac{2r^2\rho g}{9\eta} = 1.5\cdot10^{-5}$ m/s. $3520\cdot0.0707\cdot1.5\cdot10^{-5}\cdot3600 = 13.5$. Thirteen defects per hour per wafer: that is why wafers are never open to the room.
}
? Luas chip dilipatduakan, hasil Poisson-nya tadinya 60%. Sekarang? ¦ A chip's area doubles, and its Poisson yield was 60%. Now?
+ 36%
- 30%
- 60%
- 20%
^ $0.6^2$.
? Dengan $\bar D$ yang sama, cacat yang menggerombol membuat hasil? ¦ At the same $\bar D$, clustered defects make the yield?
+ Lebih tinggi ¦ Higher
- Lebih rendah ¦ Lower
- Sama ¦ The same
- Nol ¦ Zero
^ Jensen.
? $AD = 1$ dan $\alpha = 1$. Hasilnya? ¦ $AD = 1$ and $\alpha = 1$. The yield?
+ 50%
- 37%
- 100%
- 25%
^ $\frac{1}{1+1}$.
? Keuntungan utama chiplet datang dari? ¦ The main gain of chiplets comes from?
+ Menguji tiap potong sebelum dirakit ¦ Testing each piece before assembly
- Jumlah transistor yang lebih sedikit ¦ Fewer transistors
- Cacat yang lebih jarang di chip kecil ¦ A lower defect density on small chips
- Kawat yang lebih pendek ¦ Shorter wires
^ Rapat cacatnya sama. ¦ The defect density is the same.
? 100 langkah, hasil akhir 90%. Rata-rata per langkah? ¦ 100 steps with a final yield of 90%. The mean per step?
+ 99.89%
- 99%
- 90%
- 99.99%
^ $0.9^{0.01}$.
? Kenapa satu wafer lebih besar menurunkan ongkos per chip? ¦ Why does a larger wafer lower the cost per chip?
+ Satu langkah mengerjakan lebih banyak chip ¦ One step works on more chips
- Cacatnya lebih sedikit per cm² ¦ It has fewer defects per cm²
- Silikonnya lebih murni ¦ Its silicon is purer
- Transistornya lebih kecil ¦ Its transistors are smaller
^ Ongkosnya hampir per langkah, bukan per luas. ¦ Cost goes almost by step, not by area.
`),

lesson('fb-oksida', 'fb-panas', 'Oksidasi ¦ Oxidation', 'Silikon menumbuhkan isolatornya sendiri, dan makin tebal makin lambat. ¦ Silicon grows its own insulator, and the thicker it gets the slower it grows.', String.raw`
. Panaskan silikon di oksigen dan ia berkarat menjadi kaca: SiO₂ yang rapat, melekat, dan hampir tanpa cacat di batasnya. Keberuntungan inilah yang membuat silikon menang dari germanium. ¦ Heat silicon in oxygen and it rusts into glass: SiO₂ that is dense, sticks well and has almost no defects at its interface. This piece of luck is why silicon beat germanium.
. Oksigen harus menembus oksida yang sudah ada, lalu bereaksi di permukaan silikon. Batasnya bergerak **ke dalam**. ¦ Oxygen has to get through the oxide already there and then react at the silicon surface. The interface moves **inwards**.
# Model Deal-Grove ¦ The Deal-Grove model
{! Tebal oksida memenuhi $x^2 + Ax = B(t+\tau)$, dengan $A = 2D\left(\frac1{k_s}+\frac1h\right)$ dan $B = \frac{2DC^*}{N}$. ¦ The oxide thickness obeys $x^2 + Ax = B(t+\tau)$, with $A = 2D\left(\frac1{k_s}+\frac1h\right)$ and $B = \frac{2DC^*}{N}$.
. **Asumsi:** tunak semu (difusi jauh lebih cepat dari pertumbuhan), reaksi orde satu, oksidan netral. ¦ **Assumption:** quasi-steady state (diffusion far faster than growth), a first-order reaction, neutral oxidant.
. Tiga aliran harus sama: masuk dari gas $F = h(C^*-C_0)$, difusi $F = D\frac{C_0-C_i}x$, dan reaksi $F = k_sC_i$. Setiap aliran berbentuk selisih dibagi hambatan, jadi hambatannya **menjumlah**, persis resistor seri: ¦ Three flows must be equal: in from the gas $F = h(C^*-C_0)$, diffusion $F = D\frac{C_0-C_i}x$, and reaction $F = k_sC_i$. Each is a difference over a resistance, so the resistances **add**, just like resistors in series:
= F = \frac{C^*}{\frac1h + \frac xD + \frac1{k_s}}, \qquad \frac{dx}{dt} = \frac FN = \frac{B}{A+2x}
. dengan $N$ jumlah oksidan per volume oksida. Pisahkan: $(A+2x)dx = B\,dt$. Integralkan dari tebal awal $x_0$: $\tau = \frac{x_0^2+Ax_0}B$. $\blacksquare$ ¦ with $N$ the number of oxidant molecules per volume of oxide. Separate: $(A+2x)dx = B\,dt$. Integrate from an initial thickness $x_0$: $\tau = \frac{x_0^2+Ax_0}B$. $\blacksquare$
. Tipis: $x \approx \frac BAt$, dibatasi reaksi. Tebal: $x \approx \sqrt{Bt}$, dibatasi difusi. ¦ Thin: $x \approx \frac BAt$, limited by the reaction. Thick: $x \approx \sqrt{Bt}$, limited by diffusion.
. **Batas berlakunya:** oksida kering di bawah sekitar 25 nm tumbuh lebih cepat dari ramalan model. $\tau$ di tabel menambalnya. ¦ **Where it stops:** dry oxide below about 25 nm grows faster than the model says. The $\tau$ in the tables patches that.
}
. Angka untuk 1000 °C, silikon (111), dari makalah Deal dan Grove: ¦ Numbers for 1000 °C and (111) silicon, from Deal and Grove's paper:
| Oksidan ¦ Oxidant | $A$ (µm) | $B$ (µm²/jam ¦ µm²/h) | $\tau$ (jam ¦ h)
| O₂ kering ¦ Dry O₂ | 0.165 | 0.0117 | 0.37
| Uap air ¦ Steam | 0.226 | 0.287 | 0
{= Oksida kering 1 jam di 1000 °C? Lalu waktu untuk 0.5 µm dengan uap, dan dengan oksigen kering? ¦ Dry oxide for 1 hour at 1000 °C? Then the time for 0.5 µm in steam, and in dry oxygen?
. $x^2 + 0.165x = 0.0117\cdot1.37$: **69 nm**. Uap: $\frac{0.25+0.113}{0.287} = 1.26$ jam. Kering: $\frac{0.25+0.0825}{0.0117} - 0.37 = 28$ jam. Air 600 kali lebih mudah larut di oksida, jadi yang tebal dibuat dengan uap dan yang bagus dengan oksigen kering. ¦ $x^2 + 0.165x = 0.0117\cdot1.37$: **69 nm**. Steam: $\frac{0.25+0.113}{0.287} = 1.26$ hours. Dry: $\frac{0.25+0.0825}{0.0117} - 0.37 = 28$ hours. Water dissolves 600 times better in oxide, so thick layers are grown in steam and good ones in dry oxygen.
}
& fb-oksida Tebal oksida terhadap waktu, kering dan basah. Geser suhunya. ¦ Oxide thickness against time, dry and wet. Move the temperature.
# Silikon yang hilang ¦ The silicon that is gone
{! Oksida setebal $x$ memakan silikon setebal $0.44x$. ¦ An oxide of thickness $x$ eats $0.44x$ of silicon.
. **Asumsi:** semua atom silikon tetap di tempat, dan oksidanya hanya bisa mengembang ke atas. ¦ **Assumption:** no silicon atom is lost, and the oxide can only expand upwards.
. Silikon berisi $5.0\cdot10^{22}$ atom per cm³, oksida $2.2\cdot10^{22}$. Jumlahnya per luas harus sama: $5.0\,s = 2.2\,x$. $\blacksquare$ ¦ Silicon holds $5.0\cdot10^{22}$ atoms per cm³, oxide $2.2\cdot10^{22}$. The number per area must match: $5.0\,s = 2.2\,x$. $\blacksquare$
. Volumenya membesar 2.27 kali. Di permukaan rata ia bebas naik. Di sudut lubang ia menekan, dan oksidanya jadi tipis di sana. ¦ The volume grows 2.27 times. On a flat surface it is free to rise. In the corner of a trench it pushes, and the oxide comes out thin there.
. **Batas berlakunya:** oksida endapan (CVD) nggak memakan silikon sama sekali. ¦ **Where it stops:** deposited oxide (CVD) eats no silicon at all.
}
{= Berapa silikon yang hilang di bawah 0.5 µm oksida, dan setinggi apa undakan yang tersisa setelah oksidanya dilarutkan? ¦ How much silicon is gone under 0.5 µm of oxide, and how high is the step left when the oxide is dissolved?
. 0.22 µm, dan undakannya juga 0.22 µm. Undakan kecil itulah tanda yang dipakai untuk menyejajarkan masker pertama. ¦ 0.22 µm, and the step is 0.22 µm as well. That little step is the mark used to align the first mask.
}
# Tantangan ¦ Challenges
{ (Yang tebal menunggu) Sebagian wafer sudah punya oksida 0.5 µm, sisanya telanjang. Keduanya masuk uap 1000 °C sampai yang telanjang punya 0.3 µm. Berapa yang tebal sekarang? Buktikan bahwa selisih $x^2 + Ax$ keduanya nggak pernah berubah. ¦ (The thick one waits) Part of a wafer already carries 0.5 µm of oxide, the rest is bare. Both go into steam at 1000 °C until the bare part has 0.3 µm. How thick is the other now? Prove that the difference in $x^2 + Ax$ never changes.
. $\frac{d}{dt}(x^2+Ax) = B$ untuk keduanya. $\blacksquare$ Yang telanjang mencapai $0.09+0.0678 = 0.1578$, yang tebal $0.363+0.1578 = 0.5208$: $x = 0.617$ µm. Selisih 0.5 µm menyusut jadi 0.32. ¦ $\frac{d}{dt}(x^2+Ax) = B$ for both. $\blacksquare$ The bare part gets to $0.09+0.0678 = 0.1578$, the thick one to $0.363+0.1578 = 0.5208$: $x = 0.617$ µm. A difference of 0.5 µm has shrunk to 0.32.
}
{ (Energi aktivasi) $\frac BA$ punya energi aktivasi 2.0 eV, $B$ kering 1.23 eV, dan $B$ uap 0.78 eV. Dua yang mana yang seharusnya sama untuk kering dan basah, dan kenapa? ¦ (Activation energies) $\frac BA$ has an activation energy of 2.0 eV, dry $B$ 1.23 eV and steam $B$ 0.78 eV. Which of these should be the same for dry and wet, and why?
. $\frac BA = \frac{C^*k_s}N$ (untuk $h$ besar) berisi laju reaksi: memutus ikatan Si-Si, 1.83 eV, siapa pun oksidannya. $B \propto D$: difusi O₂ (1.17 eV) dan H₂O (0.80 eV) di kaca memang beda. Angkanya cocok, dan itulah bukti terkuat bahwa modelnya benar. ¦ $\frac BA = \frac{C^*k_s}N$ (for large $h$) contains the reaction rate: breaking Si-Si bonds, 1.83 eV, whoever the oxidant is. $B \propto D$: diffusion of O₂ (1.17 eV) and H₂O (0.80 eV) in glass really differs. The numbers match, and that is the best evidence that the model is right.
}
{ (Warna oksida) Oksida tipis berwarna karena interferensi. Buktikan warnanya kembali setiap $\frac{\lambda}{2n}$, dan hitung untuk 550 nm dengan $n = 1.46$. Kenapa warna saja nggak cukup untuk mengukur tebalnya? ¦ (The colour of oxide) Thin oxides are coloured by interference. Prove that a colour returns every $\frac{\lambda}{2n}$, and work it out for 550 nm with $n = 1.46$. Why is colour alone not enough to measure thickness?
. Cahaya yang masuk dan kembali menempuh $2nx$ lebih jauh. Tambahan satu $\lambda$ memberi keadaan yang sama. $\blacksquare$ 188 nm. Biru di 100 nm mirip biru di 290 nm, jadi kamu harus tahu kira-kira tebalnya dulu. ¦ Light that goes in and back travels $2nx$ farther. One more $\lambda$ restores the same condition. $\blacksquare$ 188 nm. The blue at 100 nm looks like the blue at 290 nm, so you must know the thickness roughly beforehand.
}
? Oksida tebal dibuat dua kali lebih tebal. Waktunya kira-kira? ¦ A thick oxide is to be twice as thick. The time is about?
+ 4 kali ¦ 4 times
- 2 kali ¦ Twice
- $\sqrt2$ kali ¦ $\sqrt2$ times
- 8 kali ¦ 8 times
^ $x \propto \sqrt t$.
? Oksida yang sangat tipis dibatasi oleh? ¦ A very thin oxide is limited by?
+ Reaksi di permukaan silikon ¦ The reaction at the silicon surface
- Difusi di oksida ¦ Diffusion through the oxide
- Pasokan silikon ¦ The supply of silicon
- Tekanan mekanik ¦ Mechanical stress
^ $\frac xD$ masih kecil. ¦ $\frac xD$ is still small.
? Tekanan uap dinaikkan 10 kali. $B$? ¦ The steam pressure is raised 10 times. $B$?
+ 10 kali ¦ 10 times
- Tetap ¦ Unchanged
- $\sqrt{10}$ kali ¦ $\sqrt{10}$ times
- 100 kali ¦ 100 times
^ $B \propto C^* \propto p$ (Henry). $A$ tetap. ¦ $B \propto C^* \propto p$ (Henry). $A$ stays.
? Oksida gerbang 10 nm sebaiknya ditumbuhkan? ¦ A 10 nm gate oxide is best grown?
+ Kering, pelan ¦ Dry, slowly
- Basah, cepat ¦ Wet, fast
- Basah bertekanan ¦ Wet under pressure
- Di suhu ruang ¦ At room temperature
^ Mutu dan kendali tebalnya lebih penting. ¦ Quality and thickness control matter more.
? 100 nm oksida ditumbuhkan. Permukaan atasnya naik berapa dari permukaan silikon semula? ¦ 100 nm of oxide is grown. How far does its top rise above the original silicon surface?
+ 56 nm
- 100 nm
- 44 nm
- 0
^ $100 - 44$.
? $\tau$ di persamaan itu mewakili? ¦ What does $\tau$ in the equation stand for?
+ Oksida yang sudah ada di awal ¦ Oxide that was already there
- Waktu pemanasan tungku ¦ The time to heat the furnace
- Umur oksidanya ¦ The lifetime of the oxide
- Waktu pendinginan ¦ The cooling time
^ Waktu yang seharusnya dibutuhkan untuk menumbuhkannya. ¦ The time it would have taken to grow it.
`),

lesson('fb-difusi', 'fb-panas', 'Difusi ¦ Diffusion', 'Taruh dopan di permukaan, panaskan, dan persamaan panas mengerjakan sisanya. ¦ Put dopants on the surface, heat, and the heat equation does the rest.', String.raw`
. Atom dopan di silikon panas berloncatan ke tetangga yang kosong. Rata-ratanya mengikuti hukum Fick, $\frac{\partial C}{\partial t} = D\frac{\partial^2C}{\partial x^2}$, persamaan yang sama dengan panas di batang logam. ¦ Dopant atoms in hot silicon hop to vacant neighbours. On average they follow Fick's law, $\frac{\partial C}{\partial t} = D\frac{\partial^2C}{\partial x^2}$, the same equation as heat in a metal bar.
. $D = D_0e^{-E_a/kT}$. Untuk boron $D_0 = 1.0$ cm²/s dan $E_a = 3.5$ eV: $3.8\cdot10^{-15}$ di 950 °C, $1.43\cdot10^{-13}$ di 1100 °C. **Satu persen suhu mutlak mengubah $D$ sepertiganya.** ¦ $D = D_0e^{-E_a/kT}$. For boron $D_0 = 1.0$ cm²/s and $E_a = 3.5$ eV: $3.8\cdot10^{-15}$ at 950 °C, $1.43\cdot10^{-13}$ at 1100 °C. **One percent of absolute temperature changes $D$ by a third.**
# Dua resep ¦ Two recipes
{! (Sumber tetap) Kalau permukaannya dijaga di $C_s$, $C = C_s\,\text{erfc}\frac{x}{2\sqrt{Dt}}$ dan dosis yang masuk $Q = \frac{2C_s\sqrt{Dt}}{\sqrt\pi}$. ¦ (Constant source) If the surface is held at $C_s$, $C = C_s\,\text{erfc}\frac{x}{2\sqrt{Dt}}$ and the dose that enters is $Q = \frac{2C_s\sqrt{Dt}}{\sqrt\pi}$.
. **Asumsi:** $D$ nggak bergantung $C$, wafer jauh lebih tebal dari $\sqrt{Dt}$, awalnya bersih. ¦ **Assumption:** $D$ does not depend on $C$, a wafer far thicker than $\sqrt{Dt}$, clean at the start.
. Nggak ada panjang lain di soal ini selain $\sqrt{Dt}$, jadi $C = g(u)$ dengan $u = \frac{x}{2\sqrt{Dt}}$. Masukkan: $-\frac{u}{2t}g' = \frac{D}{4Dt}g''$, yaitu $g'' = -2ug'$. Jadi $g' \propto e^{-u^2}$, dan $g(0) = C_s$, $g(\infty) = 0$ memberi erfc. ¦ The problem has no length but $\sqrt{Dt}$, so $C = g(u)$ with $u = \frac{x}{2\sqrt{Dt}}$. Insert: $-\frac{u}{2t}g' = \frac{D}{4Dt}g''$, that is $g'' = -2ug'$. So $g' \propto e^{-u^2}$, and $g(0) = C_s$, $g(\infty) = 0$ give erfc.
. $Q = \int_0^\infty C\,dx = 2\sqrt{Dt}\,C_s\int_0^\infty\text{erfc}(u)du = \frac{2\sqrt{Dt}}{\sqrt\pi}C_s$. $\blacksquare$
. **Batas berlakunya:** di atas konsentrasi pembawa intrinsik (sekitar $10^{19}$ /cm³ di 1000 °C) $D$ naik dengan $C$, dan profilnya jadi kotak. ¦ **Where it stops:** above the intrinsic carrier density (about $10^{19}$ /cm³ at 1000 °C) $D$ rises with $C$, and the profile turns boxy.
}
{! (Dosis tetap) Kalau sumbernya lalu ditutup, $C = \frac{Q}{\sqrt{\pi Dt}}e^{-x^2/4Dt}$. ¦ (Constant dose) If the source is then sealed off, $C = \frac{Q}{\sqrt{\pi Dt}}e^{-x^2/4Dt}$.
. **Asumsi:** dosis awalnya tipis dibanding $\sqrt{Dt}$, dan nggak ada yang keluar lewat permukaan. ¦ **Assumption:** the initial dose is shallow compared with $\sqrt{Dt}$, and nothing leaves through the surface.
. Gauss $\frac{M}{\sqrt{4\pi Dt}}e^{-x^2/4Dt}$ memenuhi persamaannya (turunkan). Permukaan tertutup berarti $\frac{\partial C}{\partial x} = 0$ di 0, dan Gauss yang simetris otomatis memenuhinya. Setengahnya ada di dalam silikon, jadi $M = 2Q$. $\blacksquare$ ¦ The Gaussian $\frac{M}{\sqrt{4\pi Dt}}e^{-x^2/4Dt}$ satisfies the equation (differentiate). A sealed surface means $\frac{\partial C}{\partial x} = 0$ at 0, which a symmetric Gaussian does by itself. Half of it lies in the silicon, so $M = 2Q$. $\blacksquare$
. **Batas berlakunya:** sebagian boron malah pindah ke oksida yang tumbuh (segregasi), dan sebagian fosfor menumpuk di silikon. ¦ **Where it stops:** some boron moves into a growing oxide (segregation), while phosphorus piles up in the silicon.
}
{= Boron: 30 menit di 950 °C dengan $C_s = 1.8\cdot10^{20}$, lalu 2 jam di 1100 °C. Kedalaman sambungan di wafer n $10^{16}$? ¦ Boron: 30 minutes at 950 °C with $C_s = 1.8\cdot10^{20}$, then 2 hours at 1100 °C. The junction depth in a $10^{16}$ n-type wafer?
. $\sqrt{Dt} = 26$ nm, $Q = 5.3\cdot10^{14}$ /cm². Lalu $\sqrt{Dt} = 320$ nm (jauh lebih besar, jadi Gauss boleh), $C(0) = 9.3\cdot10^{18}$: ¦ $\sqrt{Dt} = 26$ nm, $Q = 5.3\cdot10^{14}$ /cm². Then $\sqrt{Dt} = 320$ nm (much larger, so the Gaussian is fine), $C(0) = 9.3\cdot10^{18}$:
= x_j = 2\sqrt{Dt\ln\frac{C(0)}{C_B}} = 1.68\ \mu\text m
}
& fb-difusi Profil boron setelah pendorongan di 1100 °C (log₁₀ konsentrasi). Geser waktunya. ¦ The boron profile after a drive-in at 1100 °C (log₁₀ of concentration). Move the time.
{= Setelah itu masih ada langkah 1 jam di 1000 °C. Berapa pengaruhnya? ¦ After that comes one more hour at 1000 °C. How much does it matter?
. $\sum D_it_i$ naik dari $1.027\cdot10^{-9}$ jadi $1.077\cdot10^{-9}$ cm²: 5%, atau 2.4% di $\sqrt{Dt}$. Setiap langkah panas menambah, nggak pernah mengurangi. Itulah **anggaran termal**, dan langkah terpanas harus di awal. ¦ $\sum D_it_i$ goes from $1.027\cdot10^{-9}$ to $1.077\cdot10^{-9}$ cm²: 5%, or 2.4% in $\sqrt{Dt}$. Every hot step adds and none subtracts. That is the **thermal budget**, and the hottest steps have to come first.
}
# Tantangan ¦ Challenges
{ (Anggaran termal) Buktikan bahwa untuk $D(t)$ yang berubah-ubah profilnya sama dengan $D$ tetap kalau $Dt$ diganti $\int D\,dt$. ¦ (Thermal budget) Prove that for a changing $D(t)$ the profile is that of a constant $D$ with $Dt$ replaced by $\int D\,dt$.
. Ganti waktu: $s = \int_0^tD\,dt'$. Maka $\frac{\partial C}{\partial t} = D\frac{\partial C}{\partial s}$, jadi $\frac{\partial C}{\partial s} = \frac{\partial^2C}{\partial x^2}$. $D$ hilang. $\blacksquare$ ¦ Change the time: $s = \int_0^tD\,dt'$. Then $\frac{\partial C}{\partial t} = D\frac{\partial C}{\partial s}$, so $\frac{\partial C}{\partial s} = \frac{\partial^2C}{\partial x^2}$. $D$ is gone. $\blacksquare$
}
{ (Hambatan lembar) Buktikan hambatan sepotong lapisan sepanjang $L$ dan selebar $W$ adalah $R_\square\frac LW$ dengan $R_\square = \left(q\int\mu C\,dx\right)^{-1}$. Untuk $Q = 5.3\cdot10^{14}$ dan $\mu = 60$ cm²/Vs, berapa? ¦ (Sheet resistance) Prove that a piece of the layer, $L$ long and $W$ wide, has resistance $R_\square\frac LW$ with $R_\square = \left(q\int\mu C\,dx\right)^{-1}$. How much for $Q = 5.3\cdot10^{14}$ and $\mu = 60$ cm²/Vs?
. Irisan setebal $dx$ paralel: $\frac1R = \int q\mu C\frac{W\,dx}L$. $\blacksquare$ 196 Ω per persegi. Profilnya nggak penting, hanya dosisnya (selama $\mu$ tetap). ¦ Slices of thickness $dx$ in parallel: $\frac1R = \int q\mu C\frac{W\,dx}L$. $\blacksquare$ 196 Ω per square. The profile does not matter, only the dose (while $\mu$ is constant).
}
{ (Loncatan acak) Atom meloncat $a$ ke kiri atau kanan sebanyak $\nu$ kali per detik. Buktikan $D = \frac{\nu a^2}2$ di satu dimensi. Berapa loncatan per detik untuk boron di 1000 °C, $a = 0.235$ nm? ¦ (Random hops) An atom hops $a$ to the left or right $\nu$ times a second. Prove $D = \frac{\nu a^2}2$ in one dimension. How many hops a second for boron at 1000 °C, $a = 0.235$ nm?
. Variansi menjumlah: $\langle x^2\rangle = \nu ta^2$, dan Gauss difusi punya $2Dt$. $\blacksquare$ $\nu = \frac{2\cdot1.4\cdot10^{-14}}{(2.35\cdot10^{-8})^2} = 51$ per detik. Atomnya bergetar $10^{13}$ kali per detik: hanya satu dari $2\cdot10^{11}$ getaran yang berhasil. ¦ Variances add: $\langle x^2\rangle = \nu ta^2$, and the diffusion Gaussian has $2Dt$. $\blacksquare$ $\nu = \frac{2\cdot1.4\cdot10^{-14}}{(2.35\cdot10^{-8})^2} = 51$ a second. The atom vibrates $10^{13}$ times a second: only one vibration in $2\cdot10^{11}$ succeeds.
}
? Waktu difusi dilipatempatkan. $\sqrt{Dt}$? ¦ The diffusion time is quadrupled. $\sqrt{Dt}$?
+ 2 kali ¦ Doubles
- 4 kali ¦ 4 times
- 16 kali ¦ 16 times
- $\sqrt2$ kali ¦ $\sqrt2$ times
^ $\sqrt4$.
? Pada pendorongan, konsentrasi permukaan? ¦ During a drive-in the surface concentration?
+ Turun ¦ Falls
- Naik ¦ Rises
- Tetap ¦ Stays
- Berayun ¦ Oscillates
^ Dosisnya tetap, profilnya melebar. ¦ The dose is fixed and the profile widens.
? Langkah A: $Dt = 3\cdot10^{-10}$, langkah B: $Dt = 10^{-10}$ cm². Total $\sqrt{Dt}$? ¦ Step A has $Dt = 3\cdot10^{-10}$, step B $10^{-10}$ cm². The total $\sqrt{Dt}$?
+ 200 nm
- 273 nm
- 400 nm
- 100 nm
^ $\sqrt{4\cdot10^{-10}} = 2\cdot10^{-5}$ cm.
? Sebuah lapisan 100 Ω per persegi, panjang 20 µm, lebar 2 µm. Hambatannya? ¦ A layer of 100 Ω per square, 20 µm long and 2 µm wide. Its resistance?
+ 1 kΩ
- 100 Ω
- 10 Ω
- 4 kΩ
^ Sepuluh persegi. ¦ Ten squares.
? Kenapa langkah terpanas dikerjakan lebih dulu? ¦ Why do the hottest steps come first?
+ Supaya sambungan yang dangkal nggak ikut melebar ¦ So that shallow junctions do not spread later
- Supaya tungkunya hemat ¦ To save furnace energy
- Karena oksida butuh dingin ¦ Because oxide needs cold
- Karena dopan menguap di akhir ¦ Because dopants evaporate at the end
^ $\int D\,dt$ hanya bisa bertambah. ¦ $\int D\,dt$ can only grow.
? Di resep sumber tetap, konsentrasi permukaannya dibuat dua kali. $Q$? ¦ In the constant-source recipe the surface concentration doubles. $Q$?
+ 2 kali ¦ Doubles
- $\sqrt2$ kali ¦ $\sqrt2$ times
- 4 kali ¦ 4 times
- Tetap ¦ Unchanged
^ Linear di $C_s$. ¦ Linear in $C_s$.
`),

lesson('fb-implan', 'fb-panas', 'Implantasi ion ¦ Ion implantation', 'Tembakkan dopan, hitung satu-satu lewat arusnya. ¦ Fire dopants in, and count them one by one through their current.', String.raw`
. Difusi butuh panas dan memberi profil yang itu-itu saja. Implantasi mempercepat ion ke 1 sampai 1000 keV dan menembakkannya ke wafer dingin. Dosisnya diukur dengan **arus**, kedalamannya diatur dengan **energi**, dan dua-duanya terpisah. ¦ Diffusion needs heat and always gives the same kind of profile. Implantation accelerates ions to 1 to 1000 keV and fires them into a cold wafer. The dose is measured as a **current**, the depth is set by **energy**, and the two are independent.
# Di mana mereka berhenti? ¦ Where do they stop?
{! Profilnya mendekati Gauss, $C(x) = \frac{Q}{\sqrt{2\pi}\,\Delta R_p}e^{-(x-R_p)^2/2\Delta R_p^2}$. ¦ The profile is close to a Gaussian, $C(x) = \frac{Q}{\sqrt{2\pi}\,\Delta R_p}e^{-(x-R_p)^2/2\Delta R_p^2}$.
. **Asumsi:** ion berhenti setelah banyak tumbukan kecil yang hampir bebas satu sama lain, target amorf (tanpa lorong kristal). ¦ **Assumption:** an ion stops after many small, nearly independent collisions in an amorphous target (no crystal channels).
. Kedalamannya jumlah dari banyak langkah acak. Teorema limit pusat memberi Gauss dengan rata-rata $R_p$ dan simpangan baku $\Delta R_p$. Luasnya harus $Q$. $\blacksquare$ ¦ The depth is a sum of many random steps. The central limit theorem gives a Gaussian with mean $R_p$ and standard deviation $\Delta R_p$. Its area must be $Q$. $\blacksquare$
. Untuk boron 100 keV $R_p = 0.30$ µm dan $\Delta R_p = 0.07$ µm. Puncaknya ada **di dalam**, bukan di permukaan: mustahil dengan difusi. ¦ For 100 keV boron $R_p = 0.30$ µm and $\Delta R_p = 0.07$ µm. The peak lies **inside**, not at the surface: impossible with diffusion.
. **Batas berlakunya:** kalau ionnya masuk tepat sejajar deretan atom, ia meluncur jauh (*channeling*). Karena itu wafer dimiringkan 7°. ¦ **Where it stops:** an ion that enters exactly along a row of atoms glides far (channelling). That is why wafers are tilted by 7°.
}
{= Boron 100 keV, dosis $10^{13}$ /cm². Konsentrasi puncak, dan kedalaman sambungan di wafer n $10^{16}$? ¦ Boron at 100 keV, dose $10^{13}$ /cm². The peak concentration, and the junction depth in a $10^{16}$ n-type wafer?
. $\frac{10^{13}}{2.507\cdot7\cdot10^{-6}} = 5.7\cdot10^{17}$ /cm³. $x_j = 0.30 + 0.07\sqrt{2\ln57} = 0.50$ µm. Ada sambungan kedua di $0.10$ µm: lapisan p-nya terkubur. ¦ $\frac{10^{13}}{2.507\cdot7\cdot10^{-6}} = 5.7\cdot10^{17}$ /cm³. $x_j = 0.30 + 0.07\sqrt{2\ln57} = 0.50$ µm. There is a second junction at $0.10$ µm: the p layer is buried.
}
{= Berapa lama menembakkan $10^{15}$ /cm² ke wafer 300 mm dengan berkas 10 mA? ¦ How long does it take to fire $10^{15}$ /cm² into a 300 mm wafer with a 10 mA beam?
. $\frac{10^{15}\cdot707\cdot1.6\cdot10^{-19}}{0.01} = 11$ s. Muatan yang dihitung sampai satu persen: nggak ada cara kimia yang seteliti ini. ¦ $\frac{10^{15}\cdot707\cdot1.6\cdot10^{-19}}{0.01} = 11$ s. Charge counted to a percent: no chemical method is this accurate.
}
# Menyembuhkan lukanya ¦ Healing the damage
. Satu ion 100 keV melempar lebih dari seribu atom silikon dari tempatnya. Pemanasan singkat mengembalikan kristalnya dan menaruh dopannya di posisi yang aktif. Harganya: profilnya melebar. ¦ One 100 keV ion knocks more than a thousand silicon atoms out of place. A brief anneal restores the crystal and puts the dopants where they are active. The price: the profile widens.
{! Setelah pemanasan, profilnya tetap Gauss dengan variansi $\Delta R_p^2 + 2Dt$. ¦ After an anneal the profile is still a Gaussian, with variance $\Delta R_p^2 + 2Dt$.
. **Asumsi:** permukaannya jauh dari profil (dalam satuan lebarnya), $D$ tetap. ¦ **Assumption:** the surface is far from the profile (in units of its width), constant $D$.
. Persamaan difusi linear: setiap irisan melebar menjadi Gauss bervariansi $2Dt$, dan hasilnya konvolusi. Konvolusi dua Gauss adalah Gauss yang variansinya jumlah. $\blacksquare$ ¦ The diffusion equation is linear: every slice spreads into a Gaussian of variance $2Dt$, and the result is a convolution. Two Gaussians convolve into one whose variance is the sum. $\blacksquare$
. **Batas berlakunya:** atom silikon yang terlempar mempercepat boron ratusan kali selama beberapa detik pertama (*transient enhanced diffusion*). Karena itu pabrik memanaskan sampai 1000 °C hanya sekejap. ¦ **Where it stops:** the displaced silicon atoms speed up boron hundreds of times during the first seconds (transient enhanced diffusion). That is why fabs heat to 1000 °C only for an instant.
}
& fb-implan Profil implan boron 100 keV setelah pemanasan (log₁₀). Geser $\sqrt{2Dt}$. ¦ A 100 keV boron implant after annealing (log₁₀). Move $\sqrt{2Dt}$.
{= Implan tadi dipanaskan 30 menit di 1000 °C ($D = 1.4\cdot10^{-14}$). Lebar dan puncaknya sekarang? ¦ That implant is annealed for 30 minutes at 1000 °C ($D = 1.4\cdot10^{-14}$). Its width and peak now?
. $\sqrt{2Dt} = 0.071$ µm, jadi $\sqrt{0.07^2+0.071^2} = 0.10$ µm, dan puncaknya turun ke $4.0\cdot10^{17}$. ¦ $\sqrt{2Dt} = 0.071$ µm, so $\sqrt{0.07^2+0.071^2} = 0.10$ µm, and the peak drops to $4.0\cdot10^{17}$.
}
# Tantangan ¦ Challenges
{ (Masker setebal apa?) Buktikan bagian yang menembus masker setebal $d$ (daya henti sama dengan silikon) adalah $\frac12\text{erfc}\frac{d-R_p}{\sqrt2\Delta R_p}$. Untuk 0.6 µm, dan dosis $10^{15}$, berapa yang lolos? ¦ (How thick a mask?) Prove that the share passing a mask of thickness $d$ (same stopping power as silicon) is $\frac12\text{erfc}\frac{d-R_p}{\sqrt2\Delta R_p}$. For 0.6 µm and a dose of $10^{15}$, how much gets through?
. Ekor Gauss di atas $d$. $\blacksquare$ $\frac{0.3}{0.07} = 4.3$ simpangan baku: $9.1\cdot10^{-6}$, jadi $9\cdot10^9$ /cm². Aturan jempol $R_p + 4.3\Delta R_p$ datang dari sini. ¦ The Gaussian tail beyond $d$. $\blacksquare$ $\frac{0.3}{0.07} = 4.3$ standard deviations: $9.1\cdot10^{-6}$, so $9\cdot10^9$ /cm². The rule of thumb $R_p + 4.3\Delta R_p$ comes from here.
}
{ (Bola biliar) Buktikan energi terbesar yang bisa dipindahkan ion bermassa $M_1$ ke atom diam $M_2$ adalah bagian $\frac{4M_1M_2}{(M_1+M_2)^2}$. Untuk boron dan arsen di silikon? ¦ (Billiard balls) Prove that an ion of mass $M_1$ can pass at most the share $\frac{4M_1M_2}{(M_1+M_2)^2}$ of its energy to an atom $M_2$ at rest. For boron and arsenic in silicon?
. Di kerangka pusat massa kecepatannya hanya berbalik, jadi atomnya dapat $2v_{cm} = \frac{2M_1v}{M_1+M_2}$. Energinya $\frac12M_2\cdot\frac{4M_1^2v^2}{(M_1+M_2)^2}$, bagi $\frac12M_1v^2$. $\blacksquare$ 0.81 dan 0.79. Boron yang ringan bisa memantul balik, arsen terus menerobos. ¦ In the centre-of-mass frame the velocity only reverses, so the atom gets $2v_{cm} = \frac{2M_1v}{M_1+M_2}$. Its energy is $\frac12M_2\cdot\frac{4M_1^2v^2}{(M_1+M_2)^2}$, divide by $\frac12M_1v^2$. $\blacksquare$ 0.81 and 0.79. Light boron can bounce back, arsenic ploughs on.
}
{ (Menjadi kaca) Setengah dari 100 keV hilang ke tumbukan atom, dan satu perpindahan butuh energi $2\cdot15$ eV dengan efisiensi 0.8. Berapa atom terlempar per ion? Pada dosis berapa **setiap** atom sampai 0.3 µm pernah terlempar? ¦ (Turning to glass) Half of the 100 keV goes into atomic collisions, and one displacement takes $2\cdot15$ eV with an efficiency of 0.8. How many atoms does an ion displace? At which dose has **every** atom down to 0.3 µm been displaced once?
. $0.8\cdot\frac{50\,000}{30} = 1300$. $\frac{5\cdot10^{22}\cdot3\cdot10^{-5}}{1333} = 1.1\cdot10^{15}$ /cm². Di atas itu silikonnya amorf. Anehnya itu bagus: kristalnya tumbuh lagi dari bawah dengan rapi di 600 °C. ¦ $0.8\cdot\frac{50\,000}{30} = 1300$. $\frac{5\cdot10^{22}\cdot3\cdot10^{-5}}{1333} = 1.1\cdot10^{15}$ /cm². Beyond that the silicon is amorphous. Oddly, that is good: the crystal regrows neatly from below at 600 °C.
}
? Dosisnya dilipatduakan pada energi yang sama. Yang berubah? ¦ The dose is doubled at the same energy. What changes?
+ Puncaknya dua kali, tempatnya tetap ¦ The peak doubles, its place stays
- Kedalamannya dua kali ¦ The depth doubles
- Lebarnya dua kali ¦ The width doubles
- Semuanya ¦ Everything
^ $C \propto Q$.
? Kenapa wafer dimiringkan 7°? ¦ Why is a wafer tilted by 7°?
+ Supaya ion nggak meluncur di lorong kristal ¦ So that ions do not glide along crystal channels
- Supaya dosisnya lebih besar ¦ For a larger dose
- Supaya wafernya dingin ¦ To keep the wafer cool
- Supaya masker nggak rusak ¦ To protect the mask
^ *Channeling* membuat ekor yang dalam. ¦ Channelling makes a deep tail.
? $\Delta R_p = 30$ nm dan $\sqrt{2Dt} = 40$ nm. Lebar akhirnya? ¦ $\Delta R_p = 30$ nm and $\sqrt{2Dt} = 40$ nm. The final width?
+ 50 nm
- 70 nm
- 40 nm
- 35 nm
^ $\sqrt{30^2+40^2}$.
? Dosis diukur lewat? ¦ The dose is measured through?
+ Muatan yang sampai di wafer ¦ The charge arriving at the wafer
- Suhu wafer ¦ The wafer's temperature
- Tekanan gas ¦ The gas pressure
- Berat wafer ¦ The wafer's weight
^ $Q = \frac{1}{qA}\int I\,dt$.
? Kenapa setelah implan harus dipanaskan? ¦ Why is an anneal needed after an implant?
+ Memperbaiki kristal dan mengaktifkan dopan ¦ To repair the crystal and activate the dopants
- Menghilangkan masker ¦ To remove the mask
- Menumbuhkan logam ¦ To grow metal
- Mengeluarkan dopan ¦ To drive the dopants out
^ Dopan baru aktif kalau duduk di tempat atom silikon. ¦ A dopant is active only on a silicon site.
? Arsen dan boron pada energi yang sama. Yang lebih dalam? ¦ Arsenic and boron at the same energy. Which goes deeper?
+ Boron
- Arsen ¦ Arsenic
- Sama ¦ The same
- Tergantung dosisnya ¦ It depends on the dose
^ Yang berat dan besar cepat berhenti. ¦ Heavy, large ions stop quickly.
`),
];
