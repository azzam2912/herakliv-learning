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
    [r`**Derau putih** punya kerapatan daya yang sama di semua frekuensi. Di soal ini kerapatannya, kalau frekuensi positif dan negatif dihitung terpisah, adalah $\frac{N_0}2 = 10^{-9}$ V²/Hz, dan sebarannya Gauss.

Kalau derau itu lewat filter dengan respons impuls $h(t)$, keluarannya Gauss dengan rata-rata nol dan variansi

$$\sigma^2=\frac{N_0}2\int h^2(t)\,dt$$

Di tiga pertanyaan pertama filternya sebuah RC satu kutub dengan $\tau=RC = 1$ µs, jadi $h(t)=\frac1\tau e^{-t/\tau}$ untuk $t\ge0$.

Dua pertanyaan terakhir tentang **proyeksi**. Derau itu dikalikan dengan fungsi-fungsi ortonormal $\phi_1,\phi_2,\dots$ dan diintegralkan. Hasilnya $Z_1,Z_2,\dots$ saling bebas, dan masing-masing Gauss dengan rata-rata nol dan variansi $\sigma^2$ yang sama.

$Q(x)$ adalah peluang bahwa variabel Gauss baku melebihi $x$. Diketahui $Q(\sqrt5) = 0.01267$.`, r`**White noise** has the same power density at all frequencies. In this problem that density, counting positive and negative frequencies separately, is $\frac{N_0}2 = 10^{-9}$ V²/Hz, and its distribution is Gaussian.

If the noise passes a filter with impulse response $h(t)$, the output is Gaussian with mean zero and variance

$$\sigma^2=\frac{N_0}2\int h^2(t)\,dt$$

In the first three questions the filter is a one-pole RC with $\tau=RC = 1$ µs, so $h(t)=\frac1\tau e^{-t/\tau}$ for $t\ge0$.

The last two questions are about **projections**. The noise is multiplied by orthonormal functions $\phi_1,\phi_2,\dots$ and integrated. The results $Z_1,Z_2,\dots$ are independent, and each is Gaussian with mean zero and the same variance $\sigma^2$.

$Q(x)$ is the probability that a standard Gaussian variable exceeds $x$. It is given that $Q(\sqrt5) = 0.01267$.`], {},
    [r`Hitung dulu simpangan baku keluaran filternya, lalu ukur setiap ambang dalam simpangan baku.`, r`First find the standard deviation of the filter output, and then measure every threshold in standard deviations.`],
    part([r`Berapa tegangan rms di keluaran filter RC?`, r`What is the rms voltage at the output of the RC filter?`], 'V', sqrt(5e-4), [r`$\sigma^2=\frac{N_0}2\int_0^\infty\frac{1}{\tau^2}e^{-2t/\tau}dt = \frac{N_0}2\cdot\frac1{2\tau} = \frac{10^{-9}}{2\cdot10^{-6}}=5\cdot10^{-4}$ V². Akarnya 22.4 mV.`, r`$\sigma^2=\frac{N_0}2\int_0^\infty\frac{1}{\tau^2}e^{-2t/\tau}dt = \frac{N_0}2\cdot\frac1{2\tau} = \frac{10^{-9}}{2\cdot10^{-6}}=5\cdot10^{-4}$ V². Its root is 22.4 mV.`]),
    part([r`Keluaran itu dicuplik sekali. Berapa peluang bahwa besarnya melebihi 50 mV, dengan tanda apa pun?`, r`That output is sampled once. What is the probability that its magnitude exceeds 50 mV, with either sign?`], '', 2 * Q(sqrt(5)), [r`$\frac{50}{22.36} = 2.236=\sqrt5$ simpangan baku. Kedua ekornya bersama $2Q(\sqrt5)=0.0253$.`, r`$\frac{50}{22.36} = 2.236=\sqrt5$ standard deviations. The two tails together are $2Q(\sqrt5)=0.0253$.`]),
    part([r`Dua cuplikan diambil dengan jarak 2 µs. Berapa koefisien korelasinya, dari 0 sampai 1?`, r`Two samples are taken 2 µs apart. What is their correlation coefficient, from 0 to 1?`], '', exp(-2), [r`Autokorelasi keluarannya $\frac{N_0}2\int h(t)h(t+\Delta t)\,dt=\sigma^2e^{-|\Delta t|/\tau}$. Koefisiennya $e^{-2}=0.135$, jadi setelah dua konstanta waktu kedua cuplikan hampir tidak berhubungan lagi.`, r`The autocorrelation of the output is $\frac{N_0}2\int h(t)h(t+\Delta t)\,dt=\sigma^2e^{-|\Delta t|/\tau}$. The coefficient is $e^{-2}=0.135$, so after two time constants the samples are almost unrelated.`]),
    part([r`Ambil dua proyeksi ortonormal, $Z_1$ dan $Z_2$. Berapa peluang bahwa $\sqrt{Z_1^2+Z_2^2} > 3\sigma$?`, r`Take two orthonormal projections, $Z_1$ and $Z_2$. What is the probability that $\sqrt{Z_1^2+Z_2^2} > 3\sigma$?`], '', exp(-4.5), [r`Kerapatan gabungannya hanya bergantung pada jarak $\rho$ dari asal. Dalam koordinat kutub

$$\int_{3\sigma}^\infty\frac\rho{\sigma^2}e^{-\rho^2/2\sigma^2}d\rho=e^{-9/2}=0.0111$$

Itu empat kali lebih sering daripada satu variabel yang besarnya melebihi $3\sigma$, $2Q(3)=0.0027$.`, r`The joint density depends only on the distance $\rho$ from the origin. In polar coordinates

$$\int_{3\sigma}^\infty\frac\rho{\sigma^2}e^{-\rho^2/2\sigma^2}d\rho=e^{-9/2}=0.0111$$

That is four times as often as a single variable exceeds $3\sigma$ in size, $2Q(3)=0.0027$.`]),
    part([r`Sekarang ambil 200 proyeksi, dan sebut $S=Z_1^2+\dots+Z_{200}^2$. Berapa simpangan baku $S$ dibagi rata-ratanya?`, r`Now take 200 projections, and call $S=Z_1^2+\dots+Z_{200}^2$. What is the standard deviation of $S$ divided by its mean?`], '', 0.1, [r`Rata-rata $S$ adalah $200\sigma^2$. Variansi satu $Z^2$ adalah $2\sigma^4$, jadi simpangan baku $S$ adalah $\sqrt{400}\,\sigma^2=20\sigma^2$. Perbandingannya $\sqrt{\frac{2}{200}}=0.1$.

Di dimensi yang tinggi panjang vektor derau hampir selalu sama. Batas kapasitas Shannon berdiri di atas kenyataan ini.`, r`The mean of $S$ is $200\sigma^2$. The variance of one $Z^2$ is $2\sigma^4$, so the standard deviation of $S$ is $\sqrt{400}\,\sigma^2=20\sigma^2$. The ratio is $\sqrt{\frac{2}{200}}=0.1$.

In many dimensions the length of a noise vector is almost always the same. Shannon's capacity limit rests on this fact.`])),

  exam('kd-x-penerima', 'kd-tebak', 50, ['Merancang penerima', 'Designing a receiver'],
    [r`Soal ini tentang tiga penerima yang terpisah, semuanya di derau Gauss dengan rata-rata nol.

**Penerima 1** (pertanyaan 1 dan 2) menerima satu tegangan $r=\pm A+z$ dengan $A=2$ V dan variansi derau $\sigma^2 = 1.5$ V². Nilai $+2$ V hanya dikirim 30% dari waktu, dan $-2$ V 70%. Penerimanya MAP: ia memilih yang paling mungkin setelah melihat $r$, jadi ia membandingkan $r$ dengan sebuah ambang.

**Penerima 2** (pertanyaan 3 sampai 5) mendeteksi sebuah pulsa dalam derau putih dengan kerapatan dua sisi $\frac{N_0}2$. Ukurannya adalah SNR di saat pencuplikan: kuadrat sinyal dibagi variansi derau. Yang terbaik adalah **filter cocok**, dan SNR-nya $\frac{2E}{N_0}$, dengan $E$ energi pulsa.

**Penerima 3** (pertanyaan 6) punya dua antena: $r_1 = s + z_1$ dan $r_2 = 0.5s + z_2$. Kedua derau punya variansi 1, tetapi saling berhubungan dengan koefisien korelasi 0.6. Lambangnya punya $E[s^2] = 1$.

$Q(x)$ adalah peluang bahwa variabel Gauss baku melebihi $x$. Diketahui $Q(1.374) = 0.0847$ dan $Q(1.892) = 0.0292$.`, r`This problem is about three separate receivers, all in Gaussian noise of mean zero.

**Receiver 1** (questions 1 and 2) receives one voltage $r=\pm A+z$ with $A=2$ V and noise variance $\sigma^2 = 1.5$ V². The value $+2$ V is sent only 30% of the time, and $-2$ V 70%. It is a MAP receiver: it chooses what is most likely after seeing $r$, so it compares $r$ with a threshold.

**Receiver 2** (questions 3 to 5) detects a pulse in white noise of two-sided density $\frac{N_0}2$. Its measure is the SNR at the moment of sampling: the square of the signal divided by the variance of the noise. The best is the **matched filter**, and its SNR is $\frac{2E}{N_0}$, with $E$ the energy of the pulse.

**Receiver 3** (question 6) has two antennas: $r_1 = s + z_1$ and $r_2 = 0.5s + z_2$. Both noises have variance 1, but they are related, with a correlation coefficient of 0.6. The symbol has $E[s^2] = 1$.

$Q(x)$ is the probability that a standard Gaussian variable exceeds $x$. It is given that $Q(1.374) = 0.0847$ and $Q(1.892) = 0.0292$.`], {},
    [r`Untuk vektor $\mathbf r=\mathbf hs + \mathbf z$ dengan kovariansi derau $\Sigma$, SNR dari kombinasi yang terbaik adalah $\mathbf h^T\Sigma^{-1}\mathbf h$.`, r`For a vector $\mathbf r=\mathbf hs + \mathbf z$ with noise covariance $\Sigma$, the SNR of the best combination is $\mathbf h^T\Sigma^{-1}\mathbf h$.`],
    part([r`Berapa ambang penerima 1?`, r`What is the threshold of receiver 1?`], 'V', G3, [r`Di ambang $0.3\,e^{-(r-A)^2/2\sigma^2}=0.7\,e^{-(r+A)^2/2\sigma^2}$. Ambil logaritmanya: $\frac{2Ar}{\sigma^2}=\ln\frac{0.7}{0.3}$.

$r=\frac{\sigma^2}{2A}\ln\frac{0.7}{0.3}=0.318$ V. Ambangnya bergeser ke arah lambang yang lebih jarang.`, r`At the threshold $0.3\,e^{-(r-A)^2/2\sigma^2}=0.7\,e^{-(r+A)^2/2\sigma^2}$. Take logarithms: $\frac{2Ar}{\sigma^2}=\ln\frac{0.7}{0.3}$.

$r=\frac{\sigma^2}{2A}\ln\frac{0.7}{0.3}=0.318$ V. The threshold moves towards the rarer symbol.`]),
    part([r`Berapa peluang salah penerima 1 dengan ambang itu?`, r`What is the probability of error of receiver 1 with that threshold?`], '', 0.3 * Q((2 - G3) / S15) + 0.7 * Q((2 + G3) / S15), [r`Jarak ke ambang dalam simpangan baku: $\frac{2-0.318}{1.225}=1.374$ dan $\frac{2+0.318}{1.225}=1.892$. Peluangnya $0.3Q(1.374) + 0.7Q(1.892)=0.0459$.

Dengan ambang di 0 peluangnya $Q(1.633) = 0.0512$.`, r`The distances to the threshold in standard deviations: $\frac{2-0.318}{1.225}=1.374$ and $\frac{2+0.318}{1.225}=1.892$. The probability is $0.3Q(1.374) + 0.7Q(1.892)=0.0459$.

With the threshold at 0 it would be $Q(1.633) = 0.0512$.`]),
    part([r`Pulsa di penerima 2 naik sebagai garis lurus dari 0 ke 2 V selama 3 µs, lalu kembali ke nol, dan $N_0 = 10^{-6}$ V²/Hz. Berapa SNR filter cocoknya, dalam dB?`, r`The pulse in receiver 2 rises as a straight line from 0 to 2 V during 3 µs, and then returns to zero, with $N_0 = 10^{-6}$ V²/Hz. What is the SNR of its matched filter, in dB?`], 'dB', dB(8), [r`Energinya $E=\int_0^T\left(\frac{At}T\right)^2dt = \frac{A^2T}3 = 4\cdot10^{-6}$ V²s. $\frac{2E}{N_0} = 8$, yaitu 9.0 dB.`, r`Its energy is $E=\int_0^T\left(\frac{At}T\right)^2dt = \frac{A^2T}3 = 4\cdot10^{-6}$ V²s. $\frac{2E}{N_0} = 8$, which is 9.0 dB.`]),
    part([r`Sekarang pulsanya kotak dengan panjang $T$. Alih-alih filter cocok dipakai RC satu kutub biasa, dan keluarannya dicuplik tepat di akhir pulsa. Berapa $\frac{T}{RC}$ yang memberi SNR terbesar?`, r`Now the pulse is rectangular with length $T$. Instead of a matched filter a plain one-pole RC is used, and its output is sampled exactly at the end of the pulse. Which $\frac{T}{RC}$ gives the largest SNR?`], '', XRC, [r`Tulis $x = \frac{T}{RC}$. Di akhir pulsa setinggi $A$ sinyalnya $A(1-e^{-x})$, dan variansi deraunya $\frac{N_0}{4RC}$. Dengan $E=A^2T$ SNR-nya $\frac{2E}{N_0}\cdot\frac{2(1-e^{-x})^2}{x}$.

Turunannya nol kalau $e^x = 1 + 2x$. Selesaikan secara numerik: $x=1.256$.`, r`Write $x = \frac{T}{RC}$. At the end of a pulse of height $A$ the signal is $A(1-e^{-x})$, and the noise variance is $\frac{N_0}{4RC}$. With $E=A^2T$ the SNR is $\frac{2E}{N_0}\cdot\frac{2(1-e^{-x})^2}{x}$.

Its derivative vanishes when $e^x = 1 + 2x$. Solve numerically: $x=1.256$.`]),
    part([r`Berapa dB ruginya filter RC terbaik itu dibandingkan dengan filter cocok? Jawab dengan bilangan positif.`, r`How many dB does that best RC filter lose against the matched filter? Answer with a positive number.`], 'dB', -dB((2 * (1 - exp(-XRC)) ** 2) / XRC), [r`$\frac{2(1-e^{-1.256})^2}{1.256} = 0.815$, yaitu rugi 0.89 dB. Satu resistor dan satu kapasitor sudah hampir sebaik yang terbaik.`, r`$\frac{2(1-e^{-1.256})^2}{1.256} = 0.815$, which is a loss of 0.89 dB. One resistor and one capacitor are almost as good as the best.`], 0.03),
    part([r`Berapa SNR dari kombinasi linear terbaik kedua antena di penerima 3?`, r`What is the SNR of the best linear combination of the two antennas in receiver 3?`], '', 0.65 / 0.64, [r`$\Sigma=\begin{pmatrix}1&0.6\\0.6&1\end{pmatrix}$ dan $\mathbf h=(1,0.5)$. Hasilnya $\mathbf h^T\Sigma^{-1}\mathbf h=\frac{1 - 2\cdot0.6\cdot0.5 + 0.25}{1 - 0.36}=1.016$.

Antena pertama sendiri sudah memberi 1, jadi hampir tidak ada untungnya. Sebabnya, bagian sinyal di antena kedua hampir sama dengan korelasi deraunya. Kalau deraunya bebas, SNR-nya 1.25.`, r`$\Sigma=\begin{pmatrix}1&0.6\\0.6&1\end{pmatrix}$ and $\mathbf h=(1,0.5)$. The result is $\mathbf h^T\Sigma^{-1}\mathbf h=\frac{1 - 2\cdot0.6\cdot0.5 + 0.25}{1 - 0.36}=1.016$.

The first antenna alone already gives 1, so there is hardly any gain. The reason is that the share of the signal in the second antenna is almost equal to the correlation of the noises. With independent noises the SNR would be 1.25.`], 0.01)),

  exam('kd-x-konstelasi', 'kd-galat', 45, ['Konstelasi di 8 dB', 'Constellations at 8 dB'],
    [r`Kita membandingkan beberapa **modulasi**, yaitu cara memetakan bit ke titik di bidang kompleks. Deraunya Gauss, dengan variansi $\frac{N_0}2$ di setiap sumbu, dan penerimanya memilih titik yang terdekat. $E_b$ adalah energi rata-rata per bit, dan $E_s$ per lambang. Kecuali disebut lain $\frac{E_b}{N_0} = 8$ dB, jadi perbandingannya $10^{0.8}=6.31$.

| Modulasi | Titiknya | Bit per lambang |
| BPSK | $\pm\sqrt{E_b}$ di satu sumbu | 1 |
| QPSK | empat titik di lingkaran | 2 |
| 8-PSK | delapan titik di lingkaran | 3 |
| 16-QAM | kisi $4\times4$ | 4 |

**DBPSK** mengirim bit sebagai perubahan tanda dari satu lambang ke lambang berikutnya. Penerimanya tidak perlu mengetahui fase, dan galat bitnya $\frac12e^{-E_b/N_0}$.

Dua titik yang berjarak $d$ tertukar dengan peluang $Q\left(\frac d{\sqrt{2N_0}}\right)$. Diketahui $Q(3.552) = 1.91\cdot10^{-4}$, $Q(2.842) = 2.24\cdot10^{-3}$, $Q(4.263) = 1.01\cdot10^{-5}$ dan $Q(2.515) = 5.95\cdot10^{-3}$.`, r`We compare several **modulations**, ways of mapping bits to points in the complex plane. The noise is Gaussian, with variance $\frac{N_0}2$ on each axis, and the receiver chooses the nearest point. $E_b$ is the mean energy per bit, and $E_s$ per symbol. Unless stated otherwise $\frac{E_b}{N_0} = 8$ dB, so the ratio is $10^{0.8}=6.31$.

| Modulation | Its points | Bits per symbol |
| BPSK | $\pm\sqrt{E_b}$ on one axis | 1 |
| QPSK | four points on a circle | 2 |
| 8-PSK | eight points on a circle | 3 |
| 16-QAM | a $4\times4$ grid | 4 |

**DBPSK** sends a bit as a change of sign from one symbol to the next. Its receiver need not know the phase, and its bit error rate is $\frac12e^{-E_b/N_0}$.

Two points a distance $d$ apart are confused with probability $Q\left(\frac d{\sqrt{2N_0}}\right)$. It is given that $Q(3.552) = 1.91\cdot10^{-4}$, $Q(2.842) = 2.24\cdot10^{-3}$, $Q(4.263) = 1.01\cdot10^{-5}$ and $Q(2.515) = 5.95\cdot10^{-3}$.`], {},
    [r`Tulis jarak terdekat setiap konstelasi dalam $E_b$.`, r`Write the smallest distance of every constellation in terms of $E_b$.`],
    part([r`Berapa laju galat bit BPSK?`, r`What is the bit error rate of BPSK?`], '', Q(sqrt(2 * E8)), [r`Jaraknya $2\sqrt{E_b}$, jadi galatnya $Q\left(\sqrt{\frac{2E_b}{N_0}}\right)=Q\left(\sqrt{2\cdot6.31}\right)=Q(3.552)=1.91\cdot10^{-4}$.`, r`The distance is $2\sqrt{E_b}$, so the error rate is $Q\left(\sqrt{\frac{2E_b}{N_0}}\right)=Q\left(\sqrt{2\cdot6.31}\right)=Q(3.552)=1.91\cdot10^{-4}$.`]),
    part([r`Ambang penerima BPSK salah dipasang: tidak di 0, tetapi di 20% dari amplitudo $\sqrt{E_b}$. Berapa galat bitnya, kalau kedua bit sama mungkin?`, r`The threshold of the BPSK receiver is misplaced: not at 0, but at 20% of the amplitude $\sqrt{E_b}$. What is the bit error rate, if both bits are equally likely?`], '', (Q(0.8 * sqrt(2 * E8)) + Q(1.2 * sqrt(2 * E8))) / 2, [r`Satu titik sekarang berjarak 0.8 kali yang semula dari ambang, dan yang lain 1.2 kali: $\frac12\left[Q(2.842) + Q(4.263)\right]=1.13\cdot10^{-3}$. Itu enam kali lebih buruk.`, r`One point is now 0.8 times its former distance from the threshold, and the other 1.2 times: $\frac12\left[Q(2.842) + Q(4.263)\right]=1.13\cdot10^{-3}$. That is six times worse.`]),
    part([r`Berapa laju galat bit DBPSK?`, r`What is the bit error rate of DBPSK?`], '', exp(-E8) / 2, [r`$\frac12e^{-6.31}=9.1\cdot10^{-4}$, hampir lima kali galat BPSK. Itu harga dari penerima yang tidak perlu mengetahui fase.`, r`$\frac12e^{-6.31}=9.1\cdot10^{-4}$, almost five times that of BPSK. That is the price of a receiver that need not know the phase.`]),
    part([r`Di SNR yang tinggi galat ditentukan oleh jarak yang terdekat. Berapa dB lebih banyak energi per bit yang dibutuhkan 8-PSK dibandingkan dengan QPSK?`, r`At high SNR the errors are set by the smallest distance. How many dB more energy per bit does 8-PSK need than QPSK?`], 'dB', dB(1 / (3 * sin(PI / 8) ** 2)), [r`Di lingkaran dengan $M$ titik $d=2\sqrt{E_s}\sin\frac\pi M$. Untuk 8-PSK $E_s=3E_b$, jadi $d^2 = 12E_b\sin^2\frac\pi8 = 1.757E_b$. Untuk QPSK $d^2=4E_b$.

$10\log_{10}\frac4{1.757}=3.6$ dB.`, r`On a circle with $M$ points $d=2\sqrt{E_s}\sin\frac\pi M$. For 8-PSK $E_s=3E_b$, so $d^2 = 12E_b\sin^2\frac\pi8 = 1.757E_b$. For QPSK $d^2=4E_b$.

$10\log_{10}\frac4{1.757}=3.6$ dB.`]),
    part([r`Berapa peluang salah **lambang** 16-QAM yang tepat, bukan hampiran, di $\frac{E_s}{N_0} = 15$ dB?`, r`What is the exact **symbol** error rate of 16-QAM, not an approximation, at $\frac{E_s}{N_0} = 15$ dB?`], '', 1 - (1 - PQ) ** 2, [r`Di setiap sumbu ada 4 nilai. Dua yang di tengah bisa salah ke dua arah, dan dua yang di tepi ke satu arah, jadi rata-rata $\frac32$: $p = \frac32Q\left(\sqrt{\frac{3E_s}{15N_0}}\right)=\frac32Q(2.515)=8.9\cdot10^{-3}$.

Lambangnya benar kalau kedua sumbunya benar. Peluang salahnya $1 - (1-p)^2=0.0178$.`, r`On every axis there are 4 values. The two in the middle can err in two directions, and the two at the edges in one, so $\frac32$ on average: $p = \frac32Q\left(\sqrt{\frac{3E_s}{15N_0}}\right)=\frac32Q(2.515)=8.9\cdot10^{-3}$.

The symbol is right if both axes are right. The error rate is $1 - (1-p)^2=0.0178$.`]),
    part([r`Sebuah konstelasi yang besar mengisi lingkaran. Titik-titiknya bisa disusun dalam kisi persegi, atau dalam kisi segi enam seperti sarang lebah, dengan jarak terdekat dan banyaknya titik yang sama. Berapa dB lebih hemat energinya kisi segi enam?`, r`A large constellation fills a circle. Its points can be laid out on a square grid, or on a hexagonal grid like a honeycomb, with the same smallest distance and the same number of points. How many dB of energy does the hexagonal grid save?`], 'dB', dB(2 / sqrt(3)), [r`Luas per titik $\frac{\sqrt3}2d^2$ di kisi segi enam, dan $d^2$ di kisi persegi. Untuk titik yang sama banyak luas lingkarannya, jadi juga kuadrat jari-jarinya dan energinya, berkurang dengan faktor $\frac{\sqrt3}2$.

Itu 0.62 dB, terlalu kecil untuk penerima yang lebih rumit.`, r`The area per point is $\frac{\sqrt3}2d^2$ on the hexagonal grid, and $d^2$ on the square one. For the same number of points the area of the circle, and so the square of its radius and the energy, shrink by a factor $\frac{\sqrt3}2$.

That is 0.62 dB, too little to justify a more complicated receiver.`], 0.01)),

  exam('kd-x-kapasitas', 'kd-kapasitas', 50, ['Lima kanal', 'Five channels'],
    [r`**Kapasitas** sebuah kanal adalah laju terbesar yang bisa dikirim dengan peluang salah sekecil apa pun. Ia sama dengan informasi timbal balik $I$ antara masukan dan keluaran yang terbesar, dimaksimumkan terhadap sebaran masukannya. Soal ini menghitungnya untuk kanal yang berbeda-beda.

Rumus-rumus yang dipakai, dengan $h(p)=-p\log_2p-(1-p)\log_2(1-p)$:

| Kanal | Kapasitas |
| BSC, setiap bit terbalik dengan peluang $p$ | $1-h(p)$ bit per bit yang dikirim |
| Gauss dengan pita $W$ dan daya $P$ | $W\log_2\left(1+\frac P{N_0W}\right)$ bit/s |
| Gauss dengan daya $P$ dan variansi derau $N$ | $\frac12\log_2\left(1+\frac PN\right)$ bit per pemakaian |

Untuk beberapa kanal Gauss yang sejajar daya totalnya dibagi menurut aturan **menuang air**: kanal $i$ mendapat $P_i=\max(\nu-N_i,0)$, dengan tinggi air $\nu$ yang sama untuk semua. Kanal dengan derau di atas $\nu$ tidak dipakai.`, r`The **capacity** of a channel is the largest rate that can be sent with as small a probability of error as desired. It equals the largest mutual information $I$ between input and output, maximised over the distribution of the input. This problem computes it for a variety of channels.

The formulas used, with $h(p)=-p\log_2p-(1-p)\log_2(1-p)$:

| Channel | Capacity |
| BSC, every bit is flipped with probability $p$ | $1-h(p)$ bits per bit sent |
| Gaussian with bandwidth $W$ and power $P$ | $W\log_2\left(1+\frac P{N_0W}\right)$ bit/s |
| Gaussian with power $P$ and noise variance $N$ | $\frac12\log_2\left(1+\frac PN\right)$ bits per use |

For several parallel Gaussian channels the total power is divided by the rule of **water pouring**: channel $i$ gets $P_i=\max(\nu-N_i,0)$, with the same water level $\nu$ for all. A channel whose noise is above $\nu$ is not used.`], {},
    [r`Untuk kanal Z, sebut $q$ peluang mengirim 1. Maka $I = h(q(1-p)) - qh(p)$, dan turunannya terhadap $q$ harus nol. Untuk menuang air, periksa dulu kanal mana yang tidak dipakai.`, r`For the Z channel, call $q$ the probability of sending a 1. Then $I = h(q(1-p)) - qh(p)$, and its derivative in $q$ must be zero. For water pouring, first check which channels are not used.`],
    part([r`Di **kanal Z**, 0 selalu sampai dengan benar, tetapi 1 berubah menjadi 0 dengan peluang $\frac12$. Berapa kapasitasnya, dalam bit per lambang?`, r`In the **Z channel**, 0 always arrives correctly, but 1 turns into 0 with probability $\frac12$. What is its capacity, in bits per symbol?`], '', log2(1.25), [r`$I = h\left(\frac q2\right) - q$. Turunannya nol kalau $\frac12\log_2\frac{1-q/2}{q/2} = 1$, jadi $\frac{1-q/2}{q/2}=4$ dan $q = \frac25$.

$C=h(0.2)-0.4=\log_2\frac54=0.322$ bit. Lambang yang tidak andal dikirim lebih jarang.`, r`$I = h\left(\frac q2\right) - q$. Its derivative is zero when $\frac12\log_2\frac{1-q/2}{q/2} = 1$, so $\frac{1-q/2}{q/2}=4$ and $q = \frac25$.

$C=h(0.2)-0.4=\log_2\frac54=0.322$ bits. The unreliable symbol is sent less often.`]),
    part([r`Dua BSC, masing-masing dengan $p = 0.1$, dipasang berurutan. Bit diteruskan begitu saja di antaranya. Berapa kapasitasnya, dalam bit?`, r`Two BSCs, each with $p = 0.1$, are placed one after the other. The bits are passed on in between without any processing. What is the capacity, in bits?`], '', 1 - h2(0.18), [r`Bitnya salah kalau tepat satu dari kedua kanal membaliknya: $2\cdot0.1\cdot0.9 = 0.18$. Jadi $C=1-h(0.18)=0.320$.

Kalau di tengahnya ada stasiun yang mendekode lalu mengode lagi, kapasitasnya tetap $1-h(0.1)=0.531$.`, r`A bit is wrong if exactly one of the two channels flips it: $2\cdot0.1\cdot0.9 = 0.18$. So $C=1-h(0.18)=0.320$.

If a station in between decodes and encodes again, the capacity stays $1-h(0.1)=0.531$.`]),
    part([r`Sinyal dari sebuah wahana antariksa tiba dengan daya $2\cdot10^{-19}$ W. Derau penerimanya $N_0 = 2.76\cdot10^{-22}$ W/Hz, sesuai dengan suhu 20 K. Berapa laju terbesar dengan pita 1 kHz, dalam bit/s?`, r`The signal of a spacecraft arrives with a power of $2\cdot10^{-19}$ W. The noise of the receiver is $N_0 = 2.76\cdot10^{-22}$ W/Hz, which corresponds to a temperature of 20 K. What is the largest rate with a bandwidth of 1 kHz, in bit/s?`], '', 1000 * log2(1 + 2e-19 / 2.76e-19), [r`SNR-nya $\frac{2\cdot10^{-19}}{2.76\cdot10^{-22}\cdot1000}= 0.725$, jadi $C=1000\log_21.725=786$ bit/s. Sinyalnya lebih lemah dari deraunya, tetapi datanya tetap bisa sampai.`, r`The SNR is $\frac{2\cdot10^{-19}}{2.76\cdot10^{-22}\cdot1000}= 0.725$, so $C=1000\log_21.725=786$ bit/s. The signal is weaker than the noise, and yet the data can get through.`]),
    part([r`Berapa laju terbesarnya kalau pitanya boleh selebar apa pun, dalam bit/s?`, r`What is the largest rate if the bandwidth may be as wide as you like, in bit/s?`], '', 2e-19 / 2.76e-22 / log(2), [r`Untuk $W\to\infty$ logaritmanya mendekati $\frac{P}{N_0W\ln2}$, jadi $C=\frac{P}{N_0\ln2}=1045$ bit/s. Itu hanya 33% lebih banyak daripada dengan 1 kHz: yang membatasi adalah daya, bukan pita.`, r`For $W\to\infty$ the logarithm tends to $\frac{P}{N_0W\ln2}$, so $C=\frac{P}{N_0\ln2}=1045$ bit/s. That is only 33% more than with 1 kHz: what limits the link is power, not bandwidth.`]),
    part([r`Berapa $\frac{E_b}{N_0}$ terkecil yang memungkinkan 3 bit/s untuk setiap hertz pita, dalam dB?`, r`What is the smallest $\frac{E_b}{N_0}$ that allows 3 bit/s for every hertz of bandwidth, in dB?`], 'dB', dB(7 / 3), [r`Tulis $\eta=\frac CW=3$ dan $P=E_bC$. Maka $\eta=\log_2\left(1+\eta\frac{E_b}{N_0}\right)$, jadi $\frac{E_b}{N_0}=\frac{2^3-1}{3}=2.33$, yaitu 3.7 dB.`, r`Write $\eta=\frac CW=3$ and $P=E_bC$. Then $\eta=\log_2\left(1+\eta\frac{E_b}{N_0}\right)$, so $\frac{E_b}{N_0}=\frac{2^3-1}{3}=2.33$, which is 3.7 dB.`]),
    part([r`Tiga kanal Gauss yang sejajar punya variansi derau 1, 2 dan 6. Daya totalnya 5. Berapa kapasitas totalnya, dalam bit per pemakaian?`, r`Three parallel Gaussian channels have noise variances 1, 2 and 6. The total power is 5. What is the total capacity, in bits per use?`], '', 1.5, [r`Kalau ketiganya dipakai, tinggi airnya $\nu = \frac{5+1+2+6}3=4.67$. Itu di bawah 6, jadi kanal ketiga tidak dipakai.

Dengan dua kanal $\nu = \frac{5+1+2}2=4$, dan dayanya 3 dan 2. $C=\frac12\log_2\frac41 + \frac12\log_2\frac42=1.5$.`, r`If all three are used, the water level is $\nu = \frac{5+1+2+6}3=4.67$. That is below 6, so the third channel is not used.

With two channels $\nu = \frac{5+1+2}2=4$, and the powers are 3 and 2. $C=\frac12\log_2\frac41 + \frac12\log_2\frac42=1.5$.`])),
];

export const COMM_CODE_EXAMS = [
  exam('kd-x-golay', 'kd-linear', 45, ['Dari Hamming ke Golay', 'From Hamming to Golay'],
    [r`Sebuah **kode linear** $(n,k)$ mengirim $k$ bit pesan dalam kata sepanjang $n$ bit. Kata-katanya adalah semua $c$ yang memenuhi $Hc=0$, dihitung modulo 2, dengan $H$ **matriks pemeriksa**. **Bobot** sebuah kata adalah banyaknya angka satu di dalamnya, dan **jarak** $d$ kode itu adalah bobot terkecil dari kata yang bukan nol. Kode dengan jarak $d$ bisa membetulkan sampai $\left\lfloor\frac{d-1}2\right\rfloor$ galat.

Ada empat kode di soal ini:

| Kode | Sifatnya |
| Hamming (15, 11) | kolom ke-$i$ dari $H$ adalah bilangan $i$ dalam biner, membetulkan 1 galat |
| $C$, panjang 6 | dibangkitkan oleh 100110, 010011 dan 001101 |
| Golay (23, 12) | jaraknya 7 |
| Hamming (7, 4) | punya 7 kata berbobot 3, 7 kata berbobot 4, dan 1 kata berbobot 7 |

Kanalnya BSC: setiap bit terbalik dengan peluang $p$, dan bit-bitnya saling bebas.`, r`A **linear code** $(n,k)$ sends $k$ message bits in words of $n$ bits. Its words are all $c$ that satisfy $Hc=0$, computed modulo 2, with $H$ the **parity-check matrix**. The **weight** of a word is the number of ones in it, and the **distance** $d$ of the code is the smallest weight of a nonzero word. A code of distance $d$ can correct up to $\left\lfloor\frac{d-1}2\right\rfloor$ errors.

There are four codes in this problem:

| Code | Its properties |
| Hamming (15, 11) | column $i$ of $H$ is the number $i$ in binary, corrects 1 error |
| $C$, length 6 | generated by 100110, 010011 and 001101 |
| Golay (23, 12) | its distance is 7 |
| Hamming (7, 4) | has 7 words of weight 3, 7 of weight 4, and 1 of weight 7 |

The channel is a BSC: every bit is flipped with probability $p$, independently of the others.`], {},
    [r`Untuk kode Hamming $Hr$ adalah jumlah biner (XOR) dari semua posisi yang berisi 1. Untuk kode $C$, daftarlah kedelapan katanya.`, r`For a Hamming code $Hr$ is the binary sum (XOR) of all positions that hold a 1. For the code $C$, list all eight of its words.`],
    part([r`Kode Hamming (15, 11): kata yang diterima berisi 1 tepat di posisi 2, 5, 9, 11, 14 dan 15. Satu bit terbalik. Di posisi mana?`, r`Hamming (15, 11): the received word has ones exactly at the positions 2, 5, 9, 11, 14 and 15. One bit was flipped. At which position?`], '', 4, [r`$2\oplus5\oplus9\oplus11\oplus14\oplus15$ dihitung langkah demi langkah: 7, 14, 5, 11, 4. Sindromnya 4, jadi bit di posisi 4 yang salah.`, r`$2\oplus5\oplus9\oplus11\oplus14\oplus15$ step by step: 7, 14, 5, 11, 4. The syndrome is 4, so the bit at position 4 is wrong.`], 0),
    part([r`Untuk $p = 0.02$, berapa peluang bahwa sebuah kata Hamming (15, 11) masih salah setelah dibetulkan?`, r`For $p = 0.02$, what is the probability that a word of Hamming (15, 11) is still wrong after correction?`], '', 1 - 0.98 ** 15 - 15 * 0.02 * 0.98 ** 14, [r`Katanya rusak kalau ada dua galat atau lebih: $1 - 0.98^{15} - 15\cdot0.02\cdot0.98^{14}=0.0353$.`, r`The word is damaged if there are two errors or more: $1 - 0.98^{15} - 15\cdot0.02\cdot0.98^{14}=0.0353$.`]),
    part([r`Berapa kata dari kode $C$ yang berbobot 4?`, r`How many words of the code $C$ have weight 4?`], '', 3, [r`Ketiga pembangkitnya berbobot 3. Jumlah setiap pasangnya 110101, 101011 dan 011110, semuanya berbobot 4. Jumlah ketiganya 111000, berbobot 3. Jadi ada 3.`, r`The three generators have weight 3. The sums of the pairs are 110101, 101011 and 011110, all of weight 4. The sum of all three is 111000, of weight 3. So there are 3.`], 0),
    part([r`Kode Golay membetulkan sampai 3 galat. Berapa banyak barisan sepanjang 23 bit yang berjarak paling jauh 3 dari satu kata kode?`, r`The Golay code corrects up to 3 errors. How many sequences of 23 bits lie within a distance 3 of one codeword?`], '', 2048, [r`$1 + \binom{23}1+\binom{23}2+\binom{23}3=1+23 + 253 + 1771 = 2048=2^{11}$.

Ada $2^{12}$ kata kode, dan $2^{12}\cdot2^{11} = 2^{23}$. Bola-bola itu jadi mengisi seluruh ruang tanpa sisa. Kode seperti itu disebut **sempurna**.`, r`$1 + \binom{23}1+\binom{23}2+\binom{23}3=1+23 + 253 + 1771 = 2048=2^{11}$.

There are $2^{12}$ codewords, and $2^{12}\cdot2^{11} = 2^{23}$. So those balls fill the whole space with nothing left over. Such a code is called **perfect**.`], 0),
    part([r`Dengan keputusan lunak penerima memakai tegangan yang diterima, bukan bit yang sudah diputuskan. Di SNR tinggi penguatan kodenya $10\log_{10}\left(\frac knd\right)$. Berapa itu untuk kode Golay?`, r`With soft decisions the receiver uses the received voltages, not bits already decided. At high SNR the coding gain is then $10\log_{10}\left(\frac knd\right)$. What is it for the Golay code?`], 'dB', dB((12 / 23) * 7), [r`$10\log_{10}\left(\frac{12}{23}\cdot7\right)=10\log_{10}3.65=5.6$ dB.`, r`$10\log_{10}\left(\frac{12}{23}\cdot7\right)=10\log_{10}3.65=5.6$ dB.`]),
    part([r`Kode Hamming (7, 4) dipakai hanya untuk **mendeteksi** galat, tanpa membetulkannya, di $p = 0.05$. Berapa peluang bahwa sebuah kata salah tetapi galatnya tidak terdeteksi?`, r`Hamming (7, 4) is used only to **detect** errors, without correcting them, at $p = 0.05$. What is the probability that a word is wrong but the error goes undetected?`], '', 7 * 0.05 ** 3 * 0.95 ** 4 + 7 * 0.05 ** 4 * 0.95 ** 3 + 0.05 ** 7, [r`Galat lolos tepat kalau pola galatnya sendiri sebuah kata kode yang bukan nol. Jumlahkan menurut bobotnya, dengan $q=1-p$: $7p^3q^4 + 7p^4q^3 + p^7=7.5\cdot10^{-4}$.`, r`An error goes unseen exactly if the error pattern is itself a nonzero codeword. Add them up by weight, with $q=1-p$: $7p^3q^4 + 7p^4q^3 + p^7=7.5\cdot10^{-4}$.`])),

  exam('kd-x-viterbi', 'kd-viterbi', 55, ['Trellis di mana-mana', 'Trellises everywhere'],
    [r`Sebuah **kode konvolusi** menyimpan dua bit pesan yang terakhir di register: keadaannya (bit terakhir, bit sebelumnya). Untuk setiap bit pesan $m_k$ yang baru, keluarannya adalah beberapa jumlah modulo 2. Generator 7 (biner 111) berarti $m_k\oplus m_{k-1}\oplus m_{k-2}$, dan generator 5 (biner 101) berarti $m_k\oplus m_{k-2}$.

Kode $A$ = (7, 5) mengeluarkan dua bit per bit pesan. Kode $B$ = (7, 7, 5) mengeluarkan tiga. Keduanya mulai di keadaan 00, dan di akhir pesan dikirim dua bit nol supaya kembali ke 00.

Semua urutan yang mungkin digambarkan sebagai jalan di sebuah **trellis**, dan algoritma **Viterbi** mencari jalan yang paling dekat dengan yang diterima. **Jarak bebas** adalah bobot terkecil dari jalan yang meninggalkan 00 lalu kembali. Untuk keputusan lunak penguatan kodenya $10\log_{10}(R\,d)$, dengan $R$ laju kode dan $d$ jarak bebas.

Pertanyaan terakhir memakai trellis untuk hal yang lain: sebuah kanal yang punya gema.`, r`A **convolutional code** keeps the last two message bits in a register: its state is (last bit, the bit before). For every new message bit $m_k$ its outputs are several sums modulo 2. The generator 7 (binary 111) means $m_k\oplus m_{k-1}\oplus m_{k-2}$, and the generator 5 (binary 101) means $m_k\oplus m_{k-2}$.

Code $A$ = (7, 5) puts out two bits per message bit. Code $B$ = (7, 7, 5) puts out three. Both start in the state 00, and at the end of the message two zero bits are sent to return to 00.

All possible sequences are drawn as paths in a **trellis**, and the **Viterbi** algorithm finds the path closest to what was received. The **free distance** is the smallest weight of a path that leaves 00 and returns. For soft decisions the coding gain is $10\log_{10}(R\,d)$, with $R$ the rate of the code and $d$ its free distance.

The last question uses a trellis for something else: a channel with an echo.`], {},
    [r`Untuk kanal yang bergema, hitung $\|h * e\|^2$ untuk pola beda $e$ yang pendek. Selisih dua barisan $\pm1$ punya $e_k \in \{0, \pm2\}$.`, r`For the channel with an echo, compute $\|h * e\|^2$ for short difference patterns $e$. The difference of two $\pm1$ sequences has $e_k \in \{0, \pm2\}$.`],
    part([r`Berapa jarak bebas kode $B$?`, r`What is the free distance of code $B$?`], '', 8, [r`Setiap jalan meninggalkan 00 dengan keluaran 111 dan kembali dari 01 ke 00 dengan 111, masing-masing berbobot 3. Di antaranya jalan itu harus pergi dari keadaan 10 ke 01.

Jalan langsungnya berkeluaran 110, berbobot 2. Lewat keadaan 11 keluarannya 001 lalu 001, berbobot $1 + 1$. Keduanya memberi 8.`, r`Every path leaves 00 with the output 111 and returns from 01 to 00 with 111, each of weight 3. In between it must go from the state 10 to 01.

The direct way has the output 110, of weight 2. Through the state 11 the outputs are 001 and then 001, of weight $1 + 1$. Both give 8.`], 0),
    part([r`Berapa penguatan kode $B$ dengan keputusan lunak di SNR tinggi?`, r`What is the coding gain of code $B$ with soft decisions at high SNR?`], 'dB', dB(8 / 3), [r`$10\log_{10}\left(\frac13\cdot8\right)=4.26$ dB. Kode $A$ punya jarak bebas 5 dan penguatan $10\log_{10}\frac52=3.98$ dB. Kode $B$ jadi hanya 0.3 dB lebih baik, dan untuk itu ia memakai 50% lebih banyak pita.`, r`$10\log_{10}\left(\frac13\cdot8\right)=4.26$ dB. Code $A$ has a free distance of 5 and a gain of $10\log_{10}\frac52=3.98$ dB. So code $B$ is only 0.3 dB better, and for that it uses 50% more bandwidth.`]),
    part([r`Kode $A$: yang diterima 11 00 11 11 01 11 11, untuk lima bit pesan dan dua bit nol. Cari pesan yang paling mungkin, dan baca kelima bitnya sebagai bilangan biner. Berapa nilainya dalam desimal?`, r`Code $A$: received is 11 00 11 11 01 11 11, for five message bits and two zero bits. Find the most likely message, and read its five bits as a binary number. What is its decimal value?`], '', 19, [r`Pesan 10011 menghasilkan 11 10 11 11 01 01 11. Itu berbeda dari yang diterima di dua bit. Karena jarak bebasnya 5, tidak ada kata lain yang berjarak 2 atau kurang.

$10011_2=19$.`, r`The message 10011 gives 11 10 11 11 01 01 11. That differs from what was received in two bits. Because the free distance is 5, no other word lies at a distance of 2 or less.

$10011_2=19$.`], 0),
    part([r`Kode $A$: berapa banyak jalan berbobot 9 yang meninggalkan 00 dan kembali ke sana untuk pertama kali?`, r`Code $A$: how many paths of weight 9 leave 00 and return to it for the first time?`], '', 16, [r`Fungsi pembangkit kode ini $T(D)=\frac{D^5}{1-2D}=D^5+2D^6+4D^7+\dots$, dengan koefisien $D^w$ sama dengan banyaknya jalan berbobot $w$. Koefisien $D^9$ adalah $2^4=16$.`, r`The generating function of this code is $T(D)=\frac{D^5}{1-2D}=D^5+2D^6+4D^7+\dots$, where the coefficient of $D^w$ is the number of paths of weight $w$. The coefficient of $D^9$ is $2^4=16$.`], 0),
    part([r`Lambang $x_k = \pm1$ lewat kanal yang bergema, $r_k = 0.5x_k + x_{k-1} + 0.5x_{k-2} + z_k$, dengan $z_k$ derau Gauss yang saling bebas. Berapa dB ruginya deteksi barisan yang terbaik, di SNR tinggi, dibandingkan dengan satu lambang yang dikirim sendirian lewat kanal itu?`, r`Symbols $x_k = \pm1$ pass a channel with an echo, $r_k = 0.5x_k + x_{k-1} + 0.5x_{k-2} + z_k$, with $z_k$ independent Gaussian noise. How many dB does the best sequence detector lose, at high SNR, against a single symbol sent on its own through that channel?`], 'dB', dB(1.5), [r`Untuk satu lambang $e=(2)$, dan $\|h * e\|^2 = 4(0.25+1+0.25) = 6$. Untuk pola beda $e=(2, -2)$ keluarannya $2\,(0.5, 0.5, -0.5, -0.5)$, dengan kuadrat jarak hanya 4.

Pola yang lebih panjang tidak lebih dekat. Ruginya $10\log_{10}\frac64=1.76$ dB.`, r`For a single symbol $e=(2)$, and $\|h * e\|^2 = 4(0.25+1+0.25) = 6$. For the difference pattern $e=(2, -2)$ the output is $2\,(0.5, 0.5, -0.5, -0.5)$, with a squared distance of only 4.

Longer patterns are not closer. The loss is $10\log_{10}\frac64=1.76$ dB.`])),

  exam('kd-x-arq', 'kd-crc', 45, ['Sambungan jarak jauh', 'A long-distance link'],
    [r`Sebuah sambungan mengirim data dalam **bingkai**. Setiap bingkai diberi sisa pembagian **CRC**, supaya penerima tahu kalau ada bit yang rusak. Bit-bit bingkai dianggap sebagai koefisien polinom modulo 2, lalu dibagi dengan polinom generator $g$. Untuk $g$ berderajat $m$, di belakang data ditambahkan $m$ nol sebelum dibagi.

Bingkai yang rusak dikirim ulang. Ada tiga cara:

| Cara | Pengirim | Efisiensi |
| Stop-and-wait | menunggu jawaban setelah setiap bingkai | $\frac{1-P}{1+a}$ |
| Go-back-N | terus mengirim, dan mengulang semuanya mulai dari bingkai yang hilang | $\frac{1-P}{1+aP}$, dengan jendela yang cukup besar |
| Selective repeat | terus mengirim, dan mengulang hanya yang hilang | $(1-P)\cdot\min\left(1,\frac W{1+a}\right)$ |

$P$ adalah peluang bingkai hilang, dan $a$ waktu tunggu jawaban dibagi lama satu bingkai. $W$ adalah **jendela**: banyaknya bingkai yang boleh dikirim sebelum yang pertama dijawab.

Sambungan ini 10 Mbit/s dengan bingkai 10 000 bit. Jawabannya kembali 25 ms setelah bingkai selesai dikirim, dan 2% dari bingkai hilang.`, r`A link sends data in **frames**. Every frame carries the remainder of a **CRC** division, so that the receiver knows if any bits were damaged. The bits of the frame are taken as the coefficients of a polynomial modulo 2, which is divided by a generator polynomial $g$. For $g$ of degree $m$, $m$ zeros are appended to the data before dividing.

A damaged frame is sent again. There are three ways:

| Way | The sender | Efficiency |
| Stop-and-wait | waits for the answer after every frame | $\frac{1-P}{1+a}$ |
| Go-back-N | keeps sending, and repeats everything from the lost frame on | $\frac{1-P}{1+aP}$, with a large enough window |
| Selective repeat | keeps sending, and repeats only what was lost | $(1-P)\cdot\min\left(1,\frac W{1+a}\right)$ |

$P$ is the probability that a frame is lost, and $a$ the waiting time for an answer divided by the length of one frame. $W$ is the **window**: the number of frames that may be sent before the first is answered.

This link runs at 10 Mbit/s with frames of 10,000 bits. The answer returns 25 ms after a frame has been sent, and 2% of the frames are lost.`], {},
    [r`Lama satu bingkai $\frac{10\,000}{10^7}=1$ ms, jadi $a=25$.`, r`One frame lasts $\frac{10\,000}{10^7}=1$ ms, so $a=25$.`],
    part([r`Datanya 10110101 dan generatornya 10011. Berapa sisa CRC-nya, dalam desimal?`, r`The data are 10110101 and the generator is 10011. What is the CRC remainder, in decimal?`], '', 14, [r`Generatornya berderajat 4, jadi bagilah 101101010000 dengan 10011, dengan pengurangan modulo 2. Sisanya $1110_2=14$.`, r`The generator has degree 4, so divide 101101010000 by 10011, subtracting modulo 2. The remainder is $1110_2=14$.`], 0),
    part([r`Untuk $g = x^5 + x^2 + 1$, berapa bit panjang bingkai terpanjang, termasuk sisanya, yang semua galat gandanya pasti terdeteksi?`, r`For $g = x^5 + x^2 + 1$, how many bits long is the longest frame, remainder included, in which every double error is certain to be detected?`], '', 31, [r`Dua galat berjarak $j$ lolos kalau $g$ membagi $x^j+1$. $g$ tidak bisa difaktorkan, jadi $j$ terkecil yang seperti itu membagi $2^5-1=31$. Karena 31 prima, $j=31$.

Dalam bingkai 31 bit dua galat berjarak paling jauh 30, jadi semuanya terdeteksi.`, r`Two errors a distance $j$ apart go unseen if $g$ divides $x^j+1$. $g$ cannot be factored, so the smallest such $j$ divides $2^5-1=31$. Because 31 is prime, $j=31$.

In a frame of 31 bits two errors are at most 30 apart, so all of them are detected.`], 0),
    part([r`Berapa persen efisiensi stop-and-wait di sambungan ini?`, r`What is the efficiency of stop-and-wait on this link, in percent?`], '%', 98 / 26, [r`$\frac{1-P}{1+a}=\frac{0.98}{26}=3.8\%$. Sambungannya menganggur hampir sepanjang waktu.`, r`$\frac{1-P}{1+a}=\frac{0.98}{26}=3.8\%$. The link is idle almost all the time.`]),
    part([r`Berapa persen efisiensi go-back-N dengan jendela yang cukup besar?`, r`What is the efficiency of go-back-N with a large enough window, in percent?`], '%', 98 / 1.5, [r`$\frac{1-P}{1+aP}=\frac{0.98}{1+25\cdot0.02}=\frac{0.98}{1.5}=65\%$. Setiap bingkai yang hilang membuang 25 bingkai lain yang sudah terkirim.`, r`$\frac{1-P}{1+aP}=\frac{0.98}{1+25\cdot0.02}=\frac{0.98}{1.5}=65\%$. Every lost frame throws away 25 others that were already sent.`]),
    part([r`Berapa persen efisiensi selective repeat dengan jendela 16 bingkai?`, r`What is the efficiency of selective repeat with a window of 16 frames, in percent?`], '%', (98 * 16) / 26, [r`Jendelanya kurang dari $1+a=26$, jadi $\frac{16}{26}\cdot0.98=60\%$. Cara yang lebih pintar ini kalah dari go-back-N, hanya karena jendelanya terlalu kecil.`, r`The window is less than $1+a=26$, so $\frac{16}{26}\cdot0.98=60\%$. This smarter way loses to go-back-N, only because its window is too small.`]),
    part([r`Di sebuah sambungan radio setiap bit rusak dengan peluang $10^{-4}$, dan setiap bingkai membawa 320 bit kepala selain datanya. Berapa panjang data $L$ yang membuat bagian yang berguna sebesar mungkin, dalam bit?`, r`On a radio link every bit is damaged with probability $10^{-4}$, and every frame carries 320 header bits besides its data. Which data length $L$ makes the useful share as large as possible, in bits?`], '', BEST, [r`Yang dimaksimumkan adalah $\frac L{L+320}(1-p)^{L+320}$. Turunan logaritmanya $\frac1L-\frac1{L+320}+\ln(1-p)=0$ memberi $L(L+320) \approx \frac{320}{10^{-4}}=3.2\cdot10^6$, jadi $L\approx1636$ bit.

Bingkai yang terlalu pendek hanya berisi kepala, dan yang terlalu panjang hampir selalu rusak.`, r`What is maximised is $\frac L{L+320}(1-p)^{L+320}$. The derivative of its logarithm, $\frac1L-\frac1{L+320}+\ln(1-p)=0$, gives $L(L+320) \approx \frac{320}{10^{-4}}=3.2\cdot10^6$, so $L\approx1636$ bits.

A frame that is too short is mostly header, and one that is too long is almost always damaged.`])),

  exam('kd-x-kereta', 'kd-nirkabel', 45, ['Sinyal di kereta cepat', 'Signal on a fast train'],
    [r`Sebuah telepon di kereta berkecepatan 300 km/jam memakai pembawa 3.5 GHz. Kecepatan cahaya $c = 3\cdot10^8$ m/s.

Sinyalnya datang lewat banyak pantulan, yang kadang saling menguatkan dan kadang saling meniadakan. Di **kanal Rayleigh** daya sesaatnya acak: perbandingan $x$ antara daya sesaat dan daya rata-rata punya kerapatan $e^{-x}$, untuk $x\ge0$.

Sambungan **putus** kalau daya sesaatnya di bawah sebuah ambang. Ambangnya dinyatakan dalam dB di bawah daya rata-rata. Itu juga cadangan daya, atau **margin**, yang dimiliki sambungan.

Pertanyaan terakhir tentang **CDMA**: semua pengguna memancar bersamaan di pita yang sama. Setiap bit dikalikan dengan kode acak dari $N$ potongan kecil (chip), dan penerima mengorelasikan yang diterimanya dengan kode pengguna yang diinginkan.`, r`A phone on a train travelling at 300 km/h uses a 3.5 GHz carrier. The speed of light is $c = 3\cdot10^8$ m/s.

Its signal arrives over many reflections, which sometimes add up and sometimes cancel. In a **Rayleigh channel** the instantaneous power is random: the ratio $x$ between the instantaneous and the mean power has the density $e^{-x}$, for $x\ge0$.

The link **breaks** when the instantaneous power is below a threshold. The threshold is given in dB below the mean power. That is also the reserve of power, or **margin**, that the link has.

The last question is about **CDMA**: all users transmit at the same time in the same band. Every bit is multiplied by a random code of $N$ small pieces (chips), and the receiver correlates what it gets with the code of the wanted user.`], {},
    [r`Jumlah dua daya yang saling bebas, masing-masing dengan kerapatan $e^{-x}$, punya kerapatan $xe^{-x}$.`, r`The sum of two independent powers, each with density $e^{-x}$, has the density $xe^{-x}$.`],
    part([r`Berapa geseran Doppler terbesar, yaitu kalau kereta bergerak tepat ke arah pemancar?`, r`What is the largest Doppler shift, when the train moves straight towards the transmitter?`], 'Hz', ((300 / 3.6) * 3.5e9) / 3e8, [r`$\frac{v}{c}f_c=\frac{83.3}{3\cdot10^8}\cdot3.5\cdot10^9=972$ Hz. Kanalnya karena itu berubah banyak dalam waktu sekitar setengah milidetik.`, r`$\frac{v}{c}f_c=\frac{83.3}{3\cdot10^8}\cdot3.5\cdot10^9=972$ Hz. The channel therefore changes a lot within about half a millisecond.`]),
    part([r`Sambungannya putus kalau dayanya lebih dari 15 dB di bawah rata-rata. Berapa persen peluangnya?`, r`The link breaks when its power is more than 15 dB below the mean. What is the probability, in percent?`], '%', 100 * (1 - exp(-M15)), [r`Ambangnya $x=10^{-1.5}=0.0316$. Peluangnya $\int_0^{0.0316}e^{-x}dx=1 - e^{-0.0316}=3.1\%$.`, r`The threshold is $x=10^{-1.5}=0.0316$. The probability is $\int_0^{0.0316}e^{-x}dx=1 - e^{-0.0316}=3.1\%$.`]),
    part([r`Teleponnya punya dua antena yang saling bebas, dan daya keduanya **dijumlahkan**. Ambangnya tetap sama. Berapa persen peluang putusnya sekarang?`, r`The phone has two independent antennas, and their powers are **added**. The threshold stays the same. What is the outage probability now, in percent?`], '%', 100 * (1 - exp(-M15) * (1 + M15)), [r`$\int_0^{x}te^{-t}dt=1 - e^{-x}(1+x) \approx \frac{x^2}2=0.049\%$, enam puluh kali lebih jarang.

Kalau hanya antena yang terkuat yang dipakai, peluangnya sekitar $x^2$, dua kali lebih buruk.`, r`$\int_0^{x}te^{-t}dt=1 - e^{-x}(1+x) \approx \frac{x^2}2=0.049\%$, sixty times rarer.

If only the stronger antenna is used, the probability is about $x^2$, twice as bad.`]),
    part([r`BPSK dengan satu antena punya SNR rata-rata $\bar\gamma=15$ dB per bit. Berapa rata-rata laju galat bitnya, dirata-ratakan atas semua keadaan kanal?`, r`BPSK with one antenna has a mean SNR of $\bar\gamma=15$ dB per bit. What is its mean bit error rate, averaged over all states of the channel?`], '', (1 - sqrt(1 / (1 + M15))) / 2, [r`Rata-ratakan $Q(\sqrt{2\bar\gamma x})$ dengan kerapatan $e^{-x}$. Hasilnya $\frac12\left(1 - \sqrt{\frac{\bar\gamma}{1+\bar\gamma}}\right)=7.7\cdot10^{-3}$, dengan $\bar\gamma = 31.6$.

Tanpa pemudaran galatnya di SNR ini hanya sekitar $10^{-15}$. Hampir semua galat terjadi di saat-saat sinyalnya lemah.`, r`Average $Q(\sqrt{2\bar\gamma x})$ over the density $e^{-x}$. The result is $\frac12\left(1 - \sqrt{\frac{\bar\gamma}{1+\bar\gamma}}\right)=7.7\cdot10^{-3}$, with $\bar\gamma = 31.6$.

Without fading the error rate at this SNR would be only about $10^{-15}$. Almost all errors happen in the moments when the signal is weak.`]),
    part([r`Berapa margin yang dibutuhkan satu antena supaya sambungannya putus hanya 1% dari waktu?`, r`Which margin does a single antenna need so that the link is broken only 1% of the time?`], 'dB', -dB(-log(0.99)), [r`$1-e^{-x}=0.01$ memberi $x = -\ln0.99 = 0.01005$, jadi marginnya 20 dB.`, r`$1-e^{-x}=0.01$ gives $x = -\ln0.99 = 0.01005$, so the margin is 20 dB.`]),
    part([r`Sebuah sel CDMA memakai $N=64$ chip per bit dan punya 9 pengguna yang diterima sama kuat. Derau termal diabaikan. Berapa SNR setelah korelator, untuk pengguna yang diinginkan?`, r`A CDMA cell uses $N=64$ chips per bit and has 9 users that are received with equal strength. Thermal noise is neglected. What is the SNR after the correlator, for the wanted user?`], 'dB', dB(8), [r`Korelator menjumlahkan sinyal yang diinginkan $N$ kali sefase, jadi dayanya $N^2$. Setiap pengguna lain menyumbang $N$ suku yang acak tandanya, dengan daya $N$.

SNR-nya $\frac{N^2}{8N} = \frac{64}8=8$, yaitu 9.0 dB. Setiap pengguna baru menurunkan mutu semua yang lain sedikit.`, r`The correlator adds the wanted signal $N$ times in phase, so its power is $N^2$. Every other user contributes $N$ terms of random sign, with a power of $N$.

The SNR is $\frac{N^2}{8N} = \frac{64}8=8$, which is 9.0 dB. Every new user lowers the quality of all the others a little.`])),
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
