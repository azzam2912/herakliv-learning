// Olympiad problems of the mechanics lessons, each in full: setup, data and every part of the original, told in
// our own words with a link to the source. Format in ../circuits/exam.js; a blank line starts a new paragraph.
// tests/physics.test.js works out every answer a second way. g = 9.8 m/s².
import { exam, part, r } from '../circuits/exam.js';

const { PI, atan, cos, hypot, sin, sqrt, tan } = Math;
const src = (name, url) => ({ source: { name, url } });
const g = 9.8;
const D = PI / 180;
const box = { w: 5, s: 0.196, over: 0.0784, alpha: atan(3.92) };
box.x = (t) => 100 * ((0.1 / 5) * (5 * t - sin(5 * t)) + box.over * (1 - cos(5 * t)));
const diag = hypot(0.05, 0.008);
const slinky = 0.06 / 1.96;

export const OLYMPIAD = [
  exam('fi-o-lereng', 'fi-newton', 45, ['Jatuh tegak ke lereng', 'Dropped onto a slope'],
    [r`Sebuah bidang miring terpasang mati pada lantai dan membentuk sudut $\theta$ dengan bidang datar. Sebuah benda bermassa $m$ jatuh tegak lurus ke bawah dan menghantam bidang miring itu. Tepat sebelum menyentuh bidang, lajunya $v$. Koefisien gesekan antara benda dan bidang adalah $\mu$, dan nilainya sama untuk gesekan statis maupun kinetis.

Anggap tumbukannya berlangsung sangat singkat, sehingga selama tumbukan impuls gaya gravitasi boleh diabaikan. Anggap juga bendanya tidak memantul: sesudah tumbukan ia tetap menempel pada bidang, dan kalau bergerak, geraknya sepanjang bidang. Yang ditanyakan adalah gerak benda **tepat sesudah** tumbukan, sebelum gravitasi sempat mengubah lajunya.

Soal ini punya dua bagian. Pada bagian (a) sampai (c) bendanya sebuah balok yang tidak berputar. Pada bagian (d) sampai (f) bendanya sebuah bola pejal bermassa $m$ dan berjari-jari $R$, dengan momen inersia $I=\frac25mR^2$ terhadap pusatnya. Bola itu jatuh tanpa berputar.

**Data:** $\theta=30°$ dan $v=6$ m/s. Nilai $\mu$ dan $R$ disebutkan di tiap pertanyaan. Kerjakan dulu dengan huruf, baru masukkan angkanya.`,
    r`An inclined plane is fixed to the floor and makes an angle $\theta$ with the horizontal. A body of mass $m$ falls vertically and strikes the plane. Just before it touches the plane its speed is $v$. The coefficient of friction between the body and the plane is $\mu$, with the same value for static and kinetic friction.

Assume that the collision is extremely short, so that the impulse of gravity during the collision can be neglected. Assume also that the body does not bounce: after the collision it stays in contact with the plane, and if it moves, it moves along the plane. The questions concern the motion **just after** the collision, before gravity has had time to change the speed.

The problem has two halves. In parts (a) to (c) the body is a block that does not rotate. In parts (d) to (f) the body is a solid ball of mass $m$ and radius $R$, whose moment of inertia about its centre is $I=\frac25mR^2$. The ball falls without spinning.

**Data:** $\theta=30°$ and $v=6$ m/s. The values of $\mu$ and $R$ are given in each question. Work with letters first and insert the numbers at the end.`],
    src('USAPhO 2018, A1', 'https://www.aapt.org/physicsteam/upload/USAPhO-2018-Solutions.pdf'),
    [r`Uraikan kecepatan awal menjadi komponen tegak lurus bidang dan komponen sejajar bidang. Selama tumbukan, gaya normal sangat besar tetapi sangat singkat. Yang berhingga adalah **impulsnya**, yaitu gaya dikali waktu, dan impuls sama dengan perubahan momentum.

Gaya gesekan paling besar $\mu N$ di setiap saat, jadi impuls gesekan paling besar $\mu$ kali impuls normal. Untuk bola, gesekan juga memutar: impuls gesekan dikali $R$ sama dengan perubahan momentum sudutnya.`,
    r`Split the initial velocity into a component perpendicular to the plane and one parallel to it. During the collision the normal force is very large but very brief. What stays finite is its **impulse**, force times time, and impulse equals change of momentum.

The friction force is at most $\mu N$ at every instant, so the friction impulse is at most $\mu$ times the normal impulse. For the ball, friction also causes rotation: the friction impulse times $R$ equals the change of angular momentum.`],
    part([r`Balok jatuh ke bidang yang licin sempurna ($\mu=0$). Berapa laju $u$ balok sepanjang bidang tepat sesudah tumbukan?`, r`The block falls on a perfectly smooth plane ($\mu=0$). What is the speed $u$ of the block along the plane just after the collision?`], 'm/s', 3,
      [r`Kecepatan awal balok mengarah tegak ke bawah. Komponennya yang sejajar bidang adalah $v\sin\theta$, dan yang tegak lurus bidang adalah $v\cos\theta$.

Bidang yang licin hanya bisa memberi gaya tegak lurus permukaannya. Impuls normal menghilangkan komponen tegak lurus, sedangkan komponen sejajar tidak berubah. Jadi $u=v\sin\theta=6\cdot0.5=3$ m/s.`,
      r`The block's initial velocity points straight down. Its component along the plane is $v\sin\theta$, and its component perpendicular to the plane is $v\cos\theta$.

A smooth plane can only exert a force perpendicular to its surface. The normal impulse removes the perpendicular component, while the parallel component is unchanged. So $u=v\sin\theta=6\cdot0.5=3$ m/s.`]),
    part([r`Sekarang ada gesekan dengan $\mu=0.2$. Turunkan rumus untuk $u$ dalam $v$, $\theta$, dan $\mu$, lalu hitung nilainya.`, r`Now there is friction, with $\mu=0.2$. Derive a formula for $u$ in terms of $v$, $\theta$ and $\mu$, and find its value.`], 'm/s', 6 * (0.5 - 0.2 * cos(30 * D)),
      [r`Tulis impuls normal sebagai $J=\int N\,dt$. Komponen kecepatan yang tegak lurus bidang berubah dari $v\cos\theta$ menjadi nol, jadi $J=mv\cos\theta$.

Selama balok meluncur, gesekannya $\mu N$ dan arahnya melawan gerak. Impulsnya $\int\mu N\,dt=\mu J=\mu mv\cos\theta$. Perhatikan bahwa lamanya tumbukan tidak muncul sama sekali.

Momentum sepanjang bidang: $mu=mv\sin\theta-\mu mv\cos\theta$. Jadi $u=v(\sin\theta-\mu\cos\theta)=6(0.5-0.2\cdot0.866)=1.96$ m/s.

Rumus ini berlaku selama hasilnya tidak negatif. Gesekan hanya bisa menghentikan balok, tidak bisa mendorongnya naik.`,
      r`Write the normal impulse as $J=\int N\,dt$. The velocity component perpendicular to the plane changes from $v\cos\theta$ to zero, so $J=mv\cos\theta$.

While the block slides, friction is $\mu N$ and opposes the motion. Its impulse is $\int\mu N\,dt=\mu J=\mu mv\cos\theta$. Notice that the duration of the collision does not appear at all.

Momentum along the plane: $mu=mv\sin\theta-\mu mv\cos\theta$. So $u=v(\sin\theta-\mu\cos\theta)=6(0.5-0.2\cdot0.866)=1.96$ m/s.

The formula holds as long as the result is not negative. Friction can only stop the block, it cannot push it up the plane.`]),
    part([r`Berapa nilai $\mu$ terkecil yang membuat laju balok tepat sesudah tumbukan sama dengan nol?`, r`What is the smallest $\mu$ for which the speed of the block just after the collision is zero?`], '', tan(30 * D),
      [r`Ambil rumus dari bagian (b) dan tetapkan $u=0$: $\sin\theta=\mu\cos\theta$, sehingga $\mu=\tan\theta=\tan30°=0.577$.

Nilai ini sama dengan syarat supaya balok yang **diam** di bidang miring tidak merosot, dan itu bukan kebetulan. Dalam kedua keadaan, gaya total dari bidang harus bisa mengarah tegak ke atas: untuk menahan berat balok, atau untuk menghapus momentum yang mengarah tegak ke bawah. Gaya kontak bisa miring paling jauh $\arctan\mu$ dari garis normal.`,
      r`Take the formula of part (b) and set $u=0$: $\sin\theta=\mu\cos\theta$, so $\mu=\tan\theta=\tan30°=0.577$.

This equals the condition for a block **at rest** on a slope not to slide, and that is no coincidence. In both cases the total force of the plane must be able to point straight up: to hold the weight of the block, or to cancel a momentum that points straight down. A contact force can lean at most $\arctan\mu$ away from the normal.`]),
    part([r`Balok diganti bola pejal. Gesekannya cukup besar sehingga bola langsung **menggelinding tanpa slip** sesudah tumbukan. Berapa laju pusat bola sepanjang bidang?`, r`The block is replaced by the solid ball. Friction is large enough for the ball to **roll without slipping** immediately after the collision. What is the speed of its centre along the plane?`], 'm/s', 3 / 1.4,
      [r`Sebut impuls gesekan $J_f$. Nilainya belum diketahui, karena pada gesekan statis kita hanya tahu batas atasnya. Kita punya dua persamaan.

Gerak lurus sepanjang bidang: $mu=mv\sin\theta-J_f$.

Gerak putar terhadap pusat bola: $I\omega=J_fR$. Gaya normal tidak ikut memutar, karena garis kerjanya melewati pusat bola.

Menggelinding tanpa slip berarti $u=\omega R$, jadi $J_f=\frac{I\omega}R=\frac25mu$. Masukkan ke persamaan pertama: $u\left(1+\frac25\right)=v\sin\theta$, sehingga $u=\frac{v\sin\theta}{1+\frac25}=\frac3{1.4}=2.14$ m/s.

Untuk benda bulat lain dengan $I=\beta mR^2$, hasilnya $u=\frac{v\sin\theta}{1+\beta}$.`,
      r`Call the friction impulse $J_f$. Its value is not known yet, because for static friction we only know an upper limit. We have two equations.

Motion along the plane: $mu=mv\sin\theta-J_f$.

Rotation about the centre of the ball: $I\omega=J_fR$. The normal force causes no rotation, since its line of action passes through the centre.

Rolling without slipping means $u=\omega R$, so $J_f=\frac{I\omega}R=\frac25mu$. Insert this in the first equation: $u\left(1+\frac25\right)=v\sin\theta$, so $u=\frac{v\sin\theta}{1+\frac25}=\frac3{1.4}=2.14$ m/s.

For another round body with $I=\beta mR^2$ the result is $u=\frac{v\sin\theta}{1+\beta}$.`]),
    part([r`Berapa $\mu$ terkecil supaya bola di bagian (d) memang bisa langsung menggelinding tanpa slip?`, r`What is the smallest $\mu$ for which the ball of part (d) can indeed roll without slipping at once?`], '', (2 / 7) * tan(30 * D),
      [r`Impuls gesekan yang diperlukan adalah $J_f=\frac25mu=\frac25\cdot\frac{mv\sin\theta}{7/5}=\frac27mv\sin\theta$.

Impuls gesekan yang tersedia paling besar $\mu J=\mu mv\cos\theta$. Syaratnya $\frac27mv\sin\theta\le\mu mv\cos\theta$, jadi $\mu\ge\frac27\tan\theta=0.165$.

Secara umum syaratnya $\mu\ge\frac{\beta}{1+\beta}\tan\theta$. Untuk $\beta$ yang sangat besar, bola sulit diputar, dan hasilnya kembali ke syarat balok di bagian (c).`,
      r`The friction impulse needed is $J_f=\frac25mu=\frac25\cdot\frac{mv\sin\theta}{7/5}=\frac27mv\sin\theta$.

The friction impulse available is at most $\mu J=\mu mv\cos\theta$. The condition is $\frac27mv\sin\theta\le\mu mv\cos\theta$, so $\mu\ge\frac27\tan\theta=0.165$.

In general the condition is $\mu\ge\frac{\beta}{1+\beta}\tan\theta$. For very large $\beta$ the ball is hard to turn, and we get back the block's condition of part (c).`]),
    part([r`Bagian tambahan dari kami: jari-jari bola 5 cm dan $\mu$ hanya 0.1, lebih kecil dari batas di bagian (e). Berapa kecepatan sudut bola tepat sesudah tumbukan?`, r`An extra part of our own: the ball has radius 5 cm and $\mu$ is only 0.1, below the limit of part (e). What is the angular speed of the ball just after the collision?`], 'rad/s', (0.6 * cos(30 * D)) / (0.4 * 0.05),
      [r`Karena $\mu$ terlalu kecil, bola slip selama seluruh tumbukan, dan impuls gesekannya bernilai maksimum: $J_f=\mu mv\cos\theta$.

Persamaan putarnya $\frac25mR^2\omega=\mu mv\cos\theta\,R$. Massanya hilang, dan $\omega=\frac{5\mu v\cos\theta}{2R}=\frac{5\cdot0.1\cdot6\cdot0.866}{2\cdot0.05}=26.0$ rad/s.

Periksa anggapannya: laju pusat bola $u=v(\sin\theta-\mu\cos\theta)=2.48$ m/s, sedangkan $\omega R=1.30$ m/s. Titik sentuhnya masih bergeser terhadap bidang, jadi bola memang slip.`,
      r`Since $\mu$ is too small, the ball slips during the whole collision, and the friction impulse has its maximum value: $J_f=\mu mv\cos\theta$.

The equation for rotation is $\frac25mR^2\omega=\mu mv\cos\theta\,R$. The mass cancels, and $\omega=\frac{5\mu v\cos\theta}{2R}=\frac{5\cdot0.1\cdot6\cdot0.866}{2\cdot0.05}=26.0$ rad/s.

Check the assumption: the centre moves at $u=v(\sin\theta-\mu\cos\theta)=2.48$ m/s, while $\omega R=1.30$ m/s. The contact point still moves over the plane, so the ball does slip.`])),

  exam('fi-o-sentak', 'fi-osilasi', 60, ['Kotak yang tersentak-sentak', 'The box that moves in jerks'],
    [r`Sebuah kotak bermassa $m$ diam di lantai datar. Koefisien gesekan statis antara kotak dan lantai adalah $\mu_0$, dan koefisien gesekan kinetisnya $\mu$, dengan $\mu<\mu_0$. Di sisi kanan kotak terpasang sebuah pegas ringan dengan konstanta $k$, yang mula-mula tidak teregang.

Mulai suatu saat, ujung pegas yang bebas ditarik ke kanan dengan laju **tetap** $v_0$. Mula-mula kotak tetap diam dan pegasnya memanjang. Begitu tarikan pegas melebihi gesekan statis terbesar, kotak mulai meluncur. Gesekannya mendadak turun ke nilai kinetis, sehingga kotak melompat maju, menyusul ujung pegas, lalu berhenti lagi. Proses ini berulang terus. Gerak seperti ini disebut **diam-luncur** (*stick-slip*), dan ditemukan pada dawai biola yang digesek, engsel pintu yang berderit, dan patahan gempa.

Anggap kotak tidak pernah terguling. Pakai singkatan berikut: $\omega=\sqrt{\frac km}$, $r=\frac\mu{\mu_0}$, dan $s$ untuk regangan pegas pada saat kotak mulai bergerak.

**Data:** $m=2$ kg, $k=50$ N/m, $\mu_0=0.5$, $\mu=0.3$, $v_0=0.1$ m/s, dan $g=9.8$ m/s². Jadi $\omega=5$ rad/s dan $r=0.6$.`,
    r`A box of mass $m$ rests on a level floor. The coefficient of static friction between the box and the floor is $\mu_0$, and the coefficient of kinetic friction is $\mu$, with $\mu<\mu_0$. A light spring of constant $k$ is attached to the right side of the box. At first it is not stretched.

From some moment on, the free end of the spring is pulled to the right at a **constant** speed $v_0$. At first the box stays at rest and the spring gets longer. As soon as the pull of the spring exceeds the greatest static friction, the box starts to slide. Friction suddenly drops to its kinetic value, so the box leaps forward, catches up with the end of the spring, and stops again. The process keeps repeating. Such motion is called **stick-slip**. It occurs in a bowed violin string, a squeaking door hinge and an earthquake fault.

Assume that the box never tips over. Use these abbreviations: $\omega=\sqrt{\frac km}$, $r=\frac\mu{\mu_0}$, and $s$ for the stretch of the spring at the moment the box starts to move.

**Data:** $m=2$ kg, $k=50$ N/m, $\mu_0=0.5$, $\mu=0.3$, $v_0=0.1$ m/s and $g=9.8$ m/s². So $\omega=5$ rad/s and $r=0.6$.`],
    src('USAPhO 2021, A1', 'https://aapt.org/physicsteam/2021/upload/2021-USAPhO_solution_v2.pdf'),
    [r`Ambil $t=0$ dan $x=0$ pada saat kotak mulai bergerak. Ujung pegas sudah menempuh $v_0t$ dan kotak sudah menempuh $x$, jadi regangan pegas pada saat $t$ adalah $e=s+v_0t-x$.

Tulis hukum kedua Newton untuk kotak. Persamaannya adalah persamaan osilator harmonik di sekitar suatu regangan seimbang. Kotak berhenti saat kecepatannya pertama kali kembali ke nol. Identitas $\frac{1-\cos\phi}{\sin\phi}=\tan\frac\phi2$ akan berguna.`,
    r`Take $t=0$ and $x=0$ at the moment the box starts to move. The end of the spring has moved $v_0t$ and the box has moved $x$, so the stretch at time $t$ is $e=s+v_0t-x$.

Write Newton's second law for the box. The equation is that of a harmonic oscillator about some equilibrium stretch. The box stops when its velocity first returns to zero. The identity $\frac{1-\cos\phi}{\sin\phi}=\tan\frac\phi2$ will be useful.`],
    part([r`Berapa regangan pegas $s$ saat kotak mulai bergerak, dalam cm?`, r`What is the stretch $s$ of the spring when the box starts to move, in cm?`], '', 19.6,
      [r`Selama kotak diam, tarikan pegas $ke$ diimbangi gesekan statis. Gesekan statis paling besar $\mu_0N=\mu_0mg$, karena lantainya datar dan $N=mg$.

Kotak mulai bergerak saat $ks=\mu_0mg$, jadi $s=\frac{\mu_0mg}k=\frac{0.5\cdot2\cdot9.8}{50}=0.196$ m $=19.6$ cm.`,
      r`While the box is at rest, the pull $ke$ of the spring is balanced by static friction. Static friction is at most $\mu_0N=\mu_0mg$, as the floor is level and $N=mg$.

The box starts to move when $ks=\mu_0mg$, so $s=\frac{\mu_0mg}k=\frac{0.5\cdot2\cdot9.8}{50}=0.196$ m $=19.6$ cm.`]),
    part([r`Turunkan posisi kotak $x(t)$ selama kotak meluncur. Berapa jarak yang sudah ditempuhnya pada $t=0.3$ s, dalam cm?`, r`Derive the position $x(t)$ of the box while it slides. How far has it moved at $t=0.3$ s, in cm?`], '', box.x(0.3),
      [r`Selama meluncur, gaya mendatar pada kotak adalah tarikan pegas dikurangi gesekan kinetis: $m\ddot x=k(s+v_0t-x)-\mu mg$. Karena $\mu mg=r\mu_0mg=rks$, persamaannya menjadi $\ddot x=\omega^2\bigl[(1-r)s+v_0t-x\bigr]$.

Coba $x=(1-r)s+v_0t+A\cos\omega t+B\sin\omega t$. Suku pertama dan kedua memenuhi persamaannya, dan dua suku terakhir adalah solusi osilator.

Tentukan $A$ dan $B$ dari keadaan awal. $x(0)=0$ memberi $A=-(1-r)s$. $\dot x(0)=0$ memberi $B=-\frac{v_0}\omega$. Hasilnya $x(t)=\frac{v_0}\omega(\omega t-\sin\omega t)+(1-r)s(1-\cos\omega t)$.

Dengan $\omega t=1.5$, $\frac{v_0}\omega=2$ cm, dan $(1-r)s=7.84$ cm: $x=2(1.5-0.9975)+7.84(1-0.0707)=8.29$ cm.`,
      r`While the box slides, the horizontal force on it is the pull of the spring minus kinetic friction: $m\ddot x=k(s+v_0t-x)-\mu mg$. Since $\mu mg=r\mu_0mg=rks$, the equation becomes $\ddot x=\omega^2\bigl[(1-r)s+v_0t-x\bigr]$.

Try $x=(1-r)s+v_0t+A\cos\omega t+B\sin\omega t$. The first two terms satisfy the equation, and the last two are the solutions of the oscillator.

Find $A$ and $B$ from the start. $x(0)=0$ gives $A=-(1-r)s$. $\dot x(0)=0$ gives $B=-\frac{v_0}\omega$. The result is $x(t)=\frac{v_0}\omega(\omega t-\sin\omega t)+(1-r)s(1-\cos\omega t)$.

With $\omega t=1.5$, $\frac{v_0}\omega=2$ cm and $(1-r)s=7.84$ cm: $x=2(1.5-0.9975)+7.84(1-0.0707)=8.29$ cm.`]),
    part([r`Berapa lama $t_0$ kotak bergerak sebelum berhenti untuk pertama kalinya?`, r`For how long, $t_0$, does the box move before it stops for the first time?`], 's', (2 * PI - 2 * box.alpha) / box.w,
      [r`Turunkan $x(t)$: $\dot x=v_0(1-\cos\omega t)+(1-r)s\omega\sin\omega t$.

Kotak berhenti saat $\dot x=0$. Bagi dengan $\sin\omega t$ dan pakai identitas pada petunjuk: $v_0\tan\frac{\omega t_0}2=-(1-r)s\omega$, jadi $\tan\frac{\omega t_0}2=-\frac{(1-r)s\omega}{v_0}=-\frac{0.0784\cdot5}{0.1}=-3.92$.

Tangennya negatif, jadi $\frac{\omega t_0}2$ ada di kuadran kedua: $\frac{\omega t_0}2=\pi-\alpha$ dengan $\alpha=\arctan3.92=1.321$. Maka $t_0=\frac{2\pi-2\alpha}\omega=\frac{6.283-2.642}5=0.728$ s.`,
      r`Differentiate $x(t)$: $\dot x=v_0(1-\cos\omega t)+(1-r)s\omega\sin\omega t$.

The box stops when $\dot x=0$. Divide by $\sin\omega t$ and use the identity of the hint: $v_0\tan\frac{\omega t_0}2=-(1-r)s\omega$, so $\tan\frac{\omega t_0}2=-\frac{(1-r)s\omega}{v_0}=-\frac{0.0784\cdot5}{0.1}=-3.92$.

The tangent is negative, so $\frac{\omega t_0}2$ lies in the second quadrant: $\frac{\omega t_0}2=\pi-\alpha$ with $\alpha=\arctan3.92=1.321$. Hence $t_0=\frac{2\pi-2\alpha}\omega=\frac{6.283-2.642}5=0.728$ s.`]),
    part([r`Sejauh apa kotak berpindah dalam satu lompatan, dalam cm?`, r`How far does the box move in one leap, in cm?`], '', 100 * (0.1 * ((2 * PI - 2 * box.alpha) / box.w) + 2 * box.over),
      [r`Lebih mudah memakai regangan $e=s+v_0t-x$. Dari $x(t)$ diperoleh $e=rs+(1-r)s\cos\omega t+\frac{v_0}\omega\sin\omega t$. Ini getaran di sekitar regangan $rs$, yaitu regangan yang tepat mengimbangi gesekan kinetis.

Pada saat mulai, $e=s$, yaitu $(1-r)s$ **di atas** titik seimbang, dan $\dot e=v_0$. Pada saat berhenti, $\dot e=v_0$ lagi. Getaran harmonik punya kecepatan yang sama di dua titik yang simetris, jadi saat berhenti $e$ terletak $(1-r)s$ **di bawah** titik seimbang: $e(t_0)=(2r-1)s$.

Selama lompatan, regangan berkurang $2(1-r)s=15.68$ cm, dan ujung pegas maju $v_0t_0=7.28$ cm. Perpindahan kotak adalah jumlahnya: $22.96$ cm.`,
      r`It is easier to use the stretch $e=s+v_0t-x$. From $x(t)$ we get $e=rs+(1-r)s\cos\omega t+\frac{v_0}\omega\sin\omega t$. This is an oscillation about the stretch $rs$, the stretch that just balances kinetic friction.

At the start $e=s$, which is $(1-r)s$ **above** equilibrium, and $\dot e=v_0$. When the box stops, $\dot e=v_0$ again. A harmonic oscillation has equal velocities at two symmetric points, so at the stop $e$ lies $(1-r)s$ **below** equilibrium: $e(t_0)=(2r-1)s$.

During the leap the stretch falls by $2(1-r)s=15.68$ cm, and the end of the spring advances $v_0t_0=7.28$ cm. The box moves the sum of the two: $22.96$ cm.`]),
    part([r`Berapa laju terbesar kotak selama satu lompatan?`, r`What is the greatest speed of the box during a leap?`], 'm/s', 0.1 + box.w * hypot(box.over, 0.02),
      [r`Karena $x=s+v_0t-e$, kecepatan kotak adalah $\dot x=v_0-\dot e$. Kecepatan ini paling besar saat $\dot e$ paling negatif.

Getaran $e$ punya amplitudo $\sqrt{\bigl((1-r)s\bigr)^2+\left(\frac{v_0}\omega\right)^2}=\sqrt{7.84^2+2^2}=8.09$ cm, sehingga $\dot e$ paling negatif $-\omega\cdot8.09$ cm $=-0.405$ m/s.

Laju terbesarnya $0.1+0.405=0.505$ m/s, sekitar lima kali laju tarikannya.`,
      r`As $x=s+v_0t-e$, the velocity of the box is $\dot x=v_0-\dot e$. It is greatest when $\dot e$ is most negative.

The oscillation of $e$ has amplitude $\sqrt{\bigl((1-r)s\bigr)^2+\left(\frac{v_0}\omega\right)^2}=\sqrt{7.84^2+2^2}=8.09$ cm, so $\dot e$ is at its most negative $-\omega\cdot8.09$ cm $=-0.405$ m/s.

The greatest speed is $0.1+0.405=0.505$ m/s, about five times the pulling speed.`]),
    part([r`Berapa regangan terkecil pegas selama lompatan itu, dalam cm? Apakah pegasnya sempat tertekan?`, r`What is the smallest stretch of the spring during that leap, in cm? Is the spring ever compressed?`], '', 100 * (0.1176 - hypot(box.over, 0.02)),
      [r`Getarannya berpusat di $rs=0.6\cdot19.6=11.76$ cm dengan amplitudo $8.09$ cm. Regangan terkecilnya $11.76-8.09=3.67$ cm.

Titik terendah ini memang tercapai sebelum kotak berhenti, sebab kotak berhenti saat $\dot e=v_0>0$, yaitu sesudah $e$ melewati nilai terkecilnya dan mulai naik lagi.

Nilainya positif, jadi pegas selalu tertarik. Untuk data ini, pegasnya boleh diganti tali karet.`,
      r`The oscillation is centred at $rs=0.6\cdot19.6=11.76$ cm with amplitude $8.09$ cm. The smallest stretch is $11.76-8.09=3.67$ cm.

This lowest point is indeed reached before the box stops, because the box stops when $\dot e=v_0>0$, after $e$ has passed its smallest value and begun to rise.

The value is positive, so the spring is always stretched. With these data a rubber band would do as well.`]),
    part([r`Semua data tetap kecuali $\mu$. Berapa nilai $r=\frac\mu{\mu_0}$ terkecil supaya pegas tidak pernah lebih pendek daripada panjang alaminya?`, r`All data stay the same except $\mu$. What is the smallest value of $r=\frac\mu{\mu_0}$ for which the spring is never shorter than its natural length?`], '', 0.5 * (1 + (0.1 / (0.196 * 5)) ** 2),
      [r`Syaratnya regangan terkecil tidak negatif: $rs\ge\sqrt{(1-r)^2s^2+\frac{v_0^2}{\omega^2}}$.

Kedua ruas positif, jadi boleh dikuadratkan: $r^2s^2\ge(1-2r+r^2)s^2+\frac{v_0^2}{\omega^2}$. Suku $r^2s^2$ hilang, dan yang tersisa $r\ge\frac12\left[1+\left(\frac{v_0}{s\omega}\right)^2\right]$.

Di sini $\frac{v_0}{s\omega}=\frac{0.1}{0.98}=0.102$, sehingga $r\ge0.505$. Kalau $v_0>s\omega$, batasnya melebihi 1. Karena $r<1$, pegas pasti sempat tertekan, berapa pun gesekannya.`,
      r`The condition is that the smallest stretch is not negative: $rs\ge\sqrt{(1-r)^2s^2+\frac{v_0^2}{\omega^2}}$.

Both sides are positive, so we may square: $r^2s^2\ge(1-2r+r^2)s^2+\frac{v_0^2}{\omega^2}$. The terms $r^2s^2$ cancel, leaving $r\ge\frac12\left[1+\left(\frac{v_0}{s\omega}\right)^2\right]$.

Here $\frac{v_0}{s\omega}=\frac{0.1}{0.98}=0.102$, so $r\ge0.505$. If $v_0>s\omega$ the limit exceeds 1. As $r<1$, the spring is then compressed at some point whatever the friction.`], 0.002),
    part([r`Berapa lama kotak diam sebelum lompatan berikutnya?`, r`How long does the box stay at rest before the next leap?`], 's', (2 * box.over) / 0.1,
      [r`Dari bagian (d), regangan saat kotak berhenti adalah $(2r-1)s=3.92$ cm. Tarikan pegasnya $1.96$ N, jauh di bawah gesekan statis terbesar $9.8$ N, jadi kotak memang tetap diam.

Kotak bergerak lagi saat regangannya kembali menjadi $s$. Regangan harus naik $2(1-r)s=15.68$ cm, dan selama kotak diam ia naik dengan laju $v_0$. Jadi waktunya $\frac{2(1-r)s}{v_0}=\frac{0.1568}{0.1}=1.57$ s. Sesudah itu keadaannya persis seperti di awal, dan geraknya berulang.`,
      r`From part (d), the stretch when the box stops is $(2r-1)s=3.92$ cm. The spring then pulls with $1.96$ N, far below the greatest static friction of $9.8$ N, so the box does stay at rest.

The box moves again when the stretch is back at $s$. The stretch must grow by $2(1-r)s=15.68$ cm, and while the box rests it grows at the rate $v_0$. So the time is $\frac{2(1-r)s}{v_0}=\frac{0.1568}{0.1}=1.57$ s. After that the situation is exactly as at the start, and the motion repeats.`])),

  exam('fi-o-domino', 'fi-sudut', 70, ['Domino', 'Dominoes'],
    [r`Sebuah domino berbentuk balok dengan tinggi $h$, tebal $t$, lebar $w$, dan massa $m$ yang tersebar merata. Domino itu berdiri tegak di atas meja. Permukaan meja cukup kasar, sehingga domino bisa berputar pada rusuk bawahnya tetapi tidak pernah bergeser.

Bagian (a) sampai (d) membahas satu domino yang didorong. Dorongannya mendatar, tegak lurus sisi yang lebar, dan sangat singkat, sehingga yang penting hanya impulsnya $p$. Domino menerima impuls itu lalu berputar pada rusuk bawah di sisi seberang. Kalau impulsnya cukup besar, domino melewati posisi seimbangnya dan roboh. Kalau tidak, ia jatuh kembali ke posisi tegak.

Bagian (e) sampai (g) membahas sebaris domino yang sama. Celah antara muka domino yang bersebelahan adalah $l$. Domino pertama roboh dan menabrak domino kedua. Tumbukannya tidak lenting sama sekali: sesudah itu keduanya tetap bersentuhan dan berputar bersama. Tidak ada gesekan **antara** kedua domino.

**Data:** $h=5$ cm, $t=8$ mm, $m=10$ g, $g=9.8$ m/s². Momen inersia domino terhadap rusuk bawahnya $I=\frac13m(h^2+t^2)$.`,
    r`A domino is a uniform rectangular block of height $h$, thickness $t$, width $w$ and mass $m$. It stands upright on a table. The table is rough enough that the domino can turn about a bottom edge but never slides.

Parts (a) to (d) concern a single domino that is given a push. The push is horizontal, perpendicular to the wide face, and extremely short, so that only its impulse $p$ matters. The domino receives this impulse and turns about the bottom edge on the far side. If the impulse is large enough, the domino passes its balance point and topples. If not, it falls back to the upright position.

Parts (e) to (g) concern a row of identical dominoes. The gap between the faces of neighbouring dominoes is $l$. The first domino topples and strikes the second. The collision is completely inelastic: afterwards the two stay in contact and turn together. There is no friction **between** the dominoes.

**Data:** $h=5$ cm, $t=8$ mm, $m=10$ g, $g=9.8$ m/s². The moment of inertia of a domino about a bottom edge is $I=\frac13m(h^2+t^2)$.`],
    src('USAPhO 2017, B1', 'https://www.aapt.org/physicsteam/upload/USAPhO-2017-Solutions.pdf'),
    [r`Impuls $p$ pada ketinggian $H$ memberi momentum sudut $pH$ terhadap rusuk poros. Sesudah itu energi kekal: energi kinetik putar berubah menjadi energi potensial. Energi potensial paling besar saat pusat massa tepat di atas poros.

Untuk bagian (f), sudut-sudutnya kecil karena $t$ dan $l$ jauh lebih kecil daripada $h$. Di dekat puncaknya, energi potensial satu domino berbentuk parabola: $U=\Delta U\left(1-\frac{\alpha^2}{\phi^2}\right)$, dengan $\phi\approx\frac th$ sudut dari posisi tegak ke puncak dan $\alpha$ sudut yang diukur dari puncak. Tulis semua energi dalam satuan $\Delta U$ dan semua jarak dalam satuan $t$.`,
    r`An impulse $p$ at height $H$ gives an angular momentum $pH$ about the pivot edge. After that energy is conserved: rotational kinetic energy turns into potential energy. The potential energy is greatest when the centre of mass is right above the pivot.

For part (f) the angles are small, as $t$ and $l$ are much smaller than $h$. Near its peak the potential energy of one domino is a parabola: $U=\Delta U\left(1-\frac{\alpha^2}{\phi^2}\right)$, where $\phi\approx\frac th$ is the angle from upright to the peak and $\alpha$ is the angle measured from the peak. Write all energies in units of $\Delta U$ and all distances in units of $t$.`],
    part([r`Berapa sudut miring domino saat ia tepat seimbang di rusuk bawahnya, yaitu di batas antara jatuh kembali dan roboh?`, r`At what tilt is the domino exactly balanced on its bottom edge, on the borderline between falling back and toppling?`], '°', atan(0.16) / D,
      [r`Domino seimbang kalau pusat massanya tepat di atas rusuk poros, sebab saat itu gaya berat tidak punya lengan.

Saat domino tegak, pusat massanya terletak $\frac t2$ di samping dan $\frac h2$ di atas poros. Garis dari poros ke pusat massa miring sebesar $\phi$ dari garis tegak, dengan $\tan\phi=\frac{t/2}{h/2}=\frac th=0.16$. Domino harus diputar sebesar sudut itu juga: $\phi=9.09°$.`,
      r`The domino is balanced when its centre of mass is right above the pivot edge, since its weight then has no lever arm.

When the domino is upright, its centre of mass is $\frac t2$ to the side of the pivot and $\frac h2$ above it. The line from the pivot to the centre leans by $\phi$ from the vertical, with $\tan\phi=\frac{t/2}{h/2}=\frac th=0.16$. The domino must be turned by that same angle: $\phi=9.09°$.`]),
    part([r`Pada ketinggian $H$ berapa domino harus didorong supaya impuls yang diperlukan paling kecil? Turunkan impuls terkecil itu dalam $m$, $g$, $h$, dan $t$, lalu hitung nilainya dalam g m/s.`, r`At what height $H$ must the domino be pushed for the required impulse to be smallest? Derive this smallest impulse in terms of $m$, $g$, $h$ and $t$, and give its value in g m/s.`], '', (10 / 0.05) * diag * sqrt((g * (diag - 0.05)) / 3),
      [r`**Ketinggian.** Untuk roboh, domino butuh momentum sudut tertentu $L$. Dorongan mendatar pada ketinggian $H$ memberi $L=pH$, jadi $p$ paling kecil kalau $H$ paling besar, yaitu $H=h$ di tepi atas.

**Energi yang diperlukan.** Pusat massa harus naik dari ketinggian $\frac h2$ ke $\frac12\sqrt{h^2+t^2}$. Kenaikan energi potensialnya $\Delta U=\frac{mg}2\left(\sqrt{h^2+t^2}-h\right)$.

**Impuls.** Energi kinetik sesudah dorongan adalah $\frac{L^2}{2I}=\frac{3p^2h^2}{2m(h^2+t^2)}$. Samakan dengan $\Delta U$: $p=\frac mh\sqrt{h^2+t^2}\sqrt{\frac g3\left(\sqrt{h^2+t^2}-h\right)}$.

**Angka.** $\sqrt{h^2+t^2}=5.0636$ cm, jadi pusat massa hanya naik 0,32 mm. Hasilnya $p=4.62\cdot10^{-4}$ kg m/s $=0.462$ g m/s.`,
      r`**Height.** To topple, the domino needs a certain angular momentum $L$. A horizontal push at height $H$ gives $L=pH$, so $p$ is smallest when $H$ is largest: $H=h$, at the top edge.

**Energy needed.** The centre of mass must rise from the height $\frac h2$ to $\frac12\sqrt{h^2+t^2}$. The gain in potential energy is $\Delta U=\frac{mg}2\left(\sqrt{h^2+t^2}-h\right)$.

**Impulse.** The kinetic energy after the push is $\frac{L^2}{2I}=\frac{3p^2h^2}{2m(h^2+t^2)}$. Set it equal to $\Delta U$: $p=\frac mh\sqrt{h^2+t^2}\sqrt{\frac g3\left(\sqrt{h^2+t^2}-h\right)}$.

**Numbers.** $\sqrt{h^2+t^2}=5.0636$ cm, so the centre of mass rises only 0.32 mm. The result is $p=4.62\cdot10^{-4}$ kg m/s $=0.462$ g m/s.`]),
    part([r`Bagian tambahan dari kami: domino lain dibuat dari bahan yang sama, tetapi semua ukurannya dua kali lebih besar. Berapa kali lebih besar impuls terkecilnya?`, r`An extra part of our own: another domino is made of the same material, but every size is doubled. How many times larger is its smallest impulse?`], '', 8 * sqrt(2),
      [r`Lihat ketergantungan rumus (b) pada ukuran. Faktor $\frac{\sqrt{h^2+t^2}}h$ tidak berubah kalau semua ukuran dikalikan bilangan yang sama. Faktor $\sqrt{g\left(\sqrt{h^2+t^2}-h\right)}$ sebanding dengan akar ukurannya. Jadi $p\propto m\sqrt{gh}$.

Bahannya sama, jadi massanya sebanding dengan volume dan menjadi $2^3=8$ kali. Akar ukurannya menjadi $\sqrt2$ kali. Impulsnya $8\sqrt2=11.3$ kali lebih besar.`,
      r`Look at how formula (b) depends on size. The factor $\frac{\sqrt{h^2+t^2}}h$ does not change when all sizes are multiplied by the same number. The factor $\sqrt{g\left(\sqrt{h^2+t^2}-h\right)}$ is proportional to the square root of the size. So $p\propto m\sqrt{gh}$.

The material is the same, so the mass is proportional to the volume and becomes $2^3=8$ times larger. The square root of the size becomes $\sqrt2$ times larger. The impulse is $8\sqrt2=11.3$ times larger.`]),
    part([r`Bagian tambahan dari kami: domino yang berada di titik seimbangnya dilepas dan roboh sendirian. Berapa laju sudut atasnya yang terjauh dari poros (jaraknya $\sqrt{h^2+t^2}$) tepat sebelum domino rebah di meja?`, r`An extra part of our own: a domino at its balance point is released and falls alone. What is the speed of its corner farthest from the pivot (at a distance $\sqrt{h^2+t^2}$) just before the domino lies flat on the table?`], 'm/s', sqrt(3 * g * (diag - 0.008)),
      [r`Tulis $d=\sqrt{h^2+t^2}$. Di titik seimbang, pusat massa berada setinggi $\frac d2$. Saat domino rebah, pusat massanya setinggi $\frac t2$.

Energi kekal, karena rusuk poros tidak bergeser: $\frac12I\omega^2=\frac{mg}2(d-t)$ dengan $I=\frac13md^2$. Dari sini $\omega^2d^2=3g(d-t)$.

Laju sudut terjauh adalah $\omega d=\sqrt{3g(d-t)}=\sqrt{3\cdot9.8\cdot0.04264}=1.12$ m/s.`,
      r`Write $d=\sqrt{h^2+t^2}$. At the balance point the centre of mass is at the height $\frac d2$. When the domino lies flat, it is at the height $\frac t2$.

Energy is conserved, since the pivot edge does not slide: $\frac12I\omega^2=\frac{mg}2(d-t)$ with $I=\frac13md^2$. Hence $\omega^2d^2=3g(d-t)$.

The far corner moves at $\omega d=\sqrt{3g(d-t)}=\sqrt{3\cdot9.8\cdot0.04264}=1.12$ m/s.`]),
    part([r`Sekarang barisan domino. Domino pertama menabrak domino kedua yang masih diam. Berapa bagian energi kinetik yang hilang dalam tumbukan itu?`, r`Now the row of dominoes. The first domino strikes the second, which is still at rest. What fraction of the kinetic energy is lost in this collision?`], '', 0.5,
      [r`**Titik sentuh.** Saat menabrak, tepi depan-atas domino pertama menyentuh muka domino kedua pada ketinggian $y=\sqrt{h^2-l^2}$ di atas meja.

**Kecepatan sudut sesudahnya.** Keduanya tetap bersentuhan, jadi kecepatan mendatar kedua titik sentuh harus sama: $\omega_1y=\omega_2y$. Maka $\omega_1=\omega_2$.

**Momentum sudut.** Karena tidak ada gesekan di antara keduanya, gaya tumbukannya mendatar. Gaya pada domino kedua dan reaksinya pada domino pertama sama besar dan bekerja di ketinggian yang sama, jadi lengannya terhadap poros masing-masing juga sama. Momentum sudut yang hilang dari domino pertama sama dengan yang diterima domino kedua. Karena $I$ dan $\omega$ keduanya sama, masing-masing akhirnya punya setengah momentum sudut semula.

**Energi.** Energi kinetik putar adalah $\frac{L^2}{2I}$. Tiap domino punya $\frac14$ energi semula, dan totalnya $\frac12$. Jadi yang hilang adalah setengahnya. Gelombang domino tetap bisa berjalan terus, karena tiap domino yang roboh menambahkan energi gravitasinya sendiri.`,
      r`**Point of contact.** At the collision, the front top edge of the first domino touches the face of the second at a height $y=\sqrt{h^2-l^2}$ above the table.

**Angular velocities afterwards.** The two stay in contact, so the horizontal velocities of the touching points must be equal: $\omega_1y=\omega_2y$. Hence $\omega_1=\omega_2$.

**Angular momentum.** As there is no friction between them, the collision force is horizontal. The force on the second domino and its reaction on the first are equal and act at the same height, so their lever arms about the respective pivots are equal too. The angular momentum lost by the first domino equals that gained by the second. Since both have the same $I$ and $\omega$, each ends with half of the original angular momentum.

**Energy.** Rotational kinetic energy is $\frac{L^2}{2I}$. Each domino has $\frac14$ of the original energy, so the total is $\frac12$. Half of it is lost. The wave of falling dominoes can still go on, because every toppling domino adds its own gravitational energy.`]),
    part([r`Domino pertama diberi impuls terkecil yang membuatnya roboh, yaitu impuls di bagian (b). Sesudah tumbukan kedua domino tetap bersentuhan. Berapa celah $l$ terkecil supaya domino kedua ikut roboh, dalam mm? Kerjakan sampai orde terendah untuk $t,l\ll h$.`, r`The first domino is given the smallest impulse that topples it, that of part (b). After the collision the two dominoes stay in contact. What is the smallest gap $l$ for which the second domino topples too, in mm? Work to lowest order for $t,l\ll h$.`], '', 12,
      [r`Pakai satuan $\Delta U=1$ dan $x=\frac lt$. Sudut dari posisi tegak ke puncak energi adalah $\phi\approx\frac th$, dan domino pertama harus berputar $\frac lh=x\phi$ sebelum menyentuh domino kedua.

**Energi potensial saat tumbukan.** Domino pertama berada $(x-1)\phi$ melewati puncaknya, jadi $U_1=1-(x-1)^2=2x-x^2$. Domino kedua masih tegak dengan $U_2=0$.

**Energi kinetik.** Impuls terkecil berarti energi totalnya tepat 1. Sebelum tumbukan energi kinetiknya $1-(2x-x^2)=(1-x)^2$. Menurut bagian (e), sesudah tumbukan tinggal $\frac12(1-x)^2$.

**Bukit yang harus dilewati bersama.** Selama bersentuhan, selisih sudut keduanya tetap $x\phi$. Kalau domino kedua berada $\beta\phi$ dari puncaknya, domino pertama berada $(\beta+x)\phi$ dari puncaknya. Energi totalnya $2-\beta^2-(\beta+x)^2$, yang paling besar di $\beta=-\frac x2$, dengan nilai $U_{maks}=2-\frac{x^2}2$.

**Syarat.** $\frac12(1-x)^2+2x-x^2\ge2-\frac{x^2}2$. Suku $x^2$ saling menghapus, dan yang tersisa $x\ge\frac32$. Jadi $l=\frac32t=12$ mm.

Hasil ini terasa terbalik: celah yang lebih **lebar** lebih menguntungkan. Penyebabnya, domino pertama sempat melewati puncaknya dan mendapat energi dulu sebelum menabrak.`,
      r`Use units with $\Delta U=1$ and $x=\frac lt$. The angle from upright to the energy peak is $\phi\approx\frac th$, and the first domino must turn by $\frac lh=x\phi$ before it touches the second.

**Potential energy at the collision.** The first domino is $(x-1)\phi$ past its peak, so $U_1=1-(x-1)^2=2x-x^2$. The second is still upright with $U_2=0$.

**Kinetic energy.** The smallest impulse means that the total energy is exactly 1. Before the collision the kinetic energy is $1-(2x-x^2)=(1-x)^2$. By part (e), $\frac12(1-x)^2$ is left after it.

**The hill they must climb together.** While they touch, their angles differ by the constant $x\phi$. If the second domino is $\beta\phi$ from its peak, the first is $(\beta+x)\phi$ from its own. The total energy is $2-\beta^2-(\beta+x)^2$, which is greatest at $\beta=-\frac x2$, where $U_{max}=2-\frac{x^2}2$.

**Condition.** $\frac12(1-x)^2+2x-x^2\ge2-\frac{x^2}2$. The $x^2$ terms cancel, leaving $x\ge\frac32$. So $l=\frac32t=12$ mm.

The result seems the wrong way round: a **wider** gap is better. The reason is that the first domino gets past its peak and gains energy before it strikes.`]),
    part([r`Di sebuah planet lain, domino dari bahan yang sama dibuat dua kali lebih tinggi, lebar, dan tebal, dan celahnya juga $2l$. Ternyata gelombang domino yang panjang merambat dengan laju yang sama seperti di Bumi. Berapa percepatan gravitasi di planet itu, dalam m/s²?`, r`On another planet, dominoes of the same material are made twice as tall, wide and thick, and the gap is $2l$ as well. A long wave of dominoes is found to travel at the same speed as on Earth. What is the gravitational acceleration on that planet, in m/s²?`], '', 4.9,
      [r`Pakai analisis dimensi. Laju rambat $c$ hanya bisa bergantung pada $g$, massa jenis $\rho$, dan ukuran-ukuran $h$, $t$, $w$, $l$. Satuan massa hanya muncul di $\rho$, jadi $\rho$ tidak bisa ikut serta. Dari $g$ dan sebuah panjang, satu-satunya gabungan yang berdimensi kecepatan adalah $\sqrt{gh}$.

Jadi $c=\sqrt{gh}\;f\!\left(\frac th,\frac wh,\frac lh\right)$, dengan $f$ fungsi yang tidak perlu kita ketahui. Semua perbandingan ukurannya sama di kedua planet, jadi $f$ juga sama.

Laju yang sama berarti $gh$ sama. Karena $h$ menjadi dua kali, $g$ harus setengahnya: $4.9$ m/s².`,
      r`Use dimensional analysis. The speed of the wave $c$ can only depend on $g$, the density $\rho$ and the sizes $h$, $t$, $w$, $l$. The unit of mass occurs only in $\rho$, so $\rho$ cannot take part. From $g$ and a length, the only combination with the dimension of a velocity is $\sqrt{gh}$.

So $c=\sqrt{gh}\;f\!\left(\frac th,\frac wh,\frac lh\right)$, where $f$ is a function that we need not know. All ratios of sizes are equal on the two planets, so $f$ is the same too.

Equal speeds mean equal $gh$. As $h$ is doubled, $g$ must be halved: $4.9$ m/s².`])),

  exam('fi-o-silinder', 'fi-rotasi', 55, ['Keping di dalam silinder', 'A puck inside a cylinder'],
    [r`Sebuah silinder berongga berdinding tipis, bermassa $M$ dan berjari-jari $R$, terletak di lantai datar. Sumbunya mendatar. Lantainya sangat kasar, sehingga silinder hanya bisa **menggelinding tanpa slip**. Permukaan dalam silinder licin sempurna.

Sebuah keping kecil bermassa $m$ diletakkan di dinding dalam, setinggi sumbu silinder, lalu dilepas. Pada saat dilepas, keping dan silinder sama-sama diam. Keping meluncur turun di sepanjang dinding dalam, dan silinder mulai menggelinding ke arah yang berlawanan. Semua gerak berlangsung di satu bidang tegak yang tegak lurus sumbu silinder.

Karena dindingnya tipis, seluruh massa silinder berjarak $R$ dari sumbunya, jadi momen inersianya $I=MR^2$. Ukuran keping boleh diabaikan.

**Data:** $M=0.5$ kg, $m=0.1$ kg, $R=20$ cm, $g=9.8$ m/s². Sebut $u$ laju keping dan $v$ laju sumbu silinder, keduanya diukur terhadap lantai, pada saat keping berada di titik terendah.`,
    r`A hollow cylinder with thin walls, mass $M$ and radius $R$, lies on a level floor with its axis horizontal. The floor is very rough, so the cylinder can only **roll without slipping**. The inner surface of the cylinder is perfectly smooth.

A small puck of mass $m$ is placed on the inner wall, level with the axis of the cylinder, and released. At that moment both the puck and the cylinder are at rest. The puck slides down along the inner wall, and the cylinder starts to roll the opposite way. All motion takes place in one vertical plane perpendicular to the axis.

As the wall is thin, all the mass of the cylinder is at a distance $R$ from its axis, so its moment of inertia is $I=MR^2$. The size of the puck can be neglected.

**Data:** $M=0.5$ kg, $m=0.1$ kg, $R=20$ cm, $g=9.8$ m/s². Let $u$ be the speed of the puck and $v$ that of the cylinder's axis, both relative to the floor, at the moment when the puck is at its lowest point.`],
    src('IPhO 2014, T1 A', 'https://ipho.physics.bme.hu/pdfs/ipho_probs/2014/ipho2014_theo_sol1.pdf'),
    [r`Momentum mendatar keping dan silinder **tidak** kekal, karena lantai ikut mendorong lewat gesekan. Tulis persamaan gerak keduanya dalam arah mendatar, lalu tulis persamaan putar silinder. Gesekan lantai bisa dihilangkan dari ketiga persamaan itu, dan yang tersisa adalah hubungan sederhana antara kedua percepatan mendatar.

Untuk gaya di titik terendah, pindah ke kerangka yang ikut bergerak bersama sumbu silinder. Di kerangka itu keping bergerak melingkar.`,
    r`The horizontal momentum of puck and cylinder is **not** conserved, because the floor also pushes through friction. Write the horizontal equations of motion of both, and then the equation for the rotation of the cylinder. The friction of the floor can be eliminated from these three equations, and what is left is a simple relation between the two horizontal accelerations.

For the force at the lowest point, move to the frame that travels with the axis of the cylinder. In that frame the puck moves in a circle.`],
    part([r`Berapa perbandingan $\frac uv$ antara laju keping dan laju sumbu silinder di titik terendah?`, r`What is the ratio $\frac uv$ of the puck's speed to that of the cylinder's axis at the lowest point?`], '', 10,
      [r`Sebut $F$ komponen mendatar gaya antara keping dan dinding, dan $f$ gaya gesekan dari lantai. Ambil besar percepatan mendatar keping $a_p$ dan sumbu silinder $a_s$, yang arahnya berlawanan.

Keping: $F=ma_p$. Silinder, gerak lurus: $F-f=Ma_s$. Silinder, gerak putar: gaya dari keping mengarah ke sumbu karena dindingnya licin, jadi yang memutar hanya gesekan: $fR=I\frac{a_s}R=MRa_s$, sehingga $f=Ma_s$.

Jumlahkan: $F=2Ma_s$, dan akibatnya $ma_p=2Ma_s$ **di setiap saat**. Silinder yang menggelinding bersikap seolah massanya dua kali.

Keduanya mulai dari diam, jadi perbandingan percepatan yang tetap berarti perbandingan kecepatan mendatar yang tetap pula: $mu=2Mv$. Jadi $\frac uv=\frac{2M}m=10$.`,
      r`Let $F$ be the horizontal component of the force between puck and wall, and $f$ the friction force of the floor. Let the sizes of the horizontal accelerations be $a_p$ for the puck and $a_s$ for the axis, in opposite directions.

Puck: $F=ma_p$. Cylinder, translation: $F-f=Ma_s$. Cylinder, rotation: the force of the puck points through the axis because the wall is smooth, so only friction turns the cylinder: $fR=I\frac{a_s}R=MRa_s$, so $f=Ma_s$.

Add them: $F=2Ma_s$, and therefore $ma_p=2Ma_s$ **at every instant**. The rolling cylinder behaves as if it had twice its mass.

Both start from rest, so a constant ratio of accelerations means a constant ratio of horizontal velocities: $mu=2Mv$. So $\frac uv=\frac{2M}m=10$.`]),
    part([r`Berapa laju keping $u$ di titik terendah?`, r`What is the speed $u$ of the puck at the lowest point?`], 'm/s', sqrt(3.92 / 1.1),
      [r`Dinding dalam licin dan silinder tidak slip di lantai, jadi tidak ada energi yang hilang. Keping turun sejauh $R$.

Energi kinetik silinder terdiri dari gerak lurus dan gerak putar: $\frac12Mv^2+\frac12MR^2\left(\frac vR\right)^2=Mv^2$. Jadi $mgR=\frac12mu^2+Mv^2$.

Masukkan $v=\frac{mu}{2M}$ dari bagian (a): $mgR=\frac12mu^2\left(1+\frac m{2M}\right)$. Maka $u=\sqrt{\frac{2gR}{1+\frac m{2M}}}=\sqrt{\frac{3.92}{1.1}}=1.89$ m/s. Laju sumbunya $v=0.189$ m/s.`,
      r`The inner wall is smooth and the cylinder does not slip on the floor, so no energy is lost. The puck descends a height $R$.

The kinetic energy of the cylinder consists of translation and rotation: $\frac12Mv^2+\frac12MR^2\left(\frac vR\right)^2=Mv^2$. So $mgR=\frac12mu^2+Mv^2$.

Insert $v=\frac{mu}{2M}$ from part (a): $mgR=\frac12mu^2\left(1+\frac m{2M}\right)$. Hence $u=\sqrt{\frac{2gR}{1+\frac m{2M}}}=\sqrt{\frac{3.92}{1.1}}=1.89$ m/s. The axis moves at $v=0.189$ m/s.`]),
    part([r`Berapa besar gaya antara keping dan dinding silinder di titik terendah, dalam newton? Nyatakan dulu dalam $m$, $M$, dan $g$. Inilah pertanyaan pada soal aslinya.`, r`How large is the force between the puck and the wall at the lowest point, in newtons? Express it first in terms of $m$, $M$ and $g$. This is the question of the original problem.`], '', 2.94 * (1 + 1 / 15),
      [r`Di titik terendah, dinding mendorong keping tegak ke atas, tanpa komponen mendatar. Menurut bagian (a), percepatan mendatar sumbu saat itu juga nol. Jadi kerangka yang ikut sumbu silinder pada saat itu adalah kerangka inersia, dan tidak ada gaya semu.

Di kerangka itu keping bergerak pada lingkaran berjari-jari $R$ dengan laju $u+v$, karena arah keduanya berlawanan. Hukum Newton: $N-mg=\frac{m(u+v)^2}R$.

Hitung $u+v=u\left(1+\frac m{2M}\right)$, sehingga $(u+v)^2=2gR\left(1+\frac m{2M}\right)$. Jadi $N=mg+2mg\left(1+\frac m{2M}\right)=3mg\left(1+\frac m{3M}\right)$.

Angkanya $3\cdot0.98\cdot1.0667=3.14$ N. Untuk silinder yang sangat berat hasilnya $3mg$, sama seperti pada mangkuk yang diam.`,
      r`At the lowest point the wall pushes the puck straight up, with no horizontal component. By part (a) the horizontal acceleration of the axis is then zero as well. So at that instant the frame of the axis is an inertial frame, and there are no fictitious forces.

In that frame the puck moves on a circle of radius $R$ with speed $u+v$, as the two move in opposite directions. Newton's law: $N-mg=\frac{m(u+v)^2}R$.

Compute $u+v=u\left(1+\frac m{2M}\right)$, so $(u+v)^2=2gR\left(1+\frac m{2M}\right)$. Hence $N=mg+2mg\left(1+\frac m{2M}\right)=3mg\left(1+\frac m{3M}\right)$.

In numbers $3\cdot0.98\cdot1.0667=3.14$ N. For a very heavy cylinder the result is $3mg$, as for a fixed bowl.`]),
    part([r`Bagian tambahan dari kami: keping naik lagi di sisi seberang sampai setinggi sumbu. Sejauh apa sumbu silinder sudah bergeser dari tempat semula pada saat itu, dalam cm?`, r`An extra part of our own: the puck climbs the other side until it is level with the axis again. How far has the axis of the cylinder moved from its starting place at that moment, in cm?`], '', 40 / 11,
      [r`Hubungan $ma_p=2Ma_s$ berlaku setiap saat, dan keduanya mulai dari diam. Kalau dijumlahkan dua kali terhadap waktu, hubungan yang sama berlaku untuk pergeseran mendatar: $m\,x_p=2M\,x_s$, dalam arah yang berlawanan.

Terhadap silinder, keping berpindah dari satu ujung garis tengah ke ujung yang lain, yaitu sejauh $2R$. Jadi $x_p+x_s=2R=40$ cm.

Dari dua persamaan itu $x_s=\frac m{m+2M}\cdot2R=\frac{0.1}{1.1}\cdot40=3.64$ cm.`,
      r`The relation $ma_p=2Ma_s$ holds at every instant, and both start from rest. Summed twice over time, the same relation holds for the horizontal displacements: $m\,x_p=2M\,x_s$, in opposite directions.

Relative to the cylinder, the puck moves from one end of a diameter to the other, a distance $2R$. So $x_p+x_s=2R=40$ cm.

From these two equations $x_s=\frac m{m+2M}\cdot2R=\frac{0.1}{1.1}\cdot40=3.64$ cm.`]),
    part([r`Bagian tambahan dari kami: percobaan diulang di lantai yang **licin** sempurna. Berapa laju keping di titik terendah sekarang?`, r`An extra part of our own: the experiment is repeated on a perfectly **smooth** floor. What is the puck's speed at the lowest point now?`], 'm/s', sqrt(3.92 / 1.2),
      [r`Tanpa gesekan di lantai maupun di dinding, tidak ada yang memutar silinder. Silinder hanya bergeser. Sekarang juga tidak ada gaya luar mendatar, jadi momentum mendatar kekal: $mu=Mv$.

Energi: $mgR=\frac12mu^2+\frac12Mv^2=\frac12mu^2\left(1+\frac mM\right)$. Jadi $u=\sqrt{\frac{2gR}{1+\frac mM}}=\sqrt{\frac{3.92}{1.2}}=1.81$ m/s.

Lajunya lebih kecil daripada di lantai kasar, karena silinder lebih mudah terdorong dan mengambil bagian energi yang lebih besar.`,
      r`Without friction at the floor or at the wall, nothing turns the cylinder. It only slides. There is now no external horizontal force either, so horizontal momentum is conserved: $mu=Mv$.

Energy: $mgR=\frac12mu^2+\frac12Mv^2=\frac12mu^2\left(1+\frac mM\right)$. So $u=\sqrt{\frac{2gR}{1+\frac mM}}=\sqrt{\frac{3.92}{1.2}}=1.81$ m/s.

The puck is slower than on the rough floor, because the cylinder is easier to push and takes a larger share of the energy.`])),

  exam('fi-o-slinky', 'fi-massa', 80, ['Slinky yang melayang', 'The slinky that hovers'],
    [r`Slinky adalah pegas spiral yang sangat lunak. Lilitannya saling menempel kalau tidak ditarik, sehingga pegas ini punya panjang terkecil $L_0$ dan tidak bisa dimampatkan lagi. Slinky termasuk **pegas dengan panjang alami nol**: begitu panjangnya $L$ melebihi $L_0$, tarikannya sebanding dengan panjang itu sendiri, $F=kL$, bukan dengan pertambahan panjangnya. Kalau gaya tariknya kurang dari $kL_0$, lilitannya tetap tertutup.

Massanya $M$ dan tersebar merata. Supaya bisa menunjuk satu lilitan tertentu, beri tanda setiap titik slinky dengan jaraknya $\ell$ dari ujung bawah **saat slinky tertutup**, jadi $0\le\ell\le L_0$. Tanda ini ikut bersama lilitannya dan tidak berubah waktu slinky meregang.

Slinky digantung di ujung atasnya sampai diam. Karena beratnya sendiri, lilitan bagian atas meregang lebar, sedangkan lilitan bagian bawah tetap rapat. Lalu ujung atasnya dilepas. Bagian atas runtuh ke bawah dan mengumpulkan lilitan-lilitan di bawahnya menjadi satu balok yang tertutup rapat, sementara bagian yang belum tersusul **tetap diam di udara**. Baru sesudah seluruh slinky tertutup, ia jatuh sebagai satu benda. Hambatan udara diabaikan.

**Data:** $M=200$ g, $L_0=6$ cm, $k=1.0$ N/m, $g=9.8$ m/s². Pakai bilangan tanpa satuan $\alpha=\frac{kL_0}{Mg}$, yang mengukur seberapa kaku slinky dibandingkan beratnya.`,
    r`A slinky is a very soft helical spring. Its coils touch when it is not pulled, so it has a smallest length $L_0$ and cannot be compressed further. A slinky is a **zero-length spring**: once its length $L$ exceeds $L_0$, its pull is proportional to the length itself, $F=kL$, and not to the increase in length. If the pulling force is less than $kL_0$, the coils stay closed.

Its mass $M$ is spread evenly. To refer to a particular coil, label each point of the slinky by its distance $\ell$ from the bottom **when the slinky is closed**, so $0\le\ell\le L_0$. The label travels with the coil and does not change when the slinky stretches.

The slinky hangs from its top end until it is at rest. Under its own weight the upper coils open widely, while the lowest coils stay closed. Then the top end is released. The upper part collapses downwards and gathers the coils below it into one tightly closed block, while the part that has not yet been reached **stays at rest in the air**. Only when the whole slinky is closed does it fall as one body. Air resistance is neglected.

**Data:** $M=200$ g, $L_0=6$ cm, $k=1.0$ N/m, $g=9.8$ m/s². Use the pure number $\alpha=\frac{kL_0}{Mg}$, which measures how stiff the slinky is compared with its weight.`],
    src('IPhO 2019, T1', 'https://ipho.physics.bme.hu/pdfs/ipho_probs/2019/T1.pdf'),
    [r`Mulailah dari sepotong kecil slinky. Seluruh slinky yang panjang tertutupnya $L_0$ meregang $\frac{F}{kL_0}$ kali di bawah tarikan $F$, dan setiap potongannya meregang dengan perbandingan yang sama.

Saat menggantung, tarikan di titik $\ell$ sama dengan berat bagian di bawahnya, $\frac\ell{L_0}Mg$.

Untuk geraknya, ingat bahwa sesudah dilepas satu-satunya gaya luar adalah berat $Mg$. Pusat massa seluruh slinky jatuh bebas, dan momentum totalnya pada saat $t$ adalah $Mgt$, apa pun yang dilakukan lilitan-lilitannya.`,
    r`Start with a small piece of the slinky. The whole slinky, of closed length $L_0$, stretches by a factor $\frac{F}{kL_0}$ under a pull $F$, and every piece of it stretches by the same factor.

In the hanging slinky the tension at the point $\ell$ equals the weight of the part below it, $\frac\ell{L_0}Mg$.

For the motion, remember that after the release the only external force is the weight $Mg$. The centre of mass of the whole slinky falls freely, and its total momentum at time $t$ is $Mgt$, whatever the coils do.`],
    part([r`Sepotong slinky dengan panjang tertutup $\Delta\ell=1$ cm ditarik dengan gaya $F=0.5$ N. Berapa panjangnya sekarang, dalam cm? Setelah itu hitung juga usaha yang diperlukan untuk meregangkannya, dan bandingkan dengan solusinya.`, r`A piece of the slinky with closed length $\Delta\ell=1$ cm is pulled with a force $F=0.5$ N. How long is it now, in cm? Then also find the work needed to stretch it, and compare with the solution.`], '', 50 / 6,
      [r`Seluruh slinky di bawah tarikan $F$ punya panjang $L=\frac Fk$, yaitu $\frac F{kL_0}$ kali panjang tertutupnya. Tarikan di semua titiknya sama, jadi setiap potongan meregang dengan perbandingan yang sama: $\Delta y=\frac F{kL_0}\Delta\ell=\frac{0.5}{0.06}\cdot1=8.33$ cm. Kalau $F<kL_0=0.06$ N, potongannya tetap tertutup dan $\Delta y=\Delta\ell$.

**Usaha.** Untuk panjang $y$, gayanya $F=\frac{kL_0}{\Delta\ell}y$: potongan itu sendiri adalah pegas berpanjang nol yang lebih kaku. Usahanya $\Delta W=\int_{\Delta\ell}^{\Delta y}\frac{kL_0}{\Delta\ell}y\,dy=\frac{kL_0}{2\Delta\ell}\left(\Delta y^2-\Delta\ell^2\right)=20.5$ mJ. Rumus ini dipakai lagi di bagian terakhir.`,
      r`Under a pull $F$ the whole slinky has the length $L=\frac Fk$, which is $\frac F{kL_0}$ times its closed length. The tension is the same everywhere, so every piece stretches by the same factor: $\Delta y=\frac F{kL_0}\Delta\ell=\frac{0.5}{0.06}\cdot1=8.33$ cm. If $F<kL_0=0.06$ N the piece stays closed and $\Delta y=\Delta\ell$.

**Work.** At length $y$ the force is $F=\frac{kL_0}{\Delta\ell}y$: the piece is itself a zero-length spring, only stiffer. The work is $\Delta W=\int_{\Delta\ell}^{\Delta y}\frac{kL_0}{\Delta\ell}y\,dy=\frac{kL_0}{2\Delta\ell}\left(\Delta y^2-\Delta\ell^2\right)=20.5$ mJ. This formula is used again in the last part.`]),
    part([r`Hitung $\alpha$. Apa artinya untuk slinky yang sedang menggantung?`, r`Compute $\alpha$. What does it mean for the hanging slinky?`], '', slinky,
      [r`$\alpha=\frac{kL_0}{Mg}=\frac{1.0\cdot0.06}{0.2\cdot9.8}=0.0306$.

Lilitan di titik $\ell$ mulai terbuka kalau tarikannya, $\frac\ell{L_0}Mg$, melebihi $kL_0$, yaitu kalau $\ell>\alpha L_0$. Jadi $\alpha$ adalah bagian slinky yang tetap tertutup di ujung bawah. Di sini hanya 3%, atau sekitar 1,8 mm.`,
      r`$\alpha=\frac{kL_0}{Mg}=\frac{1.0\cdot0.06}{0.2\cdot9.8}=0.0306$.

The coils at the point $\ell$ start to open when their tension, $\frac\ell{L_0}Mg$, exceeds $kL_0$, that is when $\ell>\alpha L_0$. So $\alpha$ is the fraction of the slinky that stays closed at the bottom. Here it is only 3%, or about 1.8 mm.`]),
    part([r`Berapa panjang $H$ slinky yang menggantung diam, dalam meter? Nyatakan dulu dalam $L_0$ dan $\alpha$.`, r`What is the length $H$ of the slinky hanging at rest, in metres? Express it first in terms of $L_0$ and $\alpha$.`], '', 0.03 * (slinky + 1 / slinky),
      [r`Bagian $0\le\ell\le\alpha L_0$ tertutup, jadi panjangnya $\alpha L_0$.

Untuk $\ell>\alpha L_0$, pakai hasil bagian (a) dengan tarikan $F=\frac\ell{L_0}Mg$: potongan $d\ell$ menjadi $dy=\frac{F}{kL_0}d\ell=\frac{\ell}{\alpha L_0}d\ell$.

Jumlahkan: $H=\alpha L_0+\int_{\alpha L_0}^{L_0}\frac\ell{\alpha L_0}d\ell=\alpha L_0+\frac{L_0^2-\alpha^2L_0^2}{2\alpha L_0}=\frac{L_0}2\left(\alpha+\frac1\alpha\right)$.

Angkanya $0.03\cdot(0.0306+32.67)=0.981$ m, enam belas kali panjang tertutupnya.`,
      r`The part $0\le\ell\le\alpha L_0$ is closed, so its length is $\alpha L_0$.

For $\ell>\alpha L_0$ use the result of part (a) with the tension $F=\frac\ell{L_0}Mg$: a piece $d\ell$ becomes $dy=\frac{F}{kL_0}d\ell=\frac{\ell}{\alpha L_0}d\ell$.

Add up: $H=\alpha L_0+\int_{\alpha L_0}^{L_0}\frac\ell{\alpha L_0}d\ell=\alpha L_0+\frac{L_0^2-\alpha^2L_0^2}{2\alpha L_0}=\frac{L_0}2\left(\alpha+\frac1\alpha\right)$.

In numbers $0.03\cdot(0.0306+32.67)=0.981$ m, sixteen times its closed length.`]),
    part([r`Berapa lama waktu $t_c$ sejak ujung atas dilepas sampai seluruh slinky tertutup? Selama itu ujung bawahnya melayang di udara.`, r`How long is the time $t_c$ from the release of the top until the whole slinky is closed? During that time the bottom hovers in the air.`], 's', sqrt((0.06 * (1 - slinky) ** 3) / (3 * g * slinky)),
      [r`Kita tidak perlu tahu rincian runtuhnya. Cukup bandingkan tempat pusat massa di awal dan di akhir, karena pusat massa jatuh bebas.

**Awal.** Titik $\ell$ berada pada ketinggian $y(\ell)=\frac{\ell^2}{2\alpha L_0}+\frac{\alpha L_0}2$ di atas ujung bawah untuk $\ell>\alpha L_0$, dan $y=\ell$ untuk bagian yang tertutup. Rata-ratanya terhadap massa: $y_{pm}=\frac1{L_0}\int_0^{L_0}y\,d\ell=L_0\left(\frac1{6\alpha}+\frac\alpha2-\frac{\alpha^2}6\right)$.

**Akhir.** Slinky tertutup, dan ujung bawahnya belum bergerak. Pusat massanya setinggi $\frac{L_0}2$.

**Selisihnya** $\frac{L_0}{6\alpha}\left(1-3\alpha+3\alpha^2-\alpha^3\right)=\frac{L_0(1-\alpha)^3}{6\alpha}$, dan ini sama dengan $\frac12gt_c^2$. Jadi $t_c=\sqrt{\frac{L_0(1-\alpha)^3}{3g\alpha}}=0.246$ s.`,
      r`We need not know the details of the collapse. It is enough to compare the positions of the centre of mass at the start and at the end, because the centre of mass falls freely.

**Start.** The point $\ell$ is at the height $y(\ell)=\frac{\ell^2}{2\alpha L_0}+\frac{\alpha L_0}2$ above the bottom for $\ell>\alpha L_0$, and at $y=\ell$ in the closed part. The average over the mass is $y_{cm}=\frac1{L_0}\int_0^{L_0}y\,d\ell=L_0\left(\frac1{6\alpha}+\frac\alpha2-\frac{\alpha^2}6\right)$.

**End.** The slinky is closed and its bottom has not moved yet. The centre of mass is at the height $\frac{L_0}2$.

**The difference** is $\frac{L_0}{6\alpha}\left(1-3\alpha+3\alpha^2-\alpha^3\right)=\frac{L_0(1-\alpha)^3}{6\alpha}$, and it equals $\frac12gt_c^2$. So $t_c=\sqrt{\frac{L_0(1-\alpha)^3}{3g\alpha}}=0.246$ s.`]),
    part([r`Sebut $\ell$ batas antara balok yang bergerak dan bagian yang masih diam. Tunjukkan bahwa laju balok itu memenuhi $v^2=A\ell+B$, dan tentukan $A$ dan $B$ dalam $g$, $L_0$, dan $\alpha$. Berapa lajunya pada saat $\ell=\frac{L_0}2$?`, r`Let $\ell$ be the boundary between the moving block and the part still at rest. Show that the speed of the block satisfies $v^2=A\ell+B$, and find $A$ and $B$ in terms of $g$, $L_0$ and $\alpha$. What is the speed when $\ell=\frac{L_0}2$?`], 'm/s', sqrt(((2 * g) / (3 * slinky)) * 0.03 + (1 / (3 * slinky) - 1) * g * 0.06),
      [r`Balok yang bergerak punya massa $m=\left(1-\frac\ell{L_0}\right)M$, dan ia membawa seluruh momentum: $mv=Mgt$. Jadi momentumnya $P$ memenuhi $\frac{dP}{dt}=Mg$.

**Laju batasnya.** Tepi bawah balok ada di ketinggian $y(\ell)$ dan tepi atasnya di $y(\ell)+(L_0-\ell)$, karena balok itu tertutup rapat. Tepi atas turun dengan laju $v$, jadi $v\,dt=-\left(\frac{dy}{d\ell}-1\right)d\ell=-\left(\frac\ell{\alpha L_0}-1\right)d\ell$.

**Gabungkan.** $P\,dP=mv\cdot Mg\,dt=-mMg\left(\frac\ell{\alpha L_0}-1\right)d\ell$. Integralkan dari $L_0$, tempat $P=0$, sampai $\ell$: $\frac{P^2}2=M^2g\int_\ell^{L_0}\left(1-\frac{\ell'}{L_0}\right)\left(\frac{\ell'}{\alpha L_0}-1\right)d\ell'$.

Hasil integralnya $\frac{(L_0-\ell)^2}{L_0}\left[\frac{L_0+2\ell}{6\alpha L_0}-\frac12\right]$. Bagi dengan $m^2=M^2\frac{(L_0-\ell)^2}{L_0^2}$: $v^2=2gL_0\left[\frac{L_0+2\ell}{6\alpha L_0}-\frac12\right]$. Jadi $A=\frac{2g}{3\alpha}$ dan $B=gL_0\left(\frac1{3\alpha}-1\right)$.

Dengan angka, $A=213.4$ m/s² dan $B=5.82$ m²/s². Di $\ell=3$ cm: $v=\sqrt{6.40+5.82}=3.50$ m/s. Perhatikan bahwa laju awalnya, di $\ell=L_0$, tidak nol melainkan $4.32$ m/s: massa yang bergerak mula-mula sangat kecil, sedangkan tarikannya berhingga.`,
      r`The moving block has mass $m=\left(1-\frac\ell{L_0}\right)M$, and it carries all the momentum: $mv=Mgt$. So its momentum $P$ satisfies $\frac{dP}{dt}=Mg$.

**Speed of the boundary.** The lower end of the block is at the height $y(\ell)$ and its upper end at $y(\ell)+(L_0-\ell)$, as the block is tightly closed. The upper end descends at the speed $v$, so $v\,dt=-\left(\frac{dy}{d\ell}-1\right)d\ell=-\left(\frac\ell{\alpha L_0}-1\right)d\ell$.

**Combine.** $P\,dP=mv\cdot Mg\,dt=-mMg\left(\frac\ell{\alpha L_0}-1\right)d\ell$. Integrate from $L_0$, where $P=0$, to $\ell$: $\frac{P^2}2=M^2g\int_\ell^{L_0}\left(1-\frac{\ell'}{L_0}\right)\left(\frac{\ell'}{\alpha L_0}-1\right)d\ell'$.

The integral is $\frac{(L_0-\ell)^2}{L_0}\left[\frac{L_0+2\ell}{6\alpha L_0}-\frac12\right]$. Divide by $m^2=M^2\frac{(L_0-\ell)^2}{L_0^2}$: $v^2=2gL_0\left[\frac{L_0+2\ell}{6\alpha L_0}-\frac12\right]$. So $A=\frac{2g}{3\alpha}$ and $B=gL_0\left(\frac1{3\alpha}-1\right)$.

In numbers $A=213.4$ m/s² and $B=5.82$ m²/s². At $\ell=3$ cm: $v=\sqrt{6.40+5.82}=3.50$ m/s. Notice that the initial speed, at $\ell=L_0$, is not zero but $4.32$ m/s: the moving mass is tiny at first, while the pull is finite.`]),
    part([r`Berapa laju balok tepat sebelum ia menghantam bagian bawah yang memang tertutup sejak awal, yaitu di $\ell=\alpha L_0$?`, r`What is the speed of the block just before it hits the lowest part, which was closed from the start, that is at $\ell=\alpha L_0$?`], 'm/s', g * sqrt((0.06 * (1 - slinky)) / (3 * g * slinky)),
      [r`Masukkan $\ell=\alpha L_0$ ke rumus bagian (e): $v^2=\frac{2gL_0}3+gL_0\left(\frac1{3\alpha}-1\right)=\frac{gL_0(1-\alpha)}{3\alpha}$, jadi $v=2.49$ m/s.

Cara lain yang lebih pendek memakai momentum: seluruh momentum $Mgt_c$ dibawa oleh massa $(1-\alpha)M$, jadi $v=\frac{gt_c}{1-\alpha}=2.49$ m/s. Kedua cara cocok.`,
      r`Insert $\ell=\alpha L_0$ into the formula of part (e): $v^2=\frac{2gL_0}3+gL_0\left(\frac1{3\alpha}-1\right)=\frac{gL_0(1-\alpha)}{3\alpha}$, so $v=2.49$ m/s.

A shorter way uses momentum: all of the momentum $Mgt_c$ is carried by the mass $(1-\alpha)M$, so $v=\frac{gt_c}{1-\alpha}=2.49$ m/s. The two agree.`]),
    part([r`Berapa laju **terkecil** bagian yang bergerak, sejak slinky dilepas sampai sebelum menyentuh lantai?`, r`What is the **smallest** speed of the moving part, from the release until just before the slinky reaches the floor?`], 'm/s', (1 - slinky) * g * sqrt((0.06 * (1 - slinky)) / (3 * g * slinky)),
      [r`Selama runtuh, $\ell$ mengecil, jadi $v^2=A\ell+B$ terus menurun sampai $2.49$ m/s. Lalu balok menumbuk bagian bawah yang massanya $\alpha M$ dan masih diam, dan keduanya menyatu.

Momentum kekal dalam tumbukan yang singkat itu: $(1-\alpha)M\cdot2.49=Mv_{min}$, jadi $v_{min}=(1-\alpha)\sqrt{A\alpha L_0+B}=2.42$ m/s.

Sesudah itu slinky jatuh bebas sebagai satu benda dan lajunya hanya bertambah. Jadi nilai terkecilnya tepat sesudah tumbukan. Nilai itu sama dengan $gt_c$, seperti seharusnya untuk pusat massa yang jatuh bebas.`,
      r`During the collapse $\ell$ decreases, so $v^2=A\ell+B$ keeps falling until the speed is $2.49$ m/s. Then the block strikes the lowest part, whose mass is $\alpha M$ and which is still at rest, and the two join.

Momentum is conserved in this short collision: $(1-\alpha)M\cdot2.49=Mv_{min}$, so $v_{min}=(1-\alpha)\sqrt{A\alpha L_0+B}=2.42$ m/s.

After that the slinky falls freely as one body and its speed only grows. So the smallest value occurs just after the collision. It equals $gt_c$, as it must for a freely falling centre of mass.`], 0.01),
    part([r`Berapa energi mekanik yang berubah menjadi panas dan bunyi, sejak slinky dilepas sampai seluruhnya tertutup?`, r`How much mechanical energy turns into heat and sound, from the release until the slinky is fully closed?`], 'J', (0.2 * g * 0.06 * (1 - slinky) ** 2 * (2 * slinky + 1)) / (6 * slinky),
      [r`**Energi gravitasi.** Pusat massa jatuh bebas sejauh $\frac12gt_c^2$, jadi energi gravitasi yang dilepas adalah $\frac12M(gt_c)^2$. Itu tepat sama dengan energi kinetik slinky sesudah tertutup, yang lajunya $gt_c$.

**Energi pegas.** Karena energi gravitasi sudah habis untuk energi kinetik, seluruh energi yang tersimpan di regangan slinky pasti terbuang dalam tumbukan antarlilitan. Hitung dengan rumus usaha dari bagian (a), untuk potongan $d\ell$ yang meregang $\frac\ell{\alpha L_0}$ kali: $dW=\frac{kL_0}2\left(\frac{\ell^2}{\alpha^2L_0^2}-1\right)d\ell$.

**Jumlahkan** dari $\alpha L_0$ sampai $L_0$, lalu pakai $kL_0=\alpha Mg$: $Q=\frac{MgL_0(1-\alpha)^2(1+2\alpha)}{6\alpha}=0.639$ J.`,
      r`**Gravitational energy.** The centre of mass falls freely through $\frac12gt_c^2$, so the gravitational energy released is $\frac12M(gt_c)^2$. That is exactly the kinetic energy of the closed slinky, which moves at $gt_c$.

**Spring energy.** Since the gravitational energy is used up as kinetic energy, all the energy stored in the stretched slinky must be lost in the collisions between coils. Compute it with the work formula of part (a), for a piece $d\ell$ stretched by the factor $\frac\ell{\alpha L_0}$: $dW=\frac{kL_0}2\left(\frac{\ell^2}{\alpha^2L_0^2}-1\right)d\ell$.

**Add up** from $\alpha L_0$ to $L_0$ and use $kL_0=\alpha Mg$: $Q=\frac{MgL_0(1-\alpha)^2(1+2\alpha)}{6\alpha}=0.639$ J.`])),
];
