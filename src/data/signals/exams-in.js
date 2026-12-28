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
    [r`Sinyal $y$ punya $R_y[m] = 0.9^{|m|}$. Yang terukur $x = y+v$ dengan $v$ putih bervarians 1 yang bebas dari $y$.`, r`A signal $y$ has $R_y[m] = 0.9^{|m|}$. The measurement is $x = y+v$ with $v$ white of variance 1, independent of $y$.`], {},
    [r`Nonkausal: $\frac1{2\pi}\int\frac{d\omega}{A-B\cos\omega} = \frac1{\sqrt{A^2-B^2}}$. Kausal: cari ramalan tunak $P^-$.`, r`Noncausal: $\frac1{2\pi}\int\frac{d\omega}{A-B\cos\omega} = \frac1{\sqrt{A^2-B^2}}$. Causal: find the steady prediction error $P^-$.`],
    part([r`MSE kalau cuma $x[n]$ yang dipakai?`, r`The MSE when only $x[n]$ is used?`], '', 0.5, [r`$\frac{1\cdot1}{1+1}$.`, r`$\frac{1\cdot1}{1+1}$.`]),
    part([r`MSE filter Wiener kausal?`, r`The MSE of the causal Wiener filter?`], '', sqrt(0.19) / (1 + sqrt(0.19)), [r`$P^- = 0.81\frac{P^-}{P^-+1}+0.19$ menjadi $(P^-)^2 = 0.19$. MSE $= \frac{P^-}{P^-+1}$.`, r`$P^- = 0.81\frac{P^-}{P^-+1}+0.19$ becomes $(P^-)^2 = 0.19$. MSE $= \frac{P^-}{P^-+1}$.`]),
    part([r`Kutub filter kausal itu?`, r`The pole of that causal filter?`], '', 0.9 / (1 + sqrt(0.19)), [r`$a(1-K)$ dengan $K = 0.304$.`, r`$a(1-K)$ with $K = 0.304$.`]),
    part([r`MSE kalau masa depan juga boleh dipakai?`, r`The MSE when the future may be used as well?`], '', 0.19 / sqrt(0.76), [r`$\frac1{2\pi}\int\frac{0.19}{0.19+1.81-1.8\cos\omega}d\omega = \frac{0.19}{\sqrt{4-3.24}}$.`, r`$\frac1{2\pi}\int\frac{0.19}{0.19+1.81-1.8\cos\omega}d\omega = \frac{0.19}{\sqrt{4-3.24}}$.`]),
    part([r`Varians $\hat y$ dari filter nonkausal itu?`, r`The variance of $\hat y$ from that noncausal filter?`], '', 1 - 0.19 / sqrt(0.76), [r`$\operatorname{var}(y)-\text{MSE}$: tebakan terbaik selalu lebih kalem dari aslinya.`, r`$\operatorname{var}(y)-\text{MSE}$: the best guess is always calmer than the original.`]),
    part([r`Foto kabur: di suatu frekuensi kaburannya $G = 0.1$, $S_y = 4$, $S_v = 0.01$. Penguatan filter Wienernya?`, r`A blurred photo: at some frequency the blur is $G = 0.1$, $S_y = 4$, $S_v = 0.01$. The gain of its Wiener filter?`], '', 8, [r`$\frac{GS_y}{G^2S_y+S_v} = \frac{0.4}{0.05}$, bukan $\frac1G = 10$.`, r`$\frac{GS_y}{G^2S_y+S_v} = \frac{0.4}{0.05}$, not $\frac1G = 10$.`])),
  exam('in-x-kalman', 'in-kalman', 50, ['Melacak yang nggak stabil', 'Tracking the unstable'],
    [r`$x[n+1] = 1.2\,x[n]+w[n]$, $y[n] = x[n]+v[n]$, dengan $\operatorname{var}(w) = 0.5$ dan $\operatorname{var}(v) = 1$.`, r`$x[n+1] = 1.2\,x[n]+w[n]$, $y[n] = x[n]+v[n]$, with $\operatorname{var}(w) = 0.5$ and $\operatorname{var}(v) = 1$.`], {},
    [r`$K = \frac{P^-}{P^-+1}$ dan $P^-\leftarrow1.44(1-K)P^-+0.5$.`, r`$K = \frac{P^-}{P^-+1}$ and $P^-\leftarrow1.44(1-K)P^-+0.5$.`],
    part([r`Awalnya $\hat x^-[0] = 0$ dengan varians 10. Terukur $y[0] = 4$. Tebakan $\hat x[0]$?`, r`At first $\hat x^-[0] = 0$ with variance 10. The reading is $y[0] = 4$. The guess $\hat x[0]$?`], '', 40 / 11, [r`$K = \frac{10}{11}$: hampir seluruhnya percaya pengukuran.`, r`$K = \frac{10}{11}$: nearly full trust in the measurement.`]),
    part([r`Lalu $y[1] = 5$. Tebakan $\hat x[1]$?`, r`Then $y[1] = 5$. The guess $\hat x[1]$?`], '', 48 / 11 + (1.44 * (10 / 11) + 0.5) / (1.44 * (10 / 11) + 1.5) * (5 - 48 / 11), [r`Ramalan 4.364 dengan $P^- = 1.44\cdot0.909+0.5 = 1.809$, jadi $K = 0.644$ dan inovasinya 0.636.`, r`The prediction is 4.364 with $P^- = 1.44\cdot0.909+0.5 = 1.809$, so $K = 0.644$ and the innovation is 0.636.`], 0.005),
    part([r`$P^-$ dalam keadaan tunak?`, r`The steady $P^-$?`], '', PRIOR, [r`$P^2-0.94P-0.5 = 0$. Keadaannya meledak, galatnya nggak.`, r`$P^2-0.94P-0.5 = 0$. The state blows up, the error does not.`]),
    part([r`Galat awal meluruh sebagai $\lambda^n$. $\lambda$ dalam keadaan tunak?`, r`An initial error decays like $\lambda^n$. The steady $\lambda$?`], '', 1.2 / (PRIOR + 1), [r`$1.2(1-K)$.`, r`$1.2(1-K)$.`]),
    part([r`Kalau $w = 0$ (sistemnya persis), $P^-$ tunak yang bukan nol?`, r`If $w = 0$ (the system is exact), the nonzero steady $P^-$?`], '', 0.44, [r`$P = 1.44\frac P{P+1}$: $P = a^2-1$. Untuk $|a|<1$ galatnya habis ke nol, di sini nggak pernah.`, r`$P = 1.44\frac P{P+1}$: $P = a^2-1$. For $|a|<1$ the error dies out, here it never does.`]),
    part([r`Pengukurannya kadang hilang. Paling sedikit berapa persen yang harus sampai supaya rata-rata $P^-$ nggak meledak?`, r`Measurements sometimes get lost. At least what percentage must arrive to keep the average $P^-$ from blowing up?`], '%', 100 * (1 - 1 / 1.44), [r`$a^2(1-p)<1$.`, r`$a^2(1-p)<1$.`])),
  exam('in-x-lpc', 'in-prediksi', 40, ['Satu orde lagi', 'One more order'],
    [r`Sepotong suara punya autokorelasi $R = 1,\ 0.9,\ 0.7,\ 0.5$.`, r`A piece of sound has the autocorrelation $R = 1,\ 0.9,\ 0.7,\ 0.5$.`], {},
    [r`Jalankan rekursi Levinson: $k$ berikutnya adalah yang belum terjelaskan dibagi galat sekarang.`, r`Run Levinson's recursion: the next $k$ is what is still unexplained divided by the present error.`],
    part([r`$k_2$?`, r`$k_2$?`], '', K2, [r`$\frac{0.7-0.9\cdot0.9}{0.19}$.`, r`$\frac{0.7-0.9\cdot0.9}{0.19}$.`]),
    part([r`$a_1$ prediktor orde 2?`, r`$a_1$ of the order-2 predictor?`], '', A1, [r`$0.9-k_2\cdot0.9$.`, r`$0.9-k_2\cdot0.9$.`]),
    part([r`Galat orde 3, $E_3$?`, r`The order-3 error, $E_3$?`], '', E3, [r`$E_2 = 0.19(1-k_2^2) = 0.1263$, $k_3 = 0.2083$.`, r`$E_2 = 0.19(1-k_2^2) = 0.1263$, $k_3 = 0.2083$.`]),
    part([r`Berapa bit per sampel yang dihemat (perkiraan $\frac12\log_2$ nisbah varians)?`, r`How many bits per sample does it save (the estimate $\frac12\log_2$ of the variance ratio)?`], '', 0.5 * log2(1 / E3), [r`$\frac12\log_2\frac1{E_3}$.`, r`$\frac12\log_2\frac1{E_3}$.`]),
    part([r`Dengan tiga nilai pertama tetap, selebar apa rentang $R[3]$ yang mungkin?`, r`With the first three values fixed, how wide is the range of possible $R[3]$?`], '', 2 * E2, [r`$|k_3|\le1$ memberi $R[3] = \text{ramalan}\pm E_2$. Makin gampang diramal, makin sempit masa depannya.`, r`$|k_3|\le1$ gives $R[3] = \text{prediction}\pm E_2$. The easier to predict, the narrower the future.`]),
    part([r`Untuk $x[n] = \cos\left(\frac\pi5n+\Theta\right)$, berapa $a_1$ prediktor orde 2 yang sempurna?`, r`For $x[n] = \cos\left(\frac\pi5n+\Theta\right)$, what is $a_1$ of the perfect order-2 predictor?`], '', 2 * cos(PI / 5), [r`$\cos(n\omega) = 2\cos\omega\cos((n-1)\omega)-\cos((n-2)\omega)$. Hasilnya rasio emas.`, r`$\cos(n\omega) = 2\cos\omega\cos((n-1)\omega)-\cos((n-2)\omega)$. It is the golden ratio.`])),
];

export const INFER_DECIDE_EXAMS = [
  exam('in-x-spektrum', 'in-periodogram', 45, ['Dengung di gedung konser', 'A hum in the concert hall'],
    [r`Rekaman 30 detik di 48 kHz dipakai untuk menaksir spektrum derau ruangan. Anggap deraunya Gauss.`, r`A 30-second recording at 48 kHz is used to estimate the spectrum of a hall's noise. Take the noise to be Gaussian.`], {},
    [r`Satu titik periodogram dibagi nilai sebenarnya adalah eksponensial berrata-rata 1.`, r`One periodogram point divided by its true value is exponential with mean 1.`],
    part([r`Bartlett dengan ketajaman 10 Hz. Berapa persen simpangannya?`, r`Bartlett with a resolution of 10 Hz. The spread, in percent?`], '%', 100 / sqrt(300), [r`Potongan 4800 sampel, 300 buah.`, r`Pieces of 4800 samples, 300 of them.`]),
    part([r`Potongan yang sama, sekarang jendela Hann dan tumpang tindih separuh. Simpangannya?`, r`The same pieces, now with a Hann window and half overlap. The spread?`], '%', 100 * sqrt(0.5278 / 300), [r`Tetangganya berkorelasi $\frac1{36}$: variansnya $\frac{0.528}K$.`, r`Neighbours have correlation $\frac1{36}$: the variance is $\frac{0.528}K$.`]),
    part([r`**Satu** periodogram. Peluang sebuah titiknya kurang dari sepersepuluh nilai sebenarnya, dalam persen?`, r`A **single** periodogram. The chance, in percent, that a point is below a tenth of the true value?`], '%', 100 * (1 - exp(-0.1)), [r`$1-e^{-0.1}$. Lembah palsu itu biasa.`, r`$1-e^{-0.1}$. False valleys are common.`]),
    part([r`Kamu mencari dengung murni di 2048 titik periodogram derau putih bervarians 1. Ambang (kali rata-rata) supaya peluang salah temu 0.1%?`, r`You look for a pure hum among 2048 periodogram points of white noise of variance 1. The threshold (times the mean) for a 0.1% chance of a false find?`], '', LINE, [r`$2048e^{-T} = 0.001$.`, r`$2048e^{-T} = 0.001$.`]),
    part([r`Periodogram itu dibuat dari 4096 sampel. Amplitudo dengung (tepat di titik DFT) yang puncaknya setinggi ambang itu?`, r`That periodogram comes from 4096 samples. The amplitude of a hum (right on a DFT point) whose peak equals that threshold?`], '', sqrt((4 * LINE) / 4096), [r`$\frac{NA^2}4 = T$.`, r`$\frac{NA^2}4 = T$.`]),
    part([r`Bias: derau dengan $R[m] = 0.9^{|m|}$ dan potongan cuma 16 sampel tanpa jendela. Berapa kali nilai sebenarnya rata-rata periodogram di $\omega = \pi$?`, r`Bias: noise with $R[m] = 0.9^{|m|}$ and pieces of only 16 samples, no window. How many times the true value is the average periodogram at $\omega = \pi$?`], '', BLUR / (0.19 / 3.61), [r`$\sum\left(1-\frac{|m|}{16}\right)0.9^{|m|}(-1)^m$ dibagi $S(\pi) = \frac{0.19}{3.61}$. Yang berlebih itu bocoran dari puncak di nol.`, r`$\sum\left(1-\frac{|m|}{16}\right)0.9^{|m|}(-1)^m$ over $S(\pi) = \frac{0.19}{3.61}$. The excess leaks in from the peak at zero.`])),
  exam('in-x-uji', 'in-uji', 45, ['Menunggu lebih lama', 'Waiting longer'],
    [r`Waktu antara dua klik detektor eksponensial, berrata-rata 1 ms kalau ada sumber ($H_0$) dan 3 ms kalau sumbernya hilang ($H_1$).`, r`The time between two clicks of a detector is exponential, with mean 1 ms when a source is present ($H_0$) and 3 ms when it has gone ($H_1$).`], {},
    [r`$\Lambda = \frac13e^{2x/3}$ naik terhadap $x$ (dalam ms), jadi semua aturan terbaik adalah ambang di waktunya.`, r`$\Lambda = \frac13e^{2x/3}$ rises with $x$ (in ms), so every best rule is a threshold on the time.`],
    part([r`Ambang untuk $P_F = 5\%$, dalam ms?`, r`The threshold for $P_F = 5\%$, in ms?`], '', log(20), [r`$e^{-x} = 0.05$.`, r`$e^{-x} = 0.05$.`]),
    part([r`$P_D$-nya, dalam persen?`, r`Its $P_D$, in percent?`], '%', 100 * 0.05 ** (1 / 3), [r`$e^{-x/3} = P_F^{1/3}$.`, r`$e^{-x/3} = P_F^{1/3}$.`]),
    part([r`Luas di bawah kurva ROC?`, r`The area under the ROC curve?`], '', 0.75, [r`$\int_0^1p^{1/3}dp$, atau $P(X_1>X_0) = \frac3{1+3}$.`, r`$\int_0^1p^{1/3}dp$, or $P(X_1>X_0) = \frac3{1+3}$.`]),
    part([r`Sekarang jumlah **dua** jeda yang dipakai, $P_F$ tetap 5%. $P_D$, dalam persen?`, r`Now the sum of **two** gaps is used, with $P_F$ still 5%. $P_D$, in percent?`], '%', 100 * exp(-T2 / 3) * (1 + T2 / 3), [r`$e^{-t}(1+t) = 0.05$ memberi $t = 4.744$, lalu $e^{-t/3}\left(1+\frac t3\right)$.`, r`$e^{-t}(1+t) = 0.05$ gives $t = 4.744$, then $e^{-t/3}\left(1+\frac t3\right)$.`]),
    part([r`Satu jeda. Nilai terkecil $P_F+(1-P_D)$ di antara semua aturan?`, r`One gap. The smallest $P_F+(1-P_D)$ among all rules?`], '', 1 - 2 / (3 * sqrt(3)), [r`$\Lambda = 1$ di $x = 1.5\ln3$: $1-(3^{-1/2}-3^{-3/2})$.`, r`$\Lambda = 1$ at $x = 1.5\ln3$: $1-(3^{-1/2}-3^{-3/2})$.`]),
    part([r`Peluang awal sumbernya hilang 10%. Satu jeda 4 ms teramati. Peluangnya sekarang, dalam persen?`, r`The prior chance that the source has gone is 10%. One gap of 4 ms is seen. The chance now, in percent?`], '%', (100 * (0.1 / 3) * exp(-4 / 3)) / ((0.1 / 3) * exp(-4 / 3) + 0.9 * exp(-4)), [r`Nisbah $\frac19\cdot\frac13e^{8/3} = 0.533$.`, r`Odds $\frac19\cdot\frac13e^{8/3} = 0.533$.`])),
  exam('in-x-radar', 'in-radar', 45, ['Pesawat di atas hujan', 'An aircraft over rain'],
    [r`Sebuah radar 3 GHz mengejar sasaran yang berkedip. Alarm palsunya harus $P_F = 10^{-8}$ per sel. $c = 3\cdot10^8$ m/s.`, r`A 3 GHz radar follows a flickering target. Its false alarm rate must be $P_F = 10^{-8}$ per cell. $c = 3\cdot10^8$ m/s.`], {},
    [r`$P_D = P_F^{1/(1+\text{SNR})}$, daya gema $\propto\frac1{r^4}$, dan $\text{SNR} = \mathbf p^TC^{-1}\mathbf p$.`, r`$P_D = P_F^{1/(1+\text{SNR})}$, echo power $\propto\frac1{r^4}$, and $\text{SNR} = \mathbf p^TC^{-1}\mathbf p$.`],
    part([r`SNR yang perlu untuk $P_D = 80\%$?`, r`The SNR needed for $P_D = 80\%$?`], 'dB', dB(FLICKER), [r`$1+s = \frac{\ln10^{-8}}{\ln0.8} = 82.6$.`, r`$1+s = \frac{\ln10^{-8}}{\ln0.8} = 82.6$.`]),
    part([r`16 pulsa dijumlahkan sefase (sasarannya tetap selama itu). SNR **per pulsa** yang perlu?`, r`16 pulses are added in phase (the target stays the same meanwhile). The SNR needed **per pulse**?`], 'dB', dB(FLICKER / 16), [r`SNR naik 16 kali: kurangi 12 dB.`, r`The SNR grows 16 times: 12 dB less.`]),
    part([r`Radar ini mencapai 200 km. Daya pancarnya dilipatduakan. Jangkauan barunya, dalam km?`, r`This radar reaches 200 km. Its power is doubled. The new range, in km?`], '', 200 * 2 ** 0.25, [r`$2^{1/4}$.`, r`$2^{1/4}$.`]),
    part([r`Daya deraunya ditaksir dari 24 sel tetangga. Pengali ambang $\alpha$ supaya $P_F$ tetap $10^{-8}$?`, r`The noise power is estimated from 24 neighbouring cells. The threshold factor $\alpha$ that keeps $P_F$ at $10^{-8}$?`], '', 24 * (10 ** (1 / 3) - 1), [r`$M\left(P_F^{-1/M}-1\right)$, lawan $\ln10^8 = 18.4$ kalau dayanya diketahui.`, r`$M\left(P_F^{-1/M}-1\right)$, against $\ln10^8 = 18.4$ if the power were known.`]),
    part([r`Gema hujan bervarians 1 dan berkorelasi $0.8^{|m|}$ antarpulsa. Pola gema sasarannya $[1,-2,1]$. SNR terbaik (nisbah biasa, bukan dB)?`, r`Rain echoes have variance 1 and correlation $0.8^{|m|}$ from pulse to pulse. The target echoes as $[1,-2,1]$. The best SNR (a plain ratio, not dB)?`], '', 14.96 / 0.36, [r`$C^{-1} = \frac1{0.36}\begin{bmatrix}1&-0.8&0\\-0.8&1.64&-0.8\\0&-0.8&1\end{bmatrix}$: $\frac{1+1+4\cdot1.64+6.4}{0.36}$. Kalau deraunya putih, cuma 6.`, r`$C^{-1} = \frac1{0.36}\begin{bmatrix}1&-0.8&0\\-0.8&1.64&-0.8\\0&-0.8&1\end{bmatrix}$: $\frac{1+1+4\cdot1.64+6.4}{0.36}$. In white noise it would be only 6.`]),
    part([r`Pulsa dikirim tiap 0.5 ms. Kecepatan terbesar yang terbaca tanpa terlipat?`, r`Pulses go out every 0.5 ms. The greatest speed read without folding?`], 'm/s', 50, [r`$\frac\lambda{4T} = \frac{0.1}{0.002}$.`, r`$\frac\lambda{4T} = \frac{0.1}{0.002}$.`])),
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
