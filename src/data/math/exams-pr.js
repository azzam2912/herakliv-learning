// Exam and olympiad problems on probability; format in ../circuits/exam.js. tests/probability.test.js works out every answer another way.
import { exam, part, r } from '../circuits/exam.js';
import { tail } from './graphs-pr.js';

const { E, PI, acos, atan, exp, log, sqrt } = Math;
const src = (name, url) => ({ source: { name, url } });
const sum = (xs) => xs.reduce((a, b) => a + b, 0);

const FIRST = [
  exam('pr-x-aksioma', 'pr-aksioma', 40, ['Daerah di dalam persegi', 'Regions of a square'],
    [r`Komputer memilih dua bilangan acak $X$ dan $Y$ di antara 0 dan 1. Keduanya **merata**, artinya setiap selang dengan panjang yang sama punya peluang yang sama. Keduanya juga **saling bebas**: nilai yang satu tidak mengatakan apa-apa tentang yang lain.

Pasangan $(X,Y)$ lalu adalah sebuah titik acak di persegi satuan. Karena luas persegi itu 1, peluang bahwa titiknya jatuh di sebuah daerah sama dengan **luas** daerah itu. Jadi setiap soal peluang di sini menjadi soal menghitung luas.

$P(\dots)$ berarti peluang dari kejadian di dalam kurung.`, r`A computer picks two random numbers $X$ and $Y$ between 0 and 1. Both are **uniform**, meaning that every interval of the same length has the same probability. They are also **independent**: the value of one says nothing about the other.

The pair $(X,Y)$ is then a random point of the unit square. Because that square has area 1, the probability that the point falls in a region equals the **area** of that region. So every probability question here becomes a question about area.

$P(\dots)$ means the probability of the event in brackets.`], {},
    [r`Gambar daerahnya dulu. Untuk bagian (e), potong perseginya dengan garis-garis lewat titik asal, dan jumlahkan luas segitiganya. Diketahui $1-\frac13+\frac15-\frac17+\dots=\frac\pi4$.`, r`Draw the region first. For part (e), cut the square by lines through the origin, and add up the areas of the triangles. We know that $1-\frac13+\frac15-\frac17+\dots=\frac\pi4$.`],
    part([r`Berapa peluang bahwa $X+Y<0.6$?`, r`What is the probability that $X+Y<0.6$?`], '', 0.18, [r`Daerahnya segitiga siku-siku di pojok titik asal dengan sisi 0.6: $\frac{0.6^2}2=0.18$.`, r`The region is a right triangle at the corner of the origin with sides 0.6: $\frac{0.6^2}2=0.18$.`]),
    part([r`Berapa peluang bahwa $X$ dan $Y$ berselisih kurang dari 0.2?`, r`What is the probability that $X$ and $Y$ differ by less than 0.2?`], '', 0.36, [r`Yang tidak memenuhi syarat adalah dua segitiga di pojok, masing-masing dengan sisi 0.8. Bersama luasnya $0.8^2=0.64$. Jadi peluangnya $1-0.64=0.36$.`, r`What fails the condition are two corner triangles, each with sides 0.8. Together their area is $0.8^2=0.64$. So the probability is $1-0.64=0.36$.`]),
    part([r`Berapa peluang bahwa hasil kali $XY$ kurang dari 0.2?`, r`What is the probability that the product $XY$ is less than 0.2?`], '', 0.2 * (1 + log(5)), [r`Untuk $x<0.2$ semua $y$ memenuhi syarat. Untuk $x$ yang lebih besar syaratnya $y<\frac{0.2}x$. Jadi

$$0.2+\int_{0.2}^1\frac{0.2}x\,dx=0.2(1+\ln5)=0.522$$`, r`For $x<0.2$ every $y$ meets the condition. For larger $x$ the condition is $y<\frac{0.2}x$. So

$$0.2+\int_{0.2}^1\frac{0.2}x\,dx=0.2(1+\ln5)=0.522$$`]),
    part([r`Kita pakai $X$ dan $Y$ sebagai koefisien dari persamaan $t^2+2Xt+Y=0$. Berapa peluang bahwa akar-akarnya real?`, r`We use $X$ and $Y$ as coefficients of the equation $t^2+2Xt+Y=0$. What is the probability that its roots are real?`], '', 1 / 3, [r`Akarnya real kalau diskriminannya tidak negatif: $4X^2-4Y\ge0$, jadi $Y\le X^2$. Luas di bawah parabola itu $\int_0^1x^2\,dx=\frac13$.`, r`The roots are real if the discriminant is not negative: $4X^2-4Y\ge0$, so $Y\le X^2$. The area under that parabola is $\int_0^1x^2\,dx=\frac13$.`]),
    part([r`Bagi $X$ dengan $Y$ dan bulatkan ke bilangan bulat yang terdekat. Berapa peluang bahwa hasilnya genap? Nol juga genap.`, r`Divide $X$ by $Y$ and round to the nearest whole number. What is the probability that the result is even? Zero is even too.`], '', (5 - PI) / 4, [r`**Hasil 0** berarti $\frac XY<\frac12$. Itu segitiga dengan luas $\frac14$.

**Hasil $2n$ dengan $n\ge1$** berarti $2n-\frac12<\frac XY<2n+\frac12$, sebuah segitiga di antara dua garis lewat titik asal. Di sisi $X=1$ alasnya $\frac1{2n-1/2}-\frac1{2n+1/2}$. Dengan tinggi 1, luasnya setengah dari itu, $\frac1{4n-1}-\frac1{4n+1}$.

**Jumlahnya**

$$\frac14+\left(\frac13-\frac15+\frac17-\frac19+\dots\right)=\frac14+1-\frac\pi4=\frac{5-\pi}4=0.465$$`, r`**The result 0** means $\frac XY<\frac12$. That is a triangle of area $\frac14$.

**The result $2n$ with $n\ge1$** means $2n-\frac12<\frac XY<2n+\frac12$, a triangle between two lines through the origin. On the side $X=1$ its base is $\frac1{2n-1/2}-\frac1{2n+1/2}$. With height 1 its area is half of that, $\frac1{4n-1}-\frac1{4n+1}$.

**The sum**

$$\frac14+\left(\frac13-\frac15+\frac17-\frac19+\dots\right)=\frac14+1-\frac\pi4=\frac{5-\pi}4=0.465$$`])),

  exam('pr-x-bayes', 'pr-bayes', 40, ['Positif, lalu positif lagi', 'Positive, and positive again'],
    [r`**Peluang bersyarat** $P(A\mid B)$ adalah peluang $A$ kalau kita sudah tahu bahwa $B$ terjadi: $P(A\mid B)=\frac{P(A\text{, }B)}{P(B)}$. **Teorema Bayes** membalikkan arahnya, misalnya dari “peluang positif kalau sakit” ke “peluang sakit kalau positif”.

Sering lebih mudah memakai **taruhan** (odds), yaitu peluang sakit dibagi peluang sehat. Setiap bukti baru mengalikan taruhan itu dengan **nisbah buktinya**: seberapa mungkin bukti itu pada orang sakit, dibagi seberapa mungkin pada orang sehat.

Sebuah penyakit dimiliki oleh 2% dari penduduk. Tesnya positif pada 95% dari orang yang sakit. Pada orang yang sehat tes itu juga positif, secara keliru, pada 3% dari mereka. Orang yang dites dipilih secara acak.

Bagian (a) sampai (e) tentang tes ini, dan bagian (f) berdiri sendiri.`, r`A **conditional probability** $P(A\mid B)$ is the probability of $A$ once we know that $B$ has happened: $P(A\mid B)=\frac{P(A\text{, }B)}{P(B)}$. **Bayes' theorem** reverses the direction, for example from “the probability of a positive test if ill” to “the probability of being ill if positive”.

It is often easier to use **odds**, the probability of being ill divided by the probability of being healthy. Every new piece of evidence multiplies the odds by its **evidence ratio**: how likely the evidence is for an ill person, divided by how likely it is for a healthy one.

A disease is present in 2% of the population. The test is positive for 95% of the people who are ill. For healthy people the test is also positive, wrongly, for 3% of them. The person tested is chosen at random.

Parts (a) to (e) are about this test, and part (f) stands on its own.`], {},
    [r`Nisbah bukti dari satu tes positif adalah $\frac{0.95}{0.03}$. Tes yang kedua, kalau bebas dari yang pertama, mengalikan taruhannya sekali lagi.`, r`The evidence ratio of one positive test is $\frac{0.95}{0.03}$. A second test, if independent of the first, multiplies the odds once more.`],
    part([r`Berapa peluang bahwa tes orang itu positif?`, r`What is the probability that this person tests positive?`], '', 0.0484, [r`Jumlahkan kedua cara: $0.02\cdot0.95+0.98\cdot0.03=0.0190+0.0294=0.0484$.`, r`Add up the two ways: $0.02\cdot0.95+0.98\cdot0.03=0.0190+0.0294=0.0484$.`]),
    part([r`Tesnya positif. Berapa peluang bahwa orang itu memang sakit?`, r`The test is positive. What is the probability that the person is really ill?`], '', 0.019 / 0.0484, [r`$\frac{0.019}{0.0484}=0.393$. Kebanyakan hasil positif jadi keliru, karena orang yang sehat jauh lebih banyak.`, r`$\frac{0.019}{0.0484}=0.393$. So most positive results are wrong, because there are far more healthy people.`]),
    part([r`Tes yang kedua, yang bebas dari yang pertama, juga positif. Berapa peluang sakitnya sekarang?`, r`A second test, independent of the first, is positive as well. What is the probability of illness now?`], '', (0.02 * 0.95 ** 2) / (0.02 * 0.95 ** 2 + 0.98 * 0.03 ** 2), [r`Taruhannya mulai dari $\frac2{98}$ dan dikalikan dua kali dengan $\frac{95}3$: $\frac2{98}\left(\frac{95}3\right)^2=20.5$. Peluangnya $\frac{20.5}{21.5}=0.953$.`, r`The odds start at $\frac2{98}$ and are multiplied twice by $\frac{95}3$: $\frac2{98}\left(\frac{95}3\right)^2=20.5$. The probability is $\frac{20.5}{21.5}=0.953$.`]),
    part([r`Orang lain mendapat hasil negatif di satu tes. Berapa persen peluang bahwa ia tetap sakit?`, r`Another person gets a negative result in one test. What is the percentage probability that they are ill all the same?`], '%', (100 * 0.001) / (0.001 + 0.9506), [r`$\frac{0.02\cdot0.05}{0.02\cdot0.05+0.98\cdot0.97}=\frac{0.001}{0.9516}=0.105\%$. Hasil negatif jadi jauh lebih bisa dipercaya daripada hasil positif.`, r`$\frac{0.02\cdot0.05}{0.02\cdot0.05+0.98\cdot0.97}=\frac{0.001}{0.9516}=0.105\%$. So a negative result can be trusted much more than a positive one.`]),
    part([r`Untuk penduduk yang lain satu hasil positif berarti peluang sakit tepat 50%. Berapa persen dari penduduk itu yang sakit?`, r`For another population one positive result means a probability of illness of exactly 50%. What percentage of that population is ill?`], '%', 300 / 98, [r`Tulis $p$ untuk bagian yang sakit. Hasil positif yang benar dan yang keliru harus sama banyak: $0.95p=0.03(1-p)$, jadi $p=\frac{0.03}{0.98}=3.06\%$.`, r`Write $p$ for the ill share. Right and wrong positive results must be equally frequent: $0.95p=0.03(1-p)$, so $p=\frac{0.03}{0.98}=3.06\%$.`]),
    part([r`Dalam sebuah permainan ada lima pintu. Di belakang satu pintu ada mobil, dan di belakang keempat yang lain ada kambing. Kamu memilih satu pintu. Pembawa acara tahu isinya, dan membuka **satu** dari pintu yang lain yang berisi kambing. Kamu pindah ke salah satu dari tiga pintu lain yang masih tertutup. Berapa peluang mendapat mobil?`, r`In a game there are five doors. Behind one is a car, and behind the other four are goats. You pick one door. The host knows what is behind them, and opens **one** of the other doors that hides a goat. You switch to one of the three other doors still closed. What is the probability of getting the car?`], '', 4 / 15, [r`Pilihanmu yang pertama benar dengan peluang $\frac15$, dan tindakan pembawa acara tidak mengubahnya. Sisanya, $\frac45$, sekarang terbagi rata di tiga pintu: $\frac4{15}=0.267$. Jadi pindah tetap lebih baik daripada tinggal.`, r`Your first pick is right with probability $\frac15$, and what the host does does not change that. The rest, $\frac45$, is now spread evenly over three doors: $\frac4{15}=0.267$. So switching is still better than staying.`])),

  exam('pr-x-bebas', 'pr-bebas', 45, ['Hitung, lalu bagi', 'Count, then divide'],
    [r`Kalau semua hasil sama mungkin, peluang sebuah kejadian adalah banyaknya hasil yang cocok dibagi banyaknya semua hasil. Jadi soalnya adalah menghitung dengan teliti.

**Koefisien binomial** $\binom nk=\frac{n!}{k!\,(n-k)!}$ adalah banyaknya cara memilih $k$ benda dari $n$ benda tanpa memperhatikan urutan.

Kalau kita melakukan $n$ percobaan yang saling bebas, masing-masing berhasil dengan peluang $p$, banyaknya keberhasilan punya **distribusi binomial**: tepat $k$ berhasil dengan peluang $\binom nkp^k(1-p)^{n-k}$.

Keenam bagian berdiri sendiri. Semua percobaan saling bebas, dan semua susunan sama mungkin.`, r`If all outcomes are equally likely, the probability of an event is the number of matching outcomes divided by the number of all outcomes. So the task is to count carefully.

The **binomial coefficient** $\binom nk=\frac{n!}{k!\,(n-k)!}$ is the number of ways of choosing $k$ things from $n$ things without regard to order.

If we do $n$ independent trials that each succeed with probability $p$, the number of successes has the **binomial distribution**: exactly $k$ succeed with probability $\binom nkp^k(1-p)^{n-k}$.

The six parts stand on their own. All trials are independent, and all arrangements are equally likely.`], {},
    [r`Pilih dulu peran setiap benda, baru isinya. Untuk satu pasang kartu: pilih angka pasangannya, lalu dua coraknya, lalu tiga angka lain yang berbeda beserta coraknya.`, r`Choose the role of every item first, and then its contents. For one pair of cards: choose the value of the pair, then its two suits, then three other different values with their suits.`],
    part([r`Setumpuk kartu berisi 52 kartu: 13 angka, masing-masing dalam 4 corak. Kita ambil 5 kartu. Berapa peluang mendapat tepat satu pasang, yaitu dua kartu dengan angka yang sama dan tiga kartu lain yang angkanya semua berbeda?`, r`A deck has 52 cards: 13 values, each in 4 suits. We draw 5 cards. What is the probability of exactly one pair, two cards of the same value and three other cards that all have different values?`], '', 1098240 / 2598960, [r`Angka pasangannya bisa dipilih dengan 13 cara, dan dua coraknya dengan $\binom42$ cara. Ketiga angka lain dengan $\binom{12}3$ cara, masing-masing dengan 4 corak:

$$\frac{13\binom42\binom{12}3\,4^3}{\binom{52}5}=\frac{1\,098\,240}{2\,598\,960}=0.423$$`, r`The value of the pair can be chosen in 13 ways, and its two suits in $\binom42$ ways. The three other values in $\binom{12}3$ ways, each with 4 suits:

$$\frac{13\binom42\binom{12}3\,4^3}{\binom{52}5}=\frac{1\,098\,240}{2\,598\,960}=0.423$$`]),
    part([r`Kita lakukan 12 percobaan yang masing-masing berhasil dengan peluang $p=0.3$. Berapa peluang bahwa tepat 3 berhasil?`, r`We do 12 trials that each succeed with probability $p=0.3$. What is the probability that exactly 3 succeed?`], '', 220 * 0.3 ** 3 * 0.7 ** 9, [r`$\binom{12}3\,0.3^3\,0.7^9=220\cdot0.027\cdot0.0404=0.240$.`, r`$\binom{12}3\,0.3^3\,0.7^9=220\cdot0.027\cdot0.0404=0.240$. This is the binomial distribution.`]),
    part([r`Sebuah pesawat punya 5 komputer yang masing-masing memberi hasil yang benar dengan peluang 0.9. Hasil yang dipakai adalah yang diberikan oleh mayoritas. Berapa peluang bahwa mayoritasnya benar?`, r`An aircraft has 5 computers that each give the right result with probability 0.9. The result used is the one given by the majority. What is the probability that the majority is right?`], '', 0.99144, [r`Paling sedikit 3 harus benar:

$$10\cdot0.9^3\cdot0.1^2+5\cdot0.9^4\cdot0.1+0.9^5=0.0729+0.3281+0.5905=0.9914$$

Peluang salahnya turun dari 10% ke kurang dari 1%.`, r`At least 3 must be right:

$$10\cdot0.9^3\cdot0.1^2+5\cdot0.9^4\cdot0.1+0.9^5=0.0729+0.3281+0.5905=0.9914$$

The probability of an error falls from 10% to below 1%.`]),
    part([r`Berapa peluang bahwa 5 orang semuanya lahir di bulan yang berbeda? Anggap ke-12 bulan sama mungkin.`, r`What is the probability that 5 people were all born in different months? Assume that the 12 months are equally likely.`], '', 95040 / 248832, [r`Orang yang pertama boleh lahir di bulan mana pun, yang kedua di 11 bulan, dan seterusnya: $\frac{12\cdot11\cdot10\cdot9\cdot8}{12^5}=0.382$. Jadi lebih mungkin bahwa dua di antaranya punya bulan yang sama.`, r`The first person may be born in any month, the second in 11 months, and so on: $\frac{12\cdot11\cdot10\cdot9\cdot8}{12^5}=0.382$. So it is more likely that two of them share a month.`]),
    part([r`Sembilan pekerjaan disebar secara acak ke 3 mesin, masing-masing pekerjaan ke mesin mana pun dengan peluang yang sama. Berapa peluang bahwa setiap mesin mendapat tepat 3?`, r`Nine jobs are spread at random over 3 machines, each job to any machine with equal probability. What is the probability that every machine gets exactly 3?`], '', 1680 / 19683, [r`Banyaknya cara membagi rata adalah $\frac{9!}{3!\,3!\,3!}=1680$, dari $3^9=19\,683$ cara seluruhnya. Peluangnya 0.0854. Pembagian acak jadi jarang merata.`, r`The number of even splits is $\frac{9!}{3!\,3!\,3!}=1680$, out of $3^9=19\,683$ ways in all. The probability is 0.0854. So a random split is rarely even.`]),
    part([r`$A$ adalah himpunan 3 bilangan berbeda yang dipilih acak dari 1 sampai 10. $B$ adalah himpunan 4 bilangan berbeda yang dipilih acak dari 1 sampai 14. Berapa peluang bahwa setiap bilangan di $B$ lebih besar daripada setiap bilangan di $A$?`, r`$A$ is a set of 3 different numbers chosen at random from 1 to 10. $B$ is a set of 4 different numbers chosen at random from 1 to 14. What is the probability that every number in $B$ is larger than every number in $A$?`], '', 1 / 35, [r`Pasangan yang cocok sama banyaknya dengan cara memilih 7 bilangan dari 1 sampai 14: tiga yang terkecil menjadi $A$, dan empat yang terbesar menjadi $B$. Ketiga yang terkecil itu otomatis paling besar 10, karena ada empat bilangan di atasnya.

$$\frac{\binom{14}7}{\binom{10}3\binom{14}4}=\frac{3!\,4!}{7!}=\frac1{35}$$`, r`The matching pairs are as many as the ways of choosing 7 numbers from 1 to 14: the three smallest become $A$, and the four largest become $B$. Those three smallest are automatically at most 10, because four numbers lie above them.

$$\frac{\binom{14}7}{\binom{10}3\binom{14}4}=\frac{3!\,4!}{7!}=\frac1{35}$$`])),

  exam('pr-x-diskrit', 'pr-diskrit', 45, ['Pecah jadi indikator', 'Split into indicators'],
    [r`**Nilai harapan** $E[X]$ dari sebuah peubah acak adalah rata-ratanya di banyak percobaan: jumlah dari setiap nilai kali peluangnya. **Variansi** $\operatorname{Var}X=E\left[(X-E[X])^2\right]$ mengukur seberapa jauh ia menyebar.

Harapan selalu boleh dijumlahkan: $E[X+Y]=E[X]+E[Y]$, juga kalau $X$ dan $Y$ tidak bebas. Karena itu sebuah hitungan yang rumit sering dipecah menjadi **indikator**. Indikator bernilai 1 kalau sebuah kejadian tertentu terjadi dan 0 kalau tidak, dan harapannya sama dengan peluang kejadian itu.

Kalau setiap percobaan berhasil dengan peluang $p$, rata-rata kita menunggu $\frac1p$ percobaan sampai yang pertama berhasil. Bagian (a) dan (b) berpasangan, dan yang lain berdiri sendiri.`, r`The **expected value** $E[X]$ of a random variable is its average over many trials: the sum of every value times its probability. The **variance** $\operatorname{Var}X=E\left[(X-E[X])^2\right]$ measures how far it spreads.

Expectations may always be added: $E[X+Y]=E[X]+E[Y]$, even if $X$ and $Y$ are not independent. That is why a complicated count is often split into **indicators**. An indicator is 1 if a certain event happens and 0 if not, and its expectation equals the probability of that event.

If every trial succeeds with probability $p$, we wait $\frac1p$ trials on average until the first success. Parts (a) and (b) belong together, and the others stand on their own.`], {},
    [r`Tanyakan untuk satu tempat, satu jenis, atau satu pasang: dengan peluang berapa ia menyumbang 1? Lalu kalikan dengan banyaknya.`, r`Ask for one place, one kind or one pair: with what probability does it contribute 1? Then multiply by how many there are.`],
    part([r`Setiap bungkus makanan berisi satu dari 10 jenis kupon, semua sama mungkin. Berapa bungkus yang rata-rata harus dibeli sampai kita punya semua jenis?`, r`Every packet of food holds one of 10 kinds of coupons, all equally likely. How many packets must be bought on average until we have every kind?`], '', 10 * sum([...Array(10)].map((_, i) => 1 / (i + 1))), [r`Kalau kita sudah punya $k$ jenis, bungkus berikutnya memberi jenis baru dengan peluang $\frac{10-k}{10}$, jadi rata-rata $\frac{10}{10-k}$ bungkus. Jumlahkan dari $k=0$ sampai 9:

$$10\left(1+\frac12+\frac13+\dots+\frac1{10}\right)=29.3$$

Sekitar sepertiga dari waktunya, 10 bungkus, dihabiskan untuk jenis yang terakhir.`, r`If we already have $k$ kinds, the next packet gives a new one with probability $\frac{10-k}{10}$, so it takes $\frac{10}{10-k}$ packets on average. Add from $k=0$ to 9:

$$10\left(1+\frac12+\frac13+\dots+\frac1{10}\right)=29.3$$

About a third of the time, 10 packets, goes into the last kind.`]),
    part([r`Berapa jenis yang rata-rata sudah kita punya setelah 20 bungkus?`, r`How many kinds do we have on average after 20 packets?`], '', 10 * (1 - 0.9 ** 20), [r`Satu jenis tertentu belum muncul dengan peluang $0.9^{20}=0.122$. Jumlahkan indikatornya untuk 10 jenis: $10(1-0.9^{20})=8.78$.`, r`One particular kind has not appeared with probability $0.9^{20}=0.122$. Add the indicators of the 10 kinds: $10(1-0.9^{20})=8.78$.`]),
    part([r`Kita ulangi sebuah percobaan sampai berhasil untuk pertama kali, dengan $p=0.2$. Berapa variansi dari banyaknya percobaan?`, r`We repeat a trial until it succeeds for the first time, with $p=0.2$. What is the variance of the number of trials?`], '', 20, [r`Banyaknya percobaan punya distribusi geometrik, dengan variansi $\frac{1-p}{p^2}=\frac{0.8}{0.04}=20$. Simpangan bakunya 4.5, hampir sebesar rata-ratanya, 5.`, r`The number of trials has the geometric distribution, with variance $\frac{1-p}{p^2}=\frac{0.8}{0.04}=20$. Its standard deviation is 4.5, almost as large as its mean, 5.`], 0),
    part([r`Kita lempar sebuah koin yang adil 50 kali. Sebuah **deret** adalah kelompok hasil yang sama berturut-turut dan tidak bisa diperpanjang. Berapa banyak deret yang rata-rata muncul?`, r`We toss a fair coin 50 times. A **run** is a group of equal results in a row that cannot be extended. How many runs appear on average?`], '', 25.5, [r`Deret yang baru mulai setiap kali hasilnya berganti. Di antara dua lemparan yang berurutan itu terjadi dengan peluang $\frac12$, dan ada 49 tempat seperti itu. Ditambah deret yang pertama: $1+\frac{49}2=25.5$.`, r`A new run starts every time the result changes. Between two tosses in a row that happens with probability $\frac12$, and there are 49 such places. Plus the first run: $1+\frac{49}2=25.5$.`], 0),
    part([r`Berapa lemparan koin adil yang rata-rata diperlukan sampai muncul tiga gambar berturut-turut?`, r`How many tosses of a fair coin are needed on average until three heads appear in a row?`], '', 14, [r`Tulis $e_k$ untuk rata-rata sampai $k$ gambar berturut-turut. Dari $k-1$ gambar kita lempar sekali lagi. Dengan peluang $\frac12$ kita selesai, dan dengan peluang $\frac12$ kita mulai dari awal. Jadi $e_k=e_{k-1}+1+\frac12e_k$, atau $e_k=2e_{k-1}+2$. Berturut-turut 2, 6, 14.`, r`Write $e_k$ for the average until $k$ heads in a row. From $k-1$ heads we toss once more. With probability $\frac12$ we are done, and with probability $\frac12$ we start again. So $e_k=e_{k-1}+1+\frac12e_k$, or $e_k=2e_{k-1}+2$. In turn 2, 6, 14.`], 0),
    part([r`Sebuah tabel hash punya 1000 tempat, dan 100 kunci disebar ke sana secara acak. Berapa **pasang** kunci yang rata-rata jatuh di tempat yang sama?`, r`A hash table has 1000 slots, and 100 keys are spread over them at random. How many **pairs** of keys fall into the same slot on average?`], '', 4.95, [r`Setiap pasang jatuh di tempat yang sama dengan peluang $\frac1{1000}$, dan ada $\binom{100}2=4950$ pasang. Rata-ratanya 4.95. Jadi tabrakan sudah biasa, walaupun 90% dari tabelnya kosong.`, r`Every pair falls into the same slot with probability $\frac1{1000}$, and there are $\binom{100}2=4950$ pairs. The average is 4.95. So collisions are already common, although 90% of the table is empty.`])),

  exam('pr-x-gabungan', 'pr-gabungan', 45, ['Kotak berisi chip', 'A box of chips'],
    [r`Sebuah kotak berisi $N=50$ chip, dan 8 di antaranya cacat. Untuk menguji kotak itu, kita ambil $n=10$ chip secara acak **tanpa pengembalian**, jadi tidak ada chip yang diambil dua kali. Banyaknya chip cacat di sampel punya **distribusi hipergeometrik**. Rata-ratanya sama seperti dengan pengembalian, $np$ dengan $p=\frac8{50}$. Variansinya lebih kecil, dengan faktor $\frac{N-n}{N-1}$:

$$\operatorname{Var}=np(1-p)\,\frac{N-n}{N-1}$$

**Kovariansi** $\operatorname{Cov}(X,Y)=E[XY]-E[X]E[Y]$ mengukur seberapa kuat dua peubah naik bersama. Ia nol kalau keduanya bebas, dan $\operatorname{Cov}(X,X)=\operatorname{Var}X$.

Bagian (a) sampai (c) tentang kotak itu, dan bagian (d) sampai (f) berdiri sendiri. Semua dadu adil, dengan angka 1 sampai 6.`, r`A box holds $N=50$ chips, and 8 of them are defective. To test the box we draw $n=10$ chips at random **without replacement**, so no chip is drawn twice. The number of defective chips in the sample has the **hypergeometric distribution**. Its mean is the same as with replacement, $np$ with $p=\frac8{50}$. Its variance is smaller, by the factor $\frac{N-n}{N-1}$:

$$\operatorname{Var}=np(1-p)\,\frac{N-n}{N-1}$$

The **covariance** $\operatorname{Cov}(X,Y)=E[XY]-E[X]E[Y]$ measures how strongly two variables rise together. It is zero if they are independent, and $\operatorname{Cov}(X,X)=\operatorname{Var}X$.

Parts (a) to (c) are about that box, and parts (d) to (f) stand on their own. All dice are fair, with the numbers 1 to 6.`], {},
    [r`Untuk angka yang terbesar pakai jumlah ekor: $E[M]=\sum_{k\ge1}P(M\ge k)$.`, r`For the largest number use the sum of tails: $E[M]=\sum_{k\ge1}P(M\ge k)$.`],
    part([r`Berapa rata-rata banyaknya chip cacat di sampel itu?`, r`What is the mean number of defective chips in the sample?`], '', 1.6, [r`Setiap chip yang diambil cacat dengan peluang $\frac8{50}$, jadi $10\cdot\frac8{50}=1.6$.`, r`Every chip drawn is defective with probability $\frac8{50}$, so $10\cdot\frac8{50}=1.6$.`]),
    part([r`Berapa variansinya?`, r`What is its variance?`], '', (10 * 0.16 * 0.84 * 40) / 49, [r`$10\cdot0.16\cdot0.84\cdot\frac{40}{49}=1.097$. Dengan pengembalian variansinya 1.344. Kalau seluruh kotak diambil, faktornya nol: tidak ada lagi yang acak.`, r`$10\cdot0.16\cdot0.84\cdot\frac{40}{49}=1.097$. With replacement it would be 1.344. If the whole box is drawn the factor is zero: nothing is random any more.`]),
    part([r`Berapa peluang bahwa tidak ada chip cacat di sampel itu?`, r`What is the probability that the sample contains no defective chip?`], '', [...Array(10)].reduce((q, _, i) => (q * (42 - i)) / (50 - i), 1), [r`Kesepuluh chip harus datang dari 42 yang baik:

$$\frac{42}{50}\cdot\frac{41}{49}\cdots\frac{33}{41}=0.143$$

Jadi pada sekitar satu dari tujuh kali kotak seperti ini lolos tanpa ketahuan.`, r`All ten chips must come from the 42 good ones:

$$\frac{42}{50}\cdot\frac{41}{49}\cdots\frac{33}{41}=0.143$$

So about one time in seven such a box passes unnoticed.`]),
    part([r`Kita lempar 3 dadu. Berapa rata-rata dari angka yang terbesar?`, r`We throw 3 dice. What is the mean of the largest number?`], '', 6 - 225 / 216, [r`$P(M\ge k)=1-\left(\frac{k-1}6\right)^3$. Jumlahkan untuk $k=1$ sampai 6:

$$6-\frac{0+1+8+27+64+125}{216}=4.96$$`, r`$P(M\ge k)=1-\left(\frac{k-1}6\right)^3$. Add for $k=1$ to 6:

$$6-\frac{0+1+8+27+64+125}{216}=4.96$$`]),
    part([r`Kita lempar 2 dadu. Berapa kovariansi di antara angka dadu yang pertama dan jumlah kedua dadu?`, r`We throw 2 dice. What is the covariance between the number on the first die and the sum of both?`], '', 35 / 12, [r`$\operatorname{Cov}(X_1,X_1+X_2)=\operatorname{Var}X_1+\operatorname{Cov}(X_1,X_2)$. Yang kedua nol karena dadunya bebas. Variansi satu dadu $\frac{91}6-3.5^2=\frac{35}{12}=2.92$.`, r`$\operatorname{Cov}(X_1,X_1+X_2)=\operatorname{Var}X_1+\operatorname{Cov}(X_1,X_2)$. The second is zero because the dice are independent. The variance of one die is $\frac{91}6-3.5^2=\frac{35}{12}=2.92$.`]),
    part([r`Dalam sebuah urutan, **pasangan terbalik** adalah dua angka dengan yang lebih besar di depan. Untuk urutan acak dari $n$ angka variansi banyaknya pasangan terbalik adalah $\frac{n(n-1)(2n+5)}{72}$. Berapa simpangan bakunya untuk 20 angka?`, r`In an ordering, an **inversion** is a pair of numbers with the larger one in front. For a random order of $n$ numbers the variance of the number of inversions is $\frac{n(n-1)(2n+5)}{72}$. What is the standard deviation for 20 numbers?`], '', sqrt((20 * 19 * 45) / 72), [r`$\sqrt{\frac{20\cdot19\cdot45}{72}}=\sqrt{237.5}=15.4$. Rata-ratanya $\frac{20\cdot19}4=95$, dan itulah kira-kira banyaknya pertukaran yang diperlukan insertion sort.`, r`$\sqrt{\frac{20\cdot19\cdot45}{72}}=\sqrt{237.5}=15.4$. The mean is $\frac{20\cdot19}4=95$, and that is the number of swaps insertion sort needs on average.`])),
];

const DENSITY = [
  exam('pr-x-rapat', 'pr-rapat', 45, ['Dari rapat ke jawaban', 'From density to answer'],
    [r`Peubah acak yang bisa bernilai berapa saja di sebuah selang punya **rapat peluang** $f(x)$: peluang bahwa $X$ ada di antara $a$ dan $b$ adalah $\int_a^bf(x)\,dx$. Seluruh luas di bawah $f$ harus 1. Rata-ratanya $\int xf(x)\,dx$, dan variansinya $E[X^2]-E[X]^2$.

Untuk bagian (a) sampai (c) $X$ punya rapat $c\,x(2-x)$ di $[0,2]$ dan nol di luar.

**Umur eksponensial** dengan rata-rata $\frac1\lambda$ punya laju $\lambda$: di setiap saat komponennya rusak dengan peluang $\lambda\,dt$ di waktu $dt$ berikutnya, berapa pun umurnya sekarang.

**Peubah Gauss** dengan rata-rata 0 dan simpangan baku $\sigma$ dibakukan dengan membaginya dengan $\sigma$. $Z$ adalah peubah Gauss baku, dengan $\sigma=1$.`, r`A random variable that can take any value in an interval has a **probability density** $f(x)$: the probability that $X$ lies between $a$ and $b$ is $\int_a^bf(x)\,dx$. The whole area under $f$ must be 1. Its mean is $\int xf(x)\,dx$, and its variance $E[X^2]-E[X]^2$.

For parts (a) to (c) $X$ has the density $c\,x(2-x)$ on $[0,2]$ and zero outside.

An **exponential life** with mean $\frac1\lambda$ has the rate $\lambda$: at every moment the component fails with probability $\lambda\,dt$ in the next time $dt$, however old it is now.

A **Gaussian variable** with mean 0 and standard deviation $\sigma$ is standardised by dividing it by $\sigma$. $Z$ is the standard Gaussian variable, with $\sigma=1$.`], {},
    [r`Rapat di bagian (a) simetris terhadap $x=1$, jadi rata-ratanya 1. Bilangan yang di tengah dari tiga bilangan merata punya rapat $6x(1-x)$.`, r`The density in part (a) is symmetric about $x=1$, so its mean is 1. The middle one of three uniform numbers has the density $6x(1-x)$.`],
    part([r`Berapa nilai $c$?`, r`What is the value of $c$?`], '', 0.75, [r`$c\int_0^2(2x-x^2)\,dx=c\left(4-\frac83\right)=\frac43c=1$, jadi $c=\frac34$.`, r`$c\int_0^2(2x-x^2)\,dx=c\left(4-\frac83\right)=\frac43c=1$, so $c=\frac34$.`]),
    part([r`Berapa variansi dari $X$?`, r`What is the variance of $X$?`], '', 0.2, [r`$E[X^2]=\frac34\int_0^2(2x^3-x^4)\,dx=\frac34\left(8-\frac{32}5\right)=1.2$. Rata-ratanya 1, jadi variansinya $1.2-1=0.2$.`, r`$E[X^2]=\frac34\int_0^2(2x^3-x^4)\,dx=\frac34\left(8-\frac{32}5\right)=1.2$. The mean is 1, so the variance is $1.2-1=0.2$.`]),
    part([r`Berapa peluang bahwa $X>1.5$?`, r`What is the probability that $X>1.5$?`], '', 0.15625, [r`$$\frac34\left[x^2-\frac{x^3}3\right]_{1.5}^2=\frac34\left(\frac43-1.125\right)=0.156$$`, r`$$\frac34\left[x^2-\frac{x^3}3\right]_{1.5}^2=\frac34\left(\frac43-1.125\right)=0.156$$`]),
    part([r`Sebuah alat punya tiga komponen dengan umur eksponensial yang saling bebas, dengan rata-rata 2, 3, dan 6 tahun. Berapa peluang bahwa komponen yang kedua rusak lebih dulu daripada dua yang lain?`, r`A device has three components with independent exponential lives, of means 2, 3 and 6 years. What is the probability that the second component fails before the other two?`], '', 1 / 3, [r`Lajunya $\frac12$, $\frac13$, dan $\frac16$ per tahun. Saat kerusakan yang pertama terjadi, peluang bahwa penyebabnya sebuah komponen sebanding dengan lajunya: $\frac{1/3}{1/2+1/3+1/6}=\frac13$.`, r`The rates are $\frac12$, $\frac13$ and $\frac16$ per year. When the first failure happens, the probability that a component caused it is proportional to its rate: $\frac{1/3}{1/2+1/3+1/6}=\frac13$.`]),
    part([r`Derau di sebuah penguat punya distribusi Gauss dengan rata-rata 0 dan $\sigma=4$ mV. Berapa peluang bahwa besarnya, ke arah mana pun, lebih dari 10 mV?`, r`The noise in an amplifier has a Gaussian distribution with mean 0 and $\sigma=4$ mV. What is the probability that its size, in either direction, exceeds 10 mV?`], '', 2 * tail(2.5), [r`$\frac{10}4=2.5$, jadi peluangnya $2P(Z>2.5)=2\cdot0.00621=0.0124$.`, r`$\frac{10}4=2.5$, so the probability is $2P(Z>2.5)=2\cdot0.00621=0.0124$.`]),
    part([r`$M$ adalah bilangan yang di tengah dari tiga bilangan merata yang bebas di $[0,1]$. Berapa rata-rata jaraknya dari $\frac12$, yaitu $E\left\lvert M-\frac12\right\rvert$?`, r`$M$ is the middle one of three independent uniform numbers on $[0,1]$. What is its mean distance from $\frac12$, that is, $E\left\lvert M-\frac12\right\rvert$?`], '', 0.1875, [r`Karena simetri cukup dihitung setengahnya:

$$2\int_0^{1/2}\left(\frac12-x\right)6x(1-x)\,dx=\frac3{16}=0.188$$

Untuk satu bilangan merata rata-rata jaraknya $\frac14$. Nilai tengah dari tiga bilangan jadi lebih dekat ke pusat.`, r`By symmetry half of it is enough:

$$2\int_0^{1/2}\left(\frac12-x\right)6x(1-x)\,dx=\frac3{16}=0.188$$

For a single uniform number the mean distance is $\frac14$. So the middle of three numbers lies closer to the centre.`])),

  exam('pr-x-buffon', 'pr-buffon', 45, ['Jarum, kawat, dan panah', 'Needles, wires and darts'],
    [r`**Untuk bagian (a) sampai (c).** Sebuah lantai punya garis-garis sejajar yang berjarak $d=4$ cm. Kita jatuhkan sebuah benda ke lantai itu, dengan letak dan arah yang acak: jarak pusatnya ke garis yang terdekat merata di antara 0 dan $\frac d2$, dan sudutnya $\theta$ terhadap garis merata di antara 0 dan $\pi$. Sebuah jarum dengan panjang $\ell$ memotong garis kalau $\frac\ell2\sin\theta$ lebih besar dari jarak pusatnya itu.

Untuk $\ell\le d$ peluangnya $\frac{2\ell}{\pi d}$. Untuk kawat dengan bentuk apa pun dan panjang total $\ell$, rata-rata banyaknya perpotongan juga $\frac{2\ell}{\pi d}$, karena harapan boleh dijumlahkan.

**Untuk bagian (d) dan (e).** Sebuah anak panah mendarat di $(X,Y)$, dengan $X$ dan $Y$ peubah Gauss baku yang saling bebas. $R=\sqrt{X^2+Y^2}$ adalah jaraknya dari pusat, dan $P(R>r)=e^{-r^2/2}$. Bagian (f) berdiri sendiri.`, r`**For parts (a) to (c).** A floor has parallel lines that are $d=4$ cm apart. We drop an object on it, with random position and direction: the distance of its centre to the nearest line is uniform between 0 and $\frac d2$, and its angle $\theta$ to the lines is uniform between 0 and $\pi$. A needle of length $\ell$ crosses a line if $\frac\ell2\sin\theta$ is larger than that distance of its centre.

For $\ell\le d$ the probability is $\frac{2\ell}{\pi d}$. For a wire of any shape with total length $\ell$, the mean number of crossings is $\frac{2\ell}{\pi d}$ as well, because expectations may be added.

**For parts (d) and (e).** A dart lands at $(X,Y)$, with $X$ and $Y$ independent standard Gaussian variables. $R=\sqrt{X^2+Y^2}$ is its distance from the centre, and $P(R>r)=e^{-r^2/2}$. Part (f) stands on its own.`], {},
    [r`Untuk jarum yang lebih panjang dari $d$ ada sudut-sudut di mana $\frac\ell2\sin\theta>\frac d2$. Di sana ia pasti memotong sebuah garis. Untuk (e) pakai $E[R]=\int_0^\infty P(R>r)\,dr$.`, r`For a needle longer than $d$ there are angles where $\frac\ell2\sin\theta>\frac d2$. There it is certain to cross a line. For (e) use $E[R]=\int_0^\infty P(R>r)\,dr$.`],
    part([r`Berapa peluang bahwa sebuah jarum dengan panjang 2.5 cm memotong garis?`, r`What is the probability that a needle of length 2.5 cm crosses a line?`], '', 5 / (4 * PI), [r`$\frac{2\cdot2.5}{4\pi}=0.398$.`, r`$\frac{2\cdot2.5}{4\pi}=0.398$. The needle is shorter than the spacing, so the formula applies.`]),
    part([r`Kita jatuhkan sebuah bingkai kawat berbentuk persegi dengan sisi 1 cm. Berapa rata-rata banyaknya titik potong dengan garis-garis itu?`, r`We drop a wire frame in the shape of a square of side 1 cm. What is the mean number of points where it crosses the lines?`], '', 2 / PI, [r`Hanya panjang totalnya yang penting, 4 cm: $\frac{2\cdot4}{4\pi}=\frac2\pi=0.637$. Karena sebuah persegi selalu memotong garis di dua titik atau tidak sama sekali, peluang bahwa ia memotong adalah setengahnya.`, r`Only the total length matters, 4 cm: $\frac{2\cdot4}{4\pi}=\frac2\pi=0.637$. Because a square always crosses a line in two points or not at all, the probability that it crosses is half of this.`]),
    part([r`Berapa peluang bahwa sebuah jarum dengan panjang 8 cm memotong paling sedikit satu garis?`, r`What is the probability that a needle of length 8 cm crosses at least one line?`], '', (2 / PI) * (acos(0.5) + 2 * (1 - sqrt(0.75))), [r`Untuk sudut $\theta$ peluangnya $\min(2\sin\theta,\,1)$. Itu mencapai 1 di $\sin\theta=\frac12$, jadi untuk $\theta$ di atas $30°$. Rata-ratakan di antara 0 dan $\frac\pi2$:

$$\frac2\pi\left(\int_0^{\pi/6}2\sin\theta\,d\theta+\frac\pi3\right)=\frac2\pi\left(2\left(1-\frac{\sqrt3}2\right)+\frac\pi3\right)=0.837$$`, r`For the angle $\theta$ the probability is $\min(2\sin\theta,\,1)$. It reaches 1 at $\sin\theta=\frac12$, so for $\theta$ above $30°$. Average between 0 and $\frac\pi2$:

$$\frac2\pi\left(\int_0^{\pi/6}2\sin\theta\,d\theta+\frac\pi3\right)=\frac2\pi\left(2\left(1-\frac{\sqrt3}2\right)+\frac\pi3\right)=0.837$$`]),
    part([r`Berapa peluang bahwa anak panah itu mendarat lebih dari 2.5 dari pusat?`, r`What is the probability that the dart lands more than 2.5 from the centre?`], '', exp(-3.125), [r`$e^{-2.5^2/2}=e^{-3.125}=0.0439$.`, r`$e^{-2.5^2/2}=e^{-3.125}=0.0439$. For one Gaussian coordinate alone it is only 0.0124.`]),
    part([r`Berapa rata-rata jarak anak panah itu dari pusat, $E[R]$?`, r`What is the mean distance of the dart from the centre, $E[R]$?`], '', sqrt(PI / 2), [r`$E[R]=\int_0^\infty e^{-r^2/2}\,dr$. Itu setengah dari integral Gauss $\sqrt{2\pi}$, jadi $\sqrt{\frac\pi2}=1.25$.`, r`$E[R]=\int_0^\infty e^{-r^2/2}\,dr$. That is half of the Gaussian integral $\sqrt{2\pi}$, so $\sqrt{\frac\pi2}=1.25$.`]),
    part([r`Sebuah titik dipilih acak dan merata di sebuah cakram dengan jari-jari 3. Berapa rata-rata jaraknya ke pusat?`, r`A point is chosen at random, uniformly in a disc of radius 3. What is its mean distance to the centre?`], '', 2, [r`Peluang bahwa jaraknya di antara $r$ dan $r+dr$ sebanding dengan keliling: $\frac{2\pi r\,dr}{9\pi}=\frac{2r}9\,dr$. Rata-ratanya $\int_0^3r\cdot\frac{2r}9\,dr=2$, jadi dua pertiga dari jari-jarinya.`, r`The probability that the distance is between $r$ and $r+dr$ is proportional to the circumference: $\frac{2\pi r\,dr}{9\pi}=\frac{2r}9\,dr$. The mean is $\int_0^3r\cdot\frac{2r}9\,dr=2$, two thirds of the radius.`])),

  exam('pr-x-konvolusi', 'pr-konvolusi', 45, ['Dijumlahkan, dikalikan, dibagi', 'Added, multiplied, divided'],
    [r`Rapat dari jumlah dua peubah yang saling bebas adalah **konvolusi** dari kedua rapatnya: $f_{X+Y}(s)=\int f_X(x)\,f_Y(s-x)\,dx$. Untuk peubah Gauss hasilnya tetap Gauss: rata-ratanya dijumlahkan, dan **variansinya** juga, bukan simpangan bakunya.

Semua peubah di soal ini saling bebas. $U_1,U_2,U_3,\dots$ merata di $[0,1]$. $Z_1$ dan $Z_2$ Gauss baku, dengan rata-rata 0 dan simpangan baku 1, dan $Z$ juga begitu.

Untuk tiga bilangan merata $P(U_1+U_2+U_3<s)$ adalah volume dari bagian kubus satuan di bawah bidang $x+y+z=s$.`, r`The density of the sum of two independent variables is the **convolution** of their densities: $f_{X+Y}(s)=\int f_X(x)\,f_Y(s-x)\,dx$. For Gaussian variables the result is Gaussian again: the means add, and so do the **variances**, not the standard deviations.

All variables in this problem are independent. $U_1,U_2,U_3,\dots$ are uniform on $[0,1]$. $Z_1$ and $Z_2$ are standard Gaussian, with mean 0 and standard deviation 1, and so is $Z$.

For three uniform numbers $P(U_1+U_2+U_3<s)$ is the volume of the part of the unit cube below the plane $x+y+z=s$.`], {},
    [r`Untuk $1<s<2$ volume itu $\frac{s^3}6$ dikurangi tiga pojok yang keluar dari kubus, masing-masing $\frac{(s-1)^3}6$.`, r`For $1<s<2$ that volume is $\frac{s^3}6$ minus three corners that stick out of the cube, each $\frac{(s-1)^3}6$.`],
    part([r`Berapa peluang bahwa $U_1+U_2+U_3<1$?`, r`What is the probability that $U_1+U_2+U_3<1$?`], '', 1 / 6, [r`Daerahnya limas dengan tiga rusuk sepanjang 1 yang saling tegak lurus, dengan volume $\frac1{3!}=\frac16$.`, r`The region is a pyramid with three edges of length 1 perpendicular to each other, of volume $\frac1{3!}=\frac16$.`]),
    part([r`Berapa peluang bahwa $U_1+U_2+U_3<1.2$?`, r`What is the probability that $U_1+U_2+U_3<1.2$?`], '', (1.2 ** 3 - 3 * 0.2 ** 3) / 6, [r`$\frac{1.2^3-3\cdot0.2^3}6=\frac{1.728-0.024}6=0.284$.`, r`$\frac{1.2^3-3\cdot0.2^3}6=\frac{1.728-0.024}6=0.284$, by the formula in the hint.`]),
    part([r`Sebuah permintaan melewati tiga tahap. Masing-masing memerlukan waktu eksponensial dengan rata-rata 2 ms. Berapa peluang bahwa seluruhnya lebih dari 10 ms?`, r`A request goes through three stages. Each takes an exponential time of mean 2 ms. What is the probability that all together take more than 10 ms?`], '', 18.5 * exp(-5), [r`Ketiga tahap adalah jarak di antara kejadian dari sebuah proses Poisson dengan laju $\frac12$ per ms. Seluruhnya lebih dari 10 ms tepat kalau dalam 10 ms ada paling banyak 2 kejadian. Dengan rata-rata 5 kejadian

$$e^{-5}\left(1+5+\frac{25}2\right)=0.125$$`, r`The three stages are the gaps between the events of a Poisson process of rate $\frac12$ per ms. All together exceed 10 ms exactly if there are at most 2 events within 10 ms. With 5 events on average

$$e^{-5}\left(1+5+\frac{25}2\right)=0.125$$`]),
    part([r`Di sebuah chip data harus tiba sebelum clock yang berikutnya. Tunda datanya Gauss dengan rata-rata 920 ps dan $\sigma=24$ ps. Clock-nya sendiri datang terlambat 40 ps dengan $\sigma=7$ ps, dan periodenya 1000 ps. Berapa peluang bahwa datanya terlambat?`, r`On a chip the data must arrive before the next clock edge. The data delay is Gaussian with mean 920 ps and $\sigma=24$ ps. The clock itself arrives 40 ps late with $\sigma=7$ ps, and the period is 1000 ps. What is the probability that the data is late?`], '', tail(4.8), [r`Kelonggarannya, $1000+40-920=120$ ps, juga peubah Gauss. Simpangan bakunya $\sqrt{24^2+7^2}=25$ ps. Datanya terlambat kalau kelonggaran itu negatif:

$$P\left(Z>\frac{120}{25}\right)=P(Z>4.8)=7.9\cdot10^{-7}$$`, r`The slack, $1000+40-920=120$ ps, is a Gaussian variable too. Its standard deviation is $\sqrt{24^2+7^2}=25$ ps. The data is late if that slack is negative:

$$P\left(Z>\frac{120}{25}\right)=P(Z>4.8)=7.9\cdot10^{-7}$$`]),
    part([r`Berapa peluang bahwa $\left\lvert\frac{Z_1}{Z_2}\right\rvert>2$?`, r`What is the probability that $\left\lvert\frac{Z_1}{Z_2}\right\rvert>2$?`], '', 1 - (2 / PI) * atan(2), [r`Arah dari titik $(Z_2,Z_1)$ merata, karena rapat dua peubah Gauss baku hanya bergantung pada jarak dari pusat. Syaratnya berarti bahwa arah itu lebih curam dari $\arctan2$. Peluangnya $1-\frac2\pi\arctan2=0.295$.`, r`The direction of the point $(Z_2,Z_1)$ is uniform, because the density of two standard Gaussians depends only on the distance from the centre. The condition means that this direction is steeper than $\arctan2$. The probability is $1-\frac2\pi\arctan2=0.295$.`]),
    part([r`Kita jumlahkan $U_1+U_2+\dots$ dan berhenti begitu jumlahnya lebih dari 1. Berapa bilangan yang rata-rata dipakai?`, r`We add $U_1+U_2+\dots$ and stop as soon as the sum exceeds 1. How many numbers are used on average?`], '', E, [r`Setelah $n$ bilangan jumlahnya masih di bawah 1 dengan peluang $\frac1{n!}$, seperti di bagian (a). Menurut rumus jumlah ekor rata-ratanya $\sum_{n\ge0}\frac1{n!}=e=2.72$.`, r`After $n$ numbers the sum is still below 1 with probability $\frac1{n!}$, as in part (a). By the sum of tails the mean is $\sum_{n\ge0}\frac1{n!}=e=2.72$.`])),

  exam('pr-x-tingkat', 'pr-tingkat', 45, ['Di dalam dan di antara', 'Within and between'],
    [r`Sering ada sesuatu yang acak di dalam sesuatu yang acak: panjang sebuah paket acak, dan banyaknya paket juga. Tulis $E[X\mid Y]$ untuk rata-rata $X$ kalau $Y$ sudah diketahui. **Hukum variansi total** memecah variansinya menjadi dua bagian, variansi di dalam setiap kelompok dan variansi di antara kelompok-kelompok:

$$\operatorname{Var}X=E\left[\operatorname{Var}(X\mid Y)\right]+\operatorname{Var}\left(E[X\mid Y]\right)$$

Dua peubah Gauss baku dengan **korelasi** $\rho$ bisa ditulis sebagai $X$ dan $Y=\rho X+\sqrt{1-\rho^2}\,Z$, dengan $Z$ bebas dari $X$. Jadi kalau $X$ diketahui, rata-rata $Y$ adalah $\rho X$.

Bagian (c) dan (d) tentang nilai ujian yang sama. Yang lain berdiri sendiri.`, r`Often something random sits inside something random: the length of a packet is random, and so is the number of packets. Write $E[X\mid Y]$ for the mean of $X$ once $Y$ is known. The **law of total variance** splits the variance into two parts, the variance within each group and the variance between the groups:

$$\operatorname{Var}X=E\left[\operatorname{Var}(X\mid Y)\right]+\operatorname{Var}\left(E[X\mid Y]\right)$$

Two standard Gaussian variables with **correlation** $\rho$ can be written as $X$ and $Y=\rho X+\sqrt{1-\rho^2}\,Z$, with $Z$ independent of $X$. So if $X$ is known, the mean of $Y$ is $\rho X$.

Parts (c) and (d) are about the same exam scores. The others stand on their own.`], {},
    [r`Untuk (d), ubah $X$ dan $Y$ menjadi dua peubah yang bebas, dan lihat sudut dari daerahnya. Untuk (f), panjang setelah tiga kali patah adalah hasil kali tiga bilangan merata.`, r`For (d), turn $X$ and $Y$ into two independent variables, and look at the angle of the region. For (f), the length after three breaks is a product of three uniform numbers.`],
    part([r`Banyaknya paket yang tiba dalam satu detik punya distribusi Poisson dengan rata-rata 50, jadi variansinya juga 50. Panjang setiap paket punya rata-rata 4 dan variansi 9, dan semuanya saling bebas. Berapa simpangan baku dari panjang totalnya?`, r`The number of packets arriving in one second has a Poisson distribution with mean 50, so its variance is 50 as well. The length of every packet has mean 4 and variance 9, and all are independent. What is the standard deviation of the total length?`], '', sqrt(1250), [r`Kalau banyaknya $N$, variansinya $9N$ dan rata-ratanya $4N$. Jadi $\operatorname{Var}=9\cdot50+4^2\cdot50=1250$, dan simpangan bakunya 35.4.`, r`Given their number $N$, the variance is $9N$ and the mean $4N$. So $\operatorname{Var}=9\cdot50+4^2\cdot50=1250$, and the standard deviation is 35.4.`]),
    part([r`Dari semua data 30% datang dari mesin A, dengan rata-rata 2 dan $\sigma=1$. Sisanya, 70%, datang dari mesin B, dengan rata-rata 5 dan $\sigma=2$. Berapa variansi dari seluruh data?`, r`Of all data 30% come from machine A, with mean 2 and $\sigma=1$. The rest, 70%, come from machine B, with mean 5 and $\sigma=2$. What is the variance of all the data?`], '', 4.99, [r`**Di dalam:** $0.3\cdot1+0.7\cdot4=3.1$. **Di antara:** dua nilai yang berjarak 3 dengan bobot 0.3 dan 0.7 punya variansi $0.3\cdot0.7\cdot3^2=1.89$. Jumlahnya 4.99.`, r`**Within:** $0.3\cdot1+0.7\cdot4=3.1$. **Between:** two values 3 apart with weights 0.3 and 0.7 have the variance $0.3\cdot0.7\cdot3^2=1.89$. The sum is 4.99.`]),
    part([r`Nilai dari dua ujian punya distribusi Gauss bersama. Keduanya punya rata-rata 70 dan $\sigma=10$, dan korelasinya $\rho=0.6$. Seseorang mendapat 90 di ujian yang pertama. Berapa rata-rata nilai yang diharapkan di ujian yang kedua?`, r`The scores of two exams are jointly Gaussian. Both have mean 70 and $\sigma=10$, and their correlation is $\rho=0.6$. Someone gets 90 in the first exam. What mean score do we expect in the second exam?`], '', 82, [r`Nilai 90 ada 2 simpangan baku di atas rata-rata. Yang kedua diharapkan $0.6\cdot2=1.2$ simpangan baku di atasnya: $70+12=82$. Hasil yang luar biasa jadi biasanya diikuti hasil yang lebih dekat ke rata-rata. Itu disebut regresi ke rata-rata.`, r`A score of 90 is 2 standard deviations above the mean. The second is expected $0.6\cdot2=1.2$ standard deviations above it: $70+12=82$. So an extraordinary result is usually followed by one closer to the mean. This is called regression to the mean.`]),
    part([r`Untuk seorang peserta acak, berapa peluang bahwa kedua nilainya di atas 70?`, r`For a random participant, what is the probability that both scores are above 70?`], '', 0.25 + Math.asin(0.6) / (2 * PI), [r`Setelah dibakukan syaratnya $X>0$ dan $\rho X+\sqrt{1-\rho^2}\,Z>0$. Di bidang $(X,Z)$ rapatnya simetris putar, dan kedua syarat itu memotong sebuah irisan dengan sudut $\frac\pi2+\arcsin\rho$. Bagi dengan $2\pi$:

$$\frac14+\frac{\arcsin0.6}{2\pi}=0.352$$

Untuk $\rho=0$ hasilnya $\frac14$, seperti seharusnya.`, r`After standardising, the conditions are $X>0$ and $\rho X+\sqrt{1-\rho^2}\,Z>0$. In the plane of $(X,Z)$ the density has rotational symmetry, and the two conditions cut out a wedge of angle $\frac\pi2+\arcsin\rho$. Divide by $2\pi$:

$$\frac14+\frac{\arcsin0.6}{2\pi}=0.352$$

For $\rho=0$ the result is $\frac14$, as it should be.`]),
    part([r`Di sebuah tabung pengganda setiap elektron menghasilkan elektron baru yang rata-ratanya $\mu=1.5$ dengan variansi 1. Kita mulai dari satu elektron. Variansi banyaknya elektron di generasi ke-$n$ adalah $\sigma^2\mu^{n-1}\frac{\mu^n-1}{\mu-1}$. Berapa variansi itu di generasi ke-5?`, r`In a multiplier tube every electron produces new electrons, $\mu=1.5$ on average with variance 1. We start from one electron. The variance of the number of electrons in generation $n$ is $\sigma^2\mu^{n-1}\frac{\mu^n-1}{\mu-1}$. What is that variance in generation 5?`], '', (1.5 ** 4 * (1.5 ** 5 - 1)) / 0.5, [r`$1.5^4\cdot\frac{1.5^5-1}{0.5}=5.06\cdot13.19=66.8$. Rata-ratanya $1.5^5=7.6$, dan simpangan bakunya 8.2. Jadi hasilnya sangat tidak menentu, terutama karena keacakan di generasi yang pertama ikut diperbesar.

Rumus itu didapat dengan menerapkan hukum variansi total generasi demi generasi.`, r`$1.5^4\cdot\frac{1.5^5-1}{0.5}=5.06\cdot13.19=66.8$. The mean is $1.5^5=7.6$, and the standard deviation 8.2. So the result is very uncertain, mainly because the randomness of the first generations is amplified too.

The formula comes from applying the law of total variance generation by generation.`]),
    part([r`Sebuah tongkat 1 m dipatahkan di titik yang acak dan merata, dan potongan yang kiri disimpan. Potongan itu dipatahkan lagi dengan cara yang sama, lalu sekali lagi, jadi tiga kali seluruhnya. Berapa variansi dari panjang yang tersisa, dalam m²?`, r`A 1 m stick is broken at a uniformly random point, and the left piece is kept. That piece is broken again in the same way, and then once more, three times in all. What is the variance of the remaining length, in m²?`], '', 1 / 27 - 1 / 64, [r`Panjangnya $L=U_1U_2U_3$. Karena faktornya bebas, $E[L]=\left(\frac12\right)^3$ dan $E[L^2]=\left(\frac13\right)^3$. Jadi $\operatorname{Var}L=\frac1{27}-\frac1{64}=0.0214$.`, r`The length is $L=U_1U_2U_3$. Because the factors are independent, $E[L]=\left(\frac12\right)^3$ and $E[L^2]=\left(\frac13\right)^3$. So $\operatorname{Var}L=\frac1{27}-\frac1{64}=0.0214$.`])),
];

const LONG = [
  exam('pr-x-poisson', 'pr-poisson', 45, ['Panggilan yang datang acak', 'Calls that come at random'],
    [r`Sebuah **proses Poisson** dengan laju $\lambda$ menggambarkan kejadian yang datang acak dan saling bebas. Banyaknya kejadian dalam waktu $t$ punya distribusi Poisson dengan rata-rata $m=\lambda t$, jadi tepat $k$ kejadian terjadi dengan peluang $e^{-m}\frac{m^k}{k!}$.

Dua sifatnya berguna di sini. Kalau setiap kejadian ditandai dengan peluang $q$, secara bebas, yang ditandai membentuk proses Poisson sendiri dengan laju $q\lambda$. Dan kalau banyaknya kejadian dalam sebuah selang diketahui, letak masing-masing merata di selang itu dan saling bebas.

Panggilan tiba di sebuah kantor menurut proses Poisson dengan laju 12 per jam. Seperempat dari panggilan itu panjang, saling bebas. Bagian (a) sampai (d) tentang kantor ini, dan bagian (e) serta (f) berdiri sendiri.`, r`A **Poisson process** of rate $\lambda$ describes events that come at random and independently. The number of events in the time $t$ has the Poisson distribution with mean $m=\lambda t$, so exactly $k$ events happen with probability $e^{-m}\frac{m^k}{k!}$.

Two of its properties are useful here. If every event is marked with probability $q$, independently, the marked ones form a Poisson process of their own with rate $q\lambda$. And if the number of events in an interval is known, each of them is placed uniformly in that interval, independently.

Calls arrive at an office as a Poisson process of rate 12 per hour. A quarter of those calls are long, independently. Parts (a) to (d) are about this office, and parts (e) and (f) stand on their own.`], {},
    [r`Hitung dulu rata-rata banyaknya kejadian di selang yang ditanyakan. Untuk (e), bayangkan bahwa kita lebih sering tiba di jarak yang panjang.`, r`First compute the mean number of events in the interval asked about. For (e), think of the fact that we arrive more often in a long gap.`],
    part([r`Berapa peluang bahwa tidak ada panggilan dalam 10 menit?`, r`What is the probability that no call comes in 10 minutes?`], '', exp(-2), [r`Dalam 10 menit rata-rata ada $12\cdot\frac16=2$ panggilan. Jadi $e^{-2}=0.135$.`, r`In 10 minutes there are $12\cdot\frac16=2$ calls on average. So $e^{-2}=0.135$.`]),
    part([r`Berapa peluang bahwa paling sedikit 3 panggilan datang dalam 10 menit?`, r`What is the probability that at least 3 calls come in 10 minutes?`], '', 1 - 5 * exp(-2), [r`Satu dikurangi peluang untuk 0, 1, atau 2: $1-e^{-2}\left(1+2+\frac{2^2}2\right)=1-5e^{-2}=0.323$.`, r`One minus the probability of 0, 1 or 2: $1-e^{-2}\left(1+2+\frac{2^2}2\right)=1-5e^{-2}=0.323$.`]),
    part([r`Berapa peluang bahwa tidak ada panggilan panjang dalam setengah jam?`, r`What is the probability that no long call comes in half an hour?`], '', exp(-1.5), [r`Panggilan panjang datang dengan laju 3 per jam, jadi rata-rata 1.5 dalam setengah jam. Peluangnya $e^{-1.5}=0.223$, berapa pun banyaknya panggilan pendek.`, r`Long calls come at the rate 3 per hour, so 1.5 on average in half an hour. The probability is $e^{-1.5}=0.223$, however many short calls there are.`]),
    part([r`Dalam satu jam tertentu datang tepat 5 panggilan. Berapa peluang bahwa tepat 2 di antaranya datang di 20 menit yang pertama?`, r`In a certain hour exactly 5 calls came. What is the probability that exactly 2 of them came in the first 20 minutes?`], '', 80 / 243, [r`Setiap panggilan jatuh di sepertiga yang pertama dengan peluang $\frac13$, saling bebas: $\binom52\left(\frac13\right)^2\left(\frac23\right)^3=\frac{80}{243}=0.329$. Lajunya tidak lagi penting.`, r`Every call falls in the first third with probability $\frac13$, independently: $\binom52\left(\frac13\right)^2\left(\frac23\right)^3=\frac{80}{243}=0.329$. The rate no longer matters.`]),
    part([r`Jarak di antara dua bus merata di antara 4 dan 16 menit. Kamu tiba di halte pada waktu yang acak. Berapa menit kamu rata-rata menunggu?`, r`The time between two buses is uniform between 4 and 16 minutes. You arrive at the stop at a random time. How many minutes do you wait on average?`], '', 5.6, [r`Jarak $T$ yang panjang mengisi lebih banyak waktu, jadi kamu lebih sering tiba di dalamnya. Dalam jarak $T$ kamu rata-rata menunggu $\frac T2$. Bersama itu memberi

$$\frac{E[T^2]}{2E[T]}=\frac{100+12}{2\cdot10}=5.6,$$

dengan $E[T]=10$ dan $\operatorname{Var}T=\frac{12^2}{12}=12$. Jadi lebih lama dari setengah rata-rata jaraknya, 5 menit.`, r`A long gap $T$ takes up more time, so you arrive in one more often. In a gap $T$ you wait $\frac T2$ on average. Together this gives

$$\frac{E[T^2]}{2E[T]}=\frac{100+12}{2\cdot10}=5.6,$$

with $E[T]=10$ and $\operatorname{Var}T=\frac{12^2}{12}=12$. So longer than half the mean gap, 5 minutes.`]),
    part([r`Foton mengenai sebuah detektor menurut proses Poisson dengan laju $\lambda=2\cdot10^6$ per detik. Setelah setiap klik detektor itu buta selama $\tau=100$ ns. Berapa klik per detik yang rata-rata tercatat?`, r`Photons hit a detector as a Poisson process of rate $\lambda=2\cdot10^6$ per second. After every click the detector is blind for $\tau=100$ ns. How many clicks per second are recorded on average?`], 'Hz', 2e6 / 1.2, [r`Di antara dua klik ada waktu buta $\tau$, lalu rata-rata $\frac1\lambda$ sampai foton yang berikutnya. Jadi laju kliknya

$$\frac1{\tau+1/\lambda}=\frac\lambda{1+\lambda\tau}=\frac{2\cdot10^6}{1.2}=1.67\cdot10^6$$

Satu dari enam foton hilang.`, r`Between two clicks there is the blind time $\tau$, and then $\frac1\lambda$ on average until the next photon. So the click rate is

$$\frac1{\tau+1/\lambda}=\frac\lambda{1+\lambda\tau}=\frac{2\cdot10^6}{1.2}=1.67\cdot10^6$$

One in six photons is lost.`])),

  exam('pr-x-markov', 'pr-markov', 50, ['Berjalan tanpa ingatan', 'Walking without memory'],
    [r`Sebuah **rantai Markov** berpindah di antara beberapa keadaan. Peluang keadaan yang berikutnya hanya bergantung pada keadaan sekarang, bukan pada bagaimana ia sampai di sana. Setelah lama ia ada di keadaan $i$ dengan peluang $\pi_i$, **distribusi tunaknya**. Rata-rata waktu untuk kembali ke keadaan $i$ adalah $\frac1{\pi_i}$.

**Untuk bagian (a) dan (b).** Sebuah kanal radio di setiap langkah bagus atau buruk. Dari bagus ia menjadi buruk dengan peluang 0.2, dan dari buruk menjadi bagus dengan peluang 0.05.

**Untuk bagian (c) dan (d).** Seorang penjudi menang satu keping dengan peluang $p$ dan kalah satu keping dengan peluang $q=1-p$ di setiap main. Ia berhenti begitu punya 0 atau $N$ keping. Mulai dari $i$ keping ia mencapai $N$ dengan peluang $\frac{1-(q/p)^i}{1-(q/p)^N}$ kalau $p\ne q$. Bagian (e) dan (f) berdiri sendiri.`, r`A **Markov chain** moves between a number of states. The probability of the next state depends only on the present one, not on how it got there. After a long time it is in state $i$ with probability $\pi_i$, its **steady distribution**. The mean time to return to state $i$ is $\frac1{\pi_i}$.

**For parts (a) and (b).** A radio channel is good or bad in every step. From good it turns bad with probability 0.2, and from bad it turns good with probability 0.05.

**For parts (c) and (d).** A gambler wins one chip with probability $p$ and loses one chip with probability $q=1-p$ in every round, and stops on reaching 0 or $N$ chips. Starting from $i$ chips, $N$ is reached with probability $\frac{1-(q/p)^i}{1-(q/p)^N}$ if $p\ne q$. Parts (e) and (f) stand on their own.`], {},
    [r`Untuk (d), rata-rata lamanya memenuhi $D_i=1+\frac{D_{i-1}+D_{i+1}}2$ dengan $D_0=D_N=0$, dan jawabannya $i(N-i)$. Untuk (f), $\pi_i$ sebanding dengan banyaknya langkah yang mungkin dari kotak $i$.`, r`For (d), the mean length satisfies $D_i=1+\frac{D_{i-1}+D_{i+1}}2$ with $D_0=D_N=0$, and its solution is $i(N-i)$. For (f), $\pi_i$ is proportional to the number of possible moves from square $i$.`],
    part([r`Dalam jangka panjang, di bagian waktu berapa kanal itu bagus?`, r`In the long run, for what share of the time is the channel good?`], '', 0.2, [r`Perpindahan ke kedua arah harus seimbang: $0.2\pi_b=0.05(1-\pi_b)$, dengan $\pi_b$ peluang bagus. Jadi $\pi_b=\frac{0.05}{0.25}=0.2$.`, r`The moves in both directions must balance: $0.2\pi_g=0.05(1-\pi_g)$, with $\pi_g$ the probability of good. So $\pi_g=\frac{0.05}{0.25}=0.2$.`]),
    part([r`Kanalnya sekarang bagus. Berapa peluang bahwa ia bagus setelah 4 langkah?`, r`The channel is good now. What is the probability that it is good after 4 steps?`], '', 0.2 + 0.8 * 0.75 ** 4, [r`Selisih ke distribusi tunak dikalikan di setiap langkah dengan nilai eigen yang kedua, $1-0.2-0.05=0.75$. Di awal selisihnya $1-0.2=0.8$, jadi $0.2+0.8\cdot0.75^4=0.453$.`, r`The difference from the steady distribution is multiplied in every step by the second eigenvalue, $1-0.2-0.05=0.75$. At the start it is $1-0.2=0.8$, so $0.2+0.8\cdot0.75^4=0.453$.`]),
    part([r`Seorang penjudi mulai dengan 100 keping, dengan $p=0.49$ di setiap main, dan berhenti di 0 atau 200 keping. Berapa peluang bahwa ia mencapai 200?`, r`A gambler starts with 100 chips, with $p=0.49$ in every round, and stops at 0 or 200 chips. What is the probability of reaching 200?`], '', 1 / (1 + (51 / 49) ** 100), [r`Dengan $\frac qp=\frac{51}{49}$ dan $N=2i$ rumusnya menjadi $\frac1{1+(q/p)^{100}}=\frac1{1+54.6}=0.0180$. Kerugian yang kelihatannya kecil, 2% di setiap main, membuat peluangnya turun dari 50% ke kurang dari 2%.`, r`With $\frac qp=\frac{51}{49}$ and $N=2i$ the formula becomes $\frac1{1+(q/p)^{100}}=\frac1{1+54.6}=0.0180$. A disadvantage that looks small, 2% in every round, drops the chance from 50% to below 2%.`]),
    part([r`Dalam permainan yang adil, $p=\frac12$, seorang penjudi mulai dengan 10 keping dan berhenti di 0 atau 30. Berapa kali ia rata-rata main?`, r`In a fair game, $p=\frac12$, a gambler starts with 10 chips and stops at 0 or 30. How many rounds are played on average?`], '', 200, [r`$i(N-i)=10\cdot20=200$. Masukkan ke persamaan di petunjuk untuk memeriksanya: $\frac{9\cdot21+11\cdot19}2+1=\frac{189+209}2+1=200$ ✓`, r`$i(N-i)=10\cdot20=200$. Put it into the equation in the hint to check: $\frac{9\cdot21+11\cdot19}2+1=\frac{189+209}2+1=200$ ✓`]),
    part([r`Kita lempar koin yang adil sampai muncul gambar, angka, gambar, angka berturut-turut. Berapa lemparan yang rata-rata diperlukan?`, r`We toss a fair coin until heads, tails, heads, tails appear in a row. How many tosses are needed on average?`], '', 20, [r`Keadaannya adalah berapa huruf pertama dari pola GAGA yang sudah cocok, 0 sampai 3. Tulis $e_k$ untuk rata-rata lemparan yang masih diperlukan dari sana:

$$e_0=1+\tfrac12e_1+\tfrac12e_0,\quad e_1=1+\tfrac12e_1+\tfrac12e_2,\quad e_2=1+\tfrac12e_3+\tfrac12e_0,\quad e_3=1+\tfrac12e_1$$

Yang pertama memberi $e_1=e_0-2$, yang kedua $e_2=e_0-4$, dan yang keempat $e_3=\frac{e_0}2$. Masukkan ke yang ketiga: $e_0-4=1+\frac{e_0}4+\frac{e_0}2$, jadi $e_0=20$.

Ada rumus cepat: $2^4+2^2$. Setiap kali awal pola sama dengan akhirnya, di sini dengan panjang 4 dan 2, kita tambahkan pangkat duanya.`, r`The state is how many first letters of the pattern HTHT already match, 0 to 3. Write $e_k$ for the mean number of tosses still needed from there:

$$e_0=1+\tfrac12e_1+\tfrac12e_0,\quad e_1=1+\tfrac12e_1+\tfrac12e_2,\quad e_2=1+\tfrac12e_3+\tfrac12e_0,\quad e_3=1+\tfrac12e_1$$

The first gives $e_1=e_0-2$, the second $e_2=e_0-4$, and the fourth $e_3=\frac{e_0}2$. Put these into the third: $e_0-4=1+\frac{e_0}4+\frac{e_0}2$, so $e_0=20$.

There is a quick formula: $2^4+2^2$. Whenever a beginning of the pattern equals its end, here of length 4 and 2, we add that power of two.`]),
    part([r`Sebuah raja catur berdiri di pojok papan $8\times8$ yang kosong. Di setiap langkah ia pindah ke salah satu kotak tetangganya, juga secara diagonal, dengan peluang yang sama. Berapa langkah rata-rata sampai ia kembali ke pojok itu?`, r`A chess king stands in a corner of an empty $8\times8$ board. In every step it moves to one of the neighbouring squares, diagonally as well, with equal probability. How many moves does it take on average to return to that corner?`], '', 140, [r`Dari pojok ada 3 langkah, dari 24 kotak lain di pinggir 5, dan dari 36 kotak di dalam 8. Jumlahnya $4\cdot3+24\cdot5+36\cdot8=420$. Jadi $\pi_{\text{pojok}}=\frac3{420}$, dan waktu kembalinya $\frac{420}3=140$.`, r`From a corner there are 3 moves, from the 24 other squares on the edge 5, and from the 36 squares inside 8. The total is $4\cdot3+24\cdot5+36\cdot8=420$. So $\pi_{\text{corner}}=\frac3{420}$, and the return time is $\frac{420}3=140$.`])),

  exam('pr-x-besar', 'pr-besar', 45, ['Berapa sampel yang cukup?', 'How many samples are enough?'],
    [r`Kita merencanakan beberapa tes, dan setiap jawaban harus bisa dipertahankan di depan orang yang tidak percaya. Untuk itu ada batas yang berlaku untuk distribusi apa pun.

**Chebyshev.** Rata-rata dari $n$ sampel yang bebas dengan variansi $\sigma^2$ meleset lebih dari $\epsilon$ dengan peluang paling besar $\frac{\sigma^2}{n\epsilon^2}$. Untuk hasil ya atau tidak $\sigma^2=p(1-p)\le\frac14$.

**Hoeffding.** Untuk sampel di antara 0 dan 1 peluang itu juga paling besar $2e^{-2n\epsilon^2}$, dan ini turun jauh lebih cepat.

**Cantelli**, versi satu sisi dari Chebyshev: peluang melewati $\mu+k\sigma$ paling besar $\frac1{1+k^2}$.

**Batas gabungan.** Peluang bahwa paling sedikit satu dari beberapa kejadian terjadi paling besar jumlah peluangnya.

**Keyakinan** 90% berarti bahwa cara itu salah dengan peluang paling besar 10%.`, r`We are planning some tests, and every answer must stand up to someone who does not believe us. For that there are bounds that hold for any distribution.

**Chebyshev.** The mean of $n$ independent samples with variance $\sigma^2$ is off by more than $\epsilon$ with probability at most $\frac{\sigma^2}{n\epsilon^2}$. For yes-or-no results $\sigma^2=p(1-p)\le\frac14$.

**Hoeffding.** For samples between 0 and 1 that probability is also at most $2e^{-2n\epsilon^2}$, and this falls much faster.

**Cantelli**, the one-sided version of Chebyshev: the probability of exceeding $\mu+k\sigma$ is at most $\frac1{1+k^2}$.

**The union bound.** The probability that at least one of several events happens is at most the sum of their probabilities.

A **confidence** of 90% means that the method is wrong with probability at most 10%.`], {},
    [r`Untuk (c): kalau peluang gagalnya $p$, 5000 tes berhasil semua dengan peluang $(1-p)^{5000}$. Cari $p$ yang membuat itu tepat 1%.`, r`For (c): if the failure probability is $p$, 5000 tests all succeed with probability $(1-p)^{5000}$. Find the $p$ that makes this exactly 1%.`],
    part([r`Kita mau menaksir sebuah peluang yang tidak diketahui sampai $\pm0.05$ dengan keyakinan 90%. Berapa sampel yang cukup menurut Chebyshev?`, r`We want to estimate an unknown probability to within $\pm0.05$ with 90% confidence. How many samples are enough by Chebyshev?`], '', 1000, [r`$\frac{0.25}{n\cdot0.05^2}\le0.1$ memberi $n\ge\frac{0.25}{0.0025\cdot0.1}=1000$.`, r`$\frac{0.25}{n\cdot0.05^2}\le0.1$ gives $n\ge\frac{0.25}{0.0025\cdot0.1}=1000$.`]),
    part([r`Berapa sampel yang cukup menurut Hoeffding? Berikan bilangan bulat yang terkecil.`, r`How many samples are enough by Hoeffding? Give the smallest whole number.`], '', 600, [r`$2e^{-2n\cdot0.0025}\le0.1$ memberi $n\ge\frac{\ln20}{0.005}=599.1$, jadi 600.`, r`$2e^{-2n\cdot0.0025}\le0.1$ gives $n\ge\frac{\ln20}{0.005}=599.1$, so 600.`], 0),
    part([r`Sebuah alat menjalani 5000 tes tanpa satu pun kegagalan. Berapa batas atas untuk peluang gagalnya di satu tes, dengan keyakinan 99%?`, r`A device passes 5000 tests without a single failure. What is the upper limit on its probability of failing one test, with 99% confidence?`], '', 1 - 0.01 ** (1 / 5000), [r`$(1-p)^{5000}=0.01$ memberi $p=1-0.01^{1/5000}\approx\frac{\ln100}{5000}=9.2\cdot10^{-4}$. Tes tanpa kegagalan jadi tidak membuktikan bahwa peluangnya nol.`, r`$(1-p)^{5000}=0.01$ gives $p=1-0.01^{1/5000}\approx\frac{\ln100}{5000}=9.2\cdot10^{-4}$. So tests without a failure do not prove that the probability is zero.`]),
    part([r`Dari sebuah besaran acak kita hanya tahu rata-ratanya $\mu$ dan simpangan bakunya $\sigma$. Berapa batas terbaik untuk peluang bahwa ia melewati $\mu+2\sigma$, di sisi atas saja?`, r`Of a random quantity we know only its mean $\mu$ and its standard deviation $\sigma$. What is the best bound on the probability that it exceeds $\mu+2\sigma$, on the upper side only?`], '', 0.2, [r`Menurut Cantelli $\frac1{1+2^2}=0.2$. Untuk distribusi Gauss peluangnya hanya 0.023, tetapi tanpa pengetahuan itu 0.2 adalah yang terbaik yang bisa dijamin.`, r`By Cantelli $\frac1{1+2^2}=0.2$. For a Gaussian the probability is only 0.023, but without that knowledge 0.2 is the best we can guarantee.`]),
    part([r`Kita menaksir $\pi$ dengan $10^6$ titik acak di sebuah persegi. Taksirannya adalah 4 kali bagian dari titik yang jatuh di dalam seperempat lingkaran. Berapa simpangan baku dari taksiran itu?`, r`We estimate $\pi$ with $10^6$ random points in a square. The estimate is 4 times the share of points that fall inside the quarter circle. What is the standard deviation of that estimate?`], '', sqrt(PI * (4 - PI)) / 1000, [r`Setiap titik jatuh di dalam dengan peluang $\frac\pi4$, jadi

$$4\sqrt{\frac{\frac\pi4\left(1-\frac\pi4\right)}{10^6}}=0.00164$$

Satu angka lagi di belakang koma memerlukan 100 kali lebih banyak titik.`, r`Every point falls inside with probability $\frac\pi4$, so

$$4\sqrt{\frac{\frac\pi4\left(1-\frac\pi4\right)}{10^6}}=0.00164$$

One more decimal digit needs 100 times as many points.`]),
    part([r`Sebuah tes acak memicu salah satu dari 10 kasus, semua sama mungkin. Berapa batas gabungan untuk peluang bahwa setelah 100 tes masih ada kasus yang belum pernah muncul?`, r`A random test triggers one of 10 cases, all equally likely. What is the union bound on the probability that after 100 tests some case has still not come up?`], '', 10 * 0.9 ** 100, [r`Satu kasus tertentu tidak muncul dengan peluang $0.9^{100}=2.66\cdot10^{-5}$. Untuk 10 kasus batasnya $10\cdot0.9^{100}=2.66\cdot10^{-4}$.`, r`One particular case does not come up with probability $0.9^{100}=2.66\cdot10^{-5}$. For 10 cases the bound is $10\cdot0.9^{100}=2.66\cdot10^{-4}$.`])),

  exam('pr-x-pusat', 'pr-pusat', 45, ['Bentuk yang selalu muncul', 'The shape that always appears'],
    [r`**Teorema limit pusat** berkata bahwa jumlah dari banyak peubah acak yang bebas dan punya distribusi yang sama mendekati distribusi Gauss, dari distribusi apa pun kita mulai. Jumlah dari $n$ peubah dengan rata-rata $\mu$ dan simpangan baku $\sigma$ punya rata-rata $n\mu$ dan simpangan baku $\sigma\sqrt n$.

Kalau yang dijumlahkan adalah hitungan bulat, hampirannya lebih baik dengan **koreksi setengah**: “paling sedikit 215” kita hitung sebagai “lebih dari 214.5”.

**Fungsi pembangkit momen** adalah $M_X(s)=E\left[e^{sX}\right]$. Turunan pertama dari $\ln M_X$ di $s=0$ adalah rata-ratanya, dan turunan yang kedua variansinya.

$Z$ adalah peubah Gauss baku, dan $P(\lvert Z\rvert<1.96)=0.95$. Bagian (b) dan (c) tentang jumlah yang sama.`, r`The **central limit theorem** says that the sum of many independent random variables with the same distribution approaches a Gaussian distribution, whatever distribution we start from. The sum of $n$ variables with mean $\mu$ and standard deviation $\sigma$ has the mean $n\mu$ and the standard deviation $\sigma\sqrt n$.

If the sum is a whole-number count, the approximation is better with the **half correction**: “at least 215” is computed as “more than 214.5”.

The **moment generating function** is $M_X(s)=E\left[e^{sX}\right]$. The first derivative of $\ln M_X$ at $s=0$ is the mean, and the second derivative the variance.

$Z$ is the standard Gaussian variable, and $P(\lvert Z\rvert<1.96)=0.95$. Parts (b) and (c) are about the same sum.`], {},
    [r`Variansi sebuah bilangan merata di $[0,a]$ adalah $\frac{a^2}{12}$. Untuk (f), $E[e^Y]=e^{\mu+\sigma^2/2}$ kalau $Y$ Gauss.`, r`The variance of a uniform number on $[0,a]$ is $\frac{a^2}{12}$. For (f), $E[e^Y]=e^{\mu+\sigma^2/2}$ if $Y$ is Gaussian.`],
    part([r`Kita lempar koin yang adil 400 kali. Berapa peluang mendapat paling sedikit 215 gambar?`, r`We toss a fair coin 400 times. What is the probability of getting at least 215 heads?`], '', tail(1.45), [r`Rata-ratanya 200, dan simpangan bakunya $\sqrt{400\cdot\frac14}=10$. Dengan koreksi setengah peluangnya $P\left(Z>\frac{214.5-200}{10}\right)=P(Z>1.45)=0.0735$.`, r`The mean is 200, and the standard deviation $\sqrt{400\cdot\frac14}=10$. With the half correction the probability is $P\left(Z>\frac{214.5-200}{10}\right)=P(Z>1.45)=0.0735$.`], 0.01),
    part([r`Kita jumlahkan 75 bilangan acak yang bebas dan merata di $[0,2]$. Berapa simpangan baku dari jumlah itu?`, r`We add 75 independent random numbers that are uniform on $[0,2]$. What is the standard deviation of the sum?`], '', 5, [r`Setiap bilangan punya variansi $\frac{2^2}{12}=\frac13$. Jumlah 75 variansi adalah 25, jadi simpangan bakunya 5.`, r`Every number has the variance $\frac{2^2}{12}=\frac13$. The sum of 75 variances is 25, so the standard deviation is 5.`]),
    part([r`Berapa peluang bahwa jumlah itu lebih dari 82?`, r`What is the probability that this sum exceeds 82?`], '', tail(1.4), [r`Rata-ratanya 75, jadi $P\left(Z>\frac{82-75}5\right)=P(Z>1.4)=0.0808$. Bilangan ini tidak bulat, jadi tidak perlu koreksi setengah.`, r`The mean is 75, so $P\left(Z>\frac{82-75}5\right)=P(Z>1.4)=0.0808$. These numbers are not whole, so no half correction is needed.`], 0.01),
    part([r`Setiap pengukuran punya simpangan baku $\sigma$. Paling sedikit berapa pengukuran yang diperlukan supaya rata-ratanya meleset kurang dari $0.1\sigma$ dengan peluang 95%?`, r`Every measurement has the standard deviation $\sigma$. At least how many measurements are needed for their mean to be off by less than $0.1\sigma$ with probability 95%?`], '', 385, [r`Rata-ratanya punya simpangan baku $\frac\sigma{\sqrt n}$, dan kita perlu $1.96\frac\sigma{\sqrt n}\le0.1\sigma$. Jadi $n\ge19.6^2=384.2$, yaitu 385.`, r`The mean has the standard deviation $\frac\sigma{\sqrt n}$, and we need $1.96\frac\sigma{\sqrt n}\le0.1\sigma$. So $n\ge19.6^2=384.2$, that is 385.`], 0),
    part([r`Sebuah peubah punya fungsi pembangkit momen $M_X(s)=(1-2s)^{-3}$. Berapa variansinya?`, r`A variable has the moment generating function $M_X(s)=(1-2s)^{-3}$. What is its variance?`], '', 12, [r`$\ln M_X=-3\ln(1-2s)$. Turunan pertamanya $\frac6{1-2s}$ dan yang kedua $\frac{12}{(1-2s)^2}$. Di $s=0$ rata-ratanya 6 dan variansinya 12. Ini jumlah dari tiga peubah eksponensial dengan rata-rata 2.`, r`$\ln M_X=-3\ln(1-2s)$. Its first derivative is $\frac6{1-2s}$ and its second $\frac{12}{(1-2s)^2}$. At $s=0$ the mean is 6 and the variance 12. This is the sum of three exponential variables with mean 2.`]),
    part([r`Penguatan total $G$ dari sebuah rantai adalah hasil kali banyak faktor acak, jadi $\ln G$ hampir Gauss. Misalkan $\ln G$ punya rata-rata 1 dan **variansi** 0.5. Berapa kali rata-rata $G$ lebih besar dari nilai tengahnya (median)?`, r`The total gain $G$ of a chain is a product of many random factors, so $\ln G$ is almost Gaussian. Let $\ln G$ have mean 1 and **variance** 0.5. How many times larger is the mean of $G$ than its median?`], '', exp(0.25), [r`Mediannya $e^1$, karena separuh dari nilai $\ln G$ ada di atas 1. Rata-ratanya $e^{1+0.5/2}=e^{1.25}$. Perbandingannya $e^{0.25}=1.28$: beberapa nilai yang sangat besar menarik rata-ratanya ke atas.`, r`The median is $e^1$, because half of the values of $\ln G$ lie above 1. The mean is $e^{1+0.5/2}=e^{1.25}$. The ratio is $e^{0.25}=1.28$: a few very large values pull the mean up.`])),

  exam('pr-x-inferensi', 'pr-inferensi', 50, ['Dari data ke kesimpulan', 'From data to conclusion'],
    [r`Sejauh ini kita tahu distribusinya dan menghitung peluang. Sekarang arahnya dibalik: kita punya data, dan mencari distribusinya.

**Untuk bagian (a) dan (b).** Sebuah koin punya peluang gambar $p$ yang tidak diketahui. Sebelum melempar kita anggap semua $p$ di antara 0 dan 1 sama mungkin; itu disebut **rapat awal** yang merata. Lalu 10 lemparan memberi 7 gambar. Menurut Bayes **rapat akhirnya** sebanding dengan $p^7(1-p)^3$. Rapat yang sebanding dengan $p^{a-1}(1-p)^{b-1}$ punya rata-rata $\frac a{a+b}$ dan variansi $\frac{ab}{(a+b)^2(a+b+1)}$.

**Untuk bagian (e).** Sebuah uji memilih di antara dua dugaan, $H_0$ dan $H_1$. Tuduhan salah berarti kita memilih $H_1$ padahal $H_0$ yang benar.

Bagian (c), (d), dan (f) berdiri sendiri. Untuk peubah Gauss baku $P(Z>1.645)=0.05$ dan $P(\lvert Z\rvert<1.96)=0.95$.`, r`So far we knew the distribution and computed probabilities. Now the direction is reversed: we have data, and look for the distribution.

**For parts (a) and (b).** A coin has an unknown probability $p$ of heads. Before tossing we consider all $p$ between 0 and 1 equally likely; that is called a uniform **prior density**. Then 10 tosses give 7 heads. By Bayes the **posterior density** is proportional to $p^7(1-p)^3$. A density proportional to $p^{a-1}(1-p)^{b-1}$ has the mean $\frac a{a+b}$ and the variance $\frac{ab}{(a+b)^2(a+b+1)}$.

**For part (e).** A test chooses between two hypotheses, $H_0$ and $H_1$. A false alarm means that we choose $H_1$ although $H_0$ is true.

Parts (c), (d) and (f) stand on their own. For the standard Gaussian variable $P(Z>1.645)=0.05$ and $P(\lvert Z\rvert<1.96)=0.95$.`], {},
    [r`Di bagian (a) dan (b), $a=8$ dan $b=4$. Untuk (f), pelamar terbaik ada di tempat $k$ dengan peluang $\frac1{10}$. Ia terpilih kalau yang terbaik dari $k-1$ pelamar sebelumnya ada di antara 3 yang pertama.`, r`In parts (a) and (b), $a=8$ and $b=4$. For (f), the best applicant is in place $k$ with probability $\frac1{10}$. They are chosen if the best of the $k-1$ applicants before them was among the first 3.`],
    part([r`Berapa peluang bahwa lemparan yang berikutnya juga gambar?`, r`What is the probability that the next toss is heads as well?`], '', 2 / 3, [r`Itu adalah rata-rata dari $p$ menurut rapat akhirnya: $\frac8{12}=\frac23$. Jadi sedikit lebih dekat ke $\frac12$ daripada $\frac7{10}$, karena rapat awalnya masih ikut berbicara.`, r`That is the mean of $p$ under the posterior density: $\frac8{12}=\frac23$. So a little closer to $\frac12$ than $\frac7{10}$, because the prior still has a say.`]),
    part([r`Berapa simpangan baku dari $p$ menurut rapat akhirnya?`, r`What is the standard deviation of $p$ under the posterior density?`], '', sqrt(32 / (144 * 13)), [r`$\sqrt{\frac{8\cdot4}{12^2\cdot13}}=0.131$. Setelah 10 lemparan kita masih tidak tahu banyak tentang $p$.`, r`$\sqrt{\frac{8\cdot4}{12^2\cdot13}}=0.131$. After 10 tosses we still do not know much about $p$.`]),
    part([r`Dalam sebuah survei 240 dari 600 orang yang dipilih acak menjawab ya. Berapa setengah dari lebar selang kepercayaan 95% untuk bagian yang menjawab ya, dalam poin persen?`, r`In a survey 240 of 600 randomly chosen people say yes. What is half the width of the 95% confidence interval for the share that says yes, in percentage points?`], '%', 196 * sqrt(0.24 / 600), [r`Bagiannya 0.4, dengan simpangan baku $\sqrt{\frac{0.4\cdot0.6}{600}}=0.02$. Kalikan dengan 1.96: 3.92 poin persen. Jadi hasilnya “40%, lebih atau kurang 4%”.`, r`The share is 0.4, with the standard deviation $\sqrt{\frac{0.4\cdot0.6}{600}}=0.02$. Multiply by 1.96: 3.92 percentage points. So the result is “40%, give or take 4%”.`]),
    part([r`Tank musuh punya nomor seri $1,2,\dots,N$. Empat tank tertangkap secara acak, dan nomor yang terbesar di antaranya 75. Taksiran tanpa bias dari $N$ adalah $m\left(1+\frac1n\right)-1$, dengan $m$ nomor yang terbesar dan $n$ banyaknya tank yang tertangkap. Berapa taksirannya?`, r`Enemy tanks carry the serial numbers $1,2,\dots,N$. Four tanks are captured at random, and the largest number among them is 75. The unbiased estimate of $N$ is $m\left(1+\frac1n\right)-1$, with $m$ the largest number and $n$ the number of captured tanks. What is the estimate?`], '', 92.75, [r`$75\cdot\frac54-1=92.75$. Di atas nomor yang terbesar kita tambahkan jarak rata-rata di antara nomor-nomornya. Cara ini dipakai Sekutu dalam Perang Dunia II.`, r`$75\cdot\frac54-1=92.75$. Above the largest number we add the average gap between the numbers. The Allies used this method in the Second World War.`]),
    part([r`Kita punya 9 sampel Gauss yang bebas dengan $\sigma=1$. Rata-rata sebenarnya 0 kalau $H_0$ benar, dan 1 kalau $H_1$ benar. Uji yang terbaik membandingkan rata-rata sampel dengan sebuah ambang, yang dipilih supaya tuduhan salahnya 5%. Berapa peluang bahwa uji itu menemukan $H_1$ kalau $H_1$ memang benar?`, r`We have 9 independent Gaussian samples with $\sigma=1$. The true mean is 0 if $H_0$ is true, and 1 if $H_1$ is true. The best test compares the sample mean with a threshold, chosen so that false alarms are 5%. What is the probability that this test finds $H_1$ if $H_1$ is indeed true?`], '', 1 - tail(3 - 1.6448536), [r`Rata-rata sampel punya simpangan baku $\frac13$, jadi ambangnya $\frac{1.645}3=0.548$. Kalau $H_1$ benar, ambang itu ada $3-1.645=1.355$ simpangan baku di bawah rata-ratanya. Peluang menemukannya $P(Z>-1.355)=0.912$.`, r`The sample mean has the standard deviation $\frac13$, so the threshold is $\frac{1.645}3=0.548$. If $H_1$ is true, that threshold lies $3-1.645=1.355$ standard deviations below the mean. The probability of finding it is $P(Z>-1.355)=0.912$.`]),
    part([r`Sepuluh pelamar datang dalam urutan acak. Setelah setiap wawancara kita harus langsung memutuskan. Rencananya: tolak 3 yang pertama, lalu terima pelamar pertama yang lebih baik dari semua yang sebelumnya. Berapa peluang bahwa kita menerima yang terbaik dari kesepuluhnya?`, r`Ten applicants come in random order. After every interview we must decide at once. The plan: reject the first 3, then accept the first applicant who is better than all before. What is the probability that we accept the best of all ten?`], '', 0.3 * sum([3, 4, 5, 6, 7, 8, 9].map((k) => 1 / k)), [r`Kalau yang terbaik ada di tempat $k>3$, ia diterima dengan peluang $\frac3{k-1}$. Jumlahkan untuk $k=4$ sampai 10, masing-masing dengan peluang $\frac1{10}$:

$$\frac3{10}\left(\frac13+\frac14+\dots+\frac19\right)=0.399$$

Memilih seorang pelamar secara acak hanya memberi 0.1.`, r`If the best is in place $k>3$, they are accepted with probability $\frac3{k-1}$. Add for $k=4$ to 10, each with probability $\frac1{10}$:

$$\frac3{10}\left(\frac13+\frac14+\dots+\frac19\right)=0.399$$

Picking an applicant at random gives only 0.1.`])),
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
