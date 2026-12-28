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

lesson('vk-jordan', 'vk-residu', 'Integral Fourier dan lemma Jordan ¦ Fourier integrals and Jordan\'s lemma', 'Bab ini menjelaskan kapan busur besar boleh dibuang untuk integral Fourier, ke arah mana konturnya harus ditutup, dan apa hubungannya dengan sistem yang kausal. ¦ This chapter explains when the large arc may be dropped for Fourier integrals, which way the contour must be closed, and what this has to do with causal systems.', String.raw`
. [Transformasi Fourier](#/signals/lessons/transformasi-fourier) penuh dengan integral berbentuk $\int f(x)e^{i\omega x}\,dx$. Sering $f$ hanya turun seperti $\frac1x$. Maka resep dari [bab tentang residu](#/math/lessons/vk-residu) gagal: taksiran ML untuk busurnya $\pi R\cdot\frac1R=\pi$, dan itu tidak menuju nol. Untungnya eksponensial di dalam integral itu mengecilkan busurnya untuk kita. ¦ The [Fourier transform](#/signals/lessons/transformasi-fourier) is full of integrals of the form $\int f(x)e^{i\omega x}\,dx$. Often $f$ falls only like $\frac1x$. Then the recipe from the [chapter on residues](#/math/lessons/vk-residu) fails: the ML estimate for the arc is $\pi R\cdot\frac1R=\pi$, and that does not go to zero. Fortunately the exponential in the integral shrinks the arc for us.
# Lemma Jordan ¦ Jordan's lemma
. Tulis $z=x+iy$. Maka $|e^{i\omega z}|=e^{-\omega y}$. Untuk $\omega>0$ besarnya mengecil dengan cepat ke atas, dan membesar ke bawah. ¦ Write $z=x+iy$. Then $|e^{i\omega z}|=e^{-\omega y}$. For $\omega>0$ its size falls quickly upwards, and grows downwards.
{! Sebut $M_R$ nilai terbesar $|f|$ di setengah lingkaran atas $|z|=R$. Kalau $M_R\to0$ dan $\omega>0$, maka integral $f(z)e^{i\omega z}$ di setengah lingkaran itu menuju 0 untuk $R\to\infty$. ¦ Call $M_R$ the largest value of $|f|$ on the upper half circle $|z|=R$. If $M_R\to0$ and $\omega>0$, then the integral of $f(z)e^{i\omega z}$ on that half circle tends to 0 as $R\to\infty$.
. **Asumsi:** $\omega>0$. Tidak perlu tahu seberapa cepat $M_R$ menuju 0. ¦ **Assumption:** $\omega>0$. How fast $M_R$ tends to 0 does not matter.
. **Langkah 1: besar eksponensialnya.** Di busur $y=R\sin\theta$, jadi $|e^{i\omega z}|=e^{-\omega R\sin\theta}$. ¦ **Step 1: the size of the exponential.** On the arc $y=R\sin\theta$, so $|e^{i\omega z}|=e^{-\omega R\sin\theta}$.
. **Langkah 2: sebuah batas untuk sinusnya.** Antara 0 dan $\frac\pi2$ grafik sinus cekung ke bawah, jadi ia terletak di atas tali busurnya: $\sin\theta\ge\frac{2\theta}\pi$. ¦ **Step 2: a bound for the sine.** Between 0 and $\frac\pi2$ the graph of the sine is concave, so it lies above its chord: $\sin\theta\ge\frac{2\theta}\pi$.
. **Langkah 3: integralkan.** Kedua perempat lingkaran memberi hal yang sama, jadi besar integralnya paling banyak ¦ **Step 3: integrate.** Both quarter circles give the same, so the size of the integral is at most
= 2M_RR\int_0^{\pi/2}e^{-2\omega R\theta/\pi}\,d\theta\le2M_RR\cdot\frac\pi{2\omega R}=\frac{\pi M_R}\omega\to0\quad\blacksquare
. **Artinya.** Panjang busurnya $\pi R$, tetapi hanya bagian sepanjang kira-kira $\frac1\omega$ di dekat sumbu real yang berpengaruh. Sisanya dipadamkan oleh eksponensialnya. ¦ **What it means.** The arc has length $\pi R$, but only a stretch of about $\frac1\omega$ near the real axis counts. The rest is quenched by the exponential.
. **Batas berlakunya:** untuk $\omega<0$ eksponensialnya meledak di atas. Tutup konturnya di bawah. Untuk $\omega=0$ lemma ini tidak berlaku sama sekali. ¦ **Where it stops:** for $\omega<0$ the exponential blows up above. Close the contour below. For $\omega=0$ the lemma does not apply at all.
}
{= Hitung $\int_{-\infty}^\infty\frac{\cos\omega x}{x^2+b^2}\,dx$ untuk $b,\omega>0$. ¦ Compute $\int_{-\infty}^\infty\frac{\cos\omega x}{x^2+b^2}\,dx$ for $b,\omega>0$.
. **Pakai eksponensial.** Integral itu bagian real dari $\int\frac{e^{i\omega x}}{x^2+b^2}\,dx$. $\cos\omega z$ sendiri tidak boleh dipakai di konturnya, karena ia meledak ke atas dan juga ke bawah. ¦ **Use an exponential.** The integral is the real part of $\int\frac{e^{i\omega x}}{x^2+b^2}\,dx$. $\cos\omega z$ itself may not be used on the contour, because it blows up both upwards and downwards.
. **Tutup di atas.** Di sana hanya ada kutub $z=ib$, dengan residu $\frac{e^{-\omega b}}{2ib}$. ¦ **Close above.** There the only pole is $z=ib$, with the residue $\frac{e^{-\omega b}}{2ib}$.
. **Hasilnya** $2\pi i\cdot\frac{e^{-\omega b}}{2ib}=\frac{\pi e^{-\omega b}}b$. ¦ **The result** is $2\pi i\cdot\frac{e^{-\omega b}}{2ib}=\frac{\pi e^{-\omega b}}b$.
. **Artinya.** Jarak $b$ dari kutub ke sumbu real menjadi laju peluruhan transformasinya. Letak titik singular di satu domain menentukan ekor di domain yang lain. ¦ **What it means.** The distance $b$ from the pole to the real axis becomes the decay rate of the transform. The place of the singular points in one domain sets the tail in the other.
}
# Kutub tepat di garis ¦ A pole right on the line
. Kadang ada kutub di garis integrasinya sendiri. Untuk $\frac{\sin x}x$ tidak ada masalah di 0, tetapi begitu kita ganti sinus itu dengan $e^{iz}$, muncul sebuah kutub di sana. Kita melewatinya lewat sebuah lingkaran kecil. ¦ Sometimes there is a pole on the line of integration itself. For $\frac{\sin x}x$ there is no trouble at 0, but as soon as we replace the sine by $e^{iz}$, a pole appears there. We pass it along a small circle.
: Nilai utama ¦ Principal value :: $\text{PV}\int$, integral dengan selang $(a-\epsilon,a+\epsilon)$ di sekitar kutub $a$ dibuang, lalu $\epsilon\to0$. Selang yang dibuang harus simetris. ¦ $\text{PV}\int$, the integral with the interval $(a-\epsilon,a+\epsilon)$ around the pole $a$ left out, and then $\epsilon\to0$. The interval left out must be symmetric.
{! Lewati sebuah kutub **sederhana** $a$ di sumbu real dengan setengah lingkaran kecil di atasnya, searah jarum jam. Sumbangannya menuju $-\pi i\operatorname{Res}_af$ kalau jari-jarinya menuju 0. ¦ Pass a **simple** pole $a$ on the real axis by a small half circle above it, clockwise. Its contribution tends to $-\pi i\operatorname{Res}_af$ as its radius tends to 0.
. **Asumsi:** kutubnya sederhana. ¦ **Assumption:** the pole is simple.
. **Langkah 1: pisahkan bagian utamanya.** $f=\frac c{z-a}+g(z)$ dengan $c=\operatorname{Res}_af$ dan $g$ yang terbatas. Dengan jari-jari $\epsilon$ sumbangan $g$ paling besar $\pi\epsilon\max|g|\to0$. ¦ **Step 1: separate the principal part.** $f=\frac c{z-a}+g(z)$ with $c=\operatorname{Res}_af$ and a bounded $g$. With radius $\epsilon$ the contribution of $g$ is at most $\pi\epsilon\max|g|\to0$.
. **Langkah 2: setengah putaran.** $\int_\pi^0\frac c{\epsilon e^{i\theta}}\,i\epsilon e^{i\theta}\,d\theta=-\pi ic$. $\blacksquare$ ¦ **Step 2: half a turn.** $\int_\pi^0\frac c{\epsilon e^{i\theta}}\,i\epsilon e^{i\theta}\,d\theta=-\pi ic$. $\blacksquare$
. **Artinya.** Setengah lingkaran memberi setengah dari $2\pi ic$. Jadi nilai utamanya mendapat $\pi i$ kali residu setiap kutub di garis, di samping $2\pi i$ kali residu setiap kutub di atasnya. ¦ **What it means.** Half a circle gives half of $2\pi ic$. So the principal value receives $\pi i$ times the residue of every pole on the line, besides $2\pi i$ times the residue of every pole above it.
. **Batas berlakunya:** untuk kutub berorde lebih tinggi sumbangannya tumbuh seperti $\frac1\epsilon$, dan aturan ini tidak berlaku. ¦ **Where it stops:** for poles of higher order the contribution grows like $\frac1\epsilon$, and this rule does not apply.
}
{= Hitung $\int_{-\infty}^\infty\frac{\sin x}x\,dx$. ¦ Compute $\int_{-\infty}^\infty\frac{\sin x}x\,dx$.
. **Konturnya.** Pakai $\frac{e^{iz}}z$, dan lewati 0 di atasnya. Di dalam kontur tidak ada kutub. Busur besarnya hilang menurut Jordan, dengan $M_R=\frac1R$. ¦ **The contour.** Use $\frac{e^{iz}}z$, and pass above 0. There is no pole inside the contour. The large arc vanishes by Jordan, with $M_R=\frac1R$.
. **Jumlahnya nol.** Residu di 0 adalah 1, jadi $\text{PV}\int\frac{e^{ix}}x\,dx-\pi i=0$. ¦ **The sum is zero.** The residue at 0 is 1, so $\text{PV}\int\frac{e^{ix}}x\,dx-\pi i=0$.
. **Ambil bagian imajinernya.** $\int_{-\infty}^\infty\frac{\sin x}x\,dx=\pi$. ¦ **Take the imaginary part.** $\int_{-\infty}^\infty\frac{\sin x}x\,dx=\pi$.
}
& vk-sinc $\int_0^R\frac{\sin x}xe^{-\epsilon x}dx$ terhadap $R$. Tanpa redaman ia bergoyang lama di sekitar $\frac\pi2$; dengan redaman ia tenang di $\arctan\frac1\epsilon$. ¦ $\int_0^R\frac{\sin x}xe^{-\epsilon x}dx$ against $R$. Without damping it swings around $\frac\pi2$ for a long time; with damping it settles at $\arctan\frac1\epsilon$.
# Kausal berarti kutub di satu sisi ¦ Causal means poles on one side
. Aturan "tutup di atas atau di bawah" punya arti fisis. Sebuah sistem disebut kausal kalau keluarannya tidak mendahului masukannya, jadi kalau [respons impulsnya](#/math/lessons/pd-impuls) $h(t)$ nol untuk $t<0$. ¦ The rule "close above or below" has a physical meaning. A system is called causal if its output does not come before its input, that is if its [impulse response](#/math/lessons/pd-impuls) $h(t)$ is zero for $t<0$.
{! $H(\omega)$ rasional, menuju 0 di kejauhan, dan tidak punya kutub di sumbu real. Maka $h(t)=\frac1{2\pi}\int H(\omega)e^{i\omega t}\,d\omega$ nol untuk semua $t<0$ tepat kalau semua kutub $H$ terletak di setengah bidang **atas** $\omega$. ¦ $H(\omega)$ is rational, tends to 0 far away, and has no poles on the real axis. Then $h(t)=\frac1{2\pi}\int H(\omega)e^{i\omega t}\,d\omega$ is zero for all $t<0$ exactly when all poles of $H$ lie in the **upper** half of the $\omega$ plane.
. **Asumsi:** transformasi baliknya memakai $e^{+i\omega t}$. Dengan $s=i\omega$ setengah bidang atas $\omega$ adalah setengah bidang **kiri** $s$. ¦ **Assumption:** the inverse transform uses $e^{+i\omega t}$. With $s=i\omega$ the upper half of the $\omega$ plane is the **left** half of the $s$ plane.
. **Langkah 1: tutup di bawah.** Untuk $t<0$ busur bawah hilang menurut Jordan. Arahnya searah jarum jam, jadi $h(t)=-i$ kali jumlah residu $He^{i\omega t}$ di bawah. Kalau di sana tidak ada kutub, $h(t)=0$. ¦ **Step 1: close below.** For $t<0$ the lower arc vanishes by Jordan. The direction is clockwise, so $h(t)=-i$ times the sum of the residues of $He^{i\omega t}$ below. If there are no poles there, $h(t)=0$.
. **Langkah 2: kebalikannya.** Setiap kutub $a$ di bawah menyumbang sebuah polinom dalam $t$ kali $e^{iat}$. Eksponensial dengan $a$ yang berbeda bebas linear, jadi jumlahnya tidak mungkin nol untuk semua $t<0$. $\blacksquare$ ¦ **Step 2: the converse.** Every pole $a$ below contributes a polynomial in $t$ times $e^{iat}$. Exponentials with different $a$ are linearly independent, so their sum cannot be zero for all $t<0$. $\blacksquare$
. **Batas berlakunya:** kalau $H$ tidak menuju 0, misalnya $H=1$, di $h$ muncul sebuah [impuls](#/math/lessons/pd-impuls) di $t=0$, dan integral biasa ini tidak konvergen. ¦ **Where it stops:** if $H$ does not tend to 0, for example $H=1$, an [impulse](#/math/lessons/pd-impuls) appears in $h$ at $t=0$, and this ordinary integral does not converge.
}
. Contohnya $H=\frac1{\alpha+i\omega}$ dengan $\alpha>0$, yaitu sebuah tapis RC. Kutubnya di $\omega=i\alpha$. Untuk $t>0$ kita tutup di atas dan mendapat $h=e^{-\alpha t}$. Untuk $t<0$ kita tutup di bawah dan mendapat 0. ¦ An example is $H=\frac1{\alpha+i\omega}$ with $\alpha>0$, which is an RC filter. Its pole is at $\omega=i\alpha$. For $t>0$ we close above and get $h=e^{-\alpha t}$. For $t<0$ we close below and get 0.
# Ringkasan ¦ Summary
| Aturan ¦ Rule | Isinya ¦ What it says |
| Lemma Jordan ¦ Jordan’s lemma | $\lvert\text{busur}\rvert\le\frac{\pi M_R}\omega$ untuk $\omega>0$, ditutup di atas ¦ $\lvert\text{arc}\rvert\le\frac{\pi M_R}\omega$ for $\omega>0$, closed above |
| $\omega<0$ | Tutup di bawah, dengan tanda minus ¦ Close below, with a minus sign |
| Kutub di garis ¦ Pole on the line | Menyumbang $\pi i\operatorname{Res}$ ke nilai utama ¦ Contributes $\pi i\operatorname{Res}$ to the principal value |
| Kausal ¦ Causal | Semua kutub di atas dalam $\omega$, atau di kiri dalam $s$ ¦ All poles above in $\omega$, or on the left in $s$ |
# Tantangan ¦ Challenges
{ **Kontur lubang kunci.** Buktikan $\int_0^\infty\frac{x^{a-1}}{1+x}\,dx=\frac\pi{\sin\pi a}$ untuk $0<a<1$. ¦ **The keyhole contour.** Prove $\int_0^\infty\frac{x^{a-1}}{1+x}\,dx=\frac\pi{\sin\pi a}$ for $0<a<1$.
. **Konturnya.** Beri $z^{a-1}$ sebuah [potongan](#/math/lessons/vk-bidang) di sumbu real positif, dengan $0<\arg z<2\pi$. Pergilah menyusuri tepi atas potongan itu, ikuti sebuah lingkaran besar, pulang menyusuri tepi bawah, dan tutup dengan sebuah lingkaran kecil. Kedua lingkaran hilang, karena sumbangannya sebanding dengan $R^{a-1}\to0$ dan $\epsilon^a\to0$. ¦ **The contour.** Give $z^{a-1}$ a [cut](#/math/lessons/vk-bidang) along the positive real axis, with $0<\arg z<2\pi$. Go out along the upper edge of the cut, follow a large circle, return along the lower edge, and close with a small circle. Both circles vanish, because their contributions go as $R^{a-1}\to0$ and $\epsilon^a\to0$.
. **Kedua tepi.** Di tepi bawah nilainya dikalikan $e^{2\pi i(a-1)}=e^{2\pi ia}$. Jadi $\left(1-e^{2\pi ia}\right)I=2\pi i\operatorname{Res}_{-1}=2\pi ie^{i\pi(a-1)}=-2\pi ie^{i\pi a}$. ¦ **The two edges.** On the lower edge the value is multiplied by $e^{2\pi i(a-1)}=e^{2\pi ia}$. So $\left(1-e^{2\pi ia}\right)I=2\pi i\operatorname{Res}_{-1}=2\pi ie^{i\pi(a-1)}=-2\pi ie^{i\pi a}$.
. **Selesaikan.** Bagi dengan $-e^{i\pi a}$: $2i\sin\pi a\cdot I=2\pi i$. $\blacksquare$ ¦ **Finish.** Divide by $-e^{i\pi a}$: $2i\sin\pi a\cdot I=2\pi i$. $\blacksquare$
}
{ **Kuadrat dari sinc.** Hitung $\int_{-\infty}^\infty\frac{\sin^2x}{x^2}\,dx$ dengan sebuah kontur. ¦ **The square of the sinc.** Compute $\int_{-\infty}^\infty\frac{\sin^2x}{x^2}\,dx$ with a contour.
. **Fungsinya.** $\sin^2x=\frac12\operatorname{Re}\left(1-e^{2ix}\right)$, jadi ambil $f=\frac{1-e^{2iz}}{2z^2}=-\frac iz+1+\dots$. Di 0 ada kutub sederhana dengan residu $-i$. ¦ **The function.** $\sin^2x=\frac12\operatorname{Re}\left(1-e^{2ix}\right)$, so take $f=\frac{1-e^{2iz}}{2z^2}=-\frac iz+1+\dots$. At 0 there is a simple pole with residue $-i$.
. **Busurnya.** Di setengah bidang atas $|1-e^{2iz}|\le2$, jadi sumbangan busur besar paling banyak $\frac\pi R$. ¦ **The arc.** In the upper half plane $|1-e^{2iz}|\le2$, so the large arc contributes at most $\frac\pi R$.
. **Hasilnya.** $\text{PV}\int f\,dx=\pi i\cdot(-i)=\pi$. Itu sama dengan yang diberikan teorema Parseval untuk sebuah pulsa kotak. $\blacksquare$ ¦ **The result.** $\text{PV}\int f\,dx=\pi i\cdot(-i)=\pi$. This is the same as Parseval’s theorem gives for a square pulse. $\blacksquare$
}
{ **Kramers dan Kronig.** $H$ analitik di setengah bidang bawah $\omega$ dan di sumbu real, dan $H\to0$ di kejauhan. Buktikan $H(\omega_0)=\frac i\pi\text{PV}\int\frac{H(\omega)}{\omega-\omega_0}\,d\omega$. Apa akibatnya untuk bagian real dan bagian imajiner $H$? ¦ **Kramers and Kronig.** $H$ is analytic in the lower half of the $\omega$ plane and on the real axis, and $H\to0$ far away. Prove $H(\omega_0)=\frac i\pi\text{PV}\int\frac{H(\omega)}{\omega-\omega_0}\,d\omega$. What does this mean for the real part and the imaginary part of $H$?
. **Konturnya.** Tutup di bawah, dan lewati $\omega_0$ dengan setengah lingkaran kecil di bawahnya. Setengah lingkaran itu berlawanan arah jarum jam, jadi ia menyumbang $+\pi iH(\omega_0)$. ¦ **The contour.** Close below, and pass $\omega_0$ by a small half circle below it. That half circle runs anticlockwise, so it contributes $+\pi iH(\omega_0)$.
. **Jumlahnya nol.** Di dalam kontur $H$ analitik, jadi $\text{PV}\int\frac H{\omega-\omega_0}\,d\omega+\pi iH(\omega_0)=0$. Kalikan dengan $\frac i\pi$. ¦ **The sum is zero.** Inside the contour $H$ is analytic, so $\text{PV}\int\frac H{\omega-\omega_0}\,d\omega+\pi iH(\omega_0)=0$. Multiply by $\frac i\pi$.
. **Akibatnya.** Karena faktor $i$, bagian real $H$ ditentukan oleh bagian imajinernya, dan sebaliknya. Sebuah bahan yang kausal tidak bisa menyerap cahaya tanpa juga membelokkannya. $\blacksquare$ ¦ **The consequence.** Because of the factor $i$, the real part of $H$ is fixed by its imaginary part, and the other way round. A causal material cannot absorb light without also bending it. $\blacksquare$
}
? Berapa $\int_{-\infty}^\infty\frac{\cos3x}{x^2+4}\,dx$? ¦ What is $\int_{-\infty}^\infty\frac{\cos3x}{x^2+4}\,dx$?
+ $\frac{\pi}{2e^6}$
- $\frac\pi{e^6}$
- $\frac{\pi}{2e^3}$
- $\frac\pi{3e^2}$
^ Pakai $\frac{\pi e^{-\omega b}}b$ dengan $\omega=3$ dan $b=2$. ¦ Use $\frac{\pi e^{-\omega b}}b$ with $\omega=3$ and $b=2$.
? Berapa $\int_{-\infty}^\infty\frac{e^{-2ix}}{x-3i}\,dx$? ¦ What is $\int_{-\infty}^\infty\frac{e^{-2ix}}{x-3i}\,dx$?
+ 0
- $2\pi ie^6$
- $2\pi ie^{-6}$
- $-2\pi ie^{-6}$
^ $\omega=-2<0$, jadi tutup di bawah. Kutubnya $3i$ di atas, dan di bawah tidak ada kutub. ¦ $\omega=-2<0$, so close below. The pole $3i$ is above, and there are no poles below.
? Mengapa taksiran ML saja tidak cukup untuk busur dari $\frac{e^{iz}}z$? ¦ Why is the ML estimate alone not enough for the arc of $\frac{e^{iz}}z$?
+ $M\cdot L=\frac1R\cdot\pi R$ tidak menuju nol ¦ $M\cdot L=\frac1R\cdot\pi R$ does not go to zero
- $e^{iz}$ meledak di setengah bidang atas ¦ $e^{iz}$ blows up in the upper half plane
- Busurnya tidak punya panjang ¦ The arc has no length
- Ada sebuah kutub di busurnya ¦ There is a pole on the arc
^ Lemma Jordan memakai juga peluruhan $e^{-R\sin\theta}$ di sepanjang busur itu. ¦ Jordan’s lemma also uses the decay $e^{-R\sin\theta}$ along that arc.
? Konturnya ditutup di atas. Apa yang disumbangkan sebuah kutub sederhana di sumbu real kepada nilai utamanya? ¦ The contour is closed above. What does a simple pole on the real axis contribute to the principal value?
+ $\pi i$ kali residunya ¦ $\pi i$ times its residue
- $2\pi i$ kali residunya ¦ $2\pi i$ times its residue
- Tidak ada ¦ Nothing
- Tak hingga ¦ Infinity
^ Setengah lingkaran memberi setengah dari sumbangan yang biasa. ¦ Half a circle gives half of the usual contribution.
? Sinyal seperti apa yang dimiliki $H=\frac1{(2+i\omega)(3-i\omega)}$? ¦ What kind of signal belongs to $H=\frac1{(2+i\omega)(3-i\omega)}$?
+ Dua sisi ¦ Two-sided
- Kausal ¦ Causal
- Antikausal ¦ Anticausal
- Tumbuh tanpa batas ke kanan ¦ Growing without bound to the right
^ Kutubnya $\omega=2i$ di atas dan $\omega=-3i$ di bawah. ¦ Its poles are $\omega=2i$ above and $\omega=-3i$ below.
? Berapa $\int_0^\infty\frac{dx}{\sqrt x(1+x)}$? ¦ What is $\int_0^\infty\frac{dx}{\sqrt x(1+x)}$?
+ $\pi$
- $\frac\pi2$
- $2\pi$
- Integralnya divergen ¦ The integral diverges
^ Itu $\frac\pi{\sin\pi a}$ dengan $a=\frac12$. ¦ It is $\frac\pi{\sin\pi a}$ with $a=\frac12$.
`),
lesson('vk-konformal', 'vk-residu', 'Pemetaan konformal ¦ Conformal maps', 'Bab ini menjelaskan bagaimana fungsi analitik mengubah bentuk yang sulit menjadi bentuk yang mudah tanpa merusak persamaan Laplace, sehingga potensial dan kapasitansi bisa dihitung. ¦ This chapter explains how analytic functions turn a hard shape into an easy one without breaking Laplace’s equation, so that potentials and capacitances can be computed.', String.raw`
. Potensial di antara dua silinder yang sepusat mudah dihitung, karena bentuknya simetris. Kawat di atas bidang tanah tidak punya simetri itu, dan jauh lebih sulit. Di bab ini kita mencari sebuah fungsi analitik yang mengubah gambar yang kedua menjadi gambar yang pertama. Jawaban di gambar yang mudah lalu dibawa kembali ke gambar yang sulit. ¦ The potential between two concentric cylinders is easy to compute, because the shape is symmetric. A wire above a ground plane does not have that symmetry, and is much harder. In this chapter we look for an analytic function that turns the second picture into the first. The answer in the easy picture is then carried back to the hard one.
. Untuk itu pandang $w=f(z)$ sebagai sebuah peta: setiap titik $z$ di satu bidang mendapat gambarnya $w$ di bidang yang lain. ¦ For this, look at $w=f(z)$ as a map: every point $z$ in one plane gets its image $w$ in another plane.
# Sudut terjaga ¦ Angles are kept
{! Kalau $f$ analitik dan $f'(z_0)\ne0$, maka dua kurva yang berpotongan di $z_0$ dengan sudut $\alpha$ dipetakan ke dua kurva yang juga berpotongan dengan sudut $\alpha$, ke arah putar yang sama. ¦ If $f$ is analytic and $f'(z_0)\ne0$, then two curves that cross at $z_0$ at an angle $\alpha$ are mapped to two curves that also cross at the angle $\alpha$, in the same sense of rotation.
. **Asumsi:** kurvanya mulus, jadi punya arah di $z_0$. ¦ **Assumption:** the curves are smooth, so they have a direction at $z_0$.
. **Langkah 1: arah gambarnya.** Kurva $z(t)$ dengan $z(0)=z_0$ punya arah $z'(0)$. Menurut aturan rantai gambarnya punya arah $f'(z_0)\,z'(0)$. ¦ **Step 1: the direction of the image.** A curve $z(t)$ with $z(0)=z_0$ has the direction $z'(0)$. By the chain rule its image has the direction $f'(z_0)\,z'(0)$.
. **Langkah 2: putaran yang sama.** Jadi setiap arah diputar sejauh sudut yang sama, $\arg f'(z_0)$. Selisih dua arah tidak berubah. $\blacksquare$ ¦ **Step 2: the same turn.** So every direction is turned by the same angle, $\arg f'(z_0)$. The difference of two directions does not change. $\blacksquare$
. **Batas berlakunya:** di titik dengan $f'=0$ sudutnya berubah. $z^2$ menggandakan sudut di 0. Justru itulah yang kita pakai nanti untuk meluruskan sebuah pojok. ¦ **Where it stops:** at a point with $f'=0$ angles change. $z^2$ doubles the angles at 0. That is exactly what we use later to straighten a corner.
}
: Pemetaan konformal ¦ Conformal map :: peta yang menjaga sudut di setiap titik. Setiap fungsi analitik dengan $f'\ne0$ di mana-mana adalah pemetaan konformal. ¦ a map that keeps the angles at every point. Every analytic function with $f'\ne0$ everywhere is a conformal map.
{! Kalau $\phi(w)$ [harmonik](#/math/lessons/vk-harmonik) dan $w=f(z)$ analitik, maka $\phi(f(z))$ harmonik. Kalau $f$ juga satu-satu, kapasitansi per satuan panjang tidak berubah. ¦ If $\phi(w)$ is [harmonic](#/math/lessons/vk-harmonik) and $w=f(z)$ is analytic, then $\phi(f(z))$ is harmonic. If $f$ is also one-to-one, the capacitance per unit length does not change.
. **Asumsi:** untuk bagian kedua $f$ memetakan daerah pertama ke daerah kedua satu-satu, dan pinggir yang satu ke pinggir yang lain. ¦ **Assumption:** for the second part $f$ maps the first region one-to-one onto the second, and the edge of one onto the edge of the other.
. **Langkah 1: harmonik.** Di sekitar setiap titik $\phi=\operatorname{Re}F$ dengan $F$ analitik. Maka $F(f(z))$ juga analitik, dan bagian realnya harmonik. ¦ **Step 1: harmonic.** Around every point $\phi=\operatorname{Re}F$ with $F$ analytic. Then $F(f(z))$ is analytic too, and its real part is harmonic.
. **Langkah 2: energinya.** Energi medan per satuan panjang adalah $\frac\varepsilon2\iint|\nabla\phi|^2\,dA$, dengan $\varepsilon$ permitivitasnya. Dari $w$ ke $z$ gradiennya dikalikan $|f'|$, jadi kuadratnya dengan $|f'|^2$. Luas sebuah petak kecil di $w$ adalah $|f'|^2$ kali luasnya di $z$. Kedua faktor saling menghapus, jadi energinya sama. ¦ **Step 2: the energy.** The field energy per unit length is $\frac\varepsilon2\iint|\nabla\phi|^2\,dA$, with $\varepsilon$ the permittivity. Going from $w$ to $z$ the gradient is multiplied by $|f'|$, so its square by $|f'|^2$. The area of a small patch in $w$ is $|f'|^2$ times its area in $z$. The two factors cancel, so the energy is the same.
. **Langkah 3: kapasitansinya.** Energi itu $\frac12CV^2$. Energi yang sama pada tegangan $V$ yang sama berarti $C$ yang sama. $\blacksquare$ ¦ **Step 3: the capacitance.** That energy is $\frac12CV^2$. Equal energy at equal voltage $V$ means equal $C$. $\blacksquare$
. **Batas berlakunya:** semua ini untuk medan yang tidak berubah sepanjang arah ketiga, seperti medan kawat yang panjang. Untuk sebuah bola cara ini tidak bisa dipakai. ¦ **Where it stops:** all this is for fields that do not change along the third direction, such as the field of a long wire. For a sphere the method cannot be used.
}
{= Bagaimana kuat medan di dekat sebuah pojok logam bergantung pada jarak $r$ ke pojok itu? Sudut $\alpha$ diukur di ruang kosongnya. ¦ How does the field strength near a metal corner depend on the distance $r$ to that corner? The angle $\alpha$ is measured in the empty space.
. **Luruskan pojoknya.** $w=z^{\pi/\alpha}$ mengubah sudut $\alpha$ menjadi $\pi$, yaitu sebuah bidang datar. Di atas bidang datar $\phi=A\operatorname{Im}w$, dengan $A$ sebuah konstanta. ¦ **Straighten the corner.** $w=z^{\pi/\alpha}$ turns the angle $\alpha$ into $\pi$, that is a flat plane. Above a flat plane $\phi=A\operatorname{Im}w$, with $A$ a constant.
. **Medannya.** $|E|=A\left|\frac{dw}{dz}\right|=\frac{A\pi}\alpha r^{\pi/\alpha-1}$. ¦ **The field.** $|E|=A\left|\frac{dw}{dz}\right|=\frac{A\pi}\alpha r^{\pi/\alpha-1}$.
. **Tiga contoh.** Di pojok dalam sebuah kotak $\alpha=\frac\pi2$ dan $|E|\propto r$, jadi nol di pojoknya. Di pojok luar $\alpha=\frac{3\pi}2$ dan $|E|\propto r^{-1/3}$, yang membesar tanpa batas. Di tepi sebuah pelat tipis $\alpha=2\pi$ dan $|E|\propto r^{-1/2}$. ¦ **Three examples.** In the inner corner of a box $\alpha=\frac\pi2$ and $|E|\propto r$, so zero in the corner. At an outer corner $\alpha=\frac{3\pi}2$ and $|E|\propto r^{-1/3}$, which grows without bound. At the edge of a thin plate $\alpha=2\pi$ and $|E|\propto r^{-1/2}$.
. **Artinya.** Semakin tajam ujungnya, semakin kuat medannya. Karena itu bunga api melompat dari ujung yang tajam. ¦ **What it means.** The sharper the tip, the stronger the field. That is why sparks jump from sharp tips.
}
# Pemetaan Möbius ¦ Möbius maps
: Pemetaan Möbius ¦ Möbius map :: $w=\frac{az+b}{cz+d}$ dengan $a,b,c,d$ kompleks dan $ad-bc\ne0$. Ia satu-satu di bidang yang ditambah sebuah titik $\infty$, dan kebalikannya juga pemetaan Möbius. ¦ $w=\frac{az+b}{cz+d}$ with complex $a,b,c,d$ and $ad-bc\ne0$. It is one-to-one on the plane with one point $\infty$ added, and its inverse is a Möbius map as well.
{! Pemetaan Möbius membawa lingkaran dan garis ke lingkaran dan garis. ¦ A Möbius map takes circles and lines to circles and lines.
. **Asumsi:** sebuah garis dihitung sebagai lingkaran yang lewat $\infty$. ¦ **Assumption:** a line counts as a circle through $\infty$.
. **Langkah 1: pecah menjadi bagian yang sederhana.** Untuk $c\ne0$ berlaku $\frac{az+b}{cz+d}=\frac ac+\frac{bc-ad}{c^2}\cdot\frac1{z+d/c}$. Jadi peta itu terdiri dari pergeseran, putaran dengan regangan, dan inversi $\frac1z$. Dua yang pertama jelas membawa lingkaran ke lingkaran. ¦ **Step 1: split it into simple parts.** For $c\ne0$ we have $\frac{az+b}{cz+d}=\frac ac+\frac{bc-ad}{c^2}\cdot\frac1{z+d/c}$. So the map consists of shifts, a turn with a stretch, and the inversion $\frac1z$. The first two clearly take circles to circles.
. **Langkah 2: inversinya.** Setiap lingkaran dan garis bisa ditulis $A|z|^2+2\operatorname{Re}(\bar Bz)+D=0$ dengan $A,D$ real dan $|B|^2>AD$. Masukkan $z=\frac1w$ dan kalikan dengan $|w|^2$: $A+2\operatorname{Re}(Bw)+D|w|^2=0$. Bentuknya sama, dan syaratnya juga. $\blacksquare$ ¦ **Step 2: the inversion.** Every circle and every line can be written $A|z|^2+2\operatorname{Re}(\bar Bz)+D=0$ with real $A,D$ and $|B|^2>AD$. Insert $z=\frac1w$ and multiply by $|w|^2$: $A+2\operatorname{Re}(Bw)+D|w|^2=0$. The form is the same, and so is the condition. $\blacksquare$
. **Artinya.** [Diagram Smith](#/physics/lessons/eg-tl-frekuensi) adalah peta seperti ini: $\Gamma=\frac{z-1}{z+1}$ membawa garis-garis dengan hambatan tetap ke lingkaran. ¦ **What it means.** The [Smith chart](#/physics/lessons/eg-tl-frekuensi) is such a map: $\Gamma=\frac{z-1}{z+1}$ takes the lines of constant resistance to circles.
. **Batas berlakunya:** pusat lingkaran umumnya **tidak** dipetakan ke pusat gambarnya. ¦ **Where it stops:** the centre of a circle is in general **not** mapped to the centre of its image.
}
{= Sebuah kawat panjang berjari-jari $a=1$ mm tergantung sejajar dengan bidang tanah. Pusatnya setinggi $h=10$ mm. Berapa kapasitansinya per meter, dengan $2\pi\varepsilon_0=55.63$ pF/m? ¦ A long wire of radius $a=1$ mm hangs parallel to a ground plane. Its centre is at height $h=10$ mm. What is its capacitance per metre, with $2\pi\varepsilon_0=55.63$ pF/m?
. **Petanya.** Ambil $w=\frac{z-ic}{z+ic}$ dengan $c=\sqrt{h^2-a^2}$. Di sumbu real $|w|=1$, jadi bidang tanah menjadi lingkaran satuan. Permukaan kawat menjadi lingkaran $|w|=\rho$ yang sepusat. Titik atasnya $z=i(h+a)$ memberi $\rho=\frac{h+a-c}{h+a+c}$. ¦ **The map.** Take $w=\frac{z-ic}{z+ic}$ with $c=\sqrt{h^2-a^2}$. On the real axis $|w|=1$, so the ground plane becomes the unit circle. The surface of the wire becomes a concentric circle $|w|=\rho$. Its top point $z=i(h+a)$ gives $\rho=\frac{h+a-c}{h+a+c}$.
. **Silinder sepusat.** Untuk itu $C=\frac{2\pi\varepsilon_0}{\ln(1/\rho)}$. Tulis $h=a\cosh\mu$, jadi $c=a\sinh\mu$ dan $\frac1\rho=\frac{e^\mu+1}{e^{-\mu}+1}=e^\mu$. Jadi $C=\frac{2\pi\varepsilon_0}{\operatorname{arccosh}(h/a)}$. ¦ **Concentric cylinders.** For these $C=\frac{2\pi\varepsilon_0}{\ln(1/\rho)}$. Write $h=a\cosh\mu$, so $c=a\sinh\mu$ and $\frac1\rho=\frac{e^\mu+1}{e^{-\mu}+1}=e^\mu$. So $C=\frac{2\pi\varepsilon_0}{\operatorname{arccosh}(h/a)}$.
. **Angkanya.** $\operatorname{arccosh}10=2.993$, jadi $C=\frac{55.63}{2.993}=18.6$ pF/m. Rumus ini **tepat**, bukan sebuah aproksimasi. ¦ **The numbers.** $\operatorname{arccosh}10=2.993$, so $C=\frac{55.63}{2.993}=18.6$ pF/m. The formula is **exact**, not an approximation.
}
# Pemetaan Joukowski ¦ The Joukowski map
. Peta $w=z+\frac1z$ mengubah lingkaran menjadi elips. Dengan $z=re^{i\theta}$ didapat $w=\left(r+\frac1r\right)\cos\theta+i\left(r-\frac1r\right)\sin\theta$. Jadi lingkaran $|z|=r$ menjadi elips dengan setengah sumbu $r+\frac1r$ dan $\left|r-\frac1r\right|$. ¦ The map $w=z+\frac1z$ turns circles into ellipses. With $z=re^{i\theta}$ we get $w=\left(r+\frac1r\right)\cos\theta+i\left(r-\frac1r\right)\sin\theta$. So the circle $|z|=r$ becomes an ellipse with half axes $r+\frac1r$ and $\left|r-\frac1r\right|$.
. Untuk $r=1$ elips itu menjadi gepeng, dan yang tersisa hanya ruas garis dari $-2$ ke $2$. Itu penampang sebuah pelat tipis. ¦ For $r=1$ the ellipse becomes flat, and only the line segment from $-2$ to $2$ is left. That is the cross-section of a thin plate.
& vk-joukowski Lingkaran yang pusatnya digeser sedikit ke kiri tapi tetap lewat $z=1$, dan gambarnya di bawah $w=z+\frac1z$: penampang sayap pesawat. ¦ A circle whose centre is moved a little to the left but still passes through $z=1$, and its image under $w=z+\frac1z$: the cross-section of a wing.
# Ringkasan ¦ Summary
| Peta ¦ Map | Gunanya ¦ Use |
| $f$ analitik, $f'\ne0$ ¦ $f$ analytic, $f'\ne0$ | Menjaga sudut, persamaan Laplace dan kapasitansi ¦ Keeps angles, Laplace’s equation and capacitance |
| $z^{\pi/\alpha}$ | Meluruskan pojok dengan sudut $\alpha$ ¦ Straightens a corner of angle $\alpha$ |
| $\frac{az+b}{cz+d}$ | Möbius: lingkaran dan garis ke lingkaran dan garis ¦ Möbius: circles and lines to circles and lines |
| $e^z$ | Pita $0<y<\pi$ ke setengah bidang atas ¦ The strip $0<y<\pi$ to the upper half plane |
| $z+\frac1z$ | Joukowski: lingkaran ke elips, pelat dan sayap ¦ Joukowski: circles to ellipses, plates and wings |
# Tantangan ¦ Challenges
{ **Muatan di sebuah pita tipis.** Sebuah pita konduktor yang bermuatan menempati $-2<x<2$ di sumbu real. Bagaimana kuat medan di permukaannya bergantung pada $x$? ¦ **Charge on a thin strip.** A charged conducting strip fills $-2<x<2$ on the real axis. How does the field strength at its surface depend on $x$?
. **Pindah ke lingkaran.** Dengan $w=z+\frac1z$ pita itu berasal dari lingkaran $|z|=1$. Potensial kompleks di luar sebuah silinder adalah $F=A\operatorname{Log}z$, jadi $\frac{dF}{dw}=\frac{A/z}{1-1/z^2}=\frac A{z-1/z}$. ¦ **Move to a circle.** With $w=z+\frac1z$ the strip comes from the circle $|z|=1$. The complex potential outside a cylinder is $F=A\operatorname{Log}z$, so $\frac{dF}{dw}=\frac{A/z}{1-1/z^2}=\frac A{z-1/z}$.
. **Di permukaannya** $z=e^{i\theta}$ dan $x=2\cos\theta$, jadi $|E|=\frac A{2|\sin\theta|}=\frac A{\sqrt{4-x^2}}$. ¦ **At its surface** $z=e^{i\theta}$ and $x=2\cos\theta$, so $|E|=\frac A{2|\sin\theta|}=\frac A{\sqrt{4-x^2}}$.
. **Artinya.** Muatannya menumpuk di kedua tepi. Pada jarak $d$ yang kecil dari tepi medannya sebanding dengan $d^{-1/2}$, sama seperti untuk pojok dengan $\alpha=2\pi$. $\blacksquare$ ¦ **What it means.** The charge piles up at the two edges. At a small distance $d$ from an edge the field goes as $d^{-1/2}$, just as for a corner with $\alpha=2\pi$. $\blacksquare$
}
{ **Transformasi bilinear.** Tunjukkan bahwa $z=\frac{1+s}{1-s}$ memetakan setengah bidang kiri ke bagian dalam lingkaran satuan. Mengapa peta ini mengubah filter analog yang stabil menjadi filter digital yang stabil? ¦ **The bilinear transform.** Show that $z=\frac{1+s}{1-s}$ maps the left half plane to the inside of the unit circle. Why does this map turn a stable analogue filter into a stable digital one?
. **Jarak.** $|z|<1$ tepat kalau $|1+s|<|1-s|$. Itu berarti $s$ lebih dekat ke $-1$ daripada ke $1$, yaitu $\operatorname{Re}s<0$. ¦ **Distances.** $|z|<1$ exactly when $|1+s|<|1-s|$. That means $s$ is nearer to $-1$ than to $1$, that is $\operatorname{Re}s<0$.
. **Kutubnya ikut.** Kutub analog di kiri menjadi kutub digital di dalam lingkaran, dan di situlah tempat kutub filter digital yang stabil. Sumbu $s=i\Omega$ menjadi lingkarannya, dengan $\Omega=\tan\frac\omega2$. $\blacksquare$ ¦ **The poles come along.** Analogue poles on the left become digital poles inside the circle, and that is where the poles of a stable digital filter lie. The axis $s=i\Omega$ becomes the circle, with $\Omega=\tan\frac\omega2$. $\blacksquare$
}
{ **Elektrode berbentuk pita.** Sumbu real ada pada 0 V, kecuali bagian $-1<x<1$, yang ada pada 1 V. Cari potensial di atasnya, dan bentuk garis ekuipotensialnya. ¦ **A strip electrode.** The real axis is at 0 V, except the part $-1<x<1$, which is at 1 V. Find the potential above it, and the shape of the equipotentials.
. **Susun dari dua sudut.** $\phi=\frac1\pi\left[\arg(z-1)-\arg(z+1)\right]$. Untuk $x>1$ kedua sudutnya 0. Di pita selisihnya $\pi-0$. Untuk $x<-1$ selisihnya $\pi-\pi=0$. Fungsi ini harmonik, karena ia bagian imajiner dari $\frac1\pi\operatorname{Log}\frac{z-1}{z+1}$. ¦ **Build it from two angles.** $\phi=\frac1\pi\left[\arg(z-1)-\arg(z+1)\right]$. For $x>1$ both angles are 0. On the strip the difference is $\pi-0$. For $x<-1$ the difference is $\pi-\pi=0$. This function is harmonic, because it is the imaginary part of $\frac1\pi\operatorname{Log}\frac{z-1}{z+1}$.
. **Bentuknya.** Selisih sudut itu adalah sudut pandang ke pita, dilihat dari $z$. Titik-titik dengan sudut pandang yang sama terletak di sebuah busur lingkaran lewat $\pm1$. Di $z=i$ sudutnya $90°$, jadi potensialnya 0.5 V. $\blacksquare$ ¦ **The shape.** That difference is the angle under which the strip is seen from $z$. Points with the same viewing angle lie on a circular arc through $\pm1$. At $z=i$ the angle is $90°$, so the potential is 0.5 V. $\blacksquare$
}
? Dua kurva berpotongan di $z=0$ dengan sudut $20°$. Berapa sudut di antara gambarnya di bawah $f=z^3$? ¦ Two curves cross at $z=0$ at an angle of $20°$. What is the angle between their images under $f=z^3$?
+ $60°$
- $20°$
- $8000°$
- $0°$
^ Di 0 berlaku $f'=0$, dan $z^3$ mengalikan sudut di sana dengan 3. ¦ At 0 we have $f'=0$, and $z^3$ multiplies the angles there by 3.
? Ke mana $\frac{z-1}{z+1}$ memetakan setengah bidang kanan? ¦ Where does $\frac{z-1}{z+1}$ map the right half plane?
+ Ke bagian dalam lingkaran satuan ¦ To the inside of the unit circle
- Ke setengah bidang atas ¦ To the upper half plane
- Ke bagian luar lingkaran satuan ¦ To the outside of the unit circle
- Ke setengah bidang kiri ¦ To the left half plane
^ Titik di kanan lebih dekat ke 1 daripada ke $-1$, jadi $|z-1|<|z+1|$. ¦ A point on the right is nearer to 1 than to $-1$, so $|z-1|<|z+1|$.
? Ke mana $e^z$ memetakan pita $0<y<\pi$? ¦ Where does $e^z$ map the strip $0<y<\pi$?
+ Ke setengah bidang atas ¦ To the upper half plane
- Ke seluruh bidang ¦ To the whole plane
- Ke cakram satuan ¦ To the unit disc
- Ke setengah bidang kanan ¦ To the right half plane
^ $e^z=e^xe^{iy}$, jadi $y$ menjadi sudut gambarnya. ¦ $e^z=e^xe^{iy}$, so $y$ becomes the angle of the image.
? Di sebuah pojok luar dengan $\alpha=270°$, berapa kali medannya lebih kuat pada jarak yang 8 kali lebih dekat? ¦ At an outer corner with $\alpha=270°$, how many times stronger is the field at a distance 8 times smaller?
+ 2
- 8
- $2\sqrt2$
- 4
^ $|E|\propto r^{-1/3}$, dan $8^{1/3}=2$. ¦ $|E|\propto r^{-1/3}$, and $8^{1/3}=2$.
? Sebuah kawat di atas bidang tanah punya $\frac ha=\cosh2$. Berapa $\frac C{2\pi\varepsilon}$? ¦ A wire above a ground plane has $\frac ha=\cosh2$. What is $\frac C{2\pi\varepsilon}$?
+ $\frac12$
- 2
- $\cosh2$
- $\frac1{\ln2}$
^ $\frac C{2\pi\varepsilon}=\frac1{\operatorname{arccosh}(h/a)}$.
? Berapa setengah sumbu elips yang didapat dari $|z|=2$ di bawah $z+\frac1z$? ¦ What are the half axes of the ellipse obtained from $|z|=2$ under $z+\frac1z$?
+ 2.5 dan 1.5 ¦ 2.5 and 1.5
- 2 dan 1 ¦ 2 and 1
- 4 dan 2 ¦ 4 and 2
- 2.5 dan 2 ¦ 2.5 and 2
^ Setengah sumbunya $r\pm\frac1r$. ¦ The half axes are $r\pm\frac1r$.
`),
lesson('vk-argumen', 'vk-residu', 'Prinsip argumen dan Laplace balik ¦ The argument principle and the inverse Laplace transform', 'Bab ini menjelaskan cara menghitung banyaknya akar di sebuah daerah tanpa mencarinya, dan rumus integral di balik tabel transformasi Laplace. ¦ This chapter explains how to count the roots in a region without finding them, and the integral formula behind the tables of Laplace transforms.', String.raw`
. Untuk mengetahui apakah sebuah sistem stabil, kita tidak perlu tahu **di mana** kutub-kutubnya. Cukup tahu **berapa** yang terletak di setengah bidang kanan. Pertanyaan kedua jauh lebih mudah: jawabannya sebuah bilangan bulat, dan sebuah bilangan bulat bisa dibaca dari sebuah integral. ¦ To know whether a system is stable, we do not need to know **where** its poles are. It is enough to know **how many** lie in the right half plane. The second question is far easier: its answer is a whole number, and a whole number can be read from an integral.
# Prinsip argumen ¦ The argument principle
: Kelipatan ¦ Multiplicity :: sebuah nol $a$ dari $f$ punya kelipatan $m$ kalau $f=(z-a)^mg$ dengan $g$ analitik dan $g(a)\ne0$. Akar kembar punya kelipatan 2, dan dihitung dua kali. ¦ a zero $a$ of $f$ has multiplicity $m$ if $f=(z-a)^mg$ with $g$ analytic and $g(a)\ne0$. A double root has multiplicity 2, and is counted twice.
{! $f$ analitik di $C$ dan di dalamnya, kecuali kutub-kutub di dalam, dan tidak punya nol atau kutub di $C$. Maka $\frac1{2\pi i}\oint_C\frac{f'}f\,dz=Z-P$, dan itu juga berapa kali kurva $f(C)$ mengelilingi 0. ¦ $f$ is analytic on $C$ and inside it, except for poles inside, and has no zeros or poles on $C$. Then $\frac1{2\pi i}\oint_C\frac{f'}f\,dz=Z-P$, and that is also how many times the curve $f(C)$ goes around 0.
. **Asumsi:** $Z$ dan $P$ adalah banyaknya nol dan kutub di dalam $C$, dihitung dengan kelipatannya. $C$ berlawanan arah jarum jam. ¦ **Assumption:** $Z$ and $P$ are the numbers of zeros and poles inside $C$, counted with multiplicity. $C$ runs anticlockwise.
. **Langkah 1: residu dari $\frac{f'}f$.** Di dekat nol dengan kelipatan $m$ berlaku $f=(z-a)^mg$, jadi $\frac{f'}f=\frac m{z-a}+\frac{g'}g$, dan residunya $m$. Untuk kutub orde $m$ residunya $-m$. Teorema residu memberi $Z-P$. ¦ **Step 1: the residues of $\frac{f'}f$.** Near a zero of multiplicity $m$ we have $f=(z-a)^mg$, so $\frac{f'}f=\frac m{z-a}+\frac{g'}g$, and the residue is $m$. For a pole of order $m$ the residue is $-m$. The residue theorem gives $Z-P$.
. **Langkah 2: artinya sebagai putaran.** Dengan $w=f(z)$ integralnya menjadi $\oint_{f(C)}\frac{dw}w$. Itu $2\pi i$ kali [bilangan lilitan](#/math/lessons/vk-cauchy) kurva $f(C)$ terhadap 0. $\blacksquare$ ¦ **Step 2: its meaning as turns.** With $w=f(z)$ the integral becomes $\oint_{f(C)}\frac{dw}w$. That is $2\pi i$ times the [winding number](#/math/lessons/vk-cauchy) of the curve $f(C)$ around 0. $\blacksquare$
. **Artinya.** Inilah [kriteria Nyquist](#/signals/lessons/ko-nyquist). Di sana $f=1+L$, dan $C$ mengelilingi seluruh setengah bidang kanan. ¦ **What it means.** This is the [Nyquist criterion](#/signals/lessons/ko-nyquist). There $f=1+L$, and $C$ surrounds the whole right half plane.
. **Batas berlakunya:** kita hanya mendapat selisih $Z-P$. Untuk mendapat $Z$ sendiri $P$ harus diketahui dari tempat lain. ¦ **Where it stops:** we get only the difference $Z-P$. To obtain $Z$ itself, $P$ must be known from elsewhere.
}
& vk-lilit Gambar lingkaran $|z|=r$ di bawah $f=(z-0.5)(z+1)(z-1.5i)$, dikecilkan jadi $\frac f{1+|f|}$ supaya muat. Tiap kali $r$ melewati satu akar, kurvanya mengelilingi 0 sekali lagi. ¦ The image of the circle $|z|=r$ under $f=(z-0.5)(z+1)(z-1.5i)$, shrunk to $\frac f{1+|f|}$ so that it fits. Each time $r$ passes a root, the curve goes round 0 once more.
. Untuk polinom real ada bentuk yang lebih praktis. Kita hanya menggerakkan $\omega$ di sumbu imajiner positif dan mencatat berapa jauh sudut $p(i\omega)$ berubah. ¦ For real polynomials there is a more practical form. We only move $\omega$ along the positive imaginary axis and note how far the angle of $p(i\omega)$ changes.
{! $p$ sebuah polinom real berderajat $n$ tanpa akar di sumbu imajiner, dengan $Z$ akar di setengah bidang kanan. Saat $\omega$ naik dari 0 ke $\infty$, sudut $p(i\omega)$ berubah sebesar $(n-2Z)\frac\pi2$. ¦ $p$ is a real polynomial of degree $n$ with no roots on the imaginary axis, and with $Z$ roots in the right half plane. As $\omega$ rises from 0 to $\infty$, the angle of $p(i\omega)$ changes by $(n-2Z)\frac\pi2$.
. **Asumsi:** koefisiennya real, jadi akar yang kompleks datang berpasangan dengan konjugatnya. ¦ **Assumption:** the coefficients are real, so complex roots come in pairs with their conjugates.
. **Langkah 1: jumlahkan sudutnya.** $p(i\omega)$ sebanding dengan hasil kali $i\omega-a_j$, jadi sudutnya adalah jumlah sudut dari panah-panah itu. Untuk akar real di kiri sudutnya naik dari 0 ke $\frac\pi2$. Untuk akar real di kanan ia turun dari $\pi$ ke $\frac\pi2$. ¦ **Step 1: add the angles.** $p(i\omega)$ is proportional to the product of the $i\omega-a_j$, so its angle is the sum of the angles of those arrows. For a real root on the left the angle rises from 0 to $\frac\pi2$. For a real root on the right it falls from $\pi$ to $\frac\pi2$.
. **Langkah 2: pasangan kompleks.** Untuk pasangan di kiri kedua sudut awal saling menghapus, dan jumlah akhirnya $\pi$. Jadi bersama-sama $+\pi$. Untuk pasangan di kanan $-\pi$. ¦ **Step 2: complex pairs.** For a pair on the left the two starting angles cancel, and the final sum is $\pi$. So together $+\pi$. For a pair on the right it is $-\pi$.
. **Langkah 3: hitung semuanya.** Setiap akar di kiri menyumbang $\frac\pi2$, dan setiap akar di kanan $-\frac\pi2$. Jumlahnya $\left((n-Z)-Z\right)\frac\pi2$. $\blacksquare$ ¦ **Step 3: count them all.** Every root on the left contributes $\frac\pi2$, and every root on the right $-\frac\pi2$. The sum is $\left((n-Z)-Z\right)\frac\pi2$. $\blacksquare$
. **Batas berlakunya:** akar tepat di sumbu imajiner membuat $p(i\omega)=0$ di suatu $\omega$, dan di sana sudutnya tidak ada. ¦ **Where it stops:** a root right on the imaginary axis makes $p(i\omega)=0$ at some $\omega$, and there the angle does not exist.
}
{= Berapa akar $s^3+s^2+2s+8$ yang terletak di setengah bidang kanan? ¦ How many roots of $s^3+s^2+2s+8$ lie in the right half plane?
. **Ikuti kurvanya.** $p(i\omega)=(8-\omega^2)+i\omega(2-\omega^2)$. Ia mulai di 8. Untuk $\omega<\sqrt2$ ia di atas sumbu real. Di $\omega=\sqrt2$ ia memotong sumbu itu di $+6$ dan turun ke bawahnya. Untuk $\omega$ yang besar suku $-i\omega^3$ menang, dan sudutnya menuju $-90°$. ¦ **Follow the curve.** $p(i\omega)=(8-\omega^2)+i\omega(2-\omega^2)$. It starts at 8. For $\omega<\sqrt2$ it lies above the real axis. At $\omega=\sqrt2$ it crosses that axis at $+6$ and goes below it. For large $\omega$ the term $-i\omega^3$ wins, and the angle tends to $-90°$.
. **Hitung.** $(3-2Z)\frac\pi2=-\frac\pi2$ memberi $Z=2$. ¦ **Count.** $(3-2Z)\frac\pi2=-\frac\pi2$ gives $Z=2$.
. **Periksa.** Polinom itu $(s+2)(s^2-s+4)$, dan akar faktor kedua punya bagian real $\frac12$. ¦ **Check.** The polynomial is $(s+2)(s^2-s+4)$, and the roots of the second factor have real part $\frac12$.
}
# Teorema Rouché ¦ Rouché's theorem
. Seringkali satu suku dari sebuah fungsi jauh lebih besar daripada yang lain di seluruh kontur. Rasanya suku itu saja sudah menentukan banyaknya nol di dalam. Itu memang benar. ¦ Often one term of a function is much larger than the others on the whole contour. It seems that this term alone should fix the number of zeros inside. That is indeed true.
{! Kalau $f$ dan $g$ analitik di $C$ dan di dalamnya, dan $|g|<|f|$ di $C$, maka $f$ dan $f+g$ punya nol yang sama banyaknya di dalam $C$. ¦ If $f$ and $g$ are analytic on $C$ and inside it, and $|g|<|f|$ on $C$, then $f$ and $f+g$ have the same number of zeros inside $C$.
. **Asumsi:** ketaksamaannya berlaku di **seluruh** $C$. Di dalam $C$ ia tidak diperlukan. ¦ **Assumption:** the inequality holds on **all** of $C$. Inside $C$ it is not needed.
. **Langkah 1: hidupkan $g$ perlahan-lahan.** Untuk $0\le t\le1$ berlaku $|f+tg|\ge|f|-|g|>0$ di $C$. Jadi banyaknya nol, $N(t)=\frac1{2\pi i}\oint\frac{f'+tg'}{f+tg}\,dz$, berubah secara kontinu dengan $t$. ¦ **Step 1: switch $g$ on slowly.** For $0\le t\le1$ we have $|f+tg|\ge|f|-|g|>0$ on $C$. So the number of zeros, $N(t)=\frac1{2\pi i}\oint\frac{f'+tg'}{f+tg}\,dz$, changes continuously with $t$.
. **Langkah 2: bilangan bulat tidak bisa berubah perlahan.** $N(t)$ selalu bulat dan kontinu, jadi konstan. $N(0)=N(1)$. $\blacksquare$ ¦ **Step 2: whole numbers cannot change slowly.** $N(t)$ is always whole and continuous, so it is constant. $N(0)=N(1)$. $\blacksquare$
. **Artinya.** Bayangkan seseorang berjalan mengelilingi sebuah tiang dengan seekor anjing di tali. Kalau talinya selalu lebih pendek daripada jarak orang itu ke tiang, si anjing mengelilingi tiang sebanyak orangnya. ¦ **What it means.** Imagine a person walking round a pole with a dog on a leash. If the leash is always shorter than the person’s distance to the pole, the dog goes round the pole as often as the person.
. **Batas berlakunya:** satu titik di $C$ dengan $|g|=|f|$ sudah cukup untuk merusaknya, karena $f+g$ bisa nol tepat di sana. ¦ **Where it stops:** one point on $C$ with $|g|=|f|$ is enough to spoil it, because $f+g$ may be zero right there.
}
{= Berapa akar $z^5+6z+2$ di $|z|<1$, dan berapa di $1<|z|<2$? ¦ How many roots does $z^5+6z+2$ have in $|z|<1$, and how many in $1<|z|<2$?
. **Di $|z|=1$** suku $6z$ yang terbesar: $6>3\ge|z^5+2|$. Suku itu punya satu nol, jadi ada satu akar di dalam. ¦ **On $|z|=1$** the term $6z$ is the largest: $6>3\ge|z^5+2|$. That term has one zero, so there is one root inside.
. **Di $|z|=2$** suku $z^5$ yang terbesar: $32>14\ge|6z+2|$. Suku itu punya lima nol, jadi kelima akarnya di dalam. ¦ **On $|z|=2$** the term $z^5$ is the largest: $32>14\ge|6z+2|$. That term has five zeros, so all five roots are inside.
. **Jadi** empat akar terletak di cincin itu. ¦ **So** four roots lie in that ring.
}
# Laplace balik ¦ The inverse Laplace transform
. Di [bab tentang transformasi Laplace](#/math/lessons/pd-laplace) kita kembali ke waktu lewat sebuah tabel. Sebenarnya ada sebuah rumus langsung. Untuk itu kita berintegral sepanjang garis tegak $\operatorname{Re}s=c$ di bidang $s$. ¦ In the [chapter on the Laplace transform](#/math/lessons/pd-laplace) we returned to time through a table. In fact there is a direct formula. For it we integrate along an upright line $\operatorname{Re}s=c$ in the $s$ plane.
{! (Bromwich) $F$ rasional dan derajat penyebutnya lebih besar daripada pembilangnya. $c$ terletak di kanan semua kutub. Maka $\frac1{2\pi i}\int_{c-i\infty}^{c+i\infty}F(s)e^{st}\,ds$ adalah jumlah semua residu $F(s)e^{st}$ untuk $t>0$, dan 0 untuk $t<0$. ¦ (Bromwich) $F$ is rational and the degree of its denominator is higher than that of its numerator. $c$ lies to the right of all poles. Then $\frac1{2\pi i}\int_{c-i\infty}^{c+i\infty}F(s)e^{st}\,ds$ is the sum of all residues of $F(s)e^{st}$ for $t>0$, and 0 for $t<0$.
. **Asumsi:** $F\to0$ di kejauhan, dan $t\ne0$. ¦ **Assumption:** $F\to0$ far away, and $t\ne0$.
. **Langkah 1: $t>0$.** Tutup garis itu dengan busur besar ke **kiri**. Dengan $s=c+iz$ didapat $e^{st}=e^{ct}e^{izt}$, dan ini tepat keadaan di [lemma Jordan](#/math/lessons/vk-jordan). Jadi busurnya hilang, dan di dalam terletak semua kutub. ¦ **Step 1: $t>0$.** Close the line with a large arc to the **left**. With $s=c+iz$ we get $e^{st}=e^{ct}e^{izt}$, and this is exactly the situation of [Jordan’s lemma](#/math/lessons/vk-jordan). So the arc vanishes, and all the poles lie inside.
. **Langkah 2: $t<0$.** Tutup ke **kanan**. Di sana tidak ada kutub, jadi hasilnya 0. $\blacksquare$ ¦ **Step 2: $t<0$.** Close to the **right**. There are no poles there, so the result is 0. $\blacksquare$
. **Artinya.** Cobalah dengan $F=\frac1{s-a}$. Residu $\frac{e^{st}}{s-a}$ adalah $e^{at}$, dan memang $\int_0^\infty e^{at}e^{-st}\,dt=\frac1{s-a}$. Sebuah kutub ganda memberi $te^{at}$, langsung dari rumus residu orde dua. ¦ **What it means.** Try it with $F=\frac1{s-a}$. The residue of $\frac{e^{st}}{s-a}$ is $e^{at}$, and indeed $\int_0^\infty e^{at}e^{-st}\,dt=\frac1{s-a}$. A double pole gives $te^{at}$, straight from the residue formula of order two.
. **Batas berlakunya:** kalau $F$ punya sebuah potongan, misalnya $\frac1{\sqrt s}$, konturnya harus mengitari potongan itu. Lihat tantangan pertama. ¦ **Where it stops:** if $F$ has a cut, such as $\frac1{\sqrt s}$, the contour must go around that cut. See the first challenge.
}
# Ringkasan ¦ Summary
| Hasil ¦ Result | Isinya ¦ What it says |
| $\frac1{2\pi i}\oint_C\frac{f'}f\,dz=Z-P$ | Banyaknya nol dikurangi banyaknya kutub di dalam $C$ ¦ Number of zeros minus number of poles inside $C$ |
| $(n-2Z)\frac\pi2$ | Perubahan sudut $p(i\omega)$ untuk $\omega$ dari 0 ke $\infty$ ¦ Change of the angle of $p(i\omega)$ for $\omega$ from 0 to $\infty$ |
| Rouché | $\lvert g\rvert<\lvert f\rvert$ di $C$: $f$ dan $f+g$ punya nol yang sama banyaknya ¦ $\lvert g\rvert<\lvert f\rvert$ on $C$: $f$ and $f+g$ have equally many zeros |
| Bromwich | $f(t)=\sum\operatorname{Res}F(s)e^{st}$ untuk $t>0$ ¦ $f(t)=\sum\operatorname{Res}F(s)e^{st}$ for $t>0$ |
# Tantangan ¦ Challenges
{ **Potongan, bukan kutub.** Buktikan bahwa transformasi Laplace balik dari $\frac1{\sqrt s}$ adalah $\frac1{\sqrt{\pi t}}$. ¦ **A cut instead of a pole.** Prove that the inverse Laplace transform of $\frac1{\sqrt s}$ is $\frac1{\sqrt{\pi t}}$.
. **Konturnya.** Letakkan potongannya di sumbu real negatif. Tutup garis Bromwich ke kiri, tetapi susuri kedua tepi potongan itu. Di $s=-x$ berlaku $\sqrt s=\pm i\sqrt x$, di tepi atas dan di tepi bawah. Lingkaran kecil di 0 dengan jari-jari $\epsilon$ hilang, karena sumbangannya sebanding dengan $\sqrt\epsilon$. ¦ **The contour.** Put the cut along the negative real axis. Close the Bromwich line to the left, but follow both edges of the cut. At $s=-x$ we have $\sqrt s=\pm i\sqrt x$, on the upper and on the lower edge. The small circle of radius $\epsilon$ at 0 vanishes, because its contribution goes as $\sqrt\epsilon$.
. **Kedua tepi** bersama memberi $\frac1\pi\int_0^\infty\frac{e^{-xt}}{\sqrt x}\,dx$. Dengan $x=\frac{u^2}t$ itu menjadi $\frac2{\pi\sqrt t}\int_0^\infty e^{-u^2}\,du=\frac1{\sqrt{\pi t}}$. $\blacksquare$ ¦ **The two edges** together give $\frac1\pi\int_0^\infty\frac{e^{-xt}}{\sqrt x}\,dx$. With $x=\frac{u^2}t$ this becomes $\frac2{\pi\sqrt t}\int_0^\infty e^{-u^2}\,du=\frac1{\sqrt{\pi t}}$. $\blacksquare$
. **Artinya.** Kutub memberi eksponensial, sedangkan potongan memberi ekor berbentuk pangkat. Ekor seperti itu muncul di difusi dan di efek kulit. ¦ **What it means.** Poles give exponentials, whereas cuts give tails with a power law. Such tails appear in diffusion and in the skin effect.
}
{ **Teorema dasar aljabar, sekali lagi.** Buktikan dengan Rouché bahwa $z^n+a_{n-1}z^{n-1}+\dots+a_0$ punya tepat $n$ akar, dan semuanya memenuhi $|z|<1+\max|a_k|$. ¦ **The fundamental theorem of algebra, once more.** Prove with Rouché that $z^n+a_{n-1}z^{n-1}+\dots+a_0$ has exactly $n$ roots, and that all of them satisfy $|z|<1+\max|a_k|$.
. **Suku mana yang menang?** Ambil $A=\max|a_k|$ dan $|z|=R\ge1+A$. Suku-suku yang lebih rendah bersama paling besar $A\frac{R^n-1}{R-1}\le R^n-1$, dan itu kurang dari $|z^n|=R^n$. ¦ **Which term wins?** Take $A=\max|a_k|$ and $|z|=R\ge1+A$. The lower terms together are at most $A\frac{R^n-1}{R-1}\le R^n-1$, and that is less than $|z^n|=R^n$.
. **Hitung.** $z^n$ punya $n$ nol di dalam lingkaran itu, jadi polinomnya juga. Ketaksamaan yang sama menunjukkan bahwa di lingkaran itu dan di luarnya tidak ada nol. $\blacksquare$ ¦ **Count.** $z^n$ has $n$ zeros inside that circle, so the polynomial has too. The same inequality shows that there are no zeros on the circle or outside it. $\blacksquare$
}
{ **Akar bergerak tanpa melompat.** Mengapa akar sebuah polinom bergerak secara kontinu kalau koefisiennya diubah sedikit? ¦ **Roots move without jumping.** Why do the roots of a polynomial move continuously when its coefficients are changed a little?
. **Sebuah lingkaran kecil.** Ambil $C$ di sekitar sebuah akar $a$ dengan kelipatan $m$, sekecil itu sehingga tidak ada akar lain di dalamnya atau di atasnya. Di $C$ berlaku $|p|\ge\delta$ untuk sebuah $\delta>0$. Kalau perubahan koefisiennya cukup kecil, $p$ di $C$ berubah kurang dari $\delta$. ¦ **A small circle.** Take $C$ around a root $a$ of multiplicity $m$, so small that no other root lies inside or on it. On $C$ we have $|p|\ge\delta$ for some $\delta>0$. If the change of the coefficients is small enough, $p$ changes on $C$ by less than $\delta$.
. **Pakai Rouché.** Jadi di dalam $C$ tetap ada $m$ akar, sekecil apa pun $C$ dipilih. $\blacksquare$ ¦ **Use Rouché.** So there are still $m$ roots inside $C$, however small $C$ is chosen. $\blacksquare$
. **Artinya.** Kalau sebuah parameter diubah, kestabilan hanya bisa hilang saat sebuah kutub melewati sumbu imajiner. Itulah dasar diagram tempat kedudukan akar. ¦ **What it means.** If a parameter is changed, stability can only be lost when a pole crosses the imaginary axis. That is the basis of the root locus diagram.
}
? $f=\frac{z^2(z-3)}{(z-1)^4}$ dan $C$ lingkaran $|z|=2$. Berapa kali $f(C)$ mengelilingi 0? ¦ $f=\frac{z^2(z-3)}{(z-1)^4}$ and $C$ is the circle $|z|=2$. How many times does $f(C)$ go around 0?
+ $-2$
- 2
- $-1$
- 3
^ Di dalam ada nol ganda di 0 dan kutub orde 4 di 1, jadi $Z-P=2-4$. ¦ Inside there are a double zero at 0 and a pole of order 4 at 1, so $Z-P=2-4$.
? Berapa akar $z^4-5z+1$ yang terletak di $|z|<1$? ¦ How many roots of $z^4-5z+1$ lie in $|z|<1$?
+ 1
- 4
- 0
- 3
^ Di $|z|=1$ suku $5z$ menang, karena $5>1+1$, dan ia punya satu nol. ¦ On $|z|=1$ the term $5z$ wins, because $5>1+1$, and it has one zero.
? $p$ berderajat 5, dan sudut $p(i\omega)$ naik $\frac\pi2$ untuk $\omega$ dari 0 ke $\infty$. Berapa akar di setengah bidang kanan? ¦ $p$ has degree 5, and the angle of $p(i\omega)$ rises by $\frac\pi2$ for $\omega$ from 0 to $\infty$. How many roots lie in the right half plane?
+ 2
- 1
- 3
- 0
^ $5-2Z=1$, jadi $Z=2$. ¦ $5-2Z=1$, so $Z=2$.
? Ke arah mana garis Bromwich ditutup untuk $t<0$? ¦ Which way is the Bromwich line closed for $t<0$?
+ Ke kanan ¦ To the right
- Ke kiri ¦ To the left
- Ke atas ¦ Upwards
- Ke arah mana saja ¦ Either way
^ Untuk $t<0$ $|e^{st}|$ mengecil ke kanan. ¦ For $t<0$, $|e^{st}|$ shrinks to the right.
? Apa transformasi Laplace balik dari $\frac1{(s+2)^3}$ untuk $t>0$? ¦ What is the inverse Laplace transform of $\frac1{(s+2)^3}$ for $t>0$?
+ $\frac{t^2}2e^{-2t}$
- $t^2e^{-2t}$
- $\frac{t^3}6e^{-2t}$
- $\frac12e^{-2t}$
^ Residu orde tiga adalah $\frac1{2!}\frac{d^2}{ds^2}e^{st}$ di $s=-2$. ¦ The residue of order three is $\frac1{2!}\frac{d^2}{ds^2}e^{st}$ at $s=-2$.
? Garis Bromwich digeser ke kiri melewati satu kutub sederhana. Apa yang terjadi dengan nilai integralnya? ¦ The Bromwich line is moved left past one simple pole. What happens to the value of the integral?
+ Berkurang sebesar residu kutub itu ¦ It drops by the residue of that pole
- Tidak berubah ¦ It does not change
- Menjadi nol ¦ It becomes zero
- Menjadi tak hingga ¦ It becomes infinite
^ Memilih garis berarti memilih daerah konvergensinya, dan dengan itu sinyalnya. ¦ Choosing the line means choosing the region of convergence, and with it the signal.
`),
];
