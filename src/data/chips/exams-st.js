// Exam problems on computation structures; format in ../circuits/exam.js, second calculations in tests/struct.js.
import { exam, part, r } from '../circuits/exam.js';

const src = (name, url) => ({ source: { name, url } });

export const STRUCT_LOGIC_EXAMS = [
  exam('st-x-lengkap', 'st-lengkap', 45, ['Menghitung fungsi', 'Counting functions'],
    [r`Semua gerbang di sini punya satu keluaran. Konstanta nggak gratis.`, r`All gates here have one output. Constants are not free.`], {},
    [r`Fungsi yang lolos dari $T_0$ dan $T_1$ nggak mungkin monoton. Apa lagi yang otomatis?`, r`A function that escapes $T_0$ and $T_1$ cannot be monotone. What else follows by itself?`],
    part([r`Berapa dari 16 gerbang dua masukan yang lengkap sendirian?`, r`How many of the 16 two-input gates are complete by themselves?`], '', 2, [r`NAND dan NOR.`, r`NAND and NOR.`], 0),
    part([r`Dan berapa dari 256 gerbang tiga masukan?`, r`And how many of the 256 three-input gates?`], '', 56, [r`$f(000)=1$ dan $f(111)=0$: $2^6 = 64$ fungsi. Fungsi afin dengan sifat itu selalu dual diri, jadi tinggal membuang yang dual diri: tiga pasang baris yang tersisa memberi $2^3 = 8$.`, r`$f(000)=1$ and $f(111)=0$: $2^6 = 64$ functions. An affine function with that property is always self-dual, so only the self-dual ones must go: the three remaining pairs of rows give $2^3 = 8$.`], 0),
    part([r`Berapa fungsi empat masukan yang dual diri?`, r`How many functions of four inputs are self-dual?`], '', 256, [r`Dari tiap pasangan baris yang berlawanan, pilih satu nilai: $2^8$.`, r`Of each pair of opposite rows choose one value: $2^8$.`], 0),
    part([r`Berapa fungsi tiga masukan yang monoton, termasuk konstanta?`, r`How many functions of three inputs are monotone, constants included?`], '', 20, [r`Fungsi monoton ditentukan oleh $f$ dengan $c=0$ dan $c=1$, keduanya monoton dengan yang pertama $\le$ yang kedua. Dari 6 fungsi dua masukan ($0, ab, a, b, a+b, 1$) ada 20 pasangan seperti itu: $6+5+3+3+2+1$.`, r`A monotone function is given by $f$ at $c=0$ and $c=1$, both monotone with the first $\le$ the second. Of the 6 functions of two inputs ($0, ab, a, b, a+b, 1$) there are 20 such pairs: $6+5+3+3+2+1$.`], 0),
    part([r`Kamu cuma punya mayoritas dan NOT. Berapa dari 256 fungsi tiga masukan yang bisa dibuat?`, r`You only have majority and NOT. How many of the 256 functions of three inputs can be built?`], '', 16, [r`Cuma yang dual diri: $2^4$, dan semuanya memang bisa.`, r`Only the self-dual ones: $2^4$, and all of them can indeed be built.`], 0),
    part([r`Dengan hitungan $s\frac{(16(s+n)^2)^s}{s!}$ dan $n=8$, mulai $s$ berapa rangkaiannya cukup banyak untuk semua $2^{256}$ fungsi?`, r`By the count $s\frac{(16(s+n)^2)^s}{s!}$ with $n=8$, from which $s$ are there enough circuits for all $2^{256}$ functions?`], '', 24, [r`Coba nilainya, dengan logaritma. Jadi ada fungsi 8 masukan yang butuh paling sedikit 24 gerbang. Rumus $\frac{2^n}{2n}$ cuma menjamin 16.`, r`Try values, with logarithms. So some function of 8 inputs needs at least 24 gates. The formula $\frac{2^n}{2n}$ guarantees only 16.`], 0)),
  exam('st-x-pendek', 'st-pendek', 45, ['Kotak di peta Karnaugh', 'Boxes on a Karnaugh map'],
    [r`$f(a,b,c,d)$ bernilai 1 di baris 0, 2, 5, 7, 8, 10, 13, 14, 15 ($a$ bit tertinggi).`, r`$f(a,b,c,d)$ is 1 in rows 0, 2, 5, 7, 8, 10, 13, 14, 15 ($a$ is the highest bit).`], {},
    [r`Dua kotak berisi empat, dan baris 14 menempel ke keduanya.`, r`Two boxes of four, and row 14 touches both.`],
    part([r`Berapa prime implicant yang dipunyai $f$?`, r`How many prime implicants does $f$ have?`], '', 4, [r`$bd$ (5, 7, 13, 15), $\overline b\,\overline d$ (0, 2, 8, 10), $abc$ (14, 15), dan $ac\overline d$ (10, 14).`, r`$bd$ (5, 7, 13, 15), $\overline b\,\overline d$ (0, 2, 8, 10), $abc$ (14, 15) and $ac\overline d$ (10, 14).`], 0),
    part([r`Berapa suku di bentuk terpendek?`, r`How many terms in the shortest form?`], '', 3, [r`Dua kotak besar wajib, dan satu dari dua yang kecil untuk baris 14.`, r`The two large boxes are needed, and one of the two small ones for row 14.`], 0),
    part([r`Dan berapa suku supaya bebas kedipan untuk tiap pergantian satu masukan?`, r`And how many terms to be free of glitches for every change of one input?`], '', 4, [r`Pasangan 14-15 cuma ada di $abc$, dan 10-14 cuma di $ac\overline d$. Jadi semuanya.`, r`The pair 14-15 lies only in $abc$, and 10-14 only in $ac\overline d$. So all of them.`], 0),
    part([r`Berapa suku untuk XOR dari 12 masukan, sebagai OR dari hasil kali?`, r`How many terms does an XOR of 12 inputs take, as an OR of products?`], '', 2048, [r`$2^{11}$.`, r`$2^{11}$.`], 0),
    part([r`Fungsi dari 6 masukan bernilai 1 kalau banyaknya angka 1 adalah 2, 3, atau 4. Berapa prime implicantnya?`, r`A function of 6 inputs is 1 if the number of ones is 2, 3 or 4. How many prime implicants does it have?`], '', 90, [r`Dua huruf biasa dan dua huruf terbalik: $\frac{6!}{2!\,2!\,2!}$.`, r`Two plain letters and two inverted ones: $\frac{6!}{2!\,2!\,2!}$.`], 0),
    part([r`Dan paling sedikit berapa suku untuk menutup semua 20 baris yang berisi tepat tiga angka 1, kalau yang dipakai cuma prime itu?`, r`And at least how many terms cover all 20 rows with exactly three ones, using only those primes?`], '', 10, [r`Satu prime menyisakan dua masukan bebas, jadi menutup dua baris seperti itu: paling sedikit 10. Itu tercapai: pasangkan tiap himpunan tiga dengan yang berbeda di satu tukaran, misalnya di sepanjang urutan yang tiap langkahnya menukar satu anggota.`, r`A prime leaves two inputs free, so it covers two such rows: at least 10. That is reached: pair each set of three with one that differs by a swap, for instance along an ordering in which each step swaps one member.`], 0)),
  exam('st-x-setara', 'st-setara', 45, ['Sekecil mungkin', 'As small as possible'],
    [r`Semua mesin di sini tipe Moore: keluarannya bergantung pada state. Bilangan masuk bit tertinggi dulu.`, r`All machines here are of Moore type: the output depends on the state. Numbers come highest bit first.`], {},
    [r`Hitung apa yang harus diingat, bukan apa yang sudah lewat.`, r`Count what must be remembered, not what has gone by.`],
    part([r`State paling sedikit untuk kelipatan 112?`, r`The fewest states for multiples of 112?`], '', 11, [r`$112 = 2^4\cdot7$: $7 + 4$.`, r`$112 = 2^4\cdot7$: $7 + 4$.`], 0),
    part([r`Lampu menyala kalau 10110 baru saja lewat (boleh tumpang tindih). Berapa state?`, r`The lamp is on when 10110 has just gone by (overlaps allowed). How many states?`], '', 6, [r`Satu untuk tiap awalan: panjang 0 sampai 5.`, r`One for each prefix: lengths 0 to 5.`], 0),
    part([r`Lampu menyala kalau bit **keenam dari belakang** bernilai 1 (kalau belum ada, 0). Berapa state?`, r`The lamp is on if the **sixth bit from the end** is 1 (0 if there is none yet). How many states?`], '', 64, [r`Enam bit terakhir semuanya masih bisa jadi yang keenam nanti, jadi semuanya harus diingat: $2^6$.`, r`Each of the last six bits may still become the sixth later, so all must be remembered: $2^6$.`], 0),
    part([r`Lampu menyala kalau banyaknya angka 1 kelipatan 4 **dan** banyaknya angka 0 kelipatan 6. Berapa state?`, r`The lamp is on if the number of 1s is a multiple of 4 **and** the number of 0s a multiple of 6. How many states?`], '', 24, [r`Dua hitungan yang bebas: $4\cdot6$. Tiap pasangan butuh lanjutan yang berbeda untuk menyalakan lampu.`, r`Two independent counts: $4\cdot6$. Each pair needs a different continuation to light the lamp.`], 0),
    part([r`Dua mesin, 9 dan 11 state, dengan keluaran 0 atau 1. Paling panjang berapa deretan yang dibutuhkan untuk memperlihatkan bahwa keduanya berbeda?`, r`Two machines, of 9 and 11 states, with outputs 0 or 1. How long a sequence may be needed at most to show that they differ?`], '', 18, [r`Letakkan berdampingan: satu mesin dengan 20 state. Teorema Moore: $20 - 2$.`, r`Put them side by side: one machine of 20 states. Moore's theorem: $20 - 2$.`], 0),
    part([r`Sebuah state cuma tercapai sesudah 24 masukan benar berurutan, dan kesalahan mengembalikan ke awal. Masukan acak 1 bit per clock di 100 MHz. Rata-rata berapa lama?`, r`A state is reached only after 24 right inputs in a row, and a mistake goes back to the start. Random inputs of 1 bit per clock at 100 MHz. How long on average?`], 's', (2 ** 25 - 2) / 1e8, [r`$2^{25} - 2$ clock.`, r`$2^{25} - 2$ clocks.`])),
];

export const STRUCT_SYSTEM_EXAMS = [
  exam('st-x-jadwal', 'st-jadwal', 50, ['Empat tugas di satu mikrokontroler', 'Four tasks on one microcontroller'],
    [r`Motor $(1, 5)$, sensor $(2, 9)$, radio $(3, 14)$, layar $(4, 30)$: $(C, T)$ dalam ms. Yang lebih sering boleh menyela, kecuali disebut lain.`, r`Motor $(1, 5)$, sensor $(2, 9)$, radio $(3, 14)$, display $(4, 30)$: $(C, T)$ in ms. The more frequent may interrupt, unless stated otherwise.`], {},
    [r`Untuk "paling besar" dan "paling lambat", cukup lihat waktu di mana suatu tugas datang lagi.`, r`For "largest" and "slowest", it is enough to look at times when some task comes again.`],
    part([r`Bebannya, dalam persen?`, r`The load, in percent?`], '%', 100 * (1 / 5 + 2 / 9 + 3 / 14 + 4 / 30), [r`$\frac15 + \frac29 + \frac3{14} + \frac4{30}$. Batas Liu dan Layland untuk empat tugas 75.7%, jadi belum pasti.`, r`$\frac15 + \frac29 + \frac3{14} + \frac4{30}$. The Liu and Layland bound for four tasks is 75.7%, so nothing is decided yet.`]),
    part([r`Waktu tanggap terburuk radio, dalam ms?`, r`The worst response time of the radio, in ms?`], '', 7, [r`$3\to6\to7\to7$.`, r`$3\to6\to7\to7$.`], 0),
    part([r`Dan layar, dalam ms?`, r`And of the display, in ms?`], '', 14, [r`$4\to10\to13\to14\to14$. Di 14: motor 3 kali, sensor 2 kali, radio sekali: $4 + 3 + 4 + 3$.`, r`$4\to10\to13\to14\to14$. At 14: motor 3 times, sensor twice, radio once: $4 + 3 + 4 + 3$.`], 0),
    part([r`Paling besar berapa $C$ untuk layar, dalam ms?`, r`The largest possible $C$ for the display, in ms?`], '', 9, [r`$t - \lceil\frac t5\rceil - 2\lceil\frac t9\rceil - 3\lceil\frac t{14}\rceil$: 8 di 25, 9 di 27, 8 di 28, dan $30 - 6 - 8 - 9 = 7$ di 30.`, r`$t - \lceil\frac t5\rceil - 2\lceil\frac t9\rceil - 3\lceil\frac t{14}\rceil$: 8 at 25, 9 at 27, 8 at 28, and $30 - 6 - 8 - 9 = 7$ at 30.`], 0),
    part([r`Dengan EDF dan $C$ yang asli, berapa persen dari kecepatan clock sekarang yang cukup? Bulatkan ke atas ke persen penuh.`, r`With EDF and the original $C$, what percentage of the present clock speed is enough? Round up to a full percent.`], '', 77, [r`Bebannya 76.98%.`, r`The load is 76.98%.`], 0),
    part([r`Kalau nggak boleh menyela, waktu tanggap terburuk motor, dalam ms?`, r`Without interrupting, the worst response time of the motor, in ms?`], '', 5, [r`Layar baru mulai: $4 + 1$. Pas di tenggatnya.`, r`The display has just started: $4 + 1$. Exactly at its deadline.`], 0),
    part([r`Beban 30% dan 25%. Menurut batas hiperbolik, berapa persen paling besar untuk tugas ketiga?`, r`Loads of 30% and 25%. By the hyperbolic bound, the largest percentage for a third task?`], '%', 100 * (2 / (1.3 * 1.25) - 1), [r`$\frac2{1.3\cdot1.25} - 1$. Liu dan Layland cuma memberi 23.0%.`, r`$\frac2{1.3\cdot1.25} - 1$. Liu and Layland give only 23.0%.`])),
  exam('st-x-semafor', 'st-semafor', 45, ['Siapa memegang apa', 'Who holds what'],
    [r`Semaphore dan urutannya seperti di materi.`, r`Semaphores and their order are as in the lesson.`], {},
    [r`Untuk buffer: $free + items + p + c = n$.`, r`For the buffer: $free + items + p + c = n$.`],
    part([r`$s_0 = 4$. Sudah 31 P yang selesai dan 29 V. Berapa nilainya?`, r`$s_0 = 4$. So far 31 Ps have finished and 29 Vs were called. What is its value?`], '', 2, [r`$4 + 29 - 31$.`, r`$4 + 29 - 31$.`], 0),
    part([r`Buffer 16 tempat, $free = 3$, tiga produsen dan dua konsumen di tengah. Berapa $items$?`, r`A buffer of 16 slots, $free = 3$, three producers and two consumers in the middle. What is $items$?`], '', 8, [r`$16 - 3 - 5$.`, r`$16 - 3 - 5$.`], 0),
    part([r`Pada saat itu, paling banyak berapa barang di dalam buffer?`, r`At that moment, at most how many items are in the buffer?`], '', 13, [r`Ketiga produsen sudah menaruh, kedua konsumen belum mengambil: $8 + 3 + 2$.`, r`All three producers have put theirs, neither consumer has taken: $8 + 3 + 2$.`], 0),
    part([r`Program butuh paling banyak 2, 3, 5, 7, dan 7 blok. Berapa blok supaya macet mustahil?`, r`Programs need at most 2, 3, 5, 7 and 7 blocks. How many blocks make deadlock impossible?`], '', 20, [r`$1 + 2 + 4 + 6 + 6 + 1$.`, r`$1 + 2 + 4 + 6 + 6 + 1$.`], 0),
    part([r`Berapa urutan jalan yang berbeda untuk dua utas dengan masing-masing 8 langkah, tanpa menunggu?`, r`How many different interleavings do two threads of 8 steps each have, without waiting?`], '', 12870, [r`$\binom{16}8$.`, r`$\binom{16}8$.`], 0),
    part([r`Keadaan yang sah untuk 8 filsuf?`, r`The number of legal states for 8 philosophers?`], '', 14159, [r`$x_7 = 3\cdot1298 + 393 = 4287$, $x_8 = 3\cdot4287 + 1298$.`, r`$x_7 = 3\cdot1298 + 393 = 4287$, $x_8 = 3\cdot4287 + 1298$.`], 0),
    part([r`Produsen dan konsumen sama cepat, dengan waktu acak eksponensial. Berapa tempat supaya konsumennya sibuk paling sedikit 95%?`, r`The producer and the consumer are equally fast, with random exponential times. How many slots keep the consumer busy at least 95% of the time?`], '', 19, [r`Dengan $n$ tempat ada $n+1$ keadaan yang sama mungkinnya, dan cuma yang kosong yang menganggur: $\frac n{n+1}\ge0.95$.`, r`With $n$ slots there are $n+1$ equally likely states, and only the empty one is idle: $\frac n{n+1}\ge0.95$.`], 0)),
  exam('st-x-paralel', 'st-paralel', 45, ['Banyak tangan', 'Many hands'],
    [r`Satu operasi atau satu putaran pembanding butuh satu langkah.`, r`One operation or one round of comparators takes one step.`], {},
    [r`Pakai $\frac np - 1 + \log_2p$ untuk menjumlah.`, r`Use $\frac np - 1 + \log_2p$ for adding.`],
    part([r`Berapa langkah untuk menjumlah 8192 bilangan dengan 128 prosesor?`, r`How many steps to add 8192 numbers with 128 processors?`], '', 70, [r`$63 + 7$.`, r`$63 + 7$.`], 0),
    part([r`Dan efisiensinya, dalam persen?`, r`And the efficiency, in percent?`], '%', (100 * 8191) / 70 / 128, [r`$\frac{8191}{70\cdot128}$.`, r`$\frac{8191}{70\cdot128}$.`]),
    part([r`Berapa pembanding di jaringan Batcher untuk 128 kabel?`, r`How many comparators does Batcher's network for 128 wires have?`], '', 1471, [r`$(49 - 7 + 4)\cdot2^5 - 1$.`, r`$(49 - 7 + 4)\cdot2^5 - 1$.`], 0),
    part([r`Dan berapa putaran?`, r`And how many rounds?`], '', 28, [r`$\frac{7\cdot8}2$.`, r`$\frac{7\cdot8}2$.`], 0),
    part([r`Paling sedikit berapa pembanding untuk jaringan 12 kabel mana pun, menurut hitungan $2^c\ge n!$?`, r`At least how many comparators must any network of 12 wires have, by the count $2^c\ge n!$?`], '', 29, [r`$\log_2 479\,001\,600 = 28.8$.`, r`$\log_2 479\,001\,600 = 28.8$.`], 0),
    part([r`Kalau cuma kabel bertetangga yang boleh dibandingkan, berapa untuk 12 kabel?`, r`If only neighbouring wires may be compared, how many for 12 wires?`], '', 66, [r`$\frac{12\cdot11}2$, dan bubble sort mencapainya.`, r`$\frac{12\cdot11}2$, and bubble sort reaches it.`], 0),
    part([r`$W = 10^6$, $L = 400$. Jadwal serakah mana pun dengan 256 prosesor paling lama berapa langkah?`, r`$W = 10^6$, $L = 400$. At most how many steps does any greedy schedule on 256 processors take?`], '', 1e6 / 256 + (255 / 256) * 400, [r`$\frac Wp + \left(1-\frac1p\right)L$.`, r`$\frac Wp + \left(1-\frac1p\right)L$.`])),
];

export const STRUCT_OLYMPIAD_EXAMS = [
  exam('st-x-ambang', 'st-lengkap', 75, ['Pohon gerbang ambang', 'A tree of threshold gates'],
    [r`Sebuah rangkaian berbentuk pohon. Di ujung cabang-cabangnya ada **sumber**, yang nilainya 0 atau 1. Titik lainnya adalah **gerbang ambang**. Akar pohon adalah gerbang yang terakhir, dan keluarannya adalah keluaran rangkaian.

Gerbang ambang dengan $c$ masukan punya sebuah **parameter** $p$, bilangan bulat dari 1 sampai $c$. Keluarannya 1 kalau paling sedikit $p$ dari masukannya bernilai 1, dan 0 kalau tidak. Jadi $p=1$ membuatnya OR, dan $p=c$ membuatnya AND.

Nilai semua sumber diketahui, tetapi parameternya belum dipilih. Yang dihitung: **berapa banyak cara** memilih parameter semua gerbang supaya keluaran akarnya 1? Di soal aslinya pohonnya berisi sampai 100 000 gerbang. Berkali-kali nilai sekelompok sumber dibalik, dan jawaban yang baru harus segera diberikan.

Pohon untuk bagian (a) sampai (d):

| Gerbang | Masukan |
| akar | $G_1$, $G_2$, dan sumber $a$ |
| $G_1$ | sumber $b_1,b_2,b_3,b_4$ |
| $G_2$ | $G_3$, dan sumber $e_1,e_2$ |
| $G_3$ | sumber $h_1,h_2$ |`, r`A circuit has the shape of a tree. At the ends of its branches are **sources**, whose value is 0 or 1. The other points are **threshold gates**. The root of the tree is the last gate, and its output is the output of the circuit.

A threshold gate with $c$ inputs has a **parameter** $p$, a whole number from 1 to $c$. Its output is 1 if at least $p$ of its inputs are 1, and 0 otherwise. So $p=1$ makes it an OR, and $p=c$ makes it an AND.

The values of all sources are known, but the parameters have not been chosen yet. What we count is this: in **how many ways** can the parameters of all gates be chosen so that the output of the root is 1? In the original problem the tree has up to 100,000 gates. Again and again the values of a group of sources are flipped, and the new answer must be given at once.

The tree for parts (a) to (d):

| Gate | Inputs |
| root | $G_1$, $G_2$ and the source $a$ |
| $G_1$ | the sources $b_1,b_2,b_3,b_4$ |
| $G_2$ | $G_3$ and the sources $e_1,e_2$ |
| $G_3$ | the sources $h_1,h_2$ |`],
    src('IOI 2022, Digital Circuit (ditulis ulang; pohon dan pertanyaannya dari kami)', 'https://www2.ioi-jp.org/ioi/2022/tasks/day2/circuit-en.pdf'),
    [r`Pilih setiap $p$ secara acak dan merata. Kalau $k$ dari $c$ masukan bernilai 1, keluaran gerbang itu 1 dengan peluang $\frac kc$. Peluang ini linear terhadap $k$, jadi sumbangan setiap sumber bisa dijumlahkan.`, r`Choose every $p$ uniformly at random. If $k$ of the $c$ inputs are 1, the output of the gate is 1 with probability $\frac kc$. This probability is linear in $k$, so the contributions of the sources can be added.`],
    part([r`Berapa cara memilih semua parameter seluruhnya?`, r`How many ways are there in all to choose all parameters?`], '', 72, [r`Akar punya 3 masukan, jadi 3 pilihan. $G_1$ punya 4, $G_2$ punya 3, dan $G_3$ punya 2. Pilihannya bebas satu sama lain: $3\cdot4\cdot3\cdot2=72$.`, r`The root has 3 inputs, so 3 choices. $G_1$ has 4, $G_2$ has 3 and $G_3$ has 2. The choices are independent of each other: $3\cdot4\cdot3\cdot2=72$.`], 0),
    part([r`Hanya sumber $a$ yang bernilai 1. Berapa cara yang membuat keluaran akar 1?`, r`Only the source $a$ is 1. How many ways make the output of the root 1?`], '', 24, [r`$G_1$, $G_3$, dan $G_2$ tidak punya masukan yang bernilai 1, jadi keluarannya 0 untuk parameter apa pun. Akar melihat tepat satu masukan yang 1, jadi parameternya harus 1. Itu sepertiga dari semua cara: $\frac{72}3=24$.`, r`$G_1$, $G_3$ and $G_2$ have no input that is 1, so their outputs are 0 for any parameters. The root sees exactly one input at 1, so its parameter must be 1. That is a third of all ways: $\frac{72}3=24$.`], 0),
    part([r`Sekarang $b_1=b_2=b_4=1$, $e_1=1$, dan $h_1=1$. Sumber lainnya 0, juga $a$. Berapa cara?`, r`Now $b_1=b_2=b_4=1$, $e_1=1$ and $h_1=1$. The other sources are 0, including $a$. How many ways?`], '', 30, [r`**Aturan umumnya.** Misalkan masukan ke-$i$ sebuah gerbang bernilai 1 dengan peluang $q_i$. Rata-rata banyaknya masukan yang 1 adalah $\sum q_i$, dan keluarannya 1 dengan peluang $\frac1c\sum q_i$. Terapkan ini dari ujung sampai ke akar. Jadi setiap sumber yang bernilai 1 menyumbang hasil kali $\frac1c$ dari semua gerbang di jalannya ke akar, dan sumbangan itu dijumlahkan.

**Sumbangannya, dikali 72 cara.**

| Sumber | Peluang | Cara |
| setiap $b$ | $\frac14\cdot\frac13$ | 6 |
| setiap $e$ | $\frac13\cdot\frac13$ | 8 |
| setiap $h$ | $\frac12\cdot\frac13\cdot\frac13$ | 4 |

Jadi $3\cdot6+8+4=30$.`, r`**The general rule.** Let input number $i$ of a gate be 1 with probability $q_i$. The average number of inputs at 1 is $\sum q_i$, and the output is 1 with probability $\frac1c\sum q_i$. Apply this from the ends to the root. So every source at 1 contributes the product of $\frac1c$ over all gates on its way to the root, and these contributions add up.

**The contributions, times 72 ways.**

| Source | Probability | Ways |
| each $b$ | $\frac14\cdot\frac13$ | 6 |
| each $e$ | $\frac13\cdot\frac13$ | 8 |
| each $h$ | $\frac12\cdot\frac13\cdot\frac13$ | 4 |

So $3\cdot6+8+4=30$.`], 0),
    part([r`Lanjut dari (c): nilai semua sumber $b$ dibalik. Berapa cara sekarang?`, r`Continue from (c): the values of all sources $b$ are flipped. How many ways are there now?`], '', 18, [r`Tiga sumber yang 1 menjadi 0, dan $b_3$ menjadi 1. Jadi sumbangan kelompok $b$ turun dari 18 menjadi 6, dan jumlahnya $6+8+4=18$.

Itu juga cara menyelesaikan soal aslinya. Sumbangan setiap sumber dihitung satu kali saja. Membalik sekelompok sumber yang berurutan berarti menukar jumlah sumbangan yang menyala dengan yang mati, dan sebuah pohon segmen melakukannya dalam sekitar $\log_2$ langkah.`, r`Three sources at 1 become 0, and $b_3$ becomes 1. So the contribution of the group $b$ falls from 18 to 6, and the sum is $6+8+4=18$.

This is also how the original problem is solved. The contribution of every source is computed only once. Flipping a group of consecutive sources means exchanging the sum of the contributions that are on with the sum of those that are off, and a segment tree does this in about $\log_2$ steps.`], 0),
    part([r`Pohon lain: pohon biner penuh dengan 32 sumber dan 31 gerbang yang masing-masing punya 2 masukan. Tepat 12 sumber bernilai 1. Berapa cara yang membuat akarnya 1?`, r`Another tree: a full binary tree with 32 sources and 31 gates of 2 inputs each. Exactly 12 sources are 1. How many ways make its root 1?`], '', 805306368, [r`Ada $2^{31}$ cara seluruhnya. Setiap sumber ada di bawah 5 gerbang, jadi sumbangannya $\left(\frac12\right)^5=\frac1{32}$. Maka banyaknya

$$12\cdot\frac{2^{31}}{32}=12\cdot2^{26}=805\,306\,368$$

Tidak penting sumber mana yang bernilai 1, sebab semuanya ada di kedalaman yang sama.`, r`There are $2^{31}$ ways in all. Every source lies below 5 gates, so its contribution is $\left(\frac12\right)^5=\frac1{32}$. Hence the number is

$$12\cdot\frac{2^{31}}{32}=12\cdot2^{26}=805{,}306{,}368$$

It does not matter which sources are 1, because all of them are at the same depth.`], 0),
    part([r`Sebuah akar punya 5 masukan: satu sumber yang bernilai 1, dan empat gerbang yang masing-masing punya 3 sumber. Di keempat gerbang itu berturut-turut 0, 1, 2, dan 3 sumber bernilai 1. Berapa persen dari semua cara membuat akarnya 1?`, r`A root has 5 inputs: one source that is 1, and four gates with 3 sources each. In these four gates 0, 1, 2 and 3 sources are 1, in that order. What percentage of all ways makes the root 1?`], '%', 60, [r`Keempat gerbang memberi 1 dengan peluang $0,\frac13,\frac23,1$, dan sumbernya dengan peluang 1. Jadi

$$\frac15\left(1+0+\frac13+\frac23+1\right)=\frac35=60\%$$`, r`The four gates give 1 with the probabilities $0,\frac13,\frac23,1$, and the source with probability 1. So

$$\frac15\left(1+0+\frac13+\frac23+1\right)=\frac35=60\%$$`])),
  exam('st-x-geser', 'st-paralel', 75, ['Mengurutkan di dalam satu register', 'Sorting inside one register'],
    [r`Seratus bilangan 10 bit disimpan berdampingan di satu register yang sangat lebar, 2000 bit. Setiap bilangan mendapat **kolom** sebesar 11 bit: bit ke-0 sampai ke-9 berisi bilangannya, dan bit ke-10 selalu 0. Bit tambahan itu akan dipakai untuk membandingkan.

Prosesornya hanya punya instruksi geser, AND, OR, XOR, NOT, dan tambah. Setiap instruksi bekerja pada seluruh register. Tidak ada percabangan, jadi program tidak bisa bertanya "yang mana yang lebih besar?" lalu memilih jalan. Pilihannya harus dihitung sebagai bilangan.

Ada dua tugas: mencari bilangan yang terkecil, dan mengurutkan semuanya. Banyaknya instruksi harus sekecil mungkin. Karena satu instruksi mengolah semua kolom sekaligus, yang menentukan adalah banyaknya **putaran**: di setiap putaran banyak pasangan dibandingkan bersamaan.

Tanda $\oplus$ berarti XOR, dan $\wedge$ berarti AND bit demi bit.`, r`A hundred 10-bit numbers are stored side by side in one very wide register of 2000 bits. Every number gets a **field** of 11 bits: bits 0 to 9 hold the number, and bit 10 is always 0. This extra bit will be used for comparing.

The processor has only the instructions shift, AND, OR, XOR, NOT and add. Every instruction works on the whole register. There are no branches, so a program cannot ask "which is larger?" and then choose a way. The choice must be computed as a number.

There are two tasks: find the smallest number, and sort them all. The number of instructions should be as small as possible. Since one instruction handles all fields at once, what counts is the number of **rounds**: in every round many pairs are compared at the same time.

The sign $\oplus$ means XOR, and $\wedge$ means AND bit by bit.`],
    src('IOI 2021, Bit Shift Registers (ditulis ulang; pertanyaannya dari kami)', 'https://dmoj.ca/problem/ioi21p6'),
    [r`Hitung $x+(2^{10}-1-y)$. Kapan bit ke-10 dari hasilnya menyala? Bilangan $2^{10}-1-y$ didapat dari $y$ dengan membalik kesepuluh bitnya.`, r`Compute $x+(2^{10}-1-y)$. When is bit 10 of the result on? The number $2^{10}-1-y$ is obtained from $y$ by inverting its ten bits.`],
    part([r`Berapa bit yang dipakai oleh semua kolom bersama-sama?`, r`How many bits do all fields take together?`], '', 1100, [r`$100\cdot11=1100$ bit, jadi muat di 2000 bit. Bit tambahan di setiap kolom menampung carry, supaya penjumlahan di satu kolom tidak mengganggu kolom di sebelahnya.`, r`$100\cdot11=1100$ bits, so they fit into 2000. The extra bit of every field catches the carry, so that the addition in one field does not disturb the next.`], 0),
    part([r`Di sebuah kolom $x=700$ dan $y=345$. Berapa $x+(1023-y)$?`, r`In one field $x=700$ and $y=345$. What is $x+(1023-y)$?`], '', 1378, [r`$700+678=1378$. Itu paling sedikit 1024, jadi bit ke-10 menyala. Umumnya $x+1023-y\ge1024$ tepat kalau $x>y$. Jadi satu NOT dan satu tambah membandingkan semua kolom sekaligus, tanpa instruksi kurang.`, r`$700+678=1378$. This is at least 1024, so bit 10 is on. In general $x+1023-y\ge1024$ exactly when $x>y$. So one NOT and one add compare all fields at once, without a subtract instruction.`], 0),
    part([r`Bit ke-10 itu diambil sendiri sebagai penanda $h$, yang nilainya 1024 atau 0. Lalu dihitung topeng $t=h-\frac h{2^{10}}$. Berapa $t$ kalau penandanya menyala? Bagaimana topeng itu dipakai untuk memilih yang lebih kecil?`, r`That bit 10 is taken out on its own as a flag $h$, whose value is 1024 or 0. Then a mask $t=h-\frac h{2^{10}}$ is computed. What is $t$ if the flag is on? How is the mask used to choose the smaller number?`], '', 1023, [r`$1024-1=1023$: sepuluh angka 1. Kalau penandanya mati, $t=0$.

Pilihannya dihitung dengan

$$\min(x,y)=x\oplus\left((x\oplus y)\wedge t\right)$$

Kalau $t$ berisi angka 1 semua, artinya $x>y$, hasilnya $x\oplus x\oplus y=y$. Kalau $t=0$ hasilnya $x$. Yang lebih besar didapat dengan cara yang sama, mulai dari $y$.`, r`$1024-1=1023$: ten ones. If the flag is off, $t=0$.

The choice is computed with

$$\min(x,y)=x\oplus\left((x\oplus y)\wedge t\right)$$

If $t$ is all ones, meaning $x>y$, the result is $x\oplus x\oplus y=y$. If $t=0$ the result is $x$. The larger number is obtained in the same way, starting from $y$.`], 0),
    part([r`Berapa putaran untuk mencari yang terkecil, kalau di setiap putaran separuh dari bilangan yang tersisa dibandingkan dengan separuh yang lain?`, r`How many rounds does it take to find the smallest number if in every round half of the remaining numbers are compared with the other half?`], '', 7, [r`Banyaknya bilangan yang tersisa dibagi dua setiap putaran: $\lceil\log_2100\rceil=7$. Lebih cepat tidak mungkin dengan perbandingan berpasangan. Setelah $k$ putaran sebuah hasil bergantung pada paling banyak $2^k$ bilangan, dan yang terkecil bergantung pada keseratusnya.`, r`The number of remaining numbers is halved in every round: $\lceil\log_2100\rceil=7$. It cannot be done faster with comparisons in pairs. After $k$ rounds a result depends on at most $2^k$ numbers, and the smallest depends on all hundred.`], 0),
    part([r`Untuk mengurutkan, putaran ganjil membandingkan tetangga $(0,1),(2,3),\dots$ dan putaran genap $(1,2),(3,4),\dots$. Setiap pasangan yang salah urutan ditukar. Berapa putaran yang pasti cukup untuk 100 bilangan?`, r`To sort, odd rounds compare the neighbours $(0,1),(2,3),\dots$ and even rounds $(1,2),(3,4),\dots$. Every pair in the wrong order is swapped. How many rounds are surely enough for 100 numbers?`], '', 100, [r`Untuk $n$ bilangan $n$ putaran selalu cukup, jadi 100. Kira-kira sebanyak itu juga perlu. Bilangan terkecil yang mulai di ujung yang salah harus berpindah 99 tempat, dan setiap putaran memindahkannya paling banyak satu tempat.`, r`For $n$ numbers $n$ rounds are always enough, so 100. About as many are also necessary. A smallest number that starts at the wrong end must move 99 places, and every round moves it by at most one place.`], 0),
    part([r`**Jaringan Batcher** mengurutkan $2^m$ kolom dalam $\frac{m(m+1)}2$ putaran, juga dengan membandingkan pasangan yang berjauhan. Tambahkan 28 kolom berisi bilangan terbesar, supaya ada 128 kolom. Berapa putaran sekarang?`, r`**Batcher's network** sorts $2^m$ fields in $\frac{m(m+1)}2$ rounds, by also comparing pairs that are far apart. Add 28 fields that hold the largest number, so that there are 128 fields. How many rounds are there now?`], '', 28, [r`$128=2^7$, jadi $\frac{7\cdot8}2=28$ putaran. Bilangan tambahan berkumpul di ujung atas dan tidak mengganggu.

Setiap putarannya lebih mahal, sebab jarak pasangannya berbeda-beda dan memerlukan geseran dan topeng tersendiri. Tetapi 28 putaran tetap lebih murah daripada 100.`, r`$128=2^7$, so $\frac{7\cdot8}2=28$ rounds. The added numbers collect at the upper end and do no harm.

Every round costs more, because the distances of the pairs vary and need their own shifts and masks. But 28 rounds are still cheaper than 100.`], 0)),
  exam('st-x-dua-titik', 'st-pendek', 75, ['Dua titik hitam', 'Two black pixels'],
    [r`Sebuah gambar punya $H$ baris dan $W$ kolom. Tepat dua pikselnya hitam (1), dan semua yang lain putih (0). **Jarak Manhattan** kedua piksel hitam itu adalah selisih barisnya ditambah selisih kolomnya.

Kita merancang rangkaian yang masukannya semua piksel, dan yang keluarannya 1 tepat kalau jarak itu sama dengan bilangan $K$ yang diberikan. Gerbangnya AND, OR, dan XOR dengan masukan sebanyak apa pun, dan NOT dengan satu masukan. XOR memberi 1 kalau banyaknya masukan yang 1 ganjil. Di soal aslinya gambarnya sampai $200\times200$ dan gerbangnya paling banyak 10 000.

Sebuah **diagonal** adalah semua piksel dengan $r+c$ yang sama, atau semua piksel dengan $r-c$ yang sama. Di sini $r$ nomor baris dan $c$ nomor kolom. Jadi ada dua arah diagonal.`, r`A picture has $H$ rows and $W$ columns. Exactly two of its pixels are black (1), and all others are white (0). The **Manhattan distance** of the two black pixels is the difference of their rows plus the difference of their columns.

We design a circuit whose inputs are all the pixels, and whose output is 1 exactly when this distance equals a given number $K$. The gates are AND, OR and XOR with any number of inputs, and NOT with one input. XOR gives 1 if the number of inputs that are 1 is odd. In the original problem the picture is up to $200\times200$ and there may be at most 10,000 gates.

A **diagonal** is the set of all pixels with the same $r+c$, or of all pixels with the same $r-c$. Here $r$ is the number of the row and $c$ that of the column. So there are two directions of diagonals.`],
    src('IOI 2019, Vision Program (ditulis ulang; pertanyaannya dari kami)', 'https://dmoj.ca/problem/ioi19p5'),
    [r`Jarak Manhattan sama dengan yang terbesar dari selisih $r+c$ dan selisih $r-c$. Jadi "jarak paling banyak $K$" terpisah menjadi dua pertanyaan, satu untuk setiap arah diagonal.`, r`The Manhattan distance equals the larger of the difference in $r+c$ and the difference in $r-c$. So "distance at most $K$" splits into two questions, one for each direction of diagonals.`],
    part([r`Cara yang kasar memakai satu AND untuk setiap pasangan piksel yang jaraknya $K$. Berapa AND untuk gambar $8\times8$ dan $K=3$?`, r`The crude way uses one AND for every pair of pixels at distance $K$. How many ANDs are needed for an $8\times8$ picture and $K=3$?`], '', 248, [r`**Selisih (0, 3) dan (3, 0).** Setiap baris punya $8-3=5$ pasangan, jadi $8\cdot5=40$ untuk setiap arah: 80.

**Selisih (1, 2) dan (2, 1).** Kotak $2\times3$ punya $7\cdot6=42$ letak, dan setiap kotak berisi dua pasangan: 84 untuk setiap arah, jadi 168.

Jumlahnya 248.`, r`**Differences (0, 3) and (3, 0).** Every row has $8-3=5$ pairs, so $8\cdot5=40$ for each direction: 80.

**Differences (1, 2) and (2, 1).** A $2\times3$ box has $7\cdot6=42$ positions, and every box holds two pairs: 84 for each direction, so 168.

The sum is 248.`], 0),
    part([r`Dua piksel hitam dipilih acak di gambar $8\times8$ itu. Berapa persen peluang jaraknya 3?`, r`Two black pixels are chosen at random in that $8\times8$ picture. What is the probability, in percent, that their distance is 3?`], '%', (100 * 248) / 2016, [r`Ada $\binom{64}2=\frac{64\cdot63}2=2016$ pasangan piksel, dan 248 di antaranya berjarak 3. Peluangnya $\frac{248}{2016}=12.3\%$.`, r`There are $\binom{64}2=\frac{64\cdot63}2=2016$ pairs of pixels, and 248 of them are at distance 3. The probability is $\frac{248}{2016}=12.3\%$.`]),
    part([r`Sekarang gambarnya $200\times200$. Berapa diagonal, dengan kedua arah dijumlahkan?`, r`Now the picture is $200\times200$. How many diagonals are there, with both directions added?`], '', 798, [r`$r+c$ bernilai 0 sampai 398, jadi 399 diagonal. $r-c$ bernilai $-199$ sampai 199, juga 399. Jumlahnya $2(H+W-1)=798$. Satu OR untuk setiap diagonal memberi tahu apakah ada piksel hitam di sana.`, r`$r+c$ takes the values 0 to 398, so 399 diagonals. $r-c$ takes the values $-199$ to 199, also 399. The sum is $2(H+W-1)=798$. One OR for every diagonal tells whether there is a black pixel on it.`], 0),
    part([r`Sebuah **jendela** berisi $K+1$ diagonal yang berurutan. Pertanyaan "apakah kedua piksel ada di dalam satu jendela" harus diperiksa untuk setiap letak jendelanya. Berapa letak untuk satu arah dan $K=50$?`, r`A **window** consists of $K+1$ consecutive diagonals. The question "are both pixels inside one window" must be checked for every position of the window. How many positions are there for one direction and $K=50$?`], '', 349, [r`Jendela berisi 51 dari 399 diagonal. Diagonal pertamanya bisa nomor 0 sampai $399-51=348$, jadi ada 349 letak.`, r`The window holds 51 of the 399 diagonals. Its first diagonal can be number 0 to $399-51=348$, so there are 349 positions.`], 0),
    part([r`Di sebuah jendela ada tepat dua piksel hitam, di dua diagonal yang berbeda. OR setiap diagonal sudah dihitung. Berapa keluaran XOR dari semua OR itu?`, r`A window contains exactly two black pixels, on two different diagonals. The OR of every diagonal has already been computed. What does the XOR of all these ORs give?`], '', 0, [r`Tepat dua OR bernilai 1, dan dua itu genap, jadi XOR-nya 0. OR dari semuanya 1. Jadi "OR 1 dan XOR 0" berarti kedua piksel ada di dalam jendela.

Ada satu perkecualian. Kalau kedua piksel ada di diagonal yang **sama**, hanya satu OR yang 1, dan XOR-nya juga 1. Keadaan itu harus diperiksa tersendiri. Cara yang lebih rapi: hitung XOR langsung dari piksel setiap diagonal, bukan dari OR-nya.`, r`Exactly two ORs are 1, and two is even, so the XOR is 0. The OR of all of them is 1. So "OR 1 and XOR 0" means that both pixels are inside the window.

There is one exception. If both pixels are on the **same** diagonal, only one OR is 1, and the XOR is 1 too. That case needs a check of its own. A neater way is to compute the XOR directly from the pixels of every diagonal, not from its OR.`], 0),
    part([r`Jarak tepat $K$ berarti "paling banyak $K$" dan bukan "paling banyak $K-1$". Berapa jendela yang diperiksa seluruhnya, untuk kedua arah dan kedua pertanyaan, dengan $K=50$?`, r`A distance of exactly $K$ means "at most $K$" and not "at most $K-1$". How many windows are examined in all, for both directions and both questions, with $K=50$?`], '', 1398, [r`Untuk $K=50$ ada 349 letak per arah. Untuk $K-1=49$ jendelanya satu diagonal lebih kecil, jadi ada 350. Seluruhnya $2(349+350)=1398$.

Setiap jendela memerlukan beberapa gerbang, jadi rangkaiannya berisi beberapa ribu gerbang. Cara di (a) akan memerlukan hampir empat juta.`, r`For $K=50$ there are 349 positions per direction. For $K-1=49$ the window is one diagonal smaller, so there are 350. In all $2(349+350)=1398$.

Every window needs a few gates, so the circuit has a few thousand gates. The way of (a) would need almost four million.`], 0)),
  exam('st-x-pesan', 'st-setara', 90, ['Lima belas kabel yang berbohong', 'Fifteen lying wires'],
    [r`Aisha ingin mengirim sebuah pesan kepada Basma. Pesannya berupa $S$ bit. Ia mengirim **paket**, satu demi satu. Setiap paket berisi 31 bit, di posisi 0 sampai 30.

Di tengah jalan ada lawan yang bernama Cleopatra. Cleopatra menguasai 15 dari 31 posisi itu. Di setiap paket ia boleh mengubah bit di posisi yang ia kuasai semaunya, atau membiarkannya. Posisi yang dikuasainya **tetap sama** untuk semua paket. Ke-16 posisi lainnya selalu sampai dengan benar, dan kita sebut **jujur**.

Aisha tahu posisi mana yang dikuasai Cleopatra. Basma **tidak tahu**. Basma hanya tahu bahwa ada 15 posisi seperti itu. Aisha dan Basma boleh menyepakati sebuah cara sebelumnya, dan Cleopatra mengetahui cara itu.

Setelah menerima semua paket, Basma harus bisa menulis pesan yang benar dengan pasti, apa pun yang dilakukan Cleopatra. Berapa paket yang diperlukan? Di soal aslinya $S$ paling besar 1024, dan nilai penuh diberikan kalau paketnya paling banyak 66.`, r`Aisha wants to send a message to Basma. The message consists of $S$ bits. She sends **packets**, one after another. Every packet holds 31 bits, in the positions 0 to 30.

On the way there is an opponent named Cleopatra. Cleopatra controls 15 of the 31 positions. In every packet she may change the bits in the positions she controls as she likes, or leave them alone. The positions she controls are **the same** for all packets. The other 16 positions always arrive correctly, and we call them **honest**.

Aisha knows which positions Cleopatra controls. Basma does **not**. Basma knows only that there are 15 such positions. Aisha and Basma may agree on a method beforehand, and Cleopatra knows this method.

After receiving all packets Basma must be able to write down the correct message with certainty, whatever Cleopatra does. How many packets are needed? In the original problem $S$ is at most 1024, and full marks are given for at most 66 packets.`],
    src('IOI 2024, Message (ditulis ulang; pertanyaan (a) sampai (g) dari kami)', 'https://ioinformatics.org/files/ioi2024problem2.pdf'),
    [r`Ada 16 posisi yang jujur, satu lebih banyak daripada yang dikuasai lawan. Biarkan setiap posisi jujur memberi tahu di mana posisi jujur berikutnya, secara melingkar. Lingkaran seperti itu tidak bisa dipalsukan.`, r`There are 16 honest positions, one more than those of the opponent. Let every honest position tell where the next honest position is, around a circle. Such a circle cannot be forged.`],
    part([r`Cara yang paling sederhana: setiap paket membawa satu bit pesan, yang diulang di semua 31 posisi. Basma mengambil nilai yang paling banyak muncul. Berapa paket untuk 1024 bit?`, r`The simplest method: every packet carries one bit of the message, repeated in all 31 positions. Basma takes the value that appears most often. How many packets does this need for 1024 bits?`], '', 1024, [r`Paling sedikit 16 posisi membawa nilai yang benar, dan paling banyak 15 yang salah. Jadi yang terbanyak selalu benar. Setiap paket menyampaikan satu bit, maka diperlukan 1024 paket. Itu benar, tetapi sangat boros.`, r`At least 16 positions carry the correct value, and at most 15 a wrong one. So the majority is always right. Every packet delivers one bit, so 1024 packets are needed. This is correct but very wasteful.`], 0),
    part([r`Andaikan Basma **tahu** posisi mana yang jujur. Berapa paket yang cukup untuk 1024 bit?`, r`Suppose Basma **knew** which positions are honest. How many packets would be enough for 1024 bits?`], '', 64, [r`Setiap paket membawa 16 bit yang bisa dipercaya, jadi $\frac{1024}{16}=64$ paket. Itu juga batas bawah: Cleopatra bisa mengisi posisinya dengan 0 terus, dan posisi itu tidak menyampaikan apa pun.`, r`Every packet carries 16 bits that can be trusted, so $\frac{1024}{16}=64$ packets. This is also a lower bound: Cleopatra can always fill her positions with 0, and then these positions deliver nothing.`], 0),
    part([r`Gabungkan keduanya. Pertama Aisha mengirim daftar posisi yang jujur, satu bit untuk setiap posisi, dengan cara (a). Lalu ia mengirim pesannya dengan cara (b). Berapa paket seluruhnya?`, r`Combine the two. First Aisha sends the list of honest positions, one bit for each position, by the method of (a). Then she sends the message by the method of (b). How many packets in all?`], '', 95, [r`Daftarnya 31 bit, jadi 31 paket. Pesannya 64 paket. Seluruhnya 95. Yang mahal di sini adalah daftarnya.`, r`The list has 31 bits, so 31 packets. The message takes 64 packets. In all 95. What is expensive here is the list.`], 0),
    part([r`Paling sedikit berapa bit yang diperlukan untuk menyebut satu dari semua daftar yang mungkin?`, r`At least how many bits are needed to name one of all possible lists?`], '', 29, [r`Ada $\binom{31}{15}=300\,540\,195$ cara memilih 15 posisi dari 31. Logaritma basis duanya 28.2, jadi diperlukan 29 bit. Dengan cara (a) itu tetap 29 paket. Kita harus mengirim daftarnya lewat bit yang jujur, 16 bit per paket, walaupun Basma belum tahu yang mana.`, r`There are $\binom{31}{15}=300{,}540{,}195$ ways to choose 15 positions out of 31. The base-two logarithm is 28.2, so 29 bits are needed. With the method of (a) this is still 29 packets. We must send the list through the honest bits, 16 per packet, although Basma does not yet know which they are.`], 0),
    part([r`Sekarang setiap posisi jujur mengirim jaraknya ke posisi jujur berikutnya, secara melingkar: sesudah posisi 30 datang lagi posisi 0. Jarak $g$ dikirim di posisi itu sendiri sebagai $g-1$ angka nol lalu satu angka 1, di paket-paket yang pertama. Berapa bit jujur yang terpakai seluruhnya untuk ini?`, r`Now every honest position sends its distance to the next honest position, around a circle: after position 30 comes position 0 again. The distance $g$ is sent in that position itself as $g-1$ zeros followed by a one, in the first packets. How many honest bits does this use in all?`], '', 31, [r`**Banyaknya.** Posisi dengan jarak $g$ memakai $g$ bit. Jarak-jarak itu berputar tepat satu kali, jadi jumlahnya 31, di mana pun posisi yang jujur.

**Kenapa Basma bisa membacanya.** Basma membaca di setiap posisi sebuah penunjuk ke posisi lain, juga di posisi yang dikuasai Cleopatra. Ia mencari lingkaran penunjuk yang berisi tepat 16 posisi. Posisi yang jujur membentuk satu lingkaran seperti itu.

Tidak ada lingkaran lain. Sebuah lingkaran berisi 16 posisi memuat paling sedikit satu yang jujur, sebab Cleopatra hanya punya 15. Dari posisi yang jujur penunjuknya selalu menuju posisi jujur yang benar. Jadi seluruh lingkaran itu adalah lingkaran yang jujur.`, r`**The number.** A position with the distance $g$ uses $g$ bits. The distances go around exactly once, so they add up to 31, wherever the honest positions are.

**Why Basma can read it.** Basma reads a pointer to another position in every position, including those controlled by Cleopatra. She looks for a circle of pointers with exactly 16 positions. The honest positions form one such circle.

There is no other. A circle of 16 positions contains at least one honest position, because Cleopatra has only 15. From an honest position the pointers always lead to the correct next honest one. So the whole circle is the honest circle.`], 0),
    part([r`Pesannya mengisi semua bit jujur yang tersisa. Supaya Basma tahu di mana pesan itu berakhir, sesudahnya dikirim satu angka 1, lalu nol sampai paket terakhir penuh. Berapa paket untuk 1024 bit?`, r`The message fills all honest bits that are left. So that Basma knows where the message ends, a one is sent after it, and then zeros until the last packet is full. How many packets are needed for 1024 bits?`], '', 66, [r`Yang harus dikirim lewat bit jujur: 31 bit penunjuk, 1024 bit pesan, dan 1 bit penutup.

$$\frac{31+1024+1}{16}=\frac{1056}{16}=66$$

Tidak ada bit yang tersisa, dan 66 adalah batas untuk nilai penuh. Setelah menemukan lingkarannya, Basma membaca bit jujur menurut urutannya, melewati penunjuknya, dan membuang nol di akhir bersama satu angka 1 di depannya.`, r`What must be sent through honest bits: 31 bits of pointers, 1024 bits of message and 1 closing bit.

$$\frac{31+1024+1}{16}=\frac{1056}{16}=66$$

No bit is left over, and 66 is the limit for full marks. After finding the circle, Basma reads the honest bits in order, skips the pointers, and drops the zeros at the end together with the one before them.`], 0),
    part([r`Berapa paket dengan cara yang sama untuk pesan 4096 bit?`, r`How many packets does the same method need for a message of 4096 bits?`], '', 258, [r`$\frac{31+4096+1}{16}=\frac{4128}{16}=258$. Batas bawah menurut (b) adalah 256. Jadi daftar posisi yang jujur hanya memerlukan dua paket tambahan, berapa pun panjang pesannya.`, r`$\frac{31+4096+1}{16}=\frac{4128}{16}=258$. The lower bound by (b) is 256. So the list of honest positions costs only two extra packets, however long the message is.`], 0)),
];
