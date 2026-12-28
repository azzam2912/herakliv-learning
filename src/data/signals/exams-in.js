// Exam problems on signals, systems and inference; format in ../circuits/exam.js, second calculations in tests/infer.js.
import { exam, part, r } from '../circuits/exam.js';

const { PI, atan, cos, exp, log, log10, log2, sin, sqrt } = Math;
const dB = (x) => 10 * log10(x);

const MEAN24 = (4 / 24) * Array.from({ length: 47 }, (_, i) => i - 23).reduce((s, m) => s + (1 - Math.abs(m) / 24) * 0.95 ** Math.abs(m), 0);
const SHAPED = (1 / PI) * ((2 * PI) / 32 - 2 * sin(PI / 32)) * 32;
const PRIOR = (0.94 + sqrt(0.94 ** 2 + 2)) / 2;
const K2 = -0.11 / 0.19; const E2 = 0.19 * (1 - K2 * K2); const A1 = 0.9 - K2 * 0.9; const K3 = (0.5 - A1 * 0.7 - K2 * 0.9) / E2; const E3 = E2 * (1 - K3 * K3);
const LINE = log(2048 / 0.001);
const BLUR = Array.from({ length: 31 }, (_, i) => i - 15).reduce((s, m) => s + (1 - Math.abs(m) / 16) * 0.9 ** Math.abs(m) * (-1) ** m, 0);
const T2 = (() => { let t = 4; for (let i = 0; i < 50; i++) t = log((1 + t) / 0.05); return t; })();
const FLICKER = log(1e-8) / log(0.8) - 1;

export const INFER_GUESS_EXAMS = [
  exam('in-x-gema', 'in-korelasi', 40, ['Pulsa dan gemanya', 'A pulse and its echo'],
    [r`**Autokorelasi** sebuah sinyal real $x[n]$ adalah $r_x[m]=\sum_nx[n]\,x[n+m]$. Bilangan ini mengukur seberapa mirip sinyal itu dengan salinannya yang digeser $m$ langkah. Untuk $m=0$ nilainya sama dengan energi sinyal.

Sebuah radar memancarkan pulsa $p = [1, 1, 1, -1, 1]$, mulai di $n=0$. Pulsa itu kembali bersama sebuah gema yang tiga langkah lebih lambat dan setengah kali lebih kecil:

$$y[n] = p[n] + 0.5\,p[n-3]$$

Tiga pertanyaan pertama tentang pulsa ini. Dua pertanyaan berikutnya memakai sinyal lain, $x = [6, 5, 1]$, dan menanyakan apakah sebuah sinyal bisa dikenali dari autokorelasinya saja. Setiap sinyal sepanjang 3 kita tulis sebagai polinom, misalnya $6z^2+5z+1$. Autokorelasinya tidak berubah kalau sebuah nol polinom itu dibalik, dari $z_0$ menjadi $\frac1{z_0}$, asalkan penguatannya disesuaikan.

Pertanyaan terakhir memakai sinyal $x[n]=0.6^n$ untuk $n\ge0$. Spektrumnya $X(\omega)=\frac1{1-0.6e^{-j\omega}}$, dan menurut Parseval energinya $\frac1{2\pi}\int_{-\pi}^{\pi}|X(\omega)|^2d\omega$.`, r`The **autocorrelation** of a real signal $x[n]$ is $r_x[m]=\sum_nx[n]\,x[n+m]$. This number measures how much the signal resembles its own copy shifted by $m$ steps. For $m=0$ it equals the energy of the signal.

A radar sends the pulse $p = [1, 1, 1, -1, 1]$, starting at $n=0$. The pulse returns together with an echo that is three steps later and half as large:

$$y[n] = p[n] + 0.5\,p[n-3]$$

The first three questions are about this pulse. The next two use another signal, $x = [6, 5, 1]$, and ask whether a signal can be recognised from its autocorrelation alone. We write every signal of length 3 as a polynomial, for example $6z^2+5z+1$. Its autocorrelation does not change if a zero of that polynomial is flipped, from $z_0$ to $\frac1{z_0}$, provided the gain is adjusted.

The last question uses the signal $x[n]=0.6^n$ for $n\ge0$. Its spectrum is $X(\omega)=\frac1{1-0.6e^{-j\omega}}$, and by Parseval its energy is $\frac1{2\pi}\int_{-\pi}^{\pi}|X(\omega)|^2d\omega$.`], {},
    [r`Dengan gema sebesar $\alpha$ berlaku $r_y[m] = (1+\alpha^2)\,r_p[m] + \alpha\left(r_p[m-3] + r_p[m+3]\right)$. Untuk sinyal-sinyal dengan autokorelasi yang sama, balik nol-nol polinomnya satu per satu.`, r`With an echo of size $\alpha$ we have $r_y[m] = (1+\alpha^2)\,r_p[m] + \alpha\left(r_p[m-3] + r_p[m+3]\right)$. For signals with the same autocorrelation, flip the zeros of the polynomial one at a time.`],
    part([r`Berapa $r_p[2]$, autokorelasi pulsa pada geseran 2?`, r`What is $r_p[2]$, the autocorrelation of the pulse at a shift of 2?`], '', 1, [r`$p_0p_2+p_1p_3+p_2p_4=1\cdot1 + 1\cdot(-1) + 1\cdot1=1$.

Pulsa ini sebuah **kode Barker**: di luar puncaknya semua $|r_p[m]|\le1$, sedangkan puncaknya 5.`, r`$p_0p_2+p_1p_3+p_2p_4=1\cdot1 + 1\cdot(-1) + 1\cdot1=1$.

This pulse is a **Barker code**: away from the peak every $|r_p[m]|\le1$, while the peak is 5.`], 0),
    part([r`Berapa energi sinyal yang diterima, $r_y[0]$?`, r`What is the energy of the received signal, $r_y[0]$?`], '', 6.25, [r`$r_y[0]=1.25\,r_p[0] + 2\cdot0.5\cdot r_p[3]$. Di sini $r_p[0]=5$ dan $r_p[3] =p_0p_3+p_1p_4= -1+1 = 0$, jadi 6.25.`, r`$r_y[0]=1.25\,r_p[0] + 2\cdot0.5\cdot r_p[3]$. Here $r_p[0]=5$ and $r_p[3] =p_0p_3+p_1p_4= -1+1 = 0$, so 6.25.`]),
    part([r`Berapa $r_y[3]$?`, r`What is $r_y[3]$?`], '', 2.5, [r`$1.25\,r_p[3] + 0.5\left(r_p[0] + r_p[6]\right) = 0+0.5\cdot5=2.5$. Gemanya terbaca sebagai puncak kedua di $m=3$, dan tinggi puncak itu memberi tahu besar gemanya.`, r`$1.25\,r_p[3] + 0.5\left(r_p[0] + r_p[6]\right) = 0+0.5\cdot5=2.5$. The echo shows up as a second peak at $m=3$, and the height of that peak tells the size of the echo.`]),
    part([r`Sekarang $x = [6, 5, 1]$. Berapa banyak sinyal real sepanjang 3 yang autokorelasinya sama dengan $x$, termasuk $x$ sendiri? Sinyal yang hanya berbeda tanda dihitung satu, dan urutan yang terbalik dihitung berbeda.`, r`Now $x = [6, 5, 1]$. How many real signals of length 3 have the same autocorrelation as $x$, including $x$ itself? Signals that differ only in sign count as one, and a reversed order counts as different.`], '', 4, [r`$6z^2+5z+1 = (2z+1)(3z+1)$. Ada dua nol real yang berbeda, $-\frac12$ dan $-\frac13$, dan masing-masing boleh dibalik atau tidak: $2\cdot2=4$ sinyal.`, r`$6z^2+5z+1 = (2z+1)(3z+1)$. There are two different real zeros, $-\frac12$ and $-\frac13$, and each may be flipped or not: $2\cdot2=4$ signals.`], 0),
    part([r`Dua dari sinyal itu bukan $x$, dan bukan pula $x$ yang dibalik urutannya. Berapa koefisien tengahnya, yang diambil positif?`, r`Two of those signals are neither $x$ nor $x$ in reversed order. What is their middle coefficient, taken as positive?`], '', 7, [r`Balik hanya satu nol: $(z+2)(3z+1) = 3z^2+7z+2$. Koefisien tengahnya 7.

Periksa energinya: $3^2+7^2+2^2 = 62$, sama dengan $6^2+5^2+1^2$ ✓.`, r`Flip only one zero: $(z+2)(3z+1) = 3z^2+7z+2$. The middle coefficient is 7.

Check the energy: $3^2+7^2+2^2 = 62$, the same as $6^2+5^2+1^2$ ✓.`], 0),
    part([r`Untuk $x[n] = 0.6^n$ dengan $n\ge0$, berapa persen energinya terletak di frekuensi $|\omega| < \frac\pi2$?`, r`For $x[n] = 0.6^n$ with $n\ge0$, what percentage of the energy lies at the frequencies $|\omega| < \frac\pi2$?`], '%', (200 / PI) * atan(4), [r`$|X|^2=\frac1{1+a^2-2a\cos\omega}$ dengan $a=0.6$, dan energi totalnya $\frac1{1-a^2}$. Dengan substitusi $t=\tan\frac\omega2$ bagian di bawah $\omega_0$ menjadi

$$\frac2\pi\arctan\left(\frac{1+a}{1-a}\tan\frac{\omega_0}2\right)$$

Untuk $\omega_0=\frac\pi2$ hasilnya $\frac2\pi\arctan4=84.4\%$.`, r`$|X|^2=\frac1{1+a^2-2a\cos\omega}$ with $a=0.6$, and the total energy is $\frac1{1-a^2}$. With the substitution $t=\tan\frac\omega2$ the share below $\omega_0$ becomes

$$\frac2\pi\arctan\left(\frac{1+a}{1-a}\tan\frac{\omega_0}2\right)$$

For $\omega_0=\frac\pi2$ the result is $\frac2\pi\arctan4=84.4\%$.`])),

  exam('in-x-bom', 'in-mode', 45, ['Tenang di luar', 'Calm on the outside'],
    [r`Sebuah sistem punya dua keadaan, $\mathbf x=(x_1,x_2)$. Masukannya $u$ dan keluarannya $y$:

$$\mathbf x[n+1] = \begin{bmatrix}1&0.3\\0.3&1\end{bmatrix}\mathbf x[n] + \mathbf b\,u[n],\qquad y[n] = x_1[n]$$

Matriksnya disebut $A$. Di pertanyaan 1 sampai 3 $\mathbf b = \begin{bmatrix}1\\-1\end{bmatrix}$, dan di pertanyaan 4 dan 5 $\mathbf b = \begin{bmatrix}1\\0\end{bmatrix}$.

Setiap vektor eigen dari $A$ adalah sebuah **mode**: kalau keadaannya mulai di arah itu, ia hanya dikalikan dengan nilai eigennya setiap langkah. Sistemnya stabil kalau semua nilai eigen punya besar di bawah 1.

Fungsi alih $H(z)=\mathbf c^T(zI-A)^{-1}\mathbf b$, dengan $\mathbf c=(1,0)$, menggambarkan hubungan $u$ dan $y$ kalau sistemnya mulai dari diam. Fungsi ini tidak selalu menunjukkan semua mode.`, r`A system has two states, $\mathbf x=(x_1,x_2)$. Its input is $u$ and its output $y$:

$$\mathbf x[n+1] = \begin{bmatrix}1&0.3\\0.3&1\end{bmatrix}\mathbf x[n] + \mathbf b\,u[n],\qquad y[n] = x_1[n]$$

The matrix is called $A$. In questions 1 to 3 $\mathbf b = \begin{bmatrix}1\\-1\end{bmatrix}$, and in questions 4 and 5 $\mathbf b = \begin{bmatrix}1\\0\end{bmatrix}$.

Every eigenvector of $A$ is a **mode**: if the state starts in that direction, it is simply multiplied by its eigenvalue at every step. The system is stable if all eigenvalues have a size below 1.

The transfer function $H(z)=\mathbf c^T(zI-A)^{-1}\mathbf b$, with $\mathbf c=(1,0)$, describes the relation between $u$ and $y$ if the system starts at rest. It does not always show all of the modes.`], {},
    [r`Kedua vektor eigen $A$ adalah jumlah dan selisih kedua keadaan, $[1,1]$ dan $[1,-1]$. Tulis $\mathbf b$ dalam basis itu.`, r`The two eigenvectors of $A$ are the sum and the difference of the states, $[1,1]$ and $[1,-1]$. Write $\mathbf b$ in that basis.`],
    part([r`Berapa nilai eigen terbesar $A$?`, r`What is the largest eigenvalue of $A$?`], '', 1.3, [r`$A[1,1]^T=1.3\,[1,1]^T$ dan $A[1,-1]^T=0.7\,[1,-1]^T$. Yang terbesar 1.3, jadi sistem ini tidak stabil.`, r`$A[1,1]^T=1.3\,[1,1]^T$ and $A[1,-1]^T=0.7\,[1,-1]^T$. The largest is 1.3, so this system is unstable.`], 0.004),
    part([r`Berapa $H(1)$, penguatan DC dari $u$ ke $y$?`, r`What is $H(1)$, the DC gain from $u$ to $y$?`], '', 1 / 0.3, [r`$\mathbf b=[1,-1]$ tepat vektor eigen untuk 0.7. Masukan jadi hanya menggerakkan mode itu, dan $H(z) = \frac1{z-0.7}$.

$H(1)=\frac1{0.3}=3.33$. Mode 1.3 sama sekali tidak kelihatan di fungsi alihnya.`, r`$\mathbf b=[1,-1]$ is exactly the eigenvector for 0.7. So the input moves only that mode, and $H(z) = \frac1{z-0.7}$.

$H(1)=\frac1{0.3}=3.33$. The mode 1.3 does not show in the transfer function at all.`]),
    part([r`Gangguan yang kecil membuat keadaan awalnya $\mathbf x[0] = [0.001, 0.001]$, dan $u=0$. Berapa $n$ terkecil dengan $y[n] > 1$?`, r`A small disturbance makes the initial state $\mathbf x[0] = [0.001, 0.001]$, and $u=0$. What is the smallest $n$ with $y[n] > 1$?`], '', 27, [r`Keadaan ini tepat di arah mode 1.3, jadi $y[n]=0.001\cdot1.3^n$. Syaratnya $n > \frac{\ln1000}{\ln1.3} = 26.3$, jadi $n=27$.

Sistem yang kelihatan stabil dari luar ini meledak dari dalam.`, r`This state lies exactly along the mode 1.3, so $y[n]=0.001\cdot1.3^n$. The condition is $n > \frac{\ln1000}{\ln1.3} = 26.3$, so $n=27$.

A system that looks stable from the outside blows up from the inside.`], 0),
    part([r`Sekarang $\mathbf b = \begin{bmatrix}1\\0\end{bmatrix}$, dan dipasang umpan balik dari keluarannya, $u = -g\,y$ dengan $g = 0.5$. Berapa nilai eigen terbesar loop tertutupnya?`, r`Now $\mathbf b = \begin{bmatrix}1\\0\end{bmatrix}$, and feedback from the output is added, $u = -g\,y$ with $g = 0.5$. What is the largest eigenvalue of the closed loop?`], '', (1.5 + sqrt(0.61)) / 2, [r`Matriksnya menjadi $\begin{bmatrix}1-g&0.3\\0.3&1\end{bmatrix}$, dengan persamaan $\lambda^2 - (2-g)\lambda + (1-g) - 0.09=0$. Untuk $g=0.5$ akar terbesarnya $\frac{1.5+\sqrt{0.61}}2=1.14$.

Di $\lambda=1$ ruas kirinya selalu $-0.09$, berapa pun $g$-nya. Jadi selalu ada akar di atas 1. Umpan balik dari satu keadaan saja tidak cukup di sini.`, r`The matrix becomes $\begin{bmatrix}1-g&0.3\\0.3&1\end{bmatrix}$, with the equation $\lambda^2 - (2-g)\lambda + (1-g) - 0.09=0$. For $g=0.5$ the largest root is $\frac{1.5+\sqrt{0.61}}2=1.14$.

At $\lambda=1$ the left side always equals $-0.09$, whatever $g$ is. So there is always a root above 1. Feedback from one state alone is not enough here.`]),
    part([r`Kedua keadaan diukur, dan $u = -g_1x_1 - g_2x_2$. Berapa $g_2$ yang membawa keadaan awal apa pun ke nol dalam dua langkah?`, r`Both states are measured, and $u = -g_1x_1 - g_2x_2$. Which $g_2$ brings any initial state to zero in two steps?`], '', 0.3 + 1 / 0.3, [r`Itu terjadi kalau kedua nilai eigennya nol, sebab matriks $2\times2$ seperti itu punya kuadrat nol. Matriksnya $\begin{bmatrix}1-g_1&0.3-g_2\\0.3&1\end{bmatrix}$.

Jumlah nilai eigen nol: $g_1 = 2$. Hasil kalinya nol: $-1 - 0.3(0.3-g_2) = 0$, jadi $g_2=0.3+\frac1{0.3}=3.63$.`, r`That happens if both eigenvalues are zero, because such a $2\times2$ matrix has a square of zero. The matrix is $\begin{bmatrix}1-g_1&0.3-g_2\\0.3&1\end{bmatrix}$.

Sum of the eigenvalues zero: $g_1 = 2$. Product zero: $-1 - 0.3(0.3-g_2) = 0$, so $g_2=0.3+\frac1{0.3}=3.63$.`]),
    part([r`Sistem yang lain: sebuah osilator 50 Hz tanpa redaman. Hanya posisinya yang diukur, sekali setiap $T$ detik. Berapa $T$ terkecil yang membuat keadaannya (posisi dan kecepatan) tidak bisa disimpulkan dari ukuran-ukuran itu?`, r`Another system: an undamped 50 Hz oscillator. Only its position is measured, once every $T$ seconds. What is the smallest $T$ for which its state (position and velocity) cannot be deduced from those measurements?`], 's', 0.01, [r`Kalau $\omega_0T = \pi$, setiap ukuran berikutnya hanya minus ukuran sebelumnya. Kecepatannya tidak pernah mempengaruhi apa yang terlihat. Untuk 50 Hz itu terjadi di setengah periode: $T=0.01$ s.`, r`If $\omega_0T = \pi$, every measurement is just minus the one before. The velocity never affects what is seen. For 50 Hz that happens at half a period: $T=0.01$ s.`])),

  exam('in-x-potong', 'in-mmse', 40, ['Tongkat yang dipotong', 'A cut stick'],
    [r`Panjang sebuah tongkat adalah $Y$ meter, dan $Y$ acak dengan sebaran seragam di $[0,1]$. Tongkat itu dipotong di sebuah titik yang dipilih seragam di sepanjang tongkatnya. Kamu hanya melihat potongan yang sebelah kiri, sepanjang $X$ meter. Jadi, kalau $Y$ diketahui, $X$ seragam di $[0,Y]$.

Dari $X$ kamu harus menebak $Y$. Tebakannya $\hat Y$ dinilai dengan **galat kuadrat rata-rata** (MSE), $E\left[(Y-\hat Y)^2\right]$, kecuali di pertanyaan terakhir. Tebakan yang terbaik di antara semua fungsi dari $X$ adalah rata-rata bersyarat $E[Y|X]$. Tebakan yang terbaik di antara garis lurus $aX+b$ memakai $a=\frac{\text{cov}(X,Y)}{\text{var}(X)}$, dan MSE-nya $\text{var}(Y)-\frac{\text{cov}(X,Y)^2}{\text{var}(X)}$.`, r`The length of a stick is $Y$ metres, and $Y$ is random with a uniform distribution on $[0,1]$. The stick is cut at a point chosen uniformly along its length. You see only the left piece, of length $X$ metres. So, given $Y$, $X$ is uniform on $[0,Y]$.

From $X$ you must guess $Y$. The guess $\hat Y$ is judged by the **mean squared error** (MSE), $E\left[(Y-\hat Y)^2\right]$, except in the last question. The best guess among all functions of $X$ is the conditional mean $E[Y|X]$. The best guess among the straight lines $aX+b$ uses $a=\frac{\text{cov}(X,Y)}{\text{var}(X)}$, and its MSE is $\text{var}(Y)-\frac{\text{cov}(X,Y)^2}{\text{var}(X)}$.`], {},
    [r`Kerapatan gabungannya $f(x,y) = \frac1y$ untuk $0<x<y<1$. Untuk pertanyaan keempat pakai $\int_0^1\frac{x^a-x^b}{\ln x}dx = \ln\frac{a+1}{b+1}$.`, r`The joint density is $f(x,y) = \frac1y$ for $0<x<y<1$. For the fourth question use $\int_0^1\frac{x^a-x^b}{\ln x}dx = \ln\frac{a+1}{b+1}$.`],
    part([r`Potongannya 0.2 m. Berapa $E[Y|X=0.2]$?`, r`The piece is 0.2 m long. What is $E[Y|X=0.2]$?`], '', 0.8 / log(5), [r`Untuk $X=x$ kerapatan $Y$ sebanding dengan $\frac1y$ di $[x,1]$. Jadi $E[Y|x]=\frac{\int_x^1y\cdot\frac1y\,dy}{\int_x^1\frac{dy}y} = \frac{1-x}{-\ln x}$.

Untuk $x=0.2$: $\frac{0.8}{\ln5}=0.497$ m.`, r`Given $X=x$ the density of $Y$ is proportional to $\frac1y$ on $[x,1]$. So $E[Y|x]=\frac{\int_x^1y\cdot\frac1y\,dy}{\int_x^1\frac{dy}y} = \frac{1-x}{-\ln x}$.

For $x=0.2$: $\frac{0.8}{\ln5}=0.497$ m.`]),
    part([r`Berapa kemiringan $a$ dari tebakan linear terbaik $aX+b$?`, r`What is the slope $a$ of the best linear guess $aX+b$?`], '', 6 / 7, [r`$E[X]=\frac12E[Y]=\frac14$, $E[XY]=\frac12E[Y^2]=\frac16$ dan $E[X^2]=\frac13E[Y^2]=\frac19$.

$\text{cov} = \frac16 - \frac14\cdot\frac12 = \frac1{24}$ dan $\text{var}(X) = \frac19 - \frac1{16} = \frac7{144}$, jadi $a=\frac{144}{7\cdot24}=\frac67$.`, r`$E[X]=\frac12E[Y]=\frac14$, $E[XY]=\frac12E[Y^2]=\frac16$ and $E[X^2]=\frac13E[Y^2]=\frac19$.

$\text{cov} = \frac16 - \frac14\cdot\frac12 = \frac1{24}$ and $\text{var}(X) = \frac19 - \frac1{16} = \frac7{144}$, so $a=\frac{144}{7\cdot24}=\frac67$.`]),
    part([r`Berapa MSE tebakan linear itu, dalam m²?`, r`What is the MSE of that linear guess, in m²?`], '', 1 / 21, [r`$\frac1{12} - \frac{(1/24)^2}{7/144} = \frac1{12} - \frac1{28}=\frac1{21}=0.0476$.`, r`$\frac1{12} - \frac{(1/24)^2}{7/144} = \frac1{12} - \frac1{28}=\frac1{21}=0.0476$.`], 0.005),
    part([r`Berapa MSE tebakan yang terbaik, kalau semua fungsi dari $X$ diperbolehkan, dalam m²?`, r`What is the MSE of the best guess if every function of $X$ is allowed, in m²?`], '', 1 / 3 - log(4 / 3), [r`MSE-nya $E[Y^2] - E\left[E[Y|X]^2\right]$. Kerapatan $X$ sendiri $-\ln x$, jadi suku kedua adalah $\int_0^1\frac{(1-x)^2}{(\ln x)^2}(-\ln x)\,dx=\int_0^1\frac{(1-x)^2}{-\ln x}dx = \ln\frac43$.

Hasilnya $\frac13-\ln\frac43=0.0457$, hanya 4% lebih baik dari garis lurus.`, r`The MSE is $E[Y^2] - E\left[E[Y|X]^2\right]$. The density of $X$ itself is $-\ln x$, so the second term is $\int_0^1\frac{(1-x)^2}{(\ln x)^2}(-\ln x)\,dx=\int_0^1\frac{(1-x)^2}{-\ln x}dx = \ln\frac43$.

The result is $\frac13-\ln\frac43=0.0457$, only 4% better than the straight line.`], 0.005),
    part([r`Sekarang yang dinilai adalah rata-rata galat mutlak, $E|Y-\hat Y|$, bukan kuadratnya. Potongannya lagi 0.2 m. Berapa tebakan yang terbaik, dalam meter?`, r`Now the mean absolute error $E|Y-\hat Y|$ is judged, not the square. The piece is again 0.2 m long. What is the best guess, in metres?`], '', sqrt(0.2), [r`Tebakan yang terbaik sekarang adalah **median** bersyarat $m$, titik yang membagi peluang menjadi dua bagian yang sama. $\int_x^m\frac{dy}y = \frac12\int_x^1\frac{dy}y$ memberi $\ln\frac mx=\frac12\ln\frac1x$, jadi $m = \sqrt x=0.447$ m.`, r`The best guess is now the conditional **median** $m$, the point that splits the probability into two equal halves. $\int_x^m\frac{dy}y = \frac12\int_x^1\frac{dy}y$ gives $\ln\frac mx=\frac12\ln\frac1x$, so $m = \sqrt x=0.447$ m.`])),

  exam('in-x-sensor', 'in-normal', 45, ['Tiga sensor, satu rusak', 'Three sensors, one broken'],
    [r`Sebuah besaran $Y$ acak, dengan rata-rata nol dan variansi 4. Tiga sensor mengukurnya, dan masing-masing menambahkan derau sendiri:

$$X_i = Y + W_i,\qquad i=1,2,3$$

Derau $W_1$, $W_2$ dan $W_3$ punya rata-rata nol dan variansi 1, 2 dan 4. Kecuali disebut lain semuanya saling bebas, dan juga bebas dari $Y$.

Tebakannya linear, $\hat Y=\sum b_iX_i$, dengan bobot $b_i$ yang membuat galat kuadrat rata-rata (MSE) sekecil mungkin. **Presisi** adalah satu dibagi variansi. Untuk derau yang saling bebas berlaku aturan yang mudah: presisi semua sumber informasi, termasuk pengetahuan awal tentang $Y$, saling menjumlah menjadi $\frac1{\text{MSE}}$, dan bobotnya $b_i=\frac{\text{MSE}}{\sigma_i^2}$.`, r`A quantity $Y$ is random, with mean zero and variance 4. Three sensors measure it, and each adds its own noise:

$$X_i = Y + W_i,\qquad i=1,2,3$$

The noises $W_1$, $W_2$ and $W_3$ have mean zero and variances 1, 2 and 4. Unless stated otherwise they are all independent, and also independent of $Y$.

The guess is linear, $\hat Y=\sum b_iX_i$, with weights $b_i$ that make the mean squared error (MSE) as small as possible. The **precision** is one over the variance. For independent noises there is an easy rule: the precisions of all sources of information, including the prior knowledge about $Y$, add up to $\frac1{\text{MSE}}$, and the weights are $b_i=\frac{\text{MSE}}{\sigma_i^2}$.`], {},
    [r`Kalau derau-deraunya berkorelasi dengan matriks kovariansi $C$, ganti jumlah presisi sensornya dengan $\mathbf1^TC^{-1}\mathbf1$, dengan $\mathbf1$ vektor yang semua isinya 1.`, r`If the noises are correlated with covariance matrix $C$, replace the sum of the sensor precisions by $\mathbf1^TC^{-1}\mathbf1$, with $\mathbf1$ the vector of all ones.`],
    part([r`Berapa MSE tebakan linear terbaik dari ketiga sensor?`, r`What is the MSE of the best linear guess from all three sensors?`], '', 0.5, [r`$\frac1{\text{MSE}} = \frac14+1+\frac12+\frac14 = 2$, jadi MSE $=0.5$. Suku yang pertama berasal dari variansi awal $Y$.`, r`$\frac1{\text{MSE}} = \frac14+1+\frac12+\frac14 = 2$, so MSE $=0.5$. The first term comes from the prior variance of $Y$.`]),
    part([r`Berapa bobot untuk sensor ketiga?`, r`What is the weight of the third sensor?`], '', 0.125, [r`$b_3=\frac{\text{MSE}}{\sigma_3^2}=\frac{0.5}4=0.125$. Jumlah semua bobotnya 0.875, bukan 1. Sisanya jatuh ke rata-rata awal, yang nilainya nol.`, r`$b_3=\frac{\text{MSE}}{\sigma_3^2}=\frac{0.5}4=0.125$. All the weights add up to 0.875, not 1. The rest goes to the prior mean, which is zero.`]),
    part([r`Sensor pertama rusak. Berapa MSE dari dua sensor yang tersisa?`, r`The first sensor breaks. What is the MSE from the two remaining sensors?`], '', 1, [r`$\frac1{\text{MSE}}=\frac14+\frac12+\frac14 = 1$, jadi MSE $=1$. Sensor yang terbaik menyumbang separuh dari semua presisi.`, r`$\frac1{\text{MSE}}=\frac14+\frac12+\frac14 = 1$, so MSE $=1$. The best sensor contributed half of all the precision.`]),
    part([r`Hanya sensor 1 dan 2 yang dipakai, tetapi derau keduanya sekarang berkorelasi, dengan koefisien $\rho = 0.5$. Berapa MSE-nya?`, r`Only sensors 1 and 2 are used, but their noises are now correlated, with coefficient $\rho = 0.5$. What is the MSE?`], '', 1 / (0.25 + (3 - sqrt(2)) / 1.5), [r`Kovariansi deraunya $\rho\sigma_1\sigma_2=0.5\sqrt2=0.707$, jadi

$$\mathbf1^TC^{-1}\mathbf1 = \frac{\sigma_1^2+\sigma_2^2-2\rho\sigma_1\sigma_2}{\sigma_1^2\sigma_2^2(1-\rho^2)}=\frac{1+2-1.414}{1.5} = 1.057$$

MSE $=\frac1{0.25+1.057}=0.765$. Tanpa korelasi nilainya 0.571.`, r`The covariance of the noises is $\rho\sigma_1\sigma_2=0.5\sqrt2=0.707$, so

$$\mathbf1^TC^{-1}\mathbf1 = \frac{\sigma_1^2+\sigma_2^2-2\rho\sigma_1\sigma_2}{\sigma_1^2\sigma_2^2(1-\rho^2)}=\frac{1+2-1.414}{1.5} = 1.057$$

MSE $=\frac1{0.25+1.057}=0.765$. Without correlation it is 0.571.`]),
    part([r`Untuk korelasi $\rho$ berapa sensor kedua sama sekali tidak berguna di samping sensor pertama?`, r`For which correlation $\rho$ is the second sensor of no use at all beside the first?`], '', sqrt(0.5), [r`Bobot sensor kedua sebanding dengan $\sigma_1^2-\rho\sigma_1\sigma_2$. Itu nol kalau $\rho = \frac{\sigma_1}{\sigma_2}=\frac1{\sqrt2}=0.707$.

Di atas nilai itu sensor kedua berguna lagi, dengan bobot yang negatif: ia dipakai untuk memperkirakan derau sensor pertama dan menguranginya.`, r`The weight of the second sensor is proportional to $\sigma_1^2-\rho\sigma_1\sigma_2$. That is zero if $\rho = \frac{\sigma_1}{\sigma_2}=\frac1{\sqrt2}=0.707$.

Above that value the second sensor helps again, with a negative weight: it is used to estimate the noise of the first and subtract it.`]),
    part([r`Semua derau saling bebas lagi. Sensor 1 membaca 3, dan sesudah itu sensor 3 membaca 5. Sensor 2 tidak dipakai. Berapa tebakannya setelah kedua bacaan itu?`, r`All noises are independent again. Sensor 1 reads 3, and after that sensor 3 reads 5. Sensor 2 is not used. What is the guess after both readings?`], '', 17 / 6, [r`Setelah bacaan pertama presisinya $\frac14+1=1.25$, jadi variansinya 0.8 dan tebakannya $\hat Y = 0.8\cdot3=2.4$.

Bacaan kedua berbeda $5-2.4 = 2.6$ dari yang diharapkan; ini disebut **inovasi**. Bobotnya $\frac{0.8}{0.8+4}=\frac16$, jadi tebakannya menjadi $2.4+0.433=2.83$.`, r`After the first reading the precision is $\frac14+1=1.25$, so the variance is 0.8 and the guess $\hat Y = 0.8\cdot3=2.4$.

The second reading differs by $5-2.4 = 2.6$ from what was expected; this is called the **innovation**. Its weight is $\frac{0.8}{0.8+4}=\frac16$, so the guess becomes $2.4+0.433=2.83$.`])),
];

export const INFER_NOISE_EXAMS = [
  exam('in-x-suhu', 'in-wss', 40, ['Suhu ruang server', 'The server room'],
    [r`Suhu di sebuah ruang server dicatat setiap jam. Catatan itu diperlakukan sebagai proses acak yang **stasioner dalam arti luas** (WSS): rata-ratanya tetap, dan kovariansi antara dua saat hanya bergantung pada jaraknya. Rata-ratanya 20 °C, dan untuk jarak $m$ jam kovariansinya

$$C[m] = 4\cdot0.95^{|m|}\ \text{(°C)}^2$$

Variansi satu pengukuran jadi $C[0]=4$, dan korelasi antara dua jam yang berurutan $\rho=0.95$.

Rata-rata dari $N$ pengukuran yang berurutan disebut $\hat\mu$. Karena pengukuran-pengukuran itu saling berhubungan, variansinya bukan $\frac{C[0]}N$, melainkan

$$\text{var}(\hat\mu) = \frac1N\sum_{|m|<N}\left(1-\frac{|m|}N\right)C[m]$$

Dua pertanyaan terakhir memakai proses yang lain. $R[m]$ adalah **autokorelasi**, $E\left[x[n]\,x[n+m]\right]$.`, r`The temperature in a server room is recorded every hour. The record is treated as a random process that is **wide-sense stationary** (WSS): its mean is constant, and the covariance between two moments depends only on the distance between them. The mean is 20 °C, and for a distance of $m$ hours the covariance is

$$C[m] = 4\cdot0.95^{|m|}\ \text{(°C)}^2$$

The variance of one reading is therefore $C[0]=4$, and the correlation between two successive hours $\rho=0.95$.

The mean of $N$ successive readings is called $\hat\mu$. Because the readings are related, its variance is not $\frac{C[0]}N$, but

$$\text{var}(\hat\mu) = \frac1N\sum_{|m|<N}\left(1-\frac{|m|}N\right)C[m]$$

The last two questions use other processes. $R[m]$ is the **autocorrelation**, $E\left[x[n]\,x[n+m]\right]$.`], {},
    [r`Untuk $N$ yang besar jumlah itu mendekati $\sum_mC[m]=C[0]\frac{1+\rho}{1-\rho}$.`, r`For large $N$ that sum tends to $\sum_mC[m]=C[0]\frac{1+\rho}{1-\rho}$.`],
    part([r`Sekarang suhunya 24 °C. Berapa ramalan linear terbaik untuk suhu 10 jam lagi, dalam °C?`, r`The temperature is 24 °C now. What is the best linear forecast for the temperature 10 hours from now, in °C?`], '', 20 + 4 * 0.95 ** 10, [r`Simpangan dari rata-rata diperkirakan meluruh dengan korelasinya: $20 + \frac{C[10]}{C[0]}\,(24-20)=20+0.95^{10}\cdot4=22.4$ °C.`, r`The deviation from the mean is expected to decay with the correlation: $20 + \frac{C[10]}{C[0]}\,(24-20)=20+0.95^{10}\cdot4=22.4$ °C.`], 0.004),
    part([r`Berapa variansi rata-rata dari 24 pengukuran yang berurutan, dalam (°C)²?`, r`What is the variance of the mean of 24 successive readings, in (°C)²?`], '', MEAN24, [r`Hitung $\frac4{24}\sum_{|m|<24}\left(1-\frac{|m|}{24}\right)0.95^{|m|}$ dengan komputer. Hasilnya sekitar 2.8, tidak jauh di bawah variansi satu pengukuran, 4.`, r`Compute $\frac4{24}\sum_{|m|<24}\left(1-\frac{|m|}{24}\right)0.95^{|m|}$ with a computer. The result is about 2.8, not far below the variance of a single reading, 4.`]),
    part([r`Kalau pengukurannya saling bebas, variansi rata-ratanya $\frac4{N}$. Dengan berapa pengukuran yang saling bebas sehari penuh data tadi setara?`, r`If the readings were independent, the variance of their mean would be $\frac4{N}$. To how many independent readings is the full day of data above equivalent?`], '', 4 / MEAN24, [r`$N=\frac4{\text{var}(\hat\mu)}$, dengan variansi dari pertanyaan sebelumnya. Sehari penuh data ternyata hampir tidak lebih berharga daripada satu atau dua pengukuran.`, r`$N=\frac4{\text{var}(\hat\mu)}$, with the variance of the previous question. A whole day of data turns out to be worth little more than one or two readings.`]),
    part([r`Berapa hari pengukuran yang dibutuhkan supaya simpangan baku rata-ratanya 0.1 °C?`, r`How many days of readings are needed for a standard deviation of the mean of 0.1 °C?`], '', 650, [r`Untuk $N$ yang besar $\text{var}(\hat\mu)\approx\frac{C[0]}N\cdot\frac{1+\rho}{1-\rho}=\frac{4\cdot39}N$. Itu harus 0.01, jadi $N = 15\,600$ jam, yaitu 650 hari.`, r`For large $N$ $\text{var}(\hat\mu)\approx\frac{C[0]}N\cdot\frac{1+\rho}{1-\rho}=\frac{4\cdot39}N$. That must be 0.01, so $N = 15\,600$ hours, which is 650 days.`]),
    part([r`Sebuah proses lain, dengan rata-rata nol, punya $R[0] = 1$ dan $R[1] = 0.9$. Berapa nilai $R[2]$ terkecil yang mungkin?`, r`Another process, with mean zero, has $R[0] = 1$ and $R[1] = 0.9$. What is the smallest possible value of $R[2]$?`], '', 0.62, [r`Variansi dari kombinasi linear apa pun tidak boleh negatif, jadi matriks $\begin{bmatrix}R_0&R_1&R_2\\R_1&R_0&R_1\\R_2&R_1&R_0\end{bmatrix}$ tidak boleh punya determinan negatif. Itu memberi $R[2]\ge2R[1]^2-1=2\cdot0.81-1=0.62$.

Batas ini dicapai oleh kosinus murni dengan fase acak.`, r`The variance of any linear combination may not be negative, so the matrix $\begin{bmatrix}R_0&R_1&R_2\\R_1&R_0&R_1\\R_2&R_1&R_0\end{bmatrix}$ may not have a negative determinant. That gives $R[2]\ge2R[1]^2-1=2\cdot0.81-1=0.62$.

This limit is reached by a pure cosine with a random phase.`]),
    part([r`Sebuah saklar bernilai $x(t) = \pm1$ dan membalik di saat-saat yang acak menurut proses Poisson, rata-rata 3 kali per detik. Berapa autokorelasinya pada jarak 0.1 s?`, r`A switch has the value $x(t) = \pm1$ and flips at random moments following a Poisson process, 3 times per second on average. What is its autocorrelation at a distance of 0.1 s?`], '', exp(-0.6), [r`Hasil kali $x(t)x(t+\tau)$ bernilai $+1$ kalau banyaknya pembalikan genap, dan $-1$ kalau ganjil. Untuk sebaran Poisson dengan rata-rata $\lambda\tau$ selisih kedua peluang itu $e^{-2\lambda\tau}$.

$R(0.1)=e^{-2\cdot3\cdot0.1}=0.549$.`, r`The product $x(t)x(t+\tau)$ is $+1$ if the number of flips is even, and $-1$ if it is odd. For a Poisson distribution with mean $\lambda\tau$ the difference of those probabilities is $e^{-2\lambda\tau}$.

$R(0.1)=e^{-2\cdot3\cdot0.1}=0.549$.`])),

  exam('in-x-lewat', 'in-lewat', 45, ['Mengintip isi filter', 'Peeking inside a filter'],
    [r`Sebuah filter bekerja menurut $y[n] = 0.5\,y[n-1] + x[n] + x[n-1]$. Masukannya $x$ **putih**: sampel-sampelnya tidak saling berhubungan dan punya variansi yang sama. Respons impuls filter itu ditulis $h[n]$, dan respons frekuensinya $H$.

Kalau masukannya putih dengan rata-rata nol dan variansi $\sigma^2$, autokorelasi keluarannya

$$R_y[m]=\sigma^2\sum_nh[n]\,h[n+m]$$

Hubungan ini juga bisa dibalik. Kalau filternya tidak dikenal, kita memasukkan sinyal acak yang kita kenal dan **mengorelasikan** keluarannya dengan masukan itu: rata-rata dari $y[n]\,x[n-k]$ mendekati $h[k]$. Pertanyaan keempat memakai cara ini.

Dua pertanyaan terakhir tentang proses yang lain, $x[n] = a_1x[n-1]+a_2x[n-2]+w[n]$, dengan $w$ putih. Kalau dikalikan dengan $x[n-m]$ dan dirata-ratakan, persamaannya menjadi $R[m]=a_1R[m-1]+a_2R[m-2]$ untuk $m\ge1$.`, r`A filter works by $y[n] = 0.5\,y[n-1] + x[n] + x[n-1]$. Its input $x$ is **white**: its samples are uncorrelated and have the same variance. The impulse response of the filter is written $h[n]$, and its frequency response $H$.

If the input is white with mean zero and variance $\sigma^2$, the autocorrelation of the output is

$$R_y[m]=\sigma^2\sum_nh[n]\,h[n+m]$$

This relation can also be turned around. If the filter is unknown, we feed it a random signal that we know and **correlate** its output with that input: the mean of $y[n]\,x[n-k]$ tends to $h[k]$. The fourth question uses this method.

The last two questions are about another process, $x[n] = a_1x[n-1]+a_2x[n-2]+w[n]$, with $w$ white. Multiplied by $x[n-m]$ and averaged, this equation becomes $R[m]=a_1R[m-1]+a_2R[m-2]$ for $m\ge1$.`], {},
    [r`Hitung dulu beberapa nilai $h$: $1,\ 1.5,\ 0.75,\ 0.375,\dots$ Mulai dari $n=1$ setiap nilai adalah separuh dari yang sebelumnya, jadi jumlah-jumlahnya deret geometri.`, r`First compute a few values of $h$: $1,\ 1.5,\ 0.75,\ 0.375,\dots$ From $n=1$ on every value is half of the one before, so the sums are geometric series.`],
    part([r`Masukannya punya rata-rata nol dan variansi 3. Berapa variansi $y$?`, r`The input has mean zero and variance 3. What is the variance of $y$?`], '', 12, [r`$3\sum h^2=3\left(1+\frac{1.5^2}{1-0.25}\right)=3(1+3)=12$.`, r`$3\sum h^2=3\left(1+\frac{1.5^2}{1-0.25}\right)=3(1+3)=12$.`]),
    part([r`Berapa $R_y[1]$ untuk masukan itu?`, r`What is $R_y[1]$ for that input?`], '', 9, [r`$\sum h[n]h[n+1]=1\cdot1.5+0.5\sum_{n\ge1}h[n]^2=1.5+0.5\cdot3=3$, jadi $R_y[1]=3\cdot3=9$.`, r`$\sum h[n]h[n+1]=1\cdot1.5+0.5\sum_{n\ge1}h[n]^2=1.5+0.5\cdot3=3$, so $R_y[1]=3\cdot3=9$.`]),
    part([r`Masukannya sekarang punya rata-rata 2. Berapa rata-rata $y$?`, r`The input now has a mean of 2. What is the mean of $y$?`], '', 8, [r`Rata-rata dikalikan dengan penguatan DC filter: $H=\frac{1+1}{1-0.5}=4$, jadi $2\cdot4=8$.`, r`The mean is multiplied by the DC gain of the filter: $H=\frac{1+1}{1-0.5}=4$, so $2\cdot4=8$.`]),
    part([r`Anggap filternya tidak dikenal. Masukannya barisan acak $\pm1$, dan keluarannya terukur dengan derau tambahan yang bervariansi 1. $h[0]$ ditaksir dengan korelasi atas 10 000 sampel. Berapa simpangan baku taksiran itu?`, r`Suppose the filter is unknown. The input is a random $\pm1$ sequence, and the output is measured with extra noise of variance 1. $h[0]$ is estimated by correlation over 10,000 samples. What is the standard deviation of that estimate?`], '', 0.02, [r`$y[n]\,x[n]$ terdiri dari $h[0]$ ditambah suku-suku yang tandanya acak: $\sum_{k\ne0}h[k]^2 = 3$ dari sisa respons, dan 1 dari derau ukur. Variansinya 4 per sampel.

Untuk rata-rata $10^4$ sampel simpangan bakunya $\sqrt{\frac4{10^4}}=0.02$. Bagian respons yang lain jadi ikut berlaku sebagai derau.`, r`$y[n]\,x[n]$ consists of $h[0]$ plus terms of random sign: $\sum_{k\ne0}h[k]^2 = 3$ from the rest of the response, and 1 from the measurement noise. The variance is 4 per sample.

For the mean of $10^4$ samples the standard deviation is $\sqrt{\frac4{10^4}}=0.02$. So the rest of the response acts as noise too.`]),
    part([r`Proses $x[n] = a_1x[n-1]+a_2x[n-2]+w[n]$ punya autokorelasi $R[0]=2$, $R[1]=1$ dan $R[2]=-0.5$. Berapa $a_2$?`, r`The process $x[n] = a_1x[n-1]+a_2x[n-2]+w[n]$ has the autocorrelation $R[0]=2$, $R[1]=1$ and $R[2]=-0.5$. What is $a_2$?`], '', -2 / 3, [r`Untuk $m=1$: $2a_1+a_2 = 1$. Untuk $m=2$: $a_1+2a_2 = -0.5$. Penyelesaiannya $a_1 = \frac56$ dan $a_2=-\frac23$.`, r`For $m=1$: $2a_1+a_2 = 1$. For $m=2$: $a_1+2a_2 = -0.5$. The solution is $a_1 = \frac56$ and $a_2=-\frac23$.`]),
    part([r`Berapa variansi $w$ dalam proses itu?`, r`What is the variance of $w$ in that process?`], '', 5 / 6, [r`Kalikan persamaannya dengan $x[n]$ dan rata-ratakan: $R[0]=a_1R[1]+a_2R[2]+\sigma_w^2$. Jadi $\sigma_w^2=2-\frac56-\frac13=\frac56$.`, r`Multiply the equation by $x[n]$ and average: $R[0]=a_1R[1]+a_2R[2]+\sigma_w^2$. So $\sigma_w^2=2-\frac56-\frac13=\frac56$.`])),

  exam('in-x-warna', 'in-psd', 45, ['Warna derau', 'The colour of noise'],
    [r`**Kerapatan spektral daya** $S(\omega)$ menunjukkan bagaimana daya sebuah proses acak terbagi di antara frekuensi. Dayanya, untuk rata-rata nol, adalah $R[0]=\frac1{2\pi}\int_{-\pi}^{\pi}S(\omega)\,d\omega$. Derau putih dengan variansi 1 punya $S=1$. Kalau derau itu lewat filter $H$, hasilnya punya $S=|H|^2$.

Di tiga pertanyaan pertama prosesnya punya

$$S(\omega) = \frac{1.25+\cos\omega}{1.25-\cos\omega}$$

Banyak spektrum bisa ditulis sebagai $\sigma^2|H|^2$, dengan $H$ yang respons impulsnya mulai dengan $h[0]=1$ dan yang semua kutub dan nolnya di dalam lingkaran satuan. Itu disebut **faktorisasi spektral**. Bilangan $\sigma^2$ di sana adalah galat kuadrat terkecil kalau sampel berikutnya diramal dari semua sampel sebelumnya. Pertanyaan keempat memakainya.

Pertanyaan terakhir tentang ADC yang **membentuk derau**: derau kuantisasinya, yang semula putih, dikalikan dengan $1-z^{-1}$. Derau itu pindah ke frekuensi tinggi, dan kemudian dibuang oleh filter.`, r`The **power spectral density** $S(\omega)$ shows how the power of a random process is divided among the frequencies. Its power, for mean zero, is $R[0]=\frac1{2\pi}\int_{-\pi}^{\pi}S(\omega)\,d\omega$. White noise of variance 1 has $S=1$. If that noise passes a filter $H$, the result has $S=|H|^2$.

In the first three questions the process has

$$S(\omega) = \frac{1.25+\cos\omega}{1.25-\cos\omega}$$

Many spectra can be written as $\sigma^2|H|^2$, with an $H$ whose impulse response starts with $h[0]=1$ and whose poles and zeros all lie inside the unit circle. That is called **spectral factorisation**. The number $\sigma^2$ in it is the smallest squared error when the next sample is predicted from all previous ones. The fourth question uses this.

The last question is about an ADC with **noise shaping**: its quantisation noise, originally white, is multiplied by $1-z^{-1}$. That noise moves to high frequencies, and is then removed by a filter.`], {},
    [r`$1.25\pm\cos\omega = |1\pm0.5e^{-j\omega}|^2$. Jadi proses yang pertama adalah derau putih yang lewat filter $\frac{1+0.5z^{-1}}{1-0.5z^{-1}}$.`, r`$1.25\pm\cos\omega = |1\pm0.5e^{-j\omega}|^2$. So the first process is white noise that passed the filter $\frac{1+0.5z^{-1}}{1-0.5z^{-1}}$.`],
    part([r`Berapa $S(0)$, kerapatan di frekuensi nol?`, r`What is $S(0)$, the density at frequency zero?`], '', 9, [r`$\cos0=1$, jadi $S(0)=\frac{2.25}{0.25}=9$. Di $\omega=\pi$ nilainya $\frac19$: daya proses ini terkumpul di frekuensi rendah.`, r`$\cos0=1$, so $S(0)=\frac{2.25}{0.25}=9$. At $\omega=\pi$ it is $\frac19$: the power of this process is concentrated at low frequencies.`]),
    part([r`Berapa daya proses itu, $R[0]$?`, r`What is the power of that process, $R[0]$?`], '', 7 / 3, [r`Respons impuls filternya $1, 1, 0.5, 0.25,\dots$ Jadi $R[0]=\sum h^2=1+\frac1{1-0.25}=\frac73$.`, r`The impulse response of the filter is $1, 1, 0.5, 0.25,\dots$ So $R[0]=\sum h^2=1+\frac1{1-0.25}=\frac73$.`]),
    part([r`Berapa persen dayanya terletak di $|\omega|<\frac\pi2$?`, r`What percentage of its power lies in $|\omega|<\frac\pi2$?`], '%', (100 * ((20 / 3) * atan(3) / PI - 0.5)) / (7 / 3), [r`Tulis $S = -1+\frac{2.5}{1.25-\cos\omega}$, dan pakai $\int\frac{d\omega}{1.25-\cos\omega} = \frac83\arctan\left(3\tan\frac\omega2\right)$.

Daya di antara $\pm\frac\pi2$ adalah $\frac1{2\pi}\left(-\pi+2.5\cdot\frac{16}3\arctan3\right)=2.15$. Dibagi $\frac73$ hasilnya 92%.`, r`Write $S = -1+\frac{2.5}{1.25-\cos\omega}$, and use $\int\frac{d\omega}{1.25-\cos\omega} = \frac83\arctan\left(3\tan\frac\omega2\right)$.

The power between $\pm\frac\pi2$ is $\frac1{2\pi}\left(-\pi+2.5\cdot\frac{16}3\arctan3\right)=2.15$. Divided by $\frac73$ that is 92%.`]),
    part([r`Proses yang lain punya $S = 2.5-2\cos\omega$. Berapa galat kuadrat rata-rata terkecil kalau sampel berikutnya diramal dari semua sampel sebelumnya?`, r`Another process has $S = 2.5-2\cos\omega$. What is the smallest mean squared error when the next sample is predicted from all previous ones?`], '', 2, [r`$S=2\,|1-0.5e^{-j\omega}|^2$, dengan nol di 0.5, di dalam lingkaran satuan. Jadi $\sigma^2 = 2$.

Variansi prosesnya 2.5, jadi hanya 20% darinya yang bisa diramal. Penulisan $S=0.5\,|1-2e^{-j\omega}|^2$ juga benar, tetapi nolnya di luar lingkaran, dan 0.5 bukan galat ramalannya.`, r`$S=2\,|1-0.5e^{-j\omega}|^2$, with its zero at 0.5, inside the unit circle. So $\sigma^2 = 2$.

The variance of the process is 2.5, so only 20% of it can be predicted. Writing $S=0.5\,|1-2e^{-j\omega}|^2$ is also correct, but its zero lies outside the circle, and 0.5 is not the prediction error.`]),
    part([r`Derau kuantisasi yang putih dibentuk dengan $1-z^{-1}$, lalu disaring sehingga hanya $|\omega|<\frac\pi{32}$ yang tersisa. Berapa bit untungnya, dibandingkan dengan penyaringan yang sama tanpa pembentukan derau?`, r`White quantisation noise is shaped by $1-z^{-1}$, and then filtered so that only $|\omega|<\frac\pi{32}$ is left. How many bits are won, compared with the same filtering without noise shaping?`], '', -0.5 * log2(SHAPED), [r`$|1-e^{-j\omega}|^2=4\sin^2\frac\omega2\approx\omega^2$. Perbandingan daya derau yang tersisa adalah rata-rata fungsi ini di pita itu:

$$\frac{32}\pi\int_0^{\pi/32}4\sin^2\frac\omega2\,d\omega\approx\frac{\pi^2}{3\cdot32^2}=0.0032$$

Setiap faktor 4 dalam daya bernilai satu bit, jadi untungnya $\frac12\log_2\frac1{0.0032}=4.1$ bit.`, r`$|1-e^{-j\omega}|^2=4\sin^2\frac\omega2\approx\omega^2$. The ratio of the noise power that is left is the mean of this function over the band:

$$\frac{32}\pi\int_0^{\pi/32}4\sin^2\frac\omega2\,d\omega\approx\frac{\pi^2}{3\cdot32^2}=0.0032$$

Every factor 4 in power is worth one bit, so the gain is $\frac12\log_2\frac1{0.0032}=4.1$ bits.`])),
];


export const INFER_FILTER_EXAMS = [
  exam('in-x-wiener', 'in-wiener', 50, ['Berapa harga masa depan?', 'What is the future worth?'],
    [r`Sebuah sinyal acak $y$ punya rata-rata nol dan autokorelasi $R_y[m] = 0.9^{|m|}$. Ia bisa dibayangkan sebagai $y[n+1]=0.9\,y[n]+w[n]$, dengan $w$ putih bervariansi $1-0.81=0.19$. Yang terukur adalah

$$x[n] = y[n]+v[n]$$

dengan derau $v$ yang putih, bervariansi 1, dan bebas dari $y$.

Dari $x$ kita menebak $y[n]$ dengan sebuah filter linear. Filter yang membuat galat kuadrat rata-rata (MSE) sekecil mungkin disebut **filter Wiener**. Ada tiga macam, menurut ukuran yang boleh dipakai:

| Macam | Yang dipakai untuk menebak $y[n]$ |
| Tanpa ingatan | hanya $x[n]$ |
| Kausal | $x[n]$ dan semua ukuran sebelumnya |
| Nonkausal | semua ukuran, juga yang sesudah $n$ |

Untuk yang nonkausal responsnya $\frac{S_y}{S_y+S_v}$, dan MSE-nya $\frac1{2\pi}\int_{-\pi}^{\pi}\frac{S_yS_v}{S_y+S_v}d\omega$. $S_y$ dan $S_v$ adalah kerapatan spektral dayanya.

Untuk yang kausal kita memakai $P^-$, galat kuadrat dari ramalan $y[n]$ sebelum $x[n]$ dilihat, dalam keadaan tunak. Setelah $x[n]$ dilihat galatnya menjadi $\frac{P^-}{P^-+1}$.`, r`A random signal $y$ has mean zero and autocorrelation $R_y[m] = 0.9^{|m|}$. It can be pictured as $y[n+1]=0.9\,y[n]+w[n]$, with $w$ white of variance $1-0.81=0.19$. What is measured is

$$x[n] = y[n]+v[n]$$

with noise $v$ that is white, has variance 1, and is independent of $y$.

From $x$ we guess $y[n]$ with a linear filter. The filter that makes the mean squared error (MSE) as small as possible is called the **Wiener filter**. There are three kinds, depending on the measurements that may be used:

| Kind | What is used to guess $y[n]$ |
| Memoryless | only $x[n]$ |
| Causal | $x[n]$ and all earlier measurements |
| Noncausal | all measurements, also those after $n$ |

For the noncausal one the response is $\frac{S_y}{S_y+S_v}$, and its MSE is $\frac1{2\pi}\int_{-\pi}^{\pi}\frac{S_yS_v}{S_y+S_v}d\omega$. $S_y$ and $S_v$ are the power spectral densities.

For the causal one we use $P^-$, the squared error of predicting $y[n]$ before $x[n]$ is seen, in the steady state. After $x[n]$ is seen the error becomes $\frac{P^-}{P^-+1}$.`], {},
    [r`Untuk yang nonkausal pakai $\frac1{2\pi}\int_{-\pi}^{\pi}\frac{d\omega}{A-B\cos\omega} = \frac1{\sqrt{A^2-B^2}}$. Untuk yang kausal, tulis persamaan untuk $P^-$ dari satu langkah ke langkah berikutnya.`, r`For the noncausal filter use $\frac1{2\pi}\int_{-\pi}^{\pi}\frac{d\omega}{A-B\cos\omega} = \frac1{\sqrt{A^2-B^2}}$. For the causal one, write an equation for $P^-$ from one step to the next.`],
    part([r`Berapa MSE kalau hanya $x[n]$ yang dipakai?`, r`What is the MSE if only $x[n]$ is used?`], '', 0.5, [r`Kedua variansinya 1, jadi MSE $=\frac{\sigma_y^2\sigma_v^2}{\sigma_y^2+\sigma_v^2}=\frac{1\cdot1}{1+1}=0.5$.`, r`Both variances are 1, so the MSE is $\frac{\sigma_y^2\sigma_v^2}{\sigma_y^2+\sigma_v^2}=\frac{1\cdot1}{1+1}=0.5$.`]),
    part([r`Berapa MSE filter Wiener yang kausal?`, r`What is the MSE of the causal Wiener filter?`], '', sqrt(0.19) / (1 + sqrt(0.19)), [r`Galat setelah ukuran dibawa satu langkah ke depan: $P^- = 0.81\frac{P^-}{P^-+1}+0.19$. Kalikan dengan $P^-+1$ dan sederhanakan: $(P^-)^2 = 0.19$, jadi $P^-=0.436$.

MSE $= \frac{P^-}{P^-+1}=0.304$. Masa lalu menurunkan galatnya dari 0.5 ke 0.304.`, r`The error after a measurement is carried one step ahead: $P^- = 0.81\frac{P^-}{P^-+1}+0.19$. Multiply by $P^-+1$ and simplify: $(P^-)^2 = 0.19$, so $P^-=0.436$.

MSE $= \frac{P^-}{P^-+1}=0.304$. The past lowers the error from 0.5 to 0.304.`]),
    part([r`Di mana kutub filter kausal itu?`, r`Where is the pole of that causal filter?`], '', 0.9 / (1 + sqrt(0.19)), [r`Filternya $\hat y[n]=0.9\hat y[n-1]+K\left(x[n]-0.9\hat y[n-1]\right)$ dengan $K=\frac{P^-}{P^-+1} = 0.304$. Kutubnya $0.9(1-K)=0.627$.`, r`The filter is $\hat y[n]=0.9\hat y[n-1]+K\left(x[n]-0.9\hat y[n-1]\right)$ with $K=\frac{P^-}{P^-+1} = 0.304$. Its pole is $0.9(1-K)=0.627$.`]),
    part([r`Berapa MSE kalau ukuran dari masa depan juga boleh dipakai?`, r`What is the MSE if measurements from the future may be used as well?`], '', 0.19 / sqrt(0.76), [r`$S_y=\frac{0.19}{1.81-1.8\cos\omega}$ dan $S_v=1$. Jadi MSE-nya

$$\frac1{2\pi}\int_{-\pi}^{\pi}\frac{0.19}{0.19+1.81-1.8\cos\omega}d\omega = \frac{0.19}{\sqrt{2^2-1.8^2}}=0.218$$

Untuk rekaman yang sudah selesai masa depan jadi masih menurunkan galatnya hampir sepertiga.`, r`$S_y=\frac{0.19}{1.81-1.8\cos\omega}$ and $S_v=1$. So the MSE is

$$\frac1{2\pi}\int_{-\pi}^{\pi}\frac{0.19}{0.19+1.81-1.8\cos\omega}d\omega = \frac{0.19}{\sqrt{2^2-1.8^2}}=0.218$$

So for a finished recording the future still lowers the error by almost a third.`]),
    part([r`Berapa variansi tebakan $\hat y$ dari filter nonkausal itu?`, r`What is the variance of the guess $\hat y$ from that noncausal filter?`], '', 1 - 0.19 / sqrt(0.76), [r`Galat dari tebakan yang terbaik tegak lurus terhadap tebakannya, jadi $\text{var}(y)=\text{var}(\hat y)+\text{MSE}$. Hasilnya $1-0.218=0.782$. Tebakan yang terbaik selalu berubah-ubah lebih sedikit daripada sinyal aslinya.`, r`The error of the best guess is perpendicular to the guess, so $\text{var}(y)=\text{var}(\hat y)+\text{MSE}$. The result is $1-0.218=0.782$. The best guess always varies less than the original signal.`]),
    part([r`Filter yang sama dipakai untuk menajamkan foto yang kabur. Di suatu frekuensi kaburannya mengalikan gambar dengan $G = 0.1$, dan kerapatan gambar serta deraunya $S_y = 4$ dan $S_v = 0.01$. Berapa penguatan filter Wienernya di frekuensi itu?`, r`The same filter is used to sharpen a blurred photo. At some frequency the blur multiplies the picture by $G = 0.1$, and the densities of picture and noise are $S_y = 4$ and $S_v = 0.01$. What is the gain of its Wiener filter at that frequency?`], '', 8, [r`Yang terukur $x=Gy+v$, jadi penguatannya $\frac{GS_y}{G^2S_y+S_v} = \frac{0.4}{0.04+0.01}=8$.

Membalik kaburannya begitu saja memberi $\frac1G=10$, tetapi itu memperbesar deraunya terlalu banyak.`, r`What is measured is $x=Gy+v$, so the gain is $\frac{GS_y}{G^2S_y+S_v} = \frac{0.4}{0.04+0.01}=8$.

Simply inverting the blur would give $\frac1G=10$, but that amplifies the noise too much.`])),

  exam('in-x-kalman', 'in-kalman', 50, ['Melacak yang tidak stabil', 'Tracking the unstable'],
    [r`Sebuah keadaan $x$ tumbuh dengan sendirinya dan diganggu secara acak, dan kita hanya melihatnya lewat derau:

$$x[n+1] = 1.2\,x[n]+w[n],\qquad y[n] = x[n]+v[n]$$

$w$ dan $v$ putih, Gauss, dan saling bebas, dengan rata-rata nol, $\text{var}(w) = 0.5$ dan $\text{var}(v) = 1$.

**Filter Kalman** menebak $x$ dalam dua langkah yang terus berulang. $\hat x^-$ dan $P^-$ adalah tebakan dan variansi galatnya sebelum ukuran $y[n]$ dipakai. $\hat x$ dan $P$ adalah yang sesudahnya:

| Langkah | Rumus |
| Pakai ukuran | $K=\frac{P^-}{P^-+1}$, $\hat x=\hat x^-+K\left(y-\hat x^-\right)$, $P=(1-K)P^-$ |
| Ramal | $\hat x^-\leftarrow1.2\,\hat x$, $P^-\leftarrow1.44\,P+0.5$ |

Pada awalnya, sebelum $y[0]$ dipakai, $\hat x^-[0] = 0$ dan $P^-[0]=10$.`, r`A state $x$ grows on its own and is disturbed at random, and we see it only through noise:

$$x[n+1] = 1.2\,x[n]+w[n],\qquad y[n] = x[n]+v[n]$$

$w$ and $v$ are white, Gaussian and independent, with mean zero, $\text{var}(w) = 0.5$ and $\text{var}(v) = 1$.

The **Kalman filter** guesses $x$ in two steps that repeat forever. $\hat x^-$ and $P^-$ are the guess and the variance of its error before the measurement $y[n]$ is used. $\hat x$ and $P$ are the ones after it:

| Step | Formulas |
| Use the measurement | $K=\frac{P^-}{P^-+1}$, $\hat x=\hat x^-+K\left(y-\hat x^-\right)$, $P=(1-K)P^-$ |
| Predict | $\hat x^-\leftarrow1.2\,\hat x$, $P^-\leftarrow1.44\,P+0.5$ |

At the start, before $y[0]$ is used, $\hat x^-[0] = 0$ and $P^-[0]=10$.`], {},
    [r`Karena variansi derau ukurnya 1, selalu berlaku $P=\frac{P^-}{P^-+1}=K$.`, r`Because the variance of the measurement noise is 1, we always have $P=\frac{P^-}{P^-+1}=K$.`],
    part([r`Terukur $y[0] = 4$. Berapa tebakan $\hat x[0]$?`, r`The measurement is $y[0] = 4$. What is the guess $\hat x[0]$?`], '', 40 / 11, [r`$K = \frac{10}{11}$, jadi $\hat x[0]=\frac{10}{11}\cdot4=3.64$. Karena pengetahuan awalnya sangat tidak pasti, filternya hampir sepenuhnya percaya pada ukurannya.`, r`$K = \frac{10}{11}$, so $\hat x[0]=\frac{10}{11}\cdot4=3.64$. Because the initial knowledge is very uncertain, the filter trusts the measurement almost completely.`]),
    part([r`Sesudah itu terukur $y[1] = 5$. Berapa tebakan $\hat x[1]$?`, r`After that $y[1] = 5$ is measured. What is the guess $\hat x[1]$?`], '', 48 / 11 + (1.44 * (10 / 11) + 0.5) / (1.44 * (10 / 11) + 1.5) * (5 - 48 / 11), [r`Ramalannya $\hat x^-=1.2\cdot3.636=4.364$, dengan $P^- = 1.44\cdot0.909+0.5 = 1.809$. Jadi $K =\frac{1.809}{2.809}= 0.644$.

Selisih ukuran dari ramalan 0.636, jadi $\hat x[1]=4.364+0.644\cdot0.636=4.77$.`, r`The prediction is $\hat x^-=1.2\cdot3.636=4.364$, with $P^- = 1.44\cdot0.909+0.5 = 1.809$. So $K =\frac{1.809}{2.809}= 0.644$.

The measurement differs from the prediction by 0.636, so $\hat x[1]=4.364+0.644\cdot0.636=4.77$.`], 0.005),
    part([r`Setelah lama berjalan $P^-$ tidak berubah lagi. Berapa nilainya?`, r`After a long time $P^-$ no longer changes. What is its value?`], '', PRIOR, [r`$P=1.44\frac P{P+1}+0.5$ menjadi $P^2-0.94P-0.5 = 0$, jadi $P^-=\frac{0.94+\sqrt{0.94^2+2}}2=1.32$.

Keadaannya sendiri tumbuh tanpa batas, tetapi galat tebakannya tetap terbatas.`, r`$P=1.44\frac P{P+1}+0.5$ becomes $P^2-0.94P-0.5 = 0$, so $P^-=\frac{0.94+\sqrt{0.94^2+2}}2=1.32$.

The state itself grows without bound, but the error of the guess stays bounded.`]),
    part([r`Kesalahan di tebakan awal meluruh seperti $\lambda^n$. Berapa $\lambda$ dalam keadaan tunak?`, r`A mistake in the initial guess decays like $\lambda^n$. What is $\lambda$ in the steady state?`], '', 1.2 / (PRIOR + 1), [r`Di setiap langkah galatnya dikalikan $1-K$ oleh ukuran, lalu 1.2 oleh sistemnya: $\lambda=1.2(1-K)=\frac{1.2}{P^-+1}=0.517$.`, r`At every step the error is multiplied by $1-K$ by the measurement, and then by 1.2 by the system: $\lambda=1.2(1-K)=\frac{1.2}{P^-+1}=0.517$.`]),
    part([r`Andaikan $w = 0$, jadi sistemnya tumbuh dengan tepat. Berapa nilai tunak $P^-$ yang bukan nol?`, r`Suppose $w = 0$, so the system grows exactly by the rule. What is the steady value of $P^-$ that is not zero?`], '', 0.44, [r`$P = 1.44\frac P{P+1}$ memberi $P+1=1.44$, jadi $P^-=0.44$. Secara umum nilainya $a^2-1$.

Untuk sistem yang stabil, $|a|<1$, galatnya akan habis ke nol. Di sini galat yang lama terus diperbesar, jadi ukuran yang baru selalu dibutuhkan.`, r`$P = 1.44\frac P{P+1}$ gives $P+1=1.44$, so $P^-=0.44$. In general its value is $a^2-1$.

For a stable system, $|a|<1$, the error would die out to zero. Here old errors keep being amplified, so new measurements are always needed.`]),
    part([r`Ukurannya dikirim lewat sambungan yang kadang gagal: setiap $y[n]$ sampai dengan peluang $p$. Berapa persen paling sedikit yang harus sampai supaya rata-rata $P^-$ tidak tumbuh tanpa batas?`, r`The measurements are sent over a link that sometimes fails: every $y[n]$ arrives with probability $p$. What is the least percentage that must arrive so that the mean of $P^-$ does not grow without bound?`], '%', 100 * (1 - 1 / 1.44), [r`Tanpa ukuran $P^-$ dikalikan 1.44 setiap langkah. Ukuran yang sampai membuatnya terbatas, betapa pun besarnya sebelumnya. Rata-ratanya jadi tumbuh dengan faktor $1.44(1-p)$ setiap langkah, dan itu harus di bawah 1.

$p>1-\frac1{1.44}=30.6\%$.`, r`Without a measurement $P^-$ is multiplied by 1.44 at every step. A measurement that arrives makes it bounded, however large it was. So the mean grows by a factor $1.44(1-p)$ per step, and that must be below 1.

$p>1-\frac1{1.44}=30.6\%$.`])),

  exam('in-x-lpc', 'in-prediksi', 40, ['Satu orde lagi', 'One more order'],
    [r`Kompresi suara meramalkan setiap sampel dari sampel-sampel sebelumnya, lalu hanya menyimpan galat ramalannya. Ramalan linear berorde $p$ adalah

$$\hat x[n]=a_1x[n-1]+a_2x[n-2]+\dots+a_px[n-p]$$

dan galat kuadrat rata-ratanya yang terkecil disebut $E_p$.

**Rekursi Levinson** menaikkan ordenya satu demi satu. Di setiap langkah ia menghitung **koefisien pantul** $k_p$: bagian dari $R[p]$ yang belum dijelaskan oleh prediktor yang lama, dibagi $E_{p-1}$. Lalu $E_p=E_{p-1}(1-k_p^2)$, koefisien yang baru $a_p=k_p$, dan koefisien yang lama dibetulkan: $a_i\leftarrow a_i-k_p\,a_{p-i}$.

Sepotong suara punya autokorelasi $R[0]=1$, $R[1]=0.9$, $R[2]=0.7$ dan $R[3]=0.5$. Untuk orde 1 langsung didapat $a_1=k_1=0.9$ dan $E_1=1-0.81=0.19$.`, r`Sound compression predicts every sample from the samples before it, and then stores only the prediction error. The linear prediction of order $p$ is

$$\hat x[n]=a_1x[n-1]+a_2x[n-2]+\dots+a_px[n-p]$$

and its smallest mean squared error is called $E_p$.

**Levinson's recursion** raises the order one step at a time. At every step it computes the **reflection coefficient** $k_p$: the part of $R[p]$ that the old predictor does not yet explain, divided by $E_{p-1}$. Then $E_p=E_{p-1}(1-k_p^2)$, the new coefficient is $a_p=k_p$, and the old ones are corrected: $a_i\leftarrow a_i-k_p\,a_{p-i}$.

A piece of sound has the autocorrelation $R[0]=1$, $R[1]=0.9$, $R[2]=0.7$ and $R[3]=0.5$. For order 1 we have at once $a_1=k_1=0.9$ and $E_1=1-0.81=0.19$.`], {},
    [r`Untuk orde 2 yang belum dijelaskan adalah $R[2]-a_1R[1]$, dan untuk orde 3 $R[3]-a_1R[2]-a_2R[1]$.`, r`For order 2 the unexplained part is $R[2]-a_1R[1]$, and for order 3 $R[3]-a_1R[2]-a_2R[1]$.`],
    part([r`Berapa koefisien pantul $k_2$?`, r`What is the reflection coefficient $k_2$?`], '', K2, [r`$k_2=\frac{R[2]-a_1R[1]}{E_1}=\frac{0.7-0.9\cdot0.9}{0.19}=-0.579$.`, r`$k_2=\frac{R[2]-a_1R[1]}{E_1}=\frac{0.7-0.9\cdot0.9}{0.19}=-0.579$.`]),
    part([r`Berapa $a_1$ dari prediktor orde 2?`, r`What is $a_1$ of the order-2 predictor?`], '', A1, [r`Koefisien yang lama dibetulkan: $a_1=0.9-k_2\cdot0.9=0.9\cdot1.579=1.42$.`, r`The old coefficient is corrected: $a_1=0.9-k_2\cdot0.9=0.9\cdot1.579=1.42$.`]),
    part([r`Berapa galat kuadrat prediktor orde 3, $E_3$?`, r`What is the squared error of the order-3 predictor, $E_3$?`], '', E3, [r`$E_2 = 0.19(1-k_2^2) = 0.1263$. Lalu $k_3=\frac{0.5-1.421\cdot0.7+0.579\cdot0.9}{0.1263} = 0.208$.

$E_3=0.1263(1-k_3^2)=0.121$. Orde ketiga hampir tidak menambah apa-apa.`, r`$E_2 = 0.19(1-k_2^2) = 0.1263$. Then $k_3=\frac{0.5-1.421\cdot0.7+0.579\cdot0.9}{0.1263} = 0.208$.

$E_3=0.1263(1-k_3^2)=0.121$. The third order adds hardly anything.`]),
    part([r`Banyaknya bit yang dihemat per sampel kira-kira $\frac12\log_2$ dari perbandingan variansi sinyal dan variansi galatnya. Berapa bit yang dihemat prediktor orde 3?`, r`The number of bits saved per sample is about $\frac12\log_2$ of the ratio between the variance of the signal and that of the error. How many bits does the order-3 predictor save?`], '', 0.5 * log2(1 / E3), [r`$\frac12\log_2\frac{R[0]}{E_3}=\frac12\log_2\frac1{0.121}=1.52$ bit per sampel.`, r`$\frac12\log_2\frac{R[0]}{E_3}=\frac12\log_2\frac1{0.121}=1.52$ bits per sample.`]),
    part([r`Andaikan $R[0]$, $R[1]$ dan $R[2]$ sudah tetap, tetapi $R[3]$ belum diukur. Berapa lebar selang yang berisi semua nilai $R[3]$ yang mungkin?`, r`Suppose $R[0]$, $R[1]$ and $R[2]$ are fixed, but $R[3]$ has not been measured. How wide is the interval that contains all possible values of $R[3]$?`], '', 2 * E2, [r`Koefisien pantul dari autokorelasi yang sah selalu memenuhi $|k_3|\le1$. Jadi $R[3]$ terletak dalam jarak $E_2$ dari nilai yang diramalkan prediktor orde 2, dan lebar selangnya $2E_2=0.253$.

Makin mudah sinyalnya diramal, makin sempit masa depan yang mungkin.`, r`The reflection coefficient of a valid autocorrelation always satisfies $|k_3|\le1$. So $R[3]$ lies within a distance $E_2$ of the value predicted by the order-2 predictor, and the width of the interval is $2E_2=0.253$.

The easier a signal is to predict, the narrower its possible future.`]),
    part([r`Sinyal yang lain, $x[n] = \cos\left(\frac\pi5n+\Theta\right)$ dengan fase $\Theta$ yang acak, bisa diramal tanpa galat dengan orde 2. Berapa $a_1$-nya?`, r`Another signal, $x[n] = \cos\left(\frac\pi5n+\Theta\right)$ with a random phase $\Theta$, can be predicted without error with order 2. What is its $a_1$?`], '', 2 * cos(PI / 5), [r`Dari rumus jumlah sudut, $\cos(n\omega) = 2\cos\omega\cos((n-1)\omega)-\cos((n-2)\omega)$, dan fase yang tetap tidak mengubahnya. Jadi $a_1=2\cos\frac\pi5=1.618$ (rasio emas) dan $a_2=-1$.`, r`From the sum formula, $\cos(n\omega) = 2\cos\omega\cos((n-1)\omega)-\cos((n-2)\omega)$, and a constant phase does not change that. So $a_1=2\cos\frac\pi5=1.618$ (the golden ratio) and $a_2=-1$.`])),
];

export const INFER_DECIDE_EXAMS = [
  exam('in-x-spektrum', 'in-periodogram', 45, ['Dengung di gedung konser', 'A hum in the concert hall'],
    [r`Derau di sebuah gedung konser direkam selama 30 detik dengan 48 000 sampel per detik. Dari rekaman itu kerapatan spektral dayanya $S(\omega)$ ditaksir. Deraunya kita anggap Gauss.

**Periodogram** dari $N$ sampel adalah $\frac1N|X(\omega)|^2$, dengan $X$ transformasi Fourier potongan itu. Rata-ratanya untuk $N$ yang besar mendekati $S(\omega)$. Tetapi satu titiknya, dibagi nilai yang sebenarnya, punya sebaran eksponensial dengan rata-rata 1. Simpangan bakunya jadi 100%, berapa pun panjang rekamannya.

Ada dua cara untuk mengurangi simpangan itu:

| Cara | Yang dikerjakan |
| Bartlett | rekaman dibagi menjadi $K$ potongan, dan periodogram semuanya dirata-ratakan |
| Welch | sama, tetapi dengan jendela dan potongan yang bertumpang tindih |

Potongan sepanjang $L$ sampel memberi ketajaman frekuensi sekitar $\frac{f_s}L$.

Di pertanyaan 4 dan 5 deraunya putih dengan variansi 1, dan di pertanyaan 6 prosesnya punya $R[m] = 0.9^{|m|}$.`, r`The noise in a concert hall is recorded for 30 seconds at 48,000 samples per second. From that recording its power spectral density $S(\omega)$ is estimated. We take the noise to be Gaussian.

The **periodogram** of $N$ samples is $\frac1N|X(\omega)|^2$, with $X$ the Fourier transform of that piece. Its mean tends to $S(\omega)$ for large $N$. But a single point of it, divided by the true value, has an exponential distribution with mean 1. Its standard deviation is thus 100%, however long the recording is.

There are two ways to reduce that spread:

| Way | What is done |
| Bartlett | the recording is cut into $K$ pieces, and all their periodograms are averaged |
| Welch | the same, but with a window and overlapping pieces |

A piece of $L$ samples gives a frequency resolution of about $\frac{f_s}L$.

In questions 4 and 5 the noise is white with variance 1, and in question 6 the process has $R[m] = 0.9^{|m|}$.`], {},
    [r`Rata-rata dari $K$ taksiran yang saling bebas punya simpangan baku $\frac1{\sqrt K}$ kali yang semula.`, r`The mean of $K$ independent estimates has a standard deviation $\frac1{\sqrt K}$ times the original.`],
    part([r`Dipakai cara Bartlett dengan ketajaman 10 Hz. Berapa persen simpangan baku setiap titiknya, terhadap nilai yang sebenarnya?`, r`Bartlett's way is used with a resolution of 10 Hz. What is the standard deviation of each point, in percent of the true value?`], '%', 100 / sqrt(300), [r`Potongannya $\frac{48\,000}{10}=4800$ sampel, jadi ada $\frac{30\cdot48\,000}{4800}=300$ potongan. Simpangannya $\frac{100\%}{\sqrt{300}}=5.8\%$.`, r`The pieces have $\frac{48\,000}{10}=4800$ samples, so there are $\frac{30\cdot48\,000}{4800}=300$ of them. The spread is $\frac{100\%}{\sqrt{300}}=5.8\%$.`]),
    part([r`Panjang potongannya tetap, tetapi sekarang setiap potongan diberi jendela Hann dan bertumpang tindih separuh dengan tetangganya. Periodogram dua potongan yang bertetangga berkorelasi $\frac1{36}$. Berapa persen simpangan bakunya sekarang?`, r`The length of the pieces stays, but now each piece gets a Hann window and overlaps half of its neighbour. The periodograms of two neighbouring pieces have a correlation of $\frac1{36}$. What is the standard deviation now, in percent?`], '%', 100 * sqrt(0.5278 / 300), [r`Sekarang ada sekitar $2K=600$ potongan. Variansi rata-ratanya $\frac1{600}\left(1+2\cdot\frac1{36}\right)=\frac{0.528}{300}$, jadi simpangannya 4.2%. Rekaman yang sama dimanfaatkan hampir dua kali lebih baik.`, r`There are now about $2K=600$ pieces. The variance of their mean is $\frac1{600}\left(1+2\cdot\frac1{36}\right)=\frac{0.528}{300}$, so the spread is 4.2%. The same recording is used almost twice as well.`]),
    part([r`Ambil **satu** periodogram saja, tanpa perata-rataan. Berapa persen peluang bahwa sebuah titiknya kurang dari sepersepuluh nilai yang sebenarnya?`, r`Take just **one** periodogram, without averaging. What is the probability, in percent, that a point of it lies below a tenth of the true value?`], '%', 100 * (1 - exp(-0.1)), [r`Untuk sebaran eksponensial $P(X<0.1)=1-e^{-0.1}=9.5\%$. Lembah yang dalam di sebuah periodogram jadi biasanya tidak berarti apa-apa.`, r`For an exponential distribution $P(X<0.1)=1-e^{-0.1}=9.5\%$. So deep valleys in a periodogram usually mean nothing.`]),
    part([r`Kita mencari nada murni di antara 2048 titik periodogram dari derau putih. Sebuah titik dinyatakan nada kalau ia melewati ambang $T$ kali rata-ratanya. Berapa $T$ supaya peluang menyatakan nada yang sebenarnya tidak ada hanya 0.1% untuk seluruh pencarian?`, r`We look for a pure tone among 2048 periodogram points of white noise. A point is declared a tone if it exceeds a threshold of $T$ times the mean. Which $T$ gives only a 0.1% probability of declaring a tone that is not there, for the whole search?`], '', LINE, [r`Satu titik melewati ambang dengan peluang $e^{-T}$. Untuk 2048 titik peluangnya kira-kira $2048e^{-T} = 0.001$, jadi $T=\ln\left(2.048\cdot10^6\right)=14.5$.`, r`One point exceeds the threshold with probability $e^{-T}$. For 2048 points the probability is about $2048e^{-T} = 0.001$, so $T=\ln\left(2.048\cdot10^6\right)=14.5$.`]),
    part([r`Periodogram itu dibuat dari $N=4096$ sampel. Berapa amplitudo nada, dengan frekuensi tepat di sebuah titik DFT, yang puncaknya setinggi ambang itu?`, r`That periodogram was made from $N=4096$ samples. What is the amplitude of a tone, with a frequency exactly on a DFT bin, whose peak is as high as that threshold?`], '', sqrt((4 * LINE) / 4096), [r`Nada beramplitudo $A$ memberi $|X|=\frac{AN}2$, jadi puncak periodogramnya $\frac{NA^2}4$. Itu harus sama dengan $T$ (variansi deraunya 1): $A=\sqrt{\frac{4\cdot14.5}{4096}}=0.119$.

Nada sekecil seperdelapan nilai rms deraunya jadi masih bisa ditemukan.`, r`A tone of amplitude $A$ gives $|X|=\frac{AN}2$, so the peak of the periodogram is $\frac{NA^2}4$. That must equal $T$ (the variance of the noise is 1): $A=\sqrt{\frac{4\cdot14.5}{4096}}=0.119$.

So a tone as small as an eighth of the rms noise can still be found.`]),
    part([r`Potongan yang terlalu pendek menimbulkan kesalahan yang lain. Ambil derau dengan $R[m] = 0.9^{|m|}$ dan potongan 16 sampel tanpa jendela. Di $\omega = \pi$, berapa kali nilai yang sebenarnya rata-rata periodogramnya?`, r`Pieces that are too short cause a different error. Take noise with $R[m] = 0.9^{|m|}$ and pieces of 16 samples without a window. At $\omega = \pi$, how many times the true value is the mean of the periodogram?`], '', BLUR / (0.19 / 3.61), [r`Rata-rata periodogramnya $\sum_{|m|<16}\left(1-\frac{|m|}{16}\right)0.9^{|m|}(-1)^m$. Nilai yang sebenarnya $S(\pi) = \frac{1-0.81}{(1+0.9)^2}=\frac{0.19}{3.61}=0.0526$.

Bagilah keduanya. Kelebihannya adalah kebocoran dari puncak spektrum yang tinggi di frekuensi nol.`, r`The mean of the periodogram is $\sum_{|m|<16}\left(1-\frac{|m|}{16}\right)0.9^{|m|}(-1)^m$. The true value is $S(\pi) = \frac{1-0.81}{(1+0.9)^2}=\frac{0.19}{3.61}=0.0526$.

Divide the two. The excess is leakage from the high peak of the spectrum at frequency zero.`])),

  exam('in-x-uji', 'in-uji', 45, ['Menunggu lebih lama', 'Waiting longer'],
    [r`Sebuah detektor berbunyi klik setiap kali sebuah partikel lewat. Waktu $x$ antara dua klik punya sebaran eksponensial. Rata-ratanya 1 ms kalau sumbernya masih ada (hipotesis $H_0$), dan 3 ms kalau sumbernya sudah hilang (hipotesis $H_1$), karena yang tersisa hanya partikel dari latar belakang. Waktu-waktu yang berurutan saling bebas. Semua waktu di soal ini dalam milidetik.

Dari waktu yang diamati kita harus memilih antara $H_0$ dan $H_1$. Dua peluang mengukur mutu sebuah aturan:

| Peluang | Artinya |
| $P_F$, alarm palsu | memilih $H_1$ padahal sumbernya masih ada |
| $P_D$, deteksi | memilih $H_1$ kalau sumbernya memang hilang |

Menurut **lema Neyman-Pearson** aturan yang terbaik membandingkan **rasio kebolehjadian** $\Lambda(x)=\frac{f_1(x)}{f_0(x)}$ dengan sebuah ambang. Kalau ambangnya diubah dari 0 sampai tak hingga, titik $(P_F,P_D)$ menggambar **kurva ROC**.`, r`A detector clicks every time a particle passes. The time $x$ between two clicks has an exponential distribution. Its mean is 1 ms if the source is still there (hypothesis $H_0$), and 3 ms if the source has gone (hypothesis $H_1$), because then only particles from the background are left. Successive times are independent. All times in this problem are in milliseconds.

From the observed time we must choose between $H_0$ and $H_1$. Two probabilities measure the quality of a rule:

| Probability | Its meaning |
| $P_F$, false alarm | choosing $H_1$ although the source is still there |
| $P_D$, detection | choosing $H_1$ when the source has indeed gone |

By the **Neyman-Pearson lemma** the best rule compares the **likelihood ratio** $\Lambda(x)=\frac{f_1(x)}{f_0(x)}$ with a threshold. As the threshold goes from 0 to infinity, the point $(P_F,P_D)$ draws the **ROC curve**.`], {},
    [r`$\Lambda = \frac13e^{2x/3}$ naik terhadap $x$. Semua aturan yang terbaik karena itu berbentuk: pilih $H_1$ kalau waktunya lebih lama dari sebuah ambang.`, r`$\Lambda = \frac13e^{2x/3}$ rises with $x$. So all the best rules have the form: choose $H_1$ if the time is longer than some threshold.`],
    part([r`Satu jeda diamati. Berapa ambang waktunya untuk $P_F = 5\%$, dalam ms?`, r`One gap is observed. What is the threshold on the time for $P_F = 5\%$, in ms?`], '', log(20), [r`Di bawah $H_0$ peluang sebuah jeda melebihi $t$ adalah $e^{-t}$. $e^{-t} = 0.05$ memberi $t=\ln20=3.00$ ms.`, r`Under $H_0$ the probability that a gap exceeds $t$ is $e^{-t}$. $e^{-t} = 0.05$ gives $t=\ln20=3.00$ ms.`]),
    part([r`Berapa persen $P_D$ dengan ambang itu?`, r`What is $P_D$ with that threshold, in percent?`], '%', 100 * 0.05 ** (1 / 3), [r`Di bawah $H_1$ peluangnya $e^{-t/3} = P_F^{1/3}=0.05^{1/3}=36.8\%$. Dari satu jeda saja sumber yang hilang jadi lebih sering terlewat daripada ditemukan.`, r`Under $H_1$ the probability is $e^{-t/3} = P_F^{1/3}=0.05^{1/3}=36.8\%$. So from a single gap a missing source is overlooked more often than it is found.`]),
    part([r`Berapa luas di bawah kurva ROC untuk satu jeda?`, r`What is the area under the ROC curve for one gap?`], '', 0.75, [r`Kurvanya $P_D=P_F^{1/3}$, jadi luasnya $\int_0^1p^{1/3}dp=\frac34$.

Luas ini sama dengan peluang bahwa jeda dari $H_1$ lebih lama daripada jeda dari $H_0$: $\frac3{1+3}$ ✓. Untuk menebak secara acak luasnya $\frac12$.`, r`The curve is $P_D=P_F^{1/3}$, so the area is $\int_0^1p^{1/3}dp=\frac34$.

This area equals the probability that a gap from $H_1$ is longer than one from $H_0$: $\frac3{1+3}$ ✓. For guessing at random the area is $\frac12$.`]),
    part([r`Sekarang jumlah dari **dua** jeda yang dipakai, dan $P_F$ tetap 5%. Berapa persen $P_D$?`, r`Now the sum of **two** gaps is used, and $P_F$ is still 5%. What is $P_D$, in percent?`], '%', 100 * exp(-T2 / 3) * (1 + T2 / 3), [r`Jumlah dua waktu eksponensial dengan rata-rata 1 melebihi $t$ dengan peluang $e^{-t}(1+t)$. Itu 0.05 untuk $t = 4.744$ ms.

Di bawah $H_1$ peluangnya $e^{-t/3}\left(1+\frac t3\right)=53\%$. Menunggu lebih lama membuat keputusannya jauh lebih baik.`, r`The sum of two exponential times of mean 1 exceeds $t$ with probability $e^{-t}(1+t)$. That is 0.05 for $t = 4.744$ ms.

Under $H_1$ the probability is $e^{-t/3}\left(1+\frac t3\right)=53\%$. Waiting longer makes the decision much better.`]),
    part([r`Kembali ke satu jeda. Di antara semua aturan, berapa nilai terkecil dari jumlah kedua peluang salahnya, $P_F+(1-P_D)$?`, r`Back to one gap. Among all rules, what is the smallest value of the sum of the two probabilities of error, $P_F+(1-P_D)$?`], '', 1 - 2 / (3 * sqrt(3)), [r`Jumlah itu terkecil kalau ambang untuk $\Lambda$ adalah 1: $\frac13e^{2x/3}=1$, jadi $x = 1.5\ln3=1.65$ ms. Di sana $P_F=3^{-3/2}$ dan $P_D=3^{-1/2}$.

$1-\left(3^{-1/2}-3^{-3/2}\right)=0.615$.`, r`The sum is smallest when the threshold for $\Lambda$ is 1: $\frac13e^{2x/3}=1$, so $x = 1.5\ln3=1.65$ ms. There $P_F=3^{-3/2}$ and $P_D=3^{-1/2}$.

$1-\left(3^{-1/2}-3^{-3/2}\right)=0.615$.`]),
    part([r`Sebelum ada pengamatan, peluang bahwa sumbernya sudah hilang 10%. Lalu satu jeda 4 ms teramati. Berapa persen peluangnya sekarang?`, r`Before any observation, the probability that the source has gone is 10%. Then one gap of 4 ms is observed. What is the probability now, in percent?`], '%', (100 * (0.1 / 3) * exp(-4 / 3)) / ((0.1 / 3) * exp(-4 / 3) + 0.9 * exp(-4)), [r`Perbandingan peluang awalnya $\frac{0.1}{0.9}=\frac19$. Kalikan dengan $\Lambda(4)=\frac13e^{8/3}=4.80$: menjadi $0.533$.

Peluangnya $\frac{0.533}{1.533}=34.8\%$. Jeda yang panjang itu mencurigakan, tetapi belum cukup untuk menyatakan sumbernya hilang.`, r`The odds beforehand are $\frac{0.1}{0.9}=\frac19$. Multiply by $\Lambda(4)=\frac13e^{8/3}=4.80$: they become $0.533$.

The probability is $\frac{0.533}{1.533}=34.8\%$. The long gap is suspicious, but not enough to say that the source has gone.`])),

  exam('in-x-radar', 'in-radar', 45, ['Pesawat di atas hujan', 'An aircraft over rain'],
    [r`Sebuah radar 3 GHz mengirim pulsa-pulsa dan mencari pesawat di gemanya. Setiap jarak yang bisa dibedakan disebut satu **sel**. Untuk setiap sel radar menghitung daya gemanya, dan menyatakan ada pesawat kalau daya itu melebihi sebuah ambang. Karena jumlah selnya sangat banyak, peluang alarm palsunya harus $P_F = 10^{-8}$ per sel. Kecepatan cahaya $c = 3\cdot10^8$ m/s.

Kuat gema dari pesawat berubah-ubah secara acak dari satu pengamatan ke pengamatan berikutnya: sasarannya **berkedip**. Untuk sasaran seperti ini, dengan derau Gauss, peluang menemukannya

$$P_D = P_F^{1/(1+\text{SNR})}$$

SNR adalah perbandingan daya rata-rata gema dan daya derau setelah semua pulsa digabungkan. Daya gema dari jarak $r$ sebanding dengan $\frac1{r^4}$.

Di pertanyaan 4 daya deraunya tidak diketahui. Radar menaksirnya dari rata-rata $M$ sel tetangga, lalu memakai $\alpha$ kali taksiran itu sebagai ambang. Maka $P_F=\left(1+\frac\alpha M\right)^{-M}$.

Di pertanyaan 5 beberapa pulsa digabungkan dengan bobot. Kalau pola gema sasarannya $\mathbf p$ dan kovariansi gangguannya $C$, SNR terbaik adalah $\mathbf p^TC^{-1}\mathbf p$.`, r`A 3 GHz radar sends pulses and looks for aircraft in their echoes. Every distance that can be told apart is called one **cell**. For each cell the radar computes the power of the echo, and declares an aircraft if that power exceeds a threshold. Because there are very many cells, the probability of a false alarm must be $P_F = 10^{-8}$ per cell. The speed of light is $c = 3\cdot10^8$ m/s.

The strength of the echo from an aircraft changes at random from one observation to the next: the target **flickers**. For such a target, in Gaussian noise, the probability of finding it is

$$P_D = P_F^{1/(1+\text{SNR})}$$

SNR is the ratio of the mean echo power to the noise power after all pulses are combined. The echo power from a distance $r$ is proportional to $\frac1{r^4}$.

In question 4 the noise power is unknown. The radar estimates it from the mean of $M$ neighbouring cells, and then uses $\alpha$ times that estimate as its threshold. Then $P_F=\left(1+\frac\alpha M\right)^{-M}$.

In question 5 several pulses are combined with weights. If the echo pattern of the target is $\mathbf p$ and the covariance of the disturbance $C$, the best SNR is $\mathbf p^TC^{-1}\mathbf p$.`], {},
    [r`Ambil logaritma dari rumus $P_D$: $1+\text{SNR}=\frac{\ln P_F}{\ln P_D}$.`, r`Take the logarithm of the formula for $P_D$: $1+\text{SNR}=\frac{\ln P_F}{\ln P_D}$.`],
    part([r`Berapa SNR yang dibutuhkan untuk $P_D = 80\%$?`, r`Which SNR is needed for $P_D = 80\%$?`], 'dB', dB(FLICKER), [r`$1+\text{SNR} = \frac{\ln10^{-8}}{\ln0.8} = 82.6$, jadi SNR $=81.6$, yaitu 19.1 dB. Sebanyak itu dibutuhkan karena sasarannya kadang hampir tidak memantulkan apa pun.`, r`$1+\text{SNR} = \frac{\ln10^{-8}}{\ln0.8} = 82.6$, so SNR $=81.6$, which is 19.1 dB. So much is needed because the target sometimes reflects almost nothing.`]),
    part([r`Gema dari 16 pulsa dijumlahkan sefase. Kuat gemanya tidak berubah selama 16 pulsa itu. Berapa SNR yang dibutuhkan **per pulsa**?`, r`The echoes of 16 pulses are added in phase. The strength of the echo does not change during those 16 pulses. Which SNR is needed **per pulse**?`], 'dB', dB(FLICKER / 16), [r`Sinyalnya bertambah 16 kali dan dayanya 256 kali, sedangkan daya deraunya 16 kali. SNR-nya naik 16 kali, yaitu 12 dB, jadi per pulsa cukup $19.1-12.0=7.1$ dB.`, r`The signal grows 16 times and its power 256 times, while the noise power grows 16 times. The SNR rises 16 times, which is 12 dB, so per pulse $19.1-12.0=7.1$ dB suffices.`]),
    part([r`Radar ini bisa menemukan pesawat itu sampai jarak 200 km. Daya pancarnya dilipatduakan. Berapa jangkauannya yang baru, dalam km?`, r`This radar can find that aircraft up to a distance of 200 km. Its transmitted power is doubled. What is the new range, in km?`], '', 200 * 2 ** 0.25, [r`Daya gemanya sebanding dengan $\frac P{r^4}$, jadi jangkauannya naik dengan faktor $2^{1/4}=1.19$: menjadi 238 km.`, r`The echo power is proportional to $\frac P{r^4}$, so the range grows by a factor $2^{1/4}=1.19$: it becomes 238 km.`]),
    part([r`Daya deraunya ditaksir dari $M=24$ sel tetangga. Berapa pengali $\alpha$ yang membuat $P_F$ tetap $10^{-8}$?`, r`The noise power is estimated from $M=24$ neighbouring cells. Which factor $\alpha$ keeps $P_F$ at $10^{-8}$?`], '', 24 * (10 ** (1 / 3) - 1), [r`$\alpha=M\left(P_F^{-1/M}-1\right)=24\left(10^{1/3}-1\right)=27.7$.

Kalau daya deraunya diketahui, pengalinya cukup $\ln10^8 = 18.4$. Selisihnya, 1.8 dB, adalah harga dari menaksir.`, r`$\alpha=M\left(P_F^{-1/M}-1\right)=24\left(10^{1/3}-1\right)=27.7$.

If the noise power were known, a factor of $\ln10^8 = 18.4$ would do. The difference, 1.8 dB, is the price of estimating.`]),
    part([r`Hujan juga memantulkan pulsa. Gemanya punya variansi 1, dan korelasinya $0.8^{|m|}$ untuk pulsa yang berjarak $m$. Sebuah pesawat memberi pola gema $\mathbf p=[1,-2,1]$ di tiga pulsa. Berapa SNR yang terbaik, sebagai perbandingan biasa dan bukan dB?`, r`Rain reflects the pulses too. Its echoes have variance 1, and their correlation is $0.8^{|m|}$ for pulses a distance $m$ apart. An aircraft gives the echo pattern $\mathbf p=[1,-2,1]$ over three pulses. What is the best SNR, as a plain ratio and not in dB?`], '', 14.96 / 0.36, [r`Balikan matriks kovariansinya

$$C^{-1} = \frac1{0.36}\begin{bmatrix}1&-0.8&0\\-0.8&1.64&-0.8\\0&-0.8&1\end{bmatrix}$$

Jadi $\mathbf p^TC^{-1}\mathbf p=\frac{1+1+4\cdot1.64+6.4}{0.36}=41.6$. Di derau putih dengan daya yang sama nilainya hanya $1+4+1=6$. Gema hujan berubah pelan, jadi ia bisa diramal dan dikurangkan.`, r`The inverse of the covariance matrix is

$$C^{-1} = \frac1{0.36}\begin{bmatrix}1&-0.8&0\\-0.8&1.64&-0.8\\0&-0.8&1\end{bmatrix}$$

So $\mathbf p^TC^{-1}\mathbf p=\frac{1+1+4\cdot1.64+6.4}{0.36}=41.6$. In white noise of the same power it would be only $1+4+1=6$. The echo of rain changes slowly, so it can be predicted and subtracted.`]),
    part([r`Pulsa dikirim setiap $T=0.5$ ms, dan kecepatan sasaran dibaca dari putaran fase gemanya dari pulsa ke pulsa. Berapa kecepatan terbesar, mendekat atau menjauh, yang bisa dibaca tanpa terlipat?`, r`The pulses are sent every $T=0.5$ ms, and the speed of the target is read from the phase turn of its echo from pulse to pulse. What is the largest speed, approaching or receding, that can be read without folding?`], 'm/s', 50, [r`Geseran Dopplernya $\frac{2v}\lambda$, dan itu harus di bawah separuh laju pulsa, $\frac1{2T}$. Dengan $\lambda=\frac c{f}=0.1$ m: $v<\frac\lambda{4T} = \frac{0.1}{0.002}=50$ m/s.

Pesawat terbang lebih cepat dari ini, jadi radar seperti ini memakai beberapa laju pulsa yang berbeda.`, r`The Doppler shift is $\frac{2v}\lambda$, and it must be below half the pulse rate, $\frac1{2T}$. With $\lambda=\frac c{f}=0.1$ m: $v<\frac\lambda{4T} = \frac{0.1}{0.002}=50$ m/s.

Aircraft fly faster than this, so such a radar uses several different pulse rates.`])),
];


export const INFER_OLYMPIAD = [
  exam('in-x-melingkar', 'in-korelasi', 60, ['Tanda yang melingkar', 'Signs around a circle'],
    [r`Bilangan $x_1,x_2,\dots,x_N$ masing-masing $+1$ atau $-1$. Kita menyusunnya melingkar, jadi setelah $x_N$ kembali ke $x_1$: $x_{N+1}=x_1$, $x_{N+2}=x_2$, dan seterusnya.

Soal aslinya: misalkan

$$x_1x_2x_3x_4+x_2x_3x_4x_5+\dots+x_Nx_1x_2x_3=0$$

Jumlah ini punya $N$ suku, dan setiap suku adalah hasil kali empat bilangan yang berurutan. Buktikan bahwa $N$ kelipatan 4. Buktinya ada di pembahasan (a).

**Hubungannya dengan bab ini.** Barisan seperti itu dipakai sebagai sinyal radar dan sebagai kode. Yang penting di sana adalah **autokorelasi melingkar**

$$r[m]=\sum_{i=1}^Nx_i\,x_{i+m}$$

Untuk $m=0$ nilainya selalu $N$. Untuk pergeseran lain kita ingin nilainya nol, supaya pantulan yang datang pada waktu yang berbeda tidak tertukar. Bagian (b) sampai (e) membahas barisan seperti itu dan kami tambahkan.`, r`The numbers $x_1,x_2,\dots,x_N$ are each $+1$ or $-1$. We arrange them in a circle, so after $x_N$ comes $x_1$ again: $x_{N+1}=x_1$, $x_{N+2}=x_2$, and so on.

The original problem: suppose that

$$x_1x_2x_3x_4+x_2x_3x_4x_5+\dots+x_Nx_1x_2x_3=0$$

This sum has $N$ terms, and every term is the product of four consecutive numbers. Prove that $N$ is a multiple of 4. The proof is in the solution of (a).

**The connection with this chapter.** Sequences of this kind are used as radar signals and as codes. What matters there is the **circular autocorrelation**

$$r[m]=\sum_{i=1}^Nx_i\,x_{i+m}$$

For $m=0$ it is always $N$. For other shifts we want it to be zero, so that echoes arriving at different times are not confused. Parts (b) to (e) deal with such sequences and were added by us.`],
    { source: { name: 'IMO Shortlist 1985, 11 (ditulis ulang; (b) sampai (e) ditambahkan)', url: 'https://prase.cz/kalva/short/soln/sh8511.html' } },
    [r`Kalikan semua suku di jumlah itu. Setiap $x_i$ muncul di empat suku, jadi hasil kalinya 1. Apa artinya untuk banyaknya suku yang bernilai $-1$?`, r`Multiply all terms of the sum. Every $x_i$ appears in four terms, so the product is 1. What does this say about the number of terms equal to $-1$?`],
    part([r`Buktikan pernyataan soal aslinya. Lalu cari $N$ terkecil yang benar-benar punya barisan dengan jumlah nol itu.`, r`Prove the statement of the original problem. Then find the smallest $N$ that really has a sequence with this sum equal to zero.`], '', 8, [r`**Bukti.** Setiap suku $+1$ atau $-1$. Jumlahnya nol, jadi tepat separuhnya $-1$. Maka $N$ genap, dan banyaknya suku $-1$ adalah $\frac N2$.

Kalikan semua suku. Setiap $x_i$ ada di tepat empat suku, jadi di hasil kalinya muncul $x_i^4=1$. Hasil kali seluruhnya 1. Itu berarti banyaknya suku $-1$ genap. Jadi $\frac N2$ genap, dan $N$ kelipatan 4. $\blacksquare$

**Yang terkecil.** Untuk $N=4$ keempat sukunya sama, yaitu $x_1x_2x_3x_4$, jadi jumlahnya $\pm4$. Untuk $N=8$ ambil $x=(-1,1,1,1,1,1,1,1)$. Tepat empat dari delapan hasil kali memuat $x_1$ dan bernilai $-1$, jadi jumlahnya nol. Jawabannya 8.`, r`**Proof.** Every term is $+1$ or $-1$. The sum is zero, so exactly half of them are $-1$. Hence $N$ is even, and the number of terms $-1$ is $\frac N2$.

Multiply all terms. Every $x_i$ is in exactly four terms, so in the product it appears as $x_i^4=1$. The whole product is 1. This means that the number of terms $-1$ is even. So $\frac N2$ is even, and $N$ is a multiple of 4. $\blacksquare$

**The smallest.** For $N=4$ all four terms are equal to $x_1x_2x_3x_4$, so the sum is $\pm4$. For $N=8$ take $x=(-1,1,1,1,1,1,1,1)$. Exactly four of the eight products contain $x_1$ and equal $-1$, so the sum is zero. The answer is 8.`], 0),
    part([r`Dari semua barisan sepanjang $N=8$, berapa banyak yang punya $r[1]=0$?`, r`Of all sequences of length $N=8$, how many have $r[1]=0$?`], '', 140, [r`Hasil kali $x_ix_{i+1}$ bernilai $-1$ kalau tandanya berganti di antara kedua tetangga itu. Supaya jumlah delapan hasil kali nol, tandanya harus berganti di tepat 4 dari 8 sambungan. Ada $\binom84=70$ cara memilih sambungannya.

Di sekeliling lingkaran banyaknya pergantian harus genap, karena kita kembali ke tanda semula. Empat memang genap, jadi semua pilihan itu mungkin. Tanda $x_1$ bebas, jadi ada $2\cdot70=140$ barisan.`, r`The product $x_ix_{i+1}$ is $-1$ if the sign changes between the two neighbours. For the sum of the eight products to be zero, the sign must change at exactly 4 of the 8 joints. There are $\binom84=70$ ways to choose the joints.

Around a circle the number of changes must be even, since we return to the first sign. Four is even, so all these choices are possible. The sign of $x_1$ is free, so there are $2\cdot70=140$ sequences.`], 0),
    part([r`Berapa banyak barisan sepanjang $N=12$ yang punya $r[1]=0$?`, r`How many sequences of length $N=12$ have $r[1]=0$?`], '', 1848, [r`Sekarang diperlukan 6 pergantian di 12 sambungan. Enam genap, jadi banyaknya $2\binom{12}6=2\cdot924=1848$.

Untuk $N=6$ diperlukan 3 pergantian. Itu ganjil, jadi tidak ada barisan seperti itu. Umumnya $r[1]=0$ hanya mungkin kalau $N$ kelipatan 4.`, r`Now 6 changes at 12 joints are needed. Six is even, so the number is $2\binom{12}6=2\cdot924=1848$.

For $N=6$ it would take 3 changes. This is odd, so there is no such sequence. In general $r[1]=0$ is possible only if $N$ is a multiple of 4.`], 0),
    part([r`Sebuah barisan disebut **sempurna** kalau $r[m]=0$ untuk semua $m=1,2,\dots,N-1$. Berapa banyak barisan sempurna yang panjangnya 4?`, r`A sequence is called **perfect** if $r[m]=0$ for all $m=1,2,\dots,N-1$. How many perfect sequences of length 4 are there?`], '', 8, [r`Tulis $S=x_1+\dots+x_N$. Uraikan kuadratnya: setiap pasangan $x_ix_j$ masuk ke satu $r[m]$, jadi

$$S^2=\sum_{m=0}^{N-1}r[m]=N$$

Untuk $N=4$ berarti $S=\pm2$, jadi tepat satu bilangan punya tanda yang berbeda dari tiga lainnya. Ada 4 tempat untuk bilangan itu dan 2 pilihan tanda, jadi 8 barisan. Semuanya memang sempurna. Contohnya $(-1,1,1,1)$: $r[1]=-1+1+1-1=0$, $r[2]=-1+1-1+1=0$, dan $r[3]=r[1]=0$.`, r`Write $S=x_1+\dots+x_N$. Expand its square: every pair $x_ix_j$ belongs to one $r[m]$, so

$$S^2=\sum_{m=0}^{N-1}r[m]=N$$

For $N=4$ this means $S=\pm2$, so exactly one number has a sign different from the other three. There are 4 places for this number and 2 choices of sign, so 8 sequences. All of them are perfect. For example $(-1,1,1,1)$: $r[1]=-1+1+1-1=0$, $r[2]=-1+1-1+1=0$, and $r[3]=r[1]=0$.`], 0),
    part([r`Sebuah barisan sempurna memerlukan $N$ yang kelipatan 4 dan sekaligus kuadrat sempurna. Berapa banyak $N$ di bawah 200 yang memenuhi kedua syarat itu?`, r`A perfect sequence needs an $N$ that is a multiple of 4 and a perfect square at the same time. How many $N$ below 200 satisfy both conditions?`], '', 7, [r`Syarat pertama berasal dari (c), dan syarat kedua dari $S^2=N$ di (d). Sebuah kuadrat adalah kelipatan 4 kalau akarnya genap: $2^2,4^2,\dots,14^2$, yaitu 4, 16, 36, 64, 100, 144, dan 196. Jadi ada 7.

Kedua syarat ini perlu, tetapi tidak cukup. Sampai sekarang orang hanya menemukan barisan sempurna dengan panjang 4, dan diduga memang tidak ada yang lain. Karena itu radar memakai barisan dengan $\lvert r[m]\rvert\le1$, yang banyak tersedia.`, r`The first condition comes from (c), and the second from $S^2=N$ in (d). A square is a multiple of 4 if its root is even: $2^2,4^2,\dots,14^2$, which are 4, 16, 36, 64, 100, 144 and 196. So there are 7.

The two conditions are necessary but not sufficient. So far only perfect sequences of length 4 have been found, and it is conjectured that there are no others. That is why radars use sequences with $\lvert r[m]\rvert\le1$, of which there are many.`], 0)),
];
