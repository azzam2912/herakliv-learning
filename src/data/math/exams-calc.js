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
    [r`Lima soal pendek tentang teorema dasar, substitusi, dan simetri.`, r`Five short problems on the fundamental theorem, substitution and symmetry.`], {},
    [r`Untuk yang memuat $\int_0^1f$ di dalam $f$: itu cuma sebuah angka. Beri nama.`, r`Where $\int_0^1f$ appears inside $f$: it is just a number. Give it a name.`],
    part([r`$\lim_{n\to\infty}\sum_{k=1}^n\frac{n}{n^2+k^2}$?`, r`$\lim_{n\to\infty}\sum_{k=1}^n\frac{n}{n^2+k^2}$?`], '', PI / 4, [r`$\frac1n\sum\frac1{1+(k/n)^2}\to\int_0^1\frac{dx}{1+x^2}=\frac\pi4$.`, r`$\frac1n\sum\frac1{1+(k/n)^2}\to\int_0^1\frac{dx}{1+x^2}=\frac\pi4$.`]),
    part([r`$\int_0^4\frac{dx}{1+\sqrt x}$?`, r`$\int_0^4\frac{dx}{1+\sqrt x}$?`], '', 4 - 2 * log(3), [r`$x=u^2$: $\int_0^2\frac{2u\,du}{1+u}=\left[2u-2\ln(1+u)\right]_0^2=1.803$.`, r`$x=u^2$: $\int_0^2\frac{2u\,du}{1+u}=\left[2u-2\ln(1+u)\right]_0^2=1.803$.`]),
    part([r`$F(x)=\int_x^{x^2}\ln t\,dt$. $F'(2)$?`, r`$F(x)=\int_x^{x^2}\ln t\,dt$. $F'(2)$?`], '', 7 * log(2), [r`$2x\ln x^2-\ln x=8\ln2-\ln2=4.852$.`, r`$2x\ln x^2-\ln x=8\ln2-\ln2=4.852$.`]),
    part([r`$\int_0^\pi x\sin^2x\,dx$?`, r`$\int_0^\pi x\sin^2x\,dx$?`], '', PI ** 2 / 4, [r`$x\to\pi-x$ memberi $2I=\pi\int_0^\pi\sin^2x\,dx=\frac{\pi^2}2$, jadi $I=2.467$.`, r`$x\to\pi-x$ gives $2I=\pi\int_0^\pi\sin^2x\,dx=\frac{\pi^2}2$, so $I=2.467$.`]),
    part([r`$f(x)=x^2+\frac12\int_0^1f(t)\,dt$. Berapa $f(1)$?`, r`$f(x)=x^2+\frac12\int_0^1f(t)\,dt$. What is $f(1)$?`], '', 4 / 3, [r`Sebut $m=\int_0^1f$. Integralkan: $m=\frac13+\frac m2$, $m=\frac23$. $f(1)=1+\frac13$.`, r`Call $m=\int_0^1f$. Integrate: $m=\frac13+\frac m2$, $m=\frac23$. $f(1)=1+\frac13$.`])),

  exam('ka-x-pakai', 'ka-pakai', 35, ['Potong tipis, jumlahkan', 'Slice thinly, add up'],
    [r`Daerah $D$ dibatasi $y=x^2$ dan $y=2x$.`, r`The region $D$ is bounded by $y=x^2$ and $y=2x$.`], {},
    [r`Tulis satu potong dulu. Untuk kerja: gaya di ketinggian itu, bukan gaya awalnya.`, r`Write one slice first. For work: the force at that height, not the initial force.`],
    part([r`Volume saat $D$ diputar di sumbu $x$?`, r`The volume when $D$ turns about the $x$ axis?`], '', (64 * PI) / 15, [r`Cincin: $\pi\int_0^2(4x^2-x^4)dx=\pi\left(\frac{32}3-\frac{32}5\right)=13.40$.`, r`Washers: $\pi\int_0^2(4x^2-x^4)dx=\pi\left(\frac{32}3-\frac{32}5\right)=13.40$.`]),
    part([r`Volume saat $D$ diputar di sumbu $y$?`, r`The volume when $D$ turns about the $y$ axis?`], '', (8 * PI) / 3, [r`Kulit: $2\pi\int_0^2x(2x-x^2)dx=2\pi\left(\frac{16}3-4\right)=8.378$.`, r`Shells: $2\pi\int_0^2x(2x-x^2)dx=2\pi\left(\frac{16}3-4\right)=8.378$.`]),
    part([r`RMS sinus 10 V puncak yang disearahkan setengah gelombang?`, r`The RMS of a half-wave rectified sine of 10 V peak?`], 'V', 5, [r`Setengah daya sinus penuh: $\frac{10}{\sqrt2}\cdot\frac1{\sqrt2}$.`, r`Half the power of the full sine: $\frac{10}{\sqrt2}\cdot\frac1{\sqrt2}$.`]),
    part([r`Arus induktor naik lurus dari 2 A ke 5 A lalu turun lurus lagi, berulang. RMS-nya?`, r`An inductor current rises linearly from 2 A to 5 A and falls linearly back, over and over. Its RMS?`], 'A', sqrt(13), [r`$\frac{a^2+ab+b^2}3=\frac{4+10+25}3=13$. Pembagian naik dan turunnya nggak berpengaruh.`, r`$\frac{a^2+ab+b^2}3=\frac{4+10+25}3=13$. How the time splits between rise and fall does not matter.`]),
    part([r`Ember berisi 20 kg air ditarik naik 10 m dengan rantai 2 kg/m. Airnya bocor merata dan tinggal 12 kg di atas. Kerjanya, dengan $g=9.8$ m/s² (abaikan massa ember)?`, r`A bucket with 20 kg of water is pulled up 10 m on a 2 kg/m chain. The water leaks evenly and 12 kg is left at the top. The work, with $g=9.8$ m/s² (ignore the bucket's mass)?`], 'J', 2548, [r`$g\int_0^{10}\left[(20-0.8y)+2(10-y)\right]dy=9.8\,(160+100)$.`, r`$g\int_0^{10}\left[(20-0.8y)+2(10-y)\right]dy=9.8\,(160+100)$.`])),

  exam('ka-x-numerik', 'ka-numerik', 30, ['Lima titik dari osiloskop', 'Five points from an oscilloscope'],
    [r`Arus diukur tiap 2 ms: 0, 3, 5, 4, 2 A.`, r`A current is measured every 2 ms: 0, 3, 5, 4, 2 A.`], {},
    [r`Untuk muatan dalam mC, pakai $h=2$ ms dan arus dalam A.`, r`For charge in mC, use $h=2$ ms and currents in A.`],
    part([r`Muatannya menurut Simpson, dalam mC?`, r`The charge by Simpson, in mC?`], '', 80 / 3, [r`$\frac23(0+12+10+16+2)=26.7$.`, r`$\frac23(0+12+10+16+2)=26.7$.`]),
    part([r`Menurut trapesium, dalam mC?`, r`By trapezoids, in mC?`], '', 26, [r`$2(0+3+5+4+1)$. Terlalu kecil, karena datanya melengkung ke bawah.`, r`$2(0+3+5+4+1)$. Too small, because the data curves downwards.`]),
    part([r`$T_5$ untuk $\int_0^1x^2dx$ meleset berapa?`, r`By how much is $T_5$ for $\int_0^1x^2dx$ off?`], '', 1 / 150, [r`$f''=2$ tetap, jadi batasnya tepat: $\frac{2}{12\cdot25}=0.00667$.`, r`$f''=2$ is constant, so the bound is exact: $\frac{2}{12\cdot25}=0.00667$.`]),
    part([r`$n$ terkecil yang **dijamin** oleh $\frac{M(b-a)^3}{12n^2}$ memberi $\int_1^3\ln x\,dx$ sampai $10^{-4}$ dengan trapesium?`, r`The smallest $n$ for which $\frac{M(b-a)^3}{12n^2}$ **guarantees** $\int_1^3\ln x\,dx$ to $10^{-4}$ with trapezoids?`], '', 82, [r`$|f''|=\frac1{x^2}\le1$. $\frac8{12n^2}\le10^{-4}$: $n\ge81.6$.`, r`$|f''|=\frac1{x^2}\le1$. $\frac8{12n^2}\le10^{-4}$: $n\ge81.6$.`], 0),
    part([r`$S_2$ untuk $\int_0^1x^4dx$ meleset berapa?`, r`By how much is $S_2$ for $\int_0^1x^4dx$ off?`], '', 1 / 120, [r`$\frac16\left(0+\frac4{16}+1\right)=\frac5{24}$, dikurangi $\frac15$: 0.00833. Derajat empat adalah yang pertama gagal.`, r`$\frac16\left(0+\frac4{16}+1\right)=\frac5{24}$, minus $\frac15$: 0.00833. Degree four is the first to fail.`])),

  exam('ka-x-teknik', 'ka-teknik', 40, ['Lima integral, lima alat', 'Five integrals, five tools'],
    [r`Semua nilainya punya bentuk tepat. Cari bentuk itu dulu, baru angkanya.`, r`Each has an exact value. Find it first, then the number.`], {},
    [r`Untuk yang ketiga, $\cos^2=1-\sin^2$ dan $W_n$. Untuk yang kelima, $x=2\sin\theta$.`, r`For the third, $\cos^2=1-\sin^2$ and $W_n$. For the fifth, $x=2\sin\theta$.`],
    part([r`$\int_0^1x^2e^{-x}dx$?`, r`$\int_0^1x^2e^{-x}dx$?`], '', 2 - 5 / Math.E, [r`$\left[-(x^2+2x+2)e^{-x}\right]_0^1=2-\frac5e=0.1606$.`, r`$\left[-(x^2+2x+2)e^{-x}\right]_0^1=2-\frac5e=0.1606$.`]),
    part([r`$\int_0^1\frac{dx}{(x+1)(x^2+1)}$?`, r`$\int_0^1\frac{dx}{(x+1)(x^2+1)}$?`], '', log(2) / 4 + PI / 8, [r`$\frac12\left[\frac1{x+1}+\frac{1-x}{x^2+1}\right]$: $\frac12\ln2-\frac14\ln2+\frac\pi8=0.566$.`, r`$\frac12\left[\frac1{x+1}+\frac{1-x}{x^2+1}\right]$: $\frac12\ln2-\frac14\ln2+\frac\pi8=0.566$.`]),
    part([r`$\int_0^{\pi/2}\sin^4x\cos^2x\,dx$?`, r`$\int_0^{\pi/2}\sin^4x\cos^2x\,dx$?`], '', PI / 32, [r`$W_4-W_6=\frac{3\pi}{16}\left(1-\frac56\right)=0.0982$.`, r`$W_4-W_6=\frac{3\pi}{16}\left(1-\frac56\right)=0.0982$.`]),
    part([r`$\int_1^e(\ln x)^2dx$?`, r`$\int_1^e(\ln x)^2dx$?`], '', Math.E - 2, [r`Dua kali parsial: $\left[x\ln^2x-2x\ln x+2x\right]_1^e=e-2=0.718$.`, r`Parts twice: $\left[x\ln^2x-2x\ln x+2x\right]_1^e=e-2=0.718$.`]),
    part([r`$\int_0^2x^2\sqrt{4-x^2}\,dx$?`, r`$\int_0^2x^2\sqrt{4-x^2}\,dx$?`], '', PI, [r`$16\int_0^{\pi/2}\sin^2\theta\cos^2\theta\,d\theta=16\cdot\frac\pi{16}=3.142$.`, r`$16\int_0^{\pi/2}\sin^2\theta\cos^2\theta\,d\theta=16\cdot\frac\pi{16}=3.142$.`])),
];

const INFINITE = [
  exam('ka-x-polar', 'ka-polar', 35, ['Astroid, spiral, dan mikrofon', 'An astroid, a spiral and a microphone'],
    [r`Astroid: $x=\cos^3t$, $y=\sin^3t$, jejak titik di roda yang berguling di dalam lingkaran 4 kali lebih besar.`, r`The astroid: $x=\cos^3t$, $y=\sin^3t$, traced by a point on a wheel rolling inside a circle 4 times larger.`], {},
    [r`Kecepatan titiknya $3|\sin t\cos t|$. Jangan lupa nilai mutlaknya.`, r`The point moves at speed $3|\sin t\cos t|$. Mind the absolute value.`],
    part([r`Kelilingnya?`, r`Its perimeter?`], '', 6, [r`$4\int_0^{\pi/2}3\sin t\cos t\,dt=4\cdot\frac32$.`, r`$4\int_0^{\pi/2}3\sin t\cos t\,dt=4\cdot\frac32$.`]),
    part([r`Luasnya?`, r`Its area?`], '', (3 * PI) / 8, [r`$\frac12\int(x\dot y-y\dot x)dt=\frac32\int_0^{2\pi}\sin^2t\cos^2t\,dt=1.178$.`, r`$\frac12\int(x\dot y-y\dot x)dt=\frac32\int_0^{2\pi}\sin^2t\cos^2t\,dt=1.178$.`]),
    part([r`Luas di dalam $r=3\sin\theta$ dan di luar $r=1+\sin\theta$?`, r`The area inside $r=3\sin\theta$ and outside $r=1+\sin\theta$?`], '', PI, [r`Berpotongan di $\sin\theta=\frac12$. $\frac12\int_{\pi/6}^{5\pi/6}(8\sin^2\theta-1-2\sin\theta)d\theta=\pi=3.142$.`, r`They cross at $\sin\theta=\frac12$. $\frac12\int_{\pi/6}^{5\pi/6}(8\sin^2\theta-1-2\sin\theta)d\theta=\pi=3.142$.`]),
    part([r`Panjang spiral $r=e^{\theta/2}$ untuk satu putaran pertama, $0\le\theta\le2\pi$?`, r`The length of the spiral $r=e^{\theta/2}$ over its first turn, $0\le\theta\le2\pi$?`], '', sqrt(5) * (exp(PI) - 1), [r`$\sqrt{r^2+\frac{r^2}4}=\frac{\sqrt5}2e^{\theta/2}$, jadi $\sqrt5(e^\pi-1)=49.5$.`, r`$\sqrt{r^2+\frac{r^2}4}=\frac{\sqrt5}2e^{\theta/2}$, so $\sqrt5(e^\pi-1)=49.5$.`]),
    part([r`Berapa persen luas kardioid $r=1+\cos\theta$ ada di sisi depan, $|\theta|<90°$?`, r`What percentage of the area of the cardioid $r=1+\cos\theta$ lies in front, $|\theta|<90°$?`], '%', (100 * (0.75 * PI + 2)) / (1.5 * PI), [r`$\int_0^{\pi/2}(1+\cos\theta)^2d\theta=\frac{3\pi}4+2=4.356$ dari $\frac{3\pi}2=4.712$: 92.4%.`, r`$\int_0^{\pi/2}(1+\cos\theta)^2d\theta=\frac{3\pi}4+2=4.356$ out of $\frac{3\pi}2=4.712$: 92.4%.`])),

  exam('ka-x-takwajar', 'ka-takwajar', 30, ['Sampai tak hingga', 'All the way to infinity'],
    [r`Lima soal pendek. Periksa dulu apakah integralnya konvergen.`, r`Five short problems. First check that the integrals converge.`], {},
    [r`Untuk pangkat yang bergerak, ambil logaritma. Untuk penyebut kuadratik, lengkapkan kuadrat.`, r`For a moving exponent take logarithms. For a quadratic denominator complete the square.`],
    part([r`$\lim_{x\to0}(\cos x)^{1/x^2}$?`, r`$\lim_{x\to0}(\cos x)^{1/x^2}$?`], '', exp(-0.5), [r`$\frac{\ln\cos x}{x^2}\to\frac{-\tan x}{2x}\to-\frac12$, jadi 0.607.`, r`$\frac{\ln\cos x}{x^2}\to\frac{-\tan x}{2x}\to-\frac12$, so 0.607.`]),
    part([r`$\int_0^\infty x^2e^{-2x}dx$?`, r`$\int_0^\infty x^2e^{-2x}dx$?`], '', 0.25, [r`$\frac{2!}{2^3}$.`, r`$\frac{2!}{2^3}$.`]),
    part([r`$\int_0^\infty\frac{dx}{x^2+4x+8}$?`, r`$\int_0^\infty\frac{dx}{x^2+4x+8}$?`], '', PI / 8, [r`$(x+2)^2+4$: $\frac12\left(\frac\pi2-\frac\pi4\right)=0.393$.`, r`$(x+2)^2+4$: $\frac12\left(\frac\pi2-\frac\pi4\right)=0.393$.`]),
    part([r`Pulsa $v=10e^{-t/\tau}$ V dengan $\tau=2$ ms di 50 Ω. Energi totalnya?`, r`A pulse $v=10e^{-t/\tau}$ V with $\tau=2$ ms across 50 Ω. Its total energy?`], 'J', 0.002, [r`$\frac{V^2}R\int_0^\infty e^{-2t/\tau}dt=\frac{V^2\tau}{2R}=2$ mJ.`, r`$\frac{V^2}R\int_0^\infty e^{-2t/\tau}dt=\frac{V^2\tau}{2R}=2$ mJ.`]),
    part([r`$\int_1^\infty\frac{dx}{x^3}$ dihitung numerik hanya sampai $B$. $B$ berapa supaya ekor yang dibuang tepat $10^{-4}$?`, r`$\int_1^\infty\frac{dx}{x^3}$ is computed only up to $B$. Which $B$ makes the tail left out exactly $10^{-4}$?`], '', sqrt(5000), [r`$\frac1{2B^2}=10^{-4}$: $B=70.7$.`, r`$\frac1{2B^2}=10^{-4}$: $B=70.7$.`])),

  exam('ka-x-deret', 'ka-deret', 35, ['Menjumlahkan tanpa akhir', 'Sums without end'],
    [r`Teleskop, turunan deret geometri, dan Taylor.`, r`Telescoping, differentiated geometric series, and Taylor.`], {},
    [r`Untuk turunan tinggi di 0, baca koefisien deretnya dan kalikan $n!$.`, r`For high derivatives at 0, read the series coefficient and multiply by $n!$.`],
    part([r`$\sum_{k=1}^\infty\frac1{k(k+2)}$?`, r`$\sum_{k=1}^\infty\frac1{k(k+2)}$?`], '', 0.75, [r`$\frac12\left(\frac1k-\frac1{k+2}\right)$: yang tersisa $\frac12\left(1+\frac12\right)$.`, r`$\frac12\left(\frac1k-\frac1{k+2}\right)$: what is left is $\frac12\left(1+\frac12\right)$.`]),
    part([r`$\sum_{k=0}^\infty\frac{k+1}{4^k}$?`, r`$\sum_{k=0}^\infty\frac{k+1}{4^k}$?`], '', 16 / 9, [r`$\sum(k+1)x^k=\frac1{(1-x)^2}$ di $x=\frac14$.`, r`$\sum(k+1)x^k=\frac1{(1-x)^2}$ at $x=\frac14$.`]),
    part([r`Turunan ke-6 dari $e^{-x^2}$ di 0?`, r`The 6th derivative of $e^{-x^2}$ at 0?`], '', -120, [r`Koefisien $x^6$ adalah $-\frac1{3!}$, dikali $6!=720$.`, r`The coefficient of $x^6$ is $-\frac1{3!}$, times $6!=720$.`], 0),
    part([r`Jari-jari konvergensi $\sum\frac{(k!)^2}{(2k)!}x^k$?`, r`The radius of convergence of $\sum\frac{(k!)^2}{(2k)!}x^k$?`], '', 4, [r`$\frac{(k+1)^2}{(2k+1)(2k+2)}\to\frac14$.`, r`$\frac{(k+1)^2}{(2k+1)(2k+2)}\to\frac14$.`]),
    part([r`$\int_0^1\frac{\sin x}xdx$?`, r`$\int_0^1\frac{\sin x}xdx$?`], '', 1 - 1 / 18 + 1 / 600 - 1 / 35280, [r`$1-\frac1{3\cdot3!}+\frac1{5\cdot5!}-\frac1{7\cdot7!}=0.94608$. Galatnya di bawah $\frac1{9\cdot9!}=3\cdot10^{-7}$.`, r`$1-\frac1{3\cdot3!}+\frac1{5\cdot5!}-\frac1{7\cdot7!}=0.94608$. The error is below $\frac1{9\cdot9!}=3\cdot10^{-7}$.`])),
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
