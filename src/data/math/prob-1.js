// Probability 1–5: axioms, Bayes, independence and counting, discrete random variables, joint distributions. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const PROB_COUNTING = [
lesson('pr-aksioma', 'pr-awal', 'Aksioma peluang ¦ The axioms of probability', 'Bab ini menjelaskan apa itu peluang secara tepat, tiga aturan yang harus dipenuhinya, dan bagaimana semua rumus dasar dibuktikan dari ketiga aturan itu. ¦ This chapter explains exactly what a probability is, the three rules it must obey, and how all basic formulas are proved from those three rules.', String.raw`
. Tebakan orang tentang peluang sering salah, juga tebakan orang yang pintar. Matematikawan pun pernah bertengkar tentang jawaban soal yang kelihatannya sepele. Obatnya sebuah kebiasaan: tulis dulu semua yang mungkin terjadi, beri setiap bagian sebuah ukuran, dan baru sesudah itu hitung. Bab ini membangun kebiasaan itu. ¦ People’s guesses about probability are often wrong, clever people’s too. Even mathematicians have quarrelled about the answers to problems that look trivial. The cure is a habit: first write down everything that can happen, give every part a measure, and only then calculate. This chapter builds that habit.
: Ruang sampel ¦ Sample space :: himpunan $\Omega$ (omega) dari semua hasil yang mungkin dari sebuah percobaan. Untuk satu lemparan dadu $\Omega=\{1,2,3,4,5,6\}$. ¦ the set $\Omega$ (omega) of all possible outcomes of an experiment. For one throw of a die $\Omega=\{1,2,3,4,5,6\}$.
: Kejadian ¦ Event :: sebuah himpunan bagian $A$ dari $\Omega$. "Angkanya genap" adalah kejadian $\{2,4,6\}$. Kejadian $A$ terjadi kalau hasil percobaannya termasuk di dalam $A$. ¦ a subset $A$ of $\Omega$. "The number is even" is the event $\{2,4,6\}$. The event $A$ happens if the outcome of the experiment lies in $A$.
. Beberapa lambang untuk kejadian akan dipakai terus. $A\cup B$ berarti $A$ atau $B$ terjadi, mungkin dua-duanya. $AB$ (juga ditulis $A\cap B$) berarti keduanya terjadi. $A^c$, komplemen dari $A$, berarti $A$ tidak terjadi. $\varnothing$ adalah himpunan kosong, yaitu kejadian yang tidak memuat satu hasil pun. Dua kejadian disebut **terpisah** kalau $AB=\varnothing$, jadi kalau mereka tidak mungkin terjadi bersamaan. ¦ Some symbols for events will be used all the time. $A\cup B$ means that $A$ or $B$ happens, possibly both. $AB$ (also written $A\cap B$) means that both happen. $A^c$, the complement of $A$, means that $A$ does not happen. $\varnothing$ is the empty set, the event that contains no outcome at all. Two events are called **disjoint** if $AB=\varnothing$, that is if they cannot happen together.
# Tiga aturan ¦ Three rules
: Peluang ¦ Probability :: sebuah aturan $P$ yang memberi setiap kejadian sebuah bilangan, sehingga ketiga syarat di bawah dipenuhi. Bilangan itu mengukur seberapa besar bagian yang ditempati kejadian itu di dalam $\Omega$. ¦ a rule $P$ that gives every event a number, such that the three conditions below hold. That number measures how large a share of $\Omega$ the event takes up.
= P(A)\ge0,\qquad P(\Omega)=1,\qquad P\Big(\bigcup_{i=1}^\infty A_i\Big)=\sum_{i=1}^\infty P(A_i)\ \ (A_iA_j=\varnothing)
. Aturan pertama berkata bahwa peluang tidak pernah negatif. Aturan kedua berkata bahwa sesuatu pasti terjadi, dan peluang untuk itu 1. Aturan ketiga berkata bahwa peluang kejadian-kejadian yang terpisah boleh dijumlahkan. Kejadiannya boleh tak hingga banyaknya, asalkan bisa didaftar satu per satu: $A_1,A_2,A_3,\dots$ ¦ The first rule says that a probability is never negative. The second rule says that something is certain to happen, with probability 1. The third rule says that the probabilities of disjoint events may be added. There may be infinitely many events, as long as they can be listed one by one: $A_1,A_2,A_3,\dots$
. Ketiga aturan ini disebut **aksioma**: kita tidak membuktikannya, tetapi memulai darinya. Semua yang lain harus dibuktikan. ¦ These three rules are called **axioms**: we do not prove them, but start from them. Everything else must be proved.
{! $P(\varnothing)=0$, $P(A^c)=1-P(A)$, $P(A)\le P(B)$ kalau $A\subset B$, dan $P(A\cup B)=P(A)+P(B)-P(AB)$. ¦ $P(\varnothing)=0$, $P(A^c)=1-P(A)$, $P(A)\le P(B)$ if $A\subset B$, and $P(A\cup B)=P(A)+P(B)-P(AB)$.
. **Asumsi:** hanya ketiga aksioma. ¦ **Assumption:** only the three axioms.
. **Langkah 1: himpunan kosong.** Ambil semua $A_i=\varnothing$. Aksioma ketiga memberi $P(\varnothing)=\sum_{i=1}^\infty P(\varnothing)$. Jumlah tak hingga dari bilangan yang sama hanya berhingga kalau bilangan itu 0. Akibatnya aksioma ketiga juga berlaku untuk kejadian yang berhingga banyaknya: isi sisa daftarnya dengan $\varnothing$. ¦ **Step 1: the empty set.** Take all $A_i=\varnothing$. The third axiom gives $P(\varnothing)=\sum_{i=1}^\infty P(\varnothing)$. An infinite sum of equal numbers is finite only if the number is 0. As a consequence the third axiom also holds for finitely many events: fill the rest of the list with $\varnothing$.
. **Langkah 2: komplemen.** $A$ dan $A^c$ terpisah dan bersama membentuk $\Omega$. Jadi $P(A)+P(A^c)=1$. ¦ **Step 2: the complement.** $A$ and $A^c$ are disjoint and together form $\Omega$. So $P(A)+P(A^c)=1$.
. **Langkah 3: himpunan bagian.** Kalau $A\subset B$, pecah $B$ menjadi $A$ dan $BA^c$, yang terpisah. Maka $P(B)=P(A)+P(BA^c)\ge P(A)$. ¦ **Step 3: subsets.** If $A\subset B$, split $B$ into $A$ and $BA^c$, which are disjoint. Then $P(B)=P(A)+P(BA^c)\ge P(A)$.
. **Langkah 4: gabungan.** $A\cup B$ terdiri dari $A$ dan $BA^c$, dan $B$ terdiri dari $AB$ dan $BA^c$. Kedua pembagian itu terpisah. Kurangkan yang satu dari yang lain: $P(A\cup B)-P(B)=P(A)-P(AB)$. $\blacksquare$ ¦ **Step 4: the union.** $A\cup B$ consists of $A$ and $BA^c$, and $B$ consists of $AB$ and $BA^c$. Both splits are disjoint. Subtract one from the other: $P(A\cup B)-P(B)=P(A)-P(AB)$. $\blacksquare$
. **Artinya.** Di $P(A)+P(B)$ bagian yang sama dihitung dua kali, jadi harus dikurangi satu kali. ¦ **What it means.** In $P(A)+P(B)$ the common part is counted twice, so it must be subtracted once.
. **Batas berlakunya:** $P(A)=0$ tidak berarti bahwa $A$ mustahil. Kalau sebuah titik dipilih secara merata di sebuah ruas garis, setiap titik tertentu punya peluang 0. Namun **salah satu** titik pasti terpilih. ¦ **Where it stops:** $P(A)=0$ does not mean that $A$ is impossible. If a point is chosen uniformly on a segment, every particular point has probability 0. Yet **some** point is certain to be chosen.
}
. Dari sini didapat sebuah batas yang sangat sering dipakai, karena ia tidak menuntut apa pun tentang hubungan antar kejadian. Namanya **batas gabungan**: ¦ This gives a bound that is used very often, because it asks nothing about how the events are related. It is called the **union bound**:
= P\Big(\bigcup_iA_i\Big)\le\sum_iP(A_i)
{= Sebuah koin yang adil dilempar sampai muncul gambar. Berapa peluang bahwa banyaknya lemparan genap? ¦ A fair coin is tossed until heads comes up. What is the probability that the number of tosses is even?
. **Ruang sampelnya.** Hasilnya adalah nomor lemparan pertama yang memberi gambar, jadi $\Omega=\{1,2,3,\dots\}$. Untuk hasil $n$ dibutuhkan $n-1$ angka lalu satu gambar, jadi $P(n)=2^{-n}$. ¦ **The sample space.** The outcome is the number of the first toss that gives heads, so $\Omega=\{1,2,3,\dots\}$. Outcome $n$ needs $n-1$ tails and then one head, so $P(n)=2^{-n}$.
. **Jumlahkan.** Menurut aksioma ketiga peluangnya $\sum_{k\ge1}2^{-2k}=\frac{1/4}{1-1/4}=\frac13$. ¦ **Add up.** By the third axiom the probability is $\sum_{k\ge1}2^{-2k}=\frac{1/4}{1-1/4}=\frac13$.
. **Periksa.** Genap berarti "gagal sekali, lalu ganjil", jadi peluangnya setengah dari peluang ganjil. Memang $\frac13$ setengah dari $\frac23$, dan jumlahnya 1. ¦ **Check.** Even means "fail once, then odd", so its probability is half that of odd. Indeed $\frac13$ is half of $\frac23$, and they add up to 1.
}
# Limit di dalam peluang ¦ Limits inside a probability
. Sering kita ingin tahu peluang bahwa sesuatu **akhirnya** terjadi, misalnya bahwa gambar akhirnya muncul. Kejadian "muncul dalam $n$ lemparan" membesar kalau $n$ naik. Teorema berikut berkata bahwa peluangnya ikut mendekati peluang yang kita cari. ¦ Often we want the probability that something happens **eventually**, for example that heads comes up in the end. The event "it comes up within $n$ tosses" grows as $n$ rises. The next theorem says that its probability tends to the one we want.
{! (Kontinuitas) Kalau $A_1\subset A_2\subset A_3\subset\dots$, maka $P\big(\bigcup_nA_n\big)=\lim_{n\to\infty}P(A_n)$. ¦ (Continuity) If $A_1\subset A_2\subset A_3\subset\dots$, then $P\big(\bigcup_nA_n\big)=\lim_{n\to\infty}P(A_n)$.
. **Asumsi:** setiap kejadian termuat di dalam kejadian berikutnya. ¦ **Assumption:** every event is contained in the next.
. **Langkah 1: potong menjadi kulit.** Ambil $B_1=A_1$ dan $B_n=A_nA_{n-1}^c$, yaitu bagian yang baru di langkah ke-$n$. Kulit-kulit ini terpisah. Gabungan $n$ kulit yang pertama adalah $A_n$, dan gabungan semuanya $\bigcup A_n$. ¦ **Step 1: cut into shells.** Take $B_1=A_1$ and $B_n=A_nA_{n-1}^c$, the part that is new in step $n$. These shells are disjoint. The union of the first $n$ shells is $A_n$, and the union of all is $\bigcup A_n$.
. **Langkah 2: pakai aksioma ketiga.** $P\big(\bigcup A_n\big)=\sum_{i=1}^\infty P(B_i)=\lim_n\sum_{i=1}^nP(B_i)=\lim_nP(A_n)$. $\blacksquare$ ¦ **Step 2: use the third axiom.** $P\big(\bigcup A_n\big)=\sum_{i=1}^\infty P(B_i)=\lim_n\sum_{i=1}^nP(B_i)=\lim_nP(A_n)$. $\blacksquare$
. **Artinya.** Peluang bahwa gambar muncul dalam $n$ lemparan adalah $1-2^{-n}$. Limitnya 1, jadi gambar akhirnya muncul dengan peluang 1. ¦ **What it means.** The probability of heads within $n$ tosses is $1-2^{-n}$. The limit is 1, so heads comes up in the end with probability 1.
. **Batas berlakunya:** teorema ini hanya untuk kejadian yang membesar. Lewat komplemen ia juga berlaku untuk kejadian yang mengecil. Untuk urutan sembarang limit $P(A_n)$ bisa tidak ada. ¦ **Where it stops:** the theorem is only for growing events. Through complements it also holds for shrinking events. For an arbitrary sequence the limit of $P(A_n)$ need not exist.
}
{! Tidak ada cara memilih sebuah bilangan bulat positif sehingga setiap bilangan punya peluang yang sama. ¦ There is no way to choose a positive whole number such that every number has the same probability.
. **Asumsi:** peluang yang sama itu disebut $c$, dan ketiga aksioma berlaku. ¦ **Assumption:** call that common probability $c$, and let the three axioms hold.
. **Satu langkah.** $1=P(\Omega)=\sum_{n=1}^\infty c$. Kalau $c=0$ jumlah itu 0, dan kalau $c>0$ jumlah itu tak hingga. Ia tidak pernah 1. $\blacksquare$ ¦ **One step.** $1=P(\Omega)=\sum_{n=1}^\infty c$. If $c=0$ that sum is 0, and if $c>0$ it is infinite. It is never 1. $\blacksquare$
. **Batas berlakunya:** kalimat "setengah dari semua bilangan bulat itu genap" berarti sesuatu yang lain, yaitu limit untuk $\{1,\dots,N\}$ kalau $N\to\infty$. ¦ **Where it stops:** the sentence "half of all whole numbers are even" means something else, namely a limit for $\{1,\dots,N\}$ as $N\to\infty$.
}
# Peluang sebagai luas ¦ Probability as area
. Hasil sebuah percobaan bisa juga sebuah titik di bidang. Kalau titik itu **merata** di sebuah daerah, peluang sebuah bagian sama dengan luas bagian itu dibagi luas seluruh daerahnya. Dengan begitu banyak soal menjadi satu gambar. ¦ The outcome of an experiment can also be a point in the plane. If that point is **uniform** on a region, the probability of a part equals the area of that part divided by the area of the whole region. In this way many problems become one picture.
{= Dua orang masing-masing datang pada waktu yang acak antara jam 12 dan jam 13. Masing-masing menunggu 15 menit, lalu pergi. Berapa peluang bahwa mereka bertemu? ¦ Two people each arrive at a random time between 12 and 1 o’clock. Each waits 15 minutes and then leaves. What is the probability that they meet?
. **Gambarnya.** Kedua waktu datang, dalam menit, membentuk titik $(x,y)$ yang merata di persegi $60\times60$. Mereka bertemu kalau $|x-y|\le15$. ¦ **The picture.** The two arrival times, in minutes, form a point $(x,y)$ that is uniform on a $60\times60$ square. They meet if $|x-y|\le15$.
. **Luas kegagalannya.** Yang tersisa dua segitiga siku-siku dengan kaki 45, dan bersama mereka membentuk sebuah persegi bersisi 45. Peluang bertemu $1-\left(\frac{45}{60}\right)^2=\frac7{16}=0.4375$. ¦ **The area of failure.** What remains are two right triangles with legs 45, and together they form a square of side 45. The probability of meeting is $1-\left(\frac{45}{60}\right)^2=\frac7{16}=0.4375$.
}
& pr-temu Peluang bertemu terhadap lamanya jendela waktu, untuk waktu tunggu yang kamu pilih. ¦ The probability of meeting against the length of the time window, for a waiting time of your choice.
{= Sebuah tongkat sepanjang 1 dipatahkan di dua titik yang acak. Berapa peluang bahwa ketiga potongannya bisa membentuk sebuah segitiga? ¦ A stick of length 1 is broken at two random points. What is the probability that the three pieces can form a triangle?
. **Syaratnya.** Tidak ada potongan yang boleh lebih panjang daripada $\frac12$, karena yang lain bersama harus lebih panjang. Sebut kedua titik $x<y$. Maka $x<\frac12$, $1-y<\frac12$ dan $y-x<\frac12$. ¦ **The condition.** No piece may be longer than $\frac12$, because the others together must be longer. Call the two points $x<y$. Then $x<\frac12$, $1-y<\frac12$ and $y-x<\frac12$.
. **Luasnya.** Semua titik dengan $x<y$ membentuk segitiga dengan luas $\frac12$. Bagian yang baik adalah sebuah segitiga dengan luas $\frac18$. Peluangnya $\frac14$. ¦ **The area.** All points with $x<y$ form a triangle of area $\frac12$. The good part is a triangle of area $\frac18$. The probability is $\frac14$.
}
# Ringkasan ¦ Summary
| Lambang ¦ Symbol | Artinya ¦ Meaning |
| $\Omega$, $A$ | Ruang sampel dan sebuah kejadian ¦ Sample space and an event |
| $A\cup B$, $AB$, $A^c$ | Atau, dan, tidak ¦ Or, and, not |
| $P(A^c)=1-P(A)$ | Peluang bahwa $A$ tidak terjadi ¦ Probability that $A$ does not happen |
| $P(A\cup B)=P(A)+P(B)-P(AB)$ | Gabungan dua kejadian ¦ Union of two events |
| $P(\bigcup A_i)\le\sum P(A_i)$ | Batas gabungan, selalu berlaku ¦ Union bound, always valid |
# Tantangan ¦ Challenges
{ **Paradoks Bertrand.** Ambil sebuah tali busur yang acak di sebuah lingkaran berjari-jari $r$. Berapa peluang bahwa ia lebih panjang daripada sisi segitiga sama sisi yang titik sudutnya terletak di lingkaran itu? Tunjukkan bahwa jawaban $\frac13$, $\frac12$ dan $\frac14$ semuanya bisa dibela. ¦ **Bertrand’s paradox.** Take a random chord of a circle of radius $r$. What is the probability that it is longer than the side of the equilateral triangle whose corners lie on that circle? Show that the answers $\frac13$, $\frac12$ and $\frac14$ can all be defended.
. **Pilih kedua ujungnya secara acak.** Jadikan ujung pertama sebuah titik sudut segitiga. Tali busurnya lebih panjang kalau ujung kedua jatuh di busur di seberangnya, yaitu sepertiga lingkaran. Jawabannya $\frac13$. ¦ **Choose both ends at random.** Make the first end a corner of the triangle. The chord is longer if the second end falls on the arc opposite, which is a third of the circle. The answer is $\frac13$.
. **Pilih jaraknya dari pusat secara acak.** Sisi segitiga itu berjarak $\frac r2$ dari pusat. Tali busurnya lebih panjang kalau jaraknya kurang dari itu. Jawabannya $\frac12$. ¦ **Choose its distance from the centre at random.** The side of the triangle is at distance $\frac r2$ from the centre. The chord is longer if its distance is less. The answer is $\frac12$.
. **Pilih titik tengahnya secara acak di cakram.** Titik itu harus terletak di cakram berjari-jari $\frac r2$, yang luasnya seperempat. Jawabannya $\frac14$. ¦ **Choose its midpoint at random in the disc.** It must lie in the disc of radius $\frac r2$, which has a quarter of the area. The answer is $\frac14$.
. **Kesimpulannya.** Tidak ada yang salah hitung. Kata "acak" belum menentukan $P$, dan soalnya belum lengkap sebelum $P$ dituliskan. $\blacksquare$ ¦ **The conclusion.** Nobody miscalculated. The word "random" does not yet fix $P$, and the problem is not complete until $P$ has been written down. $\blacksquare$
}
{ **Topi yang tertukar.** $n$ orang menitipkan topinya, dan saat pulang setiap orang menerima sebuah topi secara acak. Berapa peluang bahwa **tidak seorang pun** mendapat topinya sendiri? Ke mana peluang itu menuju untuk $n\to\infty$? ¦ **Mixed-up hats.** $n$ people hand in their hats, and on leaving each receives a hat at random. What is the probability that **nobody** gets their own hat? Where does that probability tend as $n\to\infty$?
. **Rumus gabungan untuk banyak kejadian.** Dengan mengulangi rumus untuk dua kejadian didapat $P(\bigcup A_i)=\sum P(A_i)-\sum P(A_iA_j)+\sum P(A_iA_jA_k)-\dots$. Ambil $A_i$ sebagai "orang ke-$i$ mendapat topinya sendiri". ¦ **The union formula for many events.** Repeating the formula for two events gives $P(\bigcup A_i)=\sum P(A_i)-\sum P(A_iA_j)+\sum P(A_iA_jA_k)-\dots$. Take $A_i$ to be "person $i$ gets their own hat".
. **Satu suku.** Untuk $k$ orang tertentu peluang semuanya mendapat topinya $\frac{(n-k)!}{n!}$. Ada $\binom nk$ pilihan $k$ orang, dan $\binom nk\frac{(n-k)!}{n!}=\frac1{k!}$. ¦ **One term.** For $k$ given people the probability that all get their own hats is $\frac{(n-k)!}{n!}$. There are $\binom nk$ choices of $k$ people, and $\binom nk\frac{(n-k)!}{n!}=\frac1{k!}$.
. **Hasilnya.** Peluang bahwa tidak seorang pun mendapat topinya adalah $\sum_{k=0}^n\frac{(-1)^k}{k!}\to e^{-1}=0.3679$. Untuk $n=5$ nilainya sudah $\frac{44}{120}=0.3667$. Untuk sepuluh orang atau sejuta orang jawabannya hampir sama. $\blacksquare$ ¦ **The result.** The probability that nobody gets their own hat is $\sum_{k=0}^n\frac{(-1)^k}{k!}\to e^{-1}=0.3679$. For $n=5$ it is already $\frac{44}{120}=0.3667$. For ten people or a million the answer is almost the same. $\blacksquare$
}
{ **Olimpiade: persegi yang dijatuhkan.** Bidang dipenuhi ubin berbentuk persegi dengan sisi 1, seperti kertas berpetak. Sebuah persegi lain dengan sisi 1 dijatuhkan di atasnya. Letak pusatnya merata di dalam sebuah ubin, dan sudut kemiringannya merata dan bebas dari letaknya. Berapa peluang bahwa persegi itu tidak menutupi satu pun titik sudut ubin? ¦ **Olympiad: a dropped square.** The plane is covered with square tiles of side 1, like squared paper. Another square of side 1 is dropped on it. The position of its centre is uniform within a tile, and its angle of tilt is uniform and independent of the position. What is the probability that the square covers no corner of any tile?
. Sumber: [Putnam 2021, soal B1](https://kskedlaya.org/putnam-archive/2021.pdf), ditulis dengan kata-kata kita sendiri. ¦ Source: [Putnam 2021, problem B1](https://kskedlaya.org/putnam-archive/2021.pdf), written in our own words.
. **Apa yang acak.** Pusatnya merata di satu ubin, dan karena simetri cukup kita ambil sudut $\theta$ yang merata di $\left(0,\frac\pi2\right)$. Kita cari dulu peluangnya untuk $\theta$ yang tetap. ¦ **What is random.** The centre is uniform in one tile, and by symmetry it is enough to take an angle $\theta$ uniform on $\left(0,\frac\pi2\right)$. First we find the probability for a fixed $\theta$.
. **Pusat yang aman.** Sebuah titik sudut ubin tertutup tepat kalau pusat persegi terletak di dalam persegi miring yang sama besar, yang berpusat di titik sudut itu. Di sekitar keempat titik sudut ubin ada empat persegi miring seperti itu. Yang tersisa di tengah ubin adalah sebuah persegi miring. ¦ **The safe centres.** A tile corner is covered exactly when the centre of the square lies inside an equal tilted square centred at that corner. Around the four corners of the tile there are four such tilted squares. What is left in the middle of the tile is a tilted square.
. **Sisinya.** Ukur sepanjang salah satu arah persegi miring itu. Dari titik sudut ubin yang satu ke yang di seberangnya jaraknya $\sin\theta+\cos\theta$. Di kedua ujung persegi yang terlarang mengambil masing-masing $\frac12$. Jadi sisi persegi yang aman $\sin\theta+\cos\theta-1$. ¦ **Its side.** Measure along one of the directions of the tilted square. From one tile corner to the opposite one the distance is $\sin\theta+\cos\theta$. At both ends the forbidden squares take $\frac12$ each. So the safe square has side $\sin\theta+\cos\theta-1$.
. **Rata-rata atas semua sudut.** Luas ubinnya 1, jadi peluangnya adalah rata-rata luas yang aman: ¦ **The mean over all angles.** The tile has area 1, so the probability is the mean of the safe area:
= \frac2\pi\int_0^{\pi/2}(\sin\theta+\cos\theta-1)^2\,d\theta=\frac2\pi\left(\pi+1-4\right)=2-\frac6\pi=0.0901\quad\blacksquare
}
? $P(A)=0.7$ dan $P(B)=0.6$. Berapa nilai terkecil yang mungkin untuk $P(AB)$? ¦ $P(A)=0.7$ and $P(B)=0.6$. What is the smallest possible value of $P(AB)$?
+ 0.3
- 0.42
- 0
- 0.1
^ $P(AB)=P(A)+P(B)-P(A\cup B)\ge1.3-1$, karena sebuah peluang paling besar 1. ¦ $P(AB)=P(A)+P(B)-P(A\cup B)\ge1.3-1$, because a probability is at most 1.
? Tiga kejadian masing-masing punya peluang 0.02. Apa yang pasti benar tentang peluang gabungannya, tanpa informasi lain? ¦ Three events have probability 0.02 each. What is certainly true of the probability of their union, without other information?
+ Paling besar 0.06 ¦ At most 0.06
- Tepat 0.06 ¦ Exactly 0.06
- $1-0.98^3$
- Paling kecil 0.06 ¦ At least 0.06
^ Ini batas gabungan. Nilai $1-0.98^3$ baru benar kalau ketiganya saling bebas. ¦ This is the union bound. The value $1-0.98^3$ is right only if the three are independent.
? Sebuah titik merata di cakram berjari-jari 1. Berapa peluang bahwa jaraknya ke pusat lebih dari 0.9? ¦ A point is uniform on a disc of radius 1. What is the probability that it is more than 0.9 from the centre?
+ 0.19
- 0.1
- 0.81
- 0.01
^ Bandingkan luasnya: $1-0.9^2=1-0.81$. ¦ Compare the areas: $1-0.9^2=1-0.81$.
? Apa yang bisa dikatakan tentang sebuah kejadian dengan peluang 0? ¦ What can be said of an event with probability 0?
+ Ia tetap bisa terjadi ¦ It can happen all the same
- Ia pasti himpunan kosong ¦ It is certainly the empty set
- Ia tidak pernah diamati ¦ It is never observed
- Ia berarti ada kesalahan di modelnya ¦ It means there is a mistake in the model
^ Setiap titik tertentu di sebuah ruas garis punya peluang 0, dan salah satunya tetap terpilih. ¦ Every particular point of a segment has probability 0, and one of them is chosen all the same.
? Mengapa aksioma ketiga tidak boleh dipakai untuk semua titik di $[0,1]$ sekaligus? ¦ Why may the third axiom not be used for all points of $[0,1]$ together?
+ Titik-titik itu tidak bisa didaftar satu per satu ¦ Those points cannot be listed one by one
- Titik-titik itu saling bertumpuk ¦ Those points overlap
- Banyaknya titik itu berhingga ¦ There are finitely many points
- Peluang setiap titik negatif ¦ The probability of each point is negative
^ Kalau boleh, kita mendapat $1=\sum0=0$. ¦ If it were allowed, we would get $1=\sum0=0$.
? Sebuah dadu dilempar sampai muncul 6. Berapa peluang bahwa banyaknya lemparan genap? ¦ A die is thrown until a 6 comes up. What is the probability that the number of throws is even?
+ $\frac5{11}$
- $\frac12$
- $\frac6{11}$
- $\frac56$
^ Genap berarti "gagal sekali, lalu ganjil", jadi $\frac56$ kali peluang ganjil. Kedua peluang itu berjumlah 1. ¦ Even means "fail once, then odd", so $\frac56$ times the probability of odd. The two add up to 1.
`),
lesson('pr-bayes', 'pr-awal', 'Peluang bersyarat dan Bayes ¦ Conditional probability and Bayes', 'Bab ini menjelaskan bagaimana peluang berubah kalau kita mendapat informasi baru, dan bagaimana arah sebuah syarat dibalik dengan benar. ¦ This chapter explains how probabilities change when we receive new information, and how the direction of a condition is turned around correctly.', String.raw`
. Sebuah tes medis menemukan 99% dari orang yang sakit. Tesmu positif. Seberapa besar peluang bahwa kamu benar-benar sakit? Banyak orang, termasuk banyak dokter, menjawab 99%. Kita akan lihat bahwa jawaban yang benar bisa hanya 20%. ¦ A medical test finds 99% of the people who are ill. Your test is positive. How likely is it that you really are ill? Many people, including many doctors, answer 99%. We shall see that the right answer can be as low as 20%.
. Kesalahannya: 99% adalah peluang tes positif **kalau** seseorang sakit. Yang ditanyakan adalah peluang sakit **kalau** tesnya positif. Kedua hal itu tidak sama, dan bab ini menunjukkan hubungannya. ¦ The mistake: 99% is the probability of a positive test **if** someone is ill. What is asked is the probability of being ill **if** the test is positive. The two are not the same, and this chapter shows how they are related.
# Dunia yang mengecil ¦ A smaller world
: Peluang bersyarat ¦ Conditional probability :: $P(A\mid B)$, dibaca "peluang $A$ kalau $B$ terjadi". Kalau kita tahu bahwa $B$ terjadi, hanya hasil di dalam $B$ yang masih mungkin, dan kita mengukur ulang di dalamnya. ¦ $P(A\mid B)$, read "the probability of $A$ given $B$". If we know that $B$ has happened, only the outcomes in $B$ are still possible, and we measure again inside it.
= P(A\mid B)=\frac{P(AB)}{P(B)},\qquad P(B)>0
. Pembagian dengan $P(B)$ membuat peluang seluruh dunia yang baru itu 1 lagi. Untuk $B$ yang tetap $P(\cdot\mid B)$ memenuhi ketiga [aksioma](#/math/lessons/pr-aksioma). Jadi semua rumus peluang berlaku juga di dalam sebuah syarat. ¦ Dividing by $P(B)$ makes the probability of the whole new world 1 again. For a fixed $B$, $P(\cdot\mid B)$ satisfies all three [axioms](#/math/lessons/pr-aksioma). So all formulas of probability also hold inside a condition.
. Kalau ditulis sebagai perkalian, $P(AB)=P(A\mid B)P(B)$, definisi ini juga berguna untuk percobaan yang terdiri dari beberapa langkah. Kita mengalikan peluang setiap langkah, dengan langkah-langkah sebelumnya sebagai syarat. ¦ Written as a product, $P(AB)=P(A\mid B)P(B)$, this definition is also useful for experiments with several steps. We multiply the probabilities of the steps, with the earlier steps as the condition.
{! Kalau $B_1,B_2,\dots$ terpisah dan bersama memenuhi $\Omega$, maka $P(A)=\sum_iP(A\mid B_i)P(B_i)$ (peluang total) dan $P(B_k\mid A)=\frac{P(A\mid B_k)P(B_k)}{\sum_iP(A\mid B_i)P(B_i)}$ (Bayes). ¦ If $B_1,B_2,\dots$ are disjoint and together fill $\Omega$, then $P(A)=\sum_iP(A\mid B_i)P(B_i)$ (total probability) and $P(B_k\mid A)=\frac{P(A\mid B_k)P(B_k)}{\sum_iP(A\mid B_i)P(B_i)}$ (Bayes).
. **Asumsi:** semua $P(B_i)>0$, dan untuk rumus Bayes juga $P(A)>0$. ¦ **Assumption:** all $P(B_i)>0$, and for Bayes’ formula $P(A)>0$ as well.
. **Langkah 1: potong $A$.** $A$ terdiri dari potongan $AB_1,AB_2,\dots$, yang terpisah. Jadi $P(A)=\sum_iP(AB_i)=\sum_iP(A\mid B_i)P(B_i)$. ¦ **Step 1: cut $A$ up.** $A$ consists of the pieces $AB_1,AB_2,\dots$, which are disjoint. So $P(A)=\sum_iP(AB_i)=\sum_iP(A\mid B_i)P(B_i)$.
. **Langkah 2: hitung $P(AB_k)$ dari dua arah.** $P(B_k\mid A)P(A)=P(A\mid B_k)P(B_k)$. Bagi dengan $P(A)$, dan masukkan langkah 1. $\blacksquare$ ¦ **Step 2: compute $P(AB_k)$ from both sides.** $P(B_k\mid A)P(A)=P(A\mid B_k)P(B_k)$. Divide by $P(A)$, and insert step 1. $\blacksquare$
. **Artinya.** $B_k$ adalah sebuah penjelasan yang mungkin, dan $A$ sebuah pengamatan. $P(B_k)$ disebut peluang **awal** (prior), sebelum pengamatan. $P(B_k\mid A)$ disebut peluang **akhir** (posterior). Rumus Bayes mengubah yang pertama menjadi yang kedua. ¦ **What it means.** $B_k$ is a possible explanation, and $A$ an observation. $P(B_k)$ is called the **prior** probability, before the observation. $P(B_k\mid A)$ is called the **posterior** probability. Bayes’ formula turns the first into the second.
. **Batas berlakunya:** kalau sebuah penjelasan lupa dituliskan di antara $B_i$, semua peluang akhirnya terlalu besar. Rumusnya tidak akan memberi peringatan. ¦ **Where it stops:** if an explanation has been forgotten among the $B_i$, all posterior probabilities come out too large. The formula gives no warning.
}
{= Di sebuah penduduk 0.5% orang sakit. Sebuah tes menemukan 99% dari orang yang sakit, tetapi juga memberi hasil positif untuk 2% dari orang yang sehat. Tesmu positif. Berapa peluang bahwa kamu sakit? ¦ In a population 0.5% of the people are ill. A test finds 99% of the ill people, but also gives a positive result for 2% of the healthy. Your test is positive. What is the probability that you are ill?
. **Hitung dengan orang.** Dari 100000 orang ada 500 yang sakit, dan 495 di antaranya positif. Ada 99500 yang sehat, dan 1990 di antaranya juga positif. ¦ **Count people.** Of 100000 people 500 are ill, and 495 of them test positive. 99500 are healthy, and 1990 of them test positive too.
. **Bandingkan.** Dari $495+1990$ orang yang positif 495 yang sakit, jadi peluangnya $\frac{495}{2485}=0.1992$. ¦ **Compare.** Of the $495+1990$ people who test positive 495 are ill, so the probability is $\frac{495}{2485}=0.1992$.
. **Artinya.** Orang yang sehat jauh lebih banyak. Karena itu 2% kesalahan di antara mereka lebih banyak daripada semua orang yang sakit. ¦ **What it means.** There are far more healthy people. That is why the 2% of errors among them outnumber all the ill.
}
@ pr-pohon Pohon untuk tes medis: kalikan sepanjang cabang, lalu bandingkan dua daun yang positif. ¦ A tree for the medical test: multiply along the branches, then compare the two positive leaves.
& pr-tes Peluang sakit setelah hasil positif, terhadap bagian penduduk yang sakit. Geser persentase tuduhan salahnya. ¦ The probability of being ill after a positive test, against the share of the population that is. Move the percentage of false alarms.
# Bentuk taruhan ¦ The odds form
. Kalau hanya ada dua penjelasan, $H$ dan lawannya $H^c$, ada bentuk yang lebih mudah dihitung di kepala. ¦ If there are only two explanations, $H$ and its opposite $H^c$, there is a form that is easier to compute in your head.
: Taruhan ¦ Odds :: perbandingan $\frac{P(H)}{P(H^c)}$. Peluang $\frac34$ sama dengan taruhan $3:1$. Dari taruhan $o$ peluangnya kembali sebagai $\frac o{1+o}$. ¦ the ratio $\frac{P(H)}{P(H^c)}$. The probability $\frac34$ is the same as odds of $3:1$. From odds $o$ the probability comes back as $\frac o{1+o}$.
{! Kalau bukti $E_1,\dots,E_n$ saling bebas **di dalam** $H$ dan juga di dalam $H^c$, maka $\frac{P(H\mid E_1\cdots E_n)}{P(H^c\mid E_1\cdots E_n)}=\frac{P(H)}{P(H^c)}\prod_i\frac{P(E_i\mid H)}{P(E_i\mid H^c)}$. ¦ If the pieces of evidence $E_1,\dots,E_n$ are independent **within** $H$ and also within $H^c$, then $\frac{P(H\mid E_1\cdots E_n)}{P(H^c\mid E_1\cdots E_n)}=\frac{P(H)}{P(H^c)}\prod_i\frac{P(E_i\mid H)}{P(E_i\mid H^c)}$.
. **Asumsi:** bebas di dalam $H$ berarti $P(E_1\cdots E_n\mid H)=\prod_iP(E_i\mid H)$, dan begitu juga untuk $H^c$. ¦ **Assumption:** independent within $H$ means $P(E_1\cdots E_n\mid H)=\prod_iP(E_i\mid H)$, and likewise for $H^c$.
. **Langkah 1: bagi dua rumus Bayes.** Tulis rumusnya untuk $H$ dan untuk $H^c$, lalu bagi yang satu dengan yang lain. Penyebutnya sama, yaitu $P(E_1\cdots E_n)$, jadi ia hilang. ¦ **Step 1: divide two Bayes formulas.** Write the formula for $H$ and for $H^c$, and divide one by the other. The denominators are the same, $P(E_1\cdots E_n)$, so they cancel.
. **Langkah 2: masukkan asumsinya.** Kedua peluang yang tersisa menjadi hasil kali. $\blacksquare$ ¦ **Step 2: insert the assumption.** The two remaining probabilities become products. $\blacksquare$
. **Artinya.** Bukti bekerja dengan mengalikan. Faktor $\frac{P(E\mid H)}{P(E\mid H^c)}$ disebut **nisbah kemungkinan** (likelihood ratio). ¦ **What it means.** Evidence works by multiplication. The factor $\frac{P(E\mid H)}{P(E\mid H^c)}$ is called the **likelihood ratio**.
. **Batas berlakunya:** dua tes yang salah karena **sebab yang sama** tidak bebas. Mengulangi tes yang sama untuk orang yang sama bisa hampir tidak menambah bukti. ¦ **Where it stops:** two tests that fail for the **same reason** are not independent. Repeating the same test on the same person may add almost no evidence.
}
. Tes medis tadi punya nisbah $\frac{0.99}{0.02}=49.5$. Taruhan awalnya $\frac{0.5}{99.5}=\frac1{199}$, dan sesudah satu hasil positif $\frac{49.5}{199}=0.249$. Kalau tes kedua yang bebas juga positif, taruhannya $0.249\cdot49.5=12.3$, jadi peluangnya $\frac{12.3}{13.3}=0.925$. Nisbah yang sama dipakai untuk memutuskan bit di sebuah [penerima digital](#/signals/lessons/in-uji). ¦ The medical test above has the ratio $\frac{0.99}{0.02}=49.5$. The prior odds are $\frac{0.5}{99.5}=\frac1{199}$, and after one positive result $\frac{49.5}{199}=0.249$. If a second independent test is positive as well, the odds are $0.249\cdot49.5=12.3$, so the probability is $\frac{12.3}{13.3}=0.925$. The same ratio is used to decide bits in a [digital receiver](#/signals/lessons/in-uji).
# Dua paradoks ¦ Two paradoxes
{= (Monty Hall) Di belakang satu dari tiga pintu ada mobil, dan di belakang dua yang lain ada kambing. Kamu memilih pintu 1. Pembawa acara, **yang tahu letak mobilnya** dan tidak pernah membuka pintu mobil atau pintumu, membuka pintu 3. Di sana ada kambing. Apakah sebaiknya kamu pindah ke pintu 2? ¦ (Monty Hall) Behind one of three doors there is a car, and behind the other two there are goats. You choose door 1. The host, **who knows where the car is** and never opens the car’s door or yours, opens door 3. There is a goat. Should you switch to door 2?
. **Peluang pengamatannya.** Kalau mobilnya di 1, ia memilih antara 2 dan 3, jadi ia membuka 3 dengan peluang $\frac12$. Kalau mobilnya di 2, ia harus membuka 3. Kalau mobilnya di 3, ia tidak pernah membuka 3. ¦ **The probability of the observation.** If the car is behind 1, he chooses between 2 and 3, so he opens 3 with probability $\frac12$. If the car is behind 2, he must open 3. If the car is behind 3, he never opens 3.
. **Bayes.** Ketiga peluang awalnya sama, jadi saling menghapus: $P(2\mid\text{buka }3)=\frac1{\frac12+1+0}=\frac23$. Jadi pindahlah. ¦ **Bayes.** The three priors are equal, so they cancel: $P(2\mid\text{opens }3)=\frac1{\frac12+1+0}=\frac23$. So switch.
. **Artinya.** Kalau ia membuka sebuah pintu **secara asal** dan kebetulan ada kambing, nisbahnya $\frac12:\frac12$ dan pindah tidak ada gunanya. Yang penting adalah **bagaimana** informasinya sampai kepada kita. ¦ **What it means.** If he had opened a door **blindly** and there happened to be a goat, the ratio would be $\frac12:\frac12$ and switching would be pointless. What matters is **how** the information reached us.
}
. Paradoks yang kedua disebut paradoks Simpson: sebuah pengobatan bisa kalah secara keseluruhan, padahal ia menang di setiap kelompok. Tabel berikut berisi data yang terkenal tentang dua cara mengobati batu ginjal, A dan B (Charig dkk., 1986). Setiap sel memberi banyaknya yang berhasil dari semua pasien. ¦ The second paradox is called Simpson’s paradox: a treatment can lose overall, although it wins in every group. The following table holds famous data on two ways of treating kidney stones, A and B (Charig et al., 1986). Each cell gives the number of successes out of all patients.
| ¦ | A ¦ A | B ¦ B |
| Batu kecil ¦ Small stones | 81/87 = 93% ¦ 81/87 = 93% | 234/270 = 87% ¦ 234/270 = 87% |
| Batu besar ¦ Large stones | 192/263 = 73% ¦ 192/263 = 73% | 55/80 = 69% ¦ 55/80 = 69% |
| Semua ¦ All | 273/350 = 78% ¦ 273/350 = 78% | 289/350 = 83% ¦ 289/350 = 83% |
. Tidak ada yang salah hitung. Pengobatan A lebih sering diberikan untuk kasus yang berat. Jadi rumus peluang total memakai **bobot yang berbeda** untuk A dan untuk B. Yang relevan untuk seorang pasien adalah baris kelompoknya sendiri. ¦ There is no mistake in the arithmetic. Treatment A was given more often to the hard cases. So the total probability formula uses **different weights** for A and for B. What is relevant to a patient is the row of their own group.
# Ringkasan ¦ Summary
| Rumus ¦ Formula | Namanya ¦ Name |
| $P(A\mid B)=\frac{P(AB)}{P(B)}$ | Peluang bersyarat ¦ Conditional probability |
| $P(A)=\sum P(A\mid B_i)P(B_i)$ | Peluang total ¦ Total probability |
| $P(B_k\mid A)=\frac{P(A\mid B_k)P(B_k)}{P(A)}$ | Rumus Bayes ¦ Bayes’ formula |
| Taruhan baru = taruhan lama × nisbah ¦ New odds = old odds × ratio | Bayes untuk dua penjelasan ¦ Bayes for two explanations |
# Tantangan ¦ Challenges
{ **Anak yang lahir hari Selasa.** Sebuah keluarga punya dua anak. Kamu bertanya apakah paling sedikit salah satunya anak laki-laki yang lahir pada hari Selasa, dan jawabannya ya. Berapa peluang bahwa keduanya laki-laki? Anggap jenis kelamin dan hari lahir merata dan saling bebas. ¦ **The child born on a Tuesday.** A family has two children. You ask whether at least one of them is a boy born on a Tuesday, and the answer is yes. What is the probability that both are boys? Take sex and day of birth to be uniform and independent.
. **Hitung pasangannya.** Setiap anak termasuk salah satu dari $2\cdot7=14$ jenis yang sama mungkin. Pasangan dengan paling sedikit satu "laki-laki Selasa" ada $14^2-13^2=27$. ¦ **Count the pairs.** Every child is one of $2\cdot7=14$ equally likely kinds. There are $14^2-13^2=27$ pairs with at least one "Tuesday boy".
. **Yang keduanya laki-laki** ada $7^2-6^2=13$. Jadi peluangnya $\frac{13}{27}=0.481$. Tanpa informasi tentang hari Selasa jawabannya $\frac13$. ¦ **Those with two boys** number $7^2-6^2=13$. So the probability is $\frac{13}{27}=0.481$. Without the information about Tuesday the answer is $\frac13$.
. **Artinya.** Semakin khusus sebuah ciri, semakin ia menunjuk satu anak tertentu, dan semakin dekat jawabannya ke $\frac12$. Di sini penting bahwa **kamu yang bertanya** tentang ciri itu. $\blacksquare$ ¦ **What it means.** The more special a feature, the more it points at one particular child, and the closer the answer is to $\frac12$. It matters here that **you asked** about the feature. $\blacksquare$
}
{ **Kursi di pesawat.** 100 penumpang naik ke pesawat dengan 100 kursi, satu per satu menurut nomor kursinya. Penumpang pertama lupa nomornya dan duduk di kursi yang acak. Setiap penumpang lain duduk di kursinya sendiri kalau masih kosong, dan kalau tidak di kursi kosong yang acak. Berapa peluang bahwa penumpang terakhir mendapat kursinya sendiri? ¦ **Seats on an aeroplane.** 100 passengers board a plane with 100 seats, one by one in the order of their seat numbers. The first passenger has forgotten the number and takes a random seat. Every other passenger takes their own seat if it is free, and otherwise a random free seat. What is the probability that the last passenger gets their own seat?
. **Kursi mana yang bisa tersisa?** Kursi $j$ dengan $2\le j\le99$ pasti sudah terisi saat penumpang terakhir masuk, karena penumpang $j$ akan mengambilnya kalau masih kosong. Jadi yang tersisa kursi 1 atau kursi 100. ¦ **Which seat can be left?** A seat $j$ with $2\le j\le99$ is certainly taken when the last passenger boards, because passenger $j$ would have taken it if it was free. So what is left is seat 1 or seat 100.
. **Simetri.** Setiap kali seseorang memilih secara acak, kursi 1 dan kursi 100 sama mungkin. Jadi yang mana dari keduanya terisi lebih dulu juga sama mungkin. Jawabannya $\frac12$. $\blacksquare$ ¦ **Symmetry.** Every time someone chooses at random, seat 1 and seat 100 are equally likely. So which of the two is taken first is equally likely as well. The answer is $\frac12$. $\blacksquare$
}
{ **Kendi Pólya.** Sebuah kendi berisi $r$ bola merah dan $b$ bola biru. Setiap kali ambil satu bola secara acak, dan kembalikan bersama $c$ bola baru dengan warna yang sama. Buktikan bahwa pengambilan ke-$n$ merah dengan peluang $\frac r{r+b}$, untuk setiap $n$. ¦ **Pólya’s urn.** An urn holds $r$ red and $b$ blue balls. Each time draw one ball at random, and return it together with $c$ new balls of the same colour. Prove that draw $n$ is red with probability $\frac r{r+b}$, for every $n$.
. **Satu urutan warna.** Kalikan peluang setiap langkah. Untuk urutan dengan $k$ merah dari $n$ pembilangnya $r(r+c)\cdots(r+(k-1)c)\cdot b(b+c)\cdots$, dan penyebutnya $(r+b)(r+b+c)\cdots$. Hasilnya hanya bergantung pada $k$, dan **tidak pada urutannya**. ¦ **One sequence of colours.** Multiply the probabilities of the steps. For a sequence with $k$ reds out of $n$ the numerator is $r(r+c)\cdots(r+(k-1)c)\cdot b(b+c)\cdots$, and the denominator $(r+b)(r+b+c)\cdots$. The result depends only on $k$, and **not on the order**.
. **Tukar dua pengambilan.** Jadi menukar pengambilan ke-1 dengan ke-$n$ tidak mengubah peluang apa pun. Peluang bahwa yang ke-$n$ merah sama dengan peluang bahwa yang ke-1 merah, yaitu $\frac r{r+b}$. $\blacksquare$ ¦ **Swap two draws.** So swapping draw 1 and draw $n$ changes no probability. The probability that draw $n$ is red equals the probability that draw 1 is red, which is $\frac r{r+b}$. $\blacksquare$
}
? Kapan $P(A\mid B)=P(B\mid A)$, kalau $P(AB)>0$? ¦ When is $P(A\mid B)=P(B\mid A)$, if $P(AB)>0$?
+ Kalau $P(A)=P(B)$ ¦ If $P(A)=P(B)$
- Selalu ¦ Always
- Tidak pernah ¦ Never
- Hanya kalau $A$ dan $B$ saling bebas ¦ Only if $A$ and $B$ are independent
^ Pembilangnya sama, yaitu $P(AB)$. Penyebutnya $P(B)$ dan $P(A)$. ¦ The numerators are the same, $P(AB)$. The denominators are $P(B)$ and $P(A)$.
? Taruhan awal untuk $H$ adalah $1:9$. Sebuah bukti 27 kali lebih mungkin kalau $H$ benar. Berapa peluang $H$ sekarang? ¦ The prior odds of $H$ are $1:9$. A piece of evidence is 27 times likelier if $H$ is true. What is the probability of $H$ now?
+ 0.75
- 0.9
- 0.27
- 3
^ Taruhannya menjadi $27:9=3:1$, jadi peluangnya $\frac34$. ¦ The odds become $27:9=3:1$, so the probability is $\frac34$.
? Pabrik 1 membuat 60% dari semua chip, dengan 1% cacat. Pabrik 2 membuat sisanya, dengan 4% cacat. Sebuah chip ternyata cacat. Berapa peluang bahwa ia dari pabrik 2? ¦ Plant 1 makes 60% of all chips, with 1% defective. Plant 2 makes the rest, with 4% defective. A chip turns out to be defective. What is the probability that it came from plant 2?
+ $\frac8{11}$
- $\frac45$
- $\frac25$
- $\frac3{11}$
^ Bandingkan $0.4\cdot4=1.6$ dengan $0.6\cdot1=0.6$: $\frac{1.6}{2.2}$. ¦ Compare $0.4\cdot4=1.6$ with $0.6\cdot1=0.6$: $\frac{1.6}{2.2}$.
? Sebuah tes tidak pernah memberi hasil positif untuk orang yang sehat. Hasilnya positif. Berapa peluang bahwa orang itu sakit? ¦ A test never gives a positive result for a healthy person. The result is positive. What is the probability that the person is ill?
+ 1
- Sama dengan sebelum tesnya ¦ The same as before the test
- Bergantung pada bagian penduduk yang sakit ¦ It depends on the share of the population that is ill
- 0.99
^ Setiap orang dengan hasil positif pasti sakit. ¦ Everyone with a positive result must be ill.
? Dua kartu diambil dari 52 kartu tanpa dikembalikan. Berapa peluang bahwa keduanya as? ¦ Two cards are drawn from 52 without replacement. What is the probability that both are aces?
+ $\frac1{221}$
- $\frac1{169}$
- $\frac1{26}$
- $\frac1{663}$
^ Kalikan $\frac4{52}$ dengan $\frac3{51}$, karena sesudah as pertama tersisa 3 as di antara 51 kartu. ¦ Multiply $\frac4{52}$ by $\frac3{51}$, because after the first ace 3 aces are left among 51 cards.
? Apa yang membuat paradoks Simpson mungkin? ¦ What makes Simpson’s paradox possible?
+ Kelompoknya terbagi tidak sama di antara kedua pengobatan ¦ The groups are divided unequally between the two treatments
- Datanya terlalu sedikit ¦ There is too little data
- Peluang bersyarat bisa lebih dari 1 ¦ Conditional probabilities can exceed 1
- Ada kesalahan pembulatan ¦ There are rounding errors
^ Karena itu bobot di rumus peluang total berbeda untuk kedua pengobatan. ¦ That is why the weights in the total probability formula differ between the treatments.
`),

lesson('pr-bebas', 'pr-awal', 'Kebebasan dan pencacahan ¦ Independence and counting', 'Bab ini menjelaskan kapan peluang boleh dikalikan, dan bagaimana banyaknya hasil dihitung tanpa mendaftarnya satu per satu. ¦ This chapter explains when probabilities may be multiplied, and how the number of outcomes is counted without listing them one by one.', String.raw`
. Mengalikan peluang itu mudah, dan karena itu sering dilakukan tanpa memeriksa apakah boleh. Satu perkalian yang tidak sah pernah ikut membuat orang yang tidak bersalah dihukum, dan pernah membuat risiko pinjaman bank terlihat jauh lebih kecil daripada yang sebenarnya. Jadi kita mulai dari syaratnya. ¦ Multiplying probabilities is easy, and so it is often done without checking whether it is allowed. One illegal multiplication has helped to convict innocent people, and has made the risk of bank loans look far smaller than it really was. So we start with the condition.
# Bebas ¦ Independent
: Kejadian bebas ¦ Independent events :: $A$ dan $B$ saling bebas kalau $P(AB)=P(A)P(B)$. Kalau $P(B)>0$ itu sama dengan $P(A\mid B)=P(A)$: mengetahui bahwa $B$ terjadi tidak mengubah peluang $A$. ¦ $A$ and $B$ are independent if $P(AB)=P(A)P(B)$. If $P(B)>0$ this is the same as $P(A\mid B)=P(A)$: knowing that $B$ has happened does not change the probability of $A$.
. Jangan mencampurkan "bebas" dengan "[terpisah](#/math/lessons/pr-aksioma)". Dua kejadian yang terpisah justru sangat bergantung: kalau yang satu terjadi, yang lain pasti tidak terjadi. ¦ Do not mix up "independent" with "[disjoint](#/math/lessons/pr-aksioma)". Two disjoint events in fact depend on each other strongly: if one happens, the other certainly does not.
{! Kalau $A$ dan $B$ saling bebas, maka $A$ dan $B^c$ juga saling bebas. ¦ If $A$ and $B$ are independent, then $A$ and $B^c$ are independent as well.
. **Asumsi:** $P(AB)=P(A)P(B)$. ¦ **Assumption:** $P(AB)=P(A)P(B)$.
. **Satu langkah.** $A$ terdiri dari $AB$ dan $AB^c$, yang terpisah. Jadi $P(AB^c)=P(A)-P(A)P(B)=P(A)\big(1-P(B)\big)=P(A)P(B^c)$. $\blacksquare$ ¦ **One step.** $A$ consists of $AB$ and $AB^c$, which are disjoint. So $P(AB^c)=P(A)-P(A)P(B)=P(A)\big(1-P(B)\big)=P(A)P(B^c)$. $\blacksquare$
. **Artinya.** Kalau bagian-bagian sebuah alat **bekerja** secara bebas, mereka juga **rusak** secara bebas. ¦ **What it means.** If the parts of a device **work** independently, they also **fail** independently.
. **Batas berlakunya:** ini tentang dua kejadian. Untuk tiga atau lebih kita perlu definisi yang lebih kuat, yang sekarang menyusul. ¦ **Where it stops:** this is about two events. For three or more we need a stronger definition, which follows now.
}
. Untuk lebih dari dua kejadian, "saling bebas" berarti bahwa rumus perkaliannya berlaku untuk **setiap** pilihan dari mereka: untuk setiap pasangan, setiap tiga kejadian, dan seterusnya. Memeriksa pasangan saja tidak cukup. ¦ For more than two events, "independent" means that the product formula holds for **every** selection of them: for every pair, every three events, and so on. Checking pairs alone is not enough.
{! Ada tiga peubah yang bebas berpasangan tetapi tidak saling bebas. Contohnya dua bit acak yang adil $X$ dan $Y$, dan $Z=X\oplus Y$. ¦ There are three variables that are pairwise independent but not independent. An example is two fair random bits $X$ and $Y$, and $Z=X\oplus Y$.
. **Asumsi:** keempat nilai $(X,Y)$ sama mungkin. $\oplus$ adalah XOR: $Z=1$ kalau $X$ dan $Y$ berbeda, dan $Z=0$ kalau sama. ¦ **Assumption:** the four values of $(X,Y)$ are equally likely. $\oplus$ is XOR: $Z=1$ if $X$ and $Y$ differ, and $Z=0$ if they agree.
. **Langkah 1: pasangan.** $X=1$ dan $Z=1$ berarti $X=1$ dan $Y=0$, dengan peluang $\frac14=\frac12\cdot\frac12$. Nilai yang lain sama, dan juga pasangan $Y$ dengan $Z$. ¦ **Step 1: pairs.** $X=1$ and $Z=1$ means $X=1$ and $Y=0$, with probability $\frac14=\frac12\cdot\frac12$. The other values go the same way, and so does the pair $Y$ with $Z$.
. **Langkah 2: ketiganya.** $P(X=Y=Z=1)=0$, bukan $\frac18$, karena dua yang pertama sudah menentukan yang ketiga. $\blacksquare$ ¦ **Step 2: all three.** $P(X=Y=Z=1)=0$, not $\frac18$, because the first two already fix the third. $\blacksquare$
. **Artinya.** Inilah cara kerja bit paritas di [RAID](#/chips/lessons/al-andal): dua cakram mana pun tampak tidak berhubungan, tetapi dari dua cakram yang ketiga bisa dihitung. ¦ **What it means.** This is how the parity bit works in [RAID](#/chips/lessons/al-andal): any two discs look unrelated, but from two discs the third can be computed.
. **Batas berlakunya:** untuk **variansi** sebuah jumlah bebas berpasangan sudah cukup. Lihat [bab tentang beberapa peubah](#/math/lessons/pr-gabungan). ¦ **Where it stops:** for the **variance** of a sum pairwise independence is enough. See the [chapter on several variables](#/math/lessons/pr-gabungan).
}
{= Sebuah sinyal harus melewati bagian A, lalu salah satu dari B1 atau B2, lalu C. Bagian-bagian itu bekerja dengan peluang 0.9, 0.8, 0.8 dan 0.95, dan saling bebas. Berapa peluang bahwa sinyalnya sampai? ¦ A signal must pass part A, then one of B1 or B2, then C. These parts work with probabilities 0.9, 0.8, 0.8 and 0.95, independently. What is the probability that the signal arrives?
. **Bagian yang paralel.** Ia gagal hanya kalau B1 dan B2 keduanya gagal, dengan peluang $0.2^2$. Jadi ia bekerja dengan peluang $1-0.2^2=0.96$. ¦ **The parallel part.** It fails only if B1 and B2 both fail, with probability $0.2^2$. So it works with probability $1-0.2^2=0.96$.
. **Seluruhnya.** Bagian yang berurutan harus semuanya bekerja: $0.9\cdot0.96\cdot0.95=0.8208$. ¦ **The whole.** Parts in sequence must all work: $0.9\cdot0.96\cdot0.95=0.8208$.
. **Hati-hati.** Kalau B1 dan B2 bisa rusak karena satu lonjakan listrik yang sama, mereka tidak bebas, dan angka 0.96 itu terlalu bagus. ¦ **Be careful.** If B1 and B2 can fail from the same power surge, they are not independent, and the figure 0.96 is too good.
}
# Menghitung tanpa mendaftar ¦ Counting without listing
. Kalau semua hasil sama mungkin, peluang sebuah kejadian adalah banyaknya hasil di dalamnya dibagi banyaknya semua hasil. Lalu semuanya menjadi soal menghitung. Tiga rumus menyelesaikan hampir semua kasus. ¦ If all outcomes are equally likely, the probability of an event is the number of outcomes in it divided by the number of all outcomes. Everything then becomes a matter of counting. Three formulas cover almost every case.
* **Urutan:** $n$ benda yang berbeda bisa disusun dengan $n!=n(n-1)\cdots1$ cara. Untuk tempat pertama ada $n$ pilihan, untuk yang kedua $n-1$, dan seterusnya. ¦ **Orders:** $n$ different objects can be arranged in $n!=n(n-1)\cdots1$ ways. There are $n$ choices for the first place, $n-1$ for the second, and so on.
* **Pilihan:** $k$ dari $n$ benda bisa dipilih dengan $\binom nk=\frac{n!}{k!(n-k)!}$ cara, kalau urutannya tidak penting. Kita membagi dengan $k!$ dan $(n-k)!$, karena urutan di dalam kedua kelompok tidak dihitung. ¦ **Choices:** $k$ out of $n$ objects can be chosen in $\binom nk=\frac{n!}{k!(n-k)!}$ ways, if the order does not matter. We divide by $k!$ and $(n-k)!$, because the order within the two groups does not count.
* **Pembagian:** $n$ benda bisa dibagi ke kelompok dengan $n_1,n_2,\dots$ benda dengan $\frac{n!}{n_1!\,n_2!\cdots}$ cara. ¦ **Divisions:** $n$ objects can be divided into groups of $n_1,n_2,\dots$ objects in $\frac{n!}{n_1!\,n_2!\cdots}$ ways.
{! (Binomial) Dalam $n$ percobaan yang saling bebas, masing-masing berhasil dengan peluang $p$, berlaku $P(k\text{ berhasil})=\binom nkp^k(1-p)^{n-k}$. Nilai yang paling mungkin adalah bilangan bulat terbesar yang tidak melebihi $(n+1)p$. ¦ (Binomial) In $n$ independent trials that each succeed with probability $p$, $P(k\text{ successes})=\binom nkp^k(1-p)^{n-k}$. The most likely value is the largest whole number not above $(n+1)p$.
. **Asumsi:** $p$ sama di setiap percobaan, dan semua percobaan saling bebas. ¦ **Assumption:** $p$ is the same in every trial, and all trials are independent.
. **Langkah 1: satu urutan tertentu.** Urutan dengan $k$ keberhasilan punya peluang $p^k(1-p)^{n-k}$, karena bebas. Ada $\binom nk$ urutan seperti itu, dan mereka terpisah. Jumlahkan. ¦ **Step 1: one given sequence.** A sequence with $k$ successes has probability $p^k(1-p)^{n-k}$, by independence. There are $\binom nk$ such sequences, and they are disjoint. Add them.
. **Langkah 2: puncaknya.** Bandingkan dua nilai berurutan: $\frac{P(k)}{P(k-1)}=\frac{(n-k+1)p}{k(1-p)}$. Itu paling sedikit 1 tepat kalau $k\le(n+1)p$. Jadi peluangnya naik sampai di situ, dan sesudahnya turun. $\blacksquare$ ¦ **Step 2: the peak.** Compare two neighbouring values: $\frac{P(k)}{P(k-1)}=\frac{(n-k+1)p}{k(1-p)}$. This is at least 1 exactly when $k\le(n+1)p$. So the probabilities rise up to there, and fall afterwards. $\blacksquare$
. **Batas berlakunya:** kalau kita mengambil $n$ benda **tanpa** mengembalikan, dari $N$ benda yang $K$ di antaranya bertanda, percobaannya tidak bebas. Peluangnya $\frac{\binom Kk\binom{N-K}{n-k}}{\binom Nn}$, dan sebaran ini disebut hipergeometrik. ¦ **Where it stops:** if we draw $n$ objects **without** putting them back, from $N$ objects of which $K$ are marked, the trials are not independent. The probability is $\frac{\binom Kk\binom{N-K}{n-k}}{\binom Nn}$, and this distribution is called hypergeometric.
}
& pr-binom Peluang binomial. Geser $p$, dan lihat puncaknya pindah. ¦ Binomial probabilities. Move $p$ and watch the peak travel.
{= Sebuah kanal membalik setiap bit dengan peluang 0.01, dan semua bit saling bebas. Sebuah kode mengirim 11 bit data dalam blok 15 bit dan bisa memperbaiki satu kesalahan per blok. Berapa peluang bahwa sebuah blok tetap salah? ¦ A channel flips every bit with probability 0.01, all bits independently. A code sends 11 data bits in blocks of 15 bits and can correct one error per block. What is the probability that a block remains wrong?
. **Dengan kode.** Bloknya salah kalau ada dua kesalahan atau lebih. Peluangnya $1-0.99^{15}-15\cdot0.01\cdot0.99^{14}=1-0.8601-0.1303=0.0096$. ¦ **With the code.** The block is wrong if there are two errors or more. The probability is $1-0.99^{15}-15\cdot0.01\cdot0.99^{14}=1-0.8601-0.1303=0.0096$.
. **Tanpa kode.** Dari 11 bit paling sedikit satu salah dengan peluang $1-0.99^{11}=0.105$. Kode itu sebelas kali lebih baik. ¦ **Without a code.** Of 11 bits at least one is wrong with probability $1-0.99^{11}=0.105$. The code is eleven times better.
}
{= Sepuluh paket data disebar secara acak ke 3 jalur. Setiap paket memilih jalurnya merata dan bebas dari yang lain. Berapa peluang bahwa pembagiannya 4, 3 dan 3? ¦ Ten data packets are spread at random over 3 routes. Every packet chooses its route uniformly and independently of the others. What is the probability that they split into 4, 3 and 3?
. **Hitung.** Kalau jalur yang mendapat 4 sudah ditentukan, ada $\frac{10!}{4!\,3!\,3!}=4200$ pembagian dari $3^{10}=59049$. Jalur itu bisa dipilih dengan 3 cara, jadi peluangnya $\frac{3\cdot4200}{59049}=0.2134$. ¦ **Count.** If the route with 4 is given, there are $\frac{10!}{4!\,3!\,3!}=4200$ divisions out of $3^{10}=59049$. That route can be chosen in 3 ways, so the probability is $\frac{3\cdot4200}{59049}=0.2134$.
. **Artinya.** Pembagian yang paling rata pun hanya terjadi kira-kira satu kali dari lima. ¦ **What it means.** Even the most equal split happens only about once in five times.
}
# Ringkasan ¦ Summary
| Lambang ¦ Symbol | Artinya ¦ Meaning |
| $P(AB)=P(A)P(B)$ | $A$ dan $B$ saling bebas ¦ $A$ and $B$ are independent |
| $1-(1-p_1)(1-p_2)$ | Paling sedikit satu dari dua bagian yang bebas bekerja ¦ At least one of two independent parts works |
| $n!$ | Banyaknya urutan $n$ benda ¦ Number of orders of $n$ objects |
| $\binom nk$ | Banyaknya pilihan $k$ dari $n$ ¦ Number of choices of $k$ out of $n$ |
| $\binom nkp^k(1-p)^{n-k}$ | Peluang binomial ¦ Binomial probability |
# Tantangan ¦ Challenges
{ **Soal ulang tahun.** Berapa orang yang dibutuhkan supaya peluang ada dua orang dengan hari ulang tahun yang sama lebih dari $\frac12$? Beri juga sebuah rumus taksiran untuk $N$ hari yang sama mungkin. ¦ **The birthday problem.** How many people are needed for the probability that two share a birthday to exceed $\frac12$? Also give an estimate for $N$ equally likely days.
. **Peluang bahwa semuanya berbeda.** Orang ke-$(i+1)$ harus menghindari $i$ hari, jadi peluangnya $\prod_{i=0}^{n-1}\left(1-\frac iN\right)$. Dengan $1-x\approx e^{-x}$ itu kira-kira $e^{-n(n-1)/2N}$. Ini sama dengan $\frac12$ di $n\approx1.18\sqrt N$. ¦ **The probability that all differ.** Person $i+1$ must avoid $i$ days, so the probability is $\prod_{i=0}^{n-1}\left(1-\frac iN\right)$. With $1-x\approx e^{-x}$ this is about $e^{-n(n-1)/2N}$. It equals $\frac12$ at $n\approx1.18\sqrt N$.
. **Untuk 365 hari** 22 orang memberi peluang 0.4757, dan 23 orang memberi 0.5073. ¦ **For 365 days** 22 people give a probability of 0.4757, and 23 people give 0.5073.
. **Artinya.** Yang dihitung adalah banyaknya **pasangan**, dan itu tumbuh seperti $n^2$. Kunci hash 64 bit karena itu mulai bertabrakan di sekitar $5\cdot10^9$ kunci, bukan di sekitar $10^{19}$. $\blacksquare$ ¦ **What it means.** What counts is the number of **pairs**, and that grows like $n^2$. This is why 64-bit hash keys start to collide around $5\cdot10^9$ keys, not around $10^{19}$. $\blacksquare$
}
{ **Olimpiade: dua pilihan acak.** $k$ dan $n$ bilangan bulat positif, dan $a\ge0$ bulat. Dari $\{1,2,\dots,k+a\}$ dipilih secara acak sebuah himpunan $X$ dengan $k$ anggota. Bebas dari itu, dari $\{1,2,\dots,k+n+a\}$ dipilih secara acak sebuah himpunan $Y$ dengan $n$ anggota. Semua pilihan sama mungkin. Buktikan bahwa peluang anggota terkecil $Y$ lebih besar daripada anggota terbesar $X$ tidak bergantung pada $a$. ¦ **Olympiad: two random choices.** $k$ and $n$ are positive whole numbers, and $a\ge0$ is whole. From $\{1,2,\dots,k+a\}$ a set $X$ with $k$ members is chosen at random. Independently, from $\{1,2,\dots,k+n+a\}$ a set $Y$ with $n$ members is chosen at random. All choices are equally likely. Prove that the probability that the smallest member of $Y$ exceeds the largest member of $X$ does not depend on $a$.
. Sumber: [IMC 2021, soal 2](https://www.imc-math.org.uk/imc2021/imc2021-day1-questions.pdf), ditulis dengan kata-kata kita sendiri. ¦ Source: [IMC 2021, problem 2](https://www.imc-math.org.uk/imc2021/imc2021-day1-questions.pdf), written in our own words.
. **Hitung pasangan yang baik.** Pada sebuah pasangan yang baik $X$ dan $Y$ bersama membentuk $n+k$ bilangan berbeda dari $\{1,\dots,k+n+a\}$, dan $X$ terdiri dari $k$ yang terkecil. Sebaliknya, ambil $n+k$ bilangan seperti itu dan sebut $k$ yang terkecil $X$. Di atasnya masih ada $n$ bilangan, jadi semua anggota $X$ otomatis paling besar $k+a$. Jadi ada $\binom{k+n+a}{n+k}$ pasangan yang baik. ¦ **Count the good pairs.** In a good pair $X$ and $Y$ together form $n+k$ different numbers from $\{1,\dots,k+n+a\}$, and $X$ consists of the $k$ smallest. Conversely, take any $n+k$ such numbers and call the $k$ smallest $X$. There are still $n$ numbers above them, so all members of $X$ are automatically at most $k+a$. So there are $\binom{k+n+a}{n+k}$ good pairs.
. **Bagi dengan semua pasangan.** Tulis semua binomialnya dengan faktorial: ¦ **Divide by all pairs.** Write all the binomials with factorials:
= \frac{\binom{k+n+a}{n+k}}{\binom{k+a}k\binom{k+n+a}n}=\frac{(k+n+a)!}{(n+k)!\,a!}\cdot\frac{k!\,a!}{(k+a)!}\cdot\frac{n!\,(k+a)!}{(k+n+a)!}=\frac{n!\,k!}{(n+k)!}
. Semua faktor dengan $a$ saling menghapus. $\blacksquare$ ¦ All factors with $a$ cancel. $\blacksquare$
}
{ **Olimpiade: sudut lancip di sebuah segi banyak.** $n\ge4$ titik dipilih di sebuah lingkaran, masing-masing merata dan saling bebas. Dihubungkan menurut urutannya, mereka menjadi titik sudut sebuah segi-$n$ yang cembung. Tentukan peluang bahwa paling sedikit satu sudut segi-$n$ itu lancip (kurang dari $90°$). ¦ **Olympiad: acute angles in a polygon.** $n\ge4$ points are chosen on a circle, each uniformly and independently. Joined in order, they become the corners of a convex $n$-gon. Find the probability that at least one angle of this $n$-gon is acute (less than $90°$).
. Sumber: [Putnam 2005, soal A6](https://kskedlaya.org/putnam-archive/2005.pdf), ditulis dengan kata-kata kita sendiri. Jawabannya $\frac{n(n-2)}{2^{n-1}}$. ¦ Source: [Putnam 2005, problem A6](https://kskedlaya.org/putnam-archive/2005.pdf), written in our own words. The answer is $\frac{n(n-2)}{2^{n-1}}$.
. **Kapan sebuah sudut lancip?** Menurut teorema sudut keliling, sudut di titik $P$ lancip tepat kalau semua titik lain terletak di sebuah busur yang lebih pendek daripada setengah lingkaran dan tidak memuat $P$. ¦ **When is an angle acute?** By the inscribed angle theorem, the angle at the point $P$ is acute exactly if all other points lie in an arc that is shorter than half the circle and does not contain $P$.
. **Ubah cara memilihnya.** Pilih dulu $n$ **garis tengah** secara acak, lalu untuk setiap garis tengah salah satu dari kedua ujungnya. Itu memberi sebaran yang sama. Untuk garis tengah yang sudah dipilih ada $2^n$ pilihan ujung yang sama mungkin. Kita hitung yang baik. ¦ **Change the way of choosing.** First choose $n$ random **diameters**, then for each diameter one of its two ends. This gives the same distribution. For given diameters there are $2^n$ equally likely choices of ends. We count the good ones.
. **Jenis pertama:** $n$ ujung yang berurutan, jadi semuanya di satu setengah lingkaran. Ada $2n$ pilihan seperti itu, dan kedua titik di tepinya punya sudut lancip. ¦ **The first kind:** $n$ consecutive ends, so all in one half circle. There are $2n$ such choices, and the two points at the edge have acute angles.
. **Jenis kedua:** ambil sebuah pilihan jenis pertama, $q_1,\dots,q_n$, dan pindahkan satu titik yang **tidak** di tepi ke ujung seberangnya. Titik yang dipindahkan itu lalu punya sudut lancip. Itu memberi $2n(n-2)$ cara. ¦ **The second kind:** take a choice of the first kind, $q_1,\dots,q_n$, and move one point that is **not** at the edge to the opposite end. The moved point then has an acute angle. That gives $2n(n-2)$ ways.
. **Jangan menghitung dua kali.** Memindahkan titik kedua dari $q_1,q_2,\dots,q_n$ memberi pilihan yang sama dengan memindahkan titik kedua dari belakang di $q_3,\dots,q_n,-q_1,-q_2$, dengan $-q$ ujung di seberang $q$. Itu satu-satunya pengulangan, dan terjadi $2n$ kali. ¦ **Do not count twice.** Moving the second point of $q_1,q_2,\dots,q_n$ gives the same choice as moving the last but one of $q_3,\dots,q_n,-q_1,-q_2$, with $-q$ the end opposite $q$. That is the only repetition, and it occurs $2n$ times.
. **Jumlahnya.** $2n+2n(n-2)-2n=2n(n-2)$ pilihan yang baik dari $2^n$, jadi peluangnya $\frac{n(n-2)}{2^{n-1}}$. $\blacksquare$ ¦ **The sum.** $2n+2n(n-2)-2n=2n(n-2)$ good choices out of $2^n$, so the probability is $\frac{n(n-2)}{2^{n-1}}$. $\blacksquare$
}
? $A$ dan $B$ terpisah, dan keduanya punya peluang yang positif. Apakah mereka saling bebas? ¦ $A$ and $B$ are disjoint, and both have positive probability. Are they independent?
+ Tidak pernah ¦ Never
- Selalu ¦ Always
- Hanya kalau $P(A)=P(B)$ ¦ Only if $P(A)=P(B)$
- Itu bergantung pada ruang sampelnya ¦ That depends on the sample space
^ $P(AB)=0$, sedangkan $P(A)P(B)>0$. ¦ $P(AB)=0$, whereas $P(A)P(B)>0$.
? Berapa peluang paling sedikit satu angka 6 dalam 4 lemparan dadu? ¦ What is the probability of at least one 6 in 4 throws of a die?
+ 0.518
- 0.667
- 0.482
- 0.386
^ Hitung lewat komplemennya: $1-\left(\frac56\right)^4$. ¦ Compute it through the complement: $1-\left(\frac56\right)^4$.
? Berapa susunan yang berbeda dari huruf-huruf kata KATAK? ¦ How many different arrangements do the letters of the word KATAK have?
+ 30
- 120
- 60
- 20
^ Ada 5 huruf dengan dua K dan dua A, jadi $\frac{5!}{2!\,2!}$. ¦ There are 5 letters with two Ks and two As, so $\frac{5!}{2!\,2!}$.
? $n=19$ percobaan dengan $p=0.35$. Berapa banyaknya keberhasilan yang paling mungkin? ¦ $n=19$ trials with $p=0.35$. What is the most likely number of successes?
+ 7, dan 6 sama mungkinnya ¦ 7, and 6 is equally likely
- 6.65
- 8
- 9
^ $(n+1)p=7$ bulat, jadi perbandingan $P(7)$ dengan $P(6)$ tepat 1. ¦ $(n+1)p=7$ is whole, so the ratio of $P(7)$ to $P(6)$ is exactly 1.
? Dua tes otomatis masing-masing melewatkan sebuah bug dengan peluang 0.1. Kapan peluang bahwa keduanya melewatkannya 0.01? ¦ Two automatic tests each miss a bug with probability 0.1. When is the probability that both miss it 0.01?
+ Kalau keduanya gagal secara saling bebas ¦ If the two fail independently
- Selalu ¦ Always
- Kalau keduanya memeriksa hal yang sama ¦ If both check the same thing
- Kalau hanya ada satu bug ¦ If there is only one bug
^ Dua tes dengan titik buta yang sama tetap punya peluang 0.1 bersama-sama. ¦ Two tests with the same blind spot still have probability 0.1 together.
? Dari 5 insinyur dan 4 dokter dipilih 3 orang secara acak. Berapa peluang bahwa ketiganya insinyur? ¦ From 5 engineers and 4 doctors 3 people are chosen at random. What is the probability that all three are engineers?
+ $\frac5{42}$
- $\frac{125}{729}$
- $\frac59$
- $\frac1{12}$
^ Bagi $\binom53=10$ dengan $\binom93=84$. ¦ Divide $\binom53=10$ by $\binom93=84$.
`),
lesson('pr-diskrit', 'pr-awal', 'Peubah acak diskrit ¦ Discrete random variables', 'Bab ini menjelaskan apa itu peubah acak, harapan dan variansinya, dan mengapa harapan selalu boleh dijumlahkan. ¦ This chapter explains what a random variable is, its expectation and variance, and why expectations may always be added.', String.raw`
. Sampai sekarang kita menghitung peluang sebuah kejadian. Sering kita lebih tertarik pada sebuah **bilangan** yang bergantung pada kebetulan: berapa kali harus melempar, berapa paket yang hilang, berapa untungnya. ¦ So far we computed the probability of an event. Often we are more interested in a **number** that depends on chance: how many throws are needed, how many packets are lost, how large the profit is.
: Peubah acak ¦ Random variable :: sebuah fungsi $X$ yang memberi setiap hasil $\omega$ di [ruang sampel](#/math/lessons/pr-aksioma) sebuah bilangan $X(\omega)$. Ia **diskrit** kalau nilai-nilainya bisa didaftar satu per satu. ¦ a function $X$ that gives every outcome $\omega$ in the [sample space](#/math/lessons/pr-aksioma) a number $X(\omega)$. It is **discrete** if its values can be listed one by one.
: Fungsi massa peluang ¦ Probability mass function :: tabel $p_X(x)=P(X=x)$ dari peluang setiap nilai, disingkat PMF. Semua peluang di tabel itu berjumlah 1. ¦ the table $p_X(x)=P(X=x)$ of the probability of every value, PMF for short. All the probabilities in that table add up to 1.
# Harapan ¦ Expectation
. Kalau sebuah permainan dimainkan sangat sering, berapa rata-rata hasilnya? Nilai $x$ muncul di bagian $p_X(x)$ dari semua permainan, jadi kita menimbang setiap nilai dengan peluangnya. ¦ If a game is played very often, what is the average result? The value $x$ appears in a share $p_X(x)$ of all games, so we weight every value by its probability.
: Harapan ¦ Expectation :: $E[X]=\sum_xx\,p_X(x)$, rata-rata $X$ yang ditimbang dengan peluang. Nama lainnya nilai harapan atau rata-rata. ¦ $E[X]=\sum_xx\,p_X(x)$, the average of $X$ weighted by probability. It is also called the expected value or the mean.
: Variansi ¦ Variance :: $\operatorname{Var}X=E\big[(X-E[X])^2\big]=E[X^2]-E[X]^2$, rata-rata kuadrat jarak dari harapannya. Akarnya disebut **simpangan baku**, dan ia punya satuan yang sama dengan $X$. ¦ $\operatorname{Var}X=E\big[(X-E[X])^2\big]=E[X^2]-E[X]^2$, the mean squared distance from the expectation. Its root is called the **standard deviation**, and it has the same unit as $X$.
{! (Linearitas) $E[aX+bY]=aE[X]+bE[Y]$ untuk konstanta $a$ dan $b$, **tanpa syarat apa pun** tentang hubungan $X$ dengan $Y$. ¦ (Linearity) $E[aX+bY]=aE[X]+bE[Y]$ for constants $a$ and $b$, with **no condition at all** on how $X$ and $Y$ are related.
. **Asumsi:** $\Omega$ bisa didaftar, dan $E|X|$ dan $E|Y|$ berhingga. Maka urutan penjumlahannya boleh diubah. ¦ **Assumption:** $\Omega$ can be listed, and $E|X|$ and $E|Y|$ are finite. Then the order of summation may be changed.
. **Langkah 1: jumlahkan per hasil.** $E[X]=\sum_\omega X(\omega)P(\omega)$, karena semua $\omega$ dengan $X(\omega)=x$ bersama memberi $x\,p_X(x)$. ¦ **Step 1: sum over outcomes.** $E[X]=\sum_\omega X(\omega)P(\omega)$, because all $\omega$ with $X(\omega)=x$ together give $x\,p_X(x)$.
. **Langkah 2: pisahkan jumlahnya.** $\sum_\omega\big(aX(\omega)+bY(\omega)\big)P(\omega)=a\sum_\omega X(\omega)P(\omega)+b\sum_\omega Y(\omega)P(\omega)$. $\blacksquare$ ¦ **Step 2: split the sum.** $\sum_\omega\big(aX(\omega)+bY(\omega)\big)P(\omega)=a\sum_\omega X(\omega)P(\omega)+b\sum_\omega Y(\omega)P(\omega)$. $\blacksquare$
. **Artinya.** Untuk harapan sebuah jumlah kita tidak perlu tahu apakah bagian-bagiannya saling bebas. Satu kalimat itu menyelesaikan soal yang kelihatannya mustahil. ¦ **What it means.** For the expectation of a sum we need not know whether the parts are independent. That one sentence solves problems that look impossible.
. **Batas berlakunya:** untuk **hasil kali** ini tidak berlaku. $E[X\cdot X]$ berbeda dari $E[X]^2$, dan selisihnya tepat variansinya. ¦ **Where it stops:** for **products** this does not hold. $E[X\cdot X]$ differs from $E[X]^2$, and the difference is exactly the variance.
}
: Indikator ¦ Indicator :: peubah $I$ yang bernilai 1 kalau sebuah kejadian terjadi dan 0 kalau tidak. Harapannya sama dengan peluang kejadian itu. ¦ a variable $I$ that is 1 if an event happens and 0 if not. Its expectation equals the probability of that event.
. Ini memberi resep yang kuat. Pecah $X$ menjadi jumlah indikator, cari peluang masing-masing, dan jumlahkan. ¦ This gives a powerful recipe. Split $X$ into a sum of indicators, find the probability of each, and add.
{= $n\ge2$ orang mengambil topi mereka kembali secara acak. Berapa rata-rata banyaknya orang yang mendapat topinya sendiri, dan berapa variansinya? ¦ $n\ge2$ people take their hats back at random. How many people get their own hat on average, and what is the variance?
. **Harapannya.** Ambil $I_i=1$ kalau orang ke-$i$ mendapat topinya. $E[I_i]=\frac1n$, jadi $E[X]=n\cdot\frac1n=1$ untuk **setiap** $n$. Padahal indikator-indikator itu saling bergantung. ¦ **The expectation.** Take $I_i=1$ if person $i$ gets their own hat. $E[I_i]=\frac1n$, so $E[X]=n\cdot\frac1n=1$ for **every** $n$. Yet these indicators depend on one another.
. **Kuadratnya.** $X^2=\sum_iI_i^2+\sum_{i\ne j}I_iI_j$, dan $I_i^2=I_i$. Dua orang tertentu keduanya mendapat topinya dengan peluang $\frac1{n(n-1)}$. Jadi $E[X^2]=1+n(n-1)\cdot\frac1{n(n-1)}=2$. ¦ **The square.** $X^2=\sum_iI_i^2+\sum_{i\ne j}I_iI_j$, and $I_i^2=I_i$. Two given people both get their own hats with probability $\frac1{n(n-1)}$. So $E[X^2]=1+n(n-1)\cdot\frac1{n(n-1)}=2$.
. **Variansinya** $2-1^2=1$, juga untuk setiap $n\ge2$. ¦ **The variance** is $2-1^2=1$, again for every $n\ge2$.
}
# Menunggu ¦ Waiting
{! Kalau $X$ bernilai $0,1,2,\dots$, maka $E[X]=\sum_{k\ge1}P(X\ge k)$. Untuk banyaknya percobaan sampai keberhasilan pertama dengan peluang $p$ didapat $E=\frac1p$ dan $\operatorname{Var}=\frac{1-p}{p^2}$. ¦ If $X$ takes the values $0,1,2,\dots$, then $E[X]=\sum_{k\ge1}P(X\ge k)$. For the number of trials until the first success of probability $p$ this gives $E=\frac1p$ and $\operatorname{Var}=\frac{1-p}{p^2}$.
. **Asumsi:** nilainya bulat dan tidak negatif. Percobaannya saling bebas, dengan $p>0$ yang sama. ¦ **Assumption:** the values are whole and not negative. The trials are independent, with the same $p>0$.
. **Langkah 1: jumlah ekor.** Pandang indikator dari $X\ge1$, $X\ge2$, dan seterusnya. Tepat $X$ dari mereka bernilai 1, jadi jumlahnya $X$. Ambil harapannya. ¦ **Step 1: the sum of tails.** Look at the indicators of $X\ge1$, $X\ge2$, and so on. Exactly $X$ of them are 1, so their sum is $X$. Take the expectation.
. **Langkah 2: menunggu.** $X\ge k$ berarti $k-1$ percobaan yang pertama gagal. Jadi $E[X]=\sum_{k\ge1}(1-p)^{k-1}=\frac1p$. ¦ **Step 2: waiting.** $X\ge k$ means that the first $k-1$ trials failed. So $E[X]=\sum_{k\ge1}(1-p)^{k-1}=\frac1p$.
. **Langkah 3: kuadratnya.** Sebut $m=E[X^2]$. Dengan peluang $p$ kita selesai dalam satu langkah. Kalau tidak, kita mulai lagi dengan satu langkah terbuang. Jadi $m=p+(1-p)E[(1+X)^2]=1+(1-p)\left(\frac2p+m\right)$, dan $m=\frac{2-p}{p^2}$. Variansinya $m-\frac1{p^2}=\frac{1-p}{p^2}$. $\blacksquare$ ¦ **Step 3: the square.** Call $m=E[X^2]$. With probability $p$ we are done in one step. Otherwise we start again with one step lost. So $m=p+(1-p)E[(1+X)^2]=1+(1-p)\left(\frac2p+m\right)$, and $m=\frac{2-p}{p^2}$. The variance is $m-\frac1{p^2}=\frac{1-p}{p^2}$. $\blacksquare$
. **Artinya.** Sesuatu dengan peluang 1 dari 100 rata-rata harus ditunggu 100 kali. Sebaran ini disebut **geometrik**. ¦ **What it means.** Something with a chance of 1 in 100 takes 100 trials on average. This distribution is called **geometric**.
. **Batas berlakunya:** percobaannya harus bebas. Mencoba kunci satu per satu tanpa mengulang lebih cepat, karena yang salah tidak dicoba lagi. ¦ **Where it stops:** the trials must be independent. Trying keys one by one without repeating is faster, because the wrong ones are not tried again.
}
{= (Pengumpul kupon) Setiap bungkus berisi satu dari $n$ jenis kartu, dan semuanya sama mungkin. Rata-rata berapa bungkus yang dibutuhkan sampai semua jenis lengkap? ¦ (The coupon collector) Every packet holds one of $n$ kinds of card, all equally likely. How many packets are needed on average until all kinds are complete?
. **Pecah menjadi masa tunggu.** Kalau sudah ada $i$ jenis, bungkus berikutnya memberi jenis baru dengan peluang $\frac{n-i}n$. Jadi masa tunggunya rata-rata $\frac n{n-i}$. ¦ **Split into waiting times.** If there are $i$ kinds already, the next packet gives a new kind with probability $\frac{n-i}n$. So the wait is $\frac n{n-i}$ on average.
. **Jumlahkan.** $E=n\left(1+\frac12+\dots+\frac1n\right)$. Untuk sebuah dadu, dengan $n=6$, dibutuhkan 14.7 lemparan sampai semua angka pernah muncul. Angka yang terakhir saja butuh 6. ¦ **Add up.** $E=n\left(1+\frac12+\dots+\frac1n\right)$. For a die, with $n=6$, it takes 14.7 throws until every number has come up. The last number alone takes 6.
. **Artinya.** Karena alasan yang sama [coverage](#/chips/lessons/coverage) di verifikasi acak cepat naik sampai 90%, dan sesudah itu macet. ¦ **What it means.** For the same reason [coverage](#/chips/lessons/coverage) in random verification rises quickly to 90%, and then stalls.
}
& pr-kupon Peluang koleksinya sudah lengkap terhadap banyaknya bungkus. Garis putus-putus: bagian jenis yang rata-rata sudah dipunyai. ¦ The probability that the set is complete against the number of packets. Dashed: the average share of kinds already found.
# Harapan yang menipu ¦ Expectations that deceive
. Harapan tidak harus sebuah nilai yang mungkin: satu lemparan dadu punya harapan 3.5. Ia juga tidak harus sebuah nilai yang wajar. Ambil permainan ini: lempar sebuah koin sampai muncul gambar, dan terima $2^n$ rupiah kalau itu terjadi di lemparan ke-$n$. Maka $E=\sum2^{-n}2^n=1+1+1+\dots=\infty$. Namun setengah dari semua pemain hanya mendapat 2 rupiah. ¦ An expectation need not be a possible value: one throw of a die has expectation 3.5. Nor need it be a typical value. Take this game: toss a coin until heads comes up, and receive $2^n$ rupiah if that happens on toss $n$. Then $E=\sum2^{-n}2^n=1+1+1+\dots=\infty$. Yet half of all players get only 2 rupiah.
! Harapan menjawab pertanyaan "berapa hasilnya per permainan, kalau dimainkan sangat sering?". Untuk sesuatu yang hanya terjadi sekali, lihat juga seluruh sebarannya. ¦ The expectation answers the question "how much per game, if it is played very often?". For something that happens only once, look at the whole distribution too.
# Ringkasan ¦ Summary
| Lambang ¦ Symbol | Artinya ¦ Meaning |
| $p_X(x)$ | Peluang bahwa $X=x$ ¦ Probability that $X=x$ |
| $E[X]$ | Harapan: rata-rata yang ditimbang ¦ Expectation: the weighted average |
| $\operatorname{Var}X=E[X^2]-E[X]^2$ | Variansi: ukuran sebarannya ¦ Variance: a measure of the spread |
| $E[aX+bY]=aE[X]+bE[Y]$ | Selalu berlaku ¦ Always valid |
| $\operatorname{Var}(aX+c)=a^2\operatorname{Var}X$ | Geseran tidak berpengaruh, faktor dikuadratkan ¦ Shifts have no effect, factors are squared |
| $E=\frac1p$ | Masa tunggu sampai keberhasilan pertama ¦ Waiting time until the first success |
# Tantangan ¦ Challenges
{ **Olimpiade: puncak di urutan acak.** Bilangan $1,2,\dots,n$ dengan $n\ge2$ disusun dalam sebuah baris, dan semua $n!$ susunan sama mungkin. Sebuah tempat disebut puncak kalau bilangan di sana lebih besar daripada bilangan di setiap tempat di sebelahnya. Tempat di ujung hanya punya satu tetangga. Berapa rata-rata banyaknya puncak? ¦ **Olympiad: peaks in a random order.** The numbers $1,2,\dots,n$ with $n\ge2$ are arranged in a row, and all $n!$ arrangements are equally likely. A place is called a peak if the number there is larger than the number in every place next to it. A place at an end has only one neighbour. What is the mean number of peaks?
. Sumber: [Putnam 2006, soal A4](https://people.eecs.berkeley.edu/~wkahan/MathH90/2006s.pdf), ditulis dengan kata-kata kita sendiri. ¦ Source: [Putnam 2006, problem A4](https://people.eecs.berkeley.edu/~wkahan/MathH90/2006s.pdf), written in our own words.
. **Pakai indikator.** Untuk sebuah tempat di dalam, bilangan yang terbesar dari tiga bilangan sama mungkin di ketiga tempat. Jadi ia puncak dengan peluang $\frac13$. Untuk sebuah ujung peluangnya $\frac12$. ¦ **Use indicators.** For an inner place, the largest of three numbers is equally likely in all three places. So it is a peak with probability $\frac13$. For an end the probability is $\frac12$.
. **Jumlahkan.** $\frac{n-2}3+2\cdot\frac12=\frac{n+1}3$. $\blacksquare$ ¦ **Add up.** $\frac{n-2}3+2\cdot\frac12=\frac{n+1}3$. $\blacksquare$
. Mencari **sebaran** banyaknya puncak jauh lebih sulit, karena tempat-tempat yang bersebelahan saling bergantung. ¦ Finding the **distribution** of the number of peaks is far harder, because neighbouring places depend on one another.
}
{ **Olimpiade: peluang nol yang terkecil.** $X$ sebuah peubah acak yang bernilai bulat dan tidak negatif, dengan $E[X]=1$, $E[X^2]=2$ dan $E[X^3]=5$. Berapa nilai terkecil yang mungkin untuk $P(X=0)$? ¦ **Olympiad: the smallest probability of zero.** $X$ is a random variable with whole values that are not negative, with $E[X]=1$, $E[X^2]=2$ and $E[X^3]=5$. What is the smallest possible value of $P(X=0)$?
. Sumber: [Putnam 2014, soal A4](https://kskedlaya.org/putnam-archive/2014.pdf), ditulis dengan kata-kata kita sendiri. ¦ Source: [Putnam 2014, problem A4](https://kskedlaya.org/putnam-archive/2014.pdf), written in our own words.
. **Cari polinom yang tepat.** Kita tahu harapan setiap polinom berderajat 3 dalam $X$. Kita cari satu yang bernilai 1 di 0 dan tidak positif di setiap bilangan bulat positif. Yang cocok adalah ¦ **Find the right polynomial.** We know the expectation of every polynomial of degree 3 in $X$. We look for one that is 1 at 0 and not positive at every positive whole number. The one that fits is
= f(x)=-\frac{(x-1)(x-2)(x-3)}6=1-x+\frac{x(x-1)}2-\frac{x(x-1)(x-2)}6
. **Ambil harapannya.** Indikator dari $X=0$ paling sedikit $f(X)$, jadi $P(X=0)\ge E[f(X)]$. Dari datanya $E[X(X-1)]=2-1=1$ dan $E[X(X-1)(X-2)]=5-6+2=1$. Jadi $P(X=0)\ge1-1+\frac12-\frac16=\frac13$. ¦ **Take the expectation.** The indicator of $X=0$ is at least $f(X)$, so $P(X=0)\ge E[f(X)]$. From the data $E[X(X-1)]=2-1=1$ and $E[X(X-1)(X-2)]=5-6+2=1$. So $P(X=0)\ge1-1+\frac12-\frac16=\frac13$.
. **Nilai itu tercapai** kalau $X$ hanya bernilai $0$, $1$ dan $3$, dengan peluang $\frac13$, $\frac12$ dan $\frac16$. Memang $\frac12+\frac36=1$, $\frac12+\frac96=2$ dan $\frac12+\frac{27}6=5$. Jawabannya $\frac13$. $\blacksquare$ ¦ **That value is reached** if $X$ takes only the values $0$, $1$ and $3$, with probabilities $\frac13$, $\frac12$ and $\frac16$. Indeed $\frac12+\frac36=1$, $\frac12+\frac96=2$ and $\frac12+\frac{27}6=5$. The answer is $\frac13$. $\blacksquare$
}
{ **Menunggu sebuah pola.** Sebuah koin yang adil dilempar sampai sebuah pola tertentu muncul. Tulis G untuk gambar dan A untuk angka. Mengapa rata-rata dibutuhkan 6 lemparan sampai GG muncul, tetapi hanya 4 sampai GA muncul? ¦ **Waiting for a pattern.** A fair coin is tossed until a given pattern appears. Write H for heads and T for tails. Why does it take 6 tosses on average until HH appears, but only 4 until HT appears?
. **Pola GA.** Tunggu G yang pertama, rata-rata 2 lemparan. Sesudah itu tunggu A yang pertama, juga 2. Lemparan yang gagal sesudah G tetap memberi sebuah G. Jumlahnya 4. ¦ **The pattern HT.** Wait for the first H, 2 tosses on average. After that wait for the first T, again 2. A failed toss after an H still leaves an H. The sum is 4.
. **Pola GG.** Sebut $a$ rata-rata dari awal, dan $b$ rata-rata sesudah satu G. Maka $a=1+\frac b2+\frac a2$ dan $b=1+\frac a2$. Selesaikan: $a=6$. Di sini kegagalan sesudah G membuang semuanya. ¦ **The pattern HH.** Call $a$ the mean from the start, and $b$ the mean after one H. Then $a=1+\frac b2+\frac a2$ and $b=1+\frac a2$. Solve: $a=6$. Here a failure after an H loses everything.
. **Bagaimana keduanya bisa cocok?** Di tempat yang **tertentu** kedua pola sama mungkin, dengan peluang $\frac14$. Namun GG datang bergerombol, misalnya dua kali di dalam GGG. Jadi jarak antar gerombolnya harus lebih besar. $\blacksquare$ ¦ **How can both be true?** At a **given** place the two patterns are equally likely, with probability $\frac14$. But HH comes in clusters, for example twice inside HHH. So the gaps between the clusters must be larger. $\blacksquare$
}
? $E[X]=3$ dan $\operatorname{Var}X=4$. Berapa $E[X^2]$? ¦ $E[X]=3$ and $\operatorname{Var}X=4$. What is $E[X^2]$?
+ 13
- 7
- 25
- 5
^ $E[X^2]=\operatorname{Var}X+E[X]^2=4+9$.
? $\operatorname{Var}X=3$. Berapa $\operatorname{Var}(5-2X)$? ¦ $\operatorname{Var}X=3$. What is $\operatorname{Var}(5-2X)$?
+ 12
- $-6$
- $-1$
- 17
^ Geseran 5 tidak berpengaruh, dan faktor $-2$ dikuadratkan. ¦ The shift 5 has no effect, and the factor $-2$ is squared.
? 20 orang masing-masing masuk ke salah satu dari 5 kamar secara acak. Rata-rata berapa kamar yang kosong? ¦ 20 people each enter one of 5 rooms at random. How many rooms are empty on average?
+ 0.058
- 1
- 0.012
- 0.25
^ Sebuah kamar kosong dengan peluang $0.8^{20}$, dan ada 5 kamar. ¦ A room is empty with probability $0.8^{20}$, and there are 5 rooms.
? Sebuah dadu dilempar sampai muncul 5 atau 6. Rata-rata berapa lemparan? ¦ A die is thrown until a 5 or a 6 comes up. How many throws on average?
+ 3
- 6
- 2
- 1.5
^ Peluang berhasil $\frac13$, jadi masa tunggunya $\frac1{1/3}$. ¦ The probability of success is $\frac13$, so the waiting time is $\frac1{1/3}$.
? Untuk $p=\frac13$, sepuluh lemparan yang pertama gagal. Rata-rata berapa lemparan **lagi** yang dibutuhkan? ¦ For $p=\frac13$, the first ten throws fail. How many **more** throws are needed on average?
+ 3
- 0
- 13
- 1
^ Percobaannya saling bebas, jadi kegagalan yang lalu tidak berpengaruh. ¦ The trials are independent, so past failures have no effect.
? Kapan $E[XY]=E[X]E[Y]$ pasti benar? ¦ When is $E[XY]=E[X]E[Y]$ certainly true?
+ Kalau $X$ dan $Y$ saling bebas ¦ If $X$ and $Y$ are independent
- Selalu, karena linearitas ¦ Always, because of linearity
- Kalau $X=Y$ ¦ If $X=Y$
- Kalau keduanya positif ¦ If both are positive
^ Linearitas hanya tentang penjumlahan, bukan tentang perkalian. ¦ Linearity is only about sums, not about products.
`),
lesson('pr-gabungan', 'pr-awal', 'Beberapa peubah sekaligus ¦ Several variables at once', 'Bab ini menjelaskan bagaimana dua atau lebih peubah acak dipelajari bersama, berapa variansi jumlahnya, dan bagaimana harapan dihitung dengan bersyarat pada langkah pertama. ¦ This chapter explains how two or more random variables are studied together, what the variance of their sum is, and how an expectation is computed by conditioning on the first step.', String.raw`
. Tinggi dan berat badan seseorang keduanya acak, tetapi keduanya berhubungan. Kalau kita hanya punya tabel tinggi badan dan tabel berat badan, hubungan itu hilang. Untuk menyimpannya kita perlu satu tabel untuk keduanya sekaligus. ¦ A person’s height and weight are both random, but they are related. If we have only a table of heights and a table of weights, that relation is lost. To keep it we need one table for both at once.
: PMF gabungan ¦ Joint PMF :: tabel $p_{X,Y}(x,y)=P(X=x,Y=y)$ dari peluang setiap pasangan nilai. Jumlah di sepanjang satu baris, untuk semua $y$, memberi $p_X(x)$. ¦ the table $p_{X,Y}(x,y)=P(X=x,Y=y)$ of the probability of every pair of values. The sum along one row, over all $y$, gives $p_X(x)$.
. Ke arah sebaliknya itu tidak mungkin. Dari $p_X$ dan $p_Y$ saja kita tidak tahu bagaimana keduanya berhubungan. ¦ The other way round is impossible. From $p_X$ and $p_Y$ alone we do not know how the two are related.
# Bebas, dan variansi jumlah ¦ Independence, and the variance of a sum
: Peubah yang saling bebas ¦ Independent variables :: $p_{X,Y}(x,y)=p_X(x)\,p_Y(y)$ untuk **setiap** pasangan nilai $x,y$. ¦ $p_{X,Y}(x,y)=p_X(x)\,p_Y(y)$ for **every** pair of values $x,y$.
: Kovariansi ¦ Covariance :: $\operatorname{Cov}(X,Y)=E\big[(X-E[X])(Y-E[Y])\big]=E[XY]-E[X]E[Y]$. Ia positif kalau $X$ dan $Y$ cenderung besar bersama-sama. Kalau ia nol, $X$ dan $Y$ disebut **tidak berkorelasi**. ¦ $\operatorname{Cov}(X,Y)=E\big[(X-E[X])(Y-E[Y])\big]=E[XY]-E[X]E[Y]$. It is positive if $X$ and $Y$ tend to be large together. If it is zero, $X$ and $Y$ are called **uncorrelated**.
{! Kalau $X$ dan $Y$ saling bebas, maka $E[XY]=E[X]E[Y]$. Kalau $X_1,\dots,X_n$ bebas berpasangan, maka $\operatorname{Var}\sum X_i=\sum\operatorname{Var}X_i$. ¦ If $X$ and $Y$ are independent, then $E[XY]=E[X]E[Y]$. If $X_1,\dots,X_n$ are pairwise independent, then $\operatorname{Var}\sum X_i=\sum\operatorname{Var}X_i$.
. **Asumsi:** semua variansinya berhingga. ¦ **Assumption:** all variances are finite.
. **Langkah 1: hasil kali.** $E[XY]=\sum_{x,y}xy\,p_X(x)p_Y(y)$. Jumlah ganda ini terpisah menjadi $\big(\sum_xx\,p_X(x)\big)\big(\sum_yy\,p_Y(y)\big)$. ¦ **Step 1: the product.** $E[XY]=\sum_{x,y}xy\,p_X(x)p_Y(y)$. This double sum splits into $\big(\sum_xx\,p_X(x)\big)\big(\sum_yy\,p_Y(y)\big)$.
. **Langkah 2: kurangkan harapannya.** Itu tidak mengubah variansi. Jadi kita boleh menganggap semua $E[X_i]=0$. ¦ **Step 2: subtract the expectations.** That does not change the variances. So we may take all $E[X_i]=0$.
. **Langkah 3: uraikan kuadratnya.** $E\big[(\sum X_i)^2\big]=\sum_iE[X_i^2]+\sum_{i\ne j}E[X_iX_j]$. Menurut langkah 1 setiap suku campuran $E[X_i]E[X_j]=0$. $\blacksquare$ ¦ **Step 3: expand the square.** $E\big[(\sum X_i)^2\big]=\sum_iE[X_i^2]+\sum_{i\ne j}E[X_iX_j]$. By step 1 every mixed term is $E[X_i]E[X_j]=0$. $\blacksquare$
. **Artinya.** Yang dijumlahkan adalah variansi, bukan simpangan baku. Jumlah $n$ peubah yang sama punya simpangan baku yang tumbuh seperti $\sqrt n$, lebih lambat daripada $n$. Karena itu rata-rata banyak pengukuran lebih teliti daripada satu pengukuran. ¦ **What it means.** It is the variances that add, not the standard deviations. The sum of $n$ equal variables has a standard deviation that grows like $\sqrt n$, slower than $n$. That is why the mean of many measurements is more precise than one measurement.
. **Batas berlakunya:** yang dipakai hanya bahwa kovariansinya nol. Kalau tidak, tambahkan $2\sum_{i<j}\operatorname{Cov}(X_i,X_j)$. ¦ **Where it stops:** all we used is that the covariances are zero. If they are not, add $2\sum_{i<j}\operatorname{Cov}(X_i,X_j)$.
}
. Contoh yang penting adalah [binomial](#/math/lessons/pr-bebas). Banyaknya keberhasilan adalah jumlah $n$ indikator yang saling bebas, masing-masing dengan harapan $p$ dan variansi $p-p^2=p(1-p)$. Jadi $E=np$ dan $\operatorname{Var}=np(1-p)$. ¦ An important example is the [binomial](#/math/lessons/pr-bebas). The number of successes is a sum of $n$ independent indicators, each with expectation $p$ and variance $p-p^2=p(1-p)$. So $E=np$ and $\operatorname{Var}=np(1-p)$.
& pr-dadu Jumlah beberapa dadu. Dengan 1 datar, dengan 2 segitiga, dan sesudah itu cepat sekali menyerupai lonceng. ¦ The sum of several dice. Flat with 1, a triangle with 2, and very soon after that it resembles a bell.
{! (Tanpa pengembalian) Dari $N$ benda, $K$ di antaranya bertanda, diambil $n$ tanpa dikembalikan. Banyaknya yang bertanda punya $E=np$ dan $\operatorname{Var}=np(1-p)\frac{N-n}{N-1}$, dengan $p=\frac KN$. ¦ (Without replacement) From $N$ objects, $K$ of them marked, $n$ are drawn without putting them back. The number of marked ones has $E=np$ and $\operatorname{Var}=np(1-p)\frac{N-n}{N-1}$, with $p=\frac KN$.
. **Asumsi:** setiap himpunan $n$ benda sama mungkin. ¦ **Assumption:** every set of $n$ objects is equally likely.
. **Langkah 1: indikator.** $I_i=1$ kalau pengambilan ke-$i$ bertanda. Karena simetri $E[I_i]=p$ untuk setiap $i$, dan semua $\operatorname{Cov}(I_i,I_j)$ dengan $i\ne j$ sama. Sebut nilainya $c$. ¦ **Step 1: indicators.** $I_i=1$ if draw $i$ is marked. By symmetry $E[I_i]=p$ for every $i$, and all $\operatorname{Cov}(I_i,I_j)$ with $i\ne j$ are equal. Call their value $c$.
. **Langkah 2: cari $c$ dengan sebuah trik.** Ambil **semua** benda, $n=N$. Banyaknya yang bertanda pasti $K$, jadi variansinya 0: $Np(1-p)+N(N-1)c=0$. Jadi $c=-\frac{p(1-p)}{N-1}$. ¦ **Step 2: find $c$ with a trick.** Draw **all** objects, $n=N$. The number of marked ones is certainly $K$, so its variance is 0: $Np(1-p)+N(N-1)c=0$. So $c=-\frac{p(1-p)}{N-1}$.
. **Langkah 3: untuk $n$ sembarang** variansinya $np(1-p)+n(n-1)c=np(1-p)\left(1-\frac{n-1}{N-1}\right)$. $\blacksquare$ ¦ **Step 3: for any $n$** the variance is $np(1-p)+n(n-1)c=np(1-p)\left(1-\frac{n-1}{N-1}\right)$. $\blacksquare$
. **Artinya.** Kalau $n$ jauh lebih kecil daripada $N$, faktor terakhir hampir 1. Ketelitian sebuah survei bergantung pada banyaknya orang yang **ditanya**, dan hampir tidak pada besarnya negara. ¦ **What it means.** If $n$ is much smaller than $N$, the last factor is almost 1. The precision of a survey depends on how many people are **asked**, and hardly on the size of the country.
. **Batas berlakunya:** orang yang ditanya harus dipilih secara acak. Kalau tidak, menanyai lebih banyak orang tidak menolong. ¦ **Where it stops:** the people asked must be chosen at random. If not, asking more people does not help.
}
# Harapan bersyarat ¦ Conditional expectation
. Rumus [peluang total](#/math/lessons/pr-bayes) juga berlaku untuk harapan. Hitung harapan $X$ untuk setiap nilai $Y$, dan rata-ratakan hasilnya: ¦ The formula of [total probability](#/math/lessons/pr-bayes) also holds for expectations. Compute the expectation of $X$ for every value of $Y$, and average the results:
= E[X]=\sum_yE[X\mid Y=y]\,p_Y(y)
. Di sini $E[X\mid Y=y]$, harapan **bersyarat**, dihitung dengan peluang $P(X=x\mid Y=y)$. Cara yang paling berguna adalah memilih sebagai $Y$ **langkah pertama** dari sebuah proses. Sesudah langkah itu kita sering kembali ke keadaan awal, dan kita mendapat sebuah persamaan untuk harapannya. ¦ Here $E[X\mid Y=y]$, the **conditional** expectation, is computed with the probabilities $P(X=x\mid Y=y)$. The most useful way is to choose for $Y$ the **first step** of a process. After that step we are often back at the start, and we get an equation for the expectation.
{= Seekor tikus di sebuah labirin memilih secara acak salah satu dari tiga pintu. Pintu 1 membawanya keluar dalam 3 menit. Pintu 2 dan pintu 3 mengembalikannya ke tempat semula sesudah 5 dan 7 menit. Tikus itu tidak mengingat apa pun, jadi setiap kali ia memilih lagi secara acak. Rata-rata berapa lama sampai ia keluar? ¦ A mouse in a maze picks one of three doors at random. Door 1 leads it out in 3 minutes. Doors 2 and 3 bring it back to where it was after 5 and 7 minutes. The mouse remembers nothing, so it chooses at random again every time. How long does it take on average until it is out?
. **Persamaannya.** Sebut $T$ rata-rata itu, dan bersyaratlah pada pintu yang pertama: $T=\frac13\cdot3+\frac13(5+T)+\frac13(7+T)$. ¦ **The equation.** Call that mean $T$, and condition on the first door: $T=\frac13\cdot3+\frac13(5+T)+\frac13(7+T)$.
. **Selesaikan.** $\frac T3=5$, jadi $T=15$ menit. ¦ **Solve.** $\frac T3=5$, so $T=15$ minutes.
. **Kalau ia bisa mengingat** pintu yang salah, setiap pintu yang salah dicoba sebelum pintu 1 dengan peluang $\frac12$. Rata-ratanya $3+\frac12\cdot5+\frac12\cdot7=9$ menit. ¦ **If it could remember** the wrong doors, every wrong door is tried before door 1 with probability $\frac12$. The mean is $3+\frac12\cdot5+\frac12\cdot7=9$ minutes.
}
{= Dua dadu dilempar. Berapa rata-rata angka yang terbesar, $M$? Dan yang terkecil? ¦ Two dice are thrown. What is the mean of the larger number, $M$? And of the smaller?
. **Yang terbesar.** $M\ge k$ berarti tidak keduanya di bawah $k$, jadi $P(M\ge k)=1-\left(\frac{k-1}6\right)^2$. Dengan [jumlah ekor](#/math/lessons/pr-diskrit) didapat $E[M]=6-\frac{0+1+4+9+16+25}{36}=\frac{161}{36}=4.472$. ¦ **The larger.** $M\ge k$ means that not both are below $k$, so $P(M\ge k)=1-\left(\frac{k-1}6\right)^2$. The [sum of tails](#/math/lessons/pr-diskrit) gives $E[M]=6-\frac{0+1+4+9+16+25}{36}=\frac{161}{36}=4.472$.
. **Yang terkecil.** Yang terbesar dan yang terkecil bersama sama dengan jumlah kedua dadu, yang rata-ratanya 7. Jadi yang terkecil rata-rata $7-4.472=2.528$. ¦ **The smaller.** The larger and the smaller together equal the sum of the two dice, whose mean is 7. So the smaller has mean $7-4.472=2.528$.
}
# Ringkasan ¦ Summary
| Lambang ¦ Symbol | Artinya ¦ Meaning |
| $p_{X,Y}(x,y)$ | Peluang bahwa $X=x$ dan $Y=y$ ¦ Probability that $X=x$ and $Y=y$ |
| $\operatorname{Cov}(X,Y)$ | $E[XY]-E[X]E[Y]$, nol kalau bebas ¦ $E[XY]-E[X]E[Y]$, zero if independent |
| $\operatorname{Var}\sum X_i=\sum\operatorname{Var}X_i$ | Untuk peubah yang tidak berkorelasi ¦ For uncorrelated variables |
| $np$, $np(1-p)$ | Harapan dan variansi binomial ¦ Expectation and variance of the binomial |
| $E[X]=\sum_yE[X\mid Y=y]\,p_Y(y)$ | Bersyarat, misalnya pada langkah pertama ¦ Conditioning, for example on the first step |
# Tantangan ¦ Challenges
{ **Olimpiade: jumlah yang paling mungkin nol.** Untuk sebuah bilangan $p$ dengan $0\le p\le\frac12$ peubah $X_1,X_2,\dots$ saling bebas, dan masing-masing bernilai $1$ dengan peluang $p$, $-1$ dengan peluang $p$, dan $0$ dengan peluang $1-2p$. Untuk nilai $p$ yang mana berlaku $P\big(\sum a_iX_i=b\big)\le P\big(\sum a_iX_i=0\big)$ untuk setiap $n$ dan semua bilangan bulat positif $a_1,\dots,a_n$ dan bilangan bulat $b$? ¦ **Olympiad: a sum that is most likely zero.** For a number $p$ with $0\le p\le\frac12$ the variables $X_1,X_2,\dots$ are independent, and each is $1$ with probability $p$, $-1$ with probability $p$, and $0$ with probability $1-2p$. For which $p$ does $P\big(\sum a_iX_i=b\big)\le P\big(\sum a_iX_i=0\big)$ hold for every $n$ and all positive whole numbers $a_1,\dots,a_n$ and whole numbers $b$?
. Sumber: [Putnam 2022, soal B5](https://kskedlaya.org/putnam-archive/2022.pdf), ditulis dengan kata-kata kita sendiri. Jawabannya $0\le p\le\frac14$. ¦ Source: [Putnam 2022, problem B5](https://kskedlaya.org/putnam-archive/2022.pdf), written in our own words. The answer is $0\le p\le\frac14$.
. **Sebuah fungsi yang memuat semua peluang.** Tulis $S=\sum a_iX_i$ dan $\phi(t)=E[\cos tS]$. Karena sebaran setiap $X_i$ simetris dan mereka saling bebas, $\phi(t)=\prod_i\big(1-2p+2p\cos a_it\big)$. Rata-rata $\cos(tS)\cos(bt)$ selama satu putaran memilih suku dengan $S=\pm b$, jadi ¦ **A function that holds all probabilities.** Write $S=\sum a_iX_i$ and $\phi(t)=E[\cos tS]$. Since the distribution of every $X_i$ is symmetric and they are independent, $\phi(t)=\prod_i\big(1-2p+2p\cos a_it\big)$. The mean of $\cos(tS)\cos(bt)$ over one turn picks out the terms with $S=\pm b$, so
= P(S=b)=\frac1{2\pi}\int_{-\pi}^{\pi}\phi(t)\cos bt\,dt
. **Untuk $p\le\frac14$** setiap faktor paling sedikit $1-4p\ge0$, jadi $\phi\ge0$. Mengganti $\cos bt$ dengan 1 hanya bisa memperbesar integral itu, jadi $P(S=b)\le P(S=0)$. ¦ **For $p\le\frac14$** every factor is at least $1-4p\ge0$, so $\phi\ge0$. Replacing $\cos bt$ by 1 can only increase the integral, so $P(S=b)\le P(S=0)$.
. **Untuk $\frac14<p<\frac12$** ambil $a_i=2^{i-1}$, yaitu $1,2,4,\dots,2^{n-1}$. $S=0$ hanya terjadi kalau semua $X_i=0$. Untuk $S=1$ harus $X_1=\pm1$, dan sisanya berjumlah 0 atau 2. Dibagi 2 sisa itu soal yang sama dengan $n-1$ peubah. Jadi perbandingan $r_n=\frac{P(S=1)}{P(S=0)}$ memenuhi $r_n=q(1+r_{n-1})$ dengan $q=\frac p{1-2p}>\frac12$. ¦ **For $\frac14<p<\frac12$** take $a_i=2^{i-1}$, that is $1,2,4,\dots,2^{n-1}$. $S=0$ happens only if all $X_i=0$. For $S=1$ we need $X_1=\pm1$, with the rest adding up to 0 or 2. Divided by 2, that rest is the same problem with $n-1$ variables. So the ratio $r_n=\frac{P(S=1)}{P(S=0)}$ obeys $r_n=q(1+r_{n-1})$ with $q=\frac p{1-2p}>\frac12$.
. **Perbandingan itu melewati 1.** Ia menuju $\frac q{1-q}>1$, atau tak hingga kalau $q\ge1$. Jadi untuk $n$ yang cukup besar syaratnya gagal. Untuk $p=\frac12$ sudah $S=X_1$ yang gagal, karena ia tidak pernah 0. $\blacksquare$ ¦ **That ratio passes 1.** It tends to $\frac q{1-q}>1$, or to infinity if $q\ge1$. So for large enough $n$ the condition fails. For $p=\frac12$ already $S=X_1$ fails, because it is never 0. $\blacksquare$
}
{ **Olimpiade: determinan yang acak.** $A$ sebuah matriks $2n\times2n$. Setiap elemennya dipilih 0 atau 1, masing-masing dengan peluang $\frac12$, dan semuanya saling bebas. $A^T$ adalah transposnya. Berapa harapan $\det(A-A^T)$, sebagai fungsi dari $n$? ¦ **Olympiad: a random determinant.** $A$ is a $2n\times2n$ matrix. Every entry is chosen to be 0 or 1, each with probability $\frac12$, and all are independent. $A^T$ is its transpose. What is the expectation of $\det(A-A^T)$, as a function of $n$?
. Sumber: [Putnam 2016, soal B4](https://kskedlaya.org/putnam-archive/2016.pdf), ditulis dengan kata-kata kita sendiri. ¦ Source: [Putnam 2016, problem B4](https://kskedlaya.org/putnam-archive/2016.pdf), written in our own words.
. **Elemen selisihnya.** $m_{ij}=a_{ij}-a_{ji}$ bernilai $1$ atau $-1$ dengan peluang masing-masing $\frac14$, dan 0 kalau tidak. Jadi $E[m_{ij}]=0$ dan $E[m_{ij}^2]=\frac12$ untuk $i\ne j$. Selain itu $m_{ji}=-m_{ij}$ dan $m_{ii}=0$, dan pasangan $\{i,j\}$ yang berbeda saling bebas. ¦ **The entries of the difference.** $m_{ij}=a_{ij}-a_{ji}$ is $1$ or $-1$ with probability $\frac14$ each, and 0 otherwise. So $E[m_{ij}]=0$ and $E[m_{ij}^2]=\frac12$ for $i\ne j$. Moreover $m_{ji}=-m_{ij}$ and $m_{ii}=0$, and different pairs $\{i,j\}$ are independent.
. **Suku yang bertahan.** [Determinan](#/math/lessons/la-determinan) adalah jumlah atas semua permutasi $\sigma$ dari $\operatorname{sgn}\sigma\prod_im_{i\sigma(i)}$. Kalau sebuah pasangan $\{i,j\}$ hanya muncul sekali di hasil kalinya, harapan suku itu 0. Yang bertahan hanya permutasi yang terdiri dari $n$ pertukaran pasangan. ¦ **The terms that survive.** A [determinant](#/math/lessons/la-determinan) is the sum over all permutations $\sigma$ of $\operatorname{sgn}\sigma\prod_im_{i\sigma(i)}$. If a pair $\{i,j\}$ appears only once in the product, the expectation of that term is 0. Only the permutations made up of $n$ swaps of pairs survive.
. **Besar setiap suku.** Tandanya $(-1)^n$, dan hasil kalinya $\prod(-m_{ij}^2)$ memberi sekali lagi $(-1)^n$ dan harapan $2^{-n}$. Jadi setiap suku menyumbang $+2^{-n}$. ¦ **The size of each term.** Its sign is $(-1)^n$, and the product $\prod(-m_{ij}^2)$ gives another $(-1)^n$ and the expectation $2^{-n}$. So every term contributes $+2^{-n}$.
. **Hitung pasangannya.** $2n$ indeks bisa dipasangkan dengan $(2n-1)(2n-3)\cdots3\cdot1$ cara. Jadi harapannya $\frac{(2n-1)(2n-3)\cdots1}{2^n}=\frac{(2n)!}{4^nn!}$. $\blacksquare$ ¦ **Count the pairings.** $2n$ indices can be paired up in $(2n-1)(2n-3)\cdots3\cdot1$ ways. So the expectation is $\frac{(2n-1)(2n-3)\cdots1}{2^n}=\frac{(2n)!}{4^nn!}$. $\blacksquare$
}
{ **Pasangan yang terbalik.** Bilangan $1,\dots,n$ disusun secara acak. Dua bilangan disebut terbalik kalau yang lebih besar berdiri di depan yang lebih kecil. Banyaknya pasangan yang terbalik sama dengan banyaknya langkah di sebuah [insertion sort](#/math/lessons/py-cari). Cari harapan dan variansinya. ¦ **Pairs in the wrong order.** The numbers $1,\dots,n$ are arranged at random. Two numbers are in the wrong order if the larger stands before the smaller. The number of such pairs equals the number of moves in an [insertion sort](#/math/lessons/py-cari). Find its expectation and variance.
. **Bangun susunannya selangkah demi selangkah.** Sisipkan $1,2,\dots,n$ satu per satu di tempat yang acak. Saat $k$ disisipkan, ia berdiri di depan $Y_k$ bilangan yang lebih kecil. $Y_k$ merata di $0,1,\dots,k-1$, dan semua $Y_k$ saling bebas. ¦ **Build the arrangement step by step.** Insert $1,2,\dots,n$ one at a time at random places. When $k$ goes in, it stands before $Y_k$ smaller numbers. $Y_k$ is uniform on $0,1,\dots,k-1$, and all $Y_k$ are independent.
. **Jumlahkan.** $E[Y_k]=\frac{k-1}2$ dan $\operatorname{Var}Y_k=\frac{k^2-1}{12}$. Jadi harapannya $\frac{n(n-1)}4$ dan variansinya $\frac{n(n-1)(2n+5)}{72}$. $\blacksquare$ ¦ **Add up.** $E[Y_k]=\frac{k-1}2$ and $\operatorname{Var}Y_k=\frac{k^2-1}{12}$. So the expectation is $\frac{n(n-1)}4$ and the variance $\frac{n(n-1)(2n+5)}{72}$. $\blacksquare$
}
? $X$ merata di $\{-1,0,1\}$, dan $Y=X^2$. Pernyataan mana yang benar? ¦ $X$ is uniform on $\{-1,0,1\}$, and $Y=X^2$. Which statement is true?
+ Mereka tidak berkorelasi, tetapi tidak bebas ¦ They are uncorrelated, but not independent
- Mereka saling bebas ¦ They are independent
- Mereka berkorelasi positif ¦ They are positively correlated
- Mereka berkorelasi negatif ¦ They are negatively correlated
^ $E[XY]=E[X^3]=0$ dan $E[X]=0$, padahal $X$ menentukan $Y$. ¦ $E[XY]=E[X^3]=0$ and $E[X]=0$, yet $X$ determines $Y$.
? Sebuah koin yang adil dilempar 100 kali. Berapa simpangan baku banyaknya gambar? ¦ A fair coin is tossed 100 times. What is the standard deviation of the number of heads?
+ 5
- 25
- 10
- 50
^ $\sqrt{np(1-p)}=\sqrt{100\cdot\frac14}$.
? $X$ dan $Y$ saling bebas dengan variansi 9 dan 16. Berapa $\operatorname{Var}(X-Y)$? ¦ $X$ and $Y$ are independent with variances 9 and 16. What is $\operatorname{Var}(X-Y)$?
+ 25
- $-7$
- 7
- 5
^ Variansi dijumlahkan, juga untuk sebuah selisih, karena $(-1)^2=1$. ¦ Variances add, for a difference too, because $(-1)^2=1$.
? Sebuah survei menanyai 1000 orang di sebuah kota dengan sejuta penduduk, dan survei lain 1000 orang di sebuah negara dengan 280 juta penduduk. Mana yang lebih teliti? ¦ One survey asks 1000 people in a city of a million, and another asks 1000 people in a country of 280 million. Which is more precise?
+ Keduanya hampir sama teliti ¦ Both are almost equally precise
- Yang di kota, 280 kali lebih teliti ¦ The one in the city, 280 times more precise
- Yang di negara ¦ The one in the country
- Yang di kota, 17 kali lebih teliti ¦ The one in the city, 17 times more precise
^ Faktor $\frac{N-n}{N-1}$ hampir 1 untuk keduanya. ¦ The factor $\frac{N-n}{N-1}$ is almost 1 for both.
? Sebuah percobaan berhasil dengan peluang $\frac14$ dan memakan waktu 3 detik. Ia diulang sampai berhasil. Berapa lama itu rata-rata? ¦ A trial succeeds with probability $\frac14$ and takes 3 seconds. It is repeated until it succeeds. How long does that take on average?
+ 12 detik ¦ 12 seconds
- 4 detik ¦ 4 seconds
- 0.75 detik ¦ 0.75 seconds
- 48 detik ¦ 48 seconds
^ Rata-rata dibutuhkan 4 percobaan, masing-masing 3 detik. ¦ It takes 4 trials on average, of 3 seconds each.
? Diketahui $p_X$ dan $p_Y$. Kapan $p_{X,Y}$ bisa ditentukan dari keduanya? ¦ $p_X$ and $p_Y$ are given. When can $p_{X,Y}$ be determined from them?
+ Kalau juga diketahui bahwa $X$ dan $Y$ saling bebas ¦ If it is also known that $X$ and $Y$ are independent
- Selalu ¦ Always
- Kalau harapan keduanya sama ¦ If their expectations are equal
- Tidak pernah ¦ Never
^ Kalau saling bebas, tabel gabungannya adalah hasil kali $p_X(x)\,p_Y(y)$. ¦ If they are independent, the joint table is the product $p_X(x)\,p_Y(y)$.
`),
];
