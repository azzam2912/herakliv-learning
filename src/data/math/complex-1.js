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

lesson('vk-cauchy', 'vk-analitik', 'Teorema Cauchy ¦ Cauchy\'s theorem', 'Integral di lintasan tertutup hilang selama fungsinya analitik di dalam. Jadi lintasannya boleh kamu geser sesukamu. ¦ The integral round a closed path vanishes as long as the function is analytic inside. So you may move the path as you like.', String.raw`
. Integral kontur adalah integral garis: potong lintasan $C$ jadi langkah kecil $dz$, kalikan dengan $f$, jumlahkan. Dengan $z(t)$: $\int_Cf\,dz=\int_a^bf(z(t))\,z'(t)\,dt$. ¦ A contour integral is a line integral: cut the path $C$ into small steps $dz$, multiply by $f$ and add. With $z(t)$: $\int_Cf\,dz=\int_a^bf(z(t))\,z'(t)\,dt$.
# Satu integral yang memegang semuanya ¦ One integral that holds everything
{! Untuk lingkaran $|z-a|=r$ berlawanan jarum jam dan $n$ bulat: $\oint(z-a)^n\,dz=2\pi i$ kalau $n=-1$, dan $0$ kalau nggak. ¦ For the anticlockwise circle $|z-a|=r$ and whole $n$: $\oint(z-a)^n\,dz=2\pi i$ if $n=-1$, and $0$ otherwise.
. **Asumsi:** pusat lingkarannya $a$ dan $r>0$. Jari-jarinya nggak berpengaruh. ¦ **Assumption:** the circle is centred at $a$ and $r>0$. The radius does not matter.
. $z=a+re^{it}$, $dz=ire^{it}dt$: $\int_0^{2\pi}ir^{n+1}e^{i(n+1)t}dt$. Untuk $n\ne-1$ eksponensialnya berputar penuh $n+1$ kali, jadi nol. Untuk $n=-1$ integrannya $i$ ✓. $\blacksquare$ ¦ $z=a+re^{it}$, $dz=ire^{it}dt$: $\int_0^{2\pi}ir^{n+1}e^{i(n+1)t}dt$. For $n\ne-1$ the exponential makes $n+1$ full turns and gives zero. For $n=-1$ the integrand is $i$ ✓. $\blacksquare$
. Itu lompatan logaritma dari materi pertama: $\frac1z$ punya antiturunan $\log z$, dan sekali keliling nilainya naik $2\pi i$. ¦ It is the jump of the logarithm from the first lesson: $\frac1z$ has the antiderivative $\log z$, which rises by $2\pi i$ in one turn.
}
{= Hitung $\int\bar z\,dz$ dari $1$ ke $-1$ lewat setengah lingkaran atas, dan lewat garis lurus. ¦ Compute $\int\bar z\,dz$ from $1$ to $-1$ along the upper half circle, and along the straight line.
. Busur: $\bar z=e^{-it}$, $dz=ie^{it}dt$, jadi $\int_0^\pi i\,dt=i\pi$. Garis: $\int_1^{-1}x\,dx=0$. ¦ The arc: $\bar z=e^{-it}$, $dz=ie^{it}dt$, so $\int_0^\pi i\,dt=i\pi$. The line: $\int_1^{-1}x\,dx=0$.
. Hasilnya bergantung pada lintasan. $\bar z$ memang nggak analitik. ¦ The result depends on the path. And $\bar z$ is indeed not analytic.
}
# Teoremanya ¦ The theorem
{! (Cauchy) Kalau $f$ analitik di kurva tertutup sederhana $C$ dan di seluruh bagian dalamnya, maka $\oint_Cf\,dz=0$. ¦ (Cauchy) If $f$ is analytic on a simple closed curve $C$ and everywhere inside it, then $\oint_Cf\,dz=0$.
. **Asumsi:** di bukti ini $f'$ juga kontinu. (Goursat membuktikan bahwa asumsi itu bisa dibuang.) ¦ **Assumption:** in this proof $f'$ is also continuous. (Goursat proved that this assumption can be dropped.)
. $f\,dz=(u+iv)(dx+i\,dy)=(u\,dx-v\,dy)+i(v\,dx+u\,dy)$. Pakai [teorema Green](#/math/lessons/mv-green) dua kali: ¦ $f\,dz=(u+iv)(dx+i\,dy)=(u\,dx-v\,dy)+i(v\,dx+u\,dy)$. Use [Green's theorem](#/math/lessons/mv-green) twice:
= \oint_Cf\,dz=\iint(-v_x-u_y)\,dA+i\iint(u_x-v_y)\,dA
. Kedua integran nol karena Cauchy-Riemann ✓. $\blacksquare$ ¦ Both integrands are zero by Cauchy-Riemann ✓. $\blacksquare$
. **Batas berlakunya:** satu titik rusak di dalam sudah cukup untuk menggagalkannya: $\oint\frac{dz}z=2\pi i$. ¦ **Where it stops:** a single bad point inside is enough to break it: $\oint\frac{dz}z=2\pi i$.
}
{! (Deformasi) Kalau $f$ analitik di antara dua kurva tertutup $C_1$ dan $C_2$ yang searah, dengan $C_2$ di dalam $C_1$, maka $\oint_{C_1}f\,dz=\oint_{C_2}f\,dz$. ¦ (Deformation) If $f$ is analytic between two closed curves $C_1$ and $C_2$ of the same direction, with $C_2$ inside $C_1$, then $\oint_{C_1}f\,dz=\oint_{C_2}f\,dz$.
. **Asumsi:** $f$ analitik di kedua kurva dan di daerah di antaranya. Di dalam $C_2$ boleh rusak. ¦ **Assumption:** $f$ is analytic on both curves and in the region between them. Inside $C_2$ it may misbehave.
. Hubungkan keduanya dengan satu potongan $K$. Lintasan $C_1$, lalu $K$ masuk, $C_2$ dibalik, lalu $K$ keluar mengelilingi daerah yang bersih, jadi integralnya nol. $K$ dilewati dua kali dengan arah berlawanan dan saling hapus ✓. $\blacksquare$ ¦ Join them with a cut $K$. The path $C_1$, then $K$ inward, $C_2$ backwards, then $K$ outward surrounds a clean region, so its integral is zero. $K$ is walked twice in opposite directions and cancels ✓. $\blacksquare$
. Inilah alat utama seluruh mata kuliah: ganti kontur yang sulit dengan lingkaran kecil di sekitar titik-titik rusaknya. ¦ This is the main tool of the whole course: replace a difficult contour by small circles around its bad points.
}
{= Hitung $\oint\frac{dz}{z^2-1}$ di $|z-1|=1$ dan di $|z|=3$. ¦ Compute $\oint\frac{dz}{z^2-1}$ on $|z-1|=1$ and on $|z|=3$.
. $\frac1{z^2-1}=\frac12\left(\frac1{z-1}-\frac1{z+1}\right)$. Lingkaran pertama cuma memuat 1: $\frac12\cdot2\pi i=\pi i$. ¦ $\frac1{z^2-1}=\frac12\left(\frac1{z-1}-\frac1{z+1}\right)$. The first circle contains only 1: $\frac12\cdot2\pi i=\pi i$.
. Lingkaran kedua memuat dua-duanya: $\frac12(2\pi i-2\pi i)=0$. ¦ The second contains both: $\frac12(2\pi i-2\pi i)=0$.
}
. **Taksiran ML.** $\left|\int_Cf\,dz\right|\le ML$, dengan $M$ nilai $|f|$ terbesar di $C$ dan $L$ panjangnya. Ini segitiga yang dijumlahkan, dan dipakai terus untuk membuang busur besar. ¦ **The ML estimate.** $\left|\int_Cf\,dz\right|\le ML$, with $M$ the largest $|f|$ on $C$ and $L$ its length. It is the triangle inequality added up, and it is used all the time to throw away large arcs.
& vk-jumlah Jumlah langkah $\frac{dz}z$ mengelilingi lingkaran satuan yang pusatnya digeser. Begitu titik 0 keluar dari lingkaran, hasil akhirnya melompat dari $2\pi$ ke 0. ¦ The running sum of the steps $\frac{dz}z$ round a unit circle whose centre is moved. As soon as the point 0 leaves the circle, the final value jumps from $2\pi$ to 0.
# Tantangan ¦ Challenges
{ (Bilangan lilitan) $C$ kurva tertutup mulus yang nggak lewat $a$. Buktikan $\frac1{2\pi i}\oint_C\frac{dz}{z-a}$ selalu bilangan bulat. ¦ (Winding number) $C$ is a smooth closed curve that misses $a$. Prove that $\frac1{2\pi i}\oint_C\frac{dz}{z-a}$ is always a whole number.
. Misalkan $g(t)=\int_0^t\frac{z'(s)}{z(s)-a}ds$. Turunan $e^{-g(t)}(z(t)-a)$ adalah $e^{-g}\left(z'-\frac{z'}{z-a}(z-a)\right)=0$, jadi nilainya konstan ✓. ¦ Let $g(t)=\int_0^t\frac{z'(s)}{z(s)-a}ds$. The derivative of $e^{-g(t)}(z(t)-a)$ is $e^{-g}\left(z'-\frac{z'}{z-a}(z-a)\right)=0$, so it is constant ✓.
. Di awal dan akhir $z$ sama, jadi $e^{-g(1)}=1$, artinya $g(1)=2\pi ik$. $\blacksquare$ ¦ At the start and the end $z$ is the same, so $e^{-g(1)}=1$, which means $g(1)=2\pi ik$. $\blacksquare$
}
{ (Fresnel) Hitung $\int_0^\infty\cos x^2\,dx$ dengan membandingkan sinar real dan sinar bersudut $45°$. ¦ (Fresnel) Compute $\int_0^\infty\cos x^2\,dx$ by comparing the real ray with the ray at $45°$.
. $e^{iz^2}$ analitik di mana-mana. Ambil irisan $0\to R\to Re^{i\pi/4}\to0$. Di sinar miring $z=te^{i\pi/4}$, $e^{iz^2}=e^{-t^2}$ ✓. ¦ $e^{iz^2}$ is analytic everywhere. Take the wedge $0\to R\to Re^{i\pi/4}\to0$. On the slanted ray $z=te^{i\pi/4}$ and $e^{iz^2}=e^{-t^2}$ ✓.
. Di busur $|e^{iz^2}|=e^{-R^2\sin2\theta}\le e^{-4R^2\theta/\pi}$, jadi integralnya paling banyak $R\int_0^{\pi/4}e^{-4R^2\theta/\pi}d\theta<\frac\pi{4R}\to0$ ✓. ¦ On the arc $|e^{iz^2}|=e^{-R^2\sin2\theta}\le e^{-4R^2\theta/\pi}$, so its integral is at most $R\int_0^{\pi/4}e^{-4R^2\theta/\pi}d\theta<\frac\pi{4R}\to0$ ✓.
. $\int_0^\infty e^{ix^2}dx=e^{i\pi/4}\frac{\sqrt\pi}2$. Bagian realnya $\frac{\sqrt{2\pi}}4=0.6267$, dan $\int\sin x^2$ sama besar. Dipakai di difraksi cahaya. $\blacksquare$ ¦ $\int_0^\infty e^{ix^2}dx=e^{i\pi/4}\frac{\sqrt\pi}2$. Its real part is $\frac{\sqrt{2\pi}}4=0.6267$, and $\int\sin x^2$ is the same. It is used in the diffraction of light. $\blacksquare$
}
{ (Gauss yang digeser) Buktikan $\int_{-\infty}^\infty e^{-\pi(x+ib)^2}dx=1$ untuk semua $b$ real, dan simpulkan transformasi Fourier dari $e^{-\pi x^2}$. ¦ (A shifted Gaussian) Prove $\int_{-\infty}^\infty e^{-\pi(x+ib)^2}dx=1$ for all real $b$, and conclude the Fourier transform of $e^{-\pi x^2}$.
. Persegi panjang $-R,R,R+ib,-R+ib$: di sisi tegak $|e^{-\pi z^2}|\le e^{-\pi(R^2-b^2)}\to0$. Jadi integral di garis atas sama dengan yang di sumbu real, yaitu 1 ✓. ¦ The rectangle $-R,R,R+ib,-R+ib$: on the upright sides $|e^{-\pi z^2}|\le e^{-\pi(R^2-b^2)}\to0$. So the integral along the upper line equals the one on the real axis, which is 1 ✓.
. $\int e^{-\pi x^2-2\pi ixb}dx=e^{-\pi b^2}\int e^{-\pi(x+ib)^2}dx=e^{-\pi b^2}$. Gauss adalah transformasi Fouriernya sendiri. $\blacksquare$ ¦ $\int e^{-\pi x^2-2\pi ixb}dx=e^{-\pi b^2}\int e^{-\pi(x+ib)^2}dx=e^{-\pi b^2}$. The Gaussian is its own Fourier transform. $\blacksquare$
}
? $\oint_{|z|=2}\left(3z^2+\frac5z+\frac1{z^2}\right)dz$?
+ $10\pi i$
- $2\pi i$
- 0
- $18\pi i$
^ Cuma suku $\frac1z$. ¦ Only the $\frac1z$ term.
? $\oint_{|z|=1}\frac{e^z}{z-3}dz$?
+ 0
- $2\pi ie^3$
- $2\pi i$
- $-2\pi ie^3$
^ Titik rusaknya di luar. ¦ The bad point lies outside.
? $\int_0^{i\pi}e^zdz$?
+ $-2$
- 0
- 2
- $i\pi$
^ Antiturunannya $e^z$: $e^{i\pi}-1$. ¦ The antiderivative is $e^z$: $e^{i\pi}-1$.
? $\oint\bar z\,dz$ mengelilingi daerah seluas $A$? ¦ $\oint\bar z\,dz$ round a region of area $A$?
+ $2iA$
- 0
- $A$
- $2\pi i$
^ Green: $i\iint2\,dA$. ¦ Green: $i\iint2\,dA$.
? Batas ML untuk $\left|\int\frac{dz}{z^2+1}\right|$ di setengah lingkaran $|z|=R>1$? ¦ The ML bound for $\left|\int\frac{dz}{z^2+1}\right|$ on the half circle $|z|=R>1$?
+ $\frac{\pi R}{R^2-1}$
- $\frac{\pi R}{R^2+1}$
- $\frac{2\pi}R$
- $\pi R$
^ $|z^2+1|\ge R^2-1$.
? Kapan $\int_a^bf\,dz$ nggak bergantung pada lintasan? ¦ When does $\int_a^bf\,dz$ not depend on the path?
+ Kalau $f$ analitik di daerah tanpa lubang yang memuat semua lintasannya ¦ When $f$ is analytic on a region without holes that contains all the paths
- Kalau $f$ kontinu ¦ When $f$ is continuous
- Kalau $|f|$ kecil ¦ When $|f|$ is small
- Selalu ¦ Always
^ Dua lintasan membentuk kurva tertutup. ¦ Two paths form a closed curve.
`),
lesson('vk-rumus', 'vk-analitik', 'Rumus integral Cauchy ¦ Cauchy\'s integral formula', 'Nilai di dalam ditentukan nilai di pinggir. Akibatnya beruntun: turunan semua orde, Liouville, dan teorema dasar aljabar. ¦ The values inside are determined by the values on the rim. The consequences come one after another: derivatives of all orders, Liouville, and the fundamental theorem of algebra.', String.raw`
. Di kalkulus real, mengetahui $f$ di ujung-ujung interval nggak bilang apa-apa tentang bagian tengahnya. Untuk fungsi analitik, pinggirnya menentukan semuanya. ¦ In real calculus, knowing $f$ at the ends of an interval says nothing about the middle. For an analytic function the rim determines everything.
# Rumusnya ¦ The formula
{! $f$ analitik di $C$ dan di dalamnya, dan $a$ di dalam $C$. Maka $f(a)=\frac1{2\pi i}\oint_C\frac{f(z)}{z-a}dz$. ¦ $f$ is analytic on $C$ and inside it, and $a$ is inside $C$. Then $f(a)=\frac1{2\pi i}\oint_C\frac{f(z)}{z-a}dz$.
. **Asumsi:** $C$ sederhana dan berlawanan jarum jam. ¦ **Assumption:** $C$ is simple and anticlockwise.
. Geser $C$ ke lingkaran $|z-a|=r$ yang kecil, lalu pisahkan $f(z)=f(a)+[f(z)-f(a)]$. Bagian pertama memberi $f(a)$ ✓. ¦ Move $C$ to a small circle $|z-a|=r$ and split $f(z)=f(a)+[f(z)-f(a)]$. The first part gives $f(a)$ ✓.
. Bagian kedua menurut ML paling banyak $\frac1{2\pi}\cdot\frac{\max|f(z)-f(a)|}r\cdot2\pi r=\max|f(z)-f(a)|\to0$ saat $r\to0$. Padahal nilainya nggak bergantung pada $r$, jadi memang nol ✓. $\blacksquare$ ¦ By ML the second part is at most $\frac1{2\pi}\cdot\frac{\max|f(z)-f(a)|}r\cdot2\pi r=\max|f(z)-f(a)|\to0$ as $r\to0$. But its value does not depend on $r$, so it is zero ✓. $\blacksquare$
}
. Pilih $C$ lingkaran berpusat di $a$: $f(a)=\frac1{2\pi}\int_0^{2\pi}f(a+re^{i\theta})d\theta$. Nilai di pusat adalah **rata-rata** di lingkaran. ¦ Take $C$ a circle centred at $a$: $f(a)=\frac1{2\pi}\int_0^{2\pi}f(a+re^{i\theta})d\theta$. The value at the centre is the **average** over the circle.
{= Hitung $\oint_{|z|=2}\frac{\cos z}{z(z-3)}dz$ dan rata-rata $e^{\cos\theta}\cos(\sin\theta)$ untuk satu putaran. ¦ Compute $\oint_{|z|=2}\frac{\cos z}{z(z-3)}dz$ and the mean of $e^{\cos\theta}\cos(\sin\theta)$ over one turn.
. Cuma $z=0$ yang di dalam. Dengan $f=\frac{\cos z}{z-3}$: $2\pi if(0)=-\frac{2\pi i}3$. ¦ Only $z=0$ is inside. With $f=\frac{\cos z}{z-3}$: $2\pi if(0)=-\frac{2\pi i}3$.
. $e^{\cos\theta}\cos(\sin\theta)=\operatorname{Re}e^{e^{i\theta}}$, jadi rata-ratanya $\operatorname{Re}e^0=1$. ¦ $e^{\cos\theta}\cos(\sin\theta)=\operatorname{Re}e^{e^{i\theta}}$, so its mean is $\operatorname{Re}e^0=1$.
}
# Turunan semua orde ¦ Derivatives of all orders
{! Dengan syarat yang sama, $f$ punya turunan **semua** orde, dan $f^{(n)}(a)=\frac{n!}{2\pi i}\oint_C\frac{f(z)}{(z-a)^{n+1}}dz$. ¦ Under the same conditions $f$ has derivatives of **all** orders, and $f^{(n)}(a)=\frac{n!}{2\pi i}\oint_C\frac{f(z)}{(z-a)^{n+1}}dz$.
. **Asumsi:** cuma $f'$ yang diketahui ada. Turunan yang lebih tinggi adalah hasil, bukan syarat. ¦ **Assumption:** only $f'$ is known to exist. The higher derivatives are a result, not a condition.
. Untuk $n=1$: $\frac{f(a+h)-f(a)}h=\frac1{2\pi i}\oint\frac{f(z)}{(z-a-h)(z-a)}dz$. Selisihnya dari yang diklaim adalah $\frac h{2\pi i}\oint\frac{f(z)}{(z-a-h)(z-a)^2}dz$ ✓. ¦ For $n=1$: $\frac{f(a+h)-f(a)}h=\frac1{2\pi i}\oint\frac{f(z)}{(z-a-h)(z-a)}dz$. It differs from the claim by $\frac h{2\pi i}\oint\frac{f(z)}{(z-a-h)(z-a)^2}dz$ ✓.
. $a$ berjarak $d>0$ dari $C$. Untuk $|h|<\frac d2$ integral itu paling banyak $\frac{2ML}{d^3}$, jadi selisihnya menuju 0 ✓. Ulangi langkah yang sama untuk $n$ berikutnya. $\blacksquare$ ¦ $a$ is at a distance $d>0$ from $C$. For $|h|<\frac d2$ the integral is at most $\frac{2ML}{d^3}$, so the difference goes to 0 ✓. Repeat the same step for the next $n$. $\blacksquare$
. **Bandingkan:** di garis real, $x|x|$ punya turunan pertama tapi nggak punya turunan kedua di 0. ¦ **Compare:** on the real line $x|x|$ has a first derivative but no second derivative at 0.
}
{= Hitung $\oint_{|z|=1}\frac{e^{2z}}{z^4}dz$. ¦ Compute $\oint_{|z|=1}\frac{e^{2z}}{z^4}dz$.
. $n=3$, $f=e^{2z}$, $f'''(0)=8$: $\frac{2\pi i}{3!}\cdot8=\frac{8\pi i}3$. ¦ $n=3$, $f=e^{2z}$, $f'''(0)=8$: $\frac{2\pi i}{3!}\cdot8=\frac{8\pi i}3$.
}
. Taksir dengan ML di lingkaran $|z-a|=R$ dengan $|f|\le M$: $|f^{(n)}(a)|\le\frac{n!M}{R^n}$. Itu **ketaksamaan Cauchy**. ¦ Estimate with ML on the circle $|z-a|=R$ with $|f|\le M$: $|f^{(n)}(a)|\le\frac{n!M}{R^n}$. That is **Cauchy's inequality**.
# Liouville dan teorema dasar aljabar ¦ Liouville and the fundamental theorem of algebra
{! (Liouville) Fungsi yang analitik di seluruh bidang dan terbatas pasti konstan. Akibatnya, tiap polinom yang nggak konstan punya akar kompleks. ¦ (Liouville) A function that is analytic on the whole plane and bounded is constant. Consequently every polynomial that is not constant has a complex root.
. **Asumsi:** $|f|\le M$ di **seluruh** bidang, bukan cuma di sumbu real. $\sin x$ terbatas di sumbu real, tapi $\sin(iy)=i\sinh y$ nggak. ¦ **Assumption:** $|f|\le M$ on the **whole** plane, not just on the real axis. $\sin x$ is bounded on the real axis, but $\sin(iy)=i\sinh y$ is not.
. Ketaksamaan Cauchy: $|f'(a)|\le\frac MR$ untuk tiap $R$. Biarkan $R\to\infty$: $f'(a)=0$ di semua $a$ ✓. ¦ Cauchy's inequality: $|f'(a)|\le\frac MR$ for every $R$. Let $R\to\infty$: $f'(a)=0$ for all $a$ ✓.
. Andaikan polinom $p$ nggak punya akar. Maka $\frac1p$ analitik di seluruh bidang. Untuk $|z|$ besar $|p|\to\infty$, jadi $\frac1p$ terbatas, jadi konstan. Bertentangan ✓. $\blacksquare$ ¦ Suppose a polynomial $p$ has no root. Then $\frac1p$ is analytic on the whole plane. For large $|z|$, $|p|\to\infty$, so $\frac1p$ is bounded, hence constant. A contradiction ✓. $\blacksquare$
. Bagi akarnya keluar dan ulangi: polinom derajat $n$ punya tepat $n$ akar. Itu sebabnya sistem orde $n$ punya $n$ kutub. ¦ Divide out the root and repeat: a polynomial of degree $n$ has exactly $n$ roots. That is why a system of order $n$ has $n$ poles.
}
& vk-rata Galat rata-rata $N$ titik di lingkaran $|z|=r$ untuk $f=\frac1{1-z}$, terhadap nilai sebenarnya $f(0)=1$. Skala tegaknya logaritma, dan galatnya turun secepat $r^N$. ¦ The error of the mean of $N$ points on the circle $|z|=r$ for $f=\frac1{1-z}$, against the true value $f(0)=1$. The vertical scale is logarithmic, and the error falls as fast as $r^N$.
# Tantangan ¦ Challenges
{ (Rata-rata yang nyaris sempurna) $f=\sum a_kz^k$ analitik di $|z|\le1$. Buktikan rata-rata $f$ di $N$ akar kesatuan persis $a_0+a_N+a_{2N}+\dots$. Kenapa itu membuat aturan trapesium luar biasa untuk fungsi periodik? ¦ (A nearly perfect mean) $f=\sum a_kz^k$ is analytic for $|z|\le1$. Prove that the mean of $f$ over the $N$ roots of unity is exactly $a_0+a_N+a_{2N}+\dots$. Why does that make the trapezoid rule remarkable for periodic functions?
. $\frac1N\sum_ja_k\omega^{jk}$ adalah $a_k$ kalau $N$ membagi $k$, dan 0 kalau nggak (materi pertama) ✓. ¦ $\frac1N\sum_ja_k\omega^{jk}$ is $a_k$ if $N$ divides $k$, and 0 otherwise (first lesson) ✓.
. $f$ analitik sampai sedikit di luar lingkaran, jadi $|a_k|\le\frac M{R^k}$ dengan $R>1$. Galatnya $\approx|a_N|$, turun secara eksponensial, jauh lebih cepat dari $\frac1{N^2}$ yang biasa. Itu juga aliasing: koefisien ke-$N$ menyamar jadi yang ke-0. $\blacksquare$ ¦ $f$ is analytic a little beyond the circle, so $|a_k|\le\frac M{R^k}$ with $R>1$. The error is $\approx|a_N|$ and falls exponentially, far faster than the usual $\frac1{N^2}$. It is also aliasing: coefficient $N$ poses as coefficient 0. $\blacksquare$
}
{ (Liouville yang lebih kuat) $f$ analitik di seluruh bidang dan $|f(z)|\le A+B|z|^n$. Buktikan $f$ polinom berderajat paling banyak $n$. ¦ (A stronger Liouville) $f$ is analytic on the whole plane and $|f(z)|\le A+B|z|^n$. Prove that $f$ is a polynomial of degree at most $n$.
. Di lingkaran $|z-a|=R$: $|f^{(n+1)}(a)|\le\frac{(n+1)!\,(A+B(|a|+R)^n)}{R^{n+1}}\to0$. ¦ On the circle $|z-a|=R$: $|f^{(n+1)}(a)|\le\frac{(n+1)!\,(A+B(|a|+R)^n)}{R^{n+1}}\to0$.
. Turunan ke-$(n+1)$ nol di mana-mana, jadi integralkan balik $n+1$ kali. $\blacksquare$ ¦ The $(n+1)$-th derivative is zero everywhere, so integrate back $n+1$ times. $\blacksquare$
}
{ (Lemma Schwarz) $f$ analitik di $|z|<1$, $f(0)=0$, dan $|f|\le1$. Buktikan $|f(z)|\le|z|$. ¦ (Schwarz's lemma) $f$ is analytic for $|z|<1$, $f(0)=0$ and $|f|\le1$. Prove $|f(z)|\le|z|$.
. $g(z)=\frac{f(z)}z$ dengan $g(0)=f'(0)$ analitik (deretnya cuma bergeser satu suku). Di $|z|=r$: $|g|\le\frac1r$ ✓. ¦ $g(z)=\frac{f(z)}z$ with $g(0)=f'(0)$ is analytic (its series just shifts by one term). On $|z|=r$: $|g|\le\frac1r$ ✓.
. Prinsip maksimum (materi berikutnya): $|g(z)|\le\frac1r$ untuk semua $|z|\le r$. Biarkan $r\to1$. $\blacksquare$ ¦ By the maximum principle (next lesson) $|g(z)|\le\frac1r$ for all $|z|\le r$. Let $r\to1$. $\blacksquare$
}
? $\frac1{2\pi i}\oint_{|z|=3}\frac{z^2+1}{z-2}dz$?
+ 5
- $10\pi i$
- 3
- 0
^ $f(2)$.
? $\oint_{|z|=1}\frac{\sin z}{z^2}dz$?
+ $2\pi i$
- 0
- $\pi i$
- $4\pi i$
^ $f'(0)=\cos0$.
? Rata-rata $f(z)=z^3+4z-7$ di $|z|=10$? ¦ The mean of $f(z)=z^3+4z-7$ on $|z|=10$?
+ $-7$
- 993
- 0
- 1033
^ Nilainya di pusat. ¦ The value at the centre.
? $f$ analitik di $|z|\le2$ dengan $|f|\le12$. Batas terbaik ketaksamaan Cauchy untuk $|f''(0)|$? ¦ $f$ is analytic for $|z|\le2$ with $|f|\le12$. Cauchy's bound for $|f''(0)|$?
+ 6
- 12
- 3
- 24
^ $\frac{2!\cdot12}{2^2}$.
? $f$ analitik di seluruh bidang dan $\operatorname{Re}f\le5$. Maka $f$? ¦ $f$ is analytic on the whole plane and $\operatorname{Re}f\le5$. Then $f$?
+ Konstan ¦ Is constant
- Polinom ¦ Is a polynomial
- Terbatas tapi nggak harus konstan ¦ Is bounded but need not be constant
- Nggak bisa disimpulkan ¦ Cannot be determined
^ $|e^f|=e^{\operatorname{Re}f}\le e^5$, lalu Liouville. ¦ $|e^f|=e^{\operatorname{Re}f}\le e^5$, then Liouville.
? Kenapa fungsi real yang cuma bisa diturunkan sekali nggak membantah teorema ini? ¦ Why do real functions with only one derivative not contradict this theorem?
+ Turunan kompleks menuntut limit yang sama dari semua arah ¦ The complex derivative demands the same limit from every direction
- Karena fungsi real nggak kontinu ¦ Because real functions are not continuous
- Karena teoremanya cuma untuk polinom ¦ Because the theorem is only for polynomials
- Karena $n!$ terlalu besar ¦ Because $n!$ is too large
^ $x|x|$ nggak punya perluasan analitik di sekitar 0. ¦ $x|x|$ has no analytic extension around 0.
`),
lesson('vk-harmonik', 'vk-analitik', 'Fungsi harmonik ¦ Harmonic functions', 'Potensial listrik di ruang kosong, suhu yang sudah tunak, dan bagian real fungsi analitik adalah hal yang sama. ¦ The electric potential in empty space, a temperature that has settled, and the real part of an analytic function are the same thing.', String.raw`
. Fungsi real $u(x,y)$ disebut **harmonik** kalau $u_{xx}+u_{yy}=0$. Itu persamaan Laplace, hukum untuk potensial di daerah tanpa muatan. ¦ A real function $u(x,y)$ is called **harmonic** if $u_{xx}+u_{yy}=0$. That is Laplace's equation, the law for the potential in a region without charge.
# Bagian real dan pasangannya ¦ The real part and its partner
{! Bagian real dan imajiner fungsi analitik harmonik. Sebaliknya, tiap $u$ harmonik di sebuah cakram adalah bagian real suatu fungsi analitik. ¦ The real and imaginary parts of an analytic function are harmonic. Conversely, every harmonic $u$ on a disc is the real part of an analytic function.
. **Asumsi:** turunan kedua kontinu. Untuk fungsi analitik itu gratis, dari materi sebelumnya. ¦ **Assumption:** continuous second derivatives. For analytic functions they are free, by the previous lesson.
. $u_{xx}=(v_y)_x=(v_x)_y=-u_{yy}$ ✓, dan untuk $v$ sama. ¦ $u_{xx}=(v_y)_x=(v_x)_y=-u_{yy}$ ✓, and likewise for $v$.
. Sebaliknya, $g=u_x-iu_y$ memenuhi Cauchy-Riemann: $(u_x)_x=(-u_y)_y$ karena harmonik, dan $(u_x)_y=-(-u_y)_x$ karena urutan turunan boleh dibalik ✓. ¦ Conversely, $g=u_x-iu_y$ satisfies Cauchy-Riemann: $(u_x)_x=(-u_y)_y$ because $u$ is harmonic, and $(u_x)_y=-(-u_y)_x$ because the order of derivatives may be swapped ✓.
. Di cakram, $F(z)=u(a)+\int_a^zg\,dz$ nggak bergantung pada lintasan (Cauchy), dan $F'=g$. Jadi bagian real $F$ punya gradien yang sama dengan $u$ ✓. $\blacksquare$ ¦ On a disc, $F(z)=u(a)+\int_a^zg\,dz$ does not depend on the path (Cauchy), and $F'=g$. So the real part of $F$ has the same gradient as $u$ ✓. $\blacksquare$
. **Batas berlakunya:** di daerah berlubang gagal. $\ln|z|$ harmonik di sekitar 0, tapi pasangannya $\arg z$ melompat. Di listrik, lompatan itu adalah muatan di dalam lubangnya. ¦ **Where it stops:** it fails on a region with a hole. $\ln|z|$ is harmonic around 0, but its partner $\arg z$ jumps. In electricity that jump is the charge inside the hole.
}
. $F=\phi+i\psi$ disebut **potensial kompleks**. Garis $\phi$ konstan adalah ekuipotensial, garis $\psi$ konstan adalah garis medan. Keduanya tegak lurus karena $\nabla\phi\cdot\nabla\psi=\phi_x\psi_x+\phi_y\psi_y=0$ menurut Cauchy-Riemann. Besar medannya $|E|=|F'|$. ¦ $F=\phi+i\psi$ is called the **complex potential**. Lines of constant $\phi$ are equipotentials, lines of constant $\psi$ are field lines. They are perpendicular because $\nabla\phi\cdot\nabla\psi=\phi_x\psi_x+\phi_y\psi_y=0$ by Cauchy-Riemann. The field strength is $|E|=|F'|$.
{= Dua pelat setengah tak hingga membentuk sumbu $x$: yang kanan ($x>0$) 0 V, yang kiri 100 V, dengan celah tipis di 0. Potensial di atasnya, dan medan di $z=3+4i$ cm? ¦ Two half-infinite plates form the $x$ axis: the right one ($x>0$) at 0 V, the left one at 100 V, with a thin gap at 0. The potential above them, and the field at $z=3+4i$ cm?
. $\theta=\operatorname{Im}\operatorname{Log}z$ harmonik, 0 di kanan dan $\pi$ di kiri. Jadi $\phi=\frac{100}\pi\theta$. ¦ $\theta=\operatorname{Im}\operatorname{Log}z$ is harmonic, 0 on the right and $\pi$ on the left. So $\phi=\frac{100}\pi\theta$.
. Di $3+4i$: $\theta=0.927$, $\phi=29.5$ V. $|E|=\frac{100}\pi\left|\frac1z\right|=\frac{100}{5\pi}=6.37$ V/cm. ¦ At $3+4i$: $\theta=0.927$, $\phi=29.5$ V. $|E|=\frac{100}\pi\left|\frac1z\right|=\frac{100}{5\pi}=6.37$ V/cm.
}
# Prinsip maksimum ¦ The maximum principle
{! Fungsi harmonik di daerah terhubung yang mencapai maksimum di titik dalam pasti konstan. Begitu juga $|f|$ untuk $f$ analitik. ¦ A harmonic function on a connected region that reaches its maximum at an interior point is constant. The same holds for $|f|$ with $f$ analytic.
. **Asumsi:** daerahnya terhubung dan terbuka. ¦ **Assumption:** the region is open and connected.
. Di pusat lingkaran mana pun, $u(a)$ adalah rata-rata $u$ di lingkaran itu (ambil bagian real dari rumus Cauchy). Kalau $u(a)=M$ maksimum, rata-ratanya bisa $M$ hanya kalau $u=M$ di seluruh lingkaran, untuk semua jari-jari kecil ✓. ¦ At the centre of any circle, $u(a)$ is the mean of $u$ over that circle (take the real part of Cauchy's formula). If $u(a)=M$ is the maximum, the mean can be $M$ only if $u=M$ on the whole circle, for every small radius ✓.
. Jadi himpunan titik dengan $u=M$ terbuka. Himpunan itu juga tertutup karena $u$ kontinu. Di daerah terhubung, itu berarti seluruhnya ✓. Untuk $|f|$: $|f(a)|\le\text{rata-rata}\,|f|$, jadi langkah yang sama berlaku. $\blacksquare$ ¦ So the set of points with $u=M$ is open. It is also closed because $u$ is continuous. On a connected region that means all of it ✓. For $|f|$: $|f(a)|\le\text{mean of}\,|f|$, so the same step applies. $\blacksquare$
. **Akibatnya:** suhu dan potensial paling tinggi selalu di pinggir, muatan nggak bisa diam stabil di medan statis (Earnshaw), dan solusi Laplace dengan nilai pinggir tertentu cuma satu: selisih dua solusi nol di pinggir, jadi nol di dalam. ¦ **Consequences:** the highest temperature or potential is always at the edge, a charge cannot rest stably in a static field (Earnshaw), and Laplace's equation has only one solution for given edge values: the difference of two solutions is zero on the edge, so zero inside.
}
# Rumus Poisson ¦ Poisson's formula
{! $u$ harmonik di $|z|\le1$. Nilainya di dalam: $u(re^{i\theta})=\frac1{2\pi}\int_0^{2\pi}P_r(\theta-t)\,u(e^{it})\,dt$ dengan $P_r(\alpha)=\frac{1-r^2}{1-2r\cos\alpha+r^2}$. ¦ $u$ is harmonic for $|z|\le1$. Its values inside are $u(re^{i\theta})=\frac1{2\pi}\int_0^{2\pi}P_r(\theta-t)\,u(e^{it})\,dt$ with $P_r(\alpha)=\frac{1-r^2}{1-2r\cos\alpha+r^2}$.
. **Asumsi:** $u$ harmonik sampai sedikit di luar lingkaran, jadi deretnya boleh dijumlahkan suku demi suku. ¦ **Assumption:** $u$ is harmonic a little beyond the circle, so the series may be summed term by term.
. $u=\operatorname{Re}\sum a_nz^n$ berarti $u(re^{i\theta})=\sum_{n=-\infty}^\infty c_nr^{|n|}e^{in\theta}$, dengan $c_n$ koefisien Fourier nilai di pinggir, $c_n=\frac1{2\pi}\int u(e^{it})e^{-int}dt$ ✓. ¦ $u=\operatorname{Re}\sum a_nz^n$ means $u(re^{i\theta})=\sum_{n=-\infty}^\infty c_nr^{|n|}e^{in\theta}$, with $c_n$ the Fourier coefficients of the edge values, $c_n=\frac1{2\pi}\int u(e^{it})e^{-int}dt$ ✓.
. Masukkan dan tukar urutannya. Yang tersisa $\sum r^{|n|}e^{in\alpha}=1+2\operatorname{Re}\frac{re^{i\alpha}}{1-re^{i\alpha}}=\operatorname{Re}\frac{1+re^{i\alpha}}{1-re^{i\alpha}}=P_r(\alpha)$ ✓. $\blacksquare$ ¦ Substitute and swap the order. What remains is $\sum r^{|n|}e^{in\alpha}=1+2\operatorname{Re}\frac{re^{i\alpha}}{1-re^{i\alpha}}=\operatorname{Re}\frac{1+re^{i\alpha}}{1-re^{i\alpha}}=P_r(\alpha)$ ✓. $\blacksquare$
. Bacalah sebagai filter: masuk satu langkah ke dalam mengalikan harmonik ke-$n$ dengan $r^{|n|}$. Detail halus di pinggir cepat hilang. ¦ Read it as a filter: moving inward multiplies harmonic $n$ by $r^{|n|}$. Fine detail at the edge fades quickly.
}
& vk-poisson Setengah pinggir cakram 1 V, setengahnya 0 V. Potensial di lingkaran berjari-jari $r$ di dalamnya. ¦ Half of the edge of a disc is at 1 V, the other half at 0 V. The potential on a circle of radius $r$ inside.
{= Pinggir cakram: setengah atas 1 V, setengah bawah 0 V. Potensial di $\frac i2$? ¦ The edge of a disc: the upper half at 1 V, the lower half at 0 V. The potential at $\frac i2$?
. Di sumbu tegak $\phi=\frac12+\frac2\pi\arctan r=\frac12+\frac2\pi\arctan\frac12=0.795$. ¦ On the upright axis $\phi=\frac12+\frac2\pi\arctan r=\frac12+\frac2\pi\arctan\frac12=0.795$.
. Asalnya deret: gelombang kotak $\frac12+\frac2\pi\sum\frac{\sin n\theta}n$ ($n$ ganjil), tiap harmonik dikali $r^n$. Di $\theta=\frac\pi2$ jadi $r-\frac{r^3}3+\dots=\arctan r$ ✓. ¦ It comes from the series: a square wave $\frac12+\frac2\pi\sum\frac{\sin n\theta}n$ ($n$ odd), each harmonic times $r^n$. At $\theta=\frac\pi2$ it is $r-\frac{r^3}3+\dots=\arctan r$ ✓.
}
# Tantangan ¦ Challenges
{ (Kisi resistor) Di kisi persegi resistor yang sama, tegangan tiap simpul dalam adalah rata-rata empat tetangganya. Buktikan prinsip maksimum untuk kisi ini dan simpulkan bahwa solusinya tunggal. ¦ (A resistor grid) In a square grid of equal resistors, the voltage of each inner node is the mean of its four neighbours. Prove the maximum principle for this grid and conclude that the solution is unique.
. Ambil simpul dalam dengan tegangan maksimum $M$. Rata-rata empat bilangan $\le M$ sama dengan $M$ hanya kalau keempatnya $M$. Jalan terus ke tetangga sampai pinggir: ada simpul pinggir bernilai $M$ ✓. ¦ Take an inner node with the maximum voltage $M$. The mean of four numbers $\le M$ is $M$ only if all four are $M$. Walk on through neighbours to the edge: some edge node has the value $M$ ✓.
. Selisih dua solusi nol di pinggir dan memenuhi aturan yang sama, jadi maksimum dan minimumnya nol. $\blacksquare$ ¦ The difference of two solutions is zero on the edge and obeys the same rule, so its maximum and minimum are zero. $\blacksquare$
}
{ (Jalan acak) Seekor semut mulai di pusat cakram dan berjalan acak sampai pinggir. Kenapa peluang ia keluar lewat busur sepanjang sudut $\beta$ persis $\frac\beta{2\pi}$, dan berapa peluangnya kalau ia mulai di $r=\frac12$ menghadap tengah busur setengah lingkaran? ¦ (A random walk) An ant starts at the centre of a disc and walks at random until the edge. Why is the chance of leaving through an arc of angle $\beta$ exactly $\frac\beta{2\pi}$, and what is it when the ant starts at $r=\frac12$ facing the middle of a half-circle arc?
. Peluang keluar lewat busur itu, sebagai fungsi titik mulai, sama dengan rata-ratanya di lingkaran kecil mana pun, jadi harmonik. Di pinggir nilainya 1 di busur dan 0 di luarnya. Di pusat: rata-rata pinggir, $\frac\beta{2\pi}$ ✓. ¦ The chance of leaving through the arc, as a function of the starting point, equals its mean over any small circle, so it is harmonic. On the edge it is 1 on the arc and 0 off it. At the centre: the mean of the edge, $\frac\beta{2\pi}$ ✓.
. Yang kedua persis contoh di atas: 0.795. $\blacksquare$ ¦ The second is exactly the example above: 0.795. $\blacksquare$
}
{ (Harnack) $u>0$ harmonik di $|z|<1$. Buktikan $\frac{1-r}{1+r}u(0)\le u(re^{i\theta})\le\frac{1+r}{1-r}u(0)$. ¦ (Harnack) $u>0$ is harmonic for $|z|<1$. Prove $\frac{1-r}{1+r}u(0)\le u(re^{i\theta})\le\frac{1+r}{1-r}u(0)$.
. Penyebut $P_r$ ada di antara $(1-r)^2$ dan $(1+r)^2$, jadi $\frac{1-r}{1+r}\le P_r\le\frac{1+r}{1-r}$ ✓. ¦ The denominator of $P_r$ lies between $(1-r)^2$ and $(1+r)^2$, so $\frac{1-r}{1+r}\le P_r\le\frac{1+r}{1-r}$ ✓.
. Kalikan dengan $u>0$ di pinggir dan ambil rata-ratanya. Rata-rata $u$ di pinggir adalah $u(0)$. (Pakai lingkaran sedikit lebih kecil kalau $u$ nggak kontinu sampai pinggir.) $\blacksquare$ ¦ Multiply by $u>0$ on the edge and take the mean. The mean of $u$ on the edge is $u(0)$. (Use a slightly smaller circle if $u$ is not continuous up to the edge.) $\blacksquare$
}
? Yang mana harmonik? ¦ Which one is harmonic?
+ $x^2-y^2+3xy$
- $x^2+y^2$
- $x^2y$
- $e^{x}\cos2y$
^ $2-2+0=0$.
? $u$ harmonik di cakram, di pinggir $u=3+2\cos\theta$. $u$ di pusat? ¦ $u$ is harmonic on a disc and $u=3+2\cos\theta$ on the edge. $u$ at the centre?
+ 3
- 5
- 1
- 0
^ Rata-rata di pinggir. ¦ The mean over the edge.
? Untuk pinggir yang sama (jari-jari 1), $u$ di $z=\frac12$? ¦ For the same edge (radius 1), $u$ at $z=\frac12$?
+ 4
- 5
- 3.5
- 3
^ $3+2r\cos\theta$.
? $|f|$ terbesar untuk $f=z^2-1$ di $|z|\le2$? ¦ The largest $|f|$ for $f=z^2-1$ on $|z|\le2$?
+ 5
- 3
- 4
- 1
^ Di pinggir, $z=\pm2i$. ¦ On the edge, at $z=\pm2i$.
? Potensial kompleks $F=-2i\operatorname{Log}z$. Ekuipotensialnya? ¦ The complex potential is $F=-2i\operatorname{Log}z$. Its equipotentials?
+ Sinar dari titik asal ¦ Rays from the origin
- Lingkaran di sekitar titik asal ¦ Circles around the origin
- Garis mendatar ¦ Horizontal lines
- Parabola ¦ Parabolas
^ $\operatorname{Re}F=2\theta$.
? Harmonik ke-10 di pinggir cakram berjari-jari 1. Di $r=0.8$ tinggal? ¦ The 10th harmonic on the edge of a disc of radius 1. At $r=0.8$ what is left of it?
+ 11%
- 80%
- 8%
- 1%
^ $0.8^{10}$.
`),
];
