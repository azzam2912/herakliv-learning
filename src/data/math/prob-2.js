// Probability 6–9: densities, geometric probability, convolution, covariance and total variance. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const PROB_DENSITY = [
lesson('pr-rapat', 'pr-sinambung', 'Peubah acak kontinu ¦ Continuous random variables', 'Tiap nilai berpeluang nol, tapi luas di bawah kurva nggak. Dari sini datang eksponensial dan Gauss. ¦ Every single value has probability zero, but the area under the curve does not. From here come the exponential and the Gaussian.', String.raw`
. Waktu sampai sebuah komponen rusak bukan 1, 2, atau 3. Ia bisa berapa saja. Untuk peubah seperti itu tabelnya diganti kurva. ¦ The time until a component fails is not 1, 2 or 3. It can be anything. For such variables the table is replaced by a curve.
# Rapat dan CDF ¦ Density and CDF
= F(x)=P(X\le x),\qquad P(a<X\le b)=\int_a^bf(x)\,dx=F(b)-F(a),\qquad f=F'
. $f(x)$ **bukan** peluang. Ia boleh lebih dari 1, dan punya satuan (per detik, per volt). Yang peluang adalah $f(x)\,dx$. CDF $F$ selalu ada, juga untuk peubah diskrit dan campuran, jadi kalau ragu mulailah dari $F$. ¦ $f(x)$ is **not** a probability. It may exceed 1, and it has units (per second, per volt). The probability is $f(x)\,dx$. The CDF $F$ always exists, for discrete and mixed variables too, so when in doubt start from $F$.
. Harapannya $E[g(X)]=\int g(x)f(x)\,dx$. Semua yang dibuktikan dengan jumlah di [materi diskrit](#/math/lessons/pr-diskrit) tetap berlaku dengan integral. ¦ The expectation is $E[g(X)]=\int g(x)f(x)\,dx$. Everything proved with sums in the [discrete lesson](#/math/lessons/pr-diskrit) holds with integrals.
{! (Membuat peubah acak apa pun) Kalau $U$ merata di $(0,1)$ dan $F$ kontinu serta naik, maka $X=F^{-1}(U)$ punya CDF $F$. Sebaliknya $F(X)$ merata. ¦ (Making any random variable) If $U$ is uniform on $(0,1)$ and $F$ is continuous and increasing, then $X=F^{-1}(U)$ has CDF $F$. Conversely $F(X)$ is uniform.
. **Asumsi:** $F$ naik tegas di tempat $0<F<1$, jadi $F^{-1}$ ada. ¦ **Assumption:** $F$ is strictly increasing where $0<F<1$, so $F^{-1}$ exists.
. $P(X\le x)=P\big(F^{-1}(U)\le x\big)=P\big(U\le F(x)\big)=F(x)$ ✓. Arah sebaliknya: $P(F(X)\le u)=P(X\le F^{-1}(u))=u$ ✓. $\blacksquare$ ¦ $P(X\le x)=P\big(F^{-1}(U)\le x\big)=P\big(U\le F(x)\big)=F(x)$ ✓. The other way: $P(F(X)\le u)=P(X\le F^{-1}(u))=u$ ✓. $\blacksquare$
. **Batas berlakunya:** kalau $F$ datar atau melompat, pakai $F^{-1}(u)=\min\{x:F(x)\ge u\}$. Kalimat pertama tetap benar, yang kedua nggak. ¦ **Where it stops:** if $F$ is flat somewhere or jumps, use $F^{-1}(u)=\min\{x:F(x)\ge u\}$. The first claim stays true, the second does not.
}
# Tanpa ingatan ¦ Without memory
. Eksponensial: $f(x)=\lambda e^{-\lambda x}$ untuk $x\ge0$, jadi $P(X>x)=e^{-\lambda x}$, $E=\frac1\lambda$, $\operatorname{Var}=\frac1{\lambda^2}$. ¦ The exponential: $f(x)=\lambda e^{-\lambda x}$ for $x\ge0$, so $P(X>x)=e^{-\lambda x}$, $E=\frac1\lambda$, $\operatorname{Var}=\frac1{\lambda^2}$.
{! Eksponensial memenuhi $P(X>s+t\mid X>s)=P(X>t)$, dan ia **satu-satunya** peubah kontinu di $[0,\infty)$ yang begitu. ¦ The exponential satisfies $P(X>s+t\mid X>s)=P(X>t)$, and it is the **only** continuous variable on $[0,\infty)$ that does.
. **Asumsi:** $G(t)=P(X>t)$ kontinu dan positif, dengan $G(0)=1$. ¦ **Assumption:** $G(t)=P(X>t)$ is continuous and positive, with $G(0)=1$.
. $\frac{e^{-\lambda(s+t)}}{e^{-\lambda s}}=e^{-\lambda t}$ ✓. ¦ $\frac{e^{-\lambda(s+t)}}{e^{-\lambda s}}=e^{-\lambda t}$ ✓.
. Sebaliknya syaratnya berbunyi $G(s+t)=G(s)G(t)$. Maka $G(m/n)=G(1)^{m/n}$ untuk tiap pecahan, dan karena kontinu $G(t)=G(1)^t$. Dengan $G(1)=e^{-\lambda}$ itu eksponensial ✓. $\blacksquare$ ¦ Conversely the condition reads $G(s+t)=G(s)G(t)$. Then $G(m/n)=G(1)^{m/n}$ for every fraction, and by continuity $G(t)=G(1)^t$. With $G(1)=e^{-\lambda}$ this is the exponential ✓. $\blacksquare$
. **Batas berlakunya:** benda yang menua (bantalan, baterai, manusia) punya ingatan. Untuk mereka eksponensial cuma benar di usia tengah. ¦ **Where it stops:** things that wear out (bearings, batteries, people) have memory. For them the exponential is right in mid-life at best.
}
{= Sebuah server rata-rata bertahan 5 tahun, eksponensial. Peluang bertahan 5 tahun? Dan 5 tahun lagi sesudah itu? ¦ A server lasts 5 years on average, exponentially. The probability that it survives 5 years? And 5 more after that?
. $e^{-1}=0.368$, bukan $\frac12$. Dan 0.368 lagi untuk 5 tahun berikutnya ✓. ¦ $e^{-1}=0.368$, not $\frac12$. And 0.368 again for the next 5 years ✓.
. Nilai tengahnya (separuh sudah rusak) $5\ln2=3.47$ tahun. Rata-rata dan nilai tengah berbeda kalau kurvanya miring. ¦ The median (half have failed) is $5\ln2=3.47$ years. Mean and median differ when the curve is lopsided.
}
# Gauss ¦ The Gaussian
= f(x)=\frac1{\sigma\sqrt{2\pi}}\,e^{-(x-\mu)^2/2\sigma^2}
{! Luasnya memang 1, rata-ratanya $\mu$, dan variansinya $\sigma^2$. ¦ Its area really is 1, its mean $\mu$ and its variance $\sigma^2$.
. **Asumsi:** ganti ke $z=\frac{x-\mu}\sigma$, jadi cukup $\mu=0,\sigma=1$. ¦ **Assumption:** change to $z=\frac{x-\mu}\sigma$, so $\mu=0,\sigma=1$ is enough.
. Misalkan $I=\int e^{-z^2/2}dz$. Kuadratnya adalah integral di bidang: $I^2=\iint e^{-(x^2+y^2)/2}dx\,dy=\int_0^{2\pi}\!\!\int_0^\infty e^{-r^2/2}r\,dr\,d\theta=2\pi$ ✓. ¦ Let $I=\int e^{-z^2/2}dz$. Its square is an integral over the plane: $I^2=\iint e^{-(x^2+y^2)/2}dx\,dy=\int_0^{2\pi}\!\!\int_0^\infty e^{-r^2/2}r\,dr\,d\theta=2\pi$ ✓.
. Rata-ratanya 0 karena simetri ✓. Variansi, integral per bagian: $\int z\cdot ze^{-z^2/2}dz=\big[-ze^{-z^2/2}\big]+\int e^{-z^2/2}dz=I$, jadi variansinya $\frac II=1$ ✓. $\blacksquare$ ¦ The mean is 0 by symmetry ✓. Variance, by parts: $\int z\cdot ze^{-z^2/2}dz=\big[-ze^{-z^2/2}\big]+\int e^{-z^2/2}dz=I$, so it is $\frac II=1$ ✓. $\blacksquare$
}
& pr-gauss Rapat Gauss dan CDF-nya. Lebar $\sigma$ mengubah tinggi puncaknya juga: luasnya tetap 1. ¦ The Gaussian density and its CDF. The width $\sigma$ changes the peak height too: the area stays 1.
. $\Phi(z)=P(Z\le z)$ nggak punya rumus tertutup, tapi ada di tiap kalkulator. $P(|Z|<1)=0.6827$, $P(|Z|<2)=0.9545$, $P(|Z|<3)=0.9973$. ¦ $\Phi(z)=P(Z\le z)$ has no closed form, but every calculator has it. $P(|Z|<1)=0.6827$, $P(|Z|<2)=0.9545$, $P(|Z|<3)=0.9973$.
{= Offset sebuah komparator Gauss dengan $\sigma=2$ mV. Chip-nya butuh 64 komparator, semuanya di bawah 6 mV. Berapa persen chip lolos? ¦ A comparator's offset is Gaussian with $\sigma=2$ mV. A chip needs 64 comparators, all below 6 mV in size. What percentage of chips pass?
. Satu komparator: $P(|Z|<3)=0.9973$. Semua: $0.9973^{64}=0.841$ ✓. ¦ One comparator: $P(|Z|<3)=0.9973$. All: $0.9973^{64}=0.841$ ✓.
. "Tiga sigma" terdengar aman, tapi 16% chip gagal. Karena itu perancang bicara soal 5 atau 6 sigma. ¦ "Three sigma" sounds safe, yet 16% of the chips fail. That is why designers talk about 5 or 6 sigma.
}
# Tantangan ¦ Challenges
{ (Balapan) $X_1,\dots,X_n$ eksponensial, saling bebas, dengan laju $\lambda_i$. Tentukan sebaran yang tercepat, dan peluang nomor $k$ yang menang. ¦ (A race) $X_1,\dots,X_n$ are independent exponentials with rates $\lambda_i$. Find the distribution of the fastest, and the probability that number $k$ wins.
. $P(\min>t)=\prod e^{-\lambda_it}=e^{-\Lambda t}$ dengan $\Lambda=\sum\lambda_i$: eksponensial lagi, dengan laju yang dijumlahkan. ¦ $P(\min>t)=\prod e^{-\lambda_it}=e^{-\Lambda t}$ with $\Lambda=\sum\lambda_i$: exponential again, and the rates add.
. $P(k\text{ menang})=\int_0^\infty\lambda_ke^{-\lambda_kt}\prod_{i\ne k}e^{-\lambda_it}dt=\frac{\lambda_k}\Lambda$. $\blacksquare$ ¦ $P(k\text{ wins})=\int_0^\infty\lambda_ke^{-\lambda_kt}\prod_{i\ne k}e^{-\lambda_it}dt=\frac{\lambda_k}\Lambda$. $\blacksquare$
}
{ (Ekor Gauss) Buktikan $\left(\frac1x-\frac1{x^3}\right)\varphi(x)<P(Z>x)<\frac{\varphi(x)}x$ untuk $x>0$, dengan $\varphi$ rapat Gauss baku. ¦ (The Gaussian tail) Prove $\left(\frac1x-\frac1{x^3}\right)\varphi(x)<P(Z>x)<\frac{\varphi(x)}x$ for $x>0$, with $\varphi$ the standard Gaussian density.
. $\varphi'(t)=-t\varphi(t)$. Batas atas: $\int_x^\infty\varphi\,dt<\int_x^\infty\frac tx\varphi\,dt=\frac{\varphi(x)}x$. ¦ $\varphi'(t)=-t\varphi(t)$. The upper bound: $\int_x^\infty\varphi\,dt<\int_x^\infty\frac tx\varphi\,dt=\frac{\varphi(x)}x$.
. Batas bawah: turunan $\left(\frac1t-\frac1{t^3}\right)\varphi(t)$ adalah $-\left(1-\frac3{t^4}\right)\varphi(t)$. Jadi $\left(\frac1x-\frac1{x^3}\right)\varphi(x)=\int_x^\infty\left(1-\frac3{t^4}\right)\varphi\,dt<\int_x^\infty\varphi\,dt$. ¦ The lower bound: the derivative of $\left(\frac1t-\frac1{t^3}\right)\varphi(t)$ is $-\left(1-\frac3{t^4}\right)\varphi(t)$. So $\left(\frac1x-\frac1{x^3}\right)\varphi(x)=\int_x^\infty\left(1-\frac3{t^4}\right)\varphi\,dt<\int_x^\infty\varphi\,dt$.
. Di $x=6$: antara $9.84\cdot10^{-10}$ dan $1.01\cdot10^{-9}$. Itu laju kesalahan $10^{-9}$ yang dipakai di [link digital](#/signals/lessons/kd-galat). $\blacksquare$ ¦ At $x=6$: between $9.84\cdot10^{-10}$ and $1.01\cdot10^{-9}$. This is the $10^{-9}$ error rate used for [digital links](#/signals/lessons/kd-galat). $\blacksquare$
}
{ (Olimpiade) Mulai dengan $3^k$ bilangan acak merata di $[0,1]$. Bagi jadi kelompok tiga, dan simpan cuma yang tengah dari tiap kelompok. Ulangi sampai tersisa satu, $X$. Buktikan $E\left|X-\frac12\right|\ge\frac14\left(\frac23\right)^k$. ¦ (Olympiad) Start with $3^k$ random numbers, uniform on $[0,1]$. Divide them into groups of three and keep only the middle one of each. Repeat until one, $X$, is left. Prove $E\left|X-\frac12\right|\ge\frac14\left(\frac23\right)^k$.
. Sumber: [Putnam 2021 B6](https://kskedlaya.org/putnam-archive/2021.pdf), ditulis ulang. ¦ Source: [Putnam 2021 B6](https://kskedlaya.org/putnam-archive/2021.pdf), rewritten.
. Kalau CDF-nya $F$, yang tengah dari tiga punya CDF $3F^2-2F^3=g(F)$ (dua atau tiga di antaranya $\le x$). Jadi $F_k=g(g(\cdots g(x)))$, dan semuanya simetris terhadap $\frac12$. ¦ If the CDF is $F$, the middle of three has CDF $3F^2-2F^3=g(F)$ (two or three of them are $\le x$). So $F_k=g(g(\cdots g(x)))$, and all is symmetric about $\frac12$.
. $g'(u)=6u(1-u)\le\frac32$. Karena $g\left(\frac12\right)=\frac12$, untuk $u\le\frac12$ berlaku $\frac12-g(u)\le\frac32\left(\frac12-u\right)$. ¦ $g'(u)=6u(1-u)\le\frac32$. Since $g\left(\frac12\right)=\frac12$, for $u\le\frac12$ we get $\frac12-g(u)\le\frac32\left(\frac12-u\right)$.
. Buat semuanya dari **satu** $U$: $X_k=F_k^{-1}(U)$, dan $X_{k-1}=g(X_k)$. Jadi $\left|X_k-\frac12\right|\ge\frac23\left|X_{k-1}-\frac12\right|$, titik demi titik. Mulai dari $E\left|U-\frac12\right|=\frac14$. $\blacksquare$ ¦ Make them all from **one** $U$: $X_k=F_k^{-1}(U)$, and $X_{k-1}=g(X_k)$. So $\left|X_k-\frac12\right|\ge\frac23\left|X_{k-1}-\frac12\right|$, point by point. Start from $E\left|U-\frac12\right|=\frac14$. $\blacksquare$
}
? $f(x)=cx^2$ di $[0,3]$. Berapa $c$? ¦ $f(x)=cx^2$ on $[0,3]$. What is $c$?
+ $\frac19$
- $\frac13$
- $\frac1{27}$
- 9
^ $c\cdot\frac{27}3=1$.
? Bolehkah rapat bernilai 5 di suatu titik? ¦ May a density equal 5 at some point?
+ Boleh, asal luasnya 1 ¦ Yes, as long as the area is 1
- Nggak, peluang paling besar 1 ¦ No, probabilities are at most 1
- Boleh, tapi cuma untuk peubah diskrit ¦ Yes, but only for discrete variables
- Cuma kalau rata-ratanya 5 ¦ Only if the mean is 5
^ Merata di $[0,0.2]$ punya rapat 5. ¦ Uniform on $[0,0.2]$ has density 5.
? $X$ eksponensial dengan rata-rata 4. $P(X>8)$? ¦ $X$ is exponential with mean 4. $P(X>8)$?
+ 0.135
- 0.5
- 0.0003
- 0.865
^ $e^{-2}$.
? $U$ merata di $(0,1)$. Mana yang eksponensial dengan laju 2? ¦ $U$ is uniform on $(0,1)$. Which is exponential with rate 2?
+ $-\frac12\ln U$
- $-2\ln U$
- $e^{-2U}$
- $2e^{-2U}$
^ $P(-\frac12\ln U>x)=P(U<e^{-2x})$.
? Tinggi puncak Gauss dengan $\sigma=0.1$? ¦ The peak height of a Gaussian with $\sigma=0.1$?
+ 3.99
- 0.399
- 1
- 0.0399
^ $\frac1{0.1\sqrt{2\pi}}$.
? Dua server bebas, rata-rata umur masing-masing 6 tahun (eksponensial). Rata-rata sampai yang **pertama** rusak? ¦ Two independent servers last 6 years each on average (exponential). The mean time until the **first** fails?
+ 3
- 6
- 12
- 4.2
^ Lajunya dijumlahkan: $\frac2{6}$. ¦ The rates add: $\frac2{6}$.
`),
lesson('pr-buffon', 'pr-sinambung', 'Rapat gabungan dan geometri ¦ Joint densities and geometry', 'Jarum yang dijatuhkan ke lantai menghitung pi. Dan cara mengganti koordinat tanpa kehilangan luas. ¦ A needle dropped on the floor computes pi. And how to change coordinates without losing area.', String.raw`
. Dua peubah kontinu punya rapat di bidang: $P\big((X,Y)\in D\big)=\iint_Df(x,y)\,dx\,dy$. Kalau bebas, $f(x,y)=f_X(x)f_Y(y)$. Kebanyakan soal lalu tinggal dua langkah: gambar daerahnya, lalu integralkan. ¦ Two continuous variables have a density over the plane: $P\big((X,Y)\in D\big)=\iint_Df(x,y)\,dx\,dy$. If independent, $f(x,y)=f_X(x)f_Y(y)$. Most problems then take two steps: draw the region, and integrate.
# Jarum Buffon ¦ Buffon's needle
{! Jarum sepanjang $\ell$ dijatuhkan ke lantai bergaris sejajar yang berjarak $d\ge\ell$. Peluang ia memotong garis adalah $\frac{2\ell}{\pi d}$. ¦ A needle of length $\ell$ is dropped on a floor with parallel lines $d\ge\ell$ apart. It crosses a line with probability $\frac{2\ell}{\pi d}$.
. **Asumsi:** jarak $Y$ dari tengah jarum ke garis terdekat merata di $\left[0,\frac d2\right]$, sudut $\Theta$ terhadap garis merata di $[0,\pi)$, dan keduanya bebas. ¦ **Assumption:** the distance $Y$ from the needle's middle to the nearest line is uniform on $\left[0,\frac d2\right]$, the angle $\Theta$ with the lines uniform on $[0,\pi)$, and the two are independent.
. Ia memotong kalau $Y\le\frac\ell2\sin\Theta$. Karena $\ell\le d$, batas itu nggak pernah melewati $\frac d2$ ✓. ¦ It crosses if $Y\le\frac\ell2\sin\Theta$. Since $\ell\le d$, this limit never exceeds $\frac d2$ ✓.
. $P=\frac2{\pi d}\int_0^\pi\frac\ell2\sin\theta\,d\theta=\frac{2\ell}{\pi d}$ ✓. $\blacksquare$ ¦ $P=\frac2{\pi d}\int_0^\pi\frac\ell2\sin\theta\,d\theta=\frac{2\ell}{\pi d}$ ✓. $\blacksquare$
. **Batas berlakunya:** untuk jarum panjang $\ell>d$ peluangnya lebih kecil dari rumus ini, tapi **rata-rata banyaknya** potongan tetap $\frac{2\ell}{\pi d}$ (tantangan 1). ¦ **Where it stops:** for a long needle, $\ell>d$, the probability is smaller than this, but the **mean number** of crossings is still $\frac{2\ell}{\pi d}$ (challenge 1).
}
& pr-jarum Semua cara jatuh: sudut mendatar, jarak ke garis tegak (dalam satuan $d$). Yang di bawah kurva memotong garis, dan peluangnya bagian luas itu. ¦ All ways to fall: angle across, distance to the line upwards (in units of $d$). Those below the curve cross a line, and the probability is that share of the area.
{= Berapa jarum yang perlu supaya $\pi$ ketemu sampai 1%, kalau $\ell=d$? ¦ How many needles find $\pi$ to 1%, if $\ell=d$?
. $p=0.6366$. Simpangan relatif dari $\hat p$ adalah $\sqrt{\frac{1-p}{pn}}$, dan $\pi$ mewarisinya. Supaya itu 0.01: $n=\frac{0.3634}{0.6366\cdot10^{-4}}=5708$. ¦ $p=0.6366$. The relative deviation of $\hat p$ is $\sqrt{\frac{1-p}{pn}}$, and $\pi$ inherits it. For 0.01: $n=\frac{0.3634}{0.6366\cdot10^{-4}}=5708$.
. Satu angka di belakang koma lagi butuh seratus kali lebih banyak. Itu cara yang buruk untuk menghitung $\pi$, dan cara yang bagus untuk memahami [Monte Carlo](#/math/lessons/pr-besar) ✓. ¦ One more decimal takes a hundred times as many. A poor way to compute $\pi$, and a good way to understand [Monte Carlo](#/math/lessons/pr-besar) ✓.
}
# Mengganti koordinat ¦ Changing coordinates
{! (Satu peubah) Kalau $Y=g(X)$ dengan $g$ naik atau turun tegas dan terdiferensial, maka $f_Y(y)=\frac{f_X(x)}{|g'(x)|}$ dengan $x=g^{-1}(y)$. Di bidang: $f_{U,V}(u,v)=\frac{f_{X,Y}(x,y)}{|J|}$ dengan $J=\det\frac{\partial(u,v)}{\partial(x,y)}$. ¦ (One variable) If $Y=g(X)$ with $g$ differentiable and strictly increasing or decreasing, then $f_Y(y)=\frac{f_X(x)}{|g'(x)|}$ with $x=g^{-1}(y)$. In the plane: $f_{U,V}(u,v)=\frac{f_{X,Y}(x,y)}{|J|}$ with $J=\det\frac{\partial(u,v)}{\partial(x,y)}$.
. **Asumsi:** pemetaannya satu-satu, dan turunannya nggak nol. ¦ **Assumption:** the map is one to one, with non-zero derivative.
. Naik: $F_Y(y)=P(X\le g^{-1}(y))=F_X(g^{-1}(y))$. Turunkan, aturan rantai ✓. Turun: $F_Y(y)=1-F_X(g^{-1}(y))$, tandanya menghasilkan nilai mutlak ✓. ¦ Increasing: $F_Y(y)=P(X\le g^{-1}(y))=F_X(g^{-1}(y))$. Differentiate by the chain rule ✓. Decreasing: $F_Y(y)=1-F_X(g^{-1}(y))$, and the sign gives the absolute value ✓.
. Di bidang: peluang di petak kecil tetap sama, sedangkan luasnya berubah dengan faktor $|J|$ ([perubahan peubah](#/math/lessons/mv-lipat)) ✓. $\blacksquare$ ¦ In the plane: the probability in a small patch stays the same while its area changes by the factor $|J|$ ([change of variables](#/math/lessons/mv-lipat)) ✓. $\blacksquare$
. **Batas berlakunya:** kalau beberapa $x$ memberi $y$ yang sama, **jumlahkan** sumbangannya. Untuk $Y=X^2$: $f_Y(y)=\frac{f_X(\sqrt y)+f_X(-\sqrt y)}{2\sqrt y}$. ¦ **Where it stops:** if several $x$ give the same $y$, **add** their contributions. For $Y=X^2$: $f_Y(y)=\frac{f_X(\sqrt y)+f_X(-\sqrt y)}{2\sqrt y}$.
}
{= (Box dan Muller) $X,Y$ Gauss baku dan bebas. Sebaran jari-jari $R$ dan sudut $\Theta$? ¦ (Box and Muller) $X,Y$ are independent standard Gaussians. The distribution of the radius $R$ and the angle $\Theta$?
. $f=\frac1{2\pi}e^{-r^2/2}$ dan luas petaknya $r\,dr\,d\theta$: $f_{R,\Theta}=\frac1{2\pi}\cdot re^{-r^2/2}$. Terpisah, jadi $R$ dan $\Theta$ bebas. $\Theta$ merata, dan $P(R>r)=e^{-r^2/2}$ (Rayleigh). ¦ $f=\frac1{2\pi}e^{-r^2/2}$ and a patch has area $r\,dr\,d\theta$: $f_{R,\Theta}=\frac1{2\pi}\cdot re^{-r^2/2}$. It factors, so $R$ and $\Theta$ are independent. $\Theta$ is uniform, and $P(R>r)=e^{-r^2/2}$ (Rayleigh).
. Dibaca terbalik itu sebuah resep: dari dua bilangan merata $U_1,U_2$, $\sqrt{-2\ln U_1}\,(\cos2\pi U_2,\sin2\pi U_2)$ adalah dua Gauss yang bebas ✓. ¦ Read backwards it is a recipe: from two uniform numbers $U_1,U_2$, $\sqrt{-2\ln U_1}\,(\cos2\pi U_2,\sin2\pi U_2)$ are two independent Gaussians ✓.
}
# Bayes dengan rapat ¦ Bayes with densities
= f_{X\mid Y}(x\mid y)=\frac{f_{Y\mid X}(y\mid x)\,f_X(x)}{\int f_{Y\mid X}(y\mid t)\,f_X(t)\,dt}
{= Lampu rusak menurut eksponensial, tapi lajunya nggak diketahui: merata di $[0,1]$ per tahun. Lampunya bertahan 2 tahun. Rapat lajunya sekarang? ¦ A lamp fails exponentially, but its rate is unknown: uniform on $[0,1]$ per year. It has survived 2 years. The density of the rate now?
. $f(\lambda\mid X>2)=\frac{e^{-2\lambda}}{\int_0^1e^{-2t}dt}=\frac{2e^{-2\lambda}}{1-e^{-2}}$. Laju besar jadi kurang dipercaya. ¦ $f(\lambda\mid X>2)=\frac{e^{-2\lambda}}{\int_0^1e^{-2t}dt}=\frac{2e^{-2\lambda}}{1-e^{-2}}$. Large rates have lost credit.
. Rata-ratanya turun dari 0.5 ke $\frac12-\frac{e^{-2}}{1-e^{-2}}=0.343$ ✓. ¦ Its mean falls from 0.5 to $\frac12-\frac{e^{-2}}{1-e^{-2}}=0.343$ ✓.
}
# Tantangan ¦ Challenges
{ (Mi Buffon) Kawat **berbentuk apa pun** sepanjang $\ell$ dijatuhkan. Buktikan rata-rata banyaknya perpotongan dengan garis adalah $\frac{2\ell}{\pi d}$, tanpa integral. ¦ (Buffon's noodle) A wire of **any shape** and length $\ell$ is dropped. Prove that the mean number of crossings is $\frac{2\ell}{\pi d}$, without an integral.
. Potong jadi bagian kecil yang lurus. Harapan banyaknya potongan tiap bagian cuma bergantung pada panjangnya, dan harapan boleh dijumlahkan walau bagian-bagiannya terikat satu sama lain. Jadi $E=c\,\ell$ dengan $c$ yang sama untuk semua bentuk. ¦ Cut it into short straight pieces. The mean number of crossings of a piece depends only on its length, and means may be added even though the pieces are tied together. So $E=c\,\ell$, with the same $c$ for all shapes.
. Ambil lingkaran berdiameter $d$: ia **selalu** memotong tepat dua kali. $2=c\,\pi d$, jadi $c=\frac2{\pi d}$. $\blacksquare$ ¦ Take a circle of diameter $d$: it **always** crosses exactly twice. $2=c\,\pi d$, so $c=\frac2{\pi d}$. $\blacksquare$
}
{ (Olimpiade) Empat titik acak di sebuah cakram. Peluang mereka membentuk segiempat cembung? ¦ (Olympiad) Four random points in a disc. The probability that they form a convex quadrilateral?
. Sumber: [Putnam 2006 A6](https://people.eecs.berkeley.edu/~wkahan/MathH90/2006s.pdf), ditulis ulang. ¦ Source: [Putnam 2006 A6](https://people.eecs.berkeley.edu/~wkahan/MathH90/2006s.pdf), rewritten.
. Gagal kalau satu titik ada di dalam segitiga ketiga yang lain. Empat kejadian terpisah: $P(\text{gagal})=4\,\frac{E[\text{luas}]}\pi$ untuk cakram berjari-jari 1. ¦ It fails if one point lies inside the triangle of the other three. Four disjoint events: $P(\text{fail})=4\,\frac{E[\text{area}]}\pi$ for a disc of radius 1.
. Titik terjauh dari pusat berjarak $\rho$ dengan $E[\rho^2]=\frac34$ (yang terbesar dari tiga peubah merata). Perbesar sampai ia di tepi: $E[\text{luas}]=\frac34E_1$, dengan satu titik di tepi. ¦ The point farthest from the centre is at distance $\rho$ with $E[\rho^2]=\frac34$ (the largest of three uniforms). Scale until it is on the rim: $E[\text{area}]=\frac34E_1$, with one point on the rim.
. Koordinat kutub dari titik tepi itu: $0<r<2\sin\theta$. $E_1=\frac1{\pi^2}\iint\!\!\iint\tfrac12r_1^2r_2^2|\sin(\theta_1-\theta_2)|=\frac{32}{9\pi^2}\iint\sin^3\theta_1\sin^3\theta_2|\sin(\theta_1-\theta_2)|$. ¦ Polar coordinates from that rim point: $0<r<2\sin\theta$. $E_1=\frac1{\pi^2}\iint\!\!\iint\frac12r_1^2r_2^2|\sin(\theta_1-\theta_2)|=\frac{32}{9\pi^2}\iint\sin^3\theta_1\sin^3\theta_2|\sin(\theta_1-\theta_2)|$.
. Dua kali daerah $\theta_2<\theta_1$, dengan $S(\theta)=\int_0^\theta\sin^4$ : $2\int\left(\frac{\sin^8\theta}4-\sin^3\theta\cos\theta\,S\right)d\theta$. Per bagian, suku kedua memberi $+\frac14\int\sin^8$ lagi. Jumlahnya $\int_0^\pi\sin^8=\frac{35\pi}{128}$. ¦ Twice the region $\theta_2<\theta_1$, with $S(\theta)=\int_0^\theta\sin^4$ : $2\int\left(\frac{\sin^8\theta}4-\sin^3\theta\cos\theta\,S\right)d\theta$. By parts the second term gives another $+\frac14\int\sin^8$. In all $\int_0^\pi\sin^8=\frac{35\pi}{128}$.
. $E_1=\frac{35}{36\pi}$, $E[\text{luas}]=\frac{35}{48\pi}$, dan jawabannya $1-\frac{35}{12\pi^2}=0.7045$. $\blacksquare$ ¦ $E_1=\frac{35}{36\pi}$, $E[\text{area}]=\frac{35}{48\pi}$, and the answer is $1-\frac{35}{12\pi^2}=0.7045$. $\blacksquare$
}
{ (Yang ke-$k$) $n$ bilangan merata di $[0,1]$, diurutkan. Buktikan yang ke-$k$ punya rapat $\frac{n!}{(k-1)!(n-k)!}x^{k-1}(1-x)^{n-k}$ dan rata-rata $\frac k{n+1}$. ¦ (The $k$-th) $n$ uniform numbers on $[0,1]$, sorted. Prove that the $k$-th has density $\frac{n!}{(k-1)!(n-k)!}x^{k-1}(1-x)^{n-k}$ and mean $\frac k{n+1}$.
. Supaya ia di $(x,x+dx)$: $k-1$ di bawah, satu di situ, $n-k$ di atas. Banyaknya cara membagi adalah multinomial $\frac{n!}{(k-1)!\,1!\,(n-k)!}$. ¦ For it to lie in $(x,x+dx)$: $k-1$ below, one there, $n-k$ above. The number of ways to divide is the multinomial $\frac{n!}{(k-1)!\,1!\,(n-k)!}$.
. Rata-rata tanpa integral: tambah satu titik lagi, lalu gulung ruas itu jadi lingkaran. $n+1$ titik membaginya jadi $n+1$ busur yang simetris, masing-masing rata-rata $\frac1{n+1}$. Yang ke-$k$ ada sesudah $k$ busur. $\blacksquare$ ¦ The mean without an integral: add one more point and roll the segment into a circle. The $n+1$ points cut it into $n+1$ arcs that are alike, averaging $\frac1{n+1}$ each. The $k$-th comes after $k$ arcs. $\blacksquare$
}
? $X,Y$ merata di $[0,1]$ dan bebas. $P(XY<\frac14)$? ¦ $X,Y$ are uniform on $[0,1]$ and independent. $P(XY<\frac14)$?
+ 0.597
- 0.25
- 0.5
- 0.347
^ $\frac14+\int_{1/4}^1\frac{dx}{4x}=\frac14(1+\ln4)$.
? $f(x,y)=c$ di segitiga $0<y<x<1$. Apakah $X$ dan $Y$ bebas? ¦ $f(x,y)=c$ on the triangle $0<y<x<1$. Are $X$ and $Y$ independent?
+ Nggak: $x$ membatasi nilai $y$ ¦ No: $x$ limits the values of $y$
- Ya, karena rapatnya konstan ¦ Yes, since the density is constant
- Ya, kalau $c=2$ ¦ Yes, if $c=2$
- Nggak bisa ditentukan ¦ It cannot be decided
^ Daerahnya harus berbentuk persegi panjang. ¦ The region would have to be a rectangle.
? $X$ merata di $(0,1)$, $Y=X^2$. $f_Y(\frac14)$? ¦ $X$ is uniform on $(0,1)$, $Y=X^2$. $f_Y(\frac14)$?
+ 1
- 2
- $\frac14$
- $\frac12$
^ $\frac1{2\sqrt y}$ di $y=\frac14$. ¦ $\frac1{2\sqrt y}$ at $y=\frac14$.
? Jarum 3 cm, garis berjarak 4 cm. Peluang memotong? ¦ A 3 cm needle, lines 4 cm apart. The probability of crossing?
+ 0.477
- 0.75
- 0.637
- 0.375
^ $\frac{6}{4\pi}$.
? $X,Y$ Gauss baku, bebas. $P(X^2+Y^2>4)$? ¦ $X,Y$ are independent standard Gaussians. $P(X^2+Y^2>4)$?
+ 0.135
- 0.0455
- 0.0021
- 0.5
^ $e^{-4/2}$.
? Rata-rata yang terbesar dari 4 bilangan merata di $[0,1]$? ¦ The mean of the largest of 4 uniform numbers on $[0,1]$?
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
