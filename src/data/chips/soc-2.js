// Complex digital systems, part 2: transactions, buses, networks on a chip, placement and sign-off. Notation in ../notation.js; code in hdl/soc.
import { lesson } from '../notation.js';

export const SOC_BUILD = [
lesson('sk-transaksi', 'sk-susun', 'Transaksi: benar tanpa menghitung clock ¦ Transactions: right without counting clocks', 'Kalau tiap blok menunggu dengan benar, hasilnya sama untuk timing apa pun. Dan ada satu blok yang merusak semuanya. ¦ If every block waits properly, the result is the same for any timing. And there is one block that spoils it all.', String.raw`
. Chip besar punya ratusan blok, dan lamanya berubah tiap minggu: ada yang ditambah pipeline, ada yang menunggu DRAM. Kalau kebenarannya bergantung pada jumlah clock, tiap perubahan merusak semuanya. Jadi pikirkan **urutan transaksi**, bukan clock. ¦ A large chip has hundreds of blocks, and their timing changes every week: one gains a pipeline stage, another waits for DRAM. If correctness depended on clock counts, each change would break everything. So think in **sequences of transactions**, not clocks.
# Hasil yang nggak bergantung timing ¦ Results that do not depend on timing
{! (Kahn) Misalkan tiap blok mengambil dari kanal masukannya dalam urutan yang ditentukan data yang sudah ia terima, dan **menunggu** kalau kanal itu kosong. Maka urutan data di tiap kanal sama untuk semua timing. ¦ (Kahn) Let every block take from its input channels in an order fixed by the data it has received so far, and **wait** if that channel is empty. Then the sequence on every channel is the same for all timings.
. **Asumsi:** tiap kanal FIFO dengan satu pengirim dan satu penerima, dan nggak ada blok yang bertanya "apakah kosong?" untuk memutuskan sesuatu. ¦ **Assumption:** each channel is a FIFO with one sender and one receiver, and no block asks "is it empty?" to decide anything.
. Bandingkan dua jalannya sistem, $A$ dan $B$, dan misalkan ada kanal yang datanya berbeda. Ambil, menurut waktu di $A$, data **pertama** yang nggak cocok dengan $B$, dikirim oleh blok $P$. ¦ Compare two runs of the system, $A$ and $B$, and suppose some channel differs. Take, by the time in $A$, the **first** item that disagrees with $B$, sent by block $P$.
. Semua yang $P$ terima sebelum itu cocok dengan $B$. $P$ deterministik, jadi yang ia kirim setelah menerima itu juga sama. Bertentangan ✓. $\blacksquare$ ¦ Everything $P$ had received before agrees with $B$. $P$ is deterministic, so what it sends after receiving that is the same as well. A contradiction ✓. $\blacksquare$
. **Batas berlakunya:** kalau salah satu jalannya macet, urutannya cuma awalan dari yang lain. Sama isinya, tapi nggak selesai. ¦ **Where it stops:** if one run gets stuck, its sequences are only a prefix of the other's. Equal content, but unfinished.
}
$ soc/order.sv
> order
{= Kenapa 1000 hasil berbeda dari 1000 percobaan? ¦ Why 1000 different results in 1000 runs?
. ‹merge2› melihat **siapa yang ada**, jadi ia melanggar syaratnya. Ada $\binom{400}{200}\approx10^{119}$ cara menyelang-nyeling dua aliran berisi 200, dan tiap percobaan mendapat satu yang acak. ‹join2› menunggu keduanya: satu hasil. ¦ ‹merge2› looks at **who is there**, so it breaks the condition. There are $\binom{400}{200}\approx10^{119}$ ways to interleave two streams of 200, and each run gets a random one. ‹join2› waits for both: one result.
. Penggabung seperti itu tetap perlu, misalnya di depan memori. Tapi beri tiap transaksi **nomor**, supaya hasilnya bisa dibandingkan tanpa peduli urutannya. ¦ Such a merge is still needed, for instance in front of a memory. But give every transaction a **number**, so that results can be compared whatever their order.
}
& sk-selang Banyaknya cara menyelang-nyeling dua aliran ($\log_{10}$) terhadap panjang aliran pertama. Penggeser: panjang aliran kedua. ¦ The number of ways to interleave two streams ($\log_{10}$) against the length of the first. Slider: the length of the second.
# Penyangga yang terlalu kecil ¦ Buffers that are too small
@ sk-cabang Aliran bercabang dan bertemu lagi. Cabang yang cepat butuh tempat menunggu. ¦ A stream forks and joins again. The fast branch needs room to wait.
{! Aliran bercabang ke jalur dengan latensi $L_1>L_2$, lalu bertemu lagi di sebuah join. Supaya lajunya satu data per clock, jalur yang cepat butuh tempat untuk paling sedikit $L_1-L_2$ data tambahan. Dengan total kapasitas jalur cepat $B<L_1$, lajunya $\frac B{L_1}$. ¦ A stream forks into paths of latency $L_1>L_2$ and meets again in a join. To run at one item per clock, the fast path needs room for at least $L_1-L_2$ more items. If the fast path holds $B<L_1$ items in all, the rate is $\frac B{L_1}$.
. **Asumsi:** fork mengirim ke kedua cabang sekaligus, dan join mengambil dari keduanya sekaligus. ¦ **Assumption:** the fork sends to both branches at once, and the join takes from both at once.
. Data ke-$i$ keluar dari join paling cepat $L_1$ clock setelah masuk. Selama itu ia memakai satu tempat di jalur cepat ✓. ¦ Item $i$ leaves the join at least $L_1$ clocks after it enters. All that time it holds one place on the fast path ✓.
. Hukum Little di jalur cepat: isi = laju × lama $\ge$ laju $\cdot L_1$, dan isinya paling banyak $B$. Jadi laju $\le\frac B{L_1}$, dan laju 1 butuh $B\ge L_1$, yaitu $L_1-L_2$ di atas $L_2$ yang sudah dimiliki pipelinenya ✓. $\blacksquare$ ¦ Little's law on the fast path: contents = rate × time $\ge$ rate $\cdot L_1$, and the contents are at most $B$. So rate $\le\frac B{L_1}$, and rate 1 needs $B\ge L_1$, which is $L_1-L_2$ beyond the $L_2$ its pipeline already holds ✓. $\blacksquare$
}
{= Pengali 6 tahap di satu cabang, kawat lurus dengan 1 register di cabang lain. Laju tanpa dan dengan FIFO 5 tempat? ¦ A 6-stage multiplier on one branch, a plain wire with 1 register on the other. The rate without and with a FIFO of 5 places?
. Tanpa: $B=1$, laju $\frac16$. Hasilnya tetap benar, cuma enam kali lebih lambat, dan simulasi fungsi nggak akan pernah memberitahumu. Dengan FIFO: $B=6$, laju 1. ¦ Without: $B=1$, rate $\frac16$. Results stay right, just six times slower, and no functional simulation will ever tell you. With the FIFO: $B=6$, rate 1.
}
# Tantangan ¦ Challenges
{ (Scoreboard) Memori boleh menjawab nggak berurutan antar ID, tapi harus berurutan untuk ID yang sama. Rancang pemeriksanya, dan jelaskan bug apa yang lolos kalau kamu cuma membandingkan **himpunan** jawabannya. ¦ (A scoreboard) A memory may answer out of order between IDs but must keep order within one ID. Design the checker, and say which bug passes if you only compare the **set** of answers.
. Satu antrean harapan per ID. Tiap jawaban dibandingkan dengan **kepala** antrean ID-nya, lalu dibuang. Di akhir semua antrean harus kosong ✓. ¦ One queue of expectations per ID. Each answer is compared with the **head** of its ID's queue and then removed. At the end all queues must be empty ✓.
. Perbandingan himpunan meloloskan dua jawaban ID sama yang tertukar. Pembaca akan memasukkan data alamat pertama ke register kedua. $\blacksquare$ ¦ Comparing sets lets two swapped answers of one ID pass. The reader will put the first address's data into the second register. $\blacksquare$
}
{ (Fork yang macet) Fork mengirim satu aliran ke $X$ dan $Y$. Join mengambil **dua** data dari $X$, lalu satu dari $Y$, berulang, dan fork mengirim setiap data ke keduanya. Buktikan dengan penyangga berhingga ia pasti macet. ¦ (A fork that jams) A fork sends one stream to both $X$ and $Y$. The join takes **two** items from $X$, then one from $Y$, over and over, and the fork sends every item to both. Prove that with finite buffers it must jam.
. Setelah $k$ putaran: $2k$ diambil dari $X$, jadi fork sudah mengirim paling sedikit $2k$ ke $Y$, dan baru $k$ yang diambil. Paling sedikit $k$ data menunggu di $Y$ ✓. ¦ After $k$ rounds, $2k$ were taken from $X$, so the fork has sent at least $2k$ to $Y$ and only $k$ were taken. At least $k$ items wait in $Y$ ✓.
. Untuk $k$ lebih besar dari penyangganya, fork berhenti, $X$ kosong, dan join menunggu selamanya. Nggak ada ukuran yang cukup: rancangannya sendiri yang salah laju. $\blacksquare$ ¦ Once $k$ exceeds the buffer, the fork stops, $X$ runs dry, and the join waits forever. No size is enough: the design itself has mismatched rates. $\blacksquare$
}
{ (Dua model) Model fungsional menghasilkan urutan $y_1,y_2,\dots$ per kanal tanpa waktu. RTL menghasilkan pasangan (data, clock). Definisikan "RTL benar terhadap model" dalam satu kalimat, dan sebutkan dua hal penting yang **nggak** dijamin definisi itu. ¦ (Two models) A functional model produces a sequence $y_1,y_2,\dots$ per channel with no time. RTL produces pairs (data, clock). Define "the RTL is right with respect to the model" in one sentence, and name two important things this definition does **not** guarantee.
. Untuk tiap masukan dan tiap pola penundaan, urutan data di tiap kanal RTL adalah awalan dari urutan modelnya. ¦ For every input and every pattern of delays, the data sequence on each RTL channel is a prefix of the model's sequence.
. Nggak dijamin: (1) kemajuan, karena RTL yang diam selamanya juga memenuhinya, dan (2) kecepatan. Keduanya butuh assertion sendiri: "tiap permintaan dijawab dalam $K$ clock". $\blacksquare$ ¦ Not guaranteed: (1) progress, since RTL that stays silent forever satisfies it too, and (2) speed. Both need assertions of their own: "every request is answered within $K$ clocks". $\blacksquare$
}
? Blok mana yang membuat hasil bergantung pada timing? ¦ Which block makes results depend on timing?
+ Yang mengambil dari kanal mana pun yang lebih dulu berisi ¦ One that takes from whichever channel fills first
- Yang menunggu kedua masukannya ¦ One that waits for both inputs
- Yang punya pipeline 20 tahap ¦ One with a 20-stage pipeline
- Yang bergantian mengambil dari A dan B ¦ One that takes from A and B in turn
^ Ia bertanya "siapa yang ada?". ¦ It asks "who is there?".
? Cabang dengan latensi 12 dan 3. FIFO tambahan di cabang cepat untuk laju penuh? ¦ Branches with latencies 12 and 3. Extra FIFO places on the fast one for full rate?
+ 9
- 3
- 12
- 15
^ $12-3$.
? Menambah register di sebuah kanal valid/ready pada jaringan yang benar mengubah? ¦ Adding a register to a valid/ready channel in a correct network changes?
+ Waktunya, bukan urutan datanya ¦ The timing, not the order of data
- Urutan datanya ¦ The order of data
- Nilai datanya ¦ The values
- Nggak mengubah apa pun ¦ Nothing at all
^ Itu inti rancangan yang nggak peka latensi. ¦ That is the point of latency-insensitive design.
? Jalur cepat berkapasitas 4, jalur lambat berlatensi 10. Lajunya? ¦ The fast path holds 4 items, the slow one has latency 10. The rate?
+ 0.4
- 0.25
- 1
- 0.6
^ $\frac4{10}$.
? RTL-mu cocok dengan model di semua uji, tapi chipnya cuma setengah secepat rencana. Kenapa ujinya nggak menemukannya? ¦ Your RTL matches the model in all tests, yet the chip runs at half the planned speed. Why did no test find it?
+ Membandingkan urutan nggak melihat waktu ¦ Comparing sequences does not look at time
- Modelnya salah ¦ The model is wrong
- Ujinya terlalu pendek ¦ The tests are too short
- Clock-nya salah ¦ The clock is wrong
^ Laju butuh pengukuran sendiri. ¦ Throughput needs its own measurement.
? Untuk apa ID di sebuah transaksi? ¦ What is an ID on a transaction for?
+ Mencocokkan jawaban dengan permintaannya kalau urutannya bebas ¦ Matching answers to requests when the order is free
- Menyandikan data ¦ Encoding the data
- Mempercepat clock ¦ Speeding up the clock
- Menghemat kawat ¦ Saving wires
^ Tanpa itu semua jawaban harus berurutan. ¦ Without it all answers must come in order.
`),

lesson('sk-axi', 'sk-susun', 'Bus AXI ¦ The AXI bus', 'Lima kanal, satu aturan yang mencegah macet, dan kenapa satu permintaan pada satu waktu cuma memakai 16% bus. ¦ Five channels, one rule that prevents deadlock, and why one request at a time uses only 16% of the bus.', String.raw`
. Hampir semua chip menyambung prosesor, memori, dan akselerator dengan AXI dari Arm. Ia lima kanal valid/ready yang terpisah. Kamu sudah tahu [handshake-nya](#/chips/lessons/fifo-pipeline). Sekarang bagaimana lima kanal bekerja sama tanpa macet. ¦ Nearly every chip connects its processors, memories and accelerators with Arm's AXI. It is five separate valid/ready channels. You know [the handshake](#/chips/lessons/fifo-pipeline). Now how five channels work together without locking up.
| Kanal ¦ Channel | Arah ¦ Direction | Isi ¦ Contents
| AR | Master ke slave ¦ Master to slave | Alamat baca, panjang burst, ID ¦ Read address, burst length, ID
| R | Slave ke master ¦ Slave to master | Data baca, tanda terakhir ¦ Read data, last flag
| AW | Master ke slave ¦ Master to slave | Alamat tulis ¦ Write address
| W | Master ke slave ¦ Master to slave | Data tulis, byte mana yang berlaku ¦ Write data, which bytes count
| B | Slave ke master ¦ Slave to master | "Sudah ditulis" ¦ "Written"
# Satu aturan ¦ One rule
. **‹valid› nggak boleh menunggu ‹ready›.** ‹ready› boleh menunggu ‹valid›. Dan ‹valid› yang sudah naik tetap naik sampai diterima. ¦ **‹valid› must not wait for ‹ready›.** ‹ready› may wait for ‹valid›. And ‹valid›, once up, stays up until accepted.
{! Kalau semua mengikuti aturan itu, dan tiap slave akhirnya menaikkan ‹ready› setelah semua ‹valid› yang ia tunggu naik, maka tiap penulisan akhirnya selesai. ¦ If all follow that rule, and each slave finally raises ‹ready› once all the ‹valid›s it waits for are up, every write finally completes.
. **Asumsi:** slave hanya menunggu ‹awvalid› dan ‹wvalid› dari transaksi yang sama, dan master akhirnya mengambil jawabannya. ¦ **Assumption:** a slave waits only for ‹awvalid› and ‹wvalid› of the same transaction, and the master finally takes the answer.
. Gambar panah "menunggu": ‹awready› → {‹awvalid›, ‹wvalid›}, ‹wready› → {‹awvalid›, ‹wvalid›}, ‹bvalid› → keduanya sudah pindah. Karena ‹awvalid› dan ‹wvalid› nggak menunggu ‹ready› mana pun, nggak ada panah yang kembali: grafnya tanpa putaran ✓. ¦ Draw "waits for" arrows: ‹awready› → {‹awvalid›, ‹wvalid›}, ‹wready› → {‹awvalid›, ‹wvalid›}, ‹bvalid› → both transferred. Since ‹awvalid› and ‹wvalid› wait for no ‹ready›, no arrow leads back: the graph has no cycle ✓.
. Di graf tanpa putaran, yang nggak menunggu siapa pun terjadi dulu, lalu yang menunggunya, dan seterusnya sampai habis ✓. $\blacksquare$ ¦ In a graph without cycles, whoever waits for nobody happens first, then those who wait for them, and so on to the end ✓. $\blacksquare$
. **Batas berlakunya:** ini satu master dan satu slave. Dengan beberapa slave ada jebakan lain (tantangan kedua). ¦ **Where it stops:** this is one master and one slave. Several slaves bring another trap (second challenge).
}
$ soc/axi.sv
> axi
{= Slave di kode itu menerima alamat hanya kalau datanya juga ada. Master yang "sopan" menunggu ‹awready› dulu. Siapa yang salah? ¦ The slave in that code accepts an address only when the data is there too. The "polite" master waits for ‹awready› first. Who is wrong?
. **Masternya.** Slave menunggu ‹wvalid›, master menunggu ‹awready›: putaran, dan 0 penulisan dalam 24000 clock. Dengan slave yang lain master ini akan bekerja, dan itu yang berbahaya: bug-nya baru muncul saat bloknya dipakai orang lain. ¦ **The master.** The slave waits for ‹wvalid›, the master for ‹awready›: a cycle, and 0 writes in 24000 clocks. With another slave this master would work, which is the danger: the bug appears only when someone else uses the block.
}
# Permintaan yang bertumpuk ¦ Requests under way
{! Dengan burst $L$ kata, waktu bolak-balik $R$ clock dari permintaan sampai kata terakhir, dan paling banyak $N$ permintaan yang belum selesai, bus data terpakai $\min\left(1,\frac{NL}R\right)$. ¦ With bursts of $L$ words, a round trip of $R$ clocks from the request to its last word, and at most $N$ unfinished requests, the data bus is used $\min\left(1,\frac{NL}R\right)$ of the time.
. **Asumsi:** memori menerima permintaan tiap clock, dan master selalu punya permintaan berikutnya. ¦ **Assumption:** the memory accepts a request on every clock, and the master always has a next one.
. Tiap dari $N$ tempat dipakai $R$ clock lalu langsung diisi lagi, dan tiap kali memindahkan $L$ kata: $\frac{NL}R$ kata per clock ✓. Bus memindahkan paling banyak satu, dan kalau ia penuh, $R$ bertambah karena antre ✓. $\blacksquare$ ¦ Each of the $N$ places is busy for $R$ clocks, is refilled at once, and moves $L$ words each time: $\frac{NL}R$ words per clock ✓. The bus moves at most one, and when it is full, $R$ grows by queueing ✓. $\blacksquare$
. Balik rumusnya: $N\ge\frac RL$. Hasil kali laju dan latensi inilah ukuran penyangga di mana-mana, dari chip sampai internet. ¦ Turn the formula around: $N\ge\frac RL$. This product of rate and latency sizes buffers everywhere, from chips to the internet.
}
{= Cocokkan cetakannya, lalu hitung $N$ untuk DRAM 16 GB/s dengan latensi 100 ns dan burst 64 byte. ¦ Match the printout, then find $N$ for a 16 GB/s DRAM with 100 ns latency and 64-byte bursts.
. $L=4$. $R=25$: 20 di memori, 1 untuk mendaftar, 4 kata. $N=1$: 16% ✓, $N=4$: 64% ✓, $N=6$: 96% ✓, $N=8$: penuh ✓. ¦ $L=4$. $R=25$: 20 in the memory, 1 to register, 4 words. $N=1$: 16% ✓, $N=4$: 64% ✓, $N=6$: 96% ✓, $N=8$: full ✓.
. DRAM: $16\cdot100=1600$ byte di perjalanan, jadi **25** permintaan. Prosesor yang menunggu satu per satu mendapat 0.64 GB/s dari memori 16 GB/s. ¦ DRAM: $16\cdot100=1600$ bytes in flight, so **25** requests. A processor that waits one by one gets 0.64 GB/s out of a 16 GB/s memory.
}
& sk-tumpuk Bagian bus yang terpakai terhadap banyaknya permintaan yang bertumpuk, burst 4 kata. Penggeser: waktu bolak-balik (clock). ¦ The share of the bus in use against the number of requests under way, bursts of 4 words. Slider: round trip (clocks).
# Tantangan ¦ Challenges
{ (Batas 4 KB) Burst AXI nggak boleh melewati kelipatan 4096 byte. Bus-nya 64 bit, burst paling panjang 256 kata. Berapa burst paling sedikit untuk memindahkan 10000 byte mulai dari alamat 3000 (kelipatan 8)? Kenapa aturan itu ada? ¦ (The 4 KB boundary) An AXI burst may not cross a multiple of 4096 bytes. The bus has 64 bits, and a burst at most 256 words. What is the fewest bursts to move 10000 bytes starting at address 3000 (a multiple of 8)? Why does the rule exist?
. Alamat 3000 sampai 12999. Potong di 4096, 8192, 12288: potongan 1096, 4096, 4096, 712 byte. Burst paling besar $256\cdot8=2048$: $1+2+2+1=6$ ✓. ¦ Addresses 3000 to 12999. Cut at 4096, 8192, 12288: pieces of 1096, 4096, 4096 and 712 bytes. The largest burst is $256\cdot8=2048$: $1+2+2+1=6$ ✓.
. Dekoder alamat memilih slave dari alamat **pertama** saja. Kalau tiap slave menempati kelipatan 4 KB, satu burst dijamin tinggal di satu slave. $\blacksquare$ ¦ The address decoder picks a slave from the **first** address alone. If each slave occupies multiples of 4 KB, a burst is guaranteed to stay in one slave. $\blacksquare$
}
{ (Macet antara dua slave) Dua master, dua slave. Jawaban untuk ID yang sama harus kembali berurutan. Master 1 meminta slave A lalu B, master 2 meminta B lalu A, semua dengan ID yang sama per master. Slave A mengerjakan permintaan master 2 dulu, dan B mengerjakan master 1 dulu. Tunjukkan macetnya, dan buktikan aturan "satu ID hanya punya permintaan di satu slave pada satu waktu" mencegahnya. ¦ (Deadlock between two slaves) Two masters, two slaves. Answers with the same ID must return in order. Master 1 asks slave A then B, master 2 asks B then A, each with a single ID. Slave A serves master 2 first, and B serves master 1 first. Show the deadlock, and prove that the rule "an ID has requests at only one slave at a time" prevents it.
. A memegang jawaban untuk master 2, tapi master 2 harus menerima dari B dulu. B memegang jawaban untuk master 1, yang harus menerima dari A dulu. Keduanya menahan jalur datanya: putaran ✓. ¦ A holds an answer for master 2, but master 2 must hear from B first. B holds one for master 1, who must hear from A first. Both keep their data path busy: a cycle ✓.
. Dengan aturannya, jawaban yang dipegang sebuah slave nggak pernah menunggu jawaban dari slave **lain**. Dan satu slave menjawab ID yang sama sesuai urutan permintaannya, jadi kepala antreannya selalu boleh diterima ✓. $\blacksquare$ ¦ With the rule, an answer held by one slave never waits for one from **another** slave. And one slave answers equal IDs in the order asked, so the head of its queue is always acceptable ✓. $\blacksquare$
}
{ (Membaca yang baru ditulis) Master menulis ke alamat $X$, lalu membaca $X$. AW dan AR kanal terpisah. Kapan ia pasti membaca nilai baru? ¦ (Reading what you just wrote) A master writes to address $X$, then reads $X$. AW and AR are separate channels. When is it sure to read the new value?
. Hanya kalau permintaan bacanya dikirim **setelah** jawaban B diterima. Sebelum itu nggak ada urutan antara kanal baca dan tulis: interkoneksi boleh mendahulukan AR. ¦ Only if the read is sent **after** the B answer has arrived. Before that there is no order between the read and write channels: the interconnect may let AR overtake.
. Menunggu B tiap kali mahal ($R$ clock), jadi master menyimpan alamat yang sedang ditulis dan hanya menunggu kalau ada yang sama. $\blacksquare$ ¦ Waiting for B every time is expensive ($R$ clocks), so masters keep the addresses being written and wait only on a match. $\blacksquare$
}
? Mana yang **dilarang** di AXI? ¦ Which is **forbidden** in AXI?
+ Master menunggu ‹arready› sebelum menaikkan ‹arvalid› ¦ A master waits for ‹arready› before raising ‹arvalid›
- Slave menunggu ‹arvalid› sebelum menaikkan ‹arready› ¦ A slave waits for ‹arvalid› before raising ‹arready›
- ‹arready› naik sebelum ‹arvalid› ¦ ‹arready› rises before ‹arvalid›
- ‹arready› naik turun saat ‹arvalid› 0 ¦ ‹arready› goes up and down while ‹arvalid› is 0
^ ‹valid› nggak boleh menunggu ‹ready›. ¦ ‹valid› must not wait for ‹ready›.
? $R=64$ clock, burst 16 kata. Permintaan bertumpuk supaya bus penuh? ¦ $R=64$ clocks, bursts of 16 words. Requests under way for a full bus?
+ 4
- 1
- 16
- 64
^ $\frac{64}{16}$.
? Kenapa AW dan W terpisah? ¦ Why are AW and W separate?
+ Alamat berikutnya bisa dikirim selagi datanya masih mengalir ¦ The next address can go while data still flows
- Supaya kabelnya lebih sedikit ¦ To use fewer wires
- Supaya alamatnya lebih lebar ¦ To make addresses wider
- Karena clock-nya beda ¦ Because their clocks differ
^ Itulah yang memungkinkan permintaan bertumpuk. ¦ That is what allows requests to overlap.
? Burst mulai di 0x0FC0, bus 8 byte. Kata paling banyak? ¦ A burst starts at 0x0FC0 on an 8-byte bus. At most how many words?
+ 8
- 256
- 16
- 64
^ $\frac{\text{0x1000}-\text{0x0FC0}}8=\frac{64}8$.
? Latensi memori naik dua kali, $N$ tetap dan bus belum penuh. Laju bacanya? ¦ Memory latency doubles, $N$ stays, and the bus was not full. The read rate?
+ Kira-kira separuh ¦ About half
- Sama ¦ The same
- Dua kali ¦ Double
- Nol ¦ Zero
^ $\frac{NL}R$.
? Kapan penulisan dianggap selesai? ¦ When is a write considered done?
+ Saat jawaban B diterima ¦ When the B answer is received
- Saat ‹awready› naik ¦ When ‹awready› rises
- Saat kata terakhir dikirim ¦ When the last word is sent
- Satu clock setelah W ¦ One clock after W
^ Sebelum itu datanya bisa masih di jalan. ¦ Before that the data may still be on its way.
`),

lesson('sk-jaringan', 'sk-susun', 'Jaringan di dalam chip ¦ Networks on a chip', 'Enam puluh empat blok nggak bisa berbagi satu bus. Jadi bangun jalan raya, dan buktikan ia nggak akan pernah macet total. ¦ Sixty-four blocks cannot share one bus. So build roads, and prove that they can never lock up completely.', String.raw`
. Bus memindahkan satu data per clock, berapa pun banyaknya blok. Jaringan mesh punya perute di tiap blok, dan paket melompat dari perute ke perute. Banyak paket berjalan bersamaan. ¦ A bus moves one item per clock, however many blocks there are. A mesh network has a router at each block, and packets hop from router to router. Many packets travel at once.
@ sk-mesh Mesh 3 × 3 dan jalur XY dari kiri atas ke kanan bawah: mendatar dulu, lalu tegak. ¦ A 3 × 3 mesh and the XY route from top left to bottom right: across first, then down.
# Macet total ¦ Deadlock
. Perute punya penyangga kecil, dan paket nggak boleh dibuang. Paket maju hanya kalau ada tempat di depannya. Di cincin, itu bisa berakhir seperti persimpangan yang terkunci: semua menunggu yang di depannya. ¦ Routers have small buffers, and no packet may be dropped. A packet moves only if there is room ahead. On a ring this can end like a locked roundabout: everyone waits for the one in front.
{! Kalau tiap jalur (perute, arah) bisa diberi nomor sehingga tiap paket selalu berpindah ke jalur bernomor **lebih besar**, jaringannya nggak pernah macet total. ¦ If every link (router, direction) can be numbered so that each packet always moves to a link with a **larger** number, the network never deadlocks.
. **Asumsi:** paket yang sampai selalu diambil, dan tiap perute adil. ¦ **Assumption:** packets that arrive are always taken out, and every router is fair.
. Misalkan macet: ada paket yang menunggu dan nggak satu pun bisa maju. Lihat jalur berisi yang nomornya **terbesar**. Paket di kepalanya mau ke jalur bernomor lebih besar, yang berarti kosong, jadi ia bisa maju. Atau ia sudah sampai, dan diambil. Bertentangan ✓. $\blacksquare$ ¦ Suppose it is stuck: packets wait and none can move. Look at the occupied link with the **largest** number. The packet at its head wants a link with a larger number, which must be empty, so it can move. Or it has arrived and is taken out. A contradiction ✓. $\blacksquare$
}
{! Rute **XY** di mesh $k\times k$ (mendatar sampai kolomnya benar, lalu tegak) nggak pernah macet total. ¦ **XY** routing on a $k\times k$ mesh (across to the right column, then along it) never deadlocks.
. **Asumsi:** seperti di atas, dan tiap paket mengambil jalur terpendeknya. ¦ **Assumption:** as above, and every packet takes its shortest route.
. Beri jalur ke timur dari kolom $x$ nomor $x$, ke barat dari kolom $x$ nomor $k-x$. Beri jalur ke utara dari baris $y$ nomor $k+y$, ke selatan $2k-y$. ¦ Number the eastward link out of column $x$ by $x$, the westward one by $k-x$. Number the northward link out of row $y$ by $k+y$, the southward one by $2k-y$.
. Ke timur $x$ bertambah, ke barat $k-x$ bertambah, dan paket nggak pernah berbalik ✓. Nomor mendatar paling besar $k-1$, nomor tegak paling kecil $k$, jadi belokan juga naik ✓. Dalam arah tegak sama ✓. $\blacksquare$ ¦ Going east $x$ grows, going west $k-x$ grows, and a packet never turns back ✓. Horizontal numbers are at most $k-1$ and vertical ones at least $k$, so the turn goes up as well ✓. Vertically the same holds ✓. $\blacksquare$
. **Batas berlakunya:** kalau sebagian paket belok sebaliknya (tegak dulu), empat paket di empat sudut persegi bisa saling menunggu. ¦ **Where it stops:** if some packets turn the other way (vertical first), four packets on the corners of a square can wait for each other.
}
$ soc/noc.py
> noc
# Seberapa banyak yang muat ¦ How much fits
{= Tundanya 5.4 clock di beban rendah. Ramalkan dari ukurannya. ¦ The delay is 5.4 clocks at low load. Predict it from the size.
. Rata-rata jarak dua titik acak di garis $k$ titik: $\frac{k^2-1}{3k}$. Dua arah: $\frac{2\cdot63}{24}=5.25$ lompatan ✓. Sisanya, 0.15, antre. ¦ The mean distance of two random points on a line of $k$: $\frac{k^2-1}{3k}$. In two directions: $\frac{2\cdot63}{24}=5.25$ hops ✓. The other 0.15 is queueing.
}
{= Berapa beban terbesar yang mungkin untuk tujuan acak, dan kenapa yang tercapai cuma 0.37? ¦ What is the largest possible load for random destinations, and why is only 0.37 reached?
. Belah mesh di tengah. Tiap belahan punya $\frac{k^2}2$ blok, dan separuh paketnya menyeberang: $\frac{\lambda k^2}4$. Yang tersedia $k$ jalur per arah. Jadi $\lambda\le\frac4k=0.5$ ✓. ¦ Cut the mesh down the middle. Each half has $\frac{k^2}2$ blocks, and half of its packets cross: $\frac{\lambda k^2}4$. There are $k$ links per direction. So $\lambda\le\frac4k=0.5$ ✓.
. Tapi tiap penyangga cuma punya satu kepala. Kalau kepala itu menunggu ke utara, paket di belakangnya yang mau ke timur ikut menunggu. Penyangga terpisah per arah mendekatkan 0.37 ke 0.5. ¦ But each buffer has only one head. If that head waits to go north, the packet behind it that wants to go east waits too. Separate buffers per direction bring 0.37 closer to 0.5.
}
& sk-muat Paket per clock yang diterima seluruh jaringan terhadap sisi $k$: batas mesh untuk tujuan acak, dan satu bus. Penggeser: beban per blok. ¦ Packets per clock accepted by the whole network against the side $k$: the mesh limit for random destinations, and a single bus. Slider: the load per block.
# Tantangan ¦ Challenges
{ (Cincin yang aman) Cincin $n$ perute macet di simulasi setelah belasan clock. Beri tiap jalur **dua** penyangga, 0 dan 1. Paket mulai di 0 dan pindah ke 1 saat melewati jalur dari perute $n-1$ ke 0. Buktikan ini nggak pernah macet. ¦ (A safe ring) A ring of $n$ routers locked up after a dozen or so clocks. Give each link **two** buffers, 0 and 1. A packet starts in 0 and changes to 1 when it crosses the link from router $n-1$ to 0. Prove that this never deadlocks.
. Nomori penyangga $v$ di jalur keluar dari perute $i$ dengan $vn+i$. Untuk lompatan biasa $i$ bertambah satu. ¦ Number buffer $v$ on the link out of router $i$ by $vn+i$. An ordinary hop raises $i$ by one.
. Melewati $n-1\to0$: jalur berikutnya bernomor $n+0>n-1$ ✓. Paket nggak menyeberang dua kali, karena jaraknya kurang dari $n$ ✓. Lalu pakai bukti pertama. $\blacksquare$ ¦ Crossing $n-1\to0$: the next link has number $n+0>n-1$ ✓. No packet crosses twice, since its distance is below $n$ ✓. Then use the first proof. $\blacksquare$
}
{ (Satu memori) Semua 64 blok di mesh 8×8 membaca dari **satu** pengendali memori yang menerima satu paket per clock. Beban terbesar per blok? Dengan 4 pengendali di sudut-sudut dan alamat yang diacak? ¦ (One memory) All 64 blocks of an 8×8 mesh read from **one** memory controller that takes one packet per clock. The largest load per block? With 4 controllers in the corners and scrambled addresses?
. $64\lambda\le1$: $\lambda=\frac1{64}=0.0156$, tiga puluh kali di bawah batas mesh. Empat pengendali: $\frac1{16}=0.0625$. ¦ $64\lambda\le1$: $\lambda=\frac1{64}=0.0156$, thirty times below the mesh limit. Four controllers: $\frac1{16}=0.0625$.
. Untuk satu sudut, dua jalur masuk membawa paling banyak dua paket per clock, jadi pengendalinya tetap yang jadi batas. Tujuan yang merata itu langka, jadi rancang untuk titik panasnya. $\blacksquare$ ¦ A corner has two incoming links with at most two packets per clock, so the controller stays the limit. Even destinations are rare, so design for the hot spot. $\blacksquare$
}
{ (Torus) Sambungkan juga pinggir kiri ke kanan dan atas ke bawah. Buktikan rata-rata jarak untuk $k$ genap jadi $\frac k2$, dan batas bebannya dua kali lipat. Kenapa chip sering tetap memakai mesh? ¦ (The torus) Also join the left edge to the right and the top to the bottom. Prove that the mean distance for even $k$ becomes $\frac k2$, and the load limit doubles. Why do chips often keep the mesh?
. Di cincin $k$: $\frac1k\left(2\sum_{d=1}^{k/2-1}d+\frac k2\right)=\frac k4$ per arah ✓. Potongan tengah sekarang melewati $2k$ jalur per arah: $\frac8k$ ✓. ¦ On a ring of $k$: $\frac1k\left(2\sum_{d=1}^{k/2-1}d+\frac k2\right)=\frac k4$ per direction ✓. The middle cut now crosses $2k$ links per direction: $\frac8k$ ✓.
. Jalur sambungannya sepanjang chip (atau semua jalur dua kali lebih panjang kalau dilipat), dan cincinnya butuh dua penyangga seperti tantangan pertama. $\blacksquare$ ¦ The joining links run across the chip (or all links double in length if you fold it), and the rings need two buffers as in the first challenge. $\blacksquare$
}
? Rute XY dari $(1,5)$ ke $(4,2)$. Lompatan pertama? ¦ The XY route from $(1,5)$ to $(4,2)$. The first hop?
+ Ke timur ¦ East
- Ke selatan ¦ South
- Ke utara ¦ North
- Ke barat ¦ West
^ $x$ dulu, dan $4>1$. ¦ $x$ first, and $4>1$.
? Mesh 16×16 dengan tujuan acak. Batas beban per blok? ¦ A 16×16 mesh with random destinations. The load limit per block?
+ 0.25
- 0.5
- 0.0625
- 1
^ $\frac4{16}$.
? Penyangga diperbesar dari 4 ke 400 di cincin yang bisa macet. Akibatnya? ¦ Buffers grow from 4 to 400 on a ring that can deadlock. The effect?
+ Macetnya lebih jarang, tapi tetap mungkin ¦ Deadlock gets rarer but stays possible
- Nggak mungkin macet lagi ¦ Deadlock becomes impossible
- Nggak ada perubahan ¦ No change
- Macetnya lebih sering ¦ Deadlock gets more frequent
^ Putarannya masih ada. Itu jenis bug yang lolos ke chip. ¦ The cycle is still there. That is the kind of bug that reaches silicon.
? Mesh 4×4: rata-rata jarak dua blok acak? ¦ A 4×4 mesh: the mean distance of two random blocks?
+ 2.5
- 4
- 1.25
- 3
^ $\frac{2\cdot15}{12}$.
? Kenapa belokan campuran XY dan YX berbahaya? ¦ Why is mixing XY and YX turns dangerous?
+ Jalur yang saling menunggu bisa membentuk persegi ¦ Links waiting for each other can form a square
- Jaraknya jadi lebih panjang ¦ Distances get longer
- Paketnya tertukar ¦ Packets get mixed up
- Butuh lebih banyak kawat ¦ It needs more wires
^ Penomoran yang selalu naik jadi mustahil. ¦ A numbering that always rises becomes impossible.
? 100 blok di satu bus, masing-masing mengirim 0.05 per clock. Muat? ¦ 100 blocks on one bus, each sending 0.05 per clock. Does it fit?
+ Nggak, itu 5 per clock ¦ No, that is 5 per clock
- Ya, persis penuh ¦ Yes, exactly full
- Ya, setengah penuh ¦ Yes, half full
- Tergantung jaraknya ¦ It depends on the distance
^ Bus memindahkan satu per clock. ¦ A bus moves one per clock.
`),

lesson('sk-letak', 'sk-susun', 'Penempatan dan perutean ¦ Placement and routing', 'Sejuta sel, sejuta tempat, dan $10^{5565708}$ cara menaruhnya. Alatnya memakai pegas dan suhu. ¦ A million cells, a million places, and $10^{5565708}$ ways to put them. The tools use springs and temperature.', String.raw`
. Setelah sintesis kamu punya daftar sel dan kabel. Sekarang tiap sel butuh tempat. Penempatan yang buruk membuat kawatnya panjang, dan kawat yang panjang itu lambat, boros, dan nggak muat. ¦ After synthesis you have a list of cells and wires. Now each cell needs a place. A bad placement makes long wires, and long wires are slow, wasteful, and do not fit.
# Menaksir panjang kawat ¦ Estimating wire length
{! (HPWL) Untuk jaring dengan pin mana pun, setengah keliling kotak terkecil yang memuatnya, $(x_{max}-x_{min})+(y_{max}-y_{min})$, adalah batas bawah panjang kawat tegak lurus. Untuk 2 dan 3 pin ia **tepat**. ¦ (HPWL) For a net with any pins, half the perimeter of its bounding box, $(x_{max}-x_{min})+(y_{max}-y_{min})$, is a lower bound on right-angled wire length. For 2 and 3 pins it is **exact**.
. **Asumsi:** kawat hanya mendatar dan tegak, boleh bercabang di mana saja. ¦ **Assumption:** wires run only horizontally and vertically, and may branch anywhere.
. Kawat yang tersambung harus melewati tiap garis tegak di antara $x_{min}$ dan $x_{max}$ paling sedikit sekali, jadi bagian mendatarnya $\ge x_{max}-x_{min}$. Begitu juga yang tegak ✓. ¦ A connected wire must cross each vertical line between $x_{min}$ and $x_{max}$ at least once, so its horizontal part is $\ge x_{max}-x_{min}$. The same goes for the vertical part ✓.
. Tiga pin: ambil titik (median $x$, median $y$) dan tarik ketiganya ke sana. $\sum|x_i-x_{med}|=x_{max}-x_{min}$, karena yang tengah menyumbang 0 ✓. $\blacksquare$ ¦ Three pins: take the point (median $x$, median $y$) and run all three there. $\sum|x_i-x_{med}|=x_{max}-x_{min}$, since the middle one adds 0 ✓. $\blacksquare$
. **Batas berlakunya:** empat pin di sudut persegi satuan butuh 3, HPWL-nya 2. Untuk banyak pin selisihnya tumbuh seperti $\sqrt{\text{pin}}$. ¦ **Where it stops:** four pins on the corners of a unit square need 3, while HPWL says 2. For many pins the gap grows like $\sqrt{\text{pins}}$.
}
# Pegas, lalu suhu ¦ Springs, then temperature
{! (Pegas) Kalau tiap kawat dua ujung jadi pegas dengan energi $(x_a-x_b)^2$ dan beberapa sel dipaku, ada tepat **satu** penempatan yang energinya terkecil, dan di sana tiap sel bebas duduk di rata-rata tetangganya. ¦ (Springs) If each two-ended wire becomes a spring of energy $(x_a-x_b)^2$ and some cells are nailed down, there is exactly **one** placement of least energy, and in it each free cell sits at the average of its neighbours.
. **Asumsi:** tiap sel terhubung, lewat rantai kawat, ke sel yang dipaku. ¦ **Assumption:** each cell is connected, through a chain of wires, to a nailed one.
. Energinya jumlah kuadrat, jadi cembung. Turunannya nol: $\sum_{tetangga}(x_i-x_j)=0$ ✓. ¦ The energy is a sum of squares, so it is convex. Derivative zero: $\sum_{neighbours}(x_i-x_j)=0$ ✓.
. Kalau ada dua solusi, selisihnya $d$ juga "rata-rata tetangga" dan nol di sel yang dipaku. Sel dengan $d$ terbesar punya tetangga yang semuanya sebesar itu, dan begitu seterusnya sampai ke sel yang dipaku: $d=0$ ✓. $\blacksquare$ ¦ If there were two solutions, their difference $d$ is also an "average of neighbours" and zero at nailed cells. A cell with the largest $d$ has neighbours all equally large, and so on up to a nailed cell: $d=0$ ✓. $\blacksquare$
. Itu persis [rangkaian resistor](#/circuits/lessons/kirchhoff): posisi adalah tegangan. Sel-selnya menumpuk di tengah, jadi lalu mereka harus disebar ke tempat yang sah. ¦ That is exactly a [resistor network](#/circuits/lessons/kirchhoff): positions are voltages. The cells pile up in the middle, so afterwards they must be spread onto legal places.
}
. (Annealing) Tukar dua sel secara acak. Lebih baik: terima. Lebih buruk sebesar $\Delta$: terima dengan peluang $e^{-\Delta/T}$, dan turunkan $T$ pelan-pelan. Tukar yang buruk di awal itulah jalan keluar dari jebakan. ¦ (Annealing) Swap two random cells. Better: accept. Worse by $\Delta$: accept with probability $e^{-\Delta/T}$, and slowly lower $T$. Bad swaps early on are the way out of traps.
{! Pada $T$ tetap, aturan itu akhirnya mengunjungi tiap penempatan $s$ dengan peluang sebanding $e^{-C(s)/T}$, dengan $C$ panjang kawatnya. ¦ At fixed $T$ this rule ends up visiting each placement $s$ with probability proportional to $e^{-C(s)/T}$, where $C$ is its wire length.
. **Asumsi:** tiap pasangan sama mungkin dipilih, jadi usulan $s\to s'$ dan $s'\to s$ sama mungkin. ¦ **Assumption:** each pair is equally likely to be picked, so the proposals $s\to s'$ and $s'\to s$ are equally likely.
. Untuk $C(s')=C(s)+\Delta$ dengan $\Delta>0$: aliran naik $e^{-C(s)/T}\cdot e^{-\Delta/T}$, aliran turun $e^{-C(s')/T}\cdot1$. Sama ✓. ¦ For $C(s')=C(s)+\Delta$ with $\Delta>0$: the flow up is $e^{-C(s)/T}\cdot e^{-\Delta/T}$, the flow down $e^{-C(s')/T}\cdot1$. Equal ✓.
. Kalau tiap pasang aliran seimbang, sebarannya nggak berubah lagi. Semua penempatan terjangkau dengan tukar-menukar, dan usulan bisa ditolak, jadi sebaran itu satu-satunya tujuan ✓. $\blacksquare$ ¦ If each pair of flows balances, the distribution no longer changes. All placements can be reached by swaps, and proposals can be refused, so this distribution is the only destination ✓. $\blacksquare$
}
$ soc/place.py
> place
{= Ramalkan panjang rata-rata penempatan acak, 595.8. ¦ Predict the mean length of a random placement, 595.8.
. Dua tempat acak yang berbeda di kisi 8 × 8 berjarak rata-rata $\frac{2\cdot63}{24}\cdot\frac{64}{63}=5.33$. Kali 112 kawat: 597 ✓. ¦ Two different random places on an 8 × 8 grid are on average $\frac{2\cdot63}{24}\cdot\frac{64}{63}=5.33$ apart. Times 112 wires: 597 ✓.
}
{= Kenapa pegas saja memberi 164, padahal ia menemukan susunan yang "satu-satunya"? ¦ Why do springs alone give 164, although they find the "only" arrangement?
. Ia yang terbaik untuk $\sum(\text{jarak})^2$, bukan $\sum|\text{jarak}|$, dan selnya boleh bertumpuk. Disortir ke baris merusak sedikit. Tapi susunan **besarnya** sudah benar, jadi annealing dari $T=0.5$ cukup merapikannya: 112 di kesepuluh percobaan. Dari awal acak, annealing kadang terjebak dengan lipatan besar: rata-rata 151. ¦ They are best for $\sum(\text{distance})^2$, not $\sum|\text{distance}|$, and cells may overlap. Sorting into rows does some damage. But the **large** arrangement is already right, so annealing from $T=0.5$ only has to tidy up: 112 in all ten runs. From a random start annealing sometimes gets caught with a large fold: a mean of 151.
}
& sk-suhu Peluang menerima tukar yang lebih buruk terhadap suhu $T$. Penggeser: seberapa buruk, $\Delta$. ¦ The probability of accepting a worse swap against the temperature $T$. Slider: how much worse, $\Delta$.
# Tantangan ¦ Challenges
{ (Saluran) Sekumpulan jaring harus lewat di sebuah lorong, masing-masing menempati selang $[l_i,r_i]$ di satu jalur mendatar. Dua selang di jalur yang sama nggak boleh bertumpuk. Buktikan jalur paling sedikit = kepadatan terbesar (banyaknya selang di satu titik), dan beri algoritmanya. ¦ (A channel) A set of nets must pass a corridor, each filling an interval $[l_i,r_i]$ on one horizontal track. Two intervals on a track may not overlap. Prove that the fewest tracks = the largest density (intervals over one point), and give the algorithm.
. Paling sedikit: selang-selang di atas satu titik semuanya butuh jalur berbeda ✓. ¦ At least: the intervals above one point all need different tracks ✓.
. Cukup: urutkan menurut $l_i$, dan beri tiap selang jalur bebas pertama. Kalau selang $i$ butuh jalur ke-$d+1$, ada $d$ selang lain yang masih menutupi titik $l_i$, jadi kepadatan di sana $d+1$ ✓. $\blacksquare$ ¦ Enough: sort by $l_i$, and give each interval the first free track. If interval $i$ needs track $d+1$, then $d$ others still cover the point $l_i$, so the density there is $d+1$ ✓. $\blacksquare$
}
{ (Satu sel) Satu sel tersambung ke lima pin tetap di $x=1,2,4,9,20$. Di mana ia terbaik menurut panjang, dan menurut pegas? Berapa selisih panjangnya? ¦ (One cell) One cell is wired to five fixed pins at $x=1,2,4,9,20$. Where is it best by length, and by springs? How much length lies between them?
. Panjang: median, $x=4$: $3+2+0+5+16=26$. Pegas: rata-rata, $x=7.2$: $6.2+5.2+3.2+1.8+12.8=29.2$. ¦ Length: the median, $x=4$: $3+2+0+5+16=26$. Springs: the mean, $x=7.2$: $6.2+5.2+3.2+1.8+12.8=29.2$.
. Pegas ditarik satu pin yang jauh. Alat memperbaikinya dengan memberi pegas bobot $\frac1{|\text{jarak}|}$ dan menghitung ulang: pelan-pelan jadi panjang yang sebenarnya. $\blacksquare$ ¦ Springs are pulled by one far pin. Tools repair that by giving each spring the weight $\frac1{|\text{distance}|}$ and solving again: step by step it becomes the true length. $\blacksquare$
}
{ (Berapa cara?) Periksa $10^{5565708}$ untuk sejuta sel di sejuta tempat. Kalau tiap atom di alam semesta ($10^{80}$) mencoba $10^{15}$ penempatan per detik sejak awal waktu ($4\cdot10^{17}$ s), bagian mana yang sudah dicoba? ¦ (How many ways?) Check $10^{5565708}$ for a million cells on a million places. If every atom in the universe ($10^{80}$) had tried $10^{15}$ placements per second since the beginning of time ($4\cdot10^{17}$ s), what share would be done?
. Dengan Stirling: $\log_{10}n!\approx n\log_{10}\frac ne+\frac12\log_{10}(2\pi n)=10^6\cdot5.5657055+3.4=5565708.9$ ✓. ¦ With Stirling: $\log_{10}n!\approx n\log_{10}\frac ne+\frac12\log_{10}(2\pi n)=10^6\cdot5.5657055+3.4=5565708.9$ ✓.
. Yang dicoba: $4\cdot10^{112}$. Bagiannya $10^{-5565596}$. Karena itu nggak ada alat yang mencari yang terbaik: yang dicari "cukup baik untuk timing". $\blacksquare$ ¦ Tried: $4\cdot10^{112}$. The share is $10^{-5565596}$. So no tool looks for the best one: it looks for "good enough for timing". $\blacksquare$
}
? Pin di $(0,0)$, $(3,1)$, $(1,5)$. Panjang kawat paling sedikit? ¦ Pins at $(0,0)$, $(3,1)$, $(1,5)$. The least wire length?
+ 8
- 4
- 10
- 15
^ $3+5$, dan untuk 3 pin itu tepat. ¦ $3+5$, and for 3 pins that is exact.
? $\Delta=2$, $T=1$. Peluang diterima? ¦ $\Delta=2$, $T=1$. The chance of acceptance?
+ 0.135
- 0.5
- 0.865
- 0
^ $e^{-2}$.
? Kenapa "tukar hanya kalau nggak lebih buruk" berhenti di 194? ¦ Why does "swap only if not worse" stop at 194?
+ Terjebak di minimum lokal ¦ It is caught in a local minimum
- Kehabisan waktu ¦ It runs out of time
- 194 memang yang terbaik ¦ 194 is the best there is
- Bilangan acaknya jelek ¦ Bad random numbers
^ Yang terbaik 112, tapi tiap satu tukar dari sana memperburuk. ¦ The best is 112, but from there every single swap makes it worse.
? Annealing dengan $T$ yang sangat tinggi terus-menerus menghasilkan? ¦ Annealing at a very high $T$ all the time gives?
+ Penempatan acak ¦ Random placements
- Penempatan terbaik ¦ The best placement
- Penempatan pegas ¦ The spring placement
- Nggak ada gerakan ¦ No movement
^ $e^{-C/T}\to1$ untuk semuanya. ¦ $e^{-C/T}\to1$ for all of them.
? Kepadatan terbesar di sebuah lorong 7, dan tersedia 6 jalur. Artinya? ¦ The largest density in a corridor is 7, and 6 tracks are available. This means?
+ Nggak mungkin dirutekan di sana ¦ It cannot be routed there
- Butuh algoritma yang lebih baik ¦ A better algorithm is needed
- Muat dengan 1 jalur sisa ¦ It fits with 1 track to spare
- Kawatnya harus lebih tebal ¦ The wires must be thicker
^ Pindahkan selnya, atau pakai lapisan logam lain. ¦ Move the cells, or use another metal layer.
? Kenapa pegas butuh sel yang dipaku? ¦ Why do springs need nailed cells?
+ Tanpa itu semua sel berkumpul di satu titik ¦ Without them all cells gather at one point
- Supaya hitungannya cepat ¦ To compute faster
- Supaya selnya nggak bertumpuk ¦ To keep cells from overlapping
- Karena pabriknya meminta ¦ The factory demands it
^ Energi nol, dan sama sekali nggak berguna. ¦ Zero energy, and no use at all.
`),

lesson('sk-akhir', 'sk-susun', 'Sign-off dan tape-out ¦ Sign-off and tape-out', 'Setelah file itu dikirim, nggak ada patch. Jadi apa saja yang harus terbukti dulu, dan seberapa cepat chip-mu sebenarnya? ¦ Once that file is sent, there is no patch. So what must be proven first, and how fast is your chip really?', String.raw`
. Tape-out adalah mengirim gambar chip ke pabrik. Topengnya bisa berharga jutaan dolar, dan hasilnya kembali berbulan-bulan kemudian. Jadi ada daftar pemeriksaan yang semuanya harus bersih. ¦ Tape-out means sending the drawing of the chip to the factory. The masks can cost millions of dollars, and the result comes back months later. So there is a list of checks, and every one must be clean.
| Pemeriksaan ¦ Check | Pertanyaannya ¦ The question
| DRC | Bisakah pabrik membuat bentuk ini? ¦ Can the factory make this shape?
| LVS | Apakah gambarnya sama dengan netlistnya? ¦ Is the drawing the same circuit as the netlist?
| STA | Cukup cepat, dan hold aman, di semua sudut? ¦ Fast enough, and hold safe, in all corners?
| Kesetaraan ¦ Equivalence | Apakah netlistnya masih sama dengan RTL? ¦ Is the netlist still the same as the RTL?
| Catu daya ¦ Power grid | Seberapa jauh tegangannya turun di tengah chip? ¦ How far does the supply sag mid-chip?
| Pengujian ¦ Test | Berapa persen cacat yang akan ketahuan? ¦ What share of defects will be caught?
# Berapa cepat chip-nya? ¦ How fast is the chip?
. Tiap transistor sedikit berbeda. Sebagian perbedaannya sama untuk seluruh chip (pabriknya sedang "lambat" hari itu), sebagian acak per gerbang. Cara lama: anggap **semua** gerbang di sudut terburuk sekaligus. ¦ Each transistor differs a little. Part of the difference is shared by the whole chip (the factory ran "slow" that day), part is random per gate. The old way: assume that **all** gates sit at their worst corner at once.
{! Jalur $n$ gerbang dengan tunda rata-rata $d$, variasi chip $\sigma_g$, dan variasi acak $\sigma_l$ per gerbang (relatif) punya simpangan relatif $\sqrt{\sigma_g^2+\frac{\sigma_l^2}n}$. Variasi yang bersama nggak pernah hilang, yang acak mengecil dengan $\sqrt n$. ¦ A path of $n$ gates with mean delay $d$, chip variation $\sigma_g$ and random variation $\sigma_l$ per gate (relative) has the relative spread $\sqrt{\sigma_g^2+\frac{\sigma_l^2}n}$. Shared variation never goes away, random variation shrinks with $\sqrt n$.
. **Asumsi:** variasi kecil, dan variasi per gerbang saling bebas. ¦ **Assumption:** small variations, independent from gate to gate.
. Tundanya $\sum d(1+G+X_i)=nd(1+G)+d\sum X_i$. Ragamnya $n^2d^2\sigma_g^2+nd^2\sigma_l^2$. Bagi $n^2d^2$ ✓. $\blacksquare$ ¦ The delay is $\sum d(1+G+X_i)=nd(1+G)+d\sum X_i$. Its variance is $n^2d^2\sigma_g^2+nd^2\sigma_l^2$. Divide by $n^2d^2$ ✓. $\blacksquare$
. **Batas berlakunya:** untuk hold, jalurnya pendek ($n$ kecil), jadi yang acak justru dominan. ¦ **Where it stops:** for hold the paths are short ($n$ small), so the random part dominates.
}
{! Yang terlambat dari $N$ jalur, masing-masing normal dengan rata-rata $\mu$ dan simpangan $\sigma$, rata-ratanya paling besar $\mu+\sigma\sqrt{2\ln N}$. ¦ The slowest of $N$ paths, each normal with mean $\mu$ and deviation $\sigma$, is on average at most $\mu+\sigma\sqrt{2\ln N}$.
. **Asumsi:** normal. Jalurnya nggak perlu saling bebas. ¦ **Assumption:** normal. The paths need not be independent.
. Untuk $t>0$, dengan $Z_i=\frac{X_i-\mu}\sigma$: $e^{t\,E[\max Z]}\le E\left[e^{t\max Z}\right]\le\sum_iE\left[e^{tZ_i}\right]=Ne^{t^2/2}$ (Jensen, lalu maksimum $\le$ jumlah) ✓. ¦ For $t>0$, with $Z_i=\frac{X_i-\mu}\sigma$: $e^{t\,E[\max Z]}\le E\left[e^{t\max Z}\right]\le\sum_iE\left[e^{tZ_i}\right]=Ne^{t^2/2}$ (Jensen, then maximum $\le$ sum) ✓.
. Jadi $E[\max Z]\le\frac{\ln N}t+\frac t2$, dan $t=\sqrt{2\ln N}$ memberi batasnya ✓. $\blacksquare$ ¦ So $E[\max Z]\le\frac{\ln N}t+\frac t2$, and $t=\sqrt{2\ln N}$ gives the bound ✓. $\blacksquare$
. Pelajarannya: merapikan **semua** jalur sampai persis memenuhi clock membuat $N$ besar, dan chipnya jadi lebih lambat. ¦ The lesson: trimming **all** paths until they just meet the clock makes $N$ large, and the chip slower.
}
$ soc/corner.py
> corner
{= Periksa 1063.6 dan 1217.1 dengan rumus. ¦ Check 1063.6 and 1217.1 with the formulas.
. $\sigma$ acak per jalur: $1000\cdot\frac{0.1}{\sqrt{20}}=22.4$ ps. Batasnya $1000+22.4\sqrt{2\ln200}=1072.8$, sedikit di atas 1063.6 ✓. ¦ Random $\sigma$ per path: $1000\cdot\frac{0.1}{\sqrt{20}}=22.4$ ps. The bound is $1000+22.4\sqrt{2\ln200}=1072.8$, slightly above 1063.6 ✓.
. $1000\left(1+3\cdot0.05+\frac{3\cdot0.1}{\sqrt{20}}\right)=1217.1$ ✓. 99% chip lebih cepat dari 1187, jadi ini aman. Sudut "semua buruk sekaligus" memberi 1335: kamu membuang 9% kecepatan untuk kejadian yang nggak pernah terjadi. ¦ $1000\left(1+3\cdot0.05+\frac{3\cdot0.1}{\sqrt{20}}\right)=1217.1$ ✓. 99% of the chips are faster than 1187, so this is safe. The corner "all bad at once" gives 1335: you throw away 9% of speed for something that never happens.
}
& sk-lambat Peluang sebuah chip lebih cepat dari tunda di sumbu mendatar, dengan angka dari program itu. Penggeser: banyaknya jalur kritis. ¦ The probability that a chip is faster than the delay on the horizontal axis, with the numbers of that program. Slider: the number of critical paths.
# Apakah gambarnya benar? ¦ Is the drawing right?
{= (LVS) Alat mengambil transistor dan sambungannya dari layout, lalu membandingkan grafnya dengan netlist. Bagaimana, tanpa nama? ¦ (LVS) A tool extracts transistors and connections from the layout and compares that graph with the netlist. How, without names?
. Beri tiap simpul warna awal: jenisnya dan banyak kakinya. Lalu ulangi: warna baru = warna lama ditambah kumpulan warna tetangganya. Kalau di suatu putaran jumlah simpul per warna berbeda, grafnya **pasti** beda. ¦ Give each node a first colour: its kind and number of pins. Then repeat: new colour = old colour plus the collection of its neighbours' colours. If in some round the counts per colour differ, the graphs are **surely** different.
. Kalau tiap warna akhirnya cuma dipakai satu simpul, pasangannya ketemu dan tinggal diperiksa. Rangkaian yang simetris (dua blok kembar) butuh menebak satu pasangan, lalu lanjut. ¦ If in the end each colour belongs to a single node, the match is found and only needs checking. Symmetric circuits (two twin blocks) need one guessed pair, and then it goes on.
}
# Tantangan ¦ Challenges
{ (Hold nggak bisa ditawar) Chip kembali dan gagal setup di 1 GHz, tapi jalan di 900 MHz. Chip lain gagal hold. Kenapa yang kedua jauh lebih buruk? Satu jalur hold punya margin $4\sigma$. Berapa peluang chip dengan sejuta jalur seperti itu rusak? ¦ (Hold is not negotiable) A chip comes back and fails setup at 1 GHz but runs at 900 MHz. Another fails hold. Why is the second far worse? One hold path has a margin of $4\sigma$. What is the chance that a chip with a million such paths is broken?
. Syarat hold nggak mengandung periode $T$: memperlambat clock nggak menolong. Chipnya sampah. ¦ The hold condition does not contain the period $T$: slowing the clock does not help. The chip is scrap.
. $P(Z>4)=3.17\cdot10^{-5}$. Dengan sejuta jalur bebas: $1-e^{-31.7}\approx1$, **semua** chip rusak. Dengan $6\sigma$ ($9.9\cdot10^{-10}$) peluangnya 0.1%. Karena itu margin hold dihitung untuk seluruh chip, bukan per jalur. $\blacksquare$ ¦ $P(Z>4)=3.17\cdot10^{-5}$. With a million independent paths: $1-e^{-31.7}\approx1$, **every** chip is broken. At $6\sigma$ ($9.9\cdot10^{-10}$) the chance is 0.1%. So hold margins are set for the whole chip, not per path. $\blacksquare$
}
{ (Kawat catu) Satu rel catu sepanjang $\ell$ dengan hambatan $R$ dari ujung ke ujung diberi makan di **kedua** ujung, dan arus total $I$ diambil merata. Buktikan turunnya di tengah $\frac{IR}8$. Kalau cuma satu ujung? ¦ (A supply rail) A rail of length $\ell$ with end-to-end resistance $R$ is fed at **both** ends, and a total current $I$ is drawn evenly along it. Prove that the drop in the middle is $\frac{IR}8$. And if fed at one end only?
. $v''=\frac{IR}{\ell^2}$, jadi $v$ parabola. Dengan $v(0)=v(\ell)=0$: turunnya $\frac{IR}{2\ell^2}x(\ell-x)$, di tengah $\frac{IR}8$ ✓. ¦ $v''=\frac{IR}{\ell^2}$, so $v$ is a parabola. With $v(0)=v(\ell)=0$ the drop is $\frac{IR}{2\ell^2}x(\ell-x)$, in the middle $\frac{IR}8$ ✓.
. Satu ujung: $\frac{IR}2$, empat kali lebih besar. Rel yang $k$ kali lebih rapat dan pendek menolong dengan $k^2$, dan karena itu catu masuk lewat ribuan bola di atas chip. $\blacksquare$ ¦ One end: $\frac{IR}2$, four times larger. Cutting the rail into $k$ shorter ones helps by $k^2$, which is why power enters through thousands of balls on top of the chip. $\blacksquare$
}
{ (Kirim sekarang?) Kamu menemukan bug tiap minggu lebih jarang: 16, 8, 4, 2 bug di empat minggu terakhir. Kalau polanya berlanjut, berapa bug yang masih tersisa? Perbaikan setelah tape-out 5 juta dolar, dan seminggu menunda 1 juta. Kalau satu bug sisa pun butuh tape-out ulang, kapan sebaiknya kamu mengirim? ¦ (Send it now?) You find fewer bugs each week: 16, 8, 4, 2 in the last four weeks. If the pattern goes on, how many are left? A fix after tape-out costs 5 million dollars, a week of delay 1 million. If a single leftover bug forces another tape-out, when should you send?
. Sisa: $1+\frac12+\frac14+\dots=2$. Setelah $w$ minggu lagi: rata-rata $2^{1-w}$, dan peluang ada yang tersisa (Poisson) $1-e^{-2^{1-w}}$. ¦ Left: $1+\frac12+\frac14+\dots=2$. After $w$ more weeks: on average $2^{1-w}$, and the chance that any remains (Poisson) is $1-e^{-2^{1-w}}$.
. Biaya $w+5\left(1-e^{-2^{1-w}}\right)$: $w=0$: 4.32, $w=1$: 4.16, $w=2$: **3.97**, $w=3$: 4.11, $w=4$: 4.59. Tunggu dua minggu. Dan ini hanya bug yang bisa ditemukan ujimu, jadi pertanyaan yang lebih penting adalah [coverage](#/chips/lessons/coverage)-nya. $\blacksquare$ ¦ The cost $w+5\left(1-e^{-2^{1-w}}\right)$: $w=0$: 4.32, $w=1$: 4.16, $w=2$: **3.97**, $w=3$: 4.11, $w=4$: 4.59. Wait two weeks. And these are only the bugs your tests can find, so the more important question is their [coverage](#/chips/lessons/coverage). $\blacksquare$
}
? $\sigma_l=8\%$ per gerbang, jalur 16 gerbang. Simpangan acak jalurnya? ¦ $\sigma_l=8\%$ per gate, a path of 16 gates. Its random spread?
+ 2%
- 8%
- 0.5%
- 32%
^ $\frac8{\sqrt{16}}$.
? Pemeriksaan mana yang menemukan dua kawat yang tersambung tanpa sengaja di layout? ¦ Which check finds two wires joined by accident in the layout?
+ LVS
- STA
- Simulasi RTL ¦ RTL simulation
- Kesetaraan RTL dan netlist ¦ RTL against netlist equivalence
^ Gambarnya nggak lagi sama dengan netlistnya. ¦ The drawing no longer matches the netlist.
? Chip gagal hold di satu jalur. Bisa diselamatkan dengan? ¦ A chip fails hold on one path. What can save it?
+ Hampir nggak ada, ia harus dibuat ulang ¦ Almost nothing, it must be made again
- Clock yang lebih lambat ¦ A slower clock
- Clock yang lebih cepat ¦ A faster clock
- Reset yang lebih lama ¦ A longer reset
^ $T$ nggak ada di syarat hold. Tegangan atau suhu lain kadang menolong. ¦ $T$ is absent from the hold condition. Another voltage or temperature sometimes helps.
? Jalur kritis naik dari 100 ke 10000, $\sigma$ sama. Batas untuk rata-rata tambahan tundanya? ¦ Critical paths go from 100 to 10000 with the same $\sigma$. The bound on the mean extra delay?
+ Naik $\sqrt2$ kali ¦ Grows by $\sqrt2$
- Naik 100 kali ¦ Grows by 100
- Tetap ¦ Stays
- Naik 10 kali ¦ Grows by 10
^ $\sqrt{\frac{\ln10^4}{\ln10^2}}$.
? Rel catu dipotong dari 1 jadi 4 bagian yang masing-masing diberi makan di kedua ujung. Turunnya? ¦ A supply rail is cut into 4 pieces, each fed at both ends. The drop?
+ $\frac1{16}$
- $\frac14$
- $\frac12$
- $\frac1{64}$
^ Arus dan hambatan tiap bagian sama-sama jadi seperempat. ¦ Current and resistance of each piece both fall to a quarter.
? Kesetaraan formal lolos, tapi spesifikasinya salah dimengerti. Chip-nya? ¦ Formal equivalence passes, but the specification was misunderstood. The chip?
+ Salah dengan sempurna ¦ Is perfectly wrong
- Benar ¦ Is right
- Gagal LVS ¦ Fails LVS
- Terlalu lambat ¦ Is too slow
^ Ia membuktikan netlist = RTL, bukan RTL = yang diinginkan. ¦ It proves netlist = RTL, not RTL = what was wanted.
`),
];
