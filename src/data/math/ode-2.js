// Differential equations 6–11: second order, resonance, Fourier series, impulses, convolution, Laplace. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const SECOND_ORDER = [
lesson('pd-homogen', 'pd-dua', 'Orde dua homogen ¦ Second-order homogeneous equations', 'Pegas, pintu, dan rangkaian RLC punya persamaan yang sama. Dua akar menentukan apakah ia berayun atau merayap. ¦ Springs, doors and RLC circuits share one equation. Two roots decide whether it swings or creeps.', String.raw`
. $my''+cy'+ky=0$: massa, redaman, pegas. Atau $L$, $R$, $\frac1C$. Kamu sudah ketemu tiga rezimnya di [RLC](#/circuits/lessons/orde-dua). Di sini kita buktikan bahwa nggak ada solusi lain yang tertinggal. ¦ $my''+cy'+ky=0$: mass, damping, spring. Or $L$, $R$, $\frac1C$. You have met its three regimes in [RLC circuits](#/circuits/lessons/orde-dua). Here we prove that no other solutions were left out.
# Persamaan karakteristik ¦ The characteristic equation
. Coba $y=e^{rt}$. Tiap turunan mengalikan dengan $r$, jadi $(mr^2+cr+k)e^{rt}=0$ dan $r$ harus akar $mr^2+cr+k=0$. ¦ Try $y=e^{rt}$. Each derivative multiplies by $r$, so $(mr^2+cr+k)e^{rt}=0$ and $r$ must be a root of $mr^2+cr+k=0$.
| Akar ¦ Roots | Solusi ¦ Solutions | Nama ¦ Name
| Real, berbeda ¦ Real, different | $e^{r_1t},\ e^{r_2t}$ | Terlalu teredam ¦ Overdamped
| $r$ kembar ¦ $r$ double | $e^{rt},\ te^{rt}$ | Teredam kritis ¦ Critically damped
| $-a\pm ib$ | $e^{-at}\cos bt,\ e^{-at}\sin bt$ | Kurang teredam ¦ Underdamped
{! Solusi $y''+p(t)y'+q(t)y=0$ membentuk ruang berdimensi dua. ¦ The solutions of $y''+p(t)y'+q(t)y=0$ form a space of dimension two.
. **Asumsi:** $p,q$ kontinu. Lalu keberadaan dan keunikan berlaku untuk pasangan $(y,y')$, seperti di bukti Picard. ¦ **Assumption:** $p,q$ are continuous. Then existence and uniqueness hold for the pair $(y,y')$, as in Picard's proof.
. Jumlah dan kelipatan solusi tetap solusi, jadi ini ruang vektor ✓. Misalkan $u$ solusi dengan $(u,u')(0)=(1,0)$ dan $v$ dengan $(0,1)$. ¦ Sums and multiples of solutions are solutions, so this is a vector space ✓. Let $u$ be the solution with $(u,u')(0)=(1,0)$ and $v$ the one with $(0,1)$.
. Solusi $y$ sembarang: $y-y(0)u-y'(0)v$ adalah solusi dengan nilai dan turunan nol di 0. Menurut keunikan ia nol di mana-mana. Jadi $y=y(0)u+y'(0)v$ ✓. ¦ For any solution $y$: $y-y(0)u-y'(0)v$ is a solution with zero value and derivative at 0. By uniqueness it is zero everywhere. So $y=y(0)u+y'(0)v$ ✓.
. $u$ dan $v$ bebas linear, karena vektor awalnya bebas linear. $\blacksquare$ ¦ $u$ and $v$ are independent because their starting vectors are. $\blacksquare$
. **Batas berlakunya:** orde $n$ memberi dimensi $n$. Untuk persamaan nonlinear nggak ada ruang seperti ini. ¦ **Where it stops:** order $n$ gives dimension $n$. For nonlinear equations there is no such space.
}
{! Kalau akarnya kembar, $r=-\frac c{2m}$, solusi keduanya $te^{rt}$. ¦ If the root is double, $r=-\frac c{2m}$, the second solution is $te^{rt}$.
. **Asumsi:** koefisien konstan, $P(x)=mx^2+cx+k$ dengan $P(r)=P'(r)=0$. ¦ **Assumption:** constant coefficients, $P(x)=mx^2+cx+k$ with $P(r)=P'(r)=0$.
. Untuk **setiap** $x$, $P(D)e^{xt}=P(x)e^{xt}$. Turunkan kedua sisi terhadap $x$: $P(D)\left(te^{xt}\right)=\left(P'(x)+tP(x)\right)e^{xt}$. Di $x=r$ ruas kanan nol ✓. $\blacksquare$ ¦ For **every** $x$, $P(D)e^{xt}=P(x)e^{xt}$. Differentiate both sides with respect to $x$: $P(D)\left(te^{xt}\right)=\left(P'(x)+tP(x)\right)e^{xt}$. At $x=r$ the right side is zero ✓. $\blacksquare$
. Cara melihatnya: $\frac{e^{r_1t}-e^{r_2t}}{r_1-r_2}$ juga solusi, dan limitnya saat $r_2\to r_1$ adalah $te^{r_1t}$. ¦ A way to see it: $\frac{e^{r_1t}-e^{r_2t}}{r_1-r_2}$ is a solution too, and its limit as $r_2\to r_1$ is $te^{r_1t}$.
. **Batas berlakunya:** akar rangkap $k$ butuh $1,t,\dots,t^{k-1}$ kali $e^{rt}$. Untuk koefisien yang bergantung waktu caranya lain (lihat tantangan). ¦ **Where it stops:** a $k$-fold root needs $1,t,\dots,t^{k-1}$ times $e^{rt}$. Coefficients that depend on time need another method (see the challenges).
}
{= $y''+4y'+13y=0$, $y(0)=1$, $y'(0)=4$.
. $r=-2\pm3i$, $y=e^{-2t}(A\cos3t+B\sin3t)$. $A=1$. $y'(0)=-2A+3B=4$, jadi $B=2$. ¦ $r=-2\pm3i$, $y=e^{-2t}(A\cos3t+B\sin3t)$. $A=1$. $y'(0)=-2A+3B=4$, so $B=2$.
. $y=e^{-2t}(\cos3t+2\sin3t)=\sqrt5\,e^{-2t}\cos(3t-1.107)$.
}
# Rasio redaman ¦ The damping ratio
. Bagi dengan $m$: $y''+2\zeta\omega_0y'+\omega_0^2y=0$ dengan $\omega_0=\sqrt{\frac km}$ dan $\zeta=\frac c{2\sqrt{mk}}$. Kritis persis di $\zeta=1$. Untuk $\zeta<1$ frekuensinya $\omega_d=\omega_0\sqrt{1-\zeta^2}$. ¦ Divide by $m$: $y''+2\zeta\omega_0y'+\omega_0^2y=0$ with $\omega_0=\sqrt{\frac km}$ and $\zeta=\frac c{2\sqrt{mk}}$. Critical is exactly $\zeta=1$. For $\zeta<1$ the frequency is $\omega_d=\omega_0\sqrt{1-\zeta^2}$.
& pd-redam Dilepas dari 1, diam, dengan $\omega_0=1$. Lewat $\zeta=1$ menambah redaman malah **memperlambat** kembalinya. ¦ Released at rest from 1, with $\omega_0=1$. Beyond $\zeta=1$ more damping makes the return **slower**.
{= Penutup pintu: momen inersia 10 kg·m², pegas 40 N·m/rad. Redaman kritisnya berapa, dan berapa lama sampai sisa sudutnya 5%? ¦ A door closer: moment of inertia 10 kg·m², spring 40 N·m/rad. What is the critical damping, and how long until 5% of the angle is left?
. $c=2\sqrt{10\cdot40}=40$ N·m·s, $\omega_0=2$ rad/s. ¦ $c=2\sqrt{10\cdot40}=40$ N·m·s, $\omega_0=2$ rad/s.
. Dilepas diam: $\theta=\theta_0(1+2t)e^{-2t}$. $(1+x)e^{-x}=0.05$ di $x=4.744$, jadi $t=2.37$ detik. ¦ Released at rest: $\theta=\theta_0(1+2t)e^{-2t}$. $(1+x)e^{-x}=0.05$ at $x=4.744$, so $t=2.37$ seconds.
}
# Tantangan ¦ Challenges
{ (Wronskian) $W=y_1y_2'-y_1'y_2$ untuk dua solusi $y''+p(t)y'+q(t)y=0$. Buktikan $W(t)=W(0)e^{-\int_0^tp}$. Apa akibatnya? ¦ (The Wronskian) $W=y_1y_2'-y_1'y_2$ for two solutions of $y''+p(t)y'+q(t)y=0$. Prove $W(t)=W(0)e^{-\int_0^tp}$. What follows?
. $W'=y_1y_2''-y_1''y_2=y_1(-py_2'-qy_2)-y_2(-py_1'-qy_1)=-pW$ ✓. Linear orde satu. ¦ $W'=y_1y_2''-y_1''y_2=y_1(-py_2'-qy_2)-y_2(-py_1'-qy_1)=-pW$ ✓. First-order linear.
. Jadi $W$ nol di mana-mana atau nggak pernah nol. Dua solusi bebas linear tetap bebas selamanya, dan nggak mungkin nol di waktu yang sama. $\blacksquare$ ¦ So $W$ is zero everywhere or never. Two independent solutions stay independent forever, and can never vanish at the same moment. $\blacksquare$
}
{ (Paling banyak sekali) Buktikan bahwa untuk $\zeta\ge1$, gerakannya melewati setimbang paling banyak **satu kali**, dari syarat awal apa pun. ¦ (At most once) Prove that for $\zeta\ge1$ the motion passes the equilibrium at most **once**, from any start.
. $\zeta=1$: $(A+Bt)e^{rt}=0$ cuma di $t=-\frac AB$ ✓. ¦ $\zeta=1$: $(A+Bt)e^{rt}=0$ only at $t=-\frac AB$ ✓.
. $\zeta>1$: $Ae^{r_1t}+Be^{r_2t}=0$ berarti $e^{(r_1-r_2)t}=-\frac BA$. Kirinya monoton, jadi paling banyak satu jawaban. Ia **bisa** lewat sekali, kalau didorong cukup keras. $\blacksquare$ ¦ $\zeta>1$: $Ae^{r_1t}+Be^{r_2t}=0$ means $e^{(r_1-r_2)t}=-\frac BA$. The left side is monotonic, so at most one answer. It **can** pass once, if pushed hard enough. $\blacksquare$
}
{ (Euler-Cauchy) Selesaikan $t^2y''+3ty'+10y=0$ untuk $t>0$, $y(1)=1$, $y'(1)=0$. ¦ (Euler-Cauchy) Solve $t^2y''+3ty'+10y=0$ for $t>0$, $y(1)=1$, $y'(1)=0$.
. Coba $y=t^s$: $s(s-1)+3s+10=s^2+2s+10=0$, $s=-1\pm3i$. ¦ Try $y=t^s$: $s(s-1)+3s+10=s^2+2s+10=0$, $s=-1\pm3i$.
. $t^{3i}=e^{3i\ln t}$. $y=\frac1t\left(\cos(3\ln t)+\frac13\sin(3\ln t)\right)$. Substitusi $x=\ln t$ memang mengubahnya jadi koefisien konstan. $\blacksquare$ ¦ $t^{3i}=e^{3i\ln t}$. $y=\frac1t\left(\cos(3\ln t)+\frac13\sin(3\ln t)\right)$. The substitution $x=\ln t$ indeed turns it into constant coefficients. $\blacksquare$
}
? $y''+6y'+9y=0$. Solusi umumnya? ¦ $y''+6y'+9y=0$. The general solution?
+ $(A+Bt)e^{-3t}$
- $Ae^{-3t}+Be^{3t}$
- $Ae^{-3t}$
- $A\cos3t+B\sin3t$
^ $(r+3)^2=0$.
? $2y''+cy'+8y=0$. $c$ untuk redaman kritis? ¦ $2y''+cy'+8y=0$. $c$ for critical damping?
+ 8
- 4
- 16
- 2
^ $c^2=4\cdot2\cdot8=64$.
? $\zeta=0.6$, $\omega_0=10$ rad/s. Frekuensi ayunannya? ¦ $\zeta=0.6$, $\omega_0=10$ rad/s. The frequency of the oscillation?
+ 8 rad/s
- 6 rad/s
- 10 rad/s
- 4 rad/s
^ $10\sqrt{1-0.36}$.
? Akar karakteristiknya $-1$ dan $-100$. Setelah sebentar, yang kelihatan? ¦ The characteristic roots are $-1$ and $-100$. After a short while, what do you see?
+ $e^{-t}$
- $e^{-100t}$
- $e^{-101t}$
- Osilasi ¦ An oscillation
^ Yang lambat menang. ¦ The slow one wins.
? Persamaan orde dua real dengan solusi $e^{-t}\cos2t$? ¦ The real second-order equation with the solution $e^{-t}\cos2t$?
+ $y''+2y'+5y=0$
- $y''+y'+4y=0$
- $y''-2y'+5y=0$
- $y''+2y'+4y=0$
^ $(r+1)^2+4$.
? Mana yang **bukan** ruang solusi persamaan linear homogen? ¦ Which is **not** the solution space of a homogeneous linear equation?
+ Semua $\cos(\omega t)$ dengan $\omega$ sembarang ¦ All $\cos(\omega t)$ with any $\omega$
- $Ae^{t}+Be^{-t}$
- $(A+Bt)e^{2t}$
- $A+Bt$
^ Jumlah dua kosinus berfrekuensi beda nggak ada di dalamnya. ¦ The sum of two cosines of different frequencies is not in the set.
`),
lesson('pd-resonansi', 'pd-dua', 'Respons eksponensial dan resonansi ¦ Exponential response and resonance', 'Masukan eksponensial dibagi dengan polinom karakteristik. Kalau pembaginya nol, amplitudonya tumbuh tanpa batas. ¦ An exponential input is divided by the characteristic polynomial. If that divisor is zero, the amplitude grows without bound.', String.raw`
. Dorong ayunan di waktu yang tepat dan ia naik makin tinggi. Satu rumus menghitung ini, dan juga semua keadaan tunak yang bukan resonansi. ¦ Push a swing at the right moments and it goes higher and higher. One formula computes this, and every steady state that is not resonant as well.
# Rumus respons eksponensial ¦ The exponential response formula
{! $P(D)y=e^{rt}$ punya solusi $\frac{e^{rt}}{P(r)}$ kalau $P(r)\ne0$, dan $\frac{te^{rt}}{P'(r)}$ kalau $P(r)=0$, $P'(r)\ne0$. ¦ $P(D)y=e^{rt}$ has the solution $\frac{e^{rt}}{P(r)}$ if $P(r)\ne0$, and $\frac{te^{rt}}{P'(r)}$ if $P(r)=0$, $P'(r)\ne0$.
. **Asumsi:** $P$ polinom berkoefisien konstan, $D=\frac d{dt}$, dan $r$ boleh kompleks. ¦ **Assumption:** $P$ is a polynomial with constant coefficients, $D=\frac d{dt}$, and $r$ may be complex.
. $P(D)e^{rt}=P(r)e^{rt}$, lalu bagi ✓. ¦ $P(D)e^{rt}=P(r)e^{rt}$, then divide ✓.
. Dari pelajaran lalu $P(D)\left(te^{rt}\right)=(P'(r)+tP(r))e^{rt}$, yang di sini $P'(r)e^{rt}$. $\blacksquare$ ¦ From the last lesson $P(D)\left(te^{rt}\right)=(P'(r)+tP(r))e^{rt}$, which here is $P'(r)e^{rt}$. $\blacksquare$
. **Batas berlakunya:** kalau $P'(r)=0$ juga, lanjut ke $\frac{t^2e^{rt}}{P''(r)}$, dan seterusnya. Masukan yang bukan eksponensial dipecah dulu jadi eksponensial, dan itulah pekerjaan Fourier dan Laplace. ¦ **Where it stops:** if $P'(r)=0$ too, go on to $\frac{t^2e^{rt}}{P''(r)}$, and so on. Inputs that are not exponential are first split into exponentials, which is the job of Fourier and Laplace.
}
{= Keadaan tunak $y''+2y'+10y=\cos3t$? ¦ The steady state of $y''+2y'+10y=\cos3t$?
. $P(3i)=-9+6i+10=1+6i$. $y=\operatorname{Re}\frac{e^{3it}}{1+6i}$: amplitudo $\frac1{\sqrt{37}}=0.164$, terlambat $\arctan6=80.5°$. ¦ $P(3i)=-9+6i+10=1+6i$. $y=\operatorname{Re}\frac{e^{3it}}{1+6i}$: amplitude $\frac1{\sqrt{37}}=0.164$, late by $\arctan6=80.5°$.
}
{= $y''+9y=\cos3t$, mulai dari diam. ¦ $y''+9y=\cos3t$, starting at rest.
. $P(3i)=0$, $P'(3i)=6i$: $y=\operatorname{Re}\frac{te^{3it}}{6i}=\frac{t\sin3t}6$. Syarat awalnya sudah nol ✓. ¦ $P(3i)=0$, $P'(3i)=6i$: $y=\operatorname{Re}\frac{te^{3it}}{6i}=\frac{t\sin3t}6$. The initial conditions are already zero ✓.
. Setelah 60 satuan waktu amplitudonya 10, dari dorongan yang besarnya cuma 1. ¦ After 60 units of time the amplitude is 10, from a push of size 1.
}
# Dari layangan ke resonansi ¦ From beats to resonance
. Tanpa redaman dan mulai dari diam, $y''+\omega_0^2y=\cos\omega t$ memberi ¦ Undamped and starting at rest, $y''+\omega_0^2y=\cos\omega t$ gives
= y=\frac{\cos\omega t-\cos\omega_0t}{\omega_0^2-\omega^2}=\frac{2}{\omega_0^2-\omega^2}\,\sin\frac{(\omega_0-\omega)t}2\,\sin\frac{(\omega_0+\omega)t}2
. Kalau $\omega$ dekat $\omega_0$: getaran cepat di dalam selubung lambat. Itulah **layangan**. Saat $\omega\to\omega_0$ selubungnya jadi garis lurus $\frac t{2\omega_0}$. ¦ If $\omega$ is close to $\omega_0$: a fast vibration inside a slow envelope. That is a **beat**. As $\omega\to\omega_0$ the envelope becomes the straight line $\frac t{2\omega_0}$.
& pd-layang $y''+y=\cos\omega t$ dari diam. Dekatkan $\omega$ ke 1: layangannya makin panjang dan makin tinggi. ¦ $y''+y=\cos\omega t$ from rest. Move $\omega$ towards 1: the beats get longer and higher.
# Dengan redaman: puncak dan Q ¦ With damping: the peak and Q
{! $y''+2\zeta\omega_0y'+\omega_0^2y=\omega_0^2\cos\omega t$ punya penguatan terbesar $\frac1{2\zeta\sqrt{1-\zeta^2}}$ di $\omega_r=\omega_0\sqrt{1-2\zeta^2}$, kalau $\zeta<\frac1{\sqrt2}$. ¦ $y''+2\zeta\omega_0y'+\omega_0^2y=\omega_0^2\cos\omega t$ has its largest gain $\frac1{2\zeta\sqrt{1-\zeta^2}}$ at $\omega_r=\omega_0\sqrt{1-2\zeta^2}$, if $\zeta<\frac1{\sqrt2}$.
. **Asumsi:** transiennya sudah mati. Tulis $x=\frac{\omega^2}{\omega_0^2}$. ¦ **Assumption:** the transient has died out. Write $x=\frac{\omega^2}{\omega_0^2}$.
. $\frac1{|G|^2}=(1-x)^2+4\zeta^2x$: parabola di $x$, minimumnya di $x=1-2\zeta^2$ ✓. ¦ $\frac1{|G|^2}=(1-x)^2+4\zeta^2x$: a parabola in $x$, with its minimum at $x=1-2\zeta^2$ ✓.
. Nilainya di sana $4\zeta^4+4\zeta^2-8\zeta^4=4\zeta^2(1-\zeta^2)$ ✓. $\blacksquare$ ¦ Its value there is $4\zeta^4+4\zeta^2-8\zeta^4=4\zeta^2(1-\zeta^2)$ ✓. $\blacksquare$
. **Batas berlakunya:** untuk $\zeta\ge\frac1{\sqrt2}$ nggak ada puncak sama sekali. Dan ada tiga frekuensi yang gampang tertukar: $\omega_0$ (fase tepat $90°$), $\omega_d$ (ayunan bebas), $\omega_r$ (amplitudo terbesar). ¦ **Where it stops:** for $\zeta\ge\frac1{\sqrt2}$ there is no peak at all. And three frequencies are easily confused: $\omega_0$ (phase exactly $90°$), $\omega_d$ (free swinging), $\omega_r$ (largest amplitude).
}
. Faktor kualitas $Q=\frac1{2\zeta}$ adalah penguatan persis di $\omega_0$. Ia juga $\frac{\omega_0}{\Delta\omega}$, dan $2\pi$ kali energi tersimpan dibagi energi hilang per putaran. ¦ The quality factor $Q=\frac1{2\zeta}$ is the gain exactly at $\omega_0$. It is also $\frac{\omega_0}{\Delta\omega}$, and $2\pi$ times the stored energy over the energy lost per cycle.
# Tantangan ¦ Challenges
{ (Lebar pita) Buktikan $\Delta\omega=\frac{\omega_0}Q$ **persis**, kalau keluarannya kecepatan $y'$ dan batasnya penguatan $\frac1{\sqrt2}$ dari puncak. ¦ (Bandwidth) Prove that $\Delta\omega=\frac{\omega_0}Q$ **exactly**, if the output is the velocity $y'$ and the limit is a gain of $\frac1{\sqrt2}$ of the peak.
. $|G_v|=\frac{\omega\,\omega_0^2}{|\omega_0^2-\omega^2+2i\zeta\omega_0\omega|}=\frac{\omega_0^2}{\left|2\zeta\omega_0+i\left(\omega-\frac{\omega_0^2}\omega\right)\right|}$. Puncaknya di $\omega_0$ ✓. ¦ $|G_v|=\frac{\omega\,\omega_0^2}{|\omega_0^2-\omega^2+2i\zeta\omega_0\omega|}=\frac{\omega_0^2}{\left|2\zeta\omega_0+i\left(\omega-\frac{\omega_0^2}\omega\right)\right|}$. The peak is at $\omega_0$ ✓.
. Batasnya $\omega-\frac{\omega_0^2}\omega=\pm2\zeta\omega_0$. Akar positif keduanya berselisih $2\zeta\omega_0$ dan hasil kalinya $\omega_0^2$. $\blacksquare$ ¦ The limits are $\omega-\frac{\omega_0^2}\omega=\pm2\zeta\omega_0$. The two positive roots differ by $2\zeta\omega_0$ and their product is $\omega_0^2$. $\blacksquare$
}
{ (Peredam getar) Mesin $m_1$ di atas pegas $k_1$ digetarkan gaya $F\cos\omega t$. Kamu menggantungkan $m_2$ lewat pegas $k_2$. Tunjukkan bahwa mesinnya bisa diam total. ¦ (The vibration absorber) A machine $m_1$ on a spring $k_1$ is shaken by $F\cos\omega t$. You hang $m_2$ from it on a spring $k_2$. Show that the machine can stand completely still.
. Cari $x_1=X_1\cos\omega t$, $x_2=X_2\cos\omega t$. Massa kedua: $(k_2-m_2\omega^2)X_2=k_2X_1$. Kalau $k_2=m_2\omega^2$, maka $X_1=0$ ✓. ¦ Look for $x_1=X_1\cos\omega t$, $x_2=X_2\cos\omega t$. The second mass: $(k_2-m_2\omega^2)X_2=k_2X_1$. If $k_2=m_2\omega^2$, then $X_1=0$ ✓.
. Massa pertama: $0=F+k_2X_2$, jadi $X_2=-\frac F{k_2}$: pegas kedua menarik persis melawan gayanya. Dipakai di gedung tinggi dan kabel listrik. Harganya: dua puncak resonansi baru di kiri dan kanan $\omega$. $\blacksquare$ ¦ The first mass: $0=F+k_2X_2$, so $X_2=-\frac F{k_2}$: the second spring pulls exactly against the force. It is used in tall buildings and on power lines. The price: two new resonance peaks on either side of $\omega$. $\blacksquare$
}
{ (Masukan polinom) Cari satu solusi $y''+3y'+2y=t^2$ dengan membagi $1$ oleh $P(D)$ sebagai deret. ¦ (Polynomial inputs) Find a solution of $y''+3y'+2y=t^2$ by dividing $1$ by $P(D)$ as a series.
. $\frac1{2+3D+D^2}=\frac12-\frac34D+\frac78D^2-\dots$. Turunan ketiga $t^2$ nol, jadi deretnya berhenti ✓. ¦ $\frac1{2+3D+D^2}=\frac12-\frac34D+\frac78D^2-\dots$. The third derivative of $t^2$ is zero, so the series stops ✓.
. $y=\frac{t^2}2-\frac{3t}2+\frac74$. Cek: $1+3\left(t-\frac32\right)+t^2-3t+\frac72=t^2$ ✓. $\blacksquare$ ¦ $y=\frac{t^2}2-\frac{3t}2+\frac74$. Check: $1+3\left(t-\frac32\right)+t^2-3t+\frac72=t^2$ ✓. $\blacksquare$
}
? $y''-y=e^{2t}$. Satu solusinya? ¦ $y''-y=e^{2t}$. A solution?
+ $\frac13e^{2t}$
- $\frac12e^{2t}$
- $\frac12te^{2t}$
- $-e^{2t}$
^ $P(2)=3$.
? $y''-y=e^t$. Satu solusinya? ¦ $y''-y=e^t$. A solution?
+ $\frac12te^t$
- $te^t$
- $e^t$
- $\frac12t^2e^t$
^ $P(1)=0$, $P'(1)=2$.
? $Q=50$. Penguatan di $\omega_0$? ¦ $Q=50$. The gain at $\omega_0$?
+ 50
- 100
- 25
- $\sqrt{50}$
^ $\frac1{2\zeta}$.
? Dua nada 440 Hz dan 443 Hz. Berapa kali keras per detik? ¦ Two tones of 440 Hz and 443 Hz. How many loud moments per second?
+ 3
- 1.5
- 6
- 441.5
^ Selubungnya $|\cos|$ dari setengah selisih, jadi puncaknya muncul sebanyak selisihnya. ¦ The envelope is $|\cos|$ of half the difference, so its peaks come as often as the difference.
? Di $\omega=\omega_0$, simpangan $y$ terhadap gayanya? ¦ At $\omega=\omega_0$, how does the displacement $y$ lag the force?
+ $90°$
- $0°$
- $180°$
- Bergantung pada $\zeta$ ¦ It depends on $\zeta$
^ $P(i\omega_0)=2i\zeta\omega_0^2$, imajiner murni. ¦ $P(i\omega_0)=2i\zeta\omega_0^2$, purely imaginary.
? $\zeta=0.8$. Di mana puncak amplitudonya ($\omega>0$)? ¦ $\zeta=0.8$. Where is the amplitude peak ($\omega>0$)?
+ Nggak ada ¦ There is none
- $0.6\omega_0$
- $\omega_0$
- $0.8\omega_0$
^ $\zeta>\frac1{\sqrt2}$.
`),
lesson('pd-deret', 'pd-dua', 'Deret Fourier untuk persamaan diferensial ¦ Fourier series for differential equations', 'Masukan periodik apa pun dipecah jadi sinus, tiap sinus dijawab satu pembagian, lalu dijumlahkan lagi. ¦ Any periodic input is split into sines, each sine is answered by one division, and the answers are added up again.', String.raw`
. [Deret Fourier](#/signals/lessons/deret-fourier) sudah kamu lihat sebagai alat sinyal. Asalnya persamaan diferensial: Fourier memakainya untuk menghitung panas di sebatang besi. Di sini periodenya $2\pi$. ¦ You have seen [Fourier series](#/signals/lessons/deret-fourier) as a signal tool. They come from differential equations: Fourier used them to compute the heat in an iron bar. The period here is $2\pi$.
= f(t)=\frac{a_0}2+\sum_{n\ge1}\left(a_n\cos nt+b_n\sin nt\right),\quad a_n=\frac1\pi\int_{-\pi}^\pi f\cos nt\,dt,\quad b_n=\frac1\pi\int_{-\pi}^\pi f\sin nt\,dt
# Ortogonalitas, lewat persamaan diferensial ¦ Orthogonality, through a differential equation
{! $\int_0^\pi\sin mx\sin nx\,dx=0$ untuk $m\ne n$, dan $\frac\pi2$ untuk $m=n$. ¦ $\int_0^\pi\sin mx\sin nx\,dx=0$ for $m\ne n$, and $\frac\pi2$ for $m=n$.
. **Asumsi:** $m,n$ bilangan bulat positif. Yang dipakai cuma $u''=-m^2u$, $v''=-n^2v$, dan nol di kedua ujung. ¦ **Assumption:** $m,n$ are positive integers. All we use is $u''=-m^2u$, $v''=-n^2v$, and zeros at both ends.
. $\int_0^\pi(u''v-uv'')dx=[u'v-uv']_0^\pi=0$, karena $u,v$ nol di ujung ✓. ¦ $\int_0^\pi(u''v-uv'')dx=[u'v-uv']_0^\pi=0$, because $u,v$ are zero at the ends ✓.
. Kirinya $(n^2-m^2)\int uv\,dx$. Jadi untuk $m\ne n$ integralnya nol ✓. Untuk $m=n$ rata-rata $\sin^2$ adalah $\frac12$ ✓. $\blacksquare$ ¦ The left side is $(n^2-m^2)\int uv\,dx$. So for $m\ne n$ the integral is zero ✓. For $m=n$ the mean of $\sin^2$ is $\frac12$ ✓. $\blacksquare$
. **Artinya:** $\frac{d^2}{dx^2}$ dengan ujung nol berperan sebagai matriks simetris, dan sinus adalah vektor eigennya. Bukti yang sama berlaku untuk tali yang tebalnya nggak rata, dengan fungsi yang bukan sinus. ¦ **What it means:** $\frac{d^2}{dx^2}$ with zero ends acts like a symmetric matrix, and the sines are its eigenvectors. The same proof works for a string of uneven thickness, with functions that are not sines.
}
{! Kalau $f$ periodik punya $k$ turunan yang kontinu, koefisiennya paling besar $\frac C{n^k}$. ¦ If a periodic $f$ has $k$ continuous derivatives, its coefficients are at most $\frac C{n^k}$.
. **Asumsi:** $f,\dots,f^{(k)}$ kontinu dan periodik. Pakai bentuk kompleks $c_n=\frac1{2\pi}\int f e^{-int}dt$. ¦ **Assumption:** $f,\dots,f^{(k)}$ are continuous and periodic. Use the complex form $c_n=\frac1{2\pi}\int f e^{-int}dt$.
. Integral parsial: suku batasnya hilang karena periodik, jadi $c_n(f')=in\,c_n(f)$ ✓. ¦ Integrate by parts: the boundary term vanishes by periodicity, so $c_n(f')=in\,c_n(f)$ ✓.
. Ulangi $k$ kali: $|c_n(f)|=\frac{|c_n(f^{(k)})|}{n^k}\le\frac{\max|f^{(k)}|}{n^k}$ ✓. $\blacksquare$ ¦ Repeat $k$ times: $|c_n(f)|=\frac{|c_n(f^{(k)})|}{n^k}\le\frac{\max|f^{(k)}|}{n^k}$ ✓. $\blacksquare$
. **Batas berlakunya:** satu lompatan memberi $\frac1n$ (gelombang kotak), satu patahan $\frac1{n^2}$ (segitiga). Osilator membagi lagi dengan $\approx n^2$, jadi keluarannya selalu lebih mulus dari masukannya. ¦ **Where it stops:** a jump gives $\frac1n$ (square wave), a corner $\frac1{n^2}$ (triangle). An oscillator divides by another $\approx n^2$, so its output is always smoother than its input.
}
# Masukan periodik ¦ Periodic inputs
{= $x''+10x=\operatorname{sq}(t)$, gelombang kotak $\pm1$ berperiode $2\pi$. Solusi periodiknya? ¦ $x''+10x=\operatorname{sq}(t)$, a $\pm1$ square wave of period $2\pi$. The periodic solution?
. $\operatorname{sq}(t)=\frac4\pi\left(\sin t+\frac13\sin3t+\frac15\sin5t+\dots\right)$. Tiap suku dibagi $10-n^2$: ¦ $\operatorname{sq}(t)=\frac4\pi\left(\sin t+\frac13\sin3t+\frac15\sin5t+\dots\right)$. Divide each term by $10-n^2$:
. $x=\frac4\pi\left(\frac{\sin t}{9}+\frac{\sin3t}{3\cdot1}+\frac{\sin5t}{5\cdot(-15)}+\dots\right)$. Amplitudonya 0.141, **0.424**, 0.017. ¦ $x=\frac4\pi\left(\frac{\sin t}{9}+\frac{\sin3t}{3\cdot1}+\frac{\sin5t}{5\cdot(-15)}+\dots\right)$. The amplitudes are 0.141, **0.424**, 0.017.
. Masukannya hampir seluruhnya $\sin t$, tapi keluarannya berayun tiga kali lebih cepat. Osilator memilih harmonik yang dekat dengan frekuensinya sendiri, dan itulah cara radio memilih stasiun. ¦ The input is mostly $\sin t$, yet the output swings three times faster. An oscillator picks the harmonic near its own frequency, which is how a radio picks a station.
}
& pd-saring Solusi periodik $x''+0.1x'+\omega_0^2x=\operatorname{sq}(t)$ (dikali $\omega_0^2$). Cari resonansinya di $\omega_0=1,3,5$. ¦ The periodic solution of $x''+0.1x'+\omega_0^2x=\operatorname{sq}(t)$ (times $\omega_0^2$). Find its resonances at $\omega_0=1,3,5$.
# Persamaan panas ¦ The heat equation
. Suhu batang sepanjang $\pi$ dengan ujung 0°: $u_t=u_{xx}$. Coba $u=T(t)\sin nx$: $T'=-n^2T$. Jadi ¦ The temperature of a bar of length $\pi$ with its ends at 0°: $u_t=u_{xx}$. Try $u=T(t)\sin nx$: $T'=-n^2T$. So
= u(x,t)=\sum_nb_ne^{-n^2t}\sin nx
{= Seluruh batang mulai dari 100°. Suhu tengahnya di $t=1$? ¦ The whole bar starts at 100°. The temperature of its middle at $t=1$?
. $b_n=\frac{400}{\pi n}$ untuk $n$ ganjil. Di $x=\frac\pi2$ tandanya berselang: $\frac{400}\pi\left(e^{-1}-\frac{e^{-9}}3+\dots\right)=46.8°$. ¦ $b_n=\frac{400}{\pi n}$ for odd $n$. At $x=\frac\pi2$ the signs alternate: $\frac{400}\pi\left(e^{-1}-\frac{e^{-9}}3+\dots\right)=46.8°$.
. Suku kedua sudah nggak kelihatan. Bentuk apa pun cepat menjadi satu sinus. ¦ The second term is already invisible. Any shape quickly becomes a single sine.
}
# Tantangan ¦ Challenges
{ (Kapan ada solusi periodik?) $f$ berperiode $2\pi$. Kapan $x''+9x=f(t)$ punya solusi berperiode $2\pi$? ¦ (When is there a periodic solution?) $f$ has period $2\pi$. When does $x''+9x=f(t)$ have a solution of period $2\pi$?
. Bandingkan koefisien: $(9-n^2)X_n=F_n$. Untuk $n\ne\pm3$ selalu bisa dibagi. Untuk $n=\pm3$ kirinya nol, jadi harus $F_{\pm3}=0$ ✓. ¦ Compare coefficients: $(9-n^2)X_n=F_n$. For $n\ne\pm3$ we can always divide. For $n=\pm3$ the left side is zero, so we need $F_{\pm3}=0$ ✓.
. Kalau terpenuhi, solusinya malah tak hingga: tambahkan $A\cos3t+B\sin3t$ berapa pun. Persis seperti $A\vec x=\vec b$ dengan $A$ singular. $\blacksquare$ ¦ If so, there are even infinitely many: add any $A\cos3t+B\sin3t$. Exactly like $A\vec x=\vec b$ with a singular $A$. $\blacksquare$
}
{ (Jumlah dari segitiga) Dari deret $|t|$ di $[-\pi,\pi]$, cari $\sum_{n\text{ ganjil}}\frac1{n^2}$, lalu $\sum\frac1{n^2}$. ¦ (A sum from a triangle) From the series of $|t|$ on $[-\pi,\pi]$, find $\sum_{n\text{ odd}}\frac1{n^2}$, then $\sum\frac1{n^2}$.
. $a_0=\pi$, $a_n=\frac2\pi\int_0^\pi t\cos nt\,dt=\frac{2((-1)^n-1)}{\pi n^2}$: $|t|=\frac\pi2-\frac4\pi\sum_{\text{ganjil}}\frac{\cos nt}{n^2}$. ¦ $a_0=\pi$, $a_n=\frac2\pi\int_0^\pi t\cos nt\,dt=\frac{2((-1)^n-1)}{\pi n^2}$: $|t|=\frac\pi2-\frac4\pi\sum_{\text{odd}}\frac{\cos nt}{n^2}$.
. $t=0$: jumlah ganjilnya $\frac{\pi^2}8$ ✓. Yang genap adalah $\frac14S$, jadi $\frac34S=\frac{\pi^2}8$, $S=\frac{\pi^2}6$. $\blacksquare$ ¦ $t=0$: the odd sum is $\frac{\pi^2}8$ ✓. The even part is $\frac14S$, so $\frac34S=\frac{\pi^2}8$, $S=\frac{\pi^2}6$. $\blacksquare$
}
{ (Senar yang dipetik) Senar sepanjang $\pi$, $u_{tt}=u_{xx}$, dipetik tepat di tengah. Harmonik mana yang nggak pernah berbunyi? Bagaimana kalau dipetik di $\frac\pi3$? ¦ (A plucked string) A string of length $\pi$, $u_{tt}=u_{xx}$, is plucked exactly in the middle. Which harmonics never sound? And when it is plucked at $\frac\pi3$?
. Bentuk awalnya segitiga dengan puncak di $p$. Dua kali integral parsial: $b_n\propto\frac{\sin np}{n^2}$ ✓. ¦ The initial shape is a triangle with its corner at $p$. Integrate by parts twice: $b_n\propto\frac{\sin np}{n^2}$ ✓.
. $p=\frac\pi2$: semua $n$ genap hilang. $p=\frac\pi3$: $n=3,6,9,\dots$ hilang. Tiap harmonik bergetar sendiri dengan $\cos nt$, jadi yang nol tetap nol. Gitar dipetik dekat ujung supaya harmoniknya kaya. $\blacksquare$ ¦ $p=\frac\pi2$: every even $n$ is missing. $p=\frac\pi3$: $n=3,6,9,\dots$ are missing. Each harmonic vibrates on its own as $\cos nt$, so a zero stays zero. Guitars are plucked near the end to get rich harmonics. $\blacksquare$
}
? $f$ ganjil dan berperiode $2\pi$. Yang nol? ¦ $f$ is odd with period $2\pi$. Which are zero?
+ Semua $a_n$ ¦ All $a_n$
- Semua $b_n$ ¦ All $b_n$
- Semua $n$ genap ¦ All even $n$
- Cuma $a_0$ ¦ Only $a_0$
^ $f\cos nt$ ganjil. ¦ $f\cos nt$ is odd.
? Koefisien gelombang segitiga turun seperti? ¦ The coefficients of a triangle wave fall like?
+ $\frac1{n^2}$
- $\frac1n$
- $\frac1{n^3}$
- $e^{-n}$
^ Kontinu, tapi turunannya melompat. ¦ Continuous, but its derivative jumps.
? $x''+16.1x=\operatorname{sq}(t)$. Harmonik terbesar di keluaran? ¦ $x''+16.1x=\operatorname{sq}(t)$. The largest harmonic in the output?
+ $n=1$
- $n=4$
- $n=3$
- $n=5$
^ $n=4$ nggak ada di gelombang kotak. $\frac1{15.1}>\frac1{3\cdot7.1}$. ¦ A square wave has no $n=4$. $\frac1{15.1}>\frac1{3\cdot7.1}$.
? Di persamaan panas, harmonik ke-5 meluruh berapa kali lebih cepat dari yang pertama? ¦ In the heat equation, how much faster does harmonic 5 decay than the first?
+ 25
- 5
- 10
- $e^5$
^ $e^{-n^2t}$.
? $\sin^2t$ sebagai deret Fourier? ¦ $\sin^2t$ as a Fourier series?
+ $\frac12-\frac12\cos2t$
- $\sin2t$
- $\frac12\sin t$
- $\frac12+\frac12\cos2t$
^ Cuma dua suku. ¦ Only two terms.
? $x''+4x=\sin t+\sin3t$. Apakah solusinya terbatas? ¦ $x''+4x=\sin t+\sin3t$. Is the solution bounded?
+ Ya, karena nggak ada suku $n=2$ ¦ Yes, as there is no $n=2$ term
- Nggak, selalu resonansi ¦ No, it always resonates
- Nggak, karena tanpa redaman ¦ No, since there is no damping
- Cuma kalau mulai dari diam ¦ Only when it starts at rest
^ $4-1$ dan $4-9$ keduanya bukan nol. ¦ $4-1$ and $4-9$ are both nonzero.
`),
lesson('pd-impuls', 'pd-dua', 'Fungsi tangga dan delta ¦ Step and delta functions', 'Pukulan palu nggak punya grafik yang wajar, tapi punya akibat yang jelas: kecepatannya melompat. ¦ A hammer blow has no decent graph, but it has a clear effect: the velocity jumps.', String.raw`
. Pukulan berlangsung sejenak, dengan gaya yang besar sekali dan nggak diketahui bentuknya. Yang penting cuma luasnya, $\int F\,dt$. Delta adalah cara menulis itu. ¦ A blow lasts an instant, with a huge force of unknown shape. All that matters is its area, $\int F\,dt$. The delta is a way to write that down.
# Delta lewat luasnya ¦ The delta through its area
. Misalkan $\delta_\epsilon$ pulsa setinggi $\frac1\epsilon$ selama $0<t<\epsilon$. ¦ Let $\delta_\epsilon$ be a pulse of height $\frac1\epsilon$ for $0<t<\epsilon$.
{! Untuk $f$ yang kontinu, $\int\delta_\epsilon(t)f(t)dt\to f(0)$. Kalau $|f'|\le M$, galatnya paling besar $\frac{M\epsilon}2$. ¦ For continuous $f$, $\int\delta_\epsilon(t)f(t)dt\to f(0)$. If $|f'|\le M$, the error is at most $\frac{M\epsilon}2$.
. **Asumsi:** $f$ kontinu di sekitar 0. ¦ **Assumption:** $f$ is continuous near 0.
. Integralnya adalah rata-rata $f$ di $[0,\epsilon]$, jadi menuju $f(0)$ ✓. ¦ The integral is the mean of $f$ over $[0,\epsilon]$, so it tends to $f(0)$ ✓.
. $\left|\frac1\epsilon\int_0^\epsilon(f(t)-f(0))dt\right|\le\frac1\epsilon\int_0^\epsilon Mt\,dt=\frac{M\epsilon}2$ ✓. $\blacksquare$ ¦ $\left|\frac1\epsilon\int_0^\epsilon(f(t)-f(0))dt\right|\le\frac1\epsilon\int_0^\epsilon Mt\,dt=\frac{M\epsilon}2$ ✓. $\blacksquare$
. **Batas berlakunya:** $\delta$ sendiri bukan fungsi. Ia cuma punya arti di dalam integral, dan $\delta(t)^2$ nggak punya arti sama sekali. ¦ **Where it stops:** $\delta$ itself is not a function. It has a meaning only inside an integral, and $\delta(t)^2$ has none at all.
}
{! Turunan fungsi tangga adalah delta: $u'=\delta$. ¦ The derivative of the step is the delta: $u'=\delta$.
. **Asumsi:** turunan umum didefinisikan lewat integral parsial: $\int g'\varphi=-\int g\varphi'$ untuk semua $\varphi$ mulus yang nol di luar selang terbatas. ¦ **Assumption:** the generalised derivative is defined through integration by parts: $\int g'\varphi=-\int g\varphi'$ for all smooth $\varphi$ that vanish outside a bounded interval.
. $-\int u\varphi'dt=-\int_0^\infty\varphi'dt=\varphi(0)$ ✓, sama dengan $\int\delta\varphi$. $\blacksquare$ ¦ $-\int u\varphi'dt=-\int_0^\infty\varphi'dt=\varphi(0)$ ✓, the same as $\int\delta\varphi$. $\blacksquare$
. Jadi fungsi yang melompat setinggi $J$ di $t=a$ punya turunan biasa ditambah $J\delta(t-a)$. ¦ So a function that jumps by $J$ at $t=a$ has its ordinary derivative plus $J\delta(t-a)$.
. **Batas berlakunya:** ini aturan untuk persamaan **linear**. Kalau $u$ dikalikan $\delta$, hasilnya bergantung pada cara kamu mendekatinya. ¦ **Where it stops:** this is a rule for **linear** equations. For the product of $u$ and $\delta$ the result depends on how you approach it.
}
# Apa yang dilakukan pukulan ¦ What a blow does
. $my''+cy'+ky=A\,\delta(t)$, dari diam. Kalau $y$ melompat, $y''$ akan memuat $\delta'$, yang nggak ada di kanan. Jadi $y$ kontinu, dan $y'$ melompat $\frac Am$. Sesudahnya persamaannya homogen. ¦ $my''+cy'+ky=A\,\delta(t)$, from rest. If $y$ jumped, $y''$ would contain $\delta'$, which is not on the right. So $y$ is continuous and $y'$ jumps by $\frac Am$. After that the equation is homogeneous.
. **Respons impuls** $w(t)$ adalah solusi untuk $\delta(t)$ dari diam. Umumnya, untuk orde $n$ dengan koefisien utama $a_n$, $w^{(n-1)}(0^+)=\frac1{a_n}$ dan semua turunan yang lebih rendah nol. ¦ The **impulse response** $w(t)$ is the solution for $\delta(t)$ from rest. In general, for order $n$ with leading coefficient $a_n$, $w^{(n-1)}(0^+)=\frac1{a_n}$ and all lower derivatives are zero.
{= Massa 2 kg di pegas 8 N/m dipukul dengan impuls 3 N·s. Geraknya? ¦ A mass of 2 kg on a spring of 8 N/m is struck with an impulse of 3 N·s. Its motion?
. $y'(0^+)=\frac32$ m/s, $\omega_0=2$: $y=0.75\sin2t$ m. ¦ $y'(0^+)=\frac32$ m/s, $\omega_0=2$: $y=0.75\sin2t$ m.
}
& pd-pulsa Pulsa berluas 1 selama $\epsilon$ pada $y''+0.4y'+4y$. Bentuk responsnya hampir nggak berubah selama $\epsilon$ jauh lebih pendek dari satu ayunan. ¦ A pulse of area 1 lasting $\epsilon$ on $y''+0.4y'+4y$. The response hardly changes as long as $\epsilon$ is much shorter than one swing.
{= Obat 100 mg disuntikkan tiap 8 jam dan dibuang dengan laju $k=0.1$ per jam. Kadar tertinggi dan terendah setelah lama? ¦ A dose of 100 mg is injected every 8 hours and removed at a rate $k=0.1$ per hour. The highest and lowest amounts in the long run?
. $y'+ky=100\sum\delta(t-8n)$: tiap suntikan melompat 100, di antaranya meluruh. Tunak: $M=Me^{-0.8}+100$. ¦ $y'+ky=100\sum\delta(t-8n)$: each injection jumps by 100, with decay in between. In the steady state $M=Me^{-0.8}+100$.
. $M=\frac{100}{1-e^{-0.8}}=181.6$ mg, dan terendah $81.6$ mg. ¦ $M=\frac{100}{1-e^{-0.8}}=181.6$ mg, and the lowest is $81.6$ mg.
}
# Tangga dan impuls ¦ Step and impulse
. Karena $u'=\delta$ dan persamaannya linear dengan koefisien konstan, respons impuls adalah **turunan** respons tangga. Di laboratorium kamu mengukur respons tangga (tutup saklar), lalu menurunkannya. ¦ Since $u'=\delta$ and the equation is linear with constant coefficients, the impulse response is the **derivative** of the step response. In the laboratory you measure the step response (close a switch) and differentiate it.
# Tantangan ¦ Challenges
{ (Menghentikan ayunan) $y''+y=\delta(t)$ dari diam. Kapan dan sebesar apa pukulan kedua supaya ia berhenti total? ¦ (Stopping a swing) $y''+y=\delta(t)$ from rest. When and how hard must a second blow be to stop it completely?
. $y=\sin t$. Pukulan cuma mengubah kecepatan, jadi harus terjadi saat $y=0$: $t=n\pi$ ✓. ¦ $y=\sin t$. A blow changes only the velocity, so it must come when $y=0$: $t=n\pi$ ✓.
. Di $t=\pi$ kecepatannya $-1$, jadi pukulan $+1$, searah yang pertama. Di $2\pi$ harus $-1$. Derek pelabuhan memindahkan beban tanpa ayunan dengan dua dorongan seperti ini (*input shaping*). $\blacksquare$ ¦ At $t=\pi$ the velocity is $-1$, so a blow of $+1$, in the same direction as the first. At $2\pi$ it must be $-1$. Harbour cranes move loads without swinging with two such pushes (*input shaping*). $\blacksquare$
}
{ (Seberapa singkat itu singkat?) Pulsa selebar $\epsilon$ dan berluas 1 bekerja pada $y''+\omega^2y$. Buktikan amplitudo sesudahnya $\frac1\omega\left|\frac{\sin(\omega\epsilon/2)}{\omega\epsilon/2}\right|$. Kapan ia **nol**? ¦ (How short is short?) A pulse of width $\epsilon$ and area 1 acts on $y''+\omega^2y$. Prove that the amplitude afterwards is $\frac1\omega\left|\frac{\sin(\omega\epsilon/2)}{\omega\epsilon/2}\right|$. When is it **zero**?
. Jumlahkan pukulan kecil: $y=\frac1{\epsilon\omega}\int_0^\epsilon\sin\omega(t-s)ds=\frac{\cos\omega(t-\epsilon)-\cos\omega t}{\epsilon\omega^2}=\frac{2\sin\frac{\omega\epsilon}2\sin\omega\left(t-\frac\epsilon2\right)}{\epsilon\omega^2}$ ✓. ¦ Add up small blows: $y=\frac1{\epsilon\omega}\int_0^\epsilon\sin\omega(t-s)ds=\frac{\cos\omega(t-\epsilon)-\cos\omega t}{\epsilon\omega^2}=\frac{2\sin\frac{\omega\epsilon}2\sin\omega\left(t-\frac\epsilon2\right)}{\epsilon\omega^2}$ ✓.
. Nol di $\omega\epsilon=2\pi$: dorongan selama tepat satu periode nggak meninggalkan apa pun. Untuk $\omega\epsilon=0.5$ selisihnya dari delta ideal cuma 1.04%. $\blacksquare$ ¦ Zero at $\omega\epsilon=2\pi$: a push lasting exactly one period leaves nothing behind. For $\omega\epsilon=0.5$ it differs from the ideal delta by only 1.04%. $\blacksquare$
}
{ (Dua sisi) Cari solusi **terbatas** $y''-y=\delta(t)$ di seluruh garis real. ¦ (Both sides) Find the **bounded** solution of $y''-y=\delta(t)$ on the whole real line.
. Di luar 0: $y=Ae^{-t}$ di kanan dan $Be^t$ di kiri. Kontinu: $A=B$. Lompatan turunan: $-A-A=1$ ✓. ¦ Away from 0: $y=Ae^{-t}$ on the right and $Be^t$ on the left. Continuity: $A=B$. The jump of the derivative: $-A-A=1$ ✓.
. $y=-\frac12e^{-|t|}$. Bentuk ini muncul sebagai potensial yang ditapis dan korelasi derau. $\blacksquare$ ¦ $y=-\frac12e^{-|t|}$. This shape appears as a screened potential and as the correlation of noise. $\blacksquare$
}
? $\int_{-\infty}^\infty\delta(t-2)\,t^3dt$?
+ 8
- 0
- 2
- 12
^ Nilai $t^3$ di 2. ¦ The value of $t^3$ at 2.
? $3y''+y=6\delta(t)$ dari diam. $y'(0^+)$? ¦ $3y''+y=6\delta(t)$ from rest. $y'(0^+)$?
+ 2
- 6
- 18
- 0
^ $\frac Am$.
? $y'+5y=\delta(t)$ dari diam? ¦ $y'+5y=\delta(t)$ from rest?
+ $e^{-5t}$ untuk $t>0$ ¦ $e^{-5t}$ for $t>0$
- $\frac15e^{-5t}$ untuk $t>0$ ¦ $\frac15e^{-5t}$ for $t>0$
- $1-e^{-5t}$ untuk $t>0$ ¦ $1-e^{-5t}$ for $t>0$
- $te^{-5t}$ untuk $t>0$ ¦ $te^{-5t}$ for $t>0$
^ Orde satu: $y$ sendiri yang melompat 1. ¦ First order: $y$ itself jumps by 1.
? Turunan umum $|t|$ yang kedua? ¦ The second generalised derivative of $|t|$?
+ $2\delta(t)$
- $\delta(t)$
- 0
- $\delta'(t)$
^ $|t|'$ melompat dari $-1$ ke 1. ¦ $|t|'$ jumps from $-1$ to 1.
? Respons tangga $1-e^{-3t}$. Respons impulsnya? ¦ The step response is $1-e^{-3t}$. The impulse response?
+ $3e^{-3t}$
- $e^{-3t}$
- $-3e^{-3t}$
- $t-\frac13$
^ Turunkan. ¦ Differentiate.
? Satuan $\delta(t)$ dengan $t$ dalam detik? ¦ The unit of $\delta(t)$ with $t$ in seconds?
+ $\text{s}^{-1}$
- Tanpa satuan ¦ No unit
- $\text{s}$
- $\text{s}^{-2}$
^ $\int\delta\,dt=1$.
`),
lesson('pd-konvolusi', 'pd-dua', 'Rumus Green dan konvolusi ¦ Green\'s formula and convolution', 'Masukan apa pun adalah deretan pukulan kecil. Kalau kamu tahu akibat satu pukulan, kamu tahu semuanya. ¦ Any input is a row of small blows. If you know the effect of one blow, you know them all.', String.raw`
. Potong masukan $f$ jadi potongan setebal $\Delta s$. Potongan di waktu $s$ adalah pukulan sebesar $f(s)\Delta s$, dan akibatnya di waktu $t$ adalah $f(s)\Delta s\,w(t-s)$. Jumlahkan: ¦ Cut the input $f$ into slices of thickness $\Delta s$. The slice at time $s$ is a blow of size $f(s)\Delta s$, and its effect at time $t$ is $f(s)\Delta s\,w(t-s)$. Add them up:
= y(t)=(w*f)(t)=\int_0^tw(t-s)f(s)\,ds
# Buktinya ¦ The proof
{! (Green) Kalau $w$ respons impuls $P(D)$, maka $y=w*f$ menyelesaikan $P(D)y=f$ dari diam. ¦ (Green) If $w$ is the impulse response of $P(D)$, then $y=w*f$ solves $P(D)y=f$ from rest.
. **Asumsi:** orde dua, $P(D)=mD^2+cD+k$ dengan koefisien konstan, $f$ kontinu untuk $t\ge0$. $w(0)=0$, $w'(0^+)=\frac1m$, dan $P(D)w=0$ untuk $t>0$. ¦ **Assumption:** second order, $P(D)=mD^2+cD+k$ with constant coefficients, $f$ continuous for $t\ge0$. $w(0)=0$, $w'(0^+)=\frac1m$, and $P(D)w=0$ for $t>0$.
. Aturan Leibniz: batas atasnya bergerak, jadi $y'=w(0)f(t)+\int_0^tw'(t-s)f(s)ds=\int_0^tw'(t-s)f(s)ds$ ✓. ¦ Leibniz's rule: the upper limit moves, so $y'=w(0)f(t)+\int_0^tw'(t-s)f(s)ds=\int_0^tw'(t-s)f(s)ds$ ✓.
. Sekali lagi: $y''=w'(0^+)f(t)+\int_0^tw''(t-s)f(s)ds$. Jadi $P(D)y=m\cdot\frac1mf(t)+\int_0^t\left[P(D)w\right](t-s)f(s)ds=f(t)$ ✓. ¦ Once more: $y''=w'(0^+)f(t)+\int_0^tw''(t-s)f(s)ds$. So $P(D)y=m\cdot\frac1mf(t)+\int_0^t\left[P(D)w\right](t-s)f(s)ds=f(t)$ ✓.
. $y(0)=y'(0)=0$ langsung terlihat ✓. $\blacksquare$ ¦ $y(0)=y'(0)=0$ is immediate ✓. $\blacksquare$
. **Batas berlakunya:** kalau koefisiennya berubah dengan waktu, akibat pukulan bergantung pada **kapan** ia terjadi, jadi $w(t-s)$ harus diganti $w(t,s)$. Syarat awal yang bukan nol ditambahkan sebagai solusi homogen. ¦ **Where it stops:** if the coefficients change with time, the effect of a blow depends on **when** it falls, so $w(t-s)$ must become $w(t,s)$. Nonzero initial conditions are added as a homogeneous solution.
}
{! $f*g=g*f$, dan $(f*g)*h=f*(g*h)$. ¦ $f*g=g*f$, and $(f*g)*h=f*(g*h)$.
. **Asumsi:** semua fungsinya nol untuk $t<0$ dan terintegralkan di selang terbatas. ¦ **Assumption:** all functions are zero for $t<0$ and integrable on bounded intervals.
. Ganti $s\to t-s$: $\int_0^tf(t-s)g(s)ds=\int_0^tf(s)g(t-s)ds$ ✓. ¦ Replace $s\to t-s$: $\int_0^tf(t-s)g(s)ds=\int_0^tf(s)g(t-s)ds$ ✓.
. Kedua sisi yang kedua adalah integral $f(a)g(b)h(c)$ di segitiga $a+b+c=t$, $a,b,c\ge0$, cuma urutannya yang beda ✓. $\blacksquare$ ¦ Both sides of the second are the integral of $f(a)g(b)h(c)$ over the triangle $a+b+c=t$, $a,b,c\ge0$, only in another order ✓. $\blacksquare$
. **Artinya:** dua filter yang dirangkai boleh ditukar urutannya. Berlaku selama keduanya linear, nggak saling membebani, dan koefisiennya konstan. ¦ **What it means:** two filters in a chain may be swapped. This holds as long as both are linear, do not load each other, and have constant coefficients.
}
& pd-tumpuk $y''+0.5y'+4y=\sin^2$-pulsa: masukannya diganti $N$ pukulan. Dengan $N$ belasan sudah nggak bisa dibedakan dari yang tepat. ¦ $y''+0.5y'+4y$ driven by a $\sin^2$ pulse that is replaced by $N$ blows. With a dozen or so it can no longer be told from the exact answer.
# Menghitungnya ¦ Computing it
{= $y''+y=t$ dari diam, lewat Green. ¦ $y''+y=t$ from rest, by Green's formula.
. $w=\sin t$. $y=\int_0^t(t-s)\sin s\,ds$ (pilih urutan yang enak) $=t-\sin t$. Cek: $\sin t+t-\sin t=t$ ✓. ¦ $w=\sin t$. $y=\int_0^t(t-s)\sin s\,ds$ (choose the convenient order) $=t-\sin t$. Check: $\sin t+t-\sin t=t$ ✓.
}
{= Zat A meluruh jadi B dengan $a=0.3$ per jam, dan B hilang dengan $b=0.1$ per jam. Mulai dari A murni. Kapan B terbanyak, dan berapa bagian dari A semula? ¦ Substance A decays into B at $a=0.3$ per hour, and B disappears at $b=0.1$ per hour. We start with pure A. When is there most B, and what fraction of the original A?
. $B'+bB=ae^{-at}$: $B=ae^{-at}*e^{-bt}=\frac a{a-b}\left(e^{-bt}-e^{-at}\right)$. ¦ $B'+bB=ae^{-at}$: $B=ae^{-at}*e^{-bt}=\frac a{a-b}\left(e^{-bt}-e^{-at}\right)$.
. $B'=0$: $t=\frac{\ln(a/b)}{a-b}=5.49$ jam, $B=0.577$. ¦ $B'=0$: $t=\frac{\ln(a/b)}{a-b}=5.49$ hours, $B=0.577$.
}
! Konvolusi yang sama, dengan cara membalik dan menggeser grafik, ada di [Konvolusi](#/signals/lessons/konvolusi). Di sini ia lahir sebagai jawaban persamaan diferensial. ¦ The same convolution, by flipping and shifting graphs, is in [Convolution](#/signals/lessons/konvolusi). Here it is born as the answer to a differential equation.
# Tantangan ¦ Challenges
{ (Masukan terburuk) $|f(t)|\le M$. Buktikan $|y(t)|\le M\int_0^\infty|w|dt$, dan bahwa batasnya bisa didekati. Hitung untuk $y''+y$ dan untuk $y'+ky$. ¦ (The worst input) $|f(t)|\le M$. Prove $|y(t)|\le M\int_0^\infty|w|dt$, and that the bound can be approached. Work it out for $y''+y$ and for $y'+ky$.
. $|y|\le\int|w(t-s)||f(s)|ds$ ✓. Pilih $f(s)=M\operatorname{sign}w(T-s)$: di $t=T$ semua sumbangannya positif, jadi $y(T)=M\int_0^T|w|$ ✓. ¦ $|y|\le\int|w(t-s)||f(s)|ds$ ✓. Choose $f(s)=M\operatorname{sign}w(T-s)$: at $t=T$ every contribution is positive, so $y(T)=M\int_0^T|w|$ ✓.
. $y'+ky$: $\frac Mk$, sama dengan masukan konstan. $y''+y$: $\int|\sin|=\infty$, masukan terburuknya gelombang kotak di frekuensi resonansi. $\blacksquare$ ¦ $y'+ky$: $\frac Mk$, the same as for a constant input. $y''+y$: $\int|\sin|=\infty$, and the worst input is a square wave at the resonant frequency. $\blacksquare$
}
{ (Pangkat) Buktikan $t^m*t^n=\frac{m!\,n!}{(m+n+1)!}t^{m+n+1}$, tanpa mengalikan binomial. ¦ (Powers) Prove $t^m*t^n=\frac{m!\,n!}{(m+n+1)!}t^{m+n+1}$ without expanding a binomial.
. $\frac{t^n}{n!}$ adalah respons impuls $D^{n+1}$, karena turunan ke-$n$ di 0 adalah 1 ✓. ¦ $\frac{t^n}{n!}$ is the impulse response of $D^{n+1}$, because its $n$-th derivative at 0 is 1 ✓.
. Merangkai $D^{m+1}$ dan $D^{n+1}$ memberi $D^{m+n+2}$, jadi $\frac{t^m}{m!}*\frac{t^n}{n!}=\frac{t^{m+n+1}}{(m+n+1)!}$ ✓. $\blacksquare$ ¦ Chaining $D^{m+1}$ and $D^{n+1}$ gives $D^{m+n+2}$, so $\frac{t^m}{m!}*\frac{t^n}{n!}=\frac{t^{m+n+1}}{(m+n+1)!}$ ✓. $\blacksquare$
}
{ (Setengah integral) Misalkan $h=\frac1{\sqrt{\pi t}}$. Buktikan $h*h=1$, lalu selesaikan persamaan Abel $\int_0^t\frac{y(s)}{\sqrt{t-s}}ds=t$. ¦ (Half an integral) Let $h=\frac1{\sqrt{\pi t}}$. Prove $h*h=1$, then solve Abel's equation $\int_0^t\frac{y(s)}{\sqrt{t-s}}ds=t$.
. $h*h=\frac1\pi\int_0^t\frac{ds}{\sqrt{s(t-s)}}$. Dengan $s=t\sin^2\theta$: $\frac1\pi\int_0^{\pi/2}2\,d\theta=1$ ✓. Jadi memakai $h$ dua kali sama dengan mengintegralkan sekali. ¦ $h*h=\frac1\pi\int_0^t\frac{ds}{\sqrt{s(t-s)}}$. With $s=t\sin^2\theta$: $\frac1\pi\int_0^{\pi/2}2\,d\theta=1$ ✓. So applying $h$ twice is the same as integrating once.
. Persamaannya $\sqrt\pi\,h*y=t$. Konvolusikan dengan $h$: $\sqrt\pi\int_0^ty=h*t=\frac4{3\sqrt\pi}t^{3/2}$. Turunkan: $y=\frac{2\sqrt t}\pi$ ✓. Arus dari kabel panjang dan difusi punya "setengah turunan" seperti ini. $\blacksquare$ ¦ The equation is $\sqrt\pi\,h*y=t$. Convolve with $h$: $\sqrt\pi\int_0^ty=h*t=\frac4{3\sqrt\pi}t^{3/2}$. Differentiate: $y=\frac{2\sqrt t}\pi$ ✓. The current into a long cable and diffusion have such "half derivatives". $\blacksquare$
}
? $1*1$ di waktu $t$? ¦ $1*1$ at time $t$?
+ $t$
- 1
- $t^2$
- $\frac{t^2}2$
^ $\int_0^t1\,ds$.
? $\delta(t-a)*f$?
+ $f(t-a)$
- $f(a)$
- $f(t)\,\delta(t-a)$
- $f(t+a)$
^ Pukulan yang ditunda menunda jawabannya. ¦ A delayed blow delays the answer.
? $e^{-t}*e^{-t}$?
+ $te^{-t}$
- $e^{-2t}$
- $\frac12e^{-2t}$
- $t^2e^{-t}$
^ $\int_0^te^{-(t-s)}e^{-s}ds$.
? $w=te^{-2t}$. Persamaannya? ¦ $w=te^{-2t}$. The equation?
+ $y''+4y'+4y=f$
- $y''+2y'+y=f$
- $y'+2y=f$
- $y''+4y=f$
^ Akar kembar $-2$, dan $w'(0)=1$. ¦ A double root $-2$, and $w'(0)=1$.
? $f$ bekerja cuma di $0<t<1$, $w$ cuma di $0<t<3$. Keluarannya paling lama sampai? ¦ $f$ acts only for $0<t<1$, $w$ only for $0<t<3$. The output lasts at most until?
+ $t=4$
- $t=3$
- $t=1$
- $t=2$
^ Lebarnya dijumlahkan. ¦ Widths add.
? Kapan $y=w*f$ **nggak** berlaku? ¦ When does $y=w*f$ **not** hold?
+ $y''+ty=f$
- $y''+3y'=f$
- $5y'+y=f$
- $y'''=f$
^ Koefisiennya bergantung waktu. ¦ A coefficient depends on time.
`),
lesson('pd-laplace', 'pd-dua', 'Transformasi Laplace ¦ The Laplace transform', 'Turunan jadi perkalian, konvolusi jadi perkalian, dan syarat awal masuk dengan sendirinya. ¦ Derivatives become products, convolutions become products, and the initial conditions come along by themselves.', String.raw`
. $F(s)=\int_0^\infty f(t)e^{-st}dt$. Versi dua sisinya, dengan daerah konvergensi, ada di [jalur Sinyal](#/signals/lessons/laplace-dua-sisi). Di sini $t\ge0$ dan tujuannya satu: masalah nilai awal. ¦ $F(s)=\int_0^\infty f(t)e^{-st}dt$. The two-sided version, with its region of convergence, is in the [Signals track](#/signals/lessons/laplace-dua-sisi). Here $t\ge0$ and there is one aim: initial value problems.
| $f(t)$ | $F(s)$
| $1$ | $\frac1s$
| $e^{at}$ | $\frac1{s-a}$
| $\frac{t^n}{n!}$ | $\frac1{s^{n+1}}$
| $\cos\omega t$ | $\frac s{s^2+\omega^2}$
| $\sin\omega t$ | $\frac\omega{s^2+\omega^2}$
| $\delta(t-a)$ | $e^{-as}$
# Tiga aturan ¦ Three rules
{! $\mathcal L\{f'\}=sF(s)-f(0)$, dan $\mathcal L\{f''\}=s^2F-sf(0)-f'(0)$. ¦ $\mathcal L\{f'\}=sF(s)-f(0)$, and $\mathcal L\{f''\}=s^2F-sf(0)-f'(0)$.
. **Asumsi:** $f$ kontinu, turunannya kontinu sepotong-sepotong, dan $|f|\le Ke^{at}$. Ambil $s>a$. ¦ **Assumption:** $f$ is continuous, its derivative piecewise continuous, and $|f|\le Ke^{at}$. Take $s>a$.
. Integral parsial: $\int_0^\infty f'e^{-st}dt=\left[fe^{-st}\right]_0^\infty+s\int_0^\infty fe^{-st}dt$. Di atas $|fe^{-st}|\le Ke^{-(s-a)t}\to0$ ✓. ¦ Integrate by parts: $\int_0^\infty f'e^{-st}dt=\left[fe^{-st}\right]_0^\infty+s\int_0^\infty fe^{-st}dt$. At the top $|fe^{-st}|\le Ke^{-(s-a)t}\to0$ ✓.
. Pakai sekali lagi untuk $f'$ ✓. $\blacksquare$ ¦ Use it once more for $f'$ ✓. $\blacksquare$
. **Batas berlakunya:** $e^{t^2}$ tumbuh terlalu cepat, dan nggak punya transformasi. Kalau $f$ melompat di 0, pakai $f(0^-)$ dan ikutkan deltanya. ¦ **Where it stops:** $e^{t^2}$ grows too fast and has no transform. If $f$ jumps at 0, use $f(0^-)$ and include the delta.
}
{! $\mathcal L\{f*g\}=F(s)G(s)$.
. **Asumsi:** keduanya paling cepat tumbuh eksponensial, jadi integral gandanya konvergen mutlak dan urutannya boleh ditukar. ¦ **Assumption:** both grow at most exponentially, so the double integral converges absolutely and may be reordered.
. $\int_0^\infty\int_0^tf(t-\tau)g(\tau)e^{-st}d\tau dt$. Tukar urutan: untuk tiap $\tau$, $t$ dari $\tau$ ke $\infty$. Tulis $t=\tau+v$: $\int_0^\infty g(\tau)e^{-s\tau}d\tau\int_0^\infty f(v)e^{-sv}dv$ ✓. $\blacksquare$ ¦ $\int_0^\infty\int_0^tf(t-\tau)g(\tau)e^{-st}d\tau dt$. Swap the order: for each $\tau$, $t$ runs from $\tau$ to $\infty$. Write $t=\tau+v$: $\int_0^\infty g(\tau)e^{-s\tau}d\tau\int_0^\infty f(v)e^{-sv}dv$ ✓. $\blacksquare$
. Jadi $P(D)y=f$ dari diam memberi $Y=\frac{F}{P(s)}$, dan $\frac1{P(s)}$ adalah transformasi $w$. Itu rumus Green lagi. ¦ So $P(D)y=f$ from rest gives $Y=\frac{F}{P(s)}$, and $\frac1{P(s)}$ is the transform of $w$. It is Green's formula again.
. **Batas berlakunya:** $\mathcal L\{fg\}\ne FG$. Hasil kali biasa jadi konvolusi di bidang $s$. ¦ **Where it stops:** $\mathcal L\{fg\}\ne FG$. An ordinary product becomes a convolution in the $s$ plane.
}
{! (Geser waktu) $\mathcal L\{u(t-a)f(t-a)\}=e^{-as}F(s)$ untuk $a\ge0$. ¦ (Time shift) $\mathcal L\{u(t-a)f(t-a)\}=e^{-as}F(s)$ for $a\ge0$.
. **Asumsi:** $a\ge0$, jadi nggak ada bagian yang terpotong di 0. ¦ **Assumption:** $a\ge0$, so nothing is cut off at 0.
. $\int_a^\infty f(t-a)e^{-st}dt=e^{-as}\int_0^\infty f(v)e^{-sv}dv$ ✓. $\blacksquare$ ¦ $\int_a^\infty f(t-a)e^{-st}dt=e^{-as}\int_0^\infty f(v)e^{-sv}dv$ ✓. $\blacksquare$
. **Batas berlakunya:** fungsinya harus ditulis dalam $t-a$ dulu. $u(t-1)t=u(t-1)\left[(t-1)+1\right]$, jadi transformasinya $e^{-s}\left(\frac1{s^2}+\frac1s\right)$. ¦ **Where it stops:** the function must first be written in terms of $t-a$. $u(t-1)t=u(t-1)\left[(t-1)+1\right]$, so its transform is $e^{-s}\left(\frac1{s^2}+\frac1s\right)$.
}
# Masalah nilai awal ¦ Initial value problems
{= $y''+3y'+2y=e^{-t}$ dari diam. ¦ $y''+3y'+2y=e^{-t}$ from rest.
. $Y=\frac1{(s+1)^2(s+2)}=\frac1{(s+1)^2}-\frac1{s+1}+\frac1{s+2}$ (tutup faktornya: $\frac1{s+2}$ di $-1$ memberi 1, $\frac1{(s+1)^2}$ di $-2$ memberi 1, sisanya dari $s\to\infty$). ¦ $Y=\frac1{(s+1)^2(s+2)}=\frac1{(s+1)^2}-\frac1{s+1}+\frac1{s+2}$ (cover up: $\frac1{s+2}$ at $-1$ gives 1, $\frac1{(s+1)^2}$ at $-2$ gives 1, the rest from $s\to\infty$).
. $y=te^{-t}-e^{-t}+e^{-2t}$. Suku $t$ muncul karena masukannya mengenai akar $-1$: resonansi versi peluruhan. ¦ $y=te^{-t}-e^{-t}+e^{-2t}$. The factor $t$ appears because the input hits the root $-1$: resonance in its decaying form.
}
{= $y''+4y=u(t)-u(t-\pi)$ dari diam: gaya 1 selama $\pi$, lalu dilepas. ¦ $y''+4y=u(t)-u(t-\pi)$ from rest: a force 1 for a time $\pi$, then released.
. $Y=\frac{1-e^{-\pi s}}{s(s^2+4)}$. $\frac1{s(s^2+4)}$ berpasangan dengan $\frac{1-\cos2t}4$. ¦ $Y=\frac{1-e^{-\pi s}}{s(s^2+4)}$. $\frac1{s(s^2+4)}$ pairs with $\frac{1-\cos2t}4$.
. Untuk $t>\pi$: $\frac{1-\cos2t}4-\frac{1-\cos2(t-\pi)}4=0$. Dilepas tepat setelah satu periode, ia berhenti total. ¦ For $t>\pi$: $\frac{1-\cos2t}4-\frac{1-\cos2(t-\pi)}4=0$. Released after exactly one period, it stops dead.
}
# Kutub bercerita ¦ The poles tell the story
. Kutub $Y$ di $\sigma\pm i\omega$ memberi $e^{\sigma t}\cos(\omega t+\phi)$. Kutub masukan memberi keadaan tunak, kutub sistem memberi transien. ¦ A pole of $Y$ at $\sigma\pm i\omega$ gives $e^{\sigma t}\cos(\omega t+\phi)$. The poles of the input give the steady state, those of the system the transient.
& pd-kutub $\frac{\omega}{(s-\sigma)^2+\omega^2}$ dengan $\omega=4$. Geser bagian real kutubnya melewati 0. ¦ $\frac{\omega}{(s-\sigma)^2+\omega^2}$ with $\omega=4$. Move the real part of the poles through 0.
# Tantangan ¦ Challenges
{ (Koefisien yang berubah) Buktikan $\mathcal L\{tf\}=-F'(s)$, lalu cari transformasi solusi $ty''+y'+ty=0$ dengan $y(0)=1$ (fungsi Bessel $J_0$). ¦ (Changing coefficients) Prove $\mathcal L\{tf\}=-F'(s)$, then find the transform of the solution of $ty''+y'+ty=0$ with $y(0)=1$ (the Bessel function $J_0$).
. Turunkan $\int fe^{-st}$ terhadap $s$ ✓. $-\left(s^2Y-s-y'(0)\right)'+(sY-1)-Y'=0$, yang jadi $(s^2+1)Y'+sY=0$. ¦ Differentiate $\int fe^{-st}$ with respect to $s$ ✓. $-\left(s^2Y-s-y'(0)\right)'+(sY-1)-Y'=0$, which becomes $(s^2+1)Y'+sY=0$.
. $Y=\frac C{\sqrt{s^2+1}}$. Karena $sY\to y(0)=1$, $C=1$ ✓. Orde dua jadi orde satu. $\blacksquare$ ¦ $Y=\frac C{\sqrt{s^2+1}}$. As $sY\to y(0)=1$, $C=1$ ✓. Second order became first order. $\blacksquare$
}
{ (Persamaan integral) Selesaikan $y(t)=1+\int_0^t\sin(t-s)\,y(s)\,ds$. ¦ (An integral equation) Solve $y(t)=1+\int_0^t\sin(t-s)\,y(s)\,ds$.
. $Y=\frac1s+\frac Y{s^2+1}$, jadi $Y\frac{s^2}{s^2+1}=\frac1s$ dan $Y=\frac1s+\frac1{s^3}$ ✓. ¦ $Y=\frac1s+\frac Y{s^2+1}$, so $Y\frac{s^2}{s^2+1}=\frac1s$ and $Y=\frac1s+\frac1{s^3}$ ✓.
. $y=1+\frac{t^2}2$. Cek di $t$ kecil: $1+\int_0^t(t-s)ds=1+\frac{t^2}2$ ✓. $\blacksquare$ ¦ $y=1+\frac{t^2}2$. Check for small $t$: $1+\int_0^t(t-s)ds=1+\frac{t^2}2$ ✓. $\blacksquare$
}
{ (Integral yang terkenal) Buktikan $\int_0^\infty\frac{f(t)}tdt=\int_0^\infty F(s)ds$, lalu hitung $\int_0^\infty\frac{\sin t}tdt$ dan $\int_0^\infty\frac{e^{-t}-e^{-3t}}tdt$. ¦ (A famous integral) Prove $\int_0^\infty\frac{f(t)}tdt=\int_0^\infty F(s)ds$, then find $\int_0^\infty\frac{\sin t}tdt$ and $\int_0^\infty\frac{e^{-t}-e^{-3t}}tdt$.
. $\int_0^\infty e^{-st}ds=\frac1t$, lalu tukar urutannya ✓ (sah kalau $\frac{f}t$ terintegralkan mutlak. Untuk $\sin$ pakai $e^{-\epsilon t}$ dulu, lalu $\epsilon\to0$). ¦ $\int_0^\infty e^{-st}ds=\frac1t$, then swap the order ✓ (valid if $\frac{f}t$ is absolutely integrable. For $\sin$ put in $e^{-\epsilon t}$ first, then let $\epsilon\to0$).
. $\int_0^\infty\frac{ds}{s^2+1}=\frac\pi2$. $\int_0^\infty\left(\frac1{s+1}-\frac1{s+3}\right)ds=\ln3$. $\blacksquare$ ¦ $\int_0^\infty\frac{ds}{s^2+1}=\frac\pi2$ and $\int_0^\infty\left(\frac1{s+1}-\frac1{s+3}\right)ds=\ln3$. $\blacksquare$
}
? $\mathcal L\{e^{-2t}\cos3t\}$?
+ $\frac{s+2}{(s+2)^2+9}$
- $\frac{s}{(s+2)^2+9}$
- $\frac3{(s+2)^2+9}$
- $\frac{s-2}{(s-2)^2+9}$
^ Ganti $s$ dengan $s+2$. ¦ Replace $s$ by $s+2$.
? $y'+y=0$, $y(0)=5$. $Y(s)$?
+ $\frac5{s+1}$
- $\frac5s$
- $\frac1{s+5}$
- $5(s+1)$
^ $sY-5+Y=0$.
? $F=\frac{e^{-3s}}{s^2}$. $f(5)$?
+ 2
- 5
- 3
- 0
^ $u(t-3)(t-3)$.
? $Y=\frac{10}{s(s+2)(s+5)}$. $y(\infty)$?
+ 1
- 10
- 0
- $\frac12$
^ $sY$ di $s=0$, semua kutub lain di kiri. ¦ $sY$ at $s=0$, all other poles are on the left.
? $\mathcal L^{-1}\left\{\frac1{(s+1)^3}\right\}$?
+ $\frac12t^2e^{-t}$
- $t^3e^{-t}$
- $\frac16t^3e^{-t}$
- $t^2e^{-t}$
^ $\frac{t^2}{2!}$ digeser. ¦ $\frac{t^2}{2!}$, shifted.
? Mana yang nggak punya transformasi Laplace? ¦ Which has no Laplace transform?
+ $e^{t^2}$
- $e^{100t}$
- $t^{100}$
- $\frac1{\sqrt t}$
^ Nggak ada $s$ yang mengalahkan $t^2$. $\frac1{\sqrt t}$ terintegralkan di 0. ¦ No $s$ beats $t^2$. $\frac1{\sqrt t}$ is integrable at 0.
`),
];
