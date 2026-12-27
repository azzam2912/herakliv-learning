// Complex variables 1–5: the plane, analytic functions, Cauchy's theorem and formula, harmonic functions. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const ANALYTIC = [
lesson('vk-bidang', 'vk-analitik', 'Bidang kompleks ¦ The complex plane', 'Mengalikan berarti memutar dan meregang. Dari situ datang akar kesatuan, dan juga alasan kenapa logaritma harus dipotong. ¦ To multiply is to turn and stretch. Roots of unity come from that, and so does the reason why the logarithm must be cut.', String.raw`
. Fasor, kutub, respons frekuensi: kamu sudah memakai bilangan kompleks sebagai alat hitung. Mata kuliah ini membahas **fungsinya**. Hasil akhirnya mengejutkan: fungsi yang bisa diturunkan sekali di bidang kompleks sudah ditentukan seluruhnya oleh nilainya di satu lingkaran kecil. ¦ Phasors, poles, frequency responses: you already use complex numbers as a tool for calculating. This course is about their **functions**. The outcome is surprising: a function that can be differentiated once in the complex plane is completely determined by its values on one small circle.
# Kali berarti putar dan regang ¦ To multiply is to turn and stretch
. Tulis $z=x+iy=re^{i\theta}$ dengan $r=|z|$ dan $\theta=\arg z$. Di teknik elektro satuannya sering ditulis $j$, di sini $i$. ¦ Write $z=x+iy=re^{i\theta}$ with $r=|z|$ and $\theta=\arg z$. Electrical engineers often write $j$ for the unit; here it is $i$.
{! (De Moivre) $re^{i\theta}\cdot\rho e^{i\phi}=r\rho\,e^{i(\theta+\phi)}$, jadi $(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta$ untuk $n$ bulat. ¦ (De Moivre) $re^{i\theta}\cdot\rho e^{i\phi}=r\rho\,e^{i(\theta+\phi)}$, so $(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta$ for whole $n$.
. **Asumsi:** $e^{i\theta}$ didefinisikan sebagai $\cos\theta+i\sin\theta$, dan $i^2=-1$. ¦ **Assumption:** $e^{i\theta}$ is defined as $\cos\theta+i\sin\theta$, and $i^2=-1$.
. Kalikan: $(\cos\theta\cos\phi-\sin\theta\sin\phi)+i(\sin\theta\cos\phi+\cos\theta\sin\phi)$. Itu rumus jumlah sudut, jadi sama dengan $e^{i(\theta+\phi)}$ ✓. ¦ Multiply out: $(\cos\theta\cos\phi-\sin\theta\sin\phi)+i(\sin\theta\cos\phi+\cos\theta\sin\phi)$. These are the angle-sum formulas, so it equals $e^{i(\theta+\phi)}$ ✓.
. Induksi memberi $n\ge0$. Untuk $n<0$ pakai $\frac1{e^{i\theta}}=e^{-i\theta}$, karena hasil kalinya 1 ✓. $\blacksquare$ ¦ Induction gives $n\ge0$. For $n<0$ use $\frac1{e^{i\theta}}=e^{-i\theta}$, because their product is 1 ✓. $\blacksquare$
. **Batas berlakunya:** untuk pangkat pecahan rumusnya cuma memberi **satu** dari beberapa jawaban. $(-1)^{1/2}$ adalah $i$ dan juga $-i$. ¦ **Where it stops:** for fractional powers the formula gives only **one** of several answers. $(-1)^{1/2}$ is $i$ and also $-i$.
}
{= Cari semua $z$ dengan $z^3=8i$. ¦ Find all $z$ with $z^3=8i$.
. $8i=8e^{i(\pi/2+2\pi k)}$, jadi $z=2e^{i(\pi/6+2\pi k/3)}$ untuk $k=0,1,2$: $\sqrt3+i$, $-\sqrt3+i$, dan $-2i$. ¦ $8i=8e^{i(\pi/2+2\pi k)}$, so $z=2e^{i(\pi/6+2\pi k/3)}$ for $k=0,1,2$: $\sqrt3+i$, $-\sqrt3+i$ and $-2i$.
. Cek: jumlah ketiganya 0, sesuai koefisien $z^2$ yang nol di $z^3-8i$ ✓. ¦ Check: the three add up to 0, as the missing $z^2$ in $z^3-8i$ requires ✓.
}
# Akar kesatuan ¦ Roots of unity
. $z^n=1$ punya $n$ akar, $\omega^k$ dengan $\omega=e^{2\pi i/n}$: titik sudut segi-$n$ beraturan. ¦ $z^n=1$ has $n$ roots, $\omega^k$ with $\omega=e^{2\pi i/n}$: the corners of a regular $n$-gon.
& vk-segi Akar kesatuan, dan gambarnya setelah semua titik dipangkatkan dua. Kalau $n$ genap, hasilnya cuma $\frac n2$ titik: itulah penghematan di FFT. ¦ The roots of unity, and what they become when every point is squared. For even $n$ only $\frac n2$ points are left: that is the saving in the FFT.
{! $\sum_{k=0}^{n-1}\omega^{mk}=n$ kalau $n$ membagi $m$, dan $0$ kalau nggak. Juga $\prod_{k=1}^{n-1}(1-\omega^k)=n$. ¦ $\sum_{k=0}^{n-1}\omega^{mk}=n$ if $n$ divides $m$, and $0$ otherwise. Also $\prod_{k=1}^{n-1}(1-\omega^k)=n$.
. **Asumsi:** $n\ge2$ dan $m$ bulat. ¦ **Assumption:** $n\ge2$ and $m$ is whole.
. Misalkan $q=\omega^m$. Kalau $q=1$, semua sukunya 1. Kalau nggak, deret geometri: $\frac{q^n-1}{q-1}=0$, karena $q^n=(\omega^n)^m=1$ ✓. ¦ Let $q=\omega^m$. If $q=1$, all terms are 1. If not, the geometric series gives $\frac{q^n-1}{q-1}=0$, because $q^n=(\omega^n)^m=1$ ✓.
. Untuk hasil kali: $\frac{z^n-1}{z-1}=\prod_{k=1}^{n-1}(z-\omega^k)=1+z+\dots+z^{n-1}$. Masukkan $z=1$ ✓. $\blacksquare$ ¦ For the product: $\frac{z^n-1}{z-1}=\prod_{k=1}^{n-1}(z-\omega^k)=1+z+\dots+z^{n-1}$. Put in $z=1$ ✓. $\blacksquare$
. Yang pertama adalah ortogonalitas kolom [DFT](#/signals/lessons/dft). Yang kedua bilang: hasil kali jarak dari satu sudut segi-$n$ ke semua sudut lain persis $n$. ¦ The first is the orthogonality of the columns of the [DFT](#/signals/lessons/dft). The second says: the product of the distances from one corner of the $n$-gon to all the others is exactly $n$.
}
# Logaritma harus dipotong ¦ The logarithm must be cut
. $e^{w}=z$ dengan $z=re^{i\theta}$ punya jawaban $w=\ln r+i(\theta+2\pi k)$. Semuanya benar. Untuk mendapat **fungsi**, pilih satu $k$ di tiap titik. Pilihan biasa, $-\pi<\theta\le\pi$, disebut cabang utama $\operatorname{Log}z$, dan melompat $2\pi i$ di sumbu real negatif. ¦ $e^{w}=z$ with $z=re^{i\theta}$ has the answers $w=\ln r+i(\theta+2\pi k)$. All are correct. To get a **function**, choose one $k$ at each point. The usual choice, $-\pi<\theta\le\pi$, is the principal branch $\operatorname{Log}z$; it jumps by $2\pi i$ on the negative real axis.
{! Nggak ada fungsi $L$ yang kontinu di seluruh lingkaran $|z|=1$ dengan $e^{L(z)}=z$. ¦ There is no function $L$ that is continuous on the whole circle $|z|=1$ with $e^{L(z)}=z$.
. **Asumsi:** andaikan ada, lalu cari pertentangan. ¦ **Assumption:** suppose there is one, and look for a contradiction.
. Lihat $g(t)=\frac{L(e^{it})-it}{2\pi i}$ untuk $0\le t\le2\pi$. Karena $e^{L(e^{it})-it}=1$, nilai $g(t)$ selalu bilangan bulat ✓. ¦ Look at $g(t)=\frac{L(e^{it})-it}{2\pi i}$ for $0\le t\le2\pi$. Since $e^{L(e^{it})-it}=1$, the value $g(t)$ is always a whole number ✓.
. Fungsi kontinu yang nilainya bulat pasti konstan, jadi $g(0)=g(2\pi)$. Padahal $L(e^{2\pi i})=L(e^0)$, jadi $g(2\pi)=g(0)-1$. Bertentangan ✓. $\blacksquare$ ¦ A continuous function with whole values is constant, so $g(0)=g(2\pi)$. But $L(e^{2\pi i})=L(e^0)$, so $g(2\pi)=g(0)-1$. A contradiction ✓. $\blacksquare$
. **Batas berlakunya:** di daerah yang nggak mengelilingi 0, cabang yang kontinu ada. Lompatan itu soal mengelilingi titik asal, bukan soal rumusnya. ¦ **Where it stops:** on a region that does not surround 0 a continuous branch does exist. The jump is about going round the origin, not about the formula.
}
. Pangkat umum memakai logaritma: $z^a=e^{a\log z}$. Kalau $a$ bukan bilangan bulat, nilainya lebih dari satu. ¦ General powers use the logarithm: $z^a=e^{a\log z}$. If $a$ is not whole, there is more than one value.
{= Semua nilai $i^i$? ¦ All values of $i^i$?
. $\log i=i\left(\frac\pi2+2\pi k\right)$, jadi $i^i=e^{-\pi/2-2\pi k}$. Semuanya **real**. Cabang utamanya $e^{-\pi/2}=0.2079$. ¦ $\log i=i\left(\frac\pi2+2\pi k\right)$, so $i^i=e^{-\pi/2-2\pi k}$. They are all **real**. The principal one is $e^{-\pi/2}=0.2079$.
}
! Aturan yang biasa bisa gagal: $\operatorname{Log}(zw)=\operatorname{Log}z+\operatorname{Log}w$ salah untuk $z=w=-1+i$. Kiri $-\frac{i\pi}2+\ln2$, kanan $\frac{3i\pi}2+\ln2$. Program yang "meluruskan" fase (phase unwrap) memperbaiki lompatan ini. ¦ Familiar rules can fail: $\operatorname{Log}(zw)=\operatorname{Log}z+\operatorname{Log}w$ is wrong for $z=w=-1+i$. The left side is $-\frac{i\pi}2+\ln2$, the right side $\frac{3i\pi}2+\ln2$. Programs that "unwrap" a phase repair this jump.
# Tantangan ¦ Challenges
{ (Inversi) Tunjukkan bahwa $w=\frac1z$ memetakan lingkaran $|z-1|=1$ ke sebuah garis lurus. Garis yang mana? ¦ (Inversion) Show that $w=\frac1z$ maps the circle $|z-1|=1$ to a straight line. Which line?
. $|z-1|^2=1$ berarti $|z|^2-2\operatorname{Re}z=0$. Bagi dengan $|z|^2$: $1=\frac{2\operatorname{Re}z}{|z|^2}=2\operatorname{Re}\frac{\bar z}{|z|^2}=2\operatorname{Re}\frac1z$. ¦ $|z-1|^2=1$ means $|z|^2-2\operatorname{Re}z=0$. Divide by $|z|^2$: $1=\frac{2\operatorname{Re}z}{|z|^2}=2\operatorname{Re}\frac{\bar z}{|z|^2}=2\operatorname{Re}\frac1z$.
. Jadi garis $\operatorname{Re}w=\frac12$. Titik $z=0$ di lingkaran itu pergi ke tak hingga, makanya hasilnya garis. $\blacksquare$ ¦ So the line $\operatorname{Re}w=\frac12$. The point $z=0$ on the circle goes to infinity, which is why the image is a line. $\blacksquare$
}
{ (Jumlah kosinus) Hitung $1+2\sum_{k=1}^n\cos k\theta$ dalam bentuk tertutup, dan cari nilainya di $\theta=\frac{2\pi}{2n+1}$. ¦ (A sum of cosines) Find $1+2\sum_{k=1}^n\cos k\theta$ in closed form, and its value at $\theta=\frac{2\pi}{2n+1}$.
. $\sum_{k=-n}^ne^{ik\theta}=e^{-in\theta}\frac{e^{i(2n+1)\theta}-1}{e^{i\theta}-1}$. Bagi atas dan bawah dengan $e^{i\theta/2}$ yang sesuai: $\frac{\sin\left(n+\frac12\right)\theta}{\sin\frac\theta2}$. ¦ $\sum_{k=-n}^ne^{ik\theta}=e^{-in\theta}\frac{e^{i(2n+1)\theta}-1}{e^{i\theta}-1}$. Pull the right half-angles out of top and bottom: $\frac{\sin\left(n+\frac12\right)\theta}{\sin\frac\theta2}$.
. Di $\theta=\frac{2\pi}{2n+1}$ pembilangnya $\sin\pi=0$. Itu akar kesatuan ke-$(2n+1)$ yang dijumlahkan. $\blacksquare$ ¦ At $\theta=\frac{2\pi}{2n+1}$ the numerator is $\sin\pi=0$. It is the sum of the $(2n+1)$-th roots of unity. $\blacksquare$
}
{ (Hasil kali sinus) Buktikan $\prod_{k=1}^{n-1}\sin\frac{\pi k}n=\frac n{2^{n-1}}$. ¦ (A product of sines) Prove $\prod_{k=1}^{n-1}\sin\frac{\pi k}n=\frac n{2^{n-1}}$.
. $|1-\omega^k|=|e^{-i\pi k/n}-e^{i\pi k/n}|=2\sin\frac{\pi k}n$. ¦ $|1-\omega^k|=|e^{-i\pi k/n}-e^{i\pi k/n}|=2\sin\frac{\pi k}n$.
. Ambil nilai mutlak dari $\prod(1-\omega^k)=n$: $2^{n-1}\prod\sin\frac{\pi k}n=n$. $\blacksquare$ ¦ Take absolute values in $\prod(1-\omega^k)=n$: $2^{n-1}\prod\sin\frac{\pi k}n=n$. $\blacksquare$
}
? $(1+i)^{10}$?
+ $32i$
- $32$
- $-32i$
- $1024i$
^ $(1+i)^2=2i$, lalu $(2i)^5$. ¦ $(1+i)^2=2i$, then $(2i)^5$.
? Himpunan $|z-i|=|z+i|$? ¦ The set $|z-i|=|z+i|$?
+ Sumbu real ¦ The real axis
- Sumbu imajiner ¦ The imaginary axis
- Lingkaran satuan ¦ The unit circle
- Titik asal saja ¦ Only the origin
^ Titik yang sama jauh dari $i$ dan $-i$. ¦ Points equally far from $i$ and $-i$.
? $\operatorname{Log}(-1-i)$ di cabang utama? ¦ $\operatorname{Log}(-1-i)$ on the principal branch?
+ $\frac12\ln2-\frac{3\pi i}4$
- $\frac12\ln2+\frac{5\pi i}4$
- $\ln2-\frac{3\pi i}4$
- $\frac12\ln2+\frac{\pi i}4$
^ Sudutnya harus di antara $-\pi$ dan $\pi$. ¦ The angle must lie between $-\pi$ and $\pi$.
? Jumlah kuadrat semua akar ke-7 dari 1? ¦ The sum of the squares of all 7th roots of 1?
+ 0
- 1
- 7
- $-1$
^ $m=2$ nggak habis dibagi 7. ¦ $m=2$ is not divisible by 7.
? Berapa nilai berbeda yang dimiliki $z^{2/3}$ di $z\ne0$? ¦ How many different values does $z^{2/3}$ have at $z\ne0$?
+ 3
- 2
- 1
- Tak hingga ¦ Infinitely many
^ $e^{\frac23\cdot2\pi ik}$ berulang setelah $k=3$. ¦ $e^{\frac23\cdot2\pi ik}$ repeats after $k=3$.
? Mengalikan dengan $-i$ berarti? ¦ Multiplying by $-i$ means?
+ Memutar $90°$ searah jarum jam ¦ Turning $90°$ clockwise
- Memutar $90°$ berlawanan jarum jam ¦ Turning $90°$ anticlockwise
- Mencerminkan ke sumbu real ¦ Reflecting in the real axis
- Memutar $180°$ ¦ Turning $180°$
^ $-i=e^{-i\pi/2}$.
`),
lesson('vk-turunan', 'vk-analitik', 'Fungsi analitik ¦ Analytic functions', 'Limitnya harus sama dari semua arah di bidang. Syarat kecil itu mengunci bagian real dan imajiner jadi satu. ¦ The limit must be the same from every direction in the plane. That small condition locks the real and imaginary parts together.', String.raw`
. Turunan kompleks ditulis persis seperti yang real: $f'(z)=\lim_{h\to0}\frac{f(z+h)-f(z)}h$. Bedanya, $h$ sekarang bisa datang dari segala arah. ¦ The complex derivative is written exactly like the real one: $f'(z)=\lim_{h\to0}\frac{f(z+h)-f(z)}h$. The difference is that $h$ may now come from any direction.
# Persamaan Cauchy-Riemann ¦ The Cauchy-Riemann equations
. Tulis $f=u+iv$ dengan $u(x,y)$ dan $v(x,y)$ real. ¦ Write $f=u+iv$ with real $u(x,y)$ and $v(x,y)$.
{! (Perlu) Kalau $f'(z)$ ada, maka $u_x=v_y$ dan $u_y=-v_x$ di titik itu, dan $f'=u_x+iv_x$. ¦ (Necessary) If $f'(z)$ exists, then $u_x=v_y$ and $u_y=-v_x$ at that point, and $f'=u_x+iv_x$.
. **Asumsi:** cuma keberadaan limitnya. ¦ **Assumption:** only that the limit exists.
. Dekati lewat $h$ real: $f'=u_x+iv_x$. Dekati lewat $h=ik$: $f'=\frac{u_y+iv_y}i=v_y-iu_y$. Dua-duanya limit yang sama. Samakan bagian real dan imajinernya ✓. $\blacksquare$ ¦ Come in along real $h$: $f'=u_x+iv_x$. Come in along $h=ik$: $f'=\frac{u_y+iv_y}i=v_y-iu_y$. Both are the same limit. Equate real and imaginary parts ✓. $\blacksquare$
}
{! (Cukup) Kalau $u,v$ punya turunan parsial yang kontinu di sekitar titik itu dan memenuhi Cauchy-Riemann, maka $f'$ ada. ¦ (Sufficient) If $u,v$ have continuous partial derivatives near the point and satisfy Cauchy-Riemann, then $f'$ exists.
. **Asumsi:** kontinunya turunan parsial, supaya $u$ dan $v$ benar-benar bisa didekati secara linear. ¦ **Assumption:** the partial derivatives are continuous, so that $u$ and $v$ really have a linear approximation.
. Dengan $h=a+ib$: $\Delta u=u_xa+u_yb+o(|h|)$ dan $\Delta v=v_xa+v_yb+o(|h|)$ ✓. ¦ With $h=a+ib$: $\Delta u=u_xa+u_yb+o(|h|)$ and $\Delta v=v_xa+v_yb+o(|h|)$ ✓.
. Ganti $u_y=-v_x$ dan $v_y=u_x$: $\Delta f=u_x(a+ib)+iv_x(a+ib)+o(|h|)=(u_x+iv_x)h+o(|h|)$ ✓. Bagi dengan $h$. $\blacksquare$ ¦ Replace $u_y=-v_x$ and $v_y=u_x$: $\Delta f=u_x(a+ib)+iv_x(a+ib)+o(|h|)=(u_x+iv_x)h+o(|h|)$ ✓. Divide by $h$. $\blacksquare$
. **Batas berlakunya:** Cauchy-Riemann di satu titik saja, tanpa kontinuitas, nggak cukup. $f=\frac{z^5}{|z|^4}$ dengan $f(0)=0$ memenuhinya di 0, tapi $\frac{f(h)}h=e^{4i\arg h}$ bergantung pada arah. ¦ **Where it stops:** Cauchy-Riemann at a single point, without continuity, is not enough. $f=\frac{z^5}{|z|^4}$ with $f(0)=0$ satisfies it at 0, yet $\frac{f(h)}h=e^{4i\arg h}$ depends on the direction.
}
. Dalam bahasa matriks: Jacobian $f$ adalah $\begin{bmatrix}u_x&u_y\\v_x&v_y\end{bmatrix}=\begin{bmatrix}a&-b\\b&a\end{bmatrix}$, yaitu putaran kali regangan. Fungsi analitik, dilihat dari dekat, cuma memutar dan membesarkan. Determinannya $|f'|^2$. ¦ In the language of matrices: the Jacobian of $f$ is $\begin{bmatrix}u_x&u_y\\v_x&v_y\end{bmatrix}=\begin{bmatrix}a&-b\\b&a\end{bmatrix}$, a rotation times a stretch. Seen from close up, an analytic function only turns and magnifies. Its determinant is $|f'|^2$.
. $f$ disebut **analitik** di titik $z_0$ kalau $f'$ ada di seluruh cakram kecil di sekitar $z_0$. ¦ $f$ is called **analytic** at $z_0$ if $f'$ exists throughout a small disc around $z_0$.
{= Di mana $\bar z$, $|z|^2$, dan $z^2$ bisa diturunkan? ¦ Where are $\bar z$, $|z|^2$ and $z^2$ differentiable?
. $\bar z$: $u=x$, $v=-y$, $u_x=1\ne-1=v_y$. Nggak di mana pun. ¦ $\bar z$: $u=x$, $v=-y$, $u_x=1\ne-1=v_y$. Nowhere.
. $|z|^2$: $v=0$, jadi perlu $2x=0$ dan $2y=0$. Cuma di $z=0$, jadi nggak analitik di mana pun. ¦ $|z|^2$: $v=0$, so it needs $2x=0$ and $2y=0$. Only at $z=0$, so it is analytic nowhere.
. $z^2$: $u=x^2-y^2$, $v=2xy$: $u_x=2x=v_y$, $u_y=-2y=-v_x$ ✓ di mana-mana. ¦ $z^2$: $u=x^2-y^2$, $v=2xy$: $u_x=2x=v_y$, $u_y=-2y=-v_x$ ✓ everywhere.
}
. Aturan jumlah, kali, bagi, dan rantai sama seperti kalkulus real, dengan bukti yang sama. Jadi polinom, $e^z$, $\sin z$, dan fungsi rasional di luar kutubnya semuanya analitik. Yang merusak biasanya $\bar z$, $|z|$, $\operatorname{Re}z$, $\arg z$. ¦ The rules for sums, products, quotients and chains are those of real calculus, with the same proofs. So polynomials, $e^z$, $\sin z$, and rational functions away from their poles are all analytic. The usual spoilers are $\bar z$, $|z|$, $\operatorname{Re}z$, $\arg z$.
# Satu bagian menentukan yang lain ¦ One part determines the other
{= $u=x^3-3xy^2+2y$. Cari $v$ dan tulis $f$ sebagai fungsi $z$. ¦ $u=x^3-3xy^2+2y$. Find $v$ and write $f$ as a function of $z$.
. $v_y=u_x=3x^2-3y^2$, jadi $v=3x^2y-y^3+c(x)$. Lalu $v_x=6xy+c'(x)$ harus sama dengan $-u_y=6xy-2$, jadi $c=-2x+C$. ¦ $v_y=u_x=3x^2-3y^2$, so $v=3x^2y-y^3+c(x)$. Then $v_x=6xy+c'(x)$ must equal $-u_y=6xy-2$, so $c=-2x+C$.
. $f=z^3-2iz+iC$. Cek: $\operatorname{Re}(-2iz)=2y$ ✓. ¦ $f=z^3-2iz+iC$. Check: $\operatorname{Re}(-2iz)=2y$ ✓.
}
. Di [filter fase minimum](#/signals/lessons/tunda-grup), inilah alasan besar dan fase saling terikat. ¦ In [minimum-phase filters](#/signals/lessons/tunda-grup) this is why magnitude and phase are tied together.
{! Fungsi analitik di daerah terhubung yang $|f|$-nya konstan pasti konstan. ¦ An analytic function on a connected region with constant $|f|$ is constant.
. **Asumsi:** daerahnya terhubung, dan $|f|=c$. Kalau $c=0$ selesai, jadi ambil $c>0$. ¦ **Assumption:** the region is connected and $|f|=c$. If $c=0$ we are done, so take $c>0$.
. Turunkan $u^2+v^2=c^2$: $uu_x+vv_x=0$ dan $uu_y+vv_y=0$. Dengan Cauchy-Riemann yang kedua jadi $-uv_x+vu_x=0$ ✓. ¦ Differentiate $u^2+v^2=c^2$: $uu_x+vv_x=0$ and $uu_y+vv_y=0$. By Cauchy-Riemann the second becomes $-uv_x+vu_x=0$ ✓.
. Dua persamaan linear untuk $(u_x,v_x)$ dengan determinan $-(u^2+v^2)=-c^2\ne0$. Jadi $u_x=v_x=0$, artinya $f'=0$, dan $f$ konstan di sepanjang tiap lintasan ✓. $\blacksquare$ ¦ Two linear equations for $(u_x,v_x)$ with determinant $-(u^2+v^2)=-c^2\ne0$. So $u_x=v_x=0$, that is $f'=0$, and $f$ is constant along every path ✓. $\blacksquare$
. **Artinya:** filter all-pass punya $|H|=1$ di sumbu frekuensi, tapi nggak mungkin di seluruh bidang, kecuali filternya nggak melakukan apa-apa. ¦ **Meaning:** an all-pass filter has $|H|=1$ on the frequency axis, but it cannot have it on the whole plane, unless the filter does nothing.
}
& vk-kisi Kisi garis tegak dan mendatar setelah dipetakan $z\mapsto z^2$: dua keluarga parabola yang selalu berpotongan tegak lurus. Penggeser: letak garisnya. ¦ A vertical and a horizontal line mapped by $z\mapsto z^2$: two parabolas that always cross at right angles. Slider: where the lines are.
# Tantangan ¦ Challenges
{ (Koordinat polar) Turunkan Cauchy-Riemann dalam $r,\theta$ dan pakai untuk membuktikan $(\operatorname{Log}z)'=\frac1z$. ¦ (Polar coordinates) Derive Cauchy-Riemann in $r,\theta$ and use it to prove $(\operatorname{Log}z)'=\frac1z$.
. Sepanjang $r$: $h=e^{i\theta}dr$, $f'=e^{-i\theta}(u_r+iv_r)$. Sepanjang $\theta$: $h=ire^{i\theta}d\theta$, $f'=\frac{e^{-i\theta}}{ir}(u_\theta+iv_\theta)$. Samakan: $u_r=\frac1rv_\theta$, $v_r=-\frac1ru_\theta$. ¦ Along $r$: $h=e^{i\theta}dr$, $f'=e^{-i\theta}(u_r+iv_r)$. Along $\theta$: $h=ire^{i\theta}d\theta$, $f'=\frac{e^{-i\theta}}{ir}(u_\theta+iv_\theta)$. Equate them: $u_r=\frac1rv_\theta$, $v_r=-\frac1ru_\theta$.
. $u=\ln r$, $v=\theta$: $\frac1r=\frac1r\cdot1$ ✓ dan $0=0$ ✓. Turunan parsialnya kontinu di luar potongan, jadi $f'=e^{-i\theta}\frac1r=\frac1z$. $\blacksquare$ ¦ $u=\ln r$, $v=\theta$: $\frac1r=\frac1r\cdot1$ ✓ and $0=0$ ✓. The partial derivatives are continuous off the cut, so $f'=e^{-i\theta}\frac1r=\frac1z$. $\blacksquare$
}
{ (Operator $\bar\partial$) Definisikan $\frac{\partial}{\partial\bar z}=\frac12\left(\partial_x+i\partial_y\right)$. Tunjukkan Cauchy-Riemann sama dengan $\frac{\partial f}{\partial\bar z}=0$, dan pakai untuk menilai $f=z^2\bar z+3\bar z$. ¦ (The operator $\bar\partial$) Define $\frac{\partial}{\partial\bar z}=\frac12\left(\partial_x+i\partial_y\right)$. Show that Cauchy-Riemann is the same as $\frac{\partial f}{\partial\bar z}=0$, and use it on $f=z^2\bar z+3\bar z$.
. $\frac12(u_x+iv_x+iu_y-v_y)=\frac12\left[(u_x-v_y)+i(v_x+u_y)\right]$. Nol persis kalau kedua persamaannya berlaku ✓. ¦ $\frac12(u_x+iv_x+iu_y-v_y)=\frac12\left[(u_x-v_y)+i(v_x+u_y)\right]$. Zero exactly when both equations hold ✓.
. Operator ini memperlakukan $z$ sebagai konstanta: $\frac{\partial z}{\partial\bar z}=0$, $\frac{\partial\bar z}{\partial\bar z}=1$. Jadi $\frac{\partial f}{\partial\bar z}=z^2+3$. Bisa diturunkan hanya di $z=\pm i\sqrt3$, dan nggak analitik di mana pun. $\blacksquare$ ¦ The operator treats $z$ as a constant: $\frac{\partial z}{\partial\bar z}=0$, $\frac{\partial\bar z}{\partial\bar z}=1$. So $\frac{\partial f}{\partial\bar z}=z^2+3$. It is differentiable only at $z=\pm i\sqrt3$, and analytic nowhere. $\blacksquare$
}
{ (Konjugat ganda) $f$ analitik di sebuah daerah $D$. Buktikan $g(z)=\overline{f(\bar z)}$ analitik di cermin $D$. Kapan $g=f$? ¦ (Double conjugate) $f$ is analytic on a region $D$. Prove that $g(z)=\overline{f(\bar z)}$ is analytic on the mirror image of $D$. When is $g=f$?
. $\frac{g(z+h)-g(z)}h=\overline{\left(\frac{f(\bar z+\bar h)-f(\bar z)}{\bar h}\right)}\to\overline{f'(\bar z)}$, dari semua arah ✓. ¦ $\frac{g(z+h)-g(z)}h=\overline{\left(\frac{f(\bar z+\bar h)-f(\bar z)}{\bar h}\right)}\to\overline{f'(\bar z)}$, from every direction ✓.
. Untuk deret pangkat, $g=f$ persis kalau semua koefisiennya real. Karena itu sistem dengan respons impuls real punya $H(\bar s)=\overline{H(s)}$, dan kutubnya datang berpasangan. $\blacksquare$ ¦ For a power series $g=f$ exactly when all coefficients are real. That is why a system with a real impulse response has $H(\bar s)=\overline{H(s)}$, and its poles come in pairs. $\blacksquare$
}
? $f=u+iv$ analitik dan $u=e^x\cos y$. $v$? ¦ $f=u+iv$ is analytic and $u=e^x\cos y$. What is $v$?
+ $e^x\sin y+C$
- $-e^x\sin y+C$
- $e^x\cos y+C$
- $e^{-x}\sin y+C$
^ $f=e^z$.
? Yang mana analitik di seluruh bidang? ¦ Which one is analytic on the whole plane?
+ $ze^{z^2}$
- $z\bar z$
- $\operatorname{Re}z$
- $\frac1{z^2+1}$
^ Yang terakhir gagal di $\pm i$. ¦ The last one fails at $\pm i$.
? Bisakah $u=x^2+y^2$ jadi bagian real fungsi analitik? ¦ Can $u=x^2+y^2$ be the real part of an analytic function?
+ Nggak, karena $u_{xx}+u_{yy}=4\ne0$ ¦ No, since $u_{xx}+u_{yy}=4\ne0$
- Ya, dari $z^2$ ¦ Yes, from $z^2$
- Ya, dari $|z|^2$ ¦ Yes, from $|z|^2$
- Cuma kalau $v=0$ ¦ Only if $v=0$
^ $v_{xy}=v_{yx}$ memaksa $u_{xx}=-u_{yy}$. ¦ $v_{xy}=v_{yx}$ forces $u_{xx}=-u_{yy}$.
? $f'(z)=3-4i$. Petak kecil di dekat $z$ luasnya jadi berapa kali? ¦ $f'(z)=3-4i$. By what factor does the area of a small patch near $z$ grow?
+ 25
- 5
- 7
- 12
^ $|f'|^2$.
? $\frac{d}{dz}\cos(iz)$ di $z=1$? ¦ $\frac{d}{dz}\cos(iz)$ at $z=1$?
+ $\sinh1$
- $-\sinh1$
- $i\sin1$
- $\cosh1$
^ $\cos(iz)=\cosh z$.
? Fungsi analitik yang nilainya selalu real di daerah terhubung? ¦ An analytic function on a connected region whose values are always real?
+ Konstan ¦ Is constant
- Polinom real ¦ Is a real polynomial
- Nggak ada ¦ Does not exist
- Selalu $e^x$ ¦ Is always $e^x$
^ $v=0$, jadi $u_x=u_y=0$. ¦ $v=0$, so $u_x=u_y=0$.
`),
lesson('vk-cauchy', 'vk-analitik', 'Teorema Cauchy ¦ Cauchy\'s theorem', 'Integral di lintasan tertutup hilang selama fungsinya analitik di dalam. Jadi lintasannya boleh kamu geser sesukamu. ¦ The integral round a closed path vanishes as long as the function is analytic inside. So you may move the path as you like.', String.raw`
. Integral kontur adalah integral garis: potong lintasan $C$ jadi langkah kecil $dz$, kalikan dengan $f$, jumlahkan. Dengan $z(t)$: $\int_Cf\,dz=\int_a^bf(z(t))\,z'(t)\,dt$. ¦ A contour integral is a line integral: cut the path $C$ into small steps $dz$, multiply by $f$ and add. With $z(t)$: $\int_Cf\,dz=\int_a^bf(z(t))\,z'(t)\,dt$.
# Satu integral yang memegang semuanya ¦ One integral that holds everything
{! Untuk lingkaran $|z-a|=r$ berlawanan jarum jam dan $n$ bulat: $\oint(z-a)^n\,dz=2\pi i$ kalau $n=-1$, dan $0$ kalau nggak. ¦ For the anticlockwise circle $|z-a|=r$ and whole $n$: $\oint(z-a)^n\,dz=2\pi i$ if $n=-1$, and $0$ otherwise.
. **Asumsi:** pusat lingkarannya $a$ dan $r>0$. Jari-jarinya nggak berpengaruh. ¦ **Assumption:** the circle is centred at $a$ and $r>0$. The radius does not matter.
. $z=a+re^{it}$, $dz=ire^{it}dt$: $\int_0^{2\pi}ir^{n+1}e^{i(n+1)t}dt$. Untuk $n\ne-1$ eksponensialnya berputar penuh $n+1$ kali, jadi nol. Untuk $n=-1$ integrannya $i$ ✓. $\blacksquare$ ¦ $z=a+re^{it}$, $dz=ire^{it}dt$: $\int_0^{2\pi}ir^{n+1}e^{i(n+1)t}dt$. For $n\ne-1$ the exponential makes $n+1$ full turns and gives zero. For $n=-1$ the integrand is $i$ ✓. $\blacksquare$
. Itu lompatan logaritma dari materi pertama: $\frac1z$ punya antiturunan $\log z$, dan sekali keliling nilainya naik $2\pi i$. ¦ It is the jump of the logarithm from the first lesson: $\frac1z$ has the antiderivative $\log z$, which rises by $2\pi i$ in one turn.
}
{= Hitung $\int\bar z\,dz$ dari $1$ ke $-1$ lewat setengah lingkaran atas, dan lewat garis lurus. ¦ Compute $\int\bar z\,dz$ from $1$ to $-1$ along the upper half circle, and along the straight line.
. Busur: $\bar z=e^{-it}$, $dz=ie^{it}dt$, jadi $\int_0^\pi i\,dt=i\pi$. Garis: $\int_1^{-1}x\,dx=0$. ¦ The arc: $\bar z=e^{-it}$, $dz=ie^{it}dt$, so $\int_0^\pi i\,dt=i\pi$. The line: $\int_1^{-1}x\,dx=0$.
. Hasilnya bergantung pada lintasan. $\bar z$ memang nggak analitik. ¦ The result depends on the path. And $\bar z$ is indeed not analytic.
}
# Teoremanya ¦ The theorem
{! (Cauchy) Kalau $f$ analitik di kurva tertutup sederhana $C$ dan di seluruh bagian dalamnya, maka $\oint_Cf\,dz=0$. ¦ (Cauchy) If $f$ is analytic on a simple closed curve $C$ and everywhere inside it, then $\oint_Cf\,dz=0$.
. **Asumsi:** di bukti ini $f'$ juga kontinu. (Goursat membuktikan bahwa asumsi itu bisa dibuang.) ¦ **Assumption:** in this proof $f'$ is also continuous. (Goursat proved that this assumption can be dropped.)
. $f\,dz=(u+iv)(dx+i\,dy)=(u\,dx-v\,dy)+i(v\,dx+u\,dy)$. Pakai [teorema Green](#/math/lessons/mv-green) dua kali: ¦ $f\,dz=(u+iv)(dx+i\,dy)=(u\,dx-v\,dy)+i(v\,dx+u\,dy)$. Use [Green's theorem](#/math/lessons/mv-green) twice:
= \oint_Cf\,dz=\iint(-v_x-u_y)\,dA+i\iint(u_x-v_y)\,dA
. Kedua integran nol karena Cauchy-Riemann ✓. $\blacksquare$ ¦ Both integrands are zero by Cauchy-Riemann ✓. $\blacksquare$
. **Batas berlakunya:** satu titik rusak di dalam sudah cukup untuk menggagalkannya: $\oint\frac{dz}z=2\pi i$. ¦ **Where it stops:** a single bad point inside is enough to break it: $\oint\frac{dz}z=2\pi i$.
}
{! (Deformasi) Kalau $f$ analitik di antara dua kurva tertutup $C_1$ dan $C_2$ yang searah, dengan $C_2$ di dalam $C_1$, maka $\oint_{C_1}f\,dz=\oint_{C_2}f\,dz$. ¦ (Deformation) If $f$ is analytic between two closed curves $C_1$ and $C_2$ of the same direction, with $C_2$ inside $C_1$, then $\oint_{C_1}f\,dz=\oint_{C_2}f\,dz$.
. **Asumsi:** $f$ analitik di kedua kurva dan di daerah di antaranya. Di dalam $C_2$ boleh rusak. ¦ **Assumption:** $f$ is analytic on both curves and in the region between them. Inside $C_2$ it may misbehave.
. Hubungkan keduanya dengan satu potongan $K$. Lintasan $C_1$, lalu $K$ masuk, $C_2$ dibalik, lalu $K$ keluar mengelilingi daerah yang bersih, jadi integralnya nol. $K$ dilewati dua kali dengan arah berlawanan dan saling hapus ✓. $\blacksquare$ ¦ Join them with a cut $K$. The path $C_1$, then $K$ inward, $C_2$ backwards, then $K$ outward surrounds a clean region, so its integral is zero. $K$ is walked twice in opposite directions and cancels ✓. $\blacksquare$
. Inilah alat utama seluruh mata kuliah: ganti kontur yang sulit dengan lingkaran kecil di sekitar titik-titik rusaknya. ¦ This is the main tool of the whole course: replace a difficult contour by small circles around its bad points.
}
{= Hitung $\oint\frac{dz}{z^2-1}$ di $|z-1|=1$ dan di $|z|=3$. ¦ Compute $\oint\frac{dz}{z^2-1}$ on $|z-1|=1$ and on $|z|=3$.
. $\frac1{z^2-1}=\frac12\left(\frac1{z-1}-\frac1{z+1}\right)$. Lingkaran pertama cuma memuat 1: $\frac12\cdot2\pi i=\pi i$. ¦ $\frac1{z^2-1}=\frac12\left(\frac1{z-1}-\frac1{z+1}\right)$. The first circle contains only 1: $\frac12\cdot2\pi i=\pi i$.
. Lingkaran kedua memuat dua-duanya: $\frac12(2\pi i-2\pi i)=0$. ¦ The second contains both: $\frac12(2\pi i-2\pi i)=0$.
}
. **Taksiran ML.** $\left|\int_Cf\,dz\right|\le ML$, dengan $M$ nilai $|f|$ terbesar di $C$ dan $L$ panjangnya. Ini segitiga yang dijumlahkan, dan dipakai terus untuk membuang busur besar. ¦ **The ML estimate.** $\left|\int_Cf\,dz\right|\le ML$, with $M$ the largest $|f|$ on $C$ and $L$ its length. It is the triangle inequality added up, and it is used all the time to throw away large arcs.
& vk-jumlah Jumlah langkah $\frac{dz}z$ mengelilingi lingkaran satuan yang pusatnya digeser. Begitu titik 0 keluar dari lingkaran, hasil akhirnya melompat dari $2\pi$ ke 0. ¦ The running sum of the steps $\frac{dz}z$ round a unit circle whose centre is moved. As soon as the point 0 leaves the circle, the final value jumps from $2\pi$ to 0.
# Tantangan ¦ Challenges
{ (Bilangan lilitan) $C$ kurva tertutup mulus yang nggak lewat $a$. Buktikan $\frac1{2\pi i}\oint_C\frac{dz}{z-a}$ selalu bilangan bulat. ¦ (Winding number) $C$ is a smooth closed curve that misses $a$. Prove that $\frac1{2\pi i}\oint_C\frac{dz}{z-a}$ is always a whole number.
. Misalkan $g(t)=\int_0^t\frac{z'(s)}{z(s)-a}ds$. Turunan $e^{-g(t)}(z(t)-a)$ adalah $e^{-g}\left(z'-\frac{z'}{z-a}(z-a)\right)=0$, jadi nilainya konstan ✓. ¦ Let $g(t)=\int_0^t\frac{z'(s)}{z(s)-a}ds$. The derivative of $e^{-g(t)}(z(t)-a)$ is $e^{-g}\left(z'-\frac{z'}{z-a}(z-a)\right)=0$, so it is constant ✓.
. Di awal dan akhir $z$ sama, jadi $e^{-g(1)}=1$, artinya $g(1)=2\pi ik$. $\blacksquare$ ¦ At the start and the end $z$ is the same, so $e^{-g(1)}=1$, which means $g(1)=2\pi ik$. $\blacksquare$
}
{ (Fresnel) Hitung $\int_0^\infty\cos x^2\,dx$ dengan membandingkan sinar real dan sinar bersudut $45°$. ¦ (Fresnel) Compute $\int_0^\infty\cos x^2\,dx$ by comparing the real ray with the ray at $45°$.
. $e^{iz^2}$ analitik di mana-mana. Ambil irisan $0\to R\to Re^{i\pi/4}\to0$. Di sinar miring $z=te^{i\pi/4}$, $e^{iz^2}=e^{-t^2}$ ✓. ¦ $e^{iz^2}$ is analytic everywhere. Take the wedge $0\to R\to Re^{i\pi/4}\to0$. On the slanted ray $z=te^{i\pi/4}$ and $e^{iz^2}=e^{-t^2}$ ✓.
. Di busur $|e^{iz^2}|=e^{-R^2\sin2\theta}\le e^{-4R^2\theta/\pi}$, jadi integralnya paling banyak $R\int_0^{\pi/4}e^{-4R^2\theta/\pi}d\theta<\frac\pi{4R}\to0$ ✓. ¦ On the arc $|e^{iz^2}|=e^{-R^2\sin2\theta}\le e^{-4R^2\theta/\pi}$, so its integral is at most $R\int_0^{\pi/4}e^{-4R^2\theta/\pi}d\theta<\frac\pi{4R}\to0$ ✓.
. $\int_0^\infty e^{ix^2}dx=e^{i\pi/4}\frac{\sqrt\pi}2$. Bagian realnya $\frac{\sqrt{2\pi}}4=0.6267$, dan $\int\sin x^2$ sama besar. Dipakai di difraksi cahaya. $\blacksquare$ ¦ $\int_0^\infty e^{ix^2}dx=e^{i\pi/4}\frac{\sqrt\pi}2$. Its real part is $\frac{\sqrt{2\pi}}4=0.6267$, and $\int\sin x^2$ is the same. It is used in the diffraction of light. $\blacksquare$
}
{ (Gauss yang digeser) Buktikan $\int_{-\infty}^\infty e^{-\pi(x+ib)^2}dx=1$ untuk semua $b$ real, dan simpulkan transformasi Fourier dari $e^{-\pi x^2}$. ¦ (A shifted Gaussian) Prove $\int_{-\infty}^\infty e^{-\pi(x+ib)^2}dx=1$ for all real $b$, and conclude the Fourier transform of $e^{-\pi x^2}$.
. Persegi panjang $-R,R,R+ib,-R+ib$: di sisi tegak $|e^{-\pi z^2}|\le e^{-\pi(R^2-b^2)}\to0$. Jadi integral di garis atas sama dengan yang di sumbu real, yaitu 1 ✓. ¦ The rectangle $-R,R,R+ib,-R+ib$: on the upright sides $|e^{-\pi z^2}|\le e^{-\pi(R^2-b^2)}\to0$. So the integral along the upper line equals the one on the real axis, which is 1 ✓.
. $\int e^{-\pi x^2-2\pi ixb}dx=e^{-\pi b^2}\int e^{-\pi(x+ib)^2}dx=e^{-\pi b^2}$. Gauss adalah transformasi Fouriernya sendiri. $\blacksquare$ ¦ $\int e^{-\pi x^2-2\pi ixb}dx=e^{-\pi b^2}\int e^{-\pi(x+ib)^2}dx=e^{-\pi b^2}$. The Gaussian is its own Fourier transform. $\blacksquare$
}
? $\oint_{|z|=2}\left(3z^2+\frac5z+\frac1{z^2}\right)dz$?
+ $10\pi i$
- $2\pi i$
- 0
- $18\pi i$
^ Cuma suku $\frac1z$. ¦ Only the $\frac1z$ term.
? $\oint_{|z|=1}\frac{e^z}{z-3}dz$?
+ 0
- $2\pi ie^3$
- $2\pi i$
- $-2\pi ie^3$
^ Titik rusaknya di luar. ¦ The bad point lies outside.
? $\int_0^{i\pi}e^zdz$?
+ $-2$
- 0
- 2
- $i\pi$
^ Antiturunannya $e^z$: $e^{i\pi}-1$. ¦ The antiderivative is $e^z$: $e^{i\pi}-1$.
? $\oint\bar z\,dz$ mengelilingi daerah seluas $A$? ¦ $\oint\bar z\,dz$ round a region of area $A$?
+ $2iA$
- 0
- $A$
- $2\pi i$
^ Green: $i\iint2\,dA$. ¦ Green: $i\iint2\,dA$.
? Batas ML untuk $\left|\int\frac{dz}{z^2+1}\right|$ di setengah lingkaran $|z|=R>1$? ¦ The ML bound for $\left|\int\frac{dz}{z^2+1}\right|$ on the half circle $|z|=R>1$?
+ $\frac{\pi R}{R^2-1}$
- $\frac{\pi R}{R^2+1}$
- $\frac{2\pi}R$
- $\pi R$
^ $|z^2+1|\ge R^2-1$.
? Kapan $\int_a^bf\,dz$ nggak bergantung pada lintasan? ¦ When does $\int_a^bf\,dz$ not depend on the path?
+ Kalau $f$ analitik di daerah tanpa lubang yang memuat semua lintasannya ¦ When $f$ is analytic on a region without holes that contains all the paths
- Kalau $f$ kontinu ¦ When $f$ is continuous
- Kalau $|f|$ kecil ¦ When $|f|$ is small
- Selalu ¦ Always
^ Dua lintasan membentuk kurva tertutup. ¦ Two paths form a closed curve.
`),
lesson('vk-rumus', 'vk-analitik', 'Rumus integral Cauchy ¦ Cauchy\'s integral formula', 'Nilai di dalam ditentukan nilai di pinggir. Akibatnya beruntun: turunan semua orde, Liouville, dan teorema dasar aljabar. ¦ The values inside are determined by the values on the rim. The consequences come one after another: derivatives of all orders, Liouville, and the fundamental theorem of algebra.', String.raw`
. Di kalkulus real, mengetahui $f$ di ujung-ujung interval nggak bilang apa-apa tentang bagian tengahnya. Untuk fungsi analitik, pinggirnya menentukan semuanya. ¦ In real calculus, knowing $f$ at the ends of an interval says nothing about the middle. For an analytic function the rim determines everything.
# Rumusnya ¦ The formula
{! $f$ analitik di $C$ dan di dalamnya, dan $a$ di dalam $C$. Maka $f(a)=\frac1{2\pi i}\oint_C\frac{f(z)}{z-a}dz$. ¦ $f$ is analytic on $C$ and inside it, and $a$ is inside $C$. Then $f(a)=\frac1{2\pi i}\oint_C\frac{f(z)}{z-a}dz$.
. **Asumsi:** $C$ sederhana dan berlawanan jarum jam. ¦ **Assumption:** $C$ is simple and anticlockwise.
. Geser $C$ ke lingkaran $|z-a|=r$ yang kecil, lalu pisahkan $f(z)=f(a)+[f(z)-f(a)]$. Bagian pertama memberi $f(a)$ ✓. ¦ Move $C$ to a small circle $|z-a|=r$ and split $f(z)=f(a)+[f(z)-f(a)]$. The first part gives $f(a)$ ✓.
. Bagian kedua menurut ML paling banyak $\frac1{2\pi}\cdot\frac{\max|f(z)-f(a)|}r\cdot2\pi r=\max|f(z)-f(a)|\to0$ saat $r\to0$. Padahal nilainya nggak bergantung pada $r$, jadi memang nol ✓. $\blacksquare$ ¦ By ML the second part is at most $\frac1{2\pi}\cdot\frac{\max|f(z)-f(a)|}r\cdot2\pi r=\max|f(z)-f(a)|\to0$ as $r\to0$. But its value does not depend on $r$, so it is zero ✓. $\blacksquare$
}
. Pilih $C$ lingkaran berpusat di $a$: $f(a)=\frac1{2\pi}\int_0^{2\pi}f(a+re^{i\theta})d\theta$. Nilai di pusat adalah **rata-rata** di lingkaran. ¦ Take $C$ a circle centred at $a$: $f(a)=\frac1{2\pi}\int_0^{2\pi}f(a+re^{i\theta})d\theta$. The value at the centre is the **average** over the circle.
{= Hitung $\oint_{|z|=2}\frac{\cos z}{z(z-3)}dz$ dan rata-rata $e^{\cos\theta}\cos(\sin\theta)$ untuk satu putaran. ¦ Compute $\oint_{|z|=2}\frac{\cos z}{z(z-3)}dz$ and the mean of $e^{\cos\theta}\cos(\sin\theta)$ over one turn.
. Cuma $z=0$ yang di dalam. Dengan $f=\frac{\cos z}{z-3}$: $2\pi if(0)=-\frac{2\pi i}3$. ¦ Only $z=0$ is inside. With $f=\frac{\cos z}{z-3}$: $2\pi if(0)=-\frac{2\pi i}3$.
. $e^{\cos\theta}\cos(\sin\theta)=\operatorname{Re}e^{e^{i\theta}}$, jadi rata-ratanya $\operatorname{Re}e^0=1$. ¦ $e^{\cos\theta}\cos(\sin\theta)=\operatorname{Re}e^{e^{i\theta}}$, so its mean is $\operatorname{Re}e^0=1$.
}
# Turunan semua orde ¦ Derivatives of all orders
{! Dengan syarat yang sama, $f$ punya turunan **semua** orde, dan $f^{(n)}(a)=\frac{n!}{2\pi i}\oint_C\frac{f(z)}{(z-a)^{n+1}}dz$. ¦ Under the same conditions $f$ has derivatives of **all** orders, and $f^{(n)}(a)=\frac{n!}{2\pi i}\oint_C\frac{f(z)}{(z-a)^{n+1}}dz$.
. **Asumsi:** cuma $f'$ yang diketahui ada. Turunan yang lebih tinggi adalah hasil, bukan syarat. ¦ **Assumption:** only $f'$ is known to exist. The higher derivatives are a result, not a condition.
. Untuk $n=1$: $\frac{f(a+h)-f(a)}h=\frac1{2\pi i}\oint\frac{f(z)}{(z-a-h)(z-a)}dz$. Selisihnya dari yang diklaim adalah $\frac h{2\pi i}\oint\frac{f(z)}{(z-a-h)(z-a)^2}dz$ ✓. ¦ For $n=1$: $\frac{f(a+h)-f(a)}h=\frac1{2\pi i}\oint\frac{f(z)}{(z-a-h)(z-a)}dz$. It differs from the claim by $\frac h{2\pi i}\oint\frac{f(z)}{(z-a-h)(z-a)^2}dz$ ✓.
. $a$ berjarak $d>0$ dari $C$. Untuk $|h|<\frac d2$ integral itu paling banyak $\frac{2ML}{d^3}$, jadi selisihnya menuju 0 ✓. Ulangi langkah yang sama untuk $n$ berikutnya. $\blacksquare$ ¦ $a$ is at a distance $d>0$ from $C$. For $|h|<\frac d2$ the integral is at most $\frac{2ML}{d^3}$, so the difference goes to 0 ✓. Repeat the same step for the next $n$. $\blacksquare$
. **Bandingkan:** di garis real, $x|x|$ punya turunan pertama tapi nggak punya turunan kedua di 0. ¦ **Compare:** on the real line $x|x|$ has a first derivative but no second derivative at 0.
}
{= Hitung $\oint_{|z|=1}\frac{e^{2z}}{z^4}dz$. ¦ Compute $\oint_{|z|=1}\frac{e^{2z}}{z^4}dz$.
. $n=3$, $f=e^{2z}$, $f'''(0)=8$: $\frac{2\pi i}{3!}\cdot8=\frac{8\pi i}3$. ¦ $n=3$, $f=e^{2z}$, $f'''(0)=8$: $\frac{2\pi i}{3!}\cdot8=\frac{8\pi i}3$.
}
. Taksir dengan ML di lingkaran $|z-a|=R$ dengan $|f|\le M$: $|f^{(n)}(a)|\le\frac{n!M}{R^n}$. Itu **ketaksamaan Cauchy**. ¦ Estimate with ML on the circle $|z-a|=R$ with $|f|\le M$: $|f^{(n)}(a)|\le\frac{n!M}{R^n}$. That is **Cauchy's inequality**.
# Liouville dan teorema dasar aljabar ¦ Liouville and the fundamental theorem of algebra
{! (Liouville) Fungsi yang analitik di seluruh bidang dan terbatas pasti konstan. Akibatnya, tiap polinom yang nggak konstan punya akar kompleks. ¦ (Liouville) A function that is analytic on the whole plane and bounded is constant. Consequently every polynomial that is not constant has a complex root.
. **Asumsi:** $|f|\le M$ di **seluruh** bidang, bukan cuma di sumbu real. $\sin x$ terbatas di sumbu real, tapi $\sin(iy)=i\sinh y$ nggak. ¦ **Assumption:** $|f|\le M$ on the **whole** plane, not just on the real axis. $\sin x$ is bounded on the real axis, but $\sin(iy)=i\sinh y$ is not.
. Ketaksamaan Cauchy: $|f'(a)|\le\frac MR$ untuk tiap $R$. Biarkan $R\to\infty$: $f'(a)=0$ di semua $a$ ✓. ¦ Cauchy's inequality: $|f'(a)|\le\frac MR$ for every $R$. Let $R\to\infty$: $f'(a)=0$ for all $a$ ✓.
. Andaikan polinom $p$ nggak punya akar. Maka $\frac1p$ analitik di seluruh bidang. Untuk $|z|$ besar $|p|\to\infty$, jadi $\frac1p$ terbatas, jadi konstan. Bertentangan ✓. $\blacksquare$ ¦ Suppose a polynomial $p$ has no root. Then $\frac1p$ is analytic on the whole plane. For large $|z|$, $|p|\to\infty$, so $\frac1p$ is bounded, hence constant. A contradiction ✓. $\blacksquare$
. Bagi akarnya keluar dan ulangi: polinom derajat $n$ punya tepat $n$ akar. Itu sebabnya sistem orde $n$ punya $n$ kutub. ¦ Divide out the root and repeat: a polynomial of degree $n$ has exactly $n$ roots. That is why a system of order $n$ has $n$ poles.
}
& vk-rata Galat rata-rata $N$ titik di lingkaran $|z|=r$ untuk $f=\frac1{1-z}$, terhadap nilai sebenarnya $f(0)=1$. Skala tegaknya logaritma, dan galatnya turun secepat $r^N$. ¦ The error of the mean of $N$ points on the circle $|z|=r$ for $f=\frac1{1-z}$, against the true value $f(0)=1$. The vertical scale is logarithmic, and the error falls as fast as $r^N$.
# Tantangan ¦ Challenges
{ (Rata-rata yang nyaris sempurna) $f=\sum a_kz^k$ analitik di $|z|\le1$. Buktikan rata-rata $f$ di $N$ akar kesatuan persis $a_0+a_N+a_{2N}+\dots$. Kenapa itu membuat aturan trapesium luar biasa untuk fungsi periodik? ¦ (A nearly perfect mean) $f=\sum a_kz^k$ is analytic for $|z|\le1$. Prove that the mean of $f$ over the $N$ roots of unity is exactly $a_0+a_N+a_{2N}+\dots$. Why does that make the trapezoid rule remarkable for periodic functions?
. $\frac1N\sum_ja_k\omega^{jk}$ adalah $a_k$ kalau $N$ membagi $k$, dan 0 kalau nggak (materi pertama) ✓. ¦ $\frac1N\sum_ja_k\omega^{jk}$ is $a_k$ if $N$ divides $k$, and 0 otherwise (first lesson) ✓.
. $f$ analitik sampai sedikit di luar lingkaran, jadi $|a_k|\le\frac M{R^k}$ dengan $R>1$. Galatnya $\approx|a_N|$, turun secara eksponensial, jauh lebih cepat dari $\frac1{N^2}$ yang biasa. Itu juga aliasing: koefisien ke-$N$ menyamar jadi yang ke-0. $\blacksquare$ ¦ $f$ is analytic a little beyond the circle, so $|a_k|\le\frac M{R^k}$ with $R>1$. The error is $\approx|a_N|$ and falls exponentially, far faster than the usual $\frac1{N^2}$. It is also aliasing: coefficient $N$ poses as coefficient 0. $\blacksquare$
}
{ (Liouville yang lebih kuat) $f$ analitik di seluruh bidang dan $|f(z)|\le A+B|z|^n$. Buktikan $f$ polinom berderajat paling banyak $n$. ¦ (A stronger Liouville) $f$ is analytic on the whole plane and $|f(z)|\le A+B|z|^n$. Prove that $f$ is a polynomial of degree at most $n$.
. Di lingkaran $|z-a|=R$: $|f^{(n+1)}(a)|\le\frac{(n+1)!\,(A+B(|a|+R)^n)}{R^{n+1}}\to0$. ¦ On the circle $|z-a|=R$: $|f^{(n+1)}(a)|\le\frac{(n+1)!\,(A+B(|a|+R)^n)}{R^{n+1}}\to0$.
. Turunan ke-$(n+1)$ nol di mana-mana, jadi integralkan balik $n+1$ kali. $\blacksquare$ ¦ The $(n+1)$-th derivative is zero everywhere, so integrate back $n+1$ times. $\blacksquare$
}
{ (Lemma Schwarz) $f$ analitik di $|z|<1$, $f(0)=0$, dan $|f|\le1$. Buktikan $|f(z)|\le|z|$. ¦ (Schwarz's lemma) $f$ is analytic for $|z|<1$, $f(0)=0$ and $|f|\le1$. Prove $|f(z)|\le|z|$.
. $g(z)=\frac{f(z)}z$ dengan $g(0)=f'(0)$ analitik (deretnya cuma bergeser satu suku). Di $|z|=r$: $|g|\le\frac1r$ ✓. ¦ $g(z)=\frac{f(z)}z$ with $g(0)=f'(0)$ is analytic (its series just shifts by one term). On $|z|=r$: $|g|\le\frac1r$ ✓.
. Prinsip maksimum (materi berikutnya): $|g(z)|\le\frac1r$ untuk semua $|z|\le r$. Biarkan $r\to1$. $\blacksquare$ ¦ By the maximum principle (next lesson) $|g(z)|\le\frac1r$ for all $|z|\le r$. Let $r\to1$. $\blacksquare$
}
? $\frac1{2\pi i}\oint_{|z|=3}\frac{z^2+1}{z-2}dz$?
+ 5
- $10\pi i$
- 3
- 0
^ $f(2)$.
? $\oint_{|z|=1}\frac{\sin z}{z^2}dz$?
+ $2\pi i$
- 0
- $\pi i$
- $4\pi i$
^ $f'(0)=\cos0$.
? Rata-rata $f(z)=z^3+4z-7$ di $|z|=10$? ¦ The mean of $f(z)=z^3+4z-7$ on $|z|=10$?
+ $-7$
- 993
- 0
- 1033
^ Nilainya di pusat. ¦ The value at the centre.
? $f$ analitik di $|z|\le2$ dengan $|f|\le12$. Batas terbaik ketaksamaan Cauchy untuk $|f''(0)|$? ¦ $f$ is analytic for $|z|\le2$ with $|f|\le12$. Cauchy's bound for $|f''(0)|$?
+ 6
- 12
- 3
- 24
^ $\frac{2!\cdot12}{2^2}$.
? $f$ analitik di seluruh bidang dan $\operatorname{Re}f\le5$. Maka $f$? ¦ $f$ is analytic on the whole plane and $\operatorname{Re}f\le5$. Then $f$?
+ Konstan ¦ Is constant
- Polinom ¦ Is a polynomial
- Terbatas tapi nggak harus konstan ¦ Is bounded but need not be constant
- Nggak bisa disimpulkan ¦ Cannot be determined
^ $|e^f|=e^{\operatorname{Re}f}\le e^5$, lalu Liouville. ¦ $|e^f|=e^{\operatorname{Re}f}\le e^5$, then Liouville.
? Kenapa fungsi real yang cuma bisa diturunkan sekali nggak membantah teorema ini? ¦ Why do real functions with only one derivative not contradict this theorem?
+ Turunan kompleks menuntut limit yang sama dari semua arah ¦ The complex derivative demands the same limit from every direction
- Karena fungsi real nggak kontinu ¦ Because real functions are not continuous
- Karena teoremanya cuma untuk polinom ¦ Because the theorem is only for polynomials
- Karena $n!$ terlalu besar ¦ Because $n!$ is too large
^ $x|x|$ nggak punya perluasan analitik di sekitar 0. ¦ $x|x|$ has no analytic extension around 0.
`),
lesson('vk-harmonik', 'vk-analitik', 'Fungsi harmonik ¦ Harmonic functions', 'Potensial listrik di ruang kosong, suhu yang sudah tunak, dan bagian real fungsi analitik adalah hal yang sama. ¦ The electric potential in empty space, a temperature that has settled, and the real part of an analytic function are the same thing.', String.raw`
. Fungsi real $u(x,y)$ disebut **harmonik** kalau $u_{xx}+u_{yy}=0$. Itu persamaan Laplace, hukum untuk potensial di daerah tanpa muatan. ¦ A real function $u(x,y)$ is called **harmonic** if $u_{xx}+u_{yy}=0$. That is Laplace's equation, the law for the potential in a region without charge.
# Bagian real dan pasangannya ¦ The real part and its partner
{! Bagian real dan imajiner fungsi analitik harmonik. Sebaliknya, tiap $u$ harmonik di sebuah cakram adalah bagian real suatu fungsi analitik. ¦ The real and imaginary parts of an analytic function are harmonic. Conversely, every harmonic $u$ on a disc is the real part of an analytic function.
. **Asumsi:** turunan kedua kontinu. Untuk fungsi analitik itu gratis, dari materi sebelumnya. ¦ **Assumption:** continuous second derivatives. For analytic functions they are free, by the previous lesson.
. $u_{xx}=(v_y)_x=(v_x)_y=-u_{yy}$ ✓, dan untuk $v$ sama. ¦ $u_{xx}=(v_y)_x=(v_x)_y=-u_{yy}$ ✓, and likewise for $v$.
. Sebaliknya, $g=u_x-iu_y$ memenuhi Cauchy-Riemann: $(u_x)_x=(-u_y)_y$ karena harmonik, dan $(u_x)_y=-(-u_y)_x$ karena urutan turunan boleh dibalik ✓. ¦ Conversely, $g=u_x-iu_y$ satisfies Cauchy-Riemann: $(u_x)_x=(-u_y)_y$ because $u$ is harmonic, and $(u_x)_y=-(-u_y)_x$ because the order of derivatives may be swapped ✓.
. Di cakram, $F(z)=u(a)+\int_a^zg\,dz$ nggak bergantung pada lintasan (Cauchy), dan $F'=g$. Jadi bagian real $F$ punya gradien yang sama dengan $u$ ✓. $\blacksquare$ ¦ On a disc, $F(z)=u(a)+\int_a^zg\,dz$ does not depend on the path (Cauchy), and $F'=g$. So the real part of $F$ has the same gradient as $u$ ✓. $\blacksquare$
. **Batas berlakunya:** di daerah berlubang gagal. $\ln|z|$ harmonik di sekitar 0, tapi pasangannya $\arg z$ melompat. Di listrik, lompatan itu adalah muatan di dalam lubangnya. ¦ **Where it stops:** it fails on a region with a hole. $\ln|z|$ is harmonic around 0, but its partner $\arg z$ jumps. In electricity that jump is the charge inside the hole.
}
. $F=\phi+i\psi$ disebut **potensial kompleks**. Garis $\phi$ konstan adalah ekuipotensial, garis $\psi$ konstan adalah garis medan. Keduanya tegak lurus karena $\nabla\phi\cdot\nabla\psi=\phi_x\psi_x+\phi_y\psi_y=0$ menurut Cauchy-Riemann. Besar medannya $|E|=|F'|$. ¦ $F=\phi+i\psi$ is called the **complex potential**. Lines of constant $\phi$ are equipotentials, lines of constant $\psi$ are field lines. They are perpendicular because $\nabla\phi\cdot\nabla\psi=\phi_x\psi_x+\phi_y\psi_y=0$ by Cauchy-Riemann. The field strength is $|E|=|F'|$.
{= Dua pelat setengah tak hingga membentuk sumbu $x$: yang kanan ($x>0$) 0 V, yang kiri 100 V, dengan celah tipis di 0. Potensial di atasnya, dan medan di $z=3+4i$ cm? ¦ Two half-infinite plates form the $x$ axis: the right one ($x>0$) at 0 V, the left one at 100 V, with a thin gap at 0. The potential above them, and the field at $z=3+4i$ cm?
. $\theta=\operatorname{Im}\operatorname{Log}z$ harmonik, 0 di kanan dan $\pi$ di kiri. Jadi $\phi=\frac{100}\pi\theta$. ¦ $\theta=\operatorname{Im}\operatorname{Log}z$ is harmonic, 0 on the right and $\pi$ on the left. So $\phi=\frac{100}\pi\theta$.
. Di $3+4i$: $\theta=0.927$, $\phi=29.5$ V. $|E|=\frac{100}\pi\left|\frac1z\right|=\frac{100}{5\pi}=6.37$ V/cm. ¦ At $3+4i$: $\theta=0.927$, $\phi=29.5$ V. $|E|=\frac{100}\pi\left|\frac1z\right|=\frac{100}{5\pi}=6.37$ V/cm.
}
# Prinsip maksimum ¦ The maximum principle
{! Fungsi harmonik di daerah terhubung yang mencapai maksimum di titik dalam pasti konstan. Begitu juga $|f|$ untuk $f$ analitik. ¦ A harmonic function on a connected region that reaches its maximum at an interior point is constant. The same holds for $|f|$ with $f$ analytic.
. **Asumsi:** daerahnya terhubung dan terbuka. ¦ **Assumption:** the region is open and connected.
. Di pusat lingkaran mana pun, $u(a)$ adalah rata-rata $u$ di lingkaran itu (ambil bagian real dari rumus Cauchy). Kalau $u(a)=M$ maksimum, rata-ratanya bisa $M$ hanya kalau $u=M$ di seluruh lingkaran, untuk semua jari-jari kecil ✓. ¦ At the centre of any circle, $u(a)$ is the mean of $u$ over that circle (take the real part of Cauchy's formula). If $u(a)=M$ is the maximum, the mean can be $M$ only if $u=M$ on the whole circle, for every small radius ✓.
. Jadi himpunan titik dengan $u=M$ terbuka. Himpunan itu juga tertutup karena $u$ kontinu. Di daerah terhubung, itu berarti seluruhnya ✓. Untuk $|f|$: $|f(a)|\le\text{rata-rata}\,|f|$, jadi langkah yang sama berlaku. $\blacksquare$ ¦ So the set of points with $u=M$ is open. It is also closed because $u$ is continuous. On a connected region that means all of it ✓. For $|f|$: $|f(a)|\le\text{mean of}\,|f|$, so the same step applies. $\blacksquare$
. **Akibatnya:** suhu dan potensial paling tinggi selalu di pinggir, muatan nggak bisa diam stabil di medan statis (Earnshaw), dan solusi Laplace dengan nilai pinggir tertentu cuma satu: selisih dua solusi nol di pinggir, jadi nol di dalam. ¦ **Consequences:** the highest temperature or potential is always at the edge, a charge cannot rest stably in a static field (Earnshaw), and Laplace's equation has only one solution for given edge values: the difference of two solutions is zero on the edge, so zero inside.
}
# Rumus Poisson ¦ Poisson's formula
{! $u$ harmonik di $|z|\le1$. Nilainya di dalam: $u(re^{i\theta})=\frac1{2\pi}\int_0^{2\pi}P_r(\theta-t)\,u(e^{it})\,dt$ dengan $P_r(\alpha)=\frac{1-r^2}{1-2r\cos\alpha+r^2}$. ¦ $u$ is harmonic for $|z|\le1$. Its values inside are $u(re^{i\theta})=\frac1{2\pi}\int_0^{2\pi}P_r(\theta-t)\,u(e^{it})\,dt$ with $P_r(\alpha)=\frac{1-r^2}{1-2r\cos\alpha+r^2}$.
. **Asumsi:** $u$ harmonik sampai sedikit di luar lingkaran, jadi deretnya boleh dijumlahkan suku demi suku. ¦ **Assumption:** $u$ is harmonic a little beyond the circle, so the series may be summed term by term.
. $u=\operatorname{Re}\sum a_nz^n$ berarti $u(re^{i\theta})=\sum_{n=-\infty}^\infty c_nr^{|n|}e^{in\theta}$, dengan $c_n$ koefisien Fourier nilai di pinggir, $c_n=\frac1{2\pi}\int u(e^{it})e^{-int}dt$ ✓. ¦ $u=\operatorname{Re}\sum a_nz^n$ means $u(re^{i\theta})=\sum_{n=-\infty}^\infty c_nr^{|n|}e^{in\theta}$, with $c_n$ the Fourier coefficients of the edge values, $c_n=\frac1{2\pi}\int u(e^{it})e^{-int}dt$ ✓.
. Masukkan dan tukar urutannya. Yang tersisa $\sum r^{|n|}e^{in\alpha}=1+2\operatorname{Re}\frac{re^{i\alpha}}{1-re^{i\alpha}}=\operatorname{Re}\frac{1+re^{i\alpha}}{1-re^{i\alpha}}=P_r(\alpha)$ ✓. $\blacksquare$ ¦ Substitute and swap the order. What remains is $\sum r^{|n|}e^{in\alpha}=1+2\operatorname{Re}\frac{re^{i\alpha}}{1-re^{i\alpha}}=\operatorname{Re}\frac{1+re^{i\alpha}}{1-re^{i\alpha}}=P_r(\alpha)$ ✓. $\blacksquare$
. Bacalah sebagai filter: masuk satu langkah ke dalam mengalikan harmonik ke-$n$ dengan $r^{|n|}$. Detail halus di pinggir cepat hilang. ¦ Read it as a filter: moving inward multiplies harmonic $n$ by $r^{|n|}$. Fine detail at the edge fades quickly.
}
& vk-poisson Setengah pinggir cakram 1 V, setengahnya 0 V. Potensial di lingkaran berjari-jari $r$ di dalamnya. ¦ Half of the edge of a disc is at 1 V, the other half at 0 V. The potential on a circle of radius $r$ inside.
{= Pinggir cakram: setengah atas 1 V, setengah bawah 0 V. Potensial di $\frac i2$? ¦ The edge of a disc: the upper half at 1 V, the lower half at 0 V. The potential at $\frac i2$?
. Di sumbu tegak $\phi=\frac12+\frac2\pi\arctan r=\frac12+\frac2\pi\arctan\frac12=0.795$. ¦ On the upright axis $\phi=\frac12+\frac2\pi\arctan r=\frac12+\frac2\pi\arctan\frac12=0.795$.
. Asalnya deret: gelombang kotak $\frac12+\frac2\pi\sum\frac{\sin n\theta}n$ ($n$ ganjil), tiap harmonik dikali $r^n$. Di $\theta=\frac\pi2$ jadi $r-\frac{r^3}3+\dots=\arctan r$ ✓. ¦ It comes from the series: a square wave $\frac12+\frac2\pi\sum\frac{\sin n\theta}n$ ($n$ odd), each harmonic times $r^n$. At $\theta=\frac\pi2$ it is $r-\frac{r^3}3+\dots=\arctan r$ ✓.
}
# Tantangan ¦ Challenges
{ (Kisi resistor) Di kisi persegi resistor yang sama, tegangan tiap simpul dalam adalah rata-rata empat tetangganya. Buktikan prinsip maksimum untuk kisi ini dan simpulkan bahwa solusinya tunggal. ¦ (A resistor grid) In a square grid of equal resistors, the voltage of each inner node is the mean of its four neighbours. Prove the maximum principle for this grid and conclude that the solution is unique.
. Ambil simpul dalam dengan tegangan maksimum $M$. Rata-rata empat bilangan $\le M$ sama dengan $M$ hanya kalau keempatnya $M$. Jalan terus ke tetangga sampai pinggir: ada simpul pinggir bernilai $M$ ✓. ¦ Take an inner node with the maximum voltage $M$. The mean of four numbers $\le M$ is $M$ only if all four are $M$. Walk on through neighbours to the edge: some edge node has the value $M$ ✓.
. Selisih dua solusi nol di pinggir dan memenuhi aturan yang sama, jadi maksimum dan minimumnya nol. $\blacksquare$ ¦ The difference of two solutions is zero on the edge and obeys the same rule, so its maximum and minimum are zero. $\blacksquare$
}
{ (Jalan acak) Seekor semut mulai di pusat cakram dan berjalan acak sampai pinggir. Kenapa peluang ia keluar lewat busur sepanjang sudut $\beta$ persis $\frac\beta{2\pi}$, dan berapa peluangnya kalau ia mulai di $r=\frac12$ menghadap tengah busur setengah lingkaran? ¦ (A random walk) An ant starts at the centre of a disc and walks at random until the edge. Why is the chance of leaving through an arc of angle $\beta$ exactly $\frac\beta{2\pi}$, and what is it when the ant starts at $r=\frac12$ facing the middle of a half-circle arc?
. Peluang keluar lewat busur itu, sebagai fungsi titik mulai, sama dengan rata-ratanya di lingkaran kecil mana pun, jadi harmonik. Di pinggir nilainya 1 di busur dan 0 di luarnya. Di pusat: rata-rata pinggir, $\frac\beta{2\pi}$ ✓. ¦ The chance of leaving through the arc, as a function of the starting point, equals its mean over any small circle, so it is harmonic. On the edge it is 1 on the arc and 0 off it. At the centre: the mean of the edge, $\frac\beta{2\pi}$ ✓.
. Yang kedua persis contoh di atas: 0.795. $\blacksquare$ ¦ The second is exactly the example above: 0.795. $\blacksquare$
}
{ (Harnack) $u>0$ harmonik di $|z|<1$. Buktikan $\frac{1-r}{1+r}u(0)\le u(re^{i\theta})\le\frac{1+r}{1-r}u(0)$. ¦ (Harnack) $u>0$ is harmonic for $|z|<1$. Prove $\frac{1-r}{1+r}u(0)\le u(re^{i\theta})\le\frac{1+r}{1-r}u(0)$.
. Penyebut $P_r$ ada di antara $(1-r)^2$ dan $(1+r)^2$, jadi $\frac{1-r}{1+r}\le P_r\le\frac{1+r}{1-r}$ ✓. ¦ The denominator of $P_r$ lies between $(1-r)^2$ and $(1+r)^2$, so $\frac{1-r}{1+r}\le P_r\le\frac{1+r}{1-r}$ ✓.
. Kalikan dengan $u>0$ di pinggir dan ambil rata-ratanya. Rata-rata $u$ di pinggir adalah $u(0)$. (Pakai lingkaran sedikit lebih kecil kalau $u$ nggak kontinu sampai pinggir.) $\blacksquare$ ¦ Multiply by $u>0$ on the edge and take the mean. The mean of $u$ on the edge is $u(0)$. (Use a slightly smaller circle if $u$ is not continuous up to the edge.) $\blacksquare$
}
? Yang mana harmonik? ¦ Which one is harmonic?
+ $x^2-y^2+3xy$
- $x^2+y^2$
- $x^2y$
- $e^{x}\cos2y$
^ $2-2+0=0$.
? $u$ harmonik di cakram, di pinggir $u=3+2\cos\theta$. $u$ di pusat? ¦ $u$ is harmonic on a disc and $u=3+2\cos\theta$ on the edge. $u$ at the centre?
+ 3
- 5
- 1
- 0
^ Rata-rata di pinggir. ¦ The mean over the edge.
? Untuk pinggir yang sama (jari-jari 1), $u$ di $z=\frac12$? ¦ For the same edge (radius 1), $u$ at $z=\frac12$?
+ 4
- 5
- 3.5
- 3
^ $3+2r\cos\theta$.
? $|f|$ terbesar untuk $f=z^2-1$ di $|z|\le2$? ¦ The largest $|f|$ for $f=z^2-1$ on $|z|\le2$?
+ 5
- 3
- 4
- 1
^ Di pinggir, $z=\pm2i$. ¦ On the edge, at $z=\pm2i$.
? Potensial kompleks $F=-2i\operatorname{Log}z$. Ekuipotensialnya? ¦ The complex potential is $F=-2i\operatorname{Log}z$. Its equipotentials?
+ Sinar dari titik asal ¦ Rays from the origin
- Lingkaran di sekitar titik asal ¦ Circles around the origin
- Garis mendatar ¦ Horizontal lines
- Parabola ¦ Parabolas
^ $\operatorname{Re}F=2\theta$.
? Harmonik ke-10 di pinggir cakram berjari-jari 1. Di $r=0.8$ tinggal? ¦ The 10th harmonic on the edge of a disc of radius 1. At $r=0.8$ what is left of it?
+ 11%
- 80%
- 8%
- 1%
^ $0.8^{10}$.
`),
];
