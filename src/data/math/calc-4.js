// Calculus 13–15: parametric and polar curves, improper integrals, series. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const INFINITE = [
lesson('ka-polar', 'ka-takhingga', 'Kurva parametrik dan polar ¦ Parametric and polar curves', 'Kurva yang bukan fungsi: lingkaran, jejak roda, pola antena. Panjang dan luasnya tetap satu integral. ¦ Curves that are not functions: circles, wheel tracks, antenna patterns. Their lengths and areas are still one integral.', String.raw`
. Titik yang bergerak lebih alami ditulis dengan waktu: $x(t),\,y(t)$. Osiloskop mode XY menggambar persis itu. Antena lebih alami ditulis dengan arah: $r(\theta)$. ¦ A moving point is more naturally written with time: $x(t),\,y(t)$. An oscilloscope in XY mode draws exactly that. An antenna is more naturally written by direction: $r(\theta)$.
# Kurva parametrik ¦ Parametric curves
= \frac{dy}{dx}=\frac{\dot y}{\dot x},\qquad\frac{d^2y}{dx^2}=\frac{\dot x\ddot y-\dot y\ddot x}{\dot x^3},\qquad L=\int_{t_1}^{t_2}\sqrt{\dot x^2+\dot y^2}\,dt
{! Panjang kurva mulus adalah $\int\sqrt{\dot x^2+\dot y^2}\,dt$. ¦ The length of a smooth curve is $\int\sqrt{\dot x^2+\dot y^2}\,dt$.
. **Asumsi:** $\dot x$ dan $\dot y$ kontinu. Panjang **didefinisikan** sebagai limit panjang garis patah yang makin rapat. ¦ **Assumption:** $\dot x$ and $\dot y$ are continuous. Length is **defined** as the limit of the lengths of ever finer broken lines.
. Satu ruas: $\sqrt{\Delta x^2+\Delta y^2}$. Nilai rata-rata memberi $\Delta x=\dot x(c)\Delta t$ dan $\Delta y=\dot y(d)\Delta t$ dengan $c,d$ di selang yang sama. Karena $\dot y$ kontinu, mengganti $d$ dengan $c$ mengubah jumlahnya sesedikit yang kamu mau. Sisanya jumlah Riemann. $\blacksquare$ ¦ One segment: $\sqrt{\Delta x^2+\Delta y^2}$. The mean value theorem gives $\Delta x=\dot x(c)\Delta t$ and $\Delta y=\dot y(d)\Delta t$ with $c,d$ in the same interval. As $\dot y$ is continuous, replacing $d$ by $c$ changes the sum as little as you like. What is left is a Riemann sum. $\blacksquare$
. **Batas berlakunya:** kurva yang terlalu kasar punya panjang tak hingga (garis pantai fraktal). Dan kalau titiknya bolak-balik, integralnya menghitung **jarak tempuh**, bukan panjang gambarnya. ¦ **Where it stops:** a curve that is too rough has infinite length (a fractal coastline). And if the point goes back and forth, the integral counts the **distance travelled**, not the length of the picture.
}
{= Sikloid, jejak satu titik di roda: $x=R(t-\sin t)$, $y=R(1-\cos t)$. Cari panjang dan luas satu lengkungan. ¦ The cycloid, the track of a point on a wheel: $x=R(t-\sin t)$, $y=R(1-\cos t)$. Find the length and area of one arch.
. $\dot x^2+\dot y^2=2R^2(1-\cos t)=4R^2\sin^2\frac t2$. $L=\int_0^{2\pi}2R\sin\frac t2\,dt=8R$. ¦ $\dot x^2+\dot y^2=2R^2(1-\cos t)=4R^2\sin^2\frac t2$. $L=\int_0^{2\pi}2R\sin\frac t2\,dt=8R$.
. $\int y\,\dot x\,dt=R^2\int_0^{2\pi}(1-\cos t)^2dt=3\pi R^2$: tepat tiga kali luas rodanya. ¦ $\int y\,\dot x\,dt=R^2\int_0^{2\pi}(1-\cos t)^2dt=3\pi R^2$: exactly three times the wheel.
}
# Koordinat polar ¦ Polar coordinates
& ka-polar Kurva $r=1+a\cos\theta$. Di $a=1$ ia jadi kardioid, pola mikrofon yang tuli ke belakang. ¦ The curve $r=1+a\cos\theta$. At $a=1$ it is a cardioid, the pattern of a microphone that is deaf behind.
{! Luas yang disapu dari $\theta=\alpha$ sampai $\beta$ adalah $\frac12\int_\alpha^\beta r^2d\theta$. ¦ The area swept from $\theta=\alpha$ to $\beta$ is $\frac12\int_\alpha^\beta r^2d\theta$.
. **Asumsi:** $r(\theta)$ kontinu dan $\beta-\alpha\le2\pi$, jadi nggak ada yang tersapu dua kali. ¦ **Assumption:** $r(\theta)$ is continuous and $\beta-\alpha\le2\pi$, so nothing is swept twice.
. Potongan selebar $\Delta\theta$ terjepit di antara dua juring lingkaran, $\frac12r_{\min}^2\Delta\theta$ dan $\frac12r_{\max}^2\Delta\theta$. Jumlahkan dan ambil limit. $\blacksquare$ ¦ A slice of width $\Delta\theta$ is squeezed between two circular sectors, $\frac12r_{\min}^2\Delta\theta$ and $\frac12r_{\max}^2\Delta\theta$. Add and take the limit. $\blacksquare$
. **Batas berlakunya:** bukan $\int r\,d\theta$. Potongannya segitiga, bukan persegi panjang. ¦ **Where it stops:** it is not $\int r\,d\theta$. The slices are triangles, not rectangles.
}
. Panjangnya, dari $x=r\cos\theta$ dan $y=r\sin\theta$: $L=\int\sqrt{r^2+r'^2}\,d\theta$. ¦ Its length, from $x=r\cos\theta$ and $y=r\sin\theta$: $L=\int\sqrt{r^2+r'^2}\,d\theta$.
{= Cari luas dan keliling kardioid $r=a(1+\cos\theta)$. ¦ Find the area and perimeter of the cardioid $r=a(1+\cos\theta)$.
. Luas: $\frac{a^2}2\int_0^{2\pi}(1+2\cos\theta+\cos^2\theta)d\theta=\frac{3\pi a^2}2$. ¦ Area: $\frac{a^2}2\int_0^{2\pi}(1+2\cos\theta+\cos^2\theta)d\theta=\frac{3\pi a^2}2$.
. $r^2+r'^2=2a^2(1+\cos\theta)=4a^2\cos^2\frac\theta2$. $L=2\int_0^\pi2a\cos\frac\theta2\,d\theta=8a$. Hati-hati: $\sqrt{\cos^2}=|\cos|$, jadi pakai simetri. ¦ $r^2+r'^2=2a^2(1+\cos\theta)=4a^2\cos^2\frac\theta2$. $L=2\int_0^\pi2a\cos\frac\theta2\,d\theta=8a$. Careful: $\sqrt{\cos^2}=|\cos|$, so use symmetry.
}
# Tantangan ¦ Challenges
{ Buktikan garis singgung sikloid selalu lewat titik **puncak** roda saat itu. ¦ Prove that the tangent to a cycloid always passes through the **top** of the wheel at that moment.
. Puncaknya $(Rt,2R)$. Vektor dari titik ke puncak: $(R\sin t,R(1+\cos t))$. Kecepatannya $R(1-\cos t,\sin t)$. Hasil silangnya $\propto\sin^2t-(1-\cos t)(1+\cos t)=0$. $\blacksquare$ ¦ The top is $(Rt,2R)$. The vector from the point to it: $(R\sin t,R(1+\cos t))$. The velocity is $R(1-\cos t,\sin t)$. Their cross product is $\propto\sin^2t-(1-\cos t)(1+\cos t)=0$. $\blacksquare$
. Alasannya: titik sentuh dengan tanah sedang diam, jadi roda sesaat berputar di sekitarnya, dan sudut di setengah lingkaran siku-siku. ¦ The reason: the point touching the ground is at rest, so the wheel momentarily turns about it, and the angle in a semicircle is right.
}
{ Spiral $r=e^{-\theta}$, $\theta\ge0$ berputar tak hingga kali. Tunjukkan panjangnya berhingga. ¦ The spiral $r=e^{-\theta}$, $\theta\ge0$ winds infinitely often. Show that its length is finite.
. $\sqrt{r^2+r'^2}=\sqrt2e^{-\theta}$, jadi $L=\sqrt2\int_0^\infty e^{-\theta}d\theta=\sqrt2$. $\blacksquare$ Spiral $r=\frac1\theta$ sebaliknya: panjangnya tak hingga, karena $\int\frac{d\theta}\theta$ divergen. ¦ $\sqrt{r^2+r'^2}=\sqrt2e^{-\theta}$, so $L=\sqrt2\int_0^\infty e^{-\theta}d\theta=\sqrt2$. $\blacksquare$ The spiral $r=\frac1\theta$ is the opposite: infinite length, since $\int\frac{d\theta}\theta$ diverges.
}
{ Hukum Kepler kedua: gaya yang selalu menuju pusat membuat luas disapu dengan laju tetap. Buktikan. ¦ Kepler's second law: a force always towards the centre makes area be swept at a constant rate. Prove it.
. $\frac{dA}{dt}=\frac12r^2\dot\theta=\frac12(x\dot y-y\dot x)$. Turunannya $\frac12(x\ddot y-y\ddot x)$, yang nol kalau $(\ddot x,\ddot y)$ sejajar $(x,y)$. $\blacksquare$ Bentuk gayanya nggak dipakai sama sekali. ¦ $\frac{dA}{dt}=\frac12r^2\dot\theta=\frac12(x\dot y-y\dot x)$. Its derivative is $\frac12(x\ddot y-y\ddot x)$, zero when $(\ddot x,\ddot y)$ is parallel to $(x,y)$. $\blacksquare$ The form of the force was never used.
}
? $x=t^2$, $y=t^3$. $\frac{dy}{dx}$ di $t=2$? ¦ $x=t^2$, $y=t^3$. $\frac{dy}{dx}$ at $t=2$?
+ 3
- 12
- $\frac13$
- 2
^ $\frac{3t^2}{2t}$.
? $x=\cos t$, $y=\sin t$, $0\le t\le4\pi$. Integral panjangnya? ¦ $x=\cos t$, $y=\sin t$, $0\le t\le4\pi$. The length integral?
+ $4\pi$
- $2\pi$
- 0
- $8\pi$
^ Jarak tempuh: dua putaran. ¦ Distance travelled: two turns.
? $r=2\sin\theta$ itu? ¦ $r=2\sin\theta$ is?
+ Lingkaran berpusat $(0,1)$ ¦ A circle centred at $(0,1)$
- Lingkaran berpusat $(0,0)$ ¦ A circle centred at $(0,0)$
- Garis lurus ¦ A straight line
- Spiral ¦ A spiral
^ $r^2=2r\sin\theta$: $x^2+y^2=2y$.
? Luas di dalam $r=3$, dari rumus polar? ¦ The area inside $r=3$, by the polar formula?
+ $9\pi$
- $6\pi$
- $18\pi$
- $3\pi$
^ $\frac12\cdot9\cdot2\pi$.
? Luas satu kelopak $r=\cos2\theta$? ¦ The area of one petal of $r=\cos2\theta$?
+ $\frac\pi8$
- $\frac\pi4$
- $\frac\pi2$
- $\frac\pi{16}$
^ $\frac12\int_{-\pi/4}^{\pi/4}\cos^22\theta\,d\theta$.
? Garis singgung sikloid di titik sentuh tanah ($t=0$)? ¦ The cycloid's tangent where it touches the ground ($t=0$)?
+ Tegak ¦ Vertical
- Mendatar ¦ Horizontal
- $45°$
- Nggak terdefinisi sama sekali ¦ Undefined altogether
^ $\frac{\sin t}{1-\cos t}\to\infty$.
`),

lesson('ka-takwajar', 'ka-takhingga', 'L\'Hôpital dan integral tak wajar ¦ L\'Hôpital and improper integrals', 'Siapa yang menang saat keduanya menuju tak hingga, dan kapan luas yang panjangnya tak hingga ternyata berhingga. ¦ Who wins when both go to infinity, and when an endlessly long area is finite after all.', String.raw`
. Transformasi Laplace, energi sinyal, dan peluang semuanya integral sampai $\infty$. Sebelum menghitungnya, kamu harus tahu apakah jawabannya ada. ¦ Laplace transforms, signal energy and probability are all integrals up to $\infty$. Before computing one you must know whether it has an answer.
# Aturan L'Hôpital ¦ L'Hôpital's rule
{! (Cauchy) Ada $c$ di antara $a$ dan $b$ dengan $\left[f(b)-f(a)\right]g'(c)=\left[g(b)-g(a)\right]f'(c)$. Akibatnya, untuk bentuk $\frac00$: $\lim_{x\to a}\frac fg=\lim_{x\to a}\frac{f'}{g'}$ kalau yang kanan ada. ¦ (Cauchy) There is a $c$ between $a$ and $b$ with $\left[f(b)-f(a)\right]g'(c)=\left[g(b)-g(a)\right]f'(c)$. Hence for the form $\frac00$: $\lim_{x\to a}\frac fg=\lim_{x\to a}\frac{f'}{g'}$ if the right side exists.
. **Asumsi:** $f,g$ kontinu di selang tertutupnya dan punya turunan di dalamnya, $g'\ne0$ di dekat $a$, dan $f(a)=g(a)=0$ untuk aturannya. ¦ **Assumption:** $f,g$ are continuous on the closed interval and differentiable inside, $g'\ne0$ near $a$, and $f(a)=g(a)=0$ for the rule.
. $\phi(x)=\left[f(b)-f(a)\right]g(x)-\left[g(b)-g(a)\right]f(x)$ punya $\phi(a)=\phi(b)$. Rolle memberi $\phi'(c)=0$. ¦ $\phi(x)=\left[f(b)-f(a)\right]g(x)-\left[g(b)-g(a)\right]f(x)$ has $\phi(a)=\phi(b)$. Rolle gives $\phi'(c)=0$.
. Aturannya: ambil $b=x$. $\frac{f(x)}{g(x)}=\frac{f(x)-f(a)}{g(x)-g(a)}=\frac{f'(c)}{g'(c)}$, dan $c\to a$ saat $x\to a$. $\blacksquare$ ¦ The rule: take $b=x$. $\frac{f(x)}{g(x)}=\frac{f(x)-f(a)}{g(x)-g(a)}=\frac{f'(c)}{g'(c)}$, and $c\to a$ as $x\to a$. $\blacksquare$
. **Batas berlakunya:** hanya untuk $\frac00$ dan $\frac\infty\infty$ (kasus kedua butuh bukti sendiri). $\frac{x+1}{x+2}$ di 0 bukan $\frac11$. Dan kalau $\lim\frac{f'}{g'}$ **nggak ada**, limit aslinya masih mungkin ada: $\frac{x+\sin x}x\to1$. ¦ **Where it stops:** only for $\frac00$ and $\frac\infty\infty$ (the second needs its own proof). $\frac{x+1}{x+2}$ at 0 is not $\frac11$. And if $\lim\frac{f'}{g'}$ does **not** exist, the original limit still may: $\frac{x+\sin x}x\to1$.
}
{= Cari $\lim_{x\to0^+}x\ln x$, $\lim_{x\to\infty}\frac{x^{5}}{e^x}$, dan $\lim_{x\to0^+}x^x$. ¦ Find $\lim_{x\to0^+}x\ln x$, $\lim_{x\to\infty}\frac{x^{5}}{e^x}$ and $\lim_{x\to0^+}x^x$.
. $\frac{\ln x}{1/x}\to\frac{1/x}{-1/x^2}=-x\to0$. Lima kali L'Hôpital: $\frac{120}{e^x}\to0$. $x^x=e^{x\ln x}\to1$. ¦ $\frac{\ln x}{1/x}\to\frac{1/x}{-1/x^2}=-x\to0$. L'Hôpital five times: $\frac{120}{e^x}\to0$. $x^x=e^{x\ln x}\to1$.
. Urutannya selalu $\ln x\ll x^p\ll e^x$ untuk $p>0$ apa pun. ¦ The order is always $\ln x\ll x^p\ll e^x$, for any $p>0$.
}
# Integral tak wajar ¦ Improper integrals
. $\int_a^\infty f=\lim_{B\to\infty}\int_a^Bf$, dan titik singular juga didekati dengan limit, dari **tiap sisi sendiri-sendiri**. ¦ $\int_a^\infty f=\lim_{B\to\infty}\int_a^Bf$, and a singular point is also approached by a limit, from **each side separately**.
{! $\int_1^\infty\frac{dx}{x^p}$ konvergen tepat kalau $p>1$, dan $\int_0^1\frac{dx}{x^p}$ tepat kalau $p<1$. ¦ $\int_1^\infty\frac{dx}{x^p}$ converges exactly when $p>1$, and $\int_0^1\frac{dx}{x^p}$ exactly when $p<1$.
. **Asumsi:** $p$ real. ¦ **Assumption:** $p$ is real.
. $p\ne1$: $\frac{B^{1-p}-1}{1-p}$ punya limit saat $B\to\infty$ tepat kalau $1-p<0$. Dari $\epsilon\to0$: $\frac{1-\epsilon^{1-p}}{1-p}$ punya limit tepat kalau $1-p>0$. $p=1$: $\ln B$ dan $-\ln\epsilon$, dua-duanya tak hingga. $\blacksquare$ ¦ $p\ne1$: $\frac{B^{1-p}-1}{1-p}$ has a limit as $B\to\infty$ exactly when $1-p<0$. For $\epsilon\to0$: $\frac{1-\epsilon^{1-p}}{1-p}$ has a limit exactly when $1-p>0$. $p=1$: $\ln B$ and $-\ln\epsilon$, both infinite. $\blacksquare$
. **Batas berlakunya:** $\frac1x$ gagal di **kedua** ujung. Itulah alasan $\int_0^\infty x^{-p}dx$ nggak pernah konvergen, dan medan kawat panjang punya potensial yang nggak bisa dinolkan di $\infty$. ¦ **Where it stops:** $\frac1x$ fails at **both** ends. So $\int_0^\infty x^{-p}dx$ never converges, and the potential of a long wire cannot be set to zero at $\infty$.
}
{! (Uji banding) Kalau $0\le f\le g$ dan $\int_a^\infty g$ konvergen, maka $\int_a^\infty f$ konvergen. ¦ (Comparison test) If $0\le f\le g$ and $\int_a^\infty g$ converges, then so does $\int_a^\infty f$.
. **Asumsi:** $f\ge0$. ¦ **Assumption:** $f\ge0$.
. $F(B)=\int_a^Bf$ naik dan dibatasi oleh $\int_a^\infty g$. Yang naik dan terbatas punya limit. $\blacksquare$ ¦ $F(B)=\int_a^Bf$ is increasing and bounded by $\int_a^\infty g$. What is increasing and bounded has a limit. $\blacksquare$
. **Batas berlakunya:** kalau $f$ berganti tanda, uji $|f|$ dulu. $\int_0^\infty\frac{\sin x}xdx$ konvergen (ke $\frac\pi2$) walau $\int\left|\frac{\sin x}x\right|$ nggak. ¦ **Where it stops:** if $f$ changes sign, test $|f|$ first. $\int_0^\infty\frac{\sin x}xdx$ converges (to $\frac\pi2$) though $\int\left|\frac{\sin x}x\right|$ does not.
}
{= Hitung $\int_0^\infty e^{-at}\sin\omega t\,dt$ ($a>0$) dan tentukan apakah $\int_1^\infty\frac{x\,dx}{\sqrt{x^5+1}}$ konvergen. ¦ Compute $\int_0^\infty e^{-at}\sin\omega t\,dt$ ($a>0$) and decide whether $\int_1^\infty\frac{x\,dx}{\sqrt{x^5+1}}$ converges.
. Dari integral parsial: $\left[-\frac{e^{-at}(a\sin\omega t+\omega\cos\omega t)}{a^2+\omega^2}\right]_0^\infty=\frac{\omega}{a^2+\omega^2}$. Selamat, itu transformasi Laplace pertamamu. ¦ By parts: $\left[-\frac{e^{-at}(a\sin\omega t+\omega\cos\omega t)}{a^2+\omega^2}\right]_0^\infty=\frac{\omega}{a^2+\omega^2}$. Congratulations, that is your first Laplace transform.
. $\frac{x}{\sqrt{x^5+1}}<x^{-3/2}$, dan $\frac32>1$: konvergen, nilainya di bawah 2. ¦ $\frac{x}{\sqrt{x^5+1}}<x^{-3/2}$, and $\frac32>1$: it converges, to less than 2.
}
# Tantangan ¦ Challenges
{ Terompet Gabriel: $y=\frac1x$, $x\ge1$ diputar di sumbu $x$. Tunjukkan volumenya berhingga dan luas permukaannya tak hingga. ¦ Gabriel's horn: $y=\frac1x$, $x\ge1$ turned about the $x$ axis. Show that its volume is finite and its surface infinite.
. $\pi\int_1^\infty\frac{dx}{x^2}=\pi$. Permukaan: $2\pi\int\frac1x\sqrt{1+x^{-4}}\,dx>2\pi\int\frac{dx}x=\infty$. $\blacksquare$ ¦ $\pi\int_1^\infty\frac{dx}{x^2}=\pi$. Surface: $2\pi\int\frac1x\sqrt{1+x^{-4}}\,dx>2\pi\int\frac{dx}x=\infty$. $\blacksquare$
. Bisa diisi cat $\pi$ liter, tapi nggak bisa dicat? Lapisan cat yang tebalnya **tetap** butuh volume tak hingga; cat di dalamnya menipis terus. ¦ It can be filled with paint but not painted? A coat of **constant** thickness needs infinite volume; the paint inside keeps getting thinner.
}
{ Buktikan $\int_0^\infty\frac{\ln x}{1+x^2}dx=0$. ¦ Prove $\int_0^\infty\frac{\ln x}{1+x^2}dx=0$.
. Konvergen: dekat 0 $|\ln x|<\frac{C}{\sqrt x}$, jauh di sana $\ln x<C\sqrt x$. Ganti $x=\frac1u$: integralnya jadi $-\int_0^\infty\frac{\ln u}{1+u^2}du$. Yang sama dengan negatifnya nol. $\blacksquare$ ¦ It converges: near 0 $|\ln x|<\frac{C}{\sqrt x}$, far out $\ln x<C\sqrt x$. Put $x=\frac1u$: the integral becomes $-\int_0^\infty\frac{\ln u}{1+u^2}du$. What equals its own negative is zero. $\blacksquare$
}
{ Berapa kecepatan lepas dari Bumi? Tulis sebagai integral tak wajar, dan jelaskan kenapa gaya $\propto\frac1r$ nggak punya kecepatan lepas. ¦ What is the escape speed from the Earth? Write it as an improper integral, and explain why a $\frac1r$ force has no escape speed.
. $\frac12v^2=\int_R^\infty\frac{gR^2}{r^2}dr=gR$: $v=\sqrt{2gR}=11.2$ km/s. ¦ $\frac12v^2=\int_R^\infty\frac{gR^2}{r^2}dr=gR$: $v=\sqrt{2gR}=11.2$ km/s.
. Untuk $\frac1r$ integralnya logaritma dan divergen: energi berapa pun habis di suatu tempat. Uji-$p$ menentukan nasib roket. ¦ For $\frac1r$ the integral is a logarithm and diverges: any energy runs out somewhere. The $p$-test decides the fate of the rocket.
}
? $\lim_{x\to0}\frac{e^{2x}-1}{\sin3x}$?
+ $\frac23$
- 1
- $\frac32$
- 0
^ $\frac{2e^{2x}}{3\cos3x}$.
? $\int_0^1\frac{dx}{\sqrt x}$?
+ 2
- Divergen ¦ Divergent
- 1
- $\frac12$
^ $p=\frac12<1$.
? $\int_1^\infty\frac{dx}{\sqrt x}$?
+ Divergen ¦ Divergent
- 2
- $-2$
- 1
^ $p=\frac12\le1$.
? $\int_{-1}^1\frac{dx}x$?
+ Divergen ¦ Divergent
- 0
- $2$
- $\ln2$
^ Tiap sisi harus konvergen sendiri. Simetri nggak menyelamatkannya. ¦ Each side must converge by itself. Symmetry does not save it.
? $\lim_{x\to\infty}\frac{\ln x}{x^{0.01}}$?
+ 0
- $\infty$
- 1
- 100
^ Pangkat positif apa pun menang, walau sangat lambat. ¦ Any positive power wins, though very slowly.
? $\int_0^\infty e^{-3t}dt$?
+ $\frac13$
- 3
- 1
- $\infty$
^ $\left[-\frac13e^{-3t}\right]_0^\infty$.
`),

lesson('ka-deret', 'ka-takhingga', 'Deret tak hingga dan Taylor ¦ Infinite series and Taylor', 'Hampir semua fungsi adalah polinom yang nggak pernah selesai. Kapan boleh dipercaya, dan berapa suku yang cukup. ¦ Almost every function is a polynomial that never ends. When to trust it, and how many terms are enough.', String.raw`
. Kalkulator cuma bisa tambah dan kali. Lalu bagaimana ia tahu $\sin1$? Jawaban dasarnya: deret Taylor, dengan jaminan galat. ¦ A calculator can only add and multiply. So how does it know $\sin1$? The basic answer: a Taylor series, with an error guarantee.
# Kapan jumlah tak hingga punya nilai ¦ When an infinite sum has a value
. $\sum a_k$ konvergen kalau jumlah parsialnya $s_n$ punya limit. Yang pertama dan terpenting, **deret geometri**: ¦ $\sum a_k$ converges if its partial sums $s_n$ have a limit. The first and most important, the **geometric series**:
= \sum_{k=0}^nr^k=\frac{1-r^{n+1}}{1-r}\ \to\ \frac1{1-r}\quad\text{(}|r|<1\text{)}
. $a_k\to0$ perlu, tapi **belum cukup**: $1+\frac12+\frac13+\dots$ divergen, dari $\int\frac{dx}x$. $\sum\frac1{k^p}$ konvergen tepat kalau $p>1$, sama seperti integralnya. ¦ $a_k\to0$ is necessary but **not enough**: $1+\frac12+\frac13+\dots$ diverges, by $\int\frac{dx}x$. $\sum\frac1{k^p}$ converges exactly when $p>1$, just as its integral does.
{! (Uji rasio) Kalau $\left|\frac{a_{k+1}}{a_k}\right|\to\rho$, deretnya konvergen untuk $\rho<1$ dan divergen untuk $\rho>1$. ¦ (Ratio test) If $\left|\frac{a_{k+1}}{a_k}\right|\to\rho$, the series converges for $\rho<1$ and diverges for $\rho>1$.
. **Asumsi:** $a_k\ne0$ untuk $k$ besar. Dipakai: kalau $\sum|a_k|$ konvergen, $\sum a_k$ juga (karena $0\le a_k+|a_k|\le2|a_k|$, uji banding). ¦ **Assumption:** $a_k\ne0$ for large $k$. We use: if $\sum|a_k|$ converges, so does $\sum a_k$ (as $0\le a_k+|a_k|\le2|a_k|$, by comparison).
. $\rho<1$: pilih $\rho<r<1$. Mulai suatu $N$, $|a_{k+1}|<r|a_k|$, jadi $|a_{N+j}|<r^j|a_N|$: kalah dari deret geometri. $\rho>1$: suku-sukunya membesar, jadi nggak menuju 0. $\blacksquare$ ¦ $\rho<1$: choose $\rho<r<1$. From some $N$ on, $|a_{k+1}|<r|a_k|$, so $|a_{N+j}|<r^j|a_N|$: beaten by a geometric series. $\rho>1$: the terms grow, so they do not go to 0. $\blacksquare$
. **Batas berlakunya:** $\rho=1$ nggak memberi tahu apa-apa. $\sum\frac1k$ dan $\sum\frac1{k^2}$ sama-sama punya $\rho=1$. ¦ **Where it stops:** $\rho=1$ tells you nothing. Both $\sum\frac1k$ and $\sum\frac1{k^2}$ have $\rho=1$.
}
. Untuk $\sum c_kx^k$ uji ini memberi **jari-jari konvergensi** $R$: konvergen untuk $|x|<R$, divergen untuk $|x|>R$, dan di dalamnya boleh diturunkan dan diintegralkan suku demi suku. ¦ For $\sum c_kx^k$ this test gives a **radius of convergence** $R$: convergent for $|x|<R$, divergent for $|x|>R$, and inside it you may differentiate and integrate term by term.
# Deret Taylor dan sisanya ¦ Taylor series and the remainder
{! $f(x)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x-a)^k+R_n$ dengan $R_n=\frac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}$ untuk suatu $c$ di antara $a$ dan $x$. ¦ $f(x)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x-a)^k+R_n$ with $R_n=\frac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}$ for some $c$ between $a$ and $x$.
. **Asumsi:** $f$ punya $n+1$ turunan di antara $a$ dan $x$. ¦ **Assumption:** $f$ has $n+1$ derivatives between $a$ and $x$.
. Tahan $x$, dan ambil $K$ sehingga $f(x)=P_n(x)+K(x-a)^{n+1}$. $\phi(t)=f(t)-P_n(t)-K(t-a)^{n+1}$ punya $\phi(a)=\phi'(a)=\dots=\phi^{(n)}(a)=0$ dan $\phi(x)=0$. ¦ Fix $x$ and choose $K$ so that $f(x)=P_n(x)+K(x-a)^{n+1}$. $\phi(t)=f(t)-P_n(t)-K(t-a)^{n+1}$ has $\phi(a)=\phi'(a)=\dots=\phi^{(n)}(a)=0$ and $\phi(x)=0$.
. Rolle berulang: $\phi'(c_1)=0$, lalu $\phi''(c_2)=0$ di antara $a$ dan $c_1$, sampai $\phi^{(n+1)}(c)=0$. Itu berarti $f^{(n+1)}(c)=(n+1)!\,K$. $\blacksquare$ ¦ Rolle again and again: $\phi'(c_1)=0$, then $\phi''(c_2)=0$ between $a$ and $c_1$, up to $\phi^{(n+1)}(c)=0$. That says $f^{(n+1)}(c)=(n+1)!\,K$. $\blacksquare$
. **Batas berlakunya:** deretnya boleh konvergen ke fungsi yang **salah**. $e^{-1/x^2}$ (dan 0 di 0) punya semua turunan nol di 0, jadi deret Taylornya nol. Yang harus dibuktikan $R_n\to0$. ¦ **Where it stops:** the series may converge to the **wrong** function. $e^{-1/x^2}$ (and 0 at 0) has all derivatives zero at 0, so its Taylor series is zero. What must be shown is $R_n\to0$.
}
= e^x=\sum\frac{x^k}{k!},\quad\sin x=\sum\frac{(-1)^kx^{2k+1}}{(2k+1)!},\quad\cos x=\sum\frac{(-1)^kx^{2k}}{(2k)!}\quad\text{(}R=\infty\text{)}
= \ln(1+x)=\sum_{k\ge1}\frac{(-1)^{k+1}x^k}k,\quad\arctan x=\sum\frac{(-1)^kx^{2k+1}}{2k+1}\quad\text{(}R=1\text{)}
& ka-taylor Polinom Taylor $\sin x$ dan $\ln(1+x)$. Yang satu akhirnya menang di mana-mana, yang lain nggak pernah lewat dari 1. ¦ Taylor polynomials of $\sin x$ and $\ln(1+x)$. One eventually wins everywhere, the other never gets past 1.
{= Berapa suku untuk $\sin1$ sampai $10^{-6}$? Dan $\int_0^1e^{-x^2}dx$ sampai $10^{-3}$? ¦ How many terms give $\sin1$ to $10^{-6}$? And $\int_0^1e^{-x^2}dx$ to $10^{-3}$?
. $|R|\le\frac1{(2n+1)!}$: $\frac1{9!}=2.8\cdot10^{-6}$ belum, $\frac1{11!}=2.5\cdot10^{-8}$ cukup. Lima suku, sampai $\frac{x^9}{9!}$. ¦ $|R|\le\frac1{(2n+1)!}$: $\frac1{9!}=2.8\cdot10^{-6}$ is not enough, $\frac1{11!}=2.5\cdot10^{-8}$ is. Five terms, up to $\frac{x^9}{9!}$.
. $1-\frac13+\frac1{10}-\frac1{42}+\frac1{216}-\dots$. Tandanya berselang dan sukunya mengecil, jadi galatnya di bawah suku pertama yang dibuang, $\frac1{1320}$: $0.7475$. Tepatnya 0.7468. ¦ $1-\frac13+\frac1{10}-\frac1{42}+\frac1{216}-\dots$. The signs alternate and the terms shrink, so the error is below the first term dropped, $\frac1{1320}$: $0.7475$. Exactly 0.7468.
}
# Rumus Euler ¦ Euler's formula
{= Masukkan $x=i\theta$ ke deret $e^x$ dan kumpulkan. ¦ Put $x=i\theta$ into the series for $e^x$ and collect.
= e^{i\theta}=\left(1-\frac{\theta^2}{2!}+\frac{\theta^4}{4!}-\dots\right)+i\left(\theta-\frac{\theta^3}{3!}+\dots\right)=\cos\theta+i\sin\theta
. Mengatur ulang sukunya boleh karena $\sum\frac{|\theta|^k}{k!}$ konvergen. Fasor, Fourier, dan gelombang kuantum semuanya berdiri di baris ini. ¦ Rearranging is allowed because $\sum\frac{|\theta|^k}{k!}$ converges. Phasors, Fourier and quantum waves all stand on this line.
}
$ series.py
> series
. $\sum\frac1{k^2}$ lambat: seribu suku baru tiga angka benar. Menambah ekornya (dari integral) memberi enam angka dengan seratus suku. ¦ $\sum\frac1{k^2}$ is slow: a thousand terms give only three correct figures. Adding the tail (from the integral) gives six with a hundred terms.
# Tantangan ¦ Challenges
{ Buktikan $e$ irasional. ¦ Prove that $e$ is irrational.
. Andaikan $e=\frac pq$. Kalikan $e=\sum\frac1{k!}$ dengan $q!$: $q!\,e$ bulat dan $\sum_{k\le q}\frac{q!}{k!}$ bulat, jadi sisanya bulat. ¦ Suppose $e=\frac pq$. Multiply $e=\sum\frac1{k!}$ by $q!$: $q!\,e$ is whole and $\sum_{k\le q}\frac{q!}{k!}$ is whole, so the rest is whole.
. Tapi $0<\frac1{q+1}+\frac1{(q+1)(q+2)}+\dots<\frac1{q+1}+\frac1{(q+1)^2}+\dots=\frac1q\le1$. Nggak ada bilangan bulat di antara 0 dan 1. $\blacksquare$ ¦ But $0<\frac1{q+1}+\frac1{(q+1)(q+2)}+\dots<\frac1{q+1}+\frac1{(q+1)^2}+\dots=\frac1q\le1$. There is no integer between 0 and 1. $\blacksquare$
}
{ Hitung $\sum_{k=1}^\infty\frac k{2^k}$ dan $\sum_{k=1}^\infty\frac{k^2}{2^k}$. ¦ Compute $\sum_{k=1}^\infty\frac k{2^k}$ and $\sum_{k=1}^\infty\frac{k^2}{2^k}$.
. Turunkan $\frac1{1-x}=\sum x^k$ dan kalikan $x$: $\sum kx^k=\frac{x}{(1-x)^2}$. Sekali lagi: $\sum k^2x^k=\frac{x(1+x)}{(1-x)^3}$. Di $x=\frac12$: 2 dan 6. ¦ Differentiate $\frac1{1-x}=\sum x^k$ and multiply by $x$: $\sum kx^k=\frac{x}{(1-x)^2}$. Once more: $\sum k^2x^k=\frac{x(1+x)}{(1-x)^3}$. At $x=\frac12$: 2 and 6.
}
{ $1-\frac12+\frac13-\frac14+\dots=\ln2$. Tunjukkan bahwa dengan urutan lain jumlahnya bisa jadi $\frac{\ln2}2$. ¦ $1-\frac12+\frac13-\frac14+\dots=\ln2$. Show that in another order the sum can be $\frac{\ln2}2$.
. Ambil satu suku positif lalu dua negatif: $\left(1-\frac12\right)-\frac14+\left(\frac13-\frac16\right)-\frac18+\dots=\frac12-\frac14+\frac16-\frac18+\dots=\frac12\ln2$. $\blacksquare$ ¦ Take one positive term then two negative ones: $\left(1-\frac12\right)-\frac14+\left(\frac13-\frac16\right)-\frac18+\dots=\frac12-\frac14+\frac16-\frac18+\dots=\frac12\ln2$. $\blacksquare$
. Semua suku dipakai tepat sekali. Penjumlahan tak hingga hanya komutatif kalau $\sum|a_k|$ konvergen, dan di sini nggak. ¦ Every term is used exactly once. Infinite addition commutes only if $\sum|a_k|$ converges, and here it does not.
}
? $1+\frac13+\frac19+\dots$?
+ $\frac32$
- 2
- $\frac43$
- $\infty$
^ $\frac1{1-1/3}$.
? Jari-jari konvergensi $\sum\frac{x^k}{3^k}$? ¦ The radius of convergence of $\sum\frac{x^k}{3^k}$?
+ 3
- $\frac13$
- 1
- $\infty$
^ $\left|\frac x3\right|<1$.
? Suku $x^4$ di deret $\cos(x^2)$? ¦ The $x^4$ term in the series of $\cos(x^2)$?
+ $-\frac{x^4}2$
- $\frac{x^4}{24}$
- 0
- $\frac{x^4}2$
^ $1-\frac{(x^2)^2}2$.
? $\sum\frac{k!}{10^k}$?
+ Divergen ¦ Divergent
- Konvergen karena $10^k$ besar ¦ Convergent since $10^k$ is large
- Konvergen ke $e^{10}$ ¦ Convergent to $e^{10}$
- Uji rasio nggak menjawab ¦ The ratio test cannot tell
^ Rasionya $\frac{k+1}{10}\to\infty$. ¦ The ratio is $\frac{k+1}{10}\to\infty$.
? $e^{i\pi}+1$?
+ 0
- 2
- $i$
- $-2$
^ $\cos\pi+i\sin\pi=-1$.
? $f^{(5)}(0)$ untuk $f=\arctan x$? ¦ $f^{(5)}(0)$ for $f=\arctan x$?
+ 24
- $\frac15$
- 0
- 120
^ $5!\cdot\frac15$.
`),
];
