// Exam and olympiad problems of the multivariable calculus lessons; format in ../circuits/exam.js.
// tests/multivariable.test.js works out every answer a second way.
import { exam, part, r } from '../circuits/exam.js';

const { PI, acos, exp, log, log2, sin, sqrt } = Math;
const D = PI / 180;
const src = (name, year) => ({ source: { name, url: `https://kskedlaya.org/putnam-archive/${year}s.pdf` } });
const hot = 100 * exp(-0.9);

const SPACE = [
  exam('mv-x-tetrahedron', 'mv-vektor', 30, ['Satu tetrahedron, lima ukuran', 'One tetrahedron, five measurements'],
    [r`Sebuah **tetrahedron** adalah benda dengan empat titik sudut dan empat segitiga sebagai sisinya. Titik-titik sudutnya di sini

$$A(1,0,2),\quad B(3,1,0),\quad C(0,2,1),\quad D(2,3,4)$$

Tulis $\vec{AB}$ untuk vektor dari $A$ ke $B$, jadi $\vec{AB}=B-A$. Dua hasil kali dari vektor cukup untuk semua bagian. **Hasil kali titik** memberi sudut: $\vec u\cdot\vec v=\lvert\vec u\rvert\lvert\vec v\rvert\cos\theta$. **Hasil kali silang** $\vec u\times\vec v$ adalah sebuah vektor yang tegak lurus ke keduanya, dan panjangnya sama dengan luas jajar genjang yang dibentuk $\vec u$ dan $\vec v$.`, r`A **tetrahedron** is a solid with four corners and four triangles as its faces. Its corners here are

$$A(1,0,2),\quad B(3,1,0),\quad C(0,2,1),\quad D(2,3,4)$$

Write $\vec{AB}$ for the vector from $A$ to $B$, so $\vec{AB}=B-A$. Two products of vectors are enough for all parts. The **dot product** gives angles: $\vec u\cdot\vec v=\lvert\vec u\rvert\lvert\vec v\rvert\cos\theta$. The **cross product** $\vec u\times\vec v$ is a vector perpendicular to both, and its length equals the area of the parallelogram formed by $\vec u$ and $\vec v$.`], {},
    [r`Hitung $\vec{AB}\times\vec{AC}$ sekali. Kamu bisa memakainya di tiga bagian.`, r`Compute $\vec{AB}\times\vec{AC}$ once. You can use it in three parts.`],
    part([r`Berapa besar sudut di $A$ di antara sisi $AB$ dan $AC$?`, r`How large is the angle at $A$ between the edges $AB$ and $AC$?`], '°', acos(2 / (3 * sqrt(6))) / D, [r`$\vec{AB}=(2,1,-2)$ dengan panjang 3, dan $\vec{AC}=(-1,2,-1)$ dengan panjang $\sqrt6$. Hasil kali titiknya $-2+2+2=2$. Jadi

$$\cos\theta=\frac2{3\sqrt6}=0.272\quad\Rightarrow\quad\theta=74.2°$$`, r`$\vec{AB}=(2,1,-2)$ with length 3, and $\vec{AC}=(-1,2,-1)$ with length $\sqrt6$. Their dot product is $-2+2+2=2$. So

$$\cos\theta=\frac2{3\sqrt6}=0.272\quad\Rightarrow\quad\theta=74.2°$$`]),
    part([r`Berapa luas segitiga $ABC$?`, r`What is the area of the triangle $ABC$?`], '', sqrt(50) / 2, [r`$\vec{AB}\times\vec{AC}=(3,4,5)$, dengan panjang $\sqrt{50}$. Segitiganya adalah separuh dari jajar genjang itu, jadi luasnya $\frac{\sqrt{50}}2=3.54$.`, r`$\vec{AB}\times\vec{AC}=(3,4,5)$, with length $\sqrt{50}$. The triangle is half of that parallelogram, so its area is $\frac{\sqrt{50}}2=3.54$.`]),
    part([r`Berapa volume tetrahedron itu?`, r`What is the volume of the tetrahedron?`], '', 25 / 6, [r`Hasil kali tripel $(\vec{AB}\times\vec{AC})\cdot\vec{AD}$ memberi volume balok miring yang dibentuk ketiga vektor, dan tetrahedronnya seperenam dari itu. Dengan $\vec{AD}=(1,3,2)$:

$$V=\frac16\lvert(3,4,5)\cdot(1,3,2)\rvert=\frac{3+12+10}6=\frac{25}6=4.17$$`, r`The triple product $(\vec{AB}\times\vec{AC})\cdot\vec{AD}$ gives the volume of the slanted box formed by the three vectors, and the tetrahedron is a sixth of that. With $\vec{AD}=(1,3,2)$:

$$V=\frac16\lvert(3,4,5)\cdot(1,3,2)\rvert=\frac{3+12+10}6=\frac{25}6=4.17$$`]),
    part([r`Berapa jarak dari $D$ ke bidang yang memuat $A$, $B$, dan $C$?`, r`What is the distance from $D$ to the plane containing $A$, $B$ and $C$?`], '', 25 / sqrt(50), [r`Vektor $\vec n=(3,4,5)$ tegak lurus ke bidang itu. Jaraknya adalah panjang bayangan $\vec{AD}$ di arah $\vec n$:

$$\frac{\lvert\vec n\cdot\vec{AD}\rvert}{\lvert\vec n\rvert}=\frac{25}{\sqrt{50}}=3.54$$

Periksa: volumenya sepertiga luas alas kali tinggi, $\frac13\cdot3.54\cdot3.54=4.17$.`, r`The vector $\vec n=(3,4,5)$ is perpendicular to that plane. The distance is the length of the projection of $\vec{AD}$ on the direction of $\vec n$:

$$\frac{\lvert\vec n\cdot\vec{AD}\rvert}{\lvert\vec n\rvert}=\frac{25}{\sqrt{50}}=3.54$$

Check: the volume is a third of the base area times the height, $\frac13\cdot3.54\cdot3.54=4.17$.`]),
    part([r`Garis lewat $A$ dan $B$ dan garis lewat $C$ dan $D$ tidak berpotongan. Berapa jarak terdekat di antara kedua garis itu?`, r`The line through $A$ and $B$ and the line through $C$ and $D$ do not meet. What is the shortest distance between those two lines?`], '', sqrt(5), [r`Ruas penghubung yang terpendek tegak lurus ke kedua garis. Arahnya

$$\vec m=\vec{AB}\times\vec{CD}=(2,1,-2)\times(2,1,3)=(5,-10,0)$$

dengan panjang $5\sqrt5$. Bayangan dari vektor penghubung mana pun, misalnya $\vec{AC}$, di arah ini adalah jaraknya: $\frac{\lvert-5-20\rvert}{5\sqrt5}=\sqrt5=2.24$.`, r`The shortest connecting segment is perpendicular to both lines. Its direction is

$$\vec m=\vec{AB}\times\vec{CD}=(2,1,-2)\times(2,1,3)=(5,-10,0)$$

with length $5\sqrt5$. The projection of any connecting vector, such as $\vec{AC}$, on this direction is the distance: $\frac{\lvert-5-20\rvert}{5\sqrt5}=\sqrt5=2.24$.`])),

  exam('mv-x-bidang', 'mv-bidang', 30, ['Dua bidang, lalu tiga', 'Two planes, then three'],
    [r`Persamaan $ax+by+cz=d$ menggambarkan sebuah **bidang** di ruang. Vektor $\vec n=(a,b,c)$, **normal** dari bidang itu, tegak lurus ke bidangnya. Bagian (a) sampai (c) memakai dua bidang:

$$P_1:\;x+2y+2z=6,\qquad P_2:\;3x+4z=10$$

Tiga bidang biasanya bertemu di tepat satu titik, tetapi tidak selalu. Bagian (d) dan (e) tentang sistem berikut, dengan dua bilangan $a$ dan $b$ yang boleh dipilih:

$$x+y+z=2,\qquad2x+y+3z=3,\qquad x+3y+az=b$$`, r`The equation $ax+by+cz=d$ describes a **plane** in space. The vector $\vec n=(a,b,c)$, the **normal** of that plane, is perpendicular to it. Parts (a) to (c) use two planes:

$$P_1:\;x+2y+2z=6,\qquad P_2:\;3x+4z=10$$

Three planes usually meet in exactly one point, but not always. Parts (d) and (e) are about the following system, with two numbers $a$ and $b$ that may be chosen:

$$x+y+z=2,\qquad2x+y+3z=3,\qquad x+3y+az=b$$`], {},
    [r`Untuk (b): vektor dari titik asal ke titik terdekat di garis potongnya tegak lurus ke garis itu, jadi ia kombinasi dari kedua normal.`, r`For (b): the vector from the origin to the nearest point of the line of intersection is perpendicular to that line, so it is a combination of the two normals.`],
    part([r`Berapa sudut di antara kedua bidang $P_1$ dan $P_2$?`, r`What is the angle between the two planes $P_1$ and $P_2$?`], '°', acos(11 / 15) / D, [r`Sudut di antara dua bidang sama dengan sudut di antara kedua normalnya, $\vec n_1=(1,2,2)$ dan $\vec n_2=(3,0,4)$, dengan panjang 3 dan 5:

$$\cos\theta=\frac{3+0+8}{3\cdot5}=\frac{11}{15}\quad\Rightarrow\quad\theta=42.8°$$`, r`The angle between two planes equals the angle between their normals, $\vec n_1=(1,2,2)$ and $\vec n_2=(3,0,4)$, with lengths 3 and 5:

$$\cos\theta=\frac{3+0+8}{3\cdot5}=\frac{11}{15}\quad\Rightarrow\quad\theta=42.8°$$`]),
    part([r`Kedua bidang berpotongan di sebuah garis. Berapa jarak dari titik asal ke garis itu?`, r`The two planes meet in a line. What is the distance from the origin to that line?`], '', sqrt(60 / 13), [r`Titik terdekatnya berbentuk $\vec r=s\vec n_1+t\vec n_2$. Ia harus ada di kedua bidang, jadi $\vec n_1\cdot\vec r=6$ dan $\vec n_2\cdot\vec r=10$:

$$9s+11t=6,\qquad11s+25t=10\quad\Rightarrow\quad s=\frac5{13},\;t=\frac3{13}$$

Lalu $\lvert\vec r\rvert^2=\vec r\cdot(s\vec n_1+t\vec n_2)=6s+10t=\frac{60}{13}$, dan jaraknya 2.15.`, r`The nearest point has the form $\vec r=s\vec n_1+t\vec n_2$. It must lie in both planes, so $\vec n_1\cdot\vec r=6$ and $\vec n_2\cdot\vec r=10$:

$$9s+11t=6,\qquad11s+25t=10\quad\Rightarrow\quad s=\frac5{13},\;t=\frac3{13}$$

Then $\lvert\vec r\rvert^2=\vec r\cdot(s\vec n_1+t\vec n_2)=6s+10t=\frac{60}{13}$, and the distance is 2.15.`]),
    part([r`Titik $(1,1,1)$ dicerminkan terhadap bidang $P_1$. Berapa koordinat $z$ dari bayangannya?`, r`The point $(1,1,1)$ is reflected in the plane $P_1$. What is the $z$ coordinate of its mirror image?`], '', 13 / 9, [r`Untuk $\vec p=(1,1,1)$ nilai $\vec n_1\cdot\vec p-6=5-6=-1$. Langkah tegak lurus ke bidang adalah $-\frac{-1}{\lvert\vec n_1\rvert^2}\vec n_1=\frac19(1,2,2)$. Bayangannya ada dua kali sejauh itu:

$$\vec p\,'=(1,1,1)+\frac29(1,2,2)\quad\Rightarrow\quad z=1+\frac49=1.44$$`, r`For $\vec p=(1,1,1)$ the value $\vec n_1\cdot\vec p-6=5-6=-1$. The step perpendicular to the plane is $-\frac{-1}{\lvert\vec n_1\rvert^2}\vec n_1=\frac19(1,2,2)$. The mirror image is twice as far away:

$$\vec p\,'=(1,1,1)+\frac29(1,2,2)\quad\Rightarrow\quad z=1+\frac49=1.44$$`]),
    part([r`Untuk nilai $a$ yang mana sistem dengan tiga persamaan itu tidak punya jawaban yang tunggal?`, r`For which value of $a$ does the system of three equations not have a unique solution?`], '', -1, [r`Jawabannya tunggal tepat kalau determinan koefisiennya tidak nol. Uraikan menurut baris pertama:

$$\det=(1\cdot a-3\cdot3)-(2a-3)+(6-1)=-a-1$$

Itu nol untuk $a=-1$. Ketiga normal lalu ada di satu bidang.`, r`The solution is unique exactly if the determinant of the coefficients is not zero. Expand along the first row:

$$\det=(1\cdot a-3\cdot3)-(2a-3)+(6-1)=-a-1$$

That is zero for $a=-1$. The three normals then lie in one plane.`], 0),
    part([r`Dengan nilai $a$ itu, untuk $b$ yang mana sistemnya punya tak hingga banyak jawaban?`, r`With that value of $a$, for which $b$ does the system have infinitely many solutions?`], '', 4, [r`Untuk $a=-1$ ruas kiri dari persamaan ketiga adalah kombinasi dari dua yang lain: $5(x+y+z)-2(2x+y+3z)=x+3y-z$. Ruas kanannya harus mengikuti kombinasi yang sama: $b=5\cdot2-2\cdot3=4$.

Ketiga bidang lalu berbagi satu garis. Untuk $b$ yang lain tidak ada jawaban sama sekali.`, r`For $a=-1$ the left side of the third equation is a combination of the other two: $5(x+y+z)-2(2x+y+3z)=x+3y-z$. Its right side must follow the same combination: $b=5\cdot2-2\cdot3=4$.

The three planes then share a line. For any other $b$ there is no solution at all.`], 0)),

  exam('mv-x-kurva', 'mv-kurva', 35, ['Spiral, komet, dan jam', 'A spiral, a comet and a clock'],
    [r`Sebuah titik yang bergerak digambarkan oleh vektor posisinya $\vec r(t)$. Turunannya $\vec v=\dot{\vec r}$ adalah kecepatan, dengan panjang $v$ yang disebut laju, dan $\vec a=\dot{\vec v}$ adalah percepatan. Panjang lintasannya $\int v\,dt$. **Kelengkungan** $\kappa$ mengatakan seberapa tajam lintasannya berbelok. Ia sama dengan satu per jari-jari lingkaran yang paling cocok di titik itu:

$$\kappa=\frac{\lvert\vec v\times\vec a\rvert}{v^3}$$

Bagian (a) dan (b) tentang spiral $\vec r(t)=(e^t\cos t,\;e^t\sin t)$. Bagian lain berdiri sendiri. Di bagian (d) kita memakai bahwa gravitasi matahari selalu menarik ke arah matahari, sehingga $\vec r\times\vec v$ tetap sepanjang orbitnya (hukum Kepler yang kedua).`, r`A moving point is described by its position vector $\vec r(t)$. Its derivative $\vec v=\dot{\vec r}$ is the velocity, with a length $v$ called the speed, and $\vec a=\dot{\vec v}$ is the acceleration. The length of the path is $\int v\,dt$. The **curvature** $\kappa$ says how sharply the path turns. It equals one over the radius of the circle that fits best at that point:

$$\kappa=\frac{\lvert\vec v\times\vec a\rvert}{v^3}$$

Parts (a) and (b) are about the spiral $\vec r(t)=(e^t\cos t,\;e^t\sin t)$. The other parts stand on their own. In part (d) we use that the gravity of the Sun always pulls towards the Sun, so that $\vec r\times\vec v$ is constant along the orbit (Kepler's second law).`], {},
    [r`Untuk (e): di sebuah mangkuk berbentuk sikloida, periode ayunan tidak bergantung pada amplitudonya.`, r`For (e): in a bowl with the shape of a cycloid, the period of a swing does not depend on its amplitude.`],
    part([r`Berapa panjang spiral itu dari $t=0$ sampai $t=\pi$?`, r`What is the length of the spiral from $t=0$ to $t=\pi$?`], '', sqrt(2) * (exp(PI) - 1), [r`$\vec v=e^t(\cos t-\sin t,\;\sin t+\cos t)$. Kuadrat panjangnya $e^{2t}\cdot2$, jadi $v=\sqrt2\,e^t$, dan

$$\int_0^\pi\sqrt2\,e^t\,dt=\sqrt2\left(e^\pi-1\right)=31.3$$`, r`$\vec v=e^t(\cos t-\sin t,\;\sin t+\cos t)$. The square of its length is $e^{2t}\cdot2$, so $v=\sqrt2\,e^t$, and

$$\int_0^\pi\sqrt2\,e^t\,dt=\sqrt2\left(e^\pi-1\right)=31.3$$`]),
    part([r`Berapa sudut di antara $\vec r$ dan $\vec v$ di spiral itu? Tunjukkan bahwa ia sama untuk semua $t$.`, r`What is the angle between $\vec r$ and $\vec v$ on that spiral? Show that it is the same for all $t$.`], '°', 45, [r`$\vec r\cdot\vec v=e^{2t}(\cos^2t+\sin^2t)=e^{2t}$, dengan $\lvert\vec r\rvert=e^t$ dan $v=\sqrt2\,e^t$. Jadi $\cos\theta=\frac{e^{2t}}{e^t\cdot\sqrt2\,e^t}=\frac1{\sqrt2}$, yaitu $45°$ di mana-mana.

Karena itu kurva ini disebut spiral sama sudut.`, r`$\vec r\cdot\vec v=e^{2t}(\cos^2t+\sin^2t)=e^{2t}$, with $\lvert\vec r\rvert=e^t$ and $v=\sqrt2\,e^t$. So $\cos\theta=\frac{e^{2t}}{e^t\cdot\sqrt2\,e^t}=\frac1{\sqrt2}$, that is $45°$ everywhere.

That is why this curve is called the equiangular spiral.`]),
    part([r`Berapa kelengkungan dari kurva $\vec r=(t,t^2,t^3)$ di $t=1$?`, r`What is the curvature of the curve $\vec r=(t,t^2,t^3)$ at $t=1$?`], '', sqrt(76) / 14 ** 1.5, [r`Di $t=1$ berlaku $\vec v=(1,2,3)$ dan $\vec a=(0,2,6)$. Jadi $\vec v\times\vec a=(6,-6,2)$, dengan panjang $\sqrt{76}$, dan $v=\sqrt{14}$.

$$\kappa=\frac{\sqrt{76}}{14^{3/2}}=0.166$$

Lingkaran yang paling cocok di sana punya jari-jari sekitar 6.`, r`At $t=1$ we have $\vec v=(1,2,3)$ and $\vec a=(0,2,6)$. So $\vec v\times\vec a=(6,-6,2)$, with length $\sqrt{76}$, and $v=\sqrt{14}$.

$$\kappa=\frac{\sqrt{76}}{14^{3/2}}=0.166$$

The circle that fits best there has a radius of about 6.`]),
    part([r`Di titik orbitnya yang terdekat ke matahari, 0.59 satuan astronomi, laju komet Halley 54.5 km/s. Berapa lajunya, dalam km/s, di titik yang terjauh, 35.1 satuan astronomi? (Satu satuan astronomi adalah jarak rata-rata bumi ke matahari.)`, r`At the point of its orbit nearest to the Sun, 0.59 astronomical units, the speed of Halley's comet is 54.5 km/s. What is its speed, in km/s, at the farthest point, 35.1 astronomical units? (One astronomical unit is the average distance of the Earth from the Sun.)`], '', (0.59 * 54.5) / 35.1, [r`Di titik terdekat dan titik terjauh jaraknya sedang tidak berubah, jadi $\vec v$ tegak lurus ke $\vec r$. Maka $\lvert\vec r\times\vec v\rvert=rv$, dan nilai ini sama di kedua titik:

$$v=\frac{0.59\cdot54.5}{35.1}=0.916\text{ km/s}$$`, r`At the nearest and the farthest point the distance is momentarily not changing, so $\vec v$ is perpendicular to $\vec r$. Then $\lvert\vec r\times\vec v\rvert=rv$, and this value is the same at both points:

$$v=\frac{0.59\cdot54.5}{35.1}=0.916\text{ km/s}$$`]),
    part([r`Sebuah manik meluncur tanpa gesekan di dalam mangkuk berbentuk sikloida. Kurva itu digambar oleh sebuah titik di tepi roda dengan jari-jari $R=25$ cm yang menggelinding. Berapa periode sebuah ayunan yang **besar**, dengan $g=9.8$ m/s²?`, r`A bead slides without friction in a bowl with the shape of a cycloid. That curve is drawn by a point on the rim of a rolling wheel of radius $R=25$ cm. What is the period of a **large** swing, with $g=9.8$ m/s²?`], 's', 4 * PI * sqrt(0.25 / 9.8), [r`Ukur panjang busur $s$ dari titik terendah. Untuk sikloida ketinggiannya $y=\frac{s^2}{8R}$. Jadi gaya di sepanjang lintasannya $-mg\frac{dy}{ds}=-\frac{mg}{4R}s$, tepat sebanding dengan $s$, seperti di sebuah pegas.

Karena itu ayunannya selalu harmonik, dengan $\omega^2=\frac g{4R}$, dan periodenya

$$T=4\pi\sqrt{\frac Rg}=2.01\text{ s}$$

untuk setiap amplitudo. Huygens memakainya untuk membuat jam yang lebih tepat.`, r`Measure the arc length $s$ from the lowest point. For a cycloid the height is $y=\frac{s^2}{8R}$. So the force along the path is $-mg\frac{dy}{ds}=-\frac{mg}{4R}s$, exactly proportional to $s$, as in a spring.

That is why the swing is always harmonic, with $\omega^2=\frac g{4R}$, and the period is

$$T=4\pi\sqrt{\frac Rg}=2.01\text{ s}$$

for every amplitude. Huygens used this to build more accurate clocks.`])),
];

const CHANGE = [
  exam('mv-x-parsial', 'mv-parsial', 35, ['Taksiran dan toleransi', 'Estimates and tolerances'],
    [r`Untuk sebuah fungsi dari beberapa peubah, **turunan parsial** $f_x=\frac{\partial f}{\partial x}$ adalah turunan terhadap $x$ sementara peubah lain dianggap tetap. $f_{xy}$ berarti menurunkan dulu terhadap $x$ dan lalu terhadap $y$.

Di dekat sebuah titik fungsinya hampir linear. **Aproksimasi linear** di titik $(a,b)$ adalah

$$f(a+\Delta x,\,b+\Delta y)\approx f(a,b)+f_x\,\Delta x+f_y\,\Delta y$$

Dengan ini kita bisa menaksir nilai fungsi, dan melihat bagaimana kesalahan pengukuran menyebar ke hasil hitungannya. Bagian (a) dan (b) memakai $f(x,y)=\sqrt{x^2+y^3}$, dan bagian lain berdiri sendiri.`, r`For a function of several variables, the **partial derivative** $f_x=\frac{\partial f}{\partial x}$ is the derivative with respect to $x$ while the other variables are held constant. $f_{xy}$ means differentiating first with respect to $x$ and then with respect to $y$.

Near a point the function is almost linear. The **linear approximation** at the point $(a,b)$ is

$$f(a+\Delta x,\,b+\Delta y)\approx f(a,b)+f_x\,\Delta x+f_y\,\Delta y$$

With it we can estimate values of the function, and see how errors of measurement spread into the result of a computation. Parts (a) and (b) use $f(x,y)=\sqrt{x^2+y^3}$, and the other parts stand on their own.`], {},
    [r`Untuk hasil kali dan pangkat, galat **relatif** yang dijumlahkan: kalau $g=x^py^q$, maka $\frac{dg}g=p\frac{dx}x+q\frac{dy}y$.`, r`For products and powers it is the **relative** errors that add: if $g=x^py^q$, then $\frac{dg}g=p\frac{dx}x+q\frac{dy}y$.`],
    part([r`Berapa kemiringan $f$ ke arah $y$ di titik $(1,2)$, yaitu $f_y(1,2)$?`, r`What is the slope of $f$ in the $y$ direction at the point $(1,2)$, that is $f_y(1,2)$?`], '', 2, [r`Dengan aturan rantai $f_y=\frac{3y^2}{2\sqrt{x^2+y^3}}$. Di $(1,2)$ akarnya $\sqrt{1+8}=3$, jadi $f_y=\frac{12}6=2$.`, r`By the chain rule $f_y=\frac{3y^2}{2\sqrt{x^2+y^3}}$. At $(1,2)$ the root is $\sqrt{1+8}=3$, so $f_y=\frac{12}6=2$.`]),
    part([r`Berapa taksiran linear dari $f(1.04,\,1.98)$, mulai dari titik $(1,2)$? Berikan empat angka di belakang koma, karena toleransinya ketat.`, r`What is the linear estimate of $f(1.04,\,1.98)$, starting from the point $(1,2)$? Give four decimals, because the tolerance is tight.`], '', 3 + 0.04 / 3 - 0.04, [r`$f_x=\frac x{\sqrt{x^2+y^3}}=\frac13$ dan $f_y=2$ di $(1,2)$. Dengan $\Delta x=0.04$ dan $\Delta y=-0.02$:

$$3+\frac13\cdot0.04+2\cdot(-0.02)=2.9733$$

Nilai yang tepat 2.9739, jadi galatnya kurang dari 0.001.`, r`$f_x=\frac x{\sqrt{x^2+y^3}}=\frac13$ and $f_y=2$ at $(1,2)$. With $\Delta x=0.04$ and $\Delta y=-0.02$:

$$3+\frac13\cdot0.04+2\cdot(-0.02)=2.9733$$

The exact value is 2.9739, so the error is less than 0.001.`], 0.0005),
    part([r`Dua sisi sebuah segitiga panjangnya $a=5$ dan $b=8$, dan sudut di antaranya $\gamma=60°$. Sudut itu bertambah $1°$, sementara $a$ dan $b$ tetap. Menurut aproksimasi linear, berapa sisi ketiga $c$ bertambah?`, r`Two sides of a triangle have lengths $a=5$ and $b=8$, and the angle between them is $\gamma=60°$. That angle grows by $1°$, while $a$ and $b$ stay the same. By how much does the third side $c$ grow, in the linear approximation?`], '', (40 * sin(60 * D) / 7) * D, [r`Aturan kosinus: $c^2=a^2+b^2-2ab\cos\gamma=25+64-40=49$, jadi $c=7$. Turunkan terhadap $\gamma$: $2c\,\frac{\partial c}{\partial\gamma}=2ab\sin\gamma$. Jadi

$$\frac{\partial c}{\partial\gamma}=\frac{ab\sin\gamma}c=\frac{40\cdot0.866}7=4.95\text{ per radian}$$

$1°$ adalah 0.01745 radian, jadi $c$ bertambah 0.0864.`, r`The law of cosines: $c^2=a^2+b^2-2ab\cos\gamma=25+64-40=49$, so $c=7$. Differentiate with respect to $\gamma$: $2c\,\frac{\partial c}{\partial\gamma}=2ab\sin\gamma$. So

$$\frac{\partial c}{\partial\gamma}=\frac{ab\sin\gamma}c=\frac{40\cdot0.866}7=4.95\text{ per radian}$$

$1°$ is 0.01745 radian, so $c$ grows by 0.0864.`]),
    part([r`Percepatan gravitasi dihitung dari sebuah bandul dengan rumus $g=\frac{4\pi^2L}{T^2}$. Panjangnya diukur $L=1.000\pm0.002$ m, dan periodenya $T=2.006\pm0.005$ s. Berapa persen galat relatif dari $g$ dalam kasus terburuk?`, r`The acceleration of gravity is computed from a pendulum by the formula $g=\frac{4\pi^2L}{T^2}$. The measured length is $L=1.000\pm0.002$ m, and the period $T=2.006\pm0.005$ s. What is the relative error of $g$ in percent, in the worst case?`], '', 100 * (0.002 + 0.01 / 2.006), [r`$\frac{dg}g=\frac{dL}L-2\frac{dT}T$. Dalam kasus terburuk kedua galat bekerja ke arah yang sama, jadi besarnya dijumlahkan:

$$0.2\%+2\cdot0.249\%=0.70\%$$

Galat dari $T$ yang menentukan. Kalau 20 ayunan diukur sekaligus, bagian itu menjadi 20 kali lebih kecil.`, r`$\frac{dg}g=\frac{dL}L-2\frac{dT}T$. In the worst case both errors act in the same direction, so their sizes add:

$$0.2\%+2\cdot0.249\%=0.70\%$$

The error of $T$ dominates. If 20 swings are timed at once, that part becomes 20 times smaller.`]),
    part([r`Diberikan $f(x,y)=\ln(x^2+y^2)$. Berapa turunan campuran $f_{xy}(1,2)$?`, r`Given is $f(x,y)=\ln(x^2+y^2)$. What is the mixed derivative $f_{xy}(1,2)$?`], '', -0.32, [r`$f_x=\frac{2x}{x^2+y^2}$. Turunkan ini terhadap $y$, dengan $x$ tetap:

$$f_{xy}=-\frac{4xy}{(x^2+y^2)^2}=-\frac8{25}=-0.32$$`, r`$f_x=\frac{2x}{x^2+y^2}$. Differentiate this with respect to $y$, with $x$ constant:

$$f_{xy}=-\frac{4xy}{(x^2+y^2)^2}=-\frac8{25}=-0.32$$`]),
    part([r`Suhu $u(x,t)$ di sebuah batang memenuhi persamaan panas $u_t=2u_{xx}$. Untuk $k$ yang mana $u=e^{-kt}\sin3x$ adalah sebuah solusi?`, r`The temperature $u(x,t)$ in a rod satisfies the heat equation $u_t=2u_{xx}$. For which $k$ is $u=e^{-kt}\sin3x$ a solution?`], '', 18, [r`$u_t=-k\,u$, dan dua kali menurunkan sinus terhadap $x$ memberi $u_{xx}=-9u$. Jadi $-k=2\cdot(-9)$, dan $k=18$.

Untuk $\sin mx$ nilainya $k=2m^2$. Jadi riak yang lebih rapat hilang jauh lebih cepat.`, r`$u_t=-k\,u$, and differentiating the sine twice with respect to $x$ gives $u_{xx}=-9u$. So $-k=2\cdot(-9)$, and $k=18$.

For $\sin mx$ the value is $k=2m^2$. So finer ripples disappear much faster.`], 0)),

  exam('mv-x-ekstrem', 'mv-ekstrem', 35, ['Lembah, pelana, dan garis terbaik', 'A valley, a saddle and the best line'],
    [r`Di sebuah **titik kritis** kedua turunan parsialnya nol, jadi permukaan $z=f(x,y)$ di sana mendatar. Jenisnya terlihat dari turunan kedua, lewat **diskriminan**

$$D=f_{xx}f_{yy}-f_{xy}^2$$

Kalau $D>0$ dan $f_{xx}>0$ ada minimum lokal, kalau $D>0$ dan $f_{xx}<0$ ada maksimum lokal, dan kalau $D<0$ ada sebuah pelana. Bagian (a) sampai (c) tentang fungsi

$$f(x,y)=x^3+8y^3-12xy$$

Bagian (d) mencari maksimum di sebuah daerah dengan tepi. Bagian (e) dan (f) mencocokkan sebuah garis ke data dengan **kuadrat terkecil**: pilih garis yang membuat jumlah kuadrat dari selisih tegaknya sekecil mungkin.`, r`At a **critical point** both partial derivatives are zero, so the surface $z=f(x,y)$ is level there. Its type is seen from the second derivatives, through the **discriminant**

$$D=f_{xx}f_{yy}-f_{xy}^2$$

If $D>0$ and $f_{xx}>0$ there is a local minimum, if $D>0$ and $f_{xx}<0$ a local maximum, and if $D<0$ a saddle. Parts (a) to (c) are about the function

$$f(x,y)=x^3+8y^3-12xy$$

Part (d) looks for a maximum on a region with an edge. Parts (e) and (f) fit a line to data by **least squares**: choose the line that makes the sum of the squares of the vertical deviations as small as possible.`], {},
    [r`Dari $f_x=0$ dan $f_y=0$ didapat $x^2=4y$ dan $x=2y^2$.`, r`From $f_x=0$ and $f_y=0$ we get $x^2=4y$ and $x=2y^2$.`],
    part([r`Berapa titik kritis yang dimiliki $f$?`, r`How many critical points does $f$ have?`], '', 2, [r`$f_x=3x^2-12y=0$ dan $f_y=24y^2-12x=0$, jadi $x^2=4y$ dan $x=2y^2$. Masukkan yang kedua ke yang pertama: $4y^4=4y$, jadi $y=0$ atau $y=1$.

Titik kritisnya $(0,0)$ dan $(2,1)$.`, r`$f_x=3x^2-12y=0$ and $f_y=24y^2-12x=0$, so $x^2=4y$ and $x=2y^2$. Insert the second into the first: $4y^4=4y$, so $y=0$ or $y=1$.

The critical points are $(0,0)$ and $(2,1)$.`], 0),
    part([r`Berapa diskriminan $D$ di titik kritis yang bukan titik asal?`, r`What is the discriminant $D$ at the critical point that is not the origin?`], '', 432, [r`$f_{xx}=6x$, $f_{yy}=48y$, dan $f_{xy}=-12$. Di $(2,1)$: $D=12\cdot48-144=432$.

$D$ dan $f_{xx}$ positif, jadi ini sebuah minimum lokal. Di titik asal $D=-144$, sebuah pelana.`, r`$f_{xx}=6x$, $f_{yy}=48y$ and $f_{xy}=-12$. At $(2,1)$: $D=12\cdot48-144=432$.

$D$ and $f_{xx}$ are positive, so this is a local minimum. At the origin $D=-144$, a saddle.`], 0),
    part([r`Berapa nilai $f$ di titik itu?`, r`What is the value of $f$ at that point?`], '', -8, [r`$f(2,1)=8+8-24=-8$. Itu hanya minimum lokal, karena $x^3$ menuju $-\infty$ untuk $x\to-\infty$.`, r`$f(2,1)=8+8-24=-8$. That is only a local minimum, because $x^3$ tends to $-\infty$ for $x\to-\infty$.`], 0),
    part([r`Berapa nilai terbesar dari $h(x,y)=x^2+2y^2-x$ di cakram $x^2+y^2\le1$, termasuk tepinya?`, r`What is the largest value of $h(x,y)=x^2+2y^2-x$ on the disc $x^2+y^2\le1$, including its edge?`], '', 2.25, [r`**Di dalam.** $h_x=2x-1=0$ dan $h_y=4y=0$ memberi $\left(\frac12,0\right)$, sebuah minimum. Jadi maksimumnya ada di tepi.

**Di tepi** $y^2=1-x^2$, jadi $h=x^2+2(1-x^2)-x=2-x^2-x$. Itu terbesar di $x=-\frac12$, dengan nilai $\frac94=2.25$.`, r`**Inside.** $h_x=2x-1=0$ and $h_y=4y=0$ give $\left(\frac12,0\right)$, a minimum. So the maximum is on the edge.

**On the edge** $y^2=1-x^2$, so $h=x^2+2(1-x^2)-x=2-x^2-x$. That is largest at $x=-\frac12$, with the value $\frac94=2.25$.`]),
    part([r`Garis $y=mx+q$ dicocokkan dengan kuadrat terkecil ke titik $(1,2)$, $(2,3)$, $(4,4)$, dan $(5,7)$. Berapa kemiringan $m$?`, r`The line $y=mx+q$ is fitted by least squares to the points $(1,2)$, $(2,3)$, $(4,4)$ and $(5,7)$. What is the slope $m$?`], '', 1.1, [r`Kedua syarat, turunan terhadap $m$ dan $q$ sama dengan nol, memberi garis yang lewat rata-rata $(\bar x,\bar y)$, dengan

$$m=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2}$$

Di sini $\bar x=3$ dan $\bar y=4$: $m=\frac{4+1+0+6}{4+1+1+4}=\frac{11}{10}=1.1$.`, r`The two conditions, derivatives with respect to $m$ and $q$ equal to zero, give a line through the averages $(\bar x,\bar y)$, with

$$m=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2}$$

Here $\bar x=3$ and $\bar y=4$: $m=\frac{4+1+0+6}{4+1+1+4}=\frac{11}{10}=1.1$.`]),
    part([r`Sebuah resistor diukur dengan arus $I=1$, 2, dan 3 A, dan tegangannya $V=2.1$, 3.9, dan 6.3 V. Cocokkan $V=IR$, garis **lewat titik asal**, dengan kuadrat terkecil. Berapa $R$?`, r`A resistor is measured with the currents $I=1$, 2 and 3 A, and the voltages are $V=2.1$, 3.9 and 6.3 V. Fit $V=IR$, a line **through the origin**, by least squares. What is $R$?`], 'Ω', 28.8 / 14, [r`Hanya ada satu peubah, $R$. Turunan dari $\sum(V_i-I_iR)^2$ adalah $-2\sum I_i(V_i-I_iR)$. Itu nol untuk

$$R=\frac{\sum V_iI_i}{\sum I_i^2}=\frac{2.1+7.8+18.9}{1+4+9}=\frac{28.8}{14}=2.06\;\Omega$$

Ini bukan rata-rata dari ketiga hasil bagi $\frac{V_i}{I_i}$. Pengukuran dengan arus yang besar dihitung lebih berat.`, r`There is only one variable, $R$. The derivative of $\sum(V_i-I_iR)^2$ is $-2\sum I_i(V_i-I_iR)$. It is zero for

$$R=\frac{\sum V_iI_i}{\sum I_i^2}=\frac{2.1+7.8+18.9}{1+4+9}=\frac{28.8}{14}=2.06\;\Omega$$

This is not the average of the three quotients $\frac{V_i}{I_i}$. Measurements at a large current count more.`])),

  exam('mv-x-gradien', 'mv-gradien', 35, ['Serangga di pelat panas', 'A bug on a hot plate'],
    [r`Suhu di sebuah pelat, dalam °C, bergantung pada posisi $(x,y)$, dalam cm:

$$T(x,y)=100\,e^{-(x^2+2y^2)/10}$$

Titik yang terpanas adalah pusatnya, $(0,0)$. Seekor serangga ada di titik $(1,2)$. Bagian (a) sampai (c) tentang serangga ini.

**Gradien** $\nabla T=(T_x,T_y)$ adalah vektor dari turunan-turunan parsialnya. Ia menunjuk ke arah di mana $T$ naik paling cepat, dan panjangnya adalah laju naik itu. Ke arah sebuah vektor satuan $\hat u$ lajunya $\nabla T\cdot\hat u$. Bagian (d) sampai (f) berdiri sendiri.`, r`The temperature on a plate, in °C, depends on the position $(x,y)$, in cm:

$$T(x,y)=100\,e^{-(x^2+2y^2)/10}$$

The hottest point is the centre, $(0,0)$. A bug sits at the point $(1,2)$. Parts (a) to (c) are about this bug.

The **gradient** $\nabla T=(T_x,T_y)$ is the vector of the partial derivatives. It points in the direction in which $T$ rises fastest, and its length is that rate of rise. In the direction of a unit vector $\hat u$ the rate is $\nabla T\cdot\hat u$. Parts (d) to (f) stand on their own.`], {},
    [r`Dengan aturan rantai $\nabla T=T\cdot(-0.2x,\,-0.4y)$.`, r`By the chain rule $\nabla T=T\cdot(-0.2x,\,-0.4y)$.`],
    part([r`Seberapa cepat suhunya naik, dalam °C per cm, kalau serangga berjalan ke arah yang terbaik?`, r`How fast does the temperature rise, in °C per cm, if the bug walks in the best direction?`], '', hot * sqrt(0.68), [r`Di $(1,2)$ suhunya $100e^{-0.9}=40.7$ °C, dan $\nabla T=40.7\cdot(-0.2,\,-0.8)$. Lajunya adalah panjang vektor itu: $40.7\sqrt{0.04+0.64}=33.5$ °C/cm.`, r`At $(1,2)$ the temperature is $100e^{-0.9}=40.7$ °C, and $\nabla T=40.7\cdot(-0.2,\,-0.8)$. The rate is the length of that vector: $40.7\sqrt{0.04+0.64}=33.5$ °C/cm.`]),
    part([r`Seberapa cepat suhunya naik, dalam °C per cm, kalau ia berjalan lurus ke titik yang terpanas?`, r`How fast does the temperature rise, in °C per cm, if it walks straight towards the hottest point?`], '', (hot * 1.8) / sqrt(5), [r`Arah ke pusat adalah $\hat u=-\frac{(1,2)}{\sqrt5}$. Jadi lajunya $40.7\cdot\frac{0.2+1.6}{\sqrt5}=32.7$ °C/cm.

Itu sedikit kurang dari hasil (a). Arah naik yang paling cepat di sini bukan arah lurus ke puncaknya, karena garis-garis suhu yang sama adalah elips.`, r`The direction to the centre is $\hat u=-\frac{(1,2)}{\sqrt5}$. So the rate is $40.7\cdot\frac{0.2+1.6}{\sqrt5}=32.7$ °C/cm.

That is slightly less than in (a). The direction of steepest rise is not the straight direction to the peak here, because the lines of equal temperature are ellipses.`]),
    part([r`Sekarang serangga itu bergerak dengan kecepatan $\vec v=(1,\,-0.5)$ cm/s. Berapa °C per detik perubahan suhu yang ia rasakan?`, r`Now the bug moves with the velocity $\vec v=(1,\,-0.5)$ cm/s. By how many °C per second does the temperature it feels change?`], '', hot * 0.2, [r`Aturan rantai: $\frac{dT}{dt}=\nabla T\cdot\vec v=40.7\,(-0.2\cdot1+0.8\cdot0.5)=8.13$ °C/s.`, r`The chain rule: $\frac{dT}{dt}=\nabla T\cdot\vec v=40.7\,(-0.2\cdot1+0.8\cdot0.5)=8.13$ °C/s.`]),
    part([r`Permukaan $xyz=6$ punya sebuah bidang singgung di titik $(1,2,3)$. Berapa jarak dari titik asal ke bidang itu?`, r`The surface $xyz=6$ has a tangent plane at the point $(1,2,3)$. What is the distance from the origin to that plane?`], '', 18 / 7, [r`Gradien dari $xyz$ tegak lurus ke permukaannya: $(yz,xz,xy)=(6,3,2)$, dengan panjang 7. Bidangnya $6x+3y+2z=6+6+6=18$, jadi jaraknya $\frac{18}7=2.57$.`, r`The gradient of $xyz$ is perpendicular to the surface: $(yz,xz,xy)=(6,3,2)$, with length 7. The plane is $6x+3y+2z=6+6+6=18$, so the distance is $\frac{18}7=2.57$.`]),
    part([r`**Laplacian** di dua dimensi adalah $\nabla^2f=f_{xx}+f_{yy}$. Untuk fungsi yang hanya bergantung pada $r=\sqrt{x^2+y^2}$ ia sama dengan $f''(r)+\frac1rf'(r)$. Berapa $\nabla^2(r^5)$ di $r=2$?`, r`The **Laplacian** in two dimensions is $\nabla^2f=f_{xx}+f_{yy}$. For a function that depends only on $r=\sqrt{x^2+y^2}$ it equals $f''(r)+\frac1rf'(r)$. What is $\nabla^2(r^5)$ at $r=2$?`], '', 200, [r`$f''=20r^3$ dan $\frac1rf'=5r^3$, jadi $\nabla^2(r^5)=25r^3=25\cdot8=200$.`, r`$f''=20r^3$ and $\frac1rf'=5r^3$, so $\nabla^2(r^5)=25r^3=25\cdot8=200$.`], 0),
    part([r`**Penurunan gradien** mencari minimum dengan melangkah berulang kali melawan gradien: $\vec x\to\vec x-s\nabla f$, dengan langkah $s$ yang tetap. Ia dipakai untuk $f=\frac12(x^2+10y^2)$. Dengan $s$ yang terbaik, dengan faktor berapa galatnya mengecil per langkah, dalam kasus terburuk?`, r`**Gradient descent** looks for a minimum by stepping against the gradient again and again: $\vec x\to\vec x-s\nabla f$, with a fixed step $s$. It is used for $f=\frac12(x^2+10y^2)$. With the best $s$, by what factor does the error shrink per step, in the worst case?`], '', 9 / 11, [r`Setiap langkah mengalikan $x$ dengan $1-s$ dan $y$ dengan $1-10s$. Yang menentukan adalah yang lebih besar dari $\lvert1-s\rvert$ dan $\lvert1-10s\rvert$. Itu paling kecil kalau keduanya sama besar: $1-s=10s-1$, jadi $s=\frac2{11}$.

Faktornya $1-\frac2{11}=\frac9{11}=0.818$. Secara umum ia $\frac{K-1}{K+1}$, dengan $K=10$ perbandingan dari kelengkungan terbesar dan terkecil.`, r`Every step multiplies $x$ by $1-s$ and $y$ by $1-10s$. What counts is the larger of $\lvert1-s\rvert$ and $\lvert1-10s\rvert$. That is smallest if both are equal: $1-s=10s-1$, so $s=\frac2{11}$.

The factor is $1-\frac2{11}=\frac9{11}=0.818$. In general it is $\frac{K-1}{K+1}$, with $K=10$ the ratio of the largest to the smallest curvature.`])),

  exam('mv-x-lagrange', 'mv-lagrange', 45, ['Terbaik dengan syarat', 'The best under a condition'],
    [r`Sering kali kita mencari nilai terbesar atau terkecil dari $f$, tetapi hanya di antara titik-titik yang memenuhi sebuah syarat $g=c$. Di titik terbaik seperti itu kedua gradien sejajar:

$$\nabla f=\lambda\,\nabla g$$

Bilangan $\lambda$ (lambda) disebut **pengali Lagrange**. Kalau ada dua syarat, $\nabla f$ adalah kombinasi dari kedua gradiennya.

Keenam bagian berdiri sendiri. Tiga yang pertama dan yang terakhir tentang geometri. Bagian (d) membagi daya ke beberapa saluran komunikasi, dan bagian (e) membagi beban listrik ke dua pembangkit.`, r`Often we look for the largest or smallest value of $f$, but only among the points that satisfy a condition $g=c$. At such a best point the two gradients are parallel:

$$\nabla f=\lambda\,\nabla g$$

The number $\lambda$ (lambda) is called the **Lagrange multiplier**. If there are two conditions, $\nabla f$ is a combination of their two gradients.

The six parts stand on their own. The first three and the last are about geometry. Part (d) shares power among several communication channels, and part (e) shares an electrical load between two generators.`], {},
    [r`Di bagian (d) bayangkan menuang air ke bejana yang dasarnya tidak rata. Isi dulu saluran dengan derau yang paling kecil, sampai permukaannya sama tinggi.`, r`In part (d), imagine pouring water into a vessel with an uneven bottom. Fill the channel with the least noise first, until the levels are equal.`],
    part([r`Sebuah balok, dengan sisi yang sejajar dengan sumbu koordinat, ada di dalam elipsoida $\frac{x^2}9+\frac{y^2}4+z^2=1$. Berapa volume terbesar yang mungkin?`, r`A box, with edges parallel to the coordinate axes, is inside the ellipsoid $\frac{x^2}9+\frac{y^2}4+z^2=1$. What is its largest possible volume?`], '', 48 / (3 * sqrt(3)), [r`Dengan titik sudut $(x,y,z)$ di kuadran positif volumenya $V=8xyz$. Kalikan ketiga syarat Lagrange masing-masing dengan $x$, $y$, dan $z$: ruas kirinya selalu $8xyz$, jadi $\frac{x^2}9$, $\frac{y^2}4$, dan $z^2$ sama besar, masing-masing $\frac13$.

Jadi $x=\frac3{\sqrt3}$, $y=\frac2{\sqrt3}$, $z=\frac1{\sqrt3}$, dan $V=\frac{8\cdot6}{3\sqrt3}=9.24$.`, r`With the corner $(x,y,z)$ in the positive octant the volume is $V=8xyz$. Multiply the three Lagrange conditions by $x$, $y$ and $z$ respectively: the left sides are always $8xyz$, so $\frac{x^2}9$, $\frac{y^2}4$ and $z^2$ are equal, each $\frac13$.

So $x=\frac3{\sqrt3}$, $y=\frac2{\sqrt3}$, $z=\frac1{\sqrt3}$, and $V=\frac{8\cdot6}{3\sqrt3}=9.24$.`]),
    part([r`Berapa nilai terbesar dari $2x+3y+6z$ di bola $x^2+y^2+z^2=4$?`, r`What is the largest value of $2x+3y+6z$ on the sphere $x^2+y^2+z^2=4$?`], '', 14, [r`Syarat Lagrange berkata bahwa $(x,y,z)$ sejajar dengan $(2,3,6)$. Vektor itu punya panjang 7, dan titiknya punya panjang 2. Jadi hasil kali titik yang terbesar adalah $7\cdot2=14$.`, r`The Lagrange condition says that $(x,y,z)$ is parallel to $(2,3,6)$. That vector has length 7, and the point has length 2. So the largest dot product is $7\cdot2=14$.`]),
    part([r`Berapa nilai terkecil dari $x^2+y^2+z^2$ dengan dua syarat sekaligus, $x+y+z=6$ **dan** $x+2y+3z=13$?`, r`What is the smallest value of $x^2+y^2+z^2$ under two conditions at once, $x+y+z=6$ **and** $x+2y+3z=13$?`], '', 12.5, [r`Gradien $2(x,y,z)$ harus sebuah kombinasi dari kedua gradien syaratnya. Jadi $(x,y,z)=\alpha(1,1,1)+\beta(1,2,3)$. Masukkan ke kedua syarat:

$$3\alpha+6\beta=6,\qquad6\alpha+14\beta=13\quad\Rightarrow\quad\alpha=1,\;\beta=\tfrac12$$

Titiknya $(1.5,\,2,\,2.5)$, dengan nilai $2.25+4+6.25=12.5$.`, r`The gradient $2(x,y,z)$ must be a combination of the gradients of the two conditions. So $(x,y,z)=\alpha(1,1,1)+\beta(1,2,3)$. Insert into both conditions:

$$3\alpha+6\beta=6,\qquad6\alpha+14\beta=13\quad\Rightarrow\quad\alpha=1,\;\beta=\tfrac12$$

The point is $(1.5,\,2,\,2.5)$, with the value $2.25+4+6.25=12.5$.`]),
    part([r`Tiga saluran komunikasi punya daya derau $N_1=1$, $N_2=3$, dan $N_3=8$. Sebuah pemancar membagi daya total 10 menjadi $P_1$, $P_2$, dan $P_3$, semuanya $\ge0$. Banyaknya bit per simbol adalah $\sum\log_2\left(1+\frac{P_i}{N_i}\right)$. Berapa nilainya yang terbesar?`, r`Three communication channels have noise powers $N_1=1$, $N_2=3$ and $N_3=8$. A transmitter divides a total power of 10 into $P_1$, $P_2$ and $P_3$, all $\ge0$. The number of bits per symbol is $\sum\log_2\left(1+\frac{P_i}{N_i}\right)$. What is its largest value?`], '', log2(7) + log2(7 / 3), [r`**Syarat Lagrange.** Turunan terhadap $P_i$ sebanding dengan $\frac1{N_i+P_i}$, dan harus sama untuk semua saluran yang dipakai. Jadi $N_i+P_i=w$, satu permukaan yang sama.

**Saluran mana yang dipakai?** Dengan dua yang pertama $2w=10+1+3$, jadi $w=7$. Itu di bawah $N_3=8$, jadi saluran ketiga tidak mendapat daya. $P_1=6$ dan $P_2=4$.

**Hasilnya** $\log_27+\log_2\frac73=4.03$ bit. Modem DSL dan Wi-Fi membagi daya dengan cara ini.`, r`**The Lagrange condition.** The derivative with respect to $P_i$ is proportional to $\frac1{N_i+P_i}$, and must be equal for all channels in use. So $N_i+P_i=w$, one common level.

**Which channels are used?** With the first two $2w=10+1+3$, so $w=7$. That is below $N_3=8$, so the third channel gets no power. $P_1=6$ and $P_2=4$.

**The result** is $\log_27+\log_2\frac73=4.03$ bits. DSL modems and Wi-Fi share their power in this way.`]),
    part([r`Dua pembangkit memberi daya $P_1$ dan $P_2$, dalam MW, dengan biaya per jam $0.02P_1^2+10P_1$ dan $0.05P_2^2+8P_2$. Bersama-sama mereka harus memberi 100 MW dengan biaya terkecil. Berapa biaya marjinalnya di sana, yaitu biaya tambahan per MW tambahan?`, r`Two generators supply the powers $P_1$ and $P_2$, in MW, at hourly costs of $0.02P_1^2+10P_1$ and $0.05P_2^2+8P_2$. Together they must supply 100 MW at the smallest cost. What is the marginal cost there, that is the extra cost per extra MW?`], '', 0.32 / 0.14 + 10, [r`Di titik terbaik kedua biaya marjinal sama, dan nilai itu tepat $\lambda$. Kalau tidak sama, memindahkan sedikit beban akan menghemat biaya.

$$0.04P_1+10=0.1P_2+8,\qquad P_1+P_2=100$$

Jadi $0.14P_1=8$, $P_1=57.1$ MW, dan $\lambda=0.04\cdot57.1+10=12.3$.`, r`At the best point the two marginal costs are equal, and that value is exactly $\lambda$. If they differed, moving a little load would save money.

$$0.04P_1+10=0.1P_2+8,\qquad P_1+P_2=100$$

So $0.14P_1=8$, $P_1=57.1$ MW, and $\lambda=0.04\cdot57.1+10=12.3$.`]),
    part([r`Berapa jarak terpendek dari titik asal ke permukaan $xy^2z=32$?`, r`What is the shortest distance from the origin to the surface $xy^2z=32$?`], '', 4, [r`Minimalkan $x^2+y^2+z^2$ dengan $g=xy^2z=32$. Kalikan ketiga syaratnya dengan $x$, $y$, dan $z$: $2x^2=\lambda g$, $2y^2=2\lambda g$, dan $2z^2=\lambda g$.

Jadi $y^2=2x^2$ dan $z^2=x^2$, dan syaratnya menjadi $2x^4=32$, jadi $x=2$. Titiknya $(2,\,2\sqrt2,\,2)$, dengan jarak $\sqrt{4+8+4}=4$.`, r`Minimise $x^2+y^2+z^2$ with $g=xy^2z=32$. Multiply the three conditions by $x$, $y$ and $z$: $2x^2=\lambda g$, $2y^2=2\lambda g$ and $2z^2=\lambda g$.

So $y^2=2x^2$ and $z^2=x^2$, and the condition becomes $2x^4=32$, so $x=2$. The point is $(2,\,2\sqrt2,\,2)$, at the distance $\sqrt{4+8+4}=4$.`])),
];


const AREA = [
  exam('mv-x-lipat', 'mv-lipat', 40, ['Pilih koordinatnya dulu', 'Choose the coordinates first'],
    [r`Sebuah **integral lipat dua** $\iint_Df\,dA$ menjumlahkan $f$ di seluruh daerah $D$, dengan $dA$ sepotong kecil luas. Kita bisa menghitungnya dengan dua integral biasa, dan urutannya boleh ditukar kalau batas-batasnya disesuaikan.

Sering kali koordinat lain lebih cocok. Dalam koordinat polar, $x=r\cos\theta$ dan $y=r\sin\theta$, berlaku $dA=r\,dr\,d\theta$. Untuk penggantian peubah yang umum $dA=\left\lvert\frac{\partial(x,y)}{\partial(u,v)}\right\rvert du\,dv$. Faktor itu, **Jacobian**, mengatakan berapa kali luas sepotong kecil diperbesar.

Setiap integral di soal ini sulit di satu koordinat, dan mudah di koordinat yang lain.`, r`A **double integral** $\iint_Df\,dA$ adds up $f$ over the whole region $D$, with $dA$ a small piece of area. We can compute it by two ordinary integrals, and their order may be swapped if the limits are adjusted.

Often other coordinates fit better. In polar coordinates, $x=r\cos\theta$ and $y=r\sin\theta$, we have $dA=r\,dr\,d\theta$. For a general change of variables $dA=\left\lvert\frac{\partial(x,y)}{\partial(u,v)}\right\rvert du\,dv$. That factor, the **Jacobian**, says by how much the area of a small piece is magnified.

Every integral in this problem is hard in one set of coordinates, and easy in another.`], {},
    [r`Untuk (a) tukar urutannya. Untuk (b) dan (d) pakai koordinat polar. Untuk (c) pakai $u=x+y$ dan $v=x-y$.`, r`For (a) swap the order. For (b) and (d) use polar coordinates. For (c) use $u=x+y$ and $v=x-y$.`],
    part([r`Hitung $\int_0^4\int_{\sqrt y}^2\frac{1}{1+x^3}\,dx\,dy$.`, r`Compute $\int_0^4\int_{\sqrt y}^2\frac{1}{1+x^3}\,dx\,dy$.`], '', log(9) / 3, [r`Integral terhadap $x$ sulit, jadi tukar urutannya. Daerahnya adalah $0\le y\le x^2$ dengan $0\le x\le2$:

$$\int_0^2\int_0^{x^2}\frac{dy\,dx}{1+x^3}=\int_0^2\frac{x^2}{1+x^3}\,dx=\frac13\Big[\ln(1+x^3)\Big]_0^2=\frac{\ln9}3=0.732$$`, r`The integral over $x$ is hard, so swap the order. The region is $0\le y\le x^2$ with $0\le x\le2$:

$$\int_0^2\int_0^{x^2}\frac{dy\,dx}{1+x^3}=\int_0^2\frac{x^2}{1+x^3}\,dx=\frac13\Big[\ln(1+x^3)\Big]_0^2=\frac{\ln9}3=0.732$$`]),
    part([r`Hitung $\iint\sqrt{x^2+y^2}\,dA$ di cakram $(x-1)^2+y^2\le1$.`, r`Compute $\iint\sqrt{x^2+y^2}\,dA$ over the disc $(x-1)^2+y^2\le1$.`], '', 32 / 9, [r`Syarat cakramnya menjadi $x^2+y^2\le2x$, jadi $r\le2\cos\theta$ untuk $-\frac\pi2\le\theta\le\frac\pi2$. Fungsinya adalah $r$:

$$\int_{-\pi/2}^{\pi/2}\int_0^{2\cos\theta}r\cdot r\,dr\,d\theta=\int_{-\pi/2}^{\pi/2}\frac{8\cos^3\theta}3\,d\theta=\frac83\cdot\frac43=\frac{32}9=3.56$$`, r`The condition for the disc becomes $x^2+y^2\le2x$, so $r\le2\cos\theta$ for $-\frac\pi2\le\theta\le\frac\pi2$. The function is $r$:

$$\int_{-\pi/2}^{\pi/2}\int_0^{2\cos\theta}r\cdot r\,dr\,d\theta=\int_{-\pi/2}^{\pi/2}\frac{8\cos^3\theta}3\,d\theta=\frac83\cdot\frac43=\frac{32}9=3.56$$`]),
    part([r`Hitung $\iint(x+y)^2e^{x-y}\,dA$ di persegi miring $\lvert x\rvert+\lvert y\rvert\le1$.`, r`Compute $\iint(x+y)^2e^{x-y}\,dA$ over the tilted square $\lvert x\rvert+\lvert y\rvert\le1$.`], '', (exp(1) - exp(-1)) / 3, [r`Dengan $u=x+y$ dan $v=x-y$ daerahnya menjadi persegi biasa, $-1\le u\le1$ dan $-1\le v\le1$. Luas perseginya 4, sedangkan luas daerah semula 2, jadi $dA=\frac12\,du\,dv$:

$$\frac12\int_{-1}^1u^2\,du\int_{-1}^1e^v\,dv=\frac12\cdot\frac23\cdot(e-e^{-1})=0.783$$`, r`With $u=x+y$ and $v=x-y$ the region becomes an ordinary square, $-1\le u\le1$ and $-1\le v\le1$. That square has area 4, and the original region area 2, so $dA=\frac12\,du\,dv$:

$$\frac12\int_{-1}^1u^2\,du\int_{-1}^1e^v\,dv=\frac12\cdot\frac23\cdot(e-e^{-1})=0.783$$`]),
    part([r`Sebuah anak panah dilempar ke pusat sasaran. Kesalahan ke arah $x$ dan $y$ bebas satu sama lain, dan keduanya punya distribusi normal dengan rata-rata 0 dan simpangan baku $\sigma$. Rapat peluangnya $\frac1{2\pi\sigma^2}e^{-(x^2+y^2)/(2\sigma^2)}$. Berapa peluang bahwa anak panah itu mendarat paling jauh $\sigma$ dari pusat?`, r`A dart is thrown at the centre of a target. Its errors in the $x$ and $y$ directions are independent, and both have a normal distribution with mean 0 and standard deviation $\sigma$. The probability density is $\frac1{2\pi\sigma^2}e^{-(x^2+y^2)/(2\sigma^2)}$. What is the probability that the dart lands within $\sigma$ of the centre?`], '', 1 - exp(-0.5), [r`Ukur jarak dalam satuan $\sigma$ dan pakai koordinat polar:

$$\frac1{2\pi}\int_0^{2\pi}\int_0^1e^{-r^2/2}\,r\,dr\,d\theta=1-e^{-1/2}=0.393$$

Di satu dimensi peluang untuk paling jauh $\sigma$ adalah 0.683. Di dua dimensi kedua kesalahan harus kecil sekaligus, jadi peluangnya lebih kecil.`, r`Measure distances in units of $\sigma$ and use polar coordinates:

$$\frac1{2\pi}\int_0^{2\pi}\int_0^1e^{-r^2/2}\,r\,dr\,d\theta=1-e^{-1/2}=0.393$$

In one dimension the probability of being within $\sigma$ is 0.683. In two dimensions both errors must be small at once, so the probability is smaller.`]),
    part([r`Berapa koordinat $\bar x$ dari pusat massa sebuah seperempat cakram dengan jari-jari 1 di kuadran pertama, dengan rapat massa yang merata?`, r`What is the coordinate $\bar x$ of the centre of mass of a quarter disc of radius 1 in the first quadrant, with uniform density?`], '', 4 / (3 * PI), [r`$\bar x$ adalah rata-rata $x$ di daerah itu, jadi $\iint x\,dA$ dibagi dengan luasnya $\frac\pi4$. Dalam koordinat polar

$$\iint x\,dA=\int_0^{\pi/2}\cos\theta\,d\theta\int_0^1r^2\,dr=\frac13$$

Jadi $\bar x=\frac{1/3}{\pi/4}=\frac4{3\pi}=0.424$. Karena simetri $\bar y$ sama besar.`, r`$\bar x$ is the average of $x$ over that region, so $\iint x\,dA$ divided by the area $\frac\pi4$. In polar coordinates

$$\iint x\,dA=\int_0^{\pi/2}\cos\theta\,d\theta\int_0^1r^2\,dr=\frac13$$

So $\bar x=\frac{1/3}{\pi/4}=\frac4{3\pi}=0.424$. By symmetry $\bar y$ is the same.`]),
    part([r`Hitung $\int_0^\infty x^2e^{-x^2}\,dx$. Pakai $\int_0^\infty e^{-x^2}\,dx=\frac{\sqrt\pi}2$, yang dibuktikan di babnya dengan koordinat polar.`, r`Compute $\int_0^\infty x^2e^{-x^2}\,dx$. Use $\int_0^\infty e^{-x^2}\,dx=\frac{\sqrt\pi}2$, which was proved in the chapter with polar coordinates.`], '', sqrt(PI) / 4, [r`Tulis $x^2e^{-x^2}=x\cdot xe^{-x^2}$, karena $xe^{-x^2}$ punya antiturunan $-\frac12e^{-x^2}$. Integral parsial memberi

$$\Big[-\frac x2e^{-x^2}\Big]_0^\infty+\frac12\int_0^\infty e^{-x^2}\,dx=0+\frac{\sqrt\pi}4=0.443$$`, r`Write $x^2e^{-x^2}=x\cdot xe^{-x^2}$, because $xe^{-x^2}$ has the antiderivative $-\frac12e^{-x^2}$. Integration by parts gives

$$\Big[-\frac x2e^{-x^2}\Big]_0^\infty+\frac12\int_0^\infty e^{-x^2}\,dx=0+\frac{\sqrt\pi}4=0.443$$`])),

  exam('mv-x-garis', 'mv-garis', 30, ['Kerja di berbagai jalan', 'Work along different paths'],
    [r`Sebuah **medan vektor** $\vec F$ memberi sebuah vektor di setiap titik, misalnya sebuah gaya. Kerjanya di sepanjang sebuah kurva adalah **integral garis**, yang dihitung dengan memasukkan sebuah parameter:

$$\int_C\vec F\cdot d\vec r=\int\vec F(\vec r(t))\cdot\dot{\vec r}(t)\,dt$$

Medannya disebut **konservatif** kalau ada sebuah fungsi $f$, **potensialnya**, dengan $\vec F=\nabla f$. Kerjanya lalu hanya bergantung pada titik ujungnya: $f(\text{B})-f(\text{A})$. Untuk $\vec F=(P,Q)$ di sebuah daerah tanpa lubang itu benar tepat kalau $\frac{\partial P}{\partial y}=\frac{\partial Q}{\partial x}$.

Jadi sebelum menghitung sebuah integral garis, periksa dulu apakah medannya konservatif.`, r`A **vector field** $\vec F$ gives a vector at every point, such as a force. Its work along a curve is a **line integral**, computed by inserting a parameter:

$$\int_C\vec F\cdot d\vec r=\int\vec F(\vec r(t))\cdot\dot{\vec r}(t)\,dt$$

The field is called **conservative** if there is a function $f$, its **potential**, with $\vec F=\nabla f$. The work then depends only on the end points: $f(\text{B})-f(\text{A})$. For $\vec F=(P,Q)$ on a region without holes that is true exactly if $\frac{\partial P}{\partial y}=\frac{\partial Q}{\partial x}$.

So before computing a line integral, first check whether the field is conservative.`], {},
    [r`Medan di bagian (d) adalah gradien dari sudut polar $\theta$, tetapi sudut itu bertambah $2\pi$ setiap satu putaran.`, r`The field in part (d) is the gradient of the polar angle $\theta$, but that angle grows by $2\pi$ with every turn.`],
    part([r`Berapa kerja dari $\vec F=(y^2,\,x)$ di sepanjang parabola $y=x^2$, dari $(0,0)$ ke $(2,4)$?`, r`What is the work of $\vec F=(y^2,\,x)$ along the parabola $y=x^2$, from $(0,0)$ to $(2,4)$?`], '', 6.4 + 16 / 3, [r`Di sini $\frac{\partial P}{\partial y}=2y$ dan $\frac{\partial Q}{\partial x}=1$, jadi medannya tidak konservatif, dan jalannya penting. Pakai $x$ sebagai parameter, dengan $y=x^2$ dan $dy=2x\,dx$:

$$\int_0^2\left(x^4+x\cdot2x\right)dx=\frac{32}5+\frac{16}3=11.7$$`, r`Here $\frac{\partial P}{\partial y}=2y$ and $\frac{\partial Q}{\partial x}=1$, so the field is not conservative, and the path matters. Use $x$ as the parameter, with $y=x^2$ and $dy=2x\,dx$:

$$\int_0^2\left(x^4+x\cdot2x\right)dx=\frac{32}5+\frac{16}3=11.7$$`]),
    part([r`Untuk bilangan $a$ yang mana $\vec F=(axy+y^3,\;3x^2+3xy^2)$ konservatif?`, r`For which number $a$ is $\vec F=(axy+y^3,\;3x^2+3xy^2)$ conservative?`], '', 6, [r`$\frac{\partial P}{\partial y}=ax+3y^2$ dan $\frac{\partial Q}{\partial x}=6x+3y^2$. Keduanya sama untuk semua $(x,y)$ hanya kalau $a=6$.`, r`$\frac{\partial P}{\partial y}=ax+3y^2$ and $\frac{\partial Q}{\partial x}=6x+3y^2$. They agree for all $(x,y)$ only if $a=6$.`], 0),
    part([r`Dengan nilai $a$ itu, berapa kerjanya dari $(0,0)$ ke $(1,2)$, di sepanjang jalan mana pun?`, r`With that value of $a$, what is its work from $(0,0)$ to $(1,2)$, along any path?`], '', 14, [r`Cari $f$ dengan $f_x=6xy+y^3$: jadi $f=3x^2y+xy^3$, ditambah mungkin sebuah fungsi dari $y$. Turunannya terhadap $y$, $3x^2+3xy^2$, sudah cocok, jadi tidak ada yang perlu ditambahkan.

Kerjanya $f(1,2)-f(0,0)=6+8=14$.`, r`Find $f$ with $f_x=6xy+y^3$: so $f=3x^2y+xy^3$, plus possibly a function of $y$. Its derivative with respect to $y$, $3x^2+3xy^2$, already fits, so nothing needs to be added.

The work is $f(1,2)-f(0,0)=6+8=14$.`], 0),
    part([r`Medannya $\vec F=\frac{(-y,\,x)}{x^2+y^2}$, yang didefinisikan di mana-mana kecuali di titik asal. Berapa kerjanya dari $(1,0)$ ke $(0,-2)$, kalau jalannya berputar **berlawanan** arah jarum jam mengelilingi titik asal?`, r`The field is $\vec F=\frac{(-y,\,x)}{x^2+y^2}$, which is defined everywhere except at the origin. What is its work from $(1,0)$ to $(0,-2)$, if the path goes **anticlockwise** around the origin?`], '', 1.5 * PI, [r`Medan ini adalah $\nabla\theta$, jadi kerjanya sama dengan perubahan sudutnya. Berlawanan arah jarum jam dari $\theta=0$ ke sumbu $y$ negatif sudutnya bertambah $\frac{3\pi}2=4.71$.

Searah jarum jam hasilnya $-\frac\pi2$. Jadi di sini jalannya tetap penting, walaupun $\frac{\partial P}{\partial y}=\frac{\partial Q}{\partial x}$: daerahnya punya lubang di titik asal.`, r`This field is $\nabla\theta$, so the work equals the change of the angle. Going anticlockwise from $\theta=0$ to the negative $y$ axis, the angle grows by $\frac{3\pi}2=4.71$.

Clockwise the result is $-\frac\pi2$. So here the path still matters, although $\frac{\partial P}{\partial y}=\frac{\partial Q}{\partial x}$: the region has a hole at the origin.`]),
    part([r`Berapa kerja dari $\vec F=\frac{\vec r}{\lvert\vec r\rvert^3}$, dengan $\vec r=(x,y,z)$, dari $(0,0,1)$ ke $(2,2,1)$?`, r`What is the work of $\vec F=\frac{\vec r}{\lvert\vec r\rvert^3}$, with $\vec r=(x,y,z)$, from $(0,0,1)$ to $(2,2,1)$?`], '', 2 / 3, [r`Potensialnya $f=-\frac1{\lvert\vec r\rvert}$, seperti untuk gaya listrik dari sebuah muatan titik. Jarak kedua titik dari asal adalah 1 dan $\sqrt{4+4+1}=3$. Jadi kerjanya $-\frac13+1=\frac23$.`, r`The potential is $f=-\frac1{\lvert\vec r\rvert}$, as for the electric force of a point charge. The distances of the two points from the origin are 1 and $\sqrt{4+4+1}=3$. So the work is $-\frac13+1=\frac23$.`])),

  exam('mv-x-green', 'mv-green', 40, ['Dari tepi ke dalam', 'From the edge to the inside'],
    [r`**Teorema Green** menghubungkan sebuah integral di sepanjang kurva tertutup $C$ dengan sebuah integral di daerah $D$ di dalamnya:

$$\oint_CP\,dx+Q\,dy=\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dA$$

Semua kurva di sini dilalui berlawanan arah jarum jam. Fungsi di ruas kanan disebut **curl**, dan mengukur seberapa kuat medannya berputar di setiap titik. Teorema ini hanya berlaku kalau $P$ dan $Q$ mulus di seluruh $D$.

Dua bentuk lain juga dipakai. Luas sebuah daerah adalah $\frac12\oint(x\,dy-y\,dx)$. Dan **fluks**, yaitu berapa banyak medan yang keluar lewat tepinya, adalah $\iint_D(P_x+Q_y)\,dA$.`, r`**Green's theorem** links an integral along a closed curve $C$ to an integral over the region $D$ inside it:

$$\oint_CP\,dx+Q\,dy=\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dA$$

All curves here are run anticlockwise. The function on the right is called the **curl**, and measures how strongly the field rotates at each point. The theorem holds only if $P$ and $Q$ are smooth on all of $D$.

Two other forms are used as well. The area of a region is $\frac12\oint(x\,dy-y\,dx)$. And the **flux**, how much of the field leaves through the edge, is $\iint_D(P_x+Q_y)\,dA$.`], {},
    [r`Di bagian (e) satu suku dari medannya tidak didefinisikan di titik asal. Hitung suku itu langsung, dan pakai teorema Green hanya untuk yang lain.`, r`In part (e) one term of the field is not defined at the origin. Compute that term directly, and use Green's theorem only for the other.`],
    part([r`Hitung $\oint(x^2-y)\,dx+(3x+e^y)\,dy$ mengelilingi segitiga dengan titik sudut $(0,0)$, $(4,0)$, dan $(0,3)$.`, r`Compute $\oint(x^2-y)\,dx+(3x+e^y)\,dy$ around the triangle with corners $(0,0)$, $(4,0)$ and $(0,3)$.`], '', 24, [r`Curl-nya $\frac{\partial}{\partial x}(3x+e^y)-\frac{\partial}{\partial y}(x^2-y)=3+1=4$, tetap di mana-mana. Luas segitiganya $\frac12\cdot4\cdot3=6$, jadi hasilnya $4\cdot6=24$.`, r`The curl is $\frac{\partial}{\partial x}(3x+e^y)-\frac{\partial}{\partial y}(x^2-y)=3+1=4$, the same everywhere. The area of the triangle is $\frac12\cdot4\cdot3=6$, so the result is $4\cdot6=24$.`]),
    part([r`Berapa luas segi lima dengan titik sudut berturut-turut $(0,0)$, $(5,1)$, $(6,4)$, $(2,6)$, dan $(-1,3)$?`, r`What is the area of the pentagon with the corners $(0,0)$, $(5,1)$, $(6,4)$, $(2,6)$ and $(-1,3)$ in turn?`], '', 27, [r`Di sepanjang sebuah sisi lurus dari $(x_1,y_1)$ ke $(x_2,y_2)$ integral $\int(x\,dy-y\,dx)$ adalah $x_1y_2-x_2y_1$. Jumlahkan untuk kelima sisi (rumus tali sepatu):

$$\frac12(0+14+28+12+0)=27$$`, r`Along a straight side from $(x_1,y_1)$ to $(x_2,y_2)$ the integral $\int(x\,dy-y\,dx)$ is $x_1y_2-x_2y_1$. Add this for the five sides (the shoelace formula):

$$\frac12(0+14+28+12+0)=27$$`], 0),
    part([r`Berapa fluks dari $\vec F=(x^3,\,y^3)$ keluar dari lingkaran dengan jari-jari 2 di sekeliling titik asal?`, r`What is the flux of $\vec F=(x^3,\,y^3)$ out of the circle of radius 2 about the origin?`], '', 24 * PI, [r`$P_x+Q_y=3x^2+3y^2=3r^2$. Dalam koordinat polar

$$\int_0^{2\pi}\int_0^23r^2\cdot r\,dr\,d\theta=2\pi\cdot3\cdot\frac{16}4=24\pi=75.4$$`, r`$P_x+Q_y=3x^2+3y^2=3r^2$. In polar coordinates

$$\int_0^{2\pi}\int_0^23r^2\cdot r\,dr\,d\theta=2\pi\cdot3\cdot\frac{16}4=24\pi=75.4$$`]),
    part([r`Di inti sebuah trafo medan magnetnya berayun: $H=100\cos\omega t$ A/m dan $B=1.2\cos(\omega t-20°)$ T. $B$ sedikit terlambat, sehingga titik $(B,H)$ mengelilingi sebuah elips. Energi yang hilang per m³ di setiap siklus adalah luas elips itu, $\oint H\,dB$. Berapa besarnya?`, r`In the core of a transformer the magnetic field oscillates: $H=100\cos\omega t$ A/m and $B=1.2\cos(\omega t-20°)$ T. $B$ lags a little, so that the point $(B,H)$ goes round an ellipse. The energy lost per m³ in every cycle is the area of that ellipse, $\oint H\,dB$. How large is it?`], 'J', 120 * PI * sin(20 * D), [r`Dengan $\delta=20°$ dan satu siklus

$$\oint H\,dB=-\int H_0\cos\omega t\cdot B_0\omega\sin(\omega t-\delta)\,dt=\pi H_0B_0\sin\delta$$

karena $\sin(\omega t-\delta)=\sin\omega t\cos\delta-\cos\omega t\sin\delta$, dan hanya suku yang kedua menyumbang. Hasilnya $\pi\cdot100\cdot1.2\cdot0.342=129$ J. Pada 50 Hz itu 6.4 kW per m³, yang semuanya menjadi panas.`, r`With $\delta=20°$ and one cycle

$$\oint H\,dB=-\int H_0\cos\omega t\cdot B_0\omega\sin(\omega t-\delta)\,dt=\pi H_0B_0\sin\delta$$

because $\sin(\omega t-\delta)=\sin\omega t\cos\delta-\cos\omega t\sin\delta$, and only the second term contributes. The result is $\pi\cdot100\cdot1.2\cdot0.342=129$ J. At 50 Hz that is 6.4 kW per m³, all of which becomes heat.`]),
    part([r`Berapa sirkulasi $\oint\vec F\cdot d\vec r$ dari $\vec F=\frac{(-y,\,x)}{x^2+y^2}+(-y,\,x)$ mengelilingi lingkaran dengan jari-jari 2 di sekeliling titik asal?`, r`What is the circulation $\oint\vec F\cdot d\vec r$ of $\vec F=\frac{(-y,\,x)}{x^2+y^2}+(-y,\,x)$ around the circle of radius 2 about the origin?`], '', 10 * PI, [r`**Suku pertama** adalah gradien dari sudut $\theta$, dan satu putaran memberi $2\pi$. Teorema Green tidak boleh dipakai di sini, karena medannya tidak terdefinisi di titik asal. Curl-nya nol di semua titik yang lain, jadi teorema itu akan memberi nol, dan itu salah.

**Suku kedua** punya curl 2 di mana-mana: $2\cdot4\pi=8\pi$.

Jumlahnya $10\pi=31.4$.`, r`**The first term** is the gradient of the angle $\theta$, and one turn gives $2\pi$. Green's theorem may not be used here, because the field is not defined at the origin. Its curl is zero at all other points, so the theorem would give zero, which is wrong.

**The second term** has curl 2 everywhere: $2\cdot4\pi=8\pi$.

The sum is $10\pi=31.4$.`]),
    part([r`**Nefroida** adalah kurva $x=3\cos t-\cos3t$, $y=3\sin t-\sin3t$ untuk $0\le t\le2\pi$. Berapa luas di dalamnya?`, r`The **nephroid** is the curve $x=3\cos t-\cos3t$, $y=3\sin t-\sin3t$ for $0\le t\le2\pi$. What is the area inside it?`], '', 12 * PI, [r`Dengan rumus luasnya, dan $\cos t\cos3t+\sin t\sin3t=\cos2t$:

$$\frac12\int_0^{2\pi}(x\dot y-y\dot x)\,dt=\frac12\int_0^{2\pi}(12-12\cos2t)\,dt=12\pi=37.7$$

Bentuk ini terlihat sebagai garis cahaya yang terang di dasar sebuah cangkir kopi yang disinari dari samping.`, r`By the area formula, and $\cos t\cos3t+\sin t\sin3t=\cos2t$:

$$\frac12\int_0^{2\pi}(x\dot y-y\dot x)\,dt=\frac12\int_0^{2\pi}(12-12\cos2t)\,dt=12\pi=37.7$$

This shape can be seen as a bright line of light at the bottom of a coffee cup that is lit from the side.`])),
];

const FIELDS = [
  exam('mv-x-lipat-tiga', 'mv-lipat-tiga', 35, ['Volume, muatan, dan inersia', 'Volume, charge and inertia'],
    [r`Sebuah **integral lipat tiga** $\iiint f\,dV$ menjumlahkan $f$ di sebuah benda. Untuk $f=1$ hasilnya volume, dan untuk $f$ sebuah rapat massa atau rapat muatan hasilnya massa atau muatan total.

Dalam **koordinat silinder** $(r,\theta,z)$ potongan volumenya $dV=r\,dr\,d\theta\,dz$. Dalam **koordinat bola**, dengan $r$ jarak dari pusat, kulit tipis dengan tebal $dr$ punya volume $4\pi r^2\,dr$. Jadi untuk fungsi yang hanya bergantung pada $r$ cukup satu integral.

**Momen inersia** adalah $\iiint s^2\,dm$, dengan $s$ jarak dari sumbu putarnya. Untuk bola padat yang merata dengan massa $M$ dan jari-jari $R$ ia $\frac25MR^2$. Keenam bagian berdiri sendiri.`, r`A **triple integral** $\iiint f\,dV$ adds up $f$ over a solid. For $f=1$ the result is the volume, and for $f$ a density of mass or charge it is the total mass or charge.

In **cylindrical coordinates** $(r,\theta,z)$ the piece of volume is $dV=r\,dr\,d\theta\,dz$. In **spherical coordinates**, with $r$ the distance from the centre, a thin shell of thickness $dr$ has the volume $4\pi r^2\,dr$. So for a function that depends only on $r$ a single integral is enough.

The **moment of inertia** is $\iiint s^2\,dm$, with $s$ the distance from the axis of rotation. For a uniform solid ball of mass $M$ and radius $R$ it is $\frac25MR^2$. The six parts stand on their own.`], {},
    [r`Sebuah bola berongga adalah bola yang besar dikurangi bola yang kecil, dengan rapat massa yang sama.`, r`A hollow ball is a large ball minus a small one, with the same density.`],
    part([r`Berapa volume di antara kerucut $z=\sqrt{x^2+y^2}$ dan mangkuk terbalik $z=2-x^2-y^2$?`, r`What is the volume between the cone $z=\sqrt{x^2+y^2}$ and the upturned bowl $z=2-x^2-y^2$?`], '', (5 * PI) / 6, [r`Keduanya bertemu di mana $r=2-r^2$, jadi di $r=1$. Untuk $r<1$ mangkuknya ada di atas:

$$2\pi\int_0^1(2-r^2-r)\,r\,dr=2\pi\left(1-\frac14-\frac13\right)=\frac{5\pi}6=2.62$$`, r`They meet where $r=2-r^2$, so at $r=1$. For $r<1$ the bowl is on top:

$$2\pi\int_0^1(2-r^2-r)\,r\,dr=2\pi\left(1-\frac14-\frac13\right)=\frac{5\pi}6=2.62$$`]),
    part([r`Sebuah bola dengan jari-jari $R=10$ cm punya rapat muatan $\rho(r)=\rho_0\left(1-\frac rR\right)$, dengan $\rho_0=6$ µC/m³. Berapa muatan totalnya, dalam nC?`, r`A ball of radius $R=10$ cm has the charge density $\rho(r)=\rho_0\left(1-\frac rR\right)$, with $\rho_0=6$ µC/m³. What is its total charge, in nC?`], '', 2 * PI, [r`Jumlahkan kulit-kulitnya:

$$Q=\int_0^R\rho_0\left(1-\frac rR\right)4\pi r^2\,dr=4\pi\rho_0R^3\left(\frac13-\frac14\right)=\frac{\pi\rho_0R^3}3$$

Dengan $R^3=10^{-3}$ m³ itu $\frac{\pi\cdot6}3\cdot10^{-9}$ C $=6.28$ nC.`, r`Add up the shells:

$$Q=\int_0^R\rho_0\left(1-\frac rR\right)4\pi r^2\,dr=4\pi\rho_0R^3\left(\frac13-\frac14\right)=\frac{\pi\rho_0R^3}3$$

With $R^3=10^{-3}$ m³ that is $\frac{\pi\cdot6}3\cdot10^{-9}$ C $=6.28$ nC.`]),
    part([r`Sebuah bola berongga punya massa $M=3$ kg, jari-jari dalam $a=1$ m, dan jari-jari luar $b=2$ m. Berapa momen inersianya untuk sebuah sumbu lewat pusatnya, dalam kg m²?`, r`A hollow ball has mass $M=3$ kg, inner radius $a=1$ m and outer radius $b=2$ m. What is its moment of inertia about an axis through its centre, in kg m²?`], '', (1.2 * 31) / 7, [r`Dengan rapat massa $\rho$ sebuah bola padat punya massa $\frac43\pi\rho R^3$ dan momen inersia $\frac25\cdot\frac43\pi\rho R^5$. Kurangi bola yang kecil dari yang besar, dan bagi momen dengan massanya:

$$I=\frac25M\cdot\frac{b^5-a^5}{b^3-a^3}=1.2\cdot\frac{31}7=5.31$$`, r`With density $\rho$ a solid ball has mass $\frac43\pi\rho R^3$ and moment of inertia $\frac25\cdot\frac43\pi\rho R^5$. Subtract the small ball from the large one, and divide the moment by the mass:

$$I=\frac25M\cdot\frac{b^5-a^5}{b^3-a^3}=1.2\cdot\frac{31}7=5.31$$`]),
    part([r`Pilih sebuah titik secara acak dan merata di dalam bola dengan jari-jari 1. Berapa jarak rata-ratanya dari pusat?`, r`Choose a point at random, uniformly inside a ball of radius 1. What is its average distance from the centre?`], '', 0.75, [r`Rata-ratanya adalah $\iiint r\,dV$ dibagi dengan volumenya:

$$\frac{\int_0^1r\cdot4\pi r^2\,dr}{\frac43\pi}=\frac\pi{\frac43\pi}=\frac34$$

Kebanyakan titik ada di dekat kulitnya, karena di sana volumenya lebih besar.`, r`The average is $\iiint r\,dV$ divided by the volume:

$$\frac{\int_0^1r\cdot4\pi r^2\,dr}{\frac43\pi}=\frac\pi{\frac43\pi}=\frac34$$

Most points are near the surface, because there is more volume there.`]),
    part([r`Rapat peluang untuk menemukan elektron dari sebuah atom hidrogen sebanding dengan $e^{-2r/a}$, dengan $r$ jarak dari proton dan $a$ jari-jari Bohr. Berapa peluang bahwa jaraknya paling banyak $2a$?`, r`The probability density of finding the electron of a hydrogen atom is proportional to $e^{-2r/a}$, with $r$ the distance from the proton and $a$ the Bohr radius. What is the probability that the distance is at most $2a$?`], '', 1 - 13 * exp(-4), [r`Kulit dengan jari-jari $r$ menyumbang sebanding dengan $r^2e^{-2r/a}$. Dengan $u=\frac{2r}a$ peluangnya

$$\frac{\int_0^4u^2e^{-u}\,du}{\int_0^\infty u^2e^{-u}\,du}=1-e^{-4}\left(1+4+\frac{16}2\right)=1-13e^{-4}=0.762$$

Di sini dipakai antiturunan $-(u^2+2u+2)e^{-u}$, dan penyebutnya 2.`, r`A shell of radius $r$ contributes in proportion to $r^2e^{-2r/a}$. With $u=\frac{2r}a$ the probability is

$$\frac{\int_0^4u^2e^{-u}\,du}{\int_0^\infty u^2e^{-u}\,du}=1-e^{-4}\left(1+4+\frac{16}2\right)=1-13e^{-4}=0.762$$

This uses the antiderivative $-(u^2+2u+2)e^{-u}$, and the denominator is 2.`]),
    part([r`Potensial gravitasi di sebuah titik adalah $-G\iiint\frac{dm}d$, dengan $d$ jarak dari titik itu ke potongan massa $dm$. Untuk sebuah bola padat yang merata, berapa perbandingan potensial di pusatnya dengan potensial di permukaannya?`, r`The gravitational potential at a point is $-G\iiint\frac{dm}d$, with $d$ the distance from that point to the piece of mass $dm$. For a uniform solid ball, what is the ratio of the potential at its centre to the potential at its surface?`], '', 1.5, [r`**Di pusat** semua massa di sebuah kulit punya jarak yang sama, $r$: $\int_0^R\frac{4\pi\rho r^2}r\,dr=2\pi\rho R^2$.

**Di permukaan** bola itu bekerja seperti seluruh massanya ada di pusat: $\frac{\frac43\pi\rho R^3}R=\frac43\pi\rho R^2$.

Perbandingannya $\frac{2}{4/3}=1.5$.`, r`**At the centre** all mass in a shell is at the same distance, $r$: $\int_0^R\frac{4\pi\rho r^2}r\,dr=2\pi\rho R^2$.

**At the surface** the ball acts as if all its mass were at the centre: $\frac{\frac43\pi\rho R^3}R=\frac43\pi\rho R^2$.

The ratio is $\frac{2}{4/3}=1.5$.`])),

  exam('mv-x-divergensi', 'mv-divergensi', 35, ['Menghitung yang keluar', 'Counting what leaves'],
    [r`**Fluks** sebuah medan $\vec F$ lewat sebuah permukaan $S$ adalah $\iint_S\vec F\cdot\hat n\,dS$, dengan $\hat n$ vektor satuan yang tegak lurus ke permukaan itu. Kalau $\vec F$ sebuah aliran, fluks mengatakan berapa banyak yang lewat per detik.

**Divergensi** $\nabla\cdot\vec F=\frac{\partial F_x}{\partial x}+\frac{\partial F_y}{\partial y}+\frac{\partial F_z}{\partial z}$ mengatakan berapa banyak yang muncul di setiap titik. **Teorema divergensi** menghubungkan keduanya untuk sebuah permukaan yang tertutup, dengan $V$ benda di dalamnya dan $\hat n$ ke luar:

$$\iint_S\vec F\cdot\hat n\,dS=\iiint_V\nabla\cdot\vec F\,dV$$

Untuk medan listrik $\vec E$ hukum Gauss berkata bahwa fluksnya keluar dari sebuah permukaan tertutup adalah $\frac q{\varepsilon_0}$, dengan $q$ muatan di dalamnya dan $\varepsilon_0=8.854\cdot10^{-12}$ F/m.`, r`The **flux** of a field $\vec F$ through a surface $S$ is $\iint_S\vec F\cdot\hat n\,dS$, with $\hat n$ a unit vector perpendicular to that surface. If $\vec F$ is a flow, the flux says how much passes per second.

The **divergence** $\nabla\cdot\vec F=\frac{\partial F_x}{\partial x}+\frac{\partial F_y}{\partial y}+\frac{\partial F_z}{\partial z}$ says how much appears at every point. The **divergence theorem** links the two for a closed surface, with $V$ the solid inside it and $\hat n$ pointing outwards:

$$\iint_S\vec F\cdot\hat n\,dS=\iiint_V\nabla\cdot\vec F\,dV$$

For the electric field $\vec E$, Gauss's law says that its flux out of a closed surface is $\frac q{\varepsilon_0}$, with $q$ the charge inside and $\varepsilon_0=8.854\cdot10^{-12}$ F/m.`], {},
    [r`Permukaan yang terbuka bisa ditutup dengan sebuah cakram, dan fluks lewat cakram itu lalu dikurangkan. Untuk muatan di sudut kubus, susun delapan kubus di sekelilingnya.`, r`An open surface can be closed with a disc, and the flux through that disc is then subtracted. For the charge at the corner of a cube, stack eight cubes around it.`],
    part([r`Berapa fluks dari $\vec F=(x^2,y^2,z^2)$ keluar dari balok $0\le x\le1$, $0\le y\le2$, $0\le z\le3$?`, r`What is the flux of $\vec F=(x^2,y^2,z^2)$ out of the box $0\le x\le1$, $0\le y\le2$, $0\le z\le3$?`], '', 36, [r`$\nabla\cdot\vec F=2(x+y+z)$. Fungsi ini linear, jadi rata-ratanya di balok itu adalah nilainya di pusat $\left(\frac12,1,\frac32\right)$, yaitu 6. Kalikan dengan volumenya, 6: hasilnya 36.`, r`$\nabla\cdot\vec F=2(x+y+z)$. This function is linear, so its average over the box is its value at the centre $\left(\frac12,1,\frac32\right)$, which is 6. Multiply by the volume, 6: the result is 36.`], 0),
    part([r`Berapa fluks dari $\vec F=(xz,\,yz,\,z^2)$ keluar dari bola dengan jari-jari 1 dan pusat $(0,0,3)$?`, r`What is the flux of $\vec F=(xz,\,yz,\,z^2)$ out of the ball of radius 1 centred at $(0,0,3)$?`], '', 16 * PI, [r`$\nabla\cdot\vec F=z+z+2z=4z$. Rata-ratanya di bola adalah nilainya di pusat, $4\cdot3=12$. Kalikan dengan volumenya: $12\cdot\frac{4\pi}3=16\pi=50.3$.`, r`$\nabla\cdot\vec F=z+z+2z=4z$. Its average over the ball is its value at the centre, $4\cdot3=12$. Multiply by the volume: $12\cdot\frac{4\pi}3=16\pi=50.3$.`]),
    part([r`Berapa fluks dari $\vec F=(x,y,3)$ ke **atas** lewat permukaan $z=4-x^2-y^2$ dengan $z\ge0$? Alasnya, cakram di $z=0$, tidak ikut.`, r`What is the flux of $\vec F=(x,y,3)$ **upwards** through the surface $z=4-x^2-y^2$ with $z\ge0$? Its base, the disc at $z=0$, is not included.`], '', 28 * PI, [r`**Tutup permukaannya** dengan cakram berjari-jari 2 di $z=0$. $\nabla\cdot\vec F=2$, dan volumenya $2\pi\int_0^2(4-r^2)r\,dr=8\pi$. Jadi fluks keluar seluruhnya $16\pi$.

**Lewat cakramnya** arah keluar adalah ke bawah, jadi fluksnya $-3\cdot4\pi=-12\pi$.

**Selisihnya** adalah fluks lewat permukaan yang melengkung: $16\pi+12\pi=28\pi=88.0$.`, r`**Close the surface** with the disc of radius 2 at $z=0$. $\nabla\cdot\vec F=2$, and the volume is $2\pi\int_0^2(4-r^2)r\,dr=8\pi$. So the whole outward flux is $16\pi$.

**Through the disc** outwards means downwards, so the flux is $-3\cdot4\pi=-12\pi$.

**The difference** is the flux through the curved surface: $16\pi+12\pi=28\pi=88.0$.`]),
    part([r`Sebuah muatan titik 5 nC ada tepat di satu sudut sebuah kubus. Berapa fluks listrik lewat kubus itu, dalam V m?`, r`A point charge of 5 nC sits exactly at one corner of a cube. What is the electric flux through that cube, in V m?`], '', 5e-9 / (8 * 8.854e-12), [r`Susun delapan kubus seperti itu, sehingga muatannya ada di pusat kubus yang besar. Menurut hukum Gauss seluruh fluksnya $\frac q{\varepsilon_0}$, dan karena simetri setiap kubus mendapat seperdelapan:

$$\frac q{8\varepsilon_0}=\frac{5\cdot10^{-9}}{8\cdot8.854\cdot10^{-12}}=70.6$$`, r`Stack eight such cubes, so that the charge is at the centre of the large cube. By Gauss's law the whole flux is $\frac q{\varepsilon_0}$, and by symmetry every cube gets an eighth:

$$\frac q{8\varepsilon_0}=\frac{5\cdot10^{-9}}{8\cdot8.854\cdot10^{-12}}=70.6$$`]),
    part([r`Berapa fluks dari $\vec F=\frac{\vec r}{\lvert\vec r\rvert^3}$ ke atas lewat cakram $x^2+y^2\le9$ di ketinggian $z=4$?`, r`What is the flux of $\vec F=\frac{\vec r}{\lvert\vec r\rvert^3}$ upwards through the disc $x^2+y^2\le9$ at the height $z=4$?`], '', 0.4 * PI, [r`Di luar titik asal divergensi medan ini nol. Jadi cakram itu bisa diganti dengan permukaan lain dengan tepi yang sama, misalnya topi dari bola dengan jari-jari $\sqrt{9+16}=5$.

Di bola itu $\vec F$ tegak lurus ke permukaan dengan panjang $\frac1{25}$. Topinya setinggi $5-4=1$, dengan luas $2\pi\cdot5\cdot1=10\pi$. Fluksnya $\frac{10\pi}{25}=0.4\pi=1.26$.

Bilangan ini adalah **sudut ruang** dari cakram itu, dilihat dari titik asal.`, r`Away from the origin the divergence of this field is zero. So the disc may be replaced by another surface with the same edge, such as the cap of the sphere of radius $\sqrt{9+16}=5$.

On that sphere $\vec F$ is perpendicular to the surface with length $\frac1{25}$. The cap has height $5-4=1$, and area $2\pi\cdot5\cdot1=10\pi$. The flux is $\frac{10\pi}{25}=0.4\pi=1.26$.

This number is the **solid angle** of the disc, seen from the origin.`])),

  exam('mv-x-stokes', 'mv-stokes', 40, ['Sirkulasi dan hukum Maxwell', 'Circulation and Maxwell\'s laws'],
    [r`**Curl** $\nabla\times\vec F$ adalah vektor yang mengatakan seberapa kuat dan mengelilingi sumbu mana sebuah medan berputar. **Teorema Stokes** berkata bahwa sirkulasi di sepanjang tepi $C$ dari sebuah permukaan $S$ sama dengan fluks curl-nya lewat $S$:

$$\oint_C\vec F\cdot d\vec r=\iint_S(\nabla\times\vec F)\cdot\hat n\,dS$$

Arah $C$ dan $\hat n$ dihubungkan oleh aturan tangan kanan. Dua dari hukum Maxwell berbentuk curl. Dengan $\vec B$ medan magnet, $\vec E$ medan listrik, dan $\vec J$ rapat arus,

$$\nabla\times\vec B=\mu_0\vec J+\mu_0\varepsilon_0\frac{\partial\vec E}{\partial t},\qquad\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}$$

Konstantanya $\mu_0=4\pi\cdot10^{-7}$ H/m dan $\varepsilon_0=8.854\cdot10^{-12}$ F/m. Bagian (a) dan (b) murni matematika, dan bagian (c) sampai (f) memakai hukum Maxwell.`, r`The **curl** $\nabla\times\vec F$ is a vector that says how strongly, and about which axis, a field rotates. **Stokes' theorem** says that the circulation along the edge $C$ of a surface $S$ equals the flux of the curl through $S$:

$$\oint_C\vec F\cdot d\vec r=\iint_S(\nabla\times\vec F)\cdot\hat n\,dS$$

The directions of $C$ and $\hat n$ are linked by the right-hand rule. Two of Maxwell's laws have the form of a curl. With $\vec B$ the magnetic field, $\vec E$ the electric field and $\vec J$ the current density,

$$\nabla\times\vec B=\mu_0\vec J+\mu_0\varepsilon_0\frac{\partial\vec E}{\partial t},\qquad\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}$$

The constants are $\mu_0=4\pi\cdot10^{-7}$ H/m and $\varepsilon_0=8.854\cdot10^{-12}$ F/m. Parts (a) and (b) are pure mathematics, and parts (c) to (f) use Maxwell's laws.`], {},
    [r`Kalau medannya melingkar mengelilingi sebuah sumbu, sirkulasinya di lingkaran dengan jari-jari $r$ adalah $2\pi r$ kali besar medannya.`, r`If the field runs in circles about an axis, its circulation on a circle of radius $r$ is $2\pi r$ times the size of the field.`],
    part([r`Hitung $\oint\vec F\cdot d\vec r$ untuk $\vec F=(z,x,y)$ di sepanjang segitiga dari $(2,0,0)$ ke $(0,2,0)$, ke $(0,0,2)$, dan kembali.`, r`Compute $\oint\vec F\cdot d\vec r$ for $\vec F=(z,x,y)$ along the triangle from $(2,0,0)$ to $(0,2,0)$, to $(0,0,2)$, and back.`], '', 6, [r`Curl-nya $\nabla\times\vec F=(1,1,1)$, tetap di mana-mana. Vektor luas segitiga itu $\frac12(-2,2,0)\times(-2,0,2)=(2,2,2)$. Fluksnya hasil kali titik dari keduanya: 6.`, r`The curl is $\nabla\times\vec F=(1,1,1)$, the same everywhere. The area vector of the triangle is $\frac12(-2,2,0)\times(-2,0,2)=(2,2,2)$. The flux is the dot product of the two: 6.`]),
    part([r`$S$ adalah separuh bagian atas dari bola dengan jari-jari 2 dan pusat di titik asal, dengan $\hat n$ ke atas. Hitung $\iint_S(\nabla\times\vec F)\cdot\hat n\,dS$ untuk $\vec F=(yz,\,3x,\,e^z)$.`, r`$S$ is the upper half of the sphere of radius 2 centred at the origin, with $\hat n$ upwards. Compute $\iint_S(\nabla\times\vec F)\cdot\hat n\,dS$ for $\vec F=(yz,\,3x,\,e^z)$.`], '', 12 * PI, [r`Pakai teorema Stokes ke arah sebaliknya. Tepi $S$ adalah lingkaran dengan jari-jari 2 di $z=0$. Di sana $\vec F=(0,\,3x,\,1)$ dan $dz=0$, jadi

$$\oint3x\,dy=3\cdot(\text{luas lingkaran})=3\cdot4\pi=12\pi=37.7$$`, r`Use Stokes' theorem in the reverse direction. The edge of $S$ is the circle of radius 2 at $z=0$. There $\vec F=(0,\,3x,\,1)$ and $dz=0$, so

$$\oint3x\,dy=3\cdot(\text{area of the circle})=3\cdot4\pi=12\pi=37.7$$`]),
    part([r`Sebuah kawat lurus dengan jari-jari $a=1$ mm membawa arus $I=10$ A, yang tersebar merata di penampangnya. Berapa medan magnetnya di jarak $r=0.5$ mm dari sumbunya, dalam mT?`, r`A straight wire of radius $a=1$ mm carries the current $I=10$ A, spread evenly over its cross-section. What is the magnetic field at the distance $r=0.5$ mm from its axis, in mT?`], '', 1, [r`Lingkaran dengan jari-jari $r$ hanya dilewati oleh bagian $\frac{r^2}{a^2}$ dari arusnya. Jadi $2\pi rB=\mu_0I\frac{r^2}{a^2}$, dan

$$B=\frac{\mu_0Ir}{2\pi a^2}=\frac{2\cdot10^{-7}\cdot10\cdot0.5\cdot10^{-3}}{10^{-6}}=1.0\text{ mT}$$

Di dalam kawat medannya naik sebanding dengan $r$. Di permukaannya ia dua kali lebih besar daripada di sini.`, r`Only the fraction $\frac{r^2}{a^2}$ of the current passes through a circle of radius $r$. So $2\pi rB=\mu_0I\frac{r^2}{a^2}$, and

$$B=\frac{\mu_0Ir}{2\pi a^2}=\frac{2\cdot10^{-7}\cdot10\cdot0.5\cdot10^{-3}}{10^{-6}}=1.0\text{ mT}$$

Inside the wire the field rises in proportion to $r$. At the surface it is twice as large as here.`]),
    part([r`Di dalam sebuah solenoida yang panjang, dengan jari-jari $a=5$ cm, medan magnetnya merata dan naik dengan 20 T/s. Berapa besar medan listrik yang diinduksi di jarak 2 cm dari sumbunya, dalam V/m?`, r`Inside a long solenoid of radius $a=5$ cm the magnetic field is uniform and rises at 20 T/s. How large is the induced electric field at 2 cm from its axis, in V/m?`], '', 0.2, [r`Sirkulasi $\vec E$ di lingkaran dengan jari-jari $r$ sama besar dengan perubahan fluks magnet di dalamnya: $2\pi rE=\pi r^2\dot B$. Jadi $E=\frac{r\dot B}2=\frac{0.02\cdot20}2=0.2$ V/m.`, r`The circulation of $\vec E$ on a circle of radius $r$ equals in size the change of the magnetic flux inside it: $2\pi rE=\pi r^2\dot B$. So $E=\frac{r\dot B}2=\frac{0.02\cdot20}2=0.2$ V/m.`]),
    part([r`Berapa besar medan listrik itu di jarak 10 cm dari sumbu, **di luar** solenoida, di mana $\vec B=0$? Berikan jawabannya dalam V/m.`, r`How large is that electric field at 10 cm from the axis, **outside** the solenoid, where $\vec B=0$? Give the answer in V/m.`], '', 0.25, [r`Lingkaran ini mengelilingi seluruh solenoida, jadi $2\pi rE=\pi a^2\dot B$, dan

$$E=\frac{a^2\dot B}{2r}=\frac{0.0025\cdot20}{0.2}=0.25$$

Jadi ada tegangan di tempat yang tidak punya medan magnet. Begitulah kumparan kedua dari sebuah trafo bekerja.`, r`This circle surrounds the whole solenoid, so $2\pi rE=\pi a^2\dot B$, and

$$E=\frac{a^2\dot B}{2r}=\frac{0.0025\cdot20}{0.2}=0.25$$

So there is a voltage where there is no magnetic field. That is how the second coil of a transformer works.`]),
    part([r`Sebuah kapasitor punya dua keping bundar dengan jari-jari $R=5$ cm. Medan listrik di antaranya merata, dan berubah dengan $\frac{dE}{dt}=10^{12}$ V/(m s). **Arus perpindahan** adalah $\varepsilon_0\frac{dE}{dt}$ kali luas kepingnya. Berapa besarnya?`, r`A capacitor has two round plates of radius $R=5$ cm. The electric field between them is uniform, and changes at $\frac{dE}{dt}=10^{12}$ V/(m s). The **displacement current** is $\varepsilon_0\frac{dE}{dt}$ times the area of the plates. How large is it?`], 'A', 8.854 * PI * 0.0025, [r`$\varepsilon_0\pi R^2\dot E=8.854\cdot10^{-12}\cdot\pi\cdot0.0025\cdot10^{12}=0.0695$ A.

Itu sama dengan arus di kabel yang mengisi kapasitornya. Tanpa suku ini hukum Ampère akan memberi hasil yang berbeda untuk permukaan yang lewat di antara kedua keping.`, r`$\varepsilon_0\pi R^2\dot E=8.854\cdot10^{-12}\cdot\pi\cdot0.0025\cdot10^{12}=0.0695$ A.

That equals the current in the wires that charge the capacitor. Without this term Ampère's law would give a different result for a surface that passes between the two plates.`])),
];


const OLYMPIAD = [
  exam('mv-o-torus', 'mv-lipat', 40, ['Benda yang tersembunyi', 'The hidden solid'],
    [r`Semua titik $(x,y,z)$ di ruang yang memenuhi

$$(x^2+y^2+z^2+8)^2\le36(x^2+y^2)$$

membentuk sebuah benda pejal. Soal aslinya meminta volume benda itu, yang di sini menjadi bagian (b). Bagian (a) menuntunmu mengenali bentuknya. Bagian (c) sampai (e) kami tambahkan.

Yang membantu di sini adalah jarak ke sumbu $z$, yaitu $r=\sqrt{x^2+y^2}$. Pertidaksamaan di atas hanya memuat $r$ dan $z$. Jadi bendanya tidak berubah kalau diputar mengelilingi sumbu $z$, dan cukup kita pelajari penampangnya di bidang $(r,z)$.`, r`All points $(x,y,z)$ of space that satisfy

$$(x^2+y^2+z^2+8)^2\le36(x^2+y^2)$$

form a solid body. The original problem asks for the volume of this body, which is part (b) here. Part (a) leads you to recognise its shape. Parts (c) to (e) were added by us.

What helps here is the distance to the $z$ axis, $r=\sqrt{x^2+y^2}$. The inequality above contains only $r$ and $z$. So the body does not change when it is turned about the $z$ axis, and it is enough to study its cross-section in the $(r,z)$ plane.`],
    src('Putnam 2006 A1 (ditulis ulang; (a), (c), (d), dan (e) ditambahkan)', 2006),
    [r`Tarik akar dari kedua ruas, lalu lengkapkan kuadrat di $r$. Untuk volume dan luas permukaan, pakai teorema Pappus: luas penampang (atau keliling penampang) dikali jarak yang ditempuh titik beratnya.`, r`Take the square root of both sides, then complete the square in $r$. For the volume and the surface area use the theorem of Pappus: the area (or the perimeter) of the cross-section times the distance travelled by its centroid.`],
    part([r`Bentuk apakah benda itu? Berapa jarak titiknya yang paling jauh dari sumbu $z$?`, r`What shape is this body? How far from the $z$ axis is its farthest point?`], '', 4, [r`Kedua ruas adalah kuadrat bilangan yang tidak negatif, jadi akarnya boleh diambil:

$$r^2+z^2+8\le6r$$

Pindahkan $6r$ ke kiri dan lengkapkan kuadratnya, dengan $r^2-6r=(r-3)^2-9$:

$$(r-3)^2+z^2\le1$$

Di bidang $(r,z)$ ini cakram berjari-jari 1 dengan pusat di $r=3$. Kalau cakram itu diputar mengelilingi sumbu $z$, hasilnya **torus**, bentuk sebuah donat. Titik yang paling jauh dari sumbu ada di $r=3+1=4$.`, r`Both sides are squares of numbers that are not negative, so the square root may be taken:

$$r^2+z^2+8\le6r$$

Move $6r$ to the left and complete the square, with $r^2-6r=(r-3)^2-9$:

$$(r-3)^2+z^2\le1$$

In the $(r,z)$ plane this is a disc of radius 1 with its centre at $r=3$. If this disc is turned about the $z$ axis, the result is a **torus**, the shape of a doughnut. The point farthest from the axis is at $r=3+1=4$.`], 0),
    part([r`Berapa volumenya?`, r`What is its volume?`], '', 6 * PI * PI, [r`Menurut teorema Pappus, volume benda putar adalah luas penampangnya dikali panjang lintasan titik beratnya. Luas cakram itu $\pi$, dan titik beratnya menempuh lingkaran berkeliling $2\pi\cdot3$:

$$V=2\pi\cdot3\cdot\pi=6\pi^2=59.2\qquad\blacksquare$$

Teorema itu berasal dari koordinat silinder: $V=\iint2\pi r\,dr\,dz$, dan $\iint r\,dr\,dz$ adalah jarak titik berat dikali luasnya.`, r`By the theorem of Pappus, the volume of a solid of revolution is the area of the cross-section times the length of the path of its centroid. The area of the disc is $\pi$, and its centroid travels a circle of circumference $2\pi\cdot3$:

$$V=2\pi\cdot3\cdot\pi=6\pi^2=59.2\qquad\blacksquare$$

The theorem comes from cylindrical coordinates: $V=\iint2\pi r\,dr\,dz$, and $\iint r\,dr\,dz$ is the distance of the centroid times the area.`]),
    part([r`Berapa luas permukaannya?`, r`What is its surface area?`], '', 12 * PI * PI, [r`Pappus juga berlaku untuk kurva yang diputar: panjang kurvanya dikali panjang lintasan titik beratnya. Keliling cakram $2\pi$, jadi luasnya

$$2\pi\cdot3\cdot2\pi=12\pi^2=118$$`, r`Pappus also holds for a curve that is turned: the length of the curve times the length of the path of its centroid. The perimeter of the disc is $2\pi$, so the area is

$$2\pi\cdot3\cdot2\pi=12\pi^2=118$$`]),
    part([r`Hitung $\iiint(x^2+y^2)\,dV$ di benda itu. Untuk benda dengan kerapatan 1, ini momen inersianya terhadap sumbu $z$.`, r`Compute $\iiint(x^2+y^2)\,dV$ over this body. For a body of density 1 this is its moment of inertia about the $z$ axis.`], '', 58.5 * PI * PI, [r`Di koordinat silinder $dV=2\pi r\,dA$, dengan $dA=dr\,dz$ di penampangnya. Tulis $r=3+s$, jadi $s$ diukur dari pusat cakram:

$$2\pi\iint r^3\,dA=2\pi\iint\left(27+27s+9s^2+s^3\right)dA$$

Suku $27s$ dan $s^3$ habis karena cakramnya simetris. Untuk cakram berjari-jari 1, $\iint dA=\pi$ dan $\iint s^2\,dA=\frac\pi4$. Jadi hasilnya

$$2\pi\left(27\pi+\frac{9\pi}4\right)=58.5\,\pi^2=577$$`, r`In cylindrical coordinates $dV=2\pi r\,dA$, with $dA=dr\,dz$ in the cross-section. Write $r=3+s$, so $s$ is measured from the centre of the disc:

$$2\pi\iint r^3\,dA=2\pi\iint\left(27+27s+9s^2+s^3\right)dA$$

The terms $27s$ and $s^3$ vanish because the disc is symmetric. For a disc of radius 1, $\iint dA=\pi$ and $\iint s^2\,dA=\frac\pi4$. So the result is

$$2\pi\left(27\pi+\frac{9\pi}4\right)=58.5\,\pi^2=577$$`]),
    part([r`Berapa volume bagian benda itu yang ada di dalam silinder $x^2+y^2\le9$?`, r`What is the volume of the part of this body that lies inside the cylinder $x^2+y^2\le9$?`], '', 3 * PI * PI - (4 * PI) / 3, [r`Syaratnya $r\le3$, jadi yang diputar hanya setengah cakram dengan $s\le0$. Luasnya $\frac\pi2$. Integral $s$ di setengah cakram itu $-\frac23$, sebab

$$\iint_{s\le0}s\,dA=\int_{-1}^0s\cdot2\sqrt{1-s^2}\,ds=-\frac23$$

Jadi volumenya

$$2\pi\iint_{s\le0}(3+s)\,dA=2\pi\left(\frac{3\pi}2-\frac23\right)=25.4$$

Ini kurang dari separuh volume seluruhnya, karena bagian dalam donat berputar di lingkaran yang lebih kecil.`, r`The condition is $r\le3$, so only the half disc with $s\le0$ is turned. Its area is $\frac\pi2$. The integral of $s$ over this half disc is $-\frac23$, since

$$\iint_{s\le0}s\,dA=\int_{-1}^0s\cdot2\sqrt{1-s^2}\,ds=-\frac23$$

So the volume is

$$2\pi\iint_{s\le0}(3+s)\,dA=2\pi\left(\frac{3\pi}2-\frac23\right)=25.4$$

This is less than half of the whole volume, because the inner part of the doughnut turns on a smaller circle.`])),

  exam('mv-o-campuran', 'mv-parsial', 45, ['Dua persamaan, satu turunan campuran', 'Two equations, one mixed derivative'],
    [r`Fungsi $f(x,y)$ punya turunan parsial kedua yang kontinu untuk semua $x\ge1$ dan $y\ge1$. Di daerah itu berlaku dua persamaan:

$$x\,f_x+y\,f_y=xy\ln(xy)$$

$$x^2f_{xx}+y^2f_{yy}=xy$$

Indeks menyatakan turunan parsial: $f_x=\frac{\partial f}{\partial x}$, $f_{xx}=\frac{\partial^2f}{\partial x^2}$, dan $f_{xy}=\frac{\partial^2f}{\partial y\,\partial x}$.

Untuk setiap $s\ge1$ didefinisikan

$$m(s)=f(s+1,s+1)-f(s+1,s)-f(s,s+1)+f(s,s)$$

Soal aslinya meminta nilai terkecil $m(s)$ untuk semua $f$ yang memenuhi syarat dan semua $s\ge1$. Kita sampai di sana lewat empat bagian. Fungsi $f$ sendiri tidak perlu dicari.`, r`The function $f(x,y)$ has continuous second partial derivatives for all $x\ge1$ and $y\ge1$. In this region two equations hold:

$$x\,f_x+y\,f_y=xy\ln(xy)$$

$$x^2f_{xx}+y^2f_{yy}=xy$$

The indices denote partial derivatives: $f_x=\frac{\partial f}{\partial x}$, $f_{xx}=\frac{\partial^2f}{\partial x^2}$ and $f_{xy}=\frac{\partial^2f}{\partial y\,\partial x}$.

For every $s\ge1$ we define

$$m(s)=f(s+1,s+1)-f(s+1,s)-f(s,s+1)+f(s,s)$$

The original problem asks for the smallest value of $m(s)$ over all $f$ that satisfy the conditions and all $s\ge1$. We get there in four parts. The function $f$ itself need not be found.`],
    src('Putnam 2019 B4 (ditulis ulang, dibagi menjadi empat langkah)', 2019),
    [r`Terapkan operator $x\frac{\partial}{\partial x}+y\frac{\partial}{\partial y}$ sekali lagi pada persamaan pertama. Turunan campurannya lalu bisa dihitung.`, r`Apply the operator $x\frac{\partial}{\partial x}+y\frac{\partial}{\partial y}$ once more to the first equation. The mixed derivative can then be calculated.`],
    part([r`Cari $f_{xy}$ sebagai fungsi $x$ dan $y$. Berapa $f_{xy}(1,1)$?`, r`Find $f_{xy}$ as a function of $x$ and $y$. What is $f_{xy}(1,1)$?`], '', 0.5, [r`**Langkah 1: ruas kiri.** Terapkan operator itu pada $xf_x+yf_y$. Karena $f_{xy}=f_{yx}$, hasilnya

$$x^2f_{xx}+2xy\,f_{xy}+y^2f_{yy}+\left(xf_x+yf_y\right)$$

**Langkah 2: ruas kanan.** Tulis $u=xy$. Turunan $u\ln u$ terhadap $u$ adalah $\ln u+1$, dan operator itu mengubah $u$ menjadi $2u$. Hasilnya $2xy\ln(xy)+2xy$.

**Langkah 3: kurangi.** Kurangkan kedua persamaan yang diketahui, $xf_x+yf_y=xy\ln(xy)$ dan $x^2f_{xx}+y^2f_{yy}=xy$:

$$2xy\,f_{xy}=xy\ln(xy)+xy\quad\Rightarrow\quad f_{xy}=\frac{1+\ln(xy)}2$$

Di $(1,1)$ nilainya $\frac12$.`, r`**Step 1: the left side.** Apply the operator to $xf_x+yf_y$. Since $f_{xy}=f_{yx}$, the result is

$$x^2f_{xx}+2xy\,f_{xy}+y^2f_{yy}+\left(xf_x+yf_y\right)$$

**Step 2: the right side.** Write $u=xy$. The derivative of $u\ln u$ with respect to $u$ is $\ln u+1$, and the operator turns $u$ into $2u$. The result is $2xy\ln(xy)+2xy$.

**Step 3: subtract.** Subtract the two given equations, $xf_x+yf_y=xy\ln(xy)$ and $x^2f_{xx}+y^2f_{yy}=xy$:

$$2xy\,f_{xy}=xy\ln(xy)+xy\quad\Rightarrow\quad f_{xy}=\frac{1+\ln(xy)}2$$

At $(1,1)$ this is $\frac12$.`]),
    part([r`Berapa $f_{xy}(2,3)$?`, r`What is $f_{xy}(2,3)$?`], '', (1 + log(6)) / 2, [r`Masukkan $xy=6$ ke rumus di (a): $\frac{1+\ln6}2=1.40$.`, r`Insert $xy=6$ into the formula of (a): $\frac{1+\ln6}2=1.40$.`]),
    part([r`Berapa $m(1)=f(2,2)-f(2,1)-f(1,2)+f(1,1)$?`, r`What is $m(1)=f(2,2)-f(2,1)-f(1,2)+f(1,1)$?`], '', 2 * log(2) - 0.5, [r`Pakai teorema dasar kalkulus dua kali, sekali untuk $x$ dan sekali untuk $y$. Gabungan nilai di keempat sudut itu adalah integral turunan campurannya di dalam persegi:

$$m(1)=\int_1^2\int_1^2f_{xy}\,dy\,dx=\int_1^2\int_1^2\frac{1+\ln x+\ln y}2\,dy\,dx$$

Persegi itu luasnya 1, dan $\ln x$ serta $\ln y$ memberi integral yang sama. Jadi

$$m(1)=\frac12+\int_1^2\ln x\,dx=\frac12+\Big[x\ln x-x\Big]_1^2=2\ln2-\frac12=0.886$$`, r`Use the fundamental theorem of calculus twice, once for $x$ and once for $y$. This combination of the values at the four corners is the integral of the mixed derivative over the square:

$$m(1)=\int_1^2\int_1^2f_{xy}\,dy\,dx=\int_1^2\int_1^2\frac{1+\ln x+\ln y}2\,dy\,dx$$

The square has area 1, and $\ln x$ and $\ln y$ give the same integral. So

$$m(1)=\frac12+\int_1^2\ln x\,dx=\frac12+\Big[x\ln x-x\Big]_1^2=2\ln2-\frac12=0.886$$`]),
    part([r`Berapa $m(4)$? Lalu jawab soal aslinya: berapa nilai terkecil $m(s)$ untuk $s\ge1$?`, r`What is $m(4)$? Then answer the original problem: what is the smallest value of $m(s)$ for $s\ge1$?`], '', 5 * log(5) - 4 * log(4) - 0.5, [r`Cara yang sama untuk $s$ sembarang memberi

$$m(s)=\frac12+\int_s^{s+1}\ln x\,dx=(s+1)\ln(s+1)-s\ln s-\frac12$$

Untuk $s=4$ nilainya $5\ln5-4\ln4-\frac12=2.00$.

Fungsi $\ln x$ selalu naik, jadi integralnya di selang sepanjang 1 juga naik dengan $s$. Nilai terkecilnya di $s=1$, yaitu $2\ln2-\frac12$ dari (c). Nilai itu sama untuk setiap $f$ yang memenuhi syarat, karena $f_{xy}$ sudah ditentukan. $\blacksquare$`, r`The same method for any $s$ gives

$$m(s)=\frac12+\int_s^{s+1}\ln x\,dx=(s+1)\ln(s+1)-s\ln s-\frac12$$

For $s=4$ this is $5\ln5-4\ln4-\frac12=2.00$.

The function $\ln x$ always grows, so its integral over an interval of length 1 also grows with $s$. The smallest value is at $s=1$: the $2\ln2-\frac12$ of (c). It is the same for every $f$ that satisfies the conditions, because $f_{xy}$ is fixed. $\blacksquare$`])),

  exam('mv-o-cakram', 'mv-lipat', 55, ['Dua integral yang hampir sama', 'Two integrals that almost agree'],
    [r`Untuk setiap $R>0$ didefinisikan integral di cakram $x^2+y^2\le R^2$:

$$I(R)=\iint_{x^2+y^2\le R^2}\left(\frac{1+2x^2}{1+x^4+6x^2y^2+y^4}-\frac{1+y^2}{2+x^4+y^4}\right)dx\,dy$$

Soal aslinya: cari $\lim_{R\to\infty}I(R)$, atau buktikan bahwa limit itu tidak ada.

Integral setiap pecahan tumbuh tanpa batas kalau $R\to\infty$, jadi keduanya tidak boleh dihitung terpisah lalu dikurangkan. Yang berhingga hanya selisihnya. Kita pakai koordinat kutub, $x=r\cos\theta$, $y=r\sin\theta$, dan $dx\,dy=r\,dr\,d\theta$.`, r`For every $R>0$ an integral over the disc $x^2+y^2\le R^2$ is defined:

$$I(R)=\iint_{x^2+y^2\le R^2}\left(\frac{1+2x^2}{1+x^4+6x^2y^2+y^4}-\frac{1+y^2}{2+x^4+y^4}\right)dx\,dy$$

The original problem: find $\lim_{R\to\infty}I(R)$, or show that this limit does not exist.

The integral of each fraction grows without bound as $R\to\infty$, so the two may not be computed separately and then subtracted. Only their difference is finite. We use polar coordinates, $x=r\cos\theta$, $y=r\sin\theta$ and $dx\,dy=r\,dr\,d\theta$.`],
    src('Putnam 2021 A4 (ditulis ulang, dibagi menjadi empat langkah)', 2021),
    [r`Menukar $x$ dan $y$ tidak mengubah cakramnya, jadi $2x^2$ boleh diganti $x^2+y^2$. Putar pecahan kedua sejauh $45°$ dan ganti $r=\sqrt2\,\rho$. Hasilnya pecahan pertama, di cakram yang lebih kecil.`, r`Exchanging $x$ and $y$ does not change the disc, so $2x^2$ may be replaced by $x^2+y^2$. Turn the second fraction by $45°$ and substitute $r=\sqrt2\,\rho$. The result is the first fraction, on a smaller disc.`],
    part([r`Tulis $x^4+6x^2y^2+y^4$ dalam koordinat kutub. Berapa nilainya di $r=1$, $\theta=45°$?`, r`Write $x^4+6x^2y^2+y^4$ in polar coordinates. What is its value at $r=1$, $\theta=45°$?`], '', 2, [r`Karena $(x^2+y^2)^2=x^4+2x^2y^2+y^4$, ungkapan itu sama dengan $r^4+4x^2y^2$. Lalu $2xy=r^2\sin2\theta$, jadi

$$x^4+6x^2y^2+y^4=r^4\left(1+\sin^22\theta\right)$$

Di $r=1$ dan $\theta=45°$ nilainya $1+1=2$.`, r`Since $(x^2+y^2)^2=x^4+2x^2y^2+y^4$, the expression equals $r^4+4x^2y^2$. Then $2xy=r^2\sin2\theta$, so

$$x^4+6x^2y^2+y^4=r^4\left(1+\sin^22\theta\right)$$

At $r=1$ and $\theta=45°$ this is $1+1=2$.`], 0),
    part([r`Hitung $\int_0^{2\pi}\frac{d\theta}{1+\sin^22\theta}$.`, r`Compute $\int_0^{2\pi}\frac{d\theta}{1+\sin^22\theta}$.`], '', sqrt(2) * PI, [r`Mengganti $2\theta$ dengan $\phi$ tidak mengubah rata-ratanya selama satu putaran penuh, jadi integralnya sama dengan $\int_0^{2\pi}\frac{d\phi}{1+\sin^2\phi}$. Itu empat kali integral dari 0 sampai $\frac\pi2$. Dengan $t=\tan\phi$ berlaku $\sin^2\phi=\frac{t^2}{1+t^2}$ dan $d\phi=\frac{dt}{1+t^2}$:

$$4\int_0^\infty\frac{dt}{1+2t^2}=4\cdot\frac1{\sqrt2}\cdot\frac\pi2=\sqrt2\,\pi=4.44$$`, r`Replacing $2\theta$ by $\phi$ does not change the average over a full turn, so the integral equals $\int_0^{2\pi}\frac{d\phi}{1+\sin^2\phi}$. That is four times the integral from 0 to $\frac\pi2$. With $t=\tan\phi$ we have $\sin^2\phi=\frac{t^2}{1+t^2}$ and $d\phi=\frac{dt}{1+t^2}$:

$$4\int_0^\infty\frac{dt}{1+2t^2}=4\cdot\frac1{\sqrt2}\cdot\frac\pi2=\sqrt2\,\pi=4.44$$`]),
    part([r`Untuk $R$ yang sangat besar, berapa pertambahan integral pecahan **pertama** kalau $R$ digandakan?`, r`For very large $R$, by how much does the integral of the **first** fraction grow when $R$ is doubled?`], '', sqrt(2) * PI * log(2), [r`Menurut simetri, $1+2x^2$ boleh diganti dengan $1+r^2$. Untuk $r$ besar, angka 1 di pembilang dan penyebut tidak berarti lagi, dan pecahannya menuju $\frac{r^2}{r^4(1+\sin^22\theta)}$. Bersama $r\,dr\,d\theta$:

$$\int_0^{2\pi}\frac{d\theta}{1+\sin^22\theta}\int_R^{2R}\frac{dr}r=\sqrt2\,\pi\ln2=3.08$$

Pertambahannya tetap di setiap penggandaan, jadi integral ini tumbuh seperti $\ln R$ dan tidak konvergen.`, r`By symmetry $1+2x^2$ may be replaced by $1+r^2$. For large $r$ the number 1 in numerator and denominator no longer matters, and the fraction tends to $\frac{r^2}{r^4(1+\sin^22\theta)}$. Together with $r\,dr\,d\theta$:

$$\int_0^{2\pi}\frac{d\theta}{1+\sin^22\theta}\int_R^{2R}\frac{dr}r=\sqrt2\,\pi\ln2=3.08$$

The growth is the same at every doubling, so this integral grows like $\ln R$ and does not converge.`]),
    part([r`Berapa $\lim_{R\to\infty}I(R)$?`, r`What is $\lim_{R\to\infty}I(R)$?`], '', (PI * log(2)) / sqrt(2), [r`**Langkah 1: pecahan kedua.** Menurut simetri, pembilangnya boleh diganti $1+\frac{r^2}2$. Penyebutnya $2+x^4+y^4=2+r^4\left(1-\frac12\sin^22\theta\right)$. Memutar bidang sejauh $45°$ mengubah $\sin^22\theta$ menjadi $\cos^22\theta=1-\sin^22\theta$, jadi penyebutnya menjadi $2+\frac{r^4}2\left(1+\sin^22\theta\right)$.

**Langkah 2: ubah skalanya.** Ganti $r=\sqrt2\,\rho$. Pembilangnya menjadi $1+\rho^2$, penyebutnya $2\left(1+\rho^4(1+\sin^22\theta)\right)$, dan $r\,dr=2\rho\,d\rho$. Faktor 2 habis, dan yang tersisa persis pecahan pertama, di cakram berjari-jari $\frac R{\sqrt2}$.

**Langkah 3: kurangi.** Selisihnya integral pecahan pertama di cincin antara $\frac R{\sqrt2}$ dan $R$. Dengan cara di (c):

$$\lim_{R\to\infty}I(R)=\sqrt2\,\pi\ln\sqrt2=\frac{\sqrt2}2\,\pi\ln2=1.54\qquad\blacksquare$$`, r`**Step 1: the second fraction.** By symmetry its numerator may be replaced by $1+\frac{r^2}2$. Its denominator is $2+x^4+y^4=2+r^4\left(1-\frac12\sin^22\theta\right)$. Turning the plane by $45°$ changes $\sin^22\theta$ into $\cos^22\theta=1-\sin^22\theta$, so the denominator becomes $2+\frac{r^4}2\left(1+\sin^22\theta\right)$.

**Step 2: change the scale.** Substitute $r=\sqrt2\,\rho$. The numerator becomes $1+\rho^2$, the denominator $2\left(1+\rho^4(1+\sin^22\theta)\right)$, and $r\,dr=2\rho\,d\rho$. The factor 2 cancels, and what is left is exactly the first fraction, on the disc of radius $\frac R{\sqrt2}$.

**Step 3: subtract.** The difference is the integral of the first fraction over the ring between $\frac R{\sqrt2}$ and $R$. As in (c):

$$\lim_{R\to\infty}I(R)=\sqrt2\,\pi\ln\sqrt2=\frac{\sqrt2}2\,\pi\ln2=1.54\qquad\blacksquare$$`])),

  exam('mv-o-bola', 'mv-divergensi', 40, ['Nol di setiap bola', 'Zero over every sphere'],
    [r`Fungsi $f(x,y,z)$ bernilai real dan kontinu di seluruh ruang. Untuk **setiap** permukaan bola $S$ berjari-jari 1, di mana pun pusatnya, berlaku

$$\iint_Sf(x,y,z)\,dS=0$$

Soal aslinya: apakah $f$ harus nol di semua titik?

Pertanyaan ini wajar. Untuk ruas garis atau kotak kecil yang ukurannya bebas, jawabannya ya. Di sini ukuran bolanya tetap, yaitu 1, dan itu mengubah keadaannya. Bagian (a) sampai (c) melatih integral di bola, dan bagian (d) menjawab soal aslinya. "Bola satuan" di bawah ini adalah permukaan bola berjari-jari 1 dengan pusat di titik asal.`, r`The function $f(x,y,z)$ is real and continuous on all of space. For **every** spherical surface $S$ of radius 1, wherever its centre is, we have

$$\iint_Sf(x,y,z)\,dS=0$$

The original problem: must $f$ be zero at every point?

The question is natural. For small intervals or boxes of any size the answer is yes. Here the size of the sphere is fixed at 1, and this changes the situation. Parts (a) to (c) practise integrals over a sphere, and part (d) answers the original problem. The "unit sphere" below is the spherical surface of radius 1 with its centre at the origin.`],
    src('Putnam 2019 A4 (ditulis ulang; (a) sampai (c) ditambahkan)', 2019),
    [r`Potong bola berjari-jari $R$ dengan dua bidang sejajar yang berjarak $dx$. Luas pita di antaranya $2\pi R\,dx$, di mana pun bidang itu memotongnya. Ini hasil Archimedes.`, r`Cut a sphere of radius $R$ by two parallel planes at the distance $dx$. The area of the band between them is $2\pi R\,dx$, wherever the planes cut. This is a result of Archimedes.`],
    part([r`Berapa $\iint x^2\,dS$ di bola satuan?`, r`What is $\iint x^2\,dS$ over the unit sphere?`], '', (4 * PI) / 3, [r`Bola itu simetris, jadi integral $x^2$, $y^2$, dan $z^2$ sama besar. Jumlahnya $\iint(x^2+y^2+z^2)\,dS=\iint1\,dS=4\pi$. Jadi masing-masing $\frac{4\pi}3=4.19$.`, r`The sphere is symmetric, so the integrals of $x^2$, $y^2$ and $z^2$ are equal. Their sum is $\iint(x^2+y^2+z^2)\,dS=\iint1\,dS=4\pi$. So each of them is $\frac{4\pi}3=4.19$.`]),
    part([r`Berapa $\iint x^4\,dS$ di bola satuan?`, r`What is $\iint x^4\,dS$ over the unit sphere?`], '', 0.8 * PI, [r`Fungsi ini hanya bergantung pada $x$, jadi potong bolanya menjadi pita-pita dengan $x$ tetap. Luas setiap pita $2\pi\,dx$:

$$\iint x^4\,dS=2\pi\int_{-1}^1x^4\,dx=\frac{4\pi}5=2.51$$`, r`This function depends only on $x$, so cut the sphere into bands of constant $x$. The area of each band is $2\pi\,dx$:

$$\iint x^4\,dS=2\pi\int_{-1}^1x^4\,dx=\frac{4\pi}5=2.51$$`]),
    part([r`Berapa $\iint\cos(2x)\,dS$ di bola satuan?`, r`What is $\iint\cos(2x)\,dS$ over the unit sphere?`], '', 2 * PI * sin(2), [r`Dengan pita yang sama

$$\iint\cos(2x)\,dS=2\pi\int_{-1}^1\cos(2x)\,dx=2\pi\sin2=5.71$$`, r`With the same bands

$$\iint\cos(2x)\,dS=2\pi\int_{-1}^1\cos(2x)\,dx=2\pi\sin2=5.71$$`]),
    part([r`Coba $f(x,y,z)=\cos(kx)$. Berapa $k>0$ yang terkecil supaya integralnya nol di setiap bola berjari-jari 1, di mana pun pusatnya? Apa jawaban soal aslinya?`, r`Try $f(x,y,z)=\cos(kx)$. What is the smallest $k>0$ for which its integral is zero over every sphere of radius 1, wherever its centre is? What is the answer to the original problem?`], '', PI, [r`Misalkan pusat bola ada di $x=x_0$. Tulis $x=x_0+s$ dengan $-1\le s\le1$, dan pakai $\cos(kx_0+ks)=\cos kx_0\cos ks-\sin kx_0\sin ks$. Suku kedua ganjil di $s$, jadi integralnya nol:

$$\iint_S\cos(kx)\,dS=2\pi\cos(kx_0)\int_{-1}^1\cos(ks)\,ds=4\pi\cos(kx_0)\,\frac{\sin k}k$$

Supaya ini nol untuk setiap $x_0$, harus berlaku $\sin k=0$. Yang terkecil $k=\pi$.

Jadi $f(x,y,z)=\cos(\pi x)$ memenuhi semua syarat, tetapi tidak nol di titik asal. Jawaban soal aslinya: **tidak**, $f$ tidak harus nol di semua titik. $\blacksquare$`, r`Let the centre of the sphere be at $x=x_0$. Write $x=x_0+s$ with $-1\le s\le1$, and use $\cos(kx_0+ks)=\cos kx_0\cos ks-\sin kx_0\sin ks$. The second term is odd in $s$, so its integral is zero:

$$\iint_S\cos(kx)\,dS=2\pi\cos(kx_0)\int_{-1}^1\cos(ks)\,ds=4\pi\cos(kx_0)\,\frac{\sin k}k$$

For this to be zero for every $x_0$, we need $\sin k=0$. The smallest is $k=\pi$.

So $f(x,y,z)=\cos(\pi x)$ satisfies all conditions, but it is not zero at the origin. The answer to the original problem: **no**, $f$ need not be zero at every point. $\blacksquare$`])),
];

export const MULTI_EXAM_TOPICS = [
  { id: 'mv-vektor', items: SPACE }, { id: 'mv-turunan', items: CHANGE }, { id: 'mv-luas', items: AREA }, { id: 'mv-medan', items: FIELDS }, { id: 'mv-olimpiade', items: OLYMPIAD },
];
