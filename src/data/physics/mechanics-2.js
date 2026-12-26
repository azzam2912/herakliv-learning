// Mechanics 5–9: momentum, mass flow, work, potential energy, collisions. Notation: ../notation.js. g = 9.8 m/s².
import { lesson } from '../notation.js';

export const CONSERVED = [
lesson('fi-momentum', 'fi-kekal', 'Momentum dan pusat massa ¦ Momentum and the centre of mass', 'Gaya di dalam sistem saling hapus. Yang tersisa satu titik yang bergerak seolah semua massanya ada di sana. ¦ Forces inside a system cancel. What remains is one point that moves as if all the mass were there.', String.raw`
. Saat granat meledak di udara, ratusan pecahan terbang ke segala arah dengan gaya yang nggak mungkin kamu hitung. Tapi satu hal tetap persis di parabola semula. ¦ When a shell bursts in flight, hundreds of fragments fly off under forces you could never compute. Yet one thing stays exactly on the original parabola.
{! $\frac{d\vec P}{dt}=\sum\vec F_{\text{luar}}$, dan pusat massa bergerak menurut $M\vec a_{pm}=\sum\vec F_{\text{luar}}$. ¦ $\frac{d\vec P}{dt}=\sum\vec F_{\text{ext}}$, and the centre of mass moves by $M\vec a_{cm}=\sum\vec F_{\text{ext}}$.
. **Asumsi:** kumpulan benda yang tetap (nggak ada massa keluar masuk), dan hukum ketiga berlaku untuk setiap pasang. ¦ **Assumption:** a fixed set of bodies (no mass enters or leaves), and the third law holds for every pair.
. $\sum_i\dot{\vec p}_i=\sum_i\vec F_i^{\text{luar}}+\sum_i\sum_{j\ne i}\vec F_{ij}$. Di jumlah ganda, $\vec F_{ij}$ dan $\vec F_{ji}$ muncul berpasangan dan saling hapus. ¦ $\sum_i\dot{\vec p}_i=\sum_i\vec F_i^{\text{ext}}+\sum_i\sum_{j\ne i}\vec F_{ij}$. In the double sum $\vec F_{ij}$ and $\vec F_{ji}$ appear in pairs and cancel.
. $\vec R=\frac1M\sum m_i\vec r_i$, jadi $M\dot{\vec R}=\vec P$, dan yang kedua mengikuti. $\blacksquare$ ¦ $\vec R=\frac1M\sum m_i\vec r_i$, so $M\dot{\vec R}=\vec P$, and the second follows. $\blacksquare$
. **Batas berlakunya:** kekekalannya per komponen. Bola yang memantul di lantai kehilangan kekekalan arah tegak, tapi arah mendatarnya utuh kalau lantainya licin. ¦ **Where it stops:** conservation holds component by component. A ball bouncing off the floor loses it vertically, but keeps it horizontally if the floor is smooth.
}
{= Peluru meledak jadi dua bagian sama besar di puncak lintasannya, 45 m di atas tanah, saat lajunya 20 m/s. Satu bagian jatuh lurus ke bawah dari diam. Di mana yang lain mendarat? ¦ A shell bursts into two equal halves at the top of its path, 45 m up, moving at 20 m/s. One half drops straight down from rest. Where does the other land?
. Momentum mendatar: yang lain 40 m/s. Keduanya jatuh selama $\sqrt{\frac{90}{9.8}}=3.03$ s. Jaraknya 121 m dari titik di bawah ledakan. ¦ Horizontal momentum: the other half has 40 m/s. Both fall for $\sqrt{\frac{90}{9.8}}=3.03$ s. It lands 121 m from the point below the burst.
. Periksa: pusat massanya di 60.6 m, tepat di tempat peluru utuh akan jatuh. ¦ Check: the centre of mass is at 60.6 m, exactly where the whole shell would have landed.
}
# Impuls ¦ Impulse
{! $\int\vec F\,dt=\Delta\vec p$, dan untuk benturan singkat gaya biasa seperti berat boleh diabaikan. ¦ $\int\vec F\,dt=\Delta\vec p$, and in a short impact ordinary forces such as weight may be ignored.
. **Asumsi:** lama benturan $\Delta t$ kecil, sementara $\Delta\vec p$ dari benturan berhingga. ¦ **Assumption:** the impact time $\Delta t$ is small while the $\Delta\vec p$ of the impact is finite.
. Integralkan hukum kedua. Berat menyumbang $mg\Delta t\to0$. Gaya benturannya sendiri rata-rata $\frac{\Delta p}{\Delta t}\to\infty$. Posisi berubah $\sim v\Delta t\to0$. $\blacksquare$ ¦ Integrate the second law. Weight contributes $mg\Delta t\to0$. The impact force averages $\frac{\Delta p}{\Delta t}\to\infty$. Positions change by $\sim v\Delta t\to0$. $\blacksquare$
. **Batas berlakunya:** gaya **kendala** ikut membesar. Normal dan gesekan saat benturan nggak boleh diabaikan: gesekan impulsifnya sampai $\mu\int N\,dt$. ¦ **Where it stops:** **constraint** forces grow too. Normal force and friction during an impact may not be ignored: impulsive friction reaches $\mu\int N\,dt$.
}
{= Telur 60 g jatuh dari 1 m ke lantai (berhenti dalam 1 ms) dan ke busa (50 ms). Gaya rata-ratanya? ¦ A 60 g egg falls 1 m onto a floor (stops in 1 ms) and onto foam (50 ms). The average forces?
. $v=4.43$ m/s, $\Delta p=0.266$ kg m/s: 266 N dan 5.3 N (ditambah beratnya, 0.6 N). Kantong udara mobil adalah busa itu. ¦ $v=4.43$ m/s, $\Delta p=0.266$ kg m/s: 266 N and 5.3 N (plus its weight, 0.6 N). A car's airbag is that foam.
}
# Mencari pusat massa ¦ Finding the centre of mass
. Untuk benda kontinu $\vec R=\frac1M\int\vec r\,dm$. Tiga jalan pintas: simetri, ganti bagian dengan pusat massanya sendiri, dan lubang sebagai massa **negatif**. ¦ For a continuous body $\vec R=\frac1M\int\vec r\,dm$. Three shortcuts: symmetry, replacing a part by its own centre, and treating a hole as **negative** mass.
| Benda ¦ Body | Pusat massa dari alas ¦ Centre above the base
| Kawat setengah lingkaran ¦ Semicircular wire | $\frac{2R}\pi$
| Pelat setengah lingkaran ¦ Semicircular plate | $\frac{4R}{3\pi}$
| Setengah bola pejal ¦ Solid hemisphere | $\frac38R$
| Kerucut pejal ¦ Solid cone | $\frac14h$
# Tantangan ¦ Challenges
{ Orang 60 kg berjalan 4 m dari ujung ke ujung perahu 140 kg di air tenang. Sejauh apa perahunya bergeser? Dan bagaimana kalau ada hambatan air $F=-bv$ yang kecil? ¦ A 60 kg person walks 4 m from end to end of a 140 kg boat in still water. How far does the boat move? And what if there is a small water drag $F=-bv$?
. Tanpa hambatan pusat massa diam: $\frac{60}{200}\cdot4=1.2$ m. ¦ Without drag the centre of mass stays put: $\frac{60}{200}\cdot4=1.2$ m.
. Dengan hambatan linear: dari diam sampai diam, $\Delta P=0=-b\int v\,dt=-b\,\Delta x_{\text{perahu}}$. Setelah menunggu cukup lama perahunya kembali **tepat** ke tempat semula, sekecil apa pun $b$. ¦ With linear drag: from rest to rest, $\Delta P=0=-b\int v\,dt=-b\,\Delta x_{\text{boat}}$. After a long enough wait the boat returns **exactly** to its place, however small $b$ is.
}
{ Sepuluh orang bermassa $m$ di gerobak $M$ yang licin melompat ke belakang dengan laju $u$ relatif gerobak. Mana yang lebih cepat: melompat bersama, atau satu per satu? ¦ Ten people of mass $m$ on a frictionless cart $M$ jump off backwards at speed $u$ relative to the cart. Which gives more speed: together or one by one?
. Bersama: $V=\frac{10mu}{M+10m}$. Satu per satu: $V=\sum_{k=1}^{10}\frac{mu}{M+km}$ (laju $u$ relatif gerobak **sesudah** lompatan). ¦ Together: $V=\frac{10mu}{M+10m}$. One by one: $V=\sum_{k=1}^{10}\frac{mu}{M+km}$ (speed $u$ relative to the cart **after** the jump).
. Tiap suku $\ge\frac{mu}{M+10m}$, jadi satu per satu menang. Roket adalah limitnya: sangat banyak lompatan sangat kecil. $\blacksquare$ ¦ Every term is $\ge\frac{mu}{M+10m}$, so one by one wins. A rocket is the limit: very many very small jumps. $\blacksquare$
}
{ Dari piringan berjari-jari $R$ dibuang piringan bergaris tengah $R$ yang menyinggung tepi. Di mana pusat massa sisanya? Berapa jari-jari lubang (menyinggung tepi) supaya pusat massanya tepat di tepi lubang? ¦ A disc of diameter $R$, touching the rim, is cut from a disc of radius $R$. Where is the centre of mass of the rest? What radius of hole (touching the rim) puts the centre exactly on the hole's edge?
. $x=\frac{0-\frac14\cdot\frac R2}{1-\frac14}=-\frac R6$. ¦ $x=\frac{0-\frac14\cdot\frac R2}{1-\frac14}=-\frac R6$.
. Lubang $r$: pusatnya di $R-r$, tepinya di $R-2r$. $-\frac{r^2(R-r)}{R^2-r^2}=-\frac{r^2}{R+r}=R-2r$, jadi $-r^2=R^2-rR-2r^2$, $r^2+rR-R^2=0$, dan $r=\frac{\sqrt5-1}2R$: rasio emas. ¦ A hole $r$: centre at $R-r$, edge at $R-2r$. $-\frac{r^2(R-r)}{R^2-r^2}=-\frac{r^2}{R+r}=R-2r$, so $-r^2=R^2-rR-2r^2$, $r^2+rR-R^2=0$ and $r=\frac{\sqrt5-1}2R$: the golden ratio.
}
? Dua astronot (60 dan 90 kg) saling dorong. Yang ringan 3 m/s. Yang berat? ¦ Two astronauts (60 and 90 kg) push apart. The lighter gets 3 m/s. The heavier?
+ 2 m/s
- 3 m/s
- 4.5 m/s
- 1.5 m/s
^ $\frac{60\cdot3}{90}$.
? Bola 0.2 kg menumbuk tembok 10 m/s dan memantul 8 m/s. Impulsnya? ¦ A 0.2 kg ball hits a wall at 10 m/s and rebounds at 8 m/s. The impulse?
+ 3.6 N s
- 0.4 N s
- 2 N s
- 1.6 N s
^ $0.2\cdot(10+8)$.
? Kapan momentum total sistem kekal? ¦ When is the total momentum of a system conserved?
+ Kalau jumlah gaya luarnya nol ¦ When the external forces add to zero
- Kalau energinya kekal ¦ When its energy is conserved
- Kalau nggak ada gaya di dalamnya ¦ When there are no internal forces
- Selalu ¦ Always
^ Gaya dalam boleh sebesar apa pun. ¦ Internal forces may be as large as they like.
? Pusat massa Bumi (81) dan Bulan (1), berjarak 384 000 km. Dari pusat Bumi? ¦ The centre of mass of the Earth (81) and Moon (1), 384,000 km apart. From the Earth's centre?
+ 4 700 km
- 192 000 km
- 0
- 38 400 km
^ $\frac{384000}{82}$: masih di dalam Bumi. ¦ $\frac{384000}{82}$: still inside the Earth.
? Pelompat tinggi melengkung di atas mistar. Pusat massanya bisa... ¦ A high jumper arches over the bar. Their centre of mass can...
+ lewat di bawah mistar ¦ pass below the bar
- hanya di atas mistar ¦ only pass above the bar
- berhenti di puncak selama melengkung ¦ stop at the top while arching
- keluar dari parabola ¦ leave the parabola
^ Pusat massa boleh ada di luar badan. ¦ The centre of mass may lie outside the body.
? Pasir jatuh tegak ke gerobak yang meluncur bebas di rel licin. Lajunya? ¦ Sand falls vertically into a cart coasting on smooth rails. Its speed?
+ Turun ¦ Falls
- Naik ¦ Rises
- Tetap ¦ Stays
- Nol seketika ¦ Zero at once
^ Momentum mendatar tetap, massa bertambah. ¦ Horizontal momentum is constant, the mass grows.
`),

lesson('fi-massa', 'fi-kekal', 'Aliran massa dan roket ¦ Mass flow and rockets', 'Kalau massanya mengalir, $F=ma$ perlu ditulis ulang dengan hati-hati. Hasilnya persamaan yang membawa orang ke Bulan. ¦ When mass flows, $F=ma$ must be rewritten with care. The result is the equation that took people to the Moon.', String.raw`
. Hukum kedua berlaku untuk **kumpulan benda yang tetap**. Untuk roket atau ban berjalan, ikuti massa yang sama selama $dt$, lalu tulis momentumnya sebelum dan sesudah. Jangan asal menulis $\frac{d(mv)}{dt}$. ¦ The second law holds for a **fixed set of matter**. For a rocket or a conveyor belt, follow the same matter for a time $dt$ and write its momentum before and after. Never just write $\frac{d(mv)}{dt}$.
{! (Tsiolkovsky) $m\dot v=-u\dot m+F_{\text{luar}}$, dan tanpa gaya luar $\Delta v=u\ln\frac{m_0}{m_1}$. ¦ (Tsiolkovsky) $m\dot v=-u\dot m+F_{\text{ext}}$, and without external force $\Delta v=u\ln\frac{m_0}{m_1}$.
. **Asumsi:** gas keluar dengan laju tetap $u$ relatif roket, ke belakang. ¦ **Assumption:** gas leaves at constant speed $u$ relative to the rocket, backwards.
. Sebelum: $mv$. Sesudah: roket $(m+dm)(v+dv)$ dengan $dm<0$, dan gas $-dm$ dengan kecepatan $v-u$: ¦ Before: $mv$. After: the rocket $(m+dm)(v+dv)$ with $dm<0$, and gas $-dm$ at velocity $v-u$:
= (m+dm)(v+dv)-dm(v-u)-mv=m\,dv+u\,dm=F_{\text{luar}}\,dt
. $dm\,dv$ orde dua. Tanpa gaya luar $dv=-u\frac{dm}m$. $\blacksquare$ ¦ $dm\,dv$ is second order. Without external force $dv=-u\frac{dm}m$. $\blacksquare$
. **Batas berlakunya:** $\Delta v$ nggak bergantung pada seberapa cepat bahan bakarnya dibakar, **kecuali** ada gravitasi: selama membakar kamu kehilangan $gt$, jadi bakar cepat. ¦ **Where it stops:** $\Delta v$ does not depend on how fast you burn, **unless** there is gravity: while burning you lose $gt$, so burn fast.
}
{= Ke orbit rendah butuh kira-kira 9.4 km/s termasuk kerugian. Dengan $u=3.0$ km/s, berapa bagian massa awal yang boleh sampai? Bandingkan dengan $u=4.4$ km/s. ¦ Low orbit takes about 9.4 km/s including losses. With $u=3.0$ km/s, what fraction of the initial mass can arrive? Compare with $u=4.4$ km/s.
. $e^{-9.4/3}=4.4\%$, dan itu termasuk tangki dan mesinnya. Hidrogen cair: $e^{-9.4/4.4}=11.8\%$. Karena logaritma, bahan bakar yang lebih baik jauh lebih berharga dari bahan bakar yang lebih banyak. ¦ $e^{-9.4/3}=4.4\%$, tanks and engines included. Liquid hydrogen: $e^{-9.4/4.4}=11.8\%$. Because of the logarithm, better fuel is worth far more than more fuel.
}
# Ban berjalan ¦ The conveyor belt
{! Menjaga ban berlaju $v$ saat pasir jatuh $\dot m$ butuh gaya $\dot mv$ dan daya $\dot mv^2$: dua kali energi kinetik yang didapat pasirnya. ¦ Keeping a belt at speed $v$ while sand lands at $\dot m$ needs a force $\dot mv$ and a power $\dot mv^2$: twice the kinetic energy the sand gains.
. **Asumsi:** pasir jatuh tanpa kecepatan mendatar, dan akhirnya bergerak bersama ban. ¦ **Assumption:** sand lands without horizontal velocity and ends up moving with the belt.
. Tiap $dt$, massa $\dot m\,dt$ mendapat momentum $\dot mv\,dt$. Dayanya $Fv=\dot mv^2$, sementara $\frac{dK}{dt}=\frac12\dot mv^2$. ¦ In each $dt$ a mass $\dot m\,dt$ gains momentum $\dot mv\,dt$. The power is $Fv=\dot mv^2$, while $\frac{dK}{dt}=\frac12\dot mv^2$.
. Separuh yang hilang adalah panas: butir pasir tergelincir sejauh $\frac{v^2}{2a}$ sementara ban maju $\frac{v^2}a$, berapa pun gesekannya. $\blacksquare$ ¦ The missing half is heat: a grain slides $\frac{v^2}{2a}$ while the belt advances $\frac{v^2}a$, whatever the friction. $\blacksquare$
. **Batas berlakunya:** separuh yang sama hilang saat mengisi kapasitor lewat resistor. Kalau pasirnya sudah datang dengan kecepatan $v$, nggak ada yang hilang. ¦ **Where it stops:** the same half is lost when charging a capacitor through a resistor. If the sand already arrives at speed $v$, nothing is lost.
}
{= Pasir 50 kg/s jatuh ke ban 2 m/s. Gaya, daya, dan panasnya? ¦ Sand lands at 50 kg/s on a belt moving at 2 m/s. The force, power and heat?
. 100 N, 200 W, dan 100 W jadi panas. ¦ 100 N, 200 W, and 100 W becomes heat.
}
# Tantangan ¦ Challenges
{ Rantai panjang $L$, massa $M$ digantung tepat menyentuh timbangan, lalu dilepas. Berapa yang ditunjukkan timbangan saat $x$ sudah mendarat? ¦ A chain of length $L$, mass $M$ hangs just touching a scale and is released. What does the scale read when $x$ has landed?
. Yang masih jatuh bebas berlaju $v^2=2gx$. Momentum yang dihentikan per detik $\frac MLv\cdot v=2Mg\frac xL$, ditambah berat yang sudah diam $Mg\frac xL$: totalnya $3Mg\frac xL$. ¦ What still falls freely has $v^2=2gx$. The momentum stopped per second is $\frac MLv\cdot v=2Mg\frac xL$, plus the weight at rest $Mg\frac xL$: together $3Mg\frac xL$.
. Tepat sebelum selesai timbangan menunjukkan **tiga kali** beratnya. ¦ Just before the end the scale shows **three times** the weight.
}
{ Tetes hujan jatuh menembus kabut dan mengumpulkan massa sebanding jaraknya, $m=kx$, mulai dari nol. Cari percepatannya. ¦ A raindrop falls through mist and gathers mass in proportion to distance, $m=kx$, starting from nothing. Find its acceleration.
. Kabut yang ditelan diam, jadi $\frac{d(mv)}{dt}=mg$ di sini benar: $k(v^2+xa)=kxg$. Coba $a$ tetap: $v^2=2ax$, $3a=g$. $a=\frac g3$. ¦ The mist swallowed is at rest, so here $\frac{d(mv)}{dt}=mg$ is right: $k(v^2+xa)=kxg$. Try constant $a$: $v^2=2ax$, $3a=g$. $a=\frac g3$.
. Kalau tetesnya bola yang menyapu kabut, $m\propto x^3$, dan hasilnya $\frac g7$. ¦ If the drop is a sphere sweeping up mist, $m\propto x^3$, and the answer is $\frac g7$.
}
{ Roket dua tingkat. Tiap tingkat 10% massanya adalah struktur kosong. Muatan $1\%$ dari massa awal. Bagaimana membagi massanya supaya $\Delta v$ terbesar ($u$ sama)? ¦ A two-stage rocket. In each stage 10% of the mass is empty structure. The payload is $1\%$ of the initial mass. How should the mass be split for the largest $\Delta v$ (same $u$)?
. Sebut massa total di awal tiap tahap $1$, $\lambda$, lalu muatan $0.01$. $\Delta v=u\ln\frac{1}{0.1(1-\lambda)+\lambda}+u\ln\frac{\lambda}{0.1(\lambda-0.01)+0.01}$. ¦ Call the total mass at the start of each stage $1$, $\lambda$, and then the payload $0.01$. $\Delta v=u\ln\frac{1}{0.1(1-\lambda)+\lambda}+u\ln\frac{\lambda}{0.1(\lambda-0.01)+0.01}$.
. Dengan rasio $\rho$ muatan per massa, tiap tahap memberi $-\ln(0.1+0.9\rho)$, dan $\rho_1\rho_2=0.01$. Simetri memberi $\rho=0.1$: $\Delta v=2u\ln\frac1{0.19}=3.32u$. Satu tingkat hanya $u\ln\frac1{0.109}=2.22u$. ¦ With $\rho$ the payload ratio, each stage gives $-\ln(0.1+0.9\rho)$, and $\rho_1\rho_2=0.01$. Symmetry gives $\rho=0.1$: $\Delta v=2u\ln\frac1{0.19}=3.32u$. A single stage gives only $u\ln\frac1{0.109}=2.22u$.
}
? Roket membuang 63% massanya sebagai gas. $\Delta v$-nya? ¦ A rocket throws out 63% of its mass as gas. Its $\Delta v$?
+ $u$
- $0.63u$
- $2u$
- $0.37u$
^ $\ln\frac1{0.37}=1$.
? Gaya dorong roket: 200 kg/s dengan $u=2500$ m/s? ¦ A rocket's thrust: 200 kg/s at $u=2500$ m/s?
+ 500 kN
- 12.5 kN
- 625 MN
- 250 kN
^ $u|\dot m|$.
? Bisakah roket bergerak lebih cepat dari $u$? ¦ Can a rocket go faster than $u$?
+ Ya, kalau $\frac{m_0}{m_1}>e$ ¦ Yes, if $\frac{m_0}{m_1}>e$
- Nggak pernah ¦ Never
- Hanya di atmosfer ¦ Only in the atmosphere
- Hanya kalau $u$ berubah ¦ Only if $u$ varies
^ Gasnya lalu bergerak ke depan juga, dilihat dari Bumi. ¦ The gas then moves forwards too, seen from the Earth.
? Selang menyemprot tembok: 3 kg/s, 10 m/s, airnya jatuh. Gayanya? ¦ A hose hits a wall: 3 kg/s at 10 m/s, and the water drops. The force?
+ 30 N
- 60 N
- 150 N
- 300 N
^ $\dot mv$. Dua kali lipat kalau airnya memantul balik. ¦ $\dot mv$. Twice that if the water bounced back.
? Gerobak penuh pasir bocor lurus ke bawah sambil meluncur di rel licin. Lajunya? ¦ A cart of sand leaks straight down while coasting on smooth rails. Its speed?
+ Tetap ¦ Stays
- Naik ¦ Rises
- Turun ¦ Falls
- Naik lalu turun ¦ Rises, then falls
^ Pasirnya pergi membawa momentumnya sendiri: $u=0$. ¦ The sand leaves with its own momentum: $u=0$.
? Helikopter 1000 kg melayang, meniup udara ke bawah 20 m/s. Aliran udaranya? ¦ A 1000 kg helicopter hovers, blowing air down at 20 m/s. The air flow?
+ 490 kg/s
- 50 kg/s
- 9800 kg/s
- 24.5 kg/s
^ $\frac{mg}v$.
`),

lesson('fi-kerja', 'fi-kekal', 'Kerja dan energi kinetik ¦ Work and kinetic energy', 'Integralkan gaya sepanjang jarak, bukan waktu, dan semua detail waktunya hilang dari soal. ¦ Integrate force over distance instead of time, and every detail of the timing drops out of the problem.', String.raw`
. Momentum menjawab "berapa lama". Energi menjawab "sejauh apa". Kalau soal nggak menyebut waktu, mulailah dari energi. ¦ Momentum answers "for how long". Energy answers "how far". If a problem never mentions time, start with energy.
{! $\int\vec F\cdot d\vec r=\frac12mv_2^2-\frac12mv_1^2$, dengan $\vec F$ jumlah semua gaya. ¦ $\int\vec F\cdot d\vec r=\frac12mv_2^2-\frac12mv_1^2$, with $\vec F$ the sum of all forces.
. **Asumsi:** massa tetap, kerangka inersia, benda diperlakukan sebagai titik. ¦ **Assumption:** constant mass, an inertial frame, the body treated as a point.
= \frac{d}{dt}\left(\tfrac12m\vec v\cdot\vec v\right)=m\vec a\cdot\vec v=\vec F\cdot\vec v\ \Rightarrow\ \Delta K=\int\vec F\cdot\vec v\,dt=\int\vec F\cdot d\vec r\quad\blacksquare
. **Batas berlakunya:** untuk benda yang bisa berubah bentuk, gaya di titik yang **diam** nggak melakukan kerja walau mempercepat pusat massanya. Lantai nggak memberi energi saat kamu melompat; ototmu yang memberi. ¦ **Where it stops:** for a deformable body, a force on a point at **rest** does no work even while it accelerates the centre of mass. The floor gives you no energy when you jump; your muscles do.
}
. Gaya yang tegak lurus gerak (normal, tegangan bandul, gaya magnet) nggak pernah bekerja. Daya adalah $P=\vec F\cdot\vec v$. ¦ A force perpendicular to the motion (normal force, pendulum tension, magnetic force) never does work. Power is $P=\vec F\cdot\vec v$.
{= Mobil 1000 kg dengan daya tetap 60 kW ke roda. Berapa lama 0 sampai 100 km/jam, dan seberapa jauh? ¦ A 1000 kg car with a constant 60 kW at the wheels. How long from 0 to 100 km/h, and how far?
. $Pt=\frac12mv^2$: $t=\frac{1000\cdot27.8^2}{2\cdot60000}=6.4$ s. $v=\sqrt{\frac{2Pt}m}$, jadi $x=\frac23vt=119$ m. ¦ $Pt=\frac12mv^2$: $t=\frac{1000\cdot27.8^2}{2\cdot60000}=6.4$ s. $v=\sqrt{\frac{2Pt}m}$, so $x=\frac23vt=119$ m.
. Di awal rumusnya memberi percepatan tak hingga. Mobil sungguhan dibatasi ban ($a\le\mu g$) dulu, baru mesinnya. ¦ At the start the formula gives infinite acceleration. A real car is limited by its tyres first ($a\le\mu g$), then by its engine.
}
# Gaya yang berubah ¦ Varying forces
. Pegas $F=-kx$: kerja menarik dari 0 sampai $x$ adalah $\frac12kx^2$. Untuk gaya lain, luas di bawah grafik $F(x)$. ¦ A spring $F=-kx$: the work to stretch from 0 to $x$ is $\frac12kx^2$. For other forces, the area under the $F(x)$ graph.
{! Menarik benda **perlahan** lewat bukit bentuk apa pun, dengan gaya sepanjang lintasan, butuh kerja $mgh+\mu mgd$, dengan $d$ jarak **mendatar**. ¦ Pulling a body **slowly** over a hill of any shape, with the force along the path, takes work $mgh+\mu mgd$, with $d$ the **horizontal** distance.
. **Asumsi:** sangat pelan ($v^2/r$ diabaikan), arah tarikannya selalu menyinggung lintasan, dan lintasannya nggak berbalik. ¦ **Assumption:** very slow ($v^2/r$ ignored), the pull always along the path, and the path never doubles back.
. Di kemiringan $\theta$: $N=mg\cos\theta$, jadi kerja melawan gesekan $\mu mg\cos\theta\,ds=\mu mg\,dx$. Melawan gravitasi $mg\sin\theta\,ds=mg\,dy$. Integralkan. $\blacksquare$ ¦ At slope $\theta$: $N=mg\cos\theta$, so the work against friction is $\mu mg\cos\theta\,ds=\mu mg\,dx$. Against gravity $mg\sin\theta\,ds=mg\,dy$. Integrate. $\blacksquare$
. **Batas berlakunya:** kalau bergerak cepat, $N$ mendapat tambahan $\pm\frac{mv^2}r$, dan bentuk bukitnya jadi penting. ¦ **Where it stops:** moving fast, $N$ gains $\pm\frac{mv^2}r$, and the shape of the hill matters.
}
{= Balok 2 kg didorong pegas ($k=500$ N/m, ditekan 20 cm) di lantai dengan $\mu=0.3$. Sejauh apa ia meluncur dari titik lepas? ¦ A 2 kg block is launched by a spring ($k=500$ N/m, compressed 20 cm) over a floor with $\mu=0.3$. How far does it travel in all?
. $\frac12\cdot500\cdot0.04=10$ J $=\mu mgd=5.88d$: $d=1.70$ m dihitung dari posisi tertekan. ¦ $\frac12\cdot500\cdot0.04=10$ J $=\mu mgd=5.88d$: $d=1.70$ m, measured from the compressed position.
}
# Tantangan ¦ Challenges
{ Pelompat bungee 70 kg, tali 20 m dengan $k=50$ N/m. Seberapa dalam ia jatuh, dan berapa percepatan terbesarnya? ¦ A 70 kg bungee jumper, a 20 m cord with $k=50$ N/m. How far do they fall, and what is the greatest acceleration?
. $mg(20+x)=\frac12kx^2$: $25x^2-686x-13720=0$, $x=40.9$ m, jadi total 60.9 m. Di dasar $\frac{kx}m-g=19.4$ m/s², hampir $2g$. ¦ $mg(20+x)=\frac12kx^2$: $25x^2-686x-13720=0$, $x=40.9$ m, so 60.9 m in all. At the bottom $\frac{kx}m-g=19.4$ m/s², almost $2g$.
}
{ Di kereta berlaju $V$ kamu melempar bola ke depan dengan laju $v$. Kamu memberi $\frac12mv^2$. Orang di tanah melihat energinya bertambah $\frac12m(V+v)^2-\frac12mV^2$, yang jauh lebih besar. Siapa yang membayar selisihnya? ¦ On a train at speed $V$ you throw a ball forwards at $v$. You give it $\frac12mv^2$. Someone on the ground sees its energy grow by $\frac12m(V+v)^2-\frac12mV^2$, far more. Who pays the difference?
. Selisihnya $mvV$. Saat melempar, kakimu mendorong kereta ke belakang dengan impuls $mv$. Mesin (atau energi kinetik kereta) melakukan kerja $mv\cdot V$ untuk menjaga lajunya. $\blacksquare$ ¦ The difference is $mvV$. While throwing, your feet push the train backwards with impulse $mv$. The engine (or the train's kinetic energy) does work $mv\cdot V$ to keep its speed. $\blacksquare$
. Kerja bergantung kerangka, tapi teorema kerja-energi benar di semuanya. ¦ Work depends on the frame, yet the work-energy theorem holds in all of them.
}
{ Roket membakar bahan bakar yang sama banyak di tempat jauh dari planet, atau saat melintas cepat di dekat planet. Mana yang memberi energi lebih besar? ¦ A rocket burns the same fuel far from a planet, or while passing it at high speed. Which gives more energy?
. Dorongan singkat memberi $\Delta v$ yang sama, tapi $\Delta K=mv\Delta v+\frac12m\Delta v^2$ lebih besar kalau $v$ besar. Namanya efek Oberth, dan karena itu wahana menyalakan mesin di titik terdekatnya. ¦ A short burn gives the same $\Delta v$, but $\Delta K=mv\Delta v+\frac12m\Delta v^2$ is larger when $v$ is large. It is called the Oberth effect, and it is why probes fire their engines at closest approach.
. Energi tambahannya diambil dari bahan bakar yang dibuang: ia tertinggal lebih dalam di sumur gravitasi. ¦ The extra energy comes from the fuel thrown out: it is left deeper in the gravity well.
}
? Momentum benda dijadikan dua kali. Energi kinetiknya? ¦ A body's momentum doubles. Its kinetic energy?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- 8 kali ¦ 8 times
- $\sqrt2$ kali ¦ $\sqrt2$ times
^ $\frac{p^2}{2m}$.
? Kerja gravitasi pada satelit di orbit lingkaran, satu putaran? ¦ The work gravity does on a satellite in circular orbit, per turn?
+ 0
- $2\pi rmg$
- $mgr$
- $\frac12mv^2$
^ Selalu tegak lurus geraknya. ¦ Always perpendicular to the motion.
? Truk dan mobil berenergi kinetik sama, gaya rem sama. Jarak berhentinya? ¦ A lorry and a car have equal kinetic energy and equal braking force. Their stopping distances?
+ Sama ¦ Equal
- Truk lebih jauh ¦ The lorry's is longer
- Mobil lebih jauh ¦ The car's is longer
- Bergantung pada laju ¦ It depends on speed
^ $Fd=K$. Waktunya yang beda. ¦ $Fd=K$. The times differ.
? Gaya $F=6x^2$ N dari 0 sampai 2 m. Kerjanya? ¦ A force $F=6x^2$ N from 0 to 2 m. The work?
+ 16 J
- 48 J
- 24 J
- 12 J
^ $2x^3$.
? Mesin 30 kW mendorong mobil pada 30 m/s tetap. Gaya hambat totalnya? ¦ An engine gives 30 kW at a steady 30 m/s. The total drag?
+ 1000 N
- 900 N
- 900 kN
- 0
^ $\frac Pv$.
? Hambatan udara $\propto v^2$. Daya untuk laju dua kali? ¦ Air drag $\propto v^2$. The power for twice the speed?
+ 8 kali ¦ 8 times
- 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- 16 kali ¦ 16 times
^ $Fv\propto v^3$.
`),

lesson('fi-potensial', 'fi-kekal', 'Energi potensial dan kestabilan ¦ Potential energy and stability', 'Kalau kerja nggak bergantung pada jalannya, gayanya cukup digambar sebagai lereng. Benda meluncur, berayun, atau terjebak di sana. ¦ If work does not depend on the path, a force can be drawn as a slope. Bodies slide, swing or get trapped on it.', String.raw`
. Grafik energi potensial adalah peta. Tanpa menyelesaikan satu persamaan gerak pun, kamu bisa melihat di mana benda setimbang, di mana ia berbalik, dan apakah ia bisa lepas. ¦ A graph of potential energy is a map. Without solving a single equation of motion you can see where a body balances, where it turns back, and whether it can escape.
{! Untuk gaya yang hanya bergantung posisi di satu dimensi, $U(x)=-\int^xF\,dx'$ membuat $\frac12mv^2+U(x)$ tetap, dan $F=-\frac{dU}{dx}$. ¦ For a force depending only on position in one dimension, $U(x)=-\int^xF\,dx'$ makes $\frac12mv^2+U(x)$ constant, and $F=-\frac{dU}{dx}$.
. **Asumsi:** $F$ kontinu dan hanya fungsi $x$. ¦ **Assumption:** $F$ is continuous and a function of $x$ alone.
= \frac d{dt}\left(\tfrac12mv^2+U\right)=mv\dot v+\frac{dU}{dx}v=v\,(m\dot v-F)=0\quad\blacksquare
. **Batas berlakunya:** gesekan bergantung pada **arah** gerak, jadi nggak punya $U$. Di dua dan tiga dimensi $F(\vec r)$ saja belum cukup: kerjanya mengelilingi lintasan tertutup harus nol. ¦ **Where it stops:** friction depends on the **direction** of motion, so it has no $U$. In two and three dimensions $F(\vec r)$ is not enough: its work round every closed path must vanish.
}
| Gaya ¦ Force | $U$
| Berat ¦ Weight | $mgy$
| Pegas ¦ Spring | $\frac12kx^2$
| Gravitasi ¦ Gravity | $-\frac{GMm}r$
| Muatan ¦ Charges | $\frac{q_1q_2}{4\pi\varepsilon_0r}$
# Membaca grafiknya ¦ Reading the graph
& fi-potensial $U=\frac14x^4-\frac a2x^2$ dan gayanya. Naikkan $a$ lewat nol: satu lembah pecah jadi dua. ¦ $U=\frac14x^4-\frac a2x^2$ and its force. Raise $a$ through zero: one valley splits into two.
* Gerak hanya mungkin di tempat $E\ge U(x)$. Titik $E=U$ adalah titik balik. ¦ Motion is possible only where $E\ge U(x)$. Points with $E=U$ are turning points.
* $U'=0$ setimbang; $U''>0$ stabil, $U''<0$ nggak stabil. ¦ $U'=0$ is equilibrium; $U''>0$ stable, $U''<0$ unstable.
{! Di dekat minimum $x_0$ dengan $U''(x_0)>0$, benda berayun dengan $\omega=\sqrt{\frac{U''(x_0)}m}$. ¦ Near a minimum $x_0$ with $U''(x_0)>0$ a body oscillates with $\omega=\sqrt{\frac{U''(x_0)}m}$.
. **Asumsi:** simpangannya cukup kecil sehingga suku pangkat tiga diabaikan. ¦ **Assumption:** the displacement is small enough to drop the cubic term.
. Taylor: $U\approx U_0+0+\frac12U''(x_0)(x-x_0)^2$, jadi $m\ddot x=-U''(x_0)(x-x_0)$. $\blacksquare$ **Setiap** lembah yang mulus adalah pegas kalau dilihat cukup dekat. ¦ Taylor: $U\approx U_0+0+\frac12U''(x_0)(x-x_0)^2$, so $m\ddot x=-U''(x_0)(x-x_0)$. $\blacksquare$ **Every** smooth valley is a spring if you look closely enough.
. **Batas berlakunya:** kalau $U''(x_0)=0$ (misalnya $U=\alpha x^4$), periodenya bergantung pada amplitudo: $T\propto\frac1A$. ¦ **Where it stops:** if $U''(x_0)=0$ (say $U=\alpha x^4$) the period depends on amplitude: $T\propto\frac1A$.
}
{= Dua atom argon: $U=\varepsilon\left[\left(\frac{r_0}r\right)^{12}-2\left(\frac{r_0}r\right)^6\right]$ dengan $\varepsilon=1.65\cdot10^{-21}$ J, $r_0=0.382$ nm. Seberapa kaku "pegas"-nya? ¦ Two argon atoms: $U=\varepsilon\left[\left(\frac{r_0}r\right)^{12}-2\left(\frac{r_0}r\right)^6\right]$ with $\varepsilon=1.65\cdot10^{-21}$ J, $r_0=0.382$ nm. How stiff is their "spring"?
. $U'(r_0)=0$ dan $U''(r_0)=\frac{\varepsilon}{r_0^2}(156-84)=\frac{72\varepsilon}{r_0^2}=0.81$ N/m: sekaku pegas mainan, tapi di antara dua atom. ¦ $U'(r_0)=0$ and $U''(r_0)=\frac{\varepsilon}{r_0^2}(156-84)=\frac{72\varepsilon}{r_0^2}=0.81$ N/m: like a toy spring, but between two atoms.
}
{= Benda kecil meluncur dari puncak bola licin berjari-jari $R$. Di sudut mana ia lepas? ¦ A small body slides from the top of a smooth sphere of radius $R$. At which angle does it leave?
. Energi: $v^2=2gR(1-\cos\theta)$. Lepas saat $N=mg\cos\theta-\frac{mv^2}R=0$: $\cos\theta=\frac23$, $\theta=48.2°$. ¦ Energy: $v^2=2gR(1-\cos\theta)$. It leaves when $N=mg\cos\theta-\frac{mv^2}R=0$: $\cos\theta=\frac23$, $\theta=48.2°$.
. Kebalikannya: untuk melewati lingkaran tegak berjari-jari $R$, mulailah dari ketinggian minimal $\frac52R$. ¦ The reverse: to get round a vertical loop of radius $R$, start from a height of at least $\frac52R$.
}
# Tantangan ¦ Challenges
{ Manik di gelang yang diputar $\omega$ (dari materi gerak melingkar). Pakai potensial efektif untuk menunjukkan kapan dasar gelang berhenti stabil. ¦ The bead on a hoop spun at $\omega$ (from the circular motion lesson). Use an effective potential to show when the bottom stops being stable.
= U_{\text{ef}}=mgR(1-\cos\theta)-\tfrac12m\omega^2R^2\sin^2\theta,\qquad U_{\text{ef}}''(0)=mgR-m\omega^2R^2
. Tandanya berubah di $\omega^2=\frac gR$. Di atas itu, di $\cos\theta_0=\frac g{\omega^2R}$: $U''=m\omega^2R^2\sin^2\theta_0>0$, stabil. Frekuensi ayunannya $\omega\sin\theta_0$. $\blacksquare$ ¦ Its sign changes at $\omega^2=\frac gR$. Above that, at $\cos\theta_0=\frac g{\omega^2R}$: $U''=m\omega^2R^2\sin^2\theta_0>0$, stable. The bead then swings at $\omega\sin\theta_0$. $\blacksquare$
}
{ Kubus bersisi $2b$ diletakkan di puncak silinder kasar berjari-jari $R$. Kapan ia stabil? ¦ A cube of side $2b$ balances on top of a rough cylinder of radius $R$. When is it stable?
. Kubus menggelinding tanpa slip sejauh sudut $\theta$: tinggi pusatnya $h=(R+b)\cos\theta+R\theta\sin\theta$. $h''(0)=-(R+b)+2R=R-b$. ¦ The cube rolls without slipping through an angle $\theta$: its centre is at height $h=(R+b)\cos\theta+R\theta\sin\theta$. $h''(0)=-(R+b)+2R=R-b$.
. Stabil kalau $b<R$: kubus yang lebih kecil dari silindernya aman. $\blacksquare$ ¦ Stable when $b<R$: a cube smaller than the cylinder is safe. $\blacksquare$
}
{ Partikel di $U=\alpha|x|^n$. Bagaimana periodenya bergantung pada energi? ¦ A particle in $U=\alpha|x|^n$. How does its period depend on energy?
= T=4\int_0^A\frac{dx}{\sqrt{\frac2m(E-\alpha x^n)}}=\frac{4A}{\sqrt{2E/m}}\int_0^1\frac{du}{\sqrt{1-u^n}},\qquad A=\left(\frac E\alpha\right)^{1/n}
. $T\propto E^{\frac1n-\frac12}$. Hanya $n=2$ yang periodenya nggak bergantung pada energi: jam butuh lembah parabola. $\blacksquare$ ¦ $T\propto E^{\frac1n-\frac12}$. Only $n=2$ gives a period free of energy: clocks need a parabolic valley. $\blacksquare$
}
? $U=3x^2-x^3$. Titik setimbangnya? ¦ $U=3x^2-x^3$. Its equilibria?
+ $x=0$ stabil, $x=2$ nggak ¦ $x=0$ stable, $x=2$ not
- $x=0$ dan $x=2$ stabil ¦ $x=0$ and $x=2$ stable
- $x=3$ stabil ¦ $x=3$ stable
- $x=0$ nggak stabil, $x=2$ stabil ¦ $x=0$ unstable, $x=2$ stable
^ $U''=6-6x$.
? Laju lepas dari planet berjari-jari sama tapi 4 kali lebih padat? ¦ The escape speed from a planet of equal radius but 4 times the density?
+ 2 kali ¦ 2 times
- 4 kali ¦ 4 times
- 16 kali ¦ 16 times
- Sama ¦ The same
^ $\sqrt{\frac{2GM}R}$.
? Energi total satelit di orbit lingkaran? ¦ The total energy of a satellite in a circular orbit?
+ $-\frac{GMm}{2r}$
- $\frac{GMm}{2r}$
- $-\frac{GMm}r$
- 0
^ $K=-\frac12U$. Menurunkan energinya justru mempercepatnya. ¦ $K=-\frac12U$. Lowering its energy makes it faster.
? $U$ digeser naik 100 J di mana-mana. Geraknya? ¦ $U$ is raised by 100 J everywhere. The motion?
+ Nggak berubah ¦ Unchanged
- Lebih cepat ¦ Faster
- Lebih lambat ¦ Slower
- Setimbangnya pindah ¦ The equilibrium moves
^ Hanya kemiringannya yang jadi gaya. ¦ Only the slope is a force.
? Pegas tegak: beban $m$ dilepas dari posisi pegas santai. Regangan terbesarnya? ¦ A vertical spring: a load $m$ is released with the spring relaxed. The greatest stretch?
+ $\frac{2mg}k$
- $\frac{mg}k$
- $\frac{mg}{2k}$
- $\frac{4mg}k$
^ $mgx=\frac12kx^2$: dua kali posisi setimbang. ¦ $mgx=\frac12kx^2$: twice the equilibrium stretch.
? Gaya mana yang **nggak** punya energi potensial? ¦ Which force has **no** potential energy?
+ Gesekan ¦ Friction
- Pegas ¦ A spring
- Gravitasi ¦ Gravity
- Gaya listrik muatan diam ¦ The electric force of charges at rest
^ Kerjanya bergantung pada panjang jalan. ¦ Its work depends on the length of the path.
`),

lesson('fi-tumbukan', 'fi-kekal', 'Tumbukan ¦ Collisions', 'Pindah ke kerangka pusat massa, dan setiap tumbukan jadi sederhana: kecepatan cuma berbalik atau berputar. ¦ Move to the centre-of-mass frame, and every collision becomes simple: velocities just reverse or turn.', String.raw`
. Momentum selalu kekal di tumbukan. Energi kinetik kekal kalau tumbukannya **lenting**. Di antaranya ada koefisien restitusi $e$: laju berpisah dibagi laju mendekat. ¦ Momentum is always conserved in a collision. Kinetic energy is conserved if it is **elastic**. In between is the coefficient of restitution $e$: speed of separation over speed of approach.
# Kerangka pusat massa ¦ The centre-of-mass frame
{! $K=\frac12MV^2+\frac12\mu u^2$ dengan $V$ kecepatan pusat massa, $u$ kecepatan relatif, dan $\mu=\frac{m_1m_2}{m_1+m_2}$. ¦ $K=\frac12MV^2+\frac12\mu u^2$ with $V$ the velocity of the centre of mass, $u$ the relative velocity, and $\mu=\frac{m_1m_2}{m_1+m_2}$.
. **Asumsi:** dua benda titik, $M=m_1+m_2$. ¦ **Assumption:** two point bodies, $M=m_1+m_2$.
. $\vec v_1=\vec V+\frac{m_2}M\vec u$ dan $\vec v_2=\vec V-\frac{m_1}M\vec u$. Kuadratkan dan jumlahkan: suku $\vec V\cdot\vec u$ saling hapus, sisanya $\frac12\frac{m_1m_2^2+m_2m_1^2}{M^2}u^2=\frac12\mu u^2$. $\blacksquare$ ¦ $\vec v_1=\vec V+\frac{m_2}M\vec u$ and $\vec v_2=\vec V-\frac{m_1}M\vec u$. Square and add: the $\vec V\cdot\vec u$ terms cancel, leaving $\frac12\frac{m_1m_2^2+m_2m_1^2}{M^2}u^2=\frac12\mu u^2$. $\blacksquare$
. Suku pertama nggak bisa disentuh gaya dalam. Hanya suku kedua yang bisa jadi panas, dan hilang $\frac12\mu u^2(1-e^2)$. ¦ Internal forces cannot touch the first term. Only the second can turn into heat, and the loss is $\frac12\mu u^2(1-e^2)$.
. **Batas berlakunya:** itulah alasan penumbuk partikel mengadu dua berkas: menembak sasaran diam membuang hampir semua energinya di suku pertama. (Dekat laju cahaya selisihnya lebih parah lagi.) ¦ **Where it stops:** that is why colliders smash two beams together: firing at a target at rest wastes most of the energy in the first term. (Near the speed of light the waste is even worse.)
}
{! Di tumbukan lenting satu dimensi kecepatan relatif berbalik: $v_1'=\frac{m_1-m_2}Mv_1+\frac{2m_2}Mv_2$. ¦ In a one-dimensional elastic collision the relative velocity reverses: $v_1'=\frac{m_1-m_2}Mv_1+\frac{2m_2}Mv_2$.
. **Asumsi:** lenting, segaris, tanpa gaya luar selama tumbukan. ¦ **Assumption:** elastic, along a line, no external forces during the collision.
. $V$ tetap, jadi $\frac12\mu u^2$ tetap, jadi $u'=\pm u$. Tanda plus berarti nggak bertumbukan, jadi $u'=-u$. $v_1'=V-\frac{m_2}Mu$. $\blacksquare$ ¦ $V$ is constant, so $\frac12\mu u^2$ is, so $u'=\pm u$. Plus means no collision, so $u'=-u$. $v_1'=V-\frac{m_2}Mu$. $\blacksquare$
. **Batas berlakunya:** di dua dimensi $|\vec u|$ tetap tapi **arahnya** ditentukan bentuk bendanya. Untuk massa sama dengan satu diam, kedua arah keluarnya selalu tegak lurus: pemain biliar hidup dari fakta ini. ¦ **Where it stops:** in two dimensions $|\vec u|$ is constant but its **direction** is set by the shapes. For equal masses with one at rest the outgoing directions are always perpendicular: snooker players live by this.
}
& fi-tumbukan Bagian energi yang pindah ke sasaran diam, terhadap perbandingan massa. Paling besar kalau massanya sama. ¦ The share of energy passed to a target at rest, against the mass ratio. Largest for equal masses.
{= Bandul balistik: peluru 10 g berlaju 400 m/s bersarang di balok 1.99 kg. Seberapa tinggi balok terayun? ¦ The ballistic pendulum: a 10 g bullet at 400 m/s lodges in a 1.99 kg block. How high does the block swing?
. Momentum dulu: $V=\frac{4}{2.00}=2.00$ m/s. **Baru** energi: $h=\frac{V^2}{2g}=20.4$ cm. ¦ Momentum first: $V=\frac{4}{2.00}=2.00$ m/s. **Only then** energy: $h=\frac{V^2}{2g}=20.4$ cm.
. Memakai energi dari awal memberi 40.8 m, salah 200 kali: 99.5% energinya jadi panas. ¦ Using energy from the start gives 40.8 m, wrong by a factor of 200: 99.5% of the energy became heat.
}
{= Neutron cepat harus diperlambat di reaktor. Berapa energi yang tersisa setelah tumbukan lenting berhadapan dengan inti karbon, dan dengan proton? ¦ Fast neutrons must be slowed in a reactor. What energy remains after a head-on elastic collision with a carbon nucleus, and with a proton?
. $\left(\frac{1-12}{13}\right)^2=0.716$, dan proton: nol. Karena itu air (penuh hidrogen) memperlambat neutron jauh lebih cepat daripada grafit. ¦ $\left(\frac{1-12}{13}\right)^2=0.716$, and a proton: zero. So water (full of hydrogen) slows neutrons far faster than graphite.
}
# Tantangan ¦ Challenges
{ Bola tenis kecil diletakkan di atas bola basket, keduanya dijatuhkan dari $h$. Setinggi apa bola tenis memantul kalau semuanya lenting dan $m\ll M$? ¦ A tennis ball rests on a basketball and both are dropped from $h$. How high does the tennis ball bounce if all is elastic and $m\ll M$?
. Basket memantul dulu: naik $v$, sementara tenis masih turun $v$. Di kerangka basket, tenis datang $2v$ dan pergi $2v$; di tanah $3v$. Tingginya $9h$. ¦ The basketball bounces first: up at $v$, while the tennis ball still falls at $v$. In the basketball's frame the tennis ball comes in at $2v$ and leaves at $2v$; on the ground that is $3v$. The height is $9h$.
. Dengan $n$ bola: $(2^n-1)^2h$. Supernova melempar lapisan luarnya dengan cara serupa. ¦ With $n$ balls: $(2^n-1)^2h$. A supernova throws off its outer layers in a similar way.
}
{ Partikel berat $M$ menumbuk partikel diam $m<M$ secara lenting. Buktikan sudut beloknya paling besar $\arcsin\frac mM$. ¦ A heavy particle $M$ hits a particle $m<M$ at rest elastically. Prove that it is deflected by at most $\arcsin\frac mM$.
. Di kerangka pusat massa $M$ berlaju $\frac{m}{M+m}v$ dengan arah bebas. Pusat massanya $\frac M{M+m}v$. Kecepatan di lab ada di lingkaran berjari-jari pertama yang berpusat di ujung yang kedua: garis singgungnya memberi $\sin\theta=\frac mM$. $\blacksquare$ ¦ In the centre-of-mass frame $M$ has speed $\frac{m}{M+m}v$ in any direction. The centre moves at $\frac M{M+m}v$. The lab velocity lies on a circle with the first as radius, centred at the tip of the second: the tangent gives $\sin\theta=\frac mM$. $\blacksquare$
. Partikel alfa nggak pernah bisa dipantulkan balik oleh elektron. Karena itu Rutherford tahu ada sesuatu yang berat di atom emas. ¦ An alpha particle can never be bounced back by an electron. That is how Rutherford knew there was something heavy in the gold atom.
}
{ Bola dijatuhkan dari $h$ dengan restitusi $e$ tiap pantulan. Berapa jarak total dan waktu total sampai diam? ¦ A ball is dropped from $h$ with restitution $e$ at each bounce. The total distance and time until rest?
. Tinggi ke-$n$: $he^{2n}$. Jarak: $h+2h\sum_{n\ge1}e^{2n}=h\frac{1+e^2}{1-e^2}$. Waktu: $\sqrt{\frac{2h}g}\left(1+2\sum e^n\right)=\sqrt{\frac{2h}g}\frac{1+e}{1-e}$. ¦ Height $n$: $he^{2n}$. Distance: $h+2h\sum_{n\ge1}e^{2n}=h\frac{1+e^2}{1-e^2}$. Time: $\sqrt{\frac{2h}g}\left(1+2\sum e^n\right)=\sqrt{\frac{2h}g}\frac{1+e}{1-e}$.
. Tak hingga pantulan dalam waktu berhingga. $e=0.9$, $h=1$ m: 9.5 m dan 8.6 s. ¦ Infinitely many bounces in finite time. $e=0.9$, $h=1$ m: 9.5 m and 8.6 s.
}
? Dua mobil sama massa bertabrakan dan menempel, satunya diam. Energi yang hilang? ¦ Two equal cars collide and stick, one of them at rest. The energy lost?
+ 50%
- 0
- 25%
- 100%
^ $\frac12\mu u^2$ dengan $\mu=\frac m2$. ¦ $\frac12\mu u^2$ with $\mu=\frac m2$.
? Bola pingpong menumbuk bola boling yang diam. Kecepatan bola boling sesudahnya kira-kira? ¦ A table-tennis ball at $v$ hits a bowling ball at rest. The bowling ball then moves at about?
+ 0, tapi momentumnya $2mv$ ¦ 0, but with momentum $2mv$
- $v$
- $2v$
- 0, dan momentumnya 0 ¦ 0, with zero momentum
^ Momentum besar, energi kecil sekali. ¦ Much momentum, almost no energy.
? Bola boling berlaju $v$ menumbuk bola pingpong diam, lenting. Laju bola pingpong? ¦ A bowling ball at $v$ hits a table-tennis ball at rest elastically. The small ball leaves at?
+ $2v$
- $v$
- $3v$
- $\frac v2$
^ Di kerangka bola boling ia datang $v$ dan pergi $v$. ¦ In the bowling ball's frame it comes in at $v$ and leaves at $v$.
? Bola jatuh dari 1 m memantul 0.64 m. $e$? ¦ A ball dropped from 1 m bounces to 0.64 m. $e$?
+ 0.8
- 0.64
- 0.36
- 0.41
^ $\sqrt{0.64}$.
? Dua massa sama, lenting, satu diam. Satu keluar $30°$. Yang lain? ¦ Equal masses, elastic, one at rest. One leaves at $30°$. The other?
+ $60°$ di sisi lain ¦ $60°$ on the other side
- $30°$ di sisi lain ¦ $30°$ on the other side
- $90°$ di sisi lain ¦ $90°$ on the other side
- $0°$
^ Keduanya tegak lurus. ¦ The two are perpendicular.
? Besaran mana yang sama di semua kerangka inersia? ¦ Which quantity is the same in every inertial frame?
+ Energi yang hilang jadi panas ¦ The energy lost as heat
- Energi kinetik total ¦ Total kinetic energy
- Momentum total ¦ Total momentum
- Kecepatan pusat massa ¦ Velocity of the centre of mass
^ Hanya bergantung pada kecepatan relatif. ¦ It depends only on the relative velocity.
`),
];
