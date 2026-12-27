// Complex variables 6–10: Laurent series, residues, Jordan's lemma, conformal maps, the argument principle. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const RESIDUES = [
lesson('vk-deret', 'vk-residu', 'Deret Taylor dan Laurent ¦ Taylor and Laurent series', 'Deret berhenti konvergen persis di titik rusak terdekat, walau titik itu nggak kelihatan dari garis real. ¦ A series stops converging exactly at the nearest bad point, even when that point cannot be seen from the real line.', String.raw`
. $\frac1{1+x^2}$ mulus di seluruh garis real, tapi deretnya $1-x^2+x^4-\dots$ meledak begitu $|x|>1$. Dari garis real itu misteri. Dari bidang kompleks jelas: ada kutub di $\pm i$, berjarak 1. ¦ $\frac1{1+x^2}$ is smooth on the whole real line, yet its series $1-x^2+x^4-\dots$ blows up as soon as $|x|>1$. Seen from the real line that is a mystery. From the complex plane it is clear: there are poles at $\pm i$, at distance 1.
& vk-deret Jumlah $N$ suku pertama deret $\frac1{1+x^2}$. Suku tambahan menolong di dalam $|x|<1$ dan merusak di luar. ¦ The first $N$ terms of the series of $\frac1{1+x^2}$. More terms help inside $|x|<1$ and hurt outside.
# Deret Taylor ¦ Taylor series
{! $f$ analitik di cakram $|z-a|<R$. Maka $f(z)=\sum_{n\ge0}\frac{f^{(n)}(a)}{n!}(z-a)^n$ di seluruh cakram itu. ¦ $f$ is analytic on the disc $|z-a|<R$. Then $f(z)=\sum_{n\ge0}\frac{f^{(n)}(a)}{n!}(z-a)^n$ on that whole disc.
. **Asumsi:** analitik di seluruh cakram. Jadi jari-jari konvergensinya paling sedikit jarak ke titik rusak terdekat. ¦ **Assumption:** analytic on the whole disc. So the radius of convergence is at least the distance to the nearest bad point.
. Ambil $|z-a|<\rho<R$ dan $C:|w-a|=\rho$. Tulis inti Cauchy sebagai deret geometri dengan rasio $q=\frac{z-a}{w-a}$, $|q|<1$: $\frac1{w-z}=\frac1{w-a}\sum_nq^n$ ✓. ¦ Take $|z-a|<\rho<R$ and $C:|w-a|=\rho$. Write Cauchy's kernel as a geometric series with ratio $q=\frac{z-a}{w-a}$, $|q|<1$: $\frac1{w-z}=\frac1{w-a}\sum_nq^n$ ✓.
. Kalikan $\frac{f(w)}{2\pi i}$ dan integralkan. Sisa setelah $N$ suku paling banyak $\frac{M|q|^N}{1-|q|}\to0$, jadi suku-sukunya boleh diintegralkan satu per satu ✓. Tiap suku adalah rumus turunan Cauchy. $\blacksquare$ ¦ Multiply by $\frac{f(w)}{2\pi i}$ and integrate. The rest after $N$ terms is at most $\frac{M|q|^N}{1-|q|}\to0$, so the terms may be integrated one by one ✓. Each term is Cauchy's formula for a derivative. $\blacksquare$
. Kalau deretnya konvergen di cakram yang lebih besar, jumlahnya analitik di sana, jadi titik rusak itu sebenarnya nggak ada. Jari-jarinya karena itu **persis** jarak ke titik rusak terdekat. ¦ If the series converged on a larger disc, its sum would be analytic there, and the bad point would not exist. So the radius is **exactly** the distance to the nearest bad point.
}
# Deret Laurent ¦ Laurent series
{! $f$ analitik di cincin $r<|z-a|<R$. Maka $f(z)=\sum_{n=-\infty}^\infty c_n(z-a)^n$ dengan $c_n=\frac1{2\pi i}\oint\frac{f(w)}{(w-a)^{n+1}}dw$, dan koefisiennya cuma satu kemungkinan. ¦ $f$ is analytic on the ring $r<|z-a|<R$. Then $f(z)=\sum_{n=-\infty}^\infty c_n(z-a)^n$ with $c_n=\frac1{2\pi i}\oint\frac{f(w)}{(w-a)^{n+1}}dw$, and no other coefficients are possible.
. **Asumsi:** cuma cincinnya. Di dalam $|z-a|\le r$ apa saja boleh terjadi. ¦ **Assumption:** only the ring. Inside $|z-a|\le r$ anything may happen.
. Deformasi memberi $f(z)=\frac1{2\pi i}\left(\oint_{\text{luar}}-\oint_{\text{dalam}}\right)\frac{f(w)}{w-z}dw$. Lingkaran luar memberi pangkat $\ge0$ seperti tadi ✓. ¦ Deformation gives $f(z)=\frac1{2\pi i}\left(\oint_{\text{outer}}-\oint_{\text{inner}}\right)\frac{f(w)}{w-z}dw$. The outer circle gives the powers $\ge0$ as before ✓.
. Di lingkaran dalam $|w-a|<|z-a|$, jadi $-\frac1{w-z}=\frac1{z-a}\sum_{m\ge0}\left(\frac{w-a}{z-a}\right)^m$: pangkat negatif ✓. ¦ On the inner circle $|w-a|<|z-a|$, so $-\frac1{w-z}=\frac1{z-a}\sum_{m\ge0}\left(\frac{w-a}{z-a}\right)^m$: the negative powers ✓.
. Tunggal: kalikan deret mana pun dengan $(z-a)^{-m-1}$ dan integralkan keliling. Cuma satu suku yang bertahan, dan ia memberi $2\pi ic_m$ ✓. $\blacksquare$ ¦ Unique: multiply any such series by $(z-a)^{-m-1}$ and integrate round. Only one term survives, and it gives $2\pi ic_m$ ✓. $\blacksquare$
. **Batas berlakunya:** tunggal **di cincin itu**. Cincin lain memberi deret lain untuk fungsi yang sama. ¦ **Where it stops:** unique **on that ring**. Another ring gives another series for the same function.
}
{= Uraikan $f=\frac1{(z-1)(z-2)}=\frac1{z-2}-\frac1{z-1}$ di ketiga daerahnya. ¦ Expand $f=\frac1{(z-1)(z-2)}=\frac1{z-2}-\frac1{z-1}$ on its three regions.
. $|z|<1$: $\sum_{n\ge0}\left(1-\frac1{2^{n+1}}\right)z^n$. ¦ For $|z|<1$: $\sum_{n\ge0}\left(1-\frac1{2^{n+1}}\right)z^n$.
. $1<|z|<2$: $-\sum_{n\ge0}\frac{z^n}{2^{n+1}}-\sum_{n\ge1}z^{-n}$. ¦ For $1<|z|<2$: $-\sum_{n\ge0}\frac{z^n}{2^{n+1}}-\sum_{n\ge1}z^{-n}$.
. $|z|>2$: $\sum_{n\ge1}\left(2^{n-1}-1\right)z^{-n}$. ¦ For $|z|>2$: $\sum_{n\ge1}\left(2^{n-1}-1\right)z^{-n}$.
. Tiga deret, satu fungsi. Di [transformasi Z](#/signals/lessons/transformasi-z) ketiganya adalah tiga **sinyal** berbeda: antikausal, dua sisi, dan kausal. Itu alasan daerah konvergensi harus selalu disebut. ¦ Three series, one function. In the [Z-transform](#/signals/lessons/transformasi-z) they are three different **signals**: anticausal, two-sided and causal. That is why the region of convergence must always be stated.
}
# Jenis titik rusak ¦ Kinds of bad points
| Bagian negatif di sekitar $a$ ¦ Negative part around $a$ | Nama ¦ Name | Perilaku ¦ Behaviour
| Kosong ¦ Empty | Bisa dihapus ¦ Removable | $f$ terbatas ¦ $f$ is bounded
| Sampai $(z-a)^{-m}$ ¦ Down to $(z-a)^{-m}$ | Kutub orde $m$ ¦ A pole of order $m$ | $\lvert f\rvert\to\infty$
| Nggak pernah berhenti ¦ Never ends | Esensial ¦ Essential | Mendekati nilai apa saja ¦ Comes near any value
{! (Riemann) Kalau $f$ analitik dan terbatas di $0<|z-a|<R$, maka $a$ bisa dihapus: ada satu nilai $f(a)$ yang membuatnya analitik. ¦ (Riemann) If $f$ is analytic and bounded on $0<|z-a|<R$, then $a$ is removable: one value $f(a)$ makes it analytic.
. **Asumsi:** $|f|\le M$ di sekitar $a$. ¦ **Assumption:** $|f|\le M$ near $a$.
. Untuk $n\ge1$, ML di lingkaran berjari-jari $\rho$: $|c_{-n}|\le M\rho^n$. $\rho$ boleh sekecil apa pun, jadi $c_{-n}=0$ ✓. Yang tersisa deret Taylor. $\blacksquare$ ¦ For $n\ge1$, ML on a circle of radius $\rho$: $|c_{-n}|\le M\rho^n$. Since $\rho$ may be as small as we like, $c_{-n}=0$ ✓. What remains is a Taylor series. $\blacksquare$
}
{= Jenis titik rusak di 0 untuk $\frac{1-\cos z}{z^2}$, $\frac{e^z}{z^3}$, dan $e^{1/z}$, dengan koefisien $c_{-1}$-nya? ¦ The kind of bad point at 0 for $\frac{1-\cos z}{z^2}$, $\frac{e^z}{z^3}$ and $e^{1/z}$, with the coefficient $c_{-1}$?
. $\frac12-\frac{z^2}{24}+\dots$: bisa dihapus, $c_{-1}=0$. ¦ $\frac12-\frac{z^2}{24}+\dots$: removable, $c_{-1}=0$.
. $z^{-3}+z^{-2}+\frac12z^{-1}+\dots$: kutub orde 3, $c_{-1}=\frac12$. ¦ $z^{-3}+z^{-2}+\frac12z^{-1}+\dots$: a pole of order 3, $c_{-1}=\frac12$.
. $1+z^{-1}+\frac1{2!}z^{-2}+\dots$: esensial, $c_{-1}=1$. ¦ $1+z^{-1}+\frac1{2!}z^{-2}+\dots$: essential, $c_{-1}=1$.
}
# Tantangan ¦ Challenges
{ (Fibonacci) $F(z)=\sum F_nz^n=\frac z{1-z-z^2}$. Cari jari-jari konvergensinya, dan pakai untuk menjelaskan kenapa $\frac{F_{n+1}}{F_n}\to1.618$. ¦ (Fibonacci) $F(z)=\sum F_nz^n=\frac z{1-z-z^2}$. Find its radius of convergence, and use it to explain why $\frac{F_{n+1}}{F_n}\to1.618$.
. Akar $1-z-z^2$: $\frac{-1\pm\sqrt5}2$, yaitu $0.618$ dan $-1.618$. Jadi $R=0.618=\frac1\varphi$ ✓. ¦ The roots of $1-z-z^2$: $\frac{-1\pm\sqrt5}2$, that is $0.618$ and $-1.618$. So $R=0.618=\frac1\varphi$ ✓.
. Pecahan parsial: kutub terdekat memberi $\varphi^n/\sqrt5$, yang lain $(-0.618)^n/\sqrt5$ dan mati. Umumnya, titik rusak terdekat menentukan pertumbuhan koefisien, sama seperti kutub menentukan peluruhan sinyal. $\blacksquare$ ¦ Partial fractions: the nearest pole gives $\varphi^n/\sqrt5$, the other $(-0.618)^n/\sqrt5$, which dies out. In general the nearest bad point sets the growth of the coefficients, just as poles set the decay of a signal. $\blacksquare$
}
{ (Bernoulli) Berapa jari-jari konvergensi $\frac z{e^z-1}$ di 0, dan kenapa selain $-\frac z2$ nggak ada pangkat ganjil? ¦ (Bernoulli) What is the radius of convergence of $\frac z{e^z-1}$ at 0, and why are there no odd powers except $-\frac z2$?
. $e^z=1$ di $z=2\pi ik$. Di 0 titiknya bisa dihapus (nilainya 1). Yang terdekat $\pm2\pi i$: $R=2\pi$. ¦ $e^z=1$ at $z=2\pi ik$. At 0 the point is removable (the value is 1). The nearest are $\pm2\pi i$: $R=2\pi$.
. $\frac z{e^z-1}+\frac z2=\frac z2\cdot\frac{e^z+1}{e^z-1}=\frac z2\coth\frac z2$, genap. $\blacksquare$ ¦ $\frac z{e^z-1}+\frac z2=\frac z2\cdot\frac{e^z+1}{e^z-1}=\frac z2\coth\frac z2$, which is even. $\blacksquare$
}
{ (Casorati-Weierstrass) Di sekitar titik esensial $a$, buktikan $f$ mendekati **setiap** bilangan $w$ sedekat apa pun. ¦ (Casorati-Weierstrass) Near an essential point $a$, prove that $f$ comes as close as you like to **every** number $w$.
. Andaikan $|f-w|\ge\delta$ di $0<|z-a|<R$. Maka $g=\frac1{f-w}$ terbatas, jadi menurut Riemann bisa dilanjutkan ke $a$ ✓. ¦ Suppose $|f-w|\ge\delta$ on $0<|z-a|<R$. Then $g=\frac1{f-w}$ is bounded, so by Riemann it extends to $a$ ✓.
. $f=w+\frac1g$. Kalau $g(a)\ne0$, $f$ terbatas. Kalau $g(a)=0$ dengan orde $m$, $f$ punya kutub orde $m$. Dua-duanya bukan esensial. $\blacksquare$ ¦ $f=w+\frac1g$. If $g(a)\ne0$, $f$ is bounded. If $g(a)=0$ of order $m$, $f$ has a pole of order $m$. Neither is essential. $\blacksquare$
}
? Jari-jari konvergensi deret Taylor $\frac1{z^2-6z+25}$ di $z=0$? ¦ The radius of convergence of the Taylor series of $\frac1{z^2-6z+25}$ at $z=0$?
+ 5
- 3
- 4
- 25
^ Kutubnya $3\pm4i$. ¦ The poles are $3\pm4i$.
? $\tan z$ di $z=0$: jari-jarinya? ¦ $\tan z$ at $z=0$: the radius?
+ $\frac\pi2$
- $\pi$
- 1
- Tak hingga ¦ Infinite
^ $\cos z=0$ pertama di $\pm\frac\pi2$. ¦ $\cos z=0$ first at $\pm\frac\pi2$.
? Titik 0 dari $\frac{\sin z}{z^4}$? ¦ The point 0 of $\frac{\sin z}{z^4}$?
+ Kutub orde 3 ¦ A pole of order 3
- Kutub orde 4 ¦ A pole of order 4
- Bisa dihapus ¦ Removable
- Esensial ¦ Essential
^ $z^{-3}-\frac16z^{-1}+\dots$
? Koefisien $z^{-1}$ dari $z^2e^{1/z}$? ¦ The coefficient of $z^{-1}$ in $z^2e^{1/z}$?
+ $\frac16$
- $\frac12$
- 1
- 0
^ $\frac{z^2}{3!z^3}$.
? $\frac1{z-3}$ untuk $|z|>3$? ¦ $\frac1{z-3}$ for $|z|>3$?
+ $\sum_{n\ge1}3^{n-1}z^{-n}$
- $-\sum_{n\ge0}\frac{z^n}{3^{n+1}}$
- $\sum_{n\ge0}3^nz^n$
- $\sum_{n\ge1}3^nz^{-n}$
^ $\frac1z\cdot\frac1{1-3/z}$.
? $f$ terbatas di $0<|z|<1$ dan analitik di sana. Yang pasti benar? ¦ $f$ is bounded and analytic on $0<|z|<1$. What must be true?
+ $\lim_{z\to0}f(z)$ ada ¦ $\lim_{z\to0}f(z)$ exists
- $f$ konstan ¦ $f$ is constant
- $f$ punya kutub di 0 ¦ $f$ has a pole at 0
- $f(0)=0$
^ Teorema Riemann. ¦ Riemann's theorem.
`),
lesson('vk-residu', 'vk-residu', 'Teorema residu ¦ The residue theorem', 'Integral keliling adalah jumlah satu koefisien dari tiap titik rusak. Integral real yang sulit jadi soal aljabar. ¦ An integral round a loop is the sum of one coefficient from each bad point. Hard real integrals turn into algebra.', String.raw`
. Dari deret Laurent, cuma suku $\frac{c_{-1}}{z-a}$ yang bertahan setelah satu putaran. Koefisien itu disebut **residu**, $\operatorname{Res}_af$. ¦ Of a Laurent series only the term $\frac{c_{-1}}{z-a}$ survives one turn. That coefficient is called the **residue**, $\operatorname{Res}_af$.
# Teorema dan cara menghitungnya ¦ The theorem and how to compute with it
{! $f$ analitik di $C$ dan di dalamnya, kecuali di titik $a_1,\dots,a_k$ di dalam. Maka $\oint_Cf\,dz=2\pi i\sum_j\operatorname{Res}_{a_j}f$. ¦ $f$ is analytic on $C$ and inside it, except at points $a_1,\dots,a_k$ inside. Then $\oint_Cf\,dz=2\pi i\sum_j\operatorname{Res}_{a_j}f$.
. **Asumsi:** titik rusaknya berhingga banyaknya, terisolasi, dan nggak ada yang di $C$. Akar dan logaritma nggak masuk hitungan: potongannya bukan titik terisolasi. ¦ **Assumption:** the bad points are finitely many, isolated, and none is on $C$. Roots and logarithms do not qualify: their cuts are not isolated points.
. Deformasi mengecilkan $C$ jadi lingkaran kecil di sekitar tiap $a_j$ ✓. Di tiap lingkaran masukkan deret Laurent dan integralkan suku demi suku: $\oint c_n(z-a_j)^n=0$ kecuali $n=-1$, yang memberi $2\pi ic_{-1}$ ✓. $\blacksquare$ ¦ Deformation shrinks $C$ to small circles around each $a_j$ ✓. On each one put in the Laurent series and integrate term by term: $\oint c_n(z-a_j)^n=0$ except for $n=-1$, which gives $2\pi ic_{-1}$ ✓. $\blacksquare$
}
{! Kutub sederhana dari $f=\frac pq$ dengan $q(a)=0$, $q'(a)\ne0$: $\operatorname{Res}_af=\frac{p(a)}{q'(a)}$. Kutub orde $m$: $\operatorname{Res}_af=\frac1{(m-1)!}\lim_{z\to a}\frac{d^{m-1}}{dz^{m-1}}\left[(z-a)^mf(z)\right]$. ¦ A simple pole of $f=\frac pq$ with $q(a)=0$, $q'(a)\ne0$: $\operatorname{Res}_af=\frac{p(a)}{q'(a)}$. A pole of order $m$: $\operatorname{Res}_af=\frac1{(m-1)!}\lim_{z\to a}\frac{d^{m-1}}{dz^{m-1}}\left[(z-a)^mf(z)\right]$.
. **Asumsi:** $p,q$ analitik di sekitar $a$, dan ordenya memang paling banyak $m$. ¦ **Assumption:** $p,q$ are analytic near $a$, and the order really is at most $m$.
. $(z-a)^mf=c_{-m}+c_{-m+1}(z-a)+\dots+c_{-1}(z-a)^{m-1}+\dots$. Turunkan $m-1$ kali dan ambil $z\to a$: tersisa $(m-1)!\,c_{-1}$ ✓. ¦ $(z-a)^mf=c_{-m}+c_{-m+1}(z-a)+\dots+c_{-1}(z-a)^{m-1}+\dots$. Differentiate $m-1$ times and let $z\to a$: what is left is $(m-1)!\,c_{-1}$ ✓.
. Untuk $m=1$: $(z-a)\frac{p}{q}=\frac{p(z)}{(q(z)-q(a))/(z-a)}\to\frac{p(a)}{q'(a)}$ ✓. $\blacksquare$ ¦ For $m=1$: $(z-a)\frac{p}{q}=\frac{p(z)}{(q(z)-q(a))/(z-a)}\to\frac{p(a)}{q'(a)}$ ✓. $\blacksquare$
. Ini persis metode tutup dan pecahan parsial yang kamu pakai untuk Laplace balik. ¦ This is exactly the cover-up method and the partial fractions that you use for inverse Laplace transforms.
}
# Integral real lewat kontur ¦ Real integrals through contours
{= Untuk $a>|b|$, buktikan $\int_0^{2\pi}\frac{d\theta}{a+b\cos\theta}=\frac{2\pi}{\sqrt{a^2-b^2}}$. ¦ For $a>|b|$, show that $\int_0^{2\pi}\frac{d\theta}{a+b\cos\theta}=\frac{2\pi}{\sqrt{a^2-b^2}}$.
. $z=e^{i\theta}$: $\cos\theta=\frac12\left(z+\frac1z\right)$, $d\theta=\frac{dz}{iz}$. Integralnya jadi $\frac2i\oint\frac{dz}{bz^2+2az+b}$. ¦ $z=e^{i\theta}$: $\cos\theta=\frac12\left(z+\frac1z\right)$, $d\theta=\frac{dz}{iz}$. The integral becomes $\frac2i\oint\frac{dz}{bz^2+2az+b}$.
. Hasil kali kedua akarnya 1, jadi tepat satu di dalam: $z_1=\frac{-a+\sqrt{a^2-b^2}}b$. Residunya $\frac1{2bz_1+2a}=\frac1{2\sqrt{a^2-b^2}}$. ¦ The product of the two roots is 1, so exactly one is inside: $z_1=\frac{-a+\sqrt{a^2-b^2}}b$. Its residue is $\frac1{2bz_1+2a}=\frac1{2\sqrt{a^2-b^2}}$.
. $\frac2i\cdot2\pi i\cdot\frac1{2\sqrt{a^2-b^2}}=\frac{2\pi}{\sqrt{a^2-b^2}}$ ✓. Cek $b=0$: $\frac{2\pi}a$ ✓. ¦ $\frac2i\cdot2\pi i\cdot\frac1{2\sqrt{a^2-b^2}}=\frac{2\pi}{\sqrt{a^2-b^2}}$ ✓. Check $b=0$: $\frac{2\pi}a$ ✓.
}
. **Resep untuk $\int_{-\infty}^\infty$.** Tutup garis real dengan setengah lingkaran besar di atas. Kalau derajat penyebut paling sedikit 2 lebih besar dari pembilang, busurnya menyumbang paling banyak $\pi R\cdot\frac{\text{konstanta}}{R^2}\to0$. Sisanya jumlah residu di setengah bidang atas. ¦ **The recipe for $\int_{-\infty}^\infty$.** Close the real line with a large half circle above. If the denominator's degree is at least 2 more than the numerator's, the arc contributes at most $\pi R\cdot\frac{\text{const}}{R^2}\to0$. What remains is the sum of the residues in the upper half plane.
{= Hitung $\int_{-\infty}^\infty\frac{dx}{1+x^4}$. ¦ Compute $\int_{-\infty}^\infty\frac{dx}{1+x^4}$.
. Kutub di atas: $a=e^{i\pi/4}$ dan $a=e^{3i\pi/4}$. Residu $\frac1{4a^3}=\frac a{4a^4}=-\frac a4$. ¦ The poles above: $a=e^{i\pi/4}$ and $a=e^{3i\pi/4}$. The residue is $\frac1{4a^3}=\frac a{4a^4}=-\frac a4$.
. Jumlahnya $-\frac14\cdot i\sqrt2$, jadi $2\pi i\cdot\left(-\frac{i\sqrt2}4\right)=\frac\pi{\sqrt2}=2.221$. ¦ Their sum is $-\frac14\cdot i\sqrt2$, so $2\pi i\cdot\left(-\frac{i\sqrt2}4\right)=\frac\pi{\sqrt2}=2.221$.
}
& vk-busur Untuk $\frac1{1+z^2}$: integral di garis $[-R,R]$, di busurnya, dan batas ML untuk busur itu. Jumlah dua yang pertama selalu $\pi$ begitu $R>1$. ¦ For $\frac1{1+z^2}$: the integral along $[-R,R]$, along the arc, and the ML bound for the arc. The first two always add up to $\pi$ once $R>1$.
# Residu di tak hingga ¦ The residue at infinity
{! Untuk fungsi rasional $f$ dengan $f\approx\frac{k}{z}$ untuk $|z|$ besar, jumlah semua residunya $k$. ¦ For a rational function $f$ with $f\approx\frac{k}{z}$ for large $|z|$, the sum of all residues is $k$.
. **Asumsi:** derajat penyebut paling sedikit satu lebih besar dari pembilang. $k=0$ kalau bedanya dua atau lebih. ¦ **Assumption:** the denominator's degree is at least one more than the numerator's. $k=0$ if it is two or more.
. Ambil lingkaran $|z|=R$ yang memuat semua kutub. $f=\frac kz+O\left(\frac1{R^2}\right)$, jadi $\oint f\,dz=2\pi ik+O\left(\frac1R\right)$ ✓. Ruas kiri nggak bergantung pada $R$, jadi persis $2\pi ik$, dan teorema residu selesai ✓. $\blacksquare$ ¦ Take a circle $|z|=R$ that contains all poles. $f=\frac kz+O\left(\frac1{R^2}\right)$, so $\oint f\,dz=2\pi ik+O\left(\frac1R\right)$ ✓. The left side does not depend on $R$, so it is exactly $2\pi ik$, and the residue theorem finishes it ✓. $\blacksquare$
. Pemakaiannya: residu terakhir pecahan parsial gratis. Di Laplace, $k=\lim_{s\to\infty}sF(s)=f(0^+)$: teorema nilai awal. ¦ Its use: the last residue of a partial-fraction expansion is free. For Laplace transforms $k=\lim_{s\to\infty}sF(s)=f(0^+)$: the initial value theorem.
}
# Tantangan ¦ Challenges
{ (Irisan) Buktikan $\int_0^\infty\frac{dx}{1+x^n}=\frac{\pi/n}{\sin(\pi/n)}$ untuk $n\ge2$. ¦ (A wedge) Prove $\int_0^\infty\frac{dx}{1+x^n}=\frac{\pi/n}{\sin(\pi/n)}$ for $n\ge2$.
. Pakai irisan bersudut $\frac{2\pi}n$. Di sinar kedua $z=xe^{2\pi i/n}$, $z^n=x^n$, jadi sumbangannya $-e^{2\pi i/n}I$. Busurnya hilang karena $n\ge2$ ✓. ¦ Use a wedge of angle $\frac{2\pi}n$. On the second ray $z=xe^{2\pi i/n}$ and $z^n=x^n$, so it contributes $-e^{2\pi i/n}I$. The arc vanishes because $n\ge2$ ✓.
. Satu kutub di dalam, $a=e^{i\pi/n}$, residu $-\frac an$. $\left(1-e^{2\pi i/n}\right)I=-\frac{2\pi i}ne^{i\pi/n}$. Bagi dengan $-e^{i\pi/n}$: $2i\sin\frac\pi n\,I=\frac{2\pi i}n$. $\blacksquare$ ¦ One pole inside, $a=e^{i\pi/n}$, with residue $-\frac an$. $\left(1-e^{2\pi i/n}\right)I=-\frac{2\pi i}ne^{i\pi/n}$. Divide by $-e^{i\pi/n}$: $2i\sin\frac\pi n\,I=\frac{2\pi i}n$. $\blacksquare$
}
{ (Basel) Pakai $f=\frac{\pi\cot\pi z}{z^2}$ di persegi besar untuk membuktikan $\sum\frac1{n^2}=\frac{\pi^2}6$. ¦ (Basel) Use $f=\frac{\pi\cot\pi z}{z^2}$ on a large square to prove $\sum\frac1{n^2}=\frac{\pi^2}6$.
. $\pi\cot\pi z$ punya residu 1 di tiap bilangan bulat, jadi $f$ punya residu $\frac1{n^2}$ di $n\ne0$. Di 0: $\pi\cot\pi z=\frac1z-\frac{\pi^2z}3-\dots$, jadi residunya $-\frac{\pi^2}3$ ✓. ¦ $\pi\cot\pi z$ has residue 1 at every whole number, so $f$ has residue $\frac1{n^2}$ at $n\ne0$. At 0: $\pi\cot\pi z=\frac1z-\frac{\pi^2z}3-\dots$, so the residue is $-\frac{\pi^2}3$ ✓.
. Di persegi dengan sudut $\left(N+\frac12\right)(\pm1\pm i)$, $|\cot\pi z|\le2$, jadi integralnya $O\left(\frac1N\right)\to0$ ✓. Maka $2\sum_{n\ge1}\frac1{n^2}-\frac{\pi^2}3=0$. $\blacksquare$ ¦ On the square with corners $\left(N+\frac12\right)(\pm1\pm i)$, $|\cot\pi z|\le2$, so the integral is $O\left(\frac1N\right)\to0$ ✓. Hence $2\sum_{n\ge1}\frac1{n^2}-\frac{\pi^2}3=0$. $\blacksquare$
}
{ (Pangkat genap kosinus) Hitung $\frac1{2\pi}\int_0^{2\pi}\cos^{2n}\theta\,d\theta$, dan dari situ nilai efektif (RMS) $\cos^2\theta$. ¦ (Even powers of cosine) Compute $\frac1{2\pi}\int_0^{2\pi}\cos^{2n}\theta\,d\theta$, and from it the RMS value of $\cos^2\theta$.
. $\frac1{2\pi i}\oint\frac1{4^n}\left(z+\frac1z\right)^{2n}\frac{dz}z$ mengambil suku konstan: $\frac1{4^n}\binom{2n}n$. ¦ $\frac1{2\pi i}\oint\frac1{4^n}\left(z+\frac1z\right)^{2n}\frac{dz}z$ picks the constant term: $\frac1{4^n}\binom{2n}n$.
. RMS dari $\cos^2$: $\sqrt{\text{rata-rata}\cos^4}=\sqrt{\frac6{16}}=0.612$. $\blacksquare$ ¦ The RMS of $\cos^2$: $\sqrt{\text{mean of}\cos^4}=\sqrt{\frac6{16}}=0.612$. $\blacksquare$
}
? $\operatorname{Res}_{z=0}\frac{\cos z}{z^3}$?
+ $-\frac12$
- 0
- 1
- $\frac12$
^ $z^{-3}-\frac12z^{-1}+\dots$
? $\oint_{|z|=2}\frac{dz}{z^2+1}$?
+ 0
- $\pi$
- $2\pi i$
- $\pi i$
^ Residunya $\frac1{2i}$ dan $-\frac1{2i}$. ¦ The residues are $\frac1{2i}$ and $-\frac1{2i}$.
? $\operatorname{Res}_{z=\pi}\frac z{\sin z}$?
+ $-\pi$
- $\pi$
- 1
- 0
^ $\frac{\pi}{\cos\pi}$.
? $\int_0^{2\pi}\frac{d\theta}{5+4\cos\theta}$?
+ $\frac{2\pi}3$
- $\frac{2\pi}5$
- $\frac\pi3$
- $\frac{2\pi}9$
^ $\sqrt{25-16}=3$.
? $F(s)=\frac{3s+1}{(s+1)(s+2)(s+5)}$. Jumlah ketiga residunya? ¦ $F(s)=\frac{3s+1}{(s+1)(s+2)(s+5)}$. The sum of its three residues?
+ 0
- 3
- 1
- $\frac1{10}$
^ $F\approx\frac3{s^2}$, jadi $f(0^+)=0$. ¦ $F\approx\frac3{s^2}$, so $f(0^+)=0$.
? Kenapa busur atas nggak boleh dibuang untuk $\int\frac{x\,dx}{x^2+1}$? ¦ Why may the upper arc not be dropped for $\int\frac{x\,dx}{x^2+1}$?
+ Di busur $zf\to1$, jadi sumbangannya $\pi i$, bukan nol ¦ On the arc $zf\to1$, so it contributes $\pi i$, not zero
- Karena ada kutub di busurnya ¦ Because there is a pole on the arc
- Karena fungsinya ganjil ¦ Because the function is odd
- Karena residunya nol ¦ Because the residue is zero
^ Derajatnya cuma beda satu. ¦ The degrees differ by only one.
`),
lesson('vk-jordan', 'vk-residu', 'Integral Fourier dan lemma Jordan ¦ Fourier integrals and Jordan\'s lemma', 'Kapan busur besar boleh dibuang, ke arah mana menutupnya, dan apa hubungannya dengan kausal. ¦ When the large arc may be dropped, which way to close it, and what that has to do with causality.', String.raw`
. Transformasi Fourier penuh dengan $\int f(x)e^{i\omega x}dx$. Fungsi $f$ sering cuma turun seperti $\frac1x$, jadi taksiran ML gagal: $\pi R\cdot\frac1R$ nggak menuju nol. Eksponensialnya yang menolong. ¦ Fourier transforms are full of $\int f(x)e^{i\omega x}dx$. Often $f$ falls only like $\frac1x$, so the ML estimate fails: $\pi R\cdot\frac1R$ does not go to zero. The exponential comes to the rescue.
# Lemma Jordan ¦ Jordan's lemma
{! Misalkan $M_R$ nilai $|f|$ terbesar di setengah lingkaran atas $|z|=R$, dan $M_R\to0$. Untuk $\omega>0$: $\int_{\text{busur}}f(z)e^{i\omega z}dz\to0$. ¦ Let $M_R$ be the largest $|f|$ on the upper half circle $|z|=R$, and let $M_R\to0$. For $\omega>0$: $\int_{\text{arc}}f(z)e^{i\omega z}dz\to0$.
. **Asumsi:** $\omega>0$. Untuk $\omega<0$ eksponensialnya meledak di atas, jadi tutup di bawah. ¦ **Assumption:** $\omega>0$. For $\omega<0$ the exponential blows up above, so close below.
. Di busur $|e^{i\omega z}|=e^{-\omega R\sin\theta}$. Pada $\left[0,\frac\pi2\right]$ sinus cekung ke bawah, jadi berada di atas talinya: $\sin\theta\ge\frac{2\theta}\pi$ ✓. ¦ On the arc $|e^{i\omega z}|=e^{-\omega R\sin\theta}$. On $\left[0,\frac\pi2\right]$ the sine is concave, so it lies above its chord: $\sin\theta\ge\frac{2\theta}\pi$ ✓.
= \left|\int\right|\le2M_RR\int_0^{\pi/2}e^{-2\omega R\theta/\pi}d\theta\le2M_RR\cdot\frac\pi{2\omega R}=\frac{\pi M_R}\omega\to0
. Panjang busurnya $\pi R$, tapi yang benar-benar terasa cuma bagian sepanjang $\sim\frac1\omega$ di dekat sumbu real ✓. $\blacksquare$ ¦ The arc is $\pi R$ long, but only a stretch of about $\frac1\omega$ near the real axis really counts ✓. $\blacksquare$
}
{= Untuk $b,\omega>0$, hitung $\int_{-\infty}^\infty\frac{\cos\omega x}{x^2+b^2}dx$. ¦ For $b,\omega>0$, compute $\int_{-\infty}^\infty\frac{\cos\omega x}{x^2+b^2}dx$.
. Ini bagian real $\int\frac{e^{i\omega x}}{x^2+b^2}dx$. Kutub di atas $z=ib$, residu $\frac{e^{-\omega b}}{2ib}$. Jadi $\frac{\pi e^{-\omega b}}b$. ¦ It is the real part of $\int\frac{e^{i\omega x}}{x^2+b^2}dx$. The pole above is $z=ib$, with residue $\frac{e^{-\omega b}}{2ib}$. So $\frac{\pi e^{-\omega b}}b$.
. **Jebakan:** $\cos\omega z$ sendiri nggak boleh dipakai di kontur, karena tumbuh ke atas dan juga ke bawah. ¦ **A trap:** $\cos\omega z$ itself cannot go on the contour, because it grows upward as well as downward.
}
. Bacalah artinya: jarak kutub dari sumbu real, $b$, adalah laju peluruhan transformasinya. Letak titik rusak di satu domain menentukan ekor di domain lain. ¦ Read the meaning: the distance $b$ of the pole from the real axis is the decay rate of the transform. Where a function is bad in one domain decides its tail in the other.
# Kutub tepat di garis ¦ A pole right on the line
{! Kutub **sederhana** $a$ di sumbu real, dilewati dengan setengah lingkaran kecil di atas (searah jarum jam). Sumbangannya menuju $-\pi i\operatorname{Res}_af$. ¦ A **simple** pole $a$ on the real axis, passed by a small half circle above it (clockwise). Its contribution tends to $-\pi i\operatorname{Res}_af$.
. **Asumsi:** kutubnya sederhana. Untuk orde lebih tinggi sumbangannya meledak seperti $\frac1\epsilon$. ¦ **Assumption:** the pole is simple. For higher orders the contribution blows up like $\frac1\epsilon$.
. $f=\frac{c}{z-a}+g(z)$ dengan $g$ terbatas. Bagian $g$ paling banyak $\pi\epsilon\max|g|\to0$. Bagian pertama: $\int_\pi^0\frac{c}{\epsilon e^{i\theta}}i\epsilon e^{i\theta}d\theta=-\pi ic$ ✓. $\blacksquare$ ¦ $f=\frac{c}{z-a}+g(z)$ with bounded $g$. The part with $g$ is at most $\pi\epsilon\max|g|\to0$. The first part: $\int_\pi^0\frac{c}{\epsilon e^{i\theta}}i\epsilon e^{i\theta}d\theta=-\pi ic$ ✓. $\blacksquare$
}
{= Hitung $\int_{-\infty}^\infty\frac{\sin x}x\,dx$. ¦ Compute $\int_{-\infty}^\infty\frac{\sin x}x\,dx$.
. Pakai $\frac{e^{iz}}z$, lewati 0 dari atas. Di dalam nggak ada kutub, busur besar hilang (Jordan, $M_R=\frac1R$): $\text{PV}\int\frac{e^{ix}}xdx-\pi i=0$. ¦ Use $\frac{e^{iz}}z$ and pass 0 from above. There is no pole inside, and the large arc vanishes (Jordan, $M_R=\frac1R$): $\text{PV}\int\frac{e^{ix}}xdx-\pi i=0$.
. Bagian imajinernya: $\pi$ ✓. ¦ The imaginary part: $\pi$ ✓.
}
& vk-sinc $\int_0^R\frac{\sin x}xe^{-\epsilon x}dx$ terhadap $R$. Tanpa redaman ia bergoyang lama di sekitar $\frac\pi2$; dengan redaman ia tenang di $\arctan\frac1\epsilon$. ¦ $\int_0^R\frac{\sin x}xe^{-\epsilon x}dx$ against $R$. Without damping it swings around $\frac\pi2$ for a long time; with damping it settles at $\arctan\frac1\epsilon$.
# Kausal berarti kutub di satu sisi ¦ Causal means poles on one side
{! $H(\omega)$ rasional, menuju 0 di tak hingga, tanpa kutub di sumbu real. $h(t)=\frac1{2\pi}\int H(\omega)e^{i\omega t}d\omega$ nol untuk semua $t<0$ persis kalau semua kutub $H$ ada di setengah bidang **atas** $\omega$. ¦ $H(\omega)$ is rational, tends to 0 at infinity, and has no poles on the real axis. $h(t)=\frac1{2\pi}\int H(\omega)e^{i\omega t}d\omega$ is zero for all $t<0$ exactly when all poles of $H$ lie in the **upper** half of the $\omega$ plane.
. **Asumsi:** konvensi $e^{+i\omega t}$ untuk transformasi balik. Dengan $s=i\omega$, setengah bidang atas $\omega$ adalah setengah bidang **kiri** $s$. ¦ **Assumption:** the convention $e^{+i\omega t}$ for the inverse transform. With $s=i\omega$, the upper half of the $\omega$ plane is the **left** half of the $s$ plane.
. Untuk $t<0$ Jordan menyuruh menutup di bawah: $h(t)=-i\sum_{\text{bawah}}\operatorname{Res}\left(He^{i\omega t}\right)$. Kalau nggak ada kutub di bawah, hasilnya nol ✓. ¦ For $t<0$ Jordan tells us to close below: $h(t)=-i\sum_{\text{lower}}\operatorname{Res}\left(He^{i\omega t}\right)$. With no poles below, this is zero ✓.
. Sebaliknya, kutub $a$ di bawah menyumbang polinom kali $e^{iat}$. Eksponensial dengan $a$ berbeda bebas linear, jadi jumlahnya nggak mungkin nol untuk semua $t<0$ ✓. $\blacksquare$ ¦ Conversely, a pole $a$ below contributes a polynomial times $e^{iat}$. Exponentials with different $a$ are linearly independent, so their sum cannot be zero for all $t<0$ ✓. $\blacksquare$
}
. Contoh: $H=\frac1{\alpha+i\omega}$ punya kutub di $\omega=i\alpha$. Untuk $t>0$ tutup di atas: $h=e^{-\alpha t}$. Untuk $t<0$ tutup di bawah: 0 ✓. ¦ For instance $H=\frac1{\alpha+i\omega}$ has its pole at $\omega=i\alpha$. For $t>0$ close above: $h=e^{-\alpha t}$. For $t<0$ close below: 0 ✓.
# Tantangan ¦ Challenges
{ (Lubang kunci) Untuk $0<a<1$, buktikan $\int_0^\infty\frac{x^{a-1}}{1+x}dx=\frac\pi{\sin\pi a}$. ¦ (The keyhole) For $0<a<1$, prove $\int_0^\infty\frac{x^{a-1}}{1+x}dx=\frac\pi{\sin\pi a}$.
. Potong $z^{a-1}$ di sumbu real positif dengan $0<\arg z<2\pi$. Kontur: pergi di tepi atas potongan, lingkaran besar, pulang di tepi bawah, lingkaran kecil. Kedua lingkaran hilang karena $R^{a-1}\to0$ dan $\epsilon^a\to0$ ✓. ¦ Cut $z^{a-1}$ along the positive real axis with $0<\arg z<2\pi$. The contour: out along the top of the cut, a large circle, back along the bottom, a small circle. Both circles vanish because $R^{a-1}\to0$ and $\epsilon^a\to0$ ✓.
. Di tepi bawah nilainya dikali $e^{2\pi i(a-1)}=e^{2\pi ia}$: $\left(1-e^{2\pi ia}\right)I=2\pi i\operatorname{Res}_{-1}=2\pi ie^{i\pi(a-1)}=-2\pi ie^{i\pi a}$. Bagi dengan $-e^{i\pi a}$: $2i\sin\pi a\,I=2\pi i$. $\blacksquare$ ¦ On the bottom the value is multiplied by $e^{2\pi i(a-1)}=e^{2\pi ia}$: $\left(1-e^{2\pi ia}\right)I=2\pi i\operatorname{Res}_{-1}=2\pi ie^{i\pi(a-1)}=-2\pi ie^{i\pi a}$. Divide by $-e^{i\pi a}$: $2i\sin\pi a\,I=2\pi i$. $\blacksquare$
}
{ (Kuadrat sinc) Hitung $\int_{-\infty}^\infty\frac{\sin^2x}{x^2}dx$ lewat kontur. ¦ (Sinc squared) Compute $\int_{-\infty}^\infty\frac{\sin^2x}{x^2}dx$ with a contour.
. $\sin^2x=\frac12\operatorname{Re}\left(1-e^{2ix}\right)$. $f=\frac{1-e^{2iz}}{2z^2}=\frac{-2iz+2z^2+\dots}{2z^2}=-\frac iz+1+\dots$: kutub sederhana dengan residu $-i$ ✓. ¦ $\sin^2x=\frac12\operatorname{Re}\left(1-e^{2ix}\right)$. $f=\frac{1-e^{2iz}}{2z^2}=\frac{-2iz+2z^2+\dots}{2z^2}=-\frac iz+1+\dots$: a simple pole with residue $-i$ ✓.
. Di setengah bidang atas $|1-e^{2iz}|\le2$, jadi busur besar $O\left(\frac1R\right)$ ✓. $\text{PV}\int f=\pi i\cdot(-i)=\pi$. Sama dengan Parseval untuk pulsa kotak. $\blacksquare$ ¦ In the upper half plane $|1-e^{2iz}|\le2$, so the large arc is $O\left(\frac1R\right)$ ✓. $\text{PV}\int f=\pi i\cdot(-i)=\pi$. The same as Parseval for a square pulse. $\blacksquare$
}
{ (Kramers-Kronig) $H$ analitik di setengah bidang bawah $\omega$ dan di sumbu real, dan $H\to0$. Buktikan $H(\omega_0)=\frac i\pi\text{PV}\int\frac{H(\omega)}{\omega-\omega_0}d\omega$. Apa akibatnya untuk bagian real dan imajiner? ¦ (Kramers-Kronig) $H$ is analytic in the lower half of the $\omega$ plane and on the real axis, and $H\to0$. Prove $H(\omega_0)=\frac i\pi\text{PV}\int\frac{H(\omega)}{\omega-\omega_0}d\omega$. What does it mean for the real and imaginary parts?
. Tutup di bawah, lewati $\omega_0$ dengan setengah lingkaran kecil di bawah. Arahnya berlawanan jarum jam, jadi menyumbang $+\pi iH(\omega_0)$. Di dalam bersih: $\text{PV}\int\frac{H}{\omega-\omega_0}d\omega+\pi iH(\omega_0)=0$ ✓. ¦ Close below, and pass $\omega_0$ by a small half circle below it. It runs anticlockwise, so it contributes $+\pi iH(\omega_0)$. The inside is clean: $\text{PV}\int\frac{H}{\omega-\omega_0}d\omega+\pi iH(\omega_0)=0$ ✓.
. Kalikan dengan $\frac i\pi$. Karena ada $i$, bagian real $H$ ditentukan bagian imajinernya, dan sebaliknya. Bahan yang kausal nggak bisa menyerap cahaya tanpa juga membelokkannya. $\blacksquare$ ¦ Multiply by $\frac i\pi$. Because of the $i$, the real part of $H$ is determined by its imaginary part, and the other way round. A causal material cannot absorb light without also bending it. $\blacksquare$
}
? $\int_{-\infty}^\infty\frac{\cos3x}{x^2+4}dx$?
+ $\frac{\pi}{2e^6}$
- $\frac\pi{e^6}$
- $\frac{\pi}{2e^3}$
- $\frac\pi{3e^2}$
^ $\frac{\pi e^{-\omega b}}b$ dengan $b=2$. ¦ $\frac{\pi e^{-\omega b}}b$ with $b=2$.
? $\int\frac{e^{-2ix}}{x-3i}dx$ di seluruh garis real? Kutubnya di atas. ¦ $\int\frac{e^{-2ix}}{x-3i}dx$ over the real line? Its pole lies above.
+ 0
- $2\pi ie^6$
- $2\pi ie^{-6}$
- $-2\pi ie^{-6}$
^ Tutup di bawah, dan di sana bersih. ¦ Close below, where it is clean.
? Kenapa ML saja nggak cukup untuk $\frac{e^{iz}}z$? ¦ Why is ML alone not enough for $\frac{e^{iz}}z$?
+ $M\cdot L=\frac1R\cdot\pi R$ nggak menuju nol ¦ $M\cdot L=\frac1R\cdot\pi R$ does not go to zero
- $e^{iz}$ meledak di atas ¦ $e^{iz}$ blows up above
- Busurnya nggak punya panjang ¦ The arc has no length
- Ada kutub di busur ¦ There is a pole on the arc
^ Jordan memakai $e^{-R\sin\theta}$. ¦ Jordan uses $e^{-R\sin\theta}$.
? Kutub sederhana di sumbu real menyumbang apa ke nilai utama (PV) kalau konturnya ditutup di atas? ¦ What does a simple pole on the real axis add to the principal value when the contour is closed above?
+ $\pi i$ kali residunya ¦ $\pi i$ times its residue
- $2\pi i$ kali residunya ¦ $2\pi i$ times its residue
- Nol ¦ Zero
- Tak hingga ¦ Infinity
^ Setengah lingkaran, setengah sumbangan. ¦ Half a circle, half the contribution.
? $H=\frac1{(2+i\omega)(3-i\omega)}$. Sinyalnya? ¦ $H=\frac1{(2+i\omega)(3-i\omega)}$. The signal is?
+ Dua sisi ¦ Two-sided
- Kausal ¦ Causal
- Antikausal ¦ Anticausal
- Nggak stabil ke kanan ¦ Growing to the right
^ Kutub di $2i$ dan $-3i$. ¦ Poles at $2i$ and $-3i$.
? $\int_0^\infty\frac{dx}{\sqrt x(1+x)}$?
+ $\pi$
- $\frac\pi2$
- $2\pi$
- Divergen ¦ It diverges
^ $a=\frac12$: $\frac\pi{\sin(\pi/2)}$.
`),
lesson('vk-konformal', 'vk-residu', 'Pemetaan konformal ¦ Conformal maps', 'Ubah bentuk yang sulit jadi bentuk yang mudah tanpa merusak persamaan Laplace. ¦ Turn a hard shape into an easy one without breaking Laplace\'s equation.', String.raw`
. Potensial di antara dua silinder sepusat gampang. Kawat di atas bidang tanah susah. Pemetaan analitik mengubah yang kedua jadi yang pertama, dan jawabannya ikut terbawa. ¦ The potential between two concentric cylinders is easy. A wire above a ground plane is hard. An analytic map turns the second into the first, and carries the answer with it.
# Sudut terjaga ¦ Angles are kept
{! Kalau $f$ analitik dan $f'(z_0)\ne0$, dua kurva yang berpotongan di $z_0$ dengan sudut $\alpha$ dipetakan ke dua kurva yang berpotongan dengan sudut $\alpha$ juga, searah. ¦ If $f$ is analytic and $f'(z_0)\ne0$, two curves that cross at $z_0$ at an angle $\alpha$ are mapped to two curves that also cross at $\alpha$, in the same sense.
. **Asumsi:** $f'(z_0)\ne0$ dan kurvanya mulus. ¦ **Assumption:** $f'(z_0)\ne0$ and the curves are smooth.
. Kurva $z(t)$ punya arah $z'(0)$. Gambarnya punya arah $f'(z_0)z'(0)$. Tiap arah diputar $\arg f'(z_0)$ yang sama, jadi selisihnya tetap ✓. $\blacksquare$ ¦ A curve $z(t)$ has the direction $z'(0)$. Its image has the direction $f'(z_0)z'(0)$. Every direction is turned by the same $\arg f'(z_0)$, so differences stay ✓. $\blacksquare$
. **Batas berlakunya:** di mana $f'=0$, sudut berubah. $z^2$ menggandakan sudut di 0. Justru itu yang dipakai untuk meluruskan pojok. ¦ **Where it stops:** where $f'=0$, angles change. $z^2$ doubles angles at 0. That is just what we use to straighten corners.
}
{! Kalau $\phi(w)$ harmonik dan $w=f(z)$ analitik, maka $\phi(f(z))$ harmonik. Kapasitansi per panjang juga nggak berubah. ¦ If $\phi(w)$ is harmonic and $w=f(z)$ is analytic, then $\phi(f(z))$ is harmonic. The capacitance per length does not change either.
. **Asumsi:** untuk bagian kedua, $f$ satu-satu dari daerah asal ke daerah tujuan, dan pinggirnya juga cocok. ¦ **Assumption:** for the second part $f$ is one-to-one from the first region to the second, and the edges match too.
. Di sekitar tiap titik $\phi=\operatorname{Re}F$ dengan $F$ analitik. $F(f(z))$ analitik, jadi bagian realnya harmonik ✓. ¦ Near every point $\phi=\operatorname{Re}F$ with $F$ analytic. $F(f(z))$ is analytic, so its real part is harmonic ✓.
. Energi $\frac\varepsilon2\iint|\nabla\phi|^2dA$: gradiennya dikali $|f'|$, jadi kuadratnya dikali $|f'|^2$. Luas petak di $w$ adalah $|f'|^2$ kali yang di $z$. Keduanya saling hapus ✓. Energi sama pada tegangan sama berarti $C$ sama. $\blacksquare$ ¦ The energy $\frac\varepsilon2\iint|\nabla\phi|^2dA$: the gradient is multiplied by $|f'|$, its square by $|f'|^2$. A patch of area in $w$ is $|f'|^2$ times the one in $z$. The two cancel ✓. Equal energy at equal voltage means equal $C$. $\blacksquare$
}
{= Medan di dekat pojok logam bersudut $\alpha$ (diukur di ruang kosongnya)? ¦ The field near a metal corner of angle $\alpha$ (measured in the empty space)?
. $w=z^{\pi/\alpha}$ meluruskan pojoknya jadi bidang datar, dan di atas bidang $\phi=A\operatorname{Im}w$. Jadi $|E|=\frac{A\pi}\alpha r^{\pi/\alpha-1}$. ¦ $w=z^{\pi/\alpha}$ straightens the corner into a flat plane, above which $\phi=A\operatorname{Im}w$. So $|E|=\frac{A\pi}\alpha r^{\pi/\alpha-1}$.
. Pojok dalam ruangan, $\alpha=\frac\pi2$: $|E|\propto r$, nol di pojok. Pojok luar kotak, $\alpha=\frac{3\pi}2$: $|E|\propto r^{-1/3}$, meledak. Tepi pelat tipis, $\alpha=2\pi$: $r^{-1/2}$. Itu sebabnya ujung tajam memercik. ¦ An inside corner, $\alpha=\frac\pi2$: $|E|\propto r$, zero in the corner. The outside corner of a box, $\alpha=\frac{3\pi}2$: $|E|\propto r^{-1/3}$, infinite. The edge of a thin plate, $\alpha=2\pi$: $r^{-1/2}$. That is why sharp edges spark.
}
# Pemetaan Möbius ¦ Möbius maps
. $w=\frac{az+b}{cz+d}$ dengan $ad-bc\ne0$. Satu-satu di bidang yang ditambah titik $\infty$, dan inversnya juga Möbius. ¦ $w=\frac{az+b}{cz+d}$ with $ad-bc\ne0$. One-to-one on the plane with the point $\infty$ added, and its inverse is a Möbius map too.
{! Pemetaan Möbius membawa lingkaran dan garis ke lingkaran dan garis. ¦ A Möbius map takes circles and lines to circles and lines.
. **Asumsi:** garis dihitung sebagai lingkaran yang lewat $\infty$. ¦ **Assumption:** a line counts as a circle through $\infty$.
. Kalau $c\ne0$: $\frac{az+b}{cz+d}=\frac ac+\frac{bc-ad}{c^2}\cdot\frac1{z+d/c}$. Jadi tiap Möbius tersusun dari geseran, putar-regang, dan inversi. Dua yang pertama jelas aman ✓. ¦ If $c\ne0$: $\frac{az+b}{cz+d}=\frac ac+\frac{bc-ad}{c^2}\cdot\frac1{z+d/c}$. So every Möbius map is made of shifts, turn-stretches and an inversion. The first two are clearly safe ✓.
. Semua lingkaran dan garis ditulis $A|z|^2+2\operatorname{Re}(\bar Bz)+D=0$ dengan $A,D$ real dan $|B|^2>AD$. Masukkan $z=\frac1w$ dan kalikan $|w|^2$: $A+2\operatorname{Re}(Bw)+D|w|^2=0$. Bentuknya sama, dan syaratnya sama ✓. $\blacksquare$ ¦ All circles and lines are $A|z|^2+2\operatorname{Re}(\bar Bz)+D=0$ with real $A,D$ and $|B|^2>AD$. Put in $z=\frac1w$ and multiply by $|w|^2$: $A+2\operatorname{Re}(Bw)+D|w|^2=0$. The same form with the same condition ✓. $\blacksquare$
. [Smith chart](#/physics/lessons/eg-tl-frekuensi) adalah pemetaan ini: $\Gamma=\frac{z-1}{z+1}$ membawa garis hambatan tetap ke lingkaran. ¦ The [Smith chart](#/physics/lessons/eg-tl-frekuensi) is such a map: $\Gamma=\frac{z-1}{z+1}$ takes lines of constant resistance to circles.
}
{= Kapasitansi per meter kawat berjari-jari $a$ yang pusatnya setinggi $h$ di atas bidang tanah? ¦ The capacitance per metre of a wire of radius $a$ whose centre is $h$ above a ground plane?
. $w=\frac{z-ic}{z+ic}$ dengan $c=\sqrt{h^2-a^2}$. Di sumbu real $|w|=1$. Permukaan kawat jadi $|w|=\rho$: titik atas $z=i(h+a)$ memberi $\rho=\frac{h+a-c}{h+a+c}$. ¦ $w=\frac{z-ic}{z+ic}$ with $c=\sqrt{h^2-a^2}$. On the real axis $|w|=1$. The surface of the wire becomes $|w|=\rho$: the top point $z=i(h+a)$ gives $\rho=\frac{h+a-c}{h+a+c}$.
. Sekarang silinder sepusat: $C=\frac{2\pi\varepsilon}{\ln(1/\rho)}$. Dengan $h=a\cosh\mu$: $\frac1\rho=\frac{e^\mu+1}{e^{-\mu}+1}=e^\mu$. Jadi $C=\frac{2\pi\varepsilon}{\operatorname{arccosh}(h/a)}$, **persis**, bukan aproksimasi. ¦ Now the cylinders are concentric: $C=\frac{2\pi\varepsilon}{\ln(1/\rho)}$. With $h=a\cosh\mu$: $\frac1\rho=\frac{e^\mu+1}{e^{-\mu}+1}=e^\mu$. So $C=\frac{2\pi\varepsilon}{\operatorname{arccosh}(h/a)}$, **exactly**, not as an approximation.
. Kawat $a=1$ mm setinggi $h=10$ mm: $\frac{55.63}{2.993}=18.6$ pF/m. ¦ A wire of $a=1$ mm at $h=10$ mm: $\frac{55.63}{2.993}=18.6$ pF/m.
}
# Pemetaan Joukowski ¦ The Joukowski map
. $w=z+\frac1z$ membawa lingkaran $|z|=r$ ke elips dengan setengah sumbu $r+\frac1r$ dan $r-\frac1r$. Untuk $r=1$ elipsnya gepeng jadi ruas $[-2,2]$: pelat tipis. ¦ $w=z+\frac1z$ takes the circle $|z|=r$ to an ellipse with half axes $r+\frac1r$ and $r-\frac1r$. For $r=1$ the ellipse is squashed into the segment $[-2,2]$: a thin plate.
& vk-joukowski Lingkaran yang pusatnya digeser sedikit ke kiri tapi tetap lewat $z=1$, dan gambarnya di bawah $w=z+\frac1z$: penampang sayap pesawat. ¦ A circle whose centre is moved a little to the left but still passes through $z=1$, and its image under $w=z+\frac1z$: the cross-section of a wing.
# Tantangan ¦ Challenges
{ (Muatan di pelat tipis) Sebuah pita konduktor menempati $-2<x<2$ dan bermuatan. Bagaimana medannya di permukaan bergantung pada $x$? ¦ (Charge on a thin strip) A charged conducting strip fills $-2<x<2$. How does the field at its surface depend on $x$?
. Di bidang $z$ pitanya lingkaran $|z|=1$, dengan $F=A\operatorname{Log}z$. $\frac{dF}{dw}=\frac{A/z}{1-1/z^2}=\frac A{z-1/z}$ ✓. ¦ In the $z$ plane the strip is the circle $|z|=1$, with $F=A\operatorname{Log}z$. $\frac{dF}{dw}=\frac{A/z}{1-1/z^2}=\frac A{z-1/z}$ ✓.
. Di $z=e^{i\theta}$: $x=2\cos\theta$, $|E|=\frac A{2|\sin\theta|}=\frac A{\sqrt{4-x^2}}$. Muatannya menumpuk di tepi, dan di sana $\propto d^{-1/2}$, cocok dengan pojok $\alpha=2\pi$. $\blacksquare$ ¦ At $z=e^{i\theta}$: $x=2\cos\theta$, $|E|=\frac A{2|\sin\theta|}=\frac A{\sqrt{4-x^2}}$. The charge piles up at the edges, where it goes as $d^{-1/2}$, matching the corner $\alpha=2\pi$. $\blacksquare$
}
{ (Bilinear) Tunjukkan $z=\frac{1+s}{1-s}$ memetakan setengah bidang kiri ke dalam lingkaran satuan. Kenapa ini membuat filter analog yang stabil jadi filter digital yang stabil? ¦ (Bilinear) Show that $z=\frac{1+s}{1-s}$ maps the left half plane into the unit circle. Why does this turn a stable analogue filter into a stable digital one?
. $|z|<1$ persis kalau $|1+s|<|1-s|$: $s$ lebih dekat ke $-1$ daripada ke $1$, yaitu $\operatorname{Re}s<0$ ✓. ¦ $|z|<1$ exactly when $|1+s|<|1-s|$: $s$ is nearer to $-1$ than to $1$, that is $\operatorname{Re}s<0$ ✓.
. Kutub ikut dipetakan. Kutub analog di kiri jadi kutub digital di dalam lingkaran. Sumbu $s=i\Omega$ jadi lingkaran dengan $\Omega=\tan\frac\omega2$. $\blacksquare$ ¦ Poles are mapped along. Analogue poles on the left become digital poles inside the circle. The axis $s=i\Omega$ becomes the circle, with $\Omega=\tan\frac\omega2$. $\blacksquare$
}
{ (Elektrode pita) Sumbu real 0 V, kecuali $-1<x<1$ yang 1 V. Cari potensial di atasnya, dan bentuk garis ekuipotensialnya. ¦ (A strip electrode) The real axis is at 0 V, except $-1<x<1$, which is at 1 V. Find the potential above it, and the shape of the equipotentials.
. $\phi=\frac1\pi\left[\arg(z-1)-\arg(z+1)\right]$: di $x>1$ keduanya 0, di pita $\pi-0$, di $x<-1$ $\pi-\pi$ ✓. Harmonik karena bagian imajiner $\operatorname{Log}\frac{z-1}{z+1}$ ✓. ¦ $\phi=\frac1\pi\left[\arg(z-1)-\arg(z+1)\right]$: for $x>1$ both are 0, on the strip $\pi-0$, for $x<-1$ $\pi-\pi$ ✓. It is harmonic as the imaginary part of $\operatorname{Log}\frac{z-1}{z+1}$ ✓.
. Selisih sudutnya adalah sudut pandang pita dari $z$. Titik dengan sudut pandang sama membentuk busur lingkaran lewat $\pm1$. Di $z=i$ sudutnya $90°$, jadi 0.5 V. $\blacksquare$ ¦ The difference of the angles is the angle under which $z$ sees the strip. Points with equal viewing angle form circular arcs through $\pm1$. At $z=i$ the angle is $90°$, so 0.5 V. $\blacksquare$
}
? $f=z^3$ di $z=0$: dua kurva bersudut $20°$ jadi bersudut? ¦ $f=z^3$ at $z=0$: two curves at an angle of $20°$ become curves at?
+ $60°$
- $20°$
- $8000°$
- $0°$
^ Di sana $f'=0$. ¦ There $f'=0$.
? $\frac{z-1}{z+1}$ memetakan setengah bidang kanan ke? ¦ $\frac{z-1}{z+1}$ maps the right half plane to?
+ Bagian dalam lingkaran satuan ¦ The inside of the unit circle
- Setengah bidang atas ¦ The upper half plane
- Bagian luar lingkaran satuan ¦ The outside of the unit circle
- Setengah bidang kiri ¦ The left half plane
^ $|z-1|<|z+1|$.
? $e^z$ memetakan pita $0<y<\pi$ ke? ¦ $e^z$ maps the strip $0<y<\pi$ to?
+ Setengah bidang atas ¦ The upper half plane
- Seluruh bidang ¦ The whole plane
- Cakram satuan ¦ The unit disc
- Setengah bidang kanan ¦ The right half plane
^ $y$ jadi sudutnya. ¦ $y$ becomes the angle.
? Medan di pojok luar bersudut $270°$ pada jarak 8 kali lebih dekat naik berapa kali? ¦ At an outside corner of $270°$, how much stronger is the field 8 times closer in?
+ 2
- 8
- $2\sqrt2$
- 4
^ $8^{1/3}$.
? Kawat di atas tanah dengan $\frac ha=\cosh2$. $\frac C{2\pi\varepsilon}$? ¦ A wire above ground with $\frac ha=\cosh2$. $\frac C{2\pi\varepsilon}$?
+ $\frac12$
- 2
- $\cosh2$
- $\frac1{\ln2}$
^ $\frac1{\operatorname{arccosh}(h/a)}$.
? Setengah sumbu elips dari $|z|=2$ di bawah $z+\frac1z$? ¦ The half axes of the ellipse from $|z|=2$ under $z+\frac1z$?
+ 2.5 dan 1.5 ¦ 2.5 and 1.5
- 2 dan 1 ¦ 2 and 1
- 4 dan 2 ¦ 4 and 2
- 2.5 dan 2 ¦ 2.5 and 2
^ $r\pm\frac1r$.
`),
lesson('vk-argumen', 'vk-residu', 'Prinsip argumen dan Laplace balik ¦ The argument principle and the inverse Laplace transform', 'Menghitung akar tanpa mencarinya, dan rumus yang selama ini disembunyikan tabel Laplace. ¦ Counting roots without finding them, and the formula that Laplace tables have been hiding.', String.raw`
. Pertanyaan kestabilan bukan "di mana akarnya", tapi "ada berapa di kanan". Pertanyaan kedua jauh lebih mudah. ¦ The question of stability is not "where are the roots" but "how many lie on the right". The second question is far easier.
# Prinsip argumen ¦ The argument principle
{! $f$ analitik di $C$ dan di dalamnya kecuali kutub, tanpa nol atau kutub di $C$. Maka $\frac1{2\pi i}\oint_C\frac{f'}fdz=Z-P$, dan itu banyaknya kurva $f(C)$ mengelilingi 0. ¦ $f$ is analytic on $C$ and inside it except for poles, with no zeros or poles on $C$. Then $\frac1{2\pi i}\oint_C\frac{f'}fdz=Z-P$, and that is how often the curve $f(C)$ goes round 0.
. **Asumsi:** $Z$ dan $P$ dihitung dengan kelipatannya, dan $C$ berlawanan jarum jam. ¦ **Assumption:** $Z$ and $P$ count multiplicity, and $C$ runs anticlockwise.
. Di dekat nol orde $m$: $f=(z-a)^mg$ dengan $g(a)\ne0$, jadi $\frac{f'}f=\frac m{z-a}+\frac{g'}g$, residunya $m$. Untuk kutub orde $m$ residunya $-m$ ✓. ¦ Near a zero of order $m$: $f=(z-a)^mg$ with $g(a)\ne0$, so $\frac{f'}f=\frac m{z-a}+\frac{g'}g$ with residue $m$. For a pole of order $m$ the residue is $-m$ ✓.
. Ganti variabel $w=f(z)$: $\oint_C\frac{f'}fdz=\oint_{f(C)}\frac{dw}w$, yaitu $2\pi i$ kali bilangan lilitan ✓. $\blacksquare$ ¦ Change variables to $w=f(z)$: $\oint_C\frac{f'}fdz=\oint_{f(C)}\frac{dw}w$, which is $2\pi i$ times the winding number ✓. $\blacksquare$
. Di [kriteria Nyquist](#/signals/lessons/ko-nyquist), $f=1+L$ dan $C$ mengelilingi setengah bidang kanan. ¦ In the [Nyquist criterion](#/signals/lessons/ko-nyquist), $f=1+L$ and $C$ surrounds the right half plane.
}
& vk-lilit Gambar lingkaran $|z|=r$ di bawah $f=(z-0.5)(z+1)(z-1.5i)$, dikecilkan jadi $\frac f{1+|f|}$ supaya muat. Tiap kali $r$ melewati satu akar, kurvanya mengelilingi 0 sekali lagi. ¦ The image of the circle $|z|=r$ under $f=(z-0.5)(z+1)(z-1.5i)$, shrunk to $\frac f{1+|f|}$ so that it fits. Each time $r$ passes a root, the curve goes round 0 once more.
{! (Garis imajiner) $p$ polinom real berderajat $n$ tanpa akar di sumbu imajiner, dengan $Z$ akar di kanan. Saat $\omega$ naik dari 0 ke $\infty$, sudut $p(i\omega)$ berubah $(n-2Z)\frac\pi2$. ¦ (The imaginary axis) $p$ is a real polynomial of degree $n$ with no roots on the imaginary axis and $Z$ roots on the right. As $\omega$ rises from 0 to $\infty$, the angle of $p(i\omega)$ changes by $(n-2Z)\frac\pi2$.
. **Asumsi:** koefisien real, jadi akar kompleks datang berpasangan. ¦ **Assumption:** real coefficients, so complex roots come in pairs.
. Sudut $p$ adalah jumlah sudut $i\omega-a_j$. Akar real di kiri: dari 0 ke $\frac\pi2$. Akar real di kanan: dari $\pi$ turun ke $\frac\pi2$ ✓. ¦ The angle of $p$ is the sum of the angles of $i\omega-a_j$. A real root on the left: from 0 to $\frac\pi2$. A real root on the right: from $\pi$ down to $\frac\pi2$ ✓.
. Pasangan di kiri: sudut awalnya saling hapus dan berakhir di $\pi$. Pasangan di kanan: berubah $-\pi$. Jadi tiap akar kiri menyumbang $\frac\pi2$, tiap akar kanan $-\frac\pi2$: $\left((n-Z)-Z\right)\frac\pi2$ ✓. $\blacksquare$ ¦ A pair on the left: the starting angles cancel and they end at $\pi$. A pair on the right changes by $-\pi$. So each left root contributes $\frac\pi2$ and each right root $-\frac\pi2$: $\left((n-Z)-Z\right)\frac\pi2$ ✓. $\blacksquare$
}
{= Berapa akar $s^3+s^2+2s+8$ di setengah bidang kanan? ¦ How many roots does $s^3+s^2+2s+8$ have in the right half plane?
. $p(i\omega)=(8-\omega^2)+i\omega(2-\omega^2)$. Mulai di 8. Untuk $\omega<\sqrt2$ di atas sumbu real. Di $\omega=\sqrt2$ memotong sumbu real di $+6$, lalu turun, dan berakhir menuju $-90°$. ¦ $p(i\omega)=(8-\omega^2)+i\omega(2-\omega^2)$. It starts at 8. For $\omega<\sqrt2$ it lies above the real axis. At $\omega=\sqrt2$ it crosses the real axis at $+6$, then goes down and ends towards $-90°$.
. $(3-2Z)\frac\pi2=-\frac\pi2$ memberi $Z=2$. Cek: $(s+2)(s^2-s+4)$ ✓. ¦ $(3-2Z)\frac\pi2=-\frac\pi2$ gives $Z=2$. Check: $(s+2)(s^2-s+4)$ ✓.
}
# Teorema Rouché ¦ Rouché's theorem
{! Kalau $f,g$ analitik di $C$ dan di dalamnya, dan $|g|<|f|$ di $C$, maka $f$ dan $f+g$ punya jumlah nol yang sama di dalam $C$. ¦ If $f,g$ are analytic on $C$ and inside it, and $|g|<|f|$ on $C$, then $f$ and $f+g$ have the same number of zeros inside $C$.
. **Asumsi:** ketaksamaannya tegas di **seluruh** $C$. Di dalam $C$ nggak perlu. ¦ **Assumption:** the inequality is strict on **all** of $C$. Inside $C$ it is not needed.
. Untuk $0\le t\le1$, $|f+tg|\ge|f|-|g|>0$ di $C$. Jadi $N(t)=\frac1{2\pi i}\oint\frac{f'+tg'}{f+tg}dz$ kontinu terhadap $t$ ✓. ¦ For $0\le t\le1$, $|f+tg|\ge|f|-|g|>0$ on $C$. So $N(t)=\frac1{2\pi i}\oint\frac{f'+tg'}{f+tg}dz$ is continuous in $t$ ✓.
. $N(t)$ bilangan bulat, jadi konstan: $N(0)=N(1)$ ✓. $\blacksquare$ ¦ $N(t)$ is a whole number, so it is constant: $N(0)=N(1)$ ✓. $\blacksquare$
. Bayangkan orang dan anjingnya mengelilingi tiang: kalau talinya selalu lebih pendek dari jarak orang ke tiang, keduanya berputar sama banyak. ¦ Think of a person and a dog walking round a pole: if the leash is always shorter than the person's distance to the pole, both go round equally often.
}
{= Berapa akar $z^5+6z+2$ di $|z|<1$, dan di $1<|z|<2$? ¦ How many roots does $z^5+6z+2$ have in $|z|<1$, and in $1<|z|<2$?
. $|z|=1$: $|6z|=6>3\ge|z^5+2|$: satu akar. $|z|=2$: $|z^5|=32>14\ge|6z+2|$: lima akar. Jadi empat di cincinnya. ¦ On $|z|=1$: $|6z|=6>3\ge|z^5+2|$: one root. On $|z|=2$: $|z^5|=32>14\ge|6z+2|$: five roots. So four in the ring.
}
# Laplace balik ¦ The inverse Laplace transform
{! (Bromwich) $F$ rasional dengan derajat penyebut lebih besar. Untuk $c$ di kanan semua kutub, $\frac1{2\pi i}\int_{c-i\infty}^{c+i\infty}F(s)e^{st}ds$ adalah jumlah semua residu $F(s)e^{st}$ untuk $t>0$, dan 0 untuk $t<0$. ¦ (Bromwich) $F$ is rational with a denominator of higher degree. For $c$ to the right of all poles, $\frac1{2\pi i}\int_{c-i\infty}^{c+i\infty}F(s)e^{st}ds$ is the sum of all residues of $F(s)e^{st}$ for $t>0$, and 0 for $t<0$.
. **Asumsi:** $F\to0$ di tak hingga, dan $t\ne0$. ¦ **Assumption:** $F\to0$ at infinity, and $t\ne0$.
. $t>0$: tutup dengan busur besar ke **kiri**. Dengan $s=c+iz$, $e^{st}=e^{ct}e^{izt}$: ini lemma Jordan, dan busurnya hilang. Di dalam ada semua kutub ✓. ¦ $t>0$: close with a large arc to the **left**. With $s=c+iz$, $e^{st}=e^{ct}e^{izt}$: this is Jordan's lemma, and the arc vanishes. Inside are all the poles ✓.
. $t<0$: tutup ke **kanan**. Di sana nggak ada kutub ✓. $\blacksquare$ ¦ $t<0$: close to the **right**. There are no poles there ✓. $\blacksquare$
. Cek dengan definisinya: residu $\frac{e^{st}}{s-a}$ di $a$ adalah $e^{at}$, dan $\int_0^\infty e^{at}e^{-st}dt=\frac1{s-a}$ ✓. ¦ Check with the definition: the residue of $\frac{e^{st}}{s-a}$ at $a$ is $e^{at}$, and $\int_0^\infty e^{at}e^{-st}dt=\frac1{s-a}$ ✓.
}
. Kutub ganda memberi $te^{at}$ langsung dari rumus residu orde dua, tanpa tabel. ¦ A double pole gives $te^{at}$ straight from the formula for a residue of order two, without a table.
# Tantangan ¦ Challenges
{ (Potongan, bukan kutub) Buktikan transformasi balik $\frac1{\sqrt s}$ adalah $\frac1{\sqrt{\pi t}}$. ¦ (A cut instead of a pole) Prove that the inverse transform of $\frac1{\sqrt s}$ is $\frac1{\sqrt{\pi t}}$.
. Potong di sumbu real negatif. Tutup ke kiri tapi menyusuri kedua tepi potongan. Di $s=-x$, $\sqrt s=\pm i\sqrt x$ di tepi atas dan bawah. Lingkaran kecil di 0 menyumbang $O(\sqrt\epsilon)$ ✓. ¦ Cut along the negative real axis. Close to the left, but follow both edges of the cut. At $s=-x$, $\sqrt s=\pm i\sqrt x$ on the upper and lower edge. The small circle at 0 contributes $O(\sqrt\epsilon)$ ✓.
. Kedua tepi memberi $\frac1\pi\int_0^\infty\frac{e^{-xt}}{\sqrt x}dx$. Dengan $x=\frac{u^2}t$: $\frac2{\pi\sqrt t}\int_0^\infty e^{-u^2}du=\frac1{\sqrt{\pi t}}$. Kutub memberi eksponensial, potongan memberi ekor berpangkat: difusi dan efek kulit. $\blacksquare$ ¦ The two edges give $\frac1\pi\int_0^\infty\frac{e^{-xt}}{\sqrt x}dx$. With $x=\frac{u^2}t$: $\frac2{\pi\sqrt t}\int_0^\infty e^{-u^2}du=\frac1{\sqrt{\pi t}}$. Poles give exponentials, cuts give power-law tails: diffusion and the skin effect. $\blacksquare$
}
{ (Teorema dasar, lagi) Buktikan dengan Rouché bahwa $z^n+a_{n-1}z^{n-1}+\dots+a_0$ punya tepat $n$ akar, dan semuanya di $|z|<1+\max|a_k|$. ¦ (The fundamental theorem again) Prove with Rouché that $z^n+a_{n-1}z^{n-1}+\dots+a_0$ has exactly $n$ roots, all with $|z|<1+\max|a_k|$.
. Misalkan $A=\max|a_k|$ dan $|z|=R\ge1+A$. $|a_{n-1}z^{n-1}+\dots+a_0|\le A\frac{R^n-1}{R-1}\le R^n-1<R^n=|z^n|$ ✓. ¦ Let $A=\max|a_k|$ and $|z|=R\ge1+A$. $|a_{n-1}z^{n-1}+\dots+a_0|\le A\frac{R^n-1}{R-1}\le R^n-1<R^n=|z^n|$ ✓.
. $z^n$ punya $n$ nol di dalam, jadi polinomnya juga. Di lingkaran itu sendiri dan di luarnya nggak ada nol. $\blacksquare$ ¦ $z^n$ has $n$ zeros inside, so the polynomial has too. There are none on the circle itself or outside. $\blacksquare$
}
{ (Akar bergerak mulus) Kenapa akar polinom bergerak kontinu kalau koefisiennya diubah sedikit? ¦ (Roots move smoothly) Why do the roots of a polynomial move continuously when its coefficients change a little?
. Ambil lingkaran kecil $C$ di sekitar akar $a$ berkelipatan $m$ tanpa akar lain. Di $C$, $|p|\ge\delta>0$. Kalau perubahan koefisiennya cukup kecil, perubahan $p$ di $C$ lebih kecil dari $\delta$ ✓. ¦ Take a small circle $C$ around a root $a$ of multiplicity $m$ with no other roots. On $C$, $|p|\ge\delta>0$. If the change of the coefficients is small enough, $p$ changes on $C$ by less than $\delta$ ✓.
. Rouché: tetap ada $m$ akar di dalam $C$, sekecil apa pun $C$. Jadi kestabilan cuma bisa hilang lewat sumbu imajiner, dasar root locus. $\blacksquare$ ¦ Rouché: there are still $m$ roots inside $C$, however small $C$ is. So stability can only be lost through the imaginary axis, the basis of the root locus. $\blacksquare$
}
? $f=\frac{z^2(z-3)}{(z-1)^4}$, $C:|z|=2$. $f(C)$ mengelilingi 0 berapa kali? ¦ $f=\frac{z^2(z-3)}{(z-1)^4}$, $C:|z|=2$. How often does $f(C)$ go round 0?
+ $-2$
- 2
- $-1$
- 3
^ $Z=2$, $P=4$.
? Akar $z^4-5z+1$ di $|z|<1$? ¦ Roots of $z^4-5z+1$ in $|z|<1$?
+ 1
- 4
- 0
- 3
^ $5>1+1$.
? $p$ berderajat 5 dan sudut $p(i\omega)$ naik total $\frac\pi2$. Akar di kanan? ¦ $p$ has degree 5 and the angle of $p(i\omega)$ rises by $\frac\pi2$ in all. Roots on the right?
+ 2
- 1
- 3
- 0
^ $5-2Z=1$.
? Untuk $t<0$ garis Bromwich ditutup ke? ¦ For $t<0$ the Bromwich line is closed to the?
+ Kanan ¦ Right
- Kiri ¦ Left
- Atas ¦ Top
- Mana saja ¦ Either side
^ $e^{st}$ mengecil di kanan. ¦ $e^{st}$ shrinks on the right.
? Transformasi balik $\frac1{(s+2)^3}$ di $t>0$? ¦ The inverse transform of $\frac1{(s+2)^3}$ for $t>0$?
+ $\frac{t^2}2e^{-2t}$
- $t^2e^{-2t}$
- $\frac{t^3}6e^{-2t}$
- $\frac12e^{-2t}$
^ $\frac1{2!}\frac{d^2}{ds^2}e^{st}$.
? Garis $c$ digeser ke kiri melewati satu kutub sederhana. Hasil integralnya? ¦ The line $c$ is moved left past one simple pole. The integral?
+ Berkurang sebesar residu kutub itu ¦ Loses the residue of that pole
- Nggak berubah ¦ Does not change
- Jadi nol ¦ Becomes zero
- Jadi tak hingga ¦ Becomes infinite
^ Memilih garis = memilih daerah konvergensi. ¦ Choosing the line means choosing the region of convergence.
`),
];
