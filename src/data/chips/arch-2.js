// Constructive computer architecture, part 2: caches, traps, virtual memory, coherence and memory order. Notation in ../notation.js; code in hdl/arch.
import { lesson } from '../notation.js';

export const ARCH_MEMORY = [
lesson('ak-cache', 'ak-memori', 'Membangun cache ¦ Building a cache', 'Empat keadaan, satu invarian, dan loop penyalin yang membuat cache nggak berguna sama sekali. ¦ Four states, one invariant, and a copying loop that makes a cache completely useless.', String.raw`
. Pipeline kita berharap memori menjawab dalam satu clock. DRAM butuh seratus. **Cache** menyimpan salinan yang baru dipakai di memori kecil yang cepat. Prosesornya nggak boleh merasakan bedanya, kecuali di waktu. ¦ Our pipeline expects memory to answer in one clock. DRAM takes a hundred. A **cache** keeps copies of what was used recently in a small fast memory. The processor must not notice, except in time.
# Mencari satu kata ¦ Finding a word
. Data disimpan per **baris**, di sini 4 kata. Alamat dibagi tiga: bit rendah memilih kata di baris, bit tengah memilih **set**, sisanya jadi **tag** yang disimpan bersama datanya. Dengan 2 **way**, tiap set punya dua tempat, dan dua tag dibandingkan sekaligus. ¦ Data is kept in **lines**, here of 4 words. The address is split in three: low bits pick the word in the line, middle bits pick the **set**, and the rest is the **tag**, stored with the data. With 2 **ways** each set has two places, and two tags are compared at once.
{= Cache 32 KiB, 8 way, baris 64 byte, alamat 40 bit. Berapa bit untuk tiap bagian, dan berapa bit tag seluruhnya? ¦ A 32 KiB cache, 8 ways, 64-byte lines, 40-bit addresses. How many bits for each part, and how many tag bits in all?
. 512 baris, 64 set. Letak dalam baris 6 bit, set 6 bit, tag $40-12=28$ bit. ¦ 512 lines, 64 sets. Offset 6 bits, set 6 bits, tag $40-12=28$ bits.
. $512\cdot28=14336$ bit, ditambah ‹valid› dan ‹dirty›. Itu 5.5% dari datanya. ¦ $512\cdot28=14336$ bits, plus ‹valid› and ‹dirty›. That is 5.5% of the data.
}
# Pengendalinya ¦ The controller
@ ak-kendali Empat keadaan cache tulis-balik. Baris yang kotor harus pulang dulu sebelum tempatnya dipakai. ¦ The four states of a write-back cache. A dirty line must go home before its place is reused.
$ arch/cache.sv
{! (Cache nggak terlihat) Definisikan isi memori yang **sebenarnya** di alamat $a$: data di cache kalau barisnya ada, selain itu data di memori. Pengendali di atas menjaga: isi itu cuma berubah oleh tulisan prosesor yang dijawab, dan tiap bacaan yang dijawab mengembalikannya. ¦ (A cache is invisible) Define the **true** contents at address $a$: the data in the cache if its line is present, otherwise the data in memory. The controller above maintains: these contents change only by an answered processor write, and every answered read returns them.
. **Asumsi:** cuma cache ini yang menyentuh memorinya, dan tag di satu set semuanya berbeda. ¦ **Assumption:** only this cache touches the memory, and the tags within a set are all different.
. Invarian tambahan: baris yang ada tapi **bersih** sama isinya dengan memori. Periksa tiap keadaan: ¦ An extra invariant: a line that is present and **clean** equals memory. Check each state:
* ‹LOOK› kena: bacaan mengambil dari baris ✓. Tulisan mengubah satu kata dan menyalakan ‹dirty›, jadi invariannya nggak menuntut apa-apa lagi ✓. ¦ ‹LOOK› with a hit: a read takes the line's word ✓. A write changes one word and sets ‹dirty›, so the invariant asks nothing more of it ✓.
* ‹BACK›: menulis baris korban ke memori. Barisnya masih ada, jadi isi sebenarnya tetap; di akhir memori = baris ✓. ¦ ‹BACK›: writes the victim to memory. The line is still present, so the true contents stay; at the end memory = line ✓.
* ‹FILL›: korbannya bersih atau sudah ditulis, jadi menghilangkannya nggak mengubah isi sebenarnya. Baris barunya sama dengan memori ✓. $\blacksquare$ ¦ ‹FILL›: the victim is clean or has been written, so dropping it does not change the true contents. The new line equals memory ✓. $\blacksquare$
. **Batas berlakunya:** asumsi pertama gagal begitu ada inti kedua. Itu [materi tersendiri](#/chips/lessons/ak-koheren). ¦ **Where it stops:** the first assumption fails as soon as there is a second core. That is [a lesson of its own](#/chips/lessons/ak-koheren).
}
> cache
# Waktu akses rata-rata ¦ Mean access time
= t=t_h+m\cdot P
. $t_h$ waktu saat kena, $m$ bagian yang meleset, dan $P$ clock **tambahan** saat meleset. Di sini $P=20$ (menunggu) $+4$ (mengisi) $+1$ (mencoba lagi) $=25$, dan 4 lagi kalau korbannya kotor. ¦ $t_h$ is the time of a hit, $m$ the share of misses, and $P$ the **extra** clocks of a miss. Here $P=20$ (waiting) $+4$ (filling) $+1$ (trying again) $=25$, and 4 more if the victim is dirty.
{= Cocokkan keempat jenis angka di tabel. ¦ Check the four kinds of number in the table.
. Berurutan: satu meleset per baris berisi 4: $1+\frac{25}4=7.25$ ✓. ¦ In a row: one miss per line of 4: $1+\frac{25}4=7.25$ ✓.
. Kolom matriks: langkahnya 64 kata, dan sesudah 64 baris matriks semuanya sudah terusir: $1+25=26$ ✓. ¦ Matrix columns: steps of 64 words, and after 64 matrix rows everything has been evicted: $1+25=26$ ✓.
. Menyalin, 1 way: bacaan dan tulisan memakai set yang sama. Tiap bacaan mengusir baris kotor (30), tiap tulisan mengusir baris bersih (26): rata-rata 28, tabelnya 27.98 karena bacaan pertama belum punya korban ✓. ¦ Copying, 1 way: reads and writes use the same set. Each read evicts a dirty line (30), each write a clean one (26): 28 on average, and the table says 27.98 because the first read has no victim ✓.
. Menyalin, 2 way: per baris dua kali meleset, satu korban kotor: $\frac{8+2\cdot25+4}8=7.75$, tabelnya 7.73 ✓. ¦ Copying, 2 ways: per line two misses and one dirty victim: $\frac{8+2\cdot25+4}8=7.75$, the table says 7.73 ✓.
}
{! (Satu terlalu banyak) Kalau sebuah loop mengunjungi $k+1$ baris yang semuanya jatuh di set yang sama, bergantian, cache $k$ way dengan LRU meleset di **setiap** akses. ¦ (One too many) If a loop visits $k+1$ lines that all fall in the same set, in turn, a $k$-way cache with LRU misses on **every** access.
. **Asumsi:** urutannya selalu sama, dan set itu nggak dipakai yang lain. ¦ **Assumption:** the order is always the same, and nothing else uses the set.
. Sesudah sebuah baris $x$ dipakai, $k$ baris lain dikunjungi sebelum $x$ lagi. Masing-masing jadi lebih baru daripada $x$. Dengan $k$ tempat, yang $k$ itu memenuhi set, dan $x$ yang paling lama nggak dipakai sudah terusir ✓. $\blacksquare$ ¦ After a line $x$ is used, $k$ other lines are visited before $x$ again. Each becomes more recent than $x$. With $k$ places those $k$ fill the set, and $x$, the least recently used, has been evicted ✓. $\blacksquare$
. Pengganti acak justru lebih baik di sini. LRU bagus untuk program yang wajar, dan paling buruk untuk loop yang sedikit terlalu besar. ¦ Random replacement does better here. LRU is good for ordinary programs, and as bad as possible for a loop that is slightly too large.
}
& ak-garis Waktu rata-rata terhadap panjang baris, untuk meleset karena belum pernah dibaca dan meleset karena tempatnya kurang. Penggeser: clock tunggu memori. ¦ Mean time against line length, with misses for data never read before and misses for lack of room. Slider: memory waiting clocks.
# Tantangan ¦ Challenges
{ (Panjang baris) Bagian meleset kira-kira $m(B)=\frac aB+cB$ untuk baris $B$ kata, dan $P=W+B$. Cari $B$ yang meminimumkan $m$, dan syarat untuk $B$ yang meminimumkan waktu. Hitung untuk $a=0.2$, $c=0.0002$, $W=60$. ¦ (Line length) The miss rate is roughly $m(B)=\frac aB+cB$ for lines of $B$ words, and $P=W+B$. Find the $B$ that minimises $m$, and the condition for the $B$ that minimises time. Evaluate for $a=0.2$, $c=0.0002$, $W=60$.
. Minimum dari $m$: $B=\sqrt{\frac ac}=31.6$. ¦ The minimum of $m$: $B=\sqrt{\frac ac}=31.6$.
. $m\cdot P=\frac{aW}B+a+cWB+cB^2$. Turunannya nol: $cW+2cB=\frac{aW}{B^2}$. Dengan $B=22$: $0.0208$ lawan $0.0248$. $B=24$: $0.0216$ lawan $0.0208$. Jadi $B\approx23.6$. ¦ $m\cdot P=\frac{aW}B+a+cWB+cB^2$. Derivative zero: $cW+2cB=\frac{aW}{B^2}$. With $B=22$: $0.0208$ against $0.0248$. $B=24$: $0.0216$ against $0.0208$. So $B\approx23.6$.
. Bagian meleset terkecil bukan waktu terkecil, karena baris panjang juga lama diisi. Di antara pangkat dua, $B=16$ memberi 1.193 dan $B=32$ memberi 1.164 clock tambahan: 32. $\blacksquare$ ¦ The lowest miss rate is not the lowest time, since long lines also take long to fill. Among powers of two, $B=16$ gives 1.193 and $B=32$ gives 1.164 extra clocks: 32. $\blacksquare$
}
{ (Tulis langsung atau tulis balik) Sebuah program menulis tiap kata di suatu baris rata-rata $w$ kali sebelum baris berisi $B$ kata itu terusir. Kapan tulis-balik memindahkan lebih sedikit data ke memori? Kenapa cache L1 di sebagian prosesor tetap tulis-langsung? ¦ (Write-through or write-back) A program writes to a line of $B$ words $w$ times in total before the line is evicted. When does write-back move less data to memory? Why do some processors still have write-through L1 caches?
. Tulis-langsung: $w$ kata. Tulis-balik: $B$ kata (seluruh baris). Tulis-balik menang kalau $w>B$, atau kalau cuma kata yang kotor yang dikirim, selalu. ¦ Write-through: $w$ words. Write-back: $B$ words (the whole line). Write-back wins if $w>B$, or always, if only the dirty words are sent.
. Alasannya bukan lalu lintas: baris L1 yang nggak pernah kotor boleh dibuang kapan saja, jadi galat memori di L1 cukup dideteksi, dan koherensinya bisa ditangani L2. $\blacksquare$ ¦ The reason is not traffic: an L1 line that is never dirty may be dropped at any time, so memory errors in L1 only need detecting, and L2 can take care of coherence. $\blacksquare$
}
{ (Yang meleset dua kali) Sebuah load meleset, dan load berikutnya ke baris yang sama datang 3 clock kemudian. Cache di atas menahan prosesor. Rancang yang bisa terus jalan. Apa yang harus diingat, dan apa yang terjadi kalau tempat ingatannya habis? ¦ (Missing twice) A load misses, and the next load to the same line comes 3 clocks later. The cache above stops the processor. Design one that keeps going. What must it remember, and what happens when that room runs out?
. Tabel baris yang sedang dijemput (MSHR): alamat baris, dan daftar (register tujuan, letak kata). Load kedua menemukan barisnya di tabel dan cuma menambah daftar: nggak ada permintaan kedua ke memori. ¦ A table of lines being fetched (MSHRs): the line address, and a list of (destination register, word). The second load finds its line in the table and only extends the list: no second request to memory.
. Tabel atau daftarnya penuh: cache harus menahan. Hukum Little memberi ukurannya: laju meleset kali lamanya. 0.02 per clock × 100 clock = 2 rata-rata, dan yang berkelompok butuh lebih banyak. $\blacksquare$ ¦ Table or list full: the cache must stall. Little's law gives the size: miss rate times duration. 0.02 per clock × 100 clocks = 2 on average, and bursts need more. $\blacksquare$
}
? Cache 16 KiB, 4 way, baris 32 byte. Berapa set? ¦ A 16 KiB cache, 4 ways, 32-byte lines. How many sets?
+ 128
- 512
- 64
- 4096
^ 512 baris dibagi 4. ¦ 512 lines divided by 4.
? $t_h=2$, $m=3\%$, $P=80$. Waktu rata-rata? ¦ $t_h=2$, $m=3\%$, $P=80$. The mean time?
+ 4.4
- 2.4
- 82
- 2.03
^ $2+0.03\cdot80$.
? Kenapa menyalin 2048 kata nggak pernah kena di cache 1 way itu? ¦ Why did copying 2048 words never hit in that 1-way cache?
+ Sumber dan tujuannya saling mengusir dari set yang sama ¦ Source and destination evict each other from the same set
- Cachenya terlalu kecil untuk 2048 kata ¦ The cache is too small for 2048 words
- Tulisan nggak disimpan di cache ¦ Writes are not cached
- Memorinya terlalu lambat ¦ Memory is too slow
^ Di 2 way kedua baris muat berdampingan. ¦ With 2 ways both lines fit side by side.
? Kapan baris korban harus ditulis ke memori? ¦ When must a victim line be written to memory?
+ Kalau ia kotor ¦ If it is dirty
- Selalu ¦ Always
- Kalau ia bersih ¦ If it is clean
- Kalau setnya penuh ¦ If its set is full
^ Yang bersih sudah sama dengan memori. ¦ A clean one already equals memory.
? Loop membaca 9 baris yang jatuh di satu set, bergantian. Cache 8 way LRU. Bagian yang kena? ¦ A loop reads 9 lines that fall in one set, in turn. An 8-way LRU cache. The hit rate?
+ 0%
- 89%
- 50%
- 12.5%
^ Satu terlalu banyak. ¦ One too many.
? Apa yang dibuktikan "isi sebenarnya"? ¦ What does the "true contents" argument prove?
+ Program nggak bisa membedakan ada atau nggaknya cache lewat datanya ¦ A program cannot tell from its data whether there is a cache
- Cache mempercepat program ¦ The cache speeds programs up
- Bagian yang kena tinggi ¦ The hit rate is high
- Pengendalinya nggak pernah macet ¦ The controller never gets stuck
^ Waktu tetap bisa membedakannya, dan itu celah keamanan. ¦ Time can still tell, and that is a security hole.
`),

lesson('ak-trap', 'ak-memori', 'Trap yang presisi ¦ Precise traps', 'Instruksi yang nggak ada bisa ditambahkan dengan perangkat lunak, asal prosesornya berhenti di tempat yang tepat. ¦ A missing instruction can be added in software, provided the processor stops in exactly the right place.', String.raw`
. ‹lw› ke alamat yang nggak ada, instruksi yang nggak dikenal, ‹ecall› ke sistem operasi. Di semua kasus itu perangkat keras menyerahkan kendali ke **handler**. Handler cuma bisa bekerja kalau keadaan yang ia lihat masuk akal. ¦ An ‹lw› to an address that does not exist, an unknown instruction, an ‹ecall› to the operating system. In all these cases the hardware hands control to a **handler**. The handler can only work if the state it sees makes sense.
# Presisi ¦ Precision
. Trap **presisi** di instruksi $I$ berarti: semua yang lebih tua dari $I$ sudah selesai, dan $I$ serta semua yang lebih muda belum mengubah apa pun. Persis keadaan mesin ISA sebelum $I$. ¦ A trap at instruction $I$ is **precise** if everything older than $I$ has finished, and $I$ and everything younger have changed nothing. Exactly the state of the ISA machine before $I$.
{! (Titik commit) Pipeline berurutan memberi trap presisi kalau: (1) sebab trap dibawa bersama instruksinya dan baru ditindak di tahap terakhir, (2) register dan CSR cuma ditulis di tahap terakhir, dan (3) tulisan ke memori ditahan selama ada instruksi lebih tua yang masih bisa trap. ¦ (The commit point) An in-order pipeline gives precise traps if: (1) the cause of a trap travels with its instruction and is acted on only in the last stage, (2) registers and CSRs are written only in the last stage, and (3) a memory write is held back while an older instruction may still trap.
. **Asumsi:** instruksi sampai di tahap terakhir dalam urutan program. ¦ **Assumption:** instructions reach the last stage in program order.
. Saat $I$ di tahap terakhir, semua yang lebih tua sudah lewat situ, jadi tulisannya sudah masuk ✓. ¦ When $I$ is in the last stage, everything older has passed through it, so its writes have landed ✓.
. Yang lebih muda ada di tahap sebelumnya. Menurut (2) belum menulis register, menurut (3) belum menulis memori. Semuanya dimatikan ✓. ¦ Everything younger is in earlier stages. By (2) it has not written registers, by (3) it has not written memory. All of it is killed ✓.
. (1) dibutuhkan karena sebabnya bisa ketahuan nggak berurutan: ‹lw› yang gagal di tahap hitung lebih muda daripada instruksi ilegal di tahap memori. Bertindak langsung akan melaporkan yang salah ✓. $\blacksquare$ ¦ (1) is needed since causes can be found out of order: an ‹lw› failing in execute is younger than an illegal instruction in memory. Acting at once would report the wrong one ✓. $\blacksquare$
}
. Di ‹pipe.sv› syarat ketiga adalah satu baris, ‹d_we›: tahap memori nggak menulis kalau instruksi di tahap terakhir sedang trap. ¦ In ‹pipe.sv› the third condition is one line, ‹d_we›: the memory stage does not write if the instruction in the last stage is trapping.
# Bug yang nggak terlihat ¦ The bug that did not show
. Untuk menguji ujinya, aku menghapus syarat ketiga itu dengan sengaja (‹IMPRECISE›). 40 program acak, 17 ribu instruksi: **nggak ada perbedaan**. Kenapa? ¦ To test the test, that third condition was removed on purpose (‹IMPRECISE›). 40 random programs, 17 thousand instructions: **no difference**. Why?
. Store yang terlalu cepat itu selalu instruksi tepat sesudah yang trap. Handler mengembalikan ke $pc+4$, jadi store itu dijalankan **lagi**, dengan nilai dan alamat yang sama. Menulis dua kali sama dengan sekali. ¦ The store that ran too early is always the instruction right after the trapping one. The handler returns to $pc+4$, so that store is executed **again**, with the same value and address. Writing twice equals writing once.
. Kesalahannya baru terlihat kalau handler **membaca** memori. Setelah handlernya diberi beberapa ‹lw›, bug yang sama ketemu di program pertama, instruksi ke-16: ¦ The mistake shows only if the handler **reads** memory. Once the handler got a few ‹lw›s, the same bug was found in the first program, at instruction 16:
> pipe_random
! Uji yang lulus cuma berarti sesuatu kalau kamu tahu bug apa yang akan membuatnya gagal. Masukkan bug, dan lihat. [Proyek akhir](#/chips/lessons/pa-uji) mengukurnya untuk ratusan bug. ¦ A passing test means something only if you know which bugs would make it fail. Put bugs in, and look. [The final project](#/chips/lessons/pa-uji) measures this for many bugs.
# Instruksi dari perangkat lunak ¦ Instructions made of software
{! (Emulasi) Misalkan program $P$ memakai instruksi $X$ yang nggak dimiliki prosesor. Kalau trapnya presisi, dan handlernya menghitung efek $X$, mengembalikan semua register dan memori lain, lalu kembali ke $pc+4$, maka $P$ melihat hasil yang sama seperti di prosesor yang punya $X$. ¦ (Emulation) Let program $P$ use an instruction $X$ that the processor lacks. If traps are precise, and the handler computes the effect of $X$, restores all other registers and memory, and returns to $pc+4$, then $P$ sees the same results as on a processor that has $X$.
. **Asumsi:** $P$ nggak membaca memori yang dipinjam handler, dan nggak mengukur waktu. ¦ **Assumption:** $P$ does not read the memory the handler borrows, and does not measure time.
. Induksi pada instruksi $P$. Instruksi biasa: sama ✓. Untuk $X$: karena presisi, handler mulai dari tepat keadaan sebelum $X$. Ia berakhir di keadaan itu dengan efek $X$ dan $pc+4$, yaitu keadaan sesudah $X$ ✓. $\blacksquare$ ¦ Induction on the instructions of $P$. Ordinary ones: equal ✓. For $X$: by precision the handler starts from exactly the state before $X$. It ends in that state plus the effect of $X$ and $pc+4$, which is the state after $X$ ✓. $\blacksquare$
}
$ arch/emulate.s
> pipe_trap
{= Berapa clock harga satu ‹mul› yang diemulasi, dibanding pengali Booth 17 clock? ¦ What does one emulated ‹mul› cost in clocks, compared with a 17-clock Booth multiplier?
. Tanpa handler programnya 8 instruksi pembuka dan $20\cdot4$ di loop, lalu 2: sekitar 90 instruksi, dan 20 ‹mul› di antaranya trap. Sisanya, 691 instruksi, ada di handler: $\approx35$ per ‹mul›. ¦ Without the handler the program is 8 instructions up front, $20\cdot4$ in the loop, and then 2: about 90 instructions, of which 20 ‹mul›s trap. The other 691 instructions are in the handler: $\approx35$ per ‹mul›.
. Dengan CPI $\frac{1065}{781}=1.36$ itu sekitar 47 clock, dan perkaliannya cuma sampai $20\times20$. Untuk 32 bit penuh loopnya 32 putaran, lebih dari 200 clock. Pengali kecil membayar dirinya dengan cepat. ¦ With a CPI of $\frac{1065}{781}=1.36$ that is about 47 clocks, and these products only go up to $20\times20$. For full 32-bit numbers the loop takes 32 rounds, over 200 clocks. A small multiplier pays for itself quickly.
}
{= Trap diputuskan di tahap terakhir. Berapa clock hilang untuk masuk dan keluar handler, kalau instruksi pertama yang benar diambil di clock yang sama? ¦ Traps are decided in the last stage. How many clocks are lost entering and leaving the handler, if the first right instruction is fetched in the same clock?
. Tiga tahap di belakangnya (dekode, hitung, memori) dibuang: 3 clock saat masuk, dan 3 lagi untuk ‹mret›, yang juga diputuskan di sana. ¦ The three stages behind it (decode, execute, memory) are killed: 3 clocks on entry, and 3 more for ‹mret›, which is decided there as well.
. Enam clock nggak apa-apa untuk ‹ecall› yang jarang. Untuk [TLB yang meleset](#/chips/lessons/ak-halaman) seribu kali per milidetik, lain ceritanya. ¦ Six clocks are fine for a rare ‹ecall›. For [TLB misses](#/chips/lessons/ak-halaman) a thousand times per millisecond, that is another story.
}
# Tantangan ¦ Challenges
{ (Interupsi) Interupsi datang dari luar, bukan dari sebuah instruksi. Di mana kamu menempelkannya supaya presisi, dan apa isi ‹mepc›? Berapa lama paling buruk sampai handlernya mulai, kalau sebuah load bisa menunggu 100 clock? ¦ (Interrupts) An interrupt comes from outside, not from an instruction. Where do you attach it so that it is precise, and what goes into ‹mepc›? What is the worst delay until the handler starts, if a load can wait 100 clocks?
. Tempelkan pada instruksi yang sedang di tahap terakhir, seolah instruksi itu trap: ia nggak commit, dan ‹mepc› = PC-nya. Setelah ‹mret› ia dijalankan dari awal ✓. ¦ Attach it to the instruction in the last stage, as if that one trapped: it does not commit, and ‹mepc› = its PC. After ‹mret› it runs from the start ✓.
. Yang harus selesai dulu cuma load yang sudah keluar ke memori: 100 clock, ditambah 3 untuk pipeline. Karena itu load ke perangkat (yang punya efek samping) nggak boleh diulang, dan harus ditunggu. $\blacksquare$ ¦ Only a load already sent to memory must finish first: 100 clocks, plus 3 for the pipeline. This is why loads from devices (which have side effects) must not be repeated, and have to be waited for. $\blacksquare$
}
{ (Trap di dalam trap) Handler di ‹emulate.s› memakai ‹sw› sebelum menyimpan ‹mepc›. Apa yang terjadi kalau ‹sw› itu sendiri trap? Susun ulang supaya paling sedikit bisa dilaporkan. ¦ (A trap inside a trap) The handler in ‹emulate.s› uses ‹sw› before it saves ‹mepc›. What happens if that ‹sw› itself traps? Rearrange things so that it can at least be reported.
. ‹mepc› ditimpa oleh PC ‹sw›. Alamat kembali yang asli hilang, handlernya masuk ke dirinya sendiri dan ‹sw› yang sama trap lagi: berputar selamanya. ¦ ‹mepc› is overwritten by the PC of the ‹sw›. The original return address is lost, the handler enters itself, and the same ‹sw› traps again: forever.
. Simpan dulu ke ‹mscratch›, yang nggak bisa trap: tukar satu register dengannya, dan pakai untuk memegang alamat area simpan yang pasti sah. Kalau trap tetap terjadi saat bit "sedang di handler" menyala, lompat ke alamat berhenti khusus. $\blacksquare$ ¦ Save to ‹mscratch› first, which cannot trap: swap one register with it, and use it to hold the address of a save area known to be valid. If a trap still happens while an "in handler" bit is set, jump to a special stop address. $\blacksquare$
}
{ (Store yang sudah pergi) Supaya cepat, store yang sudah commit menunggu di **store buffer** sebelum masuk cache. Tiga clock kemudian memori melaporkan galat untuk store itu. Bisakah trapnya presisi? Apa syarat supaya masalah ini nggak muncul? ¦ (A store that has left) For speed, committed stores wait in a **store buffer** before entering the cache. Three clocks later memory reports an error for such a store. Can the trap be precise? What condition keeps this from happening?
. Nggak bisa: instruksi yang lebih muda sudah commit dan mengubah register. ¦ It cannot: younger instructions have already committed and changed registers.
. Syaratnya: semua yang **bisa** gagal harus diperiksa sebelum commit: alamat rata, terjemahan halaman, izin. Setelah commit, store nggak boleh ditolak lagi. Galat memori yang sesungguhnya dilaporkan sebagai interupsi yang nggak presisi, dan biasanya programnya dihentikan. $\blacksquare$ ¦ The condition: everything that **can** fail must be checked before the commit: alignment, translation, permission. After it, a store may no longer be refused. True memory errors are reported as imprecise interrupts, and usually end the program. $\blacksquare$
}
? Sebuah ‹lw› yang gagal ketahuan di tahap hitung, sementara instruksi ilegal yang lebih tua ada di tahap memori. Yang dilaporkan? ¦ A failing ‹lw› is noticed in execute while an older illegal instruction is in memory. Which is reported?
+ Instruksi ilegal, karena ia lebih tua ¦ The illegal instruction, since it is older
- ‹lw›, karena ketahuan lebih dulu ¦ The ‹lw›, since it was noticed first
- Keduanya ¦ Both
- Nggak ada ¦ Neither
^ Sebabnya dibawa sampai tahap terakhir. ¦ The cause travels to the last stage.
? Kenapa bug ‹IMPRECISE› nggak terlihat di uji pertama? ¦ Why did the ‹IMPRECISE› bug not show in the first test?
+ Store yang sama dijalankan lagi sesudah handler, dengan hasil yang sama ¦ The same store ran again after the handler, with the same result
- Storenya nggak pernah terjadi ¦ The store never happened
- Modelnya punya bug yang sama ¦ The model had the same bug
- Program acaknya nggak punya store ¦ The random programs had no stores
^ Tulisan yang diulang itu idempoten. ¦ A repeated write is idempotent.
? Untuk ‹ecall›, handler kembali ke mana? ¦ For an ‹ecall›, where does the handler return to?
+ ‹mepc› + 4
- ‹mepc›
- 0
- ‹mtvec›
^ Kalau ke ‹mepc›, ‹ecall› jalan lagi selamanya. ¦ Returning to ‹mepc› would run the ‹ecall› forever.
? Untuk halaman yang belum ada di memori, handler kembali ke mana? ¦ For a page not yet in memory, where does the handler return to?
+ ‹mepc›, supaya load-nya diulang ¦ ‹mepc›, so that the load is repeated
- ‹mepc› + 4 ¦ ‹mepc› + 4
- Awal program ¦ The start of the program
- ‹mtvec› ¦ ‹mtvec›
^ Sekarang halamannya ada, dan load itu berhasil. ¦ The page is there now, and the load succeeds.
? Syarat apa yang membuat emulasi ‹mul› nggak terlihat oleh program? ¦ What makes the emulation of ‹mul› invisible to the program?
+ Handler mengembalikan semua yang ia pinjam ¦ The handler restores everything it borrows
- Handler lebih cepat dari 100 clock ¦ The handler takes fewer than 100 clocks
- Program nggak punya cabang ¦ The program has no branches
- ‹mul› dipakai sekali saja ¦ ‹mul› is used only once
^ Cuma waktu yang bisa membocorkannya. ¦ Only time can give it away.
? Kenapa CSR juga ditulis di tahap terakhir? ¦ Why are CSRs written in the last stage as well?
+ Supaya instruksi yang dibuang nggak sempat mengubahnya ¦ So that a killed instruction cannot change them
- Karena CSR lambat ¦ Because CSRs are slow
- Karena cuma ada satu CSR ¦ Because there is only one CSR
- Supaya bisa di-bypass ¦ So that they can be bypassed
^ Misalnya ‹mtvec› yang salah akan mengirim trap ke mana saja. ¦ A wrong ‹mtvec›, for example, would send traps anywhere.
`),

lesson('ak-halaman', 'ak-memori', 'Memori virtual ¦ Virtual memory', 'Tiap program punya alamatnya sendiri. Harganya dua bacaan tambahan per akses, kecuali kalau kamu mengingat jawabannya. ¦ Every program has addresses of its own. The price is two extra reads per access, unless you remember the answers.', String.raw`
. Dua program sama-sama memakai alamat ‹0x1000›, dan nggak saling mengganggu. Alamat itu **virtual**. Perangkat keras menerjemahkannya ke alamat fisik lewat tabel yang diisi sistem operasi, per **halaman** 4 KiB. ¦ Two programs both use address ‹0x1000› without disturbing each other. That address is **virtual**. The hardware translates it into a physical one through a table filled by the operating system, per **page** of 4 KiB.
# Tabel bertingkat ¦ Tables in levels
. Sv32 di RISC-V memecah 32 bit jadi 10 + 10 + 12. Sepuluh bit pertama memilih entri di tabel akar, sepuluh berikutnya di tabel kedua, dan 12 bit terakhir lewat begitu saja. Tiap entri 4 byte: nomor halaman fisik dan izinnya (baca, tulis, jalankan). ¦ Sv32 in RISC-V splits 32 bits into 10 + 10 + 12. The first ten pick an entry in the root table, the next ten one in a second table, and the last 12 bits pass straight through. Each entry has 4 bytes: a physical page number and permissions (read, write, execute).
@ ak-sv32 Penelusuran Sv32: dua bacaan memori untuk satu alamat. ¦ The Sv32 walk: two memory reads for one address.
{! (Kenapa bertingkat) Program yang memakai $u$ halaman butuh paling banyak $1+u$ halaman tabel, dan paling sedikit $1+\left\lceil\frac u{1024}\right\rceil$. Tabel datar selalu butuh 1024 halaman (4 MiB). ¦ (Why levels) A program that uses $u$ pages needs at most $1+u$ pages of tables, and at least $1+\left\lceil\frac u{1024}\right\rceil$. A flat table always needs 1024 pages (4 MiB).
. **Asumsi:** halaman 4 KiB, entri 4 byte, 32 bit, $u\ge1$. ¦ **Assumption:** pages of 4 KiB, entries of 4 bytes, 32 bits, $u\ge1$.
. Akar: satu halaman. Tabel kedua dibuat cuma untuk kelompok 4 MiB yang dipakai. Tiap halaman program ada di satu kelompok: paling banyak $u$ kelompok ✓. Satu tabel melayani paling banyak 1024 halaman: batas bawahnya ✓. ¦ The root: one page. Second tables exist only for 4 MiB groups in use. Each program page is in one group: at most $u$ groups ✓. One table serves at most 1024 pages: the lower bound ✓.
. Datar: $2^{20}$ entri × 4 byte = 4 MiB, dipakai atau nggak ✓. $\blacksquare$ ¦ Flat: $2^{20}$ entries × 4 bytes = 4 MiB, used or not ✓. $\blacksquare$
}
{= Program dengan 2 MiB kode dan data di bawah, dan 64 KiB tumpukan di atas. Berapa halaman tabel? ¦ A program with 2 MiB of code and data at the bottom and a 64 KiB stack at the top. How many table pages?
. 512 halaman di kelompok pertama dan 16 di kelompok terakhir: akar + 2 tabel = 3 halaman, 12 KiB. Itu 0.6% dari memorinya, bukan 4 MiB. ¦ 512 pages in the first group and 16 in the last: root + 2 tables = 3 pages, 12 KiB. That is 0.6% of its memory, not 4 MiB.
}
# TLB
. Dua bacaan tambahan untuk setiap akses akan membuat semuanya tiga kali lebih lambat. **TLB** menyimpan beberapa terjemahan terakhir. Program yang wajar tinggal lama di halaman yang sama. ¦ Two extra reads for every access would make everything three times slower. The **TLB** keeps the last few translations. An ordinary program stays in the same page for a while.
$ arch/tlb.py
> tlb
{! (Baris lawan kolom) Matriks $n\times n$ kata, per baris di memori, dengan $n$ kelipatan pangkat dua dan $4n\le4096$. Dibaca per baris, tiap halaman meleset sekali. Dibaca per kolom, dengan TLB LRU $k$ tempat dan lebih dari $k$ halaman yang dikunjungi, setiap halaman meleset di **setiap** kolom. ¦ (Rows against columns) An $n\times n$ matrix of words, stored by rows, with $n$ a power of two and $4n\le4096$. Read along the rows, each page misses once. Read down the columns, with an LRU TLB of $k$ places and more than $k$ pages visited, every page misses in **every** column.
. **Asumsi:** matriksnya mulai di awal halaman, dan nggak ada akses lain. ¦ **Assumption:** the matrix starts at a page boundary, and there are no other accesses.
. Per baris: alamatnya naik terus, jadi tiap halaman dikunjungi sekali, berturut-turut ✓. ¦ Along rows: addresses only rise, so each page is visited once, in one stretch ✓.
. Per kolom: satu kolom melewati semua $\frac{4n^2}{4096}$ halaman, lalu kolom berikutnya mengulang dari awal dalam urutan yang sama. Itu loop dengan lebih dari $k$ anggota, dan [LRU meleset di semuanya](#/chips/lessons/ak-cache) ✓. $\blacksquare$ ¦ Down columns: one column passes through all $\frac{4n^2}{4096}$ pages, then the next column starts again in the same order. That is a loop with more than $k$ members, and [LRU misses on all of them](#/chips/lessons/ak-cache) ✓. $\blacksquare$
}
{= Cocokkan tabelnya untuk $n=512$. ¦ Check the table for $n=512$.
. 1 MiB = 256 halaman. Per baris: 256 meleset, dua bacaan masing-masing: $\frac{512}{262144}=0.0020$ ✓. ¦ 1 MiB = 256 pages. Along rows: 256 misses, two reads each: $\frac{512}{262144}=0.0020$ ✓.
. Per kolom: $256\cdot512=131072$ meleset ✓. Tiap halaman berisi dua baris matriks, jadi separuh aksesnya kena, dan bacaan tambahannya $\frac{2\cdot131072}{262144}=1$ per akses ✓. ¦ Down columns: $256\cdot512=131072$ misses ✓. Each page holds two matrix rows, so half the accesses hit, and the extra reads are $\frac{2\cdot131072}{262144}=1$ per access ✓.
. Halaman besar 4 MiB menutup seluruh matriksnya dengan satu entri. Itu sebabnya basis data dan simulasi memintanya. ¦ A large page of 4 MiB covers the whole matrix with one entry. That is why databases and simulations ask for them.
}
& ak-jangkau Bacaan tambahan per akses untuk akses acak, terhadap $\log_2$ banyaknya halaman yang dipakai. Penggeser: tempat di TLB. Lewat jangkauan TLB, biayanya naik cepat. ¦ Extra reads per access for random accesses, against $\log_2$ of the pages in use. Slider: places in the TLB. Beyond the TLB's reach, the cost rises quickly.
# Cache dan TLB sekaligus ¦ Cache and TLB at once
{! Cache bisa mulai mencari **sebelum** terjemahannya selesai, tanpa masalah dua alamat untuk satu data, kalau $\frac{\text{ukuran}}{\text{way}}\le\text{ukuran halaman}$. ¦ A cache can start looking **before** the translation is done, without the trouble of two addresses for one item, if $\frac{\text{size}}{\text{ways}}\le\text{page size}$.
. **Asumsi:** tagnya fisik, dibandingkan sesudah TLB menjawab. ¦ **Assumption:** tags are physical, compared after the TLB has answered.
. Bit untuk set dan letak kata bersama ada $\log_2\frac{\text{ukuran}}{\text{way}}$. Kalau itu paling banyak 12, semuanya dari bagian alamat yang nggak diterjemahkan, jadi sama untuk alamat virtual dan fisik ✓. ¦ The set and offset bits together number $\log_2\frac{\text{size}}{\text{ways}}$. If that is at most 12, they all come from the untranslated part, so they are the same in the virtual and the physical address ✓.
. Dua alamat virtual untuk satu data fisik karena itu jatuh di set yang sama dengan tag yang sama: satu salinan ✓. $\blacksquare$ ¦ Two virtual addresses of one physical item therefore fall in the same set with the same tag: a single copy ✓. $\blacksquare$
. Itulah alasan L1 di x86 lama sekali 32 KiB dengan 8 way: $\frac{32}8=4$ KiB, tepat di batasnya. Untuk 48 KiB dibutuhkan 12 way. ¦ This is why the L1 of x86 chips stayed at 32 KiB with 8 ways for so long: $\frac{32}8=4$ KiB, exactly at the limit. 48 KiB takes 12 ways.
}
# Tantangan ¦ Challenges
{ (Disk) Akses memori 100 ns, mengambil halaman dari SSD 100 µs. Berapa bagian akses yang boleh meleset ke SSD supaya rata-ratanya cuma 10% lebih lambat? Apa artinya untuk ukuran memori? ¦ (Disk) Memory takes 100 ns, fetching a page from an SSD 100 µs. What share of accesses may go to the SSD so that the mean is only 10% slower? What does it mean for memory size?
. $100+p\cdot10^5\le110$: $p\le10^{-4}$. Satu dari sepuluh ribu. ¦ $100+p\cdot10^5\le110$: $p\le10^{-4}$. One in ten thousand.
. Jadi memori harus memuat hampir semua halaman yang **sedang dipakai**. Begitu nggak muat, komputernya bukan 10% tapi ratusan kali lebih lambat. Peralihannya tajam, dan itu yang disebut thrashing. $\blacksquare$ ¦ So memory must hold nearly all pages **in current use**. Once it does not, the computer is not 10% but hundreds of times slower. The change is sudden, and is called thrashing. $\blacksquare$
}
{ (Tiga tingkat) Sv39 memakai 39 bit: 9 + 9 + 9 + 12 dengan entri 8 byte. Kenapa 9 dan bukan 10? Berapa bacaan untuk satu terjemahan di mesin virtual, kalau tamu dan inangnya sama-sama memakai Sv39? ¦ (Three levels) Sv39 uses 39 bits: 9 + 9 + 9 + 12 with 8-byte entries. Why 9 and not 10? How many reads does one translation take in a virtual machine, if both guest and host use Sv39?
. $\frac{4096}8=512=2^9$: tabelnya tetap pas satu halaman ✓. ¦ $\frac{4096}8=512=2^9$: a table still fits one page exactly ✓.
. Tamu: 3 bacaan tabel tamu, tapi tiap alamat tabel itu alamat fisik **tamu** dan harus diterjemahkan inang dengan 3 bacaan. Lalu hasil akhirnya juga. $3\cdot(3+1)+3=15$. Tanpa TLB, 16 kali lebih lambat. $\blacksquare$ ¦ Guest: 3 reads of guest tables, but each table address is a **guest** physical one that the host must translate with 3 reads. Then so must the final result. $3\cdot(3+1)+3=15$. Without a TLB, 16 times slower. $\blacksquare$
}
{ (Terjemahan basi) Sistem operasi mencabut izin tulis sebuah halaman di tabel. Inti lain masih punya terjemahan lamanya di TLB. Apa yang bisa salah, dan urutan langkah apa yang benar sebelum halaman itu dipakai untuk program lain? ¦ (Stale translations) The operating system removes write permission of a page in the table. Another core still has the old translation in its TLB. What can go wrong, and what is the right order of steps before that page is given to another program?
. Inti lain terus menulis ke halaman yang sudah menjadi milik program lain. Itu lubang keamanan, bukan cuma bug. ¦ The other core keeps writing to a page that now belongs to another program. That is a security hole, not just a bug.
. (1) Ubah tabelnya. (2) Kosongkan TLB sendiri (‹sfence.vma›). (3) Kirim interupsi ke semua inti yang mungkin punya. (4) Tunggu **semua** jawaban. (5) Baru pakai ulang halamannya. ¦ (1) Change the table. (2) Flush the own TLB (‹sfence.vma›). (3) Interrupt all cores that may hold it. (4) Wait for **all** answers. (5) Only then reuse the page.
. TLB nggak dijaga koheren oleh perangkat keras, dan langkah 4 yang membuatnya mahal: ribuan clock di mesin besar. $\blacksquare$ ¦ Hardware does not keep TLBs coherent, and step 4 makes it costly: thousands of clocks on a large machine. $\blacksquare$
}
? Berapa bit yang diterjemahkan di alamat 32 bit dengan halaman 4 KiB? ¦ How many bits of a 32-bit address are translated with 4 KiB pages?
+ 20
- 12
- 32
- 10
^ $32-12$.
? TLB 64 tempat, halaman 4 KiB. Jangkauannya? ¦ A TLB of 64 places, 4 KiB pages. Its reach?
+ 256 KiB
- 64 KiB
- 4 MiB
- 16 KiB
^ $64\cdot4$ KiB.
? Berapa bacaan memori tambahan saat TLB meleset di Sv32 dengan halaman biasa? ¦ How many extra memory reads does a TLB miss take in Sv32 with ordinary pages?
+ 2
- 1
- 3
- 4
^ Satu per tingkat. ¦ One per level.
? Cache 64 KiB dengan halaman 4 KiB dan tag fisik. Way paling sedikit supaya boleh diindeks sebelum diterjemahkan? ¦ A 64 KiB cache with 4 KiB pages and physical tags. The fewest ways that allow indexing before translation?
+ 16
- 8
- 4
- 2
^ $\frac{64}4$.
? Kenapa entri tabel menyimpan izin? ¦ Why do table entries hold permissions?
+ Supaya tiap akses diperiksa oleh jalur yang sama dengan terjemahannya ¦ So that every access is checked on the same path as its translation
- Supaya tabelnya lebih kecil ¦ To make the table smaller
- Supaya TLB lebih cepat ¦ To make the TLB faster
- Karena prosesor nggak punya mode lain ¦ Because the processor has no other modes
^ Nggak ada jalan ke memori yang melewatinya. ¦ There is no way to memory around it.
? TLB kena 99%, meleset butuh 2 bacaan 50 clock, cache kena 1 clock. Clock tambahan rata-rata? ¦ The TLB hits 99%, a miss takes 2 reads of 50 clocks. The mean extra clocks?
+ 1.0
- 0.5
- 100
- 2.0
^ $0.01\cdot100$.
`),

lesson('ak-koheren', 'ak-memori', 'Cache yang koheren ¦ Coherent caches', 'Setiap inti punya salinannya sendiri. Sebuah program mengunjungi semua keadaan protokolnya dan membuktikan nggak ada yang bertentangan. ¦ Every core has its own copy. A program visits every state of the protocol and proves that none contradict each other.', String.raw`
. Inti 0 dan inti 1 sama-sama menyimpan ‹x = 0›. Inti 0 menulis 1. Kalau inti 1 terus membaca 0 dari cachenya sendiri, nggak ada kunci atau antrean yang bisa bekerja. **Koherensi** mencegah itu, dan perangkat keras yang melakukannya. ¦ Core 0 and core 1 both hold ‹x = 0›. Core 0 writes 1. If core 1 keeps reading 0 from its own cache, no lock or queue can work. **Coherence** prevents that, and the hardware does it.
# Tiga keadaan ¦ Three states
| Keadaan ¦ State | Artinya ¦ Meaning | Boleh ¦ Allowed
| M (modified) | Satu-satunya salinan, mungkin beda dari memori ¦ The only copy, may differ from memory | Baca dan tulis ¦ Read and write
| S (shared) | Salinan yang sama dengan memori, mungkin banyak ¦ A copy equal to memory, perhaps many | Baca ¦ Read
| I (invalid) | Nggak punya ¦ None | Nggak ada ¦ Nothing
. Invariannya: untuk tiap baris, di setiap saat, **satu penulis atau banyak pembaca**, nggak pernah keduanya. ¦ The invariant: for each line, at every moment, **one writer or many readers**, never both.
{! Kalau invarian itu berlaku, dan tiap salinan baru diisi dengan nilai terakhir yang ditulis, maka setiap bacaan mengembalikan tulisan terakhir ke alamat itu. ¦ If that invariant holds, and each new copy is filled with the value last written, then every read returns the last write to that address.
. **Asumsi:** bacaan butuh S atau M, tulisan butuh M, dan tiap tulisan terjadi di satu saat. ¦ **Assumption:** reads need S or M, writes need M, and each write happens at one moment.
. Bagi waktu jadi masa-masa: masa menulis (ada M) dan masa membaca (nggak ada M). Di masa menulis cuma satu inti yang membaca dan menulis, dan ia melihat tulisannya sendiri ✓. ¦ Divide time into periods: writing periods (someone has M) and reading periods (nobody does). In a writing period only one core reads and writes, and it sees its own writes ✓.
. Di masa membaca nilainya nggak berubah, dan semua salinan diisi nilai dari akhir masa menulis sebelumnya ✓. $\blacksquare$ ¦ In a reading period the value does not change, and all copies were filled with the value from the end of the last writing period ✓. $\blacksquare$
. **Batas berlakunya:** itu untuk **satu** alamat. Urutan antara dua alamat adalah [soal lain](#/chips/lessons/ak-urutan). ¦ **Where it stops:** that is for **one** address. The order between two addresses is [another matter](#/chips/lessons/ak-urutan).
}
# Direktori ¦ The directory
@ ak-direktori Inti 1 ingin menulis baris yang dimiliki inti 0 dan 2. ¦ Core 1 wants to write a line held by cores 0 and 2.
. Dengan banyak inti, menyiarkan ke semuanya terlalu mahal. **Direktori** di samping memori mencatat siapa yang punya tiap baris. Yang ingin menulis bertanya ke sana; direktori menyuruh pemilik salinan melepasnya, **menunggu semua jawaban**, baru memberi izin. ¦ With many cores, broadcasting to all is too expensive. A **directory** next to memory records who has each line. Whoever wants to write asks it; the directory tells the holders to drop their copies, **waits for every answer**, and only then grants.
{= Berapa pesan untuk menulis baris yang dibagi $s$ inti lain? Dan berapa bit direktori untuk 64 inti dengan baris 64 byte? ¦ How many messages to write a line shared by $s$ other cores? And how many directory bits for 64 cores with 64-byte lines?
. Permintaan, $s$ perintah, $s$ jawaban, dan izin: $2s+2$. Tapi lamanya cuma empat perjalanan, karena yang $s$ itu bersamaan. ¦ A request, $s$ orders, $s$ answers and a grant: $2s+2$. But the time is just four trips, since those $s$ go at once.
. Satu bit per inti dan 2 bit keadaan: $\frac{66}{512}=13\%$ dari memori. Untuk 1000 inti itu lebih besar dari datanya, jadi orang mencatat kelompok inti, atau beberapa nama saja. ¦ One bit per core and 2 state bits: $\frac{66}{512}=13\%$ of memory. For 1000 cores that exceeds the data, so people record groups of cores, or just a few names.
}
# Mengunjungi semua keadaan ¦ Visiting every state
. Protokolnya kelihatan sederhana, tapi pesan-pesannya ada di jalan sementara hal lain terjadi. Manusia melewatkan kasus. Jadi biarkan komputer mencoba **semua** urutan kejadian. ¦ The protocol looks simple, but its messages are on their way while other things happen. People miss cases. So let a computer try **every** order of events.
$ arch/msi.py
> msi
{! Pencarian itu, kalau selesai, membuktikan invariannya untuk tiga cache dan satu baris, untuk setiap urutan dan setiap lama. ¦ That search, once it ends, proves the invariant for three caches and one line, for every order and every delay.
. **Asumsi:** programnya menggambarkan protokolnya dengan benar, dan tiap cache punya paling banyak satu permintaan. Itu membuat banyaknya keadaan berhingga. ¦ **Assumption:** the program describes the protocol faithfully, and each cache has at most one request under way. That keeps the number of states finite.
. Klaim: setiap keadaan yang bisa dicapai ada di ‹seen›. Kalau nggak, ambil jalan terpendek ke yang terlewat. Keadaan sebelum terakhir ada di ‹seen›, jadi pernah ada di ‹layer›, dan **semua** langkahnya dicoba, termasuk yang ini ✓. ¦ Claim: every reachable state is in ‹seen›. If not, take a shortest path to a missed one. The state before the last is in ‹seen›, so it was once in ‹layer›, and **all** its steps were tried, including this one ✓.
. ‹wrong› diperiksa di setiap anggota ‹layer›, jadi nggak ada keadaan yang bisa dicapai yang salah ✓. $\blacksquare$ ¦ ‹wrong› is checked on every member of ‹layer›, so no reachable state is wrong ✓. $\blacksquare$
. **Batas berlakunya:** itu bukan bukti untuk 64 inti. Tapi hampir semua bug protokol yang pernah dilaporkan sudah muncul dengan dua atau tiga. ¦ **Where it stops:** it is no proof for 64 cores. But nearly every protocol bug ever reported already shows with two or three.
}
. Sekarang direktori yang nggak sabar, yang memberi izin tulis tanpa menunggu pembaca: ¦ Now an impatient directory that grants a write without waiting for the readers:
> msi_bug
. Dan direktori yang benar, tapi dengan jaringan di mana dua pesan ke cache yang sama boleh saling menyalip: ¦ And the correct directory, but on a network where two messages to the same cache may overtake each other:
> msi_overtake
. Perintah "lepaskan" mendahului data yang harus dilepaskan. Cache 0 menjawab "sudah", lalu datanya sampai dan ia mengira punya salinan yang sah. Pencarian ini selalu memberi contoh **terpendek**, jadi bisa dibaca. ¦ The order to let go overtakes the very data to be let go. Cache 0 answers "done", then the data arrives and it believes it has a valid copy. This search always gives the **shortest** example, so it can be read.
{= Perbaiki kasus itu tanpa mengubah jaringannya. ¦ Repair that case without changing the network.
. Cache yang sedang menunggu data (IS) dan menerima "lepaskan" harus mengingatnya. Keadaan baru **IS-lalu-I**: jawab, dan saat datanya sampai pakai sekali untuk load yang menunggu, lalu buang. ¦ A cache waiting for data (IS) that is told to let go must remember it. A new state **IS-then-I**: answer, and when the data arrives use it once for the waiting load, then drop it.
. Boleh dipakai sekali karena load itu bisa dianggap terjadi **sebelum** tulisan yang menyuruhnya melepas. Protokol sungguhan punya puluhan keadaan sementara seperti ini. ¦ Using it once is allowed, since that load can be taken to have happened **before** the write that told it to let go. Real protocols have dozens of such transient states.
}
# Berbagi yang nggak disengaja ¦ Sharing by accident
. Koherensi bekerja per **baris**, bukan per kata. Dua penghitung di kata yang bersebelahan, masing-masing ditambah inti yang berbeda, membuat barisnya bolak-balik antar cache di setiap tambah. Namanya **false sharing**. ¦ Coherence works per **line**, not per word. Two counters in neighbouring words, each incremented by a different core, make the line bounce between the caches on every increment. This is **false sharing**.
& ak-pingpong Kecepatan total saat $N$ inti masing-masing menambah penghitungnya sendiri: di baris terpisah dan di satu baris bersama. Penggeser: clock untuk memindahkan baris. ¦ Total speed when $N$ cores each increment a counter of their own: on separate lines and on one shared line. Slider: clocks to move a line.
# Tantangan ¦ Challenges
{ (Keadaan E) Kebanyakan data cuma dipakai satu inti: dibaca, lalu ditulis. Berapa permintaan yang dikirim MSI? Tambahkan keadaan E ("satu-satunya, bersih") dan jelaskan perubahannya di direktori. ¦ (State E) Most data is used by one core only: read, then written. How many requests does MSI send? Add a state E ("the only one, clean") and describe the change in the directory.
. MSI: satu untuk S, satu lagi untuk M, walaupun nggak ada orang lain. Dua kali bolak-balik. ¦ MSI: one for S and another for M, although nobody else is around. Two round trips.
. MESI: direktori menjawab bacaan dengan E kalau nggak ada pemegang lain. E → M terjadi diam-diam di cache ✓. Harganya: direktori nggak tahu apakah barisnya sudah ditulis, jadi ia harus memperlakukan pemegang E seperti pemilik M: bertanya dulu sebelum memberi ke orang lain. $\blacksquare$ ¦ MESI: the directory answers a read with E if there is no other holder. E → M happens silently in the cache ✓. The price: the directory does not know whether the line has been written, so it must treat an E holder like an M owner: ask first before giving it to anyone else. $\blacksquare$
}
{ (Dua yang ingin naik) Cache 0 dan 1 sama-sama S dan bersamaan minta M. Ikuti kejadiannya di ‹msi.py›. Kenapa yang kalah nggak boleh menganggap salinannya masih sah saat gilirannya tiba? ¦ (Two upgrades) Caches 0 and 1 are both in S and ask for M at the same time. Follow what happens in ‹msi.py›. Why may the loser not assume its copy is still valid when its turn comes?
. Direktori mengambil satu dulu, misalnya 0. Ia menyuruh 1 ke I. Cache 1 ada di IM: ia tetap IM, dan menjawab. 0 mendapat M dan menulis. ¦ The directory takes one first, say 0. It tells 1 to go to I. Cache 1 is in IM: it stays in IM and answers. 0 gets M and writes.
. Lalu permintaan 1: direktori menyuruh 0 melepas, dan memberi 1 M **dengan data**. Salinan lama milik 1 sudah basi: menambah 1 padanya akan menghapus tambahan milik 0. Itu bug hilangnya tambahan yang klasik. $\blacksquare$ ¦ Then 1's request: the directory tells 0 to let go, and grants 1 M **with data**. The old copy of 1 is stale: adding 1 to it would wipe out 0's addition. That is the classic lost update. $\blacksquare$
}
{ (Macet) Permintaan dan jawaban memakai jaringan yang sama dengan penyangga berhingga. Semua penyangga penuh berisi permintaan. Kenapa sistemnya macet selamanya? Buktikan dua jaringan terpisah cukup di protokol ini. ¦ (Deadlock) Requests and answers share one network with finite buffers. All buffers fill up with requests. Why is the system stuck forever? Prove that two separate networks are enough for this protocol.
. Direktori baru bisa mengambil permintaan berikutnya setelah jawaban datang. Jawabannya nggak bisa masuk jaringan karena penuh permintaan. Lingkaran. ¦ The directory can take the next request only after answers arrive. The answers cannot enter the network, full of requests. A cycle.
. Pisahkan jawaban. Jawaban selalu diterima tanpa mengirim apa pun lagi, jadi jaringan jawaban selalu mengalir. Perintah dari direktori cuma butuh tempat di jaringan jawaban, jadi ikut mengalir kalau punya jalurnya sendiri. Karena itu tiap permintaan akhirnya selesai, dan permintaan berikutnya diambil ✓. ¦ Separate the answers. An answer is always accepted without sending anything further, so the answer network always drains. The directory's orders need only room in the answer network, so they drain too, given a path of their own. Hence each request finishes, and the next is taken ✓.
. Aturannya: beri tiap jenis pesan nomor, dan sebuah pesan cuma boleh menunggu yang bernomor lebih tinggi. Di protokol ini ada tiga: permintaan, perintah, dan jawaban. Data dan izin dari direktori berjalan bersama perintah, jadi dua jaringan **ke arah yang berbeda** sudah cukup kalau jawaban punya penyangga sendiri. $\blacksquare$ ¦ The rule: number the kinds of message, and let a message wait only for higher numbers. This protocol has three: requests, orders and answers. Data and grants from the directory travel with the orders, so two networks **in different directions** are enough if answers have buffers of their own. $\blacksquare$
}
? Baris ada di S di tiga cache. Boleh keempat apa? ¦ A line is in S in three caches. What may a fourth have?
+ S atau I ¦ S or I
- M
- Cuma I ¦ Only I
- M atau S ¦ M or S
^ Banyak pembaca, tanpa penulis. ¦ Many readers, no writer.
? Pesan untuk menulis baris yang dibagi 5 inti lain, lewat direktori? ¦ Messages to write a line shared by 5 other cores, through a directory?
+ 12
- 7
- 6
- 10
^ $2\cdot5+2$.
? Kenapa direktori harus menunggu jawaban sebelum memberi M? ¦ Why must the directory wait for the answers before granting M?
+ Kalau nggak, pembaca lama masih memegang S di samping M ¦ Otherwise an old reader still holds S next to M
- Supaya datanya sempat dikompres ¦ So that the data can be compressed
- Karena jaringannya lambat ¦ Because the network is slow
- Supaya hemat pesan ¦ To save messages
^ Itu persis contoh dari ‹msi_bug›. ¦ Exactly the example from ‹msi_bug›.
? Dua inti menambah penghitung masing-masing, di baris yang sama. Obatnya? ¦ Two cores increment counters of their own on the same line. The cure?
+ Taruh penghitungnya di baris yang berbeda ¦ Put the counters on different lines
- Pakai cache yang lebih besar ¦ Use a larger cache
- Pakai kunci ¦ Use a lock
- Pakai angka yang lebih kecil ¦ Use smaller numbers
^ Barisnya yang dibagi, bukan datanya. ¦ It is the line that is shared, not the data.
? Apa yang dibuktikan "594 keadaan, nggak ada yang salah"? ¦ What does "594 states, none wrong" prove?
+ Invariannya untuk tiga cache dan satu baris, di semua urutan ¦ The invariant for three caches and one line, in all orders
- Invariannya untuk berapa pun cache ¦ The invariant for any number of caches
- RTL-nya benar ¦ The RTL is right
- Protokolnya cepat ¦ The protocol is fast
^ Modelnya, bukan RTL-nya, dan cuma sampai ukuran yang dicoba. ¦ The model, not the RTL, and only up to the size tried.
? Apa gunanya keadaan E? ¦ What is state E for?
+ Menulis data yang nggak dibagi tanpa bertanya lagi ¦ Writing unshared data without asking again
- Menyimpan data yang rusak ¦ Storing damaged data
- Membagi data ke lebih banyak inti ¦ Sharing data with more cores
- Menandai baris yang akan dibuang ¦ Marking a line to be dropped
^ Baca lalu tulis jadi satu permintaan. ¦ A read followed by a write becomes one request.
`),

lesson('ak-urutan', 'ak-memori', 'Urutan memori ¦ Memory order', 'Dua inti, empat instruksi, dan hasil yang mustahil menurut akal sehat tapi terjadi di laptopmu. ¦ Two cores, four instructions, and a result that common sense rules out but your laptop produces.', String.raw`
. Awalnya ‹x = y = 0›. Inti 0: ‹x = 1›, lalu baca ‹y›. Inti 1: ‹y = 1›, lalu baca ‹x›. Bisakah **keduanya** membaca 0? Coba buktikan mustahil. Buktinya mudah, dan di prosesor sungguhan hasilnya tetap muncul. ¦ At the start ‹x = y = 0›. Core 0: ‹x = 1›, then reads ‹y›. Core 1: ‹y = 1›, then reads ‹x›. Can **both** read 0? Try to prove it impossible. The proof is easy, and on real processors the result shows up anyway.
# Konsistensi sekuensial ¦ Sequential consistency
. **SC**: hasilnya selalu sama dengan suatu cara menyelang-nyeling program, satu instruksi pada satu waktu, dengan urutan tiap program dijaga. ¦ **SC**: the result always equals some interleaving of the programs, one instruction at a time, with each program's own order kept.
{! Di SC, hasil (0, 0) mustahil. ¦ Under SC, the result (0, 0) is impossible.
. **Asumsi:** tiap bacaan mengembalikan tulisan terakhir sebelumnya di urutan itu. ¦ **Assumption:** each read returns the last write before it in that order.
. Kalau inti 0 membaca ‹y› = 0, bacaannya sebelum ‹y = 1›. Kalau inti 1 membaca ‹x› = 0, bacaannya sebelum ‹x = 1›. ¦ If core 0 reads ‹y› = 0, its read comes before ‹y = 1›. If core 1 reads ‹x› = 0, its read comes before ‹x = 1›.
. Sambungkan dengan urutan program: ‹x = 1› < baca ‹y› < ‹y = 1› < baca ‹x› < ‹x = 1›. Lingkaran ✗. $\blacksquare$ ¦ Join with program order: ‹x = 1› < read ‹y› < ‹y = 1› < read ‹x› < ‹x = 1›. A cycle ✗. $\blacksquare$
}
{= Berapa selang-seling yang ada, dan berapa hasil yang berbeda? ¦ How many interleavings are there, and how many different results?
. Pilih tempat dua instruksi inti 0 di antara empat: $\binom42=6$. ¦ Choose the places of core 0's two instructions among four: $\binom42=6$.
. Satu program selesai dulu: (0, 1) atau (1, 0). Empat sisanya: kedua tulisan mendahului kedua bacaan, (1, 1). Jadi 3 hasil, seperti kata tabel di bawah ✓. ¦ One program finishes first: (0, 1) or (1, 0). In the other four both writes precede both reads: (1, 1). So 3 results, as the table below says ✓.
}
# Store buffer
. Kenapa prosesor melanggarnya? Karena store itu lambat: ia harus mendapat M dulu. Supaya nggak menunggu, store yang sudah commit antre di **store buffer** milik intinya, dan load berikutnya jalan terus. Load di inti yang sama mengintip antreannya sendiri, jadi inti itu nggak merasakan apa-apa. Inti lain merasakannya. ¦ Why do processors break it? Because a store is slow: it must obtain M first. So as not to wait, committed stores queue in the core's own **store buffer** while later loads carry on. Loads on the same core peek into their own queue, so that core notices nothing. Other cores do.
. Model ini disebut **TSO**, dan itu yang dipakai x86. ARM dan RISC-V lebih longgar lagi: instruksi ke alamat berbeda boleh bertukar urutan sesukanya, kecuali dipisah **fence**. ¦ This model is called **TSO**, and x86 uses it. ARM and RISC-V are looser still: instructions on different addresses may swap freely, unless a **fence** separates them.
$ arch/litmus.py
> litmus
! Kolom ‹weak› adalah model sederhana, bukan model resmi RVWMO, yang juga menjaga urutan antara instruksi yang bergantung datanya. Tulisannya sampai ke semua inti sekaligus, seperti di RISC-V dan ARMv8. ¦ The ‹weak› column is a simple model, not the official RVWMO, which also keeps the order between data-dependent instructions. Writes reach all cores at once, as in RISC-V and ARMv8.
{! (Pesan aman di TSO) Inti 0: ‹data = 1›, ‹siap = 1›. Inti 1: baca ‹siap›, lalu ‹data›. Di TSO, kalau ‹siap› terbaca 1, ‹data› pasti terbaca 1. ¦ (Messages are safe on TSO) Core 0: ‹data = 1›, ‹ready = 1›. Core 1: reads ‹ready›, then ‹data›. On TSO, if it reads ‹ready› = 1, it is sure to read ‹data› = 1.
. **Asumsi:** store buffer FIFO, dan load jalan dalam urutan program. ¦ **Assumption:** the store buffer is a FIFO, and loads run in program order.
. ‹siap› terbaca 1, jadi tulisannya sudah sampai di memori. FIFO: ‹data = 1› sampai lebih dulu ✓. ¦ ‹ready› was read as 1, so that write has reached memory. FIFO: ‹data = 1› arrived earlier ✓.
. Bacaan ‹data› terjadi sesudah bacaan ‹siap›, jadi sesudah keduanya ✓. $\blacksquare$ ¦ The read of ‹data› happens after that of ‹ready›, so after both ✓. $\blacksquare$
. **Batas berlakunya:** di kolom ‹weak› ini gagal. Program yang bertahun-tahun benar di x86 bisa rusak saat pindah ke ARM. ¦ **Where it stops:** in the ‹weak› column this fails. A program that was right on x86 for years can break when moved to ARM.
}
{! (Fence mengembalikan SC) Di TSO, kalau di antara tiap store dan load berikutnya di program yang sama ada fence (yang menunggu store buffer kosong), semua hasilnya hasil SC. ¦ (Fences restore SC) On TSO, if there is a fence (which waits for an empty store buffer) between every store and a later load of the same program, all results are SC results.
. **Asumsi:** seperti di atas. ¦ **Assumption:** as above.
. Urutkan semua kejadian menurut saat sampainya: store saat masuk memori, load saat membaca. Tiap load membaca memori, karena store buffernya kosong sejak fence terakhir, jadi ia melihat store terakhir di urutan ini ✓. ¦ Order all events by when they take effect: stores when they enter memory, loads when they read. Every load reads memory, since its store buffer has been empty since the last fence, so it sees the last store in this order ✓.
. Urutan program terjaga: store–store oleh FIFO, load–load dan load–store karena dikeluarkan berurutan, store–load oleh fence ✓. Jadi ini selang-seling yang sah. $\blacksquare$ ¦ Program order is kept: store–store by the FIFO, load–load and load–store by in-order issue, store–load by the fence ✓. So this is a legal interleaving. $\blacksquare$
}
# Kunci ¦ Locks
. Kebanyakan program nggak menulis fence sendiri. Aturannya sederhana: kalau setiap data yang dibagi dilindungi kunci yang sama, dan fence ada **di dalam** kunci, programnya berkelakuan seperti di SC. Yang menulis kuncinya yang harus tahu semua ini. ¦ Most programs never write fences themselves. The rule is simple: if all shared data is protected by the same lock, and the fences are **inside** the lock, the program behaves as under SC. Whoever writes the lock must know all of this.
{= Kunci dengan ‹amoswap›: ‹acquire› menukar 1 ke kunci sampai mendapat 0, ‹release› menulis 0. Fence apa yang dibutuhkan di model longgar? ¦ A lock with ‹amoswap›: ‹acquire› swaps 1 into the lock until it gets 0, ‹release› writes 0. Which fences does a loose model need?
. Sesudah ‹acquire›: supaya isi bagian kritis nggak jalan sebelum kuncinya didapat. Sebelum ‹release›: supaya semua tulisannya terlihat sebelum kuncinya terlihat bebas. ¦ After ‹acquire›: so that nothing in the critical section runs before the lock is held. Before ‹release›: so that all its writes are seen before the lock is seen as free.
. Itu persis baris ‹message› dengan fence: kunci adalah ‹siap›, dan data yang dilindungi adalah ‹data›. ¦ That is exactly the ‹message› line with fences: the lock is ‹ready›, and the protected data is ‹data›.
}
& ak-selang Banyaknya selang-seling dua program dengan $n$ instruksi masing-masing, $\log_{10}$. Penggeser: panjang program kedua dibagi yang pertama. Menguji secara acak nggak akan menemukan yang langka. ¦ The number of interleavings of two programs with $n$ instructions each, $\log_{10}$. Slider: the second program's length relative to the first. Random testing will not find the rare one.
# Tantangan ¦ Challenges
{ (Peterson) Kunci tanpa instruksi khusus. Inti $i$: ‹mau[i] = 1›; ‹giliran = 1-i›; tunggu selama ‹mau[1-i] && giliran == 1-i›. Buktikan saling mengecualikan di SC, dan tunjukkan ia rusak di TSO. ¦ (Peterson) A lock without special instructions. Core $i$: ‹want[i] = 1›; ‹turn = 1-i›; wait while ‹want[1-i] && turn == 1-i›. Prove mutual exclusion under SC, and show that it breaks on TSO.
. SC: misalkan keduanya di dalam. Ambil yang menulis ‹giliran› **terakhir**, misalkan inti 0: ‹giliran› = 1 sejak itu. ‹mau[1]› sudah 1, karena inti 1 menulisnya sebelum ‹giliran›-nya. Jadi inti 0 membaca ‹mau[1]› = 1 dan ‹giliran› = 1, dan menunggu. Bertentangan ✓. ¦ SC: suppose both are inside. Take the one that wrote ‹turn› **last**, say core 0: ‹turn› = 1 since then. ‹want[1]› is already 1, since core 1 wrote it before its ‹turn›. So core 0 reads ‹want[1]› = 1 and ‹turn› = 1, and waits. A contradiction ✓.
. TSO: kedua tulisan masih di store buffer saat bacaan ‹mau› terjadi. Keduanya membaca 0 dan masuk. Itu baris ‹store buffer› di tabel. Obatnya satu fence sebelum menunggu. $\blacksquare$ ¦ TSO: both writes are still in the store buffer when ‹want› is read. Both read 0 and enter. That is the ‹store buffer› line of the table. The cure is one fence before waiting. $\blacksquare$
}
{ (Dua pembaca) Di baris ‹two readers›, inti 2 melihat ‹x› sebelum ‹y›, dan inti 3 sebaliknya. Buktikan ini mustahil di TSO. Apa yang salah kalau dua inti berbagi satu store buffer? ¦ (Two readers) In the ‹two readers› line, core 2 sees ‹x› before ‹y› and core 3 the other way round. Prove this impossible on TSO. What goes wrong if two cores share a store buffer?
. Kedua tulisan masuk memori di dua saat, misalkan ‹x› dulu. Inti 3 membaca ‹y› = 1, jadi sesudah keduanya, dan bacaan ‹x›-nya lebih belakangan lagi: harus 1. Bertentangan ✓. ¦ The two writes enter memory at two moments, say ‹x› first. Core 3 reads ‹y› = 1, so after both, and its read of ‹x› is later still: it must be 1. A contradiction ✓.
. Kalau inti 0 dan 2 berbagi store buffer, inti 2 melihat ‹x = 1› sebelum yang lain. Begitu juga 1 dan 3 dengan ‹y›. Maka hasilnya mungkin. Tulisan nggak lagi sampai ke semua sekaligus, dan urutan yang dilihat tiap inti berbeda. $\blacksquare$ ¦ If cores 0 and 2 share a store buffer, core 2 sees ‹x = 1› before others do. Likewise 1 and 3 with ‹y›. Then the result is possible. Writes no longer reach everyone at once, and cores see different orders. $\blacksquare$
}
{ (Menghitung bersama) Dua inti masing-masing menjalankan ‹c = c + 1› 10 kali tanpa kunci (baca, lalu tulis), di SC. Nilai akhir terkecil dan terbesar? Buktikan yang terkecil. ¦ (Counting together) Two cores each run ‹c = c + 1› 10 times without a lock (a read, then a write), under SC. The smallest and largest final value? Prove the smallest.
. Terbesar 20. Terkecil **2**, bukan 10. ¦ The largest is 20. The smallest is **2**, not 10.
. Contoh: inti 0 membaca 0. Inti 1 menjalankan 9 putaran. Inti 0 menulis 1. Inti 1 mulai putaran terakhir dan membaca 1. Inti 0 menyelesaikan 9 putarannya. Inti 1 menulis 2 ✓. ¦ An example: core 0 reads 0. Core 1 runs 9 rounds. Core 0 writes 1. Core 1 begins its last round and reads 1. Core 0 finishes its 9 rounds. Core 1 writes 2 ✓.
. Kurang dari 2 mustahil: tulisan terakhir dilakukan di putaran ke-10 suatu inti. Bacaan putaran itu terjadi setelah tulisan pertamanya sendiri, dan sesudah tulisan pertama nilainya selalu paling sedikit 1. Jadi ia menulis paling sedikit 2 ✓. $\blacksquare$ ¦ Less than 2 is impossible: the final write belongs to some core's 10th round. That round's read happens after its own first write, and after the first write the value is always at least 1. So it writes at least 2 ✓. $\blacksquare$
}
? Hasil (0, 0) di uji store buffer muncul di x86 karena? ¦ The result (0, 0) of the store-buffer test shows on x86 because?
+ Load mendahului store yang masih antre di buffer ¦ Loads get ahead of stores still queued in the buffer
- Cachenya nggak koheren ¦ The caches are not coherent
- Kompilernya rusak ¦ The compiler is broken
- Dua inti berbagi register ¦ Two cores share registers
^ Koherensi berlaku per alamat. Ini tentang dua alamat. ¦ Coherence is per address. This is about two.
? Pasangan mana yang boleh bertukar di TSO (alamat berbeda)? ¦ Which pair may swap on TSO (different addresses)?
+ Store lalu load ¦ A store, then a load
- Load lalu load ¦ A load, then a load
- Store lalu store ¦ A store, then a store
- Load lalu store ¦ A load, then a store
^ Cuma itu yang dibuat oleh antrean FIFO. ¦ The only one a FIFO queue creates.
? Berapa selang-seling dua program yang masing-masing 3 instruksi? ¦ How many interleavings do two programs of 3 instructions have?
+ 20
- 6
- 9
- 720
^ $\binom63$.
? Kenapa inti sendiri nggak pernah salah melihat store miliknya? ¦ Why does a core never misread its own stores?
+ Load mencari dulu di store buffernya sendiri ¦ Loads look in their own store buffer first
- Store selalu langsung masuk memori ¦ Stores always enter memory at once
- Load menunggu 100 clock ¦ Loads wait 100 clocks
- Ada fence otomatis di tiap load ¦ Every load has an automatic fence
^ Itu baris ‹own store›: selalu 1. ¦ That is the ‹own store› line: always 1.
? Di mana fence untuk ‹release› sebuah kunci? ¦ Where does the fence for ‹release› of a lock go?
+ Sebelum menulis 0 ke kunci ¦ Before writing 0 to the lock
- Sesudah menulis 0 ke kunci ¦ After writing 0 to the lock
- Di tengah bagian kritis ¦ In the middle of the critical section
- Nggak perlu di mana pun ¦ Nowhere
^ Tulisan bagian kritis harus terlihat lebih dulu. ¦ The critical section's writes must be visible first.
? Program tanpa kunci lulus satu juta uji acak di laptop x86. Aman untuk ponsel ARM? ¦ A lock-free program passes a million random tests on an x86 laptop. Is it safe on an ARM phone?
+ Nggak, ARM mengizinkan lebih banyak urutan ¦ No, ARM allows more orders
- Ya, ISA nggak mengubah urutan ¦ Yes, the ISA does not change the order
- Ya, satu juta uji sudah cukup ¦ Yes, a million tests are enough
- Ya, kalau clocknya lebih lambat ¦ Yes, if its clock is slower
^ Bandingkan baris ‹message› di kolom TSO dan ‹weak›. ¦ Compare the ‹message› line under TSO and ‹weak›.
`),
];
