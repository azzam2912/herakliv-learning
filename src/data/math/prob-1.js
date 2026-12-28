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
