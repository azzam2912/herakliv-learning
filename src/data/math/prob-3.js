// Probability 10–14: Bernoulli and Poisson processes, Markov chains, laws of large numbers, the central limit theorem, inference.
// Notation: ../notation.js.
import { lesson } from '../notation.js';

export const PROB_LONG = [
lesson('pr-poisson', 'pr-jangka', 'Proses Bernoulli dan Poisson ¦ Bernoulli and Poisson processes', 'Kejadian yang datang tanpa jadwal. Dan kenapa kamu selalu merasa menunggu bus terlalu lama. ¦ Events that arrive without a timetable. And why you always seem to wait too long for the bus.', String.raw`
. Paket di jaringan, foton di detektor, klik di pencacah Geiger, meleset di cache. Semuanya kejadian yang datang acak sepanjang waktu, dan satu model menjelaskan hampir semuanya. ¦ Packets in a network, photons at a detector, clicks of a Geiger counter, misses in a cache. All are events that arrive at random over time, and one model describes nearly all of them.
# Dari koin ke waktu kontinu ¦ From coins to continuous time
. Proses Bernoulli: di tiap langkah waktu ada kejadian dengan peluang $p$, saling bebas. Dalam $n$ langkah banyaknya binomial, dan jarak antar kejadian geometris. Sekarang buat langkahnya makin kecil, dengan laju yang tetap. ¦ The Bernoulli process: in each time step an event happens with probability $p$, independently. In $n$ steps the count is binomial, and the gaps are geometric. Now make the steps smaller and smaller at a fixed rate.
{! (Limit Poisson) Kalau $n\to\infty$ dengan $np=\mu$ tetap, maka $\binom nkp^k(1-p)^{n-k}\to e^{-\mu}\frac{\mu^k}{k!}$. ¦ (The Poisson limit) If $n\to\infty$ with $np=\mu$ fixed, then $\binom nkp^k(1-p)^{n-k}\to e^{-\mu}\frac{\mu^k}{k!}$.
. **Asumsi:** $k$ tetap selama $n$ membesar. ¦ **Assumption:** $k$ stays fixed while $n$ grows.
. Tulis sebagai $\frac{\mu^k}{k!}\cdot\frac{n(n-1)\cdots(n-k+1)}{n^k}\cdot\left(1-\frac\mu n\right)^n\cdot\left(1-\frac\mu n\right)^{-k}$. Faktor kedua dan keempat menuju 1, yang ketiga menuju $e^{-\mu}$ ✓. $\blacksquare$ ¦ Write it as $\frac{\mu^k}{k!}\cdot\frac{n(n-1)\cdots(n-k+1)}{n^k}\cdot\left(1-\frac\mu n\right)^n\cdot\left(1-\frac\mu n\right)^{-k}$. The second and fourth factors tend to 1, the third to $e^{-\mu}$ ✓. $\blacksquare$
. **Batas berlakunya:** kesalahannya paling banyak $np^2$ untuk kejadian apa pun (Le Cam). Jadi $p$-nya yang harus kecil, bukan cuma $n$-nya yang besar. ¦ **Where it stops:** the error is at most $np^2$ for any event (Le Cam). So $p$ has to be small, it is not enough that $n$ is large.
}
& pr-hukum Binomial dengan $np=4$ mendekati Poisson. ¦ The binomial with $np=4$ approaches the Poisson.
. Proses Poisson dengan laju $\lambda$: banyaknya kejadian di selang sepanjang $t$ adalah Poisson dengan $\mu=\lambda t$, dan selang yang nggak tumpang-tindih saling bebas. Rata-rata dan variansinya sama-sama $\lambda t$. Jarak antar kejadian eksponensial: $P(T>t)=P(\text{nol kejadian})=e^{-\lambda t}$. ¦ The Poisson process of rate $\lambda$: the number of events in an interval of length $t$ is Poisson with $\mu=\lambda t$, and intervals that do not overlap are independent. Mean and variance are both $\lambda t$. The gaps are exponential: $P(T>t)=P(\text{no event})=e^{-\lambda t}$.
{= Detektor menghitung 3 foton gelap per milidetik. Peluang ada paling sedikit satu di jendela 100 μs? Dan tepat dua? ¦ A detector sees 3 dark counts per millisecond. The probability of at least one in a 100 μs window? And of exactly two?
. $\mu=0.3$. $1-e^{-0.3}=0.259$, dan $e^{-0.3}\frac{0.09}2=0.0333$ ✓. ¦ $\mu=0.3$. $1-e^{-0.3}=0.259$, and $e^{-0.3}\frac{0.09}2=0.0333$ ✓.
}
# Memecah dan menggabung ¦ Splitting and merging
{! Tiap kejadian dari proses Poisson berlaju $\lambda$ diberi cap "A" dengan peluang $p$, saling bebas. Maka banyaknya A dan bukan-A dalam selang $t$ adalah Poisson dengan $p\lambda t$ dan $(1-p)\lambda t$, **dan keduanya bebas**. ¦ Each event of a Poisson process of rate $\lambda$ is stamped "A" with probability $p$, independently. Then the numbers of A and non-A in time $t$ are Poisson with $p\lambda t$ and $(1-p)\lambda t$, **and independent of each other**.
. **Asumsi:** capnya nggak bergantung pada waktu atau cap yang lain. Tulis $\mu=\lambda t$. ¦ **Assumption:** stamps do not depend on time or on each other. Write $\mu=\lambda t$.
. $P(a\text{ A},b\text{ bukan})=e^{-\mu}\frac{\mu^{a+b}}{(a+b)!}\binom{a+b}ap^a(1-p)^b=\left[e^{-p\mu}\frac{(p\mu)^a}{a!}\right]\left[e^{-(1-p)\mu}\frac{((1-p)\mu)^b}{b!}\right]$ ✓. $\blacksquare$ ¦ $P(a\text{ A},b\text{ non-A})=e^{-\mu}\frac{\mu^{a+b}}{(a+b)!}\binom{a+b}ap^a(1-p)^b=\left[e^{-p\mu}\frac{(p\mu)^a}{a!}\right]\left[e^{-(1-p)\mu}\frac{((1-p)\mu)^b}{b!}\right]$ ✓. $\blacksquare$
. **Batas berlakunya:** kalau totalnya **pasti** $n$, A dan bukan-A malah sangat bergantung: $b=n-a$. Keacakan total itulah yang membebaskan mereka. ¦ **Where it stops:** if the total is **certain** to be $n$, A and non-A depend completely on each other: $b=n-a$. The randomness of the total is what sets them free.
}
. Sebaliknya, menggabungkan proses bebas berlaju $\lambda_1$ dan $\lambda_2$ memberi proses berlaju $\lambda_1+\lambda_2$, dan tiap kejadian berasal dari yang pertama dengan peluang $\frac{\lambda_1}{\lambda_1+\lambda_2}$. ¦ The other way round, merging independent processes of rates $\lambda_1$ and $\lambda_2$ gives one of rate $\lambda_1+\lambda_2$, and each event came from the first with probability $\frac{\lambda_1}{\lambda_1+\lambda_2}$.
# Kenapa busnya selalu lama ¦ Why the bus always takes so long
{! (Paradoks pemeriksaan) Bus datang dengan jarak acak $T_1,T_2,\dots$, bebas dan seragam. Kamu datang di waktu acak. Rata-rata tunggumu $\frac{E[T^2]}{2E[T]}=\frac{E[T]}2\left(1+\frac{\operatorname{Var}T}{E[T]^2}\right)$. ¦ (The inspection paradox) Buses come at random intervals $T_1,T_2,\dots$, independent and alike. You arrive at a random time. Your mean wait is $\frac{E[T^2]}{2E[T]}=\frac{E[T]}2\left(1+\frac{\operatorname{Var}T}{E[T]^2}\right)$.
. **Asumsi:** kedatanganmu merata di rentang waktu yang sangat panjang, dan $E[T^2]$ berhingga. ¦ **Assumption:** you arrive uniformly over a very long stretch of time, and $E[T^2]$ is finite.
. Di dalam selang sepanjang $T_i$, tunggunya turun lurus dari $T_i$ ke 0: luasnya $\frac{T_i^2}2$. Rata-rata atas waktu: $\frac{\sum T_i^2/2}{\sum T_i}\to\frac{E[T^2]}{2E[T]}$ ([hukum bilangan besar](#/math/lessons/pr-besar)) ✓. $\blacksquare$ ¦ Within an interval of length $T_i$ the wait falls in a straight line from $T_i$ to 0: area $\frac{T_i^2}2$. The mean over time: $\frac{\sum T_i^2/2}{\sum T_i}\to\frac{E[T^2]}{2E[T]}$ ([law of large numbers](#/math/lessons/pr-besar)) ✓. $\blacksquare$
. **Batas berlakunya:** kamu lebih sering jatuh di selang yang **panjang**. Hal yang sama membuat rata-rata "ukuran kelas" menurut mahasiswa lebih besar daripada menurut dosen. ¦ **Where it stops:** you land in **long** intervals more often. The same effect makes the mean "class size" larger by the students' count than by the teachers'.
}
{= Bus rata-rata tiap 10 menit. Tunggu rata-rata kalau tepat waktu, kalau Poisson, dan kalau separuh selangnya 2 menit dan separuhnya 18? ¦ Buses every 10 minutes on average. The mean wait if on time, if Poisson, and if half the intervals are 2 minutes and half 18?
. Tepat: 5. Poisson: $\operatorname{Var}=100$, jadi 10, sama dengan jarak penuhnya (tanpa ingatan ✓). Bergerombol: $E[T^2]=\frac{4+324}2=164$, jadi 8.2. ¦ On time: 5. Poisson: $\operatorname{Var}=100$, so 10, the full interval (no memory ✓). Bunched: $E[T^2]=\frac{4+324}2=164$, so 8.2.
}
# Tantangan ¦ Challenges
{ Diketahui tepat $n$ kejadian Poisson di $[0,t]$. Buktikan tempatnya tersebar seperti $n$ titik merata yang bebas (tanpa melihat urutan). ¦ You know that exactly $n$ Poisson events fell in $[0,t]$. Prove that their places are spread like $n$ independent uniform points (ignoring order).
. Peluang satu kejadian di tiap petak kecil $dt_1,\dots,dt_n$ dan nggak ada di tempat lain: $\lambda^n\,dt_1\cdots dt_n\,e^{-\lambda t}$. Bagi dengan $e^{-\lambda t}\frac{(\lambda t)^n}{n!}$. ¦ The probability of one event in each small patch $dt_1,\dots,dt_n$ and none elsewhere: $\lambda^n\,dt_1\cdots dt_n\,e^{-\lambda t}$. Divide by $e^{-\lambda t}\frac{(\lambda t)^n}{n!}$.
. Hasilnya $\frac{n!}{t^n}dt_1\cdots dt_n$: persis rapat $n$ titik merata yang diurutkan. $\lambda$ hilang. $\blacksquare$ ¦ The result is $\frac{n!}{t^n}dt_1\cdots dt_n$: precisely the density of $n$ sorted uniform points. $\lambda$ is gone. $\blacksquare$
}
{ (Waktu mati) Detektor buta selama $\tau$ sesudah tiap klik yang tercatat. Foton datang Poisson dengan laju $\lambda$. Berapa laju klik yang tercatat, dan bagaimana mengoreksinya? ¦ (Dead time) A detector is blind for $\tau$ after every recorded click. Photons arrive as a Poisson process of rate $\lambda$. What rate is recorded, and how do you correct for it?
. Satu daur: buta $\tau$, lalu tunggu foton berikutnya, rata-rata $\frac1\lambda$ (tanpa ingatan). Laju tercatat $m=\frac1{\tau+1/\lambda}=\frac\lambda{1+\lambda\tau}$. ¦ One cycle: blind for $\tau$, then wait for the next photon, $\frac1\lambda$ on average (no memory). The recorded rate is $m=\frac1{\tau+1/\lambda}=\frac\lambda{1+\lambda\tau}$.
. Dibalik: $\lambda=\frac m{1-m\tau}$. Laju tercatat nggak pernah melewati $\frac1\tau$, seterang apa pun. $\blacksquare$ ¦ Inverted: $\lambda=\frac m{1-m\tau}$. The recorded rate never exceeds $\frac1\tau$, however bright the light. $\blacksquare$
}
{ (Siapa duluan?) Dua proses Poisson bebas dengan laju $\lambda_1,\lambda_2$. Peluang proses 1 mencapai 3 kejadian sebelum proses 2 mencapai 3? Hitung untuk $\lambda_1=2\lambda_2$. ¦ (Who is first?) Two independent Poisson processes of rates $\lambda_1,\lambda_2$. The probability that process 1 reaches 3 events before process 2 does? Work it out for $\lambda_1=2\lambda_2$.
. Gabungkan. Tiap kejadian milik proses 1 dengan peluang $q=\frac{\lambda_1}{\lambda_1+\lambda_2}$, bebas. Waktunya nggak lagi penting. Proses 1 menang persis kalau dari 5 kejadian pertama paling sedikit 3 miliknya. ¦ Merge them. Each event belongs to process 1 with probability $q=\frac{\lambda_1}{\lambda_1+\lambda_2}$, independently. Time no longer matters. Process 1 wins exactly if at least 3 of the first 5 events are its own.
. $q=\frac23$: $\frac{10\cdot8+5\cdot16+32}{243}=\frac{192}{243}=0.790$. $\blacksquare$ ¦ $q=\frac23$: $\frac{10\cdot8+5\cdot16+32}{243}=\frac{192}{243}=0.790$. $\blacksquare$
}
? Banyaknya kejadian Poisson dengan rata-rata 9. Simpangan bakunya? ¦ A Poisson count with mean 9. Its standard deviation?
+ 3
- 9
- 81
- 4.5
^ Variansi sama dengan rata-rata. ¦ The variance equals the mean.
? 5 paket per detik. Peluang nggak ada satu pun dalam 0.4 detik? ¦ 5 packets per second. The probability of none in 0.4 seconds?
+ 0.135
- 0.670
- 0.0067
- 0.6
^ $e^{-2}$.
? 1000 chip, masing-masing cacat dengan peluang 0.002. Peluang tepat 2 cacat (kira-kira)? ¦ 1000 chips, each defective with probability 0.002. The probability of exactly 2 defects (roughly)?
+ 0.271
- 0.002
- 0.135
- 0.5
^ $e^{-2}\frac{2^2}2$.
? Kejadian Poisson berlaju 6 per jam disaring, dan $\frac13$ di antaranya lolos. Banyaknya yang lolos dan yang nggak? ¦ Poisson events at 6 per hour are filtered, and $\frac13$ pass. The numbers that pass and that do not?
+ Bebas, dengan laju 2 dan 4 ¦ Independent, with rates 2 and 4
- Bergantung, karena jumlahnya 6 ¦ Dependent, since they add up to 6
- Bebas, dengan laju 3 dan 3 ¦ Independent, with rates 3 and 3
- Yang lolos nggak lagi Poisson ¦ Those that pass are no longer Poisson
^ Teorema pemecahan. ¦ The splitting theorem.
? Jarak antar bus $T$ punya $E[T]=12$ dan $\sigma=6$ menit. Rata-rata tunggu? ¦ Bus intervals $T$ have $E[T]=12$ and $\sigma=6$ minutes. The mean wait?
+ 7.5
- 6
- 12
- 9
^ $\frac{144+36}{24}$.
? Di proses Poisson, sudah 20 menit nggak ada kejadian. Sekarang? ¦ In a Poisson process nothing has happened for 20 minutes. Now?
+ Sama saja seperti baru mulai ¦ It is as if it had just started
- Kejadian berikutnya lebih mungkin segera datang ¦ The next event is more likely to come soon
- Kejadian berikutnya lebih lama ¦ The next event will take longer
- Lajunya pasti turun ¦ The rate must have dropped
^ Tanpa ingatan. (Tapi kalau kamu nggak yakin soal lajunya, itu bukti lajunya kecil.) ¦ No memory. (But if you are unsure of the rate, it is evidence for a small one.)
`),
lesson('pr-markov', 'pr-jangka', 'Rantai Markov ¦ Markov chains', 'Masa depan cuma bergantung pada keadaan sekarang. Sesudah cukup lama, rantai lupa dari mana ia mulai. ¦ The future depends only on the present state. After long enough a chain forgets where it started.', String.raw`
. Cuaca, antrean, posisi di papan ular tangga, halaman web yang diklik orang bosan. Yang menentukan langkah berikutnya cuma keadaan sekarang, bukan seluruh sejarahnya. ¦ The weather, a queue, a place on a board game, the pages clicked by a bored person. What determines the next step is the present state only, not the whole history.
# Matriks langkah ¦ The step matrix
. $p_{ij}=P(X_{n+1}=j\mid X_n=i)$, dan tiap baris berjumlah 1. Kalau $\pi_n$ vektor baris peluang di langkah $n$, maka $\pi_{n+1}=\pi_nP$, jadi $\pi_n=\pi_0P^n$. Ini [aljabar linear](#/math/lessons/la-markov) dengan baju peluang. ¦ $p_{ij}=P(X_{n+1}=j\mid X_n=i)$, and every row adds up to 1. If $\pi_n$ is the row vector of probabilities at step $n$, then $\pi_{n+1}=\pi_nP$, so $\pi_n=\pi_0P^n$. This is [linear algebra](#/math/lessons/la-markov) dressed as probability.
@ pr-keadaan Rantai dua keadaan: kanal yang bergantian bagus dan buruk. ¦ A two-state chain: a channel that alternates between good and bad.
{= Kanal bagus jadi buruk dengan peluang $a=0.1$ per langkah, dan buruk jadi bagus dengan $b=0.3$. Berapa bagian waktu ia bagus? ¦ A good channel turns bad with probability $a=0.1$ per step, a bad one good with $b=0.3$. What share of the time is it good?
. Keadaan tunak $\pi=\pi P$: yang keluar sama dengan yang masuk, $0.1\,\pi_B=0.3\,\pi_J$ dengan jumlah 1. $\pi_B=\frac{0.3}{0.4}=0.75$ ✓. ¦ The steady state $\pi=\pi P$: what leaves equals what enters, $0.1\,\pi_G=0.3\,\pi_B$ with sum 1. $\pi_G=\frac{0.3}{0.4}=0.75$ ✓.
. Kalau mulai dari bagus: $P(\text{bagus di }n)=0.75+0.25\cdot0.6^n$. Selisihnya mengecil dengan faktor $1-a-b=0.6$ tiap langkah. ¦ Starting from good: $P(\text{good at }n)=0.75+0.25\cdot0.6^n$. The difference shrinks by $1-a-b=0.6$ every step.
}
& pr-rantai Peluang kanal bagus, mulai dari bagus dan mulai dari buruk. Keduanya menuju garis yang sama. ¦ The probability of a good channel, starting from good and starting from bad. Both tend to the same line.
# Kenapa ia lupa ¦ Why it forgets
{! (Kekonvergenan) Kalau untuk suatu $m$ semua isi $P^m$ positif, ada tepat satu $\pi$ dengan $\pi P=\pi$, dan $\pi_0P^n\to\pi$ dari awal mana pun, dengan kecepatan eksponensial. ¦ (Convergence) If for some $m$ all entries of $P^m$ are positive, there is exactly one $\pi$ with $\pi P=\pi$, and $\pi_0P^n\to\pi$ from any start, exponentially fast.
. **Asumsi:** keadaannya berhingga banyak. Cukup buktikan untuk $m=1$ (pakai $P^m$ sebagai langkahnya). Misalkan $\delta>0$ isi terkecil $P$, dan $N$ banyaknya keadaan. ¦ **Assumption:** finitely many states. It is enough to prove $m=1$ (take $P^m$ as the step). Let $\delta>0$ be the smallest entry of $P$ and $N$ the number of states.
. Tulis $P=N\delta\,R+(1-N\delta)\,Q$, dengan semua isi $R$ sama dengan $\frac1N$, dan $Q$ juga matriks langkah ✓. Artinya: di tiap langkah, dengan peluang $N\delta$ keadaan barunya diundi **tanpa melihat** yang lama. ¦ Write $P=N\delta\,R+(1-N\delta)\,Q$, with all entries of $R$ equal to $\frac1N$ and $Q$ again a step matrix ✓. In words: at each step, with probability $N\delta$ the new state is drawn **without looking** at the old one.
. Ambil dua awal $u,v$. $uR=vR$ karena jumlah keduanya 1, jadi $\lVert uP-vP\rVert_1=(1-N\delta)\lVert uQ-vQ\rVert_1\le(1-N\delta)\lVert u-v\rVert_1$ ✓. Jarak antara dua awal mana pun menyusut tiap langkah. ¦ Take two starts $u,v$. $uR=vR$ since both sum to 1, so $\lVert uP-vP\rVert_1=(1-N\delta)\lVert uQ-vQ\rVert_1\le(1-N\delta)\lVert u-v\rVert_1$ ✓. The distance between any two starts shrinks every step.
. Jadi $\pi_0P^n$ barisan Cauchy (bandingkan awal $\pi_0$ dan $\pi_0P^k$), limitnya memenuhi $\pi P=\pi$, dan dua limit berbeda mustahil ✓. $\blacksquare$ ¦ So $\pi_0P^n$ is a Cauchy sequence (compare the starts $\pi_0$ and $\pi_0P^k$), its limit satisfies $\pi P=\pi$, and two different limits are impossible ✓. $\blacksquare$
. **Batas berlakunya:** rantai yang bolak-balik pasti ($A\to B\to A$) punya $\pi=(\frac12,\frac12)$ tapi nggak pernah menuju ke sana: ia berperiode. Rantai yang bisa terjebak di dua tempat punya banyak $\pi$. ¦ **Where it stops:** a chain that alternates for certain ($A\to B\to A$) has $\pi=(\frac12,\frac12)$ but never approaches it: it is periodic. A chain that can get stuck in two places has many $\pi$.
}
{! (Waktu kembali) Di rantai seperti itu, rata-rata banyaknya langkah untuk kembali ke keadaan $i$ adalah $\frac1{\pi_i}$. ¦ (Return time) In such a chain the mean number of steps to return to state $i$ is $\frac1{\pi_i}$.
. **Asumsi:** rantainya memenuhi teorema di atas, dan waktu kembalinya punya rata-rata $m_i$ yang berhingga. ¦ **Assumption:** the chain satisfies the theorem above, and the return time has a finite mean $m_i$.
. Waktu-waktu kembali saling bebas dan seragam, karena tiap kali di $i$ rantainya mulai dari awal lagi. Sesudah $k$ kunjungan, waktunya sekitar $km_i$ ([hukum bilangan besar](#/math/lessons/pr-besar)), jadi bagian waktu di $i$ adalah $\frac1{m_i}$. ¦ The return times are independent and alike, because at each visit to $i$ the chain starts afresh. After $k$ visits the time is about $km_i$ ([law of large numbers](#/math/lessons/pr-besar)), so the share of time in $i$ is $\frac1{m_i}$.
. Harapan bagian waktu itu $\frac1n\sum_{t\le n}P(X_t=i)\to\pi_i$ ✓. $\blacksquare$ ¦ The expected share of time is $\frac1n\sum_{t\le n}P(X_t=i)\to\pi_i$ ✓. $\blacksquare$
}
# Berakhir di mana? ¦ Where does it end?
{= (Kebangkrutan penjudi) Kamu punya $i$ keping dan main sampai punya $N$ atau 0. Tiap main menang 1 keping dengan peluang $p$, kalah 1 dengan $q=1-p$. Peluang sampai ke $N$? ¦ (Gambler's ruin) You hold $i$ chips and play until you have $N$ or 0. Each game wins 1 chip with probability $p$ and loses 1 with $q=1-p$. The probability of reaching $N$?
. Langkah pertama: $h_i=ph_{i+1}+qh_{i-1}$, $h_0=0$, $h_N=1$. Selisihnya $h_{i+1}-h_i=\frac qp(h_i-h_{i-1})$, deret geometri: $h_i=\frac{1-(q/p)^i}{1-(q/p)^N}$, atau $\frac iN$ kalau $p=\frac12$. ¦ The first step: $h_i=ph_{i+1}+qh_{i-1}$, $h_0=0$, $h_N=1$. The differences satisfy $h_{i+1}-h_i=\frac qp(h_i-h_{i-1})$, a geometric series: $h_i=\frac{1-(q/p)^i}{1-(q/p)^N}$, or $\frac iN$ if $p=\frac12$.
. Roulette: $p=\frac{18}{38}$. Dari 50 ke 100 keping: $\frac1{1+(q/p)^{50}}=0.0051$. Permainan yang "hampir adil" menjadi 1 lawan 194 ✓. ¦ Roulette: $p=\frac{18}{38}$. From 50 to 100 chips: $\frac1{1+(q/p)^{50}}=0.0051$. An "almost fair" game becomes 1 to 194 ✓.
. Sekali taruhan besar 50 keping: 0.474. Kalau peluangnya melawanmu, bermain lama itu yang membunuh. ¦ One big bet of 50 chips: 0.474. If the odds are against you, playing for long is what kills.
}
# Tantangan ¦ Challenges
{ (Kuda) Seekor kuda catur di pojok papan kosong bergerak acak, tiap langkah sah sama mungkin. Rata-rata berapa langkah sampai ia kembali ke pojok itu? ¦ (A knight) A knight in the corner of an empty chessboard moves at random, each legal move equally likely. How many moves on average until it returns to that corner?
. Coba $\pi_i=\frac{d_i}{\sum d}$ dengan $d_i$ banyaknya langkah sah dari $i$. $\pi_ip_{ij}=\frac1{\sum d}=\pi_jp_{ji}$ untuk tiap pasangan yang terhubung. Jumlahkan atas $i$: $\pi P=\pi$ ✓. ¦ Try $\pi_i=\frac{d_i}{\sum d}$ with $d_i$ the number of legal moves from $i$. $\pi_ip_{ij}=\frac1{\sum d}=\pi_jp_{ji}$ for each connected pair. Sum over $i$: $\pi P=\pi$ ✓.
. Papan $8\times8$ punya $\sum d=336$ (dua arah dari $4\cdot7\cdot6$ langkah), dan pojok $d=2$. Jawabannya $\frac{336}2=168$. (Kuda selalu berganti warna, jadi rantainya berperiode 2. Bukti waktu kembali tetap jalan, karena yang dipakai cuma bagian waktu rata-rata.) $\blacksquare$ ¦ The $8\times8$ board has $\sum d=336$ (both directions of $4\cdot7\cdot6$ moves), and a corner has $d=2$. The answer is $\frac{336}2=168$. (A knight always changes colour, so the chain has period 2. The return-time argument still works, because it uses only the average share of time.) $\blacksquare$
}
{ (Pola lagi) Berapa rata-rata lemparan koin adil sampai muncul GAG? Bangun rantainya. ¦ (Patterns again) How many tosses of a fair coin on average until HTH appears? Build the chain.
. Keadaan: seberapa banyak awal pola yang sudah cocok, 0, G, GA. $e_0=1+\frac{e_1+e_0}2$, $e_1=1+\frac{e_1+e_2}2$ (G lagi tetap di G), $e_2=1+\frac{0+e_0}2$ (A mengembalikan ke 0). ¦ States: how much of the pattern's start already fits, 0, H, HT. $e_0=1+\frac{e_1+e_0}2$, $e_1=1+\frac{e_1+e_2}2$ (another H stays at H), $e_2=1+\frac{0+e_0}2$ (a T returns to 0).
. $e_0=2+e_1$, $e_1=2+e_2$, $e_2=1+\frac{e_0}2$: $e_0=5+\frac{e_0}2$, jadi 10. Pola tanpa ulangan seperti GGA butuh 8. $\blacksquare$ ¦ $e_0=2+e_1$, $e_1=2+e_2$, $e_2=1+\frac{e_0}2$: $e_0=5+\frac{e_0}2$, so 10. A pattern without self-overlap such as HHT takes 8. $\blacksquare$
}
{ (Mengacak kartu) Tiap langkah, ambil kartu teratas dan sisipkan di tempat acak dari $n$ tempat. Buktikan tumpukannya teracak **sempurna** sesudah waktu rata-rata sekitar $n\ln n$. ¦ (Shuffling) In each step take the top card and insert it at a random one of the $n$ places. Prove that the deck is **perfectly** shuffled after a time of about $n\ln n$ on average.
. Ikuti kartu paling bawah. Kalau sudah ada $k$ kartu di bawahnya, semua urutan $k!$ dari mereka sama mungkin (induksi: yang baru masuk ke tempat acak di antara mereka). ¦ Follow the bottom card. When $k$ cards are below it, all $k!$ orders of them are equally likely (induction: each new one enters at a random place among them).
. Kartu masuk ke bawahnya dengan peluang $\frac{k+1}n$. Ia sampai di atas sesudah rata-rata $\frac n1+\dots+\frac n{n-1}$, satu langkah lagi ia sendiri disisipkan, dan semua urutan sama mungkin. Itu [pengumpul kupon](#/math/lessons/pr-diskrit): $nH_n$. Untuk 52 kartu: 236. $\blacksquare$ ¦ A card goes below it with probability $\frac{k+1}n$. It reaches the top after $\frac n1+\dots+\frac n{n-1}$ on average, one more step inserts it too, and all orders are equally likely. That is the [coupon collector](#/math/lessons/pr-diskrit): $nH_n$. For 52 cards: 236. $\blacksquare$
}
? $P=\begin{bmatrix}0.9&0.1\\0.5&0.5\end{bmatrix}$. Bagian waktu di keadaan 2? ¦ $P=\begin{bmatrix}0.9&0.1\\0.5&0.5\end{bmatrix}$. The share of time in state 2?
+ $\frac16$
- $\frac12$
- 0.1
- $\frac15$
^ $0.1\pi_1=0.5\pi_2$.
? Tiap kolom $P$ juga berjumlah 1. Apa $\pi$-nya? ¦ Every column of $P$ adds up to 1 as well. What is $\pi$?
+ Merata ¦ Uniform
- Nggak ada ¦ It does not exist
- Sama dengan baris pertama ¦ The first row
- Tergantung awalnya ¦ It depends on the start
^ $\sum_i\frac1Np_{ij}=\frac1N$.
? Judi adil, punya 20, berhenti di 0 atau 100. Peluang bangkrut? ¦ A fair game, you hold 20 and stop at 0 or 100. The probability of ruin?
+ 0.8
- 0.2
- 0.5
- 1
^ $1-\frac{20}{100}$.
? Keadaan $i$ punya $\pi_i=0.04$. Rata-rata berapa langkah antar kunjungan? ¦ State $i$ has $\pi_i=0.04$. How many steps between visits on average?
+ 25
- 4
- 0.04
- 24
^ $\frac1{\pi_i}$.
? Rantai $1\to2\to3\to1$ yang pasti. Apa yang terjadi dengan $P^n$? ¦ The certain chain $1\to2\to3\to1$. What happens to $P^n$?
+ Berputar terus dengan periode 3 ¦ It keeps cycling with period 3
- Menuju matriks merata ¦ It tends to the uniform matrix
- Menuju nol ¦ It tends to zero
- Menuju matriks satuan ¦ It tends to the identity
^ $P^3=I$. Nggak ada pangkat yang semua isinya positif. ¦ $P^3=I$. No power has all entries positive.
? Kecepatan lupa sebuah rantai ditentukan oleh? ¦ How fast a chain forgets is set by?
+ Nilai eigen terbesar kedua dari $P$ (dalam besar) ¦ The second largest eigenvalue of $P$ (in size)
- Nilai eigen terbesar ¦ The largest eigenvalue
- Banyaknya keadaan saja ¦ The number of states alone
- Determinan $P$ ¦ The determinant of $P$
^ Yang terbesar selalu 1. ¦ The largest is always 1.
`),
lesson('pr-besar', 'pr-jangka', 'Hukum bilangan besar ¦ The law of large numbers', 'Rata-rata pasti mendekat. Pertanyaannya seberapa cepat, dan berapa sampel yang harus kamu ambil. ¦ Averages do settle down. The question is how fast, and how many samples you must take.', String.raw`
. "Rata-rata jangka panjang" sudah kita pakai berkali-kali. Sekarang dibuktikan. Hasilnya bukan cuma "akhirnya benar", tapi jumlah sampel yang bisa kamu tulis di rencana tes. ¦ We have used "long-run averages" many times. Now we prove them. The result is not only "right in the end" but a number of samples that you can write in a test plan.
# Batas ekor ¦ Tail bounds
{! (Markov, Chebyshev) Kalau $X\ge0$ dan $a>0$: $P(X\ge a)\le\frac{E[X]}a$. Kalau $\operatorname{Var}X=\sigma^2$ dan $c>0$: $P(|X-\mu|\ge c)\le\frac{\sigma^2}{c^2}$. ¦ (Markov, Chebyshev) If $X\ge0$ and $a>0$: $P(X\ge a)\le\frac{E[X]}a$. If $\operatorname{Var}X=\sigma^2$ and $c>0$: $P(|X-\mu|\ge c)\le\frac{\sigma^2}{c^2}$.
. **Asumsi:** cuma rata-rata (dan variansi) yang berhingga. Bentuk sebarannya bebas. ¦ **Assumption:** only a finite mean (and variance). The shape is free.
. $a\,\mathbf 1[X\ge a]\le X$, selalu. Ambil harapannya ✓. Terapkan pada $(X-\mu)^2$ dengan $a=c^2$ ✓. $\blacksquare$ ¦ $a\,\mathbf 1[X\ge a]\le X$, always. Take expectations ✓. Apply it to $(X-\mu)^2$ with $a=c^2$ ✓. $\blacksquare$
. **Batas berlakunya:** batas ini tajam untuk sebaran yang jahat ($X=\mu\pm c$ dengan peluang $\frac{\sigma^2}{2c^2}$ masing-masing, sisanya $\mu$), dan sangat longgar untuk yang biasa: di $3\sigma$ ia bilang 0.111, sedangkan Gauss 0.0027. ¦ **Where it stops:** the bound is sharp for nasty distributions ($X=\mu\pm c$ with probability $\frac{\sigma^2}{2c^2}$ each, otherwise $\mu$) and very loose for ordinary ones: at $3\sigma$ it says 0.111, the Gaussian 0.0027.
}
{! (Hukum bilangan besar yang lemah) $X_1,X_2,\dots$ bebas berpasangan, dengan rata-rata $\mu$ dan variansi $\sigma^2$. Untuk $M_n=\frac1n\sum_{i\le n}X_i$: $P(|M_n-\mu|\ge\epsilon)\le\frac{\sigma^2}{n\epsilon^2}\to0$. ¦ (The weak law of large numbers) $X_1,X_2,\dots$ are pairwise independent with mean $\mu$ and variance $\sigma^2$. For $M_n=\frac1n\sum_{i\le n}X_i$: $P(|M_n-\mu|\ge\epsilon)\le\frac{\sigma^2}{n\epsilon^2}\to0$.
. **Asumsi:** $\sigma^2$ berhingga. (Teoremanya masih benar dengan cuma $E|X|<\infty$, tapi buktinya lebih panjang.) ¦ **Assumption:** finite $\sigma^2$. (The theorem still holds with only $E|X|<\infty$, but the proof is longer.)
. $E[M_n]=\mu$ dan $\operatorname{Var}M_n=\frac{n\sigma^2}{n^2}=\frac{\sigma^2}n$ ([variansi jumlah](#/math/lessons/pr-gabungan)). Chebyshev ✓. $\blacksquare$ ¦ $E[M_n]=\mu$ and $\operatorname{Var}M_n=\frac{n\sigma^2}{n^2}=\frac{\sigma^2}n$ ([variance of a sum](#/math/lessons/pr-gabungan)). Chebyshev ✓. $\blacksquare$
. **Batas berlakunya:** untuk Cauchy, $M_n$ nggak pernah mendekat ([buktinya](#/math/lessons/pr-konvolusi)). Dan hukum ini nggak bilang bahwa kekalahan akan "dibayar kembali": $\sum X_i-n\mu$ justru makin **besar**, seperti $\sqrt n$. Cuma pembaginya yang menang. ¦ **Where it stops:** for the Cauchy, $M_n$ never settles ([proof](#/math/lessons/pr-konvolusi)). And the law does not say that losses get "paid back": $\sum X_i-n\mu$ actually **grows**, like $\sqrt n$. Only the divisor wins.
}
# Batas yang eksponensial ¦ Exponential bounds
{! (Hoeffding) $X_i$ bebas dan selalu di $[0,1]$. Maka $P(M_n-\mu\ge\epsilon)\le e^{-2n\epsilon^2}$. ¦ (Hoeffding) The $X_i$ are independent and always in $[0,1]$. Then $P(M_n-\mu\ge\epsilon)\le e^{-2n\epsilon^2}$.
. **Asumsi:** bebas (bukan cuma berpasangan) dan terbatas. ¦ **Assumption:** independent (not just in pairs) and bounded.
. Untuk $s>0$, Markov pada $e^{s\sum(X_i-\mu_i)}$: $P\le e^{-sn\epsilon}\prod E\big[e^{s(X_i-\mu_i)}\big]$ ✓. ¦ For $s>0$, Markov applied to $e^{s\sum(X_i-\mu_i)}$: $P\le e^{-sn\epsilon}\prod E\big[e^{s(X_i-\mu_i)}\big]$ ✓.
. Tiap faktor paling besar $e^{s^2/8}$: $\psi(s)=\ln E[e^{s(X-\mu)}]$ punya $\psi(0)=\psi'(0)=0$, dan $\psi''(s)$ adalah variansi sebuah peubah di selang sepanjang 1 (sebarannya diberi bobot $e^{sX}$), jadi $\le\frac14$. Taylor: $\psi(s)\le\frac{s^2}8$ ✓. ¦ Each factor is at most $e^{s^2/8}$: $\psi(s)=\ln E[e^{s(X-\mu)}]$ has $\psi(0)=\psi'(0)=0$, and $\psi''(s)$ is the variance of a variable in an interval of length 1 (the distribution reweighted by $e^{sX}$), so $\le\frac14$. Taylor: $\psi(s)\le\frac{s^2}8$ ✓.
. $e^{-sn\epsilon+ns^2/8}$ paling kecil di $s=4\epsilon$: $e^{-2n\epsilon^2}$ ✓. $\blacksquare$ ¦ $e^{-sn\epsilon+ns^2/8}$ is smallest at $s=4\epsilon$: $e^{-2n\epsilon^2}$ ✓. $\blacksquare$
}
& pr-ekor Peluang rata-rata $n$ lemparan koin adil meleset $\ge\epsilon$ ke atas, dalam $\log_{10}$: sebenarnya, Hoeffding, dan Chebyshev. ¦ The probability that the mean of $n$ fair coin tosses is $\ge\epsilon$ too high, in $\log_{10}$: actual, Hoeffding and Chebyshev.
{= Kamu mau menaksir laju kesalahan $p$ sampai $\pm0.01$ dengan keyakinan 99%. Berapa sampel? ¦ You want to estimate an error rate $p$ to $\pm0.01$ with 99% confidence. How many samples?
. Chebyshev dengan $\sigma^2\le\frac14$: $\frac{0.25}{n\cdot10^{-4}}\le0.01$, jadi 250000. Hoeffding: $2e^{-2n\cdot10^{-4}}\le0.01$, jadi 26492 ✓. ¦ Chebyshev with $\sigma^2\le\frac14$: $\frac{0.25}{n\cdot10^{-4}}\le0.01$, so 250000. Hoeffding: $2e^{-2n\cdot10^{-4}}\le0.01$, so 26492 ✓.
. Keduanya benar. Bukti yang lebih baik menghemat 90% waktu tesmu. ¦ Both are correct. A better proof saves 90% of your test time.
}
{= (Aturan tiga) 10000 tes acak tanpa satu pun gagal. Apa yang bisa kamu bilang soal peluang gagal $p$, dengan keyakinan 95%? ¦ (The rule of three) 10000 random tests without a single failure. What can you say about the failure probability $p$, with 95% confidence?
. Kalau $p$ sebesar itu, peluang nol kegagalan $(1-p)^n\approx e^{-np}$. Itu 0.05 di $np=3.0$. Jadi $p<3\cdot10^{-4}$ ✓. ¦ For such a $p$ the probability of zero failures is $(1-p)^n\approx e^{-np}$. That is 0.05 at $np=3.0$. So $p<3\cdot10^{-4}$ ✓.
. "Nggak pernah gagal" bukan berarti $p=0$. Untuk menunjukkan $10^{-9}$ kamu butuh $3\cdot10^9$ tes, atau [bukti formal](#/chips/lessons/formal). ¦ "Never failed" does not mean $p=0$. To show $10^{-9}$ you need $3\cdot10^9$ tests, or a [formal proof](#/chips/lessons/formal).
}
# Monte Carlo ¦ Monte Carlo
. Integral $\int g\,dx$ adalah harapan, jadi bisa ditaksir dengan rata-rata. Simpangannya $\frac\sigma{\sqrt n}$ **di dimensi berapa pun**. Aturan trapesium dengan $n$ titik di $d$ dimensi salah sekitar $n^{-2/d}$. Mulai dari $d>4$, undian menang. ¦ An integral $\int g\,dx$ is an expectation, so an average estimates it. The deviation is $\frac\sigma{\sqrt n}$ **in any dimension**. The trapezoid rule with $n$ points in $d$ dimensions errs by about $n^{-2/d}$. From $d>4$ on, drawing lots wins.
# Tantangan ¦ Challenges
{ (Satu sisi) Buktikan $P(X-\mu\ge c)\le\frac{\sigma^2}{\sigma^2+c^2}$ (Cantelli), dan simpulkan bahwa nilai tengah nggak pernah lebih dari $\sigma$ dari rata-rata. ¦ (One side) Prove $P(X-\mu\ge c)\le\frac{\sigma^2}{\sigma^2+c^2}$ (Cantelli), and conclude that the median is never more than $\sigma$ from the mean.
. Untuk $t\ge0$: $P(X-\mu\ge c)\le P\big((X-\mu+t)^2\ge(c+t)^2\big)\le\frac{\sigma^2+t^2}{(c+t)^2}$. Paling kecil di $t=\frac{\sigma^2}c$: hasilnya $\frac{\sigma^2}{\sigma^2+c^2}$ ✓. ¦ For $t\ge0$: $P(X-\mu\ge c)\le P\big((X-\mu+t)^2\ge(c+t)^2\big)\le\frac{\sigma^2+t^2}{(c+t)^2}$. Smallest at $t=\frac{\sigma^2}c$: the result is $\frac{\sigma^2}{\sigma^2+c^2}$ ✓.
. Kalau $c>\sigma$, batasnya kurang dari $\frac12$. Jadi separuh dari peluang nggak mungkin ada di atas $\mu+c$. Begitu juga di bawah $\mu-c$. $\blacksquare$ ¦ If $c>\sigma$ the bound is less than $\frac12$. So half of the probability cannot lie above $\mu+c$. The same below $\mu-c$. $\blacksquare$
}
{ (Weierstrass lewat koin) Buktikan tiap fungsi kontinu $g$ di $[0,1]$ bisa didekati merata oleh polinom, dengan $B_n(x)=\sum_kg\left(\frac kn\right)\binom nkx^k(1-x)^{n-k}$. ¦ (Weierstrass by coins) Prove that every continuous $g$ on $[0,1]$ can be approximated uniformly by polynomials, with $B_n(x)=\sum_kg\left(\frac kn\right)\binom nkx^k(1-x)^{n-k}$.
. $B_n(x)=E\left[g(M_n)\right]$ untuk $n$ lemparan koin dengan $p=x$. Karena $g$ kontinu merata, ada $\delta$ supaya $|g(u)-g(x)|<\epsilon$ kalau $|u-x|<\delta$. ¦ $B_n(x)=E\left[g(M_n)\right]$ for $n$ tosses of a coin with $p=x$. Since $g$ is uniformly continuous there is a $\delta$ with $|g(u)-g(x)|<\epsilon$ if $|u-x|<\delta$.
. $|B_n(x)-g(x)|\le\epsilon+2\max|g|\cdot P(|M_n-x|\ge\delta)\le\epsilon+\frac{2\max|g|}{4n\delta^2}$, sama untuk semua $x$. $\blacksquare$ ¦ $|B_n(x)-g(x)|\le\epsilon+2\max|g|\cdot P(|M_n-x|\ge\delta)\le\epsilon+\frac{2\max|g|}{4n\delta^2}$, the same for all $x$. $\blacksquare$
}
{ (Nilai tengah dari rata-rata) Kamu cuma tahu variansinya berhingga. Bagi $n$ sampel jadi $k$ kelompok, dan ambil **nilai tengah** dari rata-rata tiap kelompok. Tunjukkan peluang salah lebih dari $2\sigma\sqrt{k/n}$ turun eksponensial dalam $k$. ¦ (Median of means) You know only that the variance is finite. Split $n$ samples into $k$ groups and take the **median** of the group means. Show that the probability of an error above $2\sigma\sqrt{k/n}$ falls exponentially in $k$.
. Rata-rata satu kelompok ($\frac nk$ sampel) salah lebih dari itu dengan peluang $\le\frac{\sigma^2k/n}{4\sigma^2k/n}=\frac14$ (Chebyshev). ¦ One group mean ($\frac nk$ samples) errs by more with probability $\le\frac{\sigma^2k/n}{4\sigma^2k/n}=\frac14$ (Chebyshev).
. Nilai tengahnya salah cuma kalau paling sedikit separuh kelompok salah. Hoeffding dengan $\epsilon=\frac12-\frac14$: $\le e^{-2k/16}=e^{-k/8}$. Tanpa anggapan apa pun soal ekornya. $\blacksquare$ ¦ The median errs only if at least half of the groups do. Hoeffding with $\epsilon=\frac12-\frac14$: $\le e^{-2k/16}=e^{-k/8}$. With no assumption about the tails. $\blacksquare$
}
? $X\ge0$, $E[X]=2$. Apa yang pasti soal $P(X\ge10)$? ¦ $X\ge0$, $E[X]=2$. What is certain about $P(X\ge10)$?
+ Paling banyak 0.2 ¦ At most 0.2
- Tepat 0.2 ¦ Exactly 0.2
- Paling banyak 0.04 ¦ At most 0.04
- Nggak ada ¦ Nothing
^ Markov.
? Untuk separuh dari galat Monte Carlo, sampelnya dikali? ¦ To halve a Monte Carlo error, multiply the samples by?
+ 4
- 2
- $\sqrt2$
- 16
^ Galatnya $\frac\sigma{\sqrt n}$. ¦ The error is $\frac\sigma{\sqrt n}$.
? Koin adil sudah 10 kali angka. Peluang gambar di lemparan berikutnya? ¦ A fair coin has shown tails 10 times. The probability of heads next?
+ $\frac12$
- Lebih dari $\frac12$, supaya seimbang ¦ More than $\frac12$, to balance out
- Kurang dari $\frac12$ ¦ Less than $\frac12$
- $1-2^{-11}$
^ Hukum bilangan besar nggak punya ingatan. ¦ The law of large numbers has no memory.
? 600 tes tanpa gagal. Batas atas 95% untuk $p$? ¦ 600 tests without a failure. The 95% upper limit for $p$?
+ 0.005
- 0.0017
- 0
- 0.05
^ $\frac3{600}$.
? Setelah $n$ lemparan koin adil, besar yang khas dari |gambar − angka|? ¦ After $n$ tosses of a fair coin, the typical size of |heads − tails|?
+ Tumbuh seperti $\sqrt n$ ¦ It grows like $\sqrt n$
- Menuju 0 ¦ It tends to 0
- Tumbuh seperti $n$ ¦ It grows like $n$
- Tetap sekitar 1 ¦ It stays around 1
^ Dibagi $n$ barulah menuju 0. ¦ Only after division by $n$ does it tend to 0.
? $\sigma=2$, $n=100$. Batas Chebyshev untuk $P(|M_n-\mu|\ge0.5)$? ¦ $\sigma=2$, $n=100$. Chebyshev's bound on $P(|M_n-\mu|\ge0.5)$?
+ 0.16
- 0.04
- 0.4
- 0.012
^ $\frac{4}{100\cdot0.25}$.
`),
lesson('pr-pusat', 'pr-jangka', 'Teorema limit pusat ¦ The central limit theorem', 'Jumlahkan apa saja yang bebas dan nggak terlalu liar, dan bentuknya selalu lonceng yang sama. ¦ Add up anything that is independent and not too wild, and the shape is always the same bell.', String.raw`
. Hukum bilangan besar bilang rata-rata mendekat. Teorema ini bilang **bentuk** sisa kesalahannya: selalu Gauss, apa pun sebaran asalnya. Karena itu derau termal Gauss, dan galat pengukuran juga. ¦ The law of large numbers says that averages settle. This theorem gives the **shape** of what error remains: always Gaussian, whatever you started from. This is why thermal noise is Gaussian, and measurement errors too.
# Fungsi pembangkit momen ¦ Moment generating functions
= M_X(s)=E\big[e^{sX}\big]=1+sE[X]+\frac{s^2}2E[X^2]+\dots
. Turunan ke-$k$ di 0 adalah $E[X^k]$. Kalau $X,Y$ bebas, $M_{X+Y}=M_XM_Y$: konvolusi jadi perkalian, seperti di [Laplace](#/signals/lessons/laplace-dua-sisi). Dan kalau $M$ ada di sekitar 0, ia menentukan sebarannya (dipakai tanpa bukti). ¦ The $k$-th derivative at 0 is $E[X^k]$. If $X,Y$ are independent, $M_{X+Y}=M_XM_Y$: convolution becomes multiplication, as with [Laplace](#/signals/lessons/laplace-dua-sisi). And if $M$ exists around 0 it determines the distribution (used without proof).
{! Untuk $X\sim N(\mu,\sigma^2)$: $M(s)=e^{\mu s+\sigma^2s^2/2}$. ¦ For $X\sim N(\mu,\sigma^2)$: $M(s)=e^{\mu s+\sigma^2s^2/2}$.
. **Asumsi:** cukup $Z\sim N(0,1)$, karena $X=\mu+\sigma Z$ memberi $M_X(s)=e^{\mu s}M_Z(\sigma s)$. ¦ **Assumption:** $Z\sim N(0,1)$ is enough, since $X=\mu+\sigma Z$ gives $M_X(s)=e^{\mu s}M_Z(\sigma s)$.
. $\frac1{\sqrt{2\pi}}\int e^{sz-z^2/2}dz=e^{s^2/2}\cdot\frac1{\sqrt{2\pi}}\int e^{-(z-s)^2/2}dz=e^{s^2/2}$ ✓. $\blacksquare$ ¦ $\frac1{\sqrt{2\pi}}\int e^{sz-z^2/2}dz=e^{s^2/2}\cdot\frac1{\sqrt{2\pi}}\int e^{-(z-s)^2/2}dz=e^{s^2/2}$ ✓. $\blacksquare$
. **Batas berlakunya:** $M$ nggak selalu ada (Cauchy, lognormal). Versi umumnya memakai $E[e^{itX}]$, yang selalu ada. ¦ **Where it stops:** $M$ need not exist (Cauchy, lognormal). The general version uses $E[e^{itX}]$, which always exists.
}
# Teoremanya ¦ The theorem
{! $X_1,X_2,\dots$ bebas dan seragam, rata-rata $\mu$, variansi $\sigma^2$. Maka $Z_n=\frac{X_1+\dots+X_n-n\mu}{\sigma\sqrt n}$ memenuhi $P(Z_n\le z)\to\Phi(z)$. ¦ $X_1,X_2,\dots$ are independent and alike, with mean $\mu$ and variance $\sigma^2$. Then $Z_n=\frac{X_1+\dots+X_n-n\mu}{\sigma\sqrt n}$ satisfies $P(Z_n\le z)\to\Phi(z)$.
. **Asumsi:** $M$ dari $X$ ada di sekitar 0, dan fakta (tanpa bukti) bahwa $M_{Z_n}\to M_Z$ berarti sebarannya juga menuju. Bakukan: $Y_i=\frac{X_i-\mu}\sigma$. ¦ **Assumption:** the $M$ of $X$ exists around 0, and the fact (without proof) that $M_{Z_n}\to M_Z$ means the distributions converge. Standardise: $Y_i=\frac{X_i-\mu}\sigma$.
. $M_{Z_n}(s)=\left[M_Y\left(\frac s{\sqrt n}\right)\right]^n=\left[1+0+\frac{s^2}{2n}+O\left(n^{-3/2}\right)\right]^n$ ✓. ¦ $M_{Z_n}(s)=\left[M_Y\left(\frac s{\sqrt n}\right)\right]^n=\left[1+0+\frac{s^2}{2n}+O\left(n^{-3/2}\right)\right]^n$ ✓.
. $n\ln(\cdot)=\frac{s^2}2+O\left(n^{-1/2}\right)$, jadi limitnya $e^{s^2/2}$, milik Gauss baku ✓. Semua yang lain dari $X$ (momen ketiga, keempat, ...) hilang. $\blacksquare$ ¦ $n\ln(\cdot)=\frac{s^2}2+O\left(n^{-1/2}\right)$, so the limit is $e^{s^2/2}$, that of the standard Gaussian ✓. Everything else about $X$ (the third moment, the fourth, ...) is lost. $\blacksquare$
. **Batas berlakunya:** galatnya sekitar $\frac{E|Y|^3}{2\sqrt n}$ atau kurang (Berry dan Esseen), jadi teorema ini bagus di **tengah**. Di ekor yang jauh, galat relatifnya bisa sangat besar: jangan pakai untuk laju kesalahan $10^{-12}$. ¦ **Where it stops:** the error is about $\frac{E|Y|^3}{2\sqrt n}$ or less (Berry and Esseen), so the theorem is good in the **middle**. Far out in the tails the relative error can be huge: do not use it for error rates of $10^{-12}$.
}
& pr-limit Jumlah $n$ peubah eksponensial, dibakukan, dan Gauss. Kemiringannya hilang pelan, seperti $\frac2{\sqrt n}$. ¦ The sum of $n$ exponentials, standardised, and the Gaussian. The skew disappears slowly, like $\frac2{\sqrt n}$.
{= 100 lemparan koin adil. $P(\text{gambar}\ge60)$? ¦ 100 tosses of a fair coin. $P(\text{heads}\ge60)$?
. $\mu=50$, $\sigma=5$. Banyaknya bulat, jadi potong di tengah antara 59 dan 60: $P\left(Z\ge\frac{59.5-50}5\right)=P(Z\ge1.9)=0.0287$. ¦ $\mu=50$, $\sigma=5$. The count is whole, so cut midway between 59 and 60: $P\left(Z\ge\frac{59.5-50}5\right)=P(Z\ge1.9)=0.0287$.
. Yang tepat 0.0284 ✓. Tanpa koreksi setengah itu: 0.0228. ¦ The exact value is 0.0284 ✓. Without that half: 0.0228.
}
{= Sebuah program menjumlahkan $10^6$ angka, dan tiap pembulatan salah merata di $\pm\frac12$ satuan terakhir. Kesalahan totalnya? ¦ A program adds $10^6$ numbers, and each rounding errs uniformly within $\pm\frac12$ of the last unit. The total error?
. $\sigma=\sqrt{\frac{10^6}{12}}=289$ satuan, dan 95% di dalam $\pm566$. Kasus terburuknya 500000 ✓. ¦ $\sigma=\sqrt{\frac{10^6}{12}}=289$ units, and 95% lie within $\pm566$. The worst case is 500000 ✓.
. Ini andaian bebas. Pemotongan (selalu ke bawah) punya rata-rata, dan kesalahannya tumbuh seperti $n$. ¦ This assumes independence. Truncation (always down) has a mean, and its error grows like $n$.
}
# Tantangan ¦ Challenges
{ (Poisson di tengah) Hitung $\lim_{n\to\infty}e^{-n}\sum_{k=0}^n\frac{n^k}{k!}$. ¦ (Poisson in the middle) Find $\lim_{n\to\infty}e^{-n}\sum_{k=0}^n\frac{n^k}{k!}$.
. Itu $P(N\le n)$ untuk $N$ Poisson dengan rata-rata $n$, dan $N$ adalah jumlah $n$ peubah Poisson(1) yang bebas. ¦ It is $P(N\le n)$ for a Poisson $N$ of mean $n$, and $N$ is a sum of $n$ independent Poisson(1) variables.
. Dibakukan: $P(Z_n\le0)\to\Phi(0)=\frac12$. Tanpa peluang, limit ini nggak kelihatan sama sekali. $\blacksquare$ ¦ Standardised: $P(Z_n\le0)\to\Phi(0)=\frac12$. Without probability this limit is anything but obvious. $\blacksquare$
}
{ (Stirling) Pakai jumlah $n$ peubah eksponensial untuk menduga $n!\approx\sqrt{2\pi n}\left(\frac ne\right)^n$. ¦ (Stirling) Use the sum of $n$ exponentials to arrive at $n!\approx\sqrt{2\pi n}\left(\frac ne\right)^n$.
. Rapat jumlah $n+1$ eksponensial di $s=n$: $\frac{n^ne^{-n}}{n!}$ (Erlang). Menurut Gauss dengan rata-rata $n+1$ dan variansi $n+1$, di dekat puncak nilainya $\approx\frac1{\sqrt{2\pi n}}$. ¦ The density of a sum of $n+1$ exponentials at $s=n$: $\frac{n^ne^{-n}}{n!}$ (Erlang). By the Gaussian with mean $n+1$ and variance $n+1$, its value near the peak is $\approx\frac1{\sqrt{2\pi n}}$.
. Samakan: $n!\approx\sqrt{2\pi n}\,n^ne^{-n}$. Untuk $n=10$ salahnya 0.8%. (Dugaan, karena teoremanya soal luas, bukan rapat. Untuk rapat ada versi lokalnya.) $\blacksquare$ ¦ Equate: $n!\approx\sqrt{2\pi n}\,n^ne^{-n}$. For $n=10$ it is off by 0.8%. (A heuristic, since the theorem is about areas, not densities. There is a local version for those.) $\blacksquare$
}
{ (Hasil kali) Penguatan 40 tahap masing-masing acak dan bebas, dengan $E[\ln G_i]=0.05$ dan $\operatorname{Var}\ln G_i=0.01$. Bagaimana sebaran penguatan totalnya? Kenapa rata-ratanya bukan nilai yang khas? ¦ (Products) The gains of 40 stages are random and independent, with $E[\ln G_i]=0.05$ and $\operatorname{Var}\ln G_i=0.01$. What is the distribution of the total gain? Why is its mean not a typical value?
. $\ln G$ adalah jumlah, jadi mendekati $N(2,0.4)$: $G$ lognormal. Nilai tengahnya $e^2=7.39$. ¦ $\ln G$ is a sum, so close to $N(2,0.4)$: $G$ is lognormal. The median is $e^2=7.39$.
. Rata-ratanya $M_{\ln G}(1)=e^{2+0.2}=9.03$, 22% lebih besar: ekor kanannya menarik. Lebih dari separuh rangkaian (62%) ada di bawah rata-rata. $\blacksquare$ ¦ Its mean is $M_{\ln G}(1)=e^{2+0.2}=9.03$, 22% more: the right tail pulls. More than half of the circuits (62%) lie below the mean. $\blacksquare$
}
? $M_X(s)=\frac1{1-2s}$. $E[X]$?
+ 2
- 1
- $\frac12$
- 4
^ $M'(0)=2$. Eksponensial dengan rata-rata 2. ¦ $M'(0)=2$. An exponential with mean 2.
? 48 bilangan merata di $[0,1]$ dijumlahkan. Simpangan bakunya? ¦ 48 uniform numbers on $[0,1]$ are added. The standard deviation?
+ 2
- 4
- 24
- 0.29
^ $\sqrt{\frac{48}{12}}$.
? $P$ jumlah itu lebih dari 26? ¦ $P$ that this sum exceeds 26?
+ 0.159
- 0.5
- 0.0228
- 0.317
^ $\frac{26-24}2=1$, dan $P(Z>1)=0.159$. ¦ $\frac{26-24}2=1$, and $P(Z>1)=0.159$.
? Teorema limit pusat gagal untuk? ¦ The central limit theorem fails for?
+ Peubah Cauchy ¦ Cauchy variables
- Peubah diskrit ¦ Discrete variables
- Peubah yang sangat miring dengan variansi berhingga ¦ Very lopsided variables with finite variance
- Jumlah dadu ¦ Sums of dice
^ Variansinya nggak ada. ¦ They have no variance.
? $M_X(s)=e^{3s+8s^2}$. Apa sebaran $X$? ¦ $M_X(s)=e^{3s+8s^2}$. What is the distribution of $X$?
+ $N(3,16)$
- $N(3,8)$
- $N(3,4)$
- $N(8,3)$
^ $\frac{\sigma^2}2=8$.
? Kenapa memakai Gauss untuk $P(\text{gagal})=10^{-9}$ dari 50 suku itu berbahaya? ¦ Why is it dangerous to use the Gaussian for a failure probability of $10^{-9}$ from 50 terms?
+ Teoremanya cuma menjamin selisih mutlak yang kecil ¦ The theorem only guarantees a small absolute difference
- Karena 50 bukan bilangan genap yang besar ¦ Because 50 is not a large even number
- Karena $\Phi$ nggak punya rumus ¦ Because $\Phi$ has no formula
- Nggak berbahaya ¦ It is not dangerous
^ Selisih 0.001 kecil di tengah, tapi sejuta kali $10^{-9}$. ¦ A difference of 0.001 is small in the middle but a million times $10^{-9}$.
`),
lesson('pr-inferensi', 'pr-jangka', 'Inferensi ¦ Inference', 'Arah sebaliknya: dari data ke model. Dua aliran, dan kapan keduanya sepakat. ¦ The other direction: from data to the model. Two schools, and when they agree.', String.raw`
. Sejauh ini modelnya diketahui dan datanya acak. Di dunia nyata datanya yang ada, dan modelnya yang dicari. Dua cara berpikir: Bayes menganggap parameternya acak dan memperbarui kepercayaan. Cara klasik menganggapnya angka tetap, dan bertanya seberapa sering prosedurnya benar. ¦ So far the model was known and the data random. In the real world you have the data and look for the model. Two ways of thinking: Bayes treats the parameter as random and updates a belief. The classical way treats it as a fixed number and asks how often the procedure is right.
# Cara Bayes ¦ The Bayesian way
= f(\theta\mid x)\ \propto\ f(x\mid\theta)\,f(\theta)
{! (Aturan Laplace) Koin dengan $p$ yang tadinya merata di $[0,1]$ memberi $k$ gambar dari $n$. Rapat $p$ sekarang $\propto p^k(1-p)^{n-k}$, dan peluang gambar di lemparan berikutnya $\frac{k+1}{n+2}$. ¦ (Laplace's rule) A coin whose $p$ was uniform on $[0,1]$ gives $k$ heads in $n$ tosses. The density of $p$ is now $\propto p^k(1-p)^{n-k}$, and the next toss is heads with probability $\frac{k+1}{n+2}$.
. **Asumsi:** kalau $p$ diketahui, lemparannya bebas. ¦ **Assumption:** given $p$, the tosses are independent.
. Bayes: $f(p\mid\text{data})\propto\binom nkp^k(1-p)^{n-k}\cdot1$ ✓. Dari [titik merata yang diurutkan](#/math/lessons/pr-buffon): itu persis rapat yang ke-$(k+1)$ dari $n+1$ bilangan merata, dengan rata-rata $\frac{k+1}{n+2}$ ✓. ¦ Bayes: $f(p\mid\text{data})\propto\binom nkp^k(1-p)^{n-k}\cdot1$ ✓. From [sorted uniform points](#/math/lessons/pr-buffon): this is exactly the density of the $(k+1)$-th of $n+1$ uniform numbers, with mean $\frac{k+1}{n+2}$ ✓.
. Peluang gambar berikutnya $=E[P(\text{gambar}\mid p)]=E[p\mid\text{data}]$ ✓. $\blacksquare$ ¦ The probability of heads next is $E[P(\text{heads}\mid p)]=E[p\mid\text{data}]$ ✓. $\blacksquare$
. **Batas berlakunya:** Laplace menghitung peluang matahari terbit besok dengan rumus ini. Hasilnya konyol, karena "nggak tahu apa-apa selain hitungannya" bukan keadaan kita soal matahari. ¦ **Where it stops:** Laplace used it for the probability that the sun rises tomorrow. The result is absurd, because "knowing nothing but the count" is not our state of knowledge about the sun.
}
& pr-percaya Rapat kepercayaan soal $p$ kalau 70% dari $n$ lemparan memberi gambar. Makin banyak data, makin sempit, seperti $\frac1{\sqrt n}$. ¦ The density of belief about $p$ when 70% of $n$ tosses are heads. More data makes it narrower, like $\frac1{\sqrt n}$.
{! Dari rapat akhir, tebakan yang meminimalkan rata-rata kuadrat galat adalah **rata-ratanya**, dan yang meminimalkan rata-rata nilai mutlak galat adalah **nilai tengahnya**. ¦ From the final density, the guess with the least mean squared error is its **mean**, and the one with the least mean absolute error is its **median**.
. **Asumsi:** harapan yang dipakai berhingga, dan rapatnya kontinu. Semua harapan di bawah bersyarat pada data. ¦ **Assumption:** the expectations are finite and the density continuous. All expectations below are given the data.
. $E[(\theta-c)^2]=\operatorname{Var}\theta+(E[\theta]-c)^2$, paling kecil di $c=E[\theta]$ ✓. ¦ $E[(\theta-c)^2]=\operatorname{Var}\theta+(E[\theta]-c)^2$, smallest at $c=E[\theta]$ ✓.
. $\frac d{dc}E|\theta-c|=P(\theta<c)-P(\theta>c)$, nol di nilai tengah, dan naik ✓. $\blacksquare$ ¦ $\frac d{dc}E|\theta-c|=P(\theta<c)-P(\theta>c)$, zero at the median, and increasing ✓. $\blacksquare$
. **Batas berlakunya:** puncak rapatnya (MAP) meminimalkan peluang salah kalau $\theta$ **diskrit**. Untuk $\theta$ kontinu puncaknya bahkan pindah kalau kamu mengganti satuan secara nggak linear. ¦ **Where it stops:** the peak of the density (MAP) minimises the error probability if $\theta$ is **discrete**. For continuous $\theta$ the peak even moves when you change units in a nonlinear way.
}
# Cara klasik ¦ The classical way
. Kemungkinan terbesar (ML): pilih $\theta$ yang membuat data ini paling mungkin, $\hat\theta=\arg\max f(x\mid\theta)$. Sama dengan MAP kalau rapat awalnya merata. ¦ Maximum likelihood (ML): choose the $\theta$ that makes this data most likely, $\hat\theta=\arg\max f(x\mid\theta)$. It equals MAP if the prior is uniform.
{= $X_1,\dots,X_n\sim N(\mu,\sigma^2)$. Taksiran ML untuk keduanya, dan apakah rata-ratanya benar? ¦ $X_1,\dots,X_n\sim N(\mu,\sigma^2)$. The ML estimates of both, and are they right on average?
. $\ln f=-n\ln\sigma-\frac{\sum(x_i-\mu)^2}{2\sigma^2}$. Nolkan turunannya: $\hat\mu=\bar x$, $\hat\sigma^2=\frac1n\sum(x_i-\bar x)^2$. ¦ $\ln f=-n\ln\sigma-\frac{\sum(x_i-\mu)^2}{2\sigma^2}$. Set the derivatives to zero: $\hat\mu=\bar x$, $\hat\sigma^2=\frac1n\sum(x_i-\bar x)^2$.
. $\sum(x_i-\bar x)^2=\sum(x_i-\mu)^2-n(\bar x-\mu)^2$, dengan harapan $n\sigma^2-\sigma^2$. Jadi $E[\hat\sigma^2]=\frac{n-1}n\sigma^2$: terlalu kecil. Karena itu orang membagi dengan $n-1$ ✓. ¦ $\sum(x_i-\bar x)^2=\sum(x_i-\mu)^2-n(\bar x-\mu)^2$, with expectation $n\sigma^2-\sigma^2$. So $E[\hat\sigma^2]=\frac{n-1}n\sigma^2$: too small. That is why people divide by $n-1$ ✓.
}
{= 400 dari 1000 orang menjawab ya. Selang kepercayaan 95% untuk $p$? ¦ 400 of 1000 people answer yes. A 95% confidence interval for $p$?
. $\hat p\pm1.96\sqrt{\frac{\hat p(1-\hat p)}n}=0.4\pm0.030$ ([limit pusat](#/math/lessons/pr-pusat)). ¦ $\hat p\pm1.96\sqrt{\frac{\hat p(1-\hat p)}n}=0.4\pm0.030$ ([central limit](#/math/lessons/pr-pusat)).
. Yang acak **selangnya**, bukan $p$: 95% dari selang yang dibuat dengan cara ini memuat $p$. "Peluang $p$ ada di 0.37 sampai 0.43 adalah 95%" adalah kalimat Bayes, dan butuh rapat awal ✓. ¦ What is random is the **interval**, not $p$: 95% of intervals made this way contain $p$. "The probability that $p$ lies in 0.37 to 0.43 is 95%" is a Bayesian sentence and needs a prior ✓.
}
{! (Neyman dan Pearson) Memilih antara $H_0$ dan $H_1$ dengan batas pada peluang tuduhan salah $\alpha$. Aturan "pilih $H_1$ kalau $L(x)=\frac{f_1(x)}{f_0(x)}>\eta$", dengan $\eta$ supaya tuduhan salahnya tepat $\alpha$, punya peluang menemukan yang paling besar. ¦ (Neyman and Pearson) Choosing between $H_0$ and $H_1$ with a limit $\alpha$ on the false-alarm probability. The rule "choose $H_1$ if $L(x)=\frac{f_1(x)}{f_0(x)}>\eta$", with $\eta$ such that false alarms are exactly $\alpha$, has the largest detection probability.
. **Asumsi:** ada $\eta\ge0$ seperti itu. Misalkan $R$ daerah aturan ini dan $S$ daerah aturan lain dengan tuduhan salah $\le\alpha$. ¦ **Assumption:** such an $\eta\ge0$ exists. Let $R$ be the region of this rule and $S$ that of another with false alarms $\le\alpha$.
. $\int(\mathbf 1_R-\mathbf 1_S)(f_1-\eta f_0)\,dx\ge0$, karena di $R$ faktor kedua positif, dan di luar $R$ nggak positif ✓. ¦ $\int(\mathbf 1_R-\mathbf 1_S)(f_1-\eta f_0)\,dx\ge0$, because inside $R$ the second factor is positive and outside $R$ it is not ✓.
. Jadi $P_1(R)-P_1(S)\ge\eta\big(P_0(R)-P_0(S)\big)\ge0$ ✓. $\blacksquare$ ¦ So $P_1(R)-P_1(S)\ge\eta\big(P_0(R)-P_0(S)\big)\ge0$ ✓. $\blacksquare$
. Nisbah yang sama sudah muncul di [bentuk taruhan Bayes](#/math/lessons/pr-bayes). Lanjutannya, dengan sinyal dan derau, ada di [uji hipotesis](#/signals/lessons/in-uji). ¦ The same ratio appeared in the [odds form of Bayes](#/math/lessons/pr-bayes). It continues, with signals and noise, in [hypothesis testing](#/signals/lessons/in-uji).
}
# Tantangan ¦ Challenges
{ (Nomor seri) Tank musuh bernomor $1,\dots,N$. Kamu menangkap $k$ yang acak, dan nomor terbesarnya $m$. Taksir $N$ tanpa bias, dan bandingkan dengan ML. ¦ (Serial numbers) Enemy tanks are numbered $1,\dots,N$. You capture $k$ at random, and the largest number is $m$. Estimate $N$ without bias, and compare with ML.
. ML: $\frac1{\binom Nk}$ paling besar di $N$ terkecil yang mungkin, $\hat N=m$. Itu hampir selalu terlalu kecil. ¦ ML: $\frac1{\binom Nk}$ is largest at the smallest possible $N$, $\hat N=m$. That is almost always too small.
. $k$ tangkapan membagi $N-k$ nomor lain jadi $k+1$ celah yang simetris, masing-masing rata-rata $\frac{N-k}{k+1}$. Jadi $E[m]=N-\frac{N-k}{k+1}=\frac{k(N+1)}{k+1}$, dan $\hat N=m\left(1+\frac1k\right)-1$ tanpa bias. $\blacksquare$ ¦ The $k$ captures cut the other $N-k$ numbers into $k+1$ gaps that are alike, averaging $\frac{N-k}{k+1}$. So $E[m]=N-\frac{N-k}{k+1}=\frac{k(N+1)}{k+1}$, and $\hat N=m\left(1+\frac1k\right)-1$ is unbiased. $\blacksquare$
}
{ (Memilih yang terbaik) $n$ pelamar datang dalam urutan acak. Sesudah tiap wawancara kamu harus langsung menerima atau menolak. Strategi "tolak $r$ yang pertama, lalu terima yang pertama kali lebih baik dari semua sebelumnya": berapa peluang mendapat yang terbaik, dan berapa $r$ terbaik? ¦ (Choosing the best) $n$ applicants come in random order. After each interview you must accept or reject at once. The strategy "reject the first $r$, then accept the first who beats all before": what is the probability of getting the best, and what is the best $r$?
. Yang terbaik ada di tempat $i>r$ dengan peluang $\frac1n$. Kamu sampai ke dia persis kalau yang terbaik dari $i-1$ sebelumnya ada di antara $r$ yang pertama: $\frac r{i-1}$. ¦ The best is at place $i>r$ with probability $\frac1n$. You get to them exactly if the best of the $i-1$ before is among the first $r$: $\frac r{i-1}$.
. $P=\frac rn\sum_{i=r+1}^n\frac1{i-1}\approx x\ln\frac1x$ dengan $x=\frac rn$. Paling besar di $x=\frac1e$, dengan peluang $\frac1e=0.368$, berapa pun $n$. $\blacksquare$ ¦ $P=\frac rn\sum_{i=r+1}^n\frac1{i-1}\approx x\ln\frac1x$ with $x=\frac rn$. Largest at $x=\frac1e$, with probability $\frac1e=0.368$, for any $n$. $\blacksquare$
}
{ (Bias boleh) $X\sim N(\theta,\sigma^2)$. Bandingkan $\hat\theta=X$ dengan $\hat\theta=cX$. Untuk $\theta$ mana yang bias menang? ¦ (Bias allowed) $X\sim N(\theta,\sigma^2)$. Compare $\hat\theta=X$ with $\hat\theta=cX$. For which $\theta$ does the biased one win?
. Rata-rata kuadrat galat = variansi + bias²: $c^2\sigma^2+(1-c)^2\theta^2$, lawan $\sigma^2$. Untuk $0\le c<1$, menang kalau $\theta^2<\frac{1+c}{1-c}\sigma^2$. ¦ Mean squared error = variance + bias²: $c^2\sigma^2+(1-c)^2\theta^2$ against $\sigma^2$. For $0\le c<1$ it wins if $\theta^2<\frac{1+c}{1-c}\sigma^2$.
. Kalau $\theta$ punya rapat awal $N(0,\tau^2)$, $c$ terbaik adalah $\frac{\tau^2}{\tau^2+\sigma^2}$: itu tebakan Bayes. Yang disebut "regularisasi" di pembelajaran mesin adalah hal ini. $\blacksquare$ ¦ If $\theta$ has the prior $N(0,\tau^2)$, the best $c$ is $\frac{\tau^2}{\tau^2+\sigma^2}$: the Bayes estimate. "Regularisation" in machine learning is this very thing. $\blacksquare$
}
? 3 gambar dari 3 lemparan, rapat awal merata. Peluang gambar berikutnya? ¦ 3 heads in 3 tosses, uniform prior. The probability of heads next?
+ 0.8
- 1
- 0.5
- 0.75
^ $\frac{3+1}{3+2}$.
? Taksiran ML untuk $p$ di soal yang sama? ¦ The ML estimate of $p$ in the same problem?
+ 1
- 0.8
- 0.75
- 0.5
^ $p^3$ paling besar di 1. ¦ $p^3$ is largest at 1.
? $X_i$ eksponensial dengan laju $\lambda$, dan $\bar x=0.2$. Taksiran ML? ¦ The $X_i$ are exponential with rate $\lambda$, and $\bar x=0.2$. The ML estimate?
+ 5
- 0.2
- 0.04
- 1
^ $n\ln\lambda-\lambda\sum x_i$, jadi $\hat\lambda=\frac1{\bar x}$. ¦ $n\ln\lambda-\lambda\sum x_i$, so $\hat\lambda=\frac1{\bar x}$.
? Selang kepercayaan mau dibuat separuh lebarnya. Datanya? ¦ You want half the width of a confidence interval. How much data?
+ 4 kali lipat ¦ 4 times as much
- 2 kali lipat ¦ Twice as much
- 8 kali lipat ¦ 8 times as much
- Sama ¦ The same
^ Lebarnya $\propto\frac1{\sqrt n}$. ¦ The width is $\propto\frac1{\sqrt n}$.
? Arti yang benar dari "selang kepercayaan 95%"? ¦ The correct meaning of "95% confidence interval"?
+ Cara membuatnya berhasil di 95% percobaan ¦ The method succeeds in 95% of experiments
- $p$ ada di sana dengan peluang 95% ¦ $p$ is in it with probability 95%
- 95% data ada di sana ¦ 95% of the data lie in it
- Percobaan ulang memberi selang yang sama 95% kali ¦ A repeat gives the same interval 95% of the time
^ $p$ tetap, selangnya yang acak. ¦ $p$ is fixed, the interval is random.
? 5 tank tertangkap, nomor terbesarnya 60. Taksiran tanpa bias? ¦ 5 tanks captured, the largest number is 60. The unbiased estimate?
+ 71
- 60
- 72
- 65
^ $60\cdot1.2-1$.
`),
];
