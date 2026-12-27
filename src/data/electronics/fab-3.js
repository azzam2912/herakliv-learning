// Chip fabrication, part 3: the full CMOS flow, advanced transistors, interconnect, packaging and test. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const FAB_CHIP = [
lesson('fb-cmos', 'fb-chip', 'Alur CMOS lengkap ¦ The complete CMOS flow', 'Dari wafer kosong ke dua transistor yang bekerja, masker demi masker. ¦ From a blank wafer to two working transistors, mask by mask.', String.raw`
. Semua langkah sudah kamu kenal. Yang tersisa adalah urutannya, dan urutan itu punya satu ide jenius: biarkan strukturnya **menyejajarkan dirinya sendiri**. ¦ You know every step by now. What is left is the order, and that order holds one stroke of genius: let the structure **align itself**.
| Langkah ¦ Step | Masker ¦ Mask | Yang dikerjakan ¦ What happens
| Isolasi (STI) ¦ Isolation (STI) | 1 | Gali parit 300 nm, isi oksida CVD, poles rata ¦ Dig 300 nm trenches, fill with CVD oxide, polish flat
| Sumur n dan p ¦ n and p wells | 2, 3 | Implan dalam, panas ¦ Deep implants, heat
| Ambang ¦ Threshold | 4, 5 | Implan dangkal untuk mengatur $V_T$ ¦ Shallow implants to set $V_T$
| Gerbang ¦ Gate | 6 | Oksida, polisilikon, etsa anisotropik ¦ Oxide, polysilicon, anisotropic etch
| Ujung source dan drain ¦ Source and drain tips | 7, 8 | Implan ringan, gerbang jadi maskernya ¦ Light implants, with the gate as the mask
| Dinding samping ¦ Sidewall spacer | tanpa ¦ none | Endapkan nitrida, etsa lurus ke bawah ¦ Deposit nitride, etch straight down
| Source dan drain ¦ Source and drain | 9, 10 | Implan berat, panas sekejap ¦ Heavy implants, a flash of heat
| Silisida ¦ Silicide | tanpa ¦ none | Logam bereaksi hanya di silikon terbuka ¦ Metal reacts only on bare silicon
| Kontak dan kawat ¦ Contacts and wires | 11 dan seterusnya ¦ 11 onwards | Dua masker per lapis logam ¦ Two masks per metal layer
@ fb-penampang Penampang CMOS setelah kontak. NMOS di sumur p, PMOS di sumur n, dipisah parit oksida. ¦ A CMOS cross-section after contacts. The NMOS sits in a p-well, the PMOS in an n-well, separated by oxide trenches.
# Kenapa sejajar sendiri? ¦ Why self-aligned?
{! Masker yang disejajarkan dengan simpangan baku $\sigma_1$ dan $\sigma_2$ terhadap tanda yang sama saling meleset dengan $\sqrt{\sigma_1^2+\sigma_2^2}$. Kalau tepi gerbang sendiri yang menjadi masker source dan drain, melesetnya **nol**. ¦ Masks aligned with standard deviations $\sigma_1$ and $\sigma_2$ to the same mark miss each other by $\sqrt{\sigma_1^2+\sigma_2^2}$. If the edge of the gate itself masks source and drain, the miss is **zero**.
. **Asumsi:** kesalahan tiap masker saling bebas. ¦ **Assumption:** the errors of the masks are independent.
. Variansi selisih dua besaran bebas adalah jumlah variansinya. Untuk implan sejajar sendiri kedua tepi adalah tepi yang **sama**, jadi selisihnya nol per definisi. $\blacksquare$ ¦ The variance of a difference of independent quantities is the sum of the variances. For a self-aligned implant the two edges are the **same** edge, so the difference is zero by definition. $\blacksquare$
. Tanpa itu gerbang harus dilebihkan $3\sigma$ di kedua sisi, dan kapasitansi tumpang tindihnya memakan kecepatan. ¦ Without it the gate would need an extra $3\sigma$ on both sides, and the overlap capacitance would eat the speed.
. **Batas berlakunya:** gerbangnya harus tahan panas pengaktifan 1000 °C. Polisilikon tahan, logam nggak. Karena itu gerbang logam modern dipasang **belakangan**: polisilikonnya hanya boneka yang nanti dicabut. ¦ **Where it stops:** the gate has to survive the 1000 °C activation. Polysilicon does, metal does not. That is why modern metal gates go in **last**: the polysilicon is a dummy that is pulled out later.
}
{= Setiap masker meleset $\sigma = 1.5$ nm, dan ukuran garisnya sendiri bervariasi $\sigma = 1$ nm. Berapa jarak aman ($3\sigma$) antara tepi kontak dan gerbang? ¦ Each mask is off by $\sigma = 1.5$ nm, and line width itself varies by $\sigma = 1$ nm. What safe distance ($3\sigma$) is needed between contact edge and gate?
. $3\sqrt{1.5^2+1.5^2+1^2} = 7.0$ nm. Di proses dengan jarak antar gerbang 50 nm itu mahal, jadi kontaknya pun dibuat sejajar sendiri, dengan tutup nitrida di atas gerbang. ¦ $3\sqrt{1.5^2+1.5^2+1^2} = 7.0$ nm. In a process with gates 50 nm apart that is expensive, so contacts are made self-aligned as well, with a nitride cap on the gate.
}
{= Berapa dosis implan untuk menaikkan $V_T$ sebesar 0.23 V dengan oksida 5 nm? ¦ Which implant dose raises $V_T$ by 0.23 V with 5 nm of oxide?
. $C_{ox} = 0.69$ µF/cm², $\Delta V_T = \frac{qQ}{C_{ox}}$: $Q = 10^{12}$ /cm². Seribu kali lebih sedikit dari source dan drain, dan harus tepat 1%. ¦ $C_{ox} = 0.69$ µF/cm², $\Delta V_T = \frac{qQ}{C_{ox}}$: $Q = 10^{12}$ /cm². A thousand times less than source and drain, and it has to be right to 1%.
}
# Memoles ¦ Polishing
{! (CMP) Kalau laju poles sebanding tekanan (Preston), undakan setinggi $H$ di atas pola berkepadatan $\rho$ hilang dalam waktu $\frac{\rho H}{K}$, dengan $K$ laju di permukaan rata. ¦ (CMP) If the polishing rate is proportional to pressure (Preston), a step of height $H$ over a pattern of density $\rho$ is gone after $\frac{\rho H}{K}$, with $K$ the rate on a flat surface.
. **Asumsi:** bantalannya kaku, jadi hanya menyentuh tonjolan. ¦ **Assumption:** a stiff pad that touches only the high places.
. Gaya yang sama ditanggung luas $\rho$, jadi tekanannya $\frac1\rho$ kali dan tonjolannya terkikis $\frac K\rho$. $\blacksquare$ ¦ The same force rests on an area $\rho$, so the pressure is $\frac1\rho$ times as high and the bumps wear at $\frac K\rho$. $\blacksquare$
. Daerah padat selesai lebih lambat dari daerah jarang, jadi chip dengan kepadatan nggak rata jadi bergelombang. ¦ Dense regions finish later than sparse ones, so a chip of uneven density ends up wavy.
. **Batas berlakunya:** bantalan sungguhan lentur dan menyentuh dasar lembah yang lebar (*dishing*). ¦ **Where it stops:** a real pad is soft and reaches the floor of wide valleys (dishing).
}
& fb-poles Tinggi tonjolan di daerah padat dan jarang terhadap waktu poles. Geser kepadatan daerah padatnya. ¦ Height of the bumps in a dense and a sparse region against polishing time. Move the density of the dense region.
# Tantangan ¦ Challenges
{ (Dinding tanpa masker) Nitrida setebal $t$ diendapkan merata di atas gerbang setinggi $H$ dan dietsa lurus ke bawah sedalam $t$. Buktikan yang tersisa hanya dinding selebar $t$. Seberapa banyak etsa berlebih yang boleh sebelum dindingnya habis? ¦ (Spacers without a mask) Nitride of thickness $t$ is deposited evenly over a gate of height $H$ and etched straight down by $t$. Prove that only a wall of width $t$ is left. How much overetch is allowed before the wall is gone?
. Tebal **vertikal** film: $t$ di bidang datar, tapi $H + t$ tepat di samping gerbang sampai sejauh $t$. Etsa $t$ menghabiskan yang datar dan menyisakan $H$ di samping. $\blacksquare$ Etsa berlebihnya sampai $H$. Ukuran terkecil di chip ini ditentukan oleh **tebal film**, bukan litografi. Cara yang sama melipatgandakan garis (SADP). ¦ The **vertical** thickness of the film is $t$ on flat ground, but $H + t$ right beside the gate, out to a distance $t$. Etching $t$ clears the flat parts and leaves $H$ at the side. $\blacksquare$ Overetch may go up to $H$. The smallest feature here is set by **film thickness**, not lithography. The same trick doubles lines (SADP).
}
{ (Antrean di pabrik) Pabrik mengeluarkan 100 000 wafer per bulan, dan satu wafer butuh 3 bulan dari awal sampai akhir. Berapa wafer sedang di jalan? Buktikan hukum yang kamu pakai. Kalau waktu proses murninya 20 hari, apa yang dilakukan wafernya di sisa waktu? ¦ (Queues in a fab) A fab ships 100,000 wafers a month, and one wafer takes 3 months from start to finish. How many are on their way? Prove the law you use. If the pure processing time is 20 days, what does a wafer do the rest of the time?
. Hukum Little: dalam waktu lama $T$, jumlahkan waktu tinggal semua wafer dengan dua cara, $L\cdot T = \lambda T\cdot W$. $\blacksquare$ $L = 300\,000$. Sisanya **mengantre**: di utilisasi $u$ antrean tumbuh seperti $\frac{u}{1-u}$, dan mesin yang mahal harus sibuk. ¦ Little's law: over a long time $T$, add up the time all wafers spend inside in two ways, $L\cdot T = \lambda T\cdot W$. $\blacksquare$ $L = 300\,000$. The rest is **queueing**: at a utilisation $u$ queues grow like $\frac{u}{1-u}$, and expensive tools must be kept busy.
}
{ (Tiristor tersembunyi) Di CMOS ada PNP (sumber PMOS, sumur n, substrat) dan NPN (sumur n, substrat, sumber NMOS) yang saling memberi arus basis. Buktikan keduanya mengunci kalau $\beta_n\beta_p > 1$. Apa yang dilakukan parit dan sumur yang dalam terhadap ini? ¦ (The hidden thyristor) CMOS contains a PNP (PMOS source, n-well, substrate) and an NPN (n-well, substrate, NMOS source) that feed each other's base. Prove that they latch when $\beta_n\beta_p > 1$. What do trenches and deep wells do about it?
. Gangguan $i$ di basis NPN jadi $\beta_ni$ di kolektornya, yaitu basis PNP, lalu $\beta_p\beta_ni$ kembali. Kalau lebih dari $i$ ia tumbuh sampai catunya habis. $\blacksquare$ Parit memperlebar basis NPN ($\beta$ turun), dan sumur berdoping tinggi di bawah mengalihkan arusnya ke kontak. ¦ A disturbance $i$ in the NPN's base becomes $\beta_ni$ at its collector, which is the PNP's base, and returns as $\beta_p\beta_ni$. If that exceeds $i$ it grows until the supply gives out. $\blacksquare$ Trenches widen the NPN's base (lower $\beta$), and a heavily doped well underneath diverts the current to the contacts.
}
? Kenapa source dan drain diimplan **setelah** gerbang? ¦ Why are source and drain implanted **after** the gate?
+ Gerbangnya jadi masker yang pasti sejajar ¦ The gate is a mask that is sure to be aligned
- Supaya kanalnya ikut terdoping ¦ So that the channel gets doped
- Karena implan merusak oksida CVD ¦ Because implants damage CVD oxide
- Supaya hemat satu implan ¦ To save one implant
^ Tepinya sama. ¦ It is the same edge.
? Tiga sumber galat 3, 4, dan 12 nm (bebas). Totalnya? ¦ Three independent errors of 3, 4 and 12 nm. In total?
+ 13 nm
- 19 nm
- 12 nm
- 169 nm
^ $\sqrt{9+16+144}$.
? Dinding samping 10 nm dibuat dengan mengatur? ¦ A 10 nm spacer is set by?
+ Tebal nitrida yang diendapkan ¦ The thickness of the deposited nitride
- Ukuran masker ¦ The size of a mask
- Waktu paparan ¦ The exposure time
- Dosis implan ¦ An implant dose
^ Nggak ada masker di langkah itu. ¦ That step has no mask.
? Gerbang logam dipasang belakangan karena? ¦ Metal gates go in last because?
+ Logamnya nggak tahan panas pengaktifan ¦ The metal cannot take the activation heat
- Logam lebih mahal ¦ Metal costs more
- Polisilikon menghantar lebih baik ¦ Polysilicon conducts better
- Maskernya belum siap ¦ Its mask is not ready
^ *Gate last*.
? Kepadatan 40% dan $K = 200$ nm/menit. Undakan 500 nm hilang dalam? ¦ Density 40% and $K = 200$ nm a minute. A 500 nm step is gone after?
+ 1 menit ¦ 1 minute
- 2.5 menit ¦ 2.5 minutes
- 6 menit ¦ 6 minutes
- 24 detik ¦ 24 seconds
^ $\frac{0.4\cdot500}{200}$.
? Waktu siklus dipotong separuh pada keluaran yang sama. Wafer di jalan? ¦ Cycle time is halved at the same output. Wafers on their way?
+ Separuh ¦ Half
- Tetap ¦ The same
- Dua kali ¦ Twice
- Seperempat ¦ A quarter
^ $L = \lambda W$.
`),

lesson('fb-finfet', 'fb-chip', 'Divais maju ¦ Advanced transistors', 'Kalau gerbang nggak bisa lagi mengendalikan dari atas, bungkus kanalnya. ¦ Once a gate can no longer control the channel from above, wrap it around.', String.raw`
. Di [penskalaan](#/electronics/lessons/na-skala) kamu melihat bahwa drain bocor ke kanal sejauh $\Lambda$. Industri menjawabnya tiga kali: **FinFET** (gerbang di tiga sisi, 2011), **lembaran nano** (gerbang di empat sisi, sekitar 2022 sampai 2025), dan memindahkan catu ke **belakang** wafer. ¦ In [scaling](#/electronics/lessons/na-skala) you saw the drain leak into the channel over a distance $\Lambda$. Industry answered three times: the **FinFET** (gate on three sides, 2011), **nanosheets** (gate on four sides, around 2022 to 2025), and moving the supply to the **back** of the wafer.
# Berapa sisi? ¦ How many sides?
{! Kanal kotak setebal $t$ dengan gerbang di $n$ dari empat sisinya punya $\Lambda_n \approx \sqrt{\frac{\epsilon_s}{n\,\epsilon_{ox}}t\,t_{ox}}$. ¦ A square channel of side $t$ with gates on $n$ of its four sides has $\Lambda_n \approx \sqrt{\frac{\epsilon_s}{n\,\epsilon_{ox}}t\,t_{ox}}$.
. **Asumsi:** potensial hampir rata di penampang, $t_{ox} \ll t$. ¦ **Assumption:** a nearly uniform potential across the section, $t_{ox} \ll t$.
. Gauss di irisan $dx$: $\epsilon_st^2\varphi''dx = n\,t\frac{\epsilon_{ox}}{t_{ox}}(\varphi-\varphi_g)dx$. Jadi $\varphi'' = \frac{\varphi-\varphi_g}{\Lambda^2}$ dengan $\Lambda^2 = \frac{\epsilon_stt_{ox}}{n\epsilon_{ox}}$. $\blacksquare$ ¦ Gauss on a slice $dx$: $\epsilon_st^2\varphi''dx = n\,t\frac{\epsilon_{ox}}{t_{ox}}(\varphi-\varphi_g)dx$. So $\varphi'' = \frac{\varphi-\varphi_g}{\Lambda^2}$ with $\Lambda^2 = \frac{\epsilon_stt_{ox}}{n\epsilon_{ox}}$. $\blacksquare$
. Dari satu ke empat sisi, gerbang boleh **separuh** panjangnya. ¦ From one side to four, the gate may be **half** as long.
. **Batas berlakunya:** kanal setipis 3 nm terkurung secara kuantum, ambangnya bergeser, dan mobilitasnya turun karena dindingnya kasar. ¦ **Where it stops:** a 3 nm channel is quantum confined, its threshold shifts, and its mobility drops because of rough walls.
}
{= $t = 5$ nm, oksida setara 1 nm. Gerbang terpendek ($6\Lambda$) untuk 1, 2, dan 4 sisi? ¦ $t = 5$ nm, 1 nm equivalent oxide. The shortest gate ($6\Lambda$) for 1, 2 and 4 sides?
. $\sqrt{15} = 3.87$, 2.74, dan 1.94 nm: 23, 16, dan **12 nm**. ¦ $\sqrt{15} = 3.87$, 2.74 and 1.94 nm: 23, 16 and **12 nm**.
}
# Lebar dari ketinggian ¦ Width out of height
{! Sirip setinggi $H$ setebal $t$ dengan jarak ulang $P$ memberi lebar efektif $\frac{2H+t}P$ per lebar tapak. Tumpukan $m$ lembaran selebar $w$ setebal $t$ memberi $\frac{2m(w+t)}{P}$. ¦ Fins of height $H$ and thickness $t$ at a pitch $P$ give an effective width of $\frac{2H+t}P$ per footprint. A stack of $m$ sheets of width $w$ and thickness $t$ gives $\frac{2m(w+t)}{P}$.
. **Asumsi:** arusnya mengalir merata di semua permukaan bergerbang. ¦ **Assumption:** current flows evenly along every gated surface.
. Hitung kelilingnya: sirip punya dua dinding dan satu atap, lembaran punya empat sisi. $\blacksquare$ ¦ Count the perimeter: a fin has two walls and a roof, a sheet four sides. $\blacksquare$
. Sirip hanya bisa ditambah **bulat**: 1, 2, 3. Lebar lembaran bisa dipilih bebas, dan itu keuntungan terbesar bagi perancang SRAM. ¦ Fins come only in **whole numbers**: 1, 2, 3. The width of a sheet can be chosen freely, and that is the largest gain for SRAM designers.
. **Batas berlakunya:** sirip yang tinggi dan tipis bisa roboh saat dicuci, dan lembaran paling bawah dialiri lebih sedikit arus lewat hambatan serinya. ¦ **Where it stops:** tall thin fins can topple during a wet clean, and the lowest sheet gets less current through its series resistance.
}
{= Sirip $H = 50$, $t = 7$, $P = 27$ nm. Bandingkan dengan tiga lembaran $w = 25$, $t = 5$ nm di tapak 45 nm. ¦ Fins with $H = 50$, $t = 7$, $P = 27$ nm. Compare with three sheets of $w = 25$, $t = 5$ nm on a 45 nm footprint.
. $\frac{107}{27} = 4.0$ dan $\frac{180}{45} = 4.0$. Arusnya sama, tapi lembarannya boleh dibuat lebih pendek gerbangnya dan bisa diatur lebarnya. ¦ $\frac{107}{27} = 4.0$ and $\frac{180}{45} = 4.0$. The same current, but the sheets allow a shorter gate and an adjustable width.
}
& fb-sirip Lebar efektif per tapak terhadap tinggi struktur, untuk sirip dan lembaran. Geser jarak ulang siripnya. ¦ Effective width per footprint against the height of the structure, for fins and sheets. Move the fin pitch.
. Lembaran dibuat dengan trik kimia: tumpuk Si dan SiGe selang-seling, lalu larutkan **hanya** SiGe-nya. Yang tersisa lembaran silikon yang menggantung, dan ALD mengisi celahnya dengan oksida dan logam. ¦ The sheets come from a chemical trick: stack Si and SiGe in turns, then dissolve **only** the SiGe. What is left are hanging sheets of silicon, and ALD fills the gaps with oxide and metal.
# Menarik kristalnya ¦ Pulling on the crystal
. SiGe punya jarak atom lebih besar 4.2% kali kadar Ge-nya. SiGe di source dan drain menekan kanal di antaranya, dan hole jadi lebih ringan. Sejak 2003 separuh kenaikan kecepatan datang dari sini, bukan dari mengecilkan. ¦ The atoms of SiGe are farther apart, by 4.2% times its Ge content. SiGe in source and drain squeezes the channel between them, and holes get lighter. Since 2003 half of the speed gain has come from this, not from shrinking.
# Tantangan ¦ Challenges
{ (Panas yang terjebak) Sirip dikelilingi oksida ($\kappa = 1.4$ W/mK), silikon tipis ($\kappa = 13$). Panas $P$ masuk di puncak sirip setinggi 50 nm berpenampang $7\times100$ nm² dan turun ke wafer. Buktikan kenaikan suhunya $\frac{PH}{\kappa A}$ dan hitung untuk 10 µW. ¦ (Trapped heat) A fin is surrounded by oxide ($\kappa = 1.4$ W/mK), and thin silicon has $\kappa = 13$. Heat $P$ enters at the top of a fin 50 nm high with a section of $7\times100$ nm² and flows down to the wafer. Prove a temperature rise of $\frac{PH}{\kappa A}$ and work it out for 10 µW.
. Hukum Fourier, $P = \kappa A\frac{\Delta T}H$. $\blacksquare$ $\frac{10^{-5}\cdot5\cdot10^{-8}}{13\cdot7\cdot10^{-16}} = 55$ K. Silikon tebal ($\kappa = 148$) hanya 5 K. Transistor yang lebih tipis lebih panas, dan panas mempercepat penuaannya. ¦ Fourier's law, $P = \kappa A\frac{\Delta T}H$. $\blacksquare$ $\frac{10^{-5}\cdot5\cdot10^{-8}}{13\cdot7\cdot10^{-16}} = 55$ K. In bulk silicon ($\kappa = 148$) only 5 K. Thinner transistors run hotter, and heat speeds up ageing.
}
{ (Catu dari belakang) Catu 0.7 V turun lewat 15 lapis kawat depan berhambatan total 60 Ω untuk blok 0.5 mA. Berapa persen hilang? Dari belakang hambatannya 10 Ω. Kalau tunda $\propto\frac{V}{(V-0.3)^{1.3}}$, berapa persen lebih cepat? ¦ (Power from behind) A 0.7 V supply comes down through 15 layers of front wiring, 60 Ω in total, for a block drawing 0.5 mA. What share is lost? From the back it is 10 Ω. With delay $\propto\frac{V}{(V-0.3)^{1.3}}$, by what percentage is it faster?
. 30 mV, 4.3%. Dari belakang 5 mV. Tunda: $\frac{0.67}{0.37^{1.3}} = 2.44$ lawan $\frac{0.695}{0.395^{1.3}} = 2.33$: **5% lebih cepat**, dan kawat depannya kini bebas untuk sinyal. ¦ 30 mV, 4.3%. From the back, 5 mV. Delay: $\frac{0.67}{0.37^{1.3}} = 2.44$ against $\frac{0.695}{0.395^{1.3}} = 2.33$: **5% faster**, and the front wires are now free for signals.
}
{ (Sirip yang nggak sama) Sirip 6 nm bervariasi $\sigma = 0.4$ nm. Energi kurungannya $E_1 = \frac{\hbar^2\pi^2}{2m^*t^2}$ dengan $m^* = 0.92m_0$. Berapa meV ambangnya bervariasi? Buktikan di 4 nm 3.4 kali lebih buruk. ¦ (Unequal fins) A 6 nm fin varies by $\sigma = 0.4$ nm. Its confinement energy is $E_1 = \frac{\hbar^2\pi^2}{2m^*t^2}$ with $m^* = 0.92m_0$. By how many meV does the threshold vary? Prove that at 4 nm it is 3.4 times worse.
. $E_1 = \frac{0.376}{0.92\cdot36} = 11.4$ meV, $\frac{2E_1}t\sigma = 1.5$ meV. $\propto t^{-3}$: $1.5^3 = 3.4$. $\blacksquare$ Kecil di 6 nm, terasa di 3 nm. ¦ $E_1 = \frac{0.376}{0.92\cdot36} = 11.4$ meV, $\frac{2E_1}t\sigma = 1.5$ meV. $\propto t^{-3}$: $1.5^3 = 3.4$. $\blacksquare$ Small at 6 nm, noticeable at 3 nm.
}
? Sirip dibuat 1.5 kali lebih tinggi ($t$ kecil). Arus per tapak? ¦ Fins are made 1.5 times taller ($t$ small). Current per footprint?
+ Sekitar 1.5 kali ¦ About 1.5 times
- Tetap ¦ Unchanged
- 2.25 kali ¦ 2.25 times
- Turun ¦ Falls
^ $\frac{2H+t}P$.
? Dari dua ke empat sisi bergerbang, $\Lambda$ menjadi? ¦ From two gated sides to four, $\Lambda$ becomes?
+ 0.71 kali ¦ 0.71 times
- 0.5 kali ¦ 0.5 times
- 2 kali ¦ 2 times
- Tetap ¦ Unchanged
^ $\frac1{\sqrt2}$.
? Kelebihan lembaran bagi perancang sel SRAM? ¦ What do sheets offer the designer of an SRAM cell?
+ Lebar transistor yang bisa dipilih bebas ¦ A freely chosen transistor width
- Tegangan catu yang lebih tinggi ¦ A higher supply voltage
- Nggak perlu litografi ¦ No lithography
- Oksida yang lebih tebal ¦ A thicker oxide
^ Sirip hanya bilangan bulat. ¦ Fins come in whole numbers.
? SiGe dengan 30% Ge. Kisinya lebih besar? ¦ SiGe with 30% Ge. Its lattice is larger by?
+ 1.3%
- 4.2%
- 30%
- 0.13%
^ $0.3\cdot4.2\%$.
? Bagaimana lembaran silikon dilepas dari tumpukannya? ¦ How are the silicon sheets freed from their stack?
+ SiGe di antaranya dilarutkan ¦ The SiGe between them is dissolved
- Dipotong laser ¦ They are cut by laser
- Dipoles ¦ They are polished
- Dipanaskan sampai terpisah ¦ They are heated until they part
^ Etsa yang selektif. ¦ A selective etch.
? Catu dari belakang wafer terutama mengurangi? ¦ Supplying power from the back mainly reduces?
+ Jatuh tegangan dan kemacetan kawat ¦ Voltage drop and wiring congestion
- Jumlah transistor ¦ The number of transistors
- Panjang gerbang ¦ Gate length
- Jumlah doping ¦ The doping
^ Kawat depannya jadi milik sinyal. ¦ The front wires then belong to signals.
`),

lesson('fb-kawat', 'fb-chip', 'Interkoneksi, kemasan, dan uji ¦ Interconnect, packaging and test', 'Transistornya cepat. Kawatnya yang jadi masalah, lalu atom di dalam kawat itu mulai berjalan. ¦ The transistors are fast. The wires are the problem, and then the atoms inside them start to walk.', String.raw`
. Chip modern punya sekitar 100 km kawat di 15 lapis. Mengecilkan transistor membuatnya lebih cepat. Mengecilkan kawat membuatnya **lebih lambat**. ¦ A modern chip has some 100 km of wire in 15 layers. Shrinking a transistor makes it faster. Shrinking a wire makes it **slower**.
# Tunda sebuah kawat ¦ The delay of a wire
{! Kawat berhambatan $r$ dan berkapasitansi $c$ per panjang punya tunda Elmore $\frac{rcL^2}2$ (sampai 50%: $0.38\,rcL^2$). Kalau semua ukuran penampangnya dibagi $\kappa$ pada panjang yang sama, tundanya naik $\kappa^2$. ¦ A wire of resistance $r$ and capacitance $c$ per length has an Elmore delay of $\frac{rcL^2}2$ (to 50%: $0.38\,rcL^2$). If its cross-section shrinks by $\kappa$ in all directions at equal length, the delay grows by $\kappa^2$.
. **Asumsi:** sumber ideal di satu ujung, ujung lain terbuka, induktansi diabaikan. ¦ **Assumption:** an ideal source at one end, an open far end, inductance neglected.
. Potongan $c\,dx$ di $x$ diisi lewat hambatan $rx$. Jumlahkan konstanta waktunya: $\int_0^Lrx\,c\,dx = \frac{rcL^2}2$. Lalu $r \propto \frac1{\text{luas}} \to \kappa^2$, sedangkan $c$ hanya bergantung perbandingan ukuran, tetap. $\blacksquare$ ¦ The piece $c\,dx$ at $x$ is charged through a resistance $rx$. Add up the time constants: $\int_0^Lrx\,c\,dx = \frac{rcL^2}2$. Then $r \propto \frac1{\text{area}} \to \kappa^2$, while $c$ depends only on ratios of sizes and stays. $\blacksquare$
. **Batas berlakunya:** kawat atas yang lebar dan cepat, tempat induktansi ikut, adalah [saluran transmisi](#/physics/lessons/eg-tl-waktu). ¦ **Where it stops:** wide, fast wires in the top layers, where inductance joins in, are [transmission lines](#/physics/lessons/eg-tl-waktu).
}
{= Kawat 40 nm $\times$ 80 nm, resistivitas efektif $5\cdot10^{-8}$ Ωm, 0.2 fF/µm. Tunda untuk 0.1 mm dan 1 mm? ¦ A wire of 40 nm $\times$ 80 nm, effective resistivity $5\cdot10^{-8}$ Ωm, 0.2 fF/µm. The delay over 0.1 mm and 1 mm?
. 15.6 Ω/µm. 12 ps dan **1.2 ns**. Satu milimeter lebih lama dari tiga siklus jam 3 GHz. Karena itu sinyal jauh naik ke lapis atas yang tebal. ¦ 15.6 Ω/µm. 12 ps and **1.2 ns**. One millimetre takes longer than three cycles of a 3 GHz clock. That is why distant signals climb to the thick upper layers.
}
& fb-kawat Tunda terhadap panjang: kawat polos dan dengan penguat ulang. Geser lebar kawatnya. ¦ Delay against length: a bare wire and one with repeaters. Move the width of the wire.
# Atom yang terdorong ¦ Atoms that get pushed
{! (Blech) Arus mendorong atom logam, dan tegangan mekanik mendorongnya balik. Kawat yang lebih pendek dari $L$ dengan $jL < \frac{\Omega\,\Delta\sigma}{eZ^*\rho}$ **nggak pernah** putus. ¦ (Blech) Current pushes metal atoms, and mechanical stress pushes them back. A wire shorter than $L$ with $jL < \frac{\Omega\,\Delta\sigma}{eZ^*\rho}$ **never** fails.
. **Asumsi:** kedua ujungnya tertutup lapisan yang nggak dilewati atom, dan bahannya pecah pada selisih tegangan $\Delta\sigma$. ¦ **Assumption:** both ends are blocked by layers no atom can cross, and the material breaks at a stress difference $\Delta\sigma$.
. Gaya "angin elektron" per atom $eZ^*\rho j$. Atom menumpuk di anoda sampai gradien tegangan mengimbangi: $\Omega\frac{d\sigma}{dx} = eZ^*\rho j$. Integralkan sepanjang $L$: $\Delta\sigma = \frac{eZ^*\rho jL}\Omega$. Kalau itu di bawah batas pecahnya, semuanya berhenti. $\blacksquare$ ¦ The "electron wind" pushes each atom with $eZ^*\rho j$. Atoms pile up at the anode until the stress gradient balances: $\Omega\frac{d\sigma}{dx} = eZ^*\rho j$. Integrate over $L$: $\Delta\sigma = \frac{eZ^*\rho jL}\Omega$. If that stays below the breaking point, everything stops. $\blacksquare$
. Kawat yang lebih panjang mati setelah waktu Black, $t_{50} = \frac{A}{j^2}e^{E_a/kT}$. ¦ Longer wires die after Black's time, $t_{50} = \frac{A}{j^2}e^{E_a/kT}$.
. **Batas berlakunya:** rumus Black empiris. $E_a$ dan pangkatnya diukur di suhu tinggi dan ditarik ke suhu kerja. ¦ **Where it stops:** Black's formula is empirical. $E_a$ and the exponent are measured hot and extrapolated to working conditions.
}
{= Diuji di 300 °C dengan dua kali rapat arus kerja, kawat tembaga ($E_a = 0.9$ eV) mati setelah 100 jam. Umurnya di 105 °C? ¦ Tested at 300 °C with twice the working current density, copper wires ($E_a = 0.9$ eV) die after 100 hours. Their life at 105 °C?
. $2^2\cdot e^{\frac{0.9}{k}\left(\frac1{378}-\frac1{573}\right)} = 4\cdot12\,100$: 4.8 juta jam, 550 tahun. Yang penting bukan rata-ratanya, tapi kawat ke-satu-dari-semiliar. ¦ $2^2\cdot e^{\frac{0.9}{k}\left(\frac1{378}-\frac1{573}\right)} = 4\cdot12\,100$: 4.8 million hours, 550 years. What matters is not the average but the one wire in a billion.
}
# Uji ¦ Test
{! (Williams dan Brown) Proses dengan hasil $Y$ dan uji yang menangkap bagian $T$ dari semua cacat mengirim bagian rusak $DL = 1 - Y^{1-T}$. ¦ (Williams and Brown) A process of yield $Y$ and a test that catches a share $T$ of all faults ship a defective share $DL = 1 - Y^{1-T}$.
. **Asumsi:** cacat bebas satu sama lain, masing-masing terdeteksi dengan peluang $T$. ¦ **Assumption:** independent faults, each detected with probability $T$.
. Jumlah cacatnya Poisson dengan rata-rata $m = -\ln Y$. Yang terdeteksi dan nggak terdeteksi adalah dua Poisson **bebas**, $mT$ dan $m(1-T)$. Chip yang lolos uji ternyata baik dengan peluang $e^{-m(1-T)} = Y^{1-T}$. $\blacksquare$ ¦ The number of faults is Poisson with mean $m = -\ln Y$. Detected and undetected ones are two **independent** Poisson counts, $mT$ and $m(1-T)$. A chip that passes is truly good with probability $e^{-m(1-T)} = Y^{1-T}$. $\blacksquare$
. **Batas berlakunya:** cacat yang menggerombol membuat angkanya lebih baik, cacat yang nggak ada di model uji membuatnya lebih buruk. ¦ **Where it stops:** clustering makes the figure better, faults outside the test's model make it worse.
}
{= $Y = 50\%$ dan uji 99%. Berapa chip rusak per juta yang terkirim? Cakupan yang perlu untuk 10 per juta? ¦ $Y = 50\%$ and a 99% test. How many bad chips per million are shipped? Which coverage gives 10 per million?
. $1-0.5^{0.01} = 6900$ per juta. Industri mobil minta di bawah 1. Untuk 10: $T = 1-\frac{10^{-5}}{\ln2} = 99.9986\%$. Itulah kenapa separuh pekerjaan rancangan adalah [membuatnya bisa diuji](#/chips/lessons/kenapa-verifikasi). ¦ $1-0.5^{0.01} = 6900$ per million. Car makers ask for less than 1. For 10: $T = 1-\frac{10^{-5}}{\ln2} = 99.9986\%$. That is why so much design work goes into [checking and testability](#/chips/lessons/kenapa-verifikasi).
}
# Tantangan ¦ Challenges
{ (Penguat ulang) Kawat panjang dipotong tiap $\ell$ oleh inverter berhambatan $R_0$ dan berkapasitansi $C_0$ (masukan sama dengan keluaran), dibesarkan $s$ kali. Buktikan yang terbaik $\ell = \sqrt{\frac{1.38R_0C_0}{0.38rc}}$ dan tundanya jadi **linear** terhadap panjang. Hitung $\ell$ untuk $R_0C_0 = 0.5$ ps dan kawat tadi. ¦ (Repeaters) A long wire is cut every $\ell$ by inverters of resistance $R_0$ and capacitance $C_0$ (input equal to output), scaled up $s$ times. Prove that $\ell = \sqrt{\frac{1.38R_0C_0}{0.38rc}}$ is best and that the delay becomes **linear** in length. Work out $\ell$ for $R_0C_0 = 0.5$ ps and the wire above.
. Per ruas: $0.69\left[2R_0C_0 + \frac{R_0}sc\ell + r\ell sC_0\right] + 0.38rc\ell^2$. Bagi $\ell$: dua suku yang bergantung $\ell$ adalah $\frac{1.38R_0C_0}\ell + 0.38rc\ell$, sama besar di minimum. $\blacksquare$ $rc = 3.1$ fs/µm²: $\ell = 24$ µm. ¦ Per section: $0.69\left[2R_0C_0 + \frac{R_0}sc\ell + r\ell sC_0\right] + 0.38rc\ell^2$. Divide by $\ell$: the two terms that depend on $\ell$ are $\frac{1.38R_0C_0}\ell + 0.38rc\ell$, equal at the minimum. $\blacksquare$ $rc = 3.1$ fs/µm²: $\ell = 24$ µm.
}
{ (Kawat kebal) $\Omega = 1.18\cdot10^{-29}$ m³, $\Delta\sigma = 300$ MPa, $Z^* = 1$, $\rho = 5\cdot10^{-8}$ Ωm. Hasil kali $jL$ terbesar? Sampai berapa panjang kawat dengan 2 MA/cm² kebal? ¦ (Immortal wires) $\Omega = 1.18\cdot10^{-29}$ m³, $\Delta\sigma = 300$ MPa, $Z^* = 1$, $\rho = 5\cdot10^{-8}$ Ωm. The largest product $jL$? Up to which length is a wire at 2 MA/cm² immortal?
. $4.4\cdot10^5$ A/m $= 4400$ A/cm. $L = 22$ µm. Program tata letak memakai aturan ini: kawat arus besar dipotong pendek dan pindah lapis. ¦ $4.4\cdot10^5$ A/m $= 4400$ A/cm. $L = 22$ µm. Layout programs use this rule: high-current wires are cut short and change layers.
}
{ (Panas keluar dari kemasan) Chip 200 W seluas 2 cm² di 85 °C, udara 35 °C. Hambatan termal total yang boleh? Lapisan perekat 30 µm dengan $\kappa = 5$ W/mK memakan berapa? Kenapa menumpuk memori di atas prosesor itu sulit? ¦ (Heat out of the package) A 200 W chip of 2 cm² at 85 °C, air at 35 °C. What total thermal resistance is allowed? How much of it does a 30 µm adhesive with $\kappa = 5$ W/mK take? Why is stacking memory on a processor hard?
. $\frac{50}{200} = 0.25$ K/W. Perekat: $\frac{3\cdot10^{-5}}{5\cdot2\cdot10^{-4}} = 0.03$ K/W, 6 K. Memori di atasnya menambah lapisan di jalur panas, dan DRAM sendiri bocor dua kali lebih cepat tiap 10 K. ¦ $\frac{50}{200} = 0.25$ K/W. The adhesive: $\frac{3\cdot10^{-5}}{5\cdot2\cdot10^{-4}} = 0.03$ K/W, 6 K. Memory on top adds layers to the heat path, and DRAM itself leaks twice as fast every 10 K.
}
? Panjang kawat tanpa penguat ulang dilipatduakan. Tundanya? ¦ A wire without repeaters is made twice as long. Its delay?
+ 4 kali ¦ 4 times
- 2 kali ¦ Twice
- 8 kali ¦ 8 times
- Tetap ¦ Unchanged
^ $L^2$.
? Dielektrik dengan $\epsilon_r$ 3.9 diganti 2.6. Tunda kawatnya? ¦ A dielectric of $\epsilon_r$ 3.9 is replaced by 2.6. The wire delay?
+ 0.67 kali ¦ 0.67 times
- 1.5 kali ¦ 1.5 times
- 0.44 kali ¦ 0.44 times
- Tetap ¦ Unchanged
^ $c \propto \epsilon_r$.
? Rapat arus dinaikkan 3 kali. Umur menurut Black? ¦ The current density is raised 3 times. The life by Black's formula?
+ $\frac19$
- $\frac13$
- 9 kali ¦ 9 times
- Tetap ¦ Unchanged
^ $j^{-2}$.
? Cakupan uji 100%. Bagian rusak yang terkirim? ¦ Test coverage of 100%. The defective share shipped?
+ 0
- $1-Y$
- $Y$
- 50%
^ $Y^0 = 1$.
? Cakupan uji 0%. Bagian rusak yang terkirim untuk $Y = 0.8$? ¦ Test coverage of 0%. The defective share shipped at $Y = 0.8$?
+ 20%
- 80%
- 0
- 100%
^ $1-Y$.
? Kenapa mengecilkan kawat menaikkan hambatannya lebih dari $\kappa^2$? ¦ Why does shrinking a wire raise its resistance by more than $\kappa^2$?
+ Elektron menabrak dinding dan batas butir ¦ Electrons hit walls and grain boundaries
- Tembaga berubah jadi isolator ¦ Copper turns into an insulator
- Kapasitansinya naik ¦ Its capacitance rises
- Tegangannya turun ¦ Its voltage falls
^ [Lintasan bebas](#/electronics/lessons/na-ohm) 39 nm. ¦ A [free path](#/electronics/lessons/na-ohm) of 39 nm.
`),
];
