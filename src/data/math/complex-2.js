// Complex variables 6–10: Laurent series, residues, Jordan's lemma, conformal maps, the argument principle. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const RESIDUES = [
lesson('vk-deret', 'vk-residu', 'Deret Taylor dan Laurent ¦ Taylor and Laurent series', 'Bab ini menjelaskan bagaimana sebuah fungsi analitik ditulis sebagai deret pangkat, sampai sejauh mana deret itu berlaku, dan apa yang terjadi di sekitar titik tempat fungsinya rusak. ¦ This chapter explains how an analytic function is written as a power series, how far that series is valid, and what happens around a point where the function goes bad.', String.raw`
. Fungsi $\frac1{1+x^2}$ mulus di seluruh garis real. Namun [deretnya](#/math/lessons/ka-deret), $1-x^2+x^4-\dots$, tidak konvergen begitu $|x|>1$. Dilihat dari garis real itu sebuah misteri, karena di $x=1$ tidak terjadi apa-apa. Dari bidang kompleks jawabannya langsung terlihat: penyebutnya nol di $z=\pm i$, dan kedua titik itu berjarak 1 dari pusat deret. ¦ The function $\frac1{1+x^2}$ is smooth on the whole real line. Yet its [series](#/math/lessons/ka-deret), $1-x^2+x^4-\dots$, does not converge once $|x|>1$. Seen from the real line that is a mystery, because nothing happens at $x=1$. From the complex plane the answer is visible at once: the denominator is zero at $z=\pm i$, and both points lie at distance 1 from the centre of the series.
: Titik singular ¦ Singular point :: titik tempat $f$ tidak analitik. Di bab-bab sebelum ini kita menyebutnya titik yang rusak. Ia **terisolasi** kalau $f$ analitik di semua titik lain yang cukup dekat dengannya. ¦ a point where $f$ is not analytic. In the previous chapters we called it a bad point. It is **isolated** if $f$ is analytic at all other points close enough to it.
: Jari-jari konvergensi ¦ Radius of convergence :: bilangan $R$ sehingga deret $\sum c_n(z-a)^n$ konvergen untuk $|z-a|<R$ dan divergen untuk $|z-a|>R$. ¦ the number $R$ such that the series $\sum c_n(z-a)^n$ converges for $|z-a|<R$ and diverges for $|z-a|>R$.
& vk-deret Jumlah $N$ suku pertama deret $\frac1{1+x^2}$. Suku tambahan menolong di dalam $|x|<1$ dan merusak di luar. ¦ The first $N$ terms of the series of $\frac1{1+x^2}$. More terms help inside $|x|<1$ and hurt outside.
# Deret Taylor ¦ Taylor series
. Untuk fungsi real, turunan yang lengkap di satu titik belum menjamin bahwa deret Taylornya kembali ke fungsi itu. Untuk fungsi analitik jaminannya ada, dan kita bahkan tahu persis sampai sejauh mana. ¦ For real functions, having all derivatives at one point does not guarantee that the Taylor series gives the function back. For analytic functions the guarantee exists, and we even know exactly how far it reaches.
{! Kalau $f$ analitik di cakram $|z-a|<R$, maka $f(z)=\sum_{n\ge0}\frac{f^{(n)}(a)}{n!}(z-a)^n$ di seluruh cakram itu. ¦ If $f$ is analytic on the disc $|z-a|<R$, then $f(z)=\sum_{n\ge0}\frac{f^{(n)}(a)}{n!}(z-a)^n$ on that whole disc.
. **Asumsi:** $f$ analitik di seluruh cakram itu, tanpa satu titik singular pun. ¦ **Assumption:** $f$ is analytic on that whole disc, without a single singular point.
. **Langkah 1: pilih lingkarannya.** Ambil $z$ tetap dan jari-jari $\rho$ dengan $|z-a|<\rho<R$. Sebut $C$ lingkaran $|w-a|=\rho$. Menurut [rumus integral Cauchy](#/math/lessons/vk-rumus) $f(z)=\frac1{2\pi i}\oint_C\frac{f(w)}{w-z}\,dw$. ¦ **Step 1: choose the circle.** Fix $z$ and take a radius $\rho$ with $|z-a|<\rho<R$. Call $C$ the circle $|w-a|=\rho$. By [Cauchy’s integral formula](#/math/lessons/vk-rumus) $f(z)=\frac1{2\pi i}\oint_C\frac{f(w)}{w-z}\,dw$.
. **Langkah 2: tulis pecahannya sebagai deret geometri.** Ambil $q=\frac{z-a}{w-a}$. Di $C$ berlaku $|q|<1$, jadi $\frac1{w-z}=\frac1{w-a}\cdot\frac1{1-q}=\frac1{w-a}\sum_{n\ge0}q^n$. ¦ **Step 2: write the fraction as a geometric series.** Take $q=\frac{z-a}{w-a}$. On $C$ we have $|q|<1$, so $\frac1{w-z}=\frac1{w-a}\cdot\frac1{1-q}=\frac1{w-a}\sum_{n\ge0}q^n$.
. **Langkah 3: integralkan suku demi suku.** Itu boleh, karena sisa sesudah $N$ suku paling besar $\frac{M|q|^N}{1-|q|}\to0$, dengan $M$ nilai terbesar $|f|$ di $C$. Suku ke-$n$ adalah $(z-a)^n\cdot\frac1{2\pi i}\oint_C\frac{f(w)}{(w-a)^{n+1}}\,dw$, dan menurut rumus turunan Cauchy itu $\frac{f^{(n)}(a)}{n!}(z-a)^n$. $\blacksquare$ ¦ **Step 3: integrate term by term.** That is allowed, because the rest after $N$ terms is at most $\frac{M|q|^N}{1-|q|}\to0$, with $M$ the largest value of $|f|$ on $C$. Term $n$ is $(z-a)^n\cdot\frac1{2\pi i}\oint_C\frac{f(w)}{(w-a)^{n+1}}\,dw$, and by Cauchy’s formula for derivatives that is $\frac{f^{(n)}(a)}{n!}(z-a)^n$. $\blacksquare$
. **Artinya.** Jari-jari konvergensi sama persis dengan jarak dari $a$ ke titik singular terdekat. Ia tidak bisa lebih kecil, menurut teorema ini. Ia juga tidak bisa lebih besar: jumlah deretnya analitik, jadi titik itu ternyata tidak singular sama sekali. ¦ **What it means.** The radius of convergence is exactly the distance from $a$ to the nearest singular point. It cannot be smaller, by this theorem. It cannot be larger either: the sum of the series is analytic, so that point would not be singular after all.
. **Batas berlakunya:** kesimpulan kedua dikecualikan untuk titik singular yang bisa dihapus, yang dijelaskan di bawah. Titik seperti itu tidak dihitung. ¦ **Where it stops:** the second conclusion excludes removable singular points, which are explained below. Such points do not count.
}
# Deret Laurent ¦ Laurent series
. Bagaimana kalau kita ingin sebuah deret tepat di sekitar titik singularnya? Deret Taylor tidak bisa, karena $f(a)$ bahkan tidak ada. Jalan keluarnya: izinkan juga pangkat negatif. ¦ What if we want a series right around the singular point? A Taylor series is impossible, because $f(a)$ does not even exist. The way out: allow negative powers as well.
: Deret Laurent ¦ Laurent series :: deret $\sum_{n=-\infty}^\infty c_n(z-a)^n$. Suku-suku dengan $n<0$ disebut **bagian utama**. ¦ a series $\sum_{n=-\infty}^\infty c_n(z-a)^n$. The terms with $n<0$ are called the **principal part**.
{! Kalau $f$ analitik di cincin $r<|z-a|<R$, maka $f(z)=\sum_{n=-\infty}^\infty c_n(z-a)^n$ dengan $c_n=\frac1{2\pi i}\oint\frac{f(w)}{(w-a)^{n+1}}\,dw$, dan koefisien lain tidak mungkin. ¦ If $f$ is analytic on the ring $r<|z-a|<R$, then $f(z)=\sum_{n=-\infty}^\infty c_n(z-a)^n$ with $c_n=\frac1{2\pi i}\oint\frac{f(w)}{(w-a)^{n+1}}\,dw$, and no other coefficients are possible.
. **Asumsi:** $f$ analitik hanya di cincin itu. Di dalam $|z-a|\le r$ apa saja boleh terjadi. Integralnya diambil di lingkaran mana pun di dalam cincin. ¦ **Assumption:** $f$ is analytic only on that ring. Inside $|z-a|\le r$ anything may happen. The integral is taken on any circle within the ring.
. **Langkah 1: dua lingkaran.** Ambil dua lingkaran di dalam cincin, dengan $z$ di antara keduanya. Menurut [teorema deformasi](#/math/lessons/vk-cauchy) $f(z)$ adalah integral di lingkaran luar dikurangi integral di lingkaran dalam, masing-masing dari $\frac1{2\pi i}\cdot\frac{f(w)}{w-z}$. ¦ **Step 1: two circles.** Take two circles within the ring, with $z$ between them. By the [deformation theorem](#/math/lessons/vk-cauchy) $f(z)$ is the integral on the outer circle minus the integral on the inner circle, each of $\frac1{2\pi i}\cdot\frac{f(w)}{w-z}$.
. **Langkah 2: lingkaran luar.** Di sana $|w-a|>|z-a|$, dan langkah-langkah untuk deret Taylor memberi pangkat $n\ge0$. ¦ **Step 2: the outer circle.** There $|w-a|>|z-a|$, and the steps for the Taylor series give the powers $n\ge0$.
. **Langkah 3: lingkaran dalam.** Di sana $|w-a|<|z-a|$, jadi deret geometrinya harus dibalik: $-\frac1{w-z}=\frac1{z-a}\sum_{m\ge0}\left(\frac{w-a}{z-a}\right)^m$. Ini memberi pangkat negatif. ¦ **Step 3: the inner circle.** There $|w-a|<|z-a|$, so the geometric series must be turned round: $-\frac1{w-z}=\frac1{z-a}\sum_{m\ge0}\left(\frac{w-a}{z-a}\right)^m$. This gives the negative powers.
. **Langkah 4: tidak ada kemungkinan lain.** Kalikan deret seperti itu dengan $(z-a)^{-m-1}$ dan integralkan sekali putar. Hanya satu suku yang bertahan, dan ia memberi $2\pi ic_m$. Jadi $c_m$ ditentukan oleh $f$. $\blacksquare$ ¦ **Step 4: no other possibility.** Multiply such a series by $(z-a)^{-m-1}$ and integrate over one turn. Only one term survives, and it gives $2\pi ic_m$. So $c_m$ is fixed by $f$. $\blacksquare$
. **Batas berlakunya:** koefisiennya tunggal **di cincin itu**. Cincin lain memberi deret lain untuk fungsi yang sama. ¦ **Where it stops:** the coefficients are unique **on that ring**. Another ring gives another series for the same function.
}
{= Uraikan $f=\frac1{(z-1)(z-2)}$ dalam pangkat $z$, di ketiga daerah yang dibatasi oleh titik singularnya. ¦ Expand $f=\frac1{(z-1)(z-2)}$ in powers of $z$, on the three regions bounded by its singular points.
. **Pecahan parsial.** $f=\frac1{z-2}-\frac1{z-1}$. Untuk setiap pecahan kita pilih deret geometri yang konvergen di daerah itu. ¦ **Partial fractions.** $f=\frac1{z-2}-\frac1{z-1}$. For each fraction we choose the geometric series that converges on the region.
. **Daerah $|z|<1$:** kedua pecahan memakai pangkat positif, dan $f=\sum_{n\ge0}\left(1-\frac1{2^{n+1}}\right)z^n$. ¦ **The region $|z|<1$:** both fractions use positive powers, and $f=\sum_{n\ge0}\left(1-\frac1{2^{n+1}}\right)z^n$.
. **Daerah $1<|z|<2$:** pecahan kedua dibalik, dan $f=-\sum_{n\ge0}\frac{z^n}{2^{n+1}}-\sum_{n\ge1}z^{-n}$. ¦ **The region $1<|z|<2$:** the second fraction is turned round, and $f=-\sum_{n\ge0}\frac{z^n}{2^{n+1}}-\sum_{n\ge1}z^{-n}$.
. **Daerah $|z|>2$:** keduanya dibalik, dan $f=\sum_{n\ge1}\left(2^{n-1}-1\right)z^{-n}$. ¦ **The region $|z|>2$:** both are turned round, and $f=\sum_{n\ge1}\left(2^{n-1}-1\right)z^{-n}$.
. **Artinya.** Tiga deret untuk satu fungsi. Di [transformasi Z](#/signals/lessons/transformasi-z) ketiganya adalah tiga **sinyal** yang berbeda: yang antikausal, yang dua sisi, dan yang kausal. Itulah alasan daerah konvergensinya harus selalu disebut. ¦ **What it means.** Three series for one function. In the [Z-transform](#/signals/lessons/transformasi-z) they are three different **signals**: an anticausal, a two-sided and a causal one. That is why the region of convergence must always be stated.
}
# Jenis titik singular ¦ Kinds of singular points
. Deret Laurent di sekitar sebuah titik singular yang terisolasi memberi tahu seberapa parah keadaannya. Kita hanya perlu melihat bagian utamanya. ¦ The Laurent series around an isolated singular point tells how bad things are. We only need to look at its principal part.
| Bagian utama di sekitar $a$ ¦ Principal part around $a$ | Nama ¦ Name | Perilaku $f$ di dekat $a$ ¦ Behaviour of $f$ near $a$ |
| Kosong ¦ Empty | Bisa dihapus ¦ Removable | Terbatas ¦ Bounded |
| Berhenti di $(z-a)^{-m}$ ¦ Stops at $(z-a)^{-m}$ | Kutub orde $m$ ¦ Pole of order $m$ | $\lvert f\rvert\to\infty$ |
| Tidak pernah berhenti ¦ Never ends | Esensial ¦ Essential | Mendekati nilai apa saja ¦ Comes near any value |
. Kutub orde 1 disebut kutub **sederhana**. Titik yang bisa dihapus hanyalah sebuah lubang yang bisa ditambal: $\frac{\sin z}z$ tidak ditentukan di 0, tetapi dengan nilai 1 di sana ia analitik. ¦ A pole of order 1 is called a **simple** pole. A removable point is only a hole that can be patched: $\frac{\sin z}z$ is not defined at 0, but with the value 1 there it is analytic.
{! (Riemann) Kalau $f$ analitik dan terbatas di $0<|z-a|<R$, maka titik singular $a$ bisa dihapus: ada satu nilai $f(a)$ yang membuat $f$ analitik di $a$ juga. ¦ (Riemann) If $f$ is analytic and bounded on $0<|z-a|<R$, then the singular point $a$ is removable: there is one value $f(a)$ that makes $f$ analytic at $a$ as well.
. **Asumsi:** ada sebuah $M$ dengan $|f|\le M$ di sekitar $a$. ¦ **Assumption:** there is an $M$ with $|f|\le M$ around $a$.
. **Langkah 1: taksir koefisien negatifnya.** Untuk $n\ge1$ taksiran ML di lingkaran berjari-jari $\rho$ memberi $|c_{-n}|\le M\rho^n$. ¦ **Step 1: estimate the negative coefficients.** For $n\ge1$ the ML estimate on a circle of radius $\rho$ gives $|c_{-n}|\le M\rho^n$.
. **Langkah 2: susutkan lingkarannya.** $\rho$ boleh sekecil apa pun, dan $c_{-n}$ tidak bergantung padanya. Jadi $c_{-n}=0$. Yang tersisa adalah deret Taylor, dan $f(a)=c_0$. $\blacksquare$ ¦ **Step 2: shrink the circle.** $\rho$ may be as small as we like, and $c_{-n}$ does not depend on it. So $c_{-n}=0$. What is left is a Taylor series, and $f(a)=c_0$. $\blacksquare$
. **Batas berlakunya:** di garis real ini salah. $\sin\frac1x$ terbatas di sekitar 0, tetapi tidak bisa ditambal. Di bidang kompleks $\sin\frac1z$ memang tidak terbatas. ¦ **Where it stops:** on the real line this is false. $\sin\frac1x$ is bounded around 0, but it cannot be patched. In the complex plane $\sin\frac1z$ is indeed not bounded.
}
{= Tentukan jenis titik singular di 0 untuk $\frac{1-\cos z}{z^2}$, $\frac{e^z}{z^3}$ dan $e^{1/z}$, dan koefisien $c_{-1}$ masing-masing. ¦ Find the kind of singular point at 0 for $\frac{1-\cos z}{z^2}$, $\frac{e^z}{z^3}$ and $e^{1/z}$, and the coefficient $c_{-1}$ of each.
. **Yang pertama:** $\frac12-\frac{z^2}{24}+\dots$. Tidak ada pangkat negatif, jadi titiknya bisa dihapus, dan $c_{-1}=0$. ¦ **The first:** $\frac12-\frac{z^2}{24}+\dots$. There are no negative powers, so the point is removable, and $c_{-1}=0$.
. **Yang kedua:** $z^{-3}+z^{-2}+\frac12z^{-1}+\dots$. Ini kutub orde 3, dan $c_{-1}=\frac12$. ¦ **The second:** $z^{-3}+z^{-2}+\frac12z^{-1}+\dots$. This is a pole of order 3, and $c_{-1}=\frac12$.
. **Yang ketiga:** $1+z^{-1}+\frac1{2!}z^{-2}+\dots$. Pangkat negatifnya tidak berhenti, jadi titiknya esensial, dan $c_{-1}=1$. ¦ **The third:** $1+z^{-1}+\frac1{2!}z^{-2}+\dots$. The negative powers do not end, so the point is essential, and $c_{-1}=1$.
}
# Ringkasan ¦ Summary
| Istilah ¦ Term | Artinya ¦ Meaning |
| Deret Taylor ¦ Taylor series | $c_n=\frac{f^{(n)}(a)}{n!}$, untuk $n\ge0$ ¦ $c_n=\frac{f^{(n)}(a)}{n!}$, for $n\ge0$ |
| Jari-jari konvergensi ¦ Radius of convergence | Jarak ke titik singular terdekat ¦ Distance to the nearest singular point |
| Deret Laurent ¦ Laurent series | Juga pangkat negatif, berlaku di sebuah cincin ¦ Negative powers too, valid on a ring |
| Kutub orde $m$ ¦ Pole of order $m$ | Pangkat terendahnya $-m$ ¦ The lowest power is $-m$ |
| $c_{-1}$ | Koefisien yang menentukan integral di sekitar $a$ ¦ The coefficient that fixes the integral around $a$ |
# Tantangan ¦ Challenges
{ **Fibonacci.** Bilangan Fibonacci adalah $F_0=0$, $F_1=1$ dan $F_{n+2}=F_{n+1}+F_n$. Deretnya $F(z)=\sum F_nz^n=\frac z{1-z-z^2}$. Cari jari-jari konvergensinya, dan pakai itu untuk menjelaskan mengapa $\frac{F_{n+1}}{F_n}\to1.618$. ¦ **Fibonacci.** The Fibonacci numbers are $F_0=0$, $F_1=1$ and $F_{n+2}=F_{n+1}+F_n$. Their series is $F(z)=\sum F_nz^n=\frac z{1-z-z^2}$. Find its radius of convergence, and use it to explain why $\frac{F_{n+1}}{F_n}\to1.618$.
. **Titik singularnya.** Akar $1-z-z^2$ adalah $\frac{-1\pm\sqrt5}2$, yaitu $0.618$ dan $-1.618$. Jadi $R=0.618=\frac1\varphi$, dengan $\varphi=1.618$. ¦ **The singular points.** The roots of $1-z-z^2$ are $\frac{-1\pm\sqrt5}2$, that is $0.618$ and $-1.618$. So $R=0.618=\frac1\varphi$, with $\varphi=1.618$.
. **Pecahan parsial.** Kutub yang terdekat memberi suku $\frac{\varphi^n}{\sqrt5}$. Kutub yang lain memberi $-\frac{(-0.618)^n}{\sqrt5}$, yang menuju 0. Jadi perbandingan dua bilangan berurutan menuju $\varphi$. ¦ **Partial fractions.** The nearest pole gives the term $\frac{\varphi^n}{\sqrt5}$. The other pole gives $-\frac{(-0.618)^n}{\sqrt5}$, which tends to 0. So the ratio of two successive numbers tends to $\varphi$.
. **Umumnya** titik singular yang terdekat menentukan pertumbuhan koefisien, sama seperti kutub menentukan peluruhan sebuah sinyal. $\blacksquare$ ¦ **In general** the nearest singular point sets the growth of the coefficients, just as the poles set the decay of a signal. $\blacksquare$
}
{ **Bernoulli.** Berapa jari-jari konvergensi deret Taylor $\frac z{e^z-1}$ di sekitar 0? Mengapa selain $-\frac z2$ tidak ada pangkat ganjil di dalamnya? ¦ **Bernoulli.** What is the radius of convergence of the Taylor series of $\frac z{e^z-1}$ around 0? Why does it contain no odd powers except $-\frac z2$?
. **Jari-jarinya.** $e^z=1$ di $z=2\pi ik$. Di 0 titiknya bisa dihapus, dengan nilai 1. Yang terdekat berikutnya $\pm2\pi i$, jadi $R=2\pi$. ¦ **The radius.** $e^z=1$ at $z=2\pi ik$. At 0 the point is removable, with the value 1. The next nearest are $\pm2\pi i$, so $R=2\pi$.
. **Pangkatnya.** $\frac z{e^z-1}+\frac z2=\frac z2\cdot\frac{e^z+1}{e^z-1}=\frac z2\coth\frac z2$. Fungsi ini genap, karena $\coth$ ganjil. $\blacksquare$ ¦ **The powers.** $\frac z{e^z-1}+\frac z2=\frac z2\cdot\frac{e^z+1}{e^z-1}=\frac z2\coth\frac z2$. This function is even, because $\coth$ is odd. $\blacksquare$
}
{ **Casorati-Weierstrass.** $a$ sebuah titik esensial dari $f$. Buktikan bahwa di setiap cakram kecil di sekitar $a$ nilai $f$ mendekati **setiap** bilangan $w$ sedekat apa pun. ¦ **Casorati-Weierstrass.** $a$ is an essential point of $f$. Prove that on every small disc around $a$ the values of $f$ come as close as you like to **every** number $w$.
. **Andaikan tidak.** Maka ada $w$, $\delta>0$ dan $R$ dengan $|f-w|\ge\delta$ untuk $0<|z-a|<R$. Jadi $g=\frac1{f-w}$ terbatas, dan menurut Riemann ia bisa dilanjutkan ke $a$. ¦ **Suppose not.** Then there are $w$, $\delta>0$ and $R$ with $|f-w|\ge\delta$ for $0<|z-a|<R$. So $g=\frac1{f-w}$ is bounded, and by Riemann it can be extended to $a$.
. **Kembali ke $f$.** $f=w+\frac1g$. Kalau $g(a)\ne0$, $f$ terbatas di sekitar $a$. Kalau $g$ punya nol berorde $m$ di $a$, $f$ punya kutub orde $m$. Dua-duanya bukan titik esensial. $\blacksquare$ ¦ **Back to $f$.** $f=w+\frac1g$. If $g(a)\ne0$, $f$ is bounded around $a$. If $g$ has a zero of order $m$ at $a$, $f$ has a pole of order $m$. Neither is an essential point. $\blacksquare$
}
? Berapa jari-jari konvergensi deret Taylor $\frac1{z^2-6z+25}$ di sekitar $z=0$? ¦ What is the radius of convergence of the Taylor series of $\frac1{z^2-6z+25}$ around $z=0$?
+ 5
- 3
- 4
- 25
^ Kutubnya $3\pm4i$, dan keduanya berjarak 5 dari 0. ¦ The poles are $3\pm4i$, and both lie at distance 5 from 0.
? Berapa jari-jari konvergensi deret Taylor $\tan z$ di sekitar $z=0$? ¦ What is the radius of convergence of the Taylor series of $\tan z$ around $z=0$?
+ $\frac\pi2$
- $\pi$
- 1
- Tak hingga ¦ Infinite
^ Nol terdekat dari $\cos z$ adalah $\pm\frac\pi2$. ¦ The nearest zeros of $\cos z$ are $\pm\frac\pi2$.
? Titik singular jenis apa yang dimiliki $\frac{\sin z}{z^4}$ di 0? ¦ What kind of singular point does $\frac{\sin z}{z^4}$ have at 0?
+ Kutub orde 3 ¦ A pole of order 3
- Kutub orde 4 ¦ A pole of order 4
- Titik yang bisa dihapus ¦ A removable point
- Titik esensial ¦ An essential point
^ Deretnya $z^{-3}-\frac16z^{-1}+\dots$, karena $\sin z$ sendiri mulai dengan $z$. ¦ Its series is $z^{-3}-\frac16z^{-1}+\dots$, because $\sin z$ itself starts with $z$.
? Berapa koefisien $z^{-1}$ dari $z^2e^{1/z}$? ¦ What is the coefficient of $z^{-1}$ in $z^2e^{1/z}$?
+ $\frac16$
- $\frac12$
- 1
- 0
^ Ia berasal dari suku $z^2\cdot\frac1{3!\,z^3}$. ¦ It comes from the term $z^2\cdot\frac1{3!\,z^3}$.
? Apa deret $\frac1{z-3}$ yang berlaku untuk $|z|>3$? ¦ Which series of $\frac1{z-3}$ is valid for $|z|>3$?
+ $\sum_{n\ge1}3^{n-1}z^{-n}$
- $-\sum_{n\ge0}\frac{z^n}{3^{n+1}}$
- $\sum_{n\ge0}3^nz^n$
- $\sum_{n\ge1}3^nz^{-n}$
^ Tulis $\frac1z\cdot\frac1{1-3/z}$ dan pakai deret geometri dengan rasio $\frac3z$. ¦ Write $\frac1z\cdot\frac1{1-3/z}$ and use the geometric series with ratio $\frac3z$.
? $f$ analitik dan terbatas di $0<|z|<1$. Apa yang pasti benar? ¦ $f$ is analytic and bounded on $0<|z|<1$. What must be true?
+ $\lim_{z\to0}f(z)$ ada ¦ $\lim_{z\to0}f(z)$ exists
- $f$ konstan ¦ $f$ is constant
- $f$ punya kutub di 0 ¦ $f$ has a pole at 0
- $\lim_{z\to0}f(z)=0$ ¦ The limit $\lim_{z\to0}f(z)$ equals 0
^ Menurut teorema Riemann titik 0 bisa dihapus. ¦ By Riemann’s theorem the point 0 is removable.
`),
lesson('vk-residu', 'vk-residu', 'Teorema residu ¦ The residue theorem', 'Bab ini menjelaskan bagaimana integral sekali putar ditentukan oleh satu koefisien dari setiap titik singular di dalamnya, dan bagaimana hal itu menyelesaikan integral real yang sulit. ¦ This chapter explains how an integral over one loop is fixed by one coefficient from each singular point inside, and how that solves hard real integrals.', String.raw`
. Integral real seperti $\int_{-\infty}^\infty\frac{dx}{1+x^4}$ bisa dihitung dengan antiturunan, tetapi pekerjaannya panjang. Integral sepanjang kurva tertutup jauh lebih murah: tidak perlu antiturunan sama sekali. Bab ini menunjukkan caranya, lalu mengubah integral real menjadi integral seperti itu. ¦ A real integral such as $\int_{-\infty}^\infty\frac{dx}{1+x^4}$ can be done with an antiderivative, but it is a lot of work. An integral around a closed curve is much cheaper: no antiderivative is needed at all. This chapter shows how, and then turns real integrals into integrals of that kind.
: Residu ¦ Residue :: $\operatorname{Res}_af$, koefisien $c_{-1}$ dari [deret Laurent](#/math/lessons/vk-deret) $f$ di sekitar titik singular $a$. ¦ $\operatorname{Res}_af$, the coefficient $c_{-1}$ of the [Laurent series](#/math/lessons/vk-deret) of $f$ around the singular point $a$.
. Namanya berarti "yang tersisa". Kalau deret itu diintegralkan sekali mengelilingi $a$, semua suku hilang kecuali $\frac{c_{-1}}{z-a}$. ¦ The name means "what is left over". If the series is integrated once around $a$, all terms vanish except $\frac{c_{-1}}{z-a}$.
# Teorema dan cara menghitungnya ¦ The theorem and how to compute with it
{! Kalau $f$ analitik di kurva tertutup $C$ dan di dalamnya, kecuali di titik-titik $a_1,\dots,a_k$ di dalam $C$, maka $\oint_Cf\,dz=2\pi i\sum_j\operatorname{Res}_{a_j}f$. ¦ If $f$ is analytic on a closed curve $C$ and inside it, except at points $a_1,\dots,a_k$ inside $C$, then $\oint_Cf\,dz=2\pi i\sum_j\operatorname{Res}_{a_j}f$.
. **Asumsi:** banyaknya titik singular berhingga, semuanya terisolasi, dan tidak ada yang terletak di $C$. ¦ **Assumption:** the number of singular points is finite, all of them are isolated, and none lies on $C$.
. **Langkah 1: susutkan konturnya.** Menurut [teorema deformasi](#/math/lessons/vk-cauchy) $C$ boleh diganti dengan lingkaran-lingkaran kecil, satu di sekitar setiap $a_j$. ¦ **Step 1: shrink the contour.** By the [deformation theorem](#/math/lessons/vk-cauchy) $C$ may be replaced by small circles, one around each $a_j$.
. **Langkah 2: masukkan deretnya.** Di setiap lingkaran integralkan deret Laurent suku demi suku. $\oint c_n(z-a_j)^n\,dz=0$ kecuali untuk $n=-1$, yang memberi $2\pi ic_{-1}$. $\blacksquare$ ¦ **Step 2: insert the series.** On each circle integrate the Laurent series term by term. $\oint c_n(z-a_j)^n\,dz=0$ except for $n=-1$, which gives $2\pi ic_{-1}$. $\blacksquare$
. **Batas berlakunya:** akar dan logaritma tidak termasuk kalau [potongannya](#/math/lessons/vk-bidang) masuk ke dalam $C$. Titik-titik di sebuah potongan tidak terisolasi. ¦ **Where it stops:** roots and logarithms are not covered if their [cut](#/math/lessons/vk-bidang) runs into $C$. The points of a cut are not isolated.
}
. Jadi semua pekerjaan sekarang adalah menghitung residu. Untuk kutub ada dua rumus yang tidak memerlukan deretnya. ¦ So all the work is now computing residues. For poles there are two formulas that do not need the series.
{! Kutub sederhana dari $f=\frac pq$ dengan $q(a)=0$ dan $q'(a)\ne0$ punya $\operatorname{Res}_af=\frac{p(a)}{q'(a)}$. Kutub orde $m$ punya $\operatorname{Res}_af=\frac1{(m-1)!}\lim_{z\to a}\frac{d^{m-1}}{dz^{m-1}}\left[(z-a)^mf(z)\right]$. ¦ A simple pole of $f=\frac pq$ with $q(a)=0$ and $q'(a)\ne0$ has $\operatorname{Res}_af=\frac{p(a)}{q'(a)}$. A pole of order $m$ has $\operatorname{Res}_af=\frac1{(m-1)!}\lim_{z\to a}\frac{d^{m-1}}{dz^{m-1}}\left[(z-a)^mf(z)\right]$.
. **Asumsi:** $p$ dan $q$ analitik di sekitar $a$, dan orde kutubnya paling tinggi $m$. ¦ **Assumption:** $p$ and $q$ are analytic around $a$, and the order of the pole is at most $m$.
. **Langkah 1: kutub orde $m$.** $(z-a)^mf=c_{-m}+c_{-m+1}(z-a)+\dots+c_{-1}(z-a)^{m-1}+\dots$. Turunkan $m-1$ kali dan biarkan $z\to a$. Yang tersisa $(m-1)!\,c_{-1}$. ¦ **Step 1: a pole of order $m$.** $(z-a)^mf=c_{-m}+c_{-m+1}(z-a)+\dots+c_{-1}(z-a)^{m-1}+\dots$. Differentiate $m-1$ times and let $z\to a$. What is left is $(m-1)!\,c_{-1}$.
. **Langkah 2: kutub sederhana.** Dengan $m=1$, ambil limit dari $(z-a)\frac pq$. Karena $q(a)=0$, pembagi $\frac{q(z)}{z-a}=\frac{q(z)-q(a)}{z-a}$ menuju $q'(a)$. $\blacksquare$ ¦ **Step 2: a simple pole.** With $m=1$, take the limit of $(z-a)\frac pq$. Because $q(a)=0$, the divisor $\frac{q(z)}{z-a}=\frac{q(z)-q(a)}{z-a}$ tends to $q'(a)$. $\blacksquare$
. **Artinya.** Ini persis pecahan parsial yang dipakai di [transformasi Laplace](#/math/lessons/pd-laplace): koefisien $\frac1{s-a}$ adalah residunya. ¦ **What it means.** These are exactly the partial fractions used in the [Laplace transform](#/math/lessons/pd-laplace): the coefficient of $\frac1{s-a}$ is the residue.
. **Batas berlakunya:** untuk titik esensial tidak ada rumus seperti ini. Di sana deretnya harus dituliskan. ¦ **Where it stops:** for an essential point there is no such formula. There the series must be written out.
}
# Integral real lewat kontur ¦ Real integrals through contours
. Jenis pertama adalah integral sinus dan kosinus selama satu putaran penuh. Di sini lingkaran satuannya sudah tersedia. ¦ The first kind is an integral of sines and cosines over one full turn. Here the unit circle is already given.
{= Buktikan $\int_0^{2\pi}\frac{d\theta}{a+b\cos\theta}=\frac{2\pi}{\sqrt{a^2-b^2}}$ untuk $a>|b|>0$. ¦ Show that $\int_0^{2\pi}\frac{d\theta}{a+b\cos\theta}=\frac{2\pi}{\sqrt{a^2-b^2}}$ for $a>|b|>0$.
. **Ganti variabel.** Dengan $z=e^{i\theta}$ didapat $\cos\theta=\frac12\left(z+\frac1z\right)$ dan $d\theta=\frac{dz}{iz}$. Integralnya menjadi $\frac2i\oint\frac{dz}{bz^2+2az+b}$. ¦ **Change the variable.** With $z=e^{i\theta}$ we get $\cos\theta=\frac12\left(z+\frac1z\right)$ and $d\theta=\frac{dz}{iz}$. The integral becomes $\frac2i\oint\frac{dz}{bz^2+2az+b}$.
. **Kutub di dalam.** Hasil kali kedua akar penyebutnya 1, jadi tepat satu yang terletak di dalam lingkaran, $z_1=\frac{-a+\sqrt{a^2-b^2}}b$. Residunya $\frac1{2bz_1+2a}=\frac1{2\sqrt{a^2-b^2}}$. ¦ **The pole inside.** The product of the two roots of the denominator is 1, so exactly one lies inside the circle, $z_1=\frac{-a+\sqrt{a^2-b^2}}b$. Its residue is $\frac1{2bz_1+2a}=\frac1{2\sqrt{a^2-b^2}}$.
. **Hasilnya.** $\frac2i\cdot2\pi i\cdot\frac1{2\sqrt{a^2-b^2}}=\frac{2\pi}{\sqrt{a^2-b^2}}$. Untuk $b\to0$ ini menjadi $\frac{2\pi}a$, seperti seharusnya. ¦ **The result.** $\frac2i\cdot2\pi i\cdot\frac1{2\sqrt{a^2-b^2}}=\frac{2\pi}{\sqrt{a^2-b^2}}$. For $b\to0$ this becomes $\frac{2\pi}a$, as it should.
}
. Jenis kedua adalah integral sepanjang seluruh garis real. Garis itu bukan kurva tertutup, jadi kita menutupnya sendiri. ¦ The second kind is an integral along the whole real line. The line is not a closed curve, so we close it ourselves.
* Integralkan dulu dari $-R$ ke $R$, dan kembali lewat setengah lingkaran di atas dengan jari-jari $R$. ¦ First integrate from $-R$ to $R$, and return along the half circle above, of radius $R$.
* Periksa busurnya. Kalau $f$ rasional dan derajat penyebutnya paling sedikit 2 lebih besar daripada pembilangnya, maka $|f|\le\frac K{R^2}$ di busur, dengan $K$ sebuah konstanta. Jadi sumbangannya paling besar $\pi R\cdot\frac K{R^2}\to0$. ¦ Check the arc. If $f$ is rational and the degree of its denominator is at least 2 more than that of its numerator, then $|f|\le\frac K{R^2}$ on the arc, with $K$ a constant. So it contributes at most $\pi R\cdot\frac K{R^2}\to0$.
* Yang tersisa adalah $2\pi i$ kali jumlah residu di setengah bidang atas. ¦ What remains is $2\pi i$ times the sum of the residues in the upper half plane.
{= Hitung $\int_{-\infty}^\infty\frac{dx}{1+x^4}$. ¦ Compute $\int_{-\infty}^\infty\frac{dx}{1+x^4}$.
. **Kutubnya.** Di setengah bidang atas $z^4=-1$ punya dua akar, $a=e^{i\pi/4}$ dan $a=e^{3i\pi/4}$. ¦ **The poles.** In the upper half plane $z^4=-1$ has two roots, $a=e^{i\pi/4}$ and $a=e^{3i\pi/4}$.
. **Residunya.** $\frac1{4a^3}=\frac a{4a^4}=-\frac a4$. Jumlah kedua akar itu $i\sqrt2$, jadi jumlah residunya $-\frac{i\sqrt2}4$. ¦ **The residues.** $\frac1{4a^3}=\frac a{4a^4}=-\frac a4$. The sum of the two roots is $i\sqrt2$, so the sum of the residues is $-\frac{i\sqrt2}4$.
. **Hasilnya.** $2\pi i\cdot\left(-\frac{i\sqrt2}4\right)=\frac\pi{\sqrt2}=2.221$. ¦ **The result.** $2\pi i\cdot\left(-\frac{i\sqrt2}4\right)=\frac\pi{\sqrt2}=2.221$.
}
& vk-busur Untuk $\frac1{1+z^2}$: integral di garis $[-R,R]$, di busurnya, dan batas ML untuk busur itu. Jumlah dua yang pertama selalu $\pi$ begitu $R>1$. ¦ For $\frac1{1+z^2}$: the integral along $[-R,R]$, along the arc, and the ML bound for the arc. The first two always add up to $\pi$ once $R>1$.
# Jumlah semua residu ¦ The sum of all residues
. Untuk fungsi rasional ada sebuah pemeriksaan yang murah: jumlah semua residunya bisa dibaca dari perilaku $f$ yang jauh sekali dari 0. ¦ For rational functions there is a cheap check: the sum of all residues can be read from the behaviour of $f$ very far from 0.
{! Kalau $f$ rasional dan $zf(z)\to k$ untuk $|z|\to\infty$, maka jumlah semua residunya $k$. ¦ If $f$ is rational and $zf(z)\to k$ as $|z|\to\infty$, then the sum of all its residues is $k$.
. **Asumsi:** derajat penyebut paling sedikit satu lebih besar daripada pembilang. Kalau bedanya dua atau lebih, $k=0$. ¦ **Assumption:** the degree of the denominator is at least one more than that of the numerator. If the difference is two or more, $k=0$.
. **Langkah 1: lingkaran besar.** Ambil $|z|=R$ yang memuat semua kutub. Di sana $f=\frac kz$ ditambah sebuah sisa yang paling besar $\frac K{R^2}$. Jadi $\oint f\,dz=2\pi ik$ ditambah sisa yang paling besar $\frac{2\pi K}R$. ¦ **Step 1: a large circle.** Take $|z|=R$ containing all poles. There $f=\frac kz$ plus a rest of at most $\frac K{R^2}$. So $\oint f\,dz=2\pi ik$ plus a rest of at most $\frac{2\pi K}R$.
. **Langkah 2: jari-jarinya tidak penting.** Menurut teorema residu integral itu tidak bergantung pada $R$. Dengan $R\to\infty$ nilainya tepat $2\pi ik$. $\blacksquare$ ¦ **Step 2: the radius does not matter.** By the residue theorem the integral does not depend on $R$. Letting $R\to\infty$, its value is exactly $2\pi ik$. $\blacksquare$
. **Artinya.** Residu terakhir dari sebuah pecahan parsial didapat gratis. Untuk transformasi Laplace, $k=\lim_{s\to\infty}sF(s)=f(0^+)$. Itu teorema nilai awal. ¦ **What it means.** The last residue of a partial-fraction expansion comes free. For Laplace transforms, $k=\lim_{s\to\infty}sF(s)=f(0^+)$. That is the initial value theorem.
. **Batas berlakunya:** $\frac{z^2}{z-1}$ tidak menuju 0 di kejauhan, jadi aturan ini tidak berlaku untuknya. Bagi dulu polinomnya. ¦ **Where it stops:** $\frac{z^2}{z-1}$ does not tend to 0 far away, so this rule does not apply to it. Divide out the polynomial first.
}
# Ringkasan ¦ Summary
| Hasil ¦ Result | Syaratnya ¦ Condition |
| $\oint_Cf\,dz=2\pi i\sum\operatorname{Res}$ | Titik singular yang terisolasi di dalam $C$ ¦ Isolated singular points inside $C$ |
| $\operatorname{Res}_a\frac pq=\frac{p(a)}{q'(a)}$ | Kutub sederhana ¦ Simple pole |
| $\int_{-\infty}^\infty f\,dx=2\pi i\sum_{\text{Im}>0}\operatorname{Res}$ | Derajat penyebut paling sedikit 2 lebih besar ¦ Degree of the denominator at least 2 higher |
| $z=e^{i\theta}$ | Untuk integral satu putaran dari $\sin$ dan $\cos$ ¦ For integrals of $\sin$ and $\cos$ over one turn |
| $\sum\operatorname{Res}=\lim zf(z)$ | Fungsi rasional, semua kutub ¦ Rational function, all poles |
# Tantangan ¦ Challenges
{ **Sebuah irisan.** Buktikan $\int_0^\infty\frac{dx}{1+x^n}=\frac{\pi/n}{\sin(\pi/n)}$ untuk $n\ge2$ yang bulat. ¦ **A wedge.** Prove $\int_0^\infty\frac{dx}{1+x^n}=\frac{\pi/n}{\sin(\pi/n)}$ for whole $n\ge2$.
. **Pilih kontur yang cocok.** Pakai irisan lingkaran dengan sudut $\frac{2\pi}n$. Di sinar kedua $z=xe^{2\pi i/n}$, jadi $z^n=x^n$, dan sumbangannya $-e^{2\pi i/n}I$. Busurnya hilang karena $n\ge2$. ¦ **Choose a contour that fits.** Use a wedge of a circle with angle $\frac{2\pi}n$. On the second ray $z=xe^{2\pi i/n}$, so $z^n=x^n$, and its contribution is $-e^{2\pi i/n}I$. The arc vanishes because $n\ge2$.
. **Satu kutub.** Di dalam irisan hanya ada $a=e^{i\pi/n}$, dengan residu $\frac1{na^{n-1}}=-\frac an$. Jadi $\left(1-e^{2\pi i/n}\right)I=-\frac{2\pi i}ne^{i\pi/n}$. ¦ **One pole.** Inside the wedge there is only $a=e^{i\pi/n}$, with the residue $\frac1{na^{n-1}}=-\frac an$. So $\left(1-e^{2\pi i/n}\right)I=-\frac{2\pi i}ne^{i\pi/n}$.
. **Selesaikan.** Bagi dengan $-e^{i\pi/n}$: $2i\sin\frac\pi n\cdot I=\frac{2\pi i}n$. $\blacksquare$ ¦ **Finish.** Divide by $-e^{i\pi/n}$: $2i\sin\frac\pi n\cdot I=\frac{2\pi i}n$. $\blacksquare$
}
{ **Soal Basel.** Pakai $f=\frac{\pi\cot\pi z}{z^2}$ di sebuah persegi yang besar untuk membuktikan $\sum_{n\ge1}\frac1{n^2}=\frac{\pi^2}6$. ¦ **The Basel problem.** Use $f=\frac{\pi\cot\pi z}{z^2}$ on a large square to prove $\sum_{n\ge1}\frac1{n^2}=\frac{\pi^2}6$.
. **Residunya.** $\pi\cot\pi z$ punya residu 1 di setiap bilangan bulat, jadi $f$ punya residu $\frac1{n^2}$ di $n\ne0$. Di sekitar 0 berlaku $\pi\cot\pi z=\frac1z-\frac{\pi^2z}3-\dots$, jadi residu $f$ di sana $-\frac{\pi^2}3$. ¦ **The residues.** $\pi\cot\pi z$ has residue 1 at every whole number, so $f$ has residue $\frac1{n^2}$ at $n\ne0$. Around 0 we have $\pi\cot\pi z=\frac1z-\frac{\pi^2z}3-\dots$, so the residue of $f$ there is $-\frac{\pi^2}3$.
. **Pinggirnya.** Di persegi dengan titik sudut $\left(N+\frac12\right)(\pm1\pm i)$ berlaku $|\cot\pi z|\le2$. Besarnya $f$ di sana sebanding dengan $\frac1{N^2}$ dan panjangnya dengan $N$, jadi integralnya menuju 0. ¦ **The edge.** On the square with corners $\left(N+\frac12\right)(\pm1\pm i)$ we have $|\cot\pi z|\le2$. The size of $f$ there goes as $\frac1{N^2}$ and the length as $N$, so the integral tends to 0.
. **Selesaikan.** Jumlah semua residu nol: $2\sum_{n\ge1}\frac1{n^2}-\frac{\pi^2}3=0$. $\blacksquare$ ¦ **Finish.** The sum of all residues is zero: $2\sum_{n\ge1}\frac1{n^2}-\frac{\pi^2}3=0$. $\blacksquare$
}
{ **Pangkat genap dari kosinus.** Hitung $\frac1{2\pi}\int_0^{2\pi}\cos^{2n}\theta\,d\theta$. Dari hasilnya cari nilai efektif (RMS) dari $\cos^2\theta$, yaitu akar dari rata-rata kuadratnya. ¦ **Even powers of the cosine.** Compute $\frac1{2\pi}\int_0^{2\pi}\cos^{2n}\theta\,d\theta$. From the result find the RMS value of $\cos^2\theta$, that is the root of the mean of its square.
. **Suku konstannya.** Dengan $z=e^{i\theta}$ integralnya $\frac1{2\pi i}\oint\frac1{4^n}\left(z+\frac1z\right)^{2n}\frac{dz}z$. Residunya adalah suku konstan dari $\frac1{4^n}\left(z+\frac1z\right)^{2n}$, yaitu $\frac1{4^n}\binom{2n}n$. ¦ **The constant term.** With $z=e^{i\theta}$ the integral is $\frac1{2\pi i}\oint\frac1{4^n}\left(z+\frac1z\right)^{2n}\frac{dz}z$. The residue is the constant term of $\frac1{4^n}\left(z+\frac1z\right)^{2n}$, which is $\frac1{4^n}\binom{2n}n$.
. **Nilai efektifnya.** Untuk $n=2$ rata-rata $\cos^4\theta$ adalah $\frac6{16}$. Jadi RMS dari $\cos^2\theta$ sama dengan $\sqrt{\frac6{16}}=0.612$. $\blacksquare$ ¦ **The RMS value.** For $n=2$ the mean of $\cos^4\theta$ is $\frac6{16}$. So the RMS of $\cos^2\theta$ equals $\sqrt{\frac6{16}}=0.612$. $\blacksquare$
}
? Berapa $\operatorname{Res}_{z=0}\frac{\cos z}{z^3}$? ¦ What is $\operatorname{Res}_{z=0}\frac{\cos z}{z^3}$?
+ $-\frac12$
- 0
- 1
- $\frac12$
^ Deretnya $z^{-3}-\frac12z^{-1}+\dots$. ¦ The series is $z^{-3}-\frac12z^{-1}+\dots$.
? Berapa $\oint_{|z|=2}\frac{dz}{z^2+1}$? ¦ What is $\oint_{|z|=2}\frac{dz}{z^2+1}$?
+ 0
- $\pi$
- $2\pi i$
- $\pi i$
^ Residunya $\frac1{2i}$ di $i$ dan $-\frac1{2i}$ di $-i$, dan keduanya di dalam. ¦ The residues are $\frac1{2i}$ at $i$ and $-\frac1{2i}$ at $-i$, and both are inside.
? Berapa $\operatorname{Res}_{z=\pi}\frac z{\sin z}$? ¦ What is $\operatorname{Res}_{z=\pi}\frac z{\sin z}$?
+ $-\pi$
- $\pi$
- 1
- 0
^ Rumus $\frac{p(a)}{q'(a)}$ memberi $\frac\pi{\cos\pi}$. ¦ The formula $\frac{p(a)}{q'(a)}$ gives $\frac\pi{\cos\pi}$.
? Berapa $\int_0^{2\pi}\frac{d\theta}{5+4\cos\theta}$? ¦ What is $\int_0^{2\pi}\frac{d\theta}{5+4\cos\theta}$?
+ $\frac{2\pi}3$
- $\frac{2\pi}5$
- $\frac\pi3$
- $\frac{2\pi}9$
^ Akarnya $\sqrt{25-16}=3$. ¦ The root is $\sqrt{25-16}=3$.
? $F(s)=\frac{3s+1}{(s+1)(s+2)(s+5)}$. Berapa jumlah ketiga residunya? ¦ $F(s)=\frac{3s+1}{(s+1)(s+2)(s+5)}$. What is the sum of its three residues?
+ 0
- 3
- 1
- $\frac1{10}$
^ Untuk $s$ yang besar $F\approx\frac3{s^2}$, jadi $sF(s)\to0$. ¦ For large $s$, $F\approx\frac3{s^2}$, so $sF(s)\to0$.
? Mengapa busur atas tidak boleh dibuang untuk $\int\frac{x\,dx}{x^2+1}$? ¦ Why may the upper arc not be dropped for $\int\frac{x\,dx}{x^2+1}$?
+ Di busur $zf\to1$, jadi sumbangannya $\pi i$ dan bukan nol ¦ On the arc $zf\to1$, so it contributes $\pi i$ and not zero
- Karena ada kutub yang terletak di busurnya ¦ Because a pole lies on the arc
- Karena fungsinya ganjil ¦ Because the function is odd
- Karena residunya nol ¦ Because the residue is zero
^ Derajat penyebutnya hanya satu lebih besar daripada pembilangnya. ¦ The degree of the denominator is only one higher than that of the numerator.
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
