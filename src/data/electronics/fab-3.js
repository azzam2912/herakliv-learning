// Chip fabrication, part 3: the full CMOS flow, advanced transistors, interconnect, packaging and test. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const FAB_CHIP = [
lesson('fb-cmos', 'fb-chip', 'Alur CMOS lengkap ¦ The complete CMOS flow', 'Bab ini menyusun semua langkah sebelumnya menjadi satu urutan, dari wafer kosong sampai dua transistor yang bekerja. ¦ This chapter puts all the earlier steps into one sequence, from a blank wafer to two working transistors.', String.raw`
. Di bab-bab sebelumnya kita mempelajari langkahnya satu per satu: [oksidasi](#/electronics/lessons/fb-oksida), [implantasi](#/electronics/lessons/fb-implan), [CVD](#/electronics/lessons/fb-cvd), [litografi](#/electronics/lessons/fb-lito), dan [etsa](#/electronics/lessons/fb-etsa). Sekarang kita menyusunnya. Urutannya penting, karena setiap langkah panas mengubah semua yang sudah dibuat, dan setiap masker harus tepat di atas pola sebelumnya. ¦ In the earlier chapters we studied the steps one by one: [oxidation](#/electronics/lessons/fb-oksida), [implantation](#/electronics/lessons/fb-implan), [CVD](#/electronics/lessons/fb-cvd), [lithography](#/electronics/lessons/fb-lito) and [etching](#/electronics/lessons/fb-etsa). Now we put them together. The order matters, because each hot step changes everything already made, and each mask has to land exactly on the earlier pattern.
# Bagian-bagian yang harus dibuat ¦ The parts to be made
. CMOS memakai dua jenis transistor di wafer yang sama, yaitu NMOS dan PMOS ([MOSFET](#/electronics/lessons/dv-mosfet)). Beberapa bagian di bawah ini belum pernah kita bahas. ¦ CMOS uses two kinds of transistor on the same wafer, NMOS and PMOS ([MOSFET](#/electronics/lessons/dv-mosfet)). Some of the parts below are new to us.
: Parit isolasi (STI) ¦ Isolation trench (STI) :: parit dangkal berisi oksida yang memisahkan transistor yang bersebelahan secara listrik. ¦ a shallow trench filled with oxide that separates neighbouring transistors electrically.
: Sumur ¦ Well :: daerah dalam yang didoping, tempat transistor dibuat. NMOS memerlukan sumur p, PMOS memerlukan sumur n. ¦ a deep doped region in which transistors are made. An NMOS needs a p-well, a PMOS an n-well.
: Dinding samping ¦ Sidewall spacer :: lapisan nitrida tipis di kedua sisi gerbang, yang menjauhkan implan berat source dan drain dari kanal. ¦ a thin nitride layer on both sides of the gate that keeps the heavy source and drain implants away from the channel.
: Silisida ¦ Silicide :: senyawa logam dan silikon di permukaan source, drain, dan gerbang, yang menurunkan hambatan kontaknya. ¦ a compound of metal and silicon on the surface of source, drain and gate that lowers their contact resistance.
| Langkah ¦ Step | Masker ¦ Mask | Yang dikerjakan ¦ What happens |
| Isolasi (STI) ¦ Isolation (STI) | 1 | Parit 300 nm digali, diisi oksida CVD, lalu dipoles rata ¦ 300 nm trenches are dug, filled with CVD oxide and polished flat |
| Sumur n dan p ¦ n and p wells | 2, 3 | Implan yang dalam, lalu pemanasan ¦ Deep implants, then heating |
| Tegangan ambang ¦ Threshold voltage | 4, 5 | Implan dangkal untuk mengatur $V_T$ ¦ Shallow implants to set $V_T$ |
| Gerbang ¦ Gate | 6 | Oksida, polisilikon, lalu etsa anisotropik ¦ Oxide, polysilicon, then an anisotropic etch |
| Ujung source dan drain ¦ Source and drain tips | 7, 8 | Implan ringan, dengan gerbang sebagai maskernya ¦ Light implants, with the gate as the mask |
| Dinding samping ¦ Sidewall spacer | tanpa ¦ none | Nitrida diendapkan, lalu dietsa lurus ke bawah ¦ Nitride is deposited, then etched straight down |
| Source dan drain ¦ Source and drain | 9, 10 | Implan berat, lalu pemanasan yang sangat singkat ¦ Heavy implants, then very brief heating |
| Silisida ¦ Silicide | tanpa ¦ none | Logam bereaksi hanya di silikon yang terbuka ¦ Metal reacts only on bare silicon |
| Kontak dan kawat ¦ Contacts and wires | 11 dan seterusnya ¦ 11 onwards | Dua masker untuk setiap lapis logam ¦ Two masks for each metal layer |
@ fb-penampang Penampang CMOS setelah kontaknya dibuat. NMOS berada di sumur p, PMOS di sumur n, dan keduanya dipisahkan parit oksida. ¦ A CMOS cross-section after the contacts are made. The NMOS sits in a p-well, the PMOS in an n-well, and oxide trenches separate them.
# Mengapa gerbangnya menjadi masker? ¦ Why does the gate act as a mask?
. Source dan drain harus berakhir tepat di tepi gerbang. Kalau ada celah, kanalnya terputus. Kalau terlalu banyak tumpang tindih, muncul kapasitansi yang memperlambat transistornya. Kita bandingkan dua cara untuk mencapainya. ¦ Source and drain must end exactly at the edges of the gate. If there is a gap, the channel is broken. If they overlap too much, a capacitance appears that slows the transistor. We compare two ways to achieve this.
: Sejajar sendiri ¦ Self-aligned :: sebuah langkah yang memakai struktur yang sudah ada sebagai maskernya, sehingga posisinya tidak bergantung pada ketelitian penjajaran masker baru. ¦ a step that uses an existing structure as its mask, so that its position does not depend on how precisely a new mask is aligned.
{! Dua masker yang disejajarkan dengan simpangan baku $\sigma_1$ dan $\sigma_2$ terhadap tanda yang sama saling meleset dengan simpangan baku $\sqrt{\sigma_1^2+\sigma_2^2}$. Kalau tepi gerbang sendiri yang menjadi masker source dan drain, selisihnya **nol**. ¦ Two masks aligned with standard deviations $\sigma_1$ and $\sigma_2$ to the same mark miss each other with a standard deviation $\sqrt{\sigma_1^2+\sigma_2^2}$. If the edge of the gate itself masks source and drain, the difference is **zero**.
. **Asumsi:** kesalahan setiap masker saling bebas. ¦ **Assumption:** the errors of the masks are independent.
. **Langkah 1: dua masker.** Variansi selisih dua besaran yang bebas adalah jumlah variansinya, $\sigma_1^2+\sigma_2^2$. ¦ **Step 1: two masks.** The variance of the difference of two independent quantities is the sum of their variances, $\sigma_1^2+\sigma_2^2$.
. **Langkah 2: sejajar sendiri.** Di sini tepi gerbang dan tepi implannya adalah tepi yang **sama**, sehingga selisihnya nol. $\blacksquare$ ¦ **Step 2: self-aligned.** Here the edge of the gate and the edge of the implant are the **same** edge, so the difference is zero. $\blacksquare$
. **Artinya.** Tanpa cara ini gerbangnya harus dilebihkan $3\sigma$ di kedua sisi supaya kanalnya pasti tersambung. Kapasitansi tumpang tindihnya lalu memperlambat setiap transistor. ¦ **What it means.** Without this method the gate would need an extra $3\sigma$ on both sides to make sure the channel is connected. The overlap capacitance would then slow every transistor.
. **Batas berlakunya:** gerbangnya harus tahan pemanasan 1000 °C yang mengaktifkan dopan. Polisilikon tahan, sedangkan logam gerbang tidak. Karena itu gerbang logam modern dipasang belakangan (gate last): polisilikonnya hanya pengganti sementara, yang dicabut setelah semua langkah panas selesai. ¦ **Where it stops:** the gate must survive the 1000 °C heating that activates the dopants. Polysilicon does, the gate metals do not. Modern metal gates are therefore put in last (gate last): the polysilicon is only a temporary stand-in, removed after all the hot steps.
}
{= Setiap masker meleset dengan $\sigma = 1.5$ nm, dan lebar garisnya sendiri bervariasi dengan $\sigma = 1$ nm. Berapa jarak aman ($3\sigma$) di antara tepi kontak dan gerbang? ¦ Each mask is off by $\sigma = 1.5$ nm, and the line width itself varies by $\sigma = 1$ nm. What safe distance ($3\sigma$) is needed between the edge of a contact and the gate?
. **Hitungannya.** Ada dua masker dan satu variasi lebar: $3\sqrt{1.5^2+1.5^2+1^2} = 7.0$ nm. ¦ **The calculation.** There are two masks and one variation in width: $3\sqrt{1.5^2+1.5^2+1^2} = 7.0$ nm.
. **Artinya.** Di proses dengan jarak antargerbang 50 nm, 7 nm di setiap sisi itu mahal. Karena itu kontaknya juga dibuat sejajar sendiri, dengan tutup nitrida di atas gerbang yang tidak ikut teretsa. ¦ **What it means.** In a process with gates 50 nm apart, 7 nm on each side is expensive. Contacts are therefore made self-aligned as well, with a nitride cap on the gate that the etch does not attack.
}
{= Berapa dosis implan yang menaikkan $V_T$ sebesar 0.23 V dengan oksida gerbang 5 nm? ¦ Which implant dose raises $V_T$ by 0.23 V with a gate oxide of 5 nm?
. **Hubungannya.** Dosis $Q$ (atom per cm²) menambah muatan $qQ$ per luas, dan gerbangnya harus mengimbangi muatan itu lewat kapasitansi oksida: $\Delta V_T = \frac{qQ}{C_{ox}}$. ¦ **The relation.** A dose $Q$ (atoms per cm²) adds a charge $qQ$ per area, which the gate has to balance through the oxide capacitance: $\Delta V_T = \frac{qQ}{C_{ox}}$.
. **Angkanya.** $C_{ox} = 0.69$ µF/cm², sehingga $Q = 10^{12}$ /cm². ¦ **The numbers.** $C_{ox} = 0.69$ µF/cm², so $Q = 10^{12}$ /cm².
. **Artinya.** Dosis itu seribu kali lebih kecil daripada dosis source dan drain, dan harus tepat sampai sekitar 1%. ¦ **What it means.** That dose is a thousand times smaller than for source and drain, and it has to be right to about 1%.
}
# Memoles permukaan ¦ Polishing the surface
. Setelah paritnya diisi oksida, permukaannya tidak rata. Lensa litografi hanya fokus dalam rentang sekitar 100 nm, sehingga permukaan itu harus diratakan dahulu. ¦ After the trenches are filled with oxide, the surface is uneven. A lithography lens is in focus only over about 100 nm, so the surface has to be made flat first.
: CMP (chemical mechanical polishing) :: perataan permukaan wafer dengan bantalan berputar dan cairan yang berisi butiran halus dan bahan kimia. ¦ making a wafer flat with a rotating pad and a liquid that contains fine grains and chemicals.
: Kepadatan pola $\rho$ ¦ Pattern density $\rho$ :: bagian luas permukaan yang ditempati tonjolan. ¦ the share of the surface that is covered by raised parts.
{! Kalau laju poles sebanding dengan tekanan (hukum Preston), undakan setinggi $H$ di atas pola berkepadatan $\rho$ hilang dalam waktu $\frac{\rho H}{K}$, dengan $K$ laju poles di permukaan yang rata. ¦ If the polishing rate is proportional to the pressure (Preston's law), a step of height $H$ over a pattern of density $\rho$ is gone after a time $\frac{\rho H}{K}$, with $K$ the polishing rate on a flat surface.
. **Asumsi:** bantalannya kaku, sehingga hanya menyentuh tonjolannya. ¦ **Assumption:** the pad is stiff, so it touches only the raised parts.
. **Langkah 1: tekanannya.** Gaya yang sama ditanggung oleh bagian luas $\rho$ saja. Tekanan di tonjolannya karena itu $\frac1\rho$ kali lebih besar. ¦ **Step 1: the pressure.** The same force is carried by only a share $\rho$ of the area. The pressure on the raised parts is therefore $\frac1\rho$ times as high.
. **Langkah 2: waktunya.** Tonjolannya terkikis dengan laju $\frac K\rho$, sehingga tinggi $H$ habis dalam $\frac{\rho H}K$. $\blacksquare$ ¦ **Step 2: the time.** The raised parts wear at a rate $\frac K\rho$, so a height $H$ is gone after $\frac{\rho H}K$. $\blacksquare$
. **Artinya.** Daerah yang padat selesai lebih lambat daripada daerah yang jarang. Chip dengan kepadatan yang tidak merata karena itu menjadi bergelombang. ¦ **What it means.** Dense regions finish later than sparse ones. A chip of uneven density therefore ends up wavy.
. **Batas berlakunya:** bantalan yang sebenarnya lentur, sehingga juga mengikis dasar lembah yang lebar. Gejala ini disebut dishing. ¦ **Where it stops:** a real pad is flexible, so it also wears down the floor of wide valleys. This is called dishing.
}
& fb-poles Tinggi tonjolan di daerah padat dan jarang terhadap waktu poles. Geser kepadatan daerah padatnya. ¦ The height of the raised parts in a dense and a sparse region against polishing time. Slide the density of the dense region.
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Selisih dua masker ¦ Misalignment of two masks | $\sqrt{\sigma_1^2+\sigma_2^2}$ |
| Selisih langkah yang sejajar sendiri ¦ Misalignment of a self-aligned step | 0 |
| Pergeseran ambang oleh dosis $Q$ ¦ Threshold shift from a dose $Q$ | $\frac{qQ}{C_{ox}}$ |
| Waktu poles sebuah undakan ¦ Time to polish a step | $\frac{\rho H}K$ |
# Tantangan ¦ Challenges
{ **Dinding tanpa masker.** Nitrida setebal $t$ diendapkan merata di atas gerbang setinggi $H$, lalu dietsa lurus ke bawah sedalam $t$. Buktikan bahwa yang tersisa hanya dinding selebar $t$ di samping gerbang. Berapa banyak etsa berlebih yang boleh dilakukan sebelum dindingnya habis? ¦ **Spacers without a mask.** Nitride of thickness $t$ is deposited evenly over a gate of height $H$ and then etched straight down by $t$. Prove that only a wall of width $t$ beside the gate remains. How much overetch is allowed before the wall is gone?
. **Langkah 1: tebal vertikalnya.** Lapisan itu mengikuti bentuk permukaan. Di bidang datar tebal **vertikal**-nya $t$. Tepat di samping gerbang, sampai sejauh $t$ darinya, tebal vertikalnya $H + t$. ¦ **Step 1: the vertical thickness.** The film follows the shape of the surface. On flat ground its **vertical** thickness is $t$. Right beside the gate, out to a distance $t$, its vertical thickness is $H + t$.
. **Langkah 2: etsanya.** Etsa sedalam $t$ menghabiskan bagian yang datar dan menyisakan tinggi $H$ di samping gerbang. $\blacksquare$ Etsa berlebihnya boleh sampai $H$. ¦ **Step 2: the etch.** Etching by $t$ clears the flat parts and leaves a height $H$ beside the gate. $\blacksquare$ The overetch may go up to $H$.
. **Artinya.** Lebar dinding ini ditentukan oleh **tebal lapisan**, bukan oleh litografi. Cara yang sama dipakai untuk membuat dua garis dari setiap garis yang tercetak (SADP, self-aligned double patterning). ¦ **What it means.** The width of this wall is set by the **thickness of the film**, not by lithography. The same method makes two lines out of every printed line (SADP, self-aligned double patterning).
}
{ **Antrean di pabrik.** Sebuah pabrik mengeluarkan 100 000 wafer per bulan, dan satu wafer memerlukan 3 bulan dari awal sampai akhir. Berapa wafer yang sedang dikerjakan? Buktikan hukum yang dipakai. Kalau waktu proses murninya 20 hari, apa yang terjadi pada wafer itu di sisa waktunya? ¦ **Queues in a factory.** A factory ships 100,000 wafers a month, and one wafer takes 3 months from start to finish. How many are in progress? Prove the law you use. If the pure processing time is 20 days, what happens to a wafer in the remaining time?
. **Langkah 1: hukum Little.** Sebut $L$ rata-rata banyaknya wafer di dalam pabrik, $\lambda$ keluarannya per satuan waktu, dan $W$ lamanya satu wafer di dalam. Dalam waktu yang panjang $T$, jumlah waktu tinggal semua wafer bisa dihitung dengan dua cara: $L\cdot T = \lambda T\cdot W$. Jadi $L=\lambda W$. $\blacksquare$ ¦ **Step 1: Little's law.** Let $L$ be the mean number of wafers inside the factory, $\lambda$ its output per unit time, and $W$ the time one wafer spends inside. Over a long time $T$, the total time spent inside by all wafers can be counted in two ways: $L\cdot T = \lambda T\cdot W$. So $L=\lambda W$. $\blacksquare$
. **Langkah 2: angkanya.** $L = 300\,000$ wafer. ¦ **Step 2: the number.** $L = 300\,000$ wafers.
. **Artinya.** Sisa waktunya dihabiskan untuk **mengantre**. Kalau sebuah mesin sibuk selama bagian $u$ dari waktunya, antreannya tumbuh seperti $\frac{u}{1-u}$. Mesin yang mahal harus selalu sibuk, sehingga antreannya panjang. ¦ **What it means.** The remaining time is spent **queueing**. If a machine is busy for a share $u$ of the time, its queue grows like $\frac{u}{1-u}$. Expensive machines must always be busy, so their queues are long.
}
{ **Tiristor yang tersembunyi.** Di dalam CMOS ada sebuah transistor PNP (source PMOS, sumur n, substrat) dan sebuah NPN (sumur n, substrat, source NMOS). Kolektor masing-masing adalah basis yang lain. Buktikan bahwa keduanya mengunci dalam keadaan menghantar kalau hasil kali penguatan arusnya $\beta_n\beta_p > 1$. Bagaimana parit dan sumur yang dalam mencegahnya? ¦ **The hidden thyristor.** CMOS contains a PNP transistor (PMOS source, n-well, substrate) and an NPN (n-well, substrate, NMOS source). The collector of each is the base of the other. Prove that both lock into conduction if the product of their current gains $\beta_n\beta_p > 1$. How do trenches and deep wells prevent it?
. **Langkah 1: ikuti satu gangguan.** Arus gangguan $i$ di basis NPN menjadi $\beta_ni$ di kolektornya. Kolektor itu basis PNP, sehingga yang kembali ke basis NPN adalah $\beta_p\beta_ni$. ¦ **Step 1: follow one disturbance.** A disturbance current $i$ in the base of the NPN becomes $\beta_ni$ at its collector. That collector is the base of the PNP, so what returns to the base of the NPN is $\beta_p\beta_ni$.
. **Langkah 2: syaratnya.** Kalau yang kembali lebih besar daripada $i$, arusnya terus tumbuh sampai dibatasi oleh catunya. $\blacksquare$ ¦ **Step 2: the condition.** If what returns exceeds $i$, the current keeps growing until the supply limits it. $\blacksquare$
. **Langkah 3: pencegahannya.** Parit membuat basis NPN lebih lebar, sehingga $\beta$-nya turun. Sumur yang berdoping tinggi di bawah mengalirkan arus gangguannya langsung ke kontak. ¦ **Step 3: prevention.** Trenches make the base of the NPN wider, which lowers its $\beta$. A heavily doped well below carries the disturbance straight to the contacts.
}
? Mengapa source dan drain diimplan **setelah** gerbang dibuat? ¦ Why are source and drain implanted **after** the gate is made?
+ Karena gerbangnya menjadi masker yang pasti sejajar ¦ Because the gate is a mask that is sure to be aligned
- Supaya kanalnya ikut terdoping ¦ So that the channel is doped as well
- Karena implan merusak oksida CVD ¦ Because implants damage CVD oxide
- Supaya satu implan bisa dihemat ¦ To save one implant
^ Tepi implannya adalah tepi gerbang itu sendiri. ¦ The edge of the implant is the edge of the gate itself.
? Ada tiga sumber galat yang bebas, sebesar 3, 4, dan 12 nm. Berapa galat totalnya? ¦ There are three independent errors of 3, 4 and 12 nm. What is the total error?
+ 13 nm
- 19 nm
- 12 nm
- 169 nm
^ $\sqrt{9+16+144}$.
? Bagaimana lebar dinding samping 10 nm ditentukan? ¦ What sets the width of a 10 nm sidewall spacer?
+ Oleh tebal nitrida yang diendapkan ¦ The thickness of the deposited nitride
- Oleh ukuran maskernya ¦ The size of a mask
- Oleh waktu penyinarannya ¦ The exposure time
- Oleh dosis implannya ¦ The implant dose
^ Langkah itu tidak memakai masker. ¦ That step uses no mask.
? Mengapa gerbang logam dipasang belakangan? ¦ Why are metal gates put in last?
+ Karena logamnya tidak tahan panas pengaktifan dopan ¦ Because the metal cannot take the heat that activates the dopants
- Karena logam lebih mahal ¦ Because metal costs more
- Karena polisilikon menghantar lebih baik ¦ Because polysilicon conducts better
- Karena maskernya belum siap ¦ Because its mask is not ready yet
^ Pengganti polisilikonnya dicabut setelah semua langkah panas selesai. ¦ The polysilicon stand-in is removed after all the hot steps.
? Kepadatan polanya 40% dan $K = 200$ nm per menit. Berapa lama sampai undakan 500 nm hilang? ¦ The pattern density is 40% and $K = 200$ nm a minute. How long until a 500 nm step is gone?
+ 1 menit ¦ 1 minute
- 2.5 menit ¦ 2.5 minutes
- 6 menit ¦ 6 minutes
- 24 detik ¦ 24 seconds
^ $\frac{0.4\cdot500}{200}$.
? Waktu dari awal sampai akhir dipotong menjadi setengahnya, dengan keluaran yang sama. Apa yang terjadi pada banyaknya wafer yang sedang dikerjakan? ¦ The time from start to finish is halved at the same output. What happens to the number of wafers in progress?
+ Menjadi setengah ¦ It halves
- Tetap ¦ It is unchanged
- Menjadi dua kali ¦ It doubles
- Menjadi seperempat ¦ It falls to a quarter
^ $L = \lambda W$.
`),

lesson('fb-finfet', 'fb-chip', 'Divais maju ¦ Advanced transistors', 'Bab ini menjelaskan mengapa gerbang transistor modern membungkus kanalnya dari beberapa sisi, dan bagaimana struktur itu dibuat. ¦ This chapter explains why the gate of a modern transistor wraps around its channel on several sides, and how such structures are made.', String.raw`
. Di bab [penskalaan](#/electronics/lessons/na-skala) kita melihat bahwa pengaruh drain masuk ke kanal sejauh kira-kira sebuah panjang $\Lambda$. Kalau gerbangnya tidak jauh lebih panjang daripada $\Lambda$, drain ikut membuka transistor yang seharusnya mati, dan arusnya bocor. ¦ In the chapter on [scaling](#/electronics/lessons/na-skala) we saw that the influence of the drain reaches into the channel over roughly a length $\Lambda$. If the gate is not much longer than $\Lambda$, the drain helps to open a transistor that should be off, and it leaks.
. Supaya gerbang bisa dibuat lebih pendek, $\Lambda$ harus dikecilkan. Caranya adalah menaruh gerbang di lebih banyak sisi kanal. ¦ To allow a shorter gate, $\Lambda$ has to shrink. The way to do that is to put the gate on more sides of the channel.
: FinFET :: transistor yang kanalnya berupa sirip silikon tipis yang berdiri, dengan gerbang di tiga sisinya. Dipakai sejak 2011. ¦ a transistor whose channel is a thin upright fin of silicon, with the gate on three of its sides. In use since 2011.
: Lembaran nano ¦ Nanosheets :: transistor yang kanalnya berupa beberapa lembaran silikon mendatar yang ditumpuk, masing-masing dikelilingi gerbang di keempat sisinya. Mulai dipakai sekitar 2022 sampai 2025. ¦ a transistor whose channel is a stack of horizontal silicon sheets, each surrounded by the gate on all four sides. Introduced around 2022 to 2025.
# Pengaruh banyaknya sisi ¦ The effect of the number of sides
{! Kanal berpenampang persegi dengan sisi $t$ dan gerbang di $n$ dari keempat sisinya punya $\Lambda_n \approx \sqrt{\frac{\epsilon_s}{n\,\epsilon_{ox}}t\,t_{ox}}$. Di sini $\epsilon_s$ dan $\epsilon_{ox}$ permitivitas silikon dan oksida, dan $t_{ox}$ tebal oksidanya. ¦ A channel of square cross-section with side $t$ and gates on $n$ of its four sides has $\Lambda_n \approx \sqrt{\frac{\epsilon_s}{n\,\epsilon_{ox}}t\,t_{ox}}$. Here $\epsilon_s$ and $\epsilon_{ox}$ are the permittivities of silicon and oxide, and $t_{ox}$ is the oxide thickness.
. **Asumsi:** potensial $\varphi$ hampir sama di seluruh penampangnya, dan $t_{ox} \ll t$. ¦ **Assumption:** the potential $\varphi$ is nearly uniform across the section, and $t_{ox} \ll t$.
. **Langkah 1: hukum Gauss di sebuah irisan.** Ambil irisan kanal setebal $dx$. Selisih fluks medan di sepanjang kanal harus sama dengan fluks yang keluar lewat oksida di $n$ sisi: $\epsilon_st^2\varphi''dx = n\,t\frac{\epsilon_{ox}}{t_{ox}}(\varphi-\varphi_g)dx$, dengan $\varphi_g$ potensial gerbangnya. ¦ **Step 1: Gauss's law on a slice.** Take a slice of the channel of thickness $dx$. The change in field flux along the channel must equal the flux leaving through the oxide on $n$ sides: $\epsilon_st^2\varphi''dx = n\,t\frac{\epsilon_{ox}}{t_{ox}}(\varphi-\varphi_g)dx$, with $\varphi_g$ the potential of the gate.
. **Langkah 2: baca panjangnya.** Ini berbentuk $\varphi'' = \frac{\varphi-\varphi_g}{\Lambda^2}$ dengan $\Lambda^2 = \frac{\epsilon_stt_{ox}}{n\epsilon_{ox}}$. Penyelesaiannya meluruh sebagai $e^{-x/\Lambda}$ dari drain. $\blacksquare$ ¦ **Step 2: read off the length.** This has the form $\varphi'' = \frac{\varphi-\varphi_g}{\Lambda^2}$ with $\Lambda^2 = \frac{\epsilon_stt_{ox}}{n\epsilon_{ox}}$. Its solution decays as $e^{-x/\Lambda}$ away from the drain. $\blacksquare$
. **Artinya.** Dari satu ke empat sisi $\Lambda$ menjadi setengah, sehingga gerbangnya boleh dibuat **setengah** panjangnya. ¦ **What it means.** From one side to four, $\Lambda$ halves, so the gate may be **half** as long.
. **Batas berlakunya:** elektron di kanal setipis 3 nm terkurung secara kuantum ([sumur](#/electronics/lessons/na-sumur)). Tegangan ambangnya bergeser, dan mobilitasnya turun karena permukaan yang kasar. ¦ **Where it stops:** electrons in a channel as thin as 3 nm are quantum confined ([wells](#/electronics/lessons/na-sumur)). The threshold voltage shifts, and the mobility drops because of rough surfaces.
}
{= Kanalnya $t = 5$ nm dengan oksida setara 1 nm. Gerbang harus sekurang-kurangnya $6\Lambda$. Berapa panjang terpendeknya untuk 1, 2, dan 4 sisi? ¦ The channel has $t = 5$ nm with an equivalent oxide of 1 nm. The gate must be at least $6\Lambda$ long. What is the shortest gate for 1, 2 and 4 sides?
. **Panjang $\Lambda$.** Dengan $\frac{\epsilon_s}{\epsilon_{ox}}=3$: $\sqrt{15} = 3.87$, 2.74, dan 1.94 nm. ¦ **The length $\Lambda$.** With $\frac{\epsilon_s}{\epsilon_{ox}}=3$: $\sqrt{15} = 3.87$, 2.74 and 1.94 nm.
. **Gerbangnya.** 23, 16, dan **12 nm**. ¦ **The gate.** 23, 16 and **12 nm**.
}
# Lebar dari ketinggian ¦ Width out of height
. Arus transistor sebanding dengan lebar kanalnya. Pada struktur yang berdiri, permukaan bergerbang jauh lebih luas daripada tapaknya di wafer. ¦ The current of a transistor is proportional to the width of its channel. In an upright structure the gated surface is far larger than its footprint on the wafer.
: Jarak ulang $P$ ¦ Pitch $P$ :: jarak dari satu struktur ke struktur berikutnya yang sama. ¦ the distance from one structure to the next identical one.
: Lebar efektif ¦ Effective width :: keliling permukaan bergerbang yang dilewati arus. ¦ the perimeter of the gated surface that carries current.
{! Sirip setinggi $H$ dan setebal $t$ dengan jarak ulang $P$ memberi lebar efektif $\frac{2H+t}P$ per satuan lebar tapak. Tumpukan $m$ lembaran selebar $w$ dan setebal $t$ memberi $\frac{2m(w+t)}{P}$. ¦ Fins of height $H$ and thickness $t$ at a pitch $P$ give an effective width of $\frac{2H+t}P$ per unit width of footprint. A stack of $m$ sheets of width $w$ and thickness $t$ gives $\frac{2m(w+t)}{P}$.
. **Asumsi:** arusnya mengalir merata di semua permukaan yang bergerbang. ¦ **Assumption:** current flows evenly along every gated surface.
. **Langkah 1.** Hitung kelilingnya. Sirip punya dua dinding setinggi $H$ dan satu atap selebar $t$. Setiap lembaran punya empat sisi, dengan keliling $2(w+t)$. Bagi dengan $P$. $\blacksquare$ ¦ **Step 1.** Count the perimeter. A fin has two walls of height $H$ and a roof of width $t$. Each sheet has four sides, with a perimeter $2(w+t)$. Divide by $P$. $\blacksquare$
. **Artinya.** Sirip hanya bisa ditambah dalam bilangan bulat: 1, 2, 3. Lebar lembaran bisa dipilih bebas. Itu penting untuk sel [SRAM](#/electronics/lessons/el-memori), yang memerlukan perbandingan lebar transistor yang tepat. ¦ **What it means.** Fins can be added only in whole numbers: 1, 2, 3. The width of a sheet can be chosen freely. That matters for [SRAM](#/electronics/lessons/el-memori) cells, which need exact ratios of transistor widths.
. **Batas berlakunya:** sirip yang tinggi dan tipis bisa roboh saat dicuci. Lembaran yang paling bawah dialiri arus lebih sedikit, karena hambatan serinya lebih besar. ¦ **Where it stops:** tall thin fins can topple during a wet clean. The lowest sheet carries less current, because its series resistance is larger.
}
{= Sebuah proses memakai sirip dengan $H = 50$, $t = 7$, dan $P = 27$ nm. Bandingkan lebar efektifnya dengan tiga lembaran $w = 25$ dan $t = 5$ nm di tapak 45 nm. ¦ A process uses fins with $H = 50$, $t = 7$ and $P = 27$ nm. Compare their effective width with three sheets of $w = 25$ and $t = 5$ nm on a 45 nm footprint.
. **Hitungannya.** $\frac{107}{27} = 4.0$ dan $\frac{180}{45} = 4.0$. ¦ **The calculation.** $\frac{107}{27} = 4.0$ and $\frac{180}{45} = 4.0$.
. **Artinya.** Arusnya sama. Tetapi lembarannya bergerbang di empat sisi, sehingga gerbangnya boleh lebih pendek, dan lebarnya bisa diatur. ¦ **What it means.** The current is the same. But the sheets are gated on four sides, so their gate may be shorter, and their width can be adjusted.
}
& fb-sirip Lebar efektif per tapak terhadap tinggi struktur, untuk sirip dan lembaran. Geser jarak ulang siripnya. ¦ Effective width per footprint against the height of the structure, for fins and sheets. Slide the fin pitch.
. Bagaimana lembaran yang menggantung bisa dibuat? Pertama, lapisan Si dan SiGe (campuran silikon dan germanium) ditumbuhkan bergantian secara [epitaksi](#/electronics/lessons/fb-cvd). Kemudian sebuah etsa selektif melarutkan **hanya** SiGe-nya. Yang tersisa adalah lembaran silikon yang ditahan di kedua ujungnya. Akhirnya ALD mengisi celahnya dengan oksida dan logam gerbang. ¦ How can hanging sheets be made? First, layers of Si and SiGe (a mixture of silicon and germanium) are grown in turn by [epitaxy](#/electronics/lessons/fb-cvd). Then a selective etch dissolves **only** the SiGe. What remains are sheets of silicon held at both ends. Finally ALD fills the gaps with oxide and gate metal.
# Meregangkan kristal ¦ Straining the crystal
. Jarak antaratom di SiGe lebih besar daripada di silikon, sebesar 4.2% dikalikan kadar germaniumnya. SiGe di source dan drain karena itu menekan kanal di antaranya. Di kristal yang tertekan massa efektif hole lebih kecil, sehingga hole bergerak lebih cepat. Sejak 2003 sebagian besar kenaikan kecepatan PMOS berasal dari cara ini, bukan hanya dari ukuran yang mengecil. ¦ The spacing between atoms in SiGe is larger than in silicon, by 4.2% times its germanium content. SiGe in source and drain therefore squeezes the channel between them. In a compressed crystal the effective mass of holes is smaller, so they move faster. Since 2003 much of the speed gain of PMOS transistors has come from this, not only from smaller sizes.
# Ringkasan ¦ Summary
| Struktur ¦ Structure | Sisi bergerbang ¦ Gated sides | Lebar efektif per tapak ¦ Effective width per footprint |
| Datar ¦ Planar | 1 | paling banyak 1 ¦ at most 1 |
| FinFET | 3 | $\frac{2H+t}P$ |
| Lembaran nano ¦ Nanosheets | 4 | $\frac{2m(w+t)}P$ |
. Panjang pengaruh drain adalah $\Lambda_n=\sqrt{\frac{\epsilon_s}{n\,\epsilon_{ox}}t\,t_{ox}}$. ¦ The reach of the drain is $\Lambda_n=\sqrt{\frac{\epsilon_s}{n\,\epsilon_{ox}}t\,t_{ox}}$.
# Tantangan ¦ Challenges
{ **Panas yang terjebak.** Sebuah sirip dikelilingi oksida, yang hampir tidak menghantar panas (konduktivitas termal $\kappa = 1.4$ W/mK). Silikon setipis itu punya $\kappa = 13$ W/mK. Panas sebesar $P$ masuk di puncak sirip setinggi 50 nm dengan penampang $7\times100$ nm² dan mengalir turun ke wafer. Buktikan bahwa kenaikan suhunya $\frac{PH}{\kappa A}$, dan hitung untuk 10 µW. ¦ **Trapped heat.** A fin is surrounded by oxide, which hardly conducts heat (thermal conductivity $\kappa = 1.4$ W/mK). Silicon this thin has $\kappa = 13$ W/mK. Heat $P$ enters at the top of a fin 50 nm high with a cross-section of $7\times100$ nm² and flows down to the wafer. Prove that its temperature rises by $\frac{PH}{\kappa A}$, and evaluate it for 10 µW.
. **Langkah 1: hukum Fourier.** Panas yang mengalir lewat batang setinggi $H$ berpenampang $A$ adalah $P = \kappa A\frac{\Delta T}H$. Selesaikan untuk $\Delta T$. $\blacksquare$ ¦ **Step 1: Fourier's law.** The heat flowing through a bar of height $H$ and cross-section $A$ is $P = \kappa A\frac{\Delta T}H$. Solve for $\Delta T$. $\blacksquare$
. **Langkah 2: angkanya.** $\frac{10^{-5}\cdot5\cdot10^{-8}}{13\cdot7\cdot10^{-16}} = 55$ K. Kalau konduktivitasnya seperti silikon tebal (148 W/mK), hasilnya hanya 5 K. ¦ **Step 2: the numbers.** $\frac{10^{-5}\cdot5\cdot10^{-8}}{13\cdot7\cdot10^{-16}} = 55$ K. With the conductivity of bulk silicon (148 W/mK) it would be only 5 K.
. **Artinya.** Transistor yang lebih tipis menjadi lebih panas, dan panas mempercepat penuaannya. ¦ **What it means.** Thinner transistors run hotter, and heat speeds up their ageing.
}
{ **Catu dari belakang wafer.** Catu 0.7 V turun lewat 15 lapis kawat di sisi depan, dengan hambatan total 60 Ω, ke blok yang menarik 0.5 mA. Berapa persen tegangannya hilang? Kalau catunya datang dari sisi belakang wafer, hambatannya hanya 10 Ω. Anggap tunda gerbang logika sebanding dengan $\frac{V}{(V-0.3)^{1.3}}$. Berapa persen lebih cepat bloknya? ¦ **Power from the back.** A 0.7 V supply comes down through 15 layers of wiring on the front, 60 Ω in total, to a block drawing 0.5 mA. What percentage of the voltage is lost? If the supply comes from the back of the wafer, the resistance is only 10 Ω. Assume that the delay of a logic gate is proportional to $\frac{V}{(V-0.3)^{1.3}}$. By what percentage is the block faster?
. **Langkah 1: tegangan yang hilang.** Dari depan $60\cdot0.5\text{ mA}=30$ mV, yaitu 4.3%. Dari belakang 5 mV. ¦ **Step 1: the lost voltage.** From the front $60\cdot0.5\text{ mA}=30$ mV, which is 4.3%. From the back 5 mV.
. **Langkah 2: tundanya.** $\frac{0.67}{0.37^{1.3}} = 2.44$ dibandingkan dengan $\frac{0.695}{0.395^{1.3}} = 2.33$. Bloknya **5% lebih cepat**. ¦ **Step 2: the delay.** $\frac{0.67}{0.37^{1.3}} = 2.44$ compared with $\frac{0.695}{0.395^{1.3}} = 2.33$. The block is **5% faster**.
. **Artinya.** Selain itu semua kawat di sisi depan sekarang bebas untuk sinyal. ¦ **What it means.** In addition, all the wires on the front are now free for signals.
}
{ **Sirip yang tidak sama tebal.** Tebal sirip 6 nm bervariasi dengan $\sigma = 0.4$ nm. Energi kurungan elektronnya $E_1 = \frac{\hbar^2\pi^2}{2m^*t^2}$ dengan $m^* = 0.92m_0$. Berapa meV tegangan ambangnya bervariasi karena itu? Buktikan bahwa untuk sirip 4 nm akibatnya 3.4 kali lebih buruk. ¦ **Fins of unequal thickness.** The thickness of a 6 nm fin varies by $\sigma = 0.4$ nm. The confinement energy of its electrons is $E_1 = \frac{\hbar^2\pi^2}{2m^*t^2}$ with $m^* = 0.92m_0$. By how many meV does the threshold vary because of this? Prove that for a 4 nm fin the effect is 3.4 times worse.
. **Langkah 1: energinya.** $E_1 = \frac{0.376}{0.92\cdot36} = 11.4$ meV. ¦ **Step 1: the energy.** $E_1 = \frac{0.376}{0.92\cdot36} = 11.4$ meV.
. **Langkah 2: turunannya.** $E_1\propto t^{-2}$, sehingga perubahannya $\frac{2E_1}t\sigma = 1.5$ meV. ¦ **Step 2: the derivative.** $E_1\propto t^{-2}$, so it changes by $\frac{2E_1}t\sigma = 1.5$ meV.
. **Langkah 3: 4 nm.** Variasi itu sebanding dengan $t^{-3}$, dan $1.5^3 = 3.4$. $\blacksquare$ ¦ **Step 3: 4 nm.** The variation is proportional to $t^{-3}$, and $1.5^3 = 3.4$. $\blacksquare$
. **Artinya.** Pengaruhnya kecil di 6 nm, tetapi terasa di 3 nm. ¦ **What it means.** The effect is small at 6 nm, but noticeable at 3 nm.
}
? Sirip dibuat 1.5 kali lebih tinggi, dan $t$ kecil dibandingkan dengan $H$. Apa yang terjadi pada arus per tapaknya? ¦ Fins are made 1.5 times taller, and $t$ is small compared with $H$. What happens to the current per footprint?
+ Naik sekitar 1.5 kali ¦ It rises about 1.5 times
- Tetap ¦ It is unchanged
- Naik 2.25 kali ¦ It rises 2.25 times
- Turun ¦ It falls
^ Lebar efektifnya $\frac{2H+t}P$. ¦ The effective width is $\frac{2H+t}P$.
? Banyaknya sisi yang bergerbang naik dari dua menjadi empat. Menjadi berapa $\Lambda$? ¦ The number of gated sides rises from two to four. What becomes of $\Lambda$?
+ 0.71 kali ¦ 0.71 times
- 0.5 kali ¦ 0.5 times
- 2 kali ¦ 2 times
- Tetap ¦ Unchanged
^ $\frac1{\sqrt2}$.
? Apa keuntungan lembaran nano bagi perancang sel SRAM? ¦ What do nanosheets offer the designer of an SRAM cell?
+ Lebar transistor yang bisa dipilih bebas ¦ A transistor width that can be chosen freely
- Tegangan catu yang lebih tinggi ¦ A higher supply voltage
- Tidak perlu litografi ¦ No need for lithography
- Oksida yang lebih tebal ¦ A thicker oxide
^ Banyaknya sirip hanya bisa berupa bilangan bulat. ¦ Fins come only in whole numbers.
? Jarak antaratom SiGe dengan 30% Ge berapa persen lebih besar daripada di silikon? ¦ By what percentage is the atomic spacing of SiGe with 30% Ge larger than that of silicon?
+ 1.3%
- 4.2%
- 30%
- 0.13%
^ $0.3\cdot4.2\%$.
? Bagaimana lembaran silikon dilepaskan dari tumpukannya? ¦ How are the silicon sheets freed from their stack?
+ SiGe di antaranya dilarutkan ¦ The SiGe between them is dissolved
- Tumpukannya dipotong dengan laser ¦ The stack is cut by laser
- Tumpukannya dipoles ¦ The stack is polished
- Tumpukannya dipanaskan sampai terpisah ¦ The stack is heated until it separates
^ Etsa itu selektif terhadap SiGe. ¦ The etch is selective to SiGe.
? Apa yang terutama dikurangi oleh catu dari belakang wafer? ¦ What does supplying power from the back mainly reduce?
+ Tegangan yang hilang di kawat dan kepadatan kawatnya ¦ The voltage lost in the wires and the crowding of the wires
- Banyaknya transistor ¦ The number of transistors
- Panjang gerbangnya ¦ The gate length
- Kadar dopannya ¦ The doping level
^ Kawat di sisi depan lalu hanya dipakai untuk sinyal. ¦ The wires on the front are then used only for signals.
`),

lesson('fb-kawat', 'fb-chip', 'Interkoneksi, kemasan, dan uji ¦ Interconnect, packaging and test', 'Bab ini membahas kawat di atas transistor: mengapa kawat itu lambat, mengapa bisa putus sendiri, dan bagaimana chip yang rusak ditemukan sebelum dikirim. ¦ This chapter treats the wires above the transistors: why they are slow, why they can break by themselves, and how bad chips are found before they are shipped.', String.raw`
. Chip modern punya sekitar 100 km kawat di 15 lapis. Transistor menjadi lebih cepat kalau dikecilkan. Kawat justru menjadi **lebih lambat**, dan kita akan membuktikannya. ¦ A modern chip has some 100 km of wire in 15 layers. A transistor becomes faster when it shrinks. A wire becomes **slower**, and we will prove it.
: Interkoneksi ¦ Interconnect :: semua kawat dan sambungan di antara transistor sebuah chip. ¦ all the wires and connections between the transistors of a chip.
: Tunda ¦ Delay :: waktu dari perubahan di masukan sampai keluarannya mencapai setengah dari nilai akhirnya (50%). ¦ the time from a change at the input until the output reaches half of its final value (50%).
# Tunda sebuah kawat ¦ The delay of a wire
. Setiap potongan kawat punya hambatan, dan juga kapasitansi terhadap kawat di sekitarnya. Sebut $r$ hambatan per panjang dan $c$ kapasitansi per panjang. Ujung yang jauh baru berubah setelah semua kapasitansi di sepanjang jalan terisi lewat hambatan di depannya. ¦ Every piece of a wire has resistance, and also capacitance to the wires around it. Call $r$ the resistance per length and $c$ the capacitance per length. The far end changes only after all the capacitance along the way has been charged through the resistance before it.
: Tunda Elmore ¦ Elmore delay :: perkiraan tunda rangkaian RC: jumlah dari setiap kapasitansi dikalikan hambatan yang dilewati arus pengisinya dari sumber. ¦ an estimate of the delay of an RC network: the sum of each capacitance times the resistance its charging current passes from the source.
{! Kawat sepanjang $L$ punya tunda Elmore $\frac{rcL^2}2$, dan tundanya sampai 50% adalah $0.38\,rcL^2$. Kalau semua ukuran penampangnya dibagi $\kappa$ pada panjang yang sama, tundanya naik $\kappa^2$ kali. ¦ A wire of length $L$ has an Elmore delay of $\frac{rcL^2}2$, and its delay to 50% is $0.38\,rcL^2$. If all sizes of its cross-section are divided by $\kappa$ at equal length, the delay grows $\kappa^2$ times.
. **Asumsi:** ada sumber ideal di satu ujung, ujung yang lain terbuka, dan induktansinya diabaikan. ¦ **Assumption:** an ideal source at one end, an open far end, and negligible inductance.
. **Langkah 1: jumlahkan.** Potongan kapasitansi $c\,dx$ di $x$ diisi lewat hambatan $rx$. Jumlahnya $\int_0^Lrx\,c\,dx = \frac{rcL^2}2$. Angka 0.38 berasal dari penyelesaian persamaan difusi untuk kawat itu. ¦ **Step 1: add up.** The piece of capacitance $c\,dx$ at $x$ is charged through a resistance $rx$. The sum is $\int_0^Lrx\,c\,dx = \frac{rcL^2}2$. The number 0.38 comes from solving the diffusion equation for the wire.
. **Langkah 2: perkecil penampangnya.** $r$ sebanding dengan $\frac1A$, dengan $A$ luas penampangnya, sehingga naik $\kappa^2$. Sedangkan $c$ hanya bergantung pada perbandingan ukurannya, sehingga tetap. $\blacksquare$ ¦ **Step 2: shrink the cross-section.** $r$ is proportional to $\frac1A$, with $A$ the area of the cross-section, so it rises by $\kappa^2$. But $c$ depends only on ratios of sizes, so it stays the same. $\blacksquare$
. **Artinya.** Tundanya sebanding dengan **kuadrat** panjangnya. Kawat pendek hampir tidak terasa, kawat panjang sangat lambat. ¦ **What it means.** The delay is proportional to the **square** of the length. Short wires hardly matter, long wires are very slow.
. **Batas berlakunya:** pada kawat yang lebar dan cepat di lapis teratas induktansinya ikut berperan. Kawat seperti itu adalah [saluran transmisi](#/physics/lessons/eg-tl-waktu). ¦ **Where it stops:** in the wide, fast wires of the top layers, inductance plays a part. Such wires are [transmission lines](#/physics/lessons/eg-tl-waktu).
}
{= Sebuah kawat berpenampang 40 nm $\times$ 80 nm punya resistivitas efektif $5\cdot10^{-8}$ Ωm dan kapasitansi 0.2 fF/µm. Berapa tundanya untuk 0.1 mm dan 1 mm? ¦ A wire of cross-section 40 nm $\times$ 80 nm has an effective resistivity of $5\cdot10^{-8}$ Ωm and a capacitance of 0.2 fF/µm. What is its delay over 0.1 mm and 1 mm?
. **Hambatannya.** 15.6 Ω/µm. ¦ **The resistance.** 15.6 Ω/µm.
. **Tundanya.** $0.38\,rcL^2$ memberi 12 ps dan **1.2 ns**. ¦ **The delay.** $0.38\,rcL^2$ gives 12 ps and **1.2 ns**.
. **Artinya.** Satu milimeter memerlukan waktu lebih dari tiga siklus jam 3 GHz. Karena itu sinyal yang jauh dinaikkan ke lapis atas, yang kawatnya lebih tebal. ¦ **What it means.** One millimetre takes longer than three cycles of a 3 GHz clock. This is why distant signals are taken up to the upper layers, whose wires are thicker.
}
& fb-kawat Tunda terhadap panjang, untuk kawat polos dan kawat dengan penguat ulang (lihat tantangan 1). Geser lebar kawatnya. ¦ Delay against length, for a bare wire and for one with repeaters (see challenge 1). Slide the width of the wire.
# Atom logam yang terdorong arus ¦ Metal atoms pushed by current
. Rapat arus $j$ di kawat chip mencapai jutaan ampere per cm². Pada arus sebesar itu elektron yang menabrak atom logam perlahan mendorong atomnya. ¦ The current density $j$ in the wires of a chip reaches millions of amperes per cm². At such currents, the electrons that hit metal atoms slowly push them along.
: Elektromigrasi ¦ Electromigration :: perpindahan atom logam karena dorongan elektron. Di satu ujung kawat terbentuk rongga, dan di ujung lain atomnya menumpuk. ¦ the movement of metal atoms caused by the push of electrons. A void forms at one end of the wire, and atoms pile up at the other.
{! Kawat dengan panjang $L$ dan rapat arus $j$ yang memenuhi $jL < \frac{\Omega\,\Delta\sigma}{eZ^*\rho}$ **tidak pernah** putus karena elektromigrasi (syarat Blech). Di sini $\Omega$ volume satu atom, $\Delta\sigma$ selisih tegangan mekanik yang memecahkan bahannya, $\rho$ resistivitas, dan $Z^*$ muatan efektif atomnya. ¦ A wire of length $L$ and current density $j$ with $jL < \frac{\Omega\,\Delta\sigma}{eZ^*\rho}$ **never** fails by electromigration (Blech's condition). Here $\Omega$ is the volume of one atom, $\Delta\sigma$ the difference in mechanical stress that breaks the material, $\rho$ the resistivity, and $Z^*$ the effective charge of an atom.
. **Asumsi:** kedua ujung kawat tertutup lapisan yang tidak bisa dilewati atom logam. ¦ **Assumption:** both ends of the wire are closed by layers that metal atoms cannot cross.
. **Langkah 1: dua gaya.** Dorongan elektron pada setiap atom adalah $eZ^*\rho j$. Atom menumpuk di anoda, sehingga di sana timbul tekanan mekanik yang mendorong balik. ¦ **Step 1: two forces.** The push of the electrons on each atom is $eZ^*\rho j$. Atoms pile up at the anode, so a mechanical pressure builds there that pushes back.
. **Langkah 2: keseimbangan.** Atom berhenti bergerak kalau $\Omega\frac{d\sigma}{dx} = eZ^*\rho j$. Sepanjang $L$ selisih tegangannya $\frac{eZ^*\rho jL}\Omega$. Kalau itu di bawah batas pecahnya $\Delta\sigma$, keseimbangan tercapai sebelum kawatnya rusak. $\blacksquare$ ¦ **Step 2: balance.** The atoms stop moving when $\Omega\frac{d\sigma}{dx} = eZ^*\rho j$. Over a length $L$ the stress difference is $\frac{eZ^*\rho jL}\Omega$. If that is below the breaking point $\Delta\sigma$, balance is reached before the wire is damaged. $\blacksquare$
. **Artinya.** Yang menentukan adalah hasil kali $jL$. Kawat yang pendek boleh dialiri rapat arus yang besar. ¦ **What it means.** The product $jL$ decides. A short wire may carry a high current density.
. **Batas berlakunya:** kawat yang lebih panjang akhirnya putus. Umur mediannya mengikuti rumus Black, $t_{50} = \frac{A}{j^2}e^{E_a/kT}$, dengan $A$ tetapan. Rumus itu berasal dari pengukuran: $E_a$ dan pangkatnya diukur pada suhu tinggi, lalu diperkirakan untuk suhu kerja. ¦ **Where it stops:** longer wires eventually fail. Their median life follows Black's formula, $t_{50} = \frac{A}{j^2}e^{E_a/kT}$, with $A$ a constant. That formula comes from measurement: $E_a$ and the exponent are measured hot and extrapolated to working temperature.
}
{= Kawat tembaga ($E_a = 0.9$ eV) diuji di 300 °C dengan dua kali rapat arus kerjanya, dan mati setelah 100 jam. Berapa umurnya di 105 °C dengan arus kerjanya? ¦ Copper wires ($E_a = 0.9$ eV) are tested at 300 °C with twice their working current density, and die after 100 hours. What is their life at 105 °C and the working current?
. **Faktornya.** $2^2\cdot e^{\frac{0.9}{k}\left(\frac1{378}-\frac1{573}\right)} = 4\cdot12\,100$. ¦ **The factor.** $2^2\cdot e^{\frac{0.9}{k}\left(\frac1{378}-\frac1{573}\right)} = 4\cdot12\,100$.
. **Umurnya.** 4.8 juta jam, sekitar 550 tahun. ¦ **The life.** 4.8 million hours, about 550 years.
. **Artinya.** Angka yang besar itu perlu. Sebuah chip punya miliaran kawat, dan yang menentukan umurnya bukan kawat rata-rata, melainkan kawat yang paling lemah. ¦ **What it means.** Such a large number is needed. A chip has billions of wires, and its life is set not by the average wire but by the weakest one.
}
# Menguji chip ¦ Testing chips
. Sebagian chip di setiap wafer rusak. **Hasil** $Y$ (yield) adalah bagian chip yang baik ([bab hasil](#/electronics/lessons/fb-alur)). Chip yang rusak harus ditemukan sebelum dikirim, tetapi tidak ada uji yang menemukan semuanya. ¦ Some of the chips on every wafer are bad. The **yield** $Y$ is the share of good chips ([the chapter on yield](#/electronics/lessons/fb-alur)). Bad chips must be found before shipping, but no test finds them all.
: Cakupan uji $T$ ¦ Test coverage $T$ :: bagian dari semua cacat yang mungkin yang bisa ditemukan oleh ujinya. ¦ the share of all possible faults that the test can detect.
: Bagian rusak yang terkirim $DL$ ¦ Defect level $DL$ :: bagian chip yang rusak di antara chip yang lolos uji. ¦ the share of bad chips among those that pass the test.
{! Proses dengan hasil $Y$ dan uji dengan cakupan $T$ mengirim bagian rusak $DL = 1 - Y^{1-T}$ (rumus Williams dan Brown). ¦ A process of yield $Y$ with a test of coverage $T$ ships a defective share $DL = 1 - Y^{1-T}$ (the formula of Williams and Brown).
. **Asumsi:** cacatnya bebas satu sama lain, dan masing-masing terdeteksi dengan peluang $T$. ¦ **Assumption:** the faults are independent of each other, and each is detected with probability $T$.
. **Langkah 1: banyaknya cacat.** Banyaknya cacat per chip mengikuti distribusi Poisson dengan rata-rata $m$. Chip yang baik tidak punya cacat, sehingga $Y=e^{-m}$ dan $m = -\ln Y$. ¦ **Step 1: the number of faults.** The number of faults per chip follows a Poisson distribution with mean $m$. A good chip has none, so $Y=e^{-m}$ and $m = -\ln Y$.
. **Langkah 2: pisahkan.** Cacat yang terdeteksi dan yang tidak terdeteksi adalah dua besaran Poisson yang **bebas**, dengan rata-rata $mT$ dan $m(1-T)$. ¦ **Step 2: split them.** Detected and undetected faults are two **independent** Poisson quantities, with means $mT$ and $m(1-T)$.
. **Langkah 3: chip yang lolos.** Chip yang lolos uji benar-benar baik kalau tidak punya cacat yang tidak terdeteksi. Peluangnya $e^{-m(1-T)} = Y^{1-T}$. $\blacksquare$ ¦ **Step 3: chips that pass.** A chip that passes is truly good if it has no undetected fault. The probability is $e^{-m(1-T)} = Y^{1-T}$. $\blacksquare$
. **Artinya.** Bagian rusak yang terkirim bisa dikurangi dengan proses yang lebih baik atau dengan uji yang lebih lengkap. ¦ **What it means.** The defect level can be reduced by a better process or by a more complete test.
. **Batas berlakunya:** cacat yang menggerombol di chip yang sama membuat angkanya lebih baik. Cacat yang tidak ada di model ujinya membuat angkanya lebih buruk. ¦ **Where it stops:** faults that cluster on the same chip make the figure better. Faults that the test's model does not include make it worse.
}
{= Sebuah proses punya $Y = 50\%$ dan cakupan uji 99%. Berapa chip rusak per juta yang terkirim? Berapa cakupan yang diperlukan untuk 10 per juta? ¦ A process has $Y = 50\%$ and a test coverage of 99%. How many bad chips per million are shipped? Which coverage gives 10 per million?
. **Yang terkirim.** $1-0.5^{0.01} = 6900$ per juta. Industri mobil meminta kurang dari 1. ¦ **What is shipped.** $1-0.5^{0.01} = 6900$ per million. Car makers ask for less than 1.
. **Untuk 10 per juta.** $T = 1-\frac{10^{-5}}{\ln2} = 99.9986\%$. ¦ **For 10 per million.** $T = 1-\frac{10^{-5}}{\ln2} = 99.9986\%$.
. **Artinya.** Cakupan setinggi itu hanya mungkin kalau chipnya sejak awal dirancang supaya [mudah diuji](#/electronics/lessons/ic-uji). ¦ **What it means.** Coverage that high is possible only if the chip was designed from the start to be [easy to test](#/electronics/lessons/ic-uji).
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Tunda kawat sampai 50% ¦ Wire delay to 50% | $0.38\,rcL^2$ |
| Kawat yang tidak pernah putus ¦ A wire that never fails | $jL < \frac{\Omega\,\Delta\sigma}{eZ^*\rho}$ |
| Umur kawat lainnya ¦ Life of other wires | $\frac{A}{j^2}e^{E_a/kT}$ |
| Bagian rusak yang terkirim ¦ Defect level | $1-Y^{1-T}$ |
# Tantangan ¦ Challenges
{ **Penguat ulang.** Sebuah kawat panjang dipotong setiap jarak $\ell$ oleh inverter. Inverter terkecil punya hambatan $R_0$ dan kapasitansi $C_0$, dengan kapasitansi masukan sama dengan kapasitansi keluaran. Inverter yang dipakai $s$ kali lebih besar. Buktikan bahwa jarak terbaiknya $\ell = \sqrt{\frac{1.38R_0C_0}{0.38rc}}$, dan bahwa tundanya menjadi **linear** terhadap panjang. Hitung $\ell$ untuk $R_0C_0 = 0.5$ ps dan kawat di contoh tadi. ¦ **Repeaters.** A long wire is cut every distance $\ell$ by an inverter. The smallest inverter has a resistance $R_0$ and a capacitance $C_0$, with equal input and output capacitance. The inverters used are $s$ times larger. Prove that the best distance is $\ell = \sqrt{\frac{1.38R_0C_0}{0.38rc}}$, and that the delay becomes **linear** in length. Evaluate $\ell$ for $R_0C_0 = 0.5$ ps and the wire of the example above.
. **Langkah 1: tunda satu ruas.** Inverternya mengisi kapasitansinya sendiri, kawatnya, dan inverter berikutnya: $0.69\left[2R_0C_0 + \frac{R_0}sc\ell + r\ell sC_0\right] + 0.38rc\ell^2$. ¦ **Step 1: the delay of one section.** The inverter charges its own capacitance, the wire and the next inverter: $0.69\left[2R_0C_0 + \frac{R_0}sc\ell + r\ell sC_0\right] + 0.38rc\ell^2$.
. **Langkah 2: per satuan panjang.** Bagi dengan $\ell$. Hanya dua suku yang masih bergantung pada $\ell$: $\frac{1.38R_0C_0}\ell + 0.38rc\ell$. Jumlahnya terkecil kalau keduanya sama besar. $\blacksquare$ Banyaknya ruas sebanding dengan panjang kawatnya, sehingga tundanya juga. ¦ **Step 2: per unit length.** Divide by $\ell$. Only two terms still depend on $\ell$: $\frac{1.38R_0C_0}\ell + 0.38rc\ell$. Their sum is smallest when they are equal. $\blacksquare$ The number of sections is proportional to the length of the wire, so the delay is too.
. **Langkah 3: angkanya.** $rc = 3.1$ fs/µm², sehingga $\ell = 24$ µm. ¦ **Step 3: the number.** $rc = 3.1$ fs/µm², so $\ell = 24$ µm.
}
{ **Kawat yang kebal.** Untuk tembaga $\Omega = 1.18\cdot10^{-29}$ m³, $\Delta\sigma = 300$ MPa, $Z^* = 1$, dan $\rho = 5\cdot10^{-8}$ Ωm. Berapa hasil kali $jL$ yang terbesar? Sampai berapa panjang kawat dengan 2 MA/cm² kebal terhadap elektromigrasi? ¦ **Immortal wires.** For copper $\Omega = 1.18\cdot10^{-29}$ m³, $\Delta\sigma = 300$ MPa, $Z^* = 1$ and $\rho = 5\cdot10^{-8}$ Ωm. What is the largest product $jL$? Up to which length is a wire at 2 MA/cm² immune to electromigration?
. **Langkah 1.** $\frac{\Omega\,\Delta\sigma}{eZ^*\rho}=4.4\cdot10^5$ A/m $= 4400$ A/cm. ¦ **Step 1.** $\frac{\Omega\,\Delta\sigma}{eZ^*\rho}=4.4\cdot10^5$ A/m $= 4400$ A/cm.
. **Langkah 2.** Dibagi dengan $2\cdot10^6$ A/cm²: $L = 22$ µm. ¦ **Step 2.** Divided by $2\cdot10^6$ A/cm²: $L = 22$ µm.
. **Artinya.** Program tata letak memakai aturan ini. Kawat berarus besar dipotong menjadi ruas-ruas pendek yang berpindah lapis. ¦ **What it means.** Layout programs use this rule. Wires with a large current are cut into short pieces that change layers.
}
{ **Panas keluar dari kemasan.** Sebuah chip 200 W seluas 2 cm² tidak boleh lebih panas daripada 85 °C, dan udaranya 35 °C. Berapa hambatan termal total yang diizinkan? Berapa bagiannya yang terpakai oleh lapisan perekat 30 µm dengan $\kappa = 5$ W/mK? Mengapa sulit menumpuk memori di atas prosesor? ¦ **Heat out of the package.** A 200 W chip of 2 cm² must stay below 85 °C, and the air is at 35 °C. What total thermal resistance is allowed? How much of it does a 30 µm adhesive layer with $\kappa = 5$ W/mK use? Why is it hard to stack memory on a processor?
. **Langkah 1: totalnya.** Hambatan termal adalah kenaikan suhu dibagi dengan dayanya: $\frac{50}{200} = 0.25$ K/W. ¦ **Step 1: the total.** Thermal resistance is the temperature rise divided by the power: $\frac{50}{200} = 0.25$ K/W.
. **Langkah 2: perekatnya.** $\frac{3\cdot10^{-5}}{5\cdot2\cdot10^{-4}} = 0.03$ K/W, yaitu 6 K. ¦ **Step 2: the adhesive.** $\frac{3\cdot10^{-5}}{5\cdot2\cdot10^{-4}} = 0.03$ K/W, which is 6 K.
. **Artinya.** Memori di atas prosesor menambah lapisan di jalur panasnya. Selain itu DRAM sendiri bocor kira-kira dua kali lebih cepat untuk setiap kenaikan 10 K. ¦ **What it means.** Memory on top of a processor adds layers to the path of the heat. In addition, DRAM itself leaks about twice as fast for every rise of 10 K.
}
? Panjang sebuah kawat tanpa penguat ulang dijadikan dua kali. Apa yang terjadi pada tundanya? ¦ A wire without repeaters is made twice as long. What happens to its delay?
+ Menjadi 4 kali ¦ It becomes 4 times as large
- Menjadi 2 kali ¦ It becomes twice as large
- Menjadi 8 kali ¦ It becomes 8 times as large
- Tetap ¦ It is unchanged
^ Tundanya sebanding dengan $L^2$. ¦ The delay goes as $L^2$.
? Dielektrik dengan $\epsilon_r$ 3.9 di antara kawat diganti dengan yang 2.6. Menjadi berapa tunda kawatnya? ¦ The dielectric between the wires, with $\epsilon_r$ 3.9, is replaced by one of 2.6. What becomes of the wire delay?
+ 0.67 kali ¦ 0.67 times
- 1.5 kali ¦ 1.5 times
- 0.44 kali ¦ 0.44 times
- Tetap ¦ Unchanged
^ $c \propto \epsilon_r$.
? Rapat arusnya dinaikkan 3 kali. Menjadi berapa umur kawatnya menurut rumus Black? ¦ The current density is raised 3 times. What becomes of the life of the wire by Black's formula?
+ $\frac19$ kali ¦ $\frac19$ times
- $\frac13$ kali ¦ $\frac13$ times
- 9 kali ¦ 9 times
- Tetap ¦ Unchanged
^ Umurnya sebanding dengan $j^{-2}$. ¦ The life goes as $j^{-2}$.
? Cakupan ujinya 100%. Berapa bagian rusak yang terkirim? ¦ The test coverage is 100%. What is the defect level?
+ 0
- $1-Y$
- $Y$
- 50%
^ $1-Y^0 = 0$.
? Cakupan ujinya 0% dan $Y = 0.8$. Berapa bagian rusak yang terkirim? ¦ The test coverage is 0% and $Y = 0.8$. What is the defect level?
+ 20%
- 80%
- 0
- 100%
^ $1-Y$.
? Mengapa hambatan kawat yang dikecilkan naik lebih dari $\kappa^2$? ¦ Why does the resistance of a wire rise by more than $\kappa^2$ when it shrinks?
+ Karena elektron menabrak dinding kawat dan batas butir ¦ Because electrons hit the walls of the wire and the grain boundaries
- Karena tembaga berubah menjadi isolator ¦ Because copper turns into an insulator
- Karena kapasitansinya naik ¦ Because its capacitance rises
- Karena tegangannya turun ¦ Because its voltage falls
^ [Lintasan bebas](#/electronics/lessons/na-ohm) elektron di tembaga 39 nm, sebanding dengan lebar kawatnya. ¦ The [free path](#/electronics/lessons/na-ohm) of electrons in copper is 39 nm, comparable to the width of the wire.
`),
];
