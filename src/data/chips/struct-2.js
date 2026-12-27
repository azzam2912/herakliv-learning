// Computation structures, part 2: deadlines, semaphores, parallel work. Notation in ../notation.js; code in hdl/struct.
import { lesson } from '../notation.js';

export const STRUCT_SYSTEM = [
lesson('st-jadwal', 'st-sistem', 'Interupsi dan tenggat ¦ Interrupts and deadlines', 'Satu prosesor, banyak tugas yang datang berulang. Bukti lengkap kapan semua tenggat pasti terpenuhi. ¦ One processor, many tasks that keep coming back. Full proofs of when all deadlines are sure to be met.', String.raw`
. Rem mobil, motor, dan suara di telinga punya sifat yang sama: jawaban yang benar tapi terlambat adalah jawaban yang salah. Rata-rata cepat nggak berguna. Yang kamu butuhkan adalah **jaminan**, dan jaminan butuh bukti. ¦ Car brakes, motors and sound in your ear share a property: a right answer that comes late is a wrong answer. Being fast on average is useless. You need a **guarantee**, and a guarantee needs a proof.
. Modelnya: tugas $i$ datang lagi tiap $T_i$, butuh $C_i$ waktu prosesor, dan harus selesai sebelum datang lagi. **Beban** $U=\sum\frac{C_i}{T_i}$. Kalau $U>1$ jelas mustahil. Pertanyaannya apa yang terjadi di bawah itu. ¦ The model: task $i$ comes back every $T_i$, needs $C_i$ of processor time, and must finish before it comes again. The **load** is $U=\sum\frac{C_i}{T_i}$. With $U>1$ it is clearly impossible. The question is what happens below that.
# Prioritas tetap ¦ Fixed priorities
. Pengendali [interupsi](#/chips/lessons/ak-trap) biasanya memakai prioritas tetap: yang lebih penting menyela yang kurang penting. Urutkan $T_1\le T_2\le\dots$ dan beri yang paling sering prioritas tertinggi. ¦ An [interrupt](#/chips/lessons/ak-trap) controller usually has fixed priorities: the more important interrupts the less important. Order $T_1\le T_2\le\dots$ and give the most frequent the highest priority.
{! (Waktu tanggap) Waktu tanggap terburuk tugas $i$ adalah $R$ terkecil yang memenuhi ¦ (Response time) The worst response time of task $i$ is the smallest $R$ with
= R=C_i+\sum_{j<i}\left\lceil\frac R{T_j}\right\rceil C_j
. asal $R\le T_i$. Kasus terburuknya terjadi waktu semua tugas datang bersamaan. ¦ provided $R\le T_i$. The worst case is when all tasks arrive together.
. **Asumsi:** tugas saling bebas, boleh disela kapan saja, dan menyela itu gratis. ¦ **Assumptions:** tasks are independent, may be interrupted at any time, and interrupting is free.
. **Datang bersamaan:** sampai waktu $t$ tugas $j$ sudah datang $\lceil t/T_j\rceil$ kali. Tugas $i$ selesai begitu waktu yang lewat menutup semua pekerjaan yang lebih penting plus $C_i$: itu $R$ terkecil di atas. ¦ **Arriving together:** by time $t$ task $j$ has come $\lceil t/T_j\rceil$ times. Task $i$ finishes as soon as the time gone covers all more important work plus $C_i$: that is the smallest $R$ above.
. **Datang kapan pun:** misal tugas $i$ datang di $r$, dan yang sebelumnya sudah selesai. Mundurlah ke $t_0\le r$, saat terakhir sebelum itu tanpa pekerjaan yang lebih penting yang tertunda. Sejak $t_0$ prosesor cuma mengerjakan yang lebih penting atau tugas $i$. ¦ **Arriving at any time:** let task $i$ arrive at $r$, with its previous run finished. Go back to $t_0\le r$, the last moment without pending more important work. Since $t_0$ the processor has only done more important work or task $i$.
. Dalam selang sepanjang $t$ sesudah $t_0$, tugas $j$ datang **paling banyak** $\lceil t/T_j\rceil$ kali. Jadi tugas $i$ selesai paling lambat di $t_0+R\le r+R$. $\blacksquare$ ¦ In a span of length $t$ after $t_0$, task $j$ comes **at most** $\lceil t/T_j\rceil$ times. So task $i$ finishes no later than $t_0+R\le r+R$. $\blacksquare$
. **Batas berlakunya:** kalau tugas berbagi kunci, tugas penting bisa menunggu yang nggak penting. Penjelajah Mars Pathfinder berkali-kali reset karena itu di tahun 1997. ¦ **Where it stops:** if tasks share locks, an important task may wait for an unimportant one. The Mars Pathfinder lander kept resetting because of this in 1997.
}
{= Tugas $(C,T)$: $(1,3)$, $(1,5)$, $(4,15)$, dalam ms. Apakah yang ketiga selalu tepat waktu? ¦ Tasks $(C,T)$: $(1,3)$, $(1,5)$, $(4,15)$, in ms. Is the third always on time?
. Mulai dari $R=4$: $4+\lceil\frac43\rceil+\lceil\frac45\rceil=7$. Lalu $4+3+2=9$. Lalu $4+3+2=9$ ✓. ¦ Start from $R=4$: $4+\lceil\frac43\rceil+\lceil\frac45\rceil=7$. Then $4+3+2=9$. Then $4+3+2=9$ ✓.
. 9 ms, di bawah 15. Hasil yang sama keluar dari simulasi di bawah. ¦ 9 ms, below 15. The simulation below gives the same.
}
. Rumus itu pasti, tapi harus dihitung ulang untuk tiap tugas. Ada syarat yang cuma memakai beban. ¦ That formula is exact, but must be worked out for each task. There is a condition that uses loads only.
{! (Batas hiperbolik) Kalau $\prod_i(1+U_i)\le2$ dengan $U_i=\frac{C_i}{T_i}$, prioritas menurut $T$ memenuhi semua tenggat. Khususnya cukup kalau $U\le n\left(2^{1/n}-1\right)$. ¦ (The hyperbolic bound) If $\prod_i(1+U_i)\le2$ with $U_i=\frac{C_i}{T_i}$, priority by $T$ meets all deadlines. In particular $U\le n\left(2^{1/n}-1\right)$ is enough.
. **Asumsi:** sama seperti di atas. Batas kedua dari Liu dan Layland, 1973. Yang pertama dari Bini dan Buttazzo, 2001. ¦ **Assumptions:** as above. The second bound is by Liu and Layland, 1973. The first is by Bini and Buttazzo, 2001.
. Misal tugas terakhir, $n$, terlambat saat semua datang bersamaan. Artinya di tiap $t\le T_n$ pekerjaan yang diminta lebih dari $t$. Kita tunjukkan $\prod(1+U_i)>2$. ¦ Suppose the last task, $n$, is late when all arrive together. So at every $t\le T_n$ the work asked for exceeds $t$. We show $\prod(1+U_i)>2$.
. **Rapikan periodenya.** Dengan $m=\lfloor T_n/T_j\rfloor$, ganti $(C_j,T_j)$ dengan $(mC_j,mT_j)$. Bebannya tetap, dan sekarang $\frac{T_n}2<T_j\le T_n$. Permintaannya nggak berkurang: untuk $t\le mT_j$ jadi $mC_j\ge\lceil t/T_j\rceil C_j$, dan sesudahnya $2mC_j\ge(m+1)C_j$. Jadi tugas $n$ tetap terlambat. ¦ **Tidy up the periods.** With $m=\lfloor T_n/T_j\rfloor$, replace $(C_j,T_j)$ by $(mC_j,mT_j)$. Loads stay the same, and now $\frac{T_n}2<T_j\le T_n$. The demand does not shrink: for $t\le mT_j$ it is $mC_j\ge\lceil t/T_j\rceil C_j$, and after that $2mC_j\ge(m+1)C_j$. So task $n$ is still late.
. **Lihat di $t=T_i$**, dengan $T$ yang sudah diurutkan lagi. Tugas sebelum $i$ meminta dua kali, yang lain sekali. Dengan $S=\sum C_j$ dan $s_i=C_1+\dots+C_i$: $S+s_{i-1}>T_i$. Maka ¦ **Look at $t=T_i$**, with the $T$ sorted again. Tasks before $i$ ask twice, the others once. With $S=\sum C_j$ and $s_i=C_1+\dots+C_i$: $S+s_{i-1}>T_i$. Hence
= 1+U_i=1+\frac{C_i}{T_i}>\frac{S+s_i}{S+s_{i-1}},\qquad\prod_{i=1}^n(1+U_i)>\frac{S+s_n}{S+s_0}=2
. Tugas lain sama: abaikan yang di bawahnya. Untuk batas kedua, rata-rata geometrik nggak melebihi rata-rata biasa: $\prod(1+U_i)\le\left(1+\frac Un\right)^n\le2$. $\blacksquare$ ¦ The other tasks work the same way: ignore those below. For the second bound, the geometric mean does not exceed the ordinary mean: $\prod(1+U_i)\le\left(1+\frac Un\right)^n\le2$. $\blacksquare$
. **Batas berlakunya:** ini cukup, bukan perlu. Contoh di atas punya $\prod=\frac43\cdot\frac65\cdot\frac{19}{15}=2.03$ dan tetap selamat. ¦ **Where it stops:** this is sufficient, not necessary. The example above has $\prod=\frac43\cdot\frac65\cdot\frac{19}{15}=2.03$ and is still safe.
}
. Untuk $n$ besar, $n\left(2^{1/n}-1\right)\to\ln2=69\%$. Jadi beban di bawah 69% selalu aman, berapa pun tugasnya. ¦ For large $n$, $n\left(2^{1/n}-1\right)\to\ln2=69\%$. So loads below 69% are always safe, however many tasks there are.
# Tenggat terdekat dulu ¦ Earliest deadline first
{! (EDF) Kalau yang dikerjakan selalu tugas dengan **tenggat terdekat**, semua tenggat terpenuhi tepat kalau $U\le1$. ¦ (EDF) If the task with the **earliest deadline** always runs, all deadlines are met exactly when $U\le1$.
. **Asumsi:** boleh menyela, menyela gratis, tugas saling bebas. ¦ **Assumptions:** interrupting is allowed and free, tasks are independent.
. $U>1$ meminta lebih dari waktu yang ada, jadi mustahil. Sekarang misal ada tenggat yang lewat, yang pertama di waktu $d$. ¦ $U>1$ asks for more time than there is, so it is impossible. Now suppose some deadline is missed, the first at time $d$.
. Mundurlah ke $t_0$, saat terakhir sebelum $d$ di mana nggak ada pekerjaan tertunda yang tenggatnya $\le d$. Dari $t_0$ sampai $d$ prosesor nggak pernah menganggur, dan cuma mengerjakan pekerjaan yang datang sejak $t_0$ dengan tenggat $\le d$. ¦ Go back to $t_0$, the last moment before $d$ with no pending work due by $d$. From $t_0$ to $d$ the processor is never idle, and only does work that arrived since $t_0$ and is due by $d$.
. Tugas $i$ punya paling banyak $\left\lfloor\frac{d-t_0}{T_i}\right\rfloor$ pekerjaan seperti itu. Jumlahnya $\le U(d-t_0)$. Tapi karena ada yang terlambat, jumlahnya lebih dari $d-t_0$. Jadi $U>1$. $\blacksquare$ ¦ Task $i$ has at most $\left\lfloor\frac{d-t_0}{T_i}\right\rfloor$ such pieces of work. Their sum is $\le U(d-t_0)$. But as something was late, the sum exceeds $d-t_0$. So $U>1$. $\blacksquare$
}
$ struct/sched.py
> sched
. Baris ketiga dan kelima memperlihatkan bedanya: beban 97% dan 100% gagal dengan prioritas tetap dan selamat dengan EDF. Harganya: pengendali harus membandingkan tenggat, dan kalau bebannya melewati 100%, sulit menebak **siapa** yang terlambat. Dengan prioritas tetap selalu yang terbawah dulu. ¦ The third and fifth rows show the difference: loads of 97% and 100% fail with fixed priorities and pass with EDF. The price: the controller must compare deadlines, and if the load exceeds 100% it is hard to say **who** is late. With fixed priorities it is always the lowest first.
& st-tenggat Beban terbesar tugas kedua terhadap beban tugas pertama. Penggeser: perbandingan periode $T_2/T_1$. ¦ The largest load of the second task against that of the first. Slider: the ratio of periods $T_2/T_1$.
{= Tugas $(2,8)$, $(3,12)$, $(5,20)$ ms. Berapa lambat clocknya boleh dibuat, dengan EDF dan dengan prioritas tetap? ¦ Tasks $(2,8)$, $(3,12)$, $(5,20)$ ms. How slow may the clock be made, with EDF and with fixed priorities?
. $U=3\cdot\frac14=0.75$. Dengan EDF clock boleh turun ke 75%. ¦ $U=3\cdot\frac14=0.75$. With EDF the clock may drop to 75%.
. Prioritas tetap: tugas ketiga selamat kalau di suatu $t\le20$ permintaannya muat. Faktor clock $\frac1t\sum_j\lceil t/T_j\rceil C_j$: di $t=8$ nilainya $\frac{10}8$, di 12 $\frac{12}{12}$, di 16 $\frac{15}{16}$, di 20 $\frac{17}{20}$. Yang terkecil 85%. Tugas kedua: $\frac5{8}$ di $t=8$, sudah aman. ¦ Fixed priorities: the third task is safe if at some $t\le20$ the demand fits. The clock factor $\frac1t\sum_j\lceil t/T_j\rceil C_j$ is $\frac{10}8$ at $t=8$, $\frac{12}{12}$ at 12, $\frac{15}{16}$ at 16, $\frac{17}{20}$ at 20. The smallest is 85%. The second task: $\frac5{8}$ at $t=8$, already safe.
. Dengan [daya sebanding $f^3$](#/electronics/lessons/ic-hemat), 75% lawan 85% berarti 42% lawan 61% daya. ¦ With [power proportional to $f^3$](#/electronics/lessons/ic-hemat), 75% against 85% means 42% against 61% of the power.
}
# Tantangan ¦ Challenges
{ (Nggak boleh disela) Pengendali yang lebih sederhana nggak menyela: tugas yang sudah jalan diselesaikan dulu. Tulis waktu tunggu terburuk sebelum tugas $i$ **mulai**, dan hitung untuk tugas pertama dari $(2,8)$, $(3,12)$, $(5,20)$. ¦ (No interrupting) A simpler controller never interrupts: a task that runs is finished first. Write the worst wait before task $i$ **starts**, and work it out for the first task of $(2,8)$, $(3,12)$, $(5,20)$.
. Kasus terburuk: tugas terpanjang dari yang kurang penting baru saja mulai. $B_i=\max_{k>i}C_k$, lalu $W=B_i+\sum_{j<i}\left(\left\lfloor\frac W{T_j}\right\rfloor+1\right)C_j$. ¦ The worst case: the longest of the less important tasks has just started. $B_i=\max_{k>i}C_k$, then $W=B_i+\sum_{j<i}\left(\left\lfloor\frac W{T_j}\right\rfloor+1\right)C_j$.
. Tugas pertama: $W=5$, selesai di 7 ms: masih di bawah 8, tapi dari 2 ms jadi 7 ms. Kalau tugas ketiga tumbuh jadi 6.5 ms, tugas pertama gagal, padahal bebannya baru 82.5%. $\blacksquare$ ¦ The first task: $W=5$, done at 7 ms: still below 8, but up from 2 ms. If the third task grows to 6.5 ms, the first one fails, although the load is only 82.5%. $\blacksquare$
}
{ (Batasnya tajam) Buat $n$ tugas dengan $\prod(1+U_i)=2$ persis yang nggak punya waktu sisa sama sekali di $[0,T_n]$. ¦ (The bound is sharp) Build $n$ tasks with $\prod(1+U_i)=2$ exactly that leave no spare time at all in $[0,T_n]$.
. Ambil $T_i=2^{(i-1)/n}$ dan $C_i=T_{i+1}-T_i$ dengan $T_{n+1}=2T_1=2$. Maka $1+U_i=\frac{T_{i+1}}{T_i}$, dan perkaliannya 2 ✓. ¦ Take $T_i=2^{(i-1)/n}$ and $C_i=T_{i+1}-T_i$ with $T_{n+1}=2T_1=2$. Then $1+U_i=\frac{T_{i+1}}{T_i}$, and the product is 2 ✓.
. $\sum C_i=2-1=1=T_1$: semua tugas pas selesai di $T_1$. Lalu tugas 1 datang lagi dan mengisi $T_1$ sampai $T_2$, tugas 2 mengisi sampai $T_3$, dan seterusnya. Tambah sedikit saja ke $C_n$, dan tugas $n$ nggak punya tempat. ¦ $\sum C_i=2-1=1=T_1$: all tasks just finish at $T_1$. Then task 1 returns and fills $T_1$ to $T_2$, task 2 fills up to $T_3$, and so on. Add anything to $C_n$ and task $n$ has no room.
. Bebannya $n\left(2^{1/n}-1\right)$: jadi batas Liu dan Layland juga nggak bisa diperbaiki. $\blacksquare$ ¦ The load is $n\left(2^{1/n}-1\right)$: so the Liu and Layland bound cannot be improved either. $\blacksquare$
}
{ (Periode berlipat) Buktikan: kalau tiap $T_i$ membagi $T_{i+1}$, prioritas tetap memenuhi semua tenggat untuk semua $U\le1$. ¦ (Harmonic periods) Prove: if every $T_i$ divides $T_{i+1}$, fixed priorities meet all deadlines for every $U\le1$.
. Lihat tugas $n$ di $t=T_n$. Semua pembagiannya bulat, jadi permintaannya $\sum_j\frac{T_n}{T_j}C_j=UT_n\le T_n$: selesai tepat waktu. Tugas lain sama. ¦ Look at task $n$ at $t=T_n$. All divisions are exact, so the demand is $\sum_j\frac{T_n}{T_j}C_j=UT_n\le T_n$: done on time. The other tasks work the same.
. Karena itu perancang memilih 1, 2, 4, 8 ms, bukan 1, 3, 7, 10. Baris kedua di programnya contohnya. $\blacksquare$ ¦ This is why designers choose 1, 2, 4, 8 ms rather than 1, 3, 7, 10. The second row of the program is an example. $\blacksquare$
}
? Tugas dengan $C=2$, $T=10$ dan $C=3$, $T=15$. Bebannya? ¦ Tasks with $C=2$, $T=10$ and $C=3$, $T=15$. The load?
+ 40%
- 20%
- 50%
- 33%
^ $0.2+0.2$. ¦ $0.2+0.2$.
? Kapan waktu tanggap tugas prioritas rendah paling buruk? ¦ When is the response time of a low-priority task worst?
+ Waktu semua tugas yang lebih penting datang bersamaan dengannya ¦ When all more important tasks arrive together with it
- Waktu ia datang sendirian ¦ When it arrives alone
- Waktu bebannya paling kecil ¦ When the load is least
- Sesudah tugas yang paling jarang selesai ¦ After the rarest task finishes
^ Di situ $\lceil t/T_j\rceil$ tercapai untuk semua $j$ sekaligus. ¦ There $\lceil t/T_j\rceil$ is reached for all $j$ at once.
? Beban 90%, prioritas tetap, periode sembarang. Apa kesimpulannya? ¦ Load 90%, fixed priorities, arbitrary periods. What follows?
+ Belum tentu: hitung waktu tanggapnya ¦ Not decided: work out the response times
- Pasti aman ¦ Surely safe
- Pasti gagal ¦ Surely fails
- Aman kalau tugasnya lebih dari 10 ¦ Safe if there are more than 10 tasks
^ Batas 69% itu cukup, bukan perlu. ¦ The 69% limit is sufficient, not necessary.
? Kenapa EDF nggak selalu dipilih? ¦ Why is EDF not always chosen?
+ Waktu kelebihan beban, sulit menebak siapa yang terlambat ¦ When overloaded, it is hard to say who is late
- Beban maksimumnya lebih kecil ¦ Its maximum load is lower
- Ia butuh dua prosesor ¦ It needs two processors
- Ia cuma jalan untuk periode berlipat ¦ It only works for harmonic periods
^ Beban maksimumnya justru 100%. ¦ Its maximum load is in fact 100%.
? Dua tugas dengan $U_1=0.5$. Menurut batas hiperbolik, $U_2$ paling besar? ¦ Two tasks with $U_1=0.5$. By the hyperbolic bound, the largest $U_2$?
+ 0.333
- 0.5
- 0.328
- 0.414
^ $\frac2{1.5}-1$. ¦ $\frac2{1.5}-1$.
? Tugas terpanjang yang nggak bisa disela 3 ms. Apa akibatnya untuk tugas paling penting? ¦ The longest task that cannot be interrupted takes 3 ms. What does it do to the most important task?
+ Waktu tanggap terburuknya bertambah sampai 3 ms ¦ Its worst response time grows by up to 3 ms
- Nggak ada ¦ Nothing
- Periodenya bertambah 3 ms ¦ Its period grows by 3 ms
- Ia nggak pernah selesai ¦ It never finishes
^ Bagian yang mematikan interupsi harus pendek, di sistem mana pun. ¦ Sections that switch interrupts off must be short, in any system.
`),

lesson('st-semafor', 'st-sistem', 'Semaphore dan deadlock ¦ Semaphores and deadlock', 'Satu bilangan yang nggak pernah negatif, dan semua yang bisa dibuktikan darinya: saling mengecualikan, buffer terbatas, dan bebas macet. ¦ One number that never goes negative, and all that can be proved from it: mutual exclusion, bounded buffers and freedom from deadlock.', String.raw`
. [Kunci dari instruksi atomik](#/chips/lessons/al-kunci) menjaga satu bagian kode. Tapi sering masalahnya **menunggu sesuatu tersedia**: tempat kosong, data baru, satu dari tiga pencetak. Dijkstra membuat satu alat untuk semuanya di tahun 1960-an. ¦ [Locks from atomic instructions](#/chips/lessons/al-kunci) guard one section of code. But often the problem is **waiting for something to be available**: an empty slot, new data, one of three printers. Dijkstra made one tool for all of it in the 1960s.
# Satu invarian ¦ One invariant
. **Semaphore** adalah bilangan $s\ge0$ dengan dua operasi yang nggak bisa terpotong. ‹P(s)›: tunggu sampai $s>0$, lalu kurangi satu. ‹V(s)›: tambah satu. Dari definisi itu langsung ada ¦ A **semaphore** is a number $s\ge0$ with two operations that cannot be cut in half. ‹P(s)›: wait until $s>0$, then subtract one. ‹V(s)›: add one. Straight from the definition
= s=s_0+(\text{banyaknya V / number of V})-(\text{banyaknya P yang selesai / number of finished P})\ge0
{! (Saling mengecualikan) Kalau tiap utas menulis ‹P(s)›, bagian kritis, ‹V(s)›, dengan $s_0=k$, paling banyak $k$ utas ada di dalam. Selama yang di dalam pasti keluar, selalu ada yang bisa maju. ¦ (Mutual exclusion) If every thread writes ‹P(s)›, critical section, ‹V(s)›, with $s_0=k$, at most $k$ threads are inside. As long as those inside surely leave, someone can always proceed.
. **Asumsi:** nggak ada utas yang memanggil ‹V(s)› tanpa ‹P(s)› sebelumnya. ¦ **Assumption:** no thread calls ‹V(s)› without an earlier ‹P(s)›.
. Yang ada di dalam: utas yang sudah menyelesaikan P tapi belum V. Banyaknya $\#P-\#V=k-s$. Karena $s\ge0$, itu paling banyak $k$ ✓. ¦ Inside are the threads that finished P but not yet V. Their number is $\#P-\#V=k-s$. As $s\ge0$, that is at most $k$ ✓.
. Kalau ada yang menunggu di P, berarti $s=0$, jadi ada $k$ utas di dalam. Salah satunya keluar dan memanggil V, dan $s$ jadi 1. $\blacksquare$ ¦ If someone waits at P, then $s=0$, so $k$ threads are inside. One of them leaves and calls V, and $s$ becomes 1. $\blacksquare$
. **Batas berlakunya:** "ada yang bisa maju" bukan "semua akhirnya maju". Untuk yang kedua, antreannya harus adil, misalnya siapa datang dulu. ¦ **Where it stops:** "someone can proceed" is not "everyone does in the end". For that the queue must be fair, for example first come, first served.
}
. Sekarang buffer dengan $n$ tempat. **Produsen** mengisi, **konsumen** mengambil. Dua semaphore menghitung, satu mengunci: ¦ Now a buffer of $n$ slots. **Producers** fill it, **consumers** empty it. Two semaphores count, one locks:
| Produsen ¦ Producer | Konsumen ¦ Consumer | Semaphore
| ‹P(free)› | ‹P(items)› | $free_0=n$, $items_0=0$
| ‹P(lock)› | ‹P(lock)› | $lock_0=1$
| taruh ¦ put | ambil ¦ take |
| ‹V(lock)› | ‹V(lock)› |
| ‹V(items)› | ‹V(free)› |
{! (Buffer terbatas) Dengan urutan itu buffer nggak pernah lewat penuh, nggak pernah diambil waktu kosong, dan nggak pernah macet. ¦ (The bounded buffer) In that order the buffer never overflows, is never taken from when empty, and never locks up.
. **Asumsi:** paling sedikit satu produsen dan satu konsumen yang terus berputar, $n\ge1$. ¦ **Assumptions:** at least one producer and one consumer that keep looping, $n\ge1$.
. Misal $p$ produsen ada di antara ‹P(free)› dan ‹V(items)›, dan $c$ konsumen di antara ‹P(items)› dan ‹V(free)›. Tiap langkah menjaga ¦ Let $p$ producers be between ‹P(free)› and ‹V(items)›, and $c$ consumers between ‹P(items)› and ‹V(free)›. Every step keeps
= free+items+p+c=n
. Isi buffer $k$ berada di antara $items$ dan $items+p+c\le n$ ✓. Yang akan mengambil sudah menghitung barangnya sendiri lewat ‹P(items)›, jadi $k\ge1$ waktu itu ✓. ¦ The contents $k$ lie between $items$ and $items+p+c\le n$ ✓. Whoever is about to take has counted its item through ‹P(items)›, so $k\ge1$ then ✓.
. **Macet?** Yang memegang ‹lock› nggak menunggu apa pun, jadi ‹lock› selalu bebas lagi. Kalau semua macet, nggak ada yang di tengah: $p=c=0$, dan $free+items=n\ge1$. Salah satunya positif, jadi ada yang bisa lewat P pertamanya. $\blacksquare$ ¦ **Stuck?** Whoever holds ‹lock› waits for nothing, so ‹lock› always becomes free again. If all were stuck, nobody would be in the middle: $p=c=0$, and $free+items=n\ge1$. One of them is positive, so someone can pass its first P. $\blacksquare$
}
. Bukti itu memakai urutannya. Program berikut mencoba **semua** urutan jalannya dua produsen dan dua konsumen dengan dua tempat, satu per satu, dan menghitung keadaan yang macet dan yang melanggar aturan. ¦ That proof uses the order. The next program tries **every** order in which two producers and two consumers can run with two slots, one by one, and counts the states that are stuck and that break the rules.
$ struct/sem.py
> sem
. Menukar dua P saja sudah membuat empat keadaan macet. Menukar dua V nggak berbahaya. Menghapus kuncinya merusak isinya, walaupun hitungannya tetap benar. ¦ Merely swapping the two Ps creates four stuck states. Swapping the two Vs is harmless. Removing the lock spoils the contents, although the counting stays right.
{= $n=8$ tempat. Sekarang $free=2$, dua produsen ada di tengah, dan satu konsumen di tengah. Berapa $items$, dan di antara berapa isi buffernya? ¦ $n=8$ slots. Now $free=2$, two producers are in the middle, and one consumer is. What is $items$, and between which values are the contents?
. $items=8-2-2-1=3$. ¦ The invariant gives $items=8-2-2-1=3$.
. Tiap produsen di tengah mungkin sudah atau belum menaruh. Konsumennya mungkin sudah atau belum mengambil: 3 sampai 6 barang. ¦ Each producer in the middle may or may not have put its item yet. The consumer may or may not have taken: 3 to 6 items.
}
& st-penampung Berapa persen waktu konsumen sibuk terhadap ukuran buffer, kalau keduanya butuh waktu acak (eksponensial). Penggeser: kecepatan produsen dibanding konsumen. ¦ The percentage of time the consumer is busy against the size of the buffer, if both take random (exponential) times. Slider: the producer's speed relative to the consumer.
# Kapan bisa macet? ¦ When can it lock up?
. Lima filsuf duduk melingkar dengan lima garpu di antaranya. Tiap orang butuh dua garpu untuk makan. Kalau semua mengambil garpu kiri dulu, semua memegang satu dan menunggu selamanya. ¦ Five philosophers sit in a circle with five forks between them. Each needs two forks to eat. If all take the left fork first, all hold one and wait for ever.
{! (Urutkan kuncinya) Beri nomor semua kunci. Kalau tiap utas cuma meminta kunci yang nomornya **lebih besar** dari semua yang sudah ia pegang, macet nggak mungkin. ¦ (Order the locks) Number all locks. If every thread only asks for locks with a **higher** number than all it already holds, deadlock is impossible.
. **Asumsi:** utas yang punya semua kuncinya pasti selesai dan melepasnya. ¦ **Assumption:** a thread that has all its locks surely finishes and releases them.
. Misal macet: ada sekumpulan utas yang masing-masing menunggu kunci yang dipegang utas lain di kumpulan itu. Ambil kunci bernomor terbesar yang **dipegang** oleh kumpulan itu, dan pemegangnya $A$. ¦ Suppose there is a deadlock: a set of threads each waiting for a lock held by another in the set. Take the highest-numbered lock **held** in the set, and its holder $A$.
. $A$ menunggu kunci yang nomornya lebih besar lagi, dan kunci itu dipegang di dalam kumpulan. Bertentangan. $\blacksquare$ ¦ $A$ waits for a lock with a higher number still, and that lock is held inside the set. Contradiction. $\blacksquare$
. **Batas berlakunya:** kamu harus tahu semua kuncinya di muka. [Jaringan dalam chip](#/chips/lessons/sk-jaringan) memakai ide yang sama untuk salurannya. ¦ **Where it stops:** you must know all locks in advance. [Networks on a chip](#/chips/lessons/sk-jaringan) use the same idea for their channels.
}
. Untuk filsuf: ambil garpu bernomor kecil dulu. Cuma orang terakhir yang berubah, dan di tabel deadlocknya hilang. ¦ For the philosophers: take the lower-numbered fork first. Only the last one changes, and in the table the deadlock is gone.
{! (Cukup banyak) Utas $1..p$ masing-masing butuh paling banyak $m_i$ satuan yang serupa, diminta satu per satu. Macet mustahil **tepat kalau** ada paling sedikit $\sum(m_i-1)+1$ satuan. ¦ (Enough to go round) Threads $1..p$ each need at most $m_i$ identical units, asked for one at a time. Deadlock is impossible **exactly when** there are at least $\sum(m_i-1)+1$ units.
. **Asumsi:** tiap utas melepas semuanya sesudah mendapat $m_i$, dan $m_i\ge1$. ¦ **Assumptions:** each thread releases all once it has $m_i$, and $m_i\ge1$.
. Waktu macet, nggak ada satuan bebas dan tiap utas yang menunggu memegang paling banyak $m_i-1$. Jadi totalnya paling banyak $\sum(m_i-1)$. Dengan satu lebih banyak, mustahil ✓. ¦ In a deadlock no unit is free and each waiting thread holds at most $m_i-1$. So the total is at most $\sum(m_i-1)$. With one more, impossible ✓.
. Kalau ada $\sum(m_i-1)$ atau kurang, bagikan sampai habis tanpa ada yang mencapai $m_i$: semua yang belum selesai menunggu. $\blacksquare$ ¦ With $\sum(m_i-1)$ or fewer, hand them all out without anyone reaching $m_i$: all unfinished threads wait. $\blacksquare$
}
{= Lima program, masing-masing butuh paling banyak 3 dari sejumlah buffer DMA. Berapa buffer supaya nggak pernah macet? ¦ Five programs, each needing at most 3 of a number of DMA buffers. How many buffers so that they never lock up?
. $5\cdot2+1=11$. Memberi semua orang jatah penuh butuh 15. ¦ $5\cdot2+1=11$. Giving everyone the full share would take 15.
. Dua filsuf dengan dua garpu: $2\cdot1+1=3$. Satu garpu tambahan di tengah meja menghapus macetnya, kalau garpunya boleh dipakai siapa saja. ¦ Two philosophers with two forks: $2\cdot1+1=3$. One extra fork in the middle removes the deadlock, if anyone may use any fork.
}
# Tantangan ¦ Challenges
{ (Telusuri macetnya) Kalau kedua P ditukar, tulis urutan kejadian terpendek yang membuat buffer dengan dua tempat macet total. Kenapa ada persis **empat** keadaan macet? ¦ (Trace the deadlock) With the two Ps swapped, write the shortest sequence of events that locks up the buffer of two slots completely. Why are there exactly **four** stuck states?
. Di awal buffernya kosong. Konsumen mengambil ‹lock›, lalu menunggu ‹items›. Produsen menunggu ‹lock›. Satu langkah, dan semuanya diam. ¦ At the start the buffer is empty. A consumer takes ‹lock› and waits for ‹items›. Producers wait for ‹lock›. One step, and all is still.
. Empat keadaan: yang memegang ‹lock› adalah konsumen 1 atau 2 dengan buffer kosong, atau produsen 1 atau 2 dengan buffer penuh. $\blacksquare$ ¦ The four states: the holder of ‹lock› is consumer 1 or 2 with an empty buffer, or producer 1 or 2 with a full one. $\blacksquare$
}
{ (Menghitung keadaan) Tiap filsuf ada di salah satu dari lima langkah: tanpa garpu, satu garpu (yang pertama), dua garpu (dua langkah), dan satu garpu (yang kedua). Tunjukkan bahwa banyaknya keadaan yang sah untuk $n$ orang memenuhi $x_n=3x_{n-1}+x_{n-2}$. Berapa kali lipat per orang? ¦ (Counting states) Each philosopher is at one of five steps: no fork, one fork (the first), two forks (two steps), and one fork (the second). Show that the number of legal states for $n$ people obeys $x_n=3x_{n-1}+x_{n-2}$. By what factor does it grow per person?
. Yang dilarang cuma: orang $i$ memegang garpu kanannya sementara orang $i+1$ memegang garpu kirinya, yang adalah garpu yang sama. Matriks $A$ berukuran $5\times5$ berisi 1 kecuali di sana, jadi $A=\mathbf1\mathbf1^T-uv^T$ dengan $u$ penanda "memegang kanan" (3 langkah) dan $v$ "memegang kiri" (3 langkah). ¦ The only thing forbidden: person $i$ holds their right fork while person $i+1$ holds their left, which is the same fork. The $5\times5$ matrix $A$ is 1 except there, so $A=\mathbf1\mathbf1^T-uv^T$ with $u$ marking "holds right" (3 steps) and $v$ "holds left" (3 steps).
. Melingkar: $x_n=\text{tr}A^n$. Rank $A$ dua, jejaknya $5-u\cdot v=5-2=3$, dan $\text{tr}A^2=25-2\cdot3\cdot3+2^2=11$. Jadi hasil kali kedua nilai eigennya $\frac{3^2-11}2=-1$, dan $\lambda^2=3\lambda+1$ ✓. ¦ Around the circle $x_n=\text{tr}A^n$. $A$ has rank two, its trace is $5-u\cdot v=5-2=3$, and $\text{tr}A^2=25-2\cdot3\cdot3+2^2=11$. So its two eigenvalues multiply to $\frac{3^2-11}2=-1$, and $\lambda^2=3\lambda+1$ ✓.
. $11,36,119,393,1298$: persis tabelnya untuk "nomor kecil dulu". Per orang $\frac{3+\sqrt{13}}2=3.30$ kali. Sepuluh orang sudah 154 ribu. Karena itu mencoba semua keadaan cepat jadi mustahil, dan bukti lebih berharga. $\blacksquare$ ¦ $11,36,119,393,1298$: exactly the table for "lower number first". Per person a factor $\frac{3+\sqrt{13}}2=3.30$. Ten people already give 154 thousand. This is why trying all states soon becomes hopeless, and proofs are worth more. $\blacksquare$
}
{ (Pembaca dan penulis) Pembaca boleh bersama-sama sampai $n$ orang, penulis harus sendirian. Ide: semaphore $s_0=n$. Pembaca mengambil 1, penulis mengambil semua $n$ satu per satu. Di mana macetnya, dan apa obatnya? ¦ (Readers and writers) Readers may share, up to $n$ at once; a writer must be alone. The idea: a semaphore $s_0=n$. A reader takes 1, a writer takes all $n$, one by one. Where does it lock up, and what cures it?
. Dua penulis masing-masing sudah mengambil sebagian, dan $s=0$. Keduanya menunggu selamanya. Menurut teorema tadi dibutuhkan $2(n-1)+1$, lebih dari $n$ kalau $n\ge2$. ¦ Two writers have each taken some, and $s=0$. Both wait for ever. By the theorem above it would take $2(n-1)+1$, more than $n$ if $n\ge2$.
. Obatnya: penulis mengambil sebuah kunci dulu sebelum mulai mengumpulkan. Sekarang cuma satu orang yang butuh lebih dari 1: syaratnya $(n-1)+0+\dots+0+1=n$ ✓. $\blacksquare$ ¦ The cure: a writer first takes a lock before it starts collecting. Now only one person needs more than 1: the condition is $(n-1)+0+\dots+0+1=n$ ✓. $\blacksquare$
}
? Semaphore mulai dari 3. Sudah ada 9 P yang selesai dan 7 V. Nilainya sekarang? ¦ A semaphore starts at 3. So far 9 Ps have finished and 7 Vs were called. Its value now?
+ 1
- 5
- 2
- 3
^ $3+7-9$. ¦ $3+7-9$.
? Kenapa produsen harus memanggil ‹P(free)› sebelum ‹P(lock)›? ¦ Why must a producer call ‹P(free)› before ‹P(lock)›?
+ Supaya ia nggak tidur sambil memegang kunci yang dibutuhkan konsumen ¦ So that it does not sleep holding the lock a consumer needs
- Supaya hitungannya nggak negatif ¦ So that the count does not go negative
- Supaya produsen selalu lebih dulu ¦ So that producers always go first
- Urutannya nggak penting ¦ The order does not matter
^ Dengan urutan terbalik programnya menemukan empat keadaan macet. ¦ In the other order the program finds four stuck states.
? Apa yang rusak kalau ‹lock› dihapus tapi ‹free› dan ‹items› tetap ada? ¦ What breaks if ‹lock› is removed but ‹free› and ‹items› stay?
+ Dua utas bisa mengubah isi buffer bersamaan ¦ Two threads can change the buffer at once
- Buffernya bisa lewat penuh ¦ The buffer can overflow
- Buffernya macet ¦ The buffer locks up
- Nggak ada ¦ Nothing
^ Hitungannya benar, isinya nggak. ¦ The counts are right, the contents are not.
? Semua utas mengambil kunci menurut nomor yang naik. Kenapa nggak bisa macet? ¦ All threads take locks in increasing order. Why can they not deadlock?
+ Pemegang kunci bernomor terbesar nggak bisa menunggu siapa pun di lingkaran itu ¦ The holder of the highest-numbered lock cannot wait for anyone in the circle
- Kuncinya cuma satu ¦ There is only one lock
- Utasnya jalan bergiliran ¦ Threads take turns running
- Kunci lama dilepas otomatis ¦ Old locks are released by themselves
^ Lingkaran menunggu butuh paling sedikit satu langkah turun. ¦ A circle of waiting needs at least one step down.
? Empat utas masing-masing butuh paling banyak 5 satuan. Berapa satuan supaya pasti nggak macet? ¦ Four threads each need at most 5 units. How many units surely avoid deadlock?
+ 17
- 20
- 16
- 5
^ $4\cdot4+1$. ¦ $4\cdot4+1$.
? Semaphore dengan $s_0=1$ dipakai sebagai kunci, tapi satu utas memanggil ‹V› tanpa ‹P›. Akibatnya? ¦ A semaphore with $s_0=1$ serves as a lock, but one thread calls ‹V› without ‹P›. The result?
+ Dua utas bisa masuk bersamaan sejak itu ¦ Two threads can be inside at once from then on
- Kuncinya terkunci selamanya ¦ The lock is shut for ever
- Nggak ada, karena nilainya paling banyak 1 ¦ Nothing, since the value is at most 1
- Utas itu tertidur ¦ That thread falls asleep
^ Buktinya memakai asumsi bahwa tiap V punya P. ¦ The proof assumed that every V has its P.
`),

lesson('st-paralel', 'st-sistem', 'Kerja, rentang, dan jaringan pengurut ¦ Work, span and sorting networks', 'Seberapa cepat seribu prosesor bisa menjumlah, dan jaringan yang mengurutkan tanpa pernah melihat hasilnya. ¦ How fast a thousand processors can add, and networks that sort without ever looking at the result.', String.raw`
. [Hukum Amdahl](#/chips/lessons/al-besi) membagi program jadi bagian yang bisa dan nggak bisa dibagi. Kenyataannya lebih halus: **ketergantungan** antar langkah yang menentukan. Dua bilangan cukup untuk menggambarkannya. ¦ [Amdahl's law](#/chips/lessons/al-besi) splits a program into a part that can be divided and one that cannot. Reality is finer: the **dependences** between steps decide. Two numbers are enough to describe them.
# Kerja dan rentang ¦ Work and span
. **Kerja** $W$: banyaknya operasi seluruhnya. **Rentang** $L$: rantai ketergantungan terpanjang. Dengan $p$ prosesor, waktunya paling sedikit $\max(\frac Wp,L)$, dan [jadwal serakah](#/chips/lessons/al-acak) mana pun paling lama $\frac Wp+\left(1-\frac1p\right)L$. ¦ **Work** $W$: the number of operations in all. **Span** $L$: the longest chain of dependences. With $p$ processors the time is at least $\max(\frac Wp,L)$, and any [greedy schedule](#/chips/lessons/al-acak) takes at most $\frac Wp+\left(1-\frac1p\right)L$.
{! (Menjumlah) Menjumlah $n$ bilangan dengan operasi dua masukan butuh paling sedikit $\lceil\log_2n\rceil$ langkah, berapa pun prosesornya. Dengan $p$ prosesor cukup $\left\lceil\frac np\right\rceil-1+\lceil\log_2p\rceil$ langkah. ¦ (Adding up) Adding $n$ numbers with two-input operations takes at least $\lceil\log_2n\rceil$ steps, whatever the number of processors. With $p$ processors $\left\lceil\frac np\right\rceil-1+\lceil\log_2p\rceil$ steps are enough.
. **Asumsi:** tiap penjumlahan satu langkah, mengirim hasil gratis, dan penjumlahan asosiatif. ¦ **Assumptions:** each addition takes one step, sending results is free, and addition is associative.
. **Batas bawah.** Sesudah $t$ langkah, sebuah hasil bergantung pada paling banyak $2^t$ masukan: tiap langkah menggabungkan dua hasil. Jawabannya bergantung pada semua $n$, jadi $2^t\ge n$ ✓. ¦ **Lower bound.** After $t$ steps a result depends on at most $2^t$ inputs: each step joins two results. The answer depends on all $n$, so $2^t\ge n$ ✓.
. **Caranya.** Bagi jadi $p$ bagian yang panjangnya paling banyak $\lceil\frac np\rceil$. Masing-masing dijumlah berurutan, lalu $p$ hasilnya digabung dalam pohon. $\blacksquare$ ¦ **The method.** Split into $p$ parts of length at most $\lceil\frac np\rceil$. Each is added in sequence, then the $p$ results are joined in a tree. $\blacksquare$
. **Batas berlakunya:** bilangan titik mengambang nggak asosiatif, jadi hasilnya bisa sedikit berbeda dari penjumlahan berurutan. Dan mengirim hasil sering lebih mahal dari menjumlah. ¦ **Where it stops:** floating-point addition is not associative, so the result can differ a little from adding in sequence. And sending results often costs more than adding.
}
{= Sejuta ($2^{20}$) bilangan, 1024 prosesor. Percepatannya? Dan dengan 65 536 prosesor? ¦ A million ($2^{20}$) numbers, 1024 processors. The speed-up? And with 65,536 processors?
. $1024-1+10=1033$ langkah, lawan $2^{20}-1$ sendirian: 1015 kali. Efisiensi 99%. ¦ $1024-1+10=1033$ steps, against $2^{20}-1$ alone: 1015 times. The efficiency is 99%.
. $16-1+16=31$ langkah: 33 825 kali, efisiensi 52%. Dan dengan prosesor tak terbatas tetap 20 langkah. ¦ $16-1+16=31$ steps: 33,825 times, an efficiency of 52%. And with unlimited processors it is still 20 steps.
}
& st-jumlah $\log_2$ percepatan untuk menjumlah $n$ bilangan terhadap $\log_2$ banyaknya prosesor. Penggeser: $\log_2n$. ¦ $\log_2$ of the speed-up in adding $n$ numbers against $\log_2$ of the number of processors. Slider: $\log_2n$.
# Mengurutkan tanpa melihat ¦ Sorting without looking
. Quicksort memutuskan langkah berikutnya dari hasil sebelumnya. Perangkat keras dan [vektor](#/chips/lessons/al-vektor) lebih suka rencana yang tetap. **Jaringan pengurut** cuma punya satu jenis komponen, **pembanding**, yang menaruh yang kecil di kabel atas dan yang besar di kabel bawah. Kabel mana yang dibandingkan sudah pasti dari awal. ¦ Quicksort picks its next step from earlier results. Hardware and [vectors](#/chips/lessons/al-vektor) prefer a fixed plan. A **sorting network** has just one kind of part, the **comparator**, which puts the smaller value on the upper wire and the larger on the lower. Which wires are compared is fixed in advance.
{! (Prinsip nol-satu) Kalau sebuah jaringan mengurutkan semua $2^n$ masukan yang cuma berisi 0 dan 1, ia mengurutkan **semua** masukan. ¦ (The zero-one principle) If a network sorts all $2^n$ inputs made of only 0 and 1, it sorts **every** input.
. **Asumsi:** jaringannya cuma berisi pembanding, dengan susunan yang nggak bergantung pada data. ¦ **Assumption:** the network contains only comparators, in an arrangement that does not depend on the data.
. Ambil fungsi naik $\phi$ apa pun. Karena $\min(\phi(x),\phi(y))=\phi(\min(x,y))$ dan begitu juga untuk max, memasukkan $\phi(x_i)$ alih-alih $x_i$ mengubah tiap kabel di dalam jaringan dari $v$ jadi $\phi(v)$. ¦ Take any increasing function $\phi$. Since $\min(\phi(x),\phi(y))=\phi(\min(x,y))$ and likewise for max, feeding in $\phi(x_i)$ instead of $x_i$ turns every wire in the network from $v$ into $\phi(v)$.
. Misal suatu masukan nggak terurut: di keluaran ada $u$ sebelum $v$ padahal $u>v$. Pilih $\phi(x)=1$ kalau $x\ge u$ dan 0 kalau nggak. Maka masukan 0 dan 1 itu keluar dengan 1 sebelum 0. Bertentangan. $\blacksquare$ ¦ Suppose some input is not sorted: the output has $u$ before $v$ although $u>v$. Choose $\phi(x)=1$ if $x\ge u$ and 0 otherwise. Then this input of 0s and 1s comes out with a 1 before a 0. Contradiction. $\blacksquare$
. **Batas berlakunya:** program yang bercabang menurut data nggak tercakup. ¦ **Where it stops:** programs that branch on the data are not covered.
}
. Untuk 16 kabel itu berarti 65 536 percobaan, bukan $16!=2.1\cdot10^{13}$. Program ini bahkan mencobanya sekaligus, dengan 65 536 kasus di dalam satu bilangan panjang per kabel. ¦ For 16 wires this means 65,536 trials rather than $16!=2.1\cdot10^{13}$. This program even tries them all at once, with 65,536 cases inside one long number per wire.
$ struct/sorter.py
> sorter
{! (Penggabungan ganjil-genap, Batcher 1968) Dua daftar terurut sepanjang $\frac n2$, $n=2^k$, disatukan begini: gabungkan semua yang di posisi genap, gabungkan semua yang di posisi ganjil (keduanya dengan cara yang sama), lalu bandingkan tiap pasangan $(1,2),(3,4),\dots$. Hasilnya terurut. ¦ (Odd-even merging, Batcher 1968) Two sorted lists of length $\frac n2$, $n=2^k$, are joined like this: merge all in even positions, merge all in odd positions (both the same way), then compare each pair $(1,2),(3,4),\dots$. The result is sorted.
. **Asumsi:** posisi dihitung dari 0. Menurut prinsip nol-satu cukup diperiksa untuk 0 dan 1. ¦ **Assumption:** positions count from 0. By the zero-one principle it is enough to check 0s and 1s.
. Misal daftar pertama punya $a$ nol dan yang kedua $b$ nol. Posisi genap berisi $\lceil\frac a2\rceil+\lceil\frac b2\rceil$ nol, posisi ganjil $\lfloor\frac a2\rfloor+\lfloor\frac b2\rfloor$. Selisihnya 0, 1, atau 2. ¦ Let the first list have $a$ zeros and the second $b$. The even positions hold $\lceil\frac a2\rceil+\lceil\frac b2\rceil$ zeros, the odd ones $\lfloor\frac a2\rfloor+\lfloor\frac b2\rfloor$. The difference is 0, 1 or 2.
. Sesudah keduanya terurut dan dijalin lagi: selisih 0 atau 1 sudah terurut. Selisih 2 memberi satu pasangan terbalik $1,0$, di posisi ganjil lalu genap berikutnya. Persis pasangan yang dibandingkan di langkah terakhir. $\blacksquare$ ¦ After both are sorted and interleaved again: a difference of 0 or 1 is already sorted. A difference of 2 leaves one reversed pair $1,0$, at an odd position and the next even one. Exactly a pair compared in the last step. $\blacksquare$
. **Akibatnya:** menggabung butuh $\log_2n$ putaran, jadi mengurutkan butuh $1+2+\dots+\log_2n=\frac{\log_2n(\log_2n+1)}2$ putaran: 10 untuk 16 kabel ✓. ¦ **Consequence:** merging takes $\log_2n$ rounds, so sorting takes $1+2+\dots+\log_2n=\frac{\log_2n(\log_2n+1)}2$ rounds: 10 for 16 wires ✓.
}
{= Berapa pembanding paling sedikit untuk 16 kabel, dan seberapa jauh Batcher dari situ? ¦ At least how many comparators do 16 wires need, and how far is Batcher from that?
. Tiap pembanding punya dua hasil, dan jaringannya harus membedakan $16!$ urutan: $2^c\ge16!$, jadi $c\ge\lceil44.25\rceil=45$. ¦ Each comparator has two outcomes, and the network must tell $16!$ orders apart: $2^c\ge16!$, so $c\ge\lceil44.25\rceil=45$.
. Batcher memakai 63, dan programnya menunjukkan bahwa nggak satu pun boleh dibuang. Tapi susunan **lain** dengan 60 pembanding sudah dikenal sejak 1969. ¦ Batcher uses 63, and the program shows that none can be left out. But a **different** arrangement with 60 comparators has been known since 1969.
}
# Tantangan ¦ Challenges
{ (Menjaga efisiensi) Menjumlah $n$ bilangan dengan $p$ prosesor. Seberapa cepat $n$ harus tumbuh supaya efisiensinya tetap $E$ waktu $p$ bertambah? ¦ (Keeping efficiency) Adding $n$ numbers with $p$ processors. How fast must $n$ grow to keep the efficiency at $E$ as $p$ increases?
. $E\approx\frac n{p\left(\frac np+\log_2p\right)}=\frac1{1+\frac{p\log_2p}n}$. Tetap kalau $n=\frac E{1-E}\,p\log_2p$. ¦ $E\approx\frac n{p\left(\frac np+\log_2p\right)}=\frac1{1+\frac{p\log_2p}n}$. It is constant if $n=\frac E{1-E}\,p\log_2p$.
. Untuk 80% di 1024 prosesor: $4\cdot10240=40960$ bilangan. Untuk 65 536 prosesor: 4.2 juta. Mesin besar butuh soal besar. $\blacksquare$ ¦ For 80% on 1024 processors: $4\cdot10240=40960$ numbers. For 65,536 processors: 4.2 million. Large machines need large problems. $\blacksquare$
}
{ (Banyaknya pembanding) Buktikan bahwa jaringan Batcher untuk $n=2^k$ punya $\left(k^2-k+4\right)2^{k-2}-1$ pembanding. ¦ (Counting comparators) Prove that Batcher's network for $n=2^k$ has $\left(k^2-k+4\right)2^{k-2}-1$ comparators.
. Menggabung: $M_k=2M_{k-1}+2^{k-1}-1$ dengan $M_1=1$. Solusinya $M_k=(k-1)2^{k-1}+1$: ruas kanan $(k-2)2^{k-1}+2+2^{k-1}-1$ ✓. ¦ Merging: $M_k=2M_{k-1}+2^{k-1}-1$ with $M_1=1$. The solution is $M_k=(k-1)2^{k-1}+1$: the right side is $(k-2)2^{k-1}+2+2^{k-1}-1$ ✓.
. Mengurutkan: $S_k=2S_{k-1}+M_k$. Masukkan rumusnya: $\left((k-1)(k-2)+4\right)2^{k-2}-2+(k-1)2^{k-1}+1=\left(k^2-k+4\right)2^{k-2}-1$ ✓, dan $S_1=1$ ✓. ¦ Sorting: $S_k=2S_{k-1}+M_k$. Insert the formula: $\left((k-1)(k-2)+4\right)2^{k-2}-2+(k-1)2^{k-1}+1=\left(k^2-k+4\right)2^{k-2}-1$ ✓, and $S_1=1$ ✓.
. $k=4$: $16\cdot4-1=63$ ✓. $\blacksquare$ ¦ For $k=4$: $16\cdot4-1=63$ ✓. $\blacksquare$
}
{ (Terlalu dekat) Jaringan yang cuma membandingkan kabel **bertetangga** butuh paling sedikit $\frac{n(n-1)}2$ pembanding. Buktikan. ¦ (Too close) A network that only compares **neighbouring** wires needs at least $\frac{n(n-1)}2$ comparators. Prove it.
. Hitung **pasangan terbalik**: pasangan kabel dengan yang besar di atas. Menukar dua tetangga mengubah posisi relatif pasangan itu saja, jadi menghapus paling banyak satu. ¦ Count **inversions**: pairs of wires with the larger one on top. Swapping two neighbours changes only the relative order of that pair, so it removes at most one.
. Masukan yang terbalik seluruhnya punya $\frac{n(n-1)}2$ pasangan terbalik, dan hasil akhirnya nol. Untuk 16 kabel: 120, hampir dua kali Batcher. Kabel yang panjang itulah yang membuat jaringan cepat. $\blacksquare$ ¦ A fully reversed input has $\frac{n(n-1)}2$ inversions, and the final result none. For 16 wires: 120, nearly twice Batcher. It is the long wires that make a network fast. $\blacksquare$
}
? $W=1000$, $L=50$. Percepatan terbesar yang mungkin, dengan prosesor sebanyak apa pun? ¦ $W=1000$, $L=50$. The largest possible speed-up, with any number of processors?
+ 20
- 50
- 1000
- 950
^ $\frac WL$. ¦ $\frac WL$.
? Menjumlah 500 bilangan butuh paling sedikit berapa langkah? ¦ Adding 500 numbers takes at least how many steps?
+ 9
- 8
- 250
- 499
^ $2^8=256<500\le512$. ¦ $2^8=256<500\le512$.
? Berapa masukan yang cukup untuk memeriksa jaringan pengurut 10 kabel? ¦ How many inputs suffice to check a sorting network of 10 wires?
+ 1024
- 3 628 800
- 100
- 45
^ Semua deretan 0 dan 1. ¦ All sequences of 0s and 1s.
? Kenapa prinsip nol-satu nggak berlaku untuk quicksort? ¦ Why does the zero-one principle not apply to quicksort?
+ Langkahnya bergantung pada datanya ¦ Its steps depend on the data
- Quicksort nggak memakai perbandingan ¦ Quicksort does not compare
- Quicksort terlalu cepat ¦ Quicksort is too fast
- Nol dan satu nggak bisa diurutkan ¦ Zeros and ones cannot be sorted
^ Buktinya butuh susunan pembanding yang sama untuk tiap masukan. ¦ The proof needs the same arrangement of comparators for every input.
? Berapa putaran jaringan Batcher untuk 256 kabel? ¦ How many rounds does Batcher's network take for 256 wires?
+ 36
- 8
- 64
- 28
^ $\frac{8\cdot9}2$. ¦ $\frac{8\cdot9}2$.
? Kenapa hasil penjumlahan paralel bilangan titik mengambang bisa berbeda dari yang berurutan? ¦ Why can a parallel sum of floating-point numbers differ from a sequential one?
+ Pembulatannya bergantung pada urutan penjumlahan ¦ Rounding depends on the order of the additions
- Prosesornya memakai format yang berbeda ¦ The processors use different formats
- Ada bilangan yang terlewat ¦ Some numbers are skipped
- Pohonnya nggak lengkap ¦ The tree is incomplete
^ Penjumlahannya nggak asosiatif. ¦ The addition is not associative.
`),
];
