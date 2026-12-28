// Exam and olympiad problems of the Python lessons; format in ../circuits/exam.js. tests/python.test.js runs every one of them.
import { exam, part, r } from '../circuits/exam.js';

const { PI, acos, ceil, exp, floor, log2, sqrt } = Math;

const PROGRAMS = [
  exam('py-x-fungsi', 'py-fungsi', 30, ['Menghitung tanpa menjalankan', 'Working it out without running it'],
    [r`Soal ini tentang program pendek, tetapi kerjakan di kertas dulu, dan baru periksa dengan Python. Yang diperlukan dari babnya:

**Bagi dua** mencari akar di sebuah selang. Di setiap langkah kita hitung titik tengahnya, dan menyimpan separuh selang yang memuat akar itu.

**Rekursi**: sebuah fungsi memanggil dirinya sendiri untuk masalah yang lebih kecil. Setiap kali fungsi itu dijalankan kita hitung sebagai satu panggilan.

**Algoritma Euclid**: ‹gcd(a, b)› mengembalikan $a$ kalau $b=0$, dan kalau tidak ia memanggil ‹gcd(b, a % b)›. Di sini ‹a % b› adalah sisa pembagian.

**‹float›** menyimpan bilangan sebagai pecahan biner dengan 53 bit yang berarti. Jadi di antara $2^e$ dan $2^{e+1}$ jarak dua ‹float› yang berurutan adalah $2^{e-52}$.

Keenam bagian berdiri sendiri. Semua jawaban bilangan bulat, kecuali yang terakhir.`, r`This problem is about short programs, but work on paper first, and only then check with Python. What is needed from the chapter:

**Bisection** looks for a root in an interval. In every step we compute the midpoint, and keep the half of the interval that contains the root.

**Recursion**: a function calls itself for a smaller problem. Every time the function is run counts as one call.

**Euclid's algorithm**: ‹gcd(a, b)› returns $a$ if $b=0$, and otherwise it calls ‹gcd(b, a % b)›. Here ‹a % b› is the remainder of the division.

A **‹float›** stores a number as a binary fraction with 53 significant bits. So between $2^e$ and $2^{e+1}$ the distance of two neighbouring ‹float›s is $2^{e-52}$.

The six parts stand on their own. All answers are whole numbers, except the last.`], {},
    [r`Untuk (b), gambar panggilannya sebagai pohon dan hitung daunnya. Untuk (c), 10946 dan 6765 adalah dua bilangan Fibonacci yang berurutan, dan itu kasus terburuk untuk Euclid.`, r`For (b), draw the calls as a tree and count its leaves. For (c), 10946 and 6765 are two consecutive Fibonacci numbers, and those are the worst case for Euclid.`],
    part([r`Kita pakai bagi dua di selang $[0,5]$. Setelah berapa langkah titik tengah dari selang yang tersisa pasti meleset paling besar $10^{-6}$ dari akarnya?`, r`We use bisection on the interval $[0,5]$. After how many steps is the midpoint of the remaining interval sure to be off from the root by at most $10^{-6}$?`], '', ceil(log2(2.5e6)), [r`Setelah $n$ langkah selangnya sepanjang $\frac5{2^n}$, dan titik tengahnya meleset paling besar setengahnya. Dari $\frac5{2^{n+1}}\le10^{-6}$ kita dapat $n\ge\log_2(2.5\cdot10^6)=21.25$, jadi 22 langkah.`, r`After $n$ steps the interval has length $\frac5{2^n}$, and its midpoint is off by at most half of that. From $\frac5{2^{n+1}}\le10^{-6}$ we get $n\ge\log_2(2.5\cdot10^6)=21.25$, so 22 steps.`], 0),
    part([r`Sebuah fungsi ditulis ‹def g(n): return 1 if n < 3 else g(n - 1) + g(n - 3)›. Berapa panggilan yang terjadi kalau kita jalankan ‹g(15)›, termasuk panggilan yang pertama itu?`, r`A function is written ‹def g(n): return 1 if n < 3 else g(n - 1) + g(n - 3)›. How many calls happen when we run ‹g(15)›, that first call included?`], '', 377, [r`Panggilannya membentuk pohon. Setiap daun memberi 1, dan nilainya adalah jumlah semua daun. Jadi pohonnya punya $g(15)$ daun, dan karena setiap simpul lain punya dua cabang, seluruhnya $2g(15)-1$ simpul.

Mulai dari $n=0$ nilainya 1, 1, 1, 2, 3, 4, 6, 9, 13, 19, 28, 41, 60, 88, 129, 189. Jadi $2\cdot189-1=377$ panggilan.`, r`The calls form a tree. Every leaf gives 1, and the value is the sum of all leaves. So the tree has $g(15)$ leaves, and because every other node has two branches, $2g(15)-1$ nodes in all.

From $n=0$ the values are 1, 1, 1, 2, 3, 4, 6, 9, 13, 19, 28, 41, 60, 88, 129, 189. So $2\cdot189-1=377$ calls.`], 0),
    part([r`Berapa panggilan yang terjadi kalau kita jalankan ‹gcd(10946, 6765)›, sampai dan termasuk panggilan dengan $b=0$?`, r`How many calls happen when we run ‹gcd(10946, 6765)›, up to and including the call with $b=0$?`], '', 20, [r`Dengan $F_1=F_2=1$ kedua bilangan itu $F_{21}$ dan $F_{20}$. Sisa pembagian $F_{n+1}$ dengan $F_n$ adalah $F_{n-1}$, jadi setiap panggilan mundur satu langkah di urutan itu. Panggilan ke-19 adalah $(F_3,F_2)=(2,1)$, dan yang ke-20 adalah $(1,0)$.`, r`With $F_1=F_2=1$ the two numbers are $F_{21}$ and $F_{20}$. The remainder of $F_{n+1}$ divided by $F_n$ is $F_{n-1}$, so every call goes back one step in that sequence. Call 19 is $(F_3,F_2)=(2,1)$, and call 20 is $(1,0)$.`], 0),
    part([r`Kita hitung $x^{1000}$ dengan mengkuadratkan berulang: $x^2,x^4,x^8,\dots$, lalu mengalikan pangkat-pangkat yang diperlukan. Tidak ada perkalian yang sia-sia, jadi tidak ada perkalian dengan 1 dan tidak ada kuadrat yang tidak dipakai. Berapa perkalian seluruhnya?`, r`We compute $x^{1000}$ by repeated squaring: $x^2,x^4,x^8,\dots$, and then multiply the powers that are needed. No multiplication is wasted, so none is by 1 and no square is left unused. How many multiplications is that in all?`], '', 14, [r`Dalam biner $1000=1111101000_2$, yaitu $512+256+128+64+32+8$. Untuk mencapai $x^{512}$ perlu 9 kuadrat. Mengalikan enam pangkat itu perlu 5 perkalian lagi. Seluruhnya 14, dan bukan 999.`, r`In binary $1000=1111101000_2$, which is $512+256+128+64+32+8$. Reaching $x^{512}$ takes 9 squarings. Multiplying those six powers takes 5 more multiplications. In all 14, instead of 999.`], 0),
    part([r`Berapa jarak dari ‹1e16› ke ‹float› berikutnya yang lebih besar?`, r`What is the distance from ‹1e16› to the next larger ‹float›?`], '', 2, [r`$2^{53}=9.007\cdot10^{15}\le10^{16}<2^{54}$, jadi $e=53$ dan jaraknya $2^{53-52}=2$. Akibatnya ‹1e16 + 1› sama dengan ‹1e16›.`, r`$2^{53}=9.007\cdot10^{15}\le10^{16}<2^{54}$, so $e=53$ and the distance is $2^{53-52}=2$. As a result ‹1e16 + 1› equals ‹1e16›.`], 0),
    part([r`Menara Hanoi dengan $n$ cakram memerlukan $2^n-1$ langkah. Komputer menampilkan satu langkah setiap mikrodetik. Berapa **ribu tahun** yang diperlukan untuk 64 cakram, dengan 365.25 hari per tahun?`, r`A Tower of Hanoi with $n$ discs takes $2^n-1$ moves. A computer shows one move every microsecond. How many **thousand years** does it take for 64 discs, with 365.25 days per year?`], '', (2 ** 64 / 1e6 / (365.25 * 86400)) / 1000, [r`$2^{64}\cdot10^{-6}=1.84\cdot10^{13}$ s. Bagi dengan $365.25\cdot86\,400$ s per tahun: 585 ribu tahun. Programnya hanya beberapa baris, tetapi pertumbuhan eksponensial mengalahkan komputer mana pun.`, r`$2^{64}\cdot10^{-6}=1.84\cdot10^{13}$ s. Divide by $365.25\cdot86\,400$ s per year: 585 thousand years. The program is only a few lines, but exponential growth defeats any computer.`])),

  exam('py-x-cari', 'py-cari', 30, ['Menghitung kerja', 'Counting work'],
    [r`Untuk membandingkan dua algoritma kita menghitung **langkahnya**, bukan detiknya, karena detiknya bergantung pada komputernya. Yang penting adalah bagaimana banyaknya langkah tumbuh dengan ukuran data, $n$.

**Cari biner** mencari sebuah nilai di data yang sudah terurut. Ia membandingkan dengan data yang di tengah, dan membuang separuh yang tidak mungkin.

**Batas bawah untuk mengurutkan.** Setiap perbandingan hanya punya dua jawaban. Jadi $k$ perbandingan paling banyak membedakan $2^k$ kasus, sedangkan $n$ data yang berbeda punya $n!=1\cdot2\cdots n$ urutan yang mungkin.

Keenam bagian berdiri sendiri. Hitung langkahnya, kecuali kalau diminta waktu.`, r`To compare two algorithms we count their **steps**, not their seconds, because the seconds depend on the computer. What matters is how the number of steps grows with the size of the data, $n$.

**Binary search** looks for a value in data that is already sorted. It compares with the item in the middle, and discards the half where the value cannot be.

**The lower bound for sorting.** Every comparison has only two answers. So $k$ comparisons tell at most $2^k$ cases apart, while $n$ different items have $n!=1\cdot2\cdots n$ possible orders.

The six parts stand on their own. Count the steps, unless a time is asked for.`], {},
    [r`Untuk (e), tulis syaratnya sebagai $n>100\log_2n$, dan hitung ruas kanannya berulang kali. Untuk (f), pikirkan pasangan $(i,j,k)$ yang mana yang muncul.`, r`For (e), write the condition as $n>100\log_2n$, and compute the right-hand side again and again. For (f), think about which triples $(i,j,k)$ appear.`],
    part([r`Paling banyak berapa data yang harus dibandingkan oleh cari biner di antara satu miliar data?`, r`At most how many items must binary search compare among one billion items?`], '', floor(log2(1e9)) + 1, [r`Setelah $k$ perbandingan yang tersisa paling banyak $\frac n{2^k}$ data. Yang diperlukan paling banyak $\lfloor\log_2n\rfloor+1=\lfloor29.9\rfloor+1=30$ perbandingan.`, r`After $k$ comparisons at most $\frac n{2^k}$ items are left. At most $\lfloor\log_2n\rfloor+1=\lfloor29.9\rfloor+1=30$ comparisons are needed.`], 0),
    part([r`Sebuah algoritma mengurutkan 10 data yang berbeda hanya dengan membandingkan dua data setiap kali. Menurut batas bawah di atas, paling sedikit berapa perbandingan yang diperlukannya di kasus terburuk?`, r`An algorithm sorts 10 different items only by comparing two items at a time. By the lower bound above, at least how many comparisons does it need in the worst case?`], '', 22, [r`Harus berlaku $2^k\ge10!=3\,628\,800$, jadi $k\ge\log_23\,628\,800=21.8$, yaitu 22.`, r`We need $2^k\ge10!=3\,628\,800$, so $k\ge\log_23\,628\,800=21.8$, that is 22.`], 0),
    part([r`Sebuah program memerlukan 0.8 s untuk $n=2000$ dan 6.4 s untuk $n=4000$. Anggap waktunya tumbuh seperti $n^k$. Berapa lama ia untuk $n=10\,000$?`, r`A program takes 0.8 s for $n=2000$ and 6.4 s for $n=4000$. Assume that its time grows like $n^k$. How long does it take for $n=10\,000$?`], 's', 100, [r`Dua kali data memerlukan 8 kali waktu, jadi $2^k=8$ dan $k=3$. Untuk lima kali data waktunya $0.8\cdot5^3=100$ s.`, r`Twice the data takes 8 times the time, so $2^k=8$ and $k=3$. For five times the data the time is $0.8\cdot5^3=100$ s.`]),
    part([r`Sebuah list mulai dengan tempat untuk satu data. Setiap kali penuh, kapasitasnya digandakan, dan semua data yang ada disalin ke tempat yang baru. Berapa data yang disalin seluruhnya selama 1000 kali ‹append›?`, r`A list starts with room for one item. Whenever it is full its capacity is doubled, and all existing items are copied to the new place. How many items are copied in all during 1000 ‹append›s?`], '', 1023, [r`Penyalinan terjadi saat ada 1, 2, 4, …, 512 data: $1+2+4+\dots+512=1023$. Itu sekitar satu salinan per ‹append›. Jadi walaupun satu ‹append› kadang mahal, rata-ratanya tetap murah.`, r`Copying happens when there are 1, 2, 4, …, 512 items: $1+2+4+\dots+512=1023$. That is about one copy per ‹append›. So although a single ‹append› is sometimes expensive, on average it stays cheap.`], 0),
    part([r`Algoritma A memerlukan $100n\log_2n$ langkah, dan algoritma B memerlukan $n^2$ langkah. Berapa $n>10$ yang terkecil supaya A memerlukan lebih sedikit langkah daripada B?`, r`Algorithm A takes $100n\log_2n$ steps, and algorithm B takes $n^2$ steps. What is the smallest $n>10$ for which A takes fewer steps than B?`], '', 997, [r`Syaratnya $n>100\log_2n$. Mulai dari 1000 dan hitung ruas kanannya berulang kali: 996.6, 996.1, 996.0. Periksa di sekitarnya: $100\log_2997=996.15<997$, tetapi $100\log_2996=996.0002>996$. Jadi 997.

Untuk data yang sedikit algoritma yang “lambat” malah lebih cepat.`, r`The condition is $n>100\log_2n$. Start from 1000 and compute the right-hand side again and again: 996.6, 996.1, 996.0. Check the neighbours: $100\log_2997=996.15<997$, but $100\log_2996=996.0002>996$. So 997.

For little data the “slow” algorithm is in fact faster.`], 0),
    part([r`Program ini punya tiga putaran bersarang: ‹for i in range(n): for j in range(i): for k in range(j): work()›. Berapa kali ‹work› dipanggil untuk $n=50$?`, r`This program has three nested loops: ‹for i in range(n): for j in range(i): for k in range(j): work()›. How often is ‹work› called for $n=50$?`], '', 19600, [r`‹range(i)› berisi bilangan 0 sampai $i-1$. Jadi setiap pilihan tiga bilangan berbeda $k<j<i$ dari 0 sampai 49 muncul tepat sekali:

$$\binom{50}3=\frac{50\cdot49\cdot48}6=19\,600$$`, r`‹range(i)› contains the numbers 0 to $i-1$. So every choice of three different numbers $k<j<i$ from 0 to 49 appears exactly once:

$$\binom{50}3=\frac{50\cdot49\cdot48}6=19\,600$$`], 0)),

  exam('py-x-array', 'py-array', 30, ['Membaca memori', 'Reading memory'],
    [r`Array dari NumPy menyimpan semua angkanya berturut-turut di memori. **Bentuknya** (shape), misalnya $(5,6,7)$, mengatakan berapa banyak nilai yang dimiliki setiap indeks. Dalam urutan yang biasa indeks yang terakhir bergerak paling cepat: ‹a[0, 0, 1]› ada tepat di sebelah ‹a[0, 0, 0]›. Setiap angka ‹float64› memakai 8 bita.

**Penyiaran** (broadcasting) menghitung dengan dua array yang bentuknya berbeda. Tulis kedua bentuk rata kanan. Di setiap tempat ukurannya harus sama, atau salah satunya 1 atau tidak ada; yang 1 lalu diulang.

Tanda ‹@› adalah perkalian matriks. Matriks $m\times n$ kali matriks $n\times p$ memerlukan $mnp$ perkalian. Bagian (a) sampai (d) tentang memori dan bentuk, dan bagian (e) serta (f) berdiri sendiri.`, r`A NumPy array stores all its numbers one after another in memory. Its **shape**, such as $(5,6,7)$, says how many values every index has. In the usual order the last index moves fastest: ‹a[0, 0, 1]› is right next to ‹a[0, 0, 0]›. Every ‹float64› number takes 8 bytes.

**Broadcasting** computes with two arrays of different shapes. Write both shapes aligned to the right. In every place the sizes must agree, or one of them must be 1 or missing; the 1 is then repeated.

The sign ‹@› is matrix multiplication. An $m\times n$ matrix times an $n\times p$ matrix takes $mnp$ multiplications. Parts (a) to (d) are about memory and shapes, and parts (e) and (f) stand on their own.`], {},
    [r`Untuk (e), garis lurus di antara dua titik paling jauh memotong puncaknya kalau puncak itu tepat di tengah kedua titik.`, r`For (e), a straight line between two points cuts off most of the peak if that peak lies exactly halfway between them.`],
    part([r`Array ‹a› punya bentuk $(5,6,7)$. Berapa bita jarak dari ‹a[0, 0, 0]› ke ‹a[2, 3, 4]›?`, r`The array ‹a› has the shape $(5,6,7)$. How many bytes is it from ‹a[0, 0, 0]› to ‹a[2, 3, 4]›?`], '', 872, [r`Satu langkah di indeks yang pertama melewati $6\cdot7=42$ angka, dan satu langkah di indeks yang kedua 7 angka. Jadi $(2\cdot42+3\cdot7+4)\cdot8=109\cdot8=872$ bita.`, r`One step in the first index skips $6\cdot7=42$ numbers, and one step in the second index 7 numbers. So $(2\cdot42+3\cdot7+4)\cdot8=109\cdot8=872$ bytes.`], 0),
    part([r`Kita jumlahkan sebuah array dengan bentuk $(8,1,6)$ dan sebuah array dengan bentuk $(7,1)$. Berapa banyak angka di hasilnya?`, r`We add an array of shape $(8,1,6)$ and an array of shape $(7,1)$. How many numbers are in the result?`], '', 336, [r`Rata kanan: 6 dan 1 memberi 6, 1 dan 7 memberi 7, dan 8 berdiri sendiri. Bentuk hasilnya $(8,7,6)$, dengan $8\cdot7\cdot6=336$ angka.`, r`Aligned to the right: 6 and 1 give 6, 1 and 7 give 7, and 8 stands alone. The shape of the result is $(8,7,6)$, with $8\cdot7\cdot6=336$ numbers.`], 0),
    part([r`‹x› dan ‹y› adalah dua vektor dengan panjang 20 000. Ekspresi ‹x[:, None] * y› menghitung semua hasil kali. Berapa GB memori yang diperlukan hasilnya, dengan 1 GB $=10^9$ bita?`, r`‹x› and ‹y› are two vectors of length 20,000. The expression ‹x[:, None] * y› computes all products. How many GB of memory does the result take, with 1 GB $=10^9$ bytes?`], '', 3.2, [r`Bentuk $(20\,000,1)$ dan $(20\,000)$ memberi $(20\,000,20\,000)$, jadi $4\cdot10^8$ angka. Kali 8 bita itu 3.2 GB. Satu baris pendek bisa menghabiskan memori.`, r`The shapes $(20\,000,1)$ and $(20\,000)$ give $(20\,000,20\,000)$, so $4\cdot10^8$ numbers. Times 8 bytes that is 3.2 GB. One short line can use up the memory.`]),
    part([r`Matriks $A$ berukuran $2000\times30$, $B$ berukuran $30\times2000$, dan vektor $v$ punya panjang 2000. Kedua ekspresi ‹(A @ B) @ v› dan ‹A @ (B @ v)› memberi hasil yang sama. Berapa kali lebih banyak perkalian yang diperlukan oleh yang pertama?`, r`The matrix $A$ is $2000\times30$, $B$ is $30\times2000$, and the vector $v$ has length 2000. The two expressions ‹(A @ B) @ v› and ‹A @ (B @ v)› give the same result. How many times more multiplications does the first one take?`], '', (2000 * 30 * 2000 + 4e6) / 120000, [r`**Yang pertama:** $2000\cdot30\cdot2000=1.2\cdot10^8$ untuk $AB$, lalu $2000\cdot2000=4\cdot10^6$ untuk mengalikannya dengan $v$.

**Yang kedua:** $30\cdot2000$ untuk $Bv$, lalu $2000\cdot30$, jadi $1.2\cdot10^5$.

Perbandingannya $\frac{1.24\cdot10^8}{1.2\cdot10^5}=1033$. Letak tanda kurung menentukan segalanya.`, r`**The first:** $2000\cdot30\cdot2000=1.2\cdot10^8$ for $AB$, then $2000\cdot2000=4\cdot10^6$ to multiply it by $v$.

**The second:** $30\cdot2000$ for $Bv$, then $2000\cdot30$, so $1.2\cdot10^5$.

The ratio is $\frac{1.24\cdot10^8}{1.2\cdot10^5}=1033$. The place of the brackets decides everything.`]),
    part([r`Sebuah sinus digambar dengan garis lurus di antara titik-titik yang berjarak sama. Paling sedikit berapa titik per periode yang menjamin bahwa puncaknya terpotong paling banyak 0.1%, di mana pun titik-titiknya jatuh?`, r`A sine is drawn with straight lines between equally spaced points. At least how many points per period guarantee that at most 0.1% of the peak is cut off, wherever the points fall?`], '', ceil(PI / acos(0.999)), [r`Dengan $N$ titik per periode jaraknya $\frac{2\pi}N$. Di kasus terburuk puncaknya ada di tengah, jadi kedua titik terdekat berjarak $\frac\pi N$ darinya, dan garisnya ada di ketinggian $\cos\frac\pi N$. Dari $\cos\frac\pi N\ge0.999$ kita dapat $N\ge70.2$, jadi 71.`, r`With $N$ points per period their spacing is $\frac{2\pi}N$. In the worst case the peak is in the middle, so the two nearest points are $\frac\pi N$ from it, and the line is at the height $\cos\frac\pi N$. From $\cos\frac\pi N\ge0.999$ we get $N\ge70.2$, so 71.`], 0),
    part([r`Kita hitung rata-rata berjalan dengan lebar 50 dari $10^5$ angka, di setiap dari 99 951 jendela yang penuh. **Cara langsung** menjumlahkan 50 angka di setiap jendela, dengan 49 penjumlahan. **Cara kumulatif** menghitung dulu jumlah dari awal sampai setiap tempat, dengan $10^5-1$ penjumlahan, lalu satu pengurangan per jendela. Berapa kali lebih banyak penjumlahan dan pengurangan yang diperlukan cara langsung?`, r`We compute a moving average of width 50 over $10^5$ numbers, in each of the 99,951 full windows. The **direct way** adds 50 numbers in every window, with 49 additions. The **cumulative way** first computes the sum from the start up to every place, with $10^5-1$ additions, and then one subtraction per window. How many times more additions and subtractions does the direct way take?`], '', (49 * 99951) / (99999 + 99951), [r`$\frac{49\cdot99\,951}{99\,999+99\,951}=\frac{4\,897\,599}{199\,950}=24.5$. Cara kumulatif tidak bergantung pada lebar jendelanya, jadi untuk jendela yang lebih lebar keuntungannya makin besar.`, r`$\frac{49\cdot99\,951}{99\,999+99\,951}=\frac{4\,897\,599}{199\,950}=24.5$. The cumulative way does not depend on the width of the window, so for wider windows its advantage grows.`])),

  exam('py-x-simulasi', 'py-simulasi', 35, ['Boleh dipercaya atau tidak?', 'Can you trust it?'],
    [r`Sebuah simulasi maju dalam langkah waktu yang tetap, $h$. Untuk persamaan $y'=-\frac y\tau$, dengan **konstanta waktu** $\tau$, solusi yang tepat meluruh dengan faktor $e^{-h/\tau}$ di setiap langkah. Metode-metode dari babnya memakai faktor lain:

**Euler maju** memakai kemiringan di awal langkah, jadi faktornya $1-\frac h\tau$. **Euler mundur** memakai kemiringan di akhir langkah, jadi faktornya $\frac1{1+h/\tau}$.

Untuk getaran tanpa redaman dengan frekuensi sudut $\omega$, Euler maju memperbesar **energinya** dengan faktor $1+(\omega h)^2$ di setiap langkah. **Euler-Cromer** memakai kecepatan yang baru untuk menggeser posisinya. Energinya lalu tetap terbatas, asalkan $\omega h<2$.

Untuk bagian (a) dan (b) sebuah kapasitor dikosongkan lewat sebuah resistor dengan $RC=\tau=1$ ms, dan $h=50$ µs. Bagian yang lain berdiri sendiri.`, r`A simulation moves forward in fixed time steps, $h$. For the equation $y'=-\frac y\tau$, with the **time constant** $\tau$, the exact solution decays by the factor $e^{-h/\tau}$ in every step. The methods of the chapter use other factors:

**Forward Euler** uses the slope at the start of the step, so its factor is $1-\frac h\tau$. **Backward Euler** uses the slope at the end of the step, so its factor is $\frac1{1+h/\tau}$.

For an undamped oscillation of angular frequency $\omega$, forward Euler magnifies the **energy** by the factor $1+(\omega h)^2$ in every step. **Euler-Cromer** uses the new velocity to move the position. The energy then stays bounded, provided $\omega h<2$.

For parts (a) and (b) a capacitor is discharged through a resistor with $RC=\tau=1$ ms, and $h=50$ µs. The other parts stand on their own.`], {},
    [r`Tulis faktor untuk satu langkah, lalu pangkatkan dengan banyaknya langkah. Euler maju stabil kalau faktornya ada di antara $-1$ dan 1.`, r`Write down the factor for one step, and raise it to the number of steps. Forward Euler is stable if its factor lies between $-1$ and 1.`],
    part([r`Berapa persen hasil dari Euler maju ada di bawah nilai yang tepat setelah 2 ms?`, r`By what percentage is the result of forward Euler below the exact value after 2 ms?`], '%', (1 - 0.95 ** 40 / exp(-2)) * 100, [r`2 ms adalah 40 langkah, dengan faktor $1-0.05=0.95$. $0.95^{40}=0.1285$, sedangkan yang tepat $e^{-2}=0.1353$. Selisihnya 5.0%.`, r`2 ms is 40 steps, with the factor $1-0.05=0.95$. $0.95^{40}=0.1285$, while the exact value is $e^{-2}=0.1353$. The difference is 5.0%.`], 0.03),
    part([r`Berapa persen hasil dari Euler mundur ada di atas nilai yang tepat pada waktu yang sama?`, r`By what percentage is the result of backward Euler above the exact value at the same time?`], '%', (1.05 ** -40 / exp(-2) - 1) * 100, [r`$1.05^{-40}=0.1420$, jadi 5.0% terlalu tinggi. Kedua galatnya hampir sama besar dan berlawanan arah. Karena itu metode trapesium, yang merata-ratakan kedua kemiringan, jauh lebih teliti.`, r`$1.05^{-40}=0.1420$, so 5.0% too high. The two errors are almost equal in size and opposite. That is why the trapezoid method, which averages the two slopes, is far more accurate.`], 0.03),
    part([r`Sebuah rangkaian punya dua konstanta waktu, 1 ms dan 2 µs. Paling sedikit berapa langkah Euler maju yang diperlukan untuk mensimulasikan 5 ms tanpa hasilnya meledak?`, r`A circuit has two time constants, 1 ms and 2 µs. At least how many steps of forward Euler are needed to simulate 5 ms without the result blowing up?`], '', 1250, [r`Untuk konstanta waktu yang kecil faktornya $1-\frac h{2\text{ µs}}$, dan itu harus paling kecil $-1$. Jadi $h\le4$ µs, dan jumlahnya $\frac{5000}4=1250$ langkah.

Bagian yang cepat sudah lama hilang setelah beberapa mikrodetik, tetapi ia tetap menentukan langkahnya. Rangkaian seperti ini disebut kaku. Tepat di batas itu ia berosilasi tanpa mati, jadi dalam praktik kita ambil lebih banyak langkah.`, r`For the small time constant the factor is $1-\frac h{2\text{ µs}}$, and that must be at least $-1$. So $h\le4$ µs, and that makes $\frac{5000}4=1250$ steps.

The fast part has long died out after a few microseconds, but it still dictates the step. Such a circuit is called stiff. Right at this limit it oscillates without dying, so in practice we take more steps.`]),
    part([r`Sebuah rangkaian LC tanpa rugi disimulasikan dengan Euler maju, dengan 200 langkah per periode. Berapa kali energinya menjadi lebih besar setelah 10 periode?`, r`A lossless LC circuit is simulated with forward Euler, using 200 steps per period. How many times larger has its energy become after 10 periods?`], '', (1 + (PI / 100) ** 2) ** 2000, [r`$\omega h=\frac{2\pi}{200}=\frac\pi{100}$, dan ada 2000 langkah: $\left(1+\frac{\pi^2}{10^4}\right)^{2000}=7.19$. Energi yang sebenarnya tetap. Jadi hasil yang kelihatan masuk akal ini salah sama sekali.`, r`$\omega h=\frac{2\pi}{200}=\frac\pi{100}$, and there are 2000 steps: $\left(1+\frac{\pi^2}{10^4}\right)^{2000}=7.19$. The true energy stays constant. So this plausible-looking result is entirely wrong.`]),
    part([r`Sebuah pegas bergetar dengan 50 Hz, dan disimulasikan dengan Euler-Cromer. Berapa langkah terbesar yang tidak membuatnya meledak, dalam ms?`, r`A spring oscillates at 50 Hz, and is simulated with Euler-Cromer. What is the largest step that does not make it blow up, in ms?`], '', 20 / PI, [r`Dari $\omega h=2\pi fh=2$ kita dapat $h=\frac1{\pi f}=6.37$ ms. Untuk hasil yang juga teliti langkahnya harus jauh lebih kecil dari itu.`, r`From $\omega h=2\pi fh=2$ we get $h=\frac1{\pi f}=6.37$ ms. For a result that is accurate too, the step must be much smaller than this.`]),
    part([r`Kita taksir turunan dengan $\frac{f(x+h)-f(x)}h$. Suku berikutnya dari deret Taylor memberi galat $\frac h2\lvert f''\rvert$. Setiap nilai $f$ juga dibulatkan, dengan galat paling besar $\varepsilon=2.2\cdot10^{-16}$. Misalkan $\lvert f\rvert=\lvert f''\rvert=1$. Berapa $h$ yang terbaik, dalam satuan $10^{-8}$?`, r`We estimate a derivative with $\frac{f(x+h)-f(x)}h$. The next term of the Taylor series gives the error $\frac h2\lvert f''\rvert$. Every value of $f$ is also rounded, with an error of at most $\varepsilon=2.2\cdot10^{-16}$. Let $\lvert f\rvert=\lvert f''\rvert=1$. What is the best $h$, in units of $10^{-8}$?`], '', 2 * sqrt(2.2e-16) * 1e8, [r`Kedua pembulatan bersama memberi galat paling besar $\frac{2\varepsilon}h$. Jumlah $\frac h2+\frac{2\varepsilon}h$ paling kecil kalau kedua sukunya sama, jadi di $h=2\sqrt\varepsilon=2.97\cdot10^{-8}$.

Galat yang terbaik juga sekitar $3\cdot10^{-8}$. Langkah yang lebih kecil lagi malah memperburuk hasilnya.`, r`The two roundings together give an error of at most $\frac{2\varepsilon}h$. The sum $\frac h2+\frac{2\varepsilon}h$ is smallest when its two terms are equal, so at $h=2\sqrt\varepsilon=2.97\cdot10^{-8}$.

The best error is also about $3\cdot10^{-8}$. An even smaller step makes the result worse.`])),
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
