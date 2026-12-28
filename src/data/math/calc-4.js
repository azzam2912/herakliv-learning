// Calculus 13–15: parametric and polar curves, improper integrals, series. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const INFINITE = [
lesson('ka-polar', 'ka-takhingga', 'Kurva parametrik dan polar ¦ Parametric and polar curves', 'Bab ini menjelaskan dua cara menulis kurva yang bukan grafik sebuah fungsi: dengan waktu sebagai parameter, dan dengan arah serta jarak dari sebuah pusat. Kemiringan, panjang dan luasnya dihitung dengan turunan dan integral yang sudah kita kenal. ¦ This chapter explains two ways of writing curves that are not the graph of a function: with time as a parameter, and with direction and distance from a centre. Their slope, length and area are computed with the derivatives and integrals we already know.', String.raw`
. Sebuah lingkaran bukan grafik dari sebuah fungsi $y=f(x)$, karena untuk satu $x$ ada dua nilai $y$. Begitu juga jejak sebuah titik di roda, orbit planet, dan pola pancar sebuah antena. Kita membutuhkan cara lain untuk menuliskannya. ¦ A circle is not the graph of a function $y=f(x)$, because one $x$ has two values of $y$. The same goes for the track of a point on a wheel, the orbit of a planet and the radiation pattern of an antenna. We need another way of writing them.
. Ada dua cara yang alami. Untuk benda yang bergerak kita menyebut di mana ia pada setiap saat. Untuk sesuatu yang memancar dari sebuah pusat kita menyebut seberapa jauh ia ke setiap arah. ¦ There are two natural ways. For a moving thing we say where it is at every moment. For something that spreads from a centre we say how far it reaches in every direction.
# Kurva parametrik ¦ Parametric curves
: Kurva parametrik ¦ Parametric curve :: kurva yang ditulis dengan dua fungsi, $x(t)$ dan $y(t)$. Bilangan $t$ disebut **parameter**, dan sering berarti waktu. ¦ a curve written with two functions, $x(t)$ and $y(t)$. The number $t$ is called the **parameter**, and often means time.
. Contohnya lingkaran: $x=R\cos t$ dan $y=R\sin t$ untuk $0\le t\le2\pi$. Sebuah osiloskop dalam mode XY menggambar tepat kurva seperti ini, dengan satu tegangan sebagai $x$ dan yang lain sebagai $y$. ¦ An example is the circle: $x=R\cos t$ and $y=R\sin t$ for $0\le t\le2\pi$. An oscilloscope in XY mode draws exactly such curves, with one voltage as $x$ and another as $y$.
. Titik di atas huruf berarti turunan terhadap $t$. Kemiringan kurvanya mengikuti dari aturan rantai, $\dot y=\frac{dy}{dx}\,\dot x$. Turunan keduanya didapat dengan menurunkan hasil itu sekali lagi dengan cara yang sama: ¦ A dot above a letter means the derivative with respect to $t$. The slope of the curve follows from the chain rule, $\dot y=\frac{dy}{dx}\,\dot x$. The second derivative is found by differentiating that result once more in the same way:
= \frac{dy}{dx}=\frac{\dot y}{\dot x},\qquad\frac{d^2y}{dx^2}=\frac1{\dot x}\frac{d}{dt}\left(\frac{\dot y}{\dot x}\right)=\frac{\dot x\ddot y-\dot y\ddot x}{\dot x^3}
. Untuk panjang kurvanya kita kembali ke cara potong-dan-jumlahkan dari bab [luas dan volume](#/math/lessons/ka-pakai). Sepotong kecil kurva hampir lurus, jadi panjangnya mengikuti teorema Pythagoras. ¦ For the length of the curve we return to the cut-and-add method of the chapter on [area and volume](#/math/lessons/ka-pakai). A small piece of the curve is almost straight, so its length follows from Pythagoras’ theorem.
{! Panjang kurva $x(t)$, $y(t)$ dari $t_1$ sampai $t_2$ adalah $L=\int_{t_1}^{t_2}\sqrt{\dot x^2+\dot y^2}\,dt$. ¦ The length of the curve $x(t)$, $y(t)$ from $t_1$ to $t_2$ is $L=\int_{t_1}^{t_2}\sqrt{\dot x^2+\dot y^2}\,dt$.
. **Asumsi:** $\dot x$ dan $\dot y$ kontinu. Panjang sebuah kurva kita **definisikan** sebagai limit dari panjang garis patah yang titik-titiknya di kurva itu, kalau titiknya dibuat makin rapat. ¦ **Assumption:** $\dot x$ and $\dot y$ are continuous. We **define** the length of a curve as the limit of the lengths of broken lines with their points on the curve, as the points are taken ever closer together.
. **Langkah 1: satu ruas.** Panjangnya $\sqrt{\Delta x^2+\Delta y^2}$. Teorema nilai rata-rata memberi $\Delta x=\dot x(c)\Delta t$ dan $\Delta y=\dot y(d)\Delta t$, dengan $c$ dan $d$ dua saat di dalam potongan waktu itu. ¦ **Step 1: one segment.** Its length is $\sqrt{\Delta x^2+\Delta y^2}$. The mean value theorem gives $\Delta x=\dot x(c)\Delta t$ and $\Delta y=\dot y(d)\Delta t$, with $c$ and $d$ two moments inside that slice of time.
. **Langkah 2: satu saat saja.** $c$ dan $d$ tidak harus sama. Tetapi karena $\dot y$ kontinu dan potongannya pendek, $\dot y(d)$ hampir sama dengan $\dot y(c)$. Selisihnya bisa dibuat sekecil yang diminta. ¦ **Step 2: a single moment.** $c$ and $d$ need not be equal. But because $\dot y$ is continuous and the slice is short, $\dot y(d)$ is almost equal to $\dot y(c)$. The difference can be made as small as requested.
. **Langkah 3: jumlahkan.** Yang tersisa adalah $\sum\sqrt{\dot x(c)^2+\dot y(c)^2}\,\Delta t$, sebuah jumlah Riemann. Limitnya integral di atas. $\blacksquare$ ¦ **Step 3: add up.** What remains is $\sum\sqrt{\dot x(c)^2+\dot y(c)^2}\,\Delta t$, a Riemann sum. Its limit is the integral above. $\blacksquare$
. **Artinya.** $\sqrt{\dot x^2+\dot y^2}$ adalah kelajuan titiknya. Rumus ini mengatakan bahwa jarak adalah integral dari kelajuan. ¦ **What it means.** $\sqrt{\dot x^2+\dot y^2}$ is the speed of the point. The formula says that distance is the integral of speed.
. **Batas berlakunya:** kalau titiknya bolak-balik, integral ini menghitung **jarak yang ditempuh**, bukan panjang gambarnya. Kurva yang terlalu kasar, seperti garis pantai fraktal, tidak punya panjang yang berhingga. ¦ **Where it stops:** if the point goes back and forth, this integral counts the **distance travelled**, not the length of the picture. A curve that is too rough, such as a fractal coastline, has no finite length.
}
{= Sebuah roda berjari-jari $R$ menggelinding di jalan yang datar. Sebuah titik di tepinya menggambar kurva $x=R(t-\sin t)$, $y=R(1-\cos t)$, yang disebut **sikloid**. $t$ adalah sudut putar rodanya. Cari panjang satu lengkungan dan luas di bawahnya. ¦ A wheel of radius $R$ rolls along a flat road. A point on its rim draws the curve $x=R(t-\sin t)$, $y=R(1-\cos t)$, which is called a **cycloid**. $t$ is the angle through which the wheel has turned. Find the length of one arch and the area under it.
. **Diketahui.** Satu lengkungan adalah satu putaran roda, $0\le t\le2\pi$. Turunannya $\dot x=R(1-\cos t)$ dan $\dot y=R\sin t$. ¦ **Given.** One arch is one turn of the wheel, $0\le t\le2\pi$. The derivatives are $\dot x=R(1-\cos t)$ and $\dot y=R\sin t$.
. **Panjangnya.** $\dot x^2+\dot y^2=R^2(2-2\cos t)=4R^2\sin^2\frac t2$, dengan rumus $1-\cos t=2\sin^2\frac t2$. Di selang ini $\sin\frac t2\ge0$, jadi ¦ **The length.** $\dot x^2+\dot y^2=R^2(2-2\cos t)=4R^2\sin^2\frac t2$, with the formula $1-\cos t=2\sin^2\frac t2$. On this interval $\sin\frac t2\ge0$, so
= L=\int_0^{2\pi}2R\sin\tfrac t2\,dt=8R
. **Luasnya.** Luas di bawah kurva adalah $\int y\,dx=\int y\,\dot x\,dt$: ¦ **The area.** The area under the curve is $\int y\,dx=\int y\,\dot x\,dt$:
= R^2\int_0^{2\pi}(1-\cos t)^2dt=R^2\left(2\pi+\pi\right)=3\pi R^2
. **Artinya.** Luasnya tepat tiga kali luas rodanya, dan panjangnya empat kali garis tengahnya. ¦ **What it means.** The area is exactly three times that of the wheel, and the length four times its diameter.
}
# Koordinat polar ¦ Polar coordinates
: Koordinat polar ¦ Polar coordinates :: letak sebuah titik yang diberikan oleh jaraknya $r$ dari titik asal dan sudutnya $\theta$ terhadap sumbu $x$ yang positif. Hubungannya dengan koordinat biasa: $x=r\cos\theta$ dan $y=r\sin\theta$. ¦ the position of a point given by its distance $r$ from the origin and its angle $\theta$ with the positive $x$ axis. The relation with ordinary coordinates: $x=r\cos\theta$ and $y=r\sin\theta$.
. Sebuah kurva polar adalah aturan yang memberi jarak untuk setiap arah, $r(\theta)$. Pola pancar antena dan pola tangkap mikrofon biasanya digambar seperti ini. ¦ A polar curve is a rule that gives a distance for every direction, $r(\theta)$. The radiation pattern of an antenna and the pickup pattern of a microphone are usually drawn like this.
& ka-polar Kurva $r=1+a\cos\theta$. Di $a=1$ ia jadi kardioid, pola mikrofon yang tuli ke belakang. ¦ The curve $r=1+a\cos\theta$. At $a=1$ it is a cardioid, the pattern of a microphone that is deaf behind.
{! Luas daerah yang disapu oleh ruas dari titik asal ke kurva, dari $\theta=\alpha$ sampai $\theta=\beta$, adalah $\frac12\int_\alpha^\beta r^2\,d\theta$. ¦ The area of the region swept by the segment from the origin to the curve, from $\theta=\alpha$ to $\theta=\beta$, is $\frac12\int_\alpha^\beta r^2\,d\theta$.
. **Asumsi:** $r(\theta)$ kontinu dan tidak negatif, dan $\beta-\alpha\le2\pi$, jadi tidak ada bagian yang disapu dua kali. ¦ **Assumption:** $r(\theta)$ is continuous and not negative, and $\beta-\alpha\le2\pi$, so no part is swept twice.
. **Langkah 1: satu potongan.** Juring lingkaran berjari-jari $r$ dengan sudut $\Delta\theta$ punya luas $\frac12r^2\Delta\theta$, yaitu bagian $\frac{\Delta\theta}{2\pi}$ dari $\pi r^2$. Potongan kita terletak di antara juring dengan jarak terkecil dan juring dengan jarak terbesar di sudut itu. ¦ **Step 1: one slice.** A sector of a circle of radius $r$ with the angle $\Delta\theta$ has the area $\frac12r^2\Delta\theta$, the fraction $\frac{\Delta\theta}{2\pi}$ of $\pi r^2$. Our slice lies between the sector with the smallest and the sector with the largest distance within that angle.
. **Langkah 2: jumlahkan.** Karena $r$ kontinu, kedua batas itu menuju bilangan yang sama kalau $\Delta\theta\to0$. Jumlahnya menjadi $\frac12\int r^2d\theta$. $\blacksquare$ ¦ **Step 2: add up.** Because $r$ is continuous, those two bounds go to the same number as $\Delta\theta\to0$. The sum becomes $\frac12\int r^2d\theta$. $\blacksquare$
. **Batas berlakunya:** luasnya bukan $\int r\,d\theta$. Potongannya berbentuk segitiga yang lancip di titik asal, bukan persegi panjang. ¦ **Where it stops:** the area is not $\int r\,d\theta$. The slices have the shape of triangles, pointed at the origin, not of rectangles.
}
. Panjang sebuah kurva polar didapat dari rumus parametrik dengan $\theta$ sebagai parameter. Dengan $x=r\cos\theta$ dan $y=r\sin\theta$ suku-suku campurannya saling menghapus, dan yang tersisa ¦ The length of a polar curve follows from the parametric formula with $\theta$ as the parameter. With $x=r\cos\theta$ and $y=r\sin\theta$ the mixed terms cancel, and what remains is
= L=\int_\alpha^\beta\sqrt{r^2+\left(\frac{dr}{d\theta}\right)^2}\,d\theta
{= Cari luas dan keliling kardioid $r=a(1+\cos\theta)$. ¦ Find the area and the perimeter of the cardioid $r=a(1+\cos\theta)$.
. **Luasnya.** Rata-rata dari $\cos\theta$ di satu putaran nol, dan rata-rata dari $\cos^2\theta$ adalah $\frac12$: ¦ **The area.** The average of $\cos\theta$ over one turn is zero, and the average of $\cos^2\theta$ is $\frac12$:
= \frac{a^2}2\int_0^{2\pi}\left(1+2\cos\theta+\cos^2\theta\right)d\theta=\frac{a^2}2\left(2\pi+0+\pi\right)=\frac{3\pi a^2}2
. **Kelilingnya.** $r^2+r'^2=2a^2(1+\cos\theta)=4a^2\cos^2\frac\theta2$. Akarnya $2a\left|\cos\frac\theta2\right|$, dengan nilai mutlak. Karena bentuknya simetris, kita menghitung separuh atasnya dan mengalikan dua: ¦ **The perimeter.** $r^2+r'^2=2a^2(1+\cos\theta)=4a^2\cos^2\frac\theta2$. Its root is $2a\left|\cos\frac\theta2\right|$, with an absolute value. Because the shape is symmetric, we compute the upper half and double it:
= L=2\int_0^\pi2a\cos\tfrac\theta2\,d\theta=8a
}
# Ringkasan ¦ Summary
| Hal ¦ Item | Parametrik ¦ Parametric form | Polar ¦ Polar form |
| Kurvanya ¦ The curve | $x(t)$, $y(t)$ | $r(\theta)$ |
| Kemiringan ¦ Slope | $\frac{\dot y}{\dot x}$ | Pakai $x=r\cos\theta$, $y=r\sin\theta$ ¦ Use $x=r\cos\theta$, $y=r\sin\theta$ |
| Panjang ¦ Length | $\int\sqrt{\dot x^2+\dot y^2}\,dt$ | $\int\sqrt{r^2+r'^2}\,d\theta$ |
| Luas ¦ Area | $\int y\,\dot x\,dt$ | $\frac12\int r^2\,d\theta$ |
# Tantangan ¦ Challenges
{ **Garis singgung sebuah sikloid.** Buktikan bahwa garis singgung sikloid di setiap titik selalu melewati titik **teratas** roda pada saat itu. ¦ **The tangent of a cycloid.** Prove that the tangent to a cycloid at any point always passes through the **top** of the wheel at that moment.
. **Dua vektor.** Titik teratas roda adalah $(Rt,2R)$. Vektor dari titik di tepi ke titik itu $(R\sin t,\ R(1+\cos t))$. Arah garis singgungnya adalah kecepatannya, $(R(1-\cos t),\ R\sin t)$. ¦ **Two vectors.** The top of the wheel is $(Rt,2R)$. The vector from the point on the rim to it is $(R\sin t,\ R(1+\cos t))$. The direction of the tangent is the velocity, $(R(1-\cos t),\ R\sin t)$.
. **Keduanya sejajar.** Dua vektor $(a,b)$ dan $(c,d)$ sejajar kalau $ad-bc=0$. Di sini itu sebanding dengan $\sin^2t-(1+\cos t)(1-\cos t)=0$. $\blacksquare$ ¦ **They are parallel.** Two vectors $(a,b)$ and $(c,d)$ are parallel if $ad-bc=0$. Here that is proportional to $\sin^2t-(1+\cos t)(1-\cos t)=0$. $\blacksquare$
. **Sebabnya.** Titik roda yang menyentuh jalan sedang diam, jadi pada saat itu seluruh roda berputar di sekitarnya. Kecepatan titik di tepi tegak lurus pada garis ke titik sentuh itu. Menurut teorema Thales garis yang tegak lurus itu melewati ujung garis tengah yang lain, yaitu titik teratas. ¦ **The reason.** The point of the wheel touching the road is at rest, so at that moment the whole wheel turns about it. The velocity of the rim point is perpendicular to the line to that contact point. By Thales’ theorem that perpendicular passes through the other end of the diameter, the top.
}
{ **Tak hingga putaran, panjang berhingga.** Spiral $r=e^{-\theta}$ untuk $\theta\ge0$ berputar tak hingga kali mengelilingi titik asal. Tunjukkan bahwa panjangnya berhingga. Bagaimana dengan $r=\frac1\theta$ untuk $\theta\ge1$? ¦ **Endless turns, finite length.** The spiral $r=e^{-\theta}$ for $\theta\ge0$ winds around the origin infinitely often. Show that its length is finite. What about $r=\frac1\theta$ for $\theta\ge1$?
. **Yang pertama.** $r'=-e^{-\theta}$, jadi $\sqrt{r^2+r'^2}=\sqrt2\,e^{-\theta}$ dan $L=\sqrt2\int_0^\infty e^{-\theta}d\theta=\sqrt2$. $\blacksquare$ ¦ **The first one.** $r'=-e^{-\theta}$, so $\sqrt{r^2+r'^2}=\sqrt2\,e^{-\theta}$ and $L=\sqrt2\int_0^\infty e^{-\theta}d\theta=\sqrt2$. $\blacksquare$
. **Yang kedua.** $\sqrt{r^2+r'^2}\ge r=\frac1\theta$, dan $\int_1^b\frac{d\theta}\theta=\ln b$ tumbuh tanpa batas. Panjangnya tak hingga, walaupun spiral itu juga menuju titik asal. ¦ **The second one.** $\sqrt{r^2+r'^2}\ge r=\frac1\theta$, and $\int_1^b\frac{d\theta}\theta=\ln b$ grows without bound. Its length is infinite, although this spiral also heads for the origin.
}
{ **Hukum Kepler yang kedua.** Sebuah benda ditarik oleh gaya yang selalu mengarah ke titik asal, dengan besar apa pun. Buktikan bahwa garis dari titik asal ke benda itu menyapu luas yang sama dalam waktu yang sama. ¦ **Kepler’s second law.** A body is pulled by a force that always points to the origin, of any strength. Prove that the line from the origin to the body sweeps equal areas in equal times.
. **Laju luasnya.** Dari rumus luas polar, $\frac{dA}{dt}=\frac12r^2\dot\theta$. Dengan $x=r\cos\theta$ dan $y=r\sin\theta$ ini sama dengan $\frac12(x\dot y-y\dot x)$. ¦ **The rate of area.** From the polar area formula, $\frac{dA}{dt}=\frac12r^2\dot\theta$. With $x=r\cos\theta$ and $y=r\sin\theta$ this equals $\frac12(x\dot y-y\dot x)$.
. **Laju itu tetap.** Turunkan: $\frac12(\dot x\dot y+x\ddot y-\dot y\dot x-y\ddot x)=\frac12(x\ddot y-y\ddot x)$. Percepatan $(\ddot x,\ddot y)$ searah dengan gayanya, jadi sejajar dengan $(x,y)$, dan ungkapan ini nol. $\blacksquare$ Kita tidak memakai bahwa gaya gravitasi mengecil dengan kuadrat jaraknya. ¦ **That rate is constant.** Differentiate: $\frac12(\dot x\dot y+x\ddot y-\dot y\dot x-y\ddot x)=\frac12(x\ddot y-y\ddot x)$. The acceleration $(\ddot x,\ddot y)$ has the direction of the force, so it is parallel to $(x,y)$, and this expression is zero. $\blacksquare$ We did not use that gravity falls off with the square of the distance.
}
? Diketahui $x=t^2$ dan $y=t^3$. Berapa $\frac{dy}{dx}$ di $t=2$? ¦ Given are $x=t^2$ and $y=t^3$. What is $\frac{dy}{dx}$ at $t=2$?
+ 3
- 12
- $\frac13$
- 2
^ $\frac{\dot y}{\dot x}=\frac{3t^2}{2t}=\frac{3t}2$, dan di $t=2$ nilainya 3. ¦ $\frac{\dot y}{\dot x}=\frac{3t^2}{2t}=\frac{3t}2$, and at $t=2$ its value is 3.
? Sebuah titik bergerak menurut $x=\cos t$, $y=\sin t$ untuk $0\le t\le4\pi$. Berapa hasil integral panjangnya? ¦ A point moves according to $x=\cos t$, $y=\sin t$ for $0\le t\le4\pi$. What does the length integral give?
+ $4\pi$
- $2\pi$
- 0
- $8\pi$
^ Kelajuannya selalu 1, jadi jarak yang ditempuh $4\pi$. Titiknya berjalan dua putaran, walaupun gambarnya hanya satu lingkaran dengan keliling $2\pi$. ¦ Its speed is always 1, so the distance travelled is $4\pi$. The point makes two turns, although the picture is just one circle of circumference $2\pi$.
? Kurva apakah $r=2\sin\theta$ itu? ¦ Which curve is $r=2\sin\theta$?
+ Lingkaran yang berpusat di $(0,1)$ ¦ A circle centred at $(0,1)$
- Lingkaran yang berpusat di $(0,0)$ ¦ A circle centred at $(0,0)$
- Sebuah garis lurus ¦ A straight line
- Sebuah spiral ¦ A spiral
^ Kalikan dengan $r$: $r^2=2r\sin\theta$, jadi $x^2+y^2=2y$, atau $x^2+(y-1)^2=1$. ¦ Multiply by $r$: $r^2=2r\sin\theta$, so $x^2+y^2=2y$, or $x^2+(y-1)^2=1$.
? Berapa luas di dalam $r=3$ menurut rumus luas polar? ¦ What is the area inside $r=3$ according to the polar area formula?
+ $9\pi$
- $6\pi$
- $18\pi$
- $3\pi$
^ $\frac12\int_0^{2\pi}9\,d\theta=9\pi$, sama dengan $\pi r^2$ untuk lingkaran berjari-jari 3. ¦ $\frac12\int_0^{2\pi}9\,d\theta=9\pi$, equal to $\pi r^2$ for a circle of radius 3.
? Kurva $r=\cos2\theta$ berbentuk bunga dengan empat kelopak. Berapa luas satu kelopaknya? ¦ The curve $r=\cos2\theta$ has the shape of a flower with four petals. What is the area of one petal?
+ $\frac\pi8$
- $\frac\pi4$
- $\frac\pi2$
- $\frac\pi{16}$
^ Satu kelopak berjalan dari $\theta=-\frac\pi4$ sampai $\frac\pi4$. Rata-rata $\cos^22\theta$ di sana $\frac12$, jadi luasnya $\frac12\cdot\frac\pi2\cdot\frac12$. ¦ One petal runs from $\theta=-\frac\pi4$ to $\frac\pi4$. The average of $\cos^22\theta$ there is $\frac12$, so the area is $\frac12\cdot\frac\pi2\cdot\frac12$.
? Ke mana arah garis singgung sebuah sikloid di titik tempat ia menyentuh jalan, di $t=0$? ¦ Which direction does the tangent of a cycloid have where it touches the road, at $t=0$?
+ Tegak ¦ Vertical
- Mendatar ¦ Horizontal
- Miring $45°$ ¦ Slanted at $45°$
- Tidak ada arah yang bisa ditentukan ¦ No direction can be determined
^ Kemiringannya $\frac{\sin t}{1-\cos t}$. Untuk $t$ yang kecil itu kira-kira $\frac{t}{t^2/2}=\frac2t$, dan besarnya tumbuh tanpa batas. ¦ The slope is $\frac{\sin t}{1-\cos t}$. For small $t$ that is about $\frac{t}{t^2/2}=\frac2t$, whose size grows without bound.
`),

lesson('ka-takwajar', 'ka-takhingga', 'L\'Hôpital dan integral tak wajar ¦ L\'Hôpital and improper integrals', 'Bab ini menjelaskan aturan L’Hôpital untuk limit berbentuk nol dibagi nol, lalu integral yang selangnya tak hingga panjangnya atau yang fungsinya tumbuh tanpa batas. ¦ This chapter explains L’Hôpital’s rule for limits of the form zero over zero, and then integrals over an infinitely long interval or of a function that grows without bound.', String.raw`
. Berapa energi yang dibutuhkan untuk melempar sebuah batu sehingga ia tidak pernah kembali ke Bumi? Jaraknya tak hingga, tetapi gaya gravitasi makin lemah. Jawabannya sebuah integral sampai $\infty$. Transformasi Laplace, energi sebuah sinyal dan teori peluang juga penuh dengan integral seperti itu. ¦ How much energy does it take to throw a stone so that it never returns to Earth? The distance is infinite, but gravity keeps getting weaker. The answer is an integral up to $\infty$. The Laplace transform, the energy of a signal and probability theory are full of such integrals too.
. Sebelum menghitungnya kita harus tahu apakah jawabannya ada. Untuk itu kita harus bisa membandingkan seberapa cepat dua fungsi tumbuh. Karena itu kita mulai dengan sebuah alat untuk limit. ¦ Before computing one we must know whether it has an answer. For that we must be able to compare how fast two functions grow. So we begin with a tool for limits.
# Aturan L'Hôpital ¦ L'Hôpital's rule
. Di bab [limit](#/math/lessons/ka-limit) kita bertemu bentuk $\frac00$, yang hasilnya bisa bilangan apa saja. Misalkan $f(a)=0$ dan $g(a)=0$. Di dekat $a$ kedua fungsi hampir sama dengan garis singgungnya, $f(x)\approx f'(a)(x-a)$ dan $g(x)\approx g'(a)(x-a)$. Faktor $x-a$ saling menghapus, jadi perbandingannya mendekati $\frac{f'(a)}{g'(a)}$. Aturan L'Hôpital membuat gagasan ini tepat. ¦ In the chapter on [limits](#/math/lessons/ka-limit) we met the form $\frac00$, whose result can be any number. Suppose $f(a)=0$ and $g(a)=0$. Near $a$ both functions are almost the same as their tangents, $f(x)\approx f'(a)(x-a)$ and $g(x)\approx g'(a)(x-a)$. The factors $x-a$ cancel, so the ratio approaches $\frac{f'(a)}{g'(a)}$. L'Hôpital's rule makes this idea precise.
{! Kalau $f(a)=g(a)=0$ dan $\lim_{x\to a}\frac{f'(x)}{g'(x)}$ ada, maka $\lim_{x\to a}\frac{f(x)}{g(x)}$ juga ada dan nilainya sama. ¦ If $f(a)=g(a)=0$ and $\lim_{x\to a}\frac{f'(x)}{g'(x)}$ exists, then $\lim_{x\to a}\frac{f(x)}{g(x)}$ exists too and has the same value.
. **Asumsi:** $f$ dan $g$ kontinu di dekat $a$, termasuk di $a$, dan punya turunan di titik-titik lain di dekat $a$. Di sana $g'\ne0$. ¦ **Assumption:** $f$ and $g$ are continuous near $a$, including at $a$, and have derivatives at the other points near $a$. There $g'\ne0$.
. **Langkah 1: nilai rata-rata untuk dua fungsi.** Kita tunjukkan dulu (teorema Cauchy) bahwa ada $c$ di antara $a$ dan $x$ dengan $f(x)\,g'(c)=g(x)\,f'(c)$. Ambil $\phi(t)=f(x)g(t)-g(x)f(t)$. Maka $\phi(a)=0$ dan $\phi(x)=0$. Menurut teorema Rolle ada $c$ dengan $\phi'(c)=0$, dan itu tepat persamaan tadi. ¦ **Step 1: a mean value for two functions.** We first show (Cauchy’s theorem) that there is a $c$ between $a$ and $x$ with $f(x)\,g'(c)=g(x)\,f'(c)$. Take $\phi(t)=f(x)g(t)-g(x)f(t)$. Then $\phi(a)=0$ and $\phi(x)=0$. By Rolle’s theorem there is a $c$ with $\phi'(c)=0$, and that is exactly the equation above.
. **Langkah 2: bagi.** $g(x)\ne0$, karena kalau tidak, teorema Rolle akan memberi titik dengan $g'=0$. Jadi $\frac{f(x)}{g(x)}=\frac{f'(c)}{g'(c)}$. ¦ **Step 2: divide.** $g(x)\ne0$, because otherwise Rolle’s theorem would give a point with $g'=0$. So $\frac{f(x)}{g(x)}=\frac{f'(c)}{g'(c)}$.
. **Langkah 3: limitnya.** $c$ terletak di antara $a$ dan $x$, jadi $c\to a$ untuk $x\to a$. Ruas kanan menuju limit dari $\frac{f'}{g'}$. $\blacksquare$ ¦ **Step 3: the limit.** $c$ lies between $a$ and $x$, so $c\to a$ as $x\to a$. The right side goes to the limit of $\frac{f'}{g'}$. $\blacksquare$
. **Batas berlakunya:** aturan ini hanya untuk $\frac00$ dan $\frac\infty\infty$. (Kasus yang kedua membutuhkan bukti sendiri, yang kita terima.) Untuk $\frac{x+1}{x+2}$ di 0 ia memberi 1, dan itu salah. Kalau limit dari $\frac{f'}{g'}$ **tidak** ada, aturan ini tidak mengatakan apa-apa: $\frac{x+\sin x}x\to1$ untuk $x\to\infty$, tetapi $\frac{1+\cos x}1$ tidak punya limit. ¦ **Where it stops:** this rule is only for $\frac00$ and $\frac\infty\infty$. (The second case needs its own proof, which we accept.) For $\frac{x+1}{x+2}$ at 0 it gives 1, which is wrong. If the limit of $\frac{f'}{g'}$ does **not** exist, the rule says nothing: $\frac{x+\sin x}x\to1$ as $x\to\infty$, but $\frac{1+\cos x}1$ has no limit.
}
{= Cari $\lim_{x\to0^+}x\ln x$, $\lim_{x\to\infty}\frac{x^{5}}{e^x}$ dan $\lim_{x\to0^+}x^x$. ¦ Find $\lim_{x\to0^+}x\ln x$, $\lim_{x\to\infty}\frac{x^{5}}{e^x}$ and $\lim_{x\to0^+}x^x$.
. **Yang pertama** berbentuk $0\cdot\infty$. Tulis dulu sebagai hasil bagi, $\frac{\ln x}{1/x}$. Aturan L'Hôpital memberi $\frac{1/x}{-1/x^2}=-x\to0$. ¦ **The first** has the form $0\cdot\infty$. First write it as a quotient, $\frac{\ln x}{1/x}$. L'Hôpital's rule gives $\frac{1/x}{-1/x^2}=-x\to0$.
. **Yang kedua** berbentuk $\frac\infty\infty$. Setelah lima kali menurunkan pembilang dan penyebutnya yang tersisa $\frac{120}{e^x}\to0$. ¦ **The second** has the form $\frac\infty\infty$. After differentiating numerator and denominator five times, $\frac{120}{e^x}\to0$ is left.
. **Yang ketiga**: $x^x=e^{x\ln x}$, dan pangkatnya menuju 0 menurut hasil yang pertama. Jadi limitnya $e^0=1$. ¦ **The third**: $x^x=e^{x\ln x}$, and the exponent goes to 0 by the first result. So the limit is $e^0=1$.
. **Artinya.** Untuk $x$ yang besar logaritma selalu kalah dari pangkat mana pun, dan pangkat mana pun kalah dari eksponensial: $\ln x\ll x^p\ll e^x$ untuk setiap $p>0$. Tanda $\ll$ berarti bahwa perbandingannya menuju nol. ¦ **What it means.** For large $x$ a logarithm always loses to any power, and any power loses to an exponential: $\ln x\ll x^p\ll e^x$ for every $p>0$. The sign $\ll$ means that the ratio goes to zero.
}
# Integral tak wajar ¦ Improper integrals
. Integral dari bab yang lalu hanya berlaku untuk selang yang berhingga dan fungsi yang nilainya berhingga. Kalau salah satunya tidak dipenuhi, kita mendekatinya dengan sebuah limit. ¦ The integral of the earlier chapters applies only to a finite interval and a function with finite values. If one of these is not met, we approach it by a limit.
: Integral tak wajar ¦ Improper integral :: $\int_a^\infty f\,dx=\lim_{B\to\infty}\int_a^Bf\,dx$. Kalau $f$ tumbuh tanpa batas di ujung $a$, $\int_a^bf\,dx=\lim_{\epsilon\to0^+}\int_{a+\epsilon}^bf\,dx$. ¦ $\int_a^\infty f\,dx=\lim_{B\to\infty}\int_a^Bf\,dx$. If $f$ grows without bound at the end $a$, $\int_a^bf\,dx=\lim_{\epsilon\to0^+}\int_{a+\epsilon}^bf\,dx$.
: Konvergen dan divergen ¦ Convergent and divergent :: integral tak wajar disebut **konvergen** kalau limitnya ada dan berhingga. Kalau tidak, ia **divergen**, dan ia tidak punya nilai. ¦ an improper integral is called **convergent** if its limit exists and is finite. If not, it is **divergent**, and it has no value.
. Kalau titik yang bermasalah ada di tengah selang, kita membagi integralnya di sana. **Kedua** bagiannya harus konvergen, masing-masing sendiri. ¦ If the troublesome point lies in the middle of the interval, we split the integral there. **Both** parts must converge, each by itself.
{! $\int_1^\infty\frac{dx}{x^p}$ konvergen tepat kalau $p>1$, dan $\int_0^1\frac{dx}{x^p}$ konvergen tepat kalau $p<1$. ¦ $\int_1^\infty\frac{dx}{x^p}$ converges exactly when $p>1$, and $\int_0^1\frac{dx}{x^p}$ converges exactly when $p<1$.
. **Asumsi:** $p$ sebuah bilangan real. ¦ **Assumption:** $p$ is a real number.
. **Langkah 1: $p\ne1$, sampai $\infty$.** $\int_1^Bx^{-p}dx=\frac{B^{1-p}-1}{1-p}$. Untuk $B\to\infty$, $B^{1-p}$ menuju nol kalau $1-p<0$, dan tumbuh tanpa batas kalau $1-p>0$. ¦ **Step 1: $p\ne1$, up to $\infty$.** $\int_1^Bx^{-p}dx=\frac{B^{1-p}-1}{1-p}$. As $B\to\infty$, $B^{1-p}$ goes to zero if $1-p<0$, and grows without bound if $1-p>0$.
. **Langkah 2: $p\ne1$, dari 0.** $\int_\epsilon^1x^{-p}dx=\frac{1-\epsilon^{1-p}}{1-p}$. Untuk $\epsilon\to0$ sekarang terjadi sebaliknya: ini punya limit tepat kalau $1-p>0$. ¦ **Step 2: $p\ne1$, from 0.** $\int_\epsilon^1x^{-p}dx=\frac{1-\epsilon^{1-p}}{1-p}$. As $\epsilon\to0$ the opposite now happens: this has a limit exactly when $1-p>0$.
. **Langkah 3: $p=1$.** Hasilnya $\ln B$ dan $-\ln\epsilon$, dan keduanya tumbuh tanpa batas. $\blacksquare$ ¦ **Step 3: $p=1$.** The results are $\ln B$ and $-\ln\epsilon$, and both grow without bound. $\blacksquare$
. **Artinya.** $\frac1x$ adalah batasnya di kedua ujung. Untuk konvergen sampai $\infty$ fungsinya harus turun lebih cepat dari $\frac1x$. Kalau ia konvergen, nilainya $\int_1^\infty x^{-p}dx=\frac1{p-1}$. ¦ **What it means.** $\frac1x$ is the borderline at both ends. To converge up to $\infty$ the function must fall faster than $\frac1x$. If it converges, its value is $\int_1^\infty x^{-p}dx=\frac1{p-1}$.
. **Batas berlakunya:** kedua syarat itu saling bertentangan, jadi $\int_0^\infty x^{-p}dx$ divergen untuk setiap $p$. ¦ **Where it stops:** the two conditions exclude each other, so $\int_0^\infty x^{-p}dx$ diverges for every $p$.
}
. Sering kita hanya ingin tahu **apakah** sebuah integral konvergen. Maka cukup membandingkannya dengan pangkat dari $x$. ¦ Often we only want to know **whether** an integral converges. Then it is enough to compare it with a power of $x$.
{! (Uji banding) Kalau $0\le f(x)\le g(x)$ untuk $x\ge a$ dan $\int_a^\infty g\,dx$ konvergen, maka $\int_a^\infty f\,dx$ juga konvergen. ¦ (Comparison test) If $0\le f(x)\le g(x)$ for $x\ge a$ and $\int_a^\infty g\,dx$ converges, then $\int_a^\infty f\,dx$ converges too.
. **Asumsi:** $f$ tidak pernah negatif. ¦ **Assumption:** $f$ is never negative.
. **Langkah 1: naik.** $F(B)=\int_a^Bf\,dx$ tidak pernah turun kalau $B$ bertambah, karena $f\ge0$. ¦ **Step 1: rising.** $F(B)=\int_a^Bf\,dx$ never falls as $B$ grows, because $f\ge0$.
. **Langkah 2: terbatas.** $F(B)\le\int_a^Bg\,dx\le\int_a^\infty g\,dx$, sebuah bilangan tetap. ¦ **Step 2: bounded.** $F(B)\le\int_a^Bg\,dx\le\int_a^\infty g\,dx$, a fixed number.
. **Langkah 3: jadi ada limitnya.** Fungsi yang tidak pernah turun dan yang terbatas dari atas punya limit. Ini lagi-lagi sifat bahwa garis bilangan tidak bercelah. $\blacksquare$ ¦ **Step 3: so there is a limit.** A function that never falls and is bounded from above has a limit. This is again the property that the number line has no gaps. $\blacksquare$
. **Batas berlakunya:** kalau $f$ berganti tanda, uji dulu $|f|$. Kalau $\int|f|$ konvergen, $\int f$ juga. Kebalikannya tidak benar: $\int_0^\infty\frac{\sin x}x\,dx$ konvergen ke $\frac\pi2$, tetapi dengan nilai mutlaknya ia divergen. ¦ **Where it stops:** if $f$ changes sign, first test $|f|$. If $\int|f|$ converges, so does $\int f$. The converse is false: $\int_0^\infty\frac{\sin x}x\,dx$ converges to $\frac\pi2$, but with the absolute value it diverges.
}
{= (a) Hitung $\int_0^\infty e^{-at}\sin\omega t\,dt$ untuk $a>0$. (b) Apakah $\int_1^\infty\frac{x\,dx}{\sqrt{x^5+1}}$ konvergen? ¦ (a) Compute $\int_0^\infty e^{-at}\sin\omega t\,dt$ for $a>0$. (b) Does $\int_1^\infty\frac{x\,dx}{\sqrt{x^5+1}}$ converge?
. **(a)** Dua kali integral parsial, seperti di bab [teknik integrasi](#/math/lessons/ka-teknik), memberi antiturunannya: ¦ **(a)** Integrating by parts twice, as in the chapter on [techniques](#/math/lessons/ka-teknik), gives the antiderivative:
= \left[-\frac{e^{-at}\left(a\sin\omega t+\omega\cos\omega t\right)}{a^2+\omega^2}\right]_0^\infty=\frac{\omega}{a^2+\omega^2}
. Di ujung atas nilainya nol, karena $e^{-at}\to0$. Integral seperti ini adalah **transformasi Laplace** dari $\sin\omega t$. ¦ At the upper end the value is zero, because $e^{-at}\to0$. An integral like this is the **Laplace transform** of $\sin\omega t$.
. **(b)** $\sqrt{x^5+1}>x^{5/2}$, jadi fungsinya lebih kecil dari $\frac{x}{x^{5/2}}=x^{-3/2}$. Karena $\frac32>1$, integral pembandingnya konvergen, dengan nilai $\frac1{1/2}=2$. Integral kita jadi konvergen, dengan nilai di bawah 2. ¦ **(b)** $\sqrt{x^5+1}>x^{5/2}$, so the function is smaller than $\frac{x}{x^{5/2}}=x^{-3/2}$. Because $\frac32>1$ the comparison integral converges, with the value $\frac1{1/2}=2$. So our integral converges, with a value below 2.
}
# Ringkasan ¦ Summary
| Pertanyaan ¦ Question | Jawaban ¦ Answer |
| Limit berbentuk $\frac00$ atau $\frac\infty\infty$ ¦ A limit of the form $\frac00$ or $\frac\infty\infty$ | Pakai $\frac{f'}{g'}$ kalau limitnya ada ¦ Use $\frac{f'}{g'}$ if its limit exists |
| Siapa yang tumbuh lebih cepat ¦ Which grows faster | $\ln x\ll x^p\ll e^x$ |
| $\int_1^\infty x^{-p}\,dx$ | Konvergen tepat kalau $p>1$ ¦ Convergent exactly when $p>1$ |
| $\int_0^1x^{-p}\,dx$ | Konvergen tepat kalau $p<1$ ¦ Convergent exactly when $p<1$ |
| Fungsi yang lain ¦ Other functions | Bandingkan dengan pangkat dari $x$ ¦ Compare with a power of $x$ |
# Tantangan ¦ Challenges
{ **Terompet Gabriel.** Kurva $y=\frac1x$ untuk $x\ge1$ diputar mengelilingi sumbu $x$. Tunjukkan bahwa volume benda ini berhingga, tetapi luas permukaannya tak hingga. Bisakah terompet ini dicat? ¦ **Gabriel’s horn.** The curve $y=\frac1x$ for $x\ge1$ is turned around the $x$ axis. Show that the volume of this solid is finite, but its surface area infinite. Can this horn be painted?
. **Volumenya.** Dengan cakram: $\pi\int_1^\infty\frac{dx}{x^2}=\pi$. ¦ **The volume.** With discs: $\pi\int_1^\infty\frac{dx}{x^2}=\pi$.
. **Permukaannya.** Dengan $ds=\sqrt{1+y'^2}\,dx$ luasnya $2\pi\int_1^\infty\frac1x\sqrt{1+x^{-4}}\,dx$. Itu lebih besar dari $2\pi\int_1^\infty\frac{dx}x$, yang divergen. $\blacksquare$ ¦ **The surface.** With $ds=\sqrt{1+y'^2}\,dx$ the area is $2\pi\int_1^\infty\frac1x\sqrt{1+x^{-4}}\,dx$. That is larger than $2\pi\int_1^\infty\frac{dx}x$, which diverges. $\blacksquare$
. **Catnya.** Terompet ini bisa diisi dengan cat sebanyak $\pi$ satuan volume, dan dinding dalamnya kemudian tertutup cat. Itu bukan pertentangan. Lapisan cat dengan tebal yang **tetap** membutuhkan volume tak hingga, tetapi cat di dalam terompet makin tipis. ¦ **The paint.** The horn can be filled with $\pi$ units of volume of paint, and its inner wall is then covered with paint. That is no contradiction. A coat of **constant** thickness needs an infinite volume, but the paint inside the horn gets ever thinner.
}
{ **Sama dengan negatifnya.** Buktikan bahwa $\int_0^\infty\frac{\ln x}{1+x^2}dx=0$. ¦ **Equal to its own negative.** Prove that $\int_0^\infty\frac{\ln x}{1+x^2}dx=0$.
. **Ia konvergen.** Di dekat 0 berlaku $|\ln x|<\frac{C}{\sqrt x}$ untuk suatu tetapan $C$, dan $\frac12<1$. Untuk $x$ yang besar $\ln x<C\sqrt x$, jadi fungsinya di bawah $Cx^{-3/2}$. ¦ **It converges.** Near 0 we have $|\ln x|<\frac{C}{\sqrt x}$ for some constant $C$, and $\frac12<1$. For large $x$ we have $\ln x<C\sqrt x$, so the function is below $Cx^{-3/2}$.
. **Substitusi.** Ambil $x=\frac1u$ dan $dx=-\frac{du}{u^2}$. Batasnya bertukar tempat, dan $\ln x=-\ln u$. Integralnya $I$ menjadi $-\int_0^\infty\frac{\ln u}{u^2+1}du=-I$. Jadi $I=0$. $\blacksquare$ ¦ **Substitution.** Take $x=\frac1u$ and $dx=-\frac{du}{u^2}$. The limits change places, and $\ln x=-\ln u$. The integral $I$ becomes $-\int_0^\infty\frac{\ln u}{u^2+1}du=-I$. So $I=0$. $\blacksquare$
}
{ **Kecepatan lepas.** Gaya gravitasi Bumi pada benda bermassa $m$ di jarak $r$ dari pusatnya adalah $\frac{mgR^2}{r^2}$, dengan $R=6370$ km jari-jari Bumi dan $g=9.8$ m/s². Dengan kecepatan berapa sebuah benda harus dilempar supaya tidak pernah kembali? Mengapa kecepatan seperti itu tidak ada kalau gayanya sebanding dengan $\frac1r$? Abaikan udara. ¦ **Escape speed.** The Earth’s gravity on a body of mass $m$ at a distance $r$ from its centre is $\frac{mgR^2}{r^2}$, with $R=6370$ km the radius of the Earth and $g=9.8$ m/s². At what speed must a body be thrown so that it never returns? Why would such a speed not exist if the force were proportional to $\frac1r$? Ignore the air.
. **Energinya.** Energi geraknya harus cukup untuk kerja sampai jarak tak hingga: ¦ **The energy.** The energy of motion must be enough for the work out to an infinite distance:
= \tfrac12mv^2=\int_R^\infty\frac{mgR^2}{r^2}dr=mgR\ \Rightarrow\ v=\sqrt{2gR}=11.2\ \text{km/s}
. **Gaya $\frac1r$.** Untuk gaya itu kerjanya adalah sebuah logaritma, yang tumbuh tanpa batas. Energi awal sebesar apa pun habis di suatu jarak, dan bendanya selalu kembali. Uji $p$ di atas menentukan nasib sebuah roket. ¦ **A force $\frac1r$.** For that force the work is a logarithm, which grows without bound. Any initial energy runs out at some distance, and the body always returns. The $p$ test above decides the fate of a rocket.
}
? Berapa $\lim_{x\to0}\frac{e^{2x}-1}{\sin3x}$? ¦ What is $\lim_{x\to0}\frac{e^{2x}-1}{\sin3x}$?
+ $\frac23$
- 1
- $\frac32$
- 0
^ Bentuknya $\frac00$. Turunkan pembilang dan penyebutnya: $\frac{2e^{2x}}{3\cos3x}\to\frac23$. ¦ The form is $\frac00$. Differentiate numerator and denominator: $\frac{2e^{2x}}{3\cos3x}\to\frac23$.
? Berapa $\int_0^1\frac{dx}{\sqrt x}$? ¦ What is $\int_0^1\frac{dx}{\sqrt x}$?
+ 2
- Integral ini divergen ¦ This integral diverges
- 1
- $\frac12$
^ Di sini $p=\frac12<1$, jadi ia konvergen di 0. Nilainya $\left[2\sqrt x\right]_0^1=2$. ¦ Here $p=\frac12<1$, so it converges at 0. Its value is $\left[2\sqrt x\right]_0^1=2$.
? Berapa $\int_1^\infty\frac{dx}{\sqrt x}$? ¦ What is $\int_1^\infty\frac{dx}{\sqrt x}$?
+ Integral ini divergen ¦ This integral diverges
- 2
- $-2$
- 1
^ Sampai $\infty$ dibutuhkan $p>1$, dan di sini $p=\frac12$. Fungsinya menuju nol, tetapi terlalu lambat. ¦ Up to $\infty$ we need $p>1$, and here $p=\frac12$. The function goes to zero, but too slowly.
? Berapa $\int_{-1}^1\frac{dx}x$? ¦ What is $\int_{-1}^1\frac{dx}x$?
+ Integral ini divergen ¦ This integral diverges
- 0
- $2$
- $\ln2$
^ Bagi di 0. Setiap sisinya harus konvergen sendiri, dan keduanya tidak. Karena itu simetrinya tidak boleh dipakai untuk mengatakan bahwa hasilnya nol. ¦ Split at 0. Each side must converge by itself, and neither does. That is why symmetry may not be used to claim that the result is zero.
? Berapa $\lim_{x\to\infty}\frac{\ln x}{x^{0.01}}$? ¦ What is $\lim_{x\to\infty}\frac{\ln x}{x^{0.01}}$?
+ 0
- $\infty$
- 1
- 100
^ Setiap pangkat positif akhirnya mengalahkan logaritma. L'Hôpital memberi $\frac{1/x}{0.01x^{-0.99}}=\frac{100}{x^{0.01}}\to0$, walaupun sangat lambat. ¦ Every positive power eventually beats the logarithm. L'Hôpital gives $\frac{1/x}{0.01x^{-0.99}}=\frac{100}{x^{0.01}}\to0$, although very slowly.
? Berapa $\int_0^\infty e^{-3t}dt$? ¦ What is $\int_0^\infty e^{-3t}dt$?
+ $\frac13$
- 3
- 1
- $\infty$
^ $\left[-\frac13e^{-3t}\right]_0^\infty=0-\left(-\frac13\right)$. ¦ $\left[-\frac13e^{-3t}\right]_0^\infty=0-\left(-\frac13\right)$, because the exponential vanishes at infinity.
`),

lesson('ka-deret', 'ka-takhingga', 'Deret tak hingga dan Taylor ¦ Infinite series and Taylor', 'Bab ini menjelaskan kapan jumlah dari tak hingga banyaknya bilangan punya nilai, dan bagaimana sebuah fungsi bisa ditulis sebagai polinom yang tidak pernah berakhir. Ia juga memberi batas galat kalau deretnya dihentikan. ¦ This chapter explains when a sum of infinitely many numbers has a value, and how a function can be written as a polynomial that never ends. It also gives a bound on the error when the series is cut off.', String.raw`
. Sebuah komputer pada dasarnya hanya bisa menjumlahkan dan mengalikan. Bagaimana ia bisa menghitung $\sin1$? Jawabannya: ia mengganti sinus dengan sebuah polinom yang cukup panjang. Di bab [aproksimasi](#/math/lessons/ka-aproksimasi) kita memakai polinom berderajat satu dan dua. Sekarang kita terus menambah suku. ¦ At heart a computer can only add and multiply. How can it compute $\sin1$? The answer: it replaces the sine by a polynomial that is long enough. In the chapter on [approximation](#/math/lessons/ka-aproksimasi) we used polynomials of degree one and two. Now we keep adding terms.
. Untuk itu kita harus menjawab pertanyaan yang lebih dasar dulu: apa artinya menjumlahkan **tak hingga** banyaknya bilangan? ¦ For that we must first answer a more basic question: what does it mean to add **infinitely** many numbers?
# Kapan jumlah tak hingga punya nilai ¦ When an infinite sum has a value
. Kita tidak bisa menjumlahkan tak hingga kali. Yang bisa kita lakukan adalah menjumlahkan $n$ suku yang pertama, dan melihat apa yang terjadi kalau $n$ bertambah besar. ¦ We cannot add infinitely many times. What we can do is add the first $n$ terms, and see what happens as $n$ grows.
: Deret dan jumlah parsial ¦ Series and partial sum :: deret adalah jumlah tak hingga $a_1+a_2+a_3+\dots$, ditulis $\sum a_k$. Jumlah parsial $s_n$ adalah jumlah $n$ suku yang pertama. ¦ a series is an infinite sum $a_1+a_2+a_3+\dots$, written $\sum a_k$. The partial sum $s_n$ is the sum of the first $n$ terms.
: Deret konvergen ¦ Convergent series :: deret yang jumlah parsialnya punya limit yang berhingga. Limit itu disebut jumlah deretnya. Deret yang lain disebut **divergen**. ¦ a series whose partial sums have a finite limit. That limit is called the sum of the series. Any other series is called **divergent**.
. Contoh yang terpenting adalah **deret geometri**, dengan perbandingan $r$ yang tetap antara dua suku yang berurutan. Sebut $s=1+r+\dots+r^n$. Maka $rs=r+\dots+r^{n+1}$, dan kalau dikurangkan hampir semua suku saling menghapus: $(1-r)s=1-r^{n+1}$. Untuk $|r|<1$ pangkat $r^{n+1}$ menuju nol, jadi ¦ The most important example is the **geometric series**, with a fixed ratio $r$ between two consecutive terms. Call $s=1+r+\dots+r^n$. Then $rs=r+\dots+r^{n+1}$, and on subtracting almost all terms cancel: $(1-r)s=1-r^{n+1}$. For $|r|<1$ the power $r^{n+1}$ goes to zero, so
= \sum_{k=0}^nr^k=\frac{1-r^{n+1}}{1-r}\ \to\ \frac1{1-r}\quad\text{(}|r|<1\text{)}
. Supaya sebuah deret konvergen, sukunya harus menuju nol. Tetapi itu **tidak cukup**. Deret harmonik $1+\frac12+\frac13+\dots$ divergen, walaupun sukunya menuju nol. Persegi panjang dengan luas $\frac1k$ menutupi daerah di bawah $\frac1x$, dan $\int_1^\infty\frac{dx}x$ tak hingga menurut bab [integral tak wajar](#/math/lessons/ka-takwajar). Perbandingan yang sama menunjukkan bahwa $\sum\frac1{k^p}$ konvergen tepat kalau $p>1$. ¦ For a series to converge, its terms must go to zero. But that is **not enough**. The harmonic series $1+\frac12+\frac13+\dots$ diverges, although its terms go to zero. Rectangles of area $\frac1k$ cover the region under $\frac1x$, and $\int_1^\infty\frac{dx}x$ is infinite by the chapter on [improper integrals](#/math/lessons/ka-takwajar). The same comparison shows that $\sum\frac1{k^p}$ converges exactly when $p>1$.
. Untuk deret yang lain ada sebuah uji yang membandingkannya dengan deret geometri. ¦ For other series there is a test that compares them with a geometric series.
{! (Uji rasio) Kalau $\left|\frac{a_{k+1}}{a_k}\right|\to\rho$ untuk $k\to\infty$, maka $\sum a_k$ konvergen untuk $\rho<1$ dan divergen untuk $\rho>1$. ¦ (Ratio test) If $\left|\frac{a_{k+1}}{a_k}\right|\to\rho$ as $k\to\infty$, then $\sum a_k$ converges for $\rho<1$ and diverges for $\rho>1$.
. **Asumsi:** $a_k\ne0$ untuk $k$ yang besar. Kita juga memakai: kalau $\sum|a_k|$ konvergen, $\sum a_k$ konvergen. Itu mengikuti dari uji banding, karena $0\le a_k+|a_k|\le2|a_k|$. ¦ **Assumption:** $a_k\ne0$ for large $k$. We also use: if $\sum|a_k|$ converges, then $\sum a_k$ converges. That follows from the comparison test, because $0\le a_k+|a_k|\le2|a_k|$.
. **Langkah 1: $\rho<1$.** Pilih bilangan $r$ di antara $\rho$ dan 1. Mulai suatu nomor $N$ rasionya selalu lebih kecil dari $r$, jadi $|a_{N+1}|<r|a_N|$, $|a_{N+2}|<r^2|a_N|$, dan seterusnya. Mulai dari sana sukunya lebih kecil daripada suku deret geometri yang konvergen. ¦ **Step 1: $\rho<1$.** Choose a number $r$ between $\rho$ and 1. From some number $N$ on the ratio is always smaller than $r$, so $|a_{N+1}|<r|a_N|$, $|a_{N+2}|<r^2|a_N|$, and so on. From there on the terms are smaller than those of a convergent geometric series.
. **Langkah 2: $\rho>1$.** Mulai suatu nomor setiap suku lebih besar dari yang sebelumnya. Sukunya jadi tidak menuju nol, dan deretnya divergen. $\blacksquare$ ¦ **Step 2: $\rho>1$.** From some number on every term is larger than the one before it. So the terms do not go to zero, and the series diverges. $\blacksquare$
. **Batas berlakunya:** untuk $\rho=1$ uji ini tidak memberi jawaban. $\sum\frac1k$ divergen dan $\sum\frac1{k^2}$ konvergen, padahal keduanya punya $\rho=1$. ¦ **Where it stops:** for $\rho=1$ the test gives no answer. $\sum\frac1k$ diverges and $\sum\frac1{k^2}$ converges, although both have $\rho=1$.
}
: Deret pangkat dan jari-jari konvergensi ¦ Power series and radius of convergence :: deret pangkat adalah $\sum c_kx^k$, sebuah polinom yang tidak berakhir. Jari-jari konvergensinya $R$ adalah bilangan sehingga deretnya konvergen untuk $|x|<R$ dan divergen untuk $|x|>R$. ¦ a power series is $\sum c_kx^k$, a polynomial without end. Its radius of convergence $R$ is the number such that the series converges for $|x|<R$ and diverges for $|x|>R$.
. Uji rasio biasanya langsung memberi $R$. Di dalam jari-jari itu sebuah deret pangkat boleh diturunkan dan diintegralkan suku demi suku, seperti polinom biasa. Fakta itu kita terima di sini tanpa bukti. ¦ The ratio test usually gives $R$ at once. Within that radius a power series may be differentiated and integrated term by term, like an ordinary polynomial. We accept that fact here without proof.
# Deret Taylor dan sisanya ¦ Taylor series and the remainder
. Sekarang kita mencari polinom yang cocok dengan $f$ di titik $a$, bukan hanya dalam nilai, kemiringan dan kelengkungannya, tetapi dalam $n$ turunan yang pertama. Turunan ke-$k$ dari $c_k(x-a)^k$ adalah $k!\,c_k$. Jadi kita harus memilih $c_k=\frac{f^{(k)}(a)}{k!}$, dengan $f^{(k)}$ turunan ke-$k$ dan $k!=1\cdot2\cdots k$. ¦ Now we look for a polynomial that agrees with $f$ at the point $a$, not only in value, slope and bending, but in the first $n$ derivatives. The $k$-th derivative of $c_k(x-a)^k$ is $k!\,c_k$. So we must choose $c_k=\frac{f^{(k)}(a)}{k!}$, with $f^{(k)}$ the $k$-th derivative and $k!=1\cdot2\cdots k$.
: Polinom Taylor ¦ Taylor polynomial :: $P_n(x)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x-a)^k$. Kalau sukunya diteruskan tanpa akhir, ia disebut deret Taylor. ¦ $P_n(x)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x-a)^k$. If the terms go on without end, it is called the Taylor series.
{! (Taylor) $f(x)=P_n(x)+R_n$, dengan sisa $R_n=\frac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}$ untuk suatu $c$ di antara $a$ dan $x$. ¦ (Taylor) $f(x)=P_n(x)+R_n$, with the remainder $R_n=\frac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}$ for some $c$ between $a$ and $x$.
. **Asumsi:** $f$ punya $n+1$ turunan di antara $a$ dan $x$, termasuk di kedua titik itu. ¦ **Assumption:** $f$ has $n+1$ derivatives between $a$ and $x$, including at those two points.
. **Langkah 1: beri nama sisanya.** Tahan $x$ tetap, dan sebut $K$ bilangan dengan $f(x)=P_n(x)+K(x-a)^{n+1}$. Kita harus mencari $K$. ¦ **Step 1: name the remainder.** Keep $x$ fixed, and call $K$ the number with $f(x)=P_n(x)+K(x-a)^{n+1}$. We must find $K$.
. **Langkah 2: fungsi dengan banyak nol.** Ambil $\phi(t)=f(t)-P_n(t)-K(t-a)^{n+1}$. Menurut pilihan $P_n$, $\phi$ dan $n$ turunannya yang pertama nol di $t=a$. Menurut pilihan $K$, $\phi(x)=0$ juga. ¦ **Step 2: a function with many zeros.** Take $\phi(t)=f(t)-P_n(t)-K(t-a)^{n+1}$. By the choice of $P_n$, $\phi$ and its first $n$ derivatives are zero at $t=a$. By the choice of $K$, $\phi(x)=0$ as well.
. **Langkah 3: teorema Rolle, berkali-kali.** $\phi$ nol di $a$ dan $x$, jadi $\phi'(c_1)=0$ di antaranya. $\phi'$ nol di $a$ dan $c_1$, jadi $\phi''(c_2)=0$ di antaranya. Teruskan sampai $\phi^{(n+1)}(c)=0$. ¦ **Step 3: Rolle’s theorem, many times.** $\phi$ is zero at $a$ and $x$, so $\phi'(c_1)=0$ in between. $\phi'$ is zero at $a$ and $c_1$, so $\phi''(c_2)=0$ in between. Go on until $\phi^{(n+1)}(c)=0$.
. **Langkah 4: baca $K$.** Turunan ke-$(n+1)$ dari $P_n$ nol, dan dari $(t-a)^{n+1}$ adalah $(n+1)!$. Jadi $f^{(n+1)}(c)=(n+1)!\,K$. $\blacksquare$ ¦ **Step 4: read off $K$.** The $(n+1)$-th derivative of $P_n$ is zero, and that of $(t-a)^{n+1}$ is $(n+1)!$. So $f^{(n+1)}(c)=(n+1)!\,K$. $\blacksquare$
. **Artinya.** Sisanya kelihatan seperti suku berikutnya, tetapi dengan turunan di suatu titik $c$ yang tidak diketahui. Kalau kita tahu batas untuk turunan itu, kita punya batas untuk galatnya. ¦ **What it means.** The remainder looks like the next term, but with the derivative at some unknown point $c$. If we know a bound for that derivative, we have a bound for the error.
. **Batas berlakunya:** sebuah deret Taylor bisa konvergen ke fungsi yang **salah**. $e^{-1/x^2}$, dengan nilai 0 di $x=0$, punya semua turunan nol di 0, jadi deret Taylornya nol di mana-mana. Deretnya sama dengan $f$ hanya kalau $R_n\to0$. ¦ **Where it stops:** a Taylor series can converge to the **wrong** function. $e^{-1/x^2}$, with the value 0 at $x=0$, has all derivatives zero at 0, so its Taylor series is zero everywhere. The series equals $f$ only if $R_n\to0$.
}
. Lima deret berikut, semuanya di sekitar $a=0$, dipakai terus-menerus. Untuk tiga yang pertama $R=\infty$: $k!$ di penyebutnya mengalahkan pangkat apa pun. Untuk dua yang terakhir $R=1$. ¦ The following five series, all around $a=0$, are used constantly. For the first three $R=\infty$: the $k!$ in the denominator beats any power. For the last two $R=1$.
= e^x=\sum\frac{x^k}{k!},\quad\sin x=\sum\frac{(-1)^kx^{2k+1}}{(2k+1)!},\quad\cos x=\sum\frac{(-1)^kx^{2k}}{(2k)!}\quad\text{(}R=\infty\text{)}
= \ln(1+x)=\sum_{k\ge1}\frac{(-1)^{k+1}x^k}k,\quad\arctan x=\sum\frac{(-1)^kx^{2k+1}}{2k+1}\quad\text{(}R=1\text{)}
. Dua yang terakhir didapat dari deret geometri tanpa menghitung satu turunan pun. $\frac1{1+x}=1-x+x^2-\dots$, dan integral suku demi suku memberi $\ln(1+x)$. Dengan $x^2$ sebagai pengganti $x$ didapat $\frac1{1+x^2}$, dan integralnya $\arctan x$. ¦ The last two come from the geometric series without computing a single derivative. $\frac1{1+x}=1-x+x^2-\dots$, and integrating term by term gives $\ln(1+x)$. With $x^2$ in place of $x$ we get $\frac1{1+x^2}$, whose integral is $\arctan x$.
& ka-taylor Polinom Taylor $\sin x$ dan $\ln(1+x)$. Yang satu akhirnya menang di mana-mana, yang lain nggak pernah lewat dari 1. ¦ Taylor polynomials of $\sin x$ and $\ln(1+x)$. One eventually wins everywhere, the other never gets past 1.
{= (a) Berapa suku yang dibutuhkan untuk $\sin1$ sampai $10^{-6}$? (b) Hitung $\int_0^1e^{-x^2}dx$ sampai $10^{-3}$. ¦ (a) How many terms are needed for $\sin1$ to within $10^{-6}$? (b) Compute $\int_0^1e^{-x^2}dx$ to within $10^{-3}$.
. **(a)** Semua turunan sinus besarnya paling banyak 1. Kalau suku berikutnya $\frac{x^m}{m!}$, galatnya di $x=1$ jadi paling besar $\frac1{m!}$. $\frac1{9!}=2.8\cdot10^{-6}$ masih terlalu besar, dan $\frac1{11!}=2.5\cdot10^{-8}$ cukup. Jadi kita membutuhkan suku $x$, $x^3$, $x^5$, $x^7$ dan $x^9$: lima suku. ¦ **(a)** All derivatives of the sine are at most 1 in size. If the next term is $\frac{x^m}{m!}$, the error at $x=1$ is therefore at most $\frac1{m!}$. $\frac1{9!}=2.8\cdot10^{-6}$ is still too large, and $\frac1{11!}=2.5\cdot10^{-8}$ is enough. So we need the terms in $x$, $x^3$, $x^5$, $x^7$ and $x^9$: five terms.
. **(b)** Ganti $x$ dengan $-x^2$ di deret $e^x$, dan integralkan suku demi suku dari 0 sampai 1: ¦ **(b)** Replace $x$ by $-x^2$ in the series for $e^x$, and integrate term by term from 0 to 1:
= 1-\tfrac13+\tfrac1{10}-\tfrac1{42}+\tfrac1{216}-\dots
. Tandanya berganti-ganti dan sukunya terus mengecil. Karena itu jumlah parsialnya berayun di sekitar jawabannya, dan galatnya lebih kecil dari suku pertama yang dibuang, $\frac1{1320}$. Lima suku memberi $0.7475$. Nilai yang tepat 0.7468. ¦ The signs alternate and the terms keep shrinking. So the partial sums swing around the answer, and the error is smaller than the first term left out, $\frac1{1320}$. Five terms give $0.7475$. The exact value is 0.7468.
}
# Rumus Euler ¦ Euler's formula
. Deret pangkat hanya memakai penjumlahan dan perkalian, jadi kita juga boleh memasukkan bilangan kompleks. Ingat bahwa $i$ adalah bilangan dengan $i^2=-1$, jadi $i^3=-i$ dan $i^4=1$. ¦ A power series uses only addition and multiplication, so we may also put in complex numbers. Recall that $i$ is the number with $i^2=-1$, so $i^3=-i$ and $i^4=1$.
{= Masukkan $x=i\theta$, dengan $\theta$ bilangan real, ke dalam deret $e^x$. ¦ Put $x=i\theta$, with $\theta$ a real number, into the series for $e^x$.
. **Kumpulkan** suku dengan pangkat genap dan suku dengan pangkat ganjil. Yang genap real, dan yang ganjil punya faktor $i$: ¦ **Collect** the terms with even powers and those with odd powers. The even ones are real, and the odd ones have a factor $i$:
= e^{i\theta}=\left(1-\frac{\theta^2}{2!}+\frac{\theta^4}{4!}-\dots\right)+i\left(\theta-\frac{\theta^3}{3!}+\dots\right)=\cos\theta+i\sin\theta
. **Mengapa boleh.** Mengubah urutan suku diperbolehkan karena $\sum\frac{|\theta|^k}{k!}$ konvergen. Tantangan terakhir menunjukkan apa yang terjadi kalau syarat itu tidak dipenuhi. ¦ **Why this is allowed.** Changing the order of terms is permitted because $\sum\frac{|\theta|^k}{k!}$ converges. The last challenge shows what happens if that condition is not met.
. **Artinya.** $e^{i\theta}$ adalah titik di lingkaran berjari-jari 1 pada sudut $\theta$. Fasor di rangkaian AC, analisis Fourier dan gelombang di mekanika kuantum semuanya memakai baris ini. ¦ **What it means.** $e^{i\theta}$ is the point on the circle of radius 1 at the angle $\theta$. Phasors in AC circuits, Fourier analysis and the waves of quantum mechanics all use this line.
}
# Seberapa cepat sebuah deret ¦ How fast a series is
. Bahwa sebuah deret konvergen belum berarti bahwa ia berguna untuk menghitung. Program berikut membandingkan beberapa deret. ¦ That a series converges does not yet mean that it is useful for computing. The following program compares several series.
$ series.py
> series
. $\sum\frac1{k^2}$ konvergen dengan lambat: seribu suku hanya memberi tiga angka yang benar. Tetapi kita bisa menaksir ekor yang dibuang dengan sebuah integral, dan menambahkannya. Dengan cara itu seratus suku sudah memberi enam angka. ¦ $\sum\frac1{k^2}$ converges slowly: a thousand terms give only three correct figures. But we can estimate the tail that was left out with an integral, and add it. In that way a hundred terms already give six figures.
# Ringkasan ¦ Summary
| Hal ¦ Item | Isinya ¦ What it says |
| Deret geometri ¦ Geometric series | $\sum r^k=\frac1{1-r}$ untuk $\lvert r\rvert<1$ ¦ $\sum r^k=\frac1{1-r}$ for $\lvert r\rvert<1$ |
| $\sum\frac1{k^p}$ | Konvergen tepat kalau $p>1$ ¦ Convergent exactly when $p>1$ |
| Uji rasio ¦ Ratio test | $\rho<1$ konvergen, $\rho>1$ divergen, $\rho=1$ tidak ada jawaban ¦ $\rho<1$ convergent, $\rho>1$ divergent, $\rho=1$ no answer |
| Koefisien Taylor ¦ Taylor coefficient | $c_k=\frac{f^{(k)}(a)}{k!}$ |
| Sisa ¦ Remainder | $R_n=\frac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}$ |
| Euler ¦ Euler’s formula | $e^{i\theta}=\cos\theta+i\sin\theta$ |
# Tantangan ¦ Challenges
{ **$e$ bukan pecahan.** Buktikan bahwa $e$ irasional, jadi tidak bisa ditulis sebagai $\frac pq$ dengan bilangan bulat $p$ dan $q$. ¦ **$e$ is not a fraction.** Prove that $e$ is irrational, so cannot be written as $\frac pq$ with whole numbers $p$ and $q$.
. **Langkah 1: andaikan bisa.** Kalikan $e=\sum\frac1{k!}$ dengan $q!$. Kalau $e=\frac pq$, $q!\,e$ bilangan bulat. Suku-suku dengan $k\le q$ juga menjadi bilangan bulat. Jadi sisanya, suku-suku dengan $k>q$, harus bilangan bulat pula. ¦ **Step 1: suppose it can.** Multiply $e=\sum\frac1{k!}$ by $q!$. If $e=\frac pq$, then $q!\,e$ is a whole number. The terms with $k\le q$ also become whole numbers. So the rest, the terms with $k>q$, must be a whole number too.
. **Langkah 2: taksir sisanya.** Sisa itu positif, dan lebih kecil dari sebuah deret geometri: ¦ **Step 2: estimate the rest.** That rest is positive, and smaller than a geometric series:
= 0<\frac1{q+1}+\frac1{(q+1)(q+2)}+\dots<\frac1{q+1}+\frac1{(q+1)^2}+\dots=\frac1q\le1
. **Langkah 3: pertentangan.** Tidak ada bilangan bulat di antara 0 dan 1. $\blacksquare$ ¦ **Step 3: a contradiction.** There is no whole number between 0 and 1. $\blacksquare$
}
{ **Menurunkan sebuah deret.** Hitung $\sum_{k=1}^\infty\frac k{2^k}$ dan $\sum_{k=1}^\infty\frac{k^2}{2^k}$. ¦ **Differentiating a series.** Compute $\sum_{k=1}^\infty\frac k{2^k}$ and $\sum_{k=1}^\infty\frac{k^2}{2^k}$.
. **Yang pertama.** Mulai dari $\frac1{1-x}=\sum x^k$. Turunkan kedua ruas, dan kalikan dengan $x$: $\sum kx^k=\frac{x}{(1-x)^2}$. Di $x=\frac12$ nilainya 2. ¦ **The first.** Start from $\frac1{1-x}=\sum x^k$. Differentiate both sides, and multiply by $x$: $\sum kx^k=\frac{x}{(1-x)^2}$. At $x=\frac12$ its value is 2.
. **Yang kedua.** Lakukan hal yang sama sekali lagi: $\sum k^2x^k=\frac{x(1+x)}{(1-x)^3}$. Di $x=\frac12$ nilainya 6. ¦ **The second.** Do the same once more: $\sum k^2x^k=\frac{x(1+x)}{(1-x)^3}$. At $x=\frac12$ its value is 6.
}
{ **Urutan yang berpengaruh.** Diketahui bahwa $1-\frac12+\frac13-\frac14+\dots=\ln2$. Tunjukkan bahwa suku-suku yang sama, dalam urutan yang lain, bisa berjumlah $\frac{\ln2}2$. ¦ **An order that matters.** It is known that $1-\frac12+\frac13-\frac14+\dots=\ln2$. Show that the same terms, in another order, can add up to $\frac{\ln2}2$.
. **Urutan yang baru.** Ambil bergantian satu suku positif dan dua suku negatif. Gabungkan setiap suku positif dengan suku negatif yang pertama sesudahnya: ¦ **The new order.** Take in turn one positive and two negative terms. Combine each positive term with the first negative one after it:
= \left(1-\tfrac12\right)-\tfrac14+\left(\tfrac13-\tfrac16\right)-\tfrac18+\dots=\tfrac12-\tfrac14+\tfrac16-\tfrac18+\dots=\tfrac12\ln2\qquad\blacksquare
. **Sebabnya.** Setiap suku dipakai tepat sekali, tetapi jumlahnya berubah. Penjumlahan tak hingga hanya tidak bergantung pada urutannya kalau $\sum|a_k|$ konvergen. Di sini jumlah itu adalah deret harmonik, yang divergen. ¦ **The reason.** Every term is used exactly once, but the sum has changed. An infinite sum is independent of its order only if $\sum|a_k|$ converges. Here that sum is the harmonic series, which diverges.
}
? Berapa $1+\frac13+\frac19+\frac1{27}+\dots$? ¦ What is $1+\frac13+\frac19+\frac1{27}+\dots$?
+ $\frac32$
- 2
- $\frac43$
- $\infty$
^ Ini deret geometri dengan $r=\frac13$, jadi jumlahnya $\frac1{1-1/3}$. ¦ This is a geometric series with $r=\frac13$, so its sum is $\frac1{1-1/3}$.
? Berapa jari-jari konvergensi dari $\sum\frac{x^k}{3^k}$? ¦ What is the radius of convergence of $\sum\frac{x^k}{3^k}$?
+ 3
- $\frac13$
- 1
- $\infty$
^ Ini deret geometri dengan perbandingan $\frac x3$, yang konvergen tepat kalau $\left|\frac x3\right|<1$. ¦ This is a geometric series with the ratio $\frac x3$, which converges exactly when $\left|\frac x3\right|<1$.
? Apa suku $x^4$ di deret Taylor dari $\cos(x^2)$? ¦ What is the $x^4$ term in the Taylor series of $\cos(x^2)$?
+ $-\frac{x^4}2$
- $\frac{x^4}{24}$
- 0
- $\frac{x^4}2$
^ Masukkan $x^2$ ke $\cos u=1-\frac{u^2}2+\dots$: $1-\frac{(x^2)^2}2+\dots$ ¦ Put $x^2$ into $\cos u=1-\frac{u^2}2+\dots$: this gives $1-\frac{(x^2)^2}2+\dots$
? Bagaimana dengan deret $\sum\frac{k!}{10^k}$? ¦ What about the series $\sum\frac{k!}{10^k}$?
+ Deret ini divergen ¦ This series diverges
- Ia konvergen, karena $10^k$ tumbuh dengan cepat ¦ It converges, because $10^k$ grows fast
- Ia konvergen ke $e^{10}$ ¦ It converges to $e^{10}$
- Uji rasio tidak memberi jawaban ¦ The ratio test gives no answer
^ Perbandingan dua suku yang berurutan adalah $\frac{k+1}{10}$, dan itu tumbuh tanpa batas. Mulai $k=10$ sukunya bertambah besar. ¦ The ratio of two consecutive terms is $\frac{k+1}{10}$, which grows without bound. From $k=10$ on the terms increase.
? Berapa $e^{i\pi}+1$? ¦ What is $e^{i\pi}+1$?
+ 0
- 2
- $i$
- $-2$
^ Rumus Euler memberi $e^{i\pi}=\cos\pi+i\sin\pi=-1$. ¦ Euler’s formula gives $e^{i\pi}=\cos\pi+i\sin\pi=-1$.
? Berapa turunan kelima $f^{(5)}(0)$ dari $f(x)=\arctan x$? ¦ What is the fifth derivative $f^{(5)}(0)$ of $f(x)=\arctan x$?
+ 24
- $\frac15$
- 0
- 120
^ Koefisien $x^5$ di deretnya $\frac15$, dan koefisien itu sama dengan $\frac{f^{(5)}(0)}{5!}$. Jadi $f^{(5)}(0)=5!\cdot\frac15$. ¦ The coefficient of $x^5$ in the series is $\frac15$, and that coefficient equals $\frac{f^{(5)}(0)}{5!}$. So $f^{(5)}(0)=5!\cdot\frac15$.
`),
];
