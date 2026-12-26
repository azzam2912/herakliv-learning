// Electricity and magnetism 1–3: field, potential, Gauss's law. Notation: ../notation.js. k = 8.988e9 N m²/C².
import { lesson } from '../notation.js';

export const CHARGES = [
lesson('em-medan', 'em-muatan', 'Muatan dan medan listrik ¦ Charge and the electric field', 'Satu hukum gaya dan satu prinsip penjumlahan. Dari dua itu keluar medan cincin, cakram, dan dipol. ¦ One force law and one rule of addition. Out of those two come the fields of rings, discs and dipoles.', String.raw`
. Dua muatan diam saling mendorong atau menarik dengan gaya $F=\frac{kq_1q_2}{r^2}$, dengan $k=\frac1{4\pi\varepsilon_0}=8.988\cdot10^9$ (SI). Bentuknya sama dengan gravitasi, tapi untuk dua proton gayanya $10^{36}$ kali lebih besar, dan tandanya bisa dua. ¦ Two charges at rest push or pull each other with a force $F=\frac{kq_1q_2}{r^2}$, where $k=\frac1{4\pi\varepsilon_0}=8.988\cdot10^9$ (SI). The form is that of gravity, but between two protons the force is $10^{36}$ times larger, and it comes with two signs.
. **Medan** $\vec E$ di suatu titik adalah gaya per muatan yang akan dirasakan muatan uji di sana: $\vec F=q\vec E$. Untung besarnya: medan dari banyak muatan tinggal dijumlahkan sebagai vektor. ¦ The **field** $\vec E$ at a point is the force per charge that a test charge would feel there: $\vec F=q\vec E$. The great benefit: the fields of many charges simply add as vectors.
= \vec E(\vec r)=\sum_i\frac{kq_i}{|\vec r-\vec r_i|^3}(\vec r-\vec r_i)\quad\longrightarrow\quad\int\frac{k\,dq}{|\vec r-\vec r'|^3}(\vec r-\vec r')
{= Muatan $+3$ nC ada di titik asal dan $-2$ nC di $(4,0)$ cm. Cari medan di $(0,3)$ cm. ¦ A charge of $+3$ nC sits at the origin and $-2$ nC at $(4,0)$ cm. Find the field at $(0,3)$ cm.
. Dari $+3$ nC: $\frac{8.988\cdot10^9\cdot3\cdot10^{-9}}{0.03^2}=2.996\cdot10^4$ V/m, ke atas. ¦ From $+3$ nC: $\frac{8.988\cdot10^9\cdot3\cdot10^{-9}}{0.03^2}=2.996\cdot10^4$ V/m, upwards.
. Dari $-2$ nC, jaraknya 5 cm: $7190$ V/m menuju muatannya, arah $\frac{(4,-3)}5$: $(5752,-4314)$. ¦ From $-2$ nC, 5 cm away: $7190$ V/m towards the charge, direction $\frac{(4,-3)}5$: $(5752,-4314)$.
. Jumlahnya $(5752,\ 25646)$: besarnya $2.63\cdot10^4$ V/m. Jumlahkan komponennya, jangan besarnya. ¦ The sum is $(5752,\ 25646)$: a size of $2.63\cdot10^4$ V/m. Add components, never sizes.
}
# Muatan yang tersebar ¦ Charge that is spread out
. Resepnya selalu sama: potong jadi $dq$, tulis medan tiap potong, buang komponen yang saling hapus karena simetri, integralkan sisanya. ¦ The recipe never changes: cut into pieces $dq$, write the field of each, drop the components that cancel by symmetry, integrate the rest.
{! Di sumbu cincin bermuatan $Q$, jari-jari $R$: $E=\frac{kQz}{(z^2+R^2)^{3/2}}$. Di sumbu cakram berapat muatan $\sigma$: $E=\frac{\sigma}{2\varepsilon_0}\left(1-\frac z{\sqrt{z^2+R^2}}\right)$. ¦ On the axis of a ring of charge $Q$, radius $R$: $E=\frac{kQz}{(z^2+R^2)^{3/2}}$. On the axis of a disc of charge density $\sigma$: $E=\frac{\sigma}{2\varepsilon_0}\left(1-\frac z{\sqrt{z^2+R^2}}\right)$.
. **Asumsi:** muatannya merata, $z>0$ di sumbu simetri. ¦ **Assumption:** the charge is uniform, $z>0$ on the axis of symmetry.
. Cincin: tiap $dq$ berjarak $\sqrt{z^2+R^2}$. Komponen mendatar $dq$ dihapus oleh $dq$ di seberangnya. Komponen sumbunya $\frac{k\,dq}{z^2+R^2}\cdot\frac z{\sqrt{z^2+R^2}}$, dan semuanya sama. ¦ The ring: every $dq$ is $\sqrt{z^2+R^2}$ away. The sideways part of each $dq$ is cancelled by the one opposite. The part along the axis is $\frac{k\,dq}{z^2+R^2}\cdot\frac z{\sqrt{z^2+R^2}}$, the same for all.
. Cakram: tumpuk cincin $dQ=\sigma\,2\pi s\,ds$. $E=2\pi k\sigma z\int_0^R\frac{s\,ds}{(z^2+s^2)^{3/2}}=2\pi k\sigma\left(1-\frac z{\sqrt{z^2+R^2}}\right)$, dan $2\pi k=\frac1{2\varepsilon_0}$. $\blacksquare$ ¦ The disc: stack rings $dQ=\sigma\,2\pi s\,ds$. $E=2\pi k\sigma z\int_0^R\frac{s\,ds}{(z^2+s^2)^{3/2}}=2\pi k\sigma\left(1-\frac z{\sqrt{z^2+R^2}}\right)$, and $2\pi k=\frac1{2\varepsilon_0}$. $\blacksquare$
. **Batas berlakunya:** hanya di sumbu. Dua pengecekan: jauh sekali keduanya jadi $\frac{kQ}{z^2}$; dekat sekali dengan cakram besar medannya $\frac\sigma{2\varepsilon_0}$, nggak bergantung jarak. ¦ **Where it stops:** on the axis only. Two checks: very far away both become $\frac{kQ}{z^2}$; very close to a large disc the field is $\frac\sigma{2\varepsilon_0}$, whatever the distance.
}
& em-cincin Cincin, cakram, dan muatan titik dengan muatan total sama (1 nC). Dari jauh ketiganya nggak bisa dibedakan. ¦ A ring, a disc and a point charge with the same total charge (1 nC). From far away you cannot tell them apart.
{= Batang 20 cm bermuatan 10 nC. Berapa medannya 5 cm dari tengahnya, tegak lurus batang? Seberapa salah kalau batangnya dianggap tak hingga? ¦ A 20 cm rod carries 10 nC. What is the field 5 cm from its middle, perpendicular to the rod? How wrong is it to call the rod infinite?
. $E=\int_{-L/2}^{L/2}\frac{k\lambda d\,dx}{(d^2+x^2)^{3/2}}=\frac{kQ}{d\sqrt{d^2+L^2/4}}=\frac{89.88}{0.05\cdot0.1118}=1.61\cdot10^4$ V/m. ¦ $E=\int_{-L/2}^{L/2}\frac{k\lambda d\,dx}{(d^2+x^2)^{3/2}}=\frac{kQ}{d\sqrt{d^2+L^2/4}}=\frac{89.88}{0.05\cdot0.1118}=1.61\cdot10^4$ V/m.
. Batang tak hingga: $\frac{2k\lambda}d=1.80\cdot10^4$, kelebihan 12%. ¦ An infinite rod: $\frac{2k\lambda}d=1.80\cdot10^4$, 12% too much.
}
# Dipol ¦ The dipole
. Benda netral pun punya medan kalau muatan positif dan negatifnya nggak berpusat di titik yang sama. **Momen dipol** $\vec p=q\vec d$ menunjuk dari negatif ke positif. ¦ Even a neutral body has a field if its positive and negative charge are not centred on the same point. The **dipole moment** $\vec p=q\vec d$ points from negative to positive.
{! Jauh dari dipol: $\vec E=\frac{k}{r^3}\left[3(\vec p\cdot\hat r)\hat r-\vec p\right]$. ¦ Far from a dipole: $\vec E=\frac{k}{r^3}\left[3(\vec p\cdot\hat r)\hat r-\vec p\right]$.
. **Asumsi:** $r\gg d$. ¦ **Assumption:** $r\gg d$, the two charges look like one point.
. Muatan $\pm q$ di $\pm\frac{\vec d}2$. Uraikan: $|\vec r\mp\frac{\vec d}2|^{-3}\approx r^{-3}\left(1\pm\frac{3\vec r\cdot\vec d}{2r^2}\right)$. ¦ Charges $\pm q$ at $\pm\frac{\vec d}2$. Expand: $|\vec r\mp\frac{\vec d}2|^{-3}\approx r^{-3}\left(1\pm\frac{3\vec r\cdot\vec d}{2r^2}\right)$.
. $\vec E=\frac{kq}{r^3}\left[\left(\vec r-\frac{\vec d}2\right)\left(1+\frac{3\vec r\cdot\vec d}{2r^2}\right)-\left(\vec r+\frac{\vec d}2\right)\left(1-\frac{3\vec r\cdot\vec d}{2r^2}\right)\right]$. Suku $\vec r$ hilang, sisanya $\frac{kq}{r^3}\left[\frac{3(\vec r\cdot\vec d)\vec r}{r^2}-\vec d\right]$. $\blacksquare$ ¦ $\vec E=\frac{kq}{r^3}\left[\left(\vec r-\frac{\vec d}2\right)\left(1+\frac{3\vec r\cdot\vec d}{2r^2}\right)-\left(\vec r+\frac{\vec d}2\right)\left(1-\frac{3\vec r\cdot\vec d}{2r^2}\right)\right]$. The $\vec r$ terms cancel, leaving $\frac{kq}{r^3}\left[\frac{3(\vec r\cdot\vec d)\vec r}{r^2}-\vec d\right]$. $\blacksquare$
. **Batas berlakunya:** suku berikutnya lebih kecil $\left(\frac dr\right)^2$ kali. Di sumbu medannya $\frac{2kp}{r^3}$, di bidang tengah $\frac{kp}{r^3}$ dan berlawanan arah dengan $\vec p$. ¦ **Where it stops:** the next term is smaller by $\left(\frac dr\right)^2$. On the axis the field is $\frac{2kp}{r^3}$; in the middle plane it is $\frac{kp}{r^3}$ and points against $\vec p$.
}
# Tantangan ¦ Challenges
{ Dua muatan $+Q$ dipasang di $x=\pm a$. Muatan $+q$ bermassa $m$ dilepas dekat titik tengah. Buktikan ia bergetar sepanjang sumbu $x$ dan cari $\omega$. Apa yang terjadi kalau ia digeser ke arah $y$? ¦ Two charges $+Q$ are fixed at $x=\pm a$. A charge $+q$ of mass $m$ is released near the midpoint. Prove that it oscillates along $x$ and find $\omega$. What if it is pushed along $y$ instead?
. $F_x=kQq\left[\frac1{(a+x)^2}-\frac1{(a-x)^2}\right]\approx-\frac{4kQq}{a^3}x$, jadi $\omega=\sqrt{\frac{4kQq}{ma^3}}$. ¦ $F_x=kQq\left[\frac1{(a+x)^2}-\frac1{(a-x)^2}\right]\approx-\frac{4kQq}{a^3}x$, so $\omega=\sqrt{\frac{4kQq}{ma^3}}$.
. Ke arah $y$: $F_y=\frac{2kQqy}{(a^2+y^2)^{3/2}}\approx+\frac{2kQq}{a^3}y$: terdorong menjauh. Stabil di satu arah, nggak stabil di dua arah lain, dan $-4+2+2=0$ bukan kebetulan (lihat Earnshaw di hukum Gauss). ¦ Along $y$: $F_y=\frac{2kQqy}{(a^2+y^2)^{3/2}}\approx+\frac{2kQq}{a^3}y$: pushed away. Stable in one direction, unstable in the other two, and $-4+2+2=0$ is no accident (see Earnshaw under Gauss's law).
}
{ Buktikan: medan di $P$ dari sepotong garis lurus bermuatan sama persis dengan medan dari busur lingkaran berpusat di $P$ yang menyinggung garis itu, dengan rapat $\lambda$ sama dan sudut pandang sama. Pakai itu untuk medan di pusat setengah lingkaran. ¦ Prove that the field at $P$ of a straight charged segment is exactly that of the circular arc centred on $P$, tangent to the line, with the same $\lambda$ and seen under the same angle. Use it for the field at the centre of a half circle.
. Potongan garis di sudut $\theta$: jarak $\frac d{\cos\theta}$, panjang $\frac{d\,d\theta}{\cos^2\theta}$. Medannya $\frac{k\lambda\,d\,d\theta/\cos^2\theta}{d^2/\cos^2\theta}=\frac{k\lambda\,d\theta}d$. Potongan busur $d\,d\theta$ di jarak $d$: $\frac{k\lambda\,d\theta}d$. Sama besar, sama arah. $\blacksquare$ ¦ A piece of the line at angle $\theta$: distance $\frac d{\cos\theta}$, length $\frac{d\,d\theta}{\cos^2\theta}$. Its field is $\frac{k\lambda\,d\,d\theta/\cos^2\theta}{d^2/\cos^2\theta}=\frac{k\lambda\,d\theta}d$. The arc piece $d\,d\theta$ at distance $d$: $\frac{k\lambda\,d\theta}d$. Same size, same direction. $\blacksquare$
. Setengah lingkaran terlihat $180°$, sama dengan garis tak hingga: $E=\frac{2k\lambda}R$. ¦ A half circle spans $180°$, like an infinite line: $E=\frac{2k\lambda}R$.
}
{ Dua dipol $p$ segaris, searah, berjarak $r$. Buktikan mereka tarik-menarik dengan gaya $\frac{6kp^2}{r^4}$. ¦ Two dipoles $p$ lie on one line, pointing the same way, a distance $r$ apart. Prove that they attract with a force $\frac{6kp^2}{r^4}$.
. Dipol kedua ada di medan $E(x)=\frac{2kp}{x^3}$. Gaya pada $+q$ dan $-q$ yang berjarak $d$: $q[E(r+d)-E(r)]\approx p\frac{dE}{dx}=-\frac{6kp^2}{r^4}$, menuju dipol pertama. $\blacksquare$ ¦ The second dipole sits in the field $E(x)=\frac{2kp}{x^3}$. The force on $+q$ and $-q$ a distance $d$ apart: $q[E(r+d)-E(r)]\approx p\frac{dE}{dx}=-\frac{6kp^2}{r^4}$, towards the first dipole. $\blacksquare$
. Benda netral bisa saling tarik. Kalau dipolnya hanya muncul karena induksi, $p_2\propto E\propto r^{-3}$ dan gayanya $\propto r^{-7}$: gaya van der Waals, yang menahan cicak di dinding. ¦ Neutral bodies can attract. If the dipole is only induced, $p_2\propto E\propto r^{-3}$ and the force is $\propto r^{-7}$: the van der Waals force, which holds a gecko on the wall.
}
? Jarak dua muatan digandakan dan salah satu muatannya digandakan. Gayanya jadi? ¦ The distance between two charges doubles and one of the charges doubles. The force becomes?
+ Setengahnya ¦ Half as large
- Sama ¦ The same
- Seperempatnya ¦ A quarter
- Dua kali ¦ Twice as large
^ $\frac{2}{2^2}=\frac12$.
? Medan di pusat cincin bermuatan merata? ¦ The field at the centre of a uniformly charged ring?
+ Nol ¦ Zero
- $\frac{kQ}{R^2}$
- Tak hingga ¦ Infinite
- $\frac{kQ}{2R^2}$
^ Setiap potong dihapus potong di seberangnya. ¦ Every piece is cancelled by the one opposite.
? Medan dipol jauh turun seperti? ¦ The far field of a dipole falls as?
+ $r^{-3}$
- $r^{-2}$
- $r^{-1}$
- $r^{-4}$
^ Muatan totalnya nol, jadi suku $r^{-2}$ hilang. ¦ The total charge is zero, so the $r^{-2}$ term is gone.
? Muatan negatif dilepas diam di medan ke kanan. Ia bergerak ke? ¦ A negative charge is released at rest in a field pointing right. It moves?
+ Kiri ¦ Left
- Kanan ¦ Right
- Tegak lurus medan ¦ Across the field
- Diam saja ¦ Not at all
^ $\vec F=q\vec E$ dengan $q<0$. ¦ $\vec F=q\vec E$ with $q<0$.
? Di mana medan cincin di sumbunya paling besar? ¦ Where on its axis is the field of a ring largest?
+ $z=\frac R{\sqrt2}$
- $z=0$
- $z=R$
- $z=2R$
^ Turunan $z(z^2+R^2)^{-3/2}$ nol di $R^2=2z^2$. ¦ The derivative of $z(z^2+R^2)^{-3/2}$ vanishes at $R^2=2z^2$.
? Dipol di medan **seragam** mengalami? ¦ A dipole in a **uniform** field feels?
+ Torsi tanpa gaya total ¦ A torque but no net force
- Gaya total tanpa torsi ¦ A net force but no torque
- Keduanya selalu ¦ Always both
- Nggak keduanya, apa pun arahnya ¦ Neither, whatever its direction
^ $q\vec E-q\vec E=0$, tapi $\vec\tau=\vec p\times\vec E$. ¦ $q\vec E-q\vec E=0$, but $\vec\tau=\vec p\times\vec E$.
`),

lesson('em-potensial', 'em-muatan', 'Potensial listrik ¦ Electric potential', 'Medan butuh tiga angka di tiap titik. Potensial cukup satu, dan medannya tinggal diturunkan. ¦ A field needs three numbers at every point. The potential needs one, and the field is its derivative.', String.raw`
. Volt adalah joule per coulomb. Potensial $V$ di suatu titik adalah kerja per muatan untuk membawa muatan uji dari tak hingga ke sana. Karena ia skalar, menjumlahkannya jauh lebih mudah dari medan. ¦ A volt is a joule per coulomb. The potential $V$ at a point is the work per charge to bring a test charge there from infinity. Being a scalar, it is far easier to add up than the field.
= V=\sum_i\frac{kq_i}{r_i}\qquad V_B-V_A=-\int_A^B\vec E\cdot d\vec r\qquad\vec E=-\nabla V
# Kenapa potensial itu ada ¦ Why there is a potential
{! Medan elektrostatik apa pun konservatif, dengan $V=\int\frac{k\,dq}{r}$ dan $\vec E=-\nabla V$. ¦ Every electrostatic field is conservative, with $V=\int\frac{k\,dq}{r}$ and $\vec E=-\nabla V$.
. **Asumsi:** muatannya diam, dan ukurannya berhingga (supaya $V\to0$ di tak hingga). ¦ **Assumption:** the charges are at rest and occupy a finite region (so that $V\to0$ at infinity).
. Satu muatan titik: di sepanjang jalan apa pun $\hat r\cdot d\vec r=dr$, jadi $\int\frac{kq}{r^2}\hat r\cdot d\vec r=kq\left(\frac1{r_A}-\frac1{r_B}\right)$, hanya bergantung pada ujungnya. ¦ One point charge: along any path $\hat r\cdot d\vec r=dr$, so $\int\frac{kq}{r^2}\hat r\cdot d\vec r=kq\left(\frac1{r_A}-\frac1{r_B}\right)$, which depends on the ends alone.
. Banyak muatan: medannya dijumlahkan, jadi integralnya juga. Geser titiknya sedikit: $dV=-\vec E\cdot d\vec r$ untuk semua arah, yaitu $\vec E=-\nabla V$. $\blacksquare$ ¦ Many charges: the fields add, and so do the integrals. Move the point a little: $dV=-\vec E\cdot d\vec r$ in every direction, that is $\vec E=-\nabla V$. $\blacksquare$
. **Batas berlakunya:** begitu ada medan magnet yang berubah, $\oint\vec E\cdot d\vec r\ne0$ dan "tegangan antara dua titik" bergantung pada jalannya (hukum Faraday). ¦ **Where it stops:** once a magnetic field changes, $\oint\vec E\cdot d\vec r\ne0$ and "the voltage between two points" depends on the path (Faraday's law).
}
. Permukaan berpotensial sama selalu tegak lurus medan, dan medan menunjuk ke potensial yang turun paling curam. Itu [gradien](#/math/lessons/mv-gradien) dengan tanda minus. ¦ Surfaces of equal potential are always perpendicular to the field, and the field points where the potential falls most steeply. It is the [gradient](#/math/lessons/mv-gradien) with a minus sign.
{= Cari potensial di sumbu cakram bermuatan, lalu turunkan medannya. ¦ Find the potential on the axis of a charged disc, then derive its field.
. $V=\int_0^R\frac{k\sigma2\pi s\,ds}{\sqrt{z^2+s^2}}=2\pi k\sigma\left(\sqrt{z^2+R^2}-z\right)$ untuk $z>0$. ¦ $V=\int_0^R\frac{k\sigma2\pi s\,ds}{\sqrt{z^2+s^2}}=2\pi k\sigma\left(\sqrt{z^2+R^2}-z\right)$ for $z>0$.
. $E_z=-\frac{dV}{dz}=2\pi k\sigma\left(1-\frac z{\sqrt{z^2+R^2}}\right)$: hasil pelajaran lalu, tanpa memikirkan arah sama sekali. ¦ $E_z=-\frac{dV}{dz}=2\pi k\sigma\left(1-\frac z{\sqrt{z^2+R^2}}\right)$: the earlier result, without a thought about directions.
}
# Energi sekumpulan muatan ¦ The energy of a set of charges
{! Kerja untuk menyusun muatan $q_1,\dots,q_n$ dari jauh: $U=\sum_{i<j}\frac{kq_iq_j}{r_{ij}}=\frac12\sum_iq_iV_i$. Untuk bola bermuatan merata: $U=\frac35\frac{kQ^2}R$. ¦ The work to assemble charges $q_1,\dots,q_n$ from far away: $U=\sum_{i<j}\frac{kq_iq_j}{r_{ij}}=\frac12\sum_iq_iV_i$. For a uniformly charged ball: $U=\frac35\frac{kQ^2}R$.
. **Asumsi:** $V_i$ adalah potensial di tempat $q_i$ dari muatan **lain**. ¦ **Assumption:** $V_i$ is the potential at $q_i$ due to the **other** charges.
. Bawa satu per satu. Muatan ke-$j$ melawan potensial semua yang sudah ada: $\sum_{i<j}\frac{kq_iq_j}{r_{ij}}$. Menjumlahkan $q_iV_i$ menghitung tiap pasangan dua kali, makanya ada $\frac12$. ¦ Bring them one by one. The $j$th works against the potential of those already there: $\sum_{i<j}\frac{kq_iq_j}{r_{ij}}$. Summing $q_iV_i$ counts every pair twice, hence the $\frac12$.
. Bola: tumbuhkan kulit demi kulit. Saat jari-jarinya $r$, muatannya $Q\frac{r^3}{R^3}$ dan kulit berikutnya $\frac{3Qr^2dr}{R^3}$: $U=\int_0^R\frac kr\cdot\frac{Qr^3}{R^3}\cdot\frac{3Qr^2}{R^3}dr=\frac{3kQ^2}{5R}$. $\blacksquare$ ¦ The ball: grow it shell by shell. At radius $r$ it holds $Q\frac{r^3}{R^3}$ and the next shell $\frac{3Qr^2dr}{R^3}$: $U=\int_0^R\frac kr\cdot\frac{Qr^3}{R^3}\cdot\frac{3Qr^2}{R^3}dr=\frac{3kQ^2}{5R}$. $\blacksquare$
. **Batas berlakunya:** untuk muatan titik $R\to0$ dan energinya tak hingga. Fisika klasik nggak bisa menjawab berapa energi satu elektron sendirian. ¦ **Where it stops:** for a point charge $R\to0$ and the energy is infinite. Classical physics cannot say what the energy of a lone electron is.
}
{= Berapa kerja untuk menaruh empat muatan 1 µC di sudut persegi bersisi 10 cm? ¦ How much work does it take to put four 1 µC charges at the corners of a 10 cm square?
. Empat pasangan berjarak $a$ dan dua berjarak $\sqrt2a$: $U=\frac{kq^2}a(4+\sqrt2)=0.0899\cdot5.414=0.487$ J. ¦ Four pairs at distance $a$ and two at $\sqrt2a$: $U=\frac{kq^2}a(4+\sqrt2)=0.0899\cdot5.414=0.487$ J.
}
# Tantangan ¦ Challenges
{ Inti uranium ($Z=92$, $R=7.4$ fm) membelah jadi dua bola yang sama. Berapa energi listrik yang dilepas? ($ke^2=1.44$ MeV fm.) ¦ A uranium nucleus ($Z=92$, $R=7.4$ fm) splits into two equal balls. How much electric energy is released? ($ke^2=1.44$ MeV fm.)
. Rapatnya tetap, jadi jari-jari pecahannya $\frac R{\sqrt[3]2}$. $U_0=\frac35\cdot\frac{1.44\cdot92^2}{7.4}=988$ MeV. ¦ The density stays the same, so each piece has radius $\frac R{\sqrt[3]2}$. $U_0=\frac35\cdot\frac{1.44\cdot92^2}{7.4}=988$ MeV.
. $U_0-2\cdot\frac{U_0/4}{2^{-1/3}}=U_0\left(1-2^{-2/3}\right)=0.370U_0=366$ MeV. Tegangan permukaan inti mengambil sebagiannya kembali; sisanya sekitar 200 MeV. Energi "nuklir" fisi sebetulnya energi **listrik**. ¦ $U_0-2\cdot\frac{U_0/4}{2^{-1/3}}=U_0\left(1-2^{-2/3}\right)=0.370U_0=366$ MeV. The surface tension of the nucleus takes part of it back, leaving about 200 MeV. The "nuclear" energy of fission is really **electric**.
}
{ Muatan $q$ dan $-q'$ dengan $q'<q$ berjarak $D$. Buktikan permukaan $V=0$ berbentuk **bola**. ¦ Charges $q$ and $-q'$ with $q'<q$ are a distance $D$ apart. Prove that the surface $V=0$ is a **sphere**.
. $\frac q{r_1}=\frac{q'}{r_2}$, jadi $\frac{r_1}{r_2}=\frac q{q'}$ tetap. Kuadratkan: $q'^2[(x)^2+\rho^2]=q^2[(x-D)^2+\rho^2]$, persamaan kuadrat dengan koefisien $x^2$ dan $\rho^2$ sama: bola (Apollonius). $\blacksquare$ ¦ $\frac q{r_1}=\frac{q'}{r_2}$, so $\frac{r_1}{r_2}=\frac q{q'}$ is fixed. Square: $q'^2[(x)^2+\rho^2]=q^2[(x-D)^2+\rho^2]$, a quadratic with equal coefficients for $x^2$ and $\rho^2$: a sphere (Apollonius). $\blacksquare$
. Ganti permukaan itu dengan logam yang dibumikan dan nggak ada yang berubah. Itulah metode bayangan untuk bola, dua pelajaran lagi. ¦ Replace that surface by grounded metal and nothing changes. That is the method of images for a sphere, two lessons ahead.
}
{ Tiga muatan $+q,-2q,+q$ di $x=-a,0,a$. Buktikan potensial jauhnya di sumbu $x$ adalah $\frac{2kqa^2}{x^3}$. Pola apa yang muncul bersama muatan titik dan dipol? ¦ Three charges $+q,-2q,+q$ at $x=-a,0,a$. Prove that the far potential on the $x$ axis is $\frac{2kqa^2}{x^3}$. What pattern appears together with the point charge and the dipole?
. $kq\left[\frac1{x-a}+\frac1{x+a}-\frac2x\right]=\frac{kq}x\left[\frac2{1-a^2/x^2}-2\right]\approx\frac{2kqa^2}{x^3}$. $\blacksquare$ ¦ $kq\left[\frac1{x-a}+\frac1{x+a}-\frac2x\right]=\frac{kq}x\left[\frac2{1-a^2/x^2}-2\right]\approx\frac{2kqa^2}{x^3}$. $\blacksquare$
. Muatan: $\frac1r$. Dipol: $\frac1{r^2}$. Kuadrupol: $\frac1{r^3}$. Tiap kali muatan (atau dipol) totalnya nol, potensialnya turun satu pangkat lebih cepat. Pasangan kabel yang dipilin memakai trik ini untuk membunuh gangguan. ¦ Charge: $\frac1r$. Dipole: $\frac1{r^2}$. Quadrupole: $\frac1{r^3}$. Each time the total charge (or dipole) vanishes, the potential falls one power faster. Twisted pairs use this trick to kill interference.
}
? Di titik tengah antara $+q$ dan $-q$? ¦ At the midpoint between $+q$ and $-q$?
+ $V=0$ tapi $E\ne0$ ¦ $V=0$ but $E\ne0$
- $V\ne0$ tapi $E=0$ ¦ $V\ne0$ but $E=0$
- Keduanya nol ¦ Both vanish
- Keduanya bukan nol ¦ Neither vanishes
^ Potensial saling hapus, medan saling menguatkan. ¦ The potentials cancel, the fields reinforce each other.
? $V=3x^2-2y$ (volt, meter). $\vec E$ di $(1,1)$? ¦ $V=3x^2-2y$ (volts, metres). $\vec E$ at $(1,1)$?
+ $(-6,2)$
- $(6,-2)$
- $(-3,2)$
- $(3,-2)$
^ $\vec E=-(6x,-2)$.
? Kerja medan listrik saat muatan bergerak di permukaan ekuipotensial? ¦ The work of the field on a charge moving along an equipotential?
+ Nol ¦ Zero
- $qV$
- Selalu positif ¦ Always positive
- Bergantung lajunya ¦ It depends on the speed
^ $\vec E\perp d\vec r$ sepanjang jalan. ¦ $\vec E\perp d\vec r$ all the way.
? Di dalam suatu daerah $V$ konstan. Medannya? ¦ $V$ is constant throughout a region. The field there is?
+ Nol ¦ Zero
- Konstan dan bukan nol ¦ Constant and not zero
- Sebanding $V$ ¦ Proportional to $V$
- Nggak bisa ditentukan ¦ Impossible to tell
^ Medan adalah turunannya. ¦ The field is its derivative.
? Semua muatan digandakan. Energi totalnya jadi? ¦ Every charge is doubled. The total energy becomes?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- 8 kali ¦ 8 times
- Tetap ¦ Unchanged
^ Tiap suku memuat $q_iq_j$. ¦ Every term contains $q_iq_j$.
? Elektron dipercepat dari diam oleh 100 V. Energi kinetiknya? ¦ An electron is accelerated from rest by 100 V. Its kinetic energy?
+ 100 eV
- 100 J
- 50 eV
- 10 eV
^ Begitulah eV didefinisikan. ¦ That is how the eV is defined.
`),

lesson('em-gauss', 'em-muatan', 'Hukum Gauss ¦ Gauss\'s law', 'Hitung saja garis medan yang keluar. Dengan simetri, integral yang sulit jadi satu baris. ¦ Just count the field lines that leave. With symmetry, a hard integral becomes one line.', String.raw`
. Fluks listrik lewat permukaan tertutup hanya bergantung pada muatan di dalamnya, bukan pada bentuk permukaannya atau letak muatannya. ¦ The electric flux through a closed surface depends only on the charge inside, not on the shape of the surface or where the charge sits.
= \oiint\vec E\cdot\hat n\,dS=\frac{Q_{\text{in}}}{\varepsilon_0}\qquad\Longleftrightarrow\qquad\nabla\cdot\vec E=\frac\rho{\varepsilon_0}
{! Hukum Gauss mengikuti dari hukum Coulomb. ¦ Gauss's law follows from Coulomb's law.
. **Asumsi:** gaya tepat $\propto r^{-2}$, dan medan bisa dijumlahkan. ¦ **Assumption:** the force is exactly $\propto r^{-2}$, and fields add.
. Satu muatan di dalam: $\vec E\cdot\hat n\,dS=kq\frac{\cos\theta\,dS}{r^2}=kq\,d\Omega$, dengan $d\Omega$ sudut ruang yang dilihat dari muatannya. Seluruh permukaan menutup $4\pi$: $4\pi kq=\frac q{\varepsilon_0}$. ¦ One charge inside: $\vec E\cdot\hat n\,dS=kq\frac{\cos\theta\,dS}{r^2}=kq\,d\Omega$, with $d\Omega$ the solid angle seen from the charge. The whole surface covers $4\pi$: $4\pi kq=\frac q{\varepsilon_0}$.
. Muatan di luar: tiap kerucut kecil menembus permukaan masuk sekali dan keluar sekali dengan $d\Omega$ sama, jadi saling hapus. Jumlahkan semua muatan. Bentuk lokalnya dari [teorema divergensi](#/math/lessons/mv-divergensi). $\blacksquare$ ¦ A charge outside: every thin cone goes in once and out once with the same $d\Omega$, so they cancel. Add up all charges. The local form comes from the [divergence theorem](#/math/lessons/mv-divergensi). $\blacksquare$
. **Batas berlakunya:** kalau pangkatnya $2.0001$, hukum ini gagal. Itu cara menguji Coulomb: percobaan modern membatasi penyimpangannya di bawah $10^{-15}$. Hukum Gauss sendiri tetap benar untuk muatan yang bergerak. ¦ **Where it stops:** with a power of $2.0001$ this law would fail. That is how Coulomb is tested: modern experiments bound the deviation below $10^{-15}$. Gauss's law itself still holds for moving charges.
}
# Tiga simetri ¦ Three symmetries
| Bentuk ¦ Shape | Permukaan Gauss ¦ Gaussian surface | $E$
| Bola ¦ Sphere | Bola, $4\pi r^2$ ¦ Sphere, $4\pi r^2$ | $\frac{Q_{\text{in}}}{4\pi\varepsilon_0r^2}$
| Garis atau silinder panjang ¦ Line or long cylinder | Tabung, $2\pi rL$ ¦ Tube, $2\pi rL$ | $\frac{\lambda_{\text{in}}}{2\pi\varepsilon_0r}$
| Bidang ¦ Plane | Kotak menembus bidang, $2A$ ¦ Box through the plane, $2A$ | $\frac\sigma{2\varepsilon_0}$
! Hukum Gauss **selalu** benar, tapi hanya memberi $E$ kalau simetrinya membuat $E$ sama di seluruh permukaan yang kamu pilih. ¦ Gauss's law is **always** true, but it only yields $E$ when symmetry makes $E$ the same all over the surface you choose.
{= Medan listrik di permukaan bumi rata-rata 100 V/m ke bawah saat cerah. Berapa muatan bumi ($R=6371$ km)? ¦ On a clear day the electric field at the ground is about 100 V/m, pointing down. What is the charge of the Earth ($R=6371$ km)?
. $Q=-4\pi R^2\varepsilon_0E=-\frac{ER^2}k=-\frac{100\cdot(6.371\cdot10^6)^2}{8.988\cdot10^9}=-4.5\cdot10^5$ C. ¦ $Q=-4\pi R^2\varepsilon_0E=-\frac{ER^2}k=-\frac{100\cdot(6.371\cdot10^6)^2}{8.988\cdot10^9}=-4.5\cdot10^5$ C.
. Sekitar 10 km di atas, medannya hampir nol: udara di antaranya menyimpan muatan positif yang sama besar. Badai petir mengisi ulang "baterai" ini terus-menerus. ¦ Some 10 km up the field is almost zero: the air in between holds an equal positive charge. Thunderstorms keep recharging this "battery".
}
{= Kabel koaksial: konduktor dalam berjari-jari 1 mm, luar 5 mm, udara tembus di $3\cdot10^6$ V/m. Tegangan maksimumnya? ¦ A coaxial cable: inner conductor 1 mm in radius, outer 5 mm, and air breaks down at $3\cdot10^6$ V/m. The largest voltage?
. $E=\frac\lambda{2\pi\varepsilon_0r}$ paling besar di $r=a$. $V=\int_a^bE\,dr=E_aa\ln\frac ba=3\cdot10^6\cdot10^{-3}\cdot\ln5=4.83$ kV. ¦ $E=\frac\lambda{2\pi\varepsilon_0r}$ is largest at $r=a$. $V=\int_a^bE\,dr=E_aa\ln\frac ba=3\cdot10^6\cdot10^{-3}\cdot\ln5=4.83$ kV.
. Bidang sejajar berjarak 4 mm bisa menahan 12 kV. Ujung yang kecil mengumpulkan medan. ¦ Parallel plates 4 mm apart would hold 12 kV. Small tips concentrate the field.
}
# Muatan nggak bisa dijebak ¦ Charges cannot be trapped
{! (Earnshaw) Muatan nggak pernah punya titik setimbang stabil di medan elektrostatik ruang kosong. ¦ (Earnshaw) A charge never has a stable equilibrium in an electrostatic field in empty space.
. **Asumsi:** muatan sumbernya tetap, dan nggak ada muatan sumber di titik itu. ¦ **Assumption:** the source charges are fixed, and none of them sits at that point.
. Kalau stabil untuk $q>0$, geseran ke arah mana pun didorong balik: $\vec E$ menunjuk ke dalam di seluruh bola kecil di sekitarnya, jadi fluksnya negatif. Tapi di dalamnya nggak ada muatan, jadi fluksnya nol. Kontradiksi. Untuk $q<0$ balik tandanya. $\blacksquare$ ¦ If it were stable for $q>0$, a shift in any direction would be pushed back: $\vec E$ would point inwards all over a small sphere around it, a negative flux. But there is no charge inside, so the flux is zero. A contradiction. For $q<0$ flip the signs. $\blacksquare$
. **Batas berlakunya:** jebakan ion memakai medan yang **berubah-ubah** (Paul) atau tambahan medan magnet (Penning). Dan atom nggak mungkin berupa muatan diam: harus ada kuantum. ¦ **Where it stops:** ion traps use **alternating** fields (Paul) or add a magnetic field (Penning). And atoms cannot be charges at rest: quantum mechanics is needed.
}
# Tantangan ¦ Challenges
{ Bola bermuatan merata $\rho$ punya rongga bola yang pusatnya bergeser $\vec a$ dari pusat bola. Buktikan medan di dalam rongga **seragam**. ¦ A ball of uniform charge density $\rho$ has a spherical cavity whose centre is shifted by $\vec a$. Prove that the field inside the cavity is **uniform**.
. Di dalam bola pejal: $E\cdot4\pi r^2=\frac{\rho\frac43\pi r^3}{\varepsilon_0}$, jadi $\vec E=\frac{\rho\vec r}{3\varepsilon_0}$. Rongga = bola penuh $+\rho$ ditambah bola kecil $-\rho$: $\frac{\rho}{3\varepsilon_0}[\vec r-(\vec r-\vec a)]=\frac{\rho\vec a}{3\varepsilon_0}$. $\blacksquare$ ¦ Inside a solid ball: $E\cdot4\pi r^2=\frac{\rho\frac43\pi r^3}{\varepsilon_0}$, so $\vec E=\frac{\rho\vec r}{3\varepsilon_0}$. The cavity is the full ball of $+\rho$ plus a small ball of $-\rho$: $\frac{\rho}{3\varepsilon_0}[\vec r-(\vec r-\vec a)]=\frac{\rho\vec a}{3\varepsilon_0}$. $\blacksquare$
}
{ (Atom Thomson) Elektron bergerak di dalam bola muatan $+e$ merata berjari-jari $a=0.0529$ nm. Cari frekuensi getarnya. ¦ (Thomson's atom) An electron moves inside a uniform ball of charge $+e$ and radius $a=0.0529$ nm. Find its frequency.
. $F=-\frac{ke^2}{a^3}r$: osilator harmonik, $\omega=\sqrt{\frac{ke^2}{ma^3}}=4.13\cdot10^{16}$ rad/s, $f=6.58\cdot10^{15}$ Hz, cahaya 45.6 nm. ¦ $F=-\frac{ke^2}{a^3}r$: a harmonic oscillator, $\omega=\sqrt{\frac{ke^2}{ma^3}}=4.13\cdot10^{16}$ rad/s, $f=6.58\cdot10^{15}$ Hz, light of 45.6 nm.
. Orde besarnya benar (hidrogen memancar di 91 sampai 122 nm), tapi atom ini hanya punya **satu** frekuensi, padahal hidrogen punya deretan. Itu salah satu petunjuk menuju kuantum. ¦ The size is right (hydrogen emits at 91 to 122 nm), but this atom has **one** frequency, while hydrogen has whole series. That was one clue towards quantum mechanics.
}
{ Jari-jari luar $b$ kabel koaksial sudah tetap. Berapa jari-jari dalam yang bisa menahan tegangan terbesar? ¦ The outer radius $b$ of a coaxial cable is fixed. Which inner radius holds the largest voltage?
. $V=E_ma\ln\frac ba$. $\frac{dV}{da}=E_m\left(\ln\frac ba-1\right)=0$ di $a=\frac be$, $V=\frac{E_mb}e$. ¦ $V=E_ma\ln\frac ba$. $\frac{dV}{da}=E_m\left(\ln\frac ba-1\right)=0$ at $a=\frac be$, $V=\frac{E_mb}e$.
. Lebih tipis: medannya meledak di permukaan. Lebih tebal: celahnya habis. ¦ Thinner: the field explodes at the surface. Thicker: the gap runs out.
}
? Muatan $q$ di pusat kubus. Fluks lewat satu sisinya? ¦ A charge $q$ at the centre of a cube. The flux through one face?
+ $\frac q{6\varepsilon_0}$
- $\frac q{\varepsilon_0}$
- $\frac q{4\varepsilon_0}$
- $\frac q{8\varepsilon_0}$
^ Keenam sisinya setara. ¦ The six faces are equivalent.
? Permukaan tertutup nggak memuat muatan. Pasti benar bahwa? ¦ A closed surface contains no charge. What must be true?
+ Fluks totalnya nol ¦ The total flux is zero
- Medannya nol di permukaan ¦ The field is zero on the surface
- Medannya nol di dalam ¦ The field is zero inside
- Nggak ada muatan di luar ¦ There is no charge outside
^ Medannya boleh ada, asal yang masuk sama dengan yang keluar. ¦ There may be a field, as long as as much enters as leaves.
? Di dalam kulit bola bermuatan merata, medannya? ¦ Inside a uniformly charged spherical shell the field is?
+ Nol di mana-mana ¦ Zero everywhere
- Nol hanya di pusat ¦ Zero only at the centre
- $\frac{kQ}{r^2}$
- Sebanding $r$ ¦ Proportional to $r$
^ $Q_{\text{in}}=0$, dan simetrinya bola. ¦ $Q_{\text{in}}=0$, with spherical symmetry.
? Medan garis bermuatan tak hingga turun seperti? ¦ The field of an infinite charged line falls as?
+ $\frac1r$
- $\frac1{r^2}$
- $\frac1{r^3}$
- Nggak turun ¦ It does not fall
^ Luas tabungnya $\propto r$. ¦ The area of the tube is $\propto r$.
? Dua bidang tak hingga dengan $+\sigma$ dan $-\sigma$. Medan di antaranya? ¦ Two infinite planes with $+\sigma$ and $-\sigma$. The field between them?
+ $\frac\sigma{\varepsilon_0}$
- $\frac\sigma{2\varepsilon_0}$
- $0$
- $\frac{2\sigma}{\varepsilon_0}$
^ Dua kali $\frac\sigma{2\varepsilon_0}$ searah; di luar saling hapus. ¦ Twice $\frac\sigma{2\varepsilon_0}$, the same way; outside they cancel.
? Kenapa hukum Gauss nggak langsung memberi medan kubus bermuatan? ¦ Why does Gauss's law not directly give the field of a charged cube?
+ $E$ nggak sama besar di permukaan yang bisa dipilih ¦ $E$ is not equal all over any surface you can choose
- Hukumnya nggak berlaku untuk kubus ¦ The law does not hold for cubes
- Kubus nggak punya fluks ¦ A cube has no flux
- Muatannya nggak bisa merata ¦ Its charge cannot be uniform
^ Hukumnya benar, simetrinya yang kurang. ¦ The law holds; the symmetry is missing.
`),
];
