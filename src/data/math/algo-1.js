// Algorithms, part 1: arrays that grow, sorting without comparing, hashing, balanced trees, heaps. Notation: ../notation.js; programs in dsp/.
import { lesson } from '../notation.js';

export const ALGO_DATA = [
lesson('ag-larik', 'ag-data', 'Larik yang tumbuh ¦ Arrays that grow', 'Biaya rata-rata yang dijamin, bukan diharapkan: metode potensial, faktor tumbuh yang baik, dan kapan memori boleh dikembalikan. ¦ An average cost that is guaranteed, not hoped for: the potential method, a good growth factor, and when memory may be given back.', String.raw`
. Kamu dari ilmu komputer, jadi sepuluh materi ini ringkas: tiap alat dengan **buktinya**, lalu satu tempat di perancangan chip di mana alat itu dipakai. Kita mulai dari yang paling sering kamu pakai tanpa sadar. ¦ You come from computer science, so these ten lessons are brief: each tool with its **proof**, then one place in chip design where it is used. We start with the one you use most often without noticing.
| Butuhnya ¦ What you need | Pakai ¦ Use | Biaya ¦ Cost
| ambil yang ke-$i$, tambah di ujung ¦ take the $i$-th, add at the end | larik yang tumbuh ¦ a growing array | $O(1)$, rata-rata terjamin untuk menambah ¦ $O(1)$, a guaranteed average for adding
| ada atau nggak? ¦ is it there? | [hash](#/math/lessons/ag-hash) | $O(1)$, harapan ¦ $O(1)$, expected
| yang terdekat, urutan, rentang ¦ nearest, order, ranges | [pohon seimbang](#/math/lessons/ag-avl) ¦ [balanced tree](#/math/lessons/ag-avl) | $O(\log n)$
| yang terkecil saja, berulang kali ¦ only the smallest, again and again | [heap](#/math/lessons/ag-tumpuk) | $O(\log n)$
# Potensial ¦ Potential
. Larik yang penuh pindah ke blok yang $g$ kali lebih besar. Satu langkah bisa menyalin sejuta data. Tapi kenapa itu nggak apa-apa? Karena langkah mahal cuma datang sesudah banyak langkah murah. **Metode potensial** membuatnya jadi hitungan: simpan "tabungan" $\Phi\ge0$, dan hitung biaya + perubahan tabungan. ¦ A full array moves to a block $g$ times as large. One step may copy a million items. Why is that all right? Because an expensive step only comes after many cheap ones. The **potential method** turns this into arithmetic: keep "savings" $\Phi\ge0$, and count cost + change of savings.
{! (Tumbuh dengan faktor $g$) Mulai dari kosong, $n$ kali menambah di ujung menyalin kurang dari $\frac g{g-1}n$ data (dengan kapasitas yang dibulatkan ke atas ke bilangan bulat). ¦ (Growing by a factor $g$) Starting empty, adding $n$ items at the end copies fewer than $\frac g{g-1}n$ items (with capacities rounded up to integers).
. **Asumsi:** $g>1$ tetap, kapasitas baru paling sedikit $g$ kali yang lama, dan satu salinan berharga 1. ¦ **Assumptions:** $g>1$ is fixed, a new capacity is at least $g$ times the old, and one copy costs 1.
. Sesudah pindah dari kapasitas $m$, larik berisi $m$ data di blok $\ge gm$. Sampai pindah berikutnya ada paling sedikit $(g-1)m$ penambahan. ¦ After moving out of capacity $m$, the array holds $m$ items in a block of $\ge gm$. Until the next move there are at least $(g-1)m$ additions.
. Pilih $\Phi=\frac{g}{g-1}\left(\text{isi}-\frac{\text{kapasitas}}g\right)$, atau 0 kalau itu negatif. Tepat sebelum pindah isinya $=$ kapasitas $=M$: $\Phi=\frac g{g-1}\cdot\frac{g-1}gM=M$, cukup untuk membayar $M$ salinan. Sesudahnya $\Phi=0$. ¦ Choose $\Phi=\frac{g}{g-1}\left(\text{size}-\frac{\text{capacity}}g\right)$, or 0 if that is negative. Just before a move size $=$ capacity $=M$: $\Phi=\frac g{g-1}\cdot\frac{g-1}gM=M$, enough to pay for $M$ copies. Afterwards $\Phi=0$.
. Tiap penambahan menaikkan $\Phi$ paling banyak $\frac g{g-1}$. Jadi salinan seluruhnya $\le\frac g{g-1}n-\Phi_{akhir}$. $\blacksquare$ ¦ Each addition raises $\Phi$ by at most $\frac g{g-1}$. So all copies together are $\le\frac g{g-1}n-\Phi_{end}$. $\blacksquare$
. **Batas berlakunya:** ini jaminan untuk **jumlahnya**. Satu langkah tetap bisa lama, jadi di [sistem dengan tenggat](#/chips/lessons/st-jadwal) orang memakai buffer berukuran tetap. ¦ **Where it stops:** this guarantees the **total**. A single step can still be slow, so [systems with deadlines](#/chips/lessons/st-jadwal) use buffers of fixed size.
}
$ larik.py
> larik
. Faktor kecil hemat memori dan boros salinan. Menambah seribu tempat **tetap** tiap kali memberi 500 salinan per data untuk sejuta data, dan terus naik. ¦ A small factor saves memory and wastes copies. Adding a **fixed** thousand places each time gives 500 copies per item for a million items, and it keeps rising.
{= Untuk $g=1.5$ dan $g=2$: berapa batas salinan per data, dan berapa memori kosong terburuk sesudah pindah? ¦ For $g=1.5$ and $g=2$: what is the bound on copies per item, and the worst share of empty memory after a move?
. $\frac{1.5}{0.5}=3$ dan $\frac21=2$ salinan. Yang kosong $1-\frac1g$: 33% dan 50%. ¦ $\frac{1.5}{0.5}=3$ and $\frac21=2$ copies. Empty is $1-\frac1g$: 33% and 50%.
. Program mengukur 2.10 dan 1.05, di bawah batasnya, karena sejuta berhenti di antara dua perpindahan. ¦ The program measures 2.10 and 1.05, below the bounds, since a million stops between two moves.
}
& ag-salin Salinan per data terhadap $\log_2n$. Penggeser: faktor $g$. Garis putus-putus: batasnya. ¦ Copies per item against $\log_2n$. Slider: the factor $g$. Dashed: the bound.
# Mengembalikan memori ¦ Giving memory back
{! (Kecilkan di seperempat) Gandakan waktu penuh, dan belah dua waktu isinya **seperempat**. Maka deretan $n$ penambahan dan penghapusan mana pun menyalin $O(n)$ data. ¦ (Shrink at a quarter) Double when full, and halve when a **quarter** is used. Then any sequence of $n$ additions and removals copies $O(n)$ items.
. **Asumsi:** mulai dari kosong. ¦ **Assumption:** starting empty.
. Tepat sesudah pindah ke kapasitas $c$, ke arah mana pun, isinya $\frac c2$. Pindah berikutnya terjadi di isi $c$ atau $\frac c4$. Jadi di antaranya ada paling sedikit $\frac c4$ langkah. ¦ Right after moving to capacity $c$, in either direction, the size is $\frac c2$. The next move happens at size $c$ or $\frac c4$. So at least $\frac c4$ steps lie in between.
. Pindah berikutnya menyalin paling banyak $c$ data: paling banyak 4 per langkah di antaranya. $\blacksquare$ ¦ The next move copies at most $c$ items: at most 4 per step in between. $\blacksquare$
. **Batas berlakunya:** kalau dikecilkan sudah di **setengah**, sesudah pindah nggak ada jarak sama sekali. Di programnya seribu langkah menyalin empat juta data. ¦ **Where it stops:** shrinking already at a **half** leaves no distance at all after a move. In the program a thousand steps copy four million items.
}
{= Larik dengan kapasitas 4096 berisi 1500, dengan aturan seperempat. Berapa langkah paling sedikit sampai pindah berikutnya? ¦ An array of capacity 4096 holds 1500 items, with the quarter rule. At least how many steps until the next move?
. Ke bawah: sampai 1024, itu 476 penghapusan. Ke atas: 2596 penambahan. Jadi 476. ¦ Down: to 1024, which is 476 removals. Up: 2596 additions. So 476.
}
# Tantangan ¦ Challenges
{ (Penghitung biner) Sebuah penghitung biner naik dari 0 sampai $n$. Buktikan bahwa jumlah bit yang berganti kurang dari $2n$, dengan potensial. Apa artinya untuk [daya](#/electronics/lessons/ic-daya)? ¦ (A binary counter) A binary counter runs from 0 to $n$. Prove that fewer than $2n$ bits change in all, with a potential. What does it mean for [power](#/electronics/lessons/ic-daya)?
. $\Phi$ = banyaknya angka 1. Satu langkah mengubah $k$ angka 1 di ujung jadi 0 dan satu 0 jadi 1: biaya $k+1$, perubahan $\Phi$ sebesar $1-k$. Jumlahnya selalu 2. ¦ $\Phi$ = the number of ones. One step turns $k$ trailing ones into 0 and one 0 into 1: cost $k+1$, change of $\Phi$ is $1-k$. The sum is always 2.
. Jadi totalnya $2n-\Phi_{akhir}<2n$. Penghitung 32 bit cuma berganti rata-rata dua bit per clock, bukan 16. Kode Gray menurunkannya jadi tepat satu. $\blacksquare$ ¦ So the total is $2n-\Phi_{end}<2n$. A 32-bit counter changes only two bits per clock on average, not 16. A Gray code lowers this to exactly one. $\blacksquare$
}
{ (Antrean dari dua tumpukan) Kamu cuma punya tumpukan (masuk dan keluar di ujung yang sama). Buat antrean dengan biaya rata-rata tetap per operasi, dan buktikan. ¦ (A queue from two stacks) You only have stacks (in and out at the same end). Build a queue with a constant average cost per operation, and prove it.
. Masuk: taruh di tumpukan $A$. Keluar: ambil dari $B$. Kalau $B$ kosong, tuangkan seluruh $A$ ke $B$ dulu, yang membalik urutannya. ¦ In: push on stack $A$. Out: pop from $B$. If $B$ is empty, first pour all of $A$ into $B$, which reverses the order.
. $\Phi=2|A|$. Masuk: $1+2=3$. Menuang $k$ data: $2k$ langkah dan $\Phi$ turun $2k$, jadi 0. Keluar: 1. Paling banyak 3 per operasi. $\blacksquare$ ¦ $\Phi=2|A|$. In: $1+2=3$. Pouring $k$ items: $2k$ steps while $\Phi$ falls by $2k$, so 0. Out: 1. At most 3 per operation. $\blacksquare$
}
{ (Memakai lagi bekasnya) Blok berukuran $1,g,g^2,\dots$ diminta berurutan dari memori yang kosong, dan blok lama baru dilepas sesudah isinya pindah. Untuk $g$ berapa blok baru suatu saat muat di bekas blok-blok lama yang sudah dilepas? ¦ (Reusing the traces) Blocks of size $1,g,g^2,\dots$ are requested one after another from empty memory, and an old block is only released after its contents have moved. For which $g$ does a new block at some point fit into the space of the old released ones?
. Waktu meminta $g^{k+1}$, blok $g^k$ masih dipakai. Yang sudah bebas $1+g+\dots+g^{k-1}=\frac{g^k-1}{g-1}$. ¦ When asking for $g^{k+1}$, the block $g^k$ is still in use. Already free is $1+g+\dots+g^{k-1}=\frac{g^k-1}{g-1}$.
. Muat untuk $k$ besar kalau $\frac1{g-1}>g$, jadi $g^2-g-1<0$: $g<\frac{1+\sqrt5}2=1.618$. Dengan $g=2$ nggak pernah: jumlah semua yang lama selalu kurang satu. Karena itu beberapa pustaka memilih 1.5. $\blacksquare$ ¦ It fits for large $k$ if $\frac1{g-1}>g$, so $g^2-g-1<0$: $g<\frac{1+\sqrt5}2=1.618$. With $g=2$ never: all old ones together are always one short. This is why some libraries choose 1.5. $\blacksquare$
}
? Apa bedanya biaya rata-rata teramortisasi dengan biaya harapan? ¦ How does amortised cost differ from expected cost?
+ Yang teramortisasi dijamin untuk deretan mana pun, tanpa peluang ¦ Amortised is guaranteed for any sequence, without probability
- Yang teramortisasi selalu lebih kecil ¦ Amortised is always smaller
- Keduanya sama ¦ They are the same
- Yang harapan berlaku untuk tiap langkah ¦ Expected holds for each single step
^ Metode potensial nggak memakai keacakan sama sekali. ¦ The potential method uses no randomness at all.
? Batas salinan per data untuk $g=1.25$? ¦ The bound on copies per item for $g=1.25$?
+ 5
- 1.25
- 4
- 2.5
^ $\frac{1.25}{0.25}$. ¦ $\frac{1.25}{0.25}$.
? Larik ditambah 100 tempat tiap kali penuh. Salinan seluruhnya untuk $n$ data tumbuh seperti? ¦ An array gets 100 more places whenever it is full. All copies for $n$ items grow like?
+ $n^2$
- $n$
- $n\log n$
- $100n$
^ $100+200+\dots+n\approx\frac{n^2}{200}$. ¦ $100+200+\dots+n\approx\frac{n^2}{200}$.
? Kenapa larik nggak dikecilkan begitu isinya separuh? ¦ Why not shrink an array as soon as it is half full?
+ Tambah dan hapus bergantian bisa memicu salinan penuh tiap kali ¦ Alternating additions and removals could trigger a full copy each time
- Memorinya nggak bisa dikembalikan ¦ Memory cannot be given back
- Isinya akan hilang ¦ The contents would be lost
- Setengah bukan pangkat dua ¦ A half is not a power of two
^ Sesudah pindah harus ada jarak ke kedua batas. ¦ After a move there must be some distance to both limits.
? Rata-rata berapa bit yang berganti per langkah di penghitung biner yang panjang? ¦ On average how many bits change per step in a long binary counter?
+ 2
- 1
- 16
- $\log_2n$
^ Bit ke-$i$ berganti tiap $2^i$ langkah: $1+\frac12+\frac14+\dots$ ¦ Bit $i$ changes every $2^i$ steps: $1+\frac12+\frac14+\dots$
? Syarat apa yang harus dipenuhi potensial? ¦ Which condition must a potential meet?
+ Nggak pernah di bawah nilai awalnya ¦ It never falls below its starting value
- Selalu naik ¦ It always rises
- Sama dengan biaya langkah terakhir ¦ It equals the cost of the last step
- Selalu bilangan bulat ¦ It is always an integer
^ Kalau nggak, biaya sebenarnya bisa lebih besar dari yang dihitung. ¦ Otherwise the true cost could exceed what was counted.
`),

lesson('ag-urut', 'ag-data', 'Mengurutkan dan memilih ¦ Sorting and selecting', 'Radix sort yang nggak membandingkan apa pun, dan median tanpa mengurutkan. ¦ Radix sort, which compares nothing, and the median without sorting.', String.raw`
. Kamu sudah melihat [batas $\log_2n!$ untuk pengurutan dengan perbandingan](#/math/lessons/py-cari). Dua jalan keluarnya: berhenti membandingkan, atau berhenti mengurutkan. ¦ You have seen [the limit $\log_2n!$ for sorting by comparison](#/math/lessons/py-cari). There are two ways out: stop comparing, or stop sorting.
# Digit demi digit ¦ Digit by digit
. **Radix sort** mengurutkan menurut digit **terendah** dulu, lalu digit berikutnya, dan seterusnya. Kelihatannya terbalik. Yang membuatnya benar satu sifat: tiap putaran **stabil**, data dengan digit yang sama tetap dalam urutan semula. ¦ **Radix sort** sorts by the **lowest** digit first, then the next, and so on. It looks backwards. One property makes it right: each pass is **stable**, items with equal digits keep their order.
{! (Radix sort benar) Sesudah putaran ke-$k$, data terurut menurut $k$ digit terendahnya. ¦ (Radix sort is right) After pass $k$, the items are sorted by their $k$ lowest digits.
. **Asumsi:** tiap putaran stabil dan mengurutkan menurut satu digit. ¦ **Assumption:** each pass is stable and sorts by one digit.
. Induksi. Ambil $x$ sebelum $y$ sesudah putaran $k+1$. Kalau digit ke-$(k+1)$ berbeda, digit $x$ lebih kecil, dan itu menentukan ✓. ¦ Induction. Take $x$ before $y$ after pass $k+1$. If digit $k+1$ differs, that of $x$ is smaller, and that decides ✓.
. Kalau sama, kestabilan berarti $x$ sudah sebelum $y$ sebelum putaran itu, jadi $k$ digit terendahnya terurut menurut dugaan ✓. $\blacksquare$ ¦ If it is equal, stability means $x$ was before $y$ already, so their $k$ lowest digits are in order by assumption ✓. $\blacksquare$
. **Batas berlakunya:** dengan $n$ data $w$ bit dan $d$ bit per digit, kerjanya $\left\lceil\frac wd\right\rceil(n+2^d)$. Kalau datanya panjang dan sedikit, membandingkan lebih murah. ¦ **Where it stops:** with $n$ items of $w$ bits and $d$ bits per digit the work is $\left\lceil\frac wd\right\rceil(n+2^d)$. If the items are long and few, comparing is cheaper.
}
$ urut.py
> urut
{= $n=10^6$ bilangan 32 bit. Digit berapa bit yang paling murah menurut $\left\lceil\frac{32}d\right\rceil(n+2^d)$? ¦ $n=10^6$ numbers of 32 bits. Which digit size is cheapest by $\left\lceil\frac{32}d\right\rceil(n+2^d)$?
. $d=8$: $4\cdot1\,000\,256=4.00$ juta. $d=11$: $3\cdot1\,002\,048=3.01$ juta. $d=16$: $2\cdot1\,065\,536=2.13$ juta. $d=32$: 4.3 miliar. ¦ $d=8$: $4\cdot1\,000\,256=4.00$ million. $d=11$: $3\cdot1\,002\,048=3.01$ million. $d=16$: $2\cdot1\,065\,536=2.13$ million. $d=32$: 4.3 billion.
. Merge sort butuh sekitar 19 juta perbandingan. Tapi 65 536 penghitung nggak muat di [L1](#/chips/lessons/al-cache), jadi di mesin nyata 8 atau 11 bit sering menang. ¦ Merge sort needs about 19 million comparisons. But 65,536 counters do not fit in [L1](#/chips/lessons/al-cache), so on a real machine 8 or 11 bits often win.
}
& ag-radix Kerja per data terhadap $d$, bit per digit, untuk 32 bit. Penggeser: $\log_2n$. Garis putus-putus: $\log_2n$ perbandingan. ¦ Work per item against $d$, the bits per digit, for 32 bits. Slider: $\log_2n$. Dashed: $\log_2n$ comparisons.
# Median tanpa mengurutkan ¦ The median without sorting
. Yang ke-$k$ terkecil bisa dicari dengan satu pembagi: pisahkan yang lebih kecil dan lebih besar, lalu lanjutkan di satu sisi. Kalau pembaginya jelek, cuma satu data yang terbuang tiap kali. Pembagi yang **dijamin** baik ditemukan tahun 1973. ¦ The $k$-th smallest can be found with a pivot: split into smaller and larger, then continue on one side. With a bad pivot only one item is dropped each time. A pivot **guaranteed** to be good was found in 1973.
{! (Median dari median) Bagi $n$ data dalam kelompok berisi 5, ambil median tiap kelompok, lalu cari median dari median itu dengan cara yang sama. Dengan pembagi itu mencari yang ke-$k$ butuh $O(n)$ langkah, selalu. ¦ (Median of medians) Split $n$ items into groups of 5, take the median of each group, then find the median of these medians the same way. With that pivot, finding the $k$-th takes $O(n)$ steps, always.
. **Asumsi:** semua data berbeda. Kita abaikan pembulatan, yang cuma menambah tetapan. ¦ **Assumption:** all items differ. We ignore rounding, which only adds constants.
. Pembagi $p$ lebih besar dari separuh $\frac n5$ median. Tiap median itu lebih besar dari dua data lagi di kelompoknya. Jadi paling sedikit $3\cdot\frac n{10}$ data $\le p$, dan begitu juga di atasnya. ¦ The pivot $p$ exceeds half of the $\frac n5$ medians. Each of those exceeds two more items of its group. So at least $3\cdot\frac n{10}$ items are $\le p$, and likewise above.
. Sisi yang dilanjutkan berisi paling banyak $\frac{7n}{10}$: ¦ The side we continue with holds at most $\frac{7n}{10}$:
= T(n)\le T\!\left(\tfrac n5\right)+T\!\left(\tfrac{7n}{10}\right)+cn
. Coba $T(n)\le an$: $\frac a5+\frac{7a}{10}+c\le a$ kalau $a\ge10c$ ✓. Yang menentukan: $\frac15+\frac7{10}<1$. $\blacksquare$ ¦ Try $T(n)\le an$: $\frac a5+\frac{7a}{10}+c\le a$ if $a\ge10c$ ✓. What decides is $\frac15+\frac7{10}<1$. $\blacksquare$
. **Batas berlakunya:** tetapannya besar. Pembagi acak rata-rata lebih cepat, dan cuma gagal dengan peluang yang sangat kecil. ¦ **Where it stops:** the constant is large. A random pivot is faster on average, and fails only with tiny probability.
}
{= Apakah kelompok berisi 3 juga jalan? Dan 7? ¦ Do groups of 3 also work? And 7?
. 3: $\frac n3$ median, dan yang pasti terbuang $2\cdot\frac n6=\frac n3$. $\frac13+\frac23=1$: jumlah pecahannya nggak di bawah 1, dan kerjanya jadi $n\log n$. ¦ 3: $\frac n3$ medians, and $2\cdot\frac n6=\frac n3$ are sure to go. $\frac13+\frac23=1$: the fractions do not add to less than 1, and the work becomes $n\log n$.
. 7: terbuang $4\cdot\frac n{14}=\frac{2n}7$. $\frac17+\frac57=\frac67<1$ ✓. ¦ 7: $4\cdot\frac n{14}=\frac{2n}7$ go. $\frac17+\frac57=\frac67<1$ ✓.
}
# Tantangan ¦ Challenges
{ (Dua ujung sekaligus) Cari yang terkecil **dan** yang terbesar dari $n$ data ($n$ genap) dengan $\frac{3n}2-2$ perbandingan, dan buktikan nggak bisa kurang. ¦ (Both ends at once) Find the smallest **and** the largest of $n$ items ($n$ even) with $\frac{3n}2-2$ comparisons, and prove that fewer cannot do.
. Caranya: bandingkan berpasangan ($\frac n2$). Yang kecil-kecil diadu untuk yang terkecil, yang besar-besar untuk yang terbesar: masing-masing $\frac n2-1$. ¦ How: compare in pairs ($\frac n2$). The smaller ones compete for the smallest, the larger ones for the largest: $\frac n2-1$ each.
. Batasnya: tiap data harus kalah minimal sekali kecuali yang terbesar, dan menang minimal sekali kecuali yang terkecil: $2n-2$ "tanda" yang harus terkumpul. ¦ The bound: every item must lose at least once except the largest, and win at least once except the smallest: $2n-2$ "marks" to be collected.
. Lawan menjawab begini: dua data yang belum pernah diadu memberi dua tanda baru, itu paling banyak $\frac n2$ kali. Selain itu ia bisa selalu menjawab sehingga paling banyak satu tanda baru: yang pernah menang dibuat menang lagi, yang pernah kalah dibuat kalah lagi. ¦ An opponent answers like this: two items never compared yet give two new marks, at most $\frac n2$ times. Otherwise it can always answer so that at most one mark is new: who has won wins again, who has lost loses again.
. Jadi paling sedikit $\frac n2+(2n-2-n)=\frac{3n}2-2$. $\blacksquare$ ¦ So at least $\frac n2+(2n-2-n)=\frac{3n}2-2$. $\blacksquare$
}
{ (Juara kedua) Dengan turnamen, cari yang terbesar kedua dari $n=2^k$ data dengan $n+k-2$ perbandingan. ¦ (The runner-up) With a tournament, find the second largest of $n=2^k$ items with $n+k-2$ comparisons.
. Turnamen butuh $n-1$. Yang kedua pasti pernah kalah, dan cuma bisa kalah dari sang juara. Juara mengalahkan $k$ lawan. ¦ The tournament takes $n-1$. The second must have lost, and can only have lost to the champion. The champion beat $k$ opponents.
. Yang terbesar dari $k$ itu butuh $k-1$ perbandingan lagi: $n+k-2$. Untuk 1024 data: 1032, bukan 2045. $\blacksquare$ ¦ The largest of those $k$ takes $k-1$ more: $n+k-2$. For 1024 items: 1032, not 2045. $\blacksquare$
}
{ (Seberapa kacau?) Hitung banyaknya **pasangan terbalik** ($i<j$ tapi $x_i>x_j$) dalam $O(n\log n)$. ¦ (How messy is it?) Count the **inversions** ($i<j$ but $x_i>x_j$) in $O(n\log n)$.
. Di dalam merge sort: waktu data dari kanan diambil lebih dulu, ia terbalik dengan **semua** yang masih tersisa di kiri. Tambahkan sisanya. ¦ Inside merge sort: when an item from the right goes first, it is inverted with **all** that remain on the left. Add that number.
. Tiap pasangan terbalik terpisah ke kiri dan kanan di tepat satu tingkat, jadi terhitung sekali. $\blacksquare$ ¦ Each inverted pair is separated into left and right at exactly one level, so it is counted once. $\blacksquare$
}
? Kenapa tiap putaran radix sort harus stabil? ¦ Why must each pass of radix sort be stable?
+ Supaya urutan dari digit yang lebih rendah nggak rusak ¦ So that the order by lower digits is not destroyed
- Supaya lebih cepat ¦ To be faster
- Supaya memakai memori lebih sedikit ¦ To use less memory
- Supaya bisa untuk bilangan negatif ¦ To handle negative numbers
^ Buktinya memakai itu untuk digit yang sama. ¦ The proof uses it for equal digits.
? Berapa putaran untuk bilangan 64 bit dengan 11 bit per digit? ¦ How many passes for 64-bit numbers with 11 bits per digit?
+ 6
- 5
- 11
- 64
^ $\lceil64/11\rceil$. ¦ $\lceil64/11\rceil$.
? Apakah radix sort melanggar batas $\log_2n!$? ¦ Does radix sort break the limit $\log_2n!$?
+ Nggak, batas itu cuma untuk pengurutan dengan perbandingan ¦ No, that limit is only for sorting by comparison
- Ya, batasnya salah ¦ Yes, the limit is wrong
- Ya, tapi cuma untuk $n$ kecil ¦ Yes, but only for small $n$
- Nggak, karena ia juga membandingkan ¦ No, since it compares too
^ Ia melihat digitnya langsung sebagai alamat. ¦ It uses digits directly as addresses.
? Dengan kelompok berisi 9, berapa bagian data yang paling banyak tersisa? ¦ With groups of 9, at most what share of the items remains?
+ $\frac{13}{18}$
- $\frac79$
- $\frac7{10}$
- $\frac12$
^ Terbuang $5\cdot\frac1{18}$. ¦ $5\cdot\frac1{18}$ go.
? $T(n)=T(\frac n4)+T(\frac n2)+n$. Tumbuhnya? ¦ $T(n)=T(\frac n4)+T(\frac n2)+n$. Its growth?
+ $n$
- $n\log n$
- $n^{3/4}$
- $n^2$
^ $\frac14+\frac12<1$, jadi $T\le4n$. ¦ $\frac14+\frac12<1$, so $T\le4n$.
? Berapa perbandingan paling sedikit untuk yang terkecil dan terbesar dari 100 data? ¦ The fewest comparisons for the smallest and largest of 100 items?
+ 148
- 198
- 150
- 99
^ $150-2$. ¦ $150-2$.
`),

lesson('ag-hash', 'ag-data', 'Hash yang boleh dipercaya ¦ Hashing you can trust', 'Kenapa fungsi hash tetap selalu bisa dirusak, kenapa fungsi acak nggak, dan filter Bloom dengan ukuran terbaiknya. ¦ Why a fixed hash function can always be broken, why a random one cannot, and the Bloom filter at its best size.', String.raw`
. "Rata-rata $O(1)$" di buku biasanya berarti rata-rata atas **data** yang acak. Data nyata nggak acak, dan kadang dipilih lawan. Obatnya: buat **fungsinya** yang acak. ¦ "$O(1)$ on average" in textbooks usually means averaged over random **data**. Real data is not random, and sometimes an opponent picks it. The cure: make the **function** random.
# Mengocok fungsinya ¦ Shuffling the function
. Untuk fungsi tetap apa pun dari alam $U$ ke $m$ tempat, ada tempat yang menerima paling sedikit $\frac{|U|}m$ kunci. Kalau $|U|>nm$, lawan bisa memilih $n$ kunci yang semuanya jatuh ke sana. ¦ For any fixed function from a universe $U$ to $m$ places, some place receives at least $\frac{|U|}m$ keys. If $|U|>nm$, an opponent can pick $n$ keys that all land there.
{! (Carter dan Wegman, 1977) Ambil prima $p>|U|$, lalu $a\in\{1..p-1\}$ dan $b\in\{0..p-1\}$ secara acak. Untuk $h(x)=((ax+b)\bmod p)\bmod m$ dan dua kunci berbeda, $P(h(x)=h(y))\le\frac1m$. ¦ (Carter and Wegman, 1977) Take a prime $p>|U|$, then $a\in\{1..p-1\}$ and $b\in\{0..p-1\}$ at random. For $h(x)=((ax+b)\bmod p)\bmod m$ and two different keys, $P(h(x)=h(y))\le\frac1m$.
. **Asumsi:** $a,b$ dipilih **sesudah** kuncinya tetap, atau disembunyikan dari pemilih kunci. ¦ **Assumption:** $a,b$ are chosen **after** the keys are fixed, or hidden from whoever picks them.
. Misal $r=ax+b$ dan $s=ay+b$ modulo $p$. Karena $r-s=a(x-y)\ne0$, selalu $r\ne s$. Dan dari $(r,s)$ kamu bisa menghitung $(a,b)$ kembali, jadi $(r,s)$ merata di semua $p(p-1)$ pasangan yang berbeda. ¦ Let $r=ax+b$ and $s=ay+b$ modulo $p$. As $r-s=a(x-y)\ne0$, always $r\ne s$. And from $(r,s)$ you can compute $(a,b)$ back, so $(r,s)$ is uniform over all $p(p-1)$ different pairs.
. Untuk $r$ tertentu, $s\ne r$ yang sisanya sama modulo $m$ paling banyak $\left\lceil\frac pm\right\rceil-1\le\frac{p-1}m$. Bagi dengan $p-1$ ✓. $\blacksquare$ ¦ For a given $r$, the number of $s\ne r$ with the same remainder modulo $m$ is at most $\left\lceil\frac pm\right\rceil-1\le\frac{p-1}m$. Divide by $p-1$ ✓. $\blacksquare$
. **Akibatnya:** di tabel dengan $n$ kunci lain, sebuah kunci rata-rata berbagi tempat dengan paling banyak $\frac nm$ kunci. Mencari butuh $1+\frac nm$ langkah, untuk **data apa pun**. ¦ **Consequence:** in a table with $n$ other keys, a key shares its place with at most $\frac nm$ of them on average. A search takes $1+\frac nm$ steps, for **any data**.
}
$ hash.py
> hash
. Kelipatan 1024 menghancurkan ‹x mod m›: semua di satu tempat, setengah juta pasangan. Fungsi acak nggak peduli. Untuk data yang acak, keduanya sama saja. ¦ Multiples of 1024 ruin ‹x mod m›: all in one place, half a million pairs. The random function does not care. For random data both are alike.
{! (Tanpa tabrakan sama sekali) Untuk $n$ kunci yang tetap dan $m=n^2$ tempat, fungsi acak seperti itu bebas tabrakan dengan peluang lebih dari $\frac12$. ¦ (No collisions at all) For $n$ fixed keys and $m=n^2$ places, such a random function has no collisions with probability more than $\frac12$.
. **Asumsi:** semua kunci diketahui di muka. ¦ **Assumption:** all keys are known in advance.
. Rata-rata banyaknya pasangan yang bertabrakan $\le\binom n2\frac1{n^2}<\frac12$. Menurut [Markov](#/math/lessons/pr-besar) peluang ada satu atau lebih juga $<\frac12$. $\blacksquare$ ¦ The mean number of colliding pairs is $\le\binom n2\frac1{n^2}<\frac12$. By [Markov](#/math/lessons/pr-besar) the probability of one or more is also $<\frac12$. $\blacksquare$
. **Jadi:** coba rata-rata kurang dari dua fungsi, dan kamu punya tabel dengan waktu cari yang **pasti** satu langkah. Dengan dua lapis, memorinya cukup $O(n)$. Tabel seperti itu cocok untuk perangkat keras, yang daftar kuncinya tetap. ¦ **So:** try fewer than two functions on average, and you have a table whose lookup **surely** takes one step. With two levels $O(n)$ memory is enough. Such tables suit hardware with a fixed list of keys.
}
{= 40 kata kunci dalam tabel tanpa tabrakan satu lapis. Berapa tempat, dan apa bedanya dengan 1600 kalau kamu cuma mau 200 tempat? ¦ 40 keywords in a one-level table without collisions. How many places, and what changes if you only want 200?
. $40^2=1600$ tempat: berhasil dengan peluang lebih dari $1-\frac{780}{1600}=51\%$ per percobaan. ¦ $40^2=1600$ places: each try succeeds with probability more than $1-\frac{780}{1600}=51\%$.
. 200 tempat: rata-rata pasangan $\frac{780}{200}=3.9$. Untuk fungsi yang benar-benar acak peluang bebas tabrakan kira-kira $e^{-3.9}\approx2\%$, bahkan 1.5% kalau dihitung tepat. Butuh puluhan percobaan: masih murah, karena cuma sekali. ¦ 200 places: the mean number of pairs is $\frac{780}{200}=3.9$. For a truly random function the chance of no collision is about $e^{-3.9}\approx2\%$, or 1.5% if computed exactly. It takes dozens of tries: still cheap, since it is done once.
}
# Filter Bloom ¦ The Bloom filter
. Kadang jawaban "mungkin ada" cukup, asal "nggak ada" selalu benar. Ambil $m$ bit dan $k$ fungsi hash. Menambah kunci menyalakan $k$ bit. Kunci "mungkin ada" kalau semua $k$ bitnya menyala. ¦ Sometimes "perhaps present" is enough, as long as "absent" is always right. Take $m$ bits and $k$ hash functions. Adding a key sets $k$ bits. A key is "perhaps present" if all its $k$ bits are set.
{! (Ukuran terbaik) Dengan $c=\frac mn$ bit per kunci, peluang jawaban salah kira-kira $\left(1-e^{-k/c}\right)^k$. Itu paling kecil di $k=c\ln2$, dan nilainya $2^{-k}=0.6185^c$. ¦ (The best size) With $c=\frac mn$ bits per key, the probability of a wrong answer is about $\left(1-e^{-k/c}\right)^k$. It is least at $k=c\ln2$, where it is $2^{-k}=0.6185^c$.
. **Asumsi:** fungsinya acak dan bebas, dan $m$ besar. ¦ **Assumptions:** the functions are random and independent, and $m$ is large.
. Sebuah bit tetap mati dengan peluang $q=\left(1-\frac1m\right)^{kn}\approx e^{-k/c}$, dan kunci asing lolos dengan peluang $(1-q)^k$. ¦ A bit stays off with probability $q=\left(1-\frac1m\right)^{kn}\approx e^{-k/c}$, and a foreign key passes with probability $(1-q)^k$.
. Karena $k=-c\ln q$, logaritmanya $-c\,\ln q\,\ln(1-q)$. Hasil kali $\ln q\ln(1-q)$ setangkup di sekitar $q=\frac12$ dan paling besar di sana. Jadi $q=\frac12$: separuh bitnya menyala ✓. $\blacksquare$ ¦ As $k=-c\ln q$, the logarithm is $-c\,\ln q\,\ln(1-q)$. The product $\ln q\ln(1-q)$ is symmetric around $q=\frac12$ and largest there. So $q=\frac12$: half the bits are set ✓. $\blacksquare$
. **Batas berlakunya:** kunci nggak bisa dihapus, karena bitnya mungkin milik kunci lain juga. ¦ **Where it stops:** keys cannot be removed, since a bit may belong to another key too.
}
{= Berapa bit per kunci dan berapa fungsi untuk 1% jawaban salah? ¦ How many bits per key and how many functions for 1% wrong answers?
. $k=\log_2100=6.64$, $c=\frac k{\ln2}=9.59$ bit. Menyimpan kunci 64 bit sendiri butuh hampir tujuh kali lebih banyak. ¦ $k=\log_2100=6.64$, $c=\frac k{\ln2}=9.59$ bits. Storing a 64-bit key itself takes almost seven times as much.
. Prosesor memakai filter seperti ini untuk melewatkan pencarian di cache yang pasti kosong. ¦ Processors use such filters to skip searching a cache that surely lacks the data.
}
& ag-bloom $\log_{10}$ peluang jawaban salah terhadap banyaknya fungsi. Penggeser: bit per kunci. ¦ $\log_{10}$ of the probability of a wrong answer against the number of functions. Slider: bits per key.
# Tantangan ¦ Challenges
{ (Hitung pasangan) Hitung berapa pasangan $(i,j)$ dalam $n$ bilangan yang jumlahnya tepat $s$, $i<j$, dalam $O(n)$ harapan. ¦ (Count the pairs) Count the pairs $(i,j)$ among $n$ numbers that add up to exactly $s$, $i<j$, in expected $O(n)$.
. Jalan dari kiri, dan simpan di tabel berapa kali tiap nilai sudah muncul. Untuk $x_j$ tambahkan hitungan $s-x_j$, **baru** masukkan $x_j$. ¦ Walk from the left and keep in a table how often each value has occurred. For $x_j$ add the count of $s-x_j$, and only **then** insert $x_j$.
. Tiap pasangan dihitung tepat sekali, waktu anggota kanannya dilewati. $\blacksquare$ ¦ Each pair is counted exactly once, when its right member is passed. $\blacksquare$
}
{ (Potongan yang berulang) Temukan apakah suatu potongan sepanjang $L$ muncul dua kali dalam teks sepanjang $n$, dalam $O(n)$ harapan, tanpa menyimpan potongannya. ¦ (Repeated pieces) Find whether some piece of length $L$ occurs twice in a text of length $n$, in expected $O(n)$, without storing the pieces.
. Lihat potongan sebagai bilangan basis $B$ modulo prima $p$: $H_{i+1}=(H_i-x_iB^{L-1})B+x_{i+L}$. Tiap geseran $O(1)$. ¦ See a piece as a number in base $B$ modulo a prime $p$: $H_{i+1}=(H_i-x_iB^{L-1})B+x_{i+L}$. Each shift is $O(1)$.
. Simpan $H$ di tabel hash dengan posisinya. Kalau sama, bandingkan hurufnya. Dua potongan berbeda punya $H$ sama untuk paling banyak $L-1$ nilai $B$, karena selisihnya polinom berderajat $<L$: dengan $B$ acak peluangnya $<\frac Lp$. $\blacksquare$ ¦ Store $H$ in a hash table with its position. If equal, compare the letters. Two different pieces share $H$ for at most $L-1$ values of $B$, since their difference is a polynomial of degree $<L$: with random $B$ the probability is $<\frac Lp$. $\blacksquare$
}
{ (Dua pilihan) Lempar $n$ bola ke $n$ kotak. Dengan kotak acak, kotak terpenuh berisi sekitar $\frac{\ln n}{\ln\ln n}$. Kalau tiap bola melihat **dua** kotak acak dan memilih yang lebih kosong, isinya jadi sekitar $\log_2\ln n$. Beri alasannya. ¦ (Two choices) Throw $n$ balls into $n$ bins. With random bins the fullest holds about $\frac{\ln n}{\ln\ln n}$. If each ball looks at **two** random bins and takes the emptier, this becomes about $\log_2\ln n$. Give the reason.
. Misal $\beta_i$ bagian kotak yang berisi $\ge i$. Bola membuat kotak setinggi $i+1$ cuma kalau **keduanya** sudah $\ge i$: peluang $\beta_i^2$. Jadi kira-kira $\beta_{i+1}\le\beta_i^2$. ¦ Let $\beta_i$ be the share of bins holding $\ge i$. A ball makes a bin of height $i+1$ only if **both** are $\ge i$ already: probability $\beta_i^2$. So roughly $\beta_{i+1}\le\beta_i^2$.
. Dikuadratkan terus: $\beta_{i+j}\approx\beta_i^{2^j}$, yang di bawah $\frac1n$ sesudah $j\approx\log_2\ln n$. Dengan satu pilihan cuma ada faktor $\frac1i$ per tingkat. Untuk sejuta: sekitar 9 lawan 4. (Ini alasan, bukan bukti lengkap.) $\blacksquare$ ¦ Squaring again and again: $\beta_{i+j}\approx\beta_i^{2^j}$, which is below $\frac1n$ after $j\approx\log_2\ln n$. With one choice there is only a factor $\frac1i$ per level. For a million: about 9 against 4. (This is a reason, not a full proof.) $\blacksquare$
}
? Kenapa fungsi hash harus dipilih acak? ¦ Why must the hash function be chosen at random?
+ Untuk tiap fungsi tetap ada data yang membuat semuanya bertabrakan ¦ For any fixed function some data makes everything collide
- Fungsi tetap lebih lambat ¦ A fixed function is slower
- Fungsi tetap butuh lebih banyak memori ¦ A fixed function needs more memory
- Supaya hasilnya berurutan ¦ So that the results are in order
^ Prinsip kandang merpati, asal alamnya cukup besar. ¦ The pigeonhole principle, as long as the universe is large enough.
? 1000 kunci, 2000 tempat, fungsi universal. Rata-rata banyaknya pasangan bertabrakan paling banyak kira-kira? ¦ 1000 keys, 2000 places, a universal function. The mean number of colliding pairs is at most about?
+ 250
- 500
- 0.5
- 1000
^ $\frac{1000\cdot999}{2\cdot2000}$. ¦ $\frac{1000\cdot999}{2\cdot2000}$.
? Filter Bloom menjawab "nggak ada". Artinya? ¦ A Bloom filter answers "absent". That means?
+ Pasti nggak ada ¦ Surely absent
- Mungkin ada ¦ Perhaps present
- Ada dengan peluang 1% ¦ Present with probability 1%
- Filternya penuh ¦ The filter is full
^ Menambah kunci selalu menyalakan semua bitnya. ¦ Adding a key always sets all its bits.
? Di ukuran terbaik, berapa bagian bit filter Bloom yang menyala? ¦ At the best size, what share of a Bloom filter's bits is set?
+ $\frac12$
- $\ln2$
- $\frac1k$
- $\frac1e$
^ Bit yang isinya paling "acak" membawa informasi paling banyak. ¦ Bits that are most "random" carry the most information.
? Kenapa $m=n^2$ cukup untuk nol tabrakan? ¦ Why is $m=n^2$ enough for no collisions?
+ Rata-rata pasangan yang bertabrakan kurang dari $\frac12$ ¦ The mean number of colliding pairs is below $\frac12$
- Tiap kunci mendapat $n$ tempat ¦ Every key gets $n$ places
- Prima selalu lebih kecil dari $n^2$ ¦ Primes are always below $n^2$
- Fungsinya satu-satu ¦ The function is one-to-one
^ Itu paradoks ulang tahun, dibaca dari arah sebaliknya. ¦ It is the birthday paradox read backwards.
? Kunci dihapus dari filter Bloom dengan mematikan $k$ bitnya. Apa yang salah? ¦ A key is removed from a Bloom filter by clearing its $k$ bits. What goes wrong?
+ Kunci lain bisa ikut "hilang" ¦ Other keys may "vanish" too
- Filternya jadi lebih lambat ¦ The filter gets slower
- Nggak ada ¦ Nothing
- Peluang salahnya jadi 1 ¦ The error probability becomes 1
^ Bitnya dipakai bersama. ¦ Bits are shared.
`),

lesson('ag-avl', 'ag-data', 'Pohon yang tetap seimbang ¦ Trees that stay balanced', 'Rotasi, tinggi yang terbukti logaritmik, dan pohon yang tahu lebih banyak dari kuncinya. ¦ Rotations, a height proved to be logarithmic, and trees that know more than their keys.', String.raw`
. Hash nggak tahu urutan. "Kabel mana yang paling dekat di sebelah kiri ini?" butuh **pohon pencarian**: semua di kiri lebih kecil, semua di kanan lebih besar. Mencari menghabiskan waktu setinggi pohonnya, dan masukan yang terurut membuat pohon biasa jadi daftar. ¦ Hashing does not know order. "Which wire is nearest on the left of this one?" needs a **search tree**: all on the left smaller, all on the right larger. A search takes as long as the tree is high, and sorted input turns a plain tree into a list.
# Tinggi dan rotasi ¦ Height and rotations
. Adelson-Velsky dan Landis (1962): di tiap simpul, tinggi kiri dan kanan berbeda paling banyak 1. ¦ Adelson-Velsky and Landis (1962): at every node the heights on the left and right differ by at most 1.
{! (Tinggi AVL) Pohon AVL dengan $n$ simpul tingginya kurang dari $1.4405\log_2(n+2)$. ¦ (AVL height) An AVL tree of $n$ nodes is less than $1.4405\log_2(n+2)$ high.
. **Asumsi:** tinggi dihitung dalam simpul: satu simpul punya tinggi 1. ¦ **Assumption:** height is counted in nodes: a single node has height 1.
. Misal $N_h$ banyaknya simpul paling sedikit untuk tinggi $h$. Satu anak punya tinggi $h-1$, yang lain paling sedikit $h-2$: $N_h=N_{h-1}+N_{h-2}+1$, dengan $N_0=0$, $N_1=1$. ¦ Let $N_h$ be the fewest nodes for height $h$. One child has height $h-1$, the other at least $h-2$: $N_h=N_{h-1}+N_{h-2}+1$, with $N_0=0$, $N_1=1$.
. $N_h+1$ memenuhi rekurensi Fibonacci: $N_h+1=F_{h+2}$. Karena $F_k>\frac{\varphi^k}{\sqrt5}-\frac12$ dengan $\varphi=1.618$: ¦ $N_h+1$ obeys the Fibonacci recurrence: $N_h+1=F_{h+2}$. As $F_k>\frac{\varphi^k}{\sqrt5}-\frac12$ with $\varphi=1.618$:
= n+2>\frac{\varphi^{h+2}}{\sqrt5}\quad\Rightarrow\quad h<\frac{\log_2(n+2)}{\log_2\varphi}+\log_\varphi\sqrt5-2<1.4405\log_2(n+2)
. karena $\log_\varphi\sqrt5=1.672<2$. $\blacksquare$ ¦ since $\log_\varphi\sqrt5=1.672<2$. $\blacksquare$
}
@ ag-rotasi Rotasi ke kanan. Urutan $A,x,B,y,C$ tetap, tapi $A$ naik satu tingkat dan $C$ turun satu. ¦ A right rotation. The order $A,x,B,y,C$ stays, but $A$ rises one level and $C$ sinks one.
{! (Satu perbaikan cukup) Sesudah menyisipkan satu kunci ke pohon AVL, paling banyak satu rotasi ganda mengembalikan syaratnya. ¦ (One repair is enough) After inserting one key into an AVL tree, at most one double rotation restores the condition.
. **Asumsi:** pohonnya AVL sebelum penyisipan. ¦ **Assumption:** the tree was AVL before the insertion.
. Ambil simpul **terdalam** $y$ yang jadi timpang, misal ke kiri: anak kirinya $x$ setinggi $h+2$, anak kanannya $C$ setinggi $h$. Sebelumnya $x$ setinggi $h+1$, jadi seluruh pohon di $y$ setinggi $h+2$. ¦ Take the **deepest** node $y$ that became unbalanced, say to the left: its left child $x$ has height $h+2$, its right child $C$ height $h$. Before, $x$ had height $h+1$, so the whole tree at $y$ had height $h+2$.
. **Kalau cucu luar $A$ yang tumbuh:** $A$ setinggi $h+1$, $B$ setinggi $h$. Rotasi kanan: $y$ punya $B$ dan $C$, keduanya $h$, jadi tingginya $h+1$, sama dengan $A$. Pohonnya setinggi $h+2$ lagi. ¦ **If the outer grandchild $A$ grew:** $A$ has height $h+1$, $B$ height $h$. A right rotation: $y$ has $B$ and $C$, both $h$, so its height is $h+1$, the same as $A$. The tree has height $h+2$ again.
. **Kalau cucu dalam $B$ yang tumbuh:** putar $x$ ke kiri dulu, lalu $y$ ke kanan. Akar $B$ naik ke puncak, dan kedua bagiannya (setinggi $h$ dan $h-1$, atau keduanya $h$ kalau $B$ sendiri baru) dibagi ke $x$ dan $y$. Tingginya lagi $h+2$. ¦ **If the inner grandchild $B$ grew:** rotate $x$ left first, then $y$ right. The root of $B$ rises to the top, and its two parts (of heights $h$ and $h-1$, or both $h$ if $B$ itself is new) go to $x$ and $y$. The height is $h+2$ again.
. Tingginya kembali seperti sebelum penyisipan, jadi semua di atasnya nggak merasakan apa pun. $\blacksquare$ ¦ The height is back to what it was before the insertion, so nothing above notices. $\blacksquare$
. **Batas berlakunya:** menghapus bisa butuh satu rotasi di tiap tingkat. ¦ **Where it stops:** a removal may need a rotation at every level.
}
$ avl.py
> avl
{= Paling tinggi berapa pohon AVL dengan sejuta simpul? Bandingkan dengan yang sempurna. ¦ How high can an AVL tree of a million nodes be? Compare with a perfect one.
. $N_h=F_{h+2}-1$: $F_{30}=832\,040$ dan $F_{31}=1\,346\,269$. Jadi $N_{28}=832\,039\le10^6<N_{29}$: paling tinggi 28. Yang sempurna 20. ¦ $N_h=F_{h+2}-1$: $F_{30}=832\,040$ and $F_{31}=1\,346\,269$. So $N_{28}=832\,039\le10^6<N_{29}$: at most 28. A perfect one is 20.
}
& ag-tinggi Tinggi terhadap $\log_2n$. Penggeser: selisih tinggi yang dibolehkan di tiap simpul. ¦ Height against $\log_2n$. Slider: the difference in height allowed at each node.
# Pohon yang tahu lebih banyak ¦ Trees that know more
{! (Tambahan yang murah) Simpan di tiap simpul sebuah nilai $f$ yang bisa dihitung dari kuncinya dan dari $f$ kedua anaknya. Menyisipkan dan menghapus tetap $O(\log n)$. ¦ (Cheap extras) Store at each node a value $f$ that can be computed from its key and the $f$ of its two children. Insertion and removal stay $O(\log n)$.
. **Asumsi:** menghitung $f$ dari kedua anak butuh waktu tetap. ¦ **Assumption:** computing $f$ from the two children takes constant time.
. $f$ sebuah simpul cuma bergantung pada subpohonnya. Yang subpohonnya berubah cuma simpul di jalur dari akar, dan dua simpul per rotasi: $O(\log n)$ hitungan ulang. $\blacksquare$ ¦ The $f$ of a node depends only on its subtree. Subtrees change only for nodes on the path from the root and for two nodes per rotation: $O(\log n)$ recomputations. $\blacksquare$
. **Contoh:** ukuran subpohon, jumlah, yang terbesar, nilai hash dari isinya. **Bukan contoh:** kedalaman simpul, karena ia bergantung pada yang di atas. ¦ **Examples:** subtree size, sum, maximum, a hash of the contents. **Not an example:** the depth of a node, since it depends on what is above.
}
{= Dengan ukuran subpohon, berapa simpul yang lebih kecil dari kunci yang dicari? ¦ With subtree sizes, how many nodes are smaller than a key you search for?
. Turun dari akar. Tiap kali ke **kanan**, tambahkan ukuran subpohon kiri plus 1. Di kuncinya sendiri, tambahkan ukuran subpohon kirinya. ¦ Go down from the root. Each time you go **right**, add the size of the left subtree plus 1. At the key itself, add the size of its left subtree.
. Banyaknya kunci di antara $a$ dan $b$ adalah selisih dua hitungan seperti itu: $O(\log n)$, berapa pun hasilnya. ¦ The number of keys between $a$ and $b$ is a difference of two such counts: $O(\log n)$, however large the result.
}
# Tantangan ¦ Challenges
{ (Tumpang tindih di tata letak) Simpan $n$ selang $[l,r]$ di pohon menurut $l$, dan di tiap simpul $M$ = $r$ terbesar di subpohonnya. Tunjukkan cara menemukan satu selang yang memotong $[a,b]$ dalam $O(\log n)$, dan buktikan bahwa memilih satu sisi saja cukup. ¦ (Overlaps in a layout) Store $n$ intervals $[l,r]$ in a tree by $l$, and at each node $M$ = the largest $r$ in its subtree. Show how to find one interval meeting $[a,b]$ in $O(\log n)$, and prove that choosing just one side is enough.
. Di sebuah simpul: kalau selangnya memotong, selesai. Kalau anak kiri ada dan $M_{kiri}\ge a$, ke kiri. Kalau nggak, ke kanan. ¦ At a node: if its interval meets, done. If there is a left child with $M_{left}\ge a$, go left. Otherwise go right.
. Ke kanan aman: semua di kiri berakhir sebelum $a$. Ke kiri aman: ada selang $[l,r]$ di kiri dengan $r\ge a$. Kalau di kiri nggak ada yang memotong, maka $l>b$, dan semua di kanan mulai di $\ge l>b$: di sana juga nggak ada. $\blacksquare$ ¦ Going right is safe: all on the left end before $a$. Going left is safe: some $[l,r]$ on the left has $r\ge a$. If nothing on the left meets, then $l>b$, and all on the right start at $\ge l>b$: nothing there either. $\blacksquare$
. Pemeriksa aturan tata letak menyapu chip dengan garis tegak dan menyimpan persis selang seperti ini. ¦ Layout rule checkers sweep a vertical line over the chip and keep exactly such intervals.
}
{ (Pohon acak) Tanpa rotasi, $n$ kunci disisipkan dalam urutan acak. Tunjukkan bahwa rata-rata banyaknya leluhur sebuah simpul kurang dari $2\ln n$. ¦ (A random tree) Without rotations, $n$ keys are inserted in random order. Show that a node has fewer than $2\ln n$ ancestors on average.
. Kunci ke-$j$ (menurut besar) adalah leluhur dari kunci ke-$i$ tepat kalau di antara semua kunci dari $i$ sampai $j$, $j$ masuk paling dulu. Peluangnya $\frac1{|i-j|+1}$. ¦ The $j$-th key (by size) is an ancestor of the $i$-th exactly if among all keys from $i$ to $j$, $j$ came first. The probability is $\frac1{|i-j|+1}$.
. Jumlahkan atas $j\ne i$: paling banyak $2\left(\frac12+\frac13+\dots+\frac1n\right)<2\ln n$. Untuk 4000: di bawah 16.6 rata-rata. Tabelnya menunjukkan yang **terdalam**: 30. $\blacksquare$ ¦ Sum over $j\ne i$: at most $2\left(\frac12+\frac13+\dots+\frac1n\right)<2\ln n$. For 4000: below 16.6 on average. The table shows the **deepest**: 30. $\blacksquare$
}
{ (Bentuk pohon) Berapa bentuk pohon pencarian yang mungkin untuk $n$ kunci tertentu? Hitung untuk $n=10$. Berapa yang AVL untuk $n=3$ dan $n=4$? ¦ (Shapes) How many shapes can a search tree of $n$ given keys have? Work it out for $n=10$. How many are AVL for $n=3$ and $n=4$?
. Pilih akarnya: $C_n=\sum_kC_kC_{n-1-k}$, bilangan Catalan $\frac1{n+1}\binom{2n}n$. $C_{10}=16796$. ¦ Choose the root: $C_n=\sum_kC_kC_{n-1-k}$, the Catalan numbers $\frac1{n+1}\binom{2n}n$. $C_{10}=16796$.
. AVL dengan 3 simpul: 1 (yang sempurna). Dengan 4: tinggi 3, akar dengan anak bertinggi 2 (2 bentuk, 2 simpul) dan tinggi 1: $2\cdot2=4$. $\blacksquare$ ¦ AVL with 3 nodes: 1 (the perfect one). With 4: height 3, a root with children of height 2 (2 shapes, 2 nodes) and height 1: $2\cdot2=4$. $\blacksquare$
}
? Kenapa rotasi nggak merusak pohon pencarian? ¦ Why does a rotation not break a search tree?
+ Urutan dari kiri ke kanan tetap sama ¦ The order from left to right stays the same
- Tingginya tetap sama ¦ The height stays the same
- Akarnya nggak berubah ¦ The root does not change
- Ia cuma memindah daun ¦ It only moves leaves
^ $A<x<B<y<C$ sebelum dan sesudahnya. ¦ $A<x<B<y<C$ before and after.
? Paling sedikit berapa simpul di pohon AVL setinggi 6? ¦ At least how many nodes does an AVL tree of height 6 have?
+ 20
- 63
- 32
- 12
^ $1,2,4,7,12,20$. ¦ $1,2,4,7,12,20$.
? Nilai mana yang **nggak** bisa disimpan murah di tiap simpul? ¦ Which value can **not** be stored cheaply at each node?
+ Kedalaman simpul itu ¦ The depth of that node
- Ukuran subpohonnya ¦ The size of its subtree
- Kunci terbesar di subpohonnya ¦ The largest key in its subtree
- Jumlah semua kunci di subpohonnya ¦ The sum of all keys in its subtree
^ Satu rotasi di puncak mengubah kedalaman ribuan simpul. ¦ One rotation at the top changes the depth of thousands of nodes.
? Kapan pohon seimbang lebih cocok dari tabel hash? ¦ When does a balanced tree suit better than a hash table?
+ Waktu kamu butuh tetangga terdekat atau rentang ¦ When you need nearest neighbours or ranges
- Waktu kamu cuma bertanya "ada atau nggak" ¦ When you only ask "present or not"
- Waktu datanya nggak pernah berubah ¦ When the data never changes
- Waktu semua kuncinya sama ¦ When all keys are equal
^ Hash membuang urutannya. ¦ Hashing throws the order away.
? Kunci 1 sampai 1000 disisipkan berurutan ke pohon tanpa rotasi. Tingginya? ¦ Keys 1 to 1000 are inserted in order into a tree without rotations. Its height?
+ 1000
- 10
- 14
- 500
^ Setiap kunci jadi anak kanan dari yang sebelumnya. ¦ Every key becomes the right child of the one before.
? Berapa rotasi (tunggal atau ganda) paling banyak sesudah satu penyisipan AVL? ¦ At most how many rotations (single or double) after one AVL insertion?
+ 1
- $\log_2n$
- 2 per tingkat ¦ 2 per level
- $n$
^ Sesudah satu perbaikan tingginya kembali seperti semula. ¦ After one repair the height is as before.
`),

lesson('ag-tumpuk', 'ag-data', 'Heap: yang terkecil dulu ¦ Heaps: the smallest first', 'Membangun dalam waktu linear, kenapa mengambil semuanya nggak bisa linear, dan memilih banyaknya anak. ¦ Building in linear time, why taking everything out cannot be linear, and choosing the number of children.', String.raw`
. Simulator chip, penjadwal, dan router punya pertanyaan yang sama berjuta kali: **apa yang berikutnya?** Untuk itu nggak perlu urutan penuh. **Heap** cuma menjanjikan bahwa tiap orang tua nggak lebih besar dari anaknya. ¦ Chip simulators, schedulers and routers ask the same thing millions of times: **what is next?** That needs no full order. A **heap** only promises that each parent is no larger than its children.
. Pohonnya disimpan rapat di larik: anak dari $i$ ada di $2i+1$ dan $2i+2$. Yang terkecil di puncak. Mengambilnya: pindahkan yang terakhir ke puncak dan tenggelamkan, $O(\log n)$. ¦ The tree lies densely in an array: the children of $i$ are at $2i+1$ and $2i+2$. The smallest is on top. To take it: move the last one to the top and let it sink, $O(\log n)$.
# Membangun sekaligus ¦ Building at once
{! (Membangun itu linear) Menenggelamkan semua simpul dari yang terbawah ke puncak butuh kurang dari $n$ pertukaran. ¦ (Building is linear) Sinking all nodes from the lowest up to the top takes fewer than $n$ swaps.
. **Asumsi:** $n=2^H-1$, pohon penuh. Yang lain dibatasi oleh pohon penuh berikutnya. ¦ **Assumption:** $n=2^H-1$, a full tree. Others are bounded by the next full tree.
. Benar: waktu simpul $i$ ditenggelamkan, kedua subpohonnya sudah heap, dan sesudahnya $i$ juga ✓. ¦ It is right: when node $i$ sinks, both its subtrees are heaps already, and afterwards so is $i$ ✓.
. Simpul yang tingginya $k$ di atas dasar bisa turun paling banyak $k$. Ada $2^{H-1-k}$ simpul seperti itu: ¦ A node $k$ levels above the bottom sinks at most $k$. There are $2^{H-1-k}$ such nodes:
= \sum_{k=0}^{H-1}k\,2^{H-1-k}=2^H-H-1<n
. (Cek: $\sum_{k\ge0}\frac k{2^k}=2$, dikurangi ekornya.) $\blacksquare$ ¦ (Check: $\sum_{k\ge0}\frac k{2^k}=2$, less its tail.) $\blacksquare$
. **Batas berlakunya:** menyisipkan satu per satu bisa butuh $n\log_2n$, karena di sana **sebagian besar** simpul ada di bawah dan harus naik jauh. ¦ **Where it stops:** inserting one by one may take $n\log_2n$, since there **most** nodes are at the bottom and must rise far.
}
$ tumpuk.py
> tumpuk
. Untuk data yang turun, membangun sekaligus butuh 1.00 pertukaran per data, dan satu per satu 14. Untuk data acak keduanya murah: kebanyakan data baru cuma naik satu tingkat. ¦ For falling data, building at once takes 1.00 swap per item, and one by one 14. For random data both are cheap: most new items rise only a level.
{= $n=1023$, data turun. Berapa pertukaran waktu dibangun sekaligus, tepatnya? ¦ $n=1023$, falling data. How many swaps when built at once, exactly?
. Tiap simpul lebih besar dari semua di bawahnya, jadi turun sampai dasar: $2^{10}-10-1=1013$, yaitu 0.99 per data ✓. ¦ Every node is larger than all below it, so it sinks to the bottom: $2^{10}-10-1=1013$, which is 0.99 per item ✓.
}
{! (Nggak ada makan siang gratis) Kalau membangun butuh $O(n)$ perbandingan, mengambil yang terkecil nggak mungkin $o(\log n)$ rata-rata, dengan struktur perbandingan apa pun. ¦ (No free lunch) If building takes $O(n)$ comparisons, taking the smallest cannot be $o(\log n)$ on average, for any structure based on comparisons.
. **Asumsi:** cuma perbandingan yang memberi informasi. ¦ **Assumption:** only comparisons give information.
. Membangun lalu mengambil $n$ kali adalah mengurutkan. Itu butuh paling sedikit $\log_2n!\ge n\log_2n-1.45n$ [perbandingan](#/math/lessons/py-cari). Dikurangi $O(n)$ untuk membangun, sisanya $\ge\log_2n-O(1)$ per pengambilan. $\blacksquare$ ¦ Building and then taking $n$ times is sorting. That takes at least $\log_2n!\ge n\log_2n-1.45n$ [comparisons](#/math/lessons/py-cari). Less $O(n)$ for building, $\ge\log_2n-O(1)$ remain per item taken. $\blacksquare$
}
# Berapa anak? ¦ How many children?
. Heap dengan $d$ anak lebih pendek: tingginya $\log_dn$. **Naik** cuma membandingkan dengan orang tua: $\log_dn$. **Tenggelam** harus mencari anak terkecil: $d\log_dn$. ¦ A heap with $d$ children is shorter: its height is $\log_dn$. **Rising** compares only with the parent: $\log_dn$. **Sinking** must find the smallest child: $d\log_dn$.
{= Di [Dijkstra](#/math/lessons/ag-jalur) ada $n$ pengambilan dan sampai $m$ penurunan nilai. Untuk $\frac mn=8$, berapa anak yang terbaik? ¦ [Dijkstra](#/math/lessons/ag-jalur) has $n$ removals and up to $m$ decreases. For $\frac mn=8$, which number of children is best?
. Biaya per simpul $\frac{d+8}{\log_2d}\log_2n$. $d=2$: 10. $d=4$: 6. $d=6$: 5.42. $d=7$: 5.34. $d=8$: 5.33. $d=9$: 5.36. $d=16$: 6. ¦ The cost per node is $\frac{d+8}{\log_2d}\log_2n$. $d=2$: 10. $d=4$: 6. $d=6$: 5.42. $d=7$: 5.34. $d=8$: 5.33. $d=9$: 5.36. $d=16$: 6.
. Delapan anak berukuran 8 byte juga pas dalam satu blok cache 64 byte. ¦ Eight children of 8 bytes also just fit in one cache block of 64 bytes.
}
& ag-anak Biaya per simpul terhadap banyaknya anak. Penggeser: berapa kali naik per satu kali tenggelam. ¦ The cost per node against the number of children. Slider: how many rises per sink.
# Tantangan ¦ Challenges
{ (Gabungkan $k$ aliran) Gabungkan $k$ daftar terurut dengan total $n$ data dalam $O(n\log k)$. Berapa perbandingan per data dengan **turnamen**, dan kenapa itu dipakai di perangkat keras? ¦ (Merge $k$ streams) Merge $k$ sorted lists of $n$ items in all in $O(n\log k)$. How many comparisons per item does a **tournament** take, and why does hardware use it?
. Heap berisi kepala tiap daftar: ambil yang terkecil, ganti dengan penerusnya, tenggelamkan. Sekitar $2\log_2k$ perbandingan. ¦ A heap holds the head of each list: take the smallest, replace it by its successor, sink it. About $2\log_2k$ comparisons.
. Turnamen: simpan di tiap pertandingan yang **kalah**. Data baru dari daftar yang menang tadi cuma mengulang pertandingan di jalurnya ke atas: tepat $\log_2k$. Jalurnya tetap, tanpa memilih anak, jadi bisa jadi [pipeline](#/chips/lessons/fifo-pipeline): satu data per clock. $\blacksquare$ ¦ Tournament: store the **loser** of each match. The new item from the winning list only replays the matches on its way up: exactly $\log_2k$. The path is fixed, with no child to choose, so it can be a [pipeline](#/chips/lessons/fifo-pipeline): one item per clock. $\blacksquare$
}
{ (Median berjalan) Data datang satu per satu. Sesudah tiap data, sebutkan mediannya dalam $O(\log n)$ per data. ¦ (A running median) Items arrive one by one. After each one, state the median, in $O(\log n)$ per item.
. Dua heap: yang terbesar di puncak untuk separuh bawah, yang terkecil di puncak untuk separuh atas. Invarian: semua di bawah $\le$ semua di atas, dan ukurannya berbeda paling banyak 1. ¦ Two heaps: largest on top for the lower half, smallest on top for the upper half. Invariant: all below $\le$ all above, and the sizes differ by at most 1.
. Data baru masuk ke sisi menurut puncaknya. Kalau selisihnya jadi 2, pindahkan satu puncak. Mediannya ada di puncak yang lebih besar. $\blacksquare$ ¦ A new item goes to a side according to the tops. If the difference becomes 2, move one top over. The median is on top of the larger one. $\blacksquare$
}
{ (Yang ke-$k$ dari heap) Cari $k$ data terkecil dari heap berisi $n$ data dalam $O(k\log k)$, **tanpa** mengubah heapnya. ¦ (The $k$-th from a heap) Find the $k$ smallest items of a heap of $n$ in $O(k\log k)$, **without** changing the heap.
. Heap kedua berisi calon: mulai dengan puncaknya. $k$ kali: ambil calon terkecil, lalu masukkan kedua anaknya. ¦ A second heap holds candidates: start with the top. $k$ times: take the smallest candidate, then put in its two children.
. Yang terkecil berikutnya pasti anak dari yang sudah diambil, karena orang tuanya nggak lebih besar. Calonnya paling banyak $k+1$. $n$ nggak muncul sama sekali. $\blacksquare$ ¦ The next smallest is always a child of one taken already, as its parent is no larger. There are at most $k+1$ candidates. $n$ does not appear at all. $\blacksquare$
}
? Anak dari simpul 11 ada di indeks? ¦ The children of node 11 are at which indices?
+ 23 dan 24 ¦ 23 and 24
- 12 dan 13 ¦ 12 and 13
- 22 dan 23 ¦ 22 and 23
- 5 dan 6 ¦ 5 and 6
^ $2i+1$ dan $2i+2$. ¦ $2i+1$ and $2i+2$.
? Kenapa membangun dari bawah lebih murah dari menyisipkan satu per satu? ¦ Why is building from the bottom cheaper than inserting one by one?
+ Kebanyakan simpul ada di dasar dan nggak perlu bergerak ¦ Most nodes are at the bottom and need not move
- Ia memakai lebih sedikit memori ¦ It uses less memory
- Ia nggak membandingkan ¦ It does not compare
- Datanya sudah terurut ¦ The data is sorted already
^ Yang bisa turun jauh cuma sedikit. ¦ Only a few can sink far.
? Di mana data **terbesar** di heap dengan yang terkecil di puncak? ¦ Where is the **largest** item in a heap with the smallest on top?
+ Di salah satu daun ¦ In one of the leaves
- Di indeks terakhir ¦ At the last index
- Di indeks 1 atau 2 ¦ At index 1 or 2
- Tepat di tengah ¦ Exactly in the middle
^ Ia nggak punya anak, tapi ada $\frac n2$ daun. ¦ It has no children, but there are $\frac n2$ leaves.
? Bisakah sebuah antrean prioritas dengan perbandingan punya menyisipkan **dan** mengambil dalam $O(1)$? ¦ Can a comparison-based priority queue insert **and** remove in $O(1)$?
+ Nggak, karena itu akan mengurutkan dalam $O(n)$ ¦ No, since it would sort in $O(n)$
- Ya, heap dengan banyak anak ¦ Yes, a heap with many children
- Ya, dengan hash ¦ Yes, with hashing
- Nggak, karena memorinya habis ¦ No, since memory runs out
^ Batas pengurutan berlaku untuk semuanya. ¦ The sorting limit applies to all of them.
? $n=2^{12}-1$, kasus terburuk. Berapa pertukaran untuk membangun? ¦ $n=2^{12}-1$, the worst case. How many swaps to build?
+ 4083
- 4095
- 49140
- 2047
^ $4096-12-1$. ¦ $4096-12-1$.
? Banyak sekali "naik" per "tenggelam". Banyaknya anak yang terbaik? ¦ Very many rises per sink. The best number of children?
+ Lebih besar dari 2 ¦ More than 2
- Selalu 2 ¦ Always 2
- 1
- Nggak berpengaruh ¦ It does not matter
^ Pohon yang pendek membuat naik murah. ¦ A short tree makes rising cheap.
`),
];
