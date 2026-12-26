// Multivariable calculus 8–13: double and triple integrals, line integrals, Green, divergence, Stokes. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const MULTI_AREA = [
lesson('mv-lipat', 'mv-luas', 'Integral lipat dua dan ganti variabel ¦ Double integrals and change of variables', 'Potong daerahnya, jumlahkan isinya. Kalau bentuknya nggak enak, ganti koordinatnya dan bayar dengan Jacobian. ¦ Slice the region and add up what is inside. If the shape is awkward, change coordinates and pay with the Jacobian.', String.raw`
. $\iint_Rf\,dA$ menjumlahkan $f$ kali luas petak kecil. Isinya bisa massa pelat, muatan di keping kapasitor, atau peluang. ¦ $\iint_Rf\,dA$ adds up $f$ times the area of small patches. It may be the mass of a plate, the charge on a capacitor plate, or a probability.
# Dua integral berturut-turut ¦ Two integrals in turn
. (Fubini) Untuk $f$ kontinu di $a\le x\le b$, $g(x)\le y\le h(x)$: $\iint_Rf\,dA=\int_a^b\int_{g(x)}^{h(x)}f\,dy\,dx$. Urutannya boleh dibalik, asal batasnya digambar ulang. ¦ (Fubini) For continuous $f$ on $a\le x\le b$, $g(x)\le y\le h(x)$: $\iint_Rf\,dA=\int_a^b\int_{g(x)}^{h(x)}f\,dy\,dx$. The order may be swapped, provided you redraw the limits.
{= Hitung $\int_0^1\int_x^1e^{y^2}dy\,dx$. ¦ Compute $\int_0^1\int_x^1e^{y^2}dy\,dx$.
. $e^{y^2}$ nggak punya antiturunan sederhana. Gambar daerahnya: segitiga $0\le x\le y\le1$. Balik: $\int_0^1\int_0^ye^{y^2}dx\,dy=\int_0^1ye^{y^2}dy=\frac{e-1}2=0.859$. ¦ $e^{y^2}$ has no elementary antiderivative. Draw the region: the triangle $0\le x\le y\le1$. Swap: $\int_0^1\int_0^ye^{y^2}dx\,dy=\int_0^1ye^{y^2}dy=\frac{e-1}2=0.859$.
}
# Jacobian ¦ The Jacobian
{! Kalau $(x,y)=\Phi(u,v)$ satu-satu dan mulus dari $S$ ke $R$, maka $\iint_Rf\,dx\,dy=\iint_Sf(\Phi(u,v))\left|\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv$. ¦ If $(x,y)=\Phi(u,v)$ maps $S$ to $R$ smoothly and one-to-one, then $\iint_Rf\,dx\,dy=\iint_Sf(\Phi(u,v))\left|\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv$.
. **Asumsi:** turunan parsial $\Phi$ kontinu dan $\frac{\partial(x,y)}{\partial(u,v)}=x_uy_v-x_vy_u\ne0$ (kecuali mungkin di himpunan tanpa luas). ¦ **Assumption:** $\Phi$ has continuous partial derivatives and $\frac{\partial(x,y)}{\partial(u,v)}=x_uy_v-x_vy_u\ne0$ (except perhaps on a set of zero area).
. Persegi kecil $du\times dv$ dipetakan hampir linear ke jajar genjang bersisi $(x_u,y_u)du$ dan $(x_v,y_v)dv$. Luasnya cross product keduanya: $|x_uy_v-x_vy_u|du\,dv$. Galat tiap petak orde tiga, jumlah petaknya $\sim\frac1{du\,dv}$, jadi hilang di limit. $\blacksquare$ ¦ A small square $du\times dv$ maps almost linearly to a parallelogram with sides $(x_u,y_u)du$ and $(x_v,y_v)dv$. Its area is their cross product: $|x_uy_v-x_vy_u|du\,dv$. The error per patch is third order and there are $\sim\frac1{du\,dv}$ patches, so it vanishes in the limit. $\blacksquare$
. **Batas berlakunya:** kalau pemetaannya bukan satu-satu, daerahnya terhitung dobel. Polar dengan $0\le\theta\le4\pi$ memberi dua kali luas. ¦ **Where it stops:** if the map is not one-to-one, the region is counted twice. Polar with $0\le\theta\le4\pi$ gives double the area.
}
. Polar: $dA=r\,dr\,d\theta$. Kebalikannya juga berlaku: $\frac{\partial(x,y)}{\partial(u,v)}=1\Big/\frac{\partial(u,v)}{\partial(x,y)}$. ¦ Polar: $dA=r\,dr\,d\theta$. The inverse works too: $\frac{\partial(x,y)}{\partial(u,v)}=1\Big/\frac{\partial(u,v)}{\partial(x,y)}$.
{! (Gauss) $\int_{-\infty}^\infty e^{-x^2}dx=\sqrt\pi$. ¦ (Gauss) $\int_{-\infty}^\infty e^{-x^2}dx=\sqrt\pi$.
. **Asumsi:** integralnya konvergen, dan memang begitu karena $e^{-x^2}\le e^{-|x|}$ untuk $|x|\ge1$. ¦ **Assumption:** the integral converges, which it does since $e^{-x^2}\le e^{-|x|}$ for $|x|\ge1$.
= I^2=\iint e^{-(x^2+y^2)}dA=\int_0^{2\pi}\int_0^\infty e^{-r^2}r\,dr\,d\theta=2\pi\cdot\tfrac12=\pi
. Persegi $[-a,a]^2$ terjepit di antara lingkaran berjari-jari $a$ dan $a\sqrt2$, dan integral keduanya menuju $\pi$. $\blacksquare$ ¦ The square $[-a,a]^2$ is squeezed between circles of radius $a$ and $a\sqrt2$, whose integrals both tend to $\pi$. $\blacksquare$
. **Batas berlakunya:** triknya hanya untuk seluruh garis (atau separuhnya). Untuk $\int_0^ae^{-x^2}dx$ sudutnya merusak simetri, dan fungsi galat erf memang nggak bisa disederhanakan. ¦ **Where it stops:** the trick works only for the whole line (or half). For $\int_0^ae^{-x^2}dx$ the corners spoil the symmetry, and the error function erf really cannot be simplified.
}
{= Luas daerah di kuadran pertama yang dibatasi $xy=1$, $xy=4$, $y=x$, $y=3x$? ¦ The area in the first quadrant bounded by $xy=1$, $xy=4$, $y=x$, $y=3x$?
. $u=xy$, $v=\frac yx$: $\frac{\partial(u,v)}{\partial(x,y)}=y\cdot\frac1x-x\cdot\left(-\frac y{x^2}\right)=2v$. Jadi $dA=\frac{du\,dv}{2v}$, luasnya $\int_1^4du\int_1^3\frac{dv}{2v}=\frac32\ln3=1.648$. ¦ $u=xy$, $v=\frac yx$: $\frac{\partial(u,v)}{\partial(x,y)}=y\cdot\frac1x-x\cdot\left(-\frac y{x^2}\right)=2v$. So $dA=\frac{du\,dv}{2v}$ and the area is $\int_1^4du\int_1^3\frac{dv}{2v}=\frac32\ln3=1.648$.
}
# Tantangan ¦ Challenges
{ Hitung $\int_0^1\int_0^1\frac{dx\,dy}{1-xy}$ dan hubungkan dengan $\sum\frac1{n^2}$. ¦ Compute $\int_0^1\int_0^1\frac{dx\,dy}{1-xy}$ and relate it to $\sum\frac1{n^2}$.
. Deret geometrik: $\sum_{n\ge0}\int_0^1\int_0^1x^ny^n=\sum\frac1{(n+1)^2}$. ¦ The geometric series: $\sum_{n\ge0}\int_0^1\int_0^1x^ny^n=\sum\frac1{(n+1)^2}$.
. Putar $45°$: $x=\frac{u-v}{\sqrt2}$, $y=\frac{u+v}{\sqrt2}$, $1-xy=\frac{2-u^2+v^2}2$. Kedua bagian jadi $4\int\frac{1}{\sqrt{2-u^2}}\arctan(\dots)du$; dengan $u=\sqrt2\sin\phi$ dan $u=\sqrt2\cos2\phi$ hasilnya $\frac{\pi^2}{18}+\frac{\pi^2}9=\frac{\pi^2}6$. $\blacksquare$ ¦ Rotate by $45°$: $x=\frac{u-v}{\sqrt2}$, $y=\frac{u+v}{\sqrt2}$, $1-xy=\frac{2-u^2+v^2}2$. Both parts become $4\int\frac{1}{\sqrt{2-u^2}}\arctan(\dots)du$; with $u=\sqrt2\sin\phi$ and $u=\sqrt2\cos2\phi$ they give $\frac{\pi^2}{18}+\frac{\pi^2}9=\frac{\pi^2}6$. $\blacksquare$
}
{ Volume daerah bersama dua silinder $x^2+y^2\le R^2$ dan $x^2+z^2\le R^2$? ¦ The volume common to the cylinders $x^2+y^2\le R^2$ and $x^2+z^2\le R^2$?
. Di atas $(x,y)$ tingginya $2\sqrt{R^2-x^2}$, dan itu nggak bergantung pada $y$. Integralkan $y$ dulu: $\int_{-R}^R\left(2\sqrt{R^2-x^2}\right)^2dx=\frac{16}3R^3$. Nggak ada $\pi$ sama sekali: penampangnya persegi. ¦ Above $(x,y)$ the height is $2\sqrt{R^2-x^2}$, independent of $y$. Integrate over $y$ first: $\int_{-R}^R\left(2\sqrt{R^2-x^2}\right)^2dx=\frac{16}3R^3$. No $\pi$ at all: the cross-sections are squares.
}
{ (Pappus) Buktikan volume benda putar adalah luas daerahnya kali panjang jalan pusat massanya. Cari volume torus. ¦ (Pappus) Prove that the volume of a solid of revolution is the area of the region times the path length of its centroid. Find the volume of a torus.
. Tiap petak $dA$ di jarak $x$ dari sumbu menyapu $2\pi x\,dA$. $V=2\pi\iint x\,dA=2\pi\bar xA$. $\blacksquare$ Torus: $2\pi R\cdot\pi r^2=2\pi^2Rr^2$. ¦ Each patch $dA$ at distance $x$ from the axis sweeps $2\pi x\,dA$. $V=2\pi\iint x\,dA=2\pi\bar xA$. $\blacksquare$ A torus: $2\pi R\cdot\pi r^2=2\pi^2Rr^2$.
}
? $\int_0^2\int_{x^2}^4f\,dy\,dx$ dengan urutan dibalik? ¦ $\int_0^2\int_{x^2}^4f\,dy\,dx$ in the other order?
+ $\int_0^4\int_0^{\sqrt y}f\,dx\,dy$
- $\int_0^4\int_{\sqrt y}^2f\,dx\,dy$
- $\int_{x^2}^4\int_0^2f\,dx\,dy$
- $\int_0^2\int_0^{\sqrt y}f\,dx\,dy$
^ Di atas parabola, $x$ dari 0 sampai $\sqrt y$. ¦ Above the parabola $x$ runs from 0 to $\sqrt y$.
? $\iint_{x^2+y^2\le4}(x^2+y^2)dA$?
+ $8\pi$
- $4\pi$
- $\frac{16\pi}3$
- $16\pi$
^ $2\pi\int_0^2r^3dr$.
? Jacobian $x=3u,y=2v$? ¦ The Jacobian of $x=3u,y=2v$?
+ 6
- 5
- $\frac16$
- 1
^ Elips dari lingkaran: luas $\pi ab$. ¦ An ellipse from a circle: area $\pi ab$.
? $\iint_R(x^3+5)dA$ di cakram satuan? ¦ $\iint_R(x^3+5)dA$ on the unit disc?
+ $5\pi$
- $5\pi+\frac14$
- 0
- $10\pi$
^ $x^3$ ganjil. ¦ $x^3$ is odd.
? $\int_{-\infty}^\infty e^{-x^2/2}dx$?
+ $\sqrt{2\pi}$
- $\sqrt\pi$
- $\frac{\sqrt\pi}2$
- $2\pi$
^ $x=\sqrt2u$.
? Momen inersia persegi satuan bermassa 1 terhadap sumbu tegak di pusatnya? ¦ The moment of inertia of a unit square of mass 1 about the perpendicular axis at its centre?
+ $\frac16$
- $\frac1{12}$
- $\frac13$
- $\frac14$
^ $2\cdot\frac1{12}$.
`),

lesson('mv-garis', 'mv-luas', 'Integral garis dan medan konservatif ¦ Line integrals and conservative fields', 'Kerja sepanjang jalan. Kapan jalannya nggak penting, dan kapan daerahnya yang bikin masalah. ¦ Work along a path. When the path does not matter, and when the region itself is the trouble.', String.raw`
. Medan vektor $\vec F=(M,N)$ memberi satu panah di tiap titik: angin, arus air, gaya, medan listrik. Kerjanya sepanjang kurva $C$: ¦ A vector field $\vec F=(M,N)$ puts an arrow at every point: wind, flowing water, a force, an electric field. Its work along a curve $C$:
= \int_C\vec F\cdot d\vec r=\int_CM\,dx+N\,dy=\int_a^b\vec F(\vec r(t))\cdot\vec r'(t)\,dt
{= $\vec F=(-y,x)$ dari $(1,0)$ ke $(0,1)$: lewat busur lingkaran, dan lewat garis lurus? ¦ $\vec F=(-y,x)$ from $(1,0)$ to $(0,1)$: along the circular arc, and along the straight line?
. Busur: $\int_0^{\pi/2}(\sin^2t+\cos^2t)dt=\frac\pi2$. Garis $(1-t,t)$: $\int_0^1[-t(-1)+(1-t)]dt=1$. Jalannya penting. ¦ Arc: $\int_0^{\pi/2}(\sin^2t+\cos^2t)dt=\frac\pi2$. Line $(1-t,t)$: $\int_0^1[-t(-1)+(1-t)]dt=1$. The path matters.
}
# Bebas jalan ¦ Path independence
{! (Teorema dasar) $\int_C\nabla f\cdot d\vec r=f(\text{akhir})-f(\text{awal})$. Sebaliknya, kalau $\int_C\vec F\cdot d\vec r$ hanya bergantung pada ujungnya, $\vec F=\nabla f$ untuk suatu $f$. ¦ (The fundamental theorem) $\int_C\nabla f\cdot d\vec r=f(\text{end})-f(\text{start})$. Conversely, if $\int_C\vec F\cdot d\vec r$ depends only on the endpoints, then $\vec F=\nabla f$ for some $f$.
. **Asumsi:** $\vec F$ kontinu, daerahnya terhubung. ¦ **Assumption:** $\vec F$ is continuous and the region is connected.
. $\int_a^b\nabla f\cdot\vec r'dt=\int_a^b\frac{d}{dt}f(\vec r(t))dt$: aturan rantai lalu teorema dasar kalkulus. ¦ $\int_a^b\nabla f\cdot\vec r'dt=\int_a^b\frac{d}{dt}f(\vec r(t))dt$: the chain rule, then the fundamental theorem of calculus.
. Sebaliknya: tetapkan $P_0$ dan $f(P)=\int_{P_0}^P\vec F\cdot d\vec r$, yang nggak tergantung jalan. Masuki $(x+h,y)$ lewat ruas mendatar: $\frac{f(x+h,y)-f(x,y)}h=\frac1h\int_x^{x+h}M\,dx\to M$. Begitu juga $f_y=N$. $\blacksquare$ ¦ Conversely, fix $P_0$ and let $f(P)=\int_{P_0}^P\vec F\cdot d\vec r$, independent of the path. Enter $(x+h,y)$ along a horizontal piece: $\frac{f(x+h,y)-f(x,y)}h=\frac1h\int_x^{x+h}M\,dx\to M$. Likewise $f_y=N$. $\blacksquare$
. **Batas berlakunya:** syarat "semua jalan" nggak bisa diperiksa satu-satu. Untuk itu ada uji berikutnya. ¦ **Where it stops:** "all paths" cannot be checked one by one. That is what the next test is for.
}
{! Kalau $M_y=N_x$ di seluruh daerah **tanpa lubang**, maka $\vec F$ konservatif. ¦ If $M_y=N_x$ throughout a region **without holes**, then $\vec F$ is conservative.
. **Asumsi:** turunan parsial kontinu. Bukti di sini untuk daerah berbentuk bintang terhadap asal (setiap titik terlihat lurus dari asal). ¦ **Assumption:** continuous partial derivatives. The proof here is for a region that is star-shaped about the origin (every point is visible from it).
. Ambil $f(x,y)=\int_0^1[xM(tx,ty)+yN(tx,ty)]dt$. Turunkan di dalam integral: ¦ Take $f(x,y)=\int_0^1[xM(tx,ty)+yN(tx,ty)]dt$. Differentiate inside the integral:
= f_x=\int_0^1\left[M+txM_x+tyN_x\right]dt=\int_0^1\left[M+txM_x+tyM_y\right]dt=\int_0^1\frac d{dt}\left[t\,M(tx,ty)\right]dt=M(x,y)
. $f_y=N$ dengan cara sama. $\blacksquare$ ¦ $f_y=N$ in the same way. $\blacksquare$
. **Batas berlakunya:** $\vec F=\frac{(-y,x)}{x^2+y^2}$ punya $M_y=N_x$ di mana-mana kecuali di asal, tapi mengelilingi asal kerjanya $2\pi$. Lubang satu titik sudah cukup merusaknya. Itu persis medan magnet di sekitar kawat. ¦ **Where it stops:** $\vec F=\frac{(-y,x)}{x^2+y^2}$ has $M_y=N_x$ everywhere except the origin, yet going round the origin gives $2\pi$. A hole of one point is enough. It is exactly the magnetic field around a wire.
}
{= Tunjukkan $\vec F=(2xy+3,\ x^2+4y)$ konservatif, cari potensialnya, dan kerjanya dari $(0,0)$ ke $(1,2)$. ¦ Show that $\vec F=(2xy+3,\ x^2+4y)$ is conservative, find its potential, and its work from $(0,0)$ to $(1,2)$.
. $M_y=2x=N_x$. $f=\int M\,dx=x^2y+3x+g(y)$; $f_y=x^2+g'=x^2+4y$: $g=2y^2$. Kerjanya $f(1,2)=2+3+8=13$. ¦ $M_y=2x=N_x$. $f=\int M\,dx=x^2y+3x+g(y)$; $f_y=x^2+g'=x^2+4y$: $g=2y^2$. The work is $f(1,2)=2+3+8=13$.
}
# Tantangan ¦ Challenges
{ Pusaran $\vec F=\frac{(-y,x)}{x^2+y^2}$ dan kurva tertutup mana pun yang nggak lewat asal. Buktikan $\oint\vec F\cdot d\vec r=2\pi n$ dengan $n$ bulat. ¦ The vortex $\vec F=\frac{(-y,x)}{x^2+y^2}$ and any closed curve missing the origin. Prove that $\oint\vec F\cdot d\vec r=2\pi n$ with $n$ an integer.
. Tulis kurvanya $(r\cos\theta,r\sin\theta)$ dengan $r(t),\theta(t)$ kontinu. $x\,dy-y\,dx=r^2d\theta$, jadi integralnya $\int d\theta=\theta_{\text{akhir}}-\theta_{\text{awal}}$. Kurvanya tertutup, jadi kelipatan $2\pi$. $\blacksquare$ ¦ Write the curve as $(r\cos\theta,r\sin\theta)$ with continuous $r(t),\theta(t)$. $x\,dy-y\,dx=r^2d\theta$, so the integral is $\int d\theta=\theta_{\text{end}}-\theta_{\text{start}}$. The curve closes, so it is a multiple of $2\pi$. $\blacksquare$
. $n$ disebut bilangan lilit. Ia muncul lagi di kriteria Nyquist. ¦ $n$ is the winding number. It returns in the Nyquist criterion.
}
{ Buktikan medan sentral $\vec F=g(r)\hat r$ selalu konservatif, apa pun $g$-nya. ¦ Prove that a central field $\vec F=g(r)\hat r$ is always conservative, whatever $g$ is.
. Ambil $G'=g$. $\nabla G(r)=G'(r)\nabla r=g(r)\hat r$. $\blacksquare$ Coulomb, pegas, dan Lennard-Jones tercakup sekaligus. ¦ Take $G'=g$. $\nabla G(r)=G'(r)\nabla r=g(r)\hat r$. $\blacksquare$ Coulomb, springs and Lennard-Jones all at once.
}
{ $M\,dx+N\,dy=0$ dengan $M=3xy+y^2$, $N=x^2+xy$ nggak eksak. Cari faktor pengintegral $\mu(x)$ dan solusinya. ¦ $M\,dx+N\,dy=0$ with $M=3xy+y^2$, $N=x^2+xy$ is not exact. Find an integrating factor $\mu(x)$ and the solution.
. $(\mu M)_y=(\mu N)_x$: $\frac{\mu'}\mu=\frac{M_y-N_x}N=\frac{x+y}{x(x+y)}=\frac1x$. $\mu=x$: $3x^2y+xy^2$ dan $x^3+x^2y$ punya potensial $x^3y+\frac12x^2y^2=c$. ¦ $(\mu M)_y=(\mu N)_x$: $\frac{\mu'}\mu=\frac{M_y-N_x}N=\frac{x+y}{x(x+y)}=\frac1x$. $\mu=x$: $3x^2y+xy^2$ and $x^3+x^2y$ have the potential $x^3y+\frac12x^2y^2=c$.
}
? $\int_C\nabla f\cdot d\vec r$ di lingkaran tertutup? ¦ $\int_C\nabla f\cdot d\vec r$ round a closed loop?
+ 0
- $2\pi f$
- Bergantung pada jari-jarinya ¦ It depends on the radius
- Luas di dalamnya ¦ The area inside
^ Awal sama dengan akhir. ¦ Start equals end.
? Medan mana yang konservatif? ¦ Which field is conservative?
+ $(y,x)$
- $(-y,x)$
- $(y,-x)$
- $(xy,xy)$
^ $f=xy$.
? $\vec F=(x,y)$ dari $(1,0)$ ke $(3,4)$? ¦ $\vec F=(x,y)$ from $(1,0)$ to $(3,4)$?
+ 12
- 25
- 6
- 24
^ $\frac12(25-1)$.
? Arah kurva dibalik. $\int\vec F\cdot d\vec r$? ¦ The curve is reversed. $\int\vec F\cdot d\vec r$?
+ Berganti tanda ¦ Changes sign
- Tetap ¦ Stays
- Nol ¦ Becomes zero
- Bergantung pada $\vec F$ ¦ It depends on $\vec F$
^ $d\vec r\to-d\vec r$. Panjang busur nggak begitu. ¦ $d\vec r\to-d\vec r$. Arc length does not do that.
? $M_y=N_x$ di cincin $1<r<2$. $\vec F$ konservatif? ¦ $M_y=N_x$ on the ring $1<r<2$. Is $\vec F$ conservative?
+ Belum tentu ¦ Not necessarily
- Pasti ¦ Certainly
- Nggak mungkin ¦ Never
- Hanya kalau $\vec F$ konstan ¦ Only if $\vec F$ is constant
^ Daerahnya berlubang. ¦ The region has a hole.
? $\vec F\perp d\vec r$ di sepanjang $C$. Kerjanya? ¦ $\vec F\perp d\vec r$ all along $C$. The work?
+ 0
- $|\vec F|\cdot$ panjang $C$ ¦ $|\vec F|$ times the length of $C$
- Negatif ¦ Negative
- Tak hingga ¦ Infinite
^ Dot product-nya nol. ¦ The dot product vanishes.
`),

lesson('mv-green', 'mv-luas', 'Teorema Green ¦ Green\'s theorem', 'Yang berputar di tepi sama dengan jumlah putaran kecil di dalam. ¦ The circulation round the edge equals the sum of the small whirls inside.', String.raw`
. Bagi daerah jadi petak-petak kecil dan kelilingi masing-masing berlawanan jarum jam. Sisi yang dipakai bersama dilewati dua kali dengan arah berlawanan, jadi hilang. Yang tersisa hanya tepi luarnya. ¦ Divide a region into small squares and go round each anticlockwise. A shared side is walked twice in opposite directions, so it cancels. Only the outer edge remains.
# Bentuk sirkulasi ¦ The circulation form
{! $\oint_CM\,dx+N\,dy=\iint_R(N_x-M_y)\,dA$, dengan $C$ tepi $R$ berlawanan arah jarum jam. ¦ $\oint_CM\,dx+N\,dy=\iint_R(N_x-M_y)\,dA$, where $C$ is the edge of $R$, anticlockwise.
. **Asumsi:** $M,N$ punya turunan parsial kontinu di **seluruh** $R$. Bukti untuk daerah yang sederhana ke kedua arah; daerah lain dipotong-potong. ¦ **Assumption:** $M,N$ have continuous partial derivatives on **all** of $R$. The proof is for a region simple in both directions; others are cut into such pieces.
. $R$: $a\le x\le b$, $g(x)\le y\le h(x)$. $-\iint M_y\,dA=\int_a^b[M(x,g)-M(x,h)]dx$. Tepi bawah dilewati ke kanan, tepi atas ke kiri: itu persis $\oint M\,dx$ (sisi tegak punya $dx=0$). ¦ $R$: $a\le x\le b$, $g(x)\le y\le h(x)$. $-\iint M_y\,dA=\int_a^b[M(x,g)-M(x,h)]dx$. The lower edge runs right and the upper left: exactly $\oint M\,dx$ (vertical sides have $dx=0$).
. Dengan memotong mendatar: $\iint N_x\,dA=\oint N\,dy$. Jumlahkan. $\blacksquare$ ¦ Slicing horizontally: $\iint N_x\,dA=\oint N\,dy$. Add. $\blacksquare$
. **Batas berlakunya:** pusaran $\frac{(-y,x)}{x^2+y^2}$ punya $N_x-M_y=0$ tapi $\oint=2\pi$: medannya nggak terdefinisi di asal. Potong lubangnya dengan lingkaran kecil, dan teoremanya benar lagi untuk daerah cincinnya. ¦ **Where it stops:** the vortex $\frac{(-y,x)}{x^2+y^2}$ has $N_x-M_y=0$ but $\oint=2\pi$: the field is undefined at the origin. Cut the hole out with a small circle and the theorem holds again on the ring.
}
. $N_x-M_y$ adalah **curl** dua dimensi: dua kali kecepatan sudut roda dayung kecil di titik itu. ¦ $N_x-M_y$ is the two-dimensional **curl**: twice the angular speed of a tiny paddle wheel at that point.
& mv-pusaran Aliran melingkar berlaju $r^p$. Hanya di $p=-1$ roda dayungnya diam, padahal airnya tetap mengelilingi pusat. ¦ A circular flow with speed $r^p$. Only at $p=-1$ does the paddle wheel stay still, although the water still goes round.
{= Hitung $\oint(3y-e^{\sin x})dx+(7x+\sqrt{y^4+1})dy$ mengelilingi $x^2+y^2=9$. ¦ Compute $\oint(3y-e^{\sin x})dx+(7x+\sqrt{y^4+1})dy$ round $x^2+y^2=9$.
. Langsung: mustahil. Green: $\iint(7-3)dA=4\cdot9\pi=36\pi$. ¦ Directly: hopeless. Green: $\iint(7-3)dA=4\cdot9\pi=36\pi$.
}
# Luas dari tepinya ¦ Area from the edge
. Pilih $\vec F$ dengan curl 1: $A=\oint x\,dy=-\oint y\,dx=\frac12\oint x\,dy-y\,dx$. ¦ Choose $\vec F$ with curl 1: $A=\oint x\,dy=-\oint y\,dx=\frac12\oint x\,dy-y\,dx$.
{= Luas astroida $x=\cos^3t$, $y=\sin^3t$? ¦ The area of the astroid $x=\cos^3t$, $y=\sin^3t$?
= \frac12\int_0^{2\pi}(x\dot y-y\dot x)dt=\frac32\int_0^{2\pi}\sin^2t\cos^2t\,dt=\frac{3\pi}8
}
. Planimeter mengukur luas di peta dengan cara ini, begitu juga lup histeresis: $\oint H\,dB$ adalah energi yang hilang tiap siklus per volume besi. ¦ A planimeter measures areas on maps this way, and so does a hysteresis loop: $\oint H\,dB$ is the energy lost per cycle and per volume of iron.
# Bentuk fluks ¦ The flux form
{! $\oint_C\vec F\cdot\hat n\,ds=\iint_R(M_x+N_y)\,dA$, dengan $\hat n$ ke luar. ¦ $\oint_C\vec F\cdot\hat n\,ds=\iint_R(M_x+N_y)\,dA$, with $\hat n$ outward.
. **Asumsi:** sama seperti tadi. ¦ **Assumption:** the same as before.
. Putar garis singgung $(dx,dy)$ searah jarum jam $90°$: $\hat n\,ds=(dy,-dx)$. Jadi $\oint\vec F\cdot\hat n\,ds=\oint-N\,dx+M\,dy$. Pakai Green pada $(-N,M)$. $\blacksquare$ ¦ Turn the tangent $(dx,dy)$ clockwise by $90°$: $\hat n\,ds=(dy,-dx)$. So $\oint\vec F\cdot\hat n\,ds=\oint-N\,dx+M\,dy$. Apply Green to $(-N,M)$. $\blacksquare$
. **Batas berlakunya:** $M_x+N_y$ (**divergensi**) nol berarti yang masuk sama dengan yang keluar, bukan bahwa nggak ada aliran. ¦ **Where it stops:** zero $M_x+N_y$ (the **divergence**) means as much comes in as goes out, not that nothing flows.
}
# Tantangan ¦ Challenges
{ (Rumus tali sepatu) Buktikan luas poligon dengan titik $(x_i,y_i)$ berurutan adalah $\frac12\left|\sum(x_iy_{i+1}-x_{i+1}y_i)\right|$. ¦ (The shoelace formula) Prove that a polygon with vertices $(x_i,y_i)$ in order has area $\frac12\left|\sum(x_iy_{i+1}-x_{i+1}y_i)\right|$.
. Di ruas dari $P_i$ ke $P_{i+1}$: $x=x_i+t\Delta x$, $y=y_i+t\Delta y$, jadi $\int x\,dy-y\,dx=x_i\Delta y-y_i\Delta x=x_iy_{i+1}-x_{i+1}y_i$. Jumlahkan. $\blacksquare$ ¦ On the piece from $P_i$ to $P_{i+1}$: $x=x_i+t\Delta x$, $y=y_i+t\Delta y$, so $\int x\,dy-y\,dx=x_i\Delta y-y_i\Delta x=x_iy_{i+1}-x_{i+1}y_i$. Add. $\blacksquare$
}
{ Kurva tertutup mana yang memaksimalkan $\oint(y^3-y)dx-2x^3dy$, dan berapa nilainya? ¦ Which closed curve maximises $\oint(y^3-y)dx-2x^3dy$, and what is the value?
. Green: $\iint(1-6x^2-3y^2)dA$. Ambil semua titik dengan integran positif dan hanya itu: elips $6x^2+3y^2=1$. ¦ Green: $\iint(1-6x^2-3y^2)dA$. Take all points with a positive integrand and no others: the ellipse $6x^2+3y^2=1$.
. Nilainya: luas $\frac{\pi}{\sqrt{18}}$ kali rata-rata $\frac12$: $\frac{\pi}{6\sqrt2}=0.370$. ¦ The value: the area $\frac{\pi}{\sqrt{18}}$ times the mean $\frac12$: $\frac{\pi}{6\sqrt2}=0.370$.
}
{ Buktikan fungsi harmonik ($u_{xx}+u_{yy}=0$) di titik mana pun sama dengan rata-ratanya di lingkaran di sekitarnya. ¦ Prove that a harmonic function ($u_{xx}+u_{yy}=0$) equals, at any point, its average over a circle around it.
. $\frac d{dr}\frac1{2\pi}\int_0^{2\pi}u(r,\theta)d\theta=\frac1{2\pi r}\oint\nabla u\cdot\hat n\,ds=\frac1{2\pi r}\iint(u_{xx}+u_{yy})dA=0$. Rata-ratanya tetap, dan di $r\to0$ sama dengan nilai pusatnya. $\blacksquare$ ¦ $\frac d{dr}\frac1{2\pi}\int_0^{2\pi}u(r,\theta)d\theta=\frac1{2\pi r}\oint\nabla u\cdot\hat n\,ds=\frac1{2\pi r}\iint(u_{xx}+u_{yy})dA=0$. The average is constant, and as $r\to0$ it is the value at the centre. $\blacksquare$
. Jadi potensial listrik di ruang kosong nggak pernah punya maksimum: muatan nggak bisa dijebak dengan medan statis saja (Earnshaw). ¦ So an electric potential in empty space never has a maximum: static fields alone cannot trap a charge (Earnshaw).
}
? $\oint-y\,dx+x\,dy$ mengelilingi daerah seluas 5? ¦ $\oint-y\,dx+x\,dy$ round a region of area 5?
+ 10
- 5
- 0
- $5\pi$
^ Curl-nya 2. ¦ The curl is 2.
? $\vec F=(x,y)$. Fluks ke luar daerah seluas 5? ¦ $\vec F=(x,y)$. The outward flux through a region of area 5?
+ 10
- 5
- 0
- 25
^ Divergensinya 2. ¦ The divergence is 2.
? Curl dari $\nabla f$? ¦ The curl of $\nabla f$?
+ 0
- $f_{xx}+f_{yy}$
- $2f_{xy}$
- $\nabla f$
^ $f_{yx}-f_{xy}$.
? Kurvanya dilalui searah jarum jam. Green memberi? ¦ The curve is walked clockwise. Green gives?
+ $-\iint(N_x-M_y)dA$
- $\iint(N_x-M_y)dA$
- 0
- $\iint(M_x+N_y)dA$
^ Orientasinya terbalik. ¦ The orientation is reversed.
? $\oint x^2dx+y^2dy$ di kurva tertutup? ¦ $\oint x^2dx+y^2dy$ round a closed curve?
+ 0
- Luasnya ¦ Its area
- $2\pi$
- Bergantung pada bentuknya ¦ It depends on the shape
^ Variabelnya terpisah: eksak. ¦ The variables separate: exact.
? Aliran $(0,x)$ (makin cepat ke kanan). Roda dayung? ¦ The flow $(0,x)$ (faster to the right). A paddle wheel?
+ Berputar walau alirannya lurus ¦ Turns although the flow is straight
- Diam ¦ Stays still
- Berputar searah jarum jam ¦ Turns clockwise
- Terlempar ke luar ¦ Is thrown outwards
^ Curl-nya $+1$. ¦ The curl is $+1$.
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
