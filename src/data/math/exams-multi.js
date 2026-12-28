// Exam and olympiad problems of the multivariable calculus lessons; format in ../circuits/exam.js.
// tests/multivariable.test.js works out every answer a second way.
import { exam, part, r } from '../circuits/exam.js';

const { PI, acos, exp, log, log2, sin, sqrt } = Math;
const D = PI / 180;
const src = (name, year) => ({ source: { name, url: `https://kskedlaya.org/putnam-archive/${year}s.pdf` } });
const hot = 100 * exp(-0.9);

const SPACE = [
  exam('mv-x-tetrahedron', 'mv-vektor', 30, ['Satu tetrahedron, lima ukuran', 'One tetrahedron, five measurements'],
    [r`$A(1,0,2)$, $B(3,1,0)$, $C(0,2,1)$, $D(2,3,4)$. Semua jawaban lewat dot dan cross.`, r`$A(1,0,2)$, $B(3,1,0)$, $C(0,2,1)$, $D(2,3,4)$. Every answer comes from dot and cross.`], {},
    [r`Hitung $\vec{AB}\times\vec{AC}$ sekali, lalu pakai tiga kali.`, r`Compute $\vec{AB}\times\vec{AC}$ once and use it three times.`],
    part([r`Sudut $BAC$?`, r`The angle $BAC$?`], '°', acos(2 / (3 * sqrt(6))) / D, [r`$\vec{AB}=(2,1,-2)$, $\vec{AC}=(-1,2,-1)$: $\cos\theta=\frac{2}{3\sqrt6}=0.272$, $74.2°$.`, r`$\vec{AB}=(2,1,-2)$, $\vec{AC}=(-1,2,-1)$: $\cos\theta=\frac{2}{3\sqrt6}=0.272$, $74.2°$.`]),
    part([r`Luas segitiga $ABC$?`, r`The area of triangle $ABC$?`], '', sqrt(50) / 2, [r`$\vec{AB}\times\vec{AC}=(3,4,5)$, separuh panjangnya $\frac{\sqrt{50}}2=3.54$.`, r`$\vec{AB}\times\vec{AC}=(3,4,5)$, half its length is $\frac{\sqrt{50}}2=3.54$.`]),
    part([r`Volume tetrahedronnya?`, r`The volume of the tetrahedron?`], '', 25 / 6, [r`$\frac16|(3,4,5)\cdot(1,3,2)|=\frac{25}6=4.17$.`, r`$\frac16|(3,4,5)\cdot(1,3,2)|=\frac{25}6=4.17$.`]),
    part([r`Jarak $D$ ke bidang $ABC$?`, r`The distance from $D$ to the plane $ABC$?`], '', 25 / sqrt(50), [r`$\frac{25}{\sqrt{50}}=3.54$.`, r`$\frac{25}{\sqrt{50}}=3.54$.`]),
    part([r`Jarak antara garis $AB$ dan garis $CD$?`, r`The distance between the lines $AB$ and $CD$?`], '', sqrt(5), [r`$\vec{AB}\times\vec{CD}=(2,1,-2)\times(2,1,3)=(5,-10,0)$. $\frac{|(5,-10,0)\cdot\vec{AC}|}{5\sqrt5}=\frac{25}{5\sqrt5}=\sqrt5=2.24$.`, r`$\vec{AB}\times\vec{CD}=(2,1,-2)\times(2,1,3)=(5,-10,0)$. $\frac{|(5,-10,0)\cdot\vec{AC}|}{5\sqrt5}=\frac{25}{5\sqrt5}=\sqrt5=2.24$.`])),

  exam('mv-x-bidang', 'mv-bidang', 30, ['Dua bidang, lalu tiga', 'Two planes, then three'],
    [r`$P_1$: $x+2y+2z=6$ dan $P_2$: $3x+4z=10$. Dua bagian terakhir tentang sistem $x+y+z=2$, $2x+y+3z=3$, $x+3y+az=b$.`, r`$P_1$: $x+2y+2z=6$ and $P_2$: $3x+4z=10$. The last two parts concern the system $x+y+z=2$, $2x+y+3z=3$, $x+3y+az=b$.`], {},
    [r`Titik garis potong yang paling dekat ke asal ada di bidang yang direntang kedua normal.`, r`The point of the line closest to the origin lies in the span of the two normals.`],
    part([r`Sudut antara kedua bidang?`, r`The angle between the planes?`], '°', acos(11 / 15) / D, [r`$\cos\theta=\frac{3+8}{3\cdot5}$: $42.8°$.`, r`$\cos\theta=\frac{3+8}{3\cdot5}$: $42.8°$.`]),
    part([r`Jarak titik asal ke garis potongnya?`, r`The distance from the origin to their line of intersection?`], '', sqrt(60 / 13), [r`$\vec r=s\vec n_1+t\vec n_2$: $9s+11t=6$, $11s+25t=10$, jadi $s=\frac5{13}$, $t=\frac3{13}$. $|\vec r|^2=6s+10t=\frac{60}{13}$, $|\vec r|=2.15$.`, r`$\vec r=s\vec n_1+t\vec n_2$: $9s+11t=6$, $11s+25t=10$, so $s=\frac5{13}$, $t=\frac3{13}$. $|\vec r|^2=6s+10t=\frac{60}{13}$, $|\vec r|=2.15$.`]),
    part([r`Koordinat $z$ dari bayangan cermin $(1,1,1)$ terhadap $P_1$?`, r`The $z$ coordinate of the mirror image of $(1,1,1)$ in $P_1$?`], '', 13 / 9, [r`$\vec n\cdot\vec p-d=-1$, $\vec p'=\vec p-2\cdot\frac{-1}9(1,2,2)$: $z=1+\frac49=1.44$.`, r`$\vec n\cdot\vec p-d=-1$, $\vec p'=\vec p-2\cdot\frac{-1}9(1,2,2)$: $z=1+\frac49=1.44$.`]),
    part([r`$a$ berapa yang membuat sistemnya nggak punya solusi tunggal?`, r`Which $a$ leaves the system without a unique solution?`], '', -1, [r`$\det=(a-9)-(2a-3)+5=-a-1$.`, r`$\det=(a-9)-(2a-3)+5=-a-1$.`], 0),
    part([r`Dengan $a$ itu, $b$ berapa yang memberi tak hingga solusi?`, r`With that $a$, which $b$ gives infinitely many solutions?`], '', 4, [r`Baris ketiga $=5\cdot$ pertama $-2\cdot$ kedua: $b=10-6$.`, r`The third row is $5$ times the first minus $2$ times the second: $b=10-6$.`], 0)),

  exam('mv-x-kurva', 'mv-kurva', 35, ['Spiral, komet, dan jam', 'A spiral, a comet and a clock'],
    [r`Dua bagian pertama tentang spiral $\vec r=(e^t\cos t,\ e^t\sin t)$.`, r`The first two parts concern the spiral $\vec r=(e^t\cos t,\ e^t\sin t)$.`], {},
    [r`Untuk komet, $\vec r\times\vec v$ tetap. Untuk jam, ingat sikloida isokron.`, r`For the comet, $\vec r\times\vec v$ is constant. For the clock, remember that the cycloid is isochronous.`],
    part([r`Panjangnya dari $t=0$ sampai $t=\pi$?`, r`Its length from $t=0$ to $t=\pi$?`], '', sqrt(2) * (exp(PI) - 1), [r`$v=\sqrt2e^t$: $\sqrt2(e^\pi-1)=31.3$.`, r`$v=\sqrt2e^t$: $\sqrt2(e^\pi-1)=31.3$.`]),
    part([r`Sudut antara $\vec r$ dan $\vec v$ (di semua $t$)?`, r`The angle between $\vec r$ and $\vec v$ (for every $t$)?`], '°', 45, [r`$\vec r\cdot\vec v=e^{2t}=e^t\cdot\sqrt2e^t\cos\theta$. Itu sebabnya disebut spiral sama sudut.`, r`$\vec r\cdot\vec v=e^{2t}=e^t\cdot\sqrt2e^t\cos\theta$. Hence the name equiangular spiral.`]),
    part([r`Kelengkungan $(t,t^2,t^3)$ di $t=1$?`, r`The curvature of $(t,t^2,t^3)$ at $t=1$?`], '', sqrt(76) / 14 ** 1.5, [r`$\vec v=(1,2,3)$, $\vec a=(0,2,6)$, $\vec v\times\vec a=(6,-6,2)$: $\frac{\sqrt{76}}{14^{3/2}}=0.166$.`, r`$\vec v=(1,2,3)$, $\vec a=(0,2,6)$, $\vec v\times\vec a=(6,-6,2)$: $\frac{\sqrt{76}}{14^{3/2}}=0.166$.`]),
    part([r`Komet Halley berlaju 54.5 km/s di titik terdekatnya, 0.59 satuan astronomi dari matahari. Lajunya di titik terjauh, 35.1 satuan (km/s)?`, r`Halley's comet moves at 54.5 km/s at its closest point, 0.59 astronomical units from the Sun. Its speed at the farthest point, 35.1 units (km/s)?`], '', (0.59 * 54.5) / 35.1, [r`Di kedua titik $\vec r\perp\vec v$: $\frac{0.59\cdot54.5}{35.1}=0.916$.`, r`At both points $\vec r\perp\vec v$: $\frac{0.59\cdot54.5}{35.1}=0.916$.`]),
    part([r`Manik meluncur tanpa gesekan di mangkuk sikloida yang dibentuk roda berjari-jari 25 cm ($g=9.8$). Periodenya untuk ayunan **besar**?`, r`A bead slides without friction in a cycloid bowl traced by a wheel of radius 25 cm ($g=9.8$). Its period for a **large** swing?`], 's', 4 * PI * sqrt(0.25 / 9.8), [r`$4\pi\sqrt{\frac Rg}=2.01$, sama untuk setiap amplitudo.`, r`$4\pi\sqrt{\frac Rg}=2.01$, the same for every amplitude.`])),
];

const CHANGE = [
  exam('mv-x-parsial', 'mv-parsial', 35, ['Taksiran dan toleransi', 'Estimates and tolerances'],
    [r`Pakai hampiran linear di empat bagian pertama.`, r`Use the linear approximation in the first four parts.`], {},
    [r`Untuk hasil kali dan pangkat, galat **relatif** yang dijumlahkan.`, r`For products and powers, **relative** errors add.`],
    part([r`$f=\sqrt{x^2+y^3}$. Kemiringannya ke arah $y$ di $(1,2)$?`, r`$f=\sqrt{x^2+y^3}$. Its slope in the $y$ direction at $(1,2)$?`], '', 2, [r`$\frac{3y^2}{2f}=\frac{12}6$.`, r`$\frac{3y^2}{2f}=\frac{12}6$.`]),
    part([r`Taksiran linear $f(1.04,1.98)$? (Toleransinya ketat.)`, r`The linear estimate of $f(1.04,1.98)$? (The tolerance is tight.)`], '', 3 + 0.04 / 3 - 0.04, [r`$3+\frac13\cdot0.04+2\cdot(-0.02)=2.9733$.`, r`$3+\frac13\cdot0.04+2\cdot(-0.02)=2.9733$.`], 0.0005),
    part([r`Segitiga bersisi 5 dan 8 mengapit $60°$. Kalau sudutnya bertambah $1°$, berapa sisi ketiganya bertambah?`, r`A triangle has sides 5 and 8 around an angle of $60°$. If the angle grows by $1°$, how much does the third side grow?`], '', (40 * sin(60 * D) / 7) * D, [r`$c^2=a^2+b^2-2ab\cos\gamma=49$. $\frac{\partial c}{\partial\gamma}=\frac{ab\sin\gamma}c=4.95$ per radian: 0.0864.`, r`$c^2=a^2+b^2-2ab\cos\gamma=49$. $\frac{\partial c}{\partial\gamma}=\frac{ab\sin\gamma}c=4.95$ per radian: 0.0864.`]),
    part([r`$g=\frac{4\pi^2L}{T^2}$ dari $L=1.000\pm0.002$ m dan $T=2.006\pm0.005$ s. Galat relatif terburuk $g$ (persen)?`, r`$g=\frac{4\pi^2L}{T^2}$ from $L=1.000\pm0.002$ m and $T=2.006\pm0.005$ s. The worst relative error of $g$ (percent)?`], '', 100 * (0.002 + 0.01 / 2.006), [r`$0.2+2\cdot0.249=0.70$. Mengukur 20 ayunan sekaligus membagi galat $T$ dengan 20.`, r`$0.2+2\cdot0.249=0.70$. Timing 20 swings at once divides the error of $T$ by 20.`]),
    part([r`$f=\ln(x^2+y^2)$. $f_{xy}(1,2)$?`, r`$f=\ln(x^2+y^2)$. $f_{xy}(1,2)$?`], '', -0.32, [r`$-\frac{4xy}{(x^2+y^2)^2}=-\frac8{25}$.`, r`$-\frac{4xy}{(x^2+y^2)^2}=-\frac8{25}$.`]),
    part([r`$k$ berapa yang membuat $u=e^{-kt}\sin3x$ memenuhi persamaan panas $u_t=2u_{xx}$?`, r`Which $k$ makes $u=e^{-kt}\sin3x$ satisfy the heat equation $u_t=2u_{xx}$?`], '', 18, [r`$-k=2\cdot(-9)$. Riak yang lebih rapat hilang lebih cepat, sebanding kuadratnya.`, r`$-k=2\cdot(-9)$. Finer ripples die faster, as the square.`], 0)),

  exam('mv-x-ekstrem', 'mv-ekstrem', 35, ['Lembah, pelana, dan garis terbaik', 'A valley, a saddle and the best line'],
    [r`Tiga bagian pertama: $f=x^3+8y^3-12xy$.`, r`The first three parts: $f=x^3+8y^3-12xy$.`], {},
    [r`Kedua syarat kritis memberi $x=2y^2$ dan $x^2=4y$.`, r`The two critical conditions give $x=2y^2$ and $x^2=4y$.`],
    part([r`Banyaknya titik kritis?`, r`The number of critical points?`], '', 2, [r`$4y^4=4y$: $y=0$ atau 1, yaitu $(0,0)$ dan $(2,1)$.`, r`$4y^4=4y$: $y=0$ or 1, that is $(0,0)$ and $(2,1)$.`], 0),
    part([r`Diskriminan $D=f_{xx}f_{yy}-f_{xy}^2$ di yang bukan asal?`, r`The discriminant $D=f_{xx}f_{yy}-f_{xy}^2$ at the one that is not the origin?`], '', 432, [r`$6x\cdot48y-144=576-144$: positif, jadi minimum lokal.`, r`$6x\cdot48y-144=576-144$: positive, so a local minimum.`], 0),
    part([r`Nilai $f$ di sana?`, r`The value of $f$ there?`], '', -8, [r`$8+8-24$.`, r`$8+8-24$.`], 0),
    part([r`Maksimum global $x^2+2y^2-x$ di cakram $x^2+y^2\le1$?`, r`The global maximum of $x^2+2y^2-x$ on the disc $x^2+y^2\le1$?`], '', 2.25, [r`Di dalam hanya ada minimum. Di tepi: $2-x^2-x$, terbesar di $x=-\frac12$: $\frac94$.`, r`Inside there is only a minimum. On the edge: $2-x^2-x$, largest at $x=-\frac12$: $\frac94$.`]),
    part([r`Kemiringan garis terbaik lewat $(1,2),(2,3),(4,4),(5,7)$?`, r`The slope of the best line through $(1,2),(2,3),(4,4),(5,7)$?`], '', 1.1, [r`$\bar x=3$, $\bar y=4$: $\frac{4+1+0+6}{4+1+1+4}=1.1$.`, r`$\bar x=3$, $\bar y=4$: $\frac{4+1+0+6}{4+1+1+4}=1.1$.`]),
    part([r`Hambatan $R$ yang paling cocok ke $V=IR$ (**lewat asal**) dari $I=1,2,3$ A dan $V=2.1,3.9,6.3$ V?`, r`The resistance $R$ best fitting $V=IR$ (**through the origin**) from $I=1,2,3$ A and $V=2.1,3.9,6.3$ V?`], 'Ω', 28.8 / 14, [r`$\frac d{dR}\sum(V-IR)^2=0$: $R=\frac{\sum VI}{\sum I^2}=\frac{28.8}{14}=2.06$, bukan rata-rata ketiga hambatannya.`, r`$\frac d{dR}\sum(V-IR)^2=0$: $R=\frac{\sum VI}{\sum I^2}=\frac{28.8}{14}=2.06$, not the mean of the three resistances.`])),

  exam('mv-x-gradien', 'mv-gradien', 35, ['Serangga di pelat panas', 'A bug on a hot plate'],
    [r`Suhu pelat $T=100e^{-(x^2+2y^2)/10}$ (°C, cm). Serangga ada di $(1,2)$.`, r`A plate has temperature $T=100e^{-(x^2+2y^2)/10}$ (°C, cm). A bug sits at $(1,2)$.`], {},
    [r`$\nabla T=T\cdot(-0.2x,-0.4y)$.`, r`$\nabla T=T\cdot(-0.2x,-0.4y)$.`],
    part([r`Laju naik suhu ke arah terbaik (°C/cm)?`, r`The rate of rise in the best direction (°C/cm)?`], '', hot * sqrt(0.68), [r`$T=100e^{-0.9}=40.7$. $|\nabla T|=40.7\sqrt{0.2^2+0.8^2}=33.5$.`, r`$T=100e^{-0.9}=40.7$. $|\nabla T|=40.7\sqrt{0.2^2+0.8^2}=33.5$.`]),
    part([r`Laju naiknya kalau ia berjalan lurus ke titik terpanas (°C/cm)?`, r`The rate if it walks straight towards the hottest point (°C/cm)?`], '', (hot * 1.8) / sqrt(5), [r`$\hat u=-\frac{(1,2)}{\sqrt5}$: $40.7\cdot\frac{0.2+1.6}{\sqrt5}=32.7$. Arah terbaik bukan arah ke puncak.`, r`$\hat u=-\frac{(1,2)}{\sqrt5}$: $40.7\cdot\frac{0.2+1.6}{\sqrt5}=32.7$. The best direction is not the direction of the peak.`]),
    part([r`Ia bergerak dengan $\vec v=(1,-0.5)$ cm/s. Suhu yang dirasakannya berubah berapa °C per detik?`, r`It moves at $\vec v=(1,-0.5)$ cm/s. How fast does the temperature it feels change (°C per second)?`], '', hot * 0.2, [r`$40.7(-0.2+0.4)=8.13$.`, r`$40.7(-0.2+0.4)=8.13$.`]),
    part([r`Jarak titik asal ke bidang singgung $xyz=6$ di $(1,2,3)$?`, r`The distance from the origin to the tangent plane of $xyz=6$ at $(1,2,3)$?`], '', 18 / 7, [r`$\nabla(xyz)=(6,3,2)$, panjangnya 7: $6x+3y+2z=18$, $\frac{18}7=2.57$.`, r`$\nabla(xyz)=(6,3,2)$, of length 7: $6x+3y+2z=18$, $\frac{18}7=2.57$.`]),
    part([r`$\nabla^2(r^5)$ di dua dimensi, di $r=2$?`, r`$\nabla^2(r^5)$ in two dimensions, at $r=2$?`], '', 200, [r`$f_{rr}+\frac1rf_r=20r^3+5r^3=25r^3$.`, r`$f_{rr}+\frac1rf_r=20r^3+5r^3=25r^3$.`], 0),
    part([r`Penurunan gradien di $\frac12(x^2+10y^2)$ dengan langkah tetap terbaik. Faktor penyusutan galat tiap langkah?`, r`Gradient descent on $\frac12(x^2+10y^2)$ with the best fixed step. The factor by which the error shrinks per step?`], '', 9 / 11, [r`$\frac{K-1}{K+1}=\frac9{11}=0.818$.`, r`$\frac{K-1}{K+1}=\frac9{11}=0.818$.`])),

  exam('mv-x-lagrange', 'mv-lagrange', 45, ['Terbaik dengan syarat', 'The best under a condition'],
    [r`Enam optimasi berkendala, dari kotak sampai saluran komunikasi.`, r`Six constrained optimisations, from boxes to communication channels.`], {},
    [r`Di bagian empat, isi saluran dari yang deraunya paling kecil sampai "permukaan airnya" rata.`, r`In part four, fill the channels from the quietest until the "water level" is even.`],
    part([r`Kotak (sejajar sumbu) terbesar di dalam elipsoida $\frac{x^2}9+\frac{y^2}4+z^2=1$: volumenya?`, r`The largest box (parallel to the axes) inside the ellipsoid $\frac{x^2}9+\frac{y^2}4+z^2=1$: its volume?`], '', 48 / (3 * sqrt(3)), [r`Ketiga suku sama dengan $\frac13$: $8\cdot\frac{3\cdot2\cdot1}{3\sqrt3}=9.24$.`, r`The three terms are each $\frac13$: $8\cdot\frac{3\cdot2\cdot1}{3\sqrt3}=9.24$.`]),
    part([r`Maksimum $2x+3y+6z$ di bola berjari-jari 2?`, r`The maximum of $2x+3y+6z$ on the sphere of radius 2?`], '', 14, [r`$|(2,3,6)|\cdot2=7\cdot2$.`, r`$|(2,3,6)|\cdot2=7\cdot2$.`]),
    part([r`Minimum $x^2+y^2+z^2$ dengan $x+y+z=6$ **dan** $x+2y+3z=13$?`, r`The minimum of $x^2+y^2+z^2$ with $x+y+z=6$ **and** $x+2y+3z=13$?`], '', 12.5, [r`$(x,y,z)=\alpha(1,1,1)+\beta(1,2,3)$: $3\alpha+6\beta=6$, $6\alpha+14\beta=13$. $\alpha=1,\beta=\frac12$: $(1.5,2,2.5)$.`, r`$(x,y,z)=\alpha(1,1,1)+\beta(1,2,3)$: $3\alpha+6\beta=6$, $6\alpha+14\beta=13$. $\alpha=1,\beta=\frac12$: $(1.5,2,2.5)$.`]),
    part([r`Daya total 10 dibagi ke tiga saluran dengan derau 1, 3, dan 8 untuk memaksimalkan $\sum\log_2\left(1+\frac{P_i}{N_i}\right)$. Maksimumnya (bit)?`, r`A total power of 10 is split over three channels with noise 1, 3 and 8 to maximise $\sum\log_2\left(1+\frac{P_i}{N_i}\right)$. The maximum (bits)?`], '', log2(7) + log2(7 / 3), [r`$P_i+N_i=$ permukaan $w$ untuk saluran yang dipakai. Dua saluran: $w=\frac{10+4}2=7<8$, jadi yang ketiga dibiarkan kosong. $\log_27+\log_2\frac73=4.03$. Modem DSL dan Wi-Fi membagi dayanya begini.`, r`$P_i+N_i=$ the level $w$ for the channels in use. With two: $w=\frac{10+4}2=7<8$, so the third stays empty. $\log_27+\log_2\frac73=4.03$. DSL modems and Wi-Fi share out power like this.`]),
    part([r`Dua pembangkit berbiaya $0.02P_1^2+10P_1$ dan $0.05P_2^2+8P_2$ per jam harus memberi 100 MW. Biaya marjinal di optimum?`, r`Two generators with hourly costs $0.02P_1^2+10P_1$ and $0.05P_2^2+8P_2$ must supply 100 MW. The marginal cost at the optimum?`], '', 0.32 / 0.14 + 10, [r`$0.04P_1+10=0.1P_2+8$ dan $P_1+P_2=100$: $P_1=57.1$, $\lambda=12.3$.`, r`$0.04P_1+10=0.1P_2+8$ and $P_1+P_2=100$: $P_1=57.1$, $\lambda=12.3$.`]),
    part([r`Jarak terdekat titik asal ke permukaan $xy^2z=32$?`, r`The shortest distance from the origin to the surface $xy^2z=32$?`], '', 4, [r`Kalikan syaratnya dengan $x$, $y$, $z$: $2x^2=\lambda f$, $2y^2=2\lambda f$, $2z^2=\lambda f$ dengan $f=xy^2z$. Jadi $y^2=2x^2$, $z^2=x^2$, $2x^4=32$: titik $(2,2\sqrt2,2)$, jaraknya $\sqrt{16}$.`, r`Multiply the conditions by $x$, $y$, $z$: $2x^2=\lambda f$, $2y^2=2\lambda f$, $2z^2=\lambda f$ with $f=xy^2z$. So $y^2=2x^2$, $z^2=x^2$, $2x^4=32$: the point $(2,2\sqrt2,2)$, at distance $\sqrt{16}$.`])),
];

const AREA = [
  exam('mv-x-lipat', 'mv-lipat', 40, ['Pilih koordinatnya dulu', 'Choose the coordinates first'],
    [r`Tiap integral di sini sulit di satu koordinat dan mudah di koordinat lain.`, r`Each integral here is hard in one set of coordinates and easy in another.`], {},
    [r`Balik urutan, polar, lalu $u=x+y$, $v=x-y$.`, r`Swap the order, go polar, then $u=x+y$, $v=x-y$.`],
    part([r`$\int_0^4\int_{\sqrt y}^2\frac{dx\,dy}{1+x^3}$?`, r`$\int_0^4\int_{\sqrt y}^2\frac{dx\,dy}{1+x^3}$?`], '', log(9) / 3, [r`Dibalik: $\int_0^2\frac{x^2}{1+x^3}dx=\frac{\ln9}3=0.732$.`, r`Swapped: $\int_0^2\frac{x^2}{1+x^3}dx=\frac{\ln9}3=0.732$.`]),
    part([r`$\iint\sqrt{x^2+y^2}\,dA$ di cakram $(x-1)^2+y^2\le1$?`, r`$\iint\sqrt{x^2+y^2}\,dA$ over the disc $(x-1)^2+y^2\le1$?`], '', 32 / 9, [r`$r\le2\cos\theta$: $\int_{-\pi/2}^{\pi/2}\frac{8\cos^3\theta}3d\theta=\frac83\cdot\frac43=3.56$.`, r`$r\le2\cos\theta$: $\int_{-\pi/2}^{\pi/2}\frac{8\cos^3\theta}3d\theta=\frac83\cdot\frac43=3.56$.`]),
    part([r`$\iint(x+y)^2e^{x-y}dA$ di $|x|+|y|\le1$?`, r`$\iint(x+y)^2e^{x-y}dA$ over $|x|+|y|\le1$?`], '', (exp(1) - exp(-1)) / 3, [r`$u,v\in[-1,1]$, $dA=\frac12du\,dv$: $\frac12\cdot\frac23\cdot(e-e^{-1})=0.783$.`, r`$u,v\in[-1,1]$, $dA=\frac12du\,dv$: $\frac12\cdot\frac23\cdot(e-e^{-1})=0.783$.`]),
    part([r`Galat $x$ dan $y$ sebuah lemparan panah bebas dan normal dengan simpangan baku $\sigma$. Peluang ia mendarat dalam jarak $\sigma$ dari pusat?`, r`The $x$ and $y$ errors of a dart are independent and normal with standard deviation $\sigma$. The probability of landing within $\sigma$ of the centre?`], '', 1 - exp(-0.5), [r`$\frac1{2\pi}\int_0^{2\pi}\int_0^1e^{-r^2/2}r\,dr\,d\theta=1-e^{-1/2}=0.393$, bukan 0.683 seperti di satu dimensi.`, r`$\frac1{2\pi}\int_0^{2\pi}\int_0^1e^{-r^2/2}r\,dr\,d\theta=1-e^{-1/2}=0.393$, not 0.683 as in one dimension.`]),
    part([r`Pusat massa ($\bar x$) seperempat cakram satuan di kuadran pertama?`, r`The centroid ($\bar x$) of the quarter unit disc in the first quadrant?`], '', 4 / (3 * PI), [r`$\frac{1/3}{\pi/4}=0.424$.`, r`$\frac{1/3}{\pi/4}=0.424$.`]),
    part([r`$\int_0^\infty x^2e^{-x^2}dx$?`, r`$\int_0^\infty x^2e^{-x^2}dx$?`], '', sqrt(PI) / 4, [r`Per bagian dengan $x\cdot xe^{-x^2}$: $\frac12\int_0^\infty e^{-x^2}dx=\frac{\sqrt\pi}4=0.443$.`, r`By parts with $x\cdot xe^{-x^2}$: $\frac12\int_0^\infty e^{-x^2}dx=\frac{\sqrt\pi}4=0.443$.`])),

  exam('mv-x-garis', 'mv-garis', 30, ['Kerja di berbagai jalan', 'Work along different paths'],
    [r`Sebelum menghitung, periksa dulu apakah medannya konservatif.`, r`Before computing, check whether the field is conservative.`], {},
    [r`Bagian keempat: medan itu menghitung perubahan sudut $\theta$.`, r`Part four: that field measures the change of the angle $\theta$.`],
    part([r`Kerja $\vec F=(y^2,x)$ di sepanjang $y=x^2$ dari $(0,0)$ ke $(2,4)$?`, r`The work of $\vec F=(y^2,x)$ along $y=x^2$ from $(0,0)$ to $(2,4)$?`], '', 6.4 + 16 / 3, [r`$\int_0^2(x^4+2x^2)dx=\frac{32}5+\frac{16}3=11.7$.`, r`$\int_0^2(x^4+2x^2)dx=\frac{32}5+\frac{16}3=11.7$.`]),
    part([r`$a$ berapa yang membuat $\vec F=(axy+y^3,\ 3x^2+3xy^2)$ konservatif?`, r`Which $a$ makes $\vec F=(axy+y^3,\ 3x^2+3xy^2)$ conservative?`], '', 6, [r`$ax+3y^2=6x+3y^2$.`, r`$ax+3y^2=6x+3y^2$.`], 0),
    part([r`Dengan $a$ itu, kerjanya dari $(0,0)$ ke $(1,2)$?`, r`With that $a$, its work from $(0,0)$ to $(1,2)$?`], '', 14, [r`$f=3x^2y+xy^3=6+8$.`, r`$f=3x^2y+xy^3=6+8$.`], 0),
    part([r`$\vec F=\frac{(-y,x)}{x^2+y^2}$ dari $(1,0)$ ke $(0,-2)$, berputar **berlawanan** arah jarum jam?`, r`$\vec F=\frac{(-y,x)}{x^2+y^2}$ from $(1,0)$ to $(0,-2)$, going round **anticlockwise**?`], '', 1.5 * PI, [r`$\Delta\theta=\frac{3\pi}2=4.71$. Searah jarum jam hasilnya $-\frac\pi2$.`, r`$\Delta\theta=\frac{3\pi}2=4.71$. Clockwise it would be $-\frac\pi2$.`]),
    part([r`Kerja $\vec F=\frac{\vec r}{|\vec r|^3}$ dari $(0,0,1)$ ke $(2,2,1)$?`, r`The work of $\vec F=\frac{\vec r}{|\vec r|^3}$ from $(0,0,1)$ to $(2,2,1)$?`], '', 2 / 3, [r`$f=-\frac1{|\vec r|}$: $1-\frac13$.`, r`$f=-\frac1{|\vec r|}$: $1-\frac13$.`])),

  exam('mv-x-green', 'mv-green', 40, ['Dari tepi ke dalam', 'From the edge to the inside'],
    [r`Semua kurva berlawanan arah jarum jam.`, r`All curves are anticlockwise.`], {},
    [r`Di bagian kelima, pisahkan pusaran dari bagian yang mulus.`, r`In part five, separate the vortex from the smooth part.`],
    part([r`$\oint(x^2-y)dx+(3x+e^y)dy$ mengelilingi segitiga $(0,0),(4,0),(0,3)$?`, r`$\oint(x^2-y)dx+(3x+e^y)dy$ round the triangle $(0,0),(4,0),(0,3)$?`], '', 24, [r`Curl $3+1=4$, luas 6.`, r`Curl $3+1=4$, area 6.`]),
    part([r`Luas segi lima $(0,0),(5,1),(6,4),(2,6),(-1,3)$?`, r`The area of the pentagon $(0,0),(5,1),(6,4),(2,6),(-1,3)$?`], '', 27, [r`Tali sepatu: $\frac12(0+14+28+12+0)$.`, r`Shoelace: $\frac12(0+14+28+12+0)$.`], 0),
    part([r`Fluks $\vec F=(x^3,y^3)$ keluar dari lingkaran berjari-jari 2?`, r`The flux of $\vec F=(x^3,y^3)$ out of the circle of radius 2?`], '', 24 * PI, [r`$\iint3r^2dA=3\cdot2\pi\cdot\frac{16}4=24\pi=75.4$.`, r`$\iint3r^2dA=3\cdot2\pi\cdot\frac{16}4=24\pi=75.4$.`]),
    part([r`Inti trafo: $H=100\cos\omega t$ A/m dan $B=1.2\cos(\omega t-20°)$ T. Energi yang hilang tiap siklus per m³ ($\oint H\,dB$)?`, r`A transformer core: $H=100\cos\omega t$ A/m and $B=1.2\cos(\omega t-20°)$ T. The energy lost per cycle and per m³ ($\oint H\,dB$)?`], 'J', 120 * PI * sin(20 * D), [r`Luas elipsnya $\pi H_0B_0\sin\delta=129$. Di 50 Hz itu 6.4 kW tiap m³.`, r`The ellipse has area $\pi H_0B_0\sin\delta=129$. At 50 Hz that is 6.4 kW per m³.`]),
    part([r`Sirkulasi $\vec F=\frac{(-y,x)}{x^2+y^2}+(-y,x)$ mengelilingi lingkaran berjari-jari 2 di asal?`, r`The circulation of $\vec F=\frac{(-y,x)}{x^2+y^2}+(-y,x)$ round the circle of radius 2 about the origin?`], '', 10 * PI, [r`$2\pi+2\cdot4\pi=31.4$. Green hanya boleh dipakai di suku kedua.`, r`$2\pi+2\cdot4\pi=31.4$. Green may be used on the second term only.`]),
    part([r`Luas nefroida $x=3\cos t-\cos3t$, $y=3\sin t-\sin3t$?`, r`The area of the nephroid $x=3\cos t-\cos3t$, $y=3\sin t-\sin3t$?`], '', 12 * PI, [r`$\frac12\int(x\dot y-y\dot x)dt=\frac12\int(12-12\cos2t)dt=12\pi=37.7$. Itu bentuk cahaya di dasar cangkir kopi.`, r`$\frac12\int(x\dot y-y\dot x)dt=\frac12\int(12-12\cos2t)dt=12\pi=37.7$. It is the shape of the light in a coffee cup.`])),
];

const FIELDS = [
  exam('mv-x-lipat-tiga', 'mv-lipat-tiga', 35, ['Volume, muatan, dan inersia', 'Volume, charge and inertia'],
    [r`Pilih silinder atau bola menurut bentuk daerahnya.`, r`Choose cylindrical or spherical by the shape of the region.`], {},
    [r`Bola berongga adalah bola besar dikurangi bola kecil.`, r`A hollow ball is a large ball minus a small one.`],
    part([r`Volume di antara $z=\sqrt{x^2+y^2}$ dan $z=2-x^2-y^2$?`, r`The volume between $z=\sqrt{x^2+y^2}$ and $z=2-x^2-y^2$?`], '', (5 * PI) / 6, [r`Bertemu di $r=1$: $2\pi\int_0^1(2-r^2-r)r\,dr=2\pi\cdot\frac5{12}=2.62$.`, r`They meet at $r=1$: $2\pi\int_0^1(2-r^2-r)r\,dr=2\pi\cdot\frac5{12}=2.62$.`]),
    part([r`Bola 10 cm dengan rapat muatan $\rho_0\left(1-\frac rR\right)$, $\rho_0=6$ µC/m³. Muatan totalnya (nC)?`, r`A 10 cm ball has charge density $\rho_0\left(1-\frac rR\right)$, $\rho_0=6$ µC/m³. Its total charge (nC)?`], '', 2 * PI, [r`$4\pi\rho_0R^3\left(\frac13-\frac14\right)=\frac{\pi\rho_0R^3}3=6.28$.`, r`$4\pi\rho_0R^3\left(\frac13-\frac14\right)=\frac{\pi\rho_0R^3}3=6.28$.`]),
    part([r`Bola berongga bermassa 3 kg, jari-jari dalam 1 m dan luar 2 m. Momen inersianya (kg m²)?`, r`A hollow ball of mass 3 kg, inner radius 1 m, outer radius 2 m. Its moment of inertia (kg m²)?`], '', (1.2 * 31) / 7, [r`$\frac25M\frac{b^5-a^5}{b^3-a^3}=1.2\cdot\frac{31}7=5.31$.`, r`$\frac25M\frac{b^5-a^5}{b^3-a^3}=1.2\cdot\frac{31}7=5.31$.`]),
    part([r`Jarak rata-rata titik di dalam bola satuan ke pusatnya?`, r`The average distance of a point in the unit ball from its centre?`], '', 0.75, [r`$\frac{4\pi/4}{4\pi/3}$.`, r`$\frac{4\pi/4}{4\pi/3}$.`]),
    part([r`Peluang elektron hidrogen ($\propto e^{-2r/a}$) ada dalam jarak $2a$ dari proton?`, r`The probability that the hydrogen electron ($\propto e^{-2r/a}$) is within $2a$ of the proton?`], '', 1 - 13 * exp(-4), [r`$1-e^{-4}(1+4+8)=0.762$.`, r`$1-e^{-4}(1+4+8)=0.762$.`]),
    part([r`Potensial gravitasi di pusat bola seragam dibagi potensial di permukaannya?`, r`The gravitational potential at the centre of a uniform ball over that at its surface?`], '', 1.5, [r`$\int_0^R\frac{4\pi\rho r^2}r\,dr=2\pi\rho R^2$ dibanding $\frac43\pi\rho R^2$.`, r`$\int_0^R\frac{4\pi\rho r^2}r\,dr=2\pi\rho R^2$ against $\frac43\pi\rho R^2$.`])),

  exam('mv-x-divergensi', 'mv-divergensi', 35, ['Menghitung yang keluar', 'Counting what leaves'],
    [r`Lima fluks. Tiga lewat teorema divergensi, dua lewat simetri dan sudut ruang.`, r`Five fluxes. Three by the divergence theorem, two by symmetry and solid angle.`], {},
    [r`Tutup permukaan yang terbuka dengan cakram, lalu kurangi. Untuk muatan di sudut kubus, susun delapan kubus.`, r`Close an open surface with a disc, then subtract. For the charge at the corner of a cube, stack eight cubes.`],
    part([r`$\vec F=(x^2,y^2,z^2)$ keluar dari balok $[0,1]\times[0,2]\times[0,3]$?`, r`$\vec F=(x^2,y^2,z^2)$ out of the box $[0,1]\times[0,2]\times[0,3]$?`], '', 36, [r`$\nabla\cdot\vec F=2(x+y+z)$, rata-ratanya 6, volumenya 6.`, r`$\nabla\cdot\vec F=2(x+y+z)$, average 6, volume 6.`], 0),
    part([r`$\vec F=(xz,yz,z^2)$ keluar dari bola satuan berpusat di $(0,0,3)$?`, r`$\vec F=(xz,yz,z^2)$ out of the unit ball centred at $(0,0,3)$?`], '', 16 * PI, [r`$\nabla\cdot\vec F=4z$, rata-ratanya 12: $12\cdot\frac{4\pi}3=50.3$.`, r`$\nabla\cdot\vec F=4z$, average 12: $12\cdot\frac{4\pi}3=50.3$.`]),
    part([r`$\vec F=(x,y,3)$ ke **atas** lewat $z=4-x^2-y^2$, $z\ge0$ (tanpa alasnya)?`, r`$\vec F=(x,y,3)$ **upwards** through $z=4-x^2-y^2$, $z\ge0$ (without its base)?`], '', 28 * PI, [r`Tertutup: $2\cdot8\pi=16\pi$. Lewat alas ke bawah: $-3\cdot4\pi$. Jadi $28\pi=88.0$.`, r`Closed: $2\cdot8\pi=16\pi$. Down through the base: $-3\cdot4\pi$. So $28\pi=88.0$.`]),
    part([r`Muatan 5 nC tepat di satu sudut kubus. Fluks listrik lewat kubus itu (V m)?`, r`A 5 nC charge sits exactly at a corner of a cube. The electric flux through that cube (V m)?`], '', 5e-9 / (8 * 8.854e-12), [r`$\frac{q}{8\varepsilon_0}=70.6$.`, r`$\frac{q}{8\varepsilon_0}=70.6$.`]),
    part([r`$\vec F=\frac{\vec r}{|\vec r|^3}$ ke atas lewat cakram $x^2+y^2\le9$ di $z=4$?`, r`$\vec F=\frac{\vec r}{|\vec r|^3}$ upwards through the disc $x^2+y^2\le9$ at $z=4$?`], '', 0.4 * PI, [r`Sama dengan lewat topi bola berjari-jari 5 di atas cakram itu: $2\pi\left(1-\frac45\right)=1.26$, yaitu sudut ruangnya.`, r`The same as through the cap of the sphere of radius 5 above the disc: $2\pi\left(1-\frac45\right)=1.26$, its solid angle.`])),

  exam('mv-x-stokes', 'mv-stokes', 40, ['Sirkulasi dan hukum Maxwell', 'Circulation and Maxwell\'s laws'],
    [r`Dua soal Stokes murni, lalu empat soal medan. $\mu_0=4\pi\cdot10^{-7}$, $\varepsilon_0=8.854\cdot10^{-12}$ (SI).`, r`Two pure Stokes problems, then four on fields. $\mu_0=4\pi\cdot10^{-7}$, $\varepsilon_0=8.854\cdot10^{-12}$ (SI).`], {},
    [r`Untuk medan melingkar: $2\pi r$ kali medannya sama dengan curl dikali luas yang menembus lingkaran itu.`, r`For circular fields: $2\pi r$ times the field equals the curl times the area that pierces the circle.`],
    part([r`$\oint\vec F\cdot d\vec r$ untuk $\vec F=(z,x,y)$ mengelilingi $(2,0,0)\to(0,2,0)\to(0,0,2)\to(2,0,0)$?`, r`$\oint\vec F\cdot d\vec r$ for $\vec F=(z,x,y)$ round $(2,0,0)\to(0,2,0)\to(0,0,2)\to(2,0,0)$?`], '', 6, [r`Curl $(1,1,1)$, vektor luas $(2,2,2)$.`, r`Curl $(1,1,1)$, area vector $(2,2,2)$.`]),
    part([r`$\iint(\nabla\times\vec F)\cdot\hat n\,dS$ untuk $\vec F=(yz,3x,e^z)$ di setengah bola atas berjari-jari 2, $\hat n$ ke atas?`, r`$\iint(\nabla\times\vec F)\cdot\hat n\,dS$ for $\vec F=(yz,3x,e^z)$ over the upper hemisphere of radius 2, $\hat n$ upwards?`], '', 12 * PI, [r`Di tepinya $z=0$: $\oint3x\,dy=3\cdot4\pi=37.7$.`, r`On the edge $z=0$: $\oint3x\,dy=3\cdot4\pi=37.7$.`]),
    part([r`Kawat berjari-jari 1 mm membawa 10 A merata. Medan magnetnya 0.5 mm dari sumbu (mT)?`, r`A wire of radius 1 mm carries 10 A evenly. The magnetic field 0.5 mm from its axis (mT)?`], '', 1, [r`$\frac{\mu_0Ir}{2\pi a^2}=1.0$ mT, separuh dari yang di permukaannya.`, r`$\frac{\mu_0Ir}{2\pi a^2}=1.0$ mT, half of that at the surface.`]),
    part([r`Medan di dalam solenoida berjari-jari 5 cm naik 20 T/s. Medan listrik induksi 2 cm dari sumbu (V/m)?`, r`The field in a solenoid of radius 5 cm rises at 20 T/s. The induced electric field 2 cm from the axis (V/m)?`], '', 0.2, [r`$2\pi rE=\pi r^2\dot B$: $E=\frac{r\dot B}2$.`, r`$2\pi rE=\pi r^2\dot B$: $E=\frac{r\dot B}2$.`]),
    part([r`Dan 10 cm dari sumbu, **di luar** solenoida, tempat $\vec B=0$ (V/m)?`, r`And 10 cm from the axis, **outside** the solenoid, where $\vec B=0$ (V/m)?`], '', 0.25, [r`$2\pi rE=\pi a^2\dot B$: $\frac{a^2\dot B}{2r}=0.25$. Tegangan muncul di tempat yang nggak punya medan magnet: begitulah trafo.`, r`$2\pi rE=\pi a^2\dot B$: $\frac{a^2\dot B}{2r}=0.25$. A voltage appears where there is no magnetic field: that is a transformer.`]),
    part([r`Keping kapasitor berjari-jari 5 cm dengan $\frac{dE}{dt}=10^{12}$ V/(m s). Arus perpindahan totalnya?`, r`Capacitor plates of radius 5 cm with $\frac{dE}{dt}=10^{12}$ V/(m s). The total displacement current?`], 'A', 8.854 * PI * 0.0025, [r`$\varepsilon_0\pi R^2\dot E=0.0695$, sama dengan arus di kabelnya.`, r`$\varepsilon_0\pi R^2\dot E=0.0695$, equal to the current in the wires.`])),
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
