// Exam and olympiad problems of the calculus lessons; format in ../circuits/exam.js.
// tests/calculus.test.js works out every answer a second way.
import { exam, part, r } from '../circuits/exam.js';

const { PI, atan, atanh, cbrt, cos, exp, log, sqrt } = Math;
const src = (name, url) => ({ source: { name, url } });
const putnam = (year) => `https://kskedlaya.org/putnam-archive/${year}s.pdf`;
const VT = 0.0259;
const second = (2 * (20 / 27 + 2) + 20 / (20 / 27 + 2) ** 2) / 3; // Newton for x³ = 20 from 3, two steps

const DERIVATIVES = [
  exam('ka-x-limit', 'ka-limit', 30, ['Lima limit tanpa L\'Hôpital', 'Five limits without L\'Hôpital'],
    [r`Sebuah **limit** $\lim_{x\to a}f(x)=L$ berarti: untuk setiap toleransi $\varepsilon>0$ ada jarak $\delta>0$, sehingga $\lvert f(x)-L\rvert<\varepsilon$ untuk semua $x$ dengan $0<\lvert x-a\rvert<\delta$. Bagian (a) meminta $\delta$ itu sendiri untuk satu kasus.

Kelima bagian berdiri sendiri. Kerjakan hanya dengan definisi ini, dengan aljabar, dan dengan satu limit yang sudah dibuktikan di babnya (sudut dalam radian):

$$\lim_{x\to0}\frac{\sin x}x=1$$

Aturan L'Hôpital, yang menurunkan pembilang dan penyebut, tidak boleh dipakai.`, r`A **limit** $\lim_{x\to a}f(x)=L$ means: for every tolerance $\varepsilon>0$ there is a distance $\delta>0$ such that $\lvert f(x)-L\rvert<\varepsilon$ for all $x$ with $0<\lvert x-a\rvert<\delta$. Part (a) asks for that $\delta$ itself in one case.

The five parts stand on their own. Use only this definition, algebra, and one limit that was proved in the chapter (angles in radians):

$$\lim_{x\to0}\frac{\sin x}x=1$$

L'Hôpital's rule, which differentiates numerator and denominator, may not be used.`], {},
    [r`Kalau ada selisih dengan akar, kalikan dan bagi dengan bentuk sekawannya, yaitu bentuk yang sama dengan tanda plus. Untuk $\tan x-\sin x$, keluarkan faktor $\tan x$.`, r`If there is a difference with a root, multiply and divide by its conjugate, the same expression with a plus sign. For $\tan x-\sin x$, take out the factor $\tan x$.`],
    part([r`Untuk $f(x)=x^3$ berlaku $\lim_{x\to2}f(x)=8$. Berapa $\delta$ yang **terbesar** untuk $\varepsilon=0.1$?`, r`For $f(x)=x^3$ we have $\lim_{x\to2}f(x)=8$. What is the **largest** $\delta$ for $\varepsilon=0.1$?`], '', cbrt(8.1) - 2, [r`Syaratnya $7.9<x^3<8.1$. Karena $x^3$ naik terus, itu sama artinya dengan $\sqrt[3]{7.9}<x<\sqrt[3]{8.1}$.

Jarak dari 2 ke batas kanan adalah $\sqrt[3]{8.1}-2=0.00830$, dan ke batas kiri $2-\sqrt[3]{7.9}=0.00837$. Selang $\lvert x-2\rvert<\delta$ harus muat di kedua sisi, jadi yang lebih kecil menentukan: $\delta=0.00830$.

Itu dekat dengan $\frac{\varepsilon}{f'(2)}=\frac{0.1}{12}=0.00833$, karena di dekat 2 grafiknya hampir lurus dengan kemiringan 12.`, r`The condition is $7.9<x^3<8.1$. As $x^3$ always rises, that is the same as $\sqrt[3]{7.9}<x<\sqrt[3]{8.1}$.

The distance from 2 to the right limit is $\sqrt[3]{8.1}-2=0.00830$, and to the left limit $2-\sqrt[3]{7.9}=0.00837$. The interval $\lvert x-2\rvert<\delta$ must fit on both sides, so the smaller one decides: $\delta=0.00830$.

That is close to $\frac{\varepsilon}{f'(2)}=\frac{0.1}{12}=0.00833$, because near 2 the graph is almost straight with a slope of 12.`]),
    part([r`Hitung $\lim_{x\to0}\frac{\tan x-\sin x}{x^3}$.`, r`Compute $\lim_{x\to0}\frac{\tan x-\sin x}{x^3}$.`], '', 0.5, [r`Karena $\sin x=\tan x\cos x$, berlaku $\tan x-\sin x=\tan x\,(1-\cos x)$. Pisahkan pecahannya:

$$\frac{\tan x-\sin x}{x^3}=\frac{\tan x}x\cdot\frac{1-\cos x}{x^2}$$

Faktor yang pertama adalah $\frac{\sin x}x\cdot\frac1{\cos x}\to1$. Untuk yang kedua, kalikan dan bagi dengan $1+\cos x$:

$$\frac{1-\cos x}{x^2}=\frac{\sin^2x}{x^2}\cdot\frac1{1+\cos x}\to\frac12$$

Jadi limitnya $\frac12$.`, r`As $\sin x=\tan x\cos x$, we have $\tan x-\sin x=\tan x\,(1-\cos x)$. Split the fraction:

$$\frac{\tan x-\sin x}{x^3}=\frac{\tan x}x\cdot\frac{1-\cos x}{x^2}$$

The first factor is $\frac{\sin x}x\cdot\frac1{\cos x}\to1$. For the second, multiply and divide by $1+\cos x$:

$$\frac{1-\cos x}{x^2}=\frac{\sin^2x}{x^2}\cdot\frac1{1+\cos x}\to\frac12$$

So the limit is $\frac12$.`]),
    part([r`Hitung $\lim_{x\to0}\frac{1-\cos4x}{x\sin3x}$.`, r`Compute $\lim_{x\to0}\frac{1-\cos4x}{x\sin3x}$.`], '', 8 / 3, [r`Dengan rumus sudut ganda $1-\cos4x=2\sin^22x$. Tulis setiap sinus sebagai $\frac{\sin u}u$ kali $u$:

$$\frac{2\sin^22x}{x\sin3x}=2\cdot\frac{(2x)^2}{x\cdot3x}\cdot\left(\frac{\sin2x}{2x}\right)^2\cdot\frac{3x}{\sin3x}\to2\cdot\frac43=\frac83=2.667$$`, r`By the double-angle formula $1-\cos4x=2\sin^22x$. Write every sine as $\frac{\sin u}u$ times $u$:

$$\frac{2\sin^22x}{x\sin3x}=2\cdot\frac{(2x)^2}{x\cdot3x}\cdot\left(\frac{\sin2x}{2x}\right)^2\cdot\frac{3x}{\sin3x}\to2\cdot\frac43=\frac83=2.667$$`]),
    part([r`Hitung $\lim_{x\to\infty}\left(\sqrt{4x^2+5x}-2x\right)$.`, r`Compute $\lim_{x\to\infty}\left(\sqrt{4x^2+5x}-2x\right)$.`], '', 1.25, [r`Kedua suku menuju tak hingga, jadi selisihnya belum terlihat. Kalikan dan bagi dengan bentuk sekawannya:

$$\frac{(4x^2+5x)-4x^2}{\sqrt{4x^2+5x}+2x}=\frac{5x}{\sqrt{4x^2+5x}+2x}=\frac5{\sqrt{4+\frac5x}+2}\to\frac5{2+2}=1.25$$

Di langkah terakhir pembilang dan penyebutnya dibagi dengan $x>0$.`, r`Both terms tend to infinity, so their difference cannot be seen yet. Multiply and divide by the conjugate:

$$\frac{(4x^2+5x)-4x^2}{\sqrt{4x^2+5x}+2x}=\frac{5x}{\sqrt{4x^2+5x}+2x}=\frac5{\sqrt{4+\frac5x}+2}\to\frac5{2+2}=1.25$$

In the last step numerator and denominator were divided by $x>0$.`]),
    part([r`Sebuah fungsi didefinisikan dalam dua bagian: $f(x)=\frac{\sqrt{1+ax}-1}x$ untuk $x>0$, dan $f(x)=2+\cos x$ untuk $x\le0$. Berapa bilangan $a$ supaya $f$ kontinu di $x=0$?`, r`A function is defined in two pieces: $f(x)=\frac{\sqrt{1+ax}-1}x$ for $x>0$, and $f(x)=2+\cos x$ for $x\le0$. Which number $a$ makes $f$ continuous at $x=0$?`], '', 6, [r`$f$ kontinu di 0 kalau limit dari kedua sisi sama dengan $f(0)=2+1=3$. Dari kiri itu benar.

Dari kanan, pakai bentuk sekawannya:

$$\frac{\sqrt{1+ax}-1}x=\frac{(1+ax)-1}{x\left(\sqrt{1+ax}+1\right)}=\frac a{\sqrt{1+ax}+1}\to\frac a2$$

Jadi $\frac a2=3$, dan $a=6$.`, r`$f$ is continuous at 0 if the limits from both sides equal $f(0)=2+1=3$. From the left that is true.

From the right, use the conjugate:

$$\frac{\sqrt{1+ax}-1}x=\frac{(1+ax)-1}{x\left(\sqrt{1+ax}+1\right)}=\frac a{\sqrt{1+ax}+1}\to\frac a2$$

So $\frac a2=3$, and $a=6$.`], 0)),

  exam('ka-x-lemniskat', 'ka-turunan', 35, ['Lemniskat', 'The lemniscate'],
    [r`Semua titik $(x,y)$ yang memenuhi persamaan berikut membentuk sebuah kurva yang disebut **lemniskat**. Bentuknya angka delapan yang rebah, dengan pusat di titik asal.

$$2(x^2+y^2)^2=25(x^2-y^2)$$

Titik $(3,1)$ ada di kurva ini, karena $2\cdot10^2=25\cdot8$. Kurva itu bukan grafik satu fungsi, tetapi di dekat $(3,1)$ kita bisa menganggap $y$ sebagai fungsi dari $x$. Tulis $y'$ dan $y''$ untuk turunan pertama dan keduanya.

**Turunan implisit** berarti: turunkan kedua ruas terhadap $x$, dengan mengingat bahwa $y$ bergantung pada $x$, dan selesaikan untuk $y'$. Bagian (a) sampai (d) tentang kurva ini. Bagian (e) berdiri sendiri.`, r`All points $(x,y)$ that satisfy the following equation form a curve called the **lemniscate**. It has the shape of a figure eight lying on its side, centred at the origin.

$$2(x^2+y^2)^2=25(x^2-y^2)$$

The point $(3,1)$ is on this curve, because $2\cdot10^2=25\cdot8$. The curve is not the graph of one function, but near $(3,1)$ we can regard $y$ as a function of $x$. Write $y'$ and $y''$ for its first and second derivative.

**Implicit differentiation** means: differentiate both sides with respect to $x$, remembering that $y$ depends on $x$, and solve for $y'$. Parts (a) to (d) are about this curve. Part (e) stands on its own.`], {},
    [r`Setengah dari turunan $x^2+y^2$ adalah $s=x+yy'$. Simpan $s$ sebagai satu paket saat menurunkan untuk kedua kalinya.`, r`Half the derivative of $x^2+y^2$ is $s=x+yy'$. Keep $s$ as one package when differentiating the second time.`],
    part([r`Berapa kemiringan garis singgung di $(3,1)$?`, r`What is the slope of the tangent at $(3,1)$?`], '', -9 / 13, [r`Turunkan kedua ruas terhadap $x$ dengan aturan rantai:

$$8(x^2+y^2)(x+yy')=50(x-yy')$$

Masukkan $x=3$ dan $y=1$: $80(3+y')=50(3-y')$, jadi $130y'=-90$ dan $y'=-\frac9{13}=-0.692$.`, r`Differentiate both sides with respect to $x$ by the chain rule:

$$8(x^2+y^2)(x+yy')=50(x-yy')$$

Insert $x=3$ and $y=1$: $80(3+y')=50(3-y')$, so $130y'=-90$ and $y'=-\frac9{13}=-0.692$.`]),
    part([r`Di nilai $x$ berapa garis singgung itu memotong sumbu $x$?`, r`At which value of $x$ does that tangent cross the $x$ axis?`], '', 40 / 9, [r`Garis singgungnya $y=1-\frac9{13}(x-3)$. Untuk $y=0$ didapat $x-3=\frac{13}9$, jadi $x=\frac{40}9=4.444$.`, r`The tangent is $y=1-\frac9{13}(x-3)$. For $y=0$ we get $x-3=\frac{13}9$, so $x=\frac{40}9=4.444$.`]),
    part([r`Berapa turunan kedua $y''$ di $(3,1)$?`, r`What is the second derivative $y''$ at $(3,1)$?`], '', -15000 / 10985, [r`**Langkah 1: turunkan sekali lagi.** Tulis $s=x+yy'$. Turunan $x^2+y^2$ adalah $2s$, dan turunan $s$ adalah $1+y'^2+yy''$. Bagi persamaan di (a) dengan 2 dan turunkan:

$$8s^2+4(x^2+y^2)(1+y'^2+yy'')=25(1-y'^2-yy'')$$

**Langkah 2: masukkan nilainya.** $s=3-\frac9{13}=\frac{30}{13}$ dan $y'^2=\frac{81}{169}$. Kumpulkan $y''$ di kiri:

$$65y''=25\cdot\frac{88}{169}-40\cdot\frac{250}{169}-\frac{7200}{169}=-\frac{15000}{169}$$

Jadi $y''=-1.366$. Tandanya negatif, karena di sini kurvanya melengkung ke bawah.`, r`**Step 1: differentiate once more.** Write $s=x+yy'$. The derivative of $x^2+y^2$ is $2s$, and the derivative of $s$ is $1+y'^2+yy''$. Divide the equation of (a) by 2 and differentiate:

$$8s^2+4(x^2+y^2)(1+y'^2+yy'')=25(1-y'^2-yy'')$$

**Step 2: insert the values.** $s=3-\frac9{13}=\frac{30}{13}$ and $y'^2=\frac{81}{169}$. Collect $y''$ on the left:

$$65y''=25\cdot\frac{88}{169}-40\cdot\frac{250}{169}-\frac{7200}{169}=-\frac{15000}{169}$$

So $y''=-1.366$. The sign is negative, because here the curve bends downwards.`]),
    part([r`Berapa nilai $y$ di titik tertinggi kurva ini?`, r`What is the value of $y$ at the highest point of this curve?`], '', 1.25, [r`Di titik tertinggi $y'=0$. Persamaan di (a) menjadi $8(x^2+y^2)x=50x$. Untuk $x\ne0$ itu berarti $x^2+y^2=\frac{25}4$.

Masukkan ke persamaan kurvanya: $x^2-y^2=\frac2{25}\cdot\frac{625}{16}=\frac{25}8$. Selisih dari keduanya adalah $2y^2=\frac{25}8$, jadi $y=\frac54$.`, r`At the highest point $y'=0$. The equation of (a) becomes $8(x^2+y^2)x=50x$. For $x\ne0$ that means $x^2+y^2=\frac{25}4$.

Insert this into the equation of the curve: $x^2-y^2=\frac2{25}\cdot\frac{625}{16}=\frac{25}8$. The difference of the two is $2y^2=\frac{25}8$, so $y=\frac54$.`]),
    part([r`Soal terpisah: berapa turunan ke-8 dari $x^3e^{2x}$ di $x=0$?`, r`A separate problem: what is the 8th derivative of $x^3e^{2x}$ at $x=0$?`], '', 10752, [r`Rumus Leibniz untuk turunan ke-$n$ dari hasil kali $uv$ adalah $\sum_{k=0}^n\binom nk u^{(k)}v^{(n-k)}$, dengan $u^{(k)}$ turunan ke-$k$.

Ambil $u=x^3$. Di $x=0$ semua turunannya nol, kecuali yang ketiga, yang sama dengan $3!=6$. Turunan ke-5 dari $e^{2x}$ di 0 adalah $2^5=32$. Jadi hanya satu suku yang tersisa:

$$\binom83\cdot6\cdot32=56\cdot192=10\,752$$`, r`The Leibniz formula for the $n$-th derivative of a product $uv$ is $\sum_{k=0}^n\binom nk u^{(k)}v^{(n-k)}$, with $u^{(k)}$ the $k$-th derivative.

Take $u=x^3$. At $x=0$ all its derivatives vanish, except the third, which equals $3!=6$. The 5th derivative of $e^{2x}$ at 0 is $2^5=32$. So only one term is left:

$$\binom83\cdot6\cdot32=56\cdot192=10\,752$$`], 0)),

  exam('ka-x-diferensial', 'ka-eksponen', 30, ['Pasangan diferensial', 'The differential pair'],
    [r`Sebuah **pasangan diferensial** adalah dua transistor yang berbagi satu arus tetap $I$, yang disebut arus ekor. Tegangan $v$ di antara kedua masukannya menentukan bagaimana arus itu terbagi. Untuk transistor bipolar selisih kedua arusnya adalah

$$i_d=I\tanh\frac v{2V_T},\qquad\tanh u=\frac{e^u-e^{-u}}{e^u+e^{-u}}$$

Di sini $I=2$ mA, dan $V_T=25.9$ mV adalah tegangan termal. Fungsi $\tanh$, tangen hiperbolik, naik dari $-1$ ke $1$. Untuk $v$ yang besar seluruh arus mengalir di satu sisi, dan $i_d$ mendekati $I$.

Bagian (a) dan (b) tentang pasangan ini. Bagian (c), (d), dan (e) berdiri sendiri, dan melatih fungsi eksponensial, logaritma, dan fungsi invers.`, r`A **differential pair** is two transistors that share one constant current $I$, called the tail current. The voltage $v$ between their two inputs decides how that current is divided. For bipolar transistors the difference of the two currents is

$$i_d=I\tanh\frac v{2V_T},\qquad\tanh u=\frac{e^u-e^{-u}}{e^u+e^{-u}}$$

Here $I=2$ mA, and $V_T=25.9$ mV is the thermal voltage. The function $\tanh$, the hyperbolic tangent, rises from $-1$ to $1$. For large $v$ the whole current flows on one side, and $i_d$ approaches $I$.

Parts (a) and (b) are about this pair. Parts (c), (d) and (e) stand on their own, and practise exponentials, logarithms and inverse functions.`], {},
    [r`Turunan $\tanh u$ di $u=0$ adalah 1. Fungsi inversnya $\operatorname{artanh}w=\frac12\ln\frac{1+w}{1-w}$.`, r`The derivative of $\tanh u$ at $u=0$ is 1. Its inverse function is $\operatorname{artanh}w=\frac12\ln\frac{1+w}{1-w}$.`],
    part([r`Transkonduktansi adalah $\frac{di_d}{dv}$: berapa arus keluarannya berubah per volt masukan. Berapa nilainya di $v=0$?`, r`The transconductance is $\frac{di_d}{dv}$: how much the output current changes per volt of input. What is its value at $v=0$?`], 'S', 0.002 / (2 * VT), [r`Dengan aturan rantai, dan karena turunan $\tanh$ di 0 adalah 1:

$$\frac{di_d}{dv}\Big|_{v=0}=\frac I{2V_T}=\frac{2\text{ mA}}{51.8\text{ mV}}=38.6\text{ mS}$$`, r`By the chain rule, and because the derivative of $\tanh$ at 0 is 1:

$$\frac{di_d}{dv}\Big|_{v=0}=\frac I{2V_T}=\frac{2\text{ mA}}{51.8\text{ mV}}=38.6\text{ mS}$$`]),
    part([r`Berapa $v$ yang dibutuhkan supaya $i_d=0.9I$?`, r`Which $v$ is needed to make $i_d=0.9I$?`], 'V', 2 * VT * atanh(0.9), [r`Dari $\tanh\frac v{2V_T}=0.9$ didapat $v=2V_T\operatorname{artanh}0.9$:

$$v=2V_T\cdot\frac12\ln\frac{1.9}{0.1}=25.9\text{ mV}\cdot2.944=76.3\text{ mV}$$

Jadi kurang dari 100 mV sudah cukup untuk memindahkan hampir seluruh arusnya. Di atas itu pasangan ini bekerja sebagai saklar, dan bukan lagi sebagai penguat.`, r`From $\tanh\frac v{2V_T}=0.9$ we get $v=2V_T\operatorname{artanh}0.9$:

$$v=2V_T\cdot\frac12\ln\frac{1.9}{0.1}=25.9\text{ mV}\cdot2.944=76.3\text{ mV}$$

So less than 100 mV is enough to steer almost the whole current. Above that the pair works as a switch, and no longer as an amplifier.`]),
    part([r`Hitung $\lim_{n\to\infty}\left(\frac{n+3}{n-1}\right)^n$.`, r`Compute $\lim_{n\to\infty}\left(\frac{n+3}{n-1}\right)^n$.`], '', exp(4), [r`Bagi pembilang dan penyebutnya dengan $n$, dan pakai $\left(1+\frac an\right)^n\to e^a$:

$$\left(\frac{n+3}{n-1}\right)^n=\frac{\left(1+\frac3n\right)^n}{\left(1-\frac1n\right)^n}\to\frac{e^3}{e^{-1}}=e^4=54.6$$`, r`Divide numerator and denominator by $n$, and use $\left(1+\frac an\right)^n\to e^a$:

$$\left(\frac{n+3}{n-1}\right)^n=\frac{\left(1+\frac3n\right)^n}{\left(1-\frac1n\right)^n}\to\frac{e^3}{e^{-1}}=e^4=54.6$$`]),
    part([r`Berapa nilai terbesar dari $x^{1/x}$ untuk $x>0$?`, r`What is the largest value of $x^{1/x}$ for $x>0$?`], '', exp(1 / Math.E), [r`Tulis $x^{1/x}=e^{\frac{\ln x}x}$. Karena fungsi eksponensial selalu naik, cukup mencari yang terbesar dari $\frac{\ln x}x$. Turunannya $\frac{1-\ln x}{x^2}$, yang positif sebelum $x=e$ dan negatif sesudahnya.

Jadi yang terbesar ada di $x=e$, dengan nilai $e^{1/e}=1.445$.`, r`Write $x^{1/x}=e^{\frac{\ln x}x}$. As the exponential always rises, it is enough to find the largest value of $\frac{\ln x}x$. Its derivative is $\frac{1-\ln x}{x^2}$, which is positive before $x=e$ and negative after it.

So the largest value is at $x=e$, and equals $e^{1/e}=1.445$.`]),
    part([r`$g$ adalah fungsi invers dari $f(x)=x+e^x$, jadi $g(f(x))=x$. Berapa $g''(1)$?`, r`$g$ is the inverse function of $f(x)=x+e^x$, so $g(f(x))=x$. What is $g''(1)$?`], '', -1 / 8, [r`Dari $f(g(y))=y$ didapat $g'(y)=\frac1{f'(g(y))}$. Turunkan sekali lagi dengan aturan rantai:

$$g''=-\frac{f''(g)\,g'}{f'(g)^2}=-\frac{f''(g)}{f'(g)^3}$$

Karena $f(0)=1$, berlaku $g(1)=0$. Di sana $f'(0)=1+1=2$ dan $f''(0)=1$. Jadi $g''(1)=-\frac1{2^3}=-0.125$.`, r`From $f(g(y))=y$ we get $g'(y)=\frac1{f'(g(y))}$. Differentiate once more by the chain rule:

$$g''=-\frac{f''(g)\,g'}{f'(g)^2}=-\frac{f''(g)}{f'(g)^3}$$

Because $f(0)=1$, we have $g(1)=0$. There $f'(0)=1+1=2$ and $f''(0)=1$. So $g''(1)=-\frac1{2^3}=-0.125$.`])),

  exam('ka-x-bandul', 'ka-aproksimasi', 30, ['Jam bandul di hari panas', 'A pendulum clock on a hot day'],
    [r`Sebuah jam bandul menghitung ayunan. Waktu untuk satu ayunan bolak-balik, periodenya, adalah

$$T=2\pi\sqrt{\frac Lg}$$

dengan $L$ panjang bandul dan $g$ percepatan gravitasi. Pada hari yang panas batang bandulnya memuai, dan $L$ bertambah 0.02%. Jam itu menunjukkan waktu yang tepat pada panjang semula.

Kelima bagian melatih **aproksimasi**: mengganti sebuah fungsi dengan garis singgungnya atau dengan polinom Taylor, dan menghitung seberapa besar kesalahannya. Hanya bagian (a) yang tentang jamnya. Bagian lain berdiri sendiri.`, r`A pendulum clock counts swings. The time for one swing back and forth, its period, is

$$T=2\pi\sqrt{\frac Lg}$$

with $L$ the length of the pendulum and $g$ the acceleration of gravity. On a hot day the rod expands, and $L$ grows by 0.02%. The clock shows the right time at the original length.

The five parts practise **approximation**: replacing a function by its tangent line or by a Taylor polynomial, and computing how large the error is. Only part (a) is about the clock. The other parts stand on their own.`], {},
    [r`Pakai perubahan relatif. Kalau $y$ sebanding dengan $x^p$, maka untuk perubahan yang kecil $\frac{dy}y=p\,\frac{dx}x$.`, r`Use relative changes. If $y$ is proportional to $x^p$, then for small changes $\frac{dy}y=p\,\frac{dx}x$.`],
    part([r`Berapa detik jam itu terlambat dalam 24 jam?`, r`By how many seconds does the clock fall behind in 24 hours?`], 's', 8.64, [r`$T$ sebanding dengan $L^{1/2}$, jadi $\frac{dT}T=\frac12\cdot\frac{dL}L=\frac12\cdot0.02\%=10^{-4}$.

Setiap ayunan berlangsung $10^{-4}$ kali lebih lama, jadi jamnya kehilangan bagian yang sama dari satu hari: $86\,400\cdot10^{-4}=8.64$ s.`, r`$T$ is proportional to $L^{1/2}$, so $\frac{dT}T=\frac12\cdot\frac{dL}L=\frac12\cdot0.02\%=10^{-4}$.

Every swing takes longer by a fraction of $10^{-4}$, so the clock loses the same fraction of a day: $86\,400\cdot10^{-4}=8.64$ s.`]),
    part([r`Garis singgung dari $f(x)=\sqrt x$ di $a=100$ memberi $\sqrt{104}\approx10.2$. Galatnya paling banyak $\frac M2(x-a)^2$, dengan $M$ sebuah batas atas untuk $\lvert f''\rvert$ di antara $a$ dan $x$. Berapa batas ini untuk $M$ yang sekecil mungkin?`, r`The tangent line of $f(x)=\sqrt x$ at $a=100$ gives $\sqrt{104}\approx10.2$. The error is at most $\frac M2(x-a)^2$, with $M$ an upper bound for $\lvert f''\rvert$ between $a$ and $x$. What is this bound for the smallest possible $M$?`], '', 0.002, [r`$\lvert f''(x)\rvert=\frac14x^{-3/2}$ turun dengan $x$, jadi di $[100,104]$ yang terbesar ada di $x=100$: $M=\frac1{4000}$.

Batasnya $\frac12\cdot\frac1{4000}\cdot4^2=0.002$. Galat yang sebenarnya, $10.2-\sqrt{104}=0.00196$, memang sedikit lebih kecil.`, r`$\lvert f''(x)\rvert=\frac14x^{-3/2}$ falls with $x$, so on $[100,104]$ it is largest at $x=100$: $M=\frac1{4000}$.

The bound is $\frac12\cdot\frac1{4000}\cdot4^2=0.002$. The true error, $10.2-\sqrt{104}=0.00196$, is indeed slightly smaller.`]),
    part([r`Hitung $\lim_{x\to0}\frac{e^{2x}-1-2\ln(1+x)}{x^2}$ dengan polinom Taylor.`, r`Compute $\lim_{x\to0}\frac{e^{2x}-1-2\ln(1+x)}{x^2}$ with Taylor polynomials.`], '', 3, [r`Sampai orde dua $e^{2x}\approx1+2x+2x^2$ dan $\ln(1+x)\approx x-\frac{x^2}2$. Jadi pembilangnya

$$2x+2x^2-2x+x^2=3x^2$$

ditambah suku-suku dengan $x^3$ dan lebih tinggi, yang hilang di limitnya. Hasilnya 3.`, r`To second order $e^{2x}\approx1+2x+2x^2$ and $\ln(1+x)\approx x-\frac{x^2}2$. So the numerator is

$$2x+2x^2-2x+x^2=3x^2$$

plus terms with $x^3$ and higher, which vanish in the limit. The result is 3.`], 0),
    part([r`Resistor $R_1=100$ Ω terhubung paralel dengan $R_2=300$ Ω. Hambatan totalnya $R$ memenuhi $\frac1R=\frac1{R_1}+\frac1{R_2}$. $R_1$ naik 4%. Menurut aproksimasi linear, berapa persen $R$ naik?`, r`A resistor $R_1=100$ Ω is connected in parallel with $R_2=300$ Ω. The total resistance $R$ satisfies $\frac1R=\frac1{R_1}+\frac1{R_2}$. $R_1$ rises by 4%. By how many percent does $R$ rise, in the linear approximation?`], '%', 3, [r`Turunkan persamaannya, dengan $R_2$ tetap: $\frac{dR}{R^2}=\frac{dR_1}{R_1^2}$. Tulis sebagai perubahan relatif:

$$\frac{dR}R=\frac R{R_1}\cdot\frac{dR_1}{R_1}$$

Dengan $R=\frac{100\cdot300}{400}=75$ Ω itu $\frac{75}{100}\cdot4\%=3\%$. Hitungan yang tepat memberi 2.97%.`, r`Differentiate the equation, with $R_2$ constant: $\frac{dR}{R^2}=\frac{dR_1}{R_1^2}$. Write it as relative changes:

$$\frac{dR}R=\frac R{R_1}\cdot\frac{dR_1}{R_1}$$

With $R=\frac{100\cdot300}{400}=75$ Ω that is $\frac{75}{100}\cdot4\%=3\%$. The exact computation gives 2.97%.`]),
    part([r`Sampai sudut berapa, dalam radian, galat dari $\cos\theta\approx1-\frac{\theta^2}2$ paling banyak 0.001? Taksir galatnya dengan suku Taylor yang berikutnya.`, r`Up to what angle, in radians, is the error of $\cos\theta\approx1-\frac{\theta^2}2$ at most 0.001? Estimate the error by the next Taylor term.`], 'rad', 0.024 ** 0.25, [r`Suku yang berikutnya di deret Taylor dari kosinus adalah $\frac{\theta^4}{4!}=\frac{\theta^4}{24}$. Syarat $\frac{\theta^4}{24}=0.001$ memberi $\theta=0.024^{1/4}=0.394$ rad, kira-kira $23°$.

Deretnya berganti tanda, jadi galat yang sebenarnya sedikit lebih kecil daripada suku ini.`, r`The next term in the Taylor series of the cosine is $\frac{\theta^4}{4!}=\frac{\theta^4}{24}$. The condition $\frac{\theta^4}{24}=0.001$ gives $\theta=0.024^{1/4}=0.394$ rad, about $23°$.

The series alternates in sign, so the true error is slightly smaller than this term.`])),
];

const USES = [
  exam('ka-x-ekstrem', 'ka-ekstrem', 35, ['Beban terbaik dan tangga yang licin', 'The best load and a slipping ladder'],
    [r`Bagian (a) dan (b): sebuah sumber tegangan 12 V punya resistansi dalam 3 Ω, dan sudah terhubung ke sebuah beban 6 Ω. Kita menambahkan sebuah resistor $R$ paralel dengan beban 6 Ω itu, dan ingin supaya $R$ menerima daya sebesar mungkin.

Bagian (c): sebuah kerucut tegak ada di dalam sebuah bola dengan jari-jari $R$. Puncak kerucut dan lingkaran alasnya ada di permukaan bola. Volume kerucut adalah $\frac13\pi r^2h$, dengan $r$ jari-jari alas dan $h$ tingginya.

Bagian (d) dan (e): sebuah tangga dengan panjang 5 m bersandar di tembok yang tegak, di lantai yang datar. Kakinya ditarik menjauh dari tembok dengan laju tetap 0.4 m/s, dan ujung atasnya tetap menyentuh tembok. $x$ adalah jarak kakinya dari tembok, $y$ tinggi ujung atasnya, dan $\theta$ sudutnya dengan lantai. Sebuah titik di atas huruf berarti turunan terhadap waktu.`, r`Parts (a) and (b): a 12 V voltage source has an internal resistance of 3 Ω, and is already connected to a 6 Ω load. We add a resistor $R$ in parallel with that 6 Ω load, and want $R$ to receive as much power as possible.

Part (c): an upright cone is inside a sphere of radius $R$. The tip of the cone and the circle of its base are on the surface of the sphere. The volume of a cone is $\frac13\pi r^2h$, with $r$ the radius of the base and $h$ the height.

Parts (d) and (e): a ladder 5 m long leans against a vertical wall, on level ground. Its foot is pulled away from the wall at a constant speed of 0.4 m/s, and its top keeps touching the wall. $x$ is the distance of the foot from the wall, $y$ the height of the top, and $\theta$ the angle with the ground. A dot above a letter means a derivative with respect to time.`], {},
    [r`Untuk (a), ganti dulu semuanya selain $R$ dengan satu sumber dan satu resistor (teorema Thévenin).`, r`For (a), first replace everything except $R$ by one source and one resistor (Thévenin's theorem).`],
    part([r`Berapa $R$ yang menerima daya terbesar?`, r`Which $R$ receives the most power?`], 'Ω', 2, [r`**Sederhanakan.** Tanpa $R$ tegangan di beban adalah $V=12\cdot\frac6{3+6}=8$ V. Resistansi yang dilihat dari sana, dengan sumbernya dimatikan, adalah 3 Ω paralel dengan 6 Ω: $R_0=2$ Ω.

**Cari maksimumnya.** Daya di $R$ adalah $P=\frac{V^2R}{(R+R_0)^2}$. Turunannya sebanding dengan $(R+R_0)-2R=R_0-R$. Itu positif untuk $R<R_0$ dan negatif untuk $R>R_0$, jadi yang terbaik $R=R_0=2$ Ω.`, r`**Simplify.** Without $R$ the voltage at the load is $V=12\cdot\frac6{3+6}=8$ V. The resistance seen from there, with the source switched off, is 3 Ω in parallel with 6 Ω: $R_0=2$ Ω.

**Find the maximum.** The power in $R$ is $P=\frac{V^2R}{(R+R_0)^2}$. Its derivative is proportional to $(R+R_0)-2R=R_0-R$. That is positive for $R<R_0$ and negative for $R>R_0$, so the best value is $R=R_0=2$ Ω.`]),
    part([r`Berapa daya terbesar itu?`, r`How large is that greatest power?`], 'W', 8, [r`Dengan $R=R_0$ dayanya $\frac{V^2R_0}{(2R_0)^2}=\frac{V^2}{4R_0}=\frac{8^2}{4\cdot2}=8$ W.`, r`With $R=R_0$ the power is $\frac{V^2R_0}{(2R_0)^2}=\frac{V^2}{4R_0}=\frac{8^2}{4\cdot2}=8$ W.`]),
    part([r`Untuk kerucut terbesar di dalam bola: berapa bagian dari volume bola yang ia isi?`, r`For the largest cone inside the sphere: what fraction of the volume of the sphere does it fill?`], '', 8 / 27, [r`**Hubungkan $r$ dan $h$.** Alasnya ada di jarak $h-R$ dari pusat bola, jadi $r^2=R^2-(h-R)^2=h(2R-h)$.

**Cari maksimumnya.** $V=\frac\pi3(2Rh^2-h^3)$, dengan turunan $\frac\pi3h(4R-3h)$. Ia nol di $h=\frac43R$, dan di sana berubah dari positif ke negatif.

**Hitung.** $V=\frac\pi3\cdot\frac{32}{27}R^3=\frac{32\pi R^3}{81}$. Bagi dengan $\frac43\pi R^3$: hasilnya $\frac8{27}=0.296$, untuk bola dengan ukuran apa pun.`, r`**Relate $r$ and $h$.** The base is at the distance $h-R$ from the centre of the sphere, so $r^2=R^2-(h-R)^2=h(2R-h)$.

**Find the maximum.** $V=\frac\pi3(2Rh^2-h^3)$, with the derivative $\frac\pi3h(4R-3h)$. It is zero at $h=\frac43R$, and changes from positive to negative there.

**Compute.** $V=\frac\pi3\cdot\frac{32}{27}R^3=\frac{32\pi R^3}{81}$. Divide by $\frac43\pi R^3$: the result is $\frac8{27}=0.296$, for a sphere of any size.`]),
    part([r`Saat kaki tangga ada 3 m dari tembok, seberapa cepat sudut $\theta$ berubah? Berikan besarnya dalam rad/s.`, r`When the foot of the ladder is 3 m from the wall, how fast does the angle $\theta$ change? Give the size in rad/s.`], 'rad/s', 0.1, [r`$x=5\cos\theta$, jadi $\dot x=-5\sin\theta\cdot\dot\theta$. Untuk $x=3$ tinggi ujung atasnya $y=5\sin\theta=4$ m. Jadi $\lvert\dot\theta\rvert=\frac{0.4}4=0.1$ rad/s, dan sudutnya mengecil.`, r`$x=5\cos\theta$, so $\dot x=-5\sin\theta\cdot\dot\theta$. For $x=3$ the height of the top is $y=5\sin\theta=4$ m. So $\lvert\dot\theta\rvert=\frac{0.4}4=0.1$ rad/s, and the angle is decreasing.`]),
    part([r`Pada saat yang sama, berapa percepatan $\ddot y$ dari ujung atasnya dalam m/s²? Arah ke atas positif.`, r`At the same moment, what is the acceleration $\ddot y$ of the top in m/s²? Upwards is positive.`], '', -0.0625, [r`Dari $x^2+y^2=25$ didapat $x\dot x+y\dot y=0$. Turunkan sekali lagi, dengan $\ddot x=0$: $\dot x^2+\dot y^2+y\ddot y=0$. Masukkan $\dot y=-\frac{x\dot x}y$:

$$\ddot y=-\frac{\dot x^2}y\left(1+\frac{x^2}{y^2}\right)=-\frac{25\,\dot x^2}{y^3}=-\frac{25\cdot0.16}{64}=-0.0625$$

Untuk $y\to0$ rumus ini menuju tak hingga. Tangga yang nyata sudah lepas dari tembok sebelum itu.`, r`From $x^2+y^2=25$ we get $x\dot x+y\dot y=0$. Differentiate once more, with $\ddot x=0$: $\dot x^2+\dot y^2+y\ddot y=0$. Insert $\dot y=-\frac{x\dot x}y$:

$$\ddot y=-\frac{\dot x^2}y\left(1+\frac{x^2}{y^2}\right)=-\frac{25\,\dot x^2}{y^3}=-\frac{25\cdot0.16}{64}=-0.0625$$

For $y\to0$ this formula tends to infinity. A real ladder leaves the wall before that.`])),

  exam('ka-x-newton', 'ka-newton', 30, ['Newton dengan tangan', 'Newton by hand'],
    [r`**Metode Newton** mencari akar sebuah fungsi $f$, yaitu $x$ dengan $f(x)=0$. Dari sebuah tebakan $x_k$ kita mengikuti garis singgungnya sampai ke sumbu $x$, dan mengambil titik itu sebagai tebakan berikutnya:

$$x_{k+1}=x_k-\frac{f(x_k)}{f'(x_k)}$$

$x_0$ adalah tebakan awal, dan galat $e_k$ adalah $x_k$ dikurangi akar yang sebenarnya. Di dekat sebuah akar di mana $f'\ne0$, galatnya memenuhi $e_{k+1}\approx\frac{f''}{2f'}e_k^2$. Itu disebut konvergensi kuadratik.

Bagian (a) dan (b) mencari $\sqrt[3]{20}=2.7144176$ sebagai akar dari $f(x)=x^3-20$, mulai di $x_0=3$. Bagian lain berdiri sendiri.`, r`**Newton's method** finds a root of a function $f$, an $x$ with $f(x)=0$. From a guess $x_k$ we follow the tangent line to the $x$ axis, and take that point as the next guess:

$$x_{k+1}=x_k-\frac{f(x_k)}{f'(x_k)}$$

$x_0$ is the first guess, and the error $e_k$ is $x_k$ minus the true root. Near a root where $f'\ne0$, the error obeys $e_{k+1}\approx\frac{f''}{2f'}e_k^2$. That is called quadratic convergence.

Parts (a) and (b) look for $\sqrt[3]{20}=2.7144176$ as the root of $f(x)=x^3-20$, starting at $x_0=3$. The other parts stand on their own.`], {},
    [r`Untuk $f(x)=x^3-a$ rumusnya menjadi $x_{k+1}=\frac13\left(2x_k+\frac a{x_k^2}\right)$.`, r`For $f(x)=x^3-a$ the formula becomes $x_{k+1}=\frac13\left(2x_k+\frac a{x_k^2}\right)$.`],
    part([r`Berapa $x_1$?`, r`What is $x_1$?`], '', 74 / 27, [r`$f(3)=27-20=7$ dan $f'(3)=3\cdot9=27$. Jadi $x_1=3-\frac7{27}=\frac{74}{27}=2.7407$.`, r`$f(3)=27-20=7$ and $f'(3)=3\cdot9=27$. So $x_1=3-\frac7{27}=\frac{74}{27}=2.7407$.`]),
    part([r`Berapa galat dari $x_2$?`, r`What is the error of $x_2$?`], '', second - cbrt(20), [r`Satu langkah lagi memberi $x_2=\frac13\left(2\cdot2.74074+\frac{20}{2.74074^2}\right)=2.714670$. Galatnya $2.714670-2.714418=2.52\cdot10^{-4}$.

Rumus kuadratiknya meramalkan ini. Di sini $\frac{f''}{2f'}=\frac{6x}{6x^2}=\frac1x$, dan $e_1=0.0263$. Jadi $e_2\approx\frac{0.0263^2}{2.714}=2.55\cdot10^{-4}$.`, r`One more step gives $x_2=\frac13\left(2\cdot2.74074+\frac{20}{2.74074^2}\right)=2.714670$. Its error is $2.714670-2.714418=2.52\cdot10^{-4}$.

The quadratic formula predicts this. Here $\frac{f''}{2f'}=\frac{6x}{6x^2}=\frac1x$, and $e_1=0.0263$. So $e_2\approx\frac{0.0263^2}{2.714}=2.55\cdot10^{-4}$.`]),
    part([r`Metode Newton dipakai untuk $f(x)=x^3-5x$, mulai di $x_0=1$. Berapa $x_{101}$?`, r`Newton's method is used for $f(x)=x^3-5x$, starting at $x_0=1$. What is $x_{101}$?`], '', -1, [r`$f(1)=-4$ dan $f'(1)=3-5=-2$, jadi $x_1=1-\frac{-4}{-2}=-1$. Karena $f$ ganjil, langkah dari $-1$ adalah cerminnya, jadi $x_2=1$.

Tebakannya bolak-balik selamanya, dan tidak pernah sampai ke sebuah akar. Untuk nomor yang ganjil nilainya $-1$.`, r`$f(1)=-4$ and $f'(1)=3-5=-2$, so $x_1=1-\frac{-4}{-2}=-1$. As $f$ is odd, the step from $-1$ is the mirror image, so $x_2=1$.

The guesses alternate forever, and never reach a root. For odd numbers the value is $-1$.`], 0),
    part([r`Kita mencari $\frac1{\sqrt a}$ untuk $a=16$ sebagai akar dari $f(x)=\frac1{x^2}-a$. Metode Newton menjadi $x_{k+1}=\frac{x_k}2(3-ax_k^2)$, tanpa pembagian oleh sebuah peubah. Berapa $x_1$ untuk $x_0=0.3$?`, r`We look for $\frac1{\sqrt a}$ with $a=16$ as the root of $f(x)=\frac1{x^2}-a$. Newton's method becomes $x_{k+1}=\frac{x_k}2(3-ax_k^2)$, without dividing by a variable. What is $x_1$ for $x_0=0.3$?`], '', 0.234, [r`$x_1=0.15\cdot(3-16\cdot0.09)=0.15\cdot1.56=0.234$. Jawaban yang tepat 0.25.

Rumus ini didapat dari $f'(x)=-\frac2{x^3}$. Prosesor grafis memakainya untuk membagi sebuah vektor dengan panjangnya, karena perkalian lebih murah daripada pembagian.`, r`$x_1=0.15\cdot(3-16\cdot0.09)=0.15\cdot1.56=0.234$. The exact answer is 0.25.

This formula follows from $f'(x)=-\frac2{x^3}$. Graphics processors use it to divide a vector by its length, because multiplying is cheaper than dividing.`]),
    part([r`Kita menyelesaikan $e^x=1000$ dengan $f(x)=e^x-1000$, mulai di $x_0=20$. Berapa langkah sampai galatnya di bawah $10^{-6}$? Pakai kalkulator atau program pendek.`, r`We solve $e^x=1000$ with $f(x)=e^x-1000$, starting at $x_0=20$. How many steps until the error is below $10^{-6}$? Use a calculator or a short program.`], '', 17, [r`Langkahnya $x_{k+1}=x_k-1+1000e^{-x_k}$. Selama $e^x$ jauh lebih besar dari 1000, suku terakhirnya hampir nol, dan setiap langkah hanya mundur 1.

Dari 20 ke akarnya, $\ln1000=6.908$, sekitar dua belas langkah habis hanya untuk mendekat. Sesudah itu galatnya dikuadratkan di setiap langkah. Seluruhnya 17 langkah.

Jadi konvergensi kuadratik hanya menolong kalau tebakan awalnya sudah cukup dekat.`, r`The step is $x_{k+1}=x_k-1+1000e^{-x_k}$. As long as $e^x$ is much larger than 1000, the last term is almost zero, and every step only goes back by 1.

From 20 to the root, $\ln1000=6.908$, about a dozen steps are spent just getting close. After that the error is squared at every step. In all it takes 17 steps.

So quadratic convergence helps only if the first guess is already close enough.`], 0)),

  exam('ka-x-rata', 'ka-nilai-rata', 30, ['Akar, rem, dan ketaksamaan', 'Roots, brakes and an inequality'],
    [r`**Teorema nilai rata-rata** berkata: kalau $f$ kontinu di $[a,b]$ dan punya turunan di antaranya, ada sebuah $c$ di antara $a$ dan $b$ dengan

$$f'(c)=\frac{f(b)-f(a)}{b-a}$$

Akibatnya, di antara dua akar sebuah fungsi selalu ada akar dari turunannya. Dan sebuah fungsi naik di mana turunannya positif, dan turun di mana turunannya negatif.

Di bagian (b) dan (c) kita memakai polinom berikut, dengan $c$ di sini sebuah konstanta yang boleh dipilih:

$$p(x)=3x^4-8x^3-6x^2+24x+c$$

Bagian (a), (d), dan (e) berdiri sendiri.`, r`The **mean value theorem** says: if $f$ is continuous on $[a,b]$ and has a derivative in between, there is a $c$ between $a$ and $b$ with

$$f'(c)=\frac{f(b)-f(a)}{b-a}$$

As a consequence, between two roots of a function there is always a root of its derivative. And a function rises where its derivative is positive, and falls where it is negative.

In parts (b) and (c) we use the following polynomial, where $c$ is now a constant that may be chosen:

$$p(x)=3x^4-8x^3-6x^2+24x+c$$

Parts (a), (d) and (e) stand on their own.`], {},
    [r`Cari titik di mana $p'=0$, dan hitung $p$ di sana. Tanda dari nilai-nilai itu menentukan banyaknya akar.`, r`Find the points where $p'=0$, and compute $p$ there. The signs of those values determine the number of roots.`],
    part([r`Berapa $c$ dari teorema nilai rata-rata untuk $f(x)=x^3$ di selang $[0,3]$?`, r`What is the $c$ of the mean value theorem for $f(x)=x^3$ on the interval $[0,3]$?`], '', sqrt(3), [r`Kemiringan rata-ratanya $\frac{27-0}3=9$. Jadi $3c^2=9$, dan di dalam selangnya $c=\sqrt3=1.732$.`, r`The average slope is $\frac{27-0}3=9$. So $3c^2=9$, and inside the interval $c=\sqrt3=1.732$.`]),
    part([r`Berapa akar real yang dimiliki $p$ untuk $c=-10$?`, r`How many real roots does $p$ have for $c=-10$?`], '', 4, [r`**Titik kritisnya.** $p'(x)=12x^3-24x^2-12x+24=12(x-1)(x+1)(x-2)$, jadi $p'=0$ di $-1$, $1$, dan $2$.

**Nilai di sana.** $p(-1)=c-19=-29$, $p(1)=c+13=3$, dan $p(2)=c+8=-2$. Untuk $x\to\pm\infty$ nilainya menuju $+\infty$.

**Hitung akarnya.** Tandanya berturut-turut $+,-,+,-,+$, jadi ada 4 pergantian. Di setiap bagian $p$ hanya naik atau hanya turun, jadi tidak ada akar yang lain.`, r`**The critical points.** $p'(x)=12x^3-24x^2-12x+24=12(x-1)(x+1)(x-2)$, so $p'=0$ at $-1$, $1$ and $2$.

**The values there.** $p(-1)=c-19=-29$, $p(1)=c+13=3$, and $p(2)=c+8=-2$. For $x\to\pm\infty$ the value tends to $+\infty$.

**Count the roots.** The signs are $+,-,+,-,+$ in turn, so there are 4 changes. On each piece $p$ only rises or only falls, so there are no other roots.`], 0),
    part([r`Nilai $c$ di mana $p$ punya 4 akar real yang berbeda membentuk sebuah selang. Berapa panjang selang itu?`, r`The values of $c$ for which $p$ has 4 different real roots form an interval. How long is that interval?`], '', 5, [r`Tandanya harus berganti empat kali seperti di (b). Itu membutuhkan $c-19<0$, $c+13>0$, dan $c+8<0$ sekaligus.

Jadi $-13<c<-8$, sebuah selang dengan panjang 5.`, r`The signs must change four times as in (b). That requires $c-19<0$, $c+13>0$ and $c+8<0$ at the same time.

So $-13<c<-8$, an interval of length 5.`], 0),
    part([r`Sebuah kereta menempuh 1.2 km dari diam sampai diam lagi, tepat dalam 60 s. Percepatannya tidak pernah lebih dari $A$, dan perlambatannya tidak pernah lebih dari $2A$. Berapa $A$ terkecil yang mungkin, dalam m/s²?`, r`A train covers 1.2 km from rest to rest, in exactly 60 s. Its acceleration never exceeds $A$, and its braking never exceeds $2A$. What is the smallest possible $A$, in m/s²?`], '', 1, [r`**Batas untuk kecepatannya.** Karena teorema nilai rata-rata, kecepatan pada saat $t$ paling besar $At$, dan juga paling besar $2A(60-t)$, supaya kereta masih bisa berhenti.

**Kasus terbaik.** Kedua batas bertemu di $t=40$ s, dengan kecepatan $40A$. Jaraknya paling banyak luas segitiga itu: $\frac12\cdot60\cdot40A=1200A$.

**Hasilnya.** Dari $1200A\ge1200$ m didapat $A\ge1$ m/s². Nilai itu tercapai kalau kereta memakai kedua batasnya sepenuhnya.`, r`**A limit on the speed.** By the mean value theorem, the speed at time $t$ is at most $At$, and also at most $2A(60-t)$, so that the train can still stop.

**The best case.** The two limits meet at $t=40$ s, at a speed of $40A$. The distance is at most the area of that triangle: $\frac12\cdot60\cdot40A=1200A$.

**The result.** From $1200A\ge1200$ m we get $A\ge1$ m/s². That value is reached if the train uses both limits fully.`]),
    part([r`Berapa bilangan $C$ terkecil sehingga $\ln x\le C\sqrt x$ untuk semua $x>0$?`, r`What is the smallest number $C$ such that $\ln x\le C\sqrt x$ for all $x>0$?`], '', 2 / Math.E, [r`$C$ harus sebesar nilai terbesar dari $g(x)=\frac{\ln x}{\sqrt x}$. Turunannya

$$g'(x)=\frac{2-\ln x}{2x^{3/2}}$$

Itu positif sebelum $x=e^2$ dan negatif sesudahnya. Jadi yang terbesar $g(e^2)=\frac2e=0.736$.

Akibatnya logaritma selalu kalah dari akar, walaupun akar itu sendiri naik dengan lambat.`, r`$C$ must equal the largest value of $g(x)=\frac{\ln x}{\sqrt x}$. Its derivative is

$$g'(x)=\frac{2-\ln x}{2x^{3/2}}$$

That is positive before $x=e^2$ and negative after it. So the largest value is $g(e^2)=\frac2e=0.736$.

As a consequence the logarithm always loses to the square root, although the root itself grows slowly.`])),

  exam('ka-x-terpisah', 'ka-terpisah', 35, ['Kopi, konverter, dan perahu', 'Coffee, a converter and a boat'],
    [r`Sebuah persamaan diferensial disebut **terpisah** kalau kita bisa menulis semua yang memuat $y$ di satu sisi dan semua yang memuat $x$ di sisi lain. Sesudah itu kedua sisi diintegralkan. Kelima bagian soal ini semuanya seperti itu.

**Kopi.** Menurut hukum pendinginan Newton, laju perubahan suhu $T$ sebanding dengan selisihnya dari suhu ruang $T_r$: $\frac{dT}{dt}=-k(T-T_r)$, dengan $k$ sebuah konstanta.

**Konverter.** Sebuah konverter daya mengambil daya yang tetap, $P$, berapa pun tegangannya. Ia diberi makan oleh kapasitor $C$ dengan tegangan $v$. Arus yang keluar dari kapasitor adalah $-C\frac{dv}{dt}$, dan dayanya $v$ kali arus itu.

**Perahu.** Sesudah mesinnya mati, sebuah perahu dihambat oleh air dengan gaya yang sebanding dengan kuadrat lajunya: $\frac{dv}{dt}=-bv^2$, dengan $b=0.01$ per meter.`, r`A differential equation is called **separable** if we can write everything containing $y$ on one side and everything containing $x$ on the other. After that both sides are integrated. All five parts of this problem are like that.

**Coffee.** By Newton's law of cooling, the rate of change of the temperature $T$ is proportional to its difference from the room temperature $T_r$: $\frac{dT}{dt}=-k(T-T_r)$, with $k$ a constant.

**The converter.** A power converter draws a constant power $P$, whatever the voltage. It is fed by a capacitor $C$ with the voltage $v$. The current out of the capacitor is $-C\frac{dv}{dt}$, and the power is $v$ times that current.

**The boat.** After its engine is switched off, a boat is slowed by the water with a force proportional to the square of its speed: $\frac{dv}{dt}=-bv^2$, with $b=0.01$ per metre.`], {},
    [r`Untuk jarak yang ditempuh perahu, pakai aturan rantai $\frac{dv}{dt}=v\frac{dv}{ds}$, dengan $s$ jaraknya. Dengan itu waktunya hilang dari persamaan.`, r`For the distance covered by the boat, use the chain rule $\frac{dv}{dt}=v\frac{dv}{ds}$, with $s$ the distance. That removes time from the equation.`],
    part([r`Secangkir kopi mendingin dari 90 °C menjadi 70 °C dalam 5 menit, di sebuah ruang dengan suhu 25 °C. Berapa menit **sejak awal** sampai suhunya 50 °C?`, r`A cup of coffee cools from 90 °C to 70 °C in 5 minutes, in a room at 25 °C. How many minutes **from the start** until it is at 50 °C?`], '', 5 * log(65 / 25) / log(65 / 45), [r`**Selesaikan persamaannya.** $\frac{dT}{T-25}=-k\,dt$ memberi $T-25=65\,e^{-kt}$, karena selisih awalnya $90-25=65$.

**Cari $k$.** Sesudah 5 menit selisihnya 45, jadi $k=\frac15\ln\frac{65}{45}=0.0735$ per menit.

**Cari waktunya.** Di 50 °C selisihnya 25, jadi $t=\frac1k\ln\frac{65}{25}=13.0$ menit.`, r`**Solve the equation.** $\frac{dT}{T-25}=-k\,dt$ gives $T-25=65\,e^{-kt}$, because the difference at the start is $90-25=65$.

**Find $k$.** After 5 minutes the difference is 45, so $k=\frac15\ln\frac{65}{45}=0.0735$ per minute.

**Find the time.** At 50 °C the difference is 25, so $t=\frac1k\ln\frac{65}{25}=13.0$ minutes.`]),
    part([r`Kapasitornya $C=1000$ µF dan dayanya $P=5$ W. Berapa lama sampai tegangannya turun dari 12 V ke 8 V?`, r`The capacitor is $C=1000$ µF and the power is $P=5$ W. How long does it take the voltage to fall from 12 V to 8 V?`], 's', 0.008, [r`Persamaannya $-Cv\frac{dv}{dt}=P$, jadi $Cv\,dv=-P\,dt$. Integralkan dari 12 V ke 8 V:

$$\frac C2\left(12^2-8^2\right)=Pt\quad\Rightarrow\quad t=\frac{0.0005\cdot80}5=8\text{ ms}$$

Ruas kiri adalah energi yang keluar dari kapasitor. Berapa lama sebuah catu daya bertahan sesudah listrik padam dihitung dengan cara ini.`, r`The equation is $-Cv\frac{dv}{dt}=P$, so $Cv\,dv=-P\,dt$. Integrate from 12 V to 8 V:

$$\frac C2\left(12^2-8^2\right)=Pt\quad\Rightarrow\quad t=\frac{0.0005\cdot80}5=8\text{ ms}$$

The left side is the energy that leaves the capacitor. How long a power supply lasts after the mains fails is computed in this way.`]),
    part([r`Laju awal perahu $v_0=20$ m/s. Sesudah berapa lama lajunya tinggal setengah?`, r`The initial speed of the boat is $v_0=20$ m/s. After what time has it dropped to half?`], 's', 5, [r`Dari $-\frac{dv}{v^2}=b\,dt$ didapat $\frac1v-\frac1{v_0}=bt$. Untuk $v=10$ m/s ruas kirinya $\frac1{10}-\frac1{20}=\frac1{20}$, jadi $t=\frac{0.05}{0.01}=5$ s.`, r`From $-\frac{dv}{v^2}=b\,dt$ we get $\frac1v-\frac1{v_0}=bt$. For $v=10$ m/s the left side is $\frac1{10}-\frac1{20}=\frac1{20}$, so $t=\frac{0.05}{0.01}=5$ s.`]),
    part([r`Berapa meter yang ditempuh perahu itu selama waktu tersebut?`, r`How many metres does the boat cover during that time?`], '', 100 * log(2), [r`Dengan $\frac{dv}{dt}=v\frac{dv}{ds}$ persamaannya menjadi $\frac{dv}{ds}=-bv$. Jadi $v=v_0e^{-bs}$, dan

$$s=\frac1b\ln\frac{v_0}v=100\ln2=69.3\text{ m}$$

Setiap kali lajunya menjadi setengah, perahu itu menempuh 69.3 m lagi. Jadi menurut model ini ia tidak pernah berhenti, dan jaraknya tidak terbatas.`, r`With $\frac{dv}{dt}=v\frac{dv}{ds}$ the equation becomes $\frac{dv}{ds}=-bv$. So $v=v_0e^{-bs}$, and

$$s=\frac1b\ln\frac{v_0}v=100\ln2=69.3\text{ m}$$

Every time the speed halves, the boat covers another 69.3 m. So by this model it never stops, and its distance is unbounded.`]),
    part([r`Sebuah fungsi $y(x)$ memenuhi $y'=1+y^2$ dan $y(0)=1$. Di $x$ berapa, untuk $x>0$, nilainya menuju tak hingga?`, r`A function $y(x)$ satisfies $y'=1+y^2$ and $y(0)=1$. At which $x$, for $x>0$, does its value tend to infinity?`], '', PI / 4, [r`$\frac{dy}{1+y^2}=dx$ memberi $\arctan y=x+K$. Dari $y(0)=1$ didapat $K=\frac\pi4$. Jadi

$$y=\tan\left(x+\frac\pi4\right)$$

Tangen menuju tak hingga di $\frac\pi2$, jadi di $x=\frac\pi4=0.785$. Persamaannya terlihat tidak berbahaya, tetapi solusinya hanya ada sampai titik itu.`, r`$\frac{dy}{1+y^2}=dx$ gives $\arctan y=x+K$. From $y(0)=1$ we get $K=\frac\pi4$. So

$$y=\tan\left(x+\frac\pi4\right)$$

The tangent tends to infinity at $\frac\pi2$, so at $x=\frac\pi4=0.785$. The equation looks harmless, but its solution exists only up to that point.`])),
];


const INTEGRALS = [
  exam('ka-x-integral', 'ka-integral', 35, ['Membaca integral', 'Reading integrals'],
    [r`Integral $\int_a^bf(x)\,dx$ adalah limit dari jumlah Riemann: bagi $[a,b]$ menjadi $n$ potong yang sama lebar, kalikan tinggi fungsi di setiap potong dengan lebarnya, jumlahkan, dan biarkan $n\to\infty$.

**Teorema dasar kalkulus** menghubungkannya dengan turunan. Kalau $G'=f$, maka $\int_a^bf(x)\,dx=G(b)-G(a)$. Dan kalau batas atasnya sebuah fungsi $u(x)$, maka turunan dari $\int_a^{u(x)}f(t)\,dt$ adalah $f(u(x))\,u'(x)$.

Kelima bagian berdiri sendiri. Masing-masing memakai satu gagasan: jumlah Riemann, substitusi, teorema dasar, simetri, atau sebuah konstanta yang belum diketahui.`, r`The integral $\int_a^bf(x)\,dx$ is the limit of Riemann sums: divide $[a,b]$ into $n$ slices of equal width, multiply the height of the function in every slice by the width, add up, and let $n\to\infty$.

The **fundamental theorem of calculus** links it to the derivative. If $G'=f$, then $\int_a^bf(x)\,dx=G(b)-G(a)$. And if the upper limit is a function $u(x)$, then the derivative of $\int_a^{u(x)}f(t)\,dt$ is $f(u(x))\,u'(x)$.

The five parts stand on their own. Each uses one idea: a Riemann sum, a substitution, the fundamental theorem, a symmetry, or a constant that is not known yet.`], {},
    [r`Di bagian (e), $\int_0^1f(t)\,dt$ hanyalah sebuah bilangan. Beri bilangan itu nama, dan cari persamaannya.`, r`In part (e), $\int_0^1f(t)\,dt$ is just a number. Give that number a name, and find an equation for it.`],
    part([r`Hitung $\lim_{n\to\infty}\sum_{k=1}^n\frac n{n^2+k^2}$ dengan mengenali sebuah jumlah Riemann.`, r`Compute $\lim_{n\to\infty}\sum_{k=1}^n\frac n{n^2+k^2}$ by recognising a Riemann sum.`], '', PI / 4, [r`Bagi pembilang dan penyebutnya dengan $n^2$, supaya faktor lebar $\frac1n$ muncul:

$$\sum_{k=1}^n\frac n{n^2+k^2}=\frac1n\sum_{k=1}^n\frac1{1+\left(\frac kn\right)^2}\to\int_0^1\frac{dx}{1+x^2}$$

Ini jumlah Riemann dari $\frac1{1+x^2}$ di $[0,1]$. Hasilnya $\arctan1=\frac\pi4=0.785$.`, r`Divide numerator and denominator by $n^2$, so that the width factor $\frac1n$ appears:

$$\sum_{k=1}^n\frac n{n^2+k^2}=\frac1n\sum_{k=1}^n\frac1{1+\left(\frac kn\right)^2}\to\int_0^1\frac{dx}{1+x^2}$$

This is the Riemann sum of $\frac1{1+x^2}$ on $[0,1]$. The result is $\arctan1=\frac\pi4=0.785$.`]),
    part([r`Hitung $\int_0^4\frac{dx}{1+\sqrt x}$.`, r`Compute $\int_0^4\frac{dx}{1+\sqrt x}$.`], '', 4 - 2 * log(3), [r`Ganti $x=u^2$ supaya akarnya hilang. Maka $dx=2u\,du$, dan batasnya menjadi 0 dan 2:

$$\int_0^2\frac{2u}{1+u}\,du=\int_0^2\left(2-\frac2{1+u}\right)du=\Big[2u-2\ln(1+u)\Big]_0^2=4-2\ln3=1.803$$`, r`Substitute $x=u^2$ to remove the root. Then $dx=2u\,du$, and the limits become 0 and 2:

$$\int_0^2\frac{2u}{1+u}\,du=\int_0^2\left(2-\frac2{1+u}\right)du=\Big[2u-2\ln(1+u)\Big]_0^2=4-2\ln3=1.803$$`]),
    part([r`Diberikan $F(x)=\int_x^{x^2}\ln t\,dt$. Berapa $F'(2)$?`, r`Given is $F(x)=\int_x^{x^2}\ln t\,dt$. What is $F'(2)$?`], '', 7 * log(2), [r`Kedua batas bergerak. Batas atas menyumbang $f(x^2)\cdot2x$, dan batas bawah $-f(x)\cdot1$:

$$F'(x)=2x\ln x^2-\ln x=(4x-1)\ln x$$

Di $x=2$ itu $7\ln2=4.852$. Integralnya sendiri tidak perlu dihitung.`, r`Both limits move. The upper limit contributes $f(x^2)\cdot2x$, and the lower limit $-f(x)\cdot1$:

$$F'(x)=2x\ln x^2-\ln x=(4x-1)\ln x$$

At $x=2$ that is $7\ln2=4.852$. The integral itself need not be computed.`]),
    part([r`Hitung $\int_0^\pi x\sin^2x\,dx$ dengan membalik selangnya.`, r`Compute $\int_0^\pi x\sin^2x\,dx$ by reversing the interval.`], '', PI ** 2 / 4, [r`Sebut integralnya $I$. Ganti $x$ dengan $\pi-x$. Karena $\sin(\pi-x)=\sin x$, didapat $I=\int_0^\pi(\pi-x)\sin^2x\,dx$. Jumlahkan kedua bentuk itu:

$$2I=\pi\int_0^\pi\sin^2x\,dx=\pi\cdot\frac\pi2$$

Jadi $I=\frac{\pi^2}4=2.467$. Artinya, $x$ boleh diganti dengan rata-ratanya, $\frac\pi2$, karena $\sin^2x$ simetris.`, r`Call the integral $I$. Replace $x$ by $\pi-x$. As $\sin(\pi-x)=\sin x$, we get $I=\int_0^\pi(\pi-x)\sin^2x\,dx$. Add the two forms:

$$2I=\pi\int_0^\pi\sin^2x\,dx=\pi\cdot\frac\pi2$$

So $I=\frac{\pi^2}4=2.467$. This means that $x$ may be replaced by its average, $\frac\pi2$, because $\sin^2x$ is symmetric.`]),
    part([r`Sebuah fungsi kontinu memenuhi $f(x)=x^2+\frac12\int_0^1f(t)\,dt$ untuk semua $x$. Berapa $f(1)$?`, r`A continuous function satisfies $f(x)=x^2+\frac12\int_0^1f(t)\,dt$ for all $x$. What is $f(1)$?`], '', 4 / 3, [r`Sebut $m=\int_0^1f(t)\,dt$, sebuah bilangan. Jadi $f(x)=x^2+\frac m2$. Integralkan kedua ruas dari 0 ke 1:

$$m=\frac13+\frac m2\quad\Rightarrow\quad m=\frac23$$

Jadi $f(x)=x^2+\frac13$, dan $f(1)=\frac43$.`, r`Call $m=\int_0^1f(t)\,dt$, a number. So $f(x)=x^2+\frac m2$. Integrate both sides from 0 to 1:

$$m=\frac13+\frac m2\quad\Rightarrow\quad m=\frac23$$

So $f(x)=x^2+\frac13$, and $f(1)=\frac43$.`])),

  exam('ka-x-pakai', 'ka-pakai', 35, ['Potong tipis, jumlahkan', 'Slice thinly, add up'],
    [r`Banyak besaran bisa dihitung dengan cara yang sama: potong menjadi bagian-bagian yang sangat tipis, hitung satu bagian, dan jumlahkan dengan integral.

Bagian (a) dan (b): $D$ adalah daerah di antara parabola $y=x^2$ dan garis $y=2x$. Keduanya berpotongan di $x=0$ dan $x=2$. Daerah itu diputar mengelilingi sebuah sumbu, dan membentuk sebuah benda.

Bagian (c) dan (d): **nilai RMS** dari sebuah tegangan atau arus adalah akar dari rata-rata kuadratnya selama satu periode. Ia sama dengan nilai DC yang memberi daya yang sama di sebuah resistor.

Bagian (e): kerja untuk mengangkat sebuah benda adalah integral dari gayanya terhadap ketinggian. Pakai $g=9.8$ m/s².`, r`Many quantities can be computed in the same way: cut them into very thin pieces, compute one piece, and add up with an integral.

Parts (a) and (b): $D$ is the region between the parabola $y=x^2$ and the line $y=2x$. They cross at $x=0$ and $x=2$. The region is turned about an axis, and forms a solid.

Parts (c) and (d): the **RMS value** of a voltage or a current is the root of the average of its square over one period. It equals the DC value that gives the same power in a resistor.

Part (e): the work to lift an object is the integral of the force over the height. Use $g=9.8$ m/s².`], {},
    [r`Tulis dulu satu potong. Untuk kerja, pakai gaya di ketinggian itu, dan bukan gaya di awal.`, r`Write down one slice first. For the work, use the force at that height, and not the force at the start.`],
    part([r`Berapa volume benda yang terbentuk kalau $D$ diputar mengelilingi sumbu $x$?`, r`What is the volume of the solid formed when $D$ is turned about the $x$ axis?`], '', (64 * PI) / 15, [r`Potongan dengan lebar $dx$ menjadi sebuah cincin dengan jari-jari luar $2x$ dan jari-jari dalam $x^2$. Luasnya $\pi\left((2x)^2-(x^2)^2\right)$:

$$V=\pi\int_0^2(4x^2-x^4)\,dx=\pi\left(\frac{32}3-\frac{32}5\right)=\frac{64\pi}{15}=13.40$$`, r`A slice of width $dx$ becomes a ring with outer radius $2x$ and inner radius $x^2$. Its area is $\pi\left((2x)^2-(x^2)^2\right)$:

$$V=\pi\int_0^2(4x^2-x^4)\,dx=\pi\left(\frac{32}3-\frac{32}5\right)=\frac{64\pi}{15}=13.40$$`]),
    part([r`Berapa volumenya kalau $D$ diputar mengelilingi sumbu $y$?`, r`What is the volume when $D$ is turned about the $y$ axis?`], '', (8 * PI) / 3, [r`Potongan yang sama sekarang menjadi sebuah tabung tipis dengan jari-jari $x$, keliling $2\pi x$, dan tinggi $2x-x^2$:

$$V=2\pi\int_0^2x(2x-x^2)\,dx=2\pi\left(\frac{16}3-4\right)=\frac{8\pi}3=8.378$$`, r`The same slice now becomes a thin tube of radius $x$, circumference $2\pi x$ and height $2x-x^2$:

$$V=2\pi\int_0^2x(2x-x^2)\,dx=2\pi\left(\frac{16}3-4\right)=\frac{8\pi}3=8.378$$`]),
    part([r`Sebuah penyearah setengah gelombang membiarkan separuh positif dari sebuah sinus lewat, dan memberi nol di separuh yang lain. Nilai puncaknya 10 V. Berapa RMS dari keluarannya?`, r`A half-wave rectifier lets the positive half of a sine through, and gives zero during the other half. The peak value is 10 V. What is the RMS of its output?`], 'V', 5, [r`Rata-rata $\sin^2$ di satu periode penuh adalah $\frac12$. Di sini hanya separuhnya yang tersisa, jadi rata-rata kuadratnya $\frac{10^2}4=25$ V².

RMS-nya $\sqrt{25}=5$ V. Untuk sinus yang lengkap nilainya $\frac{10}{\sqrt2}=7.07$ V.`, r`The average of $\sin^2$ over a full period is $\frac12$. Here only half of it is left, so the average of the square is $\frac{10^2}4=25$ V².

The RMS is $\sqrt{25}=5$ V. For the complete sine it would be $\frac{10}{\sqrt2}=7.07$ V.`]),
    part([r`Arus di sebuah induktor naik dengan lurus dari 2 A ke 5 A, lalu turun dengan lurus kembali ke 2 A, dan seterusnya. Berapa RMS-nya?`, r`The current in an inductor rises linearly from 2 A to 5 A, then falls linearly back to 2 A, and so on. What is its RMS?`], 'A', sqrt(13), [r`Di sebuah bagian yang lurus dari $a$ ke $b$ arus mengambil semua nilai di antaranya selama waktu yang sama. Jadi rata-rata kuadratnya

$$\frac1{b-a}\int_a^bi^2\,di=\frac{a^2+ab+b^2}3=\frac{4+10+25}3=13$$

Untuk bagian yang turun hasilnya sama. Jadi RMS-nya $\sqrt{13}=3.61$ A, tidak peduli berapa lama arusnya naik dan berapa lama ia turun.`, r`On a straight piece from $a$ to $b$ the current takes all values in between for equal times. So the average of its square is

$$\frac1{b-a}\int_a^bi^2\,di=\frac{a^2+ab+b^2}3=\frac{4+10+25}3=13$$

For the falling piece the result is the same. So the RMS is $\sqrt{13}=3.61$ A, no matter how long the current rises and how long it falls.`]),
    part([r`Sebuah ember dengan 20 kg air ditarik ke atas sejauh 10 m, dengan rantai yang massanya 2 kg per meter. Air bocor dengan merata terhadap ketinggian, dan di atas tinggal 12 kg. Berapa kerjanya? Abaikan massa embernya.`, r`A bucket with 20 kg of water is pulled up 10 m, on a chain with a mass of 2 kg per metre. The water leaks evenly with height, and 12 kg is left at the top. How much work is done? Ignore the mass of the bucket.`], 'J', 2548, [r`**Massa di ketinggian $y$.** Air berkurang 8 kg dalam 10 m, jadi tinggal $20-0.8y$. Rantai yang masih tergantung panjangnya $10-y$, dengan massa $2(10-y)$.

**Integralkan gayanya:**

$$W=g\int_0^{10}\left[(20-0.8y)+2(10-y)\right]dy=9.8\,(160+100)=2548\text{ J}$$

160 berasal dari air, dan 100 dari rantainya.`, r`**The mass at height $y$.** The water loses 8 kg over 10 m, so $20-0.8y$ is left. The chain still hanging has length $10-y$, and mass $2(10-y)$.

**Integrate the force:**

$$W=g\int_0^{10}\left[(20-0.8y)+2(10-y)\right]dy=9.8\,(160+100)=2548\text{ J}$$

160 comes from the water, and 100 from the chain.`])),

  exam('ka-x-numerik', 'ka-numerik', 30, ['Lima titik dari osiloskop', 'Five points from an oscilloscope'],
    [r`Kadang kita tidak punya rumus untuk sebuah fungsi, tetapi hanya beberapa nilai yang diukur. Integralnya lalu dihitung dengan mendekati. Bagi $[a,b]$ menjadi $n$ potong selebar $h=\frac{b-a}n$, dengan nilai $f_0,f_1,\dots,f_n$ di batas-batasnya.

**Aturan trapesium** menghubungkan titik-titik itu dengan garis lurus, dan **aturan Simpson** (untuk $n$ genap) dengan busur parabola:

$$T_n=h\left(\frac{f_0}2+f_1+\dots+f_{n-1}+\frac{f_n}2\right),\qquad S_n=\frac h3\left(f_0+4f_1+2f_2+4f_3+\dots+f_n\right)$$

Galat dari $T_n$ paling banyak $\frac{M(b-a)^3}{12n^2}$, dengan $M$ nilai terbesar dari $\lvert f''\rvert$ di selang itu.

Di bagian (a) dan (b) sebuah osiloskop mengukur arus setiap 2 ms, dan memberi berturut-turut 0, 3, 5, 4, dan 2 A. Muatan yang lewat adalah integral dari arus terhadap waktu.`, r`Sometimes we have no formula for a function, but only a few measured values. Its integral is then computed approximately. Divide $[a,b]$ into $n$ pieces of width $h=\frac{b-a}n$, with the values $f_0,f_1,\dots,f_n$ at their ends.

The **trapezoid rule** joins those points by straight lines, and **Simpson's rule** (for even $n$) by arcs of parabolas:

$$T_n=h\left(\frac{f_0}2+f_1+\dots+f_{n-1}+\frac{f_n}2\right),\qquad S_n=\frac h3\left(f_0+4f_1+2f_2+4f_3+\dots+f_n\right)$$

The error of $T_n$ is at most $\frac{M(b-a)^3}{12n^2}$, with $M$ the largest value of $\lvert f''\rvert$ on that interval.

In parts (a) and (b) an oscilloscope measures a current every 2 ms, and gives 0, 3, 5, 4 and 2 A in turn. The charge that passes is the integral of the current over time.`], {},
    [r`Milidetik kali ampere adalah milicoulomb. Jadi pakai $h=2$ dan arus dalam ampere.`, r`Milliseconds times amperes are millicoulombs. So use $h=2$ and the currents in amperes.`],
    part([r`Berapa muatannya menurut aturan Simpson, dalam mC?`, r`What is the charge by Simpson's rule, in mC?`], '', 80 / 3, [r`$S_4=\frac23(0+4\cdot3+2\cdot5+4\cdot4+2)=\frac23\cdot40=26.7$ mC.`, r`$S_4=\frac23(0+4\cdot3+2\cdot5+4\cdot4+2)=\frac23\cdot40=26.7$ mC.`]),
    part([r`Berapa muatannya menurut aturan trapesium, dalam mC?`, r`What is the charge by the trapezoid rule, in mC?`], '', 26, [r`$T_4=2\left(0+3+5+4+\frac22\right)=26$ mC. Nilai ini lebih kecil daripada hasil Simpson, karena data ini kebanyakan melengkung ke bawah, dan garis lurus di antara dua titik lalu ada di bawah kurvanya.`, r`$T_4=2\left(0+3+5+4+\frac22\right)=26$ mC. This is smaller than the result of Simpson, because these data mostly bend downwards, and a straight line between two points then lies below the curve.`]),
    part([r`Aturan trapesium dengan $n=5$ dipakai untuk $\int_0^1x^2\,dx$. Seberapa besar galatnya?`, r`The trapezoid rule with $n=5$ is used for $\int_0^1x^2\,dx$. How large is its error?`], '', 1 / 150, [r`Di sini $f''=2$ di mana-mana. Untuk turunan kedua yang tetap batasnya bukan hanya batas, tetapi galat yang tepat: $\frac{2\cdot1}{12\cdot25}=\frac1{150}=0.00667$.

Periksa langsung: $T_5=0.2\,(0.04+0.16+0.36+0.64+0.5)=0.34$, dan $0.34-\frac13=0.00667$.`, r`Here $f''=2$ everywhere. For a constant second derivative the bound is not just a bound, but the exact error: $\frac{2\cdot1}{12\cdot25}=\frac1{150}=0.00667$.

Check directly: $T_5=0.2\,(0.04+0.16+0.36+0.64+0.5)=0.34$, and $0.34-\frac13=0.00667$.`]),
    part([r`Kita ingin menghitung $\int_1^3\ln x\,dx$ dengan aturan trapesium, dengan galat paling banyak $10^{-4}$. Berapa $n$ terkecil yang **dijamin** cukup oleh rumus batas di atas?`, r`We want to compute $\int_1^3\ln x\,dx$ with the trapezoid rule, with an error of at most $10^{-4}$. What is the smallest $n$ that is **guaranteed** to be enough by the bound above?`], '', 82, [r`$\lvert f''(x)\rvert=\frac1{x^2}$, dengan nilai terbesar $M=1$ di $x=1$. Syaratnya

$$\frac{1\cdot2^3}{12n^2}\le10^{-4}\quad\Rightarrow\quad n\ge\sqrt{\frac{8\cdot10^4}{12}}=81.6$$

Jadi $n=82$. Pada kenyataannya $n$ yang lebih kecil sudah cukup, karena di sebagian besar selang itu $\lvert f''\rvert$ jauh di bawah 1.`, r`$\lvert f''(x)\rvert=\frac1{x^2}$, with the largest value $M=1$ at $x=1$. The condition is

$$\frac{1\cdot2^3}{12n^2}\le10^{-4}\quad\Rightarrow\quad n\ge\sqrt{\frac{8\cdot10^4}{12}}=81.6$$

So $n=82$. In reality a smaller $n$ is already enough, because on most of that interval $\lvert f''\rvert$ is far below 1.`], 0),
    part([r`Aturan Simpson dengan $n=2$ dipakai untuk $\int_0^1x^4\,dx$. Seberapa besar galatnya?`, r`Simpson's rule with $n=2$ is used for $\int_0^1x^4\,dx$. How large is its error?`], '', 1 / 120, [r`Dengan $h=\frac12$: $S_2=\frac16\left(0+4\cdot\frac1{16}+1\right)=\frac5{24}$. Nilai yang tepat $\frac15$, jadi galatnya $\frac5{24}-\frac15=\frac1{120}=0.00833$.

Untuk polinom sampai derajat tiga aturan Simpson selalu tepat. Derajat empat adalah yang pertama di mana ia meleset.`, r`With $h=\frac12$: $S_2=\frac16\left(0+4\cdot\frac1{16}+1\right)=\frac5{24}$. The exact value is $\frac15$, so the error is $\frac5{24}-\frac15=\frac1{120}=0.00833$.

For polynomials up to degree three Simpson's rule is always exact. Degree four is the first at which it is off.`])),

  exam('ka-x-teknik', 'ka-teknik', 40, ['Lima integral, lima alat', 'Five integrals, five tools'],
    [r`Teorema dasar kalkulus membutuhkan sebuah antiturunan, dan untuk menemukannya ada beberapa teknik. **Integral parsial** membalik aturan hasil kali: $\int u\,dv=uv-\int v\,du$. **Pecahan parsial** memecah sebuah pecahan menjadi pecahan yang lebih sederhana. **Substitusi trigonometri** menghilangkan akar seperti $\sqrt{a^2-x^2}$.

Untuk pangkat dari sinus kita juga punya rumus Wallis, untuk $n$ genap:

$$W_n=\int_0^{\pi/2}\sin^nx\,dx=\frac{n-1}n\,W_{n-2},\qquad W_0=\frac\pi2$$

Kelima integral di bawah ini berdiri sendiri, dan semuanya punya nilai yang tepat. Cari bentuk yang tepat itu dulu, dan baru sesudah itu angkanya.`, r`The fundamental theorem of calculus needs an antiderivative, and there are several techniques for finding one. **Integration by parts** reverses the product rule: $\int u\,dv=uv-\int v\,du$. **Partial fractions** break a fraction into simpler ones. A **trigonometric substitution** removes roots such as $\sqrt{a^2-x^2}$.

For powers of the sine we also have the Wallis formula, for even $n$:

$$W_n=\int_0^{\pi/2}\sin^nx\,dx=\frac{n-1}n\,W_{n-2},\qquad W_0=\frac\pi2$$

The five integrals below stand on their own, and all have exact values. Find that exact form first, and only then the number.`], {},
    [r`Untuk (c), tulis $\cos^2x=1-\sin^2x$ dan pakai $W_4$ dan $W_6$. Untuk (e), ganti $x=2\sin\theta$.`, r`For (c), write $\cos^2x=1-\sin^2x$ and use $W_4$ and $W_6$. For (e), substitute $x=2\sin\theta$.`],
    part([r`Hitung $\int_0^1x^2e^{-x}\,dx$.`, r`Compute $\int_0^1x^2e^{-x}\,dx$.`], '', 2 - 5 / Math.E, [r`Pakai integral parsial dua kali, dan setiap kali turunkan pangkat dari $x$. Hasilnya antiturunan $-(x^2+2x+2)e^{-x}$, yang bisa diperiksa dengan menurunkannya. Jadi

$$\Big[-(x^2+2x+2)e^{-x}\Big]_0^1=2-\frac5e=0.1606$$`, r`Integrate by parts twice, differentiating the power of $x$ each time. The result is the antiderivative $-(x^2+2x+2)e^{-x}$, which can be checked by differentiating it. So

$$\Big[-(x^2+2x+2)e^{-x}\Big]_0^1=2-\frac5e=0.1606$$`]),
    part([r`Hitung $\int_0^1\frac{dx}{(x+1)(x^2+1)}$.`, r`Compute $\int_0^1\frac{dx}{(x+1)(x^2+1)}$.`], '', log(2) / 4 + PI / 8, [r`**Pecah pecahannya.** Cari $A,B,C$ dengan $\frac1{(x+1)(x^2+1)}=\frac A{x+1}+\frac{Bx+C}{x^2+1}$. Dari $1=A(x^2+1)+(Bx+C)(x+1)$ didapat $A=\frac12$, $B=-\frac12$, dan $C=\frac12$.

**Integralkan setiap bagian:**

$$\frac12\ln2-\frac14\ln2+\frac12\cdot\frac\pi4=\frac{\ln2}4+\frac\pi8=0.566$$`, r`**Split the fraction.** Find $A,B,C$ with $\frac1{(x+1)(x^2+1)}=\frac A{x+1}+\frac{Bx+C}{x^2+1}$. From $1=A(x^2+1)+(Bx+C)(x+1)$ we get $A=\frac12$, $B=-\frac12$ and $C=\frac12$.

**Integrate each piece:**

$$\frac12\ln2-\frac14\ln2+\frac12\cdot\frac\pi4=\frac{\ln2}4+\frac\pi8=0.566$$`]),
    part([r`Hitung $\int_0^{\pi/2}\sin^4x\cos^2x\,dx$.`, r`Compute $\int_0^{\pi/2}\sin^4x\cos^2x\,dx$.`], '', PI / 32, [r`Dengan $\cos^2x=1-\sin^2x$ integralnya menjadi $W_4-W_6$. Dari rumus Wallis $W_4=\frac34\cdot\frac12\cdot\frac\pi2=\frac{3\pi}{16}$ dan $W_6=\frac56W_4$. Jadi

$$W_4-W_6=\frac16\cdot\frac{3\pi}{16}=\frac\pi{32}=0.0982$$`, r`With $\cos^2x=1-\sin^2x$ the integral becomes $W_4-W_6$. By the Wallis formula $W_4=\frac34\cdot\frac12\cdot\frac\pi2=\frac{3\pi}{16}$ and $W_6=\frac56W_4$. So

$$W_4-W_6=\frac16\cdot\frac{3\pi}{16}=\frac\pi{32}=0.0982$$`]),
    part([r`Hitung $\int_1^e(\ln x)^2\,dx$.`, r`Compute $\int_1^e(\ln x)^2\,dx$.`], '', Math.E - 2, [r`Pakai integral parsial dengan $dv=dx$, dua kali. Setiap kali turunan dari logaritma menghapus faktor $x$ yang muncul:

$$\Big[x\ln^2x-2x\ln x+2x\Big]_1^e=(e-2e+2e)-2=e-2=0.718$$`, r`Integrate by parts with $dv=dx$, twice. Each time the derivative of the logarithm cancels the factor $x$ that appears:

$$\Big[x\ln^2x-2x\ln x+2x\Big]_1^e=(e-2e+2e)-2=e-2=0.718$$`]),
    part([r`Hitung $\int_0^2x^2\sqrt{4-x^2}\,dx$.`, r`Compute $\int_0^2x^2\sqrt{4-x^2}\,dx$.`], '', PI, [r`Dengan $x=2\sin\theta$ berlaku $\sqrt{4-x^2}=2\cos\theta$ dan $dx=2\cos\theta\,d\theta$. Batasnya menjadi 0 dan $\frac\pi2$:

$$16\int_0^{\pi/2}\sin^2\theta\cos^2\theta\,d\theta=16\,(W_2-W_4)=16\left(\frac\pi4-\frac{3\pi}{16}\right)=\pi$$`, r`With $x=2\sin\theta$ we have $\sqrt{4-x^2}=2\cos\theta$ and $dx=2\cos\theta\,d\theta$. The limits become 0 and $\frac\pi2$:

$$16\int_0^{\pi/2}\sin^2\theta\cos^2\theta\,d\theta=16\,(W_2-W_4)=16\left(\frac\pi4-\frac{3\pi}{16}\right)=\pi$$`])),
];

const INFINITE = [
  exam('ka-x-polar', 'ka-polar', 35, ['Astroid, spiral, dan mikrofon', 'An astroid, a spiral and a microphone'],
    [r`Sebuah **kurva parametrik** memberi kedua koordinat sebagai fungsi dari satu parameter $t$. Panjangnya adalah $\int\sqrt{\dot x^2+\dot y^2}\,dt$, dan luas yang dikelilinginya $\frac12\int(x\dot y-y\dot x)\,dt$, dengan titik untuk turunan terhadap $t$.

Dalam **koordinat polar** sebuah titik diberikan oleh jaraknya $r$ dari titik asal dan sudutnya $\theta$. Luas di dalam kurva $r(\theta)$ adalah $\frac12\int r^2\,d\theta$, dan panjangnya $\int\sqrt{r^2+\left(\frac{dr}{d\theta}\right)^2}d\theta$.

Bagian (a) dan (b) tentang **astroid**, $x=\cos^3t$ dan $y=\sin^3t$ untuk $0\le t\le2\pi$. Kurva dengan empat ujung ini digambar oleh sebuah titik di tepi roda yang menggelinding di dalam lingkaran yang empat kali lebih besar. Bagian lain berdiri sendiri.`, r`A **parametric curve** gives both coordinates as functions of one parameter $t$. Its length is $\int\sqrt{\dot x^2+\dot y^2}\,dt$, and the area it encloses is $\frac12\int(x\dot y-y\dot x)\,dt$, with a dot for the derivative with respect to $t$.

In **polar coordinates** a point is given by its distance $r$ from the origin and its angle $\theta$. The area inside a curve $r(\theta)$ is $\frac12\int r^2\,d\theta$, and its length $\int\sqrt{r^2+\left(\frac{dr}{d\theta}\right)^2}d\theta$.

Parts (a) and (b) are about the **astroid**, $x=\cos^3t$ and $y=\sin^3t$ for $0\le t\le2\pi$. This curve with four tips is drawn by a point on the rim of a wheel that rolls inside a circle four times larger. The other parts stand on their own.`], {},
    [r`Untuk astroid $\sqrt{\dot x^2+\dot y^2}=3\lvert\sin t\cos t\rvert$. Jangan lupa nilai mutlaknya.`, r`For the astroid $\sqrt{\dot x^2+\dot y^2}=3\lvert\sin t\cos t\rvert$. Do not forget the absolute value.`],
    part([r`Berapa keliling astroid itu?`, r`What is the perimeter of the astroid?`], '', 6, [r`$\dot x=-3\cos^2t\sin t$ dan $\dot y=3\sin^2t\cos t$, jadi $\dot x^2+\dot y^2=9\sin^2t\cos^2t$. Keempat bagian kurvanya sama panjang:

$$4\int_0^{\pi/2}3\sin t\cos t\,dt=4\cdot\frac32=6$$

Tanpa nilai mutlaknya integral di seluruh putaran akan memberi nol.`, r`$\dot x=-3\cos^2t\sin t$ and $\dot y=3\sin^2t\cos t$, so $\dot x^2+\dot y^2=9\sin^2t\cos^2t$. The four parts of the curve are equally long:

$$4\int_0^{\pi/2}3\sin t\cos t\,dt=4\cdot\frac32=6$$

Without the absolute value the integral over the whole turn would give zero.`]),
    part([r`Berapa luas di dalam astroid itu?`, r`What is the area inside the astroid?`], '', (3 * PI) / 8, [r`$x\dot y-y\dot x=3\cos^4t\sin^2t+3\sin^4t\cos^2t=3\sin^2t\cos^2t$. Rata-rata $\sin^2t\cos^2t=\frac14\sin^22t$ adalah $\frac18$:

$$\frac12\cdot3\cdot\frac18\cdot2\pi=\frac{3\pi}8=1.178$$`, r`$x\dot y-y\dot x=3\cos^4t\sin^2t+3\sin^4t\cos^2t=3\sin^2t\cos^2t$. The average of $\sin^2t\cos^2t=\frac14\sin^22t$ is $\frac18$:

$$\frac12\cdot3\cdot\frac18\cdot2\pi=\frac{3\pi}8=1.178$$`]),
    part([r`Berapa luas daerah yang ada di dalam lingkaran $r=3\sin\theta$ dan di luar kardioid $r=1+\sin\theta$?`, r`What is the area of the region inside the circle $r=3\sin\theta$ and outside the cardioid $r=1+\sin\theta$?`], '', PI, [r`Kedua kurva berpotongan di mana $3\sin\theta=1+\sin\theta$, jadi $\sin\theta=\frac12$: di $\theta=\frac\pi6$ dan $\frac{5\pi}6$. Di antaranya lingkarannya ada di luar:

$$\frac12\int_{\pi/6}^{5\pi/6}\left(9\sin^2\theta-(1+\sin\theta)^2\right)d\theta=\frac12\int_{\pi/6}^{5\pi/6}\left(8\sin^2\theta-2\sin\theta-1\right)d\theta=\pi$$

Untuk integral yang terakhir pakai $8\sin^2\theta=4-4\cos2\theta$.`, r`The two curves cross where $3\sin\theta=1+\sin\theta$, so $\sin\theta=\frac12$: at $\theta=\frac\pi6$ and $\frac{5\pi}6$. In between the circle is on the outside:

$$\frac12\int_{\pi/6}^{5\pi/6}\left(9\sin^2\theta-(1+\sin\theta)^2\right)d\theta=\frac12\int_{\pi/6}^{5\pi/6}\left(8\sin^2\theta-2\sin\theta-1\right)d\theta=\pi$$

For the last integral use $8\sin^2\theta=4-4\cos2\theta$.`]),
    part([r`Berapa panjang spiral $r=e^{\theta/2}$ selama putarannya yang pertama, $0\le\theta\le2\pi$?`, r`What is the length of the spiral $r=e^{\theta/2}$ over its first turn, $0\le\theta\le2\pi$?`], '', sqrt(5) * (exp(PI) - 1), [r`$\frac{dr}{d\theta}=\frac r2$, jadi yang diintegralkan adalah $\sqrt{r^2+\frac{r^2}4}=\frac{\sqrt5}2e^{\theta/2}$:

$$\int_0^{2\pi}\frac{\sqrt5}2e^{\theta/2}\,d\theta=\sqrt5\left(e^\pi-1\right)=49.5$$`, r`$\frac{dr}{d\theta}=\frac r2$, so the integrand is $\sqrt{r^2+\frac{r^2}4}=\frac{\sqrt5}2e^{\theta/2}$:

$$\int_0^{2\pi}\frac{\sqrt5}2e^{\theta/2}\,d\theta=\sqrt5\left(e^\pi-1\right)=49.5$$`]),
    part([r`Kepekaan sebuah mikrofon kardioid ke arah $\theta$ digambar oleh kurva $r=1+\cos\theta$, dengan $\theta=0$ di depan. Berapa persen dari luas kurva ini ada di sisi depan, $\lvert\theta\rvert<90°$?`, r`The sensitivity of a cardioid microphone in the direction $\theta$ is drawn by the curve $r=1+\cos\theta$, with $\theta=0$ in front. What percentage of the area of this curve lies on the front side, $\lvert\theta\rvert<90°$?`], '%', (100 * (0.75 * PI + 2)) / (1.5 * PI), [r`Karena simetri, luas di depan adalah $2\cdot\frac12\int_0^{\pi/2}(1+\cos\theta)^2d\theta=\frac{3\pi}4+2=4.356$. Seluruh luasnya $\int_0^\pi(1+\cos\theta)^2d\theta=\frac{3\pi}2=4.712$.

Bagian depan $\frac{4.356}{4.712}=92.4\%$. Jadi mikrofon ini hampir tidak mendengar apa yang datang dari belakang.`, r`By symmetry, the area in front is $2\cdot\frac12\int_0^{\pi/2}(1+\cos\theta)^2d\theta=\frac{3\pi}4+2=4.356$. The whole area is $\int_0^\pi(1+\cos\theta)^2d\theta=\frac{3\pi}2=4.712$.

The front share is $\frac{4.356}{4.712}=92.4\%$. So this microphone hardly hears what comes from behind.`])),

  exam('ka-x-takwajar', 'ka-takwajar', 30, ['Sampai tak hingga', 'All the way to infinity'],
    [r`Sebuah **integral tak wajar** punya batas di tak hingga, atau sebuah fungsi yang tidak terbatas. Ia didefinisikan sebagai sebuah limit, misalnya

$$\int_a^\infty f(x)\,dx=\lim_{B\to\infty}\int_a^Bf(x)\,dx$$

Kalau limit itu ada, integralnya disebut **konvergen**. Untuk limit berbentuk $\frac00$ atau $\frac\infty\infty$ kita boleh memakai aturan L'Hôpital: limit dari $\frac fg$ sama dengan limit dari $\frac{f'}{g'}$, kalau yang terakhir ada.

Kelima bagian berdiri sendiri. Periksa di setiap integral dulu mengapa ia konvergen.`, r`An **improper integral** has a limit at infinity, or a function that is not bounded. It is defined as a limit, for instance

$$\int_a^\infty f(x)\,dx=\lim_{B\to\infty}\int_a^Bf(x)\,dx$$

If that limit exists, the integral is called **convergent**. For limits of the form $\frac00$ or $\frac\infty\infty$ we may use L'Hôpital's rule: the limit of $\frac fg$ equals the limit of $\frac{f'}{g'}$, if the latter exists.

The five parts stand on their own. Check for every integral first why it converges.`], {},
    [r`Kalau peubahnya ada di pangkat, ambil logaritmanya. Kalau penyebutnya kuadratik, lengkapkan kuadratnya.`, r`If the variable is in an exponent, take the logarithm. If the denominator is quadratic, complete the square.`],
    part([r`Hitung $\lim_{x\to0}(\cos x)^{1/x^2}$.`, r`Compute $\lim_{x\to0}(\cos x)^{1/x^2}$.`], '', exp(-0.5), [r`Logaritmanya $\frac{\ln\cos x}{x^2}$, berbentuk $\frac00$. Turunkan pembilang dan penyebutnya: $\frac{-\tan x}{2x}\to-\frac12$.

Karena fungsi eksponensial kontinu, limitnya $e^{-1/2}=0.607$.`, r`Its logarithm is $\frac{\ln\cos x}{x^2}$, of the form $\frac00$. Differentiate numerator and denominator: $\frac{-\tan x}{2x}\to-\frac12$.

As the exponential is continuous, the limit is $e^{-1/2}=0.607$.`]),
    part([r`Hitung $\int_0^\infty x^2e^{-2x}\,dx$.`, r`Compute $\int_0^\infty x^2e^{-2x}\,dx$.`], '', 0.25, [r`Integralnya konvergen, karena $e^{-2x}$ mengalahkan setiap pangkat dari $x$. Dengan $u=2x$ ia menjadi $\frac1{2^3}\int_0^\infty u^2e^{-u}\,du$.

Integral yang terakhir adalah $2!=2$, dengan integral parsial dua kali. Jadi hasilnya $\frac28=0.25$.`, r`The integral converges, because $e^{-2x}$ beats every power of $x$. With $u=2x$ it becomes $\frac1{2^3}\int_0^\infty u^2e^{-u}\,du$.

The last integral is $2!=2$, by integrating by parts twice. So the result is $\frac28=0.25$.`]),
    part([r`Hitung $\int_0^\infty\frac{dx}{x^2+4x+8}$.`, r`Compute $\int_0^\infty\frac{dx}{x^2+4x+8}$.`], '', PI / 8, [r`Untuk $x$ yang besar fungsinya seperti $\frac1{x^2}$, jadi integralnya konvergen. Lengkapkan kuadratnya: $x^2+4x+8=(x+2)^2+4$. Jadi

$$\left[\frac12\arctan\frac{x+2}2\right]_0^\infty=\frac12\left(\frac\pi2-\frac\pi4\right)=\frac\pi8=0.393$$`, r`For large $x$ the function is like $\frac1{x^2}$, so the integral converges. Complete the square: $x^2+4x+8=(x+2)^2+4$. So

$$\left[\frac12\arctan\frac{x+2}2\right]_0^\infty=\frac12\left(\frac\pi2-\frac\pi4\right)=\frac\pi8=0.393$$`]),
    part([r`Sebuah pulsa tegangan $v(t)=V_0e^{-t/\tau}$ mulai di $t=0$, dengan $V_0=10$ V dan $\tau=2$ ms, di sebuah resistor 50 Ω. Berapa energi total yang diterima resistor itu?`, r`A voltage pulse $v(t)=V_0e^{-t/\tau}$ starts at $t=0$, with $V_0=10$ V and $\tau=2$ ms, across a 50 Ω resistor. What is the total energy received by that resistor?`], 'J', 0.002, [r`Dayanya $\frac{v^2}R$. Energinya adalah integral dari daya terhadap waktu:

$$\frac{V_0^2}R\int_0^\infty e^{-2t/\tau}\,dt=\frac{V_0^2\tau}{2R}=\frac{100\cdot0.002}{100}=2\text{ mJ}$$

Pulsanya berlangsung selamanya, tetapi energinya terbatas.`, r`The power is $\frac{v^2}R$. The energy is the integral of the power over time:

$$\frac{V_0^2}R\int_0^\infty e^{-2t/\tau}\,dt=\frac{V_0^2\tau}{2R}=\frac{100\cdot0.002}{100}=2\text{ mJ}$$

The pulse lasts forever, but its energy is finite.`]),
    part([r`Sebuah program menghitung $\int_1^\infty\frac{dx}{x^3}$ secara numerik, tetapi hanya sampai $x=B$. Berapa $B$ supaya ekor yang dibuang tepat $10^{-4}$?`, r`A program computes $\int_1^\infty\frac{dx}{x^3}$ numerically, but only up to $x=B$. Which $B$ makes the tail that is left out exactly $10^{-4}$?`], '', sqrt(5000), [r`Ekornya $\int_B^\infty\frac{dx}{x^3}=\frac1{2B^2}$. Syarat $\frac1{2B^2}=10^{-4}$ memberi $B=\sqrt{5000}=70.7$.`, r`The tail is $\int_B^\infty\frac{dx}{x^3}=\frac1{2B^2}$. The condition $\frac1{2B^2}=10^{-4}$ gives $B=\sqrt{5000}=70.7$.`])),

  exam('ka-x-deret', 'ka-deret', 35, ['Menjumlahkan tanpa akhir', 'Sums without end'],
    [r`Sebuah **deret** $\sum_{k=1}^\infty a_k$ adalah limit dari jumlah $n$ suku pertamanya. Tiga alat dipakai di sini.

**Teleskop:** kalau setiap suku adalah selisih dua nilai, hampir semuanya saling menghapus. **Deret pangkat:** untuk $\lvert x\rvert<1$ berlaku $\sum_{k=0}^\infty x^k=\frac1{1-x}$, dan deret seperti ini boleh diturunkan suku demi suku. **Deret Taylor:** kalau $f(x)=\sum c_nx^n$ di dekat 0, maka $c_n=\frac{f^{(n)}(0)}{n!}$, dengan $f^{(n)}$ turunan ke-$n$.

**Jari-jari konvergensi** $\rho$ dari $\sum c_kx^k$ adalah bilangan sehingga deretnya konvergen untuk $\lvert x\rvert<\rho$ dan divergen untuk $\lvert x\rvert>\rho$. Kelima bagian berdiri sendiri.`, r`A **series** $\sum_{k=1}^\infty a_k$ is the limit of the sum of its first $n$ terms. Three tools are used here.

**Telescoping:** if every term is a difference of two values, almost everything cancels. **Power series:** for $\lvert x\rvert<1$ we have $\sum_{k=0}^\infty x^k=\frac1{1-x}$, and such a series may be differentiated term by term. **Taylor series:** if $f(x)=\sum c_nx^n$ near 0, then $c_n=\frac{f^{(n)}(0)}{n!}$, with $f^{(n)}$ the $n$-th derivative.

The **radius of convergence** $\rho$ of $\sum c_kx^k$ is the number for which the series converges for $\lvert x\rvert<\rho$ and diverges for $\lvert x\rvert>\rho$. The five parts stand on their own.`], {},
    [r`Untuk turunan yang tinggi di 0, baca koefisien dari deretnya dan kalikan dengan $n!$.`, r`For a high derivative at 0, read the coefficient off the series and multiply by $n!$.`],
    part([r`Hitung $\sum_{k=1}^\infty\frac1{k(k+2)}$.`, r`Compute $\sum_{k=1}^\infty\frac1{k(k+2)}$.`], '', 0.75, [r`Pecah menjadi pecahan parsial: $\frac1{k(k+2)}=\frac12\left(\frac1k-\frac1{k+2}\right)$. Setiap $\frac1{k+2}$ dihapus oleh suku yang dua tempat sesudahnya. Yang tersisa hanya $\frac12\left(1+\frac12\right)=0.75$.`, r`Split into partial fractions: $\frac1{k(k+2)}=\frac12\left(\frac1k-\frac1{k+2}\right)$. Every $\frac1{k+2}$ is cancelled by the term two places later. Only $\frac12\left(1+\frac12\right)=0.75$ is left.`]),
    part([r`Hitung $\sum_{k=0}^\infty\frac{k+1}{4^k}$.`, r`Compute $\sum_{k=0}^\infty\frac{k+1}{4^k}$.`], '', 16 / 9, [r`Turunkan $\sum_{k=0}^\infty x^{k+1}=\frac x{1-x}$ suku demi suku. Hasilnya $\sum_{k=0}^\infty(k+1)x^k=\frac1{(1-x)^2}$ untuk $\lvert x\rvert<1$. Di $x=\frac14$ itu $\frac1{(3/4)^2}=\frac{16}9=1.778$.`, r`Differentiate $\sum_{k=0}^\infty x^{k+1}=\frac x{1-x}$ term by term. The result is $\sum_{k=0}^\infty(k+1)x^k=\frac1{(1-x)^2}$ for $\lvert x\rvert<1$. At $x=\frac14$ that is $\frac1{(3/4)^2}=\frac{16}9=1.778$.`]),
    part([r`Berapa turunan ke-6 dari $e^{-x^2}$ di $x=0$?`, r`What is the 6th derivative of $e^{-x^2}$ at $x=0$?`], '', -120, [r`Masukkan $-x^2$ ke deret eksponensial: $e^{-x^2}=1-x^2+\frac{x^4}{2!}-\frac{x^6}{3!}+\dots$ Koefisien dari $x^6$ adalah $-\frac16$. Kalikan dengan $6!=720$: hasilnya $-120$.`, r`Insert $-x^2$ into the exponential series: $e^{-x^2}=1-x^2+\frac{x^4}{2!}-\frac{x^6}{3!}+\dots$ The coefficient of $x^6$ is $-\frac16$. Multiply by $6!=720$: the result is $-120$.`], 0),
    part([r`Berapa jari-jari konvergensi dari $\sum_{k=0}^\infty\frac{(k!)^2}{(2k)!}x^k$?`, r`What is the radius of convergence of $\sum_{k=0}^\infty\frac{(k!)^2}{(2k)!}x^k$?`], '', 4, [r`Pakai uji rasio: bagi koefisien $c_{k+1}$ dengan $c_k$.

$$\frac{c_{k+1}}{c_k}=\frac{(k+1)^2}{(2k+1)(2k+2)}\to\frac14$$

Rasio dari dua suku yang berurutan menuju $\frac{\lvert x\rvert}4$, dan itu harus di bawah 1. Jadi $\rho=4$.`, r`Use the ratio test: divide the coefficient $c_{k+1}$ by $c_k$.

$$\frac{c_{k+1}}{c_k}=\frac{(k+1)^2}{(2k+1)(2k+2)}\to\frac14$$

The ratio of two successive terms tends to $\frac{\lvert x\rvert}4$, which must be below 1. So $\rho=4$.`]),
    part([r`Fungsi $\frac{\sin x}x$ tidak punya antiturunan yang bisa ditulis dengan fungsi biasa. Hitung $\int_0^1\frac{\sin x}x\,dx$ dengan sebuah deret.`, r`The function $\frac{\sin x}x$ has no antiderivative that can be written with ordinary functions. Compute $\int_0^1\frac{\sin x}x\,dx$ with a series.`], '', 1 - 1 / 18 + 1 / 600 - 1 / 35280, [r`Bagi deret dari sinus dengan $x$, dan integralkan suku demi suku:

$$\int_0^1\left(1-\frac{x^2}{3!}+\frac{x^4}{5!}-\frac{x^6}{7!}+\dots\right)dx=1-\frac1{3\cdot3!}+\frac1{5\cdot5!}-\frac1{7\cdot7!}+\dots=0.94608$$

Deret ini berganti tanda dengan suku yang mengecil. Jadi galatnya lebih kecil daripada suku berikutnya, $\frac1{9\cdot9!}=3\cdot10^{-7}$. Empat suku sudah memberi enam angka yang benar.`, r`Divide the series of the sine by $x$, and integrate term by term:

$$\int_0^1\left(1-\frac{x^2}{3!}+\frac{x^4}{5!}-\frac{x^6}{7!}+\dots\right)dx=1-\frac1{3\cdot3!}+\frac1{5\cdot5!}-\frac1{7\cdot7!}+\dots=0.94608$$

This series alternates with shrinking terms. So the error is smaller than the next term, $\frac1{9\cdot9!}=3\cdot10^{-7}$. Four terms already give six correct digits.`])),
];


const OLYMPIAD = [
  exam('ka-x-log-lingkaran', 'ka-teknik', 45, ['Logaritma di atas lingkaran', 'A logarithm over a circle'],
    [r`Soal aslinya hanya satu kalimat: hitung integral

$$I=\int_0^1\frac{\ln(1+x)}{1+x^2}\,dx$$

Di sini $\ln$ adalah logaritma natural. Fungsi di dalam integral ini tidak punya antiturunan yang bisa ditulis dengan fungsi-fungsi biasa. Jadi kita tidak bisa mencari antiturunannya lalu memasukkan batasnya. Yang bisa dipakai adalah **simetri**: penggantian variabel yang memetakan selang integrasinya ke dirinya sendiri, sehingga muncul persamaan untuk $I$.

Bagian (b) sampai (d) kami tambahkan. Integral-integral itu bisa dikerjakan dengan gagasan yang sama.`, r`The original problem is a single sentence: compute the integral

$$I=\int_0^1\frac{\ln(1+x)}{1+x^2}\,dx$$

Here $\ln$ is the natural logarithm. The function inside this integral has no antiderivative that can be written with the usual functions. So we cannot find an antiderivative and insert the limits. What can be used is a **symmetry**: a change of variable that maps the interval of integration onto itself, so that an equation for $I$ appears.

Parts (b) to (d) were added by us. Those integrals can be done with the same idea.`],
    src(r`Putnam 2005, A5 (ditulis ulang; bagian (b) sampai (d) ditambahkan)`, putnam(2005)),
    [r`Ganti $x=\tan\theta$, supaya $\frac{dx}{1+x^2}=d\theta$. Lalu balik selangnya: ganti $\theta$ dengan $\frac\pi4-\theta$.`, r`Substitute $x=\tan\theta$, so that $\frac{dx}{1+x^2}=d\theta$. Then reverse the interval: replace $\theta$ by $\frac\pi4-\theta$.`],
    part([r`Berapa nilai $I$?`, r`What is the value of $I$?`], '', (PI * log(2)) / 8, [r`**Langkah 1: ganti variabel.** Dengan $x=\tan\theta$ berlaku $dx=(1+\tan^2\theta)\,d\theta$, jadi $\frac{dx}{1+x^2}=d\theta$. Batas $x=0$ dan $x=1$ menjadi $\theta=0$ dan $\theta=\frac\pi4$:

$$I=\int_0^{\pi/4}\ln(1+\tan\theta)\,d\theta$$

**Langkah 2: balik selangnya.** Mengganti $\theta$ dengan $\frac\pi4-\theta$ tidak mengubah nilai integral di selang ini. Menurut rumus tangen selisih

$$1+\tan\left(\frac\pi4-\theta\right)=1+\frac{1-\tan\theta}{1+\tan\theta}=\frac2{1+\tan\theta}$$

**Langkah 3: selesaikan persamaannya.** Logaritma dari hasil bagi itu $\ln2-\ln(1+\tan\theta)$, jadi

$$I=\frac\pi4\ln2-I\quad\Rightarrow\quad I=\frac\pi8\ln2=0.2722\qquad\blacksquare$$`, r`**Step 1: change the variable.** With $x=\tan\theta$ we have $dx=(1+\tan^2\theta)\,d\theta$, so $\frac{dx}{1+x^2}=d\theta$. The limits $x=0$ and $x=1$ become $\theta=0$ and $\theta=\frac\pi4$:

$$I=\int_0^{\pi/4}\ln(1+\tan\theta)\,d\theta$$

**Step 2: reverse the interval.** Replacing $\theta$ by $\frac\pi4-\theta$ does not change the value of an integral over this interval. By the formula for the tangent of a difference

$$1+\tan\left(\frac\pi4-\theta\right)=1+\frac{1-\tan\theta}{1+\tan\theta}=\frac2{1+\tan\theta}$$

**Step 3: solve the equation.** The logarithm of this quotient is $\ln2-\ln(1+\tan\theta)$, so

$$I=\frac\pi4\ln2-I\quad\Rightarrow\quad I=\frac\pi8\ln2=0.2722\qquad\blacksquare$$`]),
    part([r`Hitung $\int_0^1\frac{\arctan x}{1+x}\,dx$.`, r`Compute $\int_0^1\frac{\arctan x}{1+x}\,dx$.`], '', (PI * log(2)) / 8, [r`Pakai integral parsial. Turunan $\ln(1+x)$ adalah $\frac1{1+x}$, dan turunan $\arctan x$ adalah $\frac1{1+x^2}$. Jadi

$$\int_0^1\frac{\arctan x}{1+x}\,dx=\Big[\arctan x\,\ln(1+x)\Big]_0^1-\int_0^1\frac{\ln(1+x)}{1+x^2}\,dx=\frac\pi4\ln2-I$$

Dengan $I=\frac\pi8\ln2$ dari (a) hasilnya $\frac\pi8\ln2=0.2722$. Nilainya sama dengan $I$, walaupun kedua fungsinya berbeda.`, r`Use integration by parts. The derivative of $\ln(1+x)$ is $\frac1{1+x}$, and the derivative of $\arctan x$ is $\frac1{1+x^2}$. So

$$\int_0^1\frac{\arctan x}{1+x}\,dx=\Big[\arctan x\,\ln(1+x)\Big]_0^1-\int_0^1\frac{\ln(1+x)}{1+x^2}\,dx=\frac\pi4\ln2-I$$

With $I=\frac\pi8\ln2$ from (a) the result is $\frac\pi8\ln2=0.2722$. The value is the same as $I$, although the two functions are different.`]),
    part([r`Hitung $\int_0^{\sqrt3}\frac{\ln(1+\sqrt3\,x)}{1+x^2}\,dx$.`, r`Compute $\int_0^{\sqrt3}\frac{\ln(1+\sqrt3\,x)}{1+x^2}\,dx$.`], '', (PI / 3) * log(2), [r`Kerjakan lebih umum, dengan sebuah bilangan $a>0$ sebagai pengganti $\sqrt3$. Tulis $a=\tan\alpha$. Dengan $x=\tan\theta$ integralnya

$$J=\int_0^{\alpha}\ln(1+a\tan\theta)\,d\theta$$

Balik selangnya dengan $\theta\to\alpha-\theta$. Karena $\tan(\alpha-\theta)=\frac{a-\tan\theta}{1+a\tan\theta}$, berlaku

$$1+a\tan(\alpha-\theta)=\frac{1+a\tan\theta+a^2-a\tan\theta}{1+a\tan\theta}=\frac{1+a^2}{1+a\tan\theta}$$

Jadi $J=\alpha\ln(1+a^2)-J$, dan $J=\frac\alpha2\ln(1+a^2)$. Untuk $a=1$ ini hasil di (a). Untuk $a=\sqrt3$ sudutnya $\alpha=\frac\pi3$, jadi $J=\frac\pi6\ln4=0.7259$.`, r`Do it more generally, with a number $a>0$ in place of $\sqrt3$. Write $a=\tan\alpha$. With $x=\tan\theta$ the integral is

$$J=\int_0^{\alpha}\ln(1+a\tan\theta)\,d\theta$$

Reverse the interval by $\theta\to\alpha-\theta$. Since $\tan(\alpha-\theta)=\frac{a-\tan\theta}{1+a\tan\theta}$, we have

$$1+a\tan(\alpha-\theta)=\frac{1+a\tan\theta+a^2-a\tan\theta}{1+a\tan\theta}=\frac{1+a^2}{1+a\tan\theta}$$

So $J=\alpha\ln(1+a^2)-J$, and $J=\frac\alpha2\ln(1+a^2)$. For $a=1$ this is the result of (a). For $a=\sqrt3$ the angle is $\alpha=\frac\pi3$, so $J=\frac\pi6\ln4=0.7259$.`]),
    part([r`Hitung $\int_0^{\pi/2}\ln(\sin x)\,dx$. Fungsi ini menuju $-\infty$ di $x=0$, tetapi integralnya konvergen.`, r`Compute $\int_0^{\pi/2}\ln(\sin x)\,dx$. This function tends to $-\infty$ at $x=0$, but its integral converges.`], '', (-PI * log(2)) / 2, [r`Namai integralnya $K$.

**Langkah 1.** Dengan $x\to\frac\pi2-x$ kita dapat $K=\int_0^{\pi/2}\ln(\cos x)\,dx$. Jadi

$$2K=\int_0^{\pi/2}\ln(\sin x\cos x)\,dx=\int_0^{\pi/2}\ln\frac{\sin2x}2\,dx=\int_0^{\pi/2}\ln(\sin2x)\,dx-\frac\pi2\ln2$$

**Langkah 2.** Ganti $u=2x$ di integral yang tersisa: $\frac12\int_0^\pi\ln(\sin u)\,du$. Grafik sinus simetris terhadap $u=\frac\pi2$, jadi ini $\frac12\cdot2K=K$.

**Langkah 3.** Persamaannya $2K=K-\frac\pi2\ln2$, jadi $K=-\frac\pi2\ln2=-1.089$.`, r`Call the integral $K$.

**Step 1.** With $x\to\frac\pi2-x$ we get $K=\int_0^{\pi/2}\ln(\cos x)\,dx$. So

$$2K=\int_0^{\pi/2}\ln(\sin x\cos x)\,dx=\int_0^{\pi/2}\ln\frac{\sin2x}2\,dx=\int_0^{\pi/2}\ln(\sin2x)\,dx-\frac\pi2\ln2$$

**Step 2.** Substitute $u=2x$ in the integral that is left: $\frac12\int_0^\pi\ln(\sin u)\,du$. The graph of the sine is symmetric about $u=\frac\pi2$, so this is $\frac12\cdot2K=K$.

**Step 3.** The equation is $2K=K-\frac\pi2\ln2$, so $K=-\frac\pi2\ln2=-1.089$.`])),

  exam('ka-x-bangbang', 'ka-integral', 45, ['Strategi serba penuh', 'All or nothing'],
    [r`Fungsi $f$ di selang $[1,3]$ memenuhi dua syarat:

$$-1\le f(x)\le1\text{ untuk semua }x,\qquad\int_1^3f(x)\,dx=0$$

Fungsinya tidak harus kontinu, tetapi harus bisa diintegralkan. Kita mencari nilai terbesar dari

$$\int_1^3\frac{f(x)}x\,dx$$

Bayangkan $f$ sebagai laju belanja. Kamu boleh menghabiskan paling banyak 1 per satuan waktu, atau membayar kembali paling banyak 1, dan di akhir semuanya harus impas. Faktor $\frac1x$ menyatakan seberapa berharga belanja pada saat $x$.

Soal aslinya hanya bagian (a). Bagian lainnya kami tambahkan.`, r`A function $f$ on the interval $[1,3]$ satisfies two conditions:

$$-1\le f(x)\le1\text{ for all }x,\qquad\int_1^3f(x)\,dx=0$$

The function need not be continuous, but it must be integrable. We look for the largest value of

$$\int_1^3\frac{f(x)}x\,dx$$

Think of $f$ as a rate of spending. You may spend at most 1 per unit of time, or pay back at most 1, and in the end everything must balance. The factor $\frac1x$ says how valuable spending is at the moment $x$.

The original problem is only part (a). The other parts were added by us.`],
    src(r`Putnam 2014, B2 (ditulis ulang; bagian (b) sampai (d) ditambahkan)`, putnam(2014)),
    [r`Faktor $\frac1x$ lebih besar di awal selang. Coba $f=1$ di sana, dan $f=-1$ di akhir. Untuk buktinya, bandingkan fungsi itu dengan $f$ yang sembarang.`, r`The factor $\frac1x$ is larger at the beginning of the interval. Try $f=1$ there, and $f=-1$ at the end. For the proof, compare this function with an arbitrary $f$.`],
    part([r`Berapa nilai terbesarnya? Buktikan bahwa tidak ada $f$ lain yang memberi lebih.`, r`What is the largest value? Prove that no other $f$ gives more.`], '', log(4 / 3), [r`**Calonnya.** Ambil $g(x)=1$ untuk $1\le x\le2$ dan $g(x)=-1$ untuk $2<x\le3$. Kedua syarat terpenuhi, dan

$$\int_1^3\frac{g(x)}x\,dx=\ln2-(\ln3-\ln2)=\ln\frac43=0.2877$$

**Buktinya.** Ambil $f$ sembarang yang memenuhi syarat, dan tulis $h=g-f$. Karena $f\le1$, berlaku $h\ge0$ di kiri titik 2. Karena $f\ge-1$, berlaku $h\le0$ di kanannya. Selain itu $\int_1^3h=0$.

Di kiri 2 berlaku $\frac1x\ge\frac12$, dan $h\ge0$, jadi $\frac{h(x)}x\ge\frac{h(x)}2$. Di kanan 2 berlaku $\frac1x\le\frac12$, dan $h\le0$, jadi lagi $\frac{h(x)}x\ge\frac{h(x)}2$. Maka

$$\int_1^3\frac{g-f}x\,dx\ge\frac12\int_1^3h\,dx=0$$

Jadi nilai untuk $g$ paling sedikit sama besar dengan nilai untuk $f$. $\blacksquare$`, r`**The candidate.** Take $g(x)=1$ for $1\le x\le2$ and $g(x)=-1$ for $2<x\le3$. Both conditions hold, and

$$\int_1^3\frac{g(x)}x\,dx=\ln2-(\ln3-\ln2)=\ln\frac43=0.2877$$

**The proof.** Take any $f$ that satisfies the conditions, and write $h=g-f$. Since $f\le1$, we have $h\ge0$ to the left of the point 2. Since $f\ge-1$, we have $h\le0$ to its right. Also $\int_1^3h=0$.

To the left of 2 we have $\frac1x\ge\frac12$ and $h\ge0$, so $\frac{h(x)}x\ge\frac{h(x)}2$. To the right of 2 we have $\frac1x\le\frac12$ and $h\le0$, so again $\frac{h(x)}x\ge\frac{h(x)}2$. Hence

$$\int_1^3\frac{g-f}x\,dx\ge\frac12\int_1^3h\,dx=0$$

So the value for $g$ is at least as large as the value for $f$. $\blacksquare$`]),
    part([r`Syaratnya tetap sama, tetapi selangnya sekarang $[1,5]$. Berapa nilai terbesar $\int_1^5\frac{f(x)}x\,dx$?`, r`The conditions stay the same, but the interval is now $[1,5]$. What is the largest value of $\int_1^5\frac{f(x)}x\,dx$?`], '', log(9 / 5), [r`Bukti di (a) berlaku untuk setiap selang, asalkan $f$ berganti dari $1$ ke $-1$ di titik yang membuat integralnya nol. Itu titik tengahnya, yaitu 3:

$$\ln3-(\ln5-\ln3)=\ln\frac95=0.5878$$`, r`The proof in (a) holds for every interval, provided $f$ changes from $1$ to $-1$ at the point that makes its integral zero. That is the midpoint, 3:

$$\ln3-(\ln5-\ln3)=\ln\frac95=0.5878$$`]),
    part([r`Kembali ke selang $[1,3]$ dengan $-1\le f\le1$, tetapi syarat keduanya sekarang $\int_1^3f(x)\,dx=1$. Berapa nilai terbesar $\int_1^3\frac{f(x)}x\,dx$?`, r`Back to the interval $[1,3]$ with $-1\le f\le1$, but the second condition is now $\int_1^3f(x)\,dx=1$. What is the largest value of $\int_1^3\frac{f(x)}x\,dx$?`], '', log(6.25 / 3), [r`Misalkan $f=1$ sepanjang $p$ dan $f=-1$ sepanjang $2-p$. Syaratnya $p-(2-p)=1$, jadi $p=1.5$, dan pergantiannya di $x=2.5$:

$$\ln2.5-(\ln3-\ln2.5)=\ln\frac{6.25}3=0.734$$

Buktinya sama: beda kedua fungsi, $h$, masih memenuhi $\int h=0$.`, r`Let $f=1$ over a length $p$ and $f=-1$ over the length $2-p$. The condition is $p-(2-p)=1$, so $p=1.5$, and the change is at $x=2.5$:

$$\ln2.5-(\ln3-\ln2.5)=\ln\frac{6.25}3=0.734$$

The proof is the same: the difference $h$ of the two functions still satisfies $\int h=0$.`]),
    part([r`Pakai lagi syarat semula di $[1,3]$, dengan $\int_1^3f=0$. Berapa nilai terbesar $\int_1^3x\,f(x)\,dx$?`, r`Use the original conditions on $[1,3]$ again, with $\int_1^3f=0$. What is the largest value of $\int_1^3x\,f(x)\,dx$?`], '', 1, [r`Sekarang faktornya, $x$, membesar sepanjang selang. Jadi urutannya terbalik: $f=-1$ di $[1,2]$ dan $f=1$ di $[2,3]$.

$$\int_2^3x\,dx-\int_1^2x\,dx=\frac{9-4}2-\frac{4-1}2=1$$

Hasil seperti ini sering muncul di teori kendali. Kalau sebuah masukan dibatasi dan tujuannya linear, masukan terbaik selalu berada di salah satu batasnya. Strategi itu disebut kendali **bang-bang**.`, r`Now the factor, $x$, grows along the interval. So the order is reversed: $f=-1$ on $[1,2]$ and $f=1$ on $[2,3]$.

$$\int_2^3x\,dx-\int_1^2x\,dx=\frac{9-4}2-\frac{4-1}2=1$$

Results of this kind are common in control theory. If an input is limited and the goal is linear, the best input is always at one of its limits. This strategy is called **bang-bang** control.`])),

  exam('ka-x-tiga-putaran', 'ka-integral', 45, ['Persamaan yang berputar tiga kali', 'An equation that goes round in three'],
    [r`Fungsi $f$ terdefinisi untuk semua bilangan real $x$ kecuali 0 dan 1, dan memenuhi

$$f(x)+f\left(1-\frac1x\right)=\arctan x$$

untuk semua $x\ne0,1$. Di sini $\arctan x$ adalah sudut antara $-\frac\pi2$ dan $\frac\pi2$ yang tangennya $x$, dalam radian.

Persamaan seperti ini disebut **persamaan fungsional**: yang dicari bukan sebuah bilangan, melainkan seluruh fungsinya. Soal aslinya meminta $\int_0^1f(x)\,dx$, yang di sini menjadi bagian (c). Bagian (a) dan (b) adalah langkah menuju ke sana, dan bagian (d) adalah tambahan.`, r`A function $f$ is defined for all real numbers $x$ except 0 and 1, and it satisfies

$$f(x)+f\left(1-\frac1x\right)=\arctan x$$

for all $x\ne0,1$. Here $\arctan x$ is the angle between $-\frac\pi2$ and $\frac\pi2$ whose tangent is $x$, in radians.

An equation like this is called a **functional equation**: the unknown is not a number but a whole function. The original problem asks for $\int_0^1f(x)\,dx$, which is part (c) here. Parts (a) and (b) are steps on the way there, and part (d) is an addition.`],
    src(r`Putnam 2016, A3 (ditulis ulang; (a), (b), dan (d) ditambahkan)`, putnam(2016)),
    [r`Tulis $g(x)=1-\frac1x$. Hitung $g(g(x))$ dan $g(g(g(x)))$. Yang terakhir kembali ke $x$, jadi ada tiga persamaan untuk tiga nilai $f$.`, r`Write $g(x)=1-\frac1x$. Calculate $g(g(x))$ and $g(g(g(x)))$. The last one is $x$ again, so there are three equations for three values of $f$.`],
    part([r`Berapa $f(2)$?`, r`What is $f(2)$?`], '', (atan(2) - PI / 4 - atan(0.5)) / 2, [r`Masukkan $x=2$. Maka $1-\frac12=\frac12$. Lalu dari $\frac12$ kita sampai di $1-2=-1$, dan dari $-1$ di $1+1=2$. Kita kembali ke awal, dan punya tiga persamaan:

$$f(2)+f\left(\tfrac12\right)=\arctan2,\quad f\left(\tfrac12\right)+f(-1)=\arctan\tfrac12,\quad f(-1)+f(2)=\arctan(-1)$$

Jumlahkan yang pertama dan yang ketiga, lalu kurangi yang kedua:

$$2f(2)=\arctan2-\arctan\tfrac12-\frac\pi4\quad\Rightarrow\quad f(2)=-0.0710$$`, r`Insert $x=2$. Then $1-\frac12=\frac12$. From $\frac12$ we arrive at $1-2=-1$, and from $-1$ at $1+1=2$. We are back at the start, and have three equations:

$$f(2)+f\left(\tfrac12\right)=\arctan2,\quad f\left(\tfrac12\right)+f(-1)=\arctan\tfrac12,\quad f(-1)+f(2)=\arctan(-1)$$

Add the first and the third, and subtract the second:

$$2f(2)=\arctan2-\arctan\tfrac12-\frac\pi4\quad\Rightarrow\quad f(2)=-0.0710$$`]),
    part([r`Berapa $f(-1)$?`, r`What is $f(-1)$?`], '', (-PI / 4 - atan(2) + atan(0.5)) / 2, [r`Dari ketiga persamaan di (a), jumlahkan yang kedua dan yang ketiga, lalu kurangi yang pertama:

$$2f(-1)=\arctan\tfrac12-\frac\pi4-\arctan2\quad\Rightarrow\quad f(-1)=-0.714$$

Periksa dengan persamaan ketiga: $-0.714-0.071=-0.785=\arctan(-1)$. ✓`, r`From the three equations in (a), add the second and the third, and subtract the first:

$$2f(-1)=\arctan\tfrac12-\frac\pi4-\arctan2\quad\Rightarrow\quad f(-1)=-0.714$$

Check with the third equation: $-0.714-0.071=-0.785=\arctan(-1)$. ✓`]),
    part([r`Berapa $\int_0^1f(x)\,dx$?`, r`What is $\int_0^1f(x)\,dx$?`], '', (3 * PI) / 8, [r`**Langkah 1: cari $f$.** Dengan $g(x)=1-\frac1x$ berlaku $g(g(x))=1-\frac x{x-1}=\frac1{1-x}$, dan $g(g(g(x)))=x$. Cara yang sama seperti di (a) memberi

$$2f(x)=\arctan x-\arctan\frac{x-1}x+\arctan\frac1{1-x}$$

**Langkah 2: pakai simetri.** Untuk $0<x<1$, tambahkan rumus yang sama dengan $1-x$ di tempat $x$:

$$2f(x)+2f(1-x)=\left(\arctan x+\arctan\frac1x\right)+\left(\arctan(1-x)+\arctan\frac1{1-x}\right)-\arctan\frac{x-1}x-\arctan\frac x{x-1}$$

Untuk $t>0$ berlaku $\arctan t+\arctan\frac1t=\frac\pi2$, dan untuk $t<0$ jumlah itu $-\frac\pi2$. Dua kurung pertama masing-masing $\frac\pi2$. Dua suku terakhir punya $t=\frac{x-1}x<0$, jadi setelah tanda minusnya juga $\frac\pi2$. Jumlahnya $\frac{3\pi}2$.

**Langkah 3: integralkan.** Jadi $f(x)+f(1-x)=\frac{3\pi}4$. Integral $f(x)$ dan $f(1-x)$ di $[0,1]$ sama, jadi

$$\int_0^1f(x)\,dx=\frac{3\pi}8=1.178\qquad\blacksquare$$`, r`**Step 1: find $f$.** With $g(x)=1-\frac1x$ we have $g(g(x))=1-\frac x{x-1}=\frac1{1-x}$, and $g(g(g(x)))=x$. The same method as in (a) gives

$$2f(x)=\arctan x-\arctan\frac{x-1}x+\arctan\frac1{1-x}$$

**Step 2: use a symmetry.** For $0<x<1$, add the same formula with $1-x$ in place of $x$:

$$2f(x)+2f(1-x)=\left(\arctan x+\arctan\frac1x\right)+\left(\arctan(1-x)+\arctan\frac1{1-x}\right)-\arctan\frac{x-1}x-\arctan\frac x{x-1}$$

For $t>0$ we have $\arctan t+\arctan\frac1t=\frac\pi2$, and for $t<0$ this sum is $-\frac\pi2$. The first two brackets are $\frac\pi2$ each. The last two terms have $t=\frac{x-1}x<0$, so with their minus sign they also give $\frac\pi2$. The total is $\frac{3\pi}2$.

**Step 3: integrate.** So $f(x)+f(1-x)=\frac{3\pi}4$. The integrals of $f(x)$ and $f(1-x)$ over $[0,1]$ are equal, so

$$\int_0^1f(x)\,dx=\frac{3\pi}8=1.178\qquad\blacksquare$$`]),
    part([r`Ruas kanan persamaannya diganti dengan $1+x$, jadi $f(x)+f\left(1-\frac1x\right)=1+x$. Berapa $f(2)$ sekarang?`, r`The right side of the equation is replaced by $1+x$, so $f(x)+f\left(1-\frac1x\right)=1+x$. What is $f(2)$ now?`], '', 0.75, [r`Putarannya tetap $2\to\frac12\to-1\to2$. Ruas kanan ketiga persamaan sekarang $3$, $\frac32$, dan $0$. Seperti di (a):

$$2f(2)=3-\frac32+0=\frac32\quad\Rightarrow\quad f(2)=\frac34$$`, r`The cycle is still $2\to\frac12\to-1\to2$. The right sides of the three equations are now $3$, $\frac32$ and $0$. As in (a):

$$2f(2)=3-\frac32+0=\frac32\quad\Rightarrow\quad f(2)=\frac34$$`])),

  exam('ka-x-teleskop', 'ka-deret', 50, ['Teleskop trigonometri', 'A trigonometric telescope'],
    [r`Untuk setiap bilangan bulat $n\ge2$ didefinisikan

$$a_n=\sum_{k=1}^{n-1}\frac{\sin\left(\frac{(2k-1)\pi}{2n}\right)}{\cos^2\left(\frac{(k-1)\pi}{2n}\right)\cos^2\left(\frac{k\pi}{2n}\right)}$$

Soal aslinya meminta $\lim_{n\to\infty}\frac{a_n}{n^3}$, yang di sini menjadi bagian (c).

Sebuah jumlah disebut **teleskop** kalau setiap sukunya bisa ditulis sebagai selisih dua nilai yang berurutan, $b_k-b_{k-1}$. Hampir semuanya lalu saling menghapus, dan yang tersisa hanya nilai terakhir dikurangi nilai pertama.`, r`For every integer $n\ge2$ we define

$$a_n=\sum_{k=1}^{n-1}\frac{\sin\left(\frac{(2k-1)\pi}{2n}\right)}{\cos^2\left(\frac{(k-1)\pi}{2n}\right)\cos^2\left(\frac{k\pi}{2n}\right)}$$

The original problem asks for $\lim_{n\to\infty}\frac{a_n}{n^3}$, which is part (c) here.

A sum is called **telescoping** if each of its terms can be written as a difference of two successive values, $b_k-b_{k-1}$. Almost everything then cancels, and only the last value minus the first one is left.`],
    src(r`Putnam 2019, B2 (ditulis ulang; (a), (b), dan (d) ditambahkan)`, putnam(2019)),
    [r`Pakai $\cos^2A-\cos^2B=\sin(A+B)\sin(B-A)$ untuk $A=\frac{(k-1)\pi}{2n}$ dan $B=\frac{k\pi}{2n}$.`, r`Use $\cos^2A-\cos^2B=\sin(A+B)\sin(B-A)$ for $A=\frac{(k-1)\pi}{2n}$ and $B=\frac{k\pi}{2n}$.`],
    part([r`Berapa $a_2$?`, r`What is $a_2$?`], '', sqrt(2), [r`Untuk $n=2$ hanya ada suku $k=1$:

$$a_2=\frac{\sin45°}{\cos^20°\cdot\cos^245°}=\frac{1/\sqrt2}{1\cdot\frac12}=\sqrt2=1.414$$`, r`For $n=2$ there is only the term $k=1$:

$$a_2=\frac{\sin45°}{\cos^20°\cdot\cos^245°}=\frac{1/\sqrt2}{1\cdot\frac12}=\sqrt2=1.414$$`]),
    part([r`Cari rumus tertutup untuk $a_n$, yaitu rumus tanpa tanda jumlah. Berapa $a_{10}$?`, r`Find a closed formula for $a_n$, that is, a formula without a summation sign. What is $a_{10}$?`], '', 1 / Math.sin(PI / 20) ** 3 - 1 / Math.sin(PI / 20), [r`**Langkah 1: tulis suku sebagai selisih.** Dengan $A=\frac{(k-1)\pi}{2n}$ dan $B=\frac{k\pi}{2n}$ berlaku $A+B=\frac{(2k-1)\pi}{2n}$ dan $B-A=\frac\pi{2n}$. Jadi

$$\frac1{\cos^2B}-\frac1{\cos^2A}=\frac{\cos^2A-\cos^2B}{\cos^2A\cos^2B}=\sin\frac\pi{2n}\cdot\frac{\sin(A+B)}{\cos^2A\cos^2B}$$

Suku ke-$k$ dari $a_n$ adalah ruas kiri ini dibagi $\sin\frac\pi{2n}$.

**Langkah 2: jumlahkan.** Semua nilai di tengah saling menghapus:

$$a_n=\frac1{\sin\frac\pi{2n}}\left(\frac1{\cos^2\frac{(n-1)\pi}{2n}}-1\right)$$

**Langkah 3: sederhanakan.** Karena $\frac{(n-1)\pi}{2n}=\frac\pi2-\frac\pi{2n}$, kosinusnya $\sin\frac\pi{2n}$:

$$a_n=\frac1{\sin^3\frac\pi{2n}}-\frac1{\sin\frac\pi{2n}}$$

Untuk $n=10$ hasilnya 254.8. Untuk $n=2$ rumus ini memberi $2\sqrt2-\sqrt2$, sama dengan (a).`, r`**Step 1: write a term as a difference.** With $A=\frac{(k-1)\pi}{2n}$ and $B=\frac{k\pi}{2n}$ we have $A+B=\frac{(2k-1)\pi}{2n}$ and $B-A=\frac\pi{2n}$. So

$$\frac1{\cos^2B}-\frac1{\cos^2A}=\frac{\cos^2A-\cos^2B}{\cos^2A\cos^2B}=\sin\frac\pi{2n}\cdot\frac{\sin(A+B)}{\cos^2A\cos^2B}$$

The $k$-th term of $a_n$ is this left side divided by $\sin\frac\pi{2n}$.

**Step 2: add up.** All the values in the middle cancel:

$$a_n=\frac1{\sin\frac\pi{2n}}\left(\frac1{\cos^2\frac{(n-1)\pi}{2n}}-1\right)$$

**Step 3: simplify.** Since $\frac{(n-1)\pi}{2n}=\frac\pi2-\frac\pi{2n}$, the cosine is $\sin\frac\pi{2n}$:

$$a_n=\frac1{\sin^3\frac\pi{2n}}-\frac1{\sin\frac\pi{2n}}$$

For $n=10$ the result is 254.8. For $n=2$ this formula gives $2\sqrt2-\sqrt2$, the same as (a).`]),
    part([r`Berapa $\lim_{n\to\infty}\frac{a_n}{n^3}$?`, r`What is $\lim_{n\to\infty}\frac{a_n}{n^3}$?`], '', 8 / PI ** 3, [r`Untuk sudut kecil $\frac{\sin u}u\to1$. Dengan $u=\frac\pi{2n}$ itu berarti $n\sin\frac\pi{2n}\to\frac\pi2$. Dari rumus di (b)

$$\frac{a_n}{n^3}=\frac1{\left(n\sin\frac\pi{2n}\right)^3}-\frac1{n^2}\cdot\frac1{n\sin\frac\pi{2n}}\;\longrightarrow\;\left(\frac2\pi\right)^3-0=\frac8{\pi^3}=0.258\qquad\blacksquare$$`, r`For small angles $\frac{\sin u}u\to1$. With $u=\frac\pi{2n}$ this means $n\sin\frac\pi{2n}\to\frac\pi2$. From the formula in (b)

$$\frac{a_n}{n^3}=\frac1{\left(n\sin\frac\pi{2n}\right)^3}-\frac1{n^2}\cdot\frac1{n\sin\frac\pi{2n}}\;\longrightarrow\;\left(\frac2\pi\right)^3-0=\frac8{\pi^3}=0.258\qquad\blacksquare$$`]),
    part([r`Untuk $n$ yang sangat besar, berapa persen dari $a_n$ berasal dari suku terakhirnya saja, yaitu suku $k=n-1$?`, r`For very large $n$, what percentage of $a_n$ comes from its last term alone, the term $k=n-1$?`], '%', 75, [r`Dari langkah 1 di (b), suku ke-$k$ adalah $\frac1{\sin\frac\pi{2n}}\left(\frac1{\cos^2\frac{k\pi}{2n}}-\frac1{\cos^2\frac{(k-1)\pi}{2n}}\right)$. Tulis $k=n-j$, jadi $j$ menghitung dari belakang. Kosinusnya $\sin\frac{j\pi}{2n}\approx\frac{j\pi}{2n}$, dan suku itu kira-kira

$$\frac{8n^3}{\pi^3}\left(\frac1{j^2}-\frac1{(j+1)^2}\right)$$

Untuk suku terakhir, $j=1$, kurungnya $1-\frac14=\frac34$. Seluruh jumlahnya $\frac{8n^3}{\pi^3}$, jadi bagiannya 75%.`, r`By step 1 in (b), the $k$-th term is $\frac1{\sin\frac\pi{2n}}\left(\frac1{\cos^2\frac{k\pi}{2n}}-\frac1{\cos^2\frac{(k-1)\pi}{2n}}\right)$. Write $k=n-j$, so $j$ counts from the end. The cosine is $\sin\frac{j\pi}{2n}\approx\frac{j\pi}{2n}$, and the term is about

$$\frac{8n^3}{\pi^3}\left(\frac1{j^2}-\frac1{(j+1)^2}\right)$$

For the last term, $j=1$, the bracket is $1-\frac14=\frac34$. The whole sum is $\frac{8n^3}{\pi^3}$, so its share is 75%.`])),

  exam('ka-x-kosinus-kali', 'ka-aproksimasi', 40, ['Hasil kali kosinus', 'A product of cosines'],
    [r`Untuk setiap bilangan bulat positif $n$ didefinisikan

$$f_n(x)=\cos(x)\cos(2x)\cos(3x)\cdots\cos(nx)$$

Tulis $f_n''(0)$ untuk turunan keduanya di $x=0$. Soal aslinya meminta $n$ terkecil dengan $\lvert f_n''(0)\rvert>2023$, yang di sini menjadi bagian (b). Bagian lainnya kami tambahkan.`, r`For every positive integer $n$ we define

$$f_n(x)=\cos(x)\cos(2x)\cos(3x)\cdots\cos(nx)$$

Write $f_n''(0)$ for its second derivative at $x=0$. The original problem asks for the smallest $n$ with $\lvert f_n''(0)\rvert>2023$, which is part (b) here. The other parts were added by us.`],
    src(r`Putnam 2023, A1 (ditulis ulang; (a), (c), dan (d) ditambahkan)`, putnam(2023)),
    [r`Di dekat 0 berlaku $\cos kx\approx1-\frac{k^2x^2}2$. Kalikan semua faktornya, dan simpan hanya suku sampai $x^2$.`, r`Near 0 we have $\cos kx\approx1-\frac{k^2x^2}2$. Multiply all factors, and keep only the terms up to $x^2$.`],
    part([r`Berapa $f_3''(0)$?`, r`What is $f_3''(0)$?`], '', -14, [r`Kalikan tiga deret Taylor dan simpan sampai $x^2$:

$$\left(1-\frac{x^2}2\right)\left(1-\frac{4x^2}2\right)\left(1-\frac{9x^2}2\right)=1-\frac{1+4+9}2x^2+\dots$$

Koefisien $x^2$ di sebuah deret Taylor adalah $\frac{f''(0)}2$. Jadi $f_3''(0)=-(1+4+9)=-14$.`, r`Multiply three Taylor series and keep the terms up to $x^2$:

$$\left(1-\frac{x^2}2\right)\left(1-\frac{4x^2}2\right)\left(1-\frac{9x^2}2\right)=1-\frac{1+4+9}2x^2+\dots$$

The coefficient of $x^2$ in a Taylor series is $\frac{f''(0)}2$. So $f_3''(0)=-(1+4+9)=-14$.`], 0),
    part([r`Berapa $n$ terkecil dengan $\lvert f_n''(0)\rvert>2023$?`, r`What is the smallest $n$ with $\lvert f_n''(0)\rvert>2023$?`], '', 18, [r`Cara di (a) berlaku untuk setiap $n$, dan jumlah kuadratnya punya rumus yang sudah dikenal:

$$\lvert f_n''(0)\rvert=1^2+2^2+\dots+n^2=\frac{n(n+1)(2n+1)}6$$

Untuk $n=17$ nilainya $\frac{17\cdot18\cdot35}6=1785$. Untuk $n=18$ nilainya $1785+18^2=2109$. Jumlah ini selalu naik dengan $n$, jadi yang terkecil 18. $\blacksquare$`, r`The method of (a) works for every $n$, and the sum of squares has a well-known formula:

$$\lvert f_n''(0)\rvert=1^2+2^2+\dots+n^2=\frac{n(n+1)(2n+1)}6$$

For $n=17$ it is $\frac{17\cdot18\cdot35}6=1785$. For $n=18$ it is $1785+18^2=2109$. This sum always grows with $n$, so the smallest one is 18. $\blacksquare$`], 0),
    part([r`Sekarang hanya kelipatan ganjil yang dikalikan: $h_n(x)=\cos(x)\cos(3x)\cos(5x)\cdots\cos((2n-1)x)$, dengan $n$ faktor. Berapa $n$ terkecil dengan $\lvert h_n''(0)\rvert>2023$?`, r`Now only the odd multiples are multiplied: $h_n(x)=\cos(x)\cos(3x)\cos(5x)\cdots\cos((2n-1)x)$, with $n$ factors. What is the smallest $n$ with $\lvert h_n''(0)\rvert>2023$?`], '', 12, [r`Yang dijumlahkan sekarang kuadrat bilangan ganjil:

$$1^2+3^2+\dots+(2n-1)^2=\frac{n(4n^2-1)}3$$

Nilainya 1771 untuk $n=11$, dan $1771+23^2=2300$ untuk $n=12$.`, r`The numbers added are now the squares of the odd numbers:

$$1^2+3^2+\dots+(2n-1)^2=\frac{n(4n^2-1)}3$$

It is 1771 for $n=11$, and $1771+23^2=2300$ for $n=12$.`], 0),
    part([r`Taksir $f_{18}(0.01)$ tanpa mengalikan 18 kosinus.`, r`Estimate $f_{18}(0.01)$ without multiplying 18 cosines.`], '', exp(-2109 * 0.5e-4), [r`Ambil logaritmanya, supaya hasil kali menjadi jumlah. Untuk $u$ kecil $\ln\cos u\approx\ln\left(1-\frac{u^2}2\right)\approx-\frac{u^2}2$. Jadi

$$\ln f_{18}(x)\approx-\frac{x^2}2\left(1^2+2^2+\dots+18^2\right)=-\frac{2109\,x^2}2$$

Untuk $x=0.01$ itu $-0.10545$, jadi $f_{18}(0.01)\approx e^{-0.10545}=0.900$.

Kurva $e^{-cx^2}$ adalah kurva Gauss. Hasil kali banyak faktor yang masing-masing hampir satu selalu mendekati bentuk itu. Inilah inti dari teorema limit pusat di teori peluang.`, r`Take the logarithm, so that the product becomes a sum. For small $u$, $\ln\cos u\approx\ln\left(1-\frac{u^2}2\right)\approx-\frac{u^2}2$. So

$$\ln f_{18}(x)\approx-\frac{x^2}2\left(1^2+2^2+\dots+18^2\right)=-\frac{2109\,x^2}2$$

For $x=0.01$ this is $-0.10545$, so $f_{18}(0.01)\approx e^{-0.10545}=0.900$.

The curve $e^{-cx^2}$ is a Gaussian. A product of many factors that are each close to one always approaches this shape. This is the heart of the central limit theorem in probability.`])),

  exam('ka-x-kebalikan', 'ka-ekstrem', 40, ['Fungsi dan kebalikannya', 'A function and its reciprocal'],
    [r`Fungsi $f$ terdefinisi di $[0,1]$, nilainya selalu positif, dan $f$ bisa diintegralkan. Fungsi itu memenuhi

$$f(x)\cdot f(1-x)=1\text{ untuk semua }x\in[0,1]$$

Jadi nilai di dua titik yang simetris terhadap tengah selang selalu saling berkebalikan. Soal aslinya: buktikan bahwa

$$\int_0^1f(x)\,dx\ge1$$

Bagian (a) sampai (c) memeriksa tiga contoh. Buktinya ada di pembahasan (c). Bagian (d) mengubah syaratnya.`, r`A function $f$ is defined on $[0,1]$, its values are always positive, and it is integrable. It satisfies

$$f(x)\cdot f(1-x)=1\text{ for all }x\in[0,1]$$

So the values at two points that are symmetric about the middle of the interval are always reciprocals. The original problem: prove that

$$\int_0^1f(x)\,dx\ge1$$

Parts (a) to (c) examine three examples. The proof is in the solution of (c). Part (d) changes the condition.`],
    src(r`IMC 2022, Problem 1 (ditulis ulang; contoh dan bagian (d) ditambahkan)`, 'https://www.imc-math.org.uk/imc2022/imc2022day1solutions.pdf'),
    [r`Lipat selangnya di tengah, sehingga titik $x$ dan $1-x$ bertemu. Lalu pakai $u+\frac1u\ge2$ untuk $u>0$.`, r`Fold the interval in the middle, so that the points $x$ and $1-x$ meet. Then use $u+\frac1u\ge2$ for $u>0$.`],
    part([r`Periksa bahwa $f(x)=e^{x-1/2}$ memenuhi syaratnya. Berapa $\int_0^1f(x)\,dx$?`, r`Check that $f(x)=e^{x-1/2}$ satisfies the condition. What is $\int_0^1f(x)\,dx$?`], '', 2 * Math.sinh(0.5), [r`Syaratnya terpenuhi: $e^{x-1/2}\cdot e^{(1-x)-1/2}=e^0=1$. Integralnya

$$\Big[e^{x-1/2}\Big]_0^1=e^{1/2}-e^{-1/2}=1.042$$

Itu sedikit di atas 1.`, r`The condition holds: $e^{x-1/2}\cdot e^{(1-x)-1/2}=e^0=1$. The integral is

$$\Big[e^{x-1/2}\Big]_0^1=e^{1/2}-e^{-1/2}=1.042$$

This is slightly above 1.`]),
    part([r`Periksa bahwa $f(x)=\frac{1+x}{2-x}$ memenuhi syaratnya. Berapa $\int_0^1f(x)\,dx$?`, r`Check that $f(x)=\frac{1+x}{2-x}$ satisfies the condition. What is $\int_0^1f(x)\,dx$?`], '', 3 * log(2) - 1, [r`Mengganti $x$ dengan $1-x$ memberi $\frac{2-x}{1+x}$, yaitu kebalikannya. ✓

Untuk integralnya, tulis $\frac{1+x}{2-x}=\frac3{2-x}-1$. Jadi

$$\int_0^1f(x)\,dx=3\ln2-1=1.079$$`, r`Replacing $x$ by $1-x$ gives $\frac{2-x}{1+x}$, which is the reciprocal. ✓

For the integral, write $\frac{1+x}{2-x}=\frac3{2-x}-1$. So

$$\int_0^1f(x)\,dx=3\ln2-1=1.079$$`]),
    part([r`Sebuah fungsi bernilai $f(x)=4$ di $\left[0,\frac12\right)$. Syarat di atas menentukan nilainya di setengah yang lain. Berapa $\int_0^1f(x)\,dx$? Lalu buktikan pertidaksamaan umumnya.`, r`A function has the value $f(x)=4$ on $\left[0,\frac12\right)$. The condition above determines its values on the other half. What is $\int_0^1f(x)\,dx$? Then prove the general inequality.`], '', 2.125, [r`Di setengah yang lain nilainya $\frac14$, jadi integralnya $4\cdot\frac12+\frac14\cdot\frac12=2.125$.

**Bukti umum.** Pecah integralnya di $\frac12$. Di bagian kedua ganti $x$ dengan $1-x$, dan pakai $f(1-x)=\frac1{f(x)}$:

$$\int_0^1f(x)\,dx=\int_0^{1/2}\left(f(x)+f(1-x)\right)dx=\int_0^{1/2}\left(f(x)+\frac1{f(x)}\right)dx$$

Untuk $u>0$ berlaku $u+\frac1u-2=\frac{(u-1)^2}u\ge0$. Jadi fungsi di dalam integral paling sedikit 2, dan integralnya paling sedikit $\frac12\cdot2=1$. $\blacksquare$`, r`On the other half its value is $\frac14$, so the integral is $4\cdot\frac12+\frac14\cdot\frac12=2.125$.

**General proof.** Split the integral at $\frac12$. In the second part replace $x$ by $1-x$, and use $f(1-x)=\frac1{f(x)}$:

$$\int_0^1f(x)\,dx=\int_0^{1/2}\left(f(x)+f(1-x)\right)dx=\int_0^{1/2}\left(f(x)+\frac1{f(x)}\right)dx$$

For $u>0$ we have $u+\frac1u-2=\frac{(u-1)^2}u\ge0$. So the function inside the integral is at least 2, and the integral is at least $\frac12\cdot2=1$. $\blacksquare$`]),
    part([r`Syaratnya sekarang $f(x)\,f(1-x)=9$ untuk semua $x$, dan $f$ tetap positif. Berapa nilai terkecil yang mungkin untuk $\int_0^1f(x)\,dx$?`, r`The condition is now $f(x)\,f(1-x)=9$ for all $x$, and $f$ is still positive. What is the smallest possible value of $\int_0^1f(x)\,dx$?`], '', 3, [r`Lipatan yang sama memberi $\int_0^{1/2}\left(f+\frac9f\right)dx$. Di sini $u+\frac9u-6=\frac{(u-3)^2}u\ge0$, jadi integralnya paling sedikit $\frac12\cdot6=3$. Nilai itu tercapai untuk fungsi tetap $f(x)=3$, yang memenuhi syaratnya.`, r`The same folding gives $\int_0^{1/2}\left(f+\frac9f\right)dx$. Here $u+\frac9u-6=\frac{(u-3)^2}u\ge0$, so the integral is at least $\frac12\cdot6=3$. This value is reached by the constant function $f(x)=3$, which satisfies the condition.`])),
];

export const CALCULUS_EXAM_TOPICS = [
  { id: 'ka-turunan', items: DERIVATIVES }, { id: 'ka-terapan', items: USES }, { id: 'ka-integral', items: INTEGRALS },
  { id: 'ka-takhingga', items: INFINITE }, { id: 'ka-olimpiade', items: OLYMPIAD },
];
