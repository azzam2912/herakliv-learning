// Probability 6–9: densities, geometric probability, convolution, covariance and total variance. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const PROB_DENSITY = [
lesson('pr-rapat', 'pr-sinambung', 'Peubah acak kontinu ¦ Continuous random variables', 'Bab ini menjelaskan peubah acak yang bisa bernilai berapa saja, bagaimana peluangnya dibaca sebagai luas di bawah sebuah kurva, dan dua sebaran yang paling penting: eksponensial dan Gauss. ¦ This chapter explains random variables that can take any value, how their probabilities are read as areas under a curve, and the two most important distributions: the exponential and the Gaussian.', String.raw`
. Waktu sampai sebuah komponen rusak bukan 1, 2 atau 3 tahun tepat. Ia bisa 2.7183 tahun, atau bilangan positif apa pun. Untuk [peubah diskrit](#/math/lessons/pr-diskrit) kita menulis tabel dengan peluang setiap nilai. Di sini tabel itu tidak berguna, karena setiap nilai yang tepat punya peluang nol. Tabelnya kita ganti dengan sebuah kurva. ¦ The time until a component fails is not exactly 1, 2 or 3 years. It can be 2.7183 years, or any positive number. For [discrete variables](#/math/lessons/pr-diskrit) we wrote a table with the probability of every value. Here such a table is useless, because every exact value has probability zero. We replace the table by a curve.
# Rapat dan CDF ¦ Density and CDF
: Fungsi distribusi kumulatif ¦ Cumulative distribution function :: $F(x)=P(X\le x)$, disingkat CDF. Ia naik dari 0 ke 1, dan ada untuk setiap peubah acak. ¦ $F(x)=P(X\le x)$, CDF for short. It rises from 0 to 1, and it exists for every random variable.
: Rapat peluang ¦ Probability density :: $f(x)=F'(x)$. Luas di bawah $f$ di antara $a$ dan $b$ adalah peluang bahwa $X$ jatuh di sana. Luas seluruhnya 1. ¦ $f(x)=F'(x)$. The area under $f$ between $a$ and $b$ is the probability that $X$ falls there. The total area is 1.
= P(a<X\le b)=\int_a^bf(x)\,dx=F(b)-F(a)
. Perhatikan bahwa $f(x)$ sendiri **bukan** sebuah peluang. Yang merupakan peluang adalah $f(x)\,dx$, yaitu luas sebuah pita yang sempit. Karena itu $f$ boleh lebih dari 1, dan ia punya satuan: per detik untuk sebuah waktu, per volt untuk sebuah tegangan. ¦ Note that $f(x)$ itself is **not** a probability. What is a probability is $f(x)\,dx$, the area of a narrow strip. So $f$ may exceed 1, and it has a unit: per second for a time, per volt for a voltage.
. Harapannya dihitung dengan integral sebagai ganti jumlah: $E[X]=\int x\,f(x)\,dx$, dan lebih umum $E[g(X)]=\int g(x)f(x)\,dx$. Aturan yang sudah kita buktikan untuk peubah diskrit, seperti linearitas, tetap berlaku. ¦ Its expectation is computed with an integral instead of a sum: $E[X]=\int x\,f(x)\,dx$, and more generally $E[g(X)]=\int g(x)f(x)\,dx$. The rules we proved for discrete variables, such as linearity, still hold.
. Contoh yang paling sederhana adalah sebaran **merata** di $[a,b]$: $f=\frac1{b-a}$ di dalam dan 0 di luar. Harapannya $\frac{a+b}2$ dan variansinya $\frac{(b-a)^2}{12}$. ¦ The simplest example is the **uniform** distribution on $[a,b]$: $f=\frac1{b-a}$ inside and 0 outside. Its expectation is $\frac{a+b}2$ and its variance $\frac{(b-a)^2}{12}$.
{! Kalau $U$ merata di $(0,1)$ dan $F$ kontinu dan naik, maka $X=F^{-1}(U)$ punya CDF $F$. Sebaliknya $F(X)$ merata di $(0,1)$. ¦ If $U$ is uniform on $(0,1)$ and $F$ is continuous and increasing, then $X=F^{-1}(U)$ has the CDF $F$. Conversely $F(X)$ is uniform on $(0,1)$.
. **Asumsi:** $F$ naik tegas di tempat $0<F<1$, jadi fungsi baliknya $F^{-1}$ ada. ¦ **Assumption:** $F$ is strictly increasing where $0<F<1$, so its inverse $F^{-1}$ exists.
. **Langkah 1.** $P(X\le x)=P\big(F^{-1}(U)\le x\big)=P\big(U\le F(x)\big)=F(x)$. Yang terakhir berlaku karena $U$ merata. ¦ **Step 1.** $P(X\le x)=P\big(F^{-1}(U)\le x\big)=P\big(U\le F(x)\big)=F(x)$. The last holds because $U$ is uniform.
. **Langkah 2: sebaliknya.** $P\big(F(X)\le u\big)=P\big(X\le F^{-1}(u)\big)=u$. $\blacksquare$ ¦ **Step 2: the converse.** $P\big(F(X)\le u\big)=P\big(X\le F^{-1}(u)\big)=u$. $\blacksquare$
. **Artinya.** Komputer memberi bilangan acak yang merata di $(0,1)$. Dengan teorema ini kita bisa mengubahnya menjadi peubah acak dengan sebaran apa pun. ¦ **What it means.** A computer supplies random numbers that are uniform on $(0,1)$. With this theorem we can turn them into random variables of any distribution.
. **Batas berlakunya:** kalau $F$ punya bagian yang datar atau lompatan, pakai $F^{-1}(u)=\min\{x:F(x)\ge u\}$. Kalimat pertama lalu tetap benar, tetapi yang kedua tidak kalau ada lompatan. ¦ **Where it stops:** if $F$ has flat parts or jumps, use $F^{-1}(u)=\min\{x:F(x)\ge u\}$. The first sentence then stays true, but the second does not if there are jumps.
}
# Tanpa ingatan ¦ Without memory
. Berapa lama kita menunggu peluruhan atom yang berikutnya? Atom tidak menua. Sudah menunggu satu jam tidak membuat peluruhannya lebih dekat. Sifat ini menentukan sebarannya sepenuhnya. ¦ How long do we wait for the next atom to decay? Atoms do not age. Having waited an hour already brings the decay no nearer. This property fixes the distribution completely.
: Sebaran eksponensial ¦ Exponential distribution :: $f(x)=\lambda e^{-\lambda x}$ untuk $x\ge0$, dengan laju $\lambda>0$. Jadi $P(X>x)=e^{-\lambda x}$, dengan harapan $\frac1\lambda$ dan variansi $\frac1{\lambda^2}$. ¦ $f(x)=\lambda e^{-\lambda x}$ for $x\ge0$, with a rate $\lambda>0$. So $P(X>x)=e^{-\lambda x}$, with expectation $\frac1\lambda$ and variance $\frac1{\lambda^2}$.
{! Sebaran eksponensial memenuhi $P(X>s+t\mid X>s)=P(X>t)$ untuk semua $s,t\ge0$, dan ia **satu-satunya** sebaran kontinu di $[0,\infty)$ dengan sifat itu. ¦ The exponential distribution satisfies $P(X>s+t\mid X>s)=P(X>t)$ for all $s,t\ge0$, and it is the **only** continuous distribution on $[0,\infty)$ with that property.
. **Asumsi:** $G(t)=P(X>t)$ kontinu dan positif, dengan $G(0)=1$. ¦ **Assumption:** $G(t)=P(X>t)$ is continuous and positive, with $G(0)=1$.
. **Langkah 1: eksponensial memenuhinya.** $X>s+t$ sudah memuat $X>s$, jadi peluang bersyaratnya $\frac{e^{-\lambda(s+t)}}{e^{-\lambda s}}=e^{-\lambda t}$. ¦ **Step 1: the exponential satisfies it.** $X>s+t$ already contains $X>s$, so the conditional probability is $\frac{e^{-\lambda(s+t)}}{e^{-\lambda s}}=e^{-\lambda t}$.
. **Langkah 2: tidak ada yang lain.** Syaratnya berbunyi $G(s+t)=G(s)G(t)$. Dengan mengulanginya didapat $G\left(\frac mn\right)=G(1)^{m/n}$ untuk setiap pecahan. Karena $G$ kontinu, $G(t)=G(1)^t$ untuk semua $t$. Tulis $G(1)=e^{-\lambda}$. $\blacksquare$ ¦ **Step 2: there is no other.** The condition reads $G(s+t)=G(s)G(t)$. Repeating it gives $G\left(\frac mn\right)=G(1)^{m/n}$ for every fraction. As $G$ is continuous, $G(t)=G(1)^t$ for all $t$. Write $G(1)=e^{-\lambda}$. $\blacksquare$
. **Batas berlakunya:** benda yang menua, seperti bantalan, baterai dan manusia, punya ingatan. Untuk mereka eksponensial paling-paling cocok di usia tengah. ¦ **Where it stops:** things that age, such as bearings, batteries and people, do have memory. For them the exponential fits at best in mid-life.
}
{= Umur sebuah server tersebar eksponensial dengan rata-rata 5 tahun. Berapa peluang bahwa ia bertahan 5 tahun? Dan kalau sudah bertahan, berapa peluang bahwa ia bertahan 5 tahun lagi? ¦ The life of a server is exponentially distributed with mean 5 years. What is the probability that it survives 5 years? And if it has, what is the probability that it survives 5 more?
. **Peluangnya.** $\lambda=\frac15$, jadi $P(X>5)=e^{-1}=0.368$, dan bukan $\frac12$. Untuk 5 tahun berikutnya sekali lagi 0.368. ¦ **The probability.** $\lambda=\frac15$, so $P(X>5)=e^{-1}=0.368$, and not $\frac12$. For the next 5 years it is 0.368 once more.
. **Nilai tengahnya,** yaitu saat setengah dari semua server sudah rusak, adalah $5\ln2=3.47$ tahun. Rata-rata dan nilai tengah berbeda kalau kurvanya tidak simetris. ¦ **The median,** the time at which half of all servers have failed, is $5\ln2=3.47$ years. Mean and median differ if the curve is not symmetric.
}
# Gauss ¦ The Gaussian
. Tinggi badan, galat pengukuran dan derau di sebuah resistor semuanya berbentuk lonceng yang sama. Mengapa begitu akan dijelaskan di [bab tentang limit pusat](#/math/lessons/pr-pusat). Di sini kita berkenalan dengan kurvanya. ¦ Body height, measurement errors and the noise in a resistor all have the same bell shape. Why this is so is explained in the [chapter on the central limit](#/math/lessons/pr-pusat). Here we get to know the curve.
: Sebaran Gauss ¦ Gaussian distribution :: juga disebut normal, ditulis $N(\mu,\sigma^2)$. Rapatnya di bawah ini, dengan rata-rata $\mu$ dan simpangan baku $\sigma$. Kalau $\mu=0$ dan $\sigma=1$ ia disebut **baku**, dan peubahnya ditulis $Z$. ¦ also called normal, written $N(\mu,\sigma^2)$. Its density is given below, with mean $\mu$ and standard deviation $\sigma$. If $\mu=0$ and $\sigma=1$ it is called **standard**, and the variable is written $Z$.
= f(x)=\frac1{\sigma\sqrt{2\pi}}\,e^{-(x-\mu)^2/2\sigma^2}
{! Luas di bawah kurva Gauss adalah 1, rata-ratanya $\mu$, dan variansinya $\sigma^2$. ¦ The area under the Gaussian curve is 1, its mean is $\mu$, and its variance is $\sigma^2$.
. **Asumsi:** dengan $z=\frac{x-\mu}\sigma$ cukup kita periksa $\mu=0$ dan $\sigma=1$. ¦ **Assumption:** with $z=\frac{x-\mu}\sigma$ it is enough to check $\mu=0$ and $\sigma=1$.
. **Langkah 1: luasnya.** Sebut $I=\int e^{-z^2/2}\,dz$. Kuadratnya adalah sebuah integral di bidang, dan di [koordinat kutub](#/math/lessons/mv-lipat) ia mudah: ¦ **Step 1: the area.** Call $I=\int e^{-z^2/2}\,dz$. Its square is an integral over the plane, and in [polar coordinates](#/math/lessons/mv-lipat) that is easy:
= I^2=\iint e^{-(x^2+y^2)/2}\,dx\,dy=\int_0^{2\pi}\!\!\int_0^\infty e^{-r^2/2}\,r\,dr\,d\theta=2\pi
. Jadi $I=\sqrt{2\pi}$, dan itulah asal faktor di depan. ¦ So $I=\sqrt{2\pi}$, and that is where the factor in front comes from.
. **Langkah 2: rata-ratanya** 0, karena kurvanya simetris. ¦ **Step 2: the mean** is 0, because the curve is symmetric.
. **Langkah 3: variansinya.** Dengan integral per bagian $\int z\cdot ze^{-z^2/2}\,dz=\left[-ze^{-z^2/2}\right]+\int e^{-z^2/2}\,dz=I$. Sesudah dibagi $I$ hasilnya 1. $\blacksquare$ ¦ **Step 3: the variance.** By parts $\int z\cdot ze^{-z^2/2}\,dz=\left[-ze^{-z^2/2}\right]+\int e^{-z^2/2}\,dz=I$. Divided by $I$ this is 1. $\blacksquare$
. **Batas berlakunya:** Gauss memberi peluang kecil untuk nilai sejauh apa pun, juga yang negatif. Untuk tinggi badan itu tidak masuk akal, tetapi peluangnya begitu kecil sehingga tidak mengganggu. ¦ **Where it stops:** the Gaussian gives a small probability to values however far away, negative ones too. For body height that makes no sense, but the probability is so small that it does no harm.
}
& pr-gauss Rapat Gauss dan CDF-nya. Lebar $\sigma$ mengubah tinggi puncaknya juga: luasnya tetap 1. ¦ The Gaussian density and its CDF. The width $\sigma$ changes the peak height too: the area stays 1.
. CDF Gauss baku ditulis $\Phi(z)=P(Z\le z)$. Untuknya tidak ada rumus dengan fungsi biasa, tetapi setiap kalkulator ilmiah bisa menghitungnya. Tiga nilai layak diingat: $P(|Z|<1)=0.6827$, $P(|Z|<2)=0.9545$ dan $P(|Z|<3)=0.9973$. ¦ The CDF of the standard Gaussian is written $\Phi(z)=P(Z\le z)$. There is no formula for it with ordinary functions, but every scientific calculator can compute it. Three values are worth remembering: $P(|Z|<1)=0.6827$, $P(|Z|<2)=0.9545$ and $P(|Z|<3)=0.9973$.
{= Offset sebuah komparator, yaitu galat tegangan bandingnya, tersebar Gauss dengan rata-rata 0 dan $\sigma=2$ mV. Sebuah chip berisi 64 komparator yang saling bebas, dan hanya baik kalau semua offsetnya di antara $-6$ dan 6 mV. Berapa persen chip yang baik? ¦ The offset of a comparator, the error of its decision voltage, is Gaussian with mean 0 and $\sigma=2$ mV. A chip contains 64 independent comparators, and is good only if all offsets lie between $-6$ and 6 mV. What percentage of the chips is good?
. **Satu komparator.** 6 mV adalah $3\sigma$, jadi peluangnya $P(|Z|<3)=0.9973$. ¦ **One comparator.** 6 mV is $3\sigma$, so the probability is $P(|Z|<3)=0.9973$.
. **Semuanya.** $0.9973^{64}=0.841$. Kira-kira 84% dari chip itu baik. ¦ **All of them.** $0.9973^{64}=0.841$. About 84% of the chips are good.
. **Artinya.** "Tiga sigma" terdengar aman, tetapi 16% dari chip gagal. Karena itu perancang memakai batas 5 atau 6 sigma. ¦ **What it means.** "Three sigma" sounds safe, yet 16% of the chips fail. That is why designers use limits of 5 or 6 sigma.
}
# Ringkasan ¦ Summary
| Lambang ¦ Symbol | Artinya ¦ Meaning |
| $F(x)=P(X\le x)$ | CDF, naik dari 0 ke 1 ¦ CDF, rises from 0 to 1 |
| $f=F'$ | Rapat: luas di bawahnya adalah peluang ¦ Density: the area below it is probability |
| $F^{-1}(U)$ | Membuat peubah acak dari bilangan merata ¦ Makes a random variable from a uniform number |
| $\lambda e^{-\lambda x}$ | Eksponensial, rata-rata $\frac1\lambda$, tanpa ingatan ¦ Exponential, mean $\frac1\lambda$, without memory |
| $N(\mu,\sigma^2)$ | Gauss dengan rata-rata $\mu$ dan variansi $\sigma^2$ ¦ Gaussian with mean $\mu$ and variance $\sigma^2$ |
| $\Phi(z)$ | CDF Gauss baku ¦ CDF of the standard Gaussian |
# Tantangan ¦ Challenges
{ **Balapan.** $X_1,\dots,X_n$ saling bebas dan tersebar eksponensial dengan laju $\lambda_1,\dots,\lambda_n$. Cari sebaran yang terkecil di antara mereka, dan peluang bahwa nomor $k$ yang terkecil. ¦ **A race.** $X_1,\dots,X_n$ are independent and exponentially distributed with rates $\lambda_1,\dots,\lambda_n$. Find the distribution of the smallest of them, and the probability that number $k$ is the smallest.
. **Yang terkecil.** Ia lebih dari $t$ tepat kalau semuanya lebih dari $t$. Peluangnya $\prod e^{-\lambda_it}=e^{-\Lambda t}$ dengan $\Lambda=\sum\lambda_i$. Jadi ia eksponensial lagi, dan lajunya dijumlahkan. ¦ **The smallest.** It exceeds $t$ exactly if all of them do. The probability is $\prod e^{-\lambda_it}=e^{-\Lambda t}$ with $\Lambda=\sum\lambda_i$. So it is exponential again, and the rates add.
. **Siapa yang menang?** Nomor $k$ selesai di sekitar $t$ dan yang lain belum: $\int_0^\infty\lambda_ke^{-\lambda_kt}\prod_{i\ne k}e^{-\lambda_it}\,dt=\frac{\lambda_k}\Lambda$. $\blacksquare$ ¦ **Who wins?** Number $k$ finishes around $t$ and the others have not: $\int_0^\infty\lambda_ke^{-\lambda_kt}\prod_{i\ne k}e^{-\lambda_it}\,dt=\frac{\lambda_k}\Lambda$. $\blacksquare$
}
{ **Ekor Gauss.** Tulis $\varphi$ untuk rapat Gauss baku. Buktikan $\left(\frac1x-\frac1{x^3}\right)\varphi(x)<P(Z>x)<\frac{\varphi(x)}x$ untuk $x>0$. ¦ **The Gaussian tail.** Write $\varphi$ for the standard Gaussian density. Prove $\left(\frac1x-\frac1{x^3}\right)\varphi(x)<P(Z>x)<\frac{\varphi(x)}x$ for $x>0$.
. **Batas atas.** $\varphi'(t)=-t\varphi(t)$, dan di daerah integrasi $\frac tx>1$. Jadi $\int_x^\infty\varphi\,dt<\int_x^\infty\frac tx\varphi\,dt=\frac{\varphi(x)}x$. ¦ **The upper bound.** $\varphi'(t)=-t\varphi(t)$, and in the region of integration $\frac tx>1$. So $\int_x^\infty\varphi\,dt<\int_x^\infty\frac tx\varphi\,dt=\frac{\varphi(x)}x$.
. **Batas bawah.** Turunan dari $\left(\frac1t-\frac1{t^3}\right)\varphi(t)$ adalah $-\left(1-\frac3{t^4}\right)\varphi(t)$. Jadi ruas kirinya $\int_x^\infty\left(1-\frac3{t^4}\right)\varphi\,dt$, yang kurang dari $\int_x^\infty\varphi\,dt$. $\blacksquare$ ¦ **The lower bound.** The derivative of $\left(\frac1t-\frac1{t^3}\right)\varphi(t)$ is $-\left(1-\frac3{t^4}\right)\varphi(t)$. So the left side is $\int_x^\infty\left(1-\frac3{t^4}\right)\varphi\,dt$, which is less than $\int_x^\infty\varphi\,dt$. $\blacksquare$
. Di $x=6$ kedua batas memberi $9.84\cdot10^{-10}$ dan $1.01\cdot10^{-9}$. Itulah peluang kesalahan $10^{-9}$ yang dipakai sebagai patokan untuk [tautan digital](#/signals/lessons/kd-galat). ¦ At $x=6$ the two bounds give $9.84\cdot10^{-10}$ and $1.01\cdot10^{-9}$. This is the error probability of $10^{-9}$ used as a yardstick for [digital links](#/signals/lessons/kd-galat).
}
{ **Olimpiade: yang tengah dari tiga.** Mulailah dengan sebuah barisan $3^k$ bilangan yang saling bebas dan merata di $[0,1]$. Bagi barisan itu menjadi kelompok tiga bilangan yang berurutan, dan ganti setiap kelompok dengan bilangan yang tengah menurut besarnya. Barisannya sekarang tiga kali lebih pendek. Ulangi $k$ kali, sampai tersisa satu bilangan $X$. Buktikan bahwa $E\left|X-\frac12\right|\ge\frac14\left(\frac23\right)^k$. ¦ **Olympiad: the middle of three.** Start with a sequence of $3^k$ independent numbers, uniform on $[0,1]$. Divide the sequence into groups of three consecutive numbers, and replace every group by the one that is in the middle by size. The sequence is now three times shorter. Repeat this $k$ times, until one number $X$ is left. Prove that $E\left|X-\frac12\right|\ge\frac14\left(\frac23\right)^k$.
. Sumber: [Putnam 2021, soal B6](https://kskedlaya.org/putnam-archive/2021.pdf), ditulis dengan kata-kata kita sendiri. ¦ Source: [Putnam 2021, problem B6](https://kskedlaya.org/putnam-archive/2021.pdf), written in our own words.
. **CDF sesudah satu langkah.** Kalau ketiga bilangan punya CDF $F$, yang tengah paling besar $x$ tepat kalau dua atau tiga di antaranya paling besar $x$. Peluangnya $3F^2(1-F)+F^3=3F^2-2F^3$. Sebut ini $g(F)$. Jadi sesudah $k$ langkah $F_k=g(F_{k-1})$ dengan $F_0(x)=x$. ¦ **The CDF after one step.** If the three numbers have CDF $F$, the middle one is at most $x$ exactly if two or three of them are at most $x$. The probability is $3F^2(1-F)+F^3=3F^2-2F^3$. Call this $g(F)$. So after $k$ steps $F_k=g(F_{k-1})$ with $F_0(x)=x$.
. **Seberapa cepat $g$ menjauh dari $\frac12$?** $g\left(\frac12\right)=\frac12$ dan $g'(u)=6u(1-u)\le\frac32$. Jadi $\left|g(u)-\frac12\right|\le\frac32\left|u-\frac12\right|$. ¦ **How fast does $g$ move away from $\frac12$?** $g\left(\frac12\right)=\frac12$ and $g'(u)=6u(1-u)\le\frac32$. So $\left|g(u)-\frac12\right|\le\frac32\left|u-\frac12\right|$.
. **Buat semuanya dari satu $U$ yang merata.** Ambil $X_k=F_k^{-1}(U)$, yang punya sebaran yang benar. $F_k$ adalah $g$ yang dipakai $k$ kali, jadi $X_{k-1}=g(X_k)$. Maka $\left|X_k-\frac12\right|\ge\frac23\left|X_{k-1}-\frac12\right|$ untuk setiap nilai $U$. ¦ **Make them all from one uniform $U$.** Take $X_k=F_k^{-1}(U)$, which has the right distribution. $F_k$ is $g$ applied $k$ times, so $X_{k-1}=g(X_k)$. Hence $\left|X_k-\frac12\right|\ge\frac23\left|X_{k-1}-\frac12\right|$ for every value of $U$.
. **Ambil harapannya $k$ kali,** mulai dari $E\left|U-\frac12\right|=\frac14$. $\blacksquare$ ¦ **Take expectations $k$ times,** starting from $E\left|U-\frac12\right|=\frac14$. $\blacksquare$
}
? $f(x)=cx^2$ di $[0,3]$ dan 0 di luar. Berapa $c$? ¦ $f(x)=cx^2$ on $[0,3]$ and 0 outside. What is $c$?
+ $\frac19$
- $\frac13$
- $\frac1{27}$
- 9
^ Luasnya harus 1: $c\cdot\frac{27}3=1$. ¦ The area must be 1: $c\cdot\frac{27}3=1$.
? Bolehkah sebuah rapat bernilai 5 di suatu titik? ¦ May a density have the value 5 at some point?
+ Boleh, asalkan luas di bawahnya 1 ¦ Yes, as long as the area below it is 1
- Tidak, karena sebuah peluang paling besar 1 ¦ No, because a probability is at most 1
- Boleh, tetapi hanya untuk peubah diskrit ¦ Yes, but only for discrete variables
- Hanya kalau rata-ratanya 5 ¦ Only if the mean is 5
^ Sebaran merata di $[0,0.2]$ punya rapat 5. ¦ The uniform distribution on $[0,0.2]$ has density 5.
? $X$ tersebar eksponensial dengan rata-rata 4. Berapa $P(X>8)$? ¦ $X$ is exponentially distributed with mean 4. What is $P(X>8)$?
+ 0.135
- 0.5
- 0.0003
- 0.865
^ $\lambda=\frac14$, jadi peluangnya $e^{-8/4}=e^{-2}$. ¦ $\lambda=\frac14$, so the probability is $e^{-8/4}=e^{-2}$.
? $U$ merata di $(0,1)$. Mana yang tersebar eksponensial dengan laju 2? ¦ $U$ is uniform on $(0,1)$. Which of these is exponentially distributed with rate 2?
+ $-\frac12\ln U$
- $-2\ln U$
- $e^{-2U}$
- $2e^{-2U}$
^ $P\left(-\frac12\ln U>x\right)=P\left(U<e^{-2x}\right)=e^{-2x}$.
? Berapa tinggi puncak rapat Gauss dengan $\sigma=0.1$? ¦ How high is the peak of a Gaussian density with $\sigma=0.1$?
+ 3.99
- 0.399
- 1
- 0.0399
^ $\frac1{\sigma\sqrt{2\pi}}=\frac1{0.1\cdot2.507}$.
? Dua server saling bebas, dan umur masing-masing eksponensial dengan rata-rata 6 tahun. Berapa rata-rata waktu sampai yang **pertama** rusak? ¦ Two servers are independent, and the life of each is exponential with mean 6 years. What is the mean time until the **first** fails?
+ 3 tahun ¦ 3 years
- 6 tahun ¦ 6 years
- 12 tahun ¦ 12 years
- 4.2 tahun ¦ 4.2 years
^ Lajunya dijumlahkan: $\frac16+\frac16=\frac13$ per tahun. ¦ The rates add: $\frac16+\frac16=\frac13$ per year.
`),
lesson('pr-buffon', 'pr-sinambung', 'Rapat gabungan dan geometri ¦ Joint densities and geometry', 'Bab ini menjelaskan rapat untuk dua peubah sekaligus, bagaimana sebuah jarum yang dijatuhkan memberi bilangan pi, dan bagaimana rapat berubah kalau koordinatnya diganti. ¦ This chapter explains densities for two variables at once, how a dropped needle yields the number pi, and how a density changes when the coordinates are changed.', String.raw`
. Jatuhkan sebuah jarum ke lantai kayu yang papannya sejajar. Kadang ia memotong sebuah garis di antara papan, dan kadang tidak. Peluangnya ternyata memuat bilangan $\pi$, walaupun tidak ada lingkaran di mana pun. Untuk mengertinya kita perlu dua peubah kontinu sekaligus: letak dan sudut jarum itu. ¦ Drop a needle on a wooden floor with parallel boards. Sometimes it crosses a line between the boards, and sometimes it does not. The probability turns out to contain the number $\pi$, although there is no circle anywhere. To understand this we need two continuous variables at once: the position and the angle of the needle.
: Rapat gabungan ¦ Joint density :: fungsi $f(x,y)$ sehingga $P\big((X,Y)\in D\big)=\iint_Df(x,y)\,dx\,dy$ untuk setiap daerah $D$ di bidang. Ini adalah volume di bawah permukaan $f$ di atas $D$. ¦ a function $f(x,y)$ such that $P\big((X,Y)\in D\big)=\iint_Df(x,y)\,dx\,dy$ for every region $D$ in the plane. This is the volume under the surface $f$ above $D$.
. Integralkan $f(x,y)$ atas semua $y$, dan yang tersisa adalah rapat $X$ sendiri, $f_X(x)$. Kedua peubah saling bebas tepat kalau $f(x,y)=f_X(x)f_Y(y)$. Kebanyakan soal lalu terdiri dari dua langkah: gambar daerahnya, dan integralkan. ¦ Integrate $f(x,y)$ over all $y$, and what is left is the density of $X$ alone, $f_X(x)$. The two variables are independent exactly if $f(x,y)=f_X(x)f_Y(y)$. Most problems then consist of two steps: draw the region, and integrate.
# Jarum Buffon ¦ Buffon's needle
{! Sebuah jarum sepanjang $\ell$ dijatuhkan ke lantai dengan garis-garis sejajar yang berjarak $d\ge\ell$. Peluang bahwa ia memotong sebuah garis adalah $\frac{2\ell}{\pi d}$. ¦ A needle of length $\ell$ is dropped on a floor with parallel lines at distance $d\ge\ell$. The probability that it crosses a line is $\frac{2\ell}{\pi d}$.
. **Asumsi:** jarak $Y$ dari titik tengah jarum ke garis terdekat merata di $\left[0,\frac d2\right]$. Sudut $\Theta$ antara jarum dan garis merata di $[0,\pi)$. Keduanya saling bebas. ¦ **Assumption:** the distance $Y$ from the midpoint of the needle to the nearest line is uniform on $\left[0,\frac d2\right]$. The angle $\Theta$ between the needle and the lines is uniform on $[0,\pi)$. The two are independent.
. **Langkah 1: kapan ia memotong?** Dari titik tengahnya jarum itu menjangkau sejauh $\frac\ell2\sin\Theta$ ke arah garis. Jadi ia memotong tepat kalau $Y\le\frac\ell2\sin\Theta$. Karena $\ell\le d$, batas itu tidak pernah melebihi $\frac d2$. ¦ **Step 1: when does it cross?** From its midpoint the needle reaches $\frac\ell2\sin\Theta$ towards the line. So it crosses exactly if $Y\le\frac\ell2\sin\Theta$. Since $\ell\le d$, that limit never exceeds $\frac d2$.
. **Langkah 2: integralkan rapatnya.** Rapat gabungannya konstan, $\frac2d\cdot\frac1\pi$. Jadi peluangnya $\frac2{\pi d}\int_0^\pi\frac\ell2\sin\theta\,d\theta=\frac{2\ell}{\pi d}$. $\blacksquare$ ¦ **Step 2: integrate the density.** The joint density is constant, $\frac2d\cdot\frac1\pi$. So the probability is $\frac2{\pi d}\int_0^\pi\frac\ell2\sin\theta\,d\theta=\frac{2\ell}{\pi d}$. $\blacksquare$
. **Artinya.** Bilangan $\pi$ masuk lewat sudutnya, karena semua arah sama mungkin. ¦ **What it means.** The number $\pi$ enters through the angle, because all directions are equally likely.
. **Batas berlakunya:** untuk jarum yang panjang, $\ell>d$, peluangnya lebih kecil daripada rumus ini. Namun **rata-rata banyaknya** perpotongan tetap $\frac{2\ell}{\pi d}$, seperti ditunjukkan di tantangan pertama. ¦ **Where it stops:** for a long needle, $\ell>d$, the probability is smaller than this formula. But the **mean number** of crossings is still $\frac{2\ell}{\pi d}$, as the first challenge shows.
}
& pr-jarum Semua cara jatuh: sudut mendatar, jarak ke garis tegak (dalam satuan $d$). Yang di bawah kurva memotong garis, dan peluangnya bagian luas itu. ¦ All ways to fall: angle across, distance to the line upwards (in units of $d$). Those below the curve cross a line, and the probability is that share of the area.
{= Ambil $\ell=d$. Berapa kali jarum itu harus dijatuhkan supaya $\pi$ diketahui dengan simpangan baku 1%? ¦ Take $\ell=d$. How many times must the needle be dropped for $\pi$ to be known with a standard deviation of 1%?
. **Galat relatifnya.** Peluangnya $p=\frac2\pi=0.6366$. Dari $n$ percobaan bagian yang memotong adalah $\hat p$, dengan variansi $\frac{p(1-p)}n$. Jadi simpangan relatifnya $\sqrt{\frac{1-p}{pn}}$. Karena $\pi=\frac2p$, simpangan relatif $\pi$ sama besar. ¦ **The relative error.** The probability is $p=\frac2\pi=0.6366$. In $n$ trials the share that crosses is $\hat p$, with variance $\frac{p(1-p)}n$. So its relative deviation is $\sqrt{\frac{1-p}{pn}}$. As $\pi=\frac2p$, the relative deviation of $\pi$ is the same.
. **Selesaikan.** $n=\frac{0.3634}{0.6366\cdot10^{-4}}=5708$. ¦ **Solve.** $n=\frac{0.3634}{0.6366\cdot10^{-4}}=5708$.
. **Artinya.** Setiap angka tambahan butuh seratus kali lebih banyak percobaan. Ini cara yang buruk untuk menghitung $\pi$, tetapi cara yang bagus untuk memahami [metode Monte Carlo](#/math/lessons/pr-besar). ¦ **What it means.** Every further digit takes a hundred times as many trials. It is a poor way to compute $\pi$, but a good way to understand the [Monte Carlo method](#/math/lessons/pr-besar).
}
# Mengganti koordinat ¦ Changing coordinates
. Kita tahu rapat $X$, dan ingin tahu rapat dari $Y=g(X)$. Kuncinya: peluang di sebuah petak kecil tidak berubah, tetapi lebar petaknya berubah. Kalau $g$ meregangkan, rapatnya turun. ¦ We know the density of $X$, and want the density of $Y=g(X)$. The key: the probability in a small patch does not change, but the width of the patch does. Where $g$ stretches, the density drops.
{! Kalau $Y=g(X)$ dengan $g$ terdiferensial dan naik tegas atau turun tegas, maka $f_Y(y)=\frac{f_X(x)}{|g'(x)|}$ dengan $x=g^{-1}(y)$. Di bidang berlaku $f_{U,V}(u,v)=\frac{f_{X,Y}(x,y)}{|J|}$ dengan $J=\det\frac{\partial(u,v)}{\partial(x,y)}$. ¦ If $Y=g(X)$ with $g$ differentiable and strictly increasing or strictly decreasing, then $f_Y(y)=\frac{f_X(x)}{|g'(x)|}$ with $x=g^{-1}(y)$. In the plane $f_{U,V}(u,v)=\frac{f_{X,Y}(x,y)}{|J|}$ with $J=\det\frac{\partial(u,v)}{\partial(x,y)}$.
. **Asumsi:** petanya satu-satu dan turunannya tidak nol. $J$ adalah [determinan Jacobi](#/math/lessons/mv-lipat), yaitu faktor perubahan luasnya. ¦ **Assumption:** the map is one-to-one and its derivative is not zero. $J$ is the [Jacobian determinant](#/math/lessons/mv-lipat), the factor by which areas change.
. **Langkah 1: $g$ naik.** $F_Y(y)=P\big(X\le g^{-1}(y)\big)=F_X\big(g^{-1}(y)\big)$. Turunkan dengan aturan rantai. ¦ **Step 1: $g$ increasing.** $F_Y(y)=P\big(X\le g^{-1}(y)\big)=F_X\big(g^{-1}(y)\big)$. Differentiate with the chain rule.
. **Langkah 2: $g$ turun.** Di sini $F_Y(y)=1-F_X\big(g^{-1}(y)\big)$. Tanda minusnya dan $g'<0$ bersama memberi nilai mutlaknya. ¦ **Step 2: $g$ decreasing.** Here $F_Y(y)=1-F_X\big(g^{-1}(y)\big)$. The minus sign and $g'<0$ together give the absolute value.
. **Langkah 3: di bidang** peluang sebuah petak kecil tetap sama, sedangkan luasnya dikalikan $|J|$. $\blacksquare$ ¦ **Step 3: in the plane** the probability of a small patch stays the same, while its area is multiplied by $|J|$. $\blacksquare$
. **Batas berlakunya:** kalau beberapa $x$ memberi $y$ yang sama, jumlahkan sumbangannya. Untuk $Y=X^2$ didapat $f_Y(y)=\frac{f_X(\sqrt y)+f_X(-\sqrt y)}{2\sqrt y}$. ¦ **Where it stops:** if several $x$ give the same $y$, add their contributions. For $Y=X^2$ this gives $f_Y(y)=\frac{f_X(\sqrt y)+f_X(-\sqrt y)}{2\sqrt y}$.
}
{= (Box dan Muller) $X$ dan $Y$ saling bebas dan keduanya Gauss baku. Bagaimana sebaran jarak $R$ dari titik $(X,Y)$ ke pusat, dan sudutnya $\Theta$? ¦ (Box and Muller) $X$ and $Y$ are independent and both standard Gaussian. How are the distance $R$ of the point $(X,Y)$ from the centre and its angle $\Theta$ distributed?
. **Pindah ke koordinat kutub.** Rapat gabungannya $\frac1{2\pi}e^{-r^2/2}$, dan luas sebuah petak kecil $r\,dr\,d\theta$. Jadi $f_{R,\Theta}=\frac1{2\pi}\cdot re^{-r^2/2}$. ¦ **Go to polar coordinates.** The joint density is $\frac1{2\pi}e^{-r^2/2}$, and a small patch has area $r\,dr\,d\theta$. So $f_{R,\Theta}=\frac1{2\pi}\cdot re^{-r^2/2}$.
. **Baca hasilnya.** Ini hasil kali sebuah fungsi $\theta$ dan sebuah fungsi $r$, jadi $R$ dan $\Theta$ saling bebas. $\Theta$ merata, dan $P(R>r)=e^{-r^2/2}$. Sebaran $R$ ini disebut sebaran **Rayleigh**. ¦ **Read the result.** This is the product of a function of $\theta$ and a function of $r$, so $R$ and $\Theta$ are independent. $\Theta$ is uniform, and $P(R>r)=e^{-r^2/2}$. This distribution of $R$ is called the **Rayleigh** distribution.
. **Gunanya.** Dibaca terbalik ini sebuah resep. Dari dua bilangan merata $U_1$ dan $U_2$ dibuat $\sqrt{-2\ln U_1}\,\cos2\pi U_2$ dan $\sqrt{-2\ln U_1}\,\sin2\pi U_2$. Keduanya Gauss baku dan saling bebas. ¦ **Its use.** Read backwards it is a recipe. From two uniform numbers $U_1$ and $U_2$ make $\sqrt{-2\ln U_1}\,\cos2\pi U_2$ and $\sqrt{-2\ln U_1}\,\sin2\pi U_2$. Both are standard Gaussian, and they are independent.
}
# Bayes dengan rapat ¦ Bayes with densities
. [Rumus Bayes](#/math/lessons/pr-bayes) juga berlaku untuk rapat. Rapat $X$ sesudah kita mengamati $Y=y$ adalah ¦ [Bayes’ formula](#/math/lessons/pr-bayes) also holds for densities. The density of $X$ after we have observed $Y=y$ is
= f_{X\mid Y}(x\mid y)=\frac{f_{Y\mid X}(y\mid x)\,f_X(x)}{\int f_{Y\mid X}(y\mid t)\,f_X(t)\,dt}
. Pembilangnya adalah peluang awal kali kemungkinan pengamatannya. Penyebutnya hanya memastikan bahwa luasnya 1. ¦ The numerator is the prior times the likelihood of the observation. The denominator only makes sure that the area is 1.
{= Umur sebuah lampu tersebar eksponensial, tetapi lajunya $\lambda$ tidak diketahui. Sebelum mengamati, kita menganggap $\lambda$ merata di $[0,1]$ per tahun. Lampu itu ternyata bertahan 2 tahun. Bagaimana rapat $\lambda$ sekarang? ¦ The life of a lamp is exponentially distributed, but its rate $\lambda$ is unknown. Before observing, we take $\lambda$ to be uniform on $[0,1]$ per year. The lamp turns out to survive 2 years. What is the density of $\lambda$ now?
. **Pakai Bayes.** Kemungkinan bertahan 2 tahun adalah $e^{-2\lambda}$. Jadi rapatnya $\frac{e^{-2\lambda}}{\int_0^1e^{-2t}\,dt}=\frac{2e^{-2\lambda}}{1-e^{-2}}$. ¦ **Use Bayes.** The likelihood of surviving 2 years is $e^{-2\lambda}$. So the density is $\frac{e^{-2\lambda}}{\int_0^1e^{-2t}\,dt}=\frac{2e^{-2\lambda}}{1-e^{-2}}$.
. **Artinya.** Laju yang besar sekarang kurang dipercaya. Rata-ratanya turun dari 0.5 ke $\frac12-\frac{e^{-2}}{1-e^{-2}}=0.343$ per tahun. ¦ **What it means.** Large rates are now less credible. The mean drops from 0.5 to $\frac12-\frac{e^{-2}}{1-e^{-2}}=0.343$ per year.
}
# Ringkasan ¦ Summary
| Rumus ¦ Formula | Artinya ¦ Meaning |
| $\iint_Df\,dx\,dy$ | Peluang bahwa $(X,Y)$ jatuh di $D$ ¦ Probability that $(X,Y)$ falls in $D$ |
| $f(x,y)=f_X(x)f_Y(y)$ | Saling bebas ¦ Independent |
| $\frac{2\ell}{\pi d}$ | Peluang jarum Buffon memotong, $\ell\le d$ ¦ Probability that Buffon’s needle crosses, $\ell\le d$ |
| $f_Y(y)=\frac{f_X(x)}{\lvert g'(x)\rvert}$ | Rapat sesudah $y=g(x)$ ¦ Density after $y=g(x)$ |
| $P(R>r)=e^{-r^2/2}$ | Rayleigh: jarak titik Gauss dari pusat ¦ Rayleigh: distance of a Gaussian point from the centre |
# Tantangan ¦ Challenges
{ **Mi Buffon.** Sebuah kawat datar yang **berbentuk apa pun**, dengan panjang $\ell$, dijatuhkan ke lantai yang sama. Buktikan tanpa menghitung integral bahwa rata-rata banyaknya perpotongan dengan garis $\frac{2\ell}{\pi d}$. ¦ **Buffon’s noodle.** A flat wire of **any shape**, with length $\ell$, is dropped on the same floor. Prove without computing an integral that the mean number of crossings with the lines is $\frac{2\ell}{\pi d}$.
. **Potong menjadi bagian yang kecil.** Bagian-bagian kecil itu hampir lurus. Harapan banyaknya perpotongan sebuah bagian hanya bergantung pada panjangnya. Harapan [boleh dijumlahkan](#/math/lessons/pr-diskrit), walaupun bagian-bagian itu saling terikat. Jadi $E=c\,\ell$, dengan $c$ yang sama untuk semua bentuk. ¦ **Cut it into small pieces.** The small pieces are almost straight. The expected number of crossings of a piece depends only on its length. Expectations [may be added](#/math/lessons/pr-diskrit), even though the pieces are tied together. So $E=c\,\ell$, with the same $c$ for all shapes.
. **Pilih bentuk yang mudah.** Sebuah lingkaran dengan diameter $d$ **selalu** memotong garis-garis itu tepat dua kali. Jadi $2=c\,\pi d$ dan $c=\frac2{\pi d}$. $\blacksquare$ ¦ **Choose an easy shape.** A circle of diameter $d$ **always** crosses the lines exactly twice. So $2=c\,\pi d$ and $c=\frac2{\pi d}$. $\blacksquare$
}
{ **Olimpiade: empat titik di cakram.** Empat titik dipilih di dalam sebuah lingkaran, masing-masing merata di cakramnya dan saling bebas. Berapa peluang bahwa keempatnya menjadi titik sudut sebuah segiempat yang cembung? ¦ **Olympiad: four points in a disc.** Four points are chosen inside a circle, each uniform on the disc and independent. What is the probability that they are the corners of a convex quadrilateral?
. Sumber: [Putnam 2006, soal A6](https://people.eecs.berkeley.edu/~wkahan/MathH90/2006s.pdf), ditulis dengan kata-kata kita sendiri. ¦ Source: [Putnam 2006, problem A6](https://people.eecs.berkeley.edu/~wkahan/MathH90/2006s.pdf), written in our own words.
. **Ubah menjadi luas.** Mereka gagal membentuk segiempat cembung tepat kalau salah satu titik terletak di dalam segitiga ketiga yang lain. Keempat kejadian itu terpisah. Untuk jari-jari 1 peluang gagalnya $4\,\frac{E[\text{luas}]}\pi$, dengan luas segitiga dari tiga titik yang acak. ¦ **Turn it into an area.** They fail to form a convex quadrilateral exactly if one of the points lies inside the triangle of the other three. These four events are disjoint. For radius 1 the probability of failure is $4\,\frac{E[\text{area}]}\pi$, with the area of the triangle of three random points.
. **Pindahkan satu titik ke pinggir.** Sebut $\rho$ jarak yang terbesar dari ketiga titik ke pusat. Kedua titik yang lain merata di cakram berjari-jari $\rho$. Jadi luasnya $\rho^2$ kali luas dengan satu titik di pinggir cakram satuan. Kuadrat jarak setiap titik merata di $[0,1]$, dan yang terbesar dari tiga punya rata-rata $\frac34$. Jadi $E[\text{luas}]=\frac34E_1$. ¦ **Move one point to the rim.** Call $\rho$ the largest distance of the three points from the centre. The two others are uniform on the disc of radius $\rho$. So the area is $\rho^2$ times the area with one point on the rim of the unit disc. The squared distance of each point is uniform on $[0,1]$, and the largest of three has mean $\frac34$. So $E[\text{area}]=\frac34E_1$.
. **Koordinat kutub dari titik di pinggir.** Di sana cakramnya $0<r<2\sin\theta$ dengan $0<\theta<\pi$, dan luas segitiganya $\frac12r_1r_2|\sin(\theta_1-\theta_2)|$. Integralkan $r_1$ dan $r_2$, dengan $\int_0^{2\sin\theta}r^2\,dr=\frac83\sin^3\theta$: ¦ **Polar coordinates from the point on the rim.** There the disc is $0<r<2\sin\theta$ with $0<\theta<\pi$, and the area of the triangle is $\frac12r_1r_2|\sin(\theta_1-\theta_2)|$. Integrate over $r_1$ and $r_2$, with $\int_0^{2\sin\theta}r^2\,dr=\frac83\sin^3\theta$:
= E_1=\frac{32}{9\pi^2}\int_0^\pi\!\!\int_0^\pi\sin^3\theta_1\sin^3\theta_2\,|\sin(\theta_1-\theta_2)|\,d\theta_1\,d\theta_2
. **Integral yang tersisa.** Ambil dua kali daerah $\theta_2<\theta_1$, dan tulis $S(\theta)=\int_0^\theta\sin^4$. Didapat $2\int_0^\pi\left(\frac{\sin^8\theta}4-\sin^3\theta\cos\theta\,S(\theta)\right)d\theta$. Dengan integral per bagian suku kedua memberi sekali lagi $\frac14\int\sin^8\theta\,d\theta$. Jumlahnya $\int_0^\pi\sin^8\theta\,d\theta=\frac{35\pi}{128}$. ¦ **The integral that is left.** Take twice the region $\theta_2<\theta_1$, and write $S(\theta)=\int_0^\theta\sin^4$. This gives $2\int_0^\pi\left(\frac{\sin^8\theta}4-\sin^3\theta\cos\theta\,S(\theta)\right)d\theta$. By parts the second term gives another $\frac14\int\sin^8\theta\,d\theta$. The sum is $\int_0^\pi\sin^8\theta\,d\theta=\frac{35\pi}{128}$.
. **Hasilnya.** $E_1=\frac{35}{36\pi}$ dan $E[\text{luas}]=\frac{35}{48\pi}$. Jawabannya $1-\frac{35}{12\pi^2}=0.7045$. $\blacksquare$ ¦ **The result.** $E_1=\frac{35}{36\pi}$ and $E[\text{area}]=\frac{35}{48\pi}$. The answer is $1-\frac{35}{12\pi^2}=0.7045$. $\blacksquare$
}
{ **Yang ke-$k$ dari yang terkecil.** $n$ bilangan yang saling bebas dan merata di $[0,1]$ diurutkan. Buktikan bahwa yang ke-$k$ punya rapat $\frac{n!}{(k-1)!(n-k)!}x^{k-1}(1-x)^{n-k}$ dan rata-rata $\frac k{n+1}$. ¦ **The $k$-th smallest.** $n$ independent numbers, uniform on $[0,1]$, are sorted. Prove that the $k$-th has the density $\frac{n!}{(k-1)!(n-k)!}x^{k-1}(1-x)^{n-k}$ and the mean $\frac k{n+1}$.
. **Rapatnya.** Supaya yang ke-$k$ jatuh di antara $x$ dan $x+dx$, harus ada $k-1$ bilangan di bawahnya, satu di situ, dan $n-k$ di atasnya. Banyaknya cara membagi bilangan-bilangan itu $\frac{n!}{(k-1)!\,1!\,(n-k)!}$. ¦ **The density.** For the $k$-th to fall between $x$ and $x+dx$, there must be $k-1$ numbers below, one there, and $n-k$ above. The number of ways to divide the numbers is $\frac{n!}{(k-1)!\,1!\,(n-k)!}$.
. **Rata-ratanya tanpa integral.** Tambahkan satu titik lagi, dan gulung ruas itu menjadi sebuah lingkaran. $n+1$ titik membaginya menjadi $n+1$ busur yang semuanya setara, jadi masing-masing rata-rata $\frac1{n+1}$. Yang ke-$k$ datang sesudah $k$ busur. $\blacksquare$ ¦ **The mean without an integral.** Add one more point, and roll the segment into a circle. The $n+1$ points divide it into $n+1$ arcs that are all alike, so each is $\frac1{n+1}$ on average. The $k$-th comes after $k$ arcs. $\blacksquare$
}
? $X$ dan $Y$ saling bebas dan merata di $[0,1]$. Berapa $P\left(XY<\frac14\right)$? ¦ $X$ and $Y$ are independent and uniform on $[0,1]$. What is $P\left(XY<\frac14\right)$?
+ 0.597
- 0.25
- 0.5
- 0.347
^ Untuk $x<\frac14$ semua $y$ cocok, dan sesudah itu $y<\frac1{4x}$: $\frac14+\int_{1/4}^1\frac{dx}{4x}=\frac14(1+\ln4)$. ¦ For $x<\frac14$ every $y$ will do, and after that $y<\frac1{4x}$: $\frac14+\int_{1/4}^1\frac{dx}{4x}=\frac14(1+\ln4)$.
? $f(x,y)=c$ di segitiga $0<y<x<1$ dan 0 di luar. Apakah $X$ dan $Y$ saling bebas? ¦ $f(x,y)=c$ on the triangle $0<y<x<1$ and 0 outside. Are $X$ and $Y$ independent?
+ Tidak, karena nilai $x$ membatasi nilai $y$ ¦ No, because the value of $x$ limits the values of $y$
- Ya, karena rapatnya konstan ¦ Yes, because the density is constant
- Ya, kalau $c=2$ ¦ Yes, if $c=2$
- Itu tidak bisa ditentukan ¦ That cannot be decided
^ Untuk peubah yang bebas daerahnya harus berbentuk persegi panjang. ¦ For independent variables the region would have to be a rectangle.
? $X$ merata di $(0,1)$ dan $Y=X^2$. Berapa $f_Y\left(\frac14\right)$? ¦ $X$ is uniform on $(0,1)$ and $Y=X^2$. What is $f_Y\left(\frac14\right)$?
+ 1
- 2
- $\frac14$
- $\frac12$
^ $f_Y(y)=\frac1{2\sqrt y}$, dan $\sqrt{\frac14}=\frac12$. ¦ $f_Y(y)=\frac1{2\sqrt y}$, and $\sqrt{\frac14}=\frac12$.
? Sebuah jarum 3 cm dijatuhkan di antara garis-garis yang berjarak 4 cm. Berapa peluang bahwa ia memotong sebuah garis? ¦ A 3 cm needle is dropped among lines 4 cm apart. What is the probability that it crosses a line?
+ 0.477
- 0.75
- 0.637
- 0.375
^ $\frac{2\ell}{\pi d}=\frac6{4\pi}$.
? $X$ dan $Y$ saling bebas dan Gauss baku. Berapa $P(X^2+Y^2>4)$? ¦ $X$ and $Y$ are independent and standard Gaussian. What is $P(X^2+Y^2>4)$?
+ 0.135
- 0.0455
- 0.0021
- 0.5
^ Ini $P(R>2)=e^{-4/2}$ untuk jarak Rayleigh. ¦ This is $P(R>2)=e^{-4/2}$ for the Rayleigh distance.
? Berapa rata-rata yang terbesar dari 4 bilangan yang saling bebas dan merata di $[0,1]$? ¦ What is the mean of the largest of 4 independent numbers, uniform on $[0,1]$?
+ 0.8
- 1
- 0.75
- 0.9375
^ $\frac k{n+1}$ dengan $k=n=4$. ¦ $\frac k{n+1}$ with $k=n=4$.
`),

lesson('pr-konvolusi', 'pr-sinambung', 'Jumlah peubah acak ¦ Sums of random variables', 'Menjumlahkan berarti mengonvolusikan. Gauss satu-satunya yang keluar dengan bentuk yang sama dan variansi yang berhingga. ¦ To add is to convolve. The Gaussian alone comes out in the same shape with a finite variance.', String.raw`
. Derau dari sepuluh sumber dijumlahkan di satu simpul. Kamu tahu sebaran tiap sumber. Berapa sebaran jumlahnya? Jawabannya operasi yang sudah kamu kenal dari [sistem LTI](#/signals/lessons/konvolusi). ¦ Noise from ten sources adds up at one node. You know the distribution of each. What is the distribution of the sum? The answer is an operation you know from [LTI systems](#/signals/lessons/konvolusi).
# Konvolusi ¦ Convolution
{! Kalau $X$ dan $Y$ bebas dengan rapat $f$ dan $g$, maka $X+Y$ punya rapat $(f*g)(s)=\int f(x)\,g(s-x)\,dx$. ¦ If $X$ and $Y$ are independent with densities $f$ and $g$, then $X+Y$ has the density $(f*g)(s)=\int f(x)\,g(s-x)\,dx$.
. **Asumsi:** bebas, jadi rapat gabungannya $f(x)g(y)$. ¦ **Assumption:** independence, so the joint density is $f(x)g(y)$.
. $P(X+Y\le s)=\int f(x)\int_{-\infty}^{s-x}g(y)\,dy\,dx=\int f(x)\,G(s-x)\,dx$ ✓. Turunkan terhadap $s$ ✓. $\blacksquare$ ¦ $P(X+Y\le s)=\int f(x)\int_{-\infty}^{s-x}g(y)\,dy\,dx=\int f(x)\,G(s-x)\,dx$ ✓. Differentiate in $s$ ✓. $\blacksquare$
. **Batas berlakunya:** tanpa kebebasan, pakai rapat gabungan $f(x,s-x)$ di dalam integral. Contoh ekstrem: $Y=-X$ memberi jumlah yang selalu 0. ¦ **Where it stops:** without independence put the joint density $f(x,s-x)$ inside the integral. An extreme case: $Y=-X$ gives a sum that is always 0.
}
{= Dua bilangan merata di $[0,1]$. Rapat jumlahnya, dan peluang jumlahnya kurang dari 0.5? ¦ Two uniform numbers on $[0,1]$. The density of the sum, and the probability that it is below 0.5?
. Dua kotak dikonvolusikan jadi segitiga: $s$ untuk $s\le1$, lalu $2-s$. Luas sampai 0.5: $\frac{0.25}2=0.125$ ✓. ¦ Two boxes convolve to a triangle: $s$ for $s\le1$, then $2-s$. The area up to 0.5: $\frac{0.25}2=0.125$ ✓.
}
& pr-jumlah Rapat jumlah $n$ bilangan merata, dibandingkan dengan Gauss yang rata-rata dan variansinya sama. ¦ The density of the sum of $n$ uniform numbers, compared with the Gaussian of the same mean and variance.
# Gauss tetap Gauss ¦ Gaussians stay Gaussian
{! Kalau $X\sim N(\mu_1,\sigma_1^2)$ dan $Y\sim N(\mu_2,\sigma_2^2)$ bebas, maka $X+Y\sim N(\mu_1+\mu_2,\ \sigma_1^2+\sigma_2^2)$. ¦ If $X\sim N(\mu_1,\sigma_1^2)$ and $Y\sim N(\mu_2,\sigma_2^2)$ are independent, then $X+Y\sim N(\mu_1+\mu_2,\ \sigma_1^2+\sigma_2^2)$.
. **Asumsi:** bebas. Geser dulu supaya $\mu_1=\mu_2=0$, dan tulis $X=\sigma_1Z_1$, $Y=\sigma_2Z_2$. ¦ **Assumption:** independence. Shift first so that $\mu_1=\mu_2=0$, and write $X=\sigma_1Z_1$, $Y=\sigma_2Z_2$.
. Rapat $(Z_1,Z_2)$ adalah $\frac1{2\pi}e^{-r^2/2}$, cuma bergantung pada jarak ke pusat. Jadi ia sama setelah bidangnya **diputar** ✓. ¦ The density of $(Z_1,Z_2)$ is $\frac1{2\pi}e^{-r^2/2}$, which depends only on the distance to the centre. So it is the same after the plane is **turned** ✓.
. $\sigma_1Z_1+\sigma_2Z_2=\sigma\,(\cos\alpha\,Z_1+\sin\alpha\,Z_2)$ dengan $\sigma=\sqrt{\sigma_1^2+\sigma_2^2}$. Yang di kurung adalah koordinat pertama sesudah diputar, jadi Gauss baku ✓. $\blacksquare$ ¦ $\sigma_1Z_1+\sigma_2Z_2=\sigma\,(\cos\alpha\,Z_1+\sin\alpha\,Z_2)$ with $\sigma=\sqrt{\sigma_1^2+\sigma_2^2}$. The bracket is the first coordinate after turning, so it is standard Gaussian ✓. $\blacksquare$
. **Batas berlakunya:** dua Gauss yang **bergantung** bisa punya jumlah yang bukan Gauss. Contoh: $Y=SX$ dengan $S=\pm1$ acak. $Y$ Gauss, tapi $X+Y$ bernilai 0 dengan peluang $\frac12$. ¦ **Where it stops:** two **dependent** Gaussians can have a sum that is not Gaussian. Example: $Y=SX$ with a random $S=\pm1$. $Y$ is Gaussian, but $X+Y$ is 0 with probability $\frac12$.
}
{= Jalur data punya tunda 850 ps dengan $\sigma=30$, jalur clock 100 ps dengan $\sigma=16$. Clock-nya 1 ns. Peluang datanya terlambat? ¦ A data path takes 850 ps with $\sigma=30$, the clock path 100 ps with $\sigma=16$. The clock period is 1 ns. The probability that data is late?
. Longgarnya $1000+100-850=250$ ps, dengan $\sigma=\sqrt{30^2+16^2}=34$. $P(Z>\frac{250}{34})=P(Z>7.35)\approx10^{-13}$. ¦ The slack is $1000+100-850=250$ ps, with $\sigma=\sqrt{30^2+16^2}=34$. $P(Z>\frac{250}{34})=P(Z>7.35)\approx10^{-13}$.
. Menjumlahkan kasus terburuk $3\sigma$ dari keduanya memberi 138 ps, padahal $3\sigma$ gabungannya 102 ps ✓. Itulah untungnya statistik. ¦ Adding the $3\sigma$ worst cases of both gives 138 ps, while the combined $3\sigma$ is 102 ps ✓. That is what statistics buys.
}
{= $T_1,\dots,T_n$ eksponensial dengan laju $\lambda$, bebas. Rapat jumlahnya? ¦ $T_1,\dots,T_n$ are independent exponentials with rate $\lambda$. The density of the sum?
. Untuk $n=2$: $\int_0^s\lambda e^{-\lambda x}\lambda e^{-\lambda(s-x)}dx=\lambda^2se^{-\lambda s}$. Induksi: $\frac{\lambda^ns^{n-1}}{(n-1)!}e^{-\lambda s}$ (Erlang) ✓. ¦ For $n=2$: $\int_0^s\lambda e^{-\lambda x}\lambda e^{-\lambda(s-x)}dx=\lambda^2se^{-\lambda s}$. By induction: $\frac{\lambda^ns^{n-1}}{(n-1)!}e^{-\lambda s}$ (Erlang) ✓.
. Rata-rata $\frac n\lambda$, variansi $\frac n{\lambda^2}$: keduanya langsung dari penjumlahan. ¦ Mean $\frac n\lambda$, variance $\frac n{\lambda^2}$: both at once by adding.
}
# Perbandingan ¦ Ratios
. Pembagian dua Gauss baku yang bebas punya rapat $\frac1{\pi(1+t^2)}$ (Cauchy): $\frac YX=\tan\Theta$ dengan $\Theta$ merata, dan $\frac{d}{dt}\frac{\arctan t}\pi$ memberi rapatnya. Integral $\int|t|f$ menyimpang, jadi **rata-ratanya nggak ada**. Hati-hati merata-ratakan hasil bagi dari dua pengukuran yang berderau. ¦ The ratio of two independent standard Gaussians has the density $\frac1{\pi(1+t^2)}$ (Cauchy): $\frac YX=\tan\Theta$ with uniform $\Theta$, and $\frac{d}{dt}\frac{\arctan t}\pi$ gives the density. The integral $\int|t|f$ diverges, so there is **no mean**. Be careful when averaging the quotient of two noisy measurements.
# Tantangan ¦ Challenges
{ (Melewati 1) Jumlahkan bilangan merata di $[0,1]$ satu per satu sampai jumlahnya lebih dari 1. Rata-rata berapa bilangan? ¦ (Passing 1) Add uniform numbers on $[0,1]$ one by one until the sum exceeds 1. How many numbers on average?
. $P(U_1+\dots+U_n\le x)=\frac{x^n}{n!}$ untuk $0\le x\le1$. Induksi: $\int_0^x\frac{(x-u)^{n-1}}{(n-1)!}du=\frac{x^n}{n!}$ ✓. ¦ $P(U_1+\dots+U_n\le x)=\frac{x^n}{n!}$ for $0\le x\le1$. By induction: $\int_0^x\frac{(x-u)^{n-1}}{(n-1)!}du=\frac{x^n}{n!}$ ✓.
. $P(N>n)=\frac1{n!}$, jadi $E[N]=\sum_{n\ge0}\frac1{n!}=e$. Kamu bisa mengukur $e$ dengan bilangan acak. $\blacksquare$ ¦ $P(N>n)=\frac1{n!}$, so $E[N]=\sum_{n\ge0}\frac1{n!}=e$. You can measure $e$ with random numbers. $\blacksquare$
}
{ (Olimpiade) $X_1,X_2,\dots$ merata di $[0,1]$, bebas. $k$ adalah indeks pertama dengan $X_k<X_{k+1}$, dan $S=\sum_{i=1}^k\frac{X_i}{2^i}$. Hitung $E[S]$. ¦ (Olympiad) $X_1,X_2,\dots$ are uniform on $[0,1]$ and independent. $k$ is the first index with $X_k<X_{k+1}$, and $S=\sum_{i=1}^k\frac{X_i}{2^i}$. Find $E[S]$.
. Sumber: [Putnam 2022 A4](https://kskedlaya.org/putnam-archive/2022.pdf), ditulis ulang. ¦ Source: [Putnam 2022 A4](https://kskedlaya.org/putnam-archive/2022.pdf), rewritten.
. Suku ke-$i$ ikut persis kalau $X_1\ge X_2\ge\dots\ge X_i$. Peluangnya $\frac1{i!}$, dan urutan nggak bergantung pada nilai yang terkecil, yang rata-ratanya $\frac1{i+1}$. ¦ Term $i$ is included exactly if $X_1\ge X_2\ge\dots\ge X_i$. The probability is $\frac1{i!}$, and the order is independent of the smallest value, whose mean is $\frac1{i+1}$.
. $E[S]=\sum_{i\ge1}\frac1{2^i(i+1)!}=2\sum_{j\ge2}\frac{(1/2)^j}{j!}=2\left(\sqrt e-\frac32\right)=2\sqrt e-3=0.2974$. $\blacksquare$ ¦ $E[S]=\sum_{i\ge1}\frac1{2^i(i+1)!}=2\sum_{j\ge2}\frac{(1/2)^j}{j!}=2\left(\sqrt e-\frac32\right)=2\sqrt e-3=0.2974$. $\blacksquare$
}
{ (Rata-rata yang nggak membantu) Buktikan rata-rata dari $n$ peubah Cauchy yang bebas punya sebaran yang sama persis dengan satu peubah Cauchy. ¦ (Averaging that does not help) Prove that the mean of $n$ independent Cauchy variables has exactly the distribution of a single one.
. Untuk $X=\tan\Theta$, $E[e^{itX}]=e^{-|t|}$ (residu di $x=i$, dari [integral Fourier](#/math/lessons/vk-jordan)). ¦ For $X=\tan\Theta$, $E[e^{itX}]=e^{-|t|}$ (the residue at $x=i$, from [Fourier integrals](#/math/lessons/vk-jordan)).
. Rata-ratanya: $\prod E\left[e^{i\frac tnX_k}\right]=\left(e^{-|t|/n}\right)^n=e^{-|t|}$. Fungsi ini menentukan sebaran, jadi sama. $\blacksquare$ ¦ The mean: $\prod E\left[e^{i\frac tnX_k}\right]=\left(e^{-|t|/n}\right)^n=e^{-|t|}$. This function determines the distribution, so they agree. $\blacksquare$
. Seribu pengukuran, dan nggak lebih baik dari satu. Pakai nilai tengah, bukan rata-rata. ¦ A thousand measurements, no better than one. Use the median, not the mean.
}
? $X,Y$ bebas dan merata di $[0,1]$. Di mana rapat $X+Y$ paling tinggi? ¦ $X,Y$ are independent and uniform on $[0,1]$. Where is the density of $X+Y$ highest?
+ Di 1 ¦ At 1
- Di 0.5 ¦ At 0.5
- Di mana-mana sama ¦ The same everywhere
- Di 2 ¦ At 2
^ Segitiga di $[0,2]$. ¦ A triangle on $[0,2]$.
? $X\sim N(3,4)$, $Y\sim N(1,5)$, bebas. Simpangan baku $X-Y$? ¦ $X\sim N(3,4)$, $Y\sim N(1,5)$, independent. The standard deviation of $X-Y$?
+ 3
- 9
- 1
- 4.24
^ $\sqrt{4+5}$.
? 100 resistor 1 kΩ dengan $\sigma=10$ Ω, bebas, diseri. Simpangan baku jumlahnya (Ω)? ¦ 100 resistors of 1 kΩ with $\sigma=10$ Ω, independent, in series. The standard deviation of the total (Ω)?
+ 100
- 1000
- 10
- 1
^ $10\sqrt{100}$. Relatif cuma 0.1%. ¦ $10\sqrt{100}$. Relative: only 0.1%.
? Dua dadu. $P(\text{jumlah}=7)$ sebagai konvolusi? ¦ Two dice. $P(\text{sum}=7)$ as a convolution?
+ $\sum_{x=1}^6\frac1{36}=\frac16$
- $\frac7{36}$
- $\frac1{12}$
- $\frac1{36}$
^ Enam pasangan $(x,7-x)$. ¦ Six pairs $(x,7-x)$.
? Apa yang benar soal rata-rata peubah Cauchy? ¦ What is true of the mean of a Cauchy variable?
+ Nggak ada ¦ It does not exist
- 0, karena simetris ¦ 0, by symmetry
- Tak hingga ¦ Infinite
- 1
^ Integral $\int|t|f$ menyimpang di kedua sisi. ¦ The integral $\int|t|f$ diverges on both sides.
? Waktu dua tahap, masing-masing eksponensial dengan rata-rata 1 detik. Peluang seluruhnya kurang dari 1 detik? ¦ Two stages take exponential times with mean 1 second each. The probability that both together take less than 1 second?
+ 0.264
- 0.632
- 0.400
- 0.5
^ $1-e^{-1}(1+1)$.
`),
lesson('pr-tingkat', 'pr-sinambung', 'Kovariansi dan harapan bertingkat ¦ Covariance and iterated expectation', 'Pecah ketidakpastian jadi dua: yang bisa dijelaskan oleh info yang kamu punya, dan sisanya. ¦ Split uncertainty in two: what your information explains, and the rest.', String.raw`
. Tinggi dan berat orang bergerak bersama, tapi nggak sempurna. Seberapa kuat, dan berapa banyak ketidakpastian berat yang hilang kalau kamu tahu tingginya? ¦ People's height and weight move together, though not perfectly. How strongly, and how much of the uncertainty in weight disappears once you know the height?
# Kovariansi ¦ Covariance
= \operatorname{Cov}(X,Y)=E[XY]-E[X]E[Y],\qquad \rho=\frac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y}
{! $|\rho|\le1$, dan $|\rho|=1$ persis kalau $Y$ fungsi garis lurus dari $X$ (dengan peluang 1). ¦ $|\rho|\le1$, with $|\rho|=1$ exactly if $Y$ is a straight-line function of $X$ (with probability 1).
. **Asumsi:** variansinya berhingga dan positif. ¦ **Assumption:** finite, positive variances.
. Bakukan: $A=\frac{X-\mu_X}{\sigma_X}$, $B=\frac{Y-\mu_Y}{\sigma_Y}$, jadi $E[A^2]=E[B^2]=1$ dan $E[AB]=\rho$. ¦ Standardise: $A=\frac{X-\mu_X}{\sigma_X}$, $B=\frac{Y-\mu_Y}{\sigma_Y}$, so $E[A^2]=E[B^2]=1$ and $E[AB]=\rho$.
. $0\le E\big[(B-\rho A)^2\big]=1-2\rho^2+\rho^2=1-\rho^2$ ✓. Sama dengan nol cuma kalau $B=\rho A$ dengan peluang 1 ✓. $\blacksquare$ ¦ $0\le E\big[(B-\rho A)^2\big]=1-2\rho^2+\rho^2=1-\rho^2$ ✓. It is zero only if $B=\rho A$ with probability 1 ✓. $\blacksquare$
. **Batas berlakunya:** $\rho$ cuma melihat hubungan **garis lurus**. $X$ merata di $[-1,1]$ dan $Y=X^2$ punya $\rho=0$. Dan $\rho$ yang besar nggak mengatakan siapa penyebab siapa. ¦ **Where it stops:** $\rho$ sees only **straight-line** relations. $X$ uniform on $[-1,1]$ and $Y=X^2$ have $\rho=0$. And a large $\rho$ does not say which causes which.
}
. $1-\rho^2$ di bukti itu punya arti: bagian variansi yang tersisa sesudah tebakan garis terbaik. Dari situ mulai [penaksiran linear](#/signals/lessons/in-mmse). ¦ The $1-\rho^2$ in that proof has a meaning: the share of variance left after the best straight-line guess. This is where [linear estimation](#/signals/lessons/in-mmse) starts.
& pr-regresi Dua Gauss yang berkorelasi. Tebakan terbaik untuk $Y$ kalau $X=x$, dengan pita satu simpangan baku. Garis putus-putus: "sama jauhnya dari rata-rata". ¦ Two correlated Gaussians. The best guess for $Y$ given $X=x$, with a band of one standard deviation. Dashed: "equally far from the mean".
# Harapan bertingkat ¦ Iterated expectation
. $E[X\mid Y]$ adalah peubah acak: nilainya $E[X\mid Y=y]$ kalau $Y=y$. ¦ $E[X\mid Y]$ is a random variable: it is $E[X\mid Y=y]$ when $Y=y$.
{! $E\big[E[X\mid Y]\big]=E[X]$, dan $\operatorname{Var}X=E\big[\operatorname{Var}(X\mid Y)\big]+\operatorname{Var}\big(E[X\mid Y]\big)$. ¦ $E\big[E[X\mid Y]\big]=E[X]$, and $\operatorname{Var}X=E\big[\operatorname{Var}(X\mid Y)\big]+\operatorname{Var}\big(E[X\mid Y]\big)$.
. **Asumsi:** $E[X^2]$ berhingga. Ditulis untuk $Y$ diskrit. Dengan rapat, jumlahnya jadi integral. ¦ **Assumption:** $E[X^2]$ is finite. Written for discrete $Y$. With densities the sums become integrals.
. $\sum_yE[X\mid Y=y]\,p_Y(y)=\sum_y\sum_xx\,p_{X,Y}(x,y)=E[X]$ ✓. ¦ $\sum_yE[X\mid Y=y]\,p_Y(y)=\sum_y\sum_xx\,p_{X,Y}(x,y)=E[X]$ ✓.
. Misalkan $M=E[X\mid Y]$. $E[\operatorname{Var}(X\mid Y)]=E\big[E[X^2\mid Y]\big]-E[M^2]=E[X^2]-E[M^2]$. Dan $\operatorname{Var}M=E[M^2]-E[X]^2$. Jumlahkan ✓. $\blacksquare$ ¦ Let $M=E[X\mid Y]$. $E[\operatorname{Var}(X\mid Y)]=E\big[E[X^2\mid Y]\big]-E[M^2]=E[X^2]-E[M^2]$. And $\operatorname{Var}M=E[M^2]-E[X]^2$. Add ✓. $\blacksquare$
. **Batas berlakunya:** kalau $E|X|=\infty$, harapan bertingkat bisa memberi jawaban yang berbeda tergantung peubah mana yang dipakai. ¦ **Where it stops:** if $E|X|=\infty$, iterated expectations can give different answers depending on the variable you condition on.
}
. Bacalah: variansi total = rata-rata variansi **di dalam** kelompok + variansi **antar** rata-rata kelompok. ¦ Read it as: total variance = mean variance **within** groups + variance **between** the group means.
{= Tongkat 1 m dipatahkan di titik acak, lalu potongan kirinya dipatahkan lagi. Rata-rata dan variansi panjang $X$ yang tersisa di kiri? ¦ A 1 m stick is broken at a random point, and the left piece is broken again. The mean and variance of the length $X$ left over on the left?
. Dengan $Y$ patahan pertama: $E[X\mid Y]=\frac Y2$ dan $\operatorname{Var}(X\mid Y)=\frac{Y^2}{12}$. ¦ With $Y$ the first break: $E[X\mid Y]=\frac Y2$ and $\operatorname{Var}(X\mid Y)=\frac{Y^2}{12}$.
. $E[X]=\frac14$. $\operatorname{Var}X=\frac1{12}\cdot\frac13+\frac14\cdot\frac1{12}=\frac7{144}=0.0486$. Cek: $X=U_1U_2$, $E[X^2]=\frac19$, $\frac19-\frac1{16}=\frac7{144}$ ✓. ¦ $E[X]=\frac14$. $\operatorname{Var}X=\frac1{12}\cdot\frac13+\frac14\cdot\frac1{12}=\frac7{144}=0.0486$. Check: $X=U_1U_2$, $E[X^2]=\frac19$, $\frac19-\frac1{16}=\frac7{144}$ ✓.
}
# Jumlah yang banyaknya acak ¦ Sums of random length
{! Kalau $S=X_1+\dots+X_N$ dengan $X_i$ bebas, seragam, dan bebas dari $N$, maka $E[S]=E[N]\mu$ dan $\operatorname{Var}S=E[N]\sigma^2+\mu^2\operatorname{Var}N$. ¦ If $S=X_1+\dots+X_N$ with independent, alike $X_i$ that are independent of $N$, then $E[S]=E[N]\mu$ and $\operatorname{Var}S=E[N]\sigma^2+\mu^2\operatorname{Var}N$.
. **Asumsi:** $N$ nggak melihat nilai $X_i$. ¦ **Assumption:** $N$ does not look at the values $X_i$.
. $E[S\mid N]=N\mu$ dan $\operatorname{Var}(S\mid N)=N\sigma^2$. Masukkan ke variansi total ✓. $\blacksquare$ ¦ $E[S\mid N]=N\mu$ and $\operatorname{Var}(S\mid N)=N\sigma^2$. Put into the total variance ✓. $\blacksquare$
. **Batas berlakunya:** kalau kamu berhenti **karena** melihat nilainya, variansinya bisa lain. (Harapannya masih benar kalau keputusan berhenti cuma memakai yang sudah lewat: identitas Wald.) ¦ **Where it stops:** if you stop **because of** the values you see, the variance may differ. (The expectation is still right if the decision to stop uses only the past: Wald's identity.)
}
{= Sebuah router menerima rata-rata 200 paket per detik (Poisson, jadi variansinya juga 200). Panjang paket rata-rata 800 byte dengan $\sigma=600$. Rata-rata dan simpangan bebannya per detik? ¦ A router receives 200 packets per second on average (Poisson, so the variance is 200 too). Packets average 800 bytes with $\sigma=600$. The mean and deviation of the load per second?
. $E=160$ kB. $\operatorname{Var}=200\cdot600^2+800^2\cdot200=200\cdot10^6$, jadi $\sigma=14.1$ kB ✓. ¦ $E=160$ kB. $\operatorname{Var}=200\cdot600^2+800^2\cdot200=200\cdot10^6$, so $\sigma=14.1$ kB ✓.
. Lebih dari separuhnya (64%) datang dari banyaknya paket, bukan panjangnya. ¦ More than half (64%) comes from the number of packets, not from their lengths.
}
# Tantangan ¦ Challenges
{ (Kembali ke rata-rata) Nilai dua ujian adalah Gauss dengan $\sigma$ yang sama dan korelasi $\rho$. Kenapa yang terbaik di ujian pertama rata-rata turun di ujian kedua, dan apa artinya itu? ¦ (Regression to the mean) Scores in two exams are Gaussian with the same $\sigma$ and correlation $\rho$. Why do the best of the first exam drop on average in the second, and what does that mean?
. $Y=\rho X+\sqrt{1-\rho^2}\,Z$ (dibakukan) dengan $Z$ bebas dari $X$ punya sebaran gabungan yang diminta. Jadi $E[Y\mid X=x]=\rho x$: lebih dekat ke 0 dari $x$. ¦ $Y=\rho X+\sqrt{1-\rho^2}\,Z$ (standardised), with $Z$ independent of $X$, has the required joint distribution. So $E[Y\mid X=x]=\rho x$: closer to 0 than $x$.
. Dengan alasan yang sama, yang terbaik di ujian **kedua** rata-rata lebih buruk di ujian pertama. Jadi nggak ada penurunan yang sesungguhnya. Orang yang dihukum sesudah hasil buruk tampak "membaik" tanpa sebab. $\blacksquare$ ¦ By the same argument the best of the **second** exam were worse on average in the first. So nothing really declined. People who are punished after a bad result seem to "improve" for no reason. $\blacksquare$
}
{ (Olimpiade) Deret bilangan berselang-seling kalau selisih berurutannya berganti tanda terus. $a(X_1,\dots,X_n)$ adalah panjang subderet berselang-seling terpanjang, dengan $X_i$ merata di $[0,1]$ dan bebas, $n\ge2$. Hitung $E[a]$. ¦ (Olympiad) A sequence zigzags if its successive differences keep changing sign. Let $a(X_1,\dots,X_n)$ be the length of the longest zigzag subsequence, with independent $X_i$ uniform on $[0,1]$ and $n\ge2$. Find $E[a]$.
. Sumber: [Putnam 2023 B3](https://kskedlaya.org/putnam-archive/2023.pdf), ditulis ulang. ¦ Source: [Putnam 2023 B3](https://kskedlaya.org/putnam-archive/2023.pdf), rewritten.
. Ambil kedua ujung dan semua puncak serta lembah di dalamnya: itu berselang-seling. Lebih panjang nggak bisa: antara dua anggota subderet yang naik, deret aslinya harus naik di suatu tempat, jadi subderet dengan $m$ selisih butuh paling sedikit $m$ bagian naik atau turun yang bergantian. ¦ Take both ends and all peaks and valleys in between: that zigzags. Longer is impossible: between two members of the subsequence that rise, the original must rise somewhere, so a subsequence with $m$ differences needs at least $m$ alternating rising and falling stretches.
. Tempat di dalam adalah puncak atau lembah dengan peluang $\frac23$ (yang tengah dari tiga nilai harus di tengah supaya **bukan**, peluang $\frac13$). $E[a]=2+\frac{2(n-2)}3=\frac{2n+2}3$. $\blacksquare$ ¦ An inner place is a peak or a valley with probability $\frac23$ (it is **not** one only if the middle of the three values sits in the middle, probability $\frac13$). $E[a]=2+\frac{2(n-2)}3=\frac{2n+2}3$. $\blacksquare$
}
{ (Keturunan) Tiap orang punya banyak anak yang acak dengan rata-rata $\mu$ dan variansi $\sigma^2$, saling bebas. Mulai dari satu orang. Rata-rata dan variansi generasi ke-$n$? ¦ (Offspring) Each person has a random number of children with mean $\mu$ and variance $\sigma^2$, independently. Start with one person. The mean and variance of generation $n$?
. $Z_{n+1}$ adalah jumlah dari $Z_n$ suku: $E[Z_n]=\mu^n$ dan $V_{n+1}=\mu^n\sigma^2+\mu^2V_n$ dengan $V_0=0$. ¦ $Z_{n+1}$ is a sum of $Z_n$ terms: $E[Z_n]=\mu^n$ and $V_{n+1}=\mu^n\sigma^2+\mu^2V_n$ with $V_0=0$.
. Jawabannya $V_n=\sigma^2\mu^{n-1}(1+\mu+\dots+\mu^{n-1})$. Untuk $\mu=1$: rata-ratanya tetap 1 tapi $V_n=n\sigma^2$ tumbuh terus. Hampir semua keluarga punah, dan sedikit yang jadi besar sekali. Begitu juga penguat foto (avalanche) menambah derau. $\blacksquare$ ¦ The answer is $V_n=\sigma^2\mu^{n-1}(1+\mu+\dots+\mu^{n-1})$. For $\mu=1$ the mean stays 1 but $V_n=n\sigma^2$ keeps growing. Almost all families die out and a few become huge. An avalanche photodiode adds noise the same way. $\blacksquare$
}
? $\operatorname{Var}X=4$, $\operatorname{Var}Y=9$, $\operatorname{Cov}(X,Y)=3$. $\rho$?
+ 0.5
- 0.083
- 3
- 0.75
^ $\frac3{2\cdot3}$.
? Dengan angka yang sama, $\operatorname{Var}(X+Y)$? ¦ With the same numbers, $\operatorname{Var}(X+Y)$?
+ 19
- 13
- 16
- 7
^ $4+9+2\cdot3$.
? $\rho=0.8$. Berapa bagian variansi $Y$ yang tersisa sesudah tebakan garis terbaik? ¦ $\rho=0.8$. What share of the variance of $Y$ remains after the best straight-line guess?
+ 36%
- 20%
- 64%
- 80%
^ $1-0.64$.
? Dua mesin dengan rata-rata 10 dan 20, masing-masing variansi 4, dipilih dengan koin adil. Variansi keluarannya? ¦ Two machines with means 10 and 20, variance 4 each, are chosen by a fair coin. The variance of the output?
+ 29
- 4
- 25
- 104
^ $4+25$: di dalam ditambah antar. ¦ $4+25$: within plus between.
? $N$ lemparan dadu, dengan $N$ sendiri hasil satu dadu. Rata-rata jumlahnya? ¦ $N$ throws of a die, with $N$ itself the result of one die. The mean of the total?
+ 12.25
- 7
- 21
- 10.5
^ $3.5^2$.
? $E[X\mid Y]$ konstan. Apa akibatnya? ¦ $E[X\mid Y]$ is constant. What follows?
+ $\operatorname{Cov}(X,Y)=0$
- $X$ dan $Y$ bebas ¦ $X$ and $Y$ are independent
- $X$ konstan ¦ $X$ is constant
- $\operatorname{Var}X=0$
^ $E[XY]=E\big[Y\,E[X\mid Y]\big]=E[X]E[Y]$. Sebarannya masih boleh bergantung pada $Y$. ¦ $E[XY]=E\big[Y\,E[X\mid Y]\big]=E[X]E[Y]$. The spread may still depend on $Y$.
`),
];
