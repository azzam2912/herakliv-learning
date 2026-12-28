// Algorithms, part 1: arrays that grow, sorting without comparing, hashing, balanced trees, heaps. Notation: ../notation.js; programs in dsp/.
import { lesson } from '../notation.js';

export const ALGO_DATA = [
lesson('ag-larik', 'ag-data', 'Larik yang tumbuh ¦ Arrays that grow', 'Bab ini menjelaskan biaya rata-rata yang dijamin untuk deretan operasi mana pun, dengan metode potensial, dan memakainya untuk larik yang tumbuh dan mengecil. ¦ This chapter explains average costs that are guaranteed for any sequence of operations, with the potential method, and uses it for arrays that grow and shrink.', String.raw`
. Sepuluh bab di tingkat algoritma ini menganggap bahwa kamu sudah pernah memrogram, dan bahwa kamu mengenal [notasi O](#/math/lessons/py-cari). Setiap bab membahas satu alat. Kita mendefinisikannya, membuktikan bahwa ia benar dan cepat, dan menunjukkan di mana ia dipakai, sering di perancangan chip. ¦ The ten chapters of this algorithms level assume that you have programmed before, and that you know [O notation](#/math/lessons/py-cari). Every chapter covers one tool. We define it, prove that it is right and fast, and show where it is used, often in chip design.
: Struktur data ¦ Data structure :: Cara menyimpan data, bersama dengan operasi yang bisa dilakukan padanya. ¦ A way of storing data, together with the operations that can be done on it.
. Struktur yang baik bergantung pada pertanyaan yang ingin kita jawab. Tabel ini memberi peta untuk lima bab yang pertama. $n$ adalah banyaknya data. ¦ The right structure depends on the question we want to answer. This table is a map of the first five chapters. $n$ is the number of items.
| Yang dibutuhkan ¦ What is needed | Struktur ¦ Structure | Biaya satu operasi ¦ Cost of one operation |
| Mengambil data ke-$i$, menambah di ujung ¦ Take item $i$, add at the end | Larik yang tumbuh ¦ A growing array | $O(1)$, untuk menambah sebagai rata-rata yang dijamin ¦ $O(1)$, for adding as a guaranteed average |
| Apakah sebuah kunci ada? ¦ Is a key present? | [Tabel hash](#/math/lessons/ag-hash) ¦ [Hash table](#/math/lessons/ag-hash) | $O(1)$ sebagai harapan ¦ $O(1)$ in expectation |
| Tetangga terdekat, urutan, rentang ¦ Nearest neighbour, order, ranges | [Pohon seimbang](#/math/lessons/ag-avl) ¦ [Balanced tree](#/math/lessons/ag-avl) | $O(\log n)$ |
| Hanya yang terkecil, berulang kali ¦ Only the smallest, again and again | [Heap](#/math/lessons/ag-tumpuk) ¦ [A heap](#/math/lessons/ag-tumpuk) | $O(\log n)$ |
# Larik dan kapasitasnya ¦ An array and its capacity
: Larik ¦ Array :: Data yang disimpan berdampingan di satu blok memori. Karena itu alamat data ke-$i$ bisa langsung dihitung. ¦ Items stored side by side in one block of memory. That is why the address of item $i$ can be computed directly.
: Kapasitas ¦ Capacity :: Banyaknya tempat di blok itu. Isinya bisa lebih sedikit daripada kapasitasnya. ¦ The number of places in that block. It may hold fewer items than its capacity.
. Apa yang terjadi kalau bloknya penuh dan kita ingin menambah satu data lagi? Tempat di sebelahnya mungkin sudah dipakai. Jadi kita meminta blok baru yang $g$ kali lebih besar, dan menyalin semua data ke sana. Langkah seperti itu bisa menyalin sejuta data. Kita tetap boleh menyebut penambahan itu murah, karena sebuah langkah yang mahal hanya datang sesudah banyak langkah yang murah. ¦ What happens if the block is full and we want to add one more item? The place next to it may be in use already. So we ask for a new block that is $g$ times as large, and copy all items there. A step like that may copy a million items. We may still call adding cheap, because an expensive step only comes after many cheap ones.
# Potensial ¦ Potential
: Biaya teramortisasi ¦ Amortised cost :: Biaya rata-rata per operasi yang dijamin untuk **setiap** deretan operasi. Tidak ada peluang di dalamnya. ¦ The average cost per operation that is guaranteed for **every** sequence of operations. No probability is involved.
: Potensial $\Phi$ ¦ Potential $\Phi$ :: Sebuah "tabungan" yang kita hitung dari keadaan struktur datanya (phi), dengan $\Phi\ge0$, dan $\Phi=0$ di awal. Setiap operasi membayar biayanya sendiri ditambah perubahan $\Phi$. ¦ A "savings account" that we compute from the state of the data structure (phi), with $\Phi\ge0$, and $\Phi=0$ at the start. Every operation pays its own cost plus the change of $\Phi$.
. Kalau kita menjumlahkan biaya yang dibayar itu untuk semua operasi, perubahan $\Phi$ saling menghapus, dan yang tersisa hanya $\Phi_{akhir}\ge0$. Jadi biaya yang sebenarnya paling besar sama dengan yang dibayar. Operasi yang murah menabung, dan operasi yang mahal memakai tabungannya. ¦ If we add up what all operations pay, the changes of $\Phi$ cancel, and only $\Phi_{end}\ge0$ remains. So the true cost is at most what was paid. Cheap operations save, and an expensive operation spends the savings.
{! (Tumbuh dengan faktor $g$) Mulai dari kosong, $n$ kali menambah di ujung menyalin kurang dari $\frac g{g-1}n$ data, kalau kapasitas baru selalu paling sedikit $g$ kali yang lama. ¦ (Growing by a factor $g$) Starting empty, adding $n$ items at the end copies fewer than $\frac g{g-1}n$ items, if a new capacity is always at least $g$ times the old.
. **Asumsi:** $g>1$ tetap, kapasitasnya dibulatkan ke atas ke bilangan bulat, dan menyalin satu data berharga 1. ¦ **Assumption:** $g>1$ is fixed, capacities are rounded up to whole numbers, and copying one item costs 1.
. **Langkah 1: pilih potensialnya.** Ambil $\Phi=\frac{g}{g-1}\left(\text{isi}-\frac{\text{kapasitas}}g\right)$, atau 0 kalau itu negatif. Tepat sesudah pindah isinya paling banyak $\frac1g$ dari kapasitas, jadi $\Phi=0$. ¦ **Step 1: choose the potential.** Take $\Phi=\frac{g}{g-1}\left(\text{size}-\frac{\text{capacity}}g\right)$, or 0 if that is negative. Right after a move the size is at most $\frac1g$ of the capacity, so $\Phi=0$.
. **Langkah 2: tepat sebelum pindah** isinya sama dengan kapasitasnya, sebut $M$. Maka $\Phi=\frac g{g-1}\cdot\frac{g-1}gM=M$. Itu tepat cukup untuk membayar $M$ salinan. ¦ **Step 2: right before a move** the size equals the capacity, call it $M$. Then $\Phi=\frac g{g-1}\cdot\frac{g-1}gM=M$. That is exactly enough to pay for $M$ copies.
. **Langkah 3: jumlahkan.** Setiap penambahan menaikkan $\Phi$ paling banyak $\frac g{g-1}$. Jadi semua salinan bersama-sama paling banyak $\frac g{g-1}n-\Phi_{akhir}$. $\blacksquare$ ¦ **Step 3: add up.** Every addition raises $\Phi$ by at most $\frac g{g-1}$. So all copies together are at most $\frac g{g-1}n-\Phi_{end}$. $\blacksquare$
. **Batas berlakunya:** yang dijamin adalah **jumlahnya**. Satu langkah masih bisa lama. Karena itu [sistem dengan tenggat](#/chips/lessons/st-jadwal) memakai buffer dengan ukuran yang tetap. ¦ **Where it stops:** what is guaranteed is the **total**. A single step can still take long. That is why [systems with deadlines](#/chips/lessons/st-jadwal) use buffers of fixed size.
}
. Program berikut menambahkan sejuta data dengan beberapa faktor, dan menghitung salinannya. Dua baris terakhir termasuk bagian tentang mengecilkan larik di bawah ini. ¦ The following program adds a million items with several factors, and counts the copies. The last two lines belong to the section on shrinking below.
$ larik.py
> larik
. Faktor yang kecil menghemat memori, tetapi menyalin lebih banyak. Kalau kita setiap kali menambah seribu tempat yang **tetap**, ada 500 salinan per data untuk sejuta data, dan itu terus naik dengan $n$. ¦ A small factor saves memory, but copies more. If we add a **fixed** thousand places each time, there are 500 copies per item for a million items, and that keeps rising with $n$.
{= Bandingkan $g=1.5$ dan $g=2$. Berapa batas salinan per data, dan paling banyak berapa bagian dari memori yang kosong sesudah pindah? ¦ Compare $g=1.5$ and $g=2$. What is the bound on the copies per item, and at most what share of the memory is empty after a move?
. **Salinan.** $\frac g{g-1}$ memberi $\frac{1.5}{0.5}=3$ dan $\frac21=2$ salinan per data. ¦ **Copies.** $\frac g{g-1}$ gives $\frac{1.5}{0.5}=3$ and $\frac21=2$ copies per item.
. **Memori yang kosong.** Bagiannya $1-\frac1g$, jadi 33% dan 50%. ¦ **Empty memory.** Its share is $1-\frac1g$, so 33% and 50%.
. **Bandingkan dengan program.** Ia mengukur 2.10 dan 1.05, di bawah batasnya. Batasnya hanya dicapai kalau larik baru saja pindah, dan sejuta kebetulan jatuh di antara dua perpindahan. ¦ **Compare with the program.** It measures 2.10 and 1.05, below the bounds. The bound is reached only if the array has just moved, and a million happens to fall between two moves.
}
& ag-salin Salinan per data terhadap $\log_2n$. Penggeser: faktor $g$. Garis putus-putus: batasnya. ¦ Copies per item against $\log_2n$. Slider: the factor $g$. Dashed: the bound.
# Mengembalikan memori ¦ Giving memory back
. Kalau banyak data dihapus, blok yang besar itu sia-sia. Kapan kita boleh pindah ke blok yang lebih kecil? Jawaban yang tampak wajar, "waktu isinya separuh", ternyata buruk. ¦ If many items are removed, the large block is wasted. When may we move to a smaller block? The answer that seems natural, "when it is half full", turns out to be bad.
{! (Kecilkan di seperempat) Gandakan kapasitasnya waktu penuh, dan belah dua waktu isinya tinggal **seperempat**. Maka deretan $n$ penambahan dan penghapusan mana pun menyalin $O(n)$ data. ¦ (Shrink at a quarter) Double the capacity when full, and halve it when only a **quarter** is used. Then any sequence of $n$ additions and removals copies $O(n)$ items.
. **Asumsi:** kita mulai dari larik yang kosong, dan setiap operasi menambah atau menghapus satu data di ujung. ¦ **Assumption:** we start with an empty array, and every operation adds or removes one item at the end.
. **Langkah 1: jarak ke perpindahan berikutnya.** Tepat sesudah pindah ke kapasitas $c$, ke atas atau ke bawah, isinya $\frac c2$. Perpindahan berikutnya terjadi di isi $c$ atau $\frac c4$. Jadi paling sedikit $\frac c4$ operasi ada di antaranya. ¦ **Step 1: the distance to the next move.** Right after moving to capacity $c$, upwards or downwards, the size is $\frac c2$. The next move happens at size $c$ or $\frac c4$. So at least $\frac c4$ operations lie in between.
. **Langkah 2: bagi biayanya.** Perpindahan berikutnya menyalin paling banyak $c$ data. Itu paling banyak 4 salinan untuk setiap operasi di antaranya. $\blacksquare$ ¦ **Step 2: share the cost.** The next move copies at most $c$ items. That is at most 4 copies for each operation in between. $\blacksquare$
. **Batas berlakunya:** kalau larik sudah dikecilkan di **setengah**, isinya sesudah pindah sama dengan kapasitasnya, jadi tidak ada jarak sama sekali. Kalau menambah dan menghapus lalu bergantian, setiap beberapa operasi memicu salinan penuh. Di program di atas seribu langkah menyalin empat juta data. ¦ **Where it stops:** if the array shrinks already at a **half**, its size after the move equals its capacity, so there is no distance at all. If additions and removals then alternate, a full copy happens every few operations. In the program above a thousand steps copy four million items.
}
{= Sebuah larik dengan kapasitas 4096 berisi 1500 data, dan memakai aturan seperempat. Paling sedikit berapa operasi sampai perpindahan berikutnya? ¦ An array of capacity 4096 holds 1500 items, and uses the quarter rule. At least how many operations until the next move?
. **Ke bawah.** Ia dikecilkan di isi $\frac{4096}4=1024$, jadi sesudah 476 penghapusan. ¦ **Downwards.** It shrinks at size $\frac{4096}4=1024$, so after 476 removals.
. **Ke atas.** Ia penuh di 4096, jadi sesudah 2596 penambahan. Jawabannya 476. ¦ **Upwards.** It is full at 4096, so after 2596 additions. The answer is 476.
}
# Ringkasan ¦ Summary
| Lambang atau istilah ¦ Symbol or term | Artinya ¦ Meaning |
| Biaya teramortisasi ¦ Amortised cost | Rata-rata yang dijamin untuk setiap deretan operasi ¦ An average guaranteed for every sequence of operations |
| $\Phi$ | Potensial: tabungan yang tidak pernah negatif ¦ Potential: savings that are never negative |
| $\frac g{g-1}$ | Batas salinan per data untuk faktor $g$ ¦ Bound on copies per item for factor $g$ |
| $1-\frac1g$ | Bagian memori yang kosong sesudah pindah ¦ Share of memory empty after a move |
| Penuh dan seperempat ¦ Full and a quarter | Batas untuk membesar dan mengecil ¦ The limits for growing and shrinking |
# Tantangan ¦ Challenges
{ **Sebuah penghitung biner.** Sebuah penghitung biner naik dari 0 sampai $n$, satu per satu. Buktikan dengan sebuah potensial bahwa seluruhnya kurang dari $2n$ bit berganti. Apa artinya untuk [daya](#/electronics/lessons/ic-daya) yang dipakainya? ¦ **A binary counter.** A binary counter runs from 0 to $n$, one by one. Prove with a potential that fewer than $2n$ bits change in all. What does this mean for the [power](#/electronics/lessons/ic-daya) it uses?
. **Potensialnya** adalah banyaknya angka 1. Satu langkah mengubah $k$ angka 1 di ujung kanan menjadi 0, dan satu angka 0 menjadi 1. Biayanya $k+1$, dan $\Phi$ berubah sebesar $1-k$. Jumlahnya selalu 2. ¦ **The potential** is the number of ones. One step turns the $k$ ones at the right end into 0, and one 0 into 1. Its cost is $k+1$, and $\Phi$ changes by $1-k$. The sum is always 2.
. **Jumlahkan.** Biaya seluruhnya $2n-\Phi_{akhir}<2n$. $\blacksquare$ ¦ **Add up.** The total cost is $2n-\Phi_{end}<2n$. $\blacksquare$
. **Artinya.** Daya sebuah rangkaian digital terutama datang dari bit yang berganti. Sebuah penghitung 32 bit rata-rata mengganti hanya dua bit per clock, bukan 16. Kode Gray, di mana dua bilangan yang berurutan berbeda di satu bit, menurunkannya menjadi tepat satu. ¦ **What it means.** The power of a digital circuit comes mainly from bits that change. A 32-bit counter changes only two bits per clock on average, not 16. A Gray code, in which two successive numbers differ in one bit, lowers this to exactly one.
}
{ **Antrean dari dua tumpukan.** Di sebuah **tumpukan** data masuk dan keluar di ujung yang sama, jadi yang terakhir masuk keluar dulu. Di sebuah **antrean** yang pertama masuk keluar dulu. Kamu hanya punya tumpukan. Buat sebuah antrean dengan biaya teramortisasi yang tetap per operasi, dan buktikan. ¦ **A queue from two stacks.** In a **stack** items go in and out at the same end, so the last one in comes out first. In a **queue** the first one in comes out first. You only have stacks. Build a queue with a constant amortised cost per operation, and prove it.
. **Caranya.** Data baru masuk ke tumpukan $A$. Data keluar dari tumpukan $B$. Kalau $B$ kosong, pindahkan dulu semua data dari $A$ ke $B$, satu per satu. Itu membalik urutannya, jadi yang tertua sekarang ada di puncak $B$. ¦ **The method.** New items go onto stack $A$. Items leave from stack $B$. If $B$ is empty, first move all items from $A$ to $B$, one by one. That reverses their order, so the oldest is now on top of $B$.
. **Biayanya.** Ambil $\Phi=2|A|$, dua kali banyaknya data di $A$. Masuk berharga $1+2=3$. Memindahkan $k$ data berharga $2k$ langkah, dan $\Phi$ turun sebesar $2k$, jadi bersama-sama 0. Keluar berharga 1. Jadi setiap operasi berharga paling banyak 3. $\blacksquare$ ¦ **The cost.** Take $\Phi=2|A|$, twice the number of items in $A$. Going in costs $1+2=3$. Moving $k$ items costs $2k$ steps, and $\Phi$ falls by $2k$, so together 0. Going out costs 1. So every operation costs at most 3. $\blacksquare$
}
{ **Memakai lagi tempat yang lama.** Sebuah larik tumbuh dengan blok berukuran $1,g,g^2,\dots$, yang diminta berurutan dari memori yang kosong. Sebuah blok lama baru dilepas sesudah isinya disalin. Untuk $g$ yang mana sebuah blok baru suatu saat muat di tempat blok-blok lama yang sudah dilepas? ¦ **Reusing the old space.** An array grows with blocks of size $1,g,g^2,\dots$, requested one after another from empty memory. An old block is released only after its contents have been copied. For which $g$ does a new block at some point fit into the space of the old blocks that were released?
. **Apa yang sudah bebas?** Saat kita meminta $g^{k+1}$, blok $g^k$ masih dipakai. Yang sudah bebas $1+g+\dots+g^{k-1}=\frac{g^k-1}{g-1}$. ¦ **What is already free?** When we ask for $g^{k+1}$, the block $g^k$ is still in use. Already free is $1+g+\dots+g^{k-1}=\frac{g^k-1}{g-1}$.
. **Kapan itu cukup?** Untuk $k$ yang besar syaratnya $\frac1{g-1}>g$, jadi $g^2-g-1<0$, dan $g<\frac{1+\sqrt5}2=1.618$. $\blacksquare$ ¦ **When is that enough?** For large $k$ the condition is $\frac1{g-1}>g$, so $g^2-g-1<0$, and $g<\frac{1+\sqrt5}2=1.618$. $\blacksquare$
. **Artinya.** Dengan $g=2$ hal itu tidak pernah terjadi, karena $1+2+\dots+2^{k-1}=2^k-1$ selalu lebih kecil daripada $2^{k+1}$. Karena itu beberapa pustaka memilih $g=1.5$. ¦ **What it means.** With $g=2$ this never happens, because $1+2+\dots+2^{k-1}=2^k-1$ is always less than $2^{k+1}$. That is why some libraries choose $g=1.5$.
}
? Apa bedanya biaya teramortisasi dengan biaya harapan? ¦ How does an amortised cost differ from an expected cost?
+ Biaya teramortisasi dijamin untuk deretan operasi mana pun, tanpa peluang ¦ An amortised cost is guaranteed for any sequence of operations, without probability
- Biaya teramortisasi selalu lebih kecil ¦ An amortised cost is always smaller
- Keduanya adalah hal yang sama ¦ The two are the same thing
- Biaya harapan berlaku untuk setiap langkah sendiri-sendiri ¦ An expected cost holds for each single step
^ Metode potensial tidak memakai keacakan sama sekali. ¦ The potential method uses no randomness at all.
? Berapa batas salinan per data untuk faktor tumbuh $g=1.25$? ¦ What is the bound on copies per item for the growth factor $g=1.25$?
+ 5
- 1.25
- 4
- 2.5
^ $\frac g{g-1}=\frac{1.25}{0.25}$.
? Sebuah larik mendapat 100 tempat tambahan setiap kali penuh. Bagaimana banyaknya salinan seluruhnya tumbuh dengan $n$? ¦ An array gets 100 more places whenever it is full. How does the total number of copies grow with $n$?
+ Seperti $n^2$ ¦ Like $n^2$
- Seperti $n$ ¦ Like $n$
- Seperti $n\log n$ ¦ Like $n\log n$
- Seperti $\log n$ ¦ Like $\log n$
^ $100+200+\dots+n\approx\frac{n^2}{200}$. Sebuah konstanta tidak menolong, hanya sebuah faktor. ¦ $100+200+\dots+n\approx\frac{n^2}{200}$. A constant does not help, only a factor does.
? Mengapa sebuah larik tidak dikecilkan begitu isinya tinggal separuh? ¦ Why is an array not shrunk as soon as it is only half full?
+ Penambahan dan penghapusan yang bergantian bisa memicu salinan penuh terus-menerus ¦ Alternating additions and removals could trigger full copies again and again
- Memorinya tidak bisa dikembalikan ¦ The memory cannot be given back
- Isi lariknya akan hilang ¦ The contents of the array would be lost
- Setengah bukan sebuah pangkat dari dua ¦ A half is not a power of two
^ Sesudah setiap perpindahan harus ada jarak ke kedua batas. ¦ After every move there must be some distance to both limits.
? Rata-rata berapa bit yang berganti per langkah di sebuah penghitung biner yang panjang? ¦ On average how many bits change per step in a long binary counter?
+ 2
- 1
- 16
- $\log_2n$
^ Bit ke-$i$ berganti setiap $2^i$ langkah, dan $1+\frac12+\frac14+\dots=2$. ¦ Bit $i$ changes every $2^i$ steps, and $1+\frac12+\frac14+\dots=2$.
? Syarat apa yang harus dipenuhi oleh sebuah potensial? ¦ Which condition must a potential satisfy?
+ Ia tidak pernah di bawah nilai awalnya ¦ It never falls below its starting value
- Ia selalu naik ¦ It always rises
- Ia sama dengan biaya langkah terakhir ¦ It equals the cost of the last step
- Ia selalu sebuah bilangan bulat ¦ It is always a whole number
^ Kalau tidak, biaya yang sebenarnya bisa lebih besar daripada yang dibayar. ¦ Otherwise the true cost could exceed what was paid.
`),

lesson('ag-urut', 'ag-data', 'Mengurutkan dan memilih ¦ Sorting and selecting', 'Bab ini menjelaskan cara mengurutkan bilangan tanpa membandingkannya, dan cara menemukan median tanpa mengurutkan semua data. ¦ This chapter explains how to sort numbers without comparing them, and how to find the median without sorting all items.', String.raw`
. Pengurutan yang hanya membandingkan dua data selalu butuh paling sedikit [$\log_2n!$ perbandingan](#/math/lessons/py-cari), kira-kira $n\log_2n$. Batas itu terbukti, jadi kita tidak bisa mengalahkannya dengan cara yang lebih pintar. Yang bisa kita lakukan adalah mengubah masalahnya. Bagian pertama bab ini berhenti membandingkan. Bagian kedua berhenti mengurutkan, kalau kita hanya membutuhkan satu data. ¦ Sorting that only compares two items always needs at least [$\log_2n!$ comparisons](#/math/lessons/py-cari), about $n\log_2n$. That limit is proved, so we cannot beat it by being cleverer. What we can do is change the problem. The first part of this chapter stops comparing. The second part stops sorting, if we only need one item.
# Digit demi digit ¦ Digit by digit
. Misalkan kita punya setumpuk kartu dengan bilangan tiga angka. Kita membuat sepuluh kotak, 0 sampai 9, dan menaruh setiap kartu di kotak menurut satu digitnya. Untuk itu tidak ada perbandingan yang dibutuhkan: digitnya langsung menunjukkan kotaknya. ¦ Suppose we have a pile of cards with three-digit numbers. We make ten boxes, 0 to 9, and put every card into the box given by one of its digits. No comparison is needed for that: the digit points directly to the box.
: Radix sort ¦ Radix sort :: Urutkan semua data menurut digit yang **terendah**, sesudah itu menurut digit berikutnya, dan seterusnya sampai digit yang tertinggi. ¦ Sort all items by their **lowest** digit, then by the next digit, and so on up to the highest.
: Stabil ¦ Stable :: Sebuah pengurutan disebut stabil kalau data dengan digit yang sama tetap ada di urutan semula. ¦ A sorting pass is called stable if items with the same digit stay in their earlier order.
. Mulai dari digit terendah terlihat terbalik. Tetapi karena setiap putaran stabil, pekerjaan dari putaran-putaran sebelumnya tidak hilang. Itulah isi buktinya. ¦ Starting from the lowest digit looks backwards. But because every pass is stable, the work of the earlier passes is not lost. That is what the proof is about.
{! (Radix sort benar) Sesudah putaran ke-$k$, data terurut menurut $k$ digit terendahnya. ¦ (Radix sort is right) After pass $k$, the items are sorted by their $k$ lowest digits.
. **Asumsi:** setiap putaran stabil, dan mengurutkan menurut satu digit. ¦ **Assumption:** every pass is stable, and sorts by one digit.
. **Langkah 1: awal induksi.** Sesudah putaran pertama data terurut menurut satu digit terendah. ¦ **Step 1: start of the induction.** After the first pass the items are sorted by their lowest digit.
. **Langkah 2: digit ke-$(k+1)$ berbeda.** Ambil dua data $x$ dan $y$, dengan $x$ sebelum $y$ sesudah putaran $k+1$. Kalau digit ke-$(k+1)$ mereka berbeda, digit dari $x$ lebih kecil. Digit yang tertinggi itu yang menentukan, jadi urutannya benar. ¦ **Step 2: digit $k+1$ differs.** Take two items $x$ and $y$, with $x$ before $y$ after pass $k+1$. If their digits $k+1$ differ, the digit of $x$ is smaller. That highest digit decides, so the order is right.
. **Langkah 3: digit itu sama.** Karena putarannya stabil, $x$ sudah ada sebelum $y$ sebelum putaran ini. Menurut anggapan induksi $k$ digit terendahnya sudah terurut. $\blacksquare$ ¦ **Step 3: that digit is equal.** As the pass is stable, $x$ was already before $y$ before this pass. By the induction assumption their $k$ lowest digits are in order. $\blacksquare$
. **Artinya.** Untuk $n$ data dengan $w$ bit, dan $d$ bit per digit, ada $\left\lceil\frac wd\right\rceil$ putaran. ($\lceil\cdot\rceil$ berarti dibulatkan ke atas.) Setiap putaran memindahkan $n$ data dan melewati $2^d$ kotak. Jadi kerjanya $\left\lceil\frac wd\right\rceil(n+2^d)$. ¦ **What it means.** For $n$ items of $w$ bits, and $d$ bits per digit, there are $\left\lceil\frac wd\right\rceil$ passes. ($\lceil\cdot\rceil$ means rounded up.) Every pass moves $n$ items and goes through $2^d$ boxes. So the work is $\left\lceil\frac wd\right\rceil(n+2^d)$.
. **Batas berlakunya:** kalau datanya panjang dan sedikit, ada banyak putaran untuk sedikit data, dan membandingkan lebih murah. ¦ **Where it stops:** if the items are long and few, there are many passes for few items, and comparing is cheaper.
}
. Program ini membandingkan merge sort dengan batasnya, dan menghitung kerja radix sort untuk 10 000 bilangan 32 bit dengan beberapa ukuran digit. ¦ This program compares merge sort with the limit, and counts the work of radix sort for 10,000 numbers of 32 bits with several digit sizes.
$ urut.py
> urut
{= Kita mengurutkan $n=10^6$ bilangan 32 bit. Ukuran digit berapa yang paling murah menurut $\left\lceil\frac{32}d\right\rceil(n+2^d)$? ¦ We sort $n=10^6$ numbers of 32 bits. Which digit size is cheapest according to $\left\lceil\frac{32}d\right\rceil(n+2^d)$?
. **Hitung.** $d=8$: $4\cdot1\,000\,256=4.00$ juta. $d=11$: $3\cdot1\,002\,048=3.01$ juta. $d=16$: $2\cdot1\,065\,536=2.13$ juta. $d=32$: 4.3 miliar. Yang termurah di antaranya $d=16$. ¦ **Compute.** $d=8$: $4\cdot1\,000\,256=4.00$ million. $d=11$: $3\cdot1\,002\,048=3.01$ million. $d=16$: $2\cdot1\,065\,536=2.13$ million. $d=32$: 4.3 billion. The cheapest of these is $d=16$.
. **Bandingkan.** Merge sort butuh sekitar 19 juta perbandingan. ¦ **Compare.** Merge sort needs about 19 million comparisons.
. **Di mesin yang nyata** 65 536 kotak tidak muat di [cache L1](#/chips/lessons/al-cache), memori kecil yang paling cepat. Karena itu 8 atau 11 bit sering lebih cepat, walaupun hitungan ini memilih 16. ¦ **On a real machine** 65,536 boxes do not fit into the [L1 cache](#/chips/lessons/al-cache), the small memory that is fastest. That is why 8 or 11 bits are often faster, although this count favours 16.
}
& ag-radix Kerja per data terhadap $d$, bit per digit, untuk 32 bit. Penggeser: $\log_2n$. Garis putus-putus: $\log_2n$ perbandingan. ¦ Work per item against $d$, the bits per digit, for 32 bits. Slider: $\log_2n$. Dashed: $\log_2n$ comparisons.
# Median tanpa mengurutkan ¦ The median without sorting
: Median ¦ Median :: Data yang ada di tengah kalau semua data diurutkan. Lebih umum kita bisa menanyakan data yang ke-$k$ terkecil. ¦ The item that is in the middle when all items are sorted. More generally we can ask for the $k$-th smallest item.
: Pembagi $p$ ¦ Pivot $p$ :: Sebuah data yang kita pilih. Semua data lain dibandingkan dengannya, dan dibagi menjadi yang lebih kecil dan yang lebih besar. ¦ An item that we choose. All other items are compared with it, and split into the smaller and the larger ones.
. Sesudah pembagian itu kita tahu berapa data yang lebih kecil dari $p$. Jadi kita tahu di sisi mana yang ke-$k$ berada, dan cukup melanjutkan di sisi itu. Kalau $p$ kebetulan yang terkecil, hanya satu data yang terbuang, dan kerjanya menjadi kuadratik. Pada tahun 1973 ditemukan sebuah cara untuk memilih pembagi yang **dijamin** baik. ¦ After that split we know how many items are smaller than $p$. So we know on which side the $k$-th lies, and only need to continue on that side. If $p$ happens to be the smallest, only one item is dropped, and the work becomes quadratic. In 1973 a way was found to choose a pivot that is **guaranteed** to be good.
{! (Median dari median) Bagi $n$ data dalam kelompok berisi 5, ambil median tiap kelompok, lalu cari median dari median itu dengan cara yang sama. Dengan pembagi itu, mencari yang ke-$k$ butuh $O(n)$ langkah, selalu. ¦ (Median of medians) Split $n$ items into groups of 5, take the median of each group, then find the median of these medians the same way. With that pivot, finding the $k$-th takes $O(n)$ steps, always.
. **Asumsi:** semua data berbeda. Pembulatan kita abaikan, karena ia hanya menambah sebuah konstanta. $T(n)$ adalah kerja paling banyak untuk $n$ data. ¦ **Assumption:** all items differ. We ignore rounding, because it only adds a constant. $T(n)$ is the largest work for $n$ items.
. **Langkah 1: berapa yang pasti terbuang?** Pembagi $p$ paling sedikit sebesar separuh dari $\frac n5$ median itu. Setiap median itu lebih besar daripada dua data lagi di kelompoknya. Jadi paling sedikit $3\cdot\frac n{10}$ data tidak lebih besar dari $p$. Menurut simetri sama banyak yang tidak lebih kecil. ¦ **Step 1: how many are sure to go?** The pivot $p$ is at least as large as half of the $\frac n5$ medians. Each of those medians exceeds two more items of its group. So at least $3\cdot\frac n{10}$ items are no larger than $p$. By symmetry equally many are no smaller.
. **Langkah 2: rekurensinya.** Sisi yang dilanjutkan berisi paling banyak $\frac{7n}{10}$ data. Selain itu kita mencari median dari $\frac n5$ median, dan membagi datanya dengan $cn$ langkah: ¦ **Step 2: the recurrence.** The side we continue with holds at most $\frac{7n}{10}$ items. Besides, we find the median of $\frac n5$ medians, and split the items in $cn$ steps:
= T(n)\le T\!\left(\tfrac n5\right)+T\!\left(\tfrac{7n}{10}\right)+cn
. **Langkah 3: selesaikan.** Coba $T(n)\le an$. Itu berlaku kalau $\frac a5+\frac{7a}{10}+c\le a$, jadi kalau $a\ge10c$. $\blacksquare$ ¦ **Step 3: solve.** Try $T(n)\le an$. That holds if $\frac a5+\frac{7a}{10}+c\le a$, so if $a\ge10c$. $\blacksquare$
. **Artinya.** Yang menentukan adalah $\frac15+\frac7{10}<1$. Kedua masalah yang lebih kecil bersama-sama lebih kecil daripada masalah yang semula, jadi kerjanya mengecil seperti deret geometri. ¦ **What it means.** What decides is $\frac15+\frac7{10}<1$. The two smaller problems together are smaller than the original, so the work shrinks like a geometric series.
. **Batas berlakunya:** konstantanya besar. Pembagi yang dipilih acak rata-rata lebih cepat, dan hanya dengan peluang yang sangat kecil ia sering buruk. ¦ **Where it stops:** the constant is large. A pivot chosen at random is faster on average, and only with tiny probability is it often bad.
}
{= Apakah cara ini juga berhasil dengan kelompok berisi 3? Dan dengan 7? ¦ Does this method also work with groups of 3? And with 7?
. **Kelompok berisi 3.** Ada $\frac n3$ median, dan yang pasti terbuang $2\cdot\frac n6=\frac n3$. Jadi pecahannya $\frac13+\frac23=1$. Itu tidak di bawah 1, dan kerjanya menjadi $n\log n$. ¦ **Groups of 3.** There are $\frac n3$ medians, and $2\cdot\frac n6=\frac n3$ are sure to go. So the fractions are $\frac13+\frac23=1$. That is not below 1, and the work becomes $n\log n$.
. **Kelompok berisi 7.** Yang pasti terbuang $4\cdot\frac n{14}=\frac{2n}7$. Pecahannya $\frac17+\frac57=\frac67<1$, jadi cara ini berhasil. ¦ **Groups of 7.** $4\cdot\frac n{14}=\frac{2n}7$ are sure to go. The fractions are $\frac17+\frac57=\frac67<1$, so the method works.
}
# Ringkasan ¦ Summary
| Istilah atau rumus ¦ Term or formula | Artinya ¦ Meaning |
| Stabil ¦ Stable | Data dengan digit yang sama tetap di urutan semula ¦ Items with equal digits keep their order |
| $\lceil\frac wd\rceil(n+2^d)$ | Kerja radix sort: $w$ bit, $d$ bit per digit ¦ Work of radix sort: $w$ bits, $d$ bits per digit |
| Pembagi ¦ Pivot | Data yang membagi yang lain menjadi dua sisi ¦ The item that splits the others into two sides |
| $T(\alpha n)+T(\beta n)+cn$ | Linear kalau $\alpha+\beta<1$ ¦ Linear if $\alpha+\beta<1$ |
# Tantangan ¦ Challenges
{ **Yang terkecil dan yang terbesar sekaligus.** Cari yang terkecil **dan** yang terbesar dari $n$ data, dengan $n$ genap, dengan $\frac{3n}2-2$ perbandingan. Buktikan bahwa kurang dari itu tidak cukup. ¦ **The smallest and the largest at once.** Find the smallest **and** the largest of $n$ items, with $n$ even, using $\frac{3n}2-2$ comparisons. Prove that fewer are not enough.
. **Caranya.** Bandingkan data berpasangan: $\frac n2$ perbandingan. Cari yang terkecil di antara yang kalah, dan yang terbesar di antara yang menang: masing-masing $\frac n2-1$. ¦ **The method.** Compare the items in pairs: $\frac n2$ comparisons. Find the smallest among the losers, and the largest among the winners: $\frac n2-1$ each.
. **Apa yang harus diketahui?** Setiap data kecuali yang terbesar harus pernah kalah, dan setiap data kecuali yang terkecil harus pernah menang. Jadi $2n-2$ "tanda" harus terkumpul. ¦ **What must be known?** Every item except the largest must have lost once, and every item except the smallest must have won once. So $2n-2$ "marks" must be collected.
. **Seorang lawan yang menjawab dengan cerdik.** Dua data yang belum pernah dibandingkan memberi dua tanda baru, dan itu terjadi paling banyak $\frac n2$ kali. Di semua perbandingan lain lawan bisa memilih jawaban yang memberi paling banyak satu tanda baru: yang pernah menang dibiarkan menang lagi, dan yang pernah kalah dibiarkan kalah lagi. ¦ **An opponent who answers cleverly.** Two items never compared before give two new marks, and that happens at most $\frac n2$ times. In all other comparisons the opponent can choose an answer that gives at most one new mark: an earlier winner wins again, and an earlier loser loses again.
. **Hitung.** Dibutuhkan paling sedikit $\frac n2+(2n-2-n)=\frac{3n}2-2$ perbandingan. $\blacksquare$ ¦ **Count.** At least $\frac n2+(2n-2-n)=\frac{3n}2-2$ comparisons are needed. $\blacksquare$
}
{ **Juara kedua.** Cari yang terbesar kedua dari $n=2^k$ data dengan $n+k-2$ perbandingan. Pakai sebuah turnamen dengan sistem gugur. ¦ **The runner-up.** Find the second largest of $n=2^k$ items with $n+k-2$ comparisons. Use a knockout tournament.
. **Siapa yang bisa menjadi yang kedua?** Turnamen itu butuh $n-1$ perbandingan. Yang terbesar kedua pasti pernah kalah, dan ia hanya bisa kalah dari sang juara. Sang juara mengalahkan $k$ lawan, satu di setiap babak. ¦ **Who can be second?** The tournament takes $n-1$ comparisons. The second largest must have lost, and can only have lost to the champion. The champion beat $k$ opponents, one in every round.
. **Selesaikan.** Yang terbesar dari $k$ lawan itu butuh $k-1$ perbandingan lagi, jadi seluruhnya $n+k-2$. Untuk 1024 data itu 1032, sedangkan mencari dua kali butuh 2045. $\blacksquare$ ¦ **Finish.** The largest of those $k$ opponents takes $k-1$ more comparisons, so $n+k-2$ in all. For 1024 items that is 1032, while searching twice takes 2045. $\blacksquare$
}
{ **Seberapa jauh dari terurut?** Sebuah **pasangan terbalik** adalah dua tempat $i<j$ dengan $x_i>x_j$. Hitung banyaknya pasangan terbalik dari $n$ data dalam $O(n\log n)$. ¦ **How far from sorted?** An **inversion** is a pair of places $i<j$ with $x_i>x_j$. Count the inversions among $n$ items in $O(n\log n)$.
. **Hitung di dalam merge sort.** Kalau saat menggabungkan sebuah data dari bagian kanan diambil lebih dulu, ia terbalik dengan **semua** data yang masih tersisa di bagian kiri. Tambahkan banyaknya data itu. ¦ **Count inside merge sort.** If during merging an item from the right part is taken first, it is inverted with **all** items still left in the left part. Add their number.
. **Mengapa itu tepat?** Setiap pasangan terbalik dipisahkan ke kiri dan kanan di tepat satu tingkat dari rekursinya. Jadi ia dihitung tepat satu kali. $\blacksquare$ ¦ **Why is this exact?** Every inversion is separated into left and right at exactly one level of the recursion. So it is counted exactly once. $\blacksquare$
}
? Mengapa setiap putaran radix sort harus stabil? ¦ Why must every pass of radix sort be stable?
+ Supaya urutan menurut digit yang lebih rendah tidak rusak ¦ So that the order by the lower digits is not destroyed
- Supaya setiap putaran lebih cepat ¦ So that every pass is faster
- Supaya dibutuhkan lebih sedikit memori ¦ So that less memory is needed
- Supaya bilangan negatif juga bisa diurutkan ¦ So that negative numbers can be sorted too
^ Buktinya memakai kestabilan untuk data dengan digit yang sama. ¦ The proof uses stability for items with equal digits.
? Berapa putaran yang dibutuhkan radix sort untuk bilangan 64 bit dengan 11 bit per digit? ¦ How many passes does radix sort need for 64-bit numbers with 11 bits per digit?
+ 6
- 5
- 11
- 64
^ $\lceil64/11\rceil=\lceil5.8\rceil$.
? Apakah radix sort melanggar batas $\log_2n!$ untuk pengurutan? ¦ Does radix sort break the limit $\log_2n!$ for sorting?
+ Tidak, karena batas itu hanya berlaku untuk pengurutan dengan perbandingan ¦ No, because that limit only holds for sorting by comparison
- Ya, jadi batas itu salah ¦ Yes, so that limit is wrong
- Ya, tetapi hanya untuk $n$ yang kecil ¦ Yes, but only for small $n$
- Tidak, karena radix sort juga membandingkan ¦ No, because radix sort compares too
^ Radix sort memakai digit langsung sebagai alamat sebuah kotak. ¦ Radix sort uses a digit directly as the address of a box.
? Median dari median dipakai dengan kelompok berisi 9. Paling banyak berapa bagian dari data yang tersisa sesudah satu pembagian? ¦ Median of medians is used with groups of 9. At most what share of the items remains after one split?
+ $\frac{13}{18}$
- $\frac79$
- $\frac7{10}$
- $\frac12$
^ Separuh dari $\frac n9$ kelompok membuang 5 data, jadi $5\cdot\frac1{18}$ pasti terbuang. ¦ Half of the $\frac n9$ groups drop 5 items each, so $5\cdot\frac1{18}$ is sure to go.
? $T(n)=T(\frac n4)+T(\frac n2)+n$. Bagaimana $T(n)$ tumbuh? ¦ $T(n)=T(\frac n4)+T(\frac n2)+n$. How does $T(n)$ grow?
+ Seperti $n$ ¦ Like $n$
- Seperti $n\log n$ ¦ Like $n\log n$
- Seperti $n^{3/4}$ ¦ Like $n^{3/4}$
- Seperti $n^2$ ¦ Like $n^2$
^ $\frac14+\frac12<1$, jadi $T(n)\le4n$. ¦ $\frac14+\frac12<1$, so $T(n)\le4n$.
? Paling sedikit berapa perbandingan dibutuhkan untuk menemukan yang terkecil dan yang terbesar dari 100 data? ¦ What is the smallest number of comparisons needed to find both the smallest and the largest of 100 items?
+ 148
- 198
- 150
- 99
^ $\frac{3n}2-2=150-2$.
`),

lesson('ag-hash', 'ag-data', 'Hash yang boleh dipercaya ¦ Hashing you can trust', 'Bab ini menjelaskan tabel hash, membuktikan mengapa fungsinya harus dipilih secara acak, dan membahas filter Bloom yang memakai sangat sedikit memori. ¦ This chapter explains hash tables, proves why their function must be chosen at random, and discusses the Bloom filter, which uses very little memory.', String.raw`
. Sebuah kamus dengan sejuta kata: apakah kata ini ada di dalamnya? Pencarian biner menjawabnya dengan 20 perbandingan. Bisakah kita langsung menghitung di mana kata itu harus berada? ¦ A dictionary with a million words: is this word in it? Binary search answers with 20 comparisons. Can we directly compute where the word must be?
: Fungsi hash ¦ Hash function :: Fungsi $h$ yang memberi setiap kunci yang mungkin sebuah tempat dari 0 sampai $m-1$. ¦ A function $h$ that gives every possible key a place from 0 to $m-1$.
: Tabel hash ¦ Hash table :: Sebuah larik dengan $m$ tempat. Kunci $x$ disimpan di tempat $h(x)$. Kalau beberapa kunci jatuh di tempat yang sama, mereka disimpan di sebuah daftar di sana. ¦ An array of $m$ places. The key $x$ is stored at place $h(x)$. If several keys fall on the same place, they are kept in a list there.
: Tabrakan ¦ Collision :: Dua kunci yang berbeda dengan $h(x)=h(y)$. ¦ Two different keys with $h(x)=h(y)$.
. Pencarian membutuhkan satu perhitungan $h(x)$, dan sesudah itu melihat daftar di tempat itu. Jadi semuanya bergantung pada panjang daftar itu. Kalau kuncinya tersebar merata, rata-rata ada $\frac nm$ kunci di setiap tempat, dengan $n$ banyaknya kunci. ¦ A search takes one computation of $h(x)$, and after that a look through the list at that place. So everything depends on the length of that list. If the keys are spread evenly, there are $\frac nm$ keys at every place on average, with $n$ the number of keys.
# Mengocok fungsinya ¦ Shuffling the function
. "Rata-rata $O(1)$" di banyak buku berarti rata-rata untuk **data** yang acak. Tetapi data yang nyata tidak acak, dan kadang dipilih oleh seorang penyerang yang ingin membuat sebuah server lambat. ¦ "$O(1)$ on average" in many books means averaged over random **data**. But real data is not random, and sometimes it is picked by an attacker who wants to slow a server down.
. Untuk fungsi yang tetap, penyerang selalu bisa menang. Sebut $U$ himpunan semua kunci yang mungkin. Kunci-kunci itu dibagikan ke $m$ tempat, jadi ada tempat yang menerima paling sedikit $\frac{|U|}m$ kunci. Kalau $|U|>nm$, penyerang bisa memilih $n$ kunci yang semuanya jatuh di sana. Obatnya adalah membuat **fungsinya** yang acak. ¦ Against a fixed function the attacker can always win. Call $U$ the set of all possible keys. Those keys are shared among $m$ places, so some place receives at least $\frac{|U|}m$ keys. If $|U|>nm$, the attacker can pick $n$ keys that all fall there. The cure is to make the **function** random.
{! (Carter dan Wegman, 1977) Ambil prima $p>|U|$, lalu $a\in\{1..p-1\}$ dan $b\in\{0..p-1\}$ secara acak. Untuk $h(x)=((ax+b)\bmod p)\bmod m$ dan dua kunci berbeda, $P(h(x)=h(y))\le\frac1m$. ¦ (Carter and Wegman, 1977) Take a prime $p>|U|$, then $a\in\{1..p-1\}$ and $b\in\{0..p-1\}$ at random. For $h(x)=((ax+b)\bmod p)\bmod m$ and two different keys, $P(h(x)=h(y))\le\frac1m$.
. **Asumsi:** kuncinya bilangan dari 0 sampai $|U|-1$. $a$ dan $b$ dipilih **sesudah** kuncinya tetap, atau disembunyikan dari orang yang memilih kuncinya. $\bmod$ berarti sisa pembagian. ¦ **Assumption:** the keys are numbers from 0 to $|U|-1$. $a$ and $b$ are chosen **after** the keys are fixed, or hidden from whoever picks the keys. $\bmod$ means the remainder of a division.
. **Langkah 1: sebelum $\bmod m$ tidak ada tabrakan.** Tulis $r=ax+b$ dan $s=ay+b$, modulo $p$. Karena $p$ prima, $r-s=a(x-y)$ tidak nol modulo $p$, jadi $r\ne s$. ¦ **Step 1: before the $\bmod m$ there is no collision.** Write $r=ax+b$ and $s=ay+b$, modulo $p$. As $p$ is prime, $r-s=a(x-y)$ is not zero modulo $p$, so $r\ne s$.
. **Langkah 2: semua pasangan sama mungkin.** Dari $(r,s)$ kita bisa menghitung kembali $(a,b)$ dengan tepat satu cara. Jadi $(r,s)$ merata di semua $p(p-1)$ pasangan yang berbeda. ¦ **Step 2: all pairs are equally likely.** From $(r,s)$ we can compute $(a,b)$ back in exactly one way. So $(r,s)$ is uniform over all $p(p-1)$ pairs of different values.
. **Langkah 3: hitung pasangan yang bertabrakan.** Untuk $r$ yang tetap ada paling banyak $\left\lceil\frac pm\right\rceil-1\le\frac{p-1}m$ nilai $s\ne r$ dengan sisa yang sama modulo $m$. Bagi dengan $p-1$ nilai $s$ yang mungkin. $\blacksquare$ ¦ **Step 3: count the colliding pairs.** For a fixed $r$ there are at most $\left\lceil\frac pm\right\rceil-1\le\frac{p-1}m$ values $s\ne r$ with the same remainder modulo $m$. Divide by the $p-1$ possible values of $s$. $\blacksquare$
. **Artinya.** Sebuah kunci rata-rata berbagi tempatnya dengan paling banyak $\frac nm$ dari $n$ kunci yang lain. Sebuah pencarian butuh rata-rata paling banyak $1+\frac nm$ langkah, untuk **data apa pun**. Keluarga fungsi seperti ini disebut **universal**. ¦ **What it means.** A key shares its place with at most $\frac nm$ of $n$ other keys on average. A search takes at most $1+\frac nm$ steps on average, for **any data**. A family of functions like this is called **universal**.
. **Batas berlakunya:** ini sebuah harapan. Kalau seorang penyerang bisa mengetahui $a$ dan $b$, misalnya dengan mengukur waktu jawaban, ia bisa memilih kunci yang bertabrakan lagi. ¦ **Where it stops:** this is an expectation. If an attacker can learn $a$ and $b$, for instance by timing the answers, colliding keys can be picked again.
}
. Program berikut membandingkan fungsi yang tetap $x\bmod m$ dengan fungsi acak seperti di atas. Bagian keduanya tentang filter Bloom, yang kita bahas nanti di bab ini. ¦ The following program compares the fixed function $x\bmod m$ with a random function as above. Its second part is about the Bloom filter, which we discuss later in this chapter.
$ hash.py
> hash
. Kelipatan dari 1024 merusak ‹x mod m›: semuanya jatuh di satu tempat, dengan setengah juta pasangan yang bertabrakan. Untuk fungsi yang acak data itu sama baiknya dengan data yang lain. ¦ Multiples of 1024 ruin ‹x mod m›: all of them fall on one place, with half a million colliding pairs. For the random function that data is as good as any other.
. Kalau semua kunci diketahui sebelumnya, misalnya kata kunci sebuah bahasa pemrograman, kita bahkan bisa menghilangkan semua tabrakan. ¦ If all keys are known beforehand, such as the keywords of a programming language, we can even remove all collisions.
{! (Tanpa tabrakan sama sekali) Untuk $n$ kunci yang tetap dan $m=n^2$ tempat, fungsi acak seperti itu bebas tabrakan dengan peluang lebih dari $\frac12$. ¦ (No collisions at all) For $n$ fixed keys and $m=n^2$ places, such a random function has no collisions with probability more than $\frac12$.
. **Asumsi:** semua kunci diketahui di muka, dan fungsinya dari keluarga yang universal. ¦ **Assumption:** all keys are known in advance, and the function comes from a universal family.
. **Langkah 1: rata-ratanya.** Ada $\binom n2$ pasangan, dan setiap pasangan bertabrakan dengan peluang paling besar $\frac1{n^2}$. Jadi rata-rata banyaknya pasangan yang bertabrakan kurang dari $\frac12$. ¦ **Step 1: the mean.** There are $\binom n2$ pairs, and every pair collides with probability at most $\frac1{n^2}$. So the mean number of colliding pairs is less than $\frac12$.
. **Langkah 2: dari rata-rata ke peluang.** Menurut [pertidaksamaan Markov](#/math/lessons/pr-besar) peluang bahwa ada satu atau lebih juga kurang dari $\frac12$. $\blacksquare$ ¦ **Step 2: from the mean to a probability.** By [Markov’s inequality](#/math/lessons/pr-besar) the probability of one or more is also less than $\frac12$. $\blacksquare$
. **Artinya.** Kita mencoba fungsi yang acak sampai satu di antaranya bebas tabrakan. Itu butuh rata-rata kurang dari dua percobaan. Sesudah itu setiap pencarian **pasti** butuh satu langkah. ¦ **What it means.** We try random functions until one of them has no collisions. That takes fewer than two tries on average. After that every search **surely** takes one step.
. **Batas berlakunya:** $n^2$ tempat itu banyak. Dengan dua lapis, yaitu sebuah tabel kecil tanpa tabrakan di setiap tempat dari tabel yang pertama, $O(n)$ memori cukup. Tabel seperti itu cocok untuk perangkat keras dengan daftar kunci yang tetap. ¦ **Where it stops:** $n^2$ places are many. With two levels, that is a small collision-free table at every place of the first table, $O(n)$ memory is enough. Such tables suit hardware with a fixed list of keys.
}
{= Kita menyimpan 40 kata kunci di sebuah tabel satu lapis tanpa tabrakan. Berapa tempat yang menurut teorema itu cukup? Bagaimana kalau kita hanya mau 200 tempat? ¦ We store 40 keywords in a one-level table without collisions. How many places are enough by that theorem? What if we want only 200 places?
. **Menurut teorema.** $40^2=1600$ tempat. Ada $\binom{40}2=780$ pasangan, jadi setiap percobaan berhasil dengan peluang lebih dari $1-\frac{780}{1600}=51\%$. ¦ **By the theorem.** $40^2=1600$ places. There are $\binom{40}2=780$ pairs, so every try succeeds with probability more than $1-\frac{780}{1600}=51\%$.
. **Dengan 200 tempat.** Rata-rata ada $\frac{780}{200}=3.9$ pasangan yang bertabrakan. Untuk fungsi yang benar-benar acak peluang bahwa tidak ada satu pun kira-kira $e^{-3.9}\approx2\%$. Dihitung dengan tepat hasilnya 1.5%. ¦ **With 200 places.** On average $\frac{780}{200}=3.9$ pairs collide. For a truly random function the probability of none is about $e^{-3.9}\approx2\%$. Computed exactly it is 1.5%.
. **Artinya.** Dibutuhkan puluhan percobaan. Itu masih murah, karena kita mencarinya hanya sekali. ¦ **What it means.** Dozens of tries are needed. That is still cheap, because we search for the function only once.
}
# Filter Bloom ¦ The Bloom filter
. Kadang jawaban "mungkin ada" sudah cukup, asalkan jawaban "tidak ada" selalu benar. Contohnya sebelum mencari di sebuah disk yang lambat: kalau kita tahu bahwa kuncinya pasti tidak ada, pencarian itu bisa dilewati. ¦ Sometimes the answer "perhaps present" is enough, as long as the answer "absent" is always right. An example is before searching on a slow disk: if we know that the key is surely absent, that search can be skipped.
: Filter Bloom ¦ Bloom filter :: Sebuah larik dari $m$ bit yang mulai dengan 0, dan $k$ fungsi hash. Untuk menambah sebuah kunci, $k$ bit yang ditunjuk oleh fungsi-fungsi itu dibuat 1. Sebuah kunci "mungkin ada" kalau semua $k$ bitnya 1, dan selain itu "tidak ada". ¦ An array of $m$ bits that start at 0, and $k$ hash functions. To add a key, the $k$ bits that the functions point to are set to 1. A key is "perhaps present" if all its $k$ bits are 1, and otherwise "absent".
. Sebuah jawaban salah hanya bisa berupa "mungkin ada" untuk kunci yang tidak ada, karena bitnya sudah dinyalakan oleh kunci yang lain. Berapa sering itu terjadi, dan berapa $k$ yang terbaik? ¦ A wrong answer can only be a "perhaps present" for a key that is absent, because its bits were already set by other keys. How often does that happen, and what is the best $k$?
{! (Ukuran terbaik) Dengan $c=\frac mn$ bit per kunci, peluang jawaban salah kira-kira $\left(1-e^{-k/c}\right)^k$. Itu paling kecil di $k=c\ln2$, dan nilainya $2^{-k}=0.6185^c$. ¦ (The best size) With $c=\frac mn$ bits per key, the probability of a wrong answer is about $\left(1-e^{-k/c}\right)^k$. It is least at $k=c\ln2$, where it is $2^{-k}=0.6185^c$.
. **Asumsi:** fungsi-fungsinya acak dan saling bebas, dan $m$ besar. $k$ kita perlakukan sebagai bilangan real. ¦ **Assumption:** the functions are random and independent, and $m$ is large. We treat $k$ as a real number.
. **Langkah 1: sebuah bit masih 0** dengan peluang $q=\left(1-\frac1m\right)^{kn}\approx e^{-k/c}$, karena $kn$ kali sebuah bit yang acak dibuat 1. Kunci yang tidak ada lolos kalau semua $k$ bitnya 1, dengan peluang $(1-q)^k$. ¦ **Step 1: a bit is still 0** with probability $q=\left(1-\frac1m\right)^{kn}\approx e^{-k/c}$, because a random bit is set to 1 $kn$ times. An absent key passes if all its $k$ bits are 1, with probability $(1-q)^k$.
. **Langkah 2: minimumkan logaritmanya.** Karena $k=-c\ln q$, logaritmanya $-c\,\ln q\,\ln(1-q)$. Hasil kali $\ln q\,\ln(1-q)$ tidak berubah kalau $q$ dan $1-q$ ditukar, dan ia paling besar di $q=\frac12$. Jadi $e^{-k/c}=\frac12$, dan $k=c\ln2$. $\blacksquare$ ¦ **Step 2: minimise the logarithm.** As $k=-c\ln q$, the logarithm is $-c\,\ln q\,\ln(1-q)$. The product $\ln q\,\ln(1-q)$ does not change if $q$ and $1-q$ are swapped, and it is largest at $q=\frac12$. So $e^{-k/c}=\frac12$, and $k=c\ln2$. $\blacksquare$
. **Artinya.** Di ukuran yang terbaik separuh dari bitnya 1. Setiap bit tambahan per kunci mengalikan peluang salahnya dengan 0.62. ¦ **What it means.** At the best size half of the bits are 1. Every extra bit per key multiplies the error probability by 0.62.
. **Batas berlakunya:** sebuah kunci tidak bisa dihapus, karena bitnya mungkin juga milik kunci yang lain. ¦ **Where it stops:** a key cannot be removed, because its bits may also belong to other keys.
}
{= Kita menerima 1% jawaban yang salah. Berapa bit per kunci dan berapa fungsi yang dibutuhkan? ¦ We accept 1% wrong answers. How many bits per key and how many functions are needed?
. **Fungsinya.** $2^{-k}=0.01$ memberi $k=\log_2100=6.64$, jadi 7 fungsi. ¦ **The functions.** $2^{-k}=0.01$ gives $k=\log_2100=6.64$, so 7 functions.
. **Memorinya.** $c=\frac k{\ln2}=9.59$ bit per kunci. Menyimpan sebuah kunci 64 bit sendiri butuh hampir tujuh kali lebih banyak. ¦ **The memory.** $c=\frac k{\ln2}=9.59$ bits per key. Storing a 64-bit key itself takes almost seven times as much.
. **Pemakaiannya.** Prosesor memakai filter seperti ini untuk melewati pencarian di sebuah cache yang pasti tidak punya datanya. ¦ **Its use.** Processors use filters like this to skip a search in a cache that surely does not have the data.
}
& ag-bloom $\log_{10}$ peluang jawaban salah terhadap banyaknya fungsi. Penggeser: bit per kunci. ¦ $\log_{10}$ of the probability of a wrong answer against the number of functions. Slider: bits per key.
# Ringkasan ¦ Summary
| Lambang atau istilah ¦ Symbol or term | Artinya ¦ Meaning |
| $h(x)$ | Tempat untuk kunci $x$, dari 0 sampai $m-1$ ¦ The place of the key $x$, from 0 to $m-1$ |
| Universal ¦ Universal family | Dua kunci bertabrakan dengan peluang paling besar $\frac1m$ ¦ Two keys collide with probability at most $\frac1m$ |
| $1+\frac nm$ | Langkah rata-rata untuk satu pencarian ¦ Mean number of steps for one search |
| $m=n^2$ | Cukup untuk tabel tanpa tabrakan ¦ Enough for a table without collisions |
| $k=c\ln2$ | Banyaknya fungsi terbaik untuk $c$ bit per kunci ¦ Best number of functions for $c$ bits per key |
# Tantangan ¦ Challenges
{ **Menghitung pasangan.** Diberikan $n$ bilangan $x_1,\dots,x_n$ dan sebuah bilangan $s$. Hitung banyaknya pasangan $i<j$ dengan $x_i+x_j=s$, dalam $O(n)$ langkah sebagai harapan. ¦ **Counting pairs.** Given are $n$ numbers $x_1,\dots,x_n$ and a number $s$. Count the pairs $i<j$ with $x_i+x_j=s$, in $O(n)$ expected steps.
. **Caranya.** Jalan dari kiri ke kanan, dan simpan di sebuah tabel hash berapa kali setiap nilai sudah muncul. Untuk $x_j$ tambahkan dulu hitungan dari nilai $s-x_j$. Baru sesudah itu masukkan $x_j$ ke tabel. ¦ **The method.** Walk from left to right, and keep in a hash table how often every value has occurred so far. For $x_j$ first add the count of the value $s-x_j$. Only after that insert $x_j$ into the table.
. **Mengapa itu benar?** Setiap pasangan dihitung tepat sekali, yaitu saat anggota kanannya dilewati. $\blacksquare$ ¦ **Why is it right?** Every pair is counted exactly once, namely when its right member is passed. $\blacksquare$
}
{ **Potongan yang berulang.** Diberikan sebuah teks dengan $n$ huruf dan sebuah panjang $L$. Tentukan apakah ada potongan sepanjang $L$ yang muncul dua kali, dalam $O(n)$ langkah sebagai harapan, tanpa menyimpan potongan-potongannya. ¦ **A repeated piece.** Given are a text of $n$ letters and a length $L$. Decide whether some piece of length $L$ occurs twice, in $O(n)$ expected steps, without storing the pieces.
. **Hash yang bergeser.** Baca sebuah potongan sebagai bilangan dalam basis $B$, modulo sebuah prima $p$, dengan setiap huruf sebagai satu digit. Kalau potongannya digeser satu huruf, hashnya menjadi $H_{i+1}=(H_i-x_iB^{L-1})B+x_{i+L}$. Itu $O(1)$ langkah. ¦ **A rolling hash.** Read a piece as a number in base $B$, modulo a prime $p$, with every letter as one digit. If the piece shifts by one letter, its hash becomes $H_{i+1}=(H_i-x_iB^{L-1})B+x_{i+L}$. That takes $O(1)$ steps.
. **Cari yang sama.** Simpan setiap $H$ bersama tempatnya di sebuah tabel hash. Kalau sebuah $H$ sudah ada, bandingkan huruf-hurufnya. ¦ **Look for equal ones.** Store every $H$ with its place in a hash table. If an $H$ is already there, compare the letters.
. **Seberapa sering itu sia-sia?** Untuk dua potongan yang berbeda, selisih hashnya adalah polinom dalam $B$ dengan derajat paling besar $L-1$. Polinom itu punya paling banyak $L-1$ akar. Dengan $B$ yang acak peluang hash yang sama kurang dari $\frac Lp$. $\blacksquare$ ¦ **How often is that in vain?** For two different pieces, the difference of the hashes is a polynomial in $B$ of degree at most $L-1$. That polynomial has at most $L-1$ roots. With a random $B$ the probability of equal hashes is less than $\frac Lp$. $\blacksquare$
}
{ **Dua pilihan.** $n$ bola dilempar ke $n$ kotak. Kalau setiap bola memilih sebuah kotak secara acak, kotak yang terpenuh berisi sekitar $\frac{\ln n}{\ln\ln n}$ bola. Kalau setiap bola melihat **dua** kotak yang acak dan memilih yang lebih kosong, isinya hanya sekitar $\log_2\ln n$. Beri alasan mengapa. ¦ **Two choices.** $n$ balls are thrown into $n$ bins. If every ball picks a bin at random, the fullest bin holds about $\frac{\ln n}{\ln\ln n}$ balls. If every ball looks at **two** random bins and takes the emptier one, the fullest holds only about $\log_2\ln n$. Give a reason why.
. **Satu tingkat ke atas.** Sebut $\beta_i$ bagian dari kotak yang berisi paling sedikit $i$ bola. Sebuah bola membuat kotak dengan $i+1$ bola hanya kalau **kedua** kotak yang dilihatnya sudah berisi paling sedikit $i$, dengan peluang $\beta_i^2$. Jadi kira-kira $\beta_{i+1}\le\beta_i^2$. ¦ **One level up.** Call $\beta_i$ the share of bins that hold at least $i$ balls. A ball makes a bin with $i+1$ balls only if **both** bins it looks at already hold at least $i$, with probability $\beta_i^2$. So roughly $\beta_{i+1}\le\beta_i^2$.
. **Dikuadratkan berulang kali.** $\beta_{i+j}\approx\beta_i^{2^j}$, dan itu di bawah $\frac1n$ sesudah $j\approx\log_2\ln n$ tingkat. Dengan satu pilihan setiap tingkat hanya memberi sebuah faktor sekitar $\frac1i$. ¦ **Squared again and again.** $\beta_{i+j}\approx\beta_i^{2^j}$, and that is below $\frac1n$ after $j\approx\log_2\ln n$ levels. With one choice every level only gives a factor of about $\frac1i$.
. **Artinya.** Untuk sejuta bola kotak yang terpenuh berisi sekitar 9 bola dengan satu pilihan, dan sekitar 4 dengan dua pilihan. Ini sebuah alasan, bukan bukti yang lengkap. $\blacksquare$ ¦ **What it means.** For a million balls the fullest bin holds about 9 balls with one choice, and about 4 with two. This is a reason, not a complete proof. $\blacksquare$
}
? Mengapa sebuah fungsi hash sebaiknya dipilih secara acak? ¦ Why should a hash function be chosen at random?
+ Untuk setiap fungsi yang tetap ada data yang membuat semua kunci bertabrakan ¦ For every fixed function some data makes all keys collide
- Fungsi yang tetap dihitung lebih lambat ¦ A fixed function is slower to compute
- Fungsi yang tetap membutuhkan lebih banyak memori ¦ A fixed function needs more memory
- Supaya kuncinya disimpan dalam urutan ¦ So that the keys are stored in order
^ Kalau himpunan kunci yang mungkin cukup besar, ada tempat yang menerima sangat banyak kunci. ¦ If the set of possible keys is large enough, some place receives very many keys.
? 1000 kunci disimpan di 2000 tempat dengan fungsi dari keluarga universal. Kira-kira paling banyak berapa pasangan yang bertabrakan, rata-rata? ¦ 1000 keys are stored in 2000 places with a function from a universal family. Roughly at most how many pairs collide, on average?
+ 250
- 500
- 0.5
- 1000
^ $\binom{1000}2\cdot\frac1{2000}=\frac{1000\cdot999}{2\cdot2000}$.
? Sebuah filter Bloom menjawab "tidak ada" untuk sebuah kunci. Apa artinya? ¦ A Bloom filter answers "absent" for a key. What does that mean?
+ Kuncinya pasti tidak ada ¦ The key is surely absent
- Kuncinya mungkin ada ¦ The key is perhaps present
- Kuncinya ada dengan peluang 1% ¦ The key is present with probability 1%
- Filternya sudah penuh ¦ The filter is full
^ Menambah sebuah kunci selalu menyalakan semua bitnya. Jadi kalau satu bit masih 0, kunci itu tidak pernah ditambahkan. ¦ Adding a key always sets all its bits. So if one bit is still 0, that key was never added.
? Berapa bagian dari bit sebuah filter Bloom yang bernilai 1 di ukuran yang terbaik? ¦ What share of the bits of a Bloom filter is 1 at the best size?
+ $\frac12$
- $\ln2$
- $\frac1k$
- $\frac1e$
^ Peluang salahnya paling kecil di $q=\frac12$. ¦ The error probability is least at $q=\frac12$.
? Mengapa $m=n^2$ tempat cukup untuk menemukan sebuah tabel tanpa tabrakan? ¦ Why are $m=n^2$ places enough to find a table without collisions?
+ Rata-rata kurang dari $\frac12$ pasangan yang bertabrakan ¦ Fewer than $\frac12$ pairs collide on average
- Setiap kunci mendapat $n$ tempat sendiri ¦ Every key gets $n$ places of its own
- Sebuah prima selalu lebih kecil dari $n^2$ ¦ A prime is always smaller than $n^2$
- Fungsinya selalu satu-satu ¦ The function is always one-to-one
^ $\binom n2\cdot\frac1{n^2}<\frac12$. Ini paradoks ulang tahun yang dibaca dari arah lain. ¦ $\binom n2\cdot\frac1{n^2}<\frac12$. This is the birthday paradox read the other way.
? Seseorang menghapus sebuah kunci dari filter Bloom dengan membuat $k$ bitnya 0. Apa yang salah? ¦ Someone removes a key from a Bloom filter by setting its $k$ bits to 0. What goes wrong?
+ Kunci lain bisa ikut dilaporkan "tidak ada" ¦ Other keys may be reported "absent" too
- Filternya menjadi lebih lambat ¦ The filter gets slower
- Tidak ada yang salah ¦ Nothing goes wrong
- Peluang salahnya menjadi 1 ¦ The error probability becomes 1
^ Satu bit bisa dipakai bersama oleh beberapa kunci. ¦ One bit may be shared by several keys.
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
