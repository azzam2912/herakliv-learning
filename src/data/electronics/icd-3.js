// Digital IC design 10–13: latches and registers, metastability, wires, clock distribution. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const IC_TIME = [
lesson('ic-register', 'ic-waktu', 'Latch, register, dan meminjam waktu ¦ Latches, registers and time borrowing', 'Dari mana waktu setup datang, dan kenapa latch bisa memakai waktu yang disia-siakan flip-flop. ¦ Where setup time comes from, and why latches can use time that flip-flops waste.', String.raw`
. Di [register dan clock](#/chips/lessons/sekuensial) setup dan hold adalah angka dari buku data. Di sini angka itu keluar dari rangkaiannya. ¦ In [registers and clocks](#/chips/lessons/sekuensial) setup and hold were figures from a data sheet. Here they come out of the circuit.
# Latch jadi flip-flop ¦ From latch to flip-flop
. **Latch**: gerbang transmisi di depan dua inverter silang. Saat clock-nya aktif ia **transparan**, selebihnya ia menahan. Dua latch berantai dengan clock berlawanan, *master* lalu *slave*, jadi **flip-flop**: hanya nilai di tepi clock yang lewat. ¦ **Latch**: a transmission gate in front of two cross-coupled inverters. While its clock is active it is **transparent**, otherwise it holds. Two latches in a row on opposite clocks, a master and a slave, make a **flip-flop**: only the value at the clock edge gets through.
| | Waktunya ¦ The time |
| Setup $t_{su}$ | Data harus sampai ke loop master: 1 gerbang transmisi + 3 inverter ¦ Data must reach the master's loop: 1 transmission gate + 3 inverters |
| Clock ke Q $t_{cq}$ ¦ Clock-to-Q $t_{cq}$ | Lewat slave: 1 gerbang transmisi + 1 inverter ¦ Through the slave: 1 transmission gate + 1 inverter |
| Hold $t_h$ | Sekitar nol: gerbang masternya langsung menutup ¦ About zero: the master's gate shuts at once |
# Setup bukan tebing ¦ Setup is not a cliff
. Kalau data datang makin dekat ke tepi clock, flip-flop nggak tiba-tiba gagal. Ia makin **lambat**, karena loop-nya mulai lebih dekat ke [titik ragu](#/electronics/lessons/el-memori). ¦ As data arrives closer to the clock edge, the flip-flop does not suddenly fail. It gets **slower**, because its loop starts closer to the [undecided point](#/electronics/lessons/el-memori).
{! Kalau data datang $s$ sebelum tepi clock dan $t_{cq}(s)$ makin besar untuk $s$ yang makin kecil, waktu total data ke Q, $s+t_{cq}(s)$, minimum di titik $\frac{dt_{cq}}{ds} = -1$. ¦ If data arrives $s$ before the clock edge and $t_{cq}(s)$ grows as $s$ shrinks, the total time from data to Q, $s+t_{cq}(s)$, is least where $\frac{dt_{cq}}{ds} = -1$.
. **Asumsi:** $t_{cq}$ cembung dan bisa diturunkan. Model putusan eksponensial: $t_{cq} = t_0-\tau_r\ln\left(1-e^{-(s-s_0)/\tau_r}\right)$. ¦ **Assumption:** $t_{cq}$ is convex and differentiable. A model with exponential decisions: $t_{cq} = t_0-\tau_r\ln\left(1-e^{-(s-s_0)/\tau_r}\right)$.
. Turunan $s+t_{cq}$ nol di sana, dan kecembungan membuatnya minimum. Dengan modelnya: $\frac{e^{-y}}{1-e^{-y}} = 1$ untuk $y = \frac{s-s_0}{\tau_r}$, jadi $y = \ln2$. $\blacksquare$ ¦ There the derivative of $s+t_{cq}$ vanishes, and convexity makes it a minimum. In the model: $\frac{e^{-y}}{1-e^{-y}} = 1$ for $y = \frac{s-s_0}{\tau_r}$, so $y = \ln2$. $\blacksquare$
. **Batas berlakunya:** buku data biasanya memakai definisi lain, yaitu $s$ saat $t_{cq}$ naik 5 atau 10%. Itu lebih aman tapi membuang waktu. ¦ **Where it stops:** data sheets usually define it otherwise, as the $s$ at which $t_{cq}$ has grown by 5 or 10%. That is safer but wastes time.
}
& ic-setup Clock ke Q dan data ke Q terhadap waktu kedatangan data. Geser konstanta waktu loop-nya. ¦ Clock-to-Q and data-to-Q against the arrival of the data. Move the time constant of the loop.
{= $t_0 = 30$ ps, $s_0 = 10$ ps, $\tau_r = 12$ ps. Setup terbaik dan ongkos total flip-flopnya? ¦ $t_0 = 30$ ps, $s_0 = 10$ ps, $\tau_r = 12$ ps. The best setup and the total cost of the flip-flop?
. $t_{su} = 10+12\ln2 = 18.3$ ps, $t_{cq} = 30+12\ln2 = 38.3$ ps. Tiap tahap pipeline membayar 56.6 ps, hampir 4 inverter FO4. ¦ $t_{su} = 10+12\ln2 = 18.3$ ps, $t_{cq} = 30+12\ln2 = 38.3$ ps. Every pipeline stage pays 56.6 ps, almost 4 FO4 inverters.
}
# Meminjam ¦ Borrowing
. Flip-flop adalah pintu yang terbuka sesaat: data yang datang lebih awal harus menunggu. Latch adalah pintu yang terbuka setengah periode: data yang terlambat masih boleh lewat, dan mengambil waktunya dari tahap berikutnya. ¦ A flip-flop is a door that opens for an instant: early data must wait. A latch is a door that stays open for half a period: late data may still pass, taking the time from the next stage.
{! Loop $2m$ latch berselang-seling fase bekerja di periode $T$ persis kalau (1) total tunda loop $\le mT$, dan (2) tiap deretan $j$ tahap berurutan bertunda total $\le(j+1)\frac T2-t_{su}$. ¦ A loop of $2m$ latches in alternating phases works at period $T$ exactly when (1) the total delay around the loop is $\le mT$, and (2) every run of $j$ consecutive stages has a total delay $\le(j+1)\frac T2-t_{su}$.
. **Asumsi:** clock ideal 50%, tunda tiap tahap $D_i$ sudah termasuk $t_{dq}$ latch, hold aman. ¦ **Assumption:** an ideal 50% clock, each stage delay $D_i$ includes the latch's $t_{dq}$, hold is met.
. Ukur kedatangan $a_i$ dari saat latch ke-$i$ terbuka. Data yang terlalu cepat menunggu, jadi ia berangkat di $\max(a_i,0)$, dan latch berikutnya terbuka $\frac T2$ kemudian: ¦ Measure the arrival $a_i$ from the moment latch $i$ opens. Early data waits, so it leaves at $\max(a_i,0)$, and the next latch opens $\frac T2$ later:
= a_{i+1} = \max(a_i,0)+D_i-\tfrac T2
. Buka rekursinya: $a_{i+1}$ adalah maksimum dari $\sum(D-\frac T2)$ atas semua deretan yang berakhir di tahap $i$. Sekali putaran menambah $\sum D-mT$. Kalau itu positif, $a$ tumbuh tanpa batas. Kalau nggak, deretan yang lebih panjang dari satu putaran nggak pernah menang. ¦ Unroll the recursion: $a_{i+1}$ is the largest $\sum(D-\frac T2)$ over all runs that end at stage $i$. One lap adds $\sum D-mT$. If that is positive, $a$ grows without bound. If not, runs longer than a lap never win.
. Latch menerima data asal $a\le\frac T2-t_{su}$, dan itu syarat (2). $\blacksquare$ ¦ The latch accepts data as long as $a\le\frac T2-t_{su}$, which is condition (2). $\blacksquare$
. **Batas berlakunya:** hold jadi lebih berbahaya, karena pintu yang terbuka lama juga meloloskan data yang terlalu cepat. Karena itu kedua fasenya diberi jeda. ¦ **Where it stops:** hold gets more dangerous, since a door that stays open also lets data race through. That is why the two phases get a gap between them.
}
{= Loop dua tahap, logikanya 300 ps dan 200 ps. Dengan flip-flop (56.6 ps) atau dengan 4 latch ($t_{dq} = 20$ ps, tiap logika dibelah dua). Periodenya? ¦ A two-stage loop with 300 ps and 200 ps of logic. With flip-flops (56.6 ps), or with 4 latches ($t_{dq} = 20$ ps, each block cut in half). The period?
. Flip-flop: tahap terlambat menentukan: $300+56.6 = 357$ ps. Latch: $\frac{300+200+4\cdot20}2 = 290$ ps. Syarat (2) aman: deretan terburuk dua tahap $340\le\frac32\cdot290-t_{su}$. Meminjam membeli 19%. ¦ Flip-flops: the slowest stage decides: $300+56.6 = 357$ ps. Latches: $\frac{300+200+4\cdot20}2 = 290$ ps. Condition (2) holds: the worst run of two stages is $340\le\frac32\cdot290-t_{su}$. Borrowing buys 19%.
}
# Tantangan ¦ Challenges
{ (Clock yang dimatikan) Untuk hemat daya kamu menulis ‹assign gclk = clk & en›. Kenapa itu berbahaya, dan kenapa satu latch menyelesaikannya? ¦ (Gating a clock) To save power you write ‹assign gclk = clk & en›. Why is that dangerous, and why does one latch fix it?
. Kalau ‹en› berubah saat ‹clk› 1, keluarannya berisi pulsa pendek, dan tiap flip-flop di hilir bisa mengambil data di tengah periode atau jadi ragu. ¦ If ‹en› changes while ‹clk› is 1, the output contains a runt pulse, and every flip-flop downstream may sample in mid-period or hesitate.
. Lewatkan ‹en› ke latch yang transparan saat ‹clk› 0. Selama ‹clk› 1 ia menahan, jadi AND-nya nggak melihat perubahan. ‹en› juga punya waktu sampai tepi naik, bukan hanya setengah periode. $\blacksquare$ ¦ Send ‹en› through a latch that is transparent while ‹clk› is 0. While ‹clk› is 1 it holds, so the AND sees no change. ‹en› also has until the rising edge, not just half a period. $\blacksquare$
}
{ (Hold nggak bisa ditawar) Flip-flop dengan $t_{cq,min} = 25$ ps, $t_h = 10$ ps, dan skew 40 ps langsung menyambung ke flip-flop berikutnya. Berapa tunda yang harus ditambah? Kenapa menurunkan frekuensi nggak menolong? ¦ (Hold is not negotiable) A flip-flop with $t_{cq,min} = 25$ ps, $t_h = 10$ ps and 40 ps of skew feeds the next flip-flop directly. How much delay must be added? Why does lowering the frequency not help?
. $t_{cq,min}+t_{log,min}\ge t_h+t_{skew}$: butuh $50-25 = 25$ ps, sekitar dua buffer. Kedua sisi menyangkut tepi clock yang **sama**, jadi $T$ nggak muncul. Chip dengan pelanggaran setup bisa dijual lebih murah. Chip dengan pelanggaran hold adalah sampah. $\blacksquare$ ¦ $t_{cq,min}+t_{log,min}\ge t_h+t_{skew}$: it needs $50-25 = 25$ ps, some two buffers. Both sides concern the **same** clock edge, so $T$ does not appear. A chip that misses setup can be sold as a slower one. A chip that misses hold is scrap. $\blacksquare$
}
{ (Latch berpulsa) Ganti flip-flop dengan satu latch yang terbuka hanya selama $w = 40$ ps. Ongkosnya tinggal $t_{dq} = 20$ ps. Berapa tunda logika **minimum** sekarang, dengan $t_{cq,min} = 25$, $t_h = 10$? ¦ (Pulsed latch) Replace the flip-flop by a single latch that opens for just $w = 40$ ps. Its cost falls to $t_{dq} = 20$ ps. What is the **minimum** logic delay now, with $t_{cq,min} = 25$, $t_h = 10$?
. Data baru berangkat di awal pulsa dan nggak boleh sampai ke latch berikutnya sebelum pulsa itu selesai ditambah hold: $25+t_{min}\ge40+10$, jadi 25 ps di **setiap** jalur, tanpa skew. Kecepatan dibayar dengan ribuan buffer hold. $\blacksquare$ ¦ New data leaves at the start of the pulse and must not reach the next latch before that pulse ends plus the hold time: $25+t_{min}\ge40+10$, so 25 ps on **every** path, before any skew. The speed is paid for with thousands of hold buffers. $\blacksquare$
}
? $t_{cq} = 40$, $t_{su} = 20$, logika 240 ps. Clock tercepat? ¦ $t_{cq} = 40$, $t_{su} = 20$, 240 ps of logic. The fastest clock?
+ 3.33 GHz
- 4.17 GHz
- 3.57 GHz
- 2.50 GHz
^ $\frac1{300\ \text{ps}}$.
? Flip-flop master-slave: kapan master transparan? ¦ In a rising-edge master-slave flip-flop, when is the master transparent?
+ Saat clock rendah ¦ While the clock is low
- Saat clock tinggi ¦ While the clock is high
- Hanya di tepi ¦ Only at the edge
- Selalu ¦ Always
^ Di tepi naik ia menutup dan slave membuka. ¦ At the rising edge it shuts and the slave opens.
? Apa yang terjadi pada $t_{cq}$ kalau setup hampir dilanggar? ¦ What happens to $t_{cq}$ when setup is nearly violated?
+ Membesar ¦ It grows
- Mengecil ¦ It shrinks
- Tetap ¦ It stays the same
- Jadi nol ¦ It becomes zero
^ Loop-nya mulai dekat titik ragu. ¦ The loop starts near the undecided point.
? Dua tahap logika 200 dan 100 ps di antara latch, loop satu siklus, $t_{dq}$ 10 ps. $T$ terkecil dari syarat (1)? ¦ Two logic stages of 200 and 100 ps between latches, a one-cycle loop, $t_{dq}$ 10 ps. The least $T$ from condition (1)?
+ 320 ps
- 420 ps
- 300 ps
- 210 ps
^ $200+100+2\cdot10$.
? Pelanggaran hold diperbaiki dengan? ¦ A hold violation is fixed by?
+ Menambah tunda di jalur pendek ¦ Adding delay to the short path
- Menurunkan frekuensi ¦ Lowering the frequency
- Mempercepat logikanya ¦ Speeding up the logic
- Menambah setup ¦ Adding setup time
^ $T$ nggak ada di syarat hold. ¦ $T$ is not in the hold condition.
? Kenapa pipeline yang makin dalam makin kurang untung? ¦ Why do deeper pipelines pay less and less?
+ Ongkos flip-flop tetap per tahap ¦ The flip-flop cost per stage is fixed
- Logikanya jadi lebih banyak ¦ There is more logic
- Clock-nya harus lebih lambat ¦ The clock has to slow down
- Setup-nya jadi nol ¦ Setup becomes zero
^ 57 ps dari 300 beda dengan 57 ps dari 100. ¦ 57 ps out of 300 is not 57 ps out of 100.
`),
lesson('ic-meta', 'ic-waktu', 'Sinkroniser dan metastabilitas ¦ Synchronisers and metastability', 'Berapa sering sinkroniser gagal, kenapa catu rendah membuatnya hancur, dan cara mengirim banyak bit. ¦ How often a synchroniser fails, why a low supply ruins it, and how to send many bits.', String.raw`
. [Memori dan metastabilitas](#/electronics/lessons/el-memori) membuktikan keraguan nggak bisa dihilangkan dan meluruh sebagai $e^{-t/\tau}$. Sekarang kita hitung laju gagalnya sampai ke tingkat chip. ¦ [Memory and metastability](#/electronics/lessons/el-memori) proved that hesitation cannot be removed and decays as $e^{-t/\tau}$. Now we work out the failure rate for a whole chip.
# Dari mana MTBF ¦ Where the MTBF comes from
{! Kalau selisih awal loop bergantung linear pada waktu kedatangan, $d_0 = a\,x$ ($x$ diukur dari titik ragu), laju gagal setelah menunggu $t_w$ adalah $f_cf_dT_0e^{-t_w/\tau}$ dengan $T_0 = \frac{2V_s}a$. ¦ If the initial difference in the loop depends linearly on the arrival time, $d_0 = a\,x$ ($x$ measured from the undecided point), the failure rate after waiting $t_w$ is $f_cf_dT_0e^{-t_w/\tau}$ with $T_0 = \frac{2V_s}a$.
. **Asumsi:** data dan clock nggak berhubungan, jadi $x$ tersebar **rata** di satu periode clock. Belum diputuskan berarti $|d|<V_s$. ¦ **Assumption:** data and clock are unrelated, so $x$ is **uniform** over a clock period. Undecided means $|d|<V_s$.
. Setelah $t_w$ selisihnya $a\,x\,e^{t_w/\tau}$. Itu masih di bawah $V_s$ kalau $|x|<\frac{V_s}ae^{-t_w/\tau}$: jendela selebar $T_0e^{-t_w/\tau}$. ¦ After $t_w$ the difference is $a\,x\,e^{t_w/\tau}$. It is still below $V_s$ if $|x|<\frac{V_s}ae^{-t_w/\tau}$: a window of width $T_0e^{-t_w/\tau}$.
. Tiap perubahan data jatuh di jendela itu dengan peluang $\frac{T_0e^{-t_w/\tau}}{T_c}$, dan ada $f_d$ perubahan per detik. $\blacksquare$ ¦ Each data change falls into it with probability $\frac{T_0e^{-t_w/\tau}}{T_c}$, and there are $f_d$ changes per second. $\blacksquare$
. **Batas berlakunya:** kalau clock-nya **berhubungan**, misalnya dari kristal yang sama dengan perbandingan 3:2, $x$ nggak rata. Bisa jadi ia selalu aman, atau selalu tepat di titik ragu. ¦ **Where it stops:** if the clocks are **related**, say from the same crystal at a ratio of 3:2, $x$ is not uniform. It may always be safe, or always land right on the undecided point.
}
{! Rantai $k$ flip-flop punya laju gagal sebanding $e^{-(k-1)(T-t_o)/\tau}$ dengan $t_o = t_{su}+t_{cq}$: tiap flip-flop tambahan mengalikan MTBF dengan $e^{(T-t_o)/\tau}$. ¦ A chain of $k$ flip-flops fails at a rate proportional to $e^{-(k-1)(T-t_o)/\tau}$ with $t_o = t_{su}+t_{cq}$: each extra flip-flop multiplies the MTBF by $e^{(T-t_o)/\tau}$.
. **Asumsi:** semua flip-flop punya $\tau$ yang sama, nggak ada logika di antaranya. ¦ **Assumption:** all flip-flops share the same $\tau$, with no logic in between.
. Flip-flop kedua baru ikut ragu kalau keluaran yang pertama berubah tepat di jendelanya. Peluang keluaran pertama belum tenang setelah $t$ adalah $\propto e^{-t/\tau}$, jadi waktu tenangnya punya kerapatan $\propto\frac1\tau e^{-t/\tau}$, dan jendela tahap kedua yang selebar $\epsilon$ di sekitar $T-t_{su}$ kena dengan peluang $\propto\frac\epsilon\tau e^{-(T-t_o)/\tau}$. ¦ The second flip-flop hesitates only if the first one's output changes right in its window. The chance that the first output is unsettled after $t$ is $\propto e^{-t/\tau}$, so its settling time has density $\propto\frac1\tau e^{-t/\tau}$, and the second stage's window of width $\epsilon$ around $T-t_{su}$ is hit with probability $\propto\frac\epsilon\tau e^{-(T-t_o)/\tau}$.
. Dari situ ceritanya berulang di tahap berikutnya. Eksponennya menjumlah. $\blacksquare$ ¦ From there the story repeats at the next stage. The exponents add. $\blacksquare$
. **Batas berlakunya:** logika di antara kedua flip-flop memakan $T-t_o$, dan eksponensial menghukumnya. Dua flip-flop sinkroniser harus bersebelahan. ¦ **Where it stops:** logic between the flip-flops eats into $T-t_o$, and the exponential punishes it. The two synchroniser flip-flops must sit side by side.
}
{= $\tau = 15$ ps, $T_0 = 20$ ps, $f_c = 2$ GHz, $f_d = 200$ MHz, $t_o = 50$ ps. MTBF dengan dua flip-flop? Untuk 1000 sinkroniser di sejuta chip? ¦ $\tau = 15$ ps, $T_0 = 20$ ps, $f_c = 2$ GHz, $f_d = 200$ MHz, $t_o = 50$ ps. The MTBF with two flip-flops? And for 1000 synchronisers in a million chips?
. $t_w = 450$ ps: $\frac{e^{30}}{20\ \text{ps}\cdot4\cdot10^{17}} = 1.3\cdot10^6$ s, 15 hari. Nggak bisa dipakai. Tiga: dikali lagi $e^{30}$, $4.5\cdot10^{11}$ tahun. Dibagi $10^9$ sinkroniser: 450 tahun antara dua kegagalan di **seluruh** produksi. ¦ $t_w = 450$ ps: $\frac{e^{30}}{20\ \text{ps}\cdot4\cdot10^{17}} = 1.3\cdot10^6$ s, 15 days. Useless. Three: times $e^{30}$ again, $4.5\cdot10^{11}$ years. Over $10^9$ synchronisers: 450 years between failures across the **whole** production.
}
& ic-mtbf Logaritma MTBF terhadap frekuensi clock, untuk dua, tiga, dan empat flip-flop. Geser $\tau$. ¦ The logarithm of the MTBF against clock frequency for two, three and four flip-flops. Move $\tau$.
# Catu rendah ¦ Low supply
{= $\tau = \frac C{g_m}$, dan di titik ragu tiap gerbang ada di $\frac V2$. Bandingkan $\tau$ di 1 V dan 0.7 V untuk $V_T = 0.3$ (hukum kuadrat). Apa yang terjadi pada MTBF 15 hari tadi? ¦ $\tau = \frac C{g_m}$, and at the undecided point every gate sits at $\frac V2$. Compare $\tau$ at 1 V and 0.7 V for $V_T = 0.3$ (square law). What becomes of those 15 days?
. $g_m\propto\frac V2-V_T$: 0.2 V lawan 0.05 V, jadi $\tau$ naik **4 kali**, ke 60 ps. $\frac{e^{7.5}}{8\cdot10^6} = 0.23$ **milidetik**. Gerbang biasa hanya melambat sekitar 1.5 kali. Karena itu sinkroniser memakai transistor ber-$V_T$ rendah atau catu sendiri. ¦ $g_m\propto\frac V2-V_T$: 0.2 V against 0.05 V, so $\tau$ rises **4 times**, to 60 ps. $\frac{e^{7.5}}{8\cdot10^6} = 0.23$ **milliseconds**. An ordinary gate slows down only about 1.5 times. That is why synchronisers use low-$V_T$ transistors or a supply of their own.
}
# Banyak bit ¦ Many bits
. Sinkroniser menjanjikan 0 atau 1 yang rapi, **bukan** nilai yang mana. Kalau 8 bit berubah bersama, sebagian bisa lolos satu siklus lebih awal, dan penerimanya melihat bilangan yang nggak pernah ada. ¦ A synchroniser promises a clean 0 or 1, **not** which one. If 8 bits change together, some may get through a cycle earlier, and the receiver sees a number that never existed.
| Cara ¦ Method | Kapan ¦ When |
| Kode Gray ¦ Gray code | Penghitung: hanya satu bit berubah per langkah ¦ Counters: one bit changes per step |
| Jabat tangan ¦ Handshake | Data ditahan sampai tanda terimanya kembali ¦ Data is held until the acknowledge returns |
| [FIFO asinkron](#/chips/lessons/cdc) ¦ [Asynchronous FIFO](#/chips/lessons/cdc) | Aliran data penuh, dengan penunjuk Gray ¦ Full streams, with Gray pointers |
# Tantangan ¦ Challenges
{ (Jabat tangan) *Request* dan *acknowledge* masing-masing lewat dua flip-flop sinkroniser, dengan empat perubahan per kata (naik, naik, turun, turun). Berapa siklus per kata kalau kedua clock kira-kira sama cepat? Berapa kata per detik di 1 GHz? ¦ (Handshake) Request and acknowledge each pass two synchroniser flip-flops, with four changes per word (up, up, down, down). How many cycles per word if both clocks run at about the same speed? How many words per second at 1 GHz?
. Tiap perubahan butuh sampai 2 siklus sinkroniser ditambah 1 untuk bereaksi: $4\cdot3 = 12$ siklus. 83 juta kata per detik. Dengan jabat tangan dua fase (tiap perubahan punya arti) jadi 6 siklus. FIFO memberi satu kata per siklus. $\blacksquare$ ¦ Each change takes up to 2 synchroniser cycles plus 1 to react: $4\cdot3 = 12$ cycles. 83 million words a second. A two-phase handshake (every change means something) takes 6. A FIFO gives one word per cycle. $\blacksquare$
}
{ (Dua sinkroniser untuk satu sinyal) Kamu menyambung satu sinyal asinkron ke dua sinkroniser terpisah, lalu memakai kedua keluarannya di satu FSM. Buktikan itu salah berapa pun MTBF-nya. ¦ (Two synchronisers for one signal) You feed one asynchronous signal to two separate synchronisers and use both outputs in one FSM. Prove that this is wrong whatever the MTBF.
. Sinyal yang berubah di dekat tepi clock bisa ditangkap oleh yang satu dan dilewatkan oleh yang lain, karena titik ragu dan tunda kabelnya berbeda. Itu bukan kegagalan sinkroniser: keduanya memberi nilai yang sah, tapi berbeda selama satu siklus. ¦ A signal changing near the clock edge can be caught by one and missed by the other, since their undecided points and wire delays differ. That is no synchroniser failure: both give a valid value, but they differ for a cycle.
. Peluangnya selebar **selisih** jendela, puluhan ps per periode, tanpa eksponensial: jutaan kali per detik. Sinkronkan **sekali**, lalu cabangkan. $\blacksquare$ ¦ Its probability is the **offset** between the windows, tens of ps per period, with no exponential: millions of times a second. Synchronise **once**, then fan out. $\blacksquare$
}
{ (Reset) Kenapa reset boleh dinyalakan tanpa clock, tapi harus **dilepas** serempak dengan clock? ¦ (Reset) Why may a reset be asserted without a clock, but must be **released** in step with it?
. Menyalakan memaksa loop ke satu keadaan, tanpa balapan. Melepaskannya dekat tepi clock adalah data asinkron biasa: sebagian flip-flop lepas di siklus ini, sebagian di siklus berikutnya, dan FSM satu-panas bisa mulai dengan nol atau dua bit menyala. ¦ Asserting forces the loop into one state, with no race. Releasing near a clock edge is ordinary asynchronous data: some flip-flops get free in this cycle, some in the next, and a one-hot FSM may start with none or two bits set.
. Obatnya: rantai dua flip-flop yang di-reset asinkron dan mengambil 1 secara sinkron. Keluarannya jadi reset untuk semua yang lain. $\blacksquare$ ¦ The cure: a chain of two flip-flops, reset asynchronously, that shift in a 1 synchronously. Its output is the reset for all the others. $\blacksquare$
}
? $\tau = 10$ ps. Menambah 69 ps waktu tunggu mengalikan MTBF dengan? ¦ $\tau = 10$ ps. Another 69 ps of waiting multiplies the MTBF by?
+ 1000
- 69
- 6.9
- 100
^ $e^{6.9}$.
? Dua kali lebih banyak chip terjual. MTBF seluruh produk? ¦ Twice as many chips are sold. The MTBF of the whole product?
+ Separuh ¦ Halves
- Tetap ¦ Is unchanged
- Dua kali ¦ Doubles
- Seperempat ¦ Falls to a quarter
^ Laju gagalnya menjumlah. ¦ Failure rates add.
? Logika 100 ps disisipkan di antara dua flip-flop sinkroniser, $\tau = 20$ ps. MTBF turun? ¦ 100 ps of logic is put between two synchroniser flip-flops, $\tau = 20$ ps. The MTBF falls by?
+ 148 kali ¦ 148 times
- 5 kali ¦ 5 times
- 20 kali ¦ 20 times
- 2.7 kali ¦ 2.7 times
^ $e^5$.
? Keluaran sinkroniser setelah data berubah dekat tepi clock? ¦ A synchroniser's output after data changed near the clock edge?
+ Nilai lama atau baru, keduanya mungkin ¦ The old or the new value, either is possible
- Pasti nilai baru ¦ Surely the new value
- Pasti nilai lama ¦ Surely the old value
- Selalu setengah tegangan ¦ Always half the voltage
^ Yang dijamin hanya kerapiannya. ¦ Only its cleanness is guaranteed.
? Penghitung biner 0111 ke 1000 disinkronkan per bit. Nilai yang bisa terbaca? ¦ A binary counter goes from 0111 to 1000 and is synchronised bit by bit. Which value can be read?
+ Apa saja dari 0 sampai 15 ¦ Anything from 0 to 15
- Hanya 7 atau 8 ¦ Only 7 or 8
- Hanya 0 atau 15 ¦ Only 0 or 15
- Selalu 8 ¦ Always 8
^ Keempat bitnya berubah, masing-masing lama atau baru. ¦ All four bits change, each old or new.
? Kenapa $\tau$ memburuk lebih cepat dari tunda gerbang saat catu turun? ¦ Why does $\tau$ worsen faster than gate delay as the supply falls?
+ Gerbangnya hanya mendapat $\frac V2$ ¦ Its gates get only $\frac V2$
- Kapasitansinya naik ¦ Its capacitance rises
- Clock-nya melambat ¦ Its clock slows down
- $T_0$ jadi nol ¦ $T_0$ becomes zero
^ $\frac V2-V_T$ habis lebih dulu dari $V-V_T$. ¦ $\frac V2-V_T$ runs out before $V-V_T$ does.
`),
lesson('ic-kawat', 'ic-waktu', 'Kawat: penguat ulang dan kopling ¦ Wires: repeaters and coupling', 'Kawat global memakan daya dan waktu lebih banyak dari logikanya, dan tetangganya ikut bicara. ¦ Global wires take more power and time than the logic, and their neighbours join in.', String.raw`
. Di [interkoneksi](#/electronics/lessons/fb-kawat) tunda kawat polos $0.38rcL^2$, dan penguat ulang membuatnya linear. Di sini kita cari ukurannya, energinya, dan apa yang dilakukan kawat sebelah. ¦ In [interconnect](#/electronics/lessons/fb-kawat) a bare wire took $0.38rcL^2$, and repeaters made that linear. Here we find their size, their energy, and what the wire next door does.
# Ongkos penguat ulang ¦ What repeaters cost
{! Penguat ulang yang optimal menambah kapasitansi tepat $2\sqrt{\frac{0.38}{1.38}} = 1.05$ kali kapasitansi kawatnya sendiri, di teknologi **apa pun**. Energinya jadi dua kali lipat. ¦ Optimal repeaters add a capacitance of exactly $2\sqrt{\frac{0.38}{1.38}} = 1.05$ times that of the wire itself, in **any** technology. They double the energy.
. **Asumsi:** inverter dengan $R_0$, $C_0$ (masukan sama dengan keluaran), dibesarkan $s$ kali, tiap $\ell$. ¦ **Assumption:** inverters with $R_0$, $C_0$ (input equal to output), scaled by $s$, one every $\ell$.
. Tunda per panjang: ¦ Delay per length:
= \frac T\ell = \frac{1.38R_0C_0}\ell+0.38rc\,\ell+0.69\left(\frac{R_0c}s+rC_0s\right)
. $s$ dan $\ell$ terpisah! Masing-masing pasangan minimum saat kedua sukunya sama: $\ell^* = \sqrt{\frac{1.38R_0C_0}{0.38rc}}$ dan $s^* = \sqrt{\frac{R_0c}{rC_0}}$. ¦ $s$ and $\ell$ separate! Each pair is least when its two terms are equal: $\ell^* = \sqrt{\frac{1.38R_0C_0}{0.38rc}}$ and $s^* = \sqrt{\frac{R_0c}{rC_0}}$.
. Kapasitansi penguat (masukan dan keluaran) per kapasitansi kawat: ¦ Repeater capacitance (input and output) per wire capacitance:
= \frac{2s^*C_0}{c\,\ell^*} = \frac{2\sqrt{R_0C_0c/r}}{c\sqrt{1.38R_0C_0/0.38rc}} = 2\sqrt{\tfrac{0.38}{1.38}} = 1.05\qquad\blacksquare
. **Batas berlakunya:** angka 0.38 dan 0.69 milik titik 50%, dan induktansi diabaikan. Kalau keluaran inverternya lebih ringan dari masukannya, angkanya bergeser sedikit. ¦ **Where it stops:** 0.38 and 0.69 belong to the 50% point, and inductance is neglected. If the inverter's output is lighter than its input, the figure shifts a little.
}
{= Kawat atas $r = 2$ Ω/µm, $c = 0.2$ fF/µm, $R_0C_0 = 0.5$ ps. Jarak penguat dan tunda untuk 10 mm? ¦ An upper wire with $r = 2$ Ω/µm, $c = 0.2$ fF/µm, $R_0C_0 = 0.5$ ps. The repeater spacing and the delay over 10 mm?
. $\ell^* = 67$ µm. $\frac T\ell = 2\sqrt{1.38\cdot0.38\,R_0C_0rc}+1.38\sqrt{R_0C_0rc} = 40$ fs/µm: **400 ps** untuk 10 mm, lebih dari satu siklus di 3 GHz. Sinyal yang menyeberangi chip harus masuk pipeline. ¦ $\ell^* = 67$ µm. $\frac T\ell = 2\sqrt{1.38\cdot0.38\,R_0C_0rc}+1.38\sqrt{R_0C_0rc} = 40$ fs/µm: **400 ps** for 10 mm, more than a cycle at 3 GHz. Signals that cross a chip have to be pipelined.
}
{= Pakai penguat separuh ukuran dengan jarak 1.5 kali. Berapa lebih lambat, dan berapa energinya hemat? ¦ Use repeaters of half the size at 1.5 times the spacing. How much slower, and how much energy is saved?
. Dalam satuan $\sqrt{R_0C_0rc}$: $0.724\left(\frac1{1.5}+1.5\right)+0.69(2+0.5) = 3.29$ lawan $2.83$: 16% lebih lambat. Energi: $1+1.05\cdot\frac{0.5}{1.5} = 1.35$ lawan $2.05$: **34% lebih hemat**. Titik optimum waktu lagi-lagi boros. ¦ In units of $\sqrt{R_0C_0rc}$: $0.724\left(\frac1{1.5}+1.5\right)+0.69(2+0.5) = 3.29$ against $2.83$: 16% slower. Energy: $1+1.05\cdot\frac{0.5}{1.5} = 1.35$ against $2.05$: **34% less**. The time optimum is wasteful once more.
}
& ic-ulang Tunda dan energi per panjang, relatif, terhadap jarak penguat ulang. Geser ukuran penguatnya. ¦ Delay and energy per length, relative, against repeater spacing. Move the repeater size.
# Tetangga yang berisik ¦ Noisy neighbours
{! Kapasitansi kopling $C_c$ ke tetangga terasa sebagai $0$, $C_c$, atau $2C_c$, sesuai tetangganya bergerak searah, diam, atau berlawanan. ¦ A coupling capacitance $C_c$ to a neighbour feels like $0$, $C_c$ or $2C_c$ when the neighbour moves the same way, stands still, or moves the opposite way.
. **Asumsi:** kedua kawat berayun penuh $V$ pada waktu yang sama. ¦ **Assumption:** both wires swing the full $V$ at the same time.
. Muatan yang harus dipasok penggerakmu ke $C_c$ adalah $C_c\,\Delta(v_1-v_2)$. Selisih tegangannya berubah $0$, $V$, atau $2V$. Dibagi ayunan $V$: kapasitansi efektif $0$, $C_c$, $2C_c$. $\blacksquare$ ¦ The charge your driver must supply to $C_c$ is $C_c\,\Delta(v_1-v_2)$. The voltage difference changes by $0$, $V$ or $2V$. Divide by the swing $V$: an effective $0$, $C_c$, $2C_c$. $\blacksquare$
. **Batas berlakunya:** kalau tetangganya lebih cepat atau waktunya bergeser, faktornya di antaranya, dan sesaat bisa di luar 0 sampai 2. ¦ **Where it stops:** if the neighbour is faster or shifted in time the factor lies in between, and can briefly leave the range 0 to 2.
}
{= Kawat rapat: 0.07 fF/µm ke tiap tetangga dan 0.06 ke atas dan bawah. Kapasitansi terkecil dan terbesar? Berapa derau di kawat yang mengambang kalau kedua tetangganya naik? ¦ Dense wires: 0.07 fF/µm to each neighbour and 0.06 to above and below. The least and greatest capacitance? How much noise appears on a floating wire when both neighbours rise?
. $0.06$ sampai $0.06+4\cdot0.07 = 0.34$: tunda berubah **5.7 kali** sesuai data tetangganya. Derau: $\frac{0.14}{0.20} = 70\%$ dari $V$. Kawat yang didorong pulih, tapi simpul [dinamis](#/electronics/lessons/ic-dinamis) hilang selamanya. ¦ From $0.06$ to $0.06+4\cdot0.07 = 0.34$: the delay varies **5.7 times** with the neighbours' data. Noise: $\frac{0.14}{0.20} = 70\%$ of $V$. A driven wire recovers, but a [dynamic](#/electronics/lessons/ic-dinamis) node is lost for good.
}
# Tantangan ¦ Challenges
{ (Pelindung) Bandingkan tiga bus dengan kasus terburuk tadi: rapat, jarak dua kali (kopling separuh), atau kabel ground di antara tiap sinyal. Dua yang terakhir memakan ruang yang sama. Mana yang lebih baik? ¦ (Shields) Compare three buses in the worst case above: dense, double spacing (half the coupling), or a ground wire between signals. The last two take the same space. Which is better?
. Rapat: 0.34. Jarak dua kali: $0.06+4\cdot0.035 = 0.20$. Pelindung: kopling ke kawat **diam**, $0.06+2\cdot0.07 = 0.20$. Kasus terburuknya sama. ¦ Dense: 0.34. Double spacing: $0.06+4\cdot0.035 = 0.20$. Shields: coupling to wires that **stand still**, $0.06+2\cdot0.07 = 0.20$. The worst cases tie.
. Rata-ratanya jarak menang: $0.06+2\cdot0.035 = 0.13$ lawan $0.20$, jadi energinya lebih kecil. Pelindung menang dalam kepastian: tundanya sama untuk data apa pun, dan derau ke tetangga hilang. Karena itu clock dilindungi dan bus biasa direnggangkan. $\blacksquare$ ¦ On average spacing wins: $0.06+2\cdot0.035 = 0.13$ against $0.20$, hence less energy. Shields win on certainty: the delay is the same for all data, and noise between signals disappears. So clocks get shields and ordinary buses get space. $\blacksquare$
}
{ (Ayunan kecil) Kawat 10 mm (2 pF) digerakkan dengan ayunan 0.2 V dari catu 1 V, lalu dipulihkan penguat perasa berenergi 50 fJ. Berapa hematnya dibanding ayunan penuh? Kenapa dua kawat diperlukan? ¦ (Small swings) A 10 mm wire (2 pF) is driven with a 0.2 V swing from a 1 V supply, then restored by a sense amplifier using 50 fJ. What does it save against full swing? Why does it take two wires?
. Penuh: $CV^2 = 2$ pJ, ditambah penguat ulang: 4 pJ. Kecil: catu 1 V memberi muatan $C\cdot0.2$: $0.4+0.05 = 0.45$ pJ, sembilan kali lebih hemat. ¦ Full: $CV^2 = 2$ pJ, with repeaters 4 pJ. Small: the 1 V supply delivers a charge of $C\cdot0.2$: $0.4+0.05 = 0.45$ pJ, nine times less.
. Margin deraunya tinggal sepersepuluh volt. Dengan sepasang kawat, gangguan yang sama di keduanya hilang saat dikurangkan. $\blacksquare$ ¦ The noise margin shrinks to a tenth of a volt. With a pair of wires, noise common to both cancels when subtracted. $\blacksquare$
}
{ (Elmore sebuah cabang) Penggerak 1 kΩ, kawat 200 µm (400 Ω, 40 fF) ke titik cabang, lalu dua cabang 100 µm (200 Ω, 20 fF) dengan beban 5 fF. Tunda Elmore ke salah satu ujung? ¦ (Elmore of a branch) A 1 kΩ driver, a 200 µm wire (400 Ω, 40 fF) to a branch point, then two branches of 100 µm (200 Ω, 20 fF) with 5 fF loads. The Elmore delay to one end?
. Kawat dihitung sebagai π: separuh kapasitansinya di tiap ujung. Penggerak melihat semua $40+2\cdot25 = 90$ fF: 90 ps. Kawat utama melihat $20+50 = 70$ fF: 28 ps. Cabangnya sendiri: $0.2\cdot(10+5) = 3$ ps. Total **121 ps**. $\blacksquare$ ¦ Treat a wire as a π: half its capacitance at each end. The driver sees all $40+2\cdot25 = 90$ fF: 90 ps. The main wire sees $20+50 = 70$ fF: 28 ps. The branch itself: $0.2\cdot(10+5) = 3$ ps. In all **121 ps**. $\blacksquare$
}
? $R_0C_0$ turun jadi separuh di teknologi baru, kawatnya sama. Jarak penguat terbaik? ¦ $R_0C_0$ halves in a new technology, the wire stays. The best repeater spacing?
+ 0.71 kali ¦ 0.71 times
- 0.5 kali ¦ 0.5 times
- 1.41 kali ¦ 1.41 times
- Tetap ¦ Unchanged
^ $\ell^*\propto\sqrt{R_0C_0}$: makin banyak penguat ulang. ¦ $\ell^*\propto\sqrt{R_0C_0}$: ever more repeaters.
? Dan tunda per milimeternya? ¦ And the delay per millimetre?
+ 0.71 kali ¦ 0.71 times
- 0.5 kali ¦ 0.5 times
- Tetap ¦ Unchanged
- 0.25 kali ¦ 0.25 times
^ $\propto\sqrt{R_0C_0rc}$.
? Tetangga kiri dan kanan berlawanan arah denganmu. $C$ efektif? ¦ Both neighbours move opposite to you. The effective $C$?
+ $C_g+4C_c$
- $C_g+2C_c$
- $C_g$
- $C_g+C_c$
^ Dua tetangga, faktor 2 masing-masing. ¦ Two neighbours, a factor of 2 each.
? Kenapa ukuran dan jarak penguat bisa dioptimalkan terpisah? ¦ Why can repeater size and spacing be optimised separately?
+ Nggak ada suku yang berisi keduanya ¦ No term contains both
- Karena $r = c$ ¦ Because $r = c$
- Karena kawatnya pendek ¦ Because the wire is short
- Karena energinya diabaikan ¦ Because energy is ignored
^ Lihat tunda per panjang. ¦ Look at the delay per length.
? Dua kawat bus bersebelahan terus berganti dari 01 ke 10. Dibanding 00 lalu 11? ¦ Two adjacent bus wires keep switching 01 to 10. Compared with 00 to 11?
+ Lebih lambat dan lebih boros ¦ Slower and hungrier
- Lebih cepat ¦ Faster
- Sama saja ¦ Just the same
- Lebih lambat tapi lebih hemat ¦ Slower but thriftier
^ Faktor 2 lawan 0. ¦ A factor of 2 against 0.
? Kawat dibuat dua kali lebih lebar, $c$ naik 30%. Tunda per panjang dengan penguat optimal? ¦ A wire is made twice as wide, $c$ rises 30%. The delay per length with optimal repeaters?
+ 0.81 kali ¦ 0.81 times
- 0.65 kali ¦ 0.65 times
- 0.5 kali ¦ 0.5 times
- 1.3 kali ¦ 1.3 times
^ $\sqrt{\frac{1.3}2}$.
`),
lesson('ic-clock', 'ic-waktu', 'Distribusi clock ¦ Clock distribution', 'Membuat jutaan flip-flop berdetak bersama, dan kapan detak yang sengaja nggak bersama lebih cepat. ¦ Making millions of flip-flops tick together, and when ticking apart on purpose is faster.', String.raw`
. Clock adalah satu sinyal ke jutaan tujuan, menyeberangi seluruh chip, di tiap siklus. **Skew** adalah selisih waktu tiba di dua tempat, tetap dari siklus ke siklus. **Jitter** adalah goyangan dari siklus ke siklus di tempat yang sama. ¦ The clock is one signal to millions of places, across the whole chip, every cycle. **Skew** is the difference in arrival between two places, the same from cycle to cycle. **Jitter** is the wobble from cycle to cycle at one place.
# Ongkosnya ¦ What they cost
{! Dengan skew $\delta = t_{terima}-t_{kirim}$ dan jitter paling banyak $\pm J$ di tiap tepi, syaratnya $T\ge t_{cq}+t_{log}+t_{su}-\delta+2J$ dan $t_{cq,min}+t_{log,min}\ge t_h+\delta$. ¦ With skew $\delta = t_{receive}-t_{send}$ and jitter of at most $\pm J$ on each edge, the conditions are $T\ge t_{cq}+t_{log}+t_{su}-\delta+2J$ and $t_{cq,min}+t_{log,min}\ge t_h+\delta$.
. **Asumsi:** kedua flip-flop tepi naik, dan hold menyangkut tepi yang sama (jitternya sama untuk cabang clock yang dipakai bersama). ¦ **Assumption:** both are rising-edge flip-flops, and hold concerns the same edge (whose jitter is common along the shared clock path).
. Data berangkat di tepi yang bisa terlambat $J$ dan harus sampai $t_{su}$ sebelum tepi berikutnya, yang datang di $T+\delta$ dan bisa terlalu cepat $J$. Itu syarat pertama. ¦ Data leaves at an edge that may be late by $J$ and must arrive $t_{su}$ before the next one, which comes at $T+\delta$ and may be early by $J$. That is the first condition.
. Data baru nggak boleh sampai sebelum tepi yang **sama** tiba di penerima ($\delta$) dan hold-nya lewat. $\blacksquare$ ¦ New data must not arrive before the **same** edge reaches the receiver ($\delta$) and its hold has passed. $\blacksquare$
. **Batas berlakunya:** skew positif memberi waktu di jalur itu dan mengambilnya dari jalur berikutnya. Jitter hanya mengambil. ¦ **Where it stops:** positive skew gives time to this path and takes it from the next. Jitter only takes.
}
& ic-skew Kelonggaran setup dan hold terhadap skew. Geser periodenya: hold nggak ikut bergerak. ¦ Setup and hold slack against skew. Move the period: hold does not follow.
{= $t_{cq} = 40$, logika 230, $t_{su} = 20$, skew antara $-20$ dan $20$, $J = 10$ ps. $T$ terkecil, dan logika terpendek kalau $t_{cq,min} = 25$, $t_h = 8$? ¦ $t_{cq} = 40$, logic 230, $t_{su} = 20$, skew between $-20$ and $20$, $J = 10$ ps. The least $T$, and the shortest logic if $t_{cq,min} = 25$, $t_h = 8$?
. $T = 40+230+20+20+20 = 330$ ps, 3.0 GHz. Skew dan jitter memakan 12%. Hold: $t_{log,min}\ge8+20-25 = 3$ ps. ¦ $T = 40+230+20+20+20 = 330$ ps, 3.0 GHz. Skew and jitter eat 12%. Hold: $t_{log,min}\ge8+20-25 = 3$ ps.
}
# Pohon ¦ Trees
. **Pohon H** membelah chip berulang kali sehingga semua ujungnya berjarak sama dari sumber. Skew-nya nol di atas kertas. Yang tersisa adalah variasi buffer. ¦ An **H-tree** splits the chip again and again so that every leaf is equally far from the source. Its skew is zero on paper. What remains is the variation of the buffers.
{= Tiap buffer clock menyebar acak $\sigma = 2$ ps. Dua flip-flop bertetangga ada di cabang yang berpisah di akar, 8 buffer dari sana. Sebaran skew-nya? Kalau mereka berpisah hanya 2 buffer dari ujung? ¦ Each clock buffer scatters at random by $\sigma = 2$ ps. Two neighbouring flip-flops sit on branches that part at the root, 8 buffers up. The spread of their skew? And if they part only 2 buffers above the leaves?
. Buffer yang dipakai bersama hilang saat dikurangkan. $\sigma_\delta = 2\sqrt{2\cdot8} = 8$ ps, dan untuk $4\sigma$ harus disediakan 32 ps. Kalau berpisah dekat ujung: $2\sqrt{2\cdot2} = 4$ ps. ¦ Shared buffers cancel in the difference. $\sigma_\delta = 2\sqrt{2\cdot8} = 8$ ps, and $4\sigma$ means setting aside 32 ps. Parting near the leaves: $2\sqrt{2\cdot2} = 4$ ps.
. Karena itu ujung pohon sering dihubungkan jadi **jala**: $m$ penggerak yang diparalel merata-ratakan variasinya jadi $\frac\sigma{\sqrt m}$, dengan harga daya yang lebih besar. ¦ That is why the leaves are often joined into a **mesh**: $m$ drivers in parallel average their variation down to $\frac\sigma{\sqrt m}$, at the price of more power.
}
. Daya clock: ia naik dan turun di tiap siklus, $\alpha = 1$. Beban 1 nF di 1 V dan 3 GHz memakan 3 W. Mematikan cabang yang menganggur ([dengan latch](#/electronics/lessons/ic-register)) biasanya penghematan terbesar yang ada. ¦ Clock power: it rises and falls every cycle, $\alpha = 1$. A 1 nF load at 1 V and 3 GHz takes 3 W. Switching idle branches off ([with a latch](#/electronics/lessons/ic-register)) is usually the largest saving there is.
# Skew yang berguna ¦ Useful skew
{! Kalau waktu clock tiap register boleh dipilih bebas, periode terkecil adalah **rata-rata terbesar atas semua putaran**: $T_{min} = \max_{\text{loop}}\frac{\sum D}{\#\text{register}}$, dengan $D$ tunda tiap tahap termasuk $t_{cq}+t_{su}$. ¦ If the clock time of every register may be chosen freely, the least period is the **largest average over all loops**: $T_{min} = \max_{\text{loop}}\frac{\sum D}{\#\text{registers}}$, where $D$ is each stage's delay including $t_{cq}+t_{su}$.
. **Asumsi:** hanya setup yang dihitung, dan setiap offset bisa dibuat. ¦ **Assumption:** only setup counts, and any offset can be built.
. Dengan offset $x_i$, syarat tahap $i\to j$ adalah $x_i+D_{ij}\le T+x_j$. **Perlu:** jumlahkan sepanjang satu putaran; semua $x$ saling hapus, tinggal $\sum D\le T\cdot\#$. ¦ With offsets $x_i$, stage $i\to j$ demands $x_i+D_{ij}\le T+x_j$. **Necessary:** add around a loop; all $x$ cancel, leaving $\sum D\le T\cdot\#$.
. **Cukup:** beri tiap tahap panjang $D_{ij}-T$. Kalau semua putaran berjumlah $\le0$, jalur terpanjang ke tiap register terhingga; pakai panjang itu sebagai $x_j$, dan syaratnya terpenuhi menurut definisi maksimum (Bellman-Ford). $\blacksquare$ ¦ **Sufficient:** give each stage the length $D_{ij}-T$. If every loop sums to $\le0$, the longest path to each register is finite; use that length as $x_j$, and the condition holds by the definition of a maximum (Bellman-Ford). $\blacksquare$
. **Batas berlakunya:** hold membatasi offsetnya, dan variasi memakan sisanya. Teorema yang sama membatasi [peminjaman waktu](#/electronics/lessons/ic-register) dan memindahkan register (*retiming*): nggak ada trik clock yang mengalahkan rata-rata putaran. ¦ **Where it stops:** hold limits the offsets, and variation eats the rest. The same theorem bounds [time borrowing](#/electronics/lessons/ic-register) and moving registers (retiming): no clock trick beats the loop average.
}
{= Tiga tahap melingkar: 300, 180, 240 ps. $T$ tanpa dan dengan skew yang berguna? Berapa offsetnya? ¦ Three stages in a loop: 300, 180, 240 ps. $T$ without and with useful skew? What are the offsets?
. Tanpa: 300. Dengan: $\frac{720}3 = 240$ ps, 25% lebih cepat. $x_1 = 0$, $x_2 = 300-240 = 60$, $x_3 = 60+180-240 = 0$, dan kembali $0+240-240 = 0$ ✓. Hanya satu register yang digeser 60 ps. ¦ Without: 300. With: $\frac{720}3 = 240$ ps, 25% faster. $x_1 = 0$, $x_2 = 300-240 = 60$, $x_3 = 60+180-240 = 0$, and back to $0+240-240 = 0$ ✓. Just one register is moved, by 60 ps.
}
# Tantangan ¦ Challenges
{ (Dua putaran) Register A ke B 280 ps, B ke A 160 ps, B ke C 200 ps, C ke A 270 ps. $T_{min}$ dengan skew bebas, dan offsetnya? ¦ (Two loops) Register A to B 280 ps, B to A 160 ps, B to C 200 ps, C to A 270 ps. $T_{min}$ with free skew, and the offsets?
. Putaran ABA: $\frac{440}2 = 220$. Putaran ABCA: $\frac{750}3 = 250$. Jadi 250 ps (tanpa skew: 280). ¦ Loop ABA: $\frac{440}2 = 220$. Loop ABCA: $\frac{750}3 = 250$. So 250 ps (without skew: 280).
. $x_A = 0$, $x_B = 30$, $x_C = -20$. Cek C ke A: $-20+270 = 250$ ✓, dan B ke A: $30+160 = 190\le250$ ✓. $\blacksquare$ ¦ $x_A = 0$, $x_B = 30$, $x_C = -20$. Check C to A: $-20+270 = 250$ ✓, and B to A: $30+160 = 190\le250$ ✓. $\blacksquare$
}
{ (Clock yang bergema) Beban clock 1 nF di 3 GHz diputar bolak-balik dengan induktor alih-alih dibuang. Berapa induktansinya? Kalau $Q = 5$, berapa persen dayanya tersisa, kira-kira? ¦ (A ringing clock) A 1 nF clock load at 3 GHz swings back and forth with an inductor instead of being dumped. What inductance? With $Q = 5$, about how much of the power is left?
. $L = \frac1{(2\pi f)^2C} = 2.8$ pH, jadi ratusan induktor kecil diparalel. Energi tersimpan $\frac12C\left(\frac V2\right)^2$, hilang per siklus $\frac{2\pi}Q$ kali itu: $\frac{2\pi}5\cdot\frac18CV^2 = 0.16\,CV^2$. ¦ $L = \frac1{(2\pi f)^2C} = 2.8$ pH, so hundreds of small inductors in parallel. The stored energy is $\frac12C\left(\frac V2\right)^2$, and $\frac{2\pi}Q$ times that is lost per cycle: $\frac{2\pi}5\cdot\frac18CV^2 = 0.16\,CV^2$.
. Enam kali lebih hemat, dengan clock berbentuk sinus dan hanya satu frekuensi. Prosesor dengan DVFS kehilangan itu semua begitu frekuensinya pindah. $\blacksquare$ ¦ Six times less, with a sine-shaped clock at a single frequency. A processor with DVFS loses all that as soon as the frequency moves. $\blacksquare$
}
{ (Gelombang di logika) Logika paling lambat 900 ps dan paling cepat 700 ps, tanpa register di tengah. Buktikan beberapa data bisa berjalan bersamaan dengan $T\ge D_{max}-D_{min}+t_{su}+t_h$. Kenapa ini jarang dipakai? ¦ (Waves in logic) The slowest logic path takes 900 ps and the fastest 700 ps, with no registers inside. Prove that several data can travel at once with $T\ge D_{max}-D_{min}+t_{su}+t_h$. Why is it rarely used?
. Di ujungnya, data ke-$k$ tenang dari $kT+D_{max}$ sampai $(k+1)T+D_{min}$, saat data berikutnya tiba. Jendela itu harus memuat setup dan hold. $\blacksquare$ ¦ At the far end datum $k$ is steady from $kT+D_{max}$ until $(k+1)T+D_{min}$, when the next arrives. That window must hold setup and hold. $\blacksquare$
. Dengan 30 ps untuk keduanya: 230 ps alih-alih 930. Tapi $D_{max}$ dan $D_{min}$ harus tetap berdekatan di semua suhu, tegangan, dan chip, dan nggak bisa dites dengan clock lambat. ¦ With 30 ps for the two: 230 ps instead of 930. But $D_{max}$ and $D_{min}$ must stay close across temperature, voltage and chips, and it cannot be tested with a slow clock.
}
? Penerima mendapat clock 15 ps lebih lambat dari pengirim. Jalur itu? ¦ The receiver gets its clock 15 ps later than the sender. This path has?
+ Setup lebih longgar, hold lebih ketat ¦ Looser setup, tighter hold
- Setup lebih ketat, hold lebih longgar ¦ Tighter setup, looser hold
- Keduanya lebih longgar ¦ Both looser
- Keduanya lebih ketat ¦ Both tighter
^ $\delta > 0$.
? Jitter naik 5 ps di tiap tepi. $T$ minimum? ¦ Jitter grows by 5 ps on each edge. The minimum $T$?
+ Naik 10 ps ¦ Rises 10 ps
- Naik 5 ps ¦ Rises 5 ps
- Turun 5 ps ¦ Falls 5 ps
- Tetap ¦ Is unchanged
^ Kedua tepi bisa salah arah bersamaan. ¦ Both edges can go the wrong way at once.
? 16 buffer clock diparalel di sebuah jala, masing-masing $\sigma = 4$ ps. Sebaran rata-ratanya? ¦ 16 clock drivers in parallel in a mesh, each with $\sigma = 4$ ps. The spread of their average?
+ 1 ps
- 0.25 ps
- 4 ps
- 16 ps
^ $\frac4{\sqrt{16}}$.
? Loop dua tahap 400 dan 200 ps. $T$ terbaik dengan skew berguna? ¦ A two-stage loop of 400 and 200 ps. The best $T$ with useful skew?
+ 300 ps
- 400 ps
- 200 ps
- 600 ps
^ Rata-rata putarannya. ¦ The loop average.
? Pipeline **tanpa** putaran. Batas $T$ dari skew berguna (hanya setup)? ¦ A pipeline **without** loops. The limit on $T$ from useful skew (setup only)?
+ Nggak ada dari teorema ini ¦ None from this theorem
- Tahap terlambat ¦ The slowest stage
- Rata-rata semua tahap ¦ The average of all stages
- Separuh tahap terlambat ¦ Half the slowest stage
^ Yang membatasi hold, variasi, dan jumlah siklus yang boleh terlambat di ujungnya. ¦ What limits it is hold, variation, and how late the far end may be.
? Clock jala lebih boros dari pohon karena? ¦ A clock mesh burns more than a tree because of?
+ Kapasitansi kawatnya lebih besar ¦ Its larger wire capacitance
- Frekuensinya lebih tinggi ¦ Its higher frequency
- Tegangannya lebih tinggi ¦ Its higher voltage
- Skew-nya lebih besar ¦ Its larger skew
^ $\alpha = 1$ untuk semuanya. ¦ $\alpha = 1$ for all of it.
`),
];
