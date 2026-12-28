// Complex variables 1–5: the plane, analytic functions, Cauchy's theorem and formula, harmonic functions. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const ANALYTIC = [
lesson('vk-bidang', 'vk-analitik', 'Bidang kompleks ¦ The complex plane', 'Bab ini menjelaskan bilangan kompleks sebagai titik di bidang, arti perkaliannya sebagai putaran, akar kesatuan, dan mengapa logaritma harus dipotong. ¦ This chapter explains complex numbers as points in a plane, what their multiplication means as a rotation, the roots of unity, and why the logarithm must be cut.', String.raw`
. Persamaan $x^2=-1$ tidak punya jawaban di garis bilangan, karena kuadrat bilangan real tidak pernah negatif. Kalau kita tetap menambahkan sebuah bilangan $i$ dengan $i^2=-1$, ternyata tidak ada yang rusak, dan banyak hal malah menjadi lebih sederhana. [Fasor](#/circuits/lessons/fasor) di teori rangkaian adalah salah satu contohnya. ¦ The equation $x^2=-1$ has no answer on the number line, because the square of a real number is never negative. If we add a number $i$ with $i^2=-1$ anyway, nothing turns out to break, and many things even become simpler. [Phasors](#/circuits/lessons/fasor) in circuit theory are one example.
. Mata kuliah ini membahas **fungsi** dari bilangan kompleks. Hasilnya mengejutkan: fungsi yang bisa diturunkan satu kali di bidang kompleks sudah ditentukan seluruhnya oleh nilainya di sebuah lingkaran kecil. Bab ini menyiapkan bilangannya dulu. ¦ This course is about **functions** of complex numbers. Its result is surprising: a function that can be differentiated once in the complex plane is completely determined by its values on one small circle. This chapter first prepares the numbers.
: Bilangan kompleks ¦ Complex number :: $z=x+iy$ dengan $x$ dan $y$ real dan $i^2=-1$. $x=\operatorname{Re}z$ adalah bagian realnya dan $y=\operatorname{Im}z$ bagian imajinernya. Di teknik elektro $i$ sering ditulis $j$, supaya tidak tertukar dengan arus. ¦ $z=x+iy$ with $x$ and $y$ real and $i^2=-1$. $x=\operatorname{Re}z$ is its real part and $y=\operatorname{Im}z$ its imaginary part. Electrical engineers often write $j$ for $i$, so that it is not confused with a current.
: Bidang kompleks ¦ Complex plane :: bidang tempat $z=x+iy$ digambar sebagai titik $(x,y)$. ¦ the plane in which $z=x+iy$ is drawn as the point $(x,y)$.
: Konjugat ¦ Complex conjugate :: $\bar z=x-iy$, cermin $z$ terhadap sumbu real. Berlaku $z\bar z=x^2+y^2=|z|^2$. ¦ $\bar z=x-iy$, the mirror image of $z$ in the real axis. It satisfies $z\bar z=x^2+y^2=|z|^2$.
# Kali berarti putar dan regang ¦ To multiply is to turn and stretch
. Menjumlahkan bilangan kompleks sama dengan menjumlahkan panah. Untuk perkalian lebih baik menggambarkan titiknya dengan jarak dan sudut. ¦ Adding complex numbers is adding arrows. For multiplication it is better to describe the point by a distance and an angle.
: Bentuk polar ¦ Polar form :: $z=re^{i\theta}$, dengan $r=|z|$ jaraknya dari 0, $\theta=\arg z$ sudutnya dari sumbu real positif, dan $e^{i\theta}=\cos\theta+i\sin\theta$ ([rumus Euler](#/math/lessons/pd-fasor)). ¦ $z=re^{i\theta}$, with $r=|z|$ its distance from 0, $\theta=\arg z$ its angle from the positive real axis, and $e^{i\theta}=\cos\theta+i\sin\theta$ ([Euler’s formula](#/math/lessons/pd-fasor)).
{! (De Moivre) $re^{i\theta}\cdot\rho e^{i\phi}=r\rho\,e^{i(\theta+\phi)}$. Karena itu $(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta$ untuk setiap $n$ bulat. ¦ (De Moivre) $re^{i\theta}\cdot\rho e^{i\phi}=r\rho\,e^{i(\theta+\phi)}$. Hence $(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta$ for every whole $n$.
. **Asumsi:** $e^{i\theta}$ berarti $\cos\theta+i\sin\theta$, dan $i^2=-1$. ¦ **Assumption:** $e^{i\theta}$ means $\cos\theta+i\sin\theta$, and $i^2=-1$.
. **Langkah 1: kalikan.** $e^{i\theta}e^{i\phi}=(\cos\theta\cos\phi-\sin\theta\sin\phi)+i(\sin\theta\cos\phi+\cos\theta\sin\phi)$. Menurut rumus jumlah sudut itu sama dengan $\cos(\theta+\phi)+i\sin(\theta+\phi)$. ¦ **Step 1: multiply out.** $e^{i\theta}e^{i\phi}=(\cos\theta\cos\phi-\sin\theta\sin\phi)+i(\sin\theta\cos\phi+\cos\theta\sin\phi)$. By the angle-sum formulas this equals $\cos(\theta+\phi)+i\sin(\theta+\phi)$.
. **Langkah 2: ulangi.** Mengalikan $n$ kali memberi rumus untuk $n\ge0$. Untuk $n<0$ pakai $\frac1{e^{i\theta}}=e^{-i\theta}$, karena hasil kali keduanya 1. $\blacksquare$ ¦ **Step 2: repeat.** Multiplying $n$ times gives the formula for $n\ge0$. For $n<0$ use $\frac1{e^{i\theta}}=e^{-i\theta}$, because the product of the two is 1. $\blacksquare$
. **Artinya.** Mengalikan dengan $\rho e^{i\phi}$ memutar setiap titik sebesar $\phi$ dan meregangkannya $\rho$ kali. ¦ **What it means.** Multiplying by $\rho e^{i\phi}$ turns every point through $\phi$ and stretches it by a factor $\rho$.
. **Batas berlakunya:** untuk pangkat pecahan rumus itu hanya memberi **satu** dari beberapa jawaban. $(-1)^{1/2}$ misalnya adalah $i$ dan juga $-i$. ¦ **Where it stops:** for fractional powers the formula gives only **one** of several answers. $(-1)^{1/2}$, for example, is $i$ and also $-i$.
}
{= Cari semua $z$ dengan $z^3=8i$. ¦ Find all $z$ with $z^3=8i$.
. **Bentuk polar.** $8i$ berjarak 8 dan bersudut $\frac\pi2$. Sudutnya boleh ditambah kelipatan $2\pi$, jadi $8i=8e^{i(\pi/2+2\pi k)}$ untuk setiap $k$ bulat. ¦ **Polar form.** $8i$ has the distance 8 and the angle $\frac\pi2$. Multiples of $2\pi$ may be added to the angle, so $8i=8e^{i(\pi/2+2\pi k)}$ for every whole $k$.
. **Ambil akar pangkat tiga.** $z=2e^{i(\pi/6+2\pi k/3)}$. Untuk $k=0,1,2$ didapat $\sqrt3+i$, $-\sqrt3+i$ dan $-2i$. Sesudah itu nilainya berulang. ¦ **Take the cube root.** $z=2e^{i(\pi/6+2\pi k/3)}$. For $k=0,1,2$ this gives $\sqrt3+i$, $-\sqrt3+i$ and $-2i$. After that the values repeat.
. **Periksa.** Jumlah ketiganya 0, dan itu cocok dengan $z^3-8i$, yang tidak punya suku $z^2$. ¦ **Check.** The three add up to 0, and that fits $z^3-8i$, which has no term in $z^2$.
}
# Akar kesatuan ¦ Roots of unity
: Akar kesatuan ¦ Roots of unity :: $n$ penyelesaian dari $z^n=1$, yaitu $\omega^k$ dengan $\omega=e^{2\pi i/n}$ dan $k=0,1,\dots,n-1$. Mereka titik-titik sudut sebuah segi-$n$ beraturan di lingkaran $|z|=1$. ¦ the $n$ solutions of $z^n=1$, namely $\omega^k$ with $\omega=e^{2\pi i/n}$ and $k=0,1,\dots,n-1$. They are the corners of a regular $n$-gon on the circle $|z|=1$.
& vk-segi Akar kesatuan, dan gambarnya setelah semua titik dipangkatkan dua. Kalau $n$ genap, hasilnya cuma $\frac n2$ titik: itulah penghematan di FFT. ¦ The roots of unity, and what they become when every point is squared. For even $n$ only $\frac n2$ points are left: that is the saving in the FFT.
{! $\sum_{k=0}^{n-1}\omega^{mk}=n$ kalau $n$ membagi $m$, dan $0$ kalau tidak. Selain itu $\prod_{k=1}^{n-1}(1-\omega^k)=n$. ¦ $\sum_{k=0}^{n-1}\omega^{mk}=n$ if $n$ divides $m$, and $0$ otherwise. Moreover $\prod_{k=1}^{n-1}(1-\omega^k)=n$.
. **Asumsi:** $n\ge2$ dan $m$ bilangan bulat. ¦ **Assumption:** $n\ge2$ and $m$ is a whole number.
. **Langkah 1: jumlahnya.** Sebut $q=\omega^m$. Kalau $n$ membagi $m$, $q=1$ dan semua sukunya 1. Kalau tidak, $q\ne1$, dan deret geometrinya $\frac{q^n-1}{q-1}=0$, karena $q^n=(\omega^n)^m=1$. ¦ **Step 1: the sum.** Call $q=\omega^m$. If $n$ divides $m$, $q=1$ and all terms are 1. If not, $q\ne1$, and the geometric series is $\frac{q^n-1}{q-1}=0$, because $q^n=(\omega^n)^m=1$.
. **Langkah 2: hasil kalinya.** $z^n-1$ punya akar-akar $\omega^k$, dan salah satunya 1. Jadi $\prod_{k=1}^{n-1}(z-\omega^k)=\frac{z^n-1}{z-1}=1+z+\dots+z^{n-1}$. Masukkan $z=1$. $\blacksquare$ ¦ **Step 2: the product.** $z^n-1$ has the roots $\omega^k$, one of which is 1. So $\prod_{k=1}^{n-1}(z-\omega^k)=\frac{z^n-1}{z-1}=1+z+\dots+z^{n-1}$. Put $z=1$. $\blacksquare$
. **Artinya.** Rumus pertama mengatakan bahwa kolom-kolom [transformasi Fourier diskrit](#/signals/lessons/dft) saling tegak lurus. Rumus kedua mengatakan bahwa hasil kali jarak dari satu sudut segi-$n$ ke semua sudut yang lain tepat $n$. ¦ **What it means.** The first formula says that the columns of the [discrete Fourier transform](#/signals/lessons/dft) are orthogonal. The second says that the product of the distances from one corner of the $n$-gon to all the others is exactly $n$.
. **Batas berlakunya:** rumus ini untuk segi-$n$ yang berpusat di 0 dan berjari-jari 1. Untuk jari-jari $R$ hasil kali jaraknya menjadi $nR^{n-1}$. ¦ **Where it stops:** this formula is for an $n$-gon centred at 0 with radius 1. For radius $R$ the product of the distances becomes $nR^{n-1}$.
}
# Logaritma harus dipotong ¦ The logarithm must be cut
. Logaritma $w$ dari $z$ adalah jawaban dari $e^w=z$. Untuk $z=re^{i\theta}$ jawabannya $w=\ln r+i\theta$. Tetapi sudut $\theta+2\pi$ menunjuk ke titik yang sama, jadi $w=\ln r+i(\theta+2\pi k)$ benar untuk setiap $k$ bulat. ¦ The logarithm $w$ of $z$ is the answer of $e^w=z$. For $z=re^{i\theta}$ the answer is $w=\ln r+i\theta$. But the angle $\theta+2\pi$ points to the same place, so $w=\ln r+i(\theta+2\pi k)$ is correct for every whole $k$.
: Cabang ¦ Branch :: pilihan satu dari nilai-nilai itu di setiap titik, sehingga didapat sebuah fungsi biasa. ¦ a choice of one of those values at every point, so that an ordinary function results.
: Cabang utama $\operatorname{Log}z$ ¦ Principal branch $\operatorname{Log}z$ :: cabang dengan $-\pi<\theta\le\pi$. Kalau kita menyeberangi sumbu real negatif, nilainya melompat sebesar $2\pi i$. Garis lompatan itu disebut **potongan cabang**. ¦ the branch with $-\pi<\theta\le\pi$. When we cross the negative real axis, its value jumps by $2\pi i$. That line of jumps is called the **branch cut**.
. Bisakah lompatan itu dihindari dengan pilihan yang lebih pintar? Tidak. ¦ Could that jump be avoided by a cleverer choice? No.
{! Tidak ada fungsi $L$ yang kontinu di seluruh lingkaran $|z|=1$ dan memenuhi $e^{L(z)}=z$ di sana. ¦ There is no function $L$ that is continuous on the whole circle $|z|=1$ and satisfies $e^{L(z)}=z$ there.
. **Asumsi:** andaikan fungsi seperti itu ada. Kita mencari pertentangan. ¦ **Assumption:** suppose such a function exists. We look for a contradiction.
. **Langkah 1: sebuah bilangan bulat.** Untuk $0\le t\le2\pi$ ambil $g(t)=\frac{L(e^{it})-it}{2\pi i}$. Karena $e^{L(e^{it})-it}=1$, $g(t)$ selalu sebuah bilangan bulat. ¦ **Step 1: a whole number.** For $0\le t\le2\pi$ take $g(t)=\frac{L(e^{it})-it}{2\pi i}$. As $e^{L(e^{it})-it}=1$, $g(t)$ is always a whole number.
. **Langkah 2: ia konstan.** Fungsi kontinu yang hanya punya nilai bulat tidak bisa berubah, jadi $g(2\pi)=g(0)$. ¦ **Step 2: it is constant.** A continuous function with only whole values cannot change, so $g(2\pi)=g(0)$.
. **Langkah 3: pertentangannya.** $e^{2\pi i}=e^0$ adalah titik yang sama, jadi $L$ di sana sama, dan $g(2\pi)=g(0)-1$. $\blacksquare$ ¦ **Step 3: the contradiction.** $e^{2\pi i}=e^0$ is the same point, so $L$ is the same there, and $g(2\pi)=g(0)-1$. $\blacksquare$
. **Batas berlakunya:** di daerah yang tidak mengelilingi 0 cabang yang kontinu memang ada. Jadi lompatan itu datang dari mengelilingi titik asal, bukan dari rumusnya. ¦ **Where it stops:** on a region that does not go around 0 a continuous branch does exist. So the jump comes from going round the origin, not from the formula.
}
. Pangkat dengan eksponen apa pun didefinisikan lewat logaritma: $z^a=e^{a\log z}$. Kalau $a$ bukan bilangan bulat, ada lebih dari satu nilai. ¦ Powers with any exponent are defined through the logarithm: $z^a=e^{a\log z}$. If $a$ is not a whole number, there is more than one value.
{= Cari semua nilai $i^i$. ¦ Find all values of $i^i$.
. **Logaritmanya.** $i$ berjarak 1 dan bersudut $\frac\pi2$, jadi $\log i=i\left(\frac\pi2+2\pi k\right)$. ¦ **The logarithm.** $i$ has the distance 1 and the angle $\frac\pi2$, so $\log i=i\left(\frac\pi2+2\pi k\right)$.
. **Kalikan dengan $i$.** $i^i=e^{i\log i}=e^{-\pi/2-2\pi k}$. Semua nilainya **real**. Cabang utama memberi $e^{-\pi/2}=0.2079$. ¦ **Multiply by $i$.** $i^i=e^{i\log i}=e^{-\pi/2-2\pi k}$. All the values are **real**. The principal branch gives $e^{-\pi/2}=0.2079$.
}
! Aturan yang biasa kita pakai bisa gagal. $\operatorname{Log}(zw)=\operatorname{Log}z+\operatorname{Log}w$ salah untuk $z=w=-1+i$: ruas kirinya $\ln2-\frac{i\pi}2$, dan ruas kanannya $\ln2+\frac{3i\pi}2$. Program yang mengukur fase sinyal harus memperbaiki lompatan seperti ini, dan itu disebut phase unwrapping. ¦ Rules we normally use can fail. $\operatorname{Log}(zw)=\operatorname{Log}z+\operatorname{Log}w$ is wrong for $z=w=-1+i$: the left side is $\ln2-\frac{i\pi}2$, and the right side $\ln2+\frac{3i\pi}2$. Programs that measure the phase of a signal have to repair such jumps, which is called phase unwrapping.
# Ringkasan ¦ Summary
| Lambang ¦ Symbol | Artinya ¦ Meaning |
| $z=x+iy=re^{i\theta}$ | Bilangan kompleks, dalam dua bentuk ¦ Complex number, in two forms |
| $\bar z=x-iy$ | Konjugat, cermin di sumbu real ¦ Conjugate, mirrored in the real axis |
| $\rho e^{i\phi}\cdot z$ | $z$ diputar sebesar $\phi$ dan diregangkan $\rho$ kali ¦ $z$ turned through $\phi$ and stretched $\rho$ times |
| $\omega=e^{2\pi i/n}$ | Akar kesatuan ke-$n$ ¦ $n$-th root of unity |
| $\log z=\ln r+i(\theta+2\pi k)$ | Semua logaritma $z$ ¦ All logarithms of $z$ |
| $\operatorname{Log}z$ | Cabang utama, dengan $-\pi<\theta\le\pi$ ¦ Principal branch, with $-\pi<\theta\le\pi$ |
# Tantangan ¦ Challenges
{ **Inversi.** Pemetaan $w=\frac1z$ mengubah setiap titik $z\ne0$ menjadi titik lain. Tunjukkan bahwa ia memetakan lingkaran $|z-1|=1$ menjadi sebuah garis lurus. Garis yang mana? ¦ **Inversion.** The map $w=\frac1z$ turns every point $z\ne0$ into another. Show that it takes the circle $|z-1|=1$ to a straight line. Which line?
. **Tulis lingkarannya.** $|z-1|^2=(z-1)(\bar z-1)=1$ berarti $|z|^2-2\operatorname{Re}z=0$. ¦ **Write the circle.** $|z-1|^2=(z-1)(\bar z-1)=1$ means $|z|^2-2\operatorname{Re}z=0$.
. **Bagi dengan $|z|^2$.** Karena $\frac1z=\frac{\bar z}{|z|^2}$, $\operatorname{Re}\frac1z=\frac{\operatorname{Re}z}{|z|^2}=\frac12$. ¦ **Divide by $|z|^2$.** Since $\frac1z=\frac{\bar z}{|z|^2}$, $\operatorname{Re}\frac1z=\frac{\operatorname{Re}z}{|z|^2}=\frac12$.
. **Hasilnya** garis tegak $\operatorname{Re}w=\frac12$. Titik $z=0$ terletak di lingkaran itu dan pergi ke tak hingga, jadi bayangannya tidak bisa sebuah lingkaran. $\blacksquare$ ¦ **The result** is the vertical line $\operatorname{Re}w=\frac12$. The point $z=0$ lies on the circle and goes to infinity, so the image cannot be a circle. $\blacksquare$
}
{ **Jumlah kosinus.** Cari rumus tanpa penjumlahan untuk $1+2\sum_{k=1}^n\cos k\theta$, dan nilainya di $\theta=\frac{2\pi}{2n+1}$. ¦ **A sum of cosines.** Find a formula without a sum for $1+2\sum_{k=1}^n\cos k\theta$, and its value at $\theta=\frac{2\pi}{2n+1}$.
. **Tulis sebagai deret geometri.** Karena $2\cos k\theta=e^{ik\theta}+e^{-ik\theta}$, jumlahnya ¦ **Write it as a geometric series.** Since $2\cos k\theta=e^{ik\theta}+e^{-ik\theta}$, the sum is
= \sum_{k=-n}^ne^{ik\theta}=e^{-in\theta}\,\frac{e^{i(2n+1)\theta}-1}{e^{i\theta}-1}=\frac{\sin\left(n+\frac12\right)\theta}{\sin\frac\theta2}
. Di langkah terakhir pembilang dan penyebut dibagi dengan eksponensial setengah sudutnya. ¦ In the last step the numerator and the denominator are divided by the exponential of half their angle.
. **Nilainya.** Di $\theta=\frac{2\pi}{2n+1}$ pembilangnya $\sin\pi=0$. Itu jumlah semua akar kesatuan ke-$(2n+1)$. $\blacksquare$ ¦ **The value.** At $\theta=\frac{2\pi}{2n+1}$ the numerator is $\sin\pi=0$. It is the sum of all $(2n+1)$-th roots of unity. $\blacksquare$
}
{ **Hasil kali sinus.** Buktikan $\prod_{k=1}^{n-1}\sin\frac{\pi k}n=\frac n{2^{n-1}}$ untuk $n\ge2$. ¦ **A product of sines.** Prove $\prod_{k=1}^{n-1}\sin\frac{\pi k}n=\frac n{2^{n-1}}$ for $n\ge2$.
. **Jarak ke setiap sudut.** $|1-\omega^k|=|e^{-i\pi k/n}-e^{i\pi k/n}|=2\sin\frac{\pi k}n$. ¦ **The distance to each corner.** $|1-\omega^k|=|e^{-i\pi k/n}-e^{i\pi k/n}|=2\sin\frac{\pi k}n$.
. **Kalikan semuanya.** Menurut rumus tadi $\prod(1-\omega^k)=n$, jadi $2^{n-1}\prod\sin\frac{\pi k}n=n$. $\blacksquare$ ¦ **Multiply them all.** By the formula above $\prod(1-\omega^k)=n$, so $2^{n-1}\prod\sin\frac{\pi k}n=n$. $\blacksquare$
}
? Berapa $(1+i)^{10}$? ¦ What is $(1+i)^{10}$?
+ $32i$
- $32$
- $-32i$
- $1024i$
^ $(1+i)^2=2i$, dan $(2i)^5=32i^5=32i$. ¦ $(1+i)^2=2i$, and $(2i)^5=32i^5=32i$.
? Titik-titik mana yang memenuhi $|z-i|=|z+i|$? ¦ Which points satisfy $|z-i|=|z+i|$?
+ Sumbu real ¦ The real axis
- Sumbu imajiner ¦ The imaginary axis
- Lingkaran satuan ¦ The unit circle
- Hanya titik asal ¦ Only the origin
^ Itu titik-titik yang jaraknya ke $i$ dan ke $-i$ sama. ¦ These are the points equally far from $i$ and from $-i$.
? Berapa $\operatorname{Log}(-1-i)$ di cabang utama? ¦ What is $\operatorname{Log}(-1-i)$ on the principal branch?
+ $\frac12\ln2-\frac{3\pi i}4$
- $\frac12\ln2+\frac{5\pi i}4$
- $\ln2-\frac{3\pi i}4$
- $\frac12\ln2+\frac{\pi i}4$
^ $|z|=\sqrt2$, dan sudutnya harus terletak di antara $-\pi$ dan $\pi$. ¦ $|z|=\sqrt2$, and the angle must lie between $-\pi$ and $\pi$.
? Berapa jumlah kuadrat semua akar kesatuan ke-7? ¦ What is the sum of the squares of all 7th roots of unity?
+ 0
- 1
- 7
- $-1$
^ Itu rumus jumlahnya dengan $m=2$, dan 7 tidak membagi 2. ¦ That is the formula for the sum with $m=2$, and 7 does not divide 2.
? Berapa banyak nilai berbeda yang dimiliki $z^{2/3}$ untuk $z\ne0$? ¦ How many different values does $z^{2/3}$ have for $z\ne0$?
+ 3
- 2
- 1
- Tak hingga banyak ¦ Infinitely many
^ Faktor $e^{\frac23\cdot2\pi ik}$ berulang sesudah tiga nilai $k$. ¦ The factor $e^{\frac23\cdot2\pi ik}$ repeats after three values of $k$.
? Apa arti mengalikan dengan $-i$? ¦ What does multiplying by $-i$ mean?
+ Memutar $90°$ searah jarum jam ¦ Turning $90°$ clockwise
- Memutar $90°$ berlawanan arah jarum jam ¦ Turning $90°$ anticlockwise
- Mencerminkan di sumbu real ¦ Reflecting in the real axis
- Memutar $180°$ ¦ Turning $180°$
^ $-i=e^{-i\pi/2}$, jadi sudutnya berkurang $90°$. ¦ $-i=e^{-i\pi/2}$, so the angle becomes $90°$ smaller.
`),
lesson('vk-turunan', 'vk-analitik', 'Fungsi analitik ¦ Analytic functions', 'Bab ini menjelaskan turunan dari fungsi kompleks, persamaan Cauchy-Riemann yang harus dipenuhinya, dan mengapa bagian real hampir menentukan bagian imajinernya. ¦ This chapter explains the derivative of a complex function, the Cauchy-Riemann equations it must satisfy, and why the real part almost determines the imaginary part.', String.raw`
. Turunan sebuah fungsi real mengukur perubahan ke kiri dan ke kanan. Di [bidang kompleks](#/math/lessons/vk-bidang) kita bisa mendekati sebuah titik dari segala arah. Kalau kita meminta bahwa turunannya sama dari **semua** arah, syarat itu jauh lebih keras daripada kelihatannya. Seluruh mata kuliah ini mengikuti darinya. ¦ The derivative of a real function measures change to the left and to the right. In the [complex plane](#/math/lessons/vk-bidang) we can approach a point from every direction. If we ask that the derivative be the same from **all** directions, that condition is much stronger than it looks. The whole of this course follows from it.
: Turunan kompleks ¦ Complex derivative :: $f'(z)=\lim_{h\to0}\frac{f(z+h)-f(z)}h$, dengan $h$ bilangan kompleks. Limitnya harus sama dari arah mana pun $h$ menuju 0. ¦ $f'(z)=\lim_{h\to0}\frac{f(z+h)-f(z)}h$, with $h$ a complex number. The limit must be the same from whatever direction $h$ tends to 0.
: Analitik ¦ Analytic :: $f$ analitik di $z_0$ kalau $f'$ ada di semua titik sebuah cakram kecil di sekitar $z_0$. ¦ $f$ is analytic at $z_0$ if $f'$ exists at all points of a small disc around $z_0$.
# Persamaan Cauchy-Riemann ¦ The Cauchy-Riemann equations
. Bagaimana kita memeriksa bahwa semua arah memberi hasil yang sama? Tulis $z=x+iy$ dan $f=u+iv$, dengan $u(x,y)$ dan $v(x,y)$ dua fungsi real. Kita menulis $u_x$ untuk [turunan parsial](#/math/lessons/mv-parsial) $\frac{\partial u}{\partial x}$, dan seterusnya. ¦ How can we check that all directions give the same result? Write $z=x+iy$ and $f=u+iv$, with $u(x,y)$ and $v(x,y)$ two real functions. We write $u_x$ for the [partial derivative](#/math/lessons/mv-parsial) $\frac{\partial u}{\partial x}$, and so on.
{! (Syarat perlu) Kalau $f'(z)$ ada, maka $u_x=v_y$ dan $u_y=-v_x$ di titik itu, dan $f'=u_x+iv_x$. ¦ (Necessary) If $f'(z)$ exists, then $u_x=v_y$ and $u_y=-v_x$ at that point, and $f'=u_x+iv_x$.
. **Asumsi:** hanya bahwa limitnya ada. ¦ **Assumption:** only that the limit exists.
. **Langkah 1: datang mendatar.** Dengan $h$ real hanya $x$ yang berubah, jadi $f'=u_x+iv_x$. ¦ **Step 1: come in horizontally.** With real $h$ only $x$ changes, so $f'=u_x+iv_x$.
. **Langkah 2: datang tegak.** Dengan $h=ik$ hanya $y$ yang berubah, dan $f'=\frac{u_y+iv_y}i=v_y-iu_y$. ¦ **Step 2: come in vertically.** With $h=ik$ only $y$ changes, and $f'=\frac{u_y+iv_y}i=v_y-iu_y$.
. **Langkah 3: samakan.** Keduanya limit yang sama, jadi bagian real dan bagian imajinernya sama. $\blacksquare$ ¦ **Step 3: equate.** Both are the same limit, so their real parts and their imaginary parts are equal. $\blacksquare$
. **Artinya.** Kedua persamaan ini disebut **persamaan Cauchy-Riemann**. Mereka mengikat $u$ dan $v$: kita tidak bebas memilih dua fungsi real sembarang. ¦ **What it means.** These two equations are called the **Cauchy-Riemann equations**. They tie $u$ and $v$ together: we are not free to choose any two real functions.
}
. Dua arah sudah cocok. Apakah semua arah yang lain lalu ikut cocok? Ya, asalkan turunan-turunan parsialnya kontinu. ¦ Two directions agree. Do all the other directions then agree as well? Yes, provided the partial derivatives are continuous.
{! (Syarat cukup) Kalau $u$ dan $v$ punya turunan parsial yang kontinu di sekitar sebuah titik dan memenuhi persamaan Cauchy-Riemann di sana, maka $f'$ ada di titik itu. ¦ (Sufficient) If $u$ and $v$ have continuous partial derivatives near a point and satisfy the Cauchy-Riemann equations there, then $f'$ exists at that point.
. **Asumsi:** turunan parsialnya kontinu, supaya $u$ dan $v$ benar-benar bisa didekati dengan fungsi linear. $o(|h|)$ berarti sisa yang lebih kecil daripada $|h|$: dibagi $|h|$ ia menuju 0. ¦ **Assumption:** the partial derivatives are continuous, so that $u$ and $v$ really can be approximated by linear functions. $o(|h|)$ means a remainder smaller than $|h|$: divided by $|h|$ it tends to 0.
. **Langkah 1: dekati secara linear.** Dengan $h=a+ib$ berlaku $\Delta u=u_xa+u_yb+o(|h|)$ dan $\Delta v=v_xa+v_yb+o(|h|)$. ¦ **Step 1: approximate linearly.** With $h=a+ib$ we have $\Delta u=u_xa+u_yb+o(|h|)$ and $\Delta v=v_xa+v_yb+o(|h|)$.
. **Langkah 2: pakai Cauchy-Riemann.** Ganti $u_y=-v_x$ dan $v_y=u_x$: $\Delta f=u_x(a+ib)+iv_x(a+ib)+o(|h|)=(u_x+iv_x)h+o(|h|)$. ¦ **Step 2: use Cauchy-Riemann.** Replace $u_y=-v_x$ and $v_y=u_x$: $\Delta f=u_x(a+ib)+iv_x(a+ib)+o(|h|)=(u_x+iv_x)h+o(|h|)$.
. **Langkah 3: bagi dengan $h$.** Limitnya $u_x+iv_x$, dari setiap arah. $\blacksquare$ ¦ **Step 3: divide by $h$.** The limit is $u_x+iv_x$, from every direction. $\blacksquare$
. **Batas berlakunya:** persamaan Cauchy-Riemann di satu titik saja, tanpa kontinuitas, tidak cukup. $f=\frac{z^5}{|z|^4}$ dengan $f(0)=0$ memenuhinya di 0, tetapi $\frac{f(h)}h=e^{4i\arg h}$ bergantung pada arahnya. ¦ **Where it stops:** the Cauchy-Riemann equations at a single point, without continuity, are not enough. $f=\frac{z^5}{|z|^4}$ with $f(0)=0$ satisfies them at 0, but $\frac{f(h)}h=e^{4i\arg h}$ depends on the direction.
}
. Dalam bahasa matriks artinya jelas. Matriks turunan-turunan parsial $f$ adalah $\begin{bmatrix}u_x&u_y\\v_x&v_y\end{bmatrix}=\begin{bmatrix}a&-b\\b&a\end{bmatrix}$, yaitu sebuah putaran dikalikan sebuah regangan. Jadi dari dekat sebuah fungsi analitik hanya memutar dan memperbesar. Determinannya, faktor untuk luas, adalah $|f'|^2$. ¦ In the language of matrices the meaning is clear. The matrix of partial derivatives of $f$ is $\begin{bmatrix}u_x&u_y\\v_x&v_y\end{bmatrix}=\begin{bmatrix}a&-b\\b&a\end{bmatrix}$, a rotation times a stretch. So seen closely an analytic function only turns and magnifies. Its determinant, the factor for areas, is $|f'|^2$.
{= Di titik mana $\bar z$, $|z|^2$ dan $z^2$ punya turunan? ¦ At which points do $\bar z$, $|z|^2$ and $z^2$ have a derivative?
. **Fungsi $\bar z$.** $u=x$ dan $v=-y$, jadi $u_x=1$ dan $v_y=-1$. Tidak di mana pun. ¦ **The function $\bar z$.** $u=x$ and $v=-y$, so $u_x=1$ and $v_y=-1$. Nowhere.
. **Fungsi $|z|^2$.** $u=x^2+y^2$ dan $v=0$, jadi harus $2x=0$ dan $2y=0$. Hanya di $z=0$. Karena tidak ada cakram di sekitarnya, fungsi ini tidak analitik di mana pun. ¦ **The function $|z|^2$.** $u=x^2+y^2$ and $v=0$, so we need $2x=0$ and $2y=0$. Only at $z=0$. As there is no disc around it, this function is analytic nowhere.
. **Fungsi $z^2$.** $u=x^2-y^2$ dan $v=2xy$, jadi $u_x=2x=v_y$ dan $u_y=-2y=-v_x$. Ini benar di mana-mana. ¦ **The function $z^2$.** $u=x^2-y^2$ and $v=2xy$, so $u_x=2x=v_y$ and $u_y=-2y=-v_x$. This is true everywhere.
}
. Aturan untuk jumlah, hasil kali, hasil bagi dan fungsi bersusun sama dengan di kalkulus real, dengan bukti yang sama. Jadi polinom, $e^z$ dan $\sin z$ analitik di mana-mana, dan hasil bagi dua polinom analitik kecuali di tempat penyebutnya nol. Yang biasanya merusak adalah $\bar z$, $|z|$, $\operatorname{Re}z$ dan $\arg z$. ¦ The rules for sums, products, quotients and composed functions are those of real calculus, with the same proofs. So polynomials, $e^z$ and $\sin z$ are analytic everywhere, and a quotient of two polynomials is analytic except where the denominator is zero. What usually spoils it is $\bar z$, $|z|$, $\operatorname{Re}z$ and $\arg z$.
# Satu bagian menentukan yang lain ¦ One part determines the other
. Kalau $u$ sudah diketahui, persamaan Cauchy-Riemann memberi kedua turunan $v$. Jadi $v$ sudah ditentukan, kecuali sebuah konstanta. ¦ If $u$ is known, the Cauchy-Riemann equations give both derivatives of $v$. So $v$ is determined, up to a constant.
{= Bagian real sebuah fungsi analitik adalah $u=x^3-3xy^2+2y$. Cari $v$, dan tulis $f$ sebagai fungsi dari $z$. ¦ The real part of an analytic function is $u=x^3-3xy^2+2y$. Find $v$, and write $f$ as a function of $z$.
. **Persamaan pertama.** $v_y=u_x=3x^2-3y^2$, jadi $v=3x^2y-y^3+c(x)$, dengan $c(x)$ yang belum diketahui. ¦ **The first equation.** $v_y=u_x=3x^2-3y^2$, so $v=3x^2y-y^3+c(x)$, with $c(x)$ still unknown.
. **Persamaan kedua.** $v_x=6xy+c'(x)$ harus sama dengan $-u_y=6xy-2$. Jadi $c=-2x+C$. ¦ **The second equation.** $v_x=6xy+c'(x)$ must equal $-u_y=6xy-2$. So $c=-2x+C$.
. **Kenali fungsinya.** $z^3=(x^3-3xy^2)+i(3x^2y-y^3)$ dan $-2iz=2y-2ix$. Jadi $f=z^3-2iz+iC$. ¦ **Recognise the function.** $z^3=(x^3-3xy^2)+i(3x^2y-y^3)$ and $-2iz=2y-2ix$. So $f=z^3-2iz+iC$.
}
. Hal yang sama muncul pada filter. Untuk [filter fase minimum](#/signals/lessons/tunda-grup) penguatan dan fasenya adalah bagian real dan imajiner dari $\log H$, jadi yang satu menentukan yang lain. ¦ The same thing appears in filters. For a [minimum-phase filter](#/signals/lessons/tunda-grup) the gain and the phase are the real and imaginary parts of $\log H$, so one determines the other.
{! Sebuah fungsi analitik di daerah yang terhubung dan yang $|f|$-nya konstan adalah fungsi konstan. ¦ An analytic function on a connected region whose $|f|$ is constant is a constant function.
. **Asumsi:** daerahnya terhubung, jadi setiap dua titiknya bisa dihubungkan oleh sebuah lintasan di dalamnya, dan $|f|=c$. Kalau $c=0$, $f=0$. Jadi ambil $c>0$. ¦ **Assumption:** the region is connected, so any two of its points can be joined by a path inside it, and $|f|=c$. If $c=0$, $f=0$. So take $c>0$.
. **Langkah 1: turunkan $u^2+v^2=c^2$.** Didapat $uu_x+vv_x=0$ dan $uu_y+vv_y=0$. Dengan Cauchy-Riemann yang kedua menjadi $-uv_x+vu_x=0$. ¦ **Step 1: differentiate $u^2+v^2=c^2$.** This gives $uu_x+vv_x=0$ and $uu_y+vv_y=0$. By Cauchy-Riemann the second becomes $-uv_x+vu_x=0$.
. **Langkah 2: dua persamaan linear.** Untuk $(u_x,v_x)$ determinannya $-(u^2+v^2)=-c^2\ne0$, jadi $u_x=v_x=0$ dan $f'=0$. ¦ **Step 2: two linear equations.** For $(u_x,v_x)$ the determinant is $-(u^2+v^2)=-c^2\ne0$, so $u_x=v_x=0$ and $f'=0$.
. **Langkah 3: ikuti lintasannya.** Dengan $f'=0$ $f$ tidak berubah sepanjang lintasan apa pun. $\blacksquare$ ¦ **Step 3: follow a path.** With $f'=0$ $f$ does not change along any path. $\blacksquare$
. **Artinya.** Filter all-pass punya $|H|=1$ di seluruh sumbu frekuensi. Di seluruh bidang itu tidak mungkin, kecuali filternya tidak melakukan apa pun. ¦ **What it means.** An all-pass filter has $|H|=1$ along the whole frequency axis. On the whole plane that is impossible, unless the filter does nothing.
}
& vk-kisi Kisi garis tegak dan mendatar setelah dipetakan $z\mapsto z^2$: dua keluarga parabola yang selalu berpotongan tegak lurus. Penggeser: letak garisnya. ¦ A vertical and a horizontal line mapped by $z\mapsto z^2$: two parabolas that always cross at right angles. Slider: where the lines are.
# Ringkasan ¦ Summary
| Hal ¦ Item | Artinya ¦ Meaning |
| $f=u+iv$ | Bagian real dan imajiner sebuah fungsi ¦ Real and imaginary parts of a function |
| $u_x=v_y$, $u_y=-v_x$ | Persamaan Cauchy-Riemann ¦ The Cauchy-Riemann equations |
| $f'=u_x+iv_x$ | Turunannya ¦ The derivative |
| $\arg f'$, $\lvert f'\rvert$ | Putaran dan perbesaran di dekat titik itu ¦ Rotation and magnification near that point |
| Analitik ¦ Analytic | Punya turunan di seluruh cakram kecil di sekitar titiknya ¦ Has a derivative throughout a small disc around the point |
# Tantangan ¦ Challenges
{ **Koordinat polar.** Turunkan persamaan Cauchy-Riemann untuk $u$ dan $v$ sebagai fungsi dari $r$ dan $\theta$. Pakai hasilnya untuk membuktikan $(\operatorname{Log}z)'=\frac1z$. ¦ **Polar coordinates.** Derive the Cauchy-Riemann equations for $u$ and $v$ as functions of $r$ and $\theta$. Use the result to prove $(\operatorname{Log}z)'=\frac1z$.
. **Datang dari dua arah.** Sepanjang $r$ $h=e^{i\theta}dr$, jadi $f'=e^{-i\theta}(u_r+iv_r)$. Sepanjang $\theta$ $h=ire^{i\theta}d\theta$, jadi $f'=\frac{e^{-i\theta}}{ir}(u_\theta+iv_\theta)$. ¦ **Come in from two directions.** Along $r$ $h=e^{i\theta}dr$, so $f'=e^{-i\theta}(u_r+iv_r)$. Along $\theta$ $h=ire^{i\theta}d\theta$, so $f'=\frac{e^{-i\theta}}{ir}(u_\theta+iv_\theta)$.
. **Samakan.** $u_r=\frac1rv_\theta$ dan $v_r=-\frac1ru_\theta$. ¦ **Equate them.** $u_r=\frac1rv_\theta$ and $v_r=-\frac1ru_\theta$.
. **Logaritma.** $u=\ln r$ dan $v=\theta$ memberi $\frac1r=\frac1r$ dan $0=0$. Turunan parsialnya kontinu di luar potongan cabang, jadi $f'=e^{-i\theta}\cdot\frac1r=\frac1z$. $\blacksquare$ ¦ **The logarithm.** $u=\ln r$ and $v=\theta$ give $\frac1r=\frac1r$ and $0=0$. The partial derivatives are continuous away from the branch cut, so $f'=e^{-i\theta}\cdot\frac1r=\frac1z$. $\blacksquare$
}
{ **Operator $\bar\partial$.** Definisikan $\frac{\partial}{\partial\bar z}=\frac12\left(\partial_x+i\partial_y\right)$. Tunjukkan bahwa kedua persamaan Cauchy-Riemann bersama sama artinya dengan $\frac{\partial f}{\partial\bar z}=0$. Pakai itu untuk $f=z^2\bar z+3\bar z$. ¦ **The operator $\bar\partial$.** Define $\frac{\partial}{\partial\bar z}=\frac12\left(\partial_x+i\partial_y\right)$. Show that the two Cauchy-Riemann equations together mean the same as $\frac{\partial f}{\partial\bar z}=0$. Use this for $f=z^2\bar z+3\bar z$.
. **Jabarkan.** $\frac12(u_x+iv_x+iu_y-v_y)=\frac12\left[(u_x-v_y)+i(v_x+u_y)\right]$. Itu nol tepat kalau kedua persamaannya berlaku. ¦ **Expand.** $\frac12(u_x+iv_x+iu_y-v_y)=\frac12\left[(u_x-v_y)+i(v_x+u_y)\right]$. That is zero exactly when both equations hold.
. **Cara memakainya.** $\frac{\partial z}{\partial\bar z}=0$ dan $\frac{\partial\bar z}{\partial\bar z}=1$, jadi operator ini memperlakukan $z$ sebagai konstanta. ¦ **How to use it.** $\frac{\partial z}{\partial\bar z}=0$ and $\frac{\partial\bar z}{\partial\bar z}=1$, so this operator treats $z$ as a constant.
. **Contohnya.** $\frac{\partial f}{\partial\bar z}=z^2+3$, yang nol hanya di $z=\pm i\sqrt3$. Di dua titik itu $f$ punya turunan, tetapi ia tidak analitik di mana pun. $\blacksquare$ ¦ **The example.** $\frac{\partial f}{\partial\bar z}=z^2+3$, which is zero only at $z=\pm i\sqrt3$. At those two points $f$ has a derivative, but it is analytic nowhere. $\blacksquare$
}
{ **Konjugat ganda.** $f$ analitik di sebuah daerah $D$. Buktikan bahwa $g(z)=\overline{f(\bar z)}$ analitik di cermin $D$ terhadap sumbu real. Kapan $g=f$? ¦ **Double conjugate.** $f$ is analytic on a region $D$. Prove that $g(z)=\overline{f(\bar z)}$ is analytic on the mirror image of $D$ in the real axis. When is $g=f$?
. **Hitung hasil baginya.** ¦ **Compute the quotient.** We have
= \frac{g(z+h)-g(z)}h=\overline{\left(\frac{f(\bar z+\bar h)-f(\bar z)}{\bar h}\right)}\to\overline{f'(\bar z)}
. Limit ini ada dari setiap arah, karena $\bar h$ juga menuju 0. ¦ This limit exists from every direction, because $\bar h$ tends to 0 as well.
. **Kapan sama.** Untuk sebuah deret pangkat $\sum a_nz^n$ fungsi $g$ adalah $\sum\bar a_nz^n$. Jadi $g=f$ tepat kalau semua koefisiennya real. ¦ **When they are equal.** For a power series $\sum a_nz^n$ the function $g$ is $\sum\bar a_nz^n$. So $g=f$ exactly when all coefficients are real.
. **Akibatnya.** Sistem dengan respons impuls yang real punya $H(\bar s)=\overline{H(s)}$, dan karena itu kutub kompleksnya selalu datang berpasangan. $\blacksquare$ ¦ **What follows.** A system with a real impulse response has $H(\bar s)=\overline{H(s)}$, and that is why its complex poles always come in pairs. $\blacksquare$
}
? $f=u+iv$ analitik dan $u=e^x\cos y$. Apa $v$? ¦ $f=u+iv$ is analytic and $u=e^x\cos y$. What is $v$?
+ $e^x\sin y+C$
- $-e^x\sin y+C$
- $e^x\cos y+C$
- $e^{-x}\sin y+C$
^ $u$ adalah bagian real dari $e^z=e^x(\cos y+i\sin y)$. ¦ $u$ is the real part of $e^z=e^x(\cos y+i\sin y)$.
? Fungsi mana yang analitik di seluruh bidang? ¦ Which function is analytic on the whole plane?
+ $ze^{z^2}$
- $z\bar z$
- $\operatorname{Re}z$
- $\frac1{z^2+1}$
^ Yang terakhir gagal di $\pm i$, dan $z\bar z$ serta $\operatorname{Re}z$ memuat $\bar z$. ¦ The last one fails at $\pm i$, and $z\bar z$ and $\operatorname{Re}z$ contain $\bar z$.
? Bisakah $u=x^2+y^2$ menjadi bagian real sebuah fungsi analitik? ¦ Can $u=x^2+y^2$ be the real part of an analytic function?
+ Tidak, karena $u_{xx}+u_{yy}=4\ne0$ ¦ No, because $u_{xx}+u_{yy}=4\ne0$
- Ya, dari $z^2$ ¦ Yes, of $z^2$
- Ya, dari $|z|^2$ ¦ Yes, of $|z|^2$
- Hanya kalau $v=0$ ¦ Only if $v=0$
^ Dari $v_{xy}=v_{yx}$ dan Cauchy-Riemann didapat $u_{xx}=-u_{yy}$. ¦ From $v_{xy}=v_{yx}$ and Cauchy-Riemann it follows that $u_{xx}=-u_{yy}$.
? $f'(z)=3-4i$. Berapa kali lebih besar luas sebuah petak kecil di dekat $z$ sesudah dipetakan? ¦ $f'(z)=3-4i$. By what factor does the area of a small patch near $z$ grow when it is mapped?
+ 25
- 5
- 7
- 12
^ Panjang menjadi $|f'|=5$ kali, jadi luasnya $|f'|^2$ kali. ¦ Lengths grow by $|f'|=5$, so areas by $|f'|^2$.
? Berapa turunan $\cos(iz)$ di $z=1$? ¦ What is the derivative of $\cos(iz)$ at $z=1$?
+ $\sinh1$
- $-\sinh1$
- $i\sin1$
- $\cosh1$
^ $\cos(iz)=\cosh z$, dan turunannya $\sinh z$. ¦ $\cos(iz)=\cosh z$, and its derivative is $\sinh z$.
? Sebuah fungsi analitik di daerah yang terhubung hanya punya nilai real. Seperti apa fungsi itu? ¦ An analytic function on a connected region takes only real values. What is that function like?
+ Ia konstan ¦ It is constant
- Ia polinom dengan koefisien real ¦ It is a polynomial with real coefficients
- Fungsi seperti itu tidak ada ¦ There is no such function
- Ia selalu $e^x$ ¦ It is always $e^x$
^ $v=0$, jadi menurut Cauchy-Riemann $u_x=u_y=0$. ¦ $v=0$, so by Cauchy-Riemann $u_x=u_y=0$.
`),

lesson('vk-cauchy', 'vk-analitik', 'Teorema Cauchy ¦ Cauchy\'s theorem', 'Bab ini menjelaskan integral sepanjang sebuah lintasan di bidang kompleks, dan mengapa lintasan itu boleh digeser selama fungsinya analitik di daerah yang dilewatinya. ¦ This chapter explains the integral along a path in the complex plane, and why that path may be moved as long as the function is analytic in the region it sweeps over.', String.raw`
. Kerja sebuah gaya di antara dua titik kadang bergantung pada jalan yang diambil, dan kadang tidak. Untuk gravitasi hanya kedua ujungnya yang penting, tetapi untuk gesekan jalan yang memutar lebih mahal. Integral fungsi kompleks punya pertanyaan yang sama, dan jawabannya sangat rapi: untuk [fungsi analitik](#/math/lessons/vk-turunan) jalannya tidak penting. ¦ The work of a force between two points sometimes depends on the route taken, and sometimes not. For gravity only the two ends matter, but for friction a detour costs more. The integral of a complex function raises the same question, and the answer is very neat: for an [analytic function](#/math/lessons/vk-turunan) the route does not matter.
: Integral kontur ¦ Contour integral :: $\int_Cf\,dz$. Potong lintasan $C$ menjadi langkah-langkah kecil $dz$ (bilangan kompleks), kalikan masing-masing dengan nilai $f$ di sana, dan jumlahkan. Kalau lintasannya ditulis sebagai $z(t)$ dengan $a\le t\le b$, hasilnya $\int_a^bf(z(t))\,z'(t)\,dt$. ¦ $\int_Cf\,dz$. Cut the path $C$ into small steps $dz$ (complex numbers), multiply each by the value of $f$ there, and add. If the path is written as $z(t)$ with $a\le t\le b$, the result is $\int_a^bf(z(t))\,z'(t)\,dt$.
: Kurva tertutup sederhana ¦ Simple closed curve :: lintasan yang kembali ke titik awalnya tanpa memotong dirinya sendiri. Kita menulis $\oint_C$ dan mengambil arah berlawanan jarum jam, kecuali kalau dikatakan lain. ¦ a path that returns to its starting point without crossing itself. We write $\oint_C$ and take the anticlockwise direction, unless something else is said.
# Satu integral yang memegang semuanya ¦ One integral that holds everything
. Mulai dari contoh yang paling penting. Hampir semua yang akan datang bisa dibawa kembali ke integral ini. ¦ We start with the most important example. Almost everything to come can be reduced to this integral.
{! Untuk lingkaran $|z-a|=r$ dan $n$ bulat berlaku $\oint(z-a)^n\,dz=2\pi i$ kalau $n=-1$, dan $0$ untuk semua $n$ yang lain. ¦ For the circle $|z-a|=r$ and whole $n$, $\oint(z-a)^n\,dz=2\pi i$ if $n=-1$, and $0$ for all other $n$.
. **Asumsi:** lingkarannya berpusat di $a$, berjari-jari $r>0$, dan dilalui sekali berlawanan arah jarum jam. ¦ **Assumption:** the circle has its centre at $a$ and radius $r>0$, and is traversed once anticlockwise.
. **Langkah 1: tulis lintasannya.** $z=a+re^{it}$ dan $dz=ire^{it}\,dt$ untuk $0\le t\le2\pi$. Integralnya menjadi $\int_0^{2\pi}ir^{n+1}e^{i(n+1)t}\,dt$. ¦ **Step 1: write the path.** $z=a+re^{it}$ and $dz=ire^{it}\,dt$ for $0\le t\le2\pi$. The integral becomes $\int_0^{2\pi}ir^{n+1}e^{i(n+1)t}\,dt$.
. **Langkah 2: $n\ne-1$.** Eksponensialnya membuat $n+1$ putaran penuh, jadi rata-ratanya nol. ¦ **Step 2: $n\ne-1$.** The exponential makes $n+1$ full turns, so its mean is zero.
. **Langkah 3: $n=-1$.** Yang diintegralkan tinggal $i$, dan hasilnya $2\pi i$. $\blacksquare$ ¦ **Step 3: $n=-1$.** What is integrated is just $i$, and the result is $2\pi i$. $\blacksquare$
. **Artinya.** Antiturunan $\frac1z$ adalah $\log z$, dan [sekali mengelilingi 0](#/math/lessons/vk-bidang) logaritma itu naik $2\pi i$. Jari-jarinya tidak berpengaruh. ¦ **What it means.** The antiderivative of $\frac1z$ is $\log z$, and in [one turn around 0](#/math/lessons/vk-bidang) that logarithm rises by $2\pi i$. The radius has no effect.
. **Batas berlakunya:** $n$ harus bulat. Untuk $z^{1/2}$ nilainya tidak kembali ke nilai awal sesudah satu putaran. ¦ **Where it stops:** $n$ must be whole. For $z^{1/2}$ the value does not return to its first value after one turn.
}
{= Hitung $\int\bar z\,dz$ dari $1$ ke $-1$, sekali lewat setengah lingkaran atas dan sekali lewat garis lurus. ¦ Compute $\int\bar z\,dz$ from $1$ to $-1$, once along the upper half circle and once along the straight line.
. **Busur.** $z=e^{it}$, jadi $\bar z=e^{-it}$ dan $dz=ie^{it}\,dt$. Integralnya $\int_0^\pi i\,dt=i\pi$. ¦ **The arc.** $z=e^{it}$, so $\bar z=e^{-it}$ and $dz=ie^{it}\,dt$. The integral is $\int_0^\pi i\,dt=i\pi$.
. **Garis.** Di sana $z=x$ real, jadi $\int_1^{-1}x\,dx=0$. ¦ **The line.** There $z=x$ is real, so $\int_1^{-1}x\,dx=0$.
. **Artinya.** Hasilnya bergantung pada lintasannya. $\bar z$ memang tidak analitik. ¦ **What it means.** The result depends on the path. And $\bar z$ is indeed not analytic.
}
# Teoremanya ¦ The theorem
{! (Cauchy) Kalau $f$ analitik di sebuah kurva tertutup sederhana $C$ dan di seluruh bagian dalamnya, maka $\oint_Cf\,dz=0$. ¦ (Cauchy) If $f$ is analytic on a simple closed curve $C$ and everywhere inside it, then $\oint_Cf\,dz=0$.
. **Asumsi:** dalam bukti ini $f'$ juga kontinu. Goursat menunjukkan bahwa teoremanya benar tanpa asumsi itu. ¦ **Assumption:** in this proof $f'$ is also continuous. Goursat showed that the theorem is true without this assumption.
. **Langkah 1: pisahkan bagian real dan imajiner.** $f\,dz=(u+iv)(dx+i\,dy)=(u\,dx-v\,dy)+i(v\,dx+u\,dy)$. ¦ **Step 1: separate the real and imaginary parts.** $f\,dz=(u+iv)(dx+i\,dy)=(u\,dx-v\,dy)+i(v\,dx+u\,dy)$.
. **Langkah 2: pakai [teorema Green](#/math/lessons/mv-green) dua kali.** Ia mengubah integral di pinggir menjadi integral luas di dalamnya: ¦ **Step 2: use [Green’s theorem](#/math/lessons/mv-green) twice.** It turns the integral over the rim into an integral over the area inside:
= \oint_Cf\,dz=\iint(-v_x-u_y)\,dA+i\iint(u_x-v_y)\,dA
. **Langkah 3: pakai Cauchy-Riemann.** $u_y=-v_x$ dan $u_x=v_y$, jadi kedua integral luas itu nol. $\blacksquare$ ¦ **Step 3: use Cauchy-Riemann.** $u_y=-v_x$ and $u_x=v_y$, so both area integrals are zero. $\blacksquare$
. **Artinya.** Dua lintasan dengan ujung yang sama bersama-sama membentuk sebuah kurva tertutup. Jadi kalau $f$ analitik di antaranya, integral lewat keduanya sama. ¦ **What it means.** Two paths with the same ends together form a closed curve. So if $f$ is analytic between them, the integrals along both are equal.
. **Batas berlakunya:** satu titik saja di dalam $C$ tempat $f$ tidak analitik sudah merusaknya: $\oint\frac{dz}z=2\pi i$. ¦ **Where it stops:** a single point inside $C$ where $f$ is not analytic already spoils it: $\oint\frac{dz}z=2\pi i$.
}
. Kalau ada titik yang rusak di dalam, integralnya mungkin tidak nol. Tetapi kita tetap boleh menggeser lintasannya, asalkan ia tidak melewati titik itu. ¦ If there is a bad point inside, the integral may not be zero. But we may still move the path, as long as it does not pass over that point.
{! (Deformasi) $C_1$ dan $C_2$ dua kurva tertutup yang searah, dengan $C_2$ di dalam $C_1$. Kalau $f$ analitik di antara keduanya, maka $\oint_{C_1}f\,dz=\oint_{C_2}f\,dz$. ¦ (Deformation) $C_1$ and $C_2$ are two closed curves of the same direction, with $C_2$ inside $C_1$. If $f$ is analytic between them, then $\oint_{C_1}f\,dz=\oint_{C_2}f\,dz$.
. **Asumsi:** $f$ analitik di kedua kurva dan di daerah di antaranya. Di dalam $C_2$ $f$ boleh rusak. ¦ **Assumption:** $f$ is analytic on both curves and in the region between them. Inside $C_2$ $f$ may misbehave.
. **Langkah 1: buat satu kurva tertutup.** Hubungkan keduanya dengan sebuah potongan $K$. Ikuti $C_1$, lalu $K$ ke dalam, lalu $C_2$ dengan arah terbalik, lalu $K$ ke luar. Kurva ini hanya mengelilingi daerah tempat $f$ analitik, jadi integralnya nol. ¦ **Step 1: make one closed curve.** Join the two by a cut $K$. Follow $C_1$, then $K$ inwards, then $C_2$ backwards, then $K$ outwards. This curve surrounds only the region where $f$ is analytic, so its integral is zero.
. **Langkah 2: potongannya hilang.** $K$ dilewati dua kali dengan arah yang berlawanan. Yang tersisa $\oint_{C_1}-\oint_{C_2}=0$. $\blacksquare$ ¦ **Step 2: the cut disappears.** $K$ is walked twice in opposite directions. What remains is $\oint_{C_1}-\oint_{C_2}=0$. $\blacksquare$
. **Artinya.** Inilah alat utama mata kuliah ini: kontur yang sulit boleh diganti dengan lingkaran-lingkaran kecil di sekitar titik yang rusak. ¦ **What it means.** This is the main tool of this course: a difficult contour may be replaced by small circles around the bad points.
. **Batas berlakunya:** kalau lintasannya digeser melewati sebuah titik yang rusak, nilainya bisa melompat. ¦ **Where it stops:** if the path is moved over a bad point, the value can jump.
}
{= Hitung $\oint\frac{dz}{z^2-1}$ di lingkaran $|z-1|=1$ dan di lingkaran $|z|=3$. ¦ Compute $\oint\frac{dz}{z^2-1}$ on the circle $|z-1|=1$ and on the circle $|z|=3$.
. **Pecahan parsial.** $\frac1{z^2-1}=\frac12\left(\frac1{z-1}-\frac1{z+1}\right)$. Titik yang rusak adalah $1$ dan $-1$. ¦ **Partial fractions.** $\frac1{z^2-1}=\frac12\left(\frac1{z-1}-\frac1{z+1}\right)$. The bad points are $1$ and $-1$.
. **Lingkaran pertama** hanya memuat 1, jadi hasilnya $\frac12\cdot2\pi i=\pi i$. ¦ **The first circle** contains only 1, so the result is $\frac12\cdot2\pi i=\pi i$.
. **Lingkaran kedua** memuat keduanya, jadi hasilnya $\frac12(2\pi i-2\pi i)=0$. ¦ **The second circle** contains both, so the result is $\frac12(2\pi i-2\pi i)=0$.
}
. Sering kita tidak ingin menghitung sebuah integral, tetapi hanya menunjukkan bahwa ia kecil. Untuk itu ada taksiran yang sederhana, yang disebut taksiran ML: ¦ Often we do not want to compute an integral, but only to show that it is small. For this there is a simple estimate, called the ML estimate:
= \left|\int_Cf\,dz\right|\le ML
. Di sini $M$ adalah nilai $|f|$ yang terbesar di $C$, dan $L$ panjang $C$. Alasannya: besar sebuah jumlah tidak pernah melebihi jumlah besarnya. ¦ Here $M$ is the largest value of $|f|$ on $C$, and $L$ the length of $C$. The reason: the size of a sum never exceeds the sum of the sizes.
& vk-jumlah Jumlah langkah $\frac{dz}z$ mengelilingi lingkaran satuan yang pusatnya digeser. Begitu titik 0 keluar dari lingkaran, hasil akhirnya melompat dari $2\pi$ ke 0. ¦ The running sum of the steps $\frac{dz}z$ round a unit circle whose centre is moved. As soon as the point 0 leaves the circle, the final value jumps from $2\pi$ to 0.
# Ringkasan ¦ Summary
| Lambang ¦ Symbol | Artinya ¦ Meaning |
| $\int_Cf\,dz=\int_a^bf(z(t))z'(t)\,dt$ | Integral kontur sepanjang $C$ ¦ Contour integral along $C$ |
| $\oint\frac{dz}{z-a}=2\pi i$ | Sekali mengelilingi $a$ ¦ Once around $a$ |
| $\oint_Cf\,dz=0$ | $f$ analitik di $C$ dan di dalamnya ¦ $f$ analytic on and inside $C$ |
| Deformasi ¦ Deformation | Lintasan boleh digeser selama tidak melewati titik yang rusak ¦ A path may be moved as long as it passes over no bad point |
| $ML$ | Batas atas untuk besar integralnya ¦ Upper bound for the size of the integral |
# Tantangan ¦ Challenges
{ **Bilangan lilitan.** $C$ sebuah kurva tertutup yang mulus dan tidak melewati titik $a$. Ia boleh memotong dirinya sendiri. Buktikan bahwa $\frac1{2\pi i}\oint_C\frac{dz}{z-a}$ selalu sebuah bilangan bulat. ¦ **Winding number.** $C$ is a smooth closed curve that does not pass through the point $a$. It may cross itself. Prove that $\frac1{2\pi i}\oint_C\frac{dz}{z-a}$ is always a whole number.
. **Integral sampai waktu $t$.** Tulis lintasannya sebagai $z(t)$ untuk $0\le t\le1$, dan ambil $g(t)=\int_0^t\frac{z'(s)}{z(s)-a}\,ds$. ¦ **The integral up to time $t$.** Write the path as $z(t)$ for $0\le t\le1$, and take $g(t)=\int_0^t\frac{z'(s)}{z(s)-a}\,ds$.
. **Sebuah besaran yang konstan.** Turunan dari $e^{-g(t)}(z(t)-a)$ adalah $e^{-g}\left(z'-\frac{z'}{z-a}(z-a)\right)=0$. ¦ **A constant quantity.** The derivative of $e^{-g(t)}(z(t)-a)$ is $e^{-g}\left(z'-\frac{z'}{z-a}(z-a)\right)=0$.
. **Bandingkan awal dan akhir.** $z(1)=z(0)$, jadi $e^{-g(1)}=e^{-g(0)}=1$. Artinya $g(1)=2\pi ik$ dengan $k$ bulat. $\blacksquare$ ¦ **Compare start and end.** $z(1)=z(0)$, so $e^{-g(1)}=e^{-g(0)}=1$. That means $g(1)=2\pi ik$ with $k$ whole. $\blacksquare$
. Bilangan $k$ itu menghitung berapa kali $C$ mengelilingi $a$. ¦ That number $k$ counts how many times $C$ goes around $a$.
}
{ **Integral Fresnel.** Hitung $\int_0^\infty\cos x^2\,dx$ dengan membandingkan sinar real dengan sinar yang bersudut $45°$. Pakai bahwa $\int_0^\infty e^{-t^2}\,dt=\frac{\sqrt\pi}2$. ¦ **Fresnel’s integral.** Compute $\int_0^\infty\cos x^2\,dx$ by comparing the real ray with the ray at $45°$. Use that $\int_0^\infty e^{-t^2}\,dt=\frac{\sqrt\pi}2$.
. **Pilih kurvanya.** $e^{iz^2}$ analitik di mana-mana. Ambil irisan $0\to R\to Re^{i\pi/4}\to0$; integralnya nol. Di sinar yang miring $z=te^{i\pi/4}$, jadi $z^2=it^2$ dan $e^{iz^2}=e^{-t^2}$. ¦ **Choose the curve.** $e^{iz^2}$ is analytic everywhere. Take the wedge $0\to R\to Re^{i\pi/4}\to0$; its integral is zero. On the slanted ray $z=te^{i\pi/4}$, so $z^2=it^2$ and $e^{iz^2}=e^{-t^2}$.
. **Busurnya hilang.** Di sana $|e^{iz^2}|=e^{-R^2\sin2\theta}\le e^{-4R^2\theta/\pi}$. Jadi integralnya paling besar $R\int_0^{\pi/4}e^{-4R^2\theta/\pi}\,d\theta<\frac\pi{4R}\to0$. ¦ **The arc disappears.** There $|e^{iz^2}|=e^{-R^2\sin2\theta}\le e^{-4R^2\theta/\pi}$. So its integral is at most $R\int_0^{\pi/4}e^{-4R^2\theta/\pi}\,d\theta<\frac\pi{4R}\to0$.
. **Hasilnya.** $\int_0^\infty e^{ix^2}\,dx=e^{i\pi/4}\frac{\sqrt\pi}2$. Bagian realnya $\frac{\sqrt{2\pi}}4=0.6267$, dan $\int_0^\infty\sin x^2\,dx$ sama besar. $\blacksquare$ ¦ **The result.** $\int_0^\infty e^{ix^2}\,dx=e^{i\pi/4}\frac{\sqrt\pi}2$. Its real part is $\frac{\sqrt{2\pi}}4=0.6267$, and $\int_0^\infty\sin x^2\,dx$ is equally large. $\blacksquare$
. Integral ini muncul di difraksi cahaya di tepi sebuah layar. ¦ This integral appears in the diffraction of light at the edge of a screen.
}
{ **Kurva Gauss yang digeser.** Buktikan $\int_{-\infty}^\infty e^{-\pi(x+ib)^2}\,dx=1$ untuk semua $b$ real, dengan memakai bahwa itu benar untuk $b=0$. Simpulkan transformasi Fourier dari $e^{-\pi x^2}$. ¦ **A shifted Gaussian.** Prove $\int_{-\infty}^\infty e^{-\pi(x+ib)^2}\,dx=1$ for all real $b$, using that it is true for $b=0$. Conclude the Fourier transform of $e^{-\pi x^2}$.
. **Pakai persegi panjang** dengan titik sudut $-R$, $R$, $R+ib$ dan $-R+ib$. Di dalamnya $e^{-\pi z^2}$ analitik. Di kedua sisi tegaknya $|e^{-\pi z^2}|\le e^{-\pi(R^2-b^2)}\to0$. Jadi integral di garis atas sama dengan yang di sumbu real, yaitu 1. ¦ **Use the rectangle** with corners $-R$, $R$, $R+ib$ and $-R+ib$. Inside it $e^{-\pi z^2}$ is analytic. On the two upright sides $|e^{-\pi z^2}|\le e^{-\pi(R^2-b^2)}\to0$. So the integral along the upper line equals the one on the real axis, which is 1.
. **Transformasi Fouriernya.** $\int e^{-\pi x^2-2\pi ixb}\,dx=e^{-\pi b^2}\int e^{-\pi(x+ib)^2}\,dx=e^{-\pi b^2}$. Kurva Gauss ini adalah transformasi Fouriernya sendiri. $\blacksquare$ ¦ **The Fourier transform.** $\int e^{-\pi x^2-2\pi ixb}\,dx=e^{-\pi b^2}\int e^{-\pi(x+ib)^2}\,dx=e^{-\pi b^2}$. This Gaussian is its own Fourier transform. $\blacksquare$
}
? Berapa $\oint_{|z|=2}\left(3z^2+\frac5z+\frac1{z^2}\right)dz$? ¦ What is $\oint_{|z|=2}\left(3z^2+\frac5z+\frac1{z^2}\right)dz$?
+ $10\pi i$
- $2\pi i$
- 0
- $18\pi i$
^ Hanya suku $\frac5z$ yang menyumbang, yaitu $5\cdot2\pi i$. ¦ Only the term $\frac5z$ contributes, namely $5\cdot2\pi i$.
? Berapa $\oint_{|z|=1}\frac{e^z}{z-3}\,dz$? ¦ What is $\oint_{|z|=1}\frac{e^z}{z-3}\,dz$?
+ 0
- $2\pi ie^3$
- $2\pi i$
- $-2\pi ie^3$
^ Titik yang rusak, $z=3$, terletak di luar lingkarannya. ¦ The bad point, $z=3$, lies outside the circle.
? Berapa $\int_0^{i\pi}e^z\,dz$? ¦ What is $\int_0^{i\pi}e^z\,dz$?
+ $-2$
- 0
- 2
- $i\pi$
^ Antiturunannya $e^z$, jadi hasilnya $e^{i\pi}-e^0=-1-1$. ¦ The antiderivative is $e^z$, so the result is $e^{i\pi}-e^0=-1-1$.
? Berapa $\oint\bar z\,dz$ mengelilingi sebuah daerah dengan luas $A$? ¦ What is $\oint\bar z\,dz$ around a region of area $A$?
+ $2iA$
- 0
- $A$
- $2\pi i$
^ Dengan $u=x$ dan $v=-y$ teorema Green memberi $i\iint(1+1)\,dA$. ¦ With $u=x$ and $v=-y$ Green’s theorem gives $i\iint(1+1)\,dA$.
? Apa batas ML untuk $\left|\int\frac{dz}{z^2+1}\right|$ di setengah lingkaran $|z|=R>1$? ¦ What is the ML bound for $\left|\int\frac{dz}{z^2+1}\right|$ on the half circle $|z|=R>1$?
+ $\frac{\pi R}{R^2-1}$
- $\frac{\pi R}{R^2+1}$
- $\frac{2\pi}R$
- $\pi R$
^ Di sana $|z^2+1|\ge R^2-1$, dan panjang busurnya $\pi R$. ¦ There $|z^2+1|\ge R^2-1$, and the length of the arc is $\pi R$.
? Kapan $\int_a^bf\,dz$ pasti tidak bergantung pada lintasannya? ¦ When does $\int_a^bf\,dz$ certainly not depend on the path?
+ Kalau $f$ analitik di sebuah daerah tanpa lubang yang memuat semua lintasannya ¦ If $f$ is analytic on a region without holes that contains all the paths
- Kalau $f$ kontinu di semua lintasannya ¦ If $f$ is continuous on all the paths
- Kalau $|f|$ kecil di semua lintasannya ¦ If $|f|$ is small on all the paths
- Selalu, untuk setiap $f$ ¦ Always, for every $f$
^ Dua lintasan bersama membentuk sebuah kurva tertutup, dan teorema Cauchy berlaku untuknya. ¦ Two paths together form a closed curve, and Cauchy’s theorem applies to it.
`),
lesson('vk-rumus', 'vk-analitik', 'Rumus integral Cauchy ¦ Cauchy\'s integral formula', 'Bab ini menjelaskan bagaimana nilai sebuah fungsi analitik di pinggir sebuah daerah menentukan semua nilainya di dalam, dan tiga akibat besar dari hal itu. ¦ This chapter explains how the values of an analytic function on the rim of a region determine all its values inside, and three great consequences of this.', String.raw`
. Kalau kita tahu suhu di kedua ujung sebuah tongkat, kita belum tahu apa-apa tentang suhu di tengahnya. Untuk fungsi real itu selalu begitu: nilai di ujung-ujung sebuah selang tidak menentukan bagian dalamnya. Untuk fungsi analitik lain ceritanya. Di sana nilai di pinggir sebuah daerah menentukan **semua** nilai di dalamnya. ¦ If we know the temperature at both ends of a rod, we still know nothing about its middle. For real functions it is always like that: the values at the ends of an interval do not determine the inside. For analytic functions it is a different story. There the values on the rim of a region determine **all** the values inside.
# Rumusnya ¦ The formula
. Idenya sederhana. Bagi $f$ dengan $z-a$, sehingga muncul satu titik yang rusak di $a$. Menurut [teorema deformasi](#/math/lessons/vk-cauchy) konturnya boleh menyusut ke sebuah lingkaran kecil di sekitar $a$, dan di sana $f$ hampir sama dengan $f(a)$. ¦ The idea is simple. Divide $f$ by $z-a$, which creates one bad point at $a$. By the [deformation theorem](#/math/lessons/vk-cauchy) the contour may shrink to a small circle around $a$, and there $f$ is almost equal to $f(a)$.
{! Kalau $f$ analitik di kurva tertutup $C$ dan di dalamnya, dan $a$ sebuah titik di dalam $C$, maka $f(a)=\frac1{2\pi i}\oint_C\frac{f(z)}{z-a}\,dz$. ¦ If $f$ is analytic on a closed curve $C$ and inside it, and $a$ is a point inside $C$, then $f(a)=\frac1{2\pi i}\oint_C\frac{f(z)}{z-a}\,dz$.
. **Asumsi:** $C$ tidak memotong dirinya sendiri dan dilalui berlawanan arah jarum jam. ¦ **Assumption:** $C$ does not cross itself and is traversed anticlockwise.
. **Langkah 1: susutkan konturnya.** Ganti $C$ dengan lingkaran $|z-a|=r$ yang kecil, dan tulis $f(z)=f(a)+\left[f(z)-f(a)\right]$. Bagian pertama memberi $\frac{f(a)}{2\pi i}\oint\frac{dz}{z-a}=f(a)$. ¦ **Step 1: shrink the contour.** Replace $C$ by a small circle $|z-a|=r$, and write $f(z)=f(a)+\left[f(z)-f(a)\right]$. The first part gives $\frac{f(a)}{2\pi i}\oint\frac{dz}{z-a}=f(a)$.
. **Langkah 2: sisanya kecil.** Menurut taksiran ML bagian kedua paling besar $\frac1{2\pi}\cdot\frac{\max|f(z)-f(a)|}r\cdot2\pi r=\max|f(z)-f(a)|$. Itu menuju 0 kalau $r\to0$, karena $f$ kontinu. ¦ **Step 2: the rest is small.** By the ML estimate the second part is at most $\frac1{2\pi}\cdot\frac{\max|f(z)-f(a)|}r\cdot2\pi r=\max|f(z)-f(a)|$. That tends to 0 as $r\to0$, because $f$ is continuous.
. **Langkah 3: ia tepat nol.** Bagian kedua tidak bergantung pada $r$, jadi ia tidak hanya kecil, tetapi nol. $\blacksquare$ ¦ **Step 3: it is exactly zero.** The second part does not depend on $r$, so it is not just small, but zero. $\blacksquare$
. **Batas berlakunya:** kalau $a$ di luar $C$, yang diintegralkan analitik di seluruh bagian dalam, dan integralnya 0. ¦ **Where it stops:** if $a$ lies outside $C$, what is integrated is analytic everywhere inside, and the integral is 0.
}
. Ambil sebagai $C$ sebuah lingkaran berpusat di $a$. Maka $dz=i(z-a)\,d\theta$, dan rumusnya menjadi sangat sederhana: nilai di pusat adalah **rata-rata** dari nilai di lingkaran. ¦ Take for $C$ a circle centred at $a$. Then $dz=i(z-a)\,d\theta$, and the formula becomes very simple: the value at the centre is the **mean** of the values on the circle.
= f(a)=\frac1{2\pi}\int_0^{2\pi}f\left(a+re^{i\theta}\right)d\theta
{= Hitung $\oint_{|z|=2}\frac{\cos z}{z(z-3)}\,dz$. Hitung juga rata-rata $e^{\cos\theta}\cos(\sin\theta)$ selama satu putaran. ¦ Compute $\oint_{|z|=2}\frac{\cos z}{z(z-3)}\,dz$. Also compute the mean of $e^{\cos\theta}\cos(\sin\theta)$ over one turn.
. **Integralnya.** Hanya $z=0$ yang terletak di dalam lingkaran. Ambil $f=\frac{\cos z}{z-3}$, yang analitik di dalam. Hasilnya $2\pi if(0)=-\frac{2\pi i}3$. ¦ **The integral.** Only $z=0$ lies inside the circle. Take $f=\frac{\cos z}{z-3}$, which is analytic inside. The result is $2\pi if(0)=-\frac{2\pi i}3$.
. **Rata-ratanya.** $e^{e^{i\theta}}=e^{\cos\theta}\left(\cos(\sin\theta)+i\sin(\sin\theta)\right)$. Jadi fungsi itu bagian real dari $e^z$ di lingkaran satuan, dan rata-ratanya $\operatorname{Re}e^0=1$. ¦ **The mean.** $e^{e^{i\theta}}=e^{\cos\theta}\left(\cos(\sin\theta)+i\sin(\sin\theta)\right)$. So the function is the real part of $e^z$ on the unit circle, and its mean is $\operatorname{Re}e^0=1$.
}
# Turunan semua orde ¦ Derivatives of all orders
. Di rumus itu $a$ hanya muncul di $\frac1{z-a}$. Fungsi sesederhana itu bisa diturunkan terhadap $a$ sebanyak yang kita mau. Jadi $f$ juga bisa. ¦ In that formula $a$ appears only in $\frac1{z-a}$. Such a simple function can be differentiated with respect to $a$ as often as we like. So $f$ can be too.
{! Dengan syarat yang sama $f$ punya turunan dari **semua** orde, dan $f^{(n)}(a)=\frac{n!}{2\pi i}\oint_C\frac{f(z)}{(z-a)^{n+1}}\,dz$. ¦ Under the same conditions $f$ has derivatives of **all** orders, and $f^{(n)}(a)=\frac{n!}{2\pi i}\oint_C\frac{f(z)}{(z-a)^{n+1}}\,dz$.
. **Asumsi:** hanya $f'$ yang diketahui ada. Turunan yang lebih tinggi adalah hasil dari teorema ini, bukan syaratnya. ¦ **Assumption:** only $f'$ is known to exist. The higher derivatives are a result of this theorem, not a condition.
. **Langkah 1: hasil baginya untuk $n=1$.** $\frac{f(a+h)-f(a)}h=\frac1{2\pi i}\oint\frac{f(z)}{(z-a-h)(z-a)}\,dz$. Selisihnya dengan rumus yang diklaim adalah $\frac h{2\pi i}\oint\frac{f(z)}{(z-a-h)(z-a)^2}\,dz$. ¦ **Step 1: the quotient for $n=1$.** $\frac{f(a+h)-f(a)}h=\frac1{2\pi i}\oint\frac{f(z)}{(z-a-h)(z-a)}\,dz$. Its difference from the claimed formula is $\frac h{2\pi i}\oint\frac{f(z)}{(z-a-h)(z-a)^2}\,dz$.
. **Langkah 2: selisihnya menuju 0.** Sebut $d>0$ jarak $a$ dari $C$. Untuk $|h|<\frac d2$ integral terakhir paling besar $\frac{2ML}{d^3}$, dan di depannya ada faktor $h$. ¦ **Step 2: the difference tends to 0.** Call $d>0$ the distance of $a$ from $C$. For $|h|<\frac d2$ the last integral is at most $\frac{2ML}{d^3}$, and in front of it is a factor $h$.
. **Langkah 3: ulangi.** Langkah yang sama membawa dari $n$ ke $n+1$. $\blacksquare$ ¦ **Step 3: repeat.** The same step leads from $n$ to $n+1$. $\blacksquare$
. **Artinya.** Bisa diturunkan satu kali di sebuah cakram berarti bisa diturunkan selamanya. Di garis real itu salah: $x|x|$ punya turunan pertama, tetapi tidak punya turunan kedua di 0. ¦ **What it means.** Being differentiable once on a disc means being differentiable for ever. On the real line that is false: $x|x|$ has a first derivative, but no second derivative at 0.
}
{= Hitung $\oint_{|z|=1}\frac{e^{2z}}{z^4}\,dz$. ¦ Compute $\oint_{|z|=1}\frac{e^{2z}}{z^4}\,dz$.
. **Baca rumusnya.** $z^4=(z-0)^{n+1}$ dengan $n=3$, dan $f=e^{2z}$, jadi $f'''(0)=8$. ¦ **Read the formula.** $z^4=(z-0)^{n+1}$ with $n=3$, and $f=e^{2z}$, so $f'''(0)=8$.
. **Hasilnya** $\frac{2\pi i}{3!}\cdot8=\frac{8\pi i}3$. ¦ **The result** is $\frac{2\pi i}{3!}\cdot8=\frac{8\pi i}3$.
}
. Taksir rumus itu dengan ML di lingkaran $|z-a|=R$, tempat $|f|\le M$. Hasilnya disebut **ketaksamaan Cauchy**: ¦ Estimate that formula with ML on the circle $|z-a|=R$, where $|f|\le M$. The result is called **Cauchy’s inequality**:
= \left|f^{(n)}(a)\right|\le\frac{n!\,M}{R^n}
# Liouville dan teorema dasar aljabar ¦ Liouville and the fundamental theorem of algebra
{! (Liouville) Fungsi yang analitik di seluruh bidang dan terbatas adalah konstan. Akibatnya setiap polinom yang tidak konstan punya setidaknya satu akar kompleks. ¦ (Liouville) A function that is analytic on the whole plane and bounded is constant. Consequently every polynomial that is not constant has at least one complex root.
. **Asumsi:** $|f|\le M$ di **seluruh** bidang, bukan hanya di sumbu real. ¦ **Assumption:** $|f|\le M$ on the **whole** plane, not only on the real axis.
. **Langkah 1: turunannya nol.** Menurut ketaksamaan Cauchy $|f'(a)|\le\frac MR$ untuk setiap $R$. Dengan $R\to\infty$ didapat $f'(a)=0$, untuk setiap $a$. Jadi $f$ konstan. ¦ **Step 1: the derivative is zero.** By Cauchy’s inequality $|f'(a)|\le\frac MR$ for every $R$. Letting $R\to\infty$ gives $f'(a)=0$, for every $a$. So $f$ is constant.
. **Langkah 2: polinomnya.** Andaikan sebuah polinom $p$ yang tidak konstan tidak punya akar. Maka $\frac1p$ analitik di seluruh bidang. Untuk $|z|\to\infty$ $|p|\to\infty$, jadi $\frac1p$ terbatas, dan menurut langkah 1 konstan. Itu bertentangan. $\blacksquare$ ¦ **Step 2: the polynomial.** Suppose a polynomial $p$ that is not constant has no root. Then $\frac1p$ is analytic on the whole plane. As $|z|\to\infty$, $|p|\to\infty$, so $\frac1p$ is bounded, and by step 1 constant. That is a contradiction. $\blacksquare$
. **Artinya.** Bagi polinomnya dengan faktor dari akar itu, dan ulangi. Sebuah polinom berderajat $n$ punya tepat $n$ akar, kalau akar kembar dihitung dua kali. Karena itu sebuah sistem berorde $n$ punya $n$ kutub. ¦ **What it means.** Divide the polynomial by the factor of that root and repeat. A polynomial of degree $n$ has exactly $n$ roots, if a double root is counted twice. That is why a system of order $n$ has $n$ poles.
. **Batas berlakunya:** $\sin x$ terbatas di sumbu real dan tidak konstan. Itu tidak bertentangan, karena $\sin(iy)=i\sinh y$ tidak terbatas. ¦ **Where it stops:** $\sin x$ is bounded on the real axis and not constant. That is no contradiction, because $\sin(iy)=i\sinh y$ is not bounded.
}
& vk-rata Galat rata-rata $N$ titik di lingkaran $|z|=r$ untuk $f=\frac1{1-z}$, terhadap nilai sebenarnya $f(0)=1$. Skala tegaknya logaritma, dan galatnya turun secepat $r^N$. ¦ The error of the mean of $N$ points on the circle $|z|=r$ for $f=\frac1{1-z}$, against the true value $f(0)=1$. The vertical scale is logarithmic, and the error falls as fast as $r^N$.
# Ringkasan ¦ Summary
| Hasil ¦ Result | Artinya ¦ Meaning |
| $f(a)=\frac1{2\pi i}\oint_C\frac{f(z)}{z-a}\,dz$ | Pinggir menentukan bagian dalam ¦ The rim determines the inside |
| Nilai rata-rata ¦ Mean value | $f$ di pusat sama dengan rata-ratanya di lingkaran ¦ $f$ at the centre equals its mean over the circle |
| $f^{(n)}(a)=\frac{n!}{2\pi i}\oint_C\frac{f(z)}{(z-a)^{n+1}}\,dz$ | Semua turunan ada ¦ All derivatives exist |
| $\lvert f^{(n)}(a)\rvert\le\frac{n!\,M}{R^n}$ | Ketaksamaan Cauchy ¦ Cauchy’s inequality |
| Liouville | Terbatas dan analitik di seluruh bidang berarti konstan ¦ Bounded and analytic on the whole plane means constant |
# Tantangan ¦ Challenges
{ **Rata-rata yang hampir sempurna.** $f=\sum a_kz^k$ analitik di sebuah cakram yang sedikit lebih besar daripada $|z|\le1$. Buktikan bahwa rata-rata $f$ di $N$ [akar kesatuan](#/math/lessons/vk-bidang) tepat $a_0+a_N+a_{2N}+\dots$. Mengapa itu membuat aturan trapesium sangat teliti untuk fungsi periodik? ¦ **An almost perfect mean.** $f=\sum a_kz^k$ is analytic on a disc slightly larger than $|z|\le1$. Prove that the mean of $f$ over the $N$ [roots of unity](#/math/lessons/vk-bidang) is exactly $a_0+a_N+a_{2N}+\dots$. Why does that make the trapezoid rule very accurate for periodic functions?
. **Satu suku.** Rata-rata $a_kz^k$ di titik-titik itu $\frac{a_k}N\sum_j\omega^{jk}$. Itu $a_k$ kalau $N$ membagi $k$, dan 0 kalau tidak. ¦ **One term.** The mean of $a_kz^k$ over those points is $\frac{a_k}N\sum_j\omega^{jk}$. That is $a_k$ if $N$ divides $k$, and 0 otherwise.
. **Galatnya.** Rata-rata yang benar $a_0$, jadi galatnya kira-kira $|a_N|$. Menurut ketaksamaan Cauchy $|a_k|\le\frac M{R^k}$ dengan $R>1$. Jadi galatnya turun secara eksponensial, dan jauh lebih cepat daripada $\frac1{N^2}$ yang biasa. ¦ **The error.** The true mean is $a_0$, so the error is about $|a_N|$. By Cauchy’s inequality $|a_k|\le\frac M{R^k}$ with $R>1$. So the error falls exponentially, and much faster than the usual $\frac1{N^2}$.
. **Di pengolahan sinyal** ini disebut aliasing: dengan $N$ titik koefisien ke-$N$ tidak bisa dibedakan dari yang ke-0. $\blacksquare$ ¦ **In signal processing** this is called aliasing: with $N$ points coefficient $N$ cannot be told from coefficient 0. $\blacksquare$
}
{ **Liouville yang lebih kuat.** $f$ analitik di seluruh bidang dan $|f(z)|\le A+B|z|^n$ untuk konstanta $A$, $B$ dan suatu $n$ bulat. Buktikan bahwa $f$ sebuah polinom berderajat paling tinggi $n$. ¦ **A stronger Liouville.** $f$ is analytic on the whole plane and $|f(z)|\le A+B|z|^n$ for constants $A$, $B$ and some whole $n$. Prove that $f$ is a polynomial of degree at most $n$.
. **Taksir turunan ke-$(n+1)$.** Di lingkaran $|z-a|=R$ berlaku $|z|\le|a|+R$, jadi $\left|f^{(n+1)}(a)\right|\le\frac{(n+1)!\left(A+B(|a|+R)^n\right)}{R^{n+1}}\to0$ untuk $R\to\infty$. ¦ **Estimate the $(n+1)$-th derivative.** On the circle $|z-a|=R$ we have $|z|\le|a|+R$, so $\left|f^{(n+1)}(a)\right|\le\frac{(n+1)!\left(A+B(|a|+R)^n\right)}{R^{n+1}}\to0$ as $R\to\infty$.
. **Integralkan kembali.** Turunan itu nol di mana-mana, jadi sesudah $n+1$ kali mengintegralkan yang tersisa sebuah polinom berderajat paling tinggi $n$. $\blacksquare$ ¦ **Integrate back.** That derivative is zero everywhere, so after integrating $n+1$ times a polynomial of degree at most $n$ is left. $\blacksquare$
}
{ **Lemma Schwarz.** $f$ analitik di $|z|<1$, dengan $f(0)=0$ dan $|f|\le1$. Buktikan $|f(z)|\le|z|$. ¦ **Schwarz’s lemma.** $f$ is analytic for $|z|<1$, with $f(0)=0$ and $|f|\le1$. Prove $|f(z)|\le|z|$.
. **Bagi dengan $z$.** $g(z)=\frac{f(z)}z$ dengan $g(0)=f'(0)$ analitik, karena deretnya hanya bergeser satu suku. Di lingkaran $|z|=r$ berlaku $|g|\le\frac1r$. ¦ **Divide by $z$.** $g(z)=\frac{f(z)}z$ with $g(0)=f'(0)$ is analytic, because its series is only shifted by one term. On the circle $|z|=r$ we have $|g|\le\frac1r$.
. **Pakai prinsip maksimum** dari [bab sesudah ini](#/math/lessons/vk-harmonik): di dalam lingkaran itu juga $|g|\le\frac1r$. Biarkan $r\to1$. $\blacksquare$ ¦ **Use the maximum principle** from the [chapter after this one](#/math/lessons/vk-harmonik): inside that circle also $|g|\le\frac1r$. Let $r\to1$. $\blacksquare$
}
? Berapa $\frac1{2\pi i}\oint_{|z|=3}\frac{z^2+1}{z-2}\,dz$? ¦ What is $\frac1{2\pi i}\oint_{|z|=3}\frac{z^2+1}{z-2}\,dz$?
+ 5
- $10\pi i$
- 3
- 0
^ Itu nilai $z^2+1$ di $z=2$. ¦ That is the value of $z^2+1$ at $z=2$.
? Berapa $\oint_{|z|=1}\frac{\sin z}{z^2}\,dz$? ¦ What is $\oint_{|z|=1}\frac{\sin z}{z^2}\,dz$?
+ $2\pi i$
- 0
- $\pi i$
- $4\pi i$
^ Rumus turunan dengan $n=1$ memberi $2\pi if'(0)=2\pi i\cos0$. ¦ The derivative formula with $n=1$ gives $2\pi if'(0)=2\pi i\cos0$.
? Berapa rata-rata $f(z)=z^3+4z-7$ di lingkaran $|z|=10$? ¦ What is the mean of $f(z)=z^3+4z-7$ on the circle $|z|=10$?
+ $-7$
- 993
- 0
- 1033
^ Rata-ratanya sama dengan nilai di pusat, $f(0)$. ¦ The mean equals the value at the centre, $f(0)$.
? $f$ analitik di $|z|\le2$ dengan $|f|\le12$. Apa batas untuk $|f''(0)|$ menurut ketaksamaan Cauchy? ¦ $f$ is analytic for $|z|\le2$ with $|f|\le12$. What bound does Cauchy’s inequality give for $|f''(0)|$?
+ 6
- 12
- 3
- 24
^ $\frac{2!\cdot12}{2^2}=6$.
? $f$ analitik di seluruh bidang dan $\operatorname{Re}f\le5$. Apa yang bisa disimpulkan tentang $f$? ¦ $f$ is analytic on the whole plane and $\operatorname{Re}f\le5$. What can be concluded about $f$?
+ $f$ konstan ¦ $f$ is constant
- $f$ sebuah polinom yang tidak konstan ¦ $f$ is a polynomial that is not constant
- $f$ terbatas, tetapi tidak harus konstan ¦ $f$ is bounded, but need not be constant
- Tidak ada yang bisa disimpulkan ¦ Nothing can be concluded
^ $|e^f|=e^{\operatorname{Re}f}\le e^5$, jadi menurut Liouville $e^f$ konstan. ¦ $|e^f|=e^{\operatorname{Re}f}\le e^5$, so by Liouville $e^f$ is constant.
? Mengapa fungsi real yang hanya bisa diturunkan satu kali tidak bertentangan dengan teorema ini? ¦ Why do real functions that can be differentiated only once not contradict this theorem?
+ Turunan kompleks menuntut limit yang sama dari semua arah di bidang ¦ The complex derivative demands the same limit from all directions in the plane
- Fungsi real tidak pernah kontinu ¦ Real functions are never continuous
- Teoremanya hanya berlaku untuk polinom ¦ The theorem holds only for polynomials
- Faktor $n!$ di rumusnya terlalu besar ¦ The factor $n!$ in the formula is too large
^ Fungsi seperti $x|x|$ tidak bisa diperluas menjadi fungsi analitik di sekitar 0. ¦ A function like $x|x|$ cannot be extended to an analytic function around 0.
`),
lesson('vk-harmonik', 'vk-analitik', 'Fungsi harmonik ¦ Harmonic functions', 'Bab ini menjelaskan fungsi harmonik, yang menggambarkan potensial listrik dan suhu yang tunak, hubungannya dengan fungsi analitik, dan mengapa nilai tertingginya selalu di pinggir. ¦ This chapter explains harmonic functions, which describe electric potentials and settled temperatures, their link with analytic functions, and why their highest value is always at the edge.', String.raw`
. Panaskan pinggir sebuah pelat logam dengan cara apa pun, jaga suhu pinggir itu tetap, dan tunggu. Akhirnya suhu di dalam tidak berubah lagi. Di setiap titik panas yang masuk lalu sama dengan panas yang keluar, dan itu hanya mungkin kalau suhu setiap titik sama dengan rata-rata suhu di sekitarnya. Potensial listrik di ruang tanpa muatan punya sifat yang sama. ¦ Heat the edge of a metal plate in any way you like, keep the temperature of that edge fixed, and wait. In the end the temperature inside no longer changes. At every point the heat flowing in then equals the heat flowing out, and that is possible only if the temperature of every point equals the mean of the temperatures around it. The electric potential in a space without charge has the same property.
: Fungsi harmonik ¦ Harmonic function :: fungsi real $u(x,y)$ dengan $u_{xx}+u_{yy}=0$, dengan turunan kedua yang kontinu. Persamaan itu disebut **persamaan Laplace**. ¦ a real function $u(x,y)$ with $u_{xx}+u_{yy}=0$, with continuous second derivatives. That equation is called **Laplace’s equation**.
# Bagian real dan pasangannya ¦ The real part and its partner
. Kita sudah melihat di [bab tentang fungsi analitik](#/math/lessons/vk-turunan) bahwa bagian real sebuah fungsi analitik memenuhi $u_{xx}=-u_{yy}$. Yang mengejutkan adalah bahwa kebalikannya juga benar. ¦ We already saw in the [chapter on analytic functions](#/math/lessons/vk-turunan) that the real part of an analytic function satisfies $u_{xx}=-u_{yy}$. What is surprising is that the converse is true as well.
{! Bagian real dan imajiner sebuah fungsi analitik adalah harmonik. Sebaliknya, setiap $u$ yang harmonik di sebuah cakram adalah bagian real sebuah fungsi analitik. ¦ The real and imaginary parts of an analytic function are harmonic. Conversely, every $u$ that is harmonic on a disc is the real part of an analytic function.
. **Asumsi:** turunan keduanya kontinu, jadi urutan turunan boleh ditukar. Untuk fungsi analitik itu [selalu benar](#/math/lessons/vk-rumus). ¦ **Assumption:** the second derivatives are continuous, so the order of derivatives may be swapped. For analytic functions that is [always true](#/math/lessons/vk-rumus).
. **Langkah 1: ke satu arah.** Dari Cauchy-Riemann $u_{xx}=(v_y)_x=(v_x)_y=-u_{yy}$. Untuk $v$ buktinya sama. ¦ **Step 1: one direction.** From Cauchy-Riemann $u_{xx}=(v_y)_x=(v_x)_y=-u_{yy}$. For $v$ the proof is the same.
. **Langkah 2: ke arah lain, buat turunannya dulu.** Ambil $g=u_x-iu_y$. Ia memenuhi Cauchy-Riemann: $(u_x)_x=(-u_y)_y$ karena $u$ harmonik, dan $(u_x)_y=-(-u_y)_x$ karena urutannya boleh ditukar. ¦ **Step 2: the other direction, first build the derivative.** Take $g=u_x-iu_y$. It satisfies Cauchy-Riemann: $(u_x)_x=(-u_y)_y$ because $u$ is harmonic, and $(u_x)_y=-(-u_y)_x$ because the order may be swapped.
. **Langkah 3: integralkan.** Di sebuah cakram $F(z)=u(a)+\int_a^zg\,dz$ tidak bergantung pada lintasannya, menurut [teorema Cauchy](#/math/lessons/vk-cauchy), dan $F'=g$. Jadi bagian real $F$ punya turunan parsial yang sama dengan $u$, dan nilai yang sama di $a$. $\blacksquare$ ¦ **Step 3: integrate.** On a disc $F(z)=u(a)+\int_a^zg\,dz$ does not depend on the path, by [Cauchy’s theorem](#/math/lessons/vk-cauchy), and $F'=g$. So the real part of $F$ has the same partial derivatives as $u$, and the same value at $a$. $\blacksquare$
. **Batas berlakunya:** di daerah dengan lubang ini bisa gagal. $\ln|z|$ harmonik di sekitar 0, tetapi pasangannya $\arg z$ melompat. Dalam listrik lompatan itu adalah muatan di dalam lubangnya. ¦ **Where it stops:** on a region with a hole this can fail. $\ln|z|$ is harmonic around 0, but its partner $\arg z$ jumps. In electricity that jump is the charge inside the hole.
}
: Potensial kompleks ¦ Complex potential :: fungsi analitik $F=\phi+i\psi$ yang bagian realnya $\phi$ potensial listrik. ¦ an analytic function $F=\phi+i\psi$ whose real part $\phi$ is the electric potential.
. Kedua bagiannya punya arti. Kurva dengan $\phi$ konstan adalah **ekuipotensial**, dan kurva dengan $\psi$ konstan adalah **garis medan**. Keduanya selalu tegak lurus, karena menurut Cauchy-Riemann $\nabla\phi\cdot\nabla\psi=\phi_x\psi_x+\phi_y\psi_y=0$. Kuat medannya, yaitu panjang $\nabla\phi$, adalah $|E|=|F'|$. ¦ Both parts have a meaning. Curves of constant $\phi$ are **equipotentials**, and curves of constant $\psi$ are **field lines**. The two are always perpendicular, because by Cauchy-Riemann $\nabla\phi\cdot\nabla\psi=\phi_x\psi_x+\phi_y\psi_y=0$. The field strength, the length of $\nabla\phi$, is $|E|=|F'|$.
{= Dua pelat logam yang sangat lebar bersama menutupi sumbu $x$. Pelat kanan ($x>0$) ada pada 0 V dan pelat kiri pada 100 V, dengan celah yang sangat sempit di 0. Berapa potensial dan kuat medan di titik $z=3+4i$, dalam cm? ¦ Two very wide metal plates together cover the $x$ axis. The right plate ($x>0$) is at 0 V and the left one at 100 V, with a very narrow gap at 0. What are the potential and the field strength at the point $z=3+4i$, in cm?
. **Tebak fungsi harmoniknya.** Sudut $\theta=\operatorname{Im}\operatorname{Log}z$ harmonik di atas sumbu, dengan nilai 0 di kanan dan $\pi$ di kiri. Jadi $\phi=\frac{100}\pi\theta$. ¦ **Guess the harmonic function.** The angle $\theta=\operatorname{Im}\operatorname{Log}z$ is harmonic above the axis, with the value 0 on the right and $\pi$ on the left. So $\phi=\frac{100}\pi\theta$.
. **Potensialnya.** $\theta=\arctan\frac43=0.927$, jadi $\phi=29.5$ V. ¦ **The potential.** $\theta=\arctan\frac43=0.927$, so $\phi=29.5$ V.
. **Medannya.** Turunan $\operatorname{Log}z$ adalah $\frac1z$, jadi $|E|=\frac{100}\pi\cdot\frac1{|z|}=\frac{100}{5\pi}=6.37$ V/cm. ¦ **The field.** The derivative of $\operatorname{Log}z$ is $\frac1z$, so $|E|=\frac{100}\pi\cdot\frac1{|z|}=\frac{100}{5\pi}=6.37$ V/cm.
}
# Prinsip maksimum ¦ The maximum principle
. Ambil bagian real dari [rumus rata-rata](#/math/lessons/vk-rumus). Maka nilai $u$ di pusat setiap lingkaran adalah rata-rata nilainya di lingkaran itu. Sebuah rata-rata tidak bisa lebih besar daripada semua bilangan yang dirata-ratakan. Jadi di dalam tidak bisa ada puncak. ¦ Take the real part of the [mean value formula](#/math/lessons/vk-rumus). Then the value of $u$ at the centre of any circle is the mean of its values on that circle. A mean cannot be larger than all the numbers it is the mean of. So there can be no peak inside.
{! Fungsi harmonik di sebuah daerah terhubung yang mencapai maksimumnya di sebuah titik dalam adalah konstan. Hal yang sama berlaku untuk $|f|$ kalau $f$ analitik. ¦ A harmonic function on a connected region that reaches its maximum at an inner point is constant. The same holds for $|f|$ if $f$ is analytic.
. **Asumsi:** daerahnya terhubung dan terbuka, yaitu tanpa pinggirnya. ¦ **Assumption:** the region is connected and open, that is without its edge.
. **Langkah 1: sebuah lingkaran di sekitar puncak.** Kalau $u(a)=M$ adalah maksimumnya, rata-rata $u$ di setiap lingkaran kecil di sekitar $a$ juga $M$. Itu hanya mungkin kalau $u=M$ di seluruh lingkaran itu. ¦ **Step 1: a circle around the peak.** If $u(a)=M$ is the maximum, the mean of $u$ on every small circle around $a$ is $M$ too. That is possible only if $u=M$ on the whole circle.
. **Langkah 2: sebarkan.** Jadi di sekitar setiap titik dengan $u=M$ ada sebuah cakram dengan $u=M$. Berjalanlah dari cakram ke cakram: karena $u$ kontinu dan daerahnya terhubung, setiap titik tercapai. ¦ **Step 2: spread it.** So around every point with $u=M$ there is a disc with $u=M$. Walk from disc to disc: as $u$ is continuous and the region is connected, every point is reached.
. **Langkah 3: untuk $|f|$.** $|f(a)|$ paling besar sama dengan rata-rata $|f|$ di lingkarannya, jadi langkah-langkah yang sama berlaku. $\blacksquare$ ¦ **Step 3: for $|f|$.** $|f(a)|$ is at most the mean of $|f|$ on the circle, so the same steps apply. $\blacksquare$
. **Artinya.** Suhu dan potensial yang tertinggi selalu ada di pinggir. Karena itu sebuah muatan tidak bisa melayang stabil di dalam medan yang statis. Selain itu persamaan Laplace dengan nilai pinggir yang diberikan hanya punya satu penyelesaian: selisih dua penyelesaian nol di pinggir, jadi nol di dalam. ¦ **What it means.** The highest temperature or potential is always at the edge. That is why a charge cannot float stably in a static field. Moreover Laplace’s equation with given edge values has only one solution: the difference of two solutions is zero at the edge, so zero inside.
. **Batas berlakunya:** daerahnya harus terbatas untuk kesimpulan tentang pinggir itu. $u=y$ di setengah bidang atas nol di pinggirnya, tetapi tidak nol di dalam. ¦ **Where it stops:** the region must be bounded for that conclusion about the edge. $u=y$ on the upper half plane is zero on its edge, but not inside.
}
# Rumus Poisson ¦ Poisson’s formula
. Nilai di pusat adalah rata-rata nilai di pinggir. Bagaimana dengan titik lain? Rasanya bagian pinggir yang dekat harus lebih berpengaruh daripada yang jauh. Rumus berikut memberi bobot yang tepat. ¦ The value at the centre is the mean of the values on the edge. What about other points? It seems that the nearby part of the edge should count more than the distant part. The next formula gives the exact weights.
{! Kalau $u$ harmonik di $|z|\le1$, maka $u(re^{i\theta})=\frac1{2\pi}\int_0^{2\pi}P_r(\theta-t)\,u(e^{it})\,dt$ untuk $r<1$, dengan $P_r(\alpha)=\frac{1-r^2}{1-2r\cos\alpha+r^2}$. ¦ If $u$ is harmonic for $|z|\le1$, then $u(re^{i\theta})=\frac1{2\pi}\int_0^{2\pi}P_r(\theta-t)\,u(e^{it})\,dt$ for $r<1$, with $P_r(\alpha)=\frac{1-r^2}{1-2r\cos\alpha+r^2}$.
. **Asumsi:** $u$ harmonik sampai sedikit di luar lingkarannya, jadi deretnya boleh dijumlahkan suku demi suku. ¦ **Assumption:** $u$ is harmonic up to slightly beyond the circle, so the series may be summed term by term.
. **Langkah 1: tulis sebagai deret.** $u$ adalah bagian real dari $\sum a_nz^n$, jadi $u(re^{i\theta})=\sum_{n=-\infty}^\infty c_nr^{|n|}e^{in\theta}$. Untuk $r=1$ itu deret Fourier dari nilai di pinggir, dengan $c_n=\frac1{2\pi}\int_0^{2\pi}u(e^{it})e^{-int}\,dt$. ¦ **Step 1: write it as a series.** $u$ is the real part of $\sum a_nz^n$, so $u(re^{i\theta})=\sum_{n=-\infty}^\infty c_nr^{|n|}e^{in\theta}$. For $r=1$ this is the Fourier series of the edge values, with $c_n=\frac1{2\pi}\int_0^{2\pi}u(e^{it})e^{-int}\,dt$.
. **Langkah 2: masukkan $c_n$ dan tukar urutannya.** Bobotnya menjadi $P_r(\alpha)=\sum r^{|n|}e^{in\alpha}$ dengan $\alpha=\theta-t$. ¦ **Step 2: insert $c_n$ and swap the order.** The weight becomes $P_r(\alpha)=\sum r^{|n|}e^{in\alpha}$ with $\alpha=\theta-t$.
. **Langkah 3: jumlahkan deret geometrinya.** ¦ **Step 3: sum the geometric series.** This gives
= P_r(\alpha)=1+2\operatorname{Re}\frac{re^{i\alpha}}{1-re^{i\alpha}}=\operatorname{Re}\frac{1+re^{i\alpha}}{1-re^{i\alpha}}=\frac{1-r^2}{1-2r\cos\alpha+r^2}\quad\blacksquare
. **Artinya.** Bergerak ke dalam mengalikan harmonik ke-$n$ dengan $r^{|n|}$. Itu sebuah filter: detail yang halus di pinggir cepat hilang. ¦ **What it means.** Moving inwards multiplies harmonic $n$ by $r^{|n|}$. That is a filter: fine detail at the edge fades quickly.
. **Batas berlakunya:** rumus ini untuk cakram berjari-jari 1. Untuk jari-jari $R$ ganti $r$ dengan $\frac rR$. ¦ **Where it stops:** this formula is for a disc of radius 1. For radius $R$ replace $r$ by $\frac rR$.
}
& vk-poisson Setengah pinggir cakram 1 V, setengahnya 0 V. Potensial di lingkaran berjari-jari $r$ di dalamnya. ¦ Half of the edge of a disc is at 1 V, the other half at 0 V. The potential on a circle of radius $r$ inside.
{= Setengah atas pinggir sebuah cakram berjari-jari 1 ada pada 1 V, dan setengah bawahnya pada 0 V. Berapa potensial di $z=\frac i2$? ¦ The upper half of the edge of a disc of radius 1 is at 1 V, and the lower half at 0 V. What is the potential at $z=\frac i2$?
. **Deret di pinggir.** Itu sebuah gelombang kotak: $\frac12+\frac2\pi\left(\sin\theta+\frac{\sin3\theta}3+\frac{\sin5\theta}5+\dots\right)$. ¦ **The series on the edge.** It is a square wave: $\frac12+\frac2\pi\left(\sin\theta+\frac{\sin3\theta}3+\frac{\sin5\theta}5+\dots\right)$.
. **Di dalam.** Kalikan harmonik ke-$n$ dengan $r^n$. Di sumbu tegak, $\theta=\frac\pi2$, jumlahnya $r-\frac{r^3}3+\frac{r^5}5-\dots=\arctan r$. ¦ **Inside.** Multiply harmonic $n$ by $r^n$. On the vertical axis, $\theta=\frac\pi2$, the sum is $r-\frac{r^3}3+\frac{r^5}5-\dots=\arctan r$.
. **Hasilnya** $\phi=\frac12+\frac2\pi\arctan\frac12=0.795$ V. ¦ **The result** is $\phi=\frac12+\frac2\pi\arctan\frac12=0.795$ V.
}
# Ringkasan ¦ Summary
| Istilah ¦ Term | Artinya ¦ Meaning |
| $u_{xx}+u_{yy}=0$ | Persamaan Laplace: $u$ harmonik ¦ Laplace’s equation: $u$ is harmonic |
| $F=\phi+i\psi$ | Potensial kompleks: potensial dan garis medan ¦ Complex potential: potential and field lines |
| $\lvert E\rvert=\lvert F'\rvert$ | Kuat medan ¦ Field strength |
| Prinsip maksimum ¦ Maximum principle | Nilai tertinggi ada di pinggir ¦ The highest value is at the edge |
| $P_r(\alpha)$ | Bobot dari titik pinggir pada sudut $\alpha$ ¦ Weight of the edge point at angle $\alpha$ |
# Tantangan ¦ Challenges
{ **Kisi resistor.** Di sebuah kisi persegi dari resistor yang sama, tegangan setiap simpul dalam adalah rata-rata tegangan keempat tetangganya, dan tegangan simpul-simpul pinggir diberikan. Buktikan prinsip maksimum untuk kisi itu, dan simpulkan bahwa penyelesaiannya hanya satu. ¦ **A resistor grid.** In a square grid of equal resistors, the voltage of every inner node is the mean of the voltages of its four neighbours, and the voltages of the edge nodes are given. Prove the maximum principle for this grid, and conclude that there is only one solution.
. **Berjalan ke pinggir.** Ambil sebuah simpul dalam dengan tegangan tertinggi $M$. Rata-rata empat bilangan yang tidak lebih dari $M$ hanya bisa $M$ kalau keempatnya $M$. Teruskan ke tetangganya sampai pinggir. Jadi ada simpul pinggir dengan tegangan $M$. ¦ **Walk to the edge.** Take an inner node with the highest voltage $M$. The mean of four numbers not above $M$ can be $M$ only if all four are $M$. Go on to a neighbour until the edge is reached. So some edge node has the voltage $M$.
. **Hanya satu penyelesaian.** Selisih dua penyelesaian nol di pinggir dan memenuhi aturan rata-rata yang sama. Jadi maksimum dan minimumnya nol. $\blacksquare$ ¦ **Only one solution.** The difference of two solutions is zero at the edge and obeys the same rule of means. So its maximum and minimum are zero. $\blacksquare$
}
{ **Jalan acak.** Seekor semut mulai di pusat sebuah cakram dan berjalan secara acak sampai ia mencapai pinggir. Mengapa peluangnya untuk keluar lewat sebuah busur dengan sudut $\beta$ tepat $\frac\beta{2\pi}$? Berapa peluang untuk keluar lewat busur setengah lingkaran, kalau ia mulai di $r=\frac12$ ke arah tengah busur itu? ¦ **A random walk.** An ant starts at the centre of a disc and walks at random until it reaches the edge. Why is its chance of leaving through an arc of angle $\beta$ exactly $\frac\beta{2\pi}$? What is the chance of leaving through a half-circle arc, if it starts at $r=\frac12$ in the direction of the middle of that arc?
. **Peluang itu harmonik.** Dari titik awal mana pun semut itu harus melewati setiap lingkaran kecil di sekitarnya, dan setiap titiknya sama mungkin. Jadi peluangnya sama dengan rata-rata peluang di lingkaran itu. ¦ **The chance is harmonic.** From any starting point the ant must cross every small circle around it, with every point of the circle equally likely. So its chance equals the mean of the chances on that circle.
. **Nilai pinggirnya.** Di busur itu peluangnya 1, dan di bagian pinggir yang lain 0. Di pusat didapat rata-rata pinggirnya, $\frac\beta{2\pi}$. ¦ **The edge values.** On that arc the chance is 1, and on the rest of the edge 0. At the centre we get the mean over the edge, $\frac\beta{2\pi}$.
. **Pertanyaan kedua** tepat contoh di atas, jadi peluangnya 0.795. $\blacksquare$ ¦ **The second question** is exactly the example above, so the chance is 0.795. $\blacksquare$
}
{ **Ketaksamaan Harnack.** $u>0$ harmonik di $|z|<1$. Buktikan $\frac{1-r}{1+r}u(0)\le u(re^{i\theta})\le\frac{1+r}{1-r}u(0)$. ¦ **Harnack’s inequality.** $u>0$ is harmonic for $|z|<1$. Prove $\frac{1-r}{1+r}u(0)\le u(re^{i\theta})\le\frac{1+r}{1-r}u(0)$.
. **Batas untuk bobotnya.** Penyebut $P_r$ terletak di antara $(1-r)^2$ dan $(1+r)^2$, jadi $\frac{1-r}{1+r}\le P_r\le\frac{1+r}{1-r}$. ¦ **Bounds for the weight.** The denominator of $P_r$ lies between $(1-r)^2$ and $(1+r)^2$, so $\frac{1-r}{1+r}\le P_r\le\frac{1+r}{1-r}$.
. **Ambil rata-ratanya.** Kalikan dengan nilai $u>0$ di pinggir dan rata-ratakan. Rata-rata $u$ di pinggir adalah $u(0)$. Kalau $u$ tidak kontinu sampai ke pinggir, pakai dulu lingkaran yang sedikit lebih kecil. $\blacksquare$ ¦ **Take the mean.** Multiply by the values $u>0$ on the edge and take the mean. The mean of $u$ on the edge is $u(0)$. If $u$ is not continuous up to the edge, first use a slightly smaller circle. $\blacksquare$
}
? Fungsi mana yang harmonik? ¦ Which function is harmonic?
+ $x^2-y^2+3xy$
- $x^2+y^2$
- $x^2y$
- $e^{x}\cos2y$
^ $u_{xx}+u_{yy}=2-2+0=0$.
? $u$ harmonik di sebuah cakram, dan di pinggirnya $u=3+2\cos\theta$. Berapa $u$ di pusat? ¦ $u$ is harmonic on a disc, and on its edge $u=3+2\cos\theta$. What is $u$ at the centre?
+ 3
- 5
- 1
- 0
^ Itu rata-rata nilai di pinggir, dan rata-rata $\cos\theta$ nol. ¦ It is the mean of the edge values, and the mean of $\cos\theta$ is zero.
? Untuk pinggir yang sama, dengan jari-jari 1, berapa $u$ di $z=\frac12$? ¦ For the same edge, with radius 1, what is $u$ at $z=\frac12$?
+ 4
- 5
- 3.5
- 3
^ $u=3+2r\cos\theta$ dengan $r=\frac12$ dan $\theta=0$. ¦ $u=3+2r\cos\theta$ with $r=\frac12$ and $\theta=0$.
? Berapa nilai terbesar $|z^2-1|$ di cakram $|z|\le2$? ¦ What is the largest value of $|z^2-1|$ on the disc $|z|\le2$?
+ 5
- 3
- 4
- 1
^ Maksimumnya di pinggir, di $z=\pm2i$, tempat $z^2=-4$. ¦ The maximum is on the edge, at $z=\pm2i$, where $z^2=-4$.
? Potensial kompleksnya $F=-2i\operatorname{Log}z$. Seperti apa ekuipotensialnya? ¦ The complex potential is $F=-2i\operatorname{Log}z$. What do its equipotentials look like?
+ Sinar-sinar dari titik asal ¦ Rays from the origin
- Lingkaran di sekitar titik asal ¦ Circles around the origin
- Garis-garis mendatar ¦ Horizontal lines
- Parabola ¦ Parabolas
^ $\operatorname{Re}F=2\theta$, dan $\theta$ konstan di setiap sinar. ¦ $\operatorname{Re}F=2\theta$, and $\theta$ is constant on every ray.
? Berapa bagian dari harmonik ke-10 di pinggir sebuah cakram berjari-jari 1 yang tersisa di $r=0.8$? ¦ How much of the 10th harmonic on the edge of a disc of radius 1 is left at $r=0.8$?
+ 11%
- 80%
- 8%
- 1%
^ $0.8^{10}=0.107$.
`),
];
