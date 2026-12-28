// Exam and olympiad problems on algorithms; format in ../circuits/exam.js. tests/algorithms.test.js works out every answer another way.
import { exam, part, r } from '../circuits/exam.js';

const { exp, log, log2, sqrt } = Math;
const src = (name, url) => ({ source: { name, url } });

const DATA = [
  exam('ag-x-larik', 'ag-larik', 40, ['Biaya yang disebar', 'Costs spread out'],
    [r`Sebuah **larik dinamis** menyimpan data berturut-turut di sebuah blok memori. **Kapasitasnya** adalah banyaknya tempat di blok itu. Kalau bloknya penuh dan satu data lagi ditambahkan, kita minta blok yang lebih besar dan menyalin semua data lama ke sana. Penambahan itu mahal, tetapi jarang terjadi.

**Biaya teramortisasi** adalah biaya seluruhnya dibagi banyaknya langkah. Ia menyebarkan langkah yang mahal ke langkah-langkah yang murah, tanpa peluang apa pun.

Sebuah **penghitung** menunjukkan pola yang sama. Setiap kali ia naik satu, digit yang terakhir berganti. Digit di depannya hanya berganti kalau ada simpanan.

Di bagian (a), (b), dan (e) kita hitung **salinan**: banyaknya data yang dipindahkan ke blok yang baru. Semua larik mulai kosong. Setiap bagian meminta jumlah yang tepat, bukan batasnya.`, r`A **dynamic array** stores its data one after another in a block of memory. Its **capacity** is the number of places in that block. If the block is full and one more item is added, we ask for a larger block and copy all the old items there. That addition is expensive, but it is rare.

The **amortised cost** is the total cost divided by the number of steps. It spreads the expensive steps over the cheap ones, without any probability involved.

A **counter** shows the same pattern. Every time it goes up by one, its last digit changes. The digit before it changes only when there is a carry.

In parts (a), (b) and (e) we count **copies**: the number of items moved to a new block. All arrays start empty. Every part asks for the exact total, not for a bound.`], {},
    [r`Hitung per kapasitas atau per posisi digit, dan bukan per langkah. Digit biner di posisi $i$, dihitung dari 0, berganti setiap $2^i$ langkah.`, r`Count per capacity or per digit position, and not per step. The binary digit in position $i$, counted from 0, changes every $2^i$ steps.`],
    part([r`Kapasitasnya mulai dari 1, dan digandakan setiap kali blok penuh. Berapa salinan yang terjadi selama 1000 penambahan?`, r`The capacity starts at 1, and is doubled whenever the block is full. How many copies happen during 1000 additions?`], '', 1023, [r`Blok penuh dengan 1, 2, 4, …, 512 data, dan setiap kali semuanya disalin: $1+2+4+\dots+512=1023$. Setelah itu kapasitasnya 1024, dan itu cukup. Jadi rata-ratanya sekitar satu salinan per penambahan.`, r`The block is full with 1, 2, 4, …, 512 items, and each time all are copied: $1+2+4+\dots+512=1023$. After that the capacity is 1024, which is enough. So on average there is about one copy per addition.`], 0),
    part([r`Sekarang kapasitasnya mulai dari 4, dan dari $c$ ia naik menjadi $1.5c$, dibulatkan ke atas. Berapa salinan yang terjadi selama 100 penambahan?`, r`Now the capacity starts at 4, and from $c$ it grows to $1.5c$, rounded up. How many copies happen during 100 additions?`], '', 206, [r`Kapasitasnya berturut-turut 4, 6, 9, 14, 21, 32, 48, 72, 108. Semua kecuali yang terakhir pernah penuh: $4+6+9+14+21+32+48+72=206$. Faktor yang lebih kecil menghemat memori, tetapi menyalin lebih sering.`, r`The capacities are in turn 4, 6, 9, 14, 21, 32, 48, 72, 108. All but the last were full at some point: $4+6+9+14+21+32+48+72=206$. A smaller factor saves memory, but copies more often.`], 0),
    part([r`Sebuah penghitung biner naik satu demi satu dari 0 sampai 1000. Berapa pergantian bit yang terjadi seluruhnya?`, r`A binary counter goes up one at a time from 0 to 1000. How many bit changes happen in all?`], '', 1994, [r`Di setiap langkah tepat satu bit berganti dari 0 ke 1, jadi seluruhnya 1000 kali. Setiap bit yang menjadi 1 lalu kembali ke 0, kecuali yang masih 1 di akhir. $1000=1111101000_2$ punya enam angka 1, jadi 994 kali kembali ke 0. Jumlahnya $2\cdot1000-6=1994$.`, r`In every step exactly one bit changes from 0 to 1, so 1000 times in all. Every bit that became 1 goes back to 0, except those that are still 1 at the end. $1000=1111101000_2$ has six ones, so 994 changes go back to 0. The total is $2\cdot1000-6=1994$.`], 0),
    part([r`Sebuah penghitung **terner**, dengan digit 0, 1, dan 2, naik dari 0 sampai $3^{10}$. Berapa pergantian digit yang terjadi seluruhnya?`, r`A **ternary** counter, with the digits 0, 1 and 2, goes from 0 to $3^{10}$. How many digit changes happen in all?`], '', 88573, [r`Digit terakhir berganti di setiap langkah, digit di depannya setiap 3 langkah, dan seterusnya. Jumlahnya

$$3^{10}+3^9+\dots+1=\frac{3^{11}-1}2=88\,573$$

Itu hanya sekitar 1.5 per langkah.`, r`The last digit changes in every step, the digit before it every 3 steps, and so on. The total is

$$3^{10}+3^9+\dots+1=\frac{3^{11}-1}2=88\,573$$

That is only about 1.5 per step.`], 0),
    part([r`Kalau kapasitas dikalikan dengan faktor $g$ setiap kali penuh, banyaknya salinan per data bisa mendekati $\frac g{g-1}$, tepat setelah pindah ke blok yang baru. Berapa $g$ yang terkecil yang menjamin paling banyak 2.5 salinan per data?`, r`If the capacity is multiplied by a factor $g$ whenever it is full, the number of copies per item can come close to $\frac g{g-1}$, just after moving to a new block. What is the smallest $g$ that guarantees at most 2.5 copies per item?`], '', 5 / 3, [r`Setelah menyalin $c$ data, jumlah semua salinan $c+\frac cg+\frac c{g^2}+\dots=c\,\frac g{g-1}$. Dari $\frac g{g-1}\le2.5$ kita dapat $g\le2.5g-2.5$, jadi $g\ge\frac53$.`, r`After copying $c$ items, the sum of all copies is $c+\frac cg+\frac c{g^2}+\dots=c\,\frac g{g-1}$. From $\frac g{g-1}\le2.5$ we get $g\le2.5g-2.5$, so $g\ge\frac53$.`]),
    part([r`Di sebuah alat kendali **setiap** langkah harus murah, bukan hanya rata-ratanya. Karena itu kita tidak menyalin semuanya sekaligus. Saat blok dengan $M$ data penuh, kita pindah ke blok $2M$, dan blok lama tetap bisa dibaca. Setiap penambahan berikutnya juga menyalin $r$ data lama. Berapa $r$ yang terkecil supaya semua $M$ data lama selesai disalin sebelum blok baru itu penuh?`, r`In a controller **every** step must be cheap, not only the average. So we do not copy everything at once. When a block with $M$ items is full we move to a block of $2M$, and the old block can still be read. Every later addition also copies $r$ old items. What is the smallest $r$ for which all $M$ old items are copied before the new block is full?`], '', 1, [r`Di blok baru masih ada tempat untuk $2M-M=M$ data baru, jadi ada $M$ penambahan. Dengan $r=1$ tepat $M$ data lama tersalin. Setiap langkah sekarang berbiaya tetap, bahkan di kasus terburuk.`, r`The new block still has room for $2M-M=M$ new items, so there are $M$ additions. With $r=1$ exactly $M$ old items are copied. Every step now has a constant cost, even in the worst case.`], 0)),

  exam('ag-x-urut', 'ag-urut', 45, ['Berapa perbandingan?', 'How many comparisons?'],
    [r`Kita mengurutkan data yang semuanya berbeda. Di bagian (a), (b), dan (e) sebuah algoritma hanya boleh membandingkan dua data setiap kali, dan kita hitung perbandingannya.

**Batas bawah informasi.** $n$ data punya $n!$ urutan yang mungkin, dan $k$ perbandingan membedakan paling banyak $2^k$ kasus. Jadi $2^k\ge n!$. Diketahui $12!=479\,001\,600$.

**Merge sort** membagi data menjadi dua bagian, mengurutkan masing-masing, lalu menggabungkannya. Menggabungkan $n$ data memerlukan paling banyak $n-1$ perbandingan.

**Radix sort** tidak membandingkan sama sekali. Ia memotong setiap bilangan menjadi potongan $d$ bit, dan mengurutkan menurut satu potongan setiap putaran. Satu putaran memerlukan $n+2^d$ langkah.

Keenam bagian berdiri sendiri.`, r`We sort items that are all different. In parts (a), (b) and (e) an algorithm may only compare two items at a time, and we count its comparisons.

**The information lower bound.** $n$ items have $n!$ possible orders, and $k$ comparisons tell at most $2^k$ cases apart. So $2^k\ge n!$. We are given $12!=479\,001\,600$.

**Merge sort** splits the data in two parts, sorts each, and merges them. Merging $n$ items takes at most $n-1$ comparisons.

**Radix sort** does not compare at all. It cuts every number into pieces of $d$ bits, and sorts by one piece in every pass. One pass takes $n+2^d$ steps.

The six parts stand on their own.`], {},
    [r`Untuk (b), dengan $C(n)$ banyaknya perbandingan: $C(n)=C\bigl(\lfloor\frac n2\rfloor\bigr)+C\bigl(\lceil\frac n2\rceil\bigr)+n-1$. Untuk (e), siapa saja yang masih bisa menjadi yang kedua?`, r`For (b), with $C(n)$ the number of comparisons: $C(n)=C\bigl(\lfloor\frac n2\rfloor\bigr)+C\bigl(\lceil\frac n2\rceil\bigr)+n-1$. For (e), who can still be the second?`],
    part([r`Menurut batas bawah informasi, paling sedikit berapa perbandingan yang diperlukan untuk mengurutkan 12 data di kasus terburuk?`, r`By the information lower bound, at least how many comparisons are needed to sort 12 items in the worst case?`], '', 29, [r`$\log_212!=28.8$, jadi 29. Ternyata 29 pun tidak cukup: yang sebenarnya diperlukan adalah 30, dan itu dibuktikan dengan komputer pada tahun 1965. Batas informasi hanya batas bawah.`, r`$\log_212!=28.8$, so 29. It turns out that even 29 is not enough: the true number is 30, proved by computer in 1965. The information bound is only a lower bound.`], 0),
    part([r`Berapa perbandingan yang paling banyak dilakukan merge sort untuk 1000 data?`, r`What is the largest number of comparisons merge sort makes for 1000 items?`], '', 8977, [r`Rekurensi di petunjuk punya solusi $C(n)=nk-2^k+1$ dengan $k=\lceil\log_2n\rceil$. Untuk $n=1000$ kita punya $k=10$:

$$10\,000-1024+1=8977$$`, r`The recurrence in the hint has the solution $C(n)=nk-2^k+1$ with $k=\lceil\log_2n\rceil$. For $n=1000$ we have $k=10$:

$$10\,000-1024+1=8977$$`], 0),
    part([r`**Pasangan terbalik** adalah dua data dengan yang lebih besar ada di depan. Berapa rata-rata banyaknya di urutan acak dari 40 data?`, r`An **inversion** is a pair of items with the larger one in front. What is their mean number in a random order of 40 items?`], '', 390, [r`Setiap pasang terbalik dengan peluang $\frac12$, dan ada $\binom{40}2=780$ pasang. Jadi rata-ratanya 390. Insertion sort memerlukan sebanyak itu pertukaran.`, r`Every pair is inverted with probability $\frac12$, and there are $\binom{40}2=780$ pairs. So the mean is 390. That is how many swaps insertion sort needs.`]),
    part([r`Kita urutkan $n=10^6$ bilangan 64 bit dengan radix sort. Banyaknya langkah $\left\lceil\frac{64}d\right\rceil(n+2^d)$. Berapa yang terkecil, kalau $d$ boleh dipilih?`, r`We sort $n=10^6$ numbers of 64 bits with radix sort. The number of steps is $\left\lceil\frac{64}d\right\rceil(n+2^d)$. What is the smallest value, if $d$ may be chosen?`], '', 4262144, [r`Untuk setiap banyaknya putaran, $d$ terkecil yang cukup adalah yang terbaik:

| $d$ | Putaran | Langkah |
| 13 | 5 | 5 040 960 |
| 16 | 4 | 4 262 144 |
| 22 | 3 | 15 582 912 |

Yang terbaik $d=16$. Dengan potongan yang lebih besar tabel $2^d$ mulai lebih mahal daripada datanya sendiri.`, r`For each number of passes the smallest $d$ that suffices is best:

| $d$ | Passes | Steps |
| 13 | 5 | 5,040,960 |
| 16 | 4 | 4,262,144 |
| 22 | 3 | 15,582,912 |

The best is $d=16$. With larger pieces the table of $2^d$ starts to cost more than the data itself.`], 0),
    part([r`Kita cari data terbesar **kedua** dari 1000 data dengan sebuah turnamen: data bertanding berpasangan, dan yang lebih besar maju. Berapa perbandingan yang diperlukan di kasus terburuk?`, r`We look for the **second** largest of 1000 items with a tournament: items play in pairs, and the larger one advances. How many comparisons are needed in the worst case?`], '', 1008, [r`Setiap pertandingan menyingkirkan satu data, jadi juaranya ditemukan dengan 999 perbandingan. Yang kedua hanya bisa kalah dari juara itu, jadi ia salah satu dari paling banyak 10 lawannya. Mencari yang terbesar di antara 10 memerlukan 9 perbandingan lagi: $999+9=1008$.`, r`Every match eliminates one item, so the champion is found with 999 comparisons. The second can only have lost to that champion, so it is one of at most 10 opponents. Finding the largest of 10 takes 9 more comparisons: $999+9=1008$.`], 0),
    part([r`Algoritma untuk mencari nilai tengah memenuhi $T(n)=T\left(\frac n5\right)+T\left(\frac{7n}{10}\right)+n$. Abaikan pembulatan. Ke berapa $\frac{T(n)}n$ menuju untuk $n$ yang besar?`, r`An algorithm for finding the median satisfies $T(n)=T\left(\frac n5\right)+T\left(\frac{7n}{10}\right)+n$. Ignore the rounding. What does $\frac{T(n)}n$ tend to for large $n$?`], '', 10, [r`Coba $T(n)=an$: $a=\frac a5+\frac{7a}{10}+1$, jadi $\frac a{10}=1$ dan $a=10$. Ini linear karena $\frac15+\frac7{10}<1$: di setiap tingkat pekerjaannya menyusut menjadi 90%.`, r`Try $T(n)=an$: $a=\frac a5+\frac{7a}{10}+1$, so $\frac a{10}=1$ and $a=10$. It is linear because $\frac15+\frac7{10}<1$: at every level the work shrinks to 90%.`])),

  exam('ag-x-hash', 'ag-hash', 45, ['Tabel dengan 1000 tempat', 'A table with 1000 places'],
    [r`Sebuah **fungsi hash** memberi setiap kunci sebuah tempat di tabel. Kita anggap ia benar-benar acak: setiap kunci jatuh di tempat mana pun dengan peluang yang sama, dan semua kunci saling bebas. **Tabrakan** terjadi kalau dua kunci mendapat tempat yang sama.

Di bagian (a) sampai (c) kita masukkan 500 kunci ke tabel dengan 1000 tempat.

Bagian (d) memakai **hash sempurna dua lapis**. Lapis pertama menyebar kuncinya, dan setiap tempat yang berisi $n_i$ kunci lalu mendapat tabel kecil sendiri dengan $n_i^2$ tempat.

Bagian (e) memakai **filter Bloom**: sebuah larik bit yang mulai dengan 0. Setiap kunci yang disimpan menyalakan $k$ bit yang dipilih oleh $k$ fungsi hash. Sebuah kunci dianggap ada kalau semua $k$ bitnya menyala, jadi jawaban “ada” kadang salah. Bagian (e) dan (f) berdiri sendiri.`, r`A **hash function** gives every key a place in a table. We take it to be truly random: every key falls into any place with equal probability, and all keys are independent. A **collision** happens if two keys get the same place.

In parts (a) to (c) we put 500 keys into a table with 1000 places.

Part (d) uses **two-level perfect hashing**. The first level spreads the keys, and every place that holds $n_i$ keys then gets a small table of its own with $n_i^2$ places.

Part (e) uses a **Bloom filter**: an array of bits that start at 0. Every stored key switches on $k$ bits chosen by $k$ hash functions. A key is taken to be present if all its $k$ bits are on, so the answer “present” is sometimes wrong. Parts (e) and (f) stand on their own.`], {},
    [r`Harapan boleh dijumlahkan tanpa kebebasan. Jumlahkan menurut tempat atau menurut pasangan kunci.`, r`Expectations may be added without independence. Add over places or over pairs of keys.`],
    part([r`Berapa rata-rata banyaknya **pasangan** kunci yang bertabrakan?`, r`What is the mean number of **pairs** of keys that collide?`], '', 124.75, [r`Dua kunci tertentu bertabrakan dengan peluang $\frac1{1000}$, dan ada $\binom{500}2=124\,750$ pasang. Rata-ratanya 124.75.`, r`Two particular keys collide with probability $\frac1{1000}$, and there are $\binom{500}2=124\,750$ pairs. The mean is 124.75.`]),
    part([r`Berapa peluang bahwa satu tempat tertentu kosong?`, r`What is the probability that one particular place is empty?`], '', 0.999 ** 500, [r`Setiap kunci melewatkan tempat itu dengan peluang 0.999, jadi $0.999^{500}=0.606$. Itu hampir sama dengan $e^{-1/2}$, dengan $\frac12$ rata-rata banyaknya kunci per tempat.`, r`Every key misses that place with probability 0.999, so $0.999^{500}=0.606$. That is almost $e^{-1/2}$, with $\frac12$ the mean number of keys per place.`]),
    part([r`Berapa rata-rata banyaknya tempat yang berisi **lebih dari satu** kunci?`, r`What is the mean number of places that hold **more than one** key?`], '', 1000 * (1 - 0.999 ** 500 - 0.5 * 0.999 ** 499), [r`Untuk satu tempat, kurangi 1 dengan peluang untuk nol dan untuk tepat satu kunci. Lalu kalikan dengan 1000:

$$1000\left(1-0.999^{500}-500\cdot0.001\cdot0.999^{499}\right)=90.1$$`, r`For one place, subtract from 1 the probabilities of zero and of exactly one key. Then multiply by 1000:

$$1000\left(1-0.999^{500}-500\cdot0.001\cdot0.999^{499}\right)=90.1$$`]),
    part([r`Hash sempurna dua lapis: lapis pertama menyebar 500 kunci ke 500 tempat. Berapa rata-rata dari $\sum n_i^2$, yaitu banyaknya tempat di semua tabel kecil bersama?`, r`Two-level perfect hashing: the first level spreads 500 keys over 500 places. What is the mean of $\sum n_i^2$, the number of places in all small tables together?`], '', 999, [r`Di sebuah tempat dengan $n_i$ kunci ada $\frac{n_i(n_i-1)}2$ pasangan yang bertabrakan. Jadi $\sum n_i^2$ sama dengan banyaknya kunci ditambah dua kali banyaknya pasangan itu:

$$500+2\cdot\frac{\binom{500}2}{500}=500+499=999$$

Memorinya hanya sekitar dua kali banyaknya kunci, walaupun setiap tabel kecil dibuat dengan ukuran kuadrat.`, r`In a place with $n_i$ keys there are $\frac{n_i(n_i-1)}2$ colliding pairs. So $\sum n_i^2$ equals the number of keys plus twice the number of those pairs:

$$500+2\cdot\frac{\binom{500}2}{500}=500+499=999$$

The memory is only about twice the number of keys, although every small table has a quadratic size.`]),
    part([r`Sebuah filter Bloom punya 10 bit per kunci yang disimpan dan $k=7$ fungsi hash. Berapa persen peluang bahwa ia menjawab “ada” untuk sebuah kunci yang tidak pernah disimpan?`, r`A Bloom filter has 10 bits per stored key and $k=7$ hash functions. What is the percentage probability that it answers “present” for a key that was never stored?`], '%', 100 * (1 - exp(-0.7)) ** 7, [r`Rata-rata setiap bit dipilih $\frac7{10}$ kali, jadi ia masih 0 dengan peluang kira-kira $e^{-0.7}=0.497$. Ketujuh bit harus menyala: $(1-e^{-0.7})^7=0.82\%$. Hanya 10 bit per kunci, berapa pun panjang kuncinya.`, r`On average every bit is chosen $\frac7{10}$ times, so it is still 0 with a probability of about $e^{-0.7}=0.497$. All seven bits must be on: $(1-e^{-0.7})^7=0.82\%$. Only 10 bits per key, however long the keys are.`]),
    part([r`Sebuah program tidak menyimpan kuncinya sendiri, hanya **sidik jari** 64 bit yang acak. Dua kunci tertukar kalau sidik jarinya sama. Berapa **juta** kunci yang boleh disimpan sampai rata-rata banyaknya pasangan yang tertukar mencapai $10^{-6}$?`, r`A program does not store its keys themselves, only a random 64-bit **fingerprint**. Two keys are confused if their fingerprints are equal. How many **million** keys may be stored until the mean number of confused pairs reaches $10^{-6}$?`], '', sqrt(2e-6 * 2 ** 64) / 1e6, [r`Ada kira-kira $\frac{n^2}2$ pasang, masing-masing dengan peluang $2^{-64}$. Dari $\frac{n^2}2\cdot2^{-64}=10^{-6}$ kita dapat $n=\sqrt{2\cdot10^{-6}\cdot2^{64}}=6.07\cdot10^6$.`, r`There are about $\frac{n^2}2$ pairs, each with probability $2^{-64}$. From $\frac{n^2}2\cdot2^{-64}=10^{-6}$ we get $n=\sqrt{2\cdot10^{-6}\cdot2^{64}}=6.07\cdot10^6$.`])),

  exam('ag-x-avl', 'ag-avl', 45, ['Menghitung pohon', 'Counting trees'],
    [r`Di sebuah **pohon pencarian biner** setiap simpul menyimpan satu kunci. Semua kunci di anak kirinya lebih kecil, dan semua di anak kanannya lebih besar. Untuk mencari sebuah kunci kita turun dari akarnya, jadi yang penting adalah tinggi pohonnya.

Di soal ini **tinggi** dihitung dalam simpul: pohon dengan satu simpul punya tinggi 1, dan pohon kosong 0.

Sebuah **pohon AVL** menjaga agar di setiap simpul tinggi kedua anaknya berbeda paling banyak 1. Ia melakukannya dengan **rotasi**, yang menata ulang beberapa simpul setelah setiap perubahan.

Bagian (c) dan (d) tentang aturan yang lebih longgar, dan bagian (e) tentang pohon tanpa aturan apa pun.`, r`In a **binary search tree** every node stores one key. All keys in its left child are smaller, and all those in its right child are larger. To find a key we go down from the root, so what matters is the height of the tree.

In this problem the **height** counts nodes: a tree with one node has height 1, and an empty tree 0.

An **AVL tree** keeps the heights of the two children of every node within 1 of each other. It does so with **rotations**, which rearrange a few nodes after every change.

Parts (c) and (d) are about a looser rule, and part (e) is about a tree without any rule.`], {},
    [r`Pecah pohonnya menurut akarnya. Pohon yang paling kurus dengan tinggi $h$ punya satu anak dengan tinggi $h-1$, dan anak yang lain serendah yang diizinkan.`, r`Split the tree at its root. The thinnest tree of height $h$ has one child of height $h-1$, and the other child is as low as is allowed.`],
    part([r`Paling sedikit berapa simpul di sebuah pohon AVL dengan tinggi 10?`, r`What is the smallest number of nodes in an AVL tree of height 10?`], '', 143, [r`$N_h=N_{h-1}+N_{h-2}+1$ dengan $N_1=1$ dan $N_2=2$: 1, 2, 4, 7, 12, 20, 33, 54, 88, 143. Ini bilangan Fibonacci dikurangi satu, $F_{12}-1$.`, r`$N_h=N_{h-1}+N_{h-2}+1$ with $N_1=1$ and $N_2=2$: 1, 2, 4, 7, 12, 20, 33, 54, 88, 143. These are Fibonacci numbers less one, $F_{12}-1$.`], 0),
    part([r`Berapa bentuk yang berbeda dari pohon AVL dengan 7 simpul?`, r`How many different shapes are there of AVL trees with 7 nodes?`], '', 17, [r`**Tinggi 3.** Hanya pohon yang penuh punya 7 simpul: 1 bentuk.

**Tinggi 4.** Satu anak punya tinggi 3, jadi paling sedikit 4 simpul, dan anak yang lain punya tinggi 2 atau 3. Bersama keduanya harus punya 6 simpul. Hanya $4+2$ yang mungkin, karena dua anak dengan tinggi 3 sudah memerlukan 8. Pohon dengan tinggi 3 dan 4 simpul punya 4 bentuk, dan pohon dengan 2 simpul punya 2 bentuk. Yang tinggi boleh di kiri atau di kanan: $2\cdot4\cdot2=16$.

Seluruhnya 17.`, r`**Height 3.** Only the full tree has 7 nodes: 1 shape.

**Height 4.** One child has height 3, so at least 4 nodes, and the other child has height 2 or 3. Together they must have 6 nodes. Only $4+2$ is possible, because two children of height 3 already need 8. The trees of height 3 with 4 nodes have 4 shapes, and those with 2 nodes have 2 shapes. The taller one may be left or right: $2\cdot4\cdot2=16$.

In all 17.`], 0),
    part([r`Longgarkan aturannya: tinggi kedua anak boleh berbeda paling banyak 2. Paling sedikit berapa simpul sekarang di sebuah pohon dengan tinggi 10?`, r`Loosen the rule: the heights of the two children may differ by at most 2. What is now the smallest number of nodes in a tree of height 10?`], '', 59, [r`Anak yang rendah sekarang punya tinggi $h-3$: $N_h=N_{h-1}+N_{h-3}+1$, dengan $N_1=1$, $N_2=2$, $N_3=3$. Berturut-turut 1, 2, 3, 5, 8, 12, 18, 27, 40, 59.`, r`The low child now has height $h-3$: $N_h=N_{h-1}+N_{h-3}+1$, with $N_1=1$, $N_2=2$, $N_3=3$. In turn 1, 2, 3, 5, 8, 12, 18, 27, 40, 59.`], 0),
    part([r`Untuk pohon dengan aturan yang longgar itu, tinggi terburuk dengan $n$ simpul kira-kira $c\log_2n$. Berapa $c$?`, r`For trees with that looser rule the worst height with $n$ nodes is about $c\log_2n$. What is $c$?`], '', 1 / log2(1.465571231876768), [r`Untuk $h$ yang besar $N_h$ tumbuh seperti $x^h$, dengan $x^3=x^2+1$. Akarnya $x=1.4656$. Dari $n=x^h$ kita dapat $h=\frac{\log_2n}{\log_2x}$, jadi $c=\frac1{\log_21.4656}=1.81$. Untuk pohon AVL yang biasa $c=1.44$.`, r`For large $h$ the numbers $N_h$ grow like $x^h$, with $x^3=x^2+1$. The root is $x=1.4656$. From $n=x^h$ we get $h=\frac{\log_2n}{\log_2x}$, so $c=\frac1{\log_21.4656}=1.81$. For ordinary AVL trees $c=1.44$.`]),
    part([r`Kita masukkan $n=1000$ kunci dalam urutan acak ke sebuah pohon pencarian **tanpa** rotasi. Lalu kita cari salah satu kunci itu, masing-masing dengan peluang yang sama. Berapa simpul yang rata-rata dilihat, termasuk kunci itu sendiri? Pakai $H_{1000}=1+\frac12+\dots+\frac1{1000}=7.4855$.`, r`We insert $n=1000$ keys in random order into a search tree **without** rotations. Then we look up one of those keys, each with equal probability. How many nodes are looked at on average, the key itself included? Use $H_{1000}=1+\frac12+\dots+\frac1{1000}=7.4855$.`], '', 2 * 1.001 * 7.485470860550345 - 3, [r`**Kapan sebuah kunci dilihat.** Beri nomor kunci-kuncinya menurut besarnya. Kunci $j$ ada di jalan ke kunci $i$ tepat kalau $j$ yang pertama masuk di antara semua kunci dari $i$ sampai $j$. Peluangnya $\frac1{\lvert i-j\rvert+1}$.

**Jumlahkan** untuk semua $j$, dan rata-ratakan untuk semua $i$:

$$2\left(1+\frac1n\right)H_n-3=11.99$$

Itu hanya sekitar 2 simpul lebih banyak daripada tinggi terbaik yang mungkin, 10. Masalahnya hanya urutan yang tidak acak, misalnya data yang sudah terurut.`, r`**When a key is looked at.** Number the keys by size. Key $j$ is on the way to key $i$ exactly if $j$ was the first to be inserted among all keys from $i$ to $j$. Its probability is $\frac1{\lvert i-j\rvert+1}$.

**Add** over all $j$, and average over all $i$:

$$2\left(1+\frac1n\right)H_n-3=11.99$$

That is only about 2 nodes more than the best possible height, 10. The trouble is only with orders that are not random, such as data that is already sorted.`])),

  exam('ag-x-tumpuk', 'ag-tumpuk', 40, ['Heap sampai ke dasarnya', 'Heaps to the bottom'],
    [r`Sebuah **heap** biner adalah pohon yang terisi tingkat demi tingkat dari kiri, dengan satu aturan: setiap simpul lebih kecil daripada anak-anaknya. Jadi yang terkecil selalu ada di puncak, tetapi di antara kedua anak tidak ada urutan.

Untuk **membangun heap sekaligus** kita taruh datanya di pohon itu dalam urutan apa pun. Lalu kita perbaiki dari bawah ke atas: setiap simpul ditukar dengan anak terkecilnya selama ia lebih besar. Sebuah simpul turun paling banyak sejauh **tingginya**, yaitu banyaknya tingkat di bawahnya.

Semua data berbeda. Heap dengan 7 dan 15 data mengisi 3 dan 4 tingkat sampai penuh. Bagian (e) memakai heap dengan $d$ anak per simpul.`, r`A binary **heap** is a tree that is filled level by level from the left, with one rule: every node is smaller than its children. So the smallest is always on top, but between the two children there is no order.

To **build a heap at once** we put the data into that tree in any order. Then we repair it from the bottom up: every node is swapped with its smallest child as long as it is larger. A node sinks at most as far as its **height**, the number of levels below it.

All items are different. Heaps with 7 and 15 items fill 3 and 4 levels completely. Part (e) uses a heap with $d$ children per node.`], {},
    [r`Untuk menghitung banyaknya heap: yang terkecil pasti ada di puncak, dan data yang lain boleh dibagi dengan bebas ke kiri dan ke kanan.`, r`To count heaps: the smallest is surely on top, and the other items may be divided freely between left and right.`],
    part([r`Paling banyak berapa pertukaran yang terjadi kalau kita membangun heap dari 255 data sekaligus?`, r`What is the largest number of swaps when we build a heap of 255 items at once?`], '', 247, [r`Pohonnya punya 8 tingkat penuh. Ada 128 daun dengan tinggi 0, 64 simpul dengan tinggi 1, dan seterusnya sampai satu akar dengan tinggi 7. Jumlah semua tingginya $64\cdot1+32\cdot2+\dots+1\cdot7=256-8-1=247$. Itu kurang dari satu pertukaran per data.`, r`The tree has 8 full levels. There are 128 leaves of height 0, 64 nodes of height 1, and so on up to one root of height 7. The sum of all heights is $64\cdot1+32\cdot2+\dots+1\cdot7=256-8-1=247$. That is less than one swap per item.`], 0),
    part([r`Berapa heap yang berbeda yang bisa dibuat dari 7 bilangan yang berbeda?`, r`How many different heaps can be made from 7 different numbers?`], '', 80, [r`Yang terkecil ada di puncak. Pilih 3 dari 6 yang lain untuk sisi kiri, dengan $\binom63=20$ cara. Di setiap sisi yang terkecil ada di atas, dan kedua yang lain boleh ditukar, jadi 2 cara. Seluruhnya $20\cdot2\cdot2=80$.`, r`The smallest is on top. Choose 3 of the 6 others for the left side, in $\binom63=20$ ways. On each side the smallest is at the top, and the two others may be exchanged, so 2 ways. In all $20\cdot2\cdot2=80$.`], 0),
    part([r`Berapa heap yang berbeda yang bisa dibuat dari 15 bilangan yang berbeda?`, r`How many different heaps can be made from 15 different numbers?`], '', 21964800, [r`Dengan cara yang sama: 7 dari 14 bilangan pergi ke kiri, dan setiap sisi adalah heap dengan 7 bilangan: $\binom{14}7\cdot80^2=3432\cdot6400=21\,964\,800$.`, r`In the same way: 7 of the 14 numbers go left, and each side is a heap of 7 numbers: $\binom{14}7\cdot80^2=3432\cdot6400=21\,964\,800$.`], 0),
    part([r`Kita pilih salah satu dari 80 heap dengan 7 bilangan itu secara acak. Berapa peluang bahwa yang terkecil **ketiga** ada langsung di bawah puncak?`, r`We pick one of those 80 heaps of 7 numbers at random. What is the probability that the **third** smallest is directly below the top?`], '', 0.6, [r`Yang terkecil kedua selalu langsung di bawah puncak, karena hanya yang terkecil boleh ada di atasnya. Ia ada di kiri atau di kanan, 2 cara. Kalau yang ketiga ada di tempat di sebelahnya, keempat bilangan yang lain bebas di keempat daun, dengan $4!=24$ cara. Peluangnya $\frac{2\cdot24}{80}=0.6$.`, r`The second smallest is always directly below the top, because only the smallest may be above it. It is on the left or on the right, 2 ways. If the third is in the place next to it, the four other numbers are free in the four leaves, in $4!=24$ ways. The probability is $\frac{2\cdot24}{80}=0.6$.`]),
    part([r`Sebuah heap boleh punya $d$ anak per simpul. Pohonnya lalu lebih rendah, dengan $\frac{\log_2n}{\log_2d}$ tingkat, tetapi di setiap tingkat kita harus membandingkan $d$ anak. Mengambil satu kelompok anak dari memori berbiaya sama dengan 16 perbandingan. Biayanya jadi sebanding dengan $\frac{d+16}{\log_2d}$. Berapa bilangan bulat $d$ yang terbaik?`, r`A heap may have $d$ children per node. The tree is then lower, with $\frac{\log_2n}{\log_2d}$ levels, but at every level we must compare $d$ children. Fetching one group of children from memory costs as much as 16 comparisons. So the cost is proportional to $\frac{d+16}{\log_2d}$. What is the best whole number $d$?`], '', 11, [r`Turunannya nol kalau $d(\ln d-1)=16$, jadi di $d=11.2$. Bandingkan kedua tetangganya: untuk $d=11$ biayanya 7.805 dan untuk $d=12$ 7.810. Jadi 11. Dengan $d=2$ biayanya 18, lebih dari dua kali lipat.`, r`The derivative is zero when $d(\ln d-1)=16$, so at $d=11.2$. Compare the two neighbours: for $d=11$ the cost is 7.805 and for $d=12$ it is 7.810. So 11. With $d=2$ the cost is 18, more than twice as much.`], 0)),
];

const NETWORK = [
  exam('ag-x-graf', 'ag-graf', 45, ['Keadaan sebagai titik', 'States as nodes'],
    [r`Sebuah **graf** terdiri dari **titik** dan **sisi** yang menghubungkan dua titik. Banyak soal tidak menyebut graf sama sekali, tetapi menjadi mudah begitu kita menemukan grafnya. Sering titiknya adalah **keadaan** dari sebuah sistem, dan sisinya adalah langkah yang diizinkan.

Lalu ada tiga jenis pertanyaan. Langkah paling sedikit adalah **jarak**, dan BFS menemukannya dengan memeriksa keadaan-keadaan menurut jaraknya dari awal. Pekerjaan yang harus menunggu pekerjaan lain memerlukan **urutan topologis**, yaitu urutan yang memenuhi semua syarat. Dan membagi benda yang bertentangan ke beberapa kelompok adalah **pewarnaan**: dua titik yang bertetangga harus punya warna yang berbeda.

Keenam bagian berdiri sendiri.`, r`A **graph** consists of **nodes** and of **edges** that join two nodes. Many problems do not mention a graph at all, but become easy once we find it. Often the nodes are the **states** of a system, and the edges are the moves that are allowed.

Then there are three kinds of questions. The fewest moves are a **distance**, and BFS finds it by examining the states by their distance from the start. Jobs that must wait for other jobs need a **topological order**, an order that meets all the conditions. And dividing conflicting things into groups is a **colouring**: two neighbouring nodes must have different colours.

The six parts stand on their own.`], {},
    [r`Tanyakan dulu: apa titiknya, apa sisinya, dan apakah jawabannya sebuah jarak, sebuah urutan, atau sebuah pewarnaan?`, r`Ask first: what are the nodes, what are the edges, and is the answer a distance, an order or a colouring?`],
    part([r`Kita punya dua teko kosong dengan isi 7 dan 5 liter, dan sebuah keran. Satu langkah berarti mengisi satu teko sampai penuh, mengosongkan satu teko, atau menuang dari satu teko ke yang lain sampai yang satu kosong atau yang lain penuh. Paling sedikit berapa langkah sampai salah satu teko berisi tepat 6 liter?`, r`We have two empty jugs that hold 7 and 5 litres, and a tap. One move means filling a jug to the top, emptying a jug, or pouring from one jug into the other until the one is empty or the other is full. What is the smallest number of moves until one of the jugs holds exactly 6 litres?`], '', 10, [r`Tulis keadaan sebagai (teko besar, teko kecil). Setelah langkah pertama hanya ada dua jalan yang tidak kembali ke keadaan yang sudah dilihat.

**Mulai dengan teko besar:** (7,0), (2,5), (2,0), (0,2), (7,2), (4,5), (4,0), (0,4), (7,4), (6,5). Itu 10 langkah.

**Mulai dengan teko kecil:** (0,5), (5,0), (5,5), (7,3), (0,3), (3,0), (3,5), (7,1), (0,1), (1,0), (1,5), (6,0). Itu 12 langkah.

Jadi yang terpendek 10.`, r`Write a state as (large jug, small jug). After the first move there are only two ways that do not return to a state already seen.

**Starting with the large jug:** (7,0), (2,5), (2,0), (0,2), (7,2), (4,5), (4,0), (0,4), (7,4), (6,5). That is 10 moves.

**Starting with the small jug:** (0,5), (5,0), (5,5), (7,3), (0,3), (3,0), (3,5), (7,1), (0,1), (1,0), (1,5), (6,0). That is 12 moves.

So the shortest is 10.`], 0),
    part([r`Delapan gerbang disusun dalam 2 baris dan 4 kolom. Setiap gerbang membaca keluaran dari tetangga kirinya dan tetangga atasnya, kalau ada. Sebuah simulator menghitung gerbang satu demi satu, dan sebuah gerbang baru boleh dihitung setelah gerbang yang dibacanya. Berapa urutan yang sah?`, r`Eight gates are arranged in 2 rows and 4 columns. Every gate reads the outputs of its left and its upper neighbour, if they exist. A simulator computes the gates one by one, and a gate may be computed only after the gates it reads. How many valid orders are there?`], '', 14, [r`Di setiap baris urutannya dari kiri ke kanan. Jadi yang dipilih hanyalah baris mana yang maju berikutnya, dan baris bawah tidak pernah boleh lebih jauh daripada baris atas. Banyaknya susunan seperti itu adalah bilangan Catalan $C_4=\frac15\binom84=14$.`, r`In each row the order is from left to right. So the only choice is which row advances next, and the lower row may never be further than the upper one. The number of such arrangements is the Catalan number $C_4=\frac15\binom84=14$.`], 0),
    part([r`Tiga penghitung menghitung modulo 4, 5, dan 6. Semuanya mulai dari 0 dan naik satu bersama-sama di setiap clock. Bersama mereka punya $4\cdot5\cdot6=120$ keadaan. Berapa di antaranya yang pernah tercapai?`, r`Three counters count modulo 4, 5 and 6. All start at 0 and go up by one together at every clock. Together they have $4\cdot5\cdot6=120$ states. How many of these are ever reached?`], '', 60, [r`Setiap keadaan hanya punya satu keadaan berikutnya, jadi grafnya sebuah lingkaran. Ia kembali ke awal setelah kelipatan bersama yang terkecil dari 4, 5, dan 6, yaitu 60. Separuh keadaannya tidak pernah muncul, karena paritas penghitung pertama dan ketiga selalu sama.`, r`Every state has only one next state, so the graph is a loop. It returns to the start after the least common multiple of 4, 5 and 6, which is 60. Half of the states never appear, because the parities of the first and the third counter always agree.`], 0),
    part([r`Seekor kuda catur berdiri di satu pojok papan $8\times8$. Setiap langkahnya dua kotak ke satu arah dan satu kotak ke samping. Paling sedikit berapa langkah ke pojok yang berseberangan secara diagonal?`, r`A chess knight stands in one corner of an $8\times8$ board. Each of its moves goes two squares in one direction and one square sideways. What is the smallest number of moves to the diagonally opposite corner?`], '', 6, [r`Tujuannya 7 kolom dan 7 baris jauhnya, bersama 14. Setiap langkah menempuh paling banyak 3 dari itu, jadi paling sedikit 5 langkah. Tetapi setiap langkah berganti warna kotak, dan kedua pojok itu berwarna sama. Jadi banyaknya langkah genap, paling sedikit 6. Enam langkah memang cukup, misalnya $(2,1),(1,2),(-1,2),(2,-1),(1,2),(2,1)$.`, r`The goal is 7 columns and 7 rows away, 14 together. Every move covers at most 3 of these, so at least 5 moves. But every move changes the colour of the square, and the two corners have the same colour. So the number of moves is even, at least 6. Six moves are indeed enough, for example $(2,1),(1,2),(-1,2),(2,-1),(1,2),(2,1)$.`], 0),
    part([r`Kabel yang terlalu dekat satu sama lain tidak boleh dibuat dengan masker yang sama. 15 kabel berhasil dibagi ke dua masker. Paling banyak berapa pasang kabel yang terlalu dekat di antara mereka?`, r`Wires that are too close to each other may not be made with the same mask. 15 wires have been divided over two masks successfully. At most how many pairs of them can be too close?`], '', 56, [r`Pasangan yang terlalu dekat selalu terdiri dari satu kabel di masker pertama dan satu di masker kedua. Dengan $a$ dan $15-a$ kabel ada paling banyak $a(15-a)$ pasang, dan itu paling besar untuk $7\cdot8=56$.`, r`A pair that is too close always consists of one wire on the first mask and one on the second. With $a$ and $15-a$ wires there are at most $a(15-a)$ pairs, and that is largest for $7\cdot8=56$.`], 0),
    part([r`Tujuh kabel membentuk sebuah lingkaran, dan setiap kabel terlalu dekat dengan kedua tetangganya. Dengan 3 masker yang berbeda, berapa cara membagi kabel-kabel itu?`, r`Seven wires form a loop, and every wire is too close to its two neighbours. With 3 different masks, in how many ways can the wires be divided?`], '', 126, [r`Untuk jalur yang terbuka ada $3\cdot2^6$ cara. Dari itu kurangi yang kabel pertama dan terakhirnya sama, dan itu adalah pewarnaan dari lingkaran dengan 6 kabel. Diulangi terus, ini memberi rumus $2^n+(-1)^n\cdot2$ untuk lingkaran dengan $n$ kabel. Untuk $n=7$: $128-2=126$. Dengan 2 masker tidak ada cara sama sekali, karena 7 ganjil.`, r`For an open path there are $3\cdot2^6$ ways. Subtract those in which the first and last wires agree, and these are the colourings of a loop of 6 wires. Repeating this gives the formula $2^n+(-1)^n\cdot2$ for a loop of $n$ wires. For $n=7$: $128-2=126$. With 2 masks there is no way at all, because 7 is odd.`], 0)),

  exam('ag-x-jalur', 'ag-jalur', 45, ['Satu graf, enam pertanyaan', 'One graph, six questions'],
    [r`Sebuah graf berarah punya enam titik: awal S, akhir T, dan A, B, C, D di antaranya. Setiap sisi hanya boleh dilewati ke arah panahnya, dan punya panjang:

| Sisi | S→A | S→B | B→A | A→C | B→C | B→D | C→D | C→T | D→T |
| Panjang | 4 | 2 | 1 | 5 | 8 | 10 | 2 | 6 | 3 |

Graf ini tidak punya lingkaran. Jadi titik-titiknya bisa disusun dalam **urutan topologis**, dengan setiap sisi mengarah ke depan: S, B, A, C, D, T. Dalam urutan itu setiap besaran bisa dihitung titik demi titik, karena semua pendahulunya sudah selesai.

Kalau sisi-sisinya adalah pekerjaan dengan lamanya, jalan yang **terpanjang** disebut jalur kritis. Ia menentukan kapan semuanya selesai.

Bagian (a) sampai (d) memakai graf ini apa adanya. Bagian (e) dan (f) menambahkan sesuatu.`, r`A directed graph has six nodes: the start S, the end T, and A, B, C, D in between. Every edge may be used only in the direction of its arrow, and has a length:

| Edge | S→A | S→B | B→A | A→C | B→C | B→D | C→D | C→T | D→T |
| Length | 4 | 2 | 1 | 5 | 8 | 10 | 2 | 6 | 3 |

This graph has no loop. So its nodes can be put in a **topological order**, with every edge pointing forwards: S, B, A, C, D, T. In that order every quantity can be computed node by node, because all its predecessors are already done.

If the edges are jobs with their durations, the **longest** path is called the critical path. It decides when everything is finished.

Parts (a) to (d) use this graph as it is. Parts (e) and (f) add something.`], {},
    [r`Untuk setiap titik, tulis satu angka dari angka para pendahulunya: minimum, maksimum, atau jumlah.`, r`For every node, write one number from the numbers of its predecessors: a minimum, a maximum or a sum.`],
    part([r`Berapa panjang jalan terpendek dari S ke T?`, r`What is the length of the shortest path from S to T?`], '', 13, [r`$B=2$, $A=\min(4,3)=3$, $C=\min(8,10)=8$, $D=\min(12,10)=10$, $T=\min(14,13)=13$. Jalannya S→B→A→C→D→T.`, r`$B=2$, $A=\min(4,3)=3$, $C=\min(8,10)=8$, $D=\min(12,10)=10$, $T=\min(14,13)=13$. The path is S→B→A→C→D→T.`], 0),
    part([r`Berapa panjang jalur kritis, yaitu jalan **terpanjang** dari S ke T?`, r`What is the length of the critical path, the **longest** path from S to T?`], '', 16, [r`$B=2$, $A=\max(4,3)=4$, $C=\max(9,10)=10$, $D=\max(12,12)=12$, $T=\max(16,15)=16$. Jalannya S→B→C→T.`, r`$B=2$, $A=\max(4,3)=4$, $C=\max(9,10)=10$, $D=\max(12,12)=12$, $T=\max(16,15)=16$. The path is S→B→C→T.`], 0),
    part([r`Berapa jalan yang berbeda ada dari S ke T?`, r`How many different paths are there from S to T?`], '', 7, [r`Banyaknya jalan ke sebuah titik adalah jumlah dari banyaknya jalan ke pendahulunya: $B=1$, $A=2$, $C=2+1=3$, $D=1+3=4$, $T=3+4=7$.`, r`The number of paths to a node is the sum of the numbers of paths to its predecessors: $B=1$, $A=2$, $C=2+1=3$, $D=1+3=4$, $T=3+4=7$.`], 0),
    part([r`Paling banyak berapa panjang sisi A→C boleh bertambah tanpa mengubah panjang jalur kritis?`, r`By how much at most may the length of the edge A→C grow without changing the length of the critical path?`], '', 1, [r`Jalan terpanjang lewat A→C adalah 4 ke A, lalu 5, lalu 6 dari C ke T: 15. Jalur kritisnya 16, jadi kelonggarannya (slack) 1.`, r`The longest path through A→C is 4 to A, then 5, then 6 from C to T: 15. The critical path is 16, so its slack is 1.`], 0),
    part([r`Algoritma A* memakai taksiran $h$ untuk jarak yang masih tersisa ke T. Taksiran itu **konsisten** kalau di setiap sisi $u\to v$ dengan panjang $w$ berlaku $h(u)\le w+h(v)$. Diketahui $h(T)=0$ dan $h(D)=3$. Berapa $h(C)$ terbesar yang masih konsisten?`, r`The A* algorithm uses an estimate $h$ for the distance that remains to T. The estimate is **consistent** if on every edge $u\to v$ of length $w$ we have $h(u)\le w+h(v)$. Given are $h(T)=0$ and $h(D)=3$. What is the largest $h(C)$ that is still consistent?`], '', 5, [r`Dari C ada dua sisi: ke T dengan panjang 6 dan ke D dengan panjang 2. Jadi $h(C)\le\min(6+0,\ 2+3)=5$. Itu persis jarak yang sebenarnya dari C ke T.`, r`Two edges leave C: to T with length 6 and to D with length 2. So $h(C)\le\min(6+0,\ 2+3)=5$. That is exactly the true distance from C to T.`], 0),
    part([r`Panjang sisi B→A sekarang diganti menjadi $-4$. Berapa panjang jalan terpendek dari S ke T?`, r`The length of the edge B→A is now changed to $-4$. What is the length of the shortest path from S to T?`], '', 8, [r`$B=2$, $A=\min(4,-2)=-2$, $C=\min(3,10)=3$, $D=\min(12,5)=5$, $T=\min(9,8)=8$. Dengan panjang negatif algoritma Dijkstra tidak lagi dijamin benar, tetapi cara menurut urutan topologis tetap benar.`, r`$B=2$, $A=\min(4,-2)=-2$, $C=\min(3,10)=3$, $D=\min(12,5)=5$, $T=\min(9,8)=8$. With negative lengths Dijkstra's algorithm is no longer guaranteed to be right, but the method by topological order still is.`], 0)),

  exam('ag-x-selisih', 'ag-selisih', 50, ['Meminjam waktu dari tetangga', 'Borrowing time from neighbours'],
    [r`Di sebuah chip **register** menyimpan data di setiap tepi clock. Di antara dua register sinyal melewati gerbang-gerbang, dan itu memerlukan waktu. Tepi clock dengan **periode** $T$ tidak harus tiba di semua register pada saat yang sama. Di register $u$ ia tiba $s_u$ lebih lambat dari waktu acuan, dan kita boleh memilih $s_u$ itu. Perbedaannya disebut **skew**.

Untuk jalur dari $u$ ke $v$ ada dua syarat. Jalur yang terlama, dengan tunda $D$ (sudah termasuk waktu setup), harus tiba sebelum tepi clock yang **berikutnya**: $s_u-s_v\le T-D$. Jalur yang tersingkat, dengan tunda $d$ (sudah dikurangi waktu hold), tidak boleh tiba sebelum data lama disimpan: $s_v-s_u\le d$.

Ada tiga register dan empat jalur, semuanya dalam ps:

| Jalur | A→B | B→C | C→A | A→C |
| $D$ | 800 | 500 | 650 | 900 |
| $d$ | 200 | 100 | 300 | 400 |

Kalau kita jumlahkan syarat-syarat di sepanjang sebuah lingkaran, semua $s$ hilang, dan yang tersisa adalah batas untuk $T$.`, r`On a chip **registers** store data at every clock edge. Between two registers the signal passes through gates, and that takes time. The clock edge, with **period** $T$, need not arrive at all registers at the same moment. At register $u$ it arrives $s_u$ later than a reference time, and we may choose that $s_u$. The difference is called **skew**.

For a path from $u$ to $v$ there are two conditions. The longest path, with delay $D$ (setup time included), must arrive before the **next** clock edge: $s_u-s_v\le T-D$. The shortest path, with delay $d$ (hold time already subtracted), may not arrive before the old data is stored: $s_v-s_u\le d$.

There are three registers and four paths, all in ps:

| Path | A→B | B→C | C→A | A→C |
| $D$ | 800 | 500 | 650 | 900 |
| $d$ | 200 | 100 | 300 | 400 |

If we add the conditions along a loop, all the $s$ cancel, and what remains is a limit on $T$.`], {},
    [r`Daftar dulu semua lingkarannya, juga yang terdiri dari dua jalur saja. Setelah $T$ diketahui, setiap syarat menjadi batas untuk satu selisih.`, r`First list all the loops, also those of only two paths. Once $T$ is known, every condition becomes a limit on one difference.`],
    part([r`Berapa periode terpendek kalau semua register menerima clock pada saat yang sama, jadi tanpa skew?`, r`What is the shortest period if all registers receive the clock at the same moment, so without skew?`], 's', 900e-12, [r`Kalau semua $s$ sama, syaratnya $T\ge D$ untuk setiap jalur. Jalur yang terlama, A→C, menentukan: 900 ps.`, r`If all $s$ are equal, the condition is $T\ge D$ for every path. The longest path, A→C, decides: 900 ps.`]),
    part([r`Batas mana untuk $T$ yang diberikan oleh lingkaran A→B→C→A, dari syarat setup saja?`, r`What limit on $T$ does the loop A→B→C→A give, from the setup conditions alone?`], 's', 650e-12, [r`Jumlahkan ketiga syaratnya: $0\le3T-(800+500+650)$, jadi $T\ge\frac{1950}3=650$ ps. Itu rata-rata tunda di sepanjang lingkaran.`, r`Add the three conditions: $0\le3T-(800+500+650)$, so $T\ge\frac{1950}3=650$ ps. That is the mean delay along the loop.`]),
    part([r`Berapa periode terpendek kalau semua $s$ boleh dipilih dengan bebas?`, r`What is the shortest period if all the $s$ may be chosen freely?`], 's', 775e-12, [r`Lingkaran A→C→A memberi $T\ge\frac{900+650}2=775$ ps, lebih besar dari 650. Setup dan hold di jalur yang sama bersama memberi $T\ge D-d$, paling banyak 600 ps. Jadi 775 ps, dan bagian (d) sampai (f) menunjukkan bahwa semua syarat memang bisa dipenuhi.`, r`The loop A→C→A gives $T\ge\frac{900+650}2=775$ ps, more than 650. Setup and hold on the same path together give $T\ge D-d$, at most 600 ps. So 775 ps, and parts (d) to (f) show that all conditions can indeed be met.`]),
    part([r`Dengan periode itu, berapa $s_C-s_A$?`, r`With that period, what is $s_C-s_A$?`], 's', 125e-12, [r`Setup di A→C: $s_C-s_A\ge900-775=125$ ps. Setup di C→A: $s_C-s_A\le775-650=125$ ps. Kedua batas bertemu, jadi tidak ada pilihan. Clock di C datang 125 ps lebih lambat, dan jalur yang lama itu meminjam waktu dari jalur yang kembali.`, r`Setup on A→C: $s_C-s_A\ge900-775=125$ ps. Setup on C→A: $s_C-s_A\le775-650=125$ ps. The two limits meet, so there is no choice. The clock at C comes 125 ps later, and the long path borrows time from the path that returns.`]),
    part([r`Dengan periode itu, berapa $s_B-s_A$ terkecil yang boleh?`, r`With that period, what is the smallest $s_B-s_A$ allowed?`], 's', 25e-12, [r`Setup di A→B: $s_B-s_A\ge800-775=25$ ps. Hold di B→C: $s_C-s_B\le100$, jadi $s_B-s_A\ge125-100=25$ ps. Kebetulan keduanya sama.`, r`Setup on A→B: $s_B-s_A\ge800-775=25$ ps. Hold on B→C: $s_C-s_B\le100$, so $s_B-s_A\ge125-100=25$ ps. By coincidence both are the same.`]),
    part([r`Berapa lebar selang nilai yang masih boleh dipilih untuk $s_B-s_A$?`, r`How wide is the range of values that may still be chosen for $s_B-s_A$?`], 's', 175e-12, [r`Dari atas, hold di A→B memberi $s_B-s_A\le200$ ps, dan setup di B→C memberi $s_B-s_C\le275$, jadi $s_B-s_A\le400$ ps. Yang berlaku 200 ps. Selangnya dari 25 sampai 200 ps, dengan lebar 175 ps. Pilih nilai di tengah, supaya ada cadangan di kedua sisi.`, r`From above, hold on A→B gives $s_B-s_A\le200$ ps, and setup on B→C gives $s_B-s_C\le275$, so $s_B-s_A\le400$ ps. The one that counts is 200 ps. The range goes from 25 to 200 ps, a width of 175 ps. Choose a value in the middle, to have a margin on both sides.`])),

  exam('ag-x-dp', 'ag-dp', 50, ['Isi mejanya', 'Fill in the table'],
    [r`**Pemrograman dinamis** memecah sebuah masalah menjadi masalah-masalah yang lebih kecil dari jenis yang sama, dan menyimpan setiap jawaban di sebuah tabel. Jadi tidak ada yang dihitung dua kali. Yang harus ditemukan adalah **rekurensinya**: bagaimana satu jawaban didapat dari jawaban-jawaban yang lebih kecil.

**Untuk bagian (d) dan (e).** Sebuah ransel boleh diisi paling banyak 55 kg. Setiap barang dibawa utuh atau tidak sama sekali:

| Barang | 1 | 2 | 3 | 4 | 5 |
| Nilai | 60 | 100 | 120 | 70 | 90 |
| Berat (kg) | 10 | 20 | 30 | 15 | 25 |

Bagian yang lain berdiri sendiri. Tulis rekurensinya dulu, dan baru setelah itu angkanya.`, r`**Dynamic programming** splits a problem into smaller problems of the same kind, and stores every answer in a table. So nothing is computed twice. What must be found is the **recurrence**: how one answer follows from smaller answers.

**For parts (d) and (e).** A knapsack may hold at most 55 kg. Every item is taken whole or not at all:

| Item | 1 | 2 | 3 | 4 | 5 |
| Value | 60 | 100 | 120 | 70 | 90 |
| Weight (kg) | 10 | 20 | 30 | 15 | 25 |

The other parts stand on their own. Write down the recurrence first, and only then the numbers.`], {},
    [r`Untuk (f), potong papannya menjadi blok selebar dua kolom. Selain tiga cara di blok yang pertama, untuk setiap blok yang lebih panjang ada dua cara yang tidak punya sambungan tegak di dalamnya.`, r`For (f), cut the board into blocks two columns wide. Besides the three ways for the first block, for every longer block there are two ways that have no vertical cut inside.`],
    part([r`**Jarak edit** di antara dua kata adalah banyaknya perubahan paling sedikit yang mengubah kata yang satu menjadi yang lain. Satu perubahan berarti menyisipkan, menghapus, atau mengganti satu huruf. Berapa jarak edit di antara “resistor” dan “transistor”?`, r`The **edit distance** between two words is the smallest number of changes that turn the one into the other. One change means inserting, deleting or replacing one letter. What is the edit distance between “resistor” and “transistor”?`], '', 3, [r`Sisipkan t di depan, ganti e dengan a, dan sisipkan n: tiga perubahan. Kurang dari itu tidak bisa. Panjang katanya berbeda dua huruf, jadi paling sedikit perlu dua sisipan, dan huruf e tidak ada di “transistor”, jadi ia harus hilang juga.`, r`Insert t in front, replace e by a, and insert n: three changes. Fewer is impossible. The lengths of the words differ by two letters, so at least two insertions are needed, and the letter e does not occur in “transistor”, so it must go as well.`], 0),
    part([r`Kita sejajarkan dua kata yang masing-masing punya 4 huruf. Setiap kolom berisi satu huruf dari setiap kata, atau satu huruf dari salah satu kata berhadapan dengan tempat kosong. Berapa cara menyejajarkan kedua kata itu?`, r`We align two words of 4 letters each. Every column holds one letter from each word, or one letter from one of the words opposite a gap. In how many ways can the two words be aligned?`], '', 321, [r`Lihat kolom yang terakhir. Ia salah satu dari tiga jenis, jadi

$$A(i,j)=A(i-1,j-1)+A(i-1,j)+A(i,j-1),\qquad A(i,0)=A(0,j)=1$$

Di diagonal tabelnya kita dapat 1, 3, 13, 63, 321. Untuk dua kata dengan 100 huruf bilangan ini punya lebih dari 70 digit, tetapi tabelnya hanya $101\times101$ kotak.`, r`Look at the last column. It is one of three kinds, so

$$A(i,j)=A(i-1,j-1)+A(i-1,j)+A(i,j-1),\qquad A(i,0)=A(0,j)=1$$

On the diagonal of the table we get 1, 3, 13, 63, 321. For two words of 100 letters this number has more than 70 digits, but the table has only $101\times101$ cells.`], 0),
    part([r`Kita kalikan empat matriks $ABCD$ dengan ukuran $10\times30$, $30\times5$, $5\times60$, dan $60\times8$. Mengalikan matriks $p\times q$ dengan $q\times r$ memerlukan $pqr$ perkalian angka. Berapa perkalian paling sedikit, kalau tanda kurungnya boleh dipilih?`, r`We multiply four matrices $ABCD$ of sizes $10\times30$, $30\times5$, $5\times60$ and $60\times8$. Multiplying a $p\times q$ by a $q\times r$ matrix takes $pqr$ multiplications of numbers. What is the smallest number of multiplications, if the brackets may be chosen?`], '', 4300, [r`Rekurensinya mencoba setiap tempat untuk perkalian yang terakhir. Yang terbaik $(AB)(CD)$: $10\cdot30\cdot5=1500$, lalu $5\cdot60\cdot8=2400$, lalu $10\cdot5\cdot8=400$. Jumlahnya 4300. Ukuran 5 yang kecil di tengah itulah tempat yang baik untuk memotong.`, r`The recurrence tries every place for the last multiplication. The best is $(AB)(CD)$: $10\cdot30\cdot5=1500$, then $5\cdot60\cdot8=2400$, then $10\cdot5\cdot8=400$. The total is 4300. The small size 5 in the middle is the good place to cut.`], 0),
    part([r`Berapa nilai terbesar yang bisa dibawa di ransel 55 kg itu?`, r`What is the largest value that can be carried in the 55 kg knapsack?`], '', 250, [r`Tabelnya memberi nilai terbaik untuk setiap berat dan setiap awal dari daftar barang. Untuk setiap barang pilihannya dua: tidak dibawa, atau dibawa dengan sisa berat yang lebih kecil. Yang terbaik adalah barang 1, 2, dan 5, dengan $10+20+25=55$ kg dan nilai $60+100+90=250$.`, r`The table gives the best value for every weight and every beginning of the list of items. For each item there are two choices: leave it, or take it with less weight remaining. The best are items 1, 2 and 5, with $10+20+25=55$ kg and the value $60+100+90=250$.`], 0),
    part([r`**Cara rakus** mengambil barang menurut nilai per kilogram, dari yang tertinggi, selama barangnya masih muat. Berapa persen dari nilai terbaik yang dicapainya?`, r`The **greedy method** takes the items by value per kilogram, highest first, as long as the item still fits. What percentage of the best value does it reach?`], '%', 92, [r`Nilai per kilogramnya 6, 5, 4, 4.67, dan 3.6. Cara rakus mengambil barang 1, 2, dan 4, dengan 45 kg dan nilai 230. Lalu tersisa 10 kg, dan tidak ada barang yang muat. Hasilnya $\frac{230}{250}=92\%$.`, r`The values per kilogram are 6, 5, 4, 4.67 and 3.6. The greedy method takes items 1, 2 and 4, with 45 kg and the value 230. Then 10 kg are left, and no item fits. The result is $\frac{230}{250}=92\%$.`]),
    part([r`Berapa cara menutup papan $3\times10$ dengan kartu domino $1\times2$, tanpa celah dan tanpa tumpang tindih?`, r`In how many ways can a $3\times10$ board be covered with $1\times2$ dominoes, without gaps and without overlap?`], '', 571, [r`Tulis $f(n)$ untuk papan $3\times2n$. Menurut petunjuknya $f(n)=3f(n-1)+2f(n-2)+2f(n-3)+\dots+2f(0)$. Kurangi dengan rumus yang sama untuk $n-1$, dan hampir semuanya hilang:

$$f(n)=4f(n-1)-f(n-2)$$

Mulai dari $f(0)=1$ dan $f(1)=3$ kita dapat 1, 3, 11, 41, 153, 571.`, r`Write $f(n)$ for the $3\times2n$ board. By the hint $f(n)=3f(n-1)+2f(n-2)+2f(n-3)+\dots+2f(0)$. Subtract the same formula for $n-1$, and almost everything cancels:

$$f(n)=4f(n-1)-f(n-2)$$

Starting from $f(0)=1$ and $f(1)=3$ we get 1, 3, 11, 41, 153, 571.`], 0)),

  exam('ag-x-sulit', 'ag-sulit', 50, ['Seberapa susah persisnya?', 'Exactly how hard?'],
    [r`**SAT** bertanya apakah sebuah rumus logika bisa dibuat benar. Rumusnya terdiri dari **klausa** yang semuanya harus terpenuhi. Sebuah klausa menyebut beberapa peubah, masing-masing dengan atau tanpa “bukan”, dan ia terpenuhi kalau paling sedikit satu di antaranya benar. Di **3-SAT** setiap klausa menyebut tiga peubah. Tidak ada cara cepat yang diketahui untuk SAT, dan ia **NP-lengkap**: cara cepat untuknya memberi cara cepat untuk semua masalah di NP.

**Untuk bagian (a) dan (b).** Paritas dari 16 bit adalah XOR dari semua bitnya. Kita tulis syarat “paritasnya 1” sebagai klausa. **Cara Tseitin** memberi keluaran setiap gerbang sebuah peubah baru, dan satu gerbang XOR dengan dua masukan memerlukan 4 klausa.

**Untuk bagian (c) dan (d).** Sebuah **penutup titik** adalah sekelompok titik sehingga setiap sisi graf menyentuh paling sedikit satu di antaranya.

**Untuk bagian (e) dan (f).** Di 3-SAT acak setiap klausa menyebut tiga peubah yang berbeda, masing-masing dengan “bukan” dengan peluang $\frac12$.`, r`**SAT** asks whether a logical formula can be made true. The formula consists of **clauses** that must all be satisfied. A clause names some variables, each with or without a “not”, and it is satisfied if at least one of them is true. In **3-SAT** every clause names three variables. No fast method is known for SAT, and it is **NP-complete**: a fast method for it would give a fast method for every problem in NP.

**For parts (a) and (b).** The parity of 16 bits is the XOR of all the bits. We write the condition “the parity is 1” as clauses. **Tseitin's method** gives the output of every gate a new variable, and one XOR gate with two inputs takes 4 clauses.

**For parts (c) and (d).** A **vertex cover** is a set of nodes such that every edge of the graph touches at least one of them.

**For parts (e) and (f).** In random 3-SAT every clause names three different variables, each with a “not” with probability $\frac12$.`], {},
    [r`Untuk (b): mengubah satu bit saja sudah membalik paritasnya. Jadi sebuah klausa yang tidak menyebut semua bit juga akan melarang masukan yang benar.`, r`For (b): changing a single bit already flips the parity. So a clause that does not name all the bits would also forbid a correct input.`],
    part([r`Kita hitung paritas 16 bit dengan 15 gerbang XOR, dan menulisnya dengan cara Tseitin. Satu klausa lagi meminta agar keluarannya 1. Berapa klausa seluruhnya?`, r`We compute the parity of 16 bits with 15 XOR gates, and write it by Tseitin's method. One more clause demands that the output is 1. How many clauses are there in all?`], '', 61, [r`$15\cdot4+1=61$. Banyaknya klausa tumbuh linear dengan banyaknya gerbang.`, r`$15\cdot4+1=61$. The number of clauses grows linearly with the number of gates.`], 0),
    part([r`Berapa klausa yang paling sedikit diperlukan untuk syarat yang sama **tanpa** peubah baru, jadi hanya dengan ke-16 bit masukannya?`, r`What is the smallest number of clauses for the same condition **without** new variables, so with the 16 input bits only?`], '', 32768, [r`Sebuah klausa yang menyebut semua 16 bit melarang tepat satu masukan. Menurut petunjuknya klausa yang lebih pendek tidak boleh dipakai. Separuh dari $2^{16}$ masukan punya paritas yang salah, jadi diperlukan $2^{15}=32\,768$ klausa. Peubah baru jadi sangat berharga.`, r`A clause that names all 16 bits forbids exactly one input. By the hint shorter clauses may not be used. Half of the $2^{16}$ inputs have the wrong parity, so $2^{15}=32\,768$ clauses are needed. So new variables are worth a great deal.`], 0),
    part([r`Sebuah cara sederhana untuk mencari penutup titik: selama masih ada sisi yang belum tertutup, ambil salah satunya dan masukkan **kedua** ujungnya. Kita pakai cara itu di jalur lurus dengan 10 titik dan 9 sisi. Paling **sedikit** berapa titik yang bisa dipilihnya, kalau pilihan sisinya menguntungkan?`, r`A simple method for finding a vertex cover: as long as some edge is not covered, take one such edge and include **both** its ends. We use this method on a straight path with 10 nodes and 9 edges. What is the **smallest** number of nodes it can choose, if its choices of edges are lucky?`], '', 6, [r`Satu sisi yang dipilih menutup dirinya sendiri dan paling banyak dua tetangganya, jadi 3 sisi. Untuk 9 sisi diperlukan paling sedikit tiga pilihan, dan sisi ke-2, ke-5, dan ke-8 memang cukup. Itu 6 titik.

Penutup yang terkecil punya 5 titik. Cara ini tidak pernah memilih lebih dari dua kali yang terbaik.`, r`An edge that is chosen covers itself and at most two neighbours, so 3 edges. For 9 edges at least three choices are needed, and the 2nd, 5th and 8th edges are indeed enough. That is 6 nodes.

The smallest cover has 5 nodes. This method never chooses more than twice the best.`], 0),
    part([r`Sebuah algoritma yang tepat menemukan penutup dengan paling banyak $k$ titik dalam $2^k\cdot10^6$ langkah. Komputer kita melakukan $10^9$ langkah per detik, dan boleh berjalan satu hari. Berapa $k$ yang terbesar?`, r`An exact algorithm finds a cover of at most $k$ nodes in $2^k\cdot10^6$ steps. Our computer does $10^9$ steps per second, and may run for one day. What is the largest $k$?`], '', 26, [r`Satu hari adalah 86 400 s, jadi $8.64\cdot10^{13}$ langkah. Dari $2^k\le8.64\cdot10^7$ kita dapat $k\le26.4$, jadi 26. Komputer yang dua kali lebih cepat hanya menambah satu.`, r`One day is 86,400 s, so $8.64\cdot10^{13}$ steps. From $2^k\le8.64\cdot10^7$ we get $k\le26.4$, so 26. A computer twice as fast adds only one.`], 0),
    part([r`Kita punya 400 klausa 3-SAT acak, dan menentukan nilai setiap peubah dengan melempar koin. Berapa klausa yang rata-rata terpenuhi?`, r`We have 400 random 3-SAT clauses, and choose the value of every variable by tossing a coin. How many clauses are satisfied on average?`], '', 350, [r`Sebuah klausa hanya gagal kalau ketiga bagiannya salah, dengan peluang $\frac18$. Jadi rata-ratanya $\frac78\cdot400=350$.

Håstad membuktikan pada tahun 2001 bahwa menjamin bagian yang lebih baik dari $\frac78$, untuk rumus yang bisa dipenuhi seluruhnya, sudah NP-susah. Jadi melempar koin sudah sebaik jaminan mana pun yang bisa diharapkan.`, r`A clause fails only if all three of its parts are false, with probability $\frac18$. So the mean is $\frac78\cdot400=350$.

Håstad proved in 2001 that guaranteeing a share better than $\frac78$, for formulas that can be satisfied completely, is already NP-hard. So tossing coins is as good as any guarantee we can hope for.`]),
    part([r`Sebuah rumus 3-SAT acak punya 100 peubah dan $m$ klausa. Mulai dari $m$ berapa rata-rata banyaknya jawaban yang memenuhi semuanya di bawah 1?`, r`A random 3-SAT formula has 100 variables and $m$ clauses. From which $m$ on is the mean number of solutions that satisfy everything below 1?`], '', 520, [r`Setiap dari $2^{100}$ pilihan nilai memenuhi semua klausa dengan peluang $\left(\frac78\right)^m$. Dari $2^{100}\left(\frac78\right)^m<1$ kita dapat

$$m>100\,\frac{\ln2}{\ln\frac87}=519.1,$$

jadi 520. Peralihan yang sebenarnya teramati lebih awal, di sekitar 4.27 klausa per peubah. Di sekitar titik itu ada rumus-rumus acak yang paling susah.`, r`Each of the $2^{100}$ choices of values satisfies all clauses with probability $\left(\frac78\right)^m$. From $2^{100}\left(\frac78\right)^m<1$ we get

$$m>100\,\frac{\ln2}{\ln\frac87}=519.1,$$

so 520. The transition actually observed comes earlier, at about 4.27 clauses per variable. Around that point lie the hardest random formulas.`], 0)),
];


const OLYMPIAD = [
  exam('ag-o-buaya', 'ag-jalur', 75, ['Penjaga yang menutup lorong', 'The guard who closes corridors'],
    [r`Kamu dikejar di sebuah gua bawah tanah. Gua itu terdiri dari kamar-kamar yang dihubungkan oleh lorong dua arah. Setiap lorong butuh waktu tertentu untuk dilewati. Beberapa kamar adalah pintu keluar, dan kamu mulai di kamar 0.

Seorang penjaga menghalangimu. Setiap kali kamu masuk ke sebuah kamar yang bukan pintu keluar, dia boleh menutup **satu** lorong dari kamar itu. Kamu melihat lorong mana yang ditutup, lalu memilih salah satu lorong lain. Kalau kamu nanti kembali ke kamar yang sama, dia boleh menutup lorong yang berbeda, dan lorong yang lama terbuka lagi. Lorong yang baru saja kamu lewati juga boleh ditutupnya.

Penjaga selalu bermain sebaik mungkin supaya kamu terlambat. Sebuah **strategi** adalah rencana yang menyebutkan, untuk setiap kamar dan setiap lorong yang ditutup di sana, lorong mana yang kamu pilih. Yang dicari: waktu terkecil $T$ sehingga ada strategi yang membawamu keluar paling lambat setelah $T$, apa pun yang dilakukan penjaga. Tulis **nilai** sebuah kamar untuk waktu $T$ itu kalau kamu mulai dari kamar tersebut.

**Denah kita.** Pintu keluarnya kamar 5, 6, dan 7. Lorongnya:

| Lorong | Waktu | Lorong | Waktu | Lorong | Waktu |
| 0–1 | 3 | 1–6 | 4 | 3–6 | 8 |
| 0–2 | 5 | 2–4 | 1 | 4–6 | 5 |
| 0–3 | 4 | 2–5 | 7 | 4–7 | 2 |
| 1–2 | 2 | 2–7 | 9 | | |
| 1–4 | 6 | 3–5 | 3 | | |`, r`You are being chased in an underground cave. The cave consists of rooms joined by two-way corridors. Each corridor takes a certain time to pass. Some rooms are exits, and you start in room 0.

A guard hinders you. Whenever you enter a room that is not an exit, he may close **one** corridor of that room. You see which corridor is closed, and then choose one of the others. If you come back to the same room later, he may close a different corridor, and the old one is open again. He may also close the corridor you have just come through.

The guard always plays as well as possible to delay you. A **strategy** is a plan that says, for every room and every corridor closed there, which corridor you choose. We look for the smallest time $T$ for which there is a strategy that gets you out after $T$ at the latest, whatever the guard does. Write the **value** of a room for this time $T$ if you start from that room.

**Our map.** The exits are the rooms 5, 6 and 7. The corridors are:

| Corridor | Time | Corridor | Time | Corridor | Time |
| 0–1 | 3 | 1–6 | 4 | 3–6 | 8 |
| 0–2 | 5 | 2–4 | 1 | 4–6 | 5 |
| 0–3 | 4 | 2–5 | 7 | 4–7 | 2 |
| 1–2 | 2 | 2–7 | 9 | | |
| 1–4 | 6 | 3–5 | 3 | | |`],
    src('IOI 2011, Crocodile (ditulis ulang; (a) dan (f) contoh resminya, denah dan bagian lain dari kami)', 'https://infos.infosbg.com/files/Contests/IOI/2011/day2/statements/crocodile.pdf'),
    [r`Untuk setiap lorong, jumlahkan waktunya dengan nilai kamar di ujungnya. Penjaga menutup pilihan terbaikmu, jadi nilai sebuah kamar adalah pilihan terbaik **kedua**. Hitung mundur dari semua pintu keluar, seperti algoritma Dijkstra, dan tetapkan nilai sebuah kamar pada saat ia dicapai untuk kedua kalinya.`, r`For every corridor, add its time to the value of the room at its end. The guard closes your best choice, so the value of a room is its **second** best choice. Work backwards from all exits, as in Dijkstra's algorithm, and settle the value of a room at the moment it is reached for the second time.`],
    part([r`Kerjakan dahulu denah kecil dari contoh resminya. Lorongnya 0–1: 2, 0–2: 3, 2–3: 1, dan 2–4: 4. Pintu keluarnya kamar 1, 3, dan 4. Berapa nilai kamar 0?`, r`First do the small map of the official example. The corridors are 0–1: 2, 0–2: 3, 2–3: 1 and 2–4: 4. The exits are the rooms 1, 3 and 4. What is the value of room 0?`], '', 7, [r`**Kamar 2.** Dari sini ada lorong ke pintu keluar 3 dengan waktu 1 dan ke pintu keluar 4 dengan waktu 4. Penjaga menutup yang pertama, jadi nilainya 4.

**Kamar 0.** Lewat lorong ke kamar 1 waktunya 2. Lewat kamar 2 waktunya $3+4=7$. Penjaga menutup lorong ke kamar 1, jadi nilainya 7.`, r`**Room 2.** From here there is a corridor to exit 3 with time 1, and one to exit 4 with time 4. The guard closes the first, so the value is 4.

**Room 0.** Through the corridor to room 1 the time is 2. Through room 2 it is $3+4=7$. The guard closes the corridor to room 1, so the value is 7.`], 0),
    part([r`Sekarang denah kita. Berapa waktu tersingkat dari kamar 0 ke sebuah pintu keluar kalau **tidak ada** penjaga?`, r`Now our map. What is the shortest time from room 0 to an exit if there is **no** guard?`], '', 7, [r`Ini soal jalur terpendek biasa. Dua jalur sama cepatnya: $0\to1\to6$ dengan $3+4=7$, dan $0\to3\to5$ dengan $4+3=7$. Lewat kamar 2 paling cepat $5+1+2=8$.`, r`This is an ordinary shortest path problem. Two paths are equally fast: $0\to1\to6$ with $3+4=7$, and $0\to3\to5$ with $4+3=7$. Through room 2 the best is $5+1+2=8$.`], 0),
    part([r`Dengan penjaga, berapa nilai kamar 4?`, r`With the guard, what is the value of room 4?`], '', 5, [r`Kamar 4 punya lorong ke pintu keluar 7 (waktu 2) dan ke pintu keluar 6 (waktu 5). Penjaga menutup lorong ke 7, jadi kamu keluar lewat 6 setelah 5. Lorong ke kamar 1 dan 2 tidak membantu, karena dari sana kamu masih harus berjalan lagi: nilai kamar 2 adalah 7 dan nilai kamar 1 adalah 9, seperti dihitung di (d).`, r`Room 4 has a corridor to exit 7 (time 2) and to exit 6 (time 5). The guard closes the corridor to 7, so you leave through 6 after 5. The corridors to the rooms 1 and 2 do not help, because from there you still have to go on: the value of room 2 is 7 and that of room 1 is 9, as calculated in (d).`], 0),
    part([r`Dengan penjaga, berapa nilai kamar 1?`, r`With the guard, what is the value of room 1?`], '', 9, [r`**Kamar 2 dahulu.** Lewat kamar 4: $1+5=6$. Ke pintu keluar 5: 7. Ke pintu keluar 7: 9. Yang terbaik kedua 7, jadi nilai kamar 2 adalah 7.

**Kamar 1.** Ke pintu keluar 6: 4. Lewat kamar 2: $2+7=9$. Lewat kamar 4: $6+5=11$. Yang terbaik kedua adalah 9.`, r`**Room 2 first.** Through room 4: $1+5=6$. To exit 5: 7. To exit 7: 9. The second best is 7, so the value of room 2 is 7.

**Room 1.** To exit 6: 4. Through room 2: $2+7=9$. Through room 4: $6+5=11$. The second best is 9.`], 0),
    part([r`Dengan penjaga, berapa nilai kamar 0? Jelaskan juga kenapa sebuah kamar boleh ditetapkan pada saat ia dicapai untuk kedua kalinya.`, r`With the guard, what is the value of room 0? Explain also why a room may be settled at the moment it is reached for the second time.`], '', 12, [r`**Kamar 3.** Ke pintu keluar 5: 3, dan ke pintu keluar 6: 8. Nilainya 8.

**Kamar 0.** Lewat kamar 1: $3+9=12$. Lewat kamar 2: $5+7=12$. Lewat kamar 3: $4+8=12$. Ketiganya sama, jadi nilainya 12.

**Kenapa caranya benar.** Algoritma itu menetapkan kamar menurut nilai yang makin besar, mulai dari pintu keluar yang bernilai 0. Semua waktu lorong positif. Jadi tawaran yang datang belakangan ke sebuah kamar tidak pernah lebih kecil dari yang datang lebih dahulu. Dua tawaran pertama adalah yang terbaik dan yang terbaik kedua, dan tawaran kedua itulah nilai kamarnya. Setiap lorong diperiksa paling banyak sekali di setiap arah, jadi biayanya sama dengan Dijkstra biasa. $\blacksquare$`, r`**Room 3.** To exit 5: 3, and to exit 6: 8. The value is 8.

**Room 0.** Through room 1: $3+9=12$. Through room 2: $5+7=12$. Through room 3: $4+8=12$. All three are equal, so the value is 12.

**Why the method is right.** The algorithm settles rooms in order of growing value, starting from the exits, whose value is 0. All corridor times are positive. So an offer that reaches a room later is never smaller than one that came earlier. The first two offers are the best and the second best, and the second offer is the value of the room. Every corridor is examined at most once in each direction, so the cost is that of the ordinary Dijkstra. $\blacksquare$`], 0),
    part([r`Kerjakan contoh resmi yang kedua. Lorongnya 0–2: 4, 0–3: 3, 3–2: 2, 2–1: 10, 0–1: 100, 0–4: 7, dan 3–4: 9. Pintu keluarnya kamar 1 dan 3. Berapa nilai kamar 0?`, r`Do the second official example. The corridors are 0–2: 4, 0–3: 3, 3–2: 2, 2–1: 10, 0–1: 100, 0–4: 7 and 3–4: 9. The exits are the rooms 1 and 3. What is the value of room 0?`], '', 14, [r`**Kamar 2.** Ke pintu keluar 3: 2, dan ke pintu keluar 1: 10. Nilainya 10.

**Kamar 0.** Ke pintu keluar 3: 3. Lewat kamar 2: $4+10=14$. Ke pintu keluar 1: 100. Kamar 4 hanya punya lorong ke 3 dan kembali ke 0, jadi lewat sana butuh lebih lama. Yang terbaik kedua 14.`, r`**Room 2.** To exit 3: 2, and to exit 1: 10. The value is 10.

**Room 0.** To exit 3: 3. Through room 2: $4+10=14$. To exit 1: 100. Room 4 only has corridors to 3 and back to 0, so going through it takes longer. The second best is 14.`], 0),
    part([r`Kembali ke denah kita, tetapi penjaga sekarang boleh menutup **dua** lorong setiap kali. Berapa banyak dari kamar 0 sampai 4 yang menjadi jebakan, artinya penjaga bisa menahanmu di dalam gua selamanya?`, r`Back to our map, but now the guard may close **two** corridors each time. How many of the rooms 0 to 4 become traps, which means that the guard can keep you in the cave forever?`], '', 5, [r`Sekarang nilai sebuah kamar adalah pilihan terbaik **ketiga**. Pada langkah terakhir kamu keluar dari sebuah kamar langsung ke pintu keluar. Supaya itu tidak bisa dicegah, kamar itu harus punya paling sedikit tiga lorong langsung ke pintu keluar.

Kamar 0 punya 0 lorong seperti itu, kamar 1 punya 1, dan kamar 2, 3, serta 4 masing-masing 2. Jadi tidak ada kamar tempat kamu bisa keluar dengan pasti, dan kelima kamar itu semuanya jebakan.`, r`The value of a room is now its **third** best choice. In the last step you go from some room straight to an exit. For this to be unstoppable, the room must have at least three corridors straight to exits.

Room 0 has 0 such corridors, room 1 has 1, and the rooms 2, 3 and 4 have 2 each. So there is no room from which you can surely leave, and all five rooms are traps.`], 0)),
  exam('ag-o-kota', 'ag-graf', 75, ['Kota tanpa lubang', 'A city without holes'],
    [r`Sebuah kota dibangun dari $N$ blok di sebuah kisi kotak. Setiap blok mengisi satu kotak, dan ditulis sebagai (baris, kolom). Dua blok **bertetangga** kalau kotaknya punya satu sisi yang sama: atas, bawah, kiri, atau kanan. Kota itu memenuhi dua syarat:

Pertama, dari setiap blok kamu bisa berjalan ke setiap blok lain lewat blok-blok yang bertetangga. Kedua, dari setiap kotak kosong kamu bisa berjalan ke setiap kotak kosong lain lewat kotak-kotak kosong yang bertetangga. Syarat kedua berarti kota itu tidak punya lubang di dalamnya.

Jarak $d(a,b)$ antara dua blok adalah banyaknya langkah paling sedikit dari $a$ ke $b$ lewat blok yang bertetangga. Yang dicari adalah jumlah $\sum d(a,b)$ untuk semua pasangan blok, dan setiap pasangan dihitung sekali. Di soal aslinya $N$ bisa sampai 100 000, jadi mencoba semua pasangan terlalu lambat.

**Contoh kita** punya 11 blok. Tanda # adalah blok, dan titik adalah kotak kosong:

| | kol. 3 | kol. 4 | kol. 5 | kol. 6 |
| baris 2 | . | . | # | # |
| baris 3 | # | . | . | # |
| baris 4 | # | # | # | # |
| baris 5 | # | # | . | # |`, r`A city is built of $N$ blocks on a square grid. Each block fills one cell, and is written as (row, column). Two blocks are **neighbours** if their cells share a side: up, down, left or right. The city satisfies two conditions:

First, from every block you can walk to every other block through neighbouring blocks. Second, from every empty cell you can walk to every other empty cell through neighbouring empty cells. The second condition means that the city has no holes inside.

The distance $d(a,b)$ of two blocks is the smallest number of steps from $a$ to $b$ through neighbouring blocks. We look for the sum $\sum d(a,b)$ over all pairs of blocks, each pair counted once. In the original problem $N$ can be up to 100,000, so trying all pairs is too slow.

**Our example** has 11 blocks. The sign # is a block, and a dot is an empty cell:

| | col. 3 | col. 4 | col. 5 | col. 6 |
| row 2 | . | . | # | # |
| row 3 | # | . | . | # |
| row 4 | # | # | # | # |
| row 5 | # | # | . | # |`],
    src('IOI 2012, Ideal City (ditulis ulang; pertanyaan (a) sampai (f) dibuat untuk pengerjaan dengan tangan)', 'https://infos.infosbg.com/files/Contests/IOI/2012/day2/statements/city.pdf'),
    [r`Hitung langkah tegak dan langkah mendatar secara terpisah. Untuk langkah tegak, gabungkan setiap ruas blok yang bersambung di satu baris menjadi satu titik, dan hubungkan ruas yang bersentuhan. Karena kota itu tidak berlubang, graf ini sebuah **pohon**. Kalau sebuah sisi pohon memisahkan $k$ blok dari $N-k$ blok lainnya, sisi itu dilewati oleh $k(N-k)$ pasangan.`, r`Count the vertical steps and the horizontal steps separately. For the vertical ones, merge every connected run of blocks in a row into one node, and join runs that touch. Because the city has no holes, this graph is a **tree**. If an edge of the tree separates $k$ blocks from the other $N-k$, it is crossed by $k(N-k)$ pairs.`],
    part([r`Untuk contoh kita: berapa jumlah langkah **tegak** saja, untuk semua pasangan blok?`, r`For our example: what is the sum of the **vertical** steps only, over all pairs of blocks?`], '', 80, [r`**Ruas mendatarnya.** Baris 2 punya satu ruas dengan 2 blok. Baris 3 punya dua ruas dengan masing-masing 1 blok. Baris 4 punya satu ruas dengan 4 blok. Baris 5 punya ruas dengan 2 blok dan ruas dengan 1 blok.

**Pohonnya.** Ruas di baris 4 ada di tengah. Setiap sisi memisahkan kota menjadi dua bagian:

| Sisi | Blok di satu sisi | Pasangan yang lewat |
| baris 2 dan (3,6) | 2 | $2\cdot9=18$ |
| (3,6) dan baris 4 | 3 | $3\cdot8=24$ |
| (3,3) dan baris 4 | 1 | $1\cdot10=10$ |
| (5,3)–(5,4) dan baris 4 | 2 | $2\cdot9=18$ |
| (5,6) dan baris 4 | 1 | $1\cdot10=10$ |

Jumlahnya 80.`, r`**The horizontal runs.** Row 2 has one run of 2 blocks. Row 3 has two runs of 1 block each. Row 4 has one run of 4 blocks. Row 5 has a run of 2 blocks and a run of 1 block.

**The tree.** The run in row 4 is in the middle. Every edge separates the city into two parts:

| Edge | Blocks on one side | Pairs crossing |
| row 2 and (3,6) | 2 | $2\cdot9=18$ |
| (3,6) and row 4 | 3 | $3\cdot8=24$ |
| (3,3) and row 4 | 1 | $1\cdot10=10$ |
| (5,3)–(5,4) and row 4 | 2 | $2\cdot9=18$ |
| (5,6) and row 4 | 1 | $1\cdot10=10$ |

The sum is 80.`], 0),
    part([r`Berapa jumlah langkah **mendatar** untuk semua pasangan?`, r`What is the sum of the **horizontal** steps over all pairs?`], '', 94, [r`Sekarang gabungkan blok yang bersambung di satu kolom. Kolom 3 punya satu ruas dengan 3 blok, kolom 4 satu ruas dengan 2 blok, kolom 5 dua ruas dengan masing-masing 1 blok, dan kolom 6 satu ruas dengan 4 blok.

| Sisi | Blok di satu sisi | Pasangan yang lewat |
| kolom 3 dan kolom 4 | 3 | $3\cdot8=24$ |
| kolom 4 dan (4,5) | 5 | $5\cdot6=30$ |
| (4,5) dan kolom 6 | 6 | $6\cdot5=30$ |
| (2,5) dan kolom 6 | 1 | $1\cdot10=10$ |

Jumlahnya 94.`, r`Now merge connected blocks in a column. Column 3 has one run of 3 blocks, column 4 one run of 2 blocks, column 5 two runs of 1 block each, and column 6 one run of 4 blocks.

| Edge | Blocks on one side | Pairs crossing |
| column 3 and column 4 | 3 | $3\cdot8=24$ |
| column 4 and (4,5) | 5 | $5\cdot6=30$ |
| (4,5) and column 6 | 6 | $6\cdot5=30$ |
| (2,5) and column 6 | 1 | $1\cdot10=10$ |

The sum is 94.`], 0),
    part([r`Berapa $\sum d(a,b)$ untuk contoh kita? Jelaskan kenapa kedua jumlah tadi boleh ditambahkan.`, r`What is $\sum d(a,b)$ for our example? Explain why the two sums may be added.`], '', 174, [r`Jumlahnya $80+94=174$.

**Alasannya.** Setiap langkah di dalam kota tegak atau mendatar. Sebuah langkah tegak pindah ke titik tetangga di pohon pertama, dan langkah mendatar tidak mengubah titik di pohon itu. Jadi banyaknya langkah tegak paling sedikit sama dengan jarak di pohon pertama, dan banyaknya langkah mendatar paling sedikit sama dengan jarak di pohon kedua. Di kota tanpa lubang ada jalan yang mencapai kedua batas itu sekaligus: jalan terpendek tidak pernah melewati sebuah ruas, pergi, lalu kembali ke ruas yang sama, sebab jalan lurus di sepanjang ruas itu lebih pendek.`, r`The sum is $80+94=174$.

**The reason.** Every step in the city is vertical or horizontal. A vertical step moves to a neighbouring node of the first tree, and a horizontal step does not change the node in that tree. So the number of vertical steps is at least the distance in the first tree, and the number of horizontal steps is at least the distance in the second tree. In a city without holes there is a path that reaches both limits at once: a shortest path never passes a run, leaves it and returns to the same run, since going straight along that run is shorter.`], 0),
    part([r`Berapa $\sum d(a,b)$ untuk kota berbentuk persegi panjang penuh dengan 5 baris dan 8 kolom?`, r`What is $\sum d(a,b)$ for a city that is a full rectangle with 5 rows and 8 columns?`], '', 3380, [r`Di persegi panjang penuh $d$ adalah selisih baris ditambah selisih kolom. Untuk $n$ bilangan $1,\dots,n$, jumlah selisih semua pasangan adalah $\frac{n^3-n}6$. Untuk 8 kolom itu 84, dan untuk 5 baris 20.

Setiap pasangan kolom yang berbeda muncul untuk $5\cdot5$ pilihan baris, dan setiap pasangan baris untuk $8\cdot8$ pilihan kolom:

$$25\cdot84+64\cdot20=2100+1280=3380$$`, r`In a full rectangle $d$ is the difference of the rows plus the difference of the columns. For the $n$ numbers $1,\dots,n$ the differences of all pairs add up to $\frac{n^3-n}6$. For 8 columns this is 84, and for 5 rows 20.

Every pair of different columns appears for $5\cdot5$ choices of rows, and every pair of rows for $8\cdot8$ choices of columns:

$$25\cdot84+64\cdot20=2100+1280=3380$$`], 0),
    part([r`Dari semua kota yang mungkin dengan 7 blok, berapa nilai $\sum d(a,b)$ yang terbesar?`, r`Of all possible cities with 7 blocks, what is the largest value of $\sum d(a,b)$?`], '', 56, [r`**Batas atas.** Hitung dari satu blok ke $N-1$ blok lainnya. Kota itu tersambung, jadi kalau ada blok berjarak $t$, ada juga blok berjarak $1,2,\dots,t-1$. Jumlah jaraknya paling besar kalau setiap jarak hanya muncul sekali: $1+2+\dots+(N-1)=\frac{N(N-1)}2$. Selalu ada blok yang bisa diambil tanpa memutus kota. Ambil blok seperti itu berulang-ulang, dan jumlahkan batasnya:

$$\sum_{m=2}^N\frac{m(m-1)}2=\frac{N^3-N}6$$

**Tercapai** oleh $N$ blok di satu garis lurus. Untuk $N=7$ hasilnya $\frac{343-7}6=56$.`, r`**An upper bound.** Count from one block to the $N-1$ others. The city is connected, so if there is a block at the distance $t$, there are also blocks at the distances $1,2,\dots,t-1$. The sum of the distances is largest if every distance appears only once: $1+2+\dots+(N-1)=\frac{N(N-1)}2$. There is always a block that can be taken away without disconnecting the city. Take such blocks away repeatedly, and add the bounds:

$$\sum_{m=2}^N\frac{m(m-1)}2=\frac{N^3-N}6$$

**It is reached** by $N$ blocks in a straight line. For $N=7$ the result is $\frac{343-7}6=56$.`], 0),
    part([r`Soal aslinya mengizinkan $N$ sampai 100 000. Berapa bit yang diperlukan untuk menyimpan $\sum d(a,b)$ yang terbesar?`, r`The original problem allows $N$ up to 100,000. How many bits are needed to store the largest $\sum d(a,b)$?`], '', 48, [r`Menurut (e) nilai terbesarnya kira-kira $\frac{N^3}6=1.67\cdot10^{14}$. Logaritma basis duanya 47.2, jadi diperlukan 48 bit. Bilangan bulat 32 bit akan meluap. Itu sebabnya soal aslinya hanya meminta sisa pembagiannya dengan $10^9$.`, r`By (e) the largest value is about $\frac{N^3}6=1.67\cdot10^{14}$. Its base-two logarithm is 47.2, so 48 bits are needed. A 32-bit integer would overflow. That is why the original problem only asks for the remainder after division by $10^9$.`], 0)),
  exam('ag-o-kolam', 'ag-graf', 75, ['Menyambung pohon', 'Joining trees'],
    [r`Di sebuah gurun ada 12 kolam, bernomor 0 sampai 11, dan 8 jalan setapak dua arah. Setiap jalan menghubungkan dua kolam dan butuh beberapa hari untuk dilewati. Di antara dua kolam ada paling banyak satu cara berjalan tanpa melewati jalan yang sama dua kali. Beberapa kolam belum bisa saling dicapai.

| Jalan | Hari | Jalan | Hari |
| 0–8 | 4 | 5–1 | 7 |
| 8–2 | 2 | 1–3 | 1 |
| 2–7 | 4 | 1–9 | 5 |
| 5–11 | 3 | 10–6 | 3 |

Kamu akan membuat jalan baru. Setiap jalan baru butuh $L$ hari untuk dilewati, dan boleh menghubungkan dua kolam mana pun. Setelah itu semua kolam harus saling terhubung, dan banyaknya jalan baru harus sesedikit mungkin.

Yang dicari: pilih jalan-jalan baru itu sehingga perjalanan **terjauh** antara dua kolam sependek mungkin.

**Istilah.** Jalan yang ada membentuk beberapa potongan yang terpisah, dan setiap potongan adalah pohon. **Diameter** sebuah pohon adalah jarak terbesar antara dua titiknya. **Pusat** adalah titik yang jaraknya ke titik terjauh paling kecil, dan jarak itu disebut **jari-jari**.`, r`In a desert there are 12 ponds, numbered 0 to 11, and 8 two-way trails. Each trail joins two ponds and takes some days to walk. Between two ponds there is at most one way of walking without using a trail twice. Some ponds cannot reach each other yet.

| Trail | Days | Trail | Days |
| 0–8 | 4 | 5–1 | 7 |
| 8–2 | 2 | 1–3 | 1 |
| 2–7 | 4 | 1–9 | 5 |
| 5–11 | 3 | 10–6 | 3 |

You are going to make new trails. Each new trail takes $L$ days to walk, and may join any two ponds. Afterwards all ponds must be connected, and the number of new trails must be as small as possible.

The aim: choose the new trails so that the **longest** journey between two ponds is as short as possible.

**Terms.** The existing trails form several separate pieces, and each piece is a tree. The **diameter** of a tree is the largest distance between two of its nodes. The **centre** is the node whose distance to its farthest node is smallest, and that distance is called the **radius**.`],
    src('IOI 2013, Dreaming (ditulis ulang; denah dan (c) contoh resminya, bagian lain dari kami)', 'https://www2.ioi-jp.org/ioi/2013/tasks/dreaming.pdf'),
    [r`Di sebuah pohon, titik yang terjauh dari titik mana pun adalah salah satu ujung diameternya. Jadi pusatnya ada di diameter itu. Setiap potongan sebaiknya disambung di pusatnya. Sambungkan semua pusat ke pusat potongan yang jari-jarinya terbesar.`, r`In a tree, the node farthest from any node is one of the ends of the diameter. So the centre lies on that diameter. Every piece should be joined at its centre. Join all centres to the centre of the piece with the largest radius.`],
    part([r`Berapa diameter potongan yang memuat kolam 1?`, r`What is the diameter of the piece that contains pond 1?`], '', 15, [r`Potongan ini terdiri dari kolam 1, 3, 5, 9, dan 11. Kolam 1 terhubung ke 5 (7 hari), 3 (1 hari), dan 9 (5 hari). Kolam 5 terhubung lagi ke 11 (3 hari). Perjalanan terpanjangnya $11\to5\to1\to9$, yaitu $3+7+5=15$ hari.`, r`This piece consists of the ponds 1, 3, 5, 9 and 11. Pond 1 is joined to 5 (7 days), 3 (1 day) and 9 (5 days). Pond 5 is also joined to 11 (3 days). The longest journey is $11\to5\to1\to9$, which is $3+7+5=15$ days.`], 0),
    part([r`Berapa jari-jari potongan itu?`, r`What is the radius of this piece?`], '', 10, [r`Pusatnya ada di diameter $11-5-1-9$. Dari kolam 1 jarak ke kedua ujungnya 10 dan 5, jadi yang terjauh 10. Dari kolam 5 jaraknya 3 dan 12, jadi yang terjauh 12. Pusatnya kolam 1, dan jari-jarinya 10.`, r`The centre lies on the diameter $11-5-1-9$. From pond 1 the distances to its two ends are 10 and 5, so the farthest is 10. From pond 5 they are 3 and 12, so the farthest is 12. The centre is pond 1, and the radius is 10.`], 0),
    part([r`Misalkan $L=2$. Berapa hari perjalanan terjauh yang paling pendek?`, r`Let $L=2$. How many days is the shortest possible longest journey?`], '', 18, [r`**Semua potongan.** Potongan 0–8–2–7 punya diameter 10 dan jari-jari 6. Potongan 10–6 punya diameter 3 dan jari-jari 3. Kolam 4 sendirian: 0 dan 0. Urutkan jari-jarinya: $R_1=10$, $R_2=6$, $R_3=3$, $R_4=0$.

**Sambungannya.** Hubungkan semua pusat ke pusat potongan pertama. Perjalanan terjauh lalu salah satu dari tiga macam: di dalam satu potongan (paling jauh 15), dari potongan pertama ke potongan lain ($R_1+R_2+L=18$), atau antara dua potongan lain lewat pusat pertama ($R_2+R_3+2L=13$). Yang terbesar 18.

**Tidak bisa lebih baik.** Di mana pun potongan 1 dan 2 disambung, dari titik sambungnya selalu ada titik yang berjarak paling sedikit $R_1$ di satu sisi dan $R_2$ di sisi lain. Jadi perjalanan terjauhnya paling sedikit $R_1+R_2+L$. $\blacksquare$`, r`**All the pieces.** The piece 0–8–2–7 has the diameter 10 and the radius 6. The piece 10–6 has the diameter 3 and the radius 3. Pond 4 is alone: 0 and 0. Order the radii: $R_1=10$, $R_2=6$, $R_3=3$, $R_4=0$.

**The connections.** Join all centres to the centre of the first piece. The longest journey is then of one of three kinds: inside a piece (at most 15), from the first piece to another ($R_1+R_2+L=18$), or between two other pieces through the first centre ($R_2+R_3+2L=13$). The largest is 18.

**It cannot be better.** Wherever the pieces 1 and 2 are joined, there is always a node at the distance $R_1$ or more from the joint on one side, and $R_2$ or more on the other side. So the longest journey is at least $R_1+R_2+L$. $\blacksquare$`], 0),
    part([r`Berapa kalau $L=10$?`, r`What is it if $L=10$?`], '', 29, [r`Ketiga macam perjalanan sekarang 15, $10+6+10=26$, dan $6+3+20=29$. Yang menentukan adalah perjalanan yang memakai dua jalan baru: 29.`, r`The three kinds of journey are now 15, $10+6+10=26$ and $6+3+20=29$. The journey that uses two new trails decides: 29.`], 0),
    part([r`Mulai di atas nilai $L$ berapa suku $R_2+R_3+2L$ menentukan hasilnya?`, r`Above which value of $L$ does the term $R_2+R_3+2L$ decide the result?`], '', 7, [r`Samakan dengan suku $R_1+R_2+L$. Yang tersisa $R_3+L=R_1$, jadi $L=R_1-R_3=10-3=7$. Di titik itu keduanya 23, di atas diameter terbesar 15.`, r`Set it equal to the term $R_1+R_2+L$. What is left is $R_3+L=R_1$, so $L=R_1-R_3=10-3=7$. At that point both are 23, above the largest diameter 15.`], 0),
    part([r`Sekarang ada 50 kolam tanpa satu pun jalan, dan $L=3$. Berapa hari perjalanan terjauh yang paling pendek?`, r`Now there are 50 ponds without a single trail, and $L=3$. How many days is the shortest possible longest journey?`], '', 6, [r`Setiap kolam adalah potongan dengan jari-jari 0. Sambungkan 49 kolam ke satu kolam, sehingga terbentuk sebuah bintang. Dua kolam di ujung lalu berjarak $2L=6$ hari. Lebih pendek tidak mungkin: untuk perjalanan terjauh $L$, setiap pasang kolam harus terhubung langsung, dan 49 jalan tidak cukup untuk itu.`, r`Every pond is a piece of radius 0. Join 49 ponds to one pond, so that a star appears. Two outer ponds are then $2L=6$ days apart. It cannot be shorter: for a longest journey of $L$ every pair of ponds must be joined directly, and 49 trails are not enough for that.`], 0)),
];

export const ALGO_EXAM_TOPICS = [
  { id: 'ag-data', items: DATA }, { id: 'ag-jaringan', items: NETWORK }, { id: 'ag-olimpiade', items: OLYMPIAD },
];
