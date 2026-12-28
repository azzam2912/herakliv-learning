// Constructive computer architecture, part 2: caches, traps, virtual memory, coherence and memory order. Notation in ../notation.js; code in hdl/arch.
import { lesson } from '../notation.js';

export const ARCH_MEMORY = [
lesson('ak-cache', 'ak-memori', 'Membangun cache ¦ Building a cache', 'Bab ini menjelaskan cara sebuah cache menemukan datanya, keempat keadaan dari pengendalinya, dan sebuah loop penyalin yang membuat cache tidak berguna sama sekali. ¦ This chapter explains how a cache finds its data, the four states of its controller, and a copying loop that makes a cache completely useless.', String.raw`
. [Pipeline kita](#/chips/lessons/ak-epoch) menganggap bahwa memorinya menjawab dalam satu periode. Memori yang kecil di dalam chip bisa melakukan itu. DRAM di luar chip, tempat hampir semua data berada, memerlukan kira-kira seratus periode. ¦ [Our pipeline](#/chips/lessons/ak-epoch) assumes that its memory answers in one period. A small memory inside the chip can do that. DRAM outside the chip, where almost all data live, needs about a hundred periods.
. Untungnya sebuah program biasanya memakai data yang sama lagi segera setelahnya, dan data di sebelahnya. Kita bisa memanfaatkan itu. ¦ Fortunately a program usually uses the same data again soon after, and the data next to them. We can make use of that.
: Cache ¦ Cache :: Sebuah memori yang kecil dan cepat, yang menyimpan salinan dari data yang baru saja dipakai. Kalau datanya ada di sana, itu sebuah **hit**. Kalau tidak, itu sebuah **miss**, dan datanya harus diambil dari memori yang lambat. ¦ A small fast memory, which keeps copies of the data used recently. If the data are there, that is a **hit**. If not, it is a **miss**, and the data must be fetched from the slow memory.
. Prosesornya tidak boleh merasakan perbedaannya, kecuali dalam waktu. Di bab ini kita membangun sebuah cache, dan membuktikan hal itu. ¦ The processor must not notice the difference, except in time. In this chapter we build a cache, and prove exactly that.
# Mencari satu kata ¦ Finding one word
: Baris ¦ Line :: Sepotong memori yang selalu disalin seluruhnya, di sini 4 kata. ¦ A piece of memory that is always copied as a whole, here 4 words.
: Set dan way ¦ Set and way :: Cache-nya dibagi menjadi beberapa set. Setiap baris dari memori hanya boleh disimpan di satu set tertentu. Banyaknya tempat di setiap set disebut banyaknya way. ¦ The cache is divided into sets. Every line of memory may be stored in only one particular set. The number of places in every set is called the number of ways.
. Alamatnya dibagi menjadi tiga bagian. Bit yang terendah memilih sebuah byte di dalam barisnya. Bit yang di tengah memilih set-nya. Sisanya disebut **tag**. ¦ The address is split into three parts. The lowest bits choose a byte inside the line. The middle bits choose the set. The rest is called the **tag**.
. Banyak baris dari memori jatuh di set yang sama. Karena itu cache-nya menyimpan tag bersama datanya, supaya ia tahu baris mana yang ada di sana. Dengan 2 way dua tag dibandingkan bersamaan. ¦ Many lines of memory fall in the same set. That is why the cache stores the tag together with the data, so that it knows which line is there. With 2 ways two tags are compared at the same time.
{= **Membagi sebuah alamat.** Sebuah cache 32 KiB punya 8 way dan baris 64 byte. Alamatnya 40 bit. Berapa bit untuk setiap bagian? Berapa bit tag yang disimpan seluruhnya? ¦ **Splitting an address.** A cache of 32 KiB has 8 ways and lines of 64 bytes. Its addresses have 40 bits. How many bits go to each part? How many tag bits are stored in total?
. **Banyaknya baris dan set.** $\frac{32768}{64}=512$ baris, dan $\frac{512}8=64$ set. ¦ **Number of lines and sets.** $\frac{32768}{64}=512$ lines, and $\frac{512}8=64$ sets.
. **Bagian-bagiannya.** Tempat di dalam baris memerlukan 6 bit, dan set-nya 6 bit. Tag-nya $40-12=28$ bit. ¦ **The parts.** The place inside the line needs 6 bits, and the set 6 bits. The tag has $40-12=28$ bits.
. **Tag seluruhnya.** $512\cdot28=14336$ bit, ditambah dua bit keadaan per baris. Itu 5.5 % dari datanya. ¦ **The tags in total.** $512\cdot28=14336$ bits, plus two state bits per line. That is 5.5 % of the data.
}
# Pengendalinya ¦ The controller
. Apa yang terjadi kalau prosesornya menulis? Cache kita hanya mengubah salinannya, dan belum memorinya. Itu menghemat banyak perjalanan. ¦ What happens if the processor writes? Our cache changes only its copy, and not the memory yet. That saves many trips.
: Tulis-balik ¦ Write-back :: Sebuah baris yang diubah baru dikirim ke memori saat tempatnya diperlukan untuk baris yang lain. Sampai saat itu ia disebut **kotor** (dirty). Baris yang masih sama dengan memori disebut **bersih**. ¦ A changed line is sent to memory only when its place is needed for another line. Until then it is called **dirty**. A line that still equals memory is called **clean**.
: LRU ¦ LRU :: Least recently used. Kalau set-nya penuh, baris yang paling lama tidak dipakai harus pergi. Baris itu disebut korbannya. ¦ Least recently used. If the set is full, the line that has not been used for the longest time must go. That line is called the victim.
@ ak-kendali Empat keadaan cache tulis-balik. Baris yang kotor harus pulang dulu sebelum tempatnya dipakai. ¦ The four states of a write-back cache. A dirty line must go home before its place is reused.
. ‹LOOK› membandingkan tag-nya. Untuk sebuah miss ‹WAIT› menunggu memori yang lambat. Kalau korbannya kotor, ‹BACK› menulisnya ke memori. ‹FILL› membaca baris yang baru. Lalu ‹LOOK› mencoba lagi, dan sekarang selalu berhasil. ¦ ‹LOOK› compares the tags. For a miss ‹WAIT› waits for the slow memory. If the victim is dirty, ‹BACK› writes it to memory. ‹FILL› reads the new line. Then ‹LOOK› tries again, and now it always succeeds.
$ arch/cache.sv
. Apakah prosesornya selalu mendapat data yang benar? Data yang terbaru kadang ada di cache dan kadang di memori. Kita memerlukan sebuah definisi yang tidak bergantung pada itu. ¦ Does the processor always get the right data? The newest data are sometimes in the cache and sometimes in memory. We need a definition that does not depend on that.
{! **Sebuah cache tidak terlihat.** Definisikan isi yang **sebenarnya** di alamat $a$: data di cache kalau barisnya ada di sana, dan data di memori kalau tidak. Maka isi itu hanya berubah oleh sebuah penulisan dari prosesor yang dijawab, dan setiap pembacaan yang dijawab mengembalikannya. ¦ **A cache is invisible.** Define the **true** contents at address $a$: the data in the cache if its line is there, and the data in memory if not. Then these contents change only by an answered write of the processor, and every answered read returns them.
. **Asumsi:** hanya cache ini yang menyentuh memorinya. Semua tag di dalam satu set berbeda. ¦ **Assumptions:** only this cache touches the memory. All tags within one set are different.
. **Langkah 1: sebuah invarian tambahan.** Setiap baris yang ada dan **bersih** sama dengan memorinya. Kita periksa kedua klaim itu untuk setiap keadaan. ¦ **Step 1: an extra invariant.** Every line that is present and **clean** equals memory. We check both claims for every state.
. **Langkah 2: ‹LOOK› dengan sebuah hit.** Pembacaan mengambil sebuah kata dari barisnya, jadi isi yang sebenarnya. Penulisan mengubah satu kata, dan menandai barisnya sebagai kotor. Jadi invarian tentang baris yang bersih tidak menuntut apa-apa lagi darinya. ¦ **Step 2: ‹LOOK› with a hit.** A read takes a word of the line, so the true contents. A write changes one word, and marks the line as dirty. So the invariant about clean lines asks nothing more of it.
. **Langkah 3: ‹WAIT› dan ‹BACK›.** ‹WAIT› tidak mengubah apa pun. ‹BACK› menulis korbannya ke memori. Baris itu masih ada di cache, jadi isi yang sebenarnya tetap. Di akhirnya memori sama dengan barisnya. ¦ **Step 3: ‹WAIT› and ‹BACK›.** ‹WAIT› changes nothing. ‹BACK› writes the victim to memory. That line is still in the cache, so the true contents stay. At the end memory equals the line.
. **Langkah 4: ‹FILL›.** Korbannya bersih, atau baru saja ditulis. Jadi menghapusnya tidak mengubah isi yang sebenarnya. Baris yang baru sama dengan memori, dan bersih. $\blacksquare$ ¦ **Step 4: ‹FILL›.** The victim is clean, or has just been written. So removing it does not change the true contents. The new line equals memory, and is clean. $\blacksquare$
. **Batas berlakunya:** asumsi yang pertama gagal begitu ada inti yang kedua dengan cache-nya sendiri. Itu ada di [bab tentang koherensi](#/chips/lessons/ak-koheren). ¦ **Where it stops:** the first assumption fails as soon as there is a second core with a cache of its own. That is in the [chapter on coherence](#/chips/lessons/ak-koheren).
}
. Simulasi berikut menguji cache ini dengan akses yang acak, dan lalu mengukur tiga pola yang umum: ¦ The next simulation tests this cache with random accesses, and then measures three common patterns:
> cache
# Waktu akses rata-rata ¦ The mean access time
. Sebut $t_h$ waktu untuk sebuah hit, $m$ bagian dari akses yang berupa miss, dan $P$ banyaknya periode **tambahan** untuk sebuah miss. Maka rata-ratanya ¦ Call $t_h$ the time of a hit, $m$ the share of accesses that are misses, and $P$ the number of **extra** periods of a miss. Then the mean is
= t=t_h+m\cdot P
. Di sini $P=25$: 20 periode untuk menunggu, 4 untuk mengisi barisnya, dan 1 untuk mencoba lagi. Kalau korbannya kotor, ditambah 4 lagi. ¦ Here $P=25$: 20 periods to wait, 4 to fill the line, and 1 to try again. If the victim is dirty, 4 more are added.
{= **Periksa angka di tabelnya.** Empat jenis angka muncul di kolom yang terakhir. ¦ **Check the numbers in the table.** Four kinds of number appear in the last column.
. **4096 kata berturut-turut.** Ada satu miss per baris dengan 4 kata: $1+\frac{25}4=7.25$. ¦ **4096 words in a row.** There is one miss per line of 4 words: $1+\frac{25}4=7.25$.
. **Matriks per kolom.** Matriks itu disimpan per baris, jadi setiap langkah melompat 64 kata. Sebelum kita kembali ke baris cache yang sama, 64 baris lain sudah lewat, dan semuanya sudah diusir. Jadi setiap akses sebuah miss: $1+25=26$. ¦ **A matrix by columns.** That matrix is stored by rows, so every step jumps 64 words. Before we come back to the same cache line, 64 others have passed, and everything has been evicted. So every access is a miss: $1+25=26$.
. **Menyalin dengan 1 way.** Di sini sumber dan tujuannya jatuh di set yang sama. Setiap pembacaan mengusir sebuah baris yang kotor (30), dan setiap penulisan mengusir yang bersih (26). Rata-ratanya 28. Tabelnya mengatakan 27.98, karena pembacaan yang pertama belum punya korban. ¦ **Copying with 1 way.** Here the source and the destination fall in the same set. Every read evicts a dirty line (30), and every write evicts a clean one (26). The mean is 28. The table says 27.98, because the first reads have no dirty victim yet.
. **Menyalin dengan 2 way.** Untuk setiap 8 akses ada dua miss dan satu korban yang kotor: $\frac{8+2\cdot25+4}8=7.75$. Tabelnya mengatakan 7.73. ¦ **Copying with 2 ways.** For every 8 accesses there are two misses and one dirty victim: $\frac{8+2\cdot25+4}8=7.75$. The table says 7.73.
}
. Menyalin dengan 1 way menunjukkan bahwa sebuah cache bisa tidak berguna sama sekali. Teorema berikut menunjukkan bahwa itu juga bisa terjadi dengan lebih banyak way. ¦ Copying with 1 way shows that a cache can be completely useless. The next theorem shows that this can happen with more ways as well.
{! **Satu terlalu banyak.** Sebuah loop mengunjungi $k+1$ baris bergantian, dan semuanya jatuh di set yang sama. Maka sebuah cache dengan $k$ way dan LRU meleset di **setiap** akses. ¦ **One too many.** A loop visits $k+1$ lines in turn, and all of them fall in the same set. Then a cache with $k$ ways and LRU misses on **every** access.
. **Asumsi:** urutannya selalu sama, dan tidak ada yang lain yang memakai set itu. ¦ **Assumptions:** the order is always the same, and nothing else uses that set.
. **Langkah 1: di antara dua kunjungan.** Setelah sebuah baris $x$ dipakai, $k$ baris lain dikunjungi sebelum $x$ datang lagi. Masing-masing lalu dipakai lebih baru dari $x$. ¦ **Step 1: between two visits.** After a line $x$ is used, $k$ other lines are visited before $x$ comes again. Each of them has then been used more recently than $x$.
. **Langkah 2: simpulkan.** Set-nya hanya punya $k$ tempat. Baris-baris yang $k$ itu memenuhi semuanya, jadi $x$ sudah diusir. $\blacksquare$ ¦ **Step 2: conclude.** The set has only $k$ places. Those $k$ lines fill them all, so $x$ has been evicted. $\blacksquare$
. **Artinya.** Mengusir sebuah baris yang acak akan lebih baik di sini. LRU bagus untuk program yang biasa, dan paling buruk untuk sebuah loop yang sedikit terlalu besar. ¦ **What it means.** Evicting a random line would do better here. LRU is good for ordinary programs, and as bad as possible for a loop that is slightly too large.
}
& ak-garis Waktu rata-rata terhadap panjang baris, untuk meleset karena belum pernah dibaca dan meleset karena tempatnya kurang. Penggeser: clock tunggu memori. ¦ Mean time against line length, with misses for data never read before and misses for lack of room. Slider: memory waiting clocks.
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Alamat ¦ Address | Tag, set, dan tempat di dalam baris ¦ Tag, set, and place inside the line |
| Kotor ¦ Dirty | Berbeda dari memori, harus ditulis balik ¦ Differs from memory, must be written back |
| Waktu rata-rata ¦ Mean time | $t=t_h+mP$ |
| LRU | Gagal untuk loop dengan $k+1$ baris di satu set ¦ Fails for a loop of $k+1$ lines in one set |
# Tantangan ¦ Challenges
{ **Panjang dari sebuah baris.** Untuk baris dengan $B$ kata bagian miss-nya kira-kira $m(B)=\frac aB+cB$. Suku yang pertama datang dari data yang belum pernah dibaca, dan yang kedua dari tempat yang kurang. Sebuah miss memakan $P=W+B$ periode, dengan $W$ waktu tunggunya. Cari $B$ yang meminimumkan $m$. Lalu cari syarat untuk $B$ yang meminimumkan **waktunya**. Hitung keduanya untuk $a=0.2$, $c=0.0002$, dan $W=60$. ¦ **The length of a line.** For lines of $B$ words the miss rate is roughly $m(B)=\frac aB+cB$. The first term comes from data never read before, and the second from a lack of room. A miss takes $P=W+B$ periods, with $W$ the waiting time. Find the $B$ that minimises $m$. Then find the condition for the $B$ that minimises the **time**. Work out both for $a=0.2$, $c=0.0002$ and $W=60$.
. **Langkah 1: miss yang paling sedikit.** Kedua sukunya sama besar di sana: $B=\sqrt{\frac ac}=31.6$. ¦ **Step 1: the fewest misses.** The two terms are equal there: $B=\sqrt{\frac ac}=31.6$.
. **Langkah 2: waktu tambahannya.** $m\cdot P=\frac{aW}B+a+cWB+cB^2$. Turunannya nol kalau $cW+2cB=\frac{aW}{B^2}$. ¦ **Step 2: the extra time.** $m\cdot P=\frac{aW}B+a+cWB+cB^2$. Its derivative is zero if $cW+2cB=\frac{aW}{B^2}$.
. **Langkah 3: coba.** Untuk $B=22$ kedua ruasnya 0.0208 dan 0.0248. Untuk $B=24$ mereka 0.0216 dan 0.0208. Jadi $B\approx23.6$. ¦ **Step 3: try.** For $B=22$ the two sides are 0.0208 and 0.0248. For $B=24$ they are 0.0216 and 0.0208. So $B\approx23.6$.
. **Langkah 4: pangkat dari dua.** $B=16$ memberi 1.193 periode tambahan, dan $B=32$ memberi 1.164. Jadi kita memilih 32. $\blacksquare$ ¦ **Step 4: powers of two.** $B=16$ gives 1.193 extra periods, and $B=32$ gives 1.164. So we choose 32. $\blacksquare$
. **Artinya.** Bagian miss yang terkecil bukan waktu yang terkecil, karena baris yang panjang juga lama diisi. ¦ **What it means.** The lowest miss rate is not the lowest time, because long lines also take long to fill.
}
{ **Tulis langsung atau tulis balik?** Cache **tulis-langsung** mengirim setiap penulisan juga ke memori. Sebuah program menulis ke suatu baris dengan $B$ kata sebanyak $w$ kali sebelum baris itu diusir. Kapan tulis-balik memindahkan lebih sedikit data? Kenapa sebagian prosesor tetap punya cache L1 yang tulis-langsung? ¦ **Write-through or write-back?** A **write-through** cache sends every write to memory as well. A program writes $w$ times to a line of $B$ words before that line is evicted. When does write-back move less data? Why do some processors still have a write-through L1 cache?
. **Langkah 1: bandingkan.** Tulis-langsung memindahkan $w$ kata, dan tulis-balik $B$ kata. Jadi tulis-balik menang kalau $w>B$. Kalau ia hanya mengirim kata yang kotor, ia tidak pernah kalah. ¦ **Step 1: compare.** Write-through moves $w$ words, and write-back $B$ words. So write-back wins if $w>B$. If it sends only the dirty words, it never loses.
. **Langkah 2: alasan yang lain.** Sebuah baris L1 yang tidak pernah kotor boleh dibuang kapan saja. Jadi sebuah bit yang rusak di L1 cukup dideteksi, dan datanya diambil lagi dari L2. L2 juga selalu punya data yang terbaru untuk inti yang lain. $\blacksquare$ ¦ **Step 2: another reason.** An L1 line that is never dirty may be dropped at any time. So a damaged bit in L1 only needs to be detected, and the data are fetched again from L2. L2 also always has the newest data for the other cores. $\blacksquare$
}
{ **Dua miss ke baris yang sama.** Sebuah load meleset. Tiga periode kemudian datang load yang berikutnya, ke baris yang sama. Cache kita menghentikan prosesornya. Rancang sebuah cache yang bisa terus berjalan. Apa yang harus diingatnya? Apa yang terjadi kalau tempat untuk itu habis? ¦ **Two misses to the same line.** A load misses. Three periods later comes the next load, to the same line. Our cache stops the processor. Design a cache that can keep going. What must it remember? What happens if the room for that runs out?
. **Langkah 1: sebuah tabel.** Setiap barisnya berisi alamat dari sebuah baris yang sedang diambil, dan sebuah daftar dari yang menunggu: register tujuannya, dan tempat dari katanya. Tabel ini disebut **MSHR**. ¦ **Step 1: a table.** Each of its rows holds the address of a line being fetched, and a list of who is waiting: the destination register, and the place of the word. This table is called the **MSHRs**.
. **Langkah 2: load yang kedua** menemukan barisnya di tabel itu, dan hanya menambah daftarnya. Tidak ada permintaan yang kedua ke memori. ¦ **Step 2: the second load** finds its line in that table, and only extends the list. There is no second request to memory.
. **Langkah 3: ukurannya.** Kalau tabelnya penuh, cache-nya harus menahan prosesornya. [Hukum Little](#/chips/lessons/sk-spek) memberi rata-ratanya: 0.02 miss per periode kali 100 periode adalah 2. Miss datang berkelompok, jadi kita memerlukan lebih banyak. $\blacksquare$ ¦ **Step 3: its size.** If the table is full, the cache must hold up the processor. [Little's law](#/chips/lessons/sk-spek) gives the mean: 0.02 misses per period times 100 periods is 2. Misses come in bursts, so we need more. $\blacksquare$
}
? Sebuah cache punya 16 KiB, 4 way, dan baris 32 byte. Berapa set yang dimilikinya? ¦ A cache has 16 KiB, 4 ways, and lines of 32 bytes. How many sets does it have?
+ 128
- 512
- 64
- 4096
^ Ada 512 baris, dibagi 4 way. ¦ There are 512 lines, divided by 4 ways.
? $t_h=2$, $m=3$ %, dan $P=80$. Berapa waktu akses rata-ratanya? ¦ $t_h=2$, $m=3$ %, and $P=80$. What is the mean access time?
+ 4.4 periode ¦ 4.4 periods
- 2.4 periode ¦ 2.4 periods
- 82 periode ¦ 82 periods
- 2.03 periode ¦ 2.03 periods
^ $2+0.03\cdot80$. ¦ $2+0.03\cdot80=4.4$.
? Kenapa menyalin 2048 kata tidak pernah kena di cache dengan 1 way itu? ¦ Why did copying 2048 words never hit in that 1-way cache?
+ Karena sumber dan tujuannya saling mengusir dari set yang sama ¦ Because the source and the destination evict each other from the same set
- Karena cache-nya terlalu kecil untuk 2048 kata ¦ Because the cache is too small for 2048 words
- Karena penulisan tidak disimpan di cache ¦ Because writes are not kept in the cache
- Karena memorinya terlalu lambat ¦ Because the memory is too slow
^ Dengan 2 way kedua barisnya muat berdampingan. ¦ With 2 ways both lines fit side by side.
? Kapan baris yang menjadi korban harus ditulis ke memori? ¦ When must the line that is the victim be written to memory?
+ Kalau ia kotor ¦ If it is dirty
- Selalu ¦ Always
- Kalau ia bersih ¦ If it is clean
- Kalau set-nya penuh ¦ If its set is full
^ Yang bersih sudah sama dengan memori. ¦ A clean one already equals memory.
? Sebuah loop membaca 9 baris bergantian. Semuanya jatuh di satu set dari sebuah cache dengan 8 way dan LRU. Berapa bagian yang kena? ¦ A loop reads 9 lines in turn. All of them fall in one set of a cache with 8 ways and LRU. What is its hit rate?
+ 0 %
- 89 %
- 50 %
- 12.5 %
^ Itu tepat satu terlalu banyak. ¦ That is exactly one too many.
? Apa yang dibuktikan oleh argumen dengan “isi yang sebenarnya”? ¦ What does the argument with the “true contents” prove?
+ Bahwa program tidak bisa mengetahui dari datanya apakah ada sebuah cache ¦ That a program cannot tell from its data whether there is a cache
- Bahwa cache mempercepat setiap program ¦ That a cache speeds up every program
- Bahwa bagian yang kena selalu tinggi ¦ That the hit rate is always high
- Bahwa pengendalinya tidak pernah macet ¦ That the controller never gets stuck
^ Dari waktunya program masih bisa mengetahuinya, dan itu sebuah celah keamanan. ¦ From the time a program can still tell, and that is a security hole.
`),

lesson('ak-trap', 'ak-memori', 'Trap yang presisi ¦ Precise traps', 'Bab ini menjelaskan cara sebuah prosesor dengan pipeline berhenti di tepat satu instruksi, dan cara menambahkan sebuah instruksi yang hilang dengan perangkat lunak. ¦ This chapter explains how a pipelined processor stops at exactly one instruction, and how a missing instruction can be added in software.', String.raw`
. Kadang sebuah instruksi tidak bisa diselesaikan. Sebuah ‹lw› membaca dari alamat yang tidak ada. Sebuah instruksi tidak dikenal. Atau programnya sengaja meminta sesuatu dari sistem operasi, dengan ‹ecall›. ¦ Sometimes an instruction cannot be completed. An ‹lw› reads from an address that does not exist. An instruction is unknown. Or the program asks the operating system for something on purpose, with ‹ecall›.
: Trap ¦ Trap :: Prosesornya berhenti di sebuah instruksi, mengingat alamatnya di register khusus ‹mepc›, dan melompat ke sebuah alamat yang tetap. ¦ The processor stops at an instruction, remembers its address in the special register ‹mepc›, and jumps to a fixed address.
: Handler ¦ Handler :: Program di alamat itu. Ia menangani masalahnya, dan kembali dengan ‹mret›. ¦ The program at that address. It deals with the problem, and returns with ‹mret›.
. Handler hanya bisa bekerja kalau keadaan yang dilihatnya masuk akal. Di sebuah [pipeline](#/chips/lessons/ak-epoch) itu tidak otomatis. Saat sebuah instruksi gagal, empat yang lain sedang dikerjakan. ¦ The handler can only work if the state it sees makes sense. In a [pipeline](#/chips/lessons/ak-epoch) that is not automatic. When one instruction fails, four others are being worked on.
# Presisi ¦ Precision
: Trap yang presisi ¦ Precise trap :: Sebuah trap di instruksi $I$ presisi kalau semua yang lebih tua dari $I$ sudah selesai, dan $I$ dan semua yang lebih muda belum mengubah apa pun. Itu tepat keadaan dari mesin ISA sebelum $I$. ¦ A trap at instruction $I$ is precise if everything older than $I$ has finished, and $I$ and everything younger have changed nothing yet. That is exactly the state of the ISA machine before $I$.
{! **Tiga aturan.** Sebuah pipeline yang berurutan memberi trap yang presisi kalau: (1) sebab dari sebuah trap berjalan bersama instruksinya, dan baru ditindak di tahap yang terakhir; (2) register dan CSR hanya ditulis di tahap yang terakhir; (3) penulisan ke memori ditahan selama masih ada instruksi yang lebih tua yang bisa menyebabkan trap. ¦ **Three rules.** An in-order pipeline gives precise traps if: (1) the cause of a trap travels with its instruction, and is acted on only in the last stage; (2) registers and CSRs are written only in the last stage; (3) a write to memory is held back while there is still an older instruction that may trap.
. **Asumsi:** instruksi sampai di tahap yang terakhir dalam urutan dari programnya. CSR adalah register khusus seperti ‹mepc›. ¦ **Assumptions:** instructions reach the last stage in program order. CSRs are special registers such as ‹mepc›.
. **Langkah 1: yang lebih tua.** Saat $I$ ada di tahap yang terakhir, semua yang lebih tua sudah melewatinya. Jadi penulisan mereka sudah masuk. ¦ **Step 1: the older ones.** When $I$ is in the last stage, everything older has passed it. So their writes have gone in.
. **Langkah 2: yang lebih muda** ada di tahap yang sebelumnya. Menurut (2) mereka belum menulis ke register, dan menurut (3) belum ke memori. Semuanya dibuang. ¦ **Step 2: the younger ones** are in earlier stages. By (2) they have not written to registers yet, and by (3) not to memory. All of them are dropped.
. **Langkah 3: kenapa (1) diperlukan.** Sebabnya bisa ketahuan tidak dalam urutan. Sebuah ‹lw› yang gagal di tahap hitung lebih muda dari sebuah instruksi ilegal di tahap memori. Kalau kita langsung bertindak, kita melaporkan yang salah. $\blacksquare$ ¦ **Step 3: why (1) is needed.** Causes can be found out of order. An ‹lw› that fails in execute is younger than an illegal instruction in the memory stage. If we act at once, we report the wrong one. $\blacksquare$
}
. Di ‹pipe.sv› aturan yang ketiga ada di satu baris, ‹d_we›. Tahap memori tidak menulis kalau instruksi di tahap yang terakhir sedang menyebabkan sebuah trap. ¦ In ‹pipe.sv› the third rule is in one line, ‹d_we›. The memory stage does not write if the instruction in the last stage is trapping.
# Sebuah bug yang tidak terlihat ¦ A bug that did not show
. Untuk memeriksa ujinya sendiri, aturan yang ketiga itu dihapus dengan sengaja. Versi itu disebut ‹IMPRECISE›. Lalu 40 program acak dengan lebih dari 17 ribu instruksi dijalankan. **Tidak ada perbedaan.** Kenapa? ¦ To check the test itself, that third rule was removed on purpose. That version is called ‹IMPRECISE›. Then 40 random programs with more than 17 thousand instructions were run. **There was no difference.** Why?
. Store yang berjalan terlalu awal itu selalu instruksi yang tepat setelah yang menyebabkan trap. Handler-nya kembali ke $pc+4$, jadi store itu dikerjakan **sekali lagi**, dengan nilai dan alamat yang sama. Menulis dua kali sama dengan menulis sekali. ¦ The store that ran too early is always the instruction right after the trapping one. The handler returns to $pc+4$, so that store is executed **once more**, with the same value and address. Writing twice equals writing once.
. Kesalahannya baru terlihat kalau handler-nya **membaca** memori. Setelah ia diberi beberapa ‹lw›, bug yang sama ditemukan di program yang pertama, di instruksi ke-16. Itu baris yang terakhir di sini: ¦ The mistake shows only if the handler **reads** memory. After it was given a few ‹lw›s, the same bug was found in the first program, at instruction 16. That is the last line here:
> pipe_random
! Sebuah uji yang lulus hanya berarti sesuatu kalau kamu tahu bug mana yang akan membuatnya gagal. Jadi taruh bug di dalamnya, dan lihat. [Proyek akhir](#/chips/lessons/pa-uji) melakukan itu dengan sistematis. ¦ A passing test means something only if you know which bugs would make it fail. So put bugs in, and look. [The final project](#/chips/lessons/pa-uji) does this systematically.
# Instruksi yang dibuat dari perangkat lunak ¦ Instructions made of software
. Trap yang presisi bisa dipakai untuk sesuatu yang mengejutkan. Prosesor kita tidak punya instruksi perkalian ‹mul›. Setiap ‹mul› menyebabkan sebuah trap. Handler-nya bisa menghitung hasilnya, dan programnya tidak akan pernah tahu. ¦ Precise traps can be used for something surprising. Our processor has no multiply instruction ‹mul›. Every ‹mul› causes a trap. The handler can compute its result, and the program will never know.
{! **Emulasi.** Sebuah program $P$ memakai sebuah instruksi $X$ yang tidak dimiliki prosesornya. Trap-nya presisi. Handler-nya menghitung efek dari $X$, mengembalikan semua register dan memori yang lain, dan kembali ke $pc+4$. Maka $P$ melihat hasil yang sama seperti di sebuah prosesor yang punya $X$. ¦ **Emulation.** A program $P$ uses an instruction $X$ that its processor lacks. Traps are precise. The handler computes the effect of $X$, restores all other registers and memory, and returns to $pc+4$. Then $P$ sees the same results as on a processor that has $X$.
. **Asumsi:** $P$ tidak membaca memori yang dipinjam oleh handler-nya, dan tidak mengukur waktu. ¦ **Assumptions:** $P$ does not read the memory that the handler borrows, and does not measure time.
. **Langkah 1: induksi.** Kita menunjukkan bahwa kedua prosesornya punya keadaan yang sama setelah setiap instruksi dari $P$. Untuk instruksi yang biasa itu jelas dari definisinya. ¦ **Step 1: induction.** We show that both processors have the same state after every instruction of $P$. For ordinary instructions this follows from their definition.
. **Langkah 2: untuk $X$.** Karena trap-nya presisi, handler-nya mulai dari tepat keadaan sebelum $X$. Ia berakhir di keadaan itu ditambah efek dari $X$, dengan $pc+4$. Itu keadaan setelah $X$. $\blacksquare$ ¦ **Step 2: for $X$.** Because the trap is precise, the handler starts from exactly the state before $X$. It ends in that state plus the effect of $X$, with $pc+4$. That is the state after $X$. $\blacksquare$
}
. Program berikut menjumlahkan $1^2+2^2+\dots+20^2$ dengan ‹mul›. Handler-nya mengalikan dengan menggeser dan menjumlahkan, seperti perkalian yang kita tulis di kertas. ¦ The next program adds up $1^2+2^2+\dots+20^2$ with ‹mul›. Its handler multiplies by shifting and adding, like a multiplication on paper.
$ arch/emulate.s
> pipe_trap
{= **Berapa harga dari satu ‹mul›?** Bandingkan dengan sebuah pengali kecil yang memerlukan 17 periode. ¦ **What does one ‹mul› cost?** Compare it with a small multiplier that needs 17 periods.
. **Program utamanya.** Ada 7 instruksi di awal, $20\cdot4$ di loop-nya, dan 2 di akhir: 89. Sisanya, 692 instruksi, ada di handler-nya. Itu kira-kira 35 per ‹mul›. ¦ **The main program.** There are 7 instructions at the start, $20\cdot4$ in the loop, and 2 at the end: 89. The rest, 692 instructions, are in the handler. That is about 35 per ‹mul›.
. **Dalam periode.** CPI-nya $\frac{1065}{781}=1.36$, jadi kira-kira 47 periode. Dan bilangan di sini hanya sampai 20. ¦ **In periods.** The CPI is $\frac{1065}{781}=1.36$, so about 47 periods. And the numbers here only go up to 20.
. **Untuk bilangan 32 bit** loop-nya punya 32 putaran, dan itu lebih dari 200 periode. Jadi sebuah pengali yang kecil cepat membayar dirinya sendiri. ¦ **For 32-bit numbers** the loop has 32 rounds, and that is more than 200 periods. So a small multiplier soon pays for itself.
}
{= **Berapa periode hilang untuk masuk dan keluar?** Trap diputuskan di tahap yang terakhir. Instruksi pertama yang benar diambil di periode yang sama. ¦ **How many periods are lost entering and leaving?** Traps are decided in the last stage. The first right instruction is fetched in the same period.
. **Masuk.** Instruksi di tiga tahap yang sebelumnya (dekode, hitung, memori) dibuang: 3 periode. ¦ **Entering.** The instructions in the three earlier stages (decode, execute, memory) are dropped: 3 periods.
. **Keluar.** ‹mret› juga diputuskan di sana, jadi 3 lagi. Jumlahnya 6. ¦ **Leaving.** ‹mret› is decided there too, so 3 more. The total is 6.
. **Artinya.** Untuk sebuah ‹ecall› yang jarang itu tidak masalah. Untuk [miss di TLB](#/chips/lessons/ak-halaman), yang bisa terjadi ribuan kali per milidetik, itu masalah. ¦ **What it means.** For a rare ‹ecall› that is no problem. For [TLB misses](#/chips/lessons/ak-halaman), which can happen thousands of times per millisecond, it is.
}
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Presisi ¦ Precise | Semua yang lebih tua selesai, sisanya belum terjadi ¦ Everything older is done, the rest has not happened |
| Sebabnya ¦ The cause | Berjalan sampai tahap yang terakhir ¦ Travels to the last stage |
| Penulisan ¦ Writes | Hanya kalau tidak ada yang lebih tua yang bisa trap ¦ Only when nothing older can trap |
| Emulasi ¦ Emulation | Handler menghitung instruksi yang hilang ¦ The handler computes a missing instruction |
# Tantangan ¦ Challenges
{ **Interupsi.** Sebuah **interupsi** datang dari luar, misalnya dari kartu jaringan, dan bukan dari sebuah instruksi. Di mana kamu menempelkannya supaya ia presisi? Apa isi dari ‹mepc›? Berapa lama paling buruk sampai handler-nya mulai, kalau sebuah load bisa menunggu 100 periode? ¦ **Interrupts.** An **interrupt** comes from outside, for example from a network card, and not from an instruction. Where do you attach it so that it is precise? What goes into ‹mepc›? What is the worst delay until the handler starts, if a load can wait 100 periods?
. **Langkah 1: tempatnya.** Kita menempelkannya pada instruksi yang ada di tahap yang terakhir, seolah-olah instruksi itu yang menyebabkan trap. Instruksi itu tidak commit, dan ‹mepc› berisi PC-nya. Setelah ‹mret› ia dikerjakan dari awal. ¦ **Step 1: the place.** We attach it to the instruction in the last stage, as if that instruction had trapped. The instruction does not commit, and ‹mepc› holds its PC. After ‹mret› it is executed from the start.
. **Langkah 2: lamanya.** Hanya sebuah load yang sudah dikirim ke memori yang harus selesai dulu: 100 periode, dan 3 lagi untuk pipeline-nya. ¦ **Step 2: the delay.** Only a load already sent to memory must finish first: 100 periods, and 3 more for the pipeline.
. **Langkah 3: sebuah pengecualian.** Sebuah load dari sebuah perangkat bisa mempunyai efek, misalnya mengambil satu byte dari antreannya. Load seperti itu tidak boleh diulang, jadi kita benar-benar harus menunggunya. $\blacksquare$ ¦ **Step 3: an exception.** A load from a device can have an effect, such as taking one byte out of its queue. Such a load must not be repeated, so we really have to wait for it. $\blacksquare$
}
{ **Sebuah trap di dalam trap.** Handler di ‹emulate.s› memakai ‹sw› sebelum ia menyimpan ‹mepc›. Apa yang terjadi kalau ‹sw› itu sendiri menyebabkan trap? Susun ulang supaya kesalahannya paling sedikit bisa dilaporkan. ¦ **A trap inside a trap.** The handler in ‹emulate.s› uses ‹sw› before it saves ‹mepc›. What happens if that ‹sw› itself traps? Rearrange it so that the mistake can at least be reported.
. **Langkah 1: yang terjadi.** ‹mepc› ditimpa dengan PC dari ‹sw› itu, jadi alamat kembali yang asli hilang. Handler-nya masuk ke dirinya sendiri, dan ‹sw› yang sama gagal lagi. Itu berulang selamanya. ¦ **Step 1: what happens.** ‹mepc› is overwritten with the PC of that ‹sw›, so the original return address is lost. The handler enters itself, and the same ‹sw› fails again. This repeats forever.
. **Langkah 2: tempat yang aman.** Register khusus ‹mscratch› tidak bisa menyebabkan trap. Kita menukar satu register dengannya. Ia berisi alamat dari sebuah tempat penyimpanan yang pasti sah. ¦ **Step 2: a safe place.** The special register ‹mscratch› cannot trap. We swap one register with it. It holds the address of a storage area that is known to be valid.
. **Langkah 3: laporkan.** Sebuah bit mengatakan “sedang di dalam handler”. Kalau sebuah trap terjadi selama bit itu menyala, prosesornya melompat ke alamat khusus yang menghentikan semuanya. $\blacksquare$ ¦ **Step 3: report.** One bit says “inside the handler”. If a trap happens while that bit is on, the processor jumps to a special address that stops everything. $\blacksquare$
}
{ **Store yang sudah pergi.** Supaya cepat, store yang sudah commit menunggu di sebuah antrean, **store buffer**, sebelum masuk ke cache. Tiga periode kemudian memorinya melaporkan sebuah kesalahan untuk salah satunya. Bisakah trap-nya presisi? Syarat apa yang mencegah masalah ini? ¦ **A store that has left.** For speed, stores that have committed wait in a queue, the **store buffer**, before they enter the cache. Three periods later memory reports an error for one of them. Can the trap be precise? What condition prevents this problem?
. **Langkah 1: tidak bisa.** Instruksi yang lebih muda sudah commit, dan sudah mengubah register. ¦ **Step 1: it cannot.** Younger instructions have already committed, and have changed registers.
. **Langkah 2: syaratnya.** Semua yang **bisa** gagal harus diperiksa sebelum commit: alamatnya kelipatan 4, terjemahan dari halamannya, dan izinnya. Setelah commit sebuah store tidak boleh ditolak lagi. ¦ **Step 2: the condition.** Everything that **can** fail must be checked before the commit: whether the address is a multiple of 4, the translation of its page, and the permission. After the commit a store may no longer be refused.
. **Langkah 3: yang tersisa.** Kerusakan yang sebenarnya di memori dilaporkan sebagai sebuah interupsi yang tidak presisi. Biasanya programnya lalu dihentikan. $\blacksquare$ ¦ **Step 3: what remains.** Real damage in memory is reported as an interrupt that is not precise. Usually the program is then stopped. $\blacksquare$
}
? Sebuah ‹lw› yang gagal ketahuan di tahap hitung. Pada saat yang sama sebuah instruksi ilegal yang lebih tua ada di tahap memori. Yang mana yang harus dilaporkan? ¦ A failing ‹lw› is noticed in execute. At the same time an older illegal instruction is in the memory stage. Which one must be reported?
+ Instruksi yang ilegal, karena ia lebih tua ¦ The illegal instruction, because it is older
- ‹lw›, karena ia ketahuan lebih dulu ¦ The ‹lw›, because it was noticed first
- Keduanya ¦ Both of them
- Tidak satu pun ¦ Neither of them
^ Sebabnya berjalan sampai tahap yang terakhir. ¦ The cause travels to the last stage.
? Kenapa bug ‹IMPRECISE› tidak terlihat di uji yang pertama? ¦ Why did the bug ‹IMPRECISE› not show in the first test?
+ Karena store yang sama dikerjakan lagi setelah handler-nya, dengan hasil yang sama ¦ Because the same store was executed again after the handler, with the same result
- Karena store-nya tidak pernah terjadi ¦ Because the store never happened
- Karena modelnya punya bug yang sama ¦ Because the model had the same bug
- Karena program acaknya tidak punya store ¦ Because the random programs had no stores
^ Mengulang sebuah penulisan tidak mengubah apa-apa. ¦ Repeating a write changes nothing.
? Ke mana handler kembali setelah sebuah ‹ecall›? ¦ Where does the handler return to after an ‹ecall›?
+ ‹mepc› + 4
- ‹mepc›
- 0
- ‹mtvec›
^ Kalau ia kembali ke ‹mepc›, ‹ecall› itu dikerjakan lagi untuk selamanya. ¦ If it returned to ‹mepc›, that ‹ecall› would be executed again forever.
? Sebuah load membaca dari sebuah halaman yang belum ada di memori. Ke mana handler-nya kembali setelah ia mengambil halaman itu? ¦ A load reads from a page that is not in memory yet. Where does the handler return to after it has fetched that page?
+ Ke ‹mepc›, supaya load itu diulang ¦ To ‹mepc›, so that the load is repeated
- Ke ‹mepc› + 4 ¦ To ‹mepc› + 4
- Ke awal dari programnya ¦ To the start of the program
- Ke ‹mtvec› ¦ To ‹mtvec›
^ Sekarang halamannya ada, dan load itu berhasil. ¦ Now the page is there, and the load succeeds.
? Apa yang membuat emulasi dari ‹mul› tidak terlihat oleh programnya? ¦ What makes the emulation of ‹mul› invisible to the program?
+ Handler-nya mengembalikan semua yang dipinjamnya ¦ The handler gives back everything that it borrows
- Handler-nya lebih cepat dari 100 periode ¦ The handler takes less than 100 periods
- Programnya tidak punya percabangan ¦ The program has no branches
- ‹mul› hanya dipakai sekali ¦ ‹mul› is used only once
^ Hanya waktunya yang bisa membocorkannya. ¦ Only the time can give it away.
? Kenapa CSR juga ditulis di tahap yang terakhir? ¦ Why are CSRs also written in the last stage?
+ Supaya instruksi yang dibuang tidak sempat mengubahnya ¦ So that a dropped instruction cannot change them
- Karena CSR lambat ¦ Because CSRs are slow
- Karena hanya ada satu CSR ¦ Because there is only one CSR
- Supaya mereka tidak memerlukan clock ¦ So that they need no clock
^ Sebuah ‹mtvec› yang salah, misalnya, akan mengirim trap yang berikutnya ke tempat yang salah. ¦ A wrong ‹mtvec›, for example, would send the next trap to the wrong place.
`),

lesson('ak-halaman', 'ak-memori', 'Memori virtual ¦ Virtual memory', 'Bab ini menjelaskan cara setiap program mendapat alamatnya sendiri, tabel yang menerjemahkan alamat itu, dan kenapa prosesornya harus mengingat jawabannya. ¦ This chapter explains how every program gets addresses of its own, the tables that translate them, and why the processor must remember the answers.', String.raw`
. Di komputermu puluhan program berjalan bersamaan. Dua di antaranya mungkin memakai alamat yang sama, misalnya ‹0x1000›, tanpa saling mengganggu. Bagaimana itu mungkin, kalau hanya ada satu memori? ¦ On your computer dozens of programs run at the same time. Two of them may use the same address, say ‹0x1000›, without disturbing each other. How is that possible, if there is only one memory?
. Jawabannya adalah bahwa alamat di dalam sebuah program bukan alamat di memorinya. Perangkat kerasnya menerjemahkan setiap alamat, dan setiap program punya terjemahannya sendiri. ¦ The answer is that an address in a program is not an address in the memory. The hardware translates every address, and every program has a translation of its own.
: Alamat virtual dan fisik ¦ Virtual and physical addresses :: Alamat **virtual** adalah yang dipakai oleh programnya. Alamat **fisik** adalah tempat yang sebenarnya di memori. ¦ A **virtual** address is the one used by the program. A **physical** address is the real place in memory.
: Halaman ¦ Page :: Sepotong memori dengan 4 KiB, yang diterjemahkan seluruhnya sekaligus. ¦ A piece of memory of 4 KiB, which is translated as a whole.
: Tabel halaman ¦ Page table :: Sebuah tabel di memori, yang diisi oleh sistem operasi. Ia mengatakan ke halaman fisik mana setiap halaman virtual pergi, dan apa yang boleh dilakukan di sana: membaca, menulis, atau menjalankan. ¦ A table in memory, filled by the operating system. It says to which physical page every virtual page goes, and what may be done there: read, write or execute.
# Tabel yang bertingkat ¦ Tables in levels
. Sebuah alamat 32 bit punya $2^{20}$ halaman. Satu tabel yang datar memerlukan sejuta entri untuk setiap program, meskipun kebanyakan tidak dipakai. Jadi RISC-V memecah tabel itu. Cara untuk 32 bit disebut **Sv32**. ¦ A 32-bit address has $2^{20}$ pages. One flat table needs a million entries for every program, even if most are not used. So RISC-V breaks that table up. Its scheme for 32 bits is called **Sv32**.
. Alamatnya dipecah menjadi 10 + 10 + 12 bit. Sepuluh yang pertama memilih sebuah entri di **tabel akar**. Entri itu menunjuk ke tabel yang kedua. Sepuluh yang berikutnya memilih sebuah entri di sana, dan entri itu berisi halaman fisiknya. Dua belas bit yang terakhir adalah tempat di dalam halamannya, dan tidak diterjemahkan. ¦ The address is split into 10 + 10 + 12 bits. The first ten choose an entry in the **root table**. That entry points to a second table. The next ten choose an entry there, and that entry holds the physical page. The last twelve bits are the place inside the page, and are not translated.
@ ak-sv32 Penelusuran Sv32: dua bacaan memori untuk satu alamat. ¦ The Sv32 walk: two memory reads for one address.
{! **Kenapa bertingkat.** Sebuah program memakai $u$ halaman. Tabelnya memerlukan paling banyak $1+u$ halaman, dan paling sedikit $1+\left\lceil\frac u{1024}\right\rceil$. Sebuah tabel yang datar selalu memerlukan 1024 halaman, atau 4 MiB. ¦ **Why levels.** A program uses $u$ pages. Its tables need at most $1+u$ pages, and at least $1+\left\lceil\frac u{1024}\right\rceil$. A flat table always needs 1024 pages, or 4 MiB.
. **Asumsi:** halaman 4 KiB, entri 4 byte, alamat 32 bit, dan $u\ge1$. ¦ **Assumptions:** pages of 4 KiB, entries of 4 bytes, 32-bit addresses, and $u\ge1$.
. **Langkah 1: batas atas.** Tabel akarnya satu halaman. Sebuah tabel yang kedua hanya dibuat untuk setiap potongan 4 MiB yang dipakai. Setiap halaman dari programnya ada di satu potongan, jadi ada paling banyak $u$ potongan. ¦ **Step 1: the upper bound.** The root table is one page. A second table is made only for every chunk of 4 MiB that is used. Every page of the program lies in one chunk, so there are at most $u$ chunks.
. **Langkah 2: batas bawah.** Satu tabel yang kedua punya $\frac{4096}4=1024$ entri, jadi ia melayani paling banyak 1024 halaman. ¦ **Step 2: the lower bound.** One second table has $\frac{4096}4=1024$ entries, so it serves at most 1024 pages.
. **Langkah 3: tabel yang datar** punya $2^{20}$ entri dengan 4 byte, dipakai atau tidak. $\blacksquare$ ¦ **Step 3: the flat table** has $2^{20}$ entries of 4 bytes, used or not. $\blacksquare$
}
{= **Berapa tabel untuk sebuah program yang kecil?** Ia punya 2 MiB kode dan data di awal dari alamatnya, dan tumpukan sebesar 64 KiB di akhirnya. ¦ **How many tables for a small program?** It has 2 MiB of code and data at the start of its addresses, and a stack of 64 KiB at the end.
. **Potongannya.** 512 halaman ada di potongan yang pertama, dan 16 di potongan yang terakhir. ¦ **The chunks.** 512 pages are in the first chunk, and 16 in the last one.
. **Tabelnya.** Satu akar dan dua tabel: 3 halaman, atau 12 KiB. Itu 0.6 % dari memorinya, dan bukan 4 MiB. ¦ **The tables.** One root and two tables: 3 pages, or 12 KiB. That is 0.6 % of its memory, and not 4 MiB.
}
# TLB
. Sekarang setiap akses ke memori memerlukan dua pembacaan tambahan untuk menerjemahkan. Semuanya akan menjadi tiga kali lebih lambat. Tetapi sebuah program biasanya tinggal lama di halaman yang sama. Jadi kita mengingat jawabannya. ¦ Now every access to memory needs two extra reads for the translation. Everything would become three times slower. But a program usually stays in the same page for a while. So we remember the answers.
: TLB ¦ TLB :: Translation lookaside buffer. Sebuah [cache](#/chips/lessons/ak-cache) kecil untuk terjemahan yang terakhir dipakai. ¦ Translation lookaside buffer. A small [cache](#/chips/lessons/ak-cache) for the translations used last.
: Jangkauan ¦ Reach :: Banyaknya memori yang bisa diterjemahkan tanpa miss di TLB: banyaknya tempat dikali ukuran dari halamannya. ¦ The amount of memory that can be translated without a TLB miss: the number of places times the page size.
. Program berikut meniru semuanya: tabelnya, penelusurannya, dan sebuah TLB dengan 16 tempat. Ia membaca sebuah matriks $512\times512$ dengan dua urutan. ¦ The next program imitates all of it: the tables, the walk, and a TLB with 16 places. It reads a $512\times512$ matrix in two orders.
$ arch/tlb.py
> tlb
. Tiga baris yang terakhir menunjukkan izinnya. Alamat ‹0x1004› boleh dibaca, tetapi tidak boleh ditulis. Alamat ‹0x5000› tidak punya halaman sama sekali. Kedua yang terakhir menyebabkan sebuah [trap](#/chips/lessons/ak-trap). ¦ The last three lines show the permissions. Address ‹0x1004› may be read, but not written. Address ‹0x5000› has no page at all. The last two cause a [trap](#/chips/lessons/ak-trap).
{! **Baris lawan kolom.** Sebuah matriks dengan $n\times n$ kata disimpan per baris, dengan $n$ sebuah pangkat dari dua dan $4n\le4096$. Kalau dibaca per baris, setiap halaman meleset sekali. Kalau dibaca per kolom, dan TLB-nya memakai LRU dengan lebih sedikit tempat daripada banyaknya halaman, setiap halaman meleset di **setiap** kolom. ¦ **Rows against columns.** A matrix of $n\times n$ words is stored by rows, with $n$ a power of two and $4n\le4096$. If it is read by rows, every page misses once. If it is read by columns, and the TLB uses LRU with fewer places than there are pages, every page misses in **every** column.
. **Asumsi:** matriksnya mulai di awal dari sebuah halaman, dan tidak ada akses yang lain. ¦ **Assumptions:** the matrix starts at the beginning of a page, and there are no other accesses.
. **Langkah 1: per baris.** Alamatnya terus naik. Jadi setiap halaman dikunjungi sekali, tanpa terputus. ¦ **Step 1: by rows.** The address keeps rising. So every page is visited once, without a break.
. **Langkah 2: per kolom.** Satu kolom melewati semua $\frac{4n^2}{4096}$ halaman. Kolom yang berikutnya mulai lagi dari awal, dalam urutan yang sama. Itu sebuah loop dengan lebih banyak anggota daripada tempat, dan [LRU lalu selalu meleset](#/chips/lessons/ak-cache). $\blacksquare$ ¦ **Step 2: by columns.** One column passes through all $\frac{4n^2}{4096}$ pages. The next column starts again from the top, in the same order. That is a loop with more members than places, and [LRU then always misses](#/chips/lessons/ak-cache). $\blacksquare$
}
{= **Periksa tabelnya untuk $n=512$.** Matriksnya 1 MiB, atau 256 halaman. ¦ **Check the table for $n=512$.** The matrix is 1 MiB, or 256 pages.
. **Per baris.** 256 miss, masing-masing dengan dua pembacaan: $\frac{512}{262144}=0.0020$ per akses. ¦ **By rows.** 256 misses, each with two reads: $\frac{512}{262144}=0.0020$ per access.
. **Per kolom.** $256\cdot512=131072$ miss. Setiap halaman berisi dua baris dari matriksnya, jadi separuh dari aksesnya tetap kena. Itu $\frac{2\cdot131072}{262144}=1$ pembacaan tambahan per akses. ¦ **By columns.** $256\cdot512=131072$ misses. Every page holds two rows of the matrix, so half of the accesses still hit. That is $\frac{2\cdot131072}{262144}=1$ extra read per access.
. **Halaman yang besar.** Sebuah entri di tabel akar boleh juga langsung menunjuk ke 4 MiB. Satu entri lalu menutup seluruh matriksnya. Karena itu basis data dan simulasi meminta halaman yang besar. ¦ **Large pages.** An entry of the root table may also point directly to 4 MiB. One entry then covers the whole matrix. That is why databases and simulations ask for large pages.
}
& ak-jangkau Bacaan tambahan per akses untuk akses acak, terhadap $\log_2$ banyaknya halaman yang dipakai. Penggeser: tempat di TLB. Lewat jangkauan TLB, biayanya naik cepat. ¦ Extra reads per access for random accesses, against $\log_2$ of the pages in use. Slider: places in the TLB. Beyond the TLB's reach, the cost rises quickly.
# Cache dan TLB sekaligus ¦ Cache and TLB at once
. Kalau cache-nya menunggu TLB, setiap load menjadi satu periode lebih lambat. Lebih baik kalau keduanya mulai bersamaan. Tetapi cache-nya memerlukan nomor set dari alamat **fisik**, dan itu belum diketahui. ¦ If the cache waits for the TLB, every load becomes a period slower. It is better if both start together. But the cache needs the set number of the **physical** address, and that is not known yet.
{! **Kapan keduanya bisa bersamaan.** Sebuah cache bisa mulai mencari sebelum terjemahannya selesai kalau $\frac{\text{ukuran}}{\text{way}}\le\text{ukuran halaman}$. ¦ **When both can go together.** A cache can start looking before the translation is done if $\frac{\text{size}}{\text{ways}}\le\text{page size}$.
. **Asumsi:** tag-nya fisik, dan dibandingkan setelah TLB menjawab. ¦ **Assumption:** the tags are physical, and are compared after the TLB has answered.
. **Langkah 1: bit yang diperlukan.** Nomor set dan tempat di dalam baris bersama-sama punya $\log_2\frac{\text{ukuran}}{\text{way}}$ bit. ¦ **Step 1: the bits needed.** The set number and the place inside the line together have $\log_2\frac{\text{size}}{\text{ways}}$ bits.
. **Langkah 2: dari mana mereka datang.** Kalau itu paling banyak 12, semuanya ada di bagian yang tidak diterjemahkan. Jadi mereka sama di alamat virtual dan fisik. ¦ **Step 2: where they come from.** If that is at most 12, all of them lie in the part that is not translated. So they are the same in the virtual and the physical address.
. **Langkah 3: hanya satu salinan.** Dua alamat virtual mungkin menunjuk ke data fisik yang sama. Mereka lalu jatuh di set yang sama, dengan tag yang sama. Jadi datanya tidak pernah ada dua kali di cache. $\blacksquare$ ¦ **Step 3: only one copy.** Two virtual addresses may point to the same physical data. They then fall in the same set, with the same tag. So the data are never in the cache twice. $\blacksquare$
. **Artinya.** Karena itu cache L1 dari chip x86 lama tetap di 32 KiB dengan 8 way: $\frac{32}8=4$ KiB, tepat di batasnya. Untuk 48 KiB diperlukan 12 way. ¦ **What it means.** That is why the L1 cache of x86 chips stayed at 32 KiB with 8 ways for so long: $\frac{32}8=4$ KiB, exactly at the limit. For 48 KiB one needs 12 ways.
}
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Sv32 | 10 + 10 + 12 bit, dua pembacaan ¦ 10 + 10 + 12 bits, two reads |
| TLB | Mengingat terjemahan yang terakhir ¦ Remembers the last translations |
| Jangkauan ¦ Reach | Tempat dikali ukuran halaman ¦ Places times page size |
| Cache dan TLB ¦ Cache and TLB | Bersamaan kalau ukuran dibagi way $\le$ halaman ¦ Together if size divided by ways $\le$ page |
# Tantangan ¦ Challenges
{ **Meminjam dari SSD.** Kalau memorinya penuh, sistem operasi menaruh sebagian halamannya di SSD. Sebuah akses ke memori memakan 100 ns. Mengambil sebuah halaman dari SSD memakan 100 µs. Berapa bagian dari aksesnya yang boleh pergi ke SSD supaya rata-ratanya hanya 10 % lebih lambat? Apa artinya untuk ukuran dari memorinya? ¦ **Borrowing from the SSD.** If memory is full, the operating system puts some of its pages on the SSD. An access to memory takes 100 ns. Fetching a page from the SSD takes 100 µs. What share of accesses may go to the SSD so that the mean is only 10 % slower? What does this mean for the size of the memory?
. **Langkah 1: hitung.** $100+p\cdot10^5\le110$ memberi $p\le10^{-4}$, jadi satu dari sepuluh ribu. ¦ **Step 1: compute.** $100+p\cdot10^5\le110$ gives $p\le10^{-4}$, so one in ten thousand.
. **Langkah 2: artinya.** Memorinya harus memuat hampir semua halaman yang **sedang dipakai**. Begitu mereka tidak muat, komputernya menjadi ratusan kali lebih lambat, dan bukan hanya 10 %. $\blacksquare$ ¦ **Step 2: what it means.** Memory must hold almost all pages that are **currently in use**. As soon as they do not fit, the computer becomes hundreds of times slower, and not just 10 %. $\blacksquare$
. Peralihan itu sangat tajam, dan disebut **thrashing**. ¦ That change is very sudden, and is called **thrashing**.
}
{ **Tiga tingkat, dan mesin virtual.** Sv39 memakai 39 bit: 9 + 9 + 9 + 12, dengan entri 8 byte. Kenapa 9, dan bukan 10? Di sebuah mesin virtual sistem operasi tamu punya tabelnya sendiri. Tetapi alamat “fisik” dari tamu itu diterjemahkan lagi oleh inangnya. Berapa pembacaan yang diperlukan untuk satu terjemahan, kalau keduanya memakai Sv39? ¦ **Three levels, and virtual machines.** Sv39 uses 39 bits: 9 + 9 + 9 + 12, with entries of 8 bytes. Why 9, and not 10? In a virtual machine the guest operating system has tables of its own. But the “physical” addresses of that guest are translated once more by the host. How many reads does one translation need, if both use Sv39?
. **Langkah 1: kenapa 9.** $\frac{4096}8=512=2^9$. Jadi sebuah tabel tetap tepat satu halaman. ¦ **Step 1: why 9.** $\frac{4096}8=512=2^9$. So a table is still exactly one page.
. **Langkah 2: di mesin virtual.** Untuk membaca satu tabel dari tamu, alamatnya harus diterjemahkan dulu oleh inangnya dengan 3 pembacaan. Jadi setiap tingkat memerlukan $3+1$. Di akhirnya hasilnya juga harus diterjemahkan. ¦ **Step 2: in a virtual machine.** To read one table of the guest, its address must first be translated by the host with 3 reads. So every level needs $3+1$. At the end the result must be translated too.
. **Langkah 3: jumlahkan.** $3\cdot(3+1)+3=15$. Tanpa TLB sebuah load menjadi 16 pembacaan. $\blacksquare$ ¦ **Step 3: add up.** $3\cdot(3+1)+3=15$. Without a TLB one load becomes 16 reads. $\blacksquare$
}
{ **Terjemahan yang basi.** Sistem operasinya mengambil izin untuk menulis dari sebuah halaman, di tabelnya. Tetapi inti yang lain masih punya terjemahan yang lama di TLB-nya. Apa yang bisa salah? Tulis urutan yang benar dari langkah-langkahnya sebelum halaman itu diberikan ke program yang lain. ¦ **Stale translations.** The operating system takes away the permission to write to a page, in the table. But another core still has the old translation in its TLB. What can go wrong? Write the right order of steps before that page is given to another program.
. **Langkah 1: bahayanya.** Inti yang lain itu terus menulis ke sebuah halaman yang sekarang milik program yang lain. Itu sebuah lubang keamanan, dan bukan hanya sebuah bug. ¦ **Step 1: the danger.** That other core keeps writing to a page that now belongs to another program. That is a security hole, and not just a bug.
. **Langkah 2: urutannya.** (a) Ubah tabelnya. (b) Kosongkan TLB sendiri dengan ‹sfence.vma›. (c) Kirim sebuah interupsi ke semua inti yang mungkin punya terjemahan itu. (d) Tunggu jawaban dari **semuanya**. (e) Baru setelah itu pakai lagi halamannya. $\blacksquare$ ¦ **Step 2: the order.** (a) Change the table. (b) Empty the own TLB with ‹sfence.vma›. (c) Send an interrupt to all cores that may have that translation. (d) Wait for the answers of **all** of them. (e) Only then reuse the page. $\blacksquare$
. **Artinya.** Perangkat kerasnya tidak menjaga TLB tetap cocok satu sama lain. Langkah (d) membuat ini mahal: ribuan periode di sebuah mesin yang besar. ¦ **What it means.** The hardware does not keep TLBs in agreement. Step (d) makes this expensive: thousands of periods on a large machine.
}
? Berapa bit dari sebuah alamat 32 bit yang diterjemahkan, kalau halamannya 4 KiB? ¦ How many bits of a 32-bit address are translated, if pages are 4 KiB?
+ 20
- 12
- 32
- 10
^ $32-12$. ¦ $32-12=20$.
? Sebuah TLB punya 64 tempat, dan halamannya 4 KiB. Berapa jangkauannya? ¦ A TLB has 64 places, and pages are 4 KiB. What is its reach?
+ 256 KiB
- 64 KiB
- 4 MiB
- 16 KiB
^ $64\cdot4$ KiB. ¦ $64\cdot4=256$ KiB.
? Berapa pembacaan tambahan yang diperlukan oleh sebuah miss di TLB, di Sv32 dengan halaman yang biasa? ¦ How many extra reads does a TLB miss need, in Sv32 with ordinary pages?
+ 2
- 1
- 3
- 4
^ Itu satu untuk setiap tingkat. ¦ That is one for every level.
? Sebuah cache 64 KiB punya tag fisik, dan halamannya 4 KiB. Berapa way paling sedikit supaya ia bisa mulai mencari sebelum terjemahannya selesai? ¦ A cache of 64 KiB has physical tags, and pages are 4 KiB. What is the smallest number of ways that lets it start looking before the translation is done?
+ 16
- 8
- 4
- 2
^ $\frac{64}4$. ¦ $\frac{64}4=16$.
? Kenapa sebuah entri di tabel halaman juga menyimpan izinnya? ¦ Why does an entry of the page table also hold the permissions?
+ Supaya setiap akses diperiksa di jalur yang sama dengan terjemahannya ¦ So that every access is checked on the same path as its translation
- Supaya tabelnya lebih kecil ¦ So that the table is smaller
- Supaya TLB-nya lebih cepat ¦ So that the TLB is faster
- Karena prosesornya tidak punya mode yang lain ¦ Because the processor has no other modes
^ Tidak ada jalan ke memori yang tidak melewatinya. ¦ There is no way to memory that avoids it.
? TLB-nya kena di 99 % akses. Sebuah miss memakan 2 pembacaan dengan 50 periode. Berapa periode tambahan rata-ratanya? ¦ The TLB hits in 99 % of the accesses. A miss takes 2 reads of 50 periods. What is the mean number of extra periods?
+ 1.0
- 0.5
- 100
- 2.0
^ $0.01\cdot100$. ¦ $0.01\cdot100=1$.
`),

lesson('ak-koheren', 'ak-memori', 'Cache yang koheren ¦ Coherent caches', 'Bab ini menjelaskan cara beberapa inti dengan cache masing-masing tetap setuju tentang isi memori, dan memeriksa protokolnya dengan mengunjungi semua keadaannya. ¦ This chapter explains how several cores with a cache each keep agreeing about the contents of memory, and checks the protocol by visiting all of its states.', String.raw`
. Inti 0 dan inti 1 sama-sama membaca sebuah variabel ‹x› yang berisi 0. Sekarang keduanya punya sebuah salinan di [cache](#/chips/lessons/ak-cache)-nya. Lalu inti 0 menulis 1, di salinannya sendiri. ¦ Core 0 and core 1 both read a variable ‹x› that holds 0. Now both have a copy in their [cache](#/chips/lessons/ak-cache). Then core 0 writes 1, into its own copy.
. Kalau tidak ada yang memberitahu inti 1, ia akan terus membaca 0 untuk selamanya. Tidak ada antrean atau kunci di antara dua inti yang lalu bisa bekerja. ¦ If nobody tells core 1, it will go on reading 0 forever. No queue or lock between two cores could then work.
: Koherensi ¦ Coherence :: Jaminan dari perangkat keras bahwa semua inti setuju tentang isi dari setiap alamat: setiap pembacaan mengembalikan penulisan yang terakhir ke alamat itu. ¦ The guarantee by the hardware that all cores agree about the contents of every address: every read returns the last write to that address.
: Protokol ¦ Protocol :: Aturan tentang pesan mana yang dikirim oleh cache-cache-nya satu sama lain, dan kapan. ¦ The rules about which messages the caches send one another, and when.
# Tiga keadaan ¦ Three states
. Protokol yang paling sederhana disebut **MSI**. Setiap cache memberi setiap barisnya satu dari tiga keadaan. ¦ The simplest protocol is called **MSI**. Every cache gives every line one of three states.
| Keadaan ¦ State | Artinya ¦ Meaning | Yang boleh dilakukan ¦ What is allowed
| M (modified) | Satu-satunya salinan, dan mungkin berbeda dari memori ¦ The only copy, and perhaps different from memory | Membaca dan menulis ¦ Reading and writing
| S (shared) | Sebuah salinan yang sama dengan memori, dan mungkin ada yang lain ¦ A copy equal to memory, and there may be others | Membaca ¦ Reading
| I (invalid) | Tidak punya salinan ¦ No copy | Tidak ada ¦ Nothing
. Aturannya: untuk setiap baris, pada setiap saat, ada **satu penulis atau banyak pembaca**, dan tidak pernah keduanya. ¦ The rule: for every line, at every moment, there is **one writer or many readers**, and never both.
{! **Aturan itu cukup.** Misalkan aturan itu berlaku, dan setiap salinan yang baru diisi dengan nilai yang terakhir ditulis. Maka setiap pembacaan mengembalikan penulisan yang terakhir ke alamat itu. ¦ **That rule is enough.** Suppose that rule holds, and every new copy is filled with the value written last. Then every read returns the last write to that address.
. **Asumsi:** untuk membaca diperlukan S atau M, dan untuk menulis M. Setiap penulisan terjadi pada satu saat. ¦ **Assumptions:** reading needs S or M, and writing needs M. Every write happens at one moment.
. **Langkah 1: bagi waktunya.** Selama ada sebuah M kita menyebutnya masa menulis. Selama tidak ada, masa membaca. ¦ **Step 1: divide time.** While someone has M we call it a writing period. While nobody has, a reading period.
. **Langkah 2: di masa menulis** hanya satu inti yang membaca dan menulis. Ia melihat penulisannya sendiri. ¦ **Step 2: in a writing period** only one core reads and writes. It sees its own writes.
. **Langkah 3: di masa membaca** nilainya tidak berubah. Semua salinannya diisi dengan nilai dari akhir masa menulis yang sebelumnya. $\blacksquare$ ¦ **Step 3: in a reading period** the value does not change. All copies were filled with the value from the end of the last writing period. $\blacksquare$
. **Batas berlakunya:** itu untuk **satu** alamat. Urutan di antara dua alamat adalah [soal yang lain](#/chips/lessons/ak-urutan). ¦ **Where it stops:** that is for **one** address. The order between two addresses is [another matter](#/chips/lessons/ak-urutan).
}
# Direktori ¦ The directory
. Bagaimana sebuah cache yang ingin menulis menemukan semua salinan yang lain? Dengan sedikit inti ia bisa bertanya ke semuanya. Dengan banyak inti itu terlalu mahal. ¦ How does a cache that wants to write find all other copies? With few cores it can ask all of them. With many cores that is too expensive.
: Direktori ¦ Directory :: Sebuah tabel di samping memorinya, yang mencatat cache mana yang punya setiap baris. ¦ A table next to the memory, which records which caches have every line.
@ ak-direktori Inti 1 ingin menulis baris yang dimiliki inti 0 dan 2. ¦ Core 1 wants to write a line held by cores 0 and 2.
. Yang ingin menulis bertanya ke direktorinya. Direktori menyuruh semua yang punya salinan untuk melepasnya. Ia **menunggu semua jawabannya**. Baru setelah itu ia memberi izin. ¦ Whoever wants to write asks the directory. The directory tells all that have a copy to drop it. It **waits for every answer**. Only then does it grant permission.
{= **Harga dari sebuah penulisan.** Berapa pesan yang diperlukan untuk menulis ke sebuah baris yang juga ada di $s$ inti lain? Dan berapa bit yang diperlukan oleh direktori untuk 64 inti dengan baris 64 byte? ¦ **The price of a write.** How many messages are needed to write to a line that $s$ other cores have as well? And how many bits does the directory need for 64 cores with lines of 64 bytes?
. **Pesannya.** Satu permintaan, $s$ perintah, $s$ jawaban, dan satu izin: $2s+2$. Lamanya hanya empat perjalanan, karena $s$ perintah itu pergi bersamaan. ¦ **The messages.** One request, $s$ orders, $s$ answers and one grant: $2s+2$. The time is only four trips, because those $s$ orders go together.
. **Bit-nya.** Satu untuk setiap inti dan dua untuk keadaannya: $\frac{66}{512}=13$ % dari memorinya. ¦ **The bits.** One for every core and two for the state: $\frac{66}{512}=13$ % of the memory.
. **Artinya.** Untuk 1000 inti direktorinya lebih besar dari datanya. Jadi orang lalu hanya mencatat kelompok dari inti, atau beberapa nama saja. ¦ **What it means.** For 1000 cores the directory is larger than the data. So people then record only groups of cores, or just a few names.
}
# Mengunjungi semua keadaan ¦ Visiting all states
. Protokol ini terlihat sederhana. Tetapi pesannya memerlukan waktu, dan selama mereka di jalan hal-hal yang lain terjadi. Manusia mudah melewatkan sebuah kasus. Jadi kita membiarkan komputer mencoba **setiap** urutan dari kejadiannya. ¦ This protocol looks simple. But its messages take time, and while they are on their way other things happen. People easily miss a case. So we let a computer try **every** order of events.
. Program berikut menggambarkan tiga cache, sebuah direktori, dan semua pesan yang ada di jalan. ‹IS› berarti “menunggu S”, dan ‹IM› berarti “menunggu M”. Fungsi ‹steps› menghasilkan semua yang bisa terjadi berikutnya. ¦ The next program describes three caches, a directory, and all messages on their way. ‹IS› means “waiting for S”, and ‹IM› means “waiting for M”. The function ‹steps› produces everything that can happen next.
$ arch/msi.py
> msi
{! **Pencarian ini adalah sebuah bukti.** Kalau ia selesai tanpa menemukan sebuah kesalahan, aturannya berlaku untuk tiga cache dan satu baris, untuk setiap urutan dan setiap penundaan. ¦ **This search is a proof.** If it ends without finding a mistake, the rule holds for three caches and one line, for every order and every delay.
. **Asumsi:** programnya menggambarkan protokolnya dengan benar. Setiap cache punya paling banyak satu permintaan sekaligus, jadi banyaknya keadaan berhingga. ¦ **Assumptions:** the program describes the protocol faithfully. Every cache has at most one request at a time, so the number of states is finite.
. **Langkah 1: tidak ada yang terlewat.** Misalkan ada keadaan yang bisa dicapai, tetapi tidak ada di ‹seen›. Ambil jalan ke sebuah keadaan seperti itu yang paling pendek. Keadaan yang sebelumnya ada di ‹seen›. Jadi ia pernah ada di ‹layer›, dan semua langkahnya sudah dicoba, termasuk yang ini. Itu bertentangan. ¦ **Step 1: none is missed.** Suppose there are states that can be reached, but are not in ‹seen›. Take the shortest path to such a state. The state before it is in ‹seen›. So it was once in ‹layer›, and all its steps were tried, including this one. That is a contradiction.
. **Langkah 2: semuanya diperiksa.** ‹wrong› dipanggil untuk setiap anggota dari ‹layer›. Jadi tidak ada keadaan yang bisa dicapai yang salah. $\blacksquare$ ¦ **Step 2: all are checked.** ‹wrong› is called for every member of ‹layer›. So no state that can be reached is wrong. $\blacksquare$
. **Batas berlakunya:** ini bukan sebuah bukti untuk 64 inti. Tetapi dalam praktik kebanyakan bug di protokol sudah muncul dengan dua atau tiga. ¦ **Where it stops:** this is not a proof for 64 cores. But in practice most protocol bugs already show with two or three.
}
. Sekarang kita mencoba sebuah direktori yang tidak sabar. Ia memberi izin untuk menulis tanpa menunggu para pembacanya: ¦ Now we try an impatient directory. It grants permission to write without waiting for the readers:
> msi_bug
. Di akhirnya cache 0 punya S dan cache 1 punya M. Berikutnya direktori yang benar, tetapi dengan sebuah jaringan di mana dua pesan ke cache yang sama boleh saling menyalip: ¦ At the end cache 0 has S and cache 1 has M. Next the correct directory, but with a network where two messages to the same cache may overtake each other:
> msi_overtake
. Di langkah 5 perintah untuk melepas mendahului data yang harus dilepas. Cache 0 menjawab “sudah”. Lalu datanya sampai, dan cache 0 mengira bahwa ia punya salinan yang sah. ¦ In step 5 the order to let go overtakes the very data to be let go. Cache 0 answers “done”. Then the data arrive, and cache 0 believes that it has a valid copy.
. Pencarian ini bekerja lapis demi lapis. Jadi contoh yang ditemukannya selalu salah satu yang **terpendek**, dan manusia bisa membacanya. ¦ This search works layer by layer. So the example it finds is always one of the **shortest**, and people can read it.
{= **Perbaiki kasus itu tanpa mengubah jaringannya.** ¦ **Repair that case without changing the network.**
. **Sebuah keadaan yang baru.** Sebuah cache di ‹IS› yang disuruh melepas harus mengingat itu. Ia menjawab, dan pergi ke sebuah keadaan “IS, lalu I”. Saat datanya sampai, ia memakainya sekali untuk load yang menunggu, dan lalu membuangnya. ¦ **A new state.** A cache in ‹IS› that is told to let go must remember this. It answers, and goes to a state “IS, then I”. When the data arrive, it uses them once for the waiting load, and then drops them.
. **Kenapa sekali boleh?** Load itu bisa dianggap terjadi **sebelum** penulisan yang menyuruhnya melepas. ¦ **Why is once allowed?** That load can be taken to have happened **before** the write that told it to let go.
. **Artinya.** Protokol yang sungguhan punya puluhan keadaan sementara seperti ini. Karena itu mereka diperiksa oleh program. ¦ **What it means.** Real protocols have dozens of such temporary states. That is why they are checked by programs.
}
# Berbagi tanpa sengaja ¦ Sharing by accident
. Koherensi bekerja per **baris**, dan bukan per kata. Bayangkan dua penghitung di dua kata yang bersebelahan. Inti 0 hanya menambah yang pertama, dan inti 1 hanya yang kedua. Barisnya tetap berpindah dari satu cache ke yang lain pada setiap penambahan. ¦ Coherence works per **line**, and not per word. Picture two counters in two neighbouring words. Core 0 only increments the first, and core 1 only the second. The line still moves from one cache to the other on every increment.
: False sharing ¦ False sharing :: Beberapa inti memakai data yang berbeda, tetapi data itu ada di baris yang sama. ¦ Several cores use different data, but those data are in the same line.
& ak-pingpong Kecepatan total saat $N$ inti masing-masing menambah penghitungnya sendiri: di baris terpisah dan di satu baris bersama. Penggeser: clock untuk memindahkan baris. ¦ Total speed when $N$ cores each increment a counter of their own: on separate lines and on one shared line. Slider: clocks to move a line.
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Koherensi ¦ Coherence | Setiap pembacaan melihat penulisan yang terakhir ¦ Every read sees the last write |
| MSI | Satu penulis atau banyak pembaca ¦ One writer or many readers |
| Direktori ¦ Directory | Mencatat siapa yang punya setiap baris ¦ Records who has every line |
| Pencarian keadaan ¦ State search | Mencoba setiap urutan ¦ Tries every order |
| False sharing | Data berbeda, tetapi baris yang sama ¦ Different data, but the same line |
# Tantangan ¦ Challenges
{ **Keadaan E.** Kebanyakan data hanya dipakai oleh satu inti: ia membacanya, dan lalu menulisnya. Berapa permintaan yang dikirim oleh MSI untuk itu? Tambahkan sebuah keadaan E (exclusive), “satu-satunya salinan, dan bersih”. Apa yang berubah di direktorinya? ¦ **The state E.** Most data are used by only one core: it reads them, and then writes them. How many requests does MSI send for this? Add a state E (exclusive), “the only copy, and clean”. What changes in the directory?
. **Langkah 1: MSI** mengirim satu permintaan untuk S, dan satu lagi untuk M. Itu dua perjalanan bolak-balik, meskipun tidak ada orang lain. ¦ **Step 1: MSI** sends one request for S, and another for M. That is two round trips, although nobody else is around.
. **Langkah 2: dengan E.** Kalau tidak ada yang lain yang punya barisnya, direktori menjawab sebuah pembacaan dengan E. Cache-nya lalu boleh pergi dari E ke M tanpa bertanya. Protokol ini disebut MESI. ¦ **Step 2: with E.** If nobody else has the line, the directory answers a read with E. The cache may then go from E to M without asking. This protocol is called MESI.
. **Langkah 3: harganya.** Direktorinya tidak tahu apakah barisnya sudah ditulis. Jadi ia harus memperlakukan pemilik dari E seperti pemilik dari M, dan bertanya dulu sebelum memberi barisnya ke yang lain. $\blacksquare$ ¦ **Step 3: the price.** The directory does not know whether the line has been written. So it must treat the holder of an E like the holder of an M, and ask first before giving the line to another. $\blacksquare$
}
{ **Dua yang ingin menulis.** Cache 0 dan 1 sama-sama punya S, dan keduanya meminta M pada saat yang sama. Ikuti apa yang terjadi di ‹msi.py›. Kenapa yang kalah tidak boleh menganggap bahwa salinannya masih sah saat gilirannya datang? ¦ **Two that want to write.** Caches 0 and 1 both have S, and both ask for M at the same time. Follow what happens in ‹msi.py›. Why may the loser not assume that its copy is still valid when its turn comes?
. **Langkah 1: yang menang.** Direktori mengambil salah satu dulu, misalnya 0. Ia menyuruh cache 1 untuk melepas. Cache 1 sedang menunggu M, jadi ia menjawab dan tetap di ‹IM›. Cache 0 mendapat M dan menulis. ¦ **Step 1: the winner.** The directory takes one of them first, say 0. It tells cache 1 to let go. Cache 1 is waiting for M, so it answers and stays in ‹IM›. Cache 0 gets M and writes.
. **Langkah 2: yang kalah.** Lalu datang permintaan dari 1. Direktori menyuruh 0 melepas, dan memberi 1 sebuah M **dengan datanya**. ¦ **Step 2: the loser.** Then comes the request of 1. The directory tells 0 to let go, and gives 1 an M **with the data**.
. **Langkah 3: kenapa dengan data.** Salinan yang lama dari cache 1 sudah basi. Kalau ia menambah 1 ke salinan itu, penambahan dari cache 0 hilang. $\blacksquare$ ¦ **Step 3: why with the data.** The old copy of cache 1 is stale. If it added 1 to that copy, the increment of cache 0 would be lost. $\blacksquare$
}
{ **Macet.** Permintaan dan jawaban memakai jaringan yang sama, dengan penyangga yang berhingga. Semua penyangga penuh dengan permintaan. Kenapa sistemnya lalu macet untuk selamanya? Temukan sebuah aturan yang mencegahnya. ¦ **Deadlock.** Requests and answers use the same network, with finite buffers. All buffers fill up with requests. Why is the system then stuck forever? Find a rule that prevents it.
. **Langkah 1: lingkarannya.** Direktori baru bisa mengambil permintaan yang berikutnya setelah jawabannya datang. Tetapi jawabannya tidak bisa masuk ke jaringan, karena penuh dengan permintaan. ¦ **Step 1: the cycle.** The directory can take the next request only after the answers arrive. But the answers cannot enter the network, because it is full of requests.
. **Langkah 2: sebuah urutan.** Beri setiap jenis pesan sebuah nomor: permintaan 1, perintah dan izin 2, jawaban 3. Setiap jenis mendapat penyangganya sendiri. Sebuah pesan hanya boleh menunggu yang nomornya lebih tinggi. ¦ **Step 2: an order.** Give every kind of message a number: requests 1, orders and grants 2, answers 3. Every kind gets buffers of its own. A message may wait only for those with a higher number.
. **Langkah 3: kenapa itu cukup.** Jawaban selalu diterima tanpa mengirim apa pun lagi, jadi mereka selalu mengalir. Perintah hanya memerlukan tempat untuk jawabannya, jadi mereka juga mengalir. Jadi setiap permintaan akhirnya selesai, dan yang berikutnya diambil. $\blacksquare$ ¦ **Step 3: why that is enough.** Answers are always accepted without sending anything more, so they always flow. Orders only need room for their answers, so they flow too. So every request finishes in the end, and the next one is taken. $\blacksquare$
}
? Sebuah baris ada di keadaan S di tiga cache. Keadaan mana yang boleh dimiliki oleh cache yang keempat? ¦ A line is in state S in three caches. Which states may a fourth cache have?
+ S atau I ¦ S or I
- Hanya M ¦ Only M
- Hanya I ¦ Only I
- M atau S ¦ M or S
^ Ada banyak pembaca, jadi tidak ada penulis. ¦ There are many readers, so no writer.
? Berapa pesan yang diperlukan untuk menulis ke sebuah baris yang ada di 5 inti lain, lewat sebuah direktori? ¦ How many messages are needed to write to a line held by 5 other cores, through a directory?
+ 12
- 7
- 6
- 10
^ $2\cdot5+2$. ¦ $2\cdot5+2=12$.
? Kenapa direktori harus menunggu jawabannya sebelum ia memberi M? ¦ Why must the directory wait for the answers before it grants M?
+ Karena kalau tidak, sebuah pembaca yang lama masih punya S di samping M itu ¦ Because otherwise an old reader still has S beside that M
- Supaya datanya sempat dimampatkan ¦ So that there is time to compress the data
- Karena jaringannya lambat ¦ Because the network is slow
- Supaya lebih sedikit pesan yang dikirim ¦ So that fewer messages are sent
^ Itu tepat contoh dari direktori yang tidak sabar. ¦ That is exactly the example of the impatient directory.
? Dua inti masing-masing menambah penghitungnya sendiri, di baris yang sama. Apa obatnya? ¦ Two cores each increment a counter of their own, in the same line. What is the cure?
+ Menaruh kedua penghitung itu di baris yang berbeda ¦ Putting the two counters in different lines
- Memakai cache yang lebih besar ¦ Using a larger cache
- Memakai sebuah kunci ¦ Using a lock
- Memakai bilangan yang lebih kecil ¦ Using smaller numbers
^ Yang dibagi adalah barisnya, dan bukan datanya. ¦ What is shared is the line, and not the data.
? Apa yang dibuktikan oleh keluaran “594 keadaan, tidak ada yang salah”? ¦ What does the output “594 states, none of them wrong” prove?
+ Aturannya berlaku untuk tiga cache dan satu baris, di setiap urutan ¦ The rule holds for three caches and one line, in every order
- Aturannya berlaku untuk berapa pun banyaknya cache ¦ The rule holds for any number of caches
- Rangkaian yang sungguhan benar ¦ The real circuit is right
- Protokolnya cepat ¦ The protocol is fast
^ Itu tentang modelnya, dan bukan tentang RTL-nya. ¦ That is about the model, and not about the RTL.
? Apa gunanya keadaan E? ¦ What is the state E for?
+ Untuk menulis data yang tidak dibagi tanpa bertanya lagi ¦ For writing data that are not shared without asking again
- Untuk menyimpan data yang rusak ¦ For keeping damaged data
- Untuk membagi data dengan lebih banyak inti ¦ For sharing data with more cores
- Untuk menandai baris yang akan dibuang ¦ For marking lines that will be dropped
^ Membaca dan lalu menulis menjadi hanya satu permintaan. ¦ Reading and then writing becomes only one request.
`),

lesson('ak-urutan', 'ak-memori', 'Urutan memori ¦ Memory order', 'Bab ini menjelaskan kenapa dua inti bisa melihat penulisan ke memori dalam urutan yang mengejutkan, model yang mengatur itu, dan cara mengembalikan urutannya dengan fence. ¦ This chapter explains why two cores can see writes to memory in a surprising order, the models that govern this, and how fences restore the order.', String.raw`
. Dua variabel ‹x› dan ‹y› mulai dengan 0. Inti 0 menulis ‹x = 1›, dan lalu membaca ‹y›. Inti 1 menulis ‹y = 1›, dan lalu membaca ‹x›. Bisakah **keduanya** membaca 0? ¦ Two variables ‹x› and ‹y› start at 0. Core 0 writes ‹x = 1›, and then reads ‹y›. Core 1 writes ‹y = 1›, and then reads ‹x›. Can **both** read 0?
. Akal sehat mengatakan tidak. Siapa pun yang membaca terakhir, penulisan yang lain sudah terjadi. Kita akan membuktikan itu. Tetapi di laptopmu hasil itu benar-benar muncul. Buktinya benar, jadi salah satu asumsinya tidak berlaku. ¦ Common sense says no. Whoever reads last, the other write has already happened. We shall prove that. But on your laptop this result really does occur. The proof is right, so one of its assumptions does not hold.
. [Koherensi](#/chips/lessons/ak-koheren) tidak menjawab ini. Ia hanya tentang satu alamat. Di sini ada dua. ¦ [Coherence](#/chips/lessons/ak-koheren) does not answer this. It is only about one address. Here there are two.
# Konsistensi sekuensial ¦ Sequential consistency
: Selang-seling ¦ Interleaving :: Sebuah urutan dari semua instruksi dari beberapa program, satu demi satu, di mana urutan di dalam setiap program dijaga. ¦ An order of all instructions of several programs, one after another, in which the order inside every program is kept.
: Konsistensi sekuensial (SC) ¦ Sequential consistency (SC) :: Setiap hasil dari mesinnya sama dengan hasil dari sebuah selang-seling. ¦ Every result of the machine equals the result of some interleaving.
{! **Di SC hasil (0, 0) tidak mungkin.** ¦ **Under SC the result (0, 0) is impossible.**
. **Asumsi:** setiap pembacaan mengembalikan penulisan yang terakhir sebelum itu di selang-selingnya. ¦ **Assumption:** every read returns the last write before it in the interleaving.
. **Langkah 1: apa arti dari nol.** Kalau inti 0 membaca ‹y› = 0, pembacaannya datang sebelum ‹y = 1›. Kalau inti 1 membaca ‹x› = 0, pembacaannya datang sebelum ‹x = 1›. ¦ **Step 1: what a zero means.** If core 0 reads ‹y› = 0, its read comes before ‹y = 1›. If core 1 reads ‹x› = 0, its read comes before ‹x = 1›.
. **Langkah 2: sambungkan.** Bersama urutan dari kedua programnya: ‹x = 1›, lalu baca ‹y›, lalu ‹y = 1›, lalu baca ‹x›, dan lalu ‹x = 1› lagi. Itu sebuah lingkaran, dan sebuah urutan tidak bisa punya lingkaran. $\blacksquare$ ¦ **Step 2: join them.** Together with the order of the two programs: ‹x = 1›, then read ‹y›, then ‹y = 1›, then read ‹x›, and then ‹x = 1› again. That is a cycle, and an order cannot contain a cycle. $\blacksquare$
}
{= **Berapa selang-seling dan berapa hasil?** Hitung untuk kedua program itu. ¦ **How many interleavings and how many results?** Count them for these two programs.
. **Selang-selingnya.** Kita memilih tempat untuk kedua instruksi dari inti 0 di antara empat: $\binom42=6$. ¦ **The interleavings.** We choose the places for the two instructions of core 0 among four: $\binom42=6$.
. **Hasilnya.** Kalau satu program selesai sebelum yang lain mulai, hasilnya (0, 1) atau (1, 0). Di empat yang lain kedua penulisan datang sebelum kedua pembacaan, jadi (1, 1). Itu 3 hasil yang berbeda. ¦ **The results.** If one program finishes before the other starts, the result is (0, 1) or (1, 0). In the other four both writes come before both reads, so (1, 1). That is 3 different results.
}
# Store buffer
. Kenapa prosesor yang sungguhan melanggar ini? Karena sebuah store lambat. Ia harus menunggu sampai cache-nya punya barisnya di keadaan M. ¦ Why do real processors break this? Because a store is slow. It must wait until its cache has the line in state M.
: Store buffer ¦ Store buffer :: Sebuah antrean di setiap inti. Store yang sudah commit menunggu di sana, sementara load yang berikutnya sudah berjalan. ¦ A queue in every core. Stores that have committed wait there, while the next loads already run.
. Sebuah load di inti yang sama melihat dulu ke antreannya sendiri. Jadi inti itu tidak merasakan apa-apa. Tetapi inti yang lain bisa melihat bahwa load-nya terjadi sebelum store-nya. ¦ A load on the same core looks into its own queue first. So that core notices nothing. But other cores can see that the load happened before the store.
: TSO ¦ TSO :: Total store order. Model dari sebuah mesin dengan store buffer yang berupa FIFO. x86 memakai model ini. ¦ Total store order. The model of a machine with store buffers that are FIFOs. x86 uses this model.
: Model yang longgar ¦ Weak model :: Instruksi ke alamat yang berbeda boleh bertukar urutan. ARM dan RISC-V memakai model seperti ini. ¦ Instructions on different addresses may swap their order. ARM and RISC-V use such models.
: Fence ¦ Fence :: Sebuah instruksi yang mencegah itu: semua yang ada di depannya harus selesai sebelum yang di belakangnya mulai. ¦ An instruction that prevents this: everything before it must be complete before anything after it starts.
. Program berikut menjalankan beberapa program kecil di ketiga jenis mesin itu, dan mencoba semua urutannya. ¦ The next program runs several small programs on these three kinds of machine, and tries all orders.
$ arch/litmus.py
> litmus
. Kolom ‹asked› adalah hasil yang kita tanyakan. ‹never (3)› berarti: hasil itu tidak pernah muncul, dan ada 3 hasil yang mungkin. Baris yang pertama adalah teka-teki kita. Di TSO jawabannya “ya”. ¦ The column ‹asked› is the result that we ask about. ‹never (3)› means: that result never occurs, and there are 3 possible ones. The first line is our puzzle. On TSO the answer is “yes”.
! Kolom ‹weak› adalah sebuah model yang sederhana, dan bukan model yang resmi dari RISC-V (RVWMO). Yang resmi juga menjaga urutan di antara instruksi yang bergantung pada datanya. Di keduanya sebuah penulisan sampai ke semua inti yang lain sekaligus. ¦ The column ‹weak› is a simple model, and not the official model of RISC-V (RVWMO). The official one also keeps the order between instructions that depend on each other's data. In both, a write reaches all other cores at once.
{! **Sebuah pesan aman di TSO.** Inti 0 menulis ‹data = 1›, dan lalu ‹siap = 1›. Inti 1 membaca ‹siap›, dan lalu ‹data›. Di TSO, kalau ia membaca ‹siap› = 1, ia pasti membaca ‹data› = 1. ¦ **A message is safe on TSO.** Core 0 writes ‹data = 1›, and then ‹ready = 1›. Core 1 reads ‹ready›, and then ‹data›. On TSO, if it reads ‹ready› = 1, it is sure to read ‹data› = 1.
. **Asumsi:** store buffer-nya sebuah FIFO, dan load berjalan dalam urutan dari programnya. ¦ **Assumptions:** the store buffer is a FIFO, and loads run in program order.
. **Langkah 1: di inti 0.** ‹siap› terbaca 1, jadi penulisannya sudah sampai di memori. Karena antreannya FIFO, ‹data = 1› sampai lebih dulu. ¦ **Step 1: on core 0.** ‹ready› was read as 1, so that write has reached memory. Because the queue is a FIFO, ‹data = 1› arrived earlier.
. **Langkah 2: di inti 1.** Pembacaan dari ‹data› terjadi setelah pembacaan dari ‹siap›. Jadi setelah kedua penulisan itu. $\blacksquare$ ¦ **Step 2: on core 1.** The read of ‹data› happens after the read of ‹ready›. So after both writes. $\blacksquare$
. **Batas berlakunya:** di kolom ‹weak› ini gagal, lihat baris ‹message›. Sebuah program yang bertahun-tahun benar di x86 bisa rusak saat dipindahkan ke ARM. ¦ **Where it stops:** in the column ‹weak› this fails, see the line ‹message›. A program that was right on x86 for years can break when it is moved to ARM.
}
{! **Fence mengembalikan SC.** Di TSO, taruh sebuah fence di antara setiap store dan load yang berikutnya di program yang sama. Maka setiap hasilnya sebuah hasil dari SC. ¦ **Fences restore SC.** On TSO, put a fence between every store and the next load of the same program. Then every result is a result of SC.
. **Asumsi:** seperti di atas. Sebuah fence menunggu sampai store buffer-nya kosong. ¦ **Assumption:** as above. A fence waits until the store buffer is empty.
. **Langkah 1: sebuah urutan.** Urutkan semua kejadian menurut saat mereka terjadi di memori: sebuah store saat ia masuk ke memori, dan sebuah load saat ia membaca. ¦ **Step 1: an order.** Order all events by the moment they happen at the memory: a store when it enters memory, and a load when it reads.
. **Langkah 2: load membaca yang benar.** Saat sebuah load berjalan, store buffer dari intinya kosong. Jadi ia membaca dari memori, dan melihat store yang terakhir di urutan ini. ¦ **Step 2: loads read the right thing.** When a load runs, the store buffer of its core is empty. So it reads from memory, and sees the last store in this order.
. **Langkah 3: urutan dari programnya dijaga.** Untuk dua store itu karena FIFO-nya. Untuk sebuah load dan yang berikutnya karena load berjalan berurutan. Untuk sebuah store dan load yang berikutnya karena fence-nya. Jadi ini sebuah selang-seling. $\blacksquare$ ¦ **Step 3: program order is kept.** For two stores because of the FIFO. For a load and what follows it because loads run in order. For a store and a later load because of the fence. So this is an interleaving. $\blacksquare$
}
# Kunci ¦ Locks
. Kebanyakan program tidak menulis fence sendiri. Mereka memakai sebuah **kunci**: hanya satu inti yang boleh memegangnya sekaligus. Bagian program yang dilindunginya disebut **bagian kritis**. ¦ Most programs do not write fences themselves. They use a **lock**: only one core may hold it at a time. The part of a program that it protects is called the **critical section**.
. Aturannya sederhana. Kalau setiap data yang dibagi selalu dilindungi oleh kunci yang sama, dan fence-nya ada **di dalam** kunci itu, programnya berperilaku seperti di SC. Hanya yang menulis kuncinya yang harus mengetahui semua ini. ¦ The rule is simple. If all shared data are always protected by the same lock, and the fences are **inside** that lock, the program behaves as under SC. Only whoever writes the lock must know all of this.
{= **Fence di sebuah kunci.** Instruksi ‹amoswap› menukar sebuah register dengan sebuah kata di memori, sebagai satu langkah. ‹acquire› menukar 1 ke kuncinya sampai ia mendapat 0 kembali. ‹release› menulis 0. Fence apa yang diperlukan di model yang longgar? ¦ **The fences in a lock.** The instruction ‹amoswap› swaps a register with a word in memory, as one step. ‹acquire› swaps a 1 into the lock until it gets a 0 back. ‹release› writes 0. Which fences are needed in a weak model?
. **Setelah ‹acquire›**, supaya tidak ada dari bagian kritisnya yang berjalan sebelum kuncinya didapat. ¦ **After ‹acquire›**, so that nothing of the critical section runs before the lock is held.
. **Sebelum ‹release›**, supaya semua penulisannya terlihat sebelum kuncinya terlihat bebas. ¦ **Before ‹release›**, so that all its writes are visible before the lock is seen as free.
. **Artinya.** Itu tepat baris ‹message› dengan fence. Kuncinya memainkan peran dari ‹siap›, dan data yang dilindungi peran dari ‹data›. ¦ **What it means.** That is exactly the line ‹message› with fences. The lock plays the part of ‹ready›, and the protected data the part of ‹data›.
}
& ak-selang Banyaknya selang-seling dua program dengan $n$ instruksi masing-masing, $\log_{10}$. Penggeser: panjang program kedua dibagi yang pertama. Menguji secara acak tidak akan menemukan yang langka. ¦ The number of interleavings of two programs with $n$ instructions each, $\log_{10}$. Slider: the second program's length relative to the first. Random testing will not find the rare one.
# Ringkasan ¦ Summary
| Model ¦ Model | Yang boleh bertukar (alamat berbeda) ¦ What may swap (different addresses) |
| SC | Tidak ada ¦ Nothing |
| TSO (x86) | Sebuah store dengan load yang berikutnya ¦ A store with a later load |
| Longgar (ARM, RISC-V) ¦ Weak (ARM, RISC-V) | Semuanya, kecuali ada sebuah fence ¦ Everything, unless there is a fence |
# Tantangan ¦ Challenges
{ **Kunci dari Peterson.** Ini sebuah kunci tanpa instruksi yang khusus. Inti $i$ menulis ‹mau[i] = 1›, lalu ‹giliran = 1-i›. Lalu ia menunggu selama ‹mau[1-i]› = 1 **dan** ‹giliran› = ‹1-i›. Setelah itu ia masuk ke bagian kritisnya. Buktikan bahwa di SC tidak pernah keduanya ada di dalam. Tunjukkan bahwa ini rusak di TSO. ¦ **Peterson's lock.** This is a lock without special instructions. Core $i$ writes ‹want[i] = 1›, then ‹turn = 1-i›. Then it waits while ‹want[1-i]› = 1 **and** ‹turn› = ‹1-i›. After that it enters its critical section. Prove that under SC the two are never both inside. Show that it breaks on TSO.
. **Langkah 1: misalkan keduanya di dalam.** Ambil yang **terakhir** menulis ke ‹giliran›, misalnya inti 0. Sejak itu ‹giliran› = 1. ¦ **Step 1: suppose both are inside.** Take the one that wrote to ‹turn› **last**, say core 0. Since then ‹turn› = 1.
. **Langkah 2: di SC.** Inti 1 menulis ‹mau[1] = 1› sebelum ia menulis ‹giliran›, jadi itu juga sudah terjadi. Jadi inti 0 membaca ‹mau[1]› = 1 dan ‹giliran› = 1, dan harus menunggu. Itu bertentangan. ¦ **Step 2: under SC.** Core 1 wrote ‹want[1] = 1› before it wrote ‹turn›, so that has happened too. So core 0 reads ‹want[1]› = 1 and ‹turn› = 1, and must wait. That is a contradiction.
. **Langkah 3: di TSO.** Kedua penulisan ke ‹mau› mungkin masih ada di store buffer saat keduanya membaca. Keduanya lalu membaca 0, dan masuk. Itu baris ‹store buffer› di tabelnya. Satu fence sebelum menunggu memperbaikinya. $\blacksquare$ ¦ **Step 3: on TSO.** Both writes to ‹want› may still be in the store buffers when the two read. Both then read 0, and enter. That is the line ‹store buffer› of the table. One fence before the waiting repairs it. $\blacksquare$
}
{ **Dua pembaca.** Di baris ‹two readers› inti 0 menulis ‹x = 1› dan inti 1 menulis ‹y = 1›. Inti 2 melihat ‹x› sebelum ‹y›, dan inti 3 melihatnya sebaliknya. Buktikan bahwa ini tidak mungkin di TSO. Apa yang salah kalau dua inti berbagi satu store buffer? ¦ **Two readers.** In the line ‹two readers› core 0 writes ‹x = 1› and core 1 writes ‹y = 1›. Core 2 sees ‹x› before ‹y›, and core 3 sees them the other way round. Prove that this is impossible on TSO. What goes wrong if two cores share one store buffer?
. **Langkah 1: buktinya.** Kedua penulisan masuk ke memori pada dua saat, misalnya ‹x› dulu. Inti 3 membaca ‹y› = 1, jadi setelah keduanya. Pembacaan dari ‹x› datang lebih kemudian lagi, jadi harus memberi 1. Itu bertentangan. Kasus yang lain sama. ¦ **Step 1: the proof.** The two writes enter memory at two moments, say ‹x› first. Core 3 reads ‹y› = 1, so after both. Its read of ‹x› comes later still, so it must give 1. That is a contradiction. The other case is the same.
. **Langkah 2: antrean yang dibagi.** Kalau inti 0 dan 2 berbagi sebuah antrean, inti 2 melihat ‹x = 1› sebelum inti yang lain. Hal yang sama berlaku untuk 1 dan 3 dengan ‹y›. Lalu hasil itu mungkin. Sebuah penulisan tidak lagi sampai ke semua inti yang lain sekaligus. $\blacksquare$ ¦ **Step 2: a shared queue.** If cores 0 and 2 share a queue, core 2 sees ‹x = 1› before the other cores. The same holds for 1 and 3 with ‹y›. Then the result is possible. A write no longer reaches all other cores at once. $\blacksquare$
}
{ **Menghitung bersama.** Dua inti masing-masing mengerjakan ‹c = c + 1› 10 kali tanpa sebuah kunci. Setiap penambahan adalah sebuah pembacaan dan lalu sebuah penulisan. Mesinnya SC, dan ‹c› mulai dengan 0. Berapa nilai akhir yang terbesar dan yang terkecil? Buktikan yang terkecil. ¦ **Counting together.** Two cores each execute ‹c = c + 1› 10 times without a lock. Every increment is a read and then a write. The machine is SC, and ‹c› starts at 0. What are the largest and the smallest final values? Prove the smallest.
. **Langkah 1: jawabannya.** Yang terbesar 20. Yang terkecil **2**, dan bukan 10. ¦ **Step 1: the answers.** The largest is 20. The smallest is **2**, and not 10.
. **Langkah 2: sebuah contoh untuk 2.** Inti 0 membaca 0. Inti 1 mengerjakan 9 putaran. Inti 0 menulis 1. Inti 1 memulai putarannya yang terakhir, dan membaca 1. Inti 0 menyelesaikan 9 putaran yang tersisa. Inti 1 menulis 2. ¦ **Step 2: an example for 2.** Core 0 reads 0. Core 1 does 9 rounds. Core 0 writes 1. Core 1 begins its last round, and reads 1. Core 0 finishes its remaining 9 rounds. Core 1 writes 2.
. **Langkah 3: kurang dari 2 tidak mungkin.** Penulisan yang terakhir adalah putaran ke-10 dari salah satu inti. Pembacaan di putaran itu datang setelah penulisan yang pertama dari inti itu sendiri. Setelah sebuah penulisan nilainya selalu paling sedikit 1. Jadi inti itu menulis paling sedikit 2. $\blacksquare$ ¦ **Step 3: less than 2 is impossible.** The final write is the 10th round of one of the cores. The read in that round comes after the first write of that same core. After any write the value is always at least 1. So that core writes at least 2. $\blacksquare$
}
? Kenapa hasil (0, 0) dari uji ‹store buffer› muncul di x86? ¦ Why does the result (0, 0) of the test ‹store buffer› occur on x86?
+ Karena sebuah load mendahului store yang masih menunggu di antreannya ¦ Because a load gets ahead of a store that is still waiting in its queue
- Karena cache-nya tidak koheren ¦ Because the caches are not coherent
- Karena kompilernya rusak ¦ Because the compiler is broken
- Karena kedua inti berbagi register ¦ Because the two cores share registers
^ Koherensi berlaku per alamat, dan ini tentang dua alamat. ¦ Coherence holds per address, and this is about two addresses.
? Pasangan mana yang boleh bertukar urutan di TSO, kalau alamatnya berbeda? ¦ Which pair may swap its order on TSO, if the addresses differ?
+ Sebuah store dan lalu sebuah load ¦ A store and then a load
- Dua load ¦ Two loads
- Dua store ¦ Two stores
- Sebuah load dan lalu sebuah store ¦ A load and then a store
^ Hanya itu yang disebabkan oleh sebuah antrean FIFO untuk store. ¦ That is the only one caused by a FIFO queue for stores.
? Berapa selang-seling yang dimiliki dua program dengan masing-masing 3 instruksi? ¦ How many interleavings do two programs of 3 instructions each have?
+ 20
- 6
- 9
- 720
^ $\binom63$. ¦ $\binom63=20$.
? Kenapa sebuah inti selalu melihat store-nya sendiri dengan benar? ¦ Why does a core always see its own stores correctly?
+ Karena load-nya melihat dulu ke store buffer-nya sendiri ¦ Because its loads look into its own store buffer first
- Karena store selalu langsung masuk ke memori ¦ Because stores always enter memory at once
- Karena setiap load menunggu 100 periode ¦ Because every load waits 100 periods
- Karena setiap load punya sebuah fence ¦ Because every load has a fence
^ Itu baris ‹own store›: hasil 0 tidak pernah muncul. ¦ That is the line ‹own store›: the result 0 never occurs.
? Di mana letak dari fence untuk ‹release› dari sebuah kunci? ¦ Where does the fence for the ‹release› of a lock go?
+ Sebelum 0 ditulis ke kuncinya ¦ Before 0 is written to the lock
- Setelah 0 ditulis ke kuncinya ¦ After 0 is written to the lock
- Di tengah dari bagian kritisnya ¦ In the middle of the critical section
- Fence-nya tidak diperlukan ¦ No fence is needed
^ Penulisan di bagian kritisnya harus terlihat lebih dulu. ¦ The writes of the critical section must be visible first.
? Sebuah program tanpa kunci lulus sejuta uji acak di sebuah laptop x86. Apakah ia aman untuk sebuah ponsel dengan ARM? ¦ A program without locks passes a million random tests on an x86 laptop. Is it safe for a phone with ARM?
+ Tidak, karena ARM mengizinkan lebih banyak urutan ¦ No, because ARM allows more orders
- Ya, karena ISA tidak mengubah urutannya ¦ Yes, because the ISA does not change the order
- Ya, karena sejuta uji sudah cukup ¦ Yes, because a million tests are enough
- Ya, kalau clock-nya lebih lambat ¦ Yes, if its clock is slower
^ Bandingkan baris ‹message› di kolom TSO dan ‹weak›. ¦ Compare the line ‹message› in the columns TSO and ‹weak›.
`),
];
