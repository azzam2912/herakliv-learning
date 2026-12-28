// Exam and olympiad problems on probability; format in ../circuits/exam.js. tests/probability.test.js works out every answer another way.
import { exam, part, r } from '../circuits/exam.js';
import { tail } from './graphs-pr.js';

const { E, PI, acos, atan, exp, log, sqrt } = Math;
const same = (s) => [s, s];
const src = (name, url) => ({ source: { name, url } });
const sum = (xs) => xs.reduce((a, b) => a + b, 0);

const FIRST = [
  exam('pr-x-aksioma', 'pr-aksioma', 40, ['Daerah di dalam persegi', 'Regions of a square'],
    [r`$X$ dan $Y$ merata di $[0,1]$ dan saling bebas: sebuah titik acak di persegi satuan.`, r`$X$ and $Y$ are uniform on $[0,1]$ and independent: a random point of the unit square.`], {},
    [r`Gambar daerahnya. Untuk yang terakhir: potong persegi dengan garis lewat titik asal, lalu jumlahkan segitiganya. $\frac11-\frac13+\frac15-\dots=\frac\pi4$.`, r`Draw the region. For the last one, cut the square by lines through the origin and add the triangles. $\frac11-\frac13+\frac15-\dots=\frac\pi4$.`],
    part(same(r`$P(X+Y<0.6)$?`), '', 0.18, [r`Segitiga: $\frac{0.6^2}2$.`, r`A triangle: $\frac{0.6^2}2$.`]),
    part(same(r`$P(|X-Y|<0.2)$?`), '', 0.36, same(r`$1-0.8^2$.`)),
    part(same(r`$P(XY<0.2)$?`), '', 0.2 * (1 + log(5)), same(r`$0.2+\int_{0.2}^1\frac{0.2}xdx=0.2(1+\ln5)$.`)),
    part([r`Peluang $t^2+2Xt+Y=0$ punya akar real?`, r`The probability that $t^2+2Xt+Y=0$ has real roots?`], '', 1 / 3, [r`Syaratnya $Y\le X^2$: $\int_0^1x^2dx$.`, r`The condition is $Y\le X^2$: $\int_0^1x^2dx$.`]),
    part([r`Peluang bilangan bulat terdekat ke $\frac XY$ genap?`, r`The probability that the whole number nearest to $\frac XY$ is even?`], '', (5 - PI) / 4, [r`Dekat 0: $X<\frac Y2$, luas $\frac14$. Dekat $2n$: $\frac X{2n+1/2}<Y<\frac X{2n-1/2}$, luas $\frac1{4n-1}-\frac1{4n+1}$. Jumlahnya $\frac14+\left(\frac13-\frac15+\frac17-\dots\right)=\frac14+1-\frac\pi4$.`, r`Near 0: $X<\frac Y2$, area $\frac14$. Near $2n$: $\frac X{2n+1/2}<Y<\frac X{2n-1/2}$, area $\frac1{4n-1}-\frac1{4n+1}$. The sum is $\frac14+\left(\frac13-\frac15+\frac17-\dots\right)=\frac14+1-\frac\pi4$.`])),
  exam('pr-x-bayes', 'pr-bayes', 40, ['Positif, lalu positif lagi', 'Positive, and positive again'],
    [r`2% orang punya penyakit. Tesnya positif pada 95% dari yang sakit, dan pada 3% dari yang sehat.`, r`2% of people have a disease. The test is positive for 95% of the ill and for 3% of the healthy.`], {},
    [r`Nisbah buktinya $\frac{0.95}{0.03}$. Tiap tes yang bebas mengalikan taruhannya sekali lagi.`, r`The evidence ratio is $\frac{0.95}{0.03}$. Every independent test multiplies the odds once more.`],
    part([r`Peluang seseorang yang acak positif?`, r`The probability that a random person tests positive?`], '', 0.0484, same(r`$0.02\cdot0.95+0.98\cdot0.03$.`)),
    part([r`Peluang sakit kalau positif?`, r`The probability of illness after a positive test?`], '', 0.019 / 0.0484, same(r`$\frac{0.019}{0.0484}$.`)),
    part([r`Dan kalau tes kedua, yang bebas, juga positif?`, r`And if a second, independent test is positive too?`], '', (0.02 * 0.95 ** 2) / (0.02 * 0.95 ** 2 + 0.98 * 0.03 ** 2), [r`Taruhan $\frac{2}{98}\cdot\left(\frac{95}3\right)^2=20.5$.`, r`Odds $\frac{2}{98}\cdot\left(\frac{95}3\right)^2=20.5$.`]),
    part([r`Berapa persen peluang sakit kalau hasilnya negatif?`, r`What percentage chance of illness after a negative test?`], '%', (100 * 0.001) / (0.001 + 0.9506), same(r`$\frac{0.02\cdot0.05}{0.02\cdot0.05+0.98\cdot0.97}$.`)),
    part([r`Di penduduk dengan bagian sakit berapa satu hasil positif berarti 50%?`, r`In a population with what share of ill people does one positive test mean 50%?`], '%', 300 / 98, same(r`$0.95p=0.03(1-p)$.`)),
    part([r`Monty Hall dengan 5 pintu: kamu memilih satu, dan pembawa acara yang tahu isinya membuka **satu** pintu kambing lain. Kamu pindah ke salah satu dari tiga pintu tertutup lainnya. Peluang menang?`, r`Monty Hall with 5 doors: you pick one, and the host, who knows, opens **one** other door with a goat. You switch to one of the three other closed doors. The probability of winning?`], '', 4 / 15, [r`$\frac45$ terbagi rata di tiga pintu.`, r`$\frac45$ spread over three doors.`])),
  exam('pr-x-bebas', 'pr-bebas', 45, ['Hitung, lalu bagi', 'Count, then divide'],
    [r`Enam soal pencacahan yang nggak saling berhubungan. Semua percobaan bebas, dan semua susunan sama mungkin.`, r`Six unrelated counting problems. All trials are independent and all arrangements equally likely.`], {},
    [r`Pilih dulu **peran**, baru isinya. Untuk satu pasang: pilih angka pasangannya, coraknya, lalu tiga angka lain yang berbeda.`, r`Choose the **roles** first, then the contents. For one pair: choose its value, its suits, then three other different values.`],
    part([r`5 kartu dari 52. Peluang tepat satu pasang (dan tiga kartu lain yang semuanya berbeda angka)?`, r`5 cards from 52. The probability of exactly one pair (with three other cards of different values)?`], '', 1098240 / 2598960, same(r`$\frac{13\binom42\binom{12}34^3}{\binom{52}5}$.`)),
    part([r`12 percobaan dengan $p=0.3$. Peluang tepat 3 berhasil?`, r`12 trials with $p=0.3$. The probability of exactly 3 successes?`], '', 220 * 0.3 ** 3 * 0.7 ** 9, same(r`$\binom{12}3\,0.3^3\,0.7^9$.`)),
    part([r`5 modul yang masing-masing benar dengan peluang 0.9 memilih dengan mayoritas. Peluang hasilnya benar?`, r`5 modules, each right with probability 0.9, vote by majority. The probability of a right result?`], '', 0.99144, same(r`$10\cdot0.9^3\cdot0.01+5\cdot0.9^4\cdot0.1+0.9^5$.`)),
    part([r`5 orang. Peluang semuanya lahir di bulan yang berbeda (12 bulan sama mungkin)?`, r`5 people. The probability that all were born in different months (12 equally likely)?`], '', 95040 / 248832, same(r`$\frac{12\cdot11\cdot10\cdot9\cdot8}{12^5}$.`)),
    part([r`9 pekerjaan disebar acak ke 3 mesin. Peluang tiap mesin mendapat tepat 3?`, r`9 jobs are spread at random over 3 machines. The probability that each gets exactly 3?`], '', 1680 / 19683, same(r`$\frac{9!}{3!^3\,3^9}$.`)),
    part([r`$X$ adalah 3 bilangan acak berbeda dari $1$ sampai $10$, dan $Y$ 4 bilangan acak berbeda dari $1$ sampai $14$. Peluang semua $Y$ lebih besar dari semua $X$?`, r`$X$ is 3 random different numbers from $1$ to $10$, and $Y$ 4 random different numbers from $1$ to $14$. The probability that all of $Y$ exceed all of $X$?`], '', 1 / 35, [r`$\frac{\binom{14}7}{\binom{10}3\binom{14}4}=\frac{3!\,4!}{7!}$: 10 itu sendiri nggak berpengaruh.`, r`$\frac{\binom{14}7}{\binom{10}3\binom{14}4}=\frac{3!\,4!}{7!}$: the 10 itself does not matter.`])),
  exam('pr-x-diskrit', 'pr-diskrit', 45, ['Pecah jadi indikator', 'Split into indicators'],
    [r`Enam harapan. Hampir semuanya jadi satu baris kalau peubahnya ditulis sebagai jumlah.`, r`Six expectations. Nearly all take one line once the variable is written as a sum.`], {},
    [r`Tanya selalu: "satu tempat ini, berapa peluangnya menyumbang?"`, r`Always ask: "this one place, with what probability does it contribute?"`],
    part([r`10 jenis kupon, sama mungkin. Rata-rata berapa pembelian sampai lengkap?`, r`10 kinds of coupons, equally likely. How many purchases on average until complete?`], '', 10 * sum([...Array(10)].map((_, i) => 1 / (i + 1))), same(r`$10\left(1+\frac12+\dots+\frac1{10}\right)$.`)),
    part([r`Dan berapa jenis rata-rata yang sudah kamu punya sesudah 20 pembelian?`, r`And how many kinds do you hold on average after 20 purchases?`], '', 10 * (1 - 0.9 ** 20), same(r`$10(1-0.9^{20})$.`)),
    part([r`Menunggu keberhasilan pertama dengan $p=0.2$. Variansinya?`, r`Waiting for the first success with $p=0.2$. The variance?`], '', 20, same(r`$\frac{0.8}{0.04}$.`), 0),
    part([r`50 lemparan koin adil. Rata-rata berapa kelompok hasil berturut-turut yang sama?`, r`50 tosses of a fair coin. How many runs of equal results on average?`], '', 25.5, [r`$1+$ banyaknya pergantian: $1+\frac{49}2$.`, r`$1+$ the number of changes: $1+\frac{49}2$.`], 0),
    part([r`Rata-rata berapa lemparan sampai tiga gambar berturut-turut?`, r`How many tosses on average until three heads in a row?`], '', 14, [r`$e_{k}=2e_{k-1}+2$: 2, 6, 14.`, r`$e_{k}=2e_{k-1}+2$: 2, 6, 14.`], 0),
    part([r`100 kunci disebar acak ke 1000 tempat. Rata-rata berapa **pasang** kunci yang bertabrakan?`, r`100 keys are spread at random over 1000 slots. How many **pairs** of keys collide on average?`], '', 4.95, same(r`$\frac{\binom{100}2}{1000}$.`))),
  exam('pr-x-gabungan', 'pr-gabungan', 45, ['Kotak berisi chip', 'A box of chips'],
    [r`Kotak berisi 50 chip, 8 di antaranya cacat. Kamu mengambil 10 tanpa mengembalikan. Setelah itu tiga soal soal dadu dan urutan.`, r`A box holds 50 chips, 8 of them defective. You draw 10 without returning them. After that come three problems on dice and orders.`], {},
    [r`Variansi tanpa pengembalian punya faktor $\frac{N-n}{N-1}$. Untuk yang terbesar, pakai jumlah ekor.`, r`Without replacement the variance has the factor $\frac{N-n}{N-1}$. For the largest use the sum of tails.`],
    part([r`Rata-rata banyaknya yang cacat?`, r`The mean number of defects?`], '', 1.6, same(r`$10\cdot\frac8{50}$.`)),
    part([r`Variansinya?`, r`Its variance?`], '', (10 * 0.16 * 0.84 * 40) / 49, same(r`$10\cdot0.16\cdot0.84\cdot\frac{40}{49}$.`)),
    part([r`Peluang nggak ada yang cacat?`, r`The probability of no defects?`], '', [...Array(10)].reduce((q, _, i) => (q * (42 - i)) / (50 - i), 1), same(r`$\frac{42}{50}\cdot\frac{41}{49}\cdots\frac{33}{41}$.`)),
    part([r`Rata-rata angka terbesar dari 3 dadu?`, r`The mean of the largest of 3 dice?`], '', 6 - 225 / 216, same(r`$6-\frac{0+1+8+27+64+125}{216}$.`)),
    part([r`Kovariansi antara dadu pertama dan jumlah dua dadu?`, r`The covariance between the first die and the sum of two dice?`], '', 35 / 12, [r`Dadu kedua bebas, jadi tinggal $\operatorname{Var}$ satu dadu.`, r`The second die is independent, so only the $\operatorname{Var}$ of one die is left.`]),
    part([r`Simpangan baku banyaknya pasangan terbalik di urutan acak 20 angka?`, r`The standard deviation of the number of inversions in a random order of 20 numbers?`], '', sqrt((20 * 19 * 45) / 72), same(r`$\sqrt{\frac{20\cdot19\cdot45}{72}}$.`))),
];

const DENSITY = [
  exam('pr-x-rapat', 'pr-rapat', 45, ['Dari rapat ke jawaban', 'From density to answer'],
    [r`$X$ punya rapat $c\,x(2-x)$ di $[0,2]$. Setelah itu tiga soal pendek.`, r`$X$ has density $c\,x(2-x)$ on $[0,2]$. Three short problems follow.`], {},
    [r`Rapatnya simetris terhadap 1. Yang tengah dari tiga bilangan merata punya rapat $6x(1-x)$.`, r`The density is symmetric about 1. The middle of three uniform numbers has density $6x(1-x)$.`],
    part(same(r`$c$?`), '', 0.75, same(r`$c\left(4-\frac83\right)=1$.`)),
    part([r`Variansinya?`, r`The variance?`], '', 0.2, same(r`$E[X^2]=\frac34\left(8-\frac{32}5\right)=1.2$, $\;1.2-1$.`)),
    part(same(r`$P(X>1.5)$?`), '', 0.15625, same(r`$\frac34\left[x^2-\frac{x^3}3\right]_{1.5}^2$.`)),
    part([r`Tiga komponen dengan umur eksponensial, rata-rata 2, 3, dan 6 tahun. Peluang yang kedua rusak duluan?`, r`Three components have exponential lives with means 2, 3 and 6 years. The probability that the second fails first?`], '', 1 / 3, same(r`$\frac{1/3}{1/2+1/3+1/6}$.`)),
    part([r`Derau Gauss dengan $\sigma=4$ mV. Peluang besarnya lebih dari 10 mV?`, r`Gaussian noise with $\sigma=4$ mV. The probability that its size exceeds 10 mV?`], '', 2 * tail(2.5), same(r`$2P(Z>2.5)$.`)),
    part([r`$M$ yang tengah dari tiga bilangan merata di $[0,1]$. $E\left|M-\frac12\right|$?`, r`$M$ is the middle of three uniform numbers on $[0,1]$. $E\left|M-\frac12\right|$?`], '', 0.1875, [r`$2\int_0^{1/2}\left(\frac12-x\right)6x(1-x)dx=\frac3{16}$, di atas batas $\frac14\cdot\frac23$.`, r`$2\int_0^{1/2}\left(\frac12-x\right)6x(1-x)dx=\frac3{16}$, above the bound $\frac14\cdot\frac23$.`])),
  exam('pr-x-buffon', 'pr-buffon', 45, ['Jarum, kawat, dan panah', 'Needles, wires and darts'],
    [r`Lantai punya garis sejajar yang berjarak 4 cm. Benda dijatuhkan dengan letak dan sudut acak. Di bagian akhir, $X$ dan $Y$ Gauss baku yang bebas, dan $R=\sqrt{X^2+Y^2}$.`, r`A floor has parallel lines 4 cm apart. Objects are dropped with random position and angle. At the end, $X$ and $Y$ are independent standard Gaussians, and $R=\sqrt{X^2+Y^2}$.`], {},
    [r`Untuk jarum panjang, $\frac\ell2\sin\theta$ melewati $\frac d2$ di sebagian sudut: di sana ia pasti memotong.`, r`For a long needle, $\frac\ell2\sin\theta$ exceeds $\frac d2$ at some angles: there it is certain to cross.`],
    part([r`Jarum 2.5 cm. Peluang memotong garis?`, r`A 2.5 cm needle. The probability of crossing a line?`], '', 5 / (4 * PI), same(r`$\frac{2\cdot2.5}{4\pi}$.`)),
    part([r`Bingkai kawat persegi bersisi 1 cm. Rata-rata banyaknya perpotongan?`, r`A square wire frame of side 1 cm. The mean number of crossings?`], '', 2 / PI, [r`Bentuknya nggak penting: $\frac{2\cdot4}{4\pi}$.`, r`The shape does not matter: $\frac{2\cdot4}{4\pi}$.`]),
    part([r`Jarum 8 cm. Peluang memotong paling sedikit satu garis?`, r`An 8 cm needle. The probability of crossing at least one line?`], '', (2 / PI) * (acos(0.5) + 2 * (1 - sqrt(0.75))), same(r`$\frac2\pi\left(\arccos\frac12+2\left(1-\sqrt{1-\frac14}\right)\right)$.`)),
    part(same(r`$P(R>2.5)$?`), '', exp(-3.125), same(r`$e^{-2.5^2/2}$.`)),
    part(same(r`$E[R]$?`), '', sqrt(PI / 2), same(r`$\int_0^\infty P(R>r)\,dr=\int_0^\infty e^{-r^2/2}dr=\sqrt{\frac\pi2}$.`)),
    part([r`Titik acak merata di cakram berjari-jari 3. Rata-rata jaraknya ke pusat?`, r`A uniform random point in a disc of radius 3. The mean distance to the centre?`], '', 2, same(r`$\int_0^3r\cdot\frac{2r}9dr$.`))),
  exam('pr-x-konvolusi', 'pr-konvolusi', 45, ['Dijumlahkan, dikalikan, dibagi', 'Added, multiplied, divided'],
    [r`Semua peubah di sini saling bebas. $U_i$ merata di $[0,1]$, $Z_i$ Gauss baku.`, r`All variables here are independent. The $U_i$ are uniform on $[0,1]$, the $Z_i$ standard Gaussian.`], {},
    [r`$P(U_1+U_2+U_3<s)$ untuk $1<s<2$: volume $\frac{s^3}6$ dikurangi tiga pojok $\frac{(s-1)^3}6$.`, r`$P(U_1+U_2+U_3<s)$ for $1<s<2$: the volume $\frac{s^3}6$ minus three corners of $\frac{(s-1)^3}6$.`],
    part(same(r`$P(U_1+U_2+U_3<1)$?`), '', 1 / 6, same(r`$\frac1{3!}$.`)),
    part(same(r`$P(U_1+U_2+U_3<1.2)$?`), '', (1.2 ** 3 - 3 * 0.2 ** 3) / 6, same(r`$\frac{1.728-0.024}6$.`)),
    part([r`Tiga tahap eksponensial dengan rata-rata 2 ms. Peluang seluruhnya lebih dari 10 ms?`, r`Three exponential stages of mean 2 ms. The probability that all together take more than 10 ms?`], '', 18.5 * exp(-5), same(r`$e^{-5}\left(1+5+\frac{25}2\right)$.`)),
    part([r`Tunda data 920 ps ($\sigma=24$), tunda clock 40 ps ($\sigma=7$), periode 1000 ps. Peluang datanya terlambat?`, r`Data delay 920 ps ($\sigma=24$), clock delay 40 ps ($\sigma=7$), period 1000 ps. The probability that data is late?`], '', tail(4.8), [r`Longgar $120$ ps, $\sigma=\sqrt{576+49}=25$: $P(Z>4.8)$.`, r`Slack $120$ ps, $\sigma=\sqrt{576+49}=25$: $P(Z>4.8)$.`]),
    part(same(r`$P\left(\left|\frac{Z_1}{Z_2}\right|>2\right)$?`), '', 1 - (2 / PI) * atan(2), same(r`$1-\frac2\pi\arctan2$.`)),
    part([r`Rata-rata berapa $U_i$ yang harus dijumlahkan sampai lebih dari 1?`, r`How many $U_i$ must be added on average to exceed 1?`], '', E, same(r`$\sum\frac1{n!}$.`))),
  exam('pr-x-tingkat', 'pr-tingkat', 45, ['Di dalam dan di antara', 'Within and between'],
    [r`Kapan pun ada sesuatu yang acak di dalam sesuatu yang acak, pecah variansinya.`, r`Whenever something random sits inside something random, split the variance.`], {},
    [r`$\operatorname{Var}X=E[\operatorname{Var}(X|Y)]+\operatorname{Var}(E[X|Y])$. Untuk dua Gauss: $Y=\rho X+\sqrt{1-\rho^2}Z$, dan pakai sudut.`, r`$\operatorname{Var}X=E[\operatorname{Var}(X|Y)]+\operatorname{Var}(E[X|Y])$. For two Gaussians: $Y=\rho X+\sqrt{1-\rho^2}Z$, and use an angle.`],
    part([r`Banyaknya paket Poisson dengan rata-rata 50. Panjangnya rata-rata 4 dengan variansi 9. Simpangan baku totalnya?`, r`The number of packets is Poisson with mean 50. Their lengths have mean 4 and variance 9. The standard deviation of the total?`], '', sqrt(1250), same(r`$\sqrt{50\cdot9+16\cdot50}$.`)),
    part([r`30% data dari mesin dengan rata-rata 2 dan $\sigma=1$, 70% dari mesin dengan rata-rata 5 dan $\sigma=2$. Variansi seluruhnya?`, r`30% of the data come from a machine with mean 2 and $\sigma=1$, 70% from one with mean 5 and $\sigma=2$. The overall variance?`], '', 4.99, same(r`$0.3+2.8+0.3\cdot0.7\cdot3^2$.`)),
    part([r`Dua nilai Gauss dengan rata-rata 70, $\sigma=10$, dan $\rho=0.6$. Seseorang dapat 90 di yang pertama. Rata-rata nilai keduanya?`, r`Two Gaussian scores with mean 70, $\sigma=10$ and $\rho=0.6$. Someone gets 90 in the first. The mean of their second score?`], '', 82, same(r`$70+0.6\cdot20$.`)),
    part([r`Peluang keduanya di atas 70?`, r`The probability that both are above 70?`], '', 0.25 + Math.asin(0.6) / (2 * PI), [r`$\frac14+\frac{\arcsin\rho}{2\pi}$: setelah dibakukan, daerahnya irisan bersudut $\frac\pi2+\arcsin\rho$.`, r`$\frac14+\frac{\arcsin\rho}{2\pi}$: after whitening, the region is a wedge of angle $\frac\pi2+\arcsin\rho$.`]),
    part([r`Tiap elektron menghasilkan rata-rata 1.5 elektron baru dengan variansi 1, selama 5 generasi. Variansi banyaknya di generasi ke-5, mulai dari satu?`, r`Each electron yields 1.5 new ones on average with variance 1, for 5 generations. The variance of the number in generation 5, starting from one?`], '', (1.5 ** 4 * (1.5 ** 5 - 1)) / 0.5, same(r`$\mu^4\frac{\mu^5-1}{\mu-1}$.`)),
    part([r`Tongkat 1 m dipatahkan di titik acak, dan yang kiri disimpan. Diulang sampai tiga kali. Variansi panjangnya (m²)?`, r`A 1 m stick is broken at a random point and the left part kept. Three times in all. The variance of its length (m²)?`], '', 1 / 27 - 1 / 64, same(r`$\left(\frac13\right)^3-\left(\frac12\right)^6$.`))),
];

const LONG = [
  exam('pr-x-poisson', 'pr-poisson', 45, ['Panggilan yang datang acak', 'Calls that come at random'],
    [r`Panggilan datang menurut Poisson, 12 per jam. Seperempat di antaranya panjang, saling bebas.`, r`Calls arrive as a Poisson process, 12 per hour. A quarter of them are long, independently.`], {},
    [r`Yang panjang adalah proses Poisson sendiri, 3 per jam. Kalau totalnya diketahui, tempat kejadiannya merata.`, r`Long calls form a Poisson process of their own, 3 per hour. Given the total, the events are placed uniformly.`],
    part([r`Peluang nggak ada panggilan dalam 10 menit?`, r`The probability of no call in 10 minutes?`], '', exp(-2), same(r`$e^{-2}$.`)),
    part([r`Peluang paling sedikit 3 dalam 10 menit?`, r`The probability of at least 3 in 10 minutes?`], '', 1 - 5 * exp(-2), same(r`$1-e^{-2}(1+2+2)$.`)),
    part([r`Peluang nggak ada panggilan panjang dalam setengah jam?`, r`The probability of no long call in half an hour?`], '', exp(-1.5), same(r`$e^{-1.5}$.`)),
    part([r`Ada tepat 5 panggilan dalam satu jam. Peluang tepat 2 di antaranya di 20 menit pertama?`, r`There were exactly 5 calls in an hour. The probability that exactly 2 of them came in the first 20 minutes?`], '', 80 / 243, same(r`$\binom52\left(\frac13\right)^2\left(\frac23\right)^3$.`)),
    part([r`Bus datang dengan jarak merata di antara 4 dan 16 menit. Rata-rata tunggumu dalam menit kalau datang di waktu acak?`, r`Bus intervals are uniform between 4 and 16 minutes. Your mean wait in minutes if you arrive at a random time?`], '', 5.6, same(r`$\frac{E[T^2]}{2E[T]}=\frac{100+12}{20}$.`)),
    part([r`Foton datang $2\cdot10^6$ per detik, dan detektor buta 100 ns sesudah tiap klik. Laju klik?`, r`Photons arrive at $2\cdot10^6$ per second, and the detector is blind for 100 ns after each click. The click rate?`], 'Hz', 2e6 / 1.2, same(r`$\frac{\lambda}{1+\lambda\tau}$.`))),
  exam('pr-x-markov', 'pr-markov', 50, ['Berjalan tanpa ingatan', 'Walking without memory'],
    [r`Kanal: bagus jadi buruk dengan peluang 0.2 per langkah, buruk jadi bagus dengan 0.05. Setelah itu judi, pola koin, dan raja catur.`, r`A channel: good turns bad with probability 0.2 per step, bad turns good with 0.05. Then come gambling, coin patterns and a chess king.`], {},
    [r`Lama main yang adil: $D_i=1+\frac{D_{i-1}+D_{i+1}}2$ punya jawaban $i(N-i)$. Waktu kembali $\frac1{\pi_i}$.`, r`The length of a fair game: $D_i=1+\frac{D_{i-1}+D_{i+1}}2$ has the solution $i(N-i)$. The return time is $\frac1{\pi_i}$.`],
    part([r`Bagian waktu kanalnya bagus?`, r`The share of time the channel is good?`], '', 0.2, same(r`$\frac{0.05}{0.25}$.`)),
    part([r`Mulai dari bagus. Peluang bagus sesudah 4 langkah?`, r`Starting from good. The probability of good after 4 steps?`], '', 0.2 + 0.8 * 0.75 ** 4, same(r`$0.2+0.8\cdot0.75^4$.`)),
    part([r`Judi dengan $p=0.49$ per main, dari 100 keping, berhenti di 0 atau 200. Peluang sampai 200?`, r`A game with $p=0.49$ per round, from 100 chips, stopping at 0 or 200. The probability of reaching 200?`], '', 1 / (1 + (51 / 49) ** 100), same(r`$\frac1{1+(51/49)^{100}}$.`)),
    part([r`Judi adil dari 10 keping, berhenti di 0 atau 30. Rata-rata berapa kali main?`, r`A fair game from 10 chips, stopping at 0 or 30. How many rounds on average?`], '', 200, same(r`$10\cdot20$.`)),
    part([r`Rata-rata berapa lemparan koin adil sampai muncul gambar, angka, gambar, angka berturut-turut?`, r`How many tosses of a fair coin on average until heads, tails, heads, tails appear in a row?`], '', 20, [r`Selesaikan rantai dengan 4 keadaan. (Rumus cepatnya: $2^4+2^2$, dari pola yang cocok dengan awalnya sendiri.)`, r`Solve the chain with 4 states. (The quick formula: $2^4+2^2$, from where the pattern matches its own start.)`]),
    part([r`Raja catur bergerak acak di papan $8\times8$ yang kosong, mulai dari pojok. Rata-rata berapa langkah sampai kembali?`, r`A chess king moves at random on an empty $8\times8$ board, starting in a corner. How many moves on average until it returns?`], '', 140, [r`Banyaknya langkah sah: $4\cdot3+24\cdot5+36\cdot8=420$. Pojok punya 3.`, r`Legal moves: $4\cdot3+24\cdot5+36\cdot8=420$. A corner has 3.`])),
  exam('pr-x-besar', 'pr-besar', 45, ['Berapa sampel yang cukup?', 'How many samples are enough?'],
    [r`Kamu merencanakan tes. Tiap jawaban harus bisa dipertahankan di depan orang yang nggak percaya.`, r`You are planning a test. Every answer must stand up to someone who does not believe you.`], {},
    [r`Chebyshev: $\frac{\sigma^2}{n\epsilon^2}$ dengan $\sigma^2\le\frac14$. Hoeffding dua sisi: $2e^{-2n\epsilon^2}$.`, r`Chebyshev: $\frac{\sigma^2}{n\epsilon^2}$ with $\sigma^2\le\frac14$. Hoeffding, two-sided: $2e^{-2n\epsilon^2}$.`],
    part([r`Taksir sebuah peluang sampai $\pm0.05$ dengan keyakinan 90%. Berapa sampel menurut Chebyshev?`, r`Estimate a probability to $\pm0.05$ with 90% confidence. How many samples by Chebyshev?`], '', 1000, same(r`$\frac{0.25}{0.0025\cdot0.1}$.`)),
    part([r`Dan menurut Hoeffding (bilangan bulat)?`, r`And by Hoeffding (a whole number)?`], '', 600, same(r`$\frac{\ln20}{0.005}=599.1$.`), 0),
    part([r`5000 tes tanpa gagal. Batas atas peluang gagal dengan keyakinan 99%?`, r`5000 tests without failure. The upper limit on the failure probability with 99% confidence?`], '', 1 - 0.01 ** (1 / 5000), same(r`$(1-p)^{5000}=0.01$, $\;p\approx\frac{4.6}{5000}$.`)),
    part([r`Cuma rata-rata dan $\sigma$ yang diketahui. Batas terbaik untuk peluang melewati $\mu+2\sigma$ (satu sisi)?`, r`Only the mean and $\sigma$ are known. The best bound on the probability of exceeding $\mu+2\sigma$ (one side)?`], '', 0.2, same(r`$\frac1{1+4}$.`)),
    part([r`$\pi$ ditaksir dengan $10^6$ titik acak di persegi: 4 kali bagian yang jatuh di seperempat lingkaran. Simpangan bakunya?`, r`$\pi$ is estimated with $10^6$ random points in a square: 4 times the share in the quarter circle. The standard deviation?`], '', sqrt(PI * (4 - PI)) / 1000, same(r`$4\sqrt{\frac{\frac\pi4\left(1-\frac\pi4\right)}{10^6}}$.`)),
    part([r`10 kasus sama mungkin di tiap tes acak. Batas gabungan untuk peluang ada kasus yang belum muncul sesudah 100 tes?`, r`10 cases are equally likely in each random test. The union bound on the probability that some case has not come up after 100 tests?`], '', 10 * 0.9 ** 100, same(r`$10\cdot0.9^{100}$.`))),
  exam('pr-x-pusat', 'pr-pusat', 45, ['Bentuk yang selalu muncul', 'The shape that always appears'],
    [r`Pakai teorema limit pusat, dan untuk hitungan bulat pakai koreksi setengah.`, r`Use the central limit theorem, and the half correction for whole counts.`], {},
    [r`Variansi merata di $[0,a]$ adalah $\frac{a^2}{12}$. $\ln M(s)$ diturunkan dua kali di 0 memberi variansi.`, r`The variance of a uniform on $[0,a]$ is $\frac{a^2}{12}$. The second derivative of $\ln M(s)$ at 0 is the variance.`],
    part([r`400 lemparan koin adil. Peluang paling sedikit 215 gambar?`, r`400 tosses of a fair coin. The probability of at least 215 heads?`], '', tail(1.45), same(r`$P\left(Z>\frac{214.5-200}{10}\right)$.`), 0.01),
    part([r`75 bilangan merata di $[0,2]$ dijumlahkan. Simpangan bakunya?`, r`75 uniform numbers on $[0,2]$ are added. The standard deviation?`], '', 5, same(r`$\sqrt{75\cdot\frac4{12}}$.`)),
    part([r`Peluang jumlah itu lebih dari 82?`, r`The probability that this sum exceeds 82?`], '', tail(1.4), same(r`$P\left(Z>\frac{82-75}5\right)$.`), 0.01),
    part([r`Paling sedikit berapa pengukuran supaya rata-ratanya di dalam $0.1\sigma$ dengan peluang 95%?`, r`At least how many measurements put the mean within $0.1\sigma$ with probability 95%?`], '', 385, same(r`$(1.96\cdot10)^2=384.1$.`), 0),
    part([r`$M_X(s)=(1-2s)^{-3}$. $\operatorname{Var}X$?`, r`$M_X(s)=(1-2s)^{-3}$. $\operatorname{Var}X$?`], '', 12, [r`$(-3\ln(1-2s))''=\frac{12}{(1-2s)^2}$. Jumlah tiga eksponensial dengan rata-rata 2.`, r`$(-3\ln(1-2s))''=\frac{12}{(1-2s)^2}$. A sum of three exponentials with mean 2.`]),
    part([r`$\ln G\sim N(1,0.5)$. Berapa kali rata-rata $G$ lebih besar dari nilai tengahnya?`, r`$\ln G\sim N(1,0.5)$. How many times larger is the mean of $G$ than its median?`], '', exp(0.25), same(r`$\frac{e^{1+0.25}}{e^1}$.`))),
  exam('pr-x-inferensi', 'pr-inferensi', 50, ['Dari data ke kesimpulan', 'From data to conclusion'],
    [r`Sebuah koin yang nggak dikenal memberi 7 gambar dari 10 lemparan. Setelah itu survei, nomor seri, uji, dan pelamar.`, r`An unknown coin gives 7 heads in 10 tosses. Then a survey, serial numbers, a test, and applicants.`], {},
    [r`Rapat $\propto p^{a-1}(1-p)^{b-1}$ punya rata-rata $\frac a{a+b}$ dan variansi $\frac{ab}{(a+b)^2(a+b+1)}$.`, r`A density $\propto p^{a-1}(1-p)^{b-1}$ has mean $\frac a{a+b}$ and variance $\frac{ab}{(a+b)^2(a+b+1)}$.`],
    part([r`Rapat awal merata. Peluang gambar di lemparan berikutnya?`, r`Uniform prior. The probability of heads on the next toss?`], '', 2 / 3, same(r`$\frac8{12}$.`)),
    part([r`Simpangan baku kepercayaanmu soal $p$ sekarang?`, r`The standard deviation of your belief about $p$ now?`], '', sqrt(32 / (144 * 13)), same(r`$\sqrt{\frac{8\cdot4}{144\cdot13}}$.`)),
    part([r`240 dari 600 orang menjawab ya. Setengah lebar selang kepercayaan 95%, dalam persen?`, r`240 of 600 people say yes. Half the width of the 95% confidence interval, in percent?`], '%', 196 * sqrt(0.24 / 600), same(r`$1.96\sqrt{\frac{0.4\cdot0.6}{600}}$.`)),
    part([r`4 tank tertangkap dari $1,\dots,N$, yang terbesar bernomor 75. Taksiran $N$ tanpa bias?`, r`4 tanks are captured out of $1,\dots,N$, the largest numbered 75. The unbiased estimate of $N$?`], '', 92.75, same(r`$75\cdot\frac54-1$.`)),
    part([r`9 sampel dengan $\sigma=1$, rata-ratanya 0 di $H_0$ dan 1 di $H_1$. Tuduhan salah 5%. Peluang menemukan $H_1$ dengan uji terbaik?`, r`9 samples with $\sigma=1$, mean 0 under $H_0$ and 1 under $H_1$. False alarms 5%. The detection probability of the best test?`], '', 1 - tail(3 - 1.6448536), [r`Bandingkan $\bar x$ dengan $\frac{1.645}3$: $P(Z>1.645-3)$.`, r`Compare $\bar x$ with $\frac{1.645}3$: $P(Z>1.645-3)$.`]),
    part([r`10 pelamar dalam urutan acak. Tolak 3 yang pertama, lalu terima yang pertama kali lebih baik dari semuanya. Peluang mendapat yang terbaik?`, r`10 applicants in random order. Reject the first 3, then accept the first who beats them all. The probability of getting the best?`], '', 0.3 * sum([3, 4, 5, 6, 7, 8, 9].map((k) => 1 / k)), same(r`$\frac3{10}\left(\frac13+\frac14+\dots+\frac19\right)$.`))),
];

const OLYMPIAD = [
  exam('pr-x-lingkaran', 'pr-bebas', 60, ['Titik acak di lingkaran', 'Random points on a circle'],
    [r`Sebanyak $n$ titik dipilih secara acak, merata, dan saling bebas di sebuah lingkaran. Kalau titik yang bertetangga dihubungkan dengan tali busur, terbentuk segi-$n$ yang cembung. Soal aslinya: untuk $n\ge4$, berapa peluang segi-$n$ itu punya paling sedikit satu sudut lancip, yaitu sudut di bawah $90°$?

Di sini kamu mengerjakannya untuk $n=6$. Bagian (f) kembali ke segitiga.

**Gagasan utamanya.** Pilih titik-titik itu dalam dua langkah. Pertama pilih 6 **garis tengah** secara acak. Garis-garis itu punya 12 ujung di lingkaran. Lalu untuk setiap garis tengah, lempar koin adil untuk memilih salah satu dari kedua ujungnya. Hasilnya tetap 6 titik yang acak dan bebas. Keuntungannya: sekarang cukup kita hitung hasil $2^6=64$ lemparan koin itu, dan setiap hasil sama peluangnya.

Kita juga perlu teorema sudut keliling: sudut dengan titik sudut di lingkaran besarnya setengah dari busur di hadapannya.`, r`A number $n$ of points are chosen at random on a circle, uniformly and independently. If neighbouring points are joined by chords, a convex $n$-gon appears. The original problem: for $n\ge4$, what is the probability that this $n$-gon has at least one acute angle, that is, an angle below $90°$?

Here you work it out for $n=6$. Part (f) returns to the triangle.

**The main idea.** Choose the points in two steps. First choose 6 **diameters** at random. They have 12 ends on the circle. Then for every diameter flip a fair coin to choose one of its two ends. The result is still 6 random independent points. The advantage: it is now enough to count the $2^6=64$ outcomes of the coins, and every outcome has the same probability.

We also need the inscribed angle theorem: an angle with its vertex on the circle is half of the arc opposite to it.`],
    src('Putnam 2005 A6 (ditulis ulang untuk n = 6, dibagi menjadi langkah-langkah; (f) ditambahkan)', 'https://kskedlaya.org/putnam-archive/2005.pdf'),
    [r`Keenam titik ada di satu setengah lingkaran persis kalau keenam ujung yang terpilih berurutan di antara ke-12 ujung itu. Sudut di $P$ lancip persis kalau kelima titik yang lain ada di sebuah busur yang lebih pendek dari setengah lingkaran dan tidak memuat $P$.`, r`All six points lie in one half circle exactly if the six chosen ends are consecutive among the 12 ends. The angle at $P$ is acute exactly if the other five points lie in an arc that is shorter than half the circle and does not contain $P$.`],
    part([r`Berapa peluang keenam titik ada di dalam satu setengah lingkaran?`, r`What is the probability that all six points lie in one half circle?`], '', 0.1875, [r`Setiap setengah lingkaran memuat tepat satu ujung dari setiap garis tengah, yaitu 6 ujung yang berurutan. Jadi keenam titik ada di satu setengah lingkaran persis kalau yang terpilih adalah 6 ujung yang berurutan. Urutan seperti itu bisa dimulai di salah satu dari 12 ujung. Peluangnya $\frac{12}{64}=0.1875$. Untuk $n$ titik rumusnya $\frac{2n}{2^n}$.`, r`Every half circle contains exactly one end of every diameter, which are 6 consecutive ends. So all six points lie in one half circle exactly if the chosen ones are 6 consecutive ends. Such a run can start at any of the 12 ends. The probability is $\frac{12}{64}=0.1875$. For $n$ points the formula is $\frac{2n}{2^n}$.`]),
    part([r`Ambil satu titik tertentu, $P$. Berapa peluang sudut segi enam di $P$ lancip?`, r`Take one given point, $P$. What is the probability that the angle of the hexagon at $P$ is acute?`], '', 0.1875, [r`**Kapan lancip.** Sudut di $P$ menghadap busur antara kedua tetangganya yang tidak memuat $P$. Semua titik lain ada di busur itu. Sudutnya lancip persis kalau busur itu kurang dari $180°$.

**Lima titik yang lain.** Mereka harus berurutan di antara 10 ujung dari kelima garis tengahnya. Ada 10 cara dari $2^5=32$.

**Letak $P$.** Ke-10 ujung itu membagi lingkaran menjadi 10 celah, dan $P$ ada di salah satunya dengan peluang yang sama. Blok 5 ujung yang berurutan punya 4 celah di dalamnya dan 6 celah di luarnya. Titik $P$ harus ada di luar. Jadi peluangnya

$$\frac{10}{32}\cdot\frac6{10}=\frac{12}{64}=0.1875$$`, r`**When it is acute.** The angle at $P$ is opposite to the arc between its two neighbours that does not contain $P$. All the other points lie on this arc. The angle is acute exactly if the arc is less than $180°$.

**The other five points.** They must be consecutive among the 10 ends of their five diameters. There are 10 ways out of $2^5=32$.

**The place of $P$.** The 10 ends divide the circle into 10 gaps, and $P$ is in each of them with the same probability. A block of 5 consecutive ends has 4 gaps inside it and 6 gaps outside it. The point $P$ must be outside. So the probability is

$$\frac{10}{32}\cdot\frac6{10}=\frac{12}{64}=0.1875$$`]),
    part([r`Berapa rata-rata banyaknya sudut lancip di segi enam itu?`, r`What is the mean number of acute angles of this hexagon?`], '', 1.125, [r`Nilai harapan sebuah jumlah adalah jumlah nilai harapannya, juga kalau kejadiannya tidak saling bebas. Ada 6 titik, masing-masing dengan peluang dari (b): $6\cdot\frac{12}{64}=1.125$.`, r`The expectation of a sum is the sum of the expectations, even if the events are not independent. There are 6 points, each with the probability of (b): $6\cdot\frac{12}{64}=1.125$.`]),
    part([r`Berapa peluang segi enam itu punya paling sedikit satu sudut lancip?`, r`What is the probability that this hexagon has at least one acute angle?`], '', 0.75, [r`Misalkan sudut di $P$ lancip, dan kelima titik lain, searah jarum jam dari $P$, adalah $e_1,\dots,e_5$. Titik $P$ ada di salah satu dari 6 celah di luar blok itu, dengan peluang yang sama.

**Titik mana lagi yang bisa lancip.** Untuk $e_2$, $e_3$, dan $e_4$, titik-titik lainnya tersebar di busur yang lebih dari setengah lingkaran, jadi sudutnya tumpul. Tinggal kedua tetangga $P$.

**Tetangga $e_1$.** Sudutnya lancip kalau busur dari $e_2$ sampai $P$ kurang dari setengah lingkaran, jadi kalau $P$ ada sebelum ujung yang berhadapan dengan $e_2$. Itu terjadi untuk 2 dari 6 celah. Untuk $e_5$ berlaku hal yang sama di sisi lain, dengan 2 celah yang berbeda. Jadi tidak pernah ada tiga sudut lancip.

**Hitung.** Rata-rata banyaknya pasangan bertetangga yang keduanya lancip adalah $1.125\cdot\frac26=0.375$. Sudut lancip yang ada paling banyak dua, jadi peluang paling sedikit satu adalah rata-ratanya dikurangi peluang ada dua:

$$1.125-0.375=0.75$$

Untuk $n$ umum cara yang sama memberi $\frac{n(n-2)}{2^{n-1}}$, jawaban soal aslinya. $\blacksquare$`, r`Suppose the angle at $P$ is acute, and the other five points, clockwise from $P$, are $e_1,\dots,e_5$. The point $P$ is in one of the 6 gaps outside this block, with equal probabilities.

**Which other points can be acute.** For $e_2$, $e_3$ and $e_4$ the other points are spread over an arc of more than half the circle, so their angles are obtuse. Only the two neighbours of $P$ are left.

**The neighbour $e_1$.** Its angle is acute if the arc from $e_2$ to $P$ is less than half the circle, so if $P$ comes before the end opposite to $e_2$. This happens for 2 of the 6 gaps. For $e_5$ the same holds on the other side, with 2 different gaps. So there are never three acute angles.

**Count.** The mean number of neighbouring pairs that are both acute is $1.125\cdot\frac26=0.375$. There are at most two acute angles, so the probability of at least one is the mean minus the probability of two:

$$1.125-0.375=0.75$$

For general $n$ the same method gives $\frac{n(n-2)}{2^{n-1}}$, the answer to the original problem. $\blacksquare$`]),
    part([r`Berapa peluang ada tepat dua sudut lancip?`, r`What is the probability of exactly two acute angles?`], '', 0.375, [r`Tulis $P_1$ dan $P_2$ untuk peluang tepat satu dan tepat dua sudut lancip. Lebih dari dua tidak mungkin. Jadi rata-ratanya $P_1+2P_2=1.125$, dan dari (d) $P_1+P_2=0.75$. Selisihnya $P_2=0.375$, sama dengan peluang pasangan bertetangga di pembahasan (d).`, r`Write $P_1$ and $P_2$ for the probabilities of exactly one and exactly two acute angles. More than two is impossible. So the mean is $P_1+2P_2=1.125$, and by (d) $P_1+P_2=0.75$. The difference is $P_2=0.375$, the same as the probability of a neighbouring pair in the solution of (d).`]),
    part([r`Sekarang tiga titik acak membentuk sebuah segitiga. Berapa peluang pusat lingkaran ada di dalam segitiga itu?`, r`Now three random points form a triangle. What is the probability that the centre of the circle lies inside this triangle?`], '', 0.25, [r`Pusat lingkaran ada di luar segitiga persis kalau ketiga titik ada di satu setengah lingkaran. Dengan rumus di (a) peluangnya $\frac{2\cdot3}{2^3}=\frac34$. Jadi peluang pusatnya di dalam $1-\frac34=\frac14$. Itu juga peluang segitiganya lancip.`, r`The centre is outside the triangle exactly if all three points lie in one half circle. By the formula in (a) this has the probability $\frac{2\cdot3}{2^3}=\frac34$. So the centre is inside with probability $1-\frac34=\frac14$. That is also the probability that the triangle is acute.`])),
  exam('pr-x-turun', 'pr-konvolusi', 60, ['Berhenti begitu naik', 'Stop as soon as it rises'],
    [r`Bilangan $X_1,X_2,X_3,\dots$ dipilih secara acak, merata di antara 0 dan 1, dan saling bebas. Kita membacanya satu per satu. Selama setiap bilangan tidak lebih besar dari yang sebelumnya, kita terus. Tulis $k$ untuk indeks pertama dengan $X_k<X_{k+1}$. Jadi $X_1\ge X_2\ge\dots\ge X_k$, lalu nilainya naik. Kalau tidak pernah naik, $k=\infty$, tetapi peluangnya nol.

Soal aslinya: cari nilai harapan dari

$$S=\sum_{i=1}^k\frac{X_i}{2^i}$$

**Contoh.** Kalau bilangannya $0.8,\ 0.5,\ 0.3,\ 0.6,\dots$, maka $k=3$ dan $S=\frac{0.8}2+\frac{0.5}4+\frac{0.3}8=0.5625$.

Tulis $E[Y]$ untuk nilai harapan sebuah besaran acak $Y$, yaitu rata-ratanya kalau percobaannya diulang sangat sering.`, r`The numbers $X_1,X_2,X_3,\dots$ are chosen at random, uniformly between 0 and 1, and independently. We read them one by one. As long as each number is not larger than the one before, we go on. Write $k$ for the first index with $X_k<X_{k+1}$. So $X_1\ge X_2\ge\dots\ge X_k$, and then the value rises. If it never rises, $k=\infty$, but this has probability zero.

The original problem: find the expected value of

$$S=\sum_{i=1}^k\frac{X_i}{2^i}$$

**Example.** If the numbers are $0.8,\ 0.5,\ 0.3,\ 0.6,\dots$, then $k=3$ and $S=\frac{0.8}2+\frac{0.5}4+\frac{0.3}8=0.5625$.

Write $E[Y]$ for the expected value of a random quantity $Y$, which is its mean if the experiment is repeated very often.`],
    src('Putnam 2022 A4 (ditulis ulang; semua bagian selain (c) ditambahkan)', 'https://kskedlaya.org/putnam-archive/2022.pdf'),
    [r`Kejadian $k\ge i$ sama dengan $X_1\ge X_2\ge\dots\ge X_i$. Kalau itu terjadi, $X_i$ adalah yang terkecil dari $i$ bilangan. Yang terkecil dari $i$ bilangan merata, $m$, punya $E[m]=\frac1{i+1}$ dan $E[m^2]=\frac2{(i+1)(i+2)}$.`, r`The event $k\ge i$ is the same as $X_1\ge X_2\ge\dots\ge X_i$. If it happens, $X_i$ is the smallest of $i$ numbers. The smallest of $i$ uniform numbers, $m$, has $E[m]=\frac1{i+1}$ and $E[m^2]=\frac2{(i+1)(i+2)}$.`],
    part([r`Berapa peluang $k\ge4$?`, r`What is the probability of $k\ge4$?`], '', 1 / 24, [r`Syaratnya $X_1\ge X_2\ge X_3\ge X_4$. Empat bilangan yang bebas bisa tersusun dalam $4!=24$ urutan, dan semua urutan sama peluangnya. Hanya satu yang menurun, jadi peluangnya $\frac1{24}$. Umumnya $P(k\ge i)=\frac1{i!}$.`, r`The condition is $X_1\ge X_2\ge X_3\ge X_4$. Four independent numbers can come in $4!=24$ orders, and all orders are equally probable. Only one of them is decreasing, so the probability is $\frac1{24}$. In general $P(k\ge i)=\frac1{i!}$.`]),
    part([r`Berapa $E[k]$?`, r`What is $E[k]$?`], '', E - 1, [r`Untuk besaran yang bernilai bilangan bulat positif berlaku $E[k]=\sum_{i\ge1}P(k\ge i)$. Sebabnya: nilai $k=3$, misalnya, dihitung sekali di $i=1$, $i=2$, dan $i=3$. Jadi

$$E[k]=\sum_{i=1}^\infty\frac1{i!}=e-1=1.718$$`, r`For a quantity whose values are positive whole numbers, $E[k]=\sum_{i\ge1}P(k\ge i)$. The reason: the value $k=3$, for example, is counted once at $i=1$, $i=2$ and $i=3$. So

$$E[k]=\sum_{i=1}^\infty\frac1{i!}=e-1=1.718$$`]),
    part([r`Berapa $E[S]$?`, r`What is $E[S]$?`], '', 2 * sqrt(E) - 3, [r`**Langkah 1.** Suku ke-$i$ ikut dijumlahkan hanya kalau $k\ge i$. Peluangnya $\frac1{i!}$.

**Langkah 2.** Kalau $k\ge i$, maka $X_i$ yang terkecil dari $i$ bilangan. Urutan dan nilai terkecilnya tidak saling mempengaruhi, jadi rata-ratanya tetap $\frac1{i+1}$. Sumbangan suku itu

$$\frac1{2^i}\cdot\frac1{i!}\cdot\frac1{i+1}=\frac1{2^i(i+1)!}$$

**Langkah 3.** Jumlahkan dengan deret $e^x=1+x+\frac{x^2}{2!}+\dots$ di $x=\frac12$:

$$E[S]=\sum_{i=1}^\infty\frac1{2^i(i+1)!}=2\sum_{j=2}^\infty\frac{(1/2)^j}{j!}=2\left(\sqrt e-1-\frac12\right)=2\sqrt e-3=0.297\qquad\blacksquare$$`, r`**Step 1.** The $i$-th term is included only if $k\ge i$. This has the probability $\frac1{i!}$.

**Step 2.** If $k\ge i$, then $X_i$ is the smallest of $i$ numbers. The order and the smallest value do not influence each other, so its mean is still $\frac1{i+1}$. The contribution of this term is

$$\frac1{2^i}\cdot\frac1{i!}\cdot\frac1{i+1}=\frac1{2^i(i+1)!}$$

**Step 3.** Add up with the series $e^x=1+x+\frac{x^2}{2!}+\dots$ at $x=\frac12$:

$$E[S]=\sum_{i=1}^\infty\frac1{2^i(i+1)!}=2\sum_{j=2}^\infty\frac{(1/2)^j}{j!}=2\left(\sqrt e-1-\frac12\right)=2\sqrt e-3=0.297\qquad\blacksquare$$`]),
    part([r`Berapa nilai harapannya kalau $2^i$ diganti dengan $3^i$, jadi untuk $\sum_{i=1}^k\frac{X_i}{3^i}$?`, r`What is the expected value if $2^i$ is replaced by $3^i$, so for $\sum_{i=1}^k\frac{X_i}{3^i}$?`], '', 3 * exp(1 / 3) - 4, [r`Perhitungannya sama dengan $x=\frac13$:

$$3\left(e^{1/3}-1-\frac13\right)=3e^{1/3}-4=0.187$$`, r`The calculation is the same with $x=\frac13$:

$$3\left(e^{1/3}-1-\frac13\right)=3e^{1/3}-4=0.187$$`]),
    part([r`Berapa $E[X_k]$, yaitu rata-rata nilai terakhir sebelum bilangannya naik?`, r`What is $E[X_k]$, the mean of the last value before the numbers rise?`], '', 3 - E, [r`Kita berhenti di $i$ kalau $i$ bilangan pertama menurun, dengan peluang $\frac1{i!}$, dan bilangan berikutnya lebih besar dari yang terkecil, $m$. Yang terakhir itu punya peluang $1-m$. Jadi

$$E[X_k]=\sum_{i=1}^\infty\frac1{i!}\,E[m(1-m)]=\sum_{i=1}^\infty\frac1{i!}\left(\frac1{i+1}-\frac2{(i+1)(i+2)}\right)=\sum_{i=1}^\infty\left(\frac1{(i+1)!}-\frac2{(i+2)!}\right)$$

Jumlah pertama $e-2$, dan jumlah $\frac1{(i+2)!}$ adalah $e-\frac52$:

$$E[X_k]=(e-2)-2\left(e-\frac52\right)=3-e=0.282$$`, r`We stop at $i$ if the first $i$ numbers decrease, with probability $\frac1{i!}$, and the next number is larger than the smallest one, $m$. The latter has probability $1-m$. So

$$E[X_k]=\sum_{i=1}^\infty\frac1{i!}\,E[m(1-m)]=\sum_{i=1}^\infty\frac1{i!}\left(\frac1{i+1}-\frac2{(i+1)(i+2)}\right)=\sum_{i=1}^\infty\left(\frac1{(i+1)!}-\frac2{(i+2)!}\right)$$

The first sum is $e-2$, and the sum of $\frac1{(i+2)!}$ is $e-\frac52$:

$$E[X_k]=(e-2)-2\left(e-\frac52\right)=3-e=0.282$$`])),
  exam('pr-x-momen', 'pr-diskrit', 60, ['Apa yang dipaksa oleh momen?', 'What do moments force?'],
    [r`Besaran acak $X$ hanya bisa bernilai bilangan bulat $0,1,2,3,\dots$. Nilai harapan $E[X]$, $E[X^2]$, dan $E[X^3]$ disebut **momen** pertama, kedua, dan ketiga dari $X$. Soal aslinya memberi

$$E[X]=1,\qquad E[X^2]=2,\qquad E[X^3]=5$$

dan menanyakan nilai terkecil yang mungkin untuk $P(X=0)$. Banyak distribusi yang memenuhi ketiga syarat itu, jadi peluang ini tidak ditentukan, tetapi punya batas bawah.

Bagian (b) mengubah satu momennya. Bagian (c), (d), dan (e) adalah tiga soal lain dari kompetisi yang sama. Ketiganya memakai satu gagasan: nilai harapan sebuah jumlah adalah jumlah nilai harapannya, juga kalau suku-sukunya saling bergantung.`, r`A random quantity $X$ can only take the whole values $0,1,2,3,\dots$. The expected values $E[X]$, $E[X^2]$ and $E[X^3]$ are called the first, second and third **moment** of $X$. The original problem gives

$$E[X]=1,\qquad E[X^2]=2,\qquad E[X^3]=5$$

and asks for the smallest possible value of $P(X=0)$. Many distributions satisfy these three conditions, so this probability is not determined, but it has a lower bound.

Part (b) changes one of the moments. Parts (c), (d) and (e) are three other problems from the same competition. All three use one idea: the expected value of a sum is the sum of the expected values, even if the terms depend on each other.`],
    src('Putnam 2014 A4 (ditulis ulang; (c) sampai (e) dari Putnam 2006 A4, 2023 B3, dan 2016 B4)', 'https://kskedlaya.org/putnam-archive/2014.pdf'),
    [r`Untuk (a): cari polinom derajat 3 yang bernilai 1 di 0, dan tidak pernah positif di bilangan bulat positif. Coba $q(x)=-\frac{(x-1)(x-2)(x-3)}6$. Untuk (e): hanya permutasi yang seluruhnya terdiri dari pertukaran pasangan yang memberi sumbangan.`, r`For (a): find a polynomial of degree 3 that is 1 at 0, and never positive at positive whole numbers. Try $q(x)=-\frac{(x-1)(x-2)(x-3)}6$. For (e): only permutations that consist entirely of swaps of pairs contribute.`],
    part([r`Berapa nilai terkecil $P(X=0)$ di soal aslinya?`, r`What is the smallest $P(X=0)$ in the original problem?`], '', 1 / 3, [r`**Batas bawah.** Ambil $q(x)=-\frac{(x-1)(x-2)(x-3)}6$. Nilainya 1 di $x=0$, nol di 1, 2, dan 3, dan negatif untuk $x\ge4$. Jadi untuk setiap nilai $X$ yang mungkin, $q(X)$ tidak lebih besar dari 1 kalau $X=0$, dan tidak lebih besar dari 0 kalau tidak. Maka $P(X=0)\ge E[q(X)]$. Uraikan:

$$q(x)=1-\frac{11}6x+x^2-\frac{x^3}6\quad\Rightarrow\quad E[q(X)]=1-\frac{11}6+2-\frac56=\frac13$$

**Batas itu tercapai.** Kesamaan berlaku kalau $X$ hanya bernilai 0, 1, 2, atau 3. Coba $P(0)=\frac13$, $P(1)=\frac12$, $P(3)=\frac16$. Momennya $\frac12+\frac36=1$, $\frac12+\frac96=2$, dan $\frac12+\frac{27}6=5$. ✓

Jadi nilai terkecilnya $\frac13$. $\blacksquare$`, r`**A lower bound.** Take $q(x)=-\frac{(x-1)(x-2)(x-3)}6$. It is 1 at $x=0$, zero at 1, 2 and 3, and negative for $x\ge4$. So for every possible value of $X$, $q(X)$ is at most 1 if $X=0$, and at most 0 otherwise. Hence $P(X=0)\ge E[q(X)]$. Expand:

$$q(x)=1-\frac{11}6x+x^2-\frac{x^3}6\quad\Rightarrow\quad E[q(X)]=1-\frac{11}6+2-\frac56=\frac13$$

**The bound is reached.** Equality holds if $X$ only takes the values 0, 1, 2 or 3. Try $P(0)=\frac13$, $P(1)=\frac12$, $P(3)=\frac16$. The moments are $\frac12+\frac36=1$, $\frac12+\frac96=2$ and $\frac12+\frac{27}6=5$. ✓

So the smallest value is $\frac13$. $\blacksquare$`]),
    part([r`Berapa nilai terkecil $P(X=0)$ kalau $E[X^3]=4.5$, dengan $E[X]=1$ dan $E[X^2]=2$ seperti tadi?`, r`What is the smallest $P(X=0)$ if $E[X^3]=4.5$, with $E[X]=1$ and $E[X^2]=2$ as before?`], '', 5 / 12, [r`Batas bawahnya

$$E[q(X)]=1-\frac{11}6+2-\frac{4.5}6=\frac5{12}$$

Batas itu tercapai oleh distribusi di 0, 1, 2, 3 dengan peluang $\frac5{12},\frac14,\frac14,\frac1{12}$. Momennya $\frac14+\frac24+\frac3{12}=1$, $\frac14+\frac44+\frac9{12}=2$, dan $\frac14+\frac84+\frac{27}{12}=4.5$. ✓`, r`The lower bound is

$$E[q(X)]=1-\frac{11}6+2-\frac{4.5}6=\frac5{12}$$

It is reached by the distribution on 0, 1, 2, 3 with the probabilities $\frac5{12},\frac14,\frac14,\frac1{12}$. The moments are $\frac14+\frac24+\frac3{12}=1$, $\frac14+\frac44+\frac9{12}=2$ and $\frac14+\frac84+\frac{27}{12}=4.5$. ✓`]),
    part([r`Bilangan 1 sampai 20 ditulis dalam urutan acak. Sebuah **puncak** adalah bilangan yang lebih besar dari semua tetangganya. Bilangan di ujung hanya punya satu tetangga, dan juga boleh menjadi puncak. Berapa rata-rata banyaknya puncak?`, r`The numbers 1 to 20 are written in random order. A **peak** is a number that is larger than all its neighbours. A number at an end has only one neighbour, and may also be a peak. What is the mean number of peaks?`], '', 7, [r`Sebuah bilangan di tengah adalah puncak kalau ia yang terbesar dari tiga bilangan berurutan, dengan peluang $\frac13$. Di ujung peluangnya $\frac12$. Jumlahkan untuk semua tempat:

$$\frac{n-2}3+2\cdot\frac12=\frac{n+1}3=7\text{,}\qquad n=20$$`, r`A number in the middle is a peak if it is the largest of three consecutive numbers, with probability $\frac13$. At an end the probability is $\frac12$. Add over all places:

$$\frac{n-2}3+2\cdot\frac12=\frac{n+1}3=7\text{,}\qquad n=20$$`]),
    part([r`Sebuah deret disebut **berselang-seling** kalau nilainya bergantian naik dan turun. Dari 20 bilangan acak yang merata di $[0,1]$, kamu boleh mencoret sebagian, tanpa mengubah urutan sisanya. Berapa rata-rata panjang terbesar deret berselang-seling yang bisa tersisa?`, r`A sequence is called **zigzag** if its values go up and down in turn. From 20 random numbers, uniform on $[0,1]$, you may cross out some, without changing the order of the rest. What is the mean of the greatest length of a zigzag sequence that can be left?`], '', 14, [r`Deret terpanjang didapat dengan menyimpan kedua ujungnya dan semua titik balik, yaitu bilangan yang lebih besar dari kedua tetangganya atau lebih kecil dari keduanya. Di antara dua titik balik nilainya hanya naik atau hanya turun, jadi dari bagian itu tidak bisa diambil lebih banyak.

Sebuah bilangan di tengah adalah titik balik kalau ia yang terbesar atau yang terkecil dari tiga bilangan, dengan peluang $\frac23$. Jadi rata-ratanya

$$2+\frac23(n-2)=\frac{2n+2}3=14$$`, r`The longest one is obtained by keeping both ends and all turning points, which are numbers larger than both neighbours or smaller than both. Between two turning points the values only rise or only fall, so no more can be taken from that part.

A number in the middle is a turning point if it is the largest or the smallest of three numbers, with probability $\frac23$. So the mean is

$$2+\frac23(n-2)=\frac{2n+2}3=14$$`]),
    part([r`Setiap isi matriks $A$ yang berukuran $4\times4$ ditentukan dengan koin adil: 0 atau 1. Matriks $A^T$ adalah transpos dari $A$. Berapa $E[\det(A-A^T)]$?`, r`Every entry of a $4\times4$ matrix $A$ is decided by a fair coin: 0 or 1. The matrix $A^T$ is the transpose of $A$. What is $E[\det(A-A^T)]$?`], '', 0.75, [r`Tulis $B=A-A^T$, jadi $B_{ij}=A_{ij}-A_{ji}$ dan $B_{ji}=-B_{ij}$. Diagonalnya nol. Untuk $i\ne j$ nilainya $-1$, 0, atau 1 dengan peluang $\frac14,\frac12,\frac14$. Rata-ratanya nol, dan $E[B_{ij}^2]=\frac12$.

Determinan adalah jumlah untuk semua permutasi $\sigma$ dari hasil kali $B_{1\sigma(1)}B_{2\sigma(2)}B_{3\sigma(3)}B_{4\sigma(4)}$ dengan tandanya. Isi untuk pasangan yang berbeda saling bebas dan rata-ratanya nol. Jadi yang tersisa hanya permutasi yang memakai setiap pasangan dua kali: dua pertukaran, seperti $1\leftrightarrow2$ dan $3\leftrightarrow4$. Ada 3 permutasi seperti itu, dan tandanya positif. Masing-masing memberi

$$E\left[(-B_{12}^2)(-B_{34}^2)\right]=\frac12\cdot\frac12=\frac14$$

Jumlahnya $3\cdot\frac14=0.75$. Untuk ukuran genap $n$ rumusnya $\frac{n!}{4^{n/2}(n/2)!}$.`, r`Write $B=A-A^T$, so $B_{ij}=A_{ij}-A_{ji}$ and $B_{ji}=-B_{ij}$. The diagonal is zero. For $i\ne j$ the values are $-1$, 0 or 1 with probabilities $\frac14,\frac12,\frac14$. The mean is zero, and $E[B_{ij}^2]=\frac12$.

A determinant is the sum over all permutations $\sigma$ of the products $B_{1\sigma(1)}B_{2\sigma(2)}B_{3\sigma(3)}B_{4\sigma(4)}$ with their signs. Entries of different pairs are independent and have mean zero. So only the permutations that use every pair twice are left: two swaps, such as $1\leftrightarrow2$ and $3\leftrightarrow4$. There are 3 of these, and their sign is positive. Each gives

$$E\left[(-B_{12}^2)(-B_{34}^2)\right]=\frac12\cdot\frac12=\frac14$$

The sum is $3\cdot\frac14=0.75$. For even size $n$ the formula is $\frac{n!}{4^{n/2}(n/2)!}$.`])),
  exam('pr-x-cakram', 'pr-buffon', 60, ['Segitiga di dalam cakram', 'Triangles in a disc'],
    [r`Empat titik dipilih secara acak, merata, dan saling bebas di dalam sebuah cakram berjari-jari 1. "Merata" berarti peluang sebuah titik jatuh di suatu daerah sebanding dengan luas daerah itu. Soal aslinya: berapa peluang keempat titik itu menjadi titik sudut sebuah segiempat cembung?

**Selubung cembung** dari sekumpulan titik adalah daerah cembung terkecil yang memuat semuanya, seperti karet gelang yang direntangkan mengelilingi paku-paku. Empat titik tidak membentuk segiempat cembung persis kalau salah satunya ada di dalam segitiga yang dibentuk ketiga lainnya. Jadi soal ini bergantung pada satu bilangan: rata-rata luas sebuah segitiga acak di dalam cakram.

Bagian (a) sampai (d) menghitung rata-rata itu. Bagian (e) menjawab soal aslinya, dan bagian (f) kami tambahkan.`, r`Four points are chosen at random inside a disc of radius 1, uniformly and independently. "Uniformly" means that the probability of a point falling into a region is proportional to the area of that region. The original problem: what is the probability that the four points are the corners of a convex quadrilateral?

The **convex hull** of a set of points is the smallest convex region that contains all of them, like a rubber band stretched around nails. Four points do not form a convex quadrilateral exactly if one of them lies inside the triangle of the other three. So the problem depends on a single number: the mean area of a random triangle in a disc.

Parts (a) to (d) compute this mean. Part (e) answers the original problem, and part (f) was added by us.`],
    src('Putnam 2006 A6 (ditulis ulang, dibagi menjadi langkah-langkah; (f) ditambahkan)', 'https://people.eecs.berkeley.edu/~wkahan/MathH90/2006s.pdf'),
    [r`Kuadrat jarak sebuah titik acak ke pusat tersebar merata di $[0,1]$. Ambil titik yang paling jauh dari pusat, dan anggap cakram yang tepinya lewat titik itu. Dari titik tepi itu pakai koordinat kutub: cakramnya $0<r<2\sin\theta$ dengan $0<\theta<\pi$.`, r`The squared distance of a random point to the centre is uniform on $[0,1]$. Take the point farthest from the centre, and consider the disc whose rim passes through that point. From this rim point use polar coordinates: the disc is $0<r<2\sin\theta$ with $0<\theta<\pi$.`],
    part([r`Tiga titik acak dipilih di cakram itu. Berapa rata-rata **kuadrat** jarak ke pusat untuk titik yang paling jauh dari pusat?`, r`Three random points are chosen in this disc. For the point farthest from the centre, what is the mean of its **squared** distance to the centre?`], '', 0.75, [r`Peluang sebuah titik berjarak kurang dari $\rho$ adalah $\frac{\pi\rho^2}\pi=\rho^2$. Jadi kuadrat jaraknya, $u=\rho^2$, memenuhi $P(\rho^2<u)=u$, artinya merata di $[0,1]$. Yang terbesar dari tiga bilangan merata lebih kecil dari $u$ dengan peluang $u^3$, jadi kerapatannya $3u^2$ dan rata-ratanya $\int_0^13u^3\,du=\frac34$.`, r`The probability that a point is closer than $\rho$ is $\frac{\pi\rho^2}\pi=\rho^2$. So its squared distance $u=\rho^2$ satisfies $P(\rho^2<u)=u$, which means that it is uniform on $[0,1]$. The largest of three uniform numbers is below $u$ with probability $u^3$, so its density is $3u^2$ and its mean is $\int_0^13u^3\,du=\frac34$.`]),
    part([r`Hitung $\int_0^\pi\sin^8\theta\,d\theta$. Integral ini diperlukan di (c).`, r`Compute $\int_0^\pi\sin^8\theta\,d\theta$. This integral is needed in (c).`], '', (35 * PI) / 128, [r`Integral parsial memberi $\int_0^\pi\sin^n\theta\,d\theta=\frac{n-1}n\int_0^\pi\sin^{n-2}\theta\,d\theta$. Mulai dari $\int_0^\pi1\,d\theta=\pi$ dan pakai empat kali:

$$\pi\cdot\frac12\cdot\frac34\cdot\frac56\cdot\frac78=\frac{35\pi}{128}=0.859$$`, r`Integration by parts gives $\int_0^\pi\sin^n\theta\,d\theta=\frac{n-1}n\int_0^\pi\sin^{n-2}\theta\,d\theta$. Start from $\int_0^\pi1\,d\theta=\pi$ and use it four times:

$$\pi\cdot\frac12\cdot\frac34\cdot\frac56\cdot\frac78=\frac{35\pi}{128}=0.859$$`]),
    part([r`Satu sudut segitiga ada di sebuah titik tetap di tepi cakram. Dua sudut lainnya titik acak di dalam cakram. Berapa rata-rata luas segitiganya?`, r`One corner of a triangle is a fixed point on the rim of the disc. The other two corners are random points inside the disc. What is the mean area of the triangle?`], '', 35 / (36 * PI), [r`**Langkah 1: koordinat kutub.** Dari titik tepi itu, dua titik acaknya $(r_1,\theta_1)$ dan $(r_2,\theta_2)$. Luas segitiganya $\frac12r_1r_2\lvert\sin(\theta_1-\theta_2)\rvert$. Setiap titik punya kerapatan $\frac1\pi$ dan unsur luas $r\,dr\,d\theta$:

$$T_1=\frac1{2\pi^2}\iint\left(\int_0^{2\sin\theta_1}r_1^2\,dr_1\right)\left(\int_0^{2\sin\theta_2}r_2^2\,dr_2\right)\lvert\sin(\theta_1-\theta_2)\rvert\,d\theta_1d\theta_2$$

**Langkah 2: integral jaraknya.** Setiap kurung bernilai $\frac83\sin^3\theta$. Jadi

$$T_1=\frac{32}{9\pi^2}\iint\sin^3\theta_1\sin^3\theta_2\,\lvert\sin(\theta_1-\theta_2)\rvert\,d\theta_1d\theta_2$$

**Langkah 3: integral sudutnya.** Karena simetri, ambil dua kali daerah $\theta_2<\theta_1$. Uraikan $\sin(\theta_1-\theta_2)$, dan tulis $S(\theta)=\int_0^\theta\sin^4t\,dt$. Integral terhadap $\theta_2$ memberi $\sin\theta_1\cdot\frac{\sin^4\theta_1}4-\cos\theta_1\,S(\theta_1)$. Setelah dikali $\sin^3\theta_1$ dan diintegralkan, suku pertama memberi $\frac14\int\sin^8$. Suku kedua, lewat integral parsial dengan $\frac d{d\theta}\frac{\sin^4\theta}4=\sin^3\theta\cos\theta$, juga memberi $\frac14\int\sin^8$. Dua kali jumlahnya adalah $\int_0^\pi\sin^8\theta\,d\theta$, yaitu hasil (b).

$$T_1=\frac{32}{9\pi^2}\cdot\frac{35\pi}{128}=\frac{35}{36\pi}=0.309$$`, r`**Step 1: polar coordinates.** Seen from the rim point, the two random points are $(r_1,\theta_1)$ and $(r_2,\theta_2)$. The area of the triangle is $\frac12r_1r_2\lvert\sin(\theta_1-\theta_2)\rvert$. Each point has the density $\frac1\pi$ and the area element $r\,dr\,d\theta$:

$$T_1=\frac1{2\pi^2}\iint\left(\int_0^{2\sin\theta_1}r_1^2\,dr_1\right)\left(\int_0^{2\sin\theta_2}r_2^2\,dr_2\right)\lvert\sin(\theta_1-\theta_2)\rvert\,d\theta_1d\theta_2$$

**Step 2: the integrals over the distances.** Each bracket is $\frac83\sin^3\theta$. So

$$T_1=\frac{32}{9\pi^2}\iint\sin^3\theta_1\sin^3\theta_2\,\lvert\sin(\theta_1-\theta_2)\rvert\,d\theta_1d\theta_2$$

**Step 3: the integral over the angles.** By symmetry take twice the region $\theta_2<\theta_1$. Expand $\sin(\theta_1-\theta_2)$, and write $S(\theta)=\int_0^\theta\sin^4t\,dt$. The integral over $\theta_2$ gives $\sin\theta_1\cdot\frac{\sin^4\theta_1}4-\cos\theta_1\,S(\theta_1)$. After multiplying by $\sin^3\theta_1$ and integrating, the first term gives $\frac14\int\sin^8$. The second one, by parts with $\frac d{d\theta}\frac{\sin^4\theta}4=\sin^3\theta\cos\theta$, also gives $\frac14\int\sin^8$. Twice their sum is $\int_0^\pi\sin^8\theta\,d\theta$, the result of (b).

$$T_1=\frac{32}{9\pi^2}\cdot\frac{35\pi}{128}=\frac{35}{36\pi}=0.309$$`]),
    part([r`Sekarang ketiga sudutnya titik acak di dalam cakram. Berapa rata-rata luas segitiganya?`, r`Now all three corners are random points inside the disc. What is the mean area of the triangle?`], '', 35 / (48 * PI), [r`Misalkan titik yang paling jauh dari pusat berjarak $\rho$. Kedua titik lainnya lalu tersebar merata di cakram berjari-jari $\rho$, dan titik pertama ada di tepi cakram itu. Ini keadaan di (c), diperkecil dengan faktor $\rho$, jadi luasnya diperkecil dengan $\rho^2$. Rata-rata $\rho^2$ sudah dihitung di (a):

$$T=\frac34\cdot\frac{35}{36\pi}=\frac{35}{48\pi}=0.232$$`, r`Let the point farthest from the centre be at the distance $\rho$. The other two points are then uniform on the disc of radius $\rho$, and the first point is on the rim of that disc. This is the situation of (c), scaled down by the factor $\rho$, so the area is scaled by $\rho^2$. The mean of $\rho^2$ was found in (a):

$$T=\frac34\cdot\frac{35}{36\pi}=\frac{35}{48\pi}=0.232$$`]),
    part([r`Berapa peluang empat titik acak membentuk segiempat cembung?`, r`What is the probability that four random points form a convex quadrilateral?`], '', 1 - 35 / (12 * PI * PI), [r`Titik keempat jatuh di dalam segitiga ketiga lainnya dengan peluang yang sama dengan luas segitiga itu dibagi luas cakram, rata-rata $\frac T\pi$. Keempat titik bisa menjadi titik yang di dalam itu, dan paling banyak satu yang bisa sekaligus. Jadi peluangnya boleh dijumlahkan:

$$1-4\cdot\frac T\pi=1-\frac{35}{12\pi^2}=0.704\qquad\blacksquare$$`, r`The fourth point falls inside the triangle of the other three with a probability equal to the area of that triangle divided by the area of the disc, on average $\frac T\pi$. Any of the four points can be the one inside, and at most one can be at the same time. So the probabilities may be added:

$$1-4\cdot\frac T\pi=1-\frac{35}{12\pi^2}=0.704\qquad\blacksquare$$`]),
    part([r`Lima titik dipilih secara acak di cakram itu. Rata-rata berapa di antaranya yang menjadi titik sudut selubung cembungnya?`, r`Five points are chosen at random in this disc. On average, how many of them are corners of their convex hull?`], '', 5 * (1 - 70 / (48 * PI * PI)), [r`**Langkah 1.** Sebuah titik bukan titik sudut kalau ia ada di dalam selubung keempat lainnya. Jadi yang dicari $5\left(1-\frac H\pi\right)$, dengan $H$ rata-rata luas selubung empat titik.

**Langkah 2.** Dari empat titik bisa dibuat 4 segitiga. Kalau titiknya membentuk segiempat cembung, setiap diagonal membaginya menjadi 2 segitiga, jadi jumlah luas keempat segitiga itu dua kali luas selubungnya. Kalau satu titik ada di dalam segitiga ketiga lainnya, tiga segitiga kecil mengisi segitiga besarnya, jadi jumlahnya juga dua kali. Maka $2H=4T$, dan $H=2T=\frac{70}{48\pi}$.

**Langkah 3.** Hasilnya $5\left(1-\frac{70}{48\pi^2}\right)=4.26$.

Untuk soal serupa dengan 2019 titik, lihat [IMC 2019, soal 10](https://www.imc-math.org.uk/imc2019/imc2019-day2-questions.pdf).`, r`**Step 1.** A point is not a corner if it lies inside the hull of the other four. So we look for $5\left(1-\frac H\pi\right)$, with $H$ the mean area of the hull of four points.

**Step 2.** Four points give 4 triangles. If the points form a convex quadrilateral, each diagonal divides it into 2 triangles, so the areas of the four triangles add up to twice the area of the hull. If one point lies inside the triangle of the other three, three small triangles fill the large one, so the sum is also twice the hull. Hence $2H=4T$, and $H=2T=\frac{70}{48\pi}$.

**Step 3.** The result is $5\left(1-\frac{70}{48\pi^2}\right)=4.26$.

For a similar problem with 2019 points see [IMC 2019, problem 10](https://www.imc-math.org.uk/imc2019/imc2019-day2-questions.pdf).`])),
];

export const PROB_EXAM_TOPICS = [
  { id: 'pr-awal', items: FIRST }, { id: 'pr-sinambung', items: DENSITY }, { id: 'pr-jangka', items: LONG }, { id: 'pr-olimpiade', items: OLYMPIAD },
];
