// Differential equations 1–5: first order. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const FIRST_ORDER = [
lesson('pd-arah', 'pd-satu', 'Medan arah dan keunikan ¦ Direction fields and uniqueness', 'Bab ini menjelaskan apa itu persamaan diferensial, cara melihat penyelesaiannya tanpa menghitung, dan kapan penyelesaian itu ada dan hanya satu. ¦ This chapter explains what a differential equation is, how to see its solutions without computing them, and when a solution exists and is the only one.', String.raw`
. Hukum-hukum alam jarang mengatakan langsung di mana sebuah benda berada. Yang mereka katakan adalah bagaimana keadaannya **berubah**. Secangkir kopi mendingin lebih cepat kalau ia lebih panas dari ruangannya, dan sebuah kapasitor terisi lebih cepat kalau ia masih kosong. Dari aturan untuk perubahannya kita ingin mendapat seluruh ceritanya. ¦ The laws of nature seldom say directly where something is. What they say is how its state **changes**. A cup of coffee cools faster the hotter it is compared with the room, and a capacitor charges faster while it is still empty. From the rule for the change we want to obtain the whole story.
: Persamaan diferensial ¦ Differential equation :: persamaan untuk sebuah fungsi yang belum diketahui, $y(x)$, yang juga memuat turunannya. Kalau hanya [turunan pertama](#/math/lessons/ka-turunan) yang muncul, ia disebut berorde satu, dan kita menulisnya sebagai $y'=f(x,y)$. ¦ an equation for an unknown function, $y(x)$, that also contains its derivatives. If only the [first derivative](#/math/lessons/ka-turunan) appears, it is called first order, and we write it as $y'=f(x,y)$.
: Penyelesaian (solusi) ¦ Solution of the equation :: sebuah fungsi $y(x)$ yang memenuhi persamaan itu di setiap $x$. Biasanya ada banyak. **Syarat awal** $y(x_0)=y_0$ memilih yang melewati titik tertentu. ¦ a function $y(x)$ that satisfies the equation at every $x$. Usually there are many. An **initial condition** $y(x_0)=y_0$ picks the one through a given point.
. Turunan adalah kemiringan sebuah grafik. Jadi $y'=f(x,y)$ memberi tahu, untuk setiap titik $(x,y)$ di bidang, seberapa miring kurva penyelesaian yang melewatinya. Kebanyakan persamaan tidak punya rumus untuk penyelesaiannya, tetapi dari kemiringan itu kita hampir selalu bisa menggambarnya. ¦ The derivative is the slope of a graph. So $y'=f(x,y)$ tells us, for every point $(x,y)$ of the plane, how steep the solution curve through it is. Most equations have no formula for their solutions, but from those slopes we can almost always draw them.
# Medan arah ¦ Direction fields
: Medan arah ¦ Direction field :: gambar bidang yang di banyak titiknya diberi garis pendek dengan kemiringan $f(x,y)$. Kurva penyelesaian menyinggung setiap garis yang dilewatinya. ¦ a picture of the plane with, at many points, a short line of slope $f(x,y)$. A solution curve is tangent to every line it passes.
: Isoklin ¦ Isocline :: kurva $f(x,y)=m$ untuk satu bilangan $m$. Di setiap titiknya semua penyelesaian punya kemiringan yang sama, $m$. ¦ the curve $f(x,y)=m$ for one number $m$. At each of its points all solutions have the same slope, $m$.
. Untuk menggambar dengan tangan kita mulai dari beberapa isoklin, memberi masing-masing garis-garis pendek dengan kemiringan yang tepat, lalu mengikuti garis-garis itu. ¦ To draw by hand we start with a few isoclines, give each its short lines of the right slope, and then follow those lines.
{= Gambarkan penyelesaian-penyelesaian $y'=x-y$. ¦ Sketch the solutions of $y'=x-y$.
. **Isoklinnya.** $x-y=m$ adalah garis $y=x-m$. Semua isoklin jadi garis-garis yang sejajar dengan kemiringan 1. ¦ **The isoclines.** $x-y=m$ is the line $y=x-m$. So all isoclines are parallel lines of slope 1.
. **Satu yang istimewa.** Di isoklin $m=1$, yaitu $y=x-1$, penyelesaiannya punya kemiringan 1, sama seperti garis itu sendiri. Jadi garis itu sebuah penyelesaian. ¦ **A special one.** On the isocline $m=1$, which is $y=x-1$, solutions have slope 1, just like the line itself. So that line is a solution.
. **Yang lain.** Di atas garis itu kemiringannya lebih kecil dari 1, dan di bawahnya lebih besar. Jadi semua penyelesaian lain mendekati garis itu. ¦ **The others.** Above that line the slope is less than 1, and below it more. So all other solutions approach that line.
. **Rumusnya** $y=x-1+Ce^{-x}$, dengan $C$ bilangan apa pun. Periksa: $y'=1-Ce^{-x}$, dan $x-y=1-Ce^{-x}$ juga. ¦ **The formula** is $y=x-1+Ce^{-x}$, with $C$ any number. Check: $y'=1-Ce^{-x}$, and $x-y=1-Ce^{-x}$ as well.
}
& pd-medan Solusi $y'=x-y$ dari beberapa titik awal. Penggeser: $y(0)$ untuk kurva yang tebal. Semuanya menuju garis $y=x-1$. ¦ Solutions of $y'=x-y$ from several starting points. Slider: $y(0)$ of the first curve. They all approach the line $y=x-1$.
# Keunikan tidak selalu ada ¦ Uniqueness is not automatic
. Kita terbiasa menganggap bahwa keadaan sekarang menentukan masa depan. Untuk persamaan diferensial itu tidak selalu benar. Ambil $y'=3y^{2/3}$ dengan $y(0)=0$. Fungsi $y=0$ memenuhinya. Tetapi $y=x^3$ juga, karena $y'=3x^2=3(x^3)^{2/3}$. Bahkan $y$ boleh tetap 0 sampai $x=c$ dan sesudah itu menjadi $(x-c)^3$, untuk setiap $c\ge0$. ¦ We are used to assuming that the present state fixes the future. For differential equations that is not always true. Take $y'=3y^{2/3}$ with $y(0)=0$. The function $y=0$ satisfies it. But so does $y=x^3$, because $y'=3x^2=3(x^3)^{2/3}$. In fact $y$ may stay 0 up to $x=c$ and after that become $(x-c)^3$, for every $c\ge0$.
. Penyebabnya adalah bahwa di dekat $y=0$ kemiringannya berubah terlalu cepat kalau $y$ berubah sedikit: $\frac{\partial f}{\partial y}=2y^{-1/3}$ menjadi tak hingga di sana. Syarat berikut melarang hal itu. ¦ The cause is that near $y=0$ the slope changes too fast when $y$ changes a little: $\frac{\partial f}{\partial y}=2y^{-1/3}$ becomes infinite there. The following condition forbids this.
: Syarat Lipschitz ¦ Lipschitz condition :: ada bilangan $L$ sehingga $|f(x,y)-f(x,z)|\le L\,|y-z|$ untuk semua $x$, $y$, $z$ di daerah yang dilihat. Itu pasti dipenuhi kalau $\left|\frac{\partial f}{\partial y}\right|\le L$ di daerah itu. ¦ there is a number $L$ such that $|f(x,y)-f(x,z)|\le L\,|y-z|$ for all $x$, $y$, $z$ in the region considered. It certainly holds if $\left|\frac{\partial f}{\partial y}\right|\le L$ in that region.
{! (Picard) Kalau $f$ kontinu dan memenuhi syarat Lipschitz untuk $y$, maka $y'=f(x,y)$ dengan $y(x_0)=y_0$ punya tepat satu penyelesaian di sekitar $x_0$. ¦ (Picard) If $f$ is continuous and satisfies a Lipschitz condition in $y$, then $y'=f(x,y)$ with $y(x_0)=y_0$ has exactly one solution near $x_0$.
. **Asumsi:** di persegi panjang $|x-x_0|\le a$, $|y-y_0|\le b$ berlaku $|f|\le M$, dan konstanta Lipschitz-nya $L$. Pilih $\delta$ yang tidak lebih besar dari $a$ dan $\frac bM$, dan sehingga $L\delta<1$. Kita melihat $|x-x_0|\le\delta$. ¦ **Assumption:** on the rectangle $|x-x_0|\le a$, $|y-y_0|\le b$ we have $|f|\le M$, with Lipschitz constant $L$. Choose $\delta$ no larger than $a$ and $\frac bM$, and such that $L\delta<1$. We look at $|x-x_0|\le\delta$.
. **Langkah 1: tulis dengan integral.** Mengintegralkan kedua ruas menunjukkan bahwa persamaan beserta syarat awalnya sama dengan $y=P(y)$, dengan ¦ **Step 1: write it with an integral.** Integrating both sides shows that the equation with its initial condition is the same as $y=P(y)$, where
= P(y)(x)=y_0+\int_{x_0}^xf(s,y(s))\,ds
. Karena $|P(y)-y_0|\le M\delta\le b$, hasilnya tetap di dalam persegi panjang itu. ¦ As $|P(y)-y_0|\le M\delta\le b$, the result stays inside that rectangle.
. **Langkah 2: $P$ memperkecil jarak.** Untuk dua fungsi $y$ dan $z$ berlaku $\max|P(y)-P(z)|\le L\delta\max|y-z|$, karena panjang selang integralnya paling besar $\delta$. ¦ **Step 2: $P$ shrinks distances.** For two functions $y$ and $z$ we have $\max|P(y)-P(z)|\le L\delta\max|y-z|$, because the interval of integration has length at most $\delta$.
. **Langkah 3: penyelesaiannya ada.** Mulai dari fungsi konstan $y_0$ dan ulangi $y_{n+1}=P(y_n)$. Selisih yang berurutan mengecil seperti $(L\delta)^n$, jadi deret selisihnya konvergen, sama cepatnya di seluruh selang. Limitnya memenuhi $P(y)=y$. ¦ **Step 3: a solution exists.** Start with the constant function $y_0$ and repeat $y_{n+1}=P(y_n)$. Successive differences shrink like $(L\delta)^n$, so the series of differences converges, equally fast on the whole interval. The limit satisfies $P(y)=y$.
. **Langkah 4: hanya satu.** Dua penyelesaian $y$ dan $z$ memenuhi $\max|y-z|\le L\delta\max|y-z|$. Karena $L\delta<1$, selisihnya nol. $\blacksquare$ ¦ **Step 4: only one.** Two solutions $y$ and $z$ satisfy $\max|y-z|\le L\delta\max|y-z|$. As $L\delta<1$, their difference is zero. $\blacksquare$
. **Artinya.** Dua kurva penyelesaian **tidak pernah berpotongan**. Jadi satu penyelesaian yang kita kenal menjadi pagar untuk semua yang lain. ¦ **What it means.** Two solution curves **never cross**. So one solution that we know is a fence for all the others.
. **Batas berlakunya:** kata "di sekitar $x_0$" memang dibutuhkan. $y'=y^2$ dengan $y(0)=1$ mulus di mana-mana, tetapi penyelesaiannya $\frac1{1-x}$ menjadi tak hingga di $x=1$. ¦ **Where it stops:** the words "near $x_0$" are really needed. $y'=y^2$ with $y(0)=1$ is smooth everywhere, but its solution $\frac1{1-x}$ becomes infinite at $x=1$.
}
# Seberapa peka pada titik awal? ¦ How sensitive to the start?
. Titik awal yang kita ukur selalu sedikit salah. Seberapa besar akibat kesalahan itu sesudah beberapa waktu? ¦ A starting point that we measure is always slightly wrong. How large is the effect of that mistake after some time?
{! (Grönwall) Kalau $y$ dan $z$ dua penyelesaian dan $f$ Lipschitz dengan konstanta $L$, maka $|y(x)-z(x)|\le|y(x_0)-z(x_0)|\,e^{L|x-x_0|}$. ¦ (Grönwall) If $y$ and $z$ are two solutions and $f$ is Lipschitz with constant $L$, then $|y(x)-z(x)|\le|y(x_0)-z(x_0)|\,e^{L|x-x_0|}$.
. **Asumsi:** kedua penyelesaian ada di seluruh selang yang dilihat, dan $x\ge x_0$. (Untuk $x<x_0$ buktinya sama.) ¦ **Assumption:** both solutions exist on the whole interval considered, and $x\ge x_0$. (For $x<x_0$ the proof is the same.)
. **Langkah 1: ikuti kuadrat jaraknya.** Sebut $w=(y-z)^2$. Maka $w'=2(y-z)\bigl(f(x,y)-f(x,z)\bigr)\le2Lw$. ¦ **Step 1: follow the squared distance.** Call $w=(y-z)^2$. Then $w'=2(y-z)\bigl(f(x,y)-f(x,z)\bigr)\le2Lw$.
. **Langkah 2: bandingkan dengan eksponensial.** $\left(we^{-2Lx}\right)'=(w'-2Lw)e^{-2Lx}\le0$, jadi $we^{-2Lx}$ tidak pernah naik, dan $w(x)\le w(x_0)e^{2L(x-x_0)}$. ¦ **Step 2: compare with an exponential.** $\left(we^{-2Lx}\right)'=(w'-2Lw)e^{-2Lx}\le0$, so $we^{-2Lx}$ never rises, and $w(x)\le w(x_0)e^{2L(x-x_0)}$.
. **Langkah 3: ambil akarnya.** $\blacksquare$ ¦ **Step 3: take the square root.** $\blacksquare$
. **Batas berlakunya:** ini kasus yang terburuk. $y'=-y$ punya $L=1$, tetapi penyelesaian-penyelesaiannya justru saling mendekat. Untuk cuaca sebaliknya pertumbuhan seperti ini memang terjadi: galat yang kecil membesar secara eksponensial, dan karena itu ramalan untuk lebih dari kira-kira dua minggu tidak berguna. ¦ **Where it stops:** this is the worst case. $y'=-y$ has $L=1$, but its solutions actually come closer together. For the weather, on the other hand, such growth really happens: small errors grow exponentially, and that is why forecasts beyond about two weeks are useless.
}
{= Untuk $y'=\sin(xy)$ titik awal di $x=0$ diukur dengan galat $10^{-6}$. Berapa galat terbesar yang mungkin di $x=2$? ¦ For $y'=\sin(xy)$ the starting point at $x=0$ is measured with an error of $10^{-6}$. What is the largest possible error at $x=2$?
. **Cari $L$.** $\left|\frac{\partial f}{\partial y}\right|=|x\cos(xy)|\le|x|\le2$, jadi $L=2$. ¦ **Find $L$.** $\left|\frac{\partial f}{\partial y}\right|=|x\cos(xy)|\le|x|\le2$, so $L=2$.
. **Masukkan.** $10^{-6}\,e^{2\cdot2}=10^{-6}e^4=5.5\cdot10^{-5}$. ¦ **Substitute.** $10^{-6}\,e^{2\cdot2}=10^{-6}e^4=5.5\cdot10^{-5}$ at most.
. **Batas yang lebih ketat.** Di bukti tadi $L$ boleh bergantung pada $x$, asalkan $Lx$ diganti dengan integralnya. Dengan $L(x)=x$ didapat $e^{\int_0^2x\,dx}=e^2$, jadi galatnya paling besar $7.4\cdot10^{-6}$. ¦ **A tighter bound.** In the proof $L$ may depend on $x$, as long as $Lx$ is replaced by its integral. With $L(x)=x$ this gives $e^{\int_0^2x\,dx}=e^2$, so the error is at most $7.4\cdot10^{-6}$.
}
# Ringkasan ¦ Summary
| Istilah ¦ Term | Artinya ¦ Meaning |
| $y'=f(x,y)$ | Persamaan diferensial berorde satu ¦ First-order differential equation |
| $y(x_0)=y_0$ | Syarat awal ¦ Initial condition |
| $f(x,y)=m$ | Isoklin dengan kemiringan $m$ ¦ Isocline of slope $m$ |
| Syarat Lipschitz ¦ Lipschitz condition | Menjamin tepat satu penyelesaian ¦ Guarantees exactly one solution |
| $e^{L\lvert x-x_0\rvert}$ | Pertumbuhan terburuk dari galat awal ¦ Worst growth of an initial error |
# Tantangan ¦ Challenges
{ **Ember yang bocor.** Tinggi air $h$ di ember dengan lubang di dasarnya memenuhi $h'=-k\sqrt h$, dengan $k>0$ konstan. Kamu datang dan embernya sudah kosong. Mengapa tidak bisa diketahui kapan ia menjadi kosong, dan apa hubungannya dengan teorema Picard? ¦ **The leaking bucket.** The height $h$ of the water in a bucket with a hole in its bottom satisfies $h'=-k\sqrt h$, with $k>0$ constant. You arrive and the bucket is already empty. Why is it impossible to know when it became empty, and what has that to do with Picard’s theorem?
. **Selesaikan.** Untuk $h>0$ berlaku $(\sqrt h)'=\frac{h'}{2\sqrt h}=-\frac k2$. Jadi $h=\frac{k^2}4(c-t)^2$ sampai $t=c$, dan sesudah itu $h=0$. Setiap $c$ di masa lalu memberi keadaan yang sama sekarang. ¦ **Solve.** For $h>0$ we have $(\sqrt h)'=\frac{h'}{2\sqrt h}=-\frac k2$. So $h=\frac{k^2}4(c-t)^2$ until $t=c$, and after that $h=0$. Every $c$ in the past gives the same state now.
. **Hubungannya.** $\sqrt h$ tidak memenuhi syarat Lipschitz di $h=0$, dan kalau waktu dijalankan mundur, penyelesaiannya memang bercabang di sana. ¦ **The connection.** $\sqrt h$ does not satisfy a Lipschitz condition at $h=0$, and when time runs backwards the solutions indeed branch there.
. **Ke depan ia tetap tunggal.** Penyelesaian yang lebih tinggi turun lebih cepat, jadi jarak dua penyelesaian tidak bisa membesar. $\blacksquare$ ¦ **Forwards it is still unique.** The higher solution falls faster, so the distance between two solutions cannot grow. $\blacksquare$
}
{ **Dua pagar.** $y'=x^2+y^2$ dengan $y(0)=1$ tidak punya penyelesaian yang bisa ditulis dengan fungsi-fungsi biasa. Buktikan bahwa penyelesaiannya menjadi tak hingga di suatu titik antara $\frac\pi4$ dan 1. ¦ **Two fences.** $y'=x^2+y^2$ with $y(0)=1$ has no solution that can be written in ordinary functions. Prove that its solution becomes infinite somewhere between $\frac\pi4$ and 1.
. **Pagar bawah.** Untuk $x>0$ berlaku $y'>y^2$, jadi $\left(-\frac1y\right)'>1$ dan $y>\frac1{1-x}$. Karena itu $y$ harus menjadi tak hingga paling lambat di $x=1$. ¦ **A fence from below.** For $x>0$ we have $y'>y^2$, so $\left(-\frac1y\right)'>1$ and $y>\frac1{1-x}$. Hence $y$ must become infinite at $x=1$ at the latest.
. **Pagar atas.** Selama $x<1$ berlaku $y'<1+y^2$, jadi $(\arctan y)'<1$ dan $y<\tan\left(x+\frac\pi4\right)$. Itu masih berhingga untuk $x<\frac\pi4=0.785$. $\blacksquare$ ¦ **A fence from above.** While $x<1$ we have $y'<1+y^2$, so $(\arctan y)'<1$ and $y<\tan\left(x+\frac\pi4\right)$. That is still finite for $x<\frac\pi4=0.785$. $\blacksquare$
. Hitungan dengan komputer memberi $x=0.970$. ¦ A calculation by computer gives $x=0.970$.
}
{ **Iterasi Picard.** Jalankan $y_{n+1}=P(y_n)$ dari bukti teorema Picard untuk $y'=2xy$ dengan $y(0)=1$. Deret apa yang muncul? ¦ **Picard’s iteration.** Run $y_{n+1}=P(y_n)$ from the proof of Picard’s theorem for $y'=2xy$ with $y(0)=1$. Which series appears?
. **Beberapa langkah pertama.** $y_0=1$. Lalu $y_1=1+\int_0^x2s\,ds=1+x^2$, dan $y_2=1+\int_0^x2s(1+s^2)\,ds=1+x^2+\frac{x^4}2$. ¦ **The first few steps.** $y_0=1$. Then $y_1=1+\int_0^x2s\,ds=1+x^2$, and $y_2=1+\int_0^x2s(1+s^2)\,ds=1+x^2+\frac{x^4}2$.
. **Suku umumnya.** Suku $\frac{x^{2k}}{k!}$ menjadi $\int_0^x\frac{2s^{2k+1}}{k!}\,ds=\frac{x^{2k+2}}{(k+1)!}$ di langkah berikutnya. Jadi limitnya $\sum\frac{x^{2k}}{k!}=e^{x^2}$, untuk semua $x$. $\blacksquare$ ¦ **The general term.** The term $\frac{x^{2k}}{k!}$ becomes $\int_0^x\frac{2s^{2k+1}}{k!}\,ds=\frac{x^{2k+2}}{(k+1)!}$ in the next step. So the limit is $\sum\frac{x^{2k}}{k!}=e^{x^2}$, for all $x$. $\blacksquare$
}
? Apa bentuk isoklin dari $y'=x^2+y^2$? ¦ What shape are the isoclines of $y'=x^2+y^2$?
+ Lingkaran ¦ Circles
- Garis lurus ¦ Straight lines
- Parabola ¦ Parabolas
- Hiperbola ¦ Hyperbolas
^ $x^2+y^2=m$ adalah lingkaran dengan jari-jari $\sqrt m$. ¦ $x^2+y^2=m$ is a circle of radius $\sqrt m$.
? Untuk persamaan mana teorema Picard **tidak** menjamin satu penyelesaian lewat $(0,0)$? ¦ For which equation does Picard’s theorem **not** guarantee a single solution through $(0,0)$?
+ $y'=\sqrt{|y|}$
- $y'=|y|$
- $y'=y^2$
- $y'=\sin(x+y)$
^ Grafik $\sqrt{|y|}$ tegak di 0, jadi tidak ada $L$. $|y|$ memang bersudut, tetapi memenuhi syaratnya dengan $L=1$. ¦ The graph of $\sqrt{|y|}$ is vertical at 0, so there is no $L$. $|y|$ does have a corner, but it satisfies the condition with $L=1$.
? $y'=y(2-y)$ dan $y(0)=1$. Bisakah $y(5)=3$? ¦ $y'=y(2-y)$ and $y(0)=1$. Can $y(5)=3$?
+ Tidak, karena kurvanya harus menyeberangi penyelesaian $y=2$ ¦ No, because the curve would have to cross the solution $y=2$
- Ya, kalau $x$ cukup besar ¦ Yes, for large enough $x$
- Ya, karena $y'>0$ di $y=1$ ¦ Yes, because $y'>0$ at $y=1$
- Itu tidak bisa diputuskan tanpa rumus ¦ That cannot be decided without a formula
^ $y=2$ sebuah penyelesaian yang konstan, dan dua penyelesaian tidak berpotongan. ¦ $y=2$ is a constant solution, and two solutions do not cross.
? $y'=y^2$ dan $y(0)=4$. Di mana penyelesaiannya menjadi tak hingga? ¦ $y'=y^2$ and $y(0)=4$. Where does the solution become infinite?
+ $\frac14$
- $4$
- $1$
- $\frac12$
^ $\left(-\frac1y\right)'=1$, jadi $y=\frac1{1/4-x}$. ¦ $\left(-\frac1y\right)'=1$, so $y=\frac1{1/4-x}$.
? Garis mana yang menjadi penyelesaian $y'=2x+y$? ¦ Which line is a solution of $y'=2x+y$?
+ $y=-2x-2$
- $y=2x$
- $y=-2x$
- $y=2x+2$
^ $y'=-2$, dan $2x+(-2x-2)=-2$ juga. ¦ $y'=-2$, and $2x+(-2x-2)=-2$ as well.
? Konstanta Lipschitz $L$ menjadi dua kali lebih besar. Apa yang terjadi dengan faktor pertumbuhan galat di batas Grönwall, untuk waktu yang sama? ¦ The Lipschitz constant $L$ doubles. What happens to the growth factor of the error in Grönwall’s bound, for the same time?
+ Faktor itu dikuadratkan ¦ The factor is squared
- Faktor itu menjadi dua kali lebih besar ¦ The factor doubles
- Faktor itu tidak berubah ¦ The factor does not change
- Faktor itu menjadi empat kali lebih besar ¦ The factor becomes four times larger
^ $e^{2Lx}=\left(e^{Lx}\right)^2$.
`),
lesson('pd-numerik', 'pd-satu', 'Metode numerik ¦ Numerical methods', 'Bab ini menjelaskan cara sebuah komputer menghitung penyelesaian langkah demi langkah, seberapa besar galatnya, dan mengapa langkah yang terlalu besar bisa merusak segalanya. ¦ This chapter explains how a computer finds a solution step by step, how large its error is, and why too large a step can ruin everything.', String.raw`
. [Medan arah](#/math/lessons/pd-arah) mengatakan ke mana kita harus melangkah dari setiap titik. Cara yang paling sederhana untuk memakainya adalah **metode Euler**: ikuti kemiringan di tempat kita berada sejauh satu langkah waktu $h$, lalu lihat kemiringan yang baru. Kita sudah memakainya di [bab tentang simulasi](#/math/lessons/py-simulasi). ¦ The [direction field](#/math/lessons/pd-arah) says where to go from every point. The simplest way to use it is **Euler’s method**: follow the slope where we are for one time step $h$, then look at the new slope. We already used it in the [chapter on simulation](#/math/lessons/py-simulasi).
= y_{n+1}=y_n+h\,f(t_n,y_n)
. Galatnya ternyata sebanding dengan $h$. Jadi satu angka desimal tambahan membutuhkan sepuluh kali lebih banyak langkah, dan enam angka sejuta kali lebih banyak. Kita ingin sesuatu yang lebih baik. ¦ Its error turns out to be proportional to $h$. So one more decimal digit takes ten times as many steps, and six digits a million times as many. We want something better.
# Dari galat satu langkah ke galat total ¦ From one step to the total
: Orde sebuah metode ¦ Order of a method :: bilangan $p$ sehingga galat di waktu yang tetap sebanding dengan $h^p$. Untuk Euler $p=1$. ¦ the number $p$ such that the error at a fixed time is proportional to $h^p$. For Euler $p=1$.
. Galat satu langkah lebih mudah dihitung daripada galat total. Teorema berikut menghubungkan keduanya. Tulisan $O(h^3)$ di bawah berarti "paling besar sebuah konstanta kali $h^3$, untuk $h$ yang kecil". ¦ The error of a single step is easier to compute than the total error. The next theorem connects the two. The notation $O(h^3)$ below means "at most a constant times $h^3$, for small $h$".
{! Kalau galat satu langkah paling besar $Ch^{p+1}$, galat di waktu tetap $T$ paling besar $\frac{C\left(e^{LT}-1\right)}Lh^p$. ¦ If the error of one step is at most $Ch^{p+1}$, the error at a fixed time $T$ is at most $\frac{C\left(e^{LT}-1\right)}Lh^p$.
. **Asumsi:** satu langkah memperbesar jarak antara dua titik awal paling banyak dengan faktor $1+Lh$. Untuk Euler itu langsung mengikuti dari syarat Lipschitz. ¦ **Assumption:** one step enlarges the distance between two starting points by at most a factor $1+Lh$. For Euler that follows directly from the Lipschitz condition.
. **Langkah 1: satu langkah lagi.** Galat sesudah langkah $n+1$ terdiri dari galat lama yang terbawa dan galat baru: $E_{n+1}\le(1+Lh)E_n+Ch^{p+1}$. ¦ **Step 1: one more step.** The error after step $n+1$ consists of the old error carried along and a new one: $E_{n+1}\le(1+Lh)E_n+Ch^{p+1}$.
. **Langkah 2: jumlahkan.** Ini sebuah deret geometri, jadi $E_n\le Ch^{p+1}\,\frac{(1+Lh)^n-1}{Lh}$. ¦ **Step 2: add up.** This is a geometric series, so $E_n\le Ch^{p+1}\,\frac{(1+Lh)^n-1}{Lh}$.
. **Langkah 3: waktu yang tetap.** Dengan $nh=T$ berlaku $(1+Lh)^n\le e^{Lnh}=e^{LT}$. $\blacksquare$ ¦ **Step 3: a fixed time.** With $nh=T$ we have $(1+Lh)^n\le e^{Lnh}=e^{LT}$. $\blacksquare$
. **Artinya.** Satu pangkat dari $h$ hilang, karena untuk mencapai $T$ dibutuhkan $\frac Th$ langkah, dan galat setiap langkah ikut dijumlahkan. ¦ **What it means.** One power of $h$ is lost, because it takes $\frac Th$ steps to reach $T$, and the errors of all steps add up.
. **Batas berlakunya:** faktor $e^{LT}$ biasanya terlalu pesimis. Untuk $h$ yang sangat kecil pembulatan komputer, kira-kira $10^{-16}$ per langkah, menjadi lebih penting daripada galat ini. ¦ **Where it stops:** the factor $e^{LT}$ is usually too pessimistic. For very small $h$ the rounding in the computer, about $10^{-16}$ per step, becomes more important than this error.
}
# Runge-Kutta ¦ Runge-Kutta methods
. Euler memakai kemiringan di **awal** langkah untuk seluruh langkah. Kemiringan di **tengah** langkah jauh lebih mewakili, tetapi untuk itu kita harus tahu di mana titik tengahnya. Kita menebaknya dengan setengah langkah Euler. Itulah **metode titik tengah**: ¦ Euler uses the slope at the **start** of the step for the whole step. The slope in the **middle** of the step is far more representative, but for that we must know where the midpoint is. We guess it with half an Euler step. That is the **midpoint method**:
= k_1=f(t,y),\quad k_2=f\left(t+\tfrac h2,\ y+\tfrac h2k_1\right),\quad y_{n+1}=y_n+hk_2
{! Metode titik tengah berorde 2. ¦ The midpoint method has order 2.
. **Asumsi:** $f$ punya turunan kedua yang kontinu. $f_t$ dan $f_y$ adalah turunan parsialnya. ¦ **Assumption:** $f$ has continuous second derivatives. $f_t$ and $f_y$ are its partial derivatives.
. **Langkah 1: penyelesaian yang benar.** Menurunkan $y'=f(t,y)$ dengan aturan rantai memberi $y''=f_t+f_yf$. Jadi [deret Taylor](#/math/lessons/ka-aproksimasi)-nya ¦ **Step 1: the true solution.** Differentiating $y'=f(t,y)$ with the chain rule gives $y''=f_t+f_yf$. So its [Taylor series](#/math/lessons/ka-aproksimasi) is
= y(t+h)=y+hf+\frac{h^2}2(f_t+f_yf)+O(h^3)
. **Langkah 2: satu langkah metodenya.** Jabarkan juga $k_2=f+\frac h2f_t+\frac h2f_yf+O(h^2)$. Maka $hk_2=hf+\frac{h^2}2(f_t+f_yf)+O(h^3)$. ¦ **Step 2: one step of the method.** Expand $k_2$ as well: $k_2=f+\frac h2f_t+\frac h2f_yf+O(h^2)$. Then $hk_2=hf+\frac{h^2}2(f_t+f_yf)+O(h^3)$.
. **Langkah 3: bandingkan.** Keduanya sama sampai suku $h^2$, jadi galat satu langkah $O(h^3)$, dan ordenya 2. $\blacksquare$ ¦ **Step 3: compare.** The two agree up to the term $h^2$, so the error of one step is $O(h^3)$, and the order is 2. $\blacksquare$
. **Batas berlakunya:** kalau $f$ melompat, misalnya karena sebuah saklar ditutup atau sebuah bola memantul, ordenya turun menjadi 1. Obatnya adalah mengakhiri satu langkah tepat di lompatannya. ¦ **Where it stops:** if $f$ jumps, for example because a switch is closed or a ball bounces, the order falls to 1. The cure is to end a step exactly at the jump.
}
. Metode yang paling banyak dipakai adalah **RK4**, metode Runge-Kutta berorde 4. Ia memakai empat kemiringan: satu di awal, dua di tengah dan satu di akhir. ¦ The most widely used method is **RK4**, the Runge-Kutta method of order 4. It uses four slopes: one at the start, two in the middle and one at the end.
= k_3=f\left(t+\tfrac h2,\ y+\tfrac h2k_2\right),\quad k_4=f(t+h,\ y+hk_3)
= y_{n+1}=y_n+\tfrac h6(k_1+2k_2+2k_3+k_4)
{= Lakukan satu langkah $h=0.1$ untuk $y'=y$ dengan $y(0)=1$, dan bandingkan ketiga metode itu. ¦ Take one step of $h=0.1$ for $y'=y$ with $y(0)=1$, and compare the three methods.
. **Euler** memberi $1+h=1.1$. ¦ **Euler** gives $1+h=1.1$ here.
. **Titik tengah** memberi $1+h+\frac{h^2}2=1.105$. ¦ **The midpoint method** gives $1+h+\frac{h^2}2=1.105$.
. **RK4** memberi $1+h+\frac{h^2}2+\frac{h^3}6+\frac{h^4}{24}=1.10517083$. ¦ **RK4** gives $1+h+\frac{h^2}2+\frac{h^3}6+\frac{h^4}{24}=1.10517083$ here.
. **Bandingkan.** Yang benar $e^{0.1}=1.10517092$. Galatnya berturut-turut $5\cdot10^{-3}$, $1.7\cdot10^{-4}$ dan $8.5\cdot10^{-8}$. Dengan empat kali lebih banyak kerja RK4 enam puluh ribu kali lebih teliti daripada Euler. ¦ **Compare.** The true value is $e^{0.1}=1.10517092$. The errors are $5\cdot10^{-3}$, $1.7\cdot10^{-4}$ and $8.5\cdot10^{-8}$. With four times as much work RK4 is sixty thousand times more accurate than Euler.
}
& pd-orde Galat di $t=1$ untuk $y'=-ky$ terhadap jumlah langkah, keduanya dalam skala logaritma. Kemiringannya adalah orde metodenya: $-1$, $-2$, $-4$. ¦ The error at $t=1$ for $y'=-ky$ against the number of steps, both on logarithmic scales. The slopes are the orders of the methods: $-1$, $-2$, $-4$.
# Kestabilan ¦ Stability
. Ada bahaya lain yang tidak ada hubungannya dengan orde. Kalau langkahnya terlalu besar, jawaban yang seharusnya mengecil malah membesar tanpa batas. Untuk memeriksanya setiap metode diuji dengan persamaan yang sama: $y'=\lambda y$, yang jawabannya $e^{\lambda t}$. ¦ There is another danger that has nothing to do with the order. If the step is too large, an answer that should shrink grows without bound instead. To check this every method is tested on the same equation: $y'=\lambda y$, whose answer is $e^{\lambda t}$.
: Faktor pertumbuhan $R(z)$ ¦ Growth factor $R(z)$ :: bilangan yang dikalikan pada $y$ oleh satu langkah metode itu, dengan $z=\lambda h$. Hasilnya hanya mengecil kalau $|R(z)|<1$. ¦ the number by which one step of the method multiplies $y$, with $z=\lambda h$. The result only shrinks if $|R(z)|<1$.
. Dua metode di tabel ini **implisit**: kemiringan di akhir langkah, yang belum diketahui, ikut dipakai. Euler mundur adalah $y_{n+1}=y_n+hf(t_{n+1},y_{n+1})$, dan metode trapesium memakai rata-rata kemiringan di awal dan di akhir. ¦ Two methods in this table are **implicit**: they use the slope at the end of the step, which is not known yet. Backward Euler is $y_{n+1}=y_n+hf(t_{n+1},y_{n+1})$, and the trapezoid method uses the mean of the slopes at the start and at the end.
| Metode ¦ Method | $R(z)$ | Batas untuk $\lambda<0$ ¦ Limit for $\lambda<0$ |
| Euler ¦ Euler’s method | $1+z$ | $\lvert\lambda\rvert h<2$ |
| Titik tengah ¦ Midpoint | $1+z+\frac{z^2}2$ | $\lvert\lambda\rvert h<2$ |
| RK4 | $1+z+\frac{z^2}2+\frac{z^3}6+\frac{z^4}{24}$ | $\lvert\lambda\rvert h<2.785$ |
| Euler mundur ¦ Backward Euler | $\frac1{1-z}$ | Selalu stabil ¦ Always stable |
| Trapesium ¦ Trapezoid | $\frac{1+z/2}{1-z/2}$ | Selalu stabil ¦ Always stable |
{! Metode trapesium mengecil tepat kalau bagian real $z$ negatif, sama seperti jawaban persamaannya sendiri. ¦ The trapezoid method shrinks exactly when the real part of $z$ is negative, just like the answer of the equation itself.
. **Asumsi:** persamaan uji $y'=\lambda y$, dengan $\lambda$ yang boleh kompleks. ¦ **Assumption:** the test equation $y'=\lambda y$, where $\lambda$ may be complex.
. **Langkah 1: cari $R$.** Satu langkahnya $y_{n+1}=y_n+\frac h2\lambda(y_n+y_{n+1})$. Kumpulkan $y_{n+1}$: $R=\frac{1+z/2}{1-z/2}=\frac{2+z}{2-z}$. ¦ **Step 1: find $R$.** One step is $y_{n+1}=y_n+\frac h2\lambda(y_n+y_{n+1})$. Collect $y_{n+1}$: $R=\frac{1+z/2}{1-z/2}=\frac{2+z}{2-z}$.
. **Langkah 2: baca sebagai jarak.** $|R|<1$ berarti $|z+2|<|z-2|$, jadi $z$ lebih dekat ke $-2$ daripada ke $2$. Itu tepat separuh kiri bidang kompleks. $\blacksquare$ ¦ **Step 2: read it as distances.** $|R|<1$ means $|z+2|<|z-2|$, so $z$ is closer to $-2$ than to $2$. That is exactly the left half of the complex plane. $\blacksquare$
. **Batas berlakunya:** untuk $z\to-\infty$ berlaku $R\to-1$. Bagian yang sangat cepat jadi hampir tidak mengecil, dan ia berganti tanda di setiap langkah. Selain itu metode implisit harus menyelesaikan sebuah persamaan di setiap langkah. ¦ **Where it stops:** for $z\to-\infty$ we have $R\to-1$. A very fast part thus hardly shrinks, and it changes sign at every step. Moreover an implicit method must solve an equation at every step.
}
{= Sebuah sensor suhu memenuhi $y'=-1000(y-\cos t)$. Jawabannya hampir sama dengan $\cos t$, jadi berubah perlahan. Berapa langkah RK4 yang paling sedikit dibutuhkan untuk 10 detik? ¦ A temperature sensor satisfies $y'=-1000(y-\cos t)$. Its answer is almost equal to $\cos t$, so it changes slowly. What is the smallest number of RK4 steps needed for 10 seconds?
. **Batas kestabilannya.** $\lambda=-1000$, jadi $h<\frac{2.785}{1000}$ s, dan dibutuhkan paling sedikit 3591 langkah. ¦ **The limit of stability.** $\lambda=-1000$, so $h<\frac{2.785}{1000}$ s, and at least 3591 steps are needed.
. **Bandingkan.** Untuk menggambar $\cos t$ selama 10 detik 50 titik sudah cukup. ¦ **Compare.** To draw $\cos t$ for 10 seconds 50 points would be enough.
. **Istilahnya.** Persamaan yang jawabannya lambat, tetapi yang punya bagian yang sangat cepat, disebut **kaku** (stiff). Untuk itu dipakai metode implisit, karena di sana langkahnya hanya dibatasi oleh ketelitian. ¦ **The term.** An equation whose answer is slow, but which contains a very fast part, is called **stiff**. For these an implicit method is used, because there only accuracy limits the step.
}
# Ringkasan ¦ Summary
| Hal ¦ Item | Artinya ¦ Meaning |
| Orde $p$ ¦ Order $p$ | Galat di waktu tetap sebanding dengan $h^p$ ¦ Error at a fixed time is proportional to $h^p$ |
| Euler, titik tengah, RK4 ¦ Euler, midpoint, RK4 | Orde 1, 2, 4 ¦ Orders 1, 2, 4 |
| $R(z)$, $z=\lambda h$ | Faktor per langkah untuk $y'=\lambda y$ ¦ Factor per step for $y'=\lambda y$ |
| Stabil ¦ Stable | $\lvert R(z)\rvert<1$ |
| Kaku ¦ Stiff | Kestabilan, bukan ketelitian, membatasi $h$ ¦ Stability, not accuracy, limits $h$ |
# Tantangan ¦ Challenges
{ **Mengukur orde.** Sebuah program memberi 2.69486, 2.71184 dan 2.71659 dengan langkah $h$, $\frac h2$ dan $\frac h4$. Taksir orde metodenya, lalu taksir nilai yang benar. ¦ **Measuring the order.** A program gives 2.69486, 2.71184 and 2.71659 with the steps $h$, $\frac h2$ and $\frac h4$. Estimate the order of the method, then estimate the true value.
. **Ordenya.** Kalau galatnya $Ch^p$, dua selisih yang berurutan berbanding $2^p$. Di sini $\frac{0.01698}{0.00475}=3.57$, jadi $p=\log_23.57=1.84$. Untuk $h$ yang lebih kecil itu menuju 2. ¦ **The order.** If the error is $Ch^p$, two successive differences have the ratio $2^p$. Here $\frac{0.01698}{0.00475}=3.57$, so $p=\log_23.57=1.84$. For smaller $h$ this tends to 2.
. **Nilai yang benar.** Dengan $p=2$ galat yang tersisa kira-kira selisih terakhir dibagi $2^2-1$. Jadi $2.71659+\frac{0.00475}3=2.71817$. $\blacksquare$ ¦ **The true value.** With $p=2$ the remaining error is about the last difference divided by $2^2-1$. So $2.71659+\frac{0.00475}3=2.71817$. $\blacksquare$
. Bilangan-bilangan itu memang dibuat dengan metode titik tengah untuk $e=2.71828$, dengan $h=\frac14$. ¦ These numbers were indeed made by the midpoint method for $e=2.71828$, with $h=\frac14$.
}
{ **Aturan Simpson yang tersembunyi.** Tunjukkan bahwa untuk $y'=f(t)$, tanpa $y$ di ruas kanan, RK4 menjadi [aturan Simpson](#/math/lessons/ka-numerik). Tunjukkan juga bahwa aturan itu tepat untuk setiap polinom berderajat 3. ¦ **Simpson’s rule in hiding.** Show that for $y'=f(t)$, without $y$ on the right side, RK4 becomes [Simpson’s rule](#/math/lessons/ka-numerik). Also show that this rule is exact for every polynomial of degree 3.
. **RK4.** $k_1=f(t)$, $k_2=k_3=f\left(t+\frac h2\right)$ dan $k_4=f(t+h)$. Jadi langkahnya $\frac h6\left(f_0+4f_{1/2}+f_1\right)$, dengan $f_0$, $f_{1/2}$ dan $f_1$ nilai $f$ di awal, tengah dan akhir. ¦ **RK4.** $k_1=f(t)$, $k_2=k_3=f\left(t+\frac h2\right)$ and $k_4=f(t+h)$. So the step is $\frac h6\left(f_0+4f_{1/2}+f_1\right)$, with $f_0$, $f_{1/2}$ and $f_1$ the values of $f$ at the start, the middle and the end.
. **Ketepatannya.** Ukur $s$ dari titik tengah selangnya. Cukup memeriksa $1$, $s$, $s^2$ dan $s^3$. Untuk $s$ dan $s^3$ integral dan aturannya sama-sama 0, karena keduanya fungsi ganjil. ¦ **Its exactness.** Measure $s$ from the middle of the interval. It is enough to check $1$, $s$, $s^2$ and $s^3$. For $s$ and $s^3$ the integral and the rule both give 0, because these functions are odd.
. Untuk $1$ keduanya $h$. Untuk $s^2$ integralnya $\frac{h^3}{12}$, dan aturannya $\frac h6\cdot2\cdot\frac{h^2}4=\frac{h^3}{12}$ juga. $\blacksquare$ ¦ For $1$ both give $h$. For $s^2$ the integral is $\frac{h^3}{12}$, and the rule gives $\frac h6\cdot2\cdot\frac{h^2}4=\frac{h^3}{12}$ too. $\blacksquare$
}
{ **Lompat katak.** Sebuah pegas memenuhi $x''=-\omega^2x$. Kita menghitungnya dengan $x_{n+1}-2x_n+x_{n-1}=-\omega^2h^2x_n$, karena ruas kiri dibagi $h^2$ mendekati turunan kedua. Untuk $h$ yang mana hasilnya tetap terbatas, dan frekuensi berapa yang muncul? ¦ **Leapfrog.** A spring satisfies $x''=-\omega^2x$. We compute it with $x_{n+1}-2x_n+x_{n-1}=-\omega^2h^2x_n$, because the left side divided by $h^2$ approximates the second derivative. For which $h$ does the result stay bounded, and which frequency appears?
. **Coba $x_n=r^n$.** Maka $r+\frac1r=2-\omega^2h^2$. Hasil kali kedua akarnya 1. Kalau $|2-\omega^2h^2|<2$, akarnya $e^{\pm i\theta}$ di lingkaran satuan, dan hasilnya terbatas. Syaratnya jadi $\omega h<2$. ¦ **Try $x_n=r^n$.** Then $r+\frac1r=2-\omega^2h^2$. The product of the two roots is 1. If $|2-\omega^2h^2|<2$, the roots are $e^{\pm i\theta}$ on the unit circle, and the result is bounded. So the condition is $\omega h<2$.
. **Frekuensinya.** $2\cos\theta=2-\omega^2h^2$ berarti $\sin\frac\theta2=\frac{\omega h}2$. Jadi frekuensi yang muncul $\frac\theta h=\frac2h\arcsin\frac{\omega h}2$, sedikit lebih besar dari $\omega$. Untuk $\omega h=0.5$ selisihnya 1.07%. $\blacksquare$ ¦ **The frequency.** $2\cos\theta=2-\omega^2h^2$ means $\sin\frac\theta2=\frac{\omega h}2$. So the frequency that appears is $\frac\theta h=\frac2h\arcsin\frac{\omega h}2$, slightly larger than $\omega$. For $\omega h=0.5$ the difference is 1.07%. $\blacksquare$
. Amplitudonya jadi tidak pernah membesar atau mengecil, hanya jamnya yang sedikit terlalu cepat. ¦ So its amplitude never grows or shrinks; only its clock runs slightly fast.
}
? Dengan RK4 langkah $h$ dibagi 10. Kira-kira berapa kali lebih kecil galatnya? ¦ With RK4 the step $h$ is divided by 10. By about what factor does the error fall?
+ 10 000 kali ¦ A factor 10,000
- 4 kali ¦ A factor 4
- 10 kali ¦ A factor 10
- 100 000 kali ¦ A factor 100,000
^ Ordenya 4, jadi $10^4$. Faktor $10^5$ berlaku untuk galat dari **satu** langkah saja. ¦ Its order is 4, so $10^4$. The factor $10^5$ holds only for the error of **one** step.
? $y'=-50y$ dihitung dengan Euler. Di bawah nilai $h$ yang mana hasilnya masih mengecil? ¦ $y'=-50y$ is computed with Euler. Below which value of $h$ does the result still shrink?
+ 0.04
- 0.02
- 0.4
- 0.05
^ $|1-50h|<1$ memberi $h<\frac2{50}$. ¦ $|1-50h|<1$ gives $h<\frac2{50}$.
? $y'=2t$ dan $y(0)=0$ dihitung dengan Euler dan $h=1$. Berapa $y(3)$ menurut Euler? ¦ $y'=2t$ and $y(0)=0$ are computed with Euler and $h=1$. What is $y(3)$ according to Euler?
+ 6
- 9
- 12
- 3
^ Kemiringan di awal ketiga langkahnya 0, 2 dan 4, jadi jumlahnya 6. Yang benar $3^2=9$. ¦ The slopes at the start of the three steps are 0, 2 and 4, so the sum is 6. The true value is $3^2=9$.
? Mengapa Euler tidak cocok untuk sebuah pegas tanpa redaman? ¦ Why is Euler unsuitable for an undamped spring?
+ Karena $|1+i\omega h|>1$ untuk setiap $h$ ¦ Because $|1+i\omega h|>1$ for every $h$
- Karena ordenya hanya 1 ¦ Because its order is only 1
- Karena $\omega$ sebuah bilangan real ¦ Because $\omega$ is a real number
- Karena pegas membutuhkan dua syarat awal ¦ Because a spring needs two initial conditions
^ Di sini $\lambda=\pm i\omega$, jadi amplitudonya membesar di setiap langkah, sekecil apa pun $h$. ¦ Here $\lambda=\pm i\omega$, so the amplitude grows at every step, however small $h$ is.
? Untuk persamaan seperti apa sebuah metode implisit sebanding dengan biayanya? ¦ For what kind of equation is an implicit method worth its cost?
+ Persamaan yang kaku ¦ Stiff equations
- Persamaan yang linear ¦ Linear equations
- Persamaan tanpa redaman ¦ Undamped equations
- Persamaan berorde satu ¦ First-order equations
^ Di sana kestabilan yang membatasi langkahnya, bukan ketelitian. ¦ There stability limits the step, not accuracy.
? Galat satu langkah sebuah metode $O(h^3)$. Berapa ordenya? ¦ The error of one step of a method is $O(h^3)$. What is its order?
+ 2
- 3
- 4
- 1
^ Satu pangkat hilang karena galat dari $\frac Th$ langkah dijumlahkan. ¦ One power is lost because the errors of $\frac Th$ steps add up.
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
