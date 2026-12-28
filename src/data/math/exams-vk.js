// Exam and olympiad problems on complex variables; format in ../circuits/exam.js. tests/complex.test.js works out every answer another way.
import { exam, part, r } from '../circuits/exam.js';

const { PI, acos, acosh, atan, exp, log, sin, sqrt, tan } = Math;
const putnam = (year) => ({ source: { name: `Putnam ${year}`, url: `https://kskedlaya.org/putnam-archive/${year}.pdf` } });
const E0 = 8.854e-12;

const ANALYTIC = [
  exam('vk-x-bidang', 'vk-bidang', 30, ['Segi-12 dan fase yang melompat', 'A 12-gon and a jumping phase'],
    [r`Sebuah bilangan kompleks $z=x+iy$ adalah titik di bidang. Dalam bentuk polar $z=re^{i\theta}$, dengan $r=\lvert z\rvert$ jaraknya dari titik asal dan $\theta=\arg z$ sudutnya. Sudut itu hanya tertentu sampai kelipatan $2\pi$. Pada **cabang utama** kita pilih $-\pi<\theta\le\pi$, dan

$$\operatorname{Log}z=\ln\lvert z\rvert+i\theta,\qquad z^a=e^{a\operatorname{Log}z}$$

**Akar ke-$n$ dari 1** adalah $\omega^k$ dengan $\omega=e^{2\pi i/n}$ dan $k=0,\dots,n-1$. Mereka adalah titik sudut dari segi-$n$ beraturan di lingkaran satuan, dan $z^n-1=\prod_k(z-\omega^k)$.

Untuk bagian (a) dan (b) kita gambar segi-12 beraturan di lingkaran satuan, dengan titik sudut di akar ke-12 dari 1. Bagian yang lain berdiri sendiri.`, r`A complex number $z=x+iy$ is a point in the plane. In polar form $z=re^{i\theta}$, with $r=\lvert z\rvert$ its distance from the origin and $\theta=\arg z$ its angle. That angle is fixed only up to multiples of $2\pi$. On the **principal branch** we choose $-\pi<\theta\le\pi$, and

$$\operatorname{Log}z=\ln\lvert z\rvert+i\theta,\qquad z^a=e^{a\operatorname{Log}z}$$

The **$n$th roots of 1** are $\omega^k$ with $\omega=e^{2\pi i/n}$ and $k=0,\dots,n-1$. They are the corners of a regular $n$-gon in the unit circle, and $z^n-1=\prod_k(z-\omega^k)$.

For parts (a) and (b) we draw a regular 12-gon in the unit circle, with its corners at the 12th roots of 1. The other parts stand on their own.`], {},
    [r`Bagi $z^{12}-1$ dengan $z-1$. Untuk jaraknya, $\lvert1-\omega^k\rvert^2=2-2\cos\frac{2\pi k}{12}$.`, r`Divide $z^{12}-1$ by $z-1$. For the distances, $\lvert1-\omega^k\rvert^2=2-2\cos\frac{2\pi k}{12}$.`],
    part([r`Berapa hasil kali jarak dari satu titik sudut ke 11 titik sudut yang lain?`, r`What is the product of the distances from one corner to the other 11 corners?`], '', 12, [r`Ambil titik sudut di 1. Karena $\frac{z^{12}-1}{z-1}=1+z+\dots+z^{11}=\prod_{k=1}^{11}(z-\omega^k)$, hasil kali jaraknya adalah nilai dari jumlah itu di $z=1$: 12.

Untuk segi-$n$ apa pun hasilnya $n$.`, r`Take the corner at 1. Because $\frac{z^{12}-1}{z-1}=1+z+\dots+z^{11}=\prod_{k=1}^{11}(z-\omega^k)$, the product of the distances is the value of that sum at $z=1$: 12.

For any $n$-gon the result is $n$.`], 0),
    part([r`Berapa jumlah dari **kuadrat** kesebelas jarak itu?`, r`What is the sum of the **squares** of those 11 distances?`], '', 24, [r`$\sum_{k=0}^{11}\left(2-2\cos\frac{2\pi k}{12}\right)=24-0=24$, karena jumlah semua akar dari 1 adalah nol. Suku $k=0$ sendiri nol. Secara umum hasilnya $2n$.`, r`$\sum_{k=0}^{11}\left(2-2\cos\frac{2\pi k}{12}\right)=24-0=24$, because the roots of 1 add up to zero. The term $k=0$ itself is zero. In general the result is $2n$.`], 0),
    part([r`Berapa bagian real dari $(\sqrt3+i)^7$?`, r`What is the real part of $(\sqrt3+i)^7$?`], '', -64 * sqrt(3), [r`$\sqrt3+i=2e^{i\pi/6}$, jadi pangkat ketujuhnya $2^7e^{7\pi i/6}$. Bagian realnya $128\cos\frac{7\pi}6=-64\sqrt3=-110.9$.`, r`$\sqrt3+i=2e^{i\pi/6}$, so its seventh power is $2^7e^{7\pi i/6}$. The real part is $128\cos\frac{7\pi}6=-64\sqrt3=-110.9$.`]),
    part([r`Berapa nilai mutlak dari $(1+i)^i$ di cabang utama?`, r`What is the absolute value of $(1+i)^i$ on the principal branch?`], '', exp(-PI / 4), [r`$\operatorname{Log}(1+i)=\ln\sqrt2+\frac{i\pi}4$. Dikalikan dengan $i$ itu menjadi $i\ln\sqrt2-\frac\pi4$. Hanya bagian real dari pangkatnya yang mengubah besarnya, jadi nilai mutlaknya $e^{-\pi/4}=0.456$.`, r`$\operatorname{Log}(1+i)=\ln\sqrt2+\frac{i\pi}4$. Multiplied by $i$ that becomes $i\ln\sqrt2-\frac\pi4$. Only the real part of the exponent changes the size, so the absolute value is $e^{-\pi/4}=0.456$.`]),
    part([r`Hitung hasil kali $\prod_{k=1}^6\sin\frac{k\pi}7$.`, r`Compute the product $\prod_{k=1}^6\sin\frac{k\pi}7$.`], '', 7 / 64, [r`Jarak dari 1 ke $e^{2\pi ik/7}$ adalah $2\sin\frac{k\pi}7$. Seperti di bagian (a), hasil kali keenam jarak itu 7. Jadi hasil kali sinusnya $\frac7{2^6}=\frac7{64}=0.109$.`, r`The distance from 1 to $e^{2\pi ik/7}$ is $2\sin\frac{k\pi}7$. As in part (a), the product of those six distances is 7. So the product of the sines is $\frac7{2^6}=\frac7{64}=0.109$.`]),
    part([r`Sebuah alat ukur selalu menunjukkan fase di antara $-\pi$ dan $\pi$. Di tiga frekuensi berturut-turut ia menunjukkan 2.9, $-3.0$, dan $-2.6$ rad. Kita tahu bahwa fase yang sebenarnya berubah kurang dari $\pi$ di setiap langkah. Berapa rad fase itu naik dari frekuensi yang pertama ke yang terakhir?`, r`An instrument always shows the phase between $-\pi$ and $\pi$. At three frequencies in a row it shows 2.9, $-3.0$ and $-2.6$ rad. We know that the true phase changes by less than $\pi$ in every step. By how many rad does it rise from the first frequency to the last?`], '', 2 * PI - 5.5, [r`Lompatan dari 2.9 ke $-3.0$ terlalu besar, jadi alatnya melewati batas cabang. Fase yang sebenarnya $-3.0+2\pi=3.283$, lalu $-2.6+2\pi=3.683$. Kenaikannya $3.683-2.9=0.783$ rad.

Program pengolah sinyal menyebut langkah ini membuka lipatan fase.`, r`The jump from 2.9 to $-3.0$ is too large, so the instrument crossed the edge of the branch. The true phase is $-3.0+2\pi=3.283$, and then $-2.6+2\pi=3.683$. The rise is $3.683-2.9=0.783$ rad.

Signal processing programs call this step unwrapping the phase.`])),

  exam('vk-x-turunan', 'vk-turunan', 30, ['Mencari pasangan yang hilang', 'Finding the missing partner'],
    [r`Fungsi kompleks $f(z)=u(x,y)+iv(x,y)$ disebut **analitik** kalau ia punya turunan kompleks di setiap titik sebuah daerah. Itu terjadi tepat kalau bagian-bagiannya memenuhi **persamaan Cauchy-Riemann**

$$u_x=v_y,\qquad u_y=-v_x,$$

dengan indeks bawah untuk turunan parsial. Akibatnya $u$ dan $v$ keduanya **harmonik**: $u_{xx}+u_{yy}=0$. Sebaliknya, untuk setiap $u$ yang harmonik di seluruh bidang ada sebuah $v$, yang tertentu sampai sebuah konstanta. $v$ disebut pasangan harmoniknya.

Di sini ada dua fungsi: $u_1=e^{ax}\cos3y$ dengan $a>0$, dan $u_2=6x^2y+cy^3$. Untuk masing-masing kita cari $a$ atau $c$ supaya ia harmonik, dan pasangannya $v_1$ atau $v_2$ dengan $v(0,0)=0$. Tulis $f_1=u_1+iv_1$.`, r`A complex function $f(z)=u(x,y)+iv(x,y)$ is called **analytic** if it has a complex derivative at every point of a region. That happens exactly if its parts satisfy the **Cauchy-Riemann equations**

$$u_x=v_y,\qquad u_y=-v_x,$$

with subscripts for partial derivatives. As a consequence $u$ and $v$ are both **harmonic**: $u_{xx}+u_{yy}=0$. Conversely, for every $u$ that is harmonic in the whole plane there is a $v$, fixed up to a constant. $v$ is called its harmonic conjugate.

Here are two functions: $u_1=e^{ax}\cos3y$ with $a>0$, and $u_2=6x^2y+cy^3$. For each we look for the $a$ or $c$ that makes it harmonic, and for its partner $v_1$ or $v_2$ with $v(0,0)=0$. Write $f_1=u_1+iv_1$.`], {},
    [r`Integralkan $v_y=u_x$ terhadap $y$. Konstantanya masih boleh bergantung pada $x$, dan $v_x=-u_y$ menentukannya.`, r`Integrate $v_y=u_x$ with respect to $y$. The constant may still depend on $x$, and $v_x=-u_y$ fixes it.`],
    part([r`Untuk $a$ yang mana $u_1$ harmonik?`, r`For which $a$ is $u_1$ harmonic?`], '', 3, [r`$u_{xx}+u_{yy}=(a^2-9)\,e^{ax}\cos3y$. Itu nol di mana-mana hanya kalau $a^2=9$, jadi $a=3$.`, r`$u_{xx}+u_{yy}=(a^2-9)\,e^{ax}\cos3y$. That is zero everywhere only if $a^2=9$, so $a=3$.`], 0),
    part([r`Berapa $v_1\left(1,\frac\pi6\right)$?`, r`What is $v_1\left(1,\frac\pi6\right)$?`], '', exp(3), [r`$v_y=u_x=3e^{3x}\cos3y$ memberi $v_1=e^{3x}\sin3y$, dan $v_x=-u_y$ juga terpenuhi. Di titik itu $\sin\frac\pi2=1$, jadi nilainya $e^3=20.1$.`, r`$v_y=u_x=3e^{3x}\cos3y$ gives $v_1=e^{3x}\sin3y$, and $v_x=-u_y$ holds as well. At that point $\sin\frac\pi2=1$, so the value is $e^3=20.1$.`]),
    part([r`Sebuah petak kecil di sekitar $z=\frac{\ln2}3$ dipetakan oleh $f_1$. Berapa kali luasnya diperbesar?`, r`A small patch around $z=\frac{\ln2}3$ is mapped by $f_1$. By what factor is its area magnified?`], '', 36, [r`$f_1=e^{3x}(\cos3y+i\sin3y)=e^{3z}$, dengan turunan $3e^{3z}$. Di $z=\frac{\ln2}3$ turunannya $3\cdot2=6$. Setiap panjang diperbesar 6 kali, jadi luasnya $\lvert f_1'\rvert^2=36$ kali.`, r`$f_1=e^{3x}(\cos3y+i\sin3y)=e^{3z}$, with the derivative $3e^{3z}$. At $z=\frac{\ln2}3$ the derivative is $3\cdot2=6$. Every length is magnified 6 times, so the area $\lvert f_1'\rvert^2=36$ times.`]),
    part([r`Untuk $c$ yang mana $u_2$ harmonik?`, r`For which $c$ is $u_2$ harmonic?`], '', -2, [r`$u_{xx}+u_{yy}=12y+6cy$, dan itu nol untuk semua $y$ kalau $c=-2$.`, r`$u_{xx}+u_{yy}=12y+6cy$, and that is zero for all $y$ if $c=-2$.`], 0),
    part([r`Dengan $c$ itu, berapa $v_2(1,2)$?`, r`With that $c$, what is $v_2(1,2)$?`], '', 22, [r`$v_y=u_x=12xy$ memberi $v=6xy^2+g(x)$. Lalu $v_x=6y^2+g'(x)$ harus sama dengan $-u_y=-6x^2+6y^2$, jadi $g=-2x^3$. Maka $v_2=6xy^2-2x^3$, dan $v_2(1,2)=24-2=22$.`, r`$v_y=u_x=12xy$ gives $v=6xy^2+g(x)$. Then $v_x=6y^2+g'(x)$ must equal $-u_y=-6x^2+6y^2$, so $g=-2x^3$. Hence $v_2=6xy^2-2x^3$, and $v_2(1,2)=24-2=22$.`], 0)),

  exam('vk-x-cauchy', 'vk-cauchy', 35, ['Menggeser lintasan', 'Moving the path'],
    [r`**Integral kontur** $\int_Cf(z)\,dz$ berjalan di sepanjang sebuah kurva di bidang kompleks. Lingkaran pada integral $\oint$ berarti bahwa kurvanya tertutup, dan semua kurva tertutup di sini dilalui berlawanan arah jarum jam.

**Teorema Cauchy**: kalau $f$ analitik di sebuah kurva tertutup dan di seluruh daerah di dalamnya, integralnya nol. Karena itu sebuah lintasan boleh digeser selama ia tidak melewati titik di mana $f$ tidak analitik. Di sekeliling satu titik $a$ berlaku $\oint\frac{dz}{z-a}=2\pi i$.

**Batas ML**: nilai mutlak sebuah integral kontur paling besar $M\cdot L$, dengan $M$ nilai terbesar dari $\lvert f\rvert$ di kurva itu dan $L$ panjang kurvanya.

Bagian (b) dan (c) memakai fungsi yang sama. Yang lain berdiri sendiri.`, r`A **contour integral** $\int_Cf(z)\,dz$ runs along a curve in the complex plane. The circle on $\oint$ means that the curve is closed, and all closed curves here are run anticlockwise.

**Cauchy's theorem**: if $f$ is analytic on a closed curve and in the whole region inside it, the integral is zero. That is why a path may be moved, as long as it does not cross a point where $f$ is not analytic. Around a single point $a$ we have $\oint\frac{dz}{z-a}=2\pi i$.

**The ML bound**: the absolute value of a contour integral is at most $M\cdot L$, with $M$ the largest value of $\lvert f\rvert$ on the curve and $L$ the length of the curve.

Parts (b) and (c) use the same function. The others stand on their own.`], {},
    [r`Uraikan pecahannya menjadi pecahan parsial, dan lihat titik mana yang ada di dalam kurvanya. Untuk kedua integral real, geser atau putar garisnya.`, r`Split the fraction into partial fractions, and see which points lie inside the curve. For the two real integrals, shift or turn the line.`],
    part([r`Berapa $\frac1i\oint\bar z\,dz$ mengelilingi sebuah elips dengan setengah sumbu 3 dan 2? Di sini $\bar z=x-iy$.`, r`What is $\frac1i\oint\bar z\,dz$ around an ellipse with half-axes 3 and 2? Here $\bar z=x-iy$.`], '', 12 * PI, [r`$\bar z\,dz=(x-iy)(dx+i\,dy)=(x\,dx+y\,dy)+i(x\,dy-y\,dx)$. Bagian yang pertama adalah turunan dari sebuah fungsi, jadi integralnya nol. Yang kedua memberi dua kali luasnya. Maka $\oint\bar z\,dz=2iA$, dan dengan $A=6\pi$ hasilnya $12\pi=37.7$.

$\bar z$ tidak analitik, dan karena itu hasilnya bukan nol.`, r`$\bar z\,dz=(x-iy)(dx+i\,dy)=(x\,dx+y\,dy)+i(x\,dy-y\,dx)$. The first part is the differential of a function, so its integral is zero. The second gives twice the area. Hence $\oint\bar z\,dz=2iA$, and with $A=6\pi$ the result is $12\pi=37.7$.

$\bar z$ is not analytic, and that is why the result is not zero.`]),
    part([r`Berapa $\frac1{2\pi i}\oint\frac{2z+5}{z^2+z-2}\,dz$ di lingkaran $\lvert z\rvert=3$?`, r`What is $\frac1{2\pi i}\oint\frac{2z+5}{z^2+z-2}\,dz$ on the circle $\lvert z\rvert=3$?`], '', 2, [r`Penyebutnya $(z-1)(z+2)$, dan pecahannya $\frac{7/3}{z-1}-\frac{1/3}{z+2}$. Titik 1 dan $-2$ keduanya ada di dalam, jadi hasilnya $\frac73-\frac13=2$.`, r`The denominator is $(z-1)(z+2)$, and the fraction is $\frac{7/3}{z-1}-\frac{1/3}{z+2}$. The points 1 and $-2$ are both inside, so the result is $\frac73-\frac13=2$.`], 0),
    part([r`Berapa nilai yang sama kalau lingkarannya $\lvert z-1\rvert=1$?`, r`What is the same quantity if the circle is $\lvert z-1\rvert=1$?`], '', 7 / 3, [r`Sekarang hanya $z=1$ yang ada di dalam, jadi hanya suku yang pertama menyumbang: $\frac73=2.33$.`, r`Now only $z=1$ is inside, so only the first term contributes: $\frac73=2.33$.`]),
    part([r`Hitung $\int_0^\infty\cos(3x^2)\,dx$. Di babnya kita dapatkan $\int_0^\infty\cos(u^2)\,du=\frac{\sqrt{2\pi}}4$ dengan memutar garis integrasinya $45°$.`, r`Compute $\int_0^\infty\cos(3x^2)\,dx$. In the chapter we found $\int_0^\infty\cos(u^2)\,du=\frac{\sqrt{2\pi}}4$ by turning the line of integration by $45°$.`], '', sqrt(2 * PI) / 4 / sqrt(3), [r`Dengan $u=\sqrt3\,x$ kita dapat $\frac1{\sqrt3}\cdot\frac{\sqrt{2\pi}}4=0.362$.`, r`With $u=\sqrt3\,x$ we get $\frac1{\sqrt3}\cdot\frac{\sqrt{2\pi}}4=0.362$.`]),
    part([r`Hitung $\int_{-\infty}^\infty e^{-x^2}\cos3x\,dx$. Diketahui $\int_{-\infty}^\infty e^{-x^2}\,dx=\sqrt\pi$.`, r`Compute $\int_{-\infty}^\infty e^{-x^2}\cos3x\,dx$. We know that $\int_{-\infty}^\infty e^{-x^2}\,dx=\sqrt\pi$.`], '', sqrt(PI) * exp(-2.25), [r`Integralnya bagian real dari $\int e^{-x^2+3ix}\,dx$. Lengkapi kuadratnya: $-x^2+3ix=-(x-1.5i)^2-2.25$. Garis integrasinya boleh digeser dengan $1.5i$, karena $e^{-z^2}$ analitik di mana-mana dan mengecil di kedua ujung. Jadi hasilnya $\sqrt\pi\,e^{-2.25}=0.187$.`, r`The integral is the real part of $\int e^{-x^2+3ix}\,dx$. Complete the square: $-x^2+3ix=-(x-1.5i)^2-2.25$. The line of integration may be shifted by $1.5i$, because $e^{-z^2}$ is analytic everywhere and dies out at both ends. So the result is $\sqrt\pi\,e^{-2.25}=0.187$.`]),
    part([r`Berapa batas ML untuk $\left\lvert\int\frac{dz}{z^2+4}\right\rvert$ di setengah lingkaran $\lvert z\rvert=6$ di atas sumbu real?`, r`What is the ML bound for $\left\lvert\int\frac{dz}{z^2+4}\right\rvert$ on the half circle $\lvert z\rvert=6$ above the real axis?`], '', (6 * PI) / 32, [r`Di kurva itu $\lvert z^2+4\rvert\ge36-4=32$, jadi $M=\frac1{32}$. Panjangnya $L=6\pi$. Batasnya $\frac{6\pi}{32}=0.589$.

Untuk jari-jari $R$ yang besar batas ini turun seperti $\frac\pi R$. Karena itu setengah lingkaran yang besar boleh diabaikan.`, r`On that curve $\lvert z^2+4\rvert\ge36-4=32$, so $M=\frac1{32}$. The length is $L=6\pi$. The bound is $\frac{6\pi}{32}=0.589$.

For a large radius $R$ this bound falls like $\frac\pi R$. That is why a large half circle may be ignored.`])),

  exam('vk-x-rumus', 'vk-rumus', 35, ['Pinggir yang tahu segalanya', 'The rim that knows everything'],
    [r`**Rumus integral Cauchy** berkata bahwa nilai sebuah fungsi analitik di pinggir sebuah daerah menentukan semua nilainya di dalam:

$$f^{(n)}(a)=\frac{n!}{2\pi i}\oint\frac{f(z)}{(z-a)^{n+1}}\,dz$$

Beberapa akibatnya dipakai di sini:

**Nilai rata-rata.** Rata-rata $f$ di sebuah lingkaran sama dengan nilainya di pusat. Itu juga berlaku untuk bagian realnya.

**Batas Cauchy.** Kalau $\lvert f\rvert\le M$ di $\lvert z\rvert=R$, maka $\lvert f^{(n)}(0)\rvert\le\frac{n!\,M}{R^n}$.

**Prinsip maksimum.** Nilai terbesar dari $\lvert f\rvert$ di sebuah daerah tercapai di pinggirnya.

**Rumus Parseval.** Kalau $f=\sum a_nz^n$, rata-rata $\lvert f\rvert^2$ di $\lvert z\rvert=r$ adalah $\sum\lvert a_n\rvert^2r^{2n}$.

Semua rata-rata di soal ini diambil terhadap sudut di lingkarannya. Keenam bagian berdiri sendiri.`, r`**Cauchy's integral formula** says that the values of an analytic function on the edge of a region determine all its values inside:

$$f^{(n)}(a)=\frac{n!}{2\pi i}\oint\frac{f(z)}{(z-a)^{n+1}}\,dz$$

Several of its consequences are used here:

**Mean value.** The mean of $f$ over a circle equals its value at the centre. This holds for its real part as well.

**Cauchy's bound.** If $\lvert f\rvert\le M$ on $\lvert z\rvert=R$, then $\lvert f^{(n)}(0)\rvert\le\frac{n!\,M}{R^n}$.

**Maximum principle.** The largest value of $\lvert f\rvert$ on a region is reached on its edge.

**Parseval's formula.** If $f=\sum a_nz^n$, the mean of $\lvert f\rvert^2$ over $\lvert z\rvert=r$ is $\sum\lvert a_n\rvert^2r^{2n}$.

All means in this problem are taken over the angle on the circle. The six parts stand on their own.`], {},
    [r`Untuk (b), $\ln\lvert w\rvert$ adalah bagian real dari $\log w$. Untuk (e), rata-rata $N$ titik dari $z^n$ nol kecuali kalau $n$ kelipatan $N$.`, r`For (b), $\ln\lvert w\rvert$ is the real part of $\log w$. For (e), the mean of $z^n$ over $N$ points is zero unless $n$ is a multiple of $N$.`],
    part([r`Berapa $\frac1{2\pi i}\oint\frac{e^z}{(z-1)^2}\,dz$ di lingkaran $\lvert z\rvert=2$?`, r`What is $\frac1{2\pi i}\oint\frac{e^z}{(z-1)^2}\,dz$ on the circle $\lvert z\rvert=2$?`], '', exp(1), [r`Menurut rumus Cauchy dengan $n=1$ ini adalah turunan dari $e^z$ di $z=1$, jadi $e=2.72$. Titik 1 memang ada di dalam lingkarannya.`, r`By Cauchy's formula with $n=1$ this is the derivative of $e^z$ at $z=1$, so $e=2.72$. The point 1 is indeed inside the circle.`]),
    part([r`Berapa rata-rata dari $\ln\lvert z-5\rvert$ di lingkaran $\lvert z\rvert=3$?`, r`What is the mean of $\ln\lvert z-5\rvert$ over the circle $\lvert z\rvert=3$?`], '', log(5), [r`$\ln\lvert z-5\rvert$ adalah bagian real dari sebuah logaritma dari $z-5$. Logaritma itu analitik di dalam lingkaran, karena titik 5 ada di luar. Jadi rata-ratanya nilai di pusat: $\ln5=1.61$.`, r`$\ln\lvert z-5\rvert$ is the real part of a logarithm of $z-5$. That logarithm is analytic inside the circle, because the point 5 is outside. So the mean is the value at the centre: $\ln5=1.61$.`]),
    part([r`Berapa rata-rata dari $\lvert e^z\rvert^2$ di lingkaran $\lvert z\rvert=1$?`, r`What is the mean of $\lvert e^z\rvert^2$ over the circle $\lvert z\rvert=1$?`], '', 2.2795853, [r`Koefisien deret dari $e^z$ adalah $\frac1{n!}$. Menurut rumus Parseval rata-ratanya

$$\sum_{n\ge0}\frac1{(n!)^2}=1+1+\frac14+\frac1{36}+\frac1{576}+\dots=2.280$$`, r`The series coefficients of $e^z$ are $\frac1{n!}$. By Parseval's formula the mean is

$$\sum_{n\ge0}\frac1{(n!)^2}=1+1+\frac14+\frac1{36}+\frac1{576}+\dots=2.280$$`]),
    part([r`Sebuah fungsi analitik memenuhi $\lvert f\rvert\le20$ di $\lvert z\rvert=4$. Berapa batas Cauchy untuk $\lvert f'''(0)\rvert$?`, r`An analytic function satisfies $\lvert f\rvert\le20$ on $\lvert z\rvert=4$. What is Cauchy's bound for $\lvert f'''(0)\rvert$?`], '', 1.875, [r`$\frac{3!\cdot20}{4^3}=\frac{120}{64}=1.875$.`, r`$\frac{3!\cdot20}{4^3}=\frac{120}{64}=1.875$.`]),
    part([r`Kita hitung $f(0)$ untuk $f=\frac1{1-z}$ sebagai rata-rata $f$ di $N$ titik yang berjarak sama di lingkaran $\lvert z\rvert=\frac12$, mulai dari $z=\frac12$. Berapa $N$ yang terkecil supaya galatnya di bawah $10^{-6}$?`, r`We compute $f(0)$ for $f=\frac1{1-z}$ as the mean of $f$ over $N$ equally spaced points on the circle $\lvert z\rvert=\frac12$, starting at $z=\frac12$. What is the smallest $N$ for which the error is below $10^{-6}$?`], '', 20, [r`$f=1+z+z^2+\dots$, dan rata-rata di $N$ titik hanya menyimpan suku $n=0,N,2N,\dots$. Jadi galatnya

$$2^{-N}+2^{-2N}+\dots=\frac{2^{-N}}{1-2^{-N}}$$

$2^{-19}=1.9\cdot10^{-6}$ belum cukup, dan $2^{-20}=9.54\cdot10^{-7}$ cukup. Dua puluh titik memberi enam angka yang benar: itulah kekuatan rata-rata sederhana untuk fungsi yang berkala.`, r`$f=1+z+z^2+\dots$, and the mean over $N$ points keeps only the terms $n=0,N,2N,\dots$. So the error is

$$2^{-N}+2^{-2N}+\dots=\frac{2^{-N}}{1-2^{-N}}$$

$2^{-19}=1.9\cdot10^{-6}$ is not enough, and $2^{-20}=9.54\cdot10^{-7}$ is. Twenty points give six correct digits: that is the power of a simple mean for periodic functions.`], 0),
    part([r`Berapa nilai terbesar dari $\lvert z^2+3z+1\rvert$ di cakram $\lvert z\rvert\le1$?`, r`What is the largest value of $\lvert z^2+3z+1\rvert$ on the disc $\lvert z\rvert\le1$?`], '', 5, [r`Menurut prinsip maksimum nilai itu ada di pinggir. Di sana paling besar $1+3+1=5$, dan di $z=1$ ketiga sukunya memang searah. Jadi jawabannya 5.`, r`By the maximum principle that value is on the edge. There it is at most $1+3+1=5$, and at $z=1$ the three terms do point the same way. So the answer is 5.`], 0)),

  exam('vk-x-harmonik', 'vk-harmonik', 40, ['Pojok dan cakram', 'A corner and a disc'],
    [r`Di daerah tanpa muatan potensial listrik $\phi$ harmonik: $\phi_{xx}+\phi_{yy}=0$. Kalau nilainya di pinggir diketahui, nilainya di dalam tertentu. **Potensial kompleks** adalah fungsi analitik $F$ yang bagian realnya $\phi$, dan kuat medannya $\lvert F'\rvert$.

**Untuk bagian (a) dan (b).** Dua pelat konduktor membentuk pojok siku-siku. Pelat di sumbu $x$ positif ada di 0 V, dan pelat di sumbu $y$ positif ada di 60 V. Di pojoknya ada celah tipis yang mengisolasi. Jarak diukur dalam cm, dan kita lihat daerah $x,y>0$. Potensialnya di sana hanya bergantung pada sudut $\theta$, dan naik sebanding dengannya.

**Untuk bagian (c) sampai (e).** Sebuah cakram punya jari-jari 1 dan pusat di titik asal. Busur pinggirnya di antara $-45°$ dan $45°$ ada di 10 V, dan sisa pinggirnya di 0 V. Untuk busur bertegangan $V_0$ dari $-\beta$ sampai $\beta$ rumus Poisson memberi potensial di titik $z=r$, di sumbu simetri menghadap tengah busur itu:

$$V_0\cdot\frac2\pi\arctan\left(\frac{1+r}{1-r}\tan\frac\beta2\right)$$`, r`In a region without charge the electric potential $\phi$ is harmonic: $\phi_{xx}+\phi_{yy}=0$. If its values on the edge are known, its values inside are fixed. A **complex potential** is an analytic function $F$ whose real part is $\phi$, and the field strength is $\lvert F'\rvert$.

**For parts (a) and (b).** Two conducting plates form a right-angled corner. The plate on the positive $x$ axis is at 0 V, and the plate on the positive $y$ axis at 60 V. A thin gap at the corner insulates them. Distances are measured in cm, and we look at the region $x,y>0$. There the potential depends only on the angle $\theta$, and rises in proportion to it.

**For parts (c) to (e).** A disc has radius 1 and its centre at the origin. The arc of its edge between $-45°$ and $45°$ is at 10 V, and the rest of the edge at 0 V. For an arc at the voltage $V_0$ from $-\beta$ to $\beta$, Poisson's formula gives the potential at the point $z=r$, on the axis of symmetry facing the middle of that arc:

$$V_0\cdot\frac2\pi\arctan\left(\frac{1+r}{1-r}\tan\frac\beta2\right)$$`], {},
    [r`Di titik yang membelakangi busur 10 V kita hitung busur 0 V sebagai pengganti: kedua sumbangannya bersama selalu memberi 10 V kalau seluruh pinggirnya 10 V.`, r`At a point facing away from the 10 V arc, work with the 0 V arc instead: if the whole edge were at 10 V, the two contributions together would give 10 V.`],
    part([r`Berapa potensial di titik $(3,1)$ di pojok itu?`, r`What is the potential at the point $(3,1)$ in the corner?`], 'V', (120 / PI) * atan(1 / 3), [r`Dari $\theta=0$ ke $\frac\pi2$ potensialnya naik dari 0 ke 60, jadi $\phi=\frac{60}{\pi/2}\theta=\frac{120}\pi\theta$. Di titik itu $\theta=\arctan\frac13=0.3217$, dan $\phi=12.3$ V.`, r`From $\theta=0$ to $\frac\pi2$ the potential rises from 0 to 60, so $\phi=\frac{60}{\pi/2}\theta=\frac{120}\pi\theta$. At that point $\theta=\arctan\frac13=0.3217$, and $\phi=12.3$ V.`]),
    part([r`Berapa kuat medan listrik di titik itu, dalam V/cm?`, r`What is the strength of the electric field at that point, in V/cm?`], '', 120 / PI / sqrt(10), [r`$\theta$ adalah bagian real dari $-i\operatorname{Log}z$. Jadi $F=-i\frac{120}\pi\operatorname{Log}z$ dan $\lvert F'\rvert=\frac{120}{\pi\lvert z\rvert}$. Dengan $\lvert z\rvert=\sqrt{10}$ itu 12.1 V/cm. Makin dekat ke pojok, makin kuat medannya.`, r`$\theta$ is the real part of $-i\operatorname{Log}z$. So $F=-i\frac{120}\pi\operatorname{Log}z$ and $\lvert F'\rvert=\frac{120}{\pi\lvert z\rvert}$. With $\lvert z\rvert=\sqrt{10}$ that is 12.1 V/cm. The closer to the corner, the stronger the field.`]),
    part([r`Berapa potensial di pusat cakram?`, r`What is the potential at the centre of the disc?`], 'V', 2.5, [r`Di pusat potensialnya adalah rata-rata dari pinggirnya. Seperempat pinggirnya ada di 10 V, jadi rata-ratanya 2.5 V.`, r`At the centre the potential is the mean of the edge. A quarter of the edge is at 10 V, so the mean is 2.5 V.`]),
    part([r`Berapa potensial di $z=\frac12$, titik yang menghadap tengah busur 10 V?`, r`What is the potential at $z=\frac12$, the point facing the middle of the 10 V arc?`], 'V', (20 / PI) * atan(3 * tan(PI / 8)), [r`Dengan $r=\frac12$ dan $\beta=45°$: $\frac{20}\pi\arctan(3\tan22.5°)=5.68$ V.`, r`With $r=\frac12$ and $\beta=45°$: $\frac{20}\pi\arctan(3\tan22.5°)=5.68$ V.`]),
    part([r`Berapa potensial di $z=-\frac12$, di sisi yang lain?`, r`What is the potential at $z=-\frac12$, on the other side?`], 'V', 10 - (20 / PI) * atan(3 * tan((3 * PI) / 8)), [r`Titik itu menghadap tengah busur 0 V, yang setengah sudutnya $135°$. Kalau busur itu punya 10 V, ia akan menyumbang $\frac{20}\pi\arctan(3\tan67.5°)$. Yang sebenarnya disumbangkan busur 10 V adalah sisanya:

$$10-\frac{20}\pi\arctan(3\tan67.5°)=0.875\text{ V}$$`, r`That point faces the middle of the 0 V arc, whose half angle is $135°$. If that arc were at 10 V, it would contribute $\frac{20}\pi\arctan(3\tan67.5°)$. What the actual 10 V arc contributes is the rest:

$$10-\frac{20}\pi\arctan(3\tan67.5°)=0.875\text{ V}$$`]),
    part([r`Di sebuah cakram lain dengan jari-jari 1 sebuah fungsi $u>0$ harmonik, dengan $u(0)=2$. Berapa nilai terbesar yang mungkin untuk $u$ di lingkaran $\lvert z\rvert=\frac12$?`, r`On another disc of radius 1 a function $u>0$ is harmonic, with $u(0)=2$. What is the largest possible value of $u$ on the circle $\lvert z\rvert=\frac12$?`], '', 6, [r`$u(z)$ adalah rata-rata dari nilai di pinggir dengan bobot inti Poisson, yang paling besar $\frac{1+r}{1-r}$. Karena $u$ di pinggir tidak negatif,

$$u(z)\le\frac{1+r}{1-r}\,u(0)=3\cdot2=6$$

Itu ketaksamaan Harnack. Batasnya didekati kalau semua bobot di pinggir terkumpul di satu titik.`, r`$u(z)$ is a mean of the values on the edge, weighted with the Poisson kernel, which is at most $\frac{1+r}{1-r}$. Because $u$ is not negative on the edge,

$$u(z)\le\frac{1+r}{1-r}\,u(0)=3\cdot2=6$$

That is Harnack's inequality. The bound is approached if all the weight on the edge is gathered at one point.`])),
];

const RESIDUES = [
  exam('vk-x-deret', 'vk-deret', 35, ['Cincin mana?', 'Which ring?'],
    [r`Di sekitar titik $a$ di mana $f$ analitik, $f$ punya **deret Taylor** $\sum_{n\ge0}a_n(z-a)^n$. Deret itu konvergen sampai titik rusak yang terdekat, yaitu titik di mana $f$ tidak analitik, juga kalau titik itu bukan bilangan real.

Di dalam sebuah cincin di antara dua titik rusak ada **deret Laurent**, yang juga memuat pangkat negatif. Fungsi yang sama punya deret yang berbeda di cincin yang berbeda.

Kalau $a$ sendiri titik rusak yang terpencil, koefisien dari $(z-a)^{-1}$ di cincin yang paling dekat disebut **residu**, $\operatorname{Res}_{z=a}f$. Kalau pangkat paling negatifnya $-m$, $f$ punya **kutub** orde $m$ di $a$.

Bagian (c) dan (d) memakai fungsi yang sama, $f=\frac1{(z-1)(z-3)}$, dengan deret di sekitar 0.`, r`Around a point $a$ where $f$ is analytic, $f$ has a **Taylor series** $\sum_{n\ge0}a_n(z-a)^n$. That series converges up to the nearest bad point, a point where $f$ is not analytic, even if that point is not a real number.

In a ring between two bad points there is a **Laurent series**, which contains negative powers too. The same function has different series in different rings.

If $a$ itself is an isolated bad point, the coefficient of $(z-a)^{-1}$ in the ring closest to it is called the **residue**, $\operatorname{Res}_{z=a}f$. If the most negative power is $-m$, $f$ has a **pole** of order $m$ at $a$.

Parts (c) and (d) use the same function, $f=\frac1{(z-1)(z-3)}$, with series around 0.`], {},
    [r`Untuk deret Laurent, uraikan $f$ menjadi pecahan parsial. Lalu kembangkan setiap pecahan ke arah yang konvergen di cincin itu.`, r`For the Laurent series, split $f$ into partial fractions. Then expand every fraction in the direction that converges in that ring.`],
    part([r`Berapa jari-jari konvergensi deret Taylor dari $\frac1{z^2+4z+13}$ di sekitar $z=1$?`, r`What is the radius of convergence of the Taylor series of $\frac1{z^2+4z+13}$ around $z=1$?`], '', sqrt(18), [r`Penyebutnya nol di $z=-2\pm3i$. Jarak dari 1 ke titik itu $\sqrt{3^2+3^2}=\sqrt{18}=4.24$.`, r`The denominator is zero at $z=-2\pm3i$. The distance from 1 to those points is $\sqrt{3^2+3^2}=\sqrt{18}=4.24$.`]),
    part([r`Berapa jari-jari konvergensi deret Taylor dari $\tanh z$ di sekitar 0?`, r`What is the radius of convergence of the Taylor series of $\tanh z$ around 0?`], '', PI / 2, [r`$\tanh z=\frac{\sinh z}{\cosh z}$, dan $\cosh z=\cos(iz)$ nol untuk pertama kali di $z=\pm\frac{i\pi}2$. Jadi jari-jarinya $\frac\pi2=1.57$, walaupun $\tanh x$ mulus untuk semua $x$ yang real.`, r`$\tanh z=\frac{\sinh z}{\cosh z}$, and $\cosh z=\cos(iz)$ is first zero at $z=\pm\frac{i\pi}2$. So the radius is $\frac\pi2=1.57$, although $\tanh x$ is smooth for all real $x$.`]),
    part([r`Berapa koefisien dari $z^{-4}$ di deret $f$ untuk $\lvert z\rvert>3$?`, r`What is the coefficient of $z^{-4}$ in the series of $f$ for $\lvert z\rvert>3$?`], '', 13, [r`$f=\frac12\left(\frac1{z-3}-\frac1{z-1}\right)$. Di luar kedua titik $\frac1{z-c}=\sum_{n\ge1}\frac{c^{n-1}}{z^n}$. Jadi koefisien $z^{-n}$ adalah $\frac12(3^{n-1}-1)$, dan untuk $n=4$ itu $\frac{27-1}2=13$.`, r`$f=\frac12\left(\frac1{z-3}-\frac1{z-1}\right)$. Outside both points $\frac1{z-c}=\sum_{n\ge1}\frac{c^{n-1}}{z^n}$. So the coefficient of $z^{-n}$ is $\frac12(3^{n-1}-1)$, and for $n=4$ that is $\frac{27-1}2=13$.`], 0),
    part([r`Berapa koefisien dari $z^2$ di deret $f$ untuk $1<\lvert z\rvert<3$?`, r`What is the coefficient of $z^2$ in the series of $f$ for $1<\lvert z\rvert<3$?`], '', -1 / 54, [r`Di cincin ini $\frac1{z-1}$ hanya memberi pangkat negatif. Pangkat positif datang dari

$$\frac12\cdot\frac1{z-3}=-\frac16\cdot\frac1{1-z/3}=-\frac16\sum_{n\ge0}\frac{z^n}{3^n}$$

Untuk $n=2$ itu $-\frac16\cdot\frac19=-\frac1{54}$.`, r`In this ring $\frac1{z-1}$ gives only negative powers. Positive powers come from

$$\frac12\cdot\frac1{z-3}=-\frac16\cdot\frac1{1-z/3}=-\frac16\sum_{n\ge0}\frac{z^n}{3^n}$$

For $n=2$ that is $-\frac16\cdot\frac19=-\frac1{54}$.`]),
    part([r`Berapa residu dari $z^3e^{2/z}$ di $z=0$?`, r`What is the residue of $z^3e^{2/z}$ at $z=0$?`], '', 2 / 3, [r`$e^{2/z}=\sum\frac{2^n}{n!}z^{-n}$. Setelah dikalikan dengan $z^3$, pangkat $z^{-1}$ datang dari $n=4$: $\frac{2^4}{4!}=\frac{16}{24}=\frac23$.

Pangkat negatifnya tidak pernah berhenti di sini. Titik rusak seperti itu disebut esensial.`, r`$e^{2/z}=\sum\frac{2^n}{n!}z^{-n}$. After multiplying by $z^3$, the power $z^{-1}$ comes from $n=4$: $\frac{2^4}{4!}=\frac{16}{24}=\frac23$.

Here the negative powers never end. Such a bad point is called essential.`]),
    part([r`Berapa orde kutub dari $\frac{e^z-1-z}{z^7}$ di $z=0$?`, r`What is the order of the pole of $\frac{e^z-1-z}{z^7}$ at $z=0$?`], '', 5, [r`Pembilangnya $\frac{z^2}2+\frac{z^3}6+\dots$, jadi ia punya nol berorde dua. Yang tersisa mulai dari $\frac1{2z^5}$: kutub berorde 5.`, r`The numerator is $\frac{z^2}2+\frac{z^3}6+\dots$, so it has a zero of order two. What is left starts with $\frac1{2z^5}$: a pole of order 5.`], 0)),

  exam('vk-x-residu', 'vk-residu', 40, ['Enam integral', 'Six integrals'],
    [r`**Teorema residu**: integral sebuah fungsi mengelilingi kurva tertutup, berlawanan arah jarum jam, adalah $2\pi i$ kali jumlah residu di titik-titik rusak di dalam kurva itu.

Residu di sebuah kutub sederhana $a$, yaitu yang berorde satu, adalah $\lim_{z\to a}(z-a)f(z)$. Untuk $f=\frac gh$ dengan $h$ yang punya nol sederhana di $a$ itu sama dengan $\frac{g(a)}{h'(a)}$. Di kutub berorde dua residunya turunan dari $(z-a)^2f(z)$ di $a$.

Dua jenis integral real menjadi mudah dengan teorema ini. Untuk $\int_{-\infty}^\infty f(x)\,dx$ kita tutup garis realnya dengan setengah lingkaran yang besar di atas, yang sumbangannya hilang kalau $f$ turun secepat $\frac1{x^2}$. Untuk integral dari 0 sampai $2\pi$ kita pakai $z=e^{i\theta}$ dan $\cos\theta=\frac12\left(z+\frac1z\right)$.

Untuk setiap bagian tulis dulu kurvanya, dan kutub mana yang ada di dalamnya.`, r`The **residue theorem**: the integral of a function around a closed curve, anticlockwise, is $2\pi i$ times the sum of the residues at the bad points inside that curve.

The residue at a simple pole $a$, one of order one, is $\lim_{z\to a}(z-a)f(z)$. For $f=\frac gh$, with $h$ having a simple zero at $a$, that equals $\frac{g(a)}{h'(a)}$. At a pole of order two the residue is the derivative of $(z-a)^2f(z)$ at $a$.

Two kinds of real integrals become easy with this theorem. For $\int_{-\infty}^\infty f(x)\,dx$ we close the real line with a large half circle above, whose contribution vanishes if $f$ falls as fast as $\frac1{x^2}$. For integrals from 0 to $2\pi$ we use $z=e^{i\theta}$ and $\cos\theta=\frac12\left(z+\frac1z\right)$.

For every part first write down the curve, and which poles lie inside it.`], {},
    [r`Untuk $\frac1{1+x^6}$ sebuah irisan dengan sudut $60°$ lebih singkat daripada setengah lingkaran, karena hanya satu kutub yang ada di dalamnya.`, r`For $\frac1{1+x^6}$ a wedge with an angle of $60°$ is shorter than the half circle, because only one pole lies inside it.`],
    part([r`Hitung $\int_0^{2\pi}\frac{d\theta}{13+5\cos\theta}$.`, r`Compute $\int_0^{2\pi}\frac{d\theta}{13+5\cos\theta}$.`], '', PI / 6, [r`Dengan $z=e^{i\theta}$ dan $d\theta=\frac{dz}{iz}$ integralnya $\oint\frac{2\,dz}{i(5z^2+26z+5)}$ di lingkaran satuan. Penyebutnya nol di $-\frac15$ dan $-5$, dan hanya $-\frac15$ yang ada di dalam. Di sana turunan $5z^2+26z+5$ adalah $10z+26=24$. Hasilnya $2\pi i\cdot\frac2{24i}=\frac\pi6=0.524$.

Secara umum $\int_0^{2\pi}\frac{d\theta}{a+b\cos\theta}=\frac{2\pi}{\sqrt{a^2-b^2}}$.`, r`With $z=e^{i\theta}$ and $d\theta=\frac{dz}{iz}$ the integral is $\oint\frac{2\,dz}{i(5z^2+26z+5)}$ on the unit circle. The denominator is zero at $-\frac15$ and $-5$, and only $-\frac15$ is inside. There the derivative of $5z^2+26z+5$ is $10z+26=24$. The result is $2\pi i\cdot\frac2{24i}=\frac\pi6=0.524$.

In general $\int_0^{2\pi}\frac{d\theta}{a+b\cos\theta}=\frac{2\pi}{\sqrt{a^2-b^2}}$.`]),
    part([r`Hitung $\int_{-\infty}^\infty\frac{dx}{(x^2+4)^2}$.`, r`Compute $\int_{-\infty}^\infty\frac{dx}{(x^2+4)^2}$.`], '', PI / 16, [r`Di atas garis real ada satu kutub, $2i$, dengan orde dua. Residunya

$$\frac d{dz}\frac1{(z+2i)^2}\Big\rvert_{2i}=\frac{-2}{(4i)^3}=\frac1{32i}$$

Dikalikan dengan $2\pi i$ hasilnya $\frac\pi{16}=0.196$.`, r`Above the real line there is one pole, $2i$, of order two. Its residue is

$$\frac d{dz}\frac1{(z+2i)^2}\Big\rvert_{2i}=\frac{-2}{(4i)^3}=\frac1{32i}$$

Multiplied by $2\pi i$ the result is $\frac\pi{16}=0.196$.`]),
    part([r`Hitung $\int_0^\infty\frac{dx}{1+x^6}$.`, r`Compute $\int_0^\infty\frac{dx}{1+x^6}$.`], '', PI / 3, [r`Ambil irisan di antara sudut 0 dan $60°$. Di sisi yang kedua $z=xe^{i\pi/3}$, jadi $z^6=x^6$, dan integralnya $-e^{i\pi/3}I$. Di dalamnya ada satu kutub, $a=e^{i\pi/6}$, dengan residu $\frac1{6a^5}=-\frac a6$:

$$\left(1-e^{i\pi/3}\right)I=-2\pi i\,\frac{e^{i\pi/6}}6$$

Bagi dengan $e^{i\pi/6}$: $-2i\sin\frac\pi6\;I=-\frac{\pi i}3$, jadi $I=\frac\pi3=1.05$.`, r`Take the wedge between the angles 0 and $60°$. On the second side $z=xe^{i\pi/3}$, so $z^6=x^6$, and the integral is $-e^{i\pi/3}I$. Inside there is one pole, $a=e^{i\pi/6}$, with the residue $\frac1{6a^5}=-\frac a6$:

$$\left(1-e^{i\pi/3}\right)I=-2\pi i\,\frac{e^{i\pi/6}}6$$

Divide by $e^{i\pi/6}$: $-2i\sin\frac\pi6\;I=-\frac{\pi i}3$, so $I=\frac\pi3=1.05$.`]),
    part([r`Hitung $\int_{-\infty}^\infty\frac{x^2\,dx}{(x^2+1)(x^2+9)}$.`, r`Compute $\int_{-\infty}^\infty\frac{x^2\,dx}{(x^2+1)(x^2+9)}$.`], '', PI / 4, [r`Kutub di atas garis real adalah $i$ dan $3i$, dengan residu

$$\operatorname{Res}_i=\frac{-1}{2i\cdot8}=-\frac1{16i},\qquad\operatorname{Res}_{3i}=\frac{-9}{-8\cdot6i}=\frac3{16i}$$

Jumlahnya $\frac1{8i}$, dan dikalikan dengan $2\pi i$ hasilnya $\frac\pi4=0.785$.`, r`The poles above the real line are $i$ and $3i$, with the residues

$$\operatorname{Res}_i=\frac{-1}{2i\cdot8}=-\frac1{16i},\qquad\operatorname{Res}_{3i}=\frac{-9}{-8\cdot6i}=\frac3{16i}$$

Their sum is $\frac1{8i}$, and multiplied by $2\pi i$ the result is $\frac\pi4=0.785$.`]),
    part([r`Berapa residu dari $\frac1{z^2\sin z}$ di $z=0$?`, r`What is the residue of $\frac1{z^2\sin z}$ at $z=0$?`], '', 1 / 6, [r`$\sin z=z\left(1-\frac{z^2}6+\dots\right)$, jadi $\frac1{\sin z}=\frac1z\left(1+\frac{z^2}6+\dots\right)$. Dibagi dengan $z^2$ itu $\frac1{z^3}+\frac1{6z}+\dots$, dan koefisien $z^{-1}$ adalah $\frac16$.`, r`$\sin z=z\left(1-\frac{z^2}6+\dots\right)$, so $\frac1{\sin z}=\frac1z\left(1+\frac{z^2}6+\dots\right)$. Divided by $z^2$ that is $\frac1{z^3}+\frac1{6z}+\dots$, and the coefficient of $z^{-1}$ is $\frac16$.`]),
    part([r`Berapa rata-rata dari $\cos^8\theta$ di satu putaran penuh?`, r`What is the mean of $\cos^8\theta$ over one full turn?`], '', 70 / 256, [r`$\cos^8\theta=\frac1{2^8}\left(z+\frac1z\right)^8$. Rata-ratanya adalah suku yang tidak memuat $z$, yaitu koefisien binomial yang di tengah:

$$\frac1{2^8}\binom84=\frac{70}{256}=0.273$$`, r`$\cos^8\theta=\frac1{2^8}\left(z+\frac1z\right)^8$. The mean is the term without $z$, the middle binomial coefficient:

$$\frac1{2^8}\binom84=\frac{70}{256}=0.273$$`])),

  exam('vk-x-jordan', 'vk-jordan', 40, ['Menutup ke arah yang benar', 'Closing the right way'],
    [r`Integral yang memuat $\cos\omega x$ atau $\sin\omega x$ tidak bisa langsung ditutup, karena kedua fungsi itu tumbuh ke atas dan ke bawah garis real. Kita ganti dengan $e^{i\omega z}$ dan mengambil bagian real atau imajiner di akhir. Untuk $\omega>0$ fungsi itu meluruh ke atas, jadi kita tutup garisnya di atas, dan untuk $\omega<0$ di bawah.

**Lemma Jordan**: integral $f(z)e^{i\omega z}$ dengan $\omega>0$ di setengah lingkaran yang besar di atas menuju nol, asalkan $f$ sendiri menuju nol. $f$ boleh turun hanya seperti $\frac1{\lvert z\rvert}$.

Kalau ada kutub sederhana tepat di garis real, integralnya hanya ada sebagai **nilai utama** (PV): kita keluarkan selang yang simetris di sekitar kutub itu, dan membuatnya makin kecil. Kutub itu lalu menyumbang setengah, yaitu $\pi i$ kali residunya.

Untuk bagian (e), respons impuls dari sebuah filter dengan respons frekuensi $H(\omega)$ adalah $h(t)=\frac1{2\pi}\int_{-\infty}^\infty H(\omega)\,e^{i\omega t}\,d\omega$.`, r`Integrals that contain $\cos\omega x$ or $\sin\omega x$ cannot be closed directly, because both functions grow above and below the real line. We replace them by $e^{i\omega z}$ and take the real or imaginary part at the end. For $\omega>0$ that function decays upwards, so we close the line above, and for $\omega<0$ below.

**Jordan's lemma**: the integral of $f(z)e^{i\omega z}$ with $\omega>0$ over a large half circle above tends to zero, provided $f$ itself tends to zero. $f$ may fall only like $\frac1{\lvert z\rvert}$.

If there is a simple pole right on the real line, the integral exists only as a **principal value** (PV): we leave out a symmetric interval around that pole, and make it smaller and smaller. The pole then counts half, that is, $\pi i$ times its residue.

For part (e), the impulse response of a filter with the frequency response $H(\omega)$ is $h(t)=\frac1{2\pi}\int_{-\infty}^\infty H(\omega)\,e^{i\omega t}\,d\omega$.`], {},
    [r`Untuk (c) dan (d) pakai hasil dari babnya: $\int_{-\infty}^\infty\frac{\sin^2u}{u^2}\,du=\pi$, dan $\int_0^\infty\frac{x^{a-1}}{1+x}\,dx=\frac\pi{\sin\pi a}$ untuk $0<a<1$.`, r`For (c) and (d) use results from the chapter: $\int_{-\infty}^\infty\frac{\sin^2u}{u^2}\,du=\pi$, and $\int_0^\infty\frac{x^{a-1}}{1+x}\,dx=\frac\pi{\sin\pi a}$ for $0<a<1$.`],
    part([r`Hitung $\int_{-\infty}^\infty\frac{\cos2x}{x^2+9}\,dx$.`, r`Compute $\int_{-\infty}^\infty\frac{\cos2x}{x^2+9}\,dx$.`], '', (PI * exp(-6)) / 3, [r`Pakai $\frac{e^{2iz}}{z^2+9}$ dan tutup di atas. Residunya di $3i$ adalah $\frac{e^{-6}}{6i}$, dan dikalikan dengan $2\pi i$ hasilnya $\frac{\pi e^{-6}}3=0.00260$.`, r`Use $\frac{e^{2iz}}{z^2+9}$ and close above. The residue at $3i$ is $\frac{e^{-6}}{6i}$, and multiplied by $2\pi i$ the result is $\frac{\pi e^{-6}}3=0.00260$.`]),
    part([r`Hitung $\int_{-\infty}^\infty\frac{x\sin x}{x^2+4}\,dx$.`, r`Compute $\int_{-\infty}^\infty\frac{x\sin x}{x^2+4}\,dx$.`], '', PI * exp(-2), [r`Integralnya bagian imajiner dari $\int\frac{ze^{iz}}{z^2+4}\,dz$. Residunya di $2i$ adalah $\frac{2i\,e^{-2}}{4i}=\frac{e^{-2}}2$, jadi integral itu $\pi i\,e^{-2}$, dan jawabannya $\pi e^{-2}=0.425$.

Di sini lemma Jordan diperlukan, karena $\frac z{z^2+4}$ hanya turun seperti $\frac1{\lvert z\rvert}$.`, r`The integral is the imaginary part of $\int\frac{ze^{iz}}{z^2+4}\,dz$. The residue at $2i$ is $\frac{2i\,e^{-2}}{4i}=\frac{e^{-2}}2$, so that integral is $\pi i\,e^{-2}$, and the answer is $\pi e^{-2}=0.425$.

Jordan's lemma is needed here, because $\frac z{z^2+4}$ falls only like $\frac1{\lvert z\rvert}$.`]),
    part([r`Hitung $\int_{-\infty}^\infty\frac{\sin^23x}{x^2}\,dx$.`, r`Compute $\int_{-\infty}^\infty\frac{\sin^23x}{x^2}\,dx$.`], '', 3 * PI, [r`Dengan $u=3x$ berlaku $\frac{dx}{x^2}=\frac{3\,du}{u^2}$. Jadi hasilnya $3\int\frac{\sin^2u}{u^2}\,du=3\pi=9.42$.`, r`With $u=3x$ we have $\frac{dx}{x^2}=\frac{3\,du}{u^2}$. So the result is $3\int\frac{\sin^2u}{u^2}\,du=3\pi=9.42$.`]),
    part([r`Hitung $\int_0^\infty\frac{dx}{x^{1/3}(1+x)}$.`, r`Compute $\int_0^\infty\frac{dx}{x^{1/3}(1+x)}$.`], '', PI / sin((2 * PI) / 3), [r`Ini rumus di petunjuk dengan $a-1=-\frac13$, jadi $a=\frac23$. Hasilnya $\frac\pi{\sin120°}=3.63$.`, r`This is the formula in the hint with $a-1=-\frac13$, so $a=\frac23$. The result is $\frac\pi{\sin120°}=3.63$.`]),
    part([r`Sebuah filter punya $H(\omega)=\frac1{(2+i\omega)(3-i\omega)}$. Berapa $h(-0.5)$?`, r`A filter has $H(\omega)=\frac1{(2+i\omega)(3-i\omega)}$. What is $h(-0.5)$?`], '', exp(-1.5) / 5, [r`Pecahan parsial: $H=\frac15\left(\frac1{2+i\omega}+\frac1{3-i\omega}\right)$. Suku yang pertama punya kutub di $\omega=2i$, dan hanya menyumbang untuk $t>0$. Suku yang kedua punya kutub di $\omega=-3i$. Untuk $t<0$ kita tutup di bawah, dan ia memberi $\frac15e^{3t}$.

Jadi $h(-0.5)=\frac15e^{-1.5}=0.0446$. Filter ini menjawab sebelum pukulannya datang, jadi ia tidak bisa dibuat untuk sinyal yang sedang berjalan.`, r`Partial fractions: $H=\frac15\left(\frac1{2+i\omega}+\frac1{3-i\omega}\right)$. The first term has its pole at $\omega=2i$, and contributes only for $t>0$. The second has its pole at $\omega=-3i$. For $t<0$ we close below, and it gives $\frac15e^{3t}$.

So $h(-0.5)=\frac15e^{-1.5}=0.0446$. This filter answers before the blow arrives, so it cannot be built for a live signal.`]),
    part([r`Hitung nilai utama $\text{PV}\int_{-\infty}^\infty\frac{\cos x}{1-x^2}\,dx$.`, r`Compute the principal value $\text{PV}\int_{-\infty}^\infty\frac{\cos x}{1-x^2}\,dx$.`], '', PI * sin(1), [r`Kedua kutub, $1$ dan $-1$, ada di garis real. Untuk $\frac{e^{iz}}{1-z^2}$ residunya $-\frac{e^i}2$ di 1 dan $\frac{e^{-i}}2$ di $-1$. Jumlahnya $-i\sin1$. Masing-masing menyumbang setengah, jadi hasilnya $\pi i\cdot(-i\sin1)=\pi\sin1=2.64$.`, r`Both poles, $1$ and $-1$, are on the real line. For $\frac{e^{iz}}{1-z^2}$ the residues are $-\frac{e^i}2$ at 1 and $\frac{e^{-i}}2$ at $-1$. Their sum is $-i\sin1$. Each counts half, so the result is $\pi i\cdot(-i\sin1)=\pi\sin1=2.64$.`])),

  exam('vk-x-konformal', 'vk-konformal', 40, ['Kawat, pojok, dan pita', 'Wires, corners and strips'],
    [r`Fungsi analitik dengan $f'\ne0$ adalah **pemetaan konformal**: ia menjaga sudut, dan mengubah fungsi harmonik menjadi fungsi harmonik. Jadi soal potensial di daerah yang rumit bisa dipetakan ke daerah yang mudah. Kapasitansinya tidak berubah.

Untuk sebuah kawat dengan jari-jari $a$ yang pusatnya ada di ketinggian $h$ di atas bidang tanah, cara ini memberi kapasitansi per meter

$$C'=\frac{2\pi\varepsilon_0}{\operatorname{arccosh}(h/a)},\qquad\varepsilon_0=8.854\text{ pF/m}$$

Di dekat pojok sebuah konduktor yang sudutnya, diukur di sisi udara, adalah $\alpha$, kuat medannya sebanding dengan $r^{\pi/\alpha-1}$, dengan $r$ jarak dari pojok itu.

Bagian (a) dan (b) memakai kawat yang sama: jari-jari 2 mm, dengan pusat 6 mm di atas tanah, di udara. Yang lain berdiri sendiri.`, r`An analytic function with $f'\ne0$ is a **conformal map**: it preserves angles, and turns harmonic functions into harmonic functions. So a potential problem in a complicated region can be mapped to an easy one. The capacitance does not change.

For a wire of radius $a$ whose centre is at the height $h$ above a ground plane, this method gives the capacitance per metre

$$C'=\frac{2\pi\varepsilon_0}{\operatorname{arccosh}(h/a)},\qquad\varepsilon_0=8.854\text{ pF/m}$$

Near a corner of a conductor whose angle, measured on the air side, is $\alpha$, the field strength is proportional to $r^{\pi/\alpha-1}$, with $r$ the distance from that corner.

Parts (a) and (b) use the same wire: radius 2 mm, with its centre 6 mm above ground, in air. The others stand on their own.`], {},
    [r`Untuk (b), bidang simetri di antara kedua kawat ada di potensial tetap, jadi ia bekerja seperti bidang tanah. Untuk (e), potensialnya sebanding dengan sudut di mana potongan 100 V itu terlihat.`, r`For (b), the plane of symmetry between the two wires is at a constant potential, so it acts like a ground plane. For (e), the potential is proportional to the angle under which the 100 V piece is seen.`],
    part([r`Berapa kapasitansi per meter dari kawat itu terhadap tanah?`, r`What is the capacitance per metre of that wire to ground?`], 'F', (2 * PI * E0) / acosh(3), [r`$\frac ha=3$ dan $\operatorname{arccosh}3=1.763$. Jadi $C'=\frac{2\pi\cdot8.854}{1.763}=31.6$ pF per meter.`, r`$\frac ha=3$ and $\operatorname{arccosh}3=1.763$. So $C'=\frac{2\pi\cdot8.854}{1.763}=31.6$ pF per metre.`]),
    part([r`Dua kawat seperti itu dipasang sejajar dengan jarak 12 mm di antara pusatnya, dan tidak ada tanah. Berapa kapasitansi per meter di antara keduanya?`, r`Two such wires run in parallel with 12 mm between their centres, and there is no ground. What is the capacitance per metre between them?`], 'F', (PI * E0) / acosh(3), [r`Setiap kawat ada 6 mm dari bidang simetri, jadi masing-masing punya kapasitansi dari bagian (a) ke bidang itu. Keduanya terhubung seri, jadi hasilnya setengahnya: 15.8 pF per meter.`, r`Every wire is 6 mm from the plane of symmetry, so each has the capacitance of part (a) to that plane. The two are in series, so the result is half: 15.8 pF per metre.`]),
    part([r`Sebuah konduktor punya pojok dalam dengan sudut $120°$ di sisi udara. Kita mendekat ke pojok itu sampai jaraknya seperempat dari semula. Berapa kali kuat medannya berubah?`, r`A conductor has an inside corner with an angle of $120°$ on the air side. We move towards that corner until the distance is a quarter of what it was. By what factor does the field strength change?`], '', 0.5, [r`Pangkatnya $\frac{180}{120}-1=\frac12$, jadi faktornya $\left(\frac14\right)^{1/2}=\frac12$. Di pojok dalam medannya mengecil. Di pojok luar, dengan $\alpha>180°$, pangkatnya negatif dan medannya membesar tanpa batas.`, r`The exponent is $\frac{180}{120}-1=\frac12$, so the factor is $\left(\frac14\right)^{1/2}=\frac12$. At an inside corner the field gets weaker. At an outside corner, with $\alpha>180°$, the exponent is negative and the field grows without bound.`]),
    part([r`Pemetaan $z+\frac1z$ mengubah lingkaran $\lvert z\rvert=3$ menjadi sebuah elips. Berapa luas elips itu?`, r`The map $z+\frac1z$ turns the circle $\lvert z\rvert=3$ into an ellipse. What is the area of that ellipse?`], '', (80 * PI) / 9, [r`Dengan $z=3e^{i\theta}$ hasilnya $\left(3+\frac13\right)\cos\theta+i\left(3-\frac13\right)\sin\theta$. Jadi setengah sumbunya $\frac{10}3$ dan $\frac83$, dan luasnya $\pi\cdot\frac{10}3\cdot\frac83=\frac{80\pi}9=27.9$.`, r`With $z=3e^{i\theta}$ the result is $\left(3+\frac13\right)\cos\theta+i\left(3-\frac13\right)\sin\theta$. So the half-axes are $\frac{10}3$ and $\frac83$, and the area is $\pi\cdot\frac{10}3\cdot\frac83=\frac{80\pi}9=27.9$.`]),
    part([r`Sumbu real adalah pinggir dari setengah bidang atas. Potongan $-1<x<1$ ada di 100 V, dan sisanya di 0 V. Berapa potensial di $z=2i$?`, r`The real axis is the edge of the upper half plane. The piece $-1<x<1$ is at 100 V, and the rest at 0 V. What is the potential at $z=2i$?`], 'V', (200 / PI) * atan(0.5), [r`Dari sebuah titik di atas, potongan itu terlihat di bawah sebuah sudut $\gamma$, dan $\frac{100}\pi\gamma$ adalah fungsi harmonik dengan nilai pinggir yang benar. Di $2i$ berlaku $\gamma=2\arctan\frac12=0.927$, jadi potensialnya 29.5 V.`, r`From a point above, that piece is seen under some angle $\gamma$, and $\frac{100}\pi\gamma$ is a harmonic function with the right edge values. At $2i$ we have $\gamma=2\arctan\frac12=0.927$, so the potential is 29.5 V.`]),
    part([r`**Pemetaan bilinear** $z=\frac{1+s}{1-s}$ mengubah filter analog menjadi filter digital: titik $s=i\Omega$ menjadi $z=e^{i\omega}$. Sebuah filter digital dengan 48 000 sampel per detik harus memotong di 9 kHz. Untuk $\Omega$ yang mana filter analognya dirancang?`, r`The **bilinear map** $z=\frac{1+s}{1-s}$ turns an analogue filter into a digital one: the point $s=i\Omega$ becomes $z=e^{i\omega}$. A digital filter with 48,000 samples per second must cut off at 9 kHz. For which $\Omega$ is the analogue filter designed?`], '', tan((PI * 9) / 48), [r`Dari $s=\frac{z-1}{z+1}$ dengan $z=e^{i\omega}$ kita dapat $s=i\tan\frac\omega2$, jadi $\Omega=\tan\frac\omega2$. Di sini $\omega=2\pi\cdot\frac9{48}$, dan $\Omega=\tan\frac{9\pi}{48}=0.668$.

Hubungan ini tidak linear, jadi frekuensinya harus digeser lebih dulu seperti ini sebelum filternya dirancang.`, r`From $s=\frac{z-1}{z+1}$ with $z=e^{i\omega}$ we get $s=i\tan\frac\omega2$, so $\Omega=\tan\frac\omega2$. Here $\omega=2\pi\cdot\frac9{48}$, and $\Omega=\tan\frac{9\pi}{48}=0.668$.

This relation is not linear, so the frequency must be shifted like this before the filter is designed.`])),

  exam('vk-x-argumen', 'vk-argumen', 40, ['Menghitung tanpa mencari', 'Counting without finding'],
    [r`Sering kita hanya perlu tahu **berapa banyak** akar sebuah polinom yang ada di sebuah daerah, dan bukan di mana tepatnya. Dua alat dari babnya:

**Prinsip argumen.** Kalau $z$ mengelilingi sebuah daerah sekali, $f(z)$ mengelilingi titik 0 sebanyak akar $f$ di dalamnya, untuk $f$ yang analitik.

**Teorema Rouché.** Kalau $\lvert g\rvert<\lvert f\rvert$ di sebuah kurva tertutup, $f$ dan $f+g$ punya akar yang sama banyak di dalamnya.

Bagian (a) dan (b) memakai $p(z)=z^7-9z^3+2$. Bagian (c) dan (d) memakai $q(s)=s^4+2s^3+3s^2+8s+5$. Semua akar dihitung dengan kelipatannya.

Bagian (e) dan (f) membalikkan transformasi Laplace. Kalau $F(s)$ sebuah pecahan, $f(t)$ adalah jumlah residu dari $F(s)\,e^{st}$ di semua kutubnya.`, r`Often we only need to know **how many** roots of a polynomial lie in a region, and not exactly where. Two tools from the chapter:

**The argument principle.** If $z$ goes round a region once, $f(z)$ goes round the point 0 as often as $f$ has roots inside, for analytic $f$.

**Rouché's theorem.** If $\lvert g\rvert<\lvert f\rvert$ on a closed curve, $f$ and $f+g$ have equally many roots inside.

Parts (a) and (b) use $p(z)=z^7-9z^3+2$. Parts (c) and (d) use $q(s)=s^4+2s^3+3s^2+8s+5$. All roots are counted with their multiplicity.

Parts (e) and (f) invert a Laplace transform. If $F(s)$ is a fraction, $f(t)$ is the sum of the residues of $F(s)\,e^{st}$ at all its poles.`], {},
    [r`Pakai Rouché dengan suku yang terbesar di setiap lingkaran. Untuk $q$, ikuti sudut dari $q(i\omega)$ saat $\omega$ naik dari 0 ke $\infty$: ia berubah dengan $(4-2Z)\frac\pi2$, dengan $Z$ banyaknya akar di setengah bidang kanan.`, r`Use Rouché with the largest term on every circle. For $q$, follow the angle of $q(i\omega)$ as $\omega$ rises from 0 to $\infty$: it changes by $(4-2Z)\frac\pi2$, with $Z$ the number of roots in the right half plane.`],
    part([r`Berapa banyak akar $p$ yang ada di dalam lingkaran satuan, $\lvert z\rvert<1$?`, r`How many roots of $p$ lie inside the unit circle, $\lvert z\rvert<1$?`], '', 3, [r`Di $\lvert z\rvert=1$ suku $9z^3$ punya besar 9, dan yang lain bersama paling besar $1+2=3$. Jadi $p$ punya akar sebanyak $-9z^3$ di dalam, yaitu 3.`, r`On $\lvert z\rvert=1$ the term $9z^3$ has the size 9, and the others together at most $1+2=3$. So $p$ has as many roots inside as $-9z^3$, which is 3.`], 0),
    part([r`Berapa banyak akar $p$ yang ada di cincin $1<\lvert z\rvert<2$?`, r`How many roots of $p$ lie in the ring $1<\lvert z\rvert<2$?`], '', 4, [r`Di $\lvert z\rvert=2$ suku $z^7$ punya besar 128, dan yang lain paling besar $72+2=74$. Jadi ketujuh akar ada di dalam $\lvert z\rvert=2$, dan $7-3=4$ di antaranya di cincin itu. Tidak ada yang tepat di lingkaran satuan, karena di sana $\lvert p\rvert\ge9-3>0$.`, r`On $\lvert z\rvert=2$ the term $z^7$ has the size 128, and the others at most $72+2=74$. So all seven roots are inside $\lvert z\rvert=2$, and $7-3=4$ of them in that ring. None is exactly on the unit circle, because there $\lvert p\rvert\ge9-3>0$.`], 0),
    part([r`Berapa banyak akar $q$ yang ada di setengah bidang kanan, $\operatorname{Re}s>0$?`, r`How many roots of $q$ lie in the right half plane, $\operatorname{Re}s>0$?`], '', 2, [r`$q(i\omega)=(\omega^4-3\omega^2+5)+i\,\omega(8-2\omega^2)$. Bagian realnya selalu positif, karena $\omega^4-3\omega^2+5$ punya diskriminan $9-20<0$ dalam $\omega^2$. Jadi sudutnya mulai di 0, tidak pernah melewati $\pm90°$, dan kembali ke 0.

Maka $(4-2Z)\frac\pi2=0$, jadi $Z=2$. Sebuah sistem dengan polinom ini tidak stabil, walaupun semua koefisiennya positif.`, r`$q(i\omega)=(\omega^4-3\omega^2+5)+i\,\omega(8-2\omega^2)$. The real part is always positive, because $\omega^4-3\omega^2+5$ has the discriminant $9-20<0$ in $\omega^2$. So the angle starts at 0, never passes $\pm90°$, and returns to 0.

Hence $(4-2Z)\frac\pi2=0$, so $Z=2$. A system with this polynomial is unstable, although all its coefficients are positive.`], 0),
    part([r`Untuk polinom dengan koefisien tertinggi 1, semua akarnya ada di dalam lingkaran dengan jari-jari $1+\max\lvert a_k\rvert$, dengan $a_k$ koefisien yang lain. Berapa jari-jari itu untuk $q$?`, r`For a polynomial with leading coefficient 1, all roots lie inside the circle of radius $1+\max\lvert a_k\rvert$, with $a_k$ the other coefficients. What is that radius for $q$?`], '', 9, [r`Koefisien lain yang terbesar adalah 8, jadi jari-jarinya $1+8=9$. Batas ini kasar, tetapi ia memberi daerah pencarian yang pasti cukup.`, r`The largest of the other coefficients is 8, so the radius is $1+8=9$. This bound is rough, but it gives a search region that is sure to be large enough.`], 0),
    part([r`Sebuah fungsi punya transformasi Laplace $F(s)=\frac{s+3}{(s+1)^2(s+2)}$. Berapa $f(1)$?`, r`A function has the Laplace transform $F(s)=\frac{s+3}{(s+1)^2(s+2)}$. What is $f(1)$?`], '', exp(-1) + exp(-2), [r`**Di $s=-2$** residunya $\frac{1}{(-1)^2}e^{-2t}=e^{-2t}$.

**Di $s=-1$** kutubnya berorde dua, jadi kita turunkan:

$$\frac d{ds}\frac{(s+3)e^{st}}{s+2}\Big\rvert_{-1}=2te^{-t}-e^{-t}$$

Di $t=1$ jumlahnya $e^{-2}+2e^{-1}-e^{-1}=e^{-1}+e^{-2}=0.503$.`, r`**At $s=-2$** the residue is $\frac{1}{(-1)^2}e^{-2t}=e^{-2t}$.

**At $s=-1$** the pole has order two, so we differentiate:

$$\frac d{ds}\frac{(s+3)e^{st}}{s+2}\Big\rvert_{-1}=2te^{-t}-e^{-t}$$

At $t=1$ the sum is $e^{-2}+2e^{-1}-e^{-1}=e^{-1}+e^{-2}=0.503$.`]),
    part([r`Fungsi yang mana punya transformasi Laplace $F=\frac1{\sqrt s}$? Berikan nilainya di $t=0.25$.`, r`Which function has the Laplace transform $F=\frac1{\sqrt s}$? Give its value at $t=0.25$.`], '', 2 / sqrt(PI), [r`Ini bukan pecahan: $\sqrt s$ punya potongan cabang di sumbu real negatif, dan konturnya dilipat mengelilingi potongan itu. Hasilnya $f(t)=\frac1{\sqrt{\pi t}}$.

**Periksa.** Dengan $x=\sqrt{st}$ berlaku $\int_0^\infty\frac{e^{-st}}{\sqrt{\pi t}}\,dt=\frac2{\sqrt{\pi s}}\int_0^\infty e^{-x^2}\,dx=\frac1{\sqrt s}$ ✓

Di $t=0.25$ nilainya $\frac2{\sqrt\pi}=1.13$.`, r`This is not a fraction: $\sqrt s$ has a branch cut on the negative real axis, and the contour is folded around that cut. The result is $f(t)=\frac1{\sqrt{\pi t}}$.

**Check.** With $x=\sqrt{st}$ we have $\int_0^\infty\frac{e^{-st}}{\sqrt{\pi t}}\,dt=\frac2{\sqrt{\pi s}}\int_0^\infty e^{-x^2}\,dx=\frac1{\sqrt s}$ ✓

At $t=0.25$ the value is $\frac2{\sqrt\pi}=1.13$.`])),
];


const RHO = 1.6506292; // the real root of 4+3z+2z²+z³ is −RHO
const OLYMPIAD = [
  exam('vk-o-cakram', 'vk-argumen', 45, ['Akar yang menjauhi cakram', 'Roots that avoid the disc'],
    [r`Untuk bilangan bulat positif $n$ didefinisikan polinom

$$f_n(z)=n+(n-1)z+(n-2)z^2+\dots+2z^{n-2}+z^{n-1}$$

dengan $z$ bilangan kompleks. Soal aslinya: buktikan bahwa $f_n$ tidak punya akar di **cakram satuan tertutup**, yaitu di daerah $\lvert z\rvert\le1$.

Bagian (a) dan (b) memeriksa contoh yang kecil. Buktinya ada di pembahasan (c). Bagian (d) dan (e) memakai hasilnya.`, r`For a positive whole number $n$ a polynomial is defined:

$$f_n(z)=n+(n-1)z+(n-2)z^2+\dots+2z^{n-2}+z^{n-1}$$

with $z$ a complex number. The original problem: prove that $f_n$ has no roots in the **closed unit disc**, the region $\lvert z\rvert\le1$.

Parts (a) and (b) examine small examples. The proof is in the solution of (c). Parts (d) and (e) use the result.`], putnam(2018),
    [r`Hitung $(1-z)f_n(z)$. Hampir semua koefisiennya menjadi sama.`, r`Compute $(1-z)f_n(z)$. Nearly all coefficients become equal.`],
    part([r`Untuk $n=2$, berapa jarak akar $f_2$ dari titik 0?`, r`For $n=2$, how far is the root of $f_2$ from the point 0?`], '', 2, [r`$f_2(z)=2+z$, jadi satu-satunya akarnya $z=-2$. Jaraknya dari 0 adalah 2, di luar cakram satuan.`, r`$f_2(z)=2+z$, so its only root is $z=-2$. Its distance from 0 is 2, outside the unit disc.`], 0),
    part([r`Untuk $n=3$, berapa jarak kedua akar $f_3$ dari titik 0?`, r`For $n=3$, how far are the two roots of $f_3$ from the point 0?`], '', sqrt(3), [r`$f_3(z)=3+2z+z^2$. Akarnya $z=-1\pm j\sqrt2$, sepasang bilangan yang saling konjugat. Hasil kali keduanya adalah suku konstannya, 3, dan itu juga kuadrat jaraknya. Jadi jaraknya $\sqrt3=1.73$.`, r`$f_3(z)=3+2z+z^2$. Its roots are $z=-1\pm j\sqrt2$, a pair of conjugate numbers. Their product is the constant term, 3, and this is also the square of the distance. So the distance is $\sqrt3=1.73$.`]),
    part([r`Tunjukkan bahwa $(1-z)f_n(z)=n-(z+z^2+\dots+z^n)$. Berapa nilai terkecil bagian real dari ruas kanan di cakram $\lvert z\rvert\le1$? Lalu selesaikan buktinya.`, r`Show that $(1-z)f_n(z)=n-(z+z^2+\dots+z^n)$. What is the smallest real part of the right side on the disc $\lvert z\rvert\le1$? Then complete the proof.`], '', 0, [r`**Rumusnya.** Koefisien $z^k$ di $f_n$ adalah $n-k$. Di $(1-z)f_n(z)$ koefisiennya menjadi $(n-k)-(n-k+1)=-1$ untuk $1\le k\le n$, dan $n$ untuk $k=0$.

**Bagian realnya.** Untuk $\lvert z\rvert\le1$ berlaku $\operatorname{Re}z^k\le\lvert z\rvert^k\le1$. Jadi

$$\operatorname{Re}\left(n-(z+\dots+z^n)\right)\ge n-n=0$$

Nilai 0 dicapai di $z=1$. Jadi nilai terkecilnya 0.

**Buktinya.** Andaikan $f_n(z)=0$ untuk sebuah $z$ dengan $\lvert z\rvert\le1$. Maka ruas kanannya nol, jadi di setiap ketaksamaan di atas berlaku kesamaan. Khususnya $\operatorname{Re}z=1$, dan karena $\lvert z\rvert\le1$ itu berarti $z=1$. Tetapi $f_n(1)=n+(n-1)+\dots+1=\frac{n(n+1)}2$, dan itu bukan nol. Jadi tidak ada akar di cakram itu. $\blacksquare$`, r`**The formula.** The coefficient of $z^k$ in $f_n$ is $n-k$. In $(1-z)f_n(z)$ it becomes $(n-k)-(n-k+1)=-1$ for $1\le k\le n$, and $n$ for $k=0$.

**The real part.** For $\lvert z\rvert\le1$ we have $\operatorname{Re}z^k\le\lvert z\rvert^k\le1$. So

$$\operatorname{Re}\left(n-(z+\dots+z^n)\right)\ge n-n=0$$

The value 0 is reached at $z=1$. So the smallest value is 0.

**The proof.** Suppose $f_n(z)=0$ for some $z$ with $\lvert z\rvert\le1$. Then the right side is zero, so equality holds in every inequality above. In particular $\operatorname{Re}z=1$, and since $\lvert z\rvert\le1$ this means $z=1$. But $f_n(1)=n+(n-1)+\dots+1=\frac{n(n+1)}2$, which is not zero. So there is no root in the disc. $\blacksquare$`], 0),
    part([r`Berapa banyak akar $f_{50}$ yang ada di luar lingkaran satuan, dihitung dengan kelipatannya?`, r`How many roots of $f_{50}$ lie outside the unit circle, counted with multiplicity?`], '', 49, [r`$f_{50}$ berderajat 49. Menurut teorema dasar aljabar ia punya 49 akar kompleks, dihitung dengan kelipatannya. Menurut (c) tidak ada yang di dalam cakram tertutup, jadi semuanya di luar.`, r`$f_{50}$ has degree 49. By the fundamental theorem of algebra it has 49 complex roots, counted with multiplicity. By (c) none of them is in the closed disc, so all are outside.`], 0),
    part([r`Untuk $n=4$, berapa jarak akar yang paling dekat ke titik 0?`, r`For $n=4$, how far from the point 0 is the nearest root?`], '', sqrt(4 / RHO), [r`$f_4(z)=z^3+2z^2+3z+4$. Derajatnya ganjil, jadi ada akar real. Dengan metode Newton akar itu $-1.6506$. Dua akar lainnya sepasang konjugat, $w$ dan $\bar w$.

Hasil kali ketiga akar adalah $-4$, jadi $\lvert w\rvert^2=\frac4{1.6506}=2.423$ dan $\lvert w\rvert=1.557$. Itu lebih dekat daripada 1.6506, dan memang masih di luar cakram.`, r`$f_4(z)=z^3+2z^2+3z+4$. The degree is odd, so there is a real root. Newton's method gives $-1.6506$. The other two roots are a conjugate pair, $w$ and $\bar w$.

The product of the three roots is $-4$, so $\lvert w\rvert^2=\frac4{1.6506}=2.423$ and $\lvert w\rvert=1.557$. This is nearer than 1.6506, and indeed still outside the disc.`])),
  exam('vk-o-hasil-kali', 'vk-bidang', 45, ['Empat juta faktor', 'Four million factors'],
    [r`Soal aslinya: hitung

$$\log_2\prod_{a=1}^{2015}\prod_{b=1}^{2015}\left(1+e^{2\pi iab/2015}\right)$$

Tanda $\prod$ berarti hasil kali, seperti $\sum$ untuk jumlah. Di sini $i$ satuan imajiner. Ada $2015^2$ faktor, kira-kira empat juta, dan masing-masing bilangan kompleks.

Tulis $\omega_N=e^{2\pi i/N}$. Bilangan $\omega_N,\omega_N^2,\dots,\omega_N^N=1$ adalah **akar satuan** ke-$N$: semua bilangan $z$ dengan $z^N=1$. Di bidang kompleks mereka tersebar merata di lingkaran satuan.

Kita mulai dari hasil kali yang kecil. Bagian (d) adalah soal aslinya, dan bagian (e) dan (f) kami tambahkan. Tulis $\gcd(a,N)$ untuk faktor persekutuan terbesar dari $a$ dan $N$.`, r`The original problem: compute

$$\log_2\prod_{a=1}^{2015}\prod_{b=1}^{2015}\left(1+e^{2\pi iab/2015}\right)$$

The sign $\prod$ means a product, as $\sum$ does for a sum. Here $i$ is the imaginary unit. There are $2015^2$ factors, about four million, and each is a complex number.

Write $\omega_N=e^{2\pi i/N}$. The numbers $\omega_N,\omega_N^2,\dots,\omega_N^N=1$ are the $N$-th **roots of unity**: all numbers $z$ with $z^N=1$. In the complex plane they are spread evenly around the unit circle.

We start with small products. Part (d) is the original problem, and parts (e) and (f) were added by us. Write $\gcd(a,N)$ for the greatest common divisor of $a$ and $N$.`], putnam(2015),
    [r`Akar satuan memberi $\prod_{b=1}^N(x-\omega_N^b)=x^N-1$. Pilih $x=-1$. Kalau $a$ dan $N$ punya faktor persekutuan, beberapa akar terulang.`, r`The roots of unity give $\prod_{b=1}^N(x-\omega_N^b)=x^N-1$. Choose $x=-1$. If $a$ and $N$ have a common factor, some roots repeat.`],
    part([r`Hitung $\prod_{b=1}^7(1+\omega_7^b)$.`, r`Compute $\prod_{b=1}^7(1+\omega_7^b)$.`], '', 2, [r`Polinom $x^7-1$ punya akar $\omega_7^b$, jadi $x^7-1=\prod_{b=1}^7(x-\omega_7^b)$. Masukkan $x=-1$: ruas kirinya $-2$. Di ruas kanan setiap faktor $-1-\omega_7^b=-(1+\omega_7^b)$, jadi keluar tujuh tanda minus, dan $(-1)^7=-1$. Maka hasil kalinya 2. Ini berlaku untuk setiap $N$ ganjil.`, r`The polynomial $x^7-1$ has the roots $\omega_7^b$, so $x^7-1=\prod_{b=1}^7(x-\omega_7^b)$. Insert $x=-1$: the left side is $-2$. On the right every factor is $-1-\omega_7^b=-(1+\omega_7^b)$, so seven minus signs come out, and $(-1)^7=-1$. Hence the product is 2. This holds for every odd $N$.`], 0),
    part([r`Hitung $\prod_{b=1}^{15}(1+\omega_{15}^{6b})$.`, r`Compute $\prod_{b=1}^{15}(1+\omega_{15}^{6b})$.`], '', 8, [r`Karena $\gcd(6,15)=3$, berlaku $\omega_{15}^6=e^{2\pi i\cdot6/15}=e^{2\pi i\cdot2/5}=\omega_5^2$. Kalau $b$ berjalan dari 1 sampai 15, bilangan $\omega_5^{2b}$ melewati semua akar satuan ke-5 sebanyak tiga kali. Setiap putaran memberi 2 menurut (a), jadi hasilnya $2^3=8$.

Umumnya, untuk $N$ ganjil, hasil kali terhadap $b$ adalah $2^{\gcd(a,N)}$.`, r`Since $\gcd(6,15)=3$, we have $\omega_{15}^6=e^{2\pi i\cdot6/15}=e^{2\pi i\cdot2/5}=\omega_5^2$. As $b$ runs from 1 to 15, the numbers $\omega_5^{2b}$ pass through all 5th roots of unity three times. Each round gives 2 by (a), so the result is $2^3=8$.

In general, for odd $N$, the product over $b$ is $2^{\gcd(a,N)}$.`], 0),
    part([r`Hitung $\sum_{a=1}^{15}\gcd(a,15)$.`, r`Compute $\sum_{a=1}^{15}\gcd(a,15)$.`], '', 45, [r`Untuk bilangan prima $p$: di antara $a=1,\dots,p$ hanya $a=p$ yang punya faktor persekutuan $p$, dan $p-1$ yang lain punya 1. Jumlahnya $(p-1)+p=2p-1$.

Untuk hasil kali dua prima yang berbeda, $\gcd(a,pq)=\gcd(a,p)\cdot\gcd(a,q)$. Menurut teorema sisa Cina setiap pasangan sisa terhadap $p$ dan $q$ muncul tepat sekali, jadi jumlahnya juga hasil kali: $(2\cdot3-1)(2\cdot5-1)=5\cdot9=45$.`, r`For a prime $p$: among $a=1,\dots,p$ only $a=p$ has the common divisor $p$, and the other $p-1$ have 1. The sum is $(p-1)+p=2p-1$.

For a product of two different primes, $\gcd(a,pq)=\gcd(a,p)\cdot\gcd(a,q)$. By the Chinese remainder theorem every pair of remainders modulo $p$ and $q$ appears exactly once, so the sum is also a product: $(2\cdot3-1)(2\cdot5-1)=5\cdot9=45$.`], 0),
    part([r`Sekarang soal aslinya: berapa logaritma basis 2 dari seluruh hasil kali untuk 2015?`, r`Now the original problem: what is the base-2 logarithm of the whole product for 2015?`], '', 13725, [r`2015 ganjil, jadi menurut (b) hasil kali terhadap $b$ adalah $2^{\gcd(a,2015)}$. Hasil kali terhadap $a$ menjumlahkan pangkatnya. Jadi logaritmanya $\sum_{a=1}^{2015}\gcd(a,2015)$.

Karena $2015=5\cdot13\cdot31$, cara di (c) memberi

$$(2\cdot5-1)(2\cdot13-1)(2\cdot31-1)=9\cdot25\cdot61=13\,725\qquad\blacksquare$$`, r`2015 is odd, so by (b) the product over $b$ is $2^{\gcd(a,2015)}$. The product over $a$ adds the exponents. So the logarithm is $\sum_{a=1}^{2015}\gcd(a,2015)$.

Since $2015=5\cdot13\cdot31$, the method of (c) gives

$$(2\cdot5-1)(2\cdot13-1)(2\cdot31-1)=9\cdot25\cdot61=13{,}725\qquad\blacksquare$$`], 0),
    part([r`Apa yang berubah untuk $N$ genap? Hitung $\prod_{b=1}^8(1+\omega_8^b)$.`, r`What changes for even $N$? Compute $\prod_{b=1}^8(1+\omega_8^b)$.`], '', 0, [r`Untuk $N=8$ bilangan $\omega_8^4=e^{\pi i}=-1$ adalah salah satu akarnya. Faktor untuk $b=4$ lalu $1-1=0$, jadi seluruh hasil kalinya 0. Itu sebabnya soal aslinya memakai bilangan ganjil.`, r`For $N=8$ the number $\omega_8^4=e^{\pi i}=-1$ is one of the roots. The factor for $b=4$ is then $1-1=0$, so the whole product is 0. That is why the original problem uses an odd number.`], 0),
    part([r`Hitung $\prod_{b=1}^7(2+\omega_7^b)$.`, r`Compute $\prod_{b=1}^7(2+\omega_7^b)$.`], '', 129, [r`Sekarang masukkan $x=-2$ ke $x^7-1=\prod(x-\omega_7^b)$. Ruas kirinya $-128-1=-129$. Ruas kanannya $(-1)^7\prod(2+\omega_7^b)$. Jadi hasil kalinya 129.`, r`Now insert $x=-2$ into $x^7-1=\prod(x-\omega_7^b)$. The left side is $-128-1=-129$. The right side is $(-1)^7\prod(2+\omega_7^b)$. So the product is 129.`], 0)),
  exam('vk-o-lingkaran', 'vk-turunan', 45, ['Akar yang setia pada lingkaran', 'Roots loyal to the circle'],
    [r`Polinom $p(z)$ berderajat $n$, dan semua akarnya ada di lingkaran satuan $\lvert z\rvert=1$ di bidang kompleks. Definisikan

$$g(z)=\frac{p(z)}{z^{n/2}}$$

Soal aslinya: buktikan bahwa semua nol dari turunannya, $g'(z)$, juga ada di $\lvert z\rvert=1$.

Untuk $n$ ganjil $z^{n/2}$ punya dua nilai yang berbeda tanda. Itu tidak mengganggu, karena tanda itu tidak mengubah nol dari $g'$. Buktinya ada di pembahasan (a). Bagian lainnya contoh dan akibatnya, dan kami tambahkan.`, r`The polynomial $p(z)$ has degree $n$, and all its roots are on the unit circle $\lvert z\rvert=1$ in the complex plane. Define

$$g(z)=\frac{p(z)}{z^{n/2}}$$

The original problem: prove that all zeros of its derivative, $g'(z)$, are also on $\lvert z\rvert=1$.

For odd $n$, $z^{n/2}$ has two values of opposite sign. This does no harm, because that sign does not change the zeros of $g'$. The proof is in the solution of (a). The other parts are examples and consequences, and were added by us.`], putnam(2005),
    [r`Tulis akar-akar $p$ sebagai $a_1,\dots,a_n$. Maka $\frac{zg'}g=\sum_k\left(\frac z{z-a_k}-\frac12\right)$. Lihat bagian real setiap sukunya.`, r`Write the roots of $p$ as $a_1,\dots,a_n$. Then $\frac{zg'}g=\sum_k\left(\frac z{z-a_k}-\frac12\right)$. Look at the real part of each term.`],
    part([r`Misalkan $\lvert a\rvert=1$ dan $\lvert z\rvert=2$. Berapa nilai terkecil $\operatorname{Re}\frac z{z-a}$? Lalu buktikan soal aslinya.`, r`Let $\lvert a\rvert=1$ and $\lvert z\rvert=2$. What is the smallest value of $\operatorname{Re}\frac z{z-a}$? Then prove the original problem.`], '', 2 / 3, [r`**Nilai terkecilnya.** Tulis $w=\frac az$, jadi $\lvert w\rvert=\frac12$ dan $\frac z{z-a}=\frac1{1-w}$. Fungsi ini memetakan lingkaran $\lvert w\rvert=\frac12$ ke lingkaran lain yang simetris terhadap sumbu real. Lingkaran itu memotong sumbu real di $\frac1{1+\frac12}=\frac23$ dan $\frac1{1-\frac12}=2$. Jadi bagian real terkecilnya $\frac23$.

**Rumus umumnya.** Untuk $\lvert a\rvert=1$, hitung dengan $\operatorname{Re}\frac z{z-a}=\frac{\lvert z\rvert^2-\operatorname{Re}(z\bar a)}{\lvert z-a\rvert^2}$ dan $\lvert z-a\rvert^2=\lvert z\rvert^2+1-2\operatorname{Re}(z\bar a)$:

$$\operatorname{Re}\frac z{z-a}-\frac12=\frac{\lvert z\rvert^2-1}{2\lvert z-a\rvert^2}$$

**Buktinya.** Logaritma dari $g$ punya turunan $\frac{g'}g=\sum_k\frac1{z-a_k}-\frac n{2z}$. Dikali $z$ itu menjadi $\sum_k\left(\frac z{z-a_k}-\frac12\right)$. Di luar lingkaran satuan setiap suku punya bagian real yang positif, dan di dalam lingkaran (untuk $z\ne0$) yang negatif. Jadi di kedua daerah itu jumlahnya tidak mungkin nol, dan $g'$ juga tidak. Yang tersisa hanya $\lvert z\rvert=1$. $\blacksquare$`, r`**The smallest value.** Write $w=\frac az$, so $\lvert w\rvert=\frac12$ and $\frac z{z-a}=\frac1{1-w}$. This function maps the circle $\lvert w\rvert=\frac12$ to another circle that is symmetric about the real axis. That circle meets the real axis at $\frac1{1+\frac12}=\frac23$ and $\frac1{1-\frac12}=2$. So the smallest real part is $\frac23$.

**The general formula.** For $\lvert a\rvert=1$, compute with $\operatorname{Re}\frac z{z-a}=\frac{\lvert z\rvert^2-\operatorname{Re}(z\bar a)}{\lvert z-a\rvert^2}$ and $\lvert z-a\rvert^2=\lvert z\rvert^2+1-2\operatorname{Re}(z\bar a)$:

$$\operatorname{Re}\frac z{z-a}-\frac12=\frac{\lvert z\rvert^2-1}{2\lvert z-a\rvert^2}$$

**The proof.** The logarithm of $g$ has the derivative $\frac{g'}g=\sum_k\frac1{z-a_k}-\frac n{2z}$. Multiplied by $z$ this becomes $\sum_k\left(\frac z{z-a_k}-\frac12\right)$. Outside the unit circle every term has a positive real part, and inside the circle (for $z\ne0$) a negative one. So in these two regions the sum cannot be zero, and neither can $g'$. Only $\lvert z\rvert=1$ is left. $\blacksquare$`]),
    part([r`Ambil $p(z)=z^4-1$. Pada sudut berapa derajat, diukur dari sumbu real positif, nol $g'$ yang pertama?`, r`Take $p(z)=z^4-1$. At which angle in degrees, measured from the positive real axis, is the first zero of $g'$?`], '', 45, [r`Di sini $g=\frac{z^4-1}{z^2}=z^2-z^{-2}$, jadi $g'=2z+2z^{-3}$. Ini nol kalau $z^4=-1$. Solusinya ada di sudut 45°, 135°, 225°, dan 315°, tepat di tengah di antara akar-akar $p$ di 0°, 90°, 180°, dan 270°.`, r`Here $g=\frac{z^4-1}{z^2}=z^2-z^{-2}$, so $g'=2z+2z^{-3}$. This is zero if $z^4=-1$. The solutions are at the angles 45°, 135°, 225° and 315°, exactly in the middle between the roots of $p$ at 0°, 90°, 180° and 270°.`], 0),
    part([r`Ambil $p(z)=(z-1)(z-i)$. Pada sudut berapa derajat nol $g'$ yang ada di kuadran pertama?`, r`Take $p(z)=(z-1)(z-i)$. At which angle in degrees is the zero of $g'$ in the first quadrant?`], '', 45, [r`Dengan $n=2$ didapat $g=\frac{z^2-(1+i)z+i}z=z-(1+i)+\frac iz$, jadi $g'=1-\frac i{z^2}$. Nolnya $z^2=i$, di sudut 45° dan 225°. Yang di kuadran pertama ada di garis bagi antara kedua akar, di 0° dan 90°.`, r`With $n=2$ we get $g=\frac{z^2-(1+i)z+i}z=z-(1+i)+\frac iz$, so $g'=1-\frac i{z^2}$. Its zeros are $z^2=i$, at the angles 45° and 225°. The one in the first quadrant lies on the bisector of the two roots, at 0° and 90°.`], 0),
    part([r`Ambil $p(z)=(z-1)^2(z+1)$, dengan satu akar ganda. Pada sudut berapa derajat nol $g'$ yang ada di setengah bidang atas?`, r`Take $p(z)=(z-1)^2(z+1)$, with one double root. At which angle in degrees is the zero of $g'$ in the upper half plane?`], '', (acos(-1 / 3) * 180) / PI, [r`Umumnya $g'=z^{-n/2-1}\left(zp'-\frac n2p\right)$, jadi nolnya sama dengan nol $2zp'-np$. Dengan $p'=(z-1)(3z+1)$ dan $n=3$:

$$2zp'-3p=(z-1)\left(2z(3z+1)-3(z^2-1)\right)=(z-1)(3z^2+2z+3)$$

Akar ganda $z=1$ tetap nol, dan sisanya $3z^2+2z+3=0$. Hasil kali kedua akarnya 1, jadi memang ada di lingkaran satuan. Jumlahnya $2\cos\theta=-\frac23$, jadi $\cos\theta=-\frac13$ dan $\theta=109.5°$.`, r`In general $g'=z^{-n/2-1}\left(zp'-\frac n2p\right)$, so its zeros are the zeros of $2zp'-np$. With $p'=(z-1)(3z+1)$ and $n=3$:

$$2zp'-3p=(z-1)\left(2z(3z+1)-3(z^2-1)\right)=(z-1)(3z^2+2z+3)$$

The double root $z=1$ is still a zero, and the rest is $3z^2+2z+3=0$. The product of its two roots is 1, so they are indeed on the unit circle. Their sum is $2\cos\theta=-\frac23$, so $\cos\theta=-\frac13$ and $\theta=109.5°$.`]),
    part([r`Misalkan $p$ berderajat $n=9$ dengan 9 akar yang berbeda, semuanya di lingkaran satuan. Berapa banyak nol yang dimiliki $g'$?`, r`Let $p$ have degree $n=9$ with 9 different roots, all on the unit circle. How many zeros does $g'$ have?`], '', 9, [r`Nol $g'$ adalah nol polinom $2zp'-np$. Koefisien terdepannya $2n-n=n$, bukan nol, jadi derajatnya 9 dan ada 9 nol.

Letaknya juga diketahui. Di lingkaran satuan $g$, dikali sebuah bilangan kompleks yang tetap, bernilai real. Menurut teorema Rolle ada paling sedikit satu nol $g'$ di setiap busur antara dua akar yang bersebelahan. Ada 9 busur dan 9 nol, jadi tepat satu di setiap busur.`, r`The zeros of $g'$ are the zeros of the polynomial $2zp'-np$. Its leading coefficient is $2n-n=n$, not zero, so its degree is 9 and there are 9 zeros.

Their places are known as well. On the unit circle $g$, times a fixed complex number, is real. By Rolle's theorem there is at least one zero of $g'$ on every arc between two neighbouring roots. There are 9 arcs and 9 zeros, so exactly one on each arc.`], 0)),
];

export const COMPLEX_EXAM_TOPICS = [
  { id: 'vk-analitik', items: ANALYTIC }, { id: 'vk-residu', items: RESIDUES }, { id: 'vk-olimpiade', items: OLYMPIAD },
];
