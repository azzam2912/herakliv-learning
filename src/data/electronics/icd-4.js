// Digital IC design 14–16: memories, low power, testing. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const IC_SYSTEM = [
lesson('ic-memori', 'ic-sistem', 'SRAM, DRAM, dan ROM ¦ SRAM, DRAM and ROM', 'Bab ini menjelaskan sel memori dengan enam transistor, yang harus mudah ditulis tetapi tidak boleh berubah saat dibaca, dan mengapa semiliar sel memerlukan margin yang besar. ¦ This chapter explains the memory cell with six transistors, which must be easy to write but must not change when it is read, and why a billion cells need a large margin.', String.raw`
. Lebih dari separuh luas chip modern dipakai untuk memori. Sel memorinya sengaja dibuat sekecil mungkin. Akibatnya marginnya tipis, dan karena jumlah selnya sangat banyak, sel yang paling buruk pun harus tetap bekerja. ¦ More than half the area of a modern chip is used for memory. The memory cells are made as small as possible on purpose. As a result their margins are thin, and because there are so many cells, even the worst of them has to work.
: SRAM :: static random access memory, memori yang menyimpan setiap bit di dua inverter yang saling menyilang. Isinya bertahan selama ada catu. ¦ static random access memory, which stores each bit in two cross-coupled inverters. The content lasts as long as there is a supply.
: DRAM :: dynamic random access memory, memori yang menyimpan setiap bit sebagai muatan di sebuah kapasitor kecil. Muatannya bocor, sehingga isinya harus ditulis ulang secara teratur. ¦ dynamic random access memory, which stores each bit as a charge on a small capacitor. The charge leaks, so the content has to be rewritten regularly.
: ROM :: read-only memory, memori yang isinya ditentukan saat chip dibuat dan hanya bisa dibaca. ¦ read-only memory, whose content is fixed when the chip is made and can only be read.
# Sel 6T ¦ The 6T cell
. Sel SRAM yang biasa punya enam transistor, sehingga disebut sel 6T. Dua inverter yang menyilang memakai empat transistor: dua NMOS **penarik bawah** dan dua PMOS **penarik atas**. Dua NMOS lagi, transistor **akses**, menghubungkan kedua sisi sel ke luar. ¦ The usual SRAM cell has six transistors, so it is called a 6T cell. The two cross-coupled inverters use four of them: two **pull-down** NMOS and two **pull-up** PMOS. Two more NMOS, the **access** transistors, connect the two sides of the cell to the outside.
: Kabel baris ¦ Word line :: kawat yang menyalakan transistor akses semua sel di satu baris. ¦ the wire that turns on the access transistors of all cells in one row.
: Kabel bit ¦ Bit lines :: sepasang kawat yang dipakai bersama oleh semua sel di satu kolom, untuk membaca dan menulis. ¦ a pair of wires shared by all cells in one column, for reading and writing.
. **Membaca.** Kedua kabel bit lebih dahulu diisi ke tegangan catu $V$. Lalu kabel barisnya naik. Sisi sel yang menyimpan 0 menurunkan kabel bitnya sedikit, dan penurunan itu dirasakan di ujung kolom. ¦ **Reading.** Both bit lines are first charged to the supply voltage $V$. Then the word line rises. The side of the cell that stores a 0 lowers its bit line a little, and that drop is sensed at the end of the column.
. **Menulis.** Satu kabel bit dipaksa ke 0 dan yang lain ke $V$, lalu kabel barisnya naik. Sisi yang menyimpan 1 ditarik turun sampai lingkarannya berbalik. ¦ **Writing.** One bit line is forced to 0 and the other to $V$, and then the word line rises. The side that stores a 1 is pulled down until the loop flips.
. Kesulitannya, kedua pekerjaan itu memakai transistor akses yang sama. Saat dibaca, kabel bit yang bertegangan $V$ juga mendorong simpul yang menyimpan 0 ke atas. Kalau simpul itu naik terlalu jauh, membaca justru membalik isinya. ¦ The difficulty is that both jobs use the same access transistors. During a read, the bit line at $V$ also pushes the node that stores a 0 upwards. If that node rises too far, reading flips the content.
{! **Saat dibaca** simpul yang menyimpan 0 naik ke $\Delta = u\left(1-\sqrt{\frac\beta{1+\beta}}\right)$, dengan $u = V-V_T$ dan $\beta = \frac{k_{bawah}}{k_{akses}}$. Isinya aman kalau $\Delta<V_T$. ¦ **During a read** the node that stores a 0 rises to $\Delta = u\left(1-\sqrt{\frac\beta{1+\beta}}\right)$, with $u = V-V_T$ and $\beta = \frac{k_{pull-down}}{k_{access}}$. The content is safe if $\Delta<V_T$.
. **Asumsi:** hukum kuadrat berlaku, dengan $k$ faktor kekuatan setiap transistor. Kabel bitnya tetap di $V$, dan sisi sel yang lain belum bergerak. ¦ **Assumption:** the square law holds, with $k$ the strength factor of each transistor. The bit line stays at $V$, and the other side of the cell has not moved yet.
. **Langkah 1: daerah kerjanya.** Drain dan gerbang transistor akses keduanya $V$, sehingga ia jenuh. Penarik bawah punya tegangan drain yang kecil, sehingga ia di daerah triode. ¦ **Step 1: the regions.** The drain and the gate of the access transistor are both at $V$, so it is saturated. The pull-down has a small drain voltage, so it is in the triode region.
. **Langkah 2: samakan arusnya.** ¦ **Step 2: equate the currents.**
= \tfrac12(u-\Delta)^2 = \beta\left(u\Delta-\tfrac12\Delta^2\right) = \tfrac\beta2\left[u^2-(u-\Delta)^2\right]
. **Langkah 3: selesaikan.** Jadi $(u-\Delta)^2(1+\beta) = \beta u^2$, yang memberi rumusnya. ¦ **Step 3: solve.** So $(u-\Delta)^2(1+\beta) = \beta u^2$, which gives the formula.
. **Langkah 4: aman.** Kalau $\Delta<V_T$, NMOS di sisi yang lain tetap mati, dan sisi itu tetap di $V$. $\blacksquare$ ¦ **Step 4: safe.** If $\Delta<V_T$, the NMOS on the other side stays off, and that side stays at $V$. $\blacksquare$
. **Artinya.** Penarik bawah harus cukup kuat dibandingkan dengan transistor akses. ¦ **What it means.** The pull-down must be strong enough compared with the access transistor.
. **Batas berlakunya:** $\Delta<V_T$ adalah syarat yang cukup, tetapi tidak perlu. Yang sebenarnya menentukan adalah margin derau statis di kurva kupu-kupu di bawah. ¦ **Where it stops:** $\Delta<V_T$ is sufficient but not necessary. What really decides is the static noise margin in the butterfly curve below.
}
{! **Saat ditulis** sisi yang menyimpan 1, yang ditarik lewat transistor akses ke kabel bit 0 V, turun ke $u\left(1-\sqrt{1-\gamma}\right)$ dengan $\gamma = \frac{k_{atas}}{k_{akses}}$. Penulisannya pasti berhasil kalau nilai itu di bawah $V_T$. ¦ **During a write** the side that stores a 1, pulled through the access transistor towards a bit line at 0 V, falls to $u\left(1-\sqrt{1-\gamma}\right)$ with $\gamma = \frac{k_{pull-up}}{k_{access}}$. The write is sure to succeed if this value is below $V_T$.
. **Asumsi:** PMOS penarik atasnya masih menyala penuh, karena sisi yang lain masih 0. Selain itu $\gamma<1$, dan ambang semua transistornya sama besar. ¦ **Assumption:** the pull-up PMOS is still fully on, because the other side is still at 0. Also $\gamma<1$, and all transistors have thresholds of the same size.
. **Langkah 1: samakan arusnya.** PMOS-nya jenuh dan transistor aksesnya di daerah triode. Dengan $v$ tegangan simpulnya, $\frac\gamma2u^2 = u v-\frac12v^2$, sehingga $(u-v)^2 = (1-\gamma)u^2$. ¦ **Step 1: equate the currents.** The PMOS is saturated and the access transistor is in the triode region. With $v$ the voltage of the node, $\frac\gamma2u^2 = u v-\frac12v^2$, so $(u-v)^2 = (1-\gamma)u^2$.
. **Langkah 2: lingkarannya berbalik.** Begitu $v<V_T$, NMOS di sisi yang lain mati dan sisi itu naik. Lingkarannya lalu menyelesaikan sisanya sendiri. $\blacksquare$ ¦ **Step 2: the loop flips.** Once $v<V_T$, the NMOS on the other side turns off and that side rises. The loop then does the rest by itself. $\blacksquare$
. **Artinya.** Transistor akses harus lebih kuat daripada penarik atas. ¦ **What it means.** The access transistor must be stronger than the pull-up.
. **Batas berlakunya:** transistor akses yang kuat menolong penulisan tetapi mengganggu pembacaan. Kedua syarat bersama memberi urutan kekuatannya: penarik bawah > akses > penarik atas. ¦ **Where it stops:** a strong access transistor helps writing but disturbs reading. The two conditions together give the order of strength: pull-down > access > pull-up.
}
{= Sebuah sel bekerja pada $V = 1$ V dengan $V_T = 0.3$ V. Berapa $\Delta$ untuk $\beta = 1.5$? Berapa $\beta$ terkecil dan $\gamma$ terbesar menurut kedua syarat tadi? ¦ A cell runs at $V = 1$ V with $V_T = 0.3$ V. What is $\Delta$ for $\beta = 1.5$? What are the smallest $\beta$ and the largest $\gamma$ by the two conditions above?
. **Gangguannya.** $\Delta = 0.7(1-\sqrt{0.6}) = 0.158$ V. Itu di bawah 0.3 V, sehingga isinya aman. ¦ **The disturbance.** $\Delta = 0.7(1-\sqrt{0.6}) = 0.158$ V. That is below 0.3 V, so the content is safe.
. **Batas membaca.** $\Delta=V_T$ memberi $\sqrt{\frac\beta{1+\beta}} = \frac47$, sehingga $\beta = 0.485$. ¦ **The read limit.** $\Delta=V_T$ gives $\sqrt{\frac\beta{1+\beta}} = \frac47$, so $\beta = 0.485$.
. **Batas menulis.** $\sqrt{1-\gamma} = \frac47$, sehingga $\gamma = 0.673$. ¦ **The write limit.** $\sqrt{1-\gamma} = \frac47$, so $\gamma = 0.673$.
}
. Untuk melihat margin yang sebenarnya, gambarlah kurva alih kedua inverter di satu grafik, yang satu dengan sumbu yang ditukar. Kedua kurva membentuk dua "mata", seperti sayap kupu-kupu. Sisi persegi terbesar yang muat di dalam mata itu adalah **margin derau statis**: tegangan gangguan terbesar yang masih bisa ditahan selnya. ¦ To see the real margin, draw the transfer curves of both inverters in one graph, one of them with its axes swapped. The two curves enclose two "eyes", like the wings of a butterfly. The side of the largest square that fits in an eye is the **static noise margin**: the largest disturbing voltage the cell can still withstand.
& ic-sram Kurva kupu-kupu saat dibaca: dua inverter yang saling berhadapan, dibebani transistor akses. Geser $\beta$ dan perhatikan bahwa matanya menyempit. ¦ The butterfly curve during a read: two inverters facing each other, loaded by the access transistors. Slide $\beta$ and watch the eyes narrow.
# Semiliar sel ¦ A billion cells
{= Margin setiap sel menyebar menurut distribusi Gauss. Sebuah memori punya 100 Mbit. Berapa sel yang gagal kalau rata-ratanya 5 simpangan baku di atas nol, dan berapa kalau 6? ¦ The margin of each cell follows a Gaussian distribution. A memory has 100 Mbit. How many cells fail if the mean lies 5 standard deviations above zero, and how many at 6?
. **Yang diketahui.** $Q(x)$ adalah peluang bahwa sebuah nilai Gauss lebih dari $x$ simpangan baku dari rata-ratanya, di satu sisi. ¦ **Given.** $Q(x)$ is the probability that a Gaussian value lies more than $x$ standard deviations from its mean, on one side.
. **Hitungannya.** $Q(5)\cdot10^8 = 29$ sel dan $Q(6)\cdot10^8 = 0.1$ sel. ¦ **The count.** $Q(5)\cdot10^8 = 29$ cells and $Q(6)\cdot10^8 = 0.1$ cells.
. **Artinya.** Baris cadangan bisa menggantikan puluhan sel yang gagal, tetapi tidak ribuan. Karena itu sel SRAM dirancang untuk sekitar $6\sigma$. [Sebaran ambang](#/electronics/lessons/ic-inverter) di sel-sel inilah yang menentukan catu terendah seluruh chip. ¦ **What it means.** Spare rows can replace dozens of failing cells, but not thousands. This is why SRAM cells are designed for about $6\sigma$. The [scatter of the threshold](#/electronics/lessons/ic-inverter) in these cells sets the lowest supply of the whole chip.
}
# Kabel bit dan penguat perasa ¦ Bit lines and sense amplifiers
. Sebuah kabel bit terhubung ke ratusan sel, sehingga kapasitansinya besar. Sel yang kecil hanya bisa menariknya turun dengan perlahan. Menunggu sampai kabel itu turun penuh terlalu lama. ¦ A bit line is connected to hundreds of cells, so its capacitance is large. A small cell can only pull it down slowly. Waiting until the line has fallen completely takes too long.
: Penguat perasa ¦ Sense amplifier :: rangkaian di ujung kolom yang mengubah selisih kecil di antara kedua kabel bit menjadi 0 atau 1 yang penuh. ¦ a circuit at the end of a column that turns a small difference between the two bit lines into a full 0 or 1.
{= Sebuah kabel bit punya 100 fF, dan arus selnya 20 µA. Berapa lama kabel itu turun 1 V penuh, dan berapa lama untuk 100 mV yang diperlukan penguat perasa? ¦ A bit line has 100 fF, and the cell current is 20 µA. How long does the line take to fall the full 1 V, and how long for the 100 mV that the sense amplifier needs?
. **Waktunya.** Arusnya tetap, sehingga $t = \frac{C\,\Delta V}I$: 5 ns dan 0.5 ns. ¦ **The time.** The current is constant, so $t = \frac{C\,\Delta V}I$: 5 ns and 0.5 ns.
. **Artinya.** Penguat perasa adalah [lingkaran yang metastabil](#/electronics/lessons/ic-meta), yang di sini dipicu dengan sengaja. Dari 100 mV ke 1 V ia hanya memerlukan $\tau\ln10$. ¦ **What it means.** The sense amplifier is a [metastable loop](#/electronics/lessons/ic-meta), triggered here on purpose. From 100 mV to 1 V it takes only $\tau\ln10$.
}
# DRAM dan ROM ¦ DRAM and ROM
. Sel DRAM hanya punya satu transistor dan satu kapasitor $C_s$, sehingga jauh lebih kecil daripada sel SRAM. Kabel bitnya, dengan kapasitansi $C_b$, lebih dahulu diisi ke $\frac V2$. Saat transistornya menyala, muatan di kapasitor berbagi dengan kabel itu, dan tegangan kabelnya berubah sebesar ¦ A DRAM cell has just one transistor and one capacitor $C_s$, so it is much smaller than an SRAM cell. Its bit line, with capacitance $C_b$, is first charged to $\frac V2$. When the transistor turns on, the capacitor shares its charge with the line, and the voltage of the line changes by
= \Delta V = \frac V2\cdot\frac{C_s}{C_s+C_b}
. Untuk $C_s=20$ fF, $C_b=120$ fF, dan $V=1.1$ V perubahannya hanya 79 mV. Membaca juga merusak isi selnya, sehingga penguat perasa harus menulisnya kembali. ¦ For $C_s=20$ fF, $C_b=120$ fF and $V=1.1$ V the change is only 79 mV. Reading also destroys the content of the cell, so the sense amplifier has to write it back.
. Di dalam ROM ada atau tidak ada transistor di setiap persilangan baris dan kolom. Setiap kolomnya bekerja sebagai [gerbang NOR](#/electronics/lessons/ic-statis) yang sangat lebar. ¦ In a ROM there either is or is not a transistor at every crossing of a row and a column. Each column works as a very wide [NOR gate](#/electronics/lessons/ic-statis).
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Gangguan saat dibaca ¦ Disturbance during a read | $u\left(1-\sqrt{\frac\beta{1+\beta}}\right)$, harus di bawah $V_T$ ¦ $u\left(1-\sqrt{\frac\beta{1+\beta}}\right)$, must be below $V_T$ |
| Tegangan saat ditulis ¦ Voltage during a write | $u\left(1-\sqrt{1-\gamma}\right)$, harus di bawah $V_T$ ¦ $u\left(1-\sqrt{1-\gamma}\right)$, must be below $V_T$ |
| Waktu kabel bit ¦ Bit-line time | $\frac{C\,\Delta V}I$ |
| Sinyal DRAM ¦ DRAM signal | $\frac V2\cdot\frac{C_s}{C_s+C_b}$ |
# Tantangan ¦ Challenges
{ **Memotong kabel bit.** Sebuah memori dengan $N$ baris dipotong menjadi $b$ bank, masing-masing dengan kabel bitnya sendiri. Waktu kabel bitnya $\frac{a}b$, karena kabel yang lebih pendek lebih cepat. Memilih salah satu bank menambah waktu $c\,b$. Di sini $a$ dan $c$ tetapan rancangan. Berapa $b$ terbaik? Hitung untuk $a = 4$ ns dan $c = 40$ ps. ¦ **Cutting the bit line.** A memory with $N$ rows is cut into $b$ banks, each with its own bit lines. The bit-line time is $\frac{a}b$, because a shorter line is faster. Choosing one of the banks adds a time $c\,b$. Here $a$ and $c$ are constants of the design. What is the best $b$? Compute it for $a = 4$ ns and $c = 40$ ps.
. **Langkah 1.** Turunan $\frac ab+cb$ nol di $b = \sqrt{\frac ac}$, dengan waktu $2\sqrt{ac}$. ¦ **Step 1.** The derivative of $\frac ab+cb$ vanishes at $b = \sqrt{\frac ac}$, with a time of $2\sqrt{ac}$.
. **Langkah 2.** Dengan angkanya $b = 10$, dan waktunya 0.8 ns. $\blacksquare$ ¦ **Step 2.** With the numbers $b = 10$, and the time is 0.8 ns. $\blacksquare$
. **Artinya.** Kalau pemilihannya berbentuk pohon, waktunya hanya naik sebagai $\log b$, dan lebih banyak bank lagi menguntungkan. Ini salah satu alasan cache dibuat bertingkat. ¦ **What it means.** If the selection is built as a tree, its time grows only as $\log b$, and still more banks pay off. This is one reason why caches are built in levels.
}
{ **Memperbaiki satu bit.** Berapa bit tambahan paling sedikit yang diperlukan untuk memperbaiki satu bit yang salah di kata 64 bit? Kalau setiap bit salah dengan peluang $10^{-6}$, berapa peluang bahwa kata 72 bit punya **dua** kesalahan? ¦ **Correcting one bit.** What is the least number of extra bits needed to correct one wrong bit in a 64-bit word? If each bit is wrong with probability $10^{-6}$, what is the probability that a 72-bit word has **two** errors?
. **Langkah 1: banyaknya bit.** Dari $r$ bit tambahan penerima harus bisa membedakan "tidak ada kesalahan" dan kesalahan di setiap posisi. Jadi $2^r\ge64+r+1$, yang memberi $r = 7$. Satu bit paritas lagi mendeteksi dua kesalahan, sehingga totalnya 72 bit. ¦ **Step 1: the number of bits.** From $r$ extra bits the receiver must be able to tell "no error" from an error at each position. So $2^r\ge64+r+1$, which gives $r = 7$. One more parity bit detects two errors, for a total of 72 bits.
. **Langkah 2: dua kesalahan.** $\binom{72}2\cdot10^{-12} = 2.6\cdot10^{-9}$. Satu kesalahan punya peluang $7.2\cdot10^{-5}$, sehingga dua kesalahan 28 ribu kali lebih jarang. $\blacksquare$ ¦ **Step 2: two errors.** $\binom{72}2\cdot10^{-12} = 2.6\cdot10^{-9}$. A single error has probability $7.2\cdot10^{-5}$, so a double error is 28 thousand times rarer. $\blacksquare$
}
{ **Penyegaran.** Sebuah DRAM dengan 8192 baris harus ditulis ulang (disegarkan) seluruhnya setiap 64 ms, dan satu baris memerlukan 350 ns. Berapa persen waktunya hilang? Mengapa di atas 85 °C penyegarannya dua kali lebih sering? ¦ **Refresh.** A DRAM with 8192 rows must be rewritten (refreshed) completely every 64 ms, and one row takes 350 ns. What percentage of the time is lost? Why is the refresh twice as frequent above 85 °C?
. **Langkah 1.** $\frac{8192\cdot350\ \text{ns}}{64\ \text{ms}} = 4.5\%$. ¦ **Step 1.** $\frac{8192\cdot350\ \text{ns}}{64\ \text{ms}} = 4.5\%$.
. **Langkah 2.** Arus bocor sambungannya kira-kira menjadi dua kali setiap 10 K, sehingga muatannya bertahan lebih singkat. Memori yang ditumpuk di atas prosesor yang panas membayar 9%. $\blacksquare$ ¦ **Step 2.** The leakage of the junctions roughly doubles every 10 K, so the charge lasts less long. Memory stacked on a hot processor pays 9%. $\blacksquare$
}
? Transistor mana yang harus paling kuat di sel 6T? ¦ Which transistor must be the strongest in a 6T cell?
+ Penarik bawah ¦ The pull-down
- Penarik atas ¦ The pull-up
- Transistor akses ¦ The access transistor
- Semuanya harus sama kuat ¦ All must be equally strong
^ Dengan begitu membaca tidak mengubah isinya. ¦ That way a read does not change the content.
? Transistor aksesnya diperlebar. Apa akibatnya? ¦ The access transistors are made wider. What is the effect?
+ Menulis lebih mudah, membaca lebih rawan ¦ Writing is easier, reading is riskier
- Menulis lebih sulit, membaca lebih aman ¦ Writing is harder, reading is safer
- Keduanya lebih aman ¦ Both are safer
- Keduanya lebih rawan ¦ Both are riskier
^ $\beta$ dan $\gamma$ keduanya turun. ¦ Both $\beta$ and $\gamma$ fall.
? Sebuah sel punya $u = 0.6$ V dan $\beta = 3$. Berapa $\Delta$ saat dibaca? ¦ A cell has $u = 0.6$ V and $\beta = 3$. What is $\Delta$ during a read?
+ 80 mV
- 150 mV
- 200 mV
- 520 mV
^ $0.6(1-\sqrt{0.75})$.
? Mengapa sel dengan 8 transistor, yang punya jalur baca terpisah, bisa bekerja pada catu yang lebih rendah? ¦ Why can a cell with 8 transistors, which has a separate read path, work at a lower supply?
+ Karena membaca tidak menyentuh simpul penyimpannya ¦ Because reading does not touch the storage nodes
- Karena kapasitornya lebih besar ¦ Because its capacitor is larger
- Karena ia tidak punya PMOS ¦ Because it has no PMOS
- Karena ia disegarkan ¦ Because it is refreshed
^ Hanya syarat menulis yang tersisa. ¦ Only the write condition remains.
? Kabel bitnya dibuat dua kali lebih panjang dengan arus sel yang sama. Menjadi berapa waktu untuk mencapai 100 mV? ¦ The bit line is made twice as long with the same cell current. What becomes of the time to reach 100 mV?
+ Dua kali ¦ Twice
- Empat kali ¦ Four times
- Tetap ¦ Unchanged
- 1.4 kali ¦ 1.4 times
^ $\frac{C\Delta V}I$: yang menentukan adalah arus yang tetap, bukan RC kawatnya. ¦ $\frac{C\Delta V}I$: a constant current decides, not the RC of the wire.
? Apa yang membatasi catu terendah chip dengan SRAM yang besar? ¦ What limits the lowest supply of a chip with a large SRAM?
+ Sel terburuk di antara ratusan juta sel ¦ The worst of hundreds of millions of cells
- Sel yang rata-rata ¦ The average cell
- Dekodernya ¦ Its decoder
- Kabel barisnya ¦ Its word lines
^ Yang menentukan adalah ekor distribusinya di sekitar $6\sigma$. ¦ The tail of the distribution around $6\sigma$ decides.
`),
lesson('ic-hemat', 'ic-sistem', 'Merancang untuk daya rendah ¦ Designing for low power', 'Bab ini membuktikan kapan lebih hemat bekerja paralel dan pelan, dan kapan lebih hemat bekerja cepat lalu tidur. ¦ This chapter proves when it saves power to work in parallel and slowly, and when it saves power to work fast and then sleep.', String.raw`
. Di bab [daya](#/electronics/lessons/ic-daya) kita menurunkan daya sebuah rangkaian CMOS: daya pengalihan $\alpha CV^2f$ ditambah daya bocor. Di sini kita memakai rumus itu untuk memilih arsitektur. ¦ In the chapter on [power](#/electronics/lessons/ic-daya) we derived the power of a CMOS circuit: the switching power $\alpha CV^2f$ plus the leakage power. Here we use that formula to choose an architecture.
. Pertanyaannya: sebuah pekerjaan harus selesai sebelum tenggat tertentu. Lebih hemat mana, satu mesin yang cepat, beberapa mesin yang pelan, atau mesin yang cepat selesai lalu dimatikan? ¦ The question is this: a job has to be done before a certain deadline. Which uses less energy, one fast machine, several slow machines, or a machine that finishes fast and is then switched off?
# Lebih lebar dan lebih pelan ¦ Wider and slower
. Tegangan catu masuk ke daya secara kuadrat, tetapi tegangan yang lebih rendah membuat gerbangnya lebih lambat. Kalau pekerjaannya dibagi ke $N$ salinan rangkaian, setiap salinan boleh $N$ kali lebih lambat. Tegangannya karena itu bisa diturunkan. ¦ The supply voltage enters the power squared, but a lower voltage makes the gates slower. If the work is divided among $N$ copies of the circuit, each copy may be $N$ times slower. The voltage can therefore be lowered.
{! Misalkan tunda gerbang $t(V)\propto\frac V{(V-V_T)^\alpha}$ dengan $\alpha\ge1$. Maka $N$ salinan yang masing-masing berjalan pada $\frac fN$ melakukan kerja yang sama dengan daya pengalihan $(1+o)\left(\frac{V_N}{V_1}\right)^2$ kali daya semula. Di sini $V_N$ memenuhi $t(V_N) = N\,t(V_1)$, dan $o$ adalah bagian rangkaian tambahan yang diperlukan. Nilainya selalu di bawah $1+o$. ¦ Let the gate delay be $t(V)\propto\frac V{(V-V_T)^\alpha}$ with $\alpha\ge1$. Then $N$ copies, each running at $\frac fN$, do the same work with a switching power of $(1+o)\left(\frac{V_N}{V_1}\right)^2$ times the original. Here $V_N$ satisfies $t(V_N) = N\,t(V_1)$, and $o$ is the share of extra circuitry needed. The value is always below $1+o$.
. **Asumsi:** pekerjaannya bisa dibagi sempurna, dan bocornya diabaikan. $V_1$ adalah tegangan rangkaian tunggalnya. ¦ **Assumption:** the work can be divided perfectly, and leakage is neglected. $V_1$ is the voltage of the single circuit.
. **Langkah 1: tegangannya.** Setiap salinan boleh $N$ kali lebih lambat. Untuk $V>V_T$ fungsi $t(V)$ terus turun, karena $\frac{V-V_T}V<1\le\alpha$. Jadi ada tepat satu $V_N<V_1$. ¦ **Step 1: the voltage.** Each copy may be $N$ times slower. For $V>V_T$ the function $t(V)$ falls steadily, because $\frac{V-V_T}V<1\le\alpha$. So there is exactly one $V_N<V_1$.
. **Langkah 2: dayanya.** Kapasitansi seluruhnya $N(1+o)C$, dan frekuensinya $\frac fN$: ¦ **Step 2: the power.** The total capacitance is $N(1+o)C$, and the frequency is $\frac fN$:
= P_N = N(1+o)C\,V_N^2\,\frac fN = (1+o)\left(\frac{V_N}{V_1}\right)^2P_1\qquad\blacksquare
. **Artinya.** Faktor $N$ saling menghapus. Seluruh penghematannya berasal dari tegangan yang lebih rendah, dan dibayar dengan luas chip. ¦ **What it means.** The factor $N$ cancels. The whole saving comes from the lower voltage, and it is paid for with chip area.
. **Batas berlakunya:** $V_N$ mendekati $V_T$ dan tidak bisa turun lebih jauh, sedangkan $N$ salinan bocor $N$ kali lebih banyak. Bagian pekerjaan yang tidak bisa dibagi ([hukum Amdahl](https://en.wikipedia.org/wiki/Amdahl%27s_law)) juga tetap berjalan pelan. ¦ **Where it stops:** $V_N$ approaches $V_T$ and cannot fall further, while $N$ copies leak $N$ times as much. The part of the work that cannot be divided ([Amdahl's law](https://en.wikipedia.org/wiki/Amdahl%27s_law)) also still runs slowly.
}
{= Sebuah rangkaian punya $V_1 = 1$ V, $V_T = 0.3$ V, $\alpha = 1.3$, dan tambahan 15%. Berapa dayanya dengan dua dan dengan empat salinan? ¦ A circuit has $V_1 = 1$ V, $V_T = 0.3$ V, $\alpha = 1.3$ and an overhead of 15%. What is its power with two and with four copies?
. **Dua salinan.** Dari $t(V_2) = 2t(V_1)$ didapat $V_2 = 0.565$ V. Dayanya $1.15\cdot0.319 = 0.37$ dari semula. ¦ **Two copies.** $t(V_2) = 2t(V_1)$ gives $V_2 = 0.565$ V. The power is $1.15\cdot0.319 = 0.37$ of the original.
. **Empat salinan.** $V_4 = 0.425$ V, dan dayanya 0.21 dari semula. ¦ **Four copies.** $V_4 = 0.425$ V, and the power is 0.21 of the original.
. **Artinya.** Langkah pertama menghemat 63%, dan langkah kedua hanya 16% lagi dari daya semula. Inilah alasan prosesor berhenti mengejar frekuensi yang lebih tinggi dan mulai menambah inti sekitar tahun 2005. ¦ **What it means.** The first step saves 63%, and the second only a further 16% of the original power. This is why processors stopped chasing higher frequencies and started adding cores around 2005.
}
# Pelan atau tidur? ¦ Slow or asleep?
: DVFS :: dynamic voltage and frequency scaling, mengubah tegangan dan frekuensi sebuah mesin selama bekerja, menurut kebutuhan. ¦ dynamic voltage and frequency scaling, changing the voltage and frequency of a machine while it runs, as needed.
{! Kerja sebesar $W$ harus selesai sebelum tenggat $D$ dengan daya $P(s)$ yang **cembung** dalam kecepatan $s$. Kalau mesinnya memang harus menyala sampai tenggat, kecepatan tetap $\frac WD$ memakai energi yang paling sedikit. ¦ Work $W$ has to be finished before a deadline $D$ with a power $P(s)$ that is **convex** in the speed $s$. If the machine must stay on until the deadline anyway, the constant speed $\frac WD$ uses the least energy.
. **Asumsi:** kecepatannya bisa diatur sembarang, dan mengubahnya tidak memakai energi. ¦ **Assumption:** the speed can be set to any value, and changing it costs no energy.
. **Langkah 1.** Kerjanya $\int_0^Ds(t)\,dt=W$, sehingga kecepatan rata-ratanya $\frac WD$. ¦ **Step 1.** The work is $\int_0^Ds(t)\,dt=W$, so the average speed is $\frac WD$.
. **Langkah 2: ketaksamaan Jensen.** Untuk fungsi yang cembung rata-rata nilainya sekurang-kurangnya nilai di rata-ratanya: ¦ **Step 2: Jensen's inequality.** For a convex function the average of its values is at least its value at the average:
= \frac1D\int_0^DP(s(t))\,dt\ge P\!\left(\frac1D\int_0^Ds\,dt\right) = P\!\left(\frac WD\right)\qquad\blacksquare
. **Artinya.** Bekerja cepat sebentar lalu pelan selalu lebih boros daripada bekerja dengan kecepatan yang rata. ¦ **What it means.** Working fast for a while and then slowly always uses more energy than working at an even speed.
. **Batas berlakunya:** kalau mesinnya boleh **dimatikan** setelah selesai, dayanya di $s = 0$ melompat ke nol, dan $P$ tidak lagi cembung. Lalu bukti berikutnya yang berlaku. ¦ **Where it stops:** if the machine may be **switched off** when it is done, the power at $s = 0$ jumps to zero, and $P$ is no longer convex. Then the next proof applies.
}
{! Dengan daya $P(s) = P_0+ks^3$ selama menyala dan nol selama mati, energi per kerja paling kecil di kecepatan kritis $s^* = \sqrt[3]{\frac{P_0}{2k}}$. Bekerja lebih pelan daripada itu selalu memakai lebih banyak energi. ¦ With a power $P(s) = P_0+ks^3$ while on and zero while off, the energy per unit of work is smallest at the critical speed $s^* = \sqrt[3]{\frac{P_0}{2k}}$. Working slower than that always uses more energy.
. **Asumsi:** tidur dan bangun tidak memakai energi. Tegangannya sebanding dengan $s$, sehingga daya pengalihannya $\propto V^2s\propto s^3$. $P_0$ adalah daya tetap selama mesin menyala, dan $k$ tetapan. ¦ **Assumption:** sleeping and waking cost no energy. The voltage is proportional to $s$, so the switching power goes as $V^2s\propto s^3$. $P_0$ is the fixed power while the machine is on, and $k$ is a constant.
. **Langkah 1.** Energi per kerja adalah daya dibagi kecepatan: $\frac{P(s)}s = \frac{P_0}s+ks^2$. ¦ **Step 1.** The energy per unit of work is the power divided by the speed: $\frac{P(s)}s = \frac{P_0}s+ks^2$.
. **Langkah 2.** Turunannya nol kalau $2ks = \frac{P_0}{s^2}$. Fungsinya cembung, sehingga di bawah $s^*$ energinya naik kembali. $\blacksquare$ ¦ **Step 2.** The derivative vanishes when $2ks = \frac{P_0}{s^2}$. The function is convex, so below $s^*$ the energy rises again. $\blacksquare$
. **Artinya.** Makin besar daya tetapnya, makin menguntungkan bekerja cepat lalu mati. ¦ **What it means.** The larger the fixed power, the more it pays to work fast and then switch off.
. **Batas berlakunya:** $P_0$ harus mencakup semua yang ikut menyala, seperti memori, layar, dan rangkaian catunya. Karena itu "cepat selesai lalu tidur" sering lebih hemat di telepon genggam. ¦ **Where it stops:** $P_0$ has to include everything that stays on with it, such as the memory, the screen and the supply circuit. This is why "finish fast, then sleep" often saves energy in a phone.
}
& ic-dvfs Energi per kerja terhadap kecepatan, untuk mesin yang boleh tidur dan yang harus tetap menyala. Geser daya tetapnya. ¦ Energy per unit of work against speed, for a machine that may sleep and one that must stay on. Slide the fixed power.
{= Sebuah mesin punya $P_0 = 0.2$ dan $k = 0.8$, sehingga dayanya 1 W di kecepatan penuh $s = 1$. Berapa kecepatan terbaiknya? Berapa energi per kerjanya di $s=1$, $s^*$, dan 0.25? ¦ A machine has $P_0 = 0.2$ and $k = 0.8$, so its power is 1 W at the full speed $s = 1$. What is its best speed? What is its energy per unit of work at $s=1$, $s^*$ and 0.25?
. **Kecepatannya.** $s^* = \sqrt[3]{0.125} = 0.5$. ¦ **The speed.** $s^* = \sqrt[3]{0.125} = 0.5$.
. **Energinya.** Berturut-turut $1.0$, $\frac{0.2+0.1}{0.5} = 0.6$, dan $\frac{0.2+0.0125}{0.25} = 0.85$. ¦ **The energy.** In turn $1.0$, $\frac{0.2+0.1}{0.5} = 0.6$ and $\frac{0.2+0.0125}{0.25} = 0.85$.
. **Artinya.** Setengah kecepatan menghemat 40%, tetapi seperempat kecepatan membuang sebagian besar penghematan itu. ¦ **What it means.** Half speed saves 40%, but a quarter of the speed gives most of that saving back.
}
# Memutus catu ¦ Cutting the supply
. Blok yang tidur masih bocor selama catunya tersambung. ¦ A sleeping block still leaks as long as its supply is connected.
: Clock gating :: menghentikan clock sebuah blok. Pengalihannya berhenti dan isi registernya tetap, tetapi bocornya tetap ada. ¦ stopping the clock of a block. Its switching stops and its registers keep their content, but the leakage remains.
: Power gating :: memutus catu sebuah blok dengan transistor yang besar. Bocornya hampir hilang, tetapi isi registernya juga hilang. ¦ cutting the supply of a block with a large transistor. The leakage almost disappears, but so does the content of the registers.
. Menyalakan kembali blok itu memerlukan energi $E_{nyala}$, karena semua kapasitansinya harus diisi lagi. Power gating karena itu hanya menguntungkan kalau tidurnya lebih lama daripada $\frac{E_{nyala}}{P_{bocor}}$. Untuk 2 nJ dan 10 mW batasnya 200 ns. ¦ Turning the block on again takes an energy $E_{on}$, because all its capacitance has to be charged again. Power gating therefore pays only if the sleep lasts longer than $\frac{E_{on}}{P_{leak}}$. For 2 nJ and 10 mW the limit is 200 ns.
# Ringkasan ¦ Summary
| Pilihan ¦ Choice | Hasil ¦ Result |
| $N$ salinan yang pelan ¦ $N$ slow copies | daya $(1+o)\left(\frac{V_N}{V_1}\right)^2$ kali ¦ power $(1+o)\left(\frac{V_N}{V_1}\right)^2$ times |
| Mesin yang harus tetap menyala ¦ A machine that must stay on | kecepatan tetap $\frac WD$ ¦ constant speed $\frac WD$ |
| Mesin yang boleh mati ¦ A machine that may switch off | $s^* = \sqrt[3]{\frac{P_0}{2k}}$, lalu tidur ¦ $s^* = \sqrt[3]{\frac{P_0}{2k}}$, then sleep |
| Power gating | impas setelah $\frac{E_{nyala}}{P_{bocor}}$ ¦ breaks even after $\frac{E_{on}}{P_{leak}}$ |
# Tantangan ¦ Challenges
{ **Efek tumpukan.** Dua NMOS yang mati secara seri bocor jauh lebih sedikit daripada satu NMOS. Arus setiap transistor sebanding dengan $e^{(v_{gs}+\eta v_{ds})/nU}(1-e^{-v_{ds}/U})$. Di sini $\eta$ adalah faktor DIBL, $n = 1.5$, $U = 25.85$ mV tegangan termal, dan $V = 1$ V. Berapa tegangan simpul tengahnya, dan berapa kali bocornya berkurang, untuk $\eta = 0$ dan $\eta = 0.1$? ¦ **The stack effect.** Two switched-off NMOS in series leak much less than one. The current of each transistor is proportional to $e^{(v_{gs}+\eta v_{ds})/nU}(1-e^{-v_{ds}/U})$. Here $\eta$ is the DIBL factor, $n = 1.5$, $U = 25.85$ mV the thermal voltage, and $V = 1$ V. What is the voltage of the middle node, and by what factor does the leakage fall, for $\eta = 0$ and $\eta = 0.1$?
. **Langkah 1: samakan arusnya.** Sebut $x$ tegangan simpul tengah. Untuk transistor atas $v_{gs} = -x$ dan $v_{ds} = 1-x$, untuk yang bawah $v_{gs} = 0$ dan $v_{ds} = x$: ¦ **Step 1: equate the currents.** Call $x$ the voltage of the middle node. For the top transistor $v_{gs} = -x$ and $v_{ds} = 1-x$, for the bottom one $v_{gs} = 0$ and $v_{ds} = x$:
= e^{(-x+\eta(1-x))/nU} = e^{\eta x/nU}\left(1-e^{-x/U}\right)
. **Langkah 2: hitung.** Untuk $\eta = 0$ didapat $x = 22$ mV, dan bocornya hanya 1.75 kali lebih kecil. Untuk $\eta = 0.1$ didapat $x = 85$ mV, dan bocornya **11 kali** lebih kecil. $\blacksquare$ ¦ **Step 2: compute.** For $\eta = 0$ we get $x = 22$ mV, and the leakage is just 1.75 times smaller. For $\eta = 0.1$ we get $x = 85$ mV, and the leakage is **11 times** smaller. $\blacksquare$
. **Artinya.** Ada dua sebab: tegangan gerbang ke source transistor atas menjadi negatif, dan transistor bawah tidak lagi merasakan drain 1 V. Chip yang tidur bisa memilih masukan yang mematikan sebanyak mungkin tumpukan. ¦ **What it means.** There are two causes: the gate-source voltage of the top transistor becomes negative, and the bottom one no longer feels a drain at 1 V. A sleeping chip can choose the inputs that turn off as many stacks as possible.
}
{ **Hanya dua kecepatan.** Sebuah mesin hanya punya kecepatan 1 dan 0.6, dan memerlukan rata-rata 0.8. Buktikan bahwa campuran keduanya adalah pilihan terbaik, dan hitung kerugiannya terhadap kecepatan tetap 0.8 dengan $P = s^3$. ¦ **Only two speeds.** A machine has only the speeds 1 and 0.6, and needs an average of 0.8. Prove that a mixture of the two is the best choice, and compute its loss against a constant speed of 0.8 with $P = s^3$.
. **Langkah 1: campurannya.** Setengah waktu untuk masing-masing: $\frac{1+0.216}2 = 0.608$, dibandingkan dengan $0.512$. Kerugiannya 19%. ¦ **Step 1: the mixture.** Half the time at each: $\frac{1+0.216}2 = 0.608$, compared with $0.512$. The loss is 19%.
. **Langkah 2: yang terbaik.** Campuran beberapa kecepatan memberi titik rata-rata di selubung cembung titik-titik $(s,P)$, sehingga tidak pernah di bawah tepi bawah selubung itu. Tepi bawah di atas $s=0.8$ menghubungkan kedua kecepatan yang **bertetangga** dengannya, di sini 0.6 dan 1. $\blacksquare$ ¦ **Step 2: the best.** A mixture of several speeds gives an average point in the convex hull of the points $(s,P)$, so never below the lower edge of that hull. The lower edge above $s=0.8$ joins the two speeds **next to** it, here 0.6 and 1. $\blacksquare$
}
{ **Penggeser level.** Sebuah blok dengan catu 0.6 V menggerakkan blok dengan catu 1 V. Mengapa inverter biasa di perbatasannya bocor, dan mengapa arah sebaliknya tidak menjadi masalah? Berapa arusnya untuk $k_p = 100$ µA/V² dan $V_T = 0.3$ V? ¦ **Level shifters.** A block with a 0.6 V supply drives a block with a 1 V supply. Why does an ordinary inverter at the border leak, and why is the opposite direction no problem? What is the current for $k_p = 100$ µA/V² and $V_T = 0.3$ V?
. **Langkah 1: dari 0.6 V ke 1 V.** Masukan 0.6 V yang berarti 1 masih menyisakan $1-0.6-0.3 = 0.1$ V di atas ambang PMOS. Arusnya $\frac{100}2\cdot0.01 = 0.5$ µA per gerbang, terus-menerus. Diperlukan rangkaian khusus yang menaikkan levelnya. ¦ **Step 1: from 0.6 V to 1 V.** An input of 0.6 V, which stands for 1, still leaves $1-0.6-0.3 = 0.1$ V above the threshold of the PMOS. The current is $\frac{100}2\cdot0.01 = 0.5$ µA per gate, all the time. A special circuit that raises the level is needed.
. **Langkah 2: dari 1 V ke 0.6 V.** Masukan 1 V hanya mematikan PMOS lebih kuat. Yang perlu diperiksa hanyalah apakah oksida gerbangnya tahan terhadap tegangan itu. $\blacksquare$ ¦ **Step 2: from 1 V to 0.6 V.** An input of 1 V just turns the PMOS off more firmly. All that needs checking is whether its gate oxide withstands that voltage. $\blacksquare$
}
? Empat salinan bekerja pada tegangan yang **sama** dengan seperempat frekuensi. Bagaimana daya pengalihannya dibandingkan dengan satu rangkaian? ¦ Four copies work at the **same** voltage and a quarter of the frequency. How does their switching power compare with that of one circuit?
+ Sama ¦ The same
- Seperempat ¦ A quarter
- Empat kali ¦ Four times
- Seperenam belas ¦ A sixteenth
^ Penghematannya hanya berasal dari tegangan. ¦ The saving comes from the voltage alone.
? Sebuah mesin punya $P_0 = 1.6$ dan $k = 0.1$. Berapa kecepatan kritisnya? ¦ A machine has $P_0 = 1.6$ and $k = 0.1$. What is its critical speed?
+ 2
- 0.5
- 8
- 1
^ $\sqrt[3]{8}$.
? Sebuah mesin tidak bocor dan tidak punya daya tetap. Apa cara terbaik untuk menyelesaikan kerjanya sebelum tenggat? ¦ A machine has no leakage and no fixed power. What is the best way to finish its work by the deadline?
+ Sepelan mungkin ¦ As slowly as possible
- Secepat mungkin, lalu tidur ¦ As fast as possible, then sleep
- Berganti-ganti cepat dan pelan ¦ Alternating between fast and slow
- Tidak ada bedanya ¦ It makes no difference
^ $s^* = 0$.
? Sebuah blok memerlukan 5 nJ untuk menyala kembali dan bocor 20 mW. Apakah mematikannya selama 100 ns menguntungkan? ¦ A block needs 5 nJ to turn on again and leaks 20 mW. Does it pay to switch it off for 100 ns?
+ Tidak, energinya justru bertambah ¦ No, it uses more energy
- Ya, energinya berkurang ¦ Yes, it uses less energy
- Tepat impas ¦ It breaks exactly even
- Ya, berapa pun lamanya ¦ Yes, however long the sleep
^ Impasnya baru di 250 ns. ¦ Break-even comes only at 250 ns.
? Apa bedanya clock gating dan power gating? ¦ What is the difference between clock gating and power gating?
+ Clock gating tidak menghentikan bocor ¦ Clock gating does not stop leakage
- Clock gating menghapus isi register ¦ Clock gating erases the registers
- Power gating hanya mengurangi pengalihan ¦ Power gating only reduces switching
- Keduanya sama ¦ The two are the same
^ Karena isinya tetap, clock gating bisa dipakai dari siklus ke siklus. ¦ Because the content stays, clock gating can be used from cycle to cycle.
? Mengapa DVFS kurang berguna kalau catunya sudah 0.7 V? ¦ Why is DVFS less useful when the supply is already 0.7 V?
+ Karena jarak ke $V_T$ tinggal sedikit ¦ Because little distance to $V_T$ is left
- Karena kapasitansinya hilang ¦ Because the capacitance disappears
- Karena frekuensinya tidak bisa diubah ¦ Because the frequency cannot be changed
- Karena bocornya nol ¦ Because the leakage is zero
^ Sedikit penurunan tegangan sudah membuatnya jauh lebih lambat. ¦ A small drop in voltage already makes it much slower.
`),
lesson('ic-uji', 'ic-sistem', 'Pengujian chip ¦ Testing chips', 'Bab ini menjelaskan bagaimana setiap chip dari pabrik diperiksa dalam waktu sekitar satu detik, dan membuktikan masukan mana yang menemukan sebuah cacat. ¦ This chapter explains how every chip from the factory is checked within about a second, and proves which inputs reveal a defect.', String.raw`
. Ada dua pertanyaan yang mudah tertukar. **Verifikasi** bertanya: apakah rancangannya benar? Itu diperiksa [satu kali, sebelum chip dibuat](#/chips/lessons/kenapa-verifikasi). **Pengujian** bertanya: apakah chip yang satu ini rusak? Itu harus diperiksa untuk setiap chip dari pabrik, karena [sebagian pasti cacat](#/electronics/lessons/fb-alur). ¦ Two questions are easily confused. **Verification** asks: is the design right? That is checked [once, before the chip is made](#/chips/lessons/kenapa-verifikasi). **Testing** asks: is this particular chip broken? That has to be checked for every chip from the factory, because [some are bound to be defective](#/electronics/lessons/fb-alur).
. Memeriksa semua masukan tidak mungkin: rangkaian dengan 64 masukan punya $2^{64}$ kemungkinan. Kita memerlukan daftar cacat yang pendek dan sedikit masukan yang menemukan semuanya. ¦ Checking all inputs is impossible: a circuit with 64 inputs has $2^{64}$ possibilities. We need a short list of faults, and a few inputs that find them all.
# Model stuck-at ¦ The stuck-at model
: Model stuck-at ¦ Stuck-at model :: anggapan bahwa sebuah cacat membuat tepat satu kawat selalu bernilai 0 (s-a-0) atau selalu bernilai 1 (s-a-1). ¦ the assumption that a defect makes exactly one wire always 0 (s-a-0) or always 1 (s-a-1).
: Vektor uji ¦ Test vector :: satu set nilai untuk semua masukan. Ia menangkap sebuah cacat kalau keluaran chip yang cacat berbeda dari keluaran chip yang sehat. ¦ one set of values for all inputs. It catches a fault if the output of the faulty chip differs from the output of a healthy chip.
: Cakupan ¦ Coverage :: bagian dari semua cacat di model itu yang tertangkap oleh sekumpulan vektor. ¦ the share of all faults in the model that a set of vectors catches.
. Dengan $w$ kawat hanya ada $2w$ cacat yang harus dicari, padahal cara sebuah chip bisa rusak jauh lebih banyak. Pengalaman menunjukkan bahwa vektor yang menangkap semua cacat stuck-at juga menangkap sebagian besar cacat yang sesungguhnya. ¦ With $w$ wires there are only $2w$ faults to look for, although a chip can break in many more ways. Experience shows that vectors which catch all stuck-at faults also catch most real defects.
. Tulis $f|_{w=0}$ untuk fungsi rangkaian kalau kawat $w$ dipaksa ke 0, dan $\oplus$ untuk XOR. ¦ Write $f|_{w=0}$ for the function of the circuit when wire $w$ is forced to 0, and $\oplus$ for XOR.
{! Vektor $x$ menangkap kawat $w$ yang terpaku di 0 tepat kalau $w(x) = 1$ **dan** $f$ peka terhadap $w$ di $x$: $w\cdot\left(f|_{w=0}\oplus f|_{w=1}\right) = 1$. Kalau tidak ada vektor yang menangkap cacat itu, kawatnya **mubazir** (tidak diperlukan untuk fungsinya). ¦ A vector $x$ catches wire $w$ stuck at 0 exactly when $w(x) = 1$ **and** $f$ is sensitive to $w$ at $x$: $w\cdot\left(f|_{w=0}\oplus f|_{w=1}\right) = 1$. If no vector catches the fault, the wire is **redundant** (not needed for the function).
. **Asumsi:** rangkaiannya kombinasional, dan hanya ada satu cacat. ¦ **Assumption:** the circuit is combinational, and there is only one fault.
. **Langkah 1: bandingkan.** Chip yang sehat menghitung $f|_{w=w(x)}$, dan chip yang cacat $f|_{w=0}$. Keduanya hanya berbeda kalau $w(x) = 1$ dan $f|_{w=1}\ne f|_{w=0}$. Itulah rumusnya. ¦ **Step 1: compare.** The healthy chip computes $f|_{w=w(x)}$, and the faulty one $f|_{w=0}$. They differ only if $w(x) = 1$ and $f|_{w=1}\ne f|_{w=0}$. That is the formula.
. **Langkah 2: tidak ada vektornya.** Kalau tidak ada $x$ yang memenuhinya, mengganti $w$ dengan tetapan 0 tidak mengubah fungsinya sama sekali. Rangkaian yang membuat $w$ bisa dibuang. $\blacksquare$ ¦ **Step 2: no such vector.** If no $x$ satisfies it, replacing $w$ by the constant 0 does not change the function at all. The logic that produces $w$ can be removed. $\blacksquare$
. **Artinya.** Vektor uji harus melakukan dua hal: memberi kawat itu nilai yang berlawanan dengan cacatnya, dan membawa perbedaannya sampai ke keluaran. ¦ **What it means.** A test vector has to do two things: give the wire the value opposite to its fault, and carry the difference all the way to an output.
. **Batas berlakunya:** mencari $x$ adalah persoalan SAT, yang dalam kasus terburuk NP-lengkap. Cacat yang sesungguhnya juga bisa berupa hubung singkat di antara dua kawat, atau jalur yang hanya terlalu lambat. ¦ **Where it stops:** finding $x$ is a SAT problem, which is NP-complete in the worst case. Real defects can also be a short between two wires, or a path that is merely too slow.
}
{= Sebuah rangkaian menghitung $f = ab+\bar ac+bc$. Vektor mana yang menangkap keluaran gerbang $bc$ yang terpaku di 0? ¦ A circuit computes $f = ab+\bar ac+bc$. Which vector catches the output of the gate $bc$ stuck at 0?
. **Syarat pertama.** $bc = 1$, sehingga $b = c = 1$. ¦ **The first condition.** $bc = 1$, so $b = c = 1$.
. **Syarat kedua.** Supaya perbedaannya terlihat, suku yang lain harus nol. $ab = 0$ berarti $a = 0$, tetapi lalu $\bar ac = 1$. Jadi tidak ada vektor seperti itu. ¦ **The second condition.** For the difference to show, the other terms must be zero. $ab = 0$ means $a = 0$, but then $\bar ac = 1$. So no such vector exists.
. **Artinya.** Secara logika gerbang $bc$ mubazir. Ia dipasang untuk mencegah pulsa pendek di keluaran saat $a$ berganti, dan hal itu tidak bisa diuji dengan model ini. ¦ **What it means.** Logically the gate $bc$ is redundant. It is there to prevent a short pulse at the output when $a$ changes, and that cannot be tested with this model.
}
# Berapa vektor yang diperlukan? ¦ How many vectors are needed?
{! Di rangkaian gerbang AND, OR, NAND, NOR, dan NOT **tanpa cabang**, setiap kumpulan vektor yang menangkap semua cacat di masukan luarnya juga menangkap semua cacat tunggal di dalamnya. ¦ In a circuit of AND, OR, NAND, NOR and NOT gates **without fan-out**, every set of vectors that catches all faults at the outer inputs also catches all single faults inside.
. **Asumsi:** setiap kawat menuju ke tepat satu gerbang. ¦ **Assumption:** every wire leads to exactly one gate.
. **Langkah 1: rencananya.** Cukup ditunjukkan untuk satu gerbang: kalau semua cacat di masukannya tertangkap, kedua cacat di keluarannya juga tertangkap. Ambil gerbang NAND. ¦ **Step 1: the plan.** It is enough to show this for one gate: if all faults at its inputs are caught, both faults at its output are caught too. Take a NAND gate.
. **Langkah 2: keluaran s-a-1.** Kalau satu masukannya terpaku di 0, keluarannya selalu 1. Itu **persis sama** dengan keluaran yang terpaku di 1, sehingga tertangkap oleh vektor yang sama. ¦ **Step 2: output s-a-1.** If one of its inputs is stuck at 0, the output is always 1. That is **exactly the same** as an output stuck at 1, so the same vector catches it.
. **Langkah 3: keluaran s-a-0.** Vektor yang menangkap satu masukan s-a-1 harus memberi masukan itu 0 dan yang lain 1. Keluaran yang sehat 1 dan yang cacat 0, dan perbedaan itu sampai ke luar. Vektor yang sama karena itu menangkap keluaran s-a-0. ¦ **Step 3: output s-a-0.** A vector that catches one input s-a-1 must set that input to 0 and the others to 1. The healthy output is 1 and the faulty one 0, and that difference reaches the outside. The same vector therefore catches the output s-a-0.
. **Langkah 4.** Gerbang yang lain bekerja serupa. Induksi dari masukan ke keluaran memberi hasilnya. $\blacksquare$ ¦ **Step 4.** The other gates work in the same way. Induction from the inputs to the outputs gives the result. $\blacksquare$
. **Artinya.** Kita tidak perlu memikirkan setiap kawat di dalam. Beberapa titik saja sudah cukup. ¦ **What it means.** We do not have to think about every wire inside. A few points are enough.
. **Batas berlakunya:** kalau sebuah kawat bercabang, setiap cabangnya perlu diuji sendiri. Pengaruhnya bisa saling menutupi di tempat jalurnya bertemu kembali. Titik yang harus diperiksa menjadi masukan luar **dan** semua cabangnya. ¦ **Where it stops:** if a wire branches, every branch needs a test of its own. The effects can mask each other where the paths meet again. The points to check become the outer inputs **and** all the branches.
}
. Rangkaian c17, dengan enam gerbang NAND, adalah contoh terkecil di kumpulan rangkaian uji ISCAS. Program berikut mencoba semua cacatnya: ¦ The circuit c17, with six NAND gates, is the smallest example in the ISCAS collection of test circuits. The following program tries all of its faults:
$ uji.py
> uji
. Empat vektor yang dipilih menangkap semuanya. Vektor acak memerlukan rata-rata empat kali lebih banyak, karena beberapa cacat jarang terlihat. ¦ Four chosen vectors catch everything. Random vectors take four times as many on average, because a few of the faults rarely show.
# Rantai scan ¦ Scan chains
. Pembahasan tadi hanya berlaku untuk rangkaian kombinasional. Chip yang sesungguhnya punya sejuta register, tetapi hanya beberapa ratus pin. Bagaimana kita memberi nilai kepada kawat yang jauh di dalam, dan melihat hasilnya? ¦ What we have said so far applies only to combinational circuits. A real chip has a million registers but only a few hundred pins. How do we give a value to a wire deep inside, and see the result?
: Rantai scan ¦ Scan chain :: semua flip-flop yang dihubungkan menjadi satu register geser selama mode uji. ¦ all flip-flops connected into one shift register during test mode.
. Pengujiannya berjalan dalam tiga langkah. Keadaan apa pun digeser masuk ke flip-flopnya, chip bekerja satu siklus seperti biasa, lalu hasilnya digeser keluar. Dengan cara ini persoalan yang sekuensial menjadi kombinasional. ¦ The test runs in three steps. Any state is shifted into the flip-flops, the chip works normally for one cycle, and then the result is shifted out. This turns a sequential problem into a combinational one.
{= Sebuah chip punya sejuta flip-flop, diuji dengan 10 000 vektor, dan menggeser pada 50 MHz. Berapa waktu ujinya dengan 1 rantai dan dengan 1000 rantai? ¦ A chip has a million flip-flops, is tested with 10,000 vectors, and shifts at 50 MHz. What is the test time with 1 chain and with 1000 chains?
. **Satu rantai.** Setiap vektor menggeser sepanjang rantainya. Vektor yang baru masuk bersamaan dengan hasil lama yang keluar. Jadi $10^6\cdot10^4 = 10^{10}$ siklus, atau 200 s. ¦ **One chain.** Each vector shifts through the length of the chain. The new vector goes in while the old result comes out. So $10^6\cdot10^4 = 10^{10}$ cycles, or 200 s.
. **Seribu rantai.** Rantainya seribu kali lebih pendek: 0.2 s. ¦ **A thousand chains.** Each chain is a thousand times shorter: 0.2 s.
. **Artinya.** Alat uji dibayar per detik, sehingga ini menentukan apakah chipnya bisa dijual dengan untung. ¦ **What it means.** Testers are paid for by the second, so this decides whether the chip can be sold at a profit.
}
& ic-uji Cakupan terhadap banyaknya vektor acak, untuk rangkaian dengan cacat yang mudah dan yang sulit terlihat. Geser banyaknya masukan gerbang yang tersulit. ¦ Coverage against the number of random vectors, for a circuit with faults that are easy and hard to see. Slide the number of inputs of the hardest gate.
# Ringkasan ¦ Summary
| Pertanyaan ¦ Question | Jawaban ¦ Answer |
| Banyaknya cacat di model stuck-at ¦ Number of faults in the stuck-at model | $2w$ untuk $w$ kawat ¦ $2w$ for $w$ wires |
| Vektor untuk $w$ terpaku di 0 ¦ Vector for $w$ stuck at 0 | $w\cdot\left(f\vert_{w=0}\oplus f\vert_{w=1}\right) = 1$ |
| Titik yang harus diperiksa ¦ Points to check | masukan luar dan cabang ¦ outer inputs and branches |
| Peluang lolos setelah $N$ vektor acak ¦ Chance of escaping $N$ random vectors | $(1-p)^N$ |
. Di sini $p$ adalah peluang bahwa satu vektor acak menangkap cacat itu. ¦ Here $p$ is the probability that one random vector catches the fault.
# Tantangan ¦ Challenges
{ **Sulit ditemukan secara acak.** Sebuah chip menguji dirinya sendiri dengan vektor acak (built-in self-test, BIST). Di dalamnya ada gerbang AND dengan 16 masukan. Berapa vektor yang diperlukan supaya keluarannya yang s-a-0 tertangkap dengan peluang 99%? Bagaimana cara memperbaikinya? ¦ **Hard to find at random.** A chip tests itself with random vectors (built-in self-test, BIST). It contains an AND gate with 16 inputs. How many vectors are needed so that its output s-a-0 is caught with a probability of 99%? How can this be improved?
. **Langkah 1.** Hanya satu dari 65 536 vektor yang menangkapnya, yaitu yang semua masukannya 1. Jadi $N = \frac{\ln0.01}{\ln(1-2^{-16})} = 302$ ribu. ¦ **Step 1.** Only one of 65,536 vectors catches it, the one with all inputs at 1. So $N = \frac{\ln0.01}{\ln(1-2^{-16})} = 302$ thousand.
. **Langkah 2.** Belah gerbang itu menjadi dua AND dengan 8 masukan, dan buat titik tengahnya bisa diamati. Masing-masing hanya memerlukan $4.6\cdot256\approx1200$ vektor. $\blacksquare$ ¦ **Step 2.** Split the gate into two ANDs with 8 inputs each, and make the point between them observable. Each needs only $4.6\cdot256\approx1200$ vectors. $\blacksquare$
}
{ **Tanda tangan.** Hasil sejuta vektor diringkas menjadi 32 bit dengan register geser umpan balik linear. Ringkasan itu disebut tanda tangan. Buktikan bahwa chip yang rusak punya tanda tangan yang benar dengan peluang sekitar $2^{-32}$, kalau kesalahannya acak. ¦ **Signatures.** The results of a million vectors are compressed into 32 bits by a linear feedback shift register. This summary is called a signature. Prove that a faulty chip has the right signature with a probability of about $2^{-32}$, if its errors are random.
. **Langkah 1: linear.** Peringkasannya linear terhadap XOR. Tanda tangan chip yang rusak karena itu sama dengan tanda tangan yang benar XOR ringkasan pola kesalahannya. Chip itu hanya lolos kalau pola kesalahannya diringkas menjadi nol. ¦ **Step 1: linear.** The compression is linear with respect to XOR. The signature of a faulty chip is therefore the right signature XOR the compressed error pattern. The chip escapes only if its error pattern is compressed to zero.
. **Langkah 2: hitung polanya.** Pemetaannya dari $m$ bit ke 32 bit mencapai semua nilai. Untuk pemetaan linear setiap nilai lalu punya banyak asal yang sama, sehingga tepat $2^{m-32}$ pola menuju nol. Salah satunya adalah "tidak ada kesalahan". ¦ **Step 2: count the patterns.** The map from $m$ bits to 32 bits reaches every value. For a linear map every value then has equally many origins, so exactly $2^{m-32}$ patterns lead to zero. One of them is "no error".
. **Langkah 3.** Bagian yang lolos adalah $\frac{2^{m-32}-1}{2^m-1}\approx2^{-32}$. $\blacksquare$ ¦ **Step 3.** The share that escapes is $\frac{2^{m-32}-1}{2^m-1}\approx2^{-32}$. $\blacksquare$
}
{ **Terlalu lambat, bukan salah.** Sebuah kontak dengan hambatan yang tinggi membuat satu jalur 200 ps lebih lambat. Mengapa vektor stuck-at bisa meloloskannya, dan apa yang diperlukan untuk menemukannya? ¦ **Too slow, not wrong.** A contact with a high resistance makes one path 200 ps slower. Why can stuck-at vectors miss it, and what is needed to find it?
. **Langkah 1: mengapa lolos.** Uji scan berjalan pelan, sehingga nilainya masih sempat menjadi benar sebelum diambil. ¦ **Step 1: why it escapes.** A scan test runs slowly, so the value still has time to become right before it is captured.
. **Langkah 2: sepasang vektor.** Vektor pertama menyiapkan nilai yang lama, dan yang kedua mengubahnya. Dua tepi clock yang berjarak satu periode yang **sesungguhnya** lalu mengambil hasilnya. ¦ **Step 2: a pair of vectors.** The first vector sets up the old value, and the second changes it. Two clock edges one **real** period apart then capture the result.
. **Langkah 3: berapa banyak.** Banyaknya jalur tumbuh secara eksponensial. Karena itu yang diuji adalah apakah setiap simpul lambat naik atau lambat turun. Itu lagi-lagi hanya dua cacat per kawat. $\blacksquare$ ¦ **Step 3: how many.** The number of paths grows exponentially. So what is tested is whether each node is slow to rise or slow to fall. That is again only two faults per wire. $\blacksquare$
}
? Vektor mana yang menangkap masukan pertama gerbang AND 3 masukan yang s-a-1? ¦ Which vector catches the first input of a 3-input AND gate stuck at 1?
+ 011
- 111
- 000
- 100
^ Masukan itu diberi 0, dan yang lain 1 supaya perbedaannya terlihat. ¦ That input gets 0, and the others 1 so that the difference shows.
? Berapa vektor paling sedikit yang menguji gerbang NAND 3 masukan dengan lengkap? ¦ What is the least number of vectors that fully tests a 3-input NAND gate?
+ 4
- 8
- 2
- 6
^ 111, dan satu vektor untuk setiap masukan. ¦ 111, and one vector for each input.
? Apa artinya kalau tidak ada vektor yang menangkap sebuah cacat? ¦ What does it mean if no vector catches a fault?
+ Kawat itu mubazir untuk fungsinya ¦ The wire is redundant for the function
- Chipnya pasti rusak ¦ The chip is certainly broken
- Alat ujinya salah ¦ The tester is faulty
- Vektornya kurang banyak ¦ There are too few vectors
^ Fungsinya sama, dengan atau tanpa cacat itu. ¦ The function is the same with or without that fault.
? Apa yang diberikan oleh rantai scan? ¦ What does a scan chain provide?
+ Kemampuan mengatur dan mengamati setiap flip-flop ¦ The ability to set and observe every flip-flop
- Clock yang lebih cepat ¦ A faster clock
- Perbaikan otomatis ¦ Automatic repair
- Bukti bahwa rancangannya benar ¦ Proof that the design is right
^ Harganya satu multiplekser di setiap flip-flop. ¦ The price is one multiplexer per flip-flop.
? Sebuah cacat tertangkap oleh 1 dari 100 vektor acak. Berapa peluang cacat itu lolos dari 300 vektor? ¦ A fault is caught by 1 in 100 random vectors. What is the probability that it escapes 300 vectors?
+ 4.9%
- 1%
- 33%
- 0.1%
^ $0.99^{300}$.
? Sebuah chip lolos dari kumpulan uji dengan cakupan stuck-at 100%. Apa yang pasti tentang chip itu? ¦ A chip passes a set of tests with 100% stuck-at coverage. What is certain about that chip?
+ Chip itu bebas dari cacat stuck-at tunggal ¦ The chip is free of single stuck-at faults
- Chip itu bebas dari cacat apa pun ¦ The chip is free of any defect
- Rancangannya benar ¦ Its design is right
- Chip itu cukup cepat ¦ The chip is fast enough
^ Hanya itu yang tercakup oleh modelnya. ¦ That is all the model covers.
`),
];
