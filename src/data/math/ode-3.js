// Differential equations 12–13: linear systems and nonlinear systems. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const SYSTEMS = [
lesson('pd-matriks', 'pd-sistem', 'Sistem linear dan eksponensial matriks ¦ Linear systems and the matrix exponential', 'Banyak variabel yang saling memengaruhi, satu matriks. Vektor eigennya adalah arah yang nggak saling mengganggu. ¦ Many variables that influence each other, one matrix. Its eigenvectors are the directions that leave each other alone.', String.raw`
. Tulis semua keadaan (posisi, kecepatan, tegangan, arus) sebagai satu vektor: $\vec x'=A\vec x$. Persamaan orde berapa pun muat di bentuk ini. $y''+cy'+ky=0$ dengan $\vec x=(y,y')$ punya $A=\begin{pmatrix}0&1\\-k&-c\end{pmatrix}$, dan polinom karakteristik $A$ persis $r^2+cr+k$. ¦ Write all states (positions, velocities, voltages, currents) as one vector: $\vec x'=A\vec x$. An equation of any order fits this form. $y''+cy'+ky=0$ with $\vec x=(y,y')$ has $A=\begin{pmatrix}0&1\\-k&-c\end{pmatrix}$, and the characteristic polynomial of $A$ is exactly $r^2+cr+k$.
# Lewat vektor eigen ¦ Through the eigenvectors
{! Kalau $A\vec v=\lambda\vec v$, maka $e^{\lambda t}\vec v$ solusi. Kalau $A$ berukuran $n\times n$ punya $n$ vektor eigen yang bebas linear, semua solusi adalah $\sum c_ke^{\lambda_kt}\vec v_k$. ¦ If $A\vec v=\lambda\vec v$, then $e^{\lambda t}\vec v$ is a solution. If the $n\times n$ matrix $A$ has $n$ independent eigenvectors, all solutions are $\sum c_ke^{\lambda_kt}\vec v_k$.
. **Asumsi:** $A$ konstan. $\lambda$ dan $\vec v$ boleh kompleks. ¦ **Assumption:** $A$ is constant. $\lambda$ and $\vec v$ may be complex.
. $\left(e^{\lambda t}\vec v\right)'=\lambda e^{\lambda t}\vec v=A\left(e^{\lambda t}\vec v\right)$ ✓. ¦ $\left(e^{\lambda t}\vec v\right)'=\lambda e^{\lambda t}\vec v=A\left(e^{\lambda t}\vec v\right)$ ✓.
. $\vec x(0)$ bisa ditulis $\sum c_k\vec v_k$ karena $\vec v_k$ sebuah basis. Keunikan bilang solusinya cuma satu, jadi pasti yang ini ✓. $\blacksquare$ ¦ $\vec x(0)$ can be written as $\sum c_k\vec v_k$ because the $\vec v_k$ are a basis. Uniqueness says there is only one solution, so it is this one ✓. $\blacksquare$
. **Batas berlakunya:** kalau vektor eigennya kurang (redaman kritis!), muncul $te^{\lambda t}$, dan kamu butuh $e^{At}$ di bawah. ¦ **Where it stops:** if there are too few eigenvectors (critical damping!), $te^{\lambda t}$ appears, and you need the $e^{At}$ below.
}
{= $x'=x+2y$, $y'=2x+y$, mulai dari $(1,0)$. ¦ $x'=x+2y$, $y'=2x+y$, starting from $(1,0)$.
. $\lambda=3$ dengan $(1,1)$ dan $\lambda=-1$ dengan $(1,-1)$. $(1,0)=\frac12(1,1)+\frac12(1,-1)$. ¦ $\lambda=3$ with $(1,1)$ and $\lambda=-1$ with $(1,-1)$. $(1,0)=\frac12(1,1)+\frac12(1,-1)$.
. $x=\frac12\left(e^{3t}+e^{-t}\right)$, $y=\frac12\left(e^{3t}-e^{-t}\right)$. Lama-lama semua solusi sejajar $(1,1)$. ¦ $x=\frac12\left(e^{3t}+e^{-t}\right)$, $y=\frac12\left(e^{3t}-e^{-t}\right)$. In the long run every solution lines up with $(1,1)$.
}
# Mode normal ¦ Normal modes
{= Dua massa sama ($m=1$) masing-masing di pegas $k=1$ ke dinding, dan terhubung oleh pegas lemah $\kappa=0.1$. Massa pertama ditarik lalu dilepas. Kapan geraknya hampir seluruhnya pindah ke massa kedua? ¦ Two equal masses ($m=1$), each on a spring $k=1$ to a wall, are joined by a weak spring $\kappa=0.1$. The first is pulled and released. When has nearly all the motion moved to the second?
. Jumlah $s=x_1+x_2$ dan selisih $d=x_1-x_2$ terpisah: $s''=-s$, $d''=-(1+2\kappa)d$. Frekuensinya 1 dan $\sqrt{1.2}=1.0954$. ¦ The sum $s=x_1+x_2$ and the difference $d=x_1-x_2$ separate: $s''=-s$, $d''=-(1+2\kappa)d$. Their frequencies are 1 and $\sqrt{1.2}=1.0954$.
. $x_{1,2}=\frac12\left(\cos t\pm\cos1.0954t\right)$. Saat selisih fasenya $\pi$, $x_1$ praktis diam: $t=\frac\pi{0.0954}=32.9$. Lalu semuanya kembali lagi. ¦ $x_{1,2}=\frac12\left(\cos t\pm\cos1.0954t\right)$. When their phases differ by $\pi$, $x_1$ is practically still: $t=\frac\pi{0.0954}=32.9$. Then it all comes back.
}
& pd-normal Dua massa yang terhubung pegas $\kappa$. Energinya bolak-balik, makin cepat kalau $\kappa$ makin besar. ¦ Two masses joined by a spring $\kappa$. The energy goes to and fro, faster for a larger $\kappa$.
# Eksponensial matriks ¦ The matrix exponential
= e^{At}=I+At+\frac{(At)^2}{2!}+\frac{(At)^3}{3!}+\cdots
{! $\vec x(t)=e^{At}\vec x(0)$ menyelesaikan $\vec x'=A\vec x$, untuk **setiap** $A$. Kalau $AB=BA$, $e^{A+B}=e^Ae^B$. ¦ $\vec x(t)=e^{At}\vec x(0)$ solves $\vec x'=A\vec x$ for **every** $A$. If $AB=BA$, $e^{A+B}=e^Ae^B$.
. **Asumsi:** $A$ konstan. Kalau isinya paling besar $a$, isi $A^k$ paling besar $n^{k-1}a^k$, jadi deretnya konvergen seperti $e^{nat}$ ✓. ¦ **Assumption:** $A$ is constant. If its entries are at most $a$, those of $A^k$ are at most $n^{k-1}a^k$, so the series converges like $e^{nat}$ ✓.
. Turunkan suku demi suku: $\frac{d}{dt}\frac{A^kt^k}{k!}=A\frac{A^{k-1}t^{k-1}}{(k-1)!}$, jadi $\left(e^{At}\right)'=Ae^{At}$, dan $e^{0}=I$ ✓. ¦ Differentiate term by term: $\frac{d}{dt}\frac{A^kt^k}{k!}=A\frac{A^{k-1}t^{k-1}}{(k-1)!}$, so $\left(e^{At}\right)'=Ae^{At}$, and $e^{0}=I$ ✓.
. Untuk $AB=BA$: $X(t)=e^{At}e^{Bt}$ punya $X'=Ae^{At}e^{Bt}+e^{At}Be^{Bt}=(A+B)X$, karena $B$ boleh lewat di depan $e^{At}$. Keunikan memberi $X=e^{(A+B)t}$ ✓. $\blacksquare$ ¦ For $AB=BA$: $X(t)=e^{At}e^{Bt}$ has $X'=Ae^{At}e^{Bt}+e^{At}Be^{Bt}=(A+B)X$, because $B$ may move past $e^{At}$. Uniqueness gives $X=e^{(A+B)t}$ ✓. $\blacksquare$
. **Batas berlakunya:** kalau $AB\ne BA$, rumus kedua salah. Kalau $A$ bergantung waktu, $e^{\int A}$ umumnya juga bukan solusi. ¦ **Where it stops:** if $AB\ne BA$, the second formula is false. If $A$ depends on time, $e^{\int A}$ is in general not a solution either.
}
. Tiga bentuk yang cukup untuk semua matriks $2\times2$ real: ¦ Three shapes are enough for every real $2\times2$ matrix:
| $A$ | $e^{At}$ | Gerak ¦ Motion
| $\begin{pmatrix}\lambda&0\\0&\mu\end{pmatrix}$ | $\begin{pmatrix}e^{\lambda t}&0\\0&e^{\mu t}\end{pmatrix}$ | Simpul atau pelana ¦ Node or saddle
| $\begin{pmatrix}a&-b\\b&a\end{pmatrix}$ | $e^{at}\begin{pmatrix}\cos bt&-\sin bt\\\sin bt&\cos bt\end{pmatrix}$ | Spiral ¦ Spiral
| $\begin{pmatrix}\lambda&1\\0&\lambda\end{pmatrix}$ | $e^{\lambda t}\begin{pmatrix}1&t\\0&1\end{pmatrix}$ | Simpul miring ¦ Skewed node
{! Untuk $A$ $2\times2$, semua solusi menuju nol jika dan hanya jika $\operatorname{tr}A<0$ dan $\det A>0$. ¦ For a $2\times2$ matrix $A$, all solutions tend to zero if and only if $\operatorname{tr}A<0$ and $\det A>0$.
. **Asumsi:** $A$ real. $\lambda^2-\operatorname{tr}A\,\lambda+\det A=0$. ¦ **Assumption:** $A$ is real. $\lambda^2-\operatorname{tr}A\,\lambda+\det A=0$.
. Akar kompleks: bagian realnya $\frac12\operatorname{tr}A$, dan $\det=|\lambda|^2>0$ sudah pasti ✓. ¦ Complex roots: the real part is $\frac12\operatorname{tr}A$, and $\det=|\lambda|^2>0$ holds anyway ✓.
. Akar real: keduanya negatif persis kalau hasil kalinya positif dan jumlahnya negatif ✓. $\blacksquare$ ¦ Real roots: both are negative exactly when their product is positive and their sum negative ✓. $\blacksquare$
. **Batas berlakunya:** untuk $n\ge3$ trace dan determinan nggak cukup. Pakai Routh-Hurwitz. ¦ **Where it stops:** for $n\ge3$ trace and determinant are not enough. Use Routh-Hurwitz.
}
. Dengan masukan, rumus faktor integrasi berlaku apa adanya, dan inilah pusat dari [ruang keadaan](#/signals/lessons/ko-ruang-keadaan): ¦ With an input, the integrating-factor formula carries over as it stands, and this is the centre of [state space](#/signals/lessons/ko-ruang-keadaan):
= \vec x(t)=e^{At}\vec x(0)+\int_0^te^{A(t-s)}\vec f(s)\,ds
# Tantangan ¦ Challenges
{ (Liouville) Buktikan $\det e^{At}=e^{t\operatorname{tr}A}$. Apa artinya untuk luas di bidang fase, dan untuk pegas tanpa redaman? ¦ (Liouville) Prove $\det e^{At}=e^{t\operatorname{tr}A}$. What does it mean for areas in the phase plane, and for an undamped spring?
. $e^{Ah}=I+Ah+O(h^2)$, dan $\det(I+Ah)=1+h\operatorname{tr}A+O(h^2)$. Jadi $D(t)=\det e^{At}$ memenuhi $D(t+h)=D(t)(1+h\operatorname{tr}A+\dots)$, yaitu $D'=\operatorname{tr}A\,D$ ✓. ¦ $e^{Ah}=I+Ah+O(h^2)$, and $\det(I+Ah)=1+h\operatorname{tr}A+O(h^2)$. So $D(t)=\det e^{At}$ satisfies $D(t+h)=D(t)(1+h\operatorname{tr}A+\dots)$, that is $D'=\operatorname{tr}A\,D$ ✓.
. Luas sekelompok titik awal tumbuh seperti $e^{t\operatorname{tr}A}$. Untuk pegas tanpa redaman $\operatorname{tr}A=0$: luasnya tetap. $\blacksquare$ ¦ The area of a set of starting points grows like $e^{t\operatorname{tr}A}$. For an undamped spring $\operatorname{tr}A=0$: areas are preserved. $\blacksquare$
}
{ (Nggak boleh ditukar) $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, $B=\begin{pmatrix}0&0\\1&0\end{pmatrix}$. Bandingkan $e^Ae^B$ dan $e^{A+B}$. ¦ (They do not commute) $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, $B=\begin{pmatrix}0&0\\1&0\end{pmatrix}$. Compare $e^Ae^B$ and $e^{A+B}$.
. $A^2=B^2=0$: $e^Ae^B=(I+A)(I+B)=\begin{pmatrix}2&1\\1&1\end{pmatrix}$ ✓. ¦ $A^2=B^2=0$: $e^Ae^B=(I+A)(I+B)=\begin{pmatrix}2&1\\1&1\end{pmatrix}$ ✓.
. $(A+B)^2=I$: $e^{A+B}=\begin{pmatrix}\cosh1&\sinh1\\\sinh1&\cosh1\end{pmatrix}=\begin{pmatrix}1.543&1.175\\1.175&1.543\end{pmatrix}$. Berbeda, walau determinan keduanya 1. Simulasi yang memecah gerak jadi dua bagian membuat galat dari sini. $\blacksquare$ ¦ $(A+B)^2=I$: $e^{A+B}=\begin{pmatrix}\cosh1&\sinh1\\\sinh1&\cosh1\end{pmatrix}=\begin{pmatrix}1.543&1.175\\1.175&1.543\end{pmatrix}$. Different, though both determinants are 1. Simulations that split a motion into two parts make their error here. $\blacksquare$
}
{ (Stabil tapi membesar dulu) $x'=-x+20y$, $y'=-2y$, mulai dari $(0,1)$. Kedua nilai eigennya negatif. Sebesar apa $x$ bisa jadi? ¦ (Stable but growing first) $x'=-x+20y$, $y'=-2y$, starting from $(0,1)$. Both eigenvalues are negative. How large can $x$ become?
. $y=e^{-2t}$, $x=20\left(e^{-t}-e^{-2t}\right)$. $x'=0$ di $e^{-t}=\frac12$ ✓. ¦ $y=e^{-2t}$, $x=20\left(e^{-t}-e^{-2t}\right)$. $x'=0$ at $e^{-t}=\frac12$ ✓.
. $x_{maks}=20\left(\frac12-\frac14\right)=5$, lima kali keadaan awalnya. Nilai eigen cuma bicara soal akhirnya. Vektor eigen yang hampir sejajar membolehkan lonjakan di tengah. $\blacksquare$ ¦ $x_{max}=20\left(\frac12-\frac14\right)=5$, five times the initial state. Eigenvalues speak only about the end. Nearly parallel eigenvectors allow a surge on the way. $\blacksquare$
}
? $\operatorname{tr}A=-3$, $\det A=-4$. Titik asalnya? ¦ $\operatorname{tr}A=-3$, $\det A=-4$. The origin is?
+ Pelana ¦ A saddle
- Simpul stabil ¦ A stable node
- Spiral stabil ¦ A stable spiral
- Pusat ¦ A centre
^ $\lambda=1$ dan $-4$. ¦ $\lambda=1$ and $-4$.
? $A^2=0$. $e^{At}$?
+ $I+At$
- $I$
- $e^t A$
- $At$
^ Deretnya berhenti. ¦ The series stops.
? $\left(e^{At}\right)^{-1}$?
+ $e^{-At}$
- $e^{A^{-1}t}$
- $-e^{At}$
- $e^{A^Tt}$
^ $A$ dan $-A$ boleh ditukar. ¦ $A$ and $-A$ commute.
? $\lambda=-1\pm5i$. Potret fasenya? ¦ $\lambda=-1\pm5i$. The phase portrait?
+ Spiral ke dalam ¦ A spiral inwards
- Lingkaran ¦ Circles
- Spiral ke luar ¦ A spiral outwards
- Simpul stabil ¦ A stable node
^ $e^{-t}$ kali putaran. ¦ $e^{-t}$ times a rotation.
? $\det e^A$ untuk $A=\begin{pmatrix}2&7\\0&-2\end{pmatrix}$? ¦ $\det e^A$ for $A=\begin{pmatrix}2&7\\0&-2\end{pmatrix}$?
+ 1
- $-4$
- $e^{-4}$
- $e^2$
^ $e^{\operatorname{tr}A}=e^0$.
? Dua bandul identik yang terhubung punya berapa frekuensi mode normal? ¦ Two identical coupled pendulums have how many normal-mode frequencies?
+ 2
- 1
- 4
- Tak hingga ¦ Infinitely many
^ Satu per derajat kebebasan. ¦ One per degree of freedom.
`),
lesson('pd-nonlinear', 'pd-sistem', 'Sistem nonlinear ¦ Nonlinear systems', 'Dekat titik setimbang semuanya linear. Jauh dari sana muncul hal yang nggak dimiliki sistem linear: siklus batas. ¦ Near an equilibrium everything is linear. Far from it appears something linear systems never have: a limit cycle.', String.raw`
. $x'=f(x,y)$, $y'=g(x,y)$. Hampir nggak pernah ada rumus. Strateginya: cari titik setimbang, lihat dari dekat dengan matriks, lalu sambung potongannya dengan argumen energi atau luas. ¦ $x'=f(x,y)$, $y'=g(x,y)$. There is almost never a formula. The strategy: find the equilibria, look at each closely with a matrix, then join the pieces with arguments about energy or area.
# Linearisasi ¦ Linearisation
. Di dekat setimbang $(a,b)$, $\vec u=(x-a,y-b)$ memenuhi $\vec u'\approx J\vec u$ dengan $J=\begin{pmatrix}f_x&f_y\\g_x&g_y\end{pmatrix}$ di titik itu. ¦ Near an equilibrium $(a,b)$, $\vec u=(x-a,y-b)$ satisfies $\vec u'\approx J\vec u$ with $J=\begin{pmatrix}f_x&f_y\\g_x&g_y\end{pmatrix}$ at that point.
{! Kalau semua nilai eigen $J$ punya bagian real negatif, setimbangnya stabil: solusi yang mulai cukup dekat menuju ke sana. ¦ If all eigenvalues of $J$ have negative real parts, the equilibrium is stable: solutions that start close enough tend to it.
. **Asumsi:** $f,g$ punya turunan kedua yang kontinu, jadi $\vec u'=J\vec u+\vec r$ dengan $|\vec r|\le C|\vec u|^2$ di dekat 0. ¦ **Assumption:** $f,g$ have continuous second derivatives, so $\vec u'=J\vec u+\vec r$ with $|\vec r|\le C|\vec u|^2$ near 0.
. $P=\int_0^\infty e^{J^Tt}e^{Jt}dt$ konvergen, simetris, dan definit positif. $J^TP+PJ=\int_0^\infty\frac d{dt}\left(e^{J^Tt}e^{Jt}\right)dt=-I$ ✓. ¦ $P=\int_0^\infty e^{J^Tt}e^{Jt}dt$ converges and is symmetric and positive definite. $J^TP+PJ=\int_0^\infty\frac d{dt}\left(e^{J^Tt}e^{Jt}\right)dt=-I$ ✓.
. "Energi" $V=\vec u^TP\vec u$: $V'=-|\vec u|^2+2\vec u^TP\vec r\le-|\vec u|^2\left(1-2C\|P\||\vec u|\right)$. Untuk $|\vec u|$ kecil ini $\le-\frac12|\vec u|^2\le-\frac V{2\|P\|}$, jadi $V\to0$ secara eksponensial ✓. $\blacksquare$ ¦ The "energy" $V=\vec u^TP\vec u$: $V'=-|\vec u|^2+2\vec u^TP\vec r\le-|\vec u|^2\left(1-2C\|P\||\vec u|\right)$. For small $|\vec u|$ this is $\le-\frac12|\vec u|^2\le-\frac V{2\|P\|}$, so $V\to0$ exponentially ✓. $\blacksquare$
. **Batas berlakunya:** kalau bagian realnya persis nol, linearisasi nggak memutuskan apa-apa. $x'=y\pm x^3$, $y'=-x\pm y^3$ punya $J$ yang sama, tapi yang satu spiral ke luar dan yang lain ke dalam. ¦ **Where it stops:** if the real part is exactly zero, linearisation decides nothing. $x'=y\pm x^3$, $y'=-x\pm y^3$ share the same $J$, yet one spirals outwards and the other inwards.
}
{= Bandul teredam $\theta''+0.5\theta'+\sin\theta=0$. Jenis setimbang di bawah dan di atas? ¦ A damped pendulum $\theta''+0.5\theta'+\sin\theta=0$. The kind of equilibrium at the bottom and at the top?
. $J=\begin{pmatrix}0&1\\-\cos\theta&-0.5\end{pmatrix}$. Di $\theta=0$: $\lambda=-0.25\pm0.968i$, spiral stabil ✓. ¦ $J=\begin{pmatrix}0&1\\-\cos\theta&-0.5\end{pmatrix}$. At $\theta=0$: $\lambda=-0.25\pm0.968i$, a stable spiral ✓.
. Di $\theta=\pi$: $\lambda^2+0.5\lambda-1=0$, $\lambda=0.781$ dan $-1.281$: pelana. Ada tepat satu arah yang masuk ke puncak, jadi bandul **bisa** berhenti di atas, tapi cuma dengan dorongan yang persis pas. ¦ At $\theta=\pi$: $\lambda^2+0.5\lambda-1=0$, $\lambda=0.781$ and $-1.281$: a saddle. Exactly one direction leads into the top, so the pendulum **can** stop there, but only with an exactly right push.
}
{= Dua spesies bersaing: $x'=x(3-x-2y)$, $y'=y(2-x-y)$. Siapa yang menang? ¦ Two competing species: $x'=x(3-x-2y)$, $y'=y(2-x-y)$. Who wins?
. Setimbang $(0,0)$, $(3,0)$, $(0,2)$, $(1,1)$. Di $(1,1)$: $J=\begin{pmatrix}-1&-2\\-1&-1\end{pmatrix}$, $\det=-1$: pelana. ¦ The equilibria are $(0,0)$, $(3,0)$, $(0,2)$, $(1,1)$. At $(1,1)$: $J=\begin{pmatrix}-1&-2\\-1&-1\end{pmatrix}$, $\det=-1$: a saddle.
. Di $(3,0)$ nilai eigennya $-3$ dan $2-3=-1$; di $(0,2)$ $-2$ dan $3-4=-1$. Keduanya stabil. Yang menang ditentukan titik awalnya, dan hidup berdampingan nggak stabil. ¦ At $(3,0)$ the eigenvalues are $-3$ and $2-3=-1$; at $(0,2)$ they are $-2$ and $3-4=-1$. Both are stable. The start decides the winner, and living together is unstable.
}
# Siklus batas ¦ Limit cycles
. Osilator sungguhan nggak berayun sesuai dorongan awalnya. Ia menuju **satu** amplitudo, dari dalam maupun dari luar. Contoh paling terkenal, yang lahir dari tabung radio, adalah van der Pol: ¦ A real oscillator does not swing according to its first push. It heads for **one** amplitude, from inside as well as from outside. The best-known example, born from radio valves, is van der Pol's:
= x''-\mu(1-x^2)x'+x=0
. Untuk $|x|<1$ redamannya negatif (energi masuk), untuk $|x|>1$ positif. ¦ For $|x|<1$ the damping is negative (energy flows in), for $|x|>1$ it is positive.
& pd-vdp Osilator van der Pol di bidang $(x,x')$ dari dua titik awal. Keduanya jatuh ke kurva tertutup yang sama. ¦ The van der Pol oscillator in the $(x,x')$ plane from two starting points. Both fall onto the same closed curve.
{! (Bendixson) Kalau $f_x+g_y$ selalu bertanda sama di sebuah daerah tanpa lubang, di sana nggak ada orbit tertutup. ¦ (Bendixson) If $f_x+g_y$ always has the same sign on a region without holes, there is no closed orbit in it.
. **Asumsi:** $f,g$ punya turunan yang kontinu, dan andaikan ada orbit tertutup $C$ yang mengelilingi daerah $D$. ¦ **Assumption:** $f,g$ have continuous derivatives, and suppose there is a closed orbit $C$ around a region $D$.
. [Teorema Green](#/math/lessons/mv-green): $\iint_D(f_x+g_y)dA=\oint_C(f\,dy-g\,dx)$ ✓. ¦ [Green's theorem](#/math/lessons/mv-green): $\iint_D(f_x+g_y)dA=\oint_C(f\,dy-g\,dx)$ ✓.
. Di sepanjang orbit $dx=f\,dt$, $dy=g\,dt$, jadi kanannya $\oint(fg-gf)dt=0$. Kirinya nggak nol. Bertentangan ✓. $\blacksquare$ ¦ Along an orbit $dx=f\,dt$, $dy=g\,dt$, so the right side is $\oint(fg-gf)dt=0$. The left side is not zero. A contradiction ✓. $\blacksquare$
. Jadi bandul dengan redaman ($f_x+g_y=-0.5$) nggak bisa berosilasi selamanya, dan untuk van der Pol siklusnya harus melewati daerah $|x|>1$. ¦ So a pendulum with damping ($f_x+g_y=-0.5$) cannot oscillate forever, and for van der Pol the cycle must enter the region $|x|>1$.
. **Batas berlakunya:** cuma di bidang. Dengan tiga variabel ada orbit yang nggak pernah tertutup dan nggak pernah tenang: kekacauan. ¦ **Where it stops:** only in the plane. With three variables there are orbits that never close and never settle: chaos.
}
# Tantangan ¦ Challenges
{ (Kenapa amplitudonya 2) Untuk $\mu$ kecil, taksir amplitudo siklus van der Pol dari keseimbangan energi. ¦ (Why the amplitude is 2) For small $\mu$, estimate the amplitude of the van der Pol cycle from the energy balance.
. $E=\frac12(x^2+x'^2)$, $E'=\mu(1-x^2)x'^2$. Untuk $\mu$ kecil $x\approx a\cos t$ ✓. ¦ $E=\frac12(x^2+x'^2)$, $E'=\mu(1-x^2)x'^2$. For small $\mu$, $x\approx a\cos t$ ✓.
. Per putaran: $\Delta E=\mu\left(\pi a^2-\frac{\pi a^4}4\right)$. Nol di $a=2$. Untuk $a<2$ energinya naik, untuk $a>2$ turun: stabil ✓. $\blacksquare$ ¦ Per turn: $\Delta E=\mu\left(\pi a^2-\frac{\pi a^4}4\right)$. Zero at $a=2$. For $a<2$ the energy rises, for $a>2$ it falls: stable ✓. $\blacksquare$
}
{ (Periode bandul) Dari kekekalan energi, turunkan periode bandul $\theta''=-\sin\theta$ dengan simpangan $\theta_0$, dan koreksi pertamanya. ¦ (The period of a pendulum) From energy conservation derive the period of $\theta''=-\sin\theta$ with amplitude $\theta_0$, and its first correction.
. $\frac12\theta'^2=\cos\theta-\cos\theta_0=2\left(k^2-\sin^2\frac\theta2\right)$, $k=\sin\frac{\theta_0}2$. Ganti $\sin\frac\theta2=k\sin\phi$: $T=4\int_0^{\pi/2}\frac{d\phi}{\sqrt{1-k^2\sin^2\phi}}$ ✓. ¦ $\frac12\theta'^2=\cos\theta-\cos\theta_0=2\left(k^2-\sin^2\frac\theta2\right)$, $k=\sin\frac{\theta_0}2$. Substitute $\sin\frac\theta2=k\sin\phi$: $T=4\int_0^{\pi/2}\frac{d\phi}{\sqrt{1-k^2\sin^2\phi}}$ ✓.
. $\frac1{\sqrt{1-u}}\approx1+\frac u2$, rata-rata $\sin^2$ adalah $\frac12$: $T\approx2\pi\left(1+\frac{k^2}4\right)\approx2\pi\left(1+\frac{\theta_0^2}{16}\right)$. Di $90°$ yang tepat $1.180\cdot2\pi$. $\blacksquare$ ¦ $\frac1{\sqrt{1-u}}\approx1+\frac u2$ and the mean of $\sin^2$ is $\frac12$: $T\approx2\pi\left(1+\frac{k^2}4\right)\approx2\pi\left(1+\frac{\theta_0^2}{16}\right)$. At $90°$ the exact value is $1.180\cdot2\pi$. $\blacksquare$
}
{ (Pemangsa dan mangsa) $x'=x(a-by)$, $y'=y(-c+dx)$. Buktikan orbitnya tertutup, dan bahwa rata-rata $x$ dan $y$ selama satu putaran persis nilai setimbangnya. ¦ (Predator and prey) $x'=x(a-by)$, $y'=y(-c+dx)$. Prove that the orbits are closed, and that the means of $x$ and $y$ over one cycle are exactly the equilibrium values.
. $H=dx-c\ln x+by-a\ln y$: $H'=\left(d-\frac cx\right)x(a-by)+\left(b-\frac ay\right)y(dx-c)=(dx-c)(a-by)+(by-a)(dx-c)=0$ ✓. $H$ cembung dengan satu minimum, jadi kurva ketinggiannya tertutup. ¦ $H=dx-c\ln x+by-a\ln y$: $H'=\left(d-\frac cx\right)x(a-by)+\left(b-\frac ay\right)y(dx-c)=(dx-c)(a-by)+(by-a)(dx-c)=0$ ✓. $H$ is convex with a single minimum, so its level curves are closed.
. $\frac d{dt}\ln x=a-by$. Integralkan satu putaran: $0=aT-b\int y$, jadi $\bar y=\frac ab$. Sama, $\bar x=\frac cd$ ✓. Akibatnya aneh: menangkap keduanya dengan laju sama **menaikkan** rata-rata mangsa. $\blacksquare$ ¦ $\frac d{dt}\ln x=a-by$. Integrate over one cycle: $0=aT-b\int y$, so $\bar y=\frac ab$. Likewise $\bar x=\frac cd$ ✓. A strange consequence: catching both at the same rate **raises** the mean number of prey. $\blacksquare$
}
? $J$ punya nilai eigen $\pm2i$. Setimbang sistem nonlinearnya? ¦ $J$ has eigenvalues $\pm2i$. The equilibrium of the nonlinear system?
+ Belum bisa diputuskan ¦ Cannot be decided yet
- Pasti pusat ¦ Certainly a centre
- Pasti stabil ¦ Certainly stable
- Pasti nggak stabil ¦ Certainly unstable
^ Bagian realnya nol, jadi suku berikutnya yang menentukan. ¦ The real part is zero, so the next terms decide.
? $x'=y$, $y'=x-x^3$. Titik setimbangnya? ¦ $x'=y$, $y'=x-x^3$. Its equilibria?
+ $(0,0)$ dan $(\pm1,0)$ ¦ $(0,0)$ and $(\pm1,0)$
- Cuma $(0,0)$ ¦ Only $(0,0)$
- $(\pm1,0)$ saja ¦ Only $(\pm1,0)$
- $(1,1)$ dan $(-1,-1)$ ¦ $(1,1)$ and $(-1,-1)$
^ $y=0$ dan $x(1-x^2)=0$. ¦ $y=0$ and $x(1-x^2)=0$.
? Beda siklus batas dari orbit tertutup pegas ideal? ¦ How does a limit cycle differ from the closed orbits of an ideal spring?
+ Orbit di dekatnya tertarik ke sana ¦ Nearby orbits are drawn to it
- Bentuknya selalu lingkaran ¦ It is always a circle
- Cuma ada di sistem linear ¦ It exists only in linear systems
- Periodenya selalu $2\pi$ ¦ Its period is always $2\pi$
^ Pegas ideal punya satu orbit per amplitudo, tanpa tarikan. ¦ An ideal spring has one orbit per amplitude, with no attraction.
? Bandul $\theta''=-\sin\theta$ dari bawah. Kecepatan sudut terkecil untuk mencapai puncak? ¦ A pendulum $\theta''=-\sin\theta$ from the bottom. The least angular speed to reach the top?
+ 2
- $\sqrt2$
- 1
- $\pi$
^ $\frac12\theta'^2=1-\cos\pi=2$.
? $x'=x+y^2$, $y'=2y-x$. Adakah orbit tertutup? ¦ $x'=x+y^2$, $y'=2y-x$. Are there closed orbits?
+ Nggak, $f_x+g_y=3$ ¦ No, $f_x+g_y=3$
- Ya, mengelilingi $(0,0)$ ¦ Yes, around $(0,0)$
- Ya, karena nonlinear ¦ Yes, as it is nonlinear
- Nggak bisa diketahui ¦ It cannot be known
^ Bendixson.
? $x'=x(4-x)$, $y'=-y+xy$. $J$ di $(4,0)$ punya nilai eigen? ¦ $x'=x(4-x)$, $y'=-y+xy$. The eigenvalues of $J$ at $(4,0)$?
+ $-4$ dan $3$ ¦ $-4$ and $3$
- $4$ dan $-1$ ¦ $4$ and $-1$
- $-4$ dan $-1$ ¦ $-4$ and $-1$
- $0$ dan $3$ ¦ $0$ and $3$
^ $4-2x=-4$ dan $-1+x=3$. ¦ $4-2x=-4$ and $-1+x=3$.
`),
];
