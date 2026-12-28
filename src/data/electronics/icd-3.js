// Digital IC design 10–13: latches and registers, metastability, wires, clock distribution. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const IC_TIME = [
lesson('ic-register', 'ic-waktu', 'Latch, register, dan meminjam waktu ¦ Latches, registers and time borrowing', 'Bab ini menjelaskan dari mana waktu setup sebuah flip-flop berasal, dan mengapa latch bisa memakai waktu yang terbuang di flip-flop. ¦ This chapter explains where the setup time of a flip-flop comes from, and why latches can use time that flip-flops waste.', String.raw`
. Rangkaian digital besar bekerja dalam langkah-langkah yang diatur oleh **clock**, sinyal yang naik dan turun secara teratur. Di setiap langkah hasil perhitungan disimpan, lalu dipakai di langkah berikutnya. Di bab [register dan clock](#/chips/lessons/sekuensial) waktu setup dan hold adalah angka dari lembar data. Di sini kita melihat bagaimana angka itu muncul dari rangkaiannya. ¦ Large digital circuits work in steps set by a **clock**, a signal that rises and falls regularly. In every step the results are stored and then used in the next step. In the chapter on [registers and clocks](#/chips/lessons/sekuensial) setup and hold times were figures from a data sheet. Here we see how these figures arise from the circuit.
: Setup $t_{su}$ :: waktu sebelum tepi clock saat data harus sudah tetap. ¦ the time before the clock edge at which the data must already be stable.
: Hold $t_h$ :: waktu setelah tepi clock saat data masih harus tetap. ¦ the time after the clock edge during which the data must still be stable.
: Clock ke Q $t_{cq}$ ¦ Clock-to-Q $t_{cq}$ :: waktu dari tepi clock sampai keluaran flip-flop berubah. ¦ the time from the clock edge until the output of the flip-flop changes.
# Dari latch ke flip-flop ¦ From latch to flip-flop
: Latch :: rangkaian dengan sebuah [gerbang transmisi](#/electronics/lessons/ic-pass) di depan dua inverter yang saling menyilang. Selama clocknya aktif latch itu **transparan**: keluarannya mengikuti masukannya. Selebihnya nilainya ditahan. ¦ a circuit with a [transmission gate](#/electronics/lessons/ic-pass) in front of two cross-coupled inverters. While its clock is active the latch is **transparent**: its output follows its input. At all other times it holds its value.
: Flip-flop :: dua latch berurutan dengan clock yang berlawanan. Yang pertama disebut master, yang kedua slave. Hanya nilai di tepi clock yang diteruskan. ¦ two latches in a row on opposite clocks. The first is called the master, the second the slave. Only the value at the clock edge is passed on.
. Selama clock 0 master transparan dan slave menahan. Saat clock naik master menutup dan slave membuka, sehingga nilai yang baru saja ditangkap master muncul di keluaran. ¦ While the clock is 0 the master is transparent and the slave holds. When the clock rises the master closes and the slave opens, so the value just caught by the master appears at the output.
| Waktu ¦ Time | Jalannya di dalam rangkaian ¦ The path in the circuit |
| Setup $t_{su}$ | Data harus sampai ke lingkaran inverter master: 1 gerbang transmisi dan 3 inverter ¦ Data must reach the inverter loop of the master: 1 transmission gate and 3 inverters |
| Clock ke Q $t_{cq}$ ¦ Clock-to-Q $t_{cq}$ | Data melewati slave: 1 gerbang transmisi dan 1 inverter ¦ Data passes the slave: 1 transmission gate and 1 inverter |
| Hold $t_h$ | Sekitar nol, karena gerbang master langsung menutup ¦ About zero, because the gate of the master closes at once |
# Setup bukan batas yang tajam ¦ Setup is not a sharp limit
. Kalau data datang makin dekat ke tepi clock, flip-flop tidak tiba-tiba gagal. Ia menjadi makin **lambat**. Lingkaran inverternya mulai lebih dekat ke [titik ragu](#/electronics/lessons/el-memori), dan memerlukan waktu lebih lama untuk mencapai 0 atau 1. ¦ When data arrives closer and closer to the clock edge, the flip-flop does not suddenly fail. It becomes **slower**. Its inverter loop starts nearer to the [undecided point](#/electronics/lessons/el-memori) and takes longer to reach 0 or 1.
. Jadi ada pertukaran. Kalau data boleh datang lebih lambat, logika di depannya mendapat waktu tambahan, tetapi keluarannya juga muncul lebih lambat. Kapan jumlah keduanya paling kecil? ¦ So there is a trade-off. If data may arrive later, the logic before it gains time, but the output also appears later. When is the sum of the two smallest?
{! Misalkan data datang $s$ sebelum tepi clock, dan $t_{cq}(s)$ membesar kalau $s$ mengecil. Waktu total dari data sampai Q, $s+t_{cq}(s)$, minimum di titik $\frac{dt_{cq}}{ds} = -1$. ¦ Let data arrive $s$ before the clock edge, with $t_{cq}(s)$ growing as $s$ shrinks. The total time from data to Q, $s+t_{cq}(s)$, is smallest at the point where $\frac{dt_{cq}}{ds} = -1$.
. **Asumsi:** $t_{cq}$ cembung dan bisa diturunkan. Sebagai contoh kita memakai model $t_{cq} = t_0-\tau_r\ln\left(1-e^{-(s-s_0)/\tau_r}\right)$, dengan $t_0$ tunda kalau data datang jauh lebih awal, $s_0$ saat data terakhir yang masih tertangkap, dan $\tau_r$ tetapan waktu lingkarannya. ¦ **Assumption:** $t_{cq}$ is convex and differentiable. As an example we use the model $t_{cq} = t_0-\tau_r\ln\left(1-e^{-(s-s_0)/\tau_r}\right)$, with $t_0$ the delay when data arrives very early, $s_0$ the last moment at which data is still caught, and $\tau_r$ the time constant of the loop.
. **Langkah 1: umum.** Turunan $s+t_{cq}$ adalah $1+\frac{dt_{cq}}{ds}$, yang nol di titik itu. Karena fungsinya cembung, titik itu minimum. ¦ **Step 1: in general.** The derivative of $s+t_{cq}$ is $1+\frac{dt_{cq}}{ds}$, which vanishes at that point. Because the function is convex, the point is a minimum.
. **Langkah 2: modelnya.** Tulis $y = \frac{s-s_0}{\tau_r}$. Syaratnya menjadi $\frac{e^{-y}}{1-e^{-y}} = 1$, sehingga $y = \ln2$. $\blacksquare$ ¦ **Step 2: the model.** Write $y = \frac{s-s_0}{\tau_r}$. The condition becomes $\frac{e^{-y}}{1-e^{-y}} = 1$, so $y = \ln2$. $\blacksquare$
. **Artinya.** Setup terbaik adalah $s_0+\tau_r\ln2$. Yang penting untuk sebuah rangkaian adalah jumlah setup dan clock ke Q, bukan masing-masing. ¦ **What it means.** The best setup is $s_0+\tau_r\ln2$. What matters for a circuit is the sum of setup and clock-to-Q, not each by itself.
. **Batas berlakunya:** lembar data biasanya memakai definisi lain, yaitu nilai $s$ saat $t_{cq}$ sudah naik 5% atau 10%. Definisi itu lebih aman, tetapi membuang sedikit waktu. ¦ **Where it stops:** data sheets usually use another definition, the $s$ at which $t_{cq}$ has grown by 5% or 10%. That definition is safer but wastes a little time.
}
& ic-setup Clock ke Q dan data ke Q terhadap waktu kedatangan data. Geser tetapan waktu lingkarannya. ¦ Clock-to-Q and data-to-Q against the arrival time of the data. Slide the time constant of the loop.
{= Sebuah flip-flop punya $t_0 = 30$ ps, $s_0 = 10$ ps, dan $\tau_r = 12$ ps. Berapa setup terbaiknya, dan berapa waktu yang dimakan flip-flop itu? ¦ A flip-flop has $t_0 = 30$ ps, $s_0 = 10$ ps and $\tau_r = 12$ ps. What is its best setup, and how much time does the flip-flop take?
. **Waktu setupnya.** $t_{su} = 10+12\ln2 = 18.3$ ps. ¦ **The setup time.** $t_{su} = 10+12\ln2 = 18.3$ ps.
. **Clock ke Q.** Di titik itu $1-e^{-y}=\frac12$, sehingga $t_{cq} = 30+12\ln2 = 38.3$ ps. ¦ **Clock-to-Q.** At that point $1-e^{-y}=\frac12$, so $t_{cq} = 30+12\ln2 = 38.3$ ps.
. **Artinya.** Setiap langkah clock membayar 56.6 ps, hampir empat inverter FO4, untuk penyimpanan saja. ¦ **What it means.** Every clock step pays 56.6 ps, almost four FO4 inverters, just for storage.
}
# Meminjam waktu ¦ Borrowing time
. Flip-flop seperti pintu yang terbuka sesaat. Data yang datang lebih awal harus menunggu, dan data yang terlambat ditolak. Latch seperti pintu yang terbuka selama setengah periode. Data yang datang setelah pintunya terbuka masih boleh lewat, dan waktu tambahan itu diambil dari tahap berikutnya. Ini disebut **meminjam waktu**. ¦ A flip-flop is like a door that opens for an instant. Data that arrives early has to wait, and late data is refused. A latch is like a door that stays open for half a period. Data that arrives after the door has opened may still pass, and the extra time is taken from the next stage. This is called **time borrowing**.
{! Sebuah lingkaran dengan $2m$ latch yang fasenya berselang-seling bekerja pada periode $T$ tepat kalau (1) jumlah tunda sepanjang lingkaran paling banyak $mT$, dan (2) setiap deretan $j$ tahap yang berurutan punya tunda total paling banyak $(j+1)\frac T2-t_{su}$. ¦ A loop of $2m$ latches with alternating phases works at a period $T$ exactly when (1) the total delay around the loop is at most $mT$, and (2) every run of $j$ consecutive stages has a total delay of at most $(j+1)\frac T2-t_{su}$.
. **Asumsi:** clocknya ideal, setengah periode 1 dan setengah periode 0. Tunda setiap tahap $D_i$ sudah mencakup tunda $t_{dq}$ latch dari data ke keluaran. Syarat hold terpenuhi. ¦ **Assumption:** the clock is ideal, half a period at 1 and half at 0. The delay $D_i$ of each stage includes the latch delay $t_{dq}$ from data to output. The hold condition is met.
. **Langkah 1: rekursinya.** Ukur saat kedatangan $a_i$ dari saat latch ke-$i$ terbuka. Data yang terlalu cepat menunggu, sehingga berangkat pada $\max(a_i,0)$. Latch berikutnya terbuka $\frac T2$ kemudian: ¦ **Step 1: the recursion.** Measure the arrival time $a_i$ from the moment latch $i$ opens. Data that is early waits, so it leaves at $\max(a_i,0)$. The next latch opens $\frac T2$ later:
= a_{i+1} = \max(a_i,0)+D_i-\tfrac T2
. **Langkah 2: buka rekursinya.** $a_{i+1}$ adalah nilai terbesar dari $\sum(D-\frac T2)$ di antara semua deretan tahap yang berakhir di tahap $i$. ¦ **Step 2: unroll it.** $a_{i+1}$ is the largest value of $\sum(D-\frac T2)$ among all runs of stages that end at stage $i$.
. **Langkah 3: satu putaran.** Satu putaran penuh menambah $\sum D-mT$. Kalau itu positif, keterlambatannya tumbuh tanpa batas. Kalau tidak, deretan yang lebih panjang daripada satu putaran tidak pernah menjadi yang terbesar. Ini syarat (1). ¦ **Step 3: one lap.** A full lap adds $\sum D-mT$. If that is positive, the lateness grows without bound. If not, runs longer than one lap are never the largest. This is condition (1).
. **Langkah 4: latchnya masih menerima.** Data diterima selama $a\le\frac T2-t_{su}$. Untuk deretan $j$ tahap itu berarti $\sum D\le(j+1)\frac T2-t_{su}$, yaitu syarat (2). $\blacksquare$ ¦ **Step 4: the latch still accepts.** Data is accepted as long as $a\le\frac T2-t_{su}$. For a run of $j$ stages this means $\sum D\le(j+1)\frac T2-t_{su}$, which is condition (2). $\blacksquare$
. **Artinya.** Dengan flip-flop tahap yang paling lambat menentukan periodenya. Dengan latch yang menentukan adalah rata-rata tahapnya. ¦ **What it means.** With flip-flops the slowest stage sets the period. With latches it is the average of the stages.
. **Batas berlakunya:** syarat hold menjadi lebih sulit. Pintu yang terbuka lama juga meloloskan data yang datang terlalu cepat. Karena itu kedua fase clocknya diberi jeda. ¦ **Where it stops:** the hold condition becomes harder. A door that stays open also lets through data that arrives too soon. This is why the two clock phases get a gap between them.
}
{= Sebuah lingkaran punya dua tahap dengan logika 300 ps dan 200 ps. Berapa periodenya dengan flip-flop yang memakan 56.6 ps, dan berapa dengan 4 latch ($t_{dq} = 20$ ps), kalau setiap logika dibagi dua? ¦ A loop has two stages with 300 ps and 200 ps of logic. What is its period with flip-flops that take 56.6 ps, and what with 4 latches ($t_{dq} = 20$ ps), if each block of logic is cut in half?
. **Flip-flop.** Tahap yang paling lambat menentukan: $300+56.6 = 357$ ps. ¦ **Flip-flops.** The slowest stage decides: $300+56.6 = 357$ ps.
. **Latch.** Syarat (1) dengan $m=2$: $\frac{300+200+4\cdot20}2 = 290$ ps. Syarat (2) terpenuhi, karena deretan dua tahap yang terburuk $340\le\frac32\cdot290-t_{su}$. ¦ **Latches.** Condition (1) with $m=2$: $\frac{300+200+4\cdot20}2 = 290$ ps. Condition (2) holds, because the worst run of two stages is $340\le\frac32\cdot290-t_{su}$.
. **Artinya.** Periodenya 19% lebih pendek. ¦ **What it means.** The period is 19% shorter.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Periode dengan flip-flop ¦ Period with flip-flops | $T\ge t_{cq}+t_{log}+t_{su}$ |
| Syarat hold ¦ Hold condition | $t_{cq,min}+t_{log,min}\ge t_h$ |
| Setup terbaik ¦ Best setup | $\frac{dt_{cq}}{ds}=-1$ |
| Periode lingkaran dengan $2m$ latch ¦ Period of a loop with $2m$ latches | $T\ge\frac{\sum D}m$ |
. Di tabel ini $t_{log}$ adalah tunda logika di antara dua flip-flop, dan indeks min berarti jalur yang paling cepat. ¦ In this table $t_{log}$ is the delay of the logic between two flip-flops, and the index min means the fastest path.
# Tantangan ¦ Challenges
{ **Mematikan clock.** Untuk menghemat daya seorang perancang menulis ‹assign gclk = clk & en›, sehingga clocknya hanya berjalan kalau ‹en› bernilai 1. Mengapa itu berbahaya, dan bagaimana satu latch menyelesaikannya? ¦ **Gating the clock.** To save power a designer writes ‹assign gclk = clk & en›, so that the clock runs only when ‹en› is 1. Why is that dangerous, and how does one latch solve it?
. **Langkah 1: bahayanya.** Kalau ‹en› berubah saat ‹clk› bernilai 1, keluaran AND berisi pulsa yang terlalu pendek. Flip-flop yang menerimanya bisa mengambil data di tengah periode atau menjadi ragu. ¦ **Step 1: the danger.** If ‹en› changes while ‹clk› is 1, the output of the AND contains a pulse that is too short. The flip-flops receiving it may sample in the middle of a period or become undecided.
. **Langkah 2: latch.** Lewatkan ‹en› ke sebuah latch yang transparan saat ‹clk› bernilai 0. Selama ‹clk› 1 latch itu menahan nilainya, sehingga AND tidak melihat perubahan. ‹en› juga boleh berubah sampai tepi naik, bukan hanya selama setengah periode. $\blacksquare$ ¦ **Step 2: a latch.** Pass ‹en› through a latch that is transparent while ‹clk› is 0. While ‹clk› is 1 the latch holds its value, so the AND sees no change. ‹en› may also change until the rising edge, not only during half a period. $\blacksquare$
}
{ **Hold tidak bisa ditawar.** Sebuah flip-flop dengan $t_{cq,min} = 25$ ps terhubung langsung ke flip-flop berikutnya, yang punya $t_h = 10$ ps dan menerima clock 40 ps lebih lambat (skew). Berapa tunda yang harus ditambahkan? Mengapa menurunkan frekuensi tidak membantu? ¦ **Hold is not negotiable.** A flip-flop with $t_{cq,min} = 25$ ps is connected directly to the next one, which has $t_h = 10$ ps and receives the clock 40 ps later (skew). How much delay must be added? Why does lowering the frequency not help?
. **Langkah 1.** Data yang baru tidak boleh sampai sebelum penerima selesai menahan data lama: $t_{cq,min}+t_{log,min}\ge t_h+t_{skew}$. Jadi diperlukan $50-25 = 25$ ps, sekitar dua buffer. ¦ **Step 1.** New data must not arrive before the receiver has finished holding the old data: $t_{cq,min}+t_{log,min}\ge t_h+t_{skew}$. So $50-25 = 25$ ps are needed, about two buffers.
. **Langkah 2.** Kedua ruas menyangkut tepi clock yang **sama**, sehingga $T$ tidak muncul. $\blacksquare$ ¦ **Step 2.** Both sides concern the **same** clock edge, so $T$ does not appear. $\blacksquare$
. **Artinya.** Chip yang melanggar setup masih bisa dijual dengan frekuensi yang lebih rendah. Chip yang melanggar hold tidak bisa dipakai sama sekali. ¦ **What it means.** A chip that violates setup can still be sold at a lower frequency. A chip that violates hold cannot be used at all.
}
{ **Latch dengan pulsa.** Flip-flopnya diganti satu latch yang hanya terbuka selama $w = 40$ ps. Waktu yang dimakannya tinggal $t_{dq} = 20$ ps. Berapa tunda logika **minimum** yang diperlukan, dengan $t_{cq,min} = 25$ ps dan $t_h = 10$ ps? ¦ **A pulsed latch.** The flip-flop is replaced by a single latch that is open for only $w = 40$ ps. The time it takes falls to $t_{dq} = 20$ ps. What is the **minimum** logic delay needed, with $t_{cq,min} = 25$ ps and $t_h = 10$ ps?
. **Langkah 1.** Data baru berangkat di awal pulsa. Data itu tidak boleh sampai ke latch berikutnya sebelum pulsanya berakhir dan waktu holdnya lewat: $25+t_{min}\ge40+10$. ¦ **Step 1.** New data leaves at the start of the pulse. It must not reach the next latch before the pulse has ended and the hold time has passed: $25+t_{min}\ge40+10$.
. **Langkah 2.** Jadi setiap jalur harus punya tunda sekurang-kurangnya 25 ps, dan skew belum dihitung. Kecepatannya dibayar dengan ribuan buffer tambahan. $\blacksquare$ ¦ **Step 2.** So every path needs a delay of at least 25 ps, before counting any skew. The speed is paid for with thousands of extra buffers. $\blacksquare$
}
? Sebuah rangkaian punya $t_{cq} = 40$ ps, $t_{su} = 20$ ps, dan logika 240 ps. Berapa frekuensi clock tertingginya? ¦ A circuit has $t_{cq} = 40$ ps, $t_{su} = 20$ ps and 240 ps of logic. What is its highest clock frequency?
+ 3.33 GHz
- 4.17 GHz
- 3.57 GHz
- 2.50 GHz
^ $\frac1{300\ \text{ps}}$.
? Kapan latch master transparan di flip-flop yang bekerja di tepi naik? ¦ When is the master latch transparent in a rising-edge flip-flop?
+ Saat clocknya rendah ¦ While the clock is low
- Saat clocknya tinggi ¦ While the clock is high
- Hanya di tepi clocknya ¦ Only at the clock edge
- Selalu ¦ Always
^ Di tepi naik master menutup dan slave membuka. ¦ At the rising edge the master closes and the slave opens.
? Apa yang terjadi pada $t_{cq}$ kalau data datang hampir terlalu lambat? ¦ What happens to $t_{cq}$ when data arrives almost too late?
+ $t_{cq}$ membesar ¦ $t_{cq}$ grows
- $t_{cq}$ mengecil ¦ $t_{cq}$ shrinks
- $t_{cq}$ tetap ¦ $t_{cq}$ stays the same
- $t_{cq}$ menjadi nol ¦ $t_{cq}$ becomes zero
^ Lingkaran inverternya mulai di dekat titik ragu. ¦ The inverter loop starts near the undecided point.
? Sebuah lingkaran satu siklus punya dua latch dengan logika 200 ps dan 100 ps di antaranya, dan $t_{dq}=10$ ps. Berapa $T$ terkecil menurut syarat (1)? ¦ A one-cycle loop has two latches with 200 ps and 100 ps of logic between them, and $t_{dq}=10$ ps. What is the smallest $T$ by condition (1)?
+ 320 ps
- 420 ps
- 300 ps
- 210 ps
^ $200+100+2\cdot10$.
? Bagaimana pelanggaran hold diperbaiki? ¦ How is a hold violation repaired?
+ Dengan menambah tunda di jalur yang terlalu pendek ¦ By adding delay to the path that is too short
- Dengan menurunkan frekuensinya ¦ By lowering the frequency
- Dengan mempercepat logikanya ¦ By speeding up the logic
- Dengan menambah waktu setup ¦ By adding setup time
^ $T$ tidak ada di syarat hold. ¦ $T$ does not appear in the hold condition.
? Mengapa keuntungan membagi rangkaian menjadi makin banyak tahap makin kecil? ¦ Why does dividing a circuit into more and more stages gain less and less?
+ Karena waktu yang dimakan flip-flop per tahap tetap ¦ Because the time taken by the flip-flop in each stage is fixed
- Karena logikanya menjadi lebih banyak ¦ Because there is more logic
- Karena clocknya harus lebih lambat ¦ Because the clock has to be slower
- Karena waktu setupnya menjadi nol ¦ Because the setup time becomes zero
^ 57 ps dari 300 ps masih kecil, tetapi 57 ps dari 100 ps lebih dari setengahnya. ¦ 57 ps out of 300 ps is still small, but 57 ps out of 100 ps is more than half.
`),
lesson('ic-meta', 'ic-waktu', 'Sinkroniser dan metastabilitas ¦ Synchronisers and metastability', 'Bab ini menghitung seberapa sering sinkroniser gagal, menjelaskan mengapa tegangan catu yang rendah memperburuknya, dan menunjukkan cara mengirim banyak bit di antara dua clock. ¦ This chapter computes how often a synchroniser fails, explains why a low supply makes it worse, and shows how to send many bits between two clocks.', String.raw`
. Banyak sinyal datang tanpa hubungan dengan clock kita, misalnya dari sebuah tombol atau dari bagian chip dengan clock lain. Sinyal seperti itu disebut **asinkron**. Cepat atau lambat ia berubah tepat di tepi clock, dan flip-flop yang menangkapnya menjadi ragu. ¦ Many signals arrive without any relation to our clock, for example from a button or from a part of the chip with another clock. Such a signal is called **asynchronous**. Sooner or later it changes right at a clock edge, and the flip-flop that catches it becomes undecided.
: Metastabilitas ¦ Metastability :: keadaan flip-flop yang untuk sementara tidak bernilai 0 maupun 1, karena lingkaran inverternya mulai di dekat titik ragu. ¦ the state of a flip-flop that is for a while neither 0 nor 1, because its inverter loop started near the undecided point.
: Sinkroniser ¦ Synchroniser :: rangkaian yang menunggu sampai keraguan itu mereda, biasanya dua flip-flop berurutan tanpa logika di antaranya. ¦ a circuit that waits until the indecision has died away, usually two flip-flops in a row with no logic between them.
. Di bab [memori dan metastabilitas](#/electronics/lessons/el-memori) kita membuktikan bahwa keraguan tidak bisa dihilangkan. Peluang bahwa flip-flop masih ragu setelah waktu $t$ meluruh sebagai $e^{-t/\tau}$, dengan $\tau$ tetapan waktu lingkarannya. Sekarang kita menghitung seberapa sering sebuah chip gagal karenanya. ¦ In the chapter on [memory and metastability](#/electronics/lessons/el-memori) we proved that indecision cannot be removed. The probability that a flip-flop is still undecided after a time $t$ decays as $e^{-t/\tau}$, with $\tau$ the time constant of its loop. Now we compute how often a chip fails because of it.
# Laju kegagalan ¦ The failure rate
: MTBF :: mean time between failures, waktu rata-rata di antara dua kegagalan. Nilainya satu dibagi laju kegagalan. ¦ mean time between failures. It is one over the failure rate.
{! Misalkan selisih tegangan awal di lingkarannya sebanding dengan waktu kedatangan, $d_0 = a\,x$, dengan $x$ diukur dari titik ragu. Laju kegagalan setelah menunggu $t_w$ adalah $f_cf_dT_0e^{-t_w/\tau}$ dengan $T_0 = \frac{2V_s}a$. Di sini $f_c$ frekuensi clock dan $f_d$ banyaknya perubahan data per detik. ¦ Let the initial voltage difference in the loop be proportional to the arrival time, $d_0 = a\,x$, with $x$ measured from the undecided point. The failure rate after waiting $t_w$ is $f_cf_dT_0e^{-t_w/\tau}$ with $T_0 = \frac{2V_s}a$. Here $f_c$ is the clock frequency and $f_d$ the number of data changes per second.
. **Asumsi:** data dan clock tidak berhubungan, sehingga $x$ tersebar **merata** di satu periode clock. Flip-flop dianggap belum memutuskan selama $|d|<V_s$. ¦ **Assumption:** data and clock are unrelated, so $x$ is spread **uniformly** over a clock period. The flip-flop counts as undecided while $|d|<V_s$.
. **Langkah 1: jendelanya.** Selisihnya tumbuh secara eksponensial, dan setelah $t_w$ menjadi $a\,x\,e^{t_w/\tau}$. Selisih itu masih di bawah $V_s$ kalau $|x|<\frac{V_s}ae^{-t_w/\tau}$. Jadi ada jendela waktu selebar $T_0e^{-t_w/\tau}$ yang berbahaya. ¦ **Step 1: the window.** The difference grows exponentially, and after $t_w$ it is $a\,x\,e^{t_w/\tau}$. It is still below $V_s$ if $|x|<\frac{V_s}ae^{-t_w/\tau}$. So there is a dangerous window of width $T_0e^{-t_w/\tau}$.
. **Langkah 2: seberapa sering.** Setiap perubahan data jatuh di jendela itu dengan peluang lebar jendela dibagi periode clock, yaitu $f_cT_0e^{-t_w/\tau}$. Kalikan dengan $f_d$ perubahan per detik. $\blacksquare$ ¦ **Step 2: how often.** Each data change falls into that window with a probability equal to its width over the clock period, $f_cT_0e^{-t_w/\tau}$. Multiply by $f_d$ changes per second. $\blacksquare$
. **Artinya.** Waktu tunggu masuk lewat eksponensial, sedangkan yang lain hanya sebagai faktor. Menunggu sedikit lebih lama jauh lebih berpengaruh daripada apa pun yang lain. ¦ **What it means.** The waiting time enters through an exponential, everything else only as a factor. Waiting a little longer has far more effect than anything else.
. **Batas berlakunya:** kalau kedua clock **berhubungan**, misalnya dibuat dari kristal yang sama dengan perbandingan 3:2, $x$ tidak merata. Datanya bisa selalu aman, atau selalu jatuh tepat di titik ragu. ¦ **Where it stops:** if the two clocks are **related**, for example made from the same crystal at a ratio of 3:2, $x$ is not uniform. The data may always be safe, or always fall right on the undecided point.
}
{! Rantai $k$ flip-flop punya laju kegagalan yang sebanding dengan $e^{-(k-1)(T-t_o)/\tau}$, dengan $T$ periode clock dan $t_o = t_{su}+t_{cq}$. Setiap flip-flop tambahan karena itu mengalikan MTBF dengan $e^{(T-t_o)/\tau}$. ¦ A chain of $k$ flip-flops has a failure rate proportional to $e^{-(k-1)(T-t_o)/\tau}$, with $T$ the clock period and $t_o = t_{su}+t_{cq}$. Each extra flip-flop therefore multiplies the MTBF by $e^{(T-t_o)/\tau}$.
. **Asumsi:** semua flip-flopnya punya $\tau$ yang sama, dan tidak ada logika di antaranya. ¦ **Assumption:** all flip-flops have the same $\tau$, and there is no logic between them.
. **Langkah 1: flip-flop kedua.** Ia hanya menjadi ragu kalau keluaran flip-flop pertama berubah tepat di jendelanya. Peluang bahwa keluaran itu belum tenang setelah $t$ sebanding dengan $e^{-t/\tau}$. Saat ia menjadi tenang karena itu punya kerapatan yang sebanding dengan $\frac1\tau e^{-t/\tau}$. ¦ **Step 1: the second flip-flop.** It becomes undecided only if the output of the first changes right in its window. The probability that this output has not settled after $t$ goes as $e^{-t/\tau}$. The moment at which it settles therefore has a density proportional to $\frac1\tau e^{-t/\tau}$.
. **Langkah 2: peluangnya.** Jendela flip-flop kedua selebar $\epsilon$ berada $T-t_o$ setelah yang pertama mulai memutuskan. Jendela itu terkena dengan peluang yang sebanding dengan $\frac\epsilon\tau e^{-(T-t_o)/\tau}$. ¦ **Step 2: the probability.** The window of the second flip-flop, of width $\epsilon$, lies $T-t_o$ after the first starts to decide. It is hit with a probability proportional to $\frac\epsilon\tau e^{-(T-t_o)/\tau}$.
. **Langkah 3.** Hal yang sama berulang di setiap flip-flop berikutnya, dan eksponennya dijumlahkan. $\blacksquare$ ¦ **Step 3.** The same repeats at every further flip-flop, and the exponents add. $\blacksquare$
. **Artinya.** Satu flip-flop tambahan biasanya sudah mengubah sinkroniser yang buruk menjadi yang sangat aman, dengan harga satu siklus tunda. ¦ **What it means.** One extra flip-flop usually turns a bad synchroniser into a very safe one, at the price of one cycle of delay.
. **Batas berlakunya:** logika di antara kedua flip-flop mengurangi waktu $T-t_o$ yang tersedia, dan eksponensialnya sangat menghukum itu. Kedua flip-flop sinkroniser harus diletakkan bersebelahan. ¦ **Where it stops:** logic between the two flip-flops reduces the available time $T-t_o$, and the exponential punishes that severely. The two flip-flops of a synchroniser must be placed side by side.
}
{= Sebuah sinkroniser punya $\tau = 15$ ps, $T_0 = 20$ ps, $f_c = 2$ GHz, $f_d = 200$ MHz, dan $t_o = 50$ ps. Berapa MTBF-nya dengan dua flip-flop? Bagaimana dengan tiga flip-flop, untuk 1000 sinkroniser di satu juta chip? ¦ A synchroniser has $\tau = 15$ ps, $T_0 = 20$ ps, $f_c = 2$ GHz, $f_d = 200$ MHz and $t_o = 50$ ps. What is its MTBF with two flip-flops? What about three flip-flops, for 1000 synchronisers in a million chips?
. **Dua flip-flop.** Periodenya 500 ps, sehingga $t_w = 450$ ps: $\frac{e^{30}}{20\ \text{ps}\cdot4\cdot10^{17}} = 1.3\cdot10^6$ s, yaitu 15 hari. Itu tidak bisa diterima. ¦ **Two flip-flops.** The period is 500 ps, so $t_w = 450$ ps: $\frac{e^{30}}{20\ \text{ps}\cdot4\cdot10^{17}} = 1.3\cdot10^6$ s, which is 15 days. That is unacceptable.
. **Tiga flip-flop.** Kalikan lagi dengan $e^{30}$: $4.5\cdot10^{11}$ tahun. ¦ **Three flip-flops.** Multiply by $e^{30}$ again: $4.5\cdot10^{11}$ years.
. **Seluruh produksi.** Dibagi dengan $10^9$ sinkroniser: 450 tahun di antara dua kegagalan di semua chip bersama-sama. ¦ **The whole production.** Divided by $10^9$ synchronisers: 450 years between failures in all chips together.
}
& ic-mtbf Logaritma MTBF terhadap frekuensi clock, untuk dua, tiga, dan empat flip-flop. Geser $\tau$. ¦ The logarithm of the MTBF against the clock frequency, for two, three and four flip-flops. Slide $\tau$.
# Pengaruh tegangan catu yang rendah ¦ The effect of a low supply
. Tetapan waktu lingkarannya $\tau = \frac C{g_m}$, dengan $C$ kapasitansi simpulnya dan $g_m$ transkonduktansi inverternya. Di titik ragu setiap gerbang hanya mendapat $\frac V2$, bukan $V$ seperti di gerbang yang beralih biasa. ¦ The time constant of the loop is $\tau = \frac C{g_m}$, with $C$ the capacitance of its nodes and $g_m$ the transconductance of its inverters. At the undecided point every gate gets only $\frac V2$, not $V$ as in a gate that switches normally.
{= Bandingkan $\tau$ pada 1 V dan 0.7 V untuk $V_T = 0.3$ V dengan hukum kuadrat. Apa yang terjadi pada MTBF 15 hari di contoh tadi? ¦ Compare $\tau$ at 1 V and 0.7 V for $V_T = 0.3$ V with the square law. What becomes of the MTBF of 15 days in the previous example?
. **Tetapan waktunya.** $g_m\propto\frac V2-V_T$, yaitu 0.2 V dan 0.05 V. Jadi $\tau$ naik **4 kali**, menjadi 60 ps. ¦ **The time constant.** $g_m\propto\frac V2-V_T$, which is 0.2 V and 0.05 V. So $\tau$ rises **4 times**, to 60 ps.
. **MTBF-nya.** $\frac{e^{7.5}}{8\cdot10^6} = 0.23$ **milidetik**. ¦ **The MTBF.** $\frac{e^{7.5}}{8\cdot10^6} = 0.23$ **milliseconds**.
. **Artinya.** Gerbang biasa hanya melambat sekitar 1.5 kali pada tegangan itu, tetapi sinkronisernya menjadi tidak berguna. Karena itu sinkroniser sering memakai transistor dengan $V_T$ yang rendah atau catu sendiri. ¦ **What it means.** An ordinary gate slows down only about 1.5 times at that voltage, but the synchroniser becomes useless. This is why synchronisers often use transistors with a low $V_T$ or a supply of their own.
}
# Mengirim banyak bit ¦ Sending many bits
. Sinkroniser menjamin bahwa keluarannya 0 atau 1 yang jelas. Ia **tidak** menjamin yang mana dari keduanya: nilai lama atau nilai baru. Kalau 8 bit berubah bersama, sebagian bisa lolos satu siklus lebih awal. Penerimanya lalu melihat bilangan yang tidak pernah dikirim. ¦ A synchroniser guarantees that its output is a clear 0 or 1. It does **not** guarantee which of the two: the old value or the new one. If 8 bits change together, some may get through one cycle earlier. The receiver then sees a number that was never sent.
: Kode Gray ¦ Gray code :: cara menulis bilangan sehingga dua bilangan yang berurutan hanya berbeda di satu bit. ¦ a way of writing numbers so that two consecutive numbers differ in only one bit.
| Cara ¦ Method | Kapan dipakai ¦ When it is used |
| Kode Gray ¦ Gray code | Untuk pencacah, karena hanya satu bit berubah di setiap langkah ¦ For counters, because only one bit changes per step |
| Jabat tangan ¦ Handshake | Untuk data yang jarang: datanya ditahan sampai tanda terimanya kembali ¦ For occasional data: it is held until the acknowledge returns |
| [FIFO asinkron](#/chips/lessons/cdc) ¦ [Asynchronous FIFO](#/chips/lessons/cdc) | Untuk aliran data yang terus-menerus, dengan penunjuk dalam kode Gray ¦ For continuous streams, with pointers in Gray code |
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Laju kegagalan ¦ Failure rate | $f_cf_dT_0e^{-t_w/\tau}$ |
| Faktor MTBF per flip-flop tambahan ¦ MTBF factor per extra flip-flop | $e^{(T-t_o)/\tau}$ |
| Tetapan waktu lingkaran ¦ Time constant of the loop | $\tau=\frac C{g_m}$, $g_m\propto\frac V2-V_T$ |
# Tantangan ¦ Challenges
{ **Jabat tangan.** Sinyal permintaan (request) dan tanda terima (acknowledge) masing-masing melewati sinkroniser dua flip-flop. Setiap kata data memerlukan empat perubahan: keduanya naik, lalu keduanya turun. Berapa siklus per kata kalau kedua clock kira-kira sama cepat? Berapa kata per detik pada 1 GHz? ¦ **The handshake.** The request and acknowledge signals each pass through a synchroniser of two flip-flops. Every word of data needs four changes: both rise, then both fall. How many cycles does a word take if the two clocks run at about the same speed? How many words per second at 1 GHz?
. **Langkah 1.** Setiap perubahan memerlukan sampai 2 siklus di sinkroniser dan 1 siklus untuk bereaksi: $4\cdot3 = 12$ siklus, atau 83 juta kata per detik. ¦ **Step 1.** Each change takes up to 2 cycles in the synchroniser and 1 cycle to react: $4\cdot3 = 12$ cycles, or 83 million words a second.
. **Langkah 2: yang lebih cepat.** Kalau setiap perubahan, naik maupun turun, sudah berarti satu kata (jabat tangan dua fase), diperlukan 6 siklus. FIFO asinkron bisa memberi satu kata di setiap siklus. $\blacksquare$ ¦ **Step 2: faster ways.** If every change, up or down, already stands for one word (a two-phase handshake), 6 cycles are needed. An asynchronous FIFO can deliver one word in every cycle. $\blacksquare$
}
{ **Dua sinkroniser untuk satu sinyal.** Seorang perancang menyambungkan satu sinyal asinkron ke dua sinkroniser yang terpisah, lalu memakai kedua keluarannya di satu mesin keadaan. Buktikan bahwa ini salah, berapa pun MTBF-nya. ¦ **Two synchronisers for one signal.** A designer connects one asynchronous signal to two separate synchronisers and then uses both outputs in one state machine. Prove that this is wrong, whatever the MTBF.
. **Langkah 1.** Titik ragu dan tunda kawat kedua sinkroniser tidak persis sama. Perubahan di dekat tepi clock karena itu bisa ditangkap oleh yang satu dan dilewatkan oleh yang lain. ¦ **Step 1.** The undecided points and wire delays of the two synchronisers are not exactly equal. A change near the clock edge can therefore be caught by one and missed by the other.
. **Langkah 2.** Ini bukan kegagalan sinkroniser. Keduanya memberi nilai yang jelas, tetapi nilainya berbeda selama satu siklus. ¦ **Step 2.** This is not a failure of a synchroniser. Both give a clear value, but the values differ for one cycle.
. **Langkah 3.** Peluangnya sebanding dengan **selisih** kedua jendela, puluhan ps per periode, tanpa eksponensial. Itu terjadi jutaan kali per detik. Jadi sinkronkan sinyalnya **sekali**, lalu cabangkan hasilnya. $\blacksquare$ ¦ **Step 3.** The probability goes as the **offset** between the two windows, tens of ps per period, with no exponential. It happens millions of times a second. So synchronise the signal **once** and then branch the result. $\blacksquare$
}
{ **Reset.** Sinyal reset memaksa semua flip-flop ke keadaan awalnya. Mengapa reset boleh dinyalakan tanpa memperhatikan clock, tetapi harus **dilepas** serempak dengan clock? ¦ **Reset.** The reset signal forces all flip-flops into their initial state. Why may a reset be asserted without regard to the clock, but must be **released** in step with it?
. **Langkah 1: menyalakan.** Reset memaksa setiap lingkaran inverter ke satu keadaan. Tidak ada dua sinyal yang berlomba. ¦ **Step 1: asserting.** The reset forces every inverter loop into one state. No two signals race each other.
. **Langkah 2: melepaskan.** Pelepasan di dekat tepi clock sama dengan data asinkron. Sebagian flip-flop lepas di siklus ini, sebagian di siklus berikutnya. Mesin keadaan yang menyimpan satu bit per keadaan lalu bisa mulai dengan nol atau dua bit yang bernilai 1. ¦ **Step 2: releasing.** A release near a clock edge is the same as asynchronous data. Some flip-flops are freed in this cycle, others in the next. A state machine with one bit per state may then start with no bit or two bits set.
. **Langkah 3: penyelesaiannya.** Pakai rantai dua flip-flop yang direset secara asinkron dan mengambil nilai 1 bersama clock. Keluaran rantai itu menjadi reset untuk semua yang lain. $\blacksquare$ ¦ **Step 3: the solution.** Use a chain of two flip-flops that are reset asynchronously and take in a 1 with the clock. The output of that chain is the reset for all the others. $\blacksquare$
}
? Sebuah sinkroniser punya $\tau = 10$ ps. Berapa kali MTBF-nya naik kalau waktu tunggunya ditambah 69 ps? ¦ A synchroniser has $\tau = 10$ ps. By what factor does its MTBF rise if it waits 69 ps longer?
+ 1000
- 69
- 6.9
- 100
^ $e^{6.9}$.
? Chip yang terjual menjadi dua kali lebih banyak. Apa yang terjadi pada MTBF untuk semua chip bersama-sama? ¦ Twice as many chips are sold. What happens to the MTBF of all chips together?
+ Menjadi setengah ¦ It halves
- Tetap ¦ It is unchanged
- Menjadi dua kali ¦ It doubles
- Menjadi seperempat ¦ It falls to a quarter
^ Laju kegagalannya dijumlahkan. ¦ The failure rates add.
? Logika 100 ps disisipkan di antara dua flip-flop sinkroniser dengan $\tau = 20$ ps. Berapa kali MTBF-nya turun? ¦ 100 ps of logic is inserted between two synchroniser flip-flops with $\tau = 20$ ps. By what factor does the MTBF fall?
+ 148 kali ¦ 148 times
- 5 kali ¦ 5 times
- 20 kali ¦ 20 times
- 2.7 kali ¦ 2.7 times
^ $e^5$.
? Data berubah tepat di dekat tepi clock. Apa keluaran sinkronisernya? ¦ Data changes right near the clock edge. What does the synchroniser output?
+ Nilai lama atau nilai baru, keduanya mungkin ¦ The old or the new value, both are possible
- Pasti nilai yang baru ¦ Certainly the new value
- Pasti nilai yang lama ¦ Certainly the old value
- Selalu setengah dari tegangan catu ¦ Always half of the supply voltage
^ Yang dijamin hanyalah bahwa nilainya jelas 0 atau 1. ¦ All that is guaranteed is that the value is a clear 0 or 1.
? Pencacah biner berubah dari 0111 ke 1000 dan setiap bitnya disinkronkan sendiri. Nilai apa yang bisa terbaca? ¦ A binary counter changes from 0111 to 1000 and each bit is synchronised by itself. Which values can be read?
+ Bilangan apa pun dari 0 sampai 15 ¦ Any number from 0 to 15
- Hanya 7 atau 8 ¦ Only 7 or 8
- Hanya 0 atau 15 ¦ Only 0 or 15
- Selalu 8 ¦ Always 8
^ Keempat bitnya berubah, dan masing-masing bisa bernilai lama atau baru. ¦ All four bits change, and each can have its old or its new value.
? Mengapa $\tau$ memburuk lebih cepat daripada tunda gerbang saat tegangan catu turun? ¦ Why does $\tau$ worsen faster than gate delay when the supply voltage falls?
+ Karena gerbang di lingkarannya hanya mendapat $\frac V2$ ¦ Because the gates in the loop get only $\frac V2$
- Karena kapasitansinya naik ¦ Because the capacitance rises
- Karena clocknya melambat ¦ Because the clock slows down
- Karena $T_0$ menjadi nol ¦ Because $T_0$ becomes zero
^ $\frac V2-V_T$ mencapai nol lebih dahulu daripada $V-V_T$. ¦ $\frac V2-V_T$ reaches zero before $V-V_T$ does.
`),
lesson('ic-kawat', 'ic-waktu', 'Kawat: penguat ulang dan kopling ¦ Wires: repeaters and coupling', 'Bab ini menghitung ukuran, jarak, dan energi penguat ulang di kawat yang panjang, dan pengaruh kawat tetangga pada tunda dan derau. ¦ This chapter computes the size, spacing and energy of the repeaters on a long wire, and the effect of neighbouring wires on delay and noise.', String.raw`
. Di chip modern kawat yang panjang memakan lebih banyak waktu dan daya daripada logika yang dihubungkannya. Di bab [interkoneksi](#/electronics/lessons/fb-kawat) kita membuktikan bahwa kawat sepanjang $L$ dengan hambatan $r$ dan kapasitansi $c$ per panjang punya tunda $0.38rcL^2$. Tundanya menjadi linear kalau kawat itu dipotong dengan inverter. ¦ In a modern chip long wires take more time and power than the logic they connect. In the chapter on [interconnect](#/electronics/lessons/fb-kawat) we proved that a wire of length $L$ with resistance $r$ and capacitance $c$ per length has a delay of $0.38rcL^2$. The delay becomes linear if the wire is cut up by inverters.
: Penguat ulang ¦ Repeater :: inverter yang dipasang di tengah kawat panjang untuk memperkuat kembali sinyalnya. ¦ an inverter placed along a long wire to drive the signal afresh.
. Di sini kita mencari ukuran dan jarak terbaiknya, lalu biaya energinya. Sesudah itu kita melihat pengaruh kawat di sebelahnya. ¦ Here we find their best size and spacing, and then what they cost in energy. After that we look at the effect of the wire next door.
# Biaya penguat ulang ¦ The cost of repeaters
{! Penguat ulang yang optimal menambah kapasitansi sebesar tepat $2\sqrt{\frac{0.38}{1.38}} = 1.05$ kali kapasitansi kawatnya sendiri, di teknologi **apa pun**. Energinya karena itu menjadi kira-kira dua kali. ¦ Optimal repeaters add a capacitance of exactly $2\sqrt{\frac{0.38}{1.38}} = 1.05$ times that of the wire itself, in **any** technology. They therefore roughly double the energy.
. **Asumsi:** inverter satuan punya hambatan $R_0$ dan kapasitansi $C_0$, dengan masukan dan keluaran yang sama besar. Penguatnya $s$ kali lebih besar dan dipasang setiap jarak $\ell$. ¦ **Assumption:** a unit inverter has a resistance $R_0$ and a capacitance $C_0$, equal at input and output. The repeaters are $s$ times larger and placed at every distance $\ell$.
. **Langkah 1: tunda per panjang.** ¦ **Step 1: the delay per length.**
= \frac T\ell = \frac{1.38R_0C_0}\ell+0.38rc\,\ell+0.69\left(\frac{R_0c}s+rC_0s\right)
. **Langkah 2: minimumnya.** Dua suku pertama hanya bergantung pada $\ell$, dua yang terakhir hanya pada $s$. Setiap pasangan terkecil kalau kedua sukunya sama: $\ell^* = \sqrt{\frac{1.38R_0C_0}{0.38rc}}$ dan $s^* = \sqrt{\frac{R_0c}{rC_0}}$. ¦ **Step 2: the minimum.** The first two terms depend only on $\ell$, the last two only on $s$. Each pair is smallest when its two terms are equal: $\ell^* = \sqrt{\frac{1.38R_0C_0}{0.38rc}}$ and $s^* = \sqrt{\frac{R_0c}{rC_0}}$.
. **Langkah 3: kapasitansinya.** Bandingkan kapasitansi masukan dan keluaran penguat dengan kapasitansi satu ruas kawat: ¦ **Step 3: the capacitance.** Compare the input and output capacitance of a repeater with the capacitance of one section of wire:
= \frac{2s^*C_0}{c\,\ell^*} = \frac{2\sqrt{R_0C_0c/r}}{c\sqrt{1.38R_0C_0/0.38rc}} = 2\sqrt{\tfrac{0.38}{1.38}} = 1.05\qquad\blacksquare
. **Artinya.** Semua sifat teknologinya saling menghapus. Kecepatan terbaik selalu dibayar dengan sekitar dua kali energi. ¦ **What it means.** All properties of the technology cancel. The best speed always costs about twice the energy.
. **Batas berlakunya:** angka 0.38 dan 0.69 berlaku untuk titik 50%, dan induktansinya diabaikan. Kalau kapasitansi keluaran inverter lebih kecil daripada masukannya, hasilnya sedikit bergeser. ¦ **Where it stops:** the numbers 0.38 and 0.69 apply to the 50% point, and inductance is neglected. If the output capacitance of the inverter is smaller than its input capacitance, the result shifts a little.
}
{= Sebuah kawat di lapis atas punya $r = 2$ Ω/µm dan $c = 0.2$ fF/µm, dan $R_0C_0 = 0.5$ ps. Berapa jarak penguat terbaiknya, dan berapa tundanya untuk 10 mm? ¦ A wire in an upper layer has $r = 2$ Ω/µm and $c = 0.2$ fF/µm, with $R_0C_0 = 0.5$ ps. What is the best spacing of the repeaters, and what is the delay over 10 mm?
. **Jaraknya.** $\ell^* = 67$ µm. ¦ **The spacing.** $\ell^* = 67$ µm.
. **Tundanya.** $\frac T\ell = 2\sqrt{1.38\cdot0.38\,R_0C_0rc}+1.38\sqrt{R_0C_0rc} = 40$ fs/µm, sehingga **400 ps** untuk 10 mm. ¦ **The delay.** $\frac T\ell = 2\sqrt{1.38\cdot0.38\,R_0C_0rc}+1.38\sqrt{R_0C_0rc} = 40$ fs/µm, so **400 ps** over 10 mm.
. **Artinya.** Itu lebih dari satu siklus pada 3 GHz. Sinyal yang menyeberangi seluruh chip karena itu harus melewati register di tengah jalan. ¦ **What it means.** That is more than one cycle at 3 GHz. Signals that cross the whole chip therefore have to pass registers on the way.
}
{= Kita memakai penguat dengan setengah ukuran optimal dan jarak 1.5 kali. Berapa persen lebih lambat, dan berapa persen energinya dihemat? ¦ We use repeaters of half the optimal size at 1.5 times the spacing. By what percentage is this slower, and what percentage of the energy is saved?
. **Tundanya.** Dalam satuan $\sqrt{R_0C_0rc}$: $0.724\left(\frac1{1.5}+1.5\right)+0.69(2+0.5) = 3.29$ dibandingkan dengan $2.83$, sehingga 16% lebih lambat. ¦ **The delay.** In units of $\sqrt{R_0C_0rc}$: $0.724\left(\frac1{1.5}+1.5\right)+0.69(2+0.5) = 3.29$ compared with $2.83$, so 16% slower.
. **Energinya.** $1+1.05\cdot\frac{0.5}{1.5} = 1.35$ dibandingkan dengan $2.05$, sehingga **34% lebih hemat**. ¦ **The energy.** $1+1.05\cdot\frac{0.5}{1.5} = 1.35$ compared with $2.05$, so **34% less**.
. **Artinya.** Seperti di [rantai inverter](#/electronics/lessons/ic-tunda), titik yang tercepat boros energi. ¦ **What it means.** As in [the inverter chain](#/electronics/lessons/ic-tunda), the fastest point wastes energy.
}
& ic-ulang Tunda dan energi per panjang, relatif terhadap yang optimal, terhadap jarak penguat ulang. Geser ukuran penguatnya. ¦ Delay and energy per length, relative to the optimum, against the spacing of the repeaters. Slide the size of the repeaters.
# Pengaruh kawat tetangga ¦ The effect of neighbouring wires
. Kawat di chip lebih tinggi daripada lebarnya dan berdekatan satu sama lain. Sebagian besar kapasitansinya karena itu bukan ke ground, melainkan ke kawat di sebelahnya. ¦ The wires on a chip are taller than they are wide, and close together. Much of their capacitance is therefore not to ground but to the wires beside them.
: Kapasitansi kopling $C_c$ ¦ Coupling capacitance $C_c$ :: kapasitansi di antara dua kawat sinyal yang bersebelahan. ¦ the capacitance between two neighbouring signal wires.
: Kapasitansi efektif ¦ Effective capacitance :: kapasitansi ke ground yang memerlukan muatan yang sama banyak dari penggeraknya. ¦ the capacitance to ground that would take the same charge from the driver.
{! Kapasitansi kopling $C_c$ ke satu tetangga bekerja sebagai kapasitansi efektif $0$, $C_c$, atau $2C_c$, kalau tetangganya bergerak searah, diam, atau berlawanan arah. ¦ A coupling capacitance $C_c$ to one neighbour acts as an effective capacitance of $0$, $C_c$ or $2C_c$ when the neighbour moves the same way, stands still, or moves the opposite way.
. **Asumsi:** kedua kawat berubah sebesar $V$ penuh pada waktu yang sama. ¦ **Assumption:** both wires change by the full $V$ at the same time.
. **Langkah 1.** Muatan yang harus diberikan penggerak kita ke $C_c$ adalah $C_c\,\Delta(v_1-v_2)$. Selisih tegangannya berubah sebesar $0$, $V$, atau $2V$. ¦ **Step 1.** The charge our driver has to supply to $C_c$ is $C_c\,\Delta(v_1-v_2)$. The voltage difference changes by $0$, $V$ or $2V$.
. **Langkah 2.** Bagi dengan perubahan tegangan kawat kita sendiri, $V$. $\blacksquare$ ¦ **Step 2.** Divide by the voltage change of our own wire, $V$. $\blacksquare$
. **Artinya.** Tunda sebuah kawat bergantung pada data di kawat tetangganya. ¦ **What it means.** The delay of a wire depends on the data on the neighbouring wires.
. **Batas berlakunya:** kalau tetangganya lebih cepat atau berubah pada waktu yang sedikit berbeda, faktornya berada di antaranya. Untuk sesaat faktornya bahkan bisa di luar 0 sampai 2. ¦ **Where it stops:** if the neighbour is faster or changes at a slightly different time, the factor lies in between. For a moment it can even leave the range 0 to 2.
}
{= Kawat yang rapat punya kapasitansi 0.07 fF/µm ke setiap tetangga dan 0.06 fF/µm ke lapis di atas dan di bawahnya. Berapa kapasitansi efektif terkecil dan terbesarnya? Berapa derau di kawat yang tidak digerakkan kalau kedua tetangganya naik? ¦ Dense wires have a capacitance of 0.07 fF/µm to each neighbour and 0.06 fF/µm to the layers above and below. What are the smallest and largest effective capacitances? How much noise appears on an undriven wire when both neighbours rise?
. **Kapasitansinya.** Kalau kedua tetangga searah: $0.06$. Kalau keduanya berlawanan: $0.06+4\cdot0.07 = 0.34$ fF/µm. Tundanya bisa berbeda **5.7 kali**, tergantung data tetangganya. ¦ **The capacitance.** With both neighbours moving the same way: $0.06$. With both moving the opposite way: $0.06+4\cdot0.07 = 0.34$ fF/µm. The delay can differ **5.7 times**, depending on the neighbours' data.
. **Deraunya.** Kawat yang mengambang mengikuti pembagi kapasitansi: $\frac{0.14}{0.20} = 70\%$ dari $V$. ¦ **The noise.** A floating wire follows the capacitive divider: $\frac{0.14}{0.20} = 70\%$ of $V$.
. **Artinya.** Kawat yang digerakkan akan pulih sendiri. Nilai di simpul [dinamis](#/electronics/lessons/ic-dinamis) hilang untuk selamanya. ¦ **What it means.** A driven wire recovers by itself. The value on a [dynamic](#/electronics/lessons/ic-dinamis) node is lost for good.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Jarak penguat terbaik ¦ Best repeater spacing | $\sqrt{\frac{1.38R_0C_0}{0.38rc}}$ |
| Ukuran penguat terbaik ¦ Best repeater size | $\sqrt{\frac{R_0c}{rC_0}}$ |
| Tunda per panjang ¦ Delay per length | $2.83\sqrt{R_0C_0rc}$ |
| Kapasitansi efektif dengan dua tetangga ¦ Effective capacitance with two neighbours | dari $C_g$ sampai $C_g+4C_c$ ¦ from $C_g$ to $C_g+4C_c$ |
. Di sini $C_g$ adalah kapasitansi ke lapis di atas dan di bawah kawat itu. ¦ Here $C_g$ is the capacitance to the layers above and below the wire.
# Tantangan ¦ Challenges
{ **Pelindung.** Bandingkan tiga bus dengan kasus terburuk di contoh tadi: kawat yang rapat, kawat dengan jarak dua kali (kopling setengahnya), dan kawat dengan ground di antara setiap dua sinyal. Dua yang terakhir memakai tempat yang sama. Mana yang lebih baik? ¦ **Shields.** Compare three buses in the worst case of the example above: dense wires, wires at twice the spacing (half the coupling), and wires with a ground wire between every two signals. The last two take the same space. Which is better?
. **Langkah 1: kasus terburuk.** Rapat: 0.34. Jarak dua kali: $0.06+4\cdot0.035 = 0.20$. Dengan pelindung koplingnya ke kawat yang **diam**: $0.06+2\cdot0.07 = 0.20$. ¦ **Step 1: the worst case.** Dense: 0.34. Double spacing: $0.06+4\cdot0.035 = 0.20$. With shields the coupling is to wires that **stand still**: $0.06+2\cdot0.07 = 0.20$.
. **Langkah 2: rata-ratanya.** Jarak dua kali: $0.06+2\cdot0.035 = 0.13$. Pelindung: tetap $0.20$. Jadi jarak yang lebih lebar memakai energi lebih sedikit. ¦ **Step 2: the average.** Double spacing: $0.06+2\cdot0.035 = 0.13$. Shields: still $0.20$. So wider spacing uses less energy.
. **Artinya.** Pelindung unggul dalam kepastian. Tundanya sama untuk data apa pun, dan derau di antara sinyal hilang. Karena itu clock diberi pelindung, dan bus biasa direnggangkan. $\blacksquare$ ¦ **What it means.** Shields win on certainty. The delay is the same for all data, and the noise between signals disappears. So clocks get shields, and ordinary buses get more spacing. $\blacksquare$
}
{ **Ayunan yang kecil.** Kawat 10 mm (2 pF) digerakkan dengan ayunan hanya 0.2 V dari catu 1 V. Di ujungnya sebuah penguat perasa, yang memakai 50 fJ, memulihkan sinyalnya. Berapa penghematannya dibandingkan dengan ayunan penuh? Mengapa diperlukan dua kawat? ¦ **A small swing.** A 10 mm wire (2 pF) is driven with a swing of only 0.2 V from a 1 V supply. At its end a sense amplifier, which uses 50 fJ, restores the signal. What is saved compared with a full swing? Why are two wires needed?
. **Langkah 1: ayunan penuh.** $CV^2 = 2$ pJ, dan dengan penguat ulang sekitar 4 pJ. ¦ **Step 1: full swing.** $CV^2 = 2$ pJ, and with repeaters about 4 pJ.
. **Langkah 2: ayunan kecil.** Catu 1 V memberikan muatan $C\cdot0.2$ V, sehingga energinya $0.4+0.05 = 0.45$ pJ, sembilan kali lebih kecil. ¦ **Step 2: small swing.** The 1 V supply delivers a charge of $C\cdot0.2$ V, so the energy is $0.4+0.05 = 0.45$ pJ, nine times less.
. **Langkah 3: dua kawat.** Margin deraunya tinggal sepersepuluh volt. Dengan sepasang kawat yang membawa sinyal berlawanan, gangguan yang sama di keduanya hilang saat dikurangkan. $\blacksquare$ ¦ **Step 3: two wires.** The noise margin is only a tenth of a volt. With a pair of wires carrying opposite signals, a disturbance common to both disappears when they are subtracted. $\blacksquare$
}
{ **Tunda Elmore sebuah cabang.** Penggerak 1 kΩ terhubung ke kawat 200 µm (400 Ω, 40 fF). Di ujungnya kawat itu bercabang menjadi dua kawat 100 µm (masing-masing 200 Ω, 20 fF), dan setiap cabang punya beban 5 fF. Berapa tunda Elmore ke salah satu ujungnya? ¦ **The Elmore delay of a branch.** A 1 kΩ driver is connected to a 200 µm wire (400 Ω, 40 fF). At its end the wire branches into two wires of 100 µm (200 Ω, 20 fF each), and each branch has a load of 5 fF. What is the Elmore delay to one of the ends?
. **Langkah 1: model kawatnya.** Setiap kawat dianggap sebagai hambatan dengan setengah kapasitansinya di setiap ujung (model π). ¦ **Step 1: the wire model.** Each wire is treated as a resistance with half its capacitance at each end (the π model).
. **Langkah 2: jumlahkan.** Penggerak mengisi semuanya, $40+2\cdot25 = 90$ fF: 90 ps. Kawat utama mengisi $20+50 = 70$ fF: 28 ps. Cabangnya sendiri mengisi $10+5$ fF: 3 ps. ¦ **Step 2: add up.** The driver charges everything, $40+2\cdot25 = 90$ fF: 90 ps. The main wire charges $20+50 = 70$ fF: 28 ps. The branch itself charges $10+5$ fF: 3 ps.
. **Langkah 3.** Totalnya **121 ps**. $\blacksquare$ ¦ **Step 3.** The total is **121 ps**. $\blacksquare$
}
? Di teknologi baru $R_0C_0$ turun menjadi setengah, dengan kawat yang sama. Menjadi berapa jarak penguat terbaiknya? ¦ In a new technology $R_0C_0$ halves, with the same wire. What becomes of the best repeater spacing?
+ 0.71 kali ¦ 0.71 times
- 0.5 kali ¦ 0.5 times
- 1.41 kali ¦ 1.41 times
- Tetap ¦ Unchanged
^ $\ell^*\propto\sqrt{R_0C_0}$, sehingga penguat ulangnya makin banyak. ¦ $\ell^*\propto\sqrt{R_0C_0}$, so more and more repeaters are needed.
? Dalam keadaan yang sama ($R_0C_0$ menjadi setengah), menjadi berapa tunda per milimeternya? ¦ In the same situation ($R_0C_0$ halves), what becomes of the delay per millimetre?
+ 0.71 kali ¦ 0.71 times
- 0.5 kali ¦ 0.5 times
- Tetap ¦ Unchanged
- 0.25 kali ¦ 0.25 times
^ $\propto\sqrt{R_0C_0rc}$.
? Kedua tetangga sebuah kawat bergerak berlawanan arah dengannya. Berapa kapasitansi efektifnya? ¦ Both neighbours of a wire move in the opposite direction. What is its effective capacitance?
+ $C_g+4C_c$
- $C_g+2C_c$
- $C_g$
- $C_g+C_c$
^ Ada dua tetangga, masing-masing dengan faktor 2. ¦ There are two neighbours, each with a factor of 2.
? Mengapa ukuran dan jarak penguat ulang bisa dioptimalkan terpisah? ¦ Why can the size and the spacing of repeaters be optimised separately?
+ Karena tidak ada suku yang berisi keduanya ¦ Because no term contains both
- Karena $r = c$ ¦ Because $r = c$
- Karena kawatnya pendek ¦ Because the wire is short
- Karena energinya diabaikan ¦ Because energy is neglected
^ Lihat rumus tunda per panjang. ¦ See the formula for the delay per length.
? Dua kawat bus yang bersebelahan terus berganti dari 01 ke 10. Bagaimana dibandingkan dengan pergantian dari 00 ke 11? ¦ Two neighbouring bus wires keep switching from 01 to 10. How does this compare with switching from 00 to 11?
+ Lebih lambat dan memakai lebih banyak energi ¦ It is slower and uses more energy
- Lebih cepat ¦ It is faster
- Sama saja ¦ It is just the same
- Lebih lambat, tetapi memakai lebih sedikit energi ¦ It is slower but uses less energy
^ Faktor koplingnya 2, dibandingkan dengan 0. ¦ The coupling factor is 2, compared with 0.
? Sebuah kawat dibuat dua kali lebih lebar, dan $c$-nya naik 30%. Menjadi berapa tunda per panjangnya dengan penguat yang optimal? ¦ A wire is made twice as wide, and its $c$ rises 30%. What becomes of its delay per length with optimal repeaters?
+ 0.81 kali ¦ 0.81 times
- 0.65 kali ¦ 0.65 times
- 0.5 kali ¦ 0.5 times
- 1.3 kali ¦ 1.3 times
^ $\sqrt{\frac{1.3}2}$.
`),
lesson('ic-clock', 'ic-waktu', 'Distribusi clock ¦ Clock distribution', 'Bab ini menjelaskan bagaimana satu sinyal clock dibawa ke jutaan flip-flop, dan kapan perbedaan waktu yang disengaja justru membuat rangkaiannya lebih cepat. ¦ This chapter explains how one clock signal is brought to millions of flip-flops, and when a deliberate difference in timing makes the circuit faster.', String.raw`
. Clock adalah satu sinyal yang harus sampai ke jutaan flip-flop di seluruh chip, di setiap siklus. Sinyal itu tidak bisa tiba di semua tempat pada saat yang persis sama. ¦ The clock is one signal that has to reach millions of flip-flops across the whole chip, in every cycle. It cannot arrive everywhere at exactly the same moment.
: Skew $\delta$ :: selisih waktu tiba clock di dua tempat, yang sama dari siklus ke siklus. Kita menghitungnya sebagai waktu di penerima dikurangi waktu di pengirim. ¦ the difference in the arrival time of the clock at two places, the same from cycle to cycle. We count it as the time at the receiver minus the time at the sender.
: Jitter $J$ :: perubahan waktu tiba clock dari siklus ke siklus di tempat yang sama. ¦ the variation in the arrival time of the clock from cycle to cycle at the same place.
# Pengaruh skew dan jitter ¦ The effect of skew and jitter
{! Dengan skew $\delta$ dan jitter paling banyak $\pm J$ di setiap tepi, periodenya harus memenuhi $T\ge t_{cq}+t_{log}+t_{su}-\delta+2J$, dan jalur terpendeknya $t_{cq,min}+t_{log,min}\ge t_h+\delta$. ¦ With skew $\delta$ and jitter of at most $\pm J$ on each edge, the period must satisfy $T\ge t_{cq}+t_{log}+t_{su}-\delta+2J$, and the shortest path $t_{cq,min}+t_{log,min}\ge t_h+\delta$.
. **Asumsi:** kedua flip-flop bekerja di tepi naik. Syarat hold menyangkut tepi yang sama, sehingga jitternya sama untuk keduanya di bagian jalur clock yang dipakai bersama. ¦ **Assumption:** both flip-flops work on the rising edge. The hold condition concerns the same edge, so its jitter is common to both along the shared part of the clock path.
. **Langkah 1: setup.** Data berangkat di tepi yang bisa terlambat $J$. Data itu harus sampai $t_{su}$ sebelum tepi berikutnya, yang tiba pada $T+\delta$ dan bisa terlalu cepat $J$. Itu syarat pertama. ¦ **Step 1: setup.** Data leaves at an edge that may be late by $J$. It must arrive $t_{su}$ before the next edge, which comes at $T+\delta$ and may be early by $J$. That is the first condition.
. **Langkah 2: hold.** Data yang baru tidak boleh sampai sebelum tepi yang **sama** tiba di penerima, yaitu setelah $\delta$, dan waktu holdnya lewat. $\blacksquare$ ¦ **Step 2: hold.** New data must not arrive before the **same** edge has reached the receiver, after $\delta$, and its hold time has passed. $\blacksquare$
. **Artinya.** Skew yang positif memberi waktu tambahan di jalur itu, tetapi mengambilnya dari jalur berikutnya. Jitter hanya mengurangi waktu. ¦ **What it means.** Positive skew gives this path extra time, but takes it from the next one. Jitter only takes time away.
. **Batas berlakunya:** kalau jalur clock keduanya sudah berpisah sejak awal, jitternya tidak lagi sama, dan harus juga dihitung di syarat hold. ¦ **Where it stops:** if the two clock paths part early, their jitter is no longer common, and it has to be counted in the hold condition too.
}
& ic-skew Kelonggaran setup dan hold terhadap skew. Geser periodenya: kelonggaran hold tidak ikut berubah. ¦ Setup and hold slack against skew. Slide the period: the hold slack does not change.
{= Sebuah rangkaian punya $t_{cq} = 40$ ps, logika 230 ps, $t_{su} = 20$ ps, skew di antara $-20$ dan $20$ ps, dan $J = 10$ ps. Berapa $T$ terkecil? Berapa logika terpendek kalau $t_{cq,min} = 25$ ps dan $t_h = 8$ ps? ¦ A circuit has $t_{cq} = 40$ ps, 230 ps of logic, $t_{su} = 20$ ps, skew between $-20$ and $20$ ps, and $J = 10$ ps. What is the smallest $T$? What is the shortest logic allowed if $t_{cq,min} = 25$ ps and $t_h = 8$ ps?
. **Periodenya.** Kasus terburuk untuk setup adalah $\delta=-20$ ps: $T = 40+230+20+20+20 = 330$ ps, yaitu 3.0 GHz. ¦ **The period.** The worst case for setup is $\delta=-20$ ps: $T = 40+230+20+20+20 = 330$ ps, which is 3.0 GHz.
. **Holdnya.** Kasus terburuk adalah $\delta=20$ ps: $t_{log,min}\ge8+20-25 = 3$ ps. ¦ **Hold.** The worst case is $\delta=20$ ps: $t_{log,min}\ge8+20-25 = 3$ ps.
. **Artinya.** Skew dan jitter bersama-sama memakan 12% dari periodenya. ¦ **What it means.** Skew and jitter together take 12% of the period.
}
# Pohon clock ¦ Clock trees
: Pohon H ¦ H-tree :: jaringan clock yang membelah chip berulang kali dalam bentuk huruf H, sehingga semua ujungnya berjarak sama dari sumbernya. ¦ a clock network that divides the chip again and again in the shape of the letter H, so that all its ends are equally far from the source.
. Menurut rancangannya skew pohon H nol. Yang tersisa adalah variasi buffer clocknya, karena tidak ada dua transistor yang persis sama. ¦ By design the skew of an H-tree is zero. What remains is the variation of its clock buffers, because no two transistors are exactly alike.
{= Tunda setiap buffer clock menyebar secara acak dengan $\sigma = 2$ ps. Dua flip-flop yang bertetangga berada di cabang yang berpisah di akar pohon, 8 buffer di atasnya. Berapa sebaran skew-nya? Berapa kalau cabangnya berpisah hanya 2 buffer di atasnya? ¦ The delay of each clock buffer scatters at random with $\sigma = 2$ ps. Two neighbouring flip-flops lie on branches that part at the root of the tree, 8 buffers above them. What is the spread of their skew? What if the branches part only 2 buffers above?
. **Berpisah di akar.** Buffer yang dipakai bersama hilang saat dikurangkan. Tersisa 8 buffer di setiap cabang: $\sigma_\delta = 2\sqrt{2\cdot8} = 8$ ps. Untuk $4\sigma$ harus disediakan 32 ps. ¦ **Parting at the root.** Buffers used by both cancel in the difference. That leaves 8 buffers in each branch: $\sigma_\delta = 2\sqrt{2\cdot8} = 8$ ps. For $4\sigma$ one has to set aside 32 ps.
. **Berpisah di dekat ujung.** $2\sqrt{2\cdot2} = 4$ ps. ¦ **Parting near the ends.** $2\sqrt{2\cdot2} = 4$ ps.
. **Artinya.** Flip-flop yang saling bertukar data sebaiknya berada di cabang yang sama. ¦ **What it means.** Flip-flops that exchange data should lie on the same branch.
}
. Cara lain adalah menghubungkan ujung-ujung pohonnya menjadi sebuah **jala** (mesh). Kalau $m$ penggerak bekerja paralel, variasinya terata-rata menjadi $\frac\sigma{\sqrt m}$. Harganya adalah daya yang lebih besar. ¦ Another way is to join the ends of the tree into a **mesh**. If $m$ drivers work in parallel, their variation averages down to $\frac\sigma{\sqrt m}$. The price is more power.
. Daya clock memang besar. Clock naik di setiap siklus, sehingga aktivitasnya $\alpha = 1$. Beban 1 nF pada 1 V dan 3 GHz memakai 3 W. Mematikan clock di bagian yang sedang tidak dipakai, [dengan sebuah latch](#/electronics/lessons/ic-register), biasanya memberi penghematan yang paling besar. ¦ Clock power is indeed large. The clock rises in every cycle, so its activity is $\alpha = 1$. A load of 1 nF at 1 V and 3 GHz takes 3 W. Turning off the clock in parts that are not in use, [with a latch](#/electronics/lessons/ic-register), usually saves the most.
# Skew yang berguna ¦ Useful skew
. Skew yang positif memberi waktu tambahan kepada sebuah jalur. Kita bisa memakainya dengan sengaja: clock sebuah register dibuat lebih lambat, supaya tahap yang lambat sebelumnya mendapat waktu dari tahap cepat sesudahnya. Seberapa jauh ini bisa menolong? ¦ Positive skew gives a path extra time. We can use this on purpose: the clock of a register is delayed, so that the slow stage before it takes time from the fast stage after it. How far can this help?
{! Kalau waktu clock setiap register boleh dipilih bebas, periode terkecil adalah **rata-rata terbesar di antara semua lingkaran**: $T_{min} = \max\frac{\sum D}{N_r}$. Di sini $\sum D$ jumlah tunda sepanjang sebuah lingkaran, termasuk $t_{cq}+t_{su}$ setiap tahap, dan $N_r$ banyaknya register di lingkaran itu. ¦ If the clock time of every register may be chosen freely, the smallest period is the **largest average among all loops**: $T_{min} = \max\frac{\sum D}{N_r}$. Here $\sum D$ is the total delay around a loop, including $t_{cq}+t_{su}$ of each stage, and $N_r$ the number of registers in that loop.
. **Asumsi:** hanya syarat setup yang dihitung, dan setiap pergeseran waktu bisa dibuat. ¦ **Assumption:** only the setup condition counts, and any time shift can be built.
. **Langkah 1: syarat setiap tahap.** Sebut $x_i$ pergeseran clock register $i$. Tahap dari $i$ ke $j$ memerlukan $x_i+D_{ij}\le T+x_j$. ¦ **Step 1: the condition of each stage.** Call $x_i$ the clock shift of register $i$. The stage from $i$ to $j$ requires $x_i+D_{ij}\le T+x_j$.
. **Langkah 2: perlu.** Jumlahkan syarat itu sepanjang sebuah lingkaran. Semua $x$ saling menghapus, dan tersisa $\sum D\le TN_r$. ¦ **Step 2: necessary.** Add these conditions around a loop. All $x$ cancel, leaving $\sum D\le TN_r$.
. **Langkah 3: cukup.** Beri setiap tahap panjang $D_{ij}-T$. Kalau jumlahnya paling banyak nol di setiap lingkaran, jalur terpanjang ke setiap register berhingga. Pakai panjang jalur itu sebagai $x_j$. Karena $x_j$ adalah nilai terbesar, $x_j\ge x_i+D_{ij}-T$, dan itulah syaratnya. Algoritma Bellman-Ford menghitungnya. $\blacksquare$ ¦ **Step 3: sufficient.** Give each stage the length $D_{ij}-T$. If every loop sums to at most zero, the longest path to each register is finite. Use the length of that path as $x_j$. Since $x_j$ is the largest value, $x_j\ge x_i+D_{ij}-T$, which is the condition. The Bellman-Ford algorithm computes it. $\blacksquare$
. **Artinya.** Tidak ada cara mengatur clock yang bisa mengalahkan rata-rata sebuah lingkaran. Batas yang sama berlaku untuk [peminjaman waktu](#/electronics/lessons/ic-register) dan untuk pemindahan register di dalam logika (retiming). ¦ **What it means.** No way of arranging the clock can beat the average of a loop. The same bound holds for [time borrowing](#/electronics/lessons/ic-register) and for moving registers within the logic (retiming).
. **Batas berlakunya:** syarat hold membatasi pergeserannya, dan variasi buffer mengurangi keuntungannya. ¦ **Where it stops:** the hold condition limits the shifts, and buffer variation reduces the gain.
}
{= Tiga tahap membentuk lingkaran dengan tunda 300, 180, dan 240 ps. Berapa $T$ tanpa dan dengan skew yang berguna? Berapa pergeserannya? ¦ Three stages form a loop with delays of 300, 180 and 240 ps. What is $T$ without and with useful skew? What are the shifts?
. **Periodenya.** Tanpa skew 300 ps. Dengan skew $\frac{720}3 = 240$ ps, 25% lebih cepat. ¦ **The period.** Without skew 300 ps. With skew $\frac{720}3 = 240$ ps, 25% faster.
. **Pergeserannya.** $x_1 = 0$, $x_2 = 300-240 = 60$, dan $x_3 = 60+180-240 = 0$. Kembali ke register pertama: $0+240-240 = 0$, yang cocok. ¦ **The shifts.** $x_1 = 0$, $x_2 = 300-240 = 60$ and $x_3 = 60+180-240 = 0$. Back at the first register: $0+240-240 = 0$, which agrees.
. **Artinya.** Hanya satu register yang perlu digeser, sejauh 60 ps. ¦ **What it means.** Only one register has to be shifted, by 60 ps.
}
# Ringkasan ¦ Summary
| Syarat ¦ Condition | Rumus ¦ Formula |
| Setup | $T\ge t_{cq}+t_{log}+t_{su}-\delta+2J$ |
| Hold | $t_{cq,min}+t_{log,min}\ge t_h+\delta$ |
| Sebaran skew sesudah $k$ buffer terpisah ¦ Spread of the skew after $k$ separate buffers | $\sigma\sqrt{2k}$ |
| Periode terbaik dengan skew yang berguna ¦ Best period with useful skew | $\max\frac{\sum D}{N_r}$ |
# Tantangan ¦ Challenges
{ **Dua lingkaran.** Tunda dari register A ke B 280 ps, dari B ke A 160 ps, dari B ke C 200 ps, dan dari C ke A 270 ps. Berapa $T_{min}$ dengan skew yang bebas, dan berapa pergeserannya? ¦ **Two loops.** The delay from register A to B is 280 ps, from B to A 160 ps, from B to C 200 ps, and from C to A 270 ps. What is $T_{min}$ with free skew, and what are the shifts?
. **Langkah 1: kedua lingkarannya.** A-B-A: $\frac{440}2 = 220$. A-B-C-A: $\frac{750}3 = 250$. Jadi $T_{min}=250$ ps, dibandingkan dengan 280 ps tanpa skew. ¦ **Step 1: the two loops.** A-B-A: $\frac{440}2 = 220$. A-B-C-A: $\frac{750}3 = 250$. So $T_{min}=250$ ps, compared with 280 ps without skew.
. **Langkah 2: pergeserannya.** $x_A = 0$, $x_B = 30$, dan $x_C = -20$ ps. ¦ **Step 2: the shifts.** $x_A = 0$, $x_B = 30$ and $x_C = -20$ ps.
. **Langkah 3: periksa.** Dari C ke A: $-20+270 = 250$. Dari B ke A: $30+160 = 190\le250$. $\blacksquare$ ¦ **Step 3: check.** From C to A: $-20+270 = 250$. From B to A: $30+160 = 190\le250$. $\blacksquare$
}
{ **Clock yang beresonansi.** Beban clock 1 nF pada 3 GHz dihubungkan dengan induktor, sehingga energinya bolak-balik dan tidak dibuang di setiap siklus. Berapa induktansi yang diperlukan? Kalau faktor kualitasnya $Q = 5$, kira-kira berapa bagian dari dayanya yang tersisa? ¦ **A resonant clock.** A 1 nF clock load at 3 GHz is connected to an inductor, so that its energy swings back and forth instead of being thrown away in each cycle. What inductance is needed? With a quality factor $Q = 5$, about what share of the power remains?
. **Langkah 1: induktansinya.** Resonansi memerlukan $L = \frac1{(2\pi f)^2C} = 2.8$ pH. Itu dibuat dengan ratusan induktor kecil yang paralel. ¦ **Step 1: the inductance.** Resonance needs $L = \frac1{(2\pi f)^2C} = 2.8$ pH. It is made of hundreds of small inductors in parallel.
. **Langkah 2: energinya.** Yang tersimpan $\frac12C\left(\frac V2\right)^2$, dan setiap siklus hilang $\frac{2\pi}Q$ kali itu: $\frac{2\pi}5\cdot\frac18CV^2 = 0.16\,CV^2$. ¦ **Step 2: the energy.** The stored energy is $\frac12C\left(\frac V2\right)^2$, and $\frac{2\pi}Q$ times that is lost per cycle: $\frac{2\pi}5\cdot\frac18CV^2 = 0.16\,CV^2$.
. **Artinya.** Dayanya enam kali lebih kecil. Tetapi clocknya berbentuk sinus, dan hanya bekerja di satu frekuensi. Prosesor yang sering mengubah frekuensinya tidak bisa memakainya. $\blacksquare$ ¦ **What it means.** The power is six times smaller. But the clock is sine-shaped and works at only one frequency. A processor that often changes its frequency cannot use this. $\blacksquare$
}
{ **Beberapa gelombang di dalam logika.** Jalur logika yang paling lambat memerlukan 900 ps dan yang paling cepat 700 ps, tanpa register di tengahnya. Buktikan bahwa beberapa data bisa berjalan bersamaan kalau $T\ge D_{max}-D_{min}+t_{su}+t_h$. Mengapa cara ini jarang dipakai? ¦ **Several waves in the logic.** The slowest logic path takes 900 ps and the fastest 700 ps, without registers in between. Prove that several data can travel at once if $T\ge D_{max}-D_{min}+t_{su}+t_h$. Why is this rarely used?
. **Langkah 1.** Di ujungnya data ke-$k$ tetap dari $kT+D_{max}$ sampai $(k+1)T+D_{min}$, yaitu saat data berikutnya mulai tiba. Selang itu harus cukup untuk setup dan hold. $\blacksquare$ ¦ **Step 1.** At the far end datum $k$ is stable from $kT+D_{max}$ until $(k+1)T+D_{min}$, when the next one starts to arrive. That interval must be long enough for setup and hold. $\blacksquare$
. **Langkah 2.** Dengan 30 ps untuk keduanya periodenya 230 ps, bukan 930 ps. ¦ **Step 2.** With 30 ps for the two, the period is 230 ps rather than 930 ps.
. **Artinya.** Kesulitannya, $D_{max}$ dan $D_{min}$ harus tetap berdekatan pada semua suhu dan tegangan dan di semua chip. Rangkaiannya juga tidak bisa diuji dengan clock yang lambat. ¦ **What it means.** The difficulty is that $D_{max}$ and $D_{min}$ have to stay close at all temperatures and voltages and on all chips. The circuit also cannot be tested with a slow clock.
}
? Penerima sebuah jalur mendapat clock 15 ps lebih lambat daripada pengirimnya. Apa akibatnya untuk jalur itu? ¦ The receiver of a path gets its clock 15 ps later than the sender. What is the effect on that path?
+ Setup lebih longgar dan hold lebih ketat ¦ Setup is looser and hold is tighter
- Setup lebih ketat dan hold lebih longgar ¦ Setup is tighter and hold is looser
- Keduanya lebih longgar ¦ Both are looser
- Keduanya lebih ketat ¦ Both are tighter
^ Di sini $\delta > 0$. ¦ Here $\delta > 0$.
? Jitter naik 5 ps di setiap tepi clock. Apa yang terjadi pada $T$ minimumnya? ¦ Jitter grows by 5 ps on each clock edge. What happens to the minimum $T$?
+ Naik 10 ps ¦ It rises by 10 ps
- Naik 5 ps ¦ It rises by 5 ps
- Turun 5 ps ¦ It falls by 5 ps
- Tetap ¦ It is unchanged
^ Kedua tepinya bisa meleset ke arah yang merugikan. ¦ Both edges can be off in the unfavourable direction.
? Di sebuah jala ada 16 penggerak clock yang paralel, masing-masing dengan $\sigma = 4$ ps. Berapa sebaran rata-ratanya? ¦ A mesh has 16 clock drivers in parallel, each with $\sigma = 4$ ps. What is the spread of their average?
+ 1 ps
- 0.25 ps
- 4 ps
- 16 ps
^ $\frac4{\sqrt{16}}$.
? Sebuah lingkaran punya dua tahap dengan tunda 400 dan 200 ps. Berapa $T$ terbaiknya dengan skew yang berguna? ¦ A loop has two stages with delays of 400 and 200 ps. What is its best $T$ with useful skew?
+ 300 ps
- 400 ps
- 200 ps
- 600 ps
^ Rata-rata lingkarannya. ¦ The average of the loop.
? Sebuah pipeline tidak punya lingkaran. Batas apa yang diberikan teorema skew yang berguna untuk $T$, kalau hanya setup yang dihitung? ¦ A pipeline has **no** loops. What limit on $T$ does the useful-skew theorem give, if only setup counts?
+ Tidak ada batas ¦ No limit
- Tunda tahap yang paling lambat ¦ The delay of the slowest stage
- Rata-rata semua tahap ¦ The average of all stages
- Setengah tunda tahap yang paling lambat ¦ Half the delay of the slowest stage
^ Yang membatasi dalam praktik adalah syarat hold, variasi, dan seberapa lambat ujungnya boleh bekerja. ¦ In practice the limits are the hold condition, variation, and how late the far end may be.
? Mengapa jala clock memakai lebih banyak daya daripada pohon? ¦ Why does a clock mesh use more power than a tree?
+ Karena kapasitansi kawatnya lebih besar ¦ Because its wire capacitance is larger
- Karena frekuensinya lebih tinggi ¦ Because its frequency is higher
- Karena tegangannya lebih tinggi ¦ Because its voltage is higher
- Karena skew-nya lebih besar ¦ Because its skew is larger
^ Semua kapasitansi itu diisi di setiap siklus, $\alpha = 1$. ¦ All of that capacitance is charged in every cycle, $\alpha = 1$.
`),
];
