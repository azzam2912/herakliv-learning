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

lesson('pr-konvolusi', 'pr-sinambung', 'Jumlah peubah acak ¦ Sums of random variables', 'Bab ini menjelaskan bagaimana sebaran sebuah jumlah didapat dari sebaran bagian-bagiannya, dan mengapa jumlah dari peubah Gauss tetap Gauss. ¦ This chapter explains how the distribution of a sum follows from the distributions of its parts, and why a sum of Gaussian variables stays Gaussian.', String.raw`
. Derau dari sepuluh sumber dijumlahkan di satu simpul sebuah rangkaian. Kita tahu sebaran derau setiap sumber. Bagaimana sebaran jumlahnya? Rata-rata dan variansinya bisa [dijumlahkan](#/math/lessons/pr-gabungan), tetapi itu belum memberi seluruh kurvanya. Untuk kurvanya kita perlu sebuah operasi yang juga dipakai untuk [sistem LTI](#/signals/lessons/konvolusi). ¦ Noise from ten sources adds up at one node of a circuit. We know the distribution of the noise of every source. What is the distribution of the sum? Its mean and variance can be [added](#/math/lessons/pr-gabungan), but that does not yet give the whole curve. For the curve we need an operation that is also used for [LTI systems](#/signals/lessons/konvolusi).
# Konvolusi ¦ Convolution
: Konvolusi ¦ Convolution :: $(f*g)(s)=\int_{-\infty}^\infty f(x)\,g(s-x)\,dx$. Untuk setiap $x$ bagian kedua harus $s-x$ supaya jumlahnya $s$, dan semua kemungkinan itu dijumlahkan. ¦ $(f*g)(s)=\int_{-\infty}^\infty f(x)\,g(s-x)\,dx$. For every $x$ the second part must be $s-x$ for the sum to be $s$, and all these possibilities are added.
{! Kalau $X$ dan $Y$ saling bebas dengan rapat $f$ dan $g$, maka $X+Y$ punya rapat $f*g$. ¦ If $X$ and $Y$ are independent with densities $f$ and $g$, then $X+Y$ has the density $f*g$.
. **Asumsi:** bebas, jadi [rapat gabungannya](#/math/lessons/pr-buffon) $f(x)g(y)$. ¦ **Assumption:** independence, so the [joint density](#/math/lessons/pr-buffon) is $f(x)g(y)$.
. **Langkah 1: CDF-nya.** $X+Y\le s$ berarti $Y\le s-X$. Jadi $P(X+Y\le s)=\int f(x)\,G(s-x)\,dx$, dengan $G$ CDF dari $Y$. ¦ **Step 1: the CDF.** $X+Y\le s$ means $Y\le s-X$. So $P(X+Y\le s)=\int f(x)\,G(s-x)\,dx$, with $G$ the CDF of $Y$.
. **Langkah 2: turunkan** terhadap $s$. Karena $G'=g$, didapat $\int f(x)\,g(s-x)\,dx$. $\blacksquare$ ¦ **Step 2: differentiate** with respect to $s$. As $G'=g$, this gives $\int f(x)\,g(s-x)\,dx$. $\blacksquare$
. **Artinya.** Untuk peubah diskrit rumusnya sama, dengan jumlah: $P(X+Y=s)=\sum_xp_X(x)\,p_Y(s-x)$. ¦ **What it means.** For discrete variables the formula is the same, with a sum: $P(X+Y=s)=\sum_xp_X(x)\,p_Y(s-x)$.
. **Batas berlakunya:** tanpa kebebasan rapat gabungan $f(x,s-x)$ harus dipakai di dalam integralnya. Contoh yang ekstrem: $Y=-X$ memberi jumlah yang selalu 0. ¦ **Where it stops:** without independence the joint density $f(x,s-x)$ must be used in the integral. An extreme example: $Y=-X$ gives a sum that is always 0.
}
{= $X$ dan $Y$ saling bebas dan merata di $[0,1]$. Cari rapat jumlahnya, dan peluang bahwa jumlahnya kurang dari 0.5. ¦ $X$ and $Y$ are independent and uniform on $[0,1]$. Find the density of the sum, and the probability that the sum is below 0.5.
. **Rapatnya.** Yang diintegralkan bernilai 1 kalau $0\le x\le1$ dan $0\le s-x\le1$. Untuk $s\le1$ panjang selang itu $s$, dan untuk $1\le s\le2$ panjangnya $2-s$. Rapatnya sebuah segitiga. ¦ **The density.** What is integrated is 1 if $0\le x\le1$ and $0\le s-x\le1$. For $s\le1$ that interval has length $s$, and for $1\le s\le2$ it has length $2-s$. The density is a triangle.
. **Peluangnya.** Luas sampai 0.5 adalah $\frac{0.5^2}2=0.125$. ¦ **The probability.** The area up to 0.5 is $\frac{0.5^2}2=0.125$.
}
& pr-jumlah Rapat jumlah $n$ bilangan merata, dibandingkan dengan Gauss yang rata-rata dan variansinya sama. ¦ The density of the sum of $n$ uniform numbers, compared with the Gaussian of the same mean and variance.
# Gauss tetap Gauss ¦ Gaussians stay Gaussian
. Jumlah dua peubah merata tidak lagi merata. Bentuknya berubah menjadi segitiga. Untuk Gauss itu tidak terjadi, dan inilah salah satu alasan mengapa ia begitu berguna. ¦ The sum of two uniform variables is no longer uniform. Its shape changes to a triangle. For the Gaussian that does not happen, and this is one reason why it is so useful.
{! Kalau $X\sim N(\mu_1,\sigma_1^2)$ dan $Y\sim N(\mu_2,\sigma_2^2)$ saling bebas, maka $X+Y\sim N(\mu_1+\mu_2,\ \sigma_1^2+\sigma_2^2)$. ¦ If $X\sim N(\mu_1,\sigma_1^2)$ and $Y\sim N(\mu_2,\sigma_2^2)$ are independent, then $X+Y\sim N(\mu_1+\mu_2,\ \sigma_1^2+\sigma_2^2)$.
. **Asumsi:** saling bebas. Lambang $\sim$ dibaca "tersebar seperti". Dengan sebuah geseran kita boleh mengambil $\mu_1=\mu_2=0$, dan menulis $X=\sigma_1Z_1$ dan $Y=\sigma_2Z_2$ dengan $Z_1,Z_2$ Gauss baku. ¦ **Assumption:** independence. The symbol $\sim$ is read "is distributed as". By a shift we may take $\mu_1=\mu_2=0$, and write $X=\sigma_1Z_1$ and $Y=\sigma_2Z_2$ with $Z_1,Z_2$ standard Gaussian.
. **Langkah 1: simetri putar.** Rapat $(Z_1,Z_2)$ adalah $\frac1{2\pi}e^{-r^2/2}$. Ia hanya bergantung pada jarak ke pusat, jadi ia tidak berubah kalau bidangnya diputar. ¦ **Step 1: rotational symmetry.** The density of $(Z_1,Z_2)$ is $\frac1{2\pi}e^{-r^2/2}$. It depends only on the distance to the centre, so it does not change if the plane is rotated.
. **Langkah 2: baca jumlahnya sebagai koordinat.** Dengan $\sigma=\sqrt{\sigma_1^2+\sigma_2^2}$ ada sebuah sudut $\alpha$ sehingga $\sigma_1=\sigma\cos\alpha$ dan $\sigma_2=\sigma\sin\alpha$. Jadi $X+Y=\sigma(\cos\alpha\,Z_1+\sin\alpha\,Z_2)$. Yang di dalam kurung adalah koordinat pertama sesudah sebuah putaran, jadi ia Gauss baku. $\blacksquare$ ¦ **Step 2: read the sum as a coordinate.** With $\sigma=\sqrt{\sigma_1^2+\sigma_2^2}$ there is an angle $\alpha$ with $\sigma_1=\sigma\cos\alpha$ and $\sigma_2=\sigma\sin\alpha$. So $X+Y=\sigma(\cos\alpha\,Z_1+\sin\alpha\,Z_2)$. The bracket is the first coordinate after a rotation, so it is standard Gaussian. $\blacksquare$
. **Batas berlakunya:** dua peubah Gauss yang **tidak bebas** bisa punya jumlah yang bukan Gauss. Ambil $Y=SX$ dengan $S=\pm1$ sebuah tanda yang acak. $Y$ Gauss, tetapi $X+Y$ sama dengan 0 dengan peluang $\frac12$. ¦ **Where it stops:** two Gaussian variables that are **not independent** may have a sum that is not Gaussian. Take $Y=SX$ with $S=\pm1$ a random sign. $Y$ is Gaussian, but $X+Y$ equals 0 with probability $\frac12$.
}
{= Di sebuah chip data harus sampai di sebuah register sebelum sisi clock berikutnya. Periode clock 1000 ps. Tunda jalur datanya Gauss dengan rata-rata 850 ps dan $\sigma=30$ ps. Clock di register penerima datang terlambat dengan tunda Gauss, rata-rata 100 ps dan $\sigma=16$ ps, bebas dari tunda data. Berapa peluang bahwa datanya terlambat? ¦ On a chip, data must reach a register before the next clock edge. The clock period is 1000 ps. The delay of the data path is Gaussian with mean 850 ps and $\sigma=30$ ps. The clock at the receiving register arrives late by a Gaussian delay, with mean 100 ps and $\sigma=16$ ps, independent of the data delay. What is the probability that the data is late?
. **Kelonggarannya.** Rata-rata tersisa $1000+100-850=250$ ps. Simpangan bakunya $\sqrt{30^2+16^2}=34$ ps, karena variansi juga dijumlahkan untuk sebuah selisih. ¦ **The slack.** On average $1000+100-850=250$ ps is left. Its standard deviation is $\sqrt{30^2+16^2}=34$ ps, because variances add for a difference too.
. **Peluangnya.** $P\left(Z>\frac{250}{34}\right)=P(Z>7.35)\approx10^{-13}$. ¦ **The probability.** $P\left(Z>\frac{250}{34}\right)=P(Z>7.35)\approx10^{-13}$.
. **Artinya.** Kalau kita menjumlahkan kasus terburuk $3\sigma$ dari kedua jalur, kita mendapat $90+48=138$ ps. $3\sigma$ dari gabungannya hanya 102 ps. Kedua kasus terburuk hampir tidak pernah datang bersamaan. ¦ **What it means.** If we add the $3\sigma$ worst cases of both paths, we get $90+48=138$ ps. The $3\sigma$ of the combination is only 102 ps. The two worst cases hardly ever come together.
}
{= $T_1,\dots,T_n$ saling bebas dan [eksponensial](#/math/lessons/pr-rapat) dengan laju $\lambda$. Cari rapat jumlahnya. ¦ $T_1,\dots,T_n$ are independent and [exponential](#/math/lessons/pr-rapat) with rate $\lambda$. Find the density of the sum.
. **Untuk $n=2$** konvolusinya $\int_0^s\lambda e^{-\lambda x}\,\lambda e^{-\lambda(s-x)}\,dx=\lambda^2se^{-\lambda s}$. ¦ **For $n=2$** the convolution is $\int_0^s\lambda e^{-\lambda x}\,\lambda e^{-\lambda(s-x)}\,dx=\lambda^2se^{-\lambda s}$.
. **Untuk $n$ umum** langkah yang sama, diulangi, memberi $\frac{\lambda^ns^{n-1}}{(n-1)!}e^{-\lambda s}$. Ini disebut sebaran **Erlang**. ¦ **For general $n$** the same step, repeated, gives $\frac{\lambda^ns^{n-1}}{(n-1)!}e^{-\lambda s}$. This is called the **Erlang** distribution.
. **Rata-rata dan variansinya** $\frac n\lambda$ dan $\frac n{\lambda^2}$, langsung dari penjumlahan. ¦ **Its mean and variance** are $\frac n\lambda$ and $\frac n{\lambda^2}$, straight from adding.
}
# Hasil bagi ¦ Quotients
. Berhati-hatilah dengan hasil bagi. Ambil dua peubah Gauss baku yang saling bebas, $X$ dan $Y$. Hasil baginya $T=\frac YX=\tan\Theta$, dengan $\Theta$ sudut titik $(X,Y)$, yang merata. Jadi CDF dari $T$ adalah $\frac12+\frac{\arctan t}\pi$, dan rapatnya ¦ Be careful with quotients. Take two independent standard Gaussian variables, $X$ and $Y$. Their quotient is $T=\frac YX=\tan\Theta$, with $\Theta$ the angle of the point $(X,Y)$, which is uniform. So the CDF of $T$ is $\frac12+\frac{\arctan t}\pi$, and its density
= f(t)=\frac1{\pi(1+t^2)}
. Ini disebut sebaran **Cauchy**. Ekornya turun hanya seperti $\frac1{t^2}$, jadi integral $\int|t|f(t)\,dt$ divergen, dan sebaran ini **tidak punya rata-rata**. Hal itu muncul kalau kita membagi dua pengukuran yang berderau, dan penyebutnya bisa dekat dengan 0. ¦ This is called the **Cauchy** distribution. Its tails fall only like $\frac1{t^2}$, so the integral $\int|t|f(t)\,dt$ diverges, and this distribution has **no mean**. This arises when we divide two noisy measurements, and the denominator can come close to 0.
# Ringkasan ¦ Summary
| Jumlah ¦ Sum | Sebarannya ¦ Its distribution |
| $X+Y$, saling bebas ¦ $X+Y$, independent | Rapatnya $f*g$ ¦ Density $f*g$ |
| Dua peubah merata ¦ Two uniforms | Segitiga ¦ A triangle |
| Dua Gauss ¦ Two Gaussians | Gauss, variansinya dijumlahkan ¦ Gaussian, variances add |
| $n$ eksponensial ¦ $n$ exponentials | Erlang: $\frac{\lambda^ns^{n-1}}{(n-1)!}e^{-\lambda s}$ |
| Hasil bagi dua Gauss ¦ Quotient of two Gaussians | Cauchy, tanpa rata-rata ¦ Cauchy, without a mean |
# Tantangan ¦ Challenges
{ **Melewati angka 1.** Bilangan acak yang saling bebas dan merata di $[0,1]$ dijumlahkan satu per satu, sampai jumlahnya lebih dari 1. Rata-rata berapa bilangan yang dibutuhkan? ¦ **Passing the number 1.** Independent random numbers, uniform on $[0,1]$, are added one by one until their sum exceeds 1. How many numbers are needed on average?
. **Peluang belum lewat.** $P(U_1+\dots+U_n\le x)=\frac{x^n}{n!}$ untuk $0\le x\le1$. Untuk $n=1$ itu jelas, dan langkah dari $n-1$ ke $n$ adalah $\int_0^x\frac{(x-u)^{n-1}}{(n-1)!}\,du=\frac{x^n}{n!}$. ¦ **The probability of not having passed.** $P(U_1+\dots+U_n\le x)=\frac{x^n}{n!}$ for $0\le x\le1$. For $n=1$ that is clear, and the step from $n-1$ to $n$ is $\int_0^x\frac{(x-u)^{n-1}}{(n-1)!}\,du=\frac{x^n}{n!}$.
. **Pakai jumlah ekor.** Sebut $N$ banyaknya bilangan. $P(N>n)=\frac1{n!}$, jadi $E[N]=\sum_{n\ge0}\frac1{n!}=e$. Bilangan $e$ bisa diukur dengan bilangan acak. $\blacksquare$ ¦ **Use the sum of tails.** Call $N$ the number of numbers. $P(N>n)=\frac1{n!}$, so $E[N]=\sum_{n\ge0}\frac1{n!}=e$. The number $e$ can be measured with random numbers. $\blacksquare$
}
{ **Olimpiade: sampai yang berikutnya naik.** $X_1,X_2,\dots$ saling bebas dan merata di $[0,1]$. Sebut $k$ bilangan bulat positif terkecil dengan $X_k<X_{k+1}$. Ambil $S=\sum_{i=1}^k\frac{X_i}{2^i}$. Hitung harapan $S$. ¦ **Olympiad: until the next one rises.** $X_1,X_2,\dots$ are independent and uniform on $[0,1]$. Call $k$ the smallest positive whole number with $X_k<X_{k+1}$. Take $S=\sum_{i=1}^k\frac{X_i}{2^i}$. Compute the expectation of $S$.
. Sumber: [Putnam 2022, soal A4](https://kskedlaya.org/putnam-archive/2022.pdf), ditulis dengan kata-kata kita sendiri. ¦ Source: [Putnam 2022, problem A4](https://kskedlaya.org/putnam-archive/2022.pdf), written in our own words.
. **Kapan suku ke-$i$ ikut dijumlahkan?** Tepat kalau $k\ge i$, yaitu kalau $X_1\ge X_2\ge\dots\ge X_i$. Semua $i!$ urutan sama mungkin, jadi peluangnya $\frac1{i!}$. ¦ **When is term $i$ included?** Exactly if $k\ge i$, that is if $X_1\ge X_2\ge\dots\ge X_i$. All $i!$ orders are equally likely, so the probability is $\frac1{i!}$.
. **Nilainya kalau ikut.** $X_i$ adalah yang terkecil dari $i$ bilangan. Urutannya bebas dari nilai terkecil itu, dan [rata-ratanya](#/math/lessons/pr-buffon) $\frac1{i+1}$. ¦ **Its value if included.** $X_i$ is the smallest of $i$ numbers. The order is independent of that smallest value, and its [mean](#/math/lessons/pr-buffon) is $\frac1{i+1}$.
. **Jumlahkan.** $E[S]=\sum_{i\ge1}\frac1{2^i(i+1)!}=2\sum_{j\ge2}\frac{(1/2)^j}{j!}$. Deret itu $\sqrt e$ tanpa dua suku pertamanya, jadi $E[S]=2\left(\sqrt e-\frac32\right)=2\sqrt e-3=0.2974$. $\blacksquare$ ¦ **Add up.** $E[S]=\sum_{i\ge1}\frac1{2^i(i+1)!}=2\sum_{j\ge2}\frac{(1/2)^j}{j!}$. That series is $\sqrt e$ without its first two terms, so $E[S]=2\left(\sqrt e-\frac32\right)=2\sqrt e-3=0.2974$. $\blacksquare$
}
{ **Rata-rata yang tidak menolong.** Buktikan bahwa rata-rata dari $n$ peubah Cauchy yang saling bebas punya sebaran yang tepat sama dengan satu peubah Cauchy. ¦ **Averaging that does not help.** Prove that the mean of $n$ independent Cauchy variables has exactly the same distribution as a single one.
. **Fungsi karakteristiknya.** Itu $E[e^{itX}]$, transformasi Fourier dari rapatnya. Untuk Cauchy hasilnya $e^{-|t|}$, dari residu di $x=i$ seperti di [bab tentang integral Fourier](#/math/lessons/vk-jordan). ¦ **Its characteristic function.** This is $E[e^{itX}]$, the Fourier transform of the density. For the Cauchy it is $e^{-|t|}$, from the residue at $x=i$ as in the [chapter on Fourier integrals](#/math/lessons/vk-jordan).
. **Untuk rata-ratanya** faktor-faktornya dikalikan, karena peubahnya bebas: $\prod_kE\left[e^{i\frac tnX_k}\right]=\left(e^{-|t|/n}\right)^n=e^{-|t|}$. Fungsi karakteristik menentukan sebarannya, jadi keduanya sama. $\blacksquare$ ¦ **For the mean** the factors multiply, because the variables are independent: $\prod_kE\left[e^{i\frac tnX_k}\right]=\left(e^{-|t|/n}\right)^n=e^{-|t|}$. The characteristic function fixes the distribution, so the two are the same. $\blacksquare$
. **Artinya.** Seribu pengukuran seperti ini tidak lebih baik daripada satu, kalau kita mengambil rata-ratanya. Nilai tengahnya tetap berguna. ¦ **What it means.** A thousand measurements of this kind are no better than one, if we take their mean. Their median is still useful.
}
? $X$ dan $Y$ saling bebas dan merata di $[0,1]$. Di mana rapat $X+Y$ paling tinggi? ¦ $X$ and $Y$ are independent and uniform on $[0,1]$. Where is the density of $X+Y$ highest?
+ Di 1 ¦ At 1
- Di 0.5 ¦ At 0.5
- Di mana-mana sama tinggi ¦ Equally high everywhere
- Di 2 ¦ At 2
^ Rapatnya sebuah segitiga di $[0,2]$, dengan puncak di tengah. ¦ The density is a triangle on $[0,2]$, with its peak in the middle.
? $X\sim N(3,4)$ dan $Y\sim N(1,5)$ saling bebas. Berapa simpangan baku $X-Y$? ¦ $X\sim N(3,4)$ and $Y\sim N(1,5)$ are independent. What is the standard deviation of $X-Y$?
+ 3
- 9
- 1
- 4.24
^ Variansinya dijumlahkan: $\sqrt{4+5}$. ¦ The variances add: $\sqrt{4+5}$.
? 100 resistor dari 1 kΩ dirangkai seri. Galat masing-masing saling bebas, dengan $\sigma=10$ Ω. Berapa simpangan baku hambatan totalnya, dalam Ω? ¦ 100 resistors of 1 kΩ are connected in series. Their errors are independent, with $\sigma=10$ Ω each. What is the standard deviation of the total resistance, in Ω?
+ 100
- 1000
- 10
- 1
^ $10\sqrt{100}$. Dibandingkan dengan 100 kΩ itu hanya 0.1%. ¦ $10\sqrt{100}$. Compared with 100 kΩ that is only 0.1%.
? Dua dadu dilempar. Berapa peluang bahwa jumlahnya 7, dihitung sebagai konvolusi? ¦ Two dice are thrown. What is the probability that the sum is 7, computed as a convolution?
+ $\sum_{x=1}^6\frac1{36}=\frac16$
- $\frac7{36}$
- $\frac1{12}$
- $\frac1{36}$
^ Ada enam pasangan $(x,7-x)$, masing-masing dengan peluang $\frac1{36}$. ¦ There are six pairs $(x,7-x)$, each with probability $\frac1{36}$.
? Apa yang benar tentang rata-rata sebuah peubah Cauchy? ¦ What is true of the mean of a Cauchy variable?
+ Rata-ratanya tidak ada ¦ The mean does not exist
- Rata-ratanya 0, karena simetris ¦ The mean is 0, because of symmetry
- Rata-ratanya tak hingga ¦ The mean is infinite
- Rata-ratanya 1 ¦ The mean is 1
^ Integral $\int|t|f(t)\,dt$ divergen di kedua sisi. ¦ The integral $\int|t|f(t)\,dt$ diverges on both sides.
? Sebuah pekerjaan terdiri dari dua tahap yang saling bebas. Lama masing-masing eksponensial dengan rata-rata 1 detik. Berapa peluang bahwa seluruhnya kurang dari 1 detik? ¦ A job consists of two independent stages. The length of each is exponential with mean 1 second. What is the probability that the whole takes less than 1 second?
+ 0.264
- 0.632
- 0.400
- 0.5
^ Integralkan rapat Erlang $se^{-s}$ dari 0 ke 1: $1-2e^{-1}$. ¦ Integrate the Erlang density $se^{-s}$ from 0 to 1: $1-2e^{-1}$.
`),
lesson('pr-tingkat', 'pr-sinambung', 'Kovariansi dan harapan bertingkat ¦ Covariance and iterated expectation', 'Bab ini menjelaskan bagaimana kekuatan hubungan dua peubah diukur, dan bagaimana ketidakpastian dipecah menjadi bagian yang bisa dijelaskan oleh informasi dan bagian yang tersisa. ¦ This chapter explains how the strength of the relation between two variables is measured, and how uncertainty is split into the part that information explains and the part that remains.', String.raw`
. Orang yang tinggi rata-rata lebih berat, tetapi hubungannya tidak sempurna. Dua pertanyaan muncul. Seberapa kuat hubungannya? Dan berapa banyak ketidakpastian tentang berat seseorang yang hilang, kalau kita diberi tahu tingginya? ¦ Tall people are heavier on average, but the relation is not perfect. Two questions arise. How strong is the relation? And how much of the uncertainty about someone’s weight disappears if we are told their height?
# Kovariansi dan korelasi ¦ Covariance and correlation
. Di [bab tentang beberapa peubah](#/math/lessons/pr-gabungan) kita sudah bertemu dengan kovariansi, $\operatorname{Cov}(X,Y)=E[XY]-E[X]E[Y]$. Kelemahannya: nilainya bergantung pada satuan. Kalau tinggi badan ditulis dalam cm sebagai ganti m, ia menjadi seratus kali lebih besar. Jadi kita membaginya dengan kedua simpangan baku. ¦ In the [chapter on several variables](#/math/lessons/pr-gabungan) we already met the covariance, $\operatorname{Cov}(X,Y)=E[XY]-E[X]E[Y]$. Its weakness: the value depends on the units. If height is written in cm instead of m, it becomes a hundred times larger. So we divide it by the two standard deviations.
: Koefisien korelasi ¦ Correlation coefficient :: $\rho=\frac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y}$ (rho), sebuah bilangan tanpa satuan. ¦ $\rho=\frac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y}$ (rho), a number without a unit.
{! $|\rho|\le1$ selalu berlaku, dan $|\rho|=1$ tepat kalau $Y$ sebuah fungsi garis lurus dari $X$, dengan peluang 1. ¦ $|\rho|\le1$ always holds, and $|\rho|=1$ exactly if $Y$ is a straight-line function of $X$, with probability 1.
. **Asumsi:** variansi $X$ dan $Y$ berhingga dan positif. ¦ **Assumption:** the variances of $X$ and $Y$ are finite and positive.
. **Langkah 1: bakukan.** Ambil $A=\frac{X-\mu_X}{\sigma_X}$ dan $B=\frac{Y-\mu_Y}{\sigma_Y}$. Maka $E[A^2]=E[B^2]=1$ dan $E[AB]=\rho$. ¦ **Step 1: standardise.** Take $A=\frac{X-\mu_X}{\sigma_X}$ and $B=\frac{Y-\mu_Y}{\sigma_Y}$. Then $E[A^2]=E[B^2]=1$ and $E[AB]=\rho$.
. **Langkah 2: sebuah kuadrat tidak pernah negatif.** $0\le E\big[(B-\rho A)^2\big]=1-2\rho^2+\rho^2=1-\rho^2$. ¦ **Step 2: a square is never negative.** $0\le E\big[(B-\rho A)^2\big]=1-2\rho^2+\rho^2=1-\rho^2$.
. **Langkah 3: kapan sama dengan nol?** Hanya kalau $B=\rho A$ dengan peluang 1, dan itu sebuah garis lurus. $\blacksquare$ ¦ **Step 3: when is it zero?** Only if $B=\rho A$ with probability 1, and that is a straight line. $\blacksquare$
. **Artinya.** $1-\rho^2$ adalah bagian variansi $Y$ yang tersisa sesudah tebakan garis lurus yang terbaik. Dari sini dimulai [penaksiran linear](#/signals/lessons/in-mmse). ¦ **What it means.** $1-\rho^2$ is the share of the variance of $Y$ that is left after the best straight-line guess. This is where [linear estimation](#/signals/lessons/in-mmse) starts.
. **Batas berlakunya:** $\rho$ hanya melihat hubungan berupa garis lurus. Untuk $X$ yang merata di $[-1,1]$ dan $Y=X^2$ didapat $\rho=0$, padahal $X$ menentukan $Y$. Dan $\rho$ yang besar tidak berkata yang mana penyebab yang mana. ¦ **Where it stops:** $\rho$ sees only straight-line relations. For $X$ uniform on $[-1,1]$ and $Y=X^2$ we get $\rho=0$, although $X$ determines $Y$. And a large $\rho$ does not say which causes which.
}
& pr-regresi Dua Gauss yang berkorelasi. Tebakan terbaik untuk $Y$ kalau $X=x$, dengan pita satu simpangan baku. Garis putus-putus: "sama jauhnya dari rata-rata". ¦ Two correlated Gaussians. The best guess for $Y$ given $X=x$, with a band of one standard deviation. Dashed: "equally far from the mean".
# Harapan bertingkat ¦ Iterated expectation
: Harapan bersyarat sebagai peubah acak ¦ Conditional expectation as a random variable :: $E[X\mid Y]$. Nilainya $E[X\mid Y=y]$ kalau $Y=y$. Ia acak, karena $Y$ acak. ¦ $E[X\mid Y]$. Its value is $E[X\mid Y=y]$ if $Y=y$. It is random, because $Y$ is.
{! $E\big[E[X\mid Y]\big]=E[X]$, dan $\operatorname{Var}X=E\big[\operatorname{Var}(X\mid Y)\big]+\operatorname{Var}\big(E[X\mid Y]\big)$. ¦ $E\big[E[X\mid Y]\big]=E[X]$, and $\operatorname{Var}X=E\big[\operatorname{Var}(X\mid Y)\big]+\operatorname{Var}\big(E[X\mid Y]\big)$.
. **Asumsi:** $E[X^2]$ berhingga. Kita menulis buktinya untuk $Y$ yang diskrit. Dengan rapat jumlahnya menjadi integral. ¦ **Assumption:** $E[X^2]$ is finite. We write the proof for a discrete $Y$. With densities the sums become integrals.
. **Langkah 1: harapannya.** $\sum_yE[X\mid Y=y]\,p_Y(y)=\sum_y\sum_xx\,p_{X,Y}(x,y)=E[X]$. ¦ **Step 1: the expectation.** $\sum_yE[X\mid Y=y]\,p_Y(y)=\sum_y\sum_xx\,p_{X,Y}(x,y)=E[X]$.
. **Langkah 2: kedua suku variansi.** Tulis $M=E[X\mid Y]$. Dari langkah 1 untuk $X^2$ didapat $E\big[\operatorname{Var}(X\mid Y)\big]=E[X^2]-E[M^2]$. Selain itu $\operatorname{Var}M=E[M^2]-E[X]^2$. ¦ **Step 2: the two variance terms.** Write $M=E[X\mid Y]$. Step 1 applied to $X^2$ gives $E\big[\operatorname{Var}(X\mid Y)\big]=E[X^2]-E[M^2]$. Moreover $\operatorname{Var}M=E[M^2]-E[X]^2$.
. **Langkah 3: jumlahkan.** $E[M^2]$ hilang, dan yang tersisa $E[X^2]-E[X]^2$. $\blacksquare$ ¦ **Step 3: add.** $E[M^2]$ cancels, and $E[X^2]-E[X]^2$ is left. $\blacksquare$
. **Artinya.** Variansi seluruhnya adalah rata-rata variansi **di dalam** kelompok ditambah variansi **di antara** rata-rata kelompok. ¦ **What it means.** The whole variance is the mean variance **within** the groups plus the variance **between** the means of the groups.
. **Batas berlakunya:** kalau $E|X|=\infty$, hasil harapan bertingkat bisa bergantung pada peubah mana yang dipakai sebagai syarat. ¦ **Where it stops:** if $E|X|=\infty$, the result of iterated expectation may depend on which variable is used as the condition.
}
{= Sebuah tongkat 1 m dipatahkan di titik yang acak. Bagian kirinya dipatahkan sekali lagi di titik yang acak, dan kita menyimpan bagian yang paling kiri, sepanjang $X$ meter. Cari rata-rata dan variansi $X$. ¦ A stick of 1 m is broken at a random point. The left part is broken once more at a random point, and we keep the leftmost part, of length $X$ metres. Find the mean and the variance of $X$.
. **Bersyarat pada patahan pertama.** Sebut letaknya $Y$, yang merata di $[0,1]$. Kalau $Y$ diketahui, $X$ merata di $[0,Y]$. Jadi $E[X\mid Y]=\frac Y2$ dan $\operatorname{Var}(X\mid Y)=\frac{Y^2}{12}$. ¦ **Condition on the first break.** Call its position $Y$, uniform on $[0,1]$. If $Y$ is known, $X$ is uniform on $[0,Y]$. So $E[X\mid Y]=\frac Y2$ and $\operatorname{Var}(X\mid Y)=\frac{Y^2}{12}$.
. **Rata-ratanya** $\frac12E[Y]=\frac14$ m. ¦ **The mean** is $\frac12E[Y]=\frac14$ m.
. **Variansinya.** $\frac1{12}E[Y^2]+\frac14\operatorname{Var}Y=\frac1{12}\cdot\frac13+\frac14\cdot\frac1{12}=\frac7{144}=0.0486$ m². ¦ **The variance.** $\frac1{12}E[Y^2]+\frac14\operatorname{Var}Y=\frac1{12}\cdot\frac13+\frac14\cdot\frac1{12}=\frac7{144}=0.0486$ m².
. **Periksa.** $X$ adalah hasil kali dua bilangan merata yang bebas, jadi $E[X^2]=\frac13\cdot\frac13=\frac19$, dan $\frac19-\frac1{16}=\frac7{144}$. ¦ **Check.** $X$ is the product of two independent uniform numbers, so $E[X^2]=\frac13\cdot\frac13=\frac19$, and $\frac19-\frac1{16}=\frac7{144}$.
}
# Jumlah yang banyaknya acak ¦ Sums of random length
. Berapa beban sebuah router dalam satu detik? Banyaknya paket acak, dan panjang setiap paket juga acak. Kita menjumlahkan sesuatu yang banyaknya sendiri acak. ¦ What is the load on a router in one second? The number of packets is random, and the length of every packet is random too. We add up terms whose number is itself random.
{! $X_1,X_2,\dots$ saling bebas dengan rata-rata $\mu$ dan variansi $\sigma^2$ yang sama, dan bebas dari $N$. Untuk $S=X_1+\dots+X_N$ berlaku $E[S]=E[N]\mu$ dan $\operatorname{Var}S=E[N]\sigma^2+\mu^2\operatorname{Var}N$. ¦ $X_1,X_2,\dots$ are independent with the same mean $\mu$ and variance $\sigma^2$, and independent of $N$. For $S=X_1+\dots+X_N$ we have $E[S]=E[N]\mu$ and $\operatorname{Var}S=E[N]\sigma^2+\mu^2\operatorname{Var}N$.
. **Asumsi:** $N$ tidak bergantung pada nilai $X_i$. ¦ **Assumption:** $N$ does not depend on the values of the $X_i$.
. **Langkah 1: kalau $N$ diketahui.** $S$ lalu sebuah jumlah biasa, jadi $E[S\mid N]=N\mu$ dan $\operatorname{Var}(S\mid N)=N\sigma^2$. ¦ **Step 1: if $N$ is known.** $S$ is then an ordinary sum, so $E[S\mid N]=N\mu$ and $\operatorname{Var}(S\mid N)=N\sigma^2$.
. **Langkah 2: pakai teorema di atas.** $E[S]=\mu E[N]$, dan $\operatorname{Var}S=E[N\sigma^2]+\operatorname{Var}(N\mu)$. $\blacksquare$ ¦ **Step 2: use the theorem above.** $E[S]=\mu E[N]$, and $\operatorname{Var}S=E[N\sigma^2]+\operatorname{Var}(N\mu)$. $\blacksquare$
. **Batas berlakunya:** kalau kita berhenti **karena** nilai yang kita lihat, variansinya bisa lain. Rumus untuk harapannya masih benar kalau keputusan untuk berhenti hanya memakai nilai yang sudah lewat. Itu disebut identitas Wald. ¦ **Where it stops:** if we stop **because of** the values we see, the variance may be different. The formula for the expectation is still right if the decision to stop uses only past values. That is called Wald’s identity.
}
{= Sebuah router menerima rata-rata 200 paket per detik, dan variansi banyaknya paket juga 200 (sebaran Poisson, lihat [bab tentang proses Poisson](#/math/lessons/pr-poisson)). Panjang paket rata-rata 800 byte, dengan $\sigma=600$ byte. Cari rata-rata dan simpangan baku bebannya per detik. ¦ A router receives 200 packets per second on average, and the variance of the number of packets is also 200 (the Poisson distribution, see the [chapter on the Poisson process](#/math/lessons/pr-poisson)). A packet has mean length 800 bytes, with $\sigma=600$ bytes. Find the mean and the standard deviation of the load per second.
. **Rata-ratanya** $200\cdot800=160$ kB. ¦ **The mean** is $200\cdot800=160$ kB.
. **Variansinya** $200\cdot600^2+800^2\cdot200=200\cdot10^6$, jadi simpangan bakunya 14.1 kB. ¦ **The variance** is $200\cdot600^2+800^2\cdot200=200\cdot10^6$, so the standard deviation is 14.1 kB.
. **Artinya.** Suku kedua memberi 64% dari variansi itu. Jadi sebagian besar goyangan datang dari banyaknya paket, bukan dari panjangnya. ¦ **What it means.** The second term gives 64% of that variance. So most of the fluctuation comes from the number of packets, not from their lengths.
}
# Ringkasan ¦ Summary
| Rumus ¦ Formula | Artinya ¦ Meaning |
| $\rho=\frac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y}$ | Korelasi, di antara $-1$ dan 1 ¦ Correlation, between $-1$ and 1 |
| $1-\rho^2$ | Bagian variansi yang tersisa sesudah tebakan garis lurus ¦ Share of variance left after the straight-line guess |
| $E\big[E[X\mid Y]\big]=E[X]$ | Harapan bertingkat ¦ Iterated expectation |
| $\operatorname{Var}X=E[\operatorname{Var}(X\mid Y)]+\operatorname{Var}(E[X\mid Y])$ | Di dalam kelompok ditambah di antara kelompok ¦ Within groups plus between groups |
| $E[N]\sigma^2+\mu^2\operatorname{Var}N$ | Variansi jumlah $N$ suku, dengan $N$ acak ¦ Variance of a sum of $N$ terms, with $N$ random |
# Tantangan ¦ Challenges
{ **Kembali ke rata-rata.** Nilai dua ujian, sesudah dibakukan, tersebar Gauss dengan korelasi $\rho$ di antara 0 dan 1. Mengapa murid yang terbaik di ujian pertama rata-rata turun di ujian kedua? Apa yang boleh disimpulkan dari itu? ¦ **Regression to the mean.** The scores of two exams, once standardised, are Gaussian with a correlation $\rho$ between 0 and 1. Why do the best students of the first exam drop on average in the second? What may be concluded from that?
. **Sebuah model.** Ambil $X$ dan $Z$ yang saling bebas dan Gauss baku, dan $Y=\rho X+\sqrt{1-\rho^2}\,Z$. $Y$ lalu Gauss baku, dengan korelasi $\rho$ terhadap $X$. ¦ **A model.** Take $X$ and $Z$ independent and standard Gaussian, and $Y=\rho X+\sqrt{1-\rho^2}\,Z$. Then $Y$ is standard Gaussian, with correlation $\rho$ to $X$.
. **Rata-rata bersyaratnya.** $E[Y\mid X=x]=\rho x$. Itu lebih dekat ke 0 daripada $x$, untuk nilai yang tinggi dan juga untuk nilai yang rendah. ¦ **The conditional mean.** $E[Y\mid X=x]=\rho x$. That is closer to 0 than $x$, for high scores and for low scores alike.
. **Kesimpulannya.** Dengan alasan yang sama murid yang terbaik di ujian **kedua** rata-rata lebih buruk di ujian pertama. Jadi tidak ada penurunan yang sebenarnya. Karena itu orang yang dihukum sesudah hasil yang buruk tampak membaik, juga kalau hukumannya tidak berpengaruh. $\blacksquare$ ¦ **The conclusion.** By the same argument the best students of the **second** exam were worse on average in the first. So there is no real decline. That is why people punished after a bad result seem to improve, even if the punishment has no effect. $\blacksquare$
}
{ **Olimpiade: barisan yang berselang-seling.** Sebuah barisan $y_1,\dots,y_m$ disebut berselang-seling kalau $y_1<y_2>y_3<\dots$ atau $y_1>y_2<y_3>\dots$, jadi kalau naik dan turun berganti terus. $X_1,\dots,X_n$ dengan $n\ge2$ saling bebas dan merata di $[0,1]$. Sebut $a$ panjang subbarisan berselang-seling yang terpanjang di dalamnya. Sebuah subbarisan didapat dengan mencoret beberapa anggota dan mempertahankan urutan yang lain. Cari harapan $a$. ¦ **Olympiad: a zigzag sequence.** A sequence $y_1,\dots,y_m$ is called a zigzag if $y_1<y_2>y_3<\dots$ or $y_1>y_2<y_3>\dots$, that is if rises and falls keep alternating. $X_1,\dots,X_n$ with $n\ge2$ are independent and uniform on $[0,1]$. Call $a$ the length of the longest zigzag subsequence in it. A subsequence is obtained by striking out some members and keeping the order of the others. Find the expectation of $a$.
. Sumber: [Putnam 2023, soal B3](https://kskedlaya.org/putnam-archive/2023.pdf), ditulis dengan kata-kata kita sendiri. ¦ Source: [Putnam 2023, problem B3](https://kskedlaya.org/putnam-archive/2023.pdf), written in our own words.
. **Sebuah subbarisan yang baik.** Ambil kedua ujung, dan semua puncak dan lembah di dalamnya, yaitu anggota yang lebih besar atau lebih kecil daripada kedua tetangganya. Itu berselang-seling. ¦ **A good subsequence.** Take both ends, and all peaks and valleys inside, the members that are larger or smaller than both neighbours. This is a zigzag.
. **Lebih panjang tidak bisa.** Kalau subbarisan itu naik di antara dua anggotanya, barisan aslinya harus naik di suatu tempat di antara keduanya. Jadi subbarisan dengan $m$ selisih butuh paling sedikit $m$ bagian yang naik dan turun bergantian. ¦ **It cannot be longer.** If the subsequence rises between two of its members, the original sequence must rise somewhere between them. So a subsequence with $m$ differences needs at least $m$ stretches that rise and fall in turn.
. **Harapannya.** Sebuah anggota di dalam **bukan** puncak atau lembah hanya kalau ia yang tengah dari ketiga nilai, dengan peluang $\frac13$. Jadi $E[a]=2+\frac23(n-2)=\frac{2n+2}3$. $\blacksquare$ ¦ **The expectation.** An inner member is **not** a peak or valley only if it is the middle of the three values, with probability $\frac13$. So $E[a]=2+\frac23(n-2)=\frac{2n+2}3$. $\blacksquare$
}
{ **Keturunan.** Setiap orang punya anak yang banyaknya acak, dengan rata-rata $\mu$ dan variansi $\sigma^2$, dan bebas dari yang lain. Mulailah dari satu orang. Cari rata-rata dan variansi banyaknya orang di generasi ke-$n$. ¦ **Offspring.** Every person has a random number of children, with mean $\mu$ and variance $\sigma^2$, independently of the others. Start with one person. Find the mean and the variance of the number of people in generation $n$.
. **Sebuah jumlah yang banyaknya acak.** $Z_{n+1}$ adalah jumlah dari $Z_n$ suku. Jadi $E[Z_n]=\mu^n$, dan variansinya $V_n$ memenuhi $V_{n+1}=\mu^n\sigma^2+\mu^2V_n$ dengan $V_0=0$. ¦ **A sum of random length.** $Z_{n+1}$ is a sum of $Z_n$ terms. So $E[Z_n]=\mu^n$, and its variance $V_n$ obeys $V_{n+1}=\mu^n\sigma^2+\mu^2V_n$ with $V_0=0$.
. **Selesaikan.** $V_n=\sigma^2\mu^{n-1}(1+\mu+\dots+\mu^{n-1})$. $\blacksquare$ ¦ **Solve.** $V_n=\sigma^2\mu^{n-1}(1+\mu+\dots+\mu^{n-1})$. $\blacksquare$
. **Artinya.** Untuk $\mu=1$ rata-ratanya tetap 1, tetapi $V_n=n\sigma^2$ terus tumbuh. Hampir semua keluarga punah, dan beberapa menjadi besar sekali. Dengan cara yang sama sebuah fotodioda longsoran menambah derau. ¦ **What it means.** For $\mu=1$ the mean stays 1, but $V_n=n\sigma^2$ keeps growing. Almost all families die out, and a few become huge. An avalanche photodiode adds noise in the same way.
}
? $\operatorname{Var}X=4$, $\operatorname{Var}Y=9$ dan $\operatorname{Cov}(X,Y)=3$. Berapa $\rho$? ¦ $\operatorname{Var}X=4$, $\operatorname{Var}Y=9$ and $\operatorname{Cov}(X,Y)=3$. What is $\rho$?
+ 0.5
- 0.083
- 3
- 0.75
^ $\frac3{2\cdot3}$, dengan kedua simpangan baku 2 dan 3. ¦ $\frac3{2\cdot3}$, with the two standard deviations 2 and 3.
? Dengan angka-angka yang sama, berapa $\operatorname{Var}(X+Y)$? ¦ With the same numbers, what is $\operatorname{Var}(X+Y)$?
+ 19
- 13
- 16
- 7
^ $4+9+2\cdot3$, karena keduanya berkorelasi. ¦ $4+9+2\cdot3$, because the two are correlated.
? $\rho=0.8$. Berapa bagian variansi $Y$ yang tersisa sesudah tebakan garis lurus yang terbaik? ¦ $\rho=0.8$. What share of the variance of $Y$ is left after the best straight-line guess?
+ 36%
- 20%
- 64%
- 80%
^ $1-\rho^2=1-0.64$.
? Dua mesin membuat keluaran dengan rata-rata 10 dan 20, masing-masing dengan variansi 4. Sebuah koin yang adil memilih mesinnya. Berapa variansi keluarannya? ¦ Two machines make outputs with means 10 and 20, each with variance 4. A fair coin chooses the machine. What is the variance of the output?
+ 29
- 4
- 25
- 104
^ Di dalam kelompok 4, dan di antara rata-rata 10 dan 20 variansinya 25. ¦ Within the groups 4, and between the means 10 and 20 the variance is 25.
? Sebuah dadu menentukan $N$, dan sesudah itu $N$ dadu dilempar. Berapa rata-rata jumlah angkanya? ¦ One die determines $N$, and then $N$ dice are thrown. What is the mean of their total?
+ 12.25
- 7
- 21
- 10.5
^ $E[N]\mu=3.5\cdot3.5$.
? $E[X\mid Y]$ konstan, jadi sama untuk setiap nilai $Y$. Apa akibatnya? ¦ $E[X\mid Y]$ is constant, so the same for every value of $Y$. What follows?
+ $\operatorname{Cov}(X,Y)=0$
- $X$ dan $Y$ saling bebas ¦ $X$ and $Y$ are independent
- $X$ sendiri konstan ¦ $X$ itself is constant
- $\operatorname{Var}X=0$
^ $E[XY]=E\big[Y\,E[X\mid Y]\big]=E[X]E[Y]$. Sebaran $X$ di sekitar rata-ratanya masih boleh bergantung pada $Y$. ¦ $E[XY]=E\big[Y\,E[X\mid Y]\big]=E[X]E[Y]$. The spread of $X$ around its mean may still depend on $Y$.
`),
];
