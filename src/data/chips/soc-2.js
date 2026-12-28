// Complex digital systems, part 2: transactions, buses, networks on a chip, placement and sign-off. Notation in ../notation.js; code in hdl/soc.
import { lesson } from '../notation.js';

export const SOC_BUILD = [
lesson('sk-transaksi', 'sk-susun', 'Transaksi: benar tanpa menghitung clock ¦ Transactions: right without counting clocks', 'Bab ini menjelaskan cara merancang banyak blok yang hasilnya tidak bergantung pada berapa clock setiap blok bekerja, dan satu macam blok yang merusak sifat itu. ¦ This chapter explains how to design many blocks whose results do not depend on how many clocks each block takes, and the one kind of block that breaks this property.', String.raw`
. Sebuah chip yang besar punya ratusan blok, dan lama kerja mereka berubah setiap minggu. Yang satu mendapat satu tahap pipeline lagi. Yang lain harus menunggu DRAM. Kalau kebenaran dari chip-nya bergantung pada banyaknya clock yang tepat, setiap perubahan kecil merusak semuanya. ¦ A large chip has hundreds of blocks, and how long they take changes every week. One gets another pipeline stage. Another must wait for DRAM. If the correctness of the chip depended on exact numbers of clocks, every small change would break everything.
. Karena itu kita berpikir dalam **urutan dari transaksi**, dan bukan dalam clock. ¦ That is why we think in **sequences of transactions**, and not in clocks.
: Transaksi ¦ Transaction :: Satu data yang berpindah dari satu blok ke blok lain, tanpa mengatakan kapan. ¦ One item that moves from one block to another, without saying when.
: Kanal ¦ Channel :: Sebuah hubungan dengan satu pengirim dan satu penerima, di mana data datang dalam urutan yang sama dengan pengirimannya. Sebuah [FIFO](#/chips/lessons/fifo-pipeline) atau sebuah kawat ready/valid adalah kanal. ¦ A connection with one sender and one receiver, in which items arrive in the order in which they were sent. A [FIFO](#/chips/lessons/fifo-pipeline) or a ready/valid wire is a channel.
# Hasil yang tidak bergantung pada waktu ¦ Results that do not depend on timing
. Kapan hasil dari seluruh sistem tidak bergantung pada lamanya setiap blok? Gilles Kahn menemukan jawabannya pada tahun 1974, dan syaratnya sederhana: setiap blok harus **menunggu**. ¦ When does the result of the whole system not depend on how long each block takes? Gilles Kahn found the answer in 1974, and the condition is simple: every block must **wait**.
{! **Teorema Kahn.** Setiap blok mengambil dari kanal masukannya dalam urutan yang hanya ditentukan oleh data yang sudah diterimanya. Kalau kanal itu kosong, ia menunggu. Maka urutan data di setiap kanal sama untuk setiap kemungkinan waktu. ¦ **Kahn's theorem.** Every block takes from its input channels in an order fixed only by the data it has already received. If that channel is empty, it waits. Then the sequence of items on every channel is the same for every possible timing.
. **Asumsi:** tidak ada blok yang bertanya “apakah kanal ini kosong?” untuk memutuskan sesuatu. Setiap blok deterministik: masukan yang sama memberi keluaran yang sama. ¦ **Assumptions:** no block asks “is this channel empty?” to decide anything. Every block is deterministic: the same inputs give the same outputs.
. **Langkah 1: misalkan itu salah.** Bandingkan dua jalannya sistem, $A$ dan $B$, yang memberi urutan yang berbeda di suatu kanal. Menurut waktu di $A$, ambil data **pertama** yang tidak cocok dengan $B$. Sebut $P$ blok yang mengirimnya. ¦ **Step 1: suppose it is wrong.** Compare two runs of the system, $A$ and $B$, that give different sequences on some channel. By the time in $A$, take the **first** item that does not agree with $B$. Call $P$ the block that sent it.
. **Langkah 2: sebuah kontradiksi.** Semua yang diterima $P$ sebelum itu masih cocok dengan $B$. $P$ deterministik, jadi apa yang dikirimnya setelah menerima itu juga sama. Tetapi kita memilih data yang berbeda. $\blacksquare$ ¦ **Step 2: a contradiction.** Everything that $P$ received before that still agrees with $B$. $P$ is deterministic, so what it sends after receiving that is the same as well. But we chose an item that differs. $\blacksquare$
. **Batas berlakunya:** kalau salah satu jalannya macet, urutannya hanya sebuah **awalan** dari yang lain. Isinya sama, tetapi ia tidak selesai. ¦ **Where it stops:** if one of the runs gets stuck, its sequence is only a **prefix** of the other's. The content is the same, but it is not finished.
}
. Program berikut membandingkan dua cara untuk menggabungkan dua aliran. ‹join2› menunggu sampai kedua masukannya ada. ‹merge2› mengambil yang mana pun yang lebih dulu datang. Datanya selalu sama. Hanya waktu tunggunya yang acak. ¦ The next program compares two ways of combining two streams. ‹join2› waits until both inputs are there. ‹merge2› takes whichever comes first. The data are always the same. Only the waiting times are random.
$ soc/order.sv
> order
{= **Seribu hasil yang berbeda.** Kenapa ‹merge2› memberi 1000 hasil yang berbeda dari 1000 percobaan, dan ‹join2› hanya satu? ¦ **A thousand different results.** Why does ‹merge2› give 1000 different results in 1000 runs, and ‹join2› only one?
. **‹merge2›** melihat siapa yang sudah ada. Itu tepat yang dilarang oleh teorema Kahn. Dua aliran dengan masing-masing 200 data bisa diselang-seling dengan $\binom{400}{200}\approx10^{119}$ cara, dan setiap percobaan mendapat salah satunya secara acak. ¦ **‹merge2›** looks at who is already there. That is exactly what Kahn's theorem forbids. Two streams of 200 items each can be interleaved in $\binom{400}{200}\approx10^{119}$ ways, and every run gets one of these at random.
. **‹join2›** menunggu keduanya, jadi selalu hasil yang sama. ¦ **‹join2›** waits for both, so it always gives the same result.
. **Artinya.** Sebuah penggabung seperti ‹merge2› kadang tetap diperlukan, misalnya di depan sebuah memori yang dipakai bersama. Beri lalu setiap transaksi sebuah **nomor** (ID), supaya hasilnya bisa dibandingkan dalam urutan mana pun. ¦ **What it means.** A merge like ‹merge2› is sometimes still needed, for example in front of a shared memory. Then give every transaction a **number** (an ID), so that results can be compared in whatever order they come.
}
& sk-selang Banyaknya cara menyelang-nyeling dua aliran ($\log_{10}$) terhadap panjang aliran pertama. Penggeser: panjang aliran kedua. ¦ The number of ways to interleave two streams ($\log_{10}$) against the length of the first. Slider: the length of the second.
# Penyangga yang terlalu kecil ¦ Buffers that are too small
. Dengan teorema itu hasilnya selalu benar. Tetapi ia tidak mengatakan apa pun tentang **kecepatannya**. Sebuah masalah yang sangat umum muncul kalau satu aliran dibagi menjadi dua jalan, yang lalu bertemu lagi. ¦ With that theorem the result is always right. But it says nothing about the **speed**. A very common problem appears when one stream is divided over two paths, which then meet again.
: Fork dan join ¦ Fork and join :: Sebuah **fork** mengirim setiap data ke dua cabang. Sebuah **join** mengambil satu data dari setiap cabang sekaligus. ¦ A **fork** sends every item to two branches. A **join** takes one item from each branch at the same time.
@ sk-cabang Aliran bercabang dan bertemu lagi. Cabang yang cepat butuh tempat menunggu. ¦ A stream forks and joins again. The fast branch needs room to wait.
{! **Cabang yang cepat memerlukan tempat.** Kedua cabangnya punya latensi $L_1>L_2$. Kalau cabang yang cepat bisa menampung semuanya $B<L_1$ data, laju dari seluruhnya paling banyak $\frac B{L_1}$. Untuk satu data per clock cabang itu memerlukan $L_1-L_2$ tempat tambahan. ¦ **The fast branch needs room.** The two branches have latencies $L_1>L_2$. If the fast branch can hold $B<L_1$ items in all, the rate of the whole is at most $\frac B{L_1}$. For one item per clock that branch needs $L_1-L_2$ extra places.
. **Asumsi:** fork-nya mengirim ke kedua cabang sekaligus, dan join-nya mengambil dari keduanya sekaligus. ¦ **Assumptions:** the fork sends to both branches at once, and the join takes from both at once.
. **Langkah 1: berapa lama sebuah data menunggu.** Sebuah data keluar dari join-nya paling cepat $L_1$ clock setelah ia masuk ke fork-nya, karena pasangannya memerlukan selama itu. Selama itu ia memakai satu tempat di cabang yang cepat. ¦ **Step 1: how long an item waits.** An item leaves the join at the earliest $L_1$ clocks after it enters the fork, because its partner takes that long. All that time it occupies one place in the fast branch.
. **Langkah 2: [hukum Little](#/chips/lessons/sk-spek).** Isi dari cabang itu $=$ laju $\times$ lama $\ge$ laju $\cdot L_1$. Isinya paling banyak $B$, jadi laju $\le\frac B{L_1}$. ¦ **Step 2: [Little's law](#/chips/lessons/sk-spek).** The contents of that branch $=$ rate $\times$ duration $\ge$ rate $\cdot L_1$. The contents are at most $B$, so rate $\le\frac B{L_1}$.
. **Langkah 3: untuk laju 1** diperlukan $B\ge L_1$. Pipeline dari cabang itu sendiri sudah menampung $L_2$, jadi yang kurang $L_1-L_2$. $\blacksquare$ ¦ **Step 3: for rate 1** we need $B\ge L_1$. The pipeline of that branch already holds $L_2$, so $L_1-L_2$ are missing. $\blacksquare$
}
{= **Enam kali lebih lambat.** Di satu cabang ada sebuah pengali dengan 6 tahap. Di cabang yang lain hanya ada sebuah kawat dengan 1 register. Berapa lajunya? Berapa kalau kita memasang sebuah FIFO dengan 5 tempat di sana? ¦ **Six times slower.** One branch has a multiplier with 6 stages. The other has only a wire with 1 register. What is the rate? What if we put a FIFO of 5 places there?
. **Tanpa FIFO.** $B=1$, jadi lajunya $\frac16$. ¦ **Without the FIFO.** $B=1$, so the rate is $\frac16$.
. **Dengan FIFO.** $B=6$, jadi lajunya 1. ¦ **With the FIFO.** $B=6$, so the rate is 1.
. **Yang berbahaya.** Di kedua kasus hasilnya **benar**. Jadi tidak ada uji fungsi yang akan memberitahumu bahwa chip-nya enam kali terlalu lambat. ¦ **The danger.** In both cases the results are **right**. So no functional test will tell you that the chip is six times too slow.
}
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Teorema Kahn ¦ Kahn's theorem | Kalau setiap blok menunggu, hasilnya tidak bergantung pada waktu ¦ If every block waits, results do not depend on timing |
| Penggabung ¦ Merge | Mengambil siapa yang ada: beri setiap transaksi sebuah ID ¦ Takes whoever is there: give every transaction an ID |
| Fork dan join ¦ Fork and join | Cabang yang cepat memerlukan $L_1-L_2$ tempat tambahan ¦ The fast branch needs $L_1-L_2$ extra places |
# Tantangan ¦ Challenges
{ **Sebuah pemeriksa.** Sebuah memori boleh menjawab permintaan dengan ID yang berbeda dalam urutan mana pun. Tetapi permintaan dengan ID yang **sama** harus dijawab berurutan. Rancang sebuah [scoreboard](#/chips/lessons/testbench) untuk itu. Bug mana yang lolos kalau kamu hanya membandingkan **himpunan** dari jawabannya? ¦ **A checker.** A memory may answer requests with different IDs in any order. But requests with the **same** ID must be answered in order. Design a [scoreboard](#/chips/lessons/testbench) for this. Which bug passes if you only compare the **set** of answers?
. **Langkah 1: rancangannya.** Simpan satu antrean dari jawaban yang diharapkan untuk setiap ID. Bandingkan setiap jawaban dengan yang **terdepan** di antrean dari ID-nya, dan lalu buang yang itu. Di akhir semua antreannya harus kosong. ¦ **Step 1: the design.** Keep one queue of expected answers for every ID. Compare each answer with the **front** of the queue of its ID, and then remove that one. At the end all queues must be empty.
. **Langkah 2: yang lolos.** Dua jawaban dengan ID yang sama yang tertukar. Himpunannya tetap sama. Tetapi pembacanya akan memasukkan data dari alamat pertama ke register yang kedua. $\blacksquare$ ¦ **Step 2: what passes.** Two swapped answers with the same ID. The set stays the same. But the reader will put the data of the first address into the second register. $\blacksquare$
}
{ **Sebuah fork yang pasti macet.** Sebuah fork mengirim setiap data ke $X$ dan ke $Y$. Join-nya berulang kali mengambil **dua** data dari $X$, dan lalu satu dari $Y$. Buktikan bahwa ini pasti macet, dengan penyangga sebesar apa pun. ¦ **A fork that must jam.** A fork sends every item to both $X$ and $Y$. The join again and again takes **two** items from $X$, and then one from $Y$. Prove that this must jam, with buffers of any size.
. **Langkah 1: setelah $k$ putaran.** Join-nya sudah mengambil $2k$ data dari $X$. Jadi fork-nya sudah mengirim paling sedikit $2k$ ke $Y$ juga. Dari sana baru $k$ yang diambil. Paling sedikit $k$ data masih menunggu di $Y$. ¦ **Step 1: after $k$ rounds.** The join has taken $2k$ items from $X$. So the fork has sent at least $2k$ to $Y$ as well. Of those only $k$ have been taken. At least $k$ items are still waiting in $Y$.
. **Langkah 2: penyangganya penuh.** Begitu $k$ lebih besar dari penyangga di $Y$, fork-nya harus berhenti. Lalu $X$ menjadi kosong, dan join-nya menunggu selamanya. $\blacksquare$ ¦ **Step 2: the buffer is full.** As soon as $k$ exceeds the buffer of $Y$, the fork must stop. Then $X$ runs empty, and the join waits forever. $\blacksquare$
. **Artinya.** Tidak ada penyangga yang cukup besar. Rancangannya sendiri yang salah, karena kedua lajunya tidak cocok. ¦ **What it means.** No buffer is large enough. The design itself is wrong, because the two rates do not match.
}
{ **Benar terhadap sebuah model.** Sebuah model fungsional memberi untuk setiap kanal sebuah urutan $y_1,y_2,\dots$, tanpa waktu. RTL-nya memberi data bersama clock-nya. Definisikan dalam satu kalimat apa artinya “RTL ini benar terhadap modelnya”. Sebutkan lalu dua hal yang penting yang **tidak** dijamin oleh definisimu. ¦ **Right with respect to a model.** A functional model gives for every channel a sequence $y_1,y_2,\dots$, without time. The RTL gives items together with their clocks. Define in one sentence what “this RTL is right with respect to the model” means. Then name two important things that your definition does **not** guarantee.
. **Definisinya.** Untuk setiap masukan dan setiap pola dari penundaan, urutan data di setiap kanal dari RTL-nya adalah sebuah awalan dari urutan di modelnya. ¦ **The definition.** For every input and every pattern of delays, the sequence of items on every channel of the RTL is a prefix of the sequence in the model.
. **Yang tidak dijamin: kemajuan.** Sebuah RTL yang tidak pernah mengeluarkan apa pun juga memenuhinya. ¦ **Not guaranteed: progress.** RTL that never puts out anything satisfies it as well.
. **Yang tidak dijamin: kecepatan.** Keduanya memerlukan [assertion](#/chips/lessons/assertion) sendiri, seperti “setiap permintaan dijawab dalam $K$ clock”. $\blacksquare$ ¦ **Not guaranteed: speed.** Both need [assertions](#/chips/lessons/assertion) of their own, such as “every request is answered within $K$ clocks”. $\blacksquare$
}
? Blok mana yang membuat hasilnya bergantung pada waktu? ¦ Which block makes the results depend on timing?
+ Yang mengambil dari kanal mana pun yang lebih dulu berisi ¦ One that takes from whichever channel fills first
- Yang menunggu sampai kedua masukannya ada ¦ One that waits until both its inputs are there
- Yang punya pipeline dengan 20 tahap ¦ One that has a pipeline of 20 stages
- Yang mengambil dari A dan dari B secara bergiliran ¦ One that takes from A and from B in turn
^ Ia bertanya “siapa yang sudah ada?”, dan jawabannya bergantung pada waktu. ¦ It asks “who is already there?”, and the answer depends on timing.
? Dua cabang punya latensi 12 dan 3. Berapa tempat tambahan yang diperlukan di cabang yang cepat untuk laju yang penuh? ¦ Two branches have latencies 12 and 3. How many extra places does the fast one need for the full rate?
+ 9
- 3
- 12
- 15
^ $L_1-L_2=12-3$. ¦ $L_1-L_2=12-3=9$.
? Kita menambah sebuah register di satu kanal ready/valid dari sebuah sistem yang benar. Apa yang berubah? ¦ We add a register to one ready/valid channel of a correct system. What changes?
+ Waktunya, dan bukan urutan dari datanya ¦ The timing, and not the order of the data
- Urutan dari datanya ¦ The order of the data
- Nilai dari datanya ¦ The values of the data
- Tidak ada yang berubah sama sekali ¦ Nothing changes at all
^ Itu gunanya merancang tanpa bergantung pada latensi. ¦ That is the use of a design that does not depend on latency.
? Cabang yang cepat bisa menampung 4 data, dan cabang yang lambat punya latensi 10. Berapa lajunya? ¦ The fast branch can hold 4 items, and the slow branch has latency 10. What is the rate?
+ 0.4
- 0.25
- 1
- 0.6
^ $\frac B{L_1}=\frac4{10}$. ¦ $\frac B{L_1}=\frac4{10}=0.4$.
? RTL-mu cocok dengan modelnya di setiap uji, tetapi chip-nya hanya separuh secepat yang direncanakan. Kenapa ujinya tidak menemukannya? ¦ Your RTL agrees with the model in every test, but the chip is only half as fast as planned. Why did the tests not find that?
+ Karena membandingkan urutan tidak melihat waktu ¦ Because comparing sequences does not look at time
- Karena modelnya salah ¦ Because the model is wrong
- Karena ujinya terlalu pendek ¦ Because the tests are too short
- Karena clock di ujinya salah ¦ Because the clock in the tests is wrong
^ Laju memerlukan pengukurannya sendiri. ¦ The rate needs a measurement of its own.
? Untuk apa sebuah transaksi punya ID? ¦ What does a transaction have an ID for?
+ Untuk mencocokkan jawaban dengan permintaannya kalau urutannya bebas ¦ To match answers to their requests if the order is free
- Untuk menyandikan datanya ¦ To encode its data
- Untuk mempercepat clock-nya ¦ To speed up the clock
- Untuk menghemat kawat ¦ To save wires
^ Tanpa ID semua jawabannya harus datang berurutan. ¦ Without IDs all answers must come in order.
`),

lesson('sk-axi', 'sk-susun', 'Bus AXI ¦ The AXI bus', 'Bab ini menjelaskan bus yang menghubungkan blok-blok di hampir setiap chip, aturan yang membuatnya tidak pernah macet, dan kenapa beberapa permintaan harus berjalan bersamaan. ¦ This chapter explains the bus that connects the blocks of almost every chip, the rule that keeps it from ever locking up, and why several requests must be under way at once.', String.raw`
. Sebuah chip berisi prosesor, memori, dan blok-blok dari banyak perusahaan yang berbeda. Supaya mereka bisa disambungkan, semuanya harus berbicara dengan cara yang sama. Cara yang paling banyak dipakai adalah **AXI**, dari perusahaan Arm. ¦ A chip contains processors, memories, and blocks from many different companies. To be able to connect them, all must speak in the same way. The way used most is **AXI**, from the company Arm.
: Master dan slave ¦ Master and slave :: Yang **meminta** (misalnya sebuah prosesor) dan yang **menjawab** (misalnya sebuah memori). Dokumen Arm yang baru menyebut mereka manager dan subordinate. ¦ The one that **asks** (for example a processor) and the one that **answers** (for example a memory). Newer Arm documents call them manager and subordinate.
: Burst ¦ Burst :: Satu permintaan untuk beberapa kata yang berturut-turut. Hanya alamat dari kata pertama yang dikirim. ¦ One request for several successive words. Only the address of the first word is sent.
. AXI terdiri dari lima [kanal ready/valid](#/chips/lessons/sk-transaksi) yang terpisah. ¦ AXI consists of five separate [ready/valid channels](#/chips/lessons/sk-transaksi).
| Kanal ¦ Channel | Arah ¦ Direction | Isi ¦ Contents
| AR | Master ke slave ¦ Master to slave | Alamat baca, panjang burst, ID ¦ Read address, burst length, ID
| R | Slave ke master ¦ Slave to master | Data yang dibaca, dan tanda untuk kata terakhir ¦ The data read, and a flag for the last word
| AW | Master ke slave ¦ Master to slave | Alamat tulis ¦ Write address
| W | Master ke slave ¦ Master to slave | Data yang ditulis, dan byte mana yang berlaku ¦ The data to write, and which bytes count
| B | Slave ke master ¦ Slave to master | “Sudah ditulis” ¦ “It has been written”
# Satu aturan ¦ One rule
. Di setiap kanal sebuah data berpindah saat ‹valid› (dari pengirim) dan ‹ready› (dari penerima) keduanya 1. Bayangkan sekarang bahwa pengirimnya menunggu ‹ready› sebelum menaikkan ‹valid›, dan penerimanya menunggu ‹valid› sebelum menaikkan ‹ready›. Keduanya menunggu selamanya. ¦ On every channel an item moves when ‹valid› (from the sender) and ‹ready› (from the receiver) are both 1. Now imagine that the sender waits for ‹ready› before it raises ‹valid›, and the receiver waits for ‹valid› before it raises ‹ready›. Both wait forever.
: Macet total ¦ Deadlock :: Keadaan di mana beberapa blok saling menunggu dalam sebuah lingkaran, jadi tidak ada yang bisa maju lagi. ¦ A state in which several blocks wait for each other in a circle, so that none can go on.
. AXI mencegah itu dengan satu aturan: **‹valid› tidak boleh menunggu ‹ready›.** ‹ready› boleh menunggu ‹valid›. Dan kalau ‹valid› sudah naik, ia tetap naik sampai datanya diterima. ¦ AXI prevents this with one rule: **‹valid› must not wait for ‹ready›.** ‹ready› may wait for ‹valid›. And once ‹valid› is up, it stays up until its item is accepted.
{! **Setiap penulisan selesai.** Semua blok mengikuti aturan itu. Setiap slave akhirnya menaikkan ‹ready› kalau semua ‹valid› yang ditunggunya sudah naik. Maka setiap penulisan akhirnya selesai. ¦ **Every write completes.** All blocks follow that rule. Every slave finally raises ‹ready› if all ‹valid› signals that it waits for are up. Then every write finally completes.
. **Asumsi:** sebuah slave hanya menunggu ‹awvalid› dan ‹wvalid› dari transaksi yang sama. Masternya akhirnya mengambil jawabannya. ¦ **Assumptions:** a slave waits only for ‹awvalid› and ‹wvalid› of the same transaction. The master finally takes the answer.
. **Langkah 1: gambar siapa menunggu siapa.** ‹awready› dan ‹wready› boleh menunggu ‹awvalid› dan ‹wvalid›. ‹bvalid› menunggu sampai alamat dan datanya sudah berpindah. ‹awvalid› dan ‹wvalid› tidak menunggu siapa pun. Jadi tidak ada panah yang kembali, dan gambarnya tidak punya lingkaran. ¦ **Step 1: draw who waits for whom.** ‹awready› and ‹wready› may wait for ‹awvalid› and ‹wvalid›. ‹bvalid› waits until address and data have moved. ‹awvalid› and ‹wvalid› wait for nobody. So no arrow leads back, and the drawing has no circle.
. **Langkah 2: tanpa lingkaran semuanya terjadi.** Yang tidak menunggu siapa pun terjadi lebih dulu. Lalu yang menunggu mereka, dan seterusnya sampai habis. $\blacksquare$ ¦ **Step 2: without a circle everything happens.** Those that wait for nobody happen first. Then those that wait for them, and so on until the end. $\blacksquare$
. **Batas berlakunya:** ini tentang satu master dan satu slave. Dengan beberapa slave ada jebakan lain, dan itu tantangan yang kedua. ¦ **Where it stops:** this is about one master and one slave. With several slaves there is another trap, and that is the second challenge.
}
. Kode berikut berisi dua percobaan. Yang pertama membaca dari sebuah memori yang lambat, dengan banyaknya permintaan sekaligus yang berbeda. Yang kedua menulis dengan dua master: satu yang mengikuti aturannya, dan satu yang menunggu ‹awready› dulu. ¦ The next code contains two experiments. The first reads from a slow memory, with different numbers of requests at once. The second writes with two masters: one that follows the rule, and one that waits for ‹awready› first.
$ soc/axi.sv
> axi
{= **Siapa yang salah?** Slave di kode itu hanya menerima sebuah alamat kalau datanya juga sudah ada. Master yang “sopan” menunggu ‹awready› dulu, dan tidak pernah menyelesaikan satu penulisan pun. Siapa yang melanggar aturannya? ¦ **Who is wrong?** The slave in that code accepts an address only if the data are there too. The “polite” master waits for ‹awready› first, and never completes a single write. Who breaks the rule?
. **Masternya.** ‹ready› dari slave boleh menunggu ‹valid›. Tetapi ‹wvalid› dari master menunggu sebuah ‹ready›, dan itu dilarang. ¦ **The master.** The ‹ready› of the slave may wait for ‹valid›. But the ‹wvalid› of the master waits for a ‹ready›, and that is forbidden.
. **Yang berbahaya.** Dengan slave yang lain master ini akan bekerja dengan baik. Bug-nya baru muncul kalau seseorang memakai bloknya di chip lain. ¦ **The danger.** With another slave this master would work well. The bug appears only when someone uses the block on another chip.
}
# Permintaan yang berjalan bersamaan ¦ Requests under way at once
. Memorinya di percobaan itu memerlukan 20 clock sebelum ia menjawab. Kalau masternya menunggu setiap jawaban sebelum meminta lagi, bus-nya hampir selalu kosong. Lebih baik ia mengirim beberapa permintaan sebelum yang pertama dijawab. ¦ The memory in that experiment takes 20 clocks before it answers. If the master waits for every answer before asking again, the bus is almost always empty. It is better to send several requests before the first is answered.
{! **Bagian dari bus yang terpakai.** Setiap permintaan meminta $L$ kata. Dari permintaannya sampai kata terakhirnya berlalu $R$ clock. Masternya membiarkan paling banyak $N$ permintaan belum selesai. Maka bus datanya terpakai selama bagian $\min\left(1,\frac{NL}R\right)$ dari waktunya. ¦ **The share of the bus in use.** Every request asks for $L$ words. From the request to its last word pass $R$ clocks. The master allows at most $N$ unfinished requests. Then the data bus is in use for the share $\min\left(1,\frac{NL}R\right)$ of the time.
. **Asumsi:** memorinya menerima sebuah permintaan di setiap clock, dan masternya selalu punya permintaan berikutnya. ¦ **Assumptions:** the memory accepts a request at every clock, and the master always has a next one.
. **Langkah 1: kalau bus-nya belum penuh.** Setiap dari $N$ tempat dipakai selama $R$ clock, dan lalu langsung diisi lagi. Setiap kali ia memindahkan $L$ kata. Bersama itu $\frac{NL}R$ kata per clock. ¦ **Step 1: if the bus is not full.** Each of the $N$ places is used for $R$ clocks, and then filled again at once. Each time it moves $L$ words. Together that is $\frac{NL}R$ words per clock.
. **Langkah 2: kalau penuh.** Bus-nya memindahkan paling banyak satu kata per clock. Permintaan yang lebih banyak hanya mengantre. $\blacksquare$ ¦ **Step 2: if it is full.** The bus moves at most one word per clock. More requests only queue up. $\blacksquare$
. **Artinya.** Untuk bus yang penuh diperlukan $N\ge\frac RL$. Itu [hukum Little](#/chips/lessons/sk-spek) lagi: yang ada di jalan $=$ laju $\times$ latensi. Hasil kali ini menentukan besar dari penyangga di mana-mana, dari chip sampai internet. ¦ **What it means.** For a full bus we need $N\ge\frac RL$. That is [Little's law](#/chips/lessons/sk-spek) again: what is under way $=$ rate $\times$ latency. This product sets the size of buffers everywhere, from chips to the internet.
}
{= **Dua contoh.** Bandingkan dulu dengan keluaran itu. Hitung lalu $N$ untuk sebuah DRAM dengan 16 GB/s, latensi 100 ns, dan burst dengan 64 byte. ¦ **Two examples.** First compare with that output. Then compute $N$ for a DRAM with 16 GB/s, a latency of 100 ns, and bursts of 64 bytes.
. **Keluarannya.** $L=4$. $R=20+1+4=25$: 20 di memorinya, 1 untuk mendaftarkannya, dan 4 kata. Jadi $\frac4{25}=16\,\%$ untuk $N=1$, 64 % untuk $N=4$, 96 % untuk $N=6$, dan penuh untuk $N=8$. ¦ **The output.** $L=4$. $R=20+1+4=25$: 20 in the memory, 1 to register it, and 4 words. So $\frac4{25}=16\,\%$ for $N=1$, 64 % for $N=4$, 96 % for $N=6$, and full for $N=8$.
. **DRAM.** Di jalan ada $16\text{ GB/s}\cdot100\text{ ns}=1600$ byte, jadi $\frac{1600}{64}=25$ permintaan. ¦ **The DRAM.** Under way are $16\text{ GB/s}\cdot100\text{ ns}=1600$ bytes, so $\frac{1600}{64}=25$ requests.
. **Artinya.** Sebuah prosesor yang menunggu satu per satu hanya mendapat 0.64 GB/s dari memori 16 GB/s itu. ¦ **What it means.** A processor that waits one by one gets only 0.64 GB/s out of that 16 GB/s memory.
}
& sk-tumpuk Bagian bus yang terpakai terhadap banyaknya permintaan yang bertumpuk, burst 4 kata. Penggeser: waktu bolak-balik (clock). ¦ The share of the bus in use against the number of requests under way, bursts of 4 words. Slider: round trip (clocks).
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Lima kanal ¦ Five channels | AR dan R untuk membaca, AW, W, dan B untuk menulis ¦ AR and R for reading, AW, W and B for writing |
| Aturannya ¦ The rule | ‹valid› tidak menunggu ‹ready› ¦ ‹valid› does not wait for ‹ready› |
| Bus yang terpakai ¦ Bus in use | $\min\left(1,\frac{NL}R\right)$ |
| Selesai ditulis ¦ Written | Baru setelah jawaban B ¦ Only after the B answer |
# Tantangan ¦ Challenges
{ **Batas 4 KB.** Sebuah burst di AXI tidak boleh melewati kelipatan dari 4096 byte. Bus-nya punya 64 bit, dan sebuah burst paling panjang 256 kata. Berapa burst yang paling sedikit untuk memindahkan 10 000 byte mulai dari alamat 3000? Kenapa ada aturan itu? ¦ **The 4 KB boundary.** A burst in AXI must not cross a multiple of 4096 bytes. The bus has 64 bits, and a burst has at most 256 words. How many bursts are needed at least to move 10,000 bytes starting at address 3000? Why does that rule exist?
. **Langkah 1: potong di batasnya.** Alamatnya 3000 sampai 12 999. Batasnya di 4096, 8192, dan 12 288. Jadi ada potongan dengan 1096, 4096, 4096, dan 712 byte. ¦ **Step 1: cut at the boundaries.** The addresses are 3000 to 12,999. The boundaries are at 4096, 8192 and 12,288. So there are pieces of 1096, 4096, 4096 and 712 bytes.
. **Langkah 2: burst per potongan.** Sebuah burst paling besar $256\cdot8=2048$ byte. Jadi $1+2+2+1=6$. ¦ **Step 2: bursts per piece.** A burst is at most $256\cdot8=2048$ bytes. So $1+2+2+1=6$.
. **Langkah 3: kenapa.** Slave-nya dipilih hanya dari alamat yang **pertama**. Kalau setiap slave menempati kelipatan dari 4 KB, sebuah burst pasti tinggal di satu slave. $\blacksquare$ ¦ **Step 3: why.** The slave is chosen only from the **first** address. If every slave occupies multiples of 4 KB, a burst surely stays within one slave. $\blacksquare$
}
{ **Macet di antara dua slave.** Ada dua master dan dua slave. Jawaban dengan ID yang sama harus kembali berurutan. Master 1 meminta dari slave A dan lalu dari B. Master 2 meminta dari B dan lalu dari A. Setiap master hanya memakai satu ID. A mengerjakan permintaan dari master 2 dulu, dan B yang dari master 1 dulu. Tunjukkan bahwa ini macet. Buktikan lalu bahwa aturan “satu ID hanya punya permintaan di satu slave pada satu waktu” mencegahnya. ¦ **Deadlock between two slaves.** There are two masters and two slaves. Answers with the same ID must return in order. Master 1 asks slave A and then B. Master 2 asks B and then A. Each master uses only one ID. A serves the request of master 2 first, and B that of master 1 first. Show that this locks up. Then prove that the rule “an ID has requests at only one slave at a time” prevents it.
. **Langkah 1: macetnya.** A memegang sebuah jawaban untuk master 2, tetapi master itu harus menerima dari B dulu. B memegang sebuah jawaban untuk master 1, yang harus menerima dari A dulu. Keduanya menahan jalur datanya. Itu sebuah lingkaran. ¦ **Step 1: the deadlock.** A holds an answer for master 2, but that master must hear from B first. B holds an answer for master 1, which must hear from A first. Both keep their data path occupied. That is a circle.
. **Langkah 2: dengan aturannya.** Sekarang sebuah jawaban tidak pernah menunggu jawaban dari slave yang **lain**. Dan satu slave menjawab ID yang sama dalam urutan permintaannya. Jadi jawaban yang terdepan di setiap slave selalu boleh diterima. $\blacksquare$ ¦ **Step 2: with the rule.** Now an answer never waits for an answer from **another** slave. And one slave answers equal IDs in the order of the requests. So the front answer of every slave may always be accepted. $\blacksquare$
}
{ **Membaca apa yang baru ditulis.** Sebuah master menulis ke alamat $X$, dan lalu membaca dari $X$. AW dan AR adalah dua kanal yang terpisah. Kapan ia pasti membaca nilai yang baru? Bagaimana ia bisa menghindari menunggu terlalu sering? ¦ **Reading what was just written.** A master writes to address $X$, and then reads from $X$. AW and AR are two separate channels. When is it sure to read the new value? How can it avoid waiting too often?
. **Kapan pasti.** Hanya kalau ia mengirim permintaan bacanya **setelah** ia menerima jawaban B. Sebelum itu tidak ada urutan di antara kanal baca dan tulis, dan AR boleh mendahului. ¦ **When it is sure.** Only if it sends the read request **after** it has received the B answer. Before that there is no order between the read and write channels, and AR may overtake.
. **Lebih jarang menunggu.** Menunggu B setiap kali memakan $R$ clock. Jadi masternya menyimpan alamat-alamat yang sedang ditulis, dan hanya menunggu kalau alamat yang ingin dibacanya ada di sana. $\blacksquare$ ¦ **Waiting less often.** Waiting for B every time costs $R$ clocks. So the master keeps the addresses that are being written, and waits only if the address it wants to read is among them. $\blacksquare$
}
? Mana yang **dilarang** di AXI? ¦ Which of these is **forbidden** in AXI?
+ Sebuah master menunggu ‹arready› sebelum menaikkan ‹arvalid› ¦ A master waits for ‹arready› before raising ‹arvalid›
- Sebuah slave menunggu ‹arvalid› sebelum menaikkan ‹arready› ¦ A slave waits for ‹arvalid› before raising ‹arready›
- ‹arready› naik sebelum ‹arvalid› ¦ ‹arready› rises before ‹arvalid›
- ‹arready› naik dan turun selama ‹arvalid› adalah 0 ¦ ‹arready› rises and falls while ‹arvalid› is 0
^ ‹valid› tidak boleh menunggu ‹ready›. Sebaliknya boleh. ¦ ‹valid› must not wait for ‹ready›. The other way round is allowed.
? Perjalanan bolak-baliknya 64 clock, dan setiap burst punya 16 kata. Berapa permintaan sekaligus yang diperlukan untuk bus yang penuh? ¦ The round trip takes 64 clocks, and every burst has 16 words. How many requests at once are needed for a full bus?
+ 4
- 1
- 16
- 64
^ $N\ge\frac RL=\frac{64}{16}$. ¦ $N\ge\frac RL=\frac{64}{16}=4$.
? Kenapa AW dan W adalah dua kanal yang terpisah? ¦ Why are AW and W two separate channels?
+ Supaya alamat berikutnya bisa dikirim selama datanya masih mengalir ¦ So that the next address can be sent while data are still flowing
- Supaya diperlukan lebih sedikit kawat ¦ So that fewer wires are needed
- Supaya alamatnya bisa lebih lebar ¦ So that addresses can be wider
- Karena mereka memakai clock yang berbeda ¦ Because they use different clocks
^ Itu yang membuat beberapa permintaan bisa berjalan bersamaan. ¦ That is what lets several requests be under way at once.
? Sebuah burst mulai di alamat 0x0FC0, dan bus-nya punya 8 byte. Berapa kata yang paling banyak boleh dimilikinya? ¦ A burst starts at address 0x0FC0, and the bus has 8 bytes. How many words may it have at most?
+ 8
- 256
- 16
- 64
^ Sampai batas di 0x1000 tersisa 64 byte. ¦ Up to the boundary at 0x1000 there are 64 bytes left.
? Latensi dari memorinya menjadi dua kali lebih lama. $N$ tetap, dan bus-nya belum penuh. Apa yang terjadi dengan laju bacanya? ¦ The latency of the memory doubles. $N$ stays the same, and the bus was not full. What happens to the read rate?
+ Ia menjadi kira-kira separuh ¦ It becomes about half
- Ia tetap sama ¦ It stays the same
- Ia menjadi dua kali lipat ¦ It doubles
- Ia menjadi nol ¦ It becomes zero
^ Lajunya $\frac{NL}R$, dan $R$ menjadi dua kali lebih besar. ¦ The rate is $\frac{NL}R$, and $R$ becomes twice as large.
? Kapan sebuah penulisan dianggap selesai? ¦ When does a write count as done?
+ Saat jawaban B diterima ¦ When the B answer is received
- Saat ‹awready› naik ¦ When ‹awready› rises
- Saat kata yang terakhir dikirim ¦ When the last word is sent
- Satu clock setelah kata yang pertama ¦ One clock after the first word
^ Sebelum itu datanya mungkin masih di jalan. ¦ Before that the data may still be on their way.
`),

lesson('sk-jaringan', 'sk-susun', 'Jaringan di dalam chip ¦ Networks on a chip', 'Bab ini menjelaskan jaringan dari perute yang menghubungkan banyak blok, membuktikan kapan jaringan itu tidak pernah macet total, dan menghitung berapa banyak yang bisa lewat. ¦ This chapter explains the network of routers that connects many blocks, proves when such a network can never lock up completely, and computes how much can pass through it.', String.raw`
. Sebuah bus memindahkan satu data per clock, berapa pun banyaknya blok yang terhubung padanya. Untuk empat blok itu cukup. Untuk 64 blok setiap blok hanya mendapat giliran sekali dalam 64 clock. Diperlukan banyak jalan, dan bukan hanya satu. ¦ A bus moves one item per clock, however many blocks are connected to it. For four blocks that is enough. For 64 blocks every block gets a turn only once in 64 clocks. We need many roads, and not only one.
: Mesh ¦ Mesh :: Blok-blok yang disusun dalam baris dan kolom. Setiap blok punya sebuah **perute** yang terhubung ke tetangganya di atas, bawah, kiri, dan kanan. ¦ Blocks arranged in rows and columns. Every block has a **router** that is connected to its neighbours above, below, left and right.
: Paket ¦ Packet :: Sepotong data dengan alamat tujuannya. Ia melompat dari perute ke perute. ¦ A piece of data with the address of its destination. It hops from router to router.
: Rute XY ¦ XY routing :: Aturan bahwa sebuah paket berjalan mendatar dulu sampai ke kolom yang benar, dan baru lalu tegak. ¦ The rule that a packet first travels horizontally to the right column, and only then vertically.
@ sk-mesh Mesh 3 × 3 dan jalur XY dari kiri atas ke kanan bawah: mendatar dulu, lalu tegak. ¦ A 3 × 3 mesh and the XY route from top left to bottom right: across first, then down.
# Macet total ¦ Deadlock
. Setiap perute punya penyangga yang kecil, dan tidak ada paket yang boleh dibuang. Jadi sebuah paket hanya bisa maju kalau ada tempat di depannya. ¦ Every router has small buffers, and no packet may be thrown away. So a packet can move only if there is room ahead of it.
. Bayangkan sebuah bundaran yang penuh, di mana setiap mobil menunggu yang di depannya. Tidak ada yang bisa bergerak, dan itu tidak akan pernah selesai sendiri. Di sebuah jaringan yang berbentuk cincin hal yang sama bisa terjadi. ¦ Imagine a full roundabout in which every car waits for the one in front. Nobody can move, and that will never end by itself. In a network shaped like a ring the same can happen.
. Obatnya adalah sebuah **urutan**. Kalau semua paket selalu “naik”, tidak mungkin ada lingkaran. ¦ The cure is an **order**. If all packets always go “up”, there can be no circle.
{! **Nomor yang selalu naik.** Beri setiap jalur, yaitu sebuah perute bersama sebuah arah, sebuah nomor. Kalau setiap paket selalu pindah ke jalur dengan nomor yang **lebih besar**, jaringannya tidak pernah macet total. ¦ **Numbers that always rise.** Give every link, which is a router together with a direction, a number. If every packet always moves to a link with a **larger** number, the network never deadlocks.
. **Asumsi:** paket yang sampai di tujuannya selalu diambil. ¦ **Assumption:** packets that arrive at their destination are always taken out.
. **Langkah 1: misalkan ia macet.** Ada paket yang menunggu, dan tidak satu pun bisa maju. Lihat jalur berisi dengan nomor yang **terbesar**, dan paket yang terdepan di sana. ¦ **Step 1: suppose it is stuck.** There are packets waiting, and none can move. Look at the occupied link with the **largest** number, and the packet at its front.
. **Langkah 2: paket itu bisa maju.** Kalau ia sudah sampai, ia diambil. Kalau tidak, ia ingin ke jalur dengan nomor yang lebih besar lagi. Jalur itu kosong, karena kita mengambil yang terbesar. Jadi ia bisa maju, dan itu sebuah kontradiksi. $\blacksquare$ ¦ **Step 2: that packet can move.** If it has arrived, it is taken out. If not, it wants to go to a link with a still larger number. That link is empty, because we took the largest. So it can move, and that is a contradiction. $\blacksquare$
}
{! **Rute XY tidak pernah macet.** Di sebuah mesh $k\times k$ rute XY tidak pernah macet total. ¦ **XY routing never deadlocks.** On a $k\times k$ mesh XY routing never deadlocks.
. **Asumsi:** seperti tadi, dan setiap paket mengambil jalan yang terpendek. Kolomnya $x$ dan barisnya $y$, keduanya dari 0 sampai $k-1$. ¦ **Assumptions:** as before, and every packet takes its shortest way. The column is $x$ and the row is $y$, both from 0 to $k-1$.
. **Langkah 1: beri nomor.** ¦ **Step 1: give numbers.** They are chosen like this:
| Jalur keluar dari $(x,y)$ ¦ Link out of $(x,y)$ | Nomor ¦ Number |
| Ke timur ($x$ bertambah) ¦ East ($x$ grows) | $x$ |
| Ke barat ¦ West | $k-x$ |
| Ke utara ($y$ bertambah) ¦ North ($y$ grows) | $k+y$ |
| Ke selatan ¦ South | $2k-y$ |
. **Langkah 2: mendatar.** Ke timur $x$ bertambah di setiap lompatan, dan ke barat $k-x$ bertambah. Sebuah paket tidak pernah berbalik. ¦ **Step 2: horizontally.** Going east $x$ grows at every hop, and going west $k-x$ grows. A packet never turns back.
. **Langkah 3: belokannya.** Jalur ke timur punya nomor paling besar $k-1$. Jalur ke barat dimulai di $x\ge1$, jadi nomornya juga paling besar $k-1$. Semua nomor tegak paling sedikit $k$. Jadi berbelok juga naik. ¦ **Step 3: the turn.** Eastward links have numbers of at most $k-1$. Westward links start at $x\ge1$, so their numbers are at most $k-1$ too. All vertical numbers are at least $k$. So turning goes up as well.
. **Langkah 4: tegak.** Di sana sama seperti di Langkah 2. Sekarang pakai bukti sebelumnya. $\blacksquare$ ¦ **Step 4: vertically.** There it is as in Step 2. Now use the previous proof. $\blacksquare$
. **Batas berlakunya:** kalau sebagian dari paketnya berjalan tegak dulu, empat paket di empat sudut dari sebuah persegi bisa saling menunggu. ¦ **Where it stops:** if some of the packets travel vertically first, four packets on the four corners of a square can wait for each other.
}
. Program berikut mencoba ketiganya: sebuah cincin, sebuah mesh dengan rute XY, dan sebuah mesh di mana separuh dari paketnya berjalan tegak dulu. **Beban** adalah peluang bahwa sebuah blok mengirim sebuah paket baru di satu clock. ¦ The next program tries all three: a ring, a mesh with XY routing, and a mesh in which half of the packets travel vertically first. The **load** is the probability that a block sends a new packet in one clock.
$ soc/noc.py
> noc
. Cincin dan mesh yang bercampur keduanya macet setelah beberapa clock. Mesh dengan rute XY tidak pernah macet, tetapi di atas beban 0.37 paketnya menumpuk. ¦ The ring and the mixed mesh both lock up after some clocks. The mesh with XY routing never does, but above a load of 0.37 its packets pile up.
# Seberapa banyak yang bisa lewat ¦ How much can pass
{= **Tunda di beban yang rendah.** Di beban 0.05 tunda rata-ratanya 5.4 clock. Ramalkan itu dari ukuran mesh-nya. ¦ **The delay at low load.** At load 0.05 the mean delay is 5.4 clocks. Predict that from the size of the mesh.
. **Satu arah.** Jarak rata-rata di antara dua titik acak di sebuah garis dengan $k$ titik adalah $\frac{k^2-1}{3k}$. ¦ **One direction.** The mean distance between two random points on a line of $k$ points is $\frac{k^2-1}{3k}$.
. **Dua arah.** $2\cdot\frac{63}{24}=5.25$ lompatan untuk $k=8$. Sisanya, 0.15, adalah waktu untuk mengantre. ¦ **Two directions.** $2\cdot\frac{63}{24}=5.25$ hops for $k=8$. The remaining 0.15 is time spent queueing.
}
{= **Beban yang terbesar.** Berapa beban $\lambda$ yang paling besar yang mungkin untuk tujuan yang acak? Kenapa yang tercapai hanya 0.37? ¦ **The largest load.** What is the largest possible load $\lambda$ for random destinations? Why is only 0.37 reached?
. **Potong mesh-nya di tengah.** Di setiap belahan ada $\frac{k^2}2$ blok. Separuh dari paketnya harus menyeberang ke belahan lain: $\frac{\lambda k^2}4$ per clock. ¦ **Cut the mesh in the middle.** Each half has $\frac{k^2}2$ blocks. Half of their packets must cross to the other half: $\frac{\lambda k^2}4$ per clock.
. **Yang tersedia.** Hanya ada $k$ jalur per arah melewati potongan itu. Jadi $\lambda\le\frac4k=0.5$ untuk $k=8$. ¦ **What is available.** Only $k$ links per direction cross that cut. So $\lambda\le\frac4k=0.5$ for $k=8$.
. **Kenapa 0.37.** Setiap penyangga hanya punya satu paket yang terdepan. Kalau yang itu menunggu ke utara, paket di belakangnya yang ingin ke timur ikut menunggu. Dengan penyangga yang terpisah untuk setiap arah kita bisa mendekati 0.5. ¦ **Why 0.37.** Every buffer has only one packet at its front. If that one waits to go north, the packet behind it that wants to go east waits as well. With separate buffers for every direction we can come close to 0.5.
}
& sk-muat Paket per clock yang diterima seluruh jaringan terhadap sisi $k$: batas mesh untuk tujuan acak, dan satu bus. Penggeser: beban per blok. ¦ Packets per clock accepted by the whole network against the side $k$: the mesh limit for random destinations, and a single bus. Slider: the load per block.
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Bebas dari macet ¦ Free of deadlock | Nomor jalurnya selalu naik ¦ The link numbers always rise |
| Rute XY ¦ XY routing | Mendatar dulu, lalu tegak ¦ Horizontally first, then vertically |
| Jarak rata-rata ¦ Mean distance | $\frac{2(k^2-1)}{3k}$ |
| Batas dari beban ¦ Limit of the load | $\frac4k$ per blok ¦ $\frac4k$ per block |
# Tantangan ¦ Challenges
{ **Sebuah cincin yang aman.** Sebuah cincin dengan $n$ perute macet di simulasi tadi setelah belasan clock. Beri setiap jalur **dua** penyangga, 0 dan 1. Sebuah paket mulai di penyangga 0. Saat ia melewati jalur dari perute $n-1$ ke perute 0, ia pindah ke penyangga 1. Buktikan bahwa ini tidak pernah macet. ¦ **A safe ring.** A ring of $n$ routers locked up in that simulation after some dozen clocks. Give every link **two** buffers, 0 and 1. A packet starts in buffer 0. When it crosses the link from router $n-1$ to router 0, it changes to buffer 1. Prove that this never deadlocks.
. **Langkah 1: beri nomor.** Penyangga $v$ di jalur yang keluar dari perute $i$ mendapat nomor $vn+i$. Sebuah lompatan yang biasa menambah $i$ dengan satu. ¦ **Step 1: give numbers.** Buffer $v$ on the link out of router $i$ gets the number $vn+i$. An ordinary hop raises $i$ by one.
. **Langkah 2: di sambungannya.** Dari perute $n-1$ ke 0 nomornya berubah dari $n-1$ ke $n+0$. Itu juga naik. Tidak ada paket yang melewati sambungan itu dua kali, karena jaraknya kurang dari $n$. Sekarang pakai bukti yang pertama. $\blacksquare$ ¦ **Step 2: at the seam.** From router $n-1$ to 0 the number changes from $n-1$ to $n+0$. That rises as well. No packet passes the seam twice, because its distance is less than $n$. Now use the first proof. $\blacksquare$
. **Namanya.** Penyangga seperti itu disebut **virtual channel**. ¦ **Their name.** Such buffers are called **virtual channels**.
}
{ **Satu memori untuk semua.** Semua 64 blok di sebuah mesh 8×8 mengirim ke **satu** pengendali memori, yang menerima satu paket per clock. Berapa beban terbesar per blok? Berapa dengan 4 pengendali di sudut-sudutnya, kalau alamatnya dibagi secara acak? ¦ **One memory for all.** All 64 blocks of an 8×8 mesh send to **one** memory controller, which accepts one packet per clock. What is the largest load per block? What is it with 4 controllers in the corners, if the addresses are divided at random?
. **Langkah 1: satu pengendali.** $64\lambda\le1$, jadi $\lambda\le\frac1{64}=0.0156$. Itu lebih dari tiga puluh kali di bawah batas dari mesh-nya. ¦ **Step 1: one controller.** $64\lambda\le1$, so $\lambda\le\frac1{64}=0.0156$. That is more than thirty times below the limit of the mesh.
. **Langkah 2: empat.** $\lambda\le\frac4{64}=0.0625$. Ke sebuah sudut ada dua jalur yang masuk, jadi pengendalinya tetap yang menjadi batas. $\blacksquare$ ¦ **Step 2: four.** $\lambda\le\frac4{64}=0.0625$. Two links lead into a corner, so the controller is still the limit. $\blacksquare$
. **Artinya.** Tujuan yang tersebar merata itu jarang. Rancang untuk tempat yang paling ramai. ¦ **What it means.** Evenly spread destinations are rare. Design for the busiest place.
}
{ **Torus.** Sambungkan juga pinggir kiri dari mesh-nya ke yang kanan, dan yang atas ke yang bawah. Bentuk ini disebut **torus**. Buktikan bahwa untuk $k$ genap jarak rata-ratanya $\frac k2$, dan batas bebannya dua kali lipat. Kenapa chip sering tetap memakai mesh? ¦ **The torus.** Also connect the left edge of the mesh to the right, and the top to the bottom. This shape is called a **torus**. Prove that for even $k$ the mean distance is $\frac k2$, and that the limit of the load doubles. Why do chips often still use a mesh?
. **Langkah 1: jarak di satu arah.** Di sebuah cincin dengan $k$ perute setiap jarak dari 1 sampai $\frac k2-1$ muncul dua kali, dan 0 dan $\frac k2$ sekali: ¦ **Step 1: the distance in one direction.** On a ring of $k$ routers every distance from 1 to $\frac k2-1$ occurs twice, and 0 and $\frac k2$ once:
= \frac1k\Big(2\sum_{d=1}^{k/2-1}d+\frac k2\Big)=\frac k4
. Untuk dua arah itu $\frac k2$. ¦ For two directions that is $\frac k2$.
. **Langkah 2: bebannya.** Potongan di tengah sekarang dilewati oleh $2k$ jalur per arah, karena cincinnya terpotong di dua tempat. Jadi $\lambda\le\frac8k$. ¦ **Step 2: the load.** The middle cut is now crossed by $2k$ links per direction, because the rings are cut in two places. So $\lambda\le\frac8k$.
. **Langkah 3: harganya.** Sambungannya sepanjang seluruh chip. Dan cincinnya memerlukan dua penyangga per jalur, seperti di tantangan yang pertama. $\blacksquare$ ¦ **Step 3: the price.** The connections run across the whole chip. And the rings need two buffers per link, as in the first challenge. $\blacksquare$
}
? Sebuah paket pergi dengan rute XY dari $(1,5)$ ke $(4,2)$. Ke mana lompatannya yang pertama? ¦ A packet goes by XY routing from $(1,5)$ to $(4,2)$. Where does its first hop go?
+ Ke timur ¦ East
- Ke selatan ¦ South
- Ke utara ¦ North
- Ke barat ¦ West
^ $x$ dikerjakan dulu, dan $4>1$. ¦ $x$ is done first, and $4>1$.
? Berapa batas dari beban per blok di sebuah mesh 16×16 dengan tujuan yang acak? ¦ What is the limit of the load per block on a 16×16 mesh with random destinations?
+ 0.25
- 0.5
- 0.0625
- 1
^ $\frac4k=\frac4{16}$. ¦ $\frac4k=\frac4{16}=0.25$.
? Sebuah cincin bisa macet. Penyangganya diperbesar dari 4 ke 400. Apa akibatnya? ¦ A ring can deadlock. Its buffers are enlarged from 4 to 400. What is the effect?
+ Macetnya lebih jarang, tetapi tetap mungkin ¦ Deadlock becomes rarer, but stays possible
- Macetnya tidak mungkin lagi ¦ Deadlock becomes impossible
- Tidak ada yang berubah ¦ Nothing changes
- Macetnya lebih sering ¦ Deadlock becomes more frequent
^ Lingkarannya masih ada. Bug seperti itu yang lolos sampai ke silikon. ¦ The circle is still there. That is the kind of bug that slips through to silicon.
? Berapa jarak rata-rata di antara dua blok acak di sebuah mesh 4×4? ¦ What is the mean distance between two random blocks on a 4×4 mesh?
+ 2.5
- 4
- 1.25
- 3
^ $\frac{2(k^2-1)}{3k}=\frac{2\cdot15}{12}$. ¦ $\frac{2(k^2-1)}{3k}=\frac{2\cdot15}{12}=2.5$.
? Kenapa berbahaya kalau sebagian paket berjalan mendatar dulu dan sebagian tegak dulu? ¦ Why is it dangerous if some packets travel horizontally first and some vertically first?
+ Jalur yang saling menunggu bisa membentuk sebuah persegi ¦ Links waiting for each other can form a square
- Jaraknya menjadi lebih panjang ¦ The distances become longer
- Paketnya bisa tertukar ¦ Packets may get mixed up
- Itu memerlukan lebih banyak kawat ¦ It needs more wires
^ Sebuah penomoran yang selalu naik lalu tidak mungkin lagi. ¦ A numbering that always rises is then no longer possible.
? 100 blok berbagi satu bus, dan masing-masing mengirim 0.05 data per clock. Apakah itu muat? ¦ 100 blocks share one bus, and each sends 0.05 items per clock. Does that fit?
+ Tidak, karena itu 5 data per clock ¦ No, because that is 5 items per clock
- Ya, dan bus-nya tepat penuh ¦ Yes, and the bus is exactly full
- Ya, dan bus-nya setengah penuh ¦ Yes, and the bus is half full
- Itu bergantung pada jarak di antara mereka ¦ That depends on the distances between them
^ Sebuah bus memindahkan satu data per clock. ¦ A bus moves one item per clock.
`),

lesson('sk-letak', 'sk-susun', 'Penempatan dan perutean ¦ Placement and routing', 'Bab ini menjelaskan bagaimana sebuah alat memberi tempat untuk sejuta sel: cara menaksir panjang dari kawatnya, penempatan dengan pegas, dan penempatan dengan suhu. ¦ This chapter explains how a tool finds places for a million cells: how to estimate the length of the wires, placement with springs, and placement with temperature.', String.raw`
. Setelah [sintesis](#/chips/lessons/sk-petakan) kita punya sebuah daftar dari sel dan kawat di antaranya. Tetapi daftar itu tidak mengatakan di mana setiap sel ada di atas silikon. Penempatan yang buruk memberi kawat yang panjang. Kawat yang panjang itu [lambat](#/chips/lessons/sk-kabel), memakan daya, dan mungkin tidak muat. ¦ After [synthesis](#/chips/lessons/sk-petakan) we have a list of cells and of the wires between them. But that list does not say where every cell lies on the silicon. A bad placement gives long wires. Long wires are [slow](#/chips/lessons/sk-kabel), take power, and may not fit.
. Untuk sejuta sel di sejuta tempat ada kira-kira $10^{5\,565\,708}$ cara. Tidak ada komputer yang bisa mencoba semuanya. Bab ini tentang dua gagasan yang tetap menemukan jawaban yang bagus. ¦ For a million cells on a million places there are about $10^{5\,565\,708}$ ways. No computer can try them all. This chapter is about two ideas that nevertheless find good answers.
: Penempatan ¦ Placement :: Memilih sebuah tempat untuk setiap sel. ¦ Choosing a place for every cell.
: Perutean ¦ Routing :: Menggambar kawatnya di lapisan-lapisan logam setelah selnya ditempatkan. ¦ Drawing the wires in the metal layers after the cells have been placed.
: Jaring ¦ Net :: Satu sinyal bersama semua **pin** (kaki dari sel) yang dihubungkannya. ¦ One signal together with all the **pins** (terminals of cells) that it connects.
# Menaksir panjang kawat ¦ Estimating wire length
. Selama penempatan kawatnya belum digambar. Jadi kita memerlukan sebuah taksiran yang cepat untuk panjangnya. ¦ During placement the wires have not been drawn yet. So we need a quick estimate of their length.
: HPWL ¦ HPWL :: Separuh dari keliling kotak terkecil yang memuat semua pin dari sebuah jaring: $(x_{max}-x_{min})+(y_{max}-y_{min})$. Singkatan dari half-perimeter wire length. ¦ Half the perimeter of the smallest box that contains all pins of a net: $(x_{max}-x_{min})+(y_{max}-y_{min})$. Short for half-perimeter wire length.
{! **HPWL adalah batas bawah.** Sebuah kawat yang berjalan mendatar dan tegak tidak pernah lebih pendek dari HPWL. Untuk jaring dengan 2 atau 3 pin HPWL **tepat** bisa dicapai. ¦ **HPWL is a lower bound.** A wire that runs horizontally and vertically is never shorter than HPWL. For nets of 2 or 3 pins HPWL can be reached **exactly**.
. **Asumsi:** kawatnya boleh bercabang di mana saja. ¦ **Assumption:** the wire may branch anywhere.
. **Langkah 1: tidak bisa lebih pendek.** Kawatnya tersambung. Jadi ia harus melewati setiap garis tegak di antara $x_{min}$ dan $x_{max}$ paling sedikit sekali. Karena itu bagian mendatarnya bersama paling sedikit $x_{max}-x_{min}$. Untuk bagian tegaknya sama. ¦ **Step 1: it cannot be shorter.** The wire is connected. So it must cross every vertical line between $x_{min}$ and $x_{max}$ at least once. That is why its horizontal parts together are at least $x_{max}-x_{min}$. For the vertical parts it is the same.
. **Langkah 2: tiga pin.** Ambil titik dengan $x$ yang di tengah dan $y$ yang di tengah dari ketiga pin. Hubungkan setiap pin ke sana. Jarak mendatarnya bersama $x_{max}-x_{min}$, karena pin yang di tengah menyumbang 0. Untuk yang tegak sama. $\blacksquare$ ¦ **Step 2: three pins.** Take the point with the middle $x$ and the middle $y$ of the three pins. Connect every pin to it. Their horizontal distances add up to $x_{max}-x_{min}$, because the middle pin contributes 0. For the vertical ones it is the same. $\blacksquare$
. **Batas berlakunya:** empat pin di sudut-sudut dari sebuah persegi dengan sisi 1 memerlukan kawat sepanjang 3, sedangkan HPWL-nya 2. Untuk jaring dengan banyak pin selisihnya tumbuh seperti $\sqrt{\text{pin}}$. ¦ **Where it stops:** four pins on the corners of a square with side 1 need a wire of length 3, while its HPWL is 2. For nets with many pins the gap grows like $\sqrt{\text{pins}}$.
}
# Gagasan pertama: pegas ¦ The first idea: springs
. Bayangkan bahwa setiap kawat adalah sebuah pegas yang menarik kedua selnya. Pin di pinggir chip-nya kita paku. Lalu kita lepaskan semuanya, dan menunggu sampai diam. Sel yang banyak terhubung akan berakhir berdekatan. ¦ Imagine that every wire is a spring that pulls its two cells together. The pins at the edge of the chip we nail down. Then we let go, and wait until everything is at rest. Cells with many connections will end up close together.
{! **Hanya ada satu keadaan diam.** Setiap kawat dengan dua ujung punya energi $(x_a-x_b)^2$, dan beberapa sel dipaku. Maka ada tepat **satu** penempatan dengan energi terkecil. Di sana setiap sel yang bebas ada di rata-rata dari tetangganya. ¦ **There is only one state of rest.** Every wire with two ends has the energy $(x_a-x_b)^2$, and some cells are nailed. Then there is exactly **one** placement of least energy. In it every free cell lies at the mean of its neighbours.
. **Asumsi:** setiap sel terhubung, mungkin lewat sel lain, dengan sebuah sel yang dipaku. ¦ **Assumption:** every cell is connected, perhaps through other cells, to a nailed one.
. **Langkah 1: rata-rata dari tetangganya.** Energinya adalah jumlah dari kuadrat. Di tempat yang terkecil turunannya nol. Untuk sel $i$ itu berarti $\sum_j(x_i-x_j)=0$, dengan $j$ semua tetangganya. Jadi $x_i$ adalah rata-ratanya. ¦ **Step 1: the mean of its neighbours.** The energy is a sum of squares. At its smallest value the derivative is zero. For cell $i$ this means $\sum_j(x_i-x_j)=0$, with $j$ all its neighbours. So $x_i$ is their mean.
. **Langkah 2: tidak ada dua.** Misalkan ada dua jawaban. Selisihnya $d$ juga rata-rata dari tetangganya, dan nol di sel yang dipaku. Ambil sel dengan $d$ yang terbesar. Semua tetangganya harus punya $d$ yang sama besar, dan tetangga mereka juga, sampai ke sebuah sel yang dipaku. Jadi $d=0$ di mana-mana. $\blacksquare$ ¦ **Step 2: there are not two.** Suppose there were two answers. Their difference $d$ is also the mean of its neighbours, and zero at nailed cells. Take the cell with the largest $d$. All its neighbours must have an equally large $d$, and theirs too, up to a nailed cell. So $d=0$ everywhere. $\blacksquare$
. **Artinya.** Ini tepat [rangkaian dari resistor](#/circuits/lessons/kirchhoff): posisinya adalah tegangan, dan setiap kawat sebuah resistor. ¦ **What it means.** This is exactly a [network of resistors](#/circuits/lessons/kirchhoff): positions are voltages, and every wire is a resistor.
. **Batas berlakunya:** pegas tidak tahu bahwa dua sel tidak boleh ada di tempat yang sama. Mereka menumpuk di tengah, dan harus disebar setelahnya. ¦ **Where it stops:** springs do not know that two cells may not share a place. They pile up in the middle, and must be spread out afterwards.
}
# Gagasan kedua: suhu ¦ The second idea: temperature
. Kita juga bisa mulai dari penempatan apa saja, dan berulang kali menukar dua sel yang dipilih secara acak. Kalau kita hanya menerima pertukaran yang memperbaiki, kita segera tersangkut di sebuah **minimum lokal**: setiap pertukaran memperburuk, walaupun ada penempatan yang jauh lebih baik. ¦ We can also start from any placement, and again and again swap two cells chosen at random. If we accept only swaps that improve things, we soon get stuck in a **local minimum**: every swap makes it worse, although there is a far better placement.
: Simulated annealing ¦ Simulated annealing :: Terima setiap pertukaran yang memperbaiki. Terima sebuah pertukaran yang memperburuk sebesar $\Delta$ dengan peluang $e^{-\Delta/T}$. Turunkan “suhu” $T$ pelan-pelan. Namanya datang dari logam yang didinginkan pelan supaya kristalnya bagus. ¦ Accept every swap that improves things. Accept a swap that makes things worse by $\Delta$ with probability $e^{-\Delta/T}$. Slowly lower the “temperature” $T$. The name comes from metal that is cooled slowly so that its crystals are good.
{! **Penempatan yang bagus lebih sering dikunjungi.** Untuk suhu $T$ yang tetap aturan itu akhirnya mengunjungi setiap penempatan $s$ dengan peluang yang sebanding dengan $e^{-C(s)/T}$. $C(s)$ adalah panjang kawatnya. ¦ **Good placements are visited more often.** At a fixed temperature $T$ that rule ends up visiting every placement $s$ with a probability proportional to $e^{-C(s)/T}$. $C(s)$ is its wire length.
. **Asumsi:** setiap pasangan dari sel sama mungkin dipilih. Jadi usul dari $s$ ke $s'$ sama mungkinnya dengan dari $s'$ ke $s$. ¦ **Assumption:** every pair of cells is equally likely to be chosen. So a proposal from $s$ to $s'$ is as likely as one from $s'$ to $s$.
. **Langkah 1: bandingkan kedua arah.** Misalkan $C(s')=C(s)+\Delta$ dengan $\Delta>0$. Dari $s$ ke $s'$ pergi sebanyak $e^{-C(s)/T}\cdot e^{-\Delta/T}$, dan kembali $e^{-C(s')/T}\cdot1$. Kedua bilangan itu sama. ¦ **Step 1: compare the two directions.** Let $C(s')=C(s)+\Delta$ with $\Delta>0$. From $s$ to $s'$ goes the amount $e^{-C(s)/T}\cdot e^{-\Delta/T}$, and back $e^{-C(s')/T}\cdot1$. These two numbers are equal.
. **Langkah 2: jadi sebarannya diam.** Kalau di antara setiap pasangan sama banyak yang pergi dan kembali, sebarannya tidak berubah lagi. Setiap penempatan bisa dicapai dengan pertukaran, dan karena itu tidak ada sebaran diam yang lain. Ini sebuah [rantai Markov](#/math/lessons/pr-markov). $\blacksquare$ ¦ **Step 2: so the distribution is at rest.** If between every pair as much goes as returns, the distribution no longer changes. Every placement can be reached by swaps, and so there is no other distribution at rest. This is a [Markov chain](#/math/lessons/pr-markov). $\blacksquare$
. **Artinya.** Di suhu yang tinggi hampir semuanya diterima, dan kita bisa keluar dari sebuah jebakan. Di suhu yang rendah hanya penempatan yang pendek yang masih mungkin. ¦ **What it means.** At a high temperature almost everything is accepted, and we can climb out of a trap. At a low temperature only the short placements are still likely.
}
. Program berikut mencoba semuanya di sebuah soal yang jawabannya diketahui: 64 sel yang terhubung seperti sebuah kisi 8 × 8. Panjang yang terbaik 112. ¦ The next program tries everything on a problem whose answer is known: 64 cells connected like an 8 × 8 grid. The best length is 112.
$ soc/place.py
> place
{= **Penempatan acak.** Ramalkan panjang rata-rata dari sebuah penempatan acak, 595.8. ¦ **A random placement.** Predict the mean length of a random placement, 595.8.
. **Satu kawat.** Jarak rata-rata dari dua tempat acak di kisi itu $2\cdot\frac{63}{24}=5.25$, seperti di [bab tentang jaringan](#/chips/lessons/sk-jaringan). Tetapi di sini kedua tempatnya harus berbeda, jadi kita mengalikan dengan $\frac{64}{63}$: 5.33. ¦ **One wire.** The mean distance of two random places on that grid is $2\cdot\frac{63}{24}=5.25$, as in the [chapter on networks](#/chips/lessons/sk-jaringan). But here the two places must differ, so we multiply by $\frac{64}{63}$: 5.33.
. **Semuanya.** Ada 112 kawat: $112\cdot5.33=597$. ¦ **All of them.** There are 112 wires: $112\cdot5.33=597$.
}
{= **Kenapa keduanya bersama yang terbaik?** Pegas sendirian memberi 164, dan annealing sendirian rata-rata 151. Bersama mereka memberi 112 di setiap percobaan. Kenapa? ¦ **Why are the two best together?** Springs alone give 164, and annealing alone 151 on average. Together they give 112 in every run. Why?
. **Pegas** meminimalkan jumlah dari **kuadrat** jaraknya, dan bukan jumlah dari jaraknya. Selnya juga boleh bertumpuk, dan menyebarkannya merusak sedikit. Tetapi susunan **besarnya** sudah benar. ¦ **Springs** minimise the sum of the **squares** of the distances, and not the sum of the distances. The cells may also overlap, and spreading them does some damage. But the **large** arrangement is already right.
. **Annealing** dari awal yang acak kadang tersangkut dengan sebuah lipatan yang besar. Tetapi ia sangat baik dalam merapikan hal-hal yang kecil. ¦ **Annealing** from a random start sometimes gets stuck with a large fold. But it is very good at tidying up small things.
. **Bersama** pegasnya memberi susunan yang besar, dan annealing dari $T=0.5$ merapikannya. ¦ **Together** the springs give the large arrangement, and annealing from $T=0.5$ tidies it up.
}
& sk-suhu Peluang menerima tukar yang lebih buruk terhadap suhu $T$. Penggeser: seberapa buruk, $\Delta$. ¦ The probability of accepting a worse swap against the temperature $T$. Slider: how much worse, $\Delta$.
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| HPWL | Batas bawah, dan tepat untuk 2 atau 3 pin ¦ A lower bound, and exact for 2 or 3 pins |
| Pegas ¦ Springs | Setiap sel di rata-rata tetangganya ¦ Every cell at the mean of its neighbours |
| Annealing | Terima yang lebih buruk dengan peluang $e^{-\Delta/T}$ ¦ Accept what is worse with probability $e^{-\Delta/T}$ |
# Tantangan ¦ Challenges
{ **Sebuah saluran.** Beberapa jaring harus lewat di sebuah lorong. Setiap jaring menempati sebuah selang $[l_i,r_i]$ di salah satu **jalur** yang mendatar. Dua selang di jalur yang sama tidak boleh bertumpuk. **Kepadatan** di sebuah titik adalah banyaknya selang di atasnya. Buktikan bahwa banyaknya jalur yang diperlukan sama dengan kepadatan yang terbesar, dan beri sebuah algoritma. ¦ **A channel.** Several nets must pass through a corridor. Every net occupies an interval $[l_i,r_i]$ on one of the horizontal **tracks**. Two intervals on the same track may not overlap. The **density** at a point is the number of intervals over it. Prove that the number of tracks needed equals the largest density, and give an algorithm.
. **Langkah 1: tidak bisa kurang.** Semua selang di atas satu titik memerlukan jalur yang berbeda. ¦ **Step 1: fewer is impossible.** All intervals over one point need different tracks.
. **Langkah 2: itu cukup.** Urutkan selangnya menurut $l_i$, dan beri masing-masing jalur bebas yang pertama. Misalkan selang ke-$i$ memerlukan jalur ke-$(d+1)$. Lalu $d$ selang yang lain masih menutupi titik $l_i$. Jadi kepadatan di sana $d+1$. $\blacksquare$ ¦ **Step 2: that is enough.** Sort the intervals by $l_i$, and give each the first free track. Suppose interval $i$ needs track $d+1$. Then $d$ other intervals still cover the point $l_i$. So the density there is $d+1$. $\blacksquare$
}
{ **Panjang atau pegas.** Satu sel terhubung ke lima pin yang tetap di $x=1,2,4,9,20$. Di mana tempatnya yang terbaik menurut panjang kawatnya? Di mana menurut pegas? Berapa panjang yang hilang di antaranya? ¦ **Length or springs.** One cell is connected to five fixed pins at $x=1,2,4,9,20$. Where is its best place by wire length? Where by springs? How much length is lost between the two?
. **Menurut panjang.** Yang terbaik adalah [median](#/math/lessons/pr-diskrit), yaitu pin yang di tengah: $x=4$. Panjangnya $3+2+0+5+16=26$. Kalau kita bergeser dari sana, tiga pin menjadi lebih jauh dan hanya dua yang lebih dekat. ¦ **By length.** Best is the [median](#/math/lessons/pr-diskrit), which is the middle pin: $x=4$. The length is $3+2+0+5+16=26$. If we move away from there, three pins get farther and only two get nearer.
. **Menurut pegas.** Yang terbaik adalah rata-ratanya, $\frac{36}5=7.2$. Panjangnya $6.2+5.2+3.2+1.8+12.8=29.2$. Jadi 3.2 lebih panjang. $\blacksquare$ ¦ **By springs.** Best is the mean, $\frac{36}5=7.2$. The length is $6.2+5.2+3.2+1.8+12.8=29.2$. So 3.2 longer. $\blacksquare$
. **Artinya.** Satu pin yang jauh menarik pegasnya terlalu kuat. Alat memperbaikinya dengan memberi setiap pegas bobot $\frac1{\text{jarak}}$, dan menghitung lagi beberapa kali. ¦ **What it means.** One pin that is far away pulls the springs too strongly. Tools repair that by giving every spring the weight $\frac1{\text{distance}}$, and solving again several times.
}
{ **Berapa banyak cara?** Periksa bilangan $10^{5\,565\,708}$ untuk sejuta sel di sejuta tempat. Misalkan setiap atom di alam semesta ($10^{80}$) mencoba $10^{15}$ penempatan per detik sejak awal waktu ($4\cdot10^{17}$ s). Bagian berapa yang sudah dicoba? ¦ **How many ways?** Check the number $10^{5\,565\,708}$ for a million cells on a million places. Suppose every atom in the universe ($10^{80}$) has tried $10^{15}$ placements per second since the beginning of time ($4\cdot10^{17}$ s). What share has been tried?
. **Langkah 1: rumus Stirling.** Banyaknya cara $n!$ dengan $n=10^6$, dan ¦ **Step 1: Stirling's formula.** The number of ways is $n!$ with $n=10^6$, and
= \log_{10}n!\approx n\log_{10}\frac ne+\tfrac12\log_{10}(2\pi n)=5\,565\,705.5+3.4=5\,565\,708.9
. **Langkah 2: yang dicoba.** $10^{80}\cdot10^{15}\cdot4\cdot10^{17}=4\cdot10^{112}$. Bagiannya kira-kira $10^{-5\,565\,596}$. $\blacksquare$ ¦ **Step 2: what was tried.** $10^{80}\cdot10^{15}\cdot4\cdot10^{17}=4\cdot10^{112}$. The share is about $10^{-5\,565\,596}$. $\blacksquare$
. **Artinya.** Karena itu tidak ada alat yang mencari penempatan yang terbaik. Mereka mencari sebuah penempatan yang cukup baik untuk clock-nya. ¦ **What it means.** That is why no tool looks for the best placement. They look for one that is good enough for the clock.
}
? Sebuah jaring punya pin di $(0,0)$, $(3,1)$, dan $(1,5)$. Berapa panjang kawat yang paling pendek? ¦ A net has pins at $(0,0)$, $(3,1)$ and $(1,5)$. What is the shortest wire length?
+ 8
- 4
- 10
- 15
^ HPWL-nya $3+5$, dan untuk 3 pin itu tepat. ¦ Its HPWL is $3+5$, and for 3 pins that is exact.
? Sebuah pertukaran memperburuk panjangnya sebesar $\Delta=2$, dan suhunya $T=1$. Berapa peluang bahwa ia diterima? ¦ A swap makes the length worse by $\Delta=2$, and the temperature is $T=1$. What is the probability that it is accepted?
+ 0.135
- 0.5
- 0.865
- 0
^ $e^{-\Delta/T}=e^{-2}$. ¦ $e^{-\Delta/T}=e^{-2}=0.135$.
? Kenapa cara “tukar hanya kalau tidak lebih buruk” berhenti di kira-kira 194? ¦ Why does “swap only if not worse” stop at about 194?
+ Karena ia tersangkut di sebuah minimum lokal ¦ Because it is stuck in a local minimum
- Karena waktunya habis ¦ Because it runs out of time
- Karena 194 memang yang terbaik ¦ Because 194 really is the best
- Karena bilangan acaknya buruk ¦ Because the random numbers are bad
^ Yang terbaik 112. Tetapi dari sana setiap pertukaran memperburuk. ¦ The best is 112. But from where it is, every swap makes things worse.
? Annealing dijalankan terus di suhu yang sangat tinggi. Apa yang dihasilkannya? ¦ Annealing is run all the time at a very high temperature. What does it produce?
+ Penempatan yang acak ¦ Random placements
- Penempatan yang terbaik ¦ The best placement
- Penempatan dari pegas ¦ The placement of the springs
- Tidak ada yang bergerak ¦ Nothing moves
^ $e^{-C/T}\to1$ untuk setiap penempatan, jadi semuanya sama mungkin. ¦ $e^{-C/T}\to1$ for every placement, so all are equally likely.
? Kepadatan terbesar di sebuah lorong adalah 7, dan hanya ada 6 jalur. Apa artinya? ¦ The largest density in a corridor is 7, and there are only 6 tracks. What does that mean?
+ Jaring-jaring itu tidak mungkin dirutekan di sana ¦ Those nets cannot be routed there
- Diperlukan algoritma yang lebih baik ¦ A better algorithm is needed
- Semuanya muat, dengan 1 jalur tersisa ¦ Everything fits, with 1 track to spare
- Kawatnya harus lebih tebal ¦ The wires must be thicker
^ Selnya harus dipindahkan, atau dipakai lapisan logam yang lain. ¦ The cells must be moved, or another metal layer used.
? Kenapa cara dengan pegas memerlukan sel yang dipaku? ¦ Why does the method with springs need nailed cells?
+ Karena tanpa itu semua sel berkumpul di satu titik ¦ Because without them all cells gather at one point
- Karena perhitungannya lalu lebih cepat ¦ Because the computation is then faster
- Karena selnya lalu tidak bertumpuk ¦ Because the cells then do not overlap
- Karena pabriknya memintanya ¦ Because the factory demands it
^ Energinya lalu nol, tetapi penempatan itu tidak berguna. ¦ The energy is then zero, but that placement is useless.
`),

lesson('sk-akhir', 'sk-susun', 'Sign-off dan tape-out ¦ Sign-off and tape-out', 'Bab ini menjelaskan pemeriksaan terakhir sebelum sebuah chip dikirim ke pabrik, dan menghitung seberapa cepat chip-nya sebenarnya kalau setiap transistor sedikit berbeda. ¦ This chapter explains the last checks before a chip is sent to the factory, and computes how fast the chip really is when every transistor differs a little.', String.raw`
. Sebuah program yang salah bisa diperbaiki dengan sebuah pembaruan. Sebuah chip tidak. Untuk membuatnya pabrik memerlukan satu set **topeng** (pelat dengan gambar dari setiap lapisan), dan itu bisa berharga jutaan dolar. Chip-nya baru kembali berbulan-bulan kemudian. Jadi semuanya diperiksa dulu. ¦ A program with a mistake can be repaired by an update. A chip cannot. To make it the factory needs a set of **masks** (plates with the drawing of every layer), and those can cost millions of dollars. The chip returns only months later. So everything is checked first.
: Tape-out ¦ Tape-out :: Mengirim gambar yang selesai ke pabriknya. Dulu itu dikirim di sebuah pita magnetik. ¦ Sending the finished drawing to the factory. It used to be sent on a magnetic tape.
: Sign-off ¦ Sign-off :: Pemeriksaan-pemeriksaan terakhir yang semuanya harus bersih sebelum itu. ¦ The last checks, which must all be clean before that.
| Pemeriksaan ¦ Check | Pertanyaannya ¦ The question
| DRC (aturan rancangan) ¦ DRC (design rules) | Bisakah pabrik membuat setiap bentuk? ¦ Can the factory make every shape?
| LVS (layout dan skema) ¦ LVS (layout versus schematic) | Apakah gambarnya rangkaian yang sama dengan daftar selnya? ¦ Is the drawing the same circuit as the list of cells?
| [STA](#/chips/lessons/sk-sta) | Apakah ia cukup cepat, dan apakah hold-nya aman? ¦ Is it fast enough, and is hold safe?
| Kesetaraan ¦ Equivalence | Apakah daftar selnya masih sama dengan RTL? ¦ Is the list of cells still the same as the RTL?
| Catu daya ¦ Power supply | Seberapa jauh tegangannya turun di tengah chip? ¦ How far does the voltage sag in the middle of the chip?
| [Pengujian](#/electronics/lessons/ic-uji) ¦ [Testing](#/electronics/lessons/ic-uji) | Berapa bagian dari cacatnya yang akan ditemukan? ¦ What share of the defects will be found?
# Seberapa cepat chip-nya? ¦ How fast is the chip?
. Tidak ada dua transistor yang persis sama. Ada dua macam perbedaan. Yang pertama sama untuk seluruh chip: mungkin pabriknya sedang membuat transistor yang agak lambat di hari itu. Yang kedua acak, dan berbeda untuk setiap gerbang. ¦ No two transistors are exactly alike. There are two kinds of differences. The first is the same for the whole chip: perhaps the factory was making somewhat slow transistors on that day. The second is random, and different for every gate.
: Sudut ¦ Corner :: Sebuah kombinasi yang ekstrem dari proses, tegangan, dan suhu, seperti “transistor lambat, tegangan rendah, panas”. Dengan itu kita memeriksa kasus terburuk. ¦ An extreme combination of process, voltage and temperature, such as “slow transistors, low voltage, hot”. With it we check the worst case.
. Cara yang lama menganggap bahwa **semua** gerbang ada di keadaan terburuknya pada saat yang sama. Seberapa pesimis itu? ¦ The old way assumes that **all** gates are in their worst state at the same time. How pessimistic is that?
{! **Yang acak saling menghapus.** Sebuah jalur punya $n$ gerbang dengan tunda rata-rata $d$. Simpangan relatif yang bersama untuk chip-nya $\sigma_g$, dan yang acak per gerbang $\sigma_l$. Maka simpangan relatif dari seluruh jalurnya $\sqrt{\sigma_g^2+\frac{\sigma_l^2}n}$. ¦ **Random parts cancel.** A path has $n$ gates with mean delay $d$. The relative spread shared by the chip is $\sigma_g$, and the random one per gate is $\sigma_l$. Then the relative spread of the whole path is $\sqrt{\sigma_g^2+\frac{\sigma_l^2}n}$.
. **Asumsi:** semua perbedaannya kecil, dan yang per gerbang saling bebas. ¦ **Assumptions:** all differences are small, and those per gate are independent.
. **Langkah 1: tulis tundanya.** Sebut $G$ perbedaan dari chip-nya dan $X_i$ yang dari gerbang ke-$i$: $\sum_id(1+G+X_i)=nd(1+G)+d\sum_iX_i$. ¦ **Step 1: write the delay.** Call $G$ the difference of the chip and $X_i$ that of gate $i$: $\sum_id(1+G+X_i)=nd(1+G)+d\sum_iX_i$.
. **Langkah 2: [variansinya](#/math/lessons/pr-diskrit).** Bagian yang bersama memberi $n^2d^2\sigma_g^2$. Bagian yang saling bebas hanya $nd^2\sigma_l^2$. Bagi dengan $(nd)^2$, dan ambil akarnya. $\blacksquare$ ¦ **Step 2: its [variance](#/math/lessons/pr-diskrit).** The shared part gives $n^2d^2\sigma_g^2$. The independent part gives only $nd^2\sigma_l^2$. Divide by $(nd)^2$, and take the root. $\blacksquare$
. **Artinya.** Perbedaan yang bersama tidak pernah hilang. Yang acak mengecil dengan $\sqrt n$. ¦ **What it means.** The shared difference never goes away. The random one shrinks with $\sqrt n$.
. **Batas berlakunya:** untuk hold jalurnya pendek, dan $n$ kecil. Di sana bagian yang acak justru yang terbesar. ¦ **Where it stops:** for hold the paths are short, and $n$ is small. There the random part is in fact the largest.
}
. Tetapi sebuah chip tidak punya satu jalur. Ia punya ribuan, dan clock-nya ditentukan oleh yang **paling lambat**. ¦ But a chip does not have one path. It has thousands, and its clock is set by the **slowest** one.
{! **Yang paling lambat dari banyak jalur.** Ada $N$ jalur. Tunda dari masing-masing [normal](#/math/lessons/pr-pusat) dengan rata-rata $\mu$ dan simpangan baku $\sigma$. Rata-rata dari yang paling lambat paling besar $\mu+\sigma\sqrt{2\ln N}$. ¦ **The slowest of many paths.** There are $N$ paths. The delay of each is [normal](#/math/lessons/pr-pusat) with mean $\mu$ and standard deviation $\sigma$. The mean of the slowest is at most $\mu+\sigma\sqrt{2\ln N}$.
. **Asumsi:** hanya bahwa mereka normal. Mereka tidak perlu saling bebas. ¦ **Assumption:** only that they are normal. They need not be independent.
. **Langkah 1: sebuah eksponensial.** Tulis $Z_i=\frac{X_i-\mu}\sigma$, dan sebut $Z$ yang terbesar di antaranya. Ambil $t>0$. Fungsi eksponensial itu cembung, jadi $e^{tE[Z]}\le E[e^{tZ}]$ (ketaksamaan Jensen). Dan yang terbesar tidak lebih dari jumlah semuanya: ¦ **Step 1: an exponential.** Write $Z_i=\frac{X_i-\mu}\sigma$, and call $Z$ the largest of them. Take $t>0$. The exponential function is convex, so $e^{tE[Z]}\le E[e^{tZ}]$ (Jensen's inequality). And the largest is no more than the sum of all:
= e^{t\,E[Z]}\le E\left[e^{tZ}\right]\le\sum_{i=1}^NE\left[e^{tZ_i}\right]=N\,e^{t^2/2}
. **Langkah 2: pilih $t$.** Ambil logaritma: $E[Z]\le\frac{\ln N}t+\frac t2$. Ruas kanan terkecil untuk $t=\sqrt{2\ln N}$, dan nilainya lalu $\sqrt{2\ln N}$. $\blacksquare$ ¦ **Step 2: choose $t$.** Take logarithms: $E[Z]\le\frac{\ln N}t+\frac t2$. The right-hand side is smallest for $t=\sqrt{2\ln N}$, and its value is then $\sqrt{2\ln N}$. $\blacksquare$
. **Artinya.** Kalau kita memperlambat **semua** jalur sampai mereka baru saja memenuhi clock-nya (untuk menghemat daya), $N$ menjadi besar, dan chip-nya menjadi lebih lambat. ¦ **What it means.** If we slow down **all** paths until they only just meet the clock (to save power), $N$ becomes large, and the chip becomes slower.
}
$ soc/corner.py
> corner
{= **Periksa dua dari angka itu.** Dari mana 1063.6 ps dan 1217.1 ps? Berapa yang kita buang dengan cara yang lama? ¦ **Check two of those numbers.** Where do 1063.6 ps and 1217.1 ps come from? How much does the old way throw away?
. **Yang paling lambat dari 200.** Simpangan acak dari satu jalur $1000\cdot\frac{0.1}{\sqrt{20}}=22.4$ ps. Batasnya $1000+22.4\sqrt{2\ln200}=1072.8$, sedikit di atas 1063.6. ¦ **The slowest of 200.** The random spread of one path is $1000\cdot\frac{0.1}{\sqrt{20}}=22.4$ ps. The bound is $1000+22.4\sqrt{2\ln200}=1072.8$, slightly above 1063.6.
. **Tiga simpangan untuk masing-masing.** Itu memberi ¦ **Three deviations for each.** That gives
= 1000\left(1+3\cdot0.05+\tfrac{3\cdot0.1}{\sqrt{20}}\right)=1217.1
. 99 % dari chip-nya lebih cepat dari 1187, jadi ini sudah aman. ¦ 99 % of the chips are faster than 1187, so this is already safe.
. **Cara yang lama.** Semua gerbang terburuk sekaligus memberi 1335. Jadi kita membuang 9 % dari kecepatannya untuk sesuatu yang tidak pernah terjadi. ¦ **The old way.** All gates worst at once gives 1335. So we throw away 9 % of the speed for something that never happens.
}
& sk-lambat Peluang sebuah chip lebih cepat dari tunda di sumbu mendatar, dengan angka dari program itu. Penggeser: banyaknya jalur kritis. ¦ The probability that a chip is faster than the delay on the horizontal axis, with the numbers of that program. Slider: the number of critical paths.
# Apakah gambarnya benar? ¦ Is the drawing right?
{= **Bagaimana LVS bekerja.** Alatnya menemukan transistor dan sambungannya di gambar, dan membandingkannya dengan daftar selnya. Tetapi di gambar tidak ada nama. Bagaimana ia menemukan mana yang berpasangan? ¦ **How LVS works.** The tool finds the transistors and their connections in the drawing, and compares them with the list of cells. But in a drawing there are no names. How does it find which belong together?
. **Beri warna.** Setiap bagian mendapat warna menurut jenisnya dan banyak kakinya. ¦ **Give colours.** Every part gets a colour according to its kind and its number of terminals.
. **Ulangi.** Warna yang baru dari sebuah bagian ditentukan oleh warna lamanya bersama warna dari semua tetangganya. Kalau di suatu putaran kedua rangkaian tidak punya bagian yang sama banyak untuk setiap warna, mereka **pasti** berbeda. ¦ **Repeat.** The new colour of a part is set by its old colour together with the colours of all its neighbours. If in some round the two circuits do not have equally many parts of every colour, they are **surely** different.
. **Selesai.** Kalau setiap warna hanya dimiliki satu bagian, pasangannya sudah ditemukan. Untuk rangkaian yang simetris, seperti dua blok kembar, alatnya harus menebak satu pasangan dan lalu melanjutkan. ¦ **Finish.** If every colour belongs to only one part, the pairs are found. For symmetric circuits, such as two twin blocks, the tool must guess one pair and then go on.
}
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Simpangan dari satu jalur ¦ Spread of a path | $\sqrt{\sigma_g^2+\frac{\sigma_l^2}n}$ |
| Yang paling lambat dari $N$ ¦ The slowest of $N$ | Paling besar $\mu+\sigma\sqrt{2\ln N}$ ¦ At most $\mu+\sigma\sqrt{2\ln N}$ |
| DRC, LVS, kesetaraan ¦ DRC, LVS, equivalence | Bisa dibuat, rangkaian yang sama, RTL yang sama ¦ Can be made, same circuit, same RTL |
# Tantangan ¦ Challenges
{ **Hold tidak bisa ditawar.** Sebuah chip gagal setup di 1 GHz, tetapi berjalan di 900 MHz. Chip yang lain gagal hold. Kenapa yang kedua jauh lebih buruk? Satu jalur hold punya sisa waktu $4\sigma$, jadi ia gagal kalau sebuah peubah normal melampaui 4 simpangan. Berapa peluang bahwa sebuah chip dengan sejuta jalur seperti itu rusak? ¦ **Hold is not negotiable.** One chip fails setup at 1 GHz, but runs at 900 MHz. Another fails hold. Why is the second far worse? One hold path has a margin of $4\sigma$, so it fails if a normal variable exceeds 4 deviations. What is the probability that a chip with a million such paths is broken?
. **Langkah 1: kenapa.** Di syarat untuk hold periode $T$ tidak muncul. Jadi memperlambat clock-nya tidak menolong, dan chip-nya harus dibuang. ¦ **Step 1: why.** The period $T$ does not appear in the condition for hold. So slowing down the clock does not help, and the chip must be thrown away.
. **Langkah 2: dengan $4\sigma$.** $P(Z>4)=3.17\cdot10^{-5}$. Untuk sejuta jalur yang saling bebas itu rata-rata 31.7 yang gagal, jadi peluangnya $1-e^{-31.7}\approx1$. **Setiap** chip rusak. ¦ **Step 2: at $4\sigma$.** $P(Z>4)=3.17\cdot10^{-5}$. For a million independent paths that is 31.7 failures on average, so the probability is $1-e^{-31.7}\approx1$. **Every** chip is broken.
. **Langkah 3: dengan $6\sigma$.** $P(Z>6)=9.9\cdot10^{-10}$, dan peluangnya menjadi 0.1 %. $\blacksquare$ ¦ **Step 3: at $6\sigma$.** $P(Z>6)=9.9\cdot10^{-10}$, and the probability becomes 0.1 %. $\blacksquare$
. **Artinya.** Sisa waktu untuk hold harus dipilih untuk seluruh chip, dan bukan untuk satu jalur. ¦ **What it means.** The margin for hold must be chosen for the whole chip, and not for one path.
}
{ **Sebuah rel catu daya.** Sebuah rel sepanjang $\ell$ punya hambatan $R$ dari ujung ke ujung. Ia diberi tegangan di **kedua** ujungnya. Sel-sel di sepanjangnya mengambil arus total $I$, tersebar merata. Buktikan bahwa tegangannya turun $\frac{IR}8$ di tengah. Berapa kalau ia hanya diberi tegangan di satu ujung? ¦ **A power rail.** A rail of length $\ell$ has the resistance $R$ from end to end. It is fed at **both** ends. The cells along it draw a total current $I$, spread evenly. Prove that the voltage drops by $\frac{IR}8$ in the middle. What if it is fed at only one end?
. **Langkah 1: sebuah persamaan.** Sebut $v(x)$ penurunannya. Di sepotong $dx$ hambatannya $\frac R\ell dx$, dan arus yang diambil $\frac I\ell dx$. Bersama itu memberi $v''=-\frac{IR}{\ell^2}$, sebuah parabola. ¦ **Step 1: an equation.** Call $v(x)$ the drop. On a piece $dx$ the resistance is $\frac R\ell dx$, and the current drawn is $\frac I\ell dx$. Together these give $v''=-\frac{IR}{\ell^2}$, a parabola.
. **Langkah 2: kedua ujung.** Dengan $v(0)=v(\ell)=0$ didapat $v=\frac{IR}{2\ell^2}x(\ell-x)$. Di tengah itu $\frac{IR}8$. ¦ **Step 2: both ends.** With $v(0)=v(\ell)=0$ we get $v=\frac{IR}{2\ell^2}x(\ell-x)$. In the middle that is $\frac{IR}8$.
. **Langkah 3: satu ujung.** Ujung yang bebas sama dengan titik tengah dari sebuah rel yang dua kali lebih panjang, dengan arus dan hambatan yang dua kali lebih besar: $\frac{2I\cdot2R}8=\frac{IR}2$. $\blacksquare$ ¦ **Step 3: one end.** The free end is like the middle of a rail twice as long, with twice the current and twice the resistance: $\frac{2I\cdot2R}8=\frac{IR}2$. $\blacksquare$
. **Artinya.** Kalau rel itu dibagi menjadi $k$ bagian yang masing-masing diberi tegangan, penurunannya $k^2$ kali lebih kecil. Karena itu tegangannya masuk lewat ribuan bola logam di atas seluruh chip. ¦ **What it means.** If the rail is divided into $k$ parts that are each fed, the drop is $k^2$ times smaller. That is why power enters through thousands of metal balls all over the chip.
}
{ **Kirim sekarang, atau tunggu?** Di empat minggu terakhir kamu menemukan 16, 8, 4, dan 2 bug. Misalkan pola itu berlanjut. Setiap minggu menunggu berharga 1 juta dolar. Kalau ada paling sedikit satu bug yang tersisa di chip-nya, sebuah tape-out yang kedua berharga 5 juta. Kapan sebaiknya kamu mengirimnya? ¦ **Send now, or wait?** In the last four weeks you found 16, 8, 4 and 2 bugs. Suppose that pattern goes on. Every week of waiting costs 1 million dollars. If at least one bug is left in the chip, a second tape-out costs 5 million. When should you send it?
. **Langkah 1: yang tersisa.** Sekarang masih $1+\frac12+\frac14+\dots=2$ bug. Setelah $w$ minggu lagi rata-rata tinggal $2^{1-w}$. ¦ **Step 1: what is left.** Now there are still $1+\frac12+\frac14+\dots=2$ bugs. After $w$ more weeks $2^{1-w}$ are left on average.
. **Langkah 2: peluangnya.** Anggap banyaknya bug [Poisson](#/math/lessons/pr-poisson). Peluang bahwa ada yang tersisa $1-e^{-2^{1-w}}$. ¦ **Step 2: the probability.** Take the number of bugs as [Poisson](#/math/lessons/pr-poisson). The probability that any is left is $1-e^{-2^{1-w}}$.
. **Langkah 3: biaya rata-ratanya,** $w+5\left(1-e^{-2^{1-w}}\right)$ juta dolar. ¦ **Step 3: the mean cost,** $w+5\left(1-e^{-2^{1-w}}\right)$ million dollars.
| $w$ | 0 | 1 | 2 | 3 | 4 |
| Biaya ¦ Cost | 4.32 | 4.16 | 3.97 | 4.11 | 4.59 |
. Jadi tunggu dua minggu. $\blacksquare$ ¦ So wait two weeks. $\blacksquare$
. **Hati-hati.** Ini hanya tentang bug yang **bisa** ditemukan oleh ujimu. Pertanyaan yang lebih penting adalah seberapa jauh [coverage](#/chips/lessons/coverage)-nya. ¦ **Careful.** This is only about bugs that your tests **can** find. The more important question is how far their [coverage](#/chips/lessons/coverage) goes.
}
? $\sigma_l=8\,\%$ per gerbang, dan sebuah jalur punya 16 gerbang. Berapa simpangan acak dari jalurnya? ¦ $\sigma_l=8\,\%$ per gate, and a path has 16 gates. What is the random spread of the path?
+ 2 %
- 8 %
- 0.5 %
- 32 %
^ $\frac8{\sqrt{16}}$. ¦ $\frac8{\sqrt{16}}=2$ %.
? Di gambarnya dua kawat tersambung tanpa sengaja. Pemeriksaan mana yang menemukannya? ¦ In the drawing two wires are joined by accident. Which check finds that?
+ LVS
- STA
- Simulasi dari RTL ¦ Simulation of the RTL
- Kesetaraan dari RTL dan daftar selnya ¦ Equivalence of the RTL and the list of cells
^ Gambarnya lalu bukan lagi rangkaian yang sama dengan daftar selnya. ¦ The drawing is then no longer the same circuit as the list of cells.
? Sebuah chip gagal hold di satu jalur. Apa yang bisa menyelamatkannya? ¦ A chip fails hold on one path. What can save it?
+ Hampir tidak ada, dan ia harus dibuat lagi ¦ Almost nothing, and it must be made again
- Clock yang lebih lambat ¦ A slower clock
- Clock yang lebih cepat ¦ A faster clock
- Reset yang lebih lama ¦ A longer reset
^ $T$ tidak ada di syarat untuk hold. Kadang tegangan atau suhu yang lain masih menolong. ¦ $T$ does not appear in the condition for hold. Sometimes another voltage or temperature still helps.
? Banyaknya jalur kritis naik dari 100 ke 10 000, dan $\sigma$ tetap. Apa yang terjadi dengan batas untuk tunda tambahan rata-ratanya? ¦ The number of critical paths goes from 100 to 10,000, and $\sigma$ stays. What happens to the bound on the mean extra delay?
+ Ia menjadi $\sqrt2$ kali lebih besar ¦ It becomes $\sqrt2$ times larger
- Ia menjadi 100 kali lebih besar ¦ It becomes 100 times larger
- Ia tetap sama ¦ It stays the same
- Ia menjadi 10 kali lebih besar ¦ It becomes 10 times larger
^ $\sqrt{\frac{\ln10^4}{\ln10^2}}=\sqrt2$. ¦ $\sqrt{\frac{\ln10^4}{\ln10^2}}=\sqrt2$, because the bound is $\sigma\sqrt{2\ln N}$.
? Sebuah rel catu daya dibagi menjadi 4 bagian, dan masing-masing diberi tegangan di kedua ujungnya. Berapa penurunannya dibandingkan dengan sebelumnya? ¦ A power rail is divided into 4 parts, and each is fed at both ends. What is the drop compared with before?
+ $\frac1{16}$
- $\frac14$
- $\frac12$
- $\frac1{64}$
^ Arus dan hambatan dari setiap bagian keduanya menjadi seperempat. ¦ The current and the resistance of every part both become a quarter.
? Pemeriksaan kesetaraannya lolos, tetapi spesifikasinya salah dimengerti sejak awal. Bagaimana chip-nya? ¦ The equivalence check passes, but the specification was misunderstood from the start. What about the chip?
+ Ia salah, dan tepat seperti RTL-nya ¦ It is wrong, exactly like its RTL
- Ia benar ¦ It is right
- Ia gagal LVS ¦ It fails LVS
- Ia terlalu lambat ¦ It is too slow
^ Pemeriksaan itu membuktikan bahwa selnya sama dengan RTL-nya, dan bukan bahwa RTL-nya adalah yang diinginkan. ¦ That check proves that the cells equal the RTL, and not that the RTL is what was wanted.
`),
];
