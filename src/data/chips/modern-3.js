// Advanced computer architecture, part 3: memory technology, replacement and blocking, aliases, locks. Notation in ../notation.js; code in hdl/modern.
import { lesson } from '../notation.js';

export const MODERN_DATA = [
lesson('al-teknologi', 'al-data', 'Kenapa memori besar itu lambat ¦ Why large memories are slow', 'Batas dari cahaya, hukum pangkat untuk meleset, dan ukuran cache terbaik yang bisa kamu turunkan sendiri. ¦ A limit from light, a power law for misses, and the best cache size, which you can derive yourself.', String.raw`
. Kenapa nggak membuat satu cache sebesar 1 GB saja? Jawabannya bukan uang. Memori yang besar **pasti** lambat, dan dari situ hierarki memori muncul sendiri. ¦ Why not build a single cache of 1 GB? The answer is not money. A large memory is **bound** to be slow, and from that the memory hierarchy follows by itself.
# Ukuran melawan waktu ¦ Size against time
{! (Akar dari ukuran) Memori datar berisi $N$ bit dengan $\rho$ bit per luas, yang dibaca dari satu titik lewat sinyal berkecepatan $v$, punya bit yang waktu bacanya paling sedikit $\frac2v\sqrt{\frac N{\pi\rho}}$. Rata-ratanya paling sedikit dua pertiga dari itu. ¦ (The square root of the size) A flat memory of $N$ bits at $\rho$ bits per area, read from one point by signals of speed $v$, has some bit whose access time is at least $\frac2v\sqrt{\frac N{\pi\rho}}$. The mean is at least two thirds of that.
. **Asumsi:** memorinya di satu bidang, dan alamat dan data masing-masing menempuh jarak ke bitnya sekali. ¦ **Assumptions:** the memory lies in one plane, and address and data each travel the distance to the bit once.
. Dalam jarak $d$ dari titik itu ada paling banyak $\rho\pi d^2$ bit. Jadi bit terjauh paling sedikit di $d=\sqrt{\frac N{\pi\rho}}$, bolak-balik $\frac{2d}v$ ✓. ¦ Within distance $d$ of the point there are at most $\rho\pi d^2$ bits. So the farthest bit is at least $d=\sqrt{\frac N{\pi\rho}}$ away, and the round trip is $\frac{2d}v$ ✓.
. Rata-ratanya paling kecil kalau bitnya memenuhi lingkaran: $\frac{\int_0^d r\cdot2\pi r\,dr}{\pi d^2}=\frac23d$ ✓. $\blacksquare$ ¦ The mean is least if the bits fill a disc: $\frac{\int_0^d r\cdot2\pi r\,dr}{\pi d^2}=\frac23d$ ✓. $\blacksquare$
. **Batas berlakunya:** kawat dengan [penguat berulang](#/electronics/lessons/ic-kawat) memberi kecepatan tetap yang jauh di bawah cahaya. Menumpuk chip menambah dimensi ketiga dan mengubah akar kuadrat jadi akar pangkat tiga. ¦ **Where it stops:** wires with [repeaters](#/electronics/lessons/ic-kawat) give a constant speed far below light. Stacking chips adds a third dimension and turns the square root into a cube root.
}
{= Kira-kira $v=60$ µm/ps untuk kawat dengan penguat, dan SRAM 20 Mbit per mm². Berapa batas bawah untuk 32 KiB dan 32 MiB? ¦ Take $v=60$ µm/ps for wires with repeaters, and SRAM at 20 Mbit per mm². What are the lower bounds for 32 KiB and 32 MiB?
. 32 KiB $=0.262$ Mbit: 0.0131 mm², $d=65$ µm, bolak-balik 2.2 ps. Kawat belum terasa: dekoder dan bitline yang menentukan. ¦ 32 KiB $=0.262$ Mbit: 0.0131 mm², $d=65$ µm, a round trip of 2.2 ps. Wires do not matter yet: decoders and bitlines do.
. 32 MiB: 1024 kali lebih besar, 32 kali lebih jauh: 2.07 mm, 69 ps. Kalau dibaca dari ujung chip dan lewat banyak pemilih, kenyataannya 10 ns lebih. ¦ 32 MiB: 1024 times larger, 32 times farther: 2.07 mm, 69 ps. Read from a chip's edge and through many selectors, it is over 10 ns in practice.
}
# Hukum pangkat untuk meleset ¦ A power law for misses
. Pengamatan di banyak program: menggandakan cache mengalikan bagian yang meleset dengan sekitar $\frac1{\sqrt2}$. Jadi $m(C)=m_1C^{-\alpha}$ dengan $\alpha\approx0.5$. Ini bukan hukum alam. Program dengan satu tabel besar punya **tangga**: meleset terus sampai tabelnya muat. ¦ An observation over many programs: doubling the cache multiplies the miss rate by about $\frac1{\sqrt2}$. So $m(C)=m_1C^{-\alpha}$ with $\alpha\approx0.5$. This is no law of nature. A program with one large table has a **step**: it keeps missing until the table fits.
{! (Ukuran terbaik) Kalau waktu kena $\tau\sqrt C$, bagian meleset $m_1C^{-\alpha}$, dan harga meleset $P$, waktu rata-rata paling kecil di ¦ (The best size) If the hit time is $\tau\sqrt C$, the miss rate $m_1C^{-\alpha}$, and the price of a miss $P$, the mean time is least at
= C^*=\left(\frac{2\alpha m_1P}\tau\right)^{\frac1{\alpha+1/2}}
. dan di sana bagian waktu untuk meleset adalah $\frac1{2\alpha}$ kali bagian untuk kena. ¦ and there the time spent on misses is $\frac1{2\alpha}$ times that spent on hits.
. **Asumsi:** kedua hukum berlaku di sekitar $C^*$, dan clocknya boleh mengikuti cache. ¦ **Assumptions:** both laws hold around $C^*$, and the clock may follow the cache.
. $t(C)=\tau C^{1/2}+m_1PC^{-\alpha}$. Turunannya nol: $\frac\tau2C^{-1/2}=\alpha m_1PC^{-\alpha-1}$. Kalikan $C^{\alpha+1}$ ✓. Kalikan dengan $2C$ saja: $\tau C^{1/2}=2\alpha\,m_1PC^{-\alpha}$, perbandingannya ✓. ¦ $t(C)=\tau C^{1/2}+m_1PC^{-\alpha}$. Derivative zero: $\frac\tau2C^{-1/2}=\alpha m_1PC^{-\alpha-1}$. Multiply by $C^{\alpha+1}$ ✓. Multiply by $2C$ only: $\tau C^{1/2}=2\alpha\,m_1PC^{-\alpha}$, the ratio ✓.
. Di kiri minimum turunannya negatif, di kanan positif: satu-satunya minimum. $\blacksquare$ ¦ The derivative is negative to the left and positive to the right: it is the only minimum. $\blacksquare$
}
{= $\alpha=\frac12$, 10% meleset di 1 KiB, $P=100$ clock, $\tau=0.35$ clock per akar KiB. Ukuran terbaik dan waktunya? ¦ $\alpha=\frac12$, 10% misses at 1 KiB, $P=100$ clocks, $\tau=0.35$ clocks per root KiB. The best size and its time?
. $C^*=\frac{0.1\cdot100}{0.35}=28.6$ KiB, jadi 32 KiB. Kebetulan persis ukuran L1 yang dipakai puluhan tahun. ¦ $C^*=\frac{0.1\cdot100}{0.35}=28.6$ KiB, so 32 KiB. It happens to be exactly the L1 size used for decades.
. $t=2\cdot0.35\sqrt{28.6}=3.74$ clock, separuh untuk kena dan separuh untuk meleset ✓. ¦ $t=2\cdot0.35\sqrt{28.6}=3.74$ clocks, half on hits and half on misses ✓.
. Kalau ada L2 yang mengubah $P$ jadi 14: $C^*=4$ KiB dan $t=1.40$. Tiap tingkat baru membuat tingkat di atasnya ingin lebih kecil dan lebih cepat. ¦ If an L2 turns $P$ into 14: $C^*=4$ KiB and $t=1.40$. Each new level makes the one above it want to be smaller and faster.
}
& al-ukuran Waktu akses rata-rata terhadap $\log_2$ ukuran dalam KiB, $\alpha=\frac12$. Penggeser: harga meleset. Garis putus-putus: waktu kena saja. ¦ Mean access time against $\log_2$ of the size in KiB, $\alpha=\frac12$. Slider: the price of a miss. Dashed: the hit time alone.
# DRAM: baris yang terbuka ¦ DRAM: an open row
. DRAM membaca satu baris penuh (8 KiB) ke penguat, lalu mengambil kolom dari sana. Membuka baris butuh $t_{RCD}$, mengambil kolom $t_{CL}$, dan menutup baris $t_{RP}$, masing-masing sekitar 14 ns. [Selnya sendiri](#/chips/lessons/lb-dram) sudah kamu lihat. ¦ DRAM reads a full row (8 KiB) into its amplifiers and then takes columns from there. Opening a row takes $t_{RCD}$, taking a column $t_{CL}$, and closing the row $t_{RP}$, about 14 ns each. You have seen [the cell itself](#/chips/lessons/lb-dram).
{! (Biarkan terbuka atau tutup?) Kalau akses berikutnya ke bank yang sama kena baris yang sama dengan peluang $h$, membiarkan baris terbuka lebih cepat tepat kalau $h>\frac{t_{RP}}{t_{RP}+t_{RCD}}$. ¦ (Leave it open or close it?) If the next access to a bank hits the same row with probability $h$, leaving the row open is faster exactly when $h>\frac{t_{RP}}{t_{RP}+t_{RCD}}$.
. **Asumsi:** kalau ditutup, penutupannya sempat selesai sebelum akses berikutnya. ¦ **Assumption:** if the row is closed, the closing is done before the next access.
. Terbuka: $h\,t_{CL}+(1-h)(t_{RP}+t_{RCD}+t_{CL})=t_{CL}+(1-h)(t_{RP}+t_{RCD})$. Tertutup: selalu $t_{RCD}+t_{CL}$. ¦ Open: $h\,t_{CL}+(1-h)(t_{RP}+t_{RCD}+t_{CL})=t_{CL}+(1-h)(t_{RP}+t_{RCD})$. Closed: always $t_{RCD}+t_{CL}$.
. Terbuka menang kalau $(1-h)(t_{RP}+t_{RCD})<t_{RCD}$ ✓. $\blacksquare$ ¦ Open wins if $(1-h)(t_{RP}+t_{RCD})<t_{RCD}$ ✓. $\blacksquare$
. Dengan tiga waktu yang sama batasnya 50%. Satu inti yang membaca berurutan jauh di atasnya. 64 inti yang bercampur di satu bank jauh di bawahnya. ¦ With three equal times the threshold is 50%. One core reading in sequence is far above it. 64 cores mixed in one bank are far below.
}
# Tantangan ¦ Challenges
{ (Berapa bank?) Satu baris DRAM sibuk $t_{RC}=45$ ns. Tiap akses mengirim 64 byte dalam 2.5 ns. Berapa bank supaya jalurnya penuh walaupun tiap akses membuka baris baru? Kalau akses jatuh acak di 32 bank, kenapa itu masih kurang? ¦ (How many banks?) A DRAM row is busy for $t_{RC}=45$ ns. Each access sends 64 bytes in 2.5 ns. How many banks keep the wires full even if each access opens a new row? If accesses fall at random on 32 banks, why is that still not enough?
. $\frac{45}{2.5}=18$ bank, kalau bergiliran sempurna. ¦ $\frac{45}{2.5}=18$ banks, taking perfect turns.
. Acak: akses baru bebas dari 17 akses terakhir dengan peluang paling banyak $\left(\frac{31}{32}\right)^{17}=58\%$. Karena itu pengendali memori menyimpan antrean dan memilih urutannya: yang bank-nya bebas dulu. $\blacksquare$ ¦ Random: a new access misses the last 17 with probability at most $\left(\frac{31}{32}\right)^{17}=58\%$. This is why memory controllers keep a queue and choose the order: free banks first. $\blacksquare$
}
{ (Menyegarkan) Tiap baris harus disegarkan tiap 64 ms. Pengendali mengirim 8192 perintah per periode itu, dan tiap perintah menahan chip 350 ns. Berapa persen waktu yang hilang? Kenapa bagian ini tumbuh dengan kapasitas? ¦ (Refresh) Each row must be refreshed every 64 ms. The controller sends 8192 commands in that period, each blocking the chip for 350 ns. What percentage of time is lost? Why does it grow with capacity?
. $\frac{8192\cdot350\text{ ns}}{64\text{ ms}}=4.5\%$. ¦ The loss is $\frac{8192\cdot350\text{ ns}}{64\text{ ms}}=4.5\%$.
. Banyaknya perintah tetap, tapi chip dengan dua kali lebih banyak baris harus menyegarkan dua kali lebih banyak per perintah. $\blacksquare$ ¦ The number of commands is fixed, but a chip with twice the rows must refresh twice as many per command. $\blacksquare$
}
{ (Dua tingkat sekaligus) Waktu $\tau\sqrt{C_1}+m_1C_1^{-1/2}\left(\tau\sqrt{C_2}+\sqrt{\tfrac{C_1}{C_2}}\,P\right)$: L2 meleset dengan hukum yang sama. Cari $C_2$ terbaik, dan sesudah itu $C_1$. Berapa perbandingannya untuk $\tau=0.35$, $m_1=0.1$, $P=200$? ¦ (Two levels at once) The time is $\tau\sqrt{C_1}+m_1C_1^{-1/2}\left(\tau\sqrt{C_2}+\sqrt{\tfrac{C_1}{C_2}}\,P\right)$: L2 misses follow the same law. Find the best $C_2$, then $C_1$. What is their ratio for $\tau=0.35$, $m_1=0.1$, $P=200$?
. Dengan $a=\sqrt{C_1}$, $b=\sqrt{C_2}$: $t=\tau a+\frac{m_1\tau b}a+\frac{m_1P}b$. Terhadap $b$: $b^2=\frac{Pa}\tau$. Terhadap $a$: $a^2=m_1b$. ¦ With $a=\sqrt{C_1}$, $b=\sqrt{C_2}$: $t=\tau a+\frac{m_1\tau b}a+\frac{m_1P}b$. In $b$: $b^2=\frac{Pa}\tau$. In $a$: $a^2=m_1b$.
. Gabungkan: $a^3=\frac{m_1^2P}\tau=5.71$, $a=1.79$, $b=\frac{a^2}{m_1}=32.0$. $C_1=3.2$ KiB, $C_2=1021$ KiB. Tiga sukunya sama besar: $0.626$ clock, jumlahnya 1.88. ¦ Combine: $a^3=\frac{m_1^2P}\tau=5.71$, $a=1.79$, $b=\frac{a^2}{m_1}=32.0$. $C_1=3.2$ KiB, $C_2=1021$ KiB. The three terms are equal: $0.626$ clocks, 1.88 in all.
. Perbandingannya $\frac1{m_1^2}\cdot C_1\approx320$. L1 yang nyata lebih besar, karena periode clocknya nggak bisa mengecil bersama cache sekecil itu. $\blacksquare$ ¦ The ratio is $\frac{C_1}{m_1^2}\approx320$. Real L1 caches are larger, since the clock period cannot shrink along with so small a cache. $\blacksquare$
}
? Memori 16 kali lebih besar di teknologi yang sama. Batas bawah waktu dari kawat jadi? ¦ A memory 16 times larger in the same technology. The lower bound from wires becomes?
+ 4 kali lebih lama ¦ 4 times longer
- 16 kali lebih lama ¦ 16 times longer
- 2 kali lebih lama ¦ 2 times longer
- Sama ¦ The same
^ Akar dari ukurannya. ¦ The square root of the size.
? $m=8\%$ di 32 KiB dan $\alpha=0.5$. Berapa di 512 KiB? ¦ $m=8\%$ at 32 KiB and $\alpha=0.5$. How much at 512 KiB?
+ 2%
- 0.5%
- 4%
- 1%
^ $16^{-1/2}=\frac14$. ¦ $16^{-1/2}=\frac14$.
? Di ukuran terbaik dengan $\alpha=\frac12$, waktu untuk meleset dibanding waktu untuk kena? ¦ At the best size with $\alpha=\frac12$, time on misses compared with time on hits?
+ Sama ¦ Equal
- Dua kali ¦ Twice
- Separuh ¦ Half
- Nol ¦ Zero
^ $\frac1{2\alpha}=1$. ¦ $\frac1{2\alpha}=1$.
? $t_{RP}=15$ ns, $t_{RCD}=10$ ns. Di atas $h$ berapa baris lebih baik dibiarkan terbuka? ¦ $t_{RP}=15$ ns, $t_{RCD}=10$ ns. Above which $h$ is an open row better?
+ 60%
- 40%
- 50%
- 67%
^ $\frac{15}{25}$. ¦ $\frac{15}{25}$.
? Sebuah program punya satu tabel 2 MiB yang dibaca acak. Apa yang terjadi saat cache naik dari 256 KiB ke 512 KiB? ¦ A program reads one 2 MiB table at random. What happens when the cache grows from 256 KiB to 512 KiB?
+ Meleset turun dari 87.5% ke 75% ¦ Misses drop from 87.5% to 75%
- Meleset turun $\sqrt2$ kali ¦ Misses drop by $\sqrt2$
- Meleset turun jadi separuh ¦ Misses drop by half
- Meleset jadi nol ¦ Misses drop to zero
^ Hukum pangkat nggak berlaku untuk satu tabel: yang kena sebanding dengan bagian yang muat. ¦ The power law fails for a single table: hits go with the part that fits.
? Kenapa L2 membuat L1 terbaik jadi lebih kecil? ¦ Why does an L2 make the best L1 smaller?
+ Harga melesetnya turun, jadi waktu kena lebih berharga ¦ The price of a miss falls, so hit time matters more
- L2 mengambil luas dari L1 ¦ L2 takes area away from L1
- L1 dan L2 harus berisi data yang sama ¦ L1 and L2 must hold the same data
- L2 menaikkan bagian yang meleset ¦ L2 raises the miss rate
^ $C^*\propto P$ untuk $\alpha=\frac12$. ¦ $C^*\propto P$ for $\alpha=\frac12$.
`),

lesson('al-cache', 'al-data', 'Mengganti dan memotong ¦ Replacing and blocking', 'Kenapa LRU nggak pernah memburuk kalau cachenya lebih besar, FIFO bisa, dan perkalian matriks yang 34 kali lebih jarang meleset. ¦ Why LRU never gets worse with a larger cache, FIFO can, and a matrix product with 34 times fewer misses.', String.raw`
. Cache penuh, dan baris baru datang. Siapa yang keluar? Ada jawaban yang terbukti terbaik, tapi butuh melihat masa depan. Yang bisa kamu lakukan sebagai programmer sering lebih berharga: mengubah urutan aksesnya. ¦ The cache is full and a new line arrives. Who leaves? There is an answer proven best, but it needs to see the future. What you can do as a programmer is often worth more: change the order of the accesses.
# Tiga cara mengganti ¦ Three ways to replace
$ modern/stack.py
> stack
. Lihat baris pertama tabelnya: dengan **lebih banyak** tempat, FIFO meleset **lebih banyak**: 9 lalu 10. Ini anomali Belady. LRU nggak pernah begitu. ¦ Look at the first row of the table: with **more** places, FIFO misses **more**: 9, then 10. This is Belady's anomaly. LRU never does that.
{! (LRU itu bersarang) Di tiap saat, isi cache LRU dengan $k$ tempat adalah bagian dari isi cache LRU dengan $k+1$ tempat. Jadi menambah tempat nggak pernah menambah yang meleset. ¦ (LRU is nested) At every moment the contents of an LRU cache of $k$ places are contained in those of an LRU cache of $k+1$ places. So adding places never adds misses.
. **Asumsi:** tiap baris boleh di mana saja, atau: yang dibandingkan cache dengan banyak set yang **sama**. ¦ **Assumption:** any line may go anywhere, or: the caches compared have the **same** number of sets.
. Isi LRU dengan $k$ tempat adalah tepat $k$ baris berbeda yang terakhir dipakai (atau semuanya, kalau belum ada $k$). Buktinya induksi: kalau kena, himpunannya tetap; kalau meleset, yang keluar adalah yang paling lama, sehingga tersisa $k-1$ terakhir ditambah yang baru ✓. ¦ An LRU cache of $k$ places holds exactly the $k$ different lines used last (or all, if fewer than $k$ exist). By induction: on a hit the set is unchanged; on a miss the oldest leaves, so what remains is the last $k-1$ plus the new one ✓.
. $k$ yang terakhir ada di dalam $k+1$ yang terakhir ✓. $\blacksquare$ ¦ The last $k$ are among the last $k+1$ ✓. $\blacksquare$
}
. Akibatnya indah. Beri tiap akses **jarak tumpukan**: berapa baris berbeda sejak pemakaian terakhirnya, termasuk dirinya. Akses kena tepat kalau jaraknya paling banyak $k$. Jadi satu kali jalan memberi banyaknya meleset untuk **semua** ukuran sekaligus. ¦ The consequence is lovely. Give each access its **stack distance**: how many different lines since its last use, itself included. It hits exactly when that distance is at most $k$. So a single pass gives the miss count for **all** sizes at once.
{! (Belady: buang yang paling jauh) Strategi yang membuang baris yang paling lama lagi baru dipakai punya jumlah meleset paling sedikit. ¦ (Belady: throw out the farthest) The strategy that discards the line whose next use is farthest away has the fewest misses.
. **Asumsi:** semua akses mendatang diketahui, dan semua meleset sama mahalnya. ¦ **Assumptions:** all future accesses are known, and all misses cost the same.
. Tukar-menukar. Ambil strategi terbaik $S$ yang sama dengan Belady selama mungkin. Di perbedaan pertama Belady membuang $f$ (dipakai lagi paling akhir), $S$ membuang $e\ne f$. Buat $S'$: buang $f$, dan sesudahnya tiru $S$, dengan isi yang sama kecuali $S'$ memegang $e$ dan $S$ memegang $f$. ¦ An exchange. Take a best strategy $S$ that agrees with Belady for as long as possible. At the first difference Belady discards $f$ (needed again last), and $S$ discards $e\ne f$. Build $S'$: discard $f$ and then imitate $S$, with the same contents except that $S'$ holds $e$ where $S$ holds $f$.
* Kalau $S$ membuang $f$ belakangan, $S'$ membuang $e$: isinya jadi sama, dengan jumlah meleset yang sama ✓. ¦ If $S$ later discards $f$, let $S'$ discard $e$: the contents become equal, with equally many misses ✓.
* Selain itu $e$ diminta sebelum $f$. $S$ meleset, $S'$ kena. Kalau $S$ membuang $f$ saat itu, isinya sama, dan $S'$ unggul satu. Kalau $S$ membuang $g$, $S'$ membuang $g$ dan memuat $f$: isinya sama, jumlah melesetnya sama ✓. ¦ Otherwise $e$ is requested before $f$. $S$ misses, $S'$ hits. If $S$ discards $f$ then, the contents are equal and $S'$ is one ahead. If $S$ discards $g$, let $S'$ discard $g$ and load $f$: equal contents, equally many misses ✓.
. Jadi $S'$ nggak lebih buruk dan setuju dengan Belady lebih lama. Itu bertentangan dengan pilihan $S$ ✓. $\blacksquare$ ¦ So $S'$ is no worse and agrees with Belady for longer. That contradicts the choice of $S$ ✓. $\blacksquare$
}
# Memotong matriks jadi blok ¦ Cutting matrices into blocks
. Kalikan dua matriks 64 × 64. Cachenya 32 baris berisi 8 angka. Empat urutan untuk 262 144 perkalian yang sama: ¦ Multiply two 64 × 64 matrices. The cache has 32 lines of 8 numbers. Four orders for the same 262 144 multiplications:
{= Turunkan tiga angka pertama di tabel: 295 424, 33 792, dan 8704. ¦ Derive the first three numbers in the table: 295 424, 33 792 and 8704.
. Baris kali kolom: tiap langkah $k$ turun satu baris di $B$, dan 64 baris berbeda nggak muat di 32: semua $64^3$ akses ke $B$ meleset. $A$: 8 baris cache per baris matriks, dibaca ulang untuk tiap $j$: $64\cdot64\cdot8$. $C$: 512. Jumlahnya $262144+32768+512$ ✓. ¦ Rows times columns: each step of $k$ goes down a row in $B$, and 64 different lines do not fit in 32: all $64^3$ accesses to $B$ miss. $A$: 8 lines per matrix row, reread for each $j$: $64\cdot64\cdot8$. $C$: 512. In all $262144+32768+512$ ✓.
. Loop dalam sepanjang baris: $B$ dibaca per baris cache, $64\cdot64\cdot8$, ditambah $A$ dan $C$ masing-masing 512 ✓. ¦ Inner loop along rows: $B$ is read by whole lines, $64\cdot64\cdot8$, plus 512 each for $A$ and $C$ ✓.
. Blok 8 × 8: tiga blok cuma 24 baris cache, jadi muat. $512$ pasangan blok × 16 baris untuk $A$ dan $B$, ditambah 512 untuk $C$ yang tetap tinggal: $8704$ ✓. ¦ Blocks of 8 × 8: three blocks are only 24 lines, so they fit. $512$ block products × 16 lines for $A$ and $B$, plus 512 for $C$, which stays: $8704$ ✓.
}
{= Kena butuh 1 clock dan meleset 100 clock lagi. Tiap perkalian menyentuh tiga angka. Berapa kali lebih cepat versi blok daripada baris kali kolom? ¦ A hit takes 1 clock and a miss 100 more. Each multiplication touches three numbers. How many times faster is the blocked version than rows times columns?
. $3\cdot262144=786432$ akses. Baris kali kolom: $786432+29542400=30.3$ juta clock. Blok: $786432+870400=1.66$ juta. ¦ $3\cdot262144=786432$ accesses. Rows times columns: $786432+29542400=30.3$ million clocks. Blocks: $786432+870400=1.66$ million.
. 18 kali lebih cepat, dengan operasi hitung yang sama persis. ¦ 18 times faster, with exactly the same arithmetic.
}
{! (Nggak bisa jauh lebih baik) Dengan cache $M$ angka, tiap urutan untuk $n^3$ perkalian matriks biasa memindahkan paling sedikit $\frac{n^3}{2\sqrt2\sqrt M}-M$ angka. ¦ (It cannot get much better) With a cache of $M$ numbers, any order of the $n^3$ products of ordinary matrix multiplication moves at least $\frac{n^3}{2\sqrt2\sqrt M}-M$ numbers.
. **Asumsi:** semua $n^3$ perkalian dihitung satu per satu (bukan Strassen), dan tiap angka yang dipakai ada di cache. ¦ **Assumptions:** all $n^3$ products are computed one by one (not Strassen), and each number used is in the cache.
. Potong jalannya program jadi babak yang masing-masing memindahkan $M$ angka. Di satu babak yang bisa dipakai cuma yang sudah ada dan yang dimuat: paling banyak $2M$ angka dari tiap matriks. ¦ Cut the run into phases that each move $M$ numbers. In one phase only what was there and what is loaded can be used: at most $2M$ numbers of each matrix.
. Misalkan $V$ himpunan perkalian $(i,j,k)$ di babak itu, dan $V_A,V_B,V_C$ bayangannya: $(i,k)$, $(k,j)$, $(i,j)$. Menurut Cauchy dan Schwarz, dengan $v_{ij}$ banyaknya $k$ untuk $(i,j)$: ¦ Let $V$ be the set of products $(i,j,k)$ in the phase, and $V_A,V_B,V_C$ its shadows: $(i,k)$, $(k,j)$, $(i,j)$. By Cauchy and Schwarz, with $v_{ij}$ the number of $k$ for $(i,j)$:
= |V|^2=\Big(\sum_{(i,j)\in V_C}v_{ij}\Big)^2\le|V_C|\sum v_{ij}^2\le|V_C|\,|V_A|\,|V_B|
. Langkah terakhir: $\sum v_{ij}^2$ menghitung $(i,j,k,k')$, dan tiap yang begitu ditentukan oleh $(i,k)\in V_A$ dan $(k',j)\in V_B$ ✓. Jadi satu babak berisi paling banyak $(2M)^{3/2}$ perkalian. ¦ The last step: $\sum v_{ij}^2$ counts $(i,j,k,k')$, and each is determined by $(i,k)\in V_A$ and $(k',j)\in V_B$ ✓. So a phase holds at most $(2M)^{3/2}$ products.
. Banyaknya babak penuh paling sedikit $\frac{n^3}{(2M)^{3/2}}-1$, dan masing-masing memindahkan $M$ ✓. $\blacksquare$ ¦ There are at least $\frac{n^3}{(2M)^{3/2}}-1$ full phases, each moving $M$ ✓. $\blacksquare$
. Blok berukuran $\sqrt{M/3}$ memindahkan sekitar $2\sqrt3\,\frac{n^3}{\sqrt M}$: sama bentuknya, cuma beda tetapan. Hong dan Kung membuktikan ini di 1981. ¦ Blocks of size $\sqrt{M/3}$ move about $2\sqrt3\,\frac{n^3}{\sqrt M}$: the same form, off by a constant only. Hong and Kung proved this in 1981.
}
& al-blok Angka yang dipindah per perkalian terhadap $\log_2$ ukuran cache dalam angka, dan batas bawahnya. Penggeser: $\log_2$ ukuran matriks $n$. ¦ Numbers moved per product against $\log_2$ of the cache size in numbers, and the lower bound. Slider: $\log_2$ of the matrix size $n$.
. Baris terakhir di tabel, **separuh dari separuh**, nggak pernah diberi tahu ukuran cachenya. Ia membelah matriksnya terus sampai ukuran 1. Di suatu tingkat potongannya muat, untuk **semua** tingkat cache sekaligus. ¦ The last row of the table, **halves of halves**, is never told the cache size. It keeps halving the matrices down to size 1. At some level the pieces fit, for **all** levels of cache at once.
# Tantangan ¦ Challenges
{ (LRU nggak terlalu buruk) Buktikan: di tiap urutan akses, LRU dengan $k$ tempat meleset paling banyak $\frac k{k-h+1}$ kali lebih sering daripada strategi terbaik dengan $h\le k$ tempat (ditambah paling banyak $k$). Apa artinya untuk $k=2h$? ¦ (LRU is not too bad) Prove: on every sequence, LRU with $k$ places misses at most $\frac k{k-h+1}$ times as often as the best strategy with $h\le k$ places (plus at most $k$). What does that mean for $k=2h$?
. Potong urutannya jadi bagian di mana LRU meleset $k$ kali. Di satu bagian muncul paling sedikit $k$ baris berbeda yang juga berbeda dari akses tepat sebelumnya: kalau suatu baris meleset dua kali, di antaranya ada $k$ baris lain. ¦ Cut the sequence into parts where LRU misses $k$ times. In one part at least $k$ different lines occur that also differ from the access just before: if a line misses twice, $k$ others lie in between.
. Strategi terbaik memegang akses sebelumnya dan paling banyak $h-1$ yang lain, jadi meleset paling sedikit $k-h+1$ kali per bagian ✓. ¦ The best strategy holds the previous access and at most $h-1$ others, so it misses at least $k-h+1$ times per part ✓.
. $k=2h$: kurang dari 2. LRU dengan cache dua kali lebih besar nggak pernah lebih dari dua kali lebih buruk daripada yang melihat masa depan. $\blacksquare$ ¦ $k=2h$: below 2. LRU with twice the cache is never more than twice as bad as one that sees the future. $\blacksquare$
}
{ (Menukar baris dan kolom) Matriks $n\times n$ ditranspos ke tempat lain, $n$ jauh lebih besar dari cache, baris cache $B$ angka, cachenya $M\ge2B^2$. Berapa meleset secara langsung, dan dengan blok $B\times B$? ¦ (Transposing) An $n\times n$ matrix is transposed into another place, $n$ much larger than the cache, lines of $B$ numbers, a cache of $M\ge2B^2$. How many misses directly, and with $B\times B$ blocks?
. Langsung: sumbernya $\frac{n^2}B$, tujuannya $n^2$ (tiap tulisan baris lain). Dengan blok: $2B$ baris cache per blok, $\frac{n^2}{B^2}$ blok: $\frac{2n^2}B$. ¦ Directly: $\frac{n^2}B$ for the source, $n^2$ for the target (each write on another line). With blocks: $2B$ lines per block, $\frac{n^2}{B^2}$ blocks: $\frac{2n^2}B$.
. Itu sudah optimal: tiap angka harus dibaca dan ditulis sekali. $B=8$: 4.5 kali lebih sedikit. $\blacksquare$ ¦ That is optimal: every number has to be read and written once. $B=8$: 4.5 times fewer. $\blacksquare$
}
{ (Jarak tumpukan dengan tangan) Hitung jarak tumpukan untuk $a\,b\,c\,b\,a\,d\,b\,c$, dan dari situ banyaknya meleset untuk 1, 2, 3, dan 4 tempat. ¦ (Stack distances by hand) Compute the stack distances of $a\,b\,c\,b\,a\,d\,b\,c$, and from them the misses for 1, 2, 3 and 4 places.
. $\infty,\infty,\infty,2,3,\infty,3,4$. ¦ They are $\infty,\infty,\infty,2,3,\infty,3,4$.
. Meleset kalau jaraknya lebih dari $k$: 8, 7, 5, 4. Selisihnya 1, 2, 1 persis histogram jaraknya. $\blacksquare$ ¦ A miss if the distance exceeds $k$: 8, 7, 5, 4. The drops 1, 2, 1 are exactly the histogram of the distances. $\blacksquare$
}
? Jarak tumpukan sebuah akses 5. Di LRU dengan berapa tempat ia kena? ¦ An access has stack distance 5. In LRU caches of how many places does it hit?
+ 5 atau lebih ¦ 5 or more
- 4 atau kurang ¦ 4 or fewer
- Tepat 5 ¦ Exactly 5
- 6 atau lebih ¦ 6 or more
^ $k$ baris terakhir memuatnya kalau $k\ge5$. ¦ The last $k$ lines include it if $k\ge5$.
? Cache FIFO diperbesar dari 3 ke 4 tempat. Banyaknya meleset? ¦ A FIFO cache grows from 3 to 4 places. The number of misses?
+ Bisa naik atau turun ¦ May rise or fall
- Pasti turun ¦ Must fall
- Pasti naik ¦ Must rise
- Pasti sama ¦ Must stay the same
^ Anomali Belady. ¦ Belady's anomaly.
? Dua matriks 1024 × 1024 dikalikan dengan blok $b$, cachenya 32 KiB, angkanya 8 byte. $b$ terbesar (pangkat dua) supaya tiga blok muat? ¦ Two 1024 × 1024 matrices are multiplied with blocks of $b$, a 32 KiB cache and 8-byte numbers. The largest $b$ (a power of two) for which three blocks fit?
+ 32
- 64
- 16
- 128
^ $3b^2\le4096$, jadi $b\le36.9$. ¦ $3b^2\le4096$, so $b\le36.9$.
? Cachenya 16 kali lebih besar. Batas bawah pemindahan untuk perkalian matriks besar turun? ¦ The cache is 16 times larger. The lower bound on movement for large matrix products falls by?
+ 4 kali ¦ 4 times
- 16 kali ¦ 16 times
- 2 kali ¦ 2 times
- 64 kali ¦ 64 times
^ $\frac1{\sqrt M}$. ¦ $\frac1{\sqrt M}$.
? Kenapa strategi Belady tetap berguna, padahal nggak bisa dibangun? ¦ Why is Belady's strategy useful, although it cannot be built?
+ Ia batas untuk mengukur strategi lain ¦ It is the limit against which others are measured
- Ia lebih murah daripada LRU ¦ It is cheaper than LRU
- Ia jalan kalau cachenya besar ¦ It works if the cache is large
- Ia menghindari semua yang meleset ¦ It avoids all misses
^ Jalannya program bisa direkam dulu, lalu dihitung. ¦ A run can be recorded first and analysed afterwards.
? LRU dengan 100 tempat dibanding yang terbaik dengan 51 tempat. Paling buruk berapa kali lipat? ¦ LRU with 100 places against the best with 51 places. At worst how many times as many misses?
+ 2
- 100
- 51
- 1
^ $\frac{100}{100-51+1}$. ¦ $\frac{100}{100-51+1}$.
`),

lesson('al-alamat', 'al-data', 'Satu data, banyak nama ¦ One datum, many names', 'Sinonim, cache yang dialamati sebelum diterjemahkan, dan mesin virtual yang membaca 24 tabel untuk satu alamat. ¦ Synonyms, caches addressed before translation, and a virtual machine that reads 24 tables for one address.', String.raw`
. [Memori virtual](#/chips/lessons/ak-halaman) memberi tiap program alamatnya sendiri. Akibatnya, satu byte fisik bisa punya beberapa alamat virtual (**sinonim**), dan satu alamat virtual bisa berarti byte yang berbeda di program yang berbeda (**homonim**). Cache harus benar untuk keduanya, dan tetap cepat. ¦ [Virtual memory](#/chips/lessons/ak-halaman) gives each program its own addresses. So one physical byte can have several virtual addresses (**synonyms**), and one virtual address can mean different bytes in different programs (**homonyms**). A cache has to be right for both, and stay fast.
# Alamat mana yang dipakai? ¦ Which address to use?
. Cache memakai alamat dua kali: untuk memilih set, dan untuk membandingkan tag. Kalau keduanya fisik, TLB harus selesai dulu. Kalau keduanya virtual, nggak perlu TLB saat kena, tapi: ¦ A cache uses the address twice: to pick a set, and to compare the tag. If both are physical, the TLB must finish first. If both are virtual, a hit needs no TLB, but:
$ modern/alias.py
> alias
. Tiap barisnya: halaman yang sama punya dua nama, ditulis lewat yang satu dan dibaca lewat yang lain. 64 dari 64 baris basi berarti **selalu** salah. ¦ Each row: one page has two names, written through one and read through the other. 64 stale lines out of 64 means **always** wrong.
{! (Kapan indeks virtual aman) Cache dengan indeks virtual dan tag fisik nggak pernah menyimpan satu baris fisik di dua tempat, kalau ukuran satu way paling banyak satu halaman. ¦ (When a virtual index is safe) A cache with a virtual index and physical tags never keeps one physical line in two places, if one way is no larger than a page.
. **Asumsi:** ukuran way dan halaman pangkat dua, dan semua way di set yang terpilih diperiksa. ¦ **Assumptions:** way and page sizes are powers of two, and all ways of the chosen set are checked.
. Indeksnya memakai bit alamat di bawah ukuran way, jadi di bawah ukuran halaman. Bit itu nggak diterjemahkan: sama untuk semua nama dari satu byte ✓. ¦ The index uses address bits below the way size, hence below the page size. Those bits are not translated: they are the same for all names of a byte ✓.
. Jadi semua nama memilih set yang sama, dan di sana tag fisiknya sama: barisnya ditemukan, bukan dimuat lagi ✓. $\blacksquare$ ¦ So all names pick the same set, and there the physical tag is the same: the line is found rather than loaded again ✓. $\blacksquare$
}
{= Halaman 4 KiB. Berapa way yang dibutuhkan L1 32 KiB, dan L1 128 KiB? Kenapa Apple memakai halaman 16 KiB? ¦ 4 KiB pages. How many ways does a 32 KiB L1 need, and a 128 KiB one? Why does Apple use 16 KiB pages?
. $\frac{32}4=8$ way: itu kenapa L1 di x86 begitu lama 32 KiB dengan 8 way. 128 KiB butuh 32 way, terlalu banyak tag untuk dibandingkan. ¦ $\frac{32}4=8$ ways: that is why L1 on x86 stayed at 32 KiB with 8 ways for so long. 128 KiB would need 32 ways, too many tags to compare.
. Dengan halaman 16 KiB, 128 KiB cukup 8 way ✓. ¦ With 16 KiB pages, 128 KiB takes just 8 ways ✓.
}
. Cara lain: **mewarnai halaman**. Kalau satu way sebesar 4 halaman, ada 4 warna. Sistem operasi menjamin semua nama dari satu halaman punya warna yang sama. Kolom kedua tabel (4 halaman lebih jauh, warna yang sama) menunjukkan itu cukup. ¦ Another way: **page colouring**. If a way is as large as 4 pages, there are 4 colours. The operating system ensures that all names of a page have the same colour. The second column of the table (4 pages on, the same colour) shows that this is enough.
# Ganti program ¦ Switching programs
. Homonim ditangani dengan nomor. Tanpa itu TLB harus dikosongkan tiap ganti program. Dengan **ASID** tiap entri tahu miliknya siapa. ¦ Homonyms are handled with a number. Without it the TLB must be emptied at each switch. With an **ASID** each entry knows whose it is.
{= TLB 1536 entri, tiap isi ulang 40 clock, dan 5000 kali ganti program per detik di 3 GHz. Paling banyak berapa persen waktu yang hilang kalau selalu dikosongkan? ¦ A TLB of 1536 entries, 40 clocks to refill each, and 5000 program switches a second at 3 GHz. At most what share of time is lost by always emptying it?
. $\frac{1536\cdot40\cdot5000}{3\cdot10^9}=10\%$, kalau semua entri memang dipakai lagi. ¦ $\frac{1536\cdot40\cdot5000}{3\cdot10^9}=10\%$, if all entries are indeed used again.
. Sesudah celah Meltdown (2018), kernel dan program dipisah tabelnya, dan tiap panggilan sistem jadi ganti tabel. Tanpa ASID harganya jauh lebih besar daripada 10%. ¦ After the Meltdown flaw (2018) the kernel and programs got separate tables, and each system call became a table switch. Without ASIDs it costs far more than 10%.
}
# Tabel di dalam tabel ¦ Tables inside tables
. Di mesin virtual, sistem tamu punya tabel halamannya sendiri. Alamat "fisik" di dalamnya masih harus diterjemahkan lagi oleh inang. ¦ In a virtual machine the guest system has its own page tables. The "physical" addresses inside them still have to be translated by the host.
{! (Hasil kali, bukan jumlah) Dengan $g$ tingkat tabel tamu dan $h$ tingkat tabel inang, satu terjemahan tanpa TLB membaca $(g+1)(h+1)-1$ entri. ¦ (A product, not a sum) With $g$ levels of guest tables and $h$ levels of host tables, one translation without a TLB reads $(g+1)(h+1)-1$ entries.
. **Asumsi:** nggak ada yang disimpan, dan semua tingkat dipakai. ¦ **Assumptions:** nothing is cached, and all levels are used.
. Tiap dari $g$ tabel tamu beralamat fisik-tamu. Untuk membacanya: $h$ bacaan inang untuk menerjemahkan alamatnya, lalu 1 bacaan entrinya. Jumlahnya $g(h+1)$. ¦ Each of the $g$ guest tables sits at a guest-physical address. To read it: $h$ host reads to translate its address, then 1 read of the entry. In all $g(h+1)$.
. Hasil akhirnya alamat fisik-tamu dari datanya, yang butuh $h$ lagi: $g(h+1)+h=(g+1)(h+1)-1$ ✓. $\blacksquare$ ¦ The end result is the guest-physical address of the data, which takes $h$ more: $g(h+1)+h=(g+1)(h+1)-1$ ✓. $\blacksquare$
}
. Empat dan empat: 24 bacaan. Dengan halaman inang 2 MiB, satu tingkat hilang: $5\cdot4-1=19$. Dengan 2 MiB di keduanya: 15. ¦ Four and four: 24 reads. With 2 MiB host pages one level disappears: $5\cdot4-1=19$. With 2 MiB on both sides: 15.
& al-telusur Clock tambahan per akses terhadap bagian yang meleset di TLB, 20 clock per bacaan. Penggeser: tingkat tabel, sama untuk tamu dan inang. ¦ Extra clocks per access against the TLB miss rate, 20 clocks per read. Slider: table levels, the same for guest and host.
# Halaman besar: untung dan ruginya ¦ Large pages: gain and loss
{! (Ukuran halaman terbaik) Program rata-rata punya $r$ daerah berukuran $s$, dan tiap entri tabel $e$ byte. Memori yang terbuang untuk tabel dan ujung halaman paling kecil di $p^*=\sqrt{2es}$. ¦ (The best page size) A program has $r$ regions of size $s$, and each table entry takes $e$ bytes. The memory lost to tables and page ends is least at $p^*=\sqrt{2es}$.
. **Asumsi:** tabelnya satu tingkat dan penuh, dan rata-rata setengah halaman terakhir tiap daerah kosong. ¦ **Assumptions:** one full level of tables, and half of the last page of each region is empty on average.
. Per daerah: tabel $\frac{s}{p}e$ dan ujung $\frac p2$. Hasil kalinya tetap, jadi jumlahnya paling kecil saat keduanya sama: $\frac{se}p=\frac p2$ ✓. $\blacksquare$ ¦ Per region: tables $\frac{s}{p}e$ and ends $\frac p2$. Their product is constant, so the sum is least when they are equal: $\frac{se}p=\frac p2$ ✓. $\blacksquare$
. $s=1$ MiB dan $e=8$: 4 KiB. Untuk daerah 1 GiB: 128 KiB. Memori tumbuh seribu kali sejak 4 KiB dipilih, dan jangkauan TLB lebih berharga daripada ujung halaman: karena itu 2 MiB dipakai di samping 4 KiB. ¦ $s=1$ MiB and $e=8$: 4 KiB. For regions of 1 GiB: 128 KiB. Memory has grown a thousandfold since 4 KiB was chosen, and TLB reach is worth more than page ends: that is why 2 MiB is used beside 4 KiB.
}
# Tantangan ¦ Challenges
{ (L1 boleh lebih besar) L2 bertag fisik dan **memuat** semua yang ada di L1 (inklusif). L1 64 KiB, 4 way, indeks virtual, halaman 4 KiB. Rancang cara L2 mencegah sinonim, dan hitung bit tambahannya per baris L2. ¦ (A larger L1 after all) L2 has physical tags and **includes** everything in L1. L1 is 64 KiB with 4 ways, virtually indexed, 4 KiB pages. Design a way for L2 to prevent synonyms, and count the extra bits per L2 line.
. Satu way 16 KiB = 4 warna: 2 bit. L2 mencatat di warna mana barisnya ada di L1. ¦ One way is 16 KiB = 4 colours: 2 bits. L2 records in which colour its line sits in L1.
. L1 meleset lewat nama kedua: L2 kena, melihat warna yang lain, dan menyuruh L1 melepas salinan lama dulu. Jadi cuma satu salinan di tiap saat ✓. $\blacksquare$ ¦ L1 misses under the second name: L2 hits, sees another colour, and orders L1 to give up the old copy first. So there is only one copy at any time ✓. $\blacksquare$
}
{ (Tabel terbalik) Alih-alih satu tabel per program, satu tabel hash dengan satu entri per halaman **fisik**, dan rantai untuk yang bertabrakan. $n$ halaman di $n$ ember. Berapa bacaan rata-rata untuk menemukan yang ada? Bandingkan dengan 4 tingkat. ¦ (Inverted tables) Instead of a table per program, one hash table with an entry per **physical** page, and chains for collisions. $n$ pages in $n$ buckets. How many reads on average to find one that exists? Compare with 4 levels.
. Yang dicari ada di belakang rata-rata separuh dari penghuni lain di embernya: $1+\frac{n-1}{2n}\approx1.5$ entri. ¦ The wanted one is behind half of the others in its bucket on average: $1+\frac{n-1}{2n}\approx1.5$ entries.
. Lebih sedikit daripada 4, dan ukurannya mengikuti memori fisik. Yang sulit: halaman yang dibagi dua program, karena satu halaman fisik cuma punya satu entri. $\blacksquare$ ¦ Fewer than 4, and its size follows physical memory. What is hard: pages shared by two programs, since a physical page has just one entry. $\blacksquare$
}
{ (Mengusir terjemahan) Inti 0 mengubah entri tabel yang mungkin tersimpan di TLB 63 inti lain. Kenapa nggak cukup menulis tabelnya? Tulis urutan langkah yang aman, dan perkirakan harganya kalau tiap inti butuh 2 µs untuk menanggapi interupsi. ¦ (Evicting translations) Core 0 changes a table entry that may sit in the TLBs of 63 other cores. Why is writing the table not enough? Write a safe order of steps, and estimate the cost if each core takes 2 µs to answer an interrupt.
. TLB nggak ikut protokol koherensi: ia menyimpan hasil, bukan barisnya. ¦ TLBs do not take part in coherence: they store results, not lines.
. Ubah entri; pagar; kirim interupsi ke semua; tiap inti menghapus entrinya dan menjawab; tunggu semua jawaban; baru halaman fisiknya boleh dipakai ulang. Interupsinya bersamaan, jadi sekitar 2 µs, tapi 64 inti kehilangan waktu itu: 128 µs kerja per perubahan. $\blacksquare$ ¦ Change the entry; fence; interrupt everyone; each core drops its entry and answers; wait for all answers; only then may the physical page be reused. The interrupts overlap, so about 2 µs, but 64 cores lose that time: 128 µs of work per change. $\blacksquare$
}
? L1 48 KiB, halaman 4 KiB, indeks virtual dan tag fisik tanpa bantuan lain. Paling sedikit berapa way? ¦ A 48 KiB L1, 4 KiB pages, virtual index and physical tags with no other help. At least how many ways?
+ 12
- 8
- 48
- 4
^ $\frac{48}4$. ¦ $\frac{48}4$.
? Satu way 32 KiB, halaman 4 KiB. Berapa warna? ¦ One way of 32 KiB, 4 KiB pages. How many colours?
+ 8
- 4
- 32
- 128
^ $\frac{32}4$. ¦ $\frac{32}4$.
? Tamu 3 tingkat, inang 4 tingkat. Bacaan per terjemahan? ¦ A guest with 3 levels, a host with 4. Reads per translation?
+ 19
- 12
- 7
- 20
^ $4\cdot5-1$. ¦ $4\cdot5-1$.
? Apa itu homonim? ¦ What is a homonym?
+ Satu alamat virtual yang berarti data berbeda di dua program ¦ One virtual address that means different data in two programs
- Dua alamat virtual untuk data yang sama ¦ Two virtual addresses for the same data
- Dua halaman fisik yang isinya sama ¦ Two physical pages with equal contents
- Alamat yang belum diterjemahkan ¦ An address that is not translated yet
^ ASID membedakannya. ¦ The ASID tells them apart.
? $s=4$ MiB, $e=8$ byte. Ukuran halaman terbaik menurut rumus? ¦ $s=4$ MiB, $e=8$ bytes. The best page size by the formula?
+ 8 KiB
- 4 KiB
- 16 KiB
- 64 KiB
^ $\sqrt{2\cdot8\cdot2^{22}}=2^{13}$. ¦ $\sqrt{2\cdot8\cdot2^{22}}=2^{13}$.
? Kenapa cache dengan tag virtual salah walaupun indeksnya sama (kolom kedua tabel)? ¦ Why is a cache with virtual tags wrong even at the same index (second column of the table)?
+ Tagnya berbeda, jadi kedua nama dianggap dua baris ¦ The tags differ, so the two names count as two lines
- TLB-nya terlalu lambat ¦ The TLB is too slow
- Barisnya terlalu panjang ¦ The lines are too long
- Way-nya terlalu sedikit untuk satu nama ¦ It has too few ways for one name
^ Set yang sama, tapi nggak saling mengenali. ¦ The same set, but they do not recognise each other.
`),

lesson('al-kunci', 'al-data', 'Kunci ¦ Locks', 'Peterson yang terbukti benar dan tetap gagal di laptopmu, dan kenapa satu variabel nggak pernah cukup. ¦ Peterson, proven right and still failing on your laptop, and why one variable is never enough.', String.raw`
. Dua inti ingin memakai data yang sama, bergantian. Bisakah itu dengan load dan store saja? Bisa. Tapi buktinya bergantung pada [model memori](#/chips/lessons/ak-urutan), dan di prosesor sungguhan asumsinya nggak berlaku. ¦ Two cores want to use the same data, taking turns. Can it be done with loads and stores alone? Yes. But the proof depends on the [memory model](#/chips/lessons/ak-urutan), and on real processors its assumption fails.
# Tiga percobaan ¦ Three attempts
. "Lihat dulu, lalu ambil": keduanya melihat kuncinya bebas, lalu keduanya mengambil. "Angkat bendera dulu": keduanya mengangkat, dan keduanya menunggu selamanya. Peterson (1981) menggabungkannya dengan kesopanan: angkat bendera, lalu **persilakan yang lain**. ¦ "Look, then take": both see the lock free, and both take it. "Raise a flag first": both raise it, and both wait forever. Peterson (1981) combined this with courtesy: raise your flag, then **give way to the other**.
$ modern/locks.py
> locks
. Program ini mencoba **semua** selang-seling, dan juga mencari keadaan yang nggak punya jalan ke akhir. Tanpa antrean store, bukti di bawah benar. Dengan antrean store, Peterson gagal. ¦ The program tries **every** interleaving, and also looks for states with no way to the end. Without store queues the proof below holds. With them Peterson fails.
{! (Peterson aman) Di mesin yang menjalankan satu instruksi per satu (SC), kedua utas nggak pernah di dalam bersamaan, dan utas yang menunggu dilewati paling banyak sekali. ¦ (Peterson is safe) On a machine that runs one instruction at a time (SC), the two threads are never inside together, and a waiting thread is overtaken at most once.
. **Asumsi:** SC, dan yang di dalam akhirnya keluar. ¦ **Assumptions:** SC, and whoever is inside eventually leaves.
. Misalkan keduanya di dalam. Masing-masing menulis ‹flag›-nya lalu ‹turn›. Tanpa mengurangi keumuman, utas 0 yang menulis ‹turn› belakangan, jadi ‹turn = 1›. ¦ Suppose both are inside. Each wrote its ‹flag› and then ‹turn›. Without loss of generality thread 0 wrote ‹turn› later, so ‹turn = 1›.
. Utas 1 menulis ‹flag1 = 1› sebelum tulisannya ke ‹turn›, jadi sebelum tulisan utas 0 juga. Saat utas 0 menguji, ‹flag1 = 1› dan ‹turn = 1›: ia harus menunggu. Kontradiksi ✓. ¦ Thread 1 wrote ‹flag1 = 1› before its write to ‹turn›, hence before thread 0's as well. When thread 0 tests, ‹flag1 = 1› and ‹turn = 1›: it must wait. A contradiction ✓.
. Dilewati sekali: kalau utas 1 keluar dan ingin masuk lagi, ia menulis ‹turn = 0›, dan utas 0 yang menunggu boleh masuk ✓. $\blacksquare$ ¦ Overtaken once: if thread 1 leaves and wants in again, it writes ‹turn = 0›, and the waiting thread 0 may enter ✓. $\blacksquare$
. **Batas berlakunya:** "ditulis sebelum dibaca" gagal kalau tulisannya masih di antrean store saat bacaannya jalan. Satu pagar di antaranya memperbaikinya (baris kelima tabel). ¦ **Where it stops:** "written before read" fails if the write is still in the store queue when the read runs. One fence between them repairs it (fifth row of the table).
}
{= Tulis selang-seling yang membuat Peterson gagal di mesin dengan antrean store. ¦ Write down an interleaving that breaks Peterson on a machine with store queues.
. Utas 0 menulis ‹flag0 = 1› dan ‹turn = 1›: keduanya masuk antreannya sendiri. Utas 1 menulis ‹flag1 = 1› dan ‹turn = 0›: antreannya juga. ¦ Thread 0 writes ‹flag0 = 1› and ‹turn = 1›: both go into its own queue. Thread 1 writes ‹flag1 = 1› and ‹turn = 0›: its queue too.
. Utas 0 membaca ‹flag1›: memori masih 0. Masuk. Utas 1 membaca ‹flag0›: masih 0. Masuk ✓. ¦ Thread 0 reads ‹flag1›: memory still says 0. It enters. Thread 1 reads ‹flag0›: still 0. It enters ✓.
}
# Satu variabel nggak cukup ¦ One variable is not enough
{! (Batas bawah) Nggak ada kunci yang benar untuk dua utas yang cuma memakai load dan store ke **satu** variabel bersama. ¦ (A lower bound) No correct lock for two threads uses only loads and stores on **one** shared variable.
. **Asumsi:** utas yang sendirian selalu bisa masuk, berapa pun lamanya yang lain diam. SC. ¦ **Assumptions:** a thread on its own can always enter, however long the other stands still. SC.
. Utas yang masuk sendirian harus **menulis** dulu. Kalau nggak, memorinya sama seperti semula, dan yang lain juga akan masuk. ¦ A thread entering alone must **write** first. If not, memory is as it was, and the other would enter too.
. Jalankan utas 0 sampai tepat sebelum tulisan pertamanya, dan hentikan. Jalankan utas 1 sendirian: memorinya masih seperti semula, jadi ia masuk. ¦ Run thread 0 until just before its first write, and stop it. Run thread 1 alone: memory is still as at the start, so it enters.
. Sekarang utas 0 menulis. Variabelnya cuma satu, jadi semua jejak utas 1 tertimpa. Bagi utas 0 semuanya persis seperti kalau ia sendirian, dan ia masuk juga ✓. $\blacksquare$ ¦ Now thread 0 writes. There is only one variable, so every trace of thread 1 is overwritten. To thread 0 everything looks exactly as if it were alone, and it enters as well ✓. $\blacksquare$
. Burns dan Lynch memperluasnya: $n$ utas butuh $n$ variabel. Karena itu semua ISA punya instruksi yang membaca **dan** menulis sekaligus. ¦ Burns and Lynch extended it: $n$ threads need $n$ variables. That is why every ISA has instructions that read **and** write at once.
}
. RISC-V menawarkan dua bentuk: ‹amoswap› dan sejenisnya, dan pasangan ‹lr›/‹sc›: muat dan pasang tanda, lalu simpan **hanya kalau** baris itu nggak disentuh orang lain sejak itu. ¦ RISC-V offers two forms: ‹amoswap› and its relatives, and the pair ‹lr›/‹sc›: load and set a mark, then store **only if** nobody else has touched the line since.
# Kunci yang nggak membuat macet ¦ Locks that do not jam the bus
. Benar belum berarti cepat. 64 inti yang terus menukar satu variabel saling merebut [barisnya](#/chips/lessons/ak-koheren), termasuk dari yang ingin melepas kuncinya. ¦ Correct is not yet fast. 64 cores that keep swapping one variable tear [its line](#/chips/lessons/ak-koheren) from each other, and from the one trying to release the lock.
{! (Berapa kali barisnya pindah?) $N$ inti mengantre untuk kunci yang sama dan masing-masing masuk sekali. Dengan kunci **tiket** ada sekitar $\frac{N(N-1)}2$ pemuatan ulang, dengan kunci **antrean** (MCS) paling banyak $2N$. ¦ (How often does the line move?) $N$ cores queue for one lock and each enters once. With a **ticket** lock there are about $\frac{N(N-1)}2$ reloads, with a **queue** lock (MCS) at most $2N$.
. **Asumsi:** koherensi dengan penghapusan, dan semuanya sudah menunggu sejak awal. ¦ **Assumptions:** invalidation-based coherence, and all are waiting from the start.
. Tiket: semua yang menunggu membaca ‹sekarang›. Tiap pelepasan menulisnya dan menghapus semua salinan, jadi yang tersisa memuat ulang: $(N-1)+(N-2)+\dots$ ✓. ¦ Ticket: all waiters read ‹now serving›. Each release writes it and invalidates all copies, so the remaining ones reload: $(N-1)+(N-2)+\dots$ ✓.
. Antrean: tiap inti menunggu di variabelnya **sendiri**, dan yang di depannya menulis cuma ke sana. Satu penghapusan dan satu pemuatan ulang per serah terima ✓. $\blacksquare$ ¦ Queue: each core waits on its **own** variable, and its predecessor writes only there. One invalidation and one reload per handover ✓. $\blacksquare$
}
& al-antre Pemuatan ulang sampai semua inti pernah masuk, dalam $\log_{10}$. Penggeser: inti yang membaca ulang per pelepasan, untuk kunci yang membatasinya. ¦ Reloads until every core has been in, as $\log_{10}$. Slider: cores that reload per release, for a lock that limits them.
{= Bagian di dalam kunci 5% dari pekerjaan, dan 95% di luar. Paling banyak berapa kali lebih cepat, dengan inti sebanyak apa pun? Bagaimana kalau pindahnya kunci menambah 100 clock ke bagian 200 clock itu? ¦ The part inside the lock is 5% of the work, 95% is outside. At most how many times faster, with any number of cores? What if handing over the lock adds 100 clocks to that part of 200 clocks?
. $\frac1{0.05}=20$: di dalam cuma ada satu. ¦ $\frac1{0.05}=20$: only one can be inside.
. Satu pekerjaan 4000 clock. Sekarang yang di dalam 300 clock per pekerjaan: $\frac{4000}{300}=13.3$. ¦ One job takes 4000 clocks. Now 300 clocks of each job are inside: $\frac{4000}{300}=13.3$.
}
# Tantangan ¦ Challenges
{ (Urutan yang tertukar) Di Peterson, tulis ‹turn› dulu, baru ‹flag›. Tabel bilang keduanya bisa di dalam, juga di SC. Cari selang-selingnya. ¦ (Swapped order) In Peterson, write ‹turn› first and ‹flag› second. The table says both can be inside, even under SC. Find the interleaving.
. Utas 0: ‹turn = 1›. Utas 1: ‹turn = 0›, ‹flag1 = 1›, membaca ‹flag0 = 0›: masuk. ¦ Thread 0: ‹turn = 1›. Thread 1: ‹turn = 0›, ‹flag1 = 1›, reads ‹flag0 = 0›: enters.
. Utas 0: ‹flag0 = 1›, membaca ‹flag1 = 1›, membaca ‹turn = 0›, bukan 1: masuk juga ✓. Buktinya memakai "‹flag1› ditulis sebelum ‹turn›", dan itu yang hilang. $\blacksquare$ ¦ Thread 0: ‹flag0 = 1›, reads ‹flag1 = 1›, reads ‹turn = 0›, not 1: enters too ✓. The proof used "‹flag1› is written before ‹turn›", and that is what is gone. $\blacksquare$
}
{ (Masalah ABA) Tumpukan tanpa kunci: baca puncak $A$ dan $A$.next $=B$, lalu dengan satu ‹compare-and-swap› ganti puncak dari $A$ ke $B$. Apa yang salah kalau di antaranya utas lain mengambil $A$, mengambil $B$, dan mengembalikan $A$? Kenapa ‹lr›/‹sc› nggak punya masalah ini? ¦ (The ABA problem) A lock-free stack: read the top $A$ and $A$.next $=B$, then with one ‹compare-and-swap› change the top from $A$ to $B$. What goes wrong if meanwhile another thread pops $A$, pops $B$, and pushes $A$ back? Why does ‹lr›/‹sc› not have this problem?
. Puncaknya $A$ lagi, jadi pertukarannya berhasil dan memasang $B$, yang sudah dibuang dan mungkin dipakai untuk hal lain. ¦ The top is $A$ again, so the swap succeeds and installs $B$, which has been thrown away and may be in use for something else.
. ‹sc› gagal kalau barisnya **ditulis**, bukan kalau nilainya berubah. Dengan ‹compare-and-swap› obatnya nomor versi di samping penunjuknya. $\blacksquare$ ¦ ‹sc› fails if the line was **written**, not if its value changed. With ‹compare-and-swap› the cure is a version number beside the pointer. $\blacksquare$
}
{ (Toko roti Lamport) $n$ utas: ambil nomor satu lebih besar dari semua nomor yang kamu lihat, lalu tunggu semua yang pasangannya (nomor, nama) lebih kecil. Kenapa perlu nama? Kenapa perlu bendera "sedang memilih"? ¦ (Lamport's bakery) $n$ threads: take a number one larger than all you see, then wait for everyone whose pair (number, name) is smaller. Why the name? Why a flag "now choosing"?
. Dua utas bisa membaca nomor yang sama bersamaan dan memilih nomor yang sama. Namanya memutuskan. ¦ Two threads can read the same numbers at the same time and choose the same one. The name decides.
. Tanpa bendera: utas 1 (nama lebih besar) memilih 1, melihat nomor utas 0 masih 0 (belum ingin), dan masuk. Utas 0 yang tadi sedang memilih lalu menulis 1, melihat $(1,0)<(1,1)$, dan masuk juga. Bendera membuat utas 1 menunggu sampai pilihan itu selesai ✓. $\blacksquare$ ¦ Without the flag: thread 1 (the larger name) chooses 1, sees thread 0's number still 0 (not interested) and enters. Thread 0, which was choosing, then writes 1, sees $(1,0)<(1,1)$, and enters too. The flag makes thread 1 wait until that choice is done ✓. $\blacksquare$
}
? Kenapa Peterson gagal di x86 tanpa pagar? ¦ Why does Peterson fail on x86 without a fence?
+ Bacaan bisa mendahului tulisan yang masih di antrean store ¦ A read can overtake a write still in the store queue
- x86 nggak punya koherensi cache ¦ x86 has no cache coherence
- Tulisan ke ‹turn› bisa hilang ¦ The write to ‹turn› can get lost
- Dua utas berbagi satu register ¦ Two threads share a register
^ Model TSO. ¦ The TSO model.
? Paling sedikit berapa variabel bersama untuk kunci 8 utas dengan load dan store saja? ¦ At least how many shared variables for a lock of 8 threads with only loads and stores?
+ 8
- 1
- 2
- 3
^ Burns dan Lynch: $n$. ¦ Burns and Lynch: $n$.
? 32 inti, kunci tiket, semuanya menunggu. Sekitar berapa pemuatan ulang? ¦ 32 cores, a ticket lock, all waiting. About how many reloads?
+ 496
- 64
- 32
- 1024
^ $\frac{32\cdot31}2$. ¦ $\frac{32\cdot31}2$.
? Kapan ‹sc› berhasil? ¦ When does ‹sc› succeed?
+ Kalau nggak ada yang menulis baris itu sejak ‹lr› ¦ If nobody has written the line since ‹lr›
- Kalau nilainya masih sama ¦ If the value is still the same
- Selalu, di inti yang sama ¦ Always, on the same core
- Kalau kuncinya bebas ¦ If the lock is free
^ Karena itu aman dari ABA. ¦ That makes it safe from ABA.
? Bagian di dalam kunci 2% dari pekerjaan. Percepatan paling tinggi? ¦ The part inside a lock is 2% of the work. The highest speed-up?
+ 50
- 98
- 2
- 20
^ $\frac1{0.02}$. ¦ $\frac1{0.02}$.
? Apa kelebihan kunci antrean dari kunci tiket? ¦ What does a queue lock have over a ticket lock?
+ Tiap inti menunggu di baris cachenya sendiri ¦ Each core waits on a cache line of its own
- Ia nggak butuh instruksi atomik ¦ It needs no atomic instruction
- Beberapa inti boleh masuk bersamaan ¦ Several cores may be inside together
- Ia melayani yang tercepat dulu ¦ It serves the fastest first
^ Pelepasannya mengganggu satu inti saja. ¦ A release disturbs just one core.
`),
];
