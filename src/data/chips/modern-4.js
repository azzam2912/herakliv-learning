// Advanced computer architecture, part 4: snooping, reliability and virtual machines, accelerators. Notation in ../notation.js; code in hdl/modern.
import { lesson } from '../notation.js';

export const MODERN_REST = [
lesson('al-intip', 'al-data', 'Saling mengintip di satu bus ¦ Snooping on one bus', 'MESI dan MOESI, dan bus yang membuat bukti koherensi jadi hampir gratis. ¦ MESI and MOESI, and a bus that makes the proof of coherence almost free.', String.raw`
. [Direktori](#/chips/lessons/ak-koheren) mencatat siapa yang punya apa. Kalau intinya sedikit, ada cara yang lebih sederhana: semua permintaan lewat satu bus, dan tiap cache **mengintip**. ¦ A [directory](#/chips/lessons/ak-koheren) records who has what. With few cores there is a simpler way: all requests go over one bus, and every cache **snoops**.
# Empat keadaan, lalu lima ¦ Four states, then five
@ al-mesi MESI dari sudut pandang satu cache. Panah atas: ulah inti sendiri. Panah bawah: ulah inti lain, lewat bus. ¦ MESI as one cache sees it. Upper arrows: its own core. Lower arrows: other cores, through the bus.
* **M**: satu-satunya salinan, dan memori sudah basi. ¦ **M**: the only copy, and memory is stale.
* **E**: satu-satunya salinan, sama dengan memori. Boleh ditulis tanpa bertanya. ¦ **E**: the only copy, equal to memory. May be written without asking.
* **S**: mungkin ada salinan lain, semuanya sama. ¦ **S**: other copies may exist, all equal.
* **O** (MOESI): ada salinan lain, memori basi, dan cache ini yang bertanggung jawab memulangkannya. ¦ **O** (MOESI): other copies exist, memory is stale, and this cache is responsible for writing it back.
$ modern/bus.py
> bus
{= Jelaskan baris pertama dan kedua tabelnya untuk ketiga protokol. ¦ Explain the first two rows of the table for the three protocols.
. Data sendiri, 200 baris, dibaca lalu ditulis. MSI: baca minta S, tulis minta M: 400 pemakaian bus. MESI: bacaan pertama mendapat E, dan tulisannya diam-diam: 200 ✓. Sebagian besar data nggak dibagi, jadi ini penting. ¦ Own data, 200 lines, read and then written. MSI: the read asks for S, the write asks for M: 400 bus uses. MESI: the first read gets E, and the write is silent: 200 ✓. Most data is not shared, so this matters.
. Satu menulis, tiga membaca, 400 kali: 1 klaim dan 3 bacaan tiap putaran di semua protokol. Tapi di MESI bacaan pertama memaksa memulangkan ke memori dan dua yang lain membaca dari memori: 3 baris per putaran. MOESI menyajikannya dari cache pemilik: cuma 1 baris dari memori seluruhnya ✓. ¦ One writes, three read, 400 times: 1 claim and 3 reads per round in every protocol. But in MESI the first read forces a write-back and the other two read from memory: 3 lines per round. MOESI serves them from the owner's cache: just 1 line from memory in all ✓.
}
{! (Bus memberi urutannya) Kalau bus melayani satu permintaan sampai selesai sebelum yang berikutnya, dan semua cache bereaksi terhadap semua permintaan, maka tiap bacaan mengembalikan tulisan terakhir ke baris itu, dalam satu urutan yang sama untuk semua inti. ¦ (The bus supplies the order) If the bus finishes one request before the next, and all caches react to all requests, then each read returns the last write to that line, in one order that is the same for all cores.
. **Asumsi:** bus atomik, dan cache nggak kehilangan permintaan. ¦ **Assumptions:** an atomic bus, and no cache misses a request.
. Invarian di antara dua permintaan: (1) M dan E sendirian; (2) semua salinan yang ada sama dengan tulisan terakhir; (3) kalau nggak ada M atau O, memori juga. ¦ An invariant between requests: (1) M and E are alone; (2) all copies that exist equal the last write; (3) if there is no M or O, so does memory.
* Bacaan yang meleset: pemilik memberi datanya atau memori memberinya, menurut (2) dan (3) yang terbaru. E turun ke S, M ke S (memulangkan) atau O ✓. ¦ A read miss: the owner or memory supplies the data, the newest by (2) and (3). E drops to S, M to S (writing back) or O ✓.
* Permintaan tulis: semua salinan lain hilang, jadi (1) berlaku, lalu isinya berubah di satu tempat ✓. ¦ A write request: all other copies vanish, so (1) holds, and then the contents change in one place ✓.
* E ke M tanpa bus: menurut (1) nggak ada yang lain untuk diberi tahu ✓. ¦ E to M without the bus: by (1) there is nobody else to tell ✓.
. Urutan semua tulisan ke satu baris: tulisan di dalam satu masa M berurutan di inti itu, dan antar masa diurutkan bus ✓. $\blacksquare$ ¦ The order of all writes to a line: those within one period of M are in that core's order, and between periods the bus orders them ✓. $\blacksquare$
. Baris terakhir keluaran program: satu cache melewatkan satu klaim, dan empat langkah kemudian sebuah inti membaca nilai lama. ¦ The last line of the program's output: one cache misses one claim, and four steps in, a core reads an old value.
}
# Bus itu penuh ¦ The bus is full
{! (Batas dari bus) Kalau tiap inti memakai bus bagian $u$ dari waktunya saat jalan penuh, $N$ inti bersama-sama nggak pernah lebih cepat dari $\min\left(N,\frac1u\right)$ inti. ¦ (The limit of the bus) If each core uses the bus for a share $u$ of its time at full speed, $N$ cores together are never faster than $\min\left(N,\frac1u\right)$ cores.
. **Asumsi:** kerja per pemakaian bus tetap, berapa pun $N$. ¦ **Assumption:** the work per bus use stays the same whatever $N$ is.
. Satu satuan kerja memakai bus $u$. Dalam waktu $T$ bus melayani paling banyak $\frac Tu$ satuan kerja, dan $N$ inti mengerjakan paling banyak $NT$ ✓. $\blacksquare$ ¦ A unit of work uses the bus for $u$. In time $T$ the bus serves at most $\frac Tu$ units of work, and $N$ cores do at most $NT$ ✓. $\blacksquare$
}
{= 2% instruksi meleset di L2, tiap kali menahan bus 10 clock, dan CPI 1.5. Berapa inti sampai busnya penuh? ¦ 2% of instructions miss in L2, each holding the bus for 10 clocks, and CPI is 1.5. How many cores fill the bus?
. $u=\frac{0.02\cdot10}{1.5}=13\%$: 7.5 inti. Karena itu mengintip cuma dipakai sampai belasan inti, atau dengan **saringan** yang tahu baris mana yang pasti nggak ada di mana. ¦ $u=\frac{0.02\cdot10}{1.5}=13\%$: 7.5 cores. This is why snooping is used only up to a dozen cores or so, or with a **filter** that knows which lines are surely not where.
}
& al-bus Percepatan terhadap banyaknya inti di satu bus: batas atas, dan model antrean dengan waktu acak. Penggeser: pemakaian bus per inti dalam persen. ¦ Speed-up against the number of cores on one bus: the upper bound, and a queueing model with random times. Slider: bus use per core in percent.
# Berbagi yang pura-pura ¦ Sharing that is not
. Baris ketiga, keempat, dan kelima tabelnya: satu penghitung bersama; penghitung sendiri-sendiri di **satu** baris; penghitung sendiri-sendiri di baris sendiri. Yang keempat nggak membagi apa-apa menurut programnya, tapi memakai bus 800 kali lebih banyak daripada yang kelima. ¦ Rows three, four and five of the table: one shared counter; own counters in **one** line; own counters in own lines. Row four shares nothing as far as the program knows, yet uses the bus 800 times more than row five.
# Tantangan ¦ Challenges
{ (Hapus atau perbarui?) Protokol **perbarui** mengirim tiap tulisan ke semua salinan. Misalkan produsen menulis sebuah kata $w$ kali sebelum $r$ konsumen membacanya. Mengirim satu kata menahan bus 1, satu baris 4, satu klaim 1. Kapan memperbarui menang? ¦ (Invalidate or update?) An **update** protocol sends each write to all copies. Say the producer writes a word $w$ times before $r$ consumers read it. Sending a word holds the bus for 1, a line for 4, a claim for 1. When does updating win?
. Perbarui: $w$. Hapus: 1 klaim dan $r$ baris: $1+4r$. Perbarui menang kalau $w<1+4r$. ¦ Update: $w$. Invalidate: 1 claim and $r$ lines: $1+4r$. Updating wins if $w<1+4r$.
. Untuk data yang ditulis berulang kali dan jarang dibaca (yang paling umum) penghapusan menang. Karena itu semua prosesor umum menghapus. $\blacksquare$ ¦ For data written many times and rarely read (the usual case) invalidation wins. So all general processors invalidate. $\blacksquare$
}
{ (Menyaring dengan inklusi) L2 tiap inti memuat semua isi L1-nya. Buktikan bahwa intipan yang meleset di L2 nggak perlu mengganggu L1. Apa yang harus dilakukan L2 saat membuang sebuah baris? ¦ (Filtering by inclusion) Each core's L2 includes everything in its L1. Prove that a snoop that misses in L2 need not disturb L1. What must L2 do when it evicts a line?
. Kalau barisnya di L1, ia di L2. Kontraposisinya: nggak di L2, jadi nggak di L1 ✓. ¦ If a line is in L1 it is in L2. The contrapositive: not in L2, so not in L1 ✓.
. Sebelum membuang, L2 menyuruh L1 membuang juga (dan mengambil datanya kalau kotor). Harganya: baris yang sibuk di L1 bisa terusir, karena L2 nggak melihat pemakaiannya. $\blacksquare$ ¦ Before evicting, L2 tells L1 to evict too (and takes its data if dirty). The price: a line busy in L1 can be thrown out, since L2 does not see its use. $\blacksquare$
}
{ (Bus yang terbelah) Supaya bus nggak menunggu DRAM, permintaan dan jawaban dipisah. Inti 0 dan inti 1 sama-sama di S dan sama-sama minta M. Permintaan 0 menang. Apa yang terjadi dengan permintaan 1 yang sudah mengantre, dan apa keadaan yang dibutuhkan? ¦ (A split bus) So that the bus need not wait for DRAM, requests and replies are separated. Cores 0 and 1 are both in S and both ask for M. Request 0 wins. What happens to request 1, already queued, and which state does it take?
. Saat permintaan 0 lewat, inti 1 kehilangan salinannya. Permintaannya, "naik dari S, tanpa data", jadi salah: ia sekarang butuh datanya. ¦ When request 0 passes, core 1 loses its copy. Its request, "upgrade from S, no data needed", is now wrong: it needs the data.
. Jadi cache mengintip juga atas nama permintaannya sendiri yang belum lewat, dan mengubahnya jadi "minta dengan data". Keadaan sementara "SM" mencatat itu. Protokol nyata punya belasan keadaan begini, dan di sanalah bug-nya. $\blacksquare$ ¦ So a cache also snoops on behalf of its own request still waiting, and turns it into "ask with data". A temporary state "SM" records this. Real protocols have dozens of such states, and that is where the bugs live. $\blacksquare$
}
? Sebuah baris di E, dan intinya menulis. Apa yang terjadi di bus? ¦ A line is in E, and its core writes. What happens on the bus?
+ Nggak ada ¦ Nothing
- Satu klaim ¦ One claim
- Satu baris dari memori ¦ One line from memory
- Satu baris dipulangkan ¦ One line written back
^ E menjamin nggak ada salinan lain. ¦ E guarantees there is no other copy.
? Apa yang dihemat keadaan O? ¦ What does the state O save?
+ Memulangkan ke memori saat data yang kotor mulai dibagi ¦ Writing back to memory when dirty data becomes shared
- Klaim saat menulis ke S ¦ The claim when writing to S
- Bacaan pertama dari memori ¦ The first read from memory
- Tempat untuk tag ¦ Room for tags
^ Baris kedua tabel: 1201 lawan 1. ¦ Row two of the table: 1201 against 1.
? $u=5\%$. Berapa inti paling banyak yang berguna? ¦ $u=5\%$. At most how many cores are useful?
+ 20
- 5
- 95
- 50
^ $\frac1{0.05}$. ¦ $\frac1{0.05}$.
? Kombinasi mana yang nggak boleh terjadi untuk satu baris? ¦ Which combination must never occur for one line?
+ E dan S ¦ E and S
- S dan S ¦ S and S
- O dan S ¦ O and S
- M dan I ¦ M and I
^ E berarti sendirian. ¦ E means alone.
? Empat inti menulis penghitung sendiri di satu baris. Apa obatnya? ¦ Four cores write counters of their own in one line. What is the cure?
+ Beri tiap penghitung barisnya sendiri ¦ Give each counter a line of its own
- Pakai MOESI ¦ Use MOESI
- Pakai kunci ¦ Use a lock
- Perbesar cachenya ¦ Make the cache larger
^ MOESI menghemat memori, tapi busnya tetap dipakai. ¦ MOESI saves memory traffic, but still uses the bus.
? Kenapa mengintip lebih mudah dibuktikan daripada direktori? ¦ Why is snooping easier to prove than a directory?
+ Bus memberi satu urutan untuk semua permintaan ¦ The bus gives one order to all requests
- Cachenya lebih kecil ¦ Its caches are smaller
- Ia nggak punya keadaan M ¦ It has no state M
- Memorinya selalu terbaru ¦ Its memory is always up to date
^ Di jaringan, pesan bisa saling mendahului. ¦ On a network, messages can overtake each other.
`),

lesson('al-andal', 'al-data', 'Keandalan dan mesin virtual ¦ Reliability and virtual machines', 'Bit yang terbalik sendiri, delapan bit yang memperbaikinya, dan kapan sebuah prosesor bisa berpura-pura jadi banyak. ¦ Bits that flip by themselves, eight bits that repair them, and when one processor can pretend to be many.', String.raw`
. Semua bukti sejauh ini menganggap perangkat kerasnya melakukan yang digambar. Partikel kosmik nggak tahu itu. Di pusat data dengan sejuta chip, yang "sangat jarang" terjadi tiap jam. ¦ All proofs so far assume that the hardware does what was drawn. Cosmic particles do not know that. In a data centre with a million chips, "very rare" happens every hour.
# Laju kegagalan ¦ Failure rates
{! (Laju dijumlahkan) Kalau komponen gagal saling bebas dengan laju tetap $\lambda_i$, dan sistem gagal begitu satu gagal, sistemnya gagal dengan laju $\sum\lambda_i$, dan waktu rata-rata sampai gagal $\text{MTTF}=\frac1{\sum\lambda_i}$. ¦ (Rates add) If components fail independently at constant rates $\lambda_i$, and the system fails as soon as one does, it fails at rate $\sum\lambda_i$, with a mean time to failure of $\text{MTTF}=\frac1{\sum\lambda_i}$.
. **Asumsi:** laju tetap: komponen lama nggak lebih rapuh daripada yang baru. ¦ **Assumption:** constant rates: old components are no more fragile than new ones.
. Semuanya masih hidup di waktu $t$ dengan peluang $\prod e^{-\lambda_it}=e^{-t\sum\lambda_i}$: eksponensial lagi ✓. Rata-ratanya $\int_0^\infty e^{-\lambda t}dt=\frac1\lambda$ ✓. $\blacksquare$ ¦ All are alive at time $t$ with probability $\prod e^{-\lambda_it}=e^{-t\sum\lambda_i}$: exponential again ✓. Its mean is $\int_0^\infty e^{-\lambda t}dt=\frac1\lambda$ ✓. $\blacksquare$
. Satuan yang umum FIT: kegagalan per $10^9$ jam. ¦ The usual unit is the FIT: failures per $10^9$ hours.
}
{= Sebuah prosesor 200 FIT. Berapa tahun MTTF-nya? Berapa lama antara dua kegagalan di armada 100 000? ¦ A processor has 200 FIT. What is its MTTF in years? How long between failures in a fleet of 100 000?
. $\frac{10^9}{200}=5\cdot10^6$ jam, 571 tahun. ¦ $\frac{10^9}{200}=5\cdot10^6$ hours, 571 years.
. Armadanya: 50 jam. "571 tahun" nggak berarti satu chip hidup selama itu. Itu laju selama masa pakainya. ¦ The fleet: 50 hours. "571 years" does not mean that a chip lives that long. It is a rate during its service life.
}
# Tiga yang memilih ¦ Three that vote
{! (TMR) Tiga salinan dengan pemilih mayoritas bekerja dengan peluang $3R^2-2R^3$ kalau masing-masing bekerja dengan peluang $R$. Itu lebih baik daripada satu salinan tepat kalau $R>\frac12$, tapi MTTF-nya **lebih pendek**: $\frac56$ dari satu salinan. ¦ (TMR) Three copies with a majority voter work with probability $3R^2-2R^3$ if each works with probability $R$. That beats a single copy exactly if $R>\frac12$, yet its MTTF is **shorter**: $\frac56$ of a single copy's.
. **Asumsi:** pemilihnya nggak pernah gagal, kegagalannya bebas, dan nggak ada perbaikan. ¦ **Assumptions:** the voter never fails, failures are independent, and nothing is repaired.
. Tepat dua atau ketiganya: $3R^2(1-R)+R^3$ ✓. Selisihnya $3R^2-2R^3-R=R(1-R)(2R-1)$ ✓. ¦ Exactly two or all three: $3R^2(1-R)+R^3$ ✓. The difference is $3R^2-2R^3-R=R(1-R)(2R-1)$ ✓.
. Dengan $R=e^{-\lambda t}$: $\int_0^\infty(3e^{-2\lambda t}-2e^{-3\lambda t})dt=\frac3{2\lambda}-\frac2{3\lambda}=\frac5{6\lambda}$ ✓. $\blacksquare$ ¦ With $R=e^{-\lambda t}$: $\int_0^\infty(3e^{-2\lambda t}-2e^{-3\lambda t})dt=\frac3{2\lambda}-\frac2{3\lambda}=\frac5{6\lambda}$ ✓. $\blacksquare$
. Jadi TMR untuk misi yang **pendek**: pesawat, bukan satelit yang harus hidup 20 tahun. Atau dengan perbaikan. ¦ So TMR is for **short** missions: an aircraft, not a satellite that must live for 20 years. Or with repair.
}
& al-suara Peluang masih bekerja terhadap waktu, dalam satuan MTTF satu salinan. Penggeser: banyaknya salinan. Garis putus-putus: satu salinan. ¦ The probability of still working against time, in units of one copy's MTTF. Slider: the number of copies. Dashed: one copy.
# Delapan bit untuk 64 ¦ Eight bits for 64
. Menyimpan tiga salinan memori terlalu mahal. **Kode** membagi biayanya: 8 bit cek untuk 64 bit data memperbaiki satu bit yang salah dan mengenali dua. ¦ Storing memory three times is too expensive. **Codes** share the cost: 8 check bits for 64 bits of data repair one wrong bit and recognise two.
$ modern/secded.sv
> secded
{! (Kolom ganjil) Kalau semua kolom matriks cek berbeda dan masing-masing punya banyaknya angka 1 yang ganjil, tiap satu bit salah diperbaiki, dan tiap dua bit salah dikenali. ¦ (Odd columns) If all columns of the check matrix are different and each has an odd number of ones, every single wrong bit is corrected and every pair is recognised.
. **Asumsi:** paling banyak dua bit salah per kata, termasuk bit ceknya. ¦ **Assumption:** at most two wrong bits per word, check bits included.
. Kode yang benar memberi jumlah cek nol. Bit $i$ yang salah menambahkan kolom $h_i$, jadi jumlah ceknya **adalah** $h_i$: bukan nol, dan semuanya berbeda, jadi menunjuk bitnya ✓. ¦ A correct word gives check sum zero. A wrong bit $i$ adds column $h_i$, so the check sum **is** $h_i$: not zero, and all different, so it points to the bit ✓.
. Dua bit: $h_i\oplus h_j$ punya banyaknya angka 1 yang **genap** dan bukan nol. Semua kolom ganjil, jadi nggak pernah terlihat seperti satu bit salah ✓. $\blacksquare$ ¦ Two bits: $h_i\oplus h_j$ has an **even** number of ones and is not zero. All columns are odd, so it never looks like a single wrong bit ✓. $\blacksquare$
}
{! (Nggak bisa kurang dari 8) Kode yang memperbaiki satu dan mengenali dua untuk $k$ bit data butuh $r$ bit cek dengan $2^{r-1}\ge k+r$. ¦ (No fewer than 8) A code that corrects one and recognises two for $k$ data bits needs $r$ check bits with $2^{r-1}\ge k+r$.
. **Asumsi:** panjang tetap $n=k+r$. ¦ **Assumption:** fixed length $n=k+r$.
. Dua kata kode harus berbeda di paling sedikit 4 tempat. Hapus satu bit: masih 3, dan panjangnya $n-1$. Sekarang bola berjari-jari 1 di sekitar tiap kata nggak saling menyentuh, dan masing-masing berisi $n$ kata: $2^k\cdot n\le2^{n-1}$, jadi $n\le2^{r-1}$ ✓. $\blacksquare$ ¦ Two code words must differ in at least 4 places. Drop one bit: still 3, with length $n-1$. Now the balls of radius 1 around the words do not touch, and each holds $n$ words: $2^k\cdot n\le2^{n-1}$, so $n\le2^{r-1}$ ✓. $\blacksquare$
. $k=64$: $r=7$ memberi $64<71$ ✗, $r=8$ memberi $128\ge72$ ✓. ¦ $k=64$: $r=7$ gives $64<71$ ✗, $r=8$ gives $128\ge72$ ✓.
}
{= Baris terakhir keluarannya: dari 9623 kata dengan **tiga** bit salah, 5550 "diperbaiki" jadi kata yang salah. Kenapa kira-kira segitu? ¦ The last line of the output: of 9623 words with **three** wrong bits, 5550 were "corrected" into a wrong word. Why about that many?
. Tiga kolom ganjil dijumlahkan jadi ganjil. Ada 128 pola ganjil, dan 72 di antaranya kolom: $\frac{72}{128}=56\%$. Simulasinya 57.7% ✓. ¦ Three odd columns add up to an odd one. There are 128 odd patterns, of which 72 are columns: $\frac{72}{128}=56\%$. The simulation says 57.7% ✓.
. Karena itu memori server membaca semuanya secara berkala (**scrubbing**): memperbaiki satu sebelum yang kedua datang. ¦ This is why server memory is read through regularly (**scrubbing**): repair one before the second comes.
}
# Satu prosesor yang jadi banyak ¦ One processor that becomes many
. Mesin virtual juga soal menahan akibat: sistem tamu harus percaya ia sendirian. Cara tercepat: jalankan instruksinya langsung, di mode tanpa hak istimewa, dan tangkap yang berbahaya. ¦ Virtual machines are also about containing effects: the guest must believe it is alone. The fastest way: run its instructions directly, in unprivileged mode, and catch the dangerous ones.
{! (Popek dan Goldberg, 1974) Sebut instruksi **sensitif** kalau ia mengubah sumber daya mesin, atau hasilnya bergantung pada mode atau letaknya. Sebut **istimewa** kalau ia trap di mode pengguna. Kalau semua yang sensitif itu istimewa, tangkap-dan-tiru memberi mesin virtual yang setia. ¦ (Popek and Goldberg, 1974) Call an instruction **sensitive** if it changes machine resources, or if its result depends on the mode or on location. Call it **privileged** if it traps in user mode. If all sensitive instructions are privileged, trap-and-emulate gives a faithful virtual machine.
. **Asumsi:** satu inti; memori tamu dipetakan inang; waktu nggak dihitung sebagai bagian dari kesetiaan. ¦ **Assumptions:** one core; the host maps guest memory; timing does not count towards faithfulness.
. Simpan keadaan maya $V$ (mode dan register istimewa tamu) di memori inang. Klaim: sesudah tiap instruksi tamu, register + memori + $V$ sama dengan mesin asli. Induksi: ¦ Keep a virtual state $V$ (the guest's mode and privileged registers) in host memory. Claim: after each guest instruction, registers + memory + $V$ equal the bare machine. By induction:
* Instruksi yang nggak sensitif: hasilnya nggak bergantung pada mode atau letak, jadi sama ✓. ¦ An instruction that is not sensitive: its result depends on neither mode nor location, so it is the same ✓.
* Yang sensitif: ia istimewa, jadi trap. Inang membaca $V$, menghitung hasil yang akan diberikan mesin asli, dan memperbarui $V$ ✓. $\blacksquare$ ¦ A sensitive one: it is privileged, so it traps. The host reads $V$, computes what the bare machine would have done, and updates $V$ ✓. $\blacksquare$
. **Batas berlakunya:** x86 yang asli melanggar syaratnya. ‹popf› diam-diam mengabaikan bit interupsi di mode pengguna: sensitif, tapi nggak trap. VMware harus menerjemahkan kodenya saat jalan, sampai Intel dan AMD menambah mode baru di 2005. ¦ **Where it stops:** original x86 broke the condition. ‹popf› silently ignores the interrupt bit in user mode: sensitive, but it does not trap. VMware had to translate code as it ran, until Intel and AMD added a new mode in 2005.
}
# Tantangan ¦ Challenges
{ (Seberapa sering menggosok?) Memori $10^{9}$ kata 72 bit, dan tiap bit terbalik dengan laju $10^{-14}$ per jam. Berapa kata yang mendapat **dua** kesalahan per tahun tanpa dan dengan pembacaan ulang tiap hari? ¦ (How often to scrub?) A memory has $10^{9}$ words of 72 bits, each bit flipping at $10^{-14}$ per hour. How many words get **two** errors per year without and with a daily scrub?
. Peluang dua di satu kata selama $T$: $\frac{(72\cdot10^{-14}T)^2}2$. Setahun, $T=8760$: $\frac{(6.31\cdot10^{-9})^2}2=1.99\cdot10^{-17}$, kali $10^9$: $2\cdot10^{-8}$. ¦ The chance of two in a word during $T$: $\frac{(72\cdot10^{-14}T)^2}2$. For a year, $T=8760$: $\frac{(6.31\cdot10^{-9})^2}2=1.99\cdot10^{-17}$, times $10^9$: $2\cdot10^{-8}$.
. Tiap hari: 365 selang yang masing-masing 365 kali lebih pendek: 365 kali lebih jarang. Untuk kesalahan bebas itu berlebihan. Yang ditakuti kesalahan yang **bersama**: satu chip DRAM yang mati merusak 4 bit di tiap kata. Karena itu ada kode yang bekerja per simbol. $\blacksquare$ ¦ Daily: 365 intervals, each 365 times shorter: 365 times rarer. For independent errors that is overkill. What people fear are errors that come **together**: one dead DRAM chip ruins 4 bits of every word. Hence codes that work on symbols. $\blacksquare$
}
{ (Disk kedua) Dua disk cermin, masing-masing gagal dengan laju $\lambda$, dan yang gagal diganti dan disalin dengan laju $\mu\gg\lambda$. Turunkan waktu rata-rata sampai datanya hilang. Hitung untuk MTTF $10^6$ jam dan penyalinan 20 jam. ¦ (The second disk) Two mirrored disks each fail at rate $\lambda$, and a failed one is replaced and copied at rate $\mu\gg\lambda$. Derive the mean time until data is lost. Evaluate for an MTTF of $10^6$ hours and a copying time of 20 hours.
. $T_2$ dari dua yang sehat, $T_1$ dari satu: $T_2=\frac1{2\lambda}+T_1$, $T_1=\frac1{\lambda+\mu}+\frac\mu{\lambda+\mu}T_2$. ¦ $T_2$ from two healthy disks, $T_1$ from one: $T_2=\frac1{2\lambda}+T_1$, $T_1=\frac1{\lambda+\mu}+\frac\mu{\lambda+\mu}T_2$.
. Selesaikan: $T_2=\frac{3\lambda+\mu}{2\lambda^2}\approx\frac\mu{2\lambda^2}=\frac{10^{12}}{40}=2.5\cdot10^{10}$ jam. Hampir 3 juta tahun, kalau gagalnya memang bebas: dua disk dari kotak yang sama nggak begitu. $\blacksquare$ ¦ Solve: $T_2=\frac{3\lambda+\mu}{2\lambda^2}\approx\frac\mu{2\lambda^2}=\frac{10^{12}}{40}=2.5\cdot10^{10}$ hours. Nearly 3 million years, if failures really are independent: two disks from one box are not. $\blacksquare$
}
{ (Yang sensitif dan diam) Bayangkan RISC-V di mana ‹csrr rd, mstatus› di mode pengguna memberi nilai yang sungguhan tanpa trap. Tunjukkan bagaimana sistem tamu bisa tahu ia di dalam mesin virtual, dan apa yang dilakukan RISC-V sebenarnya. ¦ (Sensitive and silent) Imagine a RISC-V where ‹csrr rd, mstatus› in user mode returns the real value without a trap. Show how a guest can find out that it runs inside a virtual machine, and what RISC-V really does.
. Tamu mengira ia di mode mesin dan menulis ‹mstatus› (trap, ditiru ke $V$), lalu membacanya: ia mendapat nilai milik inang, yang berbeda. Induksinya putus di langkah pertama. ¦ The guest believes it is in machine mode and writes ‹mstatus› (a trap, emulated into $V$), then reads it: it gets the host's value, which differs. The induction breaks at the first step.
. Di RISC-V tiap akses CSR tanpa hak itu ilegal dan trap. Nomor CSR-nya sendiri memuat hak yang dibutuhkan ✓. $\blacksquare$ ¦ In RISC-V any CSR access without the right is illegal and traps. The CSR's number itself contains the privilege it requires ✓. $\blacksquare$
}
? Sistem dari 4 komponen dengan 50, 100, 150, dan 200 FIT. MTTF-nya? ¦ A system of 4 components with 50, 100, 150 and 200 FIT. Its MTTF?
+ $2\cdot10^6$ jam ¦ $2\cdot10^6$ hours
- $5\cdot10^6$ jam ¦ $5\cdot10^6$ hours
- $8\cdot10^6$ jam ¦ $8\cdot10^6$ hours
- $2\cdot10^7$ jam ¦ $2\cdot10^7$ hours
^ $\frac{10^9}{500}$. ¦ $\frac{10^9}{500}$.
? $R=0.9$. Keandalan TMR? ¦ $R=0.9$. The reliability of TMR?
+ 0.972
- 0.999
- 0.9
- 0.729
^ $3\cdot0.81-2\cdot0.729$. ¦ $3\cdot0.81-2\cdot0.729$.
? Paling sedikit berapa bit cek untuk memperbaiki satu dan mengenali dua di 32 bit data? ¦ At least how many check bits correct one and recognise two in 32 data bits?
+ 7
- 6
- 8
- 5
^ $2^6=64\ge39$, sedangkan $2^5=32<38$. ¦ $2^6=64\ge39$, while $2^5=32<38$.
? Kenapa jumlah dua kolom ganjil nggak pernah dikira satu bit salah? ¦ Why is the sum of two odd columns never taken for a single wrong bit?
+ Jumlahnya punya banyaknya angka 1 yang genap ¦ The sum has an even number of ones
- Jumlahnya selalu nol ¦ The sum is always zero
- Jumlahnya selalu lebih besar ¦ The sum is always larger
- Dekodernya menghitung dua kali ¦ The decoder counts twice
^ Paritas menjaga keduanya terpisah. ¦ Parity keeps the two apart.
? Instruksi mana yang menghalangi tangkap-dan-tiru? ¦ Which instruction prevents trap-and-emulate?
+ Yang sensitif tapi nggak trap ¦ A sensitive one that does not trap
- Yang istimewa tapi nggak sensitif ¦ A privileged one that is not sensitive
- Yang trap di mode pengguna ¦ One that traps in user mode
- Yang cuma menghitung ¦ One that only computes
^ Inang nggak pernah mendapat giliran. ¦ The host never gets its turn.
? TMR tanpa perbaikan, waktu misi jauh lebih panjang dari MTTF satu salinan. Dibanding satu salinan? ¦ TMR without repair, on a mission much longer than one copy's MTTF. Compared with one copy?
+ Lebih buruk ¦ Worse
- Lebih baik ¦ Better
- Sama ¦ The same
- Tiga kali lebih baik ¦ Three times better
^ $R<\frac12$. ¦ $R<\frac12$.
`),

lesson('al-saraf', 'al-data', 'Akselerator deep learning ¦ Deep-learning accelerators', 'Array sistolik, dan kenapa memindahkan angka lebih mahal daripada mengalikannya. ¦ Systolic arrays, and why moving a number costs more than multiplying it.', String.raw`
. Hampir semua kerja di jaringan saraf adalah perkalian matriks: jutaan "kalikan, lalu tambahkan" yang sudah diketahui sebelumnya. Prosesor umum menghabiskan sebagian besar energinya untuk mengambil instruksi dan mengacak urutannya. Di sini nggak ada yang perlu diacak. ¦ Nearly all work in neural networks is matrix multiplication: millions of "multiply, then add" known in advance. A general processor spends most of its energy fetching instructions and reordering them. Here there is nothing to reorder.
# Sebuah grid yang berdenyut ¦ A grid that pulses
@ al-sistolik Array 3 × 3. Baris A masuk dari kiri, kolom B dari atas, masing-masing terlambat satu clock dari tetangganya. ¦ A 3 × 3 array. Rows of A enter from the left, columns of B from the top, each one clock later than its neighbour.
{! (Semuanya bertemu) Kalau $a_{ik}$ masuk dari kiri ke baris $i$ di clock $i+k$, dan $b_{kj}$ dari atas ke kolom $j$ di clock $j+k$, dan keduanya maju satu sel per clock, maka sel $(i,j)$ menghitung tepat $\sum_ka_{ik}b_{kj}$, dan semuanya selesai sesudah $K+R+C-2$ clock. ¦ (They all meet) If $a_{ik}$ enters row $i$ from the left in clock $i+k$, and $b_{kj}$ enters column $j$ from the top in clock $j+k$, and both advance one cell per clock, then cell $(i,j)$ computes exactly $\sum_ka_{ik}b_{kj}$, and everything is done after $K+R+C-2$ clocks.
. **Asumsi:** semua indeks mulai dari 0, array $R\times C$, $k<K$, dan nol masuk di luar itu. ¦ **Assumptions:** all indices start at 0, an $R\times C$ array, $k<K$, and zeros enter otherwise.
. $a_{ik}$ sampai di kolom $j$ di clock $i+k+j$. $b_{kj}$ sampai di baris $i$ di clock $j+k+i$. Sama ✓. ¦ $a_{ik}$ reaches column $j$ in clock $i+k+j$. $b_{kj}$ reaches row $i$ in clock $j+k+i$. The same ✓.
. $a_{ik}$ dan $b_{k'j}$ dengan $k\ne k'$ tiba di clock yang berbeda, jadi nggak pernah dikalikan ✓. Pertemuan terakhir di $(R-1)+(C-1)+(K-1)$, clock ke-$(K+R+C-2)$ ✓. $\blacksquare$ ¦ $a_{ik}$ and $b_{k'j}$ with $k\ne k'$ arrive in different clocks, so they are never multiplied ✓. The last meeting is in $(R-1)+(C-1)+(K-1)$, clock number $K+R+C-2$ ✓. $\blacksquare$
}
$ modern/systolic.sv
> systolic
. Versi pertama kode ini salah di hampir semua hasil. Penyebabnya ‹sum <= clear ? '0 : sum + a_in * b_in›: ‹'0› itu tak bertanda, dan satu operan tak bertanda membuat **seluruh** ekspresinya tak bertanda, termasuk perkaliannya. Pengujinya, yang menghitung dengan ‹int›, langsung menemukannya. ¦ The first version of this code got nearly every result wrong. The cause was ‹sum <= clear ? '0 : sum + a_in * b_in›: ‹'0› is unsigned, and one unsigned operand makes the **whole** expression unsigned, multiplication included. The testbench, which computes with ‹int›, caught it at once.
{= Cocokkan 40% dan 94% di keluarannya. Kenapa matriks yang panjang jauh lebih baik? ¦ Check the 40% and 94% in the output. Why are long matrices so much better?
. $4\times4$, $K=4$: $\frac{K}{K+2N-2}=\frac4{10}$ ✓. $8\times8$, $K=256$: $\frac{256}{270}=94.8\%$, dipotong jadi 94 ✓. ¦ $4\times4$, $K=4$: $\frac{K}{K+2N-2}=\frac4{10}$ ✓. $8\times8$, $K=256$: $\frac{256}{270}=94.8\%$, cut to 94 ✓.
. $2N-2$ clock itu waktu gelombangnya masuk dan keluar. Array 256 × 256 butuh $K$ ribuan, atau dua matriks yang diumpankan tepat berurutan. ¦ The $2N-2$ clocks are the wave moving in and out. A 256 × 256 array needs $K$ in the thousands, or two matrices fed back to back.
}
# Yang mahal itu jalannya ¦ Moving is what costs
. Perkiraan dari chip Eyeriss (2016), relatif terhadap satu kali-tambah: register di sel 1, tetangga 2, penyimpan besar di chip 6, DRAM 200. Jadi pertanyaannya bukan berapa perkalian, tapi **seberapa sering tiap angka diambil**. ¦ Estimates from the Eyeriss chip (2016), relative to one multiply-add: a register in the cell 1, a neighbour 2, the large on-chip buffer 6, DRAM 200. So the question is not how many multiplications, but **how often each number is fetched**.
$ modern/flow.py
> flow
{! (Pemakaian ulang) Untuk $A\,(n\times k)$ kali $B\,(k\times m)$ di array $R\times C$ dengan hasil yang tetap di sel, penyimpan besar melayani $\frac{nkm}C$ bacaan $A$, $\frac{nkm}R$ bacaan $B$, dan $nm$ hasil, kalau ukurannya habis dibagi. ¦ (Reuse) For $A\,(n\times k)$ times $B\,(k\times m)$ on an $R\times C$ array where results stay in the cells, the large buffer serves $\frac{nkm}C$ reads of $A$, $\frac{nkm}R$ reads of $B$, and $nm$ results, if the sizes divide evenly.
. **Asumsi:** tiap angka yang masuk dari tepi diteruskan ke seluruh baris atau kolomnya. ¦ **Assumption:** each number entering at the edge is passed along its whole row or column.
. Satu petak hasil $R\times C$ butuh $Rk$ angka $A$ dan $Ck$ angka $B$. Ada $\frac{nm}{RC}$ petak ✓. Jumlahnya per perkalian: $\frac1R+\frac1C+\frac1k$ ✓. $\blacksquare$ ¦ One $R\times C$ tile of results needs $Rk$ numbers of $A$ and $Ck$ of $B$. There are $\frac{nm}{RC}$ tiles ✓. In all, per product: $\frac1R+\frac1C+\frac1k$ ✓. $\blacksquare$
. Dengan $RC$ yang tetap, jumlah itu paling kecil untuk array persegi, karena $\frac1R+\frac1C\ge\frac2{\sqrt{RC}}$. ¦ With $RC$ fixed, this is least for a square array, since $\frac1R+\frac1C\ge\frac2{\sqrt{RC}}$.
}
{= Cek tabelnya untuk hasil yang tetap: $n=128$, $k=256$, $m=64$, array 16 × 16. ¦ Check the table for results that stay: $n=128$, $k=256$, $m=64$, a 16 × 16 array.
. $\frac{2097152}{16}=131072$ untuk $A$ dan $B$, dan $128\cdot64=8192$ hasil ✓. Energinya $6\left(\frac18+\frac1{256}\right)=0.77$ per perkalian ✓, dari 24 tanpa array. ¦ $\frac{2097152}{16}=131072$ for $A$ and $B$, and $128\cdot64=8192$ results ✓. The energy is $6\left(\frac18+\frac1{256}\right)=0.77$ per product ✓, down from 24 without an array.
. Waktunya: 32 petak $\times(256+30)=9152$ ✓. ¦ The time: 32 tiles $\times(256+30)=9152$ ✓.
}
. **Bobot yang tetap** (dipakai TPU pertama) menahan $B$ di sel. $B$ jadi hampir gratis, tapi jumlah sementaranya bolak-balik. Mana yang menang bergantung pada bentuk matriksnya, dan memilihnya untuk tiap lapisan adalah pekerjaan kompilator. ¦ **Weights that stay** (used by the first TPU) keep $B$ in the cells. $B$ becomes almost free, but partial sums travel back and forth. Which wins depends on the shape of the matrices, and choosing for each layer is the compiler's job.
# Atap ¦ The roofline
{! (Dua atap) Mesin dengan $P$ operasi per detik dan bandwidth memori $\beta$ byte per detik menjalankan program dengan intensitas $I$ operasi per byte paling cepat $\min(P,\beta I)$. ¦ (Two roofs) A machine with $P$ operations per second and memory bandwidth $\beta$ bytes per second runs a program of intensity $I$ operations per byte at no more than $\min(P,\beta I)$.
. **Asumsi:** hitungan dan pemindahan boleh sepenuhnya bersamaan. ¦ **Assumption:** computing and moving may overlap completely.
. $W$ operasi butuh paling sedikit $\frac WP$ untuk menghitung dan $\frac W{I\beta}$ untuk memindahkan. Waktunya paling sedikit yang lebih besar ✓. $\blacksquare$ ¦ $W$ operations take at least $\frac WP$ to compute and $\frac W{I\beta}$ to move. The time is at least the larger ✓. $\blacksquare$
}
& al-atap Kecepatan tertinggi (Tera operasi per detik) terhadap $\log_2$ intensitas, puncak 100. Penggeser: bandwidth dalam TB per detik. ¦ The highest speed (tera-operations per second) against $\log_2$ of the intensity, peak 100. Slider: bandwidth in TB per second.
# Tantangan ¦ Challenges
{ (Berapa bit untuk jumlahnya?) Masukan dan bobot 8 bit bertanda, $K$ suku. Buktikan bahwa $16+\lceil\log_2K\rceil$ bit selalu cukup. Bagaimana untuk $K=256$, dan kenapa array kita dengan 24 bit aman? ¦ (How many bits for the sum?) Inputs and weights are signed 8-bit numbers, with $K$ terms. Prove that $16+\lceil\log_2K\rceil$ bits always suffice. What about $K=256$, and why is our array with 24 bits safe?
. $|ab|\le2^{14}$, jadi $|\text{jumlah}|\le K2^{14}\le2^{14+\lceil\log_2K\rceil}$, dan itu muat di $16+\lceil\log_2K\rceil$ bit bertanda, dengan sisa satu bit ✓. ¦ $|ab|\le2^{14}$, so $|\text{sum}|\le K2^{14}\le2^{14+\lceil\log_2K\rceil}$, which fits in $16+\lceil\log_2K\rceil$ signed bits, with a bit to spare ✓.
. $K=256$: 24 ✓. $\blacksquare$ ¦ For $K=256$: 24 ✓. $\blacksquare$
}
{ (Petak dan penyimpan) Matriks $n\times n$ dikalikan lewat penyimpan $M$ angka. Dari [batas bawah](#/chips/lessons/al-cache), berapa intensitas paling tinggi (perkalian per angka yang dipindah dari DRAM)? Chip dengan $10^{14}$ perkalian per detik, angka 1 byte, dan DRAM 100 GB per detik: berapa $M$ paling sedikit? ¦ (Tiles and buffers) $n\times n$ matrices are multiplied through a buffer of $M$ numbers. From [the lower bound](#/chips/lessons/al-cache), what is the highest intensity (products per number moved from DRAM)? A chip with $10^{14}$ products per second, 1-byte numbers and DRAM of 100 GB per second: what is the least $M$?
. Paling banyak $2\sqrt2\sqrt M$ perkalian per angka (untuk $n$ besar). ¦ At most $2\sqrt2\sqrt M$ products per number (for large $n$).
. Butuh $\frac{10^{14}}{10^{11}}=1000$: $M\ge\left(\frac{1000}{2.83}\right)^2=125\,000$. Dengan blok biasa ($\frac{\sqrt M}{2\sqrt3}$ per angka): 12 juta. TPU pertama punya 24 MiB, dan sekarang kamu tahu kenapa. $\blacksquare$ ¦ It needs $\frac{10^{14}}{10^{11}}=1000$: $M\ge\left(\frac{1000}{2.83}\right)^2=125\,000$. With plain blocks ($\frac{\sqrt M}{2\sqrt3}$ per number): 12 million. The first TPU had 24 MiB, and now you know why. $\blacksquare$
}
{ (Konvolusi itu matriks) Lapisan konvolusi: masukan $H\times W$ dengan $c$ kanal, $f$ filter $3\times3$. Berapa perkalian? Tulis sebagai satu perkalian matriks, dan jelaskan apa yang jadi mubazir. ¦ (Convolution is a matrix) A convolution layer: input $H\times W$ with $c$ channels, $f$ filters of $3\times3$. How many products? Write it as one matrix product, and explain what becomes wasteful.
. $9HWcf$ (tepinya diisi nol). ¦ There are $9HWcf$ products (edges padded with zeros).
. Tiap posisi jadi satu baris berisi $9c$ angka: $A$ berukuran $HW\times9c$, $B$ berukuran $9c\times f$. Tiap angka masukan disalin ke 9 baris: DRAM dan penyimpan membacanya 9 kali kalau perangkat kerasnya nggak tahu. Aliran data yang khusus untuk konvolusi memakainya ulang. $\blacksquare$ ¦ Each position becomes a row of $9c$ numbers: $A$ is $HW\times9c$, $B$ is $9c\times f$. Each input is copied into 9 rows: DRAM and buffer read it 9 times if the hardware does not know. Dataflows made for convolution reuse it. $\blacksquare$
}
? Array 16 × 16, $K=100$. Berapa clock per petak? ¦ A 16 × 16 array, $K=100$. How many clocks per tile?
+ 130
- 100
- 116
- 132
^ $100+32-2$. ¦ $100+32-2$.
? Di clock berapa $a_{2,5}$ sampai di sel $(2,3)$ (indeks dari 0)? ¦ In which clock does $a_{2,5}$ reach cell $(2,3)$ (indices from 0)?
+ 10
- 7
- 8
- 5
^ $2+5+3$. ¦ $2+5+3$.
? Puncak 50 T operasi per detik, bandwidth 0.5 TB per detik, $I=20$ operasi per byte. Paling cepat? ¦ Peak 50 T operations per second, bandwidth 0.5 TB per second, $I=20$ operations per byte. At best?
+ 10 T per detik ¦ 10 T per second
- 50 T per detik ¦ 50 T per second
- 25 T per detik ¦ 25 T per second
- 40 T per detik ¦ 40 T per second
^ Atap bandwidth: $0.5\cdot20$. ¦ The bandwidth roof: $0.5\cdot20$.
? Kenapa array persegi hemat untuk aliran "hasil tetap"? ¦ Why is a square array economical for the "results stay" dataflow?
+ $\frac1R+\frac1C$ paling kecil saat $R=C$ ¦ $\frac1R+\frac1C$ is least when $R=C$
- Kawatnya sama panjang ¦ All wires are equally long
- Tiap sel dipakai dua kali ¦ Each cell is used twice
- Jumlah clocknya nol ¦ It takes zero clocks
^ Dengan $RC$ yang tetap. ¦ With $RC$ fixed.
? 1 bacaan DRAM (200) lawan 6 per bacaan penyimpan. Sebuah angka dipakai 100 kali dari penyimpan. Energi per pemakaian, termasuk memuatnya sekali dan menulisnya ke penyimpan (6)? ¦ 1 DRAM read (200) against 6 per buffer read. A number is used 100 times from the buffer. The energy per use, including loading it once and writing it to the buffer (6)?
+ 8.06
- 206
- 6
- 2.06
^ $\frac{200+6+600}{100}$. ¦ $\frac{200+6+600}{100}$.
? Apa yang membuat ‹sum <= clear ? '0 : sum + a_in * b_in› salah untuk angka negatif? ¦ What makes ‹sum <= clear ? '0 : sum + a_in * b_in› wrong for negative numbers?
+ ‹'0› tak bertanda, jadi seluruh ekspresinya dihitung tak bertanda ¦ ‹'0› is unsigned, so the whole expression is computed unsigned
- Perkaliannya cuma 8 bit ¦ The product has only 8 bits
- ‹clear› datang terlambat ¦ ‹clear› arrives too late
- Penjumlahannya meluap ¦ The addition overflows
^ Aturan lebar dan tanda SystemVerilog berlaku untuk seluruh ekspresi. ¦ SystemVerilog's rules on width and sign apply to the whole expression.
`),
];
