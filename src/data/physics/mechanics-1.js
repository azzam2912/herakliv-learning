// Mechanics 1–4: kinematics, Newton's laws, circular motion, drag and ropes. Notation: ../notation.js. g = 9.8 m/s².
import { lesson } from '../notation.js';

export const MOTION = [
lesson('fi-kinematika', 'fi-gerak', 'Kinematika ¦ Kinematics', 'Dari percepatan ke kecepatan ke posisi: dua integral. Lalu lintasan terjauh, dan gerak dilihat dari kendaraan lain. ¦ From acceleration to velocity to position: two integrals. Then the longest throw, and motion seen from another vehicle.', String.raw`
. Kinematika belum bertanya **kenapa** benda bergerak. Ia cuma menghubungkan tiga fungsi waktu: posisi $\vec r$, kecepatan $\vec v=\dot{\vec r}$, percepatan $\vec a=\dot{\vec v}$. Kalau salah satunya diketahui bersama keadaan awal, dua lainnya ketemu. ¦ Kinematics does not ask **why** things move. It only links three functions of time: position $\vec r$, velocity $\vec v=\dot{\vec r}$, acceleration $\vec a=\dot{\vec v}$. Know one of them and the initial state, and the other two follow.
# Dua integral ¦ Two integrals
{! Untuk percepatan tetap: $x=x_0+v_0t+\frac12at^2$ dan $v^2-v_0^2=2a(x-x_0)$. ¦ For constant acceleration: $x=x_0+v_0t+\frac12at^2$ and $v^2-v_0^2=2a(x-x_0)$.
. **Asumsi:** $a$ tetap sepanjang selang waktunya, gerak di satu garis. ¦ **Assumption:** $a$ is constant over the whole interval, motion along one line.
. $v=v_0+\int_0^ta\,dt'=v_0+at$, lalu $x=x_0+\int_0^t(v_0+at')dt'$ memberi yang pertama. ¦ $v=v_0+\int_0^ta\,dt'=v_0+at$, then $x=x_0+\int_0^t(v_0+at')dt'$ gives the first.
. Yang kedua tanpa waktu: $a=\frac{dv}{dt}=v\frac{dv}{dx}$, jadi $\int v\,dv=\int a\,dx$. $\blacksquare$ ¦ The second, without time: $a=\frac{dv}{dt}=v\frac{dv}{dx}$, so $\int v\,dv=\int a\,dx$. $\blacksquare$
. **Batas berlakunya:** begitu $a$ berubah (pegas, hambatan udara), kedua rumus gugur. Yang tetap benar cuma integralnya, dan $a=v\frac{dv}{dx}$. ¦ **Where it stops:** once $a$ varies (springs, drag) both formulas fail. Only the integrals stay true, and $a=v\frac{dv}{dx}$.
}
{= Kereta mulai dari diam dengan $a=6-2t$ m/s². Kapan ia paling cepat, kapan berhenti lagi, dan di mana? ¦ A cart starts from rest with $a=6-2t$ m/s². When is it fastest, when does it stop again, and where?
. $v=6t-t^2$, paling besar di $t=3$ s: 9 m/s. Berhenti di $t=6$ s. $x=3t^2-\frac{t^3}3=108-72=36$ m. ¦ $v=6t-t^2$, largest at $t=3$ s: 9 m/s. It stops at $t=6$ s. $x=3t^2-\frac{t^3}3=108-72=36$ m.
}
# Lintasan terjauh ¦ The longest throw
. Tanpa udara, gerak mendatar dan tegak nggak saling tahu: $x=v\cos\theta\,t$, $y=v\sin\theta\,t-\frac12gt^2$. Hapus $t$: ¦ Without air, horizontal and vertical motion ignore each other: $x=v\cos\theta\,t$, $y=v\sin\theta\,t-\frac12gt^2$. Eliminate $t$:
= y=x\tan\theta-\frac{gx^2}{2v^2}\left(1+\tan^2\theta\right)
{! Titik yang bisa dicapai dengan laju $v$ persis yang ada di bawah parabola $y=\frac{v^2}{2g}-\frac{gx^2}{2v^2}$. ¦ The points reachable with speed $v$ are exactly those under the parabola $y=\frac{v^2}{2g}-\frac{gx^2}{2v^2}$.
. **Asumsi:** tanpa hambatan udara, $g$ tetap, sudut bebas dipilih. ¦ **Assumption:** no air resistance, constant $g$, any angle allowed.
. Untuk $(x,y)$ tertentu, persamaan di atas kuadrat dalam $u=\tan\theta$: $\frac{gx^2}{2v^2}u^2-xu+\left(y+\frac{gx^2}{2v^2}\right)=0$. Sudutnya ada tepat kalau diskriminannya $\ge0$: ¦ For given $(x,y)$ the equation above is quadratic in $u=\tan\theta$: $\frac{gx^2}{2v^2}u^2-xu+\left(y+\frac{gx^2}{2v^2}\right)=0$. An angle exists exactly when the discriminant is $\ge0$:
= x^2-\frac{2gx^2}{v^2}\left(y+\frac{gx^2}{2v^2}\right)\ge0\ \Leftrightarrow\ y\le\frac{v^2}{2g}-\frac{gx^2}{2v^2}\quad\blacksquare
. Di tepinya kedua sudut menyatu: $\tan\theta=\frac{v^2}{gx}$. ¦ On the edge the two angles merge: $\tan\theta=\frac{v^2}{gx}$.
. **Batas berlakunya:** bola golf terbang lebih jauh dari ini karena putarannya memberi gaya angkat, dan bulu tangkis jauh lebih pendek. ¦ **Where it stops:** a golf ball flies further because its spin gives lift, and a shuttlecock falls far shorter.
}
& fi-lintasan Lintasan dengan laju 20 m/s dan parabola batasnya. Geser sudutnya. ¦ Trajectories at 20 m/s and the limiting parabola. Move the angle.
{= Lempar batu dengan laju 20 m/s mendaki lereng $30°$. Sudut mana yang paling jauh, dan sejauh apa? ¦ You throw a stone at 20 m/s up a $30°$ slope. Which angle goes furthest, and how far?
. Potong parabola batas dengan $x=R\cos\beta$, $y=R\sin\beta$: $R=\frac{v^2}{g(1+\sin\beta)}=\frac{40.8}{1.5}=27.2$ m. ¦ Cut the limiting parabola with $x=R\cos\beta$, $y=R\sin\beta$: $R=\frac{v^2}{g(1+\sin\beta)}=\frac{40.8}{1.5}=27.2$ m.
. $\tan\theta=\frac{v^2}{gR\cos\beta}=\frac{1+\sin\beta}{\cos\beta}$, jadi $\theta=45°+\frac\beta2=60°$: tepat membagi dua sudut antara lereng dan garis tegak. ¦ $\tan\theta=\frac{v^2}{gR\cos\beta}=\frac{1+\sin\beta}{\cos\beta}$, so $\theta=45°+\frac\beta2=60°$: exactly halfway between the slope and the vertical.
}
# Gerak relatif ¦ Relative motion
. $\vec v_{A/C}=\vec v_{A/B}+\vec v_{B/C}$. Pilih pengamat yang membuat soalnya diam. ¦ $\vec v_{A/C}=\vec v_{A/B}+\vec v_{B/C}$. Choose the observer for whom the problem stands still.
. Sungai selebar 100 m, arus 3 m/s, perahu 4 m/s. Hadapkan lurus ke seberang: 25 s, hanyut 75 m. Mau mendarat tepat di seberang: $\sqrt{4^2-3^2}=2.65$ m/s, 37.8 s. ¦ A river 100 m wide flows at 3 m/s, the boat does 4 m/s. Point straight across: 25 s, drifting 75 m. To land exactly opposite: $\sqrt{4^2-3^2}=2.65$ m/s, 37.8 s.
# Tantangan ¦ Challenges
{ Laju terkecil untuk melempar bola lewat puncak tembok setinggi 6 m yang berjarak 8 m? ¦ The smallest speed that throws a ball over the top of a wall 6 m high and 8 m away?
. Titik $(d,h)$ harus ada tepat di parabola batas: $v^4-2ghv^2-g^2d^2=0$, $v^2=g\left(h+\sqrt{h^2+d^2}\right)=9.8\cdot16$, $v=12.5$ m/s. ¦ The point $(d,h)$ must lie on the limiting parabola: $v^4-2ghv^2-g^2d^2=0$, $v^2=g\left(h+\sqrt{h^2+d^2}\right)=9.8\cdot16$, $v=12.5$ m/s.
}
{ Empat semut di sudut persegi bersisi $a$ masing-masing selalu mengejar tetangganya dengan laju $v$. Kapan mereka bertemu? ¦ Four ants at the corners of a square of side $a$ each always chase their neighbour at speed $v$. When do they meet?
. Dari simetri mereka selalu membentuk persegi yang menyusut. Gerak yang dikejar tegak lurus garis penghubung, jadi jaraknya berkurang dengan laju tepat $v$: $t=\frac av$. Untuk segi-$n$: $\frac{a}{v\left(1-\cos\frac{2\pi}n\right)}$. ¦ By symmetry they always form a shrinking square. The target moves at right angles to the line between them, so the distance shrinks at exactly $v$: $t=\frac av$. For an $n$-gon: $\frac{a}{v\left(1-\cos\frac{2\pi}n\right)}$.
}
{ Buktikan bahwa dari titik $O$, semua luncuran lurus tanpa gesek yang dilepas bersamaan ke berbagai arah ada di satu **lingkaran** pada tiap saat. ¦ Prove that beads released together from $O$ along frictionless straight chutes in all directions lie on one **circle** at every moment.
. Luncuran bersudut $\phi$ dari garis tegak: jaraknya $s=\frac12g\cos\phi\,t^2$. Itu persamaan polar lingkaran lewat $O$ dengan garis tengah $\frac12gt^2$ tegak ke bawah. $\blacksquare$ ¦ A chute at angle $\phi$ from the vertical: distance $s=\frac12g\cos\phi\,t^2$. That is the polar equation of a circle through $O$ with vertical diameter $\frac12gt^2$. $\blacksquare$
. Jalur tercepat dari titik ke lereng: cari lingkaran seperti itu yang menyinggung lerengnya. ¦ The quickest chute from a point to a slope: find such a circle tangent to the slope.
}
? Grafik $v(t)$: luas di bawahnya adalah... ¦ The area under a $v(t)$ graph is...
+ perpindahan ¦ displacement
- percepatan ¦ acceleration
- gaya ¦ force
- laju rata-rata ¦ average speed
^ $\int v\,dt$.
? Kecepatan awal dijadikan dua kali, pengeremannya sama. Jarak berhentinya? ¦ Twice the initial speed, the same braking. The stopping distance?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- 8 kali ¦ 8 times
- Sama ¦ The same
^ $\frac{v^2}{2a}$.
? Dua sudut memberi jarak mendatar yang sama. Kalau satunya $25°$, yang lain? ¦ Two angles give the same range on level ground. One is $25°$; the other?
+ $65°$
- $45°$
- $50°$
- $75°$
^ $\sin2\theta$ simetris di sekitar $45°$. ¦ $\sin2\theta$ is symmetric about $45°$.
? Di puncak lintasan bola, percepatannya? ¦ At the top of a ball's path its acceleration is?
+ $g$ ke bawah ¦ $g$ downwards
- 0
- $g$ mendatar ¦ $g$ horizontal
- Searah kecepatannya ¦ Along its velocity
^ Yang nol hanya komponen tegak kecepatannya. ¦ Only the vertical velocity is zero.
? Hujan jatuh tegak 8 m/s, kamu lari 6 m/s. Payungnya dimiringkan berapa dari tegak? ¦ Rain falls vertically at 8 m/s and you run at 6 m/s. How far from vertical do you tilt the umbrella?
+ $36.9°$
- $53.1°$
- $45°$
- $0°$
^ $\tan\phi=\frac68$.
? $a=-kv$ dengan $k$ tetap. Rumus $v^2-v_0^2=2ax$...? ¦ $a=-kv$ with constant $k$. The formula $v^2-v_0^2=2ax$...?
+ Nggak berlaku; pakai $v\frac{dv}{dx}=-kv$ ¦ Fails; use $v\frac{dv}{dx}=-kv$
- Berlaku dengan $a=-kv_0$ ¦ Holds with $a=-kv_0$
- Berlaku kalau $x$ kecil saja, tanpa galat ¦ Holds without error for small $x$
- Berlaku dengan $a$ rata-rata waktu ¦ Holds with the time average of $a$
^ Hasilnya $v=v_0-kx$: berhenti di $\frac{v_0}k$. ¦ It gives $v=v_0-kx$: it stops at $\frac{v_0}k$.
`),

lesson('fi-newton', 'fi-gerak', 'Hukum Newton dan gaya kendala ¦ Newton\'s laws and constraint forces', 'Gambar satu benda, tulis semua gaya padanya, samakan dengan $m\\vec a$. Lalu biarkan tali dan bidang yang bicara. ¦ Draw one body, write every force on it, set it equal to $m\\vec a$. Then let the strings and surfaces speak.', String.raw`
. Tiga kalimat Newton: (1) ada kerangka tempat benda bebas bergerak lurus beraturan, (2) di kerangka itu $\sum\vec F=m\vec a$, (3) gaya selalu berpasangan, sama besar dan berlawanan, di **dua benda berbeda**. ¦ Newton in three sentences: (1) there are frames in which a free body moves uniformly, (2) in them $\sum\vec F=m\vec a$, (3) forces come in pairs, equal and opposite, on **two different bodies**.
{! Kalau hukum kedua berlaku di satu kerangka, ia berlaku di semua kerangka yang bergerak lurus beraturan terhadapnya. ¦ If the second law holds in one frame, it holds in every frame moving uniformly relative to it.
. **Asumsi:** waktu dan massa sama untuk semua pengamat, dan gaya hanya bergantung pada jarak dan kecepatan **relatif** antarbenda. ¦ **Assumption:** time and mass are the same for all observers, and forces depend only on distances and **relative** velocities of bodies.
. $\vec r'=\vec r-\vec Vt$, jadi $\vec v'=\vec v-\vec V$ dan $\vec a'=\vec a$. Selisih posisi dan selisih kecepatan nggak berubah, jadi $\vec F'=\vec F$. $\blacksquare$ ¦ $\vec r'=\vec r-\vec Vt$, so $\vec v'=\vec v-\vec V$ and $\vec a'=\vec a$. Differences of position and velocity are unchanged, so $\vec F'=\vec F$. $\blacksquare$
. **Batas berlakunya:** di kerangka yang dipercepat $\vec A$ harus ditambah gaya semu $-m\vec A$. Dan dekat laju cahaya waktunya sendiri berubah. ¦ **Where it stops:** in a frame accelerating at $\vec A$ you must add a fictitious force $-m\vec A$. And near the speed of light time itself changes.
}
# Resep yang selalu jalan ¦ A recipe that always works
* Pilih satu benda. Gambar **hanya** gaya yang bekerja padanya, dari benda lain yang bisa kamu sebut namanya. ¦ Choose one body. Draw **only** forces acting on it, from other bodies you can name.
* Pilih sumbu searah percepatannya. Tulis $\sum F=ma$ per sumbu. ¦ Choose axes along its acceleration. Write $\sum F=ma$ per axis.
* Tulis kendalanya: tali tak mulur, benda tetap di bidang. Hitung: jumlah persamaan harus sama dengan jumlah yang dicari. ¦ Write the constraints: strings do not stretch, bodies stay on surfaces. Count: as many equations as unknowns.
| Gaya ¦ Force | Rumusnya ¦ Its formula | Sering salah ¦ Often wrong
| Normal | Dari kendala ¦ From the constraint | Bukan selalu $mg$ ¦ Not always $mg$
| Tegangan tali ¦ Tension | Dari kendala ¦ From the constraint | Bukan berat beban ¦ Not the load's weight
| Gesek statis ¦ Static friction | $f\le\mu_sN$ | Bukan $=\mu_sN$, kecuali di batas slip ¦ Not $=\mu_sN$, except on the verge of slipping
| Gesek kinetis ¦ Kinetic friction | $f=\mu_kN$ | Arahnya melawan gerak **relatif** ¦ Against the **relative** motion
{= Balok di lereng $30°$, $\mu_s=0.4$, $\mu_k=0.3$. Apakah ia meluncur, dan seberapa cepat? ¦ A block on a $30°$ slope, $\mu_s=0.4$, $\mu_k=0.3$. Does it slide, and how fast?
. Diam butuh $mg\sin\theta\le\mu_smg\cos\theta$, yaitu $\tan\theta\le\mu_s$. $0.577>0.4$: meluncur, $a=g(\sin\theta-\mu_k\cos\theta)=2.35$ m/s². Massanya hilang. ¦ Rest needs $mg\sin\theta\le\mu_smg\cos\theta$, that is $\tan\theta\le\mu_s$. $0.577>0.4$: it slides, $a=g(\sin\theta-\mu_k\cos\theta)=2.35$ m/s². The mass drops out.
}
# Katrol dan kendala ¦ Pulleys and constraints
{! Untuk tali ringan tak mulur di katrol ringan tanpa gesekan, tegangannya sama di kedua sisi, dan percepatan bebannya mengikuti dari panjang tali yang tetap. ¦ For a light unstretchable string on a light frictionless pulley, the tension is equal on both sides, and the loads' accelerations follow from the fixed length.
. **Asumsi:** massa tali dan katrol diabaikan. ¦ **Assumption:** string and pulley have negligible mass.
. Potongan tali bermassa nol: $T_1-T_2=0\cdot a$. Katrol bermassa nol dengan poros licin: torsi totalnya juga nol. ¦ A massless piece of string: $T_1-T_2=0\cdot a$. A massless pulley on a smooth axle: its net torque is zero too.
. Untuk katrol **bergerak** yang ditopang dua utas tali, dengan beban $m_1$ di ujung satunya: $x_1+2x_2=$ tetap, jadi $a_1=-2a_2$. $\blacksquare$ ¦ For a **moving** pulley held by two strands, with $m_1$ on the other end: $x_1+2x_2=$ constant, so $a_1=-2a_2$. $\blacksquare$
. **Batas berlakunya:** kalau katrolnya bermassa, $T_1\ne T_2$, dan selisihnya memutar katrol (materi rotasi). ¦ **Where it stops:** if the pulley has mass, $T_1\ne T_2$, and the difference turns it (the rotation lesson).
}
{= $m_1=2$ kg tergantung di ujung tali, $m_2=3$ kg di katrol bergerak. Cari percepatan dan tegangannya. ¦ $m_1=2$ kg hangs on the string's end, $m_2=3$ kg on the moving pulley. Find the acceleration and the tension.
. $m_1g-T=m_1a_1$ dan $2T-m_2g=m_2\frac{a_1}2$. Hapus $T$: ¦ $m_1g-T=m_1a_1$ and $2T-m_2g=m_2\frac{a_1}2$. Eliminate $T$:
= a_1=\frac{2(2m_1-m_2)}{4m_1+m_2}g=1.78\ \text{m/s}^2,\quad T=16.0\ \text{N}
. Setimbang kalau $m_2=2m_1$, sesuai harapan: katrol bergerak menggandakan gaya. ¦ Balanced when $m_2=2m_1$, as expected: a moving pulley doubles the force.
}
# Tantangan ¦ Challenges
{ Menarik peti seberat $mg$ di lantai dengan gesekan $\mu$. Sudut tarikan mana yang paling hemat gaya? ¦ You pull a crate of weight $mg$ over a floor with friction $\mu$. Which pulling angle needs the least force?
. $F\cos\theta=\mu(mg-F\sin\theta)$, jadi $F=\frac{\mu mg}{\cos\theta+\mu\sin\theta}$. Penyebutnya paling besar $\sqrt{1+\mu^2}$ di $\tan\theta=\mu$. ¦ $F\cos\theta=\mu(mg-F\sin\theta)$, so $F=\frac{\mu mg}{\cos\theta+\mu\sin\theta}$. The denominator is at most $\sqrt{1+\mu^2}$, at $\tan\theta=\mu$.
. Untuk $\mu=0.5$: $26.6°$, dan gayanya $0.447mg$, bukan $0.5mg$. ¦ For $\mu=0.5$: $26.6°$, and the force is $0.447mg$, not $0.5mg$.
}
{ Balok $m$ di atas baji $M$ bersudut $\theta$. Semuanya licin. Cari percepatan baji. ¦ A block $m$ on a wedge $M$ of angle $\theta$. Everything is smooth. Find the wedge's acceleration.
. Di kerangka baji (dipercepat $A$), balok merasakan gaya semu $mA$ dan nggak bergerak tegak lurus bidang: $N=mg\cos\theta-mA\sin\theta$. Baji: $N\sin\theta=MA$. ¦ In the wedge's frame (accelerating at $A$) the block feels a fictitious force $mA$ and does not move perpendicular to the surface: $N=mg\cos\theta-mA\sin\theta$. The wedge: $N\sin\theta=MA$.
= A=\frac{mg\sin\theta\cos\theta}{M+m\sin^2\theta}
. Periksa: $M\to\infty$ memberi 0, dan $\theta\to0$ atau $90°$ juga. ¦ Check: $M\to\infty$ gives 0, and so do $\theta\to0$ and $90°$.
}
{ Balok $m$ di atas papan $M$ di lantai licin, gesekan antara keduanya $\mu$. Gaya terbesar supaya mereka tetap bersama, kalau ditarik di papan? Kalau ditarik di balok? ¦ A block $m$ lies on a plank $M$ on a smooth floor, with friction $\mu$ between them. The largest force that keeps them together, pulling the plank? Pulling the block?
. Tarik papan: balok hanya digerakkan gesekan, $a\le\mu g$, jadi $F\le\mu(m+M)g$. ¦ Pulling the plank: only friction moves the block, $a\le\mu g$, so $F\le\mu(m+M)g$.
. Tarik balok: papan yang digerakkan gesekan, $a\le\frac{\mu mg}M$, jadi $F\le\frac{\mu m(m+M)g}M$. Taplak meja ditarik cepat justru untuk melewati batas pertama. ¦ Pulling the block: now friction moves the plank, $a\le\frac{\mu mg}M$, so $F\le\frac{\mu m(m+M)g}M$. A tablecloth is jerked precisely to exceed the first limit.
}
? Buku diam di meja. Pasangan aksi-reaksi berat buku adalah... ¦ A book rests on a table. The reaction partner of its weight is...
+ tarikan buku pada Bumi ¦ the book's pull on the Earth
- gaya normal dari meja ¦ the normal force of the table
- tekanan buku ke meja ¦ the book's push on the table
- gesekan ¦ friction
^ Pasangan selalu jenis gaya yang sama, di dua benda. ¦ Partners are the same kind of force, on two bodies.
? Lift naik dan melambat 2 m/s². Orang 60 kg. Timbangannya? ¦ A lift moves up while slowing at 2 m/s². A 60 kg person. The scale shows?
+ 468 N
- 588 N
- 708 N
- 120 N
^ $m(g-2)$.
? Dua beban 3 kg dan 5 kg di katrol tetap. Percepatannya? ¦ Loads of 3 kg and 5 kg over a fixed pulley. The acceleration?
+ 2.45 m/s²
- 9.8 m/s²
- 4.9 m/s²
- 3.7 m/s²
^ $\frac{2}{8}g$.
? Tegangan tali di soal itu? ¦ The tension in that problem?
+ 36.8 N
- 49 N
- 29.4 N
- 78.4 N
^ $\frac{2m_1m_2}{m_1+m_2}g$, di antara kedua beratnya. ¦ $\frac{2m_1m_2}{m_1+m_2}g$, between the two weights.
? Peti 10 kg diam, didorong 20 N, $\mu_s=0.5$. Gesekannya? ¦ A 10 kg crate at rest is pushed with 20 N, $\mu_s=0.5$. The friction?
+ 20 N
- 49 N
- 0
- 98 N
^ Statis: secukupnya, sampai batas 49 N. ¦ Static: just enough, up to 49 N.
? Bandul di mobil yang dipercepat $a$ miring dengan sudut? ¦ A pendulum in a car accelerating at $a$ tilts by?
+ $\arctan\frac ag$
- $\arcsin\frac ag$
- $\arctan\frac ga$
- $\arccos\frac ag$
^ Gravitasi efektif $(-a,-g)$. ¦ The effective gravity is $(-a,-g)$.
`),

lesson('fi-melingkar', 'fi-gerak', 'Gerak melingkar ¦ Circular motion', 'Berbelok adalah percepatan, walau lajunya tetap. Dari tikungan jalan sampai satelit. ¦ Turning is acceleration, even at constant speed. From road bends to satellites.', String.raw`
. Benda yang melingkar terus-menerus "jatuh" ke arah pusat. Pertanyaannya selalu sama: gaya **nyata** mana yang menyediakan percepatan itu? ¦ A body going round keeps "falling" towards the centre. The question is always the same: which **real** force supplies that acceleration?
# Percepatan di koordinat polar ¦ Acceleration in polar coordinates
{! $\vec a=\left(\ddot r-r\dot\theta^2\right)\hat r+\left(r\ddot\theta+2\dot r\dot\theta\right)\hat\theta$. ¦ $\vec a=\left(\ddot r-r\dot\theta^2\right)\hat r+\left(r\ddot\theta+2\dot r\dot\theta\right)\hat\theta$.
. **Asumsi:** gerak di bidang, $r$ dan $\theta$ punya turunan kedua. ¦ **Assumption:** motion in a plane, $r$ and $\theta$ twice differentiable.
. $\hat r=(\cos\theta,\sin\theta)$ dan $\hat\theta=(-\sin\theta,\cos\theta)$, jadi $\dot{\hat r}=\dot\theta\hat\theta$ dan $\dot{\hat\theta}=-\dot\theta\hat r$. ¦ $\hat r=(\cos\theta,\sin\theta)$ and $\hat\theta=(-\sin\theta,\cos\theta)$, so $\dot{\hat r}=\dot\theta\hat\theta$ and $\dot{\hat\theta}=-\dot\theta\hat r$.
. $\vec v=\dot r\hat r+r\dot\theta\hat\theta$. Turunkan sekali lagi dan kumpulkan. $\blacksquare$ ¦ $\vec v=\dot r\hat r+r\dot\theta\hat\theta$. Differentiate again and collect. $\blacksquare$
. Untuk $r$ tetap: $-r\omega^2=-\frac{v^2}r$ ke pusat, dan $r\dot\omega$ sepanjang lintasan. ¦ For constant $r$: $-r\omega^2=-\frac{v^2}r$ towards the centre, and $r\dot\omega$ along the path.
. **Batas berlakunya:** kalau lintasannya bukan lingkaran, "$\frac{v^2}r$" memakai jari-jari **kelengkungan** setempat, bukan jarak ke titik asal. ¦ **Where it stops:** if the path is no circle, "$\frac{v^2}r$" uses the local radius of **curvature**, not the distance to the origin.
}
# Tikungan ¦ Bends
{! Di tikungan berjari-jari $r$ dengan kemiringan $\theta$ dan gesekan $\mu$, laju terbesar tanpa slip memenuhi $v^2=rg\frac{\tan\theta+\mu}{1-\mu\tan\theta}$. ¦ On a bend of radius $r$ banked at $\theta$ with friction $\mu$, the top speed without slipping obeys $v^2=rg\frac{\tan\theta+\mu}{1-\mu\tan\theta}$.
. **Asumsi:** mobil dianggap titik, gesekan di batasnya dan mengarah **ke bawah** lereng, $\mu\tan\theta<1$. ¦ **Assumption:** the car is a point, friction is at its limit and points **down** the bank, $\mu\tan\theta<1$.
. Tegak: $N\cos\theta-\mu N\sin\theta=mg$. Mendatar: $N\sin\theta+\mu N\cos\theta=\frac{mv^2}r$. Bagi. $\blacksquare$ ¦ Vertical: $N\cos\theta-\mu N\sin\theta=mg$. Horizontal: $N\sin\theta+\mu N\cos\theta=\frac{mv^2}r$. Divide. $\blacksquare$
. **Batas berlakunya:** kalau $\mu\tan\theta\ge1$, mobil nggak pernah slip ke luar secepat apa pun; ban dan mesinnya yang menyerah. Laju terkecil: ganti $\mu\to-\mu$. ¦ **Where it stops:** if $\mu\tan\theta\ge1$ the car never slips outwards at any speed; tyres and engine give up first. The lowest speed: replace $\mu\to-\mu$.
}
{= Tikungan 50 m miring $15°$ dengan $\mu=0.6$. Laju terbesarnya? Dan laju yang nggak butuh gesekan? ¦ A 50 m bend banked at $15°$ with $\mu=0.6$. Its top speed? And the speed that needs no friction?
. $\frac{0.268+0.6}{1-0.161}=1.034$: $v=\sqrt{490\cdot1.034}=22.5$ m/s $=81$ km/jam. Tanpa gesekan: $\sqrt{490\cdot0.268}=11.5$ m/s. ¦ $\frac{0.268+0.6}{1-0.161}=1.034$: $v=\sqrt{490\cdot1.034}=22.5$ m/s $=81$ km/h. Without friction: $\sqrt{490\cdot0.268}=11.5$ m/s.
}
# Orbit ¦ Orbits
. Gravitasi $\frac{GMm}{r^2}$ menyediakan $m\omega^2r$, jadi $\omega^2r^3=GM$: kuadrat periode sebanding pangkat tiga jari-jari. $GM=gR^2$ membuatmu nggak perlu tahu massa Bumi. ¦ Gravity $\frac{GMm}{r^2}$ supplies $m\omega^2r$, so $\omega^2r^3=GM$: the square of the period goes as the cube of the radius. $GM=gR^2$ saves you from needing the Earth's mass.
{= Seberapa jauh satelit geostasioner ($T=86\,164$ s, $R=6371$ km)? ¦ How far away is a geostationary satellite ($T=86\,164$ s, $R=6371$ km)?
= r=\left(\frac{gR^2T^2}{4\pi^2}\right)^{1/3}=4.21\cdot10^7\ \text{m}
. Kira-kira 6.6 kali jari-jari Bumi. Sinyal pulang-pergi butuh sekitar 0.24 s: itulah jeda di telepon satelit. ¦ About 6.6 Earth radii. A signal needs about 0.24 s up and down: the pause in a satellite call.
}
. Astronot melayang bukan karena nggak ada gravitasi (di 400 km masih 89%), tapi karena ia dan stasiunnya jatuh bersama. ¦ Astronauts float not because there is no gravity (89% remains at 400 km) but because they and their station fall together.
# Tantangan ¦ Challenges
{ Manik di gelang berjari-jari $R$ yang diputar $\omega$ di garis tengah tegaknya. Di sudut mana ia bisa diam terhadap gelang? ¦ A bead on a hoop of radius $R$ spun at $\omega$ about its vertical diameter. At which angle can it rest relative to the hoop?
. Normal: $N\cos\theta=mg$, $N\sin\theta=m\omega^2R\sin\theta$. Jadi $\sin\theta=0$ atau $\cos\theta=\frac g{\omega^2R}$. ¦ Normal: $N\cos\theta=mg$, $N\sin\theta=m\omega^2R\sin\theta$. So $\sin\theta=0$ or $\cos\theta=\frac g{\omega^2R}$.
. Yang kedua baru ada kalau $\omega^2>\frac gR$. Di bawah itu manik tetap di dasar: solusinya **bercabang** di satu nilai kritis, seperti transisi fase. Pengatur Watt di mesin uap memakai ini. ¦ The second exists only when $\omega^2>\frac gR$. Below that the bead stays at the bottom: the solution **branches** at a critical value, like a phase transition. Watt's governor on steam engines uses it.
}
{ Bandul kerucut: tali $L$, sudut $\theta$. Cari periodenya, dan bandingkan dengan ayunan kecil biasa. ¦ The conical pendulum: string $L$, angle $\theta$. Find its period, and compare with small swings.
. $\tan\theta=\frac{\omega^2L\sin\theta}g$, jadi $T=2\pi\sqrt{\frac{L\cos\theta}g}$. Untuk sudut kecil sama dengan bandul biasa: gerak melingkar adalah dua ayunan tegak lurus sekaligus. ¦ $\tan\theta=\frac{\omega^2L\sin\theta}g$, so $T=2\pi\sqrt{\frac{L\cos\theta}g}$. For small angles it equals the ordinary pendulum: circular motion is two perpendicular swings at once.
}
{ Manik di batang mendatar licin yang diputar $\omega$ tetap, mulai diam di jarak $r_0$. Cari $r(t)$ dan gaya batangnya. ¦ A bead on a smooth horizontal rod spun at constant $\omega$ starts at rest at distance $r_0$. Find $r(t)$ and the rod's force.
. Nggak ada gaya radial: $\ddot r=\omega^2r$, jadi $r=r_0\cosh\omega t$. Gaya samping: $2m\dot r\omega=2mr_0\omega^2\sinh\omega t$. ¦ No radial force: $\ddot r=\omega^2r$, so $r=r_0\cosh\omega t$. The sideways force: $2m\dot r\omega=2mr_0\omega^2\sinh\omega t$.
. Ia terlempar keluar **tanpa** gaya keluar. "Gaya sentrifugal" hanya ada di kerangka batangnya. ¦ It is flung outwards with **no** outward force. The "centrifugal force" exists only in the rod's frame.
}
? Mobil melaju tetap 20 m/s di tikungan 80 m. Percepatannya? ¦ A car goes round an 80 m bend at a steady 20 m/s. Its acceleration?
+ 5 m/s² ke pusat ¦ 5 m/s² towards the centre
- 0
- 5 m/s² ke luar ¦ 5 m/s² outwards
- 0.25 m/s² ke depan ¦ 0.25 m/s² forwards
^ $\frac{v^2}r$.
? Ember air diputar tegak, jari-jari 1 m. Laju terkecil di puncak supaya nggak tumpah? ¦ A bucket swung in a vertical circle of 1 m. The least speed at the top that spills nothing?
+ 3.1 m/s
- 9.8 m/s
- 4.4 m/s
- 2.2 m/s
^ $\sqrt{gr}$.
? Orbit dengan jari-jari 4 kali lebih besar. Periodenya? ¦ An orbit of 4 times the radius. Its period?
+ 8 kali ¦ 8 times
- 4 kali ¦ 4 times
- 16 kali ¦ 16 times
- 2 kali ¦ 2 times
^ $4^{3/2}$.
? Lajunya di orbit itu? ¦ The speed in that orbit?
+ Setengah ¦ Half
- Dua kali ¦ Twice
- Seperempat ¦ A quarter
- Sama ¦ The same
^ $v=\sqrt{\frac{GM}r}$.
? $r=r_0+ut$ dan $\dot\theta=\omega$ tetap. Percepatan searah $\hat\theta$? ¦ $r=r_0+ut$ with constant $\dot\theta=\omega$. The acceleration along $\hat\theta$?
+ $2u\omega$
- 0
- $u\omega$
- $r\omega^2$
^ Suku Coriolis. ¦ The Coriolis term.
? Di puncak jembatan cembung berjari-jari $r$, gaya normal mobil? ¦ On top of a humped bridge of radius $r$, the normal force on a car?
+ $m\left(g-\frac{v^2}r\right)$
- $mg$
- $m\left(g+\frac{v^2}r\right)$
- $\frac{mv^2}r$
^ Pusatnya di bawah. ¦ The centre is below.
`),

lesson('fi-hambat', 'fi-gerak', 'Gaya hambat dan benda kontinu ¦ Drag and continuous bodies', 'Udara melawan dengan $v$ atau $v^2$. Tali yang berat punya tegangan berbeda di tiap titik. Dua-duanya jadi persamaan diferensial. ¦ Air resists with $v$ or $v^2$. A heavy rope has a different tension at every point. Both become differential equations.', String.raw`
. Benda kecil dan lambat merasakan kekentalan: $F=bv$. Benda besar dan cepat menyingkirkan udara: $F=\frac12C\rho Av^2$. Yang menentukan adalah bilangan Reynolds. ¦ Small slow bodies feel viscosity: $F=bv$. Large fast ones push air aside: $F=\frac12C\rho Av^2$. The Reynolds number decides.
# Jatuh dengan hambatan ¦ Falling with drag
{! Dengan hambatan linear, benda yang dijatuhkan memenuhi $v=v_\infty\left(1-e^{-t/\tau}\right)$ dengan $v_\infty=\frac{mg}b$ dan $\tau=\frac mb$. ¦ With linear drag a dropped body obeys $v=v_\infty\left(1-e^{-t/\tau}\right)$ with $v_\infty=\frac{mg}b$ and $\tau=\frac mb$.
. **Asumsi:** $F=bv$ sepanjang geraknya (bilangan Reynolds jauh di bawah 1), gaya apung sudah masuk ke $g$. ¦ **Assumption:** $F=bv$ all along (Reynolds number well below 1), buoyancy absorbed into $g$.
. $m\dot v=mg-bv$, atau $\tau\dot v=v_\infty-v$. $u=v_\infty-v$ memenuhi $\dot u=-\frac u\tau$, jadi $u=v_\infty e^{-t/\tau}$. $\blacksquare$ ¦ $m\dot v=mg-bv$, or $\tau\dot v=v_\infty-v$. $u=v_\infty-v$ obeys $\dot u=-\frac u\tau$, so $u=v_\infty e^{-t/\tau}$. $\blacksquare$
. Persamaannya persis pengisian kapasitor: $v_\infty$ jadi tegangan sumber, $\tau=\frac mb$ jadi $RC$. ¦ It is exactly the charging of a capacitor: $v_\infty$ is the source voltage, $\tau=\frac mb$ is $RC$.
. **Batas berlakunya:** untuk hambatan kuadrat $v=v_\infty\tanh\frac{gt}{v_\infty}$ dengan $v_\infty=\sqrt{\frac{mg}c}$: mendekatinya lebih cepat, tapi nggak ada $\tau$ yang bebas dari $v_\infty$. ¦ **Where it stops:** for quadratic drag $v=v_\infty\tanh\frac{gt}{v_\infty}$ with $v_\infty=\sqrt{\frac{mg}c}$: it gets there faster, but there is no $\tau$ independent of $v_\infty$.
}
{= Tetes kabut berjari-jari 1 µm (Stokes: $b=6\pi\eta r$, $\eta=1.8\cdot10^{-5}$ Pa s) dan tetes hujan berjari-jari 1 mm ($C=0.5$). Berapa kecepatan akhirnya? ¦ A fog droplet of radius 1 µm (Stokes: $b=6\pi\eta r$, $\eta=1.8\cdot10^{-5}$ Pa s) and a raindrop of radius 1 mm ($C=0.5$). Their terminal speeds?
. Kabut: $v_\infty=\frac{2\rho gr^2}{9\eta}=0.12$ mm/s, dengan $\tau=\frac{v_\infty}g=12$ µs. Itulah kenapa kabut nggak jatuh. ¦ Fog: $v_\infty=\frac{2\rho gr^2}{9\eta}=0.12$ mm/s, with $\tau=\frac{v_\infty}g=12$ µs. That is why fog does not fall.
. Hujan: $v_\infty=\sqrt{\frac{8\rho gr}{3C\rho_u}}=\sqrt{\frac{78.4}{1.8}}=6.6$ m/s. Tanpa udara, jatuh dari 1 km memberi 140 m/s. ¦ Rain: $v_\infty=\sqrt{\frac{8\rho gr}{3C\rho_u}}=\sqrt{\frac{78.4}{1.8}}=6.6$ m/s. Without air a fall from 1 km would give 140 m/s.
}
& fi-hambat Bola yang sama dilempar 30 m/s pada $45°$, dengan dan tanpa hambatan kuadrat. Geser kecepatan akhirnya. ¦ The same ball thrown at 30 m/s and $45°$, with and without quadratic drag. Move its terminal speed.
# Tali yang punya massa ¦ Ropes with mass
. Ambil potongan kecil $dx$, tulis gaya di kedua ujungnya, dan jadikan persamaan untuk $T(x)$. Tali yang menggantung: $T(y)=\lambda gy$ di atas ujung bawahnya. Tali yang diputar mendatar: $T(r)=\frac12\lambda\omega^2(L^2-r^2)$. ¦ Take a small piece $dx$, write the forces at both ends, and make an equation for $T(x)$. A hanging rope: $T(y)=\lambda gy$ above its lower end. A rope whirled horizontally: $T(r)=\frac12\lambda\omega^2(L^2-r^2)$.
{! (Euler-Eytelwein) Tali yang melilit tiang sejauh sudut $\phi$ dengan gesekan $\mu$ menahan $T_2=T_1e^{\mu\phi}$ sebelum slip. ¦ (Euler-Eytelwein) A rope wrapped round a post through an angle $\phi$ with friction $\mu$ holds $T_2=T_1e^{\mu\phi}$ before slipping.
. **Asumsi:** tali ringan dan lentur, gesekan di batasnya di mana-mana. ¦ **Assumption:** a light flexible rope, friction at its limit everywhere.
. Potongan $d\phi$: arah radial $dN=2T\sin\frac{d\phi}2=T\,d\phi$, arah singgung $dT=\mu\,dN=\mu T\,d\phi$. Persamaan terpisah: $\ln\frac{T_2}{T_1}=\mu\phi$. $\blacksquare$ ¦ A piece $d\phi$: radially $dN=2T\sin\frac{d\phi}2=T\,d\phi$, tangentially $dT=\mu\,dN=\mu T\,d\phi$. Separable: $\ln\frac{T_2}{T_1}=\mu\phi$. $\blacksquare$
. **Batas berlakunya:** jari-jari tiangnya nggak muncul sama sekali, tapi tali yang kaku atau tiang yang sangat kecil melanggar asumsinya. ¦ **Where it stops:** the radius of the post does not appear at all, but a stiff rope or a very thin post breaks the assumption.
}
{= Pelaut melilitkan tali 3 kali di tonggak, $\mu=0.3$, dan memegang ujungnya dengan 100 N. Kapal seberat apa yang ditahannya? ¦ A sailor winds a rope 3 times round a bollard, $\mu=0.3$, and holds the end with 100 N. What pull can they resist?
. $e^{0.3\cdot6\pi}=e^{5.65}=286$: hampir 29 kN, setara berat 2.9 ton. Satu lilitan lagi mengalikan dengan 6.6. ¦ $e^{0.3\cdot6\pi}=e^{5.65}=286$: almost 29 kN, the weight of 2.9 tonnes. One more turn multiplies it by 6.6.
}
# Tantangan ¦ Challenges
{ Bola dilempar tegak dengan $v_0$ dan hambatan kuadrat. Cari tinggi maksimum dan laju saat kembali. ¦ A ball is thrown straight up at $v_0$ with quadratic drag. Find its greatest height and its speed on return.
. Naik: $v\frac{dv}{dy}=-g\left(1+\frac{v^2}{v_\infty^2}\right)$, jadi $h=\frac{v_\infty^2}{2g}\ln\left(1+\frac{v_0^2}{v_\infty^2}\right)$. ¦ Up: $v\frac{dv}{dy}=-g\left(1+\frac{v^2}{v_\infty^2}\right)$, so $h=\frac{v_\infty^2}{2g}\ln\left(1+\frac{v_0^2}{v_\infty^2}\right)$.
. Turun: $h=-\frac{v_\infty^2}{2g}\ln\left(1-\frac{v_1^2}{v_\infty^2}\right)$. Samakan: $\frac1{v_1^2}=\frac1{v_0^2}+\frac1{v_\infty^2}$. Selalu lebih kecil dari **keduanya**. ¦ Down: $h=-\frac{v_\infty^2}{2g}\ln\left(1-\frac{v_1^2}{v_\infty^2}\right)$. Equate: $\frac1{v_1^2}=\frac1{v_0^2}+\frac1{v_\infty^2}$. Always less than **both**.
}
{ Rantai sepanjang $L$ di meja licin, $x_0$ menggantung di tepi. Dilepas. Cari geraknya, dan kapan habis meluncur untuk $L=1$ m, $x_0=0.1$ m. ¦ A chain of length $L$ on a smooth table, $x_0$ hanging over the edge, is released. Find its motion, and when it has slid off for $L=1$ m, $x_0=0.1$ m.
. $\lambda L\ddot x=\lambda gx$: $x=x_0\cosh\sqrt{\frac gL}\,t$. $t=\sqrt{\frac Lg}\operatorname{arcosh}10=0.319\cdot2.993=0.96$ s. ¦ $\lambda L\ddot x=\lambda gx$: $x=x_0\cosh\sqrt{\frac gL}\,t$. $t=\sqrt{\frac Lg}\operatorname{arcosh}10=0.319\cdot2.993=0.96$ s.
}
{ Turunkan bentuk kabel yang tergantung di antara dua tiang. ¦ Derive the shape of a cable hanging between two poles.
. Tegangan mendatar $H$ tetap. Kesetimbangan tegak potongan: $H\,dy'=\lambda g\,ds=\lambda g\sqrt{1+y'^2}\,dx$. Terpisah: $\operatorname{arsinh}y'=\frac{\lambda gx}H$. ¦ The horizontal tension $H$ is constant. Vertical balance of a piece: $H\,dy'=\lambda g\,ds=\lambda g\sqrt{1+y'^2}\,dx$. Separable: $\operatorname{arsinh}y'=\frac{\lambda gx}H$.
= y=a\cosh\frac xa,\qquad a=\frac H{\lambda g}
. Jembatan gantung lain: bebannya per meter **mendatar**, jadi bentuknya parabola. ¦ A suspension bridge differs: its load is per **horizontal** metre, so the shape is a parabola.
}
? Dua bola berukuran sama, satu 4 kali lebih berat, hambatan kuadrat. Kecepatan akhirnya? ¦ Two balls of equal size, one 4 times heavier, quadratic drag. Its terminal speed?
+ 2 kali ¦ 2 times
- 4 kali ¦ 4 times
- Sama ¦ The same
- 16 kali ¦ 16 times
^ $\sqrt{\frac{mg}c}$.
? Hambatan linear: setelah $t=\tau$, laju benda jatuh? ¦ Linear drag: after $t=\tau$ the speed of a falling body?
+ $0.63v_\infty$
- $0.37v_\infty$
- $v_\infty$
- $0.5v_\infty$
^ $1-e^{-1}$.
? Tetes Stokes berjari-jari dua kali. Kecepatan akhirnya? ¦ A Stokes droplet of twice the radius. Its terminal speed?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- 8 kali ¦ 8 times
- Setengah ¦ Half
^ $\frac{r^3}r$.
? Tali 20 m seberat 40 N menggantung bebas. Tegangan di tengahnya? ¦ A 20 m rope weighing 40 N hangs freely. The tension in its middle?
+ 20 N
- 40 N
- 0
- 10 N
^ Berat yang di bawahnya. ¦ The weight below it.
? Dua lilitan menahan 50 kali. Empat lilitan menahan? ¦ Two turns hold 50 times. Four turns hold?
+ 2500 kali ¦ 2500 times
- 100 kali ¦ 100 times
- 200 kali ¦ 200 times
- 50 kali ¦ 50 times
^ Eksponensial: dikuadratkan. ¦ Exponential: squared.
? Bola dilempar ke atas dengan hambatan udara. Waktu naik dibanding waktu turun? ¦ A ball is thrown up with air drag. Its time up compared with its time down?
+ Lebih singkat ¦ Shorter
- Lebih lama ¦ Longer
- Sama ¦ The same
- Bergantung pada massa ¦ It depends on the mass
^ Di tiap ketinggian lajunya lebih besar saat naik. ¦ At each height it moves faster on the way up.
`),
];
