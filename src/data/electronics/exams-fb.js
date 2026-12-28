// Exam problems on chip fabrication; format in ../circuits/exam.js, checks in tests/fab.js.
import { exam, part, r } from '../circuits/exam.js';

const { exp } = Math;
const RATES = [r`Uap 1000 °C: $A=0.226$ µm, $B=0.287$ µm²/jam. Kering 1000 °C: $A=0.165$ µm, $B=0.0117$ µm²/jam, $\tau=0.37$ jam.`, r`Steam at 1000 °C: $A=0.226$ µm, $B=0.287$ µm²/h. Dry at 1000 °C: $A=0.165$ µm, $B=0.0117$ µm²/h, $\tau=0.37$ h.`];
const HOT = [r`Boron: $D=1.0\,e^{-3.5\ \text{eV}/kT}$ cm²/s, $k=8.6173\cdot10^{-5}$ eV/K, 0 °C = 273.15 K.`, r`Boron: $D=1.0\,e^{-3.5\ \text{eV}/kT}$ cm²/s, $k=8.6173\cdot10^{-5}$ eV/K, 0 °C = 273.15 K.`];
const GAS = [r`$k=1.380649\cdot10^{-23}$ J/K, 1 u $=1.66054\cdot10^{-27}$ kg.`, r`$k=1.380649\cdot10^{-23}$ J/K, 1 u $=1.66054\cdot10^{-27}$ kg.`];
const spread = (1.04 * 1.06) / 0.94 - 0.96;

export const FAB_HEAT_EXAMS = [
  exam('fb-x-alur', 'fb-alur', 45, ['Ongkos sebuah chip', 'The cost of a chip'],
    [r`Sebuah pabrik memproses wafer berdiameter 300 mm. Satu wafer yang selesai kita anggap berharga 17 000 dolar (angka ini hanya contoh). Setiap chip luasnya $A=1.5$ cm².

Selama prosesnya butir debu dan kesalahan kecil menimbulkan cacat, rata-rata $D=0.12$ cacat per cm². Chip yang kena satu cacat saja dianggap mati. Hasil produksi $Y$ (yield) adalah bagian chip yang hidup. Kalau cacat jatuh secara acak dan saling bebas, banyaknya cacat per chip mengikuti sebaran Poisson dengan rata-rata $AD$.

Dalam kenyataan cacat sering menggerombol. Model binomial negatif menggambarkannya dengan parameter $\alpha$: $Y=\left(1+\frac{AD}\alpha\right)^{-\alpha}$. Semakin kecil $\alpha$, semakin kuat gerombolannya.`,
    r`A fab processes wafers of 300 mm diameter. We take one finished wafer to cost 17,000 dollars (this figure is only an example). Every chip has an area of $A=1.5$ cm².

During the process, dust particles and small mistakes cause defects, $D=0.12$ per cm² on average. A chip hit by even one defect is considered dead. The yield $Y$ is the fraction of chips that work. If defects fall at random and independently, the number of defects per chip follows a Poisson distribution with an average of $AD$.

In reality defects often cluster. The negative binomial model describes this with a parameter $\alpha$: $Y=\left(1+\frac{AD}\alpha\right)^{-\alpha}$. The smaller $\alpha$ is, the stronger the clustering.`], {}, [r`Banyaknya chip utuh di wafer berjari-jari $R$ kira-kira $\left\lfloor\frac{\pi R^2}{A}-\frac{2\pi R}{\sqrt{2A}}\right\rfloor$. Suku kedua memperhitungkan chip yang terpotong di tepi, dan $\lfloor\ \rfloor$ berarti dibulatkan ke bawah.`, r`The number of whole chips on a wafer of radius $R$ is roughly $\left\lfloor\frac{\pi R^2}{A}-\frac{2\pi R}{\sqrt{2A}}\right\rfloor$. The second term accounts for chips cut off at the edge, and $\lfloor\ \rfloor$ means rounding down.`],
    part([r`Berapa hasil produksinya menurut sebaran Poisson?`, r`What is the yield according to the Poisson distribution?`], '%', 100 * exp(-0.18), [r`Peluang tidak ada cacat sama sekali adalah $e^{-AD}=e^{-1.5\cdot0.12}=e^{-0.18}=83.5\%$.`, r`The probability of no defect at all is $e^{-AD}=e^{-1.5\cdot0.12}=e^{-0.18}=83.5\%$.`]),
    part([r`Berapa chip utuh yang ada di satu wafer, hidup atau mati?`, r`How many whole chips are on one wafer, working or not?`], '', 416, [r`$\frac{\pi\cdot15^2}{1.5}=471.2$ dan $\frac{2\pi\cdot15}{\sqrt3}=54.4$. Selisihnya 416.8, dibulatkan ke bawah menjadi 416.`, r`$\frac{\pi\cdot15^2}{1.5}=471.2$ and $\frac{2\pi\cdot15}{\sqrt3}=54.4$. The difference is 416.8, rounded down to 416.`], 0),
    part([r`Berapa ongkos wafer untuk setiap chip yang hidup, dalam dolar?`, r`What is the wafer cost of every working chip, in dollars?`], '', 48.9247, [r`$\frac{17\,000}{416\cdot0.835}=48.9$ dolar. Chip yang mati ikut dibayar oleh chip yang hidup.`, r`$\frac{17\,000}{416\cdot0.835}=48.9$ dollars. The working chips pay for the dead ones as well.`]),
    part([r`Berapa hasil produksinya kalau cacatnya menggerombol dengan $\alpha=2$?`, r`What is the yield if the defects cluster with $\alpha=2$?`], '%', 84.168, [r`$\left(1+\frac{0.18}2\right)^{-2}=1.09^{-2}=84.2\%$. Cacat yang menggerombol mengenai chip yang sama berkali-kali, sehingga lebih banyak chip lain yang selamat. Untuk chip sekecil ini bedanya sedikit.`, r`$\left(1+\frac{0.18}2\right)^{-2}=1.09^{-2}=84.2\%$. Clustered defects hit the same chip several times, so more of the other chips survive. For a chip this small the difference is slight.`]),
    part([r`Sebuah rancangan besar dibagi menjadi beberapa chip kecil (chiplet). Setiap chiplet memerlukan tambahan 0.15 cm² untuk sambungan ke chiplet lain. Berapa **cm²** luas berguna per chiplet yang membuat ongkos silikon per cm² luas berguna paling kecil? Pakai hasil Poisson dan abaikan tepi wafer.`, r`A large design is divided into several small chips (chiplets). Every chiplet needs an extra 0.15 cm² for its connections to the others. What useful area per chiplet, in **cm²**, makes the silicon cost per cm² of useful area the smallest? Use the Poisson yield and neglect the edge of the wafer.`], '', 1.04555,
      [r`Ongkos per luas berguna $a$ sebanding dengan $\frac{(a+0.15)\,e^{D(a+0.15)}}a$. Turunan logaritmanya nol:

$$\frac1{a+0.15}+D-\frac1a=0\quad\Rightarrow\quad a(a+0.15)=\frac{0.15}{0.12}=1.25$$

Akar positifnya $a=1.05$ cm².`, r`The cost per useful area $a$ is proportional to $\frac{(a+0.15)\,e^{D(a+0.15)}}a$. Its logarithmic derivative vanishes:

$$\frac1{a+0.15}+D-\frac1a=0\quad\Rightarrow\quad a(a+0.15)=\frac{0.15}{0.12}=1.25$$

The positive root is $a=1.05$ cm².`]),
    part([r`Sebuah chip memori mendapat rata-rata 2 cacat. Setiap cacat merusak satu baris, dan ada 3 baris cadangan untuk menggantinya. Berapa hasil produksinya?`, r`A memory chip receives 2 defects on average. Every defect ruins one row, and there are 3 spare rows to replace them. What is the yield?`], '%', 85.7123, [r`Chipnya hidup kalau cacatnya 0, 1, 2, atau 3: $e^{-2}\left(1+2+\frac{2^2}{2!}+\frac{2^3}{3!}\right)=85.7\%$. Tanpa cadangan hanya $e^{-2}=14\%$ yang hidup.`, r`The chip works with 0, 1, 2 or 3 defects: $e^{-2}\left(1+2+\frac{2^2}{2!}+\frac{2^3}{3!}\right)=85.7\%$. Without spares only $e^{-2}=14\%$ would work.`])),
  exam('fb-x-oksida', 'fb-oksida', 45, ['Kering, lalu basah', 'Dry, then wet'],
    [r`Silikon yang dipanaskan di dalam oksigen (oksidasi kering) atau uap air (oksidasi basah) ditumbuhi lapisan kaca, SiO₂. Oksigennya harus menembus kaca yang sudah ada, lalu bereaksi di permukaan silikon. Model Deal-Grove menggabungkan keduanya:

$$x^2+Ax=B(t+\tau)$$

$x$ adalah tebal oksida, $t$ waktunya, dan $\tau$ koreksi untuk oksida yang sudah ada saat mulai. $A$ dan $B$ bergantung pada suhu dan gasnya. Untuk oksida setebal $x$ silikon setebal $0.44x$ habis terpakai.

Sebuah wafer dioksidasi kering selama 2 jam di 1000 °C, lalu dipindah ke uap air di 1000 °C sampai oksidanya 400 nm. Kemudian sebagian oksida itu dibuka dengan etsa sampai silikonnya terlihat, dan seluruh wafer masuk ke uap air selama 1 jam lagi.`,
    r`Silicon heated in oxygen (dry oxidation) or water vapour (wet oxidation) grows a layer of glass, SiO₂. The oxygen has to pass through the glass already present and then react at the silicon surface. The Deal-Grove model combines the two:

$$x^2+Ax=B(t+\tau)$$

$x$ is the thickness of the oxide, $t$ the time, and $\tau$ a correction for the oxide present at the start. $A$ and $B$ depend on the temperature and the gas. An oxide of thickness $x$ uses up silicon of thickness $0.44x$.

A wafer is oxidised dry for 2 hours at 1000 °C, and then moved into steam at 1000 °C until its oxide is 400 nm thick. Part of the oxide is then opened by etching until the silicon shows, and the whole wafer goes into steam for 1 more hour.`], {}, RATES,
    part([r`Berapa **nm** tebal oksidanya setelah langkah kering?`, r`How many **nm** thick is the oxide after the dry step?`], '', 103.337, [r`$x^2+0.165x=0.0117\cdot(2+0.37)=0.02773$ µm². Akar positifnya $x=0.1033$ µm $=103$ nm.`, r`$x^2+0.165x=0.0117\cdot(2+0.37)=0.02773$ µm². The positive root is $x=0.1033$ µm $=103$ nm.`]),
    part([r`Berapa **menit** langkah uap yang pertama berlangsung?`, r`How many **minutes** does the first steam step last?`], '', 45.2336, [r`Dengan tetapan uap, waktu yang diperlukan adalah selisih $\frac{x^2+Ax}B$ di akhir dan di awal:

$$\frac{(0.4^2+0.226\cdot0.4)-(0.1033^2+0.226\cdot0.1033)}{0.287}=0.754\ \text h$$

Itu 45.2 menit.`, r`With the steam constants, the time needed is the difference of $\frac{x^2+Ax}B$ at the end and at the start:

$$\frac{(0.4^2+0.226\cdot0.4)-(0.1033^2+0.226\cdot0.1033)}{0.287}=0.754\ \text h$$

That is 45.2 minutes.`]),
    part([r`Berapa **nm** silikon yang sudah habis terpakai sampai saat itu?`, r`How many **nm** of silicon have been used up by then?`], '', 176, [r`$0.44\cdot400=176$ nm.`, r`$0.44\cdot400=176$ nm.`]),
    part([r`Setelah jam uap yang terakhir, berapa **nm** oksida di bagian yang tadi dibuka?`, r`After the last hour of steam, how many **nm** of oxide are in the part that was opened?`], '', 434.512, [r`Bagian ini mulai dari nol: $x^2+0.226x=0.287\cdot1$, sehingga $x=435$ nm.`, r`This part starts from zero: $x^2+0.226x=0.287\cdot1$, so $x=435$ nm.`]),
    part([r`Dan berapa **nm** oksida di bagian yang tidak dibuka?`, r`And how many **nm** of oxide are in the part that was not opened?`], '', 628.734, [r`Bagian ini sudah punya $0.4^2+0.226\cdot0.4=0.2504$. Jadi $x^2+0.226x=0.2504+0.287$, sehingga $x=629$ nm. Tebalnya hanya bertambah 229 nm, karena oksigennya harus menembus oksida yang lebih tebal.`, r`This part already has $0.4^2+0.226\cdot0.4=0.2504$. So $x^2+0.226x=0.2504+0.287$, which gives $x=629$ nm. It gained only 229 nm, because the oxygen has to pass through a thicker oxide.`]),
    part([r`Semua oksida kemudian dilarutkan. Berapa **nm** beda tinggi permukaan silikon di kedua bagian itu?`, r`All the oxide is then dissolved. By how many **nm** do the silicon surfaces of the two parts differ in height?`], '', 90.5273, [r`Bagian yang dibuka kehilangan 176 nm lebih dahulu, lalu $0.44\cdot434.5=191.2$ nm lagi, seluruhnya 367.2 nm. Bagian lainnya kehilangan $0.44\cdot628.7=276.6$ nm. Jadi bagian yang dibuka 90.5 nm lebih rendah. Dengan undakan seperti ini langkah berikutnya bisa menemukan letak pola sebelumnya.`, r`The opened part first lost 176 nm and then another $0.44\cdot434.5=191.2$ nm, 367.2 nm in all. The other part lost $0.44\cdot628.7=276.6$ nm. So the opened part is 90.5 nm lower. With such a step, later process steps can find the position of the earlier pattern.`])),
  exam('fb-x-difusi', 'fb-difusi', 50, ['Basis sebuah transistor', 'The base of a transistor'],
    [r`Basis tipe p sebuah transistor dibuat dengan mendifusikan boron ke wafer tipe n yang dopingnya $5\cdot10^{15}$ /cm³. Prosesnya dua langkah.

**Langkah 1, predeposisi.** Selama 20 menit di 975 °C permukaannya dijaga di konsentrasi boron $C_s=2\cdot10^{20}$ /cm³. Boron masuk sebanyak $Q=\frac{2C_s\sqrt{Dt}}{\sqrt\pi}$ per satuan luas. $Q$ disebut dosis.

**Langkah 2, drive-in.** Permukaannya ditutup, lalu wafernya dipanaskan 90 menit di 1150 °C. Dosisnya tetap dan menyebar menjadi profil Gauss:

$$C(x)=\frac Q{\sqrt{\pi Dt}}\,e^{-x^2/4Dt}$$

$D$ adalah koefisien difusi di suhu langkah itu. Untuk langkah 2 kita anggap seluruh dosisnya mula-mula tepat di permukaan. Sambungannya ada di kedalaman tempat konsentrasi boron sama dengan doping wafernya.`,
    r`The p-type base of a transistor is made by diffusing boron into an n-type wafer doped with $5\cdot10^{15}$ /cm³. The process has two steps.

**Step 1, predeposition.** For 20 minutes at 975 °C the surface is held at a boron concentration $C_s=2\cdot10^{20}$ /cm³. An amount of boron $Q=\frac{2C_s\sqrt{Dt}}{\sqrt\pi}$ per unit area enters. $Q$ is called the dose.

**Step 2, drive-in.** The surface is sealed, and the wafer is heated for 90 minutes at 1150 °C. The dose stays the same and spreads into a Gaussian profile:

$$C(x)=\frac Q{\sqrt{\pi Dt}}\,e^{-x^2/4Dt}$$

$D$ is the diffusion coefficient at the temperature of that step. For step 2 we assume that the whole dose starts exactly at the surface. The junction lies at the depth where the boron concentration equals the doping of the wafer.`], {}, HOT,
    part([r`Berapa **nm** nilai $\sqrt{Dt}$ untuk langkah pertama?`, r`How many **nm** is $\sqrt{Dt}$ for the first step?`], '', 29.747, [r`$T=1248.15$ K, sehingga $D=e^{-3.5/kT}=7.37\cdot10^{-15}$ cm²/s. Dengan $t=1200$ s: $\sqrt{Dt}=2.97\cdot10^{-6}$ cm $=29.7$ nm.`, r`$T=1248.15$ K, so $D=e^{-3.5/kT}=7.37\cdot10^{-15}$ cm²/s. With $t=1200$ s: $\sqrt{Dt}=2.97\cdot10^{-6}$ cm $=29.7$ nm.`]),
    part([r`Berapa dosis boronnya, dalam $10^{14}$ **per cm²**?`, r`What is the dose of boron, in $10^{14}$ **per cm²**?`], '', 6.71318, [r`$Q=\frac{2\cdot2\cdot10^{20}\cdot2.975\cdot10^{-6}}{1.7725}=6.71\cdot10^{14}$ /cm².`, r`$Q=\frac{2\cdot2\cdot10^{20}\cdot2.975\cdot10^{-6}}{1.7725}=6.71\cdot10^{14}$ /cm².`]),
    part([r`Berapa konsentrasi boron di permukaan setelah langkah kedua, dalam $10^{18}$ **per cm³**?`, r`What is the boron concentration at the surface after the second step, in $10^{18}$ **per cm³**?`], '', 8.11715, [r`Di 1150 °C $D=4.03\cdot10^{-13}$ cm²/s, dan dengan $t=5400$ s $\sqrt{Dt}=0.467$ µm. Di $x=0$: $\frac Q{\sqrt{\pi Dt}}=8.1\cdot10^{18}$ /cm³.`, r`At 1150 °C $D=4.03\cdot10^{-13}$ cm²/s, and with $t=5400$ s $\sqrt{Dt}=0.467$ µm. At $x=0$: $\frac Q{\sqrt{\pi Dt}}=8.1\cdot10^{18}$ /cm³.`]),
    part([r`Pada kedalaman berapa sambungannya, dalam **µm**?`, r`At what depth is the junction, in **µm**?`], '', 2.53729, [r`Dari $C(x_j)=5\cdot10^{15}$: $x_j=2\sqrt{Dt}\sqrt{\ln\frac{C(0)}{5\cdot10^{15}}}=2\cdot0.467\sqrt{\ln\frac{8.12\cdot10^{18}}{5\cdot10^{15}}}=2.54$ µm.`, r`From $C(x_j)=5\cdot10^{15}$: $x_j=2\sqrt{Dt}\sqrt{\ln\frac{C(0)}{5\cdot10^{15}}}=2\cdot0.467\sqrt{\ln\frac{8.12\cdot10^{18}}{5\cdot10^{15}}}=2.54$ µm.`]),
    part([r`Hambatan lembar adalah hambatan sebuah persegi dari lapisan itu, berapa pun ukuran perseginya. Berapa nilainya kalau mobilitas hole rata-rata 55 cm²/Vs dan semua boron aktif?`, r`The sheet resistance is the resistance of a square of the layer, whatever the size of the square. What is it if the average hole mobility is 55 cm²/Vs and all boron is active?`], 'Ω', 169.044, [r`Setiap boron memberi satu hole, sehingga konduktansi lembarnya $q\mu Q$. Hambatannya $\frac1{1.602\cdot10^{-19}\cdot55\cdot6.71\cdot10^{14}}=169$ Ω per persegi. Bentuk profilnya tidak berpengaruh.`, r`Every boron atom gives one hole, so the sheet conductance is $q\mu Q$. The resistance is $\frac1{1.602\cdot10^{-19}\cdot55\cdot6.71\cdot10^{14}}=169$ Ω per square. The shape of the profile does not matter.`]),
    part([r`Sesudah itu emitornya dibuat dengan 30 menit di 1050 °C. Berapa persen sambungan basisnya menjadi lebih dalam karena panas tambahan itu?`, r`After this the emitter is made with 30 minutes at 1050 °C. By how many percent does the base junction become deeper because of the additional heat?`], '%', 1.77928, [r`Yang menentukan profilnya adalah jumlah $Dt$ dari semua langkah panas. Jumlahnya naik dari $2.177\cdot10^{-9}$ ke $2.260\cdot10^{-9}$ cm², sedangkan $C(0)$ turun sedikit. Memasukkan keduanya ke rumus $x_j$ memberi kenaikan 1.8%.`, r`The profile is determined by the sum of $Dt$ over all hot steps. The sum rises from $2.177\cdot10^{-9}$ to $2.260\cdot10^{-9}$ cm², while $C(0)$ falls a little. Inserting both into the formula for $x_j$ gives an increase of 1.8%.`], 0.03)),
  exam('fb-x-implan', 'fb-implan', 45, ['Sumur yang ditembakkan', 'A well made by shooting'],
    [r`Implantasi ion menembakkan atom doping yang bermuatan ke dalam wafer dengan energi tertentu. Ion-ionnya berhenti di kedalaman yang sedikit berbeda-beda. Sebarannya kira-kira Gauss dengan rata-rata $R_p$ (jangkauan) dan simpangan baku $\Delta R_p$:

$$C(x)=\frac Q{\sqrt{2\pi}\,\Delta R_p}\,e^{-\frac{(x-R_p)^2}{2\Delta R_p^2}}$$

$Q$ adalah dosis, yaitu banyaknya ion per cm².

Boron berenergi 50 keV punya $R_p=0.16$ µm dan $\Delta R_p=0.05$ µm di silikon. Boron itu ditembakkan dengan dosis $5\cdot10^{12}$ /cm² ke wafer tipe n berdiameter 300 mm (luasnya 707 cm²) yang dopingnya $10^{16}$ /cm³. Arus berkas ionnya 2 mA, dan setiap ion membawa satu muatan elementer.

Sesudah itu wafernya dipanaskan untuk memperbaiki kristal yang rusak. Selama pemanasan boronnya juga menyebar: variansinya bertambah sebesar $2Dt$.`,
    r`Ion implantation shoots charged doping atoms into the wafer with a chosen energy. The ions come to rest at slightly different depths. Their distribution is roughly Gaussian, with an average $R_p$ (the range) and a standard deviation $\Delta R_p$:

$$C(x)=\frac Q{\sqrt{2\pi}\,\Delta R_p}\,e^{-\frac{(x-R_p)^2}{2\Delta R_p^2}}$$

$Q$ is the dose, the number of ions per cm².

Boron at 50 keV has $R_p=0.16$ µm and $\Delta R_p=0.05$ µm in silicon. It is implanted with a dose of $5\cdot10^{12}$ /cm² into an n-type wafer of 300 mm diameter (an area of 707 cm²) doped with $10^{16}$ /cm³. The ion beam current is 2 mA, and every ion carries one elementary charge.

Afterwards the wafer is annealed to repair the damaged crystal. During this the boron also spreads: its variance grows by $2Dt$.`], {}, [r`$q=1.602\cdot10^{-19}$ C. Anggap seluruh berkasnya jatuh di wafer.`, r`$q=1.602\cdot10^{-19}$ C. Assume that the whole beam falls on the wafer.`],
    part([r`Berapa konsentrasi puncak boronnya, dalam $10^{17}$ **per cm³**?`, r`What is the peak concentration of the boron, in $10^{17}$ **per cm³**?`], '', 3.98942, [r`Di $x=R_p$ eksponennya nol: $\frac Q{\sqrt{2\pi}\Delta R_p}=\frac{5\cdot10^{12}}{2.507\cdot5\cdot10^{-6}}=3.99\cdot10^{17}$ /cm³.`, r`At $x=R_p$ the exponent is zero: $\frac Q{\sqrt{2\pi}\Delta R_p}=\frac{5\cdot10^{12}}{2.507\cdot5\cdot10^{-6}}=3.99\cdot10^{17}$ /cm³.`]),
    part([r`Pada kedalaman berapa **nm** ada sambungan yang lebih dalam?`, r`At what depth in **nm** is the deeper junction?`], '', 295.761, [r`Sambungan ada di tempat $C(x)=10^{16}$, 39.9 kali di bawah puncaknya. Jadi $x=R_p+\Delta R_p\sqrt{2\ln39.9}=160+50\cdot2.715=296$ nm.`, r`The junction is where $C(x)=10^{16}$, 39.9 times below the peak. So $x=R_p+\Delta R_p\sqrt{2\ln39.9}=160+50\cdot2.715=296$ nm.`]),
    part([r`Berapa lama penembakan satu wafer berlangsung?`, r`How long does the implantation of one wafer take?`], 's', 0.283128, [r`Muatan totalnya $qQ\cdot707\ \text{cm}^2=0.566$ mC. Dibagi 2 mA hasilnya 0.283 s.`, r`The total charge is $qQ\cdot707\ \text{cm}^2=0.566$ mC. Divided by 2 mA this is 0.283 s.`]),
    part([r`Wafernya dipanaskan 20 menit dengan $D=1.4\cdot10^{-14}$ cm²/s. Berapa **nm** simpangan baku profilnya sekarang?`, r`The wafer is annealed for 20 minutes with $D=1.4\cdot10^{-14}$ cm²/s. How many **nm** is the standard deviation of the profile now?`], '', 76.5506, [r`$\sqrt{2Dt}=\sqrt{2\cdot1.4\cdot10^{-14}\cdot1200}=58.0$ nm. Variansinya dijumlahkan: $\sqrt{50^2+58.0^2}=76.6$ nm.`, r`$\sqrt{2Dt}=\sqrt{2\cdot1.4\cdot10^{-14}\cdot1200}=58.0$ nm. The variances add: $\sqrt{50^2+58.0^2}=76.6$ nm.`]),
    part([r`Berapa konsentrasi puncaknya sekarang, dalam $10^{17}$ **per cm³**? Abaikan pantulan di permukaan wafer.`, r`What is the peak concentration now, in $10^{17}$ **per cm³**? Neglect reflection at the surface of the wafer.`], '', 2.60574, [r`Dosisnya tetap, sehingga puncaknya berbanding terbalik dengan simpangan bakunya: $3.99\cdot\frac{50}{76.6}=2.61$.`, r`The dose stays the same, so the peak is inversely proportional to the standard deviation: $3.99\cdot\frac{50}{76.6}=2.61$.`]),
    part([r`Bagian wafer yang tidak boleh kena ion ditutup masker. Bahannya menghentikan ion seperti silikon. Berapa **nm** tebalnya paling sedikit supaya hanya satu dari sejuta ion yang menembus?`, r`Parts of the wafer that must not receive ions are covered by a mask. Its material stops ions like silicon does. How many **nm** thick must it be at least so that only one ion in a million gets through?`], '', 397.671, [r`Bagian sebaran Gauss di atas 4.753 simpangan baku adalah $10^{-6}$. Jadi tebalnya $160+4.753\cdot50=398$ nm.`, r`The part of a Gaussian distribution beyond 4.753 standard deviations is $10^{-6}$. So the thickness is $160+4.753\cdot50=398$ nm.`])),
];

export const FAB_FILM_EXAMS = [
  exam('fb-x-vakum', 'fb-vakum', 45, ['Ruang sputtering', 'A sputtering chamber'],
    [r`Lapisan logam tipis dibuat di dalam ruang vakum. Dalam sputtering ion argon menabrak sebuah sasaran logam, dan atom logam yang terlempar menempel di wafer 5 cm dari sana.

Ruangnya bervolume 250 liter. Pompanya punya laju 800 L/s, tetapi terhubung lewat pipa dengan konduktansi 300 L/s. Konduktansi menyatakan berapa liter gas per detik yang bisa dilewatkan pipa itu. Pompa dan pipa yang seri punya laju efektif $\frac1S=\frac1{S_p}+\frac1C$.

Selama prosesnya ruang itu berisi argon bertekanan 0.4 Pa pada 300 K. Atom argon berdiameter $d=0.36$ nm. Lintasan bebas rata-rata adalah jarak rata-rata yang ditempuh atom di antara dua tumbukan: $\lambda=\frac{kT}{\sqrt2\,\pi d^2p}$.

Banyaknya molekul bermassa $m$ yang menabrak setiap satuan luas per detik adalah $\frac p{\sqrt{2\pi mkT}}$.`,
    r`Thin metal films are made inside a vacuum chamber. In sputtering, argon ions strike a metal target, and the metal atoms knocked out of it stick to a wafer 5 cm away.

The chamber has a volume of 250 litres. Its pump has a speed of 800 L/s but is connected through a pipe with a conductance of 300 L/s. The conductance states how many litres of gas per second the pipe can pass. A pump and pipe in series have an effective speed $\frac1S=\frac1{S_p}+\frac1C$.

During the process the chamber contains argon at a pressure of 0.4 Pa and 300 K. An argon atom has a diameter of $d=0.36$ nm. The mean free path is the average distance an atom travels between two collisions: $\lambda=\frac{kT}{\sqrt2\,\pi d^2p}$.

The number of molecules of mass $m$ that strike each unit of area per second is $\frac p{\sqrt{2\pi mkT}}$.`], {}, GAS,
    part([r`Berapa **mm** lintasan bebas rata-rata argonnya?`, r`How many **mm** is the mean free path of the argon?`], '', 17.9835, [r`$\frac{1.381\cdot10^{-23}\cdot300}{\sqrt2\,\pi\,(0.36\cdot10^{-9})^2\cdot0.4}=0.0180$ m $=18.0$ mm.`, r`$\frac{1.381\cdot10^{-23}\cdot300}{\sqrt2\,\pi\,(0.36\cdot10^{-9})^2\cdot0.4}=0.0180$ m $=18.0$ mm.`]),
    part([r`Berapa persen atom logam mencapai wafer 5 cm jauhnya tanpa satu tumbukan pun? Anggap lintasan bebasnya sama dengan argon.`, r`What percentage of the metal atoms reach the wafer 5 cm away without a single collision? Assume the same mean free path as for argon.`], '%', 6.20184, [r`Peluang menempuh jarak $s$ tanpa tumbukan $e^{-s/\lambda}=e^{-50/18.0}=6.2\%$. Atom lainnya sudah dibelokkan dan datang dari segala arah.`, r`The probability of covering a distance $s$ without a collision is $e^{-s/\lambda}=e^{-50/18.0}=6.2\%$. The other atoms have been deflected and arrive from all directions.`]),
    part([r`Berapa **L/s** laju pompa efektif di ruang itu?`, r`How many **L/s** is the effective pumping speed at the chamber?`], '', 218.182, [r`$S=\frac{S_pC}{S_p+C}=\frac{800\cdot300}{1100}=218$ L/s. Pipanya lebih membatasi daripada pompanya.`, r`$S=\frac{S_pC}{S_p+C}=\frac{800\cdot300}{1100}=218$ L/s. The pipe is more of a limit than the pump.`]),
    part([r`Berapa lama tekanannya turun dari 100 Pa ke $10^{-2}$ Pa, kalau dindingnya tidak melepas gas?`, r`How long does the pressure take to fall from 100 Pa to $10^{-2}$ Pa, if the walls release no gas?`], 's', 10.5535, [r`$V\frac{dp}{dt}=-Sp$ memberi penurunan eksponensial, sehingga $t=\frac VS\ln\frac{p_0}p=\frac{250}{218}\ln10^4=10.6$ s.`, r`$V\frac{dp}{dt}=-Sp$ gives an exponential fall, so $t=\frac VS\ln\frac{p_0}p=\frac{250}{218}\ln10^4=10.6$ s.`]),
    part([r`Kenyataannya dinding ruang itu melepas gas sebanyak 0.002 Pa·L/s. Berapa tekanan akhir yang bisa dicapai, dalam **µPa**?`, r`In reality the walls of the chamber release gas at 0.002 Pa·L/s. What final pressure can be reached, in **µPa**?`], '', 9.16667, [r`Dalam keadaan tetap gas yang dilepas sama dengan yang dipompa, $Sp$. Jadi $p=\frac{0.002}{218}=9.17\cdot10^{-6}$ Pa.`, r`In the steady state the gas released equals the gas pumped, $Sp$. So $p=\frac{0.002}{218}=9.17\cdot10^{-6}$ Pa.`]),
    part([r`Sisa gasnya uap air (18 u) bertekanan $10^{-5}$ Pa. Dalam berapa detik permukaan yang bersih tertutup satu lapis, $10^{19}$ molekul per m², kalau semua molekul yang menabrak menempel?`, r`The remaining gas is water vapour (18 u) at $10^{-5}$ Pa. In how many seconds is a clean surface covered by one layer, $10^{19}$ molecules per m², if every molecule that strikes it sticks?`], 's', 27.8903, [r`Waktunya $\frac{10^{19}\sqrt{2\pi mkT}}p$. Dengan $m=2.99\cdot10^{-26}$ kg hasilnya 27.9 s. Permukaan yang bersih tidak lama tetap bersih, bahkan di vakum sebaik ini.`, r`The time is $\frac{10^{19}\sqrt{2\pi mkT}}p$. With $m=2.99\cdot10^{-26}$ kg this is 27.9 s. A clean surface does not stay clean for long, even in a vacuum this good.`])),
  exam('fb-x-cvd', 'fb-cvd', 45, ['Tungku polisilikon', 'A polysilicon furnace'],
    [r`Dalam deposisi uap kimia (CVD) sebuah gas terurai di permukaan wafer dan meninggalkan lapisan padat. Laju tumbuhnya dibatasi oleh dua hal yang berurutan. Gasnya harus sampai ke permukaan (angkutan, dengan koefisien $h$), lalu harus bereaksi di sana (dengan koefisien $k_s$). Laju tumbuhnya

$$v=\frac{C_g}N\cdot\frac{k_sh}{k_s+h}$$

$C_g=5\cdot10^{16}$ /cm³ adalah konsentrasi gas di atas wafer, dan $N=5\cdot10^{22}$ /cm³ rapat atom di lapisannya.

Untuk polisilikon di tungku ini $k_s=2\cdot10^6\,e^{-1.6\ \text{eV}/kT}$ cm/s, yang sangat bergantung pada suhu, dan $h=2$ cm/s, yang hampir tidak bergantung pada suhu. Tungkunya bekerja di 650 °C.

Dua bagian terakhir membahas celah yang dalam. Di celah sedalam $H$ gasnya habis dalam perjalanan ke dasar, dengan panjang khas $\ell$: tebal lapisan di dasar dibanding di mulutnya $\frac1{\cosh(H/\ell)}$. Deposisi lapis atom (ALD) mengatasinya dengan menumbuhkan satu lapis tetap dalam setiap siklus di semua permukaan.`,
    r`In chemical vapour deposition (CVD) a gas decomposes at the surface of the wafer and leaves a solid film. Its growth rate is limited by two things in a row. The gas has to reach the surface (transport, with a coefficient $h$), and then it has to react there (with a coefficient $k_s$). The growth rate is

$$v=\frac{C_g}N\cdot\frac{k_sh}{k_s+h}$$

$C_g=5\cdot10^{16}$ /cm³ is the concentration of the gas above the wafer, and $N=5\cdot10^{22}$ /cm³ the density of atoms in the film.

For polysilicon in this furnace $k_s=2\cdot10^6\,e^{-1.6\ \text{eV}/kT}$ cm/s, which depends strongly on temperature, and $h=2$ cm/s, which hardly does. The furnace works at 650 °C.

The last two parts deal with deep gaps. In a trench of depth $H$ the gas is used up on its way to the bottom, with a characteristic length $\ell$: the thickness at the bottom relative to the mouth is $\frac1{\cosh(H/\ell)}$. Atomic layer deposition (ALD) solves this by growing one fixed layer per cycle on all surfaces.`], {}, [r`$k=8.6173\cdot10^{-5}$ eV/K, dan 0 °C = 273.15 K.`, r`$k=8.6173\cdot10^{-5}$ eV/K, and 0 °C = 273.15 K.`],
    part([r`Pada suhu berapa **°C** reaksi dan angkutan sama-sama membatasi, yaitu $k_s=h$?`, r`At what temperature in **°C** do reaction and transport limit the growth equally, that is, $k_s=h$?`], '', 1070.79, [r`$2\cdot10^6e^{-1.6/kT}=2$ memberi $T=\frac{1.6}{k\ln10^6}=1344$ K, yaitu 1071 °C.`, r`$2\cdot10^6e^{-1.6/kT}=2$ gives $T=\frac{1.6}{k\ln10^6}=1344$ K, which is 1071 °C.`]),
    part([r`Berapa **nm per menit** lapisannya tumbuh di 650 °C?`, r`How many **nm per minute** does the film grow at 650 °C?`], '', 2.20525, [r`Di 923.15 K $k_s=0.00368$ cm/s, jauh lebih kecil daripada $h$, sehingga reaksinya yang membatasi. $v=10^{-6}\cdot0.00367=3.67\cdot10^{-9}$ cm/s, yaitu 2.2 nm per menit.`, r`At 923.15 K $k_s=0.00368$ cm/s, far smaller than $h$, so the reaction is the limit. $v=10^{-6}\cdot0.00367=3.67\cdot10^{-9}$ cm/s, which is 2.2 nm per minute.`]),
    part([r`Berapa persen laju itu berubah untuk setiap derajat perubahan suhu? Pakai $k_s$ saja.`, r`By how many percent does that rate change for every degree of temperature? Use $k_s$ alone.`], '%', 2.17873, [r`$\frac{d\ln k_s}{dT}=\frac{E_a}{kT^2}=\frac{1.6}{8.617\cdot10^{-5}\cdot923^2}=2.2\%$ per derajat. Karena itu suhu di seluruh tungku harus sangat merata.`, r`$\frac{d\ln k_s}{dT}=\frac{E_a}{kT^2}=\frac{1.6}{8.617\cdot10^{-5}\cdot923^2}=2.2\%$ per degree. This is why the temperature throughout the furnace has to be very uniform.`]),
    part([r`Berapa derajat suhunya harus dinaikkan dari 650 °C supaya $k_s$ menjadi dua kali?`, r`By how many degrees must the temperature be raised from 650 °C to double $k_s$?`], '', 32.95, [r`$\ln2=\frac{1.6}k\left(\frac1T-\frac1{T'}\right)$, sehingga $\frac1{T'}=\frac1{923.15}-\frac{k\ln2}{1.6}$ dan $T'=956.1$ K. Kenaikannya 33 derajat.`, r`$\ln2=\frac{1.6}k\left(\frac1T-\frac1{T'}\right)$, so $\frac1{T'}=\frac1{923.15}-\frac{k\ln2}{1.6}$ and $T'=956.1$ K. The rise is 33 degrees.`]),
    part([r`Sebuah celah punya $\frac H\ell=\frac23$. Berapa persen tebal lapisan di dasarnya dibandingkan dengan di mulutnya?`, r`A trench has $\frac H\ell=\frac23$. How thick is the film at its bottom, in percent of that at its mouth?`], '%', 81.2628, [r`$\frac1{\cosh(2/3)}=\frac1{1.2306}=81.3\%$.`, r`$\frac1{\cosh(2/3)}=\frac1{1.2306}=81.3\%$.`]),
    part([r`Celah selebar 8 nm diisi penuh dengan ALD yang menambah 0.11 nm per siklus. Paling sedikit berapa siklus yang diperlukan?`, r`A gap 8 nm wide is filled completely by ALD, which adds 0.11 nm per cycle. At least how many cycles are needed?`], '', 37, [r`Lapisannya tumbuh dari kedua dinding, sehingga setiap dinding harus menumbuhkan 4 nm: $\frac4{0.11}=36.4$, dibulatkan ke atas menjadi 37 siklus.`, r`The film grows from both walls, so each wall has to grow 4 nm: $\frac4{0.11}=36.4$, rounded up to 37 cycles.`], 0)),
  exam('fb-x-tabur', 'fb-tabur', 45, ['Logam di atas wafer', 'Metal on a wafer'],
    [r`Dalam evaporasi logam yang dipanaskan menguap di vakum, dan atomnya terbang lurus ke wafer. Sumbernya datar dan kecil, dan letaknya $h=45$ cm di bawah pusat wafer yang berjari-jari 10 cm. Sumber datar memancarkan lebih banyak ke depan daripada ke samping: banyaknya sebanding dengan kosinus sudutnya. Tebal lapisan di jarak $r$ dari pusat wafer karena itu

$$\frac{t(r)}{t(0)}=\left(1+\frac{r^2}{h^2}\right)^{-2}$$

Untuk sumber titik, yang memancar sama ke segala arah, pangkatnya $-\frac32$.

Lapisan yang selesai sering tertarik atau tertekan, dan tegangannya melengkungkan wafer. Rumus Stoney menghubungkan tegangan $\sigma$ di lapisan setebal $t_f$ dengan jari-jari kelengkungan $R$ wafer setebal $t_s$:

$$\sigma=\frac{Et_s^2}{6(1-\nu)Rt_f}$$

$E$ adalah modulus Young dan $\nu$ bilangan Poisson silikon.`,
    r`In evaporation a heated metal evaporates in vacuum, and its atoms fly straight to the wafer. The source is flat and small, and lies $h=45$ cm below the centre of a wafer of radius 10 cm. A flat source emits more forwards than sideways: the amount is proportional to the cosine of the angle. The thickness of the film at a distance $r$ from the centre of the wafer is therefore

$$\frac{t(r)}{t(0)}=\left(1+\frac{r^2}{h^2}\right)^{-2}$$

For a point source, which emits equally in all directions, the power is $-\frac32$.

A finished film is often stretched or compressed, and its stress bends the wafer. Stoney's formula relates the stress $\sigma$ in a film of thickness $t_f$ to the radius of curvature $R$ of a wafer of thickness $t_s$:

$$\sigma=\frac{Et_s^2}{6(1-\nu)Rt_f}$$

$E$ is Young's modulus and $\nu$ the Poisson ratio of silicon.`], {}, [r`Untuk silikon $E=130$ GPa dan $\nu=0.28$.`, r`For silicon $E=130$ GPa and $\nu=0.28$.`],
    part([r`Berapa persen lapisan di tepi wafer lebih tipis daripada di pusatnya?`, r`By how many percent is the film at the edge of the wafer thinner than at its centre?`], '%', 9.19031, [r`$1-\left(1+\frac{100}{2025}\right)^{-2}=1-0.908=9.2\%$.`, r`$1-\left(1+\frac{100}{2025}\right)^{-2}=1-0.908=9.2\%$.`]),
    part([r`Berapa persen kalau sumbernya sebuah titik?`, r`By how many percent if the source is a point?`], '%', 6.97512, [r`$1-\left(1+\frac{100}{2025}\right)^{-3/2}=7.0\%$.`, r`$1-\left(1+\frac{100}{2025}\right)^{-3/2}=7.0\%$.`]),
    part([r`Berapa **cm** jarak sumber datar itu seharusnya supaya tepinya hanya 3% lebih tipis?`, r`How many **cm** away should the flat source be so that the edge is only 3% thinner?`], '', 80.7235, [r`$\left(1+\frac{100}{h^2}\right)^{-2}=0.97$ memberi $h=\frac{10}{\sqrt{0.97^{-1/2}-1}}=80.7$ cm. Harganya: di jarak itu lajunya $\left(\frac{80.7}{45}\right)^2=3.2$ kali lebih kecil.`, r`$\left(1+\frac{100}{h^2}\right)^{-2}=0.97$ gives $h=\frac{10}{\sqrt{0.97^{-1/2}-1}}=80.7$ cm. The price: at that distance the rate is $\left(\frac{80.7}{45}\right)^2=3.2$ times smaller.`]),
    part([r`Dalam sputtering atomnya datang dari segala arah dengan sebaran kosinus. Sebuah celah yang panjang lebarnya $w$ dan dalamnya $H=3w$. Berapa persen dari atom yang sampai di permukaan terbuka juga sampai di tengah dasar celah itu?`, r`In sputtering the atoms arrive from all directions with a cosine distribution. A long gap has a width $w$ and a depth $H=3w$. What percentage of the atoms that reach the open surface also reach the middle of the bottom of that gap?`], '%', 16.4399, [r`Dari tengah dasar hanya langit di antara kedua tepi yang terlihat, sampai sudut $\theta_m$ dari tegak lurus. Untuk celah yang panjang bagiannya $\int\cos\theta\,d\theta$ dibagi nilainya untuk seluruh langit, yaitu $\sin\theta_m$:

$$\sin\theta_m=\frac{w/2}{\sqrt{H^2+w^2/4}}=\frac{0.5}{\sqrt{9.25}}=16.4\%$$`, r`From the middle of the bottom only the sky between the two edges is visible, up to an angle $\theta_m$ from the vertical. For a long gap the fraction is $\int\cos\theta\,d\theta$ divided by its value for the whole sky, which is $\sin\theta_m$:

$$\sin\theta_m=\frac{w/2}{\sqrt{H^2+w^2/4}}=\frac{0.5}{\sqrt{9.25}}=16.4\%$$`]),
    part([r`Sebuah lapisan setebal 0.3 µm melengkungkan wafer setebal 775 µm sampai berjari-jari 80 m. Berapa tegangan di lapisan itu, dalam **MPa**?`, r`A film 0.3 µm thick bends a wafer 775 µm thick to a radius of 80 m. What is the stress in the film, in **MPa**?`], '', 753.098, [r`$\frac{130\cdot10^9\cdot(775\cdot10^{-6})^2}{6\cdot0.72\cdot80\cdot0.3\cdot10^{-6}}=7.53\cdot10^8$ Pa $=753$ MPa.`, r`$\frac{130\cdot10^9\cdot(775\cdot10^{-6})^2}{6\cdot0.72\cdot80\cdot0.3\cdot10^{-6}}=7.53\cdot10^8$ Pa $=753$ MPa.`]),
    part([r`Ion argon (40 u) menabrak atom tembaga (63.5 u) yang diam. Berapa persen dari energinya paling banyak bisa diberikan dalam satu tumbukan?`, r`An argon ion (40 u) strikes a copper atom (63.5 u) at rest. What percentage of its energy can it give away at most in one collision?`], '%', 94.8447, [r`Yang terbanyak terjadi di tumbukan lurus. Kekekalan momentum dan energi memberi $\frac{4m_1m_2}{(m_1+m_2)^2}=\frac{4\cdot40\cdot63.5}{103.5^2}=94.8\%$. Argon cocok untuk sputtering tembaga karena massanya mirip.`, r`The most is given in a head-on collision. Conservation of momentum and energy gives $\frac{4m_1m_2}{(m_1+m_2)^2}=\frac{4\cdot40\cdot63.5}{103.5^2}=94.8\%$. Argon suits the sputtering of copper because the masses are similar.`])),
];

export const FAB_PATTERN_EXAMS = [
  exam('fb-x-lito', 'fb-lito', 45, ['Memilih mesin', 'Choosing a machine'],
    [r`Mesin litografi memproyeksikan pola dari sebuah masker ke resist, lapisan yang peka cahaya di atas wafer. Ukuran terkecilnya dibatasi difraksi. Untuk garis-garis yang berulang setengah periode terkecilnya

$$\frac p2=k_1\frac\lambda{NA}$$

$\lambda$ adalah panjang gelombang cahayanya dan $NA=\sin\theta$ bukaan numerik lensa, dengan $\theta$ sudut terbesar sinar yang masih ditangkap. $k_1$ menyatakan seberapa sulit prosesnya, dan tidak bisa lebih kecil daripada 0.25 dalam satu paparan.

Kedalaman fokus adalah seberapa jauh wafer boleh bergeser dari fokus. Jarak total dari ujung ke ujung $\frac\lambda{2(1-\sqrt{1-NA^2})}$. Untuk sudut kecil ini menjadi $\frac\lambda{NA^2}$.

Sebuah pabrik punya mesin ArF kering dengan $\lambda=193$ nm dan $NA=0.93$. Pabrik itu memesan mesin EUV dengan $\lambda=13.5$ nm dan $NA=0.55$.`,
    r`A lithography machine projects a pattern from a mask onto the resist, a light-sensitive layer on the wafer. Its smallest size is limited by diffraction. For repeating lines the smallest half pitch is

$$\frac p2=k_1\frac\lambda{NA}$$

$\lambda$ is the wavelength of the light and $NA=\sin\theta$ the numerical aperture of the lens, with $\theta$ the largest angle of the rays still collected. $k_1$ expresses how difficult the process is, and cannot be smaller than 0.25 in a single exposure.

The depth of focus is how far the wafer may be moved out of focus. The total distance from end to end is $\frac\lambda{2(1-\sqrt{1-NA^2})}$. For small angles this becomes $\frac\lambda{NA^2}$.

A fab owns a dry ArF machine with $\lambda=193$ nm and $NA=0.93$. It has ordered an EUV machine with $\lambda=13.5$ nm and $NA=0.55$.`], {}, [r`Energi satu foton $\frac{hc}\lambda$ dengan $hc=1239.84$ eV·nm, dan 1 eV $=1.602177\cdot10^{-19}$ J.`, r`The energy of one photon is $\frac{hc}\lambda$ with $hc=1239.84$ eV·nm, and 1 eV $=1.602177\cdot10^{-19}$ J.`],
    part([r`Berapa setengah periode terkecil yang secara prinsip bisa dicetak mesin ArF itu, dalam **nm**?`, r`What is the smallest half pitch that the ArF machine can print in principle, in **nm**?`], '', 51.8817, [r`Dengan $k_1=0.25$: $\frac{193}{4\cdot0.93}=51.9$ nm.`, r`With $k_1=0.25$: $\frac{193}{4\cdot0.93}=51.9$ nm.`]),
    part([r`Berapa $k_1$ yang diperlukan untuk mencetak setengah periode 65 nm di mesin itu?`, r`What $k_1$ is needed to print a half pitch of 65 nm on that machine?`], '', (65 * 0.93) / 193, [r`$k_1=\frac{65\cdot0.93}{193}=0.313$. Ini masih mungkin. Untuk 45 nm hasilnya 0.217, di bawah 0.25, sehingga polanya harus dibagi menjadi dua paparan.`, r`$k_1=\frac{65\cdot0.93}{193}=0.313$. This is possible. For 45 nm the result is 0.217, below 0.25, so the pattern would have to be split into two exposures.`]),
    part([r`Berapa kedalaman fokus total mesin ArF itu menurut rumus yang tepat, dalam **nm**?`, r`What is the total depth of focus of the ArF machine according to the exact formula, in **nm**?`], '', 152.584, [r`$\sqrt{1-0.93^2}=0.3676$, sehingga $\frac{193}{2(1-0.3676)}=153$ nm. Rumus sudut kecil memberi 223 nm, 46% terlalu besar.`, r`$\sqrt{1-0.93^2}=0.3676$, so $\frac{193}{2(1-0.3676)}=153$ nm. The small-angle formula gives 223 nm, 46% too much.`]),
    part([r`Berapa setengah periode mesin EUV itu di $k_1=0.3$, dalam **nm**?`, r`What is the half pitch of the EUV machine at $k_1=0.3$, in **nm**?`], '', 7.36364, [r`$0.3\cdot\frac{13.5}{0.55}=7.36$ nm.`, r`$0.3\cdot\frac{13.5}{0.55}=7.36$ nm.`]),
    part([r`Sebuah lubang bergaris tengah 12 nm mendapat 40 mJ/cm² cahaya EUV, dan resistnya menyerap 20% dari itu. Banyaknya foton yang terserap berubah-ubah secara acak. Berapa simpangan bakunya, dalam persen dari rata-ratanya?`, r`A hole 12 nm in diameter receives 40 mJ/cm² of EUV light, and the resist absorbs 20% of it. The number of photons absorbed varies at random. What is its standard deviation, in percent of the average?`], '%', 4.03274, [r`Satu foton EUV punya 91.8 eV $=1.47\cdot10^{-17}$ J, sehingga 40 mJ/cm² berarti 27.2 foton per nm². Luas lubangnya 113 nm², jadi 3074 foton datang dan 615 terserap.

Untuk sebaran Poisson simpangan baku relatifnya $\frac1{\sqrt{615}}=4.0\%$. Karena itu lubang yang dirancang sama tidak pernah berukuran sama.`, r`One EUV photon has 91.8 eV $=1.47\cdot10^{-17}$ J, so 40 mJ/cm² means 27.2 photons per nm². The area of the hole is 113 nm², so 3074 photons arrive and 615 are absorbed.

For a Poisson distribution the relative standard deviation is $\frac1{\sqrt{615}}=4.0\%$. This is why holes of the same design never have the same size.`]),
    part([r`Garis dengan periode $p=36$ nm dicetak dengan tiga berkas EUV: satu yang lurus dan dua di samping dengan sudut $\sin\theta=\frac\lambda p$. Di luar fokus sejauh $z$ berkas samping tertinggal fase $\frac{\pi\lambda z}{p^2}$ dari yang lurus (sudut kecil). Kalau bedanya $\frac\pi2$, pola berperiode $p$ hilang dan tersisa pola berperiode $\frac p2$. Pada $z$ berapa **nm** itu terjadi?`, r`Lines of period $p=36$ nm are printed with three EUV beams: a straight one and two at the sides with an angle $\sin\theta=\frac\lambda p$. At a distance $z$ from focus the side beams lag behind the straight one by a phase $\frac{\pi\lambda z}{p^2}$ (small angles). When this difference is $\frac\pi2$, the pattern of period $p$ vanishes and one of period $\frac p2$ remains. At what $z$ in **nm** does that happen?`], '', 48, [r`$\frac{\pi\lambda z}{p^2}=\frac\pi2$ memberi $z=\frac{p^2}{2\lambda}=\frac{1296}{27}=48$ nm.`, r`$\frac{\pi\lambda z}{p^2}=\frac\pi2$ gives $z=\frac{p^2}{2\lambda}=\frac{1296}{27}=48$ nm.`])),
  exam('fb-x-etsa', 'fb-etsa', 45, ['Membran dan gerbang', 'A membrane and a gate'],
    [r`Etsa membuang bahan di tempat yang tidak dilindungi masker. Soal ini membandingkan dua jenis.

**Etsa basah dengan KOH** (bagian a dan b). Larutan KOH memakan bidang kristal (100) dengan cepat dan bidang (111) hampir tidak. Di wafer yang permukaannya bidang (100), dinding lubangnya menjadi bidang (111) yang miring dengan sudut 54.74° terhadap permukaan. Tangen sudut itu tepat $\sqrt2$. Kita anggap bidang (111) tidak teretsa sama sekali.

**Etsa plasma** (bagian c sampai f). Lapisan setebal 150 nm harus habis di seluruh wafer. Tebalnya berbeda-beda sampai ±4%, dan laju etsanya sampai ±6%. Etsanya baru dihentikan kalau tempat yang paling lambat, dengan lapisan paling tebal, sudah selesai. Selama itu tempat yang paling cepat terus memakan bahan di bawah lapisannya. Selektivitas adalah perbandingan laju etsa lapisan itu dan bahan di bawahnya.`,
    r`Etching removes material where no mask protects it. This problem compares two kinds.

**Wet etching with KOH** (parts a and b). A KOH solution attacks (100) crystal planes quickly and (111) planes hardly at all. In a wafer whose surface is a (100) plane, the walls of a hole become (111) planes tilted at 54.74° to the surface. The tangent of this angle is exactly $\sqrt2$. We assume that (111) planes are not etched at all.

**Plasma etching** (parts c to f). A film 150 nm thick has to be removed all over the wafer. Its thickness varies by up to ±4%, and the etch rate by up to ±6%. The etch is only stopped when the slowest place, with the thickest film, is finished. Until then the fastest place keeps eating into the material below the film. The selectivity is the ratio of the etch rates of the film and the material below it.`], {}, [r`Untuk bagian plasma, pakai kasus terburuk: semua simpangan jatuh ke arah yang paling merugikan.`, r`For the plasma parts, use the worst case: all deviations fall in the most harmful direction.`],
    part([r`Bukaan maskernya persegi dengan sisi 300 µm. Pada kedalaman berapa **µm** etsa KOH berhenti dengan sendirinya?`, r`The mask opening is a square with sides of 300 µm. At what depth in **µm** does the KOH etch stop by itself?`], '', 300 / Math.SQRT2, [r`Keempat dindingnya bertemu di satu titik di bawah pusat bukaannya. Kedalamannya $\frac{300}2\tan54.74°=150\sqrt2=212$ µm.`, r`The four walls meet at a point below the centre of the opening. Its depth is $\frac{300}2\tan54.74°=150\sqrt2=212$ µm.`]),
    part([r`Kita ingin membuat membran selebar 1000 µm di dasar lubang sedalam 300 µm. Berapa **µm** lebar bukaan maskernya?`, r`We want to make a membrane 1000 µm wide at the bottom of a hole 300 µm deep. How many **µm** wide must the mask opening be?`], '', 1000 + 300 * Math.SQRT2, [r`Setiap dinding bergeser $\frac{300}{\sqrt2}=212$ µm ke dalam. Jadi bukaannya $1000+2\cdot212=1424$ µm.`, r`Each wall moves in by $\frac{300}{\sqrt2}=212$ µm. So the opening is $1000+2\cdot212=1424$ µm.`]),
    part([r`Etsa plasma: tempat yang paling cepat selesai lebih awal. Berapa **nm** lapisan yang masih bisa dimakannya selama waktu yang tersisa?`, r`Plasma etch: the fastest place finishes early. How many **nm** of film could it still remove in the time that remains?`], '', 150 * spread, [r`Etsanya berlangsung selama tempat terlambat memerlukannya, sebanding dengan $\frac{1.04}{0.94}$. Tempat tercepat memakan $1.06$ kali itu, sedangkan lapisannya hanya 0.96: $150\left[\frac{1.04\cdot1.06}{0.94}-0.96\right]=31.9$ nm.`, r`The etch lasts as long as the slowest place needs, proportional to $\frac{1.04}{0.94}$. The fastest place removes $1.06$ times that, while its film is only 0.96: $150\left[\frac{1.04\cdot1.06}{0.94}-0.96\right]=31.9$ nm.`]),
    part([r`Bahan di bawahnya hanya boleh berkurang 1.5 nm. Berapa selektivitas terkecil yang diperlukan?`, r`The material below may lose only 1.5 nm. What is the smallest selectivity needed?`], '', (150 * spread) / 1.5, [r`Waktu untuk 31.9 nm lapisan hanya boleh memakan 1.5 nm bahan di bawahnya: $\frac{31.9}{1.5}=21.3$.`, r`The time for 31.9 nm of film may only remove 1.5 nm of the material below: $\frac{31.9}{1.5}=21.3$.`]),
    part([r`Lubang yang sempit diisi gas etsa lebih sulit. Untuk lubang selebar $w$ kedalaman $H$ setelah waktu $t$ memenuhi $H+\frac{H^2}{4w}=r_0t$. Dua lubang selebar 40 nm dan 80 nm digali sampai 800 nm. Berapa kali lebih lama lubang yang sempit memerlukannya?`, r`Etching gas has more difficulty entering narrow holes. For a hole of width $w$ the depth $H$ after a time $t$ satisfies $H+\frac{H^2}{4w}=r_0t$. Two holes, 40 nm and 80 nm wide, are dug to 800 nm. How many times longer does the narrow one take?`], '', 12 / 7, [r`Waktunya sebanding dengan $1+\frac H{4w}$. Untuk 40 nm nilainya $1+5=6$, dan untuk 80 nm $1+2.5=3.5$. Perbandingannya 1.71.`, r`The time is proportional to $1+\frac H{4w}$. For 40 nm this is $1+5=6$, and for 80 nm $1+2.5=3.5$. The ratio is 1.71.`]),
    part([r`Semakin besar bagian wafer yang terbuka, semakin cepat gasnya habis, dan semakin kecil lajunya: $\frac1R$ naik secara lurus dengan bagian yang terbuka. Dengan 20% terbuka lajunya 450 nm per menit, dan dengan 40% terbuka 360. Berapa **nm per menit** di 60%?`, r`The larger the exposed part of the wafer, the faster the gas is used up and the lower the rate: $\frac1R$ rises in a straight line with the exposed fraction. With 20% exposed the rate is 450 nm per minute, and with 40% exposed it is 360. How many **nm per minute** is it at 60%?`], '', 300, [r`Tiga titik di garis lurus dengan jarak yang sama: $\frac1R=\frac2{360}-\frac1{450}=\frac1{300}$, sehingga lajunya 300 nm per menit.`, r`Three points on a straight line with equal spacing: $\frac1R=\frac2{360}-\frac1{450}=\frac1{300}$, so the rate is 300 nm per minute.`])),
];

export const FAB_CHIP_EXAMS = [
  exam('fb-x-cmos', 'fb-cmos', 40, ['Menyusun prosesnya', 'Putting the process together'],
    [r`Sebuah proses CMOS terdiri dari ratusan langkah, dan setiap masker harus diletakkan tepat di atas pola yang sudah ada. Tidak ada masker yang tepat sempurna. Setiap masker meleset dengan simpangan baku $\sigma=2$ nm terhadap wafernya, dan lebar garisnya sendiri berubah dengan $\sigma=1.2$ nm. Semua simpangan itu saling bebas.

Gerbang transistornya panjangnya 18 nm, dan jarak ulang dari satu gerbang ke gerbang berikutnya 54 nm. Di antara dua gerbang harus ada kontak logam ke silikon. Kontak yang menyentuh gerbang akan menimbulkan hubung singkat.

Dinding samping adalah lapisan isolator yang tumbuh di sisi gerbang. Kontak yang sejajar sendiri (self-aligned) boleh meleset ke atas gerbang, karena dinding dan tutup isolator melindungi gerbangnya. Lebar kontaknya kemudian ditentukan oleh dinding samping, tidak oleh maskernya.`,
    r`A CMOS process consists of hundreds of steps, and every mask has to be placed exactly on top of the pattern already there. No mask is perfectly placed. Every mask is off by a standard deviation of $\sigma=2$ nm relative to the wafer, and the line width itself varies by $\sigma=1.2$ nm. All these deviations are independent.

The gates of the transistors are 18 nm long, and the pitch from one gate to the next is 54 nm. Between two gates there has to be a metal contact to the silicon. A contact touching a gate would cause a short circuit.

Spacers are insulating layers grown on the sides of a gate. A self-aligned contact may land partly on top of the gate, because the spacers and an insulating cap protect it. The width of the contact is then set by the spacers, not by the mask.`], {}, [r`$\epsilon_0=8.854\cdot10^{-14}$ F/cm, $\epsilon_r=3.9$ untuk oksida, dan $q=1.602\cdot10^{-19}$ C.`, r`$\epsilon_0=8.854\cdot10^{-14}$ F/cm, $\epsilon_r=3.9$ for oxide, and $q=1.602\cdot10^{-19}$ C.`],
    part([r`Berapa **nm** jarak aman di antara kontak dan gerbang, kalau kita mau mencakup $3\sigma$ dari dua masker dan satu lebar garis?`, r`How many **nm** of safety distance are needed between contact and gate, to cover $3\sigma$ of two masks and one line width?`], '', 9.21737, [r`Variansi yang saling bebas dijumlahkan: $3\sqrt{2^2+2^2+1.2^2}=3\sqrt{9.44}=9.2$ nm.`, r`Independent variances add: $3\sqrt{2^2+2^2+1.2^2}=3\sqrt{9.44}=9.2$ nm.`]),
    part([r`Dinding sampingnya 8 nm di setiap sisi. Berapa **nm** lebar yang tersisa untuk kontak yang sejajar sendiri di antara dua gerbang?`, r`The spacers are 8 nm on each side. How many **nm** remain for a self-aligned contact between two gates?`], '', 20, [r`$54-18-2\cdot8=20$ nm. Kalau di setiap sisi masih harus ada jarak aman 9.2 nm, yang tersisa hanya 1.6 nm.`, r`$54-18-2\cdot8=20$ nm. If the safety distance of 9.2 nm were still needed on each side, only 1.6 nm would remain.`]),
    part([r`Tegangan ambang bisa digeser dengan mengimplan sedikit doping tepat di bawah oksida gerbang. Muatan $qQ$ di sana menggeser $V_T$ sebesar $\frac{qQ}{C_{ox}}$. Dosis berapa yang menggesernya 0.15 V dengan oksida 3 nm, dalam $10^{12}$ **per cm²**?`, r`The threshold voltage can be shifted by implanting a little doping just below the gate oxide. A charge $qQ$ there shifts $V_T$ by $\frac{qQ}{C_{ox}}$. What dose shifts it by 0.15 V with 3 nm of oxide, in $10^{12}$ **per cm²**?`], '', 1.07762, [r`$C_{ox}=\frac{3.9\cdot8.854\cdot10^{-14}}{3\cdot10^{-7}}=1.15$ µF/cm². $Q=\frac{C_{ox}\Delta V_T}q=1.08\cdot10^{12}$ /cm².`, r`$C_{ox}=\frac{3.9\cdot8.854\cdot10^{-14}}{3\cdot10^{-7}}=1.15$ µF/cm². $Q=\frac{C_{ox}\Delta V_T}q=1.08\cdot10^{12}$ /cm².`]),
    part([r`Pemolesan kimia-mekanis (CMP) meratakan undakan. Lajunya di permukaan rata $K=250$ nm per menit. Di daerah yang hanya sebagian $\rho$ dari luasnya menonjol, tekanannya terpusat di sana, sehingga lajunya $\frac K\rho$. Undakan 400 nm dipoles di dua daerah dengan $\rho=0.75$ dan $\rho=0.3$. Berapa **detik** selisih waktu selesainya?`, r`Chemical-mechanical polishing (CMP) flattens steps. Its rate on a flat surface is $K=250$ nm per minute. In a region where only a fraction $\rho$ of the area is raised, the pressure is concentrated there, so the rate is $\frac K\rho$. Steps of 400 nm are polished in two regions with $\rho=0.75$ and $\rho=0.3$. By how many **seconds** do their finishing times differ?`], '', 43.2, [r`Waktunya $\frac{400\rho}K$, sehingga selisihnya $\frac{(0.75-0.3)\cdot400}{250}=0.72$ menit $=43$ detik. Karena itu perancang menambah pola palsu di daerah yang kosong.`, r`The time is $\frac{400\rho}K$, so the difference is $\frac{(0.75-0.3)\cdot400}{250}=0.72$ minutes $=43$ seconds. This is why designers add dummy patterns in empty regions.`]),
    part([r`Pabrik itu menyelesaikan 80 000 wafer per bulan, dan setiap wafer berada di dalam pabrik selama 2.5 bulan. Berapa wafer yang sedang diproses pada satu saat?`, r`The fab finishes 80,000 wafers a month, and every wafer spends 2.5 months inside. How many wafers are being processed at any one time?`], '', 200000, [r`Hukum Little menyatakan bahwa banyaknya yang ada di dalam sama dengan laju keluar kali waktu tinggal: $80\,000\cdot2.5=200\,000$ wafer.`, r`Little's law says that the number inside equals the rate of leaving times the time spent inside: $80\,000\cdot2.5=200\,000$ wafers.`])),
  exam('fb-x-finfet', 'fb-finfet', 45, ['Dari sirip ke lembaran', 'From fins to sheets'],
    [r`Transistor yang sangat pendek harus dikelilingi gerbangnya supaya drain tidak ikut mengatur kanalnya. Di FinFET kanalnya sirip silikon yang berdiri, dan gerbangnya menutupi kedua sisi dan puncaknya. Di transistor nanosheet kanalnya beberapa lembaran datar yang ditumpuk, dan gerbangnya mengelilingi setiap lembaran.

Lebar efektif sebuah transistor adalah panjang keliling kanal yang disentuh gerbang, karena arusnya sebanding dengan itu. Kita bandingkan lebar efektif per lebar tapak di wafer.

Proses lama memakai sirip setinggi 45 nm dan setebal 6 nm dengan jarak ulang 30 nm. Proses baru memakai lembaran 30 nm × 5 nm di atas tapak 48 nm.

Panjang alami $\Lambda$ menyatakan seberapa jauh pengaruh drain masuk ke kanal. Untuk kawat persegi berisi $d$ dengan gerbang di keempat sisinya dan oksida setebal $t_{ox}$

$$\Lambda=\sqrt{\frac{\epsilon_{Si}\,d\,t_{ox}}{4\,\epsilon_{ox}}}$$`,
    r`A very short transistor has to be surrounded by its gate, so that the drain does not control the channel as well. In a FinFET the channel is an upright silicon fin, and the gate covers its two sides and its top. In a nanosheet transistor the channel consists of several flat sheets stacked on each other, and the gate surrounds every sheet.

The effective width of a transistor is the length of the channel's perimeter touched by the gate, because the current is proportional to it. We compare the effective width per width of footprint on the wafer.

The old process uses fins 45 nm high and 6 nm thick at a pitch of 30 nm. The new one uses sheets of 30 nm × 5 nm on a footprint of 48 nm.

The natural length $\Lambda$ states how far the influence of the drain reaches into the channel. For a square wire with sides $d$, a gate on all four sides and an oxide of thickness $t_{ox}$

$$\Lambda=\sqrt{\frac{\epsilon_{Si}\,d\,t_{ox}}{4\,\epsilon_{ox}}}$$`], {}, [r`Permitivitas relatif silikon 11.7 dan oksida 3.9.`, r`The relative permittivity of silicon is 11.7 and of oxide 3.9.`],
    part([r`Berapa kali lebar tapaknya lebar efektif sirip-sirip itu?`, r`How many times the width of its footprint is the effective width of those fins?`], '', 3.2, [r`Gerbangnya menyentuh $2\cdot45+6=96$ nm dari setiap sirip, dan setiap sirip memakan 30 nm: $\frac{96}{30}=3.2$.`, r`The gate touches $2\cdot45+6=96$ nm of every fin, and each fin takes 30 nm: $\frac{96}{30}=3.2$.`]),
    part([r`Paling sedikit berapa lembaran yang harus ditumpuk supaya proses baru tidak kalah dari yang lama?`, r`At least how many sheets must be stacked so that the new process does not fall behind the old one?`], '', 3, [r`Satu lembaran punya keliling $2(30+5)=70$ nm, sehingga $\frac{70}{48}=1.46$ per tapak. Diperlukan $\frac{3.2}{1.46}=2.19$, dibulatkan ke atas menjadi 3 lembaran.`, r`One sheet has a perimeter of $2(30+5)=70$ nm, which gives $\frac{70}{48}=1.46$ per footprint. We need $\frac{3.2}{1.46}=2.19$, rounded up to 3 sheets.`], 0),
    part([r`Kanalnya sekarang kawat persegi bersisi 5.5 nm dengan gerbang di keempat sisinya dan oksida 0.9 nm. Berapa **nm** panjang alaminya?`, r`The channel is now a square wire with sides of 5.5 nm, a gate on all four sides and 0.9 nm of oxide. How many **nm** is its natural length?`], '', 1.92678, [r`$\frac{\epsilon_{Si}}{\epsilon_{ox}}=3$, sehingga $\Lambda=\sqrt{\frac{3\cdot5.5\cdot0.9}4}=1.93$ nm.`, r`$\frac{\epsilon_{Si}}{\epsilon_{ox}}=3$, so $\Lambda=\sqrt{\frac{3\cdot5.5\cdot0.9}4}=1.93$ nm.`]),
    part([r`Pengaruh drain di tengah kanal sebanding dengan $e^{-L/2\Lambda}$. Berapa **nm** panjang gerbang terpendek supaya yang tersisa di sana hanya 5%?`, r`The influence of the drain in the middle of the channel is proportional to $e^{-L/2\Lambda}$. How many **nm** is the shortest gate for which only 5% is left there?`], '', 11.5443, [r`$L=2\Lambda\ln20=2\cdot1.927\cdot2.996=11.5$ nm.`, r`$L=2\Lambda\ln20=2\cdot1.927\cdot2.996=11.5$ nm.`]),
    part([r`Sirip yang tipis sulit membuang panas. Sebuah sirip setinggi 45 nm dengan penampang $6\times80$ nm² dan konduktivitas panas $\kappa=13$ W/mK harus mengalirkan 8 µW dari puncak ke dasarnya. Berapa **kelvin** puncaknya lebih panas?`, r`A thin fin has difficulty getting rid of heat. A fin 45 nm high with a cross-section of $6\times80$ nm² and a thermal conductivity $\kappa=13$ W/mK has to conduct 8 µW from its top to its base. By how many **kelvin** is the top hotter?`], '', 57.6923, [r`$\Delta T=\frac{PH}{\kappa A}=\frac{8\cdot10^{-6}\cdot45\cdot10^{-9}}{13\cdot4.8\cdot10^{-16}}=57.7$ K.`, r`$\Delta T=\frac{PH}{\kappa A}=\frac{8\cdot10^{-6}\cdot45\cdot10^{-9}}{13\cdot4.8\cdot10^{-16}}=57.7$ K.`]),
    part([r`Source dan drain transistor PMOS dibuat dari SiGe dengan 35% germanium. Kisi germanium 4.2% lebih besar daripada kisi silikon, dan untuk campurannya nilainya berubah secara lurus. Berapa persen kisi SiGe itu lebih besar daripada kisi silikon?`, r`The source and drain of a PMOS transistor are made of SiGe with 35% germanium. The lattice of germanium is 4.2% larger than that of silicon, and for a mixture it changes in a straight line. By how many percent is the lattice of this SiGe larger than that of silicon?`], '%', 1.47, [r`$0.35\cdot4.2=1.47\%$. Karena lebih besar, source dan drain menekan kanal di antaranya, dan tekanan itu mempercepat hole.`, r`$0.35\cdot4.2=1.47\%$. Being larger, the source and drain compress the channel between them, and this pressure makes holes faster.`])),
  exam('fb-x-kawat', 'fb-kawat', 50, ['Kawat sepanjang satu milimeter', 'One millimetre of wire'],
    [r`Sinyal di chip modern lebih banyak menunggu kawat daripada transistor. Kawat di soal ini lebarnya 30 nm dan tingginya 60 nm. Karena begitu sempit, resistivitas efektif tembaganya $6\cdot10^{-8}$ Ωm, lebih dari tiga kali nilai tembaga biasa. Kapasitansinya $c=0.19$ fF per µm. Hambatan per panjangnya kita sebut $r$.

Tunda 50% sebuah kawat sepanjang $L$ yang digerakkan sumber ideal adalah $0.38rcL^2$. Karena sebanding dengan $L^2$, kawat yang panjang dibagi menjadi ruas-ruas $\ell$ dengan inverter penguat ulang di antaranya. Inverter berukuran $s$ punya hambatan $\frac{R_0}s$, kapasitansi masukan $sC_0$, dan kapasitansi keluaran yang sama besar, dengan $R_0C_0=0.4$ ps. Tunda satu ruas adalah

$$0.69\left[2R_0C_0+\frac{R_0}sc\ell+r\ell sC_0\right]+0.38rc\ell^2$$

Dua bagian terakhir membahas umur kawat dan pengujian. Elektromigrasi menggeser atom tembaga searah elektron sampai kawatnya putus. Hukum Black menyatakan umur itu sebanding dengan $J^{-2}e^{E_a/kT}$, dengan $J$ rapat arusnya.`,
    r`Signals in a modern chip wait more for wires than for transistors. The wire in this problem is 30 nm wide and 60 nm high. Because it is so narrow, the effective resistivity of its copper is $6\cdot10^{-8}$ Ωm, more than three times that of ordinary copper. Its capacitance is $c=0.19$ fF per µm. We call its resistance per length $r$.

The 50% delay of a wire of length $L$ driven by an ideal source is $0.38rcL^2$. Because this grows as $L^2$, a long wire is divided into sections $\ell$ with repeater inverters in between. An inverter of size $s$ has a resistance $\frac{R_0}s$, an input capacitance $sC_0$ and an output capacitance of the same size, with $R_0C_0=0.4$ ps. The delay of one section is

$$0.69\left[2R_0C_0+\frac{R_0}sc\ell+r\ell sC_0\right]+0.38rc\ell^2$$

The last two parts deal with the lifetime of wires and with testing. Electromigration moves copper atoms along with the electrons until the wire breaks. Black's law says that the lifetime is proportional to $J^{-2}e^{E_a/kT}$, with $J$ the current density.`], {}, [r`$k=8.6173\cdot10^{-5}$ eV/K dan 0 °C = 273.15 K. Untuk ruas terbaik, minimumkan tunda per panjang terhadap $\ell$ dan $s$ secara terpisah.`, r`$k=8.6173\cdot10^{-5}$ eV/K and 0 °C = 273.15 K. For the best section, minimise the delay per length with respect to $\ell$ and $s$ separately.`],
    part([r`Berapa hambatan kawat itu per **µm**?`, r`What is the resistance of the wire per **µm**?`], 'Ω', 33.3333, [r`$r=\frac{6\cdot10^{-8}}{30\cdot60\cdot10^{-18}}=3.33\cdot10^7$ Ω/m, yaitu 33.3 Ω per µm.`, r`$r=\frac{6\cdot10^{-8}}{30\cdot60\cdot10^{-18}}=3.33\cdot10^7$ Ω/m, which is 33.3 Ω per µm.`]),
    part([r`Berapa **ps** tunda 50% untuk 200 µm tanpa penguat ulang?`, r`How many **ps** is the 50% delay of 200 µm without repeaters?`], '', 96.2667, [r`$0.38\cdot33.3\cdot0.19\ \text{fF}\cdot200^2=96.3$ ps.`, r`$0.38\cdot33.3\cdot0.19\ \text{fF}\cdot200^2=96.3$ ps.`]),
    part([r`Berapa **µm** jarak terbaik di antara dua penguat ulang?`, r`How many **µm** is the best distance between two repeaters?`], '', 15.1447, [r`Tunda per panjang yang bergantung pada $\ell$ adalah $\frac{1.38R_0C_0}\ell+0.38rc\ell$. Nilainya paling kecil kalau kedua sukunya sama: $\ell=\sqrt{\frac{1.38\cdot0.4\ \text{ps}}{0.38rc}}=15.1$ µm.`, r`The part of the delay per length that depends on $\ell$ is $\frac{1.38R_0C_0}\ell+0.38rc\ell$. It is smallest when both terms are equal: $\ell=\sqrt{\frac{1.38\cdot0.4\ \text{ps}}{0.38rc}}=15.1$ µm.`]),
    part([r`Berapa **ps** tunda kawat 1 mm dengan jarak dan ukuran penguat ulang yang terbaik?`, r`How many **ps** is the delay of a 1 mm wire with the best distance and size of repeaters?`], '', 142.355, [r`Suku dengan $s$ paling kecil saat $\frac{R_0c}s=rsC_0$, dan jumlahnya menjadi $2\cdot0.69\sqrt{R_0C_0rc}$. Tunda per panjangnya

$$2\sqrt{1.38R_0C_0\cdot0.38rc}+1.38\sqrt{R_0C_0rc}=0.142\ \text{ps per µm}$$

Untuk 1 mm hasilnya 142 ps. Tanpa penguat ulang tundanya 2400 ps.`, r`The terms with $s$ are smallest when $\frac{R_0c}s=rsC_0$, and their sum becomes $2\cdot0.69\sqrt{R_0C_0rc}$. The delay per length is

$$2\sqrt{1.38R_0C_0\cdot0.38rc}+1.38\sqrt{R_0C_0rc}=0.142\ \text{ps per µm}$$

For 1 mm this is 142 ps. Without repeaters the delay would be 2400 ps.`]),
    part([r`Kawat diuji di 325 °C dengan rapat arus tiga kali lebih besar daripada saat dipakai, dan putus setelah 60 jam. Energi aktivasinya $E_a=0.85$ eV. Berapa **tahun** umurnya di 110 °C dengan rapat arus biasa? Satu tahun 8766 jam.`, r`Wires are tested at 325 °C with a current density three times that in use, and break after 60 hours. Their activation energy is $E_a=0.85$ eV. How many **years** do they last at 110 °C with the normal current density? One year has 8766 hours.`], '', 643.179, [r`Umurnya bertambah $3^2=9$ kali karena arusnya, dan $e^{\frac{0.85}k\left(\frac1{383.15}-\frac1{598.15}\right)}=1.04\cdot10^4$ kali karena suhunya. $60\cdot9\cdot1.04\cdot10^4=5.6\cdot10^6$ jam, yaitu 643 tahun.`, r`The lifetime grows by $3^2=9$ because of the current, and by $e^{\frac{0.85}k\left(\frac1{383.15}-\frac1{598.15}\right)}=1.04\cdot10^4$ because of the temperature. $60\cdot9\cdot1.04\cdot10^4=5.6\cdot10^6$ hours, which is 643 years.`], 0.03),
    part([r`Hasil produksi sebuah chip $Y=70\%$, dan ujiannya menemukan 98% dari semua cacat yang mungkin (cakupan $T$). Bagian chip rusak di antara yang lulus ujian adalah $1-Y^{1-T}$. Berapa chip rusak **per sejuta** yang terkirim?`, r`The yield of a chip is $Y=70\%$, and its test finds 98% of all possible defects (the coverage $T$). The fraction of bad chips among those that pass is $1-Y^{1-T}$. How many bad chips **per million** are shipped?`], '', 1e6 * (1 - 0.7 ** 0.02), [r`$1-0.7^{0.02}=0.00711$, yaitu 7100 per sejuta. Bahkan cakupan 98% masih jauh dari cukup untuk mobil atau pesawat.`, r`$1-0.7^{0.02}=0.00711$, which is 7100 per million. Even a coverage of 98% is far from enough for cars or aircraft.`])),
];
