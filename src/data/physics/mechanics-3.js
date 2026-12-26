// Mechanics 10–12: rotation, angular momentum, oscillations. Notation: ../notation.js. g = 9.8 m/s².
import { lesson } from '../notation.js';

export const TURNING = [
lesson('fi-rotasi', 'fi-putar', 'Rotasi dan momen inersia ¦ Rotation and moment of inertia', 'Untuk memutar, yang penting bukan cuma berapa massanya, tapi di mana letaknya. ¦ For turning, what matters is not only how much mass there is, but where it sits.', String.raw`
. Dorong pintu di dekat engselnya: berat. Di gagangnya: ringan. Torsi menggantikan gaya, momen inersia menggantikan massa, dan hampir semua rumus lama muncul lagi. ¦ Push a door near its hinges: hard. At the handle: easy. Torque replaces force, moment of inertia replaces mass, and almost every old formula returns.
| Lurus ¦ Linear | Putar ¦ Rotational
| $x,\ v,\ a$ | $\theta,\ \omega,\ \alpha$
| $m$ | $I=\int r^2dm$
| $F=ma$ | $\tau=I\alpha$
| $\frac12mv^2$ | $\frac12I\omega^2$
| $p=mv$ | $L=I\omega$
# Momen inersia ¦ Moment of inertia
{! (Sumbu sejajar) $I=I_{pm}+Md^2$ untuk sumbu yang sejajar sumbu lewat pusat massa dan berjarak $d$. ¦ (Parallel axes) $I=I_{cm}+Md^2$ for an axis parallel to one through the centre of mass, a distance $d$ away.
. **Asumsi:** kedua sumbu sejajar, dan salah satunya **harus** lewat pusat massa. ¦ **Assumption:** the axes are parallel, and one of them **must** pass through the centre of mass.
. Letakkan titik asal di pusat massa, sumbu barunya di $\vec d$: $\int|\vec r-\vec d|^2dm=\int r^2dm-2\vec d\cdot\int\vec r\,dm+Md^2$, dan suku tengahnya nol karena definisi pusat massa. $\blacksquare$ ¦ Put the origin at the centre of mass and the new axis at $\vec d$: $\int|\vec r-\vec d|^2dm=\int r^2dm-2\vec d\cdot\int\vec r\,dm+Md^2$, and the middle term vanishes by the definition of the centre of mass. $\blacksquare$
. **Batas berlakunya:** jangan melompat dari satu sumbu sembarang ke sumbu lain. Lewat pusat massa dulu. Akibatnya: sumbu lewat pusat massa selalu yang momen inersianya paling kecil di arah itu. ¦ **Where it stops:** never jump from one arbitrary axis to another. Go through the centre of mass. A consequence: among parallel axes, the one through the centre of mass has the smallest moment.
}
| Benda, sumbu lewat pusat ¦ Body, axis through the centre | $I$
| Cincin, tabung tipis ¦ Ring, thin tube | $MR^2$
| Cakram, silinder pejal ¦ Disc, solid cylinder | $\frac12MR^2$
| Bola pejal ¦ Solid sphere | $\frac25MR^2$
| Bola kosong ¦ Hollow sphere | $\frac23MR^2$
| Batang, tegak lurus ¦ Rod, perpendicular | $\frac1{12}ML^2$
{= Batang 1 m digantung di ujungnya. Berapa periode ayunan kecilnya? ¦ A 1 m rod hangs from its end. What is its period for small swings?
. $I=\frac1{12}ML^2+M\frac{L^2}4=\frac13ML^2$. Bandul fisis: $I\ddot\theta=-Mgd\,\theta$, $T=2\pi\sqrt{\frac{I}{Mgd}}=2\pi\sqrt{\frac{2L}{3g}}=1.64$ s. ¦ $I=\frac1{12}ML^2+M\frac{L^2}4=\frac13ML^2$. A physical pendulum: $I\ddot\theta=-Mgd\,\theta$, $T=2\pi\sqrt{\frac{I}{Mgd}}=2\pi\sqrt{\frac{2L}{3g}}=1.64$ s.
}
# Menggelinding ¦ Rolling
{! Benda bundar dengan $I=\beta MR^2$ menggelinding tanpa slip di lereng $\theta$ dengan $a=\frac{g\sin\theta}{1+\beta}$, dan butuh $\mu\ge\frac{\beta}{1+\beta}\tan\theta$. ¦ A round body with $I=\beta MR^2$ rolls without slipping down a slope $\theta$ with $a=\frac{g\sin\theta}{1+\beta}$, and needs $\mu\ge\frac{\beta}{1+\beta}\tan\theta$.
. **Asumsi:** benda dan lereng keras (nggak ada hambatan guling), $a=R\alpha$. ¦ **Assumption:** body and slope are hard (no rolling resistance), $a=R\alpha$.
. Pusat massa: $Mg\sin\theta-f=Ma$. Putaran: $fR=\beta MR^2\frac aR$, jadi $f=\beta Ma$. Gabungkan. Lalu $f\le\mu Mg\cos\theta$. $\blacksquare$ ¦ Centre of mass: $Mg\sin\theta-f=Ma$. Rotation: $fR=\beta MR^2\frac aR$, so $f=\beta Ma$. Combine. Then $f\le\mu Mg\cos\theta$. $\blacksquare$
. Massa dan jari-jari hilang: di perlombaan turun, bola pejal **selalu** mengalahkan silinder, dan silinder mengalahkan cincin. ¦ Mass and radius drop out: in a downhill race a solid sphere **always** beats a cylinder, and a cylinder beats a ring.
. **Batas berlakunya:** gesekannya statis dan nggak melakukan kerja, jadi energi kekal: $\frac12(1+\beta)Mv^2=Mgh$. Begitu slip, keduanya gugur. ¦ **Where it stops:** friction is static and does no work, so energy is conserved: $\frac12(1+\beta)Mv^2=Mgh$. Once it slips, both fail.
}
{= Beban 3 kg dan 2 kg di katrol berbentuk cakram 2 kg. Cari percepatannya. ¦ Loads of 3 kg and 2 kg over a pulley that is a 2 kg disc. Find the acceleration.
. $(T_1-T_2)R=\frac12MR^2\frac aR$. Jumlahkan ketiga persamaan: $a=\frac{(m_1-m_2)g}{m_1+m_2+\frac12M}=\frac{9.8}6=1.63$ m/s². Katrolnya terasa seperti tambahan 1 kg. ¦ $(T_1-T_2)R=\frac12MR^2\frac aR$. Add the three equations: $a=\frac{(m_1-m_2)g}{m_1+m_2+\frac12M}=\frac{9.8}6=1.63$ m/s². The pulley feels like an extra 1 kg.
}
# Tantangan ¦ Challenges
{ Bola boling dilempar meluncur $v_0$ tanpa putaran, gesekan $\mu$. Berapa lajunya saat mulai menggelinding, dan sejauh apa ia meluncur dulu? ¦ A bowling ball is thrown sliding at $v_0$ without spin, friction $\mu$. How fast is it when it starts to roll, and how far has it slid?
. $v=v_0-\mu gt$ dan $R\omega=\frac{\mu gt}{2/5}=\frac52\mu gt$. Sama di $t=\frac{2v_0}{7\mu g}$: $v=\frac57v_0$, apa pun $\mu$-nya. Jaraknya $\frac{12v_0^2}{49\mu g}$. ¦ $v=v_0-\mu gt$ and $R\omega=\frac{\mu gt}{2/5}=\frac52\mu gt$. Equal at $t=\frac{2v_0}{7\mu g}$: $v=\frac57v_0$, whatever $\mu$ is. The distance is $\frac{12v_0^2}{49\mu g}$.
}
{ Di mana batang harus digantung supaya periodenya paling pendek? Kenapa jam yang bagus memakai titik itu? ¦ Where should a rod be hung for the shortest period? Why do good clocks use that point?
. $T=2\pi\sqrt{\frac{k^2+d^2}{gd}}$ dengan $I_{pm}=Mk^2$. Paling kecil di $d=k=\frac L{\sqrt{12}}$, $T=2\pi\sqrt{\frac{2k}g}$. ¦ $T=2\pi\sqrt{\frac{k^2+d^2}{gd}}$ with $I_{cm}=Mk^2$. Smallest at $d=k=\frac L{\sqrt{12}}$, $T=2\pi\sqrt{\frac{2k}g}$.
. Di minimum $\frac{dT}{dd}=0$, jadi pergeseran kecil titik gantung nggak mengubah periodenya di orde pertama. ¦ At the minimum $\frac{dT}{dd}=0$, so a small shift of the pivot does not change the period to first order.
}
{ Cerobong tinggi roboh berputar di kakinya. Tunjukkan ujungnya jatuh lebih cepat dari benda jatuh bebas, dan karena itu cerobong biasanya patah di udara. ¦ A tall chimney falls by turning about its foot. Show that its tip falls faster than a freely falling body, which is why chimneys usually break in mid-air.
. $\frac13ML^2\alpha=Mg\frac L2\sin\theta$, jadi percepatan ujungnya $\frac32g\sin\theta$. Komponen tegaknya $\frac32g\sin^2\theta>g$ kalau $\sin\theta>\sqrt{\frac23}$, mulai $54.7°$. $\blacksquare$ ¦ $\frac13ML^2\alpha=Mg\frac L2\sin\theta$, so the tip accelerates at $\frac32g\sin\theta$. Its vertical part $\frac32g\sin^2\theta>g$ when $\sin\theta>\sqrt{\frac23}$, from $54.7°$ on. $\blacksquare$
. Bagian atas harus **ditarik** lebih cepat dari gravitasi oleh bagian bawahnya, dan bata lemah terhadap tekukan itu. ¦ The upper part must be **pulled** faster than gravity by the lower part, and bricks are weak against that bending.
}
? Bola pejal, cakram, dan cincin dilepas bersama di lereng. Urutannya? ¦ A solid sphere, a disc and a ring are released together on a slope. The order?
+ Bola, cakram, cincin ¦ Sphere, disc, ring
- Cincin, cakram, bola ¦ Ring, disc, sphere
- Yang paling berat dulu ¦ The heaviest first
- Bersamaan ¦ All together
^ $\beta$ terkecil menang. ¦ The smallest $\beta$ wins.
? Momen inersia cakram terhadap sumbu di tepinya (tegak lurus bidang)? ¦ The moment of a disc about an axis at its rim (perpendicular to it)?
+ $\frac32MR^2$
- $\frac12MR^2$
- $MR^2$
- $\frac54MR^2$
^ $\frac12+1$.
? Silinder menggelinding 2 m/s. Bagian energinya yang berupa putaran? ¦ A cylinder rolls at 2 m/s. The share of its energy that is rotation?
+ $\frac13$
- $\frac12$
- $\frac14$
- $\frac23$
^ $\frac{\beta}{1+\beta}$ dengan $\beta=\frac12$. ¦ $\frac{\beta}{1+\beta}$ with $\beta=\frac12$.
? Titik roda yang menyentuh tanah, saat menggelinding tanpa slip, berlaju? ¦ The point of a rolling wheel that touches the ground moves at?
+ 0
- $v$
- $2v$
- $\omega R$ ke depan ¦ $\omega R$ forwards
^ $v-\omega R$.
? Torsi 6 N m pada roda $I=2$ kg m² dari diam. $\omega$ setelah 4 s? ¦ A torque of 6 N m on a wheel $I=2$ kg m² from rest. $\omega$ after 4 s?
+ 12 rad/s
- 3 rad/s
- 48 rad/s
- 24 rad/s
^ $\alpha=3$.
? Semua ukuran benda dijadikan dua kali, bahannya sama. $I$-nya? ¦ Every size of a body doubles, same material. Its $I$?
+ 32 kali ¦ 32 times
- 8 kali ¦ 8 times
- 4 kali ¦ 4 times
- 16 kali ¦ 16 times
^ $M\cdot R^2\propto R^5$.
`),

lesson('fi-sudut', 'fi-putar', 'Momentum sudut ¦ Angular momentum', 'Hukum kekekalan ketiga. Penari yang melipat tangan, planet yang mendekat matahari, dan giroskop yang menolak jatuh. ¦ The third conservation law. A skater pulling in the arms, a planet nearing the Sun, and a gyroscope that refuses to fall.', String.raw`
. Momentum sudut terhadap titik $O$: $\vec L=\vec r\times\vec p$. Benda yang bergerak **lurus** pun punya, sebesar $mv$ kali jarak lintasannya ke $O$. ¦ Angular momentum about a point $O$: $\vec L=\vec r\times\vec p$. Even a body moving **straight** has it: $mv$ times the distance of its path from $O$.
{! $\frac{d\vec L}{dt}=\sum\vec\tau_{\text{luar}}$. ¦ $\frac{d\vec L}{dt}=\sum\vec\tau_{\text{ext}}$.
. **Asumsi:** $O$ titik tetap di kerangka inersia, atau pusat massa. Gaya dalam bekerja sepanjang garis penghubung kedua benda. ¦ **Assumption:** $O$ is fixed in an inertial frame, or is the centre of mass. Internal forces act along the line joining the two bodies.
. $\frac{d}{dt}(\vec r\times\vec p)=\vec v\times m\vec v+\vec r\times\vec F=\vec r\times\vec F$. Untuk sepasang gaya dalam: $(\vec r_i-\vec r_j)\times\vec F_{ij}=0$, karena sejajar. $\blacksquare$ ¦ $\frac{d}{dt}(\vec r\times\vec p)=\vec v\times m\vec v+\vec r\times\vec F=\vec r\times\vec F$. For a pair of internal forces: $(\vec r_i-\vec r_j)\times\vec F_{ij}=0$, as they are parallel. $\blacksquare$
. **Batas berlakunya:** kalau $O$ titik yang dipercepat dan bukan pusat massa, ada suku tambahan. Pilihan aman: titik tetap atau pusat massa. ¦ **Where it stops:** if $O$ accelerates and is not the centre of mass, an extra term appears. Safe choices: a fixed point or the centre of mass.
}
{! $\vec L_O=\vec R\times M\vec V+\vec L_{pm}$: momentum sudut orbit ditambah putaran. ¦ $\vec L_O=\vec R\times M\vec V+\vec L_{cm}$: orbital plus spin angular momentum.
. **Asumsi:** $\vec R,\vec V$ milik pusat massa, dan $\vec L_{pm}$ dihitung di kerangka pusat massa. ¦ **Assumption:** $\vec R,\vec V$ belong to the centre of mass, and $\vec L_{cm}$ is computed in its frame.
. $\vec r_i=\vec R+\vec r_i'$, $\vec v_i=\vec V+\vec v_i'$. Suku silangnya memuat $\sum m_i\vec r_i'=0$ dan $\sum m_i\vec v_i'=0$. $\blacksquare$ ¦ $\vec r_i=\vec R+\vec r_i'$, $\vec v_i=\vec V+\vec v_i'$. The cross terms contain $\sum m_i\vec r_i'=0$ and $\sum m_i\vec v_i'=0$. $\blacksquare$
. **Batas berlakunya:** jangan lupa salah satunya. Bola menggelinding terhadap titik di tanah: $MVR+\frac25MVR$. ¦ **Where it stops:** do not forget either one. A rolling ball about a point on the ground: $MVR+\frac25MVR$.
}
# Kalau torsinya nol ¦ When the torque is zero
{= Anak 30 kg lari 3 m/s menyinggung tepi komidi putar diam (cakram 100 kg, 2 m) dan melompat naik. Kecepatan putarnya? Lalu ia berjalan ke tengah. ¦ A 30 kg child runs at 3 m/s along the edge of a merry-go-round at rest (a disc, 100 kg, 2 m) and jumps on. Its angular speed? Then the child walks to the centre.
. $L=30\cdot3\cdot2=180$. $I=\frac12\cdot100\cdot4+30\cdot4=320$: $\omega=0.563$ rad/s. Di tengah $I=200$: $\omega=0.9$ rad/s. ¦ $L=30\cdot3\cdot2=180$. $I=\frac12\cdot100\cdot4+30\cdot4=320$: $\omega=0.563$ rad/s. At the centre $I=200$: $\omega=0.9$ rad/s.
. Energinya: 135 J, lalu 50.6 J (melompat naik itu tumbukan), lalu **naik** jadi 81 J: dari otot kaki yang berjalan melawan "gaya sentrifugal". ¦ The energy: 135 J, then 50.6 J (jumping on is a collision), then **up** to 81 J: from legs walking against the "centrifugal force".
}
. Gaya yang selalu menuju satu titik nggak punya torsi terhadapnya, jadi $r^2\dot\theta$ tetap: hukum Kepler kedua. Simulasi yang baik harus menjaganya: ¦ A force always aimed at one point has no torque about it, so $r^2\dot\theta$ is constant: Kepler's second law. A good simulation must respect that:
$ orbit.py
> orbit
. Metode Euler menambah energi dan momentum sudut dari ketiadaan. Leapfrog menjaga momentum sudut tepat, dan galat energinya nggak menumpuk, dengan kerja yang hampir sama. ¦ Euler's method creates energy and angular momentum out of nothing. Leapfrog keeps angular momentum exactly, and its energy error does not pile up, for almost the same work.
# Giroskop ¦ The gyroscope
{= Roda pejal berjari-jari 10 cm berputar 300 rad/s, ditopang 15 cm dari pusatnya. Seberapa cepat porosnya berputar mendatar? ¦ A solid wheel of radius 10 cm spins at 300 rad/s, held 15 cm from its centre. How fast does its axle turn horizontally?
. Torsi $mgd$ tegak lurus $\vec L$, jadi $\vec L$ **berputar**, bukan memanjang: $\Omega L=mgd$. ¦ The torque $mgd$ is perpendicular to $\vec L$, so $\vec L$ **turns** instead of growing: $\Omega L=mgd$.
= \Omega=\frac{mgd}{I\omega}=\frac{9.8\cdot0.15}{\frac12\cdot0.01\cdot300}=0.98\ \text{rad/s}
. Makin cepat rodanya, makin lambat presesinya. Berlaku untuk $\Omega\ll\omega$. ¦ The faster the wheel, the slower the precession. Valid for $\Omega\ll\omega$.
}
# Tantangan ¦ Challenges
{ Keping di meja licin melingkar di ujung tali yang lewat lubang. Tali ditarik pelan dari $r_1$ ke $r_2$. Buktikan kerjanya sama dengan kenaikan energinya. ¦ A puck on a smooth table circles on a string through a hole. The string is pulled slowly from $r_1$ to $r_2$. Prove that the work equals the gain in energy.
. $L$ tetap: $K=\frac{L^2}{2mr^2}$. Tegangan $T=\frac{mv^2}r=\frac{L^2}{mr^3}$, jadi $W=\int_{r_2}^{r_1}\frac{L^2}{mr^3}dr=\frac{L^2}{2m}\left(\frac1{r_2^2}-\frac1{r_1^2}\right)=\Delta K$. $\blacksquare$ ¦ $L$ is constant: $K=\frac{L^2}{2mr^2}$. The tension $T=\frac{mv^2}r=\frac{L^2}{mr^3}$, so $W=\int_{r_2}^{r_1}\frac{L^2}{mr^3}dr=\frac{L^2}{2m}\left(\frac1{r_2^2}-\frac1{r_1^2}\right)=\Delta K$. $\blacksquare$
}
{ Di titik mana pemukul bisbol (batang panjang $L$, dipegang di ujungnya) harus mengenai bola supaya tangan nggak tersentak? ¦ Where should a bat (a rod of length $L$ held at its end) hit the ball so the hands feel no jerk?
. Impuls $J$ di jarak $x$ dari pegangan: pusat massa mendapat $V=\frac JM$, putarannya $\omega=\frac{J(x-L/2)}{ML^2/12}$. Pegangan diam kalau $V=\omega\frac L2$: $x=\frac23L$. ¦ An impulse $J$ at distance $x$ from the grip: the centre gains $V=\frac JM$, the spin $\omega=\frac{J(x-L/2)}{ML^2/12}$. The grip stays at rest when $V=\omega\frac L2$: $x=\frac23L$.
}
{ Dua cakram seporos, $I_1$ berputar $\omega$ dan $I_2$ diam, ditempelkan sampai berputar bersama. Berapa energi yang hilang, dan kenapa itu nggak bergantung pada kopling gesekannya? ¦ Two discs on one axle, $I_1$ spinning at $\omega$ and $I_2$ at rest, are pressed together until they turn as one. How much energy is lost, and why does it not depend on the friction clutch?
. $\omega'=\frac{I_1\omega}{I_1+I_2}$, hilang $\frac12\frac{I_1I_2}{I_1+I_2}\omega^2$: persis tumbukan tak lenting dengan massa tereduksi. ¦ $\omega'=\frac{I_1\omega}{I_1+I_2}$, lost $\frac12\frac{I_1I_2}{I_1+I_2}\omega^2$: exactly an inelastic collision with the reduced mass.
. $L$ menentukan keadaan akhir, jadi gesekan cuma menentukan berapa **lama**. Dua kapasitor yang disambung lewat resistor kehilangan energi dengan rumus yang sama. ¦ $L$ fixes the final state, so friction only decides how **long** it takes. Two capacitors joined through a resistor lose energy by the same formula.
}
? Penari mengecilkan $I$ jadi setengah. Energi putarnya? ¦ A skater halves $I$. The rotational energy?
+ Dua kali ¦ Doubles
- Tetap ¦ Stays
- Setengah ¦ Halves
- Empat kali ¦ Quadruples
^ $\frac{L^2}{2I}$.
? Mobil 1000 kg lewat 20 m/s di jalan lurus, 5 m dari kamu. Momentum sudutnya terhadapmu? ¦ A 1000 kg car passes at 20 m/s on a straight road, 5 m from you. Its angular momentum about you?
+ $10^5$ kg m²/s, tetap ¦ $10^5$ kg m²/s, constant
- 0
- Berubah saat mendekat ¦ Changes as it approaches
- $2\cdot10^4$ kg m²/s, tetap ¦ $2\cdot10^4$ kg m²/s, constant
^ $mvb$.
? Komet di titik terdekat 1 dan terjauh 4 satuan dari matahari. Perbandingan lajunya? ¦ A comet's nearest and farthest points are 1 and 4 units from the Sun. The ratio of its speeds?
+ 4
- 2
- 16
- 1
^ $rv$ tetap di kedua titik itu. ¦ $rv$ is equal at those points.
? Torsi pada giroskop tegak lurus $\vec L$. Besar $L$? ¦ The torque on a gyroscope is perpendicular to $\vec L$. The size of $L$?
+ Tetap ¦ Stays
- Naik ¦ Grows
- Turun ¦ Falls
- Nol ¦ Zero
^ Hanya arahnya yang berubah. ¦ Only its direction changes.
? Kucing jatuh dari diam berputar menghadap bawah. Momentum sudutnya? ¦ A cat dropped from rest turns to land on its feet. Its angular momentum?
+ 0 sepanjang jatuh ¦ 0 all the way
- Berubah karena gravitasi ¦ Changed by gravity
- Dari udara saja ¦ Only from the air
- Berlawanan putarannya ¦ Opposite to its turn
^ Bagian depan dan belakangnya berputar berlawanan dengan $I$ yang berbeda. ¦ Its front and back turn oppositely with different $I$.
? Es kutub mencair dan airnya menyebar ke khatulistiwa. Satu hari jadi...? ¦ Polar ice melts and its water spreads to the equator. A day becomes...?
+ sedikit lebih panjang ¦ slightly longer
- sedikit lebih pendek ¦ slightly shorter
- tetap ¦ unchanged
- lebih panjang di kutub saja ¦ longer only at the poles
^ $I$ naik, $\omega$ turun. ¦ $I$ grows, $\omega$ falls.
`),

lesson('fi-osilasi', 'fi-putar', 'Osilasi: bebas, teredam, dipaksa ¦ Oscillations: free, damped, driven', 'Satu persamaan untuk pegas, bandul, jembatan, dan rangkaian RLC. Kuasai di sini, pakai di mana-mana. ¦ One equation for springs, pendulums, bridges and RLC circuits. Master it here, use it everywhere.', String.raw`
. $m\ddot x+b\dot x+kx=F(t)$. Bagi dengan $m$: $\ddot x+\gamma\dot x+\omega_0^2x=\frac Fm$, dengan $\gamma=\frac bm$ dan $\omega_0=\sqrt{\frac km}$. Kalau kamu sudah baca materi rangkaian orde dua, kamu sudah mengenalnya: ¦ $m\ddot x+b\dot x+kx=F(t)$. Divide by $m$: $\ddot x+\gamma\dot x+\omega_0^2x=\frac Fm$, with $\gamma=\frac bm$ and $\omega_0=\sqrt{\frac km}$. If you have read the second-order circuits lesson, you have met it:
| Mekanik ¦ Mechanical | RLC seri ¦ Series RLC
| $x$, $v$ | $q$, $i$
| $m$ | $L$
| $b$ | $R$
| $k$ | $\frac1C$
| $F$ | $v_s$
| $\frac12mv^2$, $\frac12kx^2$ | $\frac12Li^2$, $\frac{q^2}{2C}$
# Bebas dan teredam ¦ Free and damped
{! Tanpa gaya luar ada tepat tiga rezim: $\gamma<2\omega_0$ berayun, $\gamma=2\omega_0$ kritis, $\gamma>2\omega_0$ merayap. ¦ Without a driving force there are exactly three regimes: $\gamma<2\omega_0$ oscillates, $\gamma=2\omega_0$ is critical, $\gamma>2\omega_0$ creeps.
. **Asumsi:** hambatannya linear, $\gamma,\omega_0>0$. ¦ **Assumption:** linear drag, $\gamma,\omega_0>0$.
. Tulis $x=e^{-\gamma t/2}u$. Suku $\dot u$ hilang: $\ddot u+\left(\omega_0^2-\frac{\gamma^2}4\right)u=0$. Tanda kurungnya menentukan: positif memberi $\cos,\sin$ dengan $\omega_d=\sqrt{\omega_0^2-\frac{\gamma^2}4}$, nol memberi $u=A+Bt$, negatif memberi $\cosh,\sinh$. $\blacksquare$ ¦ Write $x=e^{-\gamma t/2}u$. The $\dot u$ term vanishes: $\ddot u+\left(\omega_0^2-\frac{\gamma^2}4\right)u=0$. The sign of the bracket decides: positive gives $\cos,\sin$ with $\omega_d=\sqrt{\omega_0^2-\frac{\gamma^2}4}$, zero gives $u=A+Bt$, negative gives $\cosh,\sinh$. $\blacksquare$
. **Batas berlakunya:** gesekan kering ($\pm\mu mg$) bukan rezim ini: amplitudonya turun **linear**, $\frac{4\mu mg}k$ tiap periode, lalu berhenti tepat. ¦ **Where it stops:** dry friction ($\pm\mu mg$) is none of these: its amplitude falls **linearly**, by $\frac{4\mu mg}k$ per period, and then stops dead.
}
& fi-osilasi Dilepas dari $x=1$ dengan $\omega_0=1$. Di $\gamma=2$ ia paling cepat tenang tanpa melewati nol. ¦ Released from $x=1$ with $\omega_0=1$. At $\gamma=2$ it settles fastest without crossing zero.
. **Faktor kualitas** $Q=\frac{\omega_0}\gamma$. Energi turun dengan faktor $e^{-1}$ dalam $\frac Q{\omega_0}$ detik, dan kehilangannya per radian adalah $\frac1Q$. Shockbreaker mobil kira-kira 0.5, garpu tala 1000, kristal kuarsa $10^5$. ¦ The **quality factor** $Q=\frac{\omega_0}\gamma$. The energy falls by a factor $e^{-1}$ in $\frac Q{\omega_0}$ seconds, losing $\frac1Q$ per radian. A car's damper has about 0.5, a tuning fork 1000, a quartz crystal $10^5$.
{= $m=0.5$ kg, $k=50$ N/m, $b=1$ kg/s. Rezim mana, dan berapa sisa amplitudonya setelah 10 ayunan? ¦ $m=0.5$ kg, $k=50$ N/m, $b=1$ kg/s. Which regime, and how much amplitude is left after 10 swings?
. $\omega_0=10$, $\gamma=2$: berayun, $Q=5$, $\omega_d=\sqrt{99}=9.95$ rad/s. Sepuluh periode 6.31 s: $e^{-6.31}=0.18\%$. ¦ $\omega_0=10$, $\gamma=2$: oscillating, $Q=5$, $\omega_d=\sqrt{99}=9.95$ rad/s. Ten periods take 6.31 s: $e^{-6.31}=0.18\%$.
}
# Dipaksa: resonansi ¦ Driven: resonance
{! Untuk $F=F_0\cos\omega t$, setelah transien hilang amplitudonya $A(\omega)=\frac{F_0/m}{\sqrt{(\omega_0^2-\omega^2)^2+\gamma^2\omega^2}}$. ¦ For $F=F_0\cos\omega t$, once the transient has gone the amplitude is $A(\omega)=\frac{F_0/m}{\sqrt{(\omega_0^2-\omega^2)^2+\gamma^2\omega^2}}$.
. **Asumsi:** linear, $\gamma>0$, dan sudah menunggu beberapa kali $\frac2\gamma$. ¦ **Assumption:** linear, $\gamma>0$, and a wait of several times $\frac2\gamma$.
. Pakai $x=\operatorname{Re}\left(\hat xe^{i\omega t}\right)$: $\left(\omega_0^2-\omega^2+i\gamma\omega\right)\hat x=\frac{F_0}m$. Besarnya $A$, dan fasenya tertinggal $\delta$ dengan $\tan\delta=\frac{\gamma\omega}{\omega_0^2-\omega^2}$. Solusi lain berbeda dengan solusi bebas yang mati sebagai $e^{-\gamma t/2}$. $\blacksquare$ ¦ Use $x=\operatorname{Re}\left(\hat xe^{i\omega t}\right)$: $\left(\omega_0^2-\omega^2+i\gamma\omega\right)\hat x=\frac{F_0}m$. Its size is $A$, and it lags by $\delta$ with $\tan\delta=\frac{\gamma\omega}{\omega_0^2-\omega^2}$. Any other solution differs by a free one, dying as $e^{-\gamma t/2}$. $\blacksquare$
. Di $\omega_0$: fase tertinggal tepat $90°$, dan amplitudonya $Q$ kali simpangan statis $\frac{F_0}k$. Lebar puncak dayanya $\gamma$. ¦ At $\omega_0$: it lags by exactly $90°$, and the amplitude is $Q$ times the static displacement $\frac{F_0}k$. The power peak is $\gamma$ wide.
. **Batas berlakunya:** puncak **amplitudo** ada di $\sqrt{\omega_0^2-\frac{\gamma^2}2}$, sedikit di bawah $\omega_0$, dan nggak ada puncak kalau $Q<\frac1{\sqrt2}$. Puncak **kecepatan** (arus di RLC) tepat di $\omega_0$. ¦ **Where it stops:** the **amplitude** peaks at $\sqrt{\omega_0^2-\frac{\gamma^2}2}$, slightly below $\omega_0$, and not at all if $Q<\frac1{\sqrt2}$. The **velocity** (the current in an RLC) peaks exactly at $\omega_0$.
}
& fi-resonansi Amplitudo relatif terhadap simpangan statis, dan fasenya, untuk berbagai $Q$. ¦ Amplitude relative to the static displacement, and phase, for various $Q$.
# Dua yang terhubung ¦ Two coupled
{= Dua massa $m$ masing-masing berpegas $k$ ke dinding, disambung pegas $k'$. Cari frekuensinya. ¦ Two masses $m$, each on a spring $k$ to a wall, are joined by a spring $k'$. Find the frequencies.
. Jumlahkan dan kurangkan persamaannya: $s=x_1+x_2$ dan $d=x_1-x_2$ masing-masing berayun sendiri: ¦ Add and subtract the equations: $s=x_1+x_2$ and $d=x_1-x_2$ each oscillate on their own:
= \omega_s=\sqrt{\frac km},\qquad\omega_d=\sqrt{\frac{k+2k'}m}
. Itu nilai eigen matriks $\begin{bmatrix}k+k'&-k'\\-k'&k+k'\end{bmatrix}$. Goyangkan satu saja, dan energinya berpindah bolak-balik dengan frekuensi selisihnya. ¦ They come from the eigenvalues of $\begin{bmatrix}k+k'&-k'\\-k'&k+k'\end{bmatrix}$. Shake just one, and the energy wanders back and forth at the difference frequency.
}
# Tantangan ¦ Challenges
{ Lubang digali lurus menembus pusat Bumi (rapat massa seragam). Berapa lama jatuh sampai ke seberang? Bagaimana kalau lubangnya nggak lewat pusat? ¦ A hole is dug straight through the centre of a uniform Earth. How long is the fall to the other side? What if the hole misses the centre?
. Di dalam hanya massa di bawahmu yang menarik: $F=-\frac{mg}Rr$. $\omega=\sqrt{\frac gR}$, setengah periodenya $\pi\sqrt{\frac Rg}=2530$ s $=42$ menit. ¦ Inside, only the mass below you pulls: $F=-\frac{mg}Rr$. $\omega=\sqrt{\frac gR}$, half a period is $\pi\sqrt{\frac Rg}=2530$ s $=42$ minutes.
. Terowongan lurus mana pun: komponen gayanya sepanjang terowongan $-\frac{mg}Rx$, jadi waktunya **sama**, 42 menit antara dua kota mana saja. Sama juga dengan setengah orbit satelit yang menyentuh permukaan. ¦ Any straight tunnel: the force along it is $-\frac{mg}Rx$, so the time is the **same**, 42 minutes between any two cities. It also equals half an orbit skimming the surface.
}
{ Pegasnya sendiri bermassa $m_s$. Tunjukkan periodenya seolah massa beban bertambah $\frac{m_s}3$. ¦ The spring itself has mass $m_s$. Show that the period is as if the load had an extra $\frac{m_s}3$.
. Anggap pegas meregang merata: titik di bagian $s$ berlaju $sv$. $K=\frac12mv^2+\frac12m_sv^2\int_0^1s^2ds$. $\blacksquare$ (Tepat hanya untuk $m_s\ll m$.) ¦ Assume the spring stretches evenly: the point at fraction $s$ moves at $sv$. $K=\frac12mv^2+\frac12m_sv^2\int_0^1s^2ds$. $\blacksquare$ (Exact only for $m_s\ll m$.)
}
{ Osilator **diam** didorong tepat di $\omega_0$ tanpa redaman. Cari $x(t)$. Dengan redaman kecil, berapa lama sampai amplitudonya penuh? ¦ An oscillator at **rest** is driven exactly at $\omega_0$ without damping. Find $x(t)$. With small damping, how long until full amplitude?
. $x=\frac{F_0}{2m\omega_0}t\sin\omega_0t$: periksa langsung. Tumbuh linear, nggak langsung tak hingga. ¦ $x=\frac{F_0}{2m\omega_0}t\sin\omega_0t$: check directly. It grows linearly, not infinite at once.
. Dengan redaman: $x\approx\frac{F_0}{m\gamma\omega_0}\left(1-e^{-\gamma t/2}\right)\sin\omega_0t$. Kira-kira $Q$ ayunan untuk mencapai 95%. Resonator tajam selalu lambat: $\Delta\omega\cdot\Delta t\sim1$. ¦ With damping: $x\approx\frac{F_0}{m\gamma\omega_0}\left(1-e^{-\gamma t/2}\right)\sin\omega_0t$. About $Q$ swings to reach 95%. A sharp resonator is always slow: $\Delta\omega\cdot\Delta t\sim1$.
}
? Amplitudo pegas dijadikan dua kali. Periodenya? ¦ A spring's amplitude doubles. Its period?
+ Tetap ¦ Unchanged
- Dua kali ¦ Doubles
- $\sqrt2$ kali ¦ $\sqrt2$ times
- Setengah ¦ Halves
^ $\omega_0$ hanya dari $k$ dan $m$. ¦ $\omega_0$ depends only on $k$ and $m$.
? Pegas dipotong jadi dua sama panjang, satu potong dipakai dengan massa yang sama. $\omega$-nya? ¦ A spring is cut in half and one half carries the same mass. $\omega$?
+ $\sqrt2$ kali ¦ $\sqrt2$ times
- 2 kali ¦ 2 times
- Setengah ¦ Half
- Tetap ¦ Unchanged
^ $k$ jadi dua kali. ¦ $k$ doubles.
? Jauh di atas resonansi, benda bergerak... ¦ Far above resonance the body moves...
+ berlawanan dengan gayanya ¦ opposite to the force
- searah gayanya ¦ with the force
- tertinggal $90°$ ¦ $90°$ behind
- nggak menentu ¦ erratically
^ Fasenya menuju $180°$: massa yang berkuasa. ¦ The phase goes to $180°$: mass dominates.
? $\omega_0=100$ rad/s, $\gamma=2$ /s. Lebar puncak resonansi daya? ¦ $\omega_0=100$ rad/s, $\gamma=2$ /s. The width of the power resonance?
+ 2 rad/s
- 50 rad/s
- 100 rad/s
- 0.02 rad/s
^ $\gamma=\frac{\omega_0}Q$.
? Bandul dibawa ke planet dengan $g$ empat kali. Periodenya? ¦ A pendulum goes to a planet with four times $g$. Its period?
+ Setengah ¦ Half
- Dua kali ¦ Double
- Seperempat ¦ A quarter
- Tetap ¦ Unchanged
^ $2\pi\sqrt{\frac Lg}$.
? Padanan $Q=\frac{\sqrt{km}}b$ di RLC seri? ¦ The series RLC counterpart of $Q=\frac{\sqrt{km}}b$?
+ $\frac1R\sqrt{\frac LC}$
- $R\sqrt{\frac CL}$
- $\frac RL$
- $\frac1{RC}$
^ Ganti $m\to L$, $k\to\frac1C$, $b\to R$. ¦ Replace $m\to L$, $k\to\frac1C$, $b\to R$.
`),
];
