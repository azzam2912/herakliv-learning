// Exam and olympiad problems of the Python lessons; format in ../circuits/exam.js. tests/python.test.js runs every one of them.
import { exam, part, r } from '../circuits/exam.js';

const { PI, acos, ceil, exp, floor, log2, sqrt } = Math;

const PROGRAMS = [
  exam('py-x-fungsi', 'py-fungsi', 30, ['Menghitung tanpa menjalankan', 'Working it out without running it'],
    [r`Semua jawabannya bilangan bulat, kecuali yang terakhir. Kerjakan di kertas, baru cek dengan Python.`, r`All answers but the last are whole numbers. Do them on paper, then check with Python.`], {},
    [r`‹float› menyimpan 53 bit biner. Kasus terburuk Euclid adalah bilangan Fibonacci berurutan.`, r`A ‹float› holds 53 binary bits. Consecutive Fibonacci numbers are Euclid's worst case.`],
    part([r`Bagi dua di $[0,5]$. Berapa langkah sampai titik tengahnya pasti meleset paling besar $10^{-6}$?`, r`Bisection on $[0,5]$. How many steps until the midpoint is surely off by at most $10^{-6}$?`], '', ceil(log2(2.5e6)), [r`$\frac5{2^{n+1}}\le10^{-6}$: $n\ge21.25$.`, r`$\frac5{2^{n+1}}\le10^{-6}$: $n\ge21.25$.`], 0),
    part([r`‹def g(n): return 1 if n < 3 else g(n - 1) + g(n - 3)›. Berapa panggilan yang dipakai ‹g(15)›, termasuk panggilan pertama?`, r`‹def g(n): return 1 if n < 3 else g(n - 1) + g(n - 3)›. How many calls does ‹g(15)› use, the first one included?`], '', 377, [r`Tiap daun menyumbang 1, dan pohon biner dengan $g$ daun punya $2g-1$ simpul. $g$: 1, 1, 1, 2, 3, 4, 6, 9, 13, 19, 28, 41, 60, 88, 129, 189. $2\cdot189-1=377$.`, r`Each leaf contributes 1, and a binary tree with $g$ leaves has $2g-1$ nodes. $g$: 1, 1, 1, 2, 3, 4, 6, 9, 13, 19, 28, 41, 60, 88, 129, 189. $2\cdot189-1=377$.`], 0),
    part([r`Berapa panggilan yang dipakai ‹gcd(10946, 6765)› dari pelajarannya, sampai $b=0$?`, r`How many calls does ‹gcd(10946, 6765)› from the lesson use, until $b=0$?`], '', 20, [r`$F_{21}$ dan $F_{20}$: tiap panggilan mundur satu, sampai $(F_3,F_2)=(2,1)$ di panggilan ke-19, lalu $(1,0)$.`, r`$F_{21}$ and $F_{20}$: every call goes back by one, to $(F_3,F_2)=(2,1)$ in call 19, then $(1,0)$.`], 0),
    part([r`$x^{1000}$ dihitung dengan mengkuadratkan berulang, tanpa perkalian yang mubazir (nggak mengalikan dengan 1, nggak ada kuadrat terakhir yang nggak dipakai). Berapa perkalian?`, r`$x^{1000}$ is computed by repeated squaring without wasted multiplications (none by 1, no unused final square). How many multiplications?`], '', 14, [r`$1000=1111101000_2$: 9 kuadrat, dan enam bit 1 butuh 5 perkalian.`, r`$1000=1111101000_2$: 9 squares, and six 1 bits need 5 multiplications.`], 0),
    part([r`Berapa jarak dari ‹1e16› ke ‹float› berikutnya?`, r`How far is ‹1e16› from the next ‹float›?`], '', 2, [r`$2^{53}\le10^{16}<2^{54}$, jadi bit terakhirnya bernilai $2^{53-52}=2$.`, r`$2^{53}\le10^{16}<2^{54}$, so the last bit is worth $2^{53-52}=2$.`], 0),
    part([r`Menara Hanoi 64 cakram, satu langkah tiap mikrodetik. Berapa **ribu tahun** (365.25 hari)?`, r`A Tower of Hanoi with 64 discs, one move every microsecond. How many **thousand years** (365.25 days)?`], '', (2 ** 64 / 1e6 / (365.25 * 86400)) / 1000, [r`$2^{64}\cdot10^{-6}=1.84\cdot10^{13}$ s, 585 ribu tahun.`, r`$2^{64}\cdot10^{-6}=1.84\cdot10^{13}$ s, 585 thousand years.`])),
  exam('py-x-cari', 'py-cari', 30, ['Menghitung kerja', 'Counting work'],
    [r`Hitung langkahnya, bukan detiknya, kecuali diminta.`, r`Count steps, not seconds, unless asked.`], {},
    [r`$k$ jawaban ya/tidak membedakan paling banyak $2^k$ keadaan.`, r`$k$ yes/no answers tell at most $2^k$ cases apart.`],
    part([r`Paling banyak berapa perbandingan untuk cari biner di satu miliar data?`, r`At most how many comparisons does binary search need for a billion items?`], '', floor(log2(1e9)) + 1, [r`$\lfloor29.9\rfloor+1=30$.`, r`$\lfloor29.9\rfloor+1=30$.`], 0),
    part([r`Batas bawah perbandingan untuk mengurutkan 10 data yang berbeda?`, r`The lower bound on comparisons for sorting 10 different items?`], '', 22, [r`$\log_2 10!=\log_2 3628800=21.8$.`, r`$\log_2 10!=\log_2 3628800=21.8$.`], 0),
    part([r`Program butuh 0.8 s untuk $n=2000$ dan 6.4 s untuk $n=4000$. Berapa lama untuk $n=10^4$ kalau pertumbuhannya $n^k$?`, r`A program takes 0.8 s for $n=2000$ and 6.4 s for $n=4000$. How long for $n=10^4$ if it grows as $n^k$?`], 's', 100, [r`$k=\log_28=3$: $0.8\cdot5^3=100$.`, r`$k=\log_28=3$: $0.8\cdot5^3=100$.`]),
    part([r`List mulai dengan kapasitas 1 dan digandakan tiap penuh. Berapa data yang disalin selama 1000 kali ‹append›?`, r`A list starts with capacity 1 and doubles whenever it is full. How many items are copied during 1000 ‹append›s?`], '', 1023, [r`$1+2+4+\dots+512=1023$.`, r`$1+2+4+\dots+512=1023$.`], 0),
    part([r`Algoritma A butuh $100n\log_2n$ langkah, B butuh $n^2$. Berapa $n>10$ terkecil yang membuat A lebih hemat?`, r`Algorithm A takes $100n\log_2n$ steps, B takes $n^2$. What is the smallest $n>10$ for which A takes fewer?`], '', 997, [r`$n>100\log_2n$. Iterasi $n\leftarrow100\log_2n$: 1000, 996.6, 996.1, 996.0. $100\log_2 997=996.15<997$, sedangkan $100\log_2 996=996.0002>996$.`, r`$n>100\log_2n$. Iterate $n\leftarrow100\log_2n$: 1000, 996.6, 996.1, 996.0. $100\log_2 997=996.15<997$, while $100\log_2 996=996.0002>996$.`], 0),
    part([r`‹for i in range(n): for j in range(i): for k in range(j): work()›. Berapa kali ‹work› dipanggil untuk $n=50$?`, r`‹for i in range(n): for j in range(i): for k in range(j): work()›. How often is ‹work› called for $n=50$?`], '', 19600, [r`Tiap tiga angka berbeda $k<j<i$ sekali: $\binom{50}3=\frac{50\cdot49\cdot48}6$.`, r`Once for every three different numbers $k<j<i$: $\binom{50}3=\frac{50\cdot49\cdot48}6$.`], 0)),
  exam('py-x-array', 'py-array', 30, ['Membaca memori', 'Reading memory'],
    [r`Array ‹float64› memakai 8 bita per angka, dengan indeks terakhir paling rapat.`, r`A ‹float64› array takes 8 bytes per number, with the last index densest.`], {},
    [r`Untuk penyiaran, tulis kedua bentuknya rata kanan.`, r`For broadcasting, write both shapes aligned to the right.`],
    part([r`Bentuk $(5,6,7)$. Berapa bita dari ‹a[0, 0, 0]› ke ‹a[2, 3, 4]›?`, r`Shape $(5,6,7)$. How many bytes from ‹a[0, 0, 0]› to ‹a[2, 3, 4]›?`], '', 872, [r`$(2\cdot42+3\cdot7+4)\cdot8=872$.`, r`$(2\cdot42+3\cdot7+4)\cdot8=872$.`], 0),
    part([r`Berapa angka di hasil $(8,1,6)+(7,1)$?`, r`How many numbers are in the result of $(8,1,6)+(7,1)$?`], '', 336, [r`$(8,7,6)$.`, r`$(8,7,6)$.`], 0),
    part([r`‹x[:, None] * y› dengan dua vektor sepanjang 20000. Berapa GB ($10^9$ bita)?`, r`‹x[:, None] * y› for two vectors of length 20000. How many GB ($10^9$ bytes)?`], '', 3.2, [r`$4\cdot10^8\cdot8$ bita.`, r`$4\cdot10^8\cdot8$ bytes.`]),
    part([r`$A$ berukuran $2000\times30$, $B$ $30\times2000$, dan $v$ sepanjang 2000. Berapa kali lebih banyak perkalian di ‹(A @ B) @ v› daripada ‹A @ (B @ v)›?`, r`$A$ is $2000\times30$, $B$ is $30\times2000$ and $v$ has length 2000. How many times more multiplications does ‹(A @ B) @ v› take than ‹A @ (B @ v)›?`], '', (2000 * 30 * 2000 + 4e6) / 120000, [r`$\frac{1.2\cdot10^8+4\cdot10^6}{2\cdot6\cdot10^4}=1033$.`, r`$\frac{1.2\cdot10^8+4\cdot10^6}{2\cdot6\cdot10^4}=1033$.`]),
    part([r`Plot sinus dengan garis lurus antar titik. Paling sedikit berapa titik per periode supaya puncaknya pasti nggak terpotong lebih dari 0.1%?`, r`A sine is plotted with straight lines between points. At least how many points per period guarantee that the peak is not cut by more than 0.1%?`], '', ceil(PI / acos(0.999)), [r`$\cos\frac\pi N\ge0.999$: $N\ge70.2$.`, r`$\cos\frac\pi N\ge0.999$: $N\ge70.2$.`], 0),
    part([r`Rata-rata berjalan sepanjang 50 atas $10^5$ angka (99951 jendela penuh). Berapa kali lebih banyak penjumlahan dan pengurangan di cara langsung (49 per jendela) daripada dengan jumlah kumulatif ($10^5-1$ ditambah satu per jendela)?`, r`A moving average of width 50 over $10^5$ numbers (99951 full windows). How many times more additions and subtractions does the direct way take (49 per window) than running sums ($10^5-1$ plus one per window)?`], '', (49 * 99951) / (99999 + 99951), [r`$\frac{4897599}{199950}=24.5$.`, r`$\frac{4897599}{199950}=24.5$.`])),
  exam('py-x-simulasi', 'py-simulasi', 35, ['Boleh dipercaya nggak?', 'Can you trust it?'],
    [r`Semua metode memakai langkah tetap $h$.`, r`All methods use a fixed step $h$.`], {},
    [r`Tulis faktor per langkahnya, lalu pangkatkan.`, r`Write down the factor per step, then raise it to a power.`],
    part([r`$RC=1$ ms, Euler maju, $h=50$ µs. Berapa persen hasilnya di bawah yang benar setelah 2 ms?`, r`$RC=1$ ms, forward Euler, $h=50$ µs. By how many percent is the result too low after 2 ms?`], '%', (1 - 0.95 ** 40 / exp(-2)) * 100, [r`$0.95^{40}=0.1285$ lawan $e^{-2}=0.1353$: 5.0%.`, r`$0.95^{40}=0.1285$ against $e^{-2}=0.1353$: 5.0%.`], 0.03),
    part([r`Yang sama dengan Euler **mundur**. Berapa persen terlalu tinggi?`, r`The same with **backward** Euler. By how many percent is it too high?`], '%', (1.05 ** -40 / exp(-2) - 1) * 100, [r`$1.05^{-40}=0.1420$: 5.0%, ke arah sebaliknya. Rata-rata keduanya jauh lebih baik.`, r`$1.05^{-40}=0.1420$: 5.0%, the other way. Their average is far better.`], 0.03),
    part([r`Rangkaian punya konstanta waktu 1 ms dan 2 µs. Paling sedikit berapa langkah Euler maju untuk mensimulasikan 5 ms tanpa meledak?`, r`A circuit has time constants of 1 ms and 2 µs. At least how many forward Euler steps does it take to simulate 5 ms without exploding?`], '', 1250, [r`$h\le2\cdot2$ µs: $\frac{5000}4=1250$. Tepat di batas ia berosilasi tanpa mati; sedikit lebih banyak dan ia mati.`, r`$h\le2\cdot2$ µs: $\frac{5000}4=1250$. Right at the limit it oscillates without dying; a few more steps and it dies.`]),
    part([r`Rangkaian LC tanpa rugi, Euler maju dengan 200 langkah per periode. Energinya jadi berapa kali setelah 10 periode?`, r`A lossless LC circuit, forward Euler with 200 steps per period. By what factor has its energy grown after 10 periods?`], '', (1 + (PI / 100) ** 2) ** 2000, [r`$\left(1+\frac{\pi^2}{10^4}\right)^{2000}=7.19$.`, r`$\left(1+\frac{\pi^2}{10^4}\right)^{2000}=7.19$.`]),
    part([r`Euler-Cromer pada pegas 50 Hz. Langkah terbesar yang belum meledak (ms)?`, r`Euler-Cromer on a 50 Hz spring. The largest step that does not explode (ms)?`], '', 20 / PI, [r`$\omega h=2$: $h=\frac1{\pi f}=6.37$.`, r`$\omega h=2$: $h=\frac1{\pi f}=6.37$.`]),
    part([r`$\frac{f(x+h)-f(x)}h$ dengan $|f|=|f''|=1$ dan galat pembulatan $\varepsilon=2.2\cdot10^{-16}$ di tiap $f$. $h$ terbaik, dalam $10^{-8}$?`, r`$\frac{f(x+h)-f(x)}h$ with $|f|=|f''|=1$ and a rounding error $\varepsilon=2.2\cdot10^{-16}$ in each $f$. The best $h$, in $10^{-8}$?`], '', 2 * sqrt(2.2e-16) * 1e8, [r`$\frac h2+\frac{2\varepsilon}h$ paling kecil di $2\sqrt\varepsilon=2.97\cdot10^{-8}$.`, r`$\frac h2+\frac{2\varepsilon}h$ is smallest at $2\sqrt\varepsilon=2.97\cdot10^{-8}$.`])),
];

const OLYMPIAD = [
  exam('py-o-lumbung', 'py-cari', 60, ['Lumbung di jalan panjang', 'A barn on a long road'],
    [r`Di sepanjang sebuah jalan lurus ada 12 sawah. Letaknya, dalam kilometer dari ujung jalan:

| Sawah | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| km | 3 | 7 | 8 | 15 | 16 | 18 | 24 | 30 | 31 | 33 | 47 | 60 |

Setiap sawah menghasilkan satu truk padi. Satu lumbung akan dibangun di sebuah kilometer yang bulat di jalan itu, juga boleh di tempat yang sudah ada sawahnya. Mengangkut satu truk padi ke lumbung berongkos satu keping per kilometer. Jadi ongkos sebuah sawah sama dengan jaraknya ke lumbung.

Anggaran untuk mengangkut paling banyak $B$ keping. Kamu memilih letak lumbung, dan memilih sawah mana yang padinya diangkut. Sawah lainnya tidak dilayani dan tidak berongkos.

Yang dicari: berapa sawah paling banyak yang bisa dilayani dengan anggaran $B$? Di soal aslinya banyaknya sawah sampai 100 000 dan letaknya sampai kilometer $10^9$, jadi mencoba semua kemungkinan terlalu lambat.`, r`Along a straight road there are 12 fields. Their positions, in kilometres from the end of the road:

| Field | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| km | 3 | 7 | 8 | 15 | 16 | 18 | 24 | 30 | 31 | 33 | 47 | 60 |

Every field yields one truckload of rice. One barn will be built at a whole kilometre of this road, possibly at a place where there is already a field. Transporting one truckload to the barn costs one coin per kilometre. So the cost of a field equals its distance to the barn.

The budget for transport is at most $B$ coins. You choose the place of the barn, and you choose the fields whose rice is transported. The other fields are not served and cost nothing.

The question: at most how many fields can be served with the budget $B$? In the original problem there are up to 100,000 fields at positions up to kilometre $10^9$, so trying all possibilities is too slow.`],
    { source: { name: 'IOI 2011, Ricehub (ditulis ulang; letak sawah dan pertanyaan (a) sampai (f) dari kami)', url: 'https://ioinformatics.org/page/ioi-2011/37' } },
    [r`Buktikan dahulu dua hal. Untuk sekelompok sawah yang sudah dipilih, letak lumbung terbaik adalah **mediannya**, yaitu sawah yang di tengah. Dan kelompok sawah yang terbaik selalu berurutan di sepanjang jalan.`, r`First prove two things. For a group of fields that has been chosen, the best place of the barn is the **median**, the field in the middle. And the best group of fields is always consecutive along the road.`],
    part([r`Kamu melayani lima sawah pertama. Berapa ongkos paling murah, dalam keping?`, r`You serve the first five fields. What is the lowest cost, in coins?`], '', 21, [r`**Letak terbaik.** Geser lumbung 1 km ke kanan. Ongkos setiap sawah di kirinya (atau tepat di tempatnya) naik 1, dan ongkos setiap sawah di kanannya turun 1. Jadi menggeser ke kanan menguntungkan selama lebih banyak sawah ada di kanan. Itu berhenti di sawah yang di tengah, yaitu mediannya.

**Hitung.** Median dari kilometer 3, 7, 8, 15, 16 adalah 8. Ongkosnya $5+1+0+7+8=21$ keping.`, r`**The best place.** Move the barn 1 km to the right. The cost of every field to its left (or exactly at its place) rises by 1, and that of every field to its right falls by 1. So moving right pays as long as more fields are on the right. This stops at the field in the middle, the median.

**Compute.** The median of the kilometres 3, 7, 8, 15, 16 is 8. The cost is $5+1+0+7+8=21$ coins.`], 0),
    part([r`Berapa ongkos paling murah untuk melayani kedua belas sawah?`, r`What is the lowest cost of serving all twelve fields?`], '', 158, [r`Dengan 12 sawah ada dua sawah di tengah, di kilometer 18 dan 24. Setiap tempat di antara keduanya sama baiknya. Pasangkan sawah dari luar ke dalam. Kalau lumbung ada di antara dua sawah, jumlah jarak keduanya sama dengan jarak antara kedua sawah itu:

$$(60-3)+(47-7)+(33-8)+(31-15)+(30-16)+(24-18)=57+40+25+16+14+6=158$$`, r`With 12 fields there are two in the middle, at the kilometres 18 and 24. Every place between them is equally good. Pair the fields from the outside inwards. If the barn is between two fields, their two distances add up to the distance between the fields:

$$(60-3)+(47-7)+(33-8)+(31-15)+(30-16)+(24-18)=57+40+25+16+14+6=158$$`], 0),
    part([r`Anggarannya $B=50$ keping. Berapa sawah paling banyak yang bisa dilayani?`, r`The budget is $B=50$ coins. At most how many fields can be served?`], '', 7, [r`**Sawah terpilih berurutan.** Misalkan sebuah sawah di dalam daerah layanan dilewati, dan sawah yang lebih jauh di sisi yang sama dilayani. Tukar keduanya: jaraknya tidak bertambah. Jadi cukup periksa kelompok yang berurutan, yang kita sebut jendela.

**Tujuh sawah.** Jendela dari kilometer 3 sampai 24 berisi 7 sawah, dengan pasangan $(24-3)+(18-7)+(16-8)=21+11+8=40$ keping. Itu masih dalam anggaran.

**Delapan sawah.** Dari kelima jendelanya, yang termurah dari kilometer 3 sampai 30: $27+17+10+1=55$ keping. Itu melebihi anggaran. Jadi jawabannya 7.`, r`**The chosen fields are consecutive.** Suppose a field inside the served region is skipped while a farther one on the same side is served. Exchange the two: the distance does not grow. So it is enough to examine consecutive groups, which we call windows.

**Seven fields.** The window from kilometre 3 to 24 holds 7 fields, with the pairs $(24-3)+(18-7)+(16-8)=21+11+8=40$ coins. This is within the budget.

**Eight fields.** The cheapest of the five windows runs from kilometre 3 to 30: $27+17+10+1=55$ coins. This exceeds the budget. So the answer is 7.`], 0),
    part([r`Berapa anggaran terkecil yang cukup untuk **sembilan** sawah?`, r`What is the smallest budget that is enough for **nine** fields?`], '', 70, [r`Ada empat jendela dengan 9 sawah. Ongkosnya:

| Jendela (km) | Ongkos |
| 3 sampai 31 | $28+23+16+3=70$ |
| 7 sampai 33 | 72 |
| 8 sampai 47 | 84 |
| 15 sampai 60 | 98 |

Yang termurah 70 keping.`, r`There are four windows of 9 fields. Their costs:

| Window (km) | Cost |
| 3 to 31 | $28+23+16+3=70$ |
| 7 to 33 | 72 |
| 8 to 47 | 84 |
| 15 to 60 | 98 |

The cheapest costs 70 coins.`], 0),
    part([r`Sekarang ada 100 000 sawah. Dengan jumlah kumulatif, ongkos satu jendela bisa dihitung dalam waktu yang tetap. Program mencari ukuran jendela terbesar yang terjangkau dengan pencarian biner di antara 1 dan 100 000. Paling banyak berapa ukuran yang harus dicobanya?`, r`Now there are 100,000 fields. With cumulative sums the cost of one window can be computed in constant time. A program looks for the largest affordable window size by binary search between 1 and 100,000. At most how many sizes must it try?`], '', 17, [r`**Kenapa pencarian biner boleh.** Kalau $m$ sawah terjangkau, $m-1$ sawah juga: buang saja satu sawah. Jadi jawabannya "ya" sampai sebuah ukuran tertentu, dan "tidak" di atasnya.

**Banyaknya percobaan.** Setiap percobaan membagi dua daerah yang tersisa: $\lfloor\log_2100\,000\rfloor+1=17$. Setiap ukuran memerlukan paling banyak 100 000 jendela, jadi seluruhnya kira-kira 1.7 juta langkah. Cara dengan dua penunjuk yang bergeser bersama bahkan hanya memerlukan sekitar 200 000 langkah.`, r`**Why binary search is allowed.** If $m$ fields are affordable, so are $m-1$: just drop one field. So the answer is "yes" up to a certain size, and "no" above it.

**The number of trials.** Each trial halves what is left: $\lfloor\log_2100{,}000\rfloor+1=17$. Each size needs at most 100,000 windows, so about 1.7 million steps in all. A method with two pointers that move together needs only about 200,000 steps.`], 0),
    part([r`Ke-100 000 sawah itu boleh ada di mana saja dari kilometer 0 sampai $10^9$. Berapa bit yang diperlukan untuk menyimpan ongkos terbesar yang mungkin?`, r`These 100,000 fields may be anywhere from kilometre 0 to $10^9$. How many bits are needed to store the largest possible cost?`], '', 46, [r`Ongkosnya paling besar kalau separuh sawah ada di kilometer 0 dan separuhnya di $10^9$. Menurut pasangan di (b) ongkosnya $50\,000\cdot10^9=5\cdot10^{13}$. Logaritma basis duanya 45.5, jadi diperlukan 46 bit.

Tipe ‹int› 32 bit di C meluap. Yang aman tipe 64 bit, ‹long long›. Di Python bilangan bulat boleh sebesar apa pun, jadi masalah ini tidak muncul.`, r`The cost is largest if half of the fields are at kilometre 0 and half at $10^9$. By the pairs of (b) it is $50{,}000\cdot10^9=5\cdot10^{13}$. Its base-two logarithm is 45.5, so 46 bits are needed.

The 32-bit type ‹int› of C overflows. The 64-bit type ‹long long› is safe. In Python whole numbers may be as large as you like, so this problem does not appear.`], 0)),
];

export const PY_EXAM_TOPICS = [
  { id: 'py-alat', items: PROGRAMS },
  { id: 'py-olimpiade', items: OLYMPIAD },
];
