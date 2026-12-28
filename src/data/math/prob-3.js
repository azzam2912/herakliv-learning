// Probability 10–14: Bernoulli and Poisson processes, Markov chains, laws of large numbers, the central limit theorem, inference.
// Notation: ../notation.js.
import { lesson } from '../notation.js';

export const PROB_LONG = [
lesson('pr-poisson', 'pr-jangka', 'Proses Bernoulli dan Poisson ¦ Bernoulli and Poisson processes', 'Bab ini menjelaskan model untuk kejadian yang datang acak sepanjang waktu, dan mengapa orang yang datang di waktu acak menunggu bus lebih lama daripada setengah jarak rata-ratanya. ¦ This chapter explains the model for events that arrive at random over time, and why someone who arrives at a random moment waits longer for the bus than half the mean interval.', String.raw`
. Paket datang di sebuah jaringan, foton datang di sebuah detektor, dan pencacah Geiger berbunyi. Semua ini adalah kejadian yang datang acak sepanjang waktu, tanpa jadwal. Satu model yang sederhana menjelaskan hampir semuanya. Di bab ini kita membangun model itu dari lemparan koin. ¦ Packets arrive in a network, photons arrive at a detector, and a Geiger counter clicks. All of these are events that arrive at random over time, without a timetable. One simple model describes nearly all of them. In this chapter we build that model from coin tosses.
# Dari koin ke waktu kontinu ¦ From coins to continuous time
: Proses Bernoulli ¦ Bernoulli process :: Waktu dibagi menjadi langkah-langkah. Di setiap langkah ada kejadian dengan peluang $p$, bebas dari langkah yang lain. ¦ Time is divided into steps. In each step an event happens with probability $p$, independently of the other steps.
. Dalam $n$ langkah banyaknya kejadian [binomial](#/math/lessons/pr-diskrit), dan jarak antara dua kejadian geometris. Tetapi foton tidak menunggu sebuah langkah. Jadi kita membuat langkahnya semakin pendek, dan $p$ semakin kecil, sehingga rata-rata banyaknya kejadian per detik tetap. ¦ In $n$ steps the number of events is [binomial](#/math/lessons/pr-diskrit), and the gap between two events is geometric. But photons do not wait for a step. So we make the steps shorter and shorter, and $p$ smaller, so that the mean number of events per second stays fixed.
{! (Limit Poisson) Kalau $n\to\infty$ dengan $np=\mu$ tetap, maka $\binom nkp^k(1-p)^{n-k}\to e^{-\mu}\frac{\mu^k}{k!}$. ¦ (The Poisson limit) If $n\to\infty$ with $np=\mu$ fixed, then $\binom nkp^k(1-p)^{n-k}\to e^{-\mu}\frac{\mu^k}{k!}$.
. **Asumsi:** $k$, banyaknya kejadian, tetap selama $n$ membesar. ¦ **Assumption:** $k$, the number of events, stays fixed while $n$ grows.
. **Langkah 1: pecah menjadi empat faktor.** Masukkan $p=\frac\mu n$: ¦ **Step 1: split into four factors.** Insert $p=\frac\mu n$:
= \frac{\mu^k}{k!}\cdot\frac{n(n-1)\cdots(n-k+1)}{n^k}\cdot\Big(1-\frac\mu n\Big)^n\cdot\Big(1-\frac\mu n\Big)^{-k}
. **Langkah 2: limit setiap faktor.** Faktor kedua adalah hasil kali $k$ pecahan yang masing-masing menuju 1. Faktor ketiga menuju [$e^{-\mu}$](#/math/lessons/ka-eksponen). Faktor keempat menuju 1, karena $k$ tetap. $\blacksquare$ ¦ **Step 2: the limit of each factor.** The second factor is a product of $k$ fractions that each tend to 1. The third tends to [$e^{-\mu}$](#/math/lessons/ka-eksponen). The fourth tends to 1, because $k$ is fixed. $\blacksquare$
. **Artinya.** Kalau ada banyak kesempatan dan masing-masing jarang berhasil, hanya rata-rata $\mu$ yang penting. ¦ **What it means.** If there are many chances and each rarely succeeds, only the mean $\mu$ matters.
. **Batas berlakunya:** galatnya paling besar $np^2$ untuk kejadian apa pun (teorema Le Cam, di sini tanpa bukti). Jadi $p$ harus kecil. $n$ yang besar saja tidak cukup. ¦ **Where it stops:** the error is at most $np^2$ for any event (Le Cam’s theorem, here without proof). So $p$ has to be small. A large $n$ alone is not enough.
}
: Sebaran Poisson ¦ Poisson distribution :: $P(N=k)=e^{-\mu}\frac{\mu^k}{k!}$ untuk $k=0,1,2,\dots$. Rata-rata dan variansinya sama-sama $\mu$. ¦ $P(N=k)=e^{-\mu}\frac{\mu^k}{k!}$ for $k=0,1,2,\dots$. Its mean and its variance are both $\mu$.
& pr-hukum Binomial dengan $np=4$ mendekati Poisson. ¦ The binomial with $np=4$ approaches the Poisson.
: Proses Poisson dengan laju $\lambda$ ¦ Poisson process of rate $\lambda$ :: Banyaknya kejadian di sebuah selang waktu sepanjang $t$ tersebar Poisson dengan $\mu=\lambda t$, dan selang yang tidak tumpang-tindih saling bebas. $\lambda$ (lambda) adalah rata-rata banyaknya kejadian per satuan waktu. ¦ The number of events in a time interval of length $t$ is Poisson with $\mu=\lambda t$, and intervals that do not overlap are independent. $\lambda$ (lambda) is the mean number of events per unit of time.
. Dari sini sebaran jarak $T$ ke kejadian berikutnya langsung didapat. $T>t$ berarti tidak ada kejadian selama $t$, jadi $P(T>t)=e^{-\lambda t}$. Itu sebaran [eksponensial](#/math/lessons/pr-rapat), yang tidak punya ingatan. ¦ From this the distribution of the gap $T$ to the next event follows at once. $T>t$ means that there is no event during $t$, so $P(T>t)=e^{-\lambda t}$. That is the [exponential](#/math/lessons/pr-rapat) distribution, which has no memory.
{= Sebuah detektor cahaya juga menghitung dalam gelap, rata-rata 3 kali per milidetik. Berapa peluang ada paling sedikit satu hitungan gelap di jendela 100 μs? Dan tepat dua? ¦ A light detector also counts in the dark, 3 times per millisecond on average. What is the probability of at least one dark count in a window of 100 μs? And of exactly two?
. **Rata-rata di jendela itu.** $\mu=\lambda t=3\cdot0.1=0.3$. ¦ **The mean in that window.** $\mu=\lambda t=3\cdot0.1=0.3$.
. **Paling sedikit satu.** $1-P(N=0)=1-e^{-0.3}=0.259$. ¦ **At least one.** $1-P(N=0)=1-e^{-0.3}=0.259$.
. **Tepat dua.** $e^{-0.3}\frac{0.3^2}2=0.0333$. ¦ **Exactly two.** $e^{-0.3}\frac{0.3^2}2=0.0333$.
}
# Memecah dan menggabung ¦ Splitting and merging
. Sebuah router mengirim setiap paket yang datang ke salah satu dari dua jalur, dengan sebuah undian. Bagaimana sebaran paket di setiap jalur? Apakah jalur yang satu memberi informasi tentang yang lain? ¦ A router sends every arriving packet to one of two links, by drawing lots. What is the distribution of the packets on each link? Does one link give information about the other?
{! Tiap kejadian dari proses Poisson berlaju $\lambda$ diberi cap "A" dengan peluang $p$, saling bebas. Maka banyaknya A dan bukan-A dalam selang $t$ adalah Poisson dengan $p\lambda t$ dan $(1-p)\lambda t$, **dan keduanya bebas**. ¦ Each event of a Poisson process of rate $\lambda$ is stamped "A" with probability $p$, independently. Then the numbers of A and non-A in time $t$ are Poisson with $p\lambda t$ and $(1-p)\lambda t$, **and independent of each other**.
. **Asumsi:** capnya tidak bergantung pada waktu dan tidak pada cap yang lain. Tulis $\mu=\lambda t$. ¦ **Assumption:** the stamps do not depend on time or on each other. Write $\mu=\lambda t$.
. **Langkah 1: peluang gabungannya.** Untuk mendapat $a$ kali A dan $b$ kali bukan-A, totalnya harus $a+b$, dan dari total itu tepat $a$ dicap A: ¦ **Step 1: the joint probability.** To get $a$ times A and $b$ times non-A, the total must be $a+b$, and of that total exactly $a$ are stamped A:
= e^{-\mu}\frac{\mu^{a+b}}{(a+b)!}\cdot\binom{a+b}ap^a(1-p)^b
. **Langkah 2: susun ulang.** $\binom{a+b}a=\frac{(a+b)!}{a!\,b!}$, jadi $(a+b)!$ hilang. Dengan $e^{-\mu}=e^{-p\mu}e^{-(1-p)\mu}$ yang tersisa menjadi ¦ **Step 2: rearrange.** $\binom{a+b}a=\frac{(a+b)!}{a!\,b!}$, so $(a+b)!$ cancels. With $e^{-\mu}=e^{-p\mu}e^{-(1-p)\mu}$ what is left becomes
= \Big[e^{-p\mu}\frac{(p\mu)^a}{a!}\Big]\Big[e^{-(1-p)\mu}\frac{((1-p)\mu)^b}{b!}\Big]
. **Langkah 3: baca.** Itu hasil kali dua peluang Poisson, dan hasil kali berarti saling bebas. $\blacksquare$ ¦ **Step 3: read it.** This is a product of two Poisson probabilities, and a product means independence. $\blacksquare$
. **Batas berlakunya:** kalau totalnya **pasti** $n$, A dan bukan-A malah saling menentukan: $b=n-a$. Karena totalnya acak, hubungan itu hilang. ¦ **Where it stops:** if the total is **certain** to be $n$, A and non-A determine each other: $b=n-a$. Because the total is random, that relation disappears.
}
. Sebaliknya juga benar. Kalau dua proses Poisson yang saling bebas, dengan laju $\lambda_1$ dan $\lambda_2$, digabungkan, hasilnya sebuah proses Poisson dengan laju $\lambda_1+\lambda_2$. Setiap kejadian berasal dari proses pertama dengan peluang $\frac{\lambda_1}{\lambda_1+\lambda_2}$. ¦ The converse is true as well. If two independent Poisson processes of rates $\lambda_1$ and $\lambda_2$ are merged, the result is a Poisson process of rate $\lambda_1+\lambda_2$. Every event came from the first process with probability $\frac{\lambda_1}{\lambda_1+\lambda_2}$.
# Kenapa busnya selalu lama ¦ Why the bus always takes so long
. Bus datang rata-rata setiap 10 menit. Banyak orang menduga bahwa mereka menunggu rata-rata 5 menit. Pengalaman mereka lain, dan pengalaman itu benar. ¦ Buses come every 10 minutes on average. Many people expect to wait 5 minutes on average. Their experience is different, and that experience is right.
{! (Paradoks pemeriksaan) Bus datang dengan jarak acak $T_1,T_2,\dots$, saling bebas dan dengan sebaran yang sama. Kamu datang di waktu acak. Rata-rata tunggumu $\frac{E[T^2]}{2E[T]}=\frac{E[T]}2\left(1+\frac{\operatorname{Var}T}{E[T]^2}\right)$. ¦ (The inspection paradox) Buses come at random intervals $T_1,T_2,\dots$, independent and with the same distribution. You arrive at a random time. Your mean wait is $\frac{E[T^2]}{2E[T]}=\frac{E[T]}2\left(1+\frac{\operatorname{Var}T}{E[T]^2}\right)$.
. **Asumsi:** kedatanganmu merata di sebuah rentang waktu yang sangat panjang, dan $E[T^2]$ berhingga. ¦ **Assumption:** you arrive uniformly over a very long stretch of time, and $E[T^2]$ is finite.
. **Langkah 1: gambar tunggunya.** Di dalam selang sepanjang $T_i$ lama tunggu turun lurus dari $T_i$, tepat sesudah sebuah bus, ke 0. Luas segitiga itu $\frac{T_i^2}2$. ¦ **Step 1: draw the wait.** Within an interval of length $T_i$ the wait falls in a straight line from $T_i$, just after a bus, to 0. The area of that triangle is $\frac{T_i^2}2$.
. **Langkah 2: rata-ratakan terhadap waktu.** Bagi semua luas dengan seluruh waktu: $\frac{\sum T_i^2/2}{\sum T_i}$. Menurut [hukum bilangan besar](#/math/lessons/pr-besar) ini menuju $\frac{E[T^2]}{2E[T]}$. ¦ **Step 2: average over time.** Divide all the area by all the time: $\frac{\sum T_i^2/2}{\sum T_i}$. By the [law of large numbers](#/math/lessons/pr-besar) this tends to $\frac{E[T^2]}{2E[T]}$.
. **Langkah 3: bentuk kedua.** Masukkan $E[T^2]=\operatorname{Var}T+E[T]^2$. $\blacksquare$ ¦ **Step 3: the second form.** Insert $E[T^2]=\operatorname{Var}T+E[T]^2$. $\blacksquare$
. **Artinya.** Kamu lebih sering datang di selang yang **panjang**, karena selang itu mengisi lebih banyak waktu. Dengan alasan yang sama rata-rata ukuran kelas menurut mahasiswa lebih besar daripada menurut dosen. ¦ **What it means.** You arrive in **long** intervals more often, because they fill more of the time. For the same reason the mean class size is larger according to the students than according to the teachers.
. **Batas berlakunya:** kalau kamu tahu jadwalnya dan datang sesuai jadwal itu, kedatanganmu tidak lagi acak. ¦ **Where it stops:** if you know the timetable and arrive accordingly, your arrival is no longer random.
}
{= Bus datang rata-rata setiap 10 menit. Berapa tunggu rata-ratanya kalau busnya tepat waktu, kalau busnya sebuah proses Poisson, dan kalau separuh selangnya 2 menit dan separuhnya 18 menit? ¦ Buses come every 10 minutes on average. What is the mean wait if they are on time, if they form a Poisson process, and if half the intervals are 2 minutes and half are 18 minutes?
. **Tepat waktu.** $\operatorname{Var}T=0$, jadi 5 menit. ¦ **On time.** $\operatorname{Var}T=0$, so 5 minutes.
. **Poisson.** Jaraknya eksponensial, dengan $\operatorname{Var}T=10^2=100$. Jadi $5\cdot(1+1)=10$ menit, sama panjang dengan jarak rata-ratanya. Itu cocok dengan sifat tanpa ingatan. ¦ **Poisson.** The gaps are exponential, with $\operatorname{Var}T=10^2=100$. So $5\cdot(1+1)=10$ minutes, as long as the mean interval. That agrees with the lack of memory.
. **Bergerombol.** $E[T^2]=\frac{4+324}2=164$, jadi $\frac{164}{20}=8.2$ menit. ¦ **Bunched.** $E[T^2]=\frac{4+324}2=164$, so $\frac{164}{20}=8.2$ minutes.
}
# Ringkasan ¦ Summary
| Lambang atau rumus ¦ Symbol or formula | Artinya ¦ Meaning |
| $\lambda$ | Laju: rata-rata banyaknya kejadian per satuan waktu ¦ Rate: mean number of events per unit of time |
| $e^{-\lambda t}\frac{(\lambda t)^k}{k!}$ | Peluang tepat $k$ kejadian selama $t$ ¦ Probability of exactly $k$ events during $t$ |
| $e^{-\lambda t}$ | Peluang tidak ada kejadian selama $t$ ¦ Probability of no event during $t$ |
| $p\lambda$ dan $(1-p)\lambda$ ¦ $p\lambda$ and $(1-p)\lambda$ | Laju dua proses hasil pemecahan, saling bebas ¦ Rates of the two split processes, independent |
| $\frac{E[T^2]}{2E[T]}$ | Tunggu rata-rata kalau datang di waktu acak ¦ Mean wait when arriving at a random time |
# Tantangan ¦ Challenges
{ **Di mana kejadiannya?** Diketahui bahwa ada tepat $n$ kejadian dari sebuah proses Poisson di $[0,t]$. Buktikan bahwa letaknya tersebar seperti $n$ titik yang saling bebas dan merata di $[0,t]$, kalau urutannya tidak dilihat. ¦ **Where are the events?** It is known that exactly $n$ events of a Poisson process fell in $[0,t]$. Prove that their places are distributed like $n$ independent uniform points in $[0,t]$, if the order is ignored.
. **Peluang gabungannya.** Peluang ada satu kejadian di setiap petak kecil $dt_1,\dots,dt_n$ dan tidak ada di tempat lain adalah $\lambda^n\,dt_1\cdots dt_n\,e^{-\lambda t}$. ¦ **The joint probability.** The probability of one event in each small patch $dt_1,\dots,dt_n$ and none elsewhere is $\lambda^n\,dt_1\cdots dt_n\,e^{-\lambda t}$.
. **Bagi dengan peluang syaratnya.** Peluang ada tepat $n$ kejadian adalah $e^{-\lambda t}\frac{(\lambda t)^n}{n!}$. Hasil baginya $\frac{n!}{t^n}dt_1\cdots dt_n$. ¦ **Divide by the probability of the condition.** The probability of exactly $n$ events is $e^{-\lambda t}\frac{(\lambda t)^n}{n!}$. The quotient is $\frac{n!}{t^n}dt_1\cdots dt_n$.
. **Kenali hasilnya.** Itu tepat rapat dari $n$ titik merata yang sudah diurutkan. $\lambda$ sudah hilang. $\blacksquare$ ¦ **Recognise the result.** That is exactly the density of $n$ uniform points that have been sorted. $\lambda$ has disappeared. $\blacksquare$
}
{ **Waktu mati sebuah detektor.** Sesudah setiap klik yang tercatat sebuah detektor buta selama $\tau$. Foton datang sebagai proses Poisson dengan laju $\lambda$. Berapa laju klik yang tercatat, dan bagaimana laju yang sebenarnya dihitung kembali darinya? ¦ **The dead time of a detector.** After every recorded click a detector is blind for a time $\tau$. Photons arrive as a Poisson process of rate $\lambda$. What rate is recorded, and how is the true rate computed back from it?
. **Satu daur.** Detektornya buta selama $\tau$, dan sesudah itu menunggu foton berikutnya. Karena prosesnya tidak punya ingatan, tunggu itu rata-rata $\frac1\lambda$. ¦ **One cycle.** The detector is blind for $\tau$, and then waits for the next photon. As the process has no memory, that wait is $\frac1\lambda$ on average.
. **Laju yang tercatat.** Satu klik per daur memberi $m=\frac1{\tau+1/\lambda}=\frac\lambda{1+\lambda\tau}$. ¦ **The recorded rate.** One click per cycle gives $m=\frac1{\tau+1/\lambda}=\frac\lambda{1+\lambda\tau}$.
. **Dibalik.** $\lambda=\frac m{1-m\tau}$. Laju yang tercatat tidak pernah melewati $\frac1\tau$, seterang apa pun cahayanya. $\blacksquare$ ¦ **Inverted.** $\lambda=\frac m{1-m\tau}$. The recorded rate never exceeds $\frac1\tau$, however bright the light. $\blacksquare$
}
{ **Siapa yang lebih dulu?** Dua proses Poisson yang saling bebas punya laju $\lambda_1$ dan $\lambda_2$. Berapa peluang bahwa proses 1 mencapai 3 kejadian sebelum proses 2 mencapai 3 kejadian? Hitung untuk $\lambda_1=2\lambda_2$. ¦ **Who is first?** Two independent Poisson processes have rates $\lambda_1$ and $\lambda_2$. What is the probability that process 1 reaches 3 events before process 2 reaches 3 events? Compute it for $\lambda_1=2\lambda_2$.
. **Gabungkan keduanya.** Setiap kejadian milik proses 1 dengan peluang $q=\frac{\lambda_1}{\lambda_1+\lambda_2}$, saling bebas. Jadi waktunya tidak lagi penting. ¦ **Merge the two.** Every event belongs to process 1 with probability $q=\frac{\lambda_1}{\lambda_1+\lambda_2}$, independently. So time no longer matters.
. **Lihat 5 kejadian pertama.** Sesudah 5 kejadian tepat satu proses sudah punya paling sedikit 3. Proses 1 menang tepat kalau paling sedikit 3 dari 5 itu miliknya. ¦ **Look at the first 5 events.** After 5 events exactly one process has at least 3. Process 1 wins exactly if at least 3 of those 5 are its own.
. **Hitung dengan $q=\frac23$.** $\frac{10\cdot8+5\cdot16+32}{243}=\frac{192}{243}=0.790$. $\blacksquare$ ¦ **Compute with $q=\frac23$.** $\frac{10\cdot8+5\cdot16+32}{243}=\frac{192}{243}=0.790$. $\blacksquare$
}
? Banyaknya kejadian tersebar Poisson dengan rata-rata 9. Berapa simpangan bakunya? ¦ A number of events is Poisson with mean 9. What is its standard deviation?
+ 3
- 9
- 81
- 4.5
^ Variansinya sama dengan rata-ratanya, dan $\sqrt9=3$. ¦ Its variance equals its mean, and $\sqrt9=3$.
? Paket datang sebagai proses Poisson, rata-rata 5 per detik. Berapa peluang bahwa tidak ada satu pun dalam 0.4 detik? ¦ Packets arrive as a Poisson process, 5 per second on average. What is the probability that none arrives in 0.4 seconds?
+ 0.135
- 0.670
- 0.0067
- 0.6
^ $\mu=5\cdot0.4=2$, dan $e^{-2}=0.135$. ¦ $\mu=5\cdot0.4=2$, and $e^{-2}=0.135$.
? Dari 1000 chip masing-masing cacat dengan peluang 0.002, saling bebas. Kira-kira berapa peluang bahwa tepat 2 cacat? ¦ Each of 1000 chips is defective with probability 0.002, independently. Roughly what is the probability that exactly 2 are defective?
+ 0.271
- 0.002
- 0.135
- 0.5
^ $\mu=2$, jadi peluangnya $e^{-2}\frac{2^2}2$. ¦ $\mu=2$, so the probability is $e^{-2}\frac{2^2}2$.
? Kejadian Poisson dengan laju 6 per jam disaring secara acak, dan masing-masing lolos dengan peluang $\frac13$. Apa yang benar tentang banyaknya yang lolos dan yang tidak lolos? ¦ Poisson events at a rate of 6 per hour are filtered at random, and each passes with probability $\frac13$. What is true of the numbers that pass and that do not pass?
+ Keduanya saling bebas, dengan laju 2 dan 4 ¦ They are independent, with rates 2 and 4
- Keduanya bergantung, karena jumlahnya 6 ¦ They are dependent, since they add up to 6
- Keduanya saling bebas, dengan laju 3 dan 3 ¦ They are independent, with rates 3 and 3
- Yang lolos tidak lagi Poisson ¦ Those that pass are no longer Poisson
^ Ini teorema pemecahan. Rata-rata jumlahnya 6, tetapi jumlah itu sendiri acak. ¦ This is the splitting theorem. Their sum is 6 on average, but that sum is itself random.
? Jarak antara dua bus $T$ punya $E[T]=12$ menit dan $\sigma=6$ menit. Berapa menit rata-rata tunggumu, kalau kamu datang di waktu acak? ¦ The interval $T$ between two buses has $E[T]=12$ minutes and $\sigma=6$ minutes. How many minutes do you wait on average, if you arrive at a random time?
+ 7.5
- 6
- 12
- 9
^ $\frac{E[T^2]}{2E[T]}=\frac{144+36}{24}$.
? Di sebuah proses Poisson dengan laju yang diketahui sudah 20 menit tidak ada kejadian. Apa yang benar sekarang? ¦ In a Poisson process of known rate nothing has happened for 20 minutes. What is true now?
+ Keadaannya sama seperti kalau prosesnya baru dimulai ¦ The situation is as if the process had just started
- Kejadian berikutnya lebih mungkin segera datang ¦ The next event is more likely to come soon
- Kejadian berikutnya akan datang lebih lama lagi ¦ The next event will take longer
- Lajunya pasti turun ¦ The rate must have dropped
^ Prosesnya tidak punya ingatan. Tetapi kalau lajunya tidak kamu ketahui, tunggu yang lama itu adalah bukti untuk laju yang kecil. ¦ The process has no memory. But if you do not know the rate, the long wait is evidence for a small one.
`),
lesson('pr-markov', 'pr-jangka', 'Rantai Markov ¦ Markov chains', 'Bab ini menjelaskan proses yang masa depannya hanya bergantung pada keadaan sekarang, dan membuktikan bahwa sesudah cukup lama proses itu lupa dari mana ia mulai. ¦ This chapter explains processes whose future depends only on the present state, and proves that after long enough such a process forgets where it started.', String.raw`
. Di permainan ular tangga hanya kotak tempatmu berdiri sekarang yang menentukan ke mana lemparan berikutnya membawamu. Bagaimana kamu sampai di kotak itu tidak penting. Panjang sebuah antrean, keadaan sebuah kanal radio, dan halaman web yang diklik orang bekerja dengan cara yang serupa. ¦ In a game of snakes and ladders only the square where you stand now determines where the next throw takes you. How you got to that square does not matter. The length of a queue, the state of a radio channel, and the web pages people click behave in a similar way.
# Matriks langkah ¦ The step matrix
: Rantai Markov ¦ Markov chain :: Barisan keadaan $X_0,X_1,X_2,\dots$ yang langkah berikutnya hanya bergantung pada keadaan sekarang, bukan pada keadaan-keadaan sebelumnya. ¦ A sequence of states $X_0,X_1,X_2,\dots$ whose next step depends only on the present state, not on the earlier states.
: Matriks langkah $P$ ¦ Step matrix $P$ :: Isi $p_{ij}=P(X_{n+1}=j\mid X_n=i)$ adalah peluang untuk pindah dari $i$ ke $j$. Setiap baris berjumlah 1. ¦ The entry $p_{ij}=P(X_{n+1}=j\mid X_n=i)$ is the probability of moving from $i$ to $j$. Every row adds up to 1.
. Tulis peluang semua keadaan di langkah $n$ sebagai sebuah vektor **baris** $\pi_n$. Menurut hukum peluang total, peluang keadaan $j$ di langkah berikutnya adalah $\sum_i\pi_n(i)\,p_{ij}$. Itu tepat perkalian $\pi_{n+1}=\pi_nP$, jadi $\pi_n=\pi_0P^n$. Di [aljabar linear](#/math/lessons/la-markov) hal yang sama ditulis dengan kolom. ¦ Write the probabilities of all states at step $n$ as a **row** vector $\pi_n$. By the law of total probability the probability of state $j$ at the next step is $\sum_i\pi_n(i)\,p_{ij}$. That is exactly the product $\pi_{n+1}=\pi_nP$, so $\pi_n=\pi_0P^n$. In [linear algebra](#/math/lessons/la-markov) the same thing is written with columns.
: Keadaan tunak ¦ Steady state :: Vektor peluang $\pi$ dengan $\pi P=\pi$. Kalau rantainya mulai dengan peluang ini, peluangnya tidak lagi berubah. ¦ A probability vector $\pi$ with $\pi P=\pi$. If the chain starts with these probabilities, they no longer change.
@ pr-keadaan Rantai dua keadaan: kanal yang bergantian bagus dan buruk. ¦ A two-state chain: a channel that alternates between good and bad.
{= Sebuah kanal radio yang bagus menjadi buruk dengan peluang $a=0.1$ per langkah, dan yang buruk menjadi bagus dengan peluang $b=0.3$. Berapa bagian dari waktu kanal itu bagus? ¦ A good radio channel turns bad with probability $a=0.1$ per step, and a bad one turns good with probability $b=0.3$. What share of the time is the channel good?
. **Keadaan tunaknya.** Di keadaan tunak yang keluar dari "bagus" sama banyak dengan yang masuk: $0.1\,\pi_1=0.3\,\pi_2$, dengan $\pi_1$ peluang bagus dan $\pi_2$ peluang buruk. Karena jumlahnya 1, didapat $\pi_1=\frac{0.3}{0.4}=0.75$. ¦ **The steady state.** In the steady state as much leaves "good" as enters it: $0.1\,\pi_1=0.3\,\pi_2$, with $\pi_1$ the probability of good and $\pi_2$ that of bad. As their sum is 1, we get $\pi_1=\frac{0.3}{0.4}=0.75$.
. **Jalan ke sana.** Kalau kanalnya mulai bagus, $P(\text{bagus di langkah }n)=0.75+0.25\cdot0.6^n$. Selisihnya mengecil dengan faktor $1-a-b=0.6$ di setiap langkah. ¦ **The way there.** If the channel starts good, $P(\text{good at step }n)=0.75+0.25\cdot0.6^n$. The difference shrinks by the factor $1-a-b=0.6$ at every step.
}
& pr-rantai Peluang kanal bagus, mulai dari bagus dan mulai dari buruk. Keduanya menuju garis yang sama. ¦ The probability of a good channel, starting from good and starting from bad. Both tend to the same line.
# Kenapa ia lupa ¦ Why it forgets
. Di contoh itu keadaan awalnya tidak lagi terlihat sesudah beberapa langkah. Kapan hal itu berlaku untuk rantai yang lain? ¦ In that example the starting state can no longer be seen after some steps. When is this true of other chains?
{! (Kekonvergenan) Kalau untuk suatu $m$ semua isi $P^m$ positif, ada tepat satu $\pi$ dengan $\pi P=\pi$, dan $\pi_0P^n\to\pi$ dari awal mana pun, dengan kecepatan eksponensial. ¦ (Convergence) If for some $m$ all entries of $P^m$ are positive, there is exactly one $\pi$ with $\pi P=\pi$, and $\pi_0P^n\to\pi$ from any start, exponentially fast.
. **Asumsi:** banyaknya keadaan berhingga, sebut $N$. Cukup kalau kita membuktikannya untuk $m=1$, dengan $P^m$ sebagai satu langkah. Sebut $\delta>0$ isi terkecil dari $P$. ¦ **Assumption:** the number of states is finite, call it $N$. It is enough to prove it for $m=1$, with $P^m$ as one step. Call $\delta>0$ the smallest entry of $P$.
. **Langkah 1: pisahkan sebuah undian yang buta.** Tulis $P=N\delta\,R+(1-N\delta)\,Q$. Semua isi $R$ sama dengan $\frac1N$, dan $Q$ juga sebuah matriks langkah, karena isi $P$ paling kecil $\delta$. Artinya: di setiap langkah, dengan peluang $N\delta$ keadaan barunya diundi **tanpa melihat** yang lama. (Kalau $N\delta=1$, rantainya lupa sesudah satu langkah.) ¦ **Step 1: split off a blind draw.** Write $P=N\delta\,R+(1-N\delta)\,Q$. All entries of $R$ are $\frac1N$, and $Q$ is again a step matrix, because the entries of $P$ are at least $\delta$. In words: at every step, with probability $N\delta$ the new state is drawn **without looking** at the old one. (If $N\delta=1$, the chain forgets after one step.)
. **Langkah 2: jarak dua awal menyusut.** Ambil dua vektor peluang awal, $u$ dan $v$, dan ukur jaraknya dengan $\lVert u-v\rVert_1$, jumlah nilai mutlak selisihnya. $uR=vR$, karena $u$ dan $v$ sama-sama berjumlah 1. Jadi ¦ **Step 2: the distance between two starts shrinks.** Take two starting probability vectors, $u$ and $v$, and measure their distance by $\lVert u-v\rVert_1$, the sum of the absolute differences. $uR=vR$, because $u$ and $v$ both add up to 1. So
= \lVert uP-vP\rVert_1=(1-N\delta)\lVert uQ-vQ\rVert_1\le(1-N\delta)\lVert u-v\rVert_1
. **Langkah 3: limitnya ada.** Bandingkan awal $\pi_0$ dengan awal $\pi_0P^k$. Menurut langkah 2 jaraknya sesudah $n$ langkah menuju 0 untuk setiap $k$ sekaligus. Jadi $\pi_0P^n$ adalah barisan Cauchy, yaitu barisan yang anggotanya saling mendekat, dan barisan seperti itu punya limit. ¦ **Step 3: the limit exists.** Compare the start $\pi_0$ with the start $\pi_0P^k$. By step 2 their distance after $n$ steps tends to 0 for all $k$ at once. So $\pi_0P^n$ is a Cauchy sequence, one whose members come close to each other, and such a sequence has a limit.
. **Langkah 4: limitnya tunggal.** Limit itu memenuhi $\pi P=\pi$. Dua keadaan tunak yang berbeda mustahil, karena jaraknya harus menyusut dan sekaligus tetap. $\blacksquare$ ¦ **Step 4: the limit is unique.** That limit satisfies $\pi P=\pi$. Two different steady states are impossible, because their distance would have to shrink and stay the same at once. $\blacksquare$
. **Batas berlakunya:** rantai yang pasti bolak-balik, $A\to B\to A$, punya keadaan tunak $(\frac12,\frac12)$ tetapi tidak pernah mendekatinya. Rantai seperti itu disebut berperiode. Rantai yang bisa terjebak di dua tempat punya lebih dari satu $\pi$. ¦ **Where it stops:** a chain that alternates for certain, $A\to B\to A$, has the steady state $(\frac12,\frac12)$ but never approaches it. Such a chain is called periodic. A chain that can get stuck in two places has more than one $\pi$.
}
{! (Waktu kembali) Di rantai seperti itu, rata-rata banyaknya langkah untuk kembali ke keadaan $i$ adalah $\frac1{\pi_i}$. ¦ (Return time) In such a chain the mean number of steps to return to state $i$ is $\frac1{\pi_i}$.
. **Asumsi:** rantainya memenuhi teorema di atas, dan waktu kembalinya punya rata-rata $m_i$ yang berhingga. ¦ **Assumption:** the chain satisfies the theorem above, and the return time has a finite mean $m_i$.
. **Langkah 1: hitung bagian waktu dari kunjungannya.** Setiap kali rantainya ada di $i$, ia seperti mulai lagi. Jadi waktu-waktu kembali saling bebas dan sebarannya sama. Sesudah $k$ kunjungan kira-kira $km_i$ langkah sudah lewat ([hukum bilangan besar](#/math/lessons/pr-besar)), jadi bagian waktu di $i$ adalah $\frac1{m_i}$. ¦ **Step 1: the share of time from the visits.** Every time the chain is at $i$ it is as if it starts again. So the return times are independent and have the same distribution. After $k$ visits about $km_i$ steps have passed ([law of large numbers](#/math/lessons/pr-besar)), so the share of time at $i$ is $\frac1{m_i}$.
. **Langkah 2: hitung bagian yang sama dari peluangnya.** Harapan bagian waktu itu $\frac1n\sum_{t\le n}P(X_t=i)$, dan ini menuju $\pi_i$. Jadi $\frac1{m_i}=\pi_i$. $\blacksquare$ ¦ **Step 2: the same share from the probabilities.** The expected share of time is $\frac1n\sum_{t\le n}P(X_t=i)$, and this tends to $\pi_i$. So $\frac1{m_i}=\pi_i$. $\blacksquare$
. **Batas berlakunya:** ini sebuah rata-rata. Satu waktu kembali bisa jauh lebih pendek atau lebih panjang. ¦ **Where it stops:** this is a mean. A single return time can be much shorter or longer.
}
# Berakhir di mana? ¦ Where does it end?
. Ada rantai yang berhenti di sebuah keadaan akhir, misalnya permainan yang selesai. Lalu pertanyaannya: di keadaan akhir yang mana? Alat yang berguna adalah **analisis langkah pertama**: kita melihat apa yang bisa terjadi di satu langkah, dan sesudah itu masalahnya mulai lagi dari tempat yang baru. ¦ Some chains stop in a final state, such as a game that ends. Then the question is: in which final state? A useful tool is **first-step analysis**: we look at what can happen in one step, and after that the problem starts again from the new place.
{= (Kebangkrutan penjudi) Kamu punya $i$ keping, dan bermain sampai punya $N$ keping atau 0. Setiap permainan memberi 1 keping dengan peluang $p$, dan mengambil 1 keping dengan peluang $q=1-p$. Berapa peluang bahwa kamu sampai ke $N$? ¦ (Gambler's ruin) You hold $i$ chips, and play until you have $N$ chips or 0. Every game gives 1 chip with probability $p$, and takes 1 chip with probability $q=1-p$. What is the probability that you reach $N$?
. **Langkah pertama.** Sebut peluang itu $h_i$. Sesudah satu permainan kamu punya $i+1$ atau $i-1$ keping, jadi $h_i=ph_{i+1}+qh_{i-1}$, dengan $h_0=0$ dan $h_N=1$. ¦ **The first step.** Call that probability $h_i$. After one game you have $i+1$ or $i-1$ chips, so $h_i=ph_{i+1}+qh_{i-1}$, with $h_0=0$ and $h_N=1$.
. **Selesaikan.** Tulis $h_i=ph_i+qh_i$ dan susun ulang: $h_{i+1}-h_i=\frac qp(h_i-h_{i-1})$. Selisih-selisihnya membentuk deret geometri, jadi $h_i=\frac{1-(q/p)^i}{1-(q/p)^N}$. Untuk $p=\frac12$ semua selisihnya sama, dan $h_i=\frac iN$. ¦ **Solve.** Write $h_i=ph_i+qh_i$ and rearrange: $h_{i+1}-h_i=\frac qp(h_i-h_{i-1})$. The differences form a geometric series, so $h_i=\frac{1-(q/p)^i}{1-(q/p)^N}$. For $p=\frac12$ all differences are equal, and $h_i=\frac iN$.
. **Roulette.** Taruhan pada warna merah menang dengan $p=\frac{18}{38}$. Dari 50 ke 100 keping peluangnya $\frac1{1+(q/p)^{50}}=0.0051$. Permainan yang hampir adil menjadi 1 lawan 194. ¦ **Roulette.** A bet on red wins with $p=\frac{18}{38}$. From 50 to 100 chips the probability is $\frac1{1+(q/p)^{50}}=0.0051$. A game that is almost fair becomes 1 to 194.
. **Artinya.** Satu taruhan besar dengan semua 50 keping menang dengan peluang 0.474. Kalau peluangnya sedikit melawanmu, bermain lama yang membuatmu kalah. ¦ **What it means.** One big bet with all 50 chips wins with probability 0.474. If the odds are slightly against you, it is playing for long that makes you lose.
}
# Ringkasan ¦ Summary
| Lambang atau rumus ¦ Symbol or formula | Artinya ¦ Meaning |
| $p_{ij}$ | Peluang pindah dari $i$ ke $j$ dalam satu langkah ¦ Probability of moving from $i$ to $j$ in one step |
| $\pi_n=\pi_0P^n$ | Peluang semua keadaan sesudah $n$ langkah ¦ Probabilities of all states after $n$ steps |
| $\pi P=\pi$ | Keadaan tunak ¦ Steady state |
| $\frac1{\pi_i}$ | Rata-rata langkah untuk kembali ke $i$ ¦ Mean number of steps to return to $i$ |
| $\frac{1-(q/p)^i}{1-(q/p)^N}$ | Peluang mencapai $N$ sebelum 0, mulai dari $i$ ¦ Probability of reaching $N$ before 0, starting from $i$ |
# Tantangan ¦ Challenges
{ **Kuda catur.** Seekor kuda berdiri di pojok papan catur $8\times8$ yang kosong. Ia bergerak acak, dan setiap langkah yang sah sama mungkin. Rata-rata berapa langkah sampai ia kembali ke pojok itu? ¦ **A knight.** A knight stands in the corner of an empty $8\times8$ chessboard. It moves at random, and every legal move is equally likely. How many moves on average until it returns to that corner?
. **Tebak keadaan tunaknya.** Sebut $d_i$ banyaknya langkah yang sah dari kotak $i$, dan coba $\pi_i=\frac{d_i}{\sum d}$. Untuk setiap pasangan kotak yang terhubung $\pi_ip_{ij}=\frac1{\sum d}=\pi_jp_{ji}$. Jumlahkan terhadap $i$, dan didapat $\pi P=\pi$. ¦ **Guess the steady state.** Call $d_i$ the number of legal moves from square $i$, and try $\pi_i=\frac{d_i}{\sum d}$. For every connected pair of squares $\pi_ip_{ij}=\frac1{\sum d}=\pi_jp_{ji}$. Sum over $i$, and $\pi P=\pi$ follows.
. **Hitung.** Papan ini punya $\sum d=336$: ada $4\cdot7\cdot6=168$ pasangan kotak, masing-masing dihitung dari dua arah. Sebuah pojok punya $d=2$. Jawabannya $\frac{336}2=168$ langkah. ¦ **Compute.** This board has $\sum d=336$: there are $4\cdot7\cdot6=168$ pairs of squares, each counted from both sides. A corner has $d=2$. The answer is $\frac{336}2=168$ moves.
. **Periksa syaratnya.** Seekor kuda selalu berganti warna kotak, jadi rantainya berperiode 2. Bukti waktu kembali masih berlaku, karena yang dipakai hanya **rata-rata** bagian waktunya. $\blacksquare$ ¦ **Check the conditions.** A knight always changes the colour of its square, so the chain has period 2. The proof of the return time still holds, because it uses only the **average** share of time. $\blacksquare$
}
{ **Menunggu sebuah pola.** Sebuah koin yang adil dilempar terus, dengan hasil G (gambar) atau A (angka). Rata-rata berapa lemparan sampai pola GAG muncul? Susun rantai Markovnya. ¦ **Waiting for a pattern.** A fair coin is tossed again and again, giving H (heads) or T (tails). How many tosses on average until the pattern HTH appears? Build the Markov chain.
. **Keadaannya.** Keadaan mencatat seberapa panjang awal pola yang sudah cocok: 0, G, atau GA. Sebut $e_0,e_1,e_2$ rata-rata lemparan yang masih dibutuhkan dari masing-masing. ¦ **The states.** The state records how much of the start of the pattern already fits: 0, H, or HT. Call $e_0,e_1,e_2$ the mean number of tosses still needed from each.
. **Langkah pertama dari setiap keadaan.** $e_0=1+\frac{e_1+e_0}2$. $e_1=1+\frac{e_1+e_2}2$, karena G yang baru tetap sebuah awal yang baik. $e_2=1+\frac{0+e_0}2$, karena A yang kedua merusak semuanya. ¦ **The first step from each state.** $e_0=1+\frac{e_1+e_0}2$. $e_1=1+\frac{e_1+e_2}2$, because another H is still a good start. $e_2=1+\frac{0+e_0}2$, because a second T spoils everything.
. **Selesaikan.** $e_0=2+e_1$ dan $e_1=2+e_2$, jadi $e_0=5+\frac{e_0}2$ dan $e_0=10$. Pola GGA, yang awalnya tidak sama dengan akhirnya, hanya butuh 8. $\blacksquare$ ¦ **Solve.** $e_0=2+e_1$ and $e_1=2+e_2$, so $e_0=5+\frac{e_0}2$ and $e_0=10$. The pattern HHT, whose start does not equal its end, takes only 8. $\blacksquare$
}
{ **Mengacak kartu.** Di setiap langkah kartu teratas dari sebuah tumpukan berisi $n$ kartu diambil, dan disisipkan di salah satu dari $n$ tempat, secara acak. Buktikan bahwa tumpukannya teracak **sempurna** sesudah rata-rata sekitar $n\ln n$ langkah. ¦ **Shuffling cards.** In every step the top card of a deck of $n$ cards is taken and inserted at one of the $n$ places, at random. Prove that the deck is **perfectly** shuffled after about $n\ln n$ steps on average.
. **Ikuti kartu yang mula-mula paling bawah.** Kalau sudah ada $k$ kartu di bawahnya, semua $k!$ urutan kartu itu sama mungkin. Itu terbukti dengan induksi, karena setiap kartu baru masuk di tempat yang acak di antara mereka. ¦ **Follow the card that starts at the bottom.** When $k$ cards are below it, all $k!$ orders of those cards are equally likely. That follows by induction, because every new card enters at a random place among them.
. **Berapa lama?** Sebuah kartu masuk ke bawahnya dengan peluang $\frac{k+1}n$. Jadi kartu itu sampai di atas sesudah rata-rata $\frac n1+\dots+\frac n{n-1}$ langkah. Satu langkah lagi menyisipkan kartu itu sendiri, dan semua urutan sama mungkin. ¦ **How long?** A card goes below it with probability $\frac{k+1}n$. So the card reaches the top after $\frac n1+\dots+\frac n{n-1}$ steps on average. One more step inserts that card itself, and all orders are equally likely.
. **Hasilnya** adalah [pengumpul kupon](#/math/lessons/pr-diskrit): $nH_n\approx n\ln n$, dengan $H_n=1+\frac12+\dots+\frac1n$. Untuk 52 kartu itu 236 langkah. $\blacksquare$ ¦ **The result** is the [coupon collector](#/math/lessons/pr-diskrit): $nH_n\approx n\ln n$, with $H_n=1+\frac12+\dots+\frac1n$. For 52 cards that is 236 steps. $\blacksquare$
}
? $P=\begin{bmatrix}0.9&0.1\\0.5&0.5\end{bmatrix}$. Berapa bagian dari waktu rantai ini ada di keadaan 2? ¦ $P=\begin{bmatrix}0.9&0.1\\0.5&0.5\end{bmatrix}$. What share of the time is this chain in state 2?
+ $\frac16$
- $\frac12$
- 0.1
- $\frac15$
^ Yang keluar sama dengan yang masuk: $0.1\pi_1=0.5\pi_2$, jadi $\pi_1=5\pi_2$. ¦ What leaves equals what enters: $0.1\pi_1=0.5\pi_2$, so $\pi_1=5\pi_2$.
? Semua isi $P$ positif, dan setiap kolomnya juga berjumlah 1. Apa keadaan tunaknya? ¦ All entries of $P$ are positive, and every column adds up to 1 as well. What is the steady state?
+ Semua keadaan sama mungkin ¦ All states are equally likely
- Keadaan tunaknya tidak ada ¦ There is no steady state
- Sama dengan baris pertama dari $P$ ¦ It equals the first row of $P$
- Itu tergantung pada keadaan awalnya ¦ It depends on the starting state
^ Dengan $\pi_i=\frac1N$ didapat $\sum_i\frac1Np_{ij}=\frac1N$. ¦ With $\pi_i=\frac1N$ we get $\sum_i\frac1Np_{ij}=\frac1N$.
? Kamu memainkan judi yang adil, mulai dengan 20 keping, dan berhenti di 0 atau 100 keping. Berapa peluang bahwa kamu bangkrut? ¦ You play a fair game, starting with 20 chips, and stop at 0 or 100 chips. What is the probability that you go broke?
+ 0.8
- 0.2
- 0.5
- 1
^ Peluang mencapai 100 adalah $\frac{20}{100}$, dan sisanya $1-0.2$. ¦ The probability of reaching 100 is $\frac{20}{100}$, and the rest is $1-0.2$.
? Keadaan $i$ punya $\pi_i=0.04$. Rata-rata berapa langkah ada di antara dua kunjungan ke $i$? ¦ State $i$ has $\pi_i=0.04$. How many steps are there on average between two visits to $i$?
+ 25
- 4
- 0.04
- 24
^ Waktu kembali rata-ratanya $\frac1{\pi_i}$. ¦ The mean return time is $\frac1{\pi_i}$.
? Sebuah rantai selalu berjalan $1\to2\to3\to1$. Apa yang terjadi dengan $P^n$ untuk $n$ yang besar? ¦ A chain always moves $1\to2\to3\to1$. What happens to $P^n$ for large $n$?
+ $P^n$ berputar terus dengan periode 3 ¦ $P^n$ keeps cycling with period 3
- $P^n$ menuju matriks yang semua isinya sama ¦ $P^n$ tends to the matrix with all entries equal
- $P^n$ menuju nol ¦ $P^n$ tends to zero
- $P^n$ menuju matriks satuan ¦ $P^n$ tends to the identity matrix
^ $P^3=I$. Jadi tidak ada pangkat yang semua isinya positif, dan teorema kekonvergenan tidak berlaku. ¦ $P^3=I$. So no power has all entries positive, and the convergence theorem does not apply.
? Apa yang menentukan seberapa cepat sebuah rantai lupa keadaan awalnya? ¦ What determines how fast a chain forgets its starting state?
+ Nilai eigen terbesar kedua dari $P$, menurut nilai mutlaknya ¦ The second largest eigenvalue of $P$, in absolute value
- Nilai eigen terbesar dari $P$ ¦ The largest eigenvalue of $P$
- Banyaknya keadaan saja ¦ The number of states alone
- Determinan dari $P$ ¦ The determinant of $P$
^ Nilai eigen terbesar selalu 1 dan memberi keadaan tunaknya. Bagian yang lain mengecil seperti pangkat dari nilai eigen berikutnya. ¦ The largest eigenvalue is always 1 and gives the steady state. The other parts shrink like powers of the next eigenvalue.
`),

lesson('pr-besar', 'pr-jangka', 'Hukum bilangan besar ¦ The law of large numbers', 'Bab ini membuktikan bahwa rata-rata dari banyak percobaan mendekati harapannya, dan menjelaskan seberapa cepat itu terjadi dan berapa sampel yang dibutuhkan. ¦ This chapter proves that the average of many trials approaches the expectation, and explains how fast this happens and how many samples are needed.', String.raw`
. Harapan sering kita baca sebagai "rata-rata jangka panjang". Sampai sekarang itu sebuah cara bicara, bukan teorema. Di bab ini kita membuktikannya. Hasilnya lebih dari "akhirnya benar": kita mendapat banyaknya sampel, sebuah angka yang bisa ditulis di sebuah rencana tes. ¦ We often read an expectation as a "long-run average". Until now that was a way of speaking, not a theorem. In this chapter we prove it. The result is more than "right in the end": we get a number of samples, a figure that can be written in a test plan.
# Batas ekor ¦ Tail bounds
. Misalkan kita hanya tahu rata-rata sebuah peubah, dan mungkin variansinya. Kita tidak tahu kurvanya. Apakah kita masih bisa berkata sesuatu tentang peluang nilai yang jauh? Ya. Kalau rata-rata gaji 5 juta, tidak mungkin separuh dari semua orang bergaji lebih dari 10 juta. ¦ Suppose we know only the mean of a variable, and perhaps its variance. We do not know the curve. Can we still say something about the probability of values far away? Yes. If the mean salary is 5 million, it is impossible that more than half of all people earn over 10 million.
: Ekor ¦ Tail :: Bagian sebaran yang jauh dari rata-ratanya. Sebuah batas ekor adalah bilangan yang tidak bisa dilewati oleh peluang bagian itu. ¦ The part of a distribution far from its mean. A tail bound is a number that the probability of that part cannot exceed.
{! (Markov, Chebyshev) Kalau $X\ge0$ dan $a>0$: $P(X\ge a)\le\frac{E[X]}a$. Kalau $\operatorname{Var}X=\sigma^2$ dan $c>0$: $P(|X-\mu|\ge c)\le\frac{\sigma^2}{c^2}$. ¦ (Markov, Chebyshev) If $X\ge0$ and $a>0$: $P(X\ge a)\le\frac{E[X]}a$. If $\operatorname{Var}X=\sigma^2$ and $c>0$: $P(|X-\mu|\ge c)\le\frac{\sigma^2}{c^2}$.
. **Asumsi:** hanya rata-rata yang berhingga, dan untuk bagian kedua juga variansi yang berhingga. Bentuk sebarannya bebas. ¦ **Assumption:** only a finite mean, and for the second part a finite variance too. The shape of the distribution is free.
. **Langkah 1: Markov.** Tulis $I$ untuk peubah yang bernilai 1 kalau $X\ge a$ dan 0 kalau tidak. Maka $aI\le X$ selalu benar: kalau $I=1$ karena $X\ge a$, dan kalau $I=0$ karena $X\ge0$. Ambil harapannya: $a\,P(X\ge a)\le E[X]$. ¦ **Step 1: Markov.** Write $I$ for the variable that is 1 if $X\ge a$ and 0 otherwise. Then $aI\le X$ is always true: if $I=1$ because $X\ge a$, and if $I=0$ because $X\ge0$. Take expectations: $a\,P(X\ge a)\le E[X]$.
. **Langkah 2: Chebyshev.** Pakai langkah 1 untuk $(X-\mu)^2$ dengan $a=c^2$. Harapannya $\sigma^2$, dan $(X-\mu)^2\ge c^2$ berarti $|X-\mu|\ge c$. $\blacksquare$ ¦ **Step 2: Chebyshev.** Use step 1 for $(X-\mu)^2$ with $a=c^2$. Its expectation is $\sigma^2$, and $(X-\mu)^2\ge c^2$ means $|X-\mu|\ge c$. $\blacksquare$
. **Batas berlakunya:** batas ini tidak bisa diperbaiki untuk semua sebaran sekaligus. Sebaran dengan nilai $\mu\pm c$, masing-masing dengan peluang $\frac{\sigma^2}{2c^2}$, dan selain itu $\mu$, tepat mencapainya. Untuk sebaran yang biasa batasnya sangat longgar. Di $3\sigma$ ia memberi 0.111, sedangkan Gauss 0.0027. ¦ **Where it stops:** the bound cannot be improved for all distributions at once. The distribution with the values $\mu\pm c$, each with probability $\frac{\sigma^2}{2c^2}$, and otherwise $\mu$, reaches it exactly. For ordinary distributions the bound is very loose. At $3\sigma$ it gives 0.111, the Gaussian 0.0027.
}
# Hukumnya ¦ The law
{! (Hukum bilangan besar yang lemah) $X_1,X_2,\dots$ bebas berpasangan, dengan rata-rata $\mu$ dan variansi $\sigma^2$. Untuk $M_n=\frac1n\sum_{i\le n}X_i$: $P(|M_n-\mu|\ge\epsilon)\le\frac{\sigma^2}{n\epsilon^2}\to0$. ¦ (The weak law of large numbers) $X_1,X_2,\dots$ are pairwise independent with mean $\mu$ and variance $\sigma^2$. For $M_n=\frac1n\sum_{i\le n}X_i$: $P(|M_n-\mu|\ge\epsilon)\le\frac{\sigma^2}{n\epsilon^2}\to0$.
. **Asumsi:** $\sigma^2$ berhingga. $\epsilon>0$ (epsilon) adalah galat yang kita pilih sebagai batas. Teoremanya masih benar kalau hanya $E|X|$ yang berhingga, tetapi buktinya lebih panjang. ¦ **Assumption:** finite $\sigma^2$. $\epsilon>0$ (epsilon) is the error we choose as our limit. The theorem still holds if only $E|X|$ is finite, but the proof is longer.
. **Langkah 1: rata-rata dan variansi dari $M_n$.** $E[M_n]=\mu$. Karena [variansi dijumlahkan](#/math/lessons/pr-gabungan), $\operatorname{Var}M_n=\frac{n\sigma^2}{n^2}=\frac{\sigma^2}n$. ¦ **Step 1: the mean and variance of $M_n$.** $E[M_n]=\mu$. Because [variances add](#/math/lessons/pr-gabungan), $\operatorname{Var}M_n=\frac{n\sigma^2}{n^2}=\frac{\sigma^2}n$.
. **Langkah 2: pakai Chebyshev** untuk $M_n$ dengan $c=\epsilon$. $\blacksquare$ ¦ **Step 2: apply Chebyshev** to $M_n$ with $c=\epsilon$. $\blacksquare$
. **Artinya.** Berapa pun kecilnya $\epsilon$, dengan cukup banyak sampel rata-ratanya hampir pasti sedekat itu dengan $\mu$. ¦ **What it means.** However small $\epsilon$ is, with enough samples the average is almost certainly that close to $\mu$.
. **Batas berlakunya:** untuk peubah Cauchy, yang tidak punya rata-rata, $M_n$ tidak pernah mendekati sebuah nilai ([buktinya](#/math/lessons/pr-konvolusi)). Dan hukum ini tidak berkata bahwa kekalahan nanti "dibayar kembali". Selisih $\sum X_i-n\mu$ malah biasanya **membesar**, seperti $\sqrt n$. Ia hanya kecil dibandingkan dengan $n$. ¦ **Where it stops:** for Cauchy variables, which have no mean, $M_n$ never approaches a value ([proof](#/math/lessons/pr-konvolusi)). And the law does not say that losses are "paid back" later. The difference $\sum X_i-n\mu$ typically even **grows**, like $\sqrt n$. It is only small compared with $n$.
}
# Batas yang eksponensial ¦ Exponential bounds
. Chebyshev turun seperti $\frac1n$. Dalam kenyataan peluang untuk meleset jauh turun lebih cepat. Kalau setiap $X_i$ terbatas, kita bisa membuktikan sebuah batas yang jauh lebih baik. ¦ Chebyshev falls like $\frac1n$. In reality the probability of a large miss falls faster. If every $X_i$ is bounded, we can prove a much better bound.
{! (Hoeffding) $X_i$ saling bebas, selalu di $[0,1]$, dan $\mu$ adalah rata-rata dari semua harapannya. Maka $P(M_n-\mu\ge\epsilon)\le e^{-2n\epsilon^2}$. ¦ (Hoeffding) The $X_i$ are independent and always in $[0,1]$, and $\mu$ is the average of all their expectations. Then $P(M_n-\mu\ge\epsilon)\le e^{-2n\epsilon^2}$.
. **Asumsi:** saling bebas, tidak hanya berpasangan, dan terbatas. Tulis $\mu_i=E[X_i]$. ¦ **Assumption:** independence, not just in pairs, and boundedness. Write $\mu_i=E[X_i]$.
. **Langkah 1: Markov untuk sebuah eksponen.** Ambil $s>0$. $M_n-\mu\ge\epsilon$ sama artinya dengan $e^{s\sum(X_i-\mu_i)}\ge e^{sn\epsilon}$. Karena saling bebas, harapannya menjadi hasil kali: ¦ **Step 1: Markov for an exponential.** Take $s>0$. $M_n-\mu\ge\epsilon$ is the same as $e^{s\sum(X_i-\mu_i)}\ge e^{sn\epsilon}$. By independence the expectation becomes a product:
= P\le e^{-sn\epsilon}\prod_iE\big[e^{s(X_i-\mu_i)}\big]
. **Langkah 2: setiap faktor paling besar $e^{s^2/8}$.** Ambil $\psi(s)=\ln E[e^{s(X-\mu)}]$. Maka $\psi(0)=0$ dan $\psi'(0)=E[X-\mu]=0$. Kalau dihitung, $\psi''(s)$ ternyata variansi dari $X$ sesudah sebarannya diberi bobot $e^{sX}$. Variansi sebuah peubah di selang sepanjang 1 paling besar $\frac14$. Jadi menurut [Taylor](#/math/lessons/ka-aproksimasi) $\psi(s)\le\frac{s^2}8$. ¦ **Step 2: every factor is at most $e^{s^2/8}$.** Take $\psi(s)=\ln E[e^{s(X-\mu)}]$. Then $\psi(0)=0$ and $\psi'(0)=E[X-\mu]=0$. Worked out, $\psi''(s)$ turns out to be the variance of $X$ after its distribution is reweighted by $e^{sX}$. The variance of a variable in an interval of length 1 is at most $\frac14$. So by [Taylor](#/math/lessons/ka-aproksimasi) $\psi(s)\le\frac{s^2}8$.
. **Langkah 3: pilih $s$ yang terbaik.** Batasnya $e^{-sn\epsilon+ns^2/8}$, dan yang terkecil ada di $s=4\epsilon$, dengan nilai $e^{-2n\epsilon^2}$. $\blacksquare$ ¦ **Step 3: choose the best $s$.** The bound is $e^{-sn\epsilon+ns^2/8}$, smallest at $s=4\epsilon$, with value $e^{-2n\epsilon^2}$. $\blacksquare$
. **Batas berlakunya:** kalau nilainya tidak terbatas, atau kalau sampelnya saling bergantung, batas ini tidak berlaku. Untuk dua sisi kalikan dengan 2. ¦ **Where it stops:** if the values are unbounded, or if the samples depend on each other, the bound does not hold. For two sides, multiply by 2.
}
& pr-ekor Peluang rata-rata $n$ lemparan koin adil meleset $\ge\epsilon$ ke atas, dalam $\log_{10}$: sebenarnya, Hoeffding, dan Chebyshev. ¦ The probability that the mean of $n$ fair coin tosses is $\ge\epsilon$ too high, in $\log_{10}$: actual, Hoeffding and Chebyshev.
{= Kita ingin menaksir sebuah laju kesalahan $p$ sampai $\pm0.01$, dengan keyakinan 99%. Berapa sampel yang cukup? ¦ We want to estimate an error rate $p$ to $\pm0.01$, with 99% confidence. How many samples are enough?
. **Dengan Chebyshev.** Setiap tes bernilai 0 atau 1, jadi $\sigma^2=p(1-p)\le\frac14$. Syaratnya $\frac{0.25}{n\cdot10^{-4}}\le0.01$, jadi $n=250000$. ¦ **With Chebyshev.** Every test is 0 or 1, so $\sigma^2=p(1-p)\le\frac14$. The condition is $\frac{0.25}{n\cdot10^{-4}}\le0.01$, so $n=250000$.
. **Dengan Hoeffding.** Syaratnya $2e^{-2n\cdot10^{-4}}\le0.01$, jadi $n=26492$. ¦ **With Hoeffding.** The condition is $2e^{-2n\cdot10^{-4}}\le0.01$, so $n=26492$.
. **Artinya.** Kedua jawaban benar. Bukti yang lebih baik menghemat sekitar 90% dari waktu tesnya. ¦ **What it means.** Both answers are correct. The better proof saves about 90% of the test time.
}
{= (Aturan tiga) Sebuah rancangan lulus 10000 tes acak tanpa satu pun kegagalan. Apa yang bisa kita katakan tentang peluang gagalnya $p$, dengan keyakinan 95%? ¦ (The rule of three) A design passes 10000 random tests without a single failure. What can we say about its failure probability $p$, with 95% confidence?
. **Peluang untuk tidak melihat apa-apa.** Itu $(1-p)^n\approx e^{-np}$. Nilainya 0.05 di $np=3.0$. ¦ **The probability of seeing nothing.** It is $(1-p)^n\approx e^{-np}$. This is 0.05 at $np=3.0$.
. **Kesimpulannya.** Kalau $p$ lebih besar dari $\frac3n=3\cdot10^{-4}$, kita hampir pasti sudah melihat sebuah kegagalan. Jadi batas atasnya $3\cdot10^{-4}$. ¦ **The conclusion.** If $p$ were larger than $\frac3n=3\cdot10^{-4}$, we would almost certainly have seen a failure. So the upper limit is $3\cdot10^{-4}$.
. **Artinya.** "Tidak pernah gagal" bukan berarti $p=0$. Untuk menunjukkan $10^{-9}$ kita butuh $3\cdot10^9$ tes, atau sebuah [bukti formal](#/chips/lessons/formal). ¦ **What it means.** "Never failed" does not mean $p=0$. To show $10^{-9}$ we need $3\cdot10^9$ tests, or a [formal proof](#/chips/lessons/formal).
}
# Monte Carlo ¦ Monte Carlo
: Metode Monte Carlo ¦ Monte Carlo method :: Menghitung sebuah bilangan dengan menulisnya sebagai harapan, dan menaksir harapan itu dengan rata-rata dari banyak undian. ¦ Computing a number by writing it as an expectation, and estimating that expectation by the average of many random draws.
. Contohnya integral $\int_0^1g(x)\,dx$, yang sama dengan $E[g(U)]$ untuk $U$ yang merata. Simpangan baku taksirannya $\frac\sigma{\sqrt n}$, **di dimensi berapa pun**. Aturan trapesium dengan $n$ titik di $d$ dimensi salah sekitar $n^{-2/d}$, karena $n$ titik hanya memberi $n^{1/d}$ titik di setiap arah. Jadi untuk $d>4$ undian lebih baik. Pemakaiannya ada di [bab tentang simulasi](#/math/lessons/py-simulasi). ¦ An example is the integral $\int_0^1g(x)\,dx$, which equals $E[g(U)]$ for a uniform $U$. The standard deviation of the estimate is $\frac\sigma{\sqrt n}$, **in any dimension**. The trapezoid rule with $n$ points in $d$ dimensions errs by about $n^{-2/d}$, because $n$ points give only $n^{1/d}$ points in each direction. So for $d>4$ random draws are better. The [chapter on simulation](#/math/lessons/py-simulasi) puts this to use.
# Ringkasan ¦ Summary
| Batas ¦ Bound | Yang dibutuhkan ¦ What it needs |
| Markov: $P(X\ge a)\le\frac{E[X]}a$ | $X\ge0$, rata-rata berhingga ¦ $X\ge0$, finite mean |
| Chebyshev: $\frac{\sigma^2}{c^2}$ | Variansi berhingga ¦ Finite variance |
| Rata-rata $n$ sampel: $\frac{\sigma^2}{n\epsilon^2}$ ¦ Mean of $n$ samples: $\frac{\sigma^2}{n\epsilon^2}$ | Bebas berpasangan ¦ Pairwise independence |
| Hoeffding: $e^{-2n\epsilon^2}$ | Saling bebas, nilainya di $[0,1]$ ¦ Independence, values in $[0,1]$ |
| Aturan tiga: $p<\frac3n$ ¦ Rule of three: $p<\frac3n$ | $n$ tes tanpa kegagalan, keyakinan 95% ¦ $n$ tests without failure, 95% confidence |
# Tantangan ¦ Challenges
{ **Batas satu sisi.** $X$ punya rata-rata $\mu$ dan variansi $\sigma^2$, dan $c>0$. Buktikan pertidaksamaan Cantelli, $P(X-\mu\ge c)\le\frac{\sigma^2}{\sigma^2+c^2}$. Simpulkan bahwa nilai tengah tidak pernah lebih jauh dari $\sigma$ dari rata-ratanya. ¦ **A one-sided bound.** $X$ has mean $\mu$ and variance $\sigma^2$, and $c>0$. Prove Cantelli’s inequality, $P(X-\mu\ge c)\le\frac{\sigma^2}{\sigma^2+c^2}$. Conclude that the median is never further than $\sigma$ from the mean.
. **Geser dulu, lalu kuadratkan.** Untuk $t\ge0$ berlaku $P(X-\mu\ge c)\le P\big((X-\mu+t)^2\ge(c+t)^2\big)$, dan menurut Markov ini paling besar $\frac{\sigma^2+t^2}{(c+t)^2}$. ¦ **First shift, then square.** For $t\ge0$ we have $P(X-\mu\ge c)\le P\big((X-\mu+t)^2\ge(c+t)^2\big)$, and by Markov this is at most $\frac{\sigma^2+t^2}{(c+t)^2}$.
. **Pilih $t$ yang terbaik.** Batas itu paling kecil di $t=\frac{\sigma^2}c$, dan nilainya di sana $\frac{\sigma^2}{\sigma^2+c^2}$. ¦ **Choose the best $t$.** That bound is smallest at $t=\frac{\sigma^2}c$, and its value there is $\frac{\sigma^2}{\sigma^2+c^2}$.
. **Nilai tengahnya.** Kalau $c>\sigma$, batasnya kurang dari $\frac12$. Jadi tidak mungkin separuh dari peluang ada di atas $\mu+c$. Dengan cara yang sama untuk di bawah $\mu-c$. $\blacksquare$ ¦ **The median.** If $c>\sigma$, the bound is less than $\frac12$. So it is impossible for half of the probability to lie above $\mu+c$. The same argument works below $\mu-c$. $\blacksquare$
}
{ **Polinom dari lemparan koin.** Buktikan teorema Weierstrass: setiap fungsi kontinu $g$ di $[0,1]$ bisa didekati oleh polinom sedekat yang kita mau, sekaligus untuk semua $x$. Pakai polinom $B_n(x)=\sum_kg\left(\frac kn\right)\binom nkx^k(1-x)^{n-k}$. ¦ **Polynomials from coin tosses.** Prove the theorem of Weierstrass: every continuous function $g$ on $[0,1]$ can be approximated by polynomials as closely as we like, for all $x$ at once. Use the polynomials $B_n(x)=\sum_kg\left(\frac kn\right)\binom nkx^k(1-x)^{n-k}$.
. **Baca sebagai harapan.** $B_n(x)=E[g(M_n)]$, dengan $M_n$ bagian gambar di $n$ lemparan koin yang punya $p=x$. ¦ **Read it as an expectation.** $B_n(x)=E[g(M_n)]$, with $M_n$ the share of heads in $n$ tosses of a coin with $p=x$.
. **Pakai kekontinuan.** Fungsi kontinu di selang tertutup adalah kontinu merata. Jadi untuk setiap $\epsilon$ ada sebuah $\delta$ dengan $|g(u)-g(x)|<\epsilon$ kalau $|u-x|<\delta$, dan $\delta$ itu berlaku untuk semua $x$. ¦ **Use continuity.** A continuous function on a closed interval is uniformly continuous. So for every $\epsilon$ there is a $\delta$ with $|g(u)-g(x)|<\epsilon$ if $|u-x|<\delta$, and that $\delta$ works for all $x$.
. **Pisahkan dua kasus.** Kalau $M_n$ dekat dengan $x$ galatnya paling besar $\epsilon$. Kalau tidak, galatnya paling besar $2\max|g|$, dan peluangnya menurut Chebyshev paling besar $\frac1{4n\delta^2}$. Jadi $|B_n(x)-g(x)|\le\epsilon+\frac{2\max|g|}{4n\delta^2}$, untuk semua $x$. $\blacksquare$ ¦ **Separate two cases.** If $M_n$ is close to $x$ the error is at most $\epsilon$. If not, the error is at most $2\max|g|$, and by Chebyshev its probability is at most $\frac1{4n\delta^2}$. So $|B_n(x)-g(x)|\le\epsilon+\frac{2\max|g|}{4n\delta^2}$, for all $x$. $\blacksquare$
}
{ **Nilai tengah dari rata-rata.** Kamu punya $n$ sampel yang saling bebas, dan hanya tahu bahwa variansinya $\sigma^2$ berhingga. Bagi sampel itu menjadi $k$ kelompok yang sama besar, dan ambil **nilai tengah** dari rata-rata semua kelompok. Tunjukkan bahwa peluang galatnya lebih dari $2\sigma\sqrt{k/n}$ turun secara eksponensial dalam $k$. ¦ **The median of means.** You have $n$ independent samples, and know only that their variance $\sigma^2$ is finite. Split the samples into $k$ groups of equal size and take the **median** of the group means. Show that the probability of an error above $2\sigma\sqrt{k/n}$ falls exponentially in $k$.
. **Satu kelompok.** Kelompok itu berisi $\frac nk$ sampel, jadi variansi rata-ratanya $\frac{\sigma^2k}n$. Menurut Chebyshev ia meleset lebih dari batas itu dengan peluang paling besar $\frac{\sigma^2k/n}{4\sigma^2k/n}=\frac14$. ¦ **One group.** The group has $\frac nk$ samples, so its mean has variance $\frac{\sigma^2k}n$. By Chebyshev it misses by more than that limit with probability at most $\frac{\sigma^2k/n}{4\sigma^2k/n}=\frac14$.
. **Nilai tengahnya** hanya meleset kalau paling sedikit separuh dari kelompok meleset. Menurut Hoeffding dengan $\epsilon=\frac12-\frac14$ peluangnya paling besar $e^{-2k/16}=e^{-k/8}$. $\blacksquare$ ¦ **The median** misses only if at least half of the groups miss. By Hoeffding with $\epsilon=\frac12-\frac14$ the probability is at most $e^{-2k/16}=e^{-k/8}$. $\blacksquare$
. **Artinya.** Kita mendapat batas yang eksponensial tanpa anggapan apa pun tentang ekornya. ¦ **What it means.** We get an exponential bound without any assumption about the tails.
}
? $X\ge0$ dan $E[X]=2$. Apa yang pasti tentang $P(X\ge10)$? ¦ $X\ge0$ and $E[X]=2$. What is certain about $P(X\ge10)$?
+ Peluangnya paling besar 0.2 ¦ It is at most 0.2
- Peluangnya tepat 0.2 ¦ It is exactly 0.2
- Peluangnya paling besar 0.04 ¦ It is at most 0.04
- Tidak ada yang pasti ¦ Nothing is certain
^ Pertidaksamaan Markov memberi $\frac{E[X]}a=\frac2{10}$. ¦ Markov’s inequality gives $\frac{E[X]}a=\frac2{10}$.
? Galat sebuah simulasi Monte Carlo harus menjadi separuhnya. Banyaknya sampel harus dikalikan dengan berapa? ¦ The error of a Monte Carlo simulation must be halved. By what must the number of samples be multiplied?
+ 4
- 2
- $\sqrt2$
- 16
^ Galatnya $\frac\sigma{\sqrt n}$, jadi $\sqrt n$ harus dua kali lebih besar. ¦ The error is $\frac\sigma{\sqrt n}$, so $\sqrt n$ must be twice as large.
? Sebuah koin yang pasti adil memberi angka 10 kali berturut-turut. Berapa peluang gambar di lemparan berikutnya? ¦ A coin known to be fair has shown tails 10 times in a row. What is the probability of heads on the next toss?
+ $\frac12$
- Lebih dari $\frac12$, supaya seimbang ¦ More than $\frac12$, to balance out
- Kurang dari $\frac12$ ¦ Less than $\frac12$
- $1-2^{-11}$
^ Lemparannya saling bebas, dan hukum bilangan besar tidak "membayar kembali". ¦ The tosses are independent, and the law of large numbers does not "pay back".
? 600 tes selesai tanpa kegagalan. Berapa batas atas 95% untuk peluang gagal $p$? ¦ 600 tests passed without a failure. What is the 95% upper limit for the failure probability $p$?
+ 0.005
- 0.0017
- 0
- 0.05
^ Menurut aturan tiga, $\frac3{600}$. ¦ By the rule of three, $\frac3{600}$.
? Sebuah koin yang adil dilempar $n$ kali. Bagaimana besar yang khas dari selisih |banyaknya gambar − banyaknya angka| berubah dengan $n$? ¦ A fair coin is tossed $n$ times. How does the typical size of |number of heads − number of tails| change with $n$?
+ Selisih itu tumbuh seperti $\sqrt n$ ¦ It grows like $\sqrt n$
- Selisih itu menuju 0 ¦ It tends to 0
- Selisih itu tumbuh seperti $n$ ¦ It grows like $n$
- Selisih itu tetap sekitar 1 ¦ It stays around 1
^ Simpangan baku sebuah jumlah tumbuh seperti $\sqrt n$. Hanya sesudah dibagi dengan $n$ ia menuju 0. ¦ The standard deviation of a sum grows like $\sqrt n$. Only after division by $n$ does it tend to 0.
? $\sigma=2$ dan $n=100$ sampel yang saling bebas. Berapa batas Chebyshev untuk $P(|M_n-\mu|\ge0.5)$? ¦ $\sigma=2$ and $n=100$ independent samples. What is Chebyshev’s bound on $P(|M_n-\mu|\ge0.5)$?
+ 0.16
- 0.04
- 0.4
- 0.012
^ $\frac{\sigma^2}{n\epsilon^2}=\frac{4}{100\cdot0.25}$.
`),
lesson('pr-pusat', 'pr-jangka', 'Teorema limit pusat ¦ The central limit theorem', 'Bab ini membuktikan bahwa jumlah dari banyak peubah acak yang saling bebas tersebar hampir seperti Gauss, dan menjelaskan kapan itu boleh dipakai dan kapan tidak. ¦ This chapter proves that the sum of many independent random variables is distributed almost like a Gaussian, and explains when this may be used and when not.', String.raw`
. Tegangan derau di sebuah resistor adalah hasil dari gerak miliaran elektron. Galat sebuah pengukuran adalah jumlah dari banyak galat kecil. Di kedua kasus grafik nilainya berbentuk lonceng yang sama, walaupun asalnya sangat berbeda. [Hukum bilangan besar](#/math/lessons/pr-besar) berkata bahwa rata-rata mendekat. Teorema di bab ini memberi **bentuk** galat yang tersisa. ¦ The noise voltage across a resistor results from the motion of billions of electrons. The error of a measurement is the sum of many small errors. In both cases the graph of the values has the same bell shape, although the origins are very different. The [law of large numbers](#/math/lessons/pr-besar) says that averages settle. The theorem in this chapter gives the **shape** of the error that remains.
# Fungsi pembangkit momen ¦ Moment generating functions
. Rapat sebuah jumlah adalah sebuah [konvolusi](#/math/lessons/pr-konvolusi), dan seratus konvolusi berturut-turut sulit dihitung. Di teori sinyal kita sudah melihat jalan keluarnya: sebuah transformasi membuat konvolusi menjadi perkalian. ¦ The density of a sum is a [convolution](#/math/lessons/pr-konvolusi), and a hundred convolutions in a row are hard to compute. In signal theory we have already seen the way out: a transform turns convolution into multiplication.
: Momen ke-$k$ ¦ $k$-th moment :: Harapan $E[X^k]$. Momen pertama adalah rata-ratanya. ¦ The expectation $E[X^k]$. The first moment is the mean.
: Fungsi pembangkit momen ¦ Moment generating function :: $M_X(s)=E\big[e^{sX}\big]$. Untuk sebuah rapat $f$ ini $\int e^{sx}f(x)\,dx$, jadi sebuah [transformasi Laplace dua sisi](#/signals/lessons/laplace-dua-sisi) dengan tanda $s$ dibalik. ¦ $M_X(s)=E\big[e^{sX}\big]$. For a density $f$ this is $\int e^{sx}f(x)\,dx$, so a [two-sided Laplace transform](#/signals/lessons/laplace-dua-sisi) with the sign of $s$ reversed.
. Namanya berasal dari deret eksponennya. Dengan $e^{sX}=1+sX+\frac{s^2X^2}2+\dots$ didapat ¦ Its name comes from the series of the exponential. With $e^{sX}=1+sX+\frac{s^2X^2}2+\dots$ we get
= M_X(s)=1+sE[X]+\frac{s^2}2E[X^2]+\dots
. Jadi turunan ke-$k$ di $s=0$ adalah momen ke-$k$. Dua sifat lain kita butuhkan. Kalau $X$ dan $Y$ saling bebas, $M_{X+Y}=M_XM_Y$, karena harapan hasil kalinya boleh dipecah. Dan kalau $M_X$ ada di sekitar $s=0$, ia menentukan sebarannya. Sifat yang terakhir kita pakai tanpa bukti. ¦ So the $k$-th derivative at $s=0$ is the $k$-th moment. We need two more properties. If $X$ and $Y$ are independent, $M_{X+Y}=M_XM_Y$, because the expectation of the product splits. And if $M_X$ exists around $s=0$, it determines the distribution. We use the last property without proof.
{! Untuk $X\sim N(\mu,\sigma^2)$: $M(s)=e^{\mu s+\sigma^2s^2/2}$. ¦ For $X\sim N(\mu,\sigma^2)$: $M(s)=e^{\mu s+\sigma^2s^2/2}$.
. **Asumsi:** cukup kita membuktikannya untuk Gauss baku $Z$, karena $X=\mu+\sigma Z$ memberi $M_X(s)=e^{\mu s}M_Z(\sigma s)$. ¦ **Assumption:** it is enough to prove it for the standard Gaussian $Z$, since $X=\mu+\sigma Z$ gives $M_X(s)=e^{\mu s}M_Z(\sigma s)$.
. **Langkah 1: lengkapkan kuadratnya.** $sz-\frac{z^2}2=\frac{s^2}2-\frac{(z-s)^2}2$. ¦ **Step 1: complete the square.** $sz-\frac{z^2}2=\frac{s^2}2-\frac{(z-s)^2}2$.
. **Langkah 2: integralkan.** Jadi ¦ **Step 2: integrate.** So
= \frac1{\sqrt{2\pi}}\int e^{sz-z^2/2}\,dz=e^{s^2/2}\cdot\frac1{\sqrt{2\pi}}\int e^{-(z-s)^2/2}\,dz=e^{s^2/2}
. Integral yang terakhir adalah luas di bawah sebuah Gauss yang digeser, yaitu 1. $\blacksquare$ ¦ The last integral is the area under a shifted Gaussian, which is 1. $\blacksquare$
. **Batas berlakunya:** $M$ tidak selalu ada, misalnya untuk Cauchy dan untuk lognormal dengan $s>0$. Versi yang umum memakai fungsi karakteristik $E[e^{itX}]$, yang selalu ada. ¦ **Where it stops:** $M$ need not exist, for instance for the Cauchy, and for the lognormal with $s>0$. The general version uses the characteristic function $E[e^{itX}]$, which always exists.
}
# Teoremanya ¦ The theorem
. Sebuah jumlah dari $n$ suku bergeser dan melebar kalau $n$ membesar. Supaya bentuknya bisa dibandingkan, kita mengurangi rata-ratanya dan membagi dengan simpangan bakunya. Itu disebut membakukan. Seperti sebelumnya, $\Phi(z)=P(Z\le z)$ adalah CDF dari Gauss baku. ¦ A sum of $n$ terms shifts and widens as $n$ grows. To be able to compare the shapes, we subtract its mean and divide by its standard deviation. That is called standardising. As before, $\Phi(z)=P(Z\le z)$ is the CDF of the standard Gaussian.
{! $X_1,X_2,\dots$ saling bebas dan sebarannya sama, dengan rata-rata $\mu$ dan variansi $\sigma^2$. Maka $Z_n=\frac{X_1+\dots+X_n-n\mu}{\sigma\sqrt n}$ memenuhi $P(Z_n\le z)\to\Phi(z)$ untuk setiap $z$. ¦ $X_1,X_2,\dots$ are independent with the same distribution, with mean $\mu$ and variance $\sigma^2$. Then $Z_n=\frac{X_1+\dots+X_n-n\mu}{\sigma\sqrt n}$ satisfies $P(Z_n\le z)\to\Phi(z)$ for every $z$.
. **Asumsi:** $M_X$ ada di sekitar 0. Kita juga memakai sebuah fakta tanpa bukti: kalau $M_{Z_n}(s)\to M_Z(s)$, maka sebarannya juga menuju sebaran $Z$. ¦ **Assumption:** $M_X$ exists around 0. We also use a fact without proof: if $M_{Z_n}(s)\to M_Z(s)$, then the distributions converge to that of $Z$ too.
. **Langkah 1: bakukan setiap suku.** $Y_i=\frac{X_i-\mu}\sigma$ punya rata-rata 0 dan variansi 1, dan $Z_n=\frac1{\sqrt n}\sum Y_i$. ¦ **Step 1: standardise every term.** $Y_i=\frac{X_i-\mu}\sigma$ has mean 0 and variance 1, and $Z_n=\frac1{\sqrt n}\sum Y_i$.
. **Langkah 2: kalikan.** Deret $M_Y$ dimulai dengan $1+0\cdot s+\frac{s^2}2$, jadi ¦ **Step 2: multiply.** The series of $M_Y$ starts with $1+0\cdot s+\frac{s^2}2$, so
= M_{Z_n}(s)=\Big[M_Y\Big(\frac s{\sqrt n}\Big)\Big]^n=\Big[1+\frac{s^2}{2n}+O\big(n^{-3/2}\big)\Big]^n
. **Langkah 3: ambil limitnya.** Logaritmanya $\frac{s^2}2+O\big(n^{-1/2}\big)$. Jadi $M_{Z_n}(s)\to e^{s^2/2}$, dan itu milik Gauss baku. $\blacksquare$ ¦ **Step 3: take the limit.** Its logarithm is $\frac{s^2}2+O\big(n^{-1/2}\big)$. So $M_{Z_n}(s)\to e^{s^2/2}$, and that belongs to the standard Gaussian. $\blacksquare$
. **Artinya.** Dari sebaran $X$ hanya rata-rata dan variansinya yang tersisa. Momen ketiga, keempat, dan seterusnya hilang di limitnya. Karena itu bentuknya selalu sama. ¦ **What it means.** Of the distribution of $X$ only the mean and the variance survive. The third moment, the fourth and so on disappear in the limit. That is why the shape is always the same.
. **Batas berlakunya:** galatnya paling besar sekitar $\frac{E|Y|^3}{2\sqrt n}$ (teorema Berry dan Esseen). Ini galat **mutlak**, jadi teoremanya baik di tengah. Jauh di ekor galat relatifnya bisa sangat besar. Jangan memakainya untuk laju kesalahan $10^{-12}$. ¦ **Where it stops:** the error is at most about $\frac{E|Y|^3}{2\sqrt n}$ (the theorem of Berry and Esseen). This is an **absolute** error, so the theorem is good in the middle. Far out in the tails the relative error can be huge. Do not use it for error rates of $10^{-12}$.
}
& pr-limit Jumlah $n$ peubah eksponensial, dibakukan, dan Gauss. Kemiringannya hilang pelan, seperti $\frac2{\sqrt n}$. ¦ The sum of $n$ exponentials, standardised, and the Gaussian. The skew disappears slowly, like $\frac2{\sqrt n}$.
{= Sebuah koin yang adil dilempar 100 kali. Berapa peluang bahwa paling sedikit 60 kali gambar? ¦ A fair coin is tossed 100 times. What is the probability of at least 60 heads?
. **Rata-rata dan simpangan baku.** $\mu=100\cdot\frac12=50$ dan $\sigma=\sqrt{100\cdot\frac14}=5$. ¦ **Mean and standard deviation.** $\mu=100\cdot\frac12=50$ and $\sigma=\sqrt{100\cdot\frac14}=5$.
. **Potong di tengah.** Banyaknya gambar adalah bilangan bulat, sedangkan Gauss kontinu. Batas yang wajar ada di tengah antara 59 dan 60: $P\left(Z\ge\frac{59.5-50}5\right)=P(Z\ge1.9)=0.0287$. ¦ **Cut in the middle.** The number of heads is a whole number, while the Gaussian is continuous. The natural border is midway between 59 and 60: $P\left(Z\ge\frac{59.5-50}5\right)=P(Z\ge1.9)=0.0287$.
. **Periksa.** Nilai tepatnya dari binomial 0.0284. Tanpa koreksi setengah itu kita mendapat 0.0228. ¦ **Check.** The exact value from the binomial is 0.0284. Without that correction of a half we get 0.0228.
}
{= Sebuah program menjumlahkan $10^6$ bilangan. Setiap pembulatan punya galat yang merata di $\pm\frac12$ satuan terakhir. Berapa besar galat totalnya? ¦ A program adds $10^6$ numbers. Every rounding has an error that is uniform within $\pm\frac12$ of the last unit. How large is the total error?
. **Satu galat** punya rata-rata 0 dan variansi $\frac1{12}$. ¦ **One error** has mean 0 and variance $\frac1{12}$.
. **Jumlahnya.** $\sigma=\sqrt{\frac{10^6}{12}}=289$ satuan. Menurut teorema limit pusat 95% ada di dalam $\pm1.96\sigma=\pm566$ satuan. Kasus terburuknya 500000 satuan. ¦ **The sum.** $\sigma=\sqrt{\frac{10^6}{12}}=289$ units. By the central limit theorem 95% lies within $\pm1.96\sigma=\pm566$ units. The worst case is 500000 units.
. **Batasnya.** Kita menganggap bahwa semua galat saling bebas dan berata-rata 0. Kalau program memotong selalu ke bawah, rata-ratanya tidak nol, dan galat totalnya tumbuh seperti $n$. ¦ **The limits of this.** We assumed that all errors are independent with mean 0. If a program always truncates downwards, the mean is not zero, and the total error grows like $n$.
}
# Ringkasan ¦ Summary
| Lambang atau rumus ¦ Symbol or formula | Artinya ¦ Meaning |
| $M_X(s)=E[e^{sX}]$ | Fungsi pembangkit momen, $M_X'(0)=E[X]$ ¦ Moment generating function, $M_X'(0)=E[X]$ |
| $M_{X+Y}=M_XM_Y$ | Untuk peubah yang saling bebas ¦ For independent variables |
| $e^{\mu s+\sigma^2s^2/2}$ | $M$ dari $N(\mu,\sigma^2)$ ¦ $M$ of $N(\mu,\sigma^2)$ |
| $\frac{S_n-n\mu}{\sigma\sqrt n}\to N(0,1)$ | Teorema limit pusat, dengan $S_n$ jumlah $n$ suku ¦ Central limit theorem, with $S_n$ the sum of $n$ terms |
| $\frac{E\lvert Y\rvert^3}{2\sqrt n}$ | Kira-kira batas galat mutlaknya ¦ Roughly the bound on the absolute error |
# Tantangan ¦ Challenges
{ **Sebuah limit lewat Poisson.** Hitung $\lim_{n\to\infty}e^{-n}\sum_{k=0}^n\frac{n^k}{k!}$. ¦ **A limit by way of Poisson.** Compute $\lim_{n\to\infty}e^{-n}\sum_{k=0}^n\frac{n^k}{k!}$.
. **Kenali jumlahnya.** Itu $P(N\le n)$ untuk peubah [Poisson](#/math/lessons/pr-poisson) $N$ dengan rata-rata $n$. $N$ tersebar seperti jumlah dari $n$ peubah Poisson dengan rata-rata 1 yang saling bebas. ¦ **Recognise the sum.** It is $P(N\le n)$ for a [Poisson](#/math/lessons/pr-poisson) variable $N$ with mean $n$. $N$ is distributed like a sum of $n$ independent Poisson variables with mean 1.
. **Bakukan.** $P(N\le n)=P(Z_n\le0)\to\Phi(0)=\frac12$. Dengan kalkulus saja limit ini jauh lebih sulit. $\blacksquare$ ¦ **Standardise.** $P(N\le n)=P(Z_n\le0)\to\Phi(0)=\frac12$. With calculus alone this limit is much harder. $\blacksquare$
}
{ **Rumus Stirling.** Pakai jumlah dari peubah eksponensial untuk sampai pada pendekatan $n!\approx\sqrt{2\pi n}\left(\frac ne\right)^n$. ¦ **Stirling’s formula.** Use a sum of exponential variables to arrive at the approximation $n!\approx\sqrt{2\pi n}\left(\frac ne\right)^n$.
. **Rapat yang tepat.** Jumlah dari $n+1$ peubah eksponensial dengan laju 1 punya [rapat Erlang](#/math/lessons/pr-konvolusi) $\frac{s^ne^{-s}}{n!}$. Di $s=n$ nilainya $\frac{n^ne^{-n}}{n!}$. ¦ **The exact density.** The sum of $n+1$ exponential variables of rate 1 has the [Erlang density](#/math/lessons/pr-konvolusi) $\frac{s^ne^{-s}}{n!}$. At $s=n$ its value is $\frac{n^ne^{-n}}{n!}$.
. **Rapat Gauss-nya.** Rata-rata dan variansinya $n+1$, jadi di dekat puncaknya nilainya kira-kira $\frac1{\sqrt{2\pi n}}$. ¦ **The Gaussian density.** Its mean and variance are $n+1$, so near the peak its value is about $\frac1{\sqrt{2\pi n}}$.
. **Samakan.** $n!\approx\sqrt{2\pi n}\,n^ne^{-n}$. Untuk $n=10$ galatnya 0.8%. Ini sebuah dugaan yang baik, belum sebuah bukti: teorema kita berbicara tentang luas, dan untuk rapat dibutuhkan versi lokalnya. $\blacksquare$ ¦ **Equate.** $n!\approx\sqrt{2\pi n}\,n^ne^{-n}$. For $n=10$ the error is 0.8%. This is a good heuristic, not yet a proof: our theorem speaks of areas, and densities need its local version. $\blacksquare$
}
{ **Hasil kali banyak penguatan.** Sebuah rantai punya 40 tahap penguat. Penguatan $G_i$ setiap tahap acak dan saling bebas, dengan $E[\ln G_i]=0.05$ dan $\operatorname{Var}(\ln G_i)=0.01$. Bagaimana sebaran penguatan totalnya $G$? Mengapa rata-rata $G$ bukan nilai yang khas? ¦ **A product of many gains.** A chain has 40 amplifier stages. The gain $G_i$ of every stage is random and independent, with $E[\ln G_i]=0.05$ and $\operatorname{Var}(\ln G_i)=0.01$. What is the distribution of the total gain $G$? Why is the mean of $G$ not a typical value?
. **Ambil logaritmanya.** $\ln G=\sum\ln G_i$ adalah sebuah jumlah, jadi ia hampir $N(2,\,0.4)$. $G$ sendiri disebut **lognormal**. Nilai tengahnya $e^2=7.39$. ¦ **Take logarithms.** $\ln G=\sum\ln G_i$ is a sum, so it is almost $N(2,\,0.4)$. $G$ itself is called **lognormal**. Its median is $e^2=7.39$.
. **Rata-ratanya.** $E[G]=E[e^{\ln G}]=M_{\ln G}(1)=e^{2+0.2}=9.03$. Itu 22% lebih besar daripada nilai tengahnya, karena beberapa nilai yang sangat besar menariknya ke atas. ¦ **Its mean.** $E[G]=E[e^{\ln G}]=M_{\ln G}(1)=e^{2+0.2}=9.03$. That is 22% above the median, because a few very large values pull it up.
. **Artinya.** 62% dari semua rantai ada di bawah rata-ratanya. $\blacksquare$ ¦ **What it means.** 62% of all chains lie below the mean. $\blacksquare$
}
? $M_X(s)=\frac1{1-2s}$. Berapa $E[X]$? ¦ $M_X(s)=\frac1{1-2s}$. What is $E[X]$?
+ 2
- 1
- $\frac12$
- 4
^ $M'(0)=2$. Ini peubah eksponensial dengan rata-rata 2. ¦ $M'(0)=2$. This is an exponential variable with mean 2.
? 48 bilangan yang saling bebas dan merata di $[0,1]$ dijumlahkan. Berapa simpangan baku jumlahnya? ¦ 48 independent numbers, uniform on $[0,1]$, are added. What is the standard deviation of the sum?
+ 2
- 4
- 24
- 0.29
^ Variansinya dijumlahkan: $\sqrt{\frac{48}{12}}$. ¦ The variances add: $\sqrt{\frac{48}{12}}$.
? Kira-kira berapa peluang bahwa jumlah dari 48 bilangan itu lebih dari 26? ¦ Roughly what is the probability that the sum of those 48 numbers exceeds 26?
+ 0.159
- 0.5
- 0.0228
- 0.317
^ Rata-ratanya 24, jadi $\frac{26-24}2=1$ dan $P(Z>1)=0.159$. ¦ Its mean is 24, so $\frac{26-24}2=1$ and $P(Z>1)=0.159$.
? Untuk jumlah peubah yang mana teorema limit pusat tidak berlaku? ¦ For sums of which variables does the central limit theorem not hold?
+ Peubah Cauchy ¦ Cauchy variables
- Peubah diskrit ¦ Discrete variables
- Peubah yang sangat miring dengan variansi berhingga ¦ Very lopsided variables with finite variance
- Angka-angka dadu ¦ Numbers on dice
^ Peubah Cauchy tidak punya rata-rata dan tidak punya variansi yang berhingga. ¦ Cauchy variables have no mean and no finite variance.
? $M_X(s)=e^{3s+8s^2}$. Apa sebaran $X$? ¦ $M_X(s)=e^{3s+8s^2}$. What is the distribution of $X$?
+ $N(3,16)$
- $N(3,8)$
- $N(3,4)$
- $N(8,3)$
^ Bandingkan dengan $e^{\mu s+\sigma^2s^2/2}$: $\mu=3$ dan $\frac{\sigma^2}2=8$. ¦ Compare with $e^{\mu s+\sigma^2s^2/2}$: $\mu=3$ and $\frac{\sigma^2}2=8$.
? Mengapa berbahaya untuk memakai Gauss kalau kita menghitung peluang gagal sekitar $10^{-9}$ dari jumlah 50 suku? ¦ Why is it dangerous to use the Gaussian when computing a failure probability of about $10^{-9}$ from a sum of 50 terms?
+ Teoremanya hanya menjamin selisih mutlak yang kecil ¦ The theorem only guarantees a small absolute difference
- 50 bukan sebuah bilangan genap yang besar ¦ 50 is not a large even number
- $\Phi$ tidak punya rumus yang sederhana ¦ $\Phi$ has no simple formula
- Itu tidak berbahaya ¦ It is not dangerous
^ Selisih 0.001 kecil di tengah, tetapi sejuta kali lebih besar daripada $10^{-9}$. ¦ A difference of 0.001 is small in the middle, but a million times larger than $10^{-9}$.
`),
lesson('pr-inferensi', 'pr-jangka', 'Inferensi ¦ Inference', 'Bab ini menjelaskan cara menyimpulkan sebuah model dari data, dengan cara Bayes dan dengan cara klasik, dan apa yang boleh dikatakan masing-masing tentang hasilnya. ¦ This chapter explains how to infer a model from data, in the Bayesian way and in the classical way, and what each may say about its result.', String.raw`
. Di semua bab sebelumnya modelnya diketahui, dan kita menghitung peluang untuk data. Dalam kenyataan biasanya sebaliknya. Datanya ada di meja, dan kita ingin tahu model mana yang membuatnya. Koin ini memberi 7 gambar dari 10 lemparan: apakah ia adil? ¦ In all earlier chapters the model was known, and we computed probabilities for data. In reality it is usually the other way round. The data lies on the table, and we want to know which model produced it. This coin gave 7 heads in 10 tosses: is it fair?
: Parameter $\theta$ ¦ Parameter $\theta$ :: Bilangan yang tidak diketahui di dalam model (theta), misalnya peluang gambar $p$ dari sebuah koin. ¦ An unknown number in the model (theta), such as the probability $p$ of heads of a coin.
. Ada dua cara berpikir. Cara **Bayes** memperlakukan $\theta$ sebagai peubah acak: sebarannya menyatakan apa yang kita percayai, dan data memperbarui sebaran itu. Cara **klasik** memperlakukan $\theta$ sebagai bilangan yang tetap, dan bertanya seberapa sering sebuah prosedur memberi jawaban yang benar. ¦ There are two ways of thinking. The **Bayesian** way treats $\theta$ as a random variable: its distribution states what we believe, and data updates that distribution. The **classical** way treats $\theta$ as a fixed number, and asks how often a procedure gives the right answer.
# Cara Bayes ¦ The Bayesian way
: Rapat awal dan rapat akhir ¦ Prior and posterior :: Rapat awal $f(\theta)$ menyatakan kepercayaan sebelum data dilihat. Rapat akhir $f(\theta\mid x)$ menyatakannya sesudah data $x$ dilihat. ¦ The prior $f(\theta)$ states the belief before the data is seen. The posterior $f(\theta\mid x)$ states it after the data $x$ is seen.
. [Aturan Bayes](#/math/lessons/pr-bayes) menghubungkan keduanya. Lambang $\propto$ berarti "sebanding dengan": faktor yang tidak bergantung pada $\theta$ kita tentukan di akhir, dengan syarat bahwa luasnya 1. ¦ [Bayes’ rule](#/math/lessons/pr-bayes) links the two. The symbol $\propto$ means "proportional to": the factor that does not depend on $\theta$ is fixed at the end, by the condition that the area is 1.
= f(\theta\mid x)\ \propto\ f(x\mid\theta)\,f(\theta)
{! (Aturan Laplace) Koin dengan $p$ yang tadinya merata di $[0,1]$ memberi $k$ gambar dari $n$. Rapat $p$ sekarang $\propto p^k(1-p)^{n-k}$, dan peluang gambar di lemparan berikutnya $\frac{k+1}{n+2}$. ¦ (Laplace's rule) A coin whose $p$ was uniform on $[0,1]$ gives $k$ heads in $n$ tosses. The density of $p$ is now $\propto p^k(1-p)^{n-k}$, and the next toss is heads with probability $\frac{k+1}{n+2}$.
. **Asumsi:** kalau $p$ diketahui, lemparannya saling bebas. ¦ **Assumption:** given $p$, the tosses are independent.
. **Langkah 1: rapat akhirnya.** Peluang datanya kalau $p$ diketahui adalah $\binom nkp^k(1-p)^{n-k}$, dan rapat awalnya 1. Jadi rapat akhirnya sebanding dengan $p^k(1-p)^{n-k}$. ¦ **Step 1: the posterior.** The probability of the data given $p$ is $\binom nkp^k(1-p)^{n-k}$, and the prior is 1. So the posterior is proportional to $p^k(1-p)^{n-k}$.
. **Langkah 2: rata-ratanya.** Bentuk ini sudah kita temui: itu rapat dari yang ke-$(k+1)$ di antara [$n+1$ bilangan merata yang diurutkan](#/math/lessons/pr-buffon). Rata-ratanya $\frac{k+1}{n+2}$. ¦ **Step 2: its mean.** We have met this shape: it is the density of the $(k+1)$-th among [$n+1$ sorted uniform numbers](#/math/lessons/pr-buffon). Its mean is $\frac{k+1}{n+2}$.
. **Langkah 3: lemparan berikutnya.** Menurut [harapan bertingkat](#/math/lessons/pr-tingkat) peluangnya $E[p\mid\text{data}]$. $\blacksquare$ ¦ **Step 3: the next toss.** By [iterated expectation](#/math/lessons/pr-tingkat) its probability is $E[p\mid\text{data}]$. $\blacksquare$
. **Batas berlakunya:** Laplace memakai rumus ini untuk peluang bahwa matahari terbit besok. Itu tidak masuk akal, karena kita tahu jauh lebih banyak tentang matahari daripada hanya berapa kali ia sudah terbit. ¦ **Where it stops:** Laplace used this formula for the probability that the sun rises tomorrow. That makes no sense, because we know much more about the sun than only how often it has risen.
}
& pr-percaya Rapat kepercayaan soal $p$ kalau 70% dari $n$ lemparan memberi gambar. Makin banyak data, makin sempit, seperti $\frac1{\sqrt n}$. ¦ The density of belief about $p$ when 70% of $n$ tosses are heads. More data makes it narrower, like $\frac1{\sqrt n}$.
. Sering kita harus menjawab dengan satu bilangan, bukan dengan sebuah kurva. Bilangan mana yang terbaik? Itu bergantung pada bagaimana sebuah galat dihukum. ¦ Often we must answer with one number, not with a curve. Which number is best? That depends on how an error is penalised.
{! Dari rapat akhir, tebakan yang meminimalkan rata-rata kuadrat galat adalah **rata-ratanya**, dan yang meminimalkan rata-rata nilai mutlak galat adalah **nilai tengahnya**. ¦ From the posterior density, the guess with the least mean squared error is its **mean**, and the one with the least mean absolute error is its **median**.
. **Asumsi:** harapannya berhingga dan rapatnya kontinu. Semua harapan di bawah bersyarat pada datanya. $c$ adalah tebakannya. ¦ **Assumption:** the expectations are finite and the density is continuous. All expectations below are given the data. $c$ is the guess.
. **Langkah 1: galat kuadrat.** $E[(\theta-c)^2]=\operatorname{Var}\theta+(E[\theta]-c)^2$. Hanya suku kedua yang bergantung pada $c$, dan ia nol di $c=E[\theta]$. ¦ **Step 1: squared error.** $E[(\theta-c)^2]=\operatorname{Var}\theta+(E[\theta]-c)^2$. Only the second term depends on $c$, and it is zero at $c=E[\theta]$.
. **Langkah 2: galat mutlak.** $\frac d{dc}E|\theta-c|=P(\theta<c)-P(\theta>c)$. Turunan ini naik, dan nol tepat di nilai tengah. $\blacksquare$ ¦ **Step 2: absolute error.** $\frac d{dc}E|\theta-c|=P(\theta<c)-P(\theta>c)$. This derivative increases, and is zero exactly at the median. $\blacksquare$
. **Batas berlakunya:** pilihan ketiga adalah puncak rapat akhir, yang disebut **MAP** (maximum a posteriori). Untuk $\theta$ yang diskrit ia meminimalkan peluang salah. Untuk $\theta$ yang kontinu ia kurang alami: puncaknya bahkan berpindah kalau kita memakai $\theta^3$ sebagai ganti $\theta$. ¦ **Where it stops:** a third choice is the peak of the posterior, called **MAP** (maximum a posteriori). For a discrete $\theta$ it minimises the error probability. For a continuous $\theta$ it is less natural: the peak even moves if we use $\theta^3$ instead of $\theta$.
}
# Cara klasik ¦ The classical way
: Kemungkinan terbesar (ML) ¦ Maximum likelihood (ML) :: Pilih nilai $\theta$ yang membuat data yang kita lihat paling mungkin: $\hat\theta=\arg\max_\theta f(x\mid\theta)$. Topi di atas huruf berarti "taksiran", dan $\arg\max$ berarti "nilai $\theta$ di mana maksimumnya tercapai". ¦ Choose the value of $\theta$ that makes the data we saw most likely: $\hat\theta=\arg\max_\theta f(x\mid\theta)$. A hat over a letter means "estimate", and $\arg\max$ means "the value of $\theta$ where the maximum is reached".
. Taksiran ini sama dengan MAP kalau rapat awalnya merata. ¦ This estimate equals MAP if the prior is uniform.
: Tanpa bias ¦ Unbiased :: Sebuah taksiran dengan $E[\hat\theta]=\theta$ untuk setiap $\theta$. Rata-ratanya benar, juga kalau setiap taksiran sendiri meleset. ¦ An estimate with $E[\hat\theta]=\theta$ for every $\theta$. It is right on average, even if every single estimate misses.
{= $X_1,\dots,X_n\sim N(\mu,\sigma^2)$ saling bebas. Cari taksiran ML untuk $\mu$ dan $\sigma^2$. Apakah keduanya tanpa bias? ¦ $X_1,\dots,X_n\sim N(\mu,\sigma^2)$ are independent. Find the ML estimates of $\mu$ and $\sigma^2$. Are they unbiased?
. **Maksimumkan logaritmanya.** $\ln f=-n\ln\sigma-\frac{\sum(x_i-\mu)^2}{2\sigma^2}+\text{const}$. Turunan ke $\mu$ dan ke $\sigma$ yang nol memberi $\hat\mu=\bar x=\frac1n\sum x_i$ dan $\hat\sigma^2=\frac1n\sum(x_i-\bar x)^2$. ¦ **Maximise the logarithm.** $\ln f=-n\ln\sigma-\frac{\sum(x_i-\mu)^2}{2\sigma^2}+\text{const}$. Setting the derivatives to $\mu$ and to $\sigma$ to zero gives $\hat\mu=\bar x=\frac1n\sum x_i$ and $\hat\sigma^2=\frac1n\sum(x_i-\bar x)^2$.
. **Bias.** $\hat\mu$ tanpa bias. Untuk variansinya $\sum(x_i-\bar x)^2=\sum(x_i-\mu)^2-n(\bar x-\mu)^2$, dan harapannya $n\sigma^2-\sigma^2$. Jadi $E[\hat\sigma^2]=\frac{n-1}n\sigma^2$, yang terlalu kecil. ¦ **Bias.** $\hat\mu$ is unbiased. For the variance $\sum(x_i-\bar x)^2=\sum(x_i-\mu)^2-n(\bar x-\mu)^2$, with expectation $n\sigma^2-\sigma^2$. So $E[\hat\sigma^2]=\frac{n-1}n\sigma^2$, which is too small.
. **Artinya.** $\bar x$ dihitung dari data yang sama, jadi datanya selalu sedikit lebih dekat ke $\bar x$ daripada ke $\mu$. Karena itu orang membagi dengan $n-1$ sebagai ganti $n$. ¦ **What it means.** $\bar x$ is computed from the same data, so the data is always a little closer to $\bar x$ than to $\mu$. That is why people divide by $n-1$ instead of $n$.
}
: Selang kepercayaan 95% ¦ 95% confidence interval :: Selang yang dihitung dari data dengan sebuah cara yang, kalau percobaannya sering diulang, memuat $\theta$ yang sebenarnya di 95% dari semua percobaan. ¦ An interval computed from the data by a method that, if the experiment is repeated often, contains the true $\theta$ in 95% of all experiments.
{= 400 dari 1000 orang yang dipilih acak menjawab ya. Berapa selang kepercayaan 95% untuk bagian $p$ yang menjawab ya di seluruh penduduk? ¦ 400 of 1000 randomly chosen people answer yes. What is the 95% confidence interval for the share $p$ that would answer yes in the whole population?
. **Hitung.** Menurut [teorema limit pusat](#/math/lessons/pr-pusat) $\hat p$ hampir Gauss dengan simpangan baku $\sqrt{\frac{p(1-p)}n}$. Dengan $\hat p=0.4$ selangnya $\hat p\pm1.96\sqrt{\frac{\hat p(1-\hat p)}n}=0.4\pm0.030$. ¦ **Compute.** By the [central limit theorem](#/math/lessons/pr-pusat) $\hat p$ is almost Gaussian with standard deviation $\sqrt{\frac{p(1-p)}n}$. With $\hat p=0.4$ the interval is $\hat p\pm1.96\sqrt{\frac{\hat p(1-\hat p)}n}=0.4\pm0.030$.
. **Apa artinya?** Yang acak adalah **selangnya**, bukan $p$. Kalimat "peluang bahwa $p$ ada di antara 0.37 dan 0.43 adalah 95%" adalah kalimat Bayes, dan untuk itu dibutuhkan sebuah rapat awal. ¦ **What does it mean?** What is random is the **interval**, not $p$. The sentence "the probability that $p$ lies between 0.37 and 0.43 is 95%" is a Bayesian sentence, and it needs a prior.
}
# Memilih di antara dua dugaan ¦ Choosing between two hypotheses
. Kadang $\theta$ hanya punya dua nilai. Ada sinyal radar atau tidak ada? Kedua dugaan itu kita sebut $H_0$ (tidak ada) dan $H_1$ (ada), dan data $x$ punya rapat $f_0$ atau $f_1$. Ada dua macam galat. **Tuduhan salah** berarti kita memilih $H_1$ padahal $H_0$ benar. **Penemuan** berarti kita memilih $H_1$ dan itu memang benar. ¦ Sometimes $\theta$ has only two values. Is there a radar signal or not? We call the two hypotheses $H_0$ (there is none) and $H_1$ (there is one), and the data $x$ has the density $f_0$ or $f_1$. A **false alarm** means that we choose $H_1$ although $H_0$ is true. A **detection** means that we choose $H_1$ and it is indeed true.
{! (Neyman dan Pearson) Aturan "pilih $H_1$ kalau $L(x)=\frac{f_1(x)}{f_0(x)}>\eta$", dengan $\eta$ yang membuat peluang tuduhan salahnya tepat $\alpha$, punya peluang penemuan terbesar di antara semua aturan dengan tuduhan salah paling besar $\alpha$. ¦ (Neyman and Pearson) The rule "choose $H_1$ if $L(x)=\frac{f_1(x)}{f_0(x)}>\eta$", with $\eta$ such that its false-alarm probability is exactly $\alpha$, has the largest detection probability of all rules with false-alarm probability at most $\alpha$.
. **Asumsi:** ada $\eta\ge0$ seperti itu. Sebut $R$ himpunan data di mana aturan ini memilih $H_1$, dan $S$ himpunan yang sama untuk aturan lain dengan tuduhan salah paling besar $\alpha$. ¦ **Assumption:** such an $\eta\ge0$ exists. Call $R$ the set of data where this rule chooses $H_1$, and $S$ the same set for another rule with false alarms of at most $\alpha$.
. **Langkah 1: sebuah integral yang tidak negatif.** Tulis $\mathbf 1_R$ untuk fungsi yang bernilai 1 di $R$ dan 0 di luarnya. Di dalam $R$ berlaku $f_1-\eta f_0>0$ dan $\mathbf 1_R-\mathbf 1_S\ge0$. Di luar $R$ keduanya tidak positif. Jadi $\int(\mathbf 1_R-\mathbf 1_S)(f_1-\eta f_0)\,dx\ge0$. ¦ **Step 1: an integral that is not negative.** Write $\mathbf 1_R$ for the function that is 1 in $R$ and 0 outside. Inside $R$ we have $f_1-\eta f_0>0$ and $\mathbf 1_R-\mathbf 1_S\ge0$. Outside $R$ neither is positive. So $\int(\mathbf 1_R-\mathbf 1_S)(f_1-\eta f_0)\,dx\ge0$.
. **Langkah 2: baca integralnya.** Itu berarti $P_1(R)-P_1(S)\ge\eta\big(P_0(R)-P_0(S)\big)$, dengan $P_0$ dan $P_1$ peluang di bawah kedua dugaan. Ruas kanan tidak negatif, karena $P_0(R)=\alpha\ge P_0(S)$. $\blacksquare$ ¦ **Step 2: read the integral.** It says $P_1(R)-P_1(S)\ge\eta\big(P_0(R)-P_0(S)\big)$, with $P_0$ and $P_1$ the probabilities under the two hypotheses. The right side is not negative, because $P_0(R)=\alpha\ge P_0(S)$. $\blacksquare$
. **Artinya.** Seluruh data boleh diringkas menjadi satu bilangan, nisbah $L(x)$. Bilangan yang sama sudah muncul di [bentuk taruhan dari aturan Bayes](#/math/lessons/pr-bayes). Pemakaiannya untuk sinyal dengan derau ada di [bab tentang uji hipotesis](#/signals/lessons/in-uji). ¦ **What it means.** All the data may be condensed into one number, the ratio $L(x)$. The same number appeared in the [odds form of Bayes’ rule](#/math/lessons/pr-bayes). Its use for signals in noise is in the [chapter on hypothesis testing](#/signals/lessons/in-uji).
. **Batas berlakunya:** kedua rapat harus diketahui seluruhnya. Kalau $H_1$ masih memuat parameter yang tidak diketahui, sering tidak ada satu aturan yang terbaik untuk semua nilainya. ¦ **Where it stops:** both densities must be known completely. If $H_1$ still contains unknown parameters, there is often no single rule that is best for all their values.
}
# Ringkasan ¦ Summary
| Lambang atau istilah ¦ Symbol or term | Artinya ¦ Meaning |
| $f(\theta\mid x)\propto f(x\mid\theta)f(\theta)$ | Rapat akhir dari rapat awal dan data ¦ Posterior from prior and data |
| $\frac{k+1}{n+2}$ | Aturan Laplace, dengan rapat awal merata ¦ Laplace’s rule, with a uniform prior |
| MAP | Puncak rapat akhir ¦ Peak of the posterior |
| ML | $\theta$ yang membuat data paling mungkin ¦ The $\theta$ that makes the data most likely |
| $\hat p\pm1.96\sqrt{\frac{\hat p(1-\hat p)}n}$ | Selang kepercayaan 95% untuk sebuah peluang ¦ 95% confidence interval for a probability |
| $L(x)=\frac{f_1(x)}{f_0(x)}$ | Nisbah kemungkinan ¦ Likelihood ratio |
# Tantangan ¦ Challenges
{ **Nomor seri.** Tank musuh bernomor $1,2,\dots,N$, dengan $N$ yang tidak diketahui. $k$ tank yang acak tertangkap, dan nomor terbesar di antaranya $m$. Cari sebuah taksiran tanpa bias untuk $N$, dan bandingkan dengan taksiran ML. ¦ **Serial numbers.** Enemy tanks are numbered $1,2,\dots,N$, with $N$ unknown. $k$ random tanks are captured, and the largest number among them is $m$. Find an unbiased estimate of $N$, and compare it with the ML estimate.
. **ML.** Setiap himpunan $k$ tank punya peluang $\frac1{\binom Nk}$. Itu paling besar untuk $N$ yang terkecil yang masih mungkin, jadi $\hat N=m$. Hampir selalu taksiran itu terlalu kecil. ¦ **ML.** Every set of $k$ tanks has probability $\frac1{\binom Nk}$. That is largest for the smallest $N$ that is still possible, so $\hat N=m$. That estimate is almost always too small.
. **Harapan dari $m$.** $k$ nomor yang tertangkap membagi $N-k$ nomor yang lain menjadi $k+1$ celah. Menurut simetri setiap celah rata-rata berisi $\frac{N-k}{k+1}$ nomor. Jadi $E[m]=N-\frac{N-k}{k+1}=\frac{k(N+1)}{k+1}$. ¦ **The expectation of $m$.** The $k$ captured numbers split the other $N-k$ numbers into $k+1$ gaps. By symmetry every gap holds $\frac{N-k}{k+1}$ numbers on average. So $E[m]=N-\frac{N-k}{k+1}=\frac{k(N+1)}{k+1}$.
. **Balikkan.** $\hat N=m\left(1+\frac1k\right)-1$ tanpa bias. $\blacksquare$ ¦ **Invert.** $\hat N=m\left(1+\frac1k\right)-1$ is unbiased. $\blacksquare$
}
{ **Memilih pelamar yang terbaik.** $n$ pelamar datang dalam urutan yang acak. Sesudah setiap wawancara kamu harus langsung menerima atau menolak, dan yang ditolak tidak kembali. Strateginya: tolak $r$ pelamar yang pertama, lalu terima pelamar pertama yang lebih baik daripada semua sebelumnya. Berapa peluang untuk mendapat yang terbaik, dan berapa $r$ yang terbaik? ¦ **Choosing the best applicant.** $n$ applicants come in random order. After every interview you must accept or reject at once, and those rejected do not come back. The strategy: reject the first $r$ applicants, then accept the first one who is better than all before. What is the probability of getting the best one, and what is the best $r$?
. **Kapan strateginya berhasil?** Yang terbaik ada di tempat $i$ dengan peluang $\frac1n$. Untuk $i>r$ kamu sampai kepadanya tepat kalau yang terbaik dari $i-1$ pelamar sebelumnya ada di antara $r$ yang pertama, dengan peluang $\frac r{i-1}$. ¦ **When does the strategy succeed?** The best is at place $i$ with probability $\frac1n$. For $i>r$ you reach them exactly if the best of the $i-1$ applicants before is among the first $r$, with probability $\frac r{i-1}$.
. **Jumlahkan.** $P=\frac rn\sum_{i=r+1}^n\frac1{i-1}\approx x\ln\frac1x$, dengan $x=\frac rn$. ¦ **Add up.** $P=\frac rn\sum_{i=r+1}^n\frac1{i-1}\approx x\ln\frac1x$, with $x=\frac rn$.
. **Maksimumkan.** Turunannya $-\ln x-1$, jadi $x=\frac1e$. Tolak 37% yang pertama. Peluang berhasilnya $\frac1e=0.368$, berapa pun $n$ yang besar. $\blacksquare$ ¦ **Maximise.** The derivative is $-\ln x-1$, so $x=\frac1e$. Reject the first 37%. The probability of success is $\frac1e=0.368$, for any large $n$. $\blacksquare$
}
{ **Kapan bias membantu.** $X\sim N(\theta,\sigma^2)$, dengan $\sigma$ diketahui. Bandingkan taksiran $\hat\theta=X$ dengan $\hat\theta=cX$, dengan $0\le c<1$, menurut rata-rata kuadrat galatnya. Untuk $\theta$ mana taksiran yang bias lebih baik? ¦ **When bias helps.** $X\sim N(\theta,\sigma^2)$, with $\sigma$ known. Compare the estimate $\hat\theta=X$ with $\hat\theta=cX$, with $0\le c<1$, by their mean squared error. For which $\theta$ is the biased estimate better?
. **Kuadrat galatnya** adalah variansi ditambah bias kuadrat: $c^2\sigma^2+(1-c)^2\theta^2$ untuk $cX$, dan $\sigma^2$ untuk $X$. ¦ **The mean squared error** is the variance plus the squared bias: $c^2\sigma^2+(1-c)^2\theta^2$ for $cX$, and $\sigma^2$ for $X$.
. **Bandingkan.** $cX$ lebih baik kalau $(1-c)^2\theta^2<(1-c^2)\sigma^2$, yaitu $\theta^2<\frac{1+c}{1-c}\sigma^2$. ¦ **Compare.** $cX$ is better if $(1-c)^2\theta^2<(1-c^2)\sigma^2$, that is $\theta^2<\frac{1+c}{1-c}\sigma^2$.
. **Artinya.** Kalau $\theta$ punya rapat awal $N(0,\tau^2)$, $c$ yang terbaik adalah $\frac{\tau^2}{\tau^2+\sigma^2}$, dan itu tepat taksiran Bayes. Di pembelajaran mesin hal ini disebut regularisasi. $\blacksquare$ ¦ **What it means.** If $\theta$ has the prior $N(0,\tau^2)$, the best $c$ is $\frac{\tau^2}{\tau^2+\sigma^2}$, and that is exactly the Bayes estimate. In machine learning this is called regularisation. $\blacksquare$
}
? Sebuah koin memberi 3 gambar dari 3 lemparan. Rapat awal $p$ merata. Berapa peluang gambar di lemparan berikutnya? ¦ A coin gives 3 heads in 3 tosses. The prior of $p$ is uniform. What is the probability of heads on the next toss?
+ 0.8
- 1
- 0.5
- 0.75
^ Aturan Laplace memberi $\frac{3+1}{3+2}$. ¦ Laplace’s rule gives $\frac{3+1}{3+2}$.
? Untuk data yang sama, 3 gambar dari 3 lemparan, berapa taksiran ML untuk $p$? ¦ For the same data, 3 heads in 3 tosses, what is the ML estimate of $p$?
+ 1
- 0.8
- 0.75
- 0.5
^ Peluang datanya $p^3$, dan itu paling besar di $p=1$. ¦ The probability of the data is $p^3$, and that is largest at $p=1$.
? $X_i$ saling bebas dan eksponensial dengan laju $\lambda$, dan rata-rata sampelnya $\bar x=0.2$. Berapa taksiran ML untuk $\lambda$? ¦ The $X_i$ are independent and exponential with rate $\lambda$, and the sample mean is $\bar x=0.2$. What is the ML estimate of $\lambda$?
+ 5
- 0.2
- 0.04
- 1
^ Maksimumkan $n\ln\lambda-\lambda\sum x_i$. Hasilnya $\hat\lambda=\frac1{\bar x}$. ¦ Maximise $n\ln\lambda-\lambda\sum x_i$. The result is $\hat\lambda=\frac1{\bar x}$.
? Lebar sebuah selang kepercayaan harus menjadi separuhnya. Berapa banyak data yang dibutuhkan? ¦ The width of a confidence interval must be halved. How much data is needed?
+ 4 kali lebih banyak ¦ 4 times as much
- 2 kali lebih banyak ¦ Twice as much
- 8 kali lebih banyak ¦ 8 times as much
- Sama banyak ¦ The same amount
^ Lebarnya sebanding dengan $\frac1{\sqrt n}$. ¦ The width is proportional to $\frac1{\sqrt n}$.
? Apa arti yang benar dari "selang kepercayaan 95% untuk $p$"? ¦ What is the correct meaning of "95% confidence interval for $p$"?
+ Cara membuat selang ini berhasil memuat $p$ di 95% dari semua percobaan ¦ The method of making this interval succeeds in containing $p$ in 95% of all experiments
- $p$ ada di dalam selang ini dengan peluang 95% ¦ $p$ is in this interval with probability 95%
- 95% dari data ada di dalam selang ini ¦ 95% of the data lies in this interval
- Percobaan ulang memberi selang yang sama di 95% dari semua kasus ¦ A repeat gives the same interval in 95% of all cases
^ Di cara klasik $p$ adalah bilangan yang tetap, dan selangnya yang acak. ¦ In the classical way $p$ is a fixed number, and the interval is what is random.
? 5 tank tertangkap secara acak, dan nomor terbesarnya 60. Berapa taksiran tanpa bias untuk banyaknya tank? ¦ 5 tanks are captured at random, and the largest number is 60. What is the unbiased estimate of the number of tanks?
+ 71
- 60
- 72
- 65
^ $m\left(1+\frac1k\right)-1=60\cdot1.2-1$.
`),
];
