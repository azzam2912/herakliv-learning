// Exam problems on digital communication; format in ../circuits/exam.js, second calculations in tests/comm.js.
import { exam, part, r } from '../circuits/exam.js';

const { PI, acos, cos, exp, hypot, log, log10, log2, sin, sqrt, tan } = Math;
const deg = 180 / PI;
const dB = (x) => 10 * log10(x);
const h2 = (p) => -p * log2(p) - (1 - p) * log2(1 - p);
const Q = (x) => { const n = 400; let s = 0; for (let i = 0; i < n; i++) s += exp(-(x * x) / (2 * sin(((i + 0.5) * PI) / (2 * n)) ** 2)); return s / (2 * n); };
const zero = (f, a, b) => { const up = f(b) > 0; for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (f(m) > 0 === up) b = m; else a = m; } return (a + b) / 2; };
const binom = (n, k) => { let v = 1; for (let i = 1; i <= k; i++) v = (v * (n - k + i)) / i; return v; };

const PS = [0.32, 0.24, 0.18, 0.13, 0.08, 0.05]; const HP = -PS.reduce((s, p) => s + p * log2(p), 0);
const UP28 = (() => { let [few, tail] = [0, 1]; for (let k = 0; k <= 28; k++) { few += binom(100, k); tail -= binom(100, k) * 0.2 ** k * 0.8 ** (100 - k); } return { bits: Math.ceil(log2(few)), tail }; })();
const low = (b) => (b * (1 / 2 - b / 3)) / (1 - b / 2); const EDGE = zero((b) => low(b) + b + (1 - b) / 3 - 2 * b, 0.2, 0.7);
const D4 = 1 / 6 - 2 * ((EDGE - EDGE * EDGE / 2) * low(EDGE) ** 2 + ((1 - EDGE) ** 2 / 2) * (EDGE + (1 - EDGE) / 3) ** 2);
const G3 = log(7 / 3) * (1.5 / 4); const S15 = sqrt(1.5);
const XRC = zero((x) => (1 + 2 * x) * exp(-x) - 1, 0.5, 3);
const E8 = 10 ** 0.8; const PQ = 1.5 * Q(sqrt((3 * 10 ** 1.5) / 15));
const BEST = (-320 + sqrt(320 ** 2 + (4 * 320) / -log(1 - 1e-4))) / 2;
const M15 = 10 ** -1.5;

export const COMM_SOURCE_EXAMS = [
  exam('kd-x-sensor', 'kd-lapisan', 35, ['Sensor yang jarang berbunyi', 'A sensor that rarely rings'],
    [r`Sebuah sensor kebakaran mengirim satu bit: 1 kalau ada api, dan 0 kalau tidak. Peluang ada api adalah $\pi$.

Bit itu lewat **kanal biner simetris** (BSC). Kanal ini membalik setiap bit dengan peluang $p = 0.08$, tanpa bergantung pada bit yang lain. Penerima melihat $y$, yaitu bit yang mungkin sudah terbalik.

Penerima **MAP** memilih isi yang paling mungkin setelah melihat $y$. Ia membandingkan $\pi P(y|1)$ dengan $(1-\pi)P(y|0)$, dan memilih yang lebih besar. Itu adalah penerima dengan peluang salah terkecil.

Di dua pertanyaan terakhir setiap bit dikirim beberapa kali, dan penerima mengikuti **suara terbanyak**.`, r`A fire sensor sends one bit: 1 if there is a fire, and 0 if there is not. The probability of a fire is $\pi$.

The bit passes a **binary symmetric channel** (BSC). This channel flips every bit with probability $p = 0.08$, independently of the other bits. The receiver sees $y$, the bit that may have been flipped.

The **MAP** receiver chooses the content that is most likely after seeing $y$. It compares $\pi P(y|1)$ with $(1-\pi)P(y|0)$, and takes the larger. That is the receiver with the smallest probability of error.

In the last two questions every bit is sent several times, and the receiver follows the **majority vote**.`], {},
    [r`Untuk setiap $y$ ada dua bilangan yang dibandingkan. Yang lebih kecil adalah sumbangan $y$ itu ke peluang salah.`, r`For every $y$ two numbers are compared. The smaller one is what that $y$ contributes to the probability of error.`],
    part([r`$\pi = 0.2$, dan yang diterima $y=1$. Berapa peluang bahwa memang ada api?`, r`$\pi = 0.2$, and $y=1$ is received. What is the probability that there really is a fire?`], '', 0.184 / 0.248, [r`Menurut aturan Bayes $P(1|y=1)=\frac{\pi(1-p)}{\pi(1-p)+(1-\pi)p} = \frac{0.2\cdot0.92}{0.2\cdot0.92 + 0.8\cdot0.08}=0.742$.`, r`By Bayes' rule $P(1|y=1)=\frac{\pi(1-p)}{\pi(1-p)+(1-\pi)p} = \frac{0.2\cdot0.92}{0.2\cdot0.92 + 0.8\cdot0.08}=0.742$.`]),
    part([r`Sekarang $\pi = 0.05$. Berapa peluang salah penerima MAP?`, r`Now $\pi = 0.05$. What is the probability of error of the MAP receiver?`], '', 0.05, [r`Untuk $y=1$: $0.05\cdot0.92 = 0.046$, sedangkan $0.95\cdot0.08 = 0.076$. Penerima jadi memilih 0, walaupun ia menerima 1. Ia **selalu** memilih 0, dan salah setiap kali ada api: peluangnya 0.05.

Untuk sebuah alarm, peluang salah yang terkecil jelas bukan tujuan yang benar. Api yang terlewat jauh lebih mahal daripada alarm palsu.`, r`For $y=1$: $0.05\cdot0.92 = 0.046$, while $0.95\cdot0.08 = 0.076$. So the receiver chooses 0, although it received a 1. It **always** chooses 0, and is wrong whenever there is a fire: with probability 0.05.

For an alarm the smallest probability of error is clearly not the right goal. A missed fire costs far more than a false alarm.`]),
    part([r`Berapa $\pi$ terkecil yang membuat penerima MAP percaya pada satu bit 1 yang diterima?`, r`What is the smallest $\pi$ for which the MAP receiver believes a single received 1?`], '', 0.08, [r`Di batasnya kedua bilangan itu sama: $(1-p)\pi = p(1-\pi)$, jadi $\pi = p=0.08$. Kejadian yang lebih jarang dari kesalahan kanalnya tidak bisa dipercaya dari satu bit saja.`, r`At the limit the two numbers are equal: $(1-p)\pi = p(1-\pi)$, so $\pi = p=0.08$. An event rarer than the errors of the channel cannot be believed from a single bit.`]),
    part([r`$\pi = \frac12$, dan setiap bit dikirim 3 kali. Berapa peluang salah suara terbanyak?`, r`$\pi = \frac12$, and every bit is sent 3 times. What is the probability of error of the majority vote?`], '', 3 * 0.08 ** 2 * 0.92 + 0.08 ** 3, [r`Suaranya salah kalau paling sedikit dua dari tiga bit terbalik: $3p^2(1-p) + p^3=0.0182$.`, r`The vote is wrong if at least two of the three bits are flipped: $3p^2(1-p) + p^3=0.0182$.`]),
    part([r`Berapa banyak pengulangan ganjil terkecil yang membuat peluang salahnya di bawah $10^{-4}$?`, r`What is the smallest odd number of repetitions with a probability of error below $10^{-4}$?`], '', 11, [r`Untuk $n$ pengulangan peluangnya $\sum_{k>n/2}\binom nkp^k(1-p)^{n-k}$.

| $n$ | Peluang salah |
| 7 | $1.2\cdot10^{-3}$ |
| 9 | $3.1\cdot10^{-4}$ |
| 11 | $8.5\cdot10^{-5}$ |

Jadi 11 kali. Laju datanya tinggal sepersebelas, dan kode yang baik bisa mencapai hal yang sama dengan jauh lebih murah.`, r`For $n$ repetitions the probability is $\sum_{k>n/2}\binom nkp^k(1-p)^{n-k}$.

| $n$ | Probability of error |
| 7 | $1.2\cdot10^{-3}$ |
| 9 | $3.1\cdot10^{-4}$ |
| 11 | $8.5\cdot10^{-5}$ |

So 11 times. Only one eleventh of the data rate is left, and a good code can achieve the same far more cheaply.`], 0)),

  exam('kd-x-huffman', 'kd-awalan', 40, ['Enam huruf', 'Six letters'],
    [r`Sebuah sumber mengeluarkan huruf satu per satu, dan setiap huruf tidak bergantung pada huruf sebelumnya. Ada enam huruf:

| Huruf | a | b | c | d | e | f |
| Peluang | 0.32 | 0.24 | 0.18 | 0.13 | 0.08 | 0.05 |

Setiap huruf diganti dengan sebuah kata biner. Kode **bebas awalan** adalah kode yang tidak satu pun katanya menjadi awal dari kata yang lain, sehingga barisan bitnya bisa dibaca tanpa pemisah.

**Kode Huffman** adalah kode bebas awalan dengan rata-rata panjang terkecil. Ia dibuat dengan berulang kali menggabungkan dua peluang yang paling kecil menjadi satu simpul. Batas bawah rata-rata panjangnya adalah **entropi** $H=-\sum p\log_2p$.

Untuk panjang kata $l_1,l_2,\dots$ kode bebas awalan ada tepat kalau **pertidaksamaan Kraft** $\sum2^{-l_i}\le1$ dipenuhi.`, r`A source puts out letters one at a time, and every letter is independent of the ones before it. There are six letters:

| Letter | a | b | c | d | e | f |
| Probability | 0.32 | 0.24 | 0.18 | 0.13 | 0.08 | 0.05 |

Every letter is replaced by a binary word. A **prefix-free** code is one in which no word is the beginning of another, so that the stream of bits can be read without separators.

The **Huffman code** is the prefix-free code with the smallest mean length. It is built by repeatedly merging the two smallest probabilities into one node. The lower bound of its mean length is the **entropy** $H=-\sum p\log_2p$.

For word lengths $l_1,l_2,\dots$ a prefix-free code exists exactly if the **Kraft inequality** $\sum2^{-l_i}\le1$ holds.`], {},
    [r`Rata-rata panjang Huffman sama dengan jumlah peluang semua simpul gabungan. Kalau setiap langkah menggabungkan tiga simpul, banyaknya simpul berkurang 2 setiap kali, jadi mungkin perlu ditambahkan huruf dengan peluang nol.`, r`The mean Huffman length equals the sum of the probabilities of all merged nodes. If every step merges three nodes, the number of nodes falls by 2 each time, so a letter of probability zero may have to be added.`],
    part([r`Berapa entropi sumber ini, dalam bit per huruf?`, r`What is the entropy of this source, in bits per letter?`], '', HP, [r`Jumlahkan $-p\log_2p$ untuk keenam huruf: $0.526+0.494+0.445+0.383+0.292+0.216=2.36$ bit.`, r`Add $-p\log_2p$ for the six letters: $0.526+0.494+0.445+0.383+0.292+0.216=2.36$ bits.`], 0.005),
    part([r`Berapa rata-rata panjang kode Huffman binernya, dalam bit per huruf?`, r`What is the mean length of its binary Huffman code, in bits per letter?`], '', 2.39, [r`Penggabungannya berturut-turut:

| Digabung | Hasil |
| 0.05 + 0.08 | 0.13 |
| 0.13 + 0.13 | 0.26 |
| 0.18 + 0.24 | 0.42 |
| 0.26 + 0.32 | 0.58 |
| 0.42 + 0.58 | 1 |

Jumlah hasilnya 2.39. Panjang katanya 2, 2, 2, 3, 4, 4. Itu hanya 1% di atas entropinya.`, r`The merges in order:

| Merged | Result |
| 0.05 + 0.08 | 0.13 |
| 0.13 + 0.13 | 0.26 |
| 0.18 + 0.24 | 0.42 |
| 0.26 + 0.32 | 0.58 |
| 0.42 + 0.58 | 1 |

The results add up to 2.39. The word lengths are 2, 2, 2, 3, 4, 4. That is only 1% above the entropy.`], 0.002),
    part([r`Kabelnya bisa membawa tiga lambang yang berbeda: 0, 1 dan 2. Berapa rata-rata panjang kode Huffman terner untuk sumber yang sama, dalam lambang per huruf?`, r`The cable can carry three different symbols: 0, 1 and 2. What is the mean length of the ternary Huffman code for the same source, in symbols per letter?`], '', 1.57, [r`Dari 6 simpul, pengurangan 2 setiap langkah berakhir di 2, bukan di 1. Jadi tambahkan satu huruf dengan peluang 0.

Gabungkan $0+0.05+0.08 = 0.13$, lalu $0.13+0.13+0.18 = 0.44$, lalu sisanya menjadi 1. Jumlahnya 1.57 lambang. Satu lambang terner bernilai $\log_23$ bit, jadi itu setara dengan 2.49 bit.`, r`From 6 nodes, going down by 2 each step ends at 2, not at 1. So add one letter of probability 0.

Merge $0+0.05+0.08 = 0.13$, then $0.13+0.13+0.18 = 0.44$, and then the rest into 1. The sum is 1.57 symbols. One ternary symbol is worth $\log_23$ bits, so this equals 2.49 bits.`], 0.002),
    part([r`Kode biner dari pertanyaan kedua dipakai untuk sumber lain, yang keenam hurufnya sama mungkin. Berapa rata-rata panjangnya, dalam bit per huruf?`, r`The binary code of the second question is used for another source, whose six letters are equally likely. What is its mean length, in bits per letter?`], '', 17 / 6, [r`$\frac{2+2+2+3+4+4}{6}=2.83$ bit. Entropi sumber itu $\log_26=2.585$ bit, dan kode Huffman yang dibuat untuknya membutuhkan 2.667 bit. Model peluang yang salah jadi harus dibayar dengan bit tambahan.`, r`$\frac{2+2+2+3+4+4}{6}=2.83$ bits. The entropy of that source is $\log_26=2.585$ bits, and a Huffman code made for it needs 2.667 bits. So a wrong probability model is paid for with extra bits.`]),
    part([r`Sebuah kode bebas awalan yang lain sudah berisi kata-kata sepanjang 2, 2, 3, 3 dan 4 bit. Paling banyak berapa kata sepanjang 6 bit yang masih bisa ditambahkan?`, r`Another prefix-free code already has words of 2, 2, 3, 3 and 4 bits. At most how many words of 6 bits can still be added?`], '', 12, [r`Sisa di pertidaksamaan Kraft: $1 - \frac14 - \frac14 - \frac18 - \frac18 - \frac1{16} = \frac3{16}$. Setiap kata sepanjang 6 memakai $\frac1{64}$, jadi masih ada tempat untuk $\frac3{16}\cdot64=12$ kata.`, r`What is left in the Kraft inequality: $1 - \frac14 - \frac14 - \frac18 - \frac18 - \frac1{16} = \frac3{16}$. Every word of length 6 uses $\frac1{64}$, so there is room for $\frac3{16}\cdot64=12$ words.`], 0)),

  exam('kd-x-tipikal', 'kd-tipikal', 45, ['Himpunan yang hampir pasti', 'The almost certain set'],
    [r`Sebuah koin yang tidak adil memberi 1 dengan peluang 0.2 dan 0 dengan peluang 0.8. Koin itu dilempar $n$ kali, dan lemparan-lemparannya saling bebas. Setiap barisan hasil punya peluang $P$. Barisan dengan $k$ angka satu punya $P=0.2^k\,0.8^{n-k}$.

Bilangan $-\log_2P$ adalah jumlah dari $n$ suku yang saling bebas, satu untuk setiap lemparan. Rata-rata satu sukunya adalah entropi $H$ satu lemparan. Menurut hukum bilangan besar, untuk $n$ yang besar $-\frac1n\log_2P$ hampir pasti dekat dengan $H$. Barisan yang memenuhi itu disebut **tipikal**.

Kompresi memakai kenyataan ini: cukup beri nomor pada barisan yang hampir pasti muncul. Untuk dua pertanyaan terakhir $n=100$, dan yang diberi nomor adalah semua barisan dengan paling banyak 28 angka satu.`, r`An unfair coin gives 1 with probability 0.2 and 0 with probability 0.8. The coin is tossed $n$ times, and the tosses are independent. Every sequence of results has a probability $P$. A sequence with $k$ ones has $P=0.2^k\,0.8^{n-k}$.

The number $-\log_2P$ is a sum of $n$ independent terms, one for each toss. The mean of one term is the entropy $H$ of one toss. By the law of large numbers, for large $n$ the value $-\frac1n\log_2P$ is almost surely close to $H$. Sequences for which that holds are called **typical**.

Compression uses this fact: it is enough to number the sequences that almost surely occur. For the last two questions $n=100$, and the ones that get a number are all sequences with at most 28 ones.`], {},
    [r`Untuk satu lemparan $-\log_2P$ bernilai $\log_25$ atau $\log_2\frac54$. Selisih keduanya tepat 2 bit.`, r`For one toss $-\log_2P$ is $\log_25$ or $\log_2\frac54$. The two differ by exactly 2 bits.`],
    part([r`Berapa entropi satu lemparan, dalam bit?`, r`What is the entropy of one toss, in bits?`], '', h2(0.2), [r`$H=0.2\log_25+0.8\log_2\frac54=0.464+0.258=0.722$ bit.`, r`$H=0.2\log_25+0.8\log_2\frac54=0.464+0.258=0.722$ bits.`], 0.005),
    part([r`Dari semua barisan sepanjang $n = 100$, ambil yang **paling mungkin**. Berapa $-\log_2P$ untuk barisan itu?`, r`Of all sequences of length $n = 100$, take the **most likely** one. What is $-\log_2P$ for that sequence?`], '', 100 * log2(1.25), [r`Yang paling mungkin adalah semua nol: $100\log_2\frac54=32.2$. Barisan yang tipikal punya nilai di sekitar $nH = 72.2$.

Jadi barisan yang paling mungkin justru tidak tipikal. Barisan itu hanya satu, sedangkan yang tipikal luar biasa banyak.`, r`The most likely one is all zeros: $100\log_2\frac54=32.2$. A typical sequence has a value near $nH = 72.2$.

So the most likely sequence is itself not typical. There is only one of it, while the typical ones are enormously many.`]),
    part([r`Kita ingin $P\left(\left|-\frac1n\log_2P - H\right| > 0.05\right) \le 0.01$. Berapa $n$ yang menjamin itu menurut pertidaksamaan Chebyshev?`, r`We want $P\left(\left|-\frac1n\log_2P - H\right| > 0.05\right) \le 0.01$. Which $n$ guarantees this by Chebyshev's inequality?`], '', 25600, [r`Satu suku mengambil dua nilai yang berselisih 2, dengan peluang 0.2 dan 0.8, jadi variansinya $0.2\cdot0.8\cdot2^2 = 0.64$. Variansi rata-rata $n$ suku adalah $\frac{0.64}n$.

Chebyshev memberi $\frac{0.64}{n\cdot0.05^2}\le0.01$, jadi $n = 25\,600$.`, r`One term takes two values that differ by 2, with probabilities 0.2 and 0.8, so its variance is $0.2\cdot0.8\cdot2^2 = 0.64$. The variance of the mean of $n$ terms is $\frac{0.64}n$.

Chebyshev gives $\frac{0.64}{n\cdot0.05^2}\le0.01$, so $n = 25\,600$.`]),
    part([r`Berapa bit yang dibutuhkan untuk nomor barisan dengan paling banyak 28 angka satu, untuk $n=100$?`, r`How many bits are needed for the number of a sequence with at most 28 ones, for $n=100$?`], '', UP28.bits, [r`Banyaknya barisan $\sum_{k\le28}\binom{100}k$, jadi panjang nomornya $\left\lceil\log_2\sum_{k\le28}\binom{100}k\right\rceil$. Hitung jumlah itu dengan komputer.

Batas atas yang mudah, $nh(0.28) = 85.5$ bit, sudah cukup dekat.`, r`The number of sequences is $\sum_{k\le28}\binom{100}k$, so the length of the number is $\left\lceil\log_2\sum_{k\le28}\binom{100}k\right\rceil$. Compute the sum with a computer.

The easy upper bound $nh(0.28) = 85.5$ bits is already quite close.`], 0),
    part([r`Berapa persen peluang bahwa hasil lemparannya tidak punya nomor, karena angka satunya lebih dari 28?`, r`What is the probability, in percent, that the result of the tosses has no number, because it has more than 28 ones?`], '%', 100 * UP28.tail, [r`$1 - \sum_{k\le28}\binom{100}k0.2^k0.8^{100-k}$, juga dihitung dengan komputer. Banyaknya angka satu rata-rata 20 dengan simpangan baku 4, jadi 28 terletak dua simpangan baku di atasnya, dan peluangnya sekitar 2%.`, r`$1 - \sum_{k\le28}\binom{100}k0.2^k0.8^{100-k}$, again found with a computer. The number of ones has mean 20 and standard deviation 4, so 28 lies two standard deviations above it, and the probability is about 2%.`])),

  exam('kd-x-hujan', 'kd-lempel-ziv', 40, ['Hujan kemarin, hujan hari ini', 'Rain yesterday, rain today'],
    [r`Cuaca di sebuah kota dicatat dengan satu angka setiap hari: 0 untuk kering, dan 1 untuk hujan. Cuaca besok hanya bergantung pada cuaca hari ini. Barisan seperti itu disebut **rantai Markov**:

| Hari ini | Besok kering | Besok hujan |
| kering (0) | 0.9 | 0.1 |
| hujan (1) | 0.4 | 0.6 |

Setelah lama berjalan, peluang kering $\pi_0$ dan hujan $\pi_1$ tidak berubah lagi: itu **sebaran tunak**. Di semua pertanyaan peluang, cuaca hari pertama $X_1$ sudah mengikuti sebaran ini.

$H(X_2|X_1)$ adalah entropi cuaca besok kalau cuaca hari ini diketahui. Untuk rantai Markov itulah **laju entropi**nya. Fungsi entropi biner ditulis $h(p)=-p\log_2p-(1-p)\log_2(1-p)$.`, r`The weather in a town is recorded with one digit per day: 0 for dry, and 1 for rain. Tomorrow's weather depends only on today's. Such a sequence is called a **Markov chain**:

| Today | Tomorrow dry | Tomorrow rain |
| dry (0) | 0.9 | 0.1 |
| rain (1) | 0.4 | 0.6 |

After a long time the probabilities $\pi_0$ of dry and $\pi_1$ of rain no longer change: that is the **stationary distribution**. In all questions about probabilities the weather of the first day, $X_1$, already follows this distribution.

$H(X_2|X_1)$ is the entropy of tomorrow's weather when today's is known. For a Markov chain that is its **entropy rate**. The binary entropy function is written $h(p)=-p\log_2p-(1-p)\log_2(1-p)$.`], {},
    [r`Cari dulu sebaran tunaknya. Dalam jangka panjang, perpindahan dari kering ke hujan sama seringnya dengan dari hujan ke kering.`, r`First find the stationary distribution. In the long run, changes from dry to rain are as frequent as changes from rain to dry.`],
    part([r`Dalam jangka panjang, berapa bagian dari semua hari yang hujan?`, r`In the long run, what share of all days is rainy?`], '', 0.2, [r`Keseimbangan perpindahannya $0.1\pi_0 = 0.4\pi_1$, jadi $\pi_0=4\pi_1$. Karena jumlahnya 1, $\pi_1=0.2$.`, r`The balance of the changes is $0.1\pi_0 = 0.4\pi_1$, so $\pi_0=4\pi_1$. Since they add up to 1, $\pi_1=0.2$.`]),
    part([r`Berapa laju entropinya, dalam bit per hari?`, r`What is the entropy rate, in bits per day?`], '', 0.8 * h2(0.1) + 0.2 * h2(0.4), [r`Rata-ratakan entropi setiap baris tabel dengan sebaran tunaknya: $0.8h(0.1) + 0.2h(0.4)=0.8\cdot0.469+0.2\cdot0.971=0.569$ bit. Pengompres yang terbaik tidak bisa lebih pendek dari ini.`, r`Average the entropy of each row of the table over the stationary distribution: $0.8h(0.1) + 0.2h(0.4)=0.8\cdot0.469+0.2\cdot0.971=0.569$ bits. The best compressor cannot do better than this.`]),
    part([r`Berapa bit yang diceritakan cuaca hari ini tentang cuaca besok? Itu adalah informasi timbal baliknya, $H(X_2) - H(X_2|X_1)$.`, r`How many bits does today's weather tell about tomorrow's? That is their mutual information, $H(X_2) - H(X_2|X_1)$.`], '', h2(0.2) - 0.8 * h2(0.1) - 0.2 * h2(0.4), [r`$H(X_2)=h(0.2)=0.7219$, jadi $0.7219 - 0.5694=0.153$ bit.`, r`$H(X_2)=h(0.2)=0.7219$, so $0.7219 - 0.5694=0.153$ bits.`]),
    part([r`Cuaca hari ini dipakai untuk menebak cuaca **dua** hari lagi. Berapa $H(X_3|X_1)$, dalam bit?`, r`Today's weather is used to predict the weather **two** days from now. What is $H(X_3|X_1)$, in bits?`], '', 0.8 * h2(0.15) + 0.2 * h2(0.4 * 0.9 + 0.6 * 0.4), [r`Hitung peluang dua langkah lewat hari di tengahnya. Dari kering ke hujan: $0.9\cdot0.1 + 0.1\cdot0.6 = 0.15$. Dari hujan ke kering: $0.4\cdot0.9 + 0.6\cdot0.4 = 0.6$.

$H=0.8h(0.15)+0.2h(0.6)=0.682$ bit. Itu sudah dekat dengan 0.722, entropi tanpa mengetahui apa pun.`, r`Find the two-step probabilities through the day in between. From dry to rain: $0.9\cdot0.1 + 0.1\cdot0.6 = 0.15$. From rain to dry: $0.4\cdot0.9 + 0.6\cdot0.4 = 0.6$.

$H=0.8h(0.15)+0.2h(0.6)=0.682$ bits. That is already close to 0.722, the entropy without knowing anything.`]),
    part([r`Pengompres LZ78 tidak perlu tahu peluangnya. Ia memotong catatan menjadi **frasa**: setiap frasa adalah potongan terpendek yang belum pernah muncul sebagai frasa. Berapa frasa yang didapat dari 0010001101000010011? Frasa yang terakhir boleh sudah pernah muncul.`, r`The compressor LZ78 need not know the probabilities. It cuts the record into **phrases**: every phrase is the shortest piece that has not yet occurred as a phrase. How many phrases does 0010001101000010011 give? The last phrase may be one that has occurred before.`], '', 9, [r`Baca dari kiri, dan potong setiap kali potongannya baru: 0, 01, 00, 011, 010, 000, 1, 001, 1. Itu 9 frasa, dan yang terakhir sudah pernah muncul karena catatannya habis.`, r`Read from the left, and cut whenever the piece is new: 0, 01, 00, 011, 010, 000, 1, 001, 1. That makes 9 phrases, and the last one has occurred before because the record ended.`], 0)),

  exam('kd-x-segitiga', 'kd-kuantisasi', 45, ['Kerapatan segitiga', 'A triangular density'],
    [r`Sebuah sumber mengeluarkan bilangan acak $X$ dengan kerapatan peluang berbentuk segitiga: $f(x) = 1 - |x|$ di $[-1, 1]$, dan nol di luar itu.

Sebuah **pengkuantisasi** membagi garis bilangan menjadi beberapa **sel**, dan mengganti setiap $X$ dengan titik wakil $\hat X$ dari selnya. Mutunya diukur dengan galat kuadrat rata-rata $D=E\left[(X-\hat X)^2\right]$.

Pengkuantisasi yang terbaik memenuhi dua syarat **Lloyd-Max**: setiap titik wakil adalah rata-rata bersyarat $X$ di selnya, dan setiap batas sel terletak tepat di tengah antara dua titik wakil. Karena kerapatannya simetris, sel-selnya juga boleh dibuat simetris. Dengan 1 bit ada 2 sel, dan dengan 2 bit ada 4.`, r`A source puts out random numbers $X$ with a triangular probability density: $f(x) = 1 - |x|$ on $[-1, 1]$, and zero outside.

A **quantiser** divides the number line into **cells**, and replaces every $X$ by the representative point $\hat X$ of its cell. Its quality is measured by the mean squared error $D=E\left[(X-\hat X)^2\right]$.

The best quantiser satisfies the two **Lloyd-Max** conditions: every representative point is the conditional mean of $X$ in its cell, and every cell boundary lies exactly halfway between two representative points. Because the density is symmetric, the cells may be made symmetric as well. With 1 bit there are 2 cells, and with 2 bits there are 4.`], {},
    [r`Kalau setiap titik wakil adalah rata-rata bersyarat di selnya, maka $D = E[X^2] - E[\hat X^2]$.`, r`If every representative point is the conditional mean of its cell, then $D = E[X^2] - E[\hat X^2]$.`],
    part([r`Di mana titik wakil positif dari pengkuantisasi 1 bit yang terbaik?`, r`Where is the positive representative point of the best 1-bit quantiser?`], '', 1 / 3, [r`Batas selnya di 0. Rata-rata bersyarat di sel yang positif: $\frac{\int_0^1x(1-x)dx}{\int_0^1(1-x)dx} = \frac{1/6}{1/2}=\frac13$.`, r`The cell boundary is at 0. The conditional mean in the positive cell: $\frac{\int_0^1x(1-x)dx}{\int_0^1(1-x)dx} = \frac{1/6}{1/2}=\frac13$.`]),
    part([r`Berapa galat kuadrat rata-ratanya?`, r`What is its mean squared error?`], '', 1 / 18, [r`$E[X^2]=2\int_0^1x^2(1-x)dx=\frac16$ dan $E[\hat X^2]=\frac19$, jadi $D=\frac16 - \frac19=\frac1{18}$.`, r`$E[X^2]=2\int_0^1x^2(1-x)dx=\frac16$ and $E[\hat X^2]=\frac19$, so $D=\frac16 - \frac19=\frac1{18}$.`]),
    part([r`Pengkuantisasi seragam 2 bit punya empat sel selebar $\Delta=0.5$, dengan titik wakil di tengah setiap sel. Berapa galat kuadrat rata-ratanya?`, r`A uniform 2-bit quantiser has four cells of width $\Delta=0.5$, with the representative point in the middle of each cell. What is its mean squared error?`], '', 1 / 48, [r`Di setiap sel kerapatannya garis lurus: sebuah tetapan ditambah bagian yang ganjil terhadap tengah sel. Bagian yang ganjil tidak menyumbang ke $E[(X-\hat X)^2]$.

Yang tersisa sama dengan kerapatan yang rata: tepat $\frac{\Delta^2}{12}=\frac1{48}$.`, r`In every cell the density is a straight line: a constant plus a part that is odd about the centre of the cell. The odd part contributes nothing to $E[(X-\hat X)^2]$.

What is left is the same as for a flat density: exactly $\frac{\Delta^2}{12}=\frac1{48}$.`]),
    part([r`Untuk pengkuantisasi Lloyd-Max 2 bit, batas selnya di $-b$, 0 dan $b$. Berapa $b$?`, r`For the 2-bit Lloyd-Max quantiser the cell boundaries are $-b$, 0 and $b$. What is $b$?`], '', EDGE, [r`Titik wakil di $[0,b]$ adalah $a_1 = \frac{b(1/2-b/3)}{1-b/2}$. Di $[b,1]$ kerapatannya segitiga siku-siku, jadi rata-ratanya sepertiga jalan: $a_2 = b + \frac{1-b}3$.

Syarat batasnya $b = \frac12(a_1 + a_2)$. Iterasikan dari $b = 0.5$, atau selesaikan persamaannya. Hasilnya $b=\frac{3-\sqrt5}2=0.382$.`, r`The point in $[0,b]$ is $a_1 = \frac{b(1/2-b/3)}{1-b/2}$. On $[b,1]$ the density is a right triangle, so its mean lies a third of the way: $a_2 = b + \frac{1-b}3$.

The boundary condition is $b = \frac12(a_1 + a_2)$. Iterate from $b = 0.5$, or solve the equation. The result is $b=\frac{3-\sqrt5}2=0.382$.`], 0.01),
    part([r`Berapa dB pengkuantisasi Lloyd-Max itu lebih baik daripada yang seragam?`, r`By how many dB is that Lloyd-Max quantiser better than the uniform one?`], 'dB', dB(1 / 48 / D4), [r`$D = \frac16 - 2\sum P_ia_i^2 = ${D4.toFixed(5)}$, dengan $P_i$ peluang kedua sel yang positif. Bandingkan dengan $\frac1{48}=0.02083$, lalu ambil $10\log_{10}$ dari perbandingannya.`, r`$D = \frac16 - 2\sum P_ia_i^2 = ${D4.toFixed(5)}$, with $P_i$ the probabilities of the two positive cells. Compare with $\frac1{48}=0.02083$, and take $10\log_{10}$ of the ratio.`], 0.05),
    part([r`Nomor sel dari pengkuantisasi yang seragam bisa dikompres lagi. Berapa entropinya, dalam bit?`, r`The cell numbers of the uniform quantiser can be compressed further. What is their entropy, in bits?`], '', 1 + h2(0.25), [r`Peluang keempat selnya 0.125, 0.375, 0.375 dan 0.125. Tandanya bernilai 1 bit, dan pilihan antara sel dalam dan sel luar $h(0.25)=0.811$ bit. Jumlahnya 1.81 bit.`, r`The probabilities of the four cells are 0.125, 0.375, 0.375 and 0.125. The sign is worth 1 bit, and the choice between the inner and the outer cell $h(0.25)=0.811$ bits. Together 1.81 bits.`])),
];

export const COMM_WAVE_EXAMS = [
  exam('kd-x-kotak', 'kd-ruang', 40, ['Kotak-kotak satu detik', 'Boxes of one second'],
    [r`Empat sinyal tegangan bernilai tetap di setiap selang satu detik, dan nol di luar $[0,3]$ s:

| Sinyal | $[0,1]$ s | $[1,2]$ s | $[2,3]$ s |
| $s_1$ | 1 V | 1 V | 0 |
| $s_2$ | 0 | 1 V | 1 V |
| $s_3$ | 1 V | 0 | $-1$ V |
| $s_4$ | 1 V | 1 V | 1 V |

Sinyal bisa diperlakukan seperti vektor. **Hasil kali dalam** dua sinyal adalah $\langle a,b\rangle=\int a(t)b(t)\,dt$. Energi sebuah sinyal adalah $\langle a,a\rangle$, dalam V²s. Dua sinyal tegak lurus kalau hasil kali dalamnya nol.

Pulsa setinggi 1 V di setiap selang adalah basis yang ortonormal. Karena itu $s_1$ sampai $s_4$ boleh ditulis sebagai vektor biasa, misalnya $s_1=(1,1,0)$.`, r`Four voltage signals are constant on every interval of one second, and zero outside $[0,3]$ s:

| Signal | $[0,1]$ s | $[1,2]$ s | $[2,3]$ s |
| $s_1$ | 1 V | 1 V | 0 |
| $s_2$ | 0 | 1 V | 1 V |
| $s_3$ | 1 V | 0 | $-1$ V |
| $s_4$ | 1 V | 1 V | 1 V |

Signals can be treated like vectors. The **inner product** of two signals is $\langle a,b\rangle=\int a(t)b(t)\,dt$. The energy of a signal is $\langle a,a\rangle$, in V²s. Two signals are perpendicular if their inner product is zero.

The pulses of height 1 V on each interval are an orthonormal basis. So $s_1$ to $s_4$ may be written as ordinary vectors, for example $s_1=(1,1,0)$.`], {},
    [r`Vektor $(1,-1,1)$ tegak lurus terhadap $s_1$ maupun $s_2$.`, r`The vector $(1,-1,1)$ is perpendicular to both $s_1$ and $s_2$.`],
    part([r`Berapa dimensi ruang yang direntang oleh $s_1$, $s_2$ dan $s_3$?`, r`What is the dimension of the space spanned by $s_1$, $s_2$ and $s_3$?`], '', 2, [r`$s_3 = s_1 - s_2$, jadi ia tidak menambah arah baru. $s_1$ dan $s_2$ tidak sejajar, jadi dimensinya 2.`, r`$s_3 = s_1 - s_2$, so it adds no new direction. $s_1$ and $s_2$ are not parallel, so the dimension is 2.`], 0),
    part([r`Berapa sudut antara $s_1$ dan $s_2$?`, r`What is the angle between $s_1$ and $s_2$?`], '°', 60, [r`$\cos\theta = \frac{\langle s_1,s_2\rangle}{|s_1||s_2|}=\frac{1}{\sqrt2\sqrt2}=\frac12$, jadi $\theta=60°$.`, r`$\cos\theta = \frac{\langle s_1,s_2\rangle}{|s_1||s_2|}=\frac{1}{\sqrt2\sqrt2}=\frac12$, so $\theta=60°$.`]),
    part([r`$s_4$ diproyeksikan ke ruang yang direntang $s_1$ dan $s_2$. Berapa energi proyeksinya, dalam V²s?`, r`$s_4$ is projected onto the space spanned by $s_1$ and $s_2$. What is the energy of the projection, in V²s?`], '', 8 / 3, [r`Buang bagian $s_4$ yang searah dengan $\frac{(1,-1,1)}{\sqrt3}$. Komponennya $\frac{1-1+1}{\sqrt3}=\frac1{\sqrt3}$.

Energi yang tersisa $3 - \frac13=2.67$ V²s.`, r`Remove the part of $s_4$ along $\frac{(1,-1,1)}{\sqrt3}$. That component is $\frac{1-1+1}{\sqrt3}=\frac1{\sqrt3}$.

The energy that is left is $3 - \frac13=2.67$ V²s.`]),
    part([r`Sinyal $r(t) = t$ (volt) di $[0,3]$ s didekati dengan sebuah kombinasi dari $s_1$ dan $s_2$. Berapa energi galat yang terkecil, dalam V²s?`, r`The signal $r(t) = t$ (volts) on $[0,3]$ s is approximated by a combination of $s_1$ and $s_2$. What is the smallest energy of the error, in V²s?`], '', 1, [r`Energi $r$ adalah $\int_0^3t^2dt=9$. Proyeksinya ke ketiga pulsa adalah rata-rata di setiap selang, $(0.5, 1.5, 2.5)$, dengan energi 8.75.

Bagian yang searah dengan $(1,-1,1)$ masih harus dibuang: energinya $\frac{(0.5-1.5+2.5)^2}3 = 0.75$. Proyeksinya berenergi 8, dan galatnya $9 - 8=1$.`, r`The energy of $r$ is $\int_0^3t^2dt=9$. Its projection onto the three pulses is the mean on every interval, $(0.5, 1.5, 2.5)$, with an energy of 8.75.

The part along $(1,-1,1)$ must still be removed: its energy is $\frac{(0.5-1.5+2.5)^2}3 = 0.75$. The projection has an energy of 8, and the error $9 - 8=1$.`]),
    part([r`$s_1$, $s_2$ dan $s_3$ dipakai sebagai tiga lambang yang sama mungkin. Ketiganya boleh digeser bersama dengan sebuah sinyal yang tetap. Berapa energi rata-rata terkecil per lambang, dalam V²s?`, r`$s_1$, $s_2$ and $s_3$ are used as three equally likely symbols. All three may be shifted together by one fixed signal. What is the smallest mean energy per symbol, in V²s?`], '', 10 / 9, [r`Energi rata-ratanya sekarang 2. Yang terkecil didapat dengan mengurangkan rata-rata ketiganya, $\left(\frac23,\frac23,0\right)$, yang energinya $\frac89$: $2 - \frac89=\frac{10}9$.

Jarak antara lambang tidak berubah, jadi peluang salahnya di derau yang sama juga tidak berubah.`, r`The mean energy is now 2. The smallest is found by subtracting the mean of the three, $\left(\frac23,\frac23,0\right)$, whose energy is $\frac89$: $2 - \frac89=\frac{10}9$.

The distances between the symbols do not change, so neither does the probability of error in the same noise.`])),

  exam('kd-x-satelit', 'kd-nyquist', 40, ['Transponder satelit', 'A satellite transponder'],
    [r`Sebuah transponder satelit melewatkan pita selebar 36 MHz di sekitar frekuensi pembawanya. Lambang-lambang dikirim dengan laju $\frac1T$, dan setiap lambang adalah sebuah titik di bidang kompleks.

Bentuk pulsanya **akar raised cosine** dengan kelebihan pita $\alpha = 0.2$. Lebar pita yang dipakai adalah $\frac{1+\alpha}T$. Setelah filter cocok di penerima, pulsanya menjadi **raised cosine**:

$$p(t)=\frac{\sin(\pi t/T)}{\pi t/T}\cdot\frac{\cos(\pi\alpha t/T)}{1-(2\alpha t/T)^2}$$

Pulsa ini bernilai 1 di $t=0$ dan nol di semua kelipatan $T$ yang lain, jadi lambang-lambang yang bersebelahan tidak saling mengganggu.

Titik-titik konstelasinya punya koordinat ganjil, $\pm1, \pm3, \dots$, di kedua sumbu. Jarak terdekat antara dua titik selalu 2. Energi sebuah titik adalah kuadrat jaraknya dari titik asal.`, r`A satellite transponder passes a band 36 MHz wide around its carrier frequency. Symbols are sent at a rate $\frac1T$, and every symbol is a point in the complex plane.

The pulse shape is a **root raised cosine** with an excess bandwidth of $\alpha = 0.2$. The bandwidth used is $\frac{1+\alpha}T$. After the matched filter in the receiver the pulse becomes a **raised cosine**:

$$p(t)=\frac{\sin(\pi t/T)}{\pi t/T}\cdot\frac{\cos(\pi\alpha t/T)}{1-(2\alpha t/T)^2}$$

This pulse is 1 at $t=0$ and zero at every other multiple of $T$, so neighbouring symbols do not disturb each other.

The points of the constellations have odd coordinates, $\pm1, \pm3, \dots$, on both axes. The smallest distance between two points is always 2. The energy of a point is the square of its distance from the origin.`], {},
    [r`32-QAM berbentuk salib: kisi $6\times6$ yang keempat titik sudutnya dibuang.`, r`32-QAM is a cross: a $6\times6$ grid from which the four corner points are removed.`],
    part([r`Berapa laju lambang terbesar yang muat di transponder ini, dalam juta lambang per detik?`, r`What is the largest symbol rate that fits this transponder, in million symbols per second?`], '', 30, [r`$\frac{1+\alpha}T=36$ MHz, jadi $\frac1T=\frac{36}{1.2}=30$ juta per detik.`, r`$\frac{1+\alpha}T=36$ MHz, so $\frac1T=\frac{36}{1.2}=30$ million per second.`]),
    part([r`Berapa energi rata-rata 32-QAM yang berbentuk salib, kalau semua titiknya sama mungkin?`, r`What is the mean energy of the 32-QAM cross, if all its points are equally likely?`], '', 20, [r`Kuadrat koordinat $\pm1,\pm3,\pm5$ rata-ratanya $\frac{35}3$, jadi satu titik di kisi $6\times6$ berenergi rata-rata $\frac{70}3$, dan jumlah semuanya 840. Keempat titik sudut $(\pm5,\pm5)$ masing-masing berenergi 50.

Sisanya $840-200=640$ untuk 32 titik, jadi 20.`, r`The squares of the coordinates $\pm1,\pm3,\pm5$ average $\frac{35}3$, so a point of the $6\times6$ grid has a mean energy of $\frac{70}3$, and all of them together 840. The four corner points $(\pm5,\pm5)$ have an energy of 50 each.

That leaves $840-200=640$ for 32 points, so 20.`]),
    part([r`64-QAM adalah kisi $8\times8$ dengan jarak yang sama. Berapa dB lebih banyak energi per **bit** yang dibutuhkannya dibandingkan dengan 32-QAM?`, r`64-QAM is an $8\times8$ grid with the same distance. How many dB more energy per **bit** does it need than 32-QAM?`], 'dB', dB(7 / 4), [r`64-QAM: energi rata-ratanya $2\cdot\frac{1+9+25+49}4=42$ untuk 6 bit, yaitu 7 per bit. 32-QAM: $\frac{20}5 = 4$ per bit.

$10\log_{10}\frac74=2.4$ dB untuk satu bit tambahan per lambang.`, r`64-QAM: its mean energy is $2\cdot\frac{1+9+25+49}4=42$ for 6 bits, that is 7 per bit. 32-QAM: $\frac{20}5 = 4$ per bit.

$10\log_{10}\frac74=2.4$ dB for one extra bit per symbol.`]),
    part([r`Berapa nilai pulsa raised cosine itu tepat di tengah antara dua lambang, $p(T/2)$?`, r`What is the value of that raised cosine pulse exactly halfway between two symbols, $p(T/2)$?`], '', ((2 / PI) * cos(0.1 * PI)) / 0.96, [r`$\frac{\sin(\pi/2)}{\pi/2}=\frac2\pi$, dan faktor yang kedua $\frac{\cos(0.1\pi)}{1 - 0.2^2}=\frac{0.951}{0.96}$. Hasil kalinya 0.631.`, r`$\frac{\sin(\pi/2)}{\pi/2}=\frac2\pi$, and the second factor is $\frac{\cos(0.1\pi)}{1 - 0.2^2}=\frac{0.951}{0.96}$. Their product is 0.631.`]),
    part([r`Jam penerima terlambat, sehingga ia mencuplik di $t=0.1T$. Berapa bagian dari lambang berikutnya, yang pulsanya berpusat di $t = T$, yang bocor ke cuplikan itu? Itu adalah $p(-0.9T)$.`, r`The clock of the receiver is late, so it samples at $t=0.1T$. What share of the next symbol, whose pulse is centred at $t = T$, leaks into that sample? That is $p(-0.9T)$.`], '', ((sin(0.9 * PI) / (0.9 * PI)) * cos(0.18 * PI)) / (1 - 0.36 ** 2), [r`$\frac{\sin0.9\pi}{0.9\pi}\cdot\frac{\cos(0.18\pi)}{1-0.36^2}=0.1093\cdot\frac{0.844}{0.870}=0.106$. Lebih dari 10% dari lambang tetangga bocor masuk, jadi jam penerima harus jauh lebih teliti dari ini.`, r`$\frac{\sin0.9\pi}{0.9\pi}\cdot\frac{\cos(0.18\pi)}{1-0.36^2}=0.1093\cdot\frac{0.844}{0.870}=0.106$. More than 10% of the neighbouring symbol leaks in, so the clock of a receiver must be far more precise than this.`])),

  exam('kd-x-osilator', 'kd-pembawa', 40, ['Osilator yang tidak sempurna', 'An imperfect oscillator'],
    [r`Sebuah pemancar mengirim sinyal kompleks $u(t) = a(t) + jb(t)$ di pembawa $f_c=5.8$ GHz. Yang dipancarkan adalah sinyal real

$$x(t)=\text{Re}\left[\sqrt2\,u(t)e^{j\omega_ct}\right],\qquad \omega_c=2\pi f_c$$

Penerima mengalikan $x(t)$ dengan $\sqrt2\cos\omega_ct$ dan dengan $-\sqrt2\sin\omega_ct$, lalu membuang frekuensi yang tinggi. Kalau osilatornya sempurna, cabang pertama memberi $a$ (cabang I) dan cabang kedua memberi $b$ (cabang Q). Di soal ini osilatornya tidak sempurna, dan setiap pertanyaan membahas satu cacat.

Sebuah selisih frekuensi $\Delta f$ antara kedua osilator membuat konstelasinya berputar $360°\cdot\Delta f$ setiap detik. Selisih yang sebesar 1 **ppm** berarti sepersejuta dari $f_c$. Kecepatan cahaya $c=3\cdot10^8$ m/s.`, r`A transmitter sends a complex signal $u(t) = a(t) + jb(t)$ on a carrier $f_c=5.8$ GHz. What is radiated is the real signal

$$x(t)=\text{Re}\left[\sqrt2\,u(t)e^{j\omega_ct}\right],\qquad \omega_c=2\pi f_c$$

The receiver multiplies $x(t)$ by $\sqrt2\cos\omega_ct$ and by $-\sqrt2\sin\omega_ct$, and then removes the high frequencies. If its oscillator is perfect, the first branch gives $a$ (the I branch) and the second gives $b$ (the Q branch). In this problem the oscillator is not perfect, and every question deals with one flaw.

A frequency difference $\Delta f$ between the two oscillators makes the constellation turn by $360°\cdot\Delta f$ every second. A difference of 1 **ppm** means a millionth of $f_c$. The speed of light is $c=3\cdot10^8$ m/s.`], {},
    [r`Setiap cacat bisa ditulis sebagai $u' = \alpha u + \beta\bar u$, dengan $\bar u$ konjugat dari $u$. Suku $\beta\bar u$ disebut **bayangan**.`, r`Every flaw can be written as $u' = \alpha u + \beta\bar u$, with $\bar u$ the conjugate of $u$. The term $\beta\bar u$ is called the **image**.`],
    part([r`Kristal osilator penerima meleset 10 ppm. Berapa derajat konstelasinya berputar setiap 4 µs, lama satu lambang?`, r`The crystal of the receiver's oscillator is off by 10 ppm. By how many degrees does the constellation turn every 4 µs, the length of one symbol?`], '°', 360 * 58e3 * 4e-6, [r`$\Delta f = 10^{-5}\cdot5.8$ GHz $=58$ kHz. Putarannya $360\cdot58\,000\cdot4\cdot10^{-6}=83.5°$ setiap lambang. Penerima harus menaksir dan membatalkan putaran ini.`, r`$\Delta f = 10^{-5}\cdot5.8$ GHz $=58$ kHz. The turn is $360\cdot58\,000\cdot4\cdot10^{-6}=83.5°$ per symbol. A receiver must estimate and undo this rotation.`]),
    part([r`Konstelasinya 64-QAM, dengan koordinat $\pm1,\pm3,\pm5,\pm7$. Penerima memilih titik yang terdekat. Berapa salah fase terkecil yang memindahkan titik sudut $(7,7)$ ke daerah titik yang lain, tanpa derau?`, r`The constellation is 64-QAM, with coordinates $\pm1,\pm3,\pm5,\pm7$. The receiver chooses the nearest point. What is the smallest phase error that moves the corner point $(7,7)$ into the region of another point, without noise?`], '°', acos(6 / hypot(7, 7)) * deg - 45, [r`Titik itu berjarak $7\sqrt2$ dari asal, di sudut 45°. Batas daerahnya terletak di koordinat 6. Setelah diputar $\theta$ koordinat yang lebih kecil adalah $7\sqrt2\cos(45°+\theta)$.

$\cos(45°+\theta) = \frac{6}{7\sqrt2}$ memberi $\theta=7.7°$.`, r`The point lies at a distance $7\sqrt2$ from the origin, at an angle of 45°. The boundary of its region is at the coordinate 6. After a turn by $\theta$ the smaller coordinate is $7\sqrt2\cos(45°+\theta)$.

$\cos(45°+\theta) = \frac{6}{7\sqrt2}$ gives $\theta=7.7°$.`]),
    part([r`BPSK hanya memakai cabang I: $u=\pm1$. Salah fasenya 30° dan tidak dibetulkan. Berapa dB amplitudo di cabang I turun? Jawab dengan bilangan positif.`, r`BPSK uses only the I branch: $u=\pm1$. Its phase error is 30° and is not corrected. By how many dB does the amplitude in the I branch drop? Answer with a positive number.`], 'dB', -20 * log10(cos(PI / 6)), [r`Yang tersisa di cabang I adalah $\cos30°=0.866$, jadi turunnya $-20\log_{10}0.866=1.25$ dB. Kalau salah fasenya 90°, sinyalnya hilang sama sekali.`, r`What is left in the I branch is $\cos30°=0.866$, so the drop is $-20\log_{10}0.866=1.25$ dB. If the phase error were 90°, the signal would vanish altogether.`]),
    part([r`Pembawa cabang I tepat, tetapi pembawa cabang Q meleset 5°: $-\sqrt2\sin(\omega_ct + 5°)$. Berapa dB daya bayangannya di bawah daya sinyalnya? Jawab dengan bilangan positif.`, r`The carrier of the I branch is right, but that of the Q branch is off by 5°: $-\sqrt2\sin(\omega_ct + 5°)$. How many dB does the power of the image lie below that of the signal? Answer with a positive number.`], 'dB', -20 * log10(tan(2.5 / deg)), [r`Dengan $\epsilon=5°$ cabang I memberi $a$ dan cabang Q memberi $b' = b\cos\epsilon - a\sin\epsilon$. Tulis $a$ dan $b$ dengan $u$ dan $\bar u$. Didapat $|\alpha| = \left|\frac{1 + e^{-j\epsilon}}2\right|=\cos\frac\epsilon2$ dan $|\beta| = \left|\frac{1 - e^{j\epsilon}}2\right|=\sin\frac\epsilon2$.

Perbandingannya $\left|\frac\beta\alpha\right| = \tan2.5°=0.0437$, yaitu 27.2 dB di bawah sinyalnya.`, r`With $\epsilon=5°$ the I branch gives $a$ and the Q branch gives $b' = b\cos\epsilon - a\sin\epsilon$. Write $a$ and $b$ in terms of $u$ and $\bar u$. This gives $|\alpha| = \left|\frac{1 + e^{-j\epsilon}}2\right|=\cos\frac\epsilon2$ and $|\beta| = \left|\frac{1 - e^{j\epsilon}}2\right|=\sin\frac\epsilon2$.

Their ratio is $\left|\frac\beta\alpha\right| = \tan2.5°=0.0437$, which is 27.2 dB below the signal.`]),
    part([r`Antena penerima bergerak menjauh sejauh 1 cm. Berapa derajat fase $u$ berubah? Jawab dengan bilangan positif.`, r`The antenna of the receiver moves away by 1 cm. By how many degrees does the phase of $u$ change? Answer with a positive number.`], '°', (360 * 5.8e9 * 0.01) / 3e8, [r`Panjang gelombangnya $\lambda=\frac c{f_c} = 5.17$ cm. Setiap $\lambda$ tambahan memutar fasenya satu putaran, jadi 1 cm memutarnya $\frac{360°}{5.17}=69.6°$.`, r`The wavelength is $\lambda=\frac c{f_c} = 5.17$ cm. Every extra $\lambda$ turns the phase by one full turn, so 1 cm turns it by $\frac{360°}{5.17}=69.6°$.`])),
];

export const COMM_DETECT_EXAMS = [

  exam('kd-x-derau', 'kd-derau', 40, ['Mengukur derau putih', 'Measuring white noise'],
    [r`Derau putih Gauss dengan rapat dua sisi $\frac{N_0}2 = 10^{-9}$ V²/Hz.`, r`White Gaussian noise with a two-sided density $\frac{N_0}2 = 10^{-9}$ V²/Hz.`], {},
    [r`Variansi keluaran filter $h$ adalah $\frac{N_0}2\int h^2dt$. $Q(\sqrt5) = 0.01267$.`, r`The output variance of a filter $h$ is $\frac{N_0}2\int h^2dt$. $Q(\sqrt5) = 0.01267$.`],
    part([r`Ia lewat RC satu kutub dengan $RC = 1$ µs. Tegangan rms keluarannya?`, r`It passes a one-pole RC filter with $RC = 1$ µs. The rms output voltage?`], 'V', sqrt(5e-4), [r`$\frac{N_0}2\int_0^\infty\frac{1}{\tau^2}e^{-2t/\tau}dt = \frac{N_0}{4\tau} = 5\cdot10^{-4}$ V².`, r`$\frac{N_0}2\int_0^\infty\frac{1}{\tau^2}e^{-2t/\tau}dt = \frac{N_0}{4\tau} = 5\cdot10^{-4}$ V².`]),
    part([r`Peluang sebuah cuplikannya melebihi 50 mV besarnya (tanda apa pun)?`, r`The chance that a sample exceeds 50 mV in magnitude (either sign)?`], '', 2 * Q(sqrt(5)), [r`$\frac{50}{22.36} = \sqrt5$, jadi $2Q(\sqrt5)$.`, r`$\frac{50}{22.36} = \sqrt5$, so $2Q(\sqrt5)$.`]),
    part([r`Korelasi (koefisien, 0 sampai 1) antara dua cuplikan berjarak 2 µs?`, r`The correlation (coefficient, 0 to 1) between two samples 2 µs apart?`], '', exp(-2), [r`$e^{-|\Delta t|/\tau}$.`, r`$e^{-|\Delta t|/\tau}$.`]),
    part([r`Dua proyeksi ortonormal $Z_1, Z_2$. Peluang $\sqrt{Z_1^2+Z_2^2} > 3\sigma$?`, r`Two orthonormal projections $Z_1, Z_2$. The chance that $\sqrt{Z_1^2+Z_2^2} > 3\sigma$?`], '', exp(-4.5), [r`$e^{-9/2}$, empat kali lebih sering daripada $2Q(3)$.`, r`$e^{-9/2}$, four times as often as $2Q(3)$.`]),
    part([r`Di 200 dimensi, simpangan baku $\|\mathbf Z\|^2$ dibagi rata-ratanya?`, r`In 200 dimensions, the standard deviation of $\|\mathbf Z\|^2$ over its mean?`], '', 0.1, [r`$\sqrt{\frac{2}{200}}$.`, r`$\sqrt{\frac{2}{200}}$.`])),
  exam('kd-x-penerima', 'kd-tebak', 50, ['Merancang penerima', 'Designing a receiver'],
    [r`Empat penerima yang terpisah, semuanya di derau Gauss.`, r`Four separate receivers, all in Gaussian noise.`], {},
    [r`Untuk vektor $\mathbf hs + \mathbf z$ dengan kovariansi $\Sigma$, SNR terbaiknya $\mathbf h^T\Sigma^{-1}\mathbf h$. $Q(1.374) = 0.0847$, $Q(1.892) = 0.0292$.`, r`For a vector $\mathbf hs + \mathbf z$ with covariance $\Sigma$ the best SNR is $\mathbf h^T\Sigma^{-1}\mathbf h$. $Q(1.374) = 0.0847$, $Q(1.892) = 0.0292$.`],
    part([r`$\pm2$ V, $\sigma^2 = 1.5$ V², dan $+2$ V hanya dikirim 30% dari waktu. Ambang MAP-nya?`, r`$\pm2$ V, $\sigma^2 = 1.5$ V², and $+2$ V is sent only 30% of the time. The MAP threshold?`], 'V', G3, [r`$\frac{\sigma^2}{2A}\ln\frac{0.7}{0.3}$.`, r`$\frac{\sigma^2}{2A}\ln\frac{0.7}{0.3}$.`]),
    part([r`Peluang salahnya?`, r`Its error probability?`], '', 0.3 * Q((2 - G3) / S15) + 0.7 * Q((2 + G3) / S15), [r`$0.3Q(1.374) + 0.7Q(1.892)$. Dengan ambang 0: $Q(1.633) = 0.0512$.`, r`$0.3Q(1.374) + 0.7Q(1.892)$. With threshold 0: $Q(1.633) = 0.0512$.`]),
    part([r`Pulsa segitiga setinggi 2 V sepanjang 3 µs, $N_0 = 10^{-6}$ V²/Hz. SNR filter cocoknya, dalam dB?`, r`A triangular pulse 2 V high and 3 µs long, $N_0 = 10^{-6}$ V²/Hz. The SNR of its matched filter, in dB?`], 'dB', dB(8), [r`$E = \frac{A^2T}3 = 4\cdot10^{-6}$, $\frac{2E}{N_0} = 8$.`, r`$E = \frac{A^2T}3 = 4\cdot10^{-6}$, $\frac{2E}{N_0} = 8$.`]),
    part([r`Pulsa kotak sepanjang $T$ dideteksi dengan RC satu kutub biasa, dicuplik di akhir pulsa. $\frac{T}{RC}$ yang memberi SNR terbesar?`, r`A box pulse of length $T$ is detected with a plain one-pole RC filter, sampled at its end. Which $\frac{T}{RC}$ gives the greatest SNR?`], '', XRC, [r`Dengan $x = \frac{T}{RC}$: SNR $= \frac{2E}{N_0}\cdot\frac{2(1-e^{-x})^2}{x}$. Turunannya nol di $e^x = 1 + 2x$.`, r`With $x = \frac{T}{RC}$: SNR $= \frac{2E}{N_0}\cdot\frac{2(1-e^{-x})^2}{x}$. Its derivative vanishes at $e^x = 1 + 2x$.`]),
    part([r`Berapa dB ruginya dibanding filter cocok?`, r`How many dB does it lose against the matched filter?`], 'dB', -dB((2 * (1 - exp(-XRC)) ** 2) / XRC), [r`$\frac{2(1-e^{-1.256})^2}{1.256} = 0.815$. Satu resistor dan satu kapasitor hampir cukup.`, r`$\frac{2(1-e^{-1.256})^2}{1.256} = 0.815$. One resistor and one capacitor are almost enough.`], 0.03),
    part([r`$r_1 = s + z_1$, $r_2 = 0.5s + z_2$, variansi derau 1, korelasi 0.6, $E[s^2] = 1$. SNR gabungan terbaiknya?`, r`$r_1 = s + z_1$, $r_2 = 0.5s + z_2$, noise variances 1, correlation 0.6, $E[s^2] = 1$. The SNR of the best combination?`], '', 0.65 / 0.64, [r`$\frac{1 - 2\cdot0.6\cdot0.5 + 0.25}{1 - 0.36}$. Hampir nggak ada untungnya: $r_2$ kebetulan membawa hampir persis $\rho$ kali sinyalnya.`, r`$\frac{1 - 2\cdot0.6\cdot0.5 + 0.25}{1 - 0.36}$. Hardly any gain: $r_2$ happens to carry almost exactly $\rho$ times the signal.`], 0.01)),
  exam('kd-x-konstelasi', 'kd-galat', 45, ['Konstelasi di 8 dB', 'Constellations at 8 dB'],
    [r`Bandingkan beberapa modulasi. $\frac{E_b}{N_0} = 8$ dB kecuali disebut lain.`, r`Compare a few modulations. $\frac{E_b}{N_0} = 8$ dB unless stated otherwise.`], {},
    [r`$Q(3.552) = 1.91\cdot10^{-4}$, $Q(2.842) = 2.24\cdot10^{-3}$, $Q(4.263) = 1.01\cdot10^{-5}$, $Q(2.515) = 5.95\cdot10^{-3}$.`, r`$Q(3.552) = 1.91\cdot10^{-4}$, $Q(2.842) = 2.24\cdot10^{-3}$, $Q(4.263) = 1.01\cdot10^{-5}$, $Q(2.515) = 5.95\cdot10^{-3}$.`],
    part([r`Galat bit BPSK?`, r`The bit error rate of BPSK?`], '', Q(sqrt(2 * E8)), [r`$Q\left(\sqrt{2\cdot6.31}\right)$.`, r`$Q\left(\sqrt{2\cdot6.31}\right)$.`]),
    part([r`Galat bit BPSK kalau ambangnya salah pasang 20% dari amplitudo?`, r`The bit error rate of BPSK if the threshold is misplaced by 20% of the amplitude?`], '', (Q(0.8 * sqrt(2 * E8)) + Q(1.2 * sqrt(2 * E8))) / 2, [r`$\frac12\left[Q(0.8\cdot3.552) + Q(1.2\cdot3.552)\right]$: enam kali lebih buruk.`, r`$\frac12\left[Q(0.8\cdot3.552) + Q(1.2\cdot3.552)\right]$: six times worse.`]),
    part([r`Galat bit DBPSK?`, r`The bit error rate of DBPSK?`], '', exp(-E8) / 2, [r`$\frac12e^{-6.31}$.`, r`$\frac12e^{-6.31}$.`]),
    part([r`Berapa dB lebih mahal 8-PSK daripada QPSK, per bit di SNR tinggi?`, r`How many dB dearer is 8-PSK than QPSK, per bit at high SNR?`], 'dB', dB(1 / (3 * sin(PI / 8) ** 2)), [r`$d^2 = 4\cdot3E_b\sin^2\frac\pi8 = 1.757E_b$ lawan $4E_b$.`, r`$d^2 = 4\cdot3E_b\sin^2\frac\pi8 = 1.757E_b$ against $4E_b$.`]),
    part([r`Galat **simbol** 16-QAM yang tepat di $\frac{E_s}{N_0} = 15$ dB?`, r`The exact **symbol** error rate of 16-QAM at $\frac{E_s}{N_0} = 15$ dB?`], '', 1 - (1 - PQ) ** 2, [r`$p = \frac32Q\left(\sqrt{\frac{3\cdot31.6}{15}}\right)$, $1 - (1-p)^2$.`, r`$p = \frac32Q\left(\sqrt{\frac{3\cdot31.6}{15}}\right)$, $1 - (1-p)^2$.`]),
    part([r`Konstelasi besar di kisi segi enam alih-alih kisi persegi, dengan jarak dan batas lingkaran yang sama. Berapa dB energinya lebih hemat?`, r`A large constellation on a hexagonal grid instead of a square one, with equal distance and the same round outline. How many dB of energy does it save?`], 'dB', dB(2 / sqrt(3)), [r`Luas per titik $\frac{\sqrt3}2d^2$ lawan $d^2$. Untuk jumlah titik yang sama luasnya, jadi energinya, turun $\frac{\sqrt3}2$.`, r`The area per point is $\frac{\sqrt3}2d^2$ against $d^2$. For equal numbers of points the area, and so the energy, drops by $\frac{\sqrt3}2$.`], 0.01)),
  exam('kd-x-kapasitas', 'kd-kapasitas', 50, ['Lima kanal', 'Five channels'],
    [r`Hitung batas untuk kanal yang berbeda-beda.`, r`Find the limits of a variety of channels.`], {},
    [r`Untuk kanal Z tulis $I = h(q(1-p)) - qh(p)$ dan turunkan terhadap $q$. Menuang air: cek dulu kanal mana yang kering.`, r`For the Z channel write $I = h(q(1-p)) - qh(p)$ and differentiate in $q$. For water pouring, first check which channels stay dry.`],
    part([r`Kanal Z: 0 selalu sampai benar, 1 berubah jadi 0 dengan peluang $\frac12$. Kapasitasnya, dalam bit?`, r`The Z channel: 0 always arrives correctly, 1 turns into 0 with probability $\frac12$. Its capacity, in bits?`], '', log2(1.25), [r`$I = h(\frac q2) - q$. $\frac12\log_2\frac{1-q/2}{q/2} = 1$, jadi $q = \frac25$ dan $C = \log_2\frac54$.`, r`$I = h(\frac q2) - q$. $\frac12\log_2\frac{1-q/2}{q/2} = 1$, so $q = \frac25$ and $C = \log_2\frac54$.`]),
    part([r`Dua BSC dengan $p = 0.1$ berurutan, tanpa pengolahan di tengah. Kapasitasnya?`, r`Two BSCs with $p = 0.1$ in a row, with no processing in between. The capacity?`], '', 1 - h2(0.18), [r`$p' = 2\cdot0.1\cdot0.9 = 0.18$. Dengan penyandian ulang di tengah tetap 0.531.`, r`$p' = 2\cdot0.1\cdot0.9 = 0.18$. With decoding and re-encoding in between it stays 0.531.`]),
    part([r`Wahana antariksa: daya terima $2\cdot10^{-19}$ W, derau $N_0 = 2.76\cdot10^{-22}$ W/Hz (20 K). Laju terbesar dengan pita 1 kHz, dalam bit/s?`, r`A spacecraft: received power $2\cdot10^{-19}$ W, noise $N_0 = 2.76\cdot10^{-22}$ W/Hz (20 K). The largest rate with 1 kHz of bandwidth, in bit/s?`], '', 1000 * log2(1 + 2e-19 / 2.76e-19), [r`SNR $= 0.725$, $1000\log_21.725$.`, r`SNR $= 0.725$, $1000\log_21.725$.`]),
    part([r`Dan dengan pita tak hingga?`, r`And with infinite bandwidth?`], '', 2e-19 / 2.76e-22 / log(2), [r`$\frac{P}{N_0\ln2}$: hanya 33% lebih banyak.`, r`$\frac{P}{N_0\ln2}$: only 33% more.`]),
    part([r`$\frac{E_b}{N_0}$ terkecil untuk 3 bit/s/Hz, dalam dB?`, r`The least $\frac{E_b}{N_0}$ for 3 bit/s/Hz, in dB?`], 'dB', dB(7 / 3), [r`$\frac{2^3-1}{3}$.`, r`$\frac{2^3-1}{3}$.`]),
    part([r`Tiga kanal Gauss sejajar dengan derau 1, 2, dan 6, daya total 5. Kapasitas totalnya, dalam bit per pemakaian?`, r`Three parallel Gaussian channels with noise 1, 2 and 6, total power 5. The total capacity, in bits per use?`], '', 1.5, [r`Dengan tiga kanal $\nu = \frac{14}3 < 6$: yang ketiga kering. $\nu = 4$, daya 3 dan 2: $\frac12\log_24 + \frac12\log_22$.`, r`With all three $\nu = \frac{14}3 < 6$: the third stays dry. $\nu = 4$, powers 3 and 2: $\frac12\log_24 + \frac12\log_22$.`])),
];

export const COMM_CODE_EXAMS = [
  exam('kd-x-golay', 'kd-linear', 45, ['Dari Hamming ke Golay', 'From Hamming to Golay'],
    [r`Kode Hamming (15, 11) punya kolom $H$ ke-$i$ sama dengan $i$ dalam biner. Kode Golay (23, 12) berjarak 7. Kode $C$ berpanjang 6 dibangkitkan 100110, 010011, 001101.`, r`The (15, 11) Hamming code has column $i$ of $H$ equal to $i$ in binary. The Golay code (23, 12) has distance 7. A code $C$ of length 6 is generated by 100110, 010011, 001101.`], {},
    [r`Daftar kedelapan kata $C$. Kalau kode dipakai untuk mendeteksi saja, galat lolos tepat saat polanya kata kode.`, r`List all eight words of $C$. If a code is used only for detection, an error passes exactly when its pattern is a codeword.`],
    part([r`Hamming (15, 11): yang diterima berisi 1 tepat di posisi 2, 5, 9, 11, 14, 15. Posisi yang salah?`, r`Hamming (15, 11): the received word has ones exactly at positions 2, 5, 9, 11, 14, 15. Which position is wrong?`], '', 4, [r`$2\oplus5\oplus9\oplus11\oplus14\oplus15$.`, r`$2\oplus5\oplus9\oplus11\oplus14\oplus15$.`], 0),
    part([r`Peluang bloknya rusak setelah koreksi, untuk $p = 0.02$?`, r`The chance that its block is damaged after correction, for $p = 0.02$?`], '', 1 - 0.98 ** 15 - 15 * 0.02 * 0.98 ** 14, [r`Dua galat atau lebih: $1 - 0.98^{15} - 15\cdot0.02\cdot0.98^{14}$.`, r`Two or more errors: $1 - 0.98^{15} - 15\cdot0.02\cdot0.98^{14}$.`]),
    part([r`Banyak kata $C$ yang berbobot 4?`, r`How many words of $C$ have weight 4?`], '', 3, [r`Pembangkitnya berbobot 3, jumlah berpasangan 110101, 101011, 011110 berbobot 4, jumlah ketiganya 111000 berbobot 3.`, r`The generators have weight 3, the pairwise sums 110101, 101011, 011110 weight 4, and the sum of all three, 111000, weight 3.`], 0),
    part([r`Banyak titik di satu bola berjari-jari 3 di $\mathbb F_2^{23}$?`, r`The number of points in one ball of radius 3 in $\mathbb F_2^{23}$?`], '', 2048, [r`$1 + 23 + 253 + 1771 = 2^{11}$, dan $2^{12}\cdot2^{11} = 2^{23}$: Golay sempurna.`, r`$1 + 23 + 253 + 1771 = 2^{11}$, and $2^{12}\cdot2^{11} = 2^{23}$: the Golay code is perfect.`], 0),
    part([r`Penguatan kode Golay dengan keputusan lunak di SNR tinggi?`, r`The coding gain of the Golay code with soft decisions at high SNR?`], 'dB', dB((12 / 23) * 7), [r`$10\log(Rd)$.`, r`$10\log(Rd)$.`]),
    part([r`Hamming (7, 4) dipakai untuk **mendeteksi** saja di $p = 0.05$. Peluang galat yang lolos?`, r`Hamming (7, 4) is used for **detection** only at $p = 0.05$. The chance of an undetected error?`], '', 7 * 0.05 ** 3 * 0.95 ** 4 + 7 * 0.05 ** 4 * 0.95 ** 3 + 0.05 ** 7, [r`Bobotnya $A_3 = A_4 = 7$, $A_7 = 1$: $7p^3q^4 + 7p^4q^3 + p^7$.`, r`Its weights are $A_3 = A_4 = 7$, $A_7 = 1$: $7p^3q^4 + 7p^4q^3 + p^7$.`])),
  exam('kd-x-viterbi', 'kd-viterbi', 55, ['Trellis di mana-mana', 'Trellises everywhere'],
    [r`Kode $A$ = (7, 5) laju $\frac12$. Kode $B$ = (7, 7, 5) laju $\frac13$ dengan register yang sama. Keduanya mulai dan berakhir di 00.`, r`Code $A$ = (7, 5) of rate $\frac12$. Code $B$ = (7, 7, 5) of rate $\frac13$ with the same register. Both start and end in 00.`], {},
    [r`Untuk kanal bergema, bandingkan $\|h * e\|^2$ untuk pola beda $e$ yang pendek, dengan $e_k \in \{0, \pm2\}$.`, r`For the echo channel compare $\|h * e\|^2$ for short difference patterns $e$, with $e_k \in \{0, \pm2\}$.`],
    part([r`Jarak bebas kode $B$?`, r`The free distance of code $B$?`], '', 8, [r`Setiap jalan mulai dan berakhir dengan cabang berbobot 3. Di tengahnya, langsung dari 10 ke 01 berbobot 2, dan lewat 11 berbobot $1 + 1$. Keduanya 8.`, r`Every path starts and ends with a branch of weight 3. In between, going straight from 10 to 01 has weight 2, and going through 11 has $1 + 1$. Both give 8.`], 0),
    part([r`Penguatan kode $B$ dengan keputusan lunak?`, r`The coding gain of code $B$ with soft decisions?`], 'dB', dB(8 / 3), [r`$10\log\frac83$, hanya 0.3 dB lebih baik dari $A$ untuk 50% pita tambahan.`, r`$10\log\frac83$, only 0.3 dB better than $A$ for 50% more bandwidth.`]),
    part([r`Kode $A$: diterima 11 00 11 11 01 11 11. Baca lima bit pesan yang paling mungkin sebagai bilangan biner. Nilainya dalam desimal?`, r`Code $A$: received 11 00 11 11 01 11 11. Read the five most likely message bits as a binary number. Its decimal value?`], '', 19, [r`Pesan 10011 menghasilkan 11 10 11 11 01 01 11, berjarak 2. Jarak bebasnya 5, jadi nggak ada yang lebih dekat.`, r`The message 10011 gives 11 10 11 11 01 01 11, at distance 2. The free distance is 5, so nothing is closer.`], 0),
    part([r`Kode $A$: banyak jalan berbobot 9 yang meninggalkan 00 lalu kembali?`, r`Code $A$: how many paths of weight 9 leave 00 and return?`], '', 16, [r`$\frac{D^5}{1-2D}$: koefisien $D^9$ adalah $2^4$.`, r`$\frac{D^5}{1-2D}$: the coefficient of $D^9$ is $2^4$.`], 0),
    part([r`Kanal $r_k = 0.5x_k + x_{k-1} + 0.5x_{k-2} + z_k$, $x = \pm1$. Berapa dB ruginya deteksi barisan terbaik dibanding satu simbol yang dikirim sendirian?`, r`The channel $r_k = 0.5x_k + x_{k-1} + 0.5x_{k-2} + z_k$, $x = \pm1$. How many dB does the best sequence detector lose against a symbol sent on its own?`], 'dB', dB(1.5), [r`Sendirian $\|h * e\|^2 = 4\cdot1.5 = 6$. Pola $(2, -2)$: $4\left\|(0.5, 0.5, -0.5, -0.5)\right\|^2 = 4$.`, r`Alone: $\|h * e\|^2 = 4\cdot1.5 = 6$. The pattern $(2, -2)$: $4\left\|(0.5, 0.5, -0.5, -0.5)\right\|^2 = 4$.`])),
  exam('kd-x-arq', 'kd-crc', 45, ['Sambungan jarak jauh', 'A long-distance link'],
    [r`Sambungan 10 Mbit/s dengan bingkai 10 000 bit. Jawaban kembali 25 ms setelah bingkai selesai dikirim. Bingkai hilang 2% dari waktu.`, r`A 10 Mbit/s link with frames of 10 000 bits. An answer returns 25 ms after the frame has been sent. Frames are lost 2% of the time.`], {},
    [r`Setiap tempat di jendela *selective repeat* bekerja seperti satu *stop-and-wait* sendiri.`, r`Every slot in a selective repeat window works like a stop-and-wait of its own.`],
    part([r`Data 10110101, generator 10011. Sisanya dalam desimal?`, r`Data 10110101, generator 10011. The remainder, in decimal?`], '', 14, [r`Bagi 101101010000 dengan 10011: sisanya 1110.`, r`Divide 101101010000 by 10011: the remainder is 1110.`], 0),
    part([r`$g = x^5 + x^2 + 1$. Bingkai terpanjang (dalam bit) yang semua galat gandanya tertangkap?`, r`$g = x^5 + x^2 + 1$. The longest frame (in bits) in which every double error is caught?`], '', 31, [r`$g$ tak tereduksi dan 31 prima, jadi orde $x$ pasti 31. Dua galat berjarak paling jauh 30.`, r`$g$ is irreducible and 31 is prime, so $x$ must have order 31. Two errors are at most 30 apart.`], 0),
    part([r`Efisiensi *stop-and-wait*, dalam persen?`, r`The efficiency of stop-and-wait, in percent?`], '%', 98 / 26, [r`$T_f = 1$ ms, $a = 25$, $\frac{0.98}{26}$.`, r`$T_f = 1$ ms, $a = 25$, $\frac{0.98}{26}$.`]),
    part([r`*Go-back-N* dengan jendela penuh, dalam persen?`, r`Go-back-N with a full window, in percent?`], '%', 98 / 1.5, [r`$\frac{1-P}{1+aP}$.`, r`$\frac{1-P}{1+aP}$.`]),
    part([r`*Selective repeat* dengan jendela 16, dalam persen?`, r`Selective repeat with a window of 16, in percent?`], '%', (98 * 16) / 26, [r`$\frac{16}{26}\cdot0.98$: kalah dari *go-back-N* yang jendelanya penuh.`, r`$\frac{16}{26}\cdot0.98$: it loses to go-back-N with a full window.`]),
    part([r`Untuk radio dengan galat bit $10^{-4}$ dan kepala bingkai 320 bit: panjang data yang memaksimalkan bagian berguna, dalam bit?`, r`For a radio link with a bit error rate of $10^{-4}$ and a 320-bit header: the data length that maximises the useful share, in bits?`], '', BEST, [r`$L(L+320) = \frac{320}{10^{-4}}$.`, r`$L(L+320) = \frac{320}{10^{-4}}$.`])),
  exam('kd-x-kereta', 'kd-nirkabel', 45, ['Sinyal di kereta cepat', 'Signal on a fast train'],
    [r`Kereta 300 km/jam, pembawa 3.5 GHz, kanal Rayleigh, $c = 3\cdot10^8$ m/s.`, r`A train at 300 km/h, a 3.5 GHz carrier, a Rayleigh channel, $c = 3\cdot10^8$ m/s.`], {},
    [r`Jumlah dua daya eksponensial bebas berkerapatan $xe^{-x}$.`, r`The sum of two independent exponential powers has density $xe^{-x}$.`],
    part([r`Geseran Doppler terbesar?`, r`The largest Doppler shift?`], 'Hz', ((300 / 3.6) * 3.5e9) / 3e8, [r`$\frac{v}{c}f_c$. Kanalnya berubah setiap setengah milidetik.`, r`$\frac{v}{c}f_c$. The channel changes every half millisecond.`]),
    part([r`Sambungan putus kalau dayanya 15 dB di bawah rata-rata. Peluangnya, dalam persen?`, r`The link breaks when the power is 15 dB below its mean. The chance, in percent?`], '%', 100 * (1 - exp(-M15)), [r`$1 - e^{-0.0316}$.`, r`$1 - e^{-0.0316}$.`]),
    part([r`Dua antena bebas, daya keduanya **dijumlahkan**, ambang yang sama. Peluang putusnya, dalam persen?`, r`Two independent antennas, their powers **added**, the same threshold. The outage probability, in percent?`], '%', 100 * (1 - exp(-M15) * (1 + M15)), [r`$1 - e^{-x}(1+x) \approx \frac{x^2}2$. Memilih yang terkuat saja memberi $x^2$, dua kali lebih buruk.`, r`$1 - e^{-x}(1+x) \approx \frac{x^2}2$. Merely picking the stronger gives $x^2$, twice as bad.`]),
    part([r`Rata-rata galat bit BPSK di SNR rata-rata 15 dB?`, r`The mean bit error rate of BPSK at a mean SNR of 15 dB?`], '', (1 - sqrt(1 / (1 + M15))) / 2, [r`$\frac12\left(1 - \sqrt{\frac{\bar\gamma}{1+\bar\gamma}}\right)$, $\bar\gamma = 31.6$.`, r`$\frac12\left(1 - \sqrt{\frac{\bar\gamma}{1+\bar\gamma}}\right)$, $\bar\gamma = 31.6$.`]),
    part([r`Cadangan daya (margin) yang dibutuhkan satu antena untuk peluang putus 1%?`, r`The power margin a single antenna needs for a 1% outage?`], 'dB', -dB(-log(0.99)), [r`$x = -\ln0.99 = 0.01005$.`, r`$x = -\ln0.99 = 0.01005$.`]),
    part([r`CDMA dengan 64 chip per bit dan 9 pengguna yang sama kuat, tanpa derau termal. SNR setelah korelator?`, r`CDMA with 64 chips per bit and 9 equally strong users, without thermal noise. The SNR after the correlator?`], 'dB', dB(8), [r`$\frac{N}{K-1} = \frac{64}8$.`, r`$\frac{N}{K-1} = \frac{64}8$.`])),
];

export const COMM_OLYMPIAD = [
  exam('kd-x-pesan', 'kd-crc', 70, ['Kabel yang dibajak', 'Hijacked wires'],
    [r`Seorang pengirim mengirim pesan kepada penerima lewat 31 kabel. Setiap kali ia mengirim satu **paket** berisi 31 bit, satu bit di setiap kabel.

Seorang penyusup menguasai 15 dari 31 kabel itu. Kabel yang dikuasainya sama selama seluruh pengiriman. Di kabel-kabel itu ia boleh mengubah setiap bit sesukanya, dan ia tahu isi paketnya. Bit di 16 kabel yang lain selalu sampai dengan benar.

Pengirim **tahu** kabel mana yang dibajak. Penerima **tidak tahu**. Sebelum pengiriman, keduanya boleh menyepakati sebuah cara. Penerima mendapat semua paket, dan dari situ ia harus bisa menemukan pesannya dengan pasti, apa pun yang dilakukan penyusup.

Pesannya terdiri dari paling banyak 1024 bit. Yang dicari adalah cara dengan paket sesedikit mungkin. Di lombanya nilai penuh diberikan untuk paling banyak 66 paket. Soal ini menuntunmu ke cara itu dalam lima langkah.`, r`A sender sends a message to a receiver over 31 wires. Each time they send one **packet** of 31 bits, one bit on each wire.

An intruder controls 15 of these 31 wires. The wires under control are the same during the whole transmission. On these wires the intruder may change every bit at will, and knows the contents of the packets. The bits on the other 16 wires always arrive correctly.

The sender **knows** which wires are hijacked. The receiver does **not**. Before the transmission the two may agree on a method. The receiver gets all packets, and must be able to find the message from them with certainty, whatever the intruder does.

The message has at most 1024 bits. We look for a method with as few packets as possible. In the contest full marks were given for at most 66 packets. This problem leads you to that method in five steps.`],
    { source: { name: 'IOI 2024, Message (ditulis ulang, dibagi menjadi langkah-langkah)', url: 'https://ioinformatics.org/files/ioi2024problem2.pdf' } },
    [r`Kabel yang baik satu lebih banyak daripada yang dibajak. Biarkan setiap kabel baik menunjuk ke kabel baik berikutnya, secara melingkar. Kabel yang dibajak boleh menunjuk ke mana saja, tetapi lingkaran apa yang tidak bisa mereka buat?`, r`There is one more good wire than hijacked ones. Let every good wire point to the next good wire, going round in a circle. Hijacked wires may point anywhere, but which circle can they not make?`],
    part([r`Cara paling sederhana: isi seluruh paket dengan 31 salinan dari satu bit pesan. Penerima memilih nilai yang paling banyak muncul. Berapa paket yang diperlukan untuk 1024 bit?`, r`The simplest method: fill a whole packet with 31 copies of one bit of the message. The receiver takes the value that appears most often. How many packets are needed for 1024 bits?`], '', 1024, [r`Paling sedikit 16 dari 31 salinan sampai dengan benar, dan penyusup mengubah paling banyak 15. Jadi suara terbanyak selalu benar. Setiap paket membawa satu bit, jadi diperlukan 1024 paket. Cara ini aman, tetapi sangat boros.`, r`At least 16 of the 31 copies arrive correctly, and the intruder changes at most 15. So the majority is always right. Every packet carries one bit, so 1024 packets are needed. This method is safe but very wasteful.`], 0),
    part([r`Lebih baik: kirim dahulu, dengan cara (a), satu bit untuk setiap kabel yang mengatakan apakah kabel itu baik. Setelah itu penerima tahu 16 kabel yang baik, dan pesannya dikirim hanya lewat kabel-kabel itu. Berapa paket seluruhnya?`, r`Better: first send, with the method of (a), one bit for each wire that says whether this wire is good. Afterwards the receiver knows the 16 good wires, and the message is sent only over these. How many packets are there in all?`], '', 95, [r`Daftar itu berisi 31 bit, jadi 31 paket. Lalu setiap paket membawa 16 bit pesan: $\frac{1024}{16}=64$ paket. Jumlahnya 95.`, r`The list has 31 bits, so 31 packets. Then every packet carries 16 bits of the message: $\frac{1024}{16}=64$ packets. The total is 95.`], 0),
    part([r`Sekarang daftar itu dikirim dengan cara lain. Bayangkan kabelnya tersusun melingkar. Setiap kabel baik menulis jarak $d$ ke kabel baik berikutnya sebagai $d-1$ angka nol lalu sebuah angka satu, satu bit per paket. Berapa jumlah bit yang dipakai semua kabel baik untuk itu?`, r`Now the list is sent in another way. Imagine the wires arranged in a circle. Each good wire writes the distance $d$ to the next good wire as $d-1$ zeros followed by a one, one bit per packet. How many bits do all good wires use for this in total?`], '', 31, [r`Sebuah kabel dengan jarak $d$ memakai $d$ bit. Kalau kita berjalan dari kabel baik ke kabel baik berikutnya sampai kembali ke awal, kita mengelilingi lingkaran tepat satu kali. Jadi jumlah semua jarak itu selalu 31, kabel mana pun yang dibajak.`, r`A wire with the distance $d$ uses $d$ bits. If we go from each good wire to the next until we are back at the start, we go around the circle exactly once. So the sum of all these distances is always 31, whichever wires are hijacked.`], 0),
    part([r`Penerima membaca sebuah jarak dari **setiap** kabel, juga dari yang dibajak, dan mengikuti penunjuk-penunjuk itu sampai ia menemukan lingkaran. Berapa panjang terbesar sebuah lingkaran yang **tidak** memuat kabel baik?`, r`The receiver reads a distance from **every** wire, including the hijacked ones, and follows these pointers until circles appear. What is the greatest length of a circle that contains **no** good wire?`], '', 15, [r`Penunjuk sebuah kabel baik selalu menuju kabel baik. Jadi siapa pun yang sampai di sebuah kabel baik akan berputar di lingkaran 16 kabel baik, dan tidak pernah keluar. Lingkaran lain hanya bisa terdiri dari kabel yang dibajak, dan itu hanya ada 15.

Jadi penerima mencari lingkaran dengan panjang 16. Lingkaran itu ada tepat satu, dan anggotanya persis semua kabel yang baik. Penerima sekarang tahu apa yang tadinya hanya diketahui pengirim. $\blacksquare$`, r`The pointer of a good wire always leads to a good wire. So whoever arrives at a good wire goes round in the circle of the 16 good wires and never leaves it. Any other circle can only consist of hijacked wires, and there are only 15 of them.

So the receiver looks for a circle of length 16. There is exactly one, and its members are precisely all the good wires. The receiver now knows what only the sender knew before. $\blacksquare$`], 0),
    part([r`Bit yang tersisa di kabel-kabel baik membawa pesannya. Setelah pesan itu ditulis sebuah penanda akhir: satu angka 1, lalu angka 0 sampai paketnya penuh. Berapa paket yang cukup untuk 1024 bit?`, r`The remaining bits on the good wires carry the message. After the message an end marker is written: a 1, then zeros until the packets are full. How many packets are enough for 1024 bits?`], '', 66, [r`Yang harus dimuat di kabel baik: 31 bit penunjuk dari (c), 1024 bit pesan, dan paling sedikit 1 bit penanda. Jumlahnya 1056 bit, dan setiap paket punya tempat untuk 16:

$$\frac{1024+31+1}{16}=66$$

Hasilnya pas tanpa sisa, dan sama dengan batas untuk nilai penuh.

Satu hal harus diperiksa: jarak terbesar yang mungkin 16, kalau ke-15 kabel yang dibajak bersebelahan. Penunjuknya memerlukan 16 paket, dan itu masih muat.`, r`The good wires must hold the 31 pointer bits of (c), the 1024 bits of the message, and at least 1 marker bit. Together these are 1056 bits, and every packet has room for 16:

$$\frac{1024+31+1}{16}=66$$

It fits with nothing left over, and it is the limit for full marks.

One thing must be checked: the largest possible distance is 16, if all 15 hijacked wires are adjacent. Its pointer needs 16 packets, which still fits.`], 0),
    part([r`Dalam 66 paket itu, 16 kabel baik mengangkut $66\cdot16$ bit. Berapa persen di antaranya yang benar-benar pesan?`, r`In these 66 packets the 16 good wires carry $66\cdot16$ bits. What percentage of them is actual message?`], '%', 102400 / 1056, [r`$\frac{1024}{1056}=97\%$. Kalaupun penerima sejak awal tahu kabel yang baik, tidak mungkin lebih dari 16 bit pesan per paket. Jadi ketidaktahuan penerima hampir tidak menambah biaya. Untuk pesan yang makin panjang, bagian yang hilang bahkan menuju nol.`, r`$\frac{1024}{1056}=97\%$. Even if the receiver knew the good wires from the start, no more than 16 message bits per packet would be possible. So the receiver's ignorance costs almost nothing. For longer and longer messages the lost share even tends to zero.`])),
];
