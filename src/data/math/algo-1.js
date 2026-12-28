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


lesson('ag-avl', 'ag-data', 'Pohon yang tetap seimbang ¦ Trees that stay balanced', 'Bab ini menjelaskan pohon pencarian yang memperbaiki dirinya sendiri, membuktikan bahwa tingginya selalu logaritmik, dan menunjukkan cara menyimpan informasi tambahan di dalamnya. ¦ This chapter explains search trees that repair themselves, proves that their height is always logarithmic, and shows how to store extra information in them.', String.raw`
. Sebuah [tabel hash](#/math/lessons/ag-hash) cepat menjawab apakah sebuah kunci ada, tetapi ia tidak mengenal urutan. Di tata letak sebuah chip kita sering bertanya hal lain: kabel mana yang paling dekat di sebelah kiri kabel ini? Untuk itu data harus tetap terurut, juga saat data ditambah dan dihapus. ¦ A [hash table](#/math/lessons/ag-hash) quickly answers whether a key is present, but it knows no order. In the layout of a chip we often ask something else: which wire is nearest on the left of this wire? For that the data must stay in order, also while items are added and removed.
# Pohon pencarian ¦ Search trees
: Pohon biner ¦ Binary tree :: Simpul-simpul yang masing-masing punya paling banyak dua anak, kiri dan kanan. Simpul paling atas disebut akar, dan simpul tanpa anak disebut daun. Sebuah simpul bersama semua yang ada di bawahnya disebut subpohon. ¦ Nodes that each have at most two children, left and right. The top node is called the root, and a node without children is a leaf. A node together with everything below it is called a subtree.
: Pohon pencarian ¦ Search tree :: Pohon biner dengan satu kunci di setiap simpul. Untuk setiap simpul, semua kunci di subpohon kirinya lebih kecil, dan semua kunci di subpohon kanannya lebih besar. ¦ A binary tree with one key at every node. For every node, all keys in its left subtree are smaller, and all keys in its right subtree are larger.
: Tinggi ¦ Height :: Banyaknya simpul di jalur terpanjang dari akar ke sebuah daun. Satu simpul punya tinggi 1, dan pohon yang kosong tinggi 0. ¦ The number of nodes on the longest path from the root to a leaf. A single node has height 1, and an empty tree height 0.
. Mencari sebuah kunci mulai dari akar. Di setiap simpul kita ke kiri kalau kuncinya lebih kecil, dan ke kanan kalau lebih besar. Jadi kerjanya paling banyak setinggi pohonnya. Pohon yang penuh dengan $n$ simpul punya tinggi sekitar $\log_2n$. Tetapi kalau kunci 1, 2, 3, … disisipkan berurutan, setiap kunci menjadi anak kanan dari yang sebelumnya, dan pohonnya hanya sebuah daftar yang panjang. ¦ A search for a key starts at the root. At every node we go left if the key is smaller, and right if it is larger. So the work is at most the height of the tree. A full tree of $n$ nodes has a height of about $\log_2n$. But if the keys 1, 2, 3, … are inserted in order, every key becomes the right child of the one before, and the tree is just a long list.
# Tinggi dan rotasi ¦ Height and rotations
: Pohon AVL ¦ AVL tree :: Pohon pencarian di mana, di **setiap** simpul, tinggi subpohon kiri dan kanan berbeda paling banyak 1. Namanya dari penemunya, Adelson-Velsky dan Landis (1962). ¦ A search tree in which, at **every** node, the heights of the left and right subtree differ by at most 1. It is named after its inventors, Adelson-Velsky and Landis (1962).
{! (Tinggi AVL) Pohon AVL dengan $n$ simpul tingginya kurang dari $1.4405\log_2(n+2)$. ¦ (AVL height) An AVL tree of $n$ nodes is less than $1.4405\log_2(n+2)$ high.
. **Asumsi:** pohonnya memenuhi syarat AVL di setiap simpul. ¦ **Assumption:** the tree satisfies the AVL condition at every node.
. **Langkah 1: pohon yang paling kurus.** Sebut $N_h$ banyaknya simpul yang paling sedikit untuk tinggi $h$. Satu anak dari akar punya tinggi $h-1$, dan anak yang lain paling sedikit $h-2$. Jadi $N_h=N_{h-1}+N_{h-2}+1$, dengan $N_0=0$ dan $N_1=1$. ¦ **Step 1: the thinnest tree.** Call $N_h$ the smallest number of nodes for height $h$. One child of the root has height $h-1$, and the other at least $h-2$. So $N_h=N_{h-1}+N_{h-2}+1$, with $N_0=0$ and $N_1=1$.
. **Langkah 2: bilangan Fibonacci.** $N_h+1$ memenuhi rekurensi Fibonacci, dan dengan $F_1=F_2=1$ didapat $N_h+1=F_{h+2}$. Untuk bilangan itu berlaku $F_k>\frac{\varphi^k}{\sqrt5}-\frac12$, dengan $\varphi=\frac{1+\sqrt5}2=1.618$. ¦ **Step 2: Fibonacci numbers.** $N_h+1$ satisfies the Fibonacci recurrence, and with $F_1=F_2=1$ we get $N_h+1=F_{h+2}$. For those numbers $F_k>\frac{\varphi^k}{\sqrt5}-\frac12$ holds, with $\varphi=\frac{1+\sqrt5}2=1.618$.
. **Langkah 3: ambil logaritmanya.** Karena $n\ge N_h$, ¦ **Step 3: take logarithms.** As $n\ge N_h$,
= n+2>\frac{\varphi^{h+2}}{\sqrt5}\quad\Rightarrow\quad h<\frac{\log_2(n+2)}{\log_2\varphi}+\log_\varphi\sqrt5-2
. $\frac1{\log_2\varphi}=1.4405$, dan $\log_\varphi\sqrt5=1.672$ kurang dari 2. $\blacksquare$ ¦ $\frac1{\log_2\varphi}=1.4405$, and $\log_\varphi\sqrt5=1.672$ is less than 2. $\blacksquare$
. **Artinya.** Dalam kasus yang terburuk pohon AVL hanya 44% lebih tinggi daripada pohon yang sempurna. ¦ **What it means.** In the worst case an AVL tree is only 44% higher than a perfect one.
. **Batas berlakunya:** teorema ini berbicara tentang pohon yang **sudah** AVL. Kita masih harus menunjukkan bahwa syaratnya bisa dijaga dengan murah. ¦ **Where it stops:** this theorem speaks of trees that **are** AVL already. We still have to show that the condition can be maintained cheaply.
}
. Kalau sebuah penyisipan membuat satu sisi terlalu tinggi, pohonnya diperbaiki dengan sebuah rotasi. Di gambar ini $x$ dan $y$ adalah dua simpul, dan $A,B,C$ tiga subpohon. ¦ If an insertion makes one side too high, the tree is repaired with a rotation. In this picture $x$ and $y$ are two nodes, and $A,B,C$ three subtrees.
: Rotasi ¦ Rotation :: Perubahan kecil di mana sebuah anak naik ke tempat orang tuanya, dan orang tuanya turun menjadi anaknya. Urutan semua kunci dari kiri ke kanan tidak berubah. ¦ A small change in which a child rises to the place of its parent, and the parent sinks to become its child. The order of all keys from left to right does not change.
@ ag-rotasi Rotasi ke kanan. Urutan $A,x,B,y,C$ tetap, tapi $A$ naik satu tingkat dan $C$ turun satu. ¦ A right rotation. The order $A,x,B,y,C$ stays, but $A$ rises one level and $C$ sinks one.
{! (Satu perbaikan cukup) Sesudah menyisipkan satu kunci ke pohon AVL, paling banyak satu rotasi ganda mengembalikan syaratnya. ¦ (One repair is enough) After inserting one key into an AVL tree, at most one double rotation restores the condition.
. **Asumsi:** pohonnya AVL sebelum penyisipan. Rotasi ganda berarti dua rotasi berturut-turut di tempat yang sama. ¦ **Assumption:** the tree was AVL before the insertion. A double rotation means two rotations in a row at the same place.
. **Langkah 1: keadaannya.** Ambil simpul **terdalam** $y$ yang sekarang melanggar syaratnya, misalnya karena sisi kirinya. Anak kirinya $x$ punya tinggi $h+2$, dan anak kanannya $C$ tinggi $h$. Sebelum penyisipan $x$ punya tinggi $h+1$, jadi seluruh subpohon di $y$ punya tinggi $h+2$. ¦ **Step 1: the situation.** Take the **deepest** node $y$ that now violates the condition, say because of its left side. Its left child $x$ has height $h+2$, and its right child $C$ height $h$. Before the insertion $x$ had height $h+1$, so the whole subtree at $y$ had height $h+2$.
. **Langkah 2: subpohon luar $A$ yang tumbuh.** $A$ punya tinggi $h+1$, dan $B$ tinggi $h$. Lakukan satu rotasi ke kanan. $y$ sekarang punya $B$ dan $C$, keduanya setinggi $h$, jadi $y$ setinggi $h+1$, sama dengan $A$. Seluruhnya lagi setinggi $h+2$. ¦ **Step 2: the outer subtree $A$ grew.** $A$ has height $h+1$, and $B$ height $h$. Do one rotation to the right. $y$ now has $B$ and $C$, both of height $h$, so $y$ has height $h+1$, the same as $A$. The whole has height $h+2$ again.
. **Langkah 3: subpohon dalam $B$ yang tumbuh.** Putar $x$ ke kiri dulu, dan sesudah itu $y$ ke kanan. Akar dari $B$ naik ke puncak. Kedua bagiannya, setinggi $h$ dan $h-1$ (atau keduanya $h$ kalau $B$ sendiri baru), dibagikan kepada $x$ dan $y$. Seluruhnya lagi setinggi $h+2$. ¦ **Step 3: the inner subtree $B$ grew.** Rotate $x$ to the left first, and $y$ to the right after that. The root of $B$ rises to the top. Its two parts, of heights $h$ and $h-1$ (or both $h$ if $B$ itself is new), go to $x$ and $y$. The whole has height $h+2$ again.
. **Langkah 4: di atasnya.** Tingginya sama seperti sebelum penyisipan. Jadi untuk semua simpul di atas $y$ tidak ada yang berubah. $\blacksquare$ ¦ **Step 4: above it.** The height is the same as before the insertion. So for all nodes above $y$ nothing has changed. $\blacksquare$
. **Batas berlakunya:** kalau sebuah kunci **dihapus**, subpohonnya bisa menjadi lebih rendah sesudah perbaikan. Lalu simpul di atasnya juga harus diperiksa, dan mungkin dibutuhkan satu rotasi di setiap tingkat. ¦ **Where it stops:** if a key is **removed**, the subtree may be lower after the repair. Then the nodes above must be checked too, and a rotation may be needed at every level.
}
. Program ini menyisipkan $n$ kunci, sekali berurutan dan sekali acak, ke pohon biasa dan ke pohon AVL, dan mencetak tingginya. ¦ This program inserts $n$ keys, once in order and once at random, into a plain tree and into an AVL tree, and prints the heights.
$ avl.py
> avl
{= Paling tinggi berapa pohon AVL dengan sejuta simpul? Bandingkan dengan pohon yang sempurna. ¦ How high can an AVL tree of a million nodes be at most? Compare it with a perfect tree.
. **Pohon yang paling kurus.** $N_h=F_{h+2}-1$, dengan $F_{30}=832\,040$ dan $F_{31}=1\,346\,269$. Jadi $N_{28}=832\,039$ masih muat di sejuta, dan $N_{29}$ tidak. Tingginya paling banyak 28. ¦ **The thinnest tree.** $N_h=F_{h+2}-1$, with $F_{30}=832\,040$ and $F_{31}=1\,346\,269$. So $N_{28}=832\,039$ still fits within a million, and $N_{29}$ does not. The height is at most 28.
. **Pohon yang sempurna** punya tinggi 20, karena $2^{20}-1$ sedikit lebih dari sejuta. ¦ **A perfect tree** has height 20, because $2^{20}-1$ is slightly more than a million.
}
& ag-tinggi Tinggi terhadap $\log_2n$. Penggeser: selisih tinggi yang dibolehkan di tiap simpul. ¦ Height against $\log_2n$. Slider: the difference in height allowed at each node.
# Pohon yang tahu lebih banyak ¦ Trees that know more
. Berapa kunci ada di antara 100 dan 200? Kalau kita menyimpan di setiap simpul berapa simpul ada di subpohonnya, pertanyaan ini bisa dijawab tanpa mengunjungi semua kunci itu. Apakah bilangan tambahan seperti itu mahal untuk dijaga? ¦ How many keys lie between 100 and 200? If every node stores how many nodes are in its subtree, this question can be answered without visiting all those keys. Is such an extra number expensive to maintain?
{! (Tambahan yang murah) Simpan di tiap simpul sebuah nilai $f$ yang bisa dihitung dari kuncinya dan dari $f$ kedua anaknya. Menyisipkan dan menghapus tetap $O(\log n)$. ¦ (Cheap extras) Store at each node a value $f$ that can be computed from its key and the $f$ of its two children. Insertion and removal stay $O(\log n)$.
. **Asumsi:** menghitung $f$ dari kedua anak butuh waktu yang tetap. ¦ **Assumption:** computing $f$ from the two children takes constant time.
. **Langkah 1: siapa yang berubah?** Nilai $f$ sebuah simpul hanya bergantung pada subpohonnya. Subpohon hanya berubah untuk simpul di jalur dari akar ke tempat perubahan, dan untuk simpul yang ikut di sebuah rotasi. ¦ **Step 1: who changes?** The value $f$ of a node depends only on its subtree. Subtrees change only for nodes on the path from the root to the place of the change, and for nodes that take part in a rotation.
. **Langkah 2: hitung.** Itu $O(\log n)$ simpul, dan masing-masing butuh waktu yang tetap, kalau dihitung dari bawah ke atas. $\blacksquare$ ¦ **Step 2: count.** Those are $O(\log n)$ nodes, and each takes constant time, if computed from the bottom up. $\blacksquare$
. **Artinya.** Ukuran subpohon, jumlah semua kunci, kunci yang terbesar, atau sebuah hash dari isinya bisa disimpan dengan murah. ¦ **What it means.** The size of the subtree, the sum of all keys, the largest key, or a hash of the contents can be stored cheaply.
. **Batas berlakunya:** kedalaman sebuah simpul **tidak** termasuk, karena ia bergantung pada apa yang ada di atasnya. Satu rotasi di puncak mengubah kedalaman ribuan simpul. ¦ **Where it stops:** the depth of a node does **not** qualify, because it depends on what is above it. One rotation at the top changes the depth of thousands of nodes.
}
{= Setiap simpul menyimpan ukuran subpohonnya. Bagaimana kita menghitung berapa kunci yang lebih kecil daripada sebuah kunci yang ada di pohon? ¦ Every node stores the size of its subtree. How do we count the keys that are smaller than a key in the tree?
. **Turun dari akar.** Setiap kali kita ke **kanan**, simpul itu dan seluruh subpohon kirinya lebih kecil. Jadi tambahkan ukuran subpohon kiri ditambah 1. Kalau ke kiri, jangan tambahkan apa pun. ¦ **Go down from the root.** Every time we go **right**, that node and its whole left subtree are smaller. So add the size of the left subtree plus 1. When going left, add nothing.
. **Di kuncinya sendiri** tambahkan ukuran subpohon kirinya. ¦ **At the key itself** add the size of its left subtree.
. **Rentang.** Banyaknya kunci di antara $a$ dan $b$ adalah selisih dari dua hitungan seperti itu. Itu $O(\log n)$ langkah, berapa pun besar hasilnya. ¦ **Ranges.** The number of keys between $a$ and $b$ is the difference of two such counts. That takes $O(\log n)$ steps, however large the result.
}
# Ringkasan ¦ Summary
| Istilah atau rumus ¦ Term or formula | Artinya ¦ Meaning |
| Pohon pencarian ¦ Search tree | Kiri lebih kecil, kanan lebih besar, di setiap simpul ¦ Left smaller, right larger, at every node |
| Syarat AVL ¦ AVL condition | Tinggi kiri dan kanan berbeda paling banyak 1 ¦ Heights of left and right differ by at most 1 |
| $N_h=F_{h+2}-1$ | Simpul paling sedikit untuk tinggi $h$ ¦ Fewest nodes for height $h$ |
| $h<1.4405\log_2(n+2)$ | Batas tinggi pohon AVL ¦ Bound on the height of an AVL tree |
| Rotasi ¦ Rotation | Mengubah tinggi tanpa mengubah urutan ¦ Changes heights without changing the order |
# Tantangan ¦ Challenges
{ **Tumpang tindih di sebuah tata letak.** Kita menyimpan $n$ selang $[l,r]$ di sebuah pohon seimbang menurut $l$. Setiap simpul juga menyimpan $M$, nilai $r$ yang terbesar di subpohonnya. Tunjukkan cara menemukan satu selang yang memotong $[a,b]$ dalam $O(\log n)$ langkah, dan buktikan bahwa cukup melanjutkan di satu sisi saja. ¦ **Overlaps in a layout.** We store $n$ intervals $[l,r]$ in a balanced tree, ordered by $l$. Every node also stores $M$, the largest $r$ in its subtree. Show how to find one interval that meets $[a,b]$ in $O(\log n)$ steps, and prove that it is enough to continue on one side only.
. **Caranya.** Kalau selang di simpul ini memotong $[a,b]$, kita selesai. Kalau ada anak kiri dan $M$ di sana paling sedikit $a$, pergi ke kiri. Selain itu pergi ke kanan. ¦ **The method.** If the interval at this node meets $[a,b]$, we are done. If there is a left child whose $M$ is at least $a$, go left. Otherwise go right.
. **Ke kanan aman,** karena semua selang di kiri berakhir sebelum $a$. ¦ **Going right is safe,** because all intervals on the left end before $a$.
. **Ke kiri aman.** Di kiri ada sebuah selang $[l,r]$ dengan $r\ge a$. Kalau tidak ada yang memotong di kiri, selang ini harus mulai sesudah $b$, jadi $l>b$. Semua selang di kanan mulai paling sedikit di $l$, jadi di sana juga tidak ada yang memotong. $\blacksquare$ ¦ **Going left is safe.** On the left there is an interval $[l,r]$ with $r\ge a$. If nothing on the left meets $[a,b]$, this interval must start after $b$, so $l>b$. All intervals on the right start at $l$ or later, so nothing meets there either. $\blacksquare$
. **Pemakaiannya.** Program yang memeriksa aturan tata letak menggerakkan sebuah garis tegak melewati chip, dan menyimpan selang-selang seperti ini. ¦ **Its use.** Programs that check layout rules move a vertical line across the chip, and store intervals just like these.
}
{ **Pohon dari urutan yang acak.** $n$ kunci disisipkan dalam urutan yang acak ke pohon biasa, tanpa rotasi. Tunjukkan bahwa sebuah simpul rata-rata punya kurang dari $2\ln n$ leluhur, yaitu simpul di jalur dari akar ke simpul itu. ¦ **A tree from a random order.** $n$ keys are inserted in random order into a plain tree, without rotations. Show that a node has fewer than $2\ln n$ ancestors on average, that is nodes on the path from the root to it.
. **Kapan sebuah kunci menjadi leluhur?** Beri nomor pada kunci menurut besarnya. Kunci ke-$j$ adalah leluhur dari kunci ke-$i$ tepat kalau, di antara semua kunci dari $i$ sampai $j$, kunci ke-$j$ disisipkan paling dulu. Peluangnya $\frac1{|i-j|+1}$. ¦ **When is a key an ancestor?** Number the keys by size. Key $j$ is an ancestor of key $i$ exactly if, among all keys from $i$ to $j$, key $j$ was inserted first. The probability is $\frac1{|i-j|+1}$.
. **Jumlahkan** untuk semua $j\ne i$: paling banyak $2\left(\frac12+\frac13+\dots+\frac1n\right)<2\ln n$. $\blacksquare$ ¦ **Add up** over all $j\ne i$: at most $2\left(\frac12+\frac13+\dots+\frac1n\right)<2\ln n$. $\blacksquare$
. **Bandingkan dengan program.** Untuk $n=4000$ batas ini 16.6 leluhur. Tabel di atas menunjukkan simpul yang **terdalam**, dan itu ada di tinggi 30. ¦ **Compare with the program.** For $n=4000$ this bound is 16.6 ancestors. The table above shows the **deepest** node, and that is at height 30.
}
{ **Berapa bentuk yang ada?** Berapa pohon pencarian yang berbeda bisa dibuat dari $n$ kunci yang diberikan? Hitung untuk $n=10$. Berapa di antaranya pohon AVL, untuk $n=3$ dan $n=4$? ¦ **How many shapes are there?** How many different search trees can be made from $n$ given keys? Compute it for $n=10$. How many of them are AVL trees, for $n=3$ and $n=4$?
. **Pilih akarnya.** Kalau akarnya punya $k$ kunci di kiri, ada $n-1-k$ di kanan. Jadi $C_n=\sum_{k=0}^{n-1}C_kC_{n-1-k}$ dengan $C_0=1$. Ini bilangan Catalan, $C_n=\frac1{n+1}\binom{2n}n$, dan $C_{10}=16796$. ¦ **Choose the root.** If the root has $k$ keys on the left, there are $n-1-k$ on the right. So $C_n=\sum_{k=0}^{n-1}C_kC_{n-1-k}$ with $C_0=1$. These are the Catalan numbers, $C_n=\frac1{n+1}\binom{2n}n$, and $C_{10}=16796$.
. **Pohon AVL.** Dengan 3 simpul hanya pohon yang sempurna: 1. Dengan 4 simpul tingginya harus 3. Akarnya punya satu anak dengan 2 simpul (2 bentuk) dan satu anak dengan 1 simpul, dan sisinya bisa ditukar: $2\cdot2=4$. $\blacksquare$ ¦ **AVL trees.** With 3 nodes there is only the perfect tree: 1. With 4 nodes the height must be 3. The root has one child with 2 nodes (2 shapes) and one child with 1 node, and the sides can be swapped: $2\cdot2=4$. $\blacksquare$
}
? Mengapa sebuah rotasi tidak merusak pohon pencarian? ¦ Why does a rotation not break a search tree?
+ Urutan kunci dari kiri ke kanan tetap sama ¦ The order of the keys from left to right stays the same
- Tinggi pohonnya tetap sama ¦ The height of the tree stays the same
- Akar pohonnya tidak berubah ¦ The root of the tree does not change
- Rotasi hanya memindahkan daun ¦ A rotation only moves leaves
^ Sebelum dan sesudah rotasi berlaku $A<x<B<y<C$. ¦ Before and after the rotation $A<x<B<y<C$ holds.
? Paling sedikit berapa simpul dimiliki sebuah pohon AVL dengan tinggi 6? ¦ At least how many nodes does an AVL tree of height 6 have?
+ 20
- 63
- 32
- 12
^ Dari $N_h=N_{h-1}+N_{h-2}+1$ didapat $1,2,4,7,12,20$. ¦ From $N_h=N_{h-1}+N_{h-2}+1$ we get $1,2,4,7,12,20$.
? Nilai mana yang **tidak** bisa disimpan dengan murah di setiap simpul? ¦ Which value can **not** be stored cheaply at every node?
+ Kedalaman simpul itu ¦ The depth of that node
- Ukuran subpohonnya ¦ The size of its subtree
- Kunci terbesar di subpohonnya ¦ The largest key in its subtree
- Jumlah semua kunci di subpohonnya ¦ The sum of all keys in its subtree
^ Kedalaman bergantung pada apa yang ada di atas simpul itu. Satu rotasi di puncak mengubah kedalaman ribuan simpul. ¦ The depth depends on what is above the node. One rotation at the top changes the depth of thousands of nodes.
? Kapan sebuah pohon seimbang lebih cocok daripada sebuah tabel hash? ¦ When is a balanced tree more suitable than a hash table?
+ Kalau kita membutuhkan tetangga terdekat atau sebuah rentang ¦ When we need the nearest neighbour or a range
- Kalau kita hanya bertanya apakah sebuah kunci ada ¦ When we only ask whether a key is present
- Kalau datanya tidak pernah berubah ¦ When the data never changes
- Kalau semua kuncinya sama ¦ When all keys are equal
^ Tabel hash menyebar kunci tanpa melihat urutannya. ¦ A hash table spreads the keys without regard to their order.
? Kunci 1 sampai 1000 disisipkan berurutan ke pohon pencarian tanpa rotasi. Berapa tingginya? ¦ The keys 1 to 1000 are inserted in order into a search tree without rotations. What is its height?
+ 1000
- 10
- 14
- 500
^ Setiap kunci menjadi anak kanan dari kunci sebelumnya. ¦ Every key becomes the right child of the key before.
? Paling banyak berapa rotasi (tunggal atau ganda) dibutuhkan sesudah satu penyisipan ke pohon AVL? ¦ At most how many rotations (single or double) are needed after one insertion into an AVL tree?
+ 1
- $\log_2n$
- 2 di setiap tingkat ¦ 2 at every level
- $n$
^ Sesudah satu perbaikan tinggi subpohonnya sama seperti sebelum penyisipan. ¦ After one repair the height of the subtree is the same as before the insertion.
`),

lesson('ag-tumpuk', 'ag-data', 'Heap: yang terkecil dulu ¦ Heaps: the smallest first', 'Bab ini menjelaskan heap, struktur untuk terus mengambil data yang terkecil, dan membuktikan berapa kerja yang dibutuhkan untuk membangunnya dan untuk mengosongkannya. ¦ This chapter explains the heap, a structure for repeatedly taking the smallest item, and proves how much work it takes to build one and to empty it.', String.raw`
. Sebuah simulator chip menyimpan jutaan kejadian yang akan datang, dan terus mengajukan satu pertanyaan: kejadian mana yang berikutnya? Penjadwal di sistem operasi dan program yang mencari rute kabel bertanya hal yang sama. Untuk itu semua data tidak perlu terurut. Yang dibutuhkan hanya yang terkecil. ¦ A chip simulator stores millions of future events, and keeps asking one question: which event is next? Schedulers in an operating system and programs that route wires ask the same. For that not all items need to be in order. Only the smallest one is needed.
: Antrean prioritas ¦ Priority queue :: Struktur data dengan dua operasi: memasukkan sebuah data, dan mengambil data yang terkecil. ¦ A data structure with two operations: insert an item, and take out the smallest item.
: Heap ¦ Heap :: [Pohon biner](#/math/lessons/ag-avl) yang diisi tingkat demi tingkat dari kiri, di mana setiap simpul tidak lebih besar daripada anak-anaknya. Jadi yang terkecil ada di puncak. ¦ A [binary tree](#/math/lessons/ag-avl) filled level by level from the left, in which every node is no larger than its children. So the smallest is at the top.
. Karena pohonnya diisi tanpa lubang, ia bisa disimpan rapat di sebuah larik, tingkat demi tingkat. Anak dari simpul dengan indeks $i$ ada di indeks $2i+1$ dan $2i+2$, dan orang tuanya di $\lfloor\frac{i-1}2\rfloor$. Jadi tidak ada penunjuk yang perlu disimpan. ¦ Because the tree is filled without holes, it can be stored densely in an array, level by level. The children of the node with index $i$ are at the indices $2i+1$ and $2i+2$, and its parent at $\lfloor\frac{i-1}2\rfloor$. So no pointers need to be stored.
. Untuk **memasukkan** sebuah data kita menaruhnya di ujung larik, dan membiarkannya **naik**: ditukar dengan orang tuanya selama ia lebih kecil. Untuk **mengambil** yang terkecil kita mengambil puncaknya, memindahkan data yang terakhir ke puncak, dan membiarkannya **tenggelam**: ditukar dengan anaknya yang terkecil selama anak itu lebih kecil. Keduanya mengikuti satu jalur, jadi $O(\log n)$ langkah. ¦ To **insert** an item we put it at the end of the array, and let it **rise**: it is swapped with its parent as long as it is smaller. To **take** the smallest we take the top, move the last item to the top, and let it **sink**: it is swapped with its smallest child as long as that child is smaller. Both follow one path, so $O(\log n)$ steps.
# Membangun sekaligus ¦ Building at once
. Misalkan semua $n$ data sudah ada di sebuah larik. Memasukkannya satu per satu bisa butuh $n\log_2n$ langkah. Ada cara yang lebih baik: tenggelamkan setiap simpul, mulai dari yang paling bawah sampai ke puncak. ¦ Suppose all $n$ items are already in an array. Inserting them one by one may take $n\log_2n$ steps. There is a better way: let every node sink, starting from the lowest and ending at the top.
{! (Membangun itu linear) Menenggelamkan semua simpul dari yang terbawah ke puncak butuh kurang dari $n$ pertukaran, dan hasilnya sebuah heap. ¦ (Building is linear) Sinking all nodes from the lowest up to the top takes fewer than $n$ swaps, and the result is a heap.
. **Asumsi:** $n=2^H-1$, jadi pohonnya penuh dengan $H$ tingkat. Untuk $n$ yang lain kerjanya paling banyak sebesar pohon penuh yang berikutnya. ¦ **Assumption:** $n=2^H-1$, so the tree is full with $H$ levels. For other $n$ the work is at most that of the next full tree.
. **Langkah 1: ia benar.** Saat simpul $i$ ditenggelamkan, kedua subpohonnya sudah heap. Sesudahnya subpohon di $i$ juga heap. ¦ **Step 1: it is right.** When node $i$ sinks, its two subtrees are heaps already. Afterwards the subtree at $i$ is a heap too.
. **Langkah 2: hitung pertukarannya.** Sebuah simpul yang ada $k$ tingkat di atas dasar bisa turun paling banyak $k$ kali. Ada $2^{H-1-k}$ simpul seperti itu, jadi seluruhnya paling banyak ¦ **Step 2: count the swaps.** A node $k$ levels above the bottom can sink at most $k$ times. There are $2^{H-1-k}$ such nodes, so in all at most
= \sum_{k=0}^{H-1}k\,2^{H-1-k}=2^H-H-1<n
. Jumlah ini bisa diperiksa dengan $\sum_{k\ge0}\frac k{2^k}=2$. $\blacksquare$ ¦ This sum can be checked with $\sum_{k\ge0}\frac k{2^k}=2$. $\blacksquare$
. **Artinya.** Separuh dari semua simpul adalah daun, dan daun tidak perlu bergerak. Hanya sedikit simpul yang bisa turun jauh. ¦ **What it means.** Half of all nodes are leaves, and leaves need not move. Only a few nodes can sink far.
. **Batas berlakunya:** kalau data masuk satu per satu, setiap data harus **naik**. Sebagian besar data mulai di dekat dasar, jadi dalam kasus yang terburuk mereka naik jauh. ¦ **Where it stops:** if items are inserted one by one, every item has to **rise**. Most items start near the bottom, so in the worst case they rise far.
}
. Program ini menghitung pertukaran per data untuk kedua cara, untuk data yang turun dan untuk data yang acak. ¦ This program counts the swaps per item for both methods, for falling data and for random data.
$ tumpuk.py
> tumpuk
. Untuk data yang turun membangun sekaligus butuh 1.00 pertukaran per data, dan satu per satu butuh 14. Untuk data yang acak kedua cara murah, karena kebanyakan data yang baru hanya naik satu tingkat. ¦ For falling data, building at once takes 1.00 swap per item, and one by one takes 14. For random data both methods are cheap, because most new items rise only one level.
{= Sebuah heap dibangun sekaligus dari $n=1023$ data yang turun. Berapa tepatnya banyaknya pertukaran? ¦ A heap is built at once from $n=1023$ falling items. Exactly how many swaps does it take?
. **Kasus terburuk.** Setiap simpul lebih besar daripada semua yang ada di bawahnya. Jadi setiap simpul tenggelam sampai dasar, dan batas di atas tepat tercapai. ¦ **The worst case.** Every node is larger than all nodes below it. So every node sinks to the bottom, and the bound above is reached exactly.
. **Hitung.** $H=10$, jadi $2^{10}-10-1=1013$ pertukaran, atau 0.99 per data. Itu sama dengan baris pertama tabel. ¦ **Compute.** $H=10$, so $2^{10}-10-1=1013$ swaps, or 0.99 per item. That agrees with the first line of the table.
}
. Bisakah mengambil yang terkecil juga dibuat dengan waktu yang tetap? Batas untuk mengurutkan memberi jawabannya. ¦ Could taking the smallest also be done in constant time? The limit for sorting gives the answer.
{! (Tidak bisa dua-duanya murah) Kalau membangun butuh $O(n)$ perbandingan, mengambil yang terkecil butuh paling sedikit $\log_2n-O(1)$ perbandingan rata-rata, di struktur mana pun yang hanya membandingkan. ¦ (Not both can be cheap) If building takes $O(n)$ comparisons, taking the smallest needs at least $\log_2n-O(1)$ comparisons on average, in any structure that only compares.
. **Asumsi:** informasi hanya datang dari perbandingan, dan kita melihat kasus yang terburuk. ¦ **Assumption:** information comes only from comparisons, and we look at the worst case.
. **Langkah 1: sebuah heap bisa mengurutkan.** Bangun heapnya, dan ambil yang terkecil $n$ kali. Data keluar dalam urutan. ¦ **Step 1: a heap can sort.** Build the heap, and take the smallest $n$ times. The items come out in order.
. **Langkah 2: pakai batasnya.** Mengurutkan butuh paling sedikit $\log_2n!\ge n\log_2n-1.45n$ [perbandingan](#/math/lessons/py-cari). Kurangi $O(n)$ untuk membangun, dan bagi dengan $n$. $\blacksquare$ ¦ **Step 2: use the limit.** Sorting takes at least $\log_2n!\ge n\log_2n-1.45n$ [comparisons](#/math/lessons/py-cari). Subtract $O(n)$ for building, and divide by $n$. $\blacksquare$
. **Batas berlakunya:** kalau kuncinya bilangan bulat yang kecil, kita bisa memakai kuncinya sebagai alamat, dan batas ini tidak berlaku. ¦ **Where it stops:** if the keys are small whole numbers, we can use a key as an address, and this limit does not apply.
}
# Berapa anak? ¦ How many children?
. Mengapa setiap simpul harus punya dua anak? Dengan $d$ anak pohonnya lebih rendah: tingginya $\log_dn$. Data yang **naik** hanya dibandingkan dengan orang tuanya, jadi itu butuh $\log_dn$ perbandingan. Data yang **tenggelam** harus menemukan anak yang terkecil di setiap tingkat, jadi itu butuh sekitar $d\log_dn$. Yang terbaik bergantung pada seberapa sering masing-masing terjadi. ¦ Why should every node have two children? With $d$ children the tree is lower: its height is $\log_dn$. An item that **rises** is compared only with its parent, so that takes $\log_dn$ comparisons. An item that **sinks** must find the smallest child at every level, so that takes about $d\log_dn$. The best choice depends on how often each happens.
{= [Algoritma Dijkstra](#/math/lessons/ag-jalur) untuk jalur terpendek mengambil yang terkecil $n$ kali, dan sampai $m$ kali mengecilkan sebuah nilai, yang lalu naik. Berapa anak yang terbaik kalau $\frac mn=8$? ¦ [Dijkstra’s algorithm](#/math/lessons/ag-jalur) for shortest paths takes the smallest $n$ times, and up to $m$ times it lowers a value, which then rises. What is the best number of children if $\frac mn=8$?
. **Biaya per simpul.** Satu kali tenggelam dan 8 kali naik: $(d+8)\log_dn=\frac{d+8}{\log_2d}\log_2n$. ¦ **The cost per node.** One sink and 8 rises: $(d+8)\log_dn=\frac{d+8}{\log_2d}\log_2n$.
. **Coba nilainya.** $\frac{d+8}{\log_2d}$ adalah 10 untuk $d=2$, 6 untuk $d=4$, 5.42 untuk $d=6$, 5.34 untuk $d=7$, 5.33 untuk $d=8$, 5.36 untuk $d=9$, dan 6 untuk $d=16$. Yang terbaik $d=8$. ¦ **Try values.** $\frac{d+8}{\log_2d}$ is 10 for $d=2$, 6 for $d=4$, 5.42 for $d=6$, 5.34 for $d=7$, 5.33 for $d=8$, 5.36 for $d=9$, and 6 for $d=16$. The best is $d=8$.
. **Kebetulan yang baik.** Delapan anak dari 8 byte tepat muat di satu blok cache dari 64 byte, jadi semuanya diambil dari memori sekaligus. ¦ **A lucky coincidence.** Eight children of 8 bytes just fit in one cache block of 64 bytes, so all of them are fetched from memory at once.
}
& ag-anak Biaya per simpul terhadap banyaknya anak. Penggeser: berapa kali naik per satu kali tenggelam. ¦ The cost per node against the number of children. Slider: how many rises per sink.
# Ringkasan ¦ Summary
| Operasi atau rumus ¦ Operation or formula | Kerja atau arti ¦ Work or meaning |
| Anak dari $i$ ¦ Children of $i$ | Indeks $2i+1$ dan $2i+2$ ¦ Indices $2i+1$ and $2i+2$ |
| Memasukkan ¦ Insert | Naik, $O(\log n)$ ¦ Rise, $O(\log n)$ |
| Mengambil yang terkecil ¦ Take the smallest | Tenggelam, $O(\log n)$ ¦ Sink, $O(\log n)$ |
| Membangun sekaligus ¦ Build at once | Paling banyak $2^H-H-1<n$ pertukaran ¦ At most $2^H-H-1<n$ swaps |
| $d$ anak ¦ $d$ children | Naik $\log_dn$, tenggelam $d\log_dn$ ¦ Rise $\log_dn$, sink $d\log_dn$ |
# Tantangan ¦ Challenges
{ **Menggabungkan banyak daftar.** Diberikan $k$ daftar yang masing-masing sudah terurut, dengan seluruhnya $n$ data. Gabungkan menjadi satu daftar yang terurut dalam $O(n\log k)$. Berapa perbandingan per data yang dibutuhkan sebuah **turnamen**, dan mengapa perangkat keras memakainya? ¦ **Merging many lists.** Given are $k$ lists that are each sorted, with $n$ items in all. Merge them into one sorted list in $O(n\log k)$. How many comparisons per item does a **tournament** need, and why does hardware use it?
. **Dengan sebuah heap.** Simpan data terdepan dari setiap daftar di sebuah heap. Ambil yang terkecil, ganti dengan data berikutnya dari daftar yang sama, dan biarkan tenggelam. Itu sekitar $2\log_2k$ perbandingan, karena di setiap tingkat kedua anak juga dibandingkan satu sama lain. ¦ **With a heap.** Keep the front item of every list in a heap. Take the smallest, replace it by the next item of the same list, and let it sink. That is about $2\log_2k$ comparisons, because at every level the two children are also compared with each other.
. **Dengan sebuah turnamen.** Simpan di setiap pertandingan data yang **kalah**. Data baru dari daftar yang baru saja menang hanya mengulang pertandingan di jalurnya ke atas. Itu tepat $\log_2k$ perbandingan. ¦ **With a tournament.** Store at every match the item that **lost**. The new item from the list that just won only replays the matches on its way up. That is exactly $\log_2k$ comparisons.
. **Di perangkat keras.** Jalurnya tetap, dan tidak ada anak yang harus dipilih. Karena itu ia bisa dibuat sebagai sebuah [pipeline](#/chips/lessons/fifo-pipeline) yang memberi satu data per clock. $\blacksquare$ ¦ **In hardware.** The path is fixed, and there is no child to choose. That is why it can be built as a [pipeline](#/chips/lessons/fifo-pipeline) that gives one item per clock. $\blacksquare$
}
{ **Median yang terus diperbarui.** Data datang satu per satu. Sesudah setiap data, sebutkan median dari semua data sejauh ini, dengan $O(\log n)$ langkah per data. ¦ **A median that is kept up to date.** Items arrive one by one. After every item, state the median of all items so far, with $O(\log n)$ steps per item.
. **Pakai dua heap.** Yang pertama berisi separuh data yang kecil, dengan yang **terbesar** di puncak. Yang kedua berisi separuh yang besar, dengan yang **terkecil** di puncak. ¦ **Use two heaps.** The first holds the smaller half of the items, with the **largest** on top. The second holds the larger half, with the **smallest** on top.
. **Invariannya.** Tidak ada data di heap pertama yang lebih besar daripada data di heap kedua, dan ukuran keduanya berbeda paling banyak 1. ¦ **The invariant.** No item in the first heap is larger than an item in the second, and their sizes differ by at most 1.
. **Menjaganya.** Bandingkan data yang baru dengan puncaknya, dan masukkan ke sisi yang benar. Kalau ukurannya sekarang berbeda 2, pindahkan satu puncak ke sisi lain. Mediannya ada di puncak heap yang lebih besar, atau di tengah kedua puncak kalau ukurannya sama. $\blacksquare$ ¦ **Keeping it.** Compare the new item with the tops, and insert it on the right side. If the sizes now differ by 2, move one top to the other side. The median is on top of the larger heap, or midway between the two tops if the sizes are equal. $\blacksquare$
}
{ **Yang terkecil tanpa merusak heapnya.** Temukan $k$ data yang terkecil dari sebuah heap dengan $n$ data dalam $O(k\log k)$ langkah, **tanpa** mengubah heap itu. ¦ **The smallest without disturbing the heap.** Find the $k$ smallest items of a heap with $n$ items in $O(k\log k)$ steps, **without** changing that heap.
. **Sebuah heap kedua untuk calonnya.** Mulai dengan puncak dari heap yang besar. Ulangi $k$ kali: ambil calon yang terkecil, dan masukkan kedua anaknya sebagai calon baru. ¦ **A second heap for the candidates.** Start with the top of the large heap. Repeat $k$ times: take the smallest candidate, and insert its two children as new candidates.
. **Mengapa itu benar?** Orang tua sebuah data tidak lebih besar daripada data itu. Jadi data terkecil yang berikutnya selalu punya orang tua yang sudah diambil, dan karena itu ia ada di antara calon. ¦ **Why is it right?** The parent of an item is no larger than the item. So the next smallest item always has a parent that was already taken, and is therefore among the candidates.
. **Kerjanya.** Ada paling banyak $k+1$ calon, jadi setiap langkah butuh $O(\log k)$. $n$ tidak muncul sama sekali. $\blacksquare$ ¦ **The work.** There are at most $k+1$ candidates, so every step takes $O(\log k)$. $n$ does not appear at all. $\blacksquare$
}
? Di indeks mana anak-anak dari simpul dengan indeks 11 disimpan? ¦ At which indices are the children of the node with index 11 stored?
+ 23 dan 24 ¦ 23 and 24
- 12 dan 13 ¦ 12 and 13
- 22 dan 23 ¦ 22 and 23
- 5 dan 6 ¦ 5 and 6
^ $2i+1=23$ dan $2i+2=24$. ¦ $2i+1=23$ and $2i+2=24$.
? Mengapa membangun heap dari bawah lebih murah daripada memasukkan data satu per satu? ¦ Why is building a heap from the bottom cheaper than inserting the items one by one?
+ Kebanyakan simpul ada di dekat dasar dan hampir tidak perlu turun ¦ Most nodes are near the bottom and hardly need to sink
- Cara itu memakai lebih sedikit memori ¦ That way uses less memory
- Cara itu tidak membandingkan data ¦ That way does not compare items
- Datanya sudah terurut sebelumnya ¦ The items are sorted beforehand
^ Kalau dimasukkan satu per satu, justru simpul-simpul di dekat dasar itu yang harus naik jauh. ¦ When inserted one by one, it is exactly those nodes near the bottom that must rise far.
? Di mana data yang **terbesar** berada di sebuah heap dengan yang terkecil di puncak, kalau semua data berbeda? ¦ Where is the **largest** item in a heap with the smallest on top, if all items differ?
+ Di salah satu daun ¦ In one of the leaves
- Di indeks yang terakhir ¦ At the last index
- Di indeks 1 atau 2 ¦ At index 1 or 2
- Tepat di tengah lariknya ¦ Exactly in the middle of the array
^ Ia tidak bisa punya anak, karena anak tidak boleh lebih kecil. Ada sekitar $\frac n2$ daun, jadi mencarinya tetap mahal. ¦ It cannot have children, because a child may not be smaller. There are about $\frac n2$ leaves, so finding it is still expensive.
? Bisakah sebuah antrean prioritas yang hanya membandingkan punya operasi memasukkan **dan** mengambil dengan $O(1)$ langkah? ¦ Can a priority queue that only compares have both insertion **and** removal in $O(1)$ steps?
+ Tidak, karena dengan itu kita bisa mengurutkan dalam $O(n)$ ¦ No, because with it we could sort in $O(n)$
- Ya, dengan heap yang punya banyak anak ¦ Yes, with a heap that has many children
- Ya, dengan sebuah tabel hash ¦ Yes, with a hash table
- Tidak, karena memorinya akan habis ¦ No, because memory would run out
^ Batas $\log_2n!$ untuk mengurutkan berlaku untuk semua struktur seperti itu. ¦ The limit $\log_2n!$ for sorting holds for all such structures.
? Sebuah heap dibangun sekaligus dari $n=2^{12}-1$ data. Berapa pertukaran yang dibutuhkan di kasus terburuk? ¦ A heap is built at once from $n=2^{12}-1$ items. How many swaps are needed in the worst case?
+ 4083
- 4095
- 49140
- 2047
^ $2^H-H-1=4096-12-1$.
? Di sebuah program ada jauh lebih banyak "naik" daripada "tenggelam". Berapa anak per simpul yang terbaik? ¦ In a program there are far more rises than sinks. What is the best number of children per node?
+ Lebih dari 2 ¦ More than 2
- Selalu tepat 2 ¦ Always exactly 2
- Hanya 1 ¦ Only 1
- Banyaknya anak tidak berpengaruh ¦ The number of children does not matter
^ Pohon yang lebih rendah membuat naik lebih murah. ¦ A lower tree makes rising cheaper.
`),
];
