// Mechanics 10–12: rotation, angular momentum, oscillations. Notation: ../notation.js. g = 9.8 m/s².
import { lesson } from '../notation.js';

export const TURNING = [
lesson('fi-rotasi', 'fi-putar', 'Rotasi dan momen inersia ¦ Rotation and moment of inertia', 'Bab ini menjelaskan torsi, momen inersia, dan bagaimana benda yang berputar atau menggelinding dipercepat. ¦ This chapter explains torque, moment of inertia, and how bodies that turn or roll are accelerated.', String.raw`
. Coba dorong sebuah pintu di dekat engselnya, lalu di gagangnya. Gaya yang sama hampir tidak menggerakkan pintu di dekat engsel, tetapi membukanya dengan mudah di gagang. Untuk gerak berputar besar gaya saja tidak cukup: tempat gayanya bekerja juga menentukan. Hal yang sama berlaku untuk massa. Massa yang jauh dari sumbu lebih sulit diputar daripada massa yang dekat. ¦ Try pushing a door near its hinges, then at its handle. The same force hardly moves the door near the hinges, yet opens it easily at the handle. For turning, the size of a force is not enough: where it acts matters too. The same holds for mass. Mass far from the axis is harder to turn than mass close to it.
# Besaran untuk gerak berputar ¦ Quantities for rotation
: Benda tegar ¦ Rigid body :: benda yang bentuknya tidak berubah, jadi jarak antara setiap dua titiknya tetap. ¦ a body whose shape does not change, so that the distance between any two of its points is fixed.
: Kecepatan sudut $\omega$ dan percepatan sudut $\alpha$ ¦ Angular velocity $\omega$ and angular acceleration $\alpha$ :: $\omega=\frac{d\theta}{dt}$ dalam rad/s dan $\alpha=\frac{d\omega}{dt}$ dalam rad/s², dengan $\theta$ sudut putar benda. Titik yang berjarak $r$ dari sumbu berlaju $r\omega$. ¦ $\omega=\frac{d\theta}{dt}$ in rad/s and $\alpha=\frac{d\omega}{dt}$ in rad/s², with $\theta$ the angle through which the body has turned. A point at distance $r$ from the axis moves at speed $r\omega$.
: Torsi $\tau$ ¦ Torque $\tau$ :: kemampuan sebuah gaya memutar benda, $\tau=rF\sin\varphi$, dalam N·m. $r$ adalah jarak dari sumbu ke tempat gaya bekerja, dan $\varphi$ sudut antara arah $\vec r$ dan gayanya. ¦ the ability of a force to turn a body, $\tau=rF\sin\varphi$, in N·m. $r$ is the distance from the axis to the point where the force acts, and $\varphi$ the angle between $\vec r$ and the force.
: Momen inersia $I$ ¦ Moment of inertia $I$ :: ukuran seberapa sulit sebuah benda diputar pada sumbu tertentu, $I=\int r^2\,dm$, dalam kg·m². $r$ adalah jarak setiap potong massa $dm$ dari sumbu itu. ¦ a measure of how hard it is to turn a body about a given axis, $I=\int r^2\,dm$, in kg·m². $r$ is the distance of each piece of mass $dm$ from that axis.
. Dari mana datangnya $r^2$? Potongan massa $dm$ berlaju $r\omega$, jadi energi kinetiknya $\frac12r^2\omega^2\,dm$. Jumlah untuk seluruh benda adalah $\frac12\omega^2\int r^2\,dm=\frac12I\omega^2$. Momen inersia mengambil tempat massa di rumus energi kinetik. ¦ Where does $r^2$ come from? A piece of mass $dm$ moves at speed $r\omega$, so its kinetic energy is $\frac12r^2\omega^2\,dm$. The sum over the whole body is $\frac12\omega^2\int r^2\,dm=\frac12I\omega^2$. The moment of inertia takes the place of the mass in the formula for kinetic energy.
. Hukum geraknya didapat dengan cara serupa. Gaya menyinggung lingkaran pada potongan itu $r\alpha\,dm$, dan torsinya $r$ kali itu. Jumlah seluruh torsi adalah $\tau=I\alpha$. Tabel ini memasangkan besaran untuk gerak lurus dengan besaran untuk gerak berputar. ¦ The law of motion follows in a similar way. The force along the circle on that piece is $r\alpha\,dm$, and its torque is $r$ times that. The sum of all torques is $\tau=I\alpha$. This table pairs the quantities for straight motion with those for rotation.
| Gerak lurus ¦ Straight motion | Gerak berputar ¦ Rotation |
| posisi $x$, kecepatan $v$, percepatan $a$ ¦ position $x$, velocity $v$, acceleration $a$ | sudut $\theta$, $\omega$, $\alpha$ ¦ angle $\theta$, $\omega$, $\alpha$ |
| massa $m$ ¦ mass $m$ | momen inersia $I=\int r^2\,dm$ ¦ moment of inertia $I=\int r^2\,dm$ |
| $F=ma$ | $\tau=I\alpha$ |
| $\frac12mv^2$ | $\frac12I\omega^2$ |
| $p=mv$ | $L=I\omega$ |
. Baris terakhir memuat momentum sudut $L$, yang dibahas di [bab berikutnya](#/physics/lessons/fi-sudut). ¦ The last row holds the angular momentum $L$, the subject of the [next chapter](#/physics/lessons/fi-sudut).
# Menghitung momen inersia ¦ Computing moments of inertia
. Momen inersia bergantung pada sumbunya. Tabel ini memuat nilai untuk sumbu yang lewat pusat massa. $M$ adalah massa benda, $R$ jari-jarinya, dan $L$ panjang batangnya. ¦ The moment of inertia depends on the axis. This table holds the values for an axis through the centre of mass. $M$ is the mass of the body, $R$ its radius, and $L$ the length of the rod.
| Benda dan sumbunya ¦ Body and axis | $I$ |
| Cincin atau tabung tipis, pada sumbunya ¦ Ring or thin tube, about its axis | $MR^2$ |
| Cakram atau silinder pejal, pada sumbunya ¦ Disc or solid cylinder, about its axis | $\frac12MR^2$ |
| Bola pejal ¦ Solid sphere | $\frac25MR^2$ |
| Bola kosong berdinding tipis ¦ Thin hollow sphere | $\frac23MR^2$ |
| Batang tipis, sumbu tegak lurus batang ¦ Thin rod, axis perpendicular to it | $\frac1{12}ML^2$ |
. Contohnya batang: massa per panjangnya $\frac ML$, jadi $I=\int_{-L/2}^{L/2}x^2\frac ML\,dx=\frac1{12}ML^2$. Untuk sumbu yang tidak lewat pusat massa kita tidak perlu mengulang integralnya. ¦ Take the rod: its mass per length is $\frac ML$, so $I=\int_{-L/2}^{L/2}x^2\frac ML\,dx=\frac1{12}ML^2$. For an axis that misses the centre of mass we need not repeat the integral.
{! (Teorema sumbu sejajar) $I=I_{pm}+Md^2$ untuk sumbu yang sejajar dengan sumbu lewat pusat massa dan berjarak $d$ darinya, dengan $I_{pm}$ momen inersia terhadap sumbu lewat pusat massa itu. ¦ (Parallel-axis theorem) $I=I_{cm}+Md^2$ for an axis parallel to one through the centre of mass and a distance $d$ from it, with $I_{cm}$ the moment of inertia about that axis through the centre of mass.
. **Asumsi:** kedua sumbu sejajar, dan salah satunya **harus** lewat pusat massa. ¦ **Assumption:** the two axes are parallel, and one of them **must** pass through the centre of mass.
. **Langkah 1: pilih koordinat.** Letakkan titik asal di pusat massa. Hanya komponen posisi yang tegak lurus sumbu yang dihitung, dan sumbu yang baru ada di $\vec d$. Jarak sebuah potongan massa dari sumbu baru adalah $\lvert\vec r-\vec d\rvert$. ¦ **Step 1: choose coordinates.** Put the origin at the centre of mass. Only the components of position perpendicular to the axis count, and the new axis is at $\vec d$. The distance of a piece of mass from the new axis is $\lvert\vec r-\vec d\rvert$.
. **Langkah 2: jabarkan kuadratnya.** ¦ **Step 2: expand the square.**
= \int\lvert\vec r-\vec d\rvert^2\,dm=\int r^2\,dm-2\vec d\cdot\int\vec r\,dm+d^2\int dm
. **Langkah 3: baca suku-sukunya.** Suku pertama $I_{pm}$ dan suku terakhir $Md^2$. Suku tengahnya nol, sebab $\int\vec r\,dm$ adalah $M$ kali posisi pusat massa, yang kita letakkan di titik asal. $\blacksquare$ ¦ **Step 3: read the terms.** The first term is $I_{cm}$ and the last $Md^2$. The middle one is zero, because $\int\vec r\,dm$ is $M$ times the position of the centre of mass, which we put at the origin. $\blacksquare$
. **Artinya.** Di antara semua sumbu yang sejajar, sumbu yang lewat pusat massa punya momen inersia paling kecil. ¦ **What it means.** Among all parallel axes, the one through the centre of mass has the smallest moment of inertia.
. **Batas berlakunya:** rumus ini tidak menghubungkan dua sumbu sembarang. Untuk berpindah dari satu sumbu ke sumbu lain, hitung dulu $I_{pm}$, baru pindah ke sumbu yang kedua. ¦ **Where it stops:** the formula does not connect two arbitrary axes. To go from one axis to another, first find $I_{cm}$, and then go to the second axis.
}
{= Sebuah batang tipis sepanjang 1 m digantung di ujungnya dan berayun dengan sudut kecil. Berapa periodenya? ¦ A thin rod of length 1 m hangs from its end and swings through small angles. What is its period?
. **Diketahui:** $L=1$ m, dan jarak pusat massa dari titik gantung $d=\frac L2$. Massa $M$ tidak diberikan. ¦ **Given:** $L=1$ m, and the distance of the centre of mass from the pivot $d=\frac L2$. The mass $M$ is not given.
. **Momen inersia di ujung.** $I=\frac1{12}ML^2+M\frac{L^2}4=\frac13ML^2$. ¦ **Moment of inertia about the end.** $I=\frac1{12}ML^2+M\frac{L^2}4=\frac13ML^2$.
. **Persamaan gerak.** Berat bekerja di pusat massa. Kalau batang menyimpang sebesar $\theta$, torsinya $-Mgd\sin\theta\approx-Mgd\,\theta$. Jadi $I\ddot\theta=-Mgd\,\theta$, sebuah ayunan dengan $\omega=\sqrt{\frac{Mgd}I}$. ¦ **Equation of motion.** The weight acts at the centre of mass. When the rod is displaced by $\theta$, the torque is $-Mgd\sin\theta\approx-Mgd\,\theta$. So $I\ddot\theta=-Mgd\,\theta$, an oscillation with $\omega=\sqrt{\frac{Mgd}I}$.
. **Hasil.** $T=\frac{2\pi}\omega=2\pi\sqrt{\frac I{Mgd}}=2\pi\sqrt{\frac{2L}{3g}}=1.64$ s. Massanya hilang. Batang ini berayun seperti bandul biasa dengan tali $\frac23$ m. ¦ **Result.** $T=\frac{2\pi}\omega=2\pi\sqrt{\frac I{Mgd}}=2\pi\sqrt{\frac{2L}{3g}}=1.64$ s. The mass drops out. The rod swings like an ordinary pendulum with a string of $\frac23$ m.
}
# Menggelinding ¦ Rolling
. Roda yang menggelinding melakukan dua gerakan sekaligus: pusatnya bergerak maju, dan rodanya berputar pada pusat itu. Kedua gerakan terhubung selama rodanya tidak tergelincir. ¦ A rolling wheel does two things at once: its centre moves forwards, and the wheel turns about that centre. The two motions are linked as long as the wheel does not slip.
: Menggelinding tanpa slip ¦ Rolling without slipping :: gerak dengan titik sentuh yang diam sesaat terhadap permukaan. Syaratnya $v=R\omega$ dan $a=R\alpha$, dengan $v$ dan $a$ milik pusat roda. ¦ motion in which the point of contact is momentarily at rest on the surface. The condition is $v=R\omega$ and $a=R\alpha$, with $v$ and $a$ those of the centre of the wheel.
{! Benda bundar dengan $I=\beta MR^2$ menggelinding tanpa slip menuruni lereng bersudut $\theta$ dengan $a=\frac{g\sin\theta}{1+\beta}$, asal koefisien gesek statisnya $\mu\ge\frac{\beta}{1+\beta}\tan\theta$. ¦ A round body with $I=\beta MR^2$ rolls without slipping down a slope of angle $\theta$ with $a=\frac{g\sin\theta}{1+\beta}$, provided the coefficient of static friction is $\mu\ge\frac{\beta}{1+\beta}\tan\theta$.
. **Asumsi:** benda dan lerengnya keras, jadi tidak ada hambatan guling. $\beta$ adalah bilangan di depan $MR^2$ di tabel momen inersia, misalnya $\frac12$ untuk silinder pejal. ¦ **Assumption:** the body and the slope are hard, so there is no rolling resistance. $\beta$ is the number in front of $MR^2$ in the table of moments of inertia, for example $\frac12$ for a solid cylinder.
. **Langkah 1: gerak pusat massa.** Sepanjang lereng bekerja komponen berat $Mg\sin\theta$ ke bawah dan gesekan $f$ ke atas: $Mg\sin\theta-f=Ma$. ¦ **Step 1: motion of the centre of mass.** Along the slope the component of the weight $Mg\sin\theta$ acts downwards and friction $f$ upwards: $Mg\sin\theta-f=Ma$.
. **Langkah 2: putaran.** Hanya gesekan yang punya torsi terhadap pusat: $fR=I\alpha=\beta MR^2\cdot\frac aR$. Jadi $f=\beta Ma$. ¦ **Step 2: rotation.** Only friction has a torque about the centre: $fR=I\alpha=\beta MR^2\cdot\frac aR$. So $f=\beta Ma$.
. **Langkah 3: gabungkan.** $Mg\sin\theta=(1+\beta)Ma$, dan itu memberi $a$. ¦ **Step 3: combine.** $Mg\sin\theta=(1+\beta)Ma$, which gives $a$.
. **Langkah 4: syarat gesekan.** Gesekan statis paling besar $\mu N=\mu Mg\cos\theta$. Dari $\beta Ma\le\mu Mg\cos\theta$ didapat batas untuk $\mu$. $\blacksquare$ ¦ **Step 4: the condition on friction.** Static friction is at most $\mu N=\mu Mg\cos\theta$. From $\beta Ma\le\mu Mg\cos\theta$ we get the bound on $\mu$. $\blacksquare$
. **Artinya.** Massa dan jari-jari hilang dari $a$. Dalam perlombaan menuruni lereng bola pejal **selalu** mengalahkan silinder pejal, dan silinder pejal mengalahkan cincin, berapa pun ukurannya. ¦ **What it means.** Mass and radius drop out of $a$. In a race down a slope a solid sphere **always** beats a solid cylinder, and a solid cylinder beats a ring, whatever their sizes.
. **Energi.** Titik sentuhnya diam, jadi gesekan statis tidak melakukan kerja, dan energi mekanik kekal: $\frac12(1+\beta)Mv^2=Mgh$ setelah turun setinggi $h$. ¦ **Energy.** The point of contact is at rest, so static friction does no work, and mechanical energy is conserved: $\frac12(1+\beta)Mv^2=Mgh$ after a drop of height $h$.
. **Batas berlakunya:** begitu bendanya tergelincir, $a=R\alpha$ tidak berlaku lagi, dan gesekan kinetis mengubah energi menjadi panas. ¦ **Where it stops:** as soon as the body slips, $a=R\alpha$ no longer holds, and kinetic friction turns energy into heat.
}
{= Beban 3 kg dan 2 kg digantung di kedua ujung tali yang melewati katrol berbentuk cakram bermassa 2 kg. Tali tidak tergelincir di katrol. Berapa percepatan bebannya? ¦ Loads of 3 kg and 2 kg hang from the two ends of a string over a pulley, a disc of mass 2 kg. The string does not slip on the pulley. What is the acceleration of the loads?
. **Diketahui:** $m_1=3$ kg, $m_2=2$ kg, dan katrol $M=2$ kg dengan $I=\frac12MR^2$. ¦ **Given:** $m_1=3$ kg, $m_2=2$ kg, and the pulley $M=2$ kg with $I=\frac12MR^2$.
. **Tegangannya berbeda.** Katrol dipercepat putarannya, jadi tegangan di kedua sisi tidak sama. Untuk katrol berlaku $(T_1-T_2)R=\frac12MR^2\cdot\frac aR$, jadi $T_1-T_2=\frac12Ma$. ¦ **The tensions differ.** The pulley's rotation is accelerated, so the tension is not the same on both sides. For the pulley $(T_1-T_2)R=\frac12MR^2\cdot\frac aR$, so $T_1-T_2=\frac12Ma$.
. **Kedua beban.** $m_1g-T_1=m_1a$ dan $T_2-m_2g=m_2a$. ¦ **The two loads.** $m_1g-T_1=m_1a$ and $T_2-m_2g=m_2a$.
. **Jumlahkan ketiga persamaan.** Semua tegangan hilang: $a=\frac{(m_1-m_2)g}{m_1+m_2+\frac12M}=\frac{9.8}6=1.63$ m/s². Katrolnya berpengaruh seperti tambahan massa 1 kg. ¦ **Add the three equations.** All tensions cancel: $a=\frac{(m_1-m_2)g}{m_1+m_2+\frac12M}=\frac{9.8}6=1.63$ m/s². The pulley acts like an extra mass of 1 kg.
}
# Ringkasan ¦ Summary
| Besaran atau hasil ¦ Quantity or result | Rumus ¦ Formula |
| Torsi ¦ Torque | $\tau=rF\sin\varphi$ |
| Momen inersia ¦ Moment of inertia | $I=\int r^2\,dm$ |
| Hukum gerak ¦ Law of motion | $\tau=I\alpha$ |
| Energi putar ¦ Rotational energy | $\frac12I\omega^2$ |
| Sumbu sejajar ¦ Parallel axes | $I=I_{pm}+Md^2$ ¦ $I=I_{cm}+Md^2$ |
| Menggelinding tanpa slip ¦ Rolling without slipping | $v=R\omega$, $a=R\alpha$ |
# Tantangan ¦ Challenges
{ **Dari meluncur ke menggelinding.** Sebuah bola boling (bola pejal) dilempar sehingga mula-mula meluncur dengan laju $v_0$ tanpa berputar. Koefisien gesek kinetisnya $\mu$. Berapa lajunya saat mulai menggelinding tanpa slip, dan sejauh apa bola itu sudah meluncur? ¦ **From sliding to rolling.** A bowling ball (a solid sphere) is thrown so that it first slides at speed $v_0$ without spinning. The coefficient of kinetic friction is $\mu$. How fast is it when it starts to roll without slipping, and how far has it slid?
. **Dua akibat gesekan.** Gesekan $\mu Mg$ memperlambat pusatnya: $v=v_0-\mu gt$. Gesekan yang sama memutar bola: $\alpha=\frac{\mu MgR}{\frac25MR^2}$, jadi $R\omega=\frac52\mu gt$. ¦ **Two effects of friction.** Friction $\mu Mg$ slows the centre: $v=v_0-\mu gt$. The same friction spins the ball: $\alpha=\frac{\mu MgR}{\frac25MR^2}$, so $R\omega=\frac52\mu gt$.
. **Saat mulai menggelinding.** $v=R\omega$ terjadi pada $t=\frac{2v_0}{7\mu g}$. Lajunya $v=v_0-\frac27v_0=\frac57v_0$, tidak bergantung pada $\mu$. ¦ **When rolling starts.** $v=R\omega$ happens at $t=\frac{2v_0}{7\mu g}$. The speed is $v=v_0-\frac27v_0=\frac57v_0$, independent of $\mu$.
. **Jarak meluncur.** Laju rata-ratanya $\frac12\left(1+\frac57\right)v_0=\frac67v_0$. Dikali waktunya: $\frac{12v_0^2}{49\mu g}$. ¦ **Sliding distance.** The average speed is $\frac12\left(1+\frac57\right)v_0=\frac67v_0$. Times the time: $\frac{12v_0^2}{49\mu g}$.
}
{ **Titik gantung terbaik.** Di mana sebuah batang sepanjang $L$ harus digantung supaya periode ayunan kecilnya paling pendek? Kenapa titik itu cocok untuk jam yang teliti? ¦ **The best pivot.** Where should a rod of length $L$ be hung so that its period for small swings is shortest? Why is that point suitable for an accurate clock?
. **Periodenya.** Tulis $I_{pm}=Mk^2$, dengan $k=\frac L{\sqrt{12}}$ untuk batang. Kalau titik gantungnya berjarak $d$ dari pusat massa, $T=2\pi\sqrt{\frac{k^2+d^2}{gd}}$. ¦ **The period.** Write $I_{cm}=Mk^2$, with $k=\frac L{\sqrt{12}}$ for a rod. If the pivot is a distance $d$ from the centre of mass, $T=2\pi\sqrt{\frac{k^2+d^2}{gd}}$.
. **Nilai terkecil.** $\frac{k^2+d^2}d=\frac{k^2}d+d$ paling kecil kalau turunannya $1-\frac{k^2}{d^2}$ nol, yaitu di $d=k=\frac L{\sqrt{12}}\approx0.29L$. Periodenya di sana $T=2\pi\sqrt{\frac{2k}g}$. ¦ **Smallest value.** $\frac{k^2+d^2}d=\frac{k^2}d+d$ is smallest where its derivative $1-\frac{k^2}{d^2}$ is zero, at $d=k=\frac L{\sqrt{12}}\approx0.29L$. The period there is $T=2\pi\sqrt{\frac{2k}g}$.
. **Untuk jam.** Di titik minimum $\frac{dT}{dd}=0$. Kalau titik gantungnya bergeser sedikit, misalnya karena aus, periodenya hampir tidak berubah. ¦ **For a clock.** At the minimum $\frac{dT}{dd}=0$. If the pivot shifts a little, for example through wear, the period hardly changes.
}
{ **Cerobong yang roboh.** Sebuah cerobong tinggi setinggi $L$ roboh dengan berputar di kakinya. Anggap cerobong itu batang yang seragam. Tunjukkan bahwa ujungnya bisa jatuh lebih cepat daripada benda yang jatuh bebas, dan jelaskan kenapa cerobong biasanya patah sebelum sampai di tanah. ¦ **A falling chimney.** A tall chimney of height $L$ falls by turning about its foot. Treat it as a uniform rod. Show that its tip can fall faster than a freely falling body, and explain why chimneys usually break before they reach the ground.
. **Percepatan ujungnya.** Dengan $\theta$ sudut dari arah tegak, $\frac13ML^2\alpha=Mg\frac L2\sin\theta$. Percepatan ujung yang menyinggung lingkarannya adalah $L\alpha=\frac32g\sin\theta$. ¦ **Acceleration of the tip.** With $\theta$ the angle from the vertical, $\frac13ML^2\alpha=Mg\frac L2\sin\theta$. The acceleration of the tip along its circle is $L\alpha=\frac32g\sin\theta$.
. **Komponen tegaknya.** $\frac32g\sin^2\theta$ lebih besar dari $g$ kalau $\sin\theta>\sqrt{\frac23}$, yaitu mulai $\theta=54.7°$. $\blacksquare$ ¦ **Its vertical part.** $\frac32g\sin^2\theta$ exceeds $g$ when $\sin\theta>\sqrt{\frac23}$, from $\theta=54.7°$ on. $\blacksquare$
. **Kenapa patah.** Gravitasi sendiri hanya memberi percepatan $g$. Selebihnya harus diberikan bagian bawah cerobong, yang menarik bagian atasnya. Batu bata lemah terhadap tekukan seperti itu. ¦ **Why it breaks.** Gravity by itself gives only an acceleration $g$. The rest must come from the lower part of the chimney, which pulls the upper part along. Brickwork is weak against such bending.
}
? Sebuah bola pejal, cakram, dan cincin dilepas bersamaan dari keadaan diam dan menggelinding menuruni lereng yang sama. Bagaimana urutan tibanya? ¦ A solid sphere, a disc and a ring are released together from rest and roll down the same slope. In what order do they arrive?
+ Bola, lalu cakram, lalu cincin ¦ Sphere, then disc, then ring
- Cincin, lalu cakram, lalu bola ¦ Ring, then disc, then sphere
- Yang paling berat tiba lebih dulu ¦ The heaviest arrives first
- Semuanya tiba bersamaan ¦ All arrive together
^ $a=\frac{g\sin\theta}{1+\beta}$ paling besar untuk $\beta$ terkecil: $\frac25$ untuk bola, $\frac12$ untuk cakram, 1 untuk cincin. ¦ $a=\frac{g\sin\theta}{1+\beta}$ is largest for the smallest $\beta$: $\frac25$ for the sphere, $\frac12$ for the disc, 1 for the ring.
? Berapa momen inersia cakram bermassa $M$ dan berjari-jari $R$ terhadap sumbu yang tegak lurus cakram dan lewat tepinya? ¦ What is the moment of inertia of a disc of mass $M$ and radius $R$ about an axis perpendicular to it through its rim?
+ $\frac32MR^2$
- $\frac12MR^2$
- $MR^2$
- $\frac54MR^2$
^ Dengan teorema sumbu sejajar dan $d=R$: $\frac12MR^2+MR^2$. ¦ By the parallel-axis theorem with $d=R$: $\frac12MR^2+MR^2$.
? Sebuah silinder pejal menggelinding tanpa slip dengan laju 2 m/s. Berapa bagian energi kinetiknya yang berupa energi putar? ¦ A solid cylinder rolls without slipping at 2 m/s. What fraction of its kinetic energy is rotational?
+ $\frac13$
- $\frac12$
- $\frac14$
- $\frac23$
^ Bagiannya $\frac{\beta}{1+\beta}$ dengan $\beta=\frac12$. Lajunya tidak ikut menentukan. ¦ The fraction is $\frac{\beta}{1+\beta}$ with $\beta=\frac12$. The speed plays no part.
? Sebuah roda menggelinding tanpa slip dan pusatnya berlaju $v$. Berapa laju titik roda yang sedang menyentuh tanah? ¦ A wheel rolls without slipping and its centre moves at $v$. What is the speed of the point of the wheel that is touching the ground?
+ 0
- $v$
- $2v$
- $\omega R$ ke depan ¦ $\omega R$ forwards
^ Gerak maju $v$ dan gerak putar $\omega R$ ke belakang saling menghapus di titik itu. ¦ The forward motion $v$ and the backward motion $\omega R$ of the rotation cancel at that point.
? Torsi tetap 6 N·m bekerja pada roda dengan $I=2$ kg·m² yang mula-mula diam. Berapa kecepatan sudutnya setelah 4 s? ¦ A constant torque of 6 N·m acts on a wheel with $I=2$ kg·m² that is at rest at first. What is its angular velocity after 4 s?
+ 12 rad/s
- 3 rad/s
- 48 rad/s
- 24 rad/s
^ $\alpha=\frac\tau I=3$ rad/s², jadi $\omega=3\cdot4=12$ rad/s. ¦ $\alpha=\frac\tau I=3$ rad/s², so $\omega=3\cdot4=12$ rad/s.
? Semua ukuran sebuah benda dijadikan dua kali lipat, dan bahannya tetap sama. Menjadi berapa kali momen inersianya? ¦ Every dimension of a body is doubled while the material stays the same. By what factor does its moment of inertia grow?
+ 32 kali ¦ 32 times
- 8 kali ¦ 8 times
- 4 kali ¦ 4 times
- 16 kali ¦ 16 times
^ Massanya menjadi $2^3$ kali dan kuadrat jaraknya $2^2$ kali, bersama $2^5=32$. ¦ The mass grows by $2^3$ and the squared distances by $2^2$, together $2^5=32$.
`),

lesson('fi-sudut', 'fi-putar', 'Momentum sudut ¦ Angular momentum', 'Bab ini menjelaskan momentum sudut, kapan nilainya kekal, dan kenapa giroskop yang berputar tidak jatuh. ¦ This chapter explains angular momentum, when it is conserved, and why a spinning gyroscope does not fall over.', String.raw`
. Penari es yang berputar dengan tangan terentang berputar jauh lebih cepat begitu kedua tangannya dilipat ke badan. Tidak ada yang mendorongnya. Energi putarnya bahkan bertambah. Jadi pasti ada besaran lain yang tetap selama gerakan itu. Besaran itu momentum sudut, dan kekekalannya adalah hukum kekekalan ketiga di mekanika, setelah momentum dan energi. ¦ A figure skater spinning with outstretched arms spins much faster once the arms are pulled in. Nobody pushes. The rotational energy even grows. So some other quantity must stay constant during the motion. That quantity is angular momentum, and its conservation is the third conservation law of mechanics, after momentum and energy.
# Definisi ¦ Definition
. Untuk menuliskan arah putaran kita memakai [hasil kali silang](#/math/lessons/mv-vektor) $\vec a\times\vec b$. Hasilnya vektor yang tegak lurus dengan $\vec a$ dan $\vec b$, besarnya $ab\sin\varphi$ dengan $\varphi$ sudut antara keduanya. Hasil kali silang dua vektor yang sejajar nol. ¦ To write the direction of a rotation we use the [cross product](#/math/lessons/mv-vektor) $\vec a\times\vec b$. The result is a vector perpendicular to $\vec a$ and $\vec b$, of size $ab\sin\varphi$ with $\varphi$ the angle between them. The cross product of two parallel vectors is zero.
: Momentum sudut $\vec L$ ¦ Angular momentum $\vec L$ :: $\vec L=\vec r\times\vec p$ untuk sebuah titik massa dengan momentum $\vec p$, dan $\vec r$ posisinya dihitung dari titik acuan $O$. Satuannya kg·m²/s. ¦ $\vec L=\vec r\times\vec p$ for a point mass with momentum $\vec p$, where $\vec r$ is its position measured from a reference point $O$. Its unit is kg·m²/s.
: Torsi sebagai vektor ¦ Torque as a vector :: $\vec\tau=\vec r\times\vec F$, dihitung terhadap titik $O$ yang sama. ¦ $\vec\tau=\vec r\times\vec F$, taken about the same point $O$.
. Momentum sudut selalu dihitung terhadap sebuah titik, jadi titik itu harus disebut. Benda yang bergerak **lurus** pun memilikinya. Besarnya $mv$ kali jarak tegak lurus dari $O$ ke garis lintasannya. ¦ Angular momentum is always taken about a point, so that point must be named. Even a body moving in a **straight** line has it. Its size is $mv$ times the perpendicular distance from $O$ to the line of motion.
. Untuk benda tegar yang berputar pada sumbu simetrinya jumlah semua potongannya memberi $L=I\omega$, dengan $I$ [momen inersia](#/physics/lessons/fi-rotasi). ¦ For a rigid body turning about its axis of symmetry the sum over all pieces gives $L=I\omega$, with $I$ the [moment of inertia](#/physics/lessons/fi-rotasi).
{! Momentum sudut total sebuah sistem berubah hanya oleh torsi gaya luar: $\frac{d\vec L}{dt}=\sum\vec\tau_{\text{luar}}$. ¦ The total angular momentum of a system changes only through the torque of external forces: $\frac{d\vec L}{dt}=\sum\vec\tau_{\text{ext}}$.
. **Asumsi:** $O$ adalah titik tetap di kerangka inersia, atau pusat massa sistem. Gaya dalam antara dua benda bekerja sepanjang garis yang menghubungkan keduanya. ¦ **Assumption:** $O$ is a fixed point in an inertial frame, or the centre of mass of the system. The internal force between two bodies acts along the line joining them.
. **Langkah 1: satu benda.** Pakai aturan hasil kali. Suku pertamanya nol, sebab $\vec v$ sejajar dengan $m\vec v$. ¦ **Step 1: one body.** Use the product rule. The first term is zero, because $\vec v$ is parallel to $m\vec v$.
= \frac{d}{dt}(\vec r\times\vec p)=\vec v\times m\vec v+\vec r\times\vec F=\vec r\times\vec F
. **Langkah 2: gaya dalam.** Untuk sepasang benda $i$ dan $j$ berlaku $\vec F_{ji}=-\vec F_{ij}$, jadi jumlah torsinya $(\vec r_i-\vec r_j)\times\vec F_{ij}$. Vektor $\vec r_i-\vec r_j$ sejajar dengan garis penghubung, dan gayanya juga, jadi hasilnya nol. ¦ **Step 2: internal forces.** For a pair of bodies $i$ and $j$ we have $\vec F_{ji}=-\vec F_{ij}$, so their torques add to $(\vec r_i-\vec r_j)\times\vec F_{ij}$. The vector $\vec r_i-\vec r_j$ is along the joining line, and so is the force, so the result is zero.
. **Langkah 3: jumlahkan.** Setelah dijumlahkan untuk semua benda, hanya torsi gaya luar yang tersisa. $\blacksquare$ ¦ **Step 3: add up.** After adding over all bodies, only the torques of the external forces remain. $\blacksquare$
. **Artinya.** Kalau jumlah torsi luarnya nol, momentum sudut kekal. Untuk penari es torsi luarnya hampir nol, jadi $I\omega$ tetap. Saat $I$ mengecil, $\omega$ membesar. ¦ **What it means.** If the external torques add to zero, angular momentum is conserved. For the skater the external torque is almost zero, so $I\omega$ is constant. As $I$ shrinks, $\omega$ grows.
. **Batas berlakunya:** kalau $O$ sebuah titik yang dipercepat dan bukan pusat massa, muncul suku tambahan. Pilihan yang aman adalah titik yang tetap atau pusat massa. ¦ **Where it stops:** if $O$ is an accelerated point other than the centre of mass, an extra term appears. The safe choices are a fixed point or the centre of mass.
}
{! Momentum sudut sebuah sistem terbagi menjadi bagian orbit dan bagian putaran: $\vec L_O=\vec R\times M\vec V+\vec L_{pm}$. ¦ The angular momentum of a system splits into an orbital and a spin part: $\vec L_O=\vec R\times M\vec V+\vec L_{cm}$.
. **Asumsi:** $\vec R$ dan $\vec V$ adalah posisi dan kecepatan pusat massa, $M$ massa totalnya, dan $\vec L_{pm}$ dihitung di kerangka pusat massa. ¦ **Assumption:** $\vec R$ and $\vec V$ are the position and velocity of the centre of mass, $M$ is the total mass, and $\vec L_{cm}$ is computed in the frame of the centre of mass.
. **Langkah 1: pisahkan.** Tulis $\vec r_i=\vec R+\vec r_i'$ dan $\vec v_i=\vec V+\vec v_i'$. Besaran beraksen dihitung dari pusat massa. ¦ **Step 1: split.** Write $\vec r_i=\vec R+\vec r_i'$ and $\vec v_i=\vec V+\vec v_i'$. The primed quantities are measured from the centre of mass.
. **Langkah 2: jabarkan $\sum m_i\vec r_i\times\vec v_i$.** Muncul empat suku. Dua suku silangnya memuat $\sum m_i\vec r_i'$ atau $\sum m_i\vec v_i'$, yang keduanya nol menurut definisi pusat massa. Dua suku lainnya adalah ruas kanan rumusnya. $\blacksquare$ ¦ **Step 2: expand $\sum m_i\vec r_i\times\vec v_i$.** Four terms appear. The two cross terms contain $\sum m_i\vec r_i'$ or $\sum m_i\vec v_i'$, both zero by the definition of the centre of mass. The other two are the right-hand side of the formula. $\blacksquare$
. **Contoh.** Bola pejal yang menggelinding dengan laju $V$, terhadap sebuah titik di tanah: $MVR$ dari orbit ditambah $\frac25MR^2\cdot\frac VR=\frac25MVR$ dari putaran. ¦ **Example.** A solid ball rolling at speed $V$, about a point on the ground: $MVR$ from the orbital part plus $\frac25MR^2\cdot\frac VR=\frac25MVR$ from the spin.
. **Batas berlakunya:** pemisahan yang sebersih ini hanya terjadi untuk pusat massa. Kalau dipilih titik lain, suku silangnya tidak hilang. ¦ **Where it stops:** the split is this clean only for the centre of mass. With another point the cross terms do not vanish.
}
# Kalau torsi luarnya nol ¦ When the external torque is zero
{= Seorang anak 30 kg berlari 3 m/s menyinggung tepi komidi putar yang diam, lalu melompat naik ke tepinya. Komidi putar itu cakram 100 kg berjari-jari 2 m dengan poros licin. Berapa kecepatan putarnya? Berapa jadinya setelah anak itu berjalan ke tengah? ¦ A 30 kg child runs at 3 m/s along the edge of a merry-go-round at rest and jumps onto its edge. The merry-go-round is a 100 kg disc of radius 2 m on a smooth axle. What is its angular velocity? What does it become after the child walks to the centre?
. **Diketahui:** $m=30$ kg, $v=3$ m/s, $M=100$ kg, dan $R=2$ m. Anak itu dianggap sebagai titik massa. ¦ **Given:** $m=30$ kg, $v=3$ m/s, $M=100$ kg, and $R=2$ m. The child is treated as a point mass.
. **Yang kekal.** Gaya dari poros tidak punya torsi terhadap porosnya sendiri, jadi momentum sudut kekal: $L=mvR=30\cdot3\cdot2=180$ kg·m²/s. ¦ **What is conserved.** The force from the axle has no torque about the axle itself, so angular momentum is conserved: $L=mvR=30\cdot3\cdot2=180$ kg·m²/s.
. **Di tepi.** $I=\frac12\cdot100\cdot4+30\cdot4=320$ kg·m², jadi $\omega=\frac{180}{320}=0.563$ rad/s. ¦ **At the edge.** $I=\frac12\cdot100\cdot4+30\cdot4=320$ kg·m², so $\omega=\frac{180}{320}=0.563$ rad/s.
. **Di tengah.** Sumbangan anak itu pada $I$ menjadi nol, jadi $I=200$ kg·m² dan $\omega=0.9$ rad/s. ¦ **At the centre.** The child's share of $I$ becomes zero, so $I=200$ kg·m² and $\omega=0.9$ rad/s.
. **Energinya.** Mula-mula 135 J. Setelah melompat naik tinggal 50.6 J, sebab lompatan itu sebuah tumbukan tak lenting. Setelah berjalan ke tengah energinya **naik** menjadi 81 J. Tambahan itu kerja otot kaki, yang harus melawan gaya sentrifugal. ¦ **The energy.** At first 135 J. After the jump only 50.6 J is left, because the jump is an inelastic collision. After the walk to the centre the energy has **risen** to 81 J. The extra is work done by the leg muscles, which must push against the centrifugal force.
}
. Contoh yang lebih besar adalah planet. Gaya gravitasi matahari selalu mengarah ke matahari, jadi sejajar dengan $\vec r$, dan torsinya terhadap matahari nol. Karena itu $L=mr^2\dot\theta$ tetap. Planet bergerak lebih cepat saat dekat matahari. Ini hukum Kepler yang kedua. ¦ A larger example is a planet. The Sun's gravity always points to the Sun, so it is parallel to $\vec r$, and its torque about the Sun is zero. So $L=mr^2\dot\theta$ is constant. A planet moves faster when it is near the Sun. This is Kepler's second law.
. Kekekalan ini juga berguna untuk menguji simulasi. Program berikut menghitung 20 putaran sebuah orbit dengan dua cara. Metode Euler memakai kecepatan dan gaya di awal setiap langkah. Metode leapfrog mengubah kecepatan setengah langkah, lalu posisi satu langkah, lalu kecepatan setengah langkah lagi. ¦ This conservation law is also useful for testing a simulation. The following program computes 20 turns of an orbit in two ways. Euler's method uses the velocity and force at the start of each step. The leapfrog method changes the velocity by half a step, then the position by a full step, then the velocity by another half step.
$ orbit.py
> orbit
. Dengan metode Euler energi dan momentum sudutnya bertambah tanpa sebab fisis, dan orbitnya melebar. Leapfrog menjaga momentum sudut dengan tepat, dan galat energinya tidak menumpuk, padahal jumlah hitungannya hampir sama. ¦ With Euler's method the energy and angular momentum grow without any physical cause, and the orbit widens. Leapfrog keeps the angular momentum exactly, and its energy error does not pile up, although the amount of computation is almost the same.
# Giroskop ¦ The gyroscope
. Roda yang porosnya ditopang di satu ujung akan jatuh kalau rodanya diam. Kalau rodanya berputar cepat, porosnya tetap mendatar dan berputar pelan mengelilingi penopangnya. Gerakan pelan ini disebut **presesi**. ¦ A wheel whose axle is held at one end falls over if the wheel is not spinning. If it spins fast, the axle stays horizontal and turns slowly round its support. This slow motion is called **precession**.
. Penjelasannya ada di arah vektor. Momentum sudut $\vec L$ mengarah sepanjang poros. Torsi berat mendatar dan tegak lurus dengan poros. Dalam waktu $dt$ perubahan $d\vec L=\vec\tau\,dt$ jadi tegak lurus dengan $\vec L$. Vektornya berbelok tanpa bertambah panjang. ¦ The explanation lies in the directions of the vectors. The angular momentum $\vec L$ points along the axle. The torque of the weight is horizontal and perpendicular to the axle. In a time $dt$ the change $d\vec L=\vec\tau\,dt$ is therefore perpendicular to $\vec L$. The vector turns without growing longer.
{= Sebuah roda pejal berjari-jari 10 cm berputar dengan 300 rad/s. Porosnya mendatar dan ditopang 15 cm dari pusat roda. Seberapa cepat presesinya? ¦ A solid wheel of radius 10 cm spins at 300 rad/s. Its axle is horizontal and is supported 15 cm from the centre of the wheel. How fast does it precess?
. **Diketahui:** $R=0.10$ m, $\omega=300$ rad/s, dan $d=0.15$ m. Rodanya cakram, jadi $I=\frac12mR^2$. ¦ **Given:** $R=0.10$ m, $\omega=300$ rad/s, and $d=0.15$ m. The wheel is a disc, so $I=\frac12mR^2$.
. **Rumus umum.** Kalau $\vec L$ berputar dengan kecepatan sudut presesi $\Omega$, ujungnya bergerak dengan $\Omega L$ per sekon. Nilai ini harus sama dengan torsinya: $\Omega L=mgd$. ¦ **General formula.** If $\vec L$ turns with the angular velocity of precession $\Omega$, its tip moves by $\Omega L$ per second. This must equal the torque: $\Omega L=mgd$.
= \Omega=\frac{mgd}{I\omega}=\frac{9.8\cdot0.15}{\frac12\cdot0.01\cdot300}=0.98\ \text{rad/s}
. **Artinya.** Satu putaran presesi memakan waktu 6.4 s. Makin cepat rodanya berputar, makin lambat presesinya. ¦ **What it means.** One turn of precession takes 6.4 s. The faster the wheel spins, the slower it precesses.
. **Batas berlakunya.** Rumus ini mengabaikan momentum sudut dari gerakan presesi itu sendiri, jadi berlaku untuk $\Omega\ll\omega$. ¦ **Where it stops.** The formula neglects the angular momentum of the precession itself, so it holds for $\Omega\ll\omega$.
}
# Ringkasan ¦ Summary
| Hasil ¦ Result | Rumus ¦ Formula | Syarat ¦ Condition |
| Momentum sudut titik massa ¦ Angular momentum of a point mass | $\vec L=\vec r\times\vec p$ | sebutkan titik acuannya ¦ name the reference point |
| Benda tegar ¦ Rigid body | $L=I\omega$ | berputar pada sumbu simetri ¦ turning about an axis of symmetry |
| Hukum gerak ¦ Law of motion | $\dot{\vec L}=\sum\vec\tau_{\text{luar}}$ ¦ $\dot{\vec L}=\sum\vec\tau_{\text{ext}}$ | titik tetap atau pusat massa ¦ a fixed point or the centre of mass |
| Presesi ¦ Precession | $\Omega=\frac{mgd}{I\omega}$ | $\Omega\ll\omega$ |
# Tantangan ¦ Challenges
{ **Tali yang ditarik.** Sebuah keping bermassa $m$ bergerak melingkar di meja licin, di ujung tali yang lewat lubang di tengah meja. Talinya ditarik perlahan dari bawah, sehingga jari-jarinya mengecil dari $r_1$ ke $r_2$. Buktikan bahwa kerja tarikan sama dengan kenaikan energi kinetik. ¦ **A string being pulled.** A puck of mass $m$ circles on a smooth table at the end of a string that passes through a hole in the middle of the table. The string is pulled slowly from below, so that the radius shrinks from $r_1$ to $r_2$. Prove that the work of the pull equals the gain in kinetic energy.
. **Yang kekal.** Tegangan tali selalu mengarah ke lubang, jadi torsinya terhadap lubang nol dan $L=mvr$ tetap. Energi kinetiknya $K=\frac12mv^2=\frac{L^2}{2mr^2}$. ¦ **What is conserved.** The tension always points to the hole, so its torque about the hole is zero and $L=mvr$ is constant. The kinetic energy is $K=\frac12mv^2=\frac{L^2}{2mr^2}$.
. **Kerjanya.** Talinya ditarik perlahan, jadi di setiap saat tegangannya hampir sama dengan gaya untuk gerak melingkar, $T=\frac{mv^2}r=\frac{L^2}{mr^3}$. Maka $W=\int_{r_2}^{r_1}\frac{L^2}{mr^3}\,dr=\frac{L^2}{2m}\left(\frac1{r_2^2}-\frac1{r_1^2}\right)=\Delta K$. $\blacksquare$ ¦ **The work.** The string is pulled slowly, so at every moment the tension almost equals the force for circular motion, $T=\frac{mv^2}r=\frac{L^2}{mr^3}$. Hence $W=\int_{r_2}^{r_1}\frac{L^2}{mr^3}\,dr=\frac{L^2}{2m}\left(\frac1{r_2^2}-\frac1{r_1^2}\right)=\Delta K$. $\blacksquare$
}
{ **Titik pukul terbaik.** Anggap pemukul bisbol sebuah batang seragam sepanjang $L$ dan bermassa $M$ yang dipegang di ujungnya. Di titik mana bola harus mengenai pemukul supaya pegangannya tidak tersentak? ¦ **The best point of impact.** Treat a baseball bat as a uniform rod of length $L$ and mass $M$ held at its end. Where should the ball strike the bat so that the grip does not jerk?
. **Akibat pukulan.** Bola memberi impuls $J$ di jarak $x$ dari pegangan. Pusat massa mendapat kecepatan $V=\frac JM$. Terhadap pusat massa impuls itu punya lengan $x-\frac L2$, jadi putarannya $\omega=\frac{J(x-L/2)}{ML^2/12}$. ¦ **Effect of the blow.** The ball gives an impulse $J$ at distance $x$ from the grip. The centre of mass gains velocity $V=\frac JM$. About the centre of mass the impulse has the lever arm $x-\frac L2$, so the rotation is $\omega=\frac{J(x-L/2)}{ML^2/12}$.
. **Gerak pegangan.** Pegangan berjarak $\frac L2$ di sisi lain pusat massa, jadi kecepatannya $V-\omega\frac L2$. Nilainya nol kalau $1=\frac6L\left(x-\frac L2\right)$, yaitu di $x=\frac23L$. ¦ **Motion of the grip.** The grip is $\frac L2$ on the other side of the centre of mass, so its velocity is $V-\omega\frac L2$. It is zero when $1=\frac6L\left(x-\frac L2\right)$, that is, at $x=\frac23L$.
}
{ **Kopling dua cakram.** Dua cakram terpasang pada poros yang sama. Cakram dengan momen inersia $I_1$ berputar dengan $\omega$, dan cakram dengan $I_2$ diam. Keduanya ditekan satu sama lain sampai berputar bersama. Berapa energi yang hilang, dan kenapa nilainya tidak bergantung pada gesekan di antaranya? ¦ **A clutch with two discs.** Two discs sit on the same axle. The disc with moment of inertia $I_1$ spins at $\omega$, and the one with $I_2$ is at rest. They are pressed together until they turn as one. How much energy is lost, and why does it not depend on the friction between them?
. **Keadaan akhir.** Gesekan antara kedua cakram adalah gaya dalam, jadi momentum sudut kekal: $\omega'=\frac{I_1\omega}{I_1+I_2}$. ¦ **Final state.** The friction between the discs is an internal force, so angular momentum is conserved: $\omega'=\frac{I_1\omega}{I_1+I_2}$.
. **Energi yang hilang.** $\frac12I_1\omega^2-\frac12(I_1+I_2)\omega'^2=\frac12\frac{I_1I_2}{I_1+I_2}\omega^2$. Bentuknya sama dengan [tumbukan](#/physics/lessons/fi-tumbukan) yang tak lenting sama sekali, dengan massa tereduksi. ¦ **Energy lost.** $\frac12I_1\omega^2-\frac12(I_1+I_2)\omega'^2=\frac12\frac{I_1I_2}{I_1+I_2}\omega^2$. This has the same form as a perfectly inelastic [collision](#/physics/lessons/fi-tumbukan), with the reduced mass.
. **Peran gesekan.** Keadaan akhirnya sudah ditentukan oleh momentum sudut, jadi gesekan hanya menentukan berapa **lama** prosesnya. Dua kapasitor yang disambungkan lewat resistor kehilangan energi dengan rumus yang bentuknya sama. ¦ **The role of friction.** The final state is already fixed by angular momentum, so friction only decides how **long** the process takes. Two capacitors joined through a resistor lose energy by a formula of the same form.
}
? Seorang penari es memperkecil momen inersianya menjadi setengah dengan melipat tangan. Apa yang terjadi dengan energi putarnya? ¦ A skater halves their moment of inertia by pulling in the arms. What happens to the rotational energy?
+ Menjadi dua kali lipat ¦ It doubles
- Tetap sama ¦ It stays the same
- Menjadi setengah ¦ It halves
- Menjadi empat kali lipat ¦ It becomes four times as large
^ Energinya $\frac12I\omega^2=\frac{L^2}{2I}$, dan $L$ tetap. ¦ The energy is $\frac12I\omega^2=\frac{L^2}{2I}$, and $L$ is constant.
? Mobil 1000 kg melaju 20 m/s di jalan lurus yang berjarak 5 m dari tempatmu berdiri. Berapa momentum sudutnya terhadap kamu? ¦ A 1000 kg car travels at 20 m/s along a straight road that passes 5 m from where you stand. What is its angular momentum about you?
+ $10^5$ kg·m²/s, dan nilainya tetap ¦ $10^5$ kg·m²/s, and it stays constant
- 0, sebab geraknya lurus ¦ 0, because the motion is straight
- Nilainya bertambah saat mobil mendekat ¦ It grows as the car approaches
- $2\cdot10^4$ kg·m²/s, dan nilainya tetap ¦ $2\cdot10^4$ kg·m²/s, and it stays constant
^ $L=mv$ kali jarak tegak lurus ke jalannya: $1000\cdot20\cdot5=10^5$. ¦ $L=mv$ times the perpendicular distance to the road: $1000\cdot20\cdot5=10^5$.
? Sebuah komet berjarak 1 satuan dari matahari di titik terdekatnya dan 4 satuan di titik terjauhnya. Berapa kali lebih cepat geraknya di titik terdekat? ¦ A comet is 1 unit from the Sun at its nearest point and 4 units at its farthest. How many times faster does it move at the nearest point?
+ 4
- 2
- 16
- 1
^ Di kedua titik itu kecepatannya tegak lurus dengan $\vec r$, jadi $L=mrv$ dan $rv$ sama. ¦ At both points the velocity is perpendicular to $\vec r$, so $L=mrv$ and $rv$ is equal.
? Torsi pada giroskop yang berpresesi selalu tegak lurus dengan $\vec L$. Apa akibatnya untuk besar $L$? ¦ The torque on a precessing gyroscope is always perpendicular to $\vec L$. What does that mean for the size of $L$?
+ Besarnya tetap, hanya arahnya yang berubah ¦ Its size is constant, only its direction changes
- Besarnya terus bertambah ¦ Its size keeps growing
- Besarnya terus berkurang ¦ Its size keeps falling
- Besarnya langsung menjadi nol ¦ Its size becomes zero at once
^ Perubahan yang tegak lurus dengan sebuah vektor membelokkan vektor itu tanpa mengubah panjangnya. ¦ A change perpendicular to a vector turns it without changing its length.
? Seekor kucing dilepas dari keadaan diam dengan punggung di bawah, lalu mendarat di kakinya. Berapa momentum sudutnya selama jatuh, kalau pengaruh udara diabaikan? ¦ A cat is released from rest upside down and lands on its feet. What is its angular momentum during the fall, neglecting the air?
+ 0 sepanjang waktu ¦ 0 all the time
- Tidak nol, karena torsi gravitasi ¦ Not zero, because of the torque of gravity
- Mula-mula nol, lalu bertambah terus ¦ Zero at first, then growing steadily
- Berlawanan dengan arah putar badannya ¦ Opposite to the turn of its body
^ Berat tidak punya torsi terhadap pusat massa. Kucing itu memutar bagian depan dan belakang badannya berlawanan arah dengan momen inersia yang berbeda, sehingga jumlahnya tetap nol. ¦ The weight has no torque about the centre of mass. The cat turns the front and back of its body in opposite directions with different moments of inertia, so the sum stays zero.
? Es di kutub mencair dan airnya menyebar ke daerah khatulistiwa. Apa yang terjadi dengan panjang satu hari? ¦ Ice at the poles melts and the water spreads towards the equator. What happens to the length of a day?
+ Menjadi sedikit lebih panjang ¦ It becomes slightly longer
- Menjadi sedikit lebih pendek ¦ It becomes slightly shorter
- Tetap sama ¦ It stays the same
- Menjadi lebih panjang di kutub saja ¦ It becomes longer only at the poles
^ Massa itu pindah menjauhi sumbu putar Bumi, jadi $I$ naik dan $\omega$ turun. ¦ The mass moves away from the Earth's axis, so $I$ rises and $\omega$ falls.
`),

lesson('fi-osilasi', 'fi-putar', 'Osilasi: bebas, teredam, dipaksa ¦ Oscillations: free, damped, driven', 'Bab ini menjelaskan ayunan yang bebas, yang teredam, dan yang didorong terus-menerus, termasuk resonansi dan dua ayunan yang terhubung. ¦ This chapter explains free, damped and driven oscillations, including resonance and two coupled oscillators.', String.raw`
. Tarik beban di ujung pegas lalu lepaskan. Beban itu berayun bolak-balik, dan ayunannya makin lama makin kecil. Kalau seseorang mendorongnya secara teratur pada irama yang tepat, ayunannya justru membesar. Tiga keadaan itu dijelaskan oleh satu persamaan saja, dan persamaan yang sama berlaku untuk bandul, jembatan, bangunan saat gempa, dan [rangkaian RLC](#/circuits/lessons/orde-dua). ¦ Pull a load on the end of a spring and let go. It swings to and fro, and the swings get smaller and smaller. If someone pushes it regularly at the right rhythm, the swings grow instead. All three situations are described by a single equation, and the same equation governs pendulums, bridges, buildings in an earthquake, and [RLC circuits](#/circuits/lessons/orde-dua).
# Persamaan geraknya ¦ The equation of motion
: Osilasi ¦ Oscillation :: gerak bolak-balik di sekitar sebuah titik setimbang. ¦ motion to and fro about an equilibrium.
: Amplitudo $A$ ¦ Amplitude $A$ :: simpangan terbesar dari titik setimbang. ¦ the largest displacement from the equilibrium.
: Periode $T$ dan frekuensi sudut $\omega$ ¦ Period $T$ and angular frequency $\omega$ :: $T$ adalah waktu untuk satu ayunan penuh, dan $\omega=\frac{2\pi}T$, dalam rad/s. ¦ $T$ is the time for one full swing, and $\omega=\frac{2\pi}T$, in rad/s.
. Pada beban bermassa $m$ dengan simpangan $x$ bekerja tiga gaya: gaya pegas $-kx$, gaya hambat $-b\dot x$ yang melawan gerak, dan mungkin gaya dorong dari luar $F(t)$. $k$ adalah tetapan pegas, dan $b$ tetapan hambat dalam kg/s. Hukum Newton memberi ¦ Three forces act on a load of mass $m$ with displacement $x$: the spring force $-kx$, a drag $-b\dot x$ that opposes the motion, and perhaps a driving force from outside $F(t)$. $k$ is the spring constant, and $b$ the drag constant in kg/s. Newton's law gives
= m\ddot x+b\dot x+kx=F(t)
. Bagi dengan $m$, dan beri nama pada dua gabungan yang muncul. ¦ Divide by $m$, and give names to the two combinations that appear.
= \ddot x+\gamma\dot x+\omega_0^2x=\frac{F(t)}m,\qquad\gamma=\frac bm,\quad\omega_0=\sqrt{\frac km}
: Frekuensi alami $\omega_0$ ¦ Natural frequency $\omega_0$ :: frekuensi sudut ayunan kalau tidak ada hambatan dan tidak ada gaya dorong. ¦ the angular frequency of the oscillation when there is no drag and no driving force.
: Tetapan redaman $\gamma$ ¦ Damping constant $\gamma$ :: ukuran kuatnya hambatan, dalam 1/s. ¦ a measure of the strength of the drag, in 1/s.
. Persamaan untuk rangkaian RLC seri punya bentuk yang persis sama. Muatan $q$ di kapasitor mengambil tempat simpangan. Semua hasil di bab ini bisa dipakai di sana dengan mengganti hurufnya menurut tabel ini. ¦ The equation of a series RLC circuit has exactly the same form. The charge $q$ on the capacitor takes the place of the displacement. All results of this chapter can be used there by changing letters according to this table.
| Mekanik ¦ Mechanical | RLC seri ¦ Series RLC |
| simpangan $x$, kecepatan $v$ ¦ displacement $x$, velocity $v$ | muatan $q$, arus $i$ ¦ charge $q$, current $i$ |
| massa $m$ ¦ mass $m$ | induktansi $L$ ¦ inductance $L$ |
| tetapan hambat $b$ ¦ drag constant $b$ | hambatan $R$ ¦ resistance $R$ |
| tetapan pegas $k$ ¦ spring constant $k$ | $\frac1C$, $C$ kapasitansi ¦ $\frac1C$, $C$ the capacitance |
| gaya dorong $F$ ¦ driving force $F$ | tegangan sumber $v_s$ ¦ source voltage $v_s$ |
| $\frac12mv^2$ dan $\frac12kx^2$ ¦ $\frac12mv^2$ and $\frac12kx^2$ | $\frac12Li^2$ dan $\frac{q^2}{2C}$ ¦ $\frac12Li^2$ and $\frac{q^2}{2C}$ |
# Bebas dan teredam ¦ Free and damped
. Mula-mula ambil $F=0$. Tanpa hambatan solusinya $x=A\cos(\omega_0t+\varphi)$, dengan $A$ dan $\varphi$ ditentukan oleh keadaan awal. Dengan hambatan ada tiga kemungkinan. ¦ First take $F=0$. Without drag the solution is $x=A\cos(\omega_0t+\varphi)$, with $A$ and $\varphi$ set by the initial state. With drag there are three possibilities.
{! Tanpa gaya dorong ada tepat tiga rezim: untuk $\gamma<2\omega_0$ benda berayun, untuk $\gamma=2\omega_0$ redamannya kritis, dan untuk $\gamma>2\omega_0$ benda merayap kembali tanpa berayun. ¦ Without a driving force there are exactly three regimes: for $\gamma<2\omega_0$ the body oscillates, for $\gamma=2\omega_0$ the damping is critical, and for $\gamma>2\omega_0$ the body creeps back without oscillating.
. **Asumsi:** gaya hambatnya sebanding dengan kecepatan, dan $\gamma$ dan $\omega_0$ positif. ¦ **Assumption:** the drag is proportional to the velocity, and $\gamma$ and $\omega_0$ are positive.
. **Langkah 1: keluarkan peluruhannya.** Tulis $x=e^{-\gamma t/2}u$. Setelah dimasukkan, semua suku dengan $\dot u$ saling menghapus. ¦ **Step 1: take out the decay.** Write $x=e^{-\gamma t/2}u$. After inserting it, all terms with $\dot u$ cancel.
= \ddot u+\left(\omega_0^2-\frac{\gamma^2}4\right)u=0
. **Langkah 2: lihat tanda kurungnya.** Kalau positif, $u$ adalah campuran $\cos\omega_dt$ dan $\sin\omega_dt$ dengan $\omega_d=\sqrt{\omega_0^2-\frac{\gamma^2}4}$. Benda berayun, dan amplitudonya mengecil seperti $e^{-\gamma t/2}$. ¦ **Step 2: look at the sign of the bracket.** If it is positive, $u$ is a mixture of $\cos\omega_dt$ and $\sin\omega_dt$ with $\omega_d=\sqrt{\omega_0^2-\frac{\gamma^2}4}$. The body oscillates, and its amplitude shrinks as $e^{-\gamma t/2}$.
. **Langkah 3: dua kemungkinan lain.** Kalau nol, $\ddot u=0$ memberi $u=a+ct$, dengan $a$ dan $c$ dua tetapan. Kalau negatif, $u$ campuran $\cosh$ dan $\sinh$, yang paling banyak melewati nol satu kali. $\blacksquare$ ¦ **Step 3: the other two possibilities.** If it is zero, $\ddot u=0$ gives $u=a+ct$, with $a$ and $c$ two constants. If it is negative, $u$ is a mixture of $\cosh$ and $\sinh$, which crosses zero at most once. $\blacksquare$
. **Artinya.** Redaman kritis membuat benda kembali ke titik setimbang paling cepat tanpa berayun. Pintu yang menutup sendiri dibuat mendekati keadaan ini. ¦ **What it means.** Critical damping brings a body back to equilibrium fastest without oscillation. Self-closing doors are made close to this case.
. **Batas berlakunya:** gesekan kering di lantai besarnya tetap, $\mu mg$, dan tidak sebanding dengan kecepatan. Amplitudonya lalu turun secara **linear**, sebanyak $\frac{4\mu mg}k$ tiap periode, dan bendanya berhenti sama sekali. ¦ **Where it stops:** dry friction on a floor has a constant size, $\mu mg$, and is not proportional to the velocity. The amplitude then falls **linearly**, by $\frac{4\mu mg}k$ per period, and the body stops completely.
}
& fi-osilasi Benda dilepas dari $x=1$ dengan $\omega_0=1$. Pada $\gamma=2$ redamannya kritis: benda paling cepat kembali tanpa melewati nol. ¦ A body is released from $x=1$ with $\omega_0=1$. At $\gamma=2$ the damping is critical: the body returns fastest without crossing zero.
. Seberapa lama sebuah ayunan bertahan dinyatakan dengan satu bilangan tanpa satuan. ¦ How long an oscillation lasts is expressed by a single number without a unit.
: Faktor kualitas $Q$ ¦ Quality factor $Q$ :: $Q=\frac{\omega_0}\gamma$. Nilai yang besar berarti redaman yang lemah. ¦ $Q=\frac{\omega_0}\gamma$. A large value means weak damping.
. Energi sebanding dengan kuadrat amplitudo, jadi meluruh seperti $e^{-\gamma t}$. Setelah waktu $\frac1\gamma=\frac Q{\omega_0}$ energinya tinggal $e^{-1}=37\%$. Untuk setiap radian ayunan yang hilang adalah bagian $\frac1Q$ dari energinya. Peredam kejut mobil punya $Q$ kira-kira 0.5, garpu tala 1000, dan kristal kuarsa di jam $10^5$. ¦ The energy is proportional to the square of the amplitude, so it decays as $e^{-\gamma t}$. After a time $\frac1\gamma=\frac Q{\omega_0}$ only $e^{-1}=37\%$ of it is left. Per radian of oscillation a fraction $\frac1Q$ of the energy is lost. A car's damper has $Q$ of about 0.5, a tuning fork 1000, and the quartz crystal in a watch $10^5$.
{= Sebuah beban $m=0.5$ kg tergantung di pegas $k=50$ N/m dengan tetapan hambat $b=1$ kg/s. Rezim mana yang berlaku, dan berapa sisa amplitudonya setelah 10 ayunan? ¦ A load $m=0.5$ kg hangs on a spring $k=50$ N/m with drag constant $b=1$ kg/s. Which regime applies, and how much of the amplitude is left after 10 swings?
. **Frekuensi alami dan redaman.** $\omega_0=\sqrt{\frac{50}{0.5}}=10$ rad/s dan $\gamma=\frac1{0.5}=2$ /s. ¦ **Natural frequency and damping.** $\omega_0=\sqrt{\frac{50}{0.5}}=10$ rad/s and $\gamma=\frac1{0.5}=2$ /s.
. **Rezimnya.** $\gamma=2$ lebih kecil dari $2\omega_0=20$, jadi beban itu berayun. $Q=\frac{10}2=5$, dan $\omega_d=\sqrt{100-1}=9.95$ rad/s. ¦ **The regime.** $\gamma=2$ is smaller than $2\omega_0=20$, so the load oscillates. $Q=\frac{10}2=5$, and $\omega_d=\sqrt{100-1}=9.95$ rad/s.
. **Setelah 10 ayunan.** Waktunya $10\cdot\frac{2\pi}{9.95}=6.31$ s. Amplitudonya tinggal $e^{-\gamma t/2}=e^{-6.31}=0.18\%$. ¦ **After 10 swings.** The time is $10\cdot\frac{2\pi}{9.95}=6.31$ s. The amplitude left is $e^{-\gamma t/2}=e^{-6.31}=0.18\%$.
}
# Dipaksa: resonansi ¦ Driven: resonance
. Sekarang bendanya didorong terus dengan gaya $F_0\cos\omega t$. $F_0$ adalah gaya terbesarnya dan $\omega$ frekuensi sudut pendorongnya, yang kita pilih sendiri. Pada awalnya geraknya campuran ayunan bebas dan ayunan paksa. Bagian yang bebas, yang disebut **transien**, meluruh. Yang tersisa berayun dengan frekuensi pendorongnya. ¦ Now the body is pushed steadily with a force $F_0\cos\omega t$. $F_0$ is its largest value and $\omega$ the angular frequency of the drive, which we choose ourselves. At first the motion is a mixture of free and forced oscillation. The free part, called the **transient**, dies away. What remains oscillates at the frequency of the drive.
. Untuk menghitungnya kita memakai [bilangan kompleks dan fasor](#/math/lessons/pd-fasor): $\cos\omega t$ adalah bagian nyata dari $e^{i\omega t}$, dan menurunkan $e^{i\omega t}$ terhadap waktu sama dengan mengalikannya dengan $i\omega$. ¦ To compute it we use [complex numbers and phasors](#/math/lessons/pd-fasor): $\cos\omega t$ is the real part of $e^{i\omega t}$, and differentiating $e^{i\omega t}$ with respect to time is the same as multiplying it by $i\omega$.
{! Untuk $F=F_0\cos\omega t$ amplitudonya setelah transien hilang adalah $A(\omega)=\frac{F_0/m}{\sqrt{(\omega_0^2-\omega^2)^2+\gamma^2\omega^2}}$. ¦ For $F=F_0\cos\omega t$ the amplitude once the transient has gone is $A(\omega)=\frac{F_0/m}{\sqrt{(\omega_0^2-\omega^2)^2+\gamma^2\omega^2}}$.
. **Asumsi:** semua gaya linear, $\gamma>0$, dan kita sudah menunggu beberapa kali $\frac2\gamma$, yaitu lama peluruhan transiennya. ¦ **Assumption:** all forces are linear, $\gamma>0$, and we have waited several times $\frac2\gamma$, the decay time of the transient.
. **Langkah 1: solusi kompleks.** Tulis $x=\operatorname{Re}\left(\hat xe^{i\omega t}\right)$, dengan $\hat x$ sebuah bilangan kompleks yang tetap. Persamaannya menjadi $\left(\omega_0^2-\omega^2+i\gamma\omega\right)\hat x=\frac{F_0}m$. ¦ **Step 1: a complex solution.** Write $x=\operatorname{Re}\left(\hat xe^{i\omega t}\right)$, with $\hat x$ a constant complex number. The equation becomes $\left(\omega_0^2-\omega^2+i\gamma\omega\right)\hat x=\frac{F_0}m$.
. **Langkah 2: besar dan fasenya.** Besar $\hat x$ adalah amplitudo $A(\omega)$. Sudutnya $-\delta$, dengan $\tan\delta=\frac{\gamma\omega}{\omega_0^2-\omega^2}$. Jadi simpangannya tertinggal sebesar sudut $\delta$ dari gayanya. ¦ **Step 2: size and phase.** The size of $\hat x$ is the amplitude $A(\omega)$. Its angle is $-\delta$, with $\tan\delta=\frac{\gamma\omega}{\omega_0^2-\omega^2}$. So the displacement lags the force by an angle $\delta$.
. **Langkah 3: solusi yang lain.** Selisih dua solusi memenuhi persamaan tanpa gaya dorong, jadi merupakan ayunan bebas dan mati seperti $e^{-\gamma t/2}$. Setelah menunggu, semua solusi menjadi sama. $\blacksquare$ ¦ **Step 3: other solutions.** The difference of two solutions satisfies the equation without a drive, so it is a free oscillation and dies as $e^{-\gamma t/2}$. After waiting, all solutions become the same. $\blacksquare$
. **Artinya.** Pada $\omega=\omega_0$ simpangannya tertinggal tepat $90°$, dan amplitudonya $\frac{F_0}{m\gamma\omega_0}=Q\frac{F_0}k$. Itu $Q$ kali simpangan $\frac{F_0}k$ yang diberikan gaya tetap sebesar $F_0$. Keadaan ini disebut **resonansi**. Kalau daya yang diserap digambar terhadap $\omega$, lebar puncaknya pada setengah tinggi adalah $\gamma$. ¦ **What it means.** At $\omega=\omega_0$ the displacement lags by exactly $90°$, and the amplitude is $\frac{F_0}{m\gamma\omega_0}=Q\frac{F_0}k$. That is $Q$ times the displacement $\frac{F_0}k$ that a constant force $F_0$ would give. This is called **resonance**. If the absorbed power is plotted against $\omega$, the width of the peak at half its height is $\gamma$.
. **Batas berlakunya:** puncak **amplitudo** tidak tepat di $\omega_0$, tetapi di $\sqrt{\omega_0^2-\frac{\gamma^2}2}$, sedikit lebih rendah. Untuk $Q<\frac1{\sqrt2}$ tidak ada puncak sama sekali. Puncak **kecepatan**, yang sesuai dengan arus di rangkaian RLC, tepat di $\omega_0$. ¦ **Where it stops:** the peak of the **amplitude** is not exactly at $\omega_0$ but at $\sqrt{\omega_0^2-\frac{\gamma^2}2}$, slightly lower. For $Q<\frac1{\sqrt2}$ there is no peak at all. The peak of the **velocity**, which corresponds to the current in an RLC circuit, is exactly at $\omega_0$.
}
& fi-resonansi Amplitudo dibagi simpangan statis $\frac{F_0}k$, dan fasenya, untuk berbagai $Q$. Makin besar $Q$, makin tinggi dan sempit puncaknya. ¦ The amplitude divided by the static displacement $\frac{F_0}k$, and the phase, for various $Q$. The larger $Q$, the higher and narrower the peak.
# Dua ayunan yang terhubung ¦ Two coupled oscillators
. Molekul, bangunan bertingkat, dan rangkaian dengan beberapa kumparan terdiri dari banyak ayunan yang saling memengaruhi. Contoh paling sederhana punya dua massa. ¦ Molecules, tall buildings and circuits with several coils consist of many oscillators that influence each other. The simplest example has two masses.
: Modus normal ¦ Normal mode :: pola gerak dengan semua bagian berayun pada frekuensi yang sama. ¦ a pattern of motion in which all parts oscillate at the same frequency.
{= Dua massa $m$ masing-masing terhubung ke dinding dengan pegas $k$, dan keduanya disambung oleh pegas $k'$. Berapa frekuensi modus normalnya? ¦ Two masses $m$ are each joined to a wall by a spring $k$, and to each other by a spring $k'$. What are the frequencies of the normal modes?
. **Persamaan gerak.** Dengan simpangan $x_1$ dan $x_2$, pegas tengah meregang sejauh $x_2-x_1$. Jadi $m\ddot x_1=-kx_1+k'(x_2-x_1)$ dan $m\ddot x_2=-kx_2-k'(x_2-x_1)$. ¦ **Equations of motion.** With displacements $x_1$ and $x_2$, the middle spring stretches by $x_2-x_1$. So $m\ddot x_1=-kx_1+k'(x_2-x_1)$ and $m\ddot x_2=-kx_2-k'(x_2-x_1)$.
. **Jumlah dan selisih.** Tulis $s=x_1+x_2$ dan $d=x_1-x_2$. Menjumlahkan dan mengurangkan kedua persamaan memberi $m\ddot s=-ks$ dan $m\ddot d=-(k+2k')d$. Masing-masing adalah ayunan yang berdiri sendiri. ¦ **Sum and difference.** Write $s=x_1+x_2$ and $d=x_1-x_2$. Adding and subtracting the equations gives $m\ddot s=-ks$ and $m\ddot d=-(k+2k')d$. Each is an oscillation of its own.
= \omega_s=\sqrt{\frac km},\qquad\omega_d=\sqrt{\frac{k+2k'}m}
. **Artinya.** Di modus pertama kedua massa bergerak searah, sehingga pegas tengah tidak berubah panjang. Di modus kedua keduanya bergerak berlawanan. ¦ **What it means.** In the first mode both masses move in the same direction, so the middle spring keeps its length. In the second they move in opposite directions.
. **Hubungan dengan matriks.** $m\omega_s^2$ dan $m\omega_d^2$ adalah [nilai eigen](#/math/lessons/la-eigen) matriks $\begin{bmatrix}k+k'&-k'\\-k'&k+k'\end{bmatrix}$. Cara ini juga berlaku untuk seratus massa. ¦ **Link with matrices.** $m\omega_s^2$ and $m\omega_d^2$ are the [eigenvalues](#/math/lessons/la-eigen) of the matrix $\begin{bmatrix}k+k'&-k'\\-k'&k+k'\end{bmatrix}$. This method works for a hundred masses as well.
. **Kalau hanya satu massa digoyangkan.** Kedua modus ikut bergerak, dan beda fasenya terus berubah. Energinya berpindah bolak-balik antara kedua massa dengan frekuensi $\omega_d-\omega_s$. ¦ **If only one mass is shaken.** Both modes take part, and their phase difference keeps changing. The energy moves back and forth between the two masses at the frequency $\omega_d-\omega_s$.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula | Arti ¦ Meaning |
| Frekuensi alami ¦ Natural frequency | $\omega_0=\sqrt{\frac km}$ | ayunan tanpa hambatan ¦ oscillation without drag |
| Tetapan redaman ¦ Damping constant | $\gamma=\frac bm$ | energi meluruh seperti $e^{-\gamma t}$ ¦ energy decays as $e^{-\gamma t}$ |
| Faktor kualitas ¦ Quality factor | $Q=\frac{\omega_0}\gamma$ | berapa radian sampai energi tinggal 37% ¦ how many radians until 37% of the energy is left |
| Redaman kritis ¦ Critical damping | $\gamma=2\omega_0$, $Q=\frac12$ | batas antara berayun dan tidak ¦ border between oscillating and not |
| Amplitudo saat resonansi ¦ Amplitude at resonance | $Q\frac{F_0}k$ | $F_0$ gaya dorong terbesar ¦ $F_0$ the largest driving force |
# Tantangan ¦ Challenges
{ **Terowongan menembus Bumi.** Sebuah terowongan digali lurus menembus pusat Bumi, yang dianggap bola dengan massa jenis seragam berjari-jari $R=6370$ km. Hambatan udara diabaikan. Berapa lama sebuah benda yang dilepas jatuh sampai ke seberang? Bagaimana kalau terowongannya lurus tetapi tidak lewat pusat, dan dindingnya licin? ¦ **A tunnel through the Earth.** A tunnel is dug straight through the centre of the Earth, treated as a uniform sphere of radius $R=6370$ km. Air drag is neglected. How long does a body released at one end take to reach the other? What if the tunnel is straight but misses the centre, and its walls are smooth?
. **Gaya di dalam Bumi.** Pada jarak $r$ dari pusat hanya massa di dalam bola berjari-jari $r$ yang menarik. Massa itu sebanding dengan $r^3$, dan gayanya sebanding dengan $\frac{r^3}{r^2}=r$. Di permukaan nilainya $mg$, jadi $F=-\frac{mg}Rr$. ¦ **The force inside the Earth.** At distance $r$ from the centre only the mass inside the sphere of radius $r$ pulls. That mass goes as $r^3$, and the force as $\frac{r^3}{r^2}=r$. At the surface it is $mg$, so $F=-\frac{mg}Rr$.
. **Geraknya.** Ini gaya pegas dengan $k=\frac{mg}R$, jadi $\omega=\sqrt{\frac gR}$. Perjalanan ke seberang adalah setengah periode: $\pi\sqrt{\frac Rg}=2530$ s $=42$ menit. ¦ **The motion.** This is a spring force with $k=\frac{mg}R$, so $\omega=\sqrt{\frac gR}$. The trip to the other side is half a period: $\pi\sqrt{\frac Rg}=2530$ s $=42$ minutes.
. **Terowongan yang tidak lewat pusat.** Ukur $x$ sepanjang terowongan dari titik tengahnya. Komponen gaya sepanjang terowongan $-\frac{mg}Rr\cdot\frac xr=-\frac{mg}Rx$. Waktunya **sama**, 42 menit antara dua kota mana pun. Waktu ini juga sama dengan setengah putaran satelit yang mengorbit tepat di atas permukaan. ¦ **A tunnel that misses the centre.** Measure $x$ along the tunnel from its midpoint. The force along the tunnel is $-\frac{mg}Rr\cdot\frac xr=-\frac{mg}Rx$. The time is the **same**, 42 minutes between any two cities. It also equals half a turn of a satellite orbiting just above the surface.
}
{ **Pegas yang bermassa.** Sebuah pegas bermassa $m_s$ membawa beban $m$. Tunjukkan bahwa periodenya kira-kira sama dengan periode beban $m+\frac{m_s}3$ di pegas tanpa massa. ¦ **A spring with mass.** A spring of mass $m_s$ carries a load $m$. Show that its period is roughly that of a load $m+\frac{m_s}3$ on a massless spring.
. **Energi kinetiknya.** Anggap pegasnya meregang merata. Titik yang terletak di bagian $s$ dari panjangnya, dengan $s$ dari 0 di ujung tetap sampai 1 di beban, berlaju $sv$. Jadi $K=\frac12mv^2+\frac12m_sv^2\int_0^1s^2\,ds=\frac12\left(m+\frac{m_s}3\right)v^2$. ¦ **Its kinetic energy.** Assume that the spring stretches evenly. The point at the fraction $s$ of its length, with $s$ from 0 at the fixed end to 1 at the load, moves at $sv$. So $K=\frac12mv^2+\frac12m_sv^2\int_0^1s^2\,ds=\frac12\left(m+\frac{m_s}3\right)v^2$.
. **Kesimpulan.** Energi potensialnya tetap $\frac12kx^2$, jadi geraknya sama seperti dengan massa $m+\frac{m_s}3$. $\blacksquare$ ¦ **Conclusion.** The potential energy is still $\frac12kx^2$, so the motion is that of a mass $m+\frac{m_s}3$. $\blacksquare$
. **Batasnya.** Regangan yang merata hanya tepat kalau $m_s\ll m$. Untuk pegas yang berat bagian-bagiannya ikut berayun sendiri. ¦ **Its limit.** The even stretch is exact only for $m_s\ll m$. In a heavy spring the parts oscillate by themselves too.
}
{ **Membangun resonansi.** Sebuah osilator yang mula-mula **diam** didorong dengan $F_0\cos\omega_0t$, tepat pada frekuensi alaminya. Cari $x(t)$ tanpa redaman. Dengan redaman yang kecil, berapa lama sampai amplitudonya hampir penuh? ¦ **Building up a resonance.** An oscillator initially at **rest** is driven by $F_0\cos\omega_0t$, exactly at its natural frequency. Find $x(t)$ without damping. With small damping, how long does it take to reach almost full amplitude?
. **Tanpa redaman.** $x=\frac{F_0}{2m\omega_0}t\sin\omega_0t$. Periksa dengan memasukkannya: turunan keduanya $\frac{F_0}{2m\omega_0}\left(2\omega_0\cos\omega_0t-\omega_0^2t\sin\omega_0t\right)$, dan ditambah $\omega_0^2x$ hasilnya $\frac{F_0}m\cos\omega_0t$. Amplitudonya tumbuh secara linear, tidak langsung tak hingga. ¦ **Without damping.** $x=\frac{F_0}{2m\omega_0}t\sin\omega_0t$. Check by inserting it: its second derivative is $\frac{F_0}{2m\omega_0}\left(2\omega_0\cos\omega_0t-\omega_0^2t\sin\omega_0t\right)$, and adding $\omega_0^2x$ gives $\frac{F_0}m\cos\omega_0t$. The amplitude grows linearly, and is not infinite at once.
. **Dengan redaman kecil.** Solusi paksa dikurangi transiennya memberi $x\approx\frac{F_0}{m\gamma\omega_0}\left(1-e^{-\gamma t/2}\right)\sin\omega_0t$. Untuk mencapai 95% dibutuhkan $t=\frac6\gamma=\frac{6Q}{\omega_0}$, yaitu kira-kira $Q$ ayunan. ¦ **With small damping.** The forced solution minus its transient gives $x\approx\frac{F_0}{m\gamma\omega_0}\left(1-e^{-\gamma t/2}\right)\sin\omega_0t$. Reaching 95% takes $t=\frac6\gamma=\frac{6Q}{\omega_0}$, about $Q$ swings.
. **Artinya.** Resonator yang tajam selalu lambat. Lebar puncaknya $\Delta\omega\approx\gamma$ dan waktu bangunnya $\Delta t\approx\frac1\gamma$, jadi hasil kalinya kira-kira 1. ¦ **What it means.** A sharp resonator is always slow. Its peak has width $\Delta\omega\approx\gamma$ and its build-up time is $\Delta t\approx\frac1\gamma$, so their product is about 1.
}
? Amplitudo ayunan sebuah beban di pegas dijadikan dua kali lipat. Apa yang terjadi dengan periodenya? ¦ The amplitude of a load swinging on a spring is doubled. What happens to its period?
+ Tetap sama ¦ It stays the same
- Menjadi dua kali lipat ¦ It doubles
- Menjadi $\sqrt2$ kali ¦ It becomes $\sqrt2$ times as long
- Menjadi setengahnya ¦ It halves
^ $\omega_0=\sqrt{\frac km}$ tidak memuat amplitudo. ¦ $\omega_0=\sqrt{\frac km}$ does not contain the amplitude.
? Sebuah pegas dipotong menjadi dua bagian yang sama panjang, dan satu bagian dipakai untuk beban yang sama. Menjadi berapa kali frekuensi sudutnya? ¦ A spring is cut into two equal halves, and one half carries the same load. By what factor does the angular frequency change?
+ $\sqrt2$ kali ¦ $\sqrt2$ times
- 2 kali ¦ 2 times
- Setengahnya ¦ Half as large
- Tetap sama ¦ It stays the same
^ Untuk gaya yang sama setengah pegas hanya meregang setengahnya, jadi $k$ dua kali lipat, dan $\omega_0=\sqrt{\frac km}$. ¦ For the same force half a spring stretches only half as far, so $k$ doubles, and $\omega_0=\sqrt{\frac km}$.
? Sebuah osilator didorong pada frekuensi yang jauh di atas frekuensi alaminya. Bagaimana arah simpangannya dibanding gayanya? ¦ An oscillator is driven at a frequency far above its natural frequency. How does its displacement point compared with the force?
+ Berlawanan dengan gayanya ¦ Opposite to the force
- Searah dengan gayanya ¦ In the same direction as the force
- Tertinggal $90°$ dari gayanya ¦ $90°$ behind the force
- Tidak menentu ¦ In no fixed relation
^ Untuk $\omega\gg\omega_0$ fasenya menuju $180°$. Suku $m\ddot x$ paling besar, dan percepatan selalu berlawanan dengan simpangan. ¦ For $\omega\gg\omega_0$ the phase goes to $180°$. The term $m\ddot x$ dominates, and the acceleration is always opposite to the displacement.
? Sebuah osilator punya $\omega_0=100$ rad/s dan $\gamma=2$ /s. Berapa lebar puncak daya resonansinya pada setengah tinggi? ¦ An oscillator has $\omega_0=100$ rad/s and $\gamma=2$ /s. How wide is its resonance peak of power at half height?
+ 2 rad/s
- 50 rad/s
- 100 rad/s
- 0.02 rad/s
^ Lebarnya $\gamma=\frac{\omega_0}Q$. Di sini $Q=50$. ¦ The width is $\gamma=\frac{\omega_0}Q$. Here $Q=50$.
? Sebuah bandul dibawa ke planet yang gravitasinya empat kali gravitasi Bumi. Apa yang terjadi dengan periodenya? ¦ A pendulum is taken to a planet with four times the Earth's gravity. What happens to its period?
+ Menjadi setengahnya ¦ It halves
- Menjadi dua kali lipat ¦ It doubles
- Menjadi seperempatnya ¦ It becomes a quarter
- Tetap sama ¦ It stays the same
^ $T=2\pi\sqrt{\frac Lg}$, dan $\sqrt{\frac14}=\frac12$. ¦ For a pendulum $T=2\pi\sqrt{\frac Lg}$, and $\sqrt{\frac14}=\frac12$.
? Untuk pegas berlaku $Q=\frac{\sqrt{km}}b$. Apa padanannya untuk rangkaian RLC seri? ¦ For a spring $Q=\frac{\sqrt{km}}b$. What is the counterpart for a series RLC circuit?
+ $\frac1R\sqrt{\frac LC}$
- $R\sqrt{\frac CL}$
- $\frac RL$
- $\frac1{RC}$
^ Ganti $m$ dengan $L$, $k$ dengan $\frac1C$, dan $b$ dengan $R$. ¦ Replace $m$ by $L$, $k$ by $\frac1C$, and $b$ by $R$.
`),
];
