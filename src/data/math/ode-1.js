// Differential equations 1–5: first order. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const FIRST_ORDER = [
lesson('pd-arah', 'pd-satu', 'Medan arah dan keunikan ¦ Direction fields and uniqueness', 'Melihat solusi tanpa menghitungnya, lalu membuktikan kapan solusinya ada dan cuma satu. ¦ Seeing solutions without computing them, then proving when a solution exists and is the only one.', String.raw`
. Persamaan diferensial memberi tahu **kemiringan** di tiap titik: $y'=f(x,y)$. Solusinya adalah kurva yang menuruti kemiringan itu di mana-mana. Kebanyakan persamaan nggak punya rumus solusi, tapi hampir semuanya bisa dibaca dari gambarnya. ¦ A differential equation tells you the **slope** at each point: $y'=f(x,y)$. A solution is a curve that obeys that slope everywhere. Most equations have no formula for their solution, but nearly all can be read from the picture.
# Medan arah ¦ Direction fields
. Kurva $f(x,y)=m$ disebut **isoklin**: di sana semua solusi miring $m$. Gambar beberapa isoklin, beri garis kecil dengan kemiringan yang pas, lalu ikuti. ¦ A curve $f(x,y)=m$ is an **isocline**: there every solution has slope $m$. Draw a few isoclines, mark small lines with the right slope, and follow them.
{= Sketsa solusi $y'=x-y$. ¦ Sketch the solutions of $y'=x-y$.
. Isoklinnya garis sejajar $y=x-m$. Isoklin $m=1$, yaitu $y=x-1$, kemiringannya juga 1. Jadi garis itu sendiri adalah solusi ✓. ¦ The isoclines are the parallel lines $y=x-m$. The isocline $m=1$, that is $y=x-1$, has slope 1 itself. So that line is a solution ✓.
. Di atasnya kemiringan lebih kecil dari 1, di bawahnya lebih besar. Jadi semua solusi lain mendekat ke garis itu. Rumusnya $y=x-1+Ce^{-x}$. Cek: $y'=1-Ce^{-x}=x-y$ ✓. ¦ Above it the slope is less than 1, below it more. So all other solutions come closer to that line. The formula is $y=x-1+Ce^{-x}$. Check: $y'=1-Ce^{-x}=x-y$ ✓.
}
& pd-medan Solusi $y'=x-y$ dari beberapa titik awal. Penggeser: $y(0)$ untuk kurva yang tebal. Semuanya menuju garis $y=x-1$. ¦ Solutions of $y'=x-y$ from several starting points. Slider: $y(0)$ of the first curve. They all approach the line $y=x-1$.
# Keunikan nggak gratis ¦ Uniqueness is not free
. $y'=3y^{2/3}$ dengan $y(0)=0$ punya solusi $y=0$. Ia juga punya solusi $y=x^3$. Dan juga $y=0$ sampai $x=c$ lalu $(x-c)^3$, untuk $c\ge0$ berapa pun. Masa depannya nggak ditentukan masa kini. ¦ $y'=3y^{2/3}$ with $y(0)=0$ has the solution $y=0$. It also has the solution $y=x^3$. And also $y=0$ up to $x=c$ followed by $(x-c)^3$, for any $c\ge0$. The present does not determine the future.
. Penyebabnya: di $y=0$, $\frac{\partial f}{\partial y}=2y^{-1/3}$ tak hingga. Syarat yang mencegahnya adalah **Lipschitz**: ada $L$ dengan $|f(x,y)-f(x,z)|\le L|y-z|$. Batas pada $\left|\frac{\partial f}{\partial y}\right|$ sudah cukup untuk itu. ¦ The cause: at $y=0$, $\frac{\partial f}{\partial y}=2y^{-1/3}$ is infinite. The condition that prevents it is the **Lipschitz** condition: there is an $L$ with $|f(x,y)-f(x,z)|\le L|y-z|$. A bound on $\left|\frac{\partial f}{\partial y}\right|$ is enough for that.
{! (Picard) Kalau $f$ kontinu dan Lipschitz di $y$, maka $y'=f(x,y)$, $y(x_0)=y_0$ punya tepat satu solusi di sekitar $x_0$. ¦ (Picard) If $f$ is continuous and Lipschitz in $y$, then $y'=f(x,y)$, $y(x_0)=y_0$ has exactly one solution near $x_0$.
. **Asumsi:** di persegi panjang $|x-x_0|\le a$, $|y-y_0|\le b$, $|f|\le M$ dan konstanta Lipschitz-nya $L$. Pilih $\delta\le\min\left(a,\frac bM\right)$ dengan $L\delta<1$. ¦ **Assumption:** on the rectangle $|x-x_0|\le a$, $|y-y_0|\le b$ we have $|f|\le M$ and the Lipschitz constant $L$. Choose $\delta\le\min\left(a,\frac bM\right)$ with $L\delta<1$.
. Persamaannya setara dengan $y(x)=y_0+\int_{x_0}^xf(s,y(s))\,ds$. Sebut ruas kanan $P(y)$. Karena $|P(y)-y_0|\le M\delta\le b$, hasilnya tetap di dalam persegi panjang ✓. ¦ The equation is equivalent to $y(x)=y_0+\int_{x_0}^xf(s,y(s))\,ds$. Call the right side $P(y)$. Since $|P(y)-y_0|\le M\delta\le b$, the result stays in the rectangle ✓.
. $\max|P(y)-P(z)|\le L\delta\max|y-z|$. Jadi $P$ menyusutkan jarak antara dua fungsi. Mulai dari $y_0$, ulangi $y_{n+1}=P(y_n)$: selisih berurutan mengecil seperti $(L\delta)^n$, jadi deretnya konvergen seragam ke $y$ dengan $P(y)=y$ ✓. ¦ $\max|P(y)-P(z)|\le L\delta\max|y-z|$. So $P$ shrinks the distance between two functions. Start with $y_0$ and repeat $y_{n+1}=P(y_n)$: successive differences shrink like $(L\delta)^n$, so the series converges uniformly to a $y$ with $P(y)=y$ ✓.
. Dua solusi $y$ dan $z$ memenuhi $\max|y-z|\le L\delta\max|y-z|$ dengan $L\delta<1$, jadi selisihnya nol. $\blacksquare$ ¦ Two solutions $y$ and $z$ satisfy $\max|y-z|\le L\delta\max|y-z|$ with $L\delta<1$, so their difference is zero. $\blacksquare$
. **Batas berlakunya:** "di sekitar $x_0$" itu serius. $y'=y^2$, $y(0)=1$ mulus di mana-mana, tapi solusinya $\frac1{1-x}$ meledak di $x=1$. ¦ **Where it stops:** "near $x_0$" is meant seriously. $y'=y^2$, $y(0)=1$ is smooth everywhere, but its solution $\frac1{1-x}$ blows up at $x=1$.
}
. Akibat yang dipakai terus: dua kurva solusi **nggak pernah berpotongan**. Jadi satu solusi yang kamu tahu menjadi pagar untuk semua yang lain. ¦ A consequence used all the time: two solution curves **never cross**. So one solution you know is a fence for all the others.
# Seberapa peka pada titik awal? ¦ How sensitive to the start?
{! (Grönwall) Kalau $y$ dan $z$ dua solusi dan $f$ Lipschitz dengan konstanta $L$, maka $|y(x)-z(x)|\le|y(x_0)-z(x_0)|\,e^{L|x-x_0|}$. ¦ (Grönwall) If $y$ and $z$ are two solutions and $f$ is Lipschitz with constant $L$, then $|y(x)-z(x)|\le|y(x_0)-z(x_0)|\,e^{L|x-x_0|}$.
. **Asumsi:** keduanya ada di seluruh selang yang dilihat, dan $x\ge x_0$ (sisi kiri sama saja). ¦ **Assumption:** both exist on the whole interval considered, and $x\ge x_0$ (the left side is the same).
. Misalkan $w=(y-z)^2$. $w'=2(y-z)(f(x,y)-f(x,z))\le2Lw$ ✓. ¦ Let $w=(y-z)^2$. $w'=2(y-z)(f(x,y)-f(x,z))\le2Lw$ ✓.
. $\left(we^{-2Lx}\right)'=(w'-2Lw)e^{-2Lx}\le0$, jadi $w(x)\le w(x_0)e^{2L(x-x_0)}$. Ambil akarnya. $\blacksquare$ ¦ $\left(we^{-2Lx}\right)'=(w'-2Lw)e^{-2Lx}\le0$, so $w(x)\le w(x_0)e^{2L(x-x_0)}$. Take the root. $\blacksquare$
. **Batas berlakunya:** ini batas terburuk. $y'=-y$ punya $L=1$, tapi solusinya malah merapat. Sebaliknya, untuk cuaca batas ini hampir tercapai: galat kecil tumbuh eksponensial, dan ramalan dua minggu jadi nggak ada gunanya. ¦ **Where it stops:** this is the worst case. $y'=-y$ has $L=1$, yet its solutions come together. For the weather, on the other hand, the bound is nearly reached: small errors grow exponentially, and a two-week forecast becomes useless.
}
{= $y'=\sin(xy)$, $|x|\le2$. Titik awalnya diukur dengan galat $10^{-6}$ di $x=0$. Galat terburuk di $x=2$? ¦ $y'=\sin(xy)$, $|x|\le2$. The start at $x=0$ is measured with an error of $10^{-6}$. The worst error at $x=2$?
. $\left|\frac{\partial f}{\partial y}\right|=|x\cos(xy)|\le|x|$. Pakai $L=2$: $10^{-6}e^4=5.5\cdot10^{-5}$. ¦ $\left|\frac{\partial f}{\partial y}\right|=|x\cos(xy)|\le|x|$. With $L=2$: $10^{-6}e^4=5.5\cdot10^{-5}$.
. Lebih teliti, pakai $L(x)=|x|$ di dalam bukti: $e^{\int_0^2x\,dx}=e^2$, jadi $7.4\cdot10^{-6}$. ¦ More carefully, use $L(x)=|x|$ inside the proof: $e^{\int_0^2x\,dx}=e^2$, so $7.4\cdot10^{-6}$.
}
# Tantangan ¦ Challenges
{ (Ember bocor) Tinggi air di ember yang bocor memenuhi $h'=-k\sqrt h$. Kamu datang dan embernya sudah kosong. Kenapa kamu nggak bisa tahu kapan ia kosong, dan apa hubungannya dengan teorema tadi? ¦ (The leaking bucket) The height of water in a leaking bucket obeys $h'=-k\sqrt h$. You arrive and the bucket is empty. Why can you not tell when it emptied, and what has that to do with the theorem?
. Untuk $h>0$: $(\sqrt h)'=-\frac k2$, jadi $h=\frac{k^2}4(c-t)^2$ sampai $t=c$, lalu $h=0$. Tiap $c$ di masa lalu memberi keadaan yang sama sekarang ✓. ¦ For $h>0$: $(\sqrt h)'=-\frac k2$, so $h=\frac{k^2}4(c-t)^2$ until $t=c$, then $h=0$. Every $c$ in the past gives the same state now ✓.
. $\sqrt h$ nggak Lipschitz di $h=0$. Mundur dalam waktu, solusinya bercabang di sana. Maju, solusinya tetap tunggal, karena $-\sqrt h$ makin turun kalau $h$ naik, jadi jarak dua solusi nggak bisa tumbuh. $\blacksquare$ ¦ $\sqrt h$ is not Lipschitz at $h=0$. Backwards in time the solutions branch there. Forwards the solution is still unique, because $-\sqrt h$ falls as $h$ rises, so the distance between two solutions cannot grow. $\blacksquare$
}
{ (Dua pagar) $y'=x^2+y^2$, $y(0)=1$ nggak punya rumus dengan fungsi biasa. Buktikan bahwa solusinya meledak di suatu titik antara $\frac\pi4$ dan 1. ¦ (Two fences) $y'=x^2+y^2$, $y(0)=1$ has no formula in ordinary functions. Prove that the solution blows up somewhere between $\frac\pi4$ and 1.
. Untuk $x>0$: $y'>y^2$, jadi $\left(-\frac1y\right)'>1$ dan $y>\frac1{1-x}$. Ia harus meledak sebelum $x=1$ ✓. ¦ For $x>0$: $y'>y^2$, so $\left(-\frac1y\right)'>1$ and $y>\frac1{1-x}$. It must blow up before $x=1$ ✓.
. Selama $x<1$: $y'<1+y^2$, jadi $(\arctan y)'<1$ dan $y<\tan\left(x+\frac\pi4\right)$, yang masih terhingga sampai $x=\frac\pi4=0.785$ ✓. Hitungan numerik memberi 0.970. $\blacksquare$ ¦ While $x<1$: $y'<1+y^2$, so $(\arctan y)'<1$ and $y<\tan\left(x+\frac\pi4\right)$, which is finite up to $x=\frac\pi4=0.785$ ✓. A numerical calculation gives 0.970. $\blacksquare$
}
{ (Iterasi Picard) Jalankan $y_{n+1}=P(y_n)$ untuk $y'=2xy$, $y(0)=1$. Deret apa yang muncul? ¦ (Picard's iteration) Run $y_{n+1}=P(y_n)$ for $y'=2xy$, $y(0)=1$. Which series appears?
. $y_0=1$, $y_1=1+\int_0^x2s\,ds=1+x^2$, $y_2=1+\int_0^x2s(1+s^2)ds=1+x^2+\frac{x^4}2$. ¦ $y_0=1$, $y_1=1+\int_0^x2s\,ds=1+x^2$, $y_2=1+\int_0^x2s(1+s^2)ds=1+x^2+\frac{x^4}2$.
. Induksi: suku $\frac{x^{2k}}{k!}$ berubah jadi $\int_0^x\frac{2s^{2k+1}}{k!}ds=\frac{x^{2k+2}}{(k+1)!}$ ✓. Limitnya $e^{x^2}$, untuk semua $x$. $\blacksquare$ ¦ Induction: the term $\frac{x^{2k}}{k!}$ becomes $\int_0^x\frac{2s^{2k+1}}{k!}ds=\frac{x^{2k+2}}{(k+1)!}$ ✓. The limit is $e^{x^2}$, for all $x$. $\blacksquare$
}
? Isoklin $y'=x^2+y^2$ berbentuk? ¦ The isoclines of $y'=x^2+y^2$ are?
+ Lingkaran ¦ Circles
- Garis lurus ¦ Straight lines
- Parabola ¦ Parabolas
- Hiperbola ¦ Hyperbolas
^ $x^2+y^2=m$.
? Mana yang **nggak** dijamin punya solusi tunggal lewat $(0,0)$? ¦ Which is **not** guaranteed a unique solution through $(0,0)$?
+ $y'=\sqrt{|y|}$
- $y'=|y|$
- $y'=y^2$
- $y'=\sin(x+y)$
^ $\sqrt{|y|}$ tegak di 0. $|y|$ Lipschitz dengan $L=1$. ¦ $\sqrt{|y|}$ is vertical at 0. $|y|$ is Lipschitz with $L=1$.
? $y'=y(2-y)$ dan $y(0)=1$. Bisakah $y(5)=3$? ¦ $y'=y(2-y)$ and $y(0)=1$. Can $y(5)=3$?
+ Nggak, kurvanya harus menyeberangi solusi $y=2$ ¦ No, the curve would have to cross the solution $y=2$
- Bisa, kalau $x$ cukup besar ¦ Yes, for large enough $x$
- Bisa, karena $y'>0$ di $y=1$ ¦ Yes, because $y'>0$ at $y=1$
- Nggak bisa ditentukan tanpa rumus ¦ It cannot be decided without a formula
^ $y=2$ adalah solusi, dan solusi nggak berpotongan. ¦ $y=2$ is a solution, and solutions do not cross.
? $y'=y^2$, $y(0)=4$. Meledak di $x=$? ¦ $y'=y^2$, $y(0)=4$. It blows up at $x=$?
+ $\frac14$
- $4$
- $1$
- $\frac12$
^ $y=\frac1{1/4-x}$.
? Garis mana yang menjadi solusi $y'=2x+y$? ¦ Which line is a solution of $y'=2x+y$?
+ $y=-2x-2$
- $y=2x$
- $y=-2x$
- $y=2x+2$
^ $y'=-2$ dan $2x+(-2x-2)=-2$ ✓. ¦ $y'=-2$ and $2x+(-2x-2)=-2$ ✓.
? Konstanta Lipschitz naik dua kali. Batas Grönwall untuk galat setelah waktu yang sama? ¦ The Lipschitz constant doubles. Grönwall's bound on the growth of an error after the same time?
+ Faktor pertumbuhannya dikuadratkan ¦ The growth factor is squared
- Faktor pertumbuhannya dua kali ¦ The growth factor doubles
- Nggak berubah ¦ It does not change
- Faktor pertumbuhannya empat kali ¦ The growth factor is four times larger
^ $e^{2Lx}=\left(e^{Lx}\right)^2$.
`),
lesson('pd-numerik', 'pd-satu', 'Metode numerik ¦ Numerical methods', 'Dari mana orde galat berasal, kenapa Runge-Kutta begitu murah, dan kapan langkahnya yang menentukan, bukan ketelitiannya. ¦ Where the order of the error comes from, why Runge-Kutta is so cheap, and when stability rather than accuracy sets the step.', String.raw`
. [Simulasi dengan langkah waktu](#/math/lessons/py-simulasi) memakai Euler: ikuti kemiringan sejauh $h$, ulangi. Galatnya sebanding dengan $h$, jadi tiap angka tambahan butuh sepuluh kali kerja. Di sini kita menebusnya dengan metode yang lebih pintar. ¦ [Simulating with time steps](#/math/lessons/py-simulasi) used Euler: follow the slope for a distance $h$ and repeat. Its error is proportional to $h$, so each extra digit costs ten times the work. Here we do better with cleverer methods.
# Dari galat satu langkah ke galat total ¦ From one step to the total
{! Kalau galat satu langkah paling besar $Ch^{p+1}$, galat di waktu tetap $T$ paling besar $\frac{C\left(e^{LT}-1\right)}Lh^p$. ¦ If the error of one step is at most $Ch^{p+1}$, the error at a fixed time $T$ is at most $\frac{C\left(e^{LT}-1\right)}Lh^p$.
. **Asumsi:** satu langkah metode mengalikan jarak dua titik awal paling banyak $1+Lh$. Untuk Euler itu langsung dari Lipschitz. ¦ **Assumption:** one step of the method multiplies the distance between two starting points by at most $1+Lh$. For Euler that follows from the Lipschitz condition.
. Galat $E_{n+1}\le(1+Lh)E_n+Ch^{p+1}$: galat lama yang dibawa, ditambah galat baru ✓. ¦ The error obeys $E_{n+1}\le(1+Lh)E_n+Ch^{p+1}$: the old error carried along plus a new one ✓.
. Deret geometri: $E_n\le Ch^{p+1}\frac{(1+Lh)^n-1}{Lh}$, dan $(1+Lh)^n\le e^{Lnh}=e^{LT}$. $\blacksquare$ ¦ A geometric series: $E_n\le Ch^{p+1}\frac{(1+Lh)^n-1}{Lh}$, and $(1+Lh)^n\le e^{Lnh}=e^{LT}$. $\blacksquare$
. **Batas berlakunya:** faktor $e^{LT}$ biasanya terlalu pesimis, dan untuk $h$ yang sangat kecil pembulatan komputer ($\approx10^{-16}$ per langkah) mengambil alih. ¦ **Where it stops:** the factor $e^{LT}$ is usually too pessimistic, and for very small $h$ rounding in the computer ($\approx10^{-16}$ per step) takes over.
}
. Jadi satu pangkat hilang karena jumlah langkahnya $\frac Th$. Metode berorde $p$: galat $\propto h^p$. ¦ So one power is lost because there are $\frac Th$ steps. A method of order $p$ has an error $\propto h^p$.
# Runge-Kutta ¦ Runge-Kutta
. Euler memakai kemiringan di **awal** langkah. Kemiringan di **tengah** jauh lebih mewakili. Titik tengahnya sendiri ditebak dengan setengah langkah Euler. ¦ Euler uses the slope at the **start** of the step. The slope in the **middle** is far more representative. The midpoint itself is guessed with half an Euler step.
= k_1=f(t,y),\quad k_2=f\left(t+\tfrac h2,\ y+\tfrac h2k_1\right),\quad y_{n+1}=y_n+hk_2
{! Metode titik tengah berorde 2. ¦ The midpoint method has order 2.
. **Asumsi:** $f$ punya turunan kedua yang kontinu. ¦ **Assumption:** $f$ has continuous second derivatives.
. Solusi sebenarnya: $y(t+h)=y+hf+\frac{h^2}2(f_t+f_yf)+O(h^3)$, karena $y''=f_t+f_yy'$ ✓. ¦ The true solution: $y(t+h)=y+hf+\frac{h^2}2(f_t+f_yf)+O(h^3)$, because $y''=f_t+f_yy'$ ✓.
. $k_2=f+\frac h2f_t+\frac h2f_yf+O(h^2)$, jadi $hk_2=hf+\frac{h^2}2(f_t+f_yf)+O(h^3)$. Sama sampai $h^2$, jadi galat satu langkah $O(h^3)$. $\blacksquare$ ¦ $k_2=f+\frac h2f_t+\frac h2f_yf+O(h^2)$, so $hk_2=hf+\frac{h^2}2(f_t+f_yf)+O(h^3)$. They agree up to $h^2$, so the error of one step is $O(h^3)$. $\blacksquare$
. **Batas berlakunya:** kalau $f$ melompat (saklar menutup, bola memantul), ordenya jatuh ke 1. Hentikan langkah tepat di lompatannya. ¦ **Where it stops:** if $f$ jumps (a switch closes, a ball bounces), the order falls to 1. End a step exactly at the jump.
}
. Metode kerja sehari-hari adalah **RK4**: empat kemiringan, galat $h^4$. ¦ The everyday method is **RK4**: four slopes, an error of $h^4$.
= k_3=f\left(t+\tfrac h2,\ y+\tfrac h2k_2\right),\quad k_4=f(t+h,\ y+hk_3)
= y_{n+1}=y_n+\tfrac h6(k_1+2k_2+2k_3+k_4)
{= Satu langkah $h=0.1$ untuk $y'=y$, $y(0)=1$. Bandingkan ketiganya. ¦ One step of $h=0.1$ for $y'=y$, $y(0)=1$. Compare the three.
. Euler $1+h=1.1$. Titik tengah $1+h+\frac{h^2}2=1.105$. RK4 $1+h+\frac{h^2}2+\frac{h^3}6+\frac{h^4}{24}=1.10517083$. ¦ Euler $1+h=1.1$. Midpoint $1+h+\frac{h^2}2=1.105$. RK4 $1+h+\frac{h^2}2+\frac{h^3}6+\frac{h^4}{24}=1.10517083$.
. Yang benar $e^{0.1}=1.10517092$. Galatnya $5\cdot10^{-3}$, $1.7\cdot10^{-4}$, $8.5\cdot10^{-8}$. Empat kali kerja, enam puluh ribu kali lebih teliti. ¦ The truth is $e^{0.1}=1.10517092$. The errors are $5\cdot10^{-3}$, $1.7\cdot10^{-4}$, $8.5\cdot10^{-8}$. Four times the work, sixty thousand times more accurate.
}
& pd-orde Galat di $t=1$ untuk $y'=-ky$ terhadap jumlah langkah, keduanya dalam skala logaritma. Kemiringannya adalah orde metodenya: $-1$, $-2$, $-4$. ¦ The error at $t=1$ for $y'=-ky$ against the number of steps, both on logarithmic scales. The slopes are the orders of the methods: $-1$, $-2$, $-4$.
# Kestabilan ¦ Stability
. Uji setiap metode dengan $y'=\lambda y$. Satu langkah mengalikan dengan $R(z)$, $z=\lambda h$. Solusi yang seharusnya meluruh cuma meluruh kalau $|R(z)|<1$. ¦ Test each method on $y'=\lambda y$. One step multiplies by $R(z)$, $z=\lambda h$. A solution that should decay does so only if $|R(z)|<1$.
| Metode ¦ Method | $R(z)$ | Batas untuk $\lambda<0$ ¦ Limit for $\lambda<0$
| Euler | $1+z$ | $\lvert\lambda\rvert h<2$
| Titik tengah ¦ Midpoint | $1+z+\frac{z^2}2$ | $\lvert\lambda\rvert h<2$
| RK4 | $1+z+\frac{z^2}2+\frac{z^3}6+\frac{z^4}{24}$ | $\lvert\lambda\rvert h<2.785$
| Euler mundur ¦ Backward Euler | $\frac1{1-z}$ | Selalu stabil ¦ Always stable
| Trapesium ¦ Trapezoid | $\frac{1+z/2}{1-z/2}$ | Selalu stabil ¦ Always stable
{! Metode trapesium stabil persis untuk $\operatorname{Re}z<0$, sama dengan persamaan aslinya. ¦ The trapezoid method is stable exactly for $\operatorname{Re}z<0$, just like the equation itself.
. **Asumsi:** persamaan uji $y'=\lambda y$ dengan $\lambda$ kompleks. Langkahnya $y_{n+1}=y_n+\frac h2\lambda(y_n+y_{n+1})$. ¦ **Assumption:** the test equation $y'=\lambda y$ with complex $\lambda$. The step is $y_{n+1}=y_n+\frac h2\lambda(y_n+y_{n+1})$.
. $|R|<1$ berarti $|z+2|<|z-2|$: $z$ lebih dekat ke $-2$ daripada ke $2$. Itu persis setengah bidang kiri. $\blacksquare$ ¦ $|R|<1$ means $|z+2|<|z-2|$: $z$ is nearer to $-2$ than to $2$. That is exactly the left half plane. $\blacksquare$
. **Batas berlakunya:** untuk $z\to-\infty$, $R\to-1$: bagian yang cepat nggak mati, ia berganti tanda. Dan metode implisit harus menyelesaikan persamaan di tiap langkah. ¦ **Where it stops:** for $z\to-\infty$, $R\to-1$: a fast part does not die, it flips sign. And an implicit method must solve an equation at every step.
}
{= Sensor suhu: $y'=-1000(y-\cos t)$. Solusinya selambat $\cos t$. Berapa langkah RK4 untuk 10 detik? ¦ A temperature sensor: $y'=-1000(y-\cos t)$. The solution is as slow as $\cos t$. How many RK4 steps for 10 seconds?
. $h<\frac{2.785}{1000}$, jadi paling sedikit 3591 langkah, walau 50 titik sudah cukup untuk menggambar $\cos t$. ¦ $h<\frac{2.785}{1000}$, so at least 3591 steps, although 50 points would be enough to draw $\cos t$.
. Persamaan seperti ini disebut **kaku** (*stiff*). Pakai metode implisit: langkahnya ditentukan ketelitian, bukan kestabilan. ¦ Such an equation is called **stiff**. Use an implicit method: then accuracy sets the step, not stability.
}
# Tantangan ¦ Challenges
{ (Mengukur orde) Sebuah program memberi 2.69486, 2.71184, 2.71659 dengan $h$, $\frac h2$, $\frac h4$. Taksir ordenya, lalu nilai yang benar. ¦ (Measuring the order) A program gives 2.69486, 2.71184, 2.71659 with $h$, $\frac h2$, $\frac h4$. Estimate its order, then the true value.
. Galat $\approx Ch^p$, jadi selisih berurutan mengecil dengan faktor $2^p$: $\frac{0.01698}{0.00475}=3.57$, $p=1.84$, menuju 2 ✓. ¦ The error is $\approx Ch^p$, so successive differences shrink by a factor $2^p$: $\frac{0.01698}{0.00475}=3.57$, $p=1.84$, heading for 2 ✓.
. Ekstrapolasi: $2.71659+\frac{0.00475}{2^2-1}=2.71817$. (Itu memang $e$ dengan titik tengah, $h=\frac14$.) $\blacksquare$ ¦ Extrapolate: $2.71659+\frac{0.00475}{2^2-1}=2.71817$. (It is indeed $e$ by the midpoint method, $h=\frac14$.) $\blacksquare$
}
{ (Simpson bersembunyi) Tunjukkan bahwa untuk $y'=f(t)$ RK4 menjadi aturan Simpson, dan bahwa aturan itu tepat untuk polinom derajat 3. ¦ (Simpson in hiding) Show that for $y'=f(t)$ RK4 becomes Simpson's rule, and that the rule is exact for polynomials of degree 3.
. $k_1=f(t)$, $k_2=k_3=f\left(t+\frac h2\right)$, $k_4=f(t+h)$: $\frac h6\left(f_0+4f_{1/2}+f_1\right)$ ✓. ¦ $k_1=f(t)$, $k_2=k_3=f\left(t+\frac h2\right)$, $k_4=f(t+h)$: $\frac h6\left(f_0+4f_{1/2}+f_1\right)$ ✓.
. Ukur dari titik tengah. $s$ dan $s^3$ ganjil: integral dan aturannya sama-sama 0. $1$: $h$ dan $\frac h6\cdot6$ ✓. $s^2$: $\frac{h^3}{12}$ dan $\frac h6\cdot2\cdot\frac{h^2}4=\frac{h^3}{12}$ ✓. $\blacksquare$ ¦ Measure from the midpoint. $s$ and $s^3$ are odd: the integral and the rule both give 0. $1$: $h$ and $\frac h6\cdot6$ ✓. $s^2$: $\frac{h^3}{12}$ and $\frac h6\cdot2\cdot\frac{h^2}4=\frac{h^3}{12}$ ✓. $\blacksquare$
}
{ (Lompat katak) Pegas $x''=-\omega^2x$ dihitung dengan $x_{n+1}-2x_n+x_{n-1}=-\omega^2h^2x_n$. Kapan hasilnya terbatas, dan frekuensi apa yang keluar? ¦ (Leapfrog) The spring $x''=-\omega^2x$ is computed with $x_{n+1}-2x_n+x_{n-1}=-\omega^2h^2x_n$. When does the result stay bounded, and which frequency comes out?
. Coba $x_n=r^n$: $r+\frac1r=2-\omega^2h^2$. Hasil kali kedua akarnya 1. Kalau $|2-\omega^2h^2|<2$, akarnya $e^{\pm i\theta}$, jadi terbatas: syaratnya $\omega h<2$ ✓. ¦ Try $x_n=r^n$: $r+\frac1r=2-\omega^2h^2$. The product of the roots is 1. If $|2-\omega^2h^2|<2$, they are $e^{\pm i\theta}$, so the result is bounded: the condition is $\omega h<2$ ✓.
. $2\cos\theta=2-\omega^2h^2$ berarti $\sin\frac\theta2=\frac{\omega h}2$. Frekuensi hasil $\frac\theta h=\frac2h\arcsin\frac{\omega h}2>\omega$: amplitudonya tepat, jamnya sedikit terlalu cepat. Untuk $\omega h=0.5$ selisihnya 1.07%. $\blacksquare$ ¦ $2\cos\theta=2-\omega^2h^2$ means $\sin\frac\theta2=\frac{\omega h}2$. The resulting frequency is $\frac\theta h=\frac2h\arcsin\frac{\omega h}2>\omega$: the amplitude is right, the clock runs slightly fast. For $\omega h=0.5$ the difference is 1.07%. $\blacksquare$
}
? $h$ dibagi 10 dengan RK4. Galatnya turun kira-kira? ¦ $h$ is divided by 10 in RK4. The error falls by about?
+ 10 000 kali ¦ A factor 10,000
- 4 kali ¦ A factor 4
- 10 kali ¦ A factor 10
- 100 000 kali ¦ A factor 100,000
^ Orde 4: $10^4$. Yang $10^5$ itu galat **satu** langkah. ¦ Order 4: $10^4$. The $10^5$ belongs to the error of **one** step.
? $y'=-50y$ dengan Euler. $h$ terbesar yang masih meluruh? ¦ $y'=-50y$ with Euler. The largest $h$ that still decays?
+ 0.04
- 0.02
- 0.4
- 0.05
^ $|1-50h|<1$, jadi $h<\frac2{50}$. ¦ $|1-50h|<1$, so $h<\frac2{50}$.
? Euler, $y'=2t$, $y(0)=0$, $h=1$. $y(3)$ versi Euler? ¦ Euler, $y'=2t$, $y(0)=0$, $h=1$. Euler's $y(3)$?
+ 6
- 9
- 12
- 3
^ $0+2+4$. Yang benar 9. ¦ $0+2+4$. The truth is 9.
? Kenapa Euler nggak pernah cocok untuk pegas tanpa redaman? ¦ Why is Euler never suitable for an undamped spring?
+ $|1+i\omega h|>1$ untuk semua $h$ ¦ $|1+i\omega h|>1$ for every $h$
- Karena ordenya cuma 1 ¦ Because its order is only 1
- Karena $\omega$ real ¦ Because $\omega$ is real
- Karena butuh dua syarat awal ¦ Because it needs two initial conditions
^ Amplitudonya selalu tumbuh. ¦ The amplitude always grows.
? Metode implisit sepadan untuk persamaan yang? ¦ An implicit method pays off for equations that are?
+ Kaku ¦ Stiff
- Linear ¦ Linear
- Tanpa redaman ¦ Undamped
- Berorde satu ¦ First order
^ Di sana kestabilan, bukan ketelitian, yang membatasi langkah. ¦ There stability, not accuracy, limits the step.
? Galat satu langkah sebuah metode adalah $O(h^3)$. Ordenya? ¦ The error of one step of a method is $O(h^3)$. Its order?
+ 2
- 3
- 4
- 1
^ Satu pangkat hilang karena $\frac Th$ langkah. ¦ One power is lost over $\frac Th$ steps.
`),
lesson('pd-linear', 'pd-satu', 'Orde satu linear ¦ First-order linear equations', 'Satu trik, faktor integrasi, menyelesaikan semua persamaan linear orde satu. ¦ One trick, the integrating factor, solves every first-order linear equation.', String.raw`
. Rangkaian RC, tangki pencampur, kopi yang mendingin, obat di dalam darah: semuanya $y'+p(t)y=q(t)$. Kiri adalah sistemnya, kanan adalah masukannya. ¦ RC circuits, mixing tanks, cooling coffee, medicine in the blood: all are $y'+p(t)y=q(t)$. The left side is the system, the right side its input.
# Faktor integrasi ¦ The integrating factor
{! Semua solusi $y'+p(t)y=q(t)$ adalah $y=\frac1\mu\left(\int\mu q\,dt+C\right)$ dengan $\mu=e^{\int p\,dt}$. ¦ All solutions of $y'+p(t)y=q(t)$ are $y=\frac1\mu\left(\int\mu q\,dt+C\right)$ with $\mu=e^{\int p\,dt}$.
. **Asumsi:** $p$ dan $q$ kontinu di selangnya. ¦ **Assumption:** $p$ and $q$ are continuous on the interval.
. Kalikan dengan $\mu$. Karena $\mu'=p\mu$, ruas kiri jadi $\mu y'+\mu'y=(\mu y)'$ ✓. ¦ Multiply by $\mu$. Since $\mu'=p\mu$, the left side becomes $\mu y'+\mu'y=(\mu y)'$ ✓.
. $(\mu y)'=\mu q$, integralkan, lalu bagi dengan $\mu$, yang nggak pernah nol. Tiap langkah bisa dibalik, jadi nggak ada solusi yang hilang. $\blacksquare$ ¦ $(\mu y)'=\mu q$; integrate, then divide by $\mu$, which is never zero. Every step can be reversed, so no solution is lost. $\blacksquare$
. **Batas berlakunya:** solusinya ada di seluruh selang tempat $p,q$ kontinu, nggak meledak lebih awal seperti $y'=y^2$. Tapi di titik $p$ rusak, misalnya $y'+\frac yt=1$ di $t=0$, jaminannya hilang. ¦ **Where it stops:** the solution exists on the whole interval where $p,q$ are continuous, with no early blow-up as in $y'=y^2$. But where $p$ breaks down, such as $t=0$ in $y'+\frac yt=1$, the guarantee is lost.
}
{= Tangki 100 L berisi air murni. Air garam 10 g/L masuk 4 L/menit, campurannya keluar 2 L/menit. Tangkinya muat 200 L. Berapa gram garam saat ia penuh? ¦ A tank holds 100 L of pure water. Brine of 10 g/L flows in at 4 L/min, the mixture flows out at 2 L/min. The tank holds 200 L. How many grams of salt when it is full?
. $V=100+2t$. Garam keluar $2\cdot\frac yV$, jadi $y'+\frac{2y}V=40$. ¦ $V=100+2t$. Salt leaves at $2\cdot\frac yV$, so $y'+\frac{2y}V=40$.
. $\mu=e^{\int2\,dt/V}=V$. $(Vy)'=40V$, jadi $Vy=10\left(V^2-100^2\right)$ (cek: turunannya $20V\cdot2$ ✓). ¦ $\mu=e^{\int2\,dt/V}=V$. $(Vy)'=40V$, so $Vy=10\left(V^2-100^2\right)$ (check: its derivative is $20V\cdot2$ ✓).
. Di $V=200$: $y=\frac{10\cdot30000}{200}=1500$ g, yaitu 7.5 g/L. ¦ At $V=200$: $y=\frac{10\cdot30000}{200}=1500$ g, or 7.5 g/L.
}
# Bentuk solusinya: khusus ditambah homogen ¦ The shape of the solution: particular plus homogeneous
{! Kalau $y_p$ satu solusi $y'+py=q$, semua solusi adalah $y_p+Cy_h$ dengan $y_h=e^{-\int p}$. Kalau $q=q_1+q_2$, solusinya juga boleh dijumlahkan. ¦ If $y_p$ is one solution of $y'+py=q$, all solutions are $y_p+Cy_h$ with $y_h=e^{-\int p}$. If $q=q_1+q_2$, solutions may be added too.
. **Asumsi:** persamaannya linear: $D[y]=y'+py$ memenuhi $D[ay+bz]=aD[y]+bD[z]$. ¦ **Assumption:** the equation is linear: $D[y]=y'+py$ satisfies $D[ay+bz]=aD[y]+bD[z]$.
. $y$ solusi lain: $D[y-y_p]=q-q=0$, jadi $y-y_p$ solusi homogen, yaitu $Ce^{-\int p}$ ✓. ¦ For another solution $y$: $D[y-y_p]=q-q=0$, so $y-y_p$ solves the homogeneous equation and is $Ce^{-\int p}$ ✓.
. $D[y_1+y_2]=q_1+q_2$ ✓: superposisi. $\blacksquare$ ¦ $D[y_1+y_2]=q_1+q_2$ ✓: superposition. $\blacksquare$
. **Batas berlakunya:** cuma untuk persamaan linear. Dua solusi $y'=y^2$ nggak boleh dijumlahkan. ¦ **Where it stops:** only for linear equations. Two solutions of $y'=y^2$ may not be added.
}
. Untuk $p=k>0$ konstan, $Ce^{-kt}$ mati: itu **transien**. Yang tinggal adalah **keadaan tunak**, sama untuk semua titik awal. ¦ For constant $p=k>0$, $Ce^{-kt}$ dies out: that is the **transient**. What stays is the **steady state**, the same for every starting point.
. Solusi dengan syarat awal di $t=0$ berbentuk ¦ The solution with an initial value at $t=0$ is
= y(t)=e^{-kt}y(0)+\int_0^te^{-k(t-s)}q(s)\,ds
. Bacaannya: masukan di waktu $s$ sudah meluruh selama $t-s$. Itu konvolusi pertama kita. ¦ Read it as: the input at time $s$ has been decaying for $t-s$. That is our first convolution.
{= Suhu luar berayun $20+8\cos\omega t$ °C dengan periode 24 jam. Rumah mengikuti $T'=-0.25(T-T_{luar})$ per jam. Ayunan di dalam, dan berapa jam terlambat? ¦ The outdoor temperature swings as $20+8\cos\omega t$ °C with a period of 24 hours. A house follows $T'=-0.25(T-T_{out})$ per hour. The swing indoors, and how many hours late?
. Bagian konstan: 20 °C. Untuk $y'+ky=k\cos\omega t$ coba $y=A\cos\omega t+B\sin\omega t$: $B\omega+kA=k$, $-A\omega+kB=0$. Jadi $y=\frac{k}{\sqrt{k^2+\omega^2}}\cos(\omega t-\phi)$, $\tan\phi=\frac\omega k$. ¦ The constant part: 20 °C. For $y'+ky=k\cos\omega t$ try $y=A\cos\omega t+B\sin\omega t$: $B\omega+kA=k$, $-A\omega+kB=0$. So $y=\frac{k}{\sqrt{k^2+\omega^2}}\cos(\omega t-\phi)$, $\tan\phi=\frac\omega k$.
. $\omega=0.2618$: faktornya 0.691, ayunannya 5.52 °C, dan terlambat $\frac\phi\omega=\frac{0.8085}{0.2618}=3.09$ jam. ¦ $\omega=0.2618$: the factor is 0.691, the swing 5.52 °C, and it is late by $\frac\phi\omega=\frac{0.8085}{0.2618}=3.09$ hours.
}
& pd-tunak $y'+y=\cos\omega t$ dari tiga titik awal. Setelah beberapa satuan waktu ketiganya nggak bisa dibedakan. Penggeser: $\omega$. ¦ $y'+y=\cos\omega t$ from three starting points. After a few units of time they cannot be told apart. Slider: $\omega$.
# Tantangan ¦ Challenges
{ (Bernoulli) Ubah $y'+p(t)y=q(t)y^n$ jadi persamaan linear, lalu selesaikan $y'+y=y^3$, $y(0)=\frac12$. ¦ (Bernoulli) Turn $y'+p(t)y=q(t)y^n$ into a linear equation, then solve $y'+y=y^3$, $y(0)=\frac12$.
. $u=y^{1-n}$: $u'=(1-n)y^{-n}y'=(1-n)(q-pu)$. Jadi linear ✓. ¦ $u=y^{1-n}$: $u'=(1-n)y^{-n}y'=(1-n)(q-pu)$. So it is linear ✓.
. $n=3$: $u'=2u-2$, $u(0)=4$, jadi $u=1+3e^{2t}$ dan $y=\frac1{\sqrt{1+3e^{2t}}}$. Untuk $t$ besar $y\approx\frac{e^{-t}}{\sqrt3}$. $\blacksquare$ ¦ $n=3$: $u'=2u-2$, $u(0)=4$, so $u=1+3e^{2t}$ and $y=\frac1{\sqrt{1+3e^{2t}}}$. For large $t$, $y\approx\frac{e^{-t}}{\sqrt3}$. $\blacksquare$
}
{ (Satu yang terbatas) $f$ kontinu dan terbatas di seluruh garis real. Buktikan $y'+y=f$ punya tepat satu solusi yang terbatas untuk semua $t$, dari $-\infty$ sampai $\infty$. ¦ (The only bounded one) $f$ is continuous and bounded on the whole real line. Prove that $y'+y=f$ has exactly one solution that is bounded for all $t$, from $-\infty$ to $\infty$.
. $y_p(t)=\int_{-\infty}^te^{-(t-s)}f(s)ds$ konvergen dan $|y_p|\le\max|f|$ ✓. Turunannya $f(t)-y_p$ ✓. ¦ $y_p(t)=\int_{-\infty}^te^{-(t-s)}f(s)ds$ converges and $|y_p|\le\max|f|$ ✓. Its derivative is $f(t)-y_p$ ✓.
. Solusi lain $y_p+Ce^{-t}$, dan $e^{-t}$ nggak terbatas saat $t\to-\infty$. Jadi $C=0$. Itulah arti "keadaan tunak" tanpa menyebut kosinus. $\blacksquare$ ¦ Other solutions are $y_p+Ce^{-t}$, and $e^{-t}$ is unbounded as $t\to-\infty$. So $C=0$. This is what "steady state" means without mentioning cosines. $\blacksquare$
}
{ (Bajak salju) Salju mulai turun sebelum tengah hari dengan laju tetap. Bajak salju berangkat jam 12.00, dan lajunya berbanding terbalik dengan tebal salju. Jam pertama ia menempuh 2 km, jam kedua 1 km. Jam berapa salju mulai turun? ¦ (The snowplough) Snow began to fall before noon at a steady rate. A plough starts at 12:00, and its speed is inversely proportional to the depth of the snow. It covers 2 km in the first hour and 1 km in the second. When did the snow start?
. Misalkan salju mulai $a$ jam sebelum 12.00: $x'=\frac k{t+a}$, $x=k\ln\frac{t+a}a$ ✓. ¦ Let the snow start $a$ hours before 12:00: $x'=\frac k{t+a}$, $x=k\ln\frac{t+a}a$ ✓.
. $\ln\frac{1+a}a=2\ln\frac{2+a}{1+a}$, jadi $(1+a)^3=a(2+a)^2$, yang menyusut jadi $a^2+a-1=0$. $a=0.618$ jam: jam 11.23. $\blacksquare$ ¦ $\ln\frac{1+a}a=2\ln\frac{2+a}{1+a}$, so $(1+a)^3=a(2+a)^2$, which reduces to $a^2+a-1=0$. $a=0.618$ hours: at 11:23. $\blacksquare$
}
? Faktor integrasi untuk $y'+\frac3ty=t^2$ ($t>0$)? ¦ The integrating factor for $y'+\frac3ty=t^2$ ($t>0$)?
+ $t^3$
- $3\ln t$
- $e^{3t}$
- $t^{-3}$
^ $e^{3\ln t}$.
? $y'+2y=6$, $y(0)=0$. $y(\infty)$?
+ 3
- 6
- 12
- 0
^ Saat tunak $y'=0$. ¦ In the steady state $y'=0$.
? $y'+y=e^{-t}$, $y(0)=0$?
+ $te^{-t}$
- $e^{-t}$
- $1-e^{-t}$
- $\frac12e^{-t}$
^ $(e^ty)'=1$.
? Untuk $y'+ky=k\cos\omega t$ dengan $\omega\gg k$, keluarannya? ¦ For $y'+ky=k\cos\omega t$ with $\omega\gg k$, the output is?
+ Kecil dan hampir $90°$ terlambat ¦ Small and nearly $90°$ late
- Hampir sama dengan masukannya ¦ Nearly the same as the input
- Kecil dan hampir $180°$ terlambat ¦ Small and nearly $180°$ late
- Besar dan sefase ¦ Large and in phase
^ $\frac k{\sqrt{k^2+\omega^2}}\to0$, $\tan\phi=\frac\omega k\to\infty$.
? $y_1$ dan $y_2$ solusi $y'+py=q$. Mana yang juga solusi? ¦ $y_1$ and $y_2$ solve $y'+py=q$. Which one is also a solution?
+ $2y_1-y_2$
- $y_1+y_2$
- $y_1-y_2$
- $2y_1$
^ $D[2y_1-y_2]=2q-q$.
? Kopi 90 °C di ruang 20 °C menjadi 55 °C setelah 10 menit. Setelah 20 menit? ¦ Coffee at 90 °C in a room at 20 °C is at 55 °C after 10 minutes. After 20 minutes?
+ 37.5 °C
- 20 °C
- 40 °C
- 27.5 °C
^ Selisihnya $70\to35\to17.5$. ¦ The difference goes $70\to35\to17.5$.
`),
lesson('pd-fasor', 'pd-satu', 'Eksponensial kompleks ¦ Complex exponentials', 'Rumus Euler adalah solusi sebuah persamaan diferensial. Dengannya masukan sinus jadi soal bagi. ¦ Euler\'s formula is the solution of a differential equation. With it, sinusoidal inputs become a division.', String.raw`
. Di kelas rangkaian, [fasor](#/circuits/lessons/fasor) terasa seperti trik. Di sini kelihatan kenapa ia bekerja: $e^{i\omega t}$ adalah satu-satunya jenis fungsi yang oleh turunan cuma dikalikan. ¦ In circuits, [phasors](#/circuits/lessons/fasor) feel like a trick. Here you see why they work: $e^{i\omega t}$ is the only kind of function that differentiation merely multiplies.
# Rumus Euler dari sebuah persamaan ¦ Euler's formula from an equation
{! $e^{it}=\cos t+i\sin t$, dengan $e^{it}$ didefinisikan sebagai solusi $z'=iz$, $z(0)=1$. ¦ $e^{it}=\cos t+i\sin t$, where $e^{it}$ is defined as the solution of $z'=iz$, $z(0)=1$.
. **Asumsi:** Teorema Picard, yang berlaku juga untuk $z=x+iy$, karena ia cuma pasangan dua persamaan real dengan $L=1$. ¦ **Assumption:** Picard's theorem, which also holds for $z=x+iy$, as that is just a pair of real equations with $L=1$.
. $w=\cos t+i\sin t$: $w'=-\sin t+i\cos t=iw$ dan $w(0)=1$ ✓. Solusinya tunggal, jadi $w=e^{it}$. $\blacksquare$ ¦ $w=\cos t+i\sin t$: $w'=-\sin t+i\cos t=iw$ and $w(0)=1$ ✓. The solution is unique, so $w=e^{it}$. $\blacksquare$
. **Artinya:** $z'=iz$ bilang kecepatannya selalu tegak lurus posisi dan sama besarnya. Itu gerak melingkar dengan laju 1. ¦ **What it means:** $z'=iz$ says that the velocity is always perpendicular to the position and equally large. That is circular motion at speed 1.
. **Batas berlakunya:** $e^{(a+ib)t}=e^{at}(\cos bt+i\sin bt)$ berlaku untuk $a,b$ real yang konstan. Untuk koefisien yang berubah, eksponennya jadi $\int$, seperti faktor integrasi. ¦ **Where it stops:** $e^{(a+ib)t}=e^{at}(\cos bt+i\sin bt)$ holds for constant real $a,b$. For changing coefficients the exponent becomes an $\int$, as in the integrating factor.
}
. Dua turunannya dipakai terus: $\cos t=\frac{e^{it}+e^{-it}}2$ dan $\sin t=\frac{e^{it}-e^{-it}}{2i}$. ¦ Two consequences are used all the time: $\cos t=\frac{e^{it}+e^{-it}}2$ and $\sin t=\frac{e^{it}-e^{-it}}{2i}$.
# Jumlah sinus jadi satu sinus ¦ A sum of sinusoids is one sinusoid
{! Jumlah sinusoid berfrekuensi sama, $\sum_kA_k\cos(\omega t-\phi_k)$, adalah satu sinusoid $A\cos(\omega t-\phi)$ dengan $Ae^{-i\phi}=\sum_kA_ke^{-i\phi_k}$. ¦ A sum of sinusoids of the same frequency, $\sum_kA_k\cos(\omega t-\phi_k)$, is one sinusoid $A\cos(\omega t-\phi)$ with $Ae^{-i\phi}=\sum_kA_ke^{-i\phi_k}$.
. **Asumsi:** frekuensinya persis sama, dan $A_k,\phi_k$ konstan. ¦ **Assumption:** the frequencies are exactly equal, and $A_k,\phi_k$ are constant.
. $A_k\cos(\omega t-\phi_k)=\operatorname{Re}\left(A_ke^{-i\phi_k}e^{i\omega t}\right)$. Bagian real sebuah jumlah adalah jumlah bagian realnya, dan $e^{i\omega t}$ keluar sebagai faktor ✓. $\blacksquare$ ¦ $A_k\cos(\omega t-\phi_k)=\operatorname{Re}\left(A_ke^{-i\phi_k}e^{i\omega t}\right)$. The real part of a sum is the sum of the real parts, and $e^{i\omega t}$ factors out ✓. $\blacksquare$
. Kasus yang paling sering: $a\cos\omega t+b\sin\omega t=\sqrt{a^2+b^2}\cos(\omega t-\phi)$ dengan $\phi$ sudut titik $(a,b)$. ¦ The most common case: $a\cos\omega t+b\sin\omega t=\sqrt{a^2+b^2}\cos(\omega t-\phi)$ with $\phi$ the angle of the point $(a,b)$.
. **Batas berlakunya:** frekuensi yang berbeda nggak pernah melebur jadi satu sinusoid. Yang keluar adalah layangan. ¦ **Where it stops:** different frequencies never merge into one sinusoid. What comes out is a beat.
}
{= Tulis $3\cos2t+4\sin2t$ sebagai satu kosinus. Kapan pertama kali ia maksimum? ¦ Write $3\cos2t+4\sin2t$ as one cosine. When is it first at its maximum?
. $\sqrt{9+16}=5$, $\phi=\arctan\frac43=0.927$. Jadi $5\cos(2t-0.927)$, maksimum di $t=0.464$. ¦ $\sqrt{9+16}=5$, $\phi=\arctan\frac43=0.927$. So $5\cos(2t-0.927)$, with its maximum at $t=0.464$.
}
& pd-jumlah $\cos t+b\sin t$ dan kedua bagiannya. Amplitudonya $\sqrt{1+b^2}$, puncaknya bergeser ke $\arctan b$. ¦ $\cos t+b\sin t$ and its two parts. The amplitude is $\sqrt{1+b^2}$, and the peak moves to $\arctan b$.
# Mengganti kosinus dengan eksponensial ¦ Replacing the cosine by an exponential
. Untuk $y'+ky=\cos\omega t$, selesaikan dulu $\tilde y'+k\tilde y=e^{i\omega t}$. Karena $k$ real, bagian real $\tilde y$ menyelesaikan soal aslinya. Coba $\tilde y=Ge^{i\omega t}$: ¦ For $y'+ky=\cos\omega t$, first solve $\tilde y'+k\tilde y=e^{i\omega t}$. Because $k$ is real, the real part of $\tilde y$ solves the original problem. Try $\tilde y=Ge^{i\omega t}$:
= (i\omega+k)G=1\quad\Rightarrow\quad G=\frac1{k+i\omega},\quad |G|=\frac1{\sqrt{k^2+\omega^2}},\quad \arg G=-\arctan\frac\omega k
. Kalkulusnya hilang, tinggal satu pembagian. ¦ The calculus is gone, and one division is left.
{= Keadaan tunak $y'+2y=3\cos4t$? ¦ The steady state of $y'+2y=3\cos4t$?
. $G=\frac3{2+4i}$, $|G|=\frac3{\sqrt{20}}=0.671$, terlambat $\arctan2=63.4°$: $y=0.671\cos(4t-1.107)$. ¦ $G=\frac3{2+4i}$, $|G|=\frac3{\sqrt{20}}=0.671$, late by $\arctan2=63.4°$: $y=0.671\cos(4t-1.107)$.
. Bentuk lain: $\operatorname{Re}\frac{3(2-4i)}{20}e^{4it}=0.3\cos4t+0.6\sin4t$. Keduanya sama, dan yang kedua lebih enak untuk syarat awal. ¦ Another form: $\operatorname{Re}\frac{3(2-4i)}{20}e^{4it}=0.3\cos4t+0.6\sin4t$. They are equal, and the second is handier for initial conditions.
}
! Triknya butuh **linear** dan koefisien **real**. $\operatorname{Re}(z^2)\ne(\operatorname{Re}z)^2$, jadi daya, $v\cdot i$, nggak boleh dihitung dengan mengalikan dua fasor begitu saja. ¦ The trick needs **linearity** and **real** coefficients. $\operatorname{Re}(z^2)\ne(\operatorname{Re}z)^2$, so power, $v\cdot i$, cannot be found by simply multiplying two phasors.
# Tantangan ¦ Challenges
{ (Tiga fase) Buktikan $\cos\omega t+\cos\left(\omega t-\frac{2\pi}3\right)+\cos\left(\omega t+\frac{2\pi}3\right)=0$, dan bahwa jumlah **kuadratnya** konstan. Kenapa itu penting untuk listrik? ¦ (Three phases) Prove $\cos\omega t+\cos\left(\omega t-\frac{2\pi}3\right)+\cos\left(\omega t+\frac{2\pi}3\right)=0$, and that the sum of their **squares** is constant. Why does that matter for the power grid?
. $1+e^{-2\pi i/3}+e^{2\pi i/3}=0$: akar ketiga dari 1 ✓. ¦ $1+e^{-2\pi i/3}+e^{2\pi i/3}=0$: the cube roots of 1 ✓.
. $\cos^2x=\frac12+\frac12\cos2x$. Sudut gandanya bergeser $\mp\frac{4\pi}3$, yang juga saling meniadakan. Sisanya $\frac32$. Arus netralnya nol dan dayanya rata: motor tiga fase berputar tanpa bergetar. $\blacksquare$ ¦ $\cos^2x=\frac12+\frac12\cos2x$. The doubled angles are shifted by $\mp\frac{4\pi}3$, which also cancel. What is left is $\frac32$. The neutral current is zero and the power is steady: a three-phase motor turns without shaking. $\blacksquare$
}
{ (Integral tanpa integral parsial) Hitung $\int e^{at}\cos bt\,dt$ dengan satu pembagian. ¦ (Integration without parts) Find $\int e^{at}\cos bt\,dt$ with one division.
. $\int e^{(a+ib)t}dt=\frac{e^{(a+ib)t}}{a+ib}=\frac{(a-ib)e^{at}(\cos bt+i\sin bt)}{a^2+b^2}$. ¦ $\int e^{(a+ib)t}dt=\frac{e^{(a+ib)t}}{a+ib}=\frac{(a-ib)e^{at}(\cos bt+i\sin bt)}{a^2+b^2}$.
. Bagian realnya: $\frac{e^{at}(a\cos bt+b\sin bt)}{a^2+b^2}+C$. Contoh: $\int_0^\infty e^{-t}\cos2t\,dt=\frac15$. $\blacksquare$ ¦ Its real part: $\frac{e^{at}(a\cos bt+b\sin bt)}{a^2+b^2}+C$. Example: $\int_0^\infty e^{-t}\cos2t\,dt=\frac15$. $\blacksquare$
}
{ (Deret yang melompat tiga) $y=1+\frac{t^3}{3!}+\frac{t^6}{6!}+\dots$ Cari bentuk tertutupnya. ¦ (A series that skips by three) $y=1+\frac{t^3}{3!}+\frac{t^6}{6!}+\dots$ Find a closed form.
. $y'''=y$ dengan $y(0)=1$, $y'(0)=y''(0)=0$. Coba $e^{rt}$: $r^3=1$, jadi $r=1,\ -\frac12\pm\frac{\sqrt3}2i$ ✓. ¦ $y'''=y$ with $y(0)=1$, $y'(0)=y''(0)=0$. Try $e^{rt}$: $r^3=1$, so $r=1,\ -\frac12\pm\frac{\sqrt3}2i$ ✓.
. Rata-rata ketiganya, $\frac13\sum_re^{rt}$, punya turunan ke-$m$ di 0 sebesar $\frac13\sum r^m$, yaitu 1 untuk $m=0$ dan 0 untuk $m=1,2$ ✓. $y=\frac13\left(e^t+2e^{-t/2}\cos\frac{\sqrt3t}2\right)$, dan $y(1)=1.16806$. $\blacksquare$ ¦ The mean of the three, $\frac13\sum_re^{rt}$, has an $m$-th derivative at 0 of $\frac13\sum r^m$, which is 1 for $m=0$ and 0 for $m=1,2$ ✓. $y=\frac13\left(e^t+2e^{-t/2}\cos\frac{\sqrt3t}2\right)$, and $y(1)=1.16806$. $\blacksquare$
}
? Amplitudo $5\cos t-12\sin t$? ¦ The amplitude of $5\cos t-12\sin t$?
+ 13
- 17
- 7
- 12
^ $\sqrt{25+144}$.
? $e^{i\pi/3}+e^{-i\pi/3}$?
+ 1
- $\sqrt3$
- 2
- $i\sqrt3$
^ $2\cos60°$.
? Keadaan tunak $y'+3y=e^{2it}$? ¦ The steady state of $y'+3y=e^{2it}$?
+ $\frac{e^{2it}}{3+2i}$
- $\frac{e^{2it}}{3-2i}$
- $\frac{e^{2it}}{5}$
- $(3+2i)e^{2it}$
^ $(2i+3)G=1$.
? $|e^{(-2+5i)t}|$ di $t=1$? ¦ $|e^{(-2+5i)t}|$ at $t=1$?
+ $e^{-2}$
- $e^3$
- $1$
- $e^{\sqrt{29}}$
^ $|e^{5it}|=1$.
? $\cos10t+\cos12t$ sama dengan? ¦ $\cos10t+\cos12t$ equals?
+ $2\cos t\cos11t$
- $\cos22t$
- $2\cos11t$
- $2\cos2t\cos11t$
^ $e^{i11t}(e^{-it}+e^{it})$.
? $\operatorname{Re}(iz)$ untuk $z=a+ib$? ¦ $\operatorname{Re}(iz)$ for $z=a+ib$?
+ $-b$
- $a$
- $b$
- $-a$
^ $i(a+ib)=ia-b$.
`),
lesson('pd-otonom', 'pd-satu', 'Persamaan otonom ¦ Autonomous equations', 'Kalau hukumnya nggak bergantung waktu, satu garis sudah menceritakan semuanya: di mana sistem diam, dan mana yang stabil. ¦ When the law does not depend on time, one line tells everything: where the system rests, and which of those are stable.', String.raw`
. $y'=f(y)$: kemiringannya cuma bergantung pada $y$, jadi medan arahnya sama di tiap kolom. Geser sebuah solusi dalam waktu, hasilnya solusi lagi. Semua informasinya muat di satu garis. ¦ $y'=f(y)$: the slope depends on $y$ only, so the direction field is the same in every column. Shift a solution in time and you have a solution again. All the information fits on one line.
# Garis fase ¦ The phase line
. Cari $f(y)=0$: itu **titik setimbang**. Di antaranya, tanda $f$ menentukan arahnya. Naik kalau $f>0$, turun kalau $f<0$. ¦ Find $f(y)=0$: those are the **equilibria**. Between them the sign of $f$ gives the direction. Up if $f>0$, down if $f<0$.
{! Solusi $y'=f(y)$ selalu monoton. Kalau terbatas, ia menuju titik setimbang. ¦ A solution of $y'=f(y)$ is always monotonic. If it is bounded, it tends to an equilibrium.
. **Asumsi:** $f$ kontinu dan Lipschitz, solusinya ada untuk semua $t\ge0$. ¦ **Assumption:** $f$ is continuous and Lipschitz, and the solution exists for all $t\ge0$.
. Kalau $f(y(t_0))=0$ di suatu waktu, solusi konstan lewat titik yang sama, jadi menurut keunikan $y$ konstan. Kalau nggak, $f(y(t))$ nggak pernah nol, jadi tandanya tetap: monoton ✓. ¦ If $f(y(t_0))=0$ at some time, the constant solution passes through the same point, so by uniqueness $y$ is constant. If not, $f(y(t))$ is never zero, so its sign is fixed: monotonic ✓.
. Fungsi monoton yang terbatas punya limit $a$. Lalu $y'\to f(a)$. Kalau $f(a)\ne0$, $y$ akan terus berubah dengan laju itu dan nggak terbatas. Jadi $f(a)=0$. $\blacksquare$ ¦ A bounded monotonic function has a limit $a$. Then $y'\to f(a)$. If $f(a)\ne0$, $y$ would keep changing at that rate and be unbounded. So $f(a)=0$. $\blacksquare$
. **Batas berlakunya:** jadi orde satu otonom **nggak pernah berosilasi**. Osilator butuh minimal dua variabel keadaan, atau tundaan. ¦ **Where it stops:** so a first-order autonomous system **never oscillates**. An oscillator needs at least two state variables, or a delay.
}
{! (Kestabilan lewat turunan) Kalau $f(a)=0$ dan $f'(a)=-k<0$, solusi yang mulai cukup dekat menuju $a$, kira-kira seperti $e^{-kt}$. Kalau $f'(a)>0$, ia menjauh. ¦ (Stability from the derivative) If $f(a)=0$ and $f'(a)=-k<0$, solutions starting close enough tend to $a$, roughly like $e^{-kt}$. If $f'(a)>0$ they move away.
. **Asumsi:** $f$ punya turunan yang kontinu di sekitar $a$. ¦ **Assumption:** $f$ has a continuous derivative near $a$.
. $u=y-a$. Untuk $\epsilon<k$ ada $\delta$ dengan $f(a+u)$ di antara $-(k-\epsilon)u$ dan $-(k+\epsilon)u$ selama $|u|<\delta$ ✓. ¦ $u=y-a$. For $\epsilon<k$ there is a $\delta$ with $f(a+u)$ between $-(k-\epsilon)u$ and $-(k+\epsilon)u$ while $|u|<\delta$ ✓.
. Jadi $(u^2)'\le-2(k-\epsilon)u^2$, dan $|u|\le|u(0)|e^{-(k-\epsilon)t}$, yang juga menjaga $|u|<\delta$ ✓. Untuk $f'(a)>0$ tandanya terbalik. $\blacksquare$ ¦ So $(u^2)'\le-2(k-\epsilon)u^2$, and $|u|\le|u(0)|e^{-(k-\epsilon)t}$, which also keeps $|u|<\delta$ ✓. For $f'(a)>0$ the signs are reversed. $\blacksquare$
. **Batas berlakunya:** kalau $f'(a)=0$ kamu harus melihat suku berikutnya. $y'=-y^3$ stabil tapi lambat ($\sim\frac1{\sqrt{2t}}$), $y'=y^3$ nggak stabil, $y'=y^2$ stabil dari satu sisi saja. ¦ **Where it stops:** if $f'(a)=0$ you must look at the next term. $y'=-y^3$ is stable but slow ($\sim\frac1{\sqrt{2t}}$), $y'=y^3$ is unstable, $y'=y^2$ is stable from one side only.
}
# Logistik dan panen ¦ Logistic growth and harvesting
{= $y'=ry\left(1-\frac yK\right)$ dengan $r=0.5$ per tahun, $K=1000$, $y(0)=100$. Kapan $y=500$? ¦ $y'=ry\left(1-\frac yK\right)$ with $r=0.5$ per year, $K=1000$, $y(0)=100$. When is $y=500$?
. Setimbang di 0 (nggak stabil, $f'=r$) dan $K$ (stabil, $f'=-r$). ¦ Equilibria at 0 (unstable, $f'=r$) and $K$ (stable, $f'=-r$).
. Pisahkan variabel: $\left(\ln\frac y{K-y}\right)'=r$. $\frac y{K-y}$ harus naik dari $\frac19$ ke 1: $t=\frac{\ln9}{0.5}=4.39$ tahun. ¦ Separate variables: $\left(\ln\frac y{K-y}\right)'=r$. $\frac y{K-y}$ must rise from $\frac19$ to 1: $t=\frac{\ln9}{0.5}=4.39$ years.
}
{= Sekarang $h$ ekor ikan diambil tiap tahun: $y'=ry\left(1-\frac yK\right)-h$. Apa yang terjadi dengan $h=80$, dan berapa $h$ terbesar yang aman? ¦ Now $h$ fish are taken each year: $y'=ry\left(1-\frac yK\right)-h$. What happens with $h=80$, and what is the largest safe $h$?
. $y^2-1000y+160000=0$: $y=200$ (nggak stabil) dan $y=800$ (stabil). Di bawah 200 populasinya habis. ¦ $y^2-1000y+160000=0$: $y=200$ (unstable) and $y=800$ (stable). Below 200 the population dies out.
. Puncak parabolanya $\frac{rK}4=125$. Lewat dari itu nggak ada setimbang lagi. Naik dari 124 ke 126 ekor mengubah "stabil di sekitar 500" jadi "habis": **bifurkasi**. ¦ The top of the parabola is $\frac{rK}4=125$. Beyond that no equilibrium is left. Going from 124 to 126 fish turns "stable near 500" into "extinct": a **bifurcation**.
}
& pd-panen Populasi terhadap waktu dari beberapa titik awal, dalam satuan $K$, dengan $r=1$. Naikkan $h$ melewati 0.25 dan lihat semuanya jatuh. ¦ The population against time from several starting points, in units of $K$, with $r=1$. Raise $h$ past 0.25 and watch them all fall.
. Transistor juga begini: latch CMOS punya dua setimbang stabil dan satu nggak stabil di antaranya. Keputusan yang mulai di dekat titik tengah itu lama sekali keluar: [metastabilitas](#/electronics/lessons/ic-meta). ¦ Transistors do this as well: a CMOS latch has two stable equilibria and an unstable one between them. A decision that starts near the middle one takes very long to come out: [metastability](#/electronics/lessons/ic-meta).
# Tantangan ¦ Challenges
{ (Leher botol) $y'=y^2+\epsilon$ dengan $\epsilon>0$ kecil nggak punya setimbang, tapi lambat sekali di dekat 0. Berapa lama ia lewat dari $-\infty$ ke $\infty$? ¦ (The bottleneck) $y'=y^2+\epsilon$ with small $\epsilon>0$ has no equilibrium but is very slow near 0. How long does it take from $-\infty$ to $\infty$?
. $T=\int_{-\infty}^\infty\frac{dy}{y^2+\epsilon}=\frac\pi{\sqrt\epsilon}$ ✓. ¦ $T=\int_{-\infty}^\infty\frac{dy}{y^2+\epsilon}=\frac\pi{\sqrt\epsilon}$ ✓.
. Seratus kali lebih dekat ke bifurkasi berarti sepuluh kali lebih lama. Sistem yang melambat aneh adalah tanda ia hampir jatuh. $\blacksquare$ ¦ A hundred times closer to the bifurcation means ten times longer. A system that slows down strangely is a sign that it is about to tip over. $\blacksquare$
}
{ (Panen yang ikut populasi) Ganti $h$ dengan $Ey$: usaha tetap, bukan jumlah tetap. Hasil terbesar yang lestari, dan kenapa ini lebih aman? ¦ (Harvest that follows the population) Replace $h$ by $Ey$: constant effort instead of a constant number. The largest sustainable yield, and why is this safer?
. $y'=y\left(r-E-\frac{ry}K\right)$: setimbang $y^*=K\left(1-\frac Er\right)$, stabil dengan $f'=-(r-E)$ ✓. ¦ $y'=y\left(r-E-\frac{ry}K\right)$: the equilibrium $y^*=K\left(1-\frac Er\right)$ is stable with $f'=-(r-E)$ ✓.
. Hasil $Ey^*$ maksimum di $E=\frac r2$: $\frac{rK}4$, sama dengan tadi. Tapi sekarang $y^*=\frac K2$ stabil, dan $y=0$ yang nggak stabil. Salah sedikit menurunkan hasil sedikit, nggak memusnahkan. $\blacksquare$ ¦ The yield $Ey^*$ is largest at $E=\frac r2$: $\frac{rK}4$, the same as before. But now $y^*=\frac K2$ is stable and $y=0$ is the unstable one. A small mistake lowers the yield a little instead of wiping out the fish. $\blacksquare$
}
{ (Penerjun) $v'=g-kv^2$ dengan kecepatan akhir 50 m/s dan $g=9.8$. Kecepatan dan jarak jatuh setelah 5 detik? ¦ (A skydiver) $v'=g-kv^2$ with a terminal speed of 50 m/s and $g=9.8$. The speed and the distance fallen after 5 seconds?
. $k=\frac g{v_t^2}$. $v=v_t\tanh\frac{gt}{v_t}$. Cek: $v'=g\left(1-\tanh^2\right)=g-kv^2$ ✓. $v(5)=50\tanh0.98=37.7$ m/s. ¦ $k=\frac g{v_t^2}$. $v=v_t\tanh\frac{gt}{v_t}$. Check: $v'=g\left(1-\tanh^2\right)=g-kv^2$ ✓. $v(5)=50\tanh0.98=37.7$ m/s.
. $x=\frac{v_t^2}g\ln\cosh\frac{gt}{v_t}=255.1\ln\cosh0.98=106.8$ m. Tanpa udara 122.5 m. $\blacksquare$ ¦ $x=\frac{v_t^2}g\ln\cosh\frac{gt}{v_t}=255.1\ln\cosh0.98=106.8$ m. Without air, 122.5 m. $\blacksquare$
}
? $y'=y(y-1)(y-3)$. Yang stabil? ¦ $y'=y(y-1)(y-3)$. Which is stable?
+ $y=1$
- $y=0$
- $y=3$
- $y=0$ dan $y=3$ ¦ $y=0$ and $y=3$
^ $f'(1)=1\cdot(1-3)=-2$.
? Bisakah solusi $y'=f(y)$ berayun bolak-balik? ¦ Can a solution of $y'=f(y)$ swing back and forth?
+ Nggak pernah ¦ Never
- Bisa, kalau $f$ berganti tanda ¦ Yes, if $f$ changes sign
- Bisa, kalau $f$ nggak linear ¦ Yes, if $f$ is not linear
- Bisa, di dekat setimbang stabil ¦ Yes, near a stable equilibrium
^ Solusinya monoton. ¦ Its solutions are monotonic.
? Logistik dengan $K=1000$. Pertumbuhan tercepat terjadi di $y=$? ¦ Logistic growth with $K=1000$. The fastest growth is at $y=$?
+ 500
- 1000
- 100
- 250
^ Puncak parabola $y(1-\frac yK)$. ¦ The top of the parabola $y(1-\frac yK)$.
? $y'=1-y^2$, $y(0)=0$. $y(1)$?
+ $\tanh1$
- $\tan1$
- $1-e^{-1}$
- $1$
^ $\tanh'=1-\tanh^2$.
? $y'=y^2$ di $y=0$? ¦ $y'=y^2$ at $y=0$?
+ Stabil dari bawah, nggak stabil dari atas ¦ Stable from below, unstable from above
- Stabil ¦ Stable
- Nggak stabil di kedua sisi ¦ Unstable on both sides
- Bukan setimbang ¦ Not an equilibrium
^ $y'\ge0$ di kedua sisi. ¦ $y'\ge0$ on both sides.
? $y'=0.8y(1-y)-h$ ($y$ dalam satuan $K$). $h$ terbesar yang masih punya setimbang? ¦ $y'=0.8y(1-y)-h$ ($y$ in units of $K$). The largest $h$ that still has an equilibrium?
+ 0.2
- 0.8
- 0.4
- 0.25
^ $\frac r4$.
`),
];
