// Advanced computer architecture, part 2: speculation, superscalar issue, modulo scheduling, vectors and threads. Notation in ../notation.js; code in hdl/modern.
import { lesson } from '../notation.js';

export const MODERN_WIDE = [
lesson('al-spekulasi', 'al-eksekusi', 'Spekulasi dan pemulihan ¦ Speculation and recovery', 'Reorder buffer: boleh jalan duluan, asal bisa dianggap nggak pernah terjadi. ¦ The reorder buffer: run ahead, as long as it can be made never to have happened.', String.raw`
. Jendela 200 instruksi berisi sekitar 40 cabang. Prosesornya nggak bisa menunggu satu pun. Jadi ia menebak, terus jalan, dan menyiapkan cara untuk membatalkan semuanya. ¦ A window of 200 instructions holds some 40 branches. The processor cannot wait for any of them. So it guesses, carries on, and keeps a way to undo everything.
# Reorder buffer ¦ The reorder buffer
. Tiap instruksi masuk antrean ini menurut urutan program, dan **keluar** menurut urutan itu juga. Baru saat keluar hasilnya resmi: store menulis memori, trap diambil, register fisik yang lama dilepas. Sebelum itu semuanya cuma dugaan. ¦ Each instruction enters this queue in program order and **retires** in the same order. Only at retirement is its result official: stores write memory, traps are taken, the old physical register is released. Before that it is all conjecture.
{! (Presisi) Kalau instruksi keluar berurutan, dan cuma pengeluaran yang mengubah keadaan resmi, maka di tiap saat keadaan resmi itu sama dengan keadaan mesin satu per satu sesudah suatu awalan program. ¦ (Precision) If instructions retire in order, and only retirement changes the official state, then at every moment the official state equals that of a one-at-a-time machine after some prefix of the program.
. **Asumsi:** tiap instruksi yang keluar punya nilai yang benar, seperti dibuktikan untuk [penamaan ulang](#/chips/lessons/al-acak). ¦ **Assumption:** each retiring instruction has the right value, as proved for [renaming](#/chips/lessons/al-acak).
. Induksi atas banyaknya yang sudah keluar. Yang berikutnya keluar adalah instruksi berikutnya di program: jalur yang salah tebak dibuang sebelum bisa jadi yang tertua, karena cabangnya lebih tua dan harus selesai dulu ✓. ¦ Induction on the number retired. The next to retire is the next instruction of the program: a wrongly guessed path is thrown away before it can become the oldest, since its branch is older and must finish first ✓.
. Ia menulis nilai yang benar ke tempat yang benar, dan nggak ada yang lain yang berubah ✓. $\blacksquare$ ¦ It writes the right value to the right place, and nothing else changes ✓. $\blacksquare$
. **Batas berlakunya:** "keadaan" di sini register dan memori. Isi **cache** ikut berubah oleh load yang dibatalkan, dan bisa diukur lewat waktu. Itulah Spectre (2018): bukti ini tetap benar, tapi definisi keadaannya terlalu sempit. ¦ **Where it stops:** "state" here means registers and memory. **Cache** contents do change through cancelled loads, and can be measured by timing. That is Spectre (2018): this proof still holds, but its definition of state was too narrow.
}
. Baris terakhir [uji acak tadi](#/chips/lessons/al-acak) memakai store yang menulis saat dihitung, bukan saat keluar. Di program pertama, load di handler membaca nilai dari store yang seharusnya belum terjadi. ¦ The last line of [the random test](#/chips/lessons/al-acak) uses stores that write when they execute rather than when they retire. In the first program, a load in the handler reads the value of a store that should not have happened yet.
# Membatalkan ¦ Undoing
. Memori aman, karena belum ditulis. Yang harus dipulihkan cuma **peta** nama register. Tiap tempat di reorder buffer mengingat register fisik yang digantinya. ¦ Memory is safe, since it has not been written. Only the **map** of register names must be restored. Each place in the reorder buffer remembers the physical register it replaced.
{! (Berjalan mundur) Berjalan dari yang termuda sampai tepat sesudah cabangnya, dan tiap kali mengembalikan $\text{peta}[rd]\leftarrow\text{lama}$, menghasilkan persis peta saat cabang itu dinamai. ¦ (Walking backwards) Going from the youngest down to just after the branch, each time restoring $\text{map}[rd]\leftarrow\text{old}$, yields exactly the map from when the branch was renamed.
. **Asumsi:** nggak ada yang dinamai selama pembatalan. ¦ **Assumption:** nothing is renamed during the undoing.
. Sebut $M_j$ peta sesudah instruksi $j$ dinamai. $M_j$ dan $M_{j-1}$ cuma berbeda di $rd_j$, dan nilai lamanya $M_{j-1}[rd_j]$ dicatat. Mengembalikannya mengubah $M_j$ jadi $M_{j-1}$ ✓. Ulangi. $\blacksquare$ ¦ Let $M_j$ be the map after renaming instruction $j$. $M_j$ and $M_{j-1}$ differ only at $rd_j$, and its old value $M_{j-1}[rd_j]$ was recorded. Restoring it turns $M_j$ into $M_{j-1}$ ✓. Repeat. $\blacksquare$
. Arahnya penting. Berjalan maju memulihkan nilai yang salah kalau satu register ditulis dua kali. Cara yang lebih cepat: simpan salinan seluruh peta di tiap cabang. ¦ The direction matters. Walking forwards restores the wrong value when a register is written twice. A faster way: keep a copy of the whole map at each branch.
}
# Load yang menebak ¦ Loads that guess
. Alamat store baru diketahui saat dihitung. Bolehkah load yang lebih muda mendahuluinya? Kalau menunggu semua store, ‹sort› dapat 1.81 instruksi per clock. Kalau menebak "alamatnya beda" dan memeriksa belakangan, 2.91. ¦ A store's address is known only once computed. May a younger load go ahead of it? Waiting for all stores gives ‹sort› 1.81 instructions per clock. Guessing "different address" and checking later gives 2.91.
> ooo_speed
{! (Memeriksa belakangan itu cukup) Load mengambil nilainya dari store lebih tua yang termuda dengan alamat sama yang sudah dihitung, atau dari memori. Tiap store, saat alamatnya diketahui, membatalkan load lebih muda beralamat sama yang sudah jalan. Maka tiap load yang keluar punya nilai yang benar. ¦ (Checking later is enough) A load takes its value from the youngest older store to the same address that has been computed, or from memory. Each store, when its address is known, cancels younger loads from the same address that have already run. Then every load that retires has the right value.
. **Asumsi:** satu inti; store menulis memori saat keluar; semua akses berukuran satu kata. ¦ **Assumptions:** one core; stores write memory when they retire; all accesses are one word.
. Saat load $\ell$ keluar, semua store yang lebih tua sudah keluar, jadi sudah dihitung. Misalkan $s$ store sejenis yang termuda sebelum $\ell$. ¦ When load $\ell$ retires, all older stores have retired and so were computed. Let $s$ be the youngest store before $\ell$ to its address.
* $s$ dihitung **sebelum** $\ell$ terakhir kali jalan: $\ell$ mengambil dari $s$, atau dari memori kalau $s$ sudah keluar, dan sesudah $s$ nggak ada store lain ke alamat itu ✓. ¦ $s$ was computed **before** $\ell$ last ran: $\ell$ took from $s$, or from memory if $s$ had retired, and no other store to that address comes after $s$ ✓.
* $s$ dihitung **sesudahnya**: $s$ pasti membatalkan $\ell$, jadi itu bukan terakhir kalinya. Mustahil ✓. $\blacksquare$ ¦ $s$ was computed **after** that: $s$ would have cancelled $\ell$, so it was not the last time. Impossible ✓. $\blacksquare$
}
# Berapa harga tebakan salah? ¦ What does a wrong guess cost?
{= Dari tabel, lebar 4: ‹crc› dapat 1.46, dan 3.69 kalau semua tebakannya benar. Salah 96.2 kali per 1000 instruksi. Berapa clock per kesalahan? Dan untuk ‹fib›? ¦ From the table, width 4: ‹crc› gets 1.46, and 3.69 with every guess right. It is wrong 96.2 times per 1000 instructions. How many clocks per mistake? And for ‹fib›?
. $\frac{\frac1{1.46}-\frac1{3.69}}{0.0962}=\frac{0.685-0.271}{0.0962}=4.3$ clock. ¦ For ‹crc›: $\frac{\frac1{1.46}-\frac1{3.69}}{0.0962}=\frac{0.685-0.271}{0.0962}=4.3$ clocks.
. ‹fib›: $\frac{0.943-0.317}{0.158}=4.0$. Mengambil ulang butuh 3 clock, dan cabangnya sendiri harus menunggu operannya. Prosesor sungguhan: 15 sampai 20, karena jalur dari ambil ke hitung lebih panjang. ¦ ‹fib›: $\frac{0.943-0.317}{0.158}=4.0$. Refetching takes 3 clocks, and the branch itself has to wait for its operands. Real processors: 15 to 20, since the way from fetch to execute is longer.
}
{= Berapa dari jendela itu yang berguna? Satu dari 5 instruksi cabang, tebakan benar 95%, jendela 200. ¦ How much of the window is useful? One in 5 instructions is a branch, guesses are 95% right, the window is 200.
. Bagian di belakang $k$ cabang ada di jalur yang benar dengan peluang $0.95^k$. Yang berguna: $5\sum_{k=0}^{39}0.95^k=5\cdot\frac{1-0.95^{40}}{0.05}=87$ dari 200. ¦ The part behind $k$ branches is on the right path with probability $0.95^k$. Useful: $5\sum_{k=0}^{39}0.95^k=5\cdot\frac{1-0.95^{40}}{0.05}=87$ of 200.
. Dengan 99%: $5\cdot\frac{1-0.99^{40}}{0.01}=165$. Jendela besar cuma berguna bersama tebakan yang bagus. ¦ At 99%: $5\cdot\frac{1-0.99^{40}}{0.01}=165$. A large window is useful only along with good guesses.
}
& al-jalur Instruksi yang berguna di jendela, dengan cabang tiap 5 instruksi. Penggeser: persen tebakan yang benar. Garis putus-putus: seluruh jendela. ¦ Useful instructions in the window, with a branch every 5 instructions. Slider: percent of right guesses. Dashed: the whole window.
# Tantangan ¦ Challenges
{ (Salinan atau berjalan mundur) Peta berisi 32 nama 8 bit. Berapa bit untuk menyimpan salinan di 48 cabang? Berjalan mundur memulihkan 4 instruksi per clock, dan rata-rata 60 instruksi harus dibatalkan, 5 kali per 1000 instruksi. Berapa CPI yang dihemat salinan? ¦ (Copies or walking back) The map holds 32 names of 8 bits. How many bits do copies at 48 branches take? Walking back restores 4 instructions per clock, and on average 60 must be undone, 5 times per 1000 instructions. How much CPI do copies save?
. $48\cdot256=12288$ bit. ¦ Copies: $48\cdot256=12288$ bits.
. $\frac{60}4=15$ clock kali 0.005 = 0.075 CPI, kalau selama itu nggak ada yang dinamai. Di mesin dengan CPI 0.4 itu hampir 19%. Kompromi: salinan cuma di cabang yang tebakannya ragu. $\blacksquare$ ¦ $\frac{60}4=15$ clocks times 0.005 = 0.075 CPI, if nothing is renamed meanwhile. On a machine with CPI 0.4 that is nearly 19%. A compromise: copies only at branches whose guess is doubtful. $\blacksquare$
}
{ (Kapan menebak itu untung?) Load bisa menunggu rata-rata $w$ clock sampai semua alamat store diketahui, atau menebak dan dengan peluang $q$ membayar $c$ clock. Kapan menebak menang? Di ‹fib› lebar 16, 52.6 load per 1000 instruksi jalan ulang. Apa obatnya? ¦ (When does guessing pay?) A load can wait $w$ clocks on average until all store addresses are known, or guess and pay $c$ clocks with probability $q$. When does guessing win? In ‹fib› at width 16, 52.6 loads per 1000 instructions run again. What is the cure?
. Kalau $qc<w$. Dengan $c=15$ dan $w=2$: $q<13\%$. ¦ When $qc<w$. With $c=15$ and $w=2$: $q<13\%$.
. ‹fib› menyimpan register ke tumpukan dan langsung membacanya lagi: load yang **sama** selalu tertipu. Tabel kecil beralamat ‹pc› yang mengingat "yang ini pernah salah, suruh menunggu" cukup. $\blacksquare$ ¦ ‹fib› saves registers on the stack and reads them right back: the **same** load is fooled each time. A small table indexed by ‹pc› remembering "this one was wrong before, let it wait" is enough. $\blacksquare$
}
{ (Jejak yang tertinggal) Kode ‹if (i < n) y = t[64 * a[i]]›, dengan $i$ yang dipilih orang lain. Cabangnya ditebak benar berkali-kali, lalu $i$ di luar batas. Jelaskan langkah demi langkah apa yang tetap ada sesudah pembatalan, dan sebutkan dua cara menutupnya. ¦ (The trace left behind) The code ‹if (i < n) y = t[64 * a[i]]›, with $i$ chosen by someone else. The branch is guessed right many times, and then $i$ is out of bounds. Explain step by step what remains after the undoing, and name two ways to close the hole.
. Load ‹a[i]› jalan duluan dan membaca byte yang bukan haknya. Load kedua memakai byte itu sebagai alamat, dan **baris cache** ke-‹a[i]› dari ‹t› terisi. Registernya dipulihkan, barisnya tetap. Mengukur baris mana yang cepat memberi tahu isinya. ¦ The load ‹a[i]› runs ahead and reads a byte it has no right to. The second load uses the byte as an address, and **cache line** number ‹a[i]› of ‹t› is filled. The registers are restored, the line stays. Measuring which line is fast reveals the byte.
. Menutupnya: paksa $i$ masuk batas dengan operasi data (bukan cabang), misalnya ‹i & mask›; atau pagar yang menahan load sampai cabangnya pasti. $\blacksquare$ ¦ Closing it: force $i$ into bounds with a data operation (not a branch), such as ‹i & mask›; or a fence that holds loads until the branch is certain. $\blacksquare$
}
? Kapan store boleh menulis cache di prosesor tak berurutan? ¦ When may a store write the cache in an out-of-order processor?
+ Sesudah keluar dari reorder buffer ¦ After it retires from the reorder buffer
- Begitu alamat dan datanya siap ¦ As soon as its address and data are ready
- Saat dinamai ¦ When it is renamed
- Sebelum cabang di depannya selesai ¦ Before the branch ahead of it resolves
^ Memori nggak punya jalan mundur. ¦ Memory has no way back.
? Peta dipulihkan dengan berjalan mundur. $x5$ ditulis tiga kali sesudah cabang. Isi mana yang tersisa? ¦ The map is restored walking backwards. $x5$ was written three times after the branch. Which entry remains?
+ Yang dicatat penulis pertama sesudah cabang ¦ The one recorded by the first writer after the branch
- Yang dicatat penulis terakhir ¦ The one recorded by the last writer
- Yang ditulis penulis kedua ¦ The one written by the second writer
- Nggak ada, harus dihitung ulang ¦ None, it has to be recomputed
^ Yang pertama dipulihkan paling akhir. ¦ The first is restored last.
? Cabang tiap 6 instruksi, tebakan benar 90%. Sangat jauh ke depan, berapa instruksi yang berguna paling banyak? ¦ A branch every 6 instructions, 90% right. Looking ahead without limit, at most how many instructions are useful?
+ 60
- 54
- 6
- Nggak terbatas ¦ Unlimited
^ $6\cdot\frac1{0.1}$. ¦ $6\cdot\frac1{0.1}$.
? Kenapa trap baru diambil saat instruksinya keluar? ¦ Why is a trap taken only when the instruction retires?
+ Karena sebelum itu ia mungkin ada di jalur yang salah ¦ Because until then it may be on a wrong path
- Karena handler belum dimuat ¦ Because the handler is not loaded yet
- Supaya cache sempat terisi ¦ So that the cache can fill
- Karena trap butuh register fisik ¦ Because traps need a physical register
^ Dan yang lebih tua mungkin trap juga. ¦ And an older one may trap too.
? IPC naik dari 2 jadi 4 kalau semua tebakan benar, dan ada 10 kesalahan per 1000 instruksi. Harga satu kesalahan? ¦ IPC rises from 2 to 4 if every guess is right, and there are 10 mistakes per 1000 instructions. The price of one?
+ 25 clock ¦ 25 clocks
- 50 clock ¦ 50 clocks
- 2 clock ¦ 2 clocks
- 200 clock ¦ 200 clocks
^ $\frac{0.5-0.25}{0.01}$. ¦ $\frac{0.5-0.25}{0.01}$.
? Apa yang ditinggalkan load yang dibatalkan? ¦ What does a cancelled load leave behind?
+ Baris yang sudah dimuat ke cache ¦ The line loaded into the cache
- Nilai di register arsitektur ¦ The value in the architectural register
- Tulisan di memori ¦ A write in memory
- Nggak ada sama sekali ¦ Nothing at all
^ Cache bukan bagian dari keadaan resmi, tapi terlihat lewat waktu. ¦ The cache is not part of the official state, but shows through timing.
`),

lesson('al-lebar', 'al-eksekusi', 'Superskalar ¦ Superscalar processors', 'Berapa instruksi per clock yang masuk akal, dan kenapa jendelanya harus ratusan. ¦ How many instructions per clock make sense, and why the window must hold hundreds.', String.raw`
. Prosesor di laptopmu bisa memulai 6 sampai 10 instruksi per clock, dan melacak lebih dari 500. Di materi ini kamu menghitung kenapa angkanya segitu, dan kenapa bukan 100. ¦ The processor in your laptop can start 6 to 10 instructions per clock and tracks more than 500. In this lesson you work out why those numbers, and why not 100.
# Harga kelebaran ¦ The price of width
{! (Kuadratik) Menamai $w$ instruksi di clock yang sama butuh paling sedikit $w(w-1)$ perbandingan nomor register, kalau tiap instruksi membaca dua register dan menulis satu. ¦ (Quadratic) Renaming $w$ instructions in one clock takes at least $w(w-1)$ comparisons of register numbers, if each reads two registers and writes one.
. **Asumsi:** semua instruksi boleh memakai register mana saja, dan perbandingannya nggak dipakai bersama. ¦ **Assumptions:** any instruction may use any register, and comparisons are not shared.
. Peta memberi letak **sebelum** kelompok ini. Kalau sumber instruksi $j$ ditulis oleh $i<j$ di kelompok yang sama, petanya basi. Jadi tiap dari 2 sumber $j$ dibandingkan dengan tujuan tiap $i<j$: $2\sum_{j}(j-1)=w(w-1)$ ✓. ¦ The map gives locations from **before** this group. If a source of instruction $j$ is written by some $i<j$ in the same group, the map is stale. So each of the 2 sources of $j$ is compared with the destination of every $i<j$: $2\sum_{j}(j-1)=w(w-1)$ ✓.
. Melewatkan satu perbandingan berarti ada program yang nilainya salah: buat keduanya memakai register yang sama ✓. $\blacksquare$ ¦ Leaving one out means some program gets wrong values: make those two use the same register ✓. $\blacksquare$
. Bypass tumbuh seperti itu juga, dan luas file register tumbuh dengan kuadrat banyaknya porta. Pada lebar 4 itu 12 perbandingan, pada lebar 16 sudah 240, semuanya di dalam satu clock. ¦ Bypasses grow in the same way, and the area of a register file grows with the square of its ports. At width 4 that is 12 comparisons, at width 16 it is 240, all within one clock.
}
# Dan yang didapat ¦ And what it brings
. Lihat lagi [tabel percobaannya](#/chips/lessons/al-spekulasi). Dengan tebakan sempurna, ‹sort› naik terus sampai 10.7 di jendela 256, karena putaran loopnya hampir bebas satu sama lain. ‹crc› berhenti di 3.69: tiap bit butuh bit sebelumnya, dan batas datanya 3.70. Lebar 16 dan jendela 256 nggak menolong di sana. ¦ Look again at [the table of the experiment](#/chips/lessons/al-spekulasi). With perfect guesses, ‹sort› keeps rising to 10.7 at window 256, since its loop rounds are nearly independent. ‹crc› stops at 3.69: each bit needs the one before, and its data limit is 3.70. Width 16 and window 256 are no help there.
{= Kenapa ‹list› berhenti di 1.31, berapa pun lebarnya? Tiap simpul 4 instruksi, dan ‹lw› butuh 3 clock. Lalu kenapa 2.48 dengan tebakan sempurna dan jendela 256? ¦ Why does ‹list› stop at 1.31, whatever the width? Each node takes 4 instructions, and ‹lw› takes 3 clocks. Then why 2.48 with perfect guesses and window 256?
. Alamat simpul berikutnya baru diketahui sesudah load sebelumnya: 3 clock per simpul, jadi paling banyak $\frac43=1.33$ ✓. ¦ The next node's address is known only after the previous load: 3 clocks per node, so at most $\frac43=1.33$ ✓.
. Programnya menelusuri daftar yang sama berulang kali, dan tiap penelusuran mulai lagi dari simpul 0. Jendela 256 melihat awal penelusuran berikutnya dan menjalankan dua rantai sekaligus. Di dalam satu rantai nggak ada jendela yang menolong: ganti struktur datanya. ¦ The program walks the same list again and again, and each walk starts over at node 0. A window of 256 sees the start of the next walk and runs two chains at once. Within one chain no window helps: change the data structure.
}
# Seberapa besar jendelanya? ¦ How large a window?
{! (Hukum Little) Kalau rata-rata $X$ instruksi per clock keluar, dan tiap instruksi berada di jendela rata-rata $T$ clock, jendela berisi rata-rata $XT$ instruksi. ¦ (Little's law) If on average $X$ instructions retire per clock, and each spends $T$ clocks in the window on average, the window holds $XT$ instructions on average.
. **Asumsi:** diamati cukup lama sehingga yang masih di dalam di awal dan akhir bisa diabaikan. ¦ **Assumption:** observed for long enough that those inside at the start and end can be neglected.
. Hitung jumlah (instruksi × clock di dalam) selama $\tau$ clock dengan dua cara: per clock, jumlahnya $\tau\cdot\bar N$; per instruksi, $X\tau\cdot T$. Samakan ✓. $\blacksquare$ ¦ Count the total of (instructions × clocks inside) over $\tau$ clocks in two ways: by clock it is $\tau\cdot\bar N$; by instruction $X\tau\cdot T$. Equate ✓. $\blacksquare$
}
. Load yang meleset ke DRAM tinggal 300 clock di kepala antrean. Supaya prosesor tetap mengeluarkan 4 per clock selama itu, jendelanya butuh 1200 tempat. Belum ada yang sebesar itu. Jadi jendelanya penuh, dan prosesor diam. ¦ A load that misses to DRAM sits at the head of the queue for 300 clocks. To keep issuing 4 per clock meanwhile, the window needs 1200 places. Nobody builds that. So the window fills up and the processor stands still.
{! (Meleset yang bertumpuk) Tiap instruksi meleset dengan peluang $m$, saling bebas, dan butuh $P$ clock. Dengan jendela $W$, tambahan CPI-nya kira-kira $\frac P{W-1+\frac1m}$, bukan $mP$. ¦ (Overlapping misses) Each instruction misses with probability $m$, independently, and takes $P$ clocks. With a window of $W$, the added CPI is about $\frac P{W-1+\frac1m}$, not $mP$.
. **Asumsi:** $P$ jauh lebih lama daripada waktu mengisi jendela; yang meleset nggak saling bergantung; cukup banyak MSHR. ¦ **Assumptions:** $P$ is much longer than the time to fill the window; misses do not depend on each other; there are enough MSHRs.
. Yang meleset pertama menahan kepala antrean. Selama $P$ clock, $W-1$ instruksi di belakangnya masuk, dan semua yang meleset di antaranya jalan bersamaan. Sesudah itu semuanya selesai kira-kira bersama. ¦ The first miss holds the head of the queue. During its $P$ clocks the $W-1$ instructions behind it enter, and all misses among them run at the same time. They all finish at about the same time.
. Berikutnya datang rata-rata $\frac1m$ instruksi **sesudah** kelompok itu, karena tiap percobaan bebas. Jadi satu tunggu $P$ per $W-1+\frac1m$ instruksi ✓. $\blacksquare$ ¦ The next comes on average $\frac1m$ instructions **after** that group, since trials are independent. So there is one wait of $P$ per $W-1+\frac1m$ instructions ✓. $\blacksquare$
}
{= $m=1\%$, $P=300$. Berapa tambahan CPI untuk prosesor berurutan ($W=1$), dan untuk $W=100$ dan $W=500$? ¦ $m=1\%$, $P=300$. What is the added CPI for an in-order processor ($W=1$), and for $W=100$ and $W=500$?
. $W=1$: $\frac{300}{100}=3$. ¦ For $W=1$: $\frac{300}{100}=3$.
. $W=100$: $\frac{300}{199}=1.51$. $W=500$: $\frac{300}{599}=0.50$. Jendela besar bukan untuk menjalankan aritmetika lebih paralel. Gunanya menemukan load berikutnya yang akan meleset. ¦ For $W=100$: $\frac{300}{199}=1.51$. For $W=500$: $\frac{300}{599}=0.50$. A large window is not there to run arithmetic in parallel. It is there to find the next load that will miss.
}
& al-tumpuk Tambahan CPI dari meleset ke DRAM (300 clock) terhadap ukuran jendela. Penggeser: meleset per 1000 instruksi. Garis putus-putus: tanpa tumpang-tindih. ¦ Added CPI from misses to DRAM (300 clocks) against window size. Slider: misses per 1000 instructions. Dashed: without overlap.
# Tantangan ¦ Challenges
{ (Lebar terbaik) Misalkan IPC $=w^{0.5}$ dan periodenya $T=300+3w^2$ ps. Cari $w$ yang memaksimalkan instruksi per detik. Bagaimana kalau suku kuadratnya sepuluh kali lebih kecil? ¦ (The best width) Suppose IPC $=w^{0.5}$ and the period is $T=300+3w^2$ ps. Find the $w$ that maximises instructions per second. What if the quadratic term were ten times smaller?
. Maksimalkan $\ln$: $\frac{0.5}w=\frac{6w}{300+3w^2}$, jadi $150+1.5w^2=6w^2$ dan $w=\sqrt{\frac{150}{4.5}}=5.8$. ¦ Maximise the logarithm: $\frac{0.5}w=\frac{6w}{300+3w^2}$, so $150+1.5w^2=6w^2$ and $w=\sqrt{\frac{150}{4.5}}=5.8$.
. Sepuluh kali lebih kecil: $\sqrt{10}$ kali lebih lebar, 18, dan kecepatannya naik $10^{1/4}=1.78$ kali. Mahal untuk dikejar. $\blacksquare$ ¦ Ten times smaller: $\sqrt{10}$ times wider, 18, and speed grows by $10^{1/4}=1.78$. An expensive thing to chase. $\blacksquare$
}
{ (Dua kelompok) Unit dibagi dua kelompok, dan bypass antar kelompok butuh 1 clock tambahan. Rantai $n$ operasi ditempatkan acak. Berapa lama rata-rata? Bagaimana aturan sederhana "ikuti operannya" mengubahnya? ¦ (Two clusters) The units are split into two clusters, and bypassing between them takes 1 extra clock. A chain of $n$ operations is placed at random. How long does it take on average? How does the simple rule "follow the operand" change this?
. Tiap sambungan pindah kelompok dengan peluang $\frac12$: $n+\frac{n-1}2\approx1.5n$. ¦ Each link changes cluster with probability $\frac12$: $n+\frac{n-1}2\approx1.5n$.
. Mengikuti operan yang datang terakhir: $n$, selama kelompoknya nggak penuh. Dua rantai yang bebas otomatis terbagi ke dua kelompok. $\blacksquare$ ¦ Following the operand that arrives last: $n$, as long as the cluster is not full. Two independent chains then split over the clusters by themselves. $\blacksquare$
}
{ (Meleset yang bergantung) Bagian $d$ dari yang meleset butuh alamat dari yang meleset sebelumnya. Perkirakan tambahan CPI untuk $W\to\infty$, dan simpulkan nilai batasnya untuk pengejaran pointer. ¦ (Dependent misses) A share $d$ of the misses needs its address from the previous miss. Estimate the added CPI for $W\to\infty$, and conclude the limit for pointer chasing.
. Yang bergantung nggak bisa ditumpuk. Rantai sepanjang rata-rata $\frac1{1-d}$ terbentuk, dan rantai yang berbeda bisa bertumpuk. Dengan jendela tak terbatas cuma rantai terpanjang yang terasa. ¦ Dependent ones cannot overlap. Chains of mean length $\frac1{1-d}$ form, and different chains can overlap. With an unlimited window only the longest chain counts.
. $d=1$: semuanya satu rantai, dan CPI bertambah $mP$ berapa pun $W$. Jadi yang menentukan untuk daftar berantai cuma latensinya. $\blacksquare$ ¦ $d=1$: one single chain, and CPI grows by $mP$ whatever $W$ is. So for linked lists only latency matters. $\blacksquare$
}
? Berapa perbandingan untuk menamai 6 instruksi per clock? ¦ How many comparisons to rename 6 instructions per clock?
+ 30
- 12
- 36
- 15
^ $6\cdot5$. ¦ $6\cdot5$.
? IPC 3, dan instruksi rata-rata 40 clock di jendela. Rata-rata isi jendela? ¦ IPC 3, and instructions spend 40 clocks in the window on average. Its mean contents?
+ 120
- 13
- 43
- 40
^ Hukum Little. ¦ Little's law.
? $m=0.5\%$, $P=200$, $W=201$. Tambahan CPI? ¦ $m=0.5\%$, $P=200$, $W=201$. The added CPI?
+ 0.5
- 1
- 0.25
- 2
^ $\frac{200}{200+200}$. ¦ $\frac{200}{200+200}$.
? Loop punya rantai: tiap putaran menunggu hasil putaran sebelumnya, 4 clock. Satu putaran 12 instruksi. IPC paling tinggi? ¦ A loop has a chain: each round waits for the previous round's result, 4 clocks. A round has 12 instructions. The highest IPC?
+ 3
- 12
- 4
- 0.33
^ $\frac{12}4$. ¦ $\frac{12}4$.
? Apa guna utama jendela 500 instruksi? ¦ What is a window of 500 instructions mainly for?
+ Menumpuk beberapa akses yang meleset ke DRAM ¦ Overlapping several accesses that miss to DRAM
- Menjalankan 500 instruksi per clock ¦ Running 500 instructions per clock
- Mengurangi salah tebak cabang ¦ Reducing wrong branch guesses
- Menghemat daya ¦ Saving power
^ Paralelisme aritmetika sudah habis jauh sebelum itu. ¦ Arithmetic parallelism runs out long before that.
? ‹crc› di tabel berhenti di 3.69 walaupun jendelanya diperbesar. Kenapa? ¦ ‹crc› in the table stops at 3.69 although the window grows. Why?
+ Rantai datanya cuma mengizinkan 3.70 ¦ Its data chain allows only 3.70
- Cachenya terlalu kecil ¦ The cache is too small
- Tebakannya salah terus ¦ Its guesses keep failing
- Register fisiknya habis ¦ It runs out of physical registers
^ Batas data bukan soal perangkat keras. ¦ A data limit is not a matter of hardware.
`),

lesson('al-vliw', 'al-eksekusi', 'VLIW dan penjadwalan modulo ¦ VLIW and modulo scheduling', 'Kompilator yang menyusun jadwalnya, dan loop yang putarannya saling menindih. ¦ A compiler that writes the schedule, and loops whose rounds overlap.', String.raw`
. Prosesor tak berurutan mencari paralelisme saat program jalan, berulang-ulang untuk loop yang sama. **VLIW** menyerahkannya ke kompilator: satu instruksi panjang berisi satu operasi per unit, dan perangkat kerasnya percaya saja. Cocok untuk DSP dan akselerator. ¦ An out-of-order processor looks for parallelism while the program runs, over and over for the same loop. **VLIW** leaves that to the compiler: one long instruction holds an operation per unit, and the hardware simply trusts it. It suits DSPs and accelerators.
# Putaran yang saling menindih ¦ Overlapping rounds
. Satu putaran ‹y[i] += a x[i]› butuh 10 clock. Tapi putaran berikutnya nggak perlu menunggu. Mulai putaran baru tiap **II** clock (initiation interval), dengan jadwal yang sama digeser. ¦ One round of ‹y[i] += a x[i]› takes 10 clocks. But the next round need not wait. Start a new one every **II** clocks (the initiation interval), with the same schedule shifted.
{! (Dua batas) Tiap jadwal modulo memenuhi $\text{II}\ge\max_u\left\lceil\frac{n_u}{k_u}\right\rceil$, dengan $n_u$ operasi per putaran di jenis unit $u$ yang jumlahnya $k_u$, dan untuk tiap lingkaran ketergantungan $c$: $\text{II}\ge\left\lceil\frac{\lambda(c)}{\delta(c)}\right\rceil$, dengan $\lambda$ jumlah latensinya dan $\delta$ jumlah jarak putarannya. ¦ (Two bounds) Every modulo schedule satisfies $\text{II}\ge\max_u\left\lceil\frac{n_u}{k_u}\right\rceil$, with $n_u$ operations per round on unit kind $u$, of which there are $k_u$, and for each cycle of dependences $c$: $\text{II}\ge\left\lceil\frac{\lambda(c)}{\delta(c)}\right\rceil$, with $\lambda$ its total latency and $\delta$ its total distance in rounds.
. **Asumsi:** tiap operasi memakai unitnya satu clock, dan II bilangan bulat. ¦ **Assumptions:** each operation uses its unit for one clock, and II is an integer.
. Unit: dalam II clock ada $k_u\cdot\text{II}$ tempat, dan $n_u$ operasi harus muat ✓. ¦ Units: II clocks offer $k_u\cdot\text{II}$ places, and $n_u$ operations must fit ✓.
. Lingkaran: sisi dari $a$ ke $b$ dengan jarak $\delta_{ab}$ putaran menuntut ¦ Cycles: an edge from $a$ to $b$ across $\delta_{ab}$ rounds demands
= t_b+\delta_{ab}\cdot\text{II}\ge t_a+\lambda_a
. Jumlahkan sepanjang lingkaran: semua $t$ hilang, dan tersisa $\delta(c)\,\text{II}\ge\lambda(c)$ ✓. $\blacksquare$ ¦ Add along the cycle: all $t$ cancel, leaving $\delta(c)\,\text{II}\ge\lambda(c)$ ✓. $\blacksquare$
}
$ modern/modulo.py
> modulo
{= Hitung kedua batas untuk baris 1 dan 3 di tabel. ¦ Compute both bounds for rows 1 and 3 of the table.
. ‹y[i] += a x[i]›: dua load dan satu store di satu porta memori: $\text{II}\ge3$. Satu-satunya lingkaran adalah penghitung ‹i›: 1. Tabel: 3 ✓. ¦ ‹y[i] += a x[i]›: two loads and a store on one memory port: $\text{II}\ge3$. The only cycle is the counter ‹i›: 1. The table: 3 ✓.
. ‹x[i] = a x[i-1] + b›: lingkaran kali (4) dan tambah (2) dengan jarak 1: $\text{II}\ge6$ ✓. Unitnya menganggur, tapi datanya belum ada. Kalau butuh $x[i-3]$, jaraknya 3 dan batasnya turun jadi 2 ✓. ¦ ‹x[i] = a x[i-1] + b›: the cycle of multiply (4) and add (2) at distance 1: $\text{II}\ge6$ ✓. Units stand idle, but the data does not exist. If it needs $x[i-3]$ instead, the distance is 3 and the bound falls to 2 ✓.
}
# Kapan batasnya tercapai? ¦ When is the bound reached?
{! (Tanpa lingkaran, selalu) Kalau ketergantungannya nggak punya lingkaran, ada jadwal dengan II tepat sama dengan batas unit. ¦ (Without cycles, always) If the dependences have no cycle, there is a schedule with II exactly equal to the unit bound.
. **Asumsi:** panjang satu putaran nggak dibatasi, dan registernya cukup. ¦ **Assumptions:** the length of one round is not limited, and there are enough registers.
. Urutkan operasinya supaya tiap sisi menuju ke depan. Tempatkan satu per satu: operasi $b$ boleh mulai di $t_b\ge\max_a(t_a+\lambda_a)$. Di antara II clock berurutan mulai dari sana, tiap sisa modulo II muncul sekali. ¦ Order the operations so that each edge points forward. Place them one by one: operation $b$ may start at $t_b\ge\max_a(t_a+\lambda_a)$. Among the II consecutive clocks from there on, each residue modulo II occurs once.
. Unitnya punya $k_u\text{II}\ge n_u$ tempat, dan paling banyak $n_u-1$ terisi: salah satu sisa itu masih bebas ✓. Menunggu nggak melanggar apa-apa, karena nggak ada sisi yang kembali ✓. $\blacksquare$ ¦ The unit has $k_u\text{II}\ge n_u$ places, of which at most $n_u-1$ are taken: one of those residues is still free ✓. Waiting violates nothing, since no edge leads back ✓. $\blacksquare$
. **Batas berlakunya:** dengan lingkaran, menunggu bisa melanggar sisi yang kembali. Mencari II terkecil jadi NP-lengkap secara umum, tapi kompilator hampir selalu berhasil di batas bawah atau satu di atasnya. ¦ **Where it stops:** with cycles, waiting can violate an edge leading back. Finding the least II is NP-complete in general, but compilers nearly always succeed at the bound or one above.
}
& al-putaran Clock per putaran terhadap banyaknya putaran, satu putaran 10 clock. Penggeser: II. Garis putus-putus: tanpa tumpang-tindih. ¦ Clocks per round against the number of rounds, with a round of 10 clocks. Slider: II. Dashed: without overlap.
{= Loop dengan jadwal sepanjang 10 clock dan II = 3. Berapa clock untuk 100 putaran, dan berapa untuk 4? Bandingkan dengan tanpa tumpang-tindih. ¦ A loop with a schedule of 10 clocks and II = 3. How many clocks for 100 rounds, and for 4? Compare with no overlap.
. Putaran terakhir mulai di $99\cdot3=297$ dan selesai di 307, lawan 1000: 3.3 kali lebih cepat. (Tabelnya 309: penjadwal kita memilih jadwal sepanjang 12.) ¦ The last round starts at $99\cdot3=297$ and ends at 307, against 1000: 3.3 times faster. (The table says 309: our scheduler chose a schedule of length 12.)
. Empat putaran: $9+10=19$ lawan 40. Loop yang pendek membayar masuk dan keluarnya. ¦ Four rounds: $9+10=19$ against 40. Short loops pay for getting in and out.
}
# Nilai yang hidup terlalu lama ¦ Values that live too long
. ‹load x› putaran berikutnya datang 3 clock kemudian dan menulis register yang sama. Kalau nilai yang lama masih dibutuhkan, kompilator harus memberi nama berbeda: salin tubuh loopnya beberapa kali, atau pakai register yang berputar. ¦ The ‹load x› of the next round comes 3 clocks later and writes the same register. If the old value is still needed, the compiler must use different names: copy the loop body several times, or use rotating registers.
{! (Berapa salinan?) Nilai yang ditulis di clock $t$ dan terakhir dibaca di $t+\ell$ butuh tepat $\left\lceil\frac\ell{\text{II}}\right\rceil$ register, kalau membaca dan menulis di clock yang sama memberi nilai lama. ¦ (How many copies?) A value written in clock $t$ and last read in $t+\ell$ needs exactly $\left\lceil\frac\ell{\text{II}}\right\rceil$ registers, if reading and writing in the same clock gives the old value.
. **Asumsi:** $\ell\ge1$, dan tiap putaran punya jadwal yang sama. ¦ **Assumptions:** $\ell\ge1$, and all rounds have the same schedule.
. Putaran $r$ memakai nilainya di selang $(t+r\text{II},\ t+r\text{II}+\ell]$. Satu clock tertentu ada di selang dari $\left\lceil\frac\ell{\text{II}}\right\rceil$ putaran di saat paling ramai, jadi paling sedikit sebanyak itu ✓. ¦ Round $r$ uses its value during $(t+r\text{II},\ t+r\text{II}+\ell]$. At the busiest moment a given clock lies in the intervals of $\left\lceil\frac\ell{\text{II}}\right\rceil$ rounds, so at least that many ✓.
. Dengan $q$ register dipakai bergiliran, register yang sama ditulis lagi $q\,\text{II}\ge\ell$ clock kemudian: nilai lamanya sudah dibaca ✓. $\blacksquare$ ¦ With $q$ registers used in turn, the same one is written again $q\,\text{II}\ge\ell$ clocks later: the old value has been read ✓. $\blacksquare$
}
# Kenapa bukan laptopmu? ¦ Why not your laptop?
. Jadwal VLIW menganggap latensinya diketahui. Cache merusak anggapan itu: satu load bisa 4 atau 300 clock, dan kompilator nggak tahu yang mana. Itanium mencobanya untuk server dan kalah dari prosesor yang menjadwal saat jalan. Di DSP dan akselerator, dengan memori yang waktunya pasti, VLIW menang karena nggak membayar untuk mesin pencarinya. ¦ A VLIW schedule assumes known latencies. Caches break that: a load may take 4 or 300 clocks, and the compiler cannot tell which. Itanium tried it for servers and lost to processors that schedule at run time. In DSPs and accelerators, where memory timing is certain, VLIW wins because it does not pay for the search machinery.
# Tantangan ¦ Challenges
{ (II pecahan) Lingkaran dengan latensi total 7 dan jarak 2. Berapa II terkecil? Buka loopnya dua kali (dua putaran jadi satu). Berapa clock per putaran asli sekarang? Buktikan bahwa membuka $\delta$ kali selalu mencapai $\frac\lambda\delta$, sejauh lingkaran itu yang membatasi. ¦ (A fractional II) A cycle with total latency 7 and distance 2. The least II? Unroll the loop twice (two rounds become one). How many clocks per original round now? Prove that unrolling $\delta$ times always reaches $\frac\lambda\delta$, as far as that cycle is the limit.
. $\lceil3.5\rceil=4$. Sesudah dibuka dua kali lingkarannya punya latensi 7 dan jarak 1 (jadi dua lingkaran terpisah): II = 7 untuk dua putaran, 3.5 per putaran. ¦ $\lceil3.5\rceil=4$. After unrolling twice the cycle has latency 7 and distance 1 (it became two separate cycles): II = 7 for two rounds, 3.5 per round.
. Umum: $\delta$ putaran lama = satu putaran baru, jadi lingkarannya kembali ke dirinya sesudah satu putaran baru, dengan latensi $\lambda$. II $=\lambda$ bulat, dan per putaran lama $\frac\lambda\delta$ ✓. $\blacksquare$ ¦ In general: $\delta$ old rounds = one new round, so the cycle returns to itself after one new round, with latency $\lambda$. II $=\lambda$ is an integer, and per old round $\frac\lambda\delta$ ✓. $\blacksquare$
}
{ (Memutus lingkaran) ‹s += x[i] y[i]› dengan penjumlah berlatensi 4 dan dua porta memori. Berapa II? Pecah jumlahnya jadi 4 jumlah sementara. Apa yang berubah, dan kenapa kompilator nggak boleh melakukannya sendiri untuk ‹float›? ¦ (Breaking the cycle) ‹s += x[i] y[i]› with an adder of latency 4 and two memory ports. What is II? Split the sum into 4 partial sums. What changes, and why may a compiler not do this on its own for ‹float›?
. Lingkaran penjumlahnya: 4. Dengan 4 jumlah sementara jaraknya 4 dan batasnya 1: empat kali lebih cepat. ¦ The adder's cycle: 4. With 4 partial sums the distance is 4 and the bound 1: four times faster.
. Penjumlahan titik mengambang nggak asosiatif: hasilnya bisa berubah di bit terakhir. Programmernya harus mengizinkan (‹-ffast-math›). Untuk bilangan bulat selalu boleh. $\blacksquare$ ¦ Floating-point addition is not associative: the result may change in its last bits. The programmer has to allow it (‹-ffast-math›). For integers it is always fine. $\blacksquare$
}
{ (Cabang jadi data) Tubuh loop: ‹if (x[i] > m) m = x[i]›, dengan 50% salah tebak dan 15 clock per kesalahan. Bandingkan dengan ‹m = max(m, x[i])› sebagai dua operasi biasa. Kapan versi cabang tetap lebih baik? ¦ (A branch becomes data) A loop body: ‹if (x[i] > m) m = x[i]›, guessed wrong 50% of the time at 15 clocks each. Compare with ‹m = max(m, x[i])› as two plain operations. When is the branch still better?
. Cabang: 7.5 clock per putaran hanya untuk kesalahan. Sebagai data: lingkaran 2 clock (banding dan pilih). ¦ The branch: 7.5 clocks per round for mistakes alone. As data: a cycle of 2 clocks (compare and select).
. Kalau cabangnya mudah ditebak, versi cabang **memutus** ketergantungan: $m$ nggak perlu ditunggu. Untuk data acak, maksimum cuma berubah sekitar $\ln n$ kali, jadi setelah awal yang singkat tebakannya hampir selalu benar, dan cabang menang. $\blacksquare$ ¦ If the branch is easy to guess, the branching version **breaks** the dependence: nobody waits for $m$. For random data the maximum changes only about $\ln n$ times, so after a short start the guesses are nearly always right, and the branch wins. $\blacksquare$
}
? 6 operasi memori per putaran, 2 porta. Batas II dari unit? ¦ 6 memory operations per round, 2 ports. The unit bound on II?
+ 3
- 6
- 2
- 12
^ $\lceil\frac62\rceil$. ¦ $\lceil\frac62\rceil$.
? Lingkaran: latensi 3, 4, 2, jarak total 2. Batasnya? ¦ A cycle: latencies 3, 4, 2, total distance 2. Its bound?
+ 5
- 9
- 4
- 2
^ $\lceil4.5\rceil$. ¦ $\lceil4.5\rceil$.
? Jadwal 20 clock, II = 2, 50 putaran. Total clock? ¦ A schedule of 20 clocks, II = 2, 50 rounds. Total clocks?
+ 118
- 100
- 1000
- 120
^ $49\cdot2+20$. ¦ $49\cdot2+20$.
? Nilai hidup 7 clock, II = 3. Berapa register? ¦ A value lives for 7 clocks, II = 3. How many registers?
+ 3
- 2
- 7
- 1
^ $\lceil\frac73\rceil$. ¦ $\lceil\frac73\rceil$.
? Kenapa VLIW kurang cocok dengan cache? ¦ Why does VLIW fit badly with caches?
+ Latensi load nggak diketahui saat kompilasi ¦ The latency of a load is unknown at compile time
- Instruksinya terlalu panjang untuk cache ¦ Its instructions are too long for a cache
- Ia nggak punya register ¦ It has no registers
- Cache cuma melayani satu unit ¦ A cache serves only one unit
^ Jadwal yang tetap harus menganggap kasus tertentu. ¦ A fixed schedule must assume a particular case.
? ‹x[i] = x[i-4] + 1›, penjumlah berlatensi 2. Batas II dari lingkarannya? ¦ ‹x[i] = x[i-4] + 1›, an adder of latency 2. The cycle's bound on II?
+ 1
- 2
- 4
- 8
^ $\lceil\frac24\rceil$. ¦ $\lceil\frac24\rceil$.
`),

lesson('al-vektor', 'al-eksekusi', 'Vektor dan banyak utas ¦ Vectors and many threads', 'Satu instruksi untuk 64 angka, dan prosesor yang menyembunyikan tunggu dengan pindah pekerjaan. ¦ One instruction for 64 numbers, and a processor that hides waiting by switching work.', String.raw`
. Kalau pekerjaannya sama untuk semua data, mencari paralelismenya itu mubazir: programmernya sudah tahu. **Instruksi vektor** mengatakannya langsung. Kalau programnya banyak, tunggu satu program bisa diisi yang lain. GPU memakai keduanya. ¦ If the work is the same for all data, searching for parallelism is a waste: the programmer already knows. **Vector instructions** say it outright. If there are many programs, one's waiting can be filled by another. A GPU uses both.
# Model waktu vektor ¦ A timing model for vectors
. Register vektor memuat paling banyak $L$ angka. Unitnya di-pipeline: sesudah waktu mulai, keluar satu angka per clock. Vektor yang lebih panjang dipotong jadi strip (**strip mining**). ¦ A vector register holds at most $L$ numbers. Units are pipelined: after a start-up time, one number comes out per clock. Longer vectors are cut into strips (**strip mining**).
$ modern/vector.py
> vector
{! (Waktu dan setengah laju) Kalau tiap strip berisi $v\le L$ angka butuh $S+cv$ clock, vektor berisi $n$ angka butuh $T(n)=\left\lceil\frac nL\right\rceil S+cn$. Untuk satu strip, laju separuh dari yang tertinggi tercapai di $n_{1/2}=\frac Sc$. ¦ (Time and half speed) If a strip of $v\le L$ numbers takes $S+cv$ clocks, a vector of $n$ numbers takes $T(n)=\left\lceil\frac nL\right\rceil S+cn$. For a single strip, half of the top rate is reached at $n_{1/2}=\frac Sc$.
. **Asumsi:** strip nggak saling menindih, dan memorinya memberi satu angka per clock. ¦ **Assumptions:** strips do not overlap, and memory delivers one number per clock.
. Jumlahkan $S+cv_i$ atas $\left\lceil\frac nL\right\rceil$ strip dengan $\sum v_i=n$ ✓. ¦ Add $S+cv_i$ over $\left\lceil\frac nL\right\rceil$ strips with $\sum v_i=n$ ✓.
. Laju $\frac n{S+cn}=\frac1{2c}$ tepat kalau $2cn=S+cn$ ✓. $\blacksquare$ ¦ The rate $\frac n{S+cn}=\frac1{2c}$ exactly when $2cn=S+cn$ ✓. $\blacksquare$
}
{= Cocokkan tabelnya. Persiapan 15, waktu mulai 12, 7, 6, 12, dan $L=64$. ¦ Check the table. Set-up 15, start-up times 12, 7, 6, 12, and $L=64$.
. Berantai (**chaining**, angka pertama langsung diteruskan ke unit berikutnya): $S=15+37=52$, $c=1$. $n=64$: $\frac{116}{64}=1.81$ ✓. $n=65$: $\frac{104+65}{65}=2.6$ ✓. ¦ With **chaining** (the first number goes straight to the next unit): $S=15+37=52$, $c=1$. $n=64$: $\frac{116}{64}=1.81$ ✓. $n=65$: $\frac{104+65}{65}=2.6$ ✓.
. Satu per satu: $c=4$, karena tiap instruksi menunggu seluruh vektor sebelumnya. $n=1000$: $\frac{16\cdot52+4000}{1000}=4.83$ ✓. ¦ One by one: $c=4$, since each instruction waits for the whole vector before it. $n=1000$: $\frac{16\cdot52+4000}{1000}=4.83$ ✓.
. Setengah laju saat berantai: $n_{1/2}=52$. Vektor yang lebih pendek dari itu lebih banyak membayar persiapan daripada hitungan. ¦ Half speed when chained: $n_{1/2}=52$. Shorter vectors pay more for starting than for computing.
}
. ‹if› di dalam loop vektor jadi **topeng**: hitung untuk semua, simpan cuma yang topengnya menyala. Yang mati tetap memakai waktu. ¦ An ‹if› inside a vector loop becomes a **mask**: compute for all, store only where the mask is on. The ones that are off still take time.
# Menyembunyikan tunggu ¦ Hiding the waiting
. Sebuah utas bekerja $R$ clock, lalu menunggu memori $L$ clock. Prosesornya pindah ke utas lain, dengan biaya $C$ clock per pindah. ¦ A thread works for $R$ clocks, then waits $L$ clocks for memory. The processor switches to another thread, at a cost of $C$ clocks per switch.
{! (Penuh atau belum) Kalau semua waktunya tetap, bagian clock yang berguna dengan $N$ utas adalah $\min\left(\frac{NR}{R+C+L},\ \frac R{R+C}\right)$. ¦ (Saturated or not) If all times are fixed, the useful share of clocks with $N$ threads is $\min\left(\frac{NR}{R+C+L},\ \frac R{R+C}\right)$.
. **Asumsi:** utasnya bergiliran, dan memorinya melayani semuanya sekaligus. ¦ **Assumptions:** threads take turns, and memory serves them all at once.
. Satu utas kembali siap paling cepat $R+C+L$ clock sesudah mulai. Kalau $N(R+C)\le R+C+L$, semua utas lain selesai sebelum itu, dan tiap putaran $R+C+L$ berisi $NR$ kerja ✓. ¦ A thread is ready again at the earliest $R+C+L$ clocks after it starts. If $N(R+C)\le R+C+L$, all others are done by then, and each round of $R+C+L$ holds $NR$ of work ✓.
. Kalau lebih, selalu ada yang siap: tiap $R+C$ clock berisi $R$ kerja ✓. $\blacksquare$ ¦ If more, somebody is always ready: each $R+C$ clocks hold $R$ of work ✓. $\blacksquare$
}
{! (Kalau waktunya acak) Dengan $R$ dan $L$ acak eksponensial dan $C=0$, bagian yang berguna adalah $1-\pi_0$, dengan $\frac1{\pi_0}=\sum_{k=0}^N\frac{N!}{(N-k)!}\left(\frac RL\right)^k$. ¦ (If times are random) With $R$ and $L$ random and exponential and $C=0$, the useful share is $1-\pi_0$, with $\frac1{\pi_0}=\sum_{k=0}^N\frac{N!}{(N-k)!}\left(\frac RL\right)^k$.
. **Asumsi:** saling bebas, dan $R,L$ di rumus adalah rata-ratanya. ¦ **Assumptions:** independent, and $R,L$ in the formula are the means.
. Keadaan $k$ = banyaknya utas yang siap atau sedang jalan. Naik dengan laju $\frac{N-k}L$, turun dengan laju $\frac1R$. Aliran bolak-balik antara $k$ dan $k+1$ harus seimbang: ¦ State $k$ = the number of threads ready or running. Up at rate $\frac{N-k}L$, down at rate $\frac1R$. The flows between $k$ and $k+1$ must balance:
= \pi_k\frac{N-k}L=\pi_{k+1}\frac1R
. Jadi $\pi_k=\pi_0\frac{N!}{(N-k)!}\left(\frac RL\right)^k$. Jumlahnya 1, dan prosesornya menganggur cuma di $k=0$ ✓. $\blacksquare$ ¦ So $\pi_k=\pi_0\frac{N!}{(N-k)!}\left(\frac RL\right)^k$. They add up to 1, and the processor idles only in $k=0$ ✓. $\blacksquare$
}
{= $R=20$, $L=100$. Berapa utas untuk 100% dengan waktu yang tetap? Berapa yang didapat jumlah itu dengan waktu yang acak? ¦ $R=20$, $L=100$. How many threads give 100% with fixed times? What does that number give with random times?
. $\frac{R+L}R=6$ ✓ tabel. ¦ $\frac{R+L}R=6$ ✓ the table.
. Acak, $N=6$: $1+1.2+1.2+0.96+0.576+0.230+0.046=5.212$, jadi $1-\frac1{5.212}=80.8\%$. Simulasinya 81.8% ✓. Untuk mendekati 100% kamu butuh dua kali lipat utas. ¦ Random, $N=6$: $1+1.2+1.2+0.96+0.576+0.230+0.046=5.212$, so $1-\frac1{5.212}=80.8\%$. The simulation says 81.8% ✓. Getting close to 100% takes twice as many threads.
}
& al-utas Bagian clock yang berguna terhadap banyaknya utas: waktu tetap dan waktu acak. Penggeser: $\frac LR$. ¦ The useful share of clocks against the number of threads: fixed times and random times. Slider: $\frac LR$.
. GPU membawa ide ini ke ujungnya: ribuan utas, tanpa cache yang besar, tanpa tebakan cabang. 32 utas berjalan bersama sebagai satu vektor, jadi cabang yang membelah mereka dibayar dua kali. ¦ A GPU takes this idea to its end: thousands of threads, no large caches, no branch prediction. 32 threads run together as one vector, so a branch that splits them is paid for twice.
# Tantangan ¦ Challenges
{ (Bagian yang bisa divektorkan) Mode vektor $s$ kali lebih cepat untuk bagian $f$. Buktikan bahwa untuk mencapai separuh dari percepatan $s$ kamu butuh $f=\frac{s-2}{s-1}$. Berapa untuk $s=16$? ¦ (The vectorisable share) Vector mode is $s$ times faster on a share $f$. Prove that reaching half of the speed-up $s$ takes $f=\frac{s-2}{s-1}$. How much is that for $s=16$?
. $\frac1{1-f+\frac fs}=\frac s2$ berarti $1-f\left(1-\frac1s\right)=\frac2s$, jadi $f=\frac{1-2/s}{1-1/s}=\frac{s-2}{s-1}$ ✓. ¦ $\frac1{1-f+\frac fs}=\frac s2$ means $1-f\left(1-\frac1s\right)=\frac2s$, so $f=\frac{1-2/s}{1-1/s}=\frac{s-2}{s-1}$ ✓.
. $\frac{14}{15}=93\%$, cuma untuk separuhnya. $\blacksquare$ ¦ $\frac{14}{15}=93\%$, just for half. $\blacksquare$
}
{ (Matriks berjarak) Kolom matriks 512 × 512 dibaca dengan langkah 512 kata dari memori 16 bank yang diselang-seling per kata, dan tiap bank sibuk 8 clock. Berapa clock per angka? Berapa untuk langkah 513? Kapan langkah $q$ jalan penuh di $B$ bank? ¦ (Strided matrices) A column of a 512 × 512 matrix is read with a stride of 512 words from a memory of 16 banks interleaved by word, each bank busy for 8 clocks. How many clocks per number? How many at stride 513? When does stride $q$ run at full speed on $B$ banks?
. 512 kelipatan 16: semua di bank yang sama, 8 clock per angka. Langkah 513 mengunjungi 16 bank bergiliran: 1. ¦ 512 is a multiple of 16: all in the same bank, 8 clocks per number. Stride 513 visits 16 banks in turn: 1.
. Langkah $q$ mengunjungi $\frac B{\gcd(q,B)}$ bank yang berbeda sebelum kembali. Penuh kalau itu paling sedikit lama sibuknya. Karena itu sebagian superkomputer memakai banyaknya bank yang prima. $\blacksquare$ ¦ Stride $q$ visits $\frac B{\gcd(q,B)}$ different banks before returning. Full speed if that is at least the busy time. This is why some supercomputers had a prime number of banks. $\blacksquare$
}
{ (Cabang di GPU) 32 utas berjalan bersama. Tiap utas mengambil cabang ‹if› dengan peluang $p$, saling bebas. Bagian ‹if› 100 clock dan ‹else› 100 clock. Berapa waktu rata-ratanya untuk $p=0.5$, $p=0.05$, dan $p=0.001$? ¦ (Branches on a GPU) 32 threads run together. Each takes the ‹if› branch with probability $p$, independently. The ‹if› part takes 100 clocks and the ‹else› part 100. What is the mean time for $p=0.5$, $p=0.05$ and $p=0.001$?
. Dibayar sekali cuma kalau semuanya sepakat: $200-100\left(p^{32}+(1-p)^{32}\right)$. ¦ It is paid once only if all agree: $200-100\left(p^{32}+(1-p)^{32}\right)$.
. $p=0.5$: 200. $p=0.05$: $200-19.4=180.6$. $p=0.001$: $200-96.9=103.1$. Bahkan cabang yang jarang jadi mahal kalau 32 utas harus sepakat. $\blacksquare$ ¦ $p=0.5$: 200. $p=0.05$: $200-19.4=180.6$. $p=0.001$: $200-96.9=103.1$. Even a rare branch gets expensive when 32 threads must agree. $\blacksquare$
}
? $L=64$, $S=50$, $c=1$, $n=256$. Waktunya? ¦ $L=64$, $S=50$, $c=1$, $n=256$. The time?
+ 456 clock ¦ 456 clocks
- 306 clock ¦ 306 clocks
- 256 clock ¦ 256 clocks
- 500 clock ¦ 500 clocks
^ $4\cdot50+256$. ¦ $4\cdot50+256$.
? $S=60$, $c=2$. $n_{1/2}$? ¦ $S=60$, $c=2$. $n_{1/2}$?
+ 30
- 60
- 120
- 15
^ $\frac{60}2$. ¦ $\frac{60}2$.
? Waktu tetap: $R=10$, $C=2$, $L=88$, $N=5$. Bagian yang berguna? ¦ Fixed times: $R=10$, $C=2$, $L=88$, $N=5$. The useful share?
+ 50%
- 83%
- 42%
- 57%
^ $\frac{50}{100}$, belum penuh. ¦ $\frac{50}{100}$, not yet saturated.
? Dan paling banyak, dengan utas sebanyak apa pun? ¦ And at most, with any number of threads?
+ 83%
- 100%
- 88%
- 50%
^ $\frac{10}{12}$. ¦ $\frac{10}{12}$.
? Apa yang dilakukan chaining? ¦ What does chaining do?
+ Meneruskan tiap angka ke unit berikutnya begitu jadi ¦ Passes each number to the next unit as soon as it is ready
- Menggabungkan dua register vektor ¦ Joins two vector registers
- Memotong vektor jadi strip ¦ Cuts the vector into strips
- Menebak cabang di loop ¦ Predicts the branches of the loop
^ Itu bypass untuk vektor. ¦ It is bypassing for vectors.
? 32 bank, langkah 24. Berapa bank yang dikunjungi? ¦ 32 banks, stride 24. How many banks are visited?
+ 4
- 32
- 8
- 24
^ $\frac{32}{\gcd(24,32)}$. ¦ $\frac{32}{\gcd(24,32)}$.
`),
];
