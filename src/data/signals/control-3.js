// Modelling and control, part 3: state space, state feedback, LQR, observers. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const CONTROL_STATE = [
lesson('ko-ruang-keadaan', 'ko-keadaan', 'Ruang keadaan ¦ State space', 'Satu persamaan orde n jadi n persamaan orde satu, dan aljabar linear mengambil alih. ¦ One equation of order n becomes n equations of order one, and linear algebra takes over.', String.raw`
. Fungsi alih melihat sistem dari luar: masukan dan keluaran. Tapi rangkaian punya arus dan tegangan di dalamnya, dan pesawat punya sudut yang nggak kamu ukur. **Keadaan** $x$ adalah semua yang perlu diketahui sekarang supaya masa depan bisa dihitung. Untuk sistem linear: ¦ A transfer function sees a system from outside: input and output. But a circuit has currents and voltages inside, and an aircraft has angles you do not measure. The **state** $x$ is everything you need to know now to compute the future. For linear systems:
= \dot x = Ax + Bu, \qquad y = Cx + Du
# Solusinya ¦ The solution
{! Solusinya $x(t) = e^{At}x(0) + \displaystyle\int_0^te^{A(t-\tau)}Bu(\tau)\,d\tau$. ¦ The solution is $x(t) = e^{At}x(0) + \displaystyle\int_0^te^{A(t-\tau)}Bu(\tau)\,d\tau$.
. **Asumsi:** $A$ dan $B$ konstan, $u$ kontinu sepotong-sepotong. ¦ **Assumption:** $A$ and $B$ constant, $u$ piecewise continuous.
. $e^{At} = \sum\frac{(At)^k}{k!}$ konvergen untuk semua $t$, dan turunan suku demi suku memberi $\frac{d}{dt}e^{At} = Ae^{At}$ (lihat [eksponensial matriks](#/math/lessons/la-markov)). Kalikan persamaannya dengan $e^{-At}$: ¦ $e^{At} = \sum\frac{(At)^k}{k!}$ converges for all $t$, and term-by-term differentiation gives $\frac{d}{dt}e^{At} = Ae^{At}$ (see the [matrix exponential](#/math/lessons/la-markov)). Multiply the equation by $e^{-At}$:
= \frac{d}{dt}\left(e^{-At}x\right) = e^{-At}(\dot x - Ax) = e^{-At}Bu
. Integralkan dari 0 sampai $t$, lalu kalikan $e^{At}$. $\blacksquare$ Suku pertama respons masukan-nol, suku kedua konvolusi dengan respons impuls $Ce^{At}B$. ¦ Integrate from 0 to $t$, then multiply by $e^{At}$. $\blacksquare$ The first term is the zero-input response, the second a convolution with the impulse response $Ce^{At}B$.
. **Batas berlakunya:** kalau $A$ berubah terhadap waktu, $e^{\int A}$ umumnya **salah**, karena $A(t_1)$ dan $A(t_2)$ belum tentu komutatif. ¦ **Where it stops:** if $A$ varies in time, $e^{\int A}$ is generally **wrong**, because $A(t_1)$ and $A(t_2)$ need not commute.
}
{= $A = \begin{pmatrix}0&1\\-2&-3\end{pmatrix}$. Cari $e^{At}$, lalu $x(t)$ dari $x(0) = (1, 0)$ tanpa masukan. ¦ $A = \begin{pmatrix}0&1\\-2&-3\end{pmatrix}$. Find $e^{At}$, then $x(t)$ from $x(0) = (1, 0)$ with no input.
. $\lambda^2 + 3\lambda + 2 = 0$: nilai eigen $-1$ dan $-2$. Untuk dua nilai eigen berbeda, $e^{At} = \alpha I + \beta A$ dengan $e^{\lambda_it} = \alpha + \beta\lambda_i$ (Cayley-Hamilton). Jadi $\beta = e^{-t} - e^{-2t}$ dan $\alpha = 2e^{-t} - e^{-2t}$: ¦ $\lambda^2 + 3\lambda + 2 = 0$: eigenvalues $-1$ and $-2$. For two different eigenvalues $e^{At} = \alpha I + \beta A$ with $e^{\lambda_it} = \alpha + \beta\lambda_i$ (Cayley-Hamilton). So $\beta = e^{-t} - e^{-2t}$ and $\alpha = 2e^{-t} - e^{-2t}$:
= e^{At} = \begin{pmatrix}2e^{-t}-e^{-2t} & e^{-t}-e^{-2t}\\ -2e^{-t}+2e^{-2t} & -e^{-t}+2e^{-2t}\end{pmatrix}
. $x(t)$ adalah kolom pertamanya. Cek: di $t = 0$ jadi $I$ ✓, dan turunan baris pertama adalah baris kedua ✓. ¦ $x(t)$ is its first column. Check: at $t = 0$ it is $I$ ✓, and the derivative of the first row is the second row ✓.
}
& ko-fase Lintasan $(x, \dot x)$ dari beberapa titik awal untuk $\ddot x + 2\zeta\dot x + x = 0$. Geser $\zeta$: spiral masuk, lingkaran, spiral keluar, lalu simpul. ¦ Paths $(x, \dot x)$ from several starting points for $\ddot x + 2\zeta\dot x + x = 0$. Move $\zeta$: inward spiral, circle, outward spiral, then a node.
# Hubungan dengan fungsi alih ¦ The link to transfer functions
{! $H(s) = C(sI-A)^{-1}B + D$, dan $H$ nggak berubah kalau keadaannya diganti $z = Mx$. ¦ $H(s) = C(sI-A)^{-1}B + D$, and $H$ does not change if the state is replaced by $z = Mx$.
. **Asumsi:** $x(0) = 0$, dan $M$ punya invers. ¦ **Assumption:** $x(0) = 0$, and $M$ is invertible.
. Transformasi Laplace: $sX = AX + BU$, jadi $X = (sI-A)^{-1}BU$, dan $Y = CX + DU$. ¦ Laplace transform: $sX = AX + BU$, so $X = (sI-A)^{-1}BU$, and $Y = CX + DU$.
. Dengan $z = Mx$: $\dot z = MAM^{-1}z + MBu$, $y = CM^{-1}z + Du$. Maka ¦ With $z = Mx$: $\dot z = MAM^{-1}z + MBu$, $y = CM^{-1}z + Du$. Then
= CM^{-1}(sI - MAM^{-1})^{-1}MB = CM^{-1}\,M(sI-A)^{-1}M^{-1}\,MB = C(sI-A)^{-1}B \qquad\blacksquare
. Invers matriks punya penyebut $\det(sI-A)$, jadi **kutub $H$ adalah nilai eigen $A$**. ¦ The inverse has denominator $\det(sI-A)$, so **the poles of $H$ are eigenvalues of $A$**.
. **Batas berlakunya:** kebalikannya bisa gagal. Nilai eigen yang saling hapus dengan nol nggak muncul di $H$, tapi tetap ada di dalam. Kalau nilai eigen itu di kanan, sistemnya meledak sementara $H$-nya terlihat stabil. ¦ **Where it stops:** the converse can fail. An eigenvalue cancelled by a zero does not show in $H$, but is still inside. If it lies on the right, the system explodes while $H$ looks stable.
}
{= Tulis $H = \frac{s+4}{s^2+5s+6}$ dalam **bentuk kanonik kendali**, dan cek balik. ¦ Write $H = \frac{s+4}{s^2+5s+6}$ in **controllable canonical form**, and check it.
. Buat dulu $w = \frac{1}{s^2+5s+6}u$, yaitu $\ddot w = -6w - 5\dot w + u$. Keadaannya $(w, \dot w)$. Lalu $y = \dot w + 4w$. ¦ First make $w = \frac{1}{s^2+5s+6}u$, i.e. $\ddot w = -6w - 5\dot w + u$. The state is $(w, \dot w)$. Then $y = \dot w + 4w$.
= A = \begin{pmatrix}0&1\\-6&-5\end{pmatrix}, \quad B = \begin{pmatrix}0\\1\end{pmatrix}, \quad C = \begin{pmatrix}4&1\end{pmatrix}
. Cek: $(sI-A)^{-1}B = \frac{1}{s^2+5s+6}\begin{pmatrix}1\\s\end{pmatrix}$, dikali $C$ memberi $\frac{4+s}{s^2+5s+6}$ ✓. Penyebutnya terbaca di baris terakhir $A$, pembilangnya di $C$. ¦ Check: $(sI-A)^{-1}B = \frac{1}{s^2+5s+6}\begin{pmatrix}1\\s\end{pmatrix}$, times $C$ gives $\frac{4+s}{s^2+5s+6}$ ✓. The denominator is read from the last row of $A$, the numerator from $C$.
}
# Tantangan ¦ Challenges
{ $A = \begin{pmatrix}0&1\\0&-1\end{pmatrix}$, $B = \begin{pmatrix}0\\1\end{pmatrix}$ adalah kereta dengan gesekan. Cari model diskritnya yang **tepat** untuk $u$ yang ditahan selama $T$. ¦ $A = \begin{pmatrix}0&1\\0&-1\end{pmatrix}$, $B = \begin{pmatrix}0\\1\end{pmatrix}$ is a cart with friction. Find its **exact** discrete model for $u$ held during $T$.
. Dari solusinya dengan $u$ konstan: $x[n+1] = e^{AT}x[n] + \left(\int_0^Te^{A\tau}d\tau\right)Bu[n]$. ¦ From the solution with $u$ constant: $x[n+1] = e^{AT}x[n] + \left(\int_0^Te^{A\tau}d\tau\right)Bu[n]$.
= e^{AT} = \begin{pmatrix}1 & 1-e^{-T}\\0&e^{-T}\end{pmatrix}, \qquad \int_0^T\!e^{A\tau}B\,d\tau = \begin{pmatrix}T-1+e^{-T}\\1-e^{-T}\end{pmatrix}
. Di titik-titik sampel nggak ada galat sama sekali, berapa pun $T$. Metode Euler $I + AT$ hanya suku pertamanya. ¦ At the sample points there is no error at all, whatever $T$ is. Euler's method $I + AT$ is only its first term.
}
{ Tunjukkan bahwa $\ddot y + 3\dot y + 2y = \dot u + 2u$ punya mode yang nggak terlihat dari luar, dan jelaskan kapan ia berbahaya. ¦ Show that $\ddot y + 3\dot y + 2y = \dot u + 2u$ has a mode invisible from outside, and explain when that is dangerous.
. $H = \frac{s+2}{(s+1)(s+2)} = \frac{1}{s+1}$. Bentuk kanoniknya punya nilai eigen $-1$ dan $-2$, tapi $H$ hanya punya $-1$. ¦ $H = \frac{s+2}{(s+1)(s+2)} = \frac{1}{s+1}$. Its canonical form has eigenvalues $-1$ and $-2$, but $H$ has only $-1$.
. Mode $-2$: $x(0) = (1, -2)$ memberi $x = (1,-2)e^{-2t}$ dan $y = Cx = (2,1)\cdot(1,-2)e^{-2t} = 0$. Ada gerak di dalam, dan keluarannya nol. ¦ The mode $-2$: $x(0) = (1, -2)$ gives $x = (1,-2)e^{-2t}$ and $y = Cx = (2,1)\cdot(1,-2)e^{-2t} = 0$. Something moves inside while the output is zero.
. Di sini ia meluruh, jadi aman. Ganti 2 dengan $-2$ dan mode itu tumbuh $e^{2t}$ tanpa satu tanda pun di $y$ sampai sesuatu terbakar. ¦ Here it decays, so it is harmless. Replace 2 by $-2$ and the mode grows as $e^{2t}$ without a single sign in $y$ until something burns.
}
{ $A = \begin{pmatrix}\lambda&1\\0&\lambda\end{pmatrix}$. Buktikan $e^{At} = e^{\lambda t}\begin{pmatrix}1&t\\0&1\end{pmatrix}$, dan simpulkan kapan $\mathrm{Re}\,\lambda = 0$ masih terbatas. ¦ $A = \begin{pmatrix}\lambda&1\\0&\lambda\end{pmatrix}$. Prove $e^{At} = e^{\lambda t}\begin{pmatrix}1&t\\0&1\end{pmatrix}$, and conclude when $\mathrm{Re}\,\lambda = 0$ is still bounded.
. $A = \lambda I + N$ dengan $N^2 = 0$. $I$ komutatif dengan apa pun, jadi $e^{At} = e^{\lambda t}e^{Nt} = e^{\lambda t}(I + Nt)$. $\blacksquare$ ¦ $A = \lambda I + N$ with $N^2 = 0$. $I$ commutes with anything, so $e^{At} = e^{\lambda t}e^{Nt} = e^{\lambda t}(I + Nt)$. $\blacksquare$
. Untuk $\lambda = 0$ (integrator ganda) keadaannya tumbuh seperti $t$ walaupun kedua nilai eigennya di sumbu. Jadi nilai eigen di sumbu imajiner hanya aman kalau vektor eigennya lengkap. ¦ For $\lambda = 0$ (the double integrator) the state grows like $t$ although both eigenvalues are on the axis. So eigenvalues on the imaginary axis are safe only with a full set of eigenvectors.
}
? $A = \begin{pmatrix}0&1\\-10&-7\end{pmatrix}$. Kutub sistemnya? ¦ $A = \begin{pmatrix}0&1\\-10&-7\end{pmatrix}$. The poles of the system?
+ $-2$ dan $-5$ ¦ $-2$ and $-5$
- $-10$ dan $-7$ ¦ $-10$ and $-7$
- $2$ dan $5$ ¦ $2$ and $5$
- $0$ dan $-7$ ¦ $0$ and $-7$
^ $\lambda^2 + 7\lambda + 10 = 0$.
? Berapa banyak bentuk ruang keadaan yang punya $H(s)$ sama? ¦ How many state-space forms share the same $H(s)$?
+ Tak hingga ¦ Infinitely many
- Tepat satu ¦ Exactly one
- Sebanyak orde sistemnya ¦ As many as the order
- Dua: kendali dan amatan ¦ Two: controllable and observable
^ Setiap $M$ yang punya invers memberi satu bentuk. ¦ Every invertible $M$ gives one.
? Rangkaian dengan 2 kapasitor dan 1 induktor yang bebas. Berapa keadaannya? ¦ A circuit with 2 capacitors and 1 inductor, all independent. How many states?
+ 3
- 2
- 1
- Bergantung pada jumlah resistor ¦ It depends on the number of resistors
^ Satu untuk tiap penyimpan energi. ¦ One per energy store.
? Penguatan DC dari $\dot x = Ax + Bu$, $y = Cx$ adalah... ¦ The DC gain of $\dot x = Ax + Bu$, $y = Cx$ is...
+ $-CA^{-1}B$
- $CAB$
- $CB$
- $CA^{-1}B$
^ $s = 0$ di $C(sI-A)^{-1}B$. ¦ Put $s = 0$ in $C(sI-A)^{-1}B$.
? $e^{A(t_1+t_2)} = e^{At_1}e^{At_2}$ berlaku... ¦ $e^{A(t_1+t_2)} = e^{At_1}e^{At_2}$ holds...
+ Selalu ¦ Always
- Hanya kalau $A$ diagonal ¦ Only if $A$ is diagonal
- Hanya kalau $A$ simetris ¦ Only if $A$ is symmetric
- Nggak pernah ¦ Never
^ $At_1$ dan $At_2$ komutatif. Yang bisa gagal adalah $e^{A+B} = e^Ae^B$. ¦ $At_1$ and $At_2$ commute. What can fail is $e^{A+B} = e^Ae^B$.
? $H(s) = \frac{1}{s+1}$ tapi salah satu keadaan di dalamnya tumbuh seperti $e^{3t}$. Mungkin? ¦ $H(s) = \frac{1}{s+1}$ but one state inside grows like $e^{3t}$. Possible?
+ Ya, mode itu saling hapus dengan nol ¦ Yes, that mode is cancelled by a zero
- Nggak, $H$ stabil ¦ No, $H$ is stable
- Ya, kalau masukannya tumbuh ¦ Yes, if the input grows
- Nggak, keadaannya cuma satu ¦ No, there is only one state
^ $H$ hanya melihat bagian yang terkendali dan teramati. ¦ $H$ sees only the controllable and observable part.
`),

lesson('ko-umpan-keadaan', 'ko-keadaan', 'Keterkendalian dan umpan balik keadaan ¦ Controllability and state feedback', 'Kapan masukanmu bisa membawa sistem ke mana saja, dan cara menaruh setiap kutub di tempat yang kamu mau. ¦ When your input can take the system anywhere, and how to put every pole where you want it.', String.raw`
. Kalau semua keadaan terukur, umpan baliknya $u = -Kx + k_rr$, dengan $K$ sebaris $n$ angka. Loop tertutupnya $\dot x = (A - BK)x + Bk_rr$. Pertanyaannya: nilai eigen mana yang bisa kamu capai? ¦ If every state is measured, feedback is $u = -Kx + k_rr$, with $K$ a row of $n$ numbers. The closed loop is $\dot x = (A - BK)x + Bk_rr$. The question: which eigenvalues can you reach?
# Keterkendalian ¦ Controllability
{! Dari $x(0) = 0$ setiap keadaan bisa dicapai jika dan hanya jika $\mathcal C = \begin{pmatrix}B & AB & \cdots & A^{n-1}B\end{pmatrix}$ berpangkat $n$. ¦ From $x(0) = 0$ every state can be reached if and only if $\mathcal C = \begin{pmatrix}B & AB & \cdots & A^{n-1}B\end{pmatrix}$ has rank $n$.
. **Asumsi:** $A$, $B$ konstan dan $u$ nggak dibatasi besarnya. ¦ **Assumption:** $A$, $B$ constant and no limit on the size of $u$.
. **Perlu.** Kalau pangkatnya kurang, ada $q \ne 0$ dengan $q^TA^kB = 0$ untuk $k < n$. Cayley-Hamilton menulis $A^n$ dan seterusnya sebagai kombinasi pangkat yang lebih rendah, jadi $q^TA^kB = 0$ untuk **semua** $k$, dan $q^Te^{At}B = 0$. Maka $q^Tx(t) = \int q^Te^{A(t-\tau)}Bu\,d\tau = 0$ selamanya: arah $q$ nggak tersentuh. ¦ **Necessary.** If the rank is short there is $q \ne 0$ with $q^TA^kB = 0$ for $k < n$. Cayley-Hamilton writes $A^n$ and beyond as combinations of lower powers, so $q^TA^kB = 0$ for **all** $k$, and $q^Te^{At}B = 0$. Then $q^Tx(t) = \int q^Te^{A(t-\tau)}Bu\,d\tau = 0$ forever: the direction $q$ is never touched.
. **Cukup.** Definisikan $W = \int_0^Te^{A\tau}BB^Te^{A^T\tau}d\tau$. Kalau $q^TWq = \int|q^Te^{A\tau}B|^2d\tau = 0$ maka $q^Te^{A\tau}B = 0$ untuk semua $\tau$. Turunkan berulang di $\tau = 0$: $q^TA^kB = 0$, jadi $q = 0$ karena pangkatnya penuh. Jadi $W$ punya invers, dan ¦ **Sufficient.** Define $W = \int_0^Te^{A\tau}BB^Te^{A^T\tau}d\tau$. If $q^TWq = \int|q^Te^{A\tau}B|^2d\tau = 0$ then $q^Te^{A\tau}B = 0$ for all $\tau$. Differentiate repeatedly at $\tau = 0$: $q^TA^kB = 0$, so $q = 0$ because the rank is full. So $W$ is invertible, and
= u(t) = B^Te^{A^T(T-t)}W^{-1}x_1 \quad\Rightarrow\quad x(T) = \int_0^Te^{A(T-t)}BB^Te^{A^T(T-t)}dt\;W^{-1}x_1 = x_1 \qquad\blacksquare
. **Batas berlakunya:** jawabannya ya atau tidak. Ia nggak bilang seberapa **mahal**. Kalau $W$ hampir singular, tenaganya $x_1^TW^{-1}x_1$ sangat besar, dan aktuatormu nggak akan kuat. ¦ **Where it stops:** the answer is yes or no. It does not say how **costly** it is. If $W$ is nearly singular, the energy $x_1^TW^{-1}x_1$ is huge and your actuator will not manage.
}
# Penempatan kutub ¦ Pole placement
{! Kalau $(A,B)$ terkendali (satu masukan), untuk setiap polinom yang kamu mau ada tepat satu $K$ dengan $\det(sI - A + BK)$ sama dengan polinom itu. ¦ If $(A,B)$ is controllable (one input), for every polynomial you want there is exactly one $K$ with $\det(sI - A + BK)$ equal to it.
. **Asumsi:** polinomnya monik dan berkoefisien real. ¦ **Assumption:** the polynomial is monic with real coefficients.
. **Langkah 1: ganti koordinat.** Karena $\mathcal C$ punya invers, ada baris $q^T$ dengan $q^T\mathcal C = (0, \dots, 0, 1)$. Ambil $z = Mx$ dengan baris-baris $M$: $q^T, q^TA, \dots, q^TA^{n-1}$. Barisnya bebas linear: $M\mathcal C$ segitiga dengan angka 1 di diagonal lawannya. ¦ **Step 1: change coordinates.** Since $\mathcal C$ is invertible there is a row $q^T$ with $q^T\mathcal C = (0, \dots, 0, 1)$. Take $z = Mx$, the rows of $M$ being $q^T, q^TA, \dots, q^TA^{n-1}$. They are independent: $M\mathcal C$ is triangular with ones on its anti-diagonal.
. $\dot z_1 = q^TAx + q^TBu = z_2$, dan seterusnya. Hanya baris terakhir yang memuat $u$, karena $q^TA^{n-1}B = 1$. Itu bentuk kanonik kendali, dengan baris terakhir $(-a_n, \dots, -a_1)$. ¦ $\dot z_1 = q^TAx + q^TBu = z_2$, and so on. Only the last row contains $u$, because $q^TA^{n-1}B = 1$. That is controllable canonical form, with last row $(-a_n, \dots, -a_1)$.
. **Langkah 2.** $u = -\bar Kz$ mengubah baris terakhir jadi $(-a_n - \bar k_1, \dots, -a_1 - \bar k_n)$: setiap koefisien polinomnya digeser oleh satu penguatan sendiri. Samakan dengan yang diminta, dan $K = \bar KM$ tunggal. $\blacksquare$ ¦ **Step 2.** $u = -\bar Kz$ turns the last row into $(-a_n - \bar k_1, \dots, -a_1 - \bar k_n)$: every coefficient of the polynomial is shifted by its own gain. Match it to the request, and $K = \bar KM$ is unique. $\blacksquare$
. **Batas berlakunya:** kutubnya bebas, nolnya **nggak** berubah. Dan kutub yang jauh butuh $K$ yang besar, seperti di grafik di bawah. ¦ **Where it stops:** the poles are free, the zeros do **not** move. And distant poles need a large $K$, as in the plot below.
}
{= Satelit $\ddot\theta = u$. Taruh kutubnya di $-2 \pm 2j$, dan buat $\theta$ mengikuti $r$. ¦ A satellite $\ddot\theta = u$. Put its poles at $-2 \pm 2j$, and make $\theta$ follow $r$.
. $\mathcal C = \begin{pmatrix}0&1\\1&0\end{pmatrix}$, pangkat 2 ✓. $u = -k_1\theta - k_2\dot\theta$ memberi $s^2 + k_2s + k_1$. Yang diminta $s^2 + 4s + 8$: $K = (8, 4)$. ¦ $\mathcal C = \begin{pmatrix}0&1\\1&0\end{pmatrix}$, rank 2 ✓. $u = -k_1\theta - k_2\dot\theta$ gives $s^2 + k_2s + k_1$. The request is $s^2 + 4s + 8$: $K = (8, 4)$.
. Penguatan DC-nya $\frac{k_r}{8}$, jadi $k_r = 8$. Untuk langkah 1 rad, $u(0) = 8$ rad/s². Kutub dua kali lebih jauh meminta 32. ¦ The DC gain is $\frac{k_r}{8}$, so $k_r = 8$. For a 1 rad step $u(0) = 8$ rad/s². Poles twice as far ask for 32.
}
& ko-usaha Satelit dengan kutub $-p \pm jp$. Geser $p$: responsnya memendek seperti $\frac1p$, usahanya naik seperti $p^2$. ¦ The satellite with poles $-p \pm jp$. Move $p$: the response shortens like $\frac1p$, the effort grows like $p^2$.
{= Bola melayang dari materi [Linearisasi](#/signals/lessons/ko-linearisasi): $\delta\ddot x = 1960\,\delta x - 19.6\,\delta i$. Taruh kutubnya di $-60 \pm 60j$. ¦ The floating ball from [Linearisation](#/signals/lessons/ko-linearisasi): $\delta\ddot x = 1960\,\delta x - 19.6\,\delta i$. Put its poles at $-60 \pm 60j$.
. $\delta i = -k_1\delta x - k_2\delta\dot x$ memberi $s^2 - 19.6k_2s - (1960 + 19.6k_1)$. Yang diminta $s^2 + 120s + 7200$: ¦ $\delta i = -k_1\delta x - k_2\delta\dot x$ gives $s^2 - 19.6k_2s - (1960 + 19.6k_1)$. The request is $s^2 + 120s + 7200$:
= k_2 = -6.12\ \text{A·s/m}, \qquad k_1 = -467\ \text{A/m}
. Tandanya masuk akal: bola 1 mm terlalu rendah ($\delta x > 0$) menambah arus 0.467 A. Dari 1 A, itu 47%. Simpangan 2 mm sudah hampir menggandakan arusnya, dan di sana linearisasinya sendiri sudah meragukan. ¦ The signs make sense: a ball 1 mm too low ($\delta x > 0$) adds 0.467 A. From 1 A, that is 47%. A deviation of 2 mm nearly doubles the current, and there the linearisation itself is doubtful.
}
# Tantangan ¦ Challenges
{ Dua bandul terbalik berdiri di atas satu kereta. Kapan keduanya bisa diseimbangkan dengan satu gaya? ¦ Two inverted pendulums stand on one cart. When can both be balanced with a single force?
. Masing-masing $\ddot\theta_i = \frac{g}{l_i}\theta_i - \frac{1}{l_i}u$ dengan $u$ percepatan kereta. Kalau $l_1 = l_2$, selisihnya memenuhi $\ddot\Delta = \frac gl\Delta$: $u$ hilang, dan selisih itu tumbuh tanpa bisa disentuh. ¦ Each obeys $\ddot\theta_i = \frac{g}{l_i}\theta_i - \frac{1}{l_i}u$, with $u$ the cart's acceleration. If $l_1 = l_2$ the difference satisfies $\ddot\Delta = \frac gl\Delta$: $u$ is gone, and that difference grows out of reach.
. Kalau $l_1 \ne l_2$: arah $q$ yang nggak terkendali harus tegak lurus $B$ dan jadi vektor eigen kiri $A$ (karena $q^TA^kB = 0$ untuk semua $k$, ruang $q$ seperti itu invarian terhadap $A^T$). Nilai eigennya $\pm\sqrt{g/l_1}$ dan $\pm\sqrt{g/l_2}$ semuanya berbeda, jadi tiap vektor eigen kiri hanya hidup di satu bandul, dan $q^TB \ne 0$. Terkendali. $\blacksquare$ ¦ If $l_1 \ne l_2$: an uncontrollable direction $q$ must be perpendicular to $B$ and can be taken as a left eigenvector of $A$ (since $q^TA^kB = 0$ for all $k$, the space of such $q$ is invariant under $A^T$). The eigenvalues $\pm\sqrt{g/l_1}$ and $\pm\sqrt{g/l_2}$ are all different, so each left eigenvector lives on one pendulum only, and $q^TB \ne 0$. Controllable. $\blacksquare$
. Coba dengan dua tongkat di satu telapak tangan. Panjang yang hampir sama secara teori bisa, tapi $W$ hampir singular dan tanganmu harus bergerak sangat jauh. ¦ Try it with two sticks on one palm. Nearly equal lengths are possible in theory, but $W$ is nearly singular and your hand would have to move very far.
}
{ Pindahkan satelit $\ddot\theta = u$ sejauh $d$ dari diam ke diam dalam waktu $T$ dengan $\int u^2dt$ paling kecil. ¦ Move the satellite $\ddot\theta = u$ by $d$ from rest to rest in time $T$ with the least $\int u^2dt$.
. Syaratnya $\int u\,dt = 0$ (kecepatan akhir) dan $\int(T-t)u\,dt = d$. Dari rumus Gramian, $u$ optimal berbentuk $B^Te^{A^T(T-t)}\lambda$, yaitu **linear** dalam $t$: $u = c\left(1 - \frac{2t}{T}\right)$ memenuhi syarat pertama. ¦ The conditions are $\int u\,dt = 0$ (final velocity) and $\int(T-t)u\,dt = d$. From the Gramian formula the best $u$ has the form $B^Te^{A^T(T-t)}\lambda$, i.e. **linear** in $t$: $u = c\left(1 - \frac{2t}{T}\right)$ meets the first condition.
. Yang kedua: $c\int_0^T(T-t)(1-\tfrac{2t}{T})dt = \frac{cT^2}{6} = d$, jadi $c = \frac{6d}{T^2}$ dan energinya $\frac{c^2T}{3} = \frac{12d^2}{T^3}$. ¦ The second: $c\int_0^T(T-t)(1-\tfrac{2t}{T})dt = \frac{cT^2}{6} = d$, so $c = \frac{6d}{T^2}$ and the energy is $\frac{c^2T}{3} = \frac{12d^2}{T^3}$.
. **Kenapa optimal:** $u$ lain yang memenuhi syarat sama dengan $u + v$ dengan $\int v = \int tv = 0$, jadi $v$ tegak lurus fungsi linear dan $\int(u+v)^2 = \int u^2 + \int v^2$. $\blacksquare$ Dua kali lebih cepat butuh energi 8 kali. ¦ **Why it is optimal:** any other valid input is $u + v$ with $\int v = \int tv = 0$, so $v$ is orthogonal to linear functions and $\int(u+v)^2 = \int u^2 + \int v^2$. $\blacksquare$ Twice as fast costs 8 times the energy.
}
{ Versi diskrit satelit itu $x[n+1] = \begin{pmatrix}1&T\\0&1\end{pmatrix}x[n] + \begin{pmatrix}T^2/2\\T\end{pmatrix}u[n]$. Cari $K$ yang membawa **setiap** keadaan ke nol dalam dua langkah. ¦ The discrete version of that satellite is $x[n+1] = \begin{pmatrix}1&T\\0&1\end{pmatrix}x[n] + \begin{pmatrix}T^2/2\\T\end{pmatrix}u[n]$. Find the $K$ that brings **every** state to zero in two steps.
. Taruh kedua kutub di $z = 0$. Cayley-Hamilton: matriks dengan polinom karakteristik $z^2$ memenuhi $(A-BK)^2 = 0$, jadi $x[2] = 0$. ¦ Put both poles at $z = 0$. Cayley-Hamilton: a matrix with characteristic polynomial $z^2$ satisfies $(A-BK)^2 = 0$, so $x[2] = 0$.
. Jejak: $2 - \frac{T^2}{2}k_1 - Tk_2 = 0$. Determinan: $1 + \frac{T^2}{2}k_1 - Tk_2 = 0$. Kurangkan: $k_1 = \frac{1}{T^2}$ dan $k_2 = \frac{3}{2T}$. ¦ Trace: $2 - \frac{T^2}{2}k_1 - Tk_2 = 0$. Determinant: $1 + \frac{T^2}{2}k_1 - Tk_2 = 0$. Subtract: $k_1 = \frac{1}{T^2}$ and $k_2 = \frac{3}{2T}$.
. Ini **deadbeat**, dan nggak ada padanannya di waktu kontinu. Dengan $T = 10$ ms, $k_1 = 10\,000$. Cepat dan mahal lagi. ¦ This is **deadbeat**, and continuous time has nothing like it. With $T = 10$ ms, $k_1 = 10\,000$. Fast and costly once more.
}
? $A = \begin{pmatrix}-1&0\\0&-2\end{pmatrix}$, $B = \begin{pmatrix}1\\0\end{pmatrix}$. Terkendali? ¦ $A = \begin{pmatrix}-1&0\\0&-2\end{pmatrix}$, $B = \begin{pmatrix}1\\0\end{pmatrix}$. Controllable?
+ Nggak, keadaan kedua nggak tersentuh ¦ No, the second state is never touched
- Ya ¦ Yes
- Ya, kalau $u$ cukup besar ¦ Yes, if $u$ is large enough
- Nggak, karena $A$ diagonal ¦ No, because $A$ is diagonal
^ $AB = -B$, pangkat 1. Dengan $B = (1,1)^T$ ia terkendali. ¦ $AB = -B$, rank 1. With $B = (1,1)^T$ it is controllable.
? Umpan balik keadaan mengubah... ¦ State feedback changes...
+ Kutub, tapi bukan nol ¦ The poles but not the zeros
- Nol, tapi bukan kutub ¦ The zeros but not the poles
- Keduanya ¦ Both
- Nggak keduanya ¦ Neither
^ Dalam bentuk kanonik $K$ hanya masuk ke baris terakhir $A$. $C$ tetap. ¦ In canonical form $K$ enters only the last row of $A$. $C$ stays.
? $\ddot y = 9y + u$. $K$ untuk kutub kembar di $-3$? ¦ $\ddot y = 9y + u$. $K$ for a double pole at $-3$?
+ $(18, 6)$
- $(9, 6)$
- $(0, 6)$
- $(18, 3)$
^ $s^2 + k_2s + (k_1 - 9) = s^2 + 6s + 9$.
? Satu mode nggak terkendali tapi meluruh sendiri. Sistemnya... ¦ One mode is uncontrollable but decays by itself. The system is...
+ Masih bisa distabilkan ¦ Still stabilisable
- Nggak bisa distabilkan ¦ Not stabilisable
- Terkendali ¦ Controllable
- Nggak stabil ¦ Unstable
^ Mode itu tetap di tempatnya, dan tempatnya sudah aman. ¦ That mode stays where it is, and where it is is safe.
? Kutub satelit dipindah tiga kali lebih jauh dari titik asal. Usaha awalnya naik... ¦ The satellite's poles are moved three times further from the origin. The initial effort grows...
+ 9 kali ¦ 9 times
- 3 kali ¦ 3 times
- 27 kali ¦ 27 times
- Tetap ¦ Not at all
^ $k_1 = \omega_n^2$.
? Kenapa $k_rr$ saja nggak cukup untuk galat nol di alat sungguhan? ¦ Why is $k_rr$ alone not enough for zero error on real hardware?
+ $k_r$ dihitung dari model, dan modelnya nggak pernah tepat ¦ $k_r$ is computed from the model, which is never exact
- Karena $r$ selalu berubah ¦ Because $r$ always changes
- Karena $K$ terlalu besar ¦ Because $K$ is too large
- Karena kutubnya pindah ¦ Because the poles move
^ Tambahkan keadaan $\dot z = r - y$ dan umpankan juga: itu integrator. ¦ Add a state $\dot z = r - y$ and feed it back too: that is an integrator.
`),

lesson('ko-lqr', 'ko-keadaan', 'LQR ¦ LQR', 'Jangan pilih kutub. Pilih berapa harga galat dan berapa harga usaha, lalu biarkan matematika memilih kutubnya. ¦ Do not choose poles. Choose what error costs and what effort costs, and let mathematics choose the poles.', String.raw`
. Penempatan kutub bertanya "di mana?", dan untuk sistem dengan 10 keadaan kamu nggak tahu jawabannya. LQR bertanya hal yang lebih alami: seberapa sakit galat dibanding usaha? ¦ Pole placement asks "where?", and for a system with 10 states you do not know. LQR asks something more natural: how much does error hurt compared with effort?
= J = \int_0^\infty\left(x^TQx + r\,u^2\right)dt, \qquad Q \succeq 0, \; r > 0
# Persamaan Riccati ¦ The Riccati equation
{! Kalau $P \succeq 0$ memenuhi $A^TP + PA - \frac1rPBB^TP + Q = 0$ dan $K = \frac1rB^TP$ membuat loop stabil, maka $u = -Kx$ optimal dan $J_{min} = x(0)^TPx(0)$. ¦ If $P \succeq 0$ satisfies $A^TP + PA - \frac1rPBB^TP + Q = 0$ and $K = \frac1rB^TP$ makes the loop stable, then $u = -Kx$ is optimal and $J_{min} = x(0)^TPx(0)$.
. **Asumsi:** $(A,B)$ terkendali, semua keadaan terukur, dan hanya masukan yang membawa $x \to 0$ yang dibandingkan. ¦ **Assumption:** $(A,B)$ controllable, all states measured, and only inputs that bring $x \to 0$ are compared.
. Turunkan $V = x^TPx$ sepanjang lintasan **apa pun**, dengan $u$ apa pun: ¦ Differentiate $V = x^TPx$ along **any** path, with any $u$:
= \dot V = x^T(A^TP + PA)x + 2x^TPBu = -x^TQx + \tfrac1rx^TPBB^TPx + 2x^TPBu
. Pakai $PB = rK^T$ dan lengkapkan kuadratnya: ¦ Use $PB = rK^T$ and complete the square:
= \dot V + x^TQx + ru^2 = r\left((Kx)^2 + 2Kx\,u + u^2\right) = r\,(u + Kx)^2
. Integralkan dari 0 sampai $\infty$ dengan $x(\infty) = 0$: ¦ Integrate from 0 to $\infty$ with $x(\infty) = 0$:
= J = x(0)^TPx(0) + r\int_0^\infty(u + Kx)^2dt
. Suku pertama nggak bergantung pada $u$. Suku kedua nggak pernah negatif, dan nol persis saat $u = -Kx$. $\blacksquare$ ¦ The first term does not depend on $u$. The second is never negative, and is zero exactly when $u = -Kx$. $\blacksquare$
. Yang mengejutkan: kita bebas memilih fungsi $u(t)$ apa pun, dan pemenangnya ternyata umpan balik linear yang konstan. ¦ The surprise: we were free to choose any function $u(t)$, and the winner is a constant linear feedback.
. **Batas berlakunya:** kalau $|u| \le u_{max}$, bukti ini gagal di langkah terakhir, dan pengendali optimalnya nggak linear lagi. ¦ **Where it stops:** with $|u| \le u_{max}$ the proof fails at the last step, and the optimal controller is no longer linear.
}
{= Orde satu: $\dot x = ax + u$, $Q = q$. Cari $K$ dan kutub tertutupnya, lalu lihat apa yang terjadi kalau usaha sangat mahal. ¦ First order: $\dot x = ax + u$, $Q = q$. Find $K$ and the closed-loop pole, then see what happens when effort is very expensive.
. $2aP - \frac{P^2}{r} + q = 0$, akar positifnya ¦ $2aP - \frac{P^2}{r} + q = 0$, whose positive root gives
= K = \frac Pr = a + \sqrt{a^2 + \tfrac qr}, \qquad a - K = -\sqrt{a^2 + \tfrac qr}
. Usaha mahal ($\frac qr \to 0$): kutubnya menuju $-|a|$. Kalau $a < 0$, $K \to 0$: biarkan saja meluruh sendiri. Kalau $a > 0$, $K \to 2a$: kutub nggak stabil **dicerminkan** ke $-a$. Itu cara termurah untuk menstabilkan apa pun. ¦ Expensive effort ($\frac qr \to 0$): the pole goes to $-|a|$. If $a < 0$, $K \to 0$: let it decay by itself. If $a > 0$, $K \to 2a$: the unstable pole is **mirrored** to $-a$. That is the cheapest way to stabilise anything.
}
{= Satelit $\ddot\theta = u$ dengan $Q = \mathrm{diag}(q, 0)$, $r = 1$. ¦ The satellite $\ddot\theta = u$ with $Q = \mathrm{diag}(q, 0)$, $r = 1$.
. Tulis $P = \begin{pmatrix}p_1&p_2\\p_2&p_3\end{pmatrix}$. Ketiga persamaannya: $q = p_2^2$, $p_1 = p_2p_3$, $2p_2 = p_3^2$. ¦ Write $P = \begin{pmatrix}p_1&p_2\\p_2&p_3\end{pmatrix}$. The three equations: $q = p_2^2$, $p_1 = p_2p_3$, $2p_2 = p_3^2$.
= K = (p_2, p_3) = \left(\sqrt q,\; \sqrt{2\sqrt q}\right)
. Loop tertutup $s^2 + \sqrt2q^{1/4}s + \sqrt q$: $\omega_n = q^{1/4}$ dan $\zeta = \frac{1}{\sqrt2}$ untuk **semua** $q$. Angka 0.707 yang selama ini dipilih dengan perasaan muncul sendiri. ¦ Closed loop $s^2 + \sqrt2q^{1/4}s + \sqrt q$: $\omega_n = q^{1/4}$ and $\zeta = \frac{1}{\sqrt2}$ for **every** $q$. The 0.707 that people pick by feel comes out by itself.
. Dan $\omega_n$ hanya naik seperti $q^{1/4}$: mau dua kali lebih cepat, harga galat harus dinaikkan 16 kali. ¦ And $\omega_n$ grows only like $q^{1/4}$: to be twice as fast, the price of error must rise 16 times.
}
& ko-lqr-grafik Posisi dan usaha satelit dengan LQR. Geser $q$ (skala logaritma). ¦ The satellite's position and effort under LQR. Move $q$ (logarithmic scale).
# Margin yang gratis ¦ Free margins
{! Loop LQR $L(s) = K(sI-A)^{-1}B$ selalu memenuhi $|1 + L(j\omega)| \ge 1$. Jadi margin fasenya paling sedikit $60°$, dan penguatannya boleh naik tak hingga atau turun sampai setengah. ¦ The LQR loop $L(s) = K(sI-A)^{-1}B$ always satisfies $|1 + L(j\omega)| \ge 1$. So its phase margin is at least $60°$, and its gain may rise without limit or fall by half.
. **Asumsi:** satu masukan, semua keadaan terukur, model tepat. ¦ **Assumption:** one input, all states measured, exact model.
. Tulis $\Phi(s) = (sI-A)^{-1}$. Tambah dan kurangi $sP$ di persamaan Riccati: ¦ Write $\Phi(s) = (sI-A)^{-1}$. Add and subtract $sP$ in the Riccati equation:
= P(sI-A) + (-sI-A^T)P = Q - rK^TK
. Kalikan $B^T\Phi(-s)^T$ dari kiri dan $\Phi(s)B$ dari kanan, dan pakai $B^TP = rK$: ¦ Multiply by $B^T\Phi(-s)^T$ from the left and $\Phi(s)B$ from the right, and use $B^TP = rK$:
= r\left(1 + L(-s)\right)\left(1 + L(s)\right) = r + B^T\Phi(-s)^TQ\,\Phi(s)B
. Di $s = j\omega$: $|1+L|^2 = 1 + \frac1r(\text{sesuatu} \ge 0) \ge 1$. Kurva Nyquist nggak pernah masuk lingkaran berjari-jari 1 di sekitar $-1$. Titik di lingkaran satuan yang berjarak $\ge 1$ dari $-1$ bersudut $\ge 60°$. Dan sumbu negatif di antara $-2$ dan 0 kosong, jadi $L$ boleh dikali apa saja di atas $\frac12$. $\blacksquare$ ¦ At $s = j\omega$: $|1+L|^2 = 1 + \frac1r(\text{something} \ge 0) \ge 1$. The Nyquist curve never enters the unit disk around $-1$. A point on the unit circle at distance $\ge 1$ from $-1$ is at an angle $\ge 60°$. And the negative axis between $-2$ and 0 is empty, so $L$ may be multiplied by anything above $\frac12$. $\blacksquare$
. **Batas berlakunya:** begitu sebagian keadaan ditaksir, bukan diukur, jaminan ini **hilang seluruhnya**. Itu isi tantangan di [Pengamat](#/signals/lessons/ko-pengamat). ¦ **Where it stops:** as soon as some states are estimated instead of measured, this guarantee is **gone entirely**. That is a challenge in [Observers](#/signals/lessons/ko-pengamat).
}
# Dihitung mundur ¦ Computed backwards
. Di komputer Riccati diselesaikan dengan pemrograman dinamis: mulai dari langkah terakhir dan mundur. Penguatannya berubah hanya di dekat akhir, dan jauh sebelum itu ia tetap. ¦ On a computer Riccati is solved by dynamic programming: start at the last step and go back. The gain changes only near the end, and long before that it is constant.
$ lqr.py
> lqr
. Nilai diskritnya $(1.81, 1.90)$, sedikit di bawah $(2, 2)$ dari rumus kontinu untuk $q = 4$. Selisih itu ongkos menahan $u$ selama 0.1 s. ¦ The discrete values $(1.81, 1.90)$ are a little below the $(2, 2)$ of the continuous formula for $q = 4$. The difference is the price of holding $u$ for 0.1 s.
# Tantangan ¦ Challenges
{ Pilih $Q$ dan $r$ dari spesifikasi: posisi boleh meleset 5 cm, kecepatan 0.5 m/s, gaya 10 N (**aturan Bryson**). Lalu tunjukkan hanya perbandingannya yang berarti. ¦ Choose $Q$ and $r$ from a specification: position may be off by 5 cm, velocity by 0.5 m/s, force by 10 N (**Bryson's rule**). Then show that only ratios matter.
. Bobot satu per kuadrat batasnya: $q_1 = \frac{1}{0.05^2} = 400$, $q_2 = \frac{1}{0.5^2} = 4$, $r = \frac{1}{10^2} = 0.01$. Sekarang tiap suku bernilai 1 saat di batasnya, dan satuannya hilang. ¦ Weight each by one over its limit squared: $q_1 = \frac{1}{0.05^2} = 400$, $q_2 = \frac{1}{0.5^2} = 4$, $r = \frac{1}{10^2} = 0.01$. Now each term equals 1 at its limit, and the units are gone.
. Kalikan $Q$ dan $r$ dengan $c$: $cP$ memenuhi Riccati yang baru, dan $K = \frac{B^TcP}{cr}$ sama. Jadi $r = 1$ selalu boleh dipilih. $\blacksquare$ ¦ Multiply $Q$ and $r$ by $c$: $cP$ satisfies the new Riccati equation, and $K = \frac{B^TcP}{cr}$ is unchanged. So $r = 1$ can always be chosen. $\blacksquare$
}
{ Diskrit: $x[n+1] = x[n] + u[n]$ dengan biaya $\sum(x^2 + u^2)$. Cari $K$ optimal. ¦ Discrete: $x[n+1] = x[n] + u[n]$ with cost $\sum(x^2 + u^2)$. Find the optimal $K$.
. Misalkan biaya dari $x$ adalah $Px^2$. Maka $Px^2 = \min_u\left[x^2 + u^2 + P(x+u)^2\right]$. Turunkan: $u = -\frac{P}{1+P}x$. Masukkan: ¦ Let the cost from $x$ be $Px^2$. Then $Px^2 = \min_u\left[x^2 + u^2 + P(x+u)^2\right]$. Differentiate: $u = -\frac{P}{1+P}x$. Insert:
= P = 1 + \frac{P}{1+P} \;\Rightarrow\; P^2 - P - 1 = 0 \;\Rightarrow\; P = \frac{1+\sqrt5}{2}
. **Rasio emas.** $K = \frac{P}{1+P} = \frac1P = 0.618$, dan tiap langkah menyisakan $1 - K = 0.382$ dari galatnya. ¦ The **golden ratio**. $K = \frac{P}{1+P} = \frac1P = 0.618$, and each step leaves $1 - K = 0.382$ of the error.
}
{ Buktikan bahwa batas "setengah" untuk penurunan penguatan memang tercapai: cari loop LQR yang tepat di batas kestabilan saat penguatannya dikali $\frac12$. ¦ Prove that the "half" limit on gain reduction is really attained: find an LQR loop exactly at the stability limit when its gain is multiplied by $\frac12$.
. Ambil $\dot x = ax + u$, $a > 0$, dengan usaha sangat mahal: $K \to 2a$. Dengan $\frac12K = a$: $\dot x = ax - ax = 0$, tepat di batas. $\blacksquare$ ¦ Take $\dot x = ax + u$, $a > 0$, with very expensive effort: $K \to 2a$. With $\frac12K = a$: $\dot x = ax - ax = 0$, exactly at the limit. $\blacksquare$
. Artinya $L = \frac{2a}{s-a}$: kurva Nyquistnya lingkaran dari $-2$ ke 0, menyusuri tepi lingkaran terlarang di setiap frekuensi. Untuk $\frac qr > 0$ marginnya selalu lebih baik dari setengah. ¦ This means $L = \frac{2a}{s-a}$: its Nyquist curve is the circle from $-2$ to 0, running along the edge of the forbidden disk at every frequency. For $\frac qr > 0$ the margin is always better than half.
}
? $r$ dinaikkan 100 kali dengan $Q$ tetap. Loopnya jadi... ¦ $r$ is raised 100 times with $Q$ fixed. The loop becomes...
+ Lebih lambat dan lebih hemat usaha ¦ Slower and more sparing with effort
- Lebih cepat ¦ Faster
- Nggak stabil ¦ Unstable
- Nggak berubah ¦ Unchanged
^ Usaha jadi mahal, jadi penguatannya turun. ¦ Effort becomes expensive, so the gains fall.
? $\dot x = 3x + u$ dengan usaha yang sangat mahal. $K$ optimal mendekati... ¦ $\dot x = 3x + u$ with very expensive effort. The optimal $K$ approaches...
+ 6
- 0
- 3
- Tak hingga ¦ Infinity
^ Kutub $+3$ dicerminkan ke $-3$. $K = 0$ membuat biayanya tak hingga. ¦ The pole $+3$ is mirrored to $-3$. $K = 0$ makes the cost infinite.
? $Q$ dan $r$ sama-sama dikali 7. $K$... ¦ $Q$ and $r$ are both multiplied by 7. $K$...
+ Tetap ¦ Stays the same
- Dikali 7 ¦ Is multiplied by 7
- Dibagi 7 ¦ Is divided by 7
- Dikali $\sqrt7$ ¦ Is multiplied by $\sqrt7$
^ Hanya perbandingannya yang berarti. ¦ Only the ratio matters.
? $x(0)^TPx(0)$ adalah... ¦ $x(0)^TPx(0)$ is...
+ Biaya terkecil yang mungkin dari $x(0)$ ¦ The least possible cost from $x(0)$
- Energi sistem ¦ The system's energy
- Usaha terbesar ¦ The largest effort
- Waktu tunak ¦ The settling time
^ Nggak ada pengendali, linear atau bukan, yang bisa lebih murah. ¦ No controller, linear or not, can be cheaper.
? Loop LQR, semua keadaan terukur. Margin fase yang dijamin? ¦ An LQR loop, all states measured. The guaranteed phase margin?
+ $60°$
- $45°$
- $90°$
- Nggak ada jaminan ¦ No guarantee
^ Dari $|1 + L| \ge 1$.
? Untuk satelit dengan $Q = \mathrm{diag}(q,0)$, $q$ dinaikkan dari 1 ke 81. $\omega_n$ naik... ¦ For the satellite with $Q = \mathrm{diag}(q,0)$, $q$ rises from 1 to 81. $\omega_n$ grows...
+ 3 kali ¦ 3 times
- 9 kali ¦ 9 times
- 81 kali ¦ 81 times
- 27 kali ¦ 27 times
^ $81^{1/4}$.
`),

lesson('ko-pengamat', 'ko-keadaan', 'Pengamat Luenberger ¦ The Luenberger observer', 'Kecepatan nggak terukur? Jalankan tiruan sistemnya di komputer dan perbaiki terus dengan pengukuran. ¦ Velocity not measured? Run a copy of the system in the computer and keep correcting it with the measurement.', String.raw`
. Umpan balik keadaan butuh semua keadaan, padahal sensornya cuma satu. Menurunkan pengukuran menguatkan derau. Gagasan Luenberger (1964): jalankan model $\dot{\hat x} = A\hat x + Bu$ di komputer, lalu tarik ia ke kenyataan dengan selisih keluarannya: ¦ State feedback needs every state, but there is only one sensor. Differentiating the measurement amplifies noise. Luenberger's idea (1964): run the model $\dot{\hat x} = A\hat x + Bu$ in the computer, then pull it towards reality with the difference of the outputs:
= \dot{\hat x} = A\hat x + Bu + L\,(y - C\hat x)
@ pengamat Pengamat adalah tiruan sistem yang dikoreksi. Taksirannya dipakai seolah-olah itu keadaan sungguhan. ¦ An observer is a corrected copy of the system. Its estimate is used as if it were the real state.
# Galatnya punya dinamika sendiri ¦ The error has its own dynamics
{! Galat $e = x - \hat x$ memenuhi $\dot e = (A - LC)e$, nggak bergantung pada $u$. Nilai eigennya bisa ditaruh di mana saja jika dan hanya jika $\mathcal O = \begin{pmatrix}C\\CA\\\vdots\\CA^{n-1}\end{pmatrix}$ berpangkat $n$ (**teramati**). ¦ The error $e = x - \hat x$ obeys $\dot e = (A - LC)e$, whatever $u$ is. Its eigenvalues can be put anywhere if and only if $\mathcal O = \begin{pmatrix}C\\CA\\\vdots\\CA^{n-1}\end{pmatrix}$ has rank $n$ (**observable**).
. **Asumsi:** model $A$, $B$, $C$ tepat, tanpa gangguan. ¦ **Assumption:** the model $A$, $B$, $C$ is exact, with no disturbance.
. Kurangkan kedua persamaannya: $\dot e = Ax + Bu - A\hat x - Bu - LCe = (A-LC)e$. ¦ Subtract the two equations: $\dot e = Ax + Bu - A\hat x - Bu - LCe = (A-LC)e$.
. Matriks dan transposnya punya nilai eigen sama, dan $(A-LC)^T = A^T - C^TL^T$. Itu persis bentuk $A' - B'K'$ dengan $A' = A^T$, $B' = C^T$, $K' = L^T$. Jadi teorema [penempatan kutub](#/signals/lessons/ko-umpan-keadaan) berlaku, dan matriks keterkendalian pasangan $(A^T, C^T)$ adalah $\mathcal O^T$. $\blacksquare$ ¦ A matrix and its transpose share eigenvalues, and $(A-LC)^T = A^T - C^TL^T$. That is exactly the form $A' - B'K'$ with $A' = A^T$, $B' = C^T$, $K' = L^T$. So the [pole placement](#/signals/lessons/ko-umpan-keadaan) theorem applies, and the controllability matrix of the pair $(A^T, C^T)$ is $\mathcal O^T$. $\blacksquare$
. Mengamati dan mengendalikan adalah soal yang sama, dicerminkan. Ini namanya **dualitas**. ¦ Observing and controlling are the same problem, mirrored. This is called **duality**.
. **Batas berlakunya:** kalau modelnya salah, $e$ nggak menuju nol, dan sisa galatnya mengecil hanya kalau $L$ besar. Tapi $L$ besar meneruskan derau. ¦ **Where it stops:** if the model is wrong $e$ does not go to zero, and what is left shrinks only for a large $L$. But a large $L$ passes noise through.
}
{= Satelit $\ddot\theta = u$, hanya $\theta$ yang terukur. Taruh kedua kutub pengamat di $-8$, empat kali lebih cepat dari bagian real pengendalinya. ¦ The satellite $\ddot\theta = u$ with only $\theta$ measured. Put both observer poles at $-8$, four times faster than the controller's real part.
= A - LC = \begin{pmatrix}-l_1&1\\-l_2&0\end{pmatrix}, \qquad s^2 + l_1s + l_2 = (s+8)^2 \;\Rightarrow\; L = \begin{pmatrix}16\\64\end{pmatrix}
. Kalau taksiran kecepatan awalnya salah 1 rad/s, $e_1 = te^{-8t}$ memuncak di 0.125 s sebesar 0.046 rad, lalu hilang. Setelah setengah detik galat kecepatannya tinggal 9%, tanpa pernah menurunkan sinyal apa pun. ¦ If the initial velocity guess is off by 1 rad/s, $e_1 = te^{-8t}$ peaks at 0.125 s at 0.046 rad, then vanishes. After half a second the velocity error is down to 9%, and no signal was ever differentiated.
}
& ko-pengamat-grafik Kecepatan sebenarnya dan taksirannya, dengan sensor posisi yang berderau. Geser kutub pengamatnya: cepat atau halus, pilih. ¦ The true velocity and its estimate, with a noisy position sensor. Move the observer poles: fast or smooth, choose.
# Prinsip pemisahan ¦ The separation principle
{! Dengan $u = -K\hat x$, nilai eigen seluruh loop adalah nilai eigen $A - BK$ **ditambah** nilai eigen $A - LC$. Jadi $K$ dan $L$ boleh dirancang terpisah. ¦ With $u = -K\hat x$ the eigenvalues of the whole loop are those of $A - BK$ **together with** those of $A - LC$. So $K$ and $L$ may be designed separately.
. **Asumsi:** pengamat memakai model yang tepat. ¦ **Assumption:** the observer uses the exact model.
. Pakai keadaan $(x, e)$. Karena $\hat x = x - e$, $\dot x = Ax - BK(x-e)$: ¦ Use the state $(x, e)$. Since $\hat x = x - e$, $\dot x = Ax - BK(x-e)$:
= \frac{d}{dt}\begin{pmatrix}x\\e\end{pmatrix} = \begin{pmatrix}A-BK & BK\\0 & A-LC\end{pmatrix}\begin{pmatrix}x\\e\end{pmatrix}
. Matriksnya segitiga blok, jadi determinannya $\det(sI-A+BK)\cdot\det(sI-A+LC)$. $\blacksquare$ ¦ The matrix is block triangular, so its determinant is $\det(sI-A+BK)\cdot\det(sI-A+LC)$. $\blacksquare$
. **Batas berlakunya:** yang terpisah adalah **kutubnya**, bukan ketangguhannya. Margin loop gabungan bisa jauh lebih kecil dari margin masing-masing. ¦ **Where it stops:** what separates is the **poles**, not the robustness. The margins of the combined loop can be far smaller than those of either part.
}
{= Gabungkan $K = (8, 4)$ dan $L = (16, 64)^T$ jadi satu pengendali $C(s)$, dan bandingkan margin fasenya dengan umpan balik keadaan penuh. ¦ Combine $K = (8, 4)$ and $L = (16, 64)^T$ into one controller $C(s)$, and compare its phase margin with full state feedback.
. Dari $y$ ke $u$: $C(s) = K(sI - A + BK + LC)^{-1}L$. ¦ From $y$ to $u$: $C(s) = K(sI - A + BK + LC)^{-1}L$.
= C(s) = \frac{(8\cdot16 + 4\cdot64)\,s + 8\cdot64}{s^2 + (16+4)s + (64 + 8 + 4\cdot16)} = \frac{384s + 512}{s^2 + 20s + 136}
. Ternyata itu **lead**: nol di $-1.33$ dan dua kutub di $-10 \pm 6j$. Teori modern menemukan sendiri resep lama. ¦ It turns out to be a **lead**: a zero at $-1.33$ and two poles at $-10 \pm 6j$. Modern theory rediscovers the old recipe.
. Keadaan penuh: $L_0 = \frac{4s+8}{s^2}$, margin $65.5°$. Dengan pengamat: $\omega_c = 2.99$ dan margin $40.8°$. Kutub tertutupnya persis yang diminta, tapi marginnya turun $25°$. ¦ Full state: $L_0 = \frac{4s+8}{s^2}$, margin $65.5°$. With the observer: $\omega_c = 2.99$ and margin $40.8°$. The closed-loop poles are exactly as requested, but the margin fell by $25°$.
}
# Tantangan ¦ Challenges
{ Kereta $\ddot x = u$, tapi yang diukur **kecepatannya**. Bisakah posisinya ditaksir? Jawab dengan uji pangkat dan dengan akal sehat. ¦ A cart $\ddot x = u$, but its **velocity** is measured. Can its position be estimated? Answer with the rank test and with common sense.
. $C = (0, 1)$, $CA = (0, 0)$: pangkat 1, nggak teramati. Akal sehat: dua kereta yang bergerak sama tapi berangkat dari tempat berbeda memberi pengukuran yang identik. Mode yang tersembunyi punya nilai eigen 0, jadi galatnya nggak pernah meluruh. ¦ $C = (0, 1)$, $CA = (0, 0)$: rank 1, not observable. Common sense: two carts moving alike but starting in different places give identical measurements. The hidden mode has eigenvalue 0, so its error never decays.
. Itu sebabnya navigasi inersia hanyut dan butuh GPS. ¦ That is why inertial navigation drifts and needs GPS.
}
{ Orde satu: $\dot x = ax + w$, $y = x + v$, dengan $w$ dan $v$ derau putih berintensitas $W$ dan $V$. Cari $L$ dengan ragam galat terkecil, dan bandingkan dengan LQR. ¦ First order: $\dot x = ax + w$, $y = x + v$, with $w$ and $v$ white noise of intensity $W$ and $V$. Find the $L$ with the smallest error variance, and compare with LQR.
. $\dot e = (a-L)e + w - Lv$. Derau putih berintensitas $N$ lewat $\dot e = -\alpha e + n$ memberi ragam $\frac{N}{2\alpha}$, jadi ¦ $\dot e = (a-L)e + w - Lv$. White noise of intensity $N$ through $\dot e = -\alpha e + n$ gives variance $\frac{N}{2\alpha}$, so
= \sigma^2(L) = \frac{W + L^2V}{2(L-a)}, \qquad \frac{d\sigma^2}{dL} = 0 \;\Rightarrow\; L^2 - 2aL - \frac WV = 0
= L = a + \sqrt{a^2 + \tfrac WV}, \qquad \sigma^2_{min} = LV
. Persis rumus LQR dengan $q \to W$ dan $r \to V$. Ini **filter Kalman** orde satu. Gangguan besar berarti percaya sensor, derau sensor besar berarti percaya model. ¦ Exactly the LQR formula with $q \to W$ and $r \to V$. This is the first-order **Kalman filter**. A large disturbance means trust the sensor, large sensor noise means trust the model.
}
{ (Doyle, 1978) $A = \begin{pmatrix}1&1\\0&1\end{pmatrix}$, $B = \begin{pmatrix}0\\1\end{pmatrix}$, $C = (1, 0)$, dengan $K = f(1,1)$ dan $L = d(1,1)^T$, yang optimal menurut LQR dan Kalman untuk bobot tertentu. Tunjukkan margin penguatannya bisa sekecil apa pun. ¦ (Doyle, 1978) $A = \begin{pmatrix}1&1\\0&1\end{pmatrix}$, $B = \begin{pmatrix}0\\1\end{pmatrix}$, $C = (1, 0)$, with $K = f(1,1)$ and $L = d(1,1)^T$, which are LQR and Kalman optimal for certain weights. Show that the gain margin can be arbitrarily small.
. Misalkan penguatan aktuator sebenarnya $m$, bukan 1. Polinom karakteristik loop gabungan (orde 4) punya dua koefisien terakhir ¦ Let the true actuator gain be $m$ instead of 1. The characteristic polynomial of the combined loop (order 4) has as its last two coefficients
= c_3 = f + d - 4 + 2(m-1)fd, \qquad c_4 = 1 + (1-m)fd
. Semuanya harus positif. Yang kedua: $m < 1 + \frac{1}{fd}$. Yang pertama: $m > 1 - \frac{f+d-4}{2fd}$. Untuk $f = d = 100$: $m$ harus di antara 0.990 dan 1.0001. ¦ Both must be positive. The second: $m < 1 + \frac{1}{fd}$. The first: $m > 1 - \frac{f+d-4}{2fd}$. For $f = d = 100$: $m$ must lie between 0.990 and 1.0001.
. Dua pengendali yang masing-masing optimal dan tangguh, digabung jadi satu yang jatuh karena kesalahan 0.01%. Ringkasan makalahnya cuma tiga kata: "There are none." Karena itu setiap rancangan optimal tetap harus diperiksa dengan $M_s$. ¦ Two controllers, each optimal and robust, combine into one that falls over at a 0.01% error. The paper's abstract has three words: "There are none." That is why every optimal design must still be checked with $M_s$.
}
? Kutub pengamat biasanya dipilih... ¦ Observer poles are usually chosen...
+ 2 sampai 6 kali lebih cepat dari kutub pengendali ¦ 2 to 6 times faster than the controller poles
- Lebih lambat dari kutub pengendali ¦ Slower than the controller poles
- Secepat mungkin ¦ As fast as possible
- Di tempat yang sama dengan kutub sistem ¦ At the plant's own poles
^ Lebih cepat lagi hanya meneruskan derau. ¦ Faster still only passes noise through.
? Taksiran awal $\hat x(0)$ salah total. Pengaruhnya pada kestabilan loop? ¦ The initial guess $\hat x(0)$ is completely wrong. Its effect on the loop's stability?
+ Nggak ada, galatnya meluruh ¦ None, the error decays
- Loop jadi nggak stabil ¦ The loop becomes unstable
- Kutubnya pindah ¦ The poles move
- Galatnya menetap ¦ The error stays
^ $\dot e = (A-LC)e$ untuk $e(0)$ berapa pun (selama linear). ¦ $\dot e = (A-LC)e$ for any $e(0)$ (as long as things are linear).
? $\ddot x = u$ dengan $x$ terukur. $L$ untuk kutub pengamat di $-10$ dan $-10$? ¦ $\ddot x = u$ with $x$ measured. $L$ for observer poles at $-10$ and $-10$?
+ $(20, 100)^T$
- $(10, 100)^T$
- $(100, 20)^T$
- $(20, 10)^T$
^ $s^2 + l_1s + l_2$.
? Sistem punya 3 keadaan dan pengamat penuh. Orde loop tertutupnya? ¦ A plant has 3 states and a full observer. The order of the closed loop?
+ 6
- 3
- 4
- 9
^ $x$ dan $\hat x$ masing-masing tiga. ¦ $x$ and $\hat x$ have three each.
? Sensor lebih berderau dari yang dikira. $L$ optimal jadi... ¦ The sensor is noisier than thought. The optimal $L$ becomes...
+ Lebih kecil ¦ Smaller
- Lebih besar ¦ Larger
- Tetap ¦ Unchanged
- Nol ¦ Zero
^ Lebih percaya model. Nol hanya boleh kalau sistemnya stabil dan tanpa gangguan. ¦ Trust the model more. Zero is only allowed if the plant is stable and undisturbed.
? Dualitas mengatakan $(A, C)$ teramati jika dan hanya jika... ¦ Duality says $(A, C)$ is observable if and only if...
+ $(A^T, C^T)$ terkendali ¦ $(A^T, C^T)$ is controllable
- $(A, B)$ terkendali ¦ $(A, B)$ is controllable
- $A$ simetris ¦ $A$ is symmetric
- $C$ punya invers ¦ $C$ is invertible
^ $B$ nggak ikut campur dalam mengamati. ¦ $B$ has no part in observing.
`),
];
