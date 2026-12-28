// Multivariable calculus 8–13: double and triple integrals, line integrals, Green, divergence, Stokes. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const MULTI_AREA = [
lesson('mv-lipat', 'mv-luas', 'Integral lipat dua dan ganti variabel ¦ Double integrals and change of variables', 'Bab ini menjelaskan cara menjumlahkan sebuah besaran di seluruh daerah pada bidang, cara menghitungnya sebagai dua integral berturut-turut, dan apa yang terjadi dengan luas kalau koordinatnya diganti. ¦ This chapter explains how to add up a quantity over a whole region of the plane, how to compute that as two integrals in turn, and what happens to area when the coordinates are changed.', String.raw`
. Sebuah pelat logam tidak sama tebal di mana-mana. Berapa massanya? Kalau kita tahu massa per satuan luas di setiap titik, kita bisa memotong pelat itu menjadi petak-petak kecil, menghitung massa setiap petak, dan menjumlahkannya. Semakin kecil petaknya, semakin tepat hasilnya. ¦ A metal plate is not equally thick everywhere. What is its mass? If we know the mass per unit area at every point, we can cut the plate into small patches, compute the mass of each patch, and add them up. The smaller the patches, the better the result.
: Integral lipat dua ¦ Double integral :: $\iint_Rf\,dA$ adalah limit dari jumlah $\sum f(x_i,y_i)\,\Delta A_i$ kalau daerah $R$ dibagi menjadi petak-petak yang semakin kecil. $\Delta A_i$ luas petak ke-$i$, dan $f(x_i,y_i)$ nilai $f$ di dalamnya. ¦ $\iint_Rf\,dA$ is the limit of the sum $\sum f(x_i,y_i)\,\Delta A_i$ when the region $R$ is divided into smaller and smaller patches. $\Delta A_i$ is the area of patch $i$, and $f(x_i,y_i)$ the value of $f$ inside it.
. Kalau $f$ massa per luas, hasilnya massa. Kalau $f$ muatan per luas, hasilnya muatan di sebuah keping kapasitor. Kalau $f$ tinggi sebuah permukaan, hasilnya volume di bawahnya. Kalau $f=1$, hasilnya luas daerah $R$. ¦ If $f$ is mass per area, the result is the mass. If $f$ is charge per area, it is the charge on a capacitor plate. If $f$ is the height of a surface, it is the volume below it. If $f=1$, it is the area of the region $R$.
# Dua integral berturut-turut ¦ Two integrals in turn
. Untuk menghitungnya kita jumlahkan petak-petaknya dengan teratur: dulu di sepanjang satu irisan tegak, lalu irisan demi irisan. Misalkan $R$ terdiri dari titik-titik dengan $a\le x\le b$ dan $g(x)\le y\le h(x)$, jadi $g$ adalah tepi bawahnya dan $h$ tepi atasnya. Maka ¦ To compute it we add the patches in an orderly way: first along one vertical slice, then slice by slice. Suppose $R$ consists of the points with $a\le x\le b$ and $g(x)\le y\le h(x)$, so $g$ is its lower edge and $h$ its upper edge. Then
= \iint_Rf\,dA=\int_a^b\left(\int_{g(x)}^{h(x)}f(x,y)\,dy\right)dx
. Ini **teorema Fubini**, yang berlaku untuk $f$ yang kontinu. Di integral yang di dalam, $x$ diperlakukan sebagai bilangan yang tetap. Urutannya boleh dibalik, dengan irisan mendatar lebih dulu, tetapi batas-batasnya harus dibaca lagi dari gambar daerahnya. ¦ This is **Fubini’s theorem**, valid for continuous $f$. In the inner integral $x$ is treated as a fixed number. The order may be reversed, taking horizontal slices first, but the limits must be read again from a drawing of the region.
{= Hitung $\int_0^1\int_x^1e^{y^2}\,dy\,dx$. ¦ Compute $\int_0^1\int_x^1e^{y^2}\,dy\,dx$.
. **Masalahnya.** $e^{y^2}$ tidak punya antiturunan yang bisa ditulis dengan fungsi biasa, jadi integral yang di dalam tidak bisa dihitung. ¦ **The problem.** $e^{y^2}$ has no antiderivative that can be written with ordinary functions, so the inner integral cannot be computed.
. **Gambar daerahnya.** $y$ berjalan dari $x$ sampai 1, dan $x$ dari 0 sampai 1. Itu segitiga $0\le x\le y\le1$. Dilihat dari samping, untuk setiap $y$ antara 0 dan 1, $x$ berjalan dari 0 sampai $y$. ¦ **Draw the region.** $y$ runs from $x$ to 1, and $x$ from 0 to 1. That is the triangle $0\le x\le y\le1$. Seen sideways, for each $y$ between 0 and 1, $x$ runs from 0 to $y$.
. **Balik urutannya.** Integral terhadap $x$ hanya memberi faktor $y$, dan faktor itulah yang kita butuhkan: ¦ **Reverse the order.** The integral over $x$ just gives a factor $y$, and that is the factor we need:
= \int_0^1\int_0^ye^{y^2}\,dx\,dy=\int_0^1y\,e^{y^2}\,dy=\frac{e-1}2=0.859
}
# Ganti variabel ¦ Changing variables
. Untuk sebuah cakram, koordinat $x$ dan $y$ tidak nyaman, karena batasnya berisi akar. Koordinat polar $r$ dan $\theta$ lebih cocok: batasnya hanya $0\le r\le a$ dan $0\le\theta\le2\pi$. Tetapi petak yang kecil di $r$ dan $\theta$ tidak punya luas $dr\,d\theta$. Petak yang jauh dari pusat lebih lebar. Kita membutuhkan faktor yang mengoreksi luasnya. ¦ For a disc the coordinates $x$ and $y$ are inconvenient, because the limits contain square roots. Polar coordinates $r$ and $\theta$ fit better: the limits are just $0\le r\le a$ and $0\le\theta\le2\pi$. But a small patch in $r$ and $\theta$ does not have the area $dr\,d\theta$. Patches far from the centre are wider. We need a factor that corrects the area.
: Jacobian ¦ Jacobian :: kalau $x$ dan $y$ ditulis sebagai fungsi dari koordinat baru $u$ dan $v$, Jacobian-nya $\frac{\partial(x,y)}{\partial(u,v)}=x_uy_v-x_vy_u$. Besarnya mengatakan berapa kali luas sebuah petak kecil diperbesar oleh pemetaan itu. ¦ if $x$ and $y$ are written as functions of new coordinates $u$ and $v$, the Jacobian is $\frac{\partial(x,y)}{\partial(u,v)}=x_uy_v-x_vy_u$. Its size says by what factor the map enlarges the area of a small patch.
{! Kalau $(x,y)=\Phi(u,v)$ memetakan daerah $S$ satu-satu dan mulus ke $R$, maka $\iint_Rf\,dx\,dy=\iint_Sf(\Phi(u,v))\left|\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv$. ¦ If $(x,y)=\Phi(u,v)$ maps the region $S$ smoothly and one-to-one onto $R$, then $\iint_Rf\,dx\,dy=\iint_Sf(\Phi(u,v))\left|\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv$.
. **Asumsi:** turunan parsial $\Phi$ kontinu, dan Jacobian-nya tidak nol, kecuali mungkin di himpunan yang luasnya nol. "Satu-satu" berarti dua titik yang berbeda tidak pernah dipetakan ke titik yang sama. ¦ **Assumption:** the partial derivatives of $\Phi$ are continuous, and the Jacobian is not zero, except perhaps on a set of zero area. "One-to-one" means that two different points are never mapped to the same point.
. **Langkah 1: satu petak.** Sebuah persegi panjang kecil $du\times dv$ dipetakan hampir linear. Kalau $u$ bertambah $du$, titiknya bergeser $(x_u,y_u)\,du$. Kalau $v$ bertambah $dv$, ia bergeser $(x_v,y_v)\,dv$. Jadi bayangannya sebuah jajar genjang dengan kedua sisi itu. ¦ **Step 1: one patch.** A small rectangle $du\times dv$ is mapped almost linearly. If $u$ grows by $du$, the point moves by $(x_u,y_u)\,du$. If $v$ grows by $dv$, it moves by $(x_v,y_v)\,dv$. So the image is a parallelogram with those two sides.
. **Langkah 2: luasnya.** Luas jajar genjang adalah panjang [hasil kali silang](#/math/lessons/mv-vektor) kedua sisinya: $|x_uy_v-x_vy_u|\,du\,dv$. ¦ **Step 2: its area.** The area of a parallelogram is the length of the [cross product](#/math/lessons/mv-vektor) of its sides: $|x_uy_v-x_vy_u|\,du\,dv$.
. **Langkah 3: jumlahkan.** Kesalahan karena "hampir linear" di setiap petak jauh lebih kecil dari luasnya. Banyaknya petak sebanding dengan $\frac1{du\,dv}$, jadi kesalahan totalnya hilang di limit. $\blacksquare$ ¦ **Step 3: add up.** The error of "almost linearly" in each patch is much smaller than its area. The number of patches is proportional to $\frac1{du\,dv}$, so the total error vanishes in the limit. $\blacksquare$
. **Batas berlakunya:** kalau pemetaannya tidak satu-satu, sebagian daerahnya terhitung lebih dari sekali. Koordinat polar dengan $0\le\theta\le4\pi$, misalnya, memberi dua kali luas cakramnya. ¦ **Where it stops:** if the map is not one-to-one, part of the region is counted more than once. Polar coordinates with $0\le\theta\le4\pi$, for example, give twice the area of the disc.
}
. **Koordinat polar.** Dari $x=r\cos\theta$ dan $y=r\sin\theta$ Jacobian-nya $\cos\theta\cdot r\cos\theta+r\sin\theta\cdot\sin\theta=r$. Jadi $dA=r\,dr\,d\theta$. ¦ **Polar coordinates.** From $x=r\cos\theta$ and $y=r\sin\theta$ the Jacobian is $\cos\theta\cdot r\cos\theta+r\sin\theta\cdot\sin\theta=r$. So $dA=r\,dr\,d\theta$.
. **Arah sebaliknya.** Kalau lebih mudah menulis $u$ dan $v$ sebagai fungsi dari $x$ dan $y$, hitung Jacobian yang itu dan ambil kebalikannya: ¦ **The other direction.** If it is easier to write $u$ and $v$ as functions of $x$ and $y$, compute that Jacobian and take its reciprocal:
= \frac{\partial(x,y)}{\partial(u,v)}=1\Big/\frac{\partial(u,v)}{\partial(x,y)}
. Contoh yang paling terkenal adalah integral lonceng Gauss. Fungsi $e^{-x^2}$ juga tidak punya antiturunan yang sederhana, tetapi integralnya di seluruh garis bisa dihitung tepat, dengan pergi ke dua dimensi. ¦ The most famous example is the integral of the Gaussian bell. The function $e^{-x^2}$ has no simple antiderivative either, but its integral over the whole line can be computed exactly, by going to two dimensions.
{! (Integral Gauss) $\int_{-\infty}^\infty e^{-x^2}\,dx=\sqrt\pi$. ¦ (The Gaussian integral) $\int_{-\infty}^\infty e^{-x^2}\,dx=\sqrt\pi$.
. **Asumsi:** integralnya konvergen. Itu benar, karena $e^{-x^2}\le e^{-|x|}$ untuk $|x|\ge1$. ¦ **Assumption:** the integral converges. That is true, because $e^{-x^2}\le e^{-|x|}$ for $|x|\ge1$.
. **Langkah 1: kuadratkan.** Sebut integralnya $I$. Hasil kali dari integral terhadap $x$ dan integral yang sama terhadap $y$ adalah integral lipat dua di seluruh bidang. Tulis itu dalam koordinat polar: ¦ **Step 1: square it.** Call the integral $I$. The product of the integral over $x$ and the same integral over $y$ is a double integral over the whole plane. Write it in polar coordinates:
= I^2=\iint e^{-(x^2+y^2)}\,dA=\int_0^{2\pi}\int_0^\infty e^{-r^2}\,r\,dr\,d\theta=2\pi\cdot\tfrac12=\pi
. Faktor $r$ dari Jacobian membuat integral terhadap $r$ mudah: $-\frac12e^{-r^2}$ adalah antiturunannya. ¦ The factor $r$ from the Jacobian makes the integral over $r$ easy: $-\frac12e^{-r^2}$ is its antiderivative.
. **Langkah 2: batas yang tak hingga.** Hasil kali tadi sebenarnya sebuah persegi dengan sisi $2a$, bukan sebuah cakram. Persegi itu terletak di antara cakram berjari-jari $a$ dan $a\sqrt2$, dan integral di kedua cakram menuju $\pi$. $\blacksquare$ ¦ **Step 2: the infinite limits.** That product is really a square with side $2a$, not a disc. The square lies between the discs of radius $a$ and $a\sqrt2$, and the integrals over both discs tend to $\pi$. $\blacksquare$
. **Batas berlakunya:** cara ini hanya bekerja untuk seluruh garis atau separuhnya. Untuk $\int_0^ae^{-x^2}\,dx$ sudut-sudut perseginya merusak simetrinya, dan hasilnya harus dihitung dengan bilangan. Ia diberi nama sendiri: fungsi galat, erf. ¦ **Where it stops:** this method works only for the whole line or half of it. For $\int_0^ae^{-x^2}\,dx$ the corners of the square spoil the symmetry, and the result must be computed numerically. It has its own name: the error function, erf.
}
{= Berapa luas daerah di kuadran pertama yang dibatasi kurva $xy=1$ dan $xy=4$ dan garis $y=x$ dan $y=3x$? ¦ What is the area of the region in the first quadrant bounded by the curves $xy=1$ and $xy=4$ and the lines $y=x$ and $y=3x$?
. **Pilih koordinat dari batasnya.** Ambil $u=xy$ dan $v=\frac yx$. Daerahnya menjadi persegi panjang $1\le u\le4$, $1\le v\le3$. ¦ **Choose coordinates from the boundary.** Take $u=xy$ and $v=\frac yx$. The region becomes the rectangle $1\le u\le4$, $1\le v\le3$.
. **Jacobian-nya.** $\frac{\partial(u,v)}{\partial(x,y)}=y\cdot\frac1x-x\cdot\left(-\frac y{x^2}\right)=\frac{2y}x=2v$, jadi $dA=\frac{du\,dv}{2v}$. ¦ **The Jacobian.** $\frac{\partial(u,v)}{\partial(x,y)}=y\cdot\frac1x-x\cdot\left(-\frac y{x^2}\right)=\frac{2y}x=2v$, so $dA=\frac{du\,dv}{2v}$.
. **Luasnya.** $\int_1^4du\int_1^3\frac{dv}{2v}=3\cdot\frac12\ln3=1.648$. ¦ **The area.** $\int_1^4du\int_1^3\frac{dv}{2v}=3\cdot\frac12\ln3=1.648$.
}
# Ringkasan ¦ Summary
| Hal ¦ Item | Rumus ¦ Formula |
| Dua integral berturut-turut ¦ Two integrals in turn | $\iint_Rf\,dA=\int_a^b\int_{g(x)}^{h(x)}f\,dy\,dx$ |
| Jacobian ¦ Jacobian factor | $\frac{\partial(x,y)}{\partial(u,v)}=x_uy_v-x_vy_u$ |
| Ganti variabel ¦ Changing variables | $dx\,dy=\left\lvert\frac{\partial(x,y)}{\partial(u,v)}\right\rvert du\,dv$ |
| Koordinat polar ¦ Polar coordinates | $dA=r\,dr\,d\theta$ |
| Integral Gauss ¦ Gaussian integral | $\int_{-\infty}^\infty e^{-x^2}dx=\sqrt\pi$ |
# Tantangan ¦ Challenges
{ **Jumlah kebalikan kuadrat.** Hitung $\int_0^1\int_0^1\frac{dx\,dy}{1-xy}$ dan hubungkan dengan $\sum_{n=1}^\infty\frac1{n^2}$. ¦ **The sum of reciprocal squares.** Compute $\int_0^1\int_0^1\frac{dx\,dy}{1-xy}$ and relate it to $\sum_{n=1}^\infty\frac1{n^2}$.
. **Cara pertama: deret.** $\frac1{1-xy}=\sum_{n\ge0}x^ny^n$, dan $\int_0^1\int_0^1x^ny^n\,dx\,dy=\frac1{(n+1)^2}$. Jadi integralnya sama dengan jumlah yang dicari. ¦ **First way: a series.** $\frac1{1-xy}=\sum_{n\ge0}x^ny^n$, and $\int_0^1\int_0^1x^ny^n\,dx\,dy=\frac1{(n+1)^2}$. So the integral equals the sum we want.
. **Cara kedua: putar $45°$.** Ambil $x=\frac{u-v}{\sqrt2}$ dan $y=\frac{u+v}{\sqrt2}$. Jacobian-nya 1, dan $1-xy=\frac{2-u^2+v^2}2$. Perseginya simetris terhadap sumbu $u$, dan dibagi di $u=\frac1{\sqrt2}$. Integral terhadap $v$ memberi arctan: ¦ **Second way: rotate by $45°$.** Take $x=\frac{u-v}{\sqrt2}$ and $y=\frac{u+v}{\sqrt2}$. The Jacobian is 1, and $1-xy=\frac{2-u^2+v^2}2$. The square is symmetric about the $u$ axis, and is split at $u=\frac1{\sqrt2}$. The integral over $v$ gives an arctan:
= 4\int_0^{1/\sqrt2}\frac{\arctan\frac u{\sqrt{2-u^2}}}{\sqrt{2-u^2}}\,du+4\int_{1/\sqrt2}^{\sqrt2}\frac{\arctan\frac{\sqrt2-u}{\sqrt{2-u^2}}}{\sqrt{2-u^2}}\,du
. **Selesaikan.** Di bagian pertama ambil $u=\sqrt2\sin\phi$: arctan-nya menjadi $\phi$, dan hasilnya $\frac{\pi^2}{18}$. Di bagian kedua ambil $u=\sqrt2\cos2\phi$: hasilnya $\frac{\pi^2}9$. Jumlahnya $\frac{\pi^2}6$. $\blacksquare$ ¦ **Finish.** In the first part take $u=\sqrt2\sin\phi$: the arctan becomes $\phi$, and the result is $\frac{\pi^2}{18}$. In the second take $u=\sqrt2\cos2\phi$: the result is $\frac{\pi^2}9$. The sum is $\frac{\pi^2}6$. $\blacksquare$
}
{ **Dua pipa yang bersilangan.** Berapa volume bagian bersama dari dua silinder $x^2+y^2\le R^2$ dan $x^2+z^2\le R^2$? ¦ **Two crossing pipes.** What is the volume common to the two cylinders $x^2+y^2\le R^2$ and $x^2+z^2\le R^2$?
. **Tinggi di atas setiap titik.** Di atas $(x,y)$ silinder kedua mengizinkan $z$ dari $-\sqrt{R^2-x^2}$ sampai $\sqrt{R^2-x^2}$, jadi tingginya $2\sqrt{R^2-x^2}$. Itu tidak bergantung pada $y$. ¦ **The height above each point.** Above $(x,y)$ the second cylinder allows $z$ from $-\sqrt{R^2-x^2}$ to $\sqrt{R^2-x^2}$, so the height is $2\sqrt{R^2-x^2}$. It does not depend on $y$.
. **Integralkan $y$ dulu.** $y$ juga berjalan sepanjang $2\sqrt{R^2-x^2}$, jadi volumenya $\int_{-R}^R4(R^2-x^2)\,dx=\frac{16}3R^3$. Di hasilnya tidak ada $\pi$, karena setiap penampang tegak lurus pada sumbu $x$ adalah sebuah persegi. ¦ **Integrate over $y$ first.** $y$ also runs over a length $2\sqrt{R^2-x^2}$, so the volume is $\int_{-R}^R4(R^2-x^2)\,dx=\frac{16}3R^3$. The result contains no $\pi$, because every cross-section perpendicular to the $x$ axis is a square.
}
{ **Teorema Pappus.** Sebuah daerah datar diputar mengelilingi sumbu di luarnya. Buktikan bahwa volume benda putarnya sama dengan luas daerah itu kali panjang jalan yang ditempuh pusat massanya. Cari volume sebuah torus (bentuk donat). ¦ **Pappus’ theorem.** A flat region is rotated about an axis outside it. Prove that the volume of the solid equals the area of the region times the length of the path of its centre of mass. Find the volume of a torus (a doughnut shape).
. **Buktinya.** Petak $dA$ di jarak $x$ dari sumbunya menyapu cincin dengan volume $2\pi x\,dA$. Jadi $V=2\pi\iint x\,dA$. Letak pusat massanya $\bar x=\frac1A\iint x\,dA$, jadi $V=2\pi\bar x\cdot A$. $\blacksquare$ ¦ **The proof.** A patch $dA$ at the distance $x$ from the axis sweeps a ring with the volume $2\pi x\,dA$. So $V=2\pi\iint x\,dA$. The position of the centre of mass is $\bar x=\frac1A\iint x\,dA$, so $V=2\pi\bar x\cdot A$. $\blacksquare$
. **Torusnya.** Lingkaran berjari-jari $r$ dengan pusat di jarak $R$ dari sumbu memberi $2\pi R\cdot\pi r^2=2\pi^2Rr^2$. ¦ **The torus.** A circle of radius $r$ with its centre at the distance $R$ from the axis gives $2\pi R\cdot\pi r^2=2\pi^2Rr^2$.
}
? Apa $\int_0^2\int_{x^2}^4f\,dy\,dx$ kalau urutannya dibalik? ¦ What is $\int_0^2\int_{x^2}^4f\,dy\,dx$ with the order reversed?
+ $\int_0^4\int_0^{\sqrt y}f\,dx\,dy$
- $\int_0^4\int_{\sqrt y}^2f\,dx\,dy$
- $\int_{x^2}^4\int_0^2f\,dx\,dy$
- $\int_0^2\int_0^{\sqrt y}f\,dx\,dy$
^ Daerahnya terletak di atas parabola $y=x^2$. Untuk $y$ yang tetap, $x$ berjalan dari 0 sampai $\sqrt y$. ¦ The region lies above the parabola $y=x^2$. For a fixed $y$, $x$ runs from 0 to $\sqrt y$.
? Berapa $\iint(x^2+y^2)\,dA$ di cakram $x^2+y^2\le4$? ¦ What is $\iint(x^2+y^2)\,dA$ over the disc $x^2+y^2\le4$?
+ $8\pi$
- $4\pi$
- $\frac{16\pi}3$
- $16\pi$
^ Dalam koordinat polar $2\pi\int_0^2r^2\cdot r\,dr=2\pi\cdot4$. Kalau faktor $r$ dilupakan, hasilnya $\frac{16\pi}3$. ¦ In polar coordinates $2\pi\int_0^2r^2\cdot r\,dr=2\pi\cdot4$. If the factor $r$ is forgotten, the result is $\frac{16\pi}3$.
? Berapa Jacobian dari $x=3u$, $y=2v$? ¦ What is the Jacobian of $x=3u$, $y=2v$?
+ 6
- 5
- $\frac16$
- 1
^ $x_uy_v-x_vy_u=3\cdot2-0$. Pemetaan ini mengubah lingkaran satuan menjadi elips, dan karena itu luas elips $\pi ab$. ¦ $x_uy_v-x_vy_u=3\cdot2-0$. This map turns the unit circle into an ellipse, which is why the area of an ellipse is $\pi ab$.
? Berapa $\iint(x^3+5)\,dA$ di cakram berjari-jari 1 dengan pusat di titik asal? ¦ What is $\iint(x^3+5)\,dA$ over the disc of radius 1 centred at the origin?
+ $5\pi$
- $5\pi+\frac14$
- 0
- $10\pi$
^ $x^3$ berganti tanda kalau $x$ diganti $-x$, dan cakramnya simetris, jadi bagian itu nol. Sisanya 5 kali luasnya. ¦ $x^3$ changes sign when $x$ is replaced by $-x$, and the disc is symmetric, so that part is zero. What remains is 5 times the area.
? Berapa $\int_{-\infty}^\infty e^{-x^2/2}\,dx$? ¦ What is $\int_{-\infty}^\infty e^{-x^2/2}\,dx$?
+ $\sqrt{2\pi}$
- $\sqrt\pi$
- $\frac{\sqrt\pi}2$
- $2\pi$
^ Dengan $x=\sqrt2\,u$ didapat $\sqrt2\int e^{-u^2}\,du$. Bilangan ini muncul di sebaran normal dalam teori peluang. ¦ With $x=\sqrt2\,u$ we get $\sqrt2\int e^{-u^2}\,du$. This number appears in the normal distribution of probability theory.
? Sebuah pelat persegi dengan sisi 1 dan massa 1 berputar pada sumbu yang tegak lurus padanya dan lewat pusatnya. Berapa momen inersianya, $\iint(x^2+y^2)\,dA$? ¦ A square plate with side 1 and mass 1 rotates about the axis perpendicular to it through its centre. What is its moment of inertia, $\iint(x^2+y^2)\,dA$?
+ $\frac16$
- $\frac1{12}$
- $\frac13$
- $\frac14$
^ $\int_{-1/2}^{1/2}x^2\,dx=\frac1{12}$, dan $y^2$ memberi jumlah yang sama. ¦ $\int_{-1/2}^{1/2}x^2\,dx=\frac1{12}$, and $y^2$ gives the same amount.
`),

lesson('mv-garis', 'mv-luas', 'Integral garis dan medan konservatif ¦ Line integrals and conservative fields', 'Bab ini menjelaskan apa itu medan vektor, cara menghitung kerja sebuah gaya di sepanjang kurva, dan kapan kerja itu hanya bergantung pada titik awal dan titik akhirnya. ¦ This chapter explains what a vector field is, how to compute the work of a force along a curve, and when that work depends only on the starting point and the end point.', String.raw`
. Mendorong lemari di lantai yang kasar lewat jalan memutar lebih melelahkan daripada lewat jalan lurus. Mengangkat lemari itu ke lantai dua tidak: kerja melawan gravitasi sama lewat tangga mana pun. Mengapa untuk gaya yang satu jalannya penting, dan untuk yang lain tidak? ¦ Pushing a cupboard over a rough floor by a detour is more tiring than by the straight way. Lifting it to the second floor is not: the work against gravity is the same by any staircase. Why does the path matter for one force and not for the other?
: Medan vektor ¦ Vector field :: fungsi yang memberi sebuah vektor di setiap titik, $\vec F(x,y)=(M(x,y),\ N(x,y))$. Contohnya kecepatan angin, arus air, gaya gravitasi, dan medan listrik. $M$ dan $N$ adalah komponen $x$ dan $y$-nya. ¦ a function that gives a vector at every point, $\vec F(x,y)=(M(x,y),\ N(x,y))$. Examples are the velocity of the wind, flowing water, the force of gravity, and the electric field. $M$ and $N$ are its $x$ and $y$ components.
. Di sepanjang langkah kecil $d\vec r$ sebuah gaya melakukan kerja $\vec F\cdot d\vec r$: hanya bagian gaya yang searah dengan langkahnya yang ikut dihitung. Kerja di sepanjang seluruh jalan adalah jumlahnya. ¦ Along a small step $d\vec r$ a force does the work $\vec F\cdot d\vec r$: only the part of the force along the step counts. The work along the whole path is the sum.
: Integral garis ¦ Line integral :: $\int_C\vec F\cdot d\vec r$, jumlah dari $\vec F\cdot d\vec r$ di sepanjang kurva $C$. Kalau kurvanya ditulis sebagai $\vec r(t)$ dengan $a\le t\le b$, maka $d\vec r=\vec r'(t)\,dt$. ¦ $\int_C\vec F\cdot d\vec r$, the sum of $\vec F\cdot d\vec r$ along the curve $C$. If the curve is written as $\vec r(t)$ with $a\le t\le b$, then $d\vec r=\vec r'(t)\,dt$.
= \int_C\vec F\cdot d\vec r=\int_CM\,dx+N\,dy=\int_a^b\vec F(\vec r(t))\cdot\vec r'(t)\,dt
. Ketiga tulisan itu berarti sama. Yang terakhir sebuah integral biasa, dan itulah yang dihitung. Untuk kurva yang tertutup, yang berakhir di titik awalnya, integralnya ditulis $\oint$. ¦ These three forms mean the same. The last is an ordinary integral, and that is the one we compute. For a closed curve, which ends where it began, the integral is written $\oint$.
{= Hitung kerja $\vec F=(-y,x)$ dari $(1,0)$ ke $(0,1)$, pertama lewat busur lingkaran satuan, lalu lewat garis lurus. ¦ Compute the work of $\vec F=(-y,x)$ from $(1,0)$ to $(0,1)$, first along the arc of the unit circle, then along the straight line.
. **Lewat busur.** $\vec r=(\cos t,\sin t)$ dengan $0\le t\le\frac\pi2$, jadi $\vec r'=(-\sin t,\cos t)$. Di kurva itu $\vec F=(-\sin t,\cos t)$. Kerjanya $\int_0^{\pi/2}(\sin^2t+\cos^2t)\,dt=\frac\pi2$. ¦ **Along the arc.** $\vec r=(\cos t,\sin t)$ with $0\le t\le\frac\pi2$, so $\vec r'=(-\sin t,\cos t)$. On that curve $\vec F=(-\sin t,\cos t)$. The work is $\int_0^{\pi/2}(\sin^2t+\cos^2t)\,dt=\frac\pi2$.
. **Lewat garis lurus.** $\vec r=(1-t,\ t)$ dengan $0\le t\le1$, jadi $\vec r'=(-1,1)$ dan $\vec F=(-t,\ 1-t)$. Kerjanya $\int_0^1[t+(1-t)]\,dt=1$. ¦ **Along the line.** $\vec r=(1-t,\ t)$ with $0\le t\le1$, so $\vec r'=(-1,1)$ and $\vec F=(-t,\ 1-t)$. The work is $\int_0^1[t+(1-t)]\,dt=1$.
. **Artinya.** Kedua hasilnya berbeda. Untuk medan ini jalannya penting. ¦ **What it means.** The two results differ. For this field the path matters.
}
# Bebas jalan ¦ Path independence
. Sekarang medan yang jalannya tidak penting. Gravitasi seperti itu karena punya energi potensial: setiap titik punya sebuah bilangan, dan kerjanya adalah selisih kedua bilangan itu. ¦ Now the fields for which the path does not matter. Gravity is like that because it has a potential energy: every point has a number, and the work is the difference of two such numbers.
: Medan konservatif dan potensial ¦ Conservative field and potential :: $\vec F$ disebut konservatif kalau $\vec F=\nabla f$ untuk suatu fungsi $f$, jadi $M=f_x$ dan $N=f_y$. $f$ disebut potensialnya. Di fisika energi potensial adalah $-f$. ($\nabla f$ adalah [gradien](#/math/lessons/mv-gradien).) ¦ $\vec F$ is called conservative if $\vec F=\nabla f$ for some function $f$, so $M=f_x$ and $N=f_y$. $f$ is called its potential. In physics the potential energy is $-f$. ($\nabla f$ is the [gradient](#/math/lessons/mv-gradien).)
{! (Teorema dasar) $\int_C\nabla f\cdot d\vec r=f(B)-f(A)$ untuk setiap kurva $C$ dari $A$ ke $B$. Sebaliknya, kalau $\int_C\vec F\cdot d\vec r$ hanya bergantung pada kedua ujungnya, maka $\vec F=\nabla f$ untuk suatu $f$. ¦ (The fundamental theorem) $\int_C\nabla f\cdot d\vec r=f(B)-f(A)$ for every curve $C$ from $A$ to $B$. Conversely, if $\int_C\vec F\cdot d\vec r$ depends only on the two endpoints, then $\vec F=\nabla f$ for some $f$.
. **Asumsi:** $\vec F$ kontinu, dan daerahnya terhubung, artinya dari setiap titik ada jalan ke setiap titik lain. ¦ **Assumption:** $\vec F$ is continuous, and the region is connected, meaning that there is a path from every point to every other point.
. **Langkah 1: dari potensial ke kerja.** Aturan rantai mengatakan $\nabla f\cdot\vec r'=\frac d{dt}f(\vec r(t))$. Integral dari sebuah turunan adalah selisih nilainya di kedua ujung. ¦ **Step 1: from potential to work.** The chain rule says $\nabla f\cdot\vec r'=\frac d{dt}f(\vec r(t))$. The integral of a derivative is the difference of the values at the two ends.
. **Langkah 2: dari kerja ke potensial.** Pilih sebuah titik $P_0$, dan sebut $f(P)$ kerja dari $P_0$ ke $P$. Ini boleh, karena kerjanya tidak bergantung pada jalannya. ¦ **Step 2: from work to potential.** Choose a point $P_0$, and call $f(P)$ the work from $P_0$ to $P$. This is allowed, because the work does not depend on the path.
. **Langkah 3: turunannya.** Untuk sampai ke $(x+h,y)$ lewatlah $(x,y)$, lalu jalan mendatar. Di ruas terakhir itu hanya $M$ yang bekerja: ¦ **Step 3: its derivative.** To reach $(x+h,y)$ go through $(x,y)$, then walk horizontally. On that last piece only $M$ does work:
= \frac{f(x+h,y)-f(x,y)}h=\frac1h\int_x^{x+h}M\,dx\to M(x,y)
. Dengan ruas tegak didapat $f_y=N$. $\blacksquare$ ¦ With a vertical piece we get $f_y=N$. $\blacksquare$
. **Artinya.** Untuk medan konservatif kerja mengelilingi kurva tertutup mana pun nol: kita tidak bisa mendapat energi dengan berputar-putar. ¦ **What it means.** For a conservative field the work round any closed curve is zero: we cannot gain energy by going in circles.
. **Batas berlakunya:** syarat "sama untuk semua jalan" tidak bisa diperiksa satu per satu, karena jalannya tak hingga banyaknya. Karena itu kita membutuhkan uji berikut. ¦ **Where it stops:** the condition "the same for all paths" cannot be checked one by one, because there are infinitely many paths. That is why we need the next test.
}
. Kalau $\vec F=\nabla f$, maka $M_y=f_{xy}$ dan $N_x=f_{yx}$, dan [kedua turunan campuran itu sama](#/math/lessons/mv-parsial). Jadi $M_y=N_x$ adalah syarat yang perlu. Apakah syarat itu juga cukup? ¦ If $\vec F=\nabla f$, then $M_y=f_{xy}$ and $N_x=f_{yx}$, and [those two mixed derivatives are equal](#/math/lessons/mv-parsial). So $M_y=N_x$ is a necessary condition. Is it also sufficient?
{! Kalau $M_y=N_x$ di seluruh sebuah daerah **tanpa lubang**, maka $\vec F$ konservatif di sana. ¦ If $M_y=N_x$ throughout a region **without holes**, then $\vec F$ is conservative there.
. **Asumsi:** turunan parsial $M$ dan $N$ kontinu. Kita membuktikannya untuk daerah tempat setiap titiknya bisa dihubungkan dengan titik asal oleh sebuah garis lurus di dalam daerah itu. ¦ **Assumption:** the partial derivatives of $M$ and $N$ are continuous. We prove it for a region in which every point can be joined to the origin by a straight line inside the region.
. **Langkah 1: calon potensialnya.** Ambil kerja di sepanjang garis lurus dari titik asal ke $(x,y)$: ¦ **Step 1: a candidate potential.** Take the work along the straight line from the origin to $(x,y)$:
= f(x,y)=\int_0^1[x\,M(tx,ty)+y\,N(tx,ty)]\,dt
. **Langkah 2: turunkan terhadap $x$.** Turunannya boleh diambil di dalam integral. Aturan hasil kali dan aturan rantai memberi, dengan semua fungsi dihitung di $(tx,ty)$, ¦ **Step 2: differentiate with respect to $x$.** The derivative may be taken inside the integral. The product rule and chain rule give, with all functions taken at $(tx,ty)$,
= f_x=\int_0^1\left[M+tx\,M_x+ty\,N_x\right]dt=\int_0^1\left[M+tx\,M_x+ty\,M_y\right]dt
. Di sini kita mengganti $N_x$ dengan $M_y$. ¦ Here we replaced $N_x$ by $M_y$.
. **Langkah 3: kenali sebuah turunan.** Isi integral terakhir adalah $\frac d{dt}[t\,M(tx,ty)]$, jadi integralnya $1\cdot M(x,y)-0=M(x,y)$. Dengan cara yang sama $f_y=N$. $\blacksquare$ ¦ **Step 3: recognise a derivative.** The last integrand is $\frac d{dt}[t\,M(tx,ty)]$, so the integral is $1\cdot M(x,y)-0=M(x,y)$. In the same way $f_y=N$. $\blacksquare$
. **Batas berlakunya:** $\vec F=\frac{(-y,x)}{x^2+y^2}$ memenuhi $M_y=N_x$ di mana-mana kecuali di titik asal, tempat ia tidak terdefinisi. Kerja mengelilingi titik asal $2\pi$, bukan nol. Lubang sebesar satu titik saja sudah cukup untuk merusak kesimpulannya. Medan magnet di sekitar sebuah [kawat berarus](#/physics/lessons/em-maxwell) punya bentuk ini. ¦ **Where it stops:** $\vec F=\frac{(-y,x)}{x^2+y^2}$ satisfies $M_y=N_x$ everywhere except at the origin, where it is undefined. The work round the origin is $2\pi$, not zero. A hole of a single point is enough to spoil the conclusion. The magnetic field around a [wire with a current](#/physics/lessons/em-maxwell) has this form.
}
{= Tunjukkan bahwa $\vec F=(2xy+3,\ x^2+4y)$ konservatif, cari potensialnya, dan hitung kerjanya dari $(0,0)$ ke $(1,2)$. ¦ Show that $\vec F=(2xy+3,\ x^2+4y)$ is conservative, find its potential, and compute its work from $(0,0)$ to $(1,2)$.
. **Ujinya.** $M_y=2x$ dan $N_x=2x$. Medannya terdefinisi di seluruh bidang, jadi tidak ada lubang. ¦ **The test.** $M_y=2x$ and $N_x=2x$. The field is defined on the whole plane, so there are no holes.
. **Potensialnya.** Integralkan $M$ terhadap $x$: $f=x^2y+3x+g(y)$. "Tetapan" integrasinya boleh bergantung pada $y$. Turunkan terhadap $y$: $f_y=x^2+g'(y)$, dan ini harus $x^2+4y$, jadi $g=2y^2$. ¦ **The potential.** Integrate $M$ over $x$: $f=x^2y+3x+g(y)$. The "constant" of integration may depend on $y$. Differentiate with respect to $y$: $f_y=x^2+g'(y)$, and this must be $x^2+4y$, so $g=2y^2$.
. **Kerjanya.** $f(1,2)-f(0,0)=2+3+8=13$, lewat jalan mana pun. ¦ **The work.** $f(1,2)-f(0,0)=2+3+8=13$, by any path.
}
# Ringkasan ¦ Summary
| Hal ¦ Item | Rumus ¦ Formula |
| Kerja di sepanjang $C$ ¦ Work along $C$ | $\int_C\vec F\cdot d\vec r=\int_a^b\vec F\cdot\vec r'\,dt$ |
| Konservatif ¦ Conservative | $\vec F=\nabla f$ |
| Kerja medan konservatif ¦ Work of a conservative field | $f(B)-f(A)$ |
| Uji di daerah tanpa lubang ¦ Test in a region without holes | $M_y=N_x$ |
# Tantangan ¦ Challenges
{ **Bilangan lilit.** Ambil pusaran $\vec F=\frac{(-y,x)}{x^2+y^2}$ dan kurva tertutup mana pun yang tidak melewati titik asal. Buktikan bahwa $\oint\vec F\cdot d\vec r=2\pi n$ dengan $n$ sebuah bilangan bulat. ¦ **The winding number.** Take the vortex $\vec F=\frac{(-y,x)}{x^2+y^2}$ and any closed curve that does not pass through the origin. Prove that $\oint\vec F\cdot d\vec r=2\pi n$ with $n$ an integer.
. **Koordinat polar.** Tulis kurvanya sebagai $(r\cos\theta,\ r\sin\theta)$, dengan $r(t)$ dan $\theta(t)$ yang berubah secara kontinu. Dengan menurunkan didapat $x\,dy-y\,dx=r^2\,d\theta$. ¦ **Polar coordinates.** Write the curve as $(r\cos\theta,\ r\sin\theta)$, with $r(t)$ and $\theta(t)$ changing continuously. Differentiating gives $x\,dy-y\,dx=r^2\,d\theta$.
. **Kesimpulannya.** Integralnya $\int d\theta$, jadi perubahan total sudutnya. Kurvanya berakhir di titik awalnya, jadi perubahan itu kelipatan dari $2\pi$. $\blacksquare$ ¦ **The conclusion.** The integral is $\int d\theta$, so the total change of the angle. The curve ends where it began, so that change is a multiple of $2\pi$. $\blacksquare$
. Bilangan $n$ mengatakan berapa kali kurvanya mengelilingi titik asal, dan disebut **bilangan lilit**. Ia muncul lagi di [kriteria Nyquist](#/signals/lessons/ko-nyquist). ¦ The number $n$ says how many times the curve goes round the origin, and is called the **winding number**. It returns in the [Nyquist criterion](#/signals/lessons/ko-nyquist).
}
{ **Gaya yang mengarah ke satu pusat.** Buktikan bahwa medan $\vec F=g(r)\,\hat r$ selalu konservatif, apa pun fungsi $g$. Di sini $r$ jarak ke titik asal, dan $\hat r$ vektor satuan yang menjauhinya. ¦ **Forces towards one centre.** Prove that a field $\vec F=g(r)\,\hat r$ is always conservative, whatever the function $g$. Here $r$ is the distance to the origin, and $\hat r$ the unit vector pointing away from it.
. **Buktinya.** Ambil $G$ dengan $G'=g$. Aturan rantai memberi $\nabla G(r)=G'(r)\nabla r=g(r)\,\hat r$, karena $\nabla r=\frac{\vec r}r=\hat r$. $\blacksquare$ ¦ **The proof.** Take $G$ with $G'=g$. The chain rule gives $\nabla G(r)=G'(r)\nabla r=g(r)\,\hat r$, because $\nabla r=\frac{\vec r}r=\hat r$. $\blacksquare$
. Gravitasi, gaya antara dua muatan, dan gaya pegas semuanya tercakup sekaligus. ¦ Gravity, the force between two charges, and the force of a spring are all covered at once.
}
{ **Faktor pengintegral.** Persamaan $M\,dx+N\,dy=0$ dengan $M=3xy+y^2$ dan $N=x^2+xy$ tidak memenuhi $M_y=N_x$. Cari fungsi $\mu(x)$ sehingga $\mu M\,dx+\mu N\,dy$ berasal dari sebuah potensial, lalu selesaikan persamaannya. ¦ **An integrating factor.** The equation $M\,dx+N\,dy=0$ with $M=3xy+y^2$ and $N=x^2+xy$ does not satisfy $M_y=N_x$. Find a function $\mu(x)$ such that $\mu M\,dx+\mu N\,dy$ comes from a potential, then solve the equation.
. **Syaratnya.** $(\mu M)_y=(\mu N)_x$ berarti $\mu M_y=\mu'N+\mu N_x$, jadi ¦ **The condition.** $(\mu M)_y=(\mu N)_x$ means $\mu M_y=\mu'N+\mu N_x$, so
= \frac{\mu'}\mu=\frac{M_y-N_x}N=\frac{(3x+2y)-(2x+y)}{x(x+y)}=\frac1x
. **Selesaikan.** $\mu=x$. Komponennya menjadi $3x^2y+xy^2$ dan $x^3+x^2y$, dengan potensial $x^3y+\frac12x^2y^2$. Penyelesaiannya kurva-kurva $x^3y+\frac12x^2y^2=c$. ¦ **Solve.** $\mu=x$. The components become $3x^2y+xy^2$ and $x^3+x^2y$, with the potential $x^3y+\frac12x^2y^2$. The solutions are the curves $x^3y+\frac12x^2y^2=c$.
}
? Berapa $\oint\nabla f\cdot d\vec r$ mengelilingi sebuah kurva tertutup? ¦ What is $\oint\nabla f\cdot d\vec r$ round a closed curve?
+ 0
- $2\pi f$
- Itu bergantung pada ukuran kurvanya ¦ That depends on the size of the curve
- Luas daerah di dalamnya ¦ The area of the region inside it
^ Titik awal sama dengan titik akhir, jadi $f(B)-f(A)=0$. ¦ The starting point equals the end point, so $f(B)-f(A)=0$.
? Medan mana yang konservatif? ¦ Which field is conservative?
+ $(y,x)$
- $(-y,x)$
- $(y,-x)$
- $(xy,xy)$
^ Untuk yang pertama $M_y=N_x=1$, dan potensialnya $f=xy$. Yang lain tidak memenuhi ujinya. ¦ For the first $M_y=N_x=1$, and its potential is $f=xy$. The others fail the test.
? Berapa kerja $\vec F=(x,y)$ dari $(1,0)$ ke $(3,4)$? ¦ What is the work of $\vec F=(x,y)$ from $(1,0)$ to $(3,4)$?
+ 12
- 25
- 6
- 24
^ Potensialnya $\frac12(x^2+y^2)$, jadi kerjanya $\frac12(25-1)$. ¦ Its potential is $\frac12(x^2+y^2)$, so the work is $\frac12(25-1)$.
? Kurva $C$ dilalui ke arah sebaliknya. Apa yang terjadi dengan $\int_C\vec F\cdot d\vec r$? ¦ The curve $C$ is walked in the opposite direction. What happens to $\int_C\vec F\cdot d\vec r$?
+ Ia berganti tanda ¦ It changes sign
- Ia tetap sama ¦ It stays the same
- Ia menjadi nol ¦ It becomes zero
- Itu bergantung pada $\vec F$ ¦ That depends on $\vec F$
^ Setiap langkah $d\vec r$ berubah menjadi $-d\vec r$. Panjang kurvanya tidak berubah, karena di sana yang dijumlahkan $|d\vec r|$. ¦ Every step $d\vec r$ becomes $-d\vec r$. The length of the curve does not change, because there we add up $|d\vec r|$.
? Di cincin $1<r<2$ berlaku $M_y=N_x$. Apakah $\vec F$ konservatif di sana? ¦ On the ring $1<r<2$ we have $M_y=N_x$. Is $\vec F$ conservative there?
+ Belum tentu ¦ Not necessarily
- Ya, pasti ¦ Yes, certainly
- Tidak, tidak pernah ¦ No, never
- Hanya kalau $\vec F$ konstan ¦ Only if $\vec F$ is constant
^ Daerah ini punya lubang di tengah. Pusaran $\frac{(-y,x)}{x^2+y^2}$ memenuhi ujinya, tetapi kerjanya mengelilingi lubang itu $2\pi$. ¦ This region has a hole in the middle. The vortex $\frac{(-y,x)}{x^2+y^2}$ passes the test, but its work round the hole is $2\pi$.
? Di sepanjang $C$ gaya $\vec F$ selalu tegak lurus pada $d\vec r$. Berapa kerjanya? ¦ Along $C$ the force $\vec F$ is always perpendicular to $d\vec r$. How much work does it do?
+ 0
- $|\vec F|$ kali panjang $C$ ¦ $|\vec F|$ times the length of $C$
- Bilangan negatif ¦ A negative number
- Tak hingga ¦ Infinite
^ Hasil kali titiknya nol di setiap langkah. Gaya magnet pada sebuah muatan yang bergerak seperti ini. ¦ The dot product is zero at every step. The magnetic force on a moving charge is like this.
`),

lesson('mv-green', 'mv-luas', 'Teorema Green ¦ Green\'s theorem', 'Bab ini menjelaskan teorema yang menghubungkan integral di sepanjang tepi sebuah daerah dengan integral di dalam daerah itu, beserta arti dari dua besaran penting: curl dan divergensi. ¦ This chapter explains the theorem that links an integral along the edge of a region with an integral over its inside, together with the meaning of two important quantities: curl and divergence.', String.raw`
. Di permukaan sebuah kolam airnya berpusar-pusar kecil di mana-mana. Kalau kita hanya mengukur arus di sepanjang tepinya, bisakah kita mengetahui sesuatu tentang pusaran di dalamnya? Teorema Green mengatakan: ya, jumlah totalnya. ¦ On the surface of a pond the water whirls in small eddies everywhere. If we only measure the flow along its edge, can we learn something about the eddies inside? Green’s theorem says: yes, their total.
. Idenya sederhana. Bagi daerahnya menjadi petak-petak kecil, dan kelilingi masing-masing berlawanan arah jarum jam. Sisi yang dimiliki dua petak bersama dilewati dua kali dengan arah yang berlawanan, jadi sumbangannya saling menghapus. Yang tersisa hanya tepi luar. ¦ The idea is simple. Divide the region into small patches, and go round each of them anticlockwise. A side shared by two patches is walked twice in opposite directions, so its contributions cancel. Only the outer edge remains.
# Bentuk sirkulasi ¦ The circulation form
: Sirkulasi ¦ Circulation :: [integral garis](#/math/lessons/mv-garis) $\oint_C\vec F\cdot d\vec r=\oint_CM\,dx+N\,dy$ mengelilingi sebuah kurva tertutup. Untuk aliran air ia mengukur seberapa kuat airnya berputar di sepanjang kurva itu. ¦ the [line integral](#/math/lessons/mv-garis) $\oint_C\vec F\cdot d\vec r=\oint_CM\,dx+N\,dy$ round a closed curve. For flowing water it measures how strongly the water goes round along that curve.
: Curl (dua dimensi) ¦ Curl (two-dimensional) :: $N_x-M_y$, sirkulasi per satuan luas di sekitar satu titik. Sebuah roda dayung kecil yang ditaruh di titik itu berputar dengan kecepatan sudut separuhnya. ¦ $N_x-M_y$, the circulation per unit area around one point. A tiny paddle wheel placed at that point turns with half that angular speed.
{! (Teorema Green) $\oint_CM\,dx+N\,dy=\iint_R(N_x-M_y)\,dA$, dengan $C$ tepi daerah $R$, dilalui berlawanan arah jarum jam. ¦ (Green’s theorem) $\oint_CM\,dx+N\,dy=\iint_R(N_x-M_y)\,dA$, with $C$ the edge of the region $R$, walked anticlockwise.
. **Asumsi:** $M$ dan $N$ punya turunan parsial kontinu di **seluruh** $R$. Kita membuktikannya untuk daerah yang dipotong setiap garis tegak dan mendatar paling banyak di satu ruas. Daerah lain dibagi menjadi potongan seperti itu. ¦ **Assumption:** $M$ and $N$ have continuous partial derivatives on **all** of $R$. We prove it for a region that every vertical and horizontal line meets in at most one segment. Other regions are cut into such pieces.
. **Langkah 1: suku $M$.** Tulis $R$ sebagai $a\le x\le b$, $g(x)\le y\le h(x)$. Integral terhadap $y$ bisa dihitung langsung: ¦ **Step 1: the $M$ term.** Write $R$ as $a\le x\le b$, $g(x)\le y\le h(x)$. The integral over $y$ can be done at once:
= -\iint_RM_y\,dA=\int_a^b\left[M(x,g(x))-M(x,h(x))\right]dx
. **Langkah 2: kenali tepinya.** Berlawanan arah jarum jam, tepi bawah dilalui ke kanan dan tepi atas ke kiri. Karena itu ruas kanannya tepat $\oint M\,dx$. Sisi yang tegak tidak menyumbang apa pun, karena di sana $dx=0$. ¦ **Step 2: recognise the edge.** Anticlockwise, the lower edge is walked to the right and the upper edge to the left. So the right side is exactly $\oint M\,dx$. Vertical sides contribute nothing, because there $dx=0$.
. **Langkah 3: suku $N$.** Dengan irisan mendatar didapat $\iint_RN_x\,dA=\oint N\,dy$. Jumlahkan keduanya. $\blacksquare$ ¦ **Step 3: the $N$ term.** With horizontal slices we get $\iint_RN_x\,dA=\oint N\,dy$. Add the two. $\blacksquare$
. **Artinya.** Ini teorema dasar kalkulus untuk dua dimensi: integral sebuah turunan di dalam sama dengan nilai fungsinya di tepi. Ia juga menjelaskan uji $M_y=N_x$ untuk medan konservatif: kalau curl-nya nol di daerah tanpa lubang, semua sirkulasinya nol. ¦ **What it means.** This is the fundamental theorem of calculus for two dimensions: the integral of a derivative inside equals the values of the function on the edge. It also explains the test $M_y=N_x$ for conservative fields: if the curl is zero in a region without holes, all circulations are zero.
. **Batas berlakunya:** untuk pusaran $\frac{(-y,x)}{x^2+y^2}$ curl-nya nol, tetapi sirkulasi mengelilingi titik asal $2\pi$. Medannya tidak terdefinisi di titik asal, jadi asumsinya tidak terpenuhi. Potong titik itu dengan lingkaran kecil, dan teoremanya benar lagi untuk cincin yang tersisa. ¦ **Where it stops:** for the vortex $\frac{(-y,x)}{x^2+y^2}$ the curl is zero, but the circulation round the origin is $2\pi$. The field is undefined at the origin, so the assumption fails. Cut that point out with a small circle, and the theorem holds again for the ring that remains.
}
& mv-pusaran Aliran melingkar berlaju $r^p$. Hanya di $p=-1$ roda dayungnya diam, padahal airnya tetap mengelilingi pusat. ¦ A circular flow with speed $r^p$. Only at $p=-1$ does the paddle wheel stay still, although the water still goes round.
{= Hitung $\oint(3y-e^{\sin x})\,dx+(7x+\sqrt{y^4+1})\,dy$ mengelilingi lingkaran $x^2+y^2=9$, berlawanan arah jarum jam. ¦ Compute $\oint(3y-e^{\sin x})\,dx+(7x+\sqrt{y^4+1})\,dy$ round the circle $x^2+y^2=9$, anticlockwise.
. **Secara langsung** integral ini tidak bisa dihitung: $e^{\sin x}$ tidak punya antiturunan yang sederhana. ¦ **Directly** this integral cannot be computed: $e^{\sin x}$ has no simple antiderivative.
. **Dengan Green.** $N_x=7$ dan $M_y=3$. Suku-suku yang sulit hanya bergantung pada satu variabel, dan hilang. Hasilnya $\iint(7-3)\,dA=4\cdot9\pi=36\pi$. ¦ **With Green.** $N_x=7$ and $M_y=3$. The difficult terms depend on only one variable, and disappear. The result is $\iint(7-3)\,dA=4\cdot9\pi=36\pi$.
}
# Luas dari tepinya ¦ Area from the edge
. Kalau curl-nya 1 di mana-mana, ruas kanan teorema Green adalah luas daerahnya. Kita boleh memilih medan mana pun dengan curl 1. Tiga pilihan yang biasa: ¦ If the curl is 1 everywhere, the right side of Green’s theorem is the area of the region. We may choose any field with curl 1. Three common choices are:
= A=\oint x\,dy=-\oint y\,dx=\frac12\oint x\,dy-y\,dx
{= Berapa luas di dalam kurva astroida $x=\cos^3t$, $y=\sin^3t$, dengan $0\le t\le2\pi$? ¦ What is the area inside the astroid curve $x=\cos^3t$, $y=\sin^3t$, with $0\le t\le2\pi$?
. **Turunkan.** $\dot x=-3\cos^2t\sin t$ dan $\dot y=3\sin^2t\cos t$. Maka $x\dot y-y\dot x=3\sin^2t\cos^2t\,(\cos^2t+\sin^2t)$. ¦ **Differentiate.** $\dot x=-3\cos^2t\sin t$ and $\dot y=3\sin^2t\cos t$. So $x\dot y-y\dot x=3\sin^2t\cos^2t\,(\cos^2t+\sin^2t)$.
. **Integralkan.** Rata-rata $\sin^2t\cos^2t=\frac14\sin^22t$ adalah $\frac18$, jadi ¦ **Integrate.** The mean of $\sin^2t\cos^2t=\frac14\sin^22t$ is $\frac18$, so
= A=\frac32\int_0^{2\pi}\sin^2t\cos^2t\,dt=\frac32\cdot2\pi\cdot\frac18=\frac{3\pi}8
}
. Planimeter, alat yang mengukur luas di peta dengan mengikuti tepinya, bekerja dengan prinsip ini. Begitu juga lup histeresis di besi: luas $\oint H\,dB$ adalah energi yang hilang sebagai panas setiap putaran, per satuan volume. ¦ A planimeter, a tool that measures areas on a map by following their edge, works on this principle. So does the hysteresis loop of iron: the area $\oint H\,dB$ is the energy lost as heat in each cycle, per unit of volume.
# Bentuk fluks ¦ The flux form
. Sirkulasi mengukur aliran di **sepanjang** tepinya. Kita juga bisa bertanya berapa banyak yang **menembus** tepinya ke luar. ¦ Circulation measures the flow **along** the edge. We can also ask how much passes **through** the edge to the outside.
: Fluks dan divergensi ¦ Flux and divergence :: fluks ke luar adalah $\oint_C\vec F\cdot\hat n\,ds$, dengan $\hat n$ vektor satuan yang tegak lurus pada tepi dan mengarah ke luar, dan $ds$ panjang sepotong kecil tepinya. Divergensi $M_x+N_y$ adalah fluks ke luar per satuan luas di sekitar satu titik: seberapa kuat titik itu menjadi sumber. ¦ the outward flux is $\oint_C\vec F\cdot\hat n\,ds$, with $\hat n$ the unit vector perpendicular to the edge and pointing outwards, and $ds$ the length of a small piece of the edge. The divergence $M_x+N_y$ is the outward flux per unit area around one point: how strongly that point acts as a source.
{! $\oint_C\vec F\cdot\hat n\,ds=\iint_R(M_x+N_y)\,dA$, dengan $\hat n$ mengarah ke luar. ¦ $\oint_C\vec F\cdot\hat n\,ds=\iint_R(M_x+N_y)\,dA$, with $\hat n$ pointing outwards.
. **Asumsi:** sama seperti di teorema Green. ¦ **Assumption:** the same as in Green’s theorem.
. **Langkah 1: normal dari langkahnya.** Langkah di sepanjang tepi adalah $(dx,dy)$. Diputar $90°$ searah jarum jam ia menunjuk ke luar, jadi $\hat n\,ds=(dy,\ -dx)$. ¦ **Step 1: the normal from the step.** A step along the edge is $(dx,dy)$. Turned by $90°$ clockwise it points outwards, so $\hat n\,ds=(dy,\ -dx)$.
. **Langkah 2: pakai Green.** $\oint\vec F\cdot\hat n\,ds=\oint-N\,dx+M\,dy$. Terapkan teorema Green pada medan $(-N,M)$, dengan curl $M_x+N_y$. $\blacksquare$ ¦ **Step 2: use Green.** $\oint\vec F\cdot\hat n\,ds=\oint-N\,dx+M\,dy$. Apply Green’s theorem to the field $(-N,M)$, whose curl is $M_x+N_y$. $\blacksquare$
. **Batas berlakunya:** divergensi nol tidak berarti bahwa tidak ada aliran. Artinya, yang masuk sama banyak dengan yang keluar. ¦ **Where it stops:** zero divergence does not mean that nothing flows. It means that as much comes in as goes out.
}
# Ringkasan ¦ Summary
| Di tepi ¦ On the edge | Di dalam ¦ Inside | Arti integrannya ¦ Meaning of the integrand |
| $\oint M\,dx+N\,dy$ | $\iint(N_x-M_y)\,dA$ | Curl: putaran per luas ¦ Curl: rotation per area |
| $\oint\vec F\cdot\hat n\,ds$ | $\iint(M_x+N_y)\,dA$ | Divergensi: sumber per luas ¦ Divergence: source per area |
| $\frac12\oint x\,dy-y\,dx$ | $\iint1\,dA$ | Luas daerahnya ¦ The area of the region |
# Tantangan ¦ Challenges
{ **Rumus tali sepatu.** Sebuah poligon punya titik sudut $(x_i,y_i)$, dalam urutan mengelilinginya. Buktikan bahwa luasnya $\frac12\left|\sum(x_iy_{i+1}-x_{i+1}y_i)\right|$. ¦ **The shoelace formula.** A polygon has the vertices $(x_i,y_i)$, in order around it. Prove that its area is $\frac12\left|\sum(x_iy_{i+1}-x_{i+1}y_i)\right|$.
. **Satu sisi.** Dari $P_i$ ke $P_{i+1}$ ambil $x=x_i+t\,\Delta x$ dan $y=y_i+t\,\Delta y$ dengan $0\le t\le1$. Suku dengan $t$ saling menghapus, jadi $\int x\,dy-y\,dx=x_i\Delta y-y_i\Delta x=x_iy_{i+1}-x_{i+1}y_i$. ¦ **One side.** From $P_i$ to $P_{i+1}$ take $x=x_i+t\,\Delta x$ and $y=y_i+t\,\Delta y$ with $0\le t\le1$. The terms with $t$ cancel, so $\int x\,dy-y\,dx=x_i\Delta y-y_i\Delta x=x_iy_{i+1}-x_{i+1}y_i$.
. **Semua sisi.** Jumlahkan dan kalikan $\frac12$. Nilai mutlaknya diperlukan kalau urutannya searah jarum jam. $\blacksquare$ ¦ **All sides.** Add them and multiply by $\frac12$. The absolute value is needed if the order is clockwise. $\blacksquare$
}
{ **Kurva yang terbaik.** Kurva tertutup mana yang membuat $\oint(y^3-y)\,dx-2x^3\,dy$ sebesar mungkin, dan berapa nilainya? ¦ **The best curve.** Which closed curve makes $\oint(y^3-y)\,dx-2x^3\,dy$ as large as possible, and what is its value?
. **Dengan Green.** Curl-nya $-6x^2-(3y^2-1)=1-6x^2-3y^2$. Integral di dalam terbesar kalau kita mengambil semua titik dengan integran positif, dan tidak ada yang lain. Kurvanya elips $6x^2+3y^2=1$. ¦ **With Green.** The curl is $-6x^2-(3y^2-1)=1-6x^2-3y^2$. The integral over the inside is largest if we take all points with a positive integrand, and no others. The curve is the ellipse $6x^2+3y^2=1$.
. **Nilainya.** Luas elips ini $\pi\cdot\frac1{\sqrt6}\cdot\frac1{\sqrt3}=\frac\pi{\sqrt{18}}$. Integrannya turun dari 1 di pusat ke 0 di tepi seperti $1-s^2$, dengan rata-rata $\frac12$. Hasilnya $\frac{\pi}{6\sqrt2}=0.370$. ¦ **The value.** The area of this ellipse is $\pi\cdot\frac1{\sqrt6}\cdot\frac1{\sqrt3}=\frac\pi{\sqrt{18}}$. The integrand falls from 1 at the centre to 0 at the edge like $1-s^2$, with mean $\frac12$. The result is $\frac{\pi}{6\sqrt2}=0.370$.
}
{ **Nilai di tengah adalah rata-ratanya.** Sebuah fungsi disebut harmonik kalau $u_{xx}+u_{yy}=0$. Buktikan bahwa nilainya di titik mana pun sama dengan rata-ratanya di setiap lingkaran di sekitar titik itu. ¦ **The value in the middle is the average.** A function is called harmonic if $u_{xx}+u_{yy}=0$. Prove that its value at any point equals its average over every circle around that point.
. **Turunan dari rata-ratanya.** Ambil koordinat polar dengan titik itu sebagai pusat. Turunan terhadap $r$ adalah turunan ke arah luar, jadi sebuah fluks: ¦ **The derivative of the average.** Take polar coordinates with that point as the centre. The derivative with respect to $r$ is the outward derivative, so a flux:
= \frac d{dr}\,\frac1{2\pi}\int_0^{2\pi}u(r,\theta)\,d\theta=\frac1{2\pi r}\oint\nabla u\cdot\hat n\,ds=\frac1{2\pi r}\iint(u_{xx}+u_{yy})\,dA=0
. **Kesimpulannya.** Rata-ratanya tidak bergantung pada $r$, dan kalau $r\to0$ ia menjadi nilai di pusat. $\blacksquare$ ¦ **The conclusion.** The average does not depend on $r$, and as $r\to0$ it becomes the value at the centre. $\blacksquare$
. **Artinya.** Potensial listrik di ruang kosong harmonik, jadi ia tidak pernah punya maksimum atau minimum di sana. Sebuah muatan tidak bisa ditahan di satu tempat dengan medan listrik yang diam saja. Ini teorema Earnshaw. ¦ **What it means.** The electric potential in empty space is harmonic, so it never has a maximum or minimum there. A charge cannot be held in place by a static electric field alone. This is Earnshaw’s theorem.
}
? Berapa $\oint-y\,dx+x\,dy$ mengelilingi daerah dengan luas 5, berlawanan arah jarum jam? ¦ What is $\oint-y\,dx+x\,dy$ round a region of area 5, anticlockwise?
+ 10
- 5
- 0
- $5\pi$
^ Curl-nya $1-(-1)=2$, jadi hasilnya dua kali luasnya. ¦ The curl is $1-(-1)=2$, so the result is twice the area.
? Diketahui $\vec F=(x,y)$. Berapa fluks ke luar melalui tepi sebuah daerah dengan luas 5? ¦ Given is $\vec F=(x,y)$. What is the outward flux through the edge of a region of area 5?
+ 10
- 5
- 0
- 25
^ Divergensinya $1+1=2$, jadi hasilnya dua kali luasnya. ¦ The divergence is $1+1=2$, so the result is twice the area.
? Berapa curl dari $\nabla f$? ¦ What is the curl of $\nabla f$?
+ 0
- $f_{xx}+f_{yy}$
- $2f_{xy}$
- $\nabla f$
^ $N_x-M_y=f_{yx}-f_{xy}=0$. Medan konservatif tidak punya pusaran. ¦ $N_x-M_y=f_{yx}-f_{xy}=0$. A conservative field has no whirls.
? Sebuah kurva dilalui searah jarum jam. Apa yang diberikan teorema Green untuk $\oint M\,dx+N\,dy$? ¦ A curve is walked clockwise. What does Green’s theorem give for $\oint M\,dx+N\,dy$?
+ $-\iint(N_x-M_y)\,dA$
- $\iint(N_x-M_y)\,dA$
- 0
- $\iint(M_x+N_y)\,dA$
^ Teoremanya ditulis untuk arah yang berlawanan dengan jarum jam. Membalik arahnya membalik tandanya. ¦ The theorem is written for the anticlockwise direction. Reversing the direction reverses the sign.
? Berapa $\oint x^2\,dx+y^2\,dy$ mengelilingi sebuah kurva tertutup? ¦ What is $\oint x^2\,dx+y^2\,dy$ round a closed curve?
+ 0
- Luas di dalamnya ¦ The area inside it
- $2\pi$
- Itu bergantung pada bentuk kurvanya ¦ That depends on the shape of the curve
^ $M$ hanya bergantung pada $x$ dan $N$ hanya pada $y$, jadi curl-nya nol. Potensialnya $\frac13(x^3+y^3)$. ¦ $M$ depends only on $x$ and $N$ only on $y$, so the curl is zero. The potential is $\frac13(x^3+y^3)$.
? Air mengalir dengan kecepatan $(0,x)$: lurus ke atas, dan makin cepat ke kanan. Apa yang dilakukan sebuah roda dayung kecil di dalamnya? ¦ Water flows with the velocity $(0,x)$: straight up, and faster to the right. What does a tiny paddle wheel do in it?
+ Ia berputar, walaupun alirannya lurus ¦ It turns, although the flow is straight
- Ia tidak berputar ¦ It does not turn
- Ia berputar searah jarum jam ¦ It turns clockwise
- Ia terlempar ke tepi ¦ It is thrown to the edge
^ Curl-nya $+1$. Sisi kanan roda didorong lebih cepat daripada sisi kirinya, jadi ia berputar berlawanan arah jarum jam. ¦ The curl is $+1$. The right side of the wheel is pushed faster than the left side, so it turns anticlockwise.
`),
];


export const MULTI_FIELDS = [
lesson('mv-lipat-tiga', 'mv-medan', 'Integral lipat tiga ¦ Triple integrals', 'Bab ini menjelaskan cara menjumlahkan sebuah besaran di seluruh sebuah benda, dengan koordinat silinder untuk kawat dan kabel dan koordinat bola untuk atom dan planet. ¦ This chapter explains how to add up a quantity over a whole body, with cylindrical coordinates for wires and cables and spherical coordinates for atoms and planets.', String.raw`
. Udara lebih rapat di dekat tanah daripada di atas. Untuk mencari massa udara di sebuah kolom kita tidak bisa mengalikan satu massa jenis dengan volumenya. Kita harus membagi kolom itu menjadi kotak-kotak kecil, mengalikan massa jenis di setiap kotak dengan volumenya, dan menjumlahkan semuanya. ¦ Air is denser near the ground than higher up. To find the mass of the air in a column we cannot multiply one density by its volume. We must divide the column into small boxes, multiply the density in each box by its volume, and add everything up.
: Integral lipat tiga ¦ Triple integral :: $\iiint_Df\,dV$ adalah limit dari jumlah $\sum f(x_i,y_i,z_i)\,\Delta V_i$ kalau benda $D$ dibagi menjadi kotak-kotak yang semakin kecil. Untuk $f=1$ hasilnya volume benda itu. ¦ $\iiint_Df\,dV$ is the limit of the sum $\sum f(x_i,y_i,z_i)\,\Delta V_i$ when the body $D$ is divided into smaller and smaller boxes. For $f=1$ the result is the volume of the body.
. Cara menghitungnya sama seperti [integral lipat dua](#/math/lessons/mv-lipat): tiga integral biasa berturut-turut, dari yang di dalam ke luar. Pekerjaan utamanya adalah memilih koordinat. Pilihan itu ditentukan oleh **bentuk bendanya**, karena koordinat yang cocok memberi batas-batas yang sederhana. ¦ It is computed like a [double integral](#/math/lessons/mv-lipat): three ordinary integrals in turn, from the inside out. The main work is choosing the coordinates. That choice is decided by the **shape of the body**, because fitting coordinates give simple limits.
# Koordinat silinder dan bola ¦ Cylindrical and spherical coordinates
: Koordinat silinder ¦ Cylindrical coordinates :: $(r,\theta,z)$: koordinat polar di bidang $xy$, ditambah tinggi $z$. Jadi $x=r\cos\theta$, $y=r\sin\theta$. $r$ adalah jarak ke **sumbu** $z$. ¦ $(r,\theta,z)$: polar coordinates in the $xy$ plane, plus the height $z$. So $x=r\cos\theta$, $y=r\sin\theta$. $r$ is the distance to the $z$ **axis**.
: Koordinat bola ¦ Spherical coordinates :: $(\rho,\phi,\theta)$, dengan $\rho$ jarak ke **titik asal**, $\phi$ sudut dari sumbu $z$ (dari 0 sampai $\pi$), dan $\theta$ sudut mengelilingi sumbu $z$ (dari 0 sampai $2\pi$). Seperti di bola Bumi: $\theta$ garis bujurnya, dan $\phi$ dihitung dari Kutub Utara. ¦ $(\rho,\phi,\theta)$, with $\rho$ the distance to the **origin**, $\phi$ the angle from the $z$ axis (from 0 to $\pi$), and $\theta$ the angle around the $z$ axis (from 0 to $2\pi$). As on the globe: $\theta$ is the longitude, and $\phi$ is counted from the North Pole.
= x=\rho\sin\phi\cos\theta,\qquad y=\rho\sin\phi\sin\theta,\qquad z=\rho\cos\phi
{! Elemen volumenya $dV=r\,dr\,d\theta\,dz$ dalam koordinat silinder, dan $dV=\rho^2\sin\phi\,d\rho\,d\phi\,d\theta$ dalam koordinat bola. ¦ The volume element is $dV=r\,dr\,d\theta\,dz$ in cylindrical coordinates, and $dV=\rho^2\sin\phi\,d\rho\,d\phi\,d\theta$ in spherical coordinates.
. **Asumsi:** $x$, $y$ dan $z$ ditulis dengan rumus-rumus di atas. ¦ **Assumption:** $x$, $y$ and $z$ are written with the formulas above.
. **Langkah 1: silinder.** Di bidang $xy$ sebuah petak punya luas $r\,dr\,d\theta$. Kalikan dengan tinggi $dz$. ¦ **Step 1: cylindrical.** In the $xy$ plane a patch has the area $r\,dr\,d\theta$. Multiply by the height $dz$.
. **Langkah 2: tiga langkah kecil dalam koordinat bola.** Kalau $\rho$ bertambah $d\rho$, titiknya bergeser sejauh $d\rho$. Kalau $\phi$ bertambah $d\phi$, ia bergeser di lingkaran berjari-jari $\rho$, sejauh $\rho\,d\phi$. Kalau $\theta$ bertambah $d\theta$, ia bergeser di lingkaran mengelilingi sumbu $z$, yang jari-jarinya $\rho\sin\phi$, sejauh $\rho\sin\phi\,d\theta$. ¦ **Step 2: three small steps in spherical coordinates.** If $\rho$ grows by $d\rho$, the point moves by $d\rho$. If $\phi$ grows by $d\phi$, it moves on a circle of radius $\rho$, by $\rho\,d\phi$. If $\theta$ grows by $d\theta$, it moves on a circle around the $z$ axis, whose radius is $\rho\sin\phi$, by $\rho\sin\phi\,d\theta$.
. **Langkah 3: kalikan.** Ketiga geseran itu saling tegak lurus, jadi kotak kecilnya punya volume $d\rho\cdot\rho\,d\phi\cdot\rho\sin\phi\,d\theta$. $\blacksquare$ ¦ **Step 3: multiply.** These three displacements are perpendicular to each other, so the small box has the volume $d\rho\cdot\rho\,d\phi\cdot\rho\sin\phi\,d\theta$. $\blacksquare$
. **Artinya.** Faktor $\rho^2$ mengatakan bahwa kulit yang lebih jauh lebih luas. Faktor $\sin\phi$ mengatakan bahwa di dekat kutub garis-garis bujur saling mendekat. ¦ **What it means.** The factor $\rho^2$ says that shells farther out are larger. The factor $\sin\phi$ says that the meridians come together near the poles.
. **Batas berlakunya:** buku fisika sering menukar huruf $\theta$ dan $\phi$. Periksa dulu gambarnya: sinusnya selalu dari sudut yang diukur dari sumbu $z$. ¦ **Where it stops:** physics books often swap the letters $\theta$ and $\phi$. Check the drawing first: the sine always belongs to the angle measured from the $z$ axis.
}
{= Cari volume dan letak pusat massa dari sebuah "es krim": bagian bola $\rho\le R$ yang ada di atas kerucut $\phi=60°$. ¦ Find the volume and the position of the centre of mass of an "ice cream": the part of the ball $\rho\le R$ above the cone $\phi=60°$.
. **Batasnya.** $0\le\rho\le R$, $0\le\phi\le60°$ dan $0\le\theta\le2\pi$, semuanya bilangan. ¦ **The limits.** $0\le\rho\le R$, $0\le\phi\le60°$ and $0\le\theta\le2\pi$, all of them numbers.
. **Volumenya.** $V=2\pi\cdot\frac{R^3}3\cdot(1-\cos60°)=\frac{\pi R^3}3$. ¦ **The volume.** $V=2\pi\cdot\frac{R^3}3\cdot(1-\cos60°)=\frac{\pi R^3}3$.
. **Pusat massanya.** Karena simetris, ia terletak di sumbu $z$, di $\bar z=\frac1V\iiint z\,dV$. Dengan $z=\rho\cos\phi$ ¦ **The centre of mass.** By symmetry it lies on the $z$ axis, at $\bar z=\frac1V\iiint z\,dV$. With $z=\rho\cos\phi$
= \iiint z\,dV=2\pi\cdot\frac{R^4}4\cdot\frac{\sin^260°}2=\frac{3\pi R^4}{16},\qquad\bar z=\frac9{16}R
}
# Massa, muatan, momen inersia ¦ Mass, charge, moment of inertia
. [Momen inersia](#/physics/lessons/fi-rotasi) mengukur seberapa sulit sebuah benda dibuat berputar. Setiap potongan bermassa $dm$ menyumbang $dm$ kali kuadrat jaraknya ke sumbu, jadi untuk sumbu $z$ ia $I_z=\iiint(x^2+y^2)\,dm$. ¦ The [moment of inertia](#/physics/lessons/fi-rotasi) measures how hard it is to make a body rotate. Each piece of mass $dm$ contributes $dm$ times the square of its distance to the axis, so for the $z$ axis it is $I_z=\iiint(x^2+y^2)\,dm$.
{= Berapa momen inersia sebuah bola pejal dengan massa $M$ dan jari-jari $R$ terhadap sumbu lewat pusatnya? ¦ What is the moment of inertia of a solid ball with mass $M$ and radius $R$ about an axis through its centre?
. **Pakai simetri.** Untuk sebuah bola $\iiint x^2\,dm$, $\iiint y^2\,dm$ dan $\iiint z^2\,dm$ sama besar, dan jumlahnya $\iiint\rho^2\,dm$. Jadi $I=\frac23\iiint\rho^2\,dm$. ¦ **Use symmetry.** For a ball $\iiint x^2\,dm$, $\iiint y^2\,dm$ and $\iiint z^2\,dm$ are equal, and their sum is $\iiint\rho^2\,dm$. So $I=\frac23\iiint\rho^2\,dm$.
. **Integralkan per kulit.** Massa jenisnya $\frac{3M}{4\pi R^3}$, dan sebuah kulit di jari-jari $\rho$ punya volume $4\pi\rho^2\,d\rho$: ¦ **Integrate shell by shell.** The density is $\frac{3M}{4\pi R^3}$, and a shell at the radius $\rho$ has the volume $4\pi\rho^2\,d\rho$:
= I=\frac23\cdot\frac{3M}{4\pi R^3}\int_0^R\rho^2\cdot4\pi\rho^2\,d\rho=\frac25MR^2
}
. Newton membutuhkan jawaban untuk pertanyaan yang lebih sulit: bolehkah Bumi diperlakukan sebagai sebuah titik kalau kita menghitung gaya tariknya pada Bulan, atau pada sebuah apel yang begitu dekat? ¦ Newton needed the answer to a harder question: may the Earth be treated as a point when we compute its pull on the Moon, or on an apple that is so close?
{! (Teorema kulit) Sebuah kulit bola yang seragam menarik benda di luarnya seolah semua massanya ada di pusat, dan tidak menarik benda di dalamnya. ¦ (The shell theorem) A uniform spherical shell attracts a body outside it as if all its mass were at the centre, and does not attract a body inside it.
. **Asumsi:** gaya tariknya tepat sebanding dengan $\frac1{r^2}$, jadi potensial sebuah massa $m$ di jarak $q$ adalah $-\frac{Gm}q$. Massa $M$ tersebar merata di kulit berjari-jari $R$. ¦ **Assumption:** the attraction is exactly proportional to $\frac1{r^2}$, so the potential of a mass $m$ at the distance $q$ is $-\frac{Gm}q$. The mass $M$ is spread evenly over the shell of radius $R$.
. **Langkah 1: sebuah cincin.** Hitung potensial $U$ di jarak $s$ dari pusat. Titik-titik kulit di sudut $\phi$ membentuk cincin bermassa $\frac M2\sin\phi\,d\phi$. Semuanya berjarak $q=\sqrt{R^2+s^2-2Rs\cos\phi}$ dari titik itu, menurut aturan kosinus. ¦ **Step 1: a ring.** Compute the potential $U$ at the distance $s$ from the centre. The points of the shell at the angle $\phi$ form a ring of mass $\frac M2\sin\phi\,d\phi$. They are all at the distance $q=\sqrt{R^2+s^2-2Rs\cos\phi}$ from that point, by the cosine rule.
. **Langkah 2: ganti variabel ke $q$.** Turunkan $q^2$: $2q\,dq=2Rs\sin\phi\,d\phi$. Jadi $\frac{\sin\phi\,d\phi}q=\frac{dq}{Rs}$, dan ¦ **Step 2: change the variable to $q$.** Differentiate $q^2$: $2q\,dq=2Rs\sin\phi\,d\phi$. So $\frac{\sin\phi\,d\phi}q=\frac{dq}{Rs}$, and
= U=-\frac{GM}2\int_0^\pi\frac{\sin\phi\,d\phi}q=-\frac{GM}{2Rs}\int_{|R-s|}^{R+s}dq
. **Langkah 3: di luar dan di dalam.** Untuk $s>R$ panjang selangnya $2R$, jadi $U=-\frac{GM}s$, sama seperti sebuah titik. Untuk $s<R$ panjangnya $2s$, jadi $U=-\frac{GM}R$, yang tidak bergantung pada $s$. Potensial yang rata berarti gaya nol. $\blacksquare$ ¦ **Step 3: outside and inside.** For $s>R$ the interval has the length $2R$, so $U=-\frac{GM}s$, the same as a point. For $s<R$ its length is $2s$, so $U=-\frac{GM}R$, which does not depend on $s$. A flat potential means zero force. $\blacksquare$
. **Artinya.** Sebuah planet yang bulat adalah tumpukan kulit, jadi dari luar ia memang boleh diperlakukan sebagai sebuah titik. ¦ **What it means.** A round planet is a stack of shells, so from outside it may indeed be treated as a point.
. **Batas berlakunya:** kulit yang tidak seragam, atau yang berbentuk kubus, menarik benda di dalamnya. Untuk muatan listrik, tidak adanya gaya di dalam kulit dipakai untuk menguji hukum Coulomb: pangkatnya 2 dengan ketelitian kira-kira $10^{-16}$. ¦ **Where it stops:** a shell that is not uniform, or that has the shape of a cube, does attract bodies inside it. For electric charges the absence of a force inside a shell is used to test Coulomb’s law: the exponent is 2 to within about $10^{-16}$.
}
# Ringkasan ¦ Summary
| Koordinat ¦ Coordinates | Elemen volume ¦ Volume element | Cocok untuk ¦ Good for |
| $(x,y,z)$ | $dx\,dy\,dz$ | Balok dan tetrahedron ¦ Boxes and tetrahedra |
| $(r,\theta,z)$ | $r\,dr\,d\theta\,dz$ | Silinder, kerucut, kabel ¦ Cylinders, cones, cables |
| $(\rho,\phi,\theta)$ | $\rho^2\sin\phi\,d\rho\,d\phi\,d\theta$ | Bola, atom, planet ¦ Balls, atoms, planets |
. Kalau integrannya hanya bergantung pada $\rho$ dan bendanya bola penuh, kedua sudutnya memberi faktor $4\pi$: $dV=4\pi\rho^2\,d\rho$. ¦ If the integrand depends only on $\rho$ and the body is a full ball, the two angles give the factor $4\pi$: $dV=4\pi\rho^2\,d\rho$.
# Tantangan ¦ Challenges
{ **Bola di dimensi yang lebih tinggi.** Sebut $V_n$ volume bola satuan di ruang berdimensi $n$, yaitu semua titik dengan $x_1^2+\dots+x_n^2\le1$. Tunjukkan bahwa $V_n=\frac{2\pi}nV_{n-2}$. Apa yang terjadi kalau $n$ besar? ¦ **Balls in higher dimensions.** Call $V_n$ the volume of the unit ball in $n$-dimensional space, that is all points with $x_1^2+\dots+x_n^2\le1$. Show that $V_n=\frac{2\pi}nV_{n-2}$. What happens for large $n$?
. **Pisahkan dua koordinat.** Tulis $x_1,x_2$ dalam koordinat polar. Untuk $r$ yang tetap, koordinat yang lain mengisi sebuah bola berdimensi $n-2$ dengan jari-jari $\sqrt{1-r^2}$, dan volumenya $V_{n-2}(1-r^2)^{(n-2)/2}$. Jadi ¦ **Separate two coordinates.** Write $x_1,x_2$ in polar coordinates. For a fixed $r$, the other coordinates fill a ball of dimension $n-2$ with the radius $\sqrt{1-r^2}$, whose volume is $V_{n-2}(1-r^2)^{(n-2)/2}$. So
= V_n=2\pi V_{n-2}\int_0^1(1-r^2)^{(n-2)/2}\,r\,dr=\frac{2\pi}nV_{n-2}
. **Dimensi besar.** $V_2=\pi$, $V_3=\frac43\pi$, dan nilai terbesarnya $V_5=5.26$. Begitu $n>2\pi$, setiap langkah mengecilkannya, dan $V_n\to0$. Di dimensi tinggi hampir seluruh isi sebuah kubus ada di sudut-sudutnya, di luar bola di dalamnya. $\blacksquare$ ¦ **Large dimensions.** $V_2=\pi$, $V_3=\frac43\pi$, and the largest value is $V_5=5.26$. Once $n>2\pi$, every step makes it smaller, and $V_n\to0$. In high dimensions almost all of the content of a cube lies in its corners, outside the ball inside it. $\blacksquare$
}
{ **Awan elektron hidrogen.** Muatan elektron di atom hidrogen tersebar dengan rapat $-\frac{e}{\pi a^3}e^{-2r/a}$. Di sini $r$ jarak ke inti, $e$ muatan dasar, dan $a$ jari-jari Bohr. Periksa bahwa muatan totalnya $-e$, dan hitung bagian yang ada di dalam $r<a$. ¦ **The electron cloud of hydrogen.** The charge of the electron in a hydrogen atom is spread with the density $-\frac{e}{\pi a^3}e^{-2r/a}$. Here $r$ is the distance to the nucleus, $e$ the elementary charge, and $a$ the Bohr radius. Check that the total charge is $-e$, and compute the share inside $r<a$.
. **Totalnya.** Dibagi $-e$: $\frac{4\pi}{\pi a^3}\int_0^\infty r^2e^{-2r/a}\,dr=\frac4{a^3}\cdot\frac{2a^3}8=1$. ¦ **The total.** Divided by $-e$: $\frac{4\pi}{\pi a^3}\int_0^\infty r^2e^{-2r/a}\,dr=\frac4{a^3}\cdot\frac{2a^3}8=1$.
. **Sampai jari-jari $R$.** Integral parsial dua kali memberi $1-e^{-2R/a}\left(1+\frac{2R}a+\frac{2R^2}{a^2}\right)$. Di $R=a$ ini $1-5e^{-2}=32.3\%$. ¦ **Up to the radius $R$.** Integrating by parts twice gives $1-e^{-2R/a}\left(1+\frac{2R}a+\frac{2R^2}{a^2}\right)$. At $R=a$ this is $1-5e^{-2}=32.3\%$.
}
{ **Planet yang pepat.** Karena berputar, sebuah bola pejal menjadi sedikit pepat: elipsoida $\frac{x^2+y^2}{a^2}+\frac{z^2}{c^2}\le1$, dengan massa $M$ yang tersebar merata. Cari momen inersianya terhadap sumbu $z$ dan sumbu $x$ tanpa menghitung integral baru. ¦ **A flattened planet.** Because it spins, a solid ball becomes slightly flattened: the ellipsoid $\frac{x^2+y^2}{a^2}+\frac{z^2}{c^2}\le1$, with the mass $M$ spread evenly. Find its moments of inertia about the $z$ axis and the $x$ axis without computing a new integral.
. **Regangkan bola satuan.** Ambil $x=au$, $y=av$, $z=cw$. Jacobian-nya tetapan, jadi massa yang merata tetap merata. Untuk bola satuan rata-rata $u^2$ adalah $\frac15$ (setengah dari $\frac25$). Maka rata-rata $x^2$ dan $y^2$ adalah $\frac{a^2}5$, dan rata-rata $z^2$ adalah $\frac{c^2}5$. ¦ **Stretch the unit ball.** Take $x=au$, $y=av$, $z=cw$. The Jacobian is constant, so evenly spread mass stays evenly spread. For the unit ball the mean of $u^2$ is $\frac15$ (half of $\frac25$). So the means of $x^2$ and $y^2$ are $\frac{a^2}5$, and the mean of $z^2$ is $\frac{c^2}5$.
. **Hasilnya.** $I_z=\frac25Ma^2$ dan $I_x=\frac15M(a^2+c^2)$. ¦ **The result.** $I_z=\frac25Ma^2$ and $I_x=\frac15M(a^2+c^2)$.
}
? Berapa $\iiint\rho^2\,dV$ di bola $\rho\le1$? ¦ What is $\iiint\rho^2\,dV$ over the ball $\rho\le1$?
+ $\frac{4\pi}5$
- $\frac{4\pi}3$
- $4\pi$
- $\frac\pi5$
^ $\int_0^1\rho^2\cdot4\pi\rho^2\,d\rho=4\pi\int_0^1\rho^4\,d\rho$.
? Apa koordinat bola $(\rho,\phi,\theta)$ dari titik $(0,1,1)$? ¦ What are the spherical coordinates $(\rho,\phi,\theta)$ of the point $(0,1,1)$?
+ $(\sqrt2,45°,90°)$
- $(\sqrt2,90°,45°)$
- $(2,45°,90°)$
- $(\sqrt2,45°,0°)$
^ $\phi$ diukur dari sumbu $z$, dan $\cos\phi=\frac z\rho=\frac1{\sqrt2}$. Titiknya terletak di atas sumbu $y$, jadi $\theta=90°$. ¦ $\phi$ is measured from the $z$ axis, and $\cos\phi=\frac z\rho=\frac1{\sqrt2}$. The point lies above the $y$ axis, so $\theta=90°$.
? Berapa volume di antara permukaan $z=x^2+y^2$ dan bidang $z=4$? ¦ What is the volume between the surface $z=x^2+y^2$ and the plane $z=4$?
+ $8\pi$
- $16\pi$
- $4\pi$
- $\frac{32\pi}3$
^ $2\pi\int_0^2(4-r^2)\,r\,dr=8\pi$, tepat setengah dari silinder yang membungkusnya. ¦ $2\pi\int_0^2(4-r^2)\,r\,dr=8\pi$, exactly half of the cylinder around it.
? Berapa volume tetrahedron $x,y,z\ge0$, $x+y+z\le1$? ¦ What is the volume of the tetrahedron $x,y,z\ge0$, $x+y+z\le1$?
+ $\frac16$
- $\frac13$
- $\frac12$
- $\frac14$
^ Sepertiga alas kali tinggi: $\frac13\cdot\frac12\cdot1$. ¦ One third of base times height: $\frac13\cdot\frac12\cdot1$.
? Sebuah bola berjari-jari $R$ diiris oleh bidang $z=a$ dan $z=b$. Berapa luas permukaan bola di antara keduanya? ¦ A sphere of radius $R$ is cut by the planes $z=a$ and $z=b$. What is the area of the sphere between them?
+ $2\pi R(b-a)$
- $\pi(b^2-a^2)$
- $4\pi R^2$
- $2\pi(b-a)^2$
^ Petak luasnya $R^2\sin\phi\,d\phi\,d\theta$, dan $R\sin\phi\,d\phi=-dz$. Jadi hanya tebal irisannya yang penting, seperti ditemukan Archimedes. ¦ The patch of area is $R^2\sin\phi\,d\phi\,d\theta$, and $R\sin\phi\,d\phi=-dz$. So only the thickness of the slice matters, as Archimedes found.
? Bagaimana gaya gravitasi di dalam sebuah planet yang seragam bergantung pada jarak $r$ ke pusatnya? ¦ How does gravity inside a uniform planet depend on the distance $r$ to its centre?
+ Sebanding dengan $r$ ¦ Proportional to $r$
- Sebanding dengan $\frac1{r^2}$ ¦ Proportional to $\frac1{r^2}$
- Sebanding dengan $r^2$ ¦ Proportional to $r^2$
- Nol di mana-mana ¦ Zero everywhere
^ Kulit di luar $r$ tidak menarik. Massa di dalam $r$ sebanding dengan $r^3$, dan gayanya dibagi $r^2$. ¦ The shells outside $r$ do not attract. The mass inside $r$ is proportional to $r^3$, and the force is divided by $r^2$.
`),

lesson('mv-divergensi', 'mv-medan', 'Fluks dan teorema divergensi ¦ Flux and the divergence theorem', 'Bab ini menjelaskan cara menghitung seberapa banyak sebuah medan menembus permukaan, dan mengapa jumlah yang keluar dari sebuah benda sama dengan jumlah semua sumber di dalamnya. Hukum Gauss mengikuti dari sini. ¦ This chapter explains how to compute how much of a field passes through a surface, and why the amount leaving a body equals the sum of all sources inside it. Gauss’s law follows from this.', String.raw`
. Kalau dari sebuah kotak air keluar lebih banyak air daripada yang masuk, dan airnya tidak bisa dimampatkan, pasti ada keran di dalamnya. Kita tidak perlu membuka kotak itu untuk mengetahuinya. Cukup mengukur aliran di permukaannya. ¦ If more water leaves a box than enters it, and water cannot be compressed, there must be a tap inside. We need not open the box to know this. It is enough to measure the flow through its surface.
: Fluks ¦ Flux :: $\iint_S\vec F\cdot\hat n\,dS$, seberapa banyak medan $\vec F$ menembus permukaan $S$. $\hat n$ adalah vektor satuan yang tegak lurus pada permukaan, dan $dS$ luas sepotong kecil permukaan itu. Kalau $\vec F$ kecepatan air, fluksnya volume air yang lewat per detik. ¦ $\iint_S\vec F\cdot\hat n\,dS$, how much of the field $\vec F$ passes through the surface $S$. $\hat n$ is the unit vector perpendicular to the surface, and $dS$ the area of a small piece of it. If $\vec F$ is the velocity of water, the flux is the volume of water passing per second.
. Hanya bagian $\vec F$ yang tegak lurus pada permukaan yang ikut dihitung. Air yang mengalir sejajar dengan permukaan tidak menembusnya. Untuk permukaan tertutup, yang membungkus sebuah volume, kita selalu memilih $\hat n$ ke luar dan menulis $\oiint$. ¦ Only the part of $\vec F$ perpendicular to the surface counts. Water flowing along the surface does not pass through it. For a closed surface, which wraps a volume, we always choose $\hat n$ outwards and write $\oiint$.
. **Menghitung $\hat n\,dS$.** Kalau permukaannya ditulis dengan dua parameter sebagai $\vec r(u,v)$, sepotong kecilnya sebuah jajar genjang dengan sisi $\vec r_u\,du$ dan $\vec r_v\,dv$. [Hasil kali silangnya](#/math/lessons/mv-vektor) memberi luas dan arahnya sekaligus: $\hat n\,dS=\pm\vec r_u\times\vec r_v\,du\,dv$. Untuk permukaan $z=h(x,y)$ ini menjadi $(-h_x,-h_y,1)\,dx\,dy$, mengarah ke atas. ¦ **Computing $\hat n\,dS$.** If the surface is written with two parameters as $\vec r(u,v)$, a small piece is a parallelogram with the sides $\vec r_u\,du$ and $\vec r_v\,dv$. [Their cross product](#/math/lessons/mv-vektor) gives the area and the direction at once: $\hat n\,dS=\pm\vec r_u\times\vec r_v\,du\,dv$. For a surface $z=h(x,y)$ this becomes $(-h_x,-h_y,1)\,dx\,dy$, pointing upwards.
# Teorema divergensi ¦ The divergence theorem
: Divergensi ¦ Divergence :: untuk $\vec F=(P,Q,R)$ bilangan $\nabla\cdot\vec F=P_x+Q_y+R_z$ di setiap titik. Artinya fluks ke luar per satuan volume di sekitar titik itu: positif di sebuah sumber, negatif di sebuah lubang pembuangan. ¦ for $\vec F=(P,Q,R)$ the number $\nabla\cdot\vec F=P_x+Q_y+R_z$ at each point. It means the outward flux per unit volume around that point: positive at a source, negative at a drain.
{! (Teorema divergensi) $\oiint_S\vec F\cdot\hat n\,dS=\iiint_D\nabla\cdot\vec F\,dV$, dengan $S$ permukaan benda $D$ dan $\hat n$ mengarah ke luar. ¦ (The divergence theorem) $\oiint_S\vec F\cdot\hat n\,dS=\iiint_D\nabla\cdot\vec F\,dV$, with $S$ the surface of the body $D$ and $\hat n$ pointing outwards.
. **Asumsi:** $\vec F$ punya turunan parsial kontinu di **seluruh** $D$. Kita membuktikannya untuk benda yang dipotong setiap garis yang sejajar dengan sumbu paling banyak di satu ruas. ¦ **Assumption:** $\vec F$ has continuous partial derivatives on **all** of $D$. We prove it for a body that every line parallel to an axis meets in at most one segment.
. **Langkah 1: ambil komponen $R$ saja.** Bendanya terletak di antara lantai $z=g(x,y)$ dan atap $z=h(x,y)$. Integral terhadap $z$ bisa dihitung langsung: ¦ **Step 1: take only the component $R$.** The body lies between a floor $z=g(x,y)$ and a roof $z=h(x,y)$. The integral over $z$ can be done at once:
= \iiint_DR_z\,dV=\iint\left[R(x,y,h)-R(x,y,g)\right]dx\,dy
. **Langkah 2: bandingkan dengan fluksnya.** Komponen $z$ dari $\hat n\,dS$ adalah $+dx\,dy$ di atap, $-dx\,dy$ di lantai, dan nol di dinding yang tegak. Jadi ruas kanannya tepat fluks dari medan $(0,0,R)$. ¦ **Step 2: compare with the flux.** The $z$ component of $\hat n\,dS$ is $+dx\,dy$ on the roof, $-dx\,dy$ on the floor, and zero on vertical walls. So the right side is exactly the flux of the field $(0,0,R)$.
. **Langkah 3: jumlahkan.** Lakukan yang sama untuk $P$ dalam arah $x$ dan $Q$ dalam arah $y$. $\blacksquare$ ¦ **Step 3: add up.** Do the same for $P$ in the $x$ direction and $Q$ in the $y$ direction. $\blacksquare$
. **Artinya.** Kalau benda dibagi menjadi kotak-kotak kecil, yang keluar dari satu kotak masuk ke tetangganya. Semua aliran di dalam saling menghapus, dan yang tersisa hanya yang menembus permukaan luar. Ini [teorema Green](#/math/lessons/mv-green) dalam bentuk fluks, satu dimensi lebih tinggi. ¦ **What it means.** If the body is divided into small boxes, what leaves one box enters its neighbour. All flows inside cancel, and only what passes through the outer surface remains. This is [Green’s theorem](#/math/lessons/mv-green) in flux form, one dimension higher.
. **Batas berlakunya:** kalau medannya menjadi tak hingga di sebuah titik di dalam $D$, seperti di sebuah muatan titik, titik itu harus dikeluarkan dulu dengan sebuah bola kecil. ¦ **Where it stops:** if the field becomes infinite at a point inside $D$, as at a point charge, that point must first be cut out with a small ball.
}
{= Berapa fluks $\vec F=(x^3,y^3,z^3)$ yang keluar dari bola berjari-jari 2 dengan pusat di titik asal? ¦ What is the flux of $\vec F=(x^3,y^3,z^3)$ out of the ball of radius 2 centred at the origin?
. **Divergensinya.** $\nabla\cdot\vec F=3x^2+3y^2+3z^2=3\rho^2$, dengan $\rho$ jarak ke titik asal. ¦ **The divergence.** $\nabla\cdot\vec F=3x^2+3y^2+3z^2=3\rho^2$, with $\rho$ the distance to the origin.
. **Integralnya**, dengan kulit-kulit bola $4\pi\rho^2\,d\rho$: ¦ **The integral**, with spherical shells $4\pi\rho^2\,d\rho$:
= 3\cdot4\pi\int_0^2\rho^4\,d\rho=12\pi\cdot\frac{32}5=\frac{384\pi}5=241
}
# Hukum Gauss ¦ Gauss's law
. Medan listrik sebuah muatan titik mengecil dengan kuadrat jaraknya: $\vec E=\frac{\vec r}{|\vec r|^3}$, kalau tetapan di depannya dihilangkan. Vektor ini mengarah menjauhi titik asal dan panjangnya $\frac1{r^2}$. Luas sebuah bola tumbuh dengan $r^2$. Kedua hal itu tepat saling mengimbangi, dan hasilnya mengejutkan. ¦ The electric field of a point charge falls with the square of the distance: $\vec E=\frac{\vec r}{|\vec r|^3}$, if the constant in front is left out. This vector points away from the origin and has the length $\frac1{r^2}$. The area of a sphere grows with $r^2$. The two compensate exactly, and the result is surprising.
{! (Hukum Gauss) Fluks $\vec E=\frac{\vec r}{|\vec r|^3}$ yang keluar dari permukaan tertutup apa pun adalah $4\pi$ kalau titik asal ada di dalamnya, dan 0 kalau di luar. ¦ (Gauss’s law) The flux of $\vec E=\frac{\vec r}{|\vec r|^3}$ out of any closed surface is $4\pi$ if the origin is inside, and 0 if it is outside.
. **Asumsi:** permukaannya tidak melewati titik asal. ¦ **Assumption:** the surface does not pass through the origin.
. **Langkah 1: divergensinya.** Aturan hasil bagi memberi $\frac\partial{\partial x}\frac x{r^3}=\frac1{r^3}-\frac{3x^2}{r^5}$. Jumlah untuk ketiga arah: $\frac3{r^3}-\frac{3(x^2+y^2+z^2)}{r^5}=0$, di mana-mana kecuali di titik asal. ¦ **Step 1: its divergence.** The quotient rule gives $\frac\partial{\partial x}\frac x{r^3}=\frac1{r^3}-\frac{3x^2}{r^5}$. The sum over the three directions is $\frac3{r^3}-\frac{3(x^2+y^2+z^2)}{r^5}=0$, everywhere except at the origin.
. **Langkah 2: titik asal di luar.** Divergensinya nol di seluruh bagian dalam, jadi fluksnya nol. ¦ **Step 2: the origin outside.** The divergence is zero throughout the inside, so the flux is zero.
. **Langkah 3: titik asal di dalam.** Keluarkan sebuah bola kecil berjari-jari $\epsilon$. Di antara bola itu dan $S$ divergensinya nol, jadi fluks yang masuk lewat bola kecil sama dengan yang keluar lewat $S$. Di bola kecil itu medannya $\frac1{\epsilon^2}$, tegak lurus pada permukaan, jadi fluksnya $\frac1{\epsilon^2}\cdot4\pi\epsilon^2=4\pi$. $\blacksquare$ ¦ **Step 3: the origin inside.** Cut out a small ball of radius $\epsilon$. Between that ball and $S$ the divergence is zero, so the flux entering through the small sphere equals the flux leaving through $S$. On the small sphere the field is $\frac1{\epsilon^2}$, perpendicular to the surface, so the flux is $\frac1{\epsilon^2}\cdot4\pi\epsilon^2=4\pi$. $\blacksquare$
. **Artinya.** Dari luar kita bisa menghitung muatan di dalam permukaan mana pun, tanpa mengetahui letaknya. Untuk banyak muatan fluks-fluksnya dijumlahkan. ¦ **What it means.** From outside we can count the charge within any surface, without knowing where it sits. For many charges the fluxes add.
. **Batas berlakunya:** ini benar hanya untuk pangkat dua yang tepat. Untuk $\frac1{r^{2.1}}$ fluksnya bergantung pada ukuran permukaannya. ¦ **Where it stops:** this is true only for exactly the second power. For $\frac1{r^{2.1}}$ the flux depends on the size of the surface.
}
. Kita bisa memeriksanya tanpa teorema apa pun. Program berikut membagi keenam muka sebuah kubus bersisi 2 menjadi petak-petak kecil, menghitung $\vec E\cdot\hat n\,dS$ di setiap petak, dan menjumlahkannya, untuk beberapa letak muatan. ¦ We can check this without any theorem. The program below divides the six faces of a cube of side 2 into small patches, computes $\vec E\cdot\hat n\,dS$ on each, and adds them, for several positions of the charge.
$ flux.py
> flux
. Kalau muatannya digeser di dalam kubus, fluks lewat setiap muka berubah, tetapi jumlahnya tetap $4\pi$. Begitu muatannya di luar kubus, jumlahnya nol. ¦ If the charge is moved inside the cube, the flux through each face changes, but the sum stays $4\pi$. As soon as the charge is outside the cube, the sum is zero.
. Teorema divergensi juga membantu untuk permukaan yang **tidak** tertutup: tutup dulu dengan permukaan yang mudah, lalu kurangkan bagiannya. ¦ The divergence theorem also helps for a surface that is **not** closed: close it first with an easy surface, then subtract that part.
{= Berapa fluks ke atas dari $\vec F=(z^2,\ xz,\ z+3)$ lewat setengah bola $x^2+y^2+z^2=1$, $z\ge0$? ¦ What is the upward flux of $\vec F=(z^2,\ xz,\ z+3)$ through the hemisphere $x^2+y^2+z^2=1$, $z\ge0$?
. **Tutup.** Tambahkan cakram satuan di $z=0$. Sekarang permukaannya tertutup dengan volume $\frac{2\pi}3$ di dalamnya. $\nabla\cdot\vec F=0+0+1$, jadi fluks totalnya $\frac{2\pi}3$. ¦ **Close it.** Add the unit disc at $z=0$. Now the surface is closed, with the volume $\frac{2\pi}3$ inside. $\nabla\cdot\vec F=0+0+1$, so the total flux is $\frac{2\pi}3$.
. **Bagian cakramnya.** Ke luar berarti ke bawah, $\hat n=(0,0,-1)$. Di $z=0$ komponen $z$ medannya 3, jadi fluksnya $-3\pi$. ¦ **The disc’s part.** Outwards means downwards, $\hat n=(0,0,-1)$. At $z=0$ the $z$ component of the field is 3, so the flux is $-3\pi$.
. **Setengah bolanya.** $\frac{2\pi}3-(-3\pi)=\frac{11\pi}3$. ¦ **The hemisphere.** $\frac{2\pi}3-(-3\pi)=\frac{11\pi}3$.
}
# Ringkasan ¦ Summary
| Lambang ¦ Symbol | Artinya ¦ Meaning |
| $\hat n\,dS$ | Sepotong permukaan: arah tegaknya dan luasnya ¦ A piece of surface: its perpendicular direction and its area |
| $\iint_S\vec F\cdot\hat n\,dS$ | Fluks: seberapa banyak yang menembus $S$ ¦ Flux: how much passes through $S$ |
| $\nabla\cdot\vec F=P_x+Q_y+R_z$ | Sumber per satuan volume ¦ Source per unit volume |
| $\oiint_S\vec F\cdot\hat n\,dS=\iiint_D\nabla\cdot\vec F\,dV$ | Yang keluar sama dengan jumlah sumbernya ¦ What leaves equals the sum of the sources |
# Tantangan ¦ Challenges
{ **Muatan tidak pernah hilang.** Sebut $\rho$ muatan per satuan volume dan $\vec J$ rapat arus, yaitu arus per satuan luas. Turunkan persamaan kontinuitas $\frac{\partial\rho}{\partial t}+\nabla\cdot\vec J=0$ dari kekekalan muatan. ¦ **Charge never disappears.** Call $\rho$ the charge per unit volume and $\vec J$ the current density, the current per unit area. Derive the continuity equation $\frac{\partial\rho}{\partial t}+\nabla\cdot\vec J=0$ from the conservation of charge.
. **Untuk satu volume.** Muatan di dalam $D$ hanya bisa berubah kalau ada arus menembus permukaannya: ¦ **For one volume.** The charge inside $D$ can only change if a current passes through its surface:
= \frac d{dt}\iiint_D\rho\,dV=-\oiint\vec J\cdot\hat n\,dS=-\iiint_D\nabla\cdot\vec J\,dV
. **Untuk satu titik.** Jadi $\iiint_D(\rho_t+\nabla\cdot\vec J)\,dV=0$ untuk **setiap** volume $D$. Kalau integrannya positif di suatu titik, ia positif juga di sekitarnya, dan volume kecil di sana memberi kontradiksi. Jadi integrannya nol di mana-mana. $\blacksquare$ ¦ **For one point.** So $\iiint_D(\rho_t+\nabla\cdot\vec J)\,dV=0$ for **every** volume $D$. If the integrand were positive at some point, it would be positive nearby too, and a small volume there would give a contradiction. So the integrand is zero everywhere. $\blacksquare$
. [Hukum arus Kirchhoff](#/circuits/lessons/kirchhoff) adalah kasus dengan $\rho_t=0$ di sebuah simpul. ¦ [Kirchhoff’s current law](#/circuits/lessons/kirchhoff) is the case $\rho_t=0$ at a node.
}
{ **Prinsip Archimedes.** Buktikan bahwa gaya apung pada benda berbentuk apa pun sama dengan berat air yang dipindahkannya. Tekanan air di kedalaman $-z$ adalah $p=-\rho gz$ (dengan $z<0$ di dalam air), $\rho$ massa jenis air, dan $V$ volume bendanya. ¦ **Archimedes’ principle.** Prove that the buoyant force on a body of any shape equals the weight of the water it displaces. The water pressure at the depth $-z$ is $p=-\rho gz$ (with $z<0$ under water), $\rho$ is the density of water, and $V$ the volume of the body.
. **Gayanya.** Tekanan mendorong ke dalam, jadi $\vec F=-\oiint p\,\hat n\,dS$. ¦ **The force.** Pressure pushes inwards, so $\vec F=-\oiint p\,\hat n\,dS$.
. **Ubah menjadi fluks.** Ambil hasil kali titik dengan vektor tetap $\vec c$: $\vec c\cdot\oiint p\,\hat n\,dS$ adalah fluks dari medan $p\,\vec c$, dan $\nabla\cdot(p\,\vec c)=\vec c\cdot\nabla p$. Ini benar untuk setiap $\vec c$, jadi $\vec F=-\iiint\nabla p\,dV$. ¦ **Turn it into a flux.** Take the dot product with a constant vector $\vec c$: $\vec c\cdot\oiint p\,\hat n\,dS$ is the flux of the field $p\,\vec c$, and $\nabla\cdot(p\,\vec c)=\vec c\cdot\nabla p$. This holds for every $\vec c$, so $\vec F=-\iiint\nabla p\,dV$.
. **Hasilnya.** $\nabla p=(0,0,-\rho g)$ konstan, jadi $\vec F=\rho gV\hat k$: berat air dengan volume $V$, ke atas. $\blacksquare$ ¦ **The result.** $\nabla p=(0,0,-\rho g)$ is constant, so $\vec F=\rho gV\hat k$: the weight of the water with the volume $V$, upwards. $\blacksquare$
}
{ **Hanya ada satu potensial.** Dua fungsi $u_1$ dan $u_2$ memenuhi persamaan Laplace $\nabla^2u=u_{xx}+u_{yy}+u_{zz}=0$ di dalam $D$, dan nilainya sama di permukaannya. Buktikan bahwa keduanya sama di mana-mana. ¦ **There is only one potential.** Two functions $u_1$ and $u_2$ satisfy Laplace’s equation $\nabla^2u=u_{xx}+u_{yy}+u_{zz}=0$ inside $D$, and agree on its surface. Prove that they are equal everywhere.
. **Lihat selisihnya.** $w=u_1-u_2$ memenuhi $\nabla^2w=0$, dan $w=0$ di permukaan. Aturan hasil kali memberi $\nabla\cdot(w\nabla w)=|\nabla w|^2+w\nabla^2w=|\nabla w|^2$. Jadi ¦ **Look at the difference.** $w=u_1-u_2$ satisfies $\nabla^2w=0$, and $w=0$ on the surface. The product rule gives $\nabla\cdot(w\nabla w)=|\nabla w|^2+w\nabla^2w=|\nabla w|^2$. So
= \iiint|\nabla w|^2\,dV=\oiint w\,\nabla w\cdot\hat n\,dS=0
. **Kesimpulannya.** Integran yang tidak pernah negatif punya integral nol, jadi $\nabla w=0$. $w$ konstan, dan nol di permukaan, jadi nol di mana-mana. $\blacksquare$ ¦ **The conclusion.** An integrand that is never negative has a zero integral, so $\nabla w=0$. $w$ is constant, and zero on the surface, so zero everywhere. $\blacksquare$
. Karena itu menebak itu sah di elektrostatika: kalau tebakanmu memenuhi persamaannya dan cocok di permukaan konduktor, itulah jawabannya. ¦ That is why guessing is legitimate in electrostatics: if your guess satisfies the equation and fits on the surface of the conductors, it is the answer.
}
? Berapa divergensi dari $(xy,yz,zx)$? ¦ What is the divergence of $(xy,yz,zx)$?
+ $x+y+z$
- $xyz$
- 3
- $(y,z,x)$
^ $\frac\partial{\partial x}(xy)+\frac\partial{\partial y}(yz)+\frac\partial{\partial z}(zx)=y+z+x$. Divergensi selalu sebuah bilangan di setiap titik, bukan vektor. ¦ $\frac\partial{\partial x}(xy)+\frac\partial{\partial y}(yz)+\frac\partial{\partial z}(zx)=y+z+x$. A divergence is always a number at each point, not a vector.
? Berapa fluks $\vec F=(x,y,z)$ yang keluar dari kubus dengan rusuk 1, di mana pun letaknya? ¦ What is the flux of $\vec F=(x,y,z)$ out of a cube with edge 1, wherever it is placed?
+ 3
- 1
- 6
- Itu bergantung pada letak kubusnya ¦ That depends on where the cube is
^ Divergensinya 3 di mana-mana, dan volumenya 1. ¦ The divergence is 3 everywhere, and the volume is 1.
? Berapa fluks sebuah medan yang **konstan** lewat permukaan tertutup? ¦ What is the flux of a **constant** field through a closed surface?
+ 0
- $|\vec F|$ kali luas permukaannya ¦ $|\vec F|$ times the area of the surface
- $|\vec F|$ kali volumenya ¦ $|\vec F|$ times the volume
- $4\pi$
^ Divergensinya nol: yang masuk di satu sisi keluar di sisi yang lain. ¦ The divergence is zero: what enters on one side leaves on the other.
? Sebuah muatan titik ada tepat di pusat sebuah kubus. Berapa bagian fluksnya yang lewat satu muka? ¦ A point charge is exactly at the centre of a cube. What share of its flux passes through one face?
+ $\frac16$
- $\frac14$
- $\frac18$
- $\frac12$
^ Keenam mukanya terletak dengan cara yang sama terhadap muatannya, jadi bagiannya sama besar. ¦ The six faces are placed in the same way with respect to the charge, so they get equal shares.
? Sebuah muatan titik ada di **sudut** sebuah kubus. Berapa bagian fluksnya yang lewat kubus itu? ¦ A point charge is at a **corner** of a cube. What share of its flux passes through that cube?
+ $\frac18$
- $\frac16$
- $\frac1{24}$
- 0
^ Delapan kubus seperti itu bersama-sama mengelilingi muatannya. Tiga muka yang bertemu di sudut itu tidak ditembus, jadi setiap muka yang lain mendapat $\frac1{24}$. ¦ Eight such cubes together surround the charge. The three faces meeting at that corner are not crossed, so each of the others gets $\frac1{24}$.
? Untuk medan magnet selalu berlaku $\nabla\cdot\vec B=0$. Apa artinya? ¦ For the magnetic field $\nabla\cdot\vec B=0$ always holds. What does this mean?
+ Muatan magnet tidak ada ¦ There are no magnetic charges
- $\vec B$ konstan ¦ $\vec B$ is constant
- $\vec B$ konservatif ¦ $\vec B$ is conservative
- Tidak ada arus listrik ¦ There are no electric currents
^ Tidak ada titik tempat garis medannya bermula atau berakhir. Garis-garis itu selalu tertutup. ¦ There is no point where the field lines begin or end. These lines always close on themselves.
`),

lesson('mv-stokes', 'mv-medan', 'Teorema Stokes dan persamaan Maxwell ¦ Stokes\' theorem and Maxwell\'s equations', 'Bab ini memperluas teorema Green ke permukaan yang melengkung di ruang. Dengan teorema itu hukum-hukum listrik dan magnet, yang ditulis dengan integral, menjadi persamaan di setiap titik. ¦ This chapter extends Green’s theorem to curved surfaces in space. With it the laws of electricity and magnetism, written with integrals, become equations at every point.', String.raw`
. [Teorema Green](#/math/lessons/mv-green) menghubungkan putaran di tepi sebuah daerah datar dengan pusaran-pusaran di dalamnya. Tetapi banyak permukaan tidak datar. Sebuah gelembung sabun yang masih melekat pada cincin kawatnya melengkung, dan kita ingin tahu apakah teorema itu masih benar untuknya. ¦ [Green’s theorem](#/math/lessons/mv-green) links the circulation along the edge of a flat region with the whirls inside. But many surfaces are not flat. A soap bubble still attached to its wire ring is curved, and we want to know whether the theorem is still true for it.
. Di ruang sebuah roda dayung bisa dipasang dengan sumbu ke arah mana pun, jadi putarannya sebuah vektor. ¦ In space a paddle wheel can be mounted with its axis in any direction, so the rotation is a vector.
: Curl ¦ Curl vector :: untuk $\vec F=(P,Q,R)$ vektor $\nabla\times\vec F=(R_y-Q_z,\ P_z-R_x,\ Q_x-P_y)$. Arahnya sumbu tempat roda dayung kecil berputar paling cepat, dan besarnya dua kali kecepatan sudutnya. Komponen ketiganya adalah curl dua dimensi dari teorema Green. ¦ for $\vec F=(P,Q,R)$ the vector $\nabla\times\vec F=(R_y-Q_z,\ P_z-R_x,\ Q_x-P_y)$. Its direction is the axis on which a tiny paddle wheel turns fastest, and its size is twice the angular speed. Its third component is the two-dimensional curl of Green’s theorem.
. Rumus itu mudah diingat sebagai hasil kali silang dengan "vektor" $\nabla=(\partial_x,\partial_y,\partial_z)$, di mana $\partial_x$ berarti "turunkan terhadap $x$": ¦ The formula is easy to remember as a cross product with the "vector" $\nabla=(\partial_x,\partial_y,\partial_z)$, where $\partial_x$ means "differentiate with respect to $x$":
= \nabla\times\vec F=\begin{vmatrix}\hat i&\hat j&\hat k\\\partial_x&\partial_y&\partial_z\\P&Q&R\end{vmatrix}
# Teorema Stokes ¦ Stokes' theorem
. Kita membagi permukaannya lagi menjadi petak-petak kecil. Sirkulasi mengelilingi satu petak adalah bagian dari curl yang tegak lurus pada petak itu, kali luasnya. Sisi-sisi di dalam saling menghapus, dan tepi luarnya tersisa. ¦ We divide the surface into small patches again. The circulation round one patch is the part of the curl perpendicular to that patch, times its area. The inner sides cancel, and the outer edge remains.
{! (Teorema Stokes) $\oint_C\vec F\cdot d\vec r=\iint_S(\nabla\times\vec F)\cdot\hat n\,dS$ untuk permukaan $S$ mana pun dengan tepi $C$. Arahnya menurut tangan kanan: kalau jari-jarinya mengikuti $C$, ibu jarinya searah $\hat n$. ¦ (Stokes’ theorem) $\oint_C\vec F\cdot d\vec r=\iint_S(\nabla\times\vec F)\cdot\hat n\,dS$ for any surface $S$ with the edge $C$. The directions follow the right hand: if the fingers follow $C$, the thumb points along $\hat n$.
. **Asumsi:** $\vec F$ mulus di $S$, dan $S$ punya dua sisi yang bisa dibedakan. Kita membuktikannya untuk permukaan $z=h(x,y)$ di atas daerah datar $A$. ¦ **Assumption:** $\vec F$ is smooth on $S$, and $S$ has two distinct sides. We prove it for a surface $z=h(x,y)$ above a flat region $A$.
. **Langkah 1: turunkan ke bidang.** Di permukaan itu $dz=h_x\,dx+h_y\,dy$. Jadi integral garisnya menjadi integral mengelilingi $A$, dengan semua fungsi dihitung di $z=h(x,y)$: ¦ **Step 1: bring it down to the plane.** On that surface $dz=h_x\,dx+h_y\,dy$. So the line integral becomes an integral round $A$, with all functions taken at $z=h(x,y)$:
= \oint_CP\,dx+Q\,dy+R\,dz=\oint_{\partial A}(P+Rh_x)\,dx+(Q+Rh_y)\,dy
. Lambang $\partial A$ berarti tepi dari $A$. ¦ The symbol $\partial A$ means the edge of $A$.
. **Langkah 2: teorema Green.** Turunkan dengan aturan rantai, karena $P$, $Q$ dan $R$ bergantung pada $x$ secara langsung dan lewat $z=h$. Suku dengan $h_{xy}$ dan dengan $R_zh_xh_y$ saling menghapus. Yang tersisa ¦ **Step 2: Green’s theorem.** Differentiate with the chain rule, because $P$, $Q$ and $R$ depend on $x$ directly and through $z=h$. The terms with $h_{xy}$ and with $R_zh_xh_y$ cancel. What remains is
= (Q_x-P_y)+(Q_z-R_y)h_x+(R_x-P_z)h_y
. **Langkah 3: kenali fluksnya.** Itu tepat $(\nabla\times\vec F)\cdot(-h_x,-h_y,1)$, dan $(-h_x,-h_y,1)\,dx\,dy=\hat n\,dS$. $\blacksquare$ ¦ **Step 3: recognise the flux.** That is exactly $(\nabla\times\vec F)\cdot(-h_x,-h_y,1)$, and $(-h_x,-h_y,1)\,dx\,dy=\hat n\,dS$. $\blacksquare$
. **Artinya.** Hanya tepinya yang penting. Semua permukaan dengan tepi yang sama, datar atau menggembung, ditembus oleh fluks curl yang sama. ¦ **What it means.** Only the edge matters. All surfaces with the same edge, flat or bulging, are crossed by the same flux of the curl.
. **Batas berlakunya:** pita Möbius (selembar pita yang dipuntir setengah putaran lalu disambung) hanya punya satu sisi. Di sana $\hat n$ tidak bisa dipilih secara konsisten, dan teoremanya gagal. ¦ **Where it stops:** a Möbius band (a strip given half a twist and joined) has only one side. There $\hat n$ cannot be chosen consistently, and the theorem fails.
}
{= Hitung $\oint\vec F\cdot d\vec r$ untuk $\vec F=(-y^3,x^3,z)$ mengelilingi lingkaran $x^2+y^2=1$ di tinggi $z=5$, secara langsung dan dengan Stokes. ¦ Compute $\oint\vec F\cdot d\vec r$ for $\vec F=(-y^3,x^3,z)$ round the circle $x^2+y^2=1$ at the height $z=5$, directly and with Stokes.
. **Langsung.** Dengan $x=\cos t$, $y=\sin t$ dan $dz=0$ didapat $\int_0^{2\pi}(\sin^4t+\cos^4t)\,dt=2\pi\cdot\frac34=\frac{3\pi}2$. ¦ **Directly.** With $x=\cos t$, $y=\sin t$ and $dz=0$ we get $\int_0^{2\pi}(\sin^4t+\cos^4t)\,dt=2\pi\cdot\frac34=\frac{3\pi}2$.
. **Dengan Stokes.** Curl-nya $(0,0,3x^2+3y^2)$. Fluks lewat cakram datarnya $2\pi\int_0^13r^2\cdot r\,dr=\frac{3\pi}2$. Sebuah mangkuk dengan tepi yang sama memberi hasil yang sama. ¦ **With Stokes.** The curl is $(0,0,3x^2+3y^2)$. The flux through the flat disc is $2\pi\int_0^13r^2\cdot r\,dr=\frac{3\pi}2$. A bowl with the same edge gives the same result.
}
# Dua identitas ¦ Two identities
. Kita sekarang punya tiga turunan: gradien (dari fungsi ke vektor), curl (dari vektor ke vektor) dan divergensi (dari vektor ke fungsi). Dua di antaranya, dilakukan berturut-turut, selalu memberi nol. ¦ We now have three derivatives: the gradient (from a function to a vector), the curl (from a vector to a vector) and the divergence (from a vector to a function). Two of them in a row always give zero.
{! $\nabla\times(\nabla f)=0$ dan $\nabla\cdot(\nabla\times\vec F)=0$ untuk semua $f$ dan $\vec F$ yang mulus. ¦ $\nabla\times(\nabla f)=0$ and $\nabla\cdot(\nabla\times\vec F)=0$ for all smooth $f$ and $\vec F$.
. **Asumsi:** semua turunan kedua kontinu, jadi urutannya boleh ditukar ([teorema Clairaut](#/math/lessons/mv-parsial)). ¦ **Assumption:** all second derivatives are continuous, so their order may be swapped ([Clairaut’s theorem](#/math/lessons/mv-parsial)).
. **Langkah 1: yang pertama.** Komponen pertama dari $\nabla\times\nabla f$ adalah $f_{zy}-f_{yz}=0$, dan kedua yang lain sama. ¦ **Step 1: the first.** The first component of $\nabla\times\nabla f$ is $f_{zy}-f_{yz}=0$, and the other two are alike.
. **Langkah 2: yang kedua.** $(R_{yx}-Q_{zx})+(P_{zy}-R_{xy})+(Q_{xz}-P_{yz})$. Keenam sukunya saling menghapus berpasangan. $\blacksquare$ ¦ **Step 2: the second.** $(R_{yx}-Q_{zx})+(P_{zy}-R_{xy})+(Q_{xz}-P_{yz})$. Its six terms cancel in pairs. $\blacksquare$
. **Artinya.** Medan konservatif tidak berpusar, dan sebuah curl tidak punya sumber. Dari sisi geometri: tepi sebuah permukaan adalah kurva tertutup, dan kurva tertutup tidak punya tepi. ¦ **What it means.** A conservative field has no whirls, and a curl has no sources. Geometrically: the edge of a surface is a closed curve, and a closed curve has no edge.
. **Batas berlakunya:** kebalikannya membutuhkan ruang tanpa lubang. Hanya di sana curl nol menjamin adanya potensial $f$, dan divergensi nol menjamin adanya **potensial vektor** $\vec A$ dengan $\vec B=\nabla\times\vec A$. ¦ **Where it stops:** the converses need a space without holes. Only there does zero curl guarantee a potential $f$, and zero divergence a **vector potential** $\vec A$ with $\vec B=\nabla\times\vec A$.
}
# Maxwell: dari integral ke titik ¦ Maxwell: from integrals to points
. Hukum-hukum listrik dan magnet ditemukan lewat percobaan dengan kumparan dan permukaan, jadi mereka ditulis dengan integral. Hukum [Faraday](#/physics/lessons/em-faraday), misalnya, mengatakan bahwa fluks magnet yang berubah menghasilkan tegangan di sekelilingnya: ¦ The laws of electricity and magnetism were found in experiments with coils and surfaces, so they are written with integrals. [Faraday’s](#/physics/lessons/em-faraday) law, for example, says that a changing magnetic flux creates a voltage around it:
= \oint_C\vec E\cdot d\vec r=-\frac d{dt}\iint_S\vec B\cdot\hat n\,dS
. Dengan Stokes ruas kirinya menjadi integral di permukaan yang sama. Jadi $\iint_S\left(\nabla\times\vec E+\frac{\partial\vec B}{\partial t}\right)\cdot\hat n\,dS=0$ untuk **setiap** permukaan $S$, sekecil apa pun. Itu hanya mungkin kalau isinya nol di setiap titik. ¦ With Stokes the left side becomes an integral over the same surface. So $\iint_S\left(\nabla\times\vec E+\frac{\partial\vec B}{\partial t}\right)\cdot\hat n\,dS=0$ for **every** surface $S$, however small. That is only possible if the contents are zero at every point.
. Keempat hukumnya bisa diterjemahkan seperti ini. $\vec E$ dan $\vec B$ medan listrik dan magnet, $\rho$ muatan per volume, $\vec J$ arus per luas, $Q$ dan $I$ muatan dan arus total, $\Phi_B$ dan $\Phi_E$ kedua fluksnya, dan titik di atas huruf berarti turunan terhadap waktu. $\varepsilon_0$ dan $\mu_0$ adalah dua tetapan alam. ¦ All four laws can be translated like this. $\vec E$ and $\vec B$ are the electric and magnetic fields, $\rho$ the charge per volume, $\vec J$ the current per area, $Q$ and $I$ the total charge and current, $\Phi_B$ and $\Phi_E$ the two fluxes, and a dot above a letter means the derivative with respect to time. $\varepsilon_0$ and $\mu_0$ are two constants of nature.
| Dengan integral ¦ With integrals | Teorema ¦ Theorem | Di satu titik ¦ At a point |
| $\oiint\vec E\cdot\hat n\,dS=\frac Q{\varepsilon_0}$ | Divergensi ¦ Divergence | $\nabla\cdot\vec E=\frac\rho{\varepsilon_0}$ |
| $\oiint\vec B\cdot\hat n\,dS=0$ | Divergensi ¦ Divergence | $\nabla\cdot\vec B=0$ |
| $\oint\vec E\cdot d\vec r=-\dot\Phi_B$ | Stokes | $\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}$ |
| $\oint\vec B\cdot d\vec r=\mu_0(I+\varepsilon_0\dot\Phi_E)$ | Stokes | $\nabla\times\vec B=\mu_0\vec J+\mu_0\varepsilon_0\frac{\partial\vec E}{\partial t}$ |
. Cara keempat hukum ini ditemukan dan dipakai dijelaskan di bab [persamaan Maxwell](#/physics/lessons/em-maxwell). ¦ How these four laws were found and used is explained in the chapter on [Maxwell’s equations](#/physics/lessons/em-maxwell).
{= Sebuah kawat panjang berjari-jari $a$ membawa arus dengan rapat $J$ yang merata. Cari medan magnetnya di dalam dan di luar kawat, dalam keadaan yang tidak berubah dengan waktu. ¦ A long wire of radius $a$ carries a current of uniform density $J$. Find its magnetic field inside and outside the wire, in a state that does not change with time.
. **Di dalam.** Karena simetris, $\vec B$ mengelilingi sumbunya dengan besar $B(r)$. Untuk lingkaran berjari-jari $r<a$, Stokes memberi $2\pi rB=\mu_0J\cdot\pi r^2$, jadi $B=\frac{\mu_0Jr}2$. ¦ **Inside.** By symmetry $\vec B$ runs around the axis with the size $B(r)$. For a circle of radius $r<a$, Stokes gives $2\pi rB=\mu_0J\cdot\pi r^2$, so $B=\frac{\mu_0Jr}2$.
. **Di luar.** Arus di dalam lingkarannya sekarang selalu $I=J\pi a^2$, jadi $B=\frac{\mu_0I}{2\pi r}$. ¦ **Outside.** The current inside the circle is now always $I=J\pi a^2$, so $B=\frac{\mu_0I}{2\pi r}$.
. **Periksa curl-nya.** Untuk medan yang berputar seperti ini curl-nya $\frac1r\frac d{dr}(rB)$. Di dalam itu $\mu_0J$, dan di luar 0, seperti seharusnya. ¦ **Check the curl.** For a field going round like this the curl is $\frac1r\frac d{dr}(rB)$. Inside this is $\mu_0J$, and outside 0, as it should be.
}
# Ringkasan ¦ Summary
| Teorema ¦ Theorem | Di tepi ¦ On the edge | Di dalam ¦ Inside |
| Gradien ¦ Gradient | $f(B)-f(A)$ | $\int_C\nabla f\cdot d\vec r$ |
| Stokes (dan Green) ¦ Stokes (and Green) | $\oint_C\vec F\cdot d\vec r$ | $\iint_S(\nabla\times\vec F)\cdot\hat n\,dS$ |
| Divergensi ¦ Divergence theorem | $\oiint_S\vec F\cdot\hat n\,dS$ | $\iiint_D\nabla\cdot\vec F\,dV$ |
. Ketiganya mengatakan hal yang sama: jumlah sebuah turunan di dalam sama dengan nilai di tepinya. ¦ All three say the same thing: the sum of a derivative inside equals the values on the edge.
# Tantangan ¦ Challenges
{ **Suku yang ditambahkan Maxwell.** Mengapa Maxwell harus menambahkan suku $\mu_0\varepsilon_0\frac{\partial\vec E}{\partial t}$? Buktikan bahwa $\nabla\times\vec B=\mu_0\vec J$ saja bertentangan dengan [kekekalan muatan](#/math/lessons/mv-divergensi), $\nabla\cdot\vec J=-\frac{\partial\rho}{\partial t}$. ¦ **The term Maxwell added.** Why did Maxwell have to add the term $\mu_0\varepsilon_0\frac{\partial\vec E}{\partial t}$? Prove that $\nabla\times\vec B=\mu_0\vec J$ alone contradicts the [conservation of charge](#/math/lessons/mv-divergensi), $\nabla\cdot\vec J=-\frac{\partial\rho}{\partial t}$.
. **Pertentangannya.** Ambil divergensi kedua ruas. Ruas kiri selalu nol, jadi harus berlaku $\nabla\cdot\vec J=0$. Itu salah setiap kali muatannya menumpuk, misalnya di keping sebuah kapasitor. ¦ **The contradiction.** Take the divergence of both sides. The left is always zero, so $\nabla\cdot\vec J=0$ would have to hold. That is false whenever charge piles up, for example on the plate of a capacitor.
. **Perbaikannya.** Dari $\rho=\varepsilon_0\nabla\cdot\vec E$ didapat $\nabla\cdot\left(\varepsilon_0\frac{\partial\vec E}{\partial t}\right)=\frac{\partial\rho}{\partial t}$. Dengan suku itu divergensi ruas kanannya tepat nol. $\blacksquare$ ¦ **The repair.** From $\rho=\varepsilon_0\nabla\cdot\vec E$ we get $\nabla\cdot\left(\varepsilon_0\frac{\partial\vec E}{\partial t}\right)=\frac{\partial\rho}{\partial t}$. With that term the divergence of the right side is exactly zero. $\blacksquare$
}
{ **Kelajuan cahaya dari dua tetapan.** Turunkan dari persamaan Maxwell di ruang kosong ($\rho=0$, $\vec J=0$) sebuah persamaan gelombang untuk $\vec E$, dan cari kelajuannya. ¦ **The speed of light from two constants.** Derive from Maxwell’s equations in empty space ($\rho=0$, $\vec J=0$) a wave equation for $\vec E$, and find its speed.
. **Curl dari curl.** Rumus $\vec a\times(\vec b\times\vec c)=\vec b(\vec a\cdot\vec c)-\vec c(\vec a\cdot\vec b)$ dengan $\nabla$ memberi $\nabla\times(\nabla\times\vec E)=\nabla(\nabla\cdot\vec E)-\nabla^2\vec E$. Di ruang kosong suku pertamanya nol. ¦ **The curl of the curl.** The formula $\vec a\times(\vec b\times\vec c)=\vec b(\vec a\cdot\vec c)-\vec c(\vec a\cdot\vec b)$ with $\nabla$ gives $\nabla\times(\nabla\times\vec E)=\nabla(\nabla\cdot\vec E)-\nabla^2\vec E$. In empty space the first term is zero.
. **Ruas yang lain.** $\nabla\times(\nabla\times\vec E)=-\frac\partial{\partial t}(\nabla\times\vec B)=-\mu_0\varepsilon_0\frac{\partial^2\vec E}{\partial t^2}$. Jadi $\frac{\partial^2\vec E}{\partial t^2}=\frac1{\mu_0\varepsilon_0}\nabla^2\vec E$, sebuah persamaan gelombang dengan kelajuan $c=\frac1{\sqrt{\mu_0\varepsilon_0}}$. $\blacksquare$ ¦ **The other side.** $\nabla\times(\nabla\times\vec E)=-\frac\partial{\partial t}(\nabla\times\vec B)=-\mu_0\varepsilon_0\frac{\partial^2\vec E}{\partial t^2}$. So $\frac{\partial^2\vec E}{\partial t^2}=\frac1{\mu_0\varepsilon_0}\nabla^2\vec E$, a wave equation with the speed $c=\frac1{\sqrt{\mu_0\varepsilon_0}}$. $\blacksquare$
. **Angkanya.** Dengan $\mu_0=4\pi\cdot10^{-7}$ dan $\varepsilon_0=8.854\cdot10^{-12}$ dalam satuan SI hasilnya $2.998\cdot10^8$ m/s. Dua bilangan yang diukur di meja laboratorium listrik memberi kelajuan cahaya. ¦ **The number.** With $\mu_0=4\pi\cdot10^{-7}$ and $\varepsilon_0=8.854\cdot10^{-12}$ in SI units the result is $2.998\cdot10^8$ m/s. Two numbers measured on an electrical bench give the speed of light.
}
{ **Permukaan yang aneh.** Hitung $\iint_S(\nabla\times\vec F)\cdot\hat n\,dS$ untuk $\vec F=(y,-x,e^{xz})$ di permukaan $z=(1-x^2-y^2)(2+\sin5x)$, $z\ge0$, dengan $\hat n$ ke atas. ¦ **An odd surface.** Compute $\iint_S(\nabla\times\vec F)\cdot\hat n\,dS$ for $\vec F=(y,-x,e^{xz})$ over the surface $z=(1-x^2-y^2)(2+\sin5x)$, $z\ge0$, with $\hat n$ upwards.
. **Lihat tepinya.** Faktor $2+\sin5x$ selalu positif, jadi $z=0$ hanya di lingkaran satuan. Itulah tepinya. ¦ **Look at the edge.** The factor $2+\sin5x$ is always positive, so $z=0$ only on the unit circle. That is the edge.
. **Hitung sirkulasinya.** Di sana $dz=0$, jadi $\oint y\,dx-x\,dy=-2\cdot\pi=-2\pi$. Bentuk gundukannya tidak penting. ¦ **Compute the circulation.** There $dz=0$, so $\oint y\,dx-x\,dy=-2\cdot\pi=-2\pi$. The shape of the bump does not matter.
}
? Berapa curl dari $(yz,xz,xy)$? ¦ What is the curl of $(yz,xz,xy)$?
+ $\vec0$
- $(x,y,z)$
- $(2x,2y,2z)$
- $x+y+z$
^ Medan ini adalah $\nabla(xyz)$, dan curl dari sebuah gradien selalu nol. ¦ This field is $\nabla(xyz)$, and the curl of a gradient is always zero.
? Berapa $\iint(\nabla\times\vec F)\cdot\hat n\,dS$ di permukaan yang **tertutup**? ¦ What is $\iint(\nabla\times\vec F)\cdot\hat n\,dS$ over a **closed** surface?
+ 0
- $\iiint\nabla\cdot\vec F\,dV$
- $4\pi$
- $2\pi$
^ Permukaan tertutup tidak punya tepi. Teorema divergensi mengatakan hal yang sama, karena divergensi sebuah curl nol. ¦ A closed surface has no edge. The divergence theorem says the same, because the divergence of a curl is zero.
? Sebuah benda tegar berputar dengan kecepatan sudut $\vec\omega$, jadi $\vec v=\vec\omega\times\vec r$. Berapa $\nabla\times\vec v$? ¦ A rigid body rotates with the angular velocity $\vec\omega$, so $\vec v=\vec\omega\times\vec r$. What is $\nabla\times\vec v$?
+ $2\vec\omega$
- $\vec\omega$
- 0
- $\omega^2\vec r$
^ Dengan $\vec\omega=(0,0,\omega)$ didapat $\vec v=(-\omega y,\omega x,0)$, dengan curl $(0,0,2\omega)$. Dari sinilah "dua kali kecepatan sudut" berasal. ¦ With $\vec\omega=(0,0,\omega)$ we get $\vec v=(-\omega y,\omega x,0)$, whose curl is $(0,0,2\omega)$. This is where "twice the angular speed" comes from.
? Tulisan mana yang tidak punya arti? ¦ Which expression has no meaning?
+ $\nabla\times(\nabla\cdot\vec F)$
- $\nabla(\nabla\cdot\vec F)$
- $\nabla\cdot(\nabla\times\vec F)$
- $\nabla\cdot(\nabla f)$
^ Divergensi memberi sebuah bilangan di setiap titik, padahal curl membutuhkan sebuah medan vektor. ¦ A divergence gives a number at each point, while a curl needs a vector field.
? Dua permukaan punya tepi yang sama, dengan arah yang sama. Bagaimana fluks $\nabla\times\vec F$ lewat keduanya? ¦ Two surfaces have the same edge, with the same direction. How do the fluxes of $\nabla\times\vec F$ through them compare?
+ Keduanya sama ¦ They are equal
- Sebanding dengan luasnya ¦ They are proportional to the areas
- Keduanya berlawanan tanda ¦ They have opposite signs
- Keduanya tidak berhubungan ¦ They are unrelated
^ Menurut Stokes keduanya sama dengan $\oint_C\vec F\cdot d\vec r$. ¦ By Stokes both equal $\oint_C\vec F\cdot d\vec r$.
? Di suatu tempat $\nabla\times\vec E\ne0$. Apa artinya untuk tegangan antara dua titik di sana? ¦ Somewhere $\nabla\times\vec E\ne0$. What does this mean for the voltage between two points there?
+ Tegangannya bergantung pada jalan yang diambil ¦ The voltage depends on the path taken
- Tegangannya selalu nol ¦ The voltage is always zero
- Tegangannya sama untuk semua jalan ¦ The voltage is the same for all paths
- Tegangannya tak hingga ¦ The voltage is infinite
^ $\vec E$ tidak lagi konservatif. Karena itu hukum tegangan Kirchhoff gagal di dekat fluks magnet yang berubah, seperti di dalam trafo. ¦ $\vec E$ is no longer conservative. That is why Kirchhoff’s voltage law fails near a changing magnetic flux, as in a transformer.
`),
];
