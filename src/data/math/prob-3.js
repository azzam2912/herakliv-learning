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
