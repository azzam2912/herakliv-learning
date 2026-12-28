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
lesson('mv-lipat-tiga', 'mv-medan', 'Integral lipat tiga ¦ Triple integrals', 'Volume, massa, momen inersia. Silinder untuk kawat dan kabel, bola untuk atom dan planet. ¦ Volume, mass, moments of inertia. Cylinders for wires and cables, spheres for atoms and planets.', String.raw`
. $\iiint_Df\,dV$ dihitung tiga kali berturut-turut. Pekerjaan utamanya memilih koordinat, dan itu ditentukan oleh **bentuk daerahnya**, bukan oleh $f$. ¦ $\iiint_Df\,dV$ is computed three times in turn. The main work is choosing coordinates, and that is decided by the **shape of the region**, not by $f$.
# Elemen volume ¦ Volume elements
{! Silinder: $dV=r\,dr\,d\theta\,dz$. Bola: $dV=\rho^2\sin\phi\,d\rho\,d\phi\,d\theta$, dengan $\phi$ sudut dari sumbu $z$. ¦ Cylindrical: $dV=r\,dr\,d\theta\,dz$. Spherical: $dV=\rho^2\sin\phi\,d\rho\,d\phi\,d\theta$, with $\phi$ the angle from the $z$ axis.
. **Asumsi:** $x=\rho\sin\phi\cos\theta$, $y=\rho\sin\phi\sin\theta$, $z=\rho\cos\phi$. ¦ **Assumption:** $x=\rho\sin\phi\cos\theta$, $y=\rho\sin\phi\sin\theta$, $z=\rho\cos\phi$.
. Ketiga turunan parsial $\vec r$ saling tegak lurus dengan panjang $1$, $\rho$, dan $\rho\sin\phi$. Kotak kecilnya berusuk $d\rho$, $\rho\,d\phi$, $\rho\sin\phi\,d\theta$, dan volumenya hasil kali ketiganya, yaitu determinan Jacobi. $\blacksquare$ ¦ The three partial derivatives of $\vec r$ are perpendicular with lengths $1$, $\rho$ and $\rho\sin\phi$. The small box has edges $d\rho$, $\rho\,d\phi$, $\rho\sin\phi\,d\theta$, and its volume is their product, the Jacobian determinant. $\blacksquare$
. **Batas berlakunya:** buku fisika sering menukar huruf $\theta$ dan $\phi$. Periksa gambarnya dulu: $\sin$ selalu dari sudut terhadap sumbu $z$. ¦ **Where it stops:** physics books often swap the letters $\theta$ and $\phi$. Check the picture first: the $\sin$ always belongs to the angle from the $z$ axis.
}
{= Volume dan pusat massa "es krim": di dalam bola $\rho\le R$, di atas kerucut $\phi=60°$. ¦ Volume and centroid of the "ice cream": inside the ball $\rho\le R$, above the cone $\phi=60°$.
. $V=2\pi\cdot\frac{R^3}3(1-\cos60°)=\frac{\pi R^3}3$. $\iiint z\,dV=2\pi\cdot\frac{R^4}4\cdot\frac{\sin^260°}2=\frac{3\pi R^4}{16}$. $\bar z=\frac{9}{16}R$. ¦ $V=2\pi\cdot\frac{R^3}3(1-\cos60°)=\frac{\pi R^3}3$. $\iiint z\,dV=2\pi\cdot\frac{R^4}4\cdot\frac{\sin^260°}2=\frac{3\pi R^4}{16}$. $\bar z=\frac{9}{16}R$.
}
# Massa, muatan, inersia ¦ Mass, charge, inertia
{= Momen inersia bola pejal bermassa $M$ berjari-jari $R$? Pakai simetri, bukan integral yang sulit. ¦ The moment of inertia of a solid ball of mass $M$, radius $R$? Use symmetry, not a hard integral.
. $I_z=\iiint(x^2+y^2)dm=\frac23\iiint\rho^2dm$, karena $\iiint x^2=\iiint y^2=\iiint z^2$. ¦ $I_z=\iiint(x^2+y^2)dm=\frac23\iiint\rho^2dm$, because $\iiint x^2=\iiint y^2=\iiint z^2$.
= I=\frac23\cdot\frac{3M}{4\pi R^3}\int_0^R\rho^2\cdot4\pi\rho^2d\rho=\frac25MR^2
}
{! (Teorema kulit Newton) Kulit bola seragam menarik benda di luar seolah semua massanya di pusat, dan nggak menarik benda di dalam. ¦ (Newton's shell theorem) A uniform spherical shell attracts outside bodies as if all its mass were at the centre, and does not attract bodies inside.
. **Asumsi:** hukum $\frac1{r^2}$ tepat, dan massanya merata di kulit. ¦ **Assumption:** an exact $\frac1{r^2}$ law, and mass spread evenly over the shell.
. Hitung potensialnya di jarak $s$ dari pusat. Cincin di sudut $\phi$ bermassa $\frac M2\sin\phi\,d\phi$ dan berjarak $q=\sqrt{R^2+s^2-2Rs\cos\phi}$. Karena $q\,dq=Rs\sin\phi\,d\phi$: ¦ Compute the potential at distance $s$ from the centre. The ring at angle $\phi$ has mass $\frac M2\sin\phi\,d\phi$ and distance $q=\sqrt{R^2+s^2-2Rs\cos\phi}$. Since $q\,dq=Rs\sin\phi\,d\phi$:
= U=-GM\int\frac{\sin\phi\,d\phi}{2q}=-\frac{GM}{2Rs}\int_{|R-s|}^{R+s}dq=\begin{cases}-\frac{GM}s&s>R\\-\frac{GM}R&s<R\end{cases}
. Di dalam potensialnya rata, jadi gayanya nol. $\blacksquare$ ¦ Inside the potential is flat, so the force is zero. $\blacksquare$
. **Batas berlakunya:** kulit yang nggak seragam, atau berbentuk kubus, menarik benda di dalamnya. Untuk muatan, sifat ini menguji hukum Coulomb: sampai sekarang pangkatnya 2 dengan ketelitian sekitar $10^{-16}$. ¦ **Where it stops:** an uneven shell, or a cubic one, does attract bodies inside. For charges this property tests Coulomb's law: so far the exponent is 2 to about $10^{-16}$.
}
# Tantangan ¦ Challenges
{ Volume bola di dimensi $n$: tunjukkan $V_n=\frac{2\pi}nV_{n-2}$ dan apa yang terjadi kalau $n$ besar. ¦ The volume of the unit ball in $n$ dimensions: show $V_n=\frac{2\pi}nV_{n-2}$, and what happens for large $n$.
. Potong dua koordinat dengan polar: $V_n=\int_0^{2\pi}\int_0^1V_{n-2}(1-r^2)^{(n-2)/2}r\,dr\,d\theta=2\pi V_{n-2}\cdot\frac1n$. $\blacksquare$ ¦ Slice two coordinates in polar form: $V_n=\int_0^{2\pi}\int_0^1V_{n-2}(1-r^2)^{(n-2)/2}r\,dr\,d\theta=2\pi V_{n-2}\cdot\frac1n$. $\blacksquare$
. $V_2=\pi,V_3=\frac43\pi$, paling besar $V_5=5.26$, lalu menuju nol. Di dimensi tinggi hampir seluruh kubus ada di sudut-sudutnya. ¦ $V_2=\pi,V_3=\frac43\pi$, the largest is $V_5=5.26$, and then it falls to zero. In high dimensions almost all of a cube is in its corners.
}
{ Awan elektron hidrogen $\rho=-\frac{e}{\pi a^3}e^{-2r/a}$. Periksa muatan totalnya, dan berapa bagian yang ada di dalam $r<a$. ¦ The electron cloud of hydrogen is $\rho=-\frac{e}{\pi a^3}e^{-2r/a}$. Check the total charge, and find the share inside $r<a$.
. $\frac{4\pi}{\pi a^3}\int_0^\infty r^2e^{-2r/a}dr=\frac4{a^3}\cdot\frac{2a^3}8=1$. ¦ $\frac{4\pi}{\pi a^3}\int_0^\infty r^2e^{-2r/a}dr=\frac4{a^3}\cdot\frac{2a^3}8=1$.
. Sampai $R$: $1-e^{-2R/a}\left(1+\frac{2R}a+\frac{2R^2}{a^2}\right)$. Di $R=a$: $1-5e^{-2}=32.3\%$. ¦ Up to $R$: $1-e^{-2R/a}\left(1+\frac{2R}a+\frac{2R^2}{a^2}\right)$. At $R=a$: $1-5e^{-2}=32.3\%$.
}
{ Bola pejal berputar cepat jadi agak pepat: elipsoida $\frac{x^2+y^2}{a^2}+\frac{z^2}{c^2}\le1$. Hitung $I_z$ tanpa integral baru. ¦ A fast-spinning ball flattens into the ellipsoid $\frac{x^2+y^2}{a^2}+\frac{z^2}{c^2}\le1$. Find $I_z$ without a new integral.
. Regangkan $x=au,y=av,z=cw$: massa jenis seragam tetap seragam, dan $\langle x^2\rangle=a^2\langle u^2\rangle=\frac{a^2}5$. $I_z=\frac25Ma^2$ dan $I_x=\frac15M(a^2+c^2)$. ¦ Stretch $x=au,y=av,z=cw$: uniform density stays uniform, and $\langle x^2\rangle=a^2\langle u^2\rangle=\frac{a^2}5$. $I_z=\frac25Ma^2$ and $I_x=\frac15M(a^2+c^2)$.
}
? $\iiint_{\rho\le1}\rho^2dV$?
+ $\frac{4\pi}5$
- $\frac{4\pi}3$
- $4\pi$
- $\frac\pi5$
^ $4\pi\int_0^1\rho^4d\rho$.
? Titik $(0,1,1)$ di koordinat bola $(\rho,\phi,\theta)$? ¦ The point $(0,1,1)$ in spherical $(\rho,\phi,\theta)$?
+ $(\sqrt2,45°,90°)$
- $(\sqrt2,90°,45°)$
- $(2,45°,90°)$
- $(\sqrt2,45°,0°)$
^ $\phi$ dari sumbu $z$. ¦ $\phi$ is from the $z$ axis.
? Volume di antara $z=x^2+y^2$ dan $z=4$? ¦ The volume between $z=x^2+y^2$ and $z=4$?
+ $8\pi$
- $16\pi$
- $4\pi$
- $\frac{32\pi}3$
^ $2\pi\int_0^2(4-r^2)r\,dr$: setengah tabungnya. ¦ $2\pi\int_0^2(4-r^2)r\,dr$: half of the cylinder.
? Volume tetrahedron di $x+y+z\le1$, kuadran pertama? ¦ The volume of the tetrahedron $x+y+z\le1$ in the first octant?
+ $\frac16$
- $\frac13$
- $\frac12$
- $\frac14$
^ $\frac1{3!}$.
? Luas permukaan bola antara $z=a$ dan $z=b$ (jari-jari $R$)? ¦ The area of a sphere of radius $R$ between $z=a$ and $z=b$?
+ $2\pi R(b-a)$
- $\pi(b^2-a^2)$
- $4\pi R^2$
- $2\pi(b-a)^2$
^ $R^2\sin\phi\,d\phi=-R\,dz$: hanya tebalnya yang penting (Archimedes). ¦ $R^2\sin\phi\,d\phi=-R\,dz$: only the thickness matters (Archimedes).
? Di dalam planet seragam, gaya gravitasi di jarak $r$ dari pusat? ¦ Inside a uniform planet, gravity at distance $r$ from the centre?
+ $\propto r$
- $\propto\frac1{r^2}$
- $\propto r^2$
- 0
^ Massa di dalam $\propto r^3$, dibagi $r^2$. ¦ The mass inside $\propto r^3$, over $r^2$.
`),

lesson('mv-divergensi', 'mv-medan', 'Fluks dan teorema divergensi ¦ Flux and the divergence theorem', 'Hitung yang keluar lewat permukaan dengan menjumlahkan sumber di dalamnya. Inilah hukum Gauss. ¦ Count what leaves through a surface by adding up the sources inside. This is Gauss\'s law.', String.raw`
. Fluks $\iint_S\vec F\cdot\hat n\,dS$ mengukur seberapa banyak medan menembus permukaan: liter per detik kalau $\vec F$ kecepatan air. Untuk permukaan $\vec r(u,v)$: $\hat n\,dS=\pm\vec r_u\times\vec r_v\,du\,dv$. Untuk $z=h(x,y)$: $(-h_x,-h_y,1)\,dx\,dy$ ke atas. ¦ The flux $\iint_S\vec F\cdot\hat n\,dS$ measures how much of a field passes through a surface: litres per second if $\vec F$ is the velocity of water. For a surface $\vec r(u,v)$: $\hat n\,dS=\pm\vec r_u\times\vec r_v\,du\,dv$. For $z=h(x,y)$: $(-h_x,-h_y,1)\,dx\,dy$ upwards.
# Teorema divergensi ¦ The divergence theorem
{! $\oiint_S\vec F\cdot\hat n\,dS=\iiint_D(P_x+Q_y+R_z)\,dV=\iiint_D\nabla\cdot\vec F\,dV$, dengan $S$ permukaan $D$ dan $\hat n$ ke luar. ¦ $\oiint_S\vec F\cdot\hat n\,dS=\iiint_D(P_x+Q_y+R_z)\,dV=\iiint_D\nabla\cdot\vec F\,dV$, with $S$ the surface of $D$ and $\hat n$ outward.
. **Asumsi:** $\vec F=(P,Q,R)$ punya turunan parsial kontinu di **seluruh** $D$. Bukti untuk $D$ yang sederhana ke ketiga arah. ¦ **Assumption:** $\vec F=(P,Q,R)$ has continuous partial derivatives on **all** of $D$. The proof is for a $D$ simple in all three directions.
. Lihat $R\hat k$ saja, dengan $D$ di antara $z=g(x,y)$ dan $z=h(x,y)$: $\iiint R_z\,dV=\iint[R(x,y,h)-R(x,y,g)]dx\,dy$. ¦ Look at $R\hat k$ alone, with $D$ between $z=g(x,y)$ and $z=h(x,y)$: $\iiint R_z\,dV=\iint[R(x,y,h)-R(x,y,g)]dx\,dy$.
. Di atap $\hat n\,dS$ berkomponen $z$ sebesar $+dx\,dy$, di lantai $-dx\,dy$, di dinding tegak nol. Itu persis fluks $R\hat k$. Ulangi untuk $P$ dan $Q$, lalu jumlahkan. $\blacksquare$ ¦ On the roof $\hat n\,dS$ has $z$ component $+dx\,dy$, on the floor $-dx\,dy$, on vertical walls zero. That is exactly the flux of $R\hat k$. Repeat for $P$ and $Q$ and add. $\blacksquare$
. **Batas berlakunya:** kalau medannya meledak di satu titik di dalam $D$ (muatan titik), lubangi dulu titik itu. ¦ **Where it stops:** if the field blows up at a point inside $D$ (a point charge), cut that point out first.
}
{= Fluks $\vec F=(x^3,y^3,z^3)$ keluar dari bola berjari-jari 2? ¦ The flux of $\vec F=(x^3,y^3,z^3)$ out of a ball of radius 2?
. $\nabla\cdot\vec F=3\rho^2$: $3\cdot4\pi\int_0^2\rho^4d\rho=\frac{12\pi\cdot32}5=\frac{384\pi}5=241$. ¦ $\nabla\cdot\vec F=3\rho^2$: $3\cdot4\pi\int_0^2\rho^4d\rho=\frac{12\pi\cdot32}5=\frac{384\pi}5=241$.
}
# Hukum Gauss ¦ Gauss's law
{! Untuk $\vec E=\frac{\vec r}{|\vec r|^3}$, fluks keluar dari permukaan tertutup apa pun adalah $4\pi$ kalau asal di dalamnya, dan 0 kalau di luar. ¦ For $\vec E=\frac{\vec r}{|\vec r|^3}$ the flux out of any closed surface is $4\pi$ if the origin is inside, and 0 if it is outside.
. **Asumsi:** permukaannya nggak melewati asal. ¦ **Assumption:** the surface does not pass through the origin.
. $\frac\partial{\partial x}\frac x{r^3}=\frac1{r^3}-\frac{3x^2}{r^5}$. Jumlah ketiganya $\frac3{r^3}-\frac{3r^2}{r^5}=0$ di luar asal. Kalau asal di luar $S$: fluksnya 0. ¦ $\frac\partial{\partial x}\frac x{r^3}=\frac1{r^3}-\frac{3x^2}{r^5}$. The three add to $\frac3{r^3}-\frac{3r^2}{r^5}=0$ away from the origin. If the origin is outside $S$, the flux is 0.
. Kalau di dalam: buang bola kecil berjari-jari $\epsilon$. Di antara keduanya divergensinya nol, jadi fluks lewat $S$ sama dengan lewat bola kecil: $\frac1{\epsilon^2}\cdot4\pi\epsilon^2=4\pi$. $\blacksquare$ ¦ If inside: remove a small ball of radius $\epsilon$. Between them the divergence is zero, so the flux through $S$ equals that through the small sphere: $\frac1{\epsilon^2}\cdot4\pi\epsilon^2=4\pi$. $\blacksquare$
. **Batas berlakunya:** hanya untuk $\frac1{r^2}$ tepat. Untuk $\frac1{r^{2.1}}$ fluksnya bergantung pada ukuran permukaannya. ¦ **Where it stops:** only for exactly $\frac1{r^2}$. For $\frac1{r^{2.1}}$ the flux depends on the size of the surface.
}
. Periksa dengan kubus bersisi 2, tanpa teorema apa pun: ¦ Check it with a cube of side 2, without any theorem:
$ flux.py
> flux
. Kubus digeser, fluks tiap mukanya berubah, jumlahnya tetap $4\pi$. Begitu muatannya di luar, jumlahnya nol. ¦ Shift the cube and the flux through each face changes, but the sum stays $4\pi$. Once the charge is outside, the sum is zero.
{= Fluks $\vec F=(z^2,\ xz,\ z+3)$ ke atas lewat setengah bola $x^2+y^2+z^2=1$, $z\ge0$? ¦ The upward flux of $\vec F=(z^2,\ xz,\ z+3)$ through the hemisphere $x^2+y^2+z^2=1$, $z\ge0$?
. Tutup dengan cakram di $z=0$. $\nabla\cdot\vec F=1$: total $\frac{2\pi}3$. Lewat cakram ke **bawah**: $-3\pi$. Jadi setengah bolanya $\frac{2\pi}3+3\pi=\frac{11\pi}3$. ¦ Close it with the disc at $z=0$. $\nabla\cdot\vec F=1$: total $\frac{2\pi}3$. Through the disc **downwards**: $-3\pi$. So the hemisphere has $\frac{2\pi}3+3\pi=\frac{11\pi}3$.
}
# Tantangan ¦ Challenges
{ Buktikan persamaan kontinuitas: $\frac{\partial\rho}{\partial t}+\nabla\cdot\vec J=0$ dari kekekalan muatan. ¦ Derive the continuity equation $\frac{\partial\rho}{\partial t}+\nabla\cdot\vec J=0$ from conservation of charge.
. Untuk volume $D$ mana pun: $\frac d{dt}\iiint\rho\,dV=-\oiint\vec J\cdot\hat n\,dS=-\iiint\nabla\cdot\vec J\,dV$. Jadi $\iiint\left(\rho_t+\nabla\cdot\vec J\right)dV=0$ untuk **setiap** $D$, dan karena kontinu, integrannya nol di mana-mana. $\blacksquare$ ¦ For any volume $D$: $\frac d{dt}\iiint\rho\,dV=-\oiint\vec J\cdot\hat n\,dS=-\iiint\nabla\cdot\vec J\,dV$. So $\iiint\left(\rho_t+\nabla\cdot\vec J\right)dV=0$ for **every** $D$, and by continuity the integrand is zero everywhere. $\blacksquare$
. KCL adalah kasus $\rho_t=0$ di simpul. ¦ KCL is the case $\rho_t=0$ at a node.
}
{ Buktikan prinsip Archimedes untuk benda berbentuk apa pun. ¦ Prove Archimedes' principle for a body of any shape.
. Tekanan $p=-\rho gz$ (dengan $z<0$ di dalam air) memberi gaya $-\oiint p\hat n\,dS$. Untuk $\vec c$ tetap: $\vec c\cdot\oiint p\hat n\,dS=\iiint\nabla\cdot(p\vec c)dV=\vec c\cdot\iiint\nabla p\,dV$. Jadi gayanya $-\iiint\nabla p\,dV=\rho gV\hat k$. $\blacksquare$ ¦ The pressure $p=-\rho gz$ ($z<0$ under water) gives the force $-\oiint p\hat n\,dS$. For constant $\vec c$: $\vec c\cdot\oiint p\hat n\,dS=\iiint\nabla\cdot(p\vec c)dV=\vec c\cdot\iiint\nabla p\,dV$. So the force is $-\iiint\nabla p\,dV=\rho gV\hat k$. $\blacksquare$
}
{ Dua potensial $u_1,u_2$ memenuhi $\nabla^2u=0$ di $D$ dan nilainya sama di permukaannya. Buktikan keduanya sama di mana-mana. ¦ Two potentials $u_1,u_2$ satisfy $\nabla^2u=0$ in $D$ and agree on its surface. Prove that they are equal everywhere.
. $w=u_1-u_2$: $\iiint|\nabla w|^2dV=\iiint\nabla\cdot(w\nabla w)dV=\oiint w\nabla w\cdot\hat n\,dS=0$. Jadi $\nabla w=0$, $w$ konstan, dan nol di permukaan. $\blacksquare$ ¦ $w=u_1-u_2$: $\iiint|\nabla w|^2dV=\iiint\nabla\cdot(w\nabla w)dV=\oiint w\nabla w\cdot\hat n\,dS=0$. So $\nabla w=0$, $w$ is constant, and zero on the surface. $\blacksquare$
. Karena itu metode bayangan sah: kalau tebakanmu cocok di konduktor, itulah jawabannya. ¦ That is why the method of images is legitimate: if your guess fits on the conductor, it is the answer.
}
? Divergensi $(xy,yz,zx)$? ¦ The divergence of $(xy,yz,zx)$?
+ $x+y+z$
- $xyz$
- 3
- $(y,z,x)$
^ Hasilnya skalar. ¦ The result is a scalar.
? Fluks $\vec F=(x,y,z)$ keluar dari kubus satuan mana pun? ¦ The flux of $\vec F=(x,y,z)$ out of any unit cube?
+ 3
- 1
- 6
- Bergantung pada letaknya ¦ It depends on where it is
^ Divergensinya 3. ¦ The divergence is 3.
? Fluks medan **konstan** lewat permukaan tertutup? ¦ The flux of a **constant** field through a closed surface?
+ 0
- $|\vec F|S$
- $|\vec F|V$
- $4\pi$
^ Yang masuk sama dengan yang keluar. ¦ As much comes in as goes out.
? Muatan titik tepat di pusat kubus. Bagian fluks yang lewat satu muka? ¦ A point charge at the centre of a cube. The share of flux through one face?
+ $\frac16$
- $\frac14$
- $\frac18$
- $\frac12$
^ Simetri. ¦ Symmetry.
? Muatan titik di **sudut** kubus. Bagian fluksnya yang lewat kubus itu? ¦ A point charge at a **corner** of a cube. The share of its flux through that cube?
+ $\frac18$
- $\frac16$
- $\frac1{24}$
- 0
^ Delapan kubus mengelilinginya; tiap muka seberang mendapat $\frac1{24}$. ¦ Eight cubes surround it; each far face gets $\frac1{24}$.
? $\nabla\cdot\vec B=0$ artinya? ¦ $\nabla\cdot\vec B=0$ means?
+ Nggak ada muatan magnet ¦ There are no magnetic charges
- $\vec B$ konstan ¦ $\vec B$ is constant
- $\vec B$ konservatif ¦ $\vec B$ is conservative
- Nggak ada arus ¦ There are no currents
^ Garisnya selalu menutup. ¦ Its lines have no ends.
`),

lesson('mv-stokes', 'mv-medan', 'Teorema Stokes dan persamaan Maxwell ¦ Stokes\' theorem and Maxwell\'s equations', 'Green, tapi permukaannya boleh melengkung. Dengan ini hukum Faraday jadi persamaan di satu titik. ¦ Green, but the surface may bend. With it, Faraday\'s law becomes an equation at a single point.', String.raw`
. Curl tiga dimensi mengumpulkan putaran di tiga bidang: ¦ The three-dimensional curl gathers the rotation in three planes:
= \nabla\times\vec F=\begin{vmatrix}\hat i&\hat j&\hat k\\\partial_x&\partial_y&\partial_z\\P&Q&R\end{vmatrix}=(R_y-Q_z,\ P_z-R_x,\ Q_x-P_y)
. Arahnya sumbu putar roda dayung yang berputar paling cepat, besarnya dua kali kecepatan sudutnya. ¦ Its direction is the axis along which a paddle wheel turns fastest, its size twice the angular speed.
# Teorema Stokes ¦ Stokes' theorem
{! $\oint_C\vec F\cdot d\vec r=\iint_S(\nabla\times\vec F)\cdot\hat n\,dS$ untuk permukaan $S$ mana pun bertepi $C$, dengan arah menurut tangan kanan. ¦ $\oint_C\vec F\cdot d\vec r=\iint_S(\nabla\times\vec F)\cdot\hat n\,dS$ for any surface $S$ with edge $C$, oriented by the right hand.
. **Asumsi:** $\vec F$ mulus di $S$, dan $S$ punya dua sisi (bukan pita Möbius). Bukti untuk $S$ berupa $z=h(x,y)$ di atas $R$. ¦ **Assumption:** $\vec F$ is smooth on $S$, and $S$ has two sides (no Möbius band). The proof is for $S$ given by $z=h(x,y)$ over $R$.
. Di $C$: $dz=h_xdx+h_ydy$, jadi $\oint_CP\,dx+Q\,dy+R\,dz=\oint_{\partial R}(P+Rh_x)dx+(Q+Rh_y)dy$, semuanya dihitung di $z=h$. ¦ On $C$: $dz=h_xdx+h_ydy$, so $\oint_CP\,dx+Q\,dy+R\,dz=\oint_{\partial R}(P+Rh_x)dx+(Q+Rh_y)dy$, all taken at $z=h$.
. Green di bidang, dengan aturan rantai: $\frac\partial{\partial x}(Q+Rh_y)-\frac\partial{\partial y}(P+Rh_x)=(Q_x-P_y)+(Q_z-R_y)h_x+(R_x-P_z)h_y$. Suku $h_{xy}$ dan $R_zh_xh_y$ saling hapus. Itu tepat $(\nabla\times\vec F)\cdot(-h_x,-h_y,1)$. $\blacksquare$ ¦ Green in the plane, with the chain rule: $\frac\partial{\partial x}(Q+Rh_y)-\frac\partial{\partial y}(P+Rh_x)=(Q_x-P_y)+(Q_z-R_y)h_x+(R_x-P_z)h_y$. The $h_{xy}$ and $R_zh_xh_y$ terms cancel. That is exactly $(\nabla\times\vec F)\cdot(-h_x,-h_y,1)$. $\blacksquare$
. **Batas berlakunya:** di pita Möbius "arah $\hat n$" nggak bisa dipilih konsisten, dan teoremanya gagal. ¦ **Where it stops:** on a Möbius band $\hat n$ cannot be chosen consistently, and the theorem fails.
}
{= $\vec F=(-y^3,x^3,z)$ mengelilingi lingkaran $x^2+y^2=1$ di $z=5$, langsung dan lewat Stokes. ¦ $\vec F=(-y^3,x^3,z)$ round the circle $x^2+y^2=1$ at $z=5$, directly and through Stokes.
. Langsung: $\int_0^{2\pi}(\sin^4t+\cos^4t)dt=2\pi\cdot\frac34=\frac{3\pi}2$. ¦ Directly: $\int_0^{2\pi}(\sin^4t+\cos^4t)dt=2\pi\cdot\frac34=\frac{3\pi}2$.
. Curl: $(0,0,3x^2+3y^2)$. Lewat cakram: $2\pi\int_0^13r^3dr=\frac{3\pi}2$. Lewat mangkuk apa pun dengan tepi itu hasilnya sama. ¦ Curl: $(0,0,3x^2+3y^2)$. Through the disc: $2\pi\int_0^13r^3dr=\frac{3\pi}2$. Any bowl with that edge gives the same.
}
# Dua identitas ¦ Two identities
{! $\nabla\times(\nabla f)=0$ dan $\nabla\cdot(\nabla\times\vec F)=0$. ¦ $\nabla\times(\nabla f)=0$ and $\nabla\cdot(\nabla\times\vec F)=0$.
. **Asumsi:** turunan kedua kontinu. ¦ **Assumption:** continuous second derivatives.
. Komponen pertama $\nabla\times\nabla f$ adalah $f_{zy}-f_{yz}=0$ (Clairaut). Yang kedua: $R_{yx}-Q_{zx}+P_{zy}-R_{xy}+Q_{xz}-P_{yz}=0$, berpasangan. $\blacksquare$ ¦ The first component of $\nabla\times\nabla f$ is $f_{zy}-f_{yz}=0$ (Clairaut). The second: $R_{yx}-Q_{zx}+P_{zy}-R_{xy}+Q_{xz}-P_{yz}=0$, in pairs. $\blacksquare$
. Secara geometri: tepi dari sebuah tepi selalu kosong. ¦ Geometrically: the edge of an edge is always empty.
. **Batas berlakunya:** kebalikannya butuh ruang tanpa lubang. Curl nol berarti ada potensial, dan divergensi nol berarti ada potensial vektor $\vec B=\nabla\times\vec A$, hanya di ruang seperti itu. ¦ **Where it stops:** the converses need space without holes. Zero curl means a potential exists, and zero divergence that a vector potential $\vec B=\nabla\times\vec A$ exists, only in such a space.
}
# Maxwell: dari integral ke titik ¦ Maxwell: from integrals to points
. Hukum Faraday: $\oint_C\vec E\cdot d\vec r=-\frac d{dt}\iint_S\vec B\cdot\hat n\,dS$. Dengan Stokes, $\iint_S\left(\nabla\times\vec E+\frac{\partial\vec B}{\partial t}\right)\cdot\hat n\,dS=0$ untuk **setiap** permukaan, jadi integrannya nol. ¦ Faraday's law: $\oint_C\vec E\cdot d\vec r=-\frac d{dt}\iint_S\vec B\cdot\hat n\,dS$. By Stokes, $\iint_S\left(\nabla\times\vec E+\frac{\partial\vec B}{\partial t}\right)\cdot\hat n\,dS=0$ for **every** surface, so the integrand is zero.
| Integral | Teorema ¦ Theorem | Di satu titik ¦ At a point
| $\oiint\vec E\cdot\hat n\,dS=\frac Q{\varepsilon_0}$ | Divergensi ¦ Divergence | $\nabla\cdot\vec E=\frac\rho{\varepsilon_0}$
| $\oiint\vec B\cdot\hat n\,dS=0$ | Divergensi ¦ Divergence | $\nabla\cdot\vec B=0$
| $\oint\vec E\cdot d\vec r=-\dot\Phi_B$ | Stokes | $\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}$
| $\oint\vec B\cdot d\vec r=\mu_0(I+\varepsilon_0\dot\Phi_E)$ | Stokes | $\nabla\times\vec B=\mu_0\vec J+\mu_0\varepsilon_0\frac{\partial\vec E}{\partial t}$
{= Kawat berjari-jari $a$ dengan rapat arus seragam $J$. Pakai $\nabla\times\vec B=\mu_0\vec J$ untuk mencari $B(r)$ di dalam dan di luar. ¦ A wire of radius $a$ with uniform current density $J$. Use $\nabla\times\vec B=\mu_0\vec J$ to find $B(r)$ inside and outside.
. Lingkaran berjari-jari $r$: $2\pi rB=\mu_0J\pi r^2$ di dalam, $B=\frac{\mu_0Jr}2$. Di luar: $B=\frac{\mu_0Ja^2}{2r}=\frac{\mu_0I}{2\pi r}$. Periksa: $\frac1r\frac d{dr}(rB)=\mu_0J$ di dalam dan $0$ di luar. ¦ A circle of radius $r$: $2\pi rB=\mu_0J\pi r^2$ inside, $B=\frac{\mu_0Jr}2$. Outside: $B=\frac{\mu_0Ja^2}{2r}=\frac{\mu_0I}{2\pi r}$. Check: $\frac1r\frac d{dr}(rB)=\mu_0J$ inside and $0$ outside.
}
# Tantangan ¦ Challenges
{ Kenapa Maxwell harus menambah suku $\varepsilon_0\frac{\partial\vec E}{\partial t}$? Buktikan $\nabla\times\vec B=\mu_0\vec J$ saja bertentangan dengan kekekalan muatan. ¦ Why did Maxwell have to add $\varepsilon_0\frac{\partial\vec E}{\partial t}$? Prove that $\nabla\times\vec B=\mu_0\vec J$ alone contradicts conservation of charge.
. Ambil divergensi: kiri selalu nol, jadi $\nabla\cdot\vec J=0$, padahal kontinuitas menuntut $\nabla\cdot\vec J=-\rho_t$. Karena $\rho=\varepsilon_0\nabla\cdot\vec E$, suku $\varepsilon_0\vec E_t$ menutup selisihnya tepat. $\blacksquare$ ¦ Take the divergence: the left is always zero, so $\nabla\cdot\vec J=0$, while continuity demands $\nabla\cdot\vec J=-\rho_t$. Since $\rho=\varepsilon_0\nabla\cdot\vec E$, the term $\varepsilon_0\vec E_t$ closes the gap exactly. $\blacksquare$
}
{ Dari Maxwell di ruang kosong, turunkan persamaan gelombang dan laju $c=\frac1{\sqrt{\mu_0\varepsilon_0}}$. ¦ From Maxwell in empty space derive the wave equation and the speed $c=\frac1{\sqrt{\mu_0\varepsilon_0}}$.
. $\nabla\times(\nabla\times\vec E)=\nabla(\nabla\cdot\vec E)-\nabla^2\vec E=-\nabla^2\vec E$ (rumus $\vec a\times(\vec b\times\vec c)$ dengan $\nabla$). Kiri juga $-\frac\partial{\partial t}\nabla\times\vec B=-\mu_0\varepsilon_0\vec E_{tt}$. $\blacksquare$ ¦ $\nabla\times(\nabla\times\vec E)=\nabla(\nabla\cdot\vec E)-\nabla^2\vec E=-\nabla^2\vec E$ (the $\vec a\times(\vec b\times\vec c)$ formula with $\nabla$). The left is also $-\frac\partial{\partial t}\nabla\times\vec B=-\mu_0\varepsilon_0\vec E_{tt}$. $\blacksquare$
. $\frac1{\sqrt{4\pi\cdot10^{-7}\cdot8.854\cdot10^{-12}}}=2.998\cdot10^8$ m/s. Dua angka dari meja laboratorium listrik memberi laju cahaya. ¦ $\frac1{\sqrt{4\pi\cdot10^{-7}\cdot8.854\cdot10^{-12}}}=2.998\cdot10^8$ m/s. Two numbers from an electrical bench give the speed of light.
}
{ Hitung $\iint_S(\nabla\times\vec F)\cdot\hat n\,dS$ untuk $\vec F=(y,-x,e^{xz})$ di permukaan aneh $z=(1-x^2-y^2)(2+\sin5x)$, $z\ge0$. ¦ Compute $\iint_S(\nabla\times\vec F)\cdot\hat n\,dS$ for $\vec F=(y,-x,e^{xz})$ over the odd surface $z=(1-x^2-y^2)(2+\sin5x)$, $z\ge0$.
. Tepinya hanya lingkaran satuan di $z=0$. $\oint y\,dx-x\,dy=-2\pi$. Bentuk gundukannya nggak penting. ¦ Its edge is just the unit circle at $z=0$. $\oint y\,dx-x\,dy=-2\pi$. The bump's shape does not matter.
}
? Curl dari $(yz,xz,xy)$? ¦ The curl of $(yz,xz,xy)$?
+ $\vec0$
- $(x,y,z)$
- $(2x,2y,2z)$
- $x+y+z$
^ $\nabla(xyz)$.
? $\iint(\nabla\times\vec F)\cdot\hat n\,dS$ di permukaan **tertutup**? ¦ $\iint(\nabla\times\vec F)\cdot\hat n\,dS$ over a **closed** surface?
+ 0
- $\iiint\nabla\cdot\vec F\,dV$
- $4\pi$
- $2\pi$
^ Nggak punya tepi. ¦ It has no edge.
? Benda tegar berputar $\vec\omega$: $\vec v=\vec\omega\times\vec r$. $\nabla\times\vec v$? ¦ A rigid body turning at $\vec\omega$: $\vec v=\vec\omega\times\vec r$. $\nabla\times\vec v$?
+ $2\vec\omega$
- $\vec\omega$
- 0
- $\omega^2\vec r$
^ Itulah asal "dua kali kecepatan sudut". ¦ That is where "twice the angular speed" comes from.
? Mana yang nggak bermakna? ¦ Which makes no sense?
+ $\nabla\times(\nabla\cdot\vec F)$
- $\nabla(\nabla\cdot\vec F)$
- $\nabla\cdot(\nabla\times\vec F)$
- $\nabla\cdot(\nabla f)$
^ Divergensi menghasilkan skalar, dan curl butuh vektor. ¦ A divergence is a scalar, and curl needs a vector.
? Dua permukaan dengan tepi sama. Fluks $\nabla\times\vec F$-nya? ¦ Two surfaces share an edge. Their fluxes of $\nabla\times\vec F$?
+ Sama ¦ Equal
- Sebanding luasnya ¦ Proportional to area
- Berlawanan ¦ Opposite
- Nggak berhubungan ¦ Unrelated
^ Keduanya $\oint_C\vec F\cdot d\vec r$. ¦ Both are $\oint_C\vec F\cdot d\vec r$.
? $\nabla\times\vec E\ne0$ artinya tegangan antara dua titik... ¦ $\nabla\times\vec E\ne0$ means the voltage between two points...
+ bergantung pada jalannya ¦ depends on the path
- selalu nol ¦ is always zero
- selalu sama ¦ is always the same
- tak hingga ¦ is infinite
^ KVL gugur di dekat fluks magnet yang berubah. ¦ KVL fails near a changing magnetic flux.
`),
];
