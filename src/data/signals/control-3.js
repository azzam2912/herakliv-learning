// Modelling and control, part 3: state space, state feedback, LQR, observers. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const CONTROL_STATE = [
lesson('ko-ruang-keadaan', 'ko-keadaan', 'Ruang keadaan ¦ State space', 'Bab ini menjelaskan cara menulis satu persamaan orde n sebagai n persamaan orde satu, supaya aljabar linear bisa dipakai. ¦ This chapter explains how to write one equation of order n as n equations of order one, so that linear algebra can be used.', String.raw`
. Fungsi alih melihat sebuah sistem dari luar: ada masukan, dan ada keluaran. Tetapi di dalam rangkaian ada arus dan tegangan yang tidak kita ukur, dan pesawat punya sudut yang tidak muncul di layar mana pun. Kadang justru besaran yang tersembunyi itu yang merusak alatnya. Bab ini memperkenalkan cara menulis sistem yang menyimpan semua besaran di dalamnya. ¦ A transfer function sees a system from outside: there is an input, and there is an output. But inside a circuit there are currents and voltages that we do not measure, and an aircraft has angles that appear on no display. Sometimes it is exactly such a hidden quantity that destroys the hardware. This chapter introduces a way of writing a system that keeps all the quantities inside it.
: Keadaan $x(t)$ ¦ State $x(t)$ :: Sekumpulan besaran yang cukup untuk menghitung masa depan sistem, kalau masukan sejak sekarang diketahui. Kita menulisnya sebagai vektor dengan $n$ komponen. ¦ A set of quantities that is enough to compute the future of the system, once the input from now on is known. We write it as a vector with $n$ components.
. Contohnya, untuk sebuah kereta keadaannya posisi dan kecepatan. Untuk rangkaian keadaannya tegangan setiap kapasitor dan arus setiap induktor, yaitu satu besaran untuk setiap penyimpan energi. ¦ For example, for a cart the state is its position and velocity. For a circuit it is the voltage of each capacitor and the current of each inductor, that is, one quantity for each store of energy.
: Bentuk ruang keadaan ¦ State-space form :: Sistem linear yang ditulis sebagai $\dot x = Ax + Bu$ dan $y = Cx + Du$. ¦ A linear system written as $\dot x = Ax + Bu$ and $y = Cx + Du$.
. Di sini $u$ masukan, $y$ keluaran, dan $\dot x$ turunan $x$ terhadap waktu. Matriks $A$ berukuran $n\times n$ mengatakan bagaimana keadaan saling mempengaruhi. Kolom $B$ mengatakan di mana masukan masuk. Baris $C$ mengatakan apa yang diukur. Angka $D$ adalah jalan langsung dari masukan ke keluaran, dan sering nol. ¦ Here $u$ is the input, $y$ the output, and $\dot x$ the time derivative of $x$. The $n\times n$ matrix $A$ says how the states affect each other. The column $B$ says where the input enters. The row $C$ says what is measured. The number $D$ is a direct path from input to output, and is often zero.
# Solusinya ¦ The solution
. Persamaan skalar $\dot x = ax$ punya solusi $e^{at}x(0)$. Hal yang sama berlaku untuk matriks, asalkan kita tahu arti $e^{At}$. ¦ The scalar equation $\dot x = ax$ has the solution $e^{at}x(0)$. The same holds for matrices, once we know what $e^{At}$ means.
: Eksponensial matriks ¦ Matrix exponential :: $e^{At} = I + At + \frac{(At)^2}{2!} + \frac{(At)^3}{3!} + \dots$, deret yang sama dengan untuk bilangan biasa. ¦ $e^{At} = I + At + \frac{(At)^2}{2!} + \frac{(At)^3}{3!} + \dots$, the same series as for ordinary numbers.
{! Solusinya $x(t) = e^{At}x(0) + \displaystyle\int_0^te^{A(t-\tau)}Bu(\tau)\,d\tau$. ¦ The solution is $x(t) = e^{At}x(0) + \displaystyle\int_0^te^{A(t-\tau)}Bu(\tau)\,d\tau$.
. **Asumsi:** $A$ dan $B$ konstan, dan $u$ kontinu sepotong-sepotong. ¦ **Assumptions:** $A$ and $B$ are constant, and $u$ is piecewise continuous.
. **Langkah 1: turunan eksponensialnya.** Deretnya konvergen untuk semua $t$, dan turunan suku demi suku memberi $\frac{d}{dt}e^{At} = Ae^{At}$ (lihat [eksponensial matriks](#/math/lessons/la-markov)). ¦ **Step 1: the derivative of the exponential.** The series converges for all $t$, and term-by-term differentiation gives $\frac{d}{dt}e^{At} = Ae^{At}$ (see the [matrix exponential](#/math/lessons/la-markov)).
. **Langkah 2: kalikan persamaannya dengan $e^{-At}$.** Ini trik faktor integrasi yang biasa: ¦ **Step 2: multiply the equation by $e^{-At}$.** This is the usual trick of an integrating factor:
= \frac{d}{dt}\left(e^{-At}x\right) = e^{-At}(\dot x - Ax) = e^{-At}Bu
. **Langkah 3: integralkan.** Integralkan dari 0 sampai $t$, lalu kalikan dengan $e^{At}$. $\blacksquare$ ¦ **Step 3: integrate.** Integrate from 0 to $t$, then multiply by $e^{At}$. $\blacksquare$
. **Artinya.** Suku pertama adalah gerak yang tersisa dari keadaan awal kalau masukannya nol. Suku kedua adalah konvolusi masukan dengan respons impuls, yang untuk $y$ adalah $Ce^{At}B$. ¦ **What it means.** The first term is the motion left over from the initial state when the input is zero. The second is a convolution of the input with the impulse response, which for $y$ is $Ce^{At}B$.
. **Batas berlakunya:** kalau $A$ berubah terhadap waktu, $e^{\int A}$ umumnya **salah**, karena $A(t_1)A(t_2)$ dan $A(t_2)A(t_1)$ belum tentu sama. ¦ **Where it stops:** if $A$ varies in time, $e^{\int A}$ is generally **wrong**, because $A(t_1)A(t_2)$ and $A(t_2)A(t_1)$ need not be equal.
}
{= $A = \begin{pmatrix}0&1\\-2&-3\end{pmatrix}$. Cari $e^{At}$, lalu $x(t)$ dari $x(0) = (1, 0)$ tanpa masukan. ¦ $A = \begin{pmatrix}0&1\\-2&-3\end{pmatrix}$. Find $e^{At}$, then $x(t)$ from $x(0) = (1, 0)$ with no input.
. **Nilai eigennya.** $\lambda^2 + 3\lambda + 2 = 0$ memberi $-1$ dan $-2$. ¦ **The eigenvalues.** $\lambda^2 + 3\lambda + 2 = 0$ gives $-1$ and $-2$.
. **Bentuk jawabannya.** Teorema Cayley-Hamilton mengatakan bahwa sebuah matriks memenuhi persamaan karakteristiknya sendiri. Karena itu $A^2$ dan semua pangkat yang lebih tinggi bisa ditulis dengan $I$ dan $A$ saja, jadi $e^{At} = \alpha I + \beta A$. Hubungan yang sama berlaku untuk setiap nilai eigen: $e^{\lambda_it} = \alpha + \beta\lambda_i$. ¦ **The form of the answer.** The Cayley-Hamilton theorem says that a matrix satisfies its own characteristic equation. So $A^2$ and all higher powers can be written with $I$ and $A$ only, and $e^{At} = \alpha I + \beta A$. The same relation holds for each eigenvalue: $e^{\lambda_it} = \alpha + \beta\lambda_i$.
. **Selesaikan.** Dua persamaan itu memberi $\beta = e^{-t} - e^{-2t}$ dan $\alpha = 2e^{-t} - e^{-2t}$: ¦ **Solve.** Those two equations give $\beta = e^{-t} - e^{-2t}$ and $\alpha = 2e^{-t} - e^{-2t}$:
= e^{At} = \begin{pmatrix}2e^{-t}-e^{-2t} & e^{-t}-e^{-2t}\\ -2e^{-t}+2e^{-2t} & -e^{-t}+2e^{-2t}\end{pmatrix}
. **Jawabannya.** $x(t)$ adalah kolom pertamanya. Pemeriksaan: di $t = 0$ matriksnya $I$ ✓, dan turunan baris pertama adalah baris kedua ✓. ¦ **The answer.** $x(t)$ is its first column. Check: at $t = 0$ the matrix is $I$ ✓, and the derivative of the first row is the second row ✓.
}
. Kalau $n = 2$, keadaannya sebuah titik di bidang, dan geraknya sebuah lintasan. Gambar itu disebut **bidang fase**. ¦ If $n = 2$, the state is a point in the plane, and its motion is a path. That picture is called the **phase plane**.
& ko-fase Lintasan $(x, \dot x)$ dari beberapa titik awal untuk $\ddot x + 2\zeta\dot x + x = 0$. Geser $\zeta$: spiral masuk, lingkaran, spiral keluar, lalu simpul. ¦ Paths $(x, \dot x)$ from several starting points for $\ddot x + 2\zeta\dot x + x = 0$. Move $\zeta$: inward spiral, circle, outward spiral, then a node.
# Hubungan dengan fungsi alih ¦ The link to transfer functions
. Pilihan keadaan tidak tunggal. Kita boleh memakai posisi dan kecepatan, atau jumlah dan selisihnya. Apakah sistemnya tetap sama dari luar? ¦ The choice of state is not unique. We may use position and velocity, or their sum and difference. Is the system still the same from outside?
{! $H(s) = C(sI-A)^{-1}B + D$, dan $H$ tidak berubah kalau keadaannya diganti $z = Mx$ dengan $M$ yang punya invers. ¦ $H(s) = C(sI-A)^{-1}B + D$, and $H$ does not change if the state is replaced by $z = Mx$ with an invertible $M$.
. **Asumsi:** $x(0) = 0$. ¦ **Assumption:** $x(0) = 0$.
. **Langkah 1: transformasi Laplace.** $sX = AX + BU$, jadi $X = (sI-A)^{-1}BU$, dan $Y = CX + DU$. ¦ **Step 1: the Laplace transform.** $sX = AX + BU$, so $X = (sI-A)^{-1}BU$, and $Y = CX + DU$.
. **Langkah 2: ganti keadaannya.** Dengan $z = Mx$ kita mendapat $\dot z = MAM^{-1}z + MBu$ dan $y = CM^{-1}z + Du$. Maka ¦ **Step 2: change the state.** With $z = Mx$ we get $\dot z = MAM^{-1}z + MBu$ and $y = CM^{-1}z + Du$. Then
= CM^{-1}(sI - MAM^{-1})^{-1}MB = CM^{-1}\,M(sI-A)^{-1}M^{-1}\,MB = C(sI-A)^{-1}B \qquad\blacksquare
. **Artinya.** Penyebut dari invers matriks adalah $\det(sI-A)$. Jadi **kutub $H$ adalah nilai eigen $A$**. ¦ **What it means.** The denominator of the inverse matrix is $\det(sI-A)$. So **the poles of $H$ are eigenvalues of $A$**.
. **Batas berlakunya:** kebalikannya bisa gagal. Nilai eigen yang terhapus oleh sebuah nol tidak muncul di $H$, tetapi tetap ada di dalam. Kalau nilai eigen itu di kanan, sistemnya meledak sementara $H$-nya tampak stabil. ¦ **Where it stops:** the converse can fail. An eigenvalue cancelled by a zero does not show in $H$, but it is still inside. If it lies on the right, the system explodes while $H$ looks stable.
}
{= Tulis $H = \frac{s+4}{s^2+5s+6}$ dalam **bentuk kanonik kendali**, dan periksa hasilnya. ¦ Write $H = \frac{s+4}{s^2+5s+6}$ in **controllable canonical form**, and check the result.
. **Kerjakan penyebutnya dulu.** Buat $w = \frac{1}{s^2+5s+6}u$, yaitu $\ddot w = -6w - 5\dot w + u$. Keadaannya $(w, \dot w)$. ¦ **Do the denominator first.** Make $w = \frac{1}{s^2+5s+6}u$, that is, $\ddot w = -6w - 5\dot w + u$. The state is $(w, \dot w)$.
. **Lalu pembilangnya.** $y = (s+4)w$ berarti $y = \dot w + 4w$. Jadi ¦ **Then the numerator.** $y = (s+4)w$ means $y = \dot w + 4w$. So
= A = \begin{pmatrix}0&1\\-6&-5\end{pmatrix}, \quad B = \begin{pmatrix}0\\1\end{pmatrix}, \quad C = \begin{pmatrix}4&1\end{pmatrix}
. **Periksa.** $(sI-A)^{-1}B = \frac{1}{s^2+5s+6}\begin{pmatrix}1\\s\end{pmatrix}$, dan dikalikan $C$ itu memberi $\frac{4+s}{s^2+5s+6}$ ✓. ¦ **Check.** $(sI-A)^{-1}B = \frac{1}{s^2+5s+6}\begin{pmatrix}1\\s\end{pmatrix}$, and multiplied by $C$ that gives $\frac{4+s}{s^2+5s+6}$ ✓.
. **Artinya.** Di bentuk ini penyebutnya terbaca di baris terakhir $A$, dengan tanda terbalik, dan pembilangnya di $C$. ¦ **What it means.** In this form the denominator can be read from the last row of $A$, with the signs reversed, and the numerator from $C$.
}
# Ringkasan ¦ Summary
| Lambang ¦ Symbol | Arti ¦ Meaning |
| $x$ | Keadaan: $n$ besaran, satu untuk setiap penyimpan energi ¦ State: $n$ quantities, one per energy store |
| $A$, $B$, $C$, $D$ | Dinamika, masukan, pengukuran, jalan langsung ¦ Dynamics, input, measurement, direct path |
| $e^{At}$ | Membawa keadaan maju selama waktu $t$ ¦ Carries the state forward by a time $t$ |
| $H = C(sI-A)^{-1}B + D$ | Fungsi alih, sama untuk semua pilihan keadaan ¦ Transfer function, the same for every choice of state |
| Nilai eigen $A$ ¦ Eigenvalues of $A$ | Kutub sistem, termasuk yang tersembunyi ¦ The poles of the system, hidden ones included |
# Tantangan ¦ Challenges
{ **Model diskrit yang tepat.** $A = \begin{pmatrix}0&1\\0&-1\end{pmatrix}$ dan $B = \begin{pmatrix}0\\1\end{pmatrix}$ adalah kereta dengan gesekan. Komputer menahan $u$ tetap selama $T$. Cari model diskritnya yang **tepat**. ¦ **The exact discrete model.** $A = \begin{pmatrix}0&1\\0&-1\end{pmatrix}$ and $B = \begin{pmatrix}0\\1\end{pmatrix}$ describe a cart with friction. A computer holds $u$ constant during $T$. Find the **exact** discrete model.
. **Langkah 1: pakai solusinya.** Untuk $u$ konstan $x[n+1] = e^{AT}x[n] + \left(\int_0^Te^{A\tau}d\tau\right)Bu[n]$. ¦ **Step 1: use the solution.** For constant $u$, $x[n+1] = e^{AT}x[n] + \left(\int_0^Te^{A\tau}d\tau\right)Bu[n]$.
. **Langkah 2: hitung.** ¦ **Step 2: evaluate.**
= e^{AT} = \begin{pmatrix}1 & 1-e^{-T}\\0&e^{-T}\end{pmatrix}, \qquad \int_0^T\!e^{A\tau}B\,d\tau = \begin{pmatrix}T-1+e^{-T}\\1-e^{-T}\end{pmatrix}
. **Artinya.** Di titik-titik sampel tidak ada galat sama sekali, berapa pun $T$. Metode Euler, $I + AT$, hanya memakai dua suku pertama deretnya. ¦ **What it means.** At the sample points there is no error at all, whatever $T$ is. Euler’s method, $I + AT$, uses only the first two terms of the series.
}
{ **Mode yang tersembunyi.** Tunjukkan bahwa $\ddot y + 3\dot y + 2y = \dot u + 2u$ punya gerak yang tidak terlihat dari luar, dan jelaskan kapan itu berbahaya. ¦ **A hidden mode.** Show that $\ddot y + 3\dot y + 2y = \dot u + 2u$ has a motion that is invisible from outside, and explain when that is dangerous.
. **Langkah 1: fungsi alihnya.** $H = \frac{s+2}{(s+1)(s+2)} = \frac{1}{s+1}$. Bentuk kanoniknya punya nilai eigen $-1$ dan $-2$, tetapi $H$ hanya punya kutub $-1$. ¦ **Step 1: the transfer function.** $H = \frac{s+2}{(s+1)(s+2)} = \frac{1}{s+1}$. Its canonical form has eigenvalues $-1$ and $-2$, but $H$ has only the pole $-1$.
. **Langkah 2: gerakkan mode $-2$ saja.** Keadaan awal $x(0) = (1, -2)$ memberi $x = (1,-2)e^{-2t}$, dan $y = Cx = (2,1)\cdot(1,-2)e^{-2t} = 0$. Ada gerak di dalam, sedangkan keluarannya nol. ¦ **Step 2: excite the mode $-2$ alone.** The initial state $x(0) = (1, -2)$ gives $x = (1,-2)e^{-2t}$, and $y = Cx = (2,1)\cdot(1,-2)e^{-2t} = 0$. Something moves inside while the output is zero.
. **Artinya.** Di sini geraknya meluruh, jadi aman. Kalau 2 diganti $-2$, mode itu tumbuh seperti $e^{2t}$ tanpa satu tanda pun di $y$, sampai sesuatu terbakar. ¦ **What it means.** Here the motion decays, so it is harmless. If 2 is replaced by $-2$, the mode grows as $e^{2t}$ without a single sign in $y$, until something burns.
}
{ **Nilai eigen kembar.** $A = \begin{pmatrix}\lambda&1\\0&\lambda\end{pmatrix}$. Buktikan $e^{At} = e^{\lambda t}\begin{pmatrix}1&t\\0&1\end{pmatrix}$, dan simpulkan kapan $\mathrm{Re}\,\lambda = 0$ masih memberi gerak yang terbatas. ¦ **A double eigenvalue.** $A = \begin{pmatrix}\lambda&1\\0&\lambda\end{pmatrix}$. Prove $e^{At} = e^{\lambda t}\begin{pmatrix}1&t\\0&1\end{pmatrix}$, and conclude when $\mathrm{Re}\,\lambda = 0$ still gives a bounded motion.
. **Bukti.** Tulis $A = \lambda I + N$ dengan $N = \begin{pmatrix}0&1\\0&0\end{pmatrix}$, jadi $N^2 = 0$. Matriks $I$ komutatif dengan matriks apa pun, jadi $e^{At} = e^{\lambda t}e^{Nt}$, dan deret $e^{Nt}$ berhenti di $I + Nt$. $\blacksquare$ ¦ **Proof.** Write $A = \lambda I + N$ with $N = \begin{pmatrix}0&1\\0&0\end{pmatrix}$, so $N^2 = 0$. The matrix $I$ commutes with any matrix, so $e^{At} = e^{\lambda t}e^{Nt}$, and the series $e^{Nt}$ stops at $I + Nt$. $\blacksquare$
. **Artinya.** Untuk $\lambda = 0$ (dua integrator berurutan) keadaannya tumbuh seperti $t$, walaupun kedua nilai eigennya ada di sumbu. Jadi nilai eigen di sumbu imajiner hanya aman kalau vektor eigennya lengkap. ¦ **What it means.** For $\lambda = 0$ (two integrators in a row) the state grows like $t$, although both eigenvalues are on the axis. So eigenvalues on the imaginary axis are safe only with a full set of eigenvectors.
}
? $A = \begin{pmatrix}0&1\\-10&-7\end{pmatrix}$. Di mana kutub sistemnya? ¦ $A = \begin{pmatrix}0&1\\-10&-7\end{pmatrix}$. Where are the poles of the system?
+ $-2$ dan $-5$ ¦ $-2$ and $-5$
- $-10$ dan $-7$ ¦ $-10$ and $-7$
- $2$ dan $5$ ¦ $2$ and $5$
- $0$ dan $-7$ ¦ $0$ and $-7$
^ Persamaan karakteristiknya $\lambda^2 + 7\lambda + 10 = 0$. ¦ The characteristic equation is $\lambda^2 + 7\lambda + 10 = 0$.
? Berapa banyak bentuk ruang keadaan yang punya $H(s)$ yang sama? ¦ How many state-space forms share the same $H(s)$?
+ Tak hingga banyak ¦ Infinitely many
- Tepat satu ¦ Exactly one
- Sebanyak orde sistemnya ¦ As many as the order of the system
- Dua: kendali dan amatan ¦ Two: controllable and observable
^ Setiap $M$ yang punya invers memberi satu bentuk baru. ¦ Every invertible $M$ gives a new form.
? Sebuah rangkaian berisi 2 kapasitor dan 1 induktor yang saling bebas. Berapa keadaannya? ¦ A circuit contains 2 capacitors and 1 inductor, all independent. How many states does it have?
+ 3
- 2
- 1
- Itu bergantung pada banyaknya resistor ¦ It depends on the number of resistors
^ Ada satu keadaan untuk setiap penyimpan energi. ¦ There is one state for each energy store.
? Berapa penguatan DC dari $\dot x = Ax + Bu$, $y = Cx$? ¦ What is the DC gain of $\dot x = Ax + Bu$, $y = Cx$?
+ $-CA^{-1}B$
- $CAB$
- $CB$
- $CA^{-1}B$
^ Masukkan $s = 0$ ke $C(sI-A)^{-1}B$. ¦ Put $s = 0$ in $C(sI-A)^{-1}B$.
? Kapan $e^{A(t_1+t_2)} = e^{At_1}e^{At_2}$ berlaku? ¦ When does $e^{A(t_1+t_2)} = e^{At_1}e^{At_2}$ hold?
+ Selalu ¦ Always
- Hanya kalau $A$ diagonal ¦ Only if $A$ is diagonal
- Hanya kalau $A$ simetris ¦ Only if $A$ is symmetric
- Tidak pernah ¦ Never
^ $At_1$ dan $At_2$ komutatif. Yang bisa gagal adalah $e^{A+B} = e^Ae^B$. ¦ $At_1$ and $At_2$ commute. What can fail is $e^{A+B} = e^Ae^B$.
? $H(s) = \frac{1}{s+1}$, tetapi salah satu keadaan di dalamnya tumbuh seperti $e^{3t}$. Apakah itu mungkin? ¦ $H(s) = \frac{1}{s+1}$, but one of the states inside grows like $e^{3t}$. Is that possible?
+ Ya, karena mode itu terhapus oleh sebuah nol ¦ Yes, because that mode is cancelled by a zero
- Tidak, karena $H$ stabil ¦ No, because $H$ is stable
- Ya, tetapi hanya kalau masukannya tumbuh ¦ Yes, but only if the input grows
- Tidak, karena hanya ada satu keadaan ¦ No, because there is only one state
^ $H$ hanya melihat bagian yang terkendali dan teramati. Kedua istilah itu dijelaskan di bab-bab berikutnya. ¦ $H$ sees only the part that is controllable and observable. The next chapters explain both terms.
`),

lesson('ko-umpan-keadaan', 'ko-keadaan', 'Keterkendalian dan umpan balik keadaan ¦ Controllability and state feedback', 'Bab ini menjelaskan kapan sebuah masukan bisa membawa sistem ke mana saja, dan cara menaruh setiap kutub di tempat yang kita mau. ¦ This chapter explains when an input can take the system anywhere, and how to put every pole where we want it.', String.raw`
. Dengan penguatan saja kutub tertutup hanya bisa bergerak di sepanjang [root locus](#/signals/lessons/ko-root-locus). Kalau kita mengukur **semua** keadaan, kita punya $n$ kenop, satu untuk setiap keadaan. Apakah itu cukup untuk menaruh kutub di mana saja? ¦ With gain alone the closed-loop poles can only move along the [root locus](#/signals/lessons/ko-root-locus). If we measure **all** states, we have $n$ knobs, one for each state. Is that enough to put the poles anywhere?
: Umpan balik keadaan ¦ State feedback :: Pengendali $u = -Kx + k_rr$, dengan $K$ sebaris $n$ angka, $r$ nilai yang diminta, dan $k_r$ sebuah angka yang mengatur penguatan DC-nya. ¦ The controller $u = -Kx + k_rr$, with $K$ a row of $n$ numbers, $r$ the requested value, and $k_r$ a number that sets the DC gain.
. Masukkan itu ke $\dot x = Ax + Bu$. Loop tertutupnya $\dot x = (A - BK)x + Bk_rr$, jadi kutubnya adalah nilai eigen $A - BK$. Pertanyaannya: nilai eigen mana yang bisa kita capai? ¦ Insert this into $\dot x = Ax + Bu$. The closed loop is $\dot x = (A - BK)x + Bk_rr$, so its poles are the eigenvalues of $A - BK$. The question is which eigenvalues we can reach.
# Keterkendalian ¦ Controllability
: Terkendali ¦ Controllable :: Sistem yang bisa dibawa dari $x(0) = 0$ ke setiap keadaan yang kita mau, dalam waktu $T$ berapa pun, dengan memilih $u(t)$. ¦ A system that can be taken from $x(0) = 0$ to any state we want, in any time $T$, by choosing $u(t)$.
. Masukan mendorong keadaan langsung ke arah $B$. Dinamikanya lalu membawa dorongan itu ke arah $AB$, $A^2B$ dan seterusnya. Kalau semua arah itu bersama-sama mengisi seluruh ruang, sistemnya terkendali. **Pangkat** sebuah matriks adalah banyaknya kolom yang bebas linear, jadi pangkatlah yang kita periksa. ¦ The input pushes the state directly in the direction $B$. The dynamics then carry that push into the directions $AB$, $A^2B$ and so on. If all these directions together fill the whole space, the system is controllable. The **rank** of a matrix is its number of linearly independent columns, so the rank is what we check.
{! Dari $x(0) = 0$ setiap keadaan bisa dicapai jika dan hanya jika $\mathcal C = \begin{pmatrix}B & AB & \cdots & A^{n-1}B\end{pmatrix}$ berpangkat $n$. ¦ From $x(0) = 0$ every state can be reached if and only if $\mathcal C = \begin{pmatrix}B & AB & \cdots & A^{n-1}B\end{pmatrix}$ has rank $n$.
. **Asumsi:** $A$ dan $B$ konstan, dan besarnya $u$ tidak dibatasi. ¦ **Assumptions:** $A$ and $B$ are constant, and the size of $u$ is not limited.
. **Langkah 1: syaratnya perlu.** Kalau pangkatnya kurang, ada $q \ne 0$ dengan $q^TA^kB = 0$ untuk $k < n$. Cayley-Hamilton menulis $A^n$ dan seterusnya sebagai kombinasi pangkat yang lebih rendah, jadi $q^TA^kB = 0$ untuk **semua** $k$, dan $q^Te^{At}B = 0$. Maka $q^Tx(t) = \int q^Te^{A(t-\tau)}Bu\,d\tau = 0$ selamanya. Arah $q$ tidak pernah tersentuh. ¦ **Step 1: the condition is necessary.** If the rank is short, there is $q \ne 0$ with $q^TA^kB = 0$ for $k < n$. Cayley-Hamilton writes $A^n$ and beyond as combinations of lower powers, so $q^TA^kB = 0$ for **all** $k$, and $q^Te^{At}B = 0$. Then $q^Tx(t) = \int q^Te^{A(t-\tau)}Bu\,d\tau = 0$ forever. The direction $q$ is never touched.
. **Langkah 2: matriks bantu.** Definisikan matriks $W = \int_0^Te^{A\tau}BB^Te^{A^T\tau}d\tau$, yang disebut **Gramian**. Kalau $q^TWq = \int|q^Te^{A\tau}B|^2d\tau = 0$, maka $q^Te^{A\tau}B = 0$ untuk semua $\tau$. Turunkan berulang kali di $\tau = 0$: $q^TA^kB = 0$, jadi $q = 0$ karena pangkatnya penuh. Jadi $W$ punya invers. ¦ **Step 2: a helper matrix.** Define the matrix $W = \int_0^Te^{A\tau}BB^Te^{A^T\tau}d\tau$, called the **Gramian**. If $q^TWq = \int|q^Te^{A\tau}B|^2d\tau = 0$, then $q^Te^{A\tau}B = 0$ for all $\tau$. Differentiate repeatedly at $\tau = 0$: $q^TA^kB = 0$, so $q = 0$ because the rank is full. So $W$ is invertible.
. **Langkah 3: syaratnya cukup.** Ini masukan yang membawa sistem tepat ke $x_1$: ¦ **Step 3: the condition is sufficient.** Here is an input that takes the system exactly to $x_1$:
= u(t) = B^Te^{A^T(T-t)}W^{-1}x_1 \quad\Rightarrow\quad x(T) = \int_0^Te^{A(T-t)}BB^Te^{A^T(T-t)}dt\;W^{-1}x_1 = x_1 \qquad\blacksquare
. **Artinya.** Satu masukan bisa cukup untuk menguasai banyak keadaan, asalkan dinamikanya menyebarkan pengaruhnya ke semua arah. ¦ **What it means.** One input can be enough to command many states, as long as the dynamics spread its influence in every direction.
. **Batas berlakunya:** jawabannya hanya ya atau tidak. Ia tidak mengatakan seberapa **mahal**. Kalau $W$ hampir singular, energi $\int u^2dt = x_1^TW^{-1}x_1$ yang dibutuhkan sangat besar, dan aktuatormu tidak akan kuat. ¦ **Where it stops:** the answer is only yes or no. It does not say how **costly** it is. If $W$ is nearly singular, the energy $\int u^2dt = x_1^TW^{-1}x_1$ that is needed is huge, and your actuator will not manage.
}
# Penempatan kutub ¦ Pole placement
{! Kalau $(A,B)$ terkendali (satu masukan), untuk setiap polinom yang kita mau ada tepat satu $K$ dengan $\det(sI - A + BK)$ sama dengan polinom itu. ¦ If $(A,B)$ is controllable (one input), for every polynomial we want there is exactly one $K$ with $\det(sI - A + BK)$ equal to it.
. **Asumsi:** koefisien utama polinomnya 1, dan semua koefisiennya real. ¦ **Assumptions:** the polynomial has leading coefficient 1, and all its coefficients are real.
. **Langkah 1: ganti koordinat.** Karena $\mathcal C$ punya invers, ada baris $q^T$ dengan $q^T\mathcal C = (0, \dots, 0, 1)$. Ambil $z = Mx$, dengan baris-baris $M$: $q^T, q^TA, \dots, q^TA^{n-1}$. Baris-baris itu bebas linear, karena $M\mathcal C$ segitiga dengan angka 1 di diagonal lawannya. ¦ **Step 1: change coordinates.** Because $\mathcal C$ is invertible, there is a row $q^T$ with $q^T\mathcal C = (0, \dots, 0, 1)$. Take $z = Mx$, where the rows of $M$ are $q^T, q^TA, \dots, q^TA^{n-1}$. They are independent, because $M\mathcal C$ is triangular with ones on its anti-diagonal.
. **Langkah 2: hasilnya bentuk kanonik.** $\dot z_1 = q^TAx + q^TBu = z_2$, dan seterusnya. Hanya baris terakhir yang memuat $u$, karena $q^TA^{n-1}B = 1$. Itu bentuk kanonik kendali, dengan baris terakhir $(-a_n, \dots, -a_1)$. ¦ **Step 2: the result is canonical form.** $\dot z_1 = q^TAx + q^TBu = z_2$, and so on. Only the last row contains $u$, because $q^TA^{n-1}B = 1$. That is controllable canonical form, with last row $(-a_n, \dots, -a_1)$.
. **Langkah 3: pilih penguatannya.** $u = -\bar Kz$ mengubah baris terakhir menjadi $(-a_n - \bar k_1, \dots, -a_1 - \bar k_n)$. Setiap koefisien polinomnya digeser oleh penguatannya sendiri. Samakan dengan yang diminta, dan $K = \bar KM$ tunggal. $\blacksquare$ ¦ **Step 3: choose the gains.** $u = -\bar Kz$ turns the last row into $(-a_n - \bar k_1, \dots, -a_1 - \bar k_n)$. Each coefficient of the polynomial is shifted by its own gain. Match them to the request, and $K = \bar KM$ is unique. $\blacksquare$
. **Artinya.** Dengan semua keadaan terukur, kestabilan bukan lagi soal keberuntungan. Kita menulis kutub yang kita mau dan menghitung $K$. ¦ **What it means.** With all states measured, stability is no longer a matter of luck. We write down the poles we want and compute $K$.
. **Batas berlakunya:** kutubnya bebas, tetapi nolnya **tidak** berubah. Kutub yang jauh juga butuh $K$ yang besar, seperti di grafik di bawah. ¦ **Where it stops:** the poles are free, but the zeros do **not** move. Distant poles also need a large $K$, as in the plot below.
}
{= Satelit $\ddot\theta = u$. Taruh kutubnya di $-2 \pm 2j$, dan buat $\theta$ mengikuti $r$. ¦ A satellite $\ddot\theta = u$. Put its poles at $-2 \pm 2j$, and make $\theta$ follow $r$.
. **Periksa keterkendaliannya.** Keadaannya $(\theta, \dot\theta)$, dan $\mathcal C = \begin{pmatrix}0&1\\1&0\end{pmatrix}$ berpangkat 2 ✓. ¦ **Check controllability.** The state is $(\theta, \dot\theta)$, and $\mathcal C = \begin{pmatrix}0&1\\1&0\end{pmatrix}$ has rank 2 ✓.
. **Samakan polinomnya.** $u = -k_1\theta - k_2\dot\theta$ memberi $s^2 + k_2s + k_1$. Yang diminta $(s+2)^2 + 4 = s^2 + 4s + 8$, jadi $K = (8, 4)$. ¦ **Match the polynomials.** $u = -k_1\theta - k_2\dot\theta$ gives $s^2 + k_2s + k_1$. The request is $(s+2)^2 + 4 = s^2 + 4s + 8$, so $K = (8, 4)$.
. **Penguatan acuannya.** Penguatan DC-nya $\frac{k_r}{8}$, jadi $k_r = 8$. ¦ **The reference gain.** The DC gain is $\frac{k_r}{8}$, so $k_r = 8$.
. **Artinya.** Untuk langkah 1 rad usaha awalnya $u(0) = 8$ rad/s². Kutub yang dua kali lebih jauh meminta 32. ¦ **What it means.** For a step of 1 rad the initial effort is $u(0) = 8$ rad/s². Poles twice as far out ask for 32.
}
& ko-usaha Satelit dengan kutub $-p \pm jp$. Geser $p$: responsnya memendek seperti $\frac1p$, dan usahanya naik seperti $p^2$. ¦ The satellite with poles $-p \pm jp$. Move $p$: the response shortens like $\frac1p$, and the effort grows like $p^2$.
{= Bola melayang dari bab [linearisasi](#/signals/lessons/ko-linearisasi): $\delta\ddot x = 1960\,\delta x - 19.6\,\delta i$. Taruh kutubnya di $-60 \pm 60j$. ¦ The floating ball from the chapter on [linearisation](#/signals/lessons/ko-linearisasi): $\delta\ddot x = 1960\,\delta x - 19.6\,\delta i$. Put its poles at $-60 \pm 60j$.
. **Samakan polinomnya.** $\delta i = -k_1\delta x - k_2\delta\dot x$ memberi $s^2 - 19.6k_2s - (1960 + 19.6k_1)$. Yang diminta $s^2 + 120s + 7200$: ¦ **Match the polynomials.** $\delta i = -k_1\delta x - k_2\delta\dot x$ gives $s^2 - 19.6k_2s - (1960 + 19.6k_1)$. The request is $s^2 + 120s + 7200$:
= k_2 = -6.12\ \text{A·s/m}, \qquad k_1 = -467\ \text{A/m}
. **Artinya.** Tandanya masuk akal: bola yang 1 mm terlalu rendah ($\delta x > 0$) menambah arus 0.467 A. Dari 1 A itu 47%. Simpangan 2 mm sudah hampir menggandakan arusnya, dan di sana linearisasinya sendiri sudah meragukan. ¦ **What it means.** The signs make sense: a ball that is 1 mm too low ($\delta x > 0$) adds 0.467 A. From 1 A that is 47%. A deviation of 2 mm nearly doubles the current, and there the linearisation itself is doubtful.
}
# Ringkasan ¦ Summary
| Langkah ¦ Step | Isi ¦ Content |
| Uji keterkendalian ¦ Test controllability | $\mathcal C = (B, AB, \dots, A^{n-1}B)$ berpangkat $n$ ¦ $\mathcal C = (B, AB, \dots, A^{n-1}B)$ has rank $n$ |
| Pilih kutub ¦ Choose the poles | Tulis polinom yang diminta ¦ Write the requested polynomial |
| Cari $K$ ¦ Find $K$ | Samakan dengan $\det(sI - A + BK)$ ¦ Match it with $\det(sI - A + BK)$ |
| Cari $k_r$ ¦ Find $k_r$ | Buat penguatan DC sama dengan 1 ¦ Make the DC gain equal to 1 |
| Periksa usahanya ¦ Check the effort | Kutub yang jauh butuh $u$ yang besar ¦ Distant poles need a large $u$ |
# Tantangan ¦ Challenges
{ **Dua bandul di satu kereta.** Dua bandul terbalik dengan panjang $l_1$ dan $l_2$ berdiri di atas satu kereta. Kapan keduanya bisa diseimbangkan dengan satu gaya? ¦ **Two pendulums on one cart.** Two inverted pendulums of lengths $l_1$ and $l_2$ stand on one cart. When can both be balanced with a single force?
. **Langkah 1: panjangnya sama.** Setiap bandul memenuhi $\ddot\theta_i = \frac{g}{l_i}\theta_i - \frac{1}{l_i}u$, dengan $u$ percepatan kereta. Kalau $l_1 = l_2 = l$, selisih $\Delta = \theta_1 - \theta_2$ memenuhi $\ddot\Delta = \frac gl\Delta$. Masukannya hilang, jadi selisih itu tumbuh tanpa bisa disentuh. ¦ **Step 1: equal lengths.** Each pendulum obeys $\ddot\theta_i = \frac{g}{l_i}\theta_i - \frac{1}{l_i}u$, with $u$ the acceleration of the cart. If $l_1 = l_2 = l$, the difference $\Delta = \theta_1 - \theta_2$ satisfies $\ddot\Delta = \frac gl\Delta$. The input is gone, so that difference grows out of reach.
. **Langkah 2: panjangnya berbeda.** Arah $q$ yang tidak terkendali harus tegak lurus $B$. Karena $q^TA^kB = 0$ untuk semua $k$, ruang semua $q$ seperti itu invarian terhadap $A^T$, jadi kita boleh memilih $q$ sebagai vektor eigen kiri $A$. Nilai eigennya, $\pm\sqrt{g/l_1}$ dan $\pm\sqrt{g/l_2}$, semuanya berbeda. Jadi setiap vektor eigen kiri hanya hidup di satu bandul, dan $q^TB \ne 0$. Sistemnya terkendali. $\blacksquare$ ¦ **Step 2: different lengths.** An uncontrollable direction $q$ must be perpendicular to $B$. Because $q^TA^kB = 0$ for all $k$, the space of all such $q$ is invariant under $A^T$, so we may choose $q$ to be a left eigenvector of $A$. The eigenvalues, $\pm\sqrt{g/l_1}$ and $\pm\sqrt{g/l_2}$, are all different. So each left eigenvector lives on one pendulum only, and $q^TB \ne 0$. The system is controllable. $\blacksquare$
. **Artinya.** Coba dengan dua tongkat di satu telapak tangan. Panjang yang hampir sama secara teori bisa, tetapi $W$ hampir singular, dan tanganmu harus bergerak sangat jauh. ¦ **What it means.** Try it with two sticks on one palm. Nearly equal lengths are possible in theory, but $W$ is nearly singular, and your hand would have to move very far.
}
{ **Usaha terkecil.** Pindahkan satelit $\ddot\theta = u$ sejauh $d$ dari diam ke diam dalam waktu $T$ dengan $\int u^2dt$ yang paling kecil. ¦ **Least effort.** Move the satellite $\ddot\theta = u$ by $d$ from rest to rest in time $T$ with the smallest $\int u^2dt$.
. **Langkah 1: syaratnya.** Kecepatan akhirnya nol: $\int u\,dt = 0$. Jaraknya $d$: $\int(T-t)u\,dt = d$. ¦ **Step 1: the conditions.** The final velocity is zero: $\int u\,dt = 0$. The distance is $d$: $\int(T-t)u\,dt = d$.
. **Langkah 2: bentuk $u$.** Rumus dengan Gramian memberi $B^Te^{A^T(T-t)}\lambda$, yang **linear** dalam $t$. Bentuk $u = c\left(1 - \frac{2t}{T}\right)$ memenuhi syarat pertama. ¦ **Step 2: the form of $u$.** The Gramian formula gives $B^Te^{A^T(T-t)}\lambda$, which is **linear** in $t$. The form $u = c\left(1 - \frac{2t}{T}\right)$ meets the first condition.
. **Langkah 3: cari $c$.** Syarat kedua memberi $c\int_0^T(T-t)(1-\tfrac{2t}{T})dt = \frac{cT^2}{6} = d$, jadi $c = \frac{6d}{T^2}$, dan energinya $\frac{c^2T}{3} = \frac{12d^2}{T^3}$. ¦ **Step 3: find $c$.** The second condition gives $c\int_0^T(T-t)(1-\tfrac{2t}{T})dt = \frac{cT^2}{6} = d$, so $c = \frac{6d}{T^2}$, and the energy is $\frac{c^2T}{3} = \frac{12d^2}{T^3}$.
. **Langkah 4: mengapa ini yang terkecil.** Masukan lain yang memenuhi kedua syarat bisa ditulis $u + v$ dengan $\int v = \int tv = 0$. Jadi $v$ tegak lurus semua fungsi linear, dan $\int(u+v)^2 = \int u^2 + \int v^2$. $\blacksquare$ ¦ **Step 4: why this is the smallest.** Any other input that meets both conditions can be written $u + v$ with $\int v = \int tv = 0$. So $v$ is orthogonal to all linear functions, and $\int(u+v)^2 = \int u^2 + \int v^2$. $\blacksquare$
. **Artinya.** Dua kali lebih cepat membutuhkan energi 8 kali. ¦ **What it means.** Going twice as fast costs 8 times the energy.
}
{ **Nol dalam dua langkah.** Versi diskrit satelit itu $x[n+1] = \begin{pmatrix}1&T\\0&1\end{pmatrix}x[n] + \begin{pmatrix}T^2/2\\T\end{pmatrix}u[n]$. Cari $K$ yang membawa **setiap** keadaan ke nol dalam dua langkah. ¦ **Zero in two steps.** The discrete version of that satellite is $x[n+1] = \begin{pmatrix}1&T\\0&1\end{pmatrix}x[n] + \begin{pmatrix}T^2/2\\T\end{pmatrix}u[n]$. Find the $K$ that brings **every** state to zero in two steps.
. **Langkah 1: di mana kutubnya?** Taruh kedua kutub di $z = 0$. Menurut Cayley-Hamilton matriks dengan polinom karakteristik $z^2$ memenuhi $(A-BK)^2 = 0$, jadi $x[2] = 0$. ¦ **Step 1: where do the poles go?** Put both poles at $z = 0$. By Cayley-Hamilton a matrix with characteristic polynomial $z^2$ satisfies $(A-BK)^2 = 0$, so $x[2] = 0$.
. **Langkah 2: jejak dan determinan.** Keduanya harus nol. Jejaknya $2 - \frac{T^2}{2}k_1 - Tk_2 = 0$, dan determinannya $1 + \frac{T^2}{2}k_1 - Tk_2 = 0$. Kurangkan keduanya: $k_1 = \frac{1}{T^2}$ dan $k_2 = \frac{3}{2T}$. ¦ **Step 2: trace and determinant.** Both must be zero. The trace is $2 - \frac{T^2}{2}k_1 - Tk_2 = 0$, and the determinant is $1 + \frac{T^2}{2}k_1 - Tk_2 = 0$. Subtract them: $k_1 = \frac{1}{T^2}$ and $k_2 = \frac{3}{2T}$.
. **Artinya.** Ini disebut kendali **deadbeat**, dan tidak ada padanannya di waktu kontinu. Dengan $T = 10$ ms nilai $k_1 = 10\,000$. Cepat sekali lagi berarti mahal. ¦ **What it means.** This is called **deadbeat** control, and continuous time has nothing like it. With $T = 10$ ms, $k_1 = 10\,000$. Once more, fast means costly.
}
? $A = \begin{pmatrix}-1&0\\0&-2\end{pmatrix}$ dan $B = \begin{pmatrix}1\\0\end{pmatrix}$. Apakah sistem ini terkendali? ¦ $A = \begin{pmatrix}-1&0\\0&-2\end{pmatrix}$ and $B = \begin{pmatrix}1\\0\end{pmatrix}$. Is this system controllable?
+ Tidak, keadaan kedua tidak pernah tersentuh ¦ No, the second state is never touched
- Ya, untuk setiap $u$ ¦ Yes, for every $u$
- Ya, kalau $u$ cukup besar ¦ Yes, if $u$ is large enough
- Tidak, karena $A$ diagonal ¦ No, because $A$ is diagonal
^ $AB = -B$, jadi pangkatnya 1. Dengan $B = (1,1)^T$ sistem yang sama terkendali. ¦ $AB = -B$, so the rank is 1. With $B = (1,1)^T$ the same system is controllable.
? Apa yang diubah oleh umpan balik keadaan? ¦ What does state feedback change?
+ Kutubnya, tetapi bukan nolnya ¦ The poles, but not the zeros
- Nolnya, tetapi bukan kutubnya ¦ The zeros, but not the poles
- Kutub dan nolnya ¦ Both the poles and the zeros
- Tidak keduanya ¦ Neither of them
^ Dalam bentuk kanonik $K$ hanya masuk ke baris terakhir $A$. Matriks $C$ tetap. ¦ In canonical form $K$ enters only the last row of $A$. The matrix $C$ stays the same.
? $\ddot y = 9y + u$. $K$ mana yang memberi kutub kembar di $-3$? ¦ $\ddot y = 9y + u$. Which $K$ gives a double pole at $-3$?
+ $(18, 6)$
- $(9, 6)$
- $(0, 6)$
- $(18, 3)$
^ $s^2 + k_2s + (k_1 - 9) = s^2 + 6s + 9$.
? Satu mode tidak terkendali, tetapi ia meluruh sendiri. Apa yang bisa dikatakan tentang sistemnya? ¦ One mode is uncontrollable, but it decays by itself. What can be said about the system?
+ Ia masih bisa distabilkan ¦ It can still be stabilised
- Ia tidak bisa distabilkan ¦ It cannot be stabilised
- Ia terkendali ¦ It is controllable
- Ia pasti tidak stabil ¦ It is certainly unstable
^ Mode itu tetap di tempatnya, dan tempatnya sudah aman. ¦ That mode stays where it is, and where it is is safe.
? Kutub sebuah satelit dipindah tiga kali lebih jauh dari titik asal. Berapa kali usaha awalnya naik? ¦ The poles of a satellite are moved three times further from the origin. By what factor does the initial effort grow?
+ 9 kali ¦ 9 times
- 3 kali ¦ 3 times
- 27 kali ¦ 27 times
- Usahanya tetap ¦ The effort stays the same
^ $k_1 = \omega_n^2$, dan $\omega_n$ naik tiga kali. ¦ $k_1 = \omega_n^2$, and $\omega_n$ triples.
? Mengapa $k_rr$ saja tidak cukup untuk galat nol di alat yang sungguhan? ¦ Why is $k_rr$ alone not enough for zero error on real hardware?
+ $k_r$ dihitung dari model, dan modelnya tidak pernah tepat ¦ $k_r$ is computed from the model, which is never exact
- Karena $r$ selalu berubah ¦ Because $r$ always changes
- Karena $K$ terlalu besar ¦ Because $K$ is too large
- Karena kutubnya berpindah ¦ Because the poles move
^ Tambahkan keadaan $\dot z = r - y$ dan umpankan juga. Itu sebuah integrator. ¦ Add a state $\dot z = r - y$ and feed it back too. That is an integrator.
`),

lesson('ko-lqr', 'ko-keadaan', 'LQR ¦ LQR', 'Bab ini menjelaskan cara memilih umpan balik keadaan dari harga galat dan harga usaha, tanpa menebak letak kutub. ¦ This chapter explains how to choose state feedback from the cost of error and the cost of effort, without guessing pole positions.', String.raw`
. [Penempatan kutub](#/signals/lessons/ko-umpan-keadaan) meminta kita menulis letak setiap kutub. Untuk satelit dengan dua keadaan itu mudah. Untuk sistem dengan 10 keadaan kita tidak tahu jawabannya. LQR menanyakan hal yang lebih alami: seberapa merugikan galat dibandingkan dengan usaha? ¦ [Pole placement](#/signals/lessons/ko-umpan-keadaan) asks us to write down the position of every pole. For a satellite with two states that is easy. For a system with 10 states we do not know the answer. LQR asks something more natural: how much does error hurt compared with effort?
: LQR ¦ LQR :: Singkatan dari **linear quadratic regulator**: pengendali untuk sistem linear yang membuat sebuah biaya kuadratik sekecil mungkin. ¦ Short for **linear quadratic regulator**: the controller for a linear system that makes a quadratic cost as small as possible.
= J = \int_0^\infty\left(x^TQx + r\,u^2\right)dt, \qquad Q \succeq 0, \; r > 0
. Di sini $x$ keadaan dan $u$ masukan. Matriks simetris $Q$ adalah harga simpangan keadaan. Tulisan $Q \succeq 0$ berarti $x^TQx$ tidak pernah negatif. Angka $r$ adalah harga usaha. Integralnya sampai tak hingga, jadi sistemnya harus kembali ke nol supaya $J$ berhingga. ¦ Here $x$ is the state and $u$ the input. The symmetric matrix $Q$ is the price of deviations of the state. The notation $Q \succeq 0$ means that $x^TQx$ is never negative. The number $r$ is the price of effort. The integral runs to infinity, so the system must return to zero for $J$ to be finite.
# Persamaan Riccati ¦ The Riccati equation
{! Kalau $P \succeq 0$ memenuhi $A^TP + PA - \frac1rPBB^TP + Q = 0$ dan $K = \frac1rB^TP$ membuat loopnya stabil, maka $u = -Kx$ optimal dan $J_{min} = x(0)^TPx(0)$. ¦ If $P \succeq 0$ satisfies $A^TP + PA - \frac1rPBB^TP + Q = 0$ and $K = \frac1rB^TP$ makes the loop stable, then $u = -Kx$ is optimal and $J_{min} = x(0)^TPx(0)$.
. **Asumsi:** $(A,B)$ terkendali, semua keadaan terukur, dan hanya masukan yang membawa $x \to 0$ yang dibandingkan. ¦ **Assumptions:** $(A,B)$ is controllable, all states are measured, and only inputs that bring $x \to 0$ are compared.
. **Langkah 1: turunkan sebuah fungsi bantu.** Ambil $V = x^TPx$, dan turunkan di sepanjang lintasan **apa pun**, dengan $u$ apa pun: ¦ **Step 1: differentiate a helper function.** Take $V = x^TPx$, and differentiate it along **any** path, with any $u$:
= \dot V = x^T(A^TP + PA)x + 2x^TPBu = -x^TQx + \tfrac1rx^TPBB^TPx + 2x^TPBu
. Persamaan kedua memakai syarat pada $P$, yang disebut **persamaan Riccati**. ¦ The second equality uses the condition on $P$, which is called the **Riccati equation**.
. **Langkah 2: lengkapkan kuadratnya.** Pakai $PB = rK^T$: ¦ **Step 2: complete the square.** Use $PB = rK^T$:
= \dot V + x^TQx + ru^2 = r\left((Kx)^2 + 2Kx\,u + u^2\right) = r\,(u + Kx)^2
. **Langkah 3: integralkan** dari 0 sampai $\infty$ dengan $x(\infty) = 0$: ¦ **Step 3: integrate** from 0 to $\infty$ with $x(\infty) = 0$:
= J = x(0)^TPx(0) + r\int_0^\infty(u + Kx)^2dt
. Suku pertama tidak bergantung pada $u$. Suku kedua tidak pernah negatif, dan nol tepat saat $u = -Kx$. $\blacksquare$ ¦ The first term does not depend on $u$. The second is never negative, and is zero exactly when $u = -Kx$. $\blacksquare$
. **Artinya.** Kita bebas memilih fungsi $u(t)$ apa pun, dan pemenangnya ternyata umpan balik linear yang konstan. ¦ **What it means.** We were free to choose any function $u(t)$, and the winner turns out to be a constant linear feedback.
. **Batas berlakunya:** kalau $|u| \le u_{max}$, bukti ini gagal di langkah terakhir, dan pengendali yang optimal tidak linear lagi. ¦ **Where it stops:** with $|u| \le u_{max}$ the proof fails at the last step, and the optimal controller is no longer linear.
}
{= Orde satu: $\dot x = ax + u$ dengan $Q = q$. Cari $K$ dan kutub tertutupnya, lalu lihat apa yang terjadi kalau usaha sangat mahal. ¦ First order: $\dot x = ax + u$ with $Q = q$. Find $K$ and the closed-loop pole, then see what happens when effort is very expensive.
. **Selesaikan Riccati.** $2aP - \frac{P^2}{r} + q = 0$ adalah persamaan kuadrat, dan akar positifnya memberi ¦ **Solve Riccati.** $2aP - \frac{P^2}{r} + q = 0$ is a quadratic equation, and its positive root gives
= K = \frac Pr = a + \sqrt{a^2 + \tfrac qr}, \qquad a - K = -\sqrt{a^2 + \tfrac qr}
. **Usaha yang mahal.** Untuk $\frac qr \to 0$ kutubnya menuju $-|a|$. Kalau $a < 0$, $K \to 0$: sistemnya dibiarkan meluruh sendiri. Kalau $a > 0$, $K \to 2a$: kutub yang tidak stabil **dicerminkan** ke $-a$. ¦ **Expensive effort.** For $\frac qr \to 0$ the pole goes to $-|a|$. If $a < 0$, $K \to 0$: the system is left to decay by itself. If $a > 0$, $K \to 2a$: the unstable pole is **mirrored** to $-a$.
. **Artinya.** Mencerminkan kutub adalah cara termurah untuk menstabilkan sesuatu. ¦ **What it means.** Mirroring the pole is the cheapest way to stabilise something.
}
{= Satelit $\ddot\theta = u$ dengan $Q = \mathrm{diag}(q, 0)$ dan $r = 1$. Jadi hanya simpangan sudut yang dihitung, bukan kecepatannya. ¦ The satellite $\ddot\theta = u$ with $Q = \mathrm{diag}(q, 0)$ and $r = 1$. So only the deviation in angle is charged, not the velocity.
. **Tulis persamaannya.** Dengan $P = \begin{pmatrix}p_1&p_2\\p_2&p_3\end{pmatrix}$ Riccati menjadi tiga persamaan: $q = p_2^2$, $p_1 = p_2p_3$ dan $2p_2 = p_3^2$. ¦ **Write the equations.** With $P = \begin{pmatrix}p_1&p_2\\p_2&p_3\end{pmatrix}$ Riccati becomes three equations: $q = p_2^2$, $p_1 = p_2p_3$ and $2p_2 = p_3^2$.
= K = (p_2, p_3) = \left(\sqrt q,\; \sqrt{2\sqrt q}\right)
. **Loop tertutupnya.** $s^2 + \sqrt2q^{1/4}s + \sqrt q$, jadi $\omega_n = q^{1/4}$ dan $\zeta = \frac{1}{\sqrt2}$ untuk **semua** $q$. ¦ **The closed loop.** $s^2 + \sqrt2q^{1/4}s + \sqrt q$, so $\omega_n = q^{1/4}$ and $\zeta = \frac{1}{\sqrt2}$ for **every** $q$.
. **Artinya.** Redaman 0.707, yang sering dipilih dengan perasaan, muncul dengan sendirinya. Dan $\omega_n$ hanya naik seperti $q^{1/4}$. Supaya dua kali lebih cepat, harga galatnya harus dinaikkan 16 kali. ¦ **What it means.** The damping 0.707, which people often pick by feel, comes out by itself. And $\omega_n$ grows only like $q^{1/4}$. To be twice as fast, the price of error must rise 16 times.
}
& ko-lqr-grafik Posisi dan usaha satelit dengan LQR. Geser $q$ (skala logaritma). ¦ The satellite’s position and effort under LQR. Move $q$ (logarithmic scale).
# Margin yang gratis ¦ Free margins
. Biaya $J$ tidak menyebut margin sama sekali. Meskipun begitu, LQR selalu memberi [margin](#/signals/lessons/ko-margin) yang besar. ¦ The cost $J$ does not mention margins at all. Even so, LQR always gives large [margins](#/signals/lessons/ko-margin).
{! Loop LQR $L(s) = K(sI-A)^{-1}B$ selalu memenuhi $|1 + L(j\omega)| \ge 1$. Jadi margin fasenya paling sedikit $60°$, dan penguatannya boleh naik tak hingga atau turun sampai setengah. ¦ The LQR loop $L(s) = K(sI-A)^{-1}B$ always satisfies $|1 + L(j\omega)| \ge 1$. So its phase margin is at least $60°$, and its gain may rise without limit or fall by half.
. **Asumsi:** satu masukan, semua keadaan terukur, dan modelnya tepat. ¦ **Assumptions:** one input, all states measured, and an exact model.
. **Langkah 1: susun ulang Riccati.** Tulis $\Phi(s) = (sI-A)^{-1}$. Tambahkan dan kurangkan $sP$ di persamaan Riccati: ¦ **Step 1: rearrange Riccati.** Write $\Phi(s) = (sI-A)^{-1}$. Add and subtract $sP$ in the Riccati equation:
= P(sI-A) + (-sI-A^T)P = Q - rK^TK
. **Langkah 2: kalikan dari kedua sisi.** Kalikan dengan $B^T\Phi(-s)^T$ dari kiri dan $\Phi(s)B$ dari kanan, dan pakai $B^TP = rK$: ¦ **Step 2: multiply from both sides.** Multiply by $B^T\Phi(-s)^T$ from the left and $\Phi(s)B$ from the right, and use $B^TP = rK$:
= r\left(1 + L(-s)\right)\left(1 + L(s)\right) = r + B^T\Phi(-s)^TQ\,\Phi(s)B
. **Langkah 3: masukkan $s = j\omega$.** Suku terakhir berbentuk $v^*Qv$ dan tidak pernah negatif, jadi $|1+L|^2 \ge 1$. ¦ **Step 3: insert $s = j\omega$.** The last term has the form $v^*Qv$ and is never negative, so $|1+L|^2 \ge 1$.
. **Langkah 4: baca marginnya.** Kurva Nyquist tidak pernah masuk ke lingkaran berjari-jari 1 di sekitar $-1$. Titik di lingkaran satuan yang berjarak paling sedikit 1 dari $-1$ bersudut paling sedikit $60°$. Sumbu negatif di antara $-2$ dan 0 kosong, jadi $L$ boleh dikalikan dengan angka apa saja di atas $\frac12$. $\blacksquare$ ¦ **Step 4: read the margins.** The Nyquist curve never enters the disk of radius 1 around $-1$. A point on the unit circle at a distance of at least 1 from $-1$ is at an angle of at least $60°$. The negative axis between $-2$ and 0 is empty, so $L$ may be multiplied by any number above $\frac12$. $\blacksquare$
. **Artinya.** Dalam bahasa bab [Nyquist](#/signals/lessons/ko-nyquist), $M_s \le 1$. Aktuator boleh kehilangan separuh kekuatannya, dan loopnya tetap stabil. ¦ **What it means.** In the language of the chapter on [Nyquist](#/signals/lessons/ko-nyquist), $M_s \le 1$. The actuator may lose half its strength, and the loop stays stable.
. **Batas berlakunya:** begitu sebagian keadaan ditaksir dan bukan diukur, jaminan ini **hilang seluruhnya**. Tantangan terakhir di bab [pengamat](#/signals/lessons/ko-pengamat) menunjukkannya. ¦ **Where it stops:** as soon as some states are estimated instead of measured, this guarantee is **gone entirely**. The last challenge in the chapter on [observers](#/signals/lessons/ko-pengamat) shows it.
}
# Dihitung mundur ¦ Computed backwards
. Di komputer persamaan Riccati bisa diselesaikan dengan **pemrograman dinamis**. Kita mulai dari langkah terakhir, tempat biaya yang tersisa diketahui, lalu mundur satu langkah demi satu langkah. Penguatannya hanya berubah di dekat akhir. Jauh sebelum itu nilainya tetap. ¦ On a computer the Riccati equation can be solved by **dynamic programming**. We start at the last step, where the remaining cost is known, and go back one step at a time. The gain changes only near the end. Long before that its value is constant.
$ lqr.py
> lqr
. Nilai diskritnya $(1.81, 1.90)$, sedikit di bawah $(2, 2)$ dari rumus kontinu untuk $q = 4$. Selisih itu adalah ongkos menahan $u$ selama 0.1 s. ¦ The discrete values $(1.81, 1.90)$ are a little below the $(2, 2)$ of the continuous formula for $q = 4$. The difference is the price of holding $u$ for 0.1 s.
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Arti ¦ Meaning |
| $Q$, $r$ | Harga simpangan dan harga usaha. Hanya perbandingannya yang berarti ¦ Price of deviation and price of effort. Only their ratio matters |
| $P$ | Solusi Riccati; $x^TPx$ biaya terkecil dari keadaan $x$ ¦ Riccati solution; $x^TPx$ is the least cost from state $x$ |
| $K = \frac1rB^TP$ | Umpan balik yang optimal ¦ The optimal feedback |
| $\lvert1+L\rvert \ge 1$ | Margin fase paling sedikit $60°$ ¦ Phase margin of at least $60°$ |
# Tantangan ¦ Challenges
{ **Aturan Bryson.** Pilih $Q$ dan $r$ dari spesifikasi: posisi boleh meleset 5 cm, kecepatan 0.5 m/s, dan gaya 10 N. Lalu tunjukkan bahwa hanya perbandingannya yang berarti. ¦ **Bryson’s rule.** Choose $Q$ and $r$ from a specification: position may be off by 5 cm, velocity by 0.5 m/s, and force by 10 N. Then show that only the ratios matter.
. **Langkah 1: bobotnya.** Aturan Bryson memakai satu per kuadrat batasnya: $q_1 = \frac{1}{0.05^2} = 400$, $q_2 = \frac{1}{0.5^2} = 4$ dan $r = \frac{1}{10^2} = 0.01$. Setiap suku lalu bernilai 1 tepat di batasnya, dan satuannya hilang. ¦ **Step 1: the weights.** Bryson’s rule uses one over the square of each limit: $q_1 = \frac{1}{0.05^2} = 400$, $q_2 = \frac{1}{0.5^2} = 4$ and $r = \frac{1}{10^2} = 0.01$. Each term then equals 1 exactly at its limit, and the units are gone.
. **Langkah 2: perbandingannya.** Kalikan $Q$ dan $r$ dengan $c$. Matriks $cP$ memenuhi persamaan Riccati yang baru, dan $K = \frac{B^TcP}{cr}$ sama. Jadi $r = 1$ selalu boleh dipilih. $\blacksquare$ ¦ **Step 2: the ratios.** Multiply $Q$ and $r$ by $c$. The matrix $cP$ satisfies the new Riccati equation, and $K = \frac{B^TcP}{cr}$ is unchanged. So $r = 1$ can always be chosen. $\blacksquare$
}
{ **Rasio emas.** Diskrit: $x[n+1] = x[n] + u[n]$ dengan biaya $\sum(x^2 + u^2)$. Cari $K$ yang optimal. ¦ **The golden ratio.** Discrete: $x[n+1] = x[n] + u[n]$ with cost $\sum(x^2 + u^2)$. Find the optimal $K$.
. **Langkah 1: satu langkah ke belakang.** Misalkan biaya terkecil dari $x$ adalah $Px^2$. Maka $Px^2 = \min_u\left[x^2 + u^2 + P(x+u)^2\right]$. Turunkan terhadap $u$: $u = -\frac{P}{1+P}x$. ¦ **Step 1: one step back.** Let the least cost from $x$ be $Px^2$. Then $Px^2 = \min_u\left[x^2 + u^2 + P(x+u)^2\right]$. Differentiate with respect to $u$: $u = -\frac{P}{1+P}x$.
. **Langkah 2: masukkan kembali.** ¦ **Step 2: insert it back.**
= P = 1 + \frac{P}{1+P} \;\Rightarrow\; P^2 - P - 1 = 0 \;\Rightarrow\; P = \frac{1+\sqrt5}{2}
. **Artinya.** Itu rasio emas. $K = \frac{P}{1+P} = \frac1P = 0.618$, dan setiap langkah menyisakan $1 - K = 0.382$ dari galatnya. ¦ **What it means.** That is the golden ratio. $K = \frac{P}{1+P} = \frac1P = 0.618$, and each step leaves $1 - K = 0.382$ of the error.
}
{ **Batas setengah itu tercapai.** Cari sebuah loop LQR yang tepat di batas kestabilan saat penguatannya dikalikan $\frac12$. ¦ **The limit of one half is attained.** Find an LQR loop that is exactly at the stability limit when its gain is multiplied by $\frac12$.
. **Bukti.** Ambil $\dot x = ax + u$ dengan $a > 0$ dan usaha yang sangat mahal, jadi $K \to 2a$. Dengan $\frac12K = a$ loopnya $\dot x = ax - ax = 0$, tepat di batas. $\blacksquare$ ¦ **Proof.** Take $\dot x = ax + u$ with $a > 0$ and very expensive effort, so $K \to 2a$. With $\frac12K = a$ the loop is $\dot x = ax - ax = 0$, exactly at the limit. $\blacksquare$
. **Artinya.** Di sini $L = \frac{2a}{s-a}$, dan kurva Nyquistnya lingkaran dari $-2$ ke 0, yang menyusuri tepi lingkaran terlarang di setiap frekuensi. Untuk $\frac qr > 0$ marginnya selalu lebih baik dari setengah. ¦ **What it means.** Here $L = \frac{2a}{s-a}$, and its Nyquist curve is the circle from $-2$ to 0, which runs along the edge of the forbidden disk at every frequency. For $\frac qr > 0$ the margin is always better than one half.
}
? $r$ dinaikkan 100 kali dengan $Q$ tetap. Bagaimana loopnya berubah? ¦ $r$ is raised 100 times with $Q$ fixed. How does the loop change?
+ Ia lebih lambat dan lebih hemat usaha ¦ It is slower and more sparing with effort
- Ia lebih cepat ¦ It is faster
- Ia menjadi tidak stabil ¦ It becomes unstable
- Ia tidak berubah ¦ It does not change
^ Usaha menjadi mahal, jadi penguatannya turun. ¦ Effort becomes expensive, so the gains fall.
? $\dot x = 3x + u$ dengan usaha yang sangat mahal. $K$ yang optimal mendekati berapa? ¦ $\dot x = 3x + u$ with very expensive effort. What does the optimal $K$ approach?
+ 6
- 0
- 3
- Tak hingga ¦ Infinity
^ Kutub $+3$ dicerminkan ke $-3$. Dengan $K = 0$ biayanya tak hingga. ¦ The pole $+3$ is mirrored to $-3$. With $K = 0$ the cost is infinite.
? $Q$ dan $r$ sama-sama dikalikan 7. Apa yang terjadi pada $K$? ¦ $Q$ and $r$ are both multiplied by 7. What happens to $K$?
+ Ia tetap sama ¦ It stays the same
- Ia dikalikan 7 ¦ It is multiplied by 7
- Ia dibagi 7 ¦ It is divided by 7
- Ia dikalikan $\sqrt7$ ¦ It is multiplied by $\sqrt7$
^ Hanya perbandingan $Q$ dan $r$ yang berarti. ¦ Only the ratio of $Q$ to $r$ matters.
? Apa arti $x(0)^TPx(0)$? ¦ What does $x(0)^TPx(0)$ mean?
+ Biaya terkecil yang mungkin dari $x(0)$ ¦ The least possible cost from $x(0)$
- Energi yang tersimpan di sistem ¦ The energy stored in the system
- Usaha yang terbesar ¦ The largest effort
- Waktu tunaknya ¦ The settling time
^ Tidak ada pengendali, linear atau bukan, yang bisa lebih murah. ¦ No controller, linear or not, can be cheaper.
? Sebuah loop LQR mengukur semua keadaan. Berapa margin fase yang dijamin? ¦ An LQR loop measures all states. What phase margin is guaranteed?
+ $60°$
- $45°$
- $90°$
- Tidak ada jaminan apa pun ¦ There is no guarantee
^ Itu mengikuti dari $|1 + L| \ge 1$. ¦ It follows from $|1 + L| \ge 1$.
? Untuk satelit dengan $Q = \mathrm{diag}(q,0)$, $q$ dinaikkan dari 1 ke 81. Berapa kali $\omega_n$ naik? ¦ For the satellite with $Q = \mathrm{diag}(q,0)$, $q$ rises from 1 to 81. By what factor does $\omega_n$ grow?
+ 3 kali ¦ 3 times
- 9 kali ¦ 9 times
- 81 kali ¦ 81 times
- 27 kali ¦ 27 times
^ $\omega_n = q^{1/4}$, dan $81^{1/4} = 3$. ¦ $\omega_n = q^{1/4}$, and $81^{1/4} = 3$.
`),

lesson('ko-pengamat', 'ko-keadaan', 'Pengamat Luenberger ¦ The Luenberger observer', 'Bab ini menjelaskan cara menaksir keadaan yang tidak terukur dengan menjalankan tiruan sistem di komputer. ¦ This chapter explains how to estimate unmeasured states by running a copy of the system in the computer.', String.raw`
. Umpan balik keadaan membutuhkan semua keadaan, padahal sering hanya ada satu sensor. Untuk satelit, misalnya, sudutnya terukur tetapi kecepatan sudutnya tidak. Menurunkan hasil pengukuran bukan jalan keluar yang baik, karena turunan menguatkan derau. ¦ State feedback needs all the states, but often there is only one sensor. For a satellite, for example, the angle is measured but the angular velocity is not. Differentiating the measurement is not a good way out, because a derivative amplifies noise.
. David Luenberger mengusulkan cara lain pada tahun 1964. Kita tahu persamaan sistemnya dan masukan yang kita berikan. Jadi jalankan tiruannya di komputer, $\dot{\hat x} = A\hat x + Bu$, dan tarik tiruan itu ke kenyataan dengan selisih antara keluaran yang terukur dan keluaran yang diramalkan. ¦ David Luenberger proposed another way in 1964. We know the equations of the system and the input we apply. So run a copy in the computer, $\dot{\hat x} = A\hat x + Bu$, and pull that copy towards reality with the difference between the measured output and the predicted output.
: Pengamat ¦ Observer :: Tiruan sistem yang dikoreksi oleh pengukuran, $\dot{\hat x} = A\hat x + Bu + L(y - C\hat x)$. Tanda $\hat x$ berarti taksiran untuk $x$. ¦ A copy of the system that is corrected by the measurement, $\dot{\hat x} = A\hat x + Bu + L(y - C\hat x)$. The symbol $\hat x$ means the estimate of $x$.
. Kolom $L$ berisi $n$ angka yang menentukan seberapa kuat tiap taksiran ditarik. Hati-hati: di bab ini $L$ bukan penguatan loop. ¦ The column $L$ holds $n$ numbers that decide how strongly each estimate is pulled. Take care: in this chapter $L$ is not the loop gain.
@ pengamat Pengamat adalah tiruan sistem yang dikoreksi. Taksirannya dipakai seolah-olah itu keadaan yang sebenarnya. ¦ An observer is a corrected copy of the system. Its estimate is used as if it were the real state.
# Galatnya punya dinamika sendiri ¦ The error has its own dynamics
: Teramati ¦ Observable :: Sistem yang keadaan awalnya bisa ditentukan dari $y(t)$ dan $u(t)$ selama suatu selang waktu. ¦ A system whose initial state can be determined from $y(t)$ and $u(t)$ over some interval of time.
{! Galat $e = x - \hat x$ memenuhi $\dot e = (A - LC)e$, dan tidak bergantung pada $u$. Nilai eigennya bisa ditaruh di mana saja jika dan hanya jika $\mathcal O = \begin{pmatrix}C\\CA\\\vdots\\CA^{n-1}\end{pmatrix}$ berpangkat $n$ (sistemnya teramati). ¦ The error $e = x - \hat x$ obeys $\dot e = (A - LC)e$, and does not depend on $u$. Its eigenvalues can be put anywhere if and only if $\mathcal O = \begin{pmatrix}C\\CA\\\vdots\\CA^{n-1}\end{pmatrix}$ has rank $n$ (the system is observable).
. **Asumsi:** model $A$, $B$, $C$ tepat, dan tidak ada gangguan. ¦ **Assumptions:** the model $A$, $B$, $C$ is exact, and there is no disturbance.
. **Langkah 1: kurangkan kedua persamaannya.** $\dot e = Ax + Bu - A\hat x - Bu - LCe = (A-LC)e$. ¦ **Step 1: subtract the two equations.** $\dot e = Ax + Bu - A\hat x - Bu - LCe = (A-LC)e$.
. **Langkah 2: transposkan.** Matriks dan transposnya punya nilai eigen yang sama, dan $(A-LC)^T = A^T - C^TL^T$. Itu tepat bentuk $A' - B'K'$ dengan $A' = A^T$, $B' = C^T$ dan $K' = L^T$. ¦ **Step 2: transpose.** A matrix and its transpose have the same eigenvalues, and $(A-LC)^T = A^T - C^TL^T$. That is exactly the form $A' - B'K'$ with $A' = A^T$, $B' = C^T$ and $K' = L^T$.
. **Langkah 3: pakai teorema yang sudah ada.** Jadi teorema [penempatan kutub](#/signals/lessons/ko-umpan-keadaan) berlaku, dan matriks keterkendalian pasangan $(A^T, C^T)$ adalah $\mathcal O^T$. $\blacksquare$ ¦ **Step 3: use the theorem we already have.** So the [pole placement](#/signals/lessons/ko-umpan-keadaan) theorem applies, and the controllability matrix of the pair $(A^T, C^T)$ is $\mathcal O^T$. $\blacksquare$
. **Artinya.** Mengamati dan mengendalikan adalah soal yang sama, dicerminkan. Hubungan ini disebut **dualitas**. ¦ **What it means.** Observing and controlling are the same problem, mirrored. This relation is called **duality**.
. **Batas berlakunya:** kalau modelnya salah, $e$ tidak menuju nol, dan sisa galatnya hanya mengecil kalau $L$ besar. Tetapi $L$ yang besar meneruskan derau. ¦ **Where it stops:** if the model is wrong, $e$ does not go to zero, and what is left shrinks only for a large $L$. But a large $L$ passes noise through.
}
{= Satelit $\ddot\theta = u$, dan hanya $\theta$ yang terukur. Taruh kedua kutub pengamat di $-8$, empat kali lebih cepat dari bagian real kutub pengendalinya. ¦ The satellite $\ddot\theta = u$, with only $\theta$ measured. Put both observer poles at $-8$, four times faster than the real part of the controller poles.
. **Samakan polinomnya.** ¦ **Match the polynomials.**
= A - LC = \begin{pmatrix}-l_1&1\\-l_2&0\end{pmatrix}, \qquad s^2 + l_1s + l_2 = (s+8)^2 \;\Rightarrow\; L = \begin{pmatrix}16\\64\end{pmatrix}
. **Artinya.** Misalkan taksiran kecepatan awalnya salah 1 rad/s. Galat sudutnya $e_1 = te^{-8t}$, yang memuncak di 0.125 s sebesar 0.046 rad, lalu hilang. Setelah setengah detik galat kecepatannya tinggal 9%, dan tidak ada sinyal yang pernah diturunkan. ¦ **What it means.** Suppose the initial velocity estimate is off by 1 rad/s. The error in angle is $e_1 = te^{-8t}$, which peaks at 0.125 s at 0.046 rad, then vanishes. After half a second the velocity error is down to 9%, and no signal was ever differentiated.
}
& ko-pengamat-grafik Kecepatan yang sebenarnya dan taksirannya, dengan sensor posisi yang berderau. Geser kutub pengamatnya: kamu harus memilih cepat atau halus. ¦ The true velocity and its estimate, with a noisy position sensor. Move the observer poles: you must choose fast or smooth.
# Prinsip pemisahan ¦ The separation principle
. Sekarang kita pakai taksirannya di pengendali, $u = -K\hat x$. Apakah galat taksiran mengacaukan kutub yang sudah kita pilih? ¦ Now we use the estimate in the controller, $u = -K\hat x$. Does the estimation error upset the poles that we have chosen?
{! Dengan $u = -K\hat x$ nilai eigen seluruh loop adalah nilai eigen $A - BK$ **ditambah** nilai eigen $A - LC$. Jadi $K$ dan $L$ boleh dirancang terpisah. ¦ With $u = -K\hat x$ the eigenvalues of the whole loop are those of $A - BK$ **together with** those of $A - LC$. So $K$ and $L$ may be designed separately.
. **Asumsi:** pengamatnya memakai model yang tepat. ¦ **Assumption:** the observer uses the exact model.
. **Bukti.** Pakai keadaan gabungan $(x, e)$. Karena $\hat x = x - e$, berlaku $\dot x = Ax - BK(x-e)$: ¦ **Proof.** Use the combined state $(x, e)$. Because $\hat x = x - e$, we have $\dot x = Ax - BK(x-e)$:
= \frac{d}{dt}\begin{pmatrix}x\\e\end{pmatrix} = \begin{pmatrix}A-BK & BK\\0 & A-LC\end{pmatrix}\begin{pmatrix}x\\e\end{pmatrix}
. Matriksnya segitiga blok, jadi determinannya $\det(sI-A+BK)\cdot\det(sI-A+LC)$. $\blacksquare$ ¦ The matrix is block triangular, so its determinant is $\det(sI-A+BK)\cdot\det(sI-A+LC)$. $\blacksquare$
. **Artinya.** Kita bisa merancang pengendali seolah-olah semua keadaan terukur, lalu merancang pengamatnya tanpa memikirkan pengendalinya. ¦ **What it means.** We can design the controller as if all states were measured, then design the observer without thinking about the controller.
. **Batas berlakunya:** yang terpisah adalah **kutubnya**, bukan ketangguhannya. Margin loop gabungan bisa jauh lebih kecil dari margin masing-masing. ¦ **Where it stops:** what separates is the **poles**, not the robustness. The margins of the combined loop can be far smaller than those of either part.
}
{= Gabungkan $K = (8, 4)$ dan $L = (16, 64)^T$ menjadi satu pengendali $C(s)$, dan bandingkan margin fasenya dengan umpan balik keadaan penuh. ¦ Combine $K = (8, 4)$ and $L = (16, 64)^T$ into one controller $C(s)$, and compare its phase margin with full state feedback.
. **Fungsi alihnya.** Dari $y$ ke $u$ berlaku $C(s) = K(sI - A + BK + LC)^{-1}L$. ¦ **The transfer function.** From $y$ to $u$ we have $C(s) = K(sI - A + BK + LC)^{-1}L$.
= C(s) = \frac{(8\cdot16 + 4\cdot64)\,s + 8\cdot64}{s^2 + (16+4)s + (64 + 8 + 4\cdot16)} = \frac{384s + 512}{s^2 + 20s + 136}
. **Bentuknya.** Itu sebuah [lead](#/signals/lessons/ko-kompensasi), dengan nol di $-1.33$ dan dua kutub di $-10 \pm 6j$. Teori modern menemukan sendiri resep yang lama. ¦ **Its form.** That is a [lead](#/signals/lessons/ko-kompensasi), with a zero at $-1.33$ and two poles at $-10 \pm 6j$. Modern theory rediscovers the old recipe.
. **Marginnya.** Dengan keadaan penuh penguatan loopnya $\frac{4s+8}{s^2}$, dan marginnya $65.5°$. Dengan pengamat $\omega_c = 2.99$ dan marginnya $40.8°$. ¦ **The margins.** With the full state the loop gain is $\frac{4s+8}{s^2}$, and the margin is $65.5°$. With the observer $\omega_c = 2.99$ and the margin is $40.8°$.
. **Artinya.** Kutub tertutupnya tepat yang diminta, tetapi marginnya turun $25°$. ¦ **What it means.** The closed-loop poles are exactly as requested, but the margin fell by $25°$.
}
# Ringkasan ¦ Summary
| Pengendali ¦ Controller | Pengamat ¦ Observer |
| Terkendali: $\mathcal C$ berpangkat $n$ ¦ Controllable: $\mathcal C$ has rank $n$ | Teramati: $\mathcal O$ berpangkat $n$ ¦ Observable: $\mathcal O$ has rank $n$ |
| Kutub dari $A - BK$ ¦ Poles from $A - BK$ | Kutub dari $A - LC$ ¦ Poles from $A - LC$ |
| $K$ besar: cepat, usaha besar ¦ Large $K$: fast, large effort | $L$ besar: cepat, derau besar ¦ Large $L$: fast, large noise |
| Optimal: LQR dengan $Q$, $r$ ¦ Optimal: LQR with $Q$, $r$ | Optimal: filter Kalman dengan $W$, $V$ ¦ Optimal: Kalman filter with $W$, $V$ |
# Tantangan ¦ Challenges
{ **Posisi dari kecepatan.** Untuk kereta $\ddot x = u$ yang diukur adalah **kecepatannya**. Bisakah posisinya ditaksir? Jawab dengan uji pangkat dan dengan akal sehat. ¦ **Position from velocity.** For a cart $\ddot x = u$ it is the **velocity** that is measured. Can its position be estimated? Answer with the rank test and with common sense.
. **Uji pangkat.** $C = (0, 1)$ dan $CA = (0, 0)$, jadi pangkatnya 1. Sistemnya tidak teramati. ¦ **The rank test.** $C = (0, 1)$ and $CA = (0, 0)$, so the rank is 1. The system is not observable.
. **Akal sehat.** Dua kereta yang bergerak sama tetapi berangkat dari tempat yang berbeda memberi pengukuran yang identik. Mode yang tersembunyi punya nilai eigen 0, jadi galatnya tidak pernah meluruh. ¦ **Common sense.** Two carts that move alike but start in different places give identical measurements. The hidden mode has eigenvalue 0, so its error never decays.
. **Artinya.** Itu sebabnya navigasi inersia hanyut dan membutuhkan GPS. ¦ **What it means.** That is why inertial navigation drifts and needs GPS.
}
{ **Pengamat terbaik.** Orde satu: $\dot x = ax + w$ dan $y = x + v$, dengan $w$ dan $v$ derau putih berintensitas $W$ dan $V$. Cari $L$ dengan ragam galat yang terkecil, dan bandingkan dengan LQR. ¦ **The best observer.** First order: $\dot x = ax + w$ and $y = x + v$, with $w$ and $v$ white noise of intensity $W$ and $V$. Find the $L$ with the smallest error variance, and compare it with LQR.
. **Langkah 1: persamaan galatnya.** $\dot e = (a-L)e + w - Lv$. Derau putih berintensitas $N$ yang lewat $\dot e = -\alpha e + n$ memberi ragam $\frac{N}{2\alpha}$, jadi ¦ **Step 1: the error equation.** $\dot e = (a-L)e + w - Lv$. White noise of intensity $N$ passing through $\dot e = -\alpha e + n$ gives a variance $\frac{N}{2\alpha}$, so
= \sigma^2(L) = \frac{W + L^2V}{2(L-a)}, \qquad \frac{d\sigma^2}{dL} = 0 \;\Rightarrow\; L^2 - 2aL - \frac WV = 0
. **Langkah 2: selesaikan.** ¦ **Step 2: solve.**
= L = a + \sqrt{a^2 + \tfrac WV}, \qquad \sigma^2_{min} = LV
. **Artinya.** Itu tepat rumus LQR dengan $q \to W$ dan $r \to V$. Ini [filter Kalman](#/signals/lessons/in-kalman) orde satu. Gangguan yang besar berarti kita lebih percaya sensor, dan derau sensor yang besar berarti kita lebih percaya model. ¦ **What it means.** That is exactly the LQR formula with $q \to W$ and $r \to V$. This is the first-order [Kalman filter](#/signals/lessons/in-kalman). A large disturbance means that we trust the sensor more, and large sensor noise means that we trust the model more.
}
{ **Tidak ada jaminan (Doyle, 1978).** $A = \begin{pmatrix}1&1\\0&1\end{pmatrix}$, $B = \begin{pmatrix}0\\1\end{pmatrix}$, $C = (1, 0)$, dengan $K = f(1,1)$ dan $L = d(1,1)^T$, yang optimal menurut LQR dan Kalman untuk bobot tertentu. Tunjukkan bahwa margin penguatannya bisa sekecil apa pun. ¦ **No guarantee (Doyle, 1978).** $A = \begin{pmatrix}1&1\\0&1\end{pmatrix}$, $B = \begin{pmatrix}0\\1\end{pmatrix}$, $C = (1, 0)$, with $K = f(1,1)$ and $L = d(1,1)^T$, which are optimal in the LQR and Kalman sense for certain weights. Show that the gain margin can be arbitrarily small.
. **Langkah 1: ubah penguatannya sedikit.** Misalkan penguatan aktuator yang sebenarnya $m$, bukan 1. Polinom karakteristik loop gabungan (orde 4) punya dua koefisien terakhir ¦ **Step 1: change the gain a little.** Let the true actuator gain be $m$ instead of 1. The characteristic polynomial of the combined loop (order 4) has as its last two coefficients
= c_3 = f + d - 4 + 2(m-1)fd, \qquad c_4 = 1 + (1-m)fd
. **Langkah 2: keduanya harus positif.** Yang kedua memberi $m < 1 + \frac{1}{fd}$. Yang pertama memberi $m > 1 - \frac{f+d-4}{2fd}$. Untuk $f = d = 100$ nilai $m$ harus di antara 0.990 dan 1.0001. ¦ **Step 2: both must be positive.** The second gives $m < 1 + \frac{1}{fd}$. The first gives $m > 1 - \frac{f+d-4}{2fd}$. For $f = d = 100$ the value of $m$ must lie between 0.990 and 1.0001.
. **Artinya.** Dua bagian yang masing-masing optimal digabung menjadi satu pengendali yang jatuh karena kesalahan 0.01%. Ringkasan makalahnya hanya tiga kata: "There are none." Karena itu setiap rancangan yang optimal tetap harus diperiksa dengan $M_s$. ¦ **What it means.** Two parts, each optimal, combine into one controller that falls over at an error of 0.01%. The abstract of the paper has only three words: "There are none." That is why every optimal design must still be checked with $M_s$.
}
? Di mana kutub pengamat biasanya ditaruh? ¦ Where are observer poles usually placed?
+ 2 sampai 6 kali lebih cepat dari kutub pengendali ¦ 2 to 6 times faster than the controller poles
- Lebih lambat dari kutub pengendali ¦ Slower than the controller poles
- Secepat yang bisa dihitung komputer ¦ As fast as the computer can manage
- Di tempat yang sama dengan kutub sistemnya ¦ At the same place as the poles of the plant
^ Lebih cepat lagi hanya meneruskan derau. ¦ Going faster still only passes noise through.
? Taksiran awal $\hat x(0)$ salah sama sekali. Apa pengaruhnya pada kestabilan loop? ¦ The initial estimate $\hat x(0)$ is completely wrong. What is the effect on the stability of the loop?
+ Tidak ada, karena galatnya meluruh ¦ None, because the error decays
- Loopnya menjadi tidak stabil ¦ The loop becomes unstable
- Kutubnya berpindah ¦ The poles move
- Galatnya menetap selamanya ¦ The error stays forever
^ $\dot e = (A-LC)e$ berlaku untuk $e(0)$ berapa pun, selama sistemnya linear. ¦ $\dot e = (A-LC)e$ holds for any $e(0)$, as long as the system is linear.
? $\ddot x = u$ dengan $x$ terukur. $L$ mana yang memberi kutub pengamat kembar di $-10$? ¦ $\ddot x = u$ with $x$ measured. Which $L$ gives a double observer pole at $-10$?
+ $(20, 100)^T$
- $(10, 100)^T$
- $(100, 20)^T$
- $(20, 10)^T$
^ $s^2 + l_1s + l_2 = (s+10)^2$.
? Sebuah sistem punya 3 keadaan dan pengamat penuh. Berapa orde loop tertutupnya? ¦ A plant has 3 states and a full observer. What is the order of the closed loop?
+ 6
- 3
- 4
- 9
^ $x$ dan $\hat x$ masing-masing punya tiga komponen. ¦ $x$ and $\hat x$ have three components each.
? Sensornya ternyata lebih berderau dari yang dikira. Bagaimana $L$ yang optimal berubah? ¦ The sensor turns out to be noisier than thought. How does the optimal $L$ change?
+ Ia mengecil ¦ It becomes smaller
- Ia membesar ¦ It becomes larger
- Ia tetap ¦ It stays the same
- Ia menjadi nol ¦ It becomes zero
^ Kita lebih percaya model. $L = 0$ hanya boleh kalau sistemnya stabil dan tidak terganggu. ¦ We trust the model more. $L = 0$ is allowed only if the plant is stable and undisturbed.
? Menurut dualitas, $(A, C)$ teramati jika dan hanya jika apa? ¦ According to duality, $(A, C)$ is observable if and only if what holds?
+ $(A^T, C^T)$ terkendali ¦ $(A^T, C^T)$ is controllable
- $(A, B)$ terkendali ¦ $(A, B)$ is controllable
- $A$ simetris ¦ $A$ is symmetric
- $C$ punya invers ¦ $C$ is invertible
^ $B$ tidak ikut menentukan apakah sesuatu bisa diamati. ¦ $B$ plays no part in whether something can be observed.
`),
];
