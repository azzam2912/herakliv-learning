// Exam and olympiad problems on differential equations; format in ../circuits/exam.js. tests/ode.test.js works out every answer another way.
import { exam, part, r } from '../circuits/exam.js';

const { PI, acos, acosh, atan, atan2, cos, cosh, exp, log, sin, sinh, sqrt, tan } = Math;
const D = PI / 180;
const putnam = (year) => ({ source: { name: `Putnam ${year}`, url: `https://kskedlaya.org/putnam-archive/${year}.pdf` } });
const V = 0.4 ** (2 / 3); // where the salt in the draining tank peaks, as a fraction of the full tank
const agm = (k) => { let [a, b] = [1, sqrt(1 - k * k)]; for (let i = 0; i < 8; i++) [a, b] = [(a + b) / 2, sqrt(a * b)]; return 1 / a; }; // period of a pendulum over that of small swings

const FIRST = [
  exam('pd-x-arah', 'pd-arah', 35, ['Pagar, cabang, dan ledakan', 'Fences, branches and blow-ups'],
    [r`Sebuah **persamaan diferensial** orde satu, $y'=f(x,y)$, memberi kemiringan solusinya di setiap titik bidang. **Syarat awal** $y(x_0)=y_0$ memilih satu solusi, tetapi hanya kalau $f$ cukup mulus.

Teorema keberadaan dan ketunggalan memerlukan bahwa $f$ **Lipschitz** dalam $y$: ada bilangan $L$ dengan $\lvert f(x,y_1)-f(x,y_2)\rvert\le L\lvert y_1-y_2\rvert$. Maka solusinya ada dan hanya satu. Selisih dua solusi lalu tumbuh paling cepat dengan faktor $e^{L\lvert x-x_0\rvert}$. Itulah batas Grönwall.

Bukti teorema itu memakai **iterasi Picard**. Kita mulai dari $y_0(x)=y(x_0)$, lalu menghitung

$$y_{n+1}(x)=y(x_0)+\int_{x_0}^xf\left(s,y_n(s)\right)ds$$

berulang kali. Bagian (a) dan (b) memakai persamaan yang sama, dan yang lain berdiri sendiri.`, r`A first order **differential equation**, $y'=f(x,y)$, gives the slope of its solution at every point of the plane. An **initial condition** $y(x_0)=y_0$ picks one solution, but only if $f$ is smooth enough.

The theorem of existence and uniqueness needs $f$ to be **Lipschitz** in $y$: there is a number $L$ with $\lvert f(x,y_1)-f(x,y_2)\rvert\le L\lvert y_1-y_2\rvert$. Then there is one solution and only one. The difference of two solutions then grows at most by the factor $e^{L\lvert x-x_0\rvert}$. That is Grönwall's bound.

The proof of that theorem uses **Picard's iteration**. We start from $y_0(x)=y(x_0)$, and compute

$$y_{n+1}(x)=y(x_0)+\int_{x_0}^xf\left(s,y_n(s)\right)ds$$

again and again. Parts (a) and (b) use the same equation, and the others stand on their own.`], {},
    [r`Untuk (a), coba polinom berderajat dua dengan koefisien yang belum diketahui. Untuk (c), ingat bahwa solusinya boleh diam di 0 dulu.`, r`For (a), try a polynomial of degree two with unknown coefficients. For (c), remember that the solution may rest at 0 first.`],
    part([r`Persamaan $y'=y-x^2$ punya tepat satu solusi yang berupa polinom. Berapa nilainya di $x=1$?`, r`The equation $y'=y-x^2$ has exactly one solution that is a polynomial. What is its value at $x=1$?`], '', 5, [r`Coba $y=ax^2+bx+c$. Maka $2ax+b=(a-1)x^2+bx+c$, jadi $a=1$, $b=2a=2$, dan $c=b=2$. Solusinya $y=x^2+2x+2$, dan $y(1)=5$.`, r`Try $y=ax^2+bx+c$. Then $2ax+b=(a-1)x^2+bx+c$, so $a=1$, $b=2a=2$ and $c=b=2$. The solution is $y=x^2+2x+2$, and $y(1)=5$.`], 0),
    part([r`Berapa $y(2)$ untuk solusi persamaan yang sama dengan $y(0)=1$?`, r`What is $y(2)$ for the solution of the same equation with $y(0)=1$?`], '', 10 - exp(2), [r`Semua solusi adalah $y=x^2+2x+2+Ce^x$, karena selisih dua solusi memenuhi $u'=u$. Dari $y(0)=1$ kita dapat $C=-1$. Jadi $y(2)=10-e^2=2.61$.

Solusi ini mulai sedikit di bawah polinomnya, dan karena itu akhirnya jatuh ke $-\infty$. Polinom itu bekerja seperti pagar di antara dua jenis solusi.`, r`All solutions are $y=x^2+2x+2+Ce^x$, because the difference of two solutions satisfies $u'=u$. From $y(0)=1$ we get $C=-1$. So $y(2)=10-e^2=2.61$.

This solution starts a little below the polynomial, and therefore falls to $-\infty$ in the end. The polynomial acts like a fence between two kinds of solutions.`]),
    part([r`Sebuah solusi dari $y'=3y^{2/3}$ memenuhi $y(0)=0$ dan $y(5)=8$. Sampai nilai $x$ yang mana ia tetap di 0?`, r`A solution of $y'=3y^{2/3}$ satisfies $y(0)=0$ and $y(5)=8$. Up to which value of $x$ does it stay at 0?`], '', 3, [r`Solusi yang tidak nol adalah $y=(x-c)^3$. Karena $y=0$ juga sebuah solusi, keduanya boleh disambung di $x=c$. Dari $(5-c)^3=8$ kita dapat $c=3$.

Syarat $y(0)=0$ saja tidak menentukan $c$. Ketunggalannya gagal karena $y^{2/3}$ tidak Lipschitz di $y=0$.`, r`The nonzero solutions are $y=(x-c)^3$. Because $y=0$ is a solution as well, the two may be joined at $x=c$. From $(5-c)^3=8$ we get $c=3$.

The condition $y(0)=0$ alone does not fix $c$. Uniqueness fails because $y^{2/3}$ is not Lipschitz at $y=0$.`], 0),
    part([r`Solusi dari $y'=1+y^2$ dengan $y(0)=1$ menjadi tak hingga di sebuah nilai $x>0$. Yang mana?`, r`The solution of $y'=1+y^2$ with $y(0)=1$ becomes infinite at some $x>0$. Which one?`], '', PI / 4, [r`Pisahkan peubahnya: $\frac{dy}{1+y^2}=dx$, jadi $\arctan y=x+\frac\pi4$, dan $y=\tan\left(x+\frac\pi4\right)$. Tangen itu meledak saat $x+\frac\pi4=\frac\pi2$, jadi di $x=\frac\pi4=0.785$.`, r`Separate the variables: $\frac{dy}{1+y^2}=dx$, so $\arctan y=x+\frac\pi4$, and $y=\tan\left(x+\frac\pi4\right)$. That tangent blows up when $x+\frac\pi4=\frac\pi2$, so at $x=\frac\pi4=0.785$.`]),
    part([r`Fungsi $f$ Lipschitz dengan $L=3$. Dua solusi mulai dari nilai yang berselisih $10^{-4}$. Berapa batas Grönwall untuk selisihnya setelah $x$ bertambah 2?`, r`The function $f$ is Lipschitz with $L=3$. Two solutions start from values that differ by $10^{-4}$. What is Grönwall's bound on their difference after $x$ has grown by 2?`], '', 1e-4 * exp(6), [r`$10^{-4}\cdot e^{3\cdot2}=10^{-4}e^6=0.0403$. Jadi kesalahan kecil di awal bisa tumbuh 400 kali, tetapi tidak lebih.`, r`$10^{-4}\cdot e^{3\cdot2}=10^{-4}e^6=0.0403$. So a small initial error can grow 400 times, but no more.`]),
    part([r`Kita pakai iterasi Picard untuk $y'=y$ dengan $y(0)=1$, mulai dari $y_0=1$. Berapa $y_3(1)$?`, r`We use Picard's iteration for $y'=y$ with $y(0)=1$, starting from $y_0=1$. What is $y_3(1)$?`], '', 8 / 3, [r`Setiap langkah mengintegralkan yang sebelumnya dan menambahkan 1: $y_1=1+x$, $y_2=1+x+\frac{x^2}2$, dan $y_3=1+x+\frac{x^2}2+\frac{x^3}6$. Di $x=1$ itu $1+1+\frac12+\frac16=\frac83$.

Iterasinya membangun deret Taylor dari $e^x$, satu suku setiap langkah.`, r`Every step integrates the previous one and adds 1: $y_1=1+x$, $y_2=1+x+\frac{x^2}2$ and $y_3=1+x+\frac{x^2}2+\frac{x^3}6$. At $x=1$ that is $1+1+\frac12+\frac16=\frac83$.

The iteration builds the Taylor series of $e^x$, one term per step.`])),

  exam('pd-x-numerik', 'pd-numerik', 35, ['Tiga metode, satu persamaan', 'Three methods, one equation'],
    [r`Kebanyakan persamaan diferensial $y'=f(t,y)$ tidak punya solusi dengan rumus. Komputer lalu maju dalam langkah kecil $h$. Tiga metode dari babnya:

**Euler** memakai kemiringan di awal langkah: $y_{n+1}=y_n+h\,f(t_n,y_n)$.

**Titik tengah** memakai $k_1=f(t_n,y_n)$ untuk menaksir titik di tengah, lalu melangkah dengan kemiringan di sana: $k_2=f\left(t_n+\frac h2,\,y_n+\frac h2k_1\right)$ dan $y_{n+1}=y_n+hk_2$.

**RK4** memakai empat kemiringan. $k_1$ dan $k_2$ seperti di atas, $k_3=f\left(t_n+\frac h2,\,y_n+\frac h2k_2\right)$, $k_4=f(t_n+h,\,y_n+hk_3)$, dan

$$y_{n+1}=y_n+\frac h6(k_1+2k_2+2k_3+k_4)$$

Sebuah metode punya **orde** $p$ kalau galatnya sebanding dengan $h^p$. Bagian (a) sampai (c) memakai $y'=-2ty$ dengan $y(0)=1$, yang solusi tepatnya $y=e^{-t^2}$. Yang lain berdiri sendiri.`, r`Most differential equations $y'=f(t,y)$ have no solution by formula. A computer then moves forward in small steps $h$. Three methods from the chapter:

**Euler** uses the slope at the start of the step: $y_{n+1}=y_n+h\,f(t_n,y_n)$.

**Midpoint** uses $k_1=f(t_n,y_n)$ to estimate the point in the middle, and then steps with the slope there: $k_2=f\left(t_n+\frac h2,\,y_n+\frac h2k_1\right)$ and $y_{n+1}=y_n+hk_2$.

**RK4** uses four slopes. $k_1$ and $k_2$ are as above, $k_3=f\left(t_n+\frac h2,\,y_n+\frac h2k_2\right)$, $k_4=f(t_n+h,\,y_n+hk_3)$, and

$$y_{n+1}=y_n+\frac h6(k_1+2k_2+2k_3+k_4)$$

A method has **order** $p$ if its error is proportional to $h^p$. Parts (a) to (c) use $y'=-2ty$ with $y(0)=1$, whose exact solution is $y=e^{-t^2}$. The others stand on their own.`], {},
    [r`Di $k_2$, $k_3$, dan $k_4$ bukan hanya $y$ yang berubah, tetapi juga $t$.`, r`In $k_2$, $k_3$ and $k_4$ not only $y$ changes, but $t$ as well.`],
    part([r`Berapa taksiran untuk $y(0.5)$ dengan dua langkah Euler sebesar $h=0.25$?`, r`What is the estimate of $y(0.5)$ after two Euler steps of $h=0.25$?`], '', 0.875, [r`Di $t=0$ kemiringannya 0, jadi $y_1=1$. Di $t=0.25$ kemiringannya $-2\cdot0.25\cdot1=-0.5$, jadi $y_2=1-0.25\cdot0.5=0.875$. Nilai yang tepat $e^{-0.25}=0.7788$.`, r`At $t=0$ the slope is 0, so $y_1=1$. At $t=0.25$ the slope is $-2\cdot0.25\cdot1=-0.5$, so $y_2=1-0.25\cdot0.5=0.875$. The exact value is $e^{-0.25}=0.7788$.`], 0),
    part([r`Berapa taksiran untuk $y(0.5)$ dengan satu langkah titik tengah sebesar $h=0.5$?`, r`What is the estimate of $y(0.5)$ after one midpoint step of $h=0.5$?`], '', 0.75, [r`$k_1=0$, dan $k_2=-2\cdot0.25\cdot1=-0.5$. Jadi $y=1-0.5\cdot0.5=0.75$. Ini memakai dua kemiringan, sama seperti Euler di bagian (a), tetapi hasilnya lebih dekat.`, r`$k_1=0$, and $k_2=-2\cdot0.25\cdot1=-0.5$. So $y=1-0.5\cdot0.5=0.75$. This uses two slopes, just like Euler in part (a), but the result is closer.`], 0),
    part([r`Berapa nilai mutlak dari **galat** di $y(0.5)$ dengan satu langkah RK4 sebesar $h=0.5$?`, r`What is the absolute value of the **error** in $y(0.5)$ after one RK4 step of $h=0.5$?`], '', exp(-0.25) - (1 - 2.65625 / 12), [r`Keempat kemiringannya:

$$k_1=0,\quad k_2=-0.5,\quad k_3=-2\cdot0.25\cdot0.875=-0.4375,\quad k_4=-2\cdot0.5\cdot0.78125=-0.78125$$

Jadi $y=1-\frac{0.5}6\cdot2.65625=0.778646$. Nilai yang tepat $0.778801$, dan galatnya hanya $1.55\cdot10^{-4}$.`, r`The four slopes are

$$k_1=0,\quad k_2=-0.5,\quad k_3=-2\cdot0.25\cdot0.875=-0.4375,\quad k_4=-2\cdot0.5\cdot0.78125=-0.78125$$

So $y=1-\frac{0.5}6\cdot2.65625=0.778646$. The exact value is $0.778801$, and the error is only $1.55\cdot10^{-4}$.`], 0.004),
    part([r`Untuk $y'=\lambda y$ satu langkah RK4 mengalikan $y$ dengan $R(z)=1+z+\frac{z^2}2+\frac{z^3}6+\frac{z^4}{24}$, dengan $z=\lambda h$. Metodenya **stabil** kalau $\lvert R(z)\rvert\le1$. Berapa langkah terbesar yang stabil untuk $y'=-400(y-\cos t)$?`, r`For $y'=\lambda y$ one RK4 step multiplies $y$ by $R(z)=1+z+\frac{z^2}2+\frac{z^3}6+\frac{z^4}{24}$, with $z=\lambda h$. The method is **stable** if $\lvert R(z)\rvert\le1$. What is the largest stable step for $y'=-400(y-\cos t)$?`], 's', 2.785293563 / 400, [r`Selisih ke solusi yang lambat memenuhi $u'=-400u$, jadi $\lambda=-400$. Untuk $z$ negatif $R(z)=1$ tercapai di $z=-2.785$, dan di luar itu galatnya tumbuh. Jadi $h=\frac{2.785}{400}=6.96$ ms.

Solusinya sendiri mengikuti $\cos t$ yang lambat. Langkahnya tetap harus sekecil ini, dan persamaan seperti itu disebut **kaku**.`, r`The difference from the slow solution satisfies $u'=-400u$, so $\lambda=-400$. For negative $z$, $R(z)=1$ is reached at $z=-2.785$, and beyond it the error grows. So $h=\frac{2.785}{400}=6.96$ ms.

The solution itself follows the slow $\cos t$. The step must still be this small, and such an equation is called **stiff**.`]),
    part([r`Sebuah metode punya galat $3.2\cdot10^{-3}$ dengan $h=0.1$, dan $2.0\cdot10^{-4}$ dengan $h=0.05$. Berapa ordenya?`, r`A method has an error of $3.2\cdot10^{-3}$ with $h=0.1$, and $2.0\cdot10^{-4}$ with $h=0.05$. What is its order?`], '', 4, [r`Setengah langkah membuat galatnya 16 kali lebih kecil. Dengan galat sebanding $h^p$ berlaku $2^p=16$, jadi $p=4$.`, r`Half the step makes the error 16 times smaller. With an error proportional to $h^p$ we have $2^p=16$, so $p=4$.`], 0),
    part([r`Metode **lompat katak** untuk getaran $x''=-\omega^2x$ adalah $x_{n+1}-2x_n+x_{n-1}=-\omega^2h^2x_n$. Ia memberi getaran dengan frekuensi yang sedikit salah. Berapa frekuensi hasilnya dibagi $\omega$, kalau $\omega h=1$?`, r`The **leapfrog** method for the vibration $x''=-\omega^2x$ is $x_{n+1}-2x_n+x_{n-1}=-\omega^2h^2x_n$. It gives a vibration with a slightly wrong frequency. What is the resulting frequency divided by $\omega$, if $\omega h=1$?`], '', PI / 3, [r`Masukkan $x_n=\cos(\omega'hn)$. Karena $x_{n+1}+x_{n-1}=2\cos(\omega'h)\,x_n$, kita dapat $2\cos(\omega'h)-2=-\omega^2h^2=-1$, jadi $\cos(\omega'h)=\frac12$ dan $\omega'h=\frac\pi3$.

Frekuensinya 1.047 kali terlalu besar. Urutannya $1,\frac12,-\frac12,-1,\dots$ berulang setiap enam langkah, dan amplitudonya tidak pernah tumbuh atau meluruh.`, r`Insert $x_n=\cos(\omega'hn)$. Because $x_{n+1}+x_{n-1}=2\cos(\omega'h)\,x_n$, we get $2\cos(\omega'h)-2=-\omega^2h^2=-1$, so $\cos(\omega'h)=\frac12$ and $\omega'h=\frac\pi3$.

The frequency is too high by a factor of 1.047. The sequence $1,\frac12,-\frac12,-1,\dots$ repeats every six steps, and its amplitude never grows or decays.`])),

  exam('pd-x-linear', 'pd-linear', 40, ['Tangki yang dikuras', 'A draining tank'],
    [r`Persamaan linear orde satu, $y'+p(t)\,y=q(t)$, diselesaikan dengan **faktor integrasi** $\mu=e^{\int p\,dt}$. Setelah dikalikan dengan $\mu$ ruas kirinya menjadi satu turunan, $(\mu y)'=\mu q$. Cara lain: solusi umumnya adalah satu solusi khusus ditambah kelipatan dari solusi untuk $q=0$.

**Untuk bagian (a) dan (b).** Sebuah tangki berisi 200 L air murni. Mulai dari $t=0$ air garam dengan 20 g garam per liter masuk dengan 3 L/menit. Isinya selalu tercampur rata, dan campurannya keluar dengan 5 L/menit. Jadi volumenya $V=200-2t$, dan tangkinya kosong setelah 100 menit. $y(t)$ adalah massa garam di dalam tangki, dalam gram, dan $t$ dalam menit.

Bagian (c), (d), dan (e) berdiri sendiri.`, r`The linear equation of first order, $y'+p(t)\,y=q(t)$, is solved with the **integrating factor** $\mu=e^{\int p\,dt}$. After multiplying by $\mu$ the left side becomes a single derivative, $(\mu y)'=\mu q$. Another way: the general solution is one particular solution plus a multiple of the solution for $q=0$.

**For parts (a) and (b).** A tank holds 200 L of pure water. From $t=0$ on, brine with 20 g of salt per litre flows in at 3 L/min. The contents are always well mixed, and the mixture flows out at 5 L/min. So the volume is $V=200-2t$, and the tank is empty after 100 minutes. $y(t)$ is the mass of salt in the tank, in grams, and $t$ is in minutes.

Parts (c), (d) and (e) stand on their own.`], {},
    [r`Garam yang keluar per menit adalah 5 L kali konsentrasinya, $\frac yV$. Tangki dengan konsentrasi 20 g/L akan tetap seperti itu, jadi $y=20V$ adalah solusi khusus.`, r`The salt that leaves per minute is 5 L times the concentration, $\frac yV$. A tank with the concentration 20 g/L would keep it, so $y=20V$ is a particular solution.`],
    part([r`Berapa gram garam yang ada di dalam tangki setelah 50 menit?`, r`How many grams of salt are in the tank after 50 minutes?`], '', 20 * (100 - 200 * 0.5 ** 2.5), [r`Persamaannya $y'=60-\frac{5y}V$. Tulis sebagai fungsi dari $V$, dengan $\frac{dV}{dt}=-2$. Persamaan tanpa ruas kanan menjadi $\frac{dy}{dV}=\frac{5y}{2V}$, dengan solusi $V^{5/2}$. Jadi

$$y=20V+CV^{5/2}$$

Dari $y=0$ di $V=200$ kita dapat

$$y=20\left(V-200\left(\frac V{200}\right)^{5/2}\right)$$

Setelah 50 menit $V=100$, dan $y=20(100-35.36)=1293$ g.`, r`The equation is $y'=60-\frac{5y}V$. Write it as a function of $V$, with $\frac{dV}{dt}=-2$. The equation without a right-hand side becomes $\frac{dy}{dV}=\frac{5y}{2V}$, with the solution $V^{5/2}$. So

$$y=20V+CV^{5/2}$$

From $y=0$ at $V=200$ we get

$$y=20\left(V-200\left(\frac V{200}\right)^{5/2}\right)$$

After 50 minutes $V=100$, and $y=20(100-35.36)=1293$ g.`]),
    part([r`Setelah berapa menit garam di dalam tangki paling banyak?`, r`After how many minutes is there most salt in the tank?`], '', 100 * (1 - V), [r`$\frac{dy}{dV}=20\left(1-\frac52\left(\frac V{200}\right)^{3/2}\right)=0$ memberi $\left(\frac V{200}\right)^{3/2}=\frac25$, jadi $V=108.6$ L. Itu terjadi di $t=\frac{200-108.6}2=45.7$ menit.`, r`$\frac{dy}{dV}=20\left(1-\frac52\left(\frac V{200}\right)^{3/2}\right)=0$ gives $\left(\frac V{200}\right)^{3/2}=\frac25$, so $V=108.6$ L. That happens at $t=\frac{200-108.6}2=45.7$ minutes.`]),
    part([r`Berapa $y(2)$ kalau $ty'+2y=4t^2$ dan $y(1)=2$?`, r`What is $y(2)$ if $ty'+2y=4t^2$ and $y(1)=2$?`], '', 4.25, [r`Bagi dengan $t$: $y'+\frac2ty=4t$. Faktor integrasinya $t^2$, jadi $(t^2y)'=4t^3$ dan $t^2y=t^4+C$. Dari $y(1)=2$ kita dapat $C=1$. Jadi $y(2)=\frac{16+1}4=4.25$.`, r`Divide by $t$: $y'+\frac2ty=4t$. The integrating factor is $t^2$, so $(t^2y)'=4t^3$ and $t^2y=t^4+C$. From $y(1)=2$ we get $C=1$. So $y(2)=\frac{16+1}4=4.25$.`], 0),
    part([r`Sebuah benda dengan suhu 37 °C ditinggalkan di ruangan dengan suhu 21 °C. Menurut hukum pendinginan Newton laju pendinginannya sebanding dengan selisih suhu ke ruangan. Jam 23.00 suhunya 30 °C, dan jam 24.00 suhunya 28 °C. Berapa jam sebelum 23.00 benda itu ditinggalkan?`, r`An object at 37 °C is left in a room at 21 °C. By Newton's law of cooling, the rate of cooling is proportional to the temperature difference to the room. At 23:00 its temperature is 30 °C, and at 24:00 it is 28 °C. How many hours before 23:00 was the object left there?`], '', log(16 / 9) / log(9 / 7), [r`Selisihnya meluruh seperti $e^{-kt}$. Di antara 23.00 dan 24.00 ia turun dari 9 ke 7, jadi $k=\ln\frac97=0.251$ per jam. Untuk turun dari 16 ke 9 perlu

$$t=\frac{\ln(16/9)}k=2.29\text{ jam}$$`, r`The difference decays like $e^{-kt}$. Between 23:00 and 24:00 it falls from 9 to 7, so $k=\ln\frac97=0.251$ per hour. Falling from 16 to 9 takes

$$t=\frac{\ln(16/9)}k=2.29\text{ hours}$$`]),
    part([r`Persamaan $y'-2y=-10\cos t$ punya tepat satu solusi yang tetap terbatas untuk semua $t\ge0$. Berapa $y(0)$ untuk solusi itu?`, r`The equation $y'-2y=-10\cos t$ has exactly one solution that stays bounded for all $t\ge0$. What is $y(0)$ for that solution?`], '', 4, [r`Solusi umumnya memuat $Ce^{2t}$, yang tumbuh tanpa batas kecuali kalau $C=0$. Yang tersisa adalah solusi yang berayun. Dengan $\cos t=\operatorname{Re}e^{it}$

$$\operatorname{Re}\frac{-10e^{it}}{i-2}=\operatorname{Re}\left((4+2i)e^{it}\right)=4\cos t-2\sin t$$

Jadi $y(0)=4$.`, r`The general solution contains $Ce^{2t}$, which grows without bound unless $C=0$. What is left is the oscillating solution. With $\cos t=\operatorname{Re}e^{it}$

$$\operatorname{Re}\frac{-10e^{it}}{i-2}=\operatorname{Re}\left((4+2i)e^{it}\right)=4\cos t-2\sin t$$

So $y(0)=4$.`])),

  exam('pd-x-fasor', 'pd-fasor', 30, ['Pakai satu pembagian', 'Use one division'],
    [r`Menurut rumus Euler $e^{i\theta}=\cos\theta+i\sin\theta$. Jadi setiap getaran $A\cos(\omega t-\phi)$ adalah bagian real dari $Ae^{-i\phi}e^{i\omega t}$. Bilangan kompleks $Ae^{-i\phi}$ disebut **fasor**, dan ia memuat amplitudo serta fasenya sekaligus.

Keuntungannya: turunan dari $e^{i\omega t}$ hanyalah perkalian dengan $i\omega$. Persamaan diferensial untuk getaran yang tunak lalu menjadi satu pembagian bilangan kompleks. **Tunak** berarti setelah pengaruh keadaan awalnya hilang.

Kelima bagian berdiri sendiri. Masing-masing selesai dalam beberapa baris kalau ditulis dengan eksponensial.`, r`By Euler's formula $e^{i\theta}=\cos\theta+i\sin\theta$. So every oscillation $A\cos(\omega t-\phi)$ is the real part of $Ae^{-i\phi}e^{i\omega t}$. The complex number $Ae^{-i\phi}$ is called a **phasor**, and it holds the amplitude and the phase at once.

The gain: the derivative of $e^{i\omega t}$ is just a multiplication by $i\omega$. The differential equation for a steady oscillation then becomes one division of complex numbers. **Steady** means after the influence of the initial state has died out.

The five parts stand on their own. Each takes a few lines when written with exponentials.`], {},
    [r`Tulis setiap jawaban sebagai bagian real dari sesuatu yang kompleks. Untuk jumlah beberapa fasor pakai deret geometri.`, r`Write every answer as the real part of something complex. For a sum of several phasors use the geometric series.`],
    part([r`Di $t>0$ yang mana $8\cos t+15\sin t$ mencapai maksimumnya untuk pertama kali?`, r`At which $t>0$ does $8\cos t+15\sin t$ reach its maximum for the first time?`], '', atan(15 / 8), [r`$8\cos t+15\sin t=\operatorname{Re}\left((8-15i)e^{it}\right)=17\cos(t-\phi)$ dengan $\tan\phi=\frac{15}8$. Maksimumnya, 17, tercapai di $t=\phi=\arctan\frac{15}8=1.08$.`, r`$8\cos t+15\sin t=\operatorname{Re}\left((8-15i)e^{it}\right)=17\cos(t-\phi)$ with $\tan\phi=\frac{15}8$. The maximum, 17, is reached at $t=\phi=\arctan\frac{15}8=1.08$.`]),
    part([r`Berapa amplitudo dari solusi tunak $y'+3y=13\cos2t$?`, r`What is the amplitude of the steady solution of $y'+3y=13\cos2t$?`], '', sqrt(13), [r`Dengan $y=\operatorname{Re}Ye^{2it}$ persamaannya menjadi $(2i+3)Y=13$. Jadi $\lvert Y\rvert=\frac{13}{\lvert3+2i\rvert}=\frac{13}{\sqrt{13}}=\sqrt{13}=3.61$.`, r`With $y=\operatorname{Re}Ye^{2it}$ the equation becomes $(2i+3)Y=13$. So $\lvert Y\rvert=\frac{13}{\lvert3+2i\rvert}=\frac{13}{\sqrt{13}}=\sqrt{13}=3.61$.`]),
    part([r`Hitung $\int_0^\infty e^{-2t}\cos3t\,dt$ tanpa integral parsial.`, r`Compute $\int_0^\infty e^{-2t}\cos3t\,dt$ without integration by parts.`], '', 2 / 13, [r`Integralnya bagian real dari $\int_0^\infty e^{(-2+3i)t}\,dt=\frac1{2-3i}=\frac{2+3i}{13}$. Jadi hasilnya $\frac2{13}=0.154$.`, r`The integral is the real part of $\int_0^\infty e^{(-2+3i)t}\,dt=\frac1{2-3i}=\frac{2+3i}{13}$. So the result is $\frac2{13}=0.154$.`]),
    part([r`Berapa jumlah deret $1+\frac1{4!}+\frac1{8!}+\frac1{12!}+\dots$?`, r`What is the sum of the series $1+\frac1{4!}+\frac1{8!}+\frac1{12!}+\dots$?`], '', (cosh(1) + cos(1)) / 2, [r`Rata-rata dari $e^t$, $e^{it}$, $e^{-t}$, dan $e^{-it}$ hanya menyimpan suku dengan pangkat kelipatan empat, karena $1+i^k+(-1)^k+(-i)^k$ nol untuk $k$ yang lain. Rata-rata itu $\frac12(\cosh t+\cos t)$, dan di $t=1$ nilainya 1.0417.`, r`The mean of $e^t$, $e^{it}$, $e^{-t}$ and $e^{-it}$ keeps only the terms whose power is a multiple of four, because $1+i^k+(-1)^k+(-i)^k$ is zero for any other $k$. That mean is $\frac12(\cosh t+\cos t)$, and at $t=1$ its value is 1.0417.`], 0.001),
    part([r`Lima antena memancarkan sinyal yang sama kuat dengan fase yang bergeser: $\cos(\omega t-30°k)$ untuk $k=0,1,2,3,4$. Berapa amplitudo dari jumlahnya?`, r`Five antennas send signals of equal strength with shifted phases: $\cos(\omega t-30°k)$ for $k=0,1,2,3,4$. What is the amplitude of their sum?`], '', sin(75 * D) / sin(15 * D), [r`Jumlah fasornya deret geometri dengan pembanding $e^{-30°i}$:

$$\left\lvert\frac{1-e^{-150°i}}{1-e^{-30°i}}\right\rvert=\frac{\sin75°}{\sin15°}=3.73,$$

karena $\lvert1-e^{-i\alpha}\rvert=2\sin\frac\alpha2$. Kalau semua fasenya sama, amplitudonya 5.`, r`The sum of the phasors is a geometric series with ratio $e^{-30°i}$:

$$\left\lvert\frac{1-e^{-150°i}}{1-e^{-30°i}}\right\rvert=\frac{\sin75°}{\sin15°}=3.73,$$

because $\lvert1-e^{-i\alpha}\rvert=2\sin\frac\alpha2$. If all phases were equal, the amplitude would be 5.`])),

  exam('pd-x-otonom', 'pd-otonom', 40, ['Danau yang dipancing', 'A lake that is fished'],
    [r`Persamaan $y'=f(y)$ disebut **otonom**, karena waktu tidak muncul di ruas kanannya. Titik dengan $f(y)=0$ disebut **setimbang**: populasi yang mulai di sana tetap di sana. Setimbang itu **stabil** kalau $f'(y)<0$, karena populasi di dekatnya lalu kembali ke sana.

Banyaknya ikan $y$ di sebuah danau memenuhi

$$y'=0.8y\left(1-\frac y{500}\right)-h,$$

dengan waktu dalam tahun. Suku yang pertama adalah pertumbuhan **logistik**. Untuk $y$ yang kecil ikannya bertambah 80% per tahun, dan danaunya cukup untuk 500 ekor. Bilangan $h$ adalah banyaknya ikan yang diambil per tahun.

Bagian (a) sampai (d) tentang danau ini. Bagian (e) tentang seorang penerjun, dengan $g=9.8$ m/s².`, r`An equation $y'=f(y)$ is called **autonomous**, because time does not appear on its right-hand side. A point with $f(y)=0$ is an **equilibrium**: a population that starts there stays there. The equilibrium is **stable** if $f'(y)<0$, because populations near it then return to it.

The number $y$ of fish in a lake satisfies

$$y'=0.8y\left(1-\frac y{500}\right)-h,$$

with time in years. The first term is **logistic** growth. For small $y$ the fish increase by 80% per year, and the lake has room for 500 of them. The number $h$ is how many fish are taken out per year.

Parts (a) to (d) are about this lake. Part (e) is about a skydiver, with $g=9.8$ m/s².`], {},
    [r`Kalau ada dua setimbang $p$ dan $q$, tulis $f(y)=-\frac{0.8}{500}(y-p)(y-q)$ dan pakai pecahan parsial. Kalau tidak ada, lengkapi kuadratnya, dan integralnya menjadi $\arctan$.`, r`If there are two equilibria $p$ and $q$, write $f(y)=-\frac{0.8}{500}(y-p)(y-q)$ and use partial fractions. If there is none, complete the square, and the integral becomes an $\arctan$.`],
    part([r`Berapa $h$ terbesar yang masih memungkinkan sebuah setimbang?`, r`What is the largest $h$ that still allows an equilibrium?`], '', 100, [r`Pertumbuhan logistiknya paling besar di $y=250$, dengan nilai $0.8\cdot250\cdot\frac12=100$ ekor per tahun. Kalau lebih dari itu diambil, $y'$ negatif untuk semua $y$, dan ikannya pasti habis.`, r`The logistic growth is largest at $y=250$, with the value $0.8\cdot250\cdot\frac12=100$ fish per year. If more is taken, $y'$ is negative for every $y$, and the fish are sure to run out.`], 0),
    part([r`Untuk $h=64$, berapa ikan di setimbang yang stabil?`, r`For $h=64$, how many fish are there in the stable equilibrium?`], '', 400, [r`$f(y)=0$ menjadi $y^2-500y+40\,000=0$, dengan akar 100 dan 400. Di 400 berlaku $f'(y)=0.8\left(1-\frac{2y}{500}\right)=-0.48<0$, jadi setimbang ini stabil. Setimbang di 100 tidak stabil: di bawahnya ikannya habis.`, r`$f(y)=0$ becomes $y^2-500y+40\,000=0$, with the roots 100 and 400. At 400 we have $f'(y)=0.8\left(1-\frac{2y}{500}\right)=-0.48<0$, so this equilibrium is stable. The one at 100 is unstable: below it the fish die out.`], 0),
    part([r`Untuk $h=64$ danaunya mulai dengan 250 ekor. Berapa tahun sampai ada 370 ekor?`, r`For $h=64$ the lake starts with 250 fish. How many years until there are 370?`], '', log(9) / 0.48, [r`Pecahan parsial memberi bahwa $z=\frac{y-100}{400-y}$ tumbuh secara eksponensial dengan laju $\frac{0.8}{500}\cdot(400-100)=0.48$ per tahun.

Di awal $z=\frac{150}{150}=1$, dan di akhir $z=\frac{270}{30}=9$. Jadi $t=\frac{\ln9}{0.48}=4.58$ tahun.`, r`Partial fractions show that $z=\frac{y-100}{400-y}$ grows exponentially at the rate $\frac{0.8}{500}\cdot(400-100)=0.48$ per year.

At the start $z=\frac{150}{150}=1$, and at the end $z=\frac{270}{30}=9$. So $t=\frac{\ln9}{0.48}=4.58$ years.`]),
    part([r`Untuk $h=125$ danaunya mulai dengan 500 ekor. Berapa tahun sampai ikannya habis?`, r`For $h=125$ the lake starts with 500 fish. How many years until there are none left?`], '', 10 * atan(2), [r`Dengan $u=y-250$ persamaannya menjadi $u'=-(0.0016u^2+25)$, dan $u$ turun dari 250 ke $-250$. Jadi

$$T=\int_{-250}^{250}\frac{du}{0.0016u^2+25}=\frac2{\sqrt{0.0016\cdot25}}\arctan\left(250\sqrt{\frac{0.0016}{25}}\right)=10\arctan2=11.1$$

Penurunannya paling lambat di dekat 250 ekor, dan itu mudah terlihat seperti sebuah setimbang.`, r`With $u=y-250$ the equation becomes $u'=-(0.0016u^2+25)$, and $u$ falls from 250 to $-250$. So

$$T=\int_{-250}^{250}\frac{du}{0.0016u^2+25}=\frac2{\sqrt{0.0016\cdot25}}\arctan\left(250\sqrt{\frac{0.0016}{25}}\right)=10\arctan2=11.1$$

The decline is slowest near 250 fish, and there it is easily mistaken for an equilibrium.`]),
    part([r`Seorang penerjun membuka parasutnya saat kecepatannya 50 m/s. Gaya hambatnya sebanding dengan $v^2$, dan dengan parasut kecepatan akhirnya 5 m/s. Berapa detik sampai kecepatannya turun ke 6 m/s?`, r`A skydiver opens the parachute at a speed of 50 m/s. The drag force is proportional to $v^2$, and with the parachute the terminal speed is 5 m/s. How many seconds until the speed has fallen to 6 m/s?`], '', (5 / 9.8) * 0.5 * (log(11) - log(11 / 9)), [r`Persamaannya $v'=g\left(1-\frac{v^2}{25}\right)$, karena gayanya seimbang di $v=5$. Dengan $x=\frac v5$ pecahan parsial memberi

$$t=\frac5g\cdot\frac12\left[\ln\frac{x+1}{x-1}\right]_{x=10}^{x=1.2}=0.510\cdot\frac12\left(\ln11-\ln\frac{11}9\right)=0.561$$

Hampir seluruh kecepatannya hilang dalam setengah detik. Karena itu parasut sungguhan dibuat supaya membuka perlahan.`, r`The equation is $v'=g\left(1-\frac{v^2}{25}\right)$, because the forces balance at $v=5$. With $x=\frac v5$ partial fractions give

$$t=\frac5g\cdot\frac12\left[\ln\frac{x+1}{x-1}\right]_{x=10}^{x=1.2}=0.510\cdot\frac12\left(\ln11-\ln\frac{11}9\right)=0.561$$

Nearly all of the speed is gone in half a second. That is why real parachutes are made to open slowly.`])),
];


const SECOND = [
  exam('pd-x-homogen', 'pd-homogen', 35, ['Suspensi mobil', 'A car suspension'],
    [r`Persamaan orde dua dengan koefisien tetap, $my''+cy'+ky=0$, menggambarkan massa $m$ di sebuah pegas dengan konstanta $k$ dan peredam dengan konstanta $c$. Masukkan $y=e^{st}$, dan kita dapat **persamaan karakteristik** $ms^2+cs+k=0$. Akar-akarnya menentukan bentuk geraknya.

Tulis $\omega_0=\sqrt{\frac km}$ untuk frekuensi sudut tanpa redaman, dan $\zeta=\frac c{2\sqrt{km}}$ untuk **rasio redaman**. Untuk $\zeta<1$ massanya berayun dengan $\omega_d=\omega_0\sqrt{1-\zeta^2}$ sambil meluruh seperti $e^{-\zeta\omega_0t}$. Untuk $\zeta=1$ redamannya **kritis**, dan untuk $\zeta>1$ massanya merayap kembali tanpa berayun.

**Untuk bagian (a) dan (b).** Seperempat dari sebuah mobil punya massa 300 kg, dan bertumpu di sebuah pegas dengan $k=30\,000$ N/m. $y$ diukur dari titik setimbangnya. Bagian (c), (d), dan (e) berdiri sendiri.`, r`The second order equation with constant coefficients, $my''+cy'+ky=0$, describes a mass $m$ on a spring of constant $k$ and a damper of constant $c$. Insert $y=e^{st}$, and we get the **characteristic equation** $ms^2+cs+k=0$. Its roots decide the shape of the motion.

Write $\omega_0=\sqrt{\frac km}$ for the angular frequency without damping, and $\zeta=\frac c{2\sqrt{km}}$ for the **damping ratio**. For $\zeta<1$ the mass oscillates with $\omega_d=\omega_0\sqrt{1-\zeta^2}$ while decaying like $e^{-\zeta\omega_0t}$. For $\zeta=1$ the damping is **critical**, and for $\zeta>1$ the mass creeps back without oscillating.

**For parts (a) and (b).** A quarter of a car has a mass of 300 kg, and rests on a spring with $k=30\,000$ N/m. $y$ is measured from its equilibrium. Parts (c), (d) and (e) stand on their own.`], {},
    [r`$\omega_0=10$ rad/s. Setelah dilepas dari keadaan diam, simpangan terbesar di sisi yang lain terjadi setengah putaran $\omega_d$ kemudian.`, r`$\omega_0=10$ rad/s. After a release from rest, the largest displacement on the other side comes half a turn of $\omega_d$ later.`],
    part([r`Berapa konstanta peredam $c$ untuk redaman yang kritis, dalam N·s/m?`, r`What is the damper constant $c$ for critical damping, in N·s/m?`], '', 6000, [r`$\zeta=1$ berarti $c=2\sqrt{km}=2\sqrt{30\,000\cdot300}=6000$.`, r`$\zeta=1$ means $c=2\sqrt{km}=2\sqrt{30\,000\cdot300}=6000$.`], 0),
    part([r`Peredamnya sekarang $c=3600$ N·s/m. Mobilnya ditekan 5 cm dan dilepas dari keadaan diam. Sejauh berapa cm ia melewati titik setimbangnya ke sisi yang lain?`, r`The damper now has $c=3600$ N·s/m. The car is pushed down by 5 cm and released from rest. By how many cm does it swing past its equilibrium to the other side?`], '', 5 * exp((-6 * PI) / 8), [r`$\zeta=\frac{3600}{6000}=0.6$, jadi $\zeta\omega_0=6$ per detik dan $\omega_d=10\cdot0.8=8$ rad/s.

Kecepatannya nol lagi setelah setengah putaran, di $t=\frac\pi8$. Simpangannya saat itu $5e^{-6\pi/8}=0.474$ cm. Orang di dalam mobil hampir tidak merasakannya.`, r`$\zeta=\frac{3600}{6000}=0.6$, so $\zeta\omega_0=6$ per second and $\omega_d=10\cdot0.8=8$ rad/s.

The speed is zero again after half a turn, at $t=\frac\pi8$. The displacement is then $5e^{-6\pi/8}=0.474$ cm. The people in the car hardly feel it.`]),
    part([r`Berapa $y(1)$ kalau $y''+5y'+6y=0$, $y(0)=1$, dan $y'(0)=0$?`, r`What is $y(1)$ if $y''+5y'+6y=0$, $y(0)=1$ and $y'(0)=0$?`], '', 3 * exp(-2) - 2 * exp(-3), [r`Akar dari $s^2+5s+6$ adalah $-2$ dan $-3$, jadi $y=Ae^{-2t}+Be^{-3t}$. Syarat awalnya memberi $A+B=1$ dan $2A+3B=0$, jadi $A=3$ dan $B=-2$. Maka $y(1)=3e^{-2}-2e^{-3}=0.306$.`, r`The roots of $s^2+5s+6$ are $-2$ and $-3$, so $y=Ae^{-2t}+Be^{-3t}$. The initial conditions give $A+B=1$ and $2A+3B=0$, so $A=3$ and $B=-2$. Hence $y(1)=3e^{-2}-2e^{-3}=0.306$.`]),
    part([r`Sebuah sistem dengan redaman kritis memenuhi $y''+2y'+y=0$, $y(0)=1$, dan $y'(0)=-3$. Pada $t$ berapa ia melewati nol?`, r`A critically damped system satisfies $y''+2y'+y=0$, $y(0)=1$ and $y'(0)=-3$. At which $t$ does it pass zero?`], '', 0.5, [r`Akarnya $-1$, dua kali, jadi $y=(A+Bt)e^{-t}$. Dari $y(0)=1$ kita dapat $A=1$, dan dari $y'(0)=B-A=-3$ kita dapat $B=-2$. Faktor $1-2t$ nol di $t=\frac12$, sekali saja.`, r`The root is $-1$, twice, so $y=(A+Bt)e^{-t}$. From $y(0)=1$ we get $A=1$, and from $y'(0)=B-A=-3$ we get $B=-2$. The factor $1-2t$ is zero at $t=\frac12$, only once.`], 0),
    part([r`Koefisien persamaan $t^2y''-2ty'+2y=0$ tidak tetap, tetapi pangkat dari $t$ menyelesaikannya. Berapa $y(2)$ kalau $y(1)=1$ dan $y'(1)=4$?`, r`The coefficients of $t^2y''-2ty'+2y=0$ are not constant, but powers of $t$ solve it. What is $y(2)$ if $y(1)=1$ and $y'(1)=4$?`], '', 8, [r`Masukkan $y=t^s$: $s(s-1)-2s+2=s^2-3s+2=0$, jadi $s=1$ dan $s=2$. Dengan $y=At^2+Bt$ syaratnya $A+B=1$ dan $2A+B=4$, jadi $A=3$ dan $B=-2$. Maka $y(2)=12-4=8$.`, r`Insert $y=t^s$: $s(s-1)-2s+2=s^2-3s+2=0$, so $s=1$ and $s=2$. With $y=At^2+Bt$ the conditions are $A+B=1$ and $2A+B=4$, so $A=3$ and $B=-2$. Hence $y(2)=12-4=8$.`], 0)),

  exam('pd-x-resonansi', 'pd-resonansi', 40, ['Meja getar', 'A shaking table'],
    [r`Sebuah meja getar menguji apakah alat elektronik tahan guncangan. Massanya $m=2$ kg, peredamnya $c=4$ N·s/m, pegasnya $k=200$ N/m, dan ia didorong oleh gaya $20\cos\omega t$ N. Jadi simpangannya $y$ memenuhi

$$2y''+4y'+200y=20\cos\omega t$$

Setelah lama ia berayun dengan frekuensi gayanya. Masukkan $y=\operatorname{Re}Ye^{i\omega t}$, dan persamaannya menjadi $P(i\omega)\,Y=20$ dengan

$$P(i\omega)=200-2\omega^2+4i\omega$$

$\lvert Y\rvert$ adalah amplitudonya, dan sudut dari $P$ adalah keterlambatan fasenya di belakang gaya. **Resonansi** terjadi kalau $\omega$ dekat ke $\omega_0=\sqrt{\frac km}=10$ rad/s. Bagian (d) dan (e) berdiri sendiri.`, r`A shaking table tests whether electronic devices survive shocks. Its mass is $m=2$ kg, its damper $c=4$ N·s/m, its spring $k=200$ N/m, and it is driven by a force $20\cos\omega t$ N. So its displacement $y$ satisfies

$$2y''+4y'+200y=20\cos\omega t$$

After a long time it oscillates at the frequency of the force. Insert $y=\operatorname{Re}Ye^{i\omega t}$, and the equation becomes $P(i\omega)\,Y=20$ with

$$P(i\omega)=200-2\omega^2+4i\omega$$

$\lvert Y\rvert$ is the amplitude, and the angle of $P$ is the phase lag behind the force. **Resonance** happens if $\omega$ is near $\omega_0=\sqrt{\frac km}=10$ rad/s. Parts (d) and (e) stand on their own.`], {},
    [r`Rasio redamannya $\zeta=0.1$. Keterlambatan fasenya bisa lebih dari $90°$: perhatikan tanda dari bagian real $P$.`, r`The damping ratio is $\zeta=0.1$. The phase lag can exceed $90°$: watch the sign of the real part of $P$.`],
    part([r`Berapa amplitudonya di $\omega=10$ rad/s, dalam meter?`, r`What is the amplitude at $\omega=10$ rad/s, in metres?`], '', 0.5, [r`Di sana bagian real $P$ nol, dan $P=40i$. Jadi $\lvert Y\rvert=\frac{20}{40}=0.5$ m. Gaya tetap sebesar 20 N hanya memberi simpangan $\frac{20}{200}=0.1$ m, jadi resonansi memperbesarnya lima kali.`, r`There the real part of $P$ is zero, and $P=40i$. So $\lvert Y\rvert=\frac{20}{40}=0.5$ m. A constant force of 20 N gives a displacement of only $\frac{20}{200}=0.1$ m, so resonance magnifies it five times.`]),
    part([r`Pada $\omega$ yang mana amplitudonya paling besar, dalam rad/s?`, r`At which $\omega$ is the amplitude largest, in rad/s?`], '', 10 * sqrt(0.98), [r`Kita cari minimum dari $\lvert P\rvert^2=(200-2\omega^2)^2+16\omega^2$. Turunannya terhadap $\omega^2$ nol saat $-4(200-2\omega^2)+16=0$, jadi $\omega^2=98$ dan $\omega=9.90$.

Secara umum puncaknya di $\omega_0\sqrt{1-2\zeta^2}$, sedikit di bawah $\omega_0$.`, r`We look for the minimum of $\lvert P\rvert^2=(200-2\omega^2)^2+16\omega^2$. Its derivative with respect to $\omega^2$ is zero when $-4(200-2\omega^2)+16=0$, so $\omega^2=98$ and $\omega=9.90$.

In general the peak is at $\omega_0\sqrt{1-2\zeta^2}$, a little below $\omega_0$.`], 0.001),
    part([r`Berapa derajat mejanya terlambat di belakang gaya, kalau $\omega=12$ rad/s?`, r`By how many degrees does the table lag behind the force, if $\omega=12$ rad/s?`], '°', atan2(48, -88) / D, [r`$P=200-288+48i=-88+48i$, di kuadran kedua. Sudutnya $180°-\arctan\frac{48}{88}=151°$.

Jauh di atas resonansi mejanya hampir berlawanan arah dengan gaya, karena massanya yang menentukan dan bukan pegasnya.`, r`$P=200-288+48i=-88+48i$, in the second quadrant. Its angle is $180°-\arctan\frac{48}{88}=151°$.

Far above resonance the table moves almost opposite to the force, because the mass decides and not the spring.`]),
    part([r`Sebuah sistem tanpa redaman mulai dari diam dan didorong tepat di resonansinya: $y''+4y=\cos2t$. Berapa $y$ di $t=\frac{9\pi}4$?`, r`A system without damping starts from rest and is driven exactly at its resonance: $y''+4y=\cos2t$. What is $y$ at $t=\frac{9\pi}4$?`], '', (9 * PI) / 16, [r`Di resonansi solusinya $y=\frac t4\sin2t$: turunkan dua kali untuk memeriksanya. Amplitudonya tumbuh sebanding dengan waktu. Di $t=\frac{9\pi}4$ sinusnya $\sin\frac{9\pi}2=1$, jadi $y=\frac{9\pi}{16}=1.77$.`, r`At resonance the solution is $y=\frac t4\sin2t$: differentiate twice to check it. The amplitude grows in proportion to time. At $t=\frac{9\pi}4$ the sine is $\sin\frac{9\pi}2=1$, so $y=\frac{9\pi}{16}=1.77$.`]),
    part([r`Sebuah mesin bergetar dengan 50 rad/s. Di mesin itu kita gantungkan massa kecil 0.4 kg dengan sebuah pegas, tanpa redaman. Konstanta pegas yang mana, dalam N/m, membuat mesinnya sendiri berhenti bergetar?`, r`A machine vibrates at 50 rad/s. To the machine we attach a small mass of 0.4 kg by a spring, without damping. Which spring constant, in N/m, makes the machine itself stop vibrating?`], '', 1000, [r`Kalau mesinnya diam, massa kecil itu berayun sendiri di pegasnya dengan frekuensi $\sqrt{\frac{k_2}{m_2}}$. Itu harus sama dengan frekuensi gayanya, jadi $k_2=m_2\omega^2=0.4\cdot2500=1000$.

Pegasnya lalu selalu menarik mesin dengan gaya yang tepat berlawanan dengan gaya yang menggetarkannya. Peredam seperti ini dipakai di gedung tinggi.`, r`If the machine stands still, the small mass oscillates on its spring alone at the frequency $\sqrt{\frac{k_2}{m_2}}$. That must equal the frequency of the force, so $k_2=m_2\omega^2=0.4\cdot2500=1000$.

The spring then always pulls on the machine with a force exactly opposite to the one that shakes it. Absorbers like this are used in tall buildings.`], 0)),

  exam('pd-x-deret', 'pd-deret', 40, ['Harmonik, besi, dan senar', 'Harmonics, iron and strings'],
    [r`**Deret Fourier** menulis sebuah fungsi berkala sebagai jumlah kosinus dan sinus, yang disebut harmoniknya. Untuk persamaan linear kita selesaikan setiap harmonik sendiri-sendiri dan menjumlahkan hasilnya.

**Gelombang kotak** $\operatorname{sq}(t)$ bernilai 1 untuk $0<t<\pi$ dan $-1$ untuk $\pi<t<2\pi$, lalu berulang. Deretnya

$$\operatorname{sq}(t)=\frac4\pi\left(\sin t+\frac{\sin3t}3+\frac{\sin5t}5+\dots\right)$$

**Persamaan panas** $u_t=\alpha u_{xx}$ menggambarkan suhu $u(x,t)$ di sebuah batang, dengan indeks bawah untuk turunan parsial. Untuk besi di soal ini $\alpha=10^{-4}$ m²/s. Kalau ujung batang sepanjang $L$ dijaga di 0 °C, solusinya adalah jumlah dari $\sin\frac{n\pi x}L\,e^{-\alpha n^2\pi^2t/L^2}$.

Bagian (b) dan (c) berpasangan, dan yang lain berdiri sendiri.`, r`A **Fourier series** writes a periodic function as a sum of cosines and sines, called its harmonics. For a linear equation we solve every harmonic on its own and add up the results.

The **square wave** $\operatorname{sq}(t)$ is 1 for $0<t<\pi$ and $-1$ for $\pi<t<2\pi$, and then repeats. Its series is

$$\operatorname{sq}(t)=\frac4\pi\left(\sin t+\frac{\sin3t}3+\frac{\sin5t}5+\dots\right)$$

The **heat equation** $u_t=\alpha u_{xx}$ describes the temperature $u(x,t)$ in a bar, with subscripts for partial derivatives. For the iron in this problem $\alpha=10^{-4}$ m²/s. If the ends of a bar of length $L$ are held at 0 °C, the solution is a sum of $\sin\frac{n\pi x}L\,e^{-\alpha n^2\pi^2t/L^2}$.

Parts (b) and (c) belong together, and the others stand on their own.`], {},
    [r`Harmonik yang paling besar di jawaban (a) tidak harus yang paling besar di gelombang kotaknya. Yang penting adalah seberapa dekat ia ke resonansi.`, r`The largest harmonic in the answer to (a) need not be the largest in the square wave. What matters is how close it is to resonance.`],
    part([r`Sebuah getaran memenuhi $x''+24x=\operatorname{sq}(t)$. Berapa amplitudo dari harmonik yang paling besar di solusi berkalanya?`, r`A vibration satisfies $x''+24x=\operatorname{sq}(t)$. What is the amplitude of the largest harmonic in its periodic solution?`], '', 4 / (5 * PI), [r`Harmonik ke-$n$ dari $\operatorname{sq}$ punya amplitudo $\frac4{n\pi}$, dan persamaannya membaginya dengan $24-n^2$. Untuk $n=5$ penyebutnya $-1$, jadi amplitudonya $\frac4{5\pi}=0.255$.

Untuk $n=1$ hanya $\frac4{23\pi}=0.055$. Harmonik kelima menang karena ia hampir di resonansi, $\sqrt{24}\approx4.9$.`, r`Harmonic $n$ of $\operatorname{sq}$ has the amplitude $\frac4{n\pi}$, and the equation divides it by $24-n^2$. For $n=5$ the denominator is $-1$, so the amplitude is $\frac4{5\pi}=0.255$.

For $n=1$ it is only $\frac4{23\pi}=0.055$. The fifth harmonic wins because it is almost at resonance, $\sqrt{24}\approx4.9$.`]),
    part([r`Sebuah batang besi sepanjang 1 m mulai di 100 °C seluruhnya. Mulai dari $t=0$ kedua ujungnya dijaga di 0 °C, dan sisi-sisinya terisolasi. Berapa detik sampai titik tengahnya 10 °C?`, r`An iron bar of length 1 m starts at 100 °C throughout. From $t=0$ on both its ends are held at 0 °C, and its sides are insulated. How many seconds until its middle is at 10 °C?`], '', log(40 / PI) / (1e-4 * PI * PI), [r`Deret sinus dari suhu awal yang tetap punya koefisien $\frac{400}{n\pi}$ untuk $n$ ganjil. Setelah beberapa waktu hanya suku yang pertama yang penting:

$$\frac{400}\pi e^{-\alpha\pi^2t}=10,\qquad t=\frac{\ln(40/\pi)}{\alpha\pi^2}=2578$$

Itu sekitar 43 menit. Suku dengan $n=3$ meluruh sembilan kali lebih cepat, dan saat itu sudah sekitar $10^{-9}$ kali lebih kecil.`, r`The sine series of a constant initial temperature has the coefficients $\frac{400}{n\pi}$ for odd $n$. After some time only the first term matters:

$$\frac{400}\pi e^{-\alpha\pi^2t}=10,\qquad t=\frac{\ln(40/\pi)}{\alpha\pi^2}=2578$$

That is about 43 minutes. The term with $n=3$ decays nine times as fast, and is by then about $10^{-9}$ times smaller.`]),
    part([r`Batang dari bahan yang sama panjangnya 0.5 m. Berapa kali lebih cepat ia mendingin dengan cara yang sama?`, r`A bar of the same material is 0.5 m long. How many times faster does it cool in the same way?`], '', 4, [r`Laju peluruhannya $\frac{\alpha\pi^2}{L^2}$, jadi waktunya sebanding dengan $L^2$. Setengah panjang berarti seperempat waktu.`, r`The rate of decay is $\frac{\alpha\pi^2}{L^2}$, so the time is proportional to $L^2$. Half the length means a quarter of the time.`], 0),
    part([r`Penyearah gelombang penuh mengubah $\sin t$ menjadi $\lvert\sin t\rvert=\frac{a_0}2+\sum_{n\ge1}a_n\cos nt$. Berapa $a_2$?`, r`A full-wave rectifier turns $\sin t$ into $\lvert\sin t\rvert=\frac{a_0}2+\sum_{n\ge1}a_n\cos nt$. What is $a_2$?`], '', -4 / (3 * PI), [r`$$a_2=\frac2\pi\int_0^\pi\sin t\cos2t\,dt=\frac1\pi\int_0^\pi(\sin3t-\sin t)\,dt=\frac1\pi\left(\frac23-2\right)=-\frac4{3\pi}$$

Itu $-0.424$. Riak inilah yang harus dihilangkan oleh kapasitor di belakang penyearah.`, r`$$a_2=\frac2\pi\int_0^\pi\sin t\cos2t\,dt=\frac1\pi\int_0^\pi(\sin3t-\sin t)\,dt=\frac1\pi\left(\frac23-2\right)=-\frac4{3\pi}$$

That is $-0.424$. This is the ripple that the capacitor behind the rectifier must remove.`]),
    part([r`Berapa jumlah deret $1-\frac1{3^3}+\frac1{5^3}-\frac1{7^3}+\dots$? Pakai deret yang didapat dengan mengintegralkan $\operatorname{sq}(t)$ dua kali.`, r`What is the sum of the series $1-\frac1{3^3}+\frac1{5^3}-\frac1{7^3}+\dots$? Use the series obtained by integrating $\operatorname{sq}(t)$ twice.`], '', PI ** 3 / 32, [r`Fungsi dengan $f''=-\operatorname{sq}$ dan $f(0)=f(\pi)=0$ adalah $\frac{t(\pi-t)}2$ untuk $0\le t\le\pi$. Integrasi suku demi suku membagi setiap suku dengan $n^2$:

$$\frac4\pi\sum_{n=1,3,5,\dots}\frac{\sin nt}{n^3}=\frac{t(\pi-t)}2$$

Di $t=\frac\pi2$ sinusnya berganti-ganti 1 dan $-1$, dan ruas kanannya $\frac{\pi^2}8$. Jadi jumlahnya $\frac\pi4\cdot\frac{\pi^2}8=\frac{\pi^3}{32}=0.969$.`, r`The function with $f''=-\operatorname{sq}$ and $f(0)=f(\pi)=0$ is $\frac{t(\pi-t)}2$ for $0\le t\le\pi$. Integrating term by term divides every term by $n^2$:

$$\frac4\pi\sum_{n=1,3,5,\dots}\frac{\sin nt}{n^3}=\frac{t(\pi-t)}2$$

At $t=\frac\pi2$ the sines alternate between 1 and $-1$, and the right-hand side is $\frac{\pi^2}8$. So the sum is $\frac\pi4\cdot\frac{\pi^2}8=\frac{\pi^3}{32}=0.969$.`], 0.001),
    part([r`Sebuah senar dipetik di $\frac15$ dari panjangnya, jadi bentuk awalnya segitiga dengan puncak di sana. Koefisien harmonik ke-$n$ sebanding dengan $\frac1{n^2}\sin\frac{n\pi}5$. Harmonik ke berapa yang pertama kali tidak berbunyi?`, r`A string is plucked at $\frac15$ of its length, so its initial shape is a triangle with its peak there. The coefficient of harmonic $n$ is proportional to $\frac1{n^2}\sin\frac{n\pi}5$. Which is the first harmonic that does not sound?`], '', 5, [r`$\sin\frac{n\pi}5=0$ untuk pertama kali di $n=5$. Harmonik kelima punya titik diam tepat di tempat senarnya dipetik, jadi petikan itu tidak bisa membangkitkannya.`, r`$\sin\frac{n\pi}5=0$ for the first time at $n=5$. The fifth harmonic has a point at rest exactly where the string is plucked, so that pluck cannot excite it.`], 0)),

  exam('pd-x-impuls', 'pd-impuls', 35, ['Pukulan dan suntikan', 'Blows and injections'],
    [r`Pukulan yang sangat singkat ditulis dengan **delta Dirac** $\delta(t)$: ia nol di mana-mana kecuali di $t=0$, dan luasnya 1. Untuk setiap fungsi $f$ yang kontinu $\int f(t)\,\delta(t-a)\,dt=f(a)$.

Gaya $A\,\delta(t)$ di sebuah massa $m$ memberi momentum $A$. Kecepatannya langsung melompat dengan $\frac Am$, tetapi posisinya tidak. Pada persamaan orde satu $y'+ay=A\,\delta(t)$ yang melompat adalah $y$ sendiri.

Semua sistem di sini diam sebelum pukulan yang pertama. Untuk bagian (c) dan (d) seorang pasien mendapat suntikan 200 mg setiap 6 jam, dan tubuhnya membuang obat itu dengan laju 0.15 per jam. Jadi di antara dua suntikan jumlahnya meluruh seperti $e^{-0.15t}$, dengan $t$ dalam jam.`, r`A very short blow is written with the **Dirac delta** $\delta(t)$: it is zero everywhere except at $t=0$, and its area is 1. For every continuous function $f$, $\int f(t)\,\delta(t-a)\,dt=f(a)$.

A force $A\,\delta(t)$ on a mass $m$ gives it the momentum $A$. Its speed jumps at once by $\frac Am$, but its position does not. In a first order equation $y'+ay=A\,\delta(t)$ it is $y$ itself that jumps.

All systems here are at rest before the first blow. For parts (c) and (d) a patient gets an injection of 200 mg every 6 hours, and the body removes that medicine at a rate of 0.15 per hour. So between two injections the amount decays like $e^{-0.15t}$, with $t$ in hours.`], {},
    [r`Di antara dua suntikan jumlah obatnya dikalikan dengan $q=e^{-0.9}$. Setelah banyak suntikan kita dapat deret geometri.`, r`Between two injections the amount is multiplied by $q=e^{-0.9}$. After many injections we get a geometric series.`],
    part([r`Hitung $\int_{-\infty}^\infty\delta(t-1)\,(t^2+3t)\,dt$.`, r`Compute $\int_{-\infty}^\infty\delta(t-1)\,(t^2+3t)\,dt$.`], '', 4, [r`Delta itu memilih nilai fungsinya di $t=1$: $1+3=4$.`, r`The delta picks out the value of the function at $t=1$: $1+3=4$.`], 0),
    part([r`Sebuah massa 2 kg di sebuah pegas dengan $k=50$ N/m dipukul dengan momentum 4 N·s. Tidak ada redaman. Berapa amplitudo ayunannya, dalam meter?`, r`A mass of 2 kg on a spring with $k=50$ N/m is struck with a momentum of 4 N·s. There is no damping. What is the amplitude of its oscillation, in metres?`], '', 0.4, [r`Pukulannya memberi kecepatan $\frac42=2$ m/s. Dengan $\omega_0=\sqrt{\frac{50}2}=5$ rad/s geraknya $\frac25\sin5t$, jadi amplitudonya 0.4 m.`, r`The blow gives the speed $\frac42=2$ m/s. With $\omega_0=\sqrt{\frac{50}2}=5$ rad/s the motion is $\frac25\sin5t$, so the amplitude is 0.4 m.`]),
    part([r`Setelah banyak suntikan jumlah obatnya berulang setiap 6 jam. Berapa mg yang tersisa tepat **sebelum** sebuah suntikan?`, r`After many injections the amount repeats every 6 hours. How many mg are left just **before** an injection?`], '', (200 * exp(-0.9)) / (1 - exp(-0.9)), [r`Sisa dari semua suntikan yang lalu adalah $200(q+q^2+q^3+\dots)$ dengan $q=e^{-0.9}=0.4066$:

$$\frac{200q}{1-q}=137$$

Tepat setelah suntikan jumlahnya 337 mg.`, r`What is left of all past injections is $200(q+q^2+q^3+\dots)$ with $q=e^{-0.9}=0.4066$:

$$\frac{200q}{1-q}=137$$

Just after the injection it is 337 mg.`]),
    part([r`Tepat setelah setiap suntikan jumlah obatnya mencapai sebuah puncak, dan puncak itu naik ke nilai jangka panjangnya. Suntikan ke berapa yang pertama kali membawa puncaknya di atas 90% dari nilai itu?`, r`Just after every injection the amount reaches a peak, and that peak rises to its long-run value. Which injection is the first to bring the peak above 90% of that value?`], '', 3, [r`Puncak setelah suntikan ke-$n$ adalah $200\frac{1-q^n}{1-q}$, yaitu $1-q^n$ kali nilai jangka panjangnya. Syaratnya $q^n<0.1$, jadi $n>\frac{\ln10}{0.9}=2.56$. Yang pertama adalah suntikan ke-3.

Dosisnya tidak muncul. Yang menentukan hanyalah laju pembuangannya.`, r`The peak after injection $n$ is $200\frac{1-q^n}{1-q}$, which is $1-q^n$ times the long-run value. The condition is $q^n<0.1$, so $n>\frac{\ln10}{0.9}=2.56$. The first is injection 3.

The dose does not appear. Only the rate of removal decides.`], 0),
    part([r`Pukulan yang sungguhan berlangsung sebentar. Sistem $y''+\omega^2y=f(t)$ mendapat gaya tetap $\frac1\epsilon$ selama waktu $\epsilon$, dengan $\omega\epsilon=1$. Berapa amplitudonya sesudahnya, dibagi dengan amplitudo dari $\delta(t)$?`, r`A real blow lasts a short while. The system $y''+\omega^2y=f(t)$ gets the constant force $\frac1\epsilon$ for the time $\epsilon$, with $\omega\epsilon=1$. What is its amplitude afterwards, divided by the amplitude from $\delta(t)$?`], '', 2 * sin(0.5), [r`Pulsa itu adalah banyak pukulan kecil berturut-turut. Fasornya dijumlahkan: $\frac1\epsilon\int_0^\epsilon e^{-i\omega s}\,ds$, dengan nilai mutlak

$$\frac{\sin(\omega\epsilon/2)}{\omega\epsilon/2}=\frac{\sin0.5}{0.5}=0.959$$

Pulsanya berlangsung hampir seperenam periode, dan hasilnya tetap hanya 4% lebih kecil. Jadi delta adalah hampiran yang baik.`, r`The pulse is many small blows one after another. Their phasors add up: $\frac1\epsilon\int_0^\epsilon e^{-i\omega s}\,ds$, with the absolute value

$$\frac{\sin(\omega\epsilon/2)}{\omega\epsilon/2}=\frac{\sin0.5}{0.5}=0.959$$

The pulse lasts almost a sixth of a period, and the result is still only 4% smaller. So the delta is a good approximation.`]),
    part([r`Sebuah sistem dipukul dua kali: $y''+4y=\delta(t)+\delta\left(t-\frac\pi3\right)$. Berapa amplitudonya setelah pukulan yang kedua?`, r`A system is struck twice: $y''+4y=\delta(t)+\delta\left(t-\frac\pi3\right)$. What is its amplitude after the second blow?`], '', 0.5, [r`Setiap pukulan memberi ayunan dengan amplitudo $\frac12$, karena $\omega=2$. Ayunan yang kedua terlambat dengan fase $2\cdot\frac\pi3$. Jumlahnya punya amplitudo

$$\frac12\left\lvert1+e^{-2\pi i/3}\right\rvert=\cos\frac\pi3=\frac12$$

Kalau pukulan yang kedua datang di $t=\frac\pi2$, sistemnya akan berhenti seluruhnya.`, r`Every blow gives an oscillation of amplitude $\frac12$, because $\omega=2$. The second one lags by the phase $2\cdot\frac\pi3$. Their sum has the amplitude

$$\frac12\left\lvert1+e^{-2\pi i/3}\right\rvert=\cos\frac\pi3=\frac12$$

If the second blow came at $t=\frac\pi2$, the system would stop altogether.`])),

  exam('pd-x-konvolusi', 'pd-konvolusi', 40, ['Akibat dari semua masa lalu', 'The effect of the whole past'],
    [r`Kalau sebuah sistem linear menjawab $\delta(t)$ dengan **respons impuls** $w(t)$, jawabannya untuk masukan $f$ adalah **konvolusi**

$$(w*f)(t)=\int_0^tw(t-s)\,f(s)\,ds$$

Artinya masukan di setiap saat $s$ di masa lalu masih terasa sekarang, dengan bobot $w(t-s)$. Di soal ini semua fungsi nol untuk $t<0$, dan semua sistem mulai dari diam. Konvolusi boleh ditukar urutannya, $f*g=g*f$, dan dikelompokkan sesuka kita.

Untuk pangkat berlaku $\frac{t^m}{m!}*\frac{t^n}{n!}=\frac{t^{m+n+1}}{(m+n+1)!}$. Bagian (b) dan (c) tentang peluruhan yang sama, dan yang lain berdiri sendiri.`, r`If a linear system answers $\delta(t)$ with the **impulse response** $w(t)$, its answer to an input $f$ is the **convolution**

$$(w*f)(t)=\int_0^tw(t-s)\,f(s)\,ds$$

This says that the input at every past moment $s$ is still felt now, with the weight $w(t-s)$. In this problem all functions are zero for $t<0$, and all systems start from rest. A convolution may be swapped, $f*g=g*f$, and grouped as we like.

For powers $\frac{t^m}{m!}*\frac{t^n}{n!}=\frac{t^{m+n+1}}{(m+n+1)!}$. Parts (b) and (c) are about the same decay, and the others stand on their own.`], {},
    [r`Untuk (d), pilih $f$ supaya setiap bagian dari integralnya positif. Untuk (e), konvolusikan kedua ruas sekali lagi dengan $\frac1{\sqrt t}$, dan pakai $\frac1{\sqrt t}*\frac1{\sqrt t}=\pi$.`, r`For (d), choose $f$ so that every part of the integral is positive. For (e), convolve both sides once more with $\frac1{\sqrt t}$, and use $\frac1{\sqrt t}*\frac1{\sqrt t}=\pi$.`],
    part([r`Berapa nilai konvolusi dari $t^2$ dan $t^3$ di $t=2$?`, r`What is the value of the convolution of $t^2$ and $t^3$ at $t=2$?`], '', 64 / 60, [r`Dengan rumus pangkatnya $t^2*t^3=\frac{2!\,3!}{6!}t^6=\frac{t^6}{60}$. Di $t=2$ itu $\frac{64}{60}=1.07$.`, r`By the formula for powers $t^2*t^3=\frac{2!\,3!}{6!}t^6=\frac{t^6}{60}$. At $t=2$ that is $\frac{64}{60}=1.07$.`]),
    part([r`Zat A meluruh menjadi zat B dengan laju $a=0.5$ per jam, dan B hilang dengan laju $b=0.2$ per jam. Di awal hanya ada A. Setelah berapa jam zat B paling banyak?`, r`Substance A decays into substance B at the rate $a=0.5$ per hour, and B disappears at the rate $b=0.2$ per hour. At the start there is only A. After how many hours is there most B?`], '', log(2.5) / 0.3, [r`Untuk satu satuan A, zat B dibuat dengan laju $ae^{-at}$, dan setiap bagiannya meluruh seperti $e^{-bt}$. Konvolusinya

$$B(t)=ae^{-at}*e^{-bt}=\frac a{a-b}\left(e^{-bt}-e^{-at}\right)$$

Turunannya nol saat $ae^{-at}=be^{-bt}$, jadi $t=\frac{\ln(a/b)}{a-b}=\frac{\ln2.5}{0.3}=3.05$ jam.`, r`For one unit of A, substance B is made at the rate $ae^{-at}$, and every bit of it decays like $e^{-bt}$. The convolution is

$$B(t)=ae^{-at}*e^{-bt}=\frac a{a-b}\left(e^{-bt}-e^{-at}\right)$$

Its derivative is zero when $ae^{-at}=be^{-bt}$, so $t=\frac{\ln(a/b)}{a-b}=\frac{\ln2.5}{0.3}=3.05$ hours.`]),
    part([r`Berapa bagian dari A yang semula ada sebagai B pada saat itu?`, r`What fraction of the original A exists as B at that moment?`], '', 0.4 ** (2 / 3), [r`Di puncaknya $B$ tidak berubah, jadi yang dibuat sama dengan yang hilang: $bB=ae^{-at}$. Dengan $e^{-t}=\left(\frac ba\right)^{1/(a-b)}$ itu menjadi

$$B=\left(\frac ba\right)^{b/(a-b)}=0.4^{2/3}=0.543$$`, r`At its peak $B$ does not change, so what is made equals what disappears: $bB=ae^{-at}$. With $e^{-t}=\left(\frac ba\right)^{1/(a-b)}$ this becomes

$$B=\left(\frac ba\right)^{b/(a-b)}=0.4^{2/3}=0.543$$`]),
    part([r`Sistem $y''+4y=f(t)$ mulai dari diam, dan gayanya tidak pernah lebih besar dari 1: $\lvert f(t)\rvert\le1$. Berapa nilai terbesar yang mungkin untuk $y(\pi)$?`, r`The system $y''+4y=f(t)$ starts from rest, and its force is never larger than 1: $\lvert f(t)\rvert\le1$. What is the largest possible value of $y(\pi)$?`], '', 1, [r`Respons impulsnya $w(t)=\frac12\sin2t$, jadi $y(\pi)=\int_0^\pi\frac12\sin2(\pi-s)\,f(s)\,ds$. Yang terbesar didapat kalau $f$ selalu punya tanda yang sama dengan $w(\pi-s)$:

$$\int_0^\pi\frac{\lvert\sin2u\rvert}2\,du=1$$

Gaya yang tetap 1 memberi 0 di saat itu. Gaya yang berganti tanda mengikuti ayunannya, seperti orang mendorong ayunan.`, r`The impulse response is $w(t)=\frac12\sin2t$, so $y(\pi)=\int_0^\pi\frac12\sin2(\pi-s)\,f(s)\,ds$. The largest value comes when $f$ always has the same sign as $w(\pi-s)$:

$$\int_0^\pi\frac{\lvert\sin2u\rvert}2\,du=1$$

A constant force of 1 gives 0 at that moment. The best force switches its sign along with the oscillation, like someone pushing a swing.`]),
    part([r`Fungsi $y$ memenuhi persamaan integral Abel $\int_0^t\frac{y(s)}{\sqrt{t-s}}\,ds=t^2$. Berapa $y(1)$?`, r`The function $y$ satisfies Abel's integral equation $\int_0^t\frac{y(s)}{\sqrt{t-s}}\,ds=t^2$. What is $y(1)$?`], '', 8 / (3 * PI), [r`Persamaannya $\frac1{\sqrt t}*y=t^2$. Konvolusikan dengan $\frac1{\sqrt t}$ sekali lagi. Di ruas kiri $\frac1{\sqrt t}*\frac1{\sqrt t}=\pi$, jadi

$$\pi\int_0^ty(s)\,ds=\int_0^t\frac{s^2}{\sqrt{t-s}}\,ds=\frac{16}{15}t^{5/2}$$

Turunkan kedua ruas: $y=\frac8{3\pi}t^{3/2}$, dan $y(1)=0.849$.`, r`The equation is $\frac1{\sqrt t}*y=t^2$. Convolve with $\frac1{\sqrt t}$ once more. On the left $\frac1{\sqrt t}*\frac1{\sqrt t}=\pi$, so

$$\pi\int_0^ty(s)\,ds=\int_0^t\frac{s^2}{\sqrt{t-s}}\,ds=\frac{16}{15}t^{5/2}$$

Differentiate both sides: $y=\frac8{3\pi}t^{3/2}$, and $y(1)=0.849$.`])),

  exam('pd-x-laplace', 'pd-laplace', 35, ['Bolak-balik ke bidang s', 'To the s plane and back'],
    [r`**Transformasi Laplace** mengubah fungsi waktu menjadi fungsi dari $s$:

$$F(s)=\mathcal L\{f\}=\int_0^\infty f(t)\,e^{-st}\,dt$$

Turunan lalu menjadi perkalian: $\mathcal L\{f'\}=sF-f(0)$. Persamaan diferensial jadi persamaan aljabar, yang diselesaikan dengan pecahan parsial dan dibaca kembali dari sebuah tabel. Yang diperlukan di sini:

| $f(t)$ | $F(s)$ |
| 1 | $\frac1s$ |
| $t$ | $\frac1{s^2}$ |
| $e^{-at}$ | $\frac1{s+a}$ |
| $\sin\omega t$ | $\frac\omega{s^2+\omega^2}$ |
| $\sinh t$ | $\frac1{s^2-1}$ |
| $t\,f(t)$ | $-F'(s)$ |
| $(f*g)(t)$ | $F(s)\,G(s)$ |

Fungsi tangga $u(t-a)$ bernilai 0 sebelum $t=a$ dan 1 sesudahnya. Menggeser sebuah fungsi dengan $a$ mengalikan transformasinya dengan $e^{-as}$. Semua sistem mulai dari diam, dan keenam bagian berdiri sendiri.`, r`The **Laplace transform** turns a function of time into a function of $s$:

$$F(s)=\mathcal L\{f\}=\int_0^\infty f(t)\,e^{-st}\,dt$$

Derivatives then become multiplications: $\mathcal L\{f'\}=sF-f(0)$. A differential equation becomes an algebraic one, which is solved with partial fractions and read back from a table. What is needed here:

| $f(t)$ | $F(s)$ |
| 1 | $\frac1s$ |
| $t$ | $\frac1{s^2}$ |
| $e^{-at}$ | $\frac1{s+a}$ |
| $\sin\omega t$ | $\frac\omega{s^2+\omega^2}$ |
| $\sinh t$ | $\frac1{s^2-1}$ |
| $t\,f(t)$ | $-F'(s)$ |
| $(f*g)(t)$ | $F(s)\,G(s)$ |

The step function $u(t-a)$ is 0 before $t=a$ and 1 after it. Shifting a function by $a$ multiplies its transform by $e^{-as}$. All systems start from rest, and the six parts stand on their own.`], {},
    [r`Untuk (d), pakai $\int_0^\infty\frac{f(t)}t\,dt=\int_0^\infty F(s)\,ds$. Untuk (f), periksa dulu apakah nilai akhirnya ada.`, r`For (d), use $\int_0^\infty\frac{f(t)}t\,dt=\int_0^\infty F(s)\,ds$. For (f), first check whether the final value exists.`],
    part([r`Sebuah fungsi punya transformasi $F=\frac{s+7}{(s+1)(s+3)}$. Berapa $f(0.5)$?`, r`A function has the transform $F=\frac{s+7}{(s+1)(s+3)}$. What is $f(0.5)$?`], '', 3 * exp(-0.5) - 2 * exp(-1.5), [r`Pecahan parsial: di $s=-1$ koefisiennya $\frac{6}{2}=3$, dan di $s=-3$ koefisiennya $\frac4{-2}=-2$. Jadi $f=3e^{-t}-2e^{-3t}$, dan $f(0.5)=1.37$.`, r`Partial fractions: at $s=-1$ the coefficient is $\frac{6}{2}=3$, and at $s=-3$ it is $\frac4{-2}=-2$. So $f=3e^{-t}-2e^{-3t}$, and $f(0.5)=1.37$.`]),
    part([r`Berapa $y(2)$ kalau $y'+2y=6\,u(t-1)$?`, r`What is $y(2)$ if $y'+2y=6\,u(t-1)$?`], '', 3 * (1 - exp(-2)), [r`$Y=\frac{6e^{-s}}{s(s+2)}=3e^{-s}\left(\frac1s-\frac1{s+2}\right)$. Jadi untuk $t>1$ solusinya $3\left(1-e^{-2(t-1)}\right)$, dan $y(2)=3(1-e^{-2})=2.59$.`, r`$Y=\frac{6e^{-s}}{s(s+2)}=3e^{-s}\left(\frac1s-\frac1{s+2}\right)$. So for $t>1$ the solution is $3\left(1-e^{-2(t-1)}\right)$, and $y(2)=3(1-e^{-2})=2.59$.`]),
    part([r`Berapa $y(1)$ kalau $y$ memenuhi persamaan integral $y(t)=t+\int_0^t(t-s)\,y(s)\,ds$?`, r`What is $y(1)$ if $y$ satisfies the integral equation $y(t)=t+\int_0^t(t-s)\,y(s)\,ds$?`], '', sinh(1), [r`Integralnya adalah konvolusi dari $t$ dan $y$, jadi $Y=\frac1{s^2}+\frac Y{s^2}$. Maka $Y=\frac1{s^2-1}$, yaitu transformasi dari $\sinh t$. Jadi $y(1)=\sinh1=1.18$.`, r`The integral is the convolution of $t$ and $y$, so $Y=\frac1{s^2}+\frac Y{s^2}$. Hence $Y=\frac1{s^2-1}$, the transform of $\sinh t$. So $y(1)=\sinh1=1.18$.`]),
    part([r`Hitung $\int_0^\infty\frac{e^{-2t}-e^{-5t}}t\,dt$.`, r`Compute $\int_0^\infty\frac{e^{-2t}-e^{-5t}}t\,dt$.`], '', log(2.5), [r`Dengan rumus di petunjuk

$$\int_0^\infty\left(\frac1{s+2}-\frac1{s+5}\right)ds=\left[\ln\frac{s+2}{s+5}\right]_0^\infty=0-\ln\frac25=\ln\frac52=0.916$$`, r`By the formula in the hint

$$\int_0^\infty\left(\frac1{s+2}-\frac1{s+5}\right)ds=\left[\ln\frac{s+2}{s+5}\right]_0^\infty=0-\ln\frac25=\ln\frac52=0.916$$`]),
    part([r`Hitung $\int_0^\infty te^{-3t}\sin t\,dt$.`, r`Compute $\int_0^\infty te^{-3t}\sin t\,dt$.`], '', 0.06, [r`Ini adalah transformasi dari $t\sin t$ di $s=3$:

$$-\frac d{ds}\frac1{s^2+1}=\frac{2s}{(s^2+1)^2}=\frac6{100}=0.06$$`, r`This is the transform of $t\sin t$ at $s=3$:

$$-\frac d{ds}\frac1{s^2+1}=\frac{2s}{(s^2+1)^2}=\frac6{100}=0.06$$`]),
    part([r`Sebuah sistem punya $Y=\frac4{s(s^2+2s+8)}$. Ke nilai mana $y(t)$ menuju untuk $t\to\infty$?`, r`A system has $Y=\frac4{s(s^2+2s+8)}$. To which value does $y(t)$ tend for $t\to\infty$?`], '', 0.5, [r`**Teorema nilai akhir** berkata bahwa nilai itu $\lim_{s\to0}sY$, asalkan semua kutub yang lain punya bagian real negatif. Kutub itu ada di $-1\pm i\sqrt7$, jadi syaratnya terpenuhi, dan hasilnya $\frac48=0.5$.`, r`The **final value theorem** says that this value is $\lim_{s\to0}sY$, provided all other poles have a negative real part. Those poles are at $-1\pm i\sqrt7$, so the condition holds, and the result is $\frac48=0.5$.`])),
];

const SYSTEM = [
  exam('pd-x-matriks', 'pd-matriks', 40, ['Dua tangki, dua massa', 'Two tanks, two masses'],
    [r`Beberapa persamaan linear yang saling terkait ditulis sebagai satu persamaan untuk sebuah vektor: $\vec x'=A\vec x$. Kalau $\vec v$ adalah vektor eigen dari $A$ dengan nilai eigen $\lambda$, maka $\vec v\,e^{\lambda t}$ adalah solusi, dan solusi yang lain adalah jumlah dari yang seperti itu. Solusi itu disebut **mode** dari sistemnya.

Solusi dengan syarat awal apa pun bisa ditulis $\vec x(t)=e^{At}\vec x(0)$, dengan $e^{At}=I+At+\frac{(At)^2}{2!}+\dots$. Sistemnya **stabil** kalau semua nilai eigennya punya bagian real negatif.

**Untuk bagian (a) dan (b).** Dua tangki bertukar cairan dan juga kehilangan sebagian ke luar. Banyaknya zat terlarut di dalamnya memenuhi $x'=-3x+y$ dan $y'=x-3y$, dengan $x(0)=2$ dan $y(0)=0$. Bagian yang lain berdiri sendiri.`, r`Several linear equations that depend on each other are written as one equation for a vector: $\vec x'=A\vec x$. If $\vec v$ is an eigenvector of $A$ with eigenvalue $\lambda$, then $\vec v\,e^{\lambda t}$ is a solution, and the other solutions are sums of such ones. These solutions are called the **modes** of the system.

The solution for any initial condition can be written $\vec x(t)=e^{At}\vec x(0)$, with $e^{At}=I+At+\frac{(At)^2}{2!}+\dots$. The system is **stable** if all eigenvalues have a negative real part.

**For parts (a) and (b).** Two tanks exchange liquid and also lose some to the outside. The amounts of dissolved substance in them satisfy $x'=-3x+y$ and $y'=x-3y$, with $x(0)=2$ and $y(0)=0$. The other parts stand on their own.`], {},
    [r`Kalau kedua bagian sistemnya sama, jumlah dan selisihnya masing-masing memenuhi persamaan sendiri.`, r`If the two halves of a system are alike, their sum and their difference each satisfy an equation of their own.`],
    part([r`Berapa $x(0.5)$ di tangki yang pertama?`, r`What is $x(0.5)$ in the first tank?`], '', exp(-1) + exp(-2), [r`Jumlahkan kedua persamaannya: $(x+y)'=-2(x+y)$. Kurangkan: $(x-y)'=-4(x-y)$. Di awal keduanya 2, jadi $x+y=2e^{-2t}$ dan $x-y=2e^{-4t}$. Maka $x=e^{-2t}+e^{-4t}$, dan $x(0.5)=e^{-1}+e^{-2}=0.503$.`, r`Add the two equations: $(x+y)'=-2(x+y)$. Subtract them: $(x-y)'=-4(x-y)$. Both start at 2, so $x+y=2e^{-2t}$ and $x-y=2e^{-4t}$. Hence $x=e^{-2t}+e^{-4t}$, and $x(0.5)=e^{-1}+e^{-2}=0.503$.`]),
    part([r`$A$ adalah matriks dari kedua tangki itu. Berapa $\det e^{At}$ di $t=0.5$?`, r`$A$ is the matrix of those two tanks. What is $\det e^{At}$ at $t=0.5$?`], '', exp(-3), [r`Determinannya adalah hasil kali nilai eigen dari $e^{At}$, jadi $e^{\lambda_1t}e^{\lambda_2t}=e^{t\operatorname{tr}A}$. Trace-nya $-6$, jadi hasilnya $e^{-3}=0.0498$.

Artinya sebuah daerah keadaan awal menyusut ke 5% dari luasnya dalam setengah satuan waktu.`, r`The determinant is the product of the eigenvalues of $e^{At}$, so $e^{\lambda_1t}e^{\lambda_2t}=e^{t\operatorname{tr}A}$. The trace is $-6$, so the result is $e^{-3}=0.0498$.

This means that a region of initial states shrinks to 5% of its area in half a unit of time.`]),
    part([r`Misalkan $A=\begin{pmatrix}-1&1\\0&-1\end{pmatrix}$. Berapa isi kanan atas dari $e^{2A}$?`, r`Let $A=\begin{pmatrix}-1&1\\0&-1\end{pmatrix}$. What is the upper right entry of $e^{2A}$?`], '', 2 * exp(-2), [r`Tulis $A=-I+N$ dengan $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ dan $N^2=0$. Maka $e^{At}=e^{-t}(I+Nt)$, dan isi kanan atasnya $te^{-t}$. Di $t=2$ itu $2e^{-2}=0.271$.

Matriks ini hanya punya satu arah eigen, dan karena itu muncul faktor $t$.`, r`Write $A=-I+N$ with $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ and $N^2=0$. Then $e^{At}=e^{-t}(I+Nt)$, and its upper right entry is $te^{-t}$. At $t=2$ that is $2e^{-2}=0.271$.

This matrix has only one eigendirection, and that is why the factor $t$ appears.`]),
    part([r`Dua massa 1 kg masing-masing ada di pegasnya sendiri dengan 4 N/m, dan dihubungkan oleh sebuah pegas lemah dengan 0.25 N/m. Massa yang pertama disimpangkan dan dilepas, sedangkan yang kedua diam. Berapa detik sampai gerakannya untuk pertama kali hampir seluruhnya berpindah ke massa yang kedua?`, r`Two masses of 1 kg are each on a spring of their own with 4 N/m, and are joined by a weak spring of 0.25 N/m. The first mass is displaced and released, while the second is at rest. After how many seconds has the motion for the first time moved almost entirely to the second mass?`], '', PI / (sqrt(4.5) - 2), [r`**Dua mode.** Kalau keduanya bergerak bersama, pegas lemahnya tidak meregang, dan $\omega_1=\sqrt4=2$ rad/s. Kalau mereka berlawanan arah, pegas itu meregang dua kali lipat, dan $\omega_2=\sqrt{4+2\cdot0.25}=2.121$ rad/s.

**Perpindahan.** Di awal kedua modenya sama kuat dan sefase, sehingga massa yang kedua diam. Setelah selisih fasenya $\pi$ peran kedua massa tertukar:

$$t=\frac\pi{\sqrt{4.5}-2}=25.9$$`, r`**Two modes.** If both move together, the weak spring is not stretched, and $\omega_1=\sqrt4=2$ rad/s. If they move in opposite directions, that spring is stretched twice as much, and $\omega_2=\sqrt{4+2\cdot0.25}=2.121$ rad/s.

**The transfer.** At the start both modes are equally strong and in phase, so that the second mass is at rest. Once their phases differ by $\pi$, the two masses have swapped roles:

$$t=\frac\pi{\sqrt{4.5}-2}=25.9$$`]),
    part([r`Sebuah sistem memenuhi $x'=-2x+30y$ dan $y'=-3y$, dengan $x(0)=0$ dan $y(0)=1$. Berapa nilai terbesar yang dicapai $x$?`, r`A system satisfies $x'=-2x+30y$ and $y'=-3y$, with $x(0)=0$ and $y(0)=1$. What is the largest value that $x$ reaches?`], '', 40 / 9, [r`$y=e^{-3t}$, dan $x=30\left(e^{-2t}-e^{-3t}\right)$. Turunannya nol saat $2e^{-2t}=3e^{-3t}$, jadi $e^t=\frac32$. Di sana $x=30\left(\frac49-\frac8{27}\right)=\frac{40}9=4.44$.

Kedua nilai eigennya negatif, jadi semuanya akhirnya meluruh. Tetapi sebelum itu $x$ tumbuh sampai lebih dari empat kali keadaan awalnya. Nilai eigen hanya memberi tahu apa yang terjadi setelah lama.`, r`$y=e^{-3t}$, and $x=30\left(e^{-2t}-e^{-3t}\right)$. The derivative is zero when $2e^{-2t}=3e^{-3t}$, so $e^t=\frac32$. There $x=30\left(\frac49-\frac8{27}\right)=\frac{40}9=4.44$.

Both eigenvalues are negative, so everything decays in the end. But before that $x$ grows to more than four times the initial state. Eigenvalues only tell what happens after a long time.`]),
    part([r`Sistem dengan matriks $A=\begin{pmatrix}a&2\\-3&-1\end{pmatrix}$ stabil untuk semua $a$ di bawah sebuah nilai. Nilai yang mana?`, r`The system with the matrix $A=\begin{pmatrix}a&2\\-3&-1\end{pmatrix}$ is stable for all $a$ below some value. Which value?`], '', 1, [r`Sebuah matriks $2\times2$ yang real stabil tepat kalau trace-nya negatif dan determinannya positif. Di sini $\operatorname{tr}A=a-1<0$ dan $\det A=-a+6>0$. Syarat yang pertama lebih ketat: $a<1$.`, r`A real $2\times2$ matrix is stable exactly if its trace is negative and its determinant positive. Here $\operatorname{tr}A=a-1<0$ and $\det A=-a+6>0$. The first condition is stricter: $a<1$.`], 0)),

  exam('pd-x-nonlinear', 'pd-nonlinear', 45, ['Pemangsa, bandul, osilator', 'Predators, pendulums, oscillators'],
    [r`Sistem yang tidak linear jarang punya solusi dengan rumus. Di dekat sebuah setimbang kita bisa **melinearkannya**: ganti sistemnya dengan matriks **Jacobian** $J$, yang berisi semua turunan parsialnya di titik itu. Nilai eigen $J$ menunjukkan apakah solusi di dekatnya mendekat, menjauh, atau berputar.

**Untuk bagian (a) dan (b).** Di sebuah padang yang terbatas hidup $x$ mangsa dan $y$ pemangsa, dalam satuan yang sesuai:

$$x'=x(4-x-y),\qquad y'=y(x-2)$$

**Untuk bagian (d) dan (e).** Sebuah bandul tanpa gesekan memenuhi $\theta''=-\sin\theta$, dengan waktu dalam satuan $\sqrt{\frac Lg}$. Energinya $\frac12\theta'^2+1-\cos\theta$ tetap. Untuk simpangan kecil periodenya $2\pi$.

Bagian (f) mencari **siklus batas**: sebuah gerak berkala yang didekati oleh gerak di sekitarnya, dari dalam maupun dari luar.`, r`A nonlinear system rarely has a solution by formula. Near an equilibrium we can **linearise** it: replace the system by the **Jacobian** matrix $J$, which holds all its partial derivatives at that point. The eigenvalues of $J$ show whether nearby solutions approach, leave or circle.

**For parts (a) and (b).** On a limited meadow live $x$ prey and $y$ predators, in suitable units:

$$x'=x(4-x-y),\qquad y'=y(x-2)$$

**For parts (d) and (e).** A pendulum without friction satisfies $\theta''=-\sin\theta$, with time in units of $\sqrt{\frac Lg}$. Its energy $\frac12\theta'^2+1-\cos\theta$ is constant. For small swings its period is $2\pi$.

Part (f) looks for a **limit cycle**: a periodic motion that nearby motions approach, from inside as well as from outside.`], {},
    [r`Untuk (c), rata-rata $x$ di satu putaran sama dengan nilai $x$ di setimbangnya. Untuk (f), di siklus batas energi yang diterima dan yang hilang dalam satu putaran sama besar.`, r`For (c), the average of $x$ over one round equals the value of $x$ at the equilibrium. For (f), on a limit cycle the energy gained and lost in one round are equal.`],
    part([r`Berapa banyak pemangsa $y$ di setimbang dengan $x>0$ dan $y>0$?`, r`How many predators $y$ are there at the equilibrium with $x>0$ and $y>0$?`], '', 2, [r`$y'=0$ dengan $y>0$ memberi $x=2$. Lalu $x'=0$ memberi $y=4-x=2$.`, r`$y'=0$ with $y>0$ gives $x=2$. Then $x'=0$ gives $y=4-x=2$.`], 0),
    part([r`Di dekat setimbang itu kedua populasinya berputar sambil mendekat. Berapa frekuensi sudutnya?`, r`Near that equilibrium the two populations circle while coming closer. What is the angular frequency?`], '', sqrt(3), [r`Jacobian-nya

$$J=\begin{pmatrix}4-2x-y&-x\\y&x-2\end{pmatrix}=\begin{pmatrix}-2&-2\\2&0\end{pmatrix}$$

dengan $\lambda^2+2\lambda+4=0$, jadi $\lambda=-1\pm i\sqrt3$. Bagian imajinernya adalah frekuensi sudutnya, $\sqrt3=1.73$, dan bagian realnya $-1$ membuat putarannya mengecil.`, r`The Jacobian is

$$J=\begin{pmatrix}4-2x-y&-x\\y&x-2\end{pmatrix}=\begin{pmatrix}-2&-2\\2&0\end{pmatrix}$$

with $\lambda^2+2\lambda+4=0$, so $\lambda=-1\pm i\sqrt3$. The imaginary part is the angular frequency, $\sqrt3=1.73$, and the real part $-1$ makes the circles shrink.`]),
    part([r`Di sistem Lotka-Volterra yang asli padangnya tidak terbatas: $x'=x(0.6-0.02y)$ dan $y'=y(-0.5+0.01x)$. Sekarang manusia menangkap keduanya, masing-masing dengan laju 0.1 dari banyaknya. Berapa rata-rata $x$ yang baru?`, r`In the original Lotka-Volterra system the meadow has no limit: $x'=x(0.6-0.02y)$ and $y'=y(-0.5+0.01x)$. Now people catch both, each at the rate 0.1 of its number. What is the new average of $x$?`], '', 60, [r`Persamaan pemangsanya menjadi $y'=y(-0.6+0.01x)$. Bagi dengan $y$ dan rata-ratakan untuk satu putaran: rata-rata dari $\frac{y'}y=(\ln y)'$ nol, jadi $\bar x=\frac{0.6}{0.01}=60$.

Sebelumnya rata-ratanya 50. Jadi menangkap keduanya malah menambah banyaknya mangsa, dan pemangsanya yang berkurang. Volterra menemukan ini dari data ikan di Laut Adriatik.`, r`The equation for the predators becomes $y'=y(-0.6+0.01x)$. Divide by $y$ and average over one round: the mean of $\frac{y'}y=(\ln y)'$ is zero, so $\bar x=\frac{0.6}{0.01}=60$.

Before, the average was 50. So catching both in fact increases the number of prey, and it is the predators that become fewer. Volterra found this from data on fish in the Adriatic Sea.`]),
    part([r`Sebuah bandul berayun dengan simpangan terbesar $120°$. Berapa kali periodenya lebih panjang daripada untuk simpangan yang kecil?`, r`A pendulum swings with a largest angle of $120°$. How many times longer is its period than for small swings?`], '', agm(sin(60 * D)), [r`Dari energinya $\theta'=\sqrt{2(\cos\theta-\cos\theta_0)}$. Dengan $\sin\frac\theta2=k\sin\phi$ dan $k=\sin\frac{\theta_0}2=\sin60°$ periodenya, dibagi $2\pi$, menjadi

$$\frac2\pi\int_0^{\pi/2}\frac{d\phi}{\sqrt{1-k^2\sin^2\phi}}=1.373,\qquad k^2=\frac34$$

Integral ini tidak punya rumus sederhana. Ia dihitung cepat dengan rata-rata aritmetika-geometri: hasilnya $\frac1{M(1,\cos60°)}$, dengan $M$ rata-rata itu.`, r`From the energy $\theta'=\sqrt{2(\cos\theta-\cos\theta_0)}$. With $\sin\frac\theta2=k\sin\phi$ and $k=\sin\frac{\theta_0}2=\sin60°$ the period, divided by $2\pi$, becomes

$$\frac2\pi\int_0^{\pi/2}\frac{d\phi}{\sqrt{1-k^2\sin^2\phi}}=1.373,\qquad k^2=\frac34$$

This integral has no simple formula. It is computed fast with the arithmetic-geometric mean: the result is $\frac1{M(1,\cos60°)}$, with $M$ that mean.`]),
    part([r`Sebuah bandul lewat titik terendahnya dengan $\theta'=1.5$. Berapa derajat simpangan terbesarnya?`, r`A pendulum passes its lowest point with $\theta'=1.5$. What is its largest angle, in degrees?`], '°', acos(-0.125) / D, [r`Di titik balik seluruh energinya potensial: $1-\cos\theta=\frac{1.5^2}2=1.125$. Jadi $\cos\theta=-0.125$ dan $\theta=97.2°$. Untuk berputar penuh diperlukan $\theta'>2$ di titik terendah.`, r`At the turning point all the energy is potential: $1-\cos\theta=\frac{1.5^2}2=1.125$. So $\cos\theta=-0.125$ and $\theta=97.2°$. To go all the way round, $\theta'>2$ is needed at the lowest point.`]),
    part([r`Osilator van der Pol yang diskalakan memenuhi $x''-\mu(4-x^2)x'+x=0$, dengan $\mu>0$ sangat kecil. Berapa amplitudo siklus batasnya?`, r`A scaled van der Pol oscillator satisfies $x''-\mu(4-x^2)x'+x=0$, with $\mu>0$ very small. What is the amplitude of its limit cycle?`], '', 4, [r`Untuk $\mu$ kecil geraknya hampir $x=a\cos t$. Suku dengan $x'$ menambah energi dengan daya $\mu(4-x^2)x'^2$. Dalam satu putaran jumlahnya harus nol:

$$\int_0^{2\pi}(4-a^2\cos^2t)\,a^2\sin^2t\,dt=4\pi a^2-\frac{\pi a^4}4=0$$

Jadi $a^2=16$ dan $a=4$. Untuk $a$ yang lebih kecil energinya bertambah, dan untuk yang lebih besar berkurang, jadi siklus ini stabil.`, r`For small $\mu$ the motion is almost $x=a\cos t$. The term with $x'$ adds energy at the power $\mu(4-x^2)x'^2$. Over one round this must add up to zero:

$$\int_0^{2\pi}(4-a^2\cos^2t)\,a^2\sin^2t\,dt=4\pi a^2-\frac{\pi a^4}4=0$$

So $a^2=16$ and $a=4$. For smaller $a$ the energy grows, and for larger $a$ it falls, so this cycle is stable.`], 0)),
];


const K60 = (tan(60 * D) / cos(60 * D)) ** (1 / 6) / 2 ** (1 / 12);
const OLYMPIAD = [
  exam('pd-o-tiga-fungsi', 'pd-otonom', 45, ['Tiga fungsi, satu hasil kali', 'Three functions, one product'],
    [r`Fungsi $f$, $g$, dan $h$ bernilai real dan bisa diturunkan di sebuah selang terbuka yang memuat 0. Di selang itu berlaku

$$f'=2f^2gh+\frac1{gh},\qquad g'=fg^2h+\frac4{fh},\qquad h'=3fgh^2+\frac1{fg}$$

dan $f(0)=g(0)=h(0)=1$. Tanda aksen menyatakan turunan terhadap $x$.

Soal aslinya: cari rumus eksplisit untuk $f(x)$ di sekitar 0. Ketiga persamaan itu saling terkait, jadi tidak bisa diselesaikan satu per satu. Tetapi ada satu gabungan dari ketiga fungsi yang memenuhi persamaan sendiri.`, r`The functions $f$, $g$ and $h$ are real and differentiable on an open interval that contains 0. On this interval

$$f'=2f^2gh+\frac1{gh},\qquad g'=fg^2h+\frac4{fh},\qquad h'=3fgh^2+\frac1{fg}$$

and $f(0)=g(0)=h(0)=1$. The prime denotes the derivative with respect to $x$.

The original problem: find an explicit formula for $f(x)$ near 0. The three equations are linked, so they cannot be solved one by one. But there is one combination of the three functions that satisfies an equation of its own.`], putnam(2009),
    [r`Tulis $k=fgh$ dan hitung $\frac{k'}k=\frac{f'}f+\frac{g'}g+\frac{h'}h$.`, r`Write $k=fgh$ and compute $\frac{k'}k=\frac{f'}f+\frac{g'}g+\frac{h'}h$.`],
    part([r`Cari persamaan diferensial untuk $k=fgh$. Berapa $k'(0)$?`, r`Find a differential equation for $k=fgh$. What is $k'(0)$?`], '', 12, [r`Bagi setiap persamaan dengan fungsinya sendiri:

$$\frac{f'}f=2k+\frac1k,\qquad\frac{g'}g=k+\frac4k,\qquad\frac{h'}h=3k+\frac1k$$

Menurut aturan hasil kali, jumlah ketiganya adalah $\frac{k'}k$. Jadi $\frac{k'}k=6k+\frac6k$, atau

$$k'=6k^2+6$$

Persamaan ini hanya memuat $k$. Di $x=0$ berlaku $k=1$, jadi $k'(0)=12$.`, r`Divide every equation by its own function:

$$\frac{f'}f=2k+\frac1k,\qquad\frac{g'}g=k+\frac4k,\qquad\frac{h'}h=3k+\frac1k$$

By the product rule the sum of the three is $\frac{k'}k$. So $\frac{k'}k=6k+\frac6k$, or

$$k'=6k^2+6$$

This equation contains only $k$. At $x=0$ we have $k=1$, so $k'(0)=12$.`], 0),
    part([r`Selesaikan persamaan untuk $k$. Berapa $k\left(\frac\pi{72}\right)$?`, r`Solve the equation for $k$. What is $k\left(\frac\pi{72}\right)$?`], '', sqrt(3), [r`Pisahkan variabelnya: $\frac{dk}{k^2+1}=6\,dx$. Integralnya $\arctan k=6x+c$. Dari $k(0)=1$ didapat $c=\frac\pi4$, jadi

$$k(x)=\tan\left(6x+\frac\pi4\right)$$

Di $x=\frac\pi{72}$ sudutnya $\frac\pi{12}+\frac\pi4=\frac\pi3$, dan $\tan60°=\sqrt3=1.732$.`, r`Separate the variables: $\frac{dk}{k^2+1}=6\,dx$. The integral is $\arctan k=6x+c$. From $k(0)=1$ we get $c=\frac\pi4$, so

$$k(x)=\tan\left(6x+\frac\pi4\right)$$

At $x=\frac\pi{72}$ the angle is $\frac\pi{12}+\frac\pi4=\frac\pi3$, and $\tan60°=\sqrt3=1.732$.`]),
    part([r`Solusinya tidak ada untuk semua $x$. Di $x>0$ berapa solusi itu berakhir karena nilainya menuju tak hingga?`, r`The solution does not exist for all $x$. At which $x>0$ does it end because its value tends to infinity?`], '', PI / 24, [r`Tangen menuju tak hingga kalau sudutnya mendekati $\frac\pi2$. Jadi $6x+\frac\pi4=\frac\pi2$, dan $x=\frac\pi{24}=0.131$. Karena $k$ menuju tak hingga dan $\frac{f'}f$ positif, $f$, $g$, dan $h$ juga menuju tak hingga di sana. Rumus yang dicari berlaku untuk $-\frac\pi{24}<x<\frac\pi{24}$.`, r`The tangent tends to infinity when its angle approaches $\frac\pi2$. So $6x+\frac\pi4=\frac\pi2$, and $x=\frac\pi{24}=0.131$. Since $k$ tends to infinity and $\frac{f'}f$ is positive, $f$, $g$ and $h$ also tend to infinity there. The formula we look for holds for $-\frac\pi{24}<x<\frac\pi{24}$.`]),
    part([r`Cari rumus untuk $f(x)$. Berapa $f\left(\frac\pi{72}\right)$?`, r`Find the formula for $f(x)$. What is $f\left(\frac\pi{72}\right)$?`], '', K60, [r`Dari (a) $\frac{f'}f=2k+\frac1k$ dengan $k$ yang sudah diketahui. Tulis $u=6x+\frac\pi4$, jadi $dx=\frac{du}6$:

$$\ln f=\frac16\int(2\tan u+\cot u)\,du=\frac16\left(-2\ln\cos u+\ln\sin u\right)+c$$

Di $x=0$ berlaku $u=\frac\pi4$ dan $f=1$. Di sana $\frac{\sin u}{\cos^2u}=\sqrt2$, jadi

$$f(x)=2^{-1/12}\left(\frac{\sin(6x+\frac\pi4)}{\cos^2(6x+\frac\pi4)}\right)^{1/6}\qquad\blacksquare$$

Di $u=60°$ kurungnya $\frac{0.866}{0.25}=3.464$, dan $f=1.161$.`, r`From (a) $\frac{f'}f=2k+\frac1k$ with $k$ now known. Write $u=6x+\frac\pi4$, so $dx=\frac{du}6$:

$$\ln f=\frac16\int(2\tan u+\cot u)\,du=\frac16\left(-2\ln\cos u+\ln\sin u\right)+c$$

At $x=0$ we have $u=\frac\pi4$ and $f=1$. There $\frac{\sin u}{\cos^2u}=\sqrt2$, so

$$f(x)=2^{-1/12}\left(\frac{\sin(6x+\frac\pi4)}{\cos^2(6x+\frac\pi4)}\right)^{1/6}\qquad\blacksquare$$

At $u=60°$ the bracket is $\frac{0.866}{0.25}=3.464$, and $f=1.161$.`])),
  exam('pd-o-tumbuh', 'pd-arah', 45, ['Tumbuh tanpa rumus', 'Growing without a formula'],
    [r`Fungsi $f$ terdefinisi untuk $x>1$, bisa diturunkan, dan memenuhi

$$f'(x)=\frac{x^2-f(x)^2}{x^2\left(f(x)^2+1\right)}$$

Soal aslinya: buktikan bahwa $\lim_{x\to\infty}f(x)=\infty$, apa pun nilai awalnya.

Persamaan ini tidak punya solusi yang bisa ditulis dengan rumus. Jadi buktinya harus memakai persamaan itu sendiri: tanda dan besar kemiringannya di setiap daerah bidang $(x,f)$. Bagian (a) sampai (c) menyiapkan langkah-langkahnya, dan buktinya lengkap di (c). Bagian (d) adalah tambahan.`, r`The function $f$ is defined for $x>1$, is differentiable, and satisfies

$$f'(x)=\frac{x^2-f(x)^2}{x^2\left(f(x)^2+1\right)}$$

The original problem: prove that $\lim_{x\to\infty}f(x)=\infty$, whatever its starting value is.

This equation has no solution that can be written as a formula. So the proof must use the equation itself: the sign and the size of the slope in each region of the $(x,f)$ plane. Parts (a) to (c) prepare the steps, and the proof is completed in (c). Part (d) is an addition.`], putnam(2009),
    [r`Lihat tanda $f'$ di daerah $\lvert f\rvert<x$ dan di daerah $\lvert f\rvert>x$. Lalu tanyakan: kalau $f$ terbatas, seberapa besar $f'$ untuk $x$ yang besar?`, r`Look at the sign of $f'$ in the region $\lvert f\rvert<x$ and in the region $\lvert f\rvert>x$. Then ask: if $f$ is bounded, how large is $f'$ for large $x$?`],
    part([r`Sebuah solusi melewati titik $f(2)=1$. Berapa kemiringannya di sana, $f'(2)$?`, r`A solution passes through the point $f(2)=1$. What is its slope there, $f'(2)$?`], '', 0.375, [r`Masukkan $x=2$ dan $f=1$:

$$f'(2)=\frac{4-1}{4\cdot(1+1)}=\frac38$$

Kemiringannya positif di seluruh daerah $\lvert f\rvert<x$, sebab di sana pembilangnya positif.`, r`Insert $x=2$ and $f=1$:

$$f'(2)=\frac{4-1}{4\cdot(1+1)}=\frac38$$

The slope is positive in the whole region $\lvert f\rvert<x$, because the numerator is positive there.`], 0),
    part([r`Solusi lain mulai di $f(2)=10$, jadi di luar daerah $\lvert f\rvert<x$. Di sana $f$ turun. Tunjukkan bahwa $f'>-\frac1{x^2}$. Paling banyak berapa $f$ bisa turun seluruhnya untuk $x\ge2$?`, r`Another solution starts at $f(2)=10$, so outside the region $\lvert f\rvert<x$. There $f$ falls. Show that $f'>-\frac1{x^2}$. By how much can $f$ fall at most in total for $x\ge2$?`], '', 0.5, [r`Untuk $\lvert f\rvert>x$ berlaku

$$-f'=\frac{f^2-x^2}{x^2(f^2+1)}<\frac{f^2+1}{x^2(f^2+1)}=\frac1{x^2}$$

Jadi seluruh penurunannya kurang dari $\int_2^\infty\frac{dx}{x^2}=\frac12$. Sementara itu $x$ terus membesar, jadi pada suatu saat $x$ menyusul $f$, dan solusinya masuk ke daerah $\lvert f\rvert<x$. Kalau $f<-x$, $f$ juga turun dengan jumlah yang terbatas, dan solusinya masuk dengan cara yang sama.`, r`For $\lvert f\rvert>x$ we have

$$-f'=\frac{f^2-x^2}{x^2(f^2+1)}<\frac{f^2+1}{x^2(f^2+1)}=\frac1{x^2}$$

So the total fall is less than $\int_2^\infty\frac{dx}{x^2}=\frac12$. Meanwhile $x$ keeps growing, so at some moment $x$ catches up with $f$, and the solution enters the region $\lvert f\rvert<x$. If $f<-x$, $f$ also falls by a limited amount, and the solution enters in the same way.`]),
    part([r`Andaikan $\lvert f(x)\rvert\le3$ untuk semua $x$. Berapa nilai terkecil yang mungkin untuk $f'$ kalau $x\ge3\sqrt2$? Lalu selesaikan bukti soal aslinya.`, r`Suppose $\lvert f(x)\rvert\le3$ for all $x$. What is the smallest possible value of $f'$ if $x\ge3\sqrt2$? Then complete the proof of the original problem.`], '', 0.05, [r`Bagi pembilang dan penyebut dengan $x^2$. Untuk $x\ge3\sqrt2$ berlaku $\frac{f^2}{x^2}\le\frac9{18}=\frac12$, dan $f^2+1\le10$:

$$f'=\frac{1-f^2/x^2}{f^2+1}\ge\frac{1-\frac12}{10}=0.05$$

**Langkah 1: solusinya masuk.** Menurut (b) setiap solusi akhirnya ada di daerah $\lvert f\rvert<x$.

**Langkah 2: solusinya tidak keluar lagi.** Di garis $f=x$ kemiringannya 0, sedangkan garis itu naik dengan kemiringan 1. Jadi solusi tidak bisa menembus garis itu ke atas. Di $f=-x$ kemiringannya juga 0, sedangkan garis itu turun, jadi ke bawah pun tidak bisa. Di dalam daerah itu $f$ selalu naik.

**Langkah 3: $f$ tidak terbatas.** Andaikan $\lvert f\rvert\le M$ untuk semua $x$. Perhitungan di atas, dengan $M$ di tempat 3, memberi $f'\ge\frac1{2(M^2+1)}$ untuk $x\ge M\sqrt2$. Kemiringan yang selalu lebih besar dari bilangan positif yang tetap membawa $f$ melewati $M$. Itu bertentangan dengan pengandaian.

Jadi $f$ naik dan tidak terbatas, artinya $f(x)\to\infty$. $\blacksquare$`, r`Divide numerator and denominator by $x^2$. For $x\ge3\sqrt2$ we have $\frac{f^2}{x^2}\le\frac9{18}=\frac12$, and $f^2+1\le10$:

$$f'=\frac{1-f^2/x^2}{f^2+1}\ge\frac{1-\frac12}{10}=0.05$$

**Step 1: the solution enters.** By (b) every solution ends up in the region $\lvert f\rvert<x$.

**Step 2: it does not leave again.** On the line $f=x$ the slope is 0, while the line itself rises with slope 1. So a solution cannot cross that line upwards. On $f=-x$ the slope is also 0, while the line falls, so it cannot leave downwards either. Inside this region $f$ always rises.

**Step 3: $f$ is unbounded.** Suppose $\lvert f\rvert\le M$ for all $x$. The calculation above, with $M$ in place of 3, gives $f'\ge\frac1{2(M^2+1)}$ for $x\ge M\sqrt2$. A slope that always exceeds a fixed positive number takes $f$ beyond $M$. This contradicts the assumption.

So $f$ rises and is unbounded, which means that $f(x)\to\infty$. $\blacksquare$`]),
    part([r`Seberapa cepat $f$ tumbuh? Berapa $\lim_{x\to\infty}\frac{f(x)^3}x$?`, r`How fast does $f$ grow? What is $\lim_{x\to\infty}\frac{f(x)^3}x$?`], '', 3, [r`Di dalam daerah $\lvert f\rvert<x$ berlaku $f'\le\frac1{f^2+1}$. Karena $f\to\infty$, kemiringannya menuju 0, jadi $\frac fx\to0$. Maka

$$(f^2+1)\,f'=1-\frac{f^2}{x^2}\longrightarrow1$$

Ruas kiri adalah turunan dari $\frac{f^3}3+f$. Kalau turunan sebuah fungsi menuju 1, fungsi itu dibagi $x$ juga menuju 1. Suku $\frac fx$ menuju 0, jadi $\frac{f^3}{3x}\to1$, dan limitnya 3. Untuk $x$ besar $f\approx\sqrt[3]{3x}$.`, r`Inside the region $\lvert f\rvert<x$ we have $f'\le\frac1{f^2+1}$. Since $f\to\infty$, the slope tends to 0, so $\frac fx\to0$. Hence

$$(f^2+1)\,f'=1-\frac{f^2}{x^2}\longrightarrow1$$

The left side is the derivative of $\frac{f^3}3+f$. If the derivative of a function tends to 1, the function divided by $x$ also tends to 1. The term $\frac fx$ tends to 0, so $\frac{f^3}{3x}\to1$, and the limit is 3. For large $x$, $f\approx\sqrt[3]{3x}$.`], 0)),
  exam('pd-o-lima-nol', 'pd-linear', 45, ['Lima nol menyisakan dua', 'Five zeros leave two'],
    [r`Fungsi $f$ bernilai real dan punya turunan ketiga di seluruh garis bilangan. Fungsi itu punya paling sedikit lima **nol** yang berbeda, artinya ada paling sedikit lima bilangan $x$ dengan $f(x)=0$.

Soal aslinya: buktikan bahwa fungsi

$$f+6f'+12f''+8f'''$$

punya paling sedikit dua nol yang berbeda.

Yang diperlukan ada dua. Yang pertama **teorema Rolle**: di antara dua nol sebuah fungsi yang bisa diturunkan selalu ada paling sedikit satu nol turunannya. Yang kedua notasi operator $D=\frac d{dx}$, sehingga ungkapan di atas bisa ditulis $(1+6D+12D^2+8D^3)f$.`, r`The function $f$ is real and has a third derivative on the whole number line. It has at least five distinct **zeros**, which means that there are at least five numbers $x$ with $f(x)=0$.

The original problem: prove that the function

$$f+6f'+12f''+8f'''$$

has at least two distinct zeros.

Two things are needed. The first is **Rolle's theorem**: between two zeros of a differentiable function there is always at least one zero of its derivative. The second is the operator notation $D=\frac d{dx}$, so that the expression above can be written as $(1+6D+12D^2+8D^3)f$.`], putnam(2015),
    [r`Faktorkan $1+6D+12D^2+8D^3$. Lalu tulis setiap faktor sebagai sebuah turunan dengan bantuan faktor integrasi $e^{x/2}$.`, r`Factor $1+6D+12D^2+8D^3$. Then write each factor as a derivative with the help of the integrating factor $e^{x/2}$.`],
    part([r`Polinom $1+6r+12r^2+8r^3$ punya satu akar yang rangkap tiga. Berapa akar itu?`, r`The polynomial $1+6r+12r^2+8r^3$ has a single triple root. What is it?`], '', -0.5, [r`Koefisien $1,6,12,8$ adalah koefisien binomial $1,3,3,1$ dikali $1,2,4,8$. Jadi polinom itu $(1+2r)^3$, dengan akar rangkap tiga $r=-\frac12$. Operatornya juga terurai: $(1+2D)^3$.`, r`The coefficients $1,6,12,8$ are the binomial coefficients $1,3,3,1$ times $1,2,4,8$. So the polynomial is $(1+2r)^3$, with the triple root $r=-\frac12$. The operator factors in the same way: $(1+2D)^3$.`], 0),
    part([r`Tunjukkan bahwa $f+6f'+12f''+8f'''=c\,e^{-x/2}\left(e^{x/2}f\right)'''$ dengan sebuah bilangan $c$. Berapa $c$? Lalu buktikan soal aslinya.`, r`Show that $f+6f'+12f''+8f'''=c\,e^{-x/2}\left(e^{x/2}f\right)'''$ with a number $c$. What is $c$? Then prove the original problem.`], '', 8, [r`**Satu faktor.** Menurut aturan hasil kali $\left(e^{x/2}f\right)'=e^{x/2}\left(\frac12f+f'\right)$. Jadi

$$(1+2D)f=f+2f'=2e^{-x/2}\left(e^{x/2}f\right)'$$

**Tiga faktor.** Pakai rumus itu tiga kali. Faktor $e^{-x/2}$ dan $e^{x/2}$ di tengah saling menghapus, dan yang tersisa

$$(1+2D)^3f=8\,e^{-x/2}\left(e^{x/2}f\right)'''$$

**Bukti.** Tulis $F=e^{x/2}f$. Karena $e^{x/2}$ tidak pernah nol, $F$ punya nol yang sama dengan $f$, jadi paling sedikit lima. Menurut teorema Rolle $F'$ punya paling sedikit empat nol, $F''$ paling sedikit tiga, dan $F'''$ paling sedikit dua. Faktor $8e^{-x/2}$ tidak pernah nol, jadi fungsi di soal punya paling sedikit dua nol. $\blacksquare$`, r`**One factor.** By the product rule $\left(e^{x/2}f\right)'=e^{x/2}\left(\frac12f+f'\right)$. So

$$(1+2D)f=f+2f'=2e^{-x/2}\left(e^{x/2}f\right)'$$

**Three factors.** Use this formula three times. The factors $e^{-x/2}$ and $e^{x/2}$ in the middle cancel, and what is left is

$$(1+2D)^3f=8\,e^{-x/2}\left(e^{x/2}f\right)'''$$

**Proof.** Write $F=e^{x/2}f$. Since $e^{x/2}$ is never zero, $F$ has the same zeros as $f$, so at least five. By Rolle's theorem $F'$ has at least four zeros, $F''$ at least three, and $F'''$ at least two. The factor $8e^{-x/2}$ is never zero, so the function of the problem has at least two zeros. $\blacksquare$`], 0),
    part([r`Sebuah contoh dengan lima nol adalah $f(x)=x(x^2-1)(x^2-4)$. Berapa nilai $f+6f'+12f''+8f'''$ di $x=0$?`, r`An example with five zeros is $f(x)=x(x^2-1)(x^2-4)$. What is the value of $f+6f'+12f''+8f'''$ at $x=0$?`], '', -216, [r`Uraikan $f(x)=x^5-5x^3+4x$. Di 0 berlaku $f=0$, $f'=4$, $f''=0$, dan $f'''=-5\cdot6=-30$. Jadi nilainya $6\cdot4+8\cdot(-30)=-216$.

Untuk $x$ positif yang besar nilainya positif, sebab $x^5$ menang. Jadi di kanan 0 memang ada perubahan tanda, sesuai dengan (b).`, r`Expand $f(x)=x^5-5x^3+4x$. At 0 we have $f=0$, $f'=4$, $f''=0$ and $f'''=-5\cdot6=-30$. So the value is $6\cdot4+8\cdot(-30)=-216$.

For large positive $x$ the value is positive, because $x^5$ wins. So there is indeed a change of sign to the right of 0, as (b) says.`], 0),
    part([r`Sebuah fungsi yang bisa diturunkan lima kali punya 9 nol yang berbeda. Paling sedikit berapa nol yang dimiliki $(1+2D)^5f$?`, r`A function that can be differentiated five times has 9 distinct zeros. At least how many zeros does $(1+2D)^5f$ have?`], '', 4, [r`Seperti di (b), $(1+2D)^5f=32\,e^{-x/2}\left(e^{x/2}f\right)^{(5)}$. Setiap turunan menghilangkan paling banyak satu nol, jadi yang pasti tersisa $9-5=4$.`, r`As in (b), $(1+2D)^5f=32\,e^{-x/2}\left(e^{x/2}f\right)^{(5)}$. Every derivative loses at most one zero, so $9-5=4$ are sure to be left.`], 0)),
  exam('pd-o-mulai-lagi', 'pd-impuls', 50, ['Percepatan yang naik, kecepatan yang hilang', 'Rising acceleration, lost velocity'],
    [r`Kamu memilih sebuah bilangan bulat $n\ge0$ dan waktu $t_0<t_1<\dots<t_n$ yang berjarak **paling sedikit 1**: $t_{k+1}\ge t_k+1$. Setelah itu fungsi $f$ ditentukan oleh aturan berikut.

Pertama, $f(t)$ kontinu untuk $t\ge t_0$, dan $f(t_0)=\frac12$. Kedua, di setiap $t_k$ kecepatannya mulai lagi dari nol: $f'(t)\to0$ kalau $t\to t_k$ dari kanan. Ketiga, di antara $t_k$ dan $t_{k+1}$ percepatannya tetap, $f''(t)=k+1$. Setelah $t_n$ percepatannya $n+1$ seterusnya.

Bayangkan sebuah mobil dengan gigi yang makin kuat. Setiap pindah gigi percepatannya bertambah 1, tetapi kecepatannya hilang, dan kamu harus menunggu paling sedikit satu satuan waktu sebelum pindah lagi.

Yang dicari: dari semua pilihan $n$ dan $t_0,\dots,t_n$, berapa $T$ terkecil dengan $f(t_0+T)=2023$?`, r`You choose a whole number $n\ge0$ and times $t_0<t_1<\dots<t_n$ that are **at least 1** apart: $t_{k+1}\ge t_k+1$. The function $f$ is then determined by the following rules.

First, $f(t)$ is continuous for $t\ge t_0$, and $f(t_0)=\frac12$. Second, at every $t_k$ the velocity starts again from zero: $f'(t)\to0$ as $t\to t_k$ from the right. Third, between $t_k$ and $t_{k+1}$ the acceleration is constant, $f''(t)=k+1$. After $t_n$ the acceleration stays $n+1$.

Think of a car with stronger and stronger gears. With every change of gear the acceleration grows by 1, but the velocity is lost, and you must wait at least one unit of time before changing again.

The aim: over all choices of $n$ and $t_0,\dots,t_n$, what is the smallest $T$ with $f(t_0+T)=2023$?`], putnam(2023),
    [r`Tulis kenaikan $f$ di setiap potongan dengan panjangnya, $s_k$. Lalu tanyakan: potongan mana yang sebaiknya sesingkat mungkin?`, r`Write the rise of $f$ in each stretch in terms of its length $s_k$. Then ask: which stretches should be as short as possible?`],
    part([r`Berapa kenaikan $f$ selama potongan dengan $k=2$ yang panjangnya 3?`, r`By how much does $f$ rise during a stretch with $k=2$ of length 3?`], '', 13.5, [r`Kecepatannya mulai dari 0 dan percepatannya $k+1=3$. Jadi kecepatan setelah waktu $s$ adalah $(k+1)s$, dan kenaikannya

$$\frac{(k+1)s^2}2=\frac{3\cdot9}2=13.5$$`, r`The velocity starts from 0 and the acceleration is $k+1=3$. So the velocity after the time $s$ is $(k+1)s$, and the rise is

$$\frac{(k+1)s^2}2=\frac{3\cdot9}2=13.5$$`], 0),
    part([r`Tulis $s_k$ untuk panjang potongan ke-$k$, dan $s_n$ untuk waktu dari $t_n$ sampai $f$ mencapai 2023. Berapa $\sum_{k=0}^n(k+1)s_k^2$ seharusnya?`, r`Write $s_k$ for the length of the $k$-th stretch, and $s_n$ for the time from $t_n$ until $f$ reaches 2023. What must $\sum_{k=0}^n(k+1)s_k^2$ be?`], '', 4045, [r`Jumlah semua kenaikan harus $2023-\frac12$. Menurut (a) jumlah itu $\frac12\sum(k+1)s_k^2$. Jadi

$$\sum_{k=0}^n(k+1)s_k^2=2\left(2023-\tfrac12\right)=4045$$

Yang harus dibuat sekecil mungkin adalah $T=s_0+s_1+\dots+s_n$, dengan $s_k\ge1$ untuk $k<n$.`, r`All rises together must be $2023-\frac12$. By (a) this sum is $\frac12\sum(k+1)s_k^2$. So

$$\sum_{k=0}^n(k+1)s_k^2=2\left(2023-\tfrac12\right)=4045$$

What must be made as small as possible is $T=s_0+s_1+\dots+s_n$, with $s_k\ge1$ for $k<n$.`], 0),
    part([r`Berapa $T$ kalau kamu tidak pernah memulai lagi, jadi $n=0$?`, r`What is $T$ if you never start again, so $n=0$?`], '', sqrt(4045), [r`Hanya ada satu potongan dengan percepatan 1: $s_0^2=4045$, jadi $T=63.6$.`, r`There is only one stretch, with acceleration 1: $s_0^2=4045$, so $T=63.6$.`]),
    part([r`Berapa $T$ terbaik dengan $n=1$?`, r`What is the best $T$ with $n=1$?`], '', 1 + sqrt(2022), [r`Potongan pertama hanya punya percepatan 1, jadi buat sesingkat mungkin: $s_0=1$. Lalu $2s_1^2=4045-1$, jadi $s_1=\sqrt{2022}=44.97$ dan $T=45.97$. Itu sudah jauh lebih cepat daripada (c).`, r`The first stretch has only the acceleration 1, so make it as short as possible: $s_0=1$. Then $2s_1^2=4045-1$, so $s_1=\sqrt{2022}=44.97$ and $T=45.97$. This is already much faster than (c).`]),
    part([r`Berapa $T$ terkecil dari semua pilihan? Buktikan juga bahwa semua potongan kecuali yang terakhir sebaiknya sepanjang 1.`, r`What is the smallest $T$ over all choices? Prove also that all stretches except the last should have length 1.`], '', 29, [r`**Kenapa potongannya 1.** Balik pertanyaannya: untuk $T$ dan $n$ yang tetap, buat $\sum(k+1)s_k^2$ sebesar mungkin. Ungkapan ini cembung di setiap $s_k$. Kalau dua potongan $s_i$ dan $s_j$ sama-sama masih bisa dipendekkan, memindahkan waktu dari yang satu ke yang lain memperbesar jumlah itu di salah satu arahnya. Jadi di pilihan terbaik paling banyak satu potongan yang lebih panjang dari batas bawahnya. Yang paling menguntungkan untuk dipanjangkan adalah yang percepatannya terbesar, yaitu yang terakhir.

**Hitung.** Dengan $s_0=\dots=s_{n-1}=1$ jumlah $n$ suku pertama $1+2+\dots+n=\frac{n(n+1)}2$. Jadi

$$T(n)=n+\sqrt{\frac{4045-\frac{n(n+1)}2}{n+1}}$$

| $n$ | $T(n)$ |
| 7 | 29.38 |
| 8 | 29.11 |
| 9 | $9+\sqrt{\frac{4000}{10}}=29$ |
| 10 | 29.05 |
| 11 | 29.21 |

Yang terkecil $T=29$, di $n=9$. Untuk $n$ yang lebih kecil atau lebih besar $T(n)$ terus naik. $\blacksquare$`, r`**Why the lengths are 1.** Turn the question around: for fixed $T$ and $n$, make $\sum(k+1)s_k^2$ as large as possible. This expression is convex in every $s_k$. If two stretches $s_i$ and $s_j$ can both still be shortened, moving time from one to the other increases the sum in one of the two directions. So in the best choice at most one stretch is longer than its lower limit. The one worth lengthening is the one with the largest acceleration, the last.

**Compute.** With $s_0=\dots=s_{n-1}=1$ the first $n$ terms add up to $1+2+\dots+n=\frac{n(n+1)}2$. So

$$T(n)=n+\sqrt{\frac{4045-\frac{n(n+1)}2}{n+1}}$$

| $n$ | $T(n)$ |
| 7 | 29.38 |
| 8 | 29.11 |
| 9 | $9+\sqrt{\frac{4000}{10}}=29$ |
| 10 | 29.05 |
| 11 | 29.21 |

The smallest is $T=29$, at $n=9$. For smaller or larger $n$, $T(n)$ keeps growing. $\blacksquare$`], 0)),
  exam('pd-o-tolak', 'pd-homogen', 40, ['Pegas yang menolak', 'A spring that repels'],
    [r`Sebuah pegas biasa menarik benda kembali ke titik setimbangnya. Di soal ini gayanya terbalik: sebuah partikel bermassa $m$ di garis lurus **ditolak** dari titik asal dengan gaya $F=+m\alpha^2x$. Jadi makin jauh partikelnya, makin kuat ia didorong menjauh. Di sini $\alpha=0.5$ per detik.

Menurut hukum Newton

$$x''=\alpha^2x$$

Partikel pertama dilepas dari keadaan diam di $x_0=4$ m. Partikel lain muncul di bagian (b) dan (e). Partikel-partikel itu tidak saling mempengaruhi.

Yang berguna di sini adalah fungsi hiperbolik $\cosh u=\frac{e^u+e^{-u}}2$ dan $\sinh u=\frac{e^u-e^{-u}}2$. Turunan $\cosh$ adalah $\sinh$, dan sebaliknya.`, r`An ordinary spring pulls a body back to its equilibrium. In this problem the force is reversed: a particle of mass $m$ on a straight line is **repelled** from the origin with the force $F=+m\alpha^2x$. So the farther the particle is, the harder it is pushed away. Here $\alpha=0.5$ per second.

By Newton's law

$$x''=\alpha^2x$$

The first particle is released from rest at $x_0=4$ m. Other particles appear in parts (b) and (e). The particles do not influence each other.

Useful here are the hyperbolic functions $\cosh u=\frac{e^u+e^{-u}}2$ and $\sinh u=\frac{e^u-e^{-u}}2$. The derivative of $\cosh$ is $\sinh$, and the other way round.`], { source: { name: 'USAPhO 2012, soal B1 (ditulis ulang, dengan angka; (d) dan (e) ditambahkan)', url: 'https://www.aapt.org/physicsteam/upload/USAPhO-2012-Solutions.pdf' } },
    [r`Solusi umumnya $x=Ae^{\alpha t}+Be^{-\alpha t}$. Dua partikel saling mendekat dalam jangka panjang kalau bagian yang tumbuh, $Ae^{\alpha t}$, sama untuk keduanya.`, r`The general solution is $x=Ae^{\alpha t}+Be^{-\alpha t}$. Two particles approach each other in the long run if the growing part, $Ae^{\alpha t}$, is the same for both.`],
    part([r`Berapa jarak partikel pertama dari titik asal setelah 3 detik, dalam meter?`, r`How far from the origin is the first particle after 3 seconds, in metres?`], '', 4 * cosh(1.5), [r`Coba $x=e^{rt}$ di persamaannya: $r^2=\alpha^2$, jadi $r=\pm\alpha$. Syarat awalnya $x(0)=4$ dan $x'(0)=0$ memberi $A=B=2$:

$$x(t)=x_0\cosh\alpha t=4\cosh1.5=9.41\text{ m}$$`, r`Try $x=e^{rt}$ in the equation: $r^2=\alpha^2$, so $r=\pm\alpha$. The initial conditions $x(0)=4$ and $x'(0)=0$ give $A=B=2$:

$$x(t)=x_0\cosh\alpha t=4\cosh1.5=9.41\text{ m}$$`]),
    part([r`Partikel kedua berangkat dari titik asal pada saat yang sama, dengan kecepatan $v_0$ ke arah partikel pertama. Untuk $v_0$ berapa (dalam m/s) jarak kedua partikel itu menuju nol dalam jangka panjang?`, r`A second particle leaves the origin at the same moment, with the velocity $v_0$ towards the first particle. For which $v_0$ (in m/s) does the distance between the two particles tend to zero in the long run?`], '', 2, [r`Untuk partikel kedua $x(0)=0$ dan $x'(0)=v_0$, jadi $x=\frac{v_0}\alpha\sinh\alpha t$. Bagian yang tumbuh di sini $\frac{v_0}{2\alpha}e^{\alpha t}$, dan untuk partikel pertama $\frac{x_0}2e^{\alpha t}$. Keduanya sama kalau

$$v_0=\alpha x_0=0.5\cdot4=2\text{ m/s}$$

Untuk $v_0$ yang lebih kecil partikel kedua tertinggal makin jauh, dan untuk yang lebih besar ia menyusul.`, r`For the second particle $x(0)=0$ and $x'(0)=v_0$, so $x=\frac{v_0}\alpha\sinh\alpha t$. The growing part here is $\frac{v_0}{2\alpha}e^{\alpha t}$, and for the first particle $\frac{x_0}2e^{\alpha t}$. The two are equal if

$$v_0=\alpha x_0=0.5\cdot4=2\text{ m/s}$$

For a smaller $v_0$ the second particle falls farther and farther behind, and for a larger one it overtakes.`], 0),
    part([r`Dengan $v_0$ dari (b), berapa jarak kedua partikel itu setelah 4 detik, dalam meter?`, r`With the $v_0$ of (b), how far apart are the two particles after 4 seconds, in metres?`], '', 4 * exp(-2), [r`Kurangkan kedua solusinya. Yang tersisa hanya bagian yang meluruh:

$$x_0(\cosh\alpha t-\sinh\alpha t)=x_0e^{-\alpha t}=4e^{-2}=0.541\text{ m}$$

Padahal kedua partikel itu sendiri sudah berada sekitar 15 m dari titik asal.`, r`Subtract the two solutions. Only the decaying part is left:

$$x_0(\cosh\alpha t-\sinh\alpha t)=x_0e^{-\alpha t}=4e^{-2}=0.541\text{ m}$$

Yet the two particles themselves are already about 15 m from the origin.`]),
    part([r`Setelah berapa detik jarak partikel pertama dari titik asal menjadi tiga kali jarak awalnya?`, r`After how many seconds is the first particle three times as far from the origin as at the start?`], '', acosh(3) / 0.5, [r`Syaratnya $\cosh\alpha t=3$. Dengan $e^{\alpha t}=y$ ini menjadi $y^2-6y+1=0$, jadi $y=3+\sqrt8=5.83$:

$$t=\frac{\ln5.83}{0.5}=3.53\text{ s}$$`, r`The condition is $\cosh\alpha t=3$. With $e^{\alpha t}=y$ this becomes $y^2-6y+1=0$, so $y=3+\sqrt8=5.83$:

$$t=\frac{\ln5.83}{0.5}=3.53\text{ s}$$`]),
    part([r`Partikel ketiga dilempar dari 4 m ke arah titik asal dengan kecepatan 1.5 m/s. Seberapa dekat ia sampai ke titik asal sebelum berbalik, dalam meter?`, r`A third particle is thrown from 4 m towards the origin at 1.5 m/s. How close to the origin does it get before it turns back, in metres?`], '', sqrt(7), [r`Kalikan persamaannya dengan $x'$ dan integralkan: $x'^2-\alpha^2x^2$ tidak berubah. Ini hukum kekekalan energi. Di titik baliknya $x'=0$:

$$-\alpha^2x^2=1.5^2-\alpha^2\cdot16\quad\Rightarrow\quad x^2=16-\frac{2.25}{0.25}=7$$

Jadi jarak terdekatnya $\sqrt7=2.65$ m. Dengan kecepatan tepat 2 m/s hasilnya $x^2=0$: partikel itu mendekati titik asal selamanya tanpa pernah sampai.`, r`Multiply the equation by $x'$ and integrate: $x'^2-\alpha^2x^2$ does not change. This is the conservation of energy. At the turning point $x'=0$:

$$-\alpha^2x^2=1.5^2-\alpha^2\cdot16\quad\Rightarrow\quad x^2=16-\frac{2.25}{0.25}=7$$

So the closest distance is $\sqrt7=2.65$ m. With a speed of exactly 2 m/s the result is $x^2=0$: this particle approaches the origin forever without ever arriving.`])),
];

export const ODE_EXAM_TOPICS = [
  { id: 'pd-satu', items: FIRST }, { id: 'pd-dua', items: SECOND }, { id: 'pd-sistem', items: SYSTEM }, { id: 'pd-olimpiade', items: OLYMPIAD },
];
