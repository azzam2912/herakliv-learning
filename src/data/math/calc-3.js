// Calculus 9–12: the integral, its uses, numerical integration, techniques. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const INTEGRALS = [
lesson('ka-integral', 'ka-integral', 'Integral tentu dan teorema dasar ¦ The definite integral and the fundamental theorem', 'Luas adalah jumlah tak hingga banyak potongan tipis. Ajaibnya, ia dihitung dengan membalik turunan. ¦ Area is a sum of endlessly many thin slices. The miracle is that you compute it by undoing a derivative.', String.raw`
. Muatan yang lewat dari arus yang berubah, energi dari daya yang berubah, jarak dari kecepatan yang berubah: semua "kali" yang salah satu faktornya nggak tetap adalah integral. ¦ Charge from a changing current, energy from a changing power, distance from a changing speed: every "times" in which one factor varies is an integral.
# Jumlah Riemann ¦ Riemann sums
. Potong $[a,b]$ jadi $n$ bagian selebar $\Delta x=\frac{b-a}n$, ambil satu titik $x_k^*$ di tiap bagian, jumlahkan persegi panjangnya: ¦ Cut $[a,b]$ into $n$ parts of width $\Delta x=\frac{b-a}n$, take a point $x_k^*$ in each, and add the rectangles:
= \int_a^bf(x)\,dx=\lim_{n\to\infty}\sum_{k=1}^nf(x_k^*)\,\Delta x
& ka-riemann Jumlah kiri, kanan, dan tengah untuk $\int_0^2x^2dx$. Tambah potongannya. ¦ Left, right and midpoint sums for $\int_0^2x^2dx$. Add slices.
{! Kalau $f$ naik di $[a,b]$, jumlah kiri dan kanannya menjepit satu angka, dengan jarak $\frac{(b-a)\left(f(b)-f(a)\right)}n$. ¦ If $f$ is increasing on $[a,b]$, its left and right sums squeeze a single number, with a gap of $\frac{(b-a)\left(f(b)-f(a)\right)}n$.
. **Asumsi:** $f$ naik dan terbatas; nggak harus kontinu. ¦ **Assumption:** $f$ is increasing and bounded; it need not be continuous.
. Di tiap potongan nilai kiri paling kecil dan nilai kanan paling besar, jadi $L_n\le$ luas $\le R_n$. Selisihnya teleskopik: $R_n-L_n=\Delta x\sum\left[f(x_k)-f(x_{k-1})\right]=\Delta x\left[f(b)-f(a)\right]\to0$. $\blacksquare$ ¦ In each slice the left value is smallest and the right value largest, so $L_n\le$ area $\le R_n$. The difference telescopes: $R_n-L_n=\Delta x\sum\left[f(x_k)-f(x_{k-1})\right]=\Delta x\left[f(b)-f(a)\right]\to0$. $\blacksquare$
. **Batas berlakunya:** untuk semua fungsi kontinu hasilnya juga benar (buktinya butuh kontinuitas seragam; kita terima). Fungsi yang 1 di rasional dan 0 di irasional nggak punya integral ini. ¦ **Where it stops:** it also holds for every continuous function (the proof needs uniform continuity; we accept it). The function that is 1 on rationals and 0 on irrationals has no such integral.
}
{= Hitung $\int_0^bx^2dx$ dari jumlah Riemann. ¦ Compute $\int_0^bx^2dx$ from Riemann sums.
= \sum_{k=1}^n\left(\frac{kb}n\right)^2\frac bn=\frac{b^3}{n^3}\cdot\frac{n(n+1)(2n+1)}6\to\frac{b^3}3
. Archimedes melakukannya dua ribu tahun sebelum kalkulus. Setelah teorema berikut, satu baris. ¦ Archimedes did it two thousand years before calculus. After the next theorem it takes one line.
}
# Teorema dasar ¦ The fundamental theorem
{! (Bagian 1) Kalau $f$ kontinu dan $F(x)=\int_a^xf(t)\,dt$, maka $F'(x)=f(x)$. ¦ (Part 1) If $f$ is continuous and $F(x)=\int_a^xf(t)\,dt$, then $F'(x)=f(x)$.
. **Asumsi:** $f$ kontinu di $x$. ¦ **Assumption:** $f$ is continuous at $x$.
. $\frac{F(x+h)-F(x)}h=\frac1h\int_x^{x+h}f$: rata-rata $f$ di selang selebar $h$. Ia terjepit di antara nilai terkecil dan terbesar $f$ di sana, dan keduanya menuju $f(x)$. $\blacksquare$ ¦ $\frac{F(x+h)-F(x)}h=\frac1h\int_x^{x+h}f$: the average of $f$ over a width $h$. It is squeezed between the smallest and largest values of $f$ there, and both go to $f(x)$. $\blacksquare$
. **Batas berlakunya:** kalau $f$ meloncat di $x$, $F$ tetap kontinu tapi patah di sana. Arus kapasitor boleh meloncat; tegangannya nggak. ¦ **Where it stops:** if $f$ jumps at $x$, $F$ stays continuous but has a corner. A capacitor's current may jump; its voltage may not.
}
{! (Bagian 2) Kalau $G'=f$ di $[a,b]$ dan $f$ kontinu, maka $\int_a^bf=G(b)-G(a)$. ¦ (Part 2) If $G'=f$ on $[a,b]$ and $f$ is continuous, then $\int_a^bf=G(b)-G(a)$.
. **Asumsi:** $G$ antiturunan di **seluruh** $[a,b]$. ¦ **Assumption:** $G$ is an antiderivative on **all** of $[a,b]$.
. $F$ dari bagian 1 dan $G$ punya turunan yang sama, jadi $G=F+C$. Maka $G(b)-G(a)=F(b)-F(a)=\int_a^bf-0$. $\blacksquare$ ¦ $F$ from part 1 and $G$ have the same derivative, so $G=F+C$. So $G(b)-G(a)=F(b)-F(a)=\int_a^bf-0$. $\blacksquare$
. **Batas berlakunya:** $\int_{-1}^1\frac{dx}{x^2}$ "sama dengan" $-2$ kalau dipaksakan. Mustahil, karena fungsinya positif. $-\frac1x$ bukan antiturunan di 0. ¦ **Where it stops:** forced through, $\int_{-1}^1\frac{dx}{x^2}$ "equals" $-2$. Impossible, as the function is positive. $-\frac1x$ is no antiderivative at 0.
}
# Substitusi ¦ Substitution
. Aturan rantai yang dibaca terbalik: $\int_a^bf(g(x))g'(x)\,dx=\int_{g(a)}^{g(b)}f(u)\,du$. Batasnya **ikut berganti**. ¦ The chain rule read backwards: $\int_a^bf(g(x))g'(x)\,dx=\int_{g(a)}^{g(b)}f(u)\,du$. The limits **change too**.
{= Hitung $\int_0^2\frac{x\,dx}{\sqrt{1+2x^2}}$ dan $\frac{d}{dx}\int_0^{x^2}e^{-t^2}dt$. ¦ Compute $\int_0^2\frac{x\,dx}{\sqrt{1+2x^2}}$ and $\frac{d}{dx}\int_0^{x^2}e^{-t^2}dt$.
. $u=1+2x^2$, $du=4x\,dx$, batas 1 sampai 9: $\frac14\int_1^9u^{-1/2}du=\frac12\left(3-1\right)=1$. ¦ $u=1+2x^2$, $du=4x\,dx$, limits 1 to 9: $\frac14\int_1^9u^{-1/2}du=\frac12\left(3-1\right)=1$.
. Bagian 1 dan aturan rantai: $2xe^{-x^4}$. Antiturunan $e^{-t^2}$ nggak punya rumus, tapi turunannya tetap mudah. ¦ Part 1 and the chain rule: $2xe^{-x^4}$. The antiderivative of $e^{-t^2}$ has no formula, yet this derivative is easy.
}
# Tantangan ¦ Challenges
{ Hitung $\lim_{n\to\infty}\left(\frac1{n+1}+\frac1{n+2}+\dots+\frac1{2n}\right)$. ¦ Compute $\lim_{n\to\infty}\left(\frac1{n+1}+\frac1{n+2}+\dots+\frac1{2n}\right)$.
. $\sum\frac{1}{1+k/n}\cdot\frac1n$: jumlah Riemann kanan untuk $\int_0^1\frac{dx}{1+x}=\ln2$. ¦ $\sum\frac{1}{1+k/n}\cdot\frac1n$: a right Riemann sum for $\int_0^1\frac{dx}{1+x}=\ln2$.
}
{ Hitung $\int_0^{\pi/2}\frac{\sin^nx}{\sin^nx+\cos^nx}dx$ untuk semua $n$. ¦ Compute $\int_0^{\pi/2}\frac{\sin^nx}{\sin^nx+\cos^nx}dx$ for every $n$.
. Substitusi $x\to\frac\pi2-x$ menukar sinus dan kosinus, jadi $I=\int\frac{\cos^n}{\sin^n+\cos^n}$. Jumlahkan: $2I=\frac\pi2$, $I=\frac\pi4$. $n$ nggak berpengaruh sama sekali. ¦ Substituting $x\to\frac\pi2-x$ swaps sine and cosine, so $I=\int\frac{\cos^n}{\sin^n+\cos^n}$. Add them: $2I=\frac\pi2$, $I=\frac\pi4$. $n$ does not matter at all.
}
{ $f$ kontinu di $[0,1]$ dan $\int_0^1f=\frac12$. Buktikan ada $c$ dengan $f(c)=c$. ¦ $f$ is continuous on $[0,1]$ with $\int_0^1f=\frac12$. Prove that some $c$ has $f(c)=c$.
. $\int_0^1\left(f(x)-x\right)dx=0$. Kalau $f(x)-x$ nggak pernah nol, ia bertanda tetap (nilai antara), dan integralnya nggak mungkin nol. $\blacksquare$ ¦ $\int_0^1\left(f(x)-x\right)dx=0$. If $f(x)-x$ were never zero it would keep one sign (intermediate values), and its integral could not be zero. $\blacksquare$
}
? $\int_1^4\frac{dx}{\sqrt x}$?
+ 2
- 1
- 4
- $\frac32$
^ $2\sqrt4-2$.
? $\int_{-2}^2x^3\cos x\,dx$?
+ 0
- 16
- 8
- $4\cos2$
^ Fungsi ganjil. ¦ An odd function.
? $\frac{d}{dx}\int_x^3\sqrt{1+t^2}\,dt$?
+ $-\sqrt{1+x^2}$
- $\sqrt{1+x^2}$
- $\sqrt{10}-\sqrt{1+x^2}$
- $\frac{x}{\sqrt{1+x^2}}$
^ Batas bawah yang bergerak memberi tanda minus. ¦ A moving lower limit gives a minus sign.
? $\int_0^1f(3x)\,dx$ sama dengan? ¦ $\int_0^1f(3x)\,dx$ equals?
+ $\frac13\int_0^3f(u)\,du$
- $3\int_0^1f(u)\,du$
- $\frac13\int_0^1f(u)\,du$
- $\int_0^3f(u)\,du$
^ $u=3x$, batasnya ikut. ¦ $u=3x$, and the limits follow.
? Arus $i=4t$ A selama 3 s. Muatannya? ¦ A current $i=4t$ A for 3 s. The charge?
+ 18 C
- 12 C
- 36 C
- 6 C
^ $2t^2$.
? Untuk $f$ turun, jumlah kirinya... ¦ For decreasing $f$, the left sum is...
+ terlalu besar ¦ too large
- terlalu kecil ¦ too small
- tepat ¦ exact
- selalu nol ¦ always zero
^ Nilai kiri paling besar di tiap potongan. ¦ The left value is the largest in each slice.
`),

lesson('ka-pakai', 'ka-integral', 'Luas, volume, kerja, dan rata-rata ¦ Area, volume, work and averages', 'Satu resep: potong tipis, tulis sumbangan satu potong, jumlahkan. RMS lahir dari resep yang sama. ¦ One recipe: slice thinly, write what one slice contributes, add up. RMS comes from the same recipe.', String.raw`
. Jangan menghafal rumus volume. Tanya: **satu potong tipis menyumbang berapa?** Lalu jumlahkan. ¦ Do not memorise volume formulas. Ask: **what does one thin slice contribute?** Then add.
| Besaran ¦ Quantity | Satu potong ¦ One slice
| Luas di antara dua kurva ¦ Area between two curves | $\left(f-g\right)dx$
| Cakram, diputar di sumbu $x$ ¦ Disc, turned about the $x$ axis | $\pi f^2dx$
| Kulit, diputar di sumbu $y$ ¦ Shell, turned about the $y$ axis | $2\pi xf\,dx$
| Kerja ¦ Work | $F\,dx$
| Energi listrik ¦ Electrical energy | $v\,i\,dt$
{= Luas di antara $y=x+2$ dan $y=x^2$, lalu volumenya kalau $y=\sqrt x$, $0\le x\le4$ diputar di sumbu $x$ dan di sumbu $y$. ¦ The area between $y=x+2$ and $y=x^2$; then the volume when the region under $y=\sqrt x$, $0\le x\le4$ turns about the $x$ axis and about the $y$ axis.
. Berpotongan di $-1$ dan 2: $\int_{-1}^2(x+2-x^2)dx=\frac92$. ¦ They cross at $-1$ and 2: $\int_{-1}^2(x+2-x^2)dx=\frac92$.
. Sumbu $x$ (cakram): $\pi\int_0^4x\,dx=8\pi$. Sumbu $y$ (kulit): $2\pi\int_0^4x^{3/2}dx=2\pi\cdot\frac25\cdot32=\frac{128\pi}5$. ¦ $x$ axis (discs): $\pi\int_0^4x\,dx=8\pi$. $y$ axis (shells): $2\pi\int_0^4x^{3/2}dx=2\pi\cdot\frac25\cdot32=\frac{128\pi}5$.
}
{! Bola berjari-jari $R$ bervolume $\frac43\pi R^3$, dan cakram maupun kulit memberi hasil yang sama. ¦ A ball of radius $R$ has volume $\frac43\pi R^3$, and discs and shells agree on it.
. **Asumsi:** luas lingkaran $\pi r^2$ dan prinsip Cavalieri: volume = integral luas penampang. ¦ **Assumption:** the area $\pi r^2$ of a circle, and Cavalieri's principle: volume = integral of the cross-section.
= \pi\int_{-R}^R(R^2-x^2)dx=\pi\left(2R^3-\tfrac23R^3\right)=\tfrac43\pi R^3
= 2\pi\int_0^Rx\cdot2\sqrt{R^2-x^2}\,dx=2\pi\int_0^{R^2}\sqrt u\,du=\tfrac43\pi R^3\quad\blacksquare
. **Batas berlakunya:** luas permukaan nggak boleh dihitung dengan $2\pi f\,dx$. Permukaannya miring, dan yang dipakai $2\pi f\,ds$ dengan $ds$ panjang busur. ¦ **Where it stops:** surface area may not be computed with $2\pi f\,dx$. The surface is slanted, and what counts is $2\pi f\,ds$ with $ds$ the arc length.
}
# Kerja dan energi ¦ Work and energy
{= Berapa energi mengisi kapasitor $C$ sampai $V$? Berapa kerja memompa air ke bibir tangki setengah bola berjari-jari $R$ yang penuh? ¦ What energy charges a capacitor $C$ to $V$? What work pumps a full hemispherical tank of radius $R$ out over its rim?
. $\int v\,dq=\int_0^VCv\,dv=\frac12CV^2$. Bukan $CV^2$: muatan pertama masuk hampir gratis. ¦ $\int v\,dq=\int_0^VCv\,dv=\frac12CV^2$. Not $CV^2$: the first charge enters almost for free.
. Lapisan di kedalaman $y$: massa $\rho\pi(R^2-y^2)dy$, diangkat $y$. $W=\rho g\pi\int_0^Ry(R^2-y^2)dy=\frac{\pi\rho gR^4}4$. ¦ The layer at depth $y$ has mass $\rho\pi(R^2-y^2)dy$ and is lifted by $y$. $W=\rho g\pi\int_0^Ry(R^2-y^2)dy=\frac{\pi\rho gR^4}4$.
}
# Rata-rata dan RMS ¦ Average and RMS
= \bar f=\frac1{b-a}\int_a^bf,\qquad f_{\text{rms}}=\sqrt{\frac1T\int_0^Tf^2\,dt}
{! $f_{\text{rms}}^2=\bar f^2+\overline{(f-\bar f)^2}$, jadi $f_{\text{rms}}\ge|\bar f|$. ¦ $f_{\text{rms}}^2=\bar f^2+\overline{(f-\bar f)^2}$, so $f_{\text{rms}}\ge|\bar f|$.
. **Asumsi:** rata-rata diambil di satu periode penuh yang sama. ¦ **Assumption:** the averages are over the same full period.
. Tulis $f=\bar f+g$ dengan $\bar g=0$. $\overline{f^2}=\bar f^2+2\bar f\,\bar g+\overline{g^2}$, dan suku tengahnya nol. $\blacksquare$ ¦ Write $f=\bar f+g$ with $\bar g=0$. $\overline{f^2}=\bar f^2+2\bar f\,\bar g+\overline{g^2}$, and the middle term is zero. $\blacksquare$
. **Batas berlakunya:** daya DC dan daya riaknya boleh dijumlah karena $\bar g=0$. Dua riak yang frekuensinya sama nggak boleh dijumlah dayanya begitu saja. ¦ **Where it stops:** DC and ripple powers may be added because $\bar g=0$. Two ripples of the same frequency may not simply have their powers added.
}
{= Cari RMS dari $A\sin\omega t$, gelombang segitiga berpuncak $A$, dan denyut $A$ dengan duty $D$. ¦ Find the RMS of $A\sin\omega t$, of a triangle wave of peak $A$, and of a pulse $A$ with duty $D$.
. $\overline{\sin^2}=\frac12$: $\frac A{\sqrt2}$. Segitiga: $\int_0^1u^2du=\frac13$: $\frac A{\sqrt3}$. Denyut: $A\sqrt D$. ¦ $\overline{\sin^2}=\frac12$: $\frac A{\sqrt2}$. Triangle: $\int_0^1u^2du=\frac13$: $\frac A{\sqrt3}$. Pulse: $A\sqrt D$.
. 325 V puncak, 230 V RMS: angka di stopkontakmu adalah integral ini. ¦ 325 V peak, 230 V RMS: the number on your wall socket is this integral.
}
# Tantangan ¦ Challenges
{ Cincin serbet: bola dibor tembus lewat pusatnya sehingga tinggi yang tersisa $h$. Buktikan volumenya nggak bergantung pada jari-jari bola. ¦ The napkin ring: a hole is drilled through the centre of a ball so that the remaining height is $h$. Prove that the volume does not depend on the ball's radius.
. Lubangnya berjari-jari $a$ dengan $a^2=R^2-\frac{h^2}4$. Penampang di tinggi $z$: $\pi(R^2-z^2)-\pi a^2=\pi\left(\frac{h^2}4-z^2\right)$, tanpa $R$. Volumenya $\frac{\pi h^3}6$. $\blacksquare$ ¦ The hole has radius $a$ with $a^2=R^2-\frac{h^2}4$. The cross-section at height $z$: $\pi(R^2-z^2)-\pi a^2=\pi\left(\frac{h^2}4-z^2\right)$, without $R$. The volume is $\frac{\pi h^3}6$. $\blacksquare$
. Cincin setinggi 5 cm dari kelereng dan dari Bumi sama volumenya. ¦ A ring 5 cm high from a marble and one from the Earth have the same volume.
}
{ Dua silinder berjari-jari $R$ berpotongan tegak lurus. Berapa volume irisannya? ¦ Two cylinders of radius $R$ cross at right angles. What volume do they share?
. Di tinggi $z$ penampangnya **persegi** bersisi $2\sqrt{R^2-z^2}$. $V=\int_{-R}^R4(R^2-z^2)dz=\frac{16}3R^3$. Tanpa $\pi$, walau semua batasnya bundar. ¦ At height $z$ the section is a **square** of side $2\sqrt{R^2-z^2}$. $V=\int_{-R}^R4(R^2-z^2)dz=\frac{16}3R^3$. No $\pi$, though every boundary is round.
}
{ Dimmer meneruskan sinus hanya dari sudut $\alpha$ sampai $\pi$ di tiap setengah gelombang. Cari RMS-nya, dan $\alpha$ untuk setengah daya. ¦ A dimmer passes the sine only from angle $\alpha$ to $\pi$ in each half cycle. Find its RMS, and $\alpha$ for half power.
= V_{\text{rms}}^2=\frac{A^2}\pi\int_\alpha^\pi\sin^2\theta\,d\theta=\frac{A^2}2\left(1-\frac\alpha\pi+\frac{\sin2\alpha}{2\pi}\right)
. Setengah daya di $\alpha=\frac\pi2$, dari simetri, dan rumusnya setuju: $\sin\pi=0$. ¦ Half power at $\alpha=\frac\pi2$, by symmetry, and the formula agrees: $\sin\pi=0$.
}
? Luas di antara $y=x$ dan $y=x^3$ untuk $0\le x\le1$? ¦ The area between $y=x$ and $y=x^3$ for $0\le x\le1$?
+ $\frac14$
- $\frac34$
- $\frac12$
- 0
^ $\frac12-\frac14$.
? $y=x^2$, $0\le x\le1$ diputar di sumbu $x$. Volumenya? ¦ $y=x^2$, $0\le x\le1$ turns about the $x$ axis. The volume?
+ $\frac\pi5$
- $\frac\pi3$
- $\frac\pi2$
- $\pi$
^ $\pi\int x^4$.
? Pegas ditarik dua kali lebih jauh dari posisi santai. Kerjanya? ¦ A spring is stretched twice as far from rest. The work?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- 8 kali ¦ 8 times
- Sama ¦ The same
^ $\frac12kx^2$.
? Rata-rata $\sin x$ di $[0,\pi]$? ¦ The average of $\sin x$ on $[0,\pi]$?
+ $\frac2\pi$
- $\frac12$
- $\frac1{\sqrt2}$
- 0
^ $\frac1\pi\cdot2$.
? RMS dari $3+4\sqrt2\sin\omega t$ V? ¦ The RMS of $3+4\sqrt2\sin\omega t$ V?
+ 5 V
- 7 V
- 3 V
- 6.4 V
^ $\sqrt{3^2+4^2}$.
? RMS denyut 10 V dengan duty 25%? ¦ The RMS of a 10 V pulse with 25% duty?
+ 5 V
- 2.5 V
- 7.07 V
- 10 V
^ $10\sqrt{0.25}$.
`),

lesson('ka-numerik', 'ka-integral', 'Integrasi numerik ¦ Numerical integration', 'Data pengukuran nggak punya rumus. Trapesium dan Simpson memberi angkanya, dan juga jaminan galatnya. ¦ Measured data has no formula. Trapezoids and Simpson give the number, and a guarantee on the error too.', String.raw`
. Osiloskop memberimu 1000 titik, bukan fungsi. Dan $e^{-x^2}$ pun nggak punya antiturunan yang bisa ditulis. Jadi kita hitung, tapi dengan tahu seberapa jauh salahnya. ¦ An oscilloscope gives you 1000 points, not a function. And even $e^{-x^2}$ has no antiderivative you can write. So we compute, but knowing how far off we are.
# Dua aturan ¦ Two rules
= T_n=h\left(\tfrac12f_0+f_1+\dots+f_{n-1}+\tfrac12f_n\right),\qquad S_n=\tfrac h3\left(f_0+4f_1+2f_2+4f_3+\dots+f_n\right)
. $h=\frac{b-a}n$. Trapesium menyambung titik dengan garis, Simpson dengan parabola lewat tiap tiga titik ($n$ harus genap). ¦ $h=\frac{b-a}n$. Trapezoids join the points by lines, Simpson by a parabola through every three points ($n$ must be even).
{= Taksir $\ln2=\int_1^2\frac{dx}x$ dengan $n=4$. ¦ Estimate $\ln2=\int_1^2\frac{dx}x$ with $n=4$.
. Nilainya: $1,\ 0.8,\ 0.66667,\ 0.57143,\ 0.5$. $T_4=\frac14(0.5+0.8+0.66667+0.57143+0.25)=0.69702$. ¦ The values: $1,\ 0.8,\ 0.66667,\ 0.57143,\ 0.5$. $T_4=\frac14(0.5+0.8+0.66667+0.57143+0.25)=0.69702$.
. $S_4=\frac1{12}(1+3.2+1.33333+2.28571+0.5)=0.69325$. Tepatnya 0.69315: Simpson 36 kali lebih dekat dengan data yang sama. ¦ $S_4=\frac1{12}(1+3.2+1.33333+2.28571+0.5)=0.69325$. Exactly 0.69315: Simpson is 36 times closer with the same data.
}
# Jaminan galat ¦ A guarantee on the error
{! Kalau $|f''|\le M$ di $[a,b]$, maka $\left|T_n-\int_a^bf\right|\le\frac{M(b-a)^3}{12n^2}$. ¦ If $|f''|\le M$ on $[a,b]$, then $\left|T_n-\int_a^bf\right|\le\frac{M(b-a)^3}{12n^2}$.
. **Asumsi:** $f''$ kontinu. Kerjakan satu potong $[0,h]$ dulu. ¦ **Assumption:** $f''$ is continuous. First do one slice $[0,h]$.
. Integral parsial dua kali (materi berikutnya), dengan $\frac12x(h-x)$ yang nol di kedua ujung: ¦ Integrate by parts twice (next lesson), with $\frac12x(h-x)$, which vanishes at both ends:
= \int_0^h\tfrac12x(h-x)f''(x)\,dx=\tfrac h2\left(f(0)+f(h)\right)-\int_0^hf
. Ruas kanannya persis galat satu trapesium. $\frac12x(h-x)\ge0$ dengan integral $\frac{h^3}{12}$, jadi galatnya $\le\frac{Mh^3}{12}$. Jumlahkan $n$ potong. $\blacksquare$ ¦ The right side is exactly the error of one trapezoid. $\frac12x(h-x)\ge0$ has integral $\frac{h^3}{12}$, so the error is $\le\frac{Mh^3}{12}$. Add $n$ slices. $\blacksquare$
. **Batas berlakunya:** kalau $f''$ meledak ($\sqrt x$ di 0) jaminannya hilang dan ordenya turun. Tandanya juga berguna: $f''>0$ berarti trapesium **terlalu besar**. ¦ **Where it stops:** if $f''$ blows up ($\sqrt x$ at 0) the guarantee is lost and the order drops. The sign is useful too: $f''>0$ means trapezoids are **too large**.
}
{! Aturan Simpson tepat untuk semua polinom sampai derajat **tiga**, padahal cuma memakai parabola. ¦ Simpson's rule is exact for all polynomials up to degree **three**, though it only uses parabolas.
. **Asumsi:** satu pasang potong, digeser ke $[-h,h]$. ¦ **Assumption:** one pair of slices, shifted to $[-h,h]$.
. Cukup periksa $1,x,x^2,x^3$: $\frac h3(1+4+1)=2h$ benar. $x$ dan $x^3$ ganjil: keduanya 0. $x^2$: $\frac h3\cdot2h^2=\frac{2h^3}3$ benar. Aturan dan integral sama-sama linear. $\blacksquare$ ¦ It is enough to check $1,x,x^2,x^3$: $\frac h3(1+4+1)=2h$ is right. $x$ and $x^3$ are odd: both give 0. $x^2$: $\frac h3\cdot2h^2=\frac{2h^3}3$ is right. The rule and the integral are both linear. $\blacksquare$
. Yang pertama gagal $x^4$: $\frac{2h^5}3$ lawan $\frac{2h^5}5$. Dari situ galatnya $\frac{(b-a)\,h^4}{180}\max|f^{(4)}|$. ¦ The first failure is $x^4$: $\frac{2h^5}3$ against $\frac{2h^5}5$. From it comes the error $\frac{(b-a)\,h^4}{180}\max|f^{(4)}|$.
. **Batas berlakunya:** derajat tiga itu hadiah dari simetri. Untuk data yang jaraknya nggak seragam, hadiahnya hilang. ¦ **Where it stops:** degree three is a gift of symmetry. With unevenly spaced data the gift is gone.
}
# Lihat ordenya sendiri ¦ See the order for yourself
$ integrate.py
> integrate
. Menggandakan $n$ mengecilkan galat trapesium 4 kali dan Simpson 16 kali. Untuk $\sqrt x$ Simpson cuma 2.8 kali $=2^{3/2}$: $f''$ meledak di 0. ¦ Doubling $n$ shrinks the trapezoid error 4 times and Simpson's 16 times. For $\sqrt x$ Simpson gains only 2.8 times $=2^{3/2}$: $f''$ blows up at 0.
{= Berapa $n$ supaya $\int_0^1e^{-x^2}dx$ dijamin sampai $10^{-6}$ dengan trapesium? ¦ Which $n$ guarantees $\int_0^1e^{-x^2}dx$ to $10^{-6}$ with trapezoids?
. $f''=(4x^2-2)e^{-x^2}$, dan $|f''|\le2$ di $[0,1]$. $\frac{2}{12n^2}\le10^{-6}$: $n\ge409$. ¦ $f''=(4x^2-2)e^{-x^2}$, and $|f''|\le2$ on $[0,1]$. $\frac{2}{12n^2}\le10^{-6}$: $n\ge409$.
. Dengan Simpson $|f^{(4)}|\le12$: $\frac{12}{180n^4}\le10^{-6}$, $n=18$ cukup. ¦ With Simpson $|f^{(4)}|\le12$: $\frac{12}{180n^4}\le10^{-6}$, and $n=18$ is enough.
}
# Tantangan ¦ Challenges
{ Tunjukkan $\frac{4T_{2n}-T_n}3=S_{2n}$. Kenapa kombinasi itu lebih baik dari keduanya? ¦ Show that $\frac{4T_{2n}-T_n}3=S_{2n}$. Why is the combination better than both?
. Di satu pasang potong selebar $h$: $T_{2n}=h\left(\frac{f_0}2+f_1+\frac{f_2}2\right)$ dan $T_n=h(f_0+f_2)$. $\frac{4T_{2n}-T_n}3=\frac h3(f_0+4f_1+f_2)$. $\blacksquare$ ¦ On one pair of slices of width $h$: $T_{2n}=h\left(\frac{f_0}2+f_1+\frac{f_2}2\right)$ and $T_n=h(f_0+f_2)$. $\frac{4T_{2n}-T_n}3=\frac h3(f_0+4f_1+f_2)$. $\blacksquare$
. Galat $T_n$ mulai dengan $ch^2$. $T_{2n}$ punya seperempatnya, dan kombinasinya menghapus suku itu: ekstrapolasi Richardson. ¦ The error of $T_n$ starts with $ch^2$. $T_{2n}$ has a quarter of it, and the combination removes the term: Richardson extrapolation.
}
{ Dua titik saja cukup untuk derajat tiga: cari $t$ sehingga $\int_{-1}^1f\approx f(-t)+f(t)$ tepat sampai $x^3$. ¦ Two points are enough for degree three: find $t$ so that $\int_{-1}^1f\approx f(-t)+f(t)$ is exact up to $x^3$.
. $1$: $2=2$. $x,x^3$: 0 dari simetri. $x^2$: $\frac23=2t^2$, $t=\frac1{\sqrt3}$. Ini kuadratur Gauss: titiknya boleh dipilih, jadi tiap titik bernilai dua derajat. ¦ $1$: $2=2$. $x,x^3$: 0 by symmetry. $x^2$: $\frac23=2t^2$, $t=\frac1{\sqrt3}$. This is Gauss quadrature: the points are free too, so each is worth two degrees.
}
{ $T_n$ untuk $\int_0^{2\pi}\cos(kx)\,dx$ tepat nol kecuali $n$ membagi $k$. Buktikan, dan jelaskan kenapa trapesium luar biasa bagus untuk satu periode penuh. ¦ $T_n$ for $\int_0^{2\pi}\cos(kx)\,dx$ is exactly zero unless $n$ divides $k$. Prove it, and explain why trapezoids are superb over a full period.
. $T_n=\frac{2\pi}n\operatorname{Re}\sum_{j=0}^{n-1}e^{2\pi ijk/n}$: deret geometri yang nol kecuali $e^{2\pi ik/n}=1$. $\blacksquare$ ¦ $T_n=\frac{2\pi}n\operatorname{Re}\sum_{j=0}^{n-1}e^{2\pi ijk/n}$: a geometric sum that is zero unless $e^{2\pi ik/n}=1$. $\blacksquare$
. Jadi galatnya hanya dari harmonik ke-$n$ ke atas. Itulah aliasing, dan alasan RMS dari sampel satu periode penuh sangat teliti. ¦ So the error comes only from harmonics $n$ and above. That is aliasing, and the reason an RMS from samples over a full period is so accurate.
}
? $n$ dijadikan 3 kali. Galat trapesium jadi...? ¦ $n$ is tripled. The trapezoid error becomes...?
+ $\frac19$
- $\frac13$
- $\frac1{27}$
- $\frac1{81}$
^ $\frac1{n^2}$.
? $n$ dijadikan 3 kali. Galat Simpson jadi...? ¦ $n$ is tripled. Simpson's error becomes...?
+ $\frac1{81}$
- $\frac19$
- $\frac13$
- $\frac1{27}$
^ $\frac1{n^4}$.
? $T_n$ untuk $\int_0^1e^xdx$...? ¦ $T_n$ for $\int_0^1e^xdx$ is...?
+ Terlalu besar ¦ Too large
- Terlalu kecil ¦ Too small
- Tepat ¦ Exact
- Bergantung pada $n$ ¦ It depends on $n$
^ $f''>0$.
? $S_2$ untuk $\int_0^2x^3dx$? ¦ $S_2$ for $\int_0^2x^3dx$?
+ 4, tepat ¦ 4, exact
- 5
- 4.5
- 3.75
^ $\frac13(0+4+8)$.
? Kenapa $n$ harus genap untuk Simpson? ¦ Why must $n$ be even for Simpson?
+ Tiap parabola memakai dua potong ¦ Each parabola uses two slices
- Supaya $h$ bulat ¦ So that $h$ is whole
- Supaya galatnya positif ¦ So that the error is positive
- Karena $f$ harus genap ¦ Because $f$ must be even
^ Tiga titik per parabola. ¦ Three points per parabola.
? Data: $0,3,4,3,0$ dengan $h=1$. Simpsonnya? ¦ Data: $0,3,4,3,0$ with $h=1$. Simpson gives?
+ $\frac{32}3$
- 10
- 11
- $\frac{40}3$
^ $\frac13(12+8+12)$, dan $4-(x-2)^2$ memang tepat. ¦ $\frac13(12+8+12)$, exact since the data is $4-(x-2)^2$.
`),

lesson('ka-teknik', 'ka-integral', 'Teknik integrasi ¦ Techniques of integration', 'Menurunkan itu mekanis, mengintegralkan itu seni. Tapi tiga alat menyelesaikan hampir semuanya. ¦ Differentiating is mechanical, integrating is an art. But three tools settle almost everything.', String.raw`
. Tiap aturan turunan yang dibaca terbalik jadi satu teknik: rantai jadi substitusi, hasil kali jadi parsial. Yang ketiga, pecahan parsial, adalah aljabar yang nanti kamu pakai lagi untuk Laplace. ¦ Each derivative rule read backwards becomes a technique: chain becomes substitution, product becomes parts. The third, partial fractions, is algebra you will use again for Laplace.
# Integral parsial ¦ Integration by parts
{! $\int_a^bu\,v'\,dx=\left[uv\right]_a^b-\int_a^bu'v\,dx$. ¦ $\int_a^bu\,v'\,dx=\left[uv\right]_a^b-\int_a^bu'v\,dx$.
. **Asumsi:** $u'$ dan $v'$ kontinu di $[a,b]$. ¦ **Assumption:** $u'$ and $v'$ are continuous on $[a,b]$.
. Integralkan $(uv)'=u'v+uv'$ dengan teorema dasar. $\blacksquare$ ¦ Integrate $(uv)'=u'v+uv'$ with the fundamental theorem. $\blacksquare$
. **Batas berlakunya:** ia cuma **memindahkan** turunan. Pilih $u$ yang jadi lebih sederhana (ln, arctan, pangkat), dan $v'$ yang nggak jadi lebih buruk (exp, sin, cos). ¦ **Where it stops:** it only **moves** a derivative. Choose a $u$ that gets simpler (ln, arctan, powers) and a $v'$ that gets no worse (exp, sin, cos).
}
{= Hitung $\int xe^{-x}dx$, $\int\ln x\,dx$, dan $\int e^{ax}\cos bx\,dx$. ¦ Compute $\int xe^{-x}dx$, $\int\ln x\,dx$ and $\int e^{ax}\cos bx\,dx$.
. $-xe^{-x}-e^{-x}$. Lalu $u=\ln x$, $v'=1$: $x\ln x-x$. ¦ $-xe^{-x}-e^{-x}$. Then $u=\ln x$, $v'=1$: $x\ln x-x$.
. Yang ketiga: dua kali parsial mengembalikan integral semula, lalu selesaikan sebagai persamaan: ¦ The third: parts twice brings the original integral back; solve it as an equation:
= \int e^{ax}\cos bx\,dx=\frac{e^{ax}\left(a\cos bx+b\sin bx\right)}{a^2+b^2}+C
. Cara cepatnya bagian real dari $\int e^{(a+ib)x}dx$. ¦ The quick way: the real part of $\int e^{(a+ib)x}dx$.
}
# Rumus reduksi ¦ Reduction formulas
{! $W_n=\int_0^{\pi/2}\sin^nx\,dx$ memenuhi $W_n=\frac{n-1}nW_{n-2}$ untuk $n\ge2$. ¦ $W_n=\int_0^{\pi/2}\sin^nx\,dx$ obeys $W_n=\frac{n-1}nW_{n-2}$ for $n\ge2$.
. **Asumsi:** $n\ge2$, supaya suku batasnya nol di kedua ujung. ¦ **Assumption:** $n\ge2$, so the boundary term vanishes at both ends.
. $u=\sin^{n-1}x$, $v'=\sin x$: $W_n=\left[-\sin^{n-1}x\cos x\right]+(n-1)\int\sin^{n-2}x\cos^2x\,dx=(n-1)(W_{n-2}-W_n)$. $\blacksquare$ ¦ $u=\sin^{n-1}x$, $v'=\sin x$: $W_n=\left[-\sin^{n-1}x\cos x\right]+(n-1)\int\sin^{n-2}x\cos^2x\,dx=(n-1)(W_{n-2}-W_n)$. $\blacksquare$
. $W_0=\frac\pi2$ dan $W_1=1$: pangkat genap membawa $\pi$, pangkat ganjil nggak. $W_4=\frac{3\pi}{16}$, $W_5=\frac8{15}$. ¦ $W_0=\frac\pi2$ and $W_1=1$: even powers carry a $\pi$, odd ones do not. $W_4=\frac{3\pi}{16}$, $W_5=\frac8{15}$.
. **Batas berlakunya:** batasnya harus 0 dan $\frac\pi2$. Untuk batas lain suku $\sin^{n-1}\cos$ ikut. ¦ **Where it stops:** the limits must be 0 and $\frac\pi2$. For others the term $\sin^{n-1}\cos$ stays.
}
# Pecahan parsial ¦ Partial fractions
. Fungsi rasional apa pun bisa diintegralkan: bagi dulu sampai derajat pembilangnya lebih kecil, faktorkan penyebutnya, pecah. ¦ Any rational function can be integrated: divide until the numerator has lower degree, factor the denominator, split.
| Faktor penyebut ¦ Denominator factor | Suku ¦ Terms | Integral
| $(x-a)$ | $\frac A{x-a}$ | $A\ln|x-a|$
| $(x-a)^2$ | $\frac A{x-a}+\frac B{(x-a)^2}$ | $\ln$, $-\frac B{x-a}$
| $x^2+c^2$ | $\frac{Ax+B}{x^2+c^2}$ | $\frac A2\ln(x^2+c^2)+\frac Bc\arctan\frac xc$
{= Hitung $\int_2^3\frac{5x+1}{x^2+x-2}dx$. ¦ Compute $\int_2^3\frac{5x+1}{x^2+x-2}dx$.
. $(x-1)(x+2)$. **Tutup** faktornya dan masukkan akarnya: $A=\frac{5+1}{1+2}=2$, $B=\frac{-10+1}{-2-1}=3$. ¦ $(x-1)(x+2)$. **Cover up** a factor and put in its root: $A=\frac{5+1}{1+2}=2$, $B=\frac{-10+1}{-2-1}=3$.
. $\left[2\ln|x-1|+3\ln|x+2|\right]_2^3=2\ln2+3\ln\frac54=2.056$. ¦ $\left[2\ln|x-1|+3\ln|x+2|\right]_2^3=2\ln2+3\ln\frac54=2.056$.
}
# Substitusi trigonometri ¦ Trigonometric substitution
* $\sqrt{a^2-x^2}$: $x=a\sin\theta$. $\sqrt{a^2+x^2}$: $x=a\tan\theta$ atau $a\sinh u$. $\sqrt{x^2-a^2}$: $x=a\cosh u$. ¦ $\sqrt{a^2-x^2}$: $x=a\sin\theta$. $\sqrt{a^2+x^2}$: $x=a\tan\theta$ or $a\sinh u$. $\sqrt{x^2-a^2}$: $x=a\cosh u$.
. Integral di balik medan kawat lurus, $\int\frac{dx}{(a^2+x^2)^{3/2}}=\frac{x}{a^2\sqrt{a^2+x^2}}$, adalah $x=a\tan\theta$ satu baris. ¦ The integral behind the field of a straight wire, $\int\frac{dx}{(a^2+x^2)^{3/2}}=\frac{x}{a^2\sqrt{a^2+x^2}}$, is $x=a\tan\theta$ in one line.
# Tantangan ¦ Challenges
{ Hitung $\int_0^1\frac{x^4(1-x)^4}{1+x^2}dx$, dan simpulkan sesuatu tentang $\frac{22}7$. ¦ Compute $\int_0^1\frac{x^4(1-x)^4}{1+x^2}dx$, and conclude something about $\frac{22}7$.
. Pembagian: $x^6-4x^5+5x^4-4x^2+4-\frac4{1+x^2}$. Integralnya $\frac17-\frac23+1-\frac43+4-\pi=\frac{22}7-\pi$. ¦ Dividing: $x^6-4x^5+5x^4-4x^2+4-\frac4{1+x^2}$. The integral is $\frac17-\frac23+1-\frac43+4-\pi=\frac{22}7-\pi$.
. Yang diintegralkan positif, jadi $\pi<\frac{22}7$. $\blacksquare$ ¦ The integrand is positive, so $\pi<\frac{22}7$. $\blacksquare$
}
{ Buktikan $\int_0^\infty x^ne^{-x}dx=n!$. ¦ Prove $\int_0^\infty x^ne^{-x}dx=n!$.
. Parsial: $I_n=\left[-x^ne^{-x}\right]_0^\infty+nI_{n-1}=nI_{n-1}$, karena $x^ne^{-x}\to0$. $I_0=1$. $\blacksquare$ Untuk $n$ bukan bulat rumus ini **mendefinisikan** faktorial. ¦ Parts: $I_n=\left[-x^ne^{-x}\right]_0^\infty+nI_{n-1}=nI_{n-1}$, since $x^ne^{-x}\to0$. $I_0=1$. $\blacksquare$ For non-integer $n$ this formula **defines** the factorial.
}
{ Hitung $\int_0^\pi\frac{x\sin x}{1+\cos^2x}dx$ secara tepat. ¦ Compute $\int_0^\pi\frac{x\sin x}{1+\cos^2x}dx$ exactly.
. Antiturunannya nggak elementer. Ganti $x\to\pi-x$: $\sin x$ dan $\cos^2x$ tetap, $x$ jadi $\pi-x$. Jumlahkan kedua bentuk: ¦ The antiderivative is not elementary. Put $x\to\pi-x$: $\sin x$ and $\cos^2x$ stay, $x$ becomes $\pi-x$. Add the two forms:
= 2I=\pi\int_0^\pi\frac{\sin x}{1+\cos^2x}dx=\pi\left[-\arctan(\cos x)\right]_0^\pi=\frac{\pi^2}2
. $I=\frac{\pi^2}4=2.467$. Simetri nggak peduli apakah antiturunannya bisa ditulis. ¦ $I=\frac{\pi^2}4=2.467$. Symmetry does not care whether the antiderivative can be written down.
}
? $\int_0^1xe^xdx$?
+ 1
- $e$
- $e-1$
- $\frac e2$
^ $\left[(x-1)e^x\right]_0^1$.
? Untuk $\int x\arctan x\,dx$, pilih $u=$? ¦ For $\int x\arctan x\,dx$, choose $u=$?
+ $\arctan x$
- $x$
- $x\arctan x$
- 1
^ Turunannya jadi rasional. ¦ Its derivative is rational.
? $\frac1{x(x+1)}=$?
+ $\frac1x-\frac1{x+1}$
- $\frac1x+\frac1{x+1}$
- $\frac1{x+1}-\frac1x$
- $\frac1{x^2}+\frac1x$
^ Metode tutup: $1$ dan $-1$. ¦ Cover-up: $1$ and $-1$.
? $\int_0^2\frac{dx}{x^2+4}$?
+ $\frac\pi8$
- $\frac\pi4$
- $\frac{\ln2}4$
- $\frac\pi2$
^ $\frac12\arctan1$.
? $\int_0^{\pi/2}\sin^3x\,dx$?
+ $\frac23$
- $\frac\pi4$
- $\frac34$
- $\frac13$
^ $\frac23W_1$.
? $\frac{x^3}{x^2-1}$. Langkah pertama? ¦ $\frac{x^3}{x^2-1}$. The first step?
+ Bagi: $x+\frac{x}{x^2-1}$ ¦ Divide: $x+\frac{x}{x^2-1}$
- Langsung $\frac A{x-1}+\frac B{x+1}$ ¦ Straight to $\frac A{x-1}+\frac B{x+1}$
- Substitusi $x=\sin\theta$ ¦ Substitute $x=\sin\theta$
- Parsial dengan $u=x^3$ ¦ Parts with $u=x^3$
^ Derajat pembilang harus lebih kecil. ¦ The numerator must have lower degree.
`),
];
