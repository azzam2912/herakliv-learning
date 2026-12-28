// Exam and olympiad problems of the physics lessons (electricity and magnetism in exams-em.js); format in ../circuits/exam.js.
// tests/physics.test.js works out every answer a second way. g = 9.8 m/s² everywhere.
import { exam, part, r } from '../circuits/exam.js';
import { OLYMPIAD } from './olympiad.js';
import { EM_EXAM_TOPICS } from './exams-em.js';
import { EG_EXAM_TOPICS } from './exams-eg.js';

const { PI, acos, asin, atan, atanh, cos, cosh, exp, hypot, log, sin, sqrt, tan, tanh } = Math;
const g = 9.8;
const D = PI / 180;
const wedge = 5 + 2 * sin(35 * D) ** 2;
const acoth = (x) => atanh(1 / x);

const MOTION = [
  exam('fi-x-lempar', 'fi-kinematika', 35, ['Lima batas lemparan', 'Five limits of a throw'],
    [r`Sebuah bola dilempar dari titik asal dengan laju awal $v$ yang tetap, sedangkan sudut lemparnya boleh dipilih bebas. Hambatan udara diabaikan, dan percepatan gravitasi $g=9.8$ m/s² mengarah ke bawah. Laju awalnya 25 m/s, kecuali di bagian yang meminta laju lain. Sumbu $x$ mendatar dan sumbu $y$ tegak ke atas.

Kalau sudut lemparnya diubah-ubah, semua lintasan bola bersama-sama mengisi sebuah daerah. Tepi daerah itu disebut **parabola batas**, dan persamaannya

$$y=\frac{v^2}{2g}-\frac{gx^2}{2v^2}$$

Titik di bawah parabola ini bisa dicapai dengan dua sudut, titik tepat di atasnya dengan satu sudut, dan titik di luarnya tidak bisa dicapai. Dengan rumus ini semua bagian bisa dikerjakan tanpa integral.`, r`A ball is thrown from the origin with a fixed launch speed $v$, while the launch angle may be chosen freely. Air drag is neglected, and the acceleration of gravity $g=9.8$ m/s² points downwards. The launch speed is 25 m/s, except in the part that asks for another speed. The $x$ axis is horizontal and the $y$ axis points straight up.

As the launch angle is varied, all the paths of the ball together fill a region. The edge of that region is called the **limiting parabola**, and its equation is

$$y=\frac{v^2}{2g}-\frac{gx^2}{2v^2}$$

A point below this parabola can be reached with two angles, a point exactly on it with one angle, and a point outside it cannot be reached. With this formula every part can be done without an integral.`], {},
    [r`Titik terjauh yang bisa dicapai selalu terletak di parabola batas. Untuk bagian terakhir, tulis kuadrat jarak $r^2(t)$ dan syaratkan bahwa turunannya tidak pernah negatif.`, r`The farthest point that can be reached always lies on the limiting parabola. For the last part, write the square of the distance $r^2(t)$ and require that its derivative is never negative.`],
    part([r`Bola dilempar dari kaki sebuah lereng yang membentuk sudut $\alpha=30°$ dengan bidang mendatar, ke arah atas lereng. Berapa jarak terjauh yang bisa dicapai, diukur di sepanjang lereng (dalam m)?`, r`The ball is thrown from the foot of a slope that makes an angle $\alpha=30°$ with the horizontal, in the uphill direction. What is the greatest distance it can reach, measured along the slope (in m)?`], '', 625 / (g * 1.5), [r`Titik di lereng pada jarak $R$ punya $x=R\cos\alpha$ dan $y=R\sin\alpha$. Titik terjauh ada di parabola batas, jadi $R\sin\alpha=\frac{v^2}{2g}-\frac{gR^2\cos^2\alpha}{2v^2}$.

Ini persamaan kuadrat untuk $R$, dan akar positifnya

$$R=\frac{v^2}{g(1+\sin\alpha)}=\frac{625}{9.8\cdot1.5}=42.5\text{ m}$$`, r`A point on the slope at distance $R$ has $x=R\cos\alpha$ and $y=R\sin\alpha$. The farthest point lies on the limiting parabola, so $R\sin\alpha=\frac{v^2}{2g}-\frac{gR^2\cos^2\alpha}{2v^2}$.

This is a quadratic equation for $R$, and its positive root is

$$R=\frac{v^2}{g(1+\sin\alpha)}=\frac{625}{9.8\cdot1.5}=42.5\text{ m}$$`]),
    part([r`Berapa sudut lempar terhadap bidang **mendatar** yang memberi jarak terjauh di bagian pertama?`, r`Which launch angle above the **horizontal** gives the greatest distance of the first part?`], '°', 60, [r`Dengan sudut lempar $\theta$ jarak di sepanjang lereng $R(\theta)=\frac{2v^2\cos\theta\sin(\theta-\alpha)}{g\cos^2\alpha}$. Pembilangnya sebanding dengan $\sin(2\theta-\alpha)-\sin\alpha$, yang paling besar kalau $2\theta-\alpha=90°$.

Jadi $\theta=\frac{90°+\alpha}2=60°$. Arah ini tepat membagi dua sudut antara lereng dan garis tegak.`, r`At launch angle $\theta$ the distance along the slope is $R(\theta)=\frac{2v^2\cos\theta\sin(\theta-\alpha)}{g\cos^2\alpha}$. The numerator is proportional to $\sin(2\theta-\alpha)-\sin\alpha$, which is greatest when $2\theta-\alpha=90°$.

So $\theta=\frac{90°+\alpha}2=60°$. This direction exactly bisects the angle between the slope and the vertical.`]),
    part([r`Di tanah yang datar berdiri sebuah tembok setinggi $h=12$ m pada jarak $d=20$ m dari pelempar. Berapa laju lempar terkecil supaya bola bisa melewati puncak tembok, kalau dilempar dari permukaan tanah?`, r`On level ground a wall of height $h=12$ m stands at a distance $d=20$ m from the thrower. What is the least launch speed that lets the ball clear the top of the wall, if it is thrown from ground level?`], 'm/s', sqrt(g * (12 + hypot(12, 20))), [r`Pada laju yang terkecil puncak tembok $(d,h)$ terletak tepat di parabola batas. Masukkan dan kalikan dengan $2gv^2$: $v^4-2ghv^2-g^2d^2=0$.

$$v^2=g\left(h+\sqrt{h^2+d^2}\right)=9.8\cdot35.32=346$$

Jadi $v=18.6$ m/s.`, r`At the least speed the top of the wall $(d,h)$ lies exactly on the limiting parabola. Insert it and multiply by $2gv^2$: $v^4-2ghv^2-g^2d^2=0$.

$$v^2=g\left(h+\sqrt{h^2+d^2}\right)=9.8\cdot35.32=346$$

So $v=18.6$ m/s.`]),
    part([r`Bola dilempar dengan 25 m/s dari tepi atap setinggi $h=20$ m di atas tanah yang datar. Berapa jarak mendatar terjauh sampai bola menyentuh tanah (dalam m)?`, r`The ball is thrown at 25 m/s from the edge of a roof $h=20$ m above level ground. What is the greatest horizontal distance at which it can hit the ground (in m)?`], '', (25 / g) * sqrt(625 + 2 * g * 20), [r`Tanahnya berada di $y=-h$. Masukkan ke parabola batas dan selesaikan untuk $x$:

$$x=\frac vg\sqrt{v^2+2gh}=\frac{25}{9.8}\sqrt{1017}=81.4\text{ m}$$

Sudut $45°$ hanya memberi 79.7 m. Dari tempat yang tinggi sudut terbaik jadi lebih kecil dari $45°$.`, r`The ground is at $y=-h$. Insert this into the limiting parabola and solve for $x$:

$$x=\frac vg\sqrt{v^2+2gh}=\frac{25}{9.8}\sqrt{1017}=81.4\text{ m}$$

An angle of $45°$ gives only 79.7 m. From a height the best angle is therefore smaller than $45°$.`]),
    part([r`Kalau bola dilempar hampir tegak, setelah melewati puncak ia mendekati pelemparnya lagi. Berapa sudut lempar terbesar yang membuat jarak bola ke pelemparnya **selalu bertambah** selama terbang, berapa pun lamanya?`, r`If the ball is thrown almost straight up, it comes closer to the thrower again after passing the top. What is the largest launch angle for which the distance from ball to thrower **always increases** during the flight, however long it lasts?`], '°', asin(sqrt(8 / 9)) / D, [r`Dengan $x=v\cos\theta\,t$ dan $y=v\sin\theta\,t-\frac12gt^2$ kuadrat jaraknya $r^2=v^2t^2-vg\sin\theta\,t^3+\frac{g^2t^4}4$.

Turunannya adalah $t\left(2v^2-3vg\sin\theta\,t+g^2t^2\right)$. Isi kurungnya fungsi kuadrat dari $t$, yang tidak pernah negatif kalau diskriminannya tidak positif: $9v^2g^2\sin^2\theta-8v^2g^2\le0$.

Jadi $\sin\theta\le\sqrt{\frac89}$, dan sudut terbesarnya $70.5°$. Hasil ini tidak bergantung pada $v$ maupun $g$.`, r`With $x=v\cos\theta\,t$ and $y=v\sin\theta\,t-\frac12gt^2$ the square of the distance is $r^2=v^2t^2-vg\sin\theta\,t^3+\frac{g^2t^4}4$.

Its derivative is $t\left(2v^2-3vg\sin\theta\,t+g^2t^2\right)$. The bracket is a quadratic in $t$, which is never negative if its discriminant is not positive: $9v^2g^2\sin^2\theta-8v^2g^2\le0$.

So $\sin\theta\le\sqrt{\frac89}$, and the largest angle is $70.5°$. The result depends on neither $v$ nor $g$.`])),

  exam('fi-x-baji', 'fi-newton', 40, ['Balok di atas baji yang bebas', 'A block on a free wedge'],
    [r`Sebuah baji adalah benda berpenampang segitiga siku-siku. Baji di soal ini bermassa $M=5$ kg dan sisi miringnya membentuk sudut $\theta=35°$ dengan bidang mendatar. Baji itu terletak di lantai mendatar yang licin sempurna, sehingga bebas bergeser ke samping.

Di atas sisi miringnya ada balok bermassa $m=2$ kg yang bisa meluncur di sepanjang sisi itu. Tidak ada gesekan antara balok dan baji, kecuali di bagian yang menyebutkannya. Percepatan gravitasinya $g=9.8$ m/s².

$N$ adalah gaya normal antara balok dan baji, yang arahnya tegak lurus sisi miring. $A$ adalah percepatan baji terhadap lantai.`, r`A wedge is a body whose cross-section is a right triangle. The wedge in this problem has mass $M=5$ kg, and its sloping face makes an angle $\theta=35°$ with the horizontal. It rests on a perfectly smooth horizontal floor, so it is free to slide sideways.

On the sloping face there is a block of mass $m=2$ kg that can slide along that face. There is no friction between block and wedge, except in the part that mentions it. The acceleration of gravity is $g=9.8$ m/s².

$N$ is the normal force between block and wedge, which is perpendicular to the sloping face. $A$ is the acceleration of the wedge relative to the floor.`], {},
    [r`Bekerjalah di kerangka yang ikut bergerak dengan baji. Di sana pada balok bekerja gaya semu $mA$ yang arahnya berlawanan dengan percepatan baji. Setelah itu tulis hukum kedua Newton untuk baji sendiri.`, r`Work in the frame that moves with the wedge. There a fictitious force $mA$ acts on the block, opposite to the acceleration of the wedge. Then write Newton's second law for the wedge alone.`],
    part([r`Baji dan balok mula-mula diam, lalu balok dilepas dan meluncur turun. Berapa besar percepatan baji terhadap lantai (dalam m/s²)?`, r`Wedge and block are first at rest, then the block is released and slides down. How large is the acceleration of the wedge relative to the floor (in m/s²)?`], '', (2 * g * sin(35 * D) * cos(35 * D)) / wedge, [r`Satu-satunya gaya mendatar pada baji adalah komponen mendatar dari $N$: $N\sin\theta=MA$.

Di kerangka baji balok tidak bergerak tegak lurus sisi miring. Keseimbangan di arah itu, termasuk gaya semunya, memberi $N=m(g\cos\theta-A\sin\theta)$. Hilangkan $N$ dari kedua persamaan:

$$A=\frac{mg\sin\theta\cos\theta}{M+m\sin^2\theta}=\frac{9.209}{5.658}=1.63\text{ m/s}^2$$`, r`The only horizontal force on the wedge is the horizontal component of $N$: $N\sin\theta=MA$.

In the frame of the wedge the block does not move perpendicular to the sloping face. Balance in that direction, including the fictitious force, gives $N=m(g\cos\theta-A\sin\theta)$. Eliminate $N$ from the two equations:

$$A=\frac{mg\sin\theta\cos\theta}{M+m\sin^2\theta}=\frac{9.209}{5.658}=1.63\text{ m/s}^2$$`]),
    part([r`Berapa besar gaya normal $N$ antara balok dan baji selama balok meluncur (dalam N)?`, r`How large is the normal force $N$ between block and wedge while the block slides (in N)?`], '', (10 * g * cos(35 * D)) / wedge, [r`Dari hukum kedua untuk baji, $N=\frac{MA}{\sin\theta}=\frac{5\cdot1.628}{0.5736}=14.2$ N.

Di baji yang ditahan diam nilainya $mg\cos\theta=16.1$ N. Di sini lebih kecil, karena baji bergerak menjauh dari bawah balok.`, r`From the second law for the wedge, $N=\frac{MA}{\sin\theta}=\frac{5\cdot1.628}{0.5736}=14.2$ N.

On a wedge that is held fixed it would be $mg\cos\theta=16.1$ N. Here it is smaller, because the wedge moves away from under the block.`]),
    part([r`Sekarang baji didorong dengan gaya mendatar $F$, sehingga baji dan balok bergerak bersama dan balok **tidak bergeser** di sisi miring. Permukaannya masih licin. Berapa $F$ (dalam N)?`, r`Now the wedge is pushed with a horizontal force $F$, such that wedge and block move together and the block **does not slide** on the sloping face. The surfaces are still smooth. What is $F$ (in N)?`], '', 7 * g * tan(35 * D), [r`Balok bergerak mendatar dengan percepatan $a$. Pada balok hanya bekerja berat dan $N$: arah tegak $N\cos\theta=mg$, arah mendatar $N\sin\theta=ma$. Jadi $a=g\tan\theta$.

Seluruh massa dipercepat oleh $F$:

$$F=(M+m)g\tan\theta=7\cdot9.8\cdot0.7002=48.0\text{ N}$$`, r`The block moves horizontally with acceleration $a$. Only its weight and $N$ act on it: vertically $N\cos\theta=mg$, horizontally $N\sin\theta=ma$. So $a=g\tan\theta$.

The whole mass is accelerated by $F$:

$$F=(M+m)g\tan\theta=7\cdot9.8\cdot0.7002=48.0\text{ N}$$`]),
    part([r`Sekarang ada gesekan antara balok dan baji, dengan koefisien gesekan statis $\mu=0.3$. Lantainya tetap licin. Berapa gaya dorong mendatar **terbesar** sebelum balok mulai bergeser naik di sisi miring (dalam N)?`, r`Now there is friction between block and wedge, with static friction coefficient $\mu=0.3$. The floor stays smooth. What is the **largest** horizontal push before the block starts to slide up the sloping face (in N)?`], '', 7 * g * tan(35 * D + atan(0.3)), [r`Gabungkan gaya normal dan gesekan menjadi satu gaya kontak. Gesekan paling besar $\mu N$, jadi gaya kontak itu bisa miring paling jauh $\arctan\mu=16.7°$ dari garis normal.

Tepat sebelum balok naik, gesekannya mengarah ke bawah lereng, dan gaya kontak membentuk sudut $\theta+\arctan\mu$ dengan garis tegak. Perhitungan bagian sebelumnya berlaku dengan sudut baru ini:

$$F=(M+m)g\tan(\theta+\arctan\mu)=68.6\tan51.7°=86.9\text{ N}$$`, r`Combine the normal force and friction into one contact force. Friction is at most $\mu N$, so this contact force can lean at most $\arctan\mu=16.7°$ away from the normal.

Just before the block moves up, friction points down the slope, and the contact force makes an angle $\theta+\arctan\mu$ with the vertical. The calculation of the previous part holds with this new angle:

$$F=(M+m)g\tan(\theta+\arctan\mu)=68.6\tan51.7°=86.9\text{ N}$$`]),
    part([r`Kembali ke bagian pertama, tanpa gesekan dan tanpa dorongan. Berapa gaya lantai pada baji selama balok meluncur (dalam N)?`, r`Return to the first part, without friction and without a push. What force does the floor exert on the wedge while the block slides (in N)?`], '', 5 * g + (10 * g * cos(35 * D) ** 2) / wedge, [r`Baji tidak bergerak ke arah tegak, jadi lantai harus menahan beratnya dan komponen tegak dari $N$: $Mg+N\cos\theta=49+14.19\cdot0.8192=60.6$ N.

Ini kurang dari berat total 68.6 N. Pusat massa balok dan baji bersama sedang dipercepat ke bawah, jadi jumlah gaya ke atas memang harus lebih kecil dari beratnya.`, r`The wedge does not move vertically, so the floor must carry its weight and the vertical component of $N$: $Mg+N\cos\theta=49+14.19\cdot0.8192=60.6$ N.

This is less than the total weight of 68.6 N. The common centre of mass of block and wedge is accelerating downwards, so the upward force must indeed be smaller than the weight.`])),

  exam('fi-x-putaran', 'fi-melingkar', 35, ['Dari tikungan ke satelit', 'From a bend to a satellite'],
    [r`Soal ini berisi lima keadaan yang terpisah, dari jalan raya sampai orbit satelit. Di semuanya ada benda atau tali di sekeliling lingkaran, dan percepatan gravitasi di permukaan bumi $g=9.8$ m/s².

Benda yang bergerak di lingkaran berjari-jari $R$ dengan laju tetap $v$ punya percepatan $\frac{v^2}R=\omega^2R$ yang mengarah ke pusat, dengan $\omega$ kecepatan sudutnya. Percepatan ini harus dihasilkan oleh gaya yang nyata: berat, gaya normal, gesekan, atau tegangan tali. Di setiap bagian tentukan dulu gaya mana yang punya komponen ke arah pusat.`, r`This problem contains five separate situations, from a road to the orbit of a satellite. In all of them there is a body or a rope around a circle, and the acceleration of gravity at the Earth's surface is $g=9.8$ m/s².

A body moving on a circle of radius $R$ at constant speed $v$ has an acceleration $\frac{v^2}R=\omega^2R$ towards the centre, with $\omega$ its angular velocity. This acceleration must be produced by real forces: weight, normal force, friction, or the tension of a string. In each part, first decide which forces have a component towards the centre.`], {},
    [r`Untuk tali yang dililit di tiang, tulis keseimbangan gaya pada potongan tali kecil yang menutupi sudut $d\varphi$.`, r`For the rope wrapped round a post, balance the forces on a small piece of rope that covers an angle $d\varphi$.`],
    part([r`Sebuah tikungan jalan berjari-jari $R=60$ m dibuat miring ke dalam dengan sudut $\theta=15°$. Koefisien gesekan statis antara ban dan jalan $\mu=0.4$. Berapa laju terbesar sebuah mobil supaya tidak tergelincir ke luar?`, r`A road bend of radius $R=60$ m is banked inwards at an angle $\theta=15°$. The static friction coefficient between tyres and road is $\mu=0.4$. What is the greatest speed at which a car does not slide outwards?`], 'm/s', sqrt(g * 60 * tan(15 * D + atan(0.4))), [r`Gaya kontak total dari jalan bisa miring paling jauh $\arctan\mu$ dari garis normal. Normalnya sendiri miring $\theta$ dari garis tegak. Pada laju terbesar gaya kontak jadi membentuk sudut $\theta+\arctan\mu$ dengan garis tegak.

Komponen tegaknya menahan $mg$ dan komponen mendatarnya memberi $\frac{mv^2}R$. Perbandingannya

$$\frac{v^2}{gR}=\tan(\theta+\arctan\mu)$$

Jadi $v^2=588\cdot0.7481=440$ dan $v=21.0$ m/s.`, r`The total contact force of the road can lean at most $\arctan\mu$ from the normal. The normal itself leans $\theta$ from the vertical. At the greatest speed the contact force therefore makes an angle $\theta+\arctan\mu$ with the vertical.

Its vertical component carries $mg$ and its horizontal component provides $\frac{mv^2}R$. Their ratio is

$$\frac{v^2}{gR}=\tan(\theta+\arctan\mu)$$

So $v^2=588\cdot0.7481=440$ and $v=21.0$ m/s.`]),
    part([r`Di tikungan yang sama, pada laju berapa mobil itu sama sekali tidak membutuhkan gesekan?`, r`On the same bend, at what speed does the car need no friction at all?`], 'm/s', sqrt(g * 60 * tan(15 * D)), [r`Tanpa gesekan gaya kontaknya tepat searah normal, jadi sudutnya $\theta$ saja: $v=\sqrt{gR\tan\theta}=\sqrt{588\tan15°}=12.6$ m/s. Pada laju ini mobil aman bahkan di atas es.`, r`Without friction the contact force lies exactly along the normal, so the angle is just $\theta$: $v=\sqrt{gR\tan\theta}=\sqrt{588\tan15°}=12.6$ m/s. At this speed the car is safe even on ice.`]),
    part([r`Bandul kerucut adalah bola kecil di ujung tali yang bergerak melingkar mendatar, sehingga talinya menyapu bentuk kerucut. Talinya sepanjang $L=1.2$ m dan bolanya berputar dengan $\omega=4$ rad/s. Berapa sudut tali terhadap garis tegak?`, r`A conical pendulum is a small ball on a string that moves in a horizontal circle, so that the string sweeps out a cone. The string is $L=1.2$ m long and the ball turns at $\omega=4$ rad/s. What angle does the string make with the vertical?`], '°', acos(g / (16 * 1.2)) / D, [r`Misalkan tegangan talinya $T$ dan sudutnya $\theta$. Lingkarannya berjari-jari $L\sin\theta$. Ke arah pusat $T\sin\theta=m\omega^2L\sin\theta$, dan ke arah tegak $T\cos\theta=mg$.

Bagi keduanya: $\cos\theta=\frac g{\omega^2L}=\frac{9.8}{19.2}=0.510$, jadi $\theta=59.3°$.

Kalau $\omega<\sqrt{\frac gL}=2.86$ rad/s, persamaan ini meminta $\cos\theta>1$. Artinya bola tidak bisa berputar dalam kerucut, dan hanya menggantung lurus.`, r`Let the tension be $T$ and the angle $\theta$. The circle has radius $L\sin\theta$. Towards the centre $T\sin\theta=m\omega^2L\sin\theta$, and vertically $T\cos\theta=mg$.

Divide the two: $\cos\theta=\frac g{\omega^2L}=\frac{9.8}{19.2}=0.510$, so $\theta=59.3°$.

If $\omega<\sqrt{\frac gL}=2.86$ rad/s, this equation asks for $\cos\theta>1$. That means the ball cannot circle in a cone, and simply hangs straight down.`]),
    part([r`Seutas tali dililitkan 3 putaran penuh di sebuah tiang yang bulat. Koefisien gesekan antara tali dan tiang $\mu=0.25$, dan berat tali diabaikan. Kamu menahan satu ujungnya dengan gaya 100 N. Berapa tarikan terbesar di ujung lain yang masih bisa kamu tahan (dalam kN)?`, r`A rope is wound 3 full turns round a circular post. The friction coefficient between rope and post is $\mu=0.25$, and the weight of the rope is neglected. You hold one end with a force of 100 N. What is the largest pull at the other end that you can still hold (in kN)?`], '', 0.1 * exp(1.5 * PI), [r`Ambil potongan tali yang menutupi sudut kecil $d\varphi$, dengan tegangan $T$ di satu ujung dan $T+dT$ di ujung lain. Kedua tegangan itu menekan potongan ke tiang dengan $dN=T\,d\varphi$. Gesekan paling besar $\mu\,dN$, dan itulah selisih tegangannya: $dT=\mu T\,d\varphi$.

Penyelesaiannya $T=T_0e^{\mu\varphi}$. Sudut totalnya $\varphi=3\cdot2\pi=6\pi$, jadi $T=100\,e^{0.25\cdot6\pi}=11.1$ kN.

Jari-jari tiangnya tidak muncul sama sekali. Karena itu kapal bisa ditahan oleh satu orang dengan beberapa lilitan tali.`, r`Take a piece of rope covering a small angle $d\varphi$, with tension $T$ at one end and $T+dT$ at the other. The two tensions press the piece against the post with $dN=T\,d\varphi$. Friction is at most $\mu\,dN$, and that is the difference in tension: $dT=\mu T\,d\varphi$.

The solution is $T=T_0e^{\mu\varphi}$. The total angle is $\varphi=3\cdot2\pi=6\pi$, so $T=100\,e^{0.25\cdot6\pi}=11.1$ kN.

The radius of the post does not appear at all. That is why one person can hold a ship with a few turns of rope.`]),
    part([r`Satelit GPS mengelilingi bumi di orbit lingkaran sekali setiap 12 jam. Hitung jari-jari orbitnya, diukur dari pusat bumi, dalam ribuan km. Pakai hanya $g$ di permukaan dan jari-jari bumi $R=6371$ km.`, r`GPS satellites circle the Earth in a circular orbit once every 12 hours. Find the radius of the orbit, measured from the centre of the Earth, in thousands of km. Use only $g$ at the surface and the Earth's radius $R=6371$ km.`], '', (g * 6.371e6 ** 2 * 43200 ** 2 / (4 * PI * PI)) ** (1 / 3) / 1e6, [r`Gaya gravitasi pada satelit bermassa $m$ di jarak $r$ adalah $\frac{GMm}{r^2}$, dengan $M$ massa bumi dan $G$ tetapan gravitasi. Di permukaan gaya itu sama dengan $mg$, jadi $GM=gR^2$, dan kita tidak perlu tahu $G$ atau $M$.

Gravitasi memberi percepatan ke pusat: $\frac{gR^2}{r^2}=\left(\frac{2\pi}T\right)^2r$. Jadi

$$r^3=\frac{gR^2T^2}{4\pi^2}$$

Dengan $T=43\,200$ s hasilnya $r=26.6$ ribu km, sekitar empat kali jari-jari bumi.`, r`The gravitational force on a satellite of mass $m$ at distance $r$ is $\frac{GMm}{r^2}$, with $M$ the mass of the Earth and $G$ the gravitational constant. At the surface this force equals $mg$, so $GM=gR^2$, and we need to know neither $G$ nor $M$.

Gravity provides the acceleration towards the centre: $\frac{gR^2}{r^2}=\left(\frac{2\pi}T\right)^2r$. So

$$r^3=\frac{gR^2T^2}{4\pi^2}$$

With $T=43\,200$ s this gives $r=26.6$ thousand km, about four times the radius of the Earth.`])),

  exam('fi-x-parasut', 'fi-hambat', 40, ['Parasut dan tetes minyak', 'A parachute and an oil drop'],
    [r`Benda yang bergerak cepat di udara mengalami gaya hambat $kv^2$ yang melawan geraknya, dengan $v$ lajunya dan $k$ tetapan yang bergantung pada bentuk dan ukuran benda. **Kecepatan akhir** $v_t$ adalah laju saat hambatan sama besar dengan berat, sehingga benda jatuh dengan laju tetap.

Seorang penerjun bermassa 80 kg, termasuk perlengkapannya, melompat dan mulai jatuh dari diam. Sebelum parasutnya dibuka kecepatan akhirnya 55 m/s, dan sesudahnya 6 m/s. Percepatan gravitasinya $g=9.8$ m/s².

Dua bagian terakhir membahas benda lain. Untuk benda yang sangat kecil dan lambat hambatannya tidak lagi $kv^2$, tetapi mengikuti **hukum Stokes**, $6\pi\eta rv$. Di sini $r$ jari-jari bola itu dan $\eta$ kekentalan udara.`, r`A body moving fast through air feels a drag force $kv^2$ against its motion, with $v$ its speed and $k$ a constant that depends on the shape and size of the body. The **terminal speed** $v_t$ is the speed at which drag equals weight, so that the body falls at constant speed.

A skydiver of mass 80 kg, including gear, jumps and starts to fall from rest. Before the parachute opens the terminal speed is 55 m/s, and afterwards 6 m/s. The acceleration of gravity is $g=9.8$ m/s².

The last two parts are about other bodies. For a very small and slow body the drag is no longer $kv^2$, but follows **Stokes' law**, $6\pi\eta rv$. Here $r$ is the radius of the sphere and $\eta$ the viscosity of air.`], {},
    [r`Persamaan geraknya $\dot v=g\left(1-\frac{v^2}{v_t^2}\right)$. Penyelesaiannya $v=v_t\tanh\frac{gt}{v_t}$ kalau mulai dari diam, dan $v=v_t\coth\left(\frac{gt}{v_t}+c\right)$ kalau mulai di atas $v_t$, dengan $c$ tetapan.`, r`The equation of motion is $\dot v=g\left(1-\frac{v^2}{v_t^2}\right)$. Its solution is $v=v_t\tanh\frac{gt}{v_t}$ when starting from rest, and $v=v_t\coth\left(\frac{gt}{v_t}+c\right)$ when starting above $v_t$, with $c$ a constant.`],
    part([r`Berapa tetapan hambat $k$ sebelum parasutnya dibuka (dalam kg/m)?`, r`What is the drag constant $k$ before the parachute opens (in kg/m)?`], '', (80 * g) / 3025, [r`Pada kecepatan akhir hambatan sama dengan berat: $kv_t^2=mg$. Jadi $k=\frac{mg}{v_t^2}=\frac{784}{3025}=0.259$ kg/m.`, r`At terminal speed drag equals weight: $kv_t^2=mg$. So $k=\frac{mg}{v_t^2}=\frac{784}{3025}=0.259$ kg/m.`]),
    part([r`Berapa laju penerjun 10 s setelah melompat, dengan parasut yang belum dibuka?`, r`What is the skydiver's speed 10 s after jumping, with the parachute still closed?`], 'm/s', 55 * tanh(98 / 55), [r`Pakai $v=v_t\tanh\frac{gt}{v_t}$ dengan $\frac{gt}{v_t}=\frac{98}{55}=1.782$. Hasilnya $55\tanh1.782=52.0$ m/s, yang sudah 94% dari kecepatan akhirnya.`, r`Use $v=v_t\tanh\frac{gt}{v_t}$ with $\frac{gt}{v_t}=\frac{98}{55}=1.782$. The result is $55\tanh1.782=52.0$ m/s, already 94% of the terminal speed.`]),
    part([r`Sejauh mana penerjun itu jatuh dalam 10 s pertama tersebut (dalam m)?`, r`How far does the skydiver fall in those first 10 s (in m)?`], '', (3025 / g) * log(cosh(98 / 55)), [r`Integralkan lajunya terhadap waktu. Karena integral dari $\tanh$ adalah $\ln\cosh$:

$$x=\frac{v_t^2}g\ln\cosh\frac{gt}{v_t}=308.7\cdot1.1166=345\text{ m}$$

Tanpa udara jaraknya $\frac12gt^2=490$ m.`, r`Integrate the speed over time. Since the integral of $\tanh$ is $\ln\cosh$:

$$x=\frac{v_t^2}g\ln\cosh\frac{gt}{v_t}=308.7\cdot1.1166=345\text{ m}$$

Without air the distance would be $\frac12gt^2=490$ m.`]),
    part([r`Anggap parasutnya terbuka penuh dalam sekejap saat lajunya 55 m/s, sehingga sejak saat itu kecepatan akhirnya 6 m/s. Berapa lama kemudian lajunya turun menjadi 7 m/s?`, r`Assume that the parachute opens fully in an instant when the speed is 55 m/s, so that from then on the terminal speed is 6 m/s. How long afterwards has the speed fallen to 7 m/s?`], 's', (6 / g) * (acoth(7 / 6) - acoth(55 / 6)), [r`Lajunya di atas $v_t$, jadi pakai penyelesaian dengan $\coth$. Kebalikannya memberi waktu di antara dua laju:

$$t=\frac{v_t}g\left(\operatorname{arcoth}\frac76-\operatorname{arcoth}\frac{55}6\right)=0.612(1.282-0.110)=0.718\text{ s}$$

Di saat pertama perlambatannya $g\left(\frac{55^2}{6^2}-1\right)=83g$, yang tidak bisa ditahan tubuh. Karena itu parasut yang sebenarnya dirancang supaya membuka perlahan.`, r`The speed is above $v_t$, so use the solution with $\coth$. Inverting it gives the time between two speeds:

$$t=\frac{v_t}g\left(\operatorname{arcoth}\frac76-\operatorname{arcoth}\frac{55}6\right)=0.612(1.282-0.110)=0.718\text{ s}$$

At the first instant the deceleration is $g\left(\frac{55^2}{6^2}-1\right)=83g$, which no body can withstand. That is why real parachutes are designed to open slowly.`]),
    part([r`Sebuah bola dengan kecepatan akhir $v_t=55$ m/s dilempar tegak ke atas dengan laju awal 55 m/s. Hambatannya $kv^2$. Berapa lama sampai bola mencapai titik tertingginya?`, r`A ball with terminal speed $v_t=55$ m/s is thrown straight up with an initial speed of 55 m/s. Its drag is $kv^2$. How long does it take to reach its highest point?`], 's', (55 / g) * (PI / 4), [r`Saat bola naik, berat dan hambatan sama-sama mengarah ke bawah: $\dot v=-g\left(1+\frac{v^2}{v_t^2}\right)$. Pisahkan variabelnya dan integralkan dari $v_0$ sampai 0:

$$t=\frac{v_t}g\arctan\frac{v_0}{v_t}=5.612\cdot\frac\pi4=4.41\text{ s}$$

Tanpa hambatan waktunya $\frac{v_0}g=5.61$ s.`, r`While the ball rises, weight and drag both point downwards: $\dot v=-g\left(1+\frac{v^2}{v_t^2}\right)$. Separate the variables and integrate from $v_0$ to 0:

$$t=\frac{v_t}g\arctan\frac{v_0}{v_t}=5.612\cdot\frac\pi4=4.41\text{ s}$$

Without drag the time would be $\frac{v_0}g=5.61$ s.`]),
    part([r`Millikan mengukur muatan elektron dengan tetes minyak yang sangat kecil. Sebuah tetes dengan massa jenis $\rho=900$ kg/m³ jatuh di udara dengan laju tetap 0.10 mm/s. Kekentalan udara $\eta=1.8\cdot10^{-5}$ Pa s. Berapa jari-jari tetes itu (dalam µm)? Gaya apung udara boleh diabaikan.`, r`Millikan measured the charge of the electron with very small oil drops. A drop of density $\rho=900$ kg/m³ falls through air at a constant 0.10 mm/s. The viscosity of air is $\eta=1.8\cdot10^{-5}$ Pa s. What is the radius of the drop (in µm)? The buoyancy of the air may be neglected.`], '', 1e6 * sqrt((9 * 1.8e-5 * 1e-4) / (2 * 900 * g)), [r`Pada laju tetap hambatan Stokes sama dengan berat tetes: $6\pi\eta rv=\frac43\pi r^3\rho g$. Selesaikan untuk $r$:

$$r=\sqrt{\frac{9\eta v}{2\rho g}}=0.958\ \mu\text{m}$$

Tetes sekecil itu tidak bisa diukur dengan penggaris. Dari laju jatuhnya Millikan mendapat jari-jari dan beratnya, lalu dari medan listrik yang menahannya diam ia mendapat muatannya.`, r`At constant speed the Stokes drag equals the weight of the drop: $6\pi\eta rv=\frac43\pi r^3\rho g$. Solve for $r$:

$$r=\sqrt{\frac{9\eta v}{2\rho g}}=0.958\ \mu\text{m}$$

So small a drop cannot be measured with a ruler. From its falling speed Millikan obtained its radius and weight, and from the electric field that held it still he obtained its charge.`])),
];

const CONSERVED = [
  exam('fi-x-pusat', 'fi-momentum', 35, ['Lima soal pusat massa', 'Five centre-of-mass problems'],
    [r`**Pusat massa** beberapa benda bermassa $m_i$ di posisi $x_i$ adalah titik $\frac{\sum m_ix_i}{\sum m_i}$. Titik ini bergerak seolah-olah seluruh massa ada di sana dan semua gaya dari luar bekerja di sana. Gaya di antara benda-benda itu sendiri tidak memengaruhinya.

Kelima bagian di bawah ini terpisah satu sama lain. Semuanya selesai dalam beberapa baris kalau kamu mengikuti pusat massanya, dan tidak mengikuti setiap benda sendiri-sendiri. Percepatan gravitasinya $g=9.8$ m/s², dan hambatan udara diabaikan.`, r`The **centre of mass** of several bodies of mass $m_i$ at positions $x_i$ is the point $\frac{\sum m_ix_i}{\sum m_i}$. This point moves as if all the mass were there and all external forces acted there. The forces between the bodies themselves do not affect it.

The five parts below are separate from each other. Each takes only a few lines if you follow the centre of mass, and not every body by itself. The acceleration of gravity is $g=9.8$ m/s², and air drag is neglected.`], {},
    [r`Sebuah lubang boleh diperlakukan sebagai massa negatif. Untuk mainan di bagian keempat: benda yang bertumpu pada setengah bola selalu berdiri lagi kalau pusat massanya di bawah pusat bola itu.`, r`A hole may be treated as negative mass. For the toy in the fourth part: a body resting on a hemisphere always rights itself if its centre of mass is below the centre of the sphere.`],
    part([r`Sebuah rakit bermassa 120 kg sepanjang 6 m terapung diam di air yang tenang, dan gesekan air diabaikan. Seorang bermassa 50 kg berdiri di satu ujungnya dan seorang bermassa 70 kg di ujung lainnya. Keduanya lalu bertukar tempat. Sejauh apa rakitnya bergeser terhadap air (dalam m)?`, r`A raft of mass 120 kg and length 6 m floats at rest on calm water, and the friction of the water is neglected. A person of 50 kg stands at one end and a person of 70 kg at the other. They then change places. How far does the raft move relative to the water (in m)?`], '', 0.5, [r`Tidak ada gaya mendatar dari luar, jadi pusat massa bersama tidak berpindah.

Misalkan rakit bergeser $\Delta x$. Terhadap rakit orang 70 kg berpindah 6 m ke satu arah dan orang 50 kg 6 m ke arah sebaliknya. Jumlah semua massa kali perpindahannya harus nol: $(120+50+70)\,\Delta x=(70-50)\cdot6$, dengan $\Delta x$ dihitung berlawanan dengan gerak orang yang lebih berat.

Jadi $\Delta x=\frac{120}{240}=0.5$ m.`, r`There is no horizontal force from outside, so the common centre of mass does not move.

Let the raft move by $\Delta x$. Relative to the raft the 70 kg person moves 6 m one way and the 50 kg person 6 m the other way. The sum of all masses times their displacements must be zero: $(120+50+70)\,\Delta x=(70-50)\cdot6$, with $\Delta x$ counted opposite to the motion of the heavier person.

So $\Delta x=\frac{120}{240}=0.5$ m.`]),
    part([r`Dari sebuah cakram tipis yang seragam berjari-jari $R=30$ cm dipotong sebuah lubang bundar berjari-jari $r=10$ cm. Pusat lubang itu berada $d=15$ cm dari pusat cakram. Berapa cm pusat massanya bergeser dari pusat cakram?`, r`A round hole of radius $r=10$ cm is cut from a thin uniform disc of radius $R=30$ cm. The centre of the hole lies $d=15$ cm from the centre of the disc. By how many cm does the centre of mass move from the centre of the disc?`], '', 1.875, [r`Anggap cakram berlubang itu sebagai cakram utuh ditambah cakram kecil dengan massa negatif. Massa sebanding dengan luas, jadi cakram utuh bernilai $R^2$ di posisi 0 dan lubangnya $-r^2$ di posisi $d$.

Besar pergeserannya $\frac{r^2d}{R^2-r^2}=\frac{100\cdot15}{900-100}=1.875$ cm, menjauh dari lubang.`, r`Regard the disc with a hole as a full disc plus a small disc of negative mass. Mass is proportional to area, so the full disc counts as $R^2$ at position 0 and the hole as $-r^2$ at position $d$.

The shift is $\frac{r^2d}{R^2-r^2}=\frac{100\cdot15}{900-100}=1.875$ cm, away from the hole.`]),
    part([r`Sebuah senapan mesin menembakkan 10 peluru per detik. Setiap peluru bermassa 10 g dan keluar dengan laju 800 m/s. Berapa gaya rata-rata yang harus ditahan penembaknya (dalam N)?`, r`A machine gun fires 10 bullets per second. Each bullet has mass 10 g and leaves at 800 m/s. What average force must the gunner withstand (in N)?`], '', 80, [r`Gaya rata-rata adalah momentum yang diberikan per detik. Setiap peluru membawa $0.01\cdot800=8$ kg m/s, dan ada 10 peluru setiap detik, jadi gayanya 80 N. Menurut hukum ketiga Newton gaya yang sama mendorong senapan ke belakang.`, r`The average force is the momentum delivered per second. Each bullet carries $0.01\cdot800=8$ kg m/s, and there are 10 bullets every second, so the force is 80 N. By Newton's third law the same force pushes the gun backwards.`]),
    part([r`Sebuah mainan dibuat dari setengah bola pejal berjari-jari $R=5$ cm. Di sisi datarnya direkatkan sebuah kerucut pejal setinggi $h$ dengan alas berjari-jari sama, dari bahan yang sama. Mainan itu berdiri di atas bagian bolanya. Berapa tinggi kerucut terbesar supaya mainan itu selalu kembali berdiri setelah dimiringkan (dalam cm)?`, r`A toy is made of a solid hemisphere of radius $R=5$ cm. On its flat side a solid cone of height $h$ is glued, with a base of the same radius and made of the same material. The toy stands on its round part. What is the greatest height of the cone for which the toy always returns upright after being tilted (in cm)?`], '', 5 * sqrt(3), [r`Kalau setengah bola menggelinding di lantai, gaya lantai selalu mengarah ke pusat bola. Mainannya kembali berdiri kalau pusat massanya di bawah pusat itu. Batasnya terjadi saat pusat massa tepat di bidang perekatnya.

Pusat massa kerucut ada $\frac h4$ di atas alasnya, dan pusat massa setengah bola $\frac{3R}8$ di bawah sisi datarnya. Keduanya harus seimbang:

$$\frac{\pi R^2h}3\cdot\frac h4=\frac{2\pi R^3}3\cdot\frac{3R}8$$

Jadi $h^2=3R^2$ dan $h=\sqrt3R=8.66$ cm.`, r`When the hemisphere rolls on the floor, the force of the floor always points to the centre of the sphere. The toy rights itself if its centre of mass is below that centre. The limit is reached when the centre of mass lies exactly in the glued plane.

The centre of mass of a cone is $\frac h4$ above its base, and that of a hemisphere $\frac{3R}8$ below its flat side. The two must balance:

$$\frac{\pi R^2h}3\cdot\frac h4=\frac{2\pi R^3}3\cdot\frac{3R}8$$

So $h^2=3R^2$ and $h=\sqrt3R=8.66$ cm.`]),
    part([r`Sebuah meriam menembakkan peluru dengan laju 100 m/s dan sudut $60°$ di tanah yang datar. Tepat di titik tertingginya peluru itu pecah menjadi dua bagian dengan perbandingan massa $1:3$. Bagian yang ringan kembali ke meriam **lewat lintasan yang sama**. Berapa jarak dari meriam sampai tempat jatuhnya bagian yang berat (dalam m)?`, r`A gun fires a shell at 100 m/s and an angle of $60°$ over level ground. Exactly at its highest point the shell bursts into two parts with mass ratio $1:3$. The lighter part returns to the gun **along the same path**. How far from the gun does the heavier part land (in m)?`], '', (4 / 3) * (1e4 * sin(120 * D)) / g, [r`Bagian yang ringan menempuh lintasan yang sama ke arah sebaliknya, jadi tepat setelah ledakan kecepatannya mendatar. Karena momentum kekal, kecepatan bagian yang berat juga mendatar. Keduanya jadi jatuh dari ketinggian yang sama tanpa kecepatan tegak, dan mendarat bersamaan.

Pada saat itu pusat massanya mendarat di tempat peluru yang utuh akan mendarat, yaitu di $R=\frac{v^2\sin2\theta}g=884$ m. Ledakan adalah gaya dari dalam dan tidak mengubahnya.

Dari $\frac{1\cdot0+3x}4=884$ didapat $x=1178$ m.`, r`The lighter part retraces the same path, so just after the burst its velocity is horizontal. Because momentum is conserved, the velocity of the heavier part is horizontal too. Both therefore fall from the same height with no vertical velocity, and land at the same time.

At that moment their centre of mass lands where the unbroken shell would have landed, at $R=\frac{v^2\sin2\theta}g=884$ m. The explosion is an internal force and does not change this.

From $\frac{1\cdot0+3x}4=884$ we get $x=1178$ m.`])),

  exam('fi-x-roket', 'fi-massa', 40, ['Meluncurkan roket 300 ton', 'Launching a 300 tonne rocket'],
    [r`Sebuah roket bermassa awal $m_0=300$ ton berdiri tegak di landasannya. Dari massa itu 240 ton adalah bahan bakar, jadi setelah bahan bakarnya habis tersisa $m_1=60$ ton. Mesinnya membakar 1200 kg setiap detik, dan gas buangnya keluar dengan laju $u=2800$ m/s terhadap roket.

Roket naik tegak lurus. Percepatan gravitasi dianggap tetap $g=9.8$ m/s² selama mesinnya menyala, dan hambatan udara diabaikan.

Gas yang keluar mendorong roket dengan **gaya dorong** $u|\dot m|$, dengan $|\dot m|$ massa yang dibuang per detik. Karena massanya $m$ terus berkurang, hukum keduanya ditulis $m\dot v=u|\dot m|-mg$. Penyelesaiannya adalah rumus Tsiolkovsky dengan gravitasi, $v=u\ln\frac{m_0}m-gt$.`, r`A rocket with an initial mass $m_0=300$ tonnes stands upright on its launch pad. Of this mass 240 tonnes is fuel, so after burnout $m_1=60$ tonnes remain. Its engine burns 1200 kg every second, and the exhaust gas leaves at $u=2800$ m/s relative to the rocket.

The rocket rises vertically. The acceleration of gravity is taken as constant, $g=9.8$ m/s², while the engine runs, and air drag is neglected.

The gas leaving pushes the rocket with a **thrust** $u|\dot m|$, with $|\dot m|$ the mass expelled per second. Since its mass $m$ keeps falling, the second law reads $m\dot v=u|\dot m|-mg$. The solution is Tsiolkovsky's formula with gravity, $v=u\ln\frac{m_0}m-gt$.`], {},
    [r`Untuk ketinggiannya kamu memerlukan $\int\ln\frac{m_0}{m}dt$. Integral ini lebih mudah kalau $m$ dipakai sebagai variabel, dengan $dt=-\frac{dm}{|\dot m|}$.`, r`For the height you need $\int\ln\frac{m_0}{m}dt$. This integral is easier with $m$ as the variable, using $dt=-\frac{dm}{|\dot m|}$.`],
    part([r`Berapa percepatan roket tepat saat lepas landas (dalam m/s²)?`, r`What is the acceleration of the rocket just at lift-off (in m/s²)?`], '', 1.4, [r`Gaya dorongnya $2800\cdot1200=3.36$ MN. Dibagi massa awal dan dikurangi $g$: $\frac{3.36\cdot10^6}{3\cdot10^5}-9.8=11.2-9.8=1.4$ m/s². Di awal roket jadi naik sangat perlahan.`, r`The thrust is $2800\cdot1200=3.36$ MN. Divided by the initial mass and reduced by $g$: $\frac{3.36\cdot10^6}{3\cdot10^5}-9.8=11.2-9.8=1.4$ m/s². At first the rocket therefore rises very slowly.`]),
    part([r`Berapa percepatannya tepat sebelum bahan bakarnya habis (dalam m/s²)?`, r`What is its acceleration just before the fuel runs out (in m/s²)?`], '', 46.2, [r`Gaya dorongnya sama, tetapi massanya tinggal 60 ton: $\frac{3.36\cdot10^6}{6\cdot10^4}-9.8=56-9.8=46.2$ m/s². Percepatan sebesar ini berat untuk awak dan muatannya, jadi mesin roket biasanya dikecilkan menjelang akhir.`, r`The thrust is the same, but only 60 tonnes are left: $\frac{3.36\cdot10^6}{6\cdot10^4}-9.8=56-9.8=46.2$ m/s². So large an acceleration is hard on crew and payload, which is why rocket engines are usually throttled down towards the end.`]),
    part([r`Berapa laju roket saat bahan bakarnya habis?`, r`What is the speed of the rocket when the fuel runs out?`], 'm/s', 2800 * log(5) - g * 200, [r`Bahan bakarnya habis setelah $t=\frac{240\,000}{1200}=200$ s, dan $\frac{m_0}{m_1}=5$. Jadi $v=2800\ln5-9.8\cdot200=4506-1960=2546$ m/s. Gravitasi mengambil hampir separuh dari laju yang bisa dicapai.`, r`The fuel runs out after $t=\frac{240\,000}{1200}=200$ s, and $\frac{m_0}{m_1}=5$. So $v=2800\ln5-9.8\cdot200=4506-1960=2546$ m/s. Gravity takes almost half of the speed that could have been reached.`]),
    part([r`Pada ketinggian berapa roket itu saat bahan bakarnya habis (dalam km)?`, r`At what height is the rocket when the fuel runs out (in km)?`], '', (2800 * (200 - 50 * log(5)) - (g * 200 ** 2) / 2) / 1000, [r`Ketinggiannya $\int_0^tv\,dt$. Dengan $m$ sebagai variabel, $\int_0^t\ln\frac{m_0}m\,dt=\frac1{|\dot m|}\int_{m_1}^{m_0}\ln\frac{m_0}m\,dm=t-\frac{m_1}{|\dot m|}\ln\frac{m_0}{m_1}$.

Di sini $\frac{m_1}{|\dot m|}=50$ s, jadi

$$h=2800(200-50\ln5)-\frac12\cdot9.8\cdot200^2=138.7\text{ km}$$`, r`The height is $\int_0^tv\,dt$. With $m$ as the variable, $\int_0^t\ln\frac{m_0}m\,dt=\frac1{|\dot m|}\int_{m_1}^{m_0}\ln\frac{m_0}m\,dm=t-\frac{m_1}{|\dot m|}\ln\frac{m_0}{m_1}$.

Here $\frac{m_1}{|\dot m|}=50$ s, so

$$h=2800(200-50\ln5)-\frac12\cdot9.8\cdot200^2=138.7\text{ km}$$`]),
    part([r`Bayangkan roket lain di ruang bebas, tanpa gravitasi. Berapa perbandingan massa awal dan akhir $\frac{m_0}{m_1}$ yang dibutuhkan supaya lajunya bertambah $\Delta v=3u$?`, r`Imagine another rocket in free space, without gravity. What ratio of initial to final mass $\frac{m_0}{m_1}$ is needed to increase its speed by $\Delta v=3u$?`], '', exp(3), [r`Dari $\Delta v=u\ln\frac{m_0}{m_1}$ didapat $\frac{m_0}{m_1}=e^3=20.1$. Artinya 95% dari massa awalnya bahan bakar, dan hanya 5% untuk tangki, mesin dan muatan. Karena ini hampir tidak mungkin dibuat, roket dibuat bertingkat dan membuang tangki yang kosong di perjalanan.`, r`From $\Delta v=u\ln\frac{m_0}{m_1}$ we get $\frac{m_0}{m_1}=e^3=20.1$. That means 95% of the initial mass is fuel, and only 5% is left for tanks, engine and payload. As this is almost impossible to build, rockets are made in stages and drop their empty tanks on the way.`])),

  exam('fi-x-daya', 'fi-kerja', 40, ['Mobil, pegas, dan rantai', 'A car, a spring and a chain'],
    [r`Soal ini memakai kerja dan energi di empat keadaan. Kerja sebuah gaya di sepanjang jalan adalah $\int F\,dx$, dan **daya** adalah kerja per detik, $P=Fv$. Percepatan gravitasinya $g=9.8$ m/s².

Di dua bagian pertama sebuah mobil bergerak di jalan yang datar. Gaya yang menahannya $200+0.4v^2$ dalam newton, dengan $v$ dalam m/s. Suku pertama berasal dari gesekan ban dan suku kedua dari hambatan udara.

Dua bagian terakhir membahas rantai yang seragam dan lentur, bermassa $M=3$ kg dan panjangnya $L=2$ m. Rantai itu terletak lurus di atas meja yang licin, dengan sebagian menggantung di tepinya.`, r`This problem uses work and energy in four situations. The work of a force along a path is $\int F\,dx$, and **power** is work per second, $P=Fv$. The acceleration of gravity is $g=9.8$ m/s².

In the first two parts a car moves on a level road. The force holding it back is $200+0.4v^2$ in newtons, with $v$ in m/s. The first term comes from the friction of the tyres and the second from air drag.

The last two parts are about a uniform flexible chain of mass $M=3$ kg and length $L=2$ m. It lies straight on a smooth table, with part of it hanging over the edge.`], {},
    [r`Kalau bagian rantai sepanjang $x$ menggantung, beratnya $\frac{Mg}Lx$. Gaya ini membesar sebanding dengan $x$, seperti pegas dengan tetapan negatif.`, r`If a length $x$ of the chain hangs over, its weight is $\frac{Mg}Lx$. This force grows in proportion to $x$, like a spring with a negative constant.`],
    part([r`Berapa daya yang dibutuhkan mobil itu untuk berjalan dengan laju tetap 30 m/s?`, r`What power does the car need to travel at a constant 30 m/s?`], 'W', 16800, [r`Pada laju tetap gaya mesin sama dengan gaya hambat: $200+0.4\cdot900=560$ N. Dayanya $560\cdot30=16\,800$ W.`, r`At constant speed the driving force equals the resistance: $200+0.4\cdot900=560$ N. The power is $560\cdot30=16\,800$ W.`]),
    part([r`Mesinnya bisa memberi paling banyak 80 kW. Berapa laju tertinggi mobil itu?`, r`The engine can deliver at most 80 kW. What is the top speed of the car?`], 'm/s', 55.63276062251796, [r`Pada laju tertinggi seluruh daya dipakai melawan hambatan: $(200+0.4v^2)v=80\,000$, yaitu $0.4v^3+200v=80\,000$.

Persamaan pangkat tiga ini diselesaikan dengan mencoba. $v=55$ memberi 77 550 dan $v=56$ memberi 81 446, jadi $v=55.6$ m/s.

Dayanya hampir 5 kali daya di bagian pertama, tetapi lajunya hanya 1.9 kali.`, r`At top speed all the power works against the resistance: $(200+0.4v^2)v=80\,000$, that is, $0.4v^3+200v=80\,000$.

This cubic equation is solved by trying values. $v=55$ gives 77,550 and $v=56$ gives 81,446, so $v=55.6$ m/s.

The power is almost 5 times that of the first part, but the speed only 1.9 times.`]),
    part([r`Sebuah pegas tegak dengan tetapan $k=400$ N/m ditekan 10 cm. Di atasnya diletakkan bola bermassa 0.1 kg, lalu pegasnya dilepas dan melempar bola ke atas. Setinggi apa bola naik, dihitung dari titik terendahnya (dalam m)? Massa pegas diabaikan.`, r`A vertical spring of constant $k=400$ N/m is compressed by 10 cm. A ball of mass 0.1 kg is placed on it, then the spring is released and throws the ball upwards. How high does the ball rise, measured from its lowest point (in m)? The mass of the spring is neglected.`], '', 2 / 0.98, [r`Di titik terendah dan di titik tertinggi bola diam. Jadi seluruh energi pegas berubah menjadi energi potensial gravitasi: $\frac12kx^2=mgh$.

$\frac12\cdot400\cdot0.1^2=2$ J, dan $h=\frac2{0.1\cdot9.8}=2.04$ m. Laju bola di tengah jalan tidak perlu dihitung.`, r`At the lowest and at the highest point the ball is at rest. So all the energy of the spring becomes gravitational potential energy: $\frac12kx^2=mgh$.

$\frac12\cdot400\cdot0.1^2=2$ J, and $h=\frac2{0.1\cdot9.8}=2.04$ m. The speed of the ball on the way need not be found.`]),
    part([r`Sebuah peti 20 kg ditarik sangat perlahan lewat jalan yang melewati bukit. Seluruhnya peti naik $h=8$ m dan maju $d=30$ m secara mendatar. Koefisien gesekannya $\mu=0.25$, dan tarikannya selalu sejajar dengan jalan. Berapa kerja tarikan itu?`, r`A 20 kg crate is pulled very slowly along a path over a hill. In all it rises $h=8$ m and advances $d=30$ m horizontally. The friction coefficient is $\mu=0.25$, and the pull is always parallel to the path. How much work does the pull do?`], 'J', 20 * g * 15.5, [r`Ambil potongan jalan sepanjang $ds$ dengan kemiringan $\varphi$. Gaya normalnya $mg\cos\varphi$, jadi kerja melawan gesekan $\mu mg\cos\varphi\,ds=\mu mg\,dx$, dengan $dx$ kemajuan mendatarnya. Kerja melawan berat $mg\,dy$.

Jumlahkan semua potongan: $W=mg(h+\mu d)=196(8+7.5)=3038$ J. Bentuk bukitnya tidak berpengaruh, hanya $h$ dan $d$.`, r`Take a piece of path of length $ds$ at a slope angle $\varphi$. The normal force is $mg\cos\varphi$, so the work against friction is $\mu mg\cos\varphi\,ds=\mu mg\,dx$, with $dx$ the horizontal advance. The work against the weight is $mg\,dy$.

Add up all pieces: $W=mg(h+\mu d)=196(8+7.5)=3038$ J. The shape of the hill has no influence, only $h$ and $d$.`]),
    part([r`Seperempat dari rantai itu menggantung di tepi meja. Berapa kerja yang dibutuhkan untuk menarik seluruhnya perlahan ke atas meja?`, r`A quarter of the chain hangs over the edge of the table. How much work is needed to pull all of it slowly back onto the table?`], 'J', (3 * g * 2) / 32, [r`Saat bagian sepanjang $x$ menggantung, gaya yang dibutuhkan $\frac{Mg}Lx$. Integralkan dari 0 sampai $\frac L4$:

$$W=\int_0^{L/4}\frac{Mg}Lx\,dx=\frac{MgL}{32}=1.84\text{ J}$$`, r`When a length $x$ hangs over, the force needed is $\frac{Mg}Lx$. Integrate from 0 to $\frac L4$:

$$W=\int_0^{L/4}\frac{Mg}Lx\,dx=\frac{MgL}{32}=1.84\text{ J}$$`]),
    part([r`Rantai yang sama, dengan seperempatnya menggantung, kali ini dilepas dari diam dan meluncur turun dari meja. Berapa lajunya saat ujung terakhirnya meninggalkan meja?`, r`The same chain, with a quarter of it hanging, is this time released from rest and slides off the table. What is its speed when its last link leaves the table?`], 'm/s', sqrt(g * 2 * (15 / 16)), [r`Energi potensial rantai dengan bagian $x$ menggantung adalah $-\frac{Mg}{2L}x^2$. Energinya turun dari $x=\frac L4$ ke $x=L$, dan selisihnya menjadi energi gerak seluruh rantai:

$$\frac12Mv^2=\frac{MgL}2\left(1-\frac1{16}\right)$$

Jadi $v=\sqrt{\frac{15}{16}gL}=\sqrt{18.375}=4.29$ m/s. Massanya tidak berpengaruh.`, r`The potential energy of the chain with a length $x$ hanging is $-\frac{Mg}{2L}x^2$. It falls between $x=\frac L4$ and $x=L$, and the difference becomes kinetic energy of the whole chain:

$$\frac12Mv^2=\frac{MgL}2\left(1-\frac1{16}\right)$$

So $v=\sqrt{\frac{15}{16}gL}=\sqrt{18.375}=4.29$ m/s. The mass has no influence.`])),

  exam('fi-x-lembah', 'fi-potensial', 35, ['Lembah, bukit, dan bola licin', 'A valley, a hill and a smooth ball'],
    [r`Sebuah partikel bermassa $m=0.5$ kg bergerak di sepanjang sumbu $x$ tanpa gesekan. Energi potensialnya

$$U(x)=x^3-6x^2+9x$$

dengan $U$ dalam joule dan $x$ dalam meter. Gaya pada partikel adalah $F=-U'(x)$. Partikel diam seimbang di tempat $U'=0$. Keseimbangan itu **stabil** kalau $U$ punya minimum di sana, sebab dorongan kecil lalu membuatnya kembali.

Dua bagian terakhir membahas benda kecil di puncak sebuah bola licin berjari-jari $R=2$ m yang dipasang tetap. Benda itu meluncur turun di permukaan bola dan pada suatu tempat lepas darinya. Di sana gaya normalnya menjadi nol. Percepatan gravitasinya $g=9.8$ m/s².`, r`A particle of mass $m=0.5$ kg moves along the $x$ axis without friction. Its potential energy is

$$U(x)=x^3-6x^2+9x$$

with $U$ in joules and $x$ in metres. The force on the particle is $F=-U'(x)$. The particle can rest in equilibrium where $U'=0$. The equilibrium is **stable** if $U$ has a minimum there, because a small push then makes it return.

The last two parts are about a small body on top of a fixed smooth ball of radius $R=2$ m. The body slides down the surface of the ball and leaves it at some place. There the normal force becomes zero. The acceleration of gravity is $g=9.8$ m/s².`], {},
    [r`Perhatikan bahwa $U=x(x-3)^2$, lalu gambar grafiknya sebelum menghitung.`, r`Notice that $U=x(x-3)^2$, and sketch its graph before calculating.`],
    part([r`Di posisi $x$ berapa partikel itu punya keseimbangan yang stabil (dalam m)?`, r`At which position $x$ does the particle have a stable equilibrium (in m)?`], '', 3, [r`$U'=3x^2-12x+9=3(x-1)(x-3)$, jadi ada dua keseimbangan. Turunan keduanya $U''=6x-12$ positif di $x=3$ dan negatif di $x=1$. Yang stabil adalah lembah di $x=3$, sedangkan $x=1$ adalah puncak bukit.`, r`$U'=3x^2-12x+9=3(x-1)(x-3)$, so there are two equilibria. The second derivative $U''=6x-12$ is positive at $x=3$ and negative at $x=1$. The stable one is the valley at $x=3$, while $x=1$ is the top of a hill.`], 0),
    part([r`Berapa frekuensi sudut ayunan kecil di sekitar keseimbangan yang stabil itu?`, r`What is the angular frequency of small oscillations about that stable equilibrium?`], 'rad/s', sqrt(12), [r`Di dekat minimumnya $U\approx U(3)+\frac12U''(3)(x-3)^2$, sama seperti pegas dengan tetapan $U''(3)=6$ N/m. Jadi $\omega=\sqrt{\frac{U''}m}=\sqrt{\frac{6}{0.5}}=3.46$ rad/s.`, r`Near the minimum $U\approx U(3)+\frac12U''(3)(x-3)^2$, just like a spring of constant $U''(3)=6$ N/m. So $\omega=\sqrt{\frac{U''}m}=\sqrt{\frac{6}{0.5}}=3.46$ rad/s.`]),
    part([r`Berapa laju terkecil yang harus dimiliki partikel di $x=3$ supaya bisa lolos ke kiri melewati bukitnya?`, r`What is the least speed the particle must have at $x=3$ to escape to the left over the hill?`], 'm/s', 4, [r`Bukitnya di $x=1$ setinggi $U(1)-U(3)=4-0=4$ J di atas lembah. Energi geraknya harus paling sedikit sebesar itu: $\frac12mv^2=4$, jadi $v=\sqrt{\frac{2\cdot4}{0.5}}=4$ m/s.`, r`The hill at $x=1$ is $U(1)-U(3)=4-0=4$ J above the valley. The kinetic energy must be at least that much: $\frac12mv^2=4$, so $v=\sqrt{\frac{2\cdot4}{0.5}}=4$ m/s.`]),
    part([r`Partikel berangkat dari $x=3$ dengan laju yang sama seperti di bagian ketiga, tetapi ke arah **kanan**. Di posisi berapa ia berbalik arah (dalam m)?`, r`The particle starts from $x=3$ with the same speed as in the third part, but to the **right**. At which position does it turn back (in m)?`], '', 4, [r`Ia berbalik di tempat seluruh energinya menjadi potensial: $U(x)=4$, yaitu $x^3-6x^2+9x-4=(x-1)^2(x-4)=0$. Di sebelah kanan titiknya $x=4$ m.

Setelah berbalik, energinya tepat setinggi puncak bukit di $x=1$. Partikel itu mendekati puncak makin lambat, dan secara teori membutuhkan waktu tak hingga untuk sampai.`, r`It turns back where all of its energy is potential: $U(x)=4$, that is, $x^3-6x^2+9x-4=(x-1)^2(x-4)=0$. On the right that point is $x=4$ m.

After turning back, its energy equals exactly the top of the hill at $x=1$. The particle approaches the top ever more slowly, and in theory takes infinite time to arrive.`]),
    part([r`Benda kecil di puncak bola licin didorong mendatar dengan laju $v_0=2$ m/s. Pada sudut berapa dari garis tegak, dilihat dari pusat bola, benda itu lepas dari permukaannya?`, r`The small body on top of the smooth ball is pushed horizontally with speed $v_0=2$ m/s. At what angle from the vertical, seen from the centre of the ball, does it leave the surface?`], '°', acos(2 / 3 + 4 / (3 * g * 2)) / D, [r`Di sudut $\theta$ benda sudah turun $R(1-\cos\theta)$, jadi $v^2=v_0^2+2gR(1-\cos\theta)$.

Saat lepas gaya normalnya nol, dan hanya komponen berat ke arah pusat yang membuatnya melingkar: $mg\cos\theta=\frac{mv^2}R$. Gabungkan keduanya:

$$\cos\theta=\frac23+\frac{v_0^2}{3gR}=0.7347$$

Jadi $\theta=42.7°$.`, r`At angle $\theta$ the body has dropped by $R(1-\cos\theta)$, so $v^2=v_0^2+2gR(1-\cos\theta)$.

When it leaves, the normal force is zero, and only the component of the weight towards the centre keeps it on the circle: $mg\cos\theta=\frac{mv^2}R$. Combine the two:

$$\cos\theta=\frac23+\frac{v_0^2}{3gR}=0.7347$$

So $\theta=42.7°$.`]),
    part([r`Berapa laju awal terkecil di puncak yang membuat benda itu **langsung** lepas dari bola?`, r`What is the least initial speed at the top for which the body leaves the ball **at once**?`], 'm/s', sqrt(g * 2), [r`Benda lepas di $\theta=0$ kalau $\cos\theta=1$ di rumus di atas. Ini berarti berat seluruhnya dibutuhkan untuk gerak melingkar: $mg=\frac{mv_0^2}R$, jadi $v_0=\sqrt{gR}=4.43$ m/s. Dengan laju yang lebih besar benda itu terbang sebagai peluru.`, r`The body leaves at $\theta=0$ if $\cos\theta=1$ in the formula above. That means the whole weight is needed for the circular motion: $mg=\frac{mv_0^2}R$, so $v_0=\sqrt{gR}=4.43$ m/s. At any higher speed the body flies off as a projectile.`])),

  exam('fi-x-tumbuk', 'fi-tumbukan', 40, ['Dari keping es ke peluru', 'From ice pucks to bullets'],
    [r`Sebuah tumbukan disebut **lenting** kalau jumlah energi gerak tidak berubah. Momentum total kekal di semua tumbukan. **Koefisien restitusi** $e$ sebuah tumbukan adalah laju saling menjauh sesudahnya dibagi laju saling mendekat sebelumnya, sehingga $e=1$ untuk tumbukan yang lenting.

Di dua bagian pertama sebuah keping es hoki bermassa 3 kg meluncur dengan laju 4 m/s di es yang licin. Keping itu menumbuk secara lenting keping 1 kg yang diam. Tumbukannya tidak harus berhadapan, jadi keping bisa berbelok ke berbagai arah.

Bagian lainnya terpisah, dan semua datanya diberikan di sana. Percepatan gravitasinya $g=9.8$ m/s².`, r`A collision is called **elastic** if the total kinetic energy does not change. Total momentum is conserved in every collision. The **coefficient of restitution** $e$ of a collision is the speed of separation afterwards divided by the speed of approach before, so $e=1$ for an elastic collision.

In the first two parts an ice-hockey puck of mass 3 kg slides at 4 m/s on smooth ice. It hits a 1 kg puck at rest elastically. The collision need not be head-on, so the pucks can be deflected in various directions.

The other parts are separate, and all their data are given there. The acceleration of gravity is $g=9.8$ m/s².`], {},
    [r`Pindahlah ke kerangka pusat massa, yang di sini bergerak dengan $V=\frac{3\cdot4}{3+1}=3$ m/s. Di kerangka itu tumbukan lenting hanya memutar arah: keping yang berat tetap berlaju 1 m/s, ke arah mana pun.`, r`Go to the centre-of-mass frame, which here moves at $V=\frac{3\cdot4}{3+1}=3$ m/s. In that frame an elastic collision only turns directions: the heavy puck keeps a speed of 1 m/s, in any direction.`],
    part([r`Berapa sudut belok terbesar yang mungkin untuk keping yang berat?`, r`What is the largest possible angle by which the heavy puck is deflected?`], '°', asin(1 / 3) / D, [r`Kecepatan keping berat terhadap es adalah jumlah dua vektor: 3 m/s searah gerak awalnya, dan 1 m/s ke arah yang sembarang. Ujung vektor jumlahnya berada di lingkaran berjari-jari 1 yang pusatnya sejauh 3.

Sudut terbesar terjadi kalau kecepatannya menyinggung lingkaran itu: $\sin\theta=\frac13$, jadi $\theta=19.5°$. Keping yang lebih berat tidak pernah bisa memantul ke belakang.`, r`The velocity of the heavy puck relative to the ice is the sum of two vectors: 3 m/s along its initial motion, and 1 m/s in an arbitrary direction. The tip of the sum lies on a circle of radius 1 whose centre is a distance 3 away.

The angle is greatest when the velocity is tangent to that circle: $\sin\theta=\frac13$, so $\theta=19.5°$. The heavier puck can never bounce backwards.`]),
    part([r`Berapa laju keping yang berat setelah dibelokkan dengan sudut terbesar itu?`, r`What is the speed of the heavy puck after being deflected by that largest angle?`], 'm/s', sqrt(8), [r`Garis singgung, jari-jari dan garis ke pusat lingkaran membentuk segitiga siku-siku dengan sisi miring 3 dan satu sisi 1. Sisi lainnya adalah lajunya: $\sqrt{3^2-1^2}=2.83$ m/s.`, r`The tangent, the radius and the line to the centre of the circle form a right triangle with hypotenuse 3 and one side 1. The other side is the speed: $\sqrt{3^2-1^2}=2.83$ m/s.`]),
    part([r`Sebuah peluru 8 g dengan laju 500 m/s menembus balok 1.5 kg yang diam di lantai, dan keluar dengan laju 200 m/s ke arah yang sama. Balok lalu meluncur di lantai dengan koefisien gesekan $\mu=0.3$. Sejauh apa balok itu meluncur (dalam m)?`, r`An 8 g bullet at 500 m/s passes through a 1.5 kg block at rest on the floor, and leaves at 200 m/s in the same direction. The block then slides on the floor with friction coefficient $\mu=0.3$. How far does the block slide (in m)?`], '', 2.56 / (0.6 * g), [r`Peluru lewat begitu cepat sehingga gesekan belum berpengaruh selama tumbukan. Momentum yang hilang dari peluru menjadi momentum balok: $V=\frac{0.008\cdot(500-200)}{1.5}=1.6$ m/s.

Setelah itu gesekan memberi perlambatan $\mu g$, jadi $d=\frac{V^2}{2\mu g}=\frac{2.56}{5.88}=0.435$ m.`, r`The bullet passes so quickly that friction has no effect during the collision. The momentum lost by the bullet becomes the momentum of the block: $V=\frac{0.008\cdot(500-200)}{1.5}=1.6$ m/s.

After that friction gives a deceleration $\mu g$, so $d=\frac{V^2}{2\mu g}=\frac{2.56}{5.88}=0.435$ m.`]),
    part([r`Sebuah bola 1 kg dengan laju 10 m/s harus menggerakkan bola 16 kg yang diam, lewat **satu bola perantara** yang juga diam di antaranya. Semua tumbukan lenting dan terjadi di satu garis. Berapa massa bola perantara yang membuat bola 16 kg bergerak paling cepat (dalam kg)?`, r`A 1 kg ball at 10 m/s is to drive a 16 kg ball at rest, through **one ball in between** that is also at rest. All collisions are elastic and along one line. What mass of the ball in between makes the 16 kg ball move fastest (in kg)?`], '', 4, [r`Di tumbukan lenting segaris bola bermassa $m_a$ dengan laju $v$ memberi bola diam bermassa $m_b$ laju $\frac{2m_a}{m_a+m_b}v$.

Dua tumbukan berturut-turut lewat massa $m$ memberi faktor $\frac{2}{1+m}\cdot\frac{2m}{m+16}$. Ini paling besar kalau $\frac{(1+m)(m+16)}m=m+\frac{16}m+17$ paling kecil, yaitu di $m=\sqrt{1\cdot16}=4$ kg.

Jadi massa terbaik adalah rata-rata geometrik kedua massa. Aturan yang sama berlaku untuk impedansi trafo seperempat gelombang.`, r`In an elastic collision along a line a ball of mass $m_a$ and speed $v$ gives a ball at rest of mass $m_b$ the speed $\frac{2m_a}{m_a+m_b}v$.

Two successive collisions through a mass $m$ give the factor $\frac{2}{1+m}\cdot\frac{2m}{m+16}$. This is greatest when $\frac{(1+m)(m+16)}m=m+\frac{16}m+17$ is smallest, at $m=\sqrt{1\cdot16}=4$ kg.

So the best mass is the geometric mean of the two masses. The same rule holds for the impedance of a quarter-wave transformer.`]),
    part([r`Berapa laju bola 16 kg itu dengan bola perantara yang terbaik?`, r`What is the speed of the 16 kg ball with that best ball in between?`], 'm/s', 1.6, [r`Dengan $m=4$ kg: $10\cdot\frac{2}{5}\cdot\frac{8}{20}=1.6$ m/s. Tanpa perantara lajunya hanya $10\cdot\frac2{17}=1.18$ m/s.`, r`With $m=4$ kg: $10\cdot\frac{2}{5}\cdot\frac{8}{20}=1.6$ m/s. Without a ball in between the speed is only $10\cdot\frac2{17}=1.18$ m/s.`]),
    part([r`Sebuah bola dijatuhkan dari diam di ketinggian 2 m dan memantul berkali-kali di lantai. Setelah pantulan **ketiga** bola naik sampai 0.5 m. Berapa koefisien restitusinya, kalau sama di setiap pantulan?`, r`A ball is dropped from rest at a height of 2 m and bounces on the floor several times. After its **third** bounce it rises to 0.5 m. What is the coefficient of restitution, if it is the same at every bounce?`], '', 0.25 ** (1 / 6), [r`Setiap pantulan mengalikan laju dengan $e$. Ketinggian sebanding dengan kuadrat laju, jadi setiap pantulan mengalikan ketinggian dengan $e^2$.

Setelah tiga pantulan $h_3=he^6$, jadi $e=\left(\frac{0.5}2\right)^{1/6}=0.794$.`, r`Every bounce multiplies the speed by $e$. Height is proportional to the square of the speed, so every bounce multiplies the height by $e^2$.

After three bounces $h_3=he^6$, so $e=\left(\frac{0.5}2\right)^{1/6}=0.794$.`])),
];

const TURNING = [
  exam('fi-x-gelinding', 'fi-rotasi', 40, ['Bandul, yoyo, dan batang jatuh', 'A pendulum, a yo-yo and a falling rod'],
    [r`Untuk benda tegar yang berputar, hukum kedua Newton berbentuk $\tau=I\alpha$. Di sini $\tau$ torsi terhadap sumbunya, $\alpha$ percepatan sudut, dan $I$ **momen inersia**, yaitu jumlah massa kali kuadrat jaraknya ke sumbu. Energi putarnya $\frac12I\omega^2$.

Momen inersia yang dipakai di sini: batang tipis bermassa $M$ dan panjang $L$ terhadap ujungnya $\frac13ML^2$, bola pejal terhadap sumbu lewat pusatnya $\frac25mR^2$, dan cakram pejal $\frac12mR^2$.

Keenam bagian terpisah satu sama lain. Semua batang seragam, engselnya tanpa gesekan, dan $g=9.8$ m/s².`, r`For a rotating rigid body Newton's second law takes the form $\tau=I\alpha$. Here $\tau$ is the torque about the axis, $\alpha$ the angular acceleration, and $I$ the **moment of inertia**, the sum of mass times the square of its distance from the axis. The rotational energy is $\frac12I\omega^2$.

The moments of inertia used here are: a thin rod of mass $M$ and length $L$ about its end $\frac13ML^2$, a solid ball about an axis through its centre $\frac25mR^2$, and a solid disc $\frac12mR^2$.

The six parts are separate from each other. All rods are uniform, the hinges have no friction, and $g=9.8$ m/s².`], {},
    [r`Pilih sumbu tempat gaya yang tidak diketahui bekerja. Terhadap sumbu itu torsinya nol, dan gaya itu hilang dari persamaan.`, r`Choose the axis at the point where the unknown force acts. About that axis its torque is zero, and the force drops out of the equation.`],
    part([r`Sebuah batang bermassa 1.5 kg sepanjang 0.8 m digantung di satu ujungnya. Di ujung bawahnya dipasang bola kecil bermassa 0.5 kg, yang boleh dianggap sebagai titik. Berapa periode ayunan kecilnya?`, r`A rod of mass 1.5 kg and length 0.8 m hangs from one end. A small ball of mass 0.5 kg, which may be treated as a point, is attached to its lower end. What is the period of small swings?`], 's', 2 * PI * sqrt(0.64 / g), [r`Momen inersia terhadap titik gantung: batang $\frac13\cdot1.5\cdot0.8^2=0.32$ dan bola $0.5\cdot0.8^2=0.32$, jadi $I=0.64$ kg m².

Untuk sudut kecil $\varphi$ torsi yang mengembalikannya $g(1.5\cdot0.4+0.5\cdot0.8)\varphi=9.8\,\varphi$. Berat batang bekerja di tengahnya. Jadi

$$T=2\pi\sqrt{\frac{0.64}{9.8}}=1.61\text{ s}$$`, r`The moment of inertia about the point of suspension: rod $\frac13\cdot1.5\cdot0.8^2=0.32$ and ball $0.5\cdot0.8^2=0.32$, so $I=0.64$ kg m².

For a small angle $\varphi$ the restoring torque is $g(1.5\cdot0.4+0.5\cdot0.8)\varphi=9.8\,\varphi$. The weight of the rod acts at its middle. So

$$T=2\pi\sqrt{\frac{0.64}{9.8}}=1.61\text{ s}$$`]),
    part([r`Sebuah bola pejal menggelinding dari diam tanpa tergelincir, sejauh 3 m di lereng dengan sudut $30°$. Berapa laju pusatnya di akhir jarak itu?`, r`A solid ball rolls from rest without slipping, 3 m down a slope of angle $30°$. What is the speed of its centre at the end of that distance?`], 'm/s', sqrt((10 / 7) * g * 1.5), [r`Bola yang menggelinding punya energi gerak pusatnya dan energi putar, dengan $\omega=\frac vR$: $\frac12mv^2+\frac12\cdot\frac25mR^2\cdot\frac{v^2}{R^2}=\frac7{10}mv^2$.

Bola turun $h=3\sin30°=1.5$ m. Dari $\frac7{10}v^2=gh$ didapat $v=4.58$ m/s. Gesekan tidak melakukan kerja, karena titik sentuhnya diam sesaat.`, r`A rolling ball has the kinetic energy of its centre and rotational energy, with $\omega=\frac vR$: $\frac12mv^2+\frac12\cdot\frac25mR^2\cdot\frac{v^2}{R^2}=\frac7{10}mv^2$.

The ball drops by $h=3\sin30°=1.5$ m. From $\frac7{10}v^2=gh$ we get $v=4.58$ m/s. Friction does no work, because the point of contact is momentarily at rest.`]),
    part([r`Berapa koefisien gesekan statis terkecil yang mencegah bola di bagian kedua tergelincir?`, r`What is the least static friction coefficient that keeps the ball of the second part from slipping?`], '', (2 / 7) * tan(30 * D), [r`Percepatan pusatnya $a=\frac{g\sin\theta}{1+2/5}=\frac57g\sin\theta$. Gesekan $f$ adalah satu-satunya gaya yang memutar bola: $fR=\frac25mR^2\cdot\frac aR$, jadi $f=\frac25ma=\frac27mg\sin\theta$.

Gesekan ini paling besar $\mu mg\cos\theta$. Jadi $\mu\ge\frac27\tan30°=0.165$.`, r`The acceleration of the centre is $a=\frac{g\sin\theta}{1+2/5}=\frac57g\sin\theta$. Friction $f$ is the only force that turns the ball: $fR=\frac25mR^2\cdot\frac aR$, so $f=\frac25ma=\frac27mg\sin\theta$.

This friction is at most $\mu mg\cos\theta$. So $\mu\ge\frac27\tan30°=0.165$.`]),
    part([r`Sebuah yoyo berbentuk cakram pejal. Talinya dililit di tepi cakram, dan ujung tali dipegang diam sementara yoyo jatuh tegak dan talinya terurai. Berapa percepatan yoyo itu (dalam m/s²)?`, r`A yo-yo has the shape of a solid disc. Its string is wound round the rim, and the end of the string is held still while the yo-yo falls vertically and the string unwinds. What is the acceleration of the yo-yo (in m/s²)?`], '', (2 * g) / 3, [r`Misalkan tegangan talinya $T$. Untuk pusat massa $mg-T=ma$. Untuk putaran $TR=\frac12mR^2\cdot\frac aR$, jadi $T=\frac12ma$.

Gabungkan: $a=\frac23g=6.53$ m/s², dan tegangan talinya $\frac13mg$.`, r`Let the tension be $T$. For the centre of mass $mg-T=ma$. For the rotation $TR=\frac12mR^2\cdot\frac aR$, so $T=\frac12ma$.

Combine: $a=\frac23g=6.53$ m/s², and the tension is $\frac13mg$.`]),
    part([r`Sebuah batang sepanjang $L=1$ m berdiri tegak dengan engsel di ujung bawahnya. Batang itu roboh dari keadaan diam. Berapa kecepatan sudutnya saat posisinya mendatar?`, r`A rod of length $L=1$ m stands upright with a hinge at its lower end. It topples from rest. What is its angular speed when it is horizontal?`], 'rad/s', sqrt(3 * g), [r`Pusat massanya turun $\frac L2$, dan energi potensialnya menjadi energi putar terhadap engsel: $Mg\frac L2=\frac12\cdot\frac13ML^2\omega^2$. Jadi $\omega=\sqrt{\frac{3g}L}=5.42$ rad/s.`, r`Its centre of mass drops by $\frac L2$, and the potential energy becomes rotational energy about the hinge: $Mg\frac L2=\frac12\cdot\frac13ML^2\omega^2$. So $\omega=\sqrt{\frac{3g}L}=5.42$ rad/s.`]),
    part([r`Sebuah batang bermassa $M=2$ kg ditahan mendatar oleh engsel di satu ujung dan benang tegak di ujung lain. Benangnya lalu dipotong. Berapa gaya engsel pada batang **tepat sesudah** benang dipotong (dalam N)?`, r`A rod of mass $M=2$ kg is held horizontal by a hinge at one end and a vertical thread at the other. The thread is then cut. What force does the hinge exert on the rod **just after** the thread is cut (in N)?`], '', (2 * g) / 4, [r`Terhadap engsel hanya berat yang punya torsi: $Mg\frac L2=\frac13ML^2\alpha$, jadi $\alpha=\frac{3g}{2L}$. Pusat massanya, di jarak $\frac L2$, dipercepat ke bawah dengan $\frac34g$.

Hukum kedua untuk pusat massa: $Mg-N=\frac34Mg$. Jadi $N=\frac14Mg=4.9$ N. Sebelum benang dipotong engselnya menahan separuh berat, 9.8 N, sehingga gayanya turun mendadak menjadi setengah.`, r`About the hinge only the weight has a torque: $Mg\frac L2=\frac13ML^2\alpha$, so $\alpha=\frac{3g}{2L}$. The centre of mass, at distance $\frac L2$, accelerates downwards at $\frac34g$.

The second law for the centre of mass: $Mg-N=\frac34Mg$. So $N=\frac14Mg=4.9$ N. Before the cut the hinge carried half the weight, 9.8 N, so the force suddenly halves.`])),

  exam('fi-x-tanah-liat', 'fi-sudut', 45, ['Tanah liat menghantam batang', 'Clay hits a rod'],
    [r`Sebuah batang seragam bermassa $M=1.2$ kg dan panjang $L=1$ m mula-mula diam. Segumpal tanah liat bermassa $m=0.2$ kg, yang boleh dianggap sebagai titik, terbang dengan laju $v=10$ m/s tegak lurus batang. Gumpalan itu menghantam ujung batang dan menempel di sana.

Di tiga bagian pertama batang itu tergantung tegak pada engsel tanpa gesekan di ujung atasnya, dan gumpalan menghantam ujung bawahnya. Di bagian keempat batangnya tergeletak bebas di es yang licin.

Dua bagian terakhir membahas benda lain, dan juga memakai **momentum sudut** $\vec L$. Besaran ini kekal kalau tidak ada torsi dari luar, dan kalau ada torsi $\vec\tau$ berlaku $\frac{d\vec L}{dt}=\vec\tau$. Pakai $g=9.8$ m/s².`, r`A uniform rod of mass $M=1.2$ kg and length $L=1$ m is first at rest. A lump of clay of mass $m=0.2$ kg, which may be treated as a point, flies at $v=10$ m/s perpendicular to the rod. The lump hits the end of the rod and sticks there.

In the first three parts the rod hangs vertically from a frictionless hinge at its upper end, and the lump hits the lower end. In the fourth part the rod lies free on smooth ice.

The last two parts are about other bodies, and also use **angular momentum** $\vec L$. This quantity is conserved if there is no external torque, and under a torque $\vec\tau$ it obeys $\frac{d\vec L}{dt}=\vec\tau$. Use $g=9.8$ m/s².`], {},
    [r`Kalau ada engsel, momentum linear **tidak** kekal, karena engsel ikut memberi gaya saat tumbukan. Pakai momentum sudut terhadap engsel, sebab gaya engsel tidak punya torsi di sana.`, r`With the hinge, linear momentum is **not** conserved, because the hinge also exerts a force during the collision. Use angular momentum about the hinge, since the force of the hinge has no torque there.`],
    part([r`Berapa kecepatan sudut batang bersama gumpalannya tepat setelah tumbukan?`, r`What is the angular speed of the rod with the lump just after the collision?`], 'rad/s', 10 / 3, [r`Momentum sudut terhadap engsel sebelum tumbukan $mvL$. Sesudahnya batang dan gumpalan berputar bersama dengan momen inersia $\frac13ML^2+mL^2$:

$$mvL=\left(m+\frac M3\right)L^2\omega$$

Jadi $\omega=\frac{2}{0.6}=3.33$ rad/s.`, r`The angular momentum about the hinge before the collision is $mvL$. Afterwards rod and lump turn together with moment of inertia $\frac13ML^2+mL^2$:

$$mvL=\left(m+\frac M3\right)L^2\omega$$

So $\omega=\frac{2}{0.6}=3.33$ rad/s.`]),
    part([r`Bagian mana dari energi gerak semula yang hilang saat tumbukan (jawab sebagai pecahan)?`, r`What fraction of the original kinetic energy is lost in the collision?`], '', 2 / 3, [r`Sebelum tumbukan energinya $\frac12\cdot0.2\cdot100=10$ J. Sesudahnya $\frac12\cdot0.6\cdot3.33^2=3.33$ J. Yang hilang $6.67$ J, yaitu dua pertiga, dan menjadi panas karena tanah liatnya berubah bentuk.`, r`Before the collision the energy is $\frac12\cdot0.2\cdot100=10$ J. Afterwards it is $\frac12\cdot0.6\cdot3.33^2=3.33$ J. The loss is $6.67$ J, two thirds, which turns into heat as the clay is deformed.`]),
    part([r`Setelah tumbukan batang bersama gumpalannya mengayun ke atas. Berapa sudut terbesar yang dicapainya dari garis tegak?`, r`After the collision the rod with the lump swings upwards. What is the greatest angle it reaches from the vertical?`], '°', acos(1 - 10 / 3 / (0.8 * g)) / D, [r`Setelah tumbukan energinya kekal. Pada sudut $\theta$ gumpalan naik $L(1-\cos\theta)$ dan pusat batang setengahnya:

$$3.333=\left(m+\frac M2\right)gL(1-\cos\theta)=7.84(1-\cos\theta)$$

Jadi $\cos\theta=0.575$ dan $\theta=54.9°$.`, r`After the collision energy is conserved. At angle $\theta$ the lump has risen by $L(1-\cos\theta)$ and the centre of the rod by half of that:

$$3.333=\left(m+\frac M2\right)gL(1-\cos\theta)=7.84(1-\cos\theta)$$

So $\cos\theta=0.575$ and $\theta=54.9°$.`]),
    part([r`Sekarang batang yang sama tergeletak **bebas** di es yang licin, tanpa engsel. Gumpalan menghantam ujungnya dengan cara yang sama dan menempel. Berapa kecepatan sudut sesudahnya?`, r`Now the same rod lies **free** on smooth ice, without a hinge. The lump hits its end in the same way and sticks. What is the angular speed afterwards?`], 'rad/s', 6, [r`Tanpa engsel benda gabungan itu berputar terhadap pusat massa bersamanya. Letaknya $\frac{0.2\cdot0.5}{1.4}=0.0714$ m dari tengah batang, jadi 0.4286 m dari gumpalan.

Momen inersia terhadap titik itu, dengan $\frac1{12}ML^2=0.1$ untuk batang: $I=0.1+1.2\cdot0.0714^2+0.2\cdot0.4286^2=0.1429$ kg m².

Momentum sudutnya $0.2\cdot10\cdot0.4286=0.857$. Jadi $\omega=\frac{0.857}{0.1429}=6.0$ rad/s, lebih cepat daripada dengan engsel.`, r`Without a hinge the combined body turns about its common centre of mass. This lies $\frac{0.2\cdot0.5}{1.4}=0.0714$ m from the middle of the rod, so 0.4286 m from the lump.

The moment of inertia about that point, with $\frac1{12}ML^2=0.1$ for the rod: $I=0.1+1.2\cdot0.0714^2+0.2\cdot0.4286^2=0.1429$ kg m².

The angular momentum is $0.2\cdot10\cdot0.4286=0.857$. So $\omega=\frac{0.857}{0.1429}=6.0$ rad/s, faster than with the hinge.`]),
    part([r`Matahari berjari-jari $7\cdot10^8$ m dan berputar sekali setiap 25 hari. Bayangkan matahari runtuh menjadi bola berjari-jari 10 km tanpa kehilangan massa, dengan sebaran massa di dalamnya yang serupa. Berapa periode putarnya yang baru?`, r`The Sun has radius $7\cdot10^8$ m and turns once every 25 days. Imagine that it collapses to a ball of radius 10 km without losing mass, with a similar distribution of mass inside. What is its new period of rotation?`], 's', 25 * 86400 * (1e4 / 7e8) ** 2, [r`Tidak ada torsi dari luar, jadi $I\omega$ tetap. Kalau sebaran massanya serupa, $I$ sebanding dengan $R^2$. Jadi periodenya juga sebanding dengan $R^2$:

$$T=2.16\cdot10^6\left(\frac{10^4}{7\cdot10^8}\right)^2=4.4\cdot10^{-4}\text{ s}$$

Bintang neutron benar-benar terbentuk seperti ini. Pulsar tercepat yang dikenal berputar sekali dalam 1.4 ms.`, r`There is no external torque, so $I\omega$ is constant. If the distribution of mass is similar, $I$ is proportional to $R^2$. So the period is also proportional to $R^2$:

$$T=2.16\cdot10^6\left(\frac{10^4}{7\cdot10^8}\right)^2=4.4\cdot10^{-4}\text{ s}$$

Neutron stars really do form like this. The fastest known pulsar turns once in 1.4 ms.`]),
    part([r`Sebuah roda sepeda dianggap sebagai cincin tipis berjari-jari $R=30$ cm, dan berputar dengan $\omega=40$ rad/s. Porosnya mendatar dan hanya ditopang di satu titik, $d=20$ cm dari pusat roda. Roda itu tidak jatuh, tetapi porosnya perlahan berputar mendatar. Gerak ini disebut **presesi**. Berapa kecepatan sudut presesinya?`, r`A bicycle wheel is treated as a thin ring of radius $R=30$ cm, and spins at $\omega=40$ rad/s. Its axle is horizontal and supported at one point only, $d=20$ cm from the centre of the wheel. The wheel does not fall, but its axle slowly turns in the horizontal plane. This motion is called **precession**. What is the angular speed of the precession?`], 'rad/s', (g * 0.2) / (0.09 * 40), [r`Momentum sudut roda $L=MR^2\omega$, sepanjang porosnya. Beratnya memberi torsi $Mgd$ yang mendatar dan tegak lurus poros.

Torsi itu hanya memutar arah $\vec L$. Kalau poros berputar dengan $\Omega$, ujung $\vec L$ bergerak dengan laju $L\Omega$, jadi $L\Omega=Mgd$:

$$\Omega=\frac{gd}{R^2\omega}=\frac{1.96}{3.6}=0.544\text{ rad/s}$$`, r`The angular momentum of the wheel is $L=MR^2\omega$, along its axle. Its weight gives a torque $Mgd$ that is horizontal and perpendicular to the axle.

This torque only turns the direction of $\vec L$. If the axle turns at $\Omega$, the tip of $\vec L$ moves at the rate $L\Omega$, so $L\Omega=Mgd$:

$$\Omega=\frac{gd}{R^2\omega}=\frac{1.96}{3.6}=0.544\text{ rad/s}$$`])),

  exam('fi-x-osilator', 'fi-osilasi', 40, ['Satu osilator, enam pertanyaan', 'One oscillator, six questions'],
    [r`Sebuah benda bermassa $m=0.2$ kg terpasang pada pegas dengan tetapan $k=80$ N/m. Selain gaya pegas $-kx$ ada gaya redam $-b\dot x$ yang melawan geraknya, dengan $b=0.4$ kg/s. $x$ adalah simpangan dari posisi seimbang. Persamaan geraknya, kalau ada gaya $F(t)$ dari luar, adalah

$$m\ddot x+b\dot x+kx=F(t)$$

Dua besaran memudahkan perhitungannya. **Frekuensi alami** $\omega_0=\sqrt{\frac km}$ adalah frekuensi sudutnya tanpa redaman, dan $\gamma=\frac bm$ menyatakan kuatnya redaman. **Faktor kualitas** $Q=\frac{\omega_0}\gamma$ kira-kira banyaknya radian yang dilewati ayunan sebelum energinya habis.`, r`A body of mass $m=0.2$ kg is attached to a spring of constant $k=80$ N/m. Besides the spring force $-kx$ there is a damping force $-b\dot x$ against the motion, with $b=0.4$ kg/s. $x$ is the displacement from equilibrium. If an external force $F(t)$ acts, the equation of motion is

$$m\ddot x+b\dot x+kx=F(t)$$

Two quantities make the calculation easier. The **natural frequency** $\omega_0=\sqrt{\frac km}$ is its angular frequency without damping, and $\gamma=\frac bm$ expresses the strength of the damping. The **quality factor** $Q=\frac{\omega_0}\gamma$ is roughly the number of radians the oscillation passes through before its energy is used up.`], {},
    [r`Hitung $\omega_0$ dan $\gamma$ dulu. Hampir semua jawaban mengikuti dari keduanya.`, r`Compute $\omega_0$ and $\gamma$ first. Almost all answers follow from them.`],
    part([r`Berapa faktor kualitas $Q$ osilator ini?`, r`What is the quality factor $Q$ of this oscillator?`], '', 10, [r`$\omega_0=\sqrt{\frac{80}{0.2}}=20$ rad/s dan $\gamma=\frac{0.4}{0.2}=2$ per detik. Jadi $Q=\frac{20}2=10$.`, r`$\omega_0=\sqrt{\frac{80}{0.2}}=20$ rad/s and $\gamma=\frac{0.4}{0.2}=2$ per second. So $Q=\frac{20}2=10$.`]),
    part([r`Osilator itu disimpangkan lalu dilepas, tanpa gaya dari luar. Berapa lama sampai energinya tinggal 1% dari semula?`, r`The oscillator is displaced and released, without an external force. How long does it take until only 1% of its energy is left?`], 's', log(100) / 2, [r`Amplitudonya mengecil sebagai $e^{-\gamma t/2}$, dan energinya sebanding dengan kuadrat amplitudo, yaitu $e^{-\gamma t}$. Dari $e^{-\gamma t}=0.01$ didapat $t=\frac{\ln100}\gamma=\frac{4.605}2=2.30$ s.`, r`Its amplitude shrinks as $e^{-\gamma t/2}$, and its energy is proportional to the square of the amplitude, that is $e^{-\gamma t}$. From $e^{-\gamma t}=0.01$ we get $t=\frac{\ln100}\gamma=\frac{4.605}2=2.30$ s.`]),
    part([r`Sekarang osilator itu didorong gaya $F(t)=F_0\cos\omega t$ dengan $F_0=1$ N, tepat di $\omega=\omega_0$. Berapa amplitudo ayunannya setelah keadaannya tunak (dalam cm)?`, r`Now the oscillator is driven by a force $F(t)=F_0\cos\omega t$ with $F_0=1$ N, exactly at $\omega=\omega_0$. What is the amplitude of the oscillation in the steady state (in cm)?`], '', 12.5, [r`Dalam keadaan tunak amplitudonya

$$A=\frac{F_0}{\sqrt{(k-m\omega^2)^2+(b\omega)^2}}$$

Di $\omega_0$ suku pertama nol, jadi $A=\frac{F_0}{b\omega_0}=\frac1{8}$ m $=12.5$ cm. Ini $Q$ kali simpangan $\frac{F_0}k=1.25$ cm yang ditimbulkan gaya yang sama kalau tetap.`, r`In the steady state the amplitude is

$$A=\frac{F_0}{\sqrt{(k-m\omega^2)^2+(b\omega)^2}}$$

At $\omega_0$ the first term is zero, so $A=\frac{F_0}{b\omega_0}=\frac1{8}$ m $=12.5$ cm. This is $Q$ times the displacement $\frac{F_0}k=1.25$ cm that the same force would cause if it were constant.`]),
    part([r`Berapa amplitudonya kalau gaya yang sama bekerja dengan $\omega=22$ rad/s (dalam cm)?`, r`What is the amplitude if the same force acts at $\omega=22$ rad/s (in cm)?`], '', 100 / hypot(80 - 0.2 * 484, 0.4 * 22), [r`Pakai rumus amplitudo dari bagian ketiga. $k-m\omega^2=80-96.8=-16.8$ dan $b\omega=8.8$, jadi penyebutnya $\sqrt{16.8^2+8.8^2}=18.97$ N/m.

Amplitudonya $\frac1{18.97}$ m $=5.27$ cm. Bergeser 10% dari resonansi sudah mengurangi amplitudo lebih dari separuhnya.`, r`Use the amplitude formula of the third part. $k-m\omega^2=80-96.8=-16.8$ and $b\omega=8.8$, so the denominator is $\sqrt{16.8^2+8.8^2}=18.97$ N/m.

The amplitude is $\frac1{18.97}$ m $=5.27$ cm. Moving 10% away from resonance already cuts the amplitude by more than half.`]),
    part([r`Berapa daya rata-rata yang diserap osilator dari gaya itu tepat di resonansi, $\omega=\omega_0$?`, r`What average power does the oscillator absorb from that force exactly at resonance, $\omega=\omega_0$?`], 'W', 1.25, [r`Di resonansi gaya pegas dan inersia saling menghapus, jadi $F=b\dot x$. Gaya dan kecepatannya sefase, dengan amplitudo kecepatan $v_0=\frac{F_0}b=2.5$ m/s.

Daya rata-ratanya $\frac12F_0v_0=\frac{F_0^2}{2b}=1.25$ W. Rumusnya sama dengan $\frac{V^2}{2R}$ di rangkaian RLC, dengan $b$ sebagai pengganti $R$.`, r`At resonance the spring force and inertia cancel, so $F=b\dot x$. Force and velocity are in phase, with velocity amplitude $v_0=\frac{F_0}b=2.5$ m/s.

The average power is $\frac12F_0v_0=\frac{F_0^2}{2b}=1.25$ W. The formula is the same as $\frac{V^2}{2R}$ in an RLC circuit, with $b$ in place of $R$.`]),
    part([r`Dua osilator seperti ini, kali ini tanpa redaman, dihubungkan oleh pegas tambahan dengan tetapan $k'=22.5$ N/m di antara kedua bendanya. Sistem ini punya dua ragam, yaitu cara berayun dengan satu frekuensi. Berapa frekuensi sudut ragam yang **lebih tinggi**?`, r`Two such oscillators, this time without damping, are joined by an extra spring of constant $k'=22.5$ N/m between the two bodies. This system has two modes, ways of oscillating at a single frequency. What is the angular frequency of the **higher** mode?`], 'rad/s', 25, [r`Di ragam yang rendah kedua benda bergerak searah, pegas tambahan tidak meregang, dan frekuensinya tetap $\omega_0=20$ rad/s.

Di ragam yang tinggi keduanya bergerak berlawanan arah. Kalau setiap benda bersimpangan $x$, pegas tambahan meregang $2x$, jadi setiap benda merasakan tetapan $k+2k'=125$ N/m. Frekuensinya $\sqrt{\frac{125}{0.2}}=25$ rad/s.`, r`In the lower mode both bodies move the same way, the extra spring is not stretched, and the frequency stays $\omega_0=20$ rad/s.

In the higher mode they move in opposite directions. If each body is displaced by $x$, the extra spring is stretched by $2x$, so each body feels a constant $k+2k'=125$ N/m. The frequency is $\sqrt{\frac{125}{0.2}}=25$ rad/s.`])),
];


export const PHYSICS_EXAM_TOPICS = [
  { id: 'fi-gerak', items: MOTION }, { id: 'fi-kekal', items: CONSERVED }, { id: 'fi-putar', items: TURNING }, { id: 'fi-olimpiade', items: OLYMPIAD },
  ...EM_EXAM_TOPICS,
  ...EG_EXAM_TOPICS,
];
