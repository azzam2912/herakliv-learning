// Exam and olympiad problems on algorithms; format in ../circuits/exam.js. tests/algorithms.test.js works out every answer another way.
import { exam, part, r } from '../circuits/exam.js';

const { exp, log, log2, sqrt } = Math;
const same = (s) => [s, s];
const src = (name, url) => ({ source: { name, url } });

const DATA = [
  exam('ag-x-larik', 'ag-larik', 40, ['Biaya yang disebar', 'Costs spread out'],
    [r`Tiap bagian minta jumlah yang tepat, bukan batasnya.`, r`Each part asks for the exact total, not the bound.`], {},
    [r`Hitung per kapasitas, atau per posisi digit, bukan per langkah.`, r`Count per capacity, or per digit position, not per step.`],
    part([r`Kapasitas mulai dari 1 dan berlipat dua waktu penuh. Berapa salinan selama 1000 penambahan?`, r`Capacity starts at 1 and doubles when full. How many copies during 1000 additions?`], '', 1023, same(r`$1+2+4+\dots+512$.`), 0),
    part([r`Kapasitas mulai dari 4, dan kapasitas baru $\lceil1.5c\rceil$. Berapa salinan selama 100 penambahan?`, r`Capacity starts at 4, and a new capacity is $\lceil1.5c\rceil$. How many copies during 100 additions?`], '', 206, same(r`$4+6+9+14+21+32+48+72$.`), 0),
    part([r`Sebuah penghitung biner naik dari 0 ke 1000. Berapa bit yang berganti seluruhnya?`, r`A binary counter runs from 0 to 1000. How many bit changes in all?`], '', 1994, [r`Potensialnya memberi yang tepat: $2n-(\text{angka 1 di }n)$. $1000=1111101000_2$ punya 6.`, r`The potential gives it exactly: $2n-(\text{ones in }n)$. $1000=1111101000_2$ has 6.`], 0),
    part([r`Penghitung **terner** naik dari 0 ke $3^{10}$. Berapa digit yang berganti?`, r`A **ternary** counter runs from 0 to $3^{10}$. How many digit changes?`], '', 88573, same(r`$3^{10}+3^9+\dots+1=\frac{3^{11}-1}2$.`), 0),
    part([r`Faktor $g$ terkecil supaya salinan per data dijamin paling banyak 2.5?`, r`The smallest factor $g$ that guarantees at most 2.5 copies per item?`], '', 5 / 3, same(r`$\frac g{g-1}\le2.5$.`)),
    part([r`Larik digandakan waktu penuh. Supaya **tiap** langkah murah, sesudah pindah ke blok $2M$ yang lama tetap dibaca, dan tiap penambahan ikut menyalin $r$ data lama. $r$ terkecil supaya $M$ data lama selesai disalin sebelum blok baru penuh?`, r`An array doubles when full. To keep **every** step cheap, after moving to a block of $2M$ the old one stays readable, and each addition also copies $r$ old items. The least $r$ so that the $M$ old items are copied before the new block is full?`], '', 1, [r`Ada $M$ penambahan sampai penuh. Biaya per langkah jadi tetap, bukan cuma rata-ratanya.`, r`There are $M$ additions until it is full. The cost per step becomes constant, not only the average.`], 0)),
  exam('ag-x-urut', 'ag-urut', 45, ['Berapa perbandingan?', 'How many comparisons?'],
    [r`Semua data berbeda.`, r`All items differ.`], {},
    [r`$12!=479\,001\,600$. Merge sort: $C(n)=C(\lfloor\frac n2\rfloor)+C(\lceil\frac n2\rceil)+n-1$.`, r`$12!=479\,001\,600$. Merge sort: $C(n)=C(\lfloor\frac n2\rfloor)+C(\lceil\frac n2\rceil)+n-1$.`],
    part([r`Batas bawah informasi untuk mengurutkan 12 data, dalam perbandingan?`, r`The information lower bound for sorting 12 items, in comparisons?`], '', 29, [r`$\log_212!=28.8$. (Ternyata 29 nggak cukup: yang sebenarnya 30, dibuktikan dengan komputer pada 1965.)`, r`$\log_212!=28.8$. (29 turns out not to be enough: the truth is 30, proved by computer in 1965.)`], 0),
    part([r`Perbandingan terbanyak merge sort untuk 1000 data?`, r`The most comparisons merge sort makes for 1000 items?`], '', 8977, same(r`$n\lceil\log_2n\rceil-2^{\lceil\log_2n\rceil}+1=10000-1024+1$.`), 0),
    part([r`Rata-rata banyaknya pasangan terbalik di urutan acak 40 data?`, r`The mean number of inversions in a random order of 40 items?`], '', 390, same(r`$\frac12\binom{40}2$.`)),
    part([r`$10^6$ bilangan 64 bit dengan radix sort. $\lceil\frac{64}d\rceil(n+2^d)$ terkecil?`, r`$10^6$ numbers of 64 bits by radix sort. The least $\lceil\frac{64}d\rceil(n+2^d)$?`], '', 4262144, same(r`$d=16$: $4\cdot1\,065\,536$. $d=13$: $5\cdot1\,008\,192$. $d=22$: $3\cdot5\,194\,304$.`), 0),
    part([r`Yang terbesar kedua dari 1000 data dengan turnamen: berapa perbandingan paling buruk?`, r`The second largest of 1000 items by tournament: how many comparisons at worst?`], '', 1008, [r`$999$ untuk juaranya, yang mengalahkan paling banyak 10 lawan: $+9$.`, r`$999$ for the champion, who beat at most 10 opponents: $+9$.`], 0),
    part([r`$T(n)=T(\frac n5)+T(\frac{7n}{10})+n$, tanpa pembulatan. $\frac{T(n)}n$ menuju?`, r`$T(n)=T(\frac n5)+T(\frac{7n}{10})+n$, without rounding. $\frac{T(n)}n$ tends to?`], '', 10, same(r`$a=\frac a5+\frac{7a}{10}+1$.`))),
  exam('ag-x-hash', 'ag-hash', 45, ['Tabel dengan 1000 tempat', 'A table with 1000 places'],
    [r`500 kunci masuk ke 1000 tempat dengan fungsi hash yang benar-benar acak. Dua bagian terakhir berdiri sendiri.`, r`500 keys go into 1000 places by a truly random hash function. The last two parts stand alone.`], {},
    [r`Harapan nggak butuh kebebasan: jumlahkan atas tempat atau atas pasangan kunci.`, r`Expectations need no independence: add over places or over pairs of keys.`],
    part([r`Rata-rata banyaknya pasangan kunci yang bertabrakan?`, r`The mean number of colliding pairs of keys?`], '', 124.75, same(r`$\binom{500}2\frac1{1000}$.`)),
    part([r`Peluang sebuah tempat tertentu kosong?`, r`The probability that a given place is empty?`], '', 0.999 ** 500, same(r`$0.999^{500}\approx e^{-1/2}$.`)),
    part([r`Rata-rata banyaknya tempat yang berisi **lebih dari satu** kunci?`, r`The mean number of places holding **more than one** key?`], '', 1000 * (1 - 0.999 ** 500 - 0.5 * 0.999 ** 499), same(r`$1000\left(1-0.999^{500}-500\cdot0.001\cdot0.999^{499}\right)$.`)),
    part([r`Hash sempurna dua lapis: 500 kunci ke 500 tempat, lalu tempat berisi $n_i$ kunci mendapat tabel $n_i^2$. Rata-rata $\sum n_i^2$?`, r`Two-level perfect hashing: 500 keys into 500 places, then a place with $n_i$ keys gets a table of $n_i^2$. The mean of $\sum n_i^2$?`], '', 999, [r`$\sum n_i^2=n+2\cdot(\text{pasangan yang bertabrakan})$: $500+2\cdot\frac{\binom{500}2}{500}$. Linear, seperti yang dijanjikan.`, r`$\sum n_i^2=n+2\cdot(\text{colliding pairs})$: $500+2\cdot\frac{\binom{500}2}{500}$. Linear, as promised.`]),
    part([r`Filter Bloom dengan 10 bit per kunci dan 7 fungsi. Peluang jawaban salah, dalam persen?`, r`A Bloom filter with 10 bits per key and 7 functions. The probability of a wrong answer, in percent?`], '%', 100 * (1 - exp(-0.7)) ** 7, same(r`$(1-e^{-0.7})^7$.`)),
    part([r`Kunci cuma diingat lewat sidik 64 bit. Berapa **juta** kunci sampai rata-rata pasangan yang tertukar mencapai $10^{-6}$?`, r`Keys are remembered only by a 64-bit fingerprint. How many **million** keys until the mean number of confused pairs reaches $10^{-6}$?`], '', sqrt(2e-6 * 2 ** 64) / 1e6, same(r`$\frac{n^2}2\cdot2^{-64}=10^{-6}$.`))),
  exam('ag-x-avl', 'ag-avl', 45, ['Menghitung pohon', 'Counting trees'],
    [r`Tinggi dihitung dalam simpul: satu simpul punya tinggi 1, pohon kosong 0.`, r`Height counts nodes: a single node has height 1, an empty tree 0.`], {},
    [r`Pecah menurut akarnya, dan simpan hasilnya menurut tinggi dan banyaknya simpul.`, r`Split by the root, and keep results by height and number of nodes.`],
    part([r`Simpul paling sedikit di pohon AVL setinggi 10?`, r`The fewest nodes in an AVL tree of height 10?`], '', 143, same(r`$F_{12}-1$.`), 0),
    part([r`Berapa bentuk pohon AVL dengan 7 simpul?`, r`How many shapes of AVL trees have 7 nodes?`], '', 17, [r`Tinggi 3: cuma yang sempurna, 1. Tinggi 4: satu anak setinggi 3 (paling sedikit 4 simpul, 4 bentuk) dan satu setinggi 2. Cuma $6=4+2$ yang mungkin: $2\cdot4\cdot2=16$.`, r`Height 3: only the perfect one, 1. Height 4: one child of height 3 (at least 4 nodes, 4 shapes) and one of height 2. Only $6=4+2$ is possible: $2\cdot4\cdot2=16$.`], 0),
    part([r`Kalau tinggi kedua anak boleh berbeda 2: simpul paling sedikit untuk tinggi 10?`, r`If the children's heights may differ by 2: the fewest nodes for height 10?`], '', 59, same(r`$N_h=N_{h-1}+N_{h-3}+1$: $1,2,3,5,8,12,18,27,40,59$.`), 0),
    part([r`Untuk pohon itu, tinggi terburuk $\approx c\log_2n$. Berapa $c$?`, r`For those trees the worst height is $\approx c\log_2n$. What is $c$?`], '', 1 / log2(1.465571231876768), [r`$x^3=x^2+1$ memberi $x=1.4656$, dan $c=\frac1{\log_2x}$.`, r`$x^3=x^2+1$ gives $x=1.4656$, and $c=\frac1{\log_2x}$.`]),
    part([r`1000 kunci masuk dalam urutan acak ke pohon **tanpa** rotasi. Rata-rata berapa simpul yang dilihat untuk mencari kunci yang ada di sana (kunci mana pun sama mungkin)?`, r`1000 keys enter a tree **without** rotations in random order. How many nodes does finding a present key look at on average (every key equally likely)?`], '', 2 * 1.001 * 7.485470860550345 - 3, [r`Jumlahkan peluang leluhur: $2\left(1+\frac1n\right)H_n-3$, dengan $H_{1000}=7.4855$.`, r`Add up the ancestor probabilities: $2\left(1+\frac1n\right)H_n-3$, with $H_{1000}=7.4855$.`])),
  exam('ag-x-tumpuk', 'ag-tumpuk', 40, ['Heap sampai ke dasarnya', 'Heaps to the bottom'],
    [r`Heap biner dengan yang terkecil di puncak, kecuali disebut lain.`, r`Binary heaps with the smallest on top, unless stated otherwise.`], {},
    [r`Banyaknya heap: yang terkecil pasti di puncak, lalu bagi sisanya ke kiri dan kanan dengan bebas.`, r`The number of heaps: the smallest is surely on top, then split the rest freely into left and right.`],
    part([r`Pertukaran terbanyak waktu membangun heap 255 data sekaligus?`, r`The most swaps when building a heap of 255 items at once?`], '', 247, same(r`$256-8-1$.`), 0),
    part([r`Berapa heap yang berbeda dari 7 bilangan berbeda?`, r`How many different heaps can 7 different numbers form?`], '', 80, same(r`$\binom63\cdot2\cdot2$.`), 0),
    part([r`Dan dari 15 bilangan?`, r`And 15 numbers?`], '', 21964800, same(r`$\binom{14}7\cdot80^2$.`), 0),
    part([r`Pilih salah satu dari 80 heap itu secara acak. Peluang yang terkecil **ketiga** ada langsung di bawah puncak?`, r`Pick one of those 80 heaps at random. The probability that the **third** smallest is directly below the top?`], '', 0.6, [r`Yang kedua di satu anak (2 cara), yang ketiga di anak lain, dan 4 daun bebas: $\frac{2\cdot4!}{80}$.`, r`The second is at one child (2 ways), the third at the other, and 4 leaves are free: $\frac{2\cdot4!}{80}$.`]),
    part([r`Heap dengan $d$ anak, biaya per simpul $\frac{d+16}{\log_2d}$. Bilangan bulat $d$ terbaik?`, r`A heap with $d$ children, cost per node $\frac{d+16}{\log_2d}$. The best integer $d$?`], '', 11, same(r`$d(\ln d-1)=16$: $d=11.2$. $d=11$: 7.805, $d=12$: 7.810.`), 0)),
];

const NETWORK = [
  exam('ag-x-graf', 'ag-graf', 45, ['Keadaan sebagai titik', 'States as nodes'],
    [r`Enam pertanyaan yang semuanya jadi mudah begitu grafnya benar.`, r`Six questions that all become easy once the graph is right.`], {},
    [r`Tanya dulu: apa titiknya, apa sisinya, dan apakah jawabannya jarak, urutan, atau warna?`, r`Ask first: what are the nodes, what are the edges, and is the answer a distance, an order, or a colouring?`],
    part([r`Teko 7 dan 5 liter, kosong, dan keran. Paling sedikit berapa langkah (mengisi, mengosongkan, menuang) untuk 6 liter?`, r`Jugs of 7 and 5 litres, empty, and a tap. The fewest steps (fill, empty, pour) to get 6 litres?`], '', 10, [r`$(0,5),(5,0),(5,5),(7,3),(0,3)$, $(3,0),(3,5),(7,1),(0,1),(1,0)$ belum 6. Mengisi yang besar: $(7,0),(2,5),(2,0),(0,2),(7,2)$, $(4,5),(4,0),(0,4),(7,4),(6,5)$: 10.`, r`$(0,5),(5,0),(5,5),(7,3),(0,3),(3,0),(3,5),(7,1),(0,1),(1,0)$ has no 6 yet. Filling the big one: $(7,0),(2,5),(2,0),(0,2),(7,2),(4,5),(4,0),(0,4),(7,4),(6,5)$: 10.`], 0),
    part([r`Larik $2\times4$ gerbang; tiap gerbang membaca tetangga kiri dan atasnya. Berapa urutan simulasi yang sah?`, r`A $2\times4$ array of gates; each reads its left and upper neighbours. How many valid simulation orders?`], '', 14, [r`Bilangan Catalan $C_4$: di tiap saat baris atas nggak boleh tertinggal.`, r`The Catalan number $C_4$: at any time the top row must not fall behind.`], 0),
    part([r`Tiga penghitung modulo 4, 5, dan 6 naik bersama tiap clock dari 0. Berapa dari 120 keadaan yang bisa dicapai?`, r`Three counters modulo 4, 5 and 6 step together every clock from 0. How many of the 120 states can be reached?`], '', 60, same(r`$\operatorname{lcm}(4,5,6)$.`), 0),
    part([r`Paling sedikit berapa langkah kuda dari satu pojok papan catur $8\times8$ ke pojok seberangnya?`, r`The fewest knight moves from one corner of an $8\times8$ chessboard to the opposite one?`], '', 6, [r`Jaraknya $7+7=14$, tiap langkah paling banyak 3: $\ge5$. Warnanya sama, jadi genap: 6.`, r`The distance is $7+7=14$, each move covers at most 3: $\ge5$. The colour is the same, so it is even: 6.`], 0),
    part([r`15 kabel dibagi ke dua masker tanpa pertentangan. Paling banyak berapa pasangan yang "terlalu dekat"?`, r`15 wires are split over two masks without conflict. At most how many pairs are "too close"?`], '', 56, same(r`$7\cdot8$.`), 0),
    part([r`Dengan 3 masker, berapa cara mewarnai lingkaran 7 kabel yang terlalu dekat?`, r`With 3 masks, in how many ways can a loop of 7 wires that are too close be coloured?`], '', 126, same(r`$2^7+(-1)^7\cdot2$.`), 0)),
  exam('ag-x-jalur', 'ag-jalur', 45, ['Satu graf, enam pertanyaan', 'One graph, six questions'],
    [r`Sisi berarah: S→A 4, S→B 2, B→A 1, A→C 5, B→C 8, B→D 10, C→D 2, C→T 6, D→T 3.`, r`Directed edges: S→A 4, S→B 2, B→A 1, A→C 5, B→C 8, B→D 10, C→D 2, C→T 6, D→T 3.`], {},
    [r`Urutan topologisnya S, B, A, C, D, T.`, r`The topological order is S, B, A, C, D, T.`],
    part([r`Jalan terpendek S ke T?`, r`The shortest path S to T?`], '', 13, same(r`$B=2,\ A=3,\ C=8,\ D=10,\ T=\min(14,13)$.`), 0),
    part([r`Jalur kritis: jalan **terpanjang** S ke T?`, r`The critical path: the **longest** path S to T?`], '', 16, same(r`$A=4,\ C=\max(9,10),\ D=\max(12,12),\ T=\max(16,15)$.`), 0),
    part([r`Berapa jalan yang berbeda dari S ke T?`, r`How many different paths lead from S to T?`], '', 7, same(r`$A=2,\ C=3,\ D=4,\ T=7$.`), 0),
    part([r`Berapa paling banyak A→C boleh bertambah tanpa mengubah jalur kritis?`, r`By how much may A→C grow without changing the critical path?`], '', 1, [r`Terpanjang lewat A→C: $4+5+6=15$. Slacknya 1.`, r`The longest through A→C: $4+5+6=15$. Its slack is 1.`], 0),
    part([r`A* dengan $h(T)=0$, $h(D)=3$. Nilai $h(C)$ terbesar yang masih konsisten?`, r`A* with $h(T)=0$, $h(D)=3$. The largest $h(C)$ that is still consistent?`], '', 5, same(r`$\min(6+0,\ 2+3)$.`), 0),
    part([r`B→A diganti jadi $-4$. Jalan terpendek S ke T sekarang?`, r`B→A becomes $-4$. The shortest path S to T now?`], '', 8, [r`$A=-2,\ C=3,\ D=5,\ T=8$. Dijkstra nggak dijamin di sini, urutan topologis iya.`, r`$A=-2,\ C=3,\ D=5,\ T=8$. Dijkstra has no guarantee here, the topological order does.`], 0)),
  exam('ag-x-selisih', 'ag-selisih', 50, ['Meminjam waktu dari tetangga', 'Borrowing time from neighbours'],
    [r`Jalur antara tiga register (terlama dengan setup / tersingkat dikurangi hold, ps): A→B 800/200, B→C 500/100, C→A 650/300, A→C 900/400.`, r`Paths among three registers (longest with setup / shortest less hold, ps): A→B 800/200, B→C 500/100, C→A 650/300, A→C 900/400.`], {},
    [r`Setup $u\to v$: $s_u-s_v\le T-D$. Hold: $s_v-s_u\le d$. Daftar lingkarannya.`, r`Setup $u\to v$: $s_u-s_v\le T-D$. Hold: $s_v-s_u\le d$. List the loops.`],
    part([r`Periode terpendek tanpa skew?`, r`The shortest period without skew?`], 's', 900e-12, [r`Jalur terlama.`, r`The longest path.`]),
    part([r`Batas dari lingkaran setup A→B→C→A?`, r`The limit from the setup loop A→B→C→A?`], 's', 650e-12, same(r`$\frac{800+500+650}3$.`)),
    part([r`Periode terpendek dengan skew bebas?`, r`The shortest period with free skew?`], 's', 775e-12, [r`Lingkaran A→C→A: $\frac{900+650}2$. Batas dari setup dan hold di jalur yang sama paling banyak 600.`, r`The loop A→C→A: $\frac{900+650}2$. Setup and hold on the same path limit it to 600 at most.`]),
    part([r`Pada periode itu, berapa $s_C-s_A$?`, r`At that period, what is $s_C-s_A$?`], 's', 125e-12, [r`$\ge900-775$ dan $\le775-650$: terjepit.`, r`$\ge900-775$ and $\le775-650$: squeezed.`]),
    part([r`Dan $s_B-s_A$ terkecil yang boleh?`, r`And the least $s_B-s_A$ allowed?`], 's', 25e-12, [r`Setup A→B: $\ge800-775$. Hold B→C: $s_B\ge s_C-100$, juga 25.`, r`Setup A→B: $\ge800-775$. Hold B→C: $s_B\ge s_C-100$, also 25.`]),
    part([r`Berapa ps lebar pilihan yang tersisa untuk $s_B$?`, r`How many ps of freedom remain for $s_B$?`], 's', 175e-12, [r`Hold A→B: $s_B-s_A\le200$. Setup B→C: $\le400$. Jadi 25 sampai 200: taruh di tengah.`, r`Hold A→B: $s_B-s_A\le200$. Setup B→C: $\le400$. So 25 to 200: put it in the middle.`])),
  exam('ag-x-dp', 'ag-dp', 50, ['Isi mejanya', 'Fill in the table'],
    [r`Enam soal pendek. Tulis rekurensinya dulu, baru angkanya.`, r`Six short problems. Write the recurrence first, then the numbers.`], {},
    [r`Untuk domino $3\times2n$: selain tiga cara di blok pertama, ada dua cara untuk tiap blok yang lebih panjang tanpa sambungan tegak.`, r`For dominoes on $3\times2n$: besides three ways in the first block, there are two ways for each longer block without a vertical cut.`],
    part([r`Jarak edit "resistor" ke "transistor"?`, r`The edit distance of "resistor" and "transistor"?`], '', 3, [r`Sisipkan t, ganti e jadi a, sisipkan n.`, r`Insert t, replace e by a, insert n.`], 0),
    part([r`Berapa cara menyejajarkan dua kata berhuruf 4 (tiap kolom: dua huruf, atau satu huruf lawan kosong)?`, r`In how many ways can two words of 4 letters be aligned (each column: two letters, or one letter against a gap)?`], '', 321, same(r`$A(i,j)=A(i-1,j-1)+A(i-1,j)+A(i,j-1)$: $1,3,13,63,321$.`), 0),
    part([r`Matriks $10\times30$, $30\times5$, $5\times60$, $60\times8$. Perkalian angka paling sedikit?`, r`Matrices $10\times30$, $30\times5$, $5\times60$, $60\times8$. The fewest number multiplications?`], '', 4300, same(r`$(AB)(CD)$: $1500+2400+400$.`), 0),
    part([r`Ransel 55 kg; barang (nilai, berat): (60, 10), (100, 20), (120, 30), (70, 15), (90, 25). Nilai terbaik?`, r`A 55 kg knapsack; items (value, weight): (60, 10), (100, 20), (120, 30), (70, 15), (90, 25). The best value?`], '', 250, same(r`$60+100+90$ ($10+20+25=55$).`), 0),
    part([r`Cara rakus mengambil menurut nilai per kg selama muat. Berapa persen dari yang terbaik?`, r`Greedy takes by value per kg while it fits. What percentage of the best?`], '%', 92, [r`$60+100+70=230$, lalu 10 kg tersisa dan nggak ada yang muat.`, r`$60+100+70=230$, then 10 kg remain and nothing fits.`]),
    part([r`Berapa cara menutup papan $3\times10$ dengan domino?`, r`In how many ways can dominoes cover a $3\times10$ board?`], '', 571, same(r`$f(n)=4f(n-1)-f(n-2)$: $1,3,11,41,153,571$.`), 0)),
  exam('ag-x-sulit', 'ag-sulit', 50, ['Seberapa susah persisnya?', 'Exactly how hard?'],
    [r`Paritas 16 bit adalah XOR dari semua bitnya. 3-SAT acak: tiap klausa memakai tiga peubah berbeda dengan tanda acak.`, r`The parity of 16 bits is the XOR of them all. Random 3-SAT: each clause uses three different variables with random signs.`], {},
    [r`Klausa tanpa peubah baru harus melarang tiap masukan yang salah satu per satu, karena mengubah satu bit saja sudah membalik paritasnya.`, r`Clauses without new variables must forbid each wrong input one by one, since changing a single bit already flips the parity.`],
    part([r`Paritas 16 bit dengan 15 gerbang XOR, menurut Tseitin, plus klausa keluaran. Berapa klausa?`, r`16-bit parity with 15 XOR gates by Tseitin, plus the output clause. How many clauses?`], '', 61, same(r`$15\cdot4+1$.`), 0),
    part([r`Dan **tanpa** peubah baru?`, r`And **without** new variables?`], '', 32768, [r`Tiap klausa melarang tepat satu dari $2^{15}$ masukan yang salah.`, r`Each clause forbids exactly one of the $2^{15}$ wrong inputs.`], 0),
    part([r`Cara "ambil kedua ujung" di jalur lurus 10 titik (9 sisi). Paling **sedikit** berapa titik yang bisa ia ambil?`, r`The "take both ends" method on a straight path of 10 nodes (9 edges). The **fewest** nodes it can take?`], '', 6, [r`Tiga sisi, yang ke-2, 5, dan 8, menyentuh semua yang lain. Dua sisi nggak cukup: masing-masing menutup paling banyak 3. Penutup terkecil 5.`, r`Three edges, the 2nd, 5th and 8th, touch all others. Two are not enough: each covers at most 3. The smallest cover is 5.`], 0),
    part([r`Penutup titik dengan cara $2^k\cdot10^6$ langkah, $10^9$ langkah per detik, satu hari. $k$ terbesar?`, r`A vertex cover by a method of $2^k\cdot10^6$ steps, $10^9$ steps per second, one day. The largest $k$?`], '', 26, same(r`$2^k\le8.64\cdot10^7$: $26.4$.`), 0),
    part([r`400 klausa 3-SAT acak, dan nilai peubahnya kamu lempar dengan koin. Rata-rata berapa klausa yang terpenuhi?`, r`400 random 3-SAT clauses, and you toss coins for the variables. How many clauses hold on average?`], '', 350, [r`$\frac78$. Dan menurut Håstad (2001), menjamin lebih baik dari $\frac78$ sudah NP-susah.`, r`$\frac78$. And by Håstad (2001), guaranteeing better than $\frac78$ is already NP-hard.`]),
    part([r`100 peubah. Mulai berapa klausa acak rata-rata banyaknya jawaban di bawah 1?`, r`100 variables. From how many random clauses is the mean number of solutions below 1?`], '', 520, [r`$100\cdot\frac{\ln2}{\ln(8/7)}=519.1$. Batas yang teramati lebih rendah, sekitar 4.27 klausa per peubah, dan di sanalah contoh yang paling susah.`, r`$100\cdot\frac{\ln2}{\ln(8/7)}=519.1$. The limit observed is lower, about 4.27 clauses per variable, and that is where the hardest cases are.`], 0)),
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
