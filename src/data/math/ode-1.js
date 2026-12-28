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

lesson('pd-linear', 'pd-satu', 'Orde satu linear ¦ First-order linear equations', 'Bab ini menjelaskan persamaan linear berorde satu, cara menyelesaikannya dengan faktor integrasi, dan arti dari transien dan keadaan tunak. ¦ This chapter explains first-order linear equations, how to solve them with an integrating factor, and what the transient and the steady state mean.', String.raw`
. Kopi yang mendingin, obat yang dikeluarkan tubuh dari darah, garam di sebuah tangki dan [kapasitor yang terisi lewat sebuah resistor](#/circuits/lessons/transien) tampak tidak berhubungan. Tetapi semuanya mengikuti aturan yang sama: sesuatu hilang sebanding dengan banyaknya yang ada, dan sesuatu ditambahkan dari luar. ¦ Cooling coffee, a medicine that the body removes from the blood, salt in a tank and [a capacitor charged through a resistor](#/circuits/lessons/transien) seem unrelated. But all of them follow the same rule: something is lost in proportion to how much there is, and something is added from outside.
: Persamaan linear berorde satu ¦ First-order linear equation :: persamaan yang bisa ditulis sebagai $y'+p(t)\,y=q(t)$. Di sini $y$ dan $y'$ hanya muncul dengan pangkat satu. Ruas kiri menggambarkan **sistemnya**, dan $q(t)$ adalah **masukannya**. ¦ an equation that can be written as $y'+p(t)\,y=q(t)$. Here $y$ and $y'$ appear only to the first power. The left side describes the **system**, and $q(t)$ is its **input**.
: Persamaan homogen ¦ Homogeneous equation :: persamaan yang sama dengan masukan nol: $y'+p(t)y=0$. ¦ the same equation with zero input: $y'+p(t)y=0$.
# Faktor integrasi ¦ The integrating factor
. Kalau ruas kiri sebuah persamaan adalah turunan dari satu besaran, kita tinggal mengintegralkan. $y'+py$ hampir seperti itu: ia mirip [aturan hasil kali](#/math/lessons/ka-turunan) $(\mu y)'=\mu y'+\mu'y$. Jadi kita mengalikan persamaannya dengan fungsi $\mu(t)$ yang dipilih supaya keduanya cocok. ¦ If the left side of an equation is the derivative of a single quantity, all we have to do is integrate. $y'+py$ is almost like that: it resembles the [product rule](#/math/lessons/ka-turunan) $(\mu y)'=\mu y'+\mu'y$. So we multiply the equation by a function $\mu(t)$ chosen to make the two match.
: Faktor integrasi ¦ Integrating factor :: fungsi $\mu(t)=e^{\int p\,dt}$. Ia memenuhi $\mu'=p\mu$, dan ia tidak pernah nol. ¦ the function $\mu(t)=e^{\int p\,dt}$. It satisfies $\mu'=p\mu$, and it is never zero.
{! Semua penyelesaian $y'+p(t)y=q(t)$ adalah $y=\frac1\mu\left(\int\mu q\,dt+C\right)$, dengan $\mu=e^{\int p\,dt}$ dan $C$ bilangan apa pun. ¦ All solutions of $y'+p(t)y=q(t)$ are $y=\frac1\mu\left(\int\mu q\,dt+C\right)$, with $\mu=e^{\int p\,dt}$ and $C$ any number.
. **Asumsi:** $p$ dan $q$ kontinu di selang yang dilihat. ¦ **Assumption:** $p$ and $q$ are continuous on the interval considered.
. **Langkah 1: kalikan dengan $\mu$.** Karena $\mu'=p\mu$, ruas kiri menjadi $\mu y'+\mu'y=(\mu y)'$. Jadi $(\mu y)'=\mu q$. ¦ **Step 1: multiply by $\mu$.** As $\mu'=p\mu$, the left side becomes $\mu y'+\mu'y=(\mu y)'$. So $(\mu y)'=\mu q$.
. **Langkah 2: integralkan dan bagi.** $\mu y=\int\mu q\,dt+C$, lalu bagi dengan $\mu$, yang tidak pernah nol. ¦ **Step 2: integrate and divide.** $\mu y=\int\mu q\,dt+C$, then divide by $\mu$, which is never zero.
. **Langkah 3: tidak ada yang hilang.** Setiap langkah tadi bisa dibalik, jadi tidak ada penyelesaian lain. $\blacksquare$ ¦ **Step 3: nothing is lost.** Every one of these steps can be reversed, so there are no other solutions. $\blacksquare$
. **Batas berlakunya:** penyelesaiannya ada di seluruh selang tempat $p$ dan $q$ kontinu. Ia tidak menjadi tak hingga lebih awal, berbeda dengan $y'=y^2$. Tetapi di titik tempat $p$ sendiri rusak, misalnya $t=0$ di $y'+\frac yt=1$, jaminan itu hilang. ¦ **Where it stops:** the solution exists on the whole interval where $p$ and $q$ are continuous. It does not become infinite earlier, unlike $y'=y^2$. But at a point where $p$ itself breaks down, such as $t=0$ in $y'+\frac yt=1$, that guarantee is lost.
}
{= Sebuah tangki berisi 100 L air murni. Air garam dengan 10 g/L masuk dengan laju 4 L/menit. Campurannya selalu teraduk rata, dan keluar dengan laju 2 L/menit. Tangki itu muat 200 L. Berapa gram garam di dalamnya saat ia penuh? ¦ A tank holds 100 L of pure water. Brine of 10 g/L flows in at 4 L/min. The mixture is always well stirred, and flows out at 2 L/min. The tank can hold 200 L. How many grams of salt does it contain when it is full?
. **Susun persamaannya.** Sebut $y$ massa garamnya. Volumenya $V=100+2t$. Garam masuk $4\cdot10=40$ g/menit, dan keluar $2\cdot\frac yV$. Jadi $y'+\frac{2y}V=40$. ¦ **Set up the equation.** Call the mass of the salt $y$. The volume is $V=100+2t$. Salt enters at $4\cdot10=40$ g/min, and leaves at $2\cdot\frac yV$. So $y'+\frac{2y}V=40$.
. **Faktor integrasinya.** $\int\frac{2\,dt}{100+2t}=\ln V$, jadi $\mu=V$. ¦ **The integrating factor.** $\int\frac{2\,dt}{100+2t}=\ln V$, so $\mu=V$.
. **Integralkan.** $(Vy)'=40V$, dan $y=0$ saat $V=100$. Jadi $Vy=10\left(V^2-100^2\right)$. Periksa: turunannya $10\cdot2V\cdot V'=40V$. ¦ **Integrate.** $(Vy)'=40V$, and $y=0$ when $V=100$. So $Vy=10\left(V^2-100^2\right)$. Check: its derivative is $10\cdot2V\cdot V'=40V$.
. **Saat penuh.** Di $V=200$ didapat $y=\frac{10\cdot30000}{200}=1500$ g, yaitu 7.5 g/L. ¦ **When it is full.** At $V=200$ this gives $y=\frac{10\cdot30000}{200}=1500$ g, which is 7.5 g/L.
}
# Bentuk penyelesaiannya ¦ The shape of the solution
. Rumus tadi terdiri dari dua bagian: $\frac1\mu\int\mu q\,dt$, yang bergantung pada masukan, dan $\frac C\mu$, yang tidak. Pembagian itu berlaku untuk semua persamaan linear, juga yang berorde lebih tinggi. ¦ That formula has two parts: $\frac1\mu\int\mu q\,dt$, which depends on the input, and $\frac C\mu$, which does not. This division holds for all linear equations, also those of higher order.
{! Kalau $y_p$ satu penyelesaian $y'+py=q$, semua penyelesaiannya adalah $y_p+Cy_h$, dengan $y_h=e^{-\int p}$ penyelesaian persamaan homogennya. Penyelesaian untuk $q_1$ ditambah yang untuk $q_2$ adalah penyelesaian untuk $q_1+q_2$ (**superposisi**). ¦ If $y_p$ is one solution of $y'+py=q$, all its solutions are $y_p+Cy_h$, with $y_h=e^{-\int p}$ the solution of the homogeneous equation. A solution for $q_1$ plus one for $q_2$ is a solution for $q_1+q_2$ (**superposition**).
. **Asumsi:** persamaannya linear. Tulis $D[y]=y'+py$. Maka $D[ay+bz]=aD[y]+bD[z]$ untuk semua bilangan $a$ dan $b$. ¦ **Assumption:** the equation is linear. Write $D[y]=y'+py$. Then $D[ay+bz]=aD[y]+bD[z]$ for all numbers $a$ and $b$.
. **Langkah 1: selisih dua penyelesaian.** Kalau $y$ penyelesaian yang lain, $D[y-y_p]=q-q=0$. Jadi $y-y_p$ memenuhi persamaan homogennya, dan menurut rumus tadi dengan $q=0$ ia sama dengan $Ce^{-\int p}$. ¦ **Step 1: the difference of two solutions.** If $y$ is another solution, $D[y-y_p]=q-q=0$. So $y-y_p$ satisfies the homogeneous equation, and by the formula above with $q=0$ it equals $Ce^{-\int p}$.
. **Langkah 2: superposisi.** $D[y_1+y_2]=q_1+q_2$. $\blacksquare$ ¦ **Step 2: superposition.** $D[y_1+y_2]=q_1+q_2$ too. $\blacksquare$
. **Batas berlakunya:** ini hanya untuk persamaan linear. Jumlah dua penyelesaian $y'=y^2$ bukan penyelesaian. ¦ **Where it stops:** this is only for linear equations. The sum of two solutions of $y'=y^2$ is not a solution.
}
. Kalau $p=k>0$ konstan, bagian homogennya $Ce^{-kt}$ mengecil sampai tidak terlihat. ¦ If $p=k>0$ is constant, the homogeneous part $Ce^{-kt}$ shrinks until it can no longer be seen.
: Transien ¦ Transient :: bagian penyelesaian yang bergantung pada syarat awal dan yang hilang sesudah beberapa waktu. ¦ the part of the solution that depends on the initial condition and that disappears after some time.
: Keadaan tunak ¦ Steady state :: bagian yang tinggal. Ia sama untuk setiap titik awal. ¦ the part that stays. It is the same for every starting point.
. Dengan $p=k$ dan syarat awal di $t=0$ rumusnya menjadi ¦ With $p=k$ and an initial condition at $t=0$ the formula becomes
= y(t)=e^{-kt}y(0)+\int_0^te^{-k(t-s)}q(s)\,ds
. Bacalah begini: masukan yang datang di waktu $s$ sudah meluruh selama $t-s$, dan sumbangan dari semua waktu itu dijumlahkan. Bentuk seperti ini disebut **konvolusi**, dan ia muncul di seluruh [jalur sinyal](#/signals/lessons/konvolusi). ¦ Read it like this: the input that arrived at time $s$ has been decaying for a time $t-s$, and the contributions of all those times are added. This form is called a **convolution**, and it appears throughout the [signals track](#/signals/lessons/konvolusi).
{= Suhu di luar berayun menurut $20+8\cos\omega t$ °C dengan periode 24 jam. Suhu $T$ di dalam sebuah rumah mengikuti $T'=-0.25\,(T-T_{\text{luar}})$, dengan $t$ dalam jam. Berapa besar ayunan di dalam, dan berapa jam ia terlambat? ¦ The temperature outside swings as $20+8\cos\omega t$ °C with a period of 24 hours. The temperature $T$ inside a house follows $T'=-0.25\,(T-T_{\text{out}})$, with $t$ in hours. How large is the swing inside, and by how many hours is it late?
. **Pisahkan masukannya.** Menurut superposisi bagian yang konstan dan yang berayun boleh dihitung sendiri-sendiri. Yang konstan memberi 20 °C. ¦ **Split the input.** By superposition the constant part and the swinging part may be computed separately. The constant part gives 20 °C.
. **Bagian yang berayun.** Untuk $y'+ky=k\cos\omega t$ coba $y=A\cos\omega t+B\sin\omega t$. Menyamakan suku kosinus dan suku sinus memberi $B\omega+kA=k$ dan $-A\omega+kB=0$. ¦ **The swinging part.** For $y'+ky=k\cos\omega t$ try $y=A\cos\omega t+B\sin\omega t$. Equating the cosine terms and the sine terms gives $B\omega+kA=k$ and $-A\omega+kB=0$.
. **Tulis sebagai satu kosinus.** Penyelesaiannya $y=\frac{k}{\sqrt{k^2+\omega^2}}\cos(\omega t-\phi)$, dengan $\tan\phi=\frac\omega k$. ¦ **Write it as one cosine.** The solution is $y=\frac{k}{\sqrt{k^2+\omega^2}}\cos(\omega t-\phi)$, with $\tan\phi=\frac\omega k$.
. **Masukkan angkanya.** $\omega=\frac{2\pi}{24}=0.2618$ dan $k=0.25$. Faktornya 0.691, jadi ayunannya $8\cdot0.691=5.52$ °C. Terlambatnya $\frac\phi\omega=\frac{0.8085}{0.2618}=3.09$ jam. ¦ **Insert the numbers.** $\omega=\frac{2\pi}{24}=0.2618$ and $k=0.25$. The factor is 0.691, so the swing is $8\cdot0.691=5.52$ °C. The delay is $\frac\phi\omega=\frac{0.8085}{0.2618}=3.09$ hours.
}
& pd-tunak $y'+y=\cos\omega t$ dari tiga titik awal. Setelah beberapa satuan waktu ketiganya tidak bisa dibedakan. Penggeser: $\omega$. ¦ $y'+y=\cos\omega t$ from three starting points. After a few units of time they cannot be told apart. Slider: $\omega$.
# Ringkasan ¦ Summary
| Lambang ¦ Symbol | Artinya ¦ Meaning |
| $y'+p(t)y=q(t)$ | Persamaan linear berorde satu dengan masukan $q$ ¦ First-order linear equation with input $q$ |
| $\mu=e^{\int p\,dt}$ | Faktor integrasi ¦ Integrating factor |
| $(\mu y)'=\mu q$ | Persamaannya sesudah dikalikan $\mu$ ¦ The equation after multiplying by $\mu$ |
| $y_p+Cy_h$ | Penyelesaian khusus ditambah homogen ¦ Particular plus homogeneous solution |
| $Ce^{-kt}$ | Transien ¦ Transient |
| $\frac k{\sqrt{k^2+\omega^2}}$, $\tan\phi=\frac\omega k$ | Faktor dan keterlambatan untuk masukan $k\cos\omega t$ ¦ Factor and delay for the input $k\cos\omega t$ |
# Tantangan ¦ Challenges
{ **Persamaan Bernoulli.** Persamaan $y'+p(t)y=q(t)y^n$ dengan $n\ne1$ tidak linear. Ubahlah menjadi persamaan linear dengan mengganti variabelnya, lalu selesaikan $y'+y=y^3$ dengan $y(0)=\frac12$. ¦ **Bernoulli’s equation.** The equation $y'+p(t)y=q(t)y^n$ with $n\ne1$ is not linear. Turn it into a linear equation by changing the variable, then solve $y'+y=y^3$ with $y(0)=\frac12$.
. **Penggantinya.** Ambil $u=y^{1-n}$. Maka $u'=(1-n)y^{-n}y'=(1-n)(q-pu)$, dan ini linear untuk $u$. ¦ **The substitution.** Take $u=y^{1-n}$. Then $u'=(1-n)y^{-n}y'=(1-n)(q-pu)$, and this is linear in $u$.
. **Contohnya.** Di sini $n=3$, $p=q=1$ dan $u=y^{-2}$. Jadi $u'=2u-2$ dengan $u(0)=4$, dan $u=1+3e^{2t}$. Hasilnya $y=\frac1{\sqrt{1+3e^{2t}}}$. ¦ **The example.** Here $n=3$, $p=q=1$ and $u=y^{-2}$. So $u'=2u-2$ with $u(0)=4$, and $u=1+3e^{2t}$. The result is $y=\frac1{\sqrt{1+3e^{2t}}}$.
. **Periksa untuk $t$ besar.** $y\approx\frac{e^{-t}}{\sqrt3}$. Itu masuk akal, karena untuk $y$ yang kecil suku $y^3$ bisa diabaikan. $\blacksquare$ ¦ **Check for large $t$.** $y\approx\frac{e^{-t}}{\sqrt3}$. That makes sense, because for small $y$ the term $y^3$ can be neglected. $\blacksquare$
}
{ **Satu yang terbatas.** Fungsi $f$ kontinu dan terbatas di seluruh garis real. Buktikan bahwa $y'+y=f$ punya tepat satu penyelesaian yang terbatas untuk semua $t$, dari $-\infty$ sampai $\infty$. ¦ **The only bounded one.** The function $f$ is continuous and bounded on the whole real line. Prove that $y'+y=f$ has exactly one solution that is bounded for all $t$, from $-\infty$ to $\infty$.
. **Yang terbatas memang ada.** Ambil $y_p(t)=\int_{-\infty}^te^{-(t-s)}f(s)\,ds$. Integralnya konvergen, dan $|y_p|\le\max|f|$, karena luas di bawah $e^{-(t-s)}$ sama dengan 1. Turunannya $f(t)-y_p$, jadi ia sebuah penyelesaian. ¦ **A bounded one exists.** Take $y_p(t)=\int_{-\infty}^te^{-(t-s)}f(s)\,ds$. The integral converges, and $|y_p|\le\max|f|$, because the area under $e^{-(t-s)}$ equals 1. Its derivative is $f(t)-y_p$, so it is a solution.
. **Yang lain tidak terbatas.** Penyelesaian lain adalah $y_p+Ce^{-t}$, dan $e^{-t}$ tidak terbatas untuk $t\to-\infty$. Jadi $C=0$. $\blacksquare$ ¦ **The others are unbounded.** The other solutions are $y_p+Ce^{-t}$, and $e^{-t}$ is unbounded as $t\to-\infty$. So $C=0$. $\blacksquare$
. **Artinya.** Inilah arti "keadaan tunak" untuk masukan apa pun, bukan hanya untuk kosinus. ¦ **What it means.** This is what "steady state" means for any input, not only for cosines.
}
{ **Bajak salju.** Salju mulai turun sebelum tengah hari dan terus turun dengan laju yang tetap. Sebuah bajak salju berangkat jam 12.00. Kecepatannya berbanding terbalik dengan tebal salju di tempatnya. Selama jam pertama ia menempuh 2 km, dan selama jam kedua 1 km. Jam berapa salju mulai turun? ¦ **The snowplough.** Snow began to fall before noon and kept falling at a steady rate. A snowplough sets out at 12:00. Its speed is inversely proportional to the depth of the snow where it is. During the first hour it covers 2 km, and during the second 1 km. At what time did the snow begin?
. **Susun persamaannya.** Misalkan salju mulai $a$ jam sebelum 12.00. Pada $t$ jam sesudah 12.00 tebalnya sebanding dengan $t+a$. Jadi $x'=\frac k{t+a}$, dan $x=k\ln\frac{t+a}a$. ¦ **Set up the equation.** Let the snow begin $a$ hours before 12:00. At $t$ hours after 12:00 its depth is proportional to $t+a$. So $x'=\frac k{t+a}$, and $x=k\ln\frac{t+a}a$.
. **Pakai kedua jarak itu.** Jam pertama dua kali jam kedua: $\ln\frac{1+a}a=2\ln\frac{2+a}{1+a}$. Jadi $(1+a)^3=a(2+a)^2$, dan sesudah disederhanakan $a^2+a-1=0$. ¦ **Use the two distances.** The first hour is twice the second: $\ln\frac{1+a}a=2\ln\frac{2+a}{1+a}$. So $(1+a)^3=a(2+a)^2$, which simplifies to $a^2+a-1=0$.
. **Jawabannya.** $a=\frac{\sqrt5-1}2=0.618$ jam, yaitu 37 menit. Salju mulai turun jam 11.23. $\blacksquare$ ¦ **The answer.** $a=\frac{\sqrt5-1}2=0.618$ hours, which is 37 minutes. The snow began at 11:23. $\blacksquare$
}
? Apa faktor integrasi untuk $y'+\frac3ty=t^2$, dengan $t>0$? ¦ What is the integrating factor for $y'+\frac3ty=t^2$, with $t>0$?
+ $t^3$
- $3\ln t$
- $e^{3t}$
- $t^{-3}$
^ $\mu=e^{\int3\,dt/t}=e^{3\ln t}=t^3$.
? $y'+2y=6$ dan $y(0)=0$. Ke nilai berapa $y$ menuju untuk $t\to\infty$? ¦ $y'+2y=6$ and $y(0)=0$. To which value does $y$ tend as $t\to\infty$?
+ 3
- 6
- 12
- 0
^ Di keadaan tunak $y'=0$, jadi $2y=6$. ¦ In the steady state $y'=0$, so $2y=6$.
? Apa penyelesaian $y'+y=e^{-t}$ dengan $y(0)=0$? ¦ What is the solution of $y'+y=e^{-t}$ with $y(0)=0$?
+ $te^{-t}$
- $e^{-t}$
- $1-e^{-t}$
- $\frac12e^{-t}$
^ Dengan $\mu=e^t$ persamaannya menjadi $(e^ty)'=1$, jadi $e^ty=t$. ¦ With $\mu=e^t$ the equation becomes $(e^ty)'=1$, so $e^ty=t$.
? $y'+ky=k\cos\omega t$ dengan $\omega$ jauh lebih besar dari $k$. Seperti apa keluaran $y$ di keadaan tunak? ¦ $y'+ky=k\cos\omega t$ with $\omega$ much larger than $k$. What is the output $y$ like in the steady state?
+ Kecil dan terlambat hampir $90°$ ¦ Small and late by nearly $90°$
- Hampir sama dengan masukannya ¦ Nearly the same as the input
- Kecil dan terlambat hampir $180°$ ¦ Small and late by nearly $180°$
- Besar dan sefase dengan masukannya ¦ Large and in phase with the input
^ $\frac k{\sqrt{k^2+\omega^2}}\to0$, dan $\tan\phi=\frac\omega k\to\infty$. ¦ $\frac k{\sqrt{k^2+\omega^2}}\to0$, and $\tan\phi=\frac\omega k\to\infty$.
? $y_1$ dan $y_2$ adalah penyelesaian $y'+py=q$. Mana yang pasti juga sebuah penyelesaian? ¦ $y_1$ and $y_2$ are solutions of $y'+py=q$. Which one is certainly a solution too?
+ $2y_1-y_2$
- $y_1+y_2$
- $y_1-y_2$
- $2y_1$
^ $D[2y_1-y_2]=2q-q=q$. Yang lain memberi $2q$ atau 0. ¦ $D[2y_1-y_2]=2q-q=q$. The others give $2q$ or 0.
? Kopi dengan suhu 90 °C di ruangan 20 °C menjadi 55 °C sesudah 10 menit. Berapa suhunya sesudah 20 menit? ¦ Coffee at 90 °C in a room at 20 °C is at 55 °C after 10 minutes. What is its temperature after 20 minutes?
+ 37.5 °C
- 20 °C
- 40 °C
- 27.5 °C
^ Selisihnya dengan ruangan menjadi setengahnya setiap 10 menit: $70\to35\to17.5$. ¦ Its difference from the room halves every 10 minutes: $70\to35\to17.5$.
`),
lesson('pd-fasor', 'pd-satu', 'Eksponensial kompleks ¦ Complex exponentials', 'Bab ini menjelaskan mengapa eksponensial kompleks sama dengan kosinus dan sinus, dan bagaimana ia mengubah persamaan diferensial dengan masukan sinus menjadi satu pembagian. ¦ This chapter explains why the complex exponential equals a cosine and a sine, and how it turns a differential equation with a sinusoidal input into one division.', String.raw`
. Di [bab sebelum ini](#/math/lessons/pd-linear) kita mencari jawaban untuk masukan $\cos\omega t$ dengan mencoba kosinus dan sinus sekaligus, lalu memecahkan dua persamaan. Itu bekerja, tetapi untuk rangkaian yang lebih besar ia cepat menjadi panjang. Penyebabnya adalah bahwa turunan sebuah kosinus bukan kosinus lagi. ¦ In the [chapter before this one](#/math/lessons/pd-linear) we found the answer to an input $\cos\omega t$ by trying a cosine and a sine together and solving two equations. That works, but for larger circuits it soon becomes long. The cause is that the derivative of a cosine is not a cosine again.
. Fungsi $e^{rt}$ lebih mudah: turunannya $re^{rt}$, jadi turunan hanya **mengalikannya** dengan $r$. Kita akan melihat bahwa kosinus bisa ditulis dengan fungsi seperti itu, asalkan $r$ boleh sebuah bilangan kompleks. Itulah sebabnya [fasor](#/circuits/lessons/fasor) di teori rangkaian bekerja. ¦ The function $e^{rt}$ is easier: its derivative is $re^{rt}$, so differentiation only **multiplies** it by $r$. We shall see that a cosine can be written with such functions, provided $r$ may be a complex number. That is why [phasors](#/circuits/lessons/fasor) in circuit theory work.
: Bilangan kompleks ¦ Complex number :: $z=x+iy$ dengan $i^2=-1$. $x=\operatorname{Re}z$ adalah bagian realnya, $y=\operatorname{Im}z$ bagian imajinernya, dan kita menggambarnya sebagai titik $(x,y)$ di bidang. ¦ $z=x+iy$ with $i^2=-1$. $x=\operatorname{Re}z$ is its real part, $y=\operatorname{Im}z$ its imaginary part, and we draw it as the point $(x,y)$ in the plane.
: Besar dan sudut ¦ Modulus and argument :: $|z|=\sqrt{x^2+y^2}$ adalah jarak titik itu dari 0, dan $\arg z$ adalah sudutnya terhadap sumbu real. ¦ $|z|=\sqrt{x^2+y^2}$ is the distance of that point from 0, and $\arg z$ is its angle from the real axis.
# Rumus Euler ¦ Euler’s formula
. Apa arti "$e$ pangkat bilangan imajiner"? Mengalikan $e$ dengan dirinya sendiri $i$ kali tidak ada artinya. Tetapi kita bisa memakai sifat yang mendefinisikan eksponensial: $e^{rt}$ adalah penyelesaian $z'=rz$ dengan $z(0)=1$. Definisi itu tetap masuk akal untuk $r=i$. ¦ What does "$e$ to an imaginary power" mean? Multiplying $e$ by itself $i$ times makes no sense. But we can use the property that defines the exponential: $e^{rt}$ is the solution of $z'=rz$ with $z(0)=1$. That definition still makes sense for $r=i$.
{! $e^{it}=\cos t+i\sin t$, dengan $e^{it}$ didefinisikan sebagai penyelesaian $z'=iz$ dengan $z(0)=1$. ¦ $e^{it}=\cos t+i\sin t$, where $e^{it}$ is defined as the solution of $z'=iz$ with $z(0)=1$.
. **Asumsi:** [teorema Picard](#/math/lessons/pd-arah). Ia berlaku juga untuk $z=x+iy$, karena $z'=iz$ hanyalah sepasang persamaan real, $x'=-y$ dan $y'=x$, dengan konstanta Lipschitz 1. ¦ **Assumption:** [Picard’s theorem](#/math/lessons/pd-arah). It also holds for $z=x+iy$, because $z'=iz$ is just a pair of real equations, $x'=-y$ and $y'=x$, with Lipschitz constant 1.
. **Langkah 1: periksa calonnya.** Ambil $w=\cos t+i\sin t$. Maka $w'=-\sin t+i\cos t=i(\cos t+i\sin t)=iw$, dan $w(0)=1$. ¦ **Step 1: check the candidate.** Take $w=\cos t+i\sin t$. Then $w'=-\sin t+i\cos t=i(\cos t+i\sin t)=iw$, and $w(0)=1$.
. **Langkah 2: tidak ada yang lain.** Penyelesaiannya hanya satu, jadi $w=e^{it}$. $\blacksquare$ ¦ **Step 2: there is no other.** There is only one solution, so $w=e^{it}$. $\blacksquare$
. **Artinya.** Mengalikan dengan $i$ memutar sebuah titik $90°$. Jadi $z'=iz$ mengatakan bahwa kecepatannya selalu tegak lurus pada posisinya dan sama besarnya. Itu gerak melingkar dengan jari-jari 1 dan laju 1. ¦ **What it means.** Multiplying by $i$ turns a point through $90°$. So $z'=iz$ says that the velocity is always perpendicular to the position and equally large. That is circular motion with radius 1 at speed 1.
. **Batas berlakunya:** dengan cara yang sama $e^{(a+ib)t}=e^{at}(\cos bt+i\sin bt)$ untuk $a$ dan $b$ real yang **konstan**. Untuk koefisien yang berubah eksponennya menjadi sebuah integral, seperti di faktor integrasi. ¦ **Where it stops:** in the same way $e^{(a+ib)t}=e^{at}(\cos bt+i\sin bt)$ for **constant** real $a$ and $b$. For changing coefficients the exponent becomes an integral, as in the integrating factor.
}
. Menjumlahkan dan mengurangkan $e^{it}$ dan $e^{-it}=\cos t-i\sin t$ memberi dua rumus yang terus dipakai: ¦ Adding and subtracting $e^{it}$ and $e^{-it}=\cos t-i\sin t$ gives two formulas that are used all the time:
= \cos t=\frac{e^{it}+e^{-it}}2,\qquad\sin t=\frac{e^{it}-e^{-it}}{2i}
# Jumlah sinus jadi satu sinus ¦ A sum of sinusoids is one sinusoid
: Sinusoid ¦ Sinusoid :: fungsi $A\cos(\omega t-\phi)$, dengan **amplitudo** $A$, **frekuensi sudut** $\omega$ (radian per satuan waktu) dan **fase** $\phi$. ¦ a function $A\cos(\omega t-\phi)$, with **amplitude** $A$, **angular frequency** $\omega$ (radians per unit of time) and **phase** $\phi$.
{! Jumlah sinusoid dengan frekuensi yang sama, $\sum_kA_k\cos(\omega t-\phi_k)$, adalah satu sinusoid $A\cos(\omega t-\phi)$, dengan $Ae^{-i\phi}=\sum_kA_ke^{-i\phi_k}$. ¦ A sum of sinusoids of the same frequency, $\sum_kA_k\cos(\omega t-\phi_k)$, is one sinusoid $A\cos(\omega t-\phi)$, with $Ae^{-i\phi}=\sum_kA_ke^{-i\phi_k}$.
. **Asumsi:** frekuensinya persis sama, dan semua $A_k$ dan $\phi_k$ konstan. ¦ **Assumption:** the frequencies are exactly equal, and all $A_k$ and $\phi_k$ are constant.
. **Langkah 1: tulis setiap suku sebagai bagian real.** $A_k\cos(\omega t-\phi_k)=\operatorname{Re}\left(A_ke^{-i\phi_k}e^{i\omega t}\right)$. ¦ **Step 1: write each term as a real part.** $A_k\cos(\omega t-\phi_k)=\operatorname{Re}\left(A_ke^{-i\phi_k}e^{i\omega t}\right)$.
. **Langkah 2: jumlahkan.** Jumlah bagian-bagian real adalah bagian real dari jumlahnya, dan $e^{i\omega t}$ bisa dikeluarkan sebagai faktor. Yang tersisa adalah satu bilangan kompleks, dan kita menyebutnya $Ae^{-i\phi}$. $\blacksquare$ ¦ **Step 2: add.** The sum of the real parts is the real part of the sum, and $e^{i\omega t}$ can be taken out as a factor. What remains is one complex number, and we call it $Ae^{-i\phi}$. $\blacksquare$
. **Kasus yang paling sering.** $a\cos\omega t+b\sin\omega t=\sqrt{a^2+b^2}\cos(\omega t-\phi)$, dengan $\phi$ sudut titik $(a,b)$. ¦ **The most common case.** $a\cos\omega t+b\sin\omega t=\sqrt{a^2+b^2}\cos(\omega t-\phi)$, with $\phi$ the angle of the point $(a,b)$.
. **Batas berlakunya:** dua frekuensi yang berbeda tidak pernah melebur menjadi satu sinusoid. Yang muncul adalah **layangan**: sebuah ayunan yang amplitudonya sendiri naik dan turun. ¦ **Where it stops:** two different frequencies never merge into one sinusoid. What appears is a **beat**: an oscillation whose amplitude itself rises and falls.
}
{= Tulis $3\cos2t+4\sin2t$ sebagai satu kosinus. Kapan ia mencapai maksimumnya untuk pertama kali sesudah $t=0$? ¦ Write $3\cos2t+4\sin2t$ as one cosine. When does it first reach its maximum after $t=0$?
. **Amplitudo dan fasenya.** $\sqrt{9+16}=5$, dan $\phi=\arctan\frac43=0.927$ rad. Jadi fungsinya $5\cos(2t-0.927)$. ¦ **Its amplitude and phase.** $\sqrt{9+16}=5$, and $\phi=\arctan\frac43=0.927$ rad. So the function is $5\cos(2t-0.927)$.
. **Maksimumnya** tercapai saat $2t=0.927$, yaitu di $t=0.464$. ¦ **Its maximum** is reached when $2t=0.927$, that is at $t=0.464$.
}
& pd-jumlah $\cos t+b\sin t$ dan kedua bagiannya. Amplitudonya $\sqrt{1+b^2}$, puncaknya bergeser ke $\arctan b$. ¦ $\cos t+b\sin t$ and its two parts. The amplitude is $\sqrt{1+b^2}$, and the peak moves to $\arctan b$.
# Mengganti kosinus dengan eksponensial ¦ Replacing the cosine by an exponential
. Sekarang kita kembali ke $y'+ky=\cos\omega t$. Selesaikan dulu soal yang lebih mudah, $\tilde y'+k\tilde y=e^{i\omega t}$. Karena $k$ real, mengambil bagian real dari seluruh persamaan memberi soal yang asli untuk $\operatorname{Re}\tilde y$. Jadi $y=\operatorname{Re}\tilde y$. ¦ Now we return to $y'+ky=\cos\omega t$. First solve an easier problem, $\tilde y'+k\tilde y=e^{i\omega t}$. Because $k$ is real, taking the real part of the whole equation gives the original problem for $\operatorname{Re}\tilde y$. So $y=\operatorname{Re}\tilde y$.
. Coba $\tilde y=Ge^{i\omega t}$ dengan $G$ sebuah bilangan kompleks. Turunannya $i\omega Ge^{i\omega t}$, dan $e^{i\omega t}$ bisa dicoret: ¦ Try $\tilde y=Ge^{i\omega t}$ with $G$ a complex number. Its derivative is $i\omega Ge^{i\omega t}$, and $e^{i\omega t}$ cancels:
= (i\omega+k)G=1\quad\Rightarrow\quad G=\frac1{k+i\omega}
= |G|=\frac1{\sqrt{k^2+\omega^2}},\qquad\arg G=-\arctan\frac\omega k
. Kalkulusnya hilang, dan yang tersisa satu pembagian. Bilangan $G$ mengandung keduanya: besarnya memberi amplitudo keluaran, dan sudutnya memberi keterlambatannya. ¦ The calculus has gone, and one division is left. The number $G$ contains both things: its modulus gives the amplitude of the output, and its angle gives the delay.
{= Cari keadaan tunak dari $y'+2y=3\cos4t$. ¦ Find the steady state of $y'+2y=3\cos4t$.
. **Satu pembagian.** $G=\frac3{2+4i}$, jadi $|G|=\frac3{\sqrt{20}}=0.671$, dan keluarannya terlambat $\arctan2=63.4°=1.107$ rad. Jadi $y=0.671\cos(4t-1.107)$. ¦ **One division.** $G=\frac3{2+4i}$, so $|G|=\frac3{\sqrt{20}}=0.671$, and the output is late by $\arctan2=63.4°=1.107$ rad. So $y=0.671\cos(4t-1.107)$.
. **Bentuk yang lain.** Mengalikan atas dan bawah dengan $2-4i$ memberi $G=\frac{3(2-4i)}{20}$, jadi $y=\operatorname{Re}\left(Ge^{4it}\right)=0.3\cos4t+0.6\sin4t$. Keduanya sama. Bentuk kedua lebih mudah kalau sebuah syarat awal harus dipenuhi. ¦ **Another form.** Multiplying top and bottom by $2-4i$ gives $G=\frac{3(2-4i)}{20}$, so $y=\operatorname{Re}\left(Ge^{4it}\right)=0.3\cos4t+0.6\sin4t$. The two are equal. The second form is easier when an initial condition has to be met.
}
! Cara ini membutuhkan persamaan yang **linear** dengan koefisien **real**. Umumnya $\operatorname{Re}(z^2)\ne(\operatorname{Re}z)^2$. Karena itu daya $v\cdot i$ tidak boleh dihitung dengan hanya mengalikan dua fasor. ¦ This method needs a **linear** equation with **real** coefficients. In general $\operatorname{Re}(z^2)\ne(\operatorname{Re}z)^2$. That is why power, $v\cdot i$, may not be found by simply multiplying two phasors.
# Ringkasan ¦ Summary
| Lambang ¦ Symbol | Artinya ¦ Meaning |
| $e^{it}=\cos t+i\sin t$ | Rumus Euler ¦ Euler’s formula |
| $\lvert z\rvert$, $\arg z$ | Besar dan sudut bilangan kompleks ¦ Modulus and argument of a complex number |
| $Ae^{-i\phi}$ | Fasor dari $A\cos(\omega t-\phi)$ ¦ Phasor of $A\cos(\omega t-\phi)$ |
| $G=\frac1{k+i\omega}$ | Keluaran $y'+ky=e^{i\omega t}$ dibagi masukannya ¦ Output of $y'+ky=e^{i\omega t}$ divided by its input |
| $a\cos\omega t+b\sin\omega t$ | Sinusoid dengan amplitudo $\sqrt{a^2+b^2}$ ¦ Sinusoid of amplitude $\sqrt{a^2+b^2}$ |
# Tantangan ¦ Challenges
{ **Tiga fase.** Jaringan listrik memakai tiga tegangan yang bergeser sepertiga periode satu sama lain. Buktikan $\cos\omega t+\cos\left(\omega t-\frac{2\pi}3\right)+\cos\left(\omega t+\frac{2\pi}3\right)=0$, dan bahwa jumlah **kuadratnya** konstan. Mengapa kedua hal itu penting? ¦ **Three phases.** The power grid uses three voltages shifted by a third of a period from one another. Prove $\cos\omega t+\cos\left(\omega t-\frac{2\pi}3\right)+\cos\left(\omega t+\frac{2\pi}3\right)=0$, and that the sum of their **squares** is constant. Why do these two facts matter?
. **Jumlahnya.** Fasornya $1+e^{-2\pi i/3}+e^{2\pi i/3}$. Ketiganya berjarak sama di lingkaran satuan, jadi jumlahnya 0. ¦ **The sum.** The phasors are $1+e^{-2\pi i/3}+e^{2\pi i/3}$. The three are equally spaced on the unit circle, so their sum is 0.
. **Jumlah kuadratnya.** Pakai $\cos^2x=\frac12+\frac12\cos2x$. Sudut gandanya bergeser $\mp\frac{4\pi}3$, dan ketiga kosinus itu juga saling meniadakan. Sisanya $\frac32$. ¦ **The sum of the squares.** Use $\cos^2x=\frac12+\frac12\cos2x$. The doubled angles are shifted by $\mp\frac{4\pi}3$, and those three cosines cancel as well. What is left is $\frac32$.
. **Artinya.** Dengan beban yang sama di ketiga fase tidak ada arus yang harus kembali lewat kabel netral, dan daya totalnya tidak berdenyut. Karena itu motor tiga fase berputar tanpa bergetar. $\blacksquare$ ¦ **What it means.** With equal loads on the three phases no current has to return through the neutral wire, and the total power does not pulsate. That is why a three-phase motor turns without shaking. $\blacksquare$
}
{ **Integral tanpa integral parsial.** Hitung $\int e^{at}\cos bt\,dt$ dengan satu pembagian saja, untuk $a$ dan $b$ real yang tidak keduanya nol. ¦ **Integration without parts.** Compute $\int e^{at}\cos bt\,dt$ with only one division, for real $a$ and $b$ that are not both zero.
. **Integralkan eksponensialnya.** ¦ **Integrate the exponential.** This gives
= \int e^{(a+ib)t}\,dt=\frac{e^{(a+ib)t}}{a+ib}=\frac{(a-ib)\,e^{at}(\cos bt+i\sin bt)}{a^2+b^2}
. **Ambil bagian realnya.** Hasilnya $\frac{e^{at}(a\cos bt+b\sin bt)}{a^2+b^2}+C$. ¦ **Take the real part.** The result is $\frac{e^{at}(a\cos bt+b\sin bt)}{a^2+b^2}+C$.
. **Contoh.** Dengan $a=-1$ dan $b=2$ didapat $\int_0^\infty e^{-t}\cos2t\,dt=\frac15$. $\blacksquare$ ¦ **An example.** With $a=-1$ and $b=2$ this gives $\int_0^\infty e^{-t}\cos2t\,dt=\frac15$. $\blacksquare$
}
{ **Deret yang melompat tiga.** Cari bentuk tertutup, yaitu rumus tanpa deret, untuk $y=1+\frac{t^3}{3!}+\frac{t^6}{6!}+\dots$ ¦ **A series that skips by three.** Find a closed form, that is a formula without a series, for $y=1+\frac{t^3}{3!}+\frac{t^6}{6!}+\dots$
. **Cari persamaannya.** Menurunkan tiga kali mengembalikan deret yang sama, jadi $y'''=y$ dengan $y(0)=1$ dan $y'(0)=y''(0)=0$. ¦ **Find its equation.** Differentiating three times returns the same series, so $y'''=y$ with $y(0)=1$ and $y'(0)=y''(0)=0$.
. **Coba $e^{rt}$.** Maka $r^3=1$, jadi $r=1$ atau $r=-\frac12\pm\frac{\sqrt3}2i$. ¦ **Try $e^{rt}$.** Then $r^3=1$, so $r=1$ or $r=-\frac12\pm\frac{\sqrt3}2i$.
. **Rata-rata ketiganya.** Turunan ke-$m$ dari $\frac13\sum_re^{rt}$ di 0 adalah $\frac13\sum_rr^m$. Itu 1 untuk $m=0$, dan 0 untuk $m=1$ dan $m=2$, tepat syarat awalnya. ¦ **The mean of the three.** The $m$-th derivative of $\frac13\sum_re^{rt}$ at 0 is $\frac13\sum_rr^m$. That is 1 for $m=0$, and 0 for $m=1$ and $m=2$, exactly the initial conditions.
. **Hasilnya** $y=\frac13\left(e^t+2e^{-t/2}\cos\frac{\sqrt3t}2\right)$. Periksa: $y(1)=1.16806$, dan $1+\frac16+\frac1{720}=1.16806$ juga. $\blacksquare$ ¦ **The result** is $y=\frac13\left(e^t+2e^{-t/2}\cos\frac{\sqrt3t}2\right)$. Check: $y(1)=1.16806$, and $1+\frac16+\frac1{720}=1.16806$ as well. $\blacksquare$
}
? Berapa amplitudo $5\cos t-12\sin t$? ¦ What is the amplitude of $5\cos t-12\sin t$?
+ 13
- 17
- 7
- 12
^ $\sqrt{25+144}=13$.
? Berapa $e^{i\pi/3}+e^{-i\pi/3}$? ¦ What is $e^{i\pi/3}+e^{-i\pi/3}$?
+ 1
- $\sqrt3$
- 2
- $i\sqrt3$
^ Jumlah itu sama dengan $2\cos60°$. ¦ That sum equals $2\cos60°$.
? Apa keadaan tunak dari $y'+3y=e^{2it}$? ¦ What is the steady state of $y'+3y=e^{2it}$?
+ $\frac{e^{2it}}{3+2i}$
- $\frac{e^{2it}}{3-2i}$
- $\frac{e^{2it}}{5}$
- $(3+2i)e^{2it}$
^ Dengan $y=Ge^{2it}$ didapat $(2i+3)G=1$. ¦ With $y=Ge^{2it}$ we get $(2i+3)G=1$.
? Berapa besar $|e^{(-2+5i)t}|$ di $t=1$? ¦ What is the modulus $|e^{(-2+5i)t}|$ at $t=1$?
+ $e^{-2}$
- $e^3$
- $1$
- $e^{\sqrt{29}}$
^ $|e^{5it}|=1$, jadi hanya bagian real eksponennya yang menentukan besarnya. ¦ $|e^{5it}|=1$, so only the real part of the exponent determines the modulus.
? $\cos10t+\cos12t$ sama dengan fungsi yang mana? ¦ Which function is $\cos10t+\cos12t$ equal to?
+ $2\cos t\cos11t$
- $\cos22t$
- $2\cos11t$
- $2\cos2t\cos11t$
^ Bagian real dari $e^{11it}\left(e^{-it}+e^{it}\right)=2\cos t\,e^{11it}$. Ini sebuah layangan. ¦ The real part of $e^{11it}\left(e^{-it}+e^{it}\right)=2\cos t\,e^{11it}$. This is a beat.
? Berapa $\operatorname{Re}(iz)$ untuk $z=a+ib$? ¦ What is $\operatorname{Re}(iz)$ for $z=a+ib$?
+ $-b$
- $a$
- $b$
- $-a$
^ $i(a+ib)=ia-b$.
`),
lesson('pd-otonom', 'pd-satu', 'Persamaan otonom ¦ Autonomous equations', 'Bab ini menjelaskan persamaan yang hukumnya tidak bergantung pada waktu, dan bagaimana titik setimbang serta kestabilannya bisa dibaca tanpa menyelesaikan apa pun. ¦ This chapter explains equations whose law does not depend on time, and how equilibria and their stability can be read without solving anything.', String.raw`
. Sekolam ikan berkembang biak menurut aturan yang sama hari ini dan tahun depan. Seorang penerjun jatuh menurut hukum yang sama di jam berapa pun. Untuk hal-hal seperti itu perubahannya hanya bergantung pada keadaan sekarang, bukan pada tanggalnya. ¦ A pond of fish breeds by the same rule today and next year. A skydiver falls by the same law at any hour. For such things the change depends only on the present state, not on the date.
: Persamaan otonom ¦ Autonomous equation :: persamaan $y'=f(y)$, yang ruas kanannya tidak memuat waktu $t$. ¦ an equation $y'=f(y)$, whose right side does not contain the time $t$.
. Di [medan arah](#/math/lessons/pd-arah)-nya semua kolom sama, karena kemiringannya hanya bergantung pada $y$. Kalau sebuah penyelesaian digeser dalam waktu, hasilnya sebuah penyelesaian lagi. Jadi seluruh informasinya muat di satu garis. ¦ In its [direction field](#/math/lessons/pd-arah) all columns are the same, because the slope depends only on $y$. If a solution is shifted in time, the result is a solution again. So all the information fits on one line.
# Garis fase ¦ The phase line
: Titik setimbang ¦ Equilibrium :: nilai $a$ dengan $f(a)=0$. Kalau $y=a$ sekarang, $y=a$ selamanya. ¦ a value $a$ with $f(a)=0$. If $y=a$ now, then $y=a$ for ever.
: Garis fase ¦ Phase line :: garis semua nilai $y$, dengan titik-titik setimbangnya ditandai dan sebuah panah di antaranya: ke atas kalau $f>0$ (di sana $y$ naik), ke bawah kalau $f<0$. ¦ the line of all values $y$, with the equilibria marked and an arrow between them: up if $f>0$ (there $y$ rises), down if $f<0$.
: Stabil ¦ Stable :: setimbang disebut stabil kalau penyelesaian yang mulai di dekatnya menuju ke sana, dan tidak stabil kalau mereka menjauh. ¦ an equilibrium is called stable if solutions that start near it tend to it, and unstable if they move away.
{! Penyelesaian $y'=f(y)$ selalu monoton: ia hanya naik, hanya turun, atau konstan. Kalau ia terbatas, ia menuju sebuah titik setimbang. ¦ A solution of $y'=f(y)$ is always monotonic: it only rises, only falls, or is constant. If it is bounded, it tends to an equilibrium.
. **Asumsi:** $f$ kontinu dan memenuhi syarat Lipschitz, dan penyelesaiannya ada untuk semua $t\ge0$. ¦ **Assumption:** $f$ is continuous and satisfies a Lipschitz condition, and the solution exists for all $t\ge0$.
. **Langkah 1: tandanya tetap.** Kalau di suatu waktu $f(y(t_0))=0$, penyelesaian yang konstan melewati titik yang sama. Menurut keunikan $y$ lalu selalu konstan. Kalau tidak, $f(y(t))$ tidak pernah nol, jadi tandanya tidak berubah, dan $y$ monoton. ¦ **Step 1: the sign is fixed.** If $f(y(t_0))=0$ at some time, the constant solution passes through the same point. By uniqueness $y$ is then always constant. If not, $f(y(t))$ is never zero, so its sign does not change, and $y$ is monotonic.
. **Langkah 2: limitnya.** Fungsi monoton yang terbatas punya limit $a$, jadi $y'=f(y)\to f(a)$. Kalau $f(a)\ne0$, $y$ akan terus berubah dengan laju kira-kira $f(a)$, dan ia tidak terbatas. Jadi $f(a)=0$. $\blacksquare$ ¦ **Step 2: the limit.** A bounded monotonic function has a limit $a$, so $y'=f(y)\to f(a)$. If $f(a)\ne0$, $y$ would keep changing at a rate of about $f(a)$, and would not be bounded. So $f(a)=0$. $\blacksquare$
. **Artinya.** Sistem otonom berorde satu **tidak pernah berosilasi**. ¦ **What it means.** A first-order autonomous system **never oscillates**.
. **Batas berlakunya:** dengan dua variabel keadaan, atau dengan sebuah tundaan waktu, osilasi mungkin. Sebuah pendulum misalnya membutuhkan posisi dan kecepatan. ¦ **Where it stops:** with two state variables, or with a time delay, oscillation is possible. A pendulum, for example, needs a position and a velocity.
}
. Untuk memutuskan apakah sebuah setimbang stabil kita bisa melihat panah di kedua sisinya. Turunan $f'(a)$, yaitu $\frac{df}{dy}$ di $y=a$, memberi jawabannya langsung, dan juga lajunya. ¦ To decide whether an equilibrium is stable we can look at the arrows on its two sides. The derivative $f'(a)$, which is $\frac{df}{dy}$ at $y=a$, gives the answer directly, and the rate as well.
{! (Kestabilan lewat turunan) Kalau $f(a)=0$ dan $f'(a)=-k<0$, penyelesaian yang mulai cukup dekat menuju $a$, kira-kira seperti $e^{-kt}$. Kalau $f'(a)>0$, penyelesaian di dekat $a$ menjauh. ¦ (Stability from the derivative) If $f(a)=0$ and $f'(a)=-k<0$, solutions starting close enough tend to $a$, roughly like $e^{-kt}$. If $f'(a)>0$, solutions near $a$ move away.
. **Asumsi:** $f$ punya turunan yang kontinu di sekitar $a$. ¦ **Assumption:** $f$ has a continuous derivative near $a$.
. **Langkah 1: ganti $f$ dengan garis singgungnya.** Sebut $u=y-a$. Ambil $\epsilon<k$. Karena $f$ di dekat $a$ hampir lurus, ada $\delta$ sehingga $f(a+u)$ terletak di antara $-(k-\epsilon)u$ dan $-(k+\epsilon)u$ selama $|u|<\delta$. ¦ **Step 1: replace $f$ by its tangent.** Call $u=y-a$. Take $\epsilon<k$. As $f$ is almost straight near $a$, there is a $\delta$ such that $f(a+u)$ lies between $-(k-\epsilon)u$ and $-(k+\epsilon)u$ while $|u|<\delta$.
. **Langkah 2: jaraknya mengecil.** Maka $(u^2)'=2uu'\le-2(k-\epsilon)u^2$, jadi $|u|\le|u(0)|e^{-(k-\epsilon)t}$. Itu juga menjamin bahwa $|u|<\delta$ tetap berlaku. ¦ **Step 2: the distance shrinks.** Then $(u^2)'=2uu'\le-2(k-\epsilon)u^2$, so $|u|\le|u(0)|e^{-(k-\epsilon)t}$. This also guarantees that $|u|<\delta$ remains true.
. **Langkah 3: tanda yang lain.** Untuk $f'(a)>0$ semua pertidaksamaan itu terbalik, dan jaraknya membesar. $\blacksquare$ ¦ **Step 3: the other sign.** For $f'(a)>0$ all these inequalities are reversed, and the distance grows. $\blacksquare$
. **Batas berlakunya:** kalau $f'(a)=0$, suku berikutnya yang memutuskan. $y'=-y^3$ stabil tetapi lambat (kira-kira seperti $\frac1{\sqrt{2t}}$), $y'=y^3$ tidak stabil, dan $y'=y^2$ stabil hanya dari satu sisi. ¦ **Where it stops:** if $f'(a)=0$, the next term decides. $y'=-y^3$ is stable but slow (roughly like $\frac1{\sqrt{2t}}$), $y'=y^3$ is unstable, and $y'=y^2$ is stable from one side only.
}
# Logistik dan panen ¦ Logistic growth and harvesting
. Selama makanannya cukup, sebuah populasi tumbuh sebanding dengan besarnya sendiri. Tetapi kalau tempatnya penuh, pertumbuhan itu berhenti. Persamaan paling sederhana dengan kedua sifat itu adalah **persamaan logistik**: ¦ While there is enough food, a population grows in proportion to its own size. But when its place is full, that growth stops. The simplest equation with both properties is the **logistic equation**:
= y'=ry\left(1-\frac yK\right)
. Di sini $r$ adalah laju pertumbuhan saat populasinya kecil, dan $K$ adalah **daya dukung**, jumlah terbesar yang bisa hidup di sana terus-menerus. ¦ Here $r$ is the growth rate while the population is small, and $K$ is the **carrying capacity**, the largest number that can live there permanently.
{= Sebuah kolam punya $r=0.5$ per tahun dan $K=1000$ ikan, dan mulai dengan 100 ikan. Kapan jumlahnya 500? ¦ A pond has $r=0.5$ per year and $K=1000$ fish, and starts with 100 fish. When are there 500?
. **Titik setimbangnya.** $f=0$ di $y=0$ dan di $y=K$. Di 0 turunannya $f'=r>0$, jadi tidak stabil. Di $K$ turunannya $f'=-r$, jadi stabil. ¦ **Its equilibria.** $f=0$ at $y=0$ and at $y=K$. At 0 the derivative is $f'=r>0$, so it is unstable. At $K$ the derivative is $f'=-r$, so it is stable.
. **Selesaikan.** [Pisahkan variabelnya](#/math/lessons/ka-terpisah). Dengan $\frac{K}{y(K-y)}=\frac1y+\frac1{K-y}$ didapat $\left(\ln\frac y{K-y}\right)'=r$. ¦ **Solve.** [Separate the variables](#/math/lessons/ka-terpisah). With $\frac{K}{y(K-y)}=\frac1y+\frac1{K-y}$ this gives $\left(\ln\frac y{K-y}\right)'=r$.
. **Masukkan.** $\frac y{K-y}$ harus naik dari $\frac{100}{900}=\frac19$ ke 1. Jadi $t=\frac{\ln9}{0.5}=4.39$ tahun. ¦ **Substitute.** $\frac y{K-y}$ must rise from $\frac{100}{900}=\frac19$ to 1. So $t=\frac{\ln9}{0.5}=4.39$ years.
}
{= Sekarang $h$ ikan ditangkap setiap tahun: $y'=ry\left(1-\frac yK\right)-h$, dengan $r$ dan $K$ yang sama. Apa yang terjadi dengan $h=80$, dan berapa $h$ terbesar yang aman? ¦ Now $h$ fish are caught every year: $y'=ry\left(1-\frac yK\right)-h$, with the same $r$ and $K$. What happens with $h=80$, and what is the largest safe $h$?
. **Setimbang untuk $h=80$.** $y^2-1000y+160000=0$ memberi $y=200$ (tidak stabil) dan $y=800$ (stabil). Kalau jumlahnya pernah di bawah 200, ikannya habis. ¦ **Equilibria for $h=80$.** $y^2-1000y+160000=0$ gives $y=200$ (unstable) and $y=800$ (stable). If the number ever falls below 200, the fish die out.
. **Batasnya.** Puncak parabola $ry\left(1-\frac yK\right)$ ada di $y=\frac K2$ dan setinggi $\frac{rK}4=125$. Kalau $h$ lebih besar, tidak ada setimbang yang tersisa. ¦ **The limit.** The top of the parabola $ry\left(1-\frac yK\right)$ is at $y=\frac K2$ and has the height $\frac{rK}4=125$. If $h$ is larger, no equilibrium is left.
. **Artinya.** Dari 124 ke 126 ikan per tahun mengubah "stabil di sekitar 500" menjadi "habis". Perubahan mendadak dari jumlah atau jenis setimbang seperti ini disebut **bifurkasi**. ¦ **What it means.** Going from 124 to 126 fish a year turns "stable near 500" into "extinct". Such a sudden change in the number or kind of the equilibria is called a **bifurcation**.
}
& pd-panen Populasi terhadap waktu dari beberapa titik awal, dalam satuan $K$, dengan $r=1$. Naikkan $h$ melewati 0.25 dan lihat semuanya jatuh. ¦ The population against time from several starting points, in units of $K$, with $r=1$. Raise $h$ past 0.25 and watch them all fall.
. Hal yang sama terjadi di elektronika. Sebuah latch, rangkaian yang menyimpan satu bit, punya dua setimbang yang stabil (0 dan 1) dan satu yang tidak stabil di antaranya. Kalau ia mulai sangat dekat dengan yang di tengah, lama sekali sebelum ia memutuskan. Itu disebut [metastabilitas](#/electronics/lessons/ic-meta). ¦ The same happens in electronics. A latch, a circuit that stores one bit, has two stable equilibria (0 and 1) and an unstable one between them. If it starts very close to the middle one, it takes very long to decide. That is called [metastability](#/electronics/lessons/ic-meta).
# Ringkasan ¦ Summary
| Hal ¦ Item | Artinya ¦ Meaning |
| $y'=f(y)$ | Persamaan otonom ¦ Autonomous equation |
| $f(a)=0$ | $a$ sebuah titik setimbang ¦ $a$ is an equilibrium |
| $f'(a)<0$ | Stabil, mendekat seperti $e^{f'(a)t}$ ¦ Stable, approached like $e^{f'(a)t}$ |
| $f'(a)>0$ | Tidak stabil ¦ Unstable |
| $ry\left(1-\frac yK\right)$ | Pertumbuhan logistik dengan daya dukung $K$ ¦ Logistic growth with carrying capacity $K$ |
| $\frac{rK}4$ | Panen tetap terbesar ¦ Largest constant harvest |
# Tantangan ¦ Challenges
{ **Leher botol.** Persamaan $y'=y^2+\epsilon$ dengan $\epsilon>0$ yang kecil tidak punya titik setimbang, tetapi di dekat $y=0$ ia berjalan sangat lambat. Berapa lama ia membutuhkan dari $-\infty$ ke $\infty$? ¦ **The bottleneck.** The equation $y'=y^2+\epsilon$ with small $\epsilon>0$ has no equilibrium, but near $y=0$ it moves very slowly. How long does it take from $-\infty$ to $\infty$?
. **Hitung waktunya.** Karena $dt=\frac{dy}{y^2+\epsilon}$, waktunya $T=\int_{-\infty}^\infty\frac{dy}{y^2+\epsilon}=\frac\pi{\sqrt\epsilon}$. ¦ **Compute the time.** As $dt=\frac{dy}{y^2+\epsilon}$, the time is $T=\int_{-\infty}^\infty\frac{dy}{y^2+\epsilon}=\frac\pi{\sqrt\epsilon}$.
. **Artinya.** Seratus kali lebih dekat ke bifurkasinya berarti sepuluh kali lebih lama. Sistem yang melambat tanpa sebab yang terlihat bisa jadi hampir terguling. $\blacksquare$ ¦ **What it means.** A hundred times closer to the bifurcation means ten times longer. A system that slows down without a visible cause may be about to tip over. $\blacksquare$
}
{ **Panen yang mengikuti populasi.** Ganti jumlah tetap $h$ dengan $Ey$: usaha menangkapnya yang tetap, bukan hasilnya. $E$ adalah bagian populasi yang ditangkap per tahun. Berapa hasil terbesar yang bisa dipertahankan, dan mengapa cara ini lebih aman? ¦ **A harvest that follows the population.** Replace the constant number $h$ by $Ey$: now the fishing effort is constant, not the catch. $E$ is the part of the population caught per year. What is the largest yield that can be sustained, and why is this way safer?
. **Setimbangnya.** $y'=y\left(r-E-\frac{ry}K\right)$ punya setimbang $y^*=K\left(1-\frac Er\right)$. Di sana $f'=-(r-E)$, jadi ia stabil selama $E<r$. ¦ **The equilibrium.** $y'=y\left(r-E-\frac{ry}K\right)$ has the equilibrium $y^*=K\left(1-\frac Er\right)$. There $f'=-(r-E)$, so it is stable while $E<r$.
. **Hasil terbesarnya.** $Ey^*$ maksimum di $E=\frac r2$, dengan nilai $\frac{rK}4$. Itu sama dengan panen tetap yang terbesar. ¦ **The largest yield.** $Ey^*$ is greatest at $E=\frac r2$, where it equals $\frac{rK}4$. That is the same as the largest constant harvest.
. **Mengapa lebih aman.** Sekarang $y^*=\frac K2$ stabil, dan $y=0$ yang tidak stabil. Kesalahan kecil di $E$ hanya menurunkan hasilnya sedikit, dan ikannya tidak punah. $\blacksquare$ ¦ **Why it is safer.** Now $y^*=\frac K2$ is stable, and $y=0$ is the unstable one. A small mistake in $E$ only lowers the yield a little, and the fish do not die out. $\blacksquare$
}
{ **Penerjun.** Kecepatan jatuh seorang penerjun memenuhi $v'=g-kv^2$, dengan $v(0)=0$, $g=9.8$ m/s² dan kecepatan akhir $v_t=50$ m/s, yaitu kecepatan setimbangnya. Hitung kecepatannya dan jarak jatuhnya sesudah 5 detik. ¦ **A skydiver.** The falling speed of a skydiver satisfies $v'=g-kv^2$, with $v(0)=0$, $g=9.8$ m/s² and a terminal speed of $v_t=50$ m/s, which is the equilibrium speed. Find the speed and the distance fallen after 5 seconds.
. **Konstantanya.** Di setimbang $g=kv_t^2$, jadi $k=\frac g{v_t^2}$. ¦ **The constant.** At equilibrium $g=kv_t^2$, so $k=\frac g{v_t^2}$.
. **Kecepatannya.** $v=v_t\tanh\frac{gt}{v_t}$, dengan $\tanh x=\frac{e^x-e^{-x}}{e^x+e^{-x}}$, yang turunannya $1-\tanh^2x$. Periksa: $v'=g\left(1-\tanh^2\frac{gt}{v_t}\right)=g-kv^2$. Jadi $v(5)=50\tanh0.98=37.7$ m/s. ¦ **The speed.** $v=v_t\tanh\frac{gt}{v_t}$, with $\tanh x=\frac{e^x-e^{-x}}{e^x+e^{-x}}$, whose derivative is $1-\tanh^2x$. Check: $v'=g\left(1-\tanh^2\frac{gt}{v_t}\right)=g-kv^2$. So $v(5)=50\tanh0.98=37.7$ m/s.
. **Jaraknya.** Integral $\tanh$ adalah $\ln\cosh$, dengan $\cosh x=\frac{e^x+e^{-x}}2$. Jadi $x=\frac{v_t^2}g\ln\cosh\frac{gt}{v_t}=255.1\ln\cosh0.98=106.8$ m. Tanpa udara jaraknya $\frac12gt^2=122.5$ m. $\blacksquare$ ¦ **The distance.** The integral of $\tanh$ is $\ln\cosh$, with $\cosh x=\frac{e^x+e^{-x}}2$. So $x=\frac{v_t^2}g\ln\cosh\frac{gt}{v_t}=255.1\ln\cosh0.98=106.8$ m. Without air it would be $\frac12gt^2=122.5$ m. $\blacksquare$
}
? Titik setimbang mana dari $y'=y(y-1)(y-3)$ yang stabil? ¦ Which equilibrium of $y'=y(y-1)(y-3)$ is stable?
+ $y=1$
- $y=0$
- $y=3$
- $y=0$ dan $y=3$ ¦ $y=0$ and $y=3$
^ $f'(1)=1\cdot(1-3)=-2<0$. Di 0 dan di 3 turunannya positif. ¦ $f'(1)=1\cdot(1-3)=-2<0$. At 0 and at 3 the derivative is positive.
? Bisakah sebuah penyelesaian $y'=f(y)$ berayun bolak-balik? ¦ Can a solution of $y'=f(y)$ swing back and forth?
+ Tidak pernah ¦ Never
- Ya, kalau $f$ berganti tanda ¦ Yes, if $f$ changes sign
- Ya, kalau $f$ tidak linear ¦ Yes, if $f$ is not linear
- Ya, di dekat setimbang yang stabil ¦ Yes, near a stable equilibrium
^ Penyelesaiannya selalu monoton. ¦ Its solutions are always monotonic.
? Untuk pertumbuhan logistik dengan $K=1000$, di $y$ berapa pertumbuhannya paling cepat? ¦ For logistic growth with $K=1000$, at which $y$ is the growth fastest?
+ 500
- 1000
- 100
- 250
^ Itu puncak parabola $y\left(1-\frac yK\right)$, di $\frac K2$. ¦ That is the top of the parabola $y\left(1-\frac yK\right)$, at $\frac K2$.
? $y'=1-y^2$ dan $y(0)=0$. Berapa $y(1)$? ¦ $y'=1-y^2$ and $y(0)=0$. What is $y(1)$?
+ $\tanh1$
- $\tan1$
- $1-e^{-1}$
- $1$
^ Turunan $\tanh t$ adalah $1-\tanh^2t$, dan $\tanh0=0$. ¦ The derivative of $\tanh t$ is $1-\tanh^2t$, and $\tanh0=0$.
? Apa yang benar tentang $y=0$ untuk $y'=y^2$? ¦ What is true of $y=0$ for $y'=y^2$?
+ Stabil dari bawah, tidak stabil dari atas ¦ Stable from below, unstable from above
- Stabil dari kedua sisi ¦ Stable from both sides
- Tidak stabil di kedua sisi ¦ Unstable on both sides
- Itu bukan titik setimbang ¦ It is not an equilibrium
^ $y'>0$ di kedua sisi, jadi panahnya ke atas di mana-mana. ¦ $y'>0$ on both sides, so the arrow points up everywhere.
? $y'=0.8y(1-y)-h$, dengan $y$ dalam satuan $K$. Berapa $h$ terbesar yang masih punya titik setimbang? ¦ $y'=0.8y(1-y)-h$, with $y$ in units of $K$. What is the largest $h$ that still has an equilibrium?
+ 0.2
- 0.8
- 0.4
- 0.25
^ Puncak parabolanya $\frac r4=\frac{0.8}4$. ¦ The top of the parabola is $\frac r4=\frac{0.8}4$.
`),
];
