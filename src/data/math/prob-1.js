// Probability 1–5: axioms, Bayes, independence and counting, discrete random variables, joint distributions. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const PROB_COUNTING = [
lesson('pr-aksioma', 'pr-awal', 'Aksioma peluang ¦ The axioms of probability', 'Tiga aturan, dan semua sisanya bisa dibuktikan. Termasuk bahwa "acak" saja belum cukup untuk punya jawaban. ¦ Three rules, and everything else can be proved. Including that "at random" alone is not enough to have an answer.', String.raw`
. Tebakan orang soal peluang sering salah, juga tebakan orang pintar. Obatnya: tulis dulu semua yang mungkin terjadi, beri tiap bagian sebuah ukuran, lalu hitung. Mata kuliah ini membangun semuanya dari tiga aturan. ¦ People's guesses about probability are often wrong, clever people's too. The cure: write down everything that can happen, give each part a measure, then calculate. This course builds everything from three rules.
# Tiga aturan ¦ Three rules
. Ruang sampel $\Omega$ berisi semua hasil yang mungkin. Kejadian $A$ adalah bagian dari $\Omega$. Peluang $P$ memberi tiap kejadian sebuah angka, dengan ¦ The sample space $\Omega$ holds all possible outcomes. An event $A$ is a part of $\Omega$. A probability $P$ gives each event a number, with
= P(A)\ge0,\qquad P(\Omega)=1,\qquad P\Big(\bigcup_{i=1}^\infty A_i\Big)=\sum_{i=1}^\infty P(A_i)\ \ (A_iA_j=\varnothing)
. Aturan ketiga bicara soal kejadian yang nggak pernah terjadi bersamaan, dan boleh ada **tak hingga banyaknya**. Asal bisa didaftar satu per satu. ¦ The third rule is about events that never happen together, and there may be **infinitely many** of them. As long as they can be listed one by one.
{! (Yang langsung ikut) $P(\varnothing)=0$; $P(A^c)=1-P(A)$; kalau $A\subset B$ maka $P(A)\le P(B)$; dan $P(A\cup B)=P(A)+P(B)-P(AB)$. ¦ (What follows at once) $P(\varnothing)=0$; $P(A^c)=1-P(A)$; if $A\subset B$ then $P(A)\le P(B)$; and $P(A\cup B)=P(A)+P(B)-P(AB)$.
. **Asumsi:** cuma ketiga aturan di atas. ¦ **Assumption:** only the three rules above.
. Ambil semua $A_i=\varnothing$: $P(\varnothing)=\sum_{i=1}^\infty P(\varnothing)$. Jumlah tak hingga dari angka yang sama cuma berhingga kalau angkanya 0 ✓. Jadi aturan ketiga juga berlaku untuk berhingga banyak kejadian: isi sisanya dengan $\varnothing$. ¦ Take all $A_i=\varnothing$: $P(\varnothing)=\sum_{i=1}^\infty P(\varnothing)$. An infinite sum of equal numbers is finite only if the number is 0 ✓. So the third rule also holds for finitely many events: fill up with $\varnothing$.
. $A$ dan $A^c$ terpisah dan bersama membentuk $\Omega$: $P(A)+P(A^c)=1$ ✓. Kalau $A\subset B$, pecah $B=A\cup BA^c$: $P(B)=P(A)+P(BA^c)\ge P(A)$ ✓. ¦ $A$ and $A^c$ are disjoint and make up $\Omega$: $P(A)+P(A^c)=1$ ✓. If $A\subset B$, split $B=A\cup BA^c$: $P(B)=P(A)+P(BA^c)\ge P(A)$ ✓.
. $A\cup B=A\cup BA^c$ dan $B=AB\cup BA^c$, keduanya terpisah. Kurangkan: $P(A\cup B)-P(B)=P(A)-P(AB)$ ✓. $\blacksquare$ ¦ $A\cup B=A\cup BA^c$ and $B=AB\cup BA^c$, both disjoint. Subtract: $P(A\cup B)-P(B)=P(A)-P(AB)$ ✓. $\blacksquare$
. **Batas berlakunya:** $P(A)=0$ nggak berarti $A$ mustahil. Titik tertentu di sebuah ruas garis berpeluang 0, tapi **salah satu** titik pasti terpilih. ¦ **Where it stops:** $P(A)=0$ does not mean that $A$ is impossible. A given point of a segment has probability 0, yet **some** point is certain to be chosen.
}
. Akibat yang paling sering dipakai: $P(\bigcup A_i)\le\sum P(A_i)$, batas gabungan. Ia nggak butuh tahu apa pun soal hubungan antar kejadian. ¦ The most used consequence: $P(\bigcup A_i)\le\sum P(A_i)$, the union bound. It needs no knowledge of how the events are related.
{= Lempar koin yang adil sampai muncul gambar. Berapa peluang banyaknya lemparan genap? ¦ Toss a fair coin until heads comes up. What is the probability that the number of tosses is even?
. $\Omega=\{1,2,3,\dots\}$ dengan $P(n)=2^{-n}$. Aturan ketiga: $\sum_k2^{-2k}=\frac{1/4}{1-1/4}=\frac13$. ¦ $\Omega=\{1,2,3,\dots\}$ with $P(n)=2^{-n}$. The third rule: $\sum_k2^{-2k}=\frac{1/4}{1-1/4}=\frac13$.
. Cek: ganjil harus dua kali lebih mungkin (genap berarti "gagal sekali, lalu ganjil"). $\frac23+\frac13=1$ ✓. ¦ Check: odd must be twice as likely (even means "fail once, then odd"). $\frac23+\frac13=1$ ✓.
}
# Limit di dalam peluang ¦ Limits inside a probability
{! (Kontinuitas) Kalau $A_1\subset A_2\subset\dots$, maka $P\big(\bigcup A_n\big)=\lim P(A_n)$. ¦ (Continuity) If $A_1\subset A_2\subset\dots$, then $P\big(\bigcup A_n\big)=\lim P(A_n)$.
. **Asumsi:** aturan ketiga untuk tak hingga banyak kejadian. ¦ **Assumption:** the third rule for infinitely many events.
. Potong jadi kulit yang terpisah: $B_1=A_1$, $B_n=A_nA_{n-1}^c$. Gabungan $n$ kulit pertama adalah $A_n$, dan gabungan semuanya $\bigcup A_n$ ✓. ¦ Cut into disjoint shells: $B_1=A_1$, $B_n=A_nA_{n-1}^c$. The first $n$ shells make up $A_n$, and all of them make up $\bigcup A_n$ ✓.
. $P(\bigcup A_n)=\sum_{i=1}^\infty P(B_i)=\lim_n\sum_{i=1}^nP(B_i)=\lim_nP(A_n)$ ✓. $\blacksquare$ ¦ $P(\bigcup A_n)=\sum_{i=1}^\infty P(B_i)=\lim_n\sum_{i=1}^nP(B_i)=\lim_nP(A_n)$ ✓. $\blacksquare$
. **Batas berlakunya:** ini cuma untuk kejadian yang membesar (atau mengecil). Untuk urutan sembarang, limit $P(A_n)$ bisa nggak ada. ¦ **Where it stops:** only for growing (or shrinking) events. For arbitrary sequences the limit of $P(A_n)$ need not exist.
}
{! Nggak ada cara memilih bilangan bulat positif "secara merata". ¦ There is no way to choose a positive whole number "uniformly".
. **Asumsi:** merata berarti tiap bilangan berpeluang sama, $c$. ¦ **Assumption:** uniform means that each number has the same probability $c$.
. $1=P(\Omega)=\sum_{n=1}^\infty c$. Kalau $c=0$ jumlahnya 0, kalau $c>0$ jumlahnya tak hingga. Nggak pernah 1 ✓. $\blacksquare$ ¦ $1=P(\Omega)=\sum_{n=1}^\infty c$. If $c=0$ the sum is 0, if $c>0$ it is infinite. Never 1 ✓. $\blacksquare$
. **Batas berlakunya:** kalimat seperti "separuh dari semua bilangan itu genap" berarti sesuatu yang lain: limit dari $\{1,\dots,N\}$ untuk $N\to\infty$. ¦ **Where it stops:** a sentence like "half of all numbers are even" means something else: a limit of $\{1,\dots,N\}$ as $N\to\infty$.
}
# Peluang sebagai luas ¦ Probability as area
. Kalau hasilnya sebuah titik di bidang yang "merata", peluang sebuah daerah adalah luasnya dibagi luas seluruhnya. Banyak soal jadi satu gambar. ¦ If the outcome is a "uniform" point in the plane, the probability of a region is its area divided by the whole area. Many problems become one picture.
{= Dua orang datang di waktu acak antara jam 12 dan 13, dan masing-masing mau menunggu 15 menit. Peluang mereka bertemu? ¦ Two people arrive at random times between 12 and 1, and each will wait for 15 minutes. The probability that they meet?
. Titik $(x,y)$ di persegi $60\times60$. Mereka bertemu kalau $|x-y|\le15$. Yang gagal: dua segitiga siku-siku dengan kaki 45. ¦ A point $(x,y)$ in a $60\times60$ square. They meet if $|x-y|\le15$. The failures are two right triangles with legs 45.
. $1-\left(\frac{45}{60}\right)^2=\frac7{16}=0.4375$. Menunggu seperempat jam memberi hampir separuh ✓. ¦ $1-\left(\frac{45}{60}\right)^2=\frac7{16}=0.4375$. Waiting a quarter of the time gives almost a half ✓.
}
& pr-temu Peluang bertemu terhadap lamanya jendela waktu, untuk waktu tunggu yang kamu pilih. ¦ The probability of meeting against the length of the time window, for a waiting time of your choice.
{= Sebuah tongkat dipatahkan di dua titik acak. Peluang ketiga potongannya bisa jadi segitiga? ¦ A stick is broken at two random points. The probability that the three pieces form a triangle?
. Syaratnya: nggak ada potongan yang lebih dari $\frac12$. Dengan titik $x<y$: $x<\frac12$, $y>\frac12$, dan $y-x<\frac12$. ¦ The condition: no piece exceeds $\frac12$. With points $x<y$: $x<\frac12$, $y>\frac12$ and $y-x<\frac12$.
. Di segitiga $x<y$ yang luasnya $\frac12$, daerah itu segitiga berluas $\frac18$. Peluangnya $\frac14$ ✓. ¦ In the triangle $x<y$ of area $\frac12$ this region is a triangle of area $\frac18$. The probability is $\frac14$ ✓.
}
# Tantangan ¦ Challenges
{ (Paradoks Bertrand) "Ambil tali busur acak di sebuah lingkaran. Berapa peluang ia lebih panjang dari sisi segitiga sama sisi di dalamnya?" Tunjukkan bahwa $\frac13$, $\frac12$, dan $\frac14$ semuanya bisa dibela. ¦ (Bertrand's paradox) "Take a random chord of a circle. What is the probability that it is longer than the side of the inscribed equilateral triangle?" Show that $\frac13$, $\frac12$ and $\frac14$ can all be defended.
. **Dua ujung acak:** ujung pertama jadi sudut segitiga. Ujung kedua harus jatuh di busur di seberangnya, sepertiga lingkaran: $\frac13$. ¦ **Two random ends:** the first end is a corner of the triangle. The second must fall in the arc opposite, a third of the circle: $\frac13$.
. **Jarak acak dari pusat:** tali busurnya lebih panjang kalau jaraknya kurang dari $\frac r2$: $\frac12$. **Titik tengah acak di cakram:** titik tengahnya harus di cakram berjari-jari $\frac r2$: $\frac14$. ¦ **A random distance from the centre:** the chord is longer if the distance is less than $\frac r2$: $\frac12$. **A random midpoint in the disc:** it must lie in the disc of radius $\frac r2$: $\frac14$.
. Nggak ada yang salah hitung. "Acak" belum menentukan $P$, dan soalnya belum lengkap sebelum $P$-nya ditulis. $\blacksquare$ ¦ Nobody miscalculated. "Random" does not yet fix $P$, and the problem is incomplete until $P$ has been written down. $\blacksquare$
}
{ (Topi yang tertukar) $n$ orang mengambil topi secara acak. Berapa peluang **nggak ada** yang mendapat topinya sendiri, dan ke mana ia menuju? ¦ (Mixed-up hats) $n$ people take hats at random. What is the probability that **nobody** gets their own, and where does it tend?
. Perluasan rumus gabungan (induksi pada banyaknya kejadian): $P(\bigcup A_i)=\sum P(A_i)-\sum P(A_iA_j)+\dots$. Untuk $k$ orang tertentu, $P=\frac{(n-k)!}{n!}$, dan ada $\binom nk$ pilihan, jadi suku ke-$k$ adalah $\frac{(-1)^{k+1}}{k!}$. ¦ The extended union formula (by induction on the number of events): $P(\bigcup A_i)=\sum P(A_i)-\sum P(A_iA_j)+\dots$. For $k$ given people $P=\frac{(n-k)!}{n!}$, and there are $\binom nk$ choices, so the $k$-th term is $\frac{(-1)^{k+1}}{k!}$.
. Jawabannya $\sum_{k=0}^n\frac{(-1)^k}{k!}\to e^{-1}=0.3679$. Untuk $n=5$ sudah $\frac{44}{120}=0.3667$. Sepuluh orang atau sejuta orang, hampir sama. $\blacksquare$ ¦ The answer is $\sum_{k=0}^n\frac{(-1)^k}{k!}\to e^{-1}=0.3679$. For $n=5$ it is already $\frac{44}{120}=0.3667$. Ten people or a million, almost the same. $\blacksquare$
}
{ (Olimpiade) Bidang dipenuhi ubin persegi bersisi 1. Sebuah persegi bersisi 1 dijatuhkan dengan letak dan sudut acak. Peluang ia nggak menutupi satu pun titik sudut ubin? ¦ (Olympiad) The plane is covered with unit square tiles. A unit square is dropped with random position and angle. What is the probability that it covers no corner of a tile?
. Sumber: [Putnam 2021 B1](https://kskedlaya.org/putnam-archive/2021.pdf), ditulis ulang. ¦ Source: [Putnam 2021 B1](https://kskedlaya.org/putnam-archive/2021.pdf), rewritten.
. Pusatnya merata di satu ubin, sudutnya $\theta$ merata di $(0,\frac\pi2)$. Lihat dari persegi yang jatuh: titik-titik sudut ubin membentuk kisi miring, dan satu titik ada di dalam persegi kecuali pusatnya jauh dari semua sudut ubin. ¦ Its centre is uniform in one tile and its angle $\theta$ uniform in $(0,\frac\pi2)$. A tile corner lies inside the square unless the centre is far from all corners of the tile.
. Untuk $\theta$ tetap, persegi miring menutupi lebar $\sin\theta+\cos\theta$. Pusat yang aman membentuk persegi miring dengan sisi $\sin\theta+\cos\theta-1$ di tengah ubin. ¦ For fixed $\theta$ the tilted square has width $\sin\theta+\cos\theta$. The safe centres form a tilted square of side $\sin\theta+\cos\theta-1$ in the middle of the tile.
. $\frac2\pi\int_0^{\pi/2}(\sin\theta+\cos\theta-1)^2d\theta=\frac2\pi\left(\pi+1-4\right)=2-\frac6\pi=0.0901$. $\blacksquare$ ¦ $\frac2\pi\int_0^{\pi/2}(\sin\theta+\cos\theta-1)^2d\theta=\frac2\pi\left(\pi+1-4\right)=2-\frac6\pi=0.0901$. $\blacksquare$
}
? $P(A)=0.7$ dan $P(B)=0.6$. Berapa paling kecil $P(AB)$? ¦ $P(A)=0.7$ and $P(B)=0.6$. The smallest possible $P(AB)$?
+ 0.3
- 0.42
- 0
- 0.1
^ $P(AB)=P(A)+P(B)-P(A\cup B)\ge1.3-1$. ¦ $P(AB)=P(A)+P(B)-P(A\cup B)\ge1.3-1$.
? Tiga kejadian masing-masing berpeluang 0.02. Tanpa info lain, apa yang pasti soal gabungannya? ¦ Three events have probability 0.02 each. Without more information, what is certain about their union?
+ Paling banyak 0.06 ¦ At most 0.06
- Tepat 0.06 ¦ Exactly 0.06
- $1-0.98^3$
- Paling sedikit 0.06 ¦ At least 0.06
^ Batas gabungan. Yang $1-0.98^3$ butuh kebebasan. ¦ The union bound. The value $1-0.98^3$ needs independence.
? Titik acak di cakram berjari-jari 1. Peluang jaraknya ke pusat lebih dari 0.9? ¦ A random point in a disc of radius 1. The probability that it is more than 0.9 from the centre?
+ 0.19
- 0.1
- 0.81
- 0.01
^ Luas: $1-0.81$. ¦ Area: $1-0.81$.
? Kejadian berpeluang 0 berarti? ¦ An event with probability 0 is?
+ Bisa saja terjadi ¦ Possible all the same
- Pasti himpunan kosong ¦ Always the empty set
- Nggak pernah diamati ¦ Never observed
- Kesalahan model ¦ A mistake in the model
^ Tiap titik di ruas garis punya peluang 0. ¦ Every single point of a segment has probability 0.
? Kenapa aturan ketiga nggak boleh dipakai untuk semua titik di $[0,1]$ sekaligus? ¦ Why can the third rule not be used for all points of $[0,1]$ together?
+ Titiknya nggak bisa didaftar satu per satu ¦ The points cannot be listed one by one
- Titiknya saling bertumpuk ¦ The points overlap
- Jumlahnya berhingga ¦ There are finitely many
- Peluang tiap titik negatif ¦ Each point has negative probability
^ Kalau boleh, $1=\sum0=0$. ¦ If it could, $1=\sum0=0$.
? Dadu dilempar sampai muncul 6. Peluang banyaknya lemparan genap? ¦ A die is thrown until a 6 comes. The probability that the number of throws is even?
+ $\frac5{11}$
- $\frac12$
- $\frac6{11}$
- $\frac56$
^ Genap $=\frac56\cdot$ ganjil, dan keduanya berjumlah 1. ¦ Even $=\frac56\cdot$ odd, and they add up to 1.
`),
lesson('pr-bayes', 'pr-awal', 'Peluang bersyarat dan Bayes ¦ Conditional probability and Bayes', 'Info baru memperkecil dunia. Membalik arah syaratnya adalah kesalahan paling mahal di bidang ini. ¦ New information makes the world smaller. Turning the condition around is the most expensive mistake in the subject.', String.raw`
. Sebuah tes medis yang 99% akurat bilang kamu sakit. Seberapa besar peluang kamu benar-benar sakit? Banyak dokter menjawab 99%. Jawaban yang benar bisa 20%. ¦ A medical test that is 99% accurate says you are ill. How likely is it that you really are? Many doctors answer 99%. The right answer can be 20%.
# Dunia yang mengecil ¦ A smaller world
. Kalau kamu tahu $B$ terjadi, cuma $B$ yang tersisa. Ukur ulang di dalamnya: ¦ If you know that $B$ happened, only $B$ is left. Measure again inside it:
= P(A\mid B)=\frac{P(AB)}{P(B)},\qquad P(B)>0
. Dengan $B$ tetap, $P(\cdot\mid B)$ memenuhi ketiga [aksioma](#/math/lessons/pr-aksioma). Jadi semua rumus peluang berlaku lagi di dalam syarat. ¦ With $B$ fixed, $P(\cdot\mid B)$ satisfies all three [axioms](#/math/lessons/pr-aksioma). So every formula of probability holds again inside a condition.
{! (Peluang total dan Bayes) Kalau $B_1,B_2,\dots$ terpisah dan bersama memenuhi $\Omega$, maka $P(A)=\sum_iP(A\mid B_i)P(B_i)$ dan $P(B_k\mid A)=\frac{P(A\mid B_k)P(B_k)}{\sum_iP(A\mid B_i)P(B_i)}$. ¦ (Total probability and Bayes) If $B_1,B_2,\dots$ are disjoint and fill $\Omega$, then $P(A)=\sum_iP(A\mid B_i)P(B_i)$ and $P(B_k\mid A)=\frac{P(A\mid B_k)P(B_k)}{\sum_iP(A\mid B_i)P(B_i)}$.
. **Asumsi:** semua $P(B_i)>0$, dan untuk Bayes $P(A)>0$. ¦ **Assumption:** all $P(B_i)>0$, and for Bayes $P(A)>0$.
. $A=\bigcup_iAB_i$, dan potongannya terpisah. Aturan ketiga: $P(A)=\sum P(AB_i)=\sum P(A\mid B_i)P(B_i)$ ✓. ¦ $A=\bigcup_iAB_i$, and the pieces are disjoint. The third rule: $P(A)=\sum P(AB_i)=\sum P(A\mid B_i)P(B_i)$ ✓.
. $P(AB_k)$ bisa dihitung dari dua arah: $P(B_k\mid A)P(A)=P(A\mid B_k)P(B_k)$. Bagi dengan $P(A)$ ✓. $\blacksquare$ ¦ $P(AB_k)$ can be computed from both sides: $P(B_k\mid A)P(A)=P(A\mid B_k)P(B_k)$. Divide by $P(A)$ ✓. $\blacksquare$
. **Batas berlakunya:** kalau ada kemungkinan yang lupa ditulis di antara $B_i$, semua peluangnya terlalu besar. Rumusnya nggak akan memberi tahu. ¦ **Where it stops:** if you forgot a possibility among the $B_i$, all probabilities come out too large. The formula will not tell you.
}
@ pr-pohon Pohon untuk tes medis: kalikan sepanjang cabang, lalu bandingkan dua daun yang positif. ¦ A tree for the medical test: multiply along the branches, then compare the two positive leaves.
{= 0.5% orang sakit. Tesnya menemukan 99% dari yang sakit, dan salah menuduh 2% dari yang sehat. Hasilmu positif. Peluang kamu sakit? ¦ 0.5% of people are ill. The test finds 99% of the ill and wrongly accuses 2% of the healthy. You test positive. The probability that you are ill?
. Dari 100000 orang: 500 sakit, 495 di antaranya positif. 99500 sehat, 1990 di antaranya positif juga. ¦ Out of 100000 people: 500 are ill, 495 of them positive. 99500 are healthy, and 1990 of them are positive too.
. $\frac{495}{495+1990}=0.1992$. Yang sehat begitu banyak, sampai kesalahan 2% itu menang jumlah ✓. ¦ $\frac{495}{495+1990}=0.1992$. There are so many healthy people that their 2% of errors wins by numbers ✓.
}
& pr-tes Peluang sakit setelah hasil positif, terhadap bagian penduduk yang sakit. Geser persentase tuduhan salahnya. ¦ The probability of being ill after a positive test, against the share of the population that is. Move the percentage of false alarms.
# Bentuk taruhan ¦ The odds form
{! Kalau bukti $E_1,\dots,E_n$ saling bebas **di dalam** $H$ dan juga di dalam $H^c$, maka $\frac{P(H\mid E_1\cdots E_n)}{P(H^c\mid E_1\cdots E_n)}=\frac{P(H)}{P(H^c)}\prod_{i}\frac{P(E_i\mid H)}{P(E_i\mid H^c)}$. ¦ If the pieces of evidence $E_1,\dots,E_n$ are independent **within** $H$ and also within $H^c$, then $\frac{P(H\mid E_1\cdots E_n)}{P(H^c\mid E_1\cdots E_n)}=\frac{P(H)}{P(H^c)}\prod_{i}\frac{P(E_i\mid H)}{P(E_i\mid H^c)}$.
. **Asumsi:** $P(E_1\cdots E_n\mid H)=\prod P(E_i\mid H)$, begitu juga untuk $H^c$. ¦ **Assumption:** $P(E_1\cdots E_n\mid H)=\prod P(E_i\mid H)$, and likewise for $H^c$.
. Tulis Bayes untuk $H$ dan untuk $H^c$, lalu bagi. Penyebut $P(E_1\cdots E_n)$ sama, jadi hilang ✓. Masukkan asumsinya ✓. $\blacksquare$ ¦ Write Bayes for $H$ and for $H^c$ and divide. The denominator $P(E_1\cdots E_n)$ is the same and cancels ✓. Put in the assumption ✓. $\blacksquare$
. **Batas berlakunya:** dua tes yang salah karena **sebab yang sama** nggak bebas. Mengulang tes yang sama ke orang yang sama bisa hampir nggak menambah bukti. ¦ **Where it stops:** two tests that err for the **same reason** are not independent. Repeating the same test on the same person may add almost no evidence.
}
. Jadi bukti bekerja dengan mengalikan. Tes tadi punya nisbah $\frac{0.99}{0.02}=49.5$. Taruhan awal $\frac1{199}$ jadi $\frac{49.5}{199}=0.249$. Tes kedua yang bebas: $0.249\cdot49.5=12.3$, jadi peluangnya $\frac{12.3}{13.3}=0.925$. Nisbah yang sama memutuskan bit di [penerima digital](#/signals/lessons/in-uji). ¦ So evidence works by multiplication. The test above has the ratio $\frac{0.99}{0.02}=49.5$. Prior odds of $\frac1{199}$ become $\frac{49.5}{199}=0.249$. A second independent test: $0.249\cdot49.5=12.3$, so the probability is $\frac{12.3}{13.3}=0.925$. The same ratio decides bits in a [digital receiver](#/signals/lessons/in-uji).
# Paradoks ¦ Paradoxes
{= (Monty Hall) Tiga pintu, satu mobil. Kamu pilih pintu 1. Pembawa acara **yang tahu isinya** membuka pintu 3: kambing. Pindah ke pintu 2? ¦ (Monty Hall) Three doors, one car. You choose door 1. The host, **who knows**, opens door 3: a goat. Switch to door 2?
. Kalau mobilnya di 1, ia membuka 3 dengan peluang $\frac12$. Di 2: pasti 3. Di 3: nggak pernah. ¦ If the car is behind 1, he opens 3 with probability $\frac12$. Behind 2: certainly 3. Behind 3: never.
. $P(2\mid\text{buka }3)=\frac{1}{\frac12+1+0}=\frac23$. Pindah ✓. ¦ $P(2\mid\text{opens }3)=\frac{1}{\frac12+1+0}=\frac23$. Switch ✓.
. Kalau ia membuka pintu **secara asal** dan kebetulan kambing, nisbahnya $\frac12:\frac12$ dan pindah nggak ada gunanya. Yang jadi bukti adalah **cara** info itu sampai. ¦ If he opened a door **blindly** and it happened to be a goat, the ratio is $\frac12:\frac12$ and switching is pointless. The evidence lies in **how** the information came about.
}
. Paradoks Simpson: pengobatan bisa kalah secara total padahal menang di tiap kelompok. Data batu ginjal yang terkenal (Charig dkk., 1986): ¦ Simpson's paradox: a treatment can lose overall although it wins in every group. The famous kidney stone data (Charig et al., 1986):
| ¦ | A ¦ A | B ¦ B
| Batu kecil ¦ Small stones | 81/87 = 93% ¦ 81/87 = 93% | 234/270 = 87% ¦ 234/270 = 87%
| Batu besar ¦ Large stones | 192/263 = 73% ¦ 192/263 = 73% | 55/80 = 69% ¦ 55/80 = 69%
| Semua ¦ All | 273/350 = 78% ¦ 273/350 = 78% | 289/350 = 83% ¦ 289/350 = 83%
. Nggak ada yang salah hitung. A lebih sering diberikan ke kasus yang berat, dan rumus peluang total memakai **bobot yang berbeda** untuk A dan B. ¦ No arithmetic is wrong. A was given more often to the hard cases, and the total probability formula uses **different weights** for A and B.
# Tantangan ¦ Challenges
{ (Anak hari Selasa) Seseorang punya dua anak. Kamu tahu paling sedikit satu di antaranya anak laki-laki yang lahir hari Selasa. Peluang keduanya laki-laki? ¦ (The Tuesday child) Someone has two children. You know that at least one is a boy born on a Tuesday. The probability that both are boys?
. Tiap anak punya $2\cdot7=14$ jenis yang sama mungkin. Pasangan dengan paling sedikit satu "laki-laki Selasa": $14^2-13^2=27$. ¦ Each child is one of $2\cdot7=14$ equally likely kinds. Pairs with at least one "Tuesday boy": $14^2-13^2=27$.
. Yang keduanya laki-laki: $7^2-6^2=13$. Jawabannya $\frac{13}{27}=0.481$. Tanpa "Selasa" jawabannya $\frac13$. ¦ Both boys: $7^2-6^2=13$. The answer is $\frac{13}{27}=0.481$. Without "Tuesday" it is $\frac13$.
. Makin khusus cirinya, makin dekat ke $\frac12$: ciri itu hampir menunjuk satu anak tertentu. (Ini mengandaikan kamu **bertanya** apakah ada anak seperti itu.) $\blacksquare$ ¦ The more special the feature, the closer to $\frac12$: it almost points at one particular child. (This assumes that you **asked** whether there is such a child.) $\blacksquare$
}
{ (Kursi pesawat) 100 penumpang naik satu per satu. Yang pertama duduk di kursi acak. Yang lain duduk di kursinya sendiri kalau kosong, kalau nggak di kursi acak. Peluang yang terakhir mendapat kursinya? ¦ (The aeroplane) 100 passengers board one by one. The first sits in a random seat. Each other takes their own seat if it is free, otherwise a random one. The probability that the last gets their own?
. Saat yang terakhir masuk, satu kursi tersisa: kursi 1 atau kursi 100. Kursi $j$ dengan $2\le j\le99$ pasti sudah terisi, karena penumpang $j$ akan mengambilnya kalau masih kosong. ¦ When the last one boards, one seat is left: seat 1 or seat 100. A seat $j$ with $2\le j\le99$ is surely taken, since passenger $j$ would have taken it if free.
. Tiap kali seseorang memilih acak, kursi 1 dan kursi 100 sama mungkin. Jadi yang diambil lebih dulu di antara keduanya sama mungkin: $\frac12$. $\blacksquare$ ¦ Every time someone chooses at random, seats 1 and 100 are equally likely. So which of the two is taken first is equally likely too: $\frac12$. $\blacksquare$
}
{ (Kendi Pólya) Kendi berisi $r$ bola merah dan $b$ biru. Ambil satu, kembalikan bersama $c$ bola sewarna. Buktikan peluang pengambilan ke-$n$ merah selalu $\frac r{r+b}$. ¦ (Pólya's urn) An urn holds $r$ red and $b$ blue balls. Draw one, return it with $c$ more of its colour. Prove that the $n$-th draw is red with probability $\frac r{r+b}$, always.
. Peluang satu urutan warna dengan $k$ merah dari $n$: pembilangnya $r(r+c)\cdots(r+(k-1)c)\cdot b(b+c)\cdots$, penyebutnya $(r+b)(r+b+c)\cdots$. **Urutannya nggak berpengaruh**, cuma banyaknya. ¦ The probability of one sequence of colours with $k$ reds in $n$: numerator $r(r+c)\cdots(r+(k-1)c)\cdot b(b+c)\cdots$, denominator $(r+b)(r+b+c)\cdots$. **The order does not matter**, only the count.
. Jadi menukar pengambilan ke-1 dan ke-$n$ nggak mengubah peluang apa pun. $P(\text{ke-}n\text{ merah})=P(\text{ke-}1\text{ merah})=\frac r{r+b}$. $\blacksquare$ ¦ So swapping draws 1 and $n$ changes no probability. $P(n\text{th red})=P(\text{1st red})=\frac r{r+b}$. $\blacksquare$
}
? $P(A\mid B)=P(B\mid A)$ berlaku kapan (dengan $P(AB)>0$)? ¦ When does $P(A\mid B)=P(B\mid A)$ hold (with $P(AB)>0$)?
+ Kalau $P(A)=P(B)$ ¦ If $P(A)=P(B)$
- Selalu ¦ Always
- Nggak pernah ¦ Never
- Cuma kalau $A$ dan $B$ bebas ¦ Only if $A$ and $B$ are independent
^ Pembilangnya sama, penyebutnya $P(B)$ lawan $P(A)$. ¦ The numerators agree, the denominators are $P(B)$ and $P(A)$.
? Taruhan awal 1 : 9. Sebuah bukti 27 kali lebih mungkin kalau $H$ benar. Peluang $H$ sekarang? ¦ Prior odds 1 : 9. A piece of evidence is 27 times likelier if $H$ is true. The probability of $H$ now?
+ 0.75
- 0.9
- 0.27
- 3
^ Taruhannya $27:9=3:1$. ¦ The odds are $27:9=3:1$.
? Pabrik 1 membuat 60% chip dengan cacat 1%, pabrik 2 sisanya dengan cacat 4%. Sebuah chip cacat. Peluang dari pabrik 2? ¦ Plant 1 makes 60% of the chips with 1% defects, plant 2 the rest with 4%. A chip is defective. The probability that it came from plant 2?
+ $\frac8{11}$
- $\frac45$
- $\frac25$
- $\frac3{11}$
^ $0.4\cdot4=1.6$ lawan $0.6\cdot1=0.6$. ¦ $0.4\cdot4=1.6$ against $0.6\cdot1=0.6$.
? Tes dengan tuduhan salah 0% memberi hasil positif. Peluang sakit? ¦ A test with 0% false alarms comes back positive. The probability of illness?
+ 1
- Sama dengan sebelum tes ¦ The same as before the test
- Tergantung bagian yang sakit ¦ It depends on the share of ill people
- 0.99
^ Nggak ada orang sehat yang positif. ¦ No healthy person is positive.
? Dua kartu diambil tanpa dikembalikan dari 52. Peluang keduanya as? ¦ Two cards are drawn from 52 without replacement. The probability of two aces?
+ $\frac1{221}$
- $\frac1{169}$
- $\frac1{26}$
- $\frac1{663}$
^ $\frac4{52}\cdot\frac3{51}$. ¦ $\frac4{52}\cdot\frac3{51}$.
? Apa yang membuat paradoks Simpson mungkin? ¦ What makes Simpson's paradox possible?
+ Kelompoknya terbagi nggak sama di antara kedua pengobatan ¦ The groups are divided unequally between the treatments
- Datanya terlalu sedikit ¦ There is too little data
- Peluang bersyarat bisa lebih dari 1 ¦ Conditional probabilities can exceed 1
- Kesalahan pembulatan ¦ Rounding errors
^ Bobot di rumus peluang total berbeda. ¦ The weights in the total probability formula differ.
`),
lesson('pr-bebas', 'pr-awal', 'Kebebasan dan pencacahan ¦ Independence and counting', 'Kapan peluang boleh dikalikan, dan cara menghitung tanpa mendaftar. ¦ When probabilities may be multiplied, and how to count without listing.', String.raw`
. Mengalikan peluang itu mudah dan sering dilakukan tanpa izin. Satu perkalian yang nggak sah bisa memenjarakan orang atau menjatuhkan bank. Jadi mulai dari definisinya. ¦ Multiplying probabilities is easy and often done without permission. One illegal multiplication can put people in prison or bring down a bank. So start from the definition.
# Bebas ¦ Independent
= P(AB)=P(A)P(B)
. Kalau $P(B)>0$ itu sama dengan $P(A\mid B)=P(A)$: tahu $B$ nggak mengubah apa-apa soal $A$. Bebas **bukan** terpisah. Kejadian yang terpisah justru sangat bergantung: kalau yang satu terjadi, yang lain pasti nggak. ¦ If $P(B)>0$ this is the same as $P(A\mid B)=P(A)$: knowing $B$ changes nothing about $A$. Independent is **not** disjoint. Disjoint events depend on each other strongly: if one happens, the other certainly does not.
{! Kalau $A$ dan $B$ bebas, maka $A$ dan $B^c$ juga bebas. ¦ If $A$ and $B$ are independent, so are $A$ and $B^c$.
. **Asumsi:** $P(AB)=P(A)P(B)$. ¦ **Assumption:** $P(AB)=P(A)P(B)$.
. $P(AB^c)=P(A)-P(AB)=P(A)\big(1-P(B)\big)=P(A)P(B^c)$ ✓. $\blacksquare$ ¦ $P(AB^c)=P(A)-P(AB)=P(A)\big(1-P(B)\big)=P(A)P(B^c)$ ✓. $\blacksquare$
}
. Untuk lebih dari dua kejadian, "bebas" berarti rumus perkaliannya berlaku untuk **tiap** pilihan dari mereka. Berpasangan saja nggak cukup. ¦ For more than two events, "independent" means that the product formula holds for **every** selection of them. Pairs are not enough.
{! (Bebas berpasangan belum tentu bebas) Dua bit acak yang adil $X,Y$, dan $Z=X\oplus Y$. Tiap pasangan bebas, tapi ketiganya nggak. ¦ (Pairwise is not enough) Two fair random bits $X,Y$, and $Z=X\oplus Y$. Each pair is independent, the three are not.
. **Asumsi:** keempat nilai $(X,Y)$ sama mungkin. ¦ **Assumption:** the four values of $(X,Y)$ are equally likely.
. $P(X=1,Z=1)=P(X=1,Y=0)=\frac14=\frac12\cdot\frac12$, dan nilai lainnya sama caranya ✓. Begitu juga $Y$ dan $Z$. ¦ $P(X=1,Z=1)=P(X=1,Y=0)=\frac14=\frac12\cdot\frac12$, and the other values likewise ✓. The same for $Y$ and $Z$.
. Tapi $P(X=Y=Z=1)=0$, bukan $\frac18$: dua yang pertama menentukan yang ketiga ✓. $\blacksquare$ ¦ But $P(X=Y=Z=1)=0$, not $\frac18$: the first two determine the third ✓. $\blacksquare$
. **Batas berlakunya:** untuk **variansi** jumlah, berpasangan sudah cukup. [Materi berikutnya](#/math/lessons/pr-gabungan) memakainya. Itulah juga cara kerja bit paritas di [RAID](#/chips/lessons/al-andal). ¦ **Where it stops:** for the **variance** of a sum, pairs are enough. [A later lesson](#/math/lessons/pr-gabungan) uses that. It is also how parity works in [RAID](#/chips/lessons/al-andal).
}
{= Sinyal harus lewat A, lalu salah satu dari B1 atau B2, lalu C. Tiap bagian bekerja dengan peluang 0.9, 0.8, 0.8, 0.95, saling bebas. ¦ A signal must pass A, then one of B1 or B2, then C. The parts work with probability 0.9, 0.8, 0.8, 0.95, independently.
. Yang paralel: gagal kalau keduanya gagal, $1-0.2^2=0.96$. Seluruhnya $0.9\cdot0.96\cdot0.95=0.8208$ ✓. ¦ In parallel: fails if both fail, $1-0.2^2=0.96$. In all $0.9\cdot0.96\cdot0.95=0.8208$ ✓.
. Kalau B1 dan B2 mati oleh satu lonjakan listrik yang sama, angka 0.96 itu bohong. ¦ If B1 and B2 die from the same power surge, the 0.96 is a lie.
}
# Menghitung tanpa mendaftar ¦ Counting without listing
. Kalau semua hasil sama mungkin, peluang adalah pembagian dua hitungan. Alatnya: urutan $n!$, pilihan $\binom nk=\frac{n!}{k!(n-k)!}$, dan pembagian ke beberapa kelompok $\frac{n!}{n_1!\,n_2!\cdots}$. ¦ If all outcomes are equally likely, a probability is a ratio of two counts. The tools: orders $n!$, choices $\binom nk=\frac{n!}{k!(n-k)!}$, and divisions into groups $\frac{n!}{n_1!\,n_2!\cdots}$.
{! (Binomial) Dalam $n$ percobaan yang saling bebas, masing-masing berhasil dengan peluang $p$, $P(k\text{ berhasil})=\binom nkp^k(1-p)^{n-k}$. Nilai yang paling mungkin adalah $\lfloor(n+1)p\rfloor$. ¦ (Binomial) In $n$ independent trials that each succeed with probability $p$, $P(k\text{ successes})=\binom nkp^k(1-p)^{n-k}$. The most likely value is $\lfloor(n+1)p\rfloor$.
. **Asumsi:** $p$ sama di tiap percobaan, dan semuanya bebas. ¦ **Assumption:** the same $p$ in every trial, and all independent.
. Satu urutan tertentu dengan $k$ berhasil punya peluang $p^k(1-p)^{n-k}$. Ada $\binom nk$ urutan seperti itu, dan mereka terpisah ✓. ¦ One given sequence with $k$ successes has probability $p^k(1-p)^{n-k}$. There are $\binom nk$ such sequences, and they are disjoint ✓.
. Nisbah berurutan: $\frac{P(k)}{P(k-1)}=\frac{(n-k+1)p}{k(1-p)}$, yang $\ge1$ persis kalau $k\le(n+1)p$. Jadi naik sampai situ, lalu turun ✓. $\blacksquare$ ¦ Neighbouring ratios: $\frac{P(k)}{P(k-1)}=\frac{(n-k+1)p}{k(1-p)}$, which is $\ge1$ exactly if $k\le(n+1)p$. So it rises up to there, then falls ✓. $\blacksquare$
. **Batas berlakunya:** kalau kamu mengambil **tanpa** mengembalikan, percobaannya nggak bebas, dan peluangnya $\binom Kk\binom{N-K}{n-k}/\binom Nn$ (hipergeometrik). ¦ **Where it stops:** if you draw **without** putting back, the trials are not independent, and the probability is $\binom Kk\binom{N-K}{n-k}/\binom Nn$ (hypergeometric).
}
& pr-binom Peluang binomial. Geser $p$, dan lihat puncaknya pindah. ¦ Binomial probabilities. Move $p$ and watch the peak travel.
{= Kanal membalik tiap bit dengan peluang 0.01. Kode memperbaiki satu kesalahan per 15 bit. Peluang sebuah blok tetap rusak? ¦ A channel flips each bit with probability 0.01. A code corrects one error per 15 bits. The probability that a block stays broken?
. $1-0.99^{15}-15\cdot0.01\cdot0.99^{14}=1-0.8601-0.1303=0.0096$. ¦ $1-0.99^{15}-15\cdot0.01\cdot0.99^{14}=1-0.8601-0.1303=0.0096$.
. Tanpa kode: $1-0.99^{11}=0.105$ untuk 11 bit isinya. Sebelas kali lebih baik ✓. ¦ Without a code: $1-0.99^{11}=0.105$ for its 11 data bits. Eleven times better ✓.
}
{= Sepuluh paket disebar acak ke 3 jalur. Peluang terbagi 4, 3, 3? ¦ Ten packets are spread at random over 3 routes. The probability of a split into 4, 3, 3?
. Untuk jalur tertentu yang mendapat 4: $\frac{10!}{4!\,3!\,3!}\cdot3^{-10}=\frac{4200}{59049}$. Tiga pilihan: $0.2134$ ✓. ¦ For a given route with 4: $\frac{10!}{4!\,3!\,3!}\cdot3^{-10}=\frac{4200}{59049}$. Three choices: $0.2134$ ✓.
. Pembagian yang paling rata pun cuma terjadi sekali dari lima. ¦ Even the most equal split happens only once in five times.
}
# Tantangan ¦ Challenges
{ (Ulang tahun) Berapa orang supaya peluang ada dua yang berulang tahun sama lebih dari $\frac12$? Beri rumus taksiran untuk $N$ hari. ¦ (Birthdays) How many people make it more likely than not that two share a birthday? Give an estimate for $N$ days.
. Semua berbeda: $\prod_{i=0}^{n-1}\left(1-\frac iN\right)\approx e^{-n(n-1)/2N}$ (pakai $1-x\approx e^{-x}$). Sama dengan $\frac12$ di $n\approx1.18\sqrt N$. ¦ All different: $\prod_{i=0}^{n-1}\left(1-\frac iN\right)\approx e^{-n(n-1)/2N}$ (using $1-x\approx e^{-x}$). It equals $\frac12$ at $n\approx1.18\sqrt N$.
. Untuk 365: 22 orang memberi 0.4757, dan 23 orang 0.5073. Hash 64 bit mulai bertabrakan di sekitar $5\cdot10^9$ kunci, bukan $10^{19}$. $\blacksquare$ ¦ For 365: 22 people give 0.4757 and 23 people 0.5073. A 64-bit hash starts to collide around $5\cdot10^9$ keys, not $10^{19}$. $\blacksquare$
}
{ (Olimpiade) Pilih acak $k$ bilangan berbeda dari $\{1,\dots,k+a\}$ sebagai $X$, dan terpisah dari itu $n$ bilangan berbeda dari $\{1,\dots,k+n+a\}$ sebagai $Y$. Buktikan $P(\min Y>\max X)$ nggak bergantung pada $a$. ¦ (Olympiad) Choose $k$ different numbers from $\{1,\dots,k+a\}$ at random as $X$ and, separately, $n$ different numbers from $\{1,\dots,k+n+a\}$ as $Y$. Prove that $P(\min Y>\max X)$ does not depend on $a$.
. Sumber: [IMC 2021, soal 2](https://www.imc-math.org.uk/imc2021/imc2021-day1-questions.pdf), ditulis ulang. ¦ Source: [IMC 2021, problem 2](https://www.imc-math.org.uk/imc2021/imc2021-day1-questions.pdf), rewritten.
. Hitung pasangan yang bagus. Sebuah pasangan bagus adalah $n+k$ bilangan berbeda dari $\{1,\dots,k+n+a\}$, dengan $k$ yang terkecil jadi $X$. Yang terkecil itu otomatis $\le k+a$, karena $n$ bilangan di atasnya. Jadi ada $\binom{k+n+a}{n+k}$. ¦ Count the good pairs. A good pair is a set of $n+k$ different numbers from $\{1,\dots,k+n+a\}$ whose $k$ smallest form $X$. Those are automatically $\le k+a$, since $n$ numbers lie above. So there are $\binom{k+n+a}{n+k}$.
. $P=\frac{\binom{k+n+a}{n+k}}{\binom{k+a}k\binom{k+n+a}n}=\frac{(k+n+a)!}{(n+k)!\,a!}\cdot\frac{k!\,a!}{(k+a)!}\cdot\frac{n!\,(k+a)!}{(k+n+a)!}=\frac{n!\,k!}{(n+k)!}$. Semua $a$ hilang. $\blacksquare$ ¦ $P=\frac{\binom{k+n+a}{n+k}}{\binom{k+a}k\binom{k+n+a}n}=\frac{(k+n+a)!}{(n+k)!\,a!}\cdot\frac{k!\,a!}{(k+a)!}\cdot\frac{n!\,(k+a)!}{(k+n+a)!}=\frac{n!\,k!}{(n+k)!}$. Every $a$ is gone. $\blacksquare$
}
{ (Olimpiade) $n\ge4$ titik acak di lingkaran membentuk segi-$n$ cembung. Buktikan peluang paling sedikit satu sudutnya lancip adalah $\frac{n(n-2)}{2^{n-1}}$. ¦ (Olympiad) $n\ge4$ random points on a circle form a convex $n$-gon. Prove that at least one angle is acute with probability $\frac{n(n-2)}{2^{n-1}}$.
. Sumber: [Putnam 2005 A6](https://kskedlaya.org/putnam-archive/2005.pdf), ditulis ulang. ¦ Source: [Putnam 2005 A6](https://kskedlaya.org/putnam-archive/2005.pdf), rewritten.
. Sudut di $P$ lancip persis kalau semua titik lain ada di sebuah busur kurang dari setengah lingkaran yang nggak memuat $P$ (sudut keliling). Pilih dulu $n$ **garis tengah** acak, lalu untuk tiap garis pilih salah satu ujungnya: $2^n$ pilihan yang sama mungkin. ¦ The angle at $P$ is acute exactly if all other points lie in an arc shorter than half the circle that does not contain $P$ (inscribed angles). First choose $n$ random **diameters**, then one end of each: $2^n$ equally likely choices.
. Pilihan "setengah": $n$ ujung yang berurutan. Ada $2n$, dan dua titik di tepinya bersudut lancip. Pilihan bagus yang lain: ambil pilihan setengah, dan pindahkan satu titik yang **bukan** di tepi ke ujung seberangnya. Ada $2n(n-2)$ cara. ¦ "Half" choices: $n$ consecutive ends. There are $2n$ of them, and the two points at the edge have acute angles. The other good choices: take a half choice and move one point that is **not** at the edge to the opposite end. There are $2n(n-2)$ ways.
. Memindahkan titik kedua dari $q_1,q_2,\dots,q_n$ memberi hasil yang sama dengan memindahkan titik kedua dari belakang di $q_3,\dots,q_n,-q_1,-q_2$. Itu satu-satunya pengulangan, sebanyak $2n$. Jadi $2n+2n(n-2)-2n=2n(n-2)$ pilihan bagus dari $2^n$. $\blacksquare$ ¦ Moving the second point of $q_1,q_2,\dots,q_n$ gives the same result as moving the last but one of $q_3,\dots,q_n,-q_1,-q_2$. That is the only repetition, $2n$ times. So $2n+2n(n-2)-2n=2n(n-2)$ good choices out of $2^n$. $\blacksquare$
}
? $A$ dan $B$ terpisah, keduanya berpeluang positif. Apakah mereka bebas? ¦ $A$ and $B$ are disjoint, both with positive probability. Are they independent?
+ Nggak pernah ¦ Never
- Selalu ¦ Always
- Cuma kalau $P(A)=P(B)$ ¦ Only if $P(A)=P(B)$
- Tergantung ruang sampelnya ¦ It depends on the sample space
^ $P(AB)=0\ne P(A)P(B)$. ¦ $P(AB)=0\ne P(A)P(B)$.
? Peluang paling sedikit satu 6 dari 4 lemparan dadu? ¦ The probability of at least one 6 in 4 throws of a die?
+ 0.518
- 0.667
- 0.482
- 0.386
^ $1-\left(\frac56\right)^4$. ¦ $1-\left(\frac56\right)^4$.
? Berapa susunan huruf dari kata KATAK? ¦ How many arrangements do the letters of KATAK have?
+ 30
- 120
- 60
- 20
^ $\frac{5!}{2!\,2!}$. ¦ $\frac{5!}{2!\,2!}$.
? $n=19$, $p=0.35$. Banyaknya berhasil yang paling mungkin? ¦ $n=19$, $p=0.35$. The most likely number of successes?
+ 7 (dan 6 sama mungkinnya) ¦ 7 (and 6 is equally likely)
- 6.65
- 8
- 9
^ $(n+1)p=7$ bulat, jadi nisbahnya persis 1. ¦ $(n+1)p=7$ is whole, so the ratio is exactly 1.
? Dua tes otomatis masing-masing melewatkan sebuah bug dengan peluang 0.1. Kapan peluang keduanya melewatkan 0.01? ¦ Two automatic tests each miss a bug with probability 0.1. When is the probability that both miss it 0.01?
+ Kalau mereka gagal secara bebas ¦ If they fail independently
- Selalu ¦ Always
- Kalau mereka memeriksa hal yang sama ¦ If they check the same thing
- Kalau bugnya satu ¦ If there is one bug
^ Dua tes dengan titik buta yang sama tetap 0.1. ¦ Two tests with the same blind spot stay at 0.1.
? Dari 5 insinyur dan 4 dokter dipilih 3 orang. Peluang semuanya insinyur? ¦ From 5 engineers and 4 doctors 3 people are chosen. The probability that all are engineers?
+ $\frac5{42}$
- $\frac{125}{729}$
- $\frac59$
- $\frac1{12}$
^ $\binom53/\binom93=\frac{10}{84}$. ¦ $\binom53/\binom93=\frac{10}{84}$.
`),
lesson('pr-diskrit', 'pr-awal', 'Peubah acak diskrit ¦ Discrete random variables', 'Harapan selalu boleh dijumlahkan, bebas atau nggak. Satu kalimat itu menyelesaikan soal yang kelihatannya mustahil. ¦ Expectations may always be added, independent or not. That one sentence solves problems that look impossible.', String.raw`
. Peubah acak adalah **angka** yang ditentukan oleh hasil percobaan: fungsi $X:\Omega\to\mathbb R$. Kalau nilainya bisa didaftar, semuanya ada di tabel $p_X(x)=P(X=x)$, fungsi massa peluang (PMF). ¦ A random variable is a **number** fixed by the outcome of the experiment: a function $X:\Omega\to\mathbb R$. If its values can be listed, everything is in the table $p_X(x)=P(X=x)$, the probability mass function (PMF).
# Harapan ¦ Expectation
= E[X]=\sum_xx\,p_X(x),\qquad \operatorname{Var}X=E\big[(X-E[X])^2\big]=E[X^2]-E[X]^2
{! (Linearitas) $E[aX+bY]=aE[X]+bE[Y]$, **tanpa syarat apa pun** soal hubungan $X$ dan $Y$. ¦ (Linearity) $E[aX+bY]=aE[X]+bE[Y]$, with **no condition** on how $X$ and $Y$ are related.
. **Asumsi:** $\Omega$ bisa didaftar, dan $E|X|$, $E|Y|$ berhingga (supaya urutan penjumlahan boleh diubah). ¦ **Assumption:** $\Omega$ can be listed, and $E|X|$, $E|Y|$ are finite (so that the order of summation may be changed).
. Jumlahkan per hasil, bukan per nilai: $E[X]=\sum_{\omega}X(\omega)P(\omega)$, karena semua $\omega$ dengan $X(\omega)=x$ bersama menyumbang $x\,p_X(x)$ ✓. ¦ Add over outcomes, not over values: $E[X]=\sum_{\omega}X(\omega)P(\omega)$, because all $\omega$ with $X(\omega)=x$ together give $x\,p_X(x)$ ✓.
. $\sum_\omega\big(aX(\omega)+bY(\omega)\big)P(\omega)=a\sum X(\omega)P(\omega)+b\sum Y(\omega)P(\omega)$ ✓. $\blacksquare$ ¦ $\sum_\omega\big(aX(\omega)+bY(\omega)\big)P(\omega)=a\sum X(\omega)P(\omega)+b\sum Y(\omega)P(\omega)$ ✓. $\blacksquare$
. **Batas berlakunya:** untuk **perkalian** nggak begitu. $E[X\cdot X]\ne E[X]^2$, dan selisihnya persis variansi. ¦ **Where it stops:** this fails for **products**. $E[X\cdot X]\ne E[X]^2$, and the difference is precisely the variance.
}
. Resep yang kuat: pecah $X$ jadi jumlah **indikator**, peubah yang bernilai 1 kalau sesuatu terjadi dan 0 kalau nggak. $E$ dari indikator adalah peluangnya. ¦ A powerful recipe: split $X$ into a sum of **indicators**, variables that are 1 if something happens and 0 if not. The $E$ of an indicator is its probability.
{= $n$ orang mengambil topi secara acak. Rata-rata berapa yang mendapat topinya sendiri, dan berapa variansinya? ¦ $n$ people take hats at random. On average how many get their own, and with what variance?
. $E=\sum\frac1n=1$, untuk **tiap** $n$, padahal indikatornya saling bergantung. ¦ $E=\sum\frac1n=1$, for **every** $n$, although the indicators depend on each other.
. $E[X^2]=\sum_iE[I_i]+\sum_{i\ne j}E[I_iI_j]=1+n(n-1)\frac1{n(n-1)}=2$, jadi variansinya $2-1=1$ untuk $n\ge2$ ✓. ¦ $E[X^2]=\sum_iE[I_i]+\sum_{i\ne j}E[I_iI_j]=1+n(n-1)\frac1{n(n-1)}=2$, so the variance is $2-1=1$ for $n\ge2$ ✓.
}
# Menunggu ¦ Waiting
{! (Jumlah ekor) Kalau $X$ bernilai $0,1,2,\dots$, maka $E[X]=\sum_{k\ge1}P(X\ge k)$. Untuk menunggu keberhasilan pertama dengan peluang $p$: $E=\frac1p$ dan $\operatorname{Var}=\frac{1-p}{p^2}$. ¦ (Sum of tails) If $X$ takes values $0,1,2,\dots$, then $E[X]=\sum_{k\ge1}P(X\ge k)$. Waiting for the first success of probability $p$: $E=\frac1p$ and $\operatorname{Var}=\frac{1-p}{p^2}$.
. **Asumsi:** nilainya bulat dan nggak negatif. Percobaannya saling bebas dengan $p>0$ yang sama. ¦ **Assumption:** whole, non-negative values. The trials are independent with the same $p>0$.
. $X=\sum_{k\ge1}\mathbf 1[X\ge k]$, karena tepat $X$ dari indikator itu bernilai 1. Ambil harapannya ✓. ¦ $X=\sum_{k\ge1}\mathbf 1[X\ge k]$, because exactly $X$ of these indicators are 1. Take expectations ✓.
. Menunggu sampai percobaan ke-$k$ berarti $k-1$ kegagalan: $E[X]=\sum(1-p)^{k-1}=\frac1p$ ✓. ¦ Waiting until trial $k$ or later means $k-1$ failures: $E[X]=\sum(1-p)^{k-1}=\frac1p$ ✓.
. Untuk $m=E[X^2]$: sesudah percobaan pertama, dengan peluang $1-p$ kamu mulai lagi dengan satu langkah terbuang. $m=p+(1-p)E[(1+X)^2]=1+(1-p)\left(\frac2p+m\right)$, jadi $m=\frac{2-p}{p^2}$, dan $m-\frac1{p^2}=\frac{1-p}{p^2}$ ✓. $\blacksquare$ ¦ For $m=E[X^2]$: after the first trial, with probability $1-p$ you start again having lost one step. $m=p+(1-p)E[(1+X)^2]=1+(1-p)\left(\frac2p+m\right)$, so $m=\frac{2-p}{p^2}$, and $m-\frac1{p^2}=\frac{1-p}{p^2}$ ✓. $\blacksquare$
}
{= (Pengumpul kupon) Tiap bungkus berisi satu dari $n$ kartu, sama mungkin. Rata-rata berapa bungkus sampai lengkap? ¦ (Coupon collector) Each packet holds one of $n$ cards, equally likely. How many packets on average until the set is complete?
. Kalau sudah punya $i$ jenis, bungkus berikutnya baru dengan peluang $\frac{n-i}n$. Menunggunya rata-rata $\frac n{n-i}$. ¦ Holding $i$ kinds, the next packet is new with probability $\frac{n-i}n$. The wait averages $\frac n{n-i}$.
. $E=n\left(1+\frac12+\dots+\frac1n\right)$. Untuk dadu ($n=6$): 14.7 lemparan sampai semua angka pernah muncul ✓. Kartu terakhir saja butuh 6. ¦ $E=n\left(1+\frac12+\dots+\frac1n\right)$. For a die ($n=6$): 14.7 throws until every number has come up ✓. The last one alone takes 6.
. Ini juga alasan [coverage](#/chips/lessons/coverage) di verifikasi acak cepat naik ke 90% lalu macet. ¦ It is also why [coverage](#/chips/lessons/coverage) in random verification quickly rises to 90% and then stalls.
}
& pr-kupon Peluang koleksinya sudah lengkap terhadap banyaknya bungkus. Garis putus-putus: bagian jenis yang rata-rata sudah dipunyai. ¦ The probability that the set is complete against the number of packets. Dashed: the average share of kinds already found.
# Harapan yang menipu ¦ Expectations that deceive
. Harapan nggak harus nilai yang mungkin, dan nggak harus nilai yang wajar. Permainan: lempar koin sampai gambar, dan terima $2^n$ rupiah kalau itu terjadi di lemparan ke-$n$. $E=\sum2^{-n}2^n=\infty$, tapi separuh dari pemain cuma mendapat 2. ¦ An expectation need not be a possible value, nor a typical one. A game: toss a coin until heads and receive $2^n$ if that happens on toss $n$. $E=\sum2^{-n}2^n=\infty$, but half of all players get only 2.
! Rata-rata menjawab pertanyaan "berapa per permainan kalau dimainkan sangat sering". Untuk sesuatu yang cuma terjadi sekali, lihat juga sebarannya. ¦ The mean answers "how much per game if played very often". For something that happens once, look at the spread too.
# Tantangan ¦ Challenges
{ (Olimpiade) Urutan acak dari $1,\dots,n$ ($n\ge2$). Sebuah tempat adalah puncak kalau angkanya lebih besar dari semua tetangganya (di ujung cuma ada satu tetangga). Rata-rata berapa puncak? ¦ (Olympiad) A random order of $1,\dots,n$ ($n\ge2$). A place is a peak if its number exceeds all its neighbours (an end has just one). How many peaks on average?
. Sumber: [Putnam 2006 A4](https://people.eecs.berkeley.edu/~wkahan/MathH90/2006s.pdf), ditulis ulang. ¦ Source: [Putnam 2006 A4](https://people.eecs.berkeley.edu/~wkahan/MathH90/2006s.pdf), rewritten.
. Tempat di dalam: yang terbesar dari tiga angka sama mungkin di mana saja, $\frac13$. Di ujung: $\frac12$. Linearitas: $\frac{n-2}3+2\cdot\frac12=\frac{n+1}3$. ¦ An inner place: the largest of three numbers is equally likely anywhere, $\frac13$. An end: $\frac12$. Linearity: $\frac{n-2}3+2\cdot\frac12=\frac{n+1}3$.
. Mencari **sebaran** banyaknya puncak jauh lebih sulit. Harapannya dua baris. $\blacksquare$ ¦ Finding the **distribution** of the number of peaks is far harder. Its expectation takes two lines. $\blacksquare$
}
{ (Olimpiade) $X$ bernilai bulat $\ge0$ dengan $E[X]=1$, $E[X^2]=2$, $E[X^3]=5$. Nilai terkecil $P(X=0)$? ¦ (Olympiad) $X$ takes whole values $\ge0$ with $E[X]=1$, $E[X^2]=2$, $E[X^3]=5$. The smallest possible $P(X=0)$?
. Sumber: [Putnam 2014 A4](https://kskedlaya.org/putnam-archive/2014.pdf), ditulis ulang. ¦ Source: [Putnam 2014 A4](https://kskedlaya.org/putnam-archive/2014.pdf), rewritten.
. Cari polinom derajat 3 yang bernilai 1 di 0 dan $\le0$ di semua bilangan bulat positif: $f(x)=-\frac{(x-1)(x-2)(x-3)}6=1-x+\frac{x(x-1)}2-\frac{x(x-1)(x-2)}6$. Jadi $\mathbf 1[X=0]\ge f(X)$. ¦ Look for a cubic that is 1 at 0 and $\le0$ at all positive whole numbers: $f(x)=-\frac{(x-1)(x-2)(x-3)}6=1-x+\frac{x(x-1)}2-\frac{x(x-1)(x-2)}6$. So $\mathbf 1[X=0]\ge f(X)$.
. $E[X(X-1)]=1$ dan $E[X(X-1)(X-2)]=5-6+2=1$. Maka $P(X=0)\ge1-1+\frac12-\frac16=\frac13$. ¦ $E[X(X-1)]=1$ and $E[X(X-1)(X-2)]=5-6+2=1$. So $P(X=0)\ge1-1+\frac12-\frac16=\frac13$.
. Tercapai kalau $X$ cuma bernilai $0,1,3$ dengan peluang $\frac13,\frac12,\frac16$. Cek: $\frac12+\frac36=1$, $\frac12+\frac96=2$, $\frac12+\frac{27}6=5$ ✓. $\blacksquare$ ¦ Reached if $X$ is $0,1,3$ with probabilities $\frac13,\frac12,\frac16$. Check: $\frac12+\frac36=1$, $\frac12+\frac96=2$, $\frac12+\frac{27}6=5$ ✓. $\blacksquare$
}
{ (Pola) Koin adil dilempar sampai muncul pola tertentu. Kenapa rata-rata menunggu GG 6 lemparan, tapi GA cuma 4? (G gambar, A angka.) ¦ (Patterns) A fair coin is tossed until a given pattern appears. Why does HH take 6 tosses on average but HT only 4?
. GA: tunggu G pertama (2), lalu tunggu A pertama (2). Sesudah G, lemparan yang gagal tetap memberi G. Jadi 4. ¦ HT: wait for the first H (2), then for the first T (2). After an H, a failed toss still leaves an H. So 4.
. GG: misalkan $a$ dari awal dan $b$ sesudah satu G. $a=1+\frac b2+\frac a2$, $b=1+\frac a2$. Selesaikan: $a=6$. Kegagalan sesudah G membuang semuanya. ¦ HH: let $a$ be from the start and $b$ after one H. $a=1+\frac b2+\frac a2$, $b=1+\frac a2$. Solve: $a=6$. A failure after H loses everything.
. Di tempat **tertentu** keduanya sama mungkin, $\frac14$. GG datang bergerombol, jadi jarak antar gerombolnya harus lebih besar. $\blacksquare$ ¦ At any **given** place both are equally likely, $\frac14$. HH comes in clusters, so the gaps between clusters must be larger. $\blacksquare$
}
? $E[X]=3$, $\operatorname{Var}X=4$. Berapa $E[X^2]$? ¦ $E[X]=3$, $\operatorname{Var}X=4$. What is $E[X^2]$?
+ 13
- 7
- 25
- 5
^ $4+9$. ¦ $4+9$.
? $\operatorname{Var}(5-2X)$ kalau $\operatorname{Var}X=3$? ¦ $\operatorname{Var}(5-2X)$ if $\operatorname{Var}X=3$?
+ 12
- $-6$
- $-1$
- 17
^ Geseran hilang, faktor dikuadratkan. ¦ Shifts vanish, factors are squared.
? 20 orang masuk ke 5 kamar secara acak. Rata-rata berapa kamar kosong? ¦ 20 people enter 5 rooms at random. How many rooms are empty on average?
+ 0.058
- 1
- 0.012
- 0.25
^ $5\cdot0.8^{20}$. ¦ $5\cdot0.8^{20}$.
? Dadu dilempar sampai muncul 5 atau 6. Rata-rata berapa kali? ¦ A die is thrown until a 5 or 6 comes. How many throws on average?
+ 3
- 6
- 2
- 1.5
^ $\frac1{1/3}$. ¦ $\frac1{1/3}$.
? Kalau 10 lemparan pertama gagal, rata-rata berapa **lagi**? ($p=\frac13$) ¦ If the first 10 throws fail, how many **more** on average? ($p=\frac13$)
+ 3
- 0
- 13
- 1
^ Percobaannya bebas, jadi nggak ada ingatan. ¦ The trials are independent, so there is no memory.
? Kapan $E[XY]=E[X]E[Y]$ pasti benar? ¦ When is $E[XY]=E[X]E[Y]$ certain to hold?
+ Kalau $X$ dan $Y$ bebas ¦ If $X$ and $Y$ are independent
- Selalu, karena linearitas ¦ Always, by linearity
- Kalau $X=Y$ ¦ If $X=Y$
- Kalau keduanya positif ¦ If both are positive
^ Linearitas cuma soal penjumlahan. ¦ Linearity is about sums only.
`),
lesson('pr-gabungan', 'pr-awal', 'Beberapa peubah sekaligus ¦ Several variables at once', 'Tabel bersama, variansi jumlah, dan harapan yang dihitung lewat langkah pertama. ¦ Joint tables, the variance of a sum, and expectations computed from the first step.', String.raw`
. Satu tabel $p_{X,Y}(x,y)=P(X=x,Y=y)$ memuat semuanya. Jumlahkan barisnya, dan kamu dapat $p_X$. Sebaliknya nggak bisa: dari $p_X$ dan $p_Y$ saja kamu nggak tahu bagaimana mereka berhubungan. ¦ One table $p_{X,Y}(x,y)=P(X=x,Y=y)$ holds everything. Add its rows and you get $p_X$. Not the other way round: from $p_X$ and $p_Y$ alone you cannot tell how they are related.
# Bebas, dan variansi jumlah ¦ Independence, and the variance of a sum
. $X$ dan $Y$ bebas kalau $p_{X,Y}(x,y)=p_X(x)p_Y(y)$ untuk **tiap** pasangan nilai. ¦ $X$ and $Y$ are independent if $p_{X,Y}(x,y)=p_X(x)p_Y(y)$ for **every** pair of values.
{! Kalau $X,Y$ bebas, maka $E[XY]=E[X]E[Y]$. Kalau $X_1,\dots,X_n$ bebas berpasangan, $\operatorname{Var}\sum X_i=\sum\operatorname{Var}X_i$. ¦ If $X,Y$ are independent, then $E[XY]=E[X]E[Y]$. If $X_1,\dots,X_n$ are pairwise independent, $\operatorname{Var}\sum X_i=\sum\operatorname{Var}X_i$.
. **Asumsi:** semua variansinya berhingga. ¦ **Assumption:** all variances are finite.
. $E[XY]=\sum_{x,y}xy\,p_X(x)p_Y(y)=\Big(\sum_xx\,p_X(x)\Big)\Big(\sum_yy\,p_Y(y)\Big)$ ✓. ¦ $E[XY]=\sum_{x,y}xy\,p_X(x)p_Y(y)=\Big(\sum_xx\,p_X(x)\Big)\Big(\sum_yy\,p_Y(y)\Big)$ ✓.
. Kurangi rata-ratanya dulu, jadi semua $E[X_i]=0$. Lalu $E\big[(\sum X_i)^2\big]=\sum_iE[X_i^2]+\sum_{i\ne j}E[X_iX_j]$, dan tiap suku campuran $E[X_i]E[X_j]=0$ ✓. $\blacksquare$ ¦ Subtract the means first, so all $E[X_i]=0$. Then $E\big[(\sum X_i)^2\big]=\sum_iE[X_i^2]+\sum_{i\ne j}E[X_iX_j]$, and each mixed term is $E[X_i]E[X_j]=0$ ✓. $\blacksquare$
. **Batas berlakunya:** yang dipakai cuma $E[X_iX_j]=E[X_i]E[X_j]$, "nggak berkorelasi". Kalau berkorelasi, tambahkan $2\sum_{i<j}\operatorname{Cov}(X_i,X_j)$. ¦ **Where it stops:** all it uses is $E[X_iX_j]=E[X_i]E[X_j]$, "uncorrelated". If they are correlated, add $2\sum_{i<j}\operatorname{Cov}(X_i,X_j)$.
}
. Binomial jadi langsung: jumlah $n$ indikator bebas, jadi $E=np$ dan $\operatorname{Var}=np(1-p)$. Simpangan bakunya tumbuh seperti $\sqrt n$, lebih lambat dari $n$. ¦ The binomial is immediate: a sum of $n$ independent indicators, so $E=np$ and $\operatorname{Var}=np(1-p)$. The standard deviation grows like $\sqrt n$, slower than $n$.
& pr-dadu Jumlah beberapa dadu. Dengan 1 datar, dengan 2 segitiga, dan sesudah itu cepat sekali menyerupai lonceng. ¦ The sum of several dice. Flat with 1, a triangle with 2, and very soon after that it resembles a bell.
{! (Tanpa pengembalian) Dari $N$ benda, $K$ di antaranya bertanda, diambil $n$. Banyaknya yang bertanda punya $E=np$ dan $\operatorname{Var}=np(1-p)\frac{N-n}{N-1}$ dengan $p=\frac KN$. ¦ (Without replacement) From $N$ objects, $K$ of them marked, $n$ are drawn. The number of marked ones has $E=np$ and $\operatorname{Var}=np(1-p)\frac{N-n}{N-1}$ with $p=\frac KN$.
. **Asumsi:** tiap himpunan $n$ benda sama mungkin. ¦ **Assumption:** every set of $n$ objects is equally likely.
. $I_i$: pengambilan ke-$i$ bertanda. Tiap $E[I_i]=p$ karena simetri ✓. Karena simetri juga, semua $\operatorname{Cov}(I_i,I_j)$ sama, sebut $c$. ¦ $I_i$: draw $i$ is marked. Each $E[I_i]=p$ by symmetry ✓. By symmetry too, all $\operatorname{Cov}(I_i,I_j)$ are equal, say $c$.
. Ambil **semuanya** ($n=N$): jumlahnya pasti $K$, jadi variansinya 0: $Np(1-p)+N(N-1)c=0$, $c=-\frac{p(1-p)}{N-1}$ ✓. ¦ Draw **everything** ($n=N$): the sum is certainly $K$, so its variance is 0: $Np(1-p)+N(N-1)c=0$, $c=-\frac{p(1-p)}{N-1}$ ✓.
. Untuk $n$ sembarang: $np(1-p)+n(n-1)c=np(1-p)\left(1-\frac{n-1}{N-1}\right)$ ✓. $\blacksquare$ ¦ For any $n$: $np(1-p)+n(n-1)c=np(1-p)\left(1-\frac{n-1}{N-1}\right)$ ✓. $\blacksquare$
. **Batas berlakunya:** kalau $n\ll N$ faktor itu hampir 1. Jadi ketelitian survei bergantung pada banyaknya orang yang **ditanya**, hampir nggak pada besarnya negara. ¦ **Where it stops:** for $n\ll N$ the factor is almost 1. So a survey's precision depends on how many are **asked**, hardly on the size of the country.
}
# Harapan bersyarat ¦ Conditional expectation
= E[X]=\sum_yE[X\mid Y=y]\,p_Y(y)
. Ini peluang total untuk rata-rata. Trik yang memakainya: bersyarat pada **langkah pertama**. ¦ This is total probability for means. The trick that uses it: condition on the **first step**.
{= Tikus di labirin memilih satu dari tiga pintu, tiap kali acak. Pintu 1 keluar sesudah 3 menit. Pintu 2 dan 3 mengembalikannya sesudah 5 dan 7 menit, dan ia nggak ingat apa-apa. Rata-rata berapa lama sampai keluar? ¦ A mouse in a maze picks one of three doors, at random every time. Door 1 leads out after 3 minutes. Doors 2 and 3 bring it back after 5 and 7 minutes, and it remembers nothing. How long on average until it is out?
. $T=\frac13\cdot3+\frac13(5+T)+\frac13(7+T)$, jadi $\frac T3=5$ dan $T=15$ menit ✓. ¦ $T=\frac13\cdot3+\frac13(5+T)+\frac13(7+T)$, so $\frac T3=5$ and $T=15$ minutes ✓.
. Kalau ia ingat pintu yang salah: $3+\frac12\cdot5+\frac12\cdot7=9$. (Tiap pintu salah dicoba sebelum pintu 1 dengan peluang $\frac12$.) ¦ If it remembers wrong doors: $3+\frac12\cdot5+\frac12\cdot7=9$. (Each wrong door is tried before door 1 with probability $\frac12$.)
}
{= Dua dadu. Berapa rata-rata yang terbesar, $M$? ¦ Two dice. What is the mean of the larger, $M$?
. $P(M\ge k)=1-\left(\frac{k-1}6\right)^2$. [Jumlah ekor](#/math/lessons/pr-diskrit): $6-\frac{0+1+4+9+16+25}{36}=\frac{161}{36}=4.472$ ✓. ¦ $P(M\ge k)=1-\left(\frac{k-1}6\right)^2$. The [sum of tails](#/math/lessons/pr-diskrit): $6-\frac{0+1+4+9+16+25}{36}=\frac{161}{36}=4.472$ ✓.
. Yang terkecil: $7-4.472=2.528$, karena yang besar dan yang kecil berjumlah sama dengan dua dadu. ¦ The smaller: $7-4.472=2.528$, because the larger and the smaller add up to the two dice.
}
# Tantangan ¦ Challenges
{ (Olimpiade) $X_i$ saling bebas, bernilai $1$ dan $-1$ dengan peluang $p$ masing-masing, dan $0$ dengan $1-2p$. Untuk $p$ mana berlaku $P(\sum a_iX_i=b)\le P(\sum a_iX_i=0)$ untuk semua bilangan bulat $a_i,b$? ¦ (Olympiad) The $X_i$ are independent, $1$ and $-1$ with probability $p$ each and $0$ with $1-2p$. For which $p$ does $P(\sum a_iX_i=b)\le P(\sum a_iX_i=0)$ hold for all whole numbers $a_i,b$?
. Sumber: [Putnam 2022 B5](https://kskedlaya.org/putnam-archive/2022.pdf), ditulis ulang. ¦ Source: [Putnam 2022 B5](https://kskedlaya.org/putnam-archive/2022.pdf), rewritten.
. Misalkan $S=\sum a_iX_i$ dan $\phi(t)=E[\cos tS]=\prod\big(1-2p+2p\cos a_it\big)$ (hasil kali karena bebas dan simetris). Rata-ratakan atas satu putaran: $P(S=b)=\frac1{2\pi}\int_{-\pi}^{\pi}\phi(t)\cos bt\,dt$. ¦ Let $S=\sum a_iX_i$ and $\phi(t)=E[\cos tS]=\prod\big(1-2p+2p\cos a_it\big)$ (a product by independence and symmetry). Average over one turn: $P(S=b)=\frac1{2\pi}\int_{-\pi}^{\pi}\phi(t)\cos bt\,dt$.
. Kalau $p\le\frac14$, tiap faktor $\ge1-4p\ge0$. Jadi $\phi\ge0$, dan mengganti $\cos bt$ dengan 1 cuma membesarkan: $P(S=b)\le P(S=0)$ ✓. ¦ If $p\le\frac14$, each factor is $\ge1-4p\ge0$. So $\phi\ge0$, and replacing $\cos bt$ by 1 only increases it: $P(S=b)\le P(S=0)$ ✓.
. Kalau $\frac14<p<\frac12$, ambil $a_i=2^{i-1}$. $S=0$ cuma kalau semua $X_i=0$. Untuk $S=1$: $X_1=\pm1$, dan sisanya berjumlah 0 atau 2. Nisbah $r_n=\frac{P(S=1)}{P(S=0)}$ memenuhi $r_n=q(1+r_{n-1})$ dengan $q=\frac p{1-2p}>\frac12$. Ia menuju $\frac q{1-q}>1$ (atau tak hingga kalau $q\ge1$). Gagal. Untuk $p=\frac12$, $S=X_1$ sudah gagal. Jadi $0\le p\le\frac14$. $\blacksquare$ ¦ If $\frac14<p<\frac12$, take $a_i=2^{i-1}$. $S=0$ only if all $X_i=0$. For $S=1$: $X_1=\pm1$, and the rest adds up to 0 or 2. The ratio $r_n=\frac{P(S=1)}{P(S=0)}$ obeys $r_n=q(1+r_{n-1})$ with $q=\frac p{1-2p}>\frac12$. It tends to $\frac q{1-q}>1$ (or infinity if $q\ge1$). It fails. For $p=\frac12$ already $S=X_1$ fails. So $0\le p\le\frac14$. $\blacksquare$
}
{ (Olimpiade) $A$ matriks $2n\times2n$ yang isinya 0 atau 1, masing-masing dengan peluang $\frac12$, saling bebas. Berapa $E[\det(A-A^T)]$? ¦ (Olympiad) $A$ is a $2n\times2n$ matrix with independent entries 0 or 1, each with probability $\frac12$. What is $E[\det(A-A^T)]$?
. Sumber: [Putnam 2016 B4](https://kskedlaya.org/putnam-archive/2016.pdf), ditulis ulang. ¦ Source: [Putnam 2016 B4](https://kskedlaya.org/putnam-archive/2016.pdf), rewritten.
. $m_{ij}=a_{ij}-a_{ji}$ bernilai $\pm1$ dengan peluang $\frac14$ masing-masing: $E[m]=0$, $E[m^2]=\frac12$, dan $m_{ji}=-m_{ij}$. Pasangan $\{i,j\}$ yang berbeda saling bebas. ¦ $m_{ij}=a_{ij}-a_{ji}$ is $\pm1$ with probability $\frac14$ each: $E[m]=0$, $E[m^2]=\frac12$, and $m_{ji}=-m_{ij}$. Different pairs $\{i,j\}$ are independent.
. $\det=\sum_\sigma\operatorname{sgn}\sigma\prod m_{i\sigma(i)}$. Suku yang memuat sebuah $m_{ij}$ sendirian punya harapan 0. Yang tersisa: $\sigma$ yang seluruhnya terdiri dari $n$ pertukaran pasangan. ¦ $\det=\sum_\sigma\operatorname{sgn}\sigma\prod m_{i\sigma(i)}$. A term with a lone $m_{ij}$ has expectation 0. What is left: $\sigma$ made up entirely of $n$ swaps of pairs.
. Tandanya $(-1)^n$, dan hasil kalinya $\prod(-m_{ij}^2)$, juga $(-1)^n$. Tiap $\sigma$ menyumbang $2^{-n}$, dan ada $(2n-1)(2n-3)\cdots1$ cara memasangkan. Jawabannya $\frac{(2n-1)!!}{2^n}=\frac{(2n)!}{4^nn!}$. $\blacksquare$ ¦ Its sign is $(-1)^n$, and the product is $\prod(-m_{ij}^2)$, also $(-1)^n$. Each $\sigma$ gives $2^{-n}$, and there are $(2n-1)(2n-3)\cdots1$ ways to pair up. The answer is $\frac{(2n-1)!!}{2^n}=\frac{(2n)!}{4^nn!}$. $\blacksquare$
}
{ (Pasangan terbalik) Urutan acak dari $1,\dots,n$. Banyaknya pasangan yang terbalik adalah kerja [insertion sort](#/math/lessons/py-cari). Rata-rata dan variansinya? ¦ (Inversions) A random order of $1,\dots,n$. The number of pairs in the wrong order is the work of an [insertion sort](#/math/lessons/py-cari). Its mean and variance?
. Bangun urutannya dengan menyisipkan $1,2,\dots,n$ satu per satu di tempat acak. Saat $k$ disisipkan, ia melewati $Y_k$ angka yang lebih kecil, dengan $Y_k$ merata di $0,\dots,k-1$. Semua $Y_k$ saling bebas. ¦ Build the order by inserting $1,2,\dots,n$ one at a time at random places. When $k$ goes in, it passes $Y_k$ smaller numbers, with $Y_k$ uniform on $0,\dots,k-1$. All $Y_k$ are independent.
. $E[Y_k]=\frac{k-1}2$ dan $\operatorname{Var}Y_k=\frac{k^2-1}{12}$. Jumlahnya: rata-rata $\frac{n(n-1)}4$, variansi $\frac{n(n-1)(2n+5)}{72}$. $\blacksquare$ ¦ $E[Y_k]=\frac{k-1}2$ and $\operatorname{Var}Y_k=\frac{k^2-1}{12}$. Add up: mean $\frac{n(n-1)}4$, variance $\frac{n(n-1)(2n+5)}{72}$. $\blacksquare$
}
? $X$ merata di $\{-1,0,1\}$ dan $Y=X^2$. Apa yang benar? ¦ $X$ is uniform on $\{-1,0,1\}$ and $Y=X^2$. Which is true?
+ Nggak berkorelasi, tapi nggak bebas ¦ Uncorrelated but not independent
- Bebas ¦ Independent
- Berkorelasi positif ¦ Positively correlated
- Berkorelasi negatif ¦ Negatively correlated
^ $E[XY]=E[X^3]=0$, padahal $X$ menentukan $Y$. ¦ $E[XY]=E[X^3]=0$, yet $X$ determines $Y$.
? 100 lemparan koin adil. Simpangan baku banyaknya gambar? ¦ 100 tosses of a fair coin. The standard deviation of the number of heads?
+ 5
- 25
- 10
- 50
^ $\sqrt{100\cdot\frac14}$. ¦ $\sqrt{100\cdot\frac14}$.
? $\operatorname{Var}(X-Y)$ untuk $X,Y$ bebas dengan variansi 9 dan 16? ¦ $\operatorname{Var}(X-Y)$ for independent $X,Y$ with variances 9 and 16?
+ 25
- $-7$
- 7
- 5
^ Variansi menambah, juga untuk selisih. ¦ Variances add, for differences too.
? Survei 1000 orang di kota berpenduduk sejuta, dan di negara berpenduduk 280 juta. Mana yang lebih teliti? ¦ A survey of 1000 people in a city of a million, and in a country of 280 million. Which is more precise?
+ Hampir sama ¦ Almost the same
- Yang di kota, 280 kali ¦ The city, by 280 times
- Yang di negara ¦ The country
- Yang di kota, 17 kali ¦ The city, by 17 times
^ Faktor $\frac{N-n}{N-1}$ hampir 1 di keduanya. ¦ The factor $\frac{N-n}{N-1}$ is almost 1 in both.
? Koin dengan $P=\frac14$ dilempar sampai berhasil, dan tiap percobaan memakan 3 detik. Rata-rata lamanya? ¦ A coin with $P=\frac14$ is tossed until it succeeds, each trial taking 3 seconds. The mean duration?
+ 12
- 4
- 0.75
- 48
^ $3\cdot\frac1{1/4}$ detik. ¦ $3\cdot\frac1{1/4}$ seconds.
? Diketahui $p_X$ dan $p_Y$. Kapan $p_{X,Y}$ bisa ditentukan? ¦ You know $p_X$ and $p_Y$. When can $p_{X,Y}$ be determined?
+ Kalau diketahui bahwa keduanya bebas ¦ If you know that they are independent
- Selalu ¦ Always
- Kalau rata-ratanya sama ¦ If the means agree
- Nggak pernah ¦ Never
^ Kebebasan memberi hasil kalinya. ¦ Independence gives the product.
`),
];
