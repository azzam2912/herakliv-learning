// Chip fabrication, part 1: yield, oxidation, diffusion, ion implantation. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const FAB_HEAT = [
lesson('fb-alur', 'fb-panas', 'Alur proses dan hasil produksi ¦ Process flow and yield', 'Bab ini menjelaskan bagaimana sebuah chip dibuat secara garis besar, dan berapa bagian chip di sebuah wafer yang akhirnya bekerja. ¦ This chapter explains in outline how a chip is made, and what share of the chips on a wafer works in the end.', String.raw`
. Sebuah prosesor berisi puluhan miliar transistor. Tidak ada mesin yang memasangnya satu per satu. Sebagai gantinya, setiap langkah mengerjakan seluruh permukaan sekaligus, seperti mencetak sebuah halaman buku dan bukan menulisnya huruf demi huruf. ¦ A processor contains tens of billions of transistors. No machine places them one by one. Instead, each step works on the whole surface at once, like printing a page of a book rather than writing it letter by letter.
: Wafer ¦ Wafer :: cakram silikon kristal tunggal yang tipis, bergaris tengah 300 mm di pabrik modern. ¦ a thin disc of single-crystal silicon, 300 mm across in modern factories.
: Die ¦ Die :: satu chip yang belum dipotong dari wafer. Satu wafer berisi ratusan die. Di bab ini kita menyebutnya chip saja. ¦ one chip that has not yet been cut from the wafer. A wafer holds hundreds of dies. In this chapter we simply call them chips.
: Fab :: pabrik yang membuat chip, singkatan dari "fabrication plant". ¦ a factory that makes chips, short for fabrication plant.
# Empat pekerjaan yang diulang ¦ Four jobs that repeat
. Pembuatan chip mengulang empat pekerjaan sampai ratusan kali. ¦ Chip making repeats four jobs up to hundreds of times.
* **Membuat lapisan.** Sebuah lapisan tipis ditumbuhkan dari silikonnya sendiri ([oksidasi](#/electronics/lessons/fb-oksida)) atau diendapkan dari luar ([CVD](#/electronics/lessons/fb-cvd) dan [sputtering](#/electronics/lessons/fb-tabur)). ¦ **Making a layer.** A thin layer is grown from the silicon itself ([oxidation](#/electronics/lessons/fb-oksida)) or deposited from outside ([CVD](#/electronics/lessons/fb-cvd) and [sputtering](#/electronics/lessons/fb-tabur)).
* **Mencetak pola.** Cahaya memindahkan gambar ke lapisan peka cahaya di atasnya ([litografi](#/electronics/lessons/fb-lito)). ¦ **Printing a pattern.** Light transfers a picture to a light-sensitive layer on top ([lithography](#/electronics/lessons/fb-lito)).
* **Mengikis.** Bagian yang tidak tertutup pola dihilangkan ([etsa](#/electronics/lessons/fb-etsa)). ¦ **Removing.** The parts not covered by the pattern are taken away ([etching](#/electronics/lessons/fb-etsa)).
* **Mengubah silikonnya.** Atom dopan dimasukkan ([difusi](#/electronics/lessons/fb-difusi) dan [implantasi](#/electronics/lessons/fb-implan)), dan panas memperbaiki kristalnya. ¦ **Changing the silicon.** Dopant atoms are put in ([diffusion](#/electronics/lessons/fb-difusi) and [implantation](#/electronics/lessons/fb-implan)), and heat repairs the crystal.
. Karena satu langkah mengerjakan triliunan transistor bersamaan, setiap transistornya murah. Tetapi karena alasan yang sama, satu butir debu bisa merusak satu chip yang mahal. ¦ Because one step works on trillions of transistors together, each transistor is cheap. But for the same reason, one speck of dust can ruin an expensive chip.
# Berapa chip yang bekerja? ¦ How many chips work?
: Hasil produksi $Y$ (yield) ¦ Yield $Y$ :: bagian chip di sebuah wafer yang bekerja dengan benar. ¦ the share of the chips on a wafer that work correctly.
: Rapat cacat $D$ ¦ Defect density $D$ :: banyaknya cacat yang bisa merusak chip per satuan luas, biasanya per cm². ¦ the number of defects per unit area that can ruin a chip, usually per cm².
{! Kalau cacat jatuh secara acak dengan rapat $D$, sebuah chip seluas $A$ bekerja dengan peluang $Y = e^{-AD}$ (model Poisson). ¦ If defects fall at random with density $D$, a chip of area $A$ works with probability $Y = e^{-AD}$ (the Poisson model).
. **Asumsi:** setiap cacat jatuh tanpa bergantung pada yang lain, peluangnya sama di semua tempat, dan satu cacat cukup untuk merusak chip. ¦ **Assumption:** every defect falls independently of the others, with the same chance everywhere, and one defect is enough to ruin a chip.
. **Langkah 1: bagi luasnya.** Potong chip menjadi $n$ petak yang sangat kecil. Setiap petak terkena cacat dengan peluang $\frac{AD}n$, sehingga bersih dengan peluang $1-\frac{AD}n$. ¦ **Step 1: divide the area.** Cut the chip into $n$ very small squares. Each is hit with probability $\frac{AD}n$, so it is clean with probability $1-\frac{AD}n$.
. **Langkah 2: semua petak harus bersih.** Karena saling bebas, peluangnya dikalikan: $\left(1-\frac{AD}n\right)^n$. Untuk $n\to\infty$ ini menuju $e^{-AD}$. $\blacksquare$ ¦ **Step 2: all squares must be clean.** Since they are independent, the probabilities multiply: $\left(1-\frac{AD}n\right)^n$. As $n\to\infty$ this goes to $e^{-AD}$. $\blacksquare$
. **Artinya.** Hasilnya turun secara eksponensial terhadap luas. Chip yang dua kali lebih besar bukan hanya dua kali lebih mahal, karena lebih banyak yang harus dibuang. ¦ **What it means.** The yield falls exponentially with area. A chip twice as large costs more than twice as much, because more of them must be thrown away.
. **Batas berlakunya:** cacat yang sebenarnya sering berkelompok, misalnya karena satu goresan atau di satu sisi wafer. Bukti berikutnya membahasnya. ¦ **Where it stops:** real defects often cluster, for example along a scratch or on one side of the wafer. The next proof deals with this.
}
. Apakah pengelompokan itu buruk? Jawabannya mungkin mengejutkan. ¦ Is such clustering bad? The answer may be surprising.
{! Kalau $D$ berbeda dari tempat ke tempat dengan rata-rata $\bar D$, hasilnya **tidak pernah lebih buruk**: $Y \ge e^{-A\bar D}$. Kalau variasinya mengikuti distribusi gamma dengan parameter $\alpha$, $Y = \left(1+\frac{A\bar D}\alpha\right)^{-\alpha}$ (model binomial negatif). ¦ If $D$ varies from place to place around a mean $\bar D$, the yield is **never worse**: $Y \ge e^{-A\bar D}$. If the variation follows a gamma distribution with parameter $\alpha$, $Y = \left(1+\frac{A\bar D}\alpha\right)^{-\alpha}$ (the negative binomial model).
. **Asumsi:** $D$ hampir tetap di dalam satu chip, dan hanya berbeda dari chip ke chip. ¦ **Assumption:** $D$ is nearly constant within one chip and differs only from chip to chip.
. **Langkah 1: bagian yang umum.** Fungsi $e^{-AD}$ cembung terhadap $D$, yaitu melengkung ke atas. Untuk fungsi seperti itu, rata-rata nilainya tidak pernah lebih kecil daripada nilai di rata-ratanya (ketaksamaan Jensen). Jadi rata-ratanya paling sedikit $e^{-A\bar D}$. ¦ **Step 1: the general part.** The function $e^{-AD}$ is convex in $D$, that is, it curves upwards. For such a function, the mean of its values is never less than its value at the mean (Jensen's inequality). So the mean is at least $e^{-A\bar D}$.
. **Langkah 2: distribusi gamma.** Rapat peluangnya $p(D) = \frac{D^{\alpha-1}e^{-D/\beta}}{\Gamma(\alpha)\beta^\alpha}$ dengan $\beta = \frac{\bar D}\alpha$. Ambil rata-rata $e^{-AD}$: ¦ **Step 2: the gamma distribution.** Its density is $p(D) = \frac{D^{\alpha-1}e^{-D/\beta}}{\Gamma(\alpha)\beta^\alpha}$ with $\beta = \frac{\bar D}\alpha$. Average $e^{-AD}$:
= \int_0^\infty p(D)e^{-AD}dD = \frac{1}{\Gamma(\alpha)\beta^\alpha}\int_0^\infty D^{\alpha-1}e^{-D(A+1/\beta)}dD = (1+A\beta)^{-\alpha} \qquad\blacksquare
. **Artinya.** Cacat yang menumpuk di chip yang sudah rusak tidak menambah kerugian. Dengan jumlah cacat yang sama, lebih banyak chip lain yang tetap bersih. ¦ **What it means.** Defects that pile up on chips that are already ruined do no further harm. With the same number of defects, more of the other chips stay clean.
. **Batas berlakunya:** $\alpha$ harus diukur di pabriknya, dan biasanya bernilai 1 sampai 3. Untuk $\alpha \to \infty$ rumusnya kembali menjadi $e^{-A\bar D}$. ¦ **Where it stops:** $\alpha$ has to be measured at the factory, and is usually between 1 and 3. As $\alpha \to \infty$ the formula returns to $e^{-A\bar D}$.
}
: Chiplet ¦ Chiplet :: chip kecil yang dirakit bersama chip kecil lain di dalam satu kemasan, sehingga bekerja seperti satu chip besar. ¦ a small chip that is assembled with others in one package, so that together they work like one large chip.
{= Rapat cacat sebuah pabrik $D = 0.1$ /cm². Berapa hasilnya untuk chip 8 cm²? Berapa kalau chip itu dibagi menjadi delapan chiplet 1 cm² yang diuji lebih dahulu? ¦ A factory has a defect density $D = 0.1$ /cm². What is the yield of an 8 cm² chip? And if that chip is divided into eight 1 cm² chiplets that are tested first?
. **Chip besar.** $e^{-0.8} = 45\%$. ¦ **The large chip.** $e^{-0.8} = 45\%$.
. **Satu chiplet.** $e^{-0.1} = 90\%$. ¦ **One chiplet.** $e^{-0.1} = 90\%$.
. **Artinya.** Delapan chiplet yang diambil secara acak tetap hanya bekerja semuanya dengan peluang $0.9^8$, sekitar 45%. Keuntungannya datang dari **pengujian sebelum perakitan**. Yang rusak dibuang satu per satu, bukan delapan sekaligus. ¦ **What it means.** Eight chiplets taken at random still all work with a probability of only $0.9^8$, about 45%. The gain comes from **testing before assembly**. Bad ones are thrown away one at a time, not eight at once.
}
{= Sebuah proses punya 600 langkah, dan setiap langkah berhasil untuk 99% chip. Berapa hasil akhirnya? Berapa yang harus dicapai setiap langkah supaya hasil akhirnya 80%? ¦ A process has 600 steps, and each succeeds for 99% of the chips. What is the final yield? What must each step reach for a final yield of 80%?
. **Hasil akhirnya.** $0.99^{600} = 0.24\%$. ¦ **The final yield.** $0.99^{600} = 0.24\%$.
. **Untuk 80%.** Setiap langkah harus mencapai $0.8^{1/600} = 99.963\%$. ¦ **For 80%.** Every step must reach $0.8^{1/600} = 99.963\%$.
. **Artinya.** Langkah yang terdengar bagus, 99%, sama sekali tidak cukup. ¦ **What it means.** A step that sounds good, 99%, is nowhere near enough.
}
& fb-hasil Hasil produksi terhadap luas chip, untuk cacat yang acak dan yang berkelompok. Geser rapat cacatnya. ¦ Yield against chip area, for random and for clustered defects. Slide the defect density.
# Ruang bersih ¦ The cleanroom
. Cacat berukuran 20 nm sudah bisa memutus sebuah kawat di chip modern. Sebutir debu rumah biasa ribuan kali lebih besar. Karena itu chip dibuat di **ruang bersih**, yang udaranya disaring terus-menerus. ¦ A 20 nm defect can already cut a wire on a modern chip. An ordinary speck of house dust is thousands of times larger. Chips are therefore made in a **cleanroom**, whose air is filtered all the time.
. Manusia adalah sumber debu yang besar, karena kulit dan pakaian terus melepaskan partikel. Pekerja di ruang bersih memakai pakaian yang menutup seluruh tubuh. Di pabrik modern wafernya bahkan berpindah di dalam kotak tertutup, dibawa oleh robot. ¦ People are a large source of dust, because skin and clothes keep shedding particles. Workers in a cleanroom wear suits that cover the whole body. In modern factories the wafers even travel in closed boxes carried by robots.
# Ringkasan ¦ Summary
| Situasi ¦ Situation | Hasil produksi ¦ Yield |
| Cacat acak ¦ Random defects | $e^{-AD}$ |
| Cacat berkelompok ¦ Clustered defects | $\left(1+\frac{A\bar D}\alpha\right)^{-\alpha}$ |
| $n$ langkah dengan hasil $y$ ¦ $n$ steps of yield $y$ | $y^n$ |
| Chiplet yang diuji dahulu ¦ Chiplets tested first | hasil satu chiplet kecil ¦ the yield of one small chiplet |
# Tantangan ¦ Challenges
{ **Ukuran chiplet yang terbaik.** Setiap chiplet dengan luas berguna $A$ memerlukan luas tambahan $a$ untuk sambungannya. Buktikan bahwa biaya silikon per luas yang berguna paling kecil kalau $A(A+a) = \frac aD$. Hitung untuk $a = 0.1$ cm² dan $D = 0.1$ /cm². ¦ **The best size of a chiplet.** Every chiplet of useful area $A$ needs an extra area $a$ for its connections. Prove that the cost of silicon per useful area is least when $A(A+a) = \frac aD$. Evaluate it for $a = 0.1$ cm² and $D = 0.1$ /cm².
. **Langkah 1: biayanya.** Luas silikon untuk satu chiplet yang bekerja adalah $(A+a)e^{(A+a)D}$. Per luas berguna biayanya sebanding dengan $\frac{A+a}{A}e^{(A+a)D}$. ¦ **Step 1: the cost.** The silicon area per working chiplet is $(A+a)e^{(A+a)D}$. Per useful area the cost goes as $\frac{A+a}{A}e^{(A+a)D}$.
. **Langkah 2: minimumnya.** Turunan logaritmanya harus nol: $\frac{1}{A+a} - \frac1A + D = 0$, yaitu $\frac{a}{A(A+a)} = D$. $\blacksquare$ ¦ **Step 2: the minimum.** The derivative of its logarithm must vanish: $\frac{1}{A+a} - \frac1A + D = 0$, that is $\frac{a}{A(A+a)} = D$. $\blacksquare$
. **Langkah 3: angkanya.** $A^2 + 0.1A - 1 = 0$ memberi 0.95 cm², dengan biaya relatif 1.23. Untuk satu chip berluas berguna 8 cm² biayanya 2.28. ¦ **Step 3: the numbers.** $A^2 + 0.1A - 1 = 0$ gives 0.95 cm², at a relative cost of 1.23. For a single chip with 8 cm² of useful area the cost is 2.28.
}
{ **Baris cadangan.** Sebuah memori punya rata-rata $m$ cacat, yang jumlahnya mengikuti distribusi Poisson. Setiap cacat merusak satu baris, dan memori itu bisa mengganti sampai $s$ baris dengan baris cadangan. Berapa hasilnya untuk $m = 1$ dan $s = 2$? Mengapa memori bisa dibuat dengan proses yang belum matang lebih mudah daripada prosesor? ¦ **Spare rows.** A memory has $m$ defects on average, whose number follows a Poisson distribution. Each defect ruins one row, and the memory can replace up to $s$ rows by spare ones. What is the yield for $m = 1$ and $s = 2$? Why can a memory be made on an immature process more easily than a processor?
. **Langkah 1.** Memori itu bekerja kalau cacatnya 0, 1, atau 2: $\sum_{k=0}^2\frac{m^ke^{-m}}{k!} = 2.5e^{-1} = 92\%$. Tanpa cadangan hanya $e^{-1}=37\%$. ¦ **Step 1.** The memory works if it has 0, 1 or 2 defects: $\sum_{k=0}^2\frac{m^ke^{-m}}{k!} = 2.5e^{-1} = 92\%$. Without spares it is only $e^{-1}=37\%$.
. **Artinya.** Memori tersusun teratur, sehingga satu baris cadangan bisa menggantikan baris mana pun. Di prosesor setiap bagian berbeda, dan yang bisa dimatikan biasanya hanya satu inti penuh. ¦ **What it means.** A memory is regular, so one spare row can replace any row. In a processor every part is different, and usually only a whole core can be switched off.
}
{ **Debu yang jatuh.** Ruang bersih kelas ISO 5 boleh berisi 3520 partikel berukuran 0.5 µm per m³. Partikel kecil jatuh dengan kecepatan tetap $v = \frac{2r^2\rho g}{9\eta}$ (hukum Stokes), dengan jari-jari $r$, rapat massa $\rho=2000$ kg/m³, dan viskositas udara $\eta=1.8\cdot10^{-5}$ Pa·s. Berapa yang jatuh di wafer 300 mm yang terbuka selama satu jam? ¦ **Falling dust.** A cleanroom of class ISO 5 may contain 3520 particles of size 0.5 µm per m³. A small particle falls at a constant velocity $v = \frac{2r^2\rho g}{9\eta}$ (Stokes' law), with radius $r$, density $\rho=2000$ kg/m³ and viscosity of air $\eta=1.8\cdot10^{-5}$ Pa·s. How many land on an open 300 mm wafer in one hour?
. **Langkah 1: kecepatannya.** Dengan $r=0.25$ µm, $v = 1.5\cdot10^{-5}$ m/s. ¦ **Step 1: the velocity.** With $r=0.25$ µm, $v = 1.5\cdot10^{-5}$ m/s.
. **Langkah 2: jumlahnya.** Luas wafernya 0.0707 m². $3520\cdot0.0707\cdot1.5\cdot10^{-5}\cdot3600 = 13.5$. ¦ **Step 2: the number.** The area of the wafer is 0.0707 m². $3520\cdot0.0707\cdot1.5\cdot10^{-5}\cdot3600 = 13.5$.
. **Artinya.** Sekitar tiga belas cacat per wafer setiap jam terlalu banyak. Karena itu wafer tidak pernah dibiarkan terbuka di ruangan. ¦ **What it means.** About thirteen defects per wafer every hour is too many. This is why wafers are never left open in the room.
}
? Hasil Poisson sebuah chip 60%. Berapa hasilnya kalau luasnya digandakan? ¦ The Poisson yield of a chip is 60%. What is the yield if its area is doubled?
+ 36%
- 30%
- 60%
- 20%
^ $e^{-2AD}=\left(e^{-AD}\right)^2=0.6^2$.
? Rata-rata $\bar D$ dua pabrik sama, tetapi di pabrik kedua cacatnya berkelompok. Bagaimana hasil pabrik kedua? ¦ Two factories have the same mean $\bar D$, but in the second the defects cluster. How does the yield of the second compare?
+ Lebih tinggi ¦ It is higher
- Lebih rendah ¦ It is lower
- Sama ¦ It is the same
- Nol ¦ It is zero
^ Menurut ketaksamaan Jensen, variasi $D$ tidak pernah menurunkan hasilnya. ¦ By Jensen's inequality a variation of $D$ never lowers the yield.
? Sebuah chip punya $A\bar D = 1$ dan $\alpha = 1$. Berapa hasilnya? ¦ A chip has $A\bar D = 1$ and $\alpha = 1$. What is its yield?
+ 50%
- 37%
- 100%
- 25%
^ $\left(1+1\right)^{-1}$.
? Dari mana terutama keuntungan chiplet berasal? ¦ Where does the gain of chiplets mainly come from?
+ Setiap potong diuji sebelum dirakit ¦ Each piece is tested before assembly
- Transistornya lebih sedikit ¦ There are fewer transistors
- Rapat cacatnya lebih rendah di chip kecil ¦ The defect density is lower on small chips
- Kawatnya lebih pendek ¦ The wires are shorter
^ Rapat cacatnya sama. Yang berubah adalah seberapa banyak silikon baik yang ikut dibuang. ¦ The defect density is the same. What changes is how much good silicon is thrown away with the bad.
? Sebuah proses dengan 100 langkah punya hasil akhir 90%. Berapa rata-rata hasil setiap langkah? ¦ A process of 100 steps has a final yield of 90%. What is the mean yield of each step?
+ 99.89%
- 99%
- 90%
- 99.99%
^ $0.9^{1/100}$.
? Mengapa wafer yang lebih besar menurunkan biaya per chip? ¦ Why does a larger wafer lower the cost per chip?
+ Karena satu langkah mengerjakan lebih banyak chip ¦ Because one step works on more chips
- Karena cacat per cm²-nya lebih sedikit ¦ Because it has fewer defects per cm²
- Karena silikonnya lebih murni ¦ Because its silicon is purer
- Karena transistornya lebih kecil ¦ Because its transistors are smaller
^ Biayanya kira-kira bergantung pada banyaknya langkah, bukan pada luasnya. ¦ The cost depends roughly on the number of steps, not on the area.
`),

lesson('fb-oksida', 'fb-panas', 'Oksidasi ¦ Oxidation', 'Bab ini menjelaskan bagaimana lapisan isolator SiO₂ tumbuh di permukaan silikon, dan menurunkan rumus untuk tebalnya setelah waktu tertentu. ¦ This chapter explains how a layer of the insulator SiO₂ grows on a silicon surface, and derives a formula for its thickness after a given time.', String.raw`
. Hampir setiap transistor memerlukan isolator di antara gerbang dan salurannya. Silikon bisa membuat isolatornya sendiri. Kalau dipanaskan sampai sekitar 1000 °C di dalam oksigen, permukaannya berubah menjadi silikon dioksida, SiO₂, bahan yang sama dengan kaca kuarsa. ¦ Almost every transistor needs an insulator between its gate and its channel. Silicon can make its own. Heated to about 1000 °C in oxygen, its surface turns into silicon dioxide, SiO₂, the same material as quartz glass.
. Lapisan ini rapat, melekat kuat, dan hampir tidak punya cacat di batasnya dengan silikon. Germanium, bahan transistor yang pertama, tidak punya oksida yang sebaik itu. Itulah salah satu alasan utama industri memilih silikon. ¦ This layer is dense, sticks firmly, and has almost no defects at its interface with the silicon. Germanium, the material of the first transistors, has no oxide as good. That is one of the main reasons why industry chose silicon.
: Oksidasi termal ¦ Thermal oxidation :: menumbuhkan SiO₂ dengan memanaskan silikon di dalam gas yang mengandung oksigen. ¦ growing SiO₂ by heating silicon in a gas that contains oxygen.
: Oksidan ¦ Oxidant :: molekul yang membawa oksigennya. Oksidasi **kering** memakai O₂, oksidasi **basah** memakai uap air H₂O. ¦ the molecule that brings the oxygen. **Dry** oxidation uses O₂, **wet** oxidation uses steam, H₂O.
# Model Deal-Grove ¦ The Deal-Grove model
. Bayangkan oksidanya sudah setebal $x$. Molekul oksidan berikutnya harus melewati tiga tahap: masuk dari gas ke permukaan oksida, berdifusi menembus oksida itu, lalu bereaksi dengan silikon di bawahnya. Reaksinya terjadi di batas silikon, sehingga batas itu bergerak **ke dalam**. Makin tebal oksidanya, makin jauh perjalanannya, dan makin lambat pertumbuhannya. ¦ Imagine an oxide that is already $x$ thick. The next oxidant molecule has to pass three stages: enter the oxide surface from the gas, diffuse through the oxide, and react with the silicon beneath. The reaction happens at the silicon interface, so that interface moves **inwards**. The thicker the oxide, the longer the journey, and the slower the growth.
. Kita memakai lambang berikut. $C^*$ konsentrasi oksidan yang setimbang dengan gasnya, $C_0$ dan $C_i$ konsentrasi di permukaan luar dan di batas silikon, $D$ koefisien difusi di oksida, $h$ koefisien perpindahan dari gas, $k_s$ tetapan laju reaksi, dan $N$ banyaknya molekul oksidan yang diperlukan untuk satu satuan volume oksida. ¦ We use the following symbols. $C^*$ is the oxidant concentration in equilibrium with the gas, $C_0$ and $C_i$ are the concentrations at the outer surface and at the silicon interface, $D$ is the diffusion coefficient in the oxide, $h$ the transfer coefficient from the gas, $k_s$ the reaction rate constant, and $N$ the number of oxidant molecules needed for one unit volume of oxide.
{! Tebal oksida memenuhi $x^2 + Ax = B(t+\tau)$, dengan $A = 2D\left(\frac1{k_s}+\frac1h\right)$, $B = \frac{2DC^*}{N}$, dan $\tau$ waktu yang mewakili oksida yang sudah ada di awal. ¦ The oxide thickness obeys $x^2 + Ax = B(t+\tau)$, with $A = 2D\left(\frac1{k_s}+\frac1h\right)$, $B = \frac{2DC^*}{N}$, and $\tau$ a time that represents the oxide present at the start.
. **Asumsi:** difusinya jauh lebih cepat daripada pertumbuhan oksida, sehingga aliran oksidannya sama di setiap tahap. Laju reaksinya sebanding dengan $C_i$, dan oksidannya tidak bermuatan. ¦ **Assumption:** diffusion is much faster than the growth of the oxide, so the flow of oxidant is the same at every stage. The reaction rate is proportional to $C_i$, and the oxidant carries no charge.
. **Langkah 1: tiga aliran yang sama.** Dari gas $F = h(C^*-C_0)$. Lewat oksida, menurut hukum Fick, $F = D\frac{C_0-C_i}x$. Di reaksi $F = k_sC_i$. ¦ **Step 1: three equal flows.** From the gas, $F = h(C^*-C_0)$. Through the oxide, by Fick's law, $F = D\frac{C_0-C_i}x$. In the reaction, $F = k_sC_i$.
. **Langkah 2: jumlahkan hambatannya.** Setiap aliran berbentuk selisih konsentrasi dibagi sebuah hambatan, persis seperti tiga resistor seri. Jadi ¦ **Step 2: add the resistances.** Each flow is a concentration difference divided by a resistance, exactly like three resistors in series. So
= F = \frac{C^*}{\frac1h + \frac xD + \frac1{k_s}}, \qquad \frac{dx}{dt} = \frac FN = \frac{B}{A+2x}
. **Langkah 3: integralkan.** Tulis $(A+2x)dx = B\,dt$ dan integralkan dari tebal awal $x_0$. Hasilnya $x^2+Ax=Bt+x_0^2+Ax_0$, sehingga $\tau = \frac{x_0^2+Ax_0}B$. $\blacksquare$ ¦ **Step 3: integrate.** Write $(A+2x)dx = B\,dt$ and integrate from the initial thickness $x_0$. The result is $x^2+Ax=Bt+x_0^2+Ax_0$, so $\tau = \frac{x_0^2+Ax_0}B$. $\blacksquare$
. **Artinya.** Oksida yang tipis tumbuh dengan laju yang tetap, $x \approx \frac BAt$, karena reaksinya yang membatasi. Oksida yang tebal tumbuh sebagai $x \approx \sqrt{Bt}$, karena difusinya yang membatasi. ¦ **What it means.** A thin oxide grows at a constant rate, $x \approx \frac BAt$, because the reaction is the limit. A thick oxide grows as $x \approx \sqrt{Bt}$, because diffusion is the limit.
. **Batas berlakunya:** oksida kering di bawah sekitar 25 nm tumbuh lebih cepat daripada ramalan model ini. Karena itu tabel untuk oksigen kering memberi $\tau$ yang tidak nol, bahkan untuk permukaan yang bersih. ¦ **Where it stops:** dry oxide below about 25 nm grows faster than the model predicts. This is why tables for dry oxygen give a nonzero $\tau$ even for a clean surface.
}
. Tabel ini berisi nilai terukur pada 1000 °C dari makalah Deal dan Grove. Tanda (111) menyatakan arah potongan kristalnya. ¦ This table holds measured values at 1000 °C from Deal and Grove's paper. The mark (111) states the direction in which the crystal is cut.
| Oksidan, silikon (111) ¦ Oxidant, (111) silicon | $A$ (µm) | $B$ (µm²/jam ¦ µm²/h) | $\tau$ (jam ¦ h) |
| O₂ kering ¦ Dry O₂ | 0.165 | 0.0117 | 0.37 |
| Uap air ¦ Steam | 0.226 | 0.287 | 0 |
{= Berapa tebal oksida kering setelah 1 jam pada 1000 °C? Berapa lama untuk menumbuhkan 0.5 µm dengan uap air, dan dengan oksigen kering? ¦ How thick is a dry oxide after 1 hour at 1000 °C? How long does it take to grow 0.5 µm in steam, and in dry oxygen?
. **Satu jam kering.** $x^2 + 0.165x = 0.0117\cdot1.37$. Akar positifnya 0.069 µm, yaitu **69 nm**. ¦ **One hour dry.** $x^2 + 0.165x = 0.0117\cdot1.37$. The positive root is 0.069 µm, which is **69 nm**.
. **0.5 µm dengan uap air.** $\frac{0.25+0.113}{0.287} = 1.26$ jam. ¦ **0.5 µm in steam.** $\frac{0.25+0.113}{0.287} = 1.26$ hours.
. **0.5 µm dengan oksigen kering.** $\frac{0.25+0.0825}{0.0117} - 0.37 = 28$ jam. ¦ **0.5 µm in dry oxygen.** $\frac{0.25+0.0825}{0.0117} - 0.37 = 28$ hours.
. **Artinya.** Air sekitar 600 kali lebih mudah larut di oksida daripada O₂, sehingga alirannya jauh lebih besar. Oksida yang tebal ditumbuhkan dengan uap air. Oksida tipis yang mutunya penting ditumbuhkan dengan oksigen kering. ¦ **What it means.** Water dissolves about 600 times better in oxide than O₂, so its flow is far larger. Thick oxides are grown in steam. Thin oxides whose quality matters are grown in dry oxygen.
}
& fb-oksida Tebal oksida terhadap waktu, kering dan basah. Geser suhunya. ¦ Oxide thickness against time, dry and wet. Slide the temperature.
# Silikon yang terpakai ¦ The silicon that is used up
. Oksigennya berasal dari luar, tetapi silikonnya berasal dari wafer itu sendiri. Berapa banyak yang terpakai? ¦ The oxygen comes from outside, but the silicon comes from the wafer itself. How much of it is used up?
{! Oksida termal setebal $x$ memakai silikon setebal $0.44x$. ¦ A thermal oxide of thickness $x$ uses up $0.44x$ of silicon.
. **Asumsi:** tidak ada atom silikon yang hilang, dan oksidanya hanya mengembang ke atas. ¦ **Assumption:** no silicon atom is lost, and the oxide expands only upwards.
. **Langkah 1: rapat atomnya.** Silikon berisi $5.0\cdot10^{22}$ atom silikon per cm³. Oksida hanya berisi $2.2\cdot10^{22}$ atom silikon per cm³. ¦ **Step 1: the atomic densities.** Silicon holds $5.0\cdot10^{22}$ silicon atoms per cm³. Oxide holds only $2.2\cdot10^{22}$ silicon atoms per cm³.
. **Langkah 2: samakan jumlahnya per luas.** Kalau silikon setebal $s$ terpakai, $5.0\,s = 2.2\,x$. $\blacksquare$ ¦ **Step 2: equate the numbers per area.** If a thickness $s$ of silicon is used up, $5.0\,s = 2.2\,x$. $\blacksquare$
. **Artinya.** Volumenya membesar 2.27 kali saat silikon berubah menjadi oksida. Permukaan atas oksidanya naik $0.56x$ dari permukaan semula, dan batas bawahnya turun $0.44x$. ¦ **What it means.** The volume grows 2.27 times as silicon turns into oxide. The top of the oxide rises $0.56x$ above the original surface, and its bottom sinks $0.44x$ below it.
. **Batas berlakunya:** di sudut sebuah lubang oksidanya tidak bebas mengembang. Tekanannya memperlambat pertumbuhan, sehingga oksidanya lebih tipis di sana. Oksida yang diendapkan dengan [CVD](#/electronics/lessons/fb-cvd) tidak memakai silikon wafer sama sekali. ¦ **Where it stops:** in the corner of a trench the oxide is not free to expand. The pressure slows the growth, so the oxide is thinner there. Oxide deposited by [CVD](#/electronics/lessons/fb-cvd) uses no silicon from the wafer at all.
}
{= Berapa silikon yang terpakai di bawah 0.5 µm oksida? Setinggi apa undakan yang tersisa kalau hanya sebagian wafer dioksidasi, lalu oksidanya dilarutkan? ¦ How much silicon is used up under 0.5 µm of oxide? How high is the step that remains if only part of the wafer is oxidised and the oxide is then dissolved?
. **Hitungannya.** $0.44\cdot0.5=0.22$ µm, dan undakannya sama tinggi, 0.22 µm. ¦ **The calculation.** $0.44\cdot0.5=0.22$ µm, and the step has the same height, 0.22 µm.
. **Artinya.** Undakan seperti ini terlihat di mikroskop dan bisa dipakai sebagai tanda untuk menyejajarkan pola berikutnya. ¦ **What it means.** Such a step can be seen in a microscope and can serve as a mark for aligning the next pattern.
}
# Ringkasan ¦ Summary
| Keadaan ¦ Case | Tebal oksida ¦ Oxide thickness |
| Umum ¦ In general | $x^2+Ax=B(t+\tau)$ |
| Tipis, dibatasi reaksi ¦ Thin, limited by the reaction | $x\approx\frac BAt$ |
| Tebal, dibatasi difusi ¦ Thick, limited by diffusion | $x\approx\sqrt{Bt}$ |
| Silikon yang terpakai ¦ Silicon used up | $0.44x$ |
# Tantangan ¦ Challenges
{ **Daerah yang tebal tumbuh lebih lambat.** Sebagian wafer sudah punya oksida 0.5 µm, sisanya bersih. Keduanya dimasukkan ke uap air pada 1000 °C sampai bagian yang bersih punya 0.3 µm. Berapa tebal bagian yang lain sekarang? Buktikan bahwa selisih $x^2 + Ax$ di kedua bagian itu tidak pernah berubah. ¦ **Thick regions grow more slowly.** Part of a wafer already carries 0.5 µm of oxide, the rest is bare. Both go into steam at 1000 °C until the bare part has 0.3 µm. How thick is the other part now? Prove that the difference in $x^2 + Ax$ between the two parts never changes.
. **Langkah 1.** Dari $\frac{dx}{dt}=\frac B{A+2x}$, $\frac{d}{dt}(x^2+Ax) = B$ untuk kedua bagian. Selisihnya karena itu tetap. $\blacksquare$ ¦ **Step 1.** From $\frac{dx}{dt}=\frac B{A+2x}$, $\frac{d}{dt}(x^2+Ax) = B$ for both parts. So the difference is constant. $\blacksquare$
. **Langkah 2: angkanya.** Bagian yang bersih mencapai $0.09+0.0678 = 0.1578$ µm². Bagian yang tebal mulai dari 0.363 dan mencapai $0.363+0.1578 = 0.5208$ µm², sehingga $x = 0.617$ µm. ¦ **Step 2: the numbers.** The bare part gets to $0.09+0.0678 = 0.1578$ µm². The thick part starts at 0.363 and gets to $0.363+0.1578 = 0.5208$ µm², so $x = 0.617$ µm.
. **Artinya.** Beda tebalnya menyusut dari 0.5 µm menjadi 0.32 µm. ¦ **What it means.** The difference in thickness has shrunk from 0.5 µm to 0.32 µm.
}
{ **Energi aktivasi.** Laju proses yang dipicu panas sebanding dengan $e^{-E_a/kT}$, dengan $E_a$ energi aktivasinya. Hasil ukur untuk $\frac BA$ adalah 2.0 eV, baik kering maupun basah. Untuk $B$ hasilnya 1.23 eV (kering) dan 0.78 eV (uap air). Jelaskan mengapa yang pertama sama untuk kedua oksidan, dan yang kedua tidak. ¦ **Activation energies.** The rate of a process driven by heat goes as $e^{-E_a/kT}$, with $E_a$ its activation energy. Measurements of $\frac BA$ give 2.0 eV, both dry and wet. For $B$ they give 1.23 eV (dry) and 0.78 eV (steam). Explain why the first is the same for both oxidants, and the second is not.
. **Langkah 1: arti $\frac BA$.** Untuk $h$ yang besar $\frac BA = \frac{C^*k_s}N$, jadi yang menentukan adalah laju reaksinya. Reaksi itu harus memutus ikatan Si-Si, yang memerlukan 1.83 eV, apa pun oksidannya. ¦ **Step 1: the meaning of $\frac BA$.** For large $h$, $\frac BA = \frac{C^*k_s}N$, so the reaction rate decides. That reaction has to break Si-Si bonds, which takes 1.83 eV whatever the oxidant.
. **Langkah 2: arti $B$.** $B$ sebanding dengan $D$. Difusi di kaca memang berbeda: 1.17 eV untuk O₂ dan 0.80 eV untuk H₂O. ¦ **Step 2: the meaning of $B$.** $B$ is proportional to $D$. Diffusion in glass really differs: 1.17 eV for O₂ and 0.80 eV for H₂O.
. **Artinya.** Kecocokan dengan angka yang diukur secara terpisah ini adalah salah satu bukti terkuat bahwa modelnya benar. ¦ **What it means.** This match with separately measured numbers is some of the strongest evidence that the model is right.
}
{ **Warna oksida.** Oksida tipis terlihat berwarna karena cahaya yang dipantulkan permukaan atas dan permukaan bawahnya berinterferensi. Buktikan bahwa keadaan yang sama untuk panjang gelombang $\lambda$ berulang setiap tambahan tebal $\frac{\lambda}{2n}$, dengan $n$ indeks bias oksida. Hitung untuk 550 nm dan $n = 1.46$. Mengapa warna saja tidak cukup untuk mengukur tebalnya? ¦ **The colour of oxide.** A thin oxide looks coloured because light reflected at its top and bottom surfaces interferes. Prove that the same condition for a wavelength $\lambda$ returns with every additional thickness $\frac{\lambda}{2n}$, with $n$ the refractive index of the oxide. Evaluate it for 550 nm and $n = 1.46$. Why is colour alone not enough to measure the thickness?
. **Langkah 1.** Cahaya yang masuk dan kembali menempuh lintasan optik $2nx$ lebih jauh. Interferensinya sama lagi kalau lintasan ini bertambah tepat $\lambda$. $\blacksquare$ ¦ **Step 1.** Light that goes in and back travels an extra optical path $2nx$. The interference is the same again when this path grows by exactly $\lambda$. $\blacksquare$
. **Langkah 2: angkanya.** $\frac{550}{2.92}=188$ nm. ¦ **Step 2: the number.** $\frac{550}{2.92}=188$ nm.
. **Artinya.** Warna yang mirip muncul di beberapa ketebalan, misalnya biru di sekitar 100 nm dan 290 nm. Kita harus tahu dulu kira-kira tebalnya. ¦ **What it means.** Similar colours appear at several thicknesses, for example blue near 100 nm and 290 nm. We must first know roughly how thick the layer is.
}
? Sebuah oksida yang sudah tebal harus dibuat dua kali lebih tebal. Kira-kira berapa kali waktu totalnya? ¦ An oxide that is already thick must be made twice as thick. By about what factor does the total time grow?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- $\sqrt2$ kali ¦ $\sqrt2$ times
- 8 kali ¦ 8 times
^ Oksida yang tebal tumbuh sebagai $x \propto \sqrt t$. ¦ A thick oxide grows as $x \propto \sqrt t$.
? Apa yang membatasi pertumbuhan oksida yang sangat tipis? ¦ What limits the growth of a very thin oxide?
+ Reaksi di permukaan silikon ¦ The reaction at the silicon surface
- Difusi lewat oksida ¦ Diffusion through the oxide
- Pasokan atom silikon ¦ The supply of silicon atoms
- Tekanan mekanik ¦ Mechanical stress
^ Hambatan difusinya $\frac xD$ masih kecil. ¦ The diffusion resistance $\frac xD$ is still small.
? Tekanan uap air dinaikkan 10 kali. Apa yang terjadi pada $B$? ¦ The pressure of the steam is raised 10 times. What happens to $B$?
+ Menjadi 10 kali ¦ It becomes 10 times larger
- Tetap ¦ It is unchanged
- Menjadi $\sqrt{10}$ kali ¦ It becomes $\sqrt{10}$ times larger
- Menjadi 100 kali ¦ It becomes 100 times larger
^ $B$ sebanding dengan $C^*$, yang sebanding dengan tekanannya (hukum Henry). $A$ tidak berubah. ¦ $B$ is proportional to $C^*$, which is proportional to the pressure (Henry's law). $A$ does not change.
? Bagaimana sebaiknya oksida gerbang setebal 10 nm ditumbuhkan? ¦ How is a 10 nm gate oxide best grown?
+ Kering, secara pelan ¦ Dry and slowly
- Basah, secara cepat ¦ Wet and fast
- Basah pada tekanan tinggi ¦ Wet at high pressure
- Pada suhu ruang ¦ At room temperature
^ Mutu lapisan dan ketelitian tebalnya lebih penting daripada kecepatannya. ¦ The quality of the layer and the control of its thickness matter more than speed.
? Oksida setebal 100 nm ditumbuhkan. Berapa tinggi permukaan atasnya di atas permukaan silikon semula? ¦ An oxide 100 nm thick is grown. How far does its top lie above the original silicon surface?
+ 56 nm
- 100 nm
- 44 nm
- 0
^ 44 nm berada di bawah permukaan semula, dan $100 - 44=56$. ¦ 44 nm lie below the original surface, and $100 - 44=56$.
? Apa arti $\tau$ di persamaan Deal-Grove? ¦ What does $\tau$ mean in the Deal-Grove equation?
+ Waktu yang mewakili oksida yang sudah ada di awal ¦ The time that represents the oxide already present at the start
- Waktu untuk memanaskan tungkunya ¦ The time needed to heat the furnace
- Umur pakai oksidanya ¦ The lifetime of the oxide
- Waktu pendinginannya ¦ The cooling time
^ $\tau$ adalah waktu yang diperlukan untuk menumbuhkan oksida awal itu menurut modelnya. ¦ $\tau$ is the time the model would need to grow that initial oxide.
`),

lesson('fb-difusi', 'fb-panas', 'Difusi ¦ Diffusion', 'Bab ini menjelaskan bagaimana atom dopan menyebar di silikon panas, dan menurunkan dua profil konsentrasi yang paling sering dipakai. ¦ This chapter explains how dopant atoms spread in hot silicon, and derives the two concentration profiles used most often.', String.raw`
. [Doping](#/electronics/lessons/dv-doping) mengubah silikon menjadi tipe n atau tipe p. Bagaimana atom dopannya masuk ke dalam kristal yang padat? Pada suhu sekitar 1000 °C sebagian kecil tempat di kristalnya kosong, dan atom-atom sesekali melompat ke tempat kosong di sebelahnya. Kalau dopannya diletakkan di permukaan, lompatan acak itu membawanya pelan-pelan ke dalam. ¦ [Doping](#/electronics/lessons/dv-doping) turns silicon into n-type or p-type. How do the dopant atoms get into a solid crystal? At around 1000 °C a small fraction of the sites in the crystal is empty, and atoms sometimes hop into an empty site next to them. If dopants are placed on the surface, these random hops slowly carry them inwards.
: Difusi ¦ Diffusion :: penyebaran partikel dari tempat yang konsentrasinya tinggi ke yang rendah karena gerak acak. ¦ the spreading of particles from high to low concentration through random motion.
: Koefisien difusi $D$ ¦ Diffusion coefficient $D$ :: ukuran seberapa cepat penyebaran itu, dalam cm²/s. ¦ a measure of how fast this spreading is, in cm²/s.
: Sambungan ¦ Junction :: kedalaman $x_j$ tempat konsentrasi dopan yang masuk sama dengan doping wafernya yang berlawanan jenis. Di sanalah tipe p bertemu tipe n. ¦ the depth $x_j$ at which the concentration of the incoming dopant equals the opposite doping of the wafer. There p-type meets n-type.
. Rata-rata atom-atom itu mengikuti hukum Fick, $\frac{\partial C}{\partial t} = D\frac{\partial^2C}{\partial x^2}$, dengan $C(x,t)$ konsentrasi di kedalaman $x$. Persamaan yang sama berlaku untuk panas di sebuah batang logam. ¦ On average the atoms obey Fick's law, $\frac{\partial C}{\partial t} = D\frac{\partial^2C}{\partial x^2}$, with $C(x,t)$ the concentration at depth $x$. The same equation holds for heat in a metal bar.
. $D$ sangat bergantung pada suhu: $D = D_0e^{-E_a/kT}$. Untuk boron $D_0 = 1.0$ cm²/s dan $E_a = 3.5$ eV. Hasilnya $3.8\cdot10^{-15}$ cm²/s pada 950 °C dan $1.43\cdot10^{-13}$ cm²/s pada 1100 °C. Suhu mutlak yang meleset satu persen sudah mengubah $D$ sekitar sepertiganya, sehingga suhu tungkunya harus dijaga dengan sangat teliti. ¦ $D$ depends strongly on temperature: $D = D_0e^{-E_a/kT}$. For boron $D_0 = 1.0$ cm²/s and $E_a = 3.5$ eV. This gives $3.8\cdot10^{-15}$ cm²/s at 950 °C and $1.43\cdot10^{-13}$ cm²/s at 1100 °C. An error of one percent in the absolute temperature already changes $D$ by about a third, so the temperature of the furnace must be controlled very precisely.
# Langkah pertama: sumber yang tetap ¦ The first step: a constant source
. Difusi biasanya dilakukan dalam dua langkah. Di langkah pertama, **predeposisi**, gas yang mengandung dopan menjaga konsentrasi di permukaan tetap $C_s$. Jumlah atom yang masuk per luas disebut **dosis** $Q$. ¦ Diffusion is usually done in two steps. In the first, the **predeposition**, a gas containing the dopant keeps the concentration at the surface constant at $C_s$. The number of atoms that enter per area is called the **dose** $Q$.
{! Kalau permukaannya dijaga di $C_s$, $C = C_s\,\text{erfc}\frac{x}{2\sqrt{Dt}}$, dan dosis yang masuk $Q = \frac{2C_s\sqrt{Dt}}{\sqrt\pi}$. Di sini $\text{erfc}(u)=\frac2{\sqrt\pi}\int_u^\infty e^{-s^2}ds$ adalah fungsi galat komplementer. ¦ If the surface is held at $C_s$, $C = C_s\,\text{erfc}\frac{x}{2\sqrt{Dt}}$, and the dose that enters is $Q = \frac{2C_s\sqrt{Dt}}{\sqrt\pi}$. Here $\text{erfc}(u)=\frac2{\sqrt\pi}\int_u^\infty e^{-s^2}ds$ is the complementary error function.
. **Asumsi:** $D$ tidak bergantung pada $C$, wafernya jauh lebih tebal daripada $\sqrt{Dt}$, dan awalnya tidak ada dopan di dalamnya. ¦ **Assumption:** $D$ does not depend on $C$, the wafer is much thicker than $\sqrt{Dt}$, and it contains none of the dopant at the start.
. **Langkah 1: satu variabel saja.** Satu-satunya panjang di soal ini adalah $\sqrt{Dt}$. Jadi $C$ hanya bisa bergantung pada $u = \frac{x}{2\sqrt{Dt}}$, dan kita tulis $C = g(u)$. ¦ **Step 1: only one variable.** The only length in this problem is $\sqrt{Dt}$. So $C$ can depend only on $u = \frac{x}{2\sqrt{Dt}}$, and we write $C = g(u)$.
. **Langkah 2: masukkan ke hukum Fick.** $-\frac{u}{2t}g' = \frac{D}{4Dt}g''$, yaitu $g'' = -2ug'$. Jadi $g'$ sebanding dengan $e^{-u^2}$. Syarat $g(0) = C_s$ dan $g(\infty) = 0$ memberi $g=C_s\,\text{erfc}(u)$. ¦ **Step 2: insert it in Fick's law.** $-\frac{u}{2t}g' = \frac{D}{4Dt}g''$, that is $g'' = -2ug'$. So $g'$ is proportional to $e^{-u^2}$. The conditions $g(0) = C_s$ and $g(\infty) = 0$ give $g=C_s\,\text{erfc}(u)$.
. **Langkah 3: dosisnya.** $Q = \int_0^\infty C\,dx = 2\sqrt{Dt}\,C_s\int_0^\infty\text{erfc}(u)du = \frac{2\sqrt{Dt}}{\sqrt\pi}C_s$, karena $\int_0^\infty\text{erfc}(u)du=\frac1{\sqrt\pi}$. $\blacksquare$ ¦ **Step 3: the dose.** $Q = \int_0^\infty C\,dx = 2\sqrt{Dt}\,C_s\int_0^\infty\text{erfc}(u)du = \frac{2\sqrt{Dt}}{\sqrt\pi}C_s$, since $\int_0^\infty\text{erfc}(u)du=\frac1{\sqrt\pi}$. $\blacksquare$
. **Artinya.** $\sqrt{Dt}$ adalah jarak khas yang dicapai dopannya. Untuk menggandakannya diperlukan waktu empat kali lebih lama. ¦ **What it means.** $\sqrt{Dt}$ is the typical distance the dopant reaches. To double it takes four times as long.
. **Batas berlakunya:** kalau konsentrasinya melebihi konsentrasi pembawa intrinsik pada suhu itu, sekitar $10^{19}$ /cm³ pada 1000 °C, $D$ naik dengan $C$. Profilnya lalu lebih mirip kotak. ¦ **Where it stops:** if the concentration exceeds the intrinsic carrier density at that temperature, about $10^{19}$ /cm³ at 1000 °C, $D$ rises with $C$. The profile then looks more like a box.
}
# Langkah kedua: dosis yang tetap ¦ The second step: a constant dose
. Di langkah kedua, **pendorongan** (drive-in), sumbernya ditutup dan wafernya dipanaskan lagi. Tidak ada atom baru yang masuk. Atom yang sudah ada hanya menyebar lebih dalam. ¦ In the second step, the **drive-in**, the source is sealed off and the wafer is heated again. No new atoms enter. Those already there only spread deeper.
{! Kalau dosis $Q$ di permukaan disebarkan tanpa atom yang masuk atau keluar, $C = \frac{Q}{\sqrt{\pi Dt}}e^{-x^2/4Dt}$. ¦ If a dose $Q$ at the surface spreads with no atoms entering or leaving, $C = \frac{Q}{\sqrt{\pi Dt}}e^{-x^2/4Dt}$.
. **Asumsi:** dosis awalnya berada di lapisan yang jauh lebih tipis daripada $\sqrt{Dt}$, dan tidak ada yang keluar lewat permukaan. ¦ **Assumption:** the initial dose lies in a layer much thinner than $\sqrt{Dt}$, and nothing leaves through the surface.
. **Langkah 1: sebuah penyelesaian.** Fungsi Gauss $\frac{M}{\sqrt{4\pi Dt}}e^{-x^2/4Dt}$ memenuhi hukum Fick, seperti bisa diperiksa dengan menurunkannya. Luas totalnya $M$. ¦ **Step 1: a solution.** The Gaussian $\frac{M}{\sqrt{4\pi Dt}}e^{-x^2/4Dt}$ satisfies Fick's law, as differentiation shows. Its total area is $M$.
. **Langkah 2: syarat di permukaan.** Tidak ada aliran lewat permukaan berarti $\frac{\partial C}{\partial x} = 0$ di $x=0$. Fungsi Gauss yang simetris memenuhinya. ¦ **Step 2: the condition at the surface.** No flow through the surface means $\frac{\partial C}{\partial x} = 0$ at $x=0$. The symmetric Gaussian satisfies this.
. **Langkah 3: dosisnya.** Hanya setengah fungsi itu yang berada di dalam silikon, sehingga $M = 2Q$. $\blacksquare$ ¦ **Step 3: the dose.** Only half of that function lies in the silicon, so $M = 2Q$. $\blacksquare$
. **Artinya.** Konsentrasi di permukaan turun sebagai $\frac1{\sqrt{Dt}}$, sedangkan profilnya makin dalam. ¦ **What it means.** The surface concentration falls as $\frac1{\sqrt{Dt}}$, while the profile gets deeper.
. **Batas berlakunya:** kalau oksida tumbuh pada waktu yang sama, sebagian boron berpindah ke oksida itu, sedangkan fosfor menumpuk di silikon. Gejala ini disebut segregasi. ¦ **Where it stops:** if an oxide grows at the same time, some boron moves into it, while phosphorus piles up in the silicon. This is called segregation.
}
{= Boron dimasukkan selama 30 menit pada 950 °C dengan $C_s = 1.8\cdot10^{20}$ /cm³, lalu didorong selama 2 jam pada 1100 °C. Berapa kedalaman sambungannya di wafer tipe n dengan $C_B=10^{16}$ /cm³? ¦ Boron is predeposited for 30 minutes at 950 °C with $C_s = 1.8\cdot10^{20}$ /cm³, then driven in for 2 hours at 1100 °C. How deep is the junction in an n-type wafer with $C_B=10^{16}$ /cm³?
. **Predeposisi.** $\sqrt{Dt} = 26$ nm, sehingga $Q = 5.3\cdot10^{14}$ /cm². ¦ **Predeposition.** $\sqrt{Dt} = 26$ nm, so $Q = 5.3\cdot10^{14}$ /cm².
. **Pendorongan.** $\sqrt{Dt} = 320$ nm. Ini jauh lebih besar daripada 26 nm, jadi rumus Gauss boleh dipakai. Konsentrasi permukaannya $C(0) = 9.3\cdot10^{18}$ /cm³. ¦ **Drive-in.** $\sqrt{Dt} = 320$ nm. This is far more than 26 nm, so the Gaussian formula may be used. The surface concentration is $C(0) = 9.3\cdot10^{18}$ /cm³.
. **Sambungannya.** Samakan $C(x_j)$ dengan $C_B$: ¦ **The junction.** Set $C(x_j)$ equal to $C_B$:
= x_j = 2\sqrt{Dt\ln\frac{C(0)}{C_B}} = 1.68\ \mu\text m
}
& fb-difusi Profil boron setelah pendorongan pada 1100 °C, dalam log₁₀ konsentrasi. Geser waktunya. ¦ The boron profile after a drive-in at 1100 °C, as log₁₀ of the concentration. Slide the time.
# Anggaran termal ¦ The thermal budget
. Setelah difusi masih ada banyak langkah lain, dan sebagian juga panas. Setiap kali wafernya dipanaskan, semua dopan yang sudah ada ikut menyebar lagi. ¦ Many other steps follow the diffusion, and some of them are hot too. Every time the wafer is heated, all dopants already inside spread further.
: Anggaran termal ¦ Thermal budget :: jumlah $\sum D_it_i$ dari semua langkah panas. Nilai ini menentukan seberapa jauh dopannya menyebar pada akhirnya. ¦ the sum $\sum D_it_i$ over all hot steps. It determines how far the dopant has spread in the end.
{= Wafer di contoh tadi masih melewati satu langkah 1 jam pada 1000 °C. Seberapa besar pengaruhnya? ¦ The wafer of the example goes through one more step of 1 hour at 1000 °C. How much does it matter?
. **Hitungannya.** $\sum D_it_i$ naik dari $1.027\cdot10^{-9}$ menjadi $1.077\cdot10^{-9}$ cm². Itu 5%, atau 2.4% untuk $\sqrt{Dt}$. ¦ **The calculation.** $\sum D_it_i$ rises from $1.027\cdot10^{-9}$ to $1.077\cdot10^{-9}$ cm². That is 5%, or 2.4% in $\sqrt{Dt}$.
. **Artinya.** Setiap langkah panas hanya bisa menambah, tidak pernah mengurangi. Karena itu langkah yang paling panas dikerjakan lebih dahulu, sebelum sambungan yang dangkal dibuat. ¦ **What it means.** Every hot step can only add, never subtract. This is why the hottest steps are done first, before shallow junctions are made.
}
# Ringkasan ¦ Summary
| Langkah ¦ Step | Profil ¦ Profile | Yang tetap ¦ What is constant |
| Predeposisi ¦ Predeposition | $C_s\,\text{erfc}\frac{x}{2\sqrt{Dt}}$ | konsentrasi permukaan $C_s$ ¦ surface concentration $C_s$ |
| Pendorongan ¦ Drive-in | $\frac{Q}{\sqrt{\pi Dt}}e^{-x^2/4Dt}$ | dosis $Q$ ¦ dose $Q$ |
| Beberapa langkah ¦ Several steps | ganti $Dt$ dengan $\sum D_it_i$ ¦ replace $Dt$ by $\sum D_it_i$ | |
# Tantangan ¦ Challenges
{ **Suhu yang berubah-ubah.** Buktikan bahwa untuk $D(t)$ yang berubah terhadap waktu, profilnya sama dengan untuk $D$ yang tetap, kalau $Dt$ diganti dengan $\int D\,dt$. ¦ **A changing temperature.** Prove that for a $D(t)$ that changes with time, the profile is the same as for a constant $D$, if $Dt$ is replaced by $\int D\,dt$.
. **Langkah 1: ganti variabel waktunya.** Ambil $s = \int_0^tD\,dt'$. Menurut aturan rantai $\frac{\partial C}{\partial t} = D\frac{\partial C}{\partial s}$. ¦ **Step 1: change the time variable.** Take $s = \int_0^tD\,dt'$. By the chain rule $\frac{\partial C}{\partial t} = D\frac{\partial C}{\partial s}$.
. **Langkah 2.** Hukum Fick menjadi $\frac{\partial C}{\partial s} = \frac{\partial^2C}{\partial x^2}$. $D$ hilang, sehingga penyelesaiannya hanya bergantung pada $s$. $\blacksquare$ ¦ **Step 2.** Fick's law becomes $\frac{\partial C}{\partial s} = \frac{\partial^2C}{\partial x^2}$. $D$ is gone, so the solution depends only on $s$. $\blacksquare$
}
{ **Hambatan lembar.** Buktikan bahwa sepotong lapisan sepanjang $L$ dan selebar $W$ punya hambatan $R_\square\frac LW$ dengan $R_\square = \left(q\int\mu C\,dx\right)^{-1}$, dengan $\mu$ mobilitas. Besaran $R_\square$ disebut hambatan lembar, dalam ohm per persegi. Berapa nilainya untuk $Q = 5.3\cdot10^{14}$ /cm² dan $\mu = 60$ cm²/Vs? ¦ **Sheet resistance.** Prove that a piece of the layer of length $L$ and width $W$ has the resistance $R_\square\frac LW$ with $R_\square = \left(q\int\mu C\,dx\right)^{-1}$, with $\mu$ the mobility. $R_\square$ is called the sheet resistance, in ohms per square. How large is it for $Q = 5.3\cdot10^{14}$ /cm² and $\mu = 60$ cm²/Vs?
. **Langkah 1.** Bagi lapisan itu menjadi irisan setebal $dx$ dengan konduktivitas $q\mu C$. Semua irisan paralel, sehingga konduktansinya dijumlahkan: $\frac1R = \int q\mu C\frac{W\,dx}L$. $\blacksquare$ ¦ **Step 1.** Divide the layer into slices of thickness $dx$ with conductivity $q\mu C$. All slices are in parallel, so their conductances add: $\frac1R = \int q\mu C\frac{W\,dx}L$. $\blacksquare$
. **Langkah 2: angkanya.** Untuk $\mu$ yang tetap $R_\square=\frac1{q\mu Q}=196$ Ω per persegi. ¦ **Step 2: the number.** For constant $\mu$, $R_\square=\frac1{q\mu Q}=196$ Ω per square.
. **Artinya.** Bentuk profilnya tidak penting. Selama $\mu$ tetap, hanya dosisnya yang menentukan. ¦ **What it means.** The shape of the profile does not matter. As long as $\mu$ is constant, only the dose counts.
}
{ **Dari lompatan ke difusi.** Sebuah atom melompat sejauh $a$ ke kiri atau ke kanan secara acak, $\nu$ kali per detik. Buktikan bahwa $D = \frac{\nu a^2}2$ di satu dimensi. Berapa lompatan per detik yang dilakukan boron pada 1000 °C, dengan $D=1.4\cdot10^{-14}$ cm²/s dan $a = 0.235$ nm? ¦ **From hops to diffusion.** An atom hops a distance $a$ to the left or right at random, $\nu$ times a second. Prove that $D = \frac{\nu a^2}2$ in one dimension. How many hops a second does boron make at 1000 °C, with $D=1.4\cdot10^{-14}$ cm²/s and $a = 0.235$ nm?
. **Langkah 1.** Variansi lompatan yang saling bebas dijumlahkan, sehingga $\langle x^2\rangle = \nu ta^2$. Profil Gauss dari hukum Fick punya variansi $2Dt$. Samakan keduanya. $\blacksquare$ ¦ **Step 1.** Variances of independent hops add, so $\langle x^2\rangle = \nu ta^2$. The Gaussian from Fick's law has variance $2Dt$. Set them equal. $\blacksquare$
. **Langkah 2: angkanya.** $\nu = \frac{2\cdot1.4\cdot10^{-14}}{(2.35\cdot10^{-8})^2} = 51$ per detik. ¦ **Step 2: the number.** $\nu = \frac{2\cdot1.4\cdot10^{-14}}{(2.35\cdot10^{-8})^2} = 51$ a second.
. **Artinya.** Atomnya bergetar sekitar $10^{13}$ kali per detik. Hanya satu dari kira-kira $2\cdot10^{11}$ getaran yang menghasilkan lompatan. ¦ **What it means.** The atom vibrates about $10^{13}$ times a second. Only one vibration in roughly $2\cdot10^{11}$ leads to a hop.
}
? Waktu difusi dibuat empat kali lebih lama. Menjadi berapa kali $\sqrt{Dt}$? ¦ The diffusion time is made four times longer. By what factor does $\sqrt{Dt}$ grow?
+ 2 kali ¦ 2 times
- 4 kali ¦ 4 times
- 16 kali ¦ 16 times
- $\sqrt2$ kali ¦ $\sqrt2$ times
^ $\sqrt4=2$.
? Apa yang terjadi pada konsentrasi di permukaan selama pendorongan? ¦ What happens to the surface concentration during a drive-in?
+ Turun ¦ It falls
- Naik ¦ It rises
- Tetap ¦ It stays the same
- Berayun naik turun ¦ It oscillates
^ Dosisnya tetap, sedangkan profilnya melebar. ¦ The dose is constant while the profile widens.
? Langkah A punya $Dt = 3\cdot10^{-10}$ cm² dan langkah B $10^{-10}$ cm². Berapa $\sqrt{Dt}$ totalnya? ¦ Step A has $Dt = 3\cdot10^{-10}$ cm² and step B $10^{-10}$ cm². What is the total $\sqrt{Dt}$?
+ 200 nm
- 273 nm
- 400 nm
- 100 nm
^ Yang dijumlahkan adalah $Dt$: $\sqrt{4\cdot10^{-10}} = 2\cdot10^{-5}$ cm. ¦ What adds is $Dt$: $\sqrt{4\cdot10^{-10}} = 2\cdot10^{-5}$ cm.
? Sebuah lapisan 100 Ω per persegi panjangnya 20 µm dan lebarnya 2 µm. Berapa hambatannya? ¦ A layer of 100 Ω per square is 20 µm long and 2 µm wide. What is its resistance?
+ 1 kΩ
- 100 Ω
- 10 Ω
- 4 kΩ
^ Panjangnya sepuluh persegi. ¦ It is ten squares long.
? Mengapa langkah yang paling panas dikerjakan lebih dahulu? ¦ Why are the hottest steps done first?
+ Supaya sambungan dangkal yang dibuat kemudian tidak ikut melebar ¦ So that shallow junctions made later do not spread
- Supaya tungkunya hemat energi ¦ To save energy in the furnace
- Karena oksida memerlukan suhu yang dingin ¦ Because oxide needs a low temperature
- Karena dopannya menguap di akhir proses ¦ Because dopants evaporate at the end of the process
^ $\int D\,dt$ hanya bisa bertambah. ¦ $\int D\,dt$ can only grow.
? Di predeposisi, konsentrasi permukaannya dibuat dua kali lebih besar. Apa yang terjadi pada $Q$? ¦ In a predeposition the surface concentration is doubled. What happens to $Q$?
+ Menjadi 2 kali ¦ It becomes 2 times larger
- Menjadi $\sqrt2$ kali ¦ It becomes $\sqrt2$ times larger
- Menjadi 4 kali ¦ It becomes 4 times larger
- Tetap ¦ It is unchanged
^ $Q$ sebanding dengan $C_s$. ¦ $Q$ is proportional to $C_s$.
`),

lesson('fb-implan', 'fb-panas', 'Implantasi ion ¦ Ion implantation', 'Bab ini menjelaskan cara memasukkan dopan dengan menembakkan ion ke wafer, dan menghitung di mana ion-ion itu berhenti. ¦ This chapter explains how dopants are put in by firing ions into the wafer, and computes where those ions stop.', String.raw`
. [Difusi](#/electronics/lessons/fb-difusi) punya dua kelemahan. Konsentrasinya selalu paling tinggi di permukaan, dan jumlah serta kedalaman dopannya tidak bisa diatur secara terpisah. Transistor modern memerlukan profil yang lebih teliti. ¦ [Diffusion](#/electronics/lessons/fb-difusi) has two weaknesses. The concentration is always highest at the surface, and the amount and the depth of the dopant cannot be set separately. Modern transistors need more precise profiles.
: Implantasi ion ¦ Ion implantation :: cara memasukkan dopan dengan mempercepat ionnya memakai tegangan 1 sampai 1000 kV, lalu menembakkannya ke wafer yang dingin. ¦ a way to put in dopants by accelerating their ions through 1 to 1000 kV and firing them into a cold wafer.
: Dosis $Q$ ¦ Dose $Q$ :: banyaknya ion yang ditembakkan per satuan luas. Karena setiap ion membawa satu muatan $q$, dosisnya diukur dari **arus** yang mengalir lewat wafer: $Q = \frac{1}{qA}\int I\,dt$. ¦ the number of ions fired per unit area. Since each ion carries one charge $q$, the dose is measured from the **current** through the wafer: $Q = \frac{1}{qA}\int I\,dt$.
. Kedalamannya diatur dengan **energi** ionnya. Jumlah dan kedalaman karena itu bisa dipilih secara bebas. ¦ The depth is set by the **energy** of the ions. Amount and depth can therefore be chosen independently.
# Di mana ion berhenti? ¦ Where do the ions stop?
. Di dalam silikon ion bertumbukan dengan banyak atom, dan setiap kali kehilangan sebagian energinya. Tumbukannya acak, sehingga dua ion dengan energi yang sama tidak berhenti di kedalaman yang persis sama. ¦ Inside the silicon an ion collides with many atoms and loses part of its energy each time. The collisions are random, so two ions of the same energy do not stop at exactly the same depth.
: Jangkauan $R_p$ ¦ Projected range $R_p$ :: kedalaman rata-rata tempat ion berhenti. ¦ the mean depth at which the ions stop.
: Sebaran $\Delta R_p$ ¦ Straggle $\Delta R_p$ :: simpangan baku kedalaman itu. ¦ the standard deviation of that depth.
{! Profil implannya kira-kira berbentuk Gauss, $C(x) = \frac{Q}{\sqrt{2\pi}\,\Delta R_p}e^{-(x-R_p)^2/2\Delta R_p^2}$. ¦ The implanted profile is approximately a Gaussian, $C(x) = \frac{Q}{\sqrt{2\pi}\,\Delta R_p}e^{-(x-R_p)^2/2\Delta R_p^2}$.
. **Asumsi:** ion berhenti setelah banyak tumbukan kecil yang hampir saling bebas, dan atom-atom sasarannya tidak tersusun teratur (amorf). ¦ **Assumption:** an ion stops after many small, nearly independent collisions, and the atoms of the target are not in a regular order (amorphous).
. **Langkah 1.** Kedalamannya adalah jumlah dari banyak langkah acak. Menurut teorema limit pusat, jumlah seperti itu mendekati distribusi Gauss, dengan rata-rata $R_p$ dan simpangan baku $\Delta R_p$. ¦ **Step 1.** The depth is a sum of many random steps. By the central limit theorem such a sum approaches a Gaussian distribution, with mean $R_p$ and standard deviation $\Delta R_p$.
. **Langkah 2.** Luas di bawah profilnya harus sama dengan dosisnya, $Q$. Itu menetapkan faktor di depannya. $\blacksquare$ ¦ **Step 2.** The area under the profile must equal the dose $Q$. That fixes the factor in front. $\blacksquare$
. **Artinya.** Untuk boron 100 keV $R_p = 0.30$ µm dan $\Delta R_p = 0.07$ µm. Konsentrasinya paling tinggi **di dalam** silikon, bukan di permukaan. Difusi tidak bisa menghasilkan profil seperti itu. ¦ **What it means.** For 100 keV boron $R_p = 0.30$ µm and $\Delta R_p = 0.07$ µm. The concentration is highest **inside** the silicon, not at the surface. Diffusion cannot produce such a profile.
. **Batas berlakunya:** silikon adalah kristal, sehingga ada lorong di antara deretan atomnya. Ion yang masuk tepat sejajar lorong itu bertumbukan jauh lebih sedikit dan masuk jauh lebih dalam (**channelling**). Karena itu wafernya dimiringkan sekitar 7° terhadap berkas ionnya. ¦ **Where it stops:** silicon is a crystal, so there are channels between its rows of atoms. An ion that enters exactly along such a channel collides far less and goes much deeper (**channelling**). This is why the wafer is tilted by about 7° to the ion beam.
}
{= Boron 100 keV ditembakkan dengan dosis $10^{13}$ /cm² ke wafer tipe n $10^{16}$ /cm³. Berapa konsentrasi puncaknya, dan di mana sambungannya? ¦ Boron at 100 keV is implanted with a dose of $10^{13}$ /cm² into an n-type wafer of $10^{16}$ /cm³. What is the peak concentration, and where are the junctions?
. **Puncaknya.** $\frac{10^{13}}{2.507\cdot7\cdot10^{-6}} = 5.7\cdot10^{17}$ /cm³. ¦ **The peak.** $\frac{10^{13}}{2.507\cdot7\cdot10^{-6}} = 5.7\cdot10^{17}$ /cm³.
. **Sambungannya.** Puncaknya 57 kali dopingnya, sehingga $x_j = 0.30 \pm 0.07\sqrt{2\ln57}$, yaitu 0.50 µm dan 0.10 µm. ¦ **The junctions.** The peak is 57 times the doping, so $x_j = 0.30 \pm 0.07\sqrt{2\ln57}$, which is 0.50 µm and 0.10 µm.
. **Artinya.** Ada dua sambungan. Lapisan p-nya terkubur di bawah lapisan n yang tipis di permukaan. ¦ **What it means.** There are two junctions. The p layer is buried beneath a thin n layer at the surface.
}
{= Berapa lama menembakkan dosis $10^{15}$ /cm² ke seluruh wafer 300 mm dengan berkas 10 mA? ¦ How long does it take to implant a dose of $10^{15}$ /cm² over a whole 300 mm wafer with a 10 mA beam?
. **Hitungannya.** Luas wafernya 707 cm², sehingga $\frac{10^{15}\cdot707\cdot1.6\cdot10^{-19}}{0.01} = 11$ s. ¦ **The calculation.** The area of the wafer is 707 cm², so $\frac{10^{15}\cdot707\cdot1.6\cdot10^{-19}}{0.01} = 11$ s.
. **Artinya.** Dosisnya diketahui sampai sekitar satu persen, karena muatan mudah diukur. ¦ **What it means.** The dose is known to about one percent, because charge is easy to measure.
}
# Memperbaiki kristalnya ¦ Repairing the crystal
. Satu ion 100 keV memindahkan lebih dari seribu atom silikon dari tempatnya. Selain itu, atom dopan yang baru masuk biasanya tidak duduk di posisi atom silikon, sehingga belum memberi elektron atau hole. Karena itu wafer harus dipanaskan sebentar setelah implantasi. ¦ One 100 keV ion knocks more than a thousand silicon atoms out of their places. In addition, a freshly implanted dopant atom usually does not sit on a silicon site, so it does not yet supply an electron or hole. The wafer must therefore be heated briefly after implantation.
: Annealing ¦ Annealing :: pemanasan singkat yang memperbaiki kristal dan memindahkan dopan ke posisi yang aktif secara listrik. ¦ a brief heating that repairs the crystal and moves the dopants to electrically active sites.
{! Setelah annealing, profil Gauss tetap berbentuk Gauss, dengan variansi $\Delta R_p^2 + 2Dt$. ¦ After an anneal a Gaussian profile is still Gaussian, with variance $\Delta R_p^2 + 2Dt$.
. **Asumsi:** permukaannya jauh dari profil itu dibandingkan dengan lebarnya, dan $D$ tetap. ¦ **Assumption:** the surface is far from the profile compared with its width, and $D$ is constant.
. **Langkah 1.** Hukum Fick linear, sehingga setiap irisan tipis menyebar sendiri menjadi Gauss dengan variansi $2Dt$. Profil akhirnya jumlah dari semua itu, yaitu sebuah konvolusi. ¦ **Step 1.** Fick's law is linear, so every thin slice spreads by itself into a Gaussian of variance $2Dt$. The final profile is the sum of all these, a convolution.
. **Langkah 2.** Konvolusi dua fungsi Gauss adalah Gauss lagi, dengan variansi yang dijumlahkan. $\blacksquare$ ¦ **Step 2.** The convolution of two Gaussians is again a Gaussian, and the variances add. $\blacksquare$
. **Artinya.** Pemanasan yang lebih lama memperbaiki kristal lebih baik, tetapi juga melebarkan profil yang sudah dibuat dengan teliti. ¦ **What it means.** Longer heating repairs the crystal better, but it also widens the carefully made profile.
. **Batas berlakunya:** atom silikon yang terlepas dari tempatnya mempercepat difusi boron sampai ratusan kali selama beberapa detik pertama (**transient enhanced diffusion**). Karena itu pabrik memanaskan sampai sekitar 1000 °C hanya selama waktu yang sangat singkat. ¦ **Where it stops:** silicon atoms knocked out of place speed up the diffusion of boron by up to hundreds of times during the first seconds (**transient enhanced diffusion**). This is why factories heat to about 1000 °C only for a very short time.
}
& fb-implan Profil implan boron 100 keV setelah annealing, dalam log₁₀ konsentrasi. Geser $\sqrt{2Dt}$. ¦ The profile of a 100 keV boron implant after an anneal, as log₁₀ of the concentration. Slide $\sqrt{2Dt}$.
{= Implan di contoh pertama dipanaskan 30 menit pada 1000 °C, dengan $D = 1.4\cdot10^{-14}$ cm²/s. Berapa lebar dan puncaknya sekarang? ¦ The implant of the first example is annealed for 30 minutes at 1000 °C, with $D = 1.4\cdot10^{-14}$ cm²/s. What are its width and peak now?
. **Lebarnya.** $\sqrt{2Dt} = 0.071$ µm, sehingga $\sqrt{0.07^2+0.071^2} = 0.10$ µm. ¦ **The width.** $\sqrt{2Dt} = 0.071$ µm, so $\sqrt{0.07^2+0.071^2} = 0.10$ µm.
. **Puncaknya.** Dosisnya tetap, sehingga puncaknya turun menjadi $4.0\cdot10^{17}$ /cm³. ¦ **The peak.** The dose is unchanged, so the peak drops to $4.0\cdot10^{17}$ /cm³.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Diatur oleh ¦ Set by |
| Dosis $Q$ ¦ Dose $Q$ | arus dikalikan waktu ¦ current times time |
| Kedalaman $R_p$ ¦ Depth $R_p$ | energi ion ¦ ion energy |
| Puncak $\frac Q{\sqrt{2\pi}\Delta R_p}$ ¦ Peak $\frac Q{\sqrt{2\pi}\Delta R_p}$ | dosis dan sebaran ¦ dose and straggle |
| Lebar setelah annealing ¦ Width after an anneal | $\sqrt{\Delta R_p^2+2Dt}$ |
# Tantangan ¦ Challenges
{ **Setebal apa maskernya?** Masker adalah lapisan yang melindungi daerah yang tidak boleh terkena ion. Anggap daya hentinya sama dengan silikon. Buktikan bahwa bagian ion yang menembus masker setebal $d$ adalah $\frac12\text{erfc}\frac{d-R_p}{\sqrt2\Delta R_p}$. Berapa yang lolos untuk boron 100 keV, $d=0.6$ µm, dan dosis $10^{15}$ /cm²? ¦ **How thick must a mask be?** A mask is a layer that protects regions the ions must not reach. Assume it stops ions as well as silicon does. Prove that the share of ions passing a mask of thickness $d$ is $\frac12\text{erfc}\frac{d-R_p}{\sqrt2\Delta R_p}$. How much gets through for 100 keV boron, $d=0.6$ µm and a dose of $10^{15}$ /cm²?
. **Langkah 1.** Yang lolos adalah ion yang akan berhenti lebih dalam daripada $d$. Integralkan profil Gauss dari $d$ sampai tak hingga, dengan $s=\frac{x-R_p}{\sqrt2\Delta R_p}$. $\blacksquare$ ¦ **Step 1.** What passes are the ions that would stop deeper than $d$. Integrate the Gaussian from $d$ to infinity, with $s=\frac{x-R_p}{\sqrt2\Delta R_p}$. $\blacksquare$
. **Langkah 2: angkanya.** $\frac{0.3}{0.07} = 4.3$ simpangan baku memberi $9.1\cdot10^{-6}$, yaitu $9\cdot10^9$ ion per cm². ¦ **Step 2: the numbers.** $\frac{0.3}{0.07} = 4.3$ standard deviations give $9.1\cdot10^{-6}$, which is $9\cdot10^9$ ions per cm².
. **Artinya.** Dari sini berasal aturan praktis bahwa masker harus setebal $R_p + 4.3\Delta R_p$ supaya hanya sekitar seperseratus ribu yang lolos. ¦ **What it means.** This is where the rule of thumb comes from that a mask should be $R_p + 4.3\Delta R_p$ thick, so that only about one ion in a hundred thousand passes.
}
{ **Tumbukan dua bola.** Buktikan bahwa ion bermassa $M_1$ paling banyak bisa memindahkan bagian $\frac{4M_1M_2}{(M_1+M_2)^2}$ dari energinya ke atom $M_2$ yang diam. Berapa bagian itu untuk boron (11) dan arsen (75) di silikon (28), dengan massa dalam satuan massa atom? ¦ **A collision of two balls.** Prove that an ion of mass $M_1$ can transfer at most the share $\frac{4M_1M_2}{(M_1+M_2)^2}$ of its energy to an atom $M_2$ at rest. What is that share for boron (11) and arsenic (75) in silicon (28), with masses in atomic mass units?
. **Langkah 1: kerangka pusat massa.** Perpindahan energinya paling besar kalau tumbukannya tepat berhadapan. Di kerangka pusat massa kedua kecepatannya hanya berbalik arah, sehingga atom itu memperoleh kecepatan $2v_{cm} = \frac{2M_1v}{M_1+M_2}$. ¦ **Step 1: the centre-of-mass frame.** The energy transfer is largest in a head-on collision. In the centre-of-mass frame both velocities simply reverse, so the atom gets the velocity $2v_{cm} = \frac{2M_1v}{M_1+M_2}$.
. **Langkah 2: energinya.** $\frac12M_2\cdot\frac{4M_1^2v^2}{(M_1+M_2)^2}$, dibagi $\frac12M_1v^2$. $\blacksquare$ ¦ **Step 2: its energy.** $\frac12M_2\cdot\frac{4M_1^2v^2}{(M_1+M_2)^2}$, divided by $\frac12M_1v^2$. $\blacksquare$
. **Langkah 3: angkanya.** 0.81 untuk boron dan 0.79 untuk arsen. Bedanya, boron yang ringan bisa terpantul ke belakang, sedangkan arsen yang berat terus bergerak maju. ¦ **Step 3: the numbers.** 0.81 for boron and 0.79 for arsenic. The difference is that light boron can bounce backwards, while heavy arsenic keeps moving forwards.
}
{ **Kristal yang menjadi amorf.** Setengah dari energi 100 keV sebuah ion hilang dalam tumbukan dengan atom. Banyaknya atom yang terlepas kira-kira $0.8\cdot\frac{E}{2\cdot15\text{ eV}}$, dengan 15 eV energi untuk melepaskan satu atom. Berapa atom yang terlepas per ion? Pada dosis berapa jumlahnya sama dengan semua atom sampai kedalaman 0.3 µm? ¦ **A crystal that turns amorphous.** Half of the 100 keV of an ion goes into collisions with atoms. The number of displaced atoms is about $0.8\cdot\frac{E}{2\cdot15\text{ eV}}$, with 15 eV the energy to displace one atom. How many atoms does one ion displace? At which dose does their number equal all atoms down to a depth of 0.3 µm?
. **Langkah 1: per ion.** $0.8\cdot\frac{50\,000}{30}$, sekitar 1300 atom. ¦ **Step 1: per ion.** $0.8\cdot\frac{50\,000}{30}$, about 1300 atoms.
. **Langkah 2: dosisnya.** Sampai 0.3 µm ada $5\cdot10^{22}\cdot3\cdot10^{-5}$ atom per cm². Dibagi 1333 hasilnya $1.1\cdot10^{15}$ ion per cm². ¦ **Step 2: the dose.** Down to 0.3 µm there are $5\cdot10^{22}\cdot3\cdot10^{-5}$ atoms per cm². Divided by 1333 this gives $1.1\cdot10^{15}$ ions per cm².
. **Artinya.** Di atas dosis itu silikonnya menjadi amorf. Hal ini justru berguna, karena lapisan yang amorf tumbuh kembali menjadi kristal yang rapi dari silikon di bawahnya, sudah pada 600 °C. ¦ **What it means.** Above that dose the silicon becomes amorphous. This is actually useful, because an amorphous layer regrows into a neat crystal from the silicon beneath it, already at 600 °C.
}
? Dosisnya digandakan pada energi yang sama. Apa yang berubah? ¦ The dose is doubled at the same energy. What changes?
+ Puncaknya menjadi dua kali, dan letaknya tetap ¦ The peak doubles and stays in place
- Kedalamannya menjadi dua kali ¦ The depth doubles
- Lebarnya menjadi dua kali ¦ The width doubles
- Semuanya menjadi dua kali ¦ Everything doubles
^ $C(x)$ sebanding dengan $Q$ di setiap kedalaman. ¦ $C(x)$ is proportional to $Q$ at every depth.
? Mengapa wafer dimiringkan 7° saat implantasi? ¦ Why is a wafer tilted by 7° during implantation?
+ Supaya ionnya tidak bergerak di sepanjang lorong kristal ¦ So that the ions do not travel along channels of the crystal
- Supaya dosisnya lebih besar ¦ To obtain a larger dose
- Supaya wafernya tetap dingin ¦ To keep the wafer cool
- Supaya maskernya tidak rusak ¦ To protect the mask
^ Di lorong itu ion masuk terlalu dalam, dan profilnya punya ekor yang panjang. ¦ In such a channel ions go too deep, and the profile gets a long tail.
? Sebuah implan punya $\Delta R_p = 30$ nm, dan annealing memberi $\sqrt{2Dt} = 40$ nm. Berapa lebar akhirnya? ¦ An implant has $\Delta R_p = 30$ nm, and the anneal gives $\sqrt{2Dt} = 40$ nm. What is the final width?
+ 50 nm
- 70 nm
- 40 nm
- 35 nm
^ Variansinya dijumlahkan: $\sqrt{30^2+40^2}$. ¦ The variances add: $\sqrt{30^2+40^2}$.
? Bagaimana dosis implantasi diukur? ¦ How is the dose of an implant measured?
+ Lewat muatan yang sampai di wafer ¦ Through the charge that arrives at the wafer
- Lewat suhu wafer ¦ Through the temperature of the wafer
- Lewat tekanan gas ¦ Through the gas pressure
- Lewat berat wafer ¦ Through the weight of the wafer
^ $Q = \frac{1}{qA}\int I\,dt$.
? Mengapa wafer harus dipanaskan setelah implantasi? ¦ Why must a wafer be annealed after implantation?
+ Untuk memperbaiki kristal dan mengaktifkan dopannya ¦ To repair the crystal and activate the dopants
- Untuk menghilangkan maskernya ¦ To remove the mask
- Untuk menumbuhkan logam ¦ To grow metal
- Untuk mengeluarkan dopannya ¦ To drive the dopants out
^ Atom dopan baru aktif kalau berada di posisi atom silikon. ¦ A dopant atom is active only when it sits on a silicon site.
? Arsen dan boron ditembakkan dengan energi yang sama. Mana yang masuk lebih dalam? ¦ Arsenic and boron are implanted at the same energy. Which goes deeper?
+ Boron
- Arsen ¦ Arsenic
- Keduanya sama dalam ¦ Both equally deep
- Bergantung pada dosisnya ¦ It depends on the dose
^ Ion yang berat dan besar kehilangan energinya dalam jarak yang lebih pendek. ¦ Heavy, large ions lose their energy over a shorter distance.
`),
];
