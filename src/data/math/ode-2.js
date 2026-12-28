// Differential equations 6–11: second order, resonance, Fourier series, impulses, convolution, Laplace. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const SECOND_ORDER = [
lesson('pd-homogen', 'pd-dua', 'Orde dua homogen ¦ Second-order homogeneous equations', 'Bab ini menjelaskan gerak sebuah pegas dengan gesekan, cara menemukannya dari dua akar sebuah polinom, dan mengapa tidak ada gerak lain yang terlewat. ¦ This chapter explains the motion of a spring with friction, how to find it from the two roots of a polynomial, and why no other motion has been missed.', String.raw`
. Tarik sebuah beban pada pegas dan lepaskan. Ia berayun bolak-balik, dan ayunannya perlahan mengecil. Sebuah pintu dengan penutup otomatis punya pegas juga, tetapi ia kembali tanpa berayun. Keduanya mengikuti persamaan yang sama, hanya dengan angka yang berbeda. ¦ Pull a weight on a spring and let go. It swings back and forth, and the swing slowly dies away. A door with an automatic closer has a spring too, but it returns without swinging. Both follow the same equation, only with different numbers.
. Hukum [Newton](#/physics/lessons/fi-newton) memberi persamaannya. Sebut $y$ simpangan beban dari titik setimbang dan $m$ massanya. Pegas menarik dengan gaya $-ky$, dan peredam menahan dengan gaya $-cy'$, sebanding dengan kecepatannya. Massa kali percepatan $y''$ sama dengan jumlah gaya, jadi ¦ [Newton’s](#/physics/lessons/fi-newton) law gives the equation. Call $y$ the displacement of the weight from equilibrium and $m$ its mass. The spring pulls with a force $-ky$, and the damper resists with a force $-cy'$, proportional to the velocity. Mass times acceleration $y''$ equals the sum of the forces, so
= my''+cy'+ky=0
. Sebuah [rangkaian RLC](#/circuits/lessons/orde-dua) mengikuti persamaan yang sama, dengan induktansi $L$ sebagai $m$, resistansi $R$ sebagai $c$ dan $\frac1C$ sebagai $k$. ¦ An [RLC circuit](#/circuits/lessons/orde-dua) follows the same equation, with the inductance $L$ as $m$, the resistance $R$ as $c$ and $\frac1C$ as $k$.
: Persamaan linear homogen berorde dua ¦ Second-order homogeneous linear equation :: $y''+p(t)y'+q(t)y=0$. "Berorde dua" karena turunan tertingginya $y''$, dan "homogen" karena ruas kanannya nol: tidak ada gaya dari luar. ¦ $y''+p(t)y'+q(t)y=0$. "Second order" because the highest derivative is $y''$, and "homogeneous" because the right side is zero: there is no force from outside.
# Persamaan karakteristik ¦ The characteristic equation
. Kita mencari fungsi yang turunannya sebanding dengan dirinya sendiri, supaya ketiga suku bisa saling meniadakan. Itu $y=e^{rt}$. Setiap turunan mengalikannya dengan $r$, jadi persamaannya menjadi $(mr^2+cr+k)e^{rt}=0$. Karena $e^{rt}$ tidak pernah nol, $r$ harus sebuah akar polinomnya. ¦ We look for a function whose derivative is proportional to itself, so that the three terms can cancel. That is $y=e^{rt}$. Each derivative multiplies it by $r$, so the equation becomes $(mr^2+cr+k)e^{rt}=0$. As $e^{rt}$ is never zero, $r$ must be a root of the polynomial.
: Persamaan karakteristik ¦ Characteristic equation :: $mr^2+cr+k=0$. Akar-akarnya $r=\frac{-c\pm\sqrt{c^2-4mk}}{2m}$. ¦ $mr^2+cr+k=0$. Its roots are $r=\frac{-c\pm\sqrt{c^2-4mk}}{2m}$.
. Tanda dari $c^2-4mk$ menentukan yang mana dari tiga kasus ini terjadi. Kalau akarnya kompleks, $-a\pm ib$, bagian real dan imajiner dari [$e^{(-a+ib)t}$](#/math/lessons/pd-fasor) adalah dua penyelesaian real. ¦ The sign of $c^2-4mk$ decides which of these three cases occurs. If the roots are complex, $-a\pm ib$, the real and imaginary parts of [$e^{(-a+ib)t}$](#/math/lessons/pd-fasor) are two real solutions.
| Akar ¦ Roots | Penyelesaian ¦ Solutions | Nama ¦ Name |
| Real dan berbeda ¦ Real and different | $e^{r_1t},\ e^{r_2t}$ | Terlalu teredam ¦ Overdamped |
| Kembar, $r$ ¦ Double, $r$ | $e^{rt},\ te^{rt}$ | Teredam kritis ¦ Critically damped |
| $-a\pm ib$ | $e^{-at}\cos bt,\ e^{-at}\sin bt$ | Kurang teredam ¦ Underdamped |
. Dua penyelesaian boleh dikalikan dengan bilangan dan dijumlahkan, karena persamaannya linear. Tetapi apakah dengan itu kita punya **semuanya**? ¦ Two solutions may be multiplied by numbers and added, because the equation is linear. But do we have **all** of them that way?
{! Penyelesaian-penyelesaian $y''+p(t)y'+q(t)y=0$ membentuk sebuah ruang vektor berdimensi dua. ¦ The solutions of $y''+p(t)y'+q(t)y=0$ form a vector space of dimension two.
. **Asumsi:** $p$ dan $q$ kontinu. Maka [teorema Picard](#/math/lessons/pd-arah) berlaku untuk pasangan $(y,y')$: nilai $y(0)$ dan $y'(0)$ menentukan tepat satu penyelesaian. ¦ **Assumption:** $p$ and $q$ are continuous. Then [Picard’s theorem](#/math/lessons/pd-arah) holds for the pair $(y,y')$: the values $y(0)$ and $y'(0)$ determine exactly one solution.
. **Langkah 1: ini sebuah ruang vektor.** Jumlah dan kelipatan penyelesaian adalah penyelesaian juga. ¦ **Step 1: it is a vector space.** Sums and multiples of solutions are solutions as well.
. **Langkah 2: pilih dua penyelesaian dasar.** Sebut $u$ yang mulai dengan $u(0)=1$, $u'(0)=0$, dan $v$ yang mulai dengan $v(0)=0$, $v'(0)=1$. ¦ **Step 2: choose two basic solutions.** Call $u$ the one that starts with $u(0)=1$, $u'(0)=0$, and $v$ the one that starts with $v(0)=0$, $v'(0)=1$.
. **Langkah 3: keduanya sudah cukup.** Untuk penyelesaian $y$ yang mana pun, $y-y(0)u-y'(0)v$ adalah penyelesaian yang nilai dan turunannya di 0 sama dengan nol. Penyelesaian nol juga begitu, jadi menurut keunikan keduanya sama. Maka $y=y(0)u+y'(0)v$. ¦ **Step 3: these two are enough.** For any solution $y$, $y-y(0)u-y'(0)v$ is a solution whose value and derivative at 0 are zero. So is the zero solution, and by uniqueness the two are equal. Hence $y=y(0)u+y'(0)v$.
. **Langkah 4: satu saja tidak cukup.** $u$ dan $v$ bebas linear, karena nilai awalnya $(1,0)$ dan $(0,1)$ bebas linear. $\blacksquare$ ¦ **Step 4: one is not enough.** $u$ and $v$ are independent, because their starting values $(1,0)$ and $(0,1)$ are independent. $\blacksquare$
. **Artinya.** Begitu kita menemukan dua penyelesaian yang bukan kelipatan satu sama lain, kita punya semuanya. Dua konstantanya ditentukan oleh posisi dan kecepatan awal. ¦ **What it means.** Once we have found two solutions that are not multiples of each other, we have them all. The two constants are fixed by the initial position and velocity.
. **Batas berlakunya:** orde $n$ memberi dimensi $n$. Untuk persamaan yang tidak linear tidak ada ruang seperti ini. ¦ **Where it stops:** order $n$ gives dimension $n$. For equations that are not linear there is no such space.
}
. Kalau akarnya kembar, $e^{rt}$ hanya memberi satu penyelesaian. Tabel tadi mengatakan bahwa yang kedua $te^{rt}$. Dari mana faktor $t$ itu? Di bukti berikut $D=\frac d{dt}$, dan $P(D)y$ berarti $my''+cy'+ky$. ¦ If the root is double, $e^{rt}$ gives only one solution. The table says that the second is $te^{rt}$. Where does that factor $t$ come from? In the next proof $D=\frac d{dt}$, and $P(D)y$ means $my''+cy'+ky$.
{! Kalau akarnya kembar, $r=-\frac c{2m}$, penyelesaian keduanya $te^{rt}$. ¦ If the root is double, $r=-\frac c{2m}$, the second solution is $te^{rt}$.
. **Asumsi:** koefisiennya konstan, dan $P(x)=mx^2+cx+k$ punya akar kembar $r$. Maka $P(r)=0$ dan juga $P'(r)=0$. ¦ **Assumption:** the coefficients are constant, and $P(x)=mx^2+cx+k$ has the double root $r$. Then $P(r)=0$ and also $P'(r)=0$.
. **Langkah 1: satu rumus untuk semua $x$.** Untuk setiap bilangan $x$ berlaku $P(D)e^{xt}=P(x)e^{xt}$. ¦ **Step 1: one formula for all $x$.** For every number $x$ we have $P(D)e^{xt}=P(x)e^{xt}$.
. **Langkah 2: turunkan terhadap $x$.** Karena urutan turunan boleh ditukar, $P(D)\left(te^{xt}\right)=\left(P'(x)+tP(x)\right)e^{xt}$. ¦ **Step 2: differentiate with respect to $x$.** As the order of derivatives may be swapped, $P(D)\left(te^{xt}\right)=\left(P'(x)+tP(x)\right)e^{xt}$.
. **Langkah 3: masukkan $x=r$.** Ruas kanannya nol, jadi $te^{rt}$ sebuah penyelesaian. $\blacksquare$ ¦ **Step 3: put $x=r$.** The right side is zero, so $te^{rt}$ is a solution. $\blacksquare$
. **Cara melihatnya.** Untuk dua akar yang berbeda, $\frac{e^{r_1t}-e^{r_2t}}{r_1-r_2}$ juga sebuah penyelesaian. Kalau $r_2$ mendekati $r_1$, limitnya adalah turunan $e^{rt}$ terhadap $r$, yaitu $te^{r_1t}$. ¦ **A way to see it.** For two different roots, $\frac{e^{r_1t}-e^{r_2t}}{r_1-r_2}$ is a solution too. As $r_2$ approaches $r_1$, its limit is the derivative of $e^{rt}$ with respect to $r$, which is $te^{r_1t}$.
. **Batas berlakunya:** untuk orde yang lebih tinggi, akar yang muncul $j$ kali memberi $e^{rt},\,te^{rt},\,\dots,\,t^{j-1}e^{rt}$. Untuk koefisien yang berubah dengan waktu dibutuhkan cara lain (lihat tantangannya). ¦ **Where it stops:** for higher orders, a root that occurs $j$ times gives $e^{rt},\,te^{rt},\,\dots,\,t^{j-1}e^{rt}$. Coefficients that change with time need another method (see the challenges).
}
{= Selesaikan $y''+4y'+13y=0$ dengan $y(0)=1$ dan $y'(0)=4$. ¦ Solve $y''+4y'+13y=0$ with $y(0)=1$ and $y'(0)=4$.
. **Akarnya.** $r=\frac{-4\pm\sqrt{16-52}}2=-2\pm3i$. Jadi $y=e^{-2t}(A\cos3t+B\sin3t)$. ¦ **The roots.** $r=\frac{-4\pm\sqrt{16-52}}2=-2\pm3i$. So $y=e^{-2t}(A\cos3t+B\sin3t)$.
. **Konstantanya.** $y(0)=A=1$. Turunan di 0 adalah $y'(0)=-2A+3B=4$, jadi $B=2$. ¦ **The constants.** $y(0)=A=1$. The derivative at 0 is $y'(0)=-2A+3B=4$, so $B=2$.
. **Hasilnya** $y=e^{-2t}(\cos3t+2\sin3t)=\sqrt5\,e^{-2t}\cos(3t-1.107)$, sebuah ayunan yang amplitudonya meluruh. ¦ **The result** is $y=e^{-2t}(\cos3t+2\sin3t)=\sqrt5\,e^{-2t}\cos(3t-1.107)$, an oscillation of decaying amplitude.
}
# Rasio redaman ¦ The damping ratio
. Tiga bilangan $m$, $c$ dan $k$ lebih banyak daripada yang dibutuhkan. Bagi persamaannya dengan $m$ dan tulis dengan dua bilangan yang langsung punya arti: ¦ Three numbers $m$, $c$ and $k$ are more than we need. Divide the equation by $m$ and write it with two numbers that have a direct meaning:
= y''+2\zeta\omega_0y'+\omega_0^2y=0
: Frekuensi alami $\omega_0$ ¦ Natural frequency $\omega_0$ :: $\omega_0=\sqrt{\frac km}$, frekuensi sudut ayunannya kalau tidak ada redaman. ¦ $\omega_0=\sqrt{\frac km}$, the angular frequency of the oscillation if there were no damping.
: Rasio redaman $\zeta$ ¦ Damping ratio $\zeta$ :: $\zeta=\frac c{2\sqrt{mk}}$ (huruf Yunani zeta), sebuah bilangan tanpa satuan. $\zeta<1$ kurang teredam, $\zeta=1$ kritis, $\zeta>1$ terlalu teredam. ¦ $\zeta=\frac c{2\sqrt{mk}}$ (the Greek letter zeta), a number without a unit. $\zeta<1$ is underdamped, $\zeta=1$ critical, $\zeta>1$ overdamped.
. Akarnya $r=\omega_0\left(-\zeta\pm\sqrt{\zeta^2-1}\right)$. Untuk $\zeta<1$ ayunannya jadi punya frekuensi $\omega_d=\omega_0\sqrt{1-\zeta^2}$, sedikit lebih lambat daripada $\omega_0$. ¦ The roots are $r=\omega_0\left(-\zeta\pm\sqrt{\zeta^2-1}\right)$. For $\zeta<1$ the oscillation thus has the frequency $\omega_d=\omega_0\sqrt{1-\zeta^2}$, slightly slower than $\omega_0$.
& pd-redam Dilepas dari 1, diam, dengan $\omega_0=1$. Lewat $\zeta=1$ menambah redaman malah **memperlambat** kembalinya. ¦ Released at rest from 1, with $\omega_0=1$. Beyond $\zeta=1$ more damping makes the return **slower**.
{= Sebuah pintu punya momen inersia (massa untuk putaran) 10 kg·m², dan pegas penutupnya 40 N·m/rad. Berapa redaman yang kritis, dan berapa lama sampai sudutnya tinggal 5%? ¦ A door has a moment of inertia (the mass for rotation) of 10 kg·m², and its closing spring is 40 N·m/rad. What is the critical damping, and how long does it take until 5% of the angle is left?
. **Redaman kritisnya.** $\zeta=1$ berarti $c=2\sqrt{mk}=2\sqrt{10\cdot40}=40$ N·m·s. Frekuensi alaminya $\omega_0=\sqrt{\frac{40}{10}}=2$ rad/s. ¦ **The critical damping.** $\zeta=1$ means $c=2\sqrt{mk}=2\sqrt{10\cdot40}=40$ N·m·s. The natural frequency is $\omega_0=\sqrt{\frac{40}{10}}=2$ rad/s.
. **Geraknya.** Akarnya kembar, $r=-2$. Dilepas diam dari sudut $\theta_0$ didapat $\theta=\theta_0(1+2t)e^{-2t}$, karena turunannya $-4\theta_0te^{-2t}$ nol di $t=0$. ¦ **The motion.** The root is double, $r=-2$. Released at rest from the angle $\theta_0$ this gives $\theta=\theta_0(1+2t)e^{-2t}$, because its derivative $-4\theta_0te^{-2t}$ is zero at $t=0$.
. **Waktunya.** Secara numerik $(1+x)e^{-x}=0.05$ di $x=4.744$. Karena $x=2t$, $t=2.37$ detik. ¦ **The time.** Numerically $(1+x)e^{-x}=0.05$ at $x=4.744$. As $x=2t$, $t=2.37$ seconds.
}
# Ringkasan ¦ Summary
| Lambang ¦ Symbol | Artinya ¦ Meaning |
| $mr^2+cr+k=0$ | Persamaan karakteristik ¦ Characteristic equation |
| $\omega_0=\sqrt{k/m}$ | Frekuensi alami ¦ Natural frequency |
| $\zeta=\frac c{2\sqrt{mk}}$ | Rasio redaman, kritis di 1 ¦ Damping ratio, critical at 1 |
| $\omega_d=\omega_0\sqrt{1-\zeta^2}$ | Frekuensi ayunan yang teredam ¦ Frequency of the damped oscillation |
| $y=Ay_1+By_2$ | Semua penyelesaian, dari dua yang bebas linear ¦ All solutions, from two independent ones |
# Tantangan ¦ Challenges
{ **Wronskian.** Untuk dua penyelesaian $y_1$ dan $y_2$ dari $y''+p(t)y'+q(t)y=0$ didefinisikan $W=y_1y_2'-y_1'y_2$. Buktikan $W(t)=W(0)e^{-\int_0^tp}$. Apa akibatnya? ¦ **The Wronskian.** For two solutions $y_1$ and $y_2$ of $y''+p(t)y'+q(t)y=0$ define $W=y_1y_2'-y_1'y_2$. Prove $W(t)=W(0)e^{-\int_0^tp}$. What follows from it?
. **Turunkan.** Suku $y_1'y_2'$ saling meniadakan, jadi $W'=y_1y_2''-y_1''y_2$. Masukkan $y''=-py'-qy$ untuk keduanya. Suku dengan $q$ hilang, dan $W'=-pW$. ¦ **Differentiate.** The terms $y_1'y_2'$ cancel, so $W'=y_1y_2''-y_1''y_2$. Insert $y''=-py'-qy$ for both. The terms with $q$ disappear, and $W'=-pW$.
. **Selesaikan.** Itu sebuah [persamaan linear berorde satu](#/math/lessons/pd-linear), dan jawabannya rumus tadi. ¦ **Solve.** That is a [first-order linear equation](#/math/lessons/pd-linear), and its answer is the formula above.
. **Akibatnya.** $W$ nol di mana-mana atau tidak pernah nol. Jadi dua penyelesaian yang bebas linear tetap bebas linear selamanya, dan keduanya tidak bisa nol di waktu yang sama. $\blacksquare$ ¦ **What follows.** $W$ is zero everywhere or never. So two independent solutions stay independent for ever, and they cannot both be zero at the same time. $\blacksquare$
}
{ **Paling banyak satu kali.** Buktikan bahwa untuk $\zeta\ge1$ geraknya melewati titik setimbang paling banyak **satu kali**, dari syarat awal apa pun kecuali diam di setimbang. ¦ **At most once.** Prove that for $\zeta\ge1$ the motion passes the equilibrium at most **once**, from any starting condition except rest at equilibrium.
. **Kasus $\zeta=1$.** $(A+Bt)e^{rt}=0$ hanya di $t=-\frac AB$. ¦ **The case $\zeta=1$.** $(A+Bt)e^{rt}=0$ only at $t=-\frac AB$.
. **Kasus $\zeta>1$.** $Ae^{r_1t}+Be^{r_2t}=0$ berarti $e^{(r_1-r_2)t}=-\frac BA$. Ruas kirinya monoton, jadi ada paling banyak satu jawaban. ¦ **The case $\zeta>1$.** $Ae^{r_1t}+Be^{r_2t}=0$ means $e^{(r_1-r_2)t}=-\frac BA$. The left side is monotonic, so there is at most one answer.
. **Satu kali memang bisa.** Kalau bebannya didorong cukup keras ke arah setimbang, ia melewatinya sekali. $\blacksquare$ ¦ **Once is indeed possible.** If the weight is pushed hard enough towards equilibrium, it passes it once. $\blacksquare$
}
{ **Persamaan Euler-Cauchy.** Selesaikan $t^2y''+3ty'+10y=0$ untuk $t>0$, dengan $y(1)=1$ dan $y'(1)=0$. Koefisiennya berubah dengan $t$, jadi $e^{rt}$ tidak cocok. ¦ **The Euler-Cauchy equation.** Solve $t^2y''+3ty'+10y=0$ for $t>0$, with $y(1)=1$ and $y'(1)=0$. The coefficients change with $t$, so $e^{rt}$ does not fit.
. **Coba sebuah pangkat.** Dengan $y=t^s$ ketiga suku sebanding dengan $t^s$, dan $s(s-1)+3s+10=s^2+2s+10=0$. Jadi $s=-1\pm3i$. ¦ **Try a power.** With $y=t^s$ all three terms are proportional to $t^s$, and $s(s-1)+3s+10=s^2+2s+10=0$. So $s=-1\pm3i$.
. **Pangkat yang imajiner.** $t^{3i}=e^{3i\ln t}$, jadi $y=\frac1t\left(A\cos(3\ln t)+B\sin(3\ln t)\right)$. Dari $y(1)=1$ didapat $A=1$, dan dari $y'(1)=-A+3B=0$ didapat $B=\frac13$. ¦ **The imaginary power.** $t^{3i}=e^{3i\ln t}$, so $y=\frac1t\left(A\cos(3\ln t)+B\sin(3\ln t)\right)$. From $y(1)=1$ we get $A=1$, and from $y'(1)=-A+3B=0$ we get $B=\frac13$.
. **Mengapa ini bekerja.** Dengan variabel baru $x=\ln t$ persamaannya menjadi persamaan dengan koefisien konstan. $\blacksquare$ ¦ **Why this works.** With the new variable $x=\ln t$ the equation becomes one with constant coefficients. $\blacksquare$
}
? Apa penyelesaian umum $y''+6y'+9y=0$? ¦ What is the general solution of $y''+6y'+9y=0$?
+ $(A+Bt)e^{-3t}$
- $Ae^{-3t}+Be^{3t}$
- $Ae^{-3t}$
- $A\cos3t+B\sin3t$
^ $(r+3)^2=0$, jadi akarnya kembar. ¦ $(r+3)^2=0$, so the root is double.
? Untuk $c$ berapa $2y''+cy'+8y=0$ teredam kritis? ¦ For which $c$ is $2y''+cy'+8y=0$ critically damped?
+ 8
- 4
- 16
- 2
^ $c^2=4mk=4\cdot2\cdot8=64$.
? $\zeta=0.6$ dan $\omega_0=10$ rad/s. Berapa frekuensi sudut ayunannya? ¦ $\zeta=0.6$ and $\omega_0=10$ rad/s. What is the angular frequency of the oscillation?
+ 8 rad/s
- 6 rad/s
- 10 rad/s
- 4 rad/s
^ $\omega_d=10\sqrt{1-0.36}=8$.
? Akar karakteristiknya $-1$ dan $-100$. Bagian mana yang masih terlihat sesudah sebentar? ¦ The characteristic roots are $-1$ and $-100$. Which part can still be seen after a short while?
+ $e^{-t}$
- $e^{-100t}$
- $e^{-101t}$
- Sebuah osilasi ¦ An oscillation
^ Bagian yang meluruh paling lambat yang tersisa. ¦ The part that decays most slowly is the one that remains.
? Persamaan real berorde dua mana yang punya $e^{-t}\cos2t$ sebagai penyelesaian? ¦ Which real second-order equation has $e^{-t}\cos2t$ as a solution?
+ $y''+2y'+5y=0$
- $y''+y'+4y=0$
- $y''-2y'+5y=0$
- $y''+2y'+4y=0$
^ Akarnya $-1\pm2i$, jadi polinomnya $(r+1)^2+4=r^2+2r+5$. ¦ The roots are $-1\pm2i$, so the polynomial is $(r+1)^2+4=r^2+2r+5$.
? Himpunan mana yang **bukan** ruang penyelesaian sebuah persamaan linear homogen? ¦ Which set is **not** the solution space of a homogeneous linear equation?
+ Semua $\cos(\omega t)$ dengan $\omega$ sembarang ¦ All $\cos(\omega t)$ with any $\omega$
- Semua $Ae^{t}+Be^{-t}$ ¦ All $Ae^{t}+Be^{-t}$
- Semua $(A+Bt)e^{2t}$ ¦ All $(A+Bt)e^{2t}$
- Semua $A+Bt$ ¦ All $A+Bt$
^ Jumlah dua kosinus dengan frekuensi yang berbeda tidak ada di dalam himpunan itu. ¦ The sum of two cosines of different frequencies is not in that set.
`),
lesson('pd-resonansi', 'pd-dua', 'Respons eksponensial dan resonansi ¦ Exponential response and resonance', 'Bab ini menjelaskan bagaimana sebuah sistem menjawab gaya yang berayun, mengapa jawabannya bisa sangat besar di satu frekuensi, dan apa arti faktor kualitas Q. ¦ This chapter explains how a system answers an oscillating force, why the answer can be very large at one frequency, and what the quality factor Q means.', String.raw`
. Seorang anak di ayunan naik makin tinggi kalau kita mendorongnya sekali setiap ayunan, walaupun setiap dorongan kecil. Dorongan yang sama di waktu yang salah hampir tidak ada gunanya. Peristiwa itu disebut **resonansi**, dan di bab ini kita menghitungnya. ¦ A child on a swing goes higher and higher if we push once every swing, even if each push is small. The same pushes at the wrong moments do almost nothing. This is called **resonance**, and in this chapter we compute it.
. Persamaannya sama dengan di [bab sebelum ini](#/math/lessons/pd-homogen), tetapi sekarang ada gaya dari luar di ruas kanan. Kita menulis ruas kirinya dengan singkat sebagai $P(D)y$. ¦ The equation is the same as in the [chapter before this one](#/math/lessons/pd-homogen), but now there is an outside force on the right side. We write the left side briefly as $P(D)y$.
: Operator $P(D)$ ¦ The operator $P(D)$ :: $D=\frac d{dt}$ berarti "turunkan". Untuk polinom $P(r)=r^2+cr+k$, $P(D)y$ berarti $y''+cy'+ky$. ¦ $D=\frac d{dt}$ means "differentiate". For the polynomial $P(r)=r^2+cr+k$, $P(D)y$ means $y''+cy'+ky$.
# Rumus respons eksponensial ¦ The exponential response formula
. Kalau masukannya $e^{rt}$, kita menebak bahwa keluarannya kelipatan dari $e^{rt}$ juga, karena turunan hanya mengalikannya. Tebakan itu selalu benar, kecuali di satu kasus yang istimewa. ¦ If the input is $e^{rt}$, we guess that the output is a multiple of $e^{rt}$ too, because differentiation only multiplies it. That guess is always right, except in one special case.
{! $P(D)y=e^{rt}$ punya penyelesaian $\frac{e^{rt}}{P(r)}$ kalau $P(r)\ne0$, dan $\frac{te^{rt}}{P'(r)}$ kalau $P(r)=0$ dan $P'(r)\ne0$. ¦ $P(D)y=e^{rt}$ has the solution $\frac{e^{rt}}{P(r)}$ if $P(r)\ne0$, and $\frac{te^{rt}}{P'(r)}$ if $P(r)=0$ and $P'(r)\ne0$.
. **Asumsi:** $P$ sebuah polinom dengan koefisien konstan, dan $r$ boleh kompleks. ¦ **Assumption:** $P$ is a polynomial with constant coefficients, and $r$ may be complex.
. **Langkah 1: kasus biasa.** $P(D)e^{rt}=P(r)e^{rt}$. Bagi dengan $P(r)$. ¦ **Step 1: the ordinary case.** $P(D)e^{rt}=P(r)e^{rt}$. Divide by $P(r)$.
. **Langkah 2: kasus $P(r)=0$.** Di bab sebelum ini kita menemukan $P(D)\left(te^{rt}\right)=\left(P'(r)+tP(r)\right)e^{rt}$. Di sini itu sama dengan $P'(r)e^{rt}$. Bagi dengan $P'(r)$. $\blacksquare$ ¦ **Step 2: the case $P(r)=0$.** In the chapter before this one we found $P(D)\left(te^{rt}\right)=\left(P'(r)+tP(r)\right)e^{rt}$. Here that equals $P'(r)e^{rt}$. Divide by $P'(r)$. $\blacksquare$
. **Artinya.** $P(r)=0$ berarti $e^{rt}$ sudah merupakan gerak bebas sistemnya. Masukannya lalu mendorong persis seperti sistem itu bergerak sendiri, dan jawabannya tumbuh dengan $t$. ¦ **What it means.** $P(r)=0$ means that $e^{rt}$ is already a free motion of the system. The input then pushes exactly as the system moves by itself, and the answer grows with $t$.
. **Batas berlakunya:** kalau $P'(r)=0$ juga, jawabannya $\frac{t^2e^{rt}}{P''(r)}$, dan seterusnya. Masukan yang bukan eksponensial harus dipecah dulu menjadi eksponensial. Itulah pekerjaan [deret Fourier](#/math/lessons/pd-deret) dan [transformasi Laplace](#/math/lessons/pd-laplace). ¦ **Where it stops:** if $P'(r)=0$ too, the answer is $\frac{t^2e^{rt}}{P''(r)}$, and so on. An input that is not exponential must first be split into exponentials. That is the job of [Fourier series](#/math/lessons/pd-deret) and the [Laplace transform](#/math/lessons/pd-laplace).
}
{= Cari keadaan tunak dari $y''+2y'+10y=\cos3t$. ¦ Find the steady state of $y''+2y'+10y=\cos3t$.
. **Ganti kosinusnya.** $\cos3t=\operatorname{Re}e^{3it}$, jadi $r=3i$, dan $P(3i)=(3i)^2+2\cdot3i+10=1+6i$. ¦ **Replace the cosine.** $\cos3t=\operatorname{Re}e^{3it}$, so $r=3i$, and $P(3i)=(3i)^2+2\cdot3i+10=1+6i$.
. **Bagi.** $y=\operatorname{Re}\frac{e^{3it}}{1+6i}$. Amplitudonya $\frac1{\sqrt{37}}=0.164$, dan ia terlambat $\arctan6=80.5°$. ¦ **Divide.** $y=\operatorname{Re}\frac{e^{3it}}{1+6i}$. Its amplitude is $\frac1{\sqrt{37}}=0.164$, and it is late by $\arctan6=80.5°$.
}
{= Selesaikan $y''+9y=\cos3t$, mulai dari diam: $y(0)=y'(0)=0$. ¦ Solve $y''+9y=\cos3t$, starting at rest: $y(0)=y'(0)=0$.
. **Pembaginya nol.** $P(r)=r^2+9$, jadi $P(3i)=0$ dan $P'(3i)=6i$. ¦ **The divisor is zero.** $P(r)=r^2+9$, so $P(3i)=0$ and $P'(3i)=6i$.
. **Pakai kasus kedua.** $y=\operatorname{Re}\frac{te^{3it}}{6i}=\frac{t\sin3t}6$. Nilai dan turunannya di 0 sudah nol. ¦ **Use the second case.** $y=\operatorname{Re}\frac{te^{3it}}{6i}=\frac{t\sin3t}6$. Its value and derivative at 0 are already zero.
. **Artinya.** Sesudah 60 satuan waktu amplitudonya 10, dari gaya yang besarnya hanya 1. ¦ **What it means.** After 60 units of time the amplitude is 10, from a force of size only 1.
}
# Dari layangan ke resonansi ¦ From beats to resonance
. Apa yang terjadi kalau frekuensi gayanya **hampir** sama dengan frekuensi alami? Tanpa redaman, dan mulai dari diam, $y''+\omega_0^2y=\cos\omega t$ punya penyelesaian ¦ What happens if the frequency of the force is **almost** equal to the natural frequency? Without damping, and starting at rest, $y''+\omega_0^2y=\cos\omega t$ has the solution
= y=\frac{\cos\omega t-\cos\omega_0t}{\omega_0^2-\omega^2}=\frac{2}{\omega_0^2-\omega^2}\,\sin\frac{(\omega_0-\omega)t}2\,\sin\frac{(\omega_0+\omega)t}2
. Suku pertama adalah jawaban untuk gayanya, dan yang kedua ditambahkan supaya $y(0)=0$. Bentuk yang kedua didapat dari rumus selisih dua kosinus. ¦ The first term is the answer to the force, and the second is added to make $y(0)=0$. The second form comes from the formula for the difference of two cosines.
: Layangan ¦ Beat :: getaran cepat, di sini $\sin\frac{(\omega_0+\omega)t}2$, yang amplitudonya sendiri naik dan turun perlahan, di sini seperti $\sin\frac{(\omega_0-\omega)t}2$. Bentuk lambat itu disebut **selubungnya**. ¦ a fast vibration, here $\sin\frac{(\omega_0+\omega)t}2$, whose amplitude itself slowly rises and falls, here like $\sin\frac{(\omega_0-\omega)t}2$. That slow shape is called its **envelope**.
. Kalau $\omega$ mendekati $\omega_0$, layangannya menjadi lebih panjang dan lebih tinggi. Di limitnya selubungnya menjadi garis lurus $\frac t{2\omega_0}$: itulah resonansi di contoh tadi. ¦ As $\omega$ approaches $\omega_0$, the beats become longer and higher. In the limit the envelope becomes the straight line $\frac t{2\omega_0}$: that is the resonance of the example above.
& pd-layang $y''+y=\cos\omega t$ dari diam. Dekatkan $\omega$ ke 1: layangannya makin panjang dan makin tinggi. ¦ $y''+y=\cos\omega t$ from rest. Move $\omega$ towards 1: the beats get longer and higher.
# Dengan redaman: puncak dan Q ¦ With damping: the peak and Q
. Di dunia nyata selalu ada redaman, jadi amplitudonya tidak tumbuh tanpa batas. Pertanyaannya menjadi: seberapa besar amplitudo di keadaan tunak, dan di frekuensi mana ia paling besar? ¦ In the real world there is always damping, so the amplitude does not grow without bound. The question becomes: how large is the amplitude in the steady state, and at which frequency is it largest?
: Penguatan (gain) ¦ Gain :: $|G|$, amplitudo keluaran dibagi amplitudo masukan di keadaan tunak. Di bawah masukannya ditulis sebagai $\omega_0^2\cos\omega t$, supaya $|G|=1$ untuk gaya yang sangat lambat. ¦ $|G|$, the amplitude of the output divided by that of the input in the steady state. Below the input is written as $\omega_0^2\cos\omega t$, so that $|G|=1$ for a very slow force.
{! $y''+2\zeta\omega_0y'+\omega_0^2y=\omega_0^2\cos\omega t$ punya penguatan terbesar $\frac1{2\zeta\sqrt{1-\zeta^2}}$, di $\omega_r=\omega_0\sqrt{1-2\zeta^2}$, kalau $\zeta<\frac1{\sqrt2}$. ¦ $y''+2\zeta\omega_0y'+\omega_0^2y=\omega_0^2\cos\omega t$ has its largest gain $\frac1{2\zeta\sqrt{1-\zeta^2}}$, at $\omega_r=\omega_0\sqrt{1-2\zeta^2}$, if $\zeta<\frac1{\sqrt2}$.
. **Asumsi:** transiennya sudah mati. ¦ **Assumption:** the transient has died out.
. **Langkah 1: penguatannya.** Menurut rumus respons eksponensial $G=\frac{\omega_0^2}{\omega_0^2-\omega^2+2i\zeta\omega_0\omega}$. Dengan $x=\frac{\omega^2}{\omega_0^2}$ didapat $\frac1{|G|^2}=(1-x)^2+4\zeta^2x$. ¦ **Step 1: the gain.** By the exponential response formula $G=\frac{\omega_0^2}{\omega_0^2-\omega^2+2i\zeta\omega_0\omega}$. With $x=\frac{\omega^2}{\omega_0^2}$ this gives $\frac1{|G|^2}=(1-x)^2+4\zeta^2x$.
. **Langkah 2: minimumnya.** Itu sebuah parabola di $x$, dan minimumnya ada di $x=1-2\zeta^2$. Ini positif tepat kalau $\zeta<\frac1{\sqrt2}$. ¦ **Step 2: its minimum.** That is a parabola in $x$, and its minimum is at $x=1-2\zeta^2$. This is positive exactly when $\zeta<\frac1{\sqrt2}$.
. **Langkah 3: nilainya di sana.** $(2\zeta^2)^2+4\zeta^2(1-2\zeta^2)=4\zeta^2(1-\zeta^2)$. Ambil kebalikan akarnya. $\blacksquare$ ¦ **Step 3: its value there.** $(2\zeta^2)^2+4\zeta^2(1-2\zeta^2)=4\zeta^2(1-\zeta^2)$. Take one over its square root. $\blacksquare$
. **Batas berlakunya:** untuk $\zeta\ge\frac1{\sqrt2}$ tidak ada puncak sama sekali. ¦ **Where it stops:** for $\zeta\ge\frac1{\sqrt2}$ there is no peak at all.
}
. Ada tiga frekuensi yang mudah tertukar. Di $\omega_0$ keluarannya terlambat tepat $90°$. $\omega_d$ adalah frekuensi ayunan bebasnya. Di $\omega_r$ amplitudonya paling besar. Untuk redaman yang kecil ketiganya hampir sama. ¦ Three frequencies are easily confused. At $\omega_0$ the output is late by exactly $90°$. $\omega_d$ is the frequency of the free oscillation. At $\omega_r$ the amplitude is largest. For small damping the three are almost equal.
: Faktor kualitas $Q$ ¦ Quality factor $Q$ :: $Q=\frac1{2\zeta}$, penguatan tepat di $\omega_0$. $Q$ yang besar berarti puncak yang tinggi dan sempit, dan ayunan bebas yang berlangsung lama. ¦ $Q=\frac1{2\zeta}$, the gain exactly at $\omega_0$. A large $Q$ means a high, narrow peak, and a free oscillation that lasts long.
. $Q$ muncul juga di dua tempat lain. Ia sama dengan $\frac{\omega_0}{\Delta\omega}$, dengan $\Delta\omega$ lebar puncaknya (lihat tantangan pertama). Untuk redaman yang kecil ia juga $2\pi$ kali energi yang tersimpan dibagi energi yang hilang per ayunan. ¦ $Q$ also appears in two other places. It equals $\frac{\omega_0}{\Delta\omega}$, with $\Delta\omega$ the width of the peak (see the first challenge). For small damping it is also $2\pi$ times the stored energy divided by the energy lost per cycle.
# Ringkasan ¦ Summary
| Lambang ¦ Symbol | Artinya ¦ Meaning |
| $\frac{e^{rt}}{P(r)}$ | Jawaban untuk masukan $e^{rt}$ ¦ Answer to the input $e^{rt}$ |
| $\frac{te^{rt}}{P'(r)}$ | Jawabannya kalau $P(r)=0$: resonansi ¦ Answer if $P(r)=0$: resonance |
| $\frac t{2\omega_0}$ | Selubung di resonansi tanpa redaman ¦ Envelope at resonance without damping |
| $\omega_r=\omega_0\sqrt{1-2\zeta^2}$ | Frekuensi dengan amplitudo terbesar ¦ Frequency of the largest amplitude |
| $Q=\frac1{2\zeta}$ | Faktor kualitas ¦ Quality factor |
# Tantangan ¦ Challenges
{ **Lebar pita.** Keluarannya sekarang kecepatan $y'$, dan $\Delta\omega$ adalah jarak antara dua frekuensi tempat penguatannya $\frac1{\sqrt2}$ kali puncaknya. Buktikan bahwa $\Delta\omega=\frac{\omega_0}Q$ berlaku **tepat**. ¦ **Bandwidth.** The output is now the velocity $y'$, and $\Delta\omega$ is the distance between the two frequencies where the gain is $\frac1{\sqrt2}$ times its peak. Prove that $\Delta\omega=\frac{\omega_0}Q$ holds **exactly**.
. **Penguatannya.** Turunan mengalikan dengan $i\omega$, jadi ¦ **The gain.** Differentiation multiplies by $i\omega$, so
= |G_v|=\frac{\omega\,\omega_0^2}{|\omega_0^2-\omega^2+2i\zeta\omega_0\omega|}=\frac{\omega_0^2}{\left|2\zeta\omega_0+i\left(\omega-\frac{\omega_0^2}\omega\right)\right|}
. Puncaknya di $\omega=\omega_0$, tempat bagian imajinernya nol. ¦ Its peak is at $\omega=\omega_0$, where the imaginary part is zero.
. **Kedua batasnya.** Penguatannya turun menjadi $\frac1{\sqrt2}$ kalau bagian imajiner sama besar dengan bagian real: $\omega-\frac{\omega_0^2}\omega=\pm2\zeta\omega_0$. ¦ **The two limits.** The gain falls to $\frac1{\sqrt2}$ when the imaginary part is as large as the real part: $\omega-\frac{\omega_0^2}\omega=\pm2\zeta\omega_0$.
. **Selisihnya.** Kedua persamaan itu $\omega^2\mp2\zeta\omega_0\omega-\omega_0^2=0$. Akar positifnya $\sqrt{\zeta^2+1}\,\omega_0\pm\zeta\omega_0$, jadi selisihnya $2\zeta\omega_0=\frac{\omega_0}Q$. $\blacksquare$ ¦ **Their difference.** These two equations are $\omega^2\mp2\zeta\omega_0\omega-\omega_0^2=0$. Their positive roots are $\sqrt{\zeta^2+1}\,\omega_0\pm\zeta\omega_0$, so they differ by $2\zeta\omega_0=\frac{\omega_0}Q$. $\blacksquare$
}
{ **Peredam getar.** Sebuah mesin dengan massa $m_1$ berdiri di atas pegas $k_1$ dan digetarkan oleh gaya $F\cos\omega t$. Kita menggantungkan massa $m_2$ padanya lewat pegas $k_2$, tanpa redaman. Tunjukkan bahwa mesin itu bisa diam sama sekali. ¦ **The vibration absorber.** A machine of mass $m_1$ stands on a spring $k_1$ and is shaken by a force $F\cos\omega t$. We hang a mass $m_2$ from it on a spring $k_2$, without damping. Show that the machine can stand completely still.
. **Massa kedua.** Coba $x_1=X_1\cos\omega t$ dan $x_2=X_2\cos\omega t$ untuk simpangannya. Hukum Newton untuk $m_2$ memberi $(k_2-m_2\omega^2)X_2=k_2X_1$. Kalau $k_2=m_2\omega^2$, maka $X_1=0$. ¦ **The second mass.** Try $x_1=X_1\cos\omega t$ and $x_2=X_2\cos\omega t$ for the displacements. Newton’s law for $m_2$ gives $(k_2-m_2\omega^2)X_2=k_2X_1$. If $k_2=m_2\omega^2$, then $X_1=0$.
. **Massa pertama.** Dengan $X_1=0$ hukum Newton untuk $m_1$ menjadi $0=F+k_2X_2$, jadi $X_2=-\frac F{k_2}$. Pegas kedua menarik tepat melawan gaya itu. ¦ **The first mass.** With $X_1=0$ Newton’s law for $m_1$ becomes $0=F+k_2X_2$, so $X_2=-\frac F{k_2}$. The second spring pulls exactly against the force.
. **Pemakaian dan harganya.** Cara ini dipakai di gedung tinggi dan pada kabel listrik. Harganya adalah dua puncak resonansi baru, satu di bawah dan satu di atas $\omega$. $\blacksquare$ ¦ **Its use and its price.** This is used in tall buildings and on power lines. The price is two new resonance peaks, one below and one above $\omega$. $\blacksquare$
}
{ **Masukan polinom.** Cari satu penyelesaian $y''+3y'+2y=t^2$ dengan membagi 1 oleh $P(D)$ sebagai sebuah deret dalam $D$. ¦ **Polynomial inputs.** Find a solution of $y''+3y'+2y=t^2$ by dividing 1 by $P(D)$ as a series in $D$.
. **Deretnya.** $\frac1{2+3D+D^2}=\frac12-\frac34D+\frac78D^2-\dots$. Turunan ketiga $t^2$ nol, jadi hanya tiga suku ini yang dibutuhkan. ¦ **The series.** $\frac1{2+3D+D^2}=\frac12-\frac34D+\frac78D^2-\dots$. The third derivative of $t^2$ is zero, so only these three terms are needed.
. **Hasilnya** $y=\frac{t^2}2-\frac{3t}2+\frac74$. ¦ **The result** is $y=\frac{t^2}2-\frac{3t}2+\frac74$.
. **Periksa.** $y''+3y'+2y=1+3\left(t-\frac32\right)+t^2-3t+\frac72=t^2$. $\blacksquare$ ¦ **Check.** $y''+3y'+2y=1+3\left(t-\frac32\right)+t^2-3t+\frac72=t^2$ indeed. $\blacksquare$
}
? Fungsi mana yang menyelesaikan $y''-y=e^{2t}$? ¦ Which function solves $y''-y=e^{2t}$?
+ $\frac13e^{2t}$
- $\frac12e^{2t}$
- $\frac12te^{2t}$
- $-e^{2t}$
^ $P(2)=2^2-1=3$.
? Fungsi mana yang menyelesaikan $y''-y=e^t$? ¦ Which function solves $y''-y=e^t$?
+ $\frac12te^t$
- $te^t$
- $e^t$
- $\frac12t^2e^t$
^ $P(1)=0$ dan $P'(1)=2$, jadi kasus keduanya yang berlaku. ¦ $P(1)=0$ and $P'(1)=2$, so the second case applies.
? Sebuah resonator punya $Q=50$. Berapa penguatannya di $\omega_0$? ¦ A resonator has $Q=50$. What is its gain at $\omega_0$?
+ 50
- 100
- 25
- $\sqrt{50}$
^ Penguatan di $\omega_0$ adalah $\frac1{2\zeta}=Q$. ¦ The gain at $\omega_0$ is $\frac1{2\zeta}=Q$.
? Dua nada 440 Hz dan 443 Hz dibunyikan bersama. Berapa kali per detik bunyinya menjadi keras? ¦ Two tones of 440 Hz and 443 Hz sound together. How many times per second does the sound become loud?
+ 3
- 1.5
- 6
- 441.5
^ Selubungnya sebuah kosinus dengan setengah selisihnya, dan ia mencapai besar maksimumnya dua kali per periode. ¦ The envelope is a cosine at half the difference, and it reaches its greatest size twice per period.
? Berapa keterlambatan simpangan $y$ terhadap gayanya di $\omega=\omega_0$? ¦ By how much does the displacement $y$ lag the force at $\omega=\omega_0$?
+ $90°$
- $0°$
- $180°$
- Itu bergantung pada $\zeta$ ¦ It depends on $\zeta$
^ $P(i\omega_0)=2i\zeta\omega_0^2$ imajiner murni, jadi sudutnya $90°$ untuk setiap $\zeta$. ¦ $P(i\omega_0)=2i\zeta\omega_0^2$ is purely imaginary, so its angle is $90°$ for every $\zeta$.
? $\zeta=0.8$. Di frekuensi $\omega>0$ yang mana amplitudonya punya puncak? ¦ $\zeta=0.8$. At which frequency $\omega>0$ does the amplitude have a peak?
+ Tidak ada puncak ¦ There is no peak
- $0.6\omega_0$
- $\omega_0$
- $0.8\omega_0$
^ Puncak hanya ada kalau $\zeta<\frac1{\sqrt2}=0.707$. ¦ There is a peak only if $\zeta<\frac1{\sqrt2}=0.707$.
`),
lesson('pd-deret', 'pd-dua', 'Deret Fourier untuk persamaan diferensial ¦ Fourier series for differential equations', 'Bab ini menjelaskan cara memecah masukan periodik apa pun menjadi sinus, menjawab setiap sinus dengan satu pembagian, dan memakai cara yang sama untuk panas dan senar. ¦ This chapter explains how to split any periodic input into sines, answer each sine with one division, and use the same method for heat and for strings.', String.raw`
. Kita sudah bisa menjawab [masukan sinus](#/math/lessons/pd-resonansi) dengan satu pembagian. Tetapi mesin, jantung dan jam memberi masukan yang berulang tanpa berbentuk sinus. Karena persamaannya linear, kita bisa memecah masukan itu menjadi sinus-sinus, menjawab masing-masing, lalu menjumlahkan jawabannya. ¦ We can already answer a [sinusoidal input](#/math/lessons/pd-resonansi) with one division. But engines, hearts and clocks give inputs that repeat without being sines. Because the equation is linear, we can split such an input into sines, answer each one, and add the answers.
. [Deret Fourier](#/signals/lessons/deret-fourier) juga dibahas di jalur sinyal. Asal-usulnya ada di sini: Fourier memakainya untuk menghitung panas di dalam benda padat. Supaya rumusnya singkat, periodenya di bab ini selalu $2\pi$. ¦ [Fourier series](#/signals/lessons/deret-fourier) are also treated in the signals track. Their origin is here: Fourier used them to compute heat inside solids. To keep the formulas short, the period in this chapter is always $2\pi$.
: Deret Fourier ¦ Fourier series :: sebuah fungsi $f$ dengan periode $2\pi$ yang ditulis sebagai jumlah kosinus dan sinus. Suku dengan $n$ disebut **harmonik ke-$n$**, dan $a_n$, $b_n$ disebut **koefisiennya**. ¦ a function $f$ of period $2\pi$ written as a sum of cosines and sines. The term with $n$ is called the **$n$-th harmonic**, and $a_n$, $b_n$ are called its **coefficients**.
= f(t)=\frac{a_0}2+\sum_{n\ge1}\left(a_n\cos nt+b_n\sin nt\right)
= a_n=\frac1\pi\int_{-\pi}^\pi f\cos nt\,dt,\qquad b_n=\frac1\pi\int_{-\pi}^\pi f\sin nt\,dt
# Ortogonalitas, lewat persamaan diferensial ¦ Orthogonality, through a differential equation
. Mengapa koefisiennya diberikan oleh integral-integral itu? Kalau kita mengalikan seluruh deret dengan $\sin nt$ lalu mengintegralkan, semua suku lain harus hilang. Sifat itu disebut **ortogonalitas**, karena integral dari hasil kali berperan seperti [hasil kali titik](#/math/lessons/la-proyeksi) dua vektor. ¦ Why are the coefficients given by those integrals? If we multiply the whole series by $\sin nt$ and integrate, all other terms must vanish. That property is called **orthogonality**, because the integral of a product plays the part of the [dot product](#/math/lessons/la-proyeksi) of two vectors.
{! $\int_0^\pi\sin mx\sin nx\,dx=0$ untuk $m\ne n$, dan $\frac\pi2$ untuk $m=n$. ¦ $\int_0^\pi\sin mx\sin nx\,dx=0$ for $m\ne n$, and $\frac\pi2$ for $m=n$.
. **Asumsi:** $m$ dan $n$ bilangan bulat positif. Dari $u=\sin mx$ dan $v=\sin nx$ kita hanya memakai $u''=-m^2u$, $v''=-n^2v$, dan bahwa keduanya nol di kedua ujung. ¦ **Assumption:** $m$ and $n$ are positive integers. Of $u=\sin mx$ and $v=\sin nx$ we use only $u''=-m^2u$, $v''=-n^2v$, and that both are zero at both ends.
. **Langkah 1: sebuah integral yang nol.** $\int_0^\pi(u''v-uv'')\,dx=[u'v-uv']_0^\pi=0$, karena $u$ dan $v$ nol di ujungnya. ¦ **Step 1: an integral that is zero.** $\int_0^\pi(u''v-uv'')\,dx=[u'v-uv']_0^\pi=0$, because $u$ and $v$ are zero at the ends.
. **Langkah 2: pakai kedua persamaan itu.** Ruas kiri sama dengan $(n^2-m^2)\int_0^\pi uv\,dx$. Jadi untuk $m\ne n$ integral $uv$ nol. ¦ **Step 2: use the two equations.** The left side equals $(n^2-m^2)\int_0^\pi uv\,dx$. So for $m\ne n$ the integral of $uv$ is zero.
. **Langkah 3: $m=n$.** Rata-rata $\sin^2$ adalah $\frac12$, jadi integralnya $\frac\pi2$. $\blacksquare$ ¦ **Step 3: $m=n$.** The mean of $\sin^2$ is $\frac12$, so the integral is $\frac\pi2$. $\blacksquare$
. **Artinya.** $\frac{d^2}{dx^2}$ untuk fungsi yang nol di ujungnya berperan seperti sebuah [matriks simetris](#/math/lessons/la-simetris), dan sinus-sinus itu vektor eigennya. ¦ **What it means.** $\frac{d^2}{dx^2}$ for functions that are zero at the ends plays the part of a [symmetric matrix](#/math/lessons/la-simetris), and the sines are its eigenvectors.
. **Batas berlakunya:** kalau syarat di ujungnya lain, nilai $m$ yang boleh berubah juga. Bukti yang sama masih berlaku, misalnya untuk senar yang tebalnya tidak rata, tetapi fungsinya bukan sinus lagi. ¦ **Where it stops:** if the condition at the ends is different, the allowed values of $m$ change as well. The same proof still works, for example for a string of uneven thickness, but the functions are no longer sines.
}
. Dalam praktik kita hanya memakai beberapa suku. Berapa banyak yang dibutuhkan? Itu bergantung pada seberapa cepat koefisiennya mengecil, dan itu ditentukan oleh kemulusan fungsinya. Buktinya paling singkat dengan bentuk kompleks: $f=\sum_nc_ne^{int}$, dengan $c_n=\frac1{2\pi}\int_{-\pi}^\pi fe^{-int}\,dt$. ¦ In practice we use only a few terms. How many are needed? That depends on how fast the coefficients shrink, and this is decided by how smooth the function is. The proof is shortest in the complex form: $f=\sum_nc_ne^{int}$, with $c_n=\frac1{2\pi}\int_{-\pi}^\pi fe^{-int}\,dt$.
{! Kalau $f$ periodik dan punya $k$ turunan yang kontinu, $|c_n|\le\frac C{n^k}$ untuk sebuah konstanta $C$. ¦ If $f$ is periodic and has $k$ continuous derivatives, $|c_n|\le\frac C{n^k}$ for some constant $C$.
. **Asumsi:** $f$ dan turunan-turunannya sampai $f^{(k)}$ kontinu dan periodik. ¦ **Assumption:** $f$ and its derivatives up to $f^{(k)}$ are continuous and periodic.
. **Langkah 1: satu turunan.** Integralkan $c_n(f')$ secara parsial. Suku batasnya hilang karena $f$ periodik, jadi $c_n(f')=in\,c_n(f)$. ¦ **Step 1: one derivative.** Integrate $c_n(f')$ by parts. The boundary term vanishes because $f$ is periodic, so $c_n(f')=in\,c_n(f)$.
. **Langkah 2: ulangi $k$ kali.** $|c_n(f)|=\frac{|c_n(f^{(k)})|}{n^k}\le\frac{\max|f^{(k)}|}{n^k}$. $\blacksquare$ ¦ **Step 2: repeat $k$ times.** $|c_n(f)|=\frac{|c_n(f^{(k)})|}{n^k}\le\frac{\max|f^{(k)}|}{n^k}$ then. $\blacksquare$
. **Artinya.** Fungsi yang mulus membutuhkan sedikit suku. Sebuah lompatan memberi koefisien yang hanya turun seperti $\frac1n$ (gelombang kotak), dan sebuah patahan memberi $\frac1{n^2}$ (gelombang segitiga). ¦ **What it means.** A smooth function needs few terms. A jump gives coefficients that fall only like $\frac1n$ (a square wave), and a corner gives $\frac1{n^2}$ (a triangle wave).
. **Batas berlakunya:** ini batas atas. Untuk $n$ tertentu koefisiennya bisa lebih kecil, bahkan nol. ¦ **Where it stops:** this is an upper bound. For particular $n$ a coefficient can be smaller, or even zero.
}
# Masukan periodik ¦ Periodic inputs
. Dalam contoh berikut $\operatorname{sq}(t)$ adalah **gelombang kotak** dengan periode $2\pi$: $+1$ selama setengah periode pertama dan $-1$ selama setengah yang kedua. ¦ In the next example $\operatorname{sq}(t)$ is a **square wave** of period $2\pi$: $+1$ during the first half of the period and $-1$ during the second.
{= Cari penyelesaian periodik dari $x''+10x=\operatorname{sq}(t)$. ¦ Find the periodic solution of $x''+10x=\operatorname{sq}(t)$.
. **Pecah masukannya.** $\operatorname{sq}(t)=\frac4\pi\left(\sin t+\frac13\sin3t+\frac15\sin5t+\dots\right)$, dengan hanya $n$ yang ganjil. ¦ **Split the input.** $\operatorname{sq}(t)=\frac4\pi\left(\sin t+\frac13\sin3t+\frac15\sin5t+\dots\right)$, with odd $n$ only.
. **Jawab setiap suku.** Untuk $\sin nt$ pembaginya $P(in)=10-n^2$. Jadi ¦ **Answer each term.** For $\sin nt$ the divisor is $P(in)=10-n^2$. So
= x=\frac4\pi\left(\frac{\sin t}{9}+\frac{\sin3t}{3\cdot1}+\frac{\sin5t}{5\cdot(-15)}+\dots\right)
. **Amplitudonya.** Untuk $n=1$, 3 dan 5 amplitudonya 0.141, **0.424** dan 0.017. ¦ **The amplitudes.** For $n=1$, 3 and 5 the amplitudes are 0.141, **0.424** and 0.017.
. **Artinya.** Masukannya sebagian besar $\sin t$, tetapi keluarannya berayun tiga kali lebih cepat. Sistemnya memilih harmonik yang dekat dengan frekuensi alaminya, $\sqrt{10}=3.16$. Dengan cara yang sama sebuah radio memilih satu stasiun. ¦ **What it means.** The input is mostly $\sin t$, but the output swings three times as fast. The system picks the harmonic close to its natural frequency, $\sqrt{10}=3.16$. In the same way a radio picks one station.
}
& pd-saring Solusi periodik $x''+0.1x'+\omega_0^2x=\operatorname{sq}(t)$ (dikali $\omega_0^2$). Cari resonansinya di $\omega_0=1,3,5$. ¦ The periodic solution of $x''+0.1x'+\omega_0^2x=\operatorname{sq}(t)$ (times $\omega_0^2$). Find its resonances at $\omega_0=1,3,5$.
# Persamaan panas ¦ The heat equation
. Sekarang soal yang dipecahkan Fourier sendiri. Sebuah batang terletak dari $x=0$ sampai $x=\pi$, dan suhunya $u(x,t)$ bergantung pada tempat dan waktu. Panas mengalir dari yang panas ke yang dingin, jadi sebuah titik mendingin kalau ia lebih panas daripada rata-rata tetangganya, yaitu kalau grafiknya di sana melengkung ke bawah. Dalam satuan yang cocok: ¦ Now the problem that Fourier himself solved. A bar lies from $x=0$ to $x=\pi$, and its temperature $u(x,t)$ depends on place and time. Heat flows from hot to cold, so a point cools if it is hotter than the average of its neighbours, that is if the graph is curved downwards there. In suitable units:
= u_t=u_{xx}
. Di sini $u_t$ adalah [turunan parsial](#/math/lessons/mv-parsial) terhadap waktu, dan $u_{xx}$ turunan parsial kedua terhadap tempat. Kedua ujung batang dijaga pada 0°. ¦ Here $u_t$ is the [partial derivative](#/math/lessons/mv-parsial) with respect to time, and $u_{xx}$ the second partial derivative with respect to place. Both ends of the bar are kept at 0°.
. Coba $u=T(t)\sin nx$, yang memang nol di kedua ujung. Maka $T'=-n^2T$, jadi setiap sinus hanya meluruh, dengan lajunya sendiri. Bentuk awal apa pun dipecah menjadi sinus dengan koefisien $b_n$, dan ¦ Try $u=T(t)\sin nx$, which is indeed zero at both ends. Then $T'=-n^2T$, so every sine simply decays, at its own rate. Any initial shape is split into sines with coefficients $b_n$, and
= u(x,t)=\sum_nb_ne^{-n^2t}\sin nx
{= Seluruh batang mulai dari 100°, dan mulai $t=0$ ujung-ujungnya dijaga pada 0°. Berapa suhu di tengahnya pada $t=1$? ¦ The whole bar starts at 100°, and from $t=0$ on its ends are kept at 0°. What is the temperature of its middle at $t=1$?
. **Koefisiennya.** $b_n=\frac2\pi\int_0^\pi100\sin nx\,dx=\frac{400}{\pi n}$ untuk $n$ ganjil, dan 0 untuk $n$ genap. ¦ **The coefficients.** $b_n=\frac2\pi\int_0^\pi100\sin nx\,dx=\frac{400}{\pi n}$ for odd $n$, and 0 for even $n$.
. **Di tengah.** Untuk $x=\frac\pi2$ nilai $\sin nx$ berselang-seling 1 dan $-1$. Jadi $u=\frac{400}\pi\left(e^{-1}-\frac{e^{-9}}3+\dots\right)=46.8°$. ¦ **In the middle.** For $x=\frac\pi2$ the values of $\sin nx$ alternate between 1 and $-1$. So $u=\frac{400}\pi\left(e^{-1}-\frac{e^{-9}}3+\dots\right)=46.8°$.
. **Artinya.** Suku kedua sudah tidak terlihat. Bentuk awal apa pun dengan cepat menjadi satu sinus. ¦ **What it means.** The second term can no longer be seen. Any initial shape quickly becomes a single sine.
}
# Ringkasan ¦ Summary
| Lambang ¦ Symbol | Artinya ¦ Meaning |
| $a_n$, $b_n$ | Koefisien kosinus dan sinus harmonik ke-$n$ ¦ Cosine and sine coefficients of harmonic $n$ |
| $\int_0^\pi\sin mx\sin nx\,dx$ | 0 kalau $m\ne n$, $\frac\pi2$ kalau $m=n$ ¦ 0 if $m\ne n$, $\frac\pi2$ if $m=n$ |
| $\frac1n$, $\frac1{n^2}$ | Koefisien untuk lompatan dan patahan ¦ Coefficients for a jump and for a corner |
| $P(in)$ | Pembagi untuk harmonik ke-$n$ ¦ Divisor for harmonic $n$ |
| $e^{-n^2t}\sin nx$ | Satu bagian dari penyelesaian persamaan panas ¦ One part of a solution of the heat equation |
# Tantangan ¦ Challenges
{ **Kapan ada penyelesaian periodik?** Fungsi $f$ punya periode $2\pi$. Kapan $x''+9x=f(t)$ punya penyelesaian dengan periode $2\pi$? ¦ **When is there a periodic solution?** The function $f$ has period $2\pi$. When does $x''+9x=f(t)$ have a solution of period $2\pi$?
. **Bandingkan koefisiennya.** Tulis $X_n$ dan $F_n$ untuk koefisien kompleks $x$ dan $f$. Maka $(9-n^2)X_n=F_n$. Untuk $n\ne\pm3$ kita selalu bisa membagi. Untuk $n=\pm3$ ruas kirinya nol, jadi harus $F_{\pm3}=0$. ¦ **Compare the coefficients.** Write $X_n$ and $F_n$ for the complex coefficients of $x$ and $f$. Then $(9-n^2)X_n=F_n$. For $n\ne\pm3$ we can always divide. For $n=\pm3$ the left side is zero, so $F_{\pm3}=0$ is needed.
. **Jumlah penyelesaiannya.** Kalau syarat itu dipenuhi, ada tak hingga banyak penyelesaian, karena $A\cos3t+B\sin3t$ boleh ditambahkan. Ini sama seperti $A\vec x=\vec b$ dengan matriks yang singular. $\blacksquare$ ¦ **How many there are.** If that condition holds, there are infinitely many solutions, because any $A\cos3t+B\sin3t$ may be added. This is just like $A\vec x=\vec b$ with a singular matrix. $\blacksquare$
}
{ **Jumlah dari sebuah segitiga.** Fungsi $|t|$ di $[-\pi,\pi]$, diulang dengan periode $2\pi$, adalah gelombang segitiga. Pakai deretnya untuk mencari jumlah $\frac1{n^2}$ untuk semua $n$ ganjil, lalu $S=\sum_{n\ge1}\frac1{n^2}$. ¦ **A sum from a triangle.** The function $|t|$ on $[-\pi,\pi]$, repeated with period $2\pi$, is a triangle wave. Use its series to find the sum of $\frac1{n^2}$ over all odd $n$, and then $S=\sum_{n\ge1}\frac1{n^2}$.
. **Deretnya.** $a_0=\pi$ dan $a_n=\frac2\pi\int_0^\pi t\cos nt\,dt=\frac{2\left((-1)^n-1\right)}{\pi n^2}$. Jadi hanya $n$ ganjil yang tersisa, dan $|t|=\frac\pi2-\frac4\pi\left(\cos t+\frac{\cos3t}9+\frac{\cos5t}{25}+\dots\right)$. ¦ **The series.** $a_0=\pi$ and $a_n=\frac2\pi\int_0^\pi t\cos nt\,dt=\frac{2\left((-1)^n-1\right)}{\pi n^2}$. So only odd $n$ remain, and $|t|=\frac\pi2-\frac4\pi\left(\cos t+\frac{\cos3t}9+\frac{\cos5t}{25}+\dots\right)$.
. **Masukkan $t=0$.** Ruas kirinya 0, jadi jumlah untuk $n$ ganjil $\frac{\pi^2}8$. ¦ **Put $t=0$.** The left side is 0, so the sum over odd $n$ is $\frac{\pi^2}8$.
. **Semua $n$.** Bagian yang genap adalah $\sum\frac1{(2m)^2}=\frac S4$. Jadi $\frac34S=\frac{\pi^2}8$, dan $S=\frac{\pi^2}6$. $\blacksquare$ ¦ **All $n$.** The even part is $\sum\frac1{(2m)^2}=\frac S4$. So $\frac34S=\frac{\pi^2}8$, and $S=\frac{\pi^2}6$. $\blacksquare$
}
{ **Senar yang dipetik.** Simpangan $u(x,t)$ sebuah senar sepanjang $\pi$ dengan ujung yang tetap memenuhi $u_{tt}=u_{xx}$. Senar itu dipetik tepat di tengah: ia ditarik menjadi segitiga lalu dilepas. Harmonik mana yang tidak pernah berbunyi? Bagaimana kalau ia dipetik di $x=\frac\pi3$? ¦ **A plucked string.** The displacement $u(x,t)$ of a string of length $\pi$ with fixed ends satisfies $u_{tt}=u_{xx}$. The string is plucked exactly in the middle: it is pulled into a triangle and released. Which harmonics never sound? And what if it is plucked at $x=\frac\pi3$?
. **Koefisien bentuk awalnya.** Bentuk itu sebuah segitiga dengan puncak di $x=p$. Dua kali integral parsial memberi $b_n$ yang sebanding dengan $\frac{\sin np}{n^2}$. ¦ **Coefficients of the initial shape.** The shape is a triangle with its corner at $x=p$. Integrating by parts twice gives $b_n$ proportional to $\frac{\sin np}{n^2}$.
. **Yang hilang.** Untuk $p=\frac\pi2$ semua $n$ genap hilang. Untuk $p=\frac\pi3$ yang hilang $n=3,6,9,\dots$ ¦ **What is missing.** For $p=\frac\pi2$ all even $n$ vanish. For $p=\frac\pi3$ the missing ones are $n=3,6,9,\dots$
. **Mereka tetap hilang.** Setiap harmonik bergetar sendiri seperti $\cos nt\sin nx$, jadi yang nol tetap nol. Karena itu gitar dipetik di dekat ujungnya kalau kita ingin bunyi yang kaya akan harmonik. $\blacksquare$ ¦ **They stay missing.** Every harmonic vibrates on its own as $\cos nt\sin nx$, so a zero stays zero. That is why a guitar is plucked near its end when we want a sound rich in harmonics. $\blacksquare$
}
? $f$ sebuah fungsi ganjil dengan periode $2\pi$. Koefisien mana yang nol? ¦ $f$ is an odd function of period $2\pi$. Which coefficients are zero?
+ Semua $a_n$ ¦ All $a_n$
- Semua $b_n$ ¦ All $b_n$
- Semua yang $n$-nya genap ¦ All those with even $n$
- Hanya $a_0$ ¦ Only $a_0$
^ $f\cos nt$ ganjil, jadi integralnya dari $-\pi$ sampai $\pi$ nol. ¦ $f\cos nt$ is odd, so its integral from $-\pi$ to $\pi$ is zero.
? Seperti apa koefisien sebuah gelombang segitiga turun untuk $n$ yang besar? ¦ How do the coefficients of a triangle wave fall for large $n$?
+ $\frac1{n^2}$
- $\frac1n$
- $\frac1{n^3}$
- $e^{-n}$
^ Fungsinya kontinu, tetapi turunannya melompat. ¦ The function is continuous, but its derivative jumps.
? Harmonik mana yang terbesar di keluaran $x''+16.1x=\operatorname{sq}(t)$? ¦ Which harmonic is largest in the output of $x''+16.1x=\operatorname{sq}(t)$?
+ $n=1$
- $n=4$
- $n=3$
- $n=5$
^ $n=4$ tidak ada di gelombang kotak. Dari yang ada, $\frac1{15.1}=0.066$ untuk $n=1$ lebih besar daripada $\frac1{3\cdot7.1}=0.047$ untuk $n=3$. ¦ A square wave has no $n=4$. Of those present, $\frac1{15.1}=0.066$ for $n=1$ is larger than $\frac1{3\cdot7.1}=0.047$ for $n=3$.
? Berapa kali lebih besar laju peluruhan harmonik ke-5 daripada harmonik pertama di persamaan panas? ¦ By what factor is the decay rate of harmonic 5 larger than that of the first in the heat equation?
+ 25
- 5
- 10
- $e^5$
^ Harmonik ke-$n$ meluruh seperti $e^{-n^2t}$. ¦ Harmonic $n$ decays like $e^{-n^2t}$.
? Apa deret Fourier dari $\sin^2t$? ¦ What is the Fourier series of $\sin^2t$?
+ $\frac12-\frac12\cos2t$
- $\sin2t$
- $\frac12\sin t$
- $\frac12+\frac12\cos2t$
^ Rumus sudut ganda langsung memberi deretnya, dan ia hanya punya dua suku. ¦ The double-angle formula gives the series directly, and it has only two terms.
? $x''+4x=\sin t+\sin3t$. Apakah penyelesaiannya terbatas? ¦ $x''+4x=\sin t+\sin3t$. Is its solution bounded?
+ Ya, karena tidak ada suku dengan $n=2$ ¦ Yes, because there is no term with $n=2$
- Tidak, karena ia selalu beresonansi ¦ No, because it always resonates
- Tidak, karena tidak ada redaman ¦ No, because there is no damping
- Hanya kalau ia mulai dari diam ¦ Only if it starts at rest
^ Pembaginya $4-1$ dan $4-9$, dan keduanya bukan nol. ¦ The divisors are $4-1$ and $4-9$, and neither is zero.
`),

lesson('pd-impuls', 'pd-dua', 'Fungsi tangga dan delta ¦ Step and delta functions', 'Bab ini menjelaskan cara menuliskan sebuah pukulan yang sangat singkat dengan fungsi delta, dan apa akibatnya untuk sebuah sistem yang mula-mula diam. ¦ This chapter explains how to describe a very short blow with the delta function, and what it does to a system that is at rest at first.', String.raw`
. Sebuah palu mengenai lonceng. Selama sekejap gayanya besar sekali, lalu tidak ada apa-apa lagi. Kita tidak tahu bentuk gaya itu, dan ternyata itu tidak penting. Yang menentukan akibatnya hanyalah luas di bawah grafiknya, yaitu [impuls](#/physics/lessons/fi-momentum) $\int F\,dt$. ¦ A hammer strikes a bell. For an instant the force is huge, and then there is nothing any more. We do not know the shape of that force, and it turns out not to matter. What decides the effect is only the area under its graph, the [impulse](#/physics/lessons/fi-momentum) $\int F\,dt$.
. Di bab ini kita mencari cara menulis "sebuah pukulan dengan luas 1 di waktu $t=0$" supaya bisa dimasukkan ke dalam sebuah persamaan diferensial. ¦ In this chapter we look for a way to write "a blow of area 1 at time $t=0$" so that it can be put into a differential equation.
: Fungsi tangga $u(t)$ ¦ Step function $u(t)$ :: 0 untuk $t<0$ dan 1 untuk $t>0$. Itu masukan dari sebuah saklar yang ditutup di $t=0$. ¦ 0 for $t<0$ and 1 for $t>0$. It is the input from a switch closed at $t=0$.
: Pulsa $\delta_\epsilon(t)$ ¦ The pulse $\delta_\epsilon(t)$ :: $\frac1\epsilon$ untuk $0<t<\epsilon$ dan 0 di luar itu. Luasnya selalu 1, sekecil apa pun $\epsilon$. ¦ $\frac1\epsilon$ for $0<t<\epsilon$ and 0 outside. Its area is always 1, however small $\epsilon$ is.
: Delta $\delta(t)$ ¦ The delta $\delta(t)$ :: apa yang didapat dari $\delta_\epsilon$ di limit $\epsilon\to0$. Ia ditentukan oleh aturan $\int\delta(t)f(t)\,dt=f(0)$ untuk setiap fungsi $f$ yang kontinu. ¦ what is obtained from $\delta_\epsilon$ in the limit $\epsilon\to0$. It is defined by the rule $\int\delta(t)f(t)\,dt=f(0)$ for every continuous function $f$.
# Delta lewat luasnya ¦ The delta through its area
. Aturan itu bukan tebakan. Kita membuktikannya untuk pulsa yang singkat, dan sekaligus melihat seberapa besar kesalahannya kalau pulsanya tidak sesingkat itu. ¦ That rule is not a guess. We prove it for a short pulse, and at the same time see how large the error is if the pulse is not that short.
{! Untuk $f$ yang kontinu, $\int\delta_\epsilon(t)f(t)\,dt\to f(0)$ kalau $\epsilon\to0$. Kalau $|f'|\le M$, galatnya paling besar $\frac{M\epsilon}2$. ¦ For continuous $f$, $\int\delta_\epsilon(t)f(t)\,dt\to f(0)$ as $\epsilon\to0$. If $|f'|\le M$, the error is at most $\frac{M\epsilon}2$.
. **Asumsi:** $f$ kontinu di sekitar 0. ¦ **Assumption:** $f$ is continuous near 0.
. **Langkah 1: baca sebagai rata-rata.** Integralnya $\frac1\epsilon\int_0^\epsilon f\,dt$, yaitu [rata-rata](#/math/lessons/ka-integral) $f$ di selang $[0,\epsilon]$. Karena $f$ kontinu, itu menuju $f(0)$. ¦ **Step 1: read it as a mean.** The integral is $\frac1\epsilon\int_0^\epsilon f\,dt$, the [mean](#/math/lessons/ka-integral) of $f$ over the interval $[0,\epsilon]$. As $f$ is continuous, this tends to $f(0)$.
. **Langkah 2: galatnya.** Karena $|f(t)-f(0)|\le Mt$, selisihnya paling besar $\frac1\epsilon\int_0^\epsilon Mt\,dt=\frac{M\epsilon}2$. $\blacksquare$ ¦ **Step 2: the error.** As $|f(t)-f(0)|\le Mt$, the difference is at most $\frac1\epsilon\int_0^\epsilon Mt\,dt=\frac{M\epsilon}2$. $\blacksquare$
. **Artinya.** Bentuk pulsanya tidak penting selama ia jauh lebih singkat daripada waktu yang dibutuhkan $f$ untuk berubah. ¦ **What it means.** The shape of the pulse does not matter as long as it is much shorter than the time $f$ takes to change.
. **Batas berlakunya:** $\delta$ sendiri bukan fungsi biasa. Ia hanya punya arti di dalam sebuah integral, dan $\delta(t)^2$ tidak punya arti sama sekali. ¦ **Where it stops:** $\delta$ itself is not an ordinary function. It has a meaning only inside an integral, and $\delta(t)^2$ has no meaning at all.
}
. Fungsi tangga melompat dari 0 ke 1 dalam waktu nol. Kemiringannya di sana "tak hingga", dan luas di bawah kemiringan itu harus 1. Itu persis gambaran $\delta$. ¦ The step function jumps from 0 to 1 in no time. Its slope there is "infinite", and the area under that slope must be 1. That is exactly the picture of $\delta$.
{! Turunan fungsi tangga adalah delta: $u'=\delta$. ¦ The derivative of the step function is the delta: $u'=\delta$.
. **Asumsi:** kita memakai turunan yang diperluas. Untuk fungsi $g$ yang tidak mulus, $g'$ didefinisikan oleh integral parsial: $\int g'\varphi\,dt=-\int g\varphi'\,dt$ untuk semua fungsi $\varphi$ yang mulus dan nol di luar suatu selang yang terbatas. ¦ **Assumption:** we use the generalised derivative. For a function $g$ that is not smooth, $g'$ is defined by integration by parts: $\int g'\varphi\,dt=-\int g\varphi'\,dt$ for all smooth functions $\varphi$ that are zero outside some bounded interval.
. **Langkah 1: masukkan $g=u$.** $-\int u\varphi'\,dt=-\int_0^\infty\varphi'\,dt=\varphi(0)$. ¦ **Step 1: put $g=u$.** $-\int u\varphi'\,dt=-\int_0^\infty\varphi'\,dt=\varphi(0)$.
. **Langkah 2: bandingkan.** Itu sama dengan $\int\delta\varphi\,dt$, untuk setiap $\varphi$. $\blacksquare$ ¦ **Step 2: compare.** That equals $\int\delta\varphi\,dt$, for every $\varphi$. $\blacksquare$
. **Artinya.** Fungsi yang melompat setinggi $J$ di $t=a$ punya turunan biasanya ditambah $J\,\delta(t-a)$. ¦ **What it means.** A function that jumps by $J$ at $t=a$ has as its derivative the ordinary one plus $J\,\delta(t-a)$.
. **Batas berlakunya:** aturan ini untuk persamaan yang **linear**. Hasil kali $u\cdot\delta$ tidak tertentu: nilainya bergantung pada cara kedua limitnya diambil. ¦ **Where it stops:** this rule is for **linear** equations. The product $u\cdot\delta$ is not determined: its value depends on how the two limits are taken.
}
# Apa yang dilakukan pukulan ¦ What a blow does
. Ambil sebuah sistem berorde dua yang mula-mula diam dan dipukul di $t=0$: $my''+cy'+ky=A\,\delta(t)$, dengan $A$ besar impulsnya. ¦ Take a second-order system that is at rest and is struck at $t=0$: $my''+cy'+ky=A\,\delta(t)$, with $A$ the size of the impulse.
. Kalau $y$ sendiri melompat, $y'$ akan memuat sebuah $\delta$, dan $y''$ turunan dari $\delta$, yang tidak ada di ruas kanan. Jadi $y$ tidak melompat. Yang melompat adalah kecepatannya $y'$: $my''$ harus menghasilkan $A\,\delta$, jadi $y'$ melompat sebesar $\frac Am$. Sesudah itu ruas kanan nol, dan sistemnya bergerak bebas. ¦ If $y$ itself jumped, $y'$ would contain a $\delta$, and $y''$ the derivative of a $\delta$, which is not on the right side. So $y$ does not jump. What jumps is the velocity $y'$: $my''$ must produce $A\,\delta$, so $y'$ jumps by $\frac Am$. After that the right side is zero, and the system moves freely.
: Respons impuls $w(t)$ ¦ Impulse response $w(t)$ :: gerak sebuah sistem yang mula-mula diam, sesudah masukan $\delta(t)$. Untuk orde $n$ dengan koefisien tertinggi $a_n$, ia mulai dengan $w^{(n-1)}(0^+)=\frac1{a_n}$, dan semua turunan yang lebih rendah nol. $0^+$ berarti "tepat sesudah 0". ¦ the motion of a system that starts at rest, after the input $\delta(t)$. For order $n$ with highest coefficient $a_n$, it starts with $w^{(n-1)}(0^+)=\frac1{a_n}$, and all lower derivatives are zero. $0^+$ means "just after 0".
{= Sebuah massa 2 kg pada pegas 8 N/m, tanpa redaman, dipukul dengan impuls 3 N·s. Bagaimana ia bergerak? ¦ A mass of 2 kg on a spring of 8 N/m, without damping, is struck with an impulse of 3 N·s. How does it move?
. **Sesudah pukulan.** $y(0)=0$ dan $y'(0^+)=\frac32$ m/s. ¦ **After the blow.** $y(0)=0$ and $y'(0^+)=\frac32$ m/s.
. **Gerak bebasnya.** $\omega_0=\sqrt{\frac82}=2$ rad/s, jadi $y=\frac{1.5}2\sin2t=0.75\sin2t$ m. ¦ **The free motion.** $\omega_0=\sqrt{\frac82}=2$ rad/s, so $y=\frac{1.5}2\sin2t=0.75\sin2t$ m.
}
& pd-pulsa Pulsa berluas 1 selama $\epsilon$ pada $y''+0.4y'+4y$. Bentuk responsnya hampir tidak berubah selama $\epsilon$ jauh lebih pendek dari satu ayunan. ¦ A pulse of area 1 lasting $\epsilon$ on $y''+0.4y'+4y$. The response hardly changes as long as $\epsilon$ is much shorter than one swing.
{= Seorang pasien mendapat suntikan 100 mg obat setiap 8 jam. Tubuhnya membuang obat itu dengan laju $k=0.1$ per jam. Berapa jumlah tertinggi dan terendah di tubuhnya sesudah waktu yang lama? ¦ A patient receives an injection of 100 mg of a medicine every 8 hours. The body removes it at a rate of $k=0.1$ per hour. What are the highest and lowest amounts in the body after a long time?
. **Susun persamaannya.** $y'+ky=100\sum_n\delta(t-8n)$. Di sistem berorde satu $y$ sendiri yang melompat, 100 mg di setiap suntikan. Di antaranya $y$ meluruh seperti $e^{-kt}$. ¦ **Set up the equation.** $y'+ky=100\sum_n\delta(t-8n)$. In a first-order system $y$ itself jumps, by 100 mg at every injection. In between $y$ decays like $e^{-kt}$.
. **Keadaan tunaknya.** Sebut $M$ jumlah tepat sesudah suntikan. Delapan jam kemudian tersisa $Me^{-0.8}$, lalu ditambah 100, dan hasilnya harus $M$ lagi. ¦ **The steady state.** Call $M$ the amount just after an injection. Eight hours later $Me^{-0.8}$ is left, then 100 is added, and the result must be $M$ again.
. **Hasilnya** $M=\frac{100}{1-e^{-0.8}}=181.6$ mg, dan yang terendah, tepat sebelum suntikan, $81.6$ mg. ¦ **The result** is $M=\frac{100}{1-e^{-0.8}}=181.6$ mg, and the lowest, just before an injection, is $81.6$ mg.
}
# Tangga dan impuls ¦ Step and impulse
. Sebuah pukulan yang benar-benar singkat sulit dibuat di laboratorium, tetapi menutup saklar mudah. Untungnya yang satu bisa dihitung dari yang lain. Persamaannya linear dengan koefisien konstan, jadi menurunkan masukan berarti menurunkan keluaran juga. Karena $u'=\delta$, respons impuls adalah **turunan** dari respons terhadap $u(t)$, yang disebut **respons tangga**. ¦ A really short blow is hard to make in the laboratory, but closing a switch is easy. Fortunately one can be computed from the other. The equation is linear with constant coefficients, so differentiating the input differentiates the output as well. Since $u'=\delta$, the impulse response is the **derivative** of the response to $u(t)$, which is called the **step response**.
# Ringkasan ¦ Summary
| Lambang ¦ Symbol | Artinya ¦ Meaning |
| $u(t)$ | Fungsi tangga: 0, lalu 1 mulai $t=0$ ¦ Step function: 0, then 1 from $t=0$ |
| $\delta(t)$ | Pukulan dengan luas 1 di $t=0$ ¦ Blow of area 1 at $t=0$ |
| $\int\delta(t-a)f(t)\,dt=f(a)$ | Aturan yang menentukan delta ¦ Rule that defines the delta |
| $u'=\delta$ | Turunan sebuah lompatan ¦ Derivative of a jump |
| $w(t)$ | Respons impuls, dari diam ¦ Impulse response, from rest |
# Tantangan ¦ Challenges
{ **Menghentikan ayunan.** Sebuah sistem $y''+y=\delta(t)$ mula-mula diam. Kapan dan sebesar apa pukulan kedua harus diberikan supaya ia berhenti sama sekali? ¦ **Stopping a swing.** A system $y''+y=\delta(t)$ starts at rest. When, and how hard, must a second blow be struck to stop it completely?
. **Waktunya.** Sesudah pukulan pertama $y=\sin t$. Pukulan hanya mengubah kecepatan, jadi ia harus datang saat $y=0$, yaitu di $t=n\pi$. ¦ **When.** After the first blow $y=\sin t$. A blow changes only the velocity, so it must come when $y=0$, that is at $t=n\pi$.
. **Besarnya.** Di $t=\pi$ kecepatannya $-1$, jadi pukulannya $+1$, searah dengan yang pertama. Di $t=2\pi$ kecepatannya $+1$, jadi pukulannya $-1$. ¦ **How hard.** At $t=\pi$ the velocity is $-1$, so the blow is $+1$, in the same direction as the first. At $t=2\pi$ the velocity is $+1$, so the blow is $-1$.
. **Pemakaiannya.** Derek di pelabuhan memindahkan muatan tanpa ayunan dengan dua dorongan seperti ini. Teknik itu disebut input shaping. $\blacksquare$ ¦ **Its use.** Harbour cranes move their loads without swinging by means of two such pushes. The technique is called input shaping. $\blacksquare$
}
{ **Seberapa singkat itu singkat?** Sebuah pulsa dengan luas 1 yang berlangsung selama $\epsilon$ bekerja pada $y''+\omega^2y$ yang mula-mula diam. Buktikan bahwa amplitudo sesudahnya $\frac1\omega\left|\frac{\sin(\omega\epsilon/2)}{\omega\epsilon/2}\right|$. Kapan amplitudo itu **nol**? ¦ **How short is short?** A pulse of area 1 lasting a time $\epsilon$ acts on $y''+\omega^2y$, which starts at rest. Prove that the amplitude afterwards is $\frac1\omega\left|\frac{\sin(\omega\epsilon/2)}{\omega\epsilon/2}\right|$. When is that amplitude **zero**?
. **Jumlahkan pukulan-pukulan kecil.** Pukulan di waktu $s$ dengan luas $\frac{ds}\epsilon$ memberi $\frac1{\epsilon\omega}\sin\omega(t-s)\,ds$. Jadi untuk $t>\epsilon$ ¦ **Add up small blows.** A blow at time $s$ of area $\frac{ds}\epsilon$ gives $\frac1{\epsilon\omega}\sin\omega(t-s)\,ds$. So for $t>\epsilon$
= y=\frac1{\epsilon\omega}\int_0^\epsilon\sin\omega(t-s)\,ds=\frac{\cos\omega(t-\epsilon)-\cos\omega t}{\epsilon\omega^2}=\frac{2\sin\frac{\omega\epsilon}2\,\sin\omega\left(t-\frac\epsilon2\right)}{\epsilon\omega^2}
. **Nolnya.** Untuk $\omega\epsilon=2\pi$ amplitudonya nol: dorongan yang berlangsung tepat satu periode tidak meninggalkan apa pun. ¦ **Its zero.** For $\omega\epsilon=2\pi$ the amplitude is zero: a push that lasts exactly one period leaves nothing behind.
. **Yang singkat.** Untuk $\omega\epsilon=0.5$ selisihnya dengan delta yang ideal hanya 1.04%. $\blacksquare$ ¦ **A short one.** For $\omega\epsilon=0.5$ the difference from the ideal delta is only 1.04%. $\blacksquare$
}
{ **Kedua sisi.** Cari penyelesaian $y''-y=\delta(t)$ yang **terbatas** di seluruh garis real, untuk $t$ negatif maupun positif. ¦ **Both sides.** Find the solution of $y''-y=\delta(t)$ that is **bounded** on the whole real line, for negative as well as positive $t$.
. **Di luar 0.** Di sana $y''=y$, jadi yang terbatas adalah $Ae^{-t}$ di kanan dan $Be^t$ di kiri. ¦ **Away from 0.** There $y''=y$, so the bounded choices are $Ae^{-t}$ on the right and $Be^t$ on the left.
. **Di 0.** $y$ kontinu, jadi $A=B$. Turunannya harus melompat sebesar 1: $-A-A=1$. ¦ **At 0.** $y$ is continuous, so $A=B$. The derivative must jump by 1: $-A-A=1$.
. **Hasilnya** $y=-\frac12e^{-|t|}$. Bentuk ini muncul juga untuk potensial listrik di dalam sebuah logam dan untuk korelasi derau yang disaring. $\blacksquare$ ¦ **The result** is $y=-\frac12e^{-|t|}$. This shape also appears for the electric potential inside a metal and for the correlation of filtered noise. $\blacksquare$
}
? Berapa $\int_{-\infty}^\infty\delta(t-2)\,t^3\,dt$? ¦ What is $\int_{-\infty}^\infty\delta(t-2)\,t^3\,dt$?
+ 8
- 0
- 2
- 12
^ Delta itu mengambil nilai $t^3$ di $t=2$. ¦ That delta picks out the value of $t^3$ at $t=2$.
? $3y''+y=6\delta(t)$, mula-mula diam. Berapa $y'(0^+)$? ¦ $3y''+y=6\delta(t)$, at rest at first. What is $y'(0^+)$?
+ 2
- 6
- 18
- 0
^ Kecepatannya melompat sebesar $\frac Am=\frac63$. ¦ The velocity jumps by $\frac Am=\frac63$.
? Apa penyelesaian $y'+5y=\delta(t)$ yang mula-mula diam? ¦ What is the solution of $y'+5y=\delta(t)$ that starts at rest?
+ $e^{-5t}$ untuk $t>0$ ¦ $e^{-5t}$ for $t>0$
- $\frac15e^{-5t}$ untuk $t>0$ ¦ $\frac15e^{-5t}$ for $t>0$
- $1-e^{-5t}$ untuk $t>0$ ¦ $1-e^{-5t}$ for $t>0$
- $te^{-5t}$ untuk $t>0$ ¦ $te^{-5t}$ for $t>0$
^ Untuk orde satu $y$ sendiri yang melompat sebesar 1, lalu ia meluruh. ¦ For first order $y$ itself jumps by 1, and then it decays.
? Apa turunan kedua dari $|t|$, dalam arti yang diperluas? ¦ What is the second derivative of $|t|$, in the generalised sense?
+ $2\delta(t)$
- $\delta(t)$
- 0
- $\delta'(t)$
^ Turunan pertamanya melompat dari $-1$ ke 1, jadi setinggi 2. ¦ Its first derivative jumps from $-1$ to 1, which is a jump of 2.
? Respons tangga sebuah sistem adalah $1-e^{-3t}$. Apa respons impulsnya? ¦ The step response of a system is $1-e^{-3t}$. What is its impulse response?
+ $3e^{-3t}$
- $e^{-3t}$
- $-3e^{-3t}$
- $t-\frac13$
^ Turunkan respons tangganya. ¦ Differentiate the step response.
? Apa satuan $\delta(t)$ kalau $t$ dalam detik? ¦ What is the unit of $\delta(t)$ if $t$ is in seconds?
+ $\text{s}^{-1}$
- Tidak punya satuan ¦ It has no unit
- $\text{s}$
- $\text{s}^{-2}$
^ $\int\delta\,dt=1$ tidak punya satuan, dan $dt$ dalam detik. ¦ $\int\delta\,dt=1$ has no unit, and $dt$ is in seconds.
`),
lesson('pd-konvolusi', 'pd-dua', 'Rumus Green dan konvolusi ¦ Green\'s formula and convolution', 'Bab ini menjelaskan cara menghitung jawaban sebuah sistem untuk masukan apa pun dari jawabannya untuk satu pukulan, dengan sebuah integral yang disebut konvolusi. ¦ This chapter explains how to compute the answer of a system to any input from its answer to a single blow, with an integral called a convolution.', String.raw`
. Di [bab sebelum ini](#/math/lessons/pd-impuls) kita mencari gerak sebuah sistem sesudah satu pukulan. Gaya yang bekerja terus-menerus bisa dianggap sebagai deretan pukulan kecil yang berurutan. Karena sistemnya linear, kita bisa menjumlahkan akibat semuanya. Jadi siapa yang tahu akibat satu pukulan, tahu akibat masukan apa pun. ¦ In the [chapter before this one](#/math/lessons/pd-impuls) we found the motion of a system after one blow. A force that acts all the time can be seen as a row of small blows, one after another. As the system is linear, we can add up the effects of all of them. So whoever knows the effect of one blow knows the effect of any input.
. Potong masukan $f$ menjadi irisan-irisan selama $\Delta s$. Irisan di waktu $s$ adalah pukulan dengan luas $f(s)\,\Delta s$. Di waktu $t$ sudah berlalu $t-s$ sejak pukulan itu, jadi akibatnya $f(s)\,\Delta s\,w(t-s)$, dengan $w$ respons impulsnya. Jumlahkan, dan ambil limit $\Delta s\to0$. ¦ Cut the input $f$ into slices of duration $\Delta s$. The slice at time $s$ is a blow of area $f(s)\,\Delta s$. At time $t$ a time $t-s$ has passed since that blow, so its effect is $f(s)\,\Delta s\,w(t-s)$, with $w$ the impulse response. Add them up, and take the limit $\Delta s\to0$.
: Konvolusi ¦ Convolution :: $(w*f)(t)=\int_0^tw(t-s)f(s)\,ds$, untuk fungsi-fungsi yang nol sebelum $t=0$. Tanda $*$ di sini bukan perkalian biasa. ¦ $(w*f)(t)=\int_0^tw(t-s)f(s)\,ds$, for functions that are zero before $t=0$. The sign $*$ is not an ordinary product here.
= y(t)=(w*f)(t)=\int_0^tw(t-s)f(s)\,ds
# Buktinya ¦ The proof
. Gambaran dengan irisan itu meyakinkan, tetapi bukan sebuah bukti. Buktinya memeriksa langsung bahwa rumus itu memenuhi persamaannya. ¦ The picture with slices is convincing, but it is not a proof. The proof checks directly that the formula satisfies the equation.
{! (Green) Kalau $w$ adalah respons impuls dari $P(D)$, maka $y=w*f$ menyelesaikan $P(D)y=f$ dengan keadaan awal diam. ¦ (Green) If $w$ is the impulse response of $P(D)$, then $y=w*f$ solves $P(D)y=f$ starting from rest.
. **Asumsi:** ordenya dua, $P(D)=mD^2+cD+k$ dengan koefisien konstan, dan $f$ kontinu untuk $t\ge0$. Respons impulsnya memenuhi $w(0)=0$, $w'(0^+)=\frac1m$, dan $P(D)w=0$ untuk $t>0$. ¦ **Assumption:** the order is two, $P(D)=mD^2+cD+k$ with constant coefficients, and $f$ is continuous for $t\ge0$. The impulse response satisfies $w(0)=0$, $w'(0^+)=\frac1m$, and $P(D)w=0$ for $t>0$.
. **Langkah 1: turunan pertama.** $t$ muncul di batas atas dan juga di dalam integralnya, jadi turunannya punya dua suku (aturan Leibniz): $y'=w(0)f(t)+\int_0^tw'(t-s)f(s)\,ds$. Suku pertama nol. ¦ **Step 1: the first derivative.** $t$ appears in the upper limit and also inside the integral, so the derivative has two terms (Leibniz’s rule): $y'=w(0)f(t)+\int_0^tw'(t-s)f(s)\,ds$. The first term is zero.
. **Langkah 2: turunan kedua.** Dengan cara yang sama $y''=w'(0^+)f(t)+\int_0^tw''(t-s)f(s)\,ds$. ¦ **Step 2: the second derivative.** In the same way $y''=w'(0^+)f(t)+\int_0^tw''(t-s)f(s)\,ds$.
. **Langkah 3: masukkan.** Kumpulkan semua integralnya: ¦ **Step 3: substitute.** Collect all the integrals:
= P(D)y=m\cdot\tfrac1mf(t)+\int_0^t\left[P(D)w\right](t-s)\,f(s)\,ds=f(t)
. **Langkah 4: syarat awalnya.** $y(0)=0$ dan $y'(0)=0$, karena integral dari 0 ke 0 nol. $\blacksquare$ ¦ **Step 4: the initial conditions.** $y(0)=0$ and $y'(0)=0$, because an integral from 0 to 0 is zero. $\blacksquare$
. **Batas berlakunya:** kalau koefisiennya berubah dengan waktu, akibat sebuah pukulan bergantung pada **kapan** ia terjadi, dan $w(t-s)$ harus diganti dengan fungsi dua variabel $w(t,s)$. Kalau sistemnya mula-mula tidak diam, tambahkan sebuah penyelesaian homogen. ¦ **Where it stops:** if the coefficients change with time, the effect of a blow depends on **when** it falls, and $w(t-s)$ must be replaced by a function of two variables $w(t,s)$. If the system does not start at rest, add a homogeneous solution.
}
{! Untuk konvolusi berlaku $f*g=g*f$, dan $(f*g)*h=f*(g*h)$. ¦ Convolution satisfies $f*g=g*f$, and $(f*g)*h=f*(g*h)$.
. **Asumsi:** semua fungsinya nol untuk $t<0$ dan bisa diintegralkan di setiap selang yang terbatas. ¦ **Assumption:** all the functions are zero for $t<0$ and can be integrated over every bounded interval.
. **Langkah 1: urutan dua fungsi.** Ganti $s$ dengan $t-s$: $\int_0^tf(t-s)g(s)\,ds=\int_0^tf(s)g(t-s)\,ds$. ¦ **Step 1: the order of two functions.** Replace $s$ by $t-s$: $\int_0^tf(t-s)g(s)\,ds=\int_0^tf(s)g(t-s)\,ds$.
. **Langkah 2: tiga fungsi.** Kedua ruas adalah integral dari $f(a)g(b)h(c)$ di segitiga $a+b+c=t$ dengan $a,b,c\ge0$. Hanya urutan integrasinya yang berbeda. $\blacksquare$ ¦ **Step 2: three functions.** Both sides are the integral of $f(a)g(b)h(c)$ over the triangle $a+b+c=t$ with $a,b,c\ge0$. Only the order of integration differs. $\blacksquare$
. **Artinya.** Kalau dua filter dipasang berurutan, urutannya boleh ditukar. ¦ **What it means.** If two filters are placed one after the other, their order may be swapped.
. **Batas berlakunya:** kedua filter itu harus linear dengan koefisien konstan, dan yang kedua tidak boleh membebani yang pertama. ¦ **Where it stops:** both filters must be linear with constant coefficients, and the second must not load the first.
}
& pd-tumpuk $y''+0.5y'+4y=\sin^2$-pulsa: masukannya diganti $N$ pukulan. Dengan $N$ belasan sudah tidak bisa dibedakan dari yang tepat. ¦ $y''+0.5y'+4y$ driven by a $\sin^2$ pulse that is replaced by $N$ blows. With a dozen or so it can no longer be told from the exact answer.
# Menghitungnya ¦ Computing it
{= Selesaikan $y''+y=t$, mulai dari diam, dengan rumus Green. ¦ Solve $y''+y=t$, starting from rest, with Green’s formula.
. **Respons impulsnya.** $w(0)=0$ dan $w'(0^+)=1$, jadi $w=\sin t$. ¦ **The impulse response.** $w(0)=0$ and $w'(0^+)=1$, so $w=\sin t$.
. **Pilih urutan yang mudah.** $y=\int_0^t(t-s)\sin s\,ds=t-\sin t$, dengan satu kali integral parsial. ¦ **Choose the easy order.** $y=\int_0^t(t-s)\sin s\,ds=t-\sin t$, with one integration by parts.
. **Periksa.** $y''+y=\sin t+t-\sin t=t$. ¦ **Check.** $y''+y=\sin t+t-\sin t=t$ indeed.
}
{= Zat A meluruh menjadi zat B dengan laju $a=0.3$ per jam, dan B menghilang dengan laju $b=0.1$ per jam. Kita mulai dengan A yang murni. Kapan jumlah B paling banyak, dan berapa bagian dari A semula itu? ¦ Substance A decays into substance B at a rate $a=0.3$ per hour, and B disappears at a rate $b=0.1$ per hour. We start with pure A. When is the amount of B largest, and what fraction of the original A is that?
. **Susun persamaannya.** A tersisa sebanyak $e^{-at}$, jadi B dibuat dengan laju $ae^{-at}$, dan $B'+bB=ae^{-at}$. ¦ **Set up the equation.** The amount of A left is $e^{-at}$, so B is made at the rate $ae^{-at}$, and $B'+bB=ae^{-at}$.
. **Konvolusi.** Respons impuls $B'+bB$ adalah $e^{-bt}$. Jadi $B=ae^{-at}*e^{-bt}=\frac a{a-b}\left(e^{-bt}-e^{-at}\right)$. ¦ **Convolve.** The impulse response of $B'+bB$ is $e^{-bt}$. So $B=ae^{-at}*e^{-bt}=\frac a{a-b}\left(e^{-bt}-e^{-at}\right)$.
. **Maksimumnya.** $B'=0$ memberi $t=\frac{\ln(a/b)}{a-b}=5.49$ jam, dan di sana $B=0.577$. ¦ **Its maximum.** $B'=0$ gives $t=\frac{\ln(a/b)}{a-b}=5.49$ hours, and there $B=0.577$.
}
! Cara menghitung konvolusi dengan membalik dan menggeser grafik ada di [bab konvolusi](#/signals/lessons/konvolusi) di jalur sinyal. ¦ How to compute a convolution by flipping and shifting graphs is explained in the [chapter on convolution](#/signals/lessons/konvolusi) in the signals track.
# Ringkasan ¦ Summary
| Lambang ¦ Symbol | Artinya ¦ Meaning |
| $w(t)$ | Respons impuls: akibat satu pukulan ¦ Impulse response: the effect of one blow |
| $(w*f)(t)=\int_0^tw(t-s)f(s)\,ds$ | Konvolusi: jumlah akibat semua pukulan ¦ Convolution: the sum of the effects of all blows |
| $f*g=g*f$ | Urutannya boleh ditukar ¦ The order may be swapped |
| $\delta(t-a)*f=f(t-a)$ | Pukulan yang ditunda menunda keluarannya ¦ A delayed blow delays the output |
# Tantangan ¦ Challenges
{ **Masukan yang terburuk.** Kita hanya tahu bahwa $|f(t)|\le M$. Buktikan bahwa $|y(t)|\le M\int_0^\infty|w|\,dt$, dan bahwa batas ini bisa didekati. Hitung untuk $y''+y$ dan untuk $y'+ky$ dengan $k>0$. ¦ **The worst input.** All we know is that $|f(t)|\le M$. Prove that $|y(t)|\le M\int_0^\infty|w|\,dt$, and that this bound can be approached. Compute it for $y''+y$ and for $y'+ky$ with $k>0$.
. **Batasnya.** $|y|\le\int_0^t|w(t-s)||f(s)|\,ds\le M\int_0^\infty|w|\,dt$. ¦ **The bound.** $|y|\le\int_0^t|w(t-s)||f(s)|\,ds\le M\int_0^\infty|w|\,dt$ holds.
. **Mendekatinya.** Pilih waktu $T$ dan ambil $f(s)=M$ kalau $w(T-s)>0$, dan $-M$ kalau $w(T-s)<0$. Di $t=T$ semua sumbangannya lalu positif, jadi $y(T)=M\int_0^T|w|\,dt$. ¦ **Approaching it.** Choose a time $T$ and take $f(s)=M$ where $w(T-s)>0$, and $-M$ where $w(T-s)<0$. At $t=T$ all contributions are then positive, so $y(T)=M\int_0^T|w|\,dt$.
. **Kedua sistem itu.** Untuk $y'+ky$ batasnya $\frac Mk$, sama dengan untuk masukan yang konstan. Untuk $y''+y$ integral $|\sin|$ tak hingga, dan masukan terburuknya sebuah gelombang kotak dengan frekuensi resonansinya. $\blacksquare$ ¦ **The two systems.** For $y'+ky$ the bound is $\frac Mk$, the same as for a constant input. For $y''+y$ the integral of $|\sin|$ is infinite, and the worst input is a square wave at the resonant frequency. $\blacksquare$
}
{ **Pangkat.** Buktikan $t^m*t^n=\frac{m!\,n!}{(m+n+1)!}t^{m+n+1}$ untuk bilangan bulat $m,n\ge0$, tanpa menjabarkan sebuah binomial. ¦ **Powers.** Prove $t^m*t^n=\frac{m!\,n!}{(m+n+1)!}t^{m+n+1}$ for integers $m,n\ge0$, without expanding a binomial.
. **Baca sebagai respons impuls.** $\frac{t^n}{n!}$ adalah respons impuls dari $D^{n+1}$: turunan ke-$(n+1)$-nya nol, turunan ke-$n$-nya 1, dan yang lebih rendah nol di $t=0$. ¦ **Read it as an impulse response.** $\frac{t^n}{n!}$ is the impulse response of $D^{n+1}$: its $(n+1)$-th derivative is zero, its $n$-th is 1, and the lower ones are zero at $t=0$.
. **Rangkai keduanya.** $D^{m+1}$ diikuti $D^{n+1}$ adalah $D^{m+n+2}$. Jadi $\frac{t^m}{m!}*\frac{t^n}{n!}=\frac{t^{m+n+1}}{(m+n+1)!}$. $\blacksquare$ ¦ **Chain them.** $D^{m+1}$ followed by $D^{n+1}$ is $D^{m+n+2}$. So $\frac{t^m}{m!}*\frac{t^n}{n!}=\frac{t^{m+n+1}}{(m+n+1)!}$. $\blacksquare$
}
{ **Setengah integral.** Ambil $h=\frac1{\sqrt{\pi t}}$. Buktikan $h*h=1$, lalu selesaikan persamaan Abel $\int_0^t\frac{y(s)}{\sqrt{t-s}}\,ds=t$, dengan $y$ yang tidak diketahui. ¦ **Half an integral.** Take $h=\frac1{\sqrt{\pi t}}$. Prove $h*h=1$, and then solve Abel’s equation $\int_0^t\frac{y(s)}{\sqrt{t-s}}\,ds=t$ for the unknown $y$.
. **Hitung $h*h$.** $h*h=\frac1\pi\int_0^t\frac{ds}{\sqrt{s(t-s)}}$. Dengan $s=t\sin^2\theta$ itu menjadi $\frac1\pi\int_0^{\pi/2}2\,d\theta=1$. ¦ **Compute $h*h$.** $h*h=\frac1\pi\int_0^t\frac{ds}{\sqrt{s(t-s)}}$. With $s=t\sin^2\theta$ this becomes $\frac1\pi\int_0^{\pi/2}2\,d\theta=1$.
. **Artinya.** Konvolusi dengan 1 adalah mengintegralkan. Jadi konvolusi dengan $h$ dua kali sama dengan mengintegralkan satu kali: $h$ adalah "setengah integral". ¦ **What it means.** Convolving with 1 is integrating. So convolving with $h$ twice is the same as integrating once: $h$ is "half an integral".
. **Selesaikan.** Persamaannya $\sqrt\pi\,h*y=t$. Konvolusikan kedua ruas dengan $h$: $\sqrt\pi\int_0^ty\,ds=h*t=\frac4{3\sqrt\pi}t^{3/2}$. Turunkan: $y=\frac{2\sqrt t}\pi$. $\blacksquare$ ¦ **Solve.** The equation is $\sqrt\pi\,h*y=t$. Convolve both sides with $h$: $\sqrt\pi\int_0^ty\,ds=h*t=\frac4{3\sqrt\pi}t^{3/2}$. Differentiate: $y=\frac{2\sqrt t}\pi$. $\blacksquare$
}
? Berapa $1*1$ di waktu $t$? ¦ What is $1*1$ at time $t$?
+ $t$
- 1
- $t^2$
- $\frac{t^2}2$
^ $\int_0^t1\,ds=t$.
? Apa hasil $\delta(t-a)*f$, dengan $a>0$? ¦ What is $\delta(t-a)*f$, with $a>0$?
+ $f(t-a)$
- $f(a)$
- $f(t)\,\delta(t-a)$
- $f(t+a)$
^ Pukulan yang ditunda selama $a$ menunda jawabannya selama $a$. ¦ A blow delayed by $a$ delays the answer by $a$.
? Berapa $e^{-t}*e^{-t}$? ¦ What is $e^{-t}*e^{-t}$?
+ $te^{-t}$
- $e^{-2t}$
- $\frac12e^{-2t}$
- $t^2e^{-t}$
^ $\int_0^te^{-(t-s)}e^{-s}\,ds=e^{-t}\int_0^t1\,ds$.
? Respons impuls sebuah sistem adalah $w=te^{-2t}$. Apa persamaannya? ¦ The impulse response of a system is $w=te^{-2t}$. What is its equation?
+ $y''+4y'+4y=f$
- $y''+2y'+y=f$
- $y'+2y=f$
- $y''+4y=f$
^ Bentuk $te^{-2t}$ berarti akarnya kembar, $-2$, dan $w'(0)=1$ berarti koefisien $y''$ adalah 1. ¦ The form $te^{-2t}$ means a double root, $-2$, and $w'(0)=1$ means that the coefficient of $y''$ is 1.
? $f$ hanya bukan nol untuk $0<t<1$, dan $w$ hanya untuk $0<t<3$. Sampai kapan keluarannya bisa bukan nol? ¦ $f$ is nonzero only for $0<t<1$, and $w$ only for $0<t<3$. Until when can the output be nonzero?
+ Sampai $t=4$ ¦ Until $t=4$
- Sampai $t=3$ ¦ Until $t=3$
- Sampai $t=1$ ¦ Until $t=1$
- Sampai $t=2$ ¦ Until $t=2$
^ Pukulan terakhir datang di $t=1$, dan akibatnya berlangsung 3 lagi. ¦ The last blow comes at $t=1$, and its effect lasts another 3.
? Untuk persamaan mana $y=w*f$ **tidak** berlaku? ¦ For which equation does $y=w*f$ **not** hold?
+ $y''+ty=f$
- $y''+3y'=f$
- $5y'+y=f$
- $y'''=f$
^ Koefisien $t$ bergantung pada waktu. ¦ The coefficient $t$ depends on time.
`),
lesson('pd-laplace', 'pd-dua', 'Transformasi Laplace ¦ The Laplace transform', 'Bab ini menjelaskan transformasi Laplace, yang mengubah turunan dan konvolusi menjadi perkalian, dan cara menyelesaikan masalah nilai awal dengannya. ¦ This chapter explains the Laplace transform, which turns derivatives and convolutions into multiplications, and how to solve initial value problems with it.', String.raw`
. Logaritma mengubah perkalian yang sulit menjadi penjumlahan yang mudah: cari logaritmanya di tabel, jumlahkan, lalu cari kembali. Transformasi Laplace melakukan hal serupa untuk persamaan diferensial. Turunan menjadi perkalian dengan $s$, jadi yang harus diselesaikan tinggal sebuah persamaan aljabar. ¦ Logarithms turn a hard multiplication into an easy addition: look up the logarithms, add, and look back. The Laplace transform does something similar for differential equations. A derivative becomes a multiplication by $s$, so what has to be solved is only an algebraic equation.
: Transformasi Laplace ¦ Laplace transform :: untuk fungsi $f(t)$ dengan $t\ge0$, fungsi $F(s)=\mathcal L\{f\}=\int_0^\infty f(t)e^{-st}\,dt$. Kita menulis fungsi waktu dengan huruf kecil dan transformasinya dengan huruf besar yang sama. ¦ for a function $f(t)$ with $t\ge0$, the function $F(s)=\mathcal L\{f\}=\int_0^\infty f(t)e^{-st}\,dt$. We write a function of time with a small letter and its transform with the same capital.
: Masalah nilai awal ¦ Initial value problem :: sebuah persamaan diferensial bersama nilai $y$ dan turunan-turunannya di $t=0$. ¦ a differential equation together with the values of $y$ and its derivatives at $t=0$.
. Semakin besar $s$, semakin cepat $e^{-st}$ mengecil, dan integralnya konvergen untuk $s$ yang cukup besar. Versi yang memakai semua $t$, juga yang negatif, ada di [jalur sinyal](#/signals/lessons/laplace-dua-sisi). Transformasi yang paling sering dipakai: ¦ The larger $s$, the faster $e^{-st}$ shrinks, and the integral converges for $s$ large enough. The version that uses all $t$, negative ones too, is in the [signals track](#/signals/lessons/laplace-dua-sisi). The transforms used most often:
| $f(t)$ | $F(s)$ |
| $1$ | $\frac1s$ |
| $e^{at}$ | $\frac1{s-a}$ |
| $\frac{t^n}{n!}$ | $\frac1{s^{n+1}}$ |
| $\cos\omega t$ | $\frac s{s^2+\omega^2}$ |
| $\sin\omega t$ | $\frac\omega{s^2+\omega^2}$ |
| $\delta(t-a)$ | $e^{-as}$ |
. Baris kedua misalnya $\int_0^\infty e^{-(s-a)t}\,dt=\frac1{s-a}$ untuk $s>a$. Kosinus dan sinus adalah bagian real dan imajinernya untuk $a=i\omega$. ¦ The second row, for example, is $\int_0^\infty e^{-(s-a)t}\,dt=\frac1{s-a}$ for $s>a$. The cosine and the sine are its real and imaginary parts for $a=i\omega$.
# Tiga aturan ¦ Three rules
. Aturan pertama adalah alasan seluruh metode ini. Ia juga menunjukkan dari mana syarat awalnya masuk. ¦ The first rule is the reason for the whole method. It also shows where the initial conditions come in.
{! $\mathcal L\{f'\}=sF(s)-f(0)$, dan $\mathcal L\{f''\}=s^2F(s)-sf(0)-f'(0)$. ¦ $\mathcal L\{f'\}=sF(s)-f(0)$, and $\mathcal L\{f''\}=s^2F(s)-sf(0)-f'(0)$.
. **Asumsi:** $f$ kontinu, turunannya kontinu kecuali di beberapa lompatan, dan $|f|\le Ke^{at}$ untuk suatu $K$ dan $a$. Ambil $s>a$. ¦ **Assumption:** $f$ is continuous, its derivative is continuous except for some jumps, and $|f|\le Ke^{at}$ for some $K$ and $a$. Take $s>a$.
. **Langkah 1: integral parsial.** $\int_0^\infty f'e^{-st}\,dt=\left[fe^{-st}\right]_0^\infty+s\int_0^\infty fe^{-st}\,dt$. ¦ **Step 1: integrate by parts.** $\int_0^\infty f'e^{-st}\,dt=\left[fe^{-st}\right]_0^\infty+s\int_0^\infty fe^{-st}\,dt$.
. **Langkah 2: suku batasnya.** Untuk $t\to\infty$ berlaku $|fe^{-st}|\le Ke^{-(s-a)t}\to0$, dan di $t=0$ suku itu $f(0)$. Jadi hasilnya $sF(s)-f(0)$. ¦ **Step 2: the boundary term.** As $t\to\infty$ we have $|fe^{-st}|\le Ke^{-(s-a)t}\to0$, and at $t=0$ the term is $f(0)$. So the result is $sF(s)-f(0)$.
. **Langkah 3: turunan kedua.** Pakai aturan yang sama untuk $f'$: $s\left(sF-f(0)\right)-f'(0)$. $\blacksquare$ ¦ **Step 3: the second derivative.** Use the same rule for $f'$: $s\left(sF-f(0)\right)-f'(0)$. $\blacksquare$
. **Batas berlakunya:** $e^{t^2}$ tumbuh terlalu cepat dan tidak punya transformasi. Kalau $f$ melompat di 0, pakai nilai tepat sebelum 0, $f(0^-)$, dan sertakan delta di dalam $f'$. ¦ **Where it stops:** $e^{t^2}$ grows too fast and has no transform. If $f$ jumps at 0, use the value just before 0, $f(0^-)$, and include the delta in $f'$.
}
{! Transformasi sebuah [konvolusi](#/math/lessons/pd-konvolusi) adalah hasil kali: $\mathcal L\{f*g\}=F(s)G(s)$. ¦ The transform of a [convolution](#/math/lessons/pd-konvolusi) is a product: $\mathcal L\{f*g\}=F(s)G(s)$.
. **Asumsi:** $f$ dan $g$ tumbuh paling cepat secara eksponensial, jadi integral gandanya konvergen mutlak dan urutannya boleh ditukar. ¦ **Assumption:** $f$ and $g$ grow at most exponentially, so the double integral converges absolutely and its order may be swapped.
. **Langkah 1: tulis integral gandanya.** $\int_0^\infty\int_0^tf(t-\tau)g(\tau)e^{-st}\,d\tau\,dt$. ¦ **Step 1: write the double integral.** $\int_0^\infty\int_0^tf(t-\tau)g(\tau)e^{-st}\,d\tau\,dt$.
. **Langkah 2: tukar urutannya.** Untuk setiap $\tau$ yang tetap, $t$ berjalan dari $\tau$ ke $\infty$. Tulis $t=\tau+v$. Karena $e^{-st}=e^{-s\tau}e^{-sv}$, integralnya terpisah menjadi ¦ **Step 2: swap the order.** For each fixed $\tau$, $t$ runs from $\tau$ to $\infty$. Write $t=\tau+v$. As $e^{-st}=e^{-s\tau}e^{-sv}$, the integral splits into
= \int_0^\infty g(\tau)e^{-s\tau}\,d\tau\int_0^\infty f(v)e^{-sv}\,dv=G(s)F(s)\quad\blacksquare
. **Artinya.** $P(D)y=f$ dari keadaan diam menjadi $Y=\frac{F}{P(s)}$. Di sini $\frac1{P(s)}$ adalah transformasi respons impuls $w$, jadi ini rumus Green dalam bentuk lain. ¦ **What it means.** $P(D)y=f$ from rest becomes $Y=\frac{F}{P(s)}$. Here $\frac1{P(s)}$ is the transform of the impulse response $w$, so this is Green’s formula in another form.
. **Batas berlakunya:** untuk hasil kali biasa $\mathcal L\{fg\}\ne FG$. ¦ **Where it stops:** for an ordinary product $\mathcal L\{fg\}\ne FG$.
}
{! (Geser waktu) $\mathcal L\{u(t-a)f(t-a)\}=e^{-as}F(s)$ untuk $a\ge0$, dengan $u$ [fungsi tangga](#/math/lessons/pd-impuls). ¦ (Time shift) $\mathcal L\{u(t-a)f(t-a)\}=e^{-as}F(s)$ for $a\ge0$, with $u$ the [step function](#/math/lessons/pd-impuls).
. **Asumsi:** $a\ge0$, jadi tidak ada bagian fungsinya yang terpotong di $t=0$. ¦ **Assumption:** $a\ge0$, so no part of the function is cut off at $t=0$.
. **Buktinya satu substitusi.** Dengan $v=t-a$ didapat $\int_a^\infty f(t-a)e^{-st}\,dt=e^{-as}\int_0^\infty f(v)e^{-sv}\,dv$. $\blacksquare$ ¦ **The proof is one substitution.** With $v=t-a$ we get $\int_a^\infty f(t-a)e^{-st}\,dt=e^{-as}\int_0^\infty f(v)e^{-sv}\,dv$. $\blacksquare$
. **Batas berlakunya:** fungsinya harus ditulis dulu dalam $t-a$. Misalnya $u(t-1)\,t=u(t-1)\left[(t-1)+1\right]$, jadi transformasinya $e^{-s}\left(\frac1{s^2}+\frac1s\right)$, dan bukan $\frac{e^{-s}}{s^2}$. ¦ **Where it stops:** the function must first be written in terms of $t-a$. For example $u(t-1)\,t=u(t-1)\left[(t-1)+1\right]$, so its transform is $e^{-s}\left(\frac1{s^2}+\frac1s\right)$, and not $\frac{e^{-s}}{s^2}$.
}
# Masalah nilai awal ¦ Initial value problems
. Cara kerjanya selalu sama: transformasikan kedua ruas, selesaikan untuk $Y(s)$, [pecah menjadi pecahan parsial](#/math/lessons/ka-teknik), dan baca setiap bagian dari tabelnya. ¦ The method is always the same: transform both sides, solve for $Y(s)$, [split into partial fractions](#/math/lessons/ka-teknik), and read each part from the table.
{= Selesaikan $y''+3y'+2y=e^{-t}$, mulai dari diam. ¦ Solve $y''+3y'+2y=e^{-t}$, starting from rest.
. **Transformasikan.** $(s^2+3s+2)Y=\frac1{s+1}$, dan $s^2+3s+2=(s+1)(s+2)$. Jadi $Y=\frac1{(s+1)^2(s+2)}$. ¦ **Transform.** $(s^2+3s+2)Y=\frac1{s+1}$, and $s^2+3s+2=(s+1)(s+2)$. So $Y=\frac1{(s+1)^2(s+2)}$.
. **Pecahan parsial.** $Y=\frac1{(s+1)^2}+\frac B{s+1}+\frac1{s+2}$. Koefisien pertama adalah $\frac1{s+2}$ di $s=-1$, dan yang ketiga $\frac1{(s+1)^2}$ di $s=-2$; keduanya 1. Untuk $s\to\infty$ $sY$ harus menuju 0, jadi $B+1=0$ dan $B=-1$. ¦ **Partial fractions.** $Y=\frac1{(s+1)^2}+\frac B{s+1}+\frac1{s+2}$. The first coefficient is $\frac1{s+2}$ at $s=-1$, and the third $\frac1{(s+1)^2}$ at $s=-2$; both are 1. As $s\to\infty$ $sY$ must tend to 0, so $B+1=0$ and $B=-1$.
. **Kembali ke waktu.** $y=te^{-t}-e^{-t}+e^{-2t}$. ¦ **Back to time.** $y=te^{-t}-e^{-t}+e^{-2t}$ is the solution.
. **Artinya.** Faktor $t$ muncul karena masukannya $e^{-t}$ tepat sama dengan salah satu gerak bebasnya. Itu resonansi, tetapi untuk peluruhan. ¦ **What it means.** The factor $t$ appears because the input $e^{-t}$ is exactly one of the free motions. That is resonance, but for a decay.
}
{= Selesaikan $y''+4y=u(t)-u(t-\pi)$, mulai dari diam: sebuah gaya 1 yang bekerja selama $\pi$ lalu dilepas. ¦ Solve $y''+4y=u(t)-u(t-\pi)$, starting from rest: a force of 1 that acts for a time $\pi$ and is then released.
. **Transformasikan.** $Y=\frac{1-e^{-\pi s}}{s(s^2+4)}$. ¦ **Transform.** This gives $Y=\frac{1-e^{-\pi s}}{s(s^2+4)}$.
. **Bagian tanpa pergeseran.** $\frac1{s(s^2+4)}=\frac14\left(\frac1s-\frac s{s^2+4}\right)$, jadi di waktu $\frac{1-\cos2t}4$. Itu gerak selama $0<t<\pi$. ¦ **The part without a shift.** $\frac1{s(s^2+4)}=\frac14\left(\frac1s-\frac s{s^2+4}\right)$, so in time $\frac{1-\cos2t}4$. That is the motion for $0<t<\pi$.
. **Sesudah $t=\pi$.** Bagian yang digeser dikurangkan: $\frac{1-\cos2t}4-\frac{1-\cos2(t-\pi)}4=0$. ¦ **After $t=\pi$.** The shifted part is subtracted: $\frac{1-\cos2t}4-\frac{1-\cos2(t-\pi)}4=0$.
. **Artinya.** Kalau gaya itu dilepas tepat sesudah satu periode, sistemnya berhenti sama sekali. ¦ **What it means.** If the force is released after exactly one period, the system stops completely.
}
# Kutub bercerita ¦ The poles tell the story
: Kutub ¦ Pole :: nilai $s$ di mana penyebut $Y(s)$ nol, jadi $Y$ tak hingga. Ia boleh kompleks. ¦ a value of $s$ where the denominator of $Y(s)$ is zero, so that $Y$ is infinite. It may be complex.
. Dari kutubnya saja kita sudah bisa membaca bentuk geraknya, tanpa kembali ke waktu. Sepasang kutub di $\sigma\pm i\omega$ memberi $e^{\sigma t}\cos(\omega t+\phi)$: bagian realnya menentukan peluruhan, dan bagian imajinernya frekuensinya. Kutub dari masukan memberi keadaan tunak, dan kutub dari sistemnya memberi transien. ¦ From the poles alone we can already read the form of the motion, without going back to time. A pair of poles at $\sigma\pm i\omega$ gives $e^{\sigma t}\cos(\omega t+\phi)$: the real part decides the decay, and the imaginary part the frequency. The poles of the input give the steady state, and those of the system give the transient.
& pd-kutub $\frac{\omega}{(s-\sigma)^2+\omega^2}$ dengan $\omega=4$. Geser bagian real kutubnya melewati 0. ¦ $\frac{\omega}{(s-\sigma)^2+\omega^2}$ with $\omega=4$. Move the real part of the poles through 0.
# Ringkasan ¦ Summary
| Di waktu ¦ In time | Di $s$ ¦ In $s$ |
| $f'$ | $sF-f(0)$ |
| $f''$ | $s^2F-sf(0)-f'(0)$ |
| $f*g$ | $FG$ |
| $u(t-a)f(t-a)$ | $e^{-as}F$ |
| $e^{at}f(t)$ | $F(s-a)$ |
| $P(D)y=f$, dari diam ¦ $P(D)y=f$, from rest | $Y=\frac{F}{P(s)}$ |
# Tantangan ¦ Challenges
{ **Koefisien yang berubah.** Buktikan $\mathcal L\{tf\}=-F'(s)$. Lalu cari transformasi penyelesaian $ty''+y'+ty=0$ dengan $y(0)=1$. Penyelesaian itu disebut fungsi Bessel $J_0$, dan ia muncul di gelombang pada kulit gendang. ¦ **Changing coefficients.** Prove $\mathcal L\{tf\}=-F'(s)$. Then find the transform of the solution of $ty''+y'+ty=0$ with $y(0)=1$. That solution is called the Bessel function $J_0$, and it appears in the waves on a drum skin.
. **Aturannya.** Turunkan $\int_0^\infty fe^{-st}\,dt$ terhadap $s$: di dalam integral muncul faktor $-t$. ¦ **The rule.** Differentiate $\int_0^\infty fe^{-st}\,dt$ with respect to $s$: a factor $-t$ appears inside the integral.
. **Transformasikan persamaannya.** $-\left(s^2Y-s-y'(0)\right)'+(sY-1)-Y'=0$. Sesudah disederhanakan $(s^2+1)Y'+sY=0$. ¦ **Transform the equation.** $-\left(s^2Y-s-y'(0)\right)'+(sY-1)-Y'=0$. This simplifies to $(s^2+1)Y'+sY=0$.
. **Selesaikan.** Persamaan berorde dua menjadi berorde satu, dan $Y=\frac C{\sqrt{s^2+1}}$. Untuk $s\to\infty$ $sY\to y(0)=1$, jadi $C=1$. $\blacksquare$ ¦ **Solve.** A second-order equation has become a first-order one, and $Y=\frac C{\sqrt{s^2+1}}$. As $s\to\infty$, $sY\to y(0)=1$, so $C=1$. $\blacksquare$
}
{ **Persamaan integral.** Selesaikan $y(t)=1+\int_0^t\sin(t-s)\,y(s)\,ds$, dengan $y$ yang tidak diketahui ada di dalam integralnya. ¦ **An integral equation.** Solve $y(t)=1+\int_0^t\sin(t-s)\,y(s)\,ds$, where the unknown $y$ is inside the integral.
. **Kenali konvolusinya.** Integralnya $\sin t*y$, jadi $Y=\frac1s+\frac Y{s^2+1}$. ¦ **Recognise the convolution.** The integral is $\sin t*y$, so $Y=\frac1s+\frac Y{s^2+1}$.
. **Selesaikan.** $Y\cdot\frac{s^2}{s^2+1}=\frac1s$, jadi $Y=\frac1s+\frac1{s^3}$, dan $y=1+\frac{t^2}2$. ¦ **Solve.** $Y\cdot\frac{s^2}{s^2+1}=\frac1s$, so $Y=\frac1s+\frac1{s^3}$, and $y=1+\frac{t^2}2$.
. **Periksa untuk $t$ yang kecil.** Di sana $\sin(t-s)\approx t-s$ dan $y\approx1$, jadi ruas kanannya kira-kira $1+\int_0^t(t-s)\,ds=1+\frac{t^2}2$. $\blacksquare$ ¦ **Check for small $t$.** There $\sin(t-s)\approx t-s$ and $y\approx1$, so the right side is about $1+\int_0^t(t-s)\,ds=1+\frac{t^2}2$. $\blacksquare$
}
{ **Integral yang terkenal.** Buktikan $\int_0^\infty\frac{f(t)}t\,dt=\int_0^\infty F(s)\,ds$. Lalu hitung $\int_0^\infty\frac{\sin t}t\,dt$ dan $\int_0^\infty\frac{e^{-t}-e^{-3t}}t\,dt$. ¦ **A famous integral.** Prove $\int_0^\infty\frac{f(t)}t\,dt=\int_0^\infty F(s)\,ds$. Then compute $\int_0^\infty\frac{\sin t}t\,dt$ and $\int_0^\infty\frac{e^{-t}-e^{-3t}}t\,dt$.
. **Tukar urutannya.** $\int_0^\infty e^{-st}\,ds=\frac1t$. Jadi $\int_0^\infty F(s)\,ds=\int_0^\infty f(t)\int_0^\infty e^{-st}\,ds\,dt=\int_0^\infty\frac{f(t)}t\,dt$. ¦ **Swap the order.** $\int_0^\infty e^{-st}\,ds=\frac1t$. So $\int_0^\infty F(s)\,ds=\int_0^\infty f(t)\int_0^\infty e^{-st}\,ds\,dt=\int_0^\infty\frac{f(t)}t\,dt$.
. **Kapan itu boleh.** Kalau $\frac ft$ bisa diintegralkan secara mutlak. Untuk sinus itu tidak benar. Di sana kita menambahkan dulu faktor $e^{-\epsilon t}$, lalu mengambil $\epsilon\to0$. ¦ **When that is allowed.** If $\frac ft$ is absolutely integrable. For the sine this is not true. There we first add a factor $e^{-\epsilon t}$, and then let $\epsilon\to0$.
. **Yang pertama.** $\int_0^\infty\frac{ds}{s^2+1}=\frac\pi2$. ¦ **The first one.** $\int_0^\infty\frac{ds}{s^2+1}=\frac\pi2$.
. **Yang kedua.** $\int_0^\infty\left(\frac1{s+1}-\frac1{s+3}\right)ds=\ln3$. $\blacksquare$ ¦ **The second one.** $\int_0^\infty\left(\frac1{s+1}-\frac1{s+3}\right)ds=\ln3$. $\blacksquare$
}
? Apa transformasi dari $e^{-2t}\cos3t$? ¦ What is the transform of $e^{-2t}\cos3t$?
+ $\frac{s+2}{(s+2)^2+9}$
- $\frac{s}{(s+2)^2+9}$
- $\frac3{(s+2)^2+9}$
- $\frac{s-2}{(s-2)^2+9}$
^ Faktor $e^{-2t}$ mengganti setiap $s$ dengan $s+2$. ¦ The factor $e^{-2t}$ replaces every $s$ by $s+2$.
? $y'+y=0$ dan $y(0)=5$. Apa $Y(s)$? ¦ $y'+y=0$ and $y(0)=5$. What is $Y(s)$?
+ $\frac5{s+1}$
- $\frac5s$
- $\frac1{s+5}$
- $5(s+1)$
^ $sY-5+Y=0$.
? $F(s)=\frac{e^{-3s}}{s^2}$. Berapa $f(5)$? ¦ $F(s)=\frac{e^{-3s}}{s^2}$. What is $f(5)$?
+ 2
- 5
- 3
- 0
^ $f(t)=u(t-3)\,(t-3)$, jadi $f(5)=2$. ¦ $f(t)=u(t-3)\,(t-3)$, so $f(5)=2$.
? $Y=\frac{10}{s(s+2)(s+5)}$. Ke nilai berapa $y(t)$ menuju untuk $t\to\infty$? ¦ $Y=\frac{10}{s(s+2)(s+5)}$. To which value does $y(t)$ tend as $t\to\infty$?
+ 1
- 10
- 0
- $\frac12$
^ Kutub $-2$ dan $-5$ memberi bagian yang meluruh. Yang tersisa dari kutub 0 adalah $\frac{10}{2\cdot5}=1$. ¦ The poles $-2$ and $-5$ give decaying parts. What remains, from the pole 0, is $\frac{10}{2\cdot5}=1$.
? Fungsi waktu mana yang punya transformasi $\frac1{(s+1)^3}$? ¦ Which function of time has the transform $\frac1{(s+1)^3}$?
+ $\frac12t^2e^{-t}$
- $t^3e^{-t}$
- $\frac16t^3e^{-t}$
- $t^2e^{-t}$
^ $\frac1{s^3}$ berasal dari $\frac{t^2}{2!}$, dan pergeseran ke $s+1$ mengalikannya dengan $e^{-t}$. ¦ $\frac1{s^3}$ comes from $\frac{t^2}{2!}$, and the shift to $s+1$ multiplies it by $e^{-t}$.
? Fungsi mana yang tidak punya transformasi Laplace? ¦ Which function has no Laplace transform?
+ $e^{t^2}$
- $e^{100t}$
- $t^{100}$
- $\frac1{\sqrt t}$
^ Untuk $s$ berapa pun $e^{t^2-st}$ akhirnya tumbuh. $\frac1{\sqrt t}$ tak hingga di 0, tetapi integralnya di sana berhingga. ¦ For any $s$, $e^{t^2-st}$ grows in the end. $\frac1{\sqrt t}$ is infinite at 0, but its integral there is finite.
`),
];
