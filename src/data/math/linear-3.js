// Linear algebra 9–12: eigenvalues, Markov, symmetric and Hermitian matrices. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const EIGEN = [
lesson('la-eigen', 'la-nilai-eigen', 'Nilai eigen dan diagonalisasi ¦ Eigenvalues and diagonalisation', 'Arah yang nggak dibelokkan matriks. Di arah itu, matriks cuma sebuah angka. ¦ The directions a matrix does not turn. Along them, a matrix is just a number.', String.raw`
. $Ax=b$ adalah masalah diam. Begitu ada waktu, yang muncul $A^k$ dan $e^{At}$: getaran, filter rekursif, rangkaian orde tinggi. Menghitung $A^{100}$ dengan mengalikan itu putus asa. Cari arah yang dibiarkan lurus oleh $A$: ¦ $Ax=b$ is a problem at rest. Once time enters, $A^k$ and $e^{At}$ appear: vibrations, recursive filters, high-order circuits. Computing $A^{100}$ by multiplying is hopeless. Look for directions that $A$ keeps straight:
= Ax=\lambda x,\ x\ne0\quad\Longleftrightarrow\quad(A-\lambda I)\text{ singular}\quad\Longleftrightarrow\quad\det(A-\lambda I)=0
# Mencari dan memeriksa ¦ Finding and checking
{= Nilai dan vektor eigen dari $A=\begin{bmatrix}4&1\\2&3\end{bmatrix}$. ¦ The eigenvalues and eigenvectors of $A=\begin{bmatrix}4&1\\2&3\end{bmatrix}$.
. $\det(A-\lambda I)=(4-\lambda)(3-\lambda)-2=\lambda^2-7\lambda+10=(\lambda-5)(\lambda-2)$. ¦ $\det(A-\lambda I)=(4-\lambda)(3-\lambda)-2=\lambda^2-7\lambda+10=(\lambda-5)(\lambda-2)$.
. $\lambda=5$: $\begin{bmatrix}-1&1\\2&-2\end{bmatrix}x=0$, $x=(1,1)$. $\lambda=2$: $\begin{bmatrix}2&1\\2&1\end{bmatrix}x=0$, $x=(1,-2)$. ¦ $\lambda=5$: $\begin{bmatrix}-1&1\\2&-2\end{bmatrix}x=0$, $x=(1,1)$. $\lambda=2$: $\begin{bmatrix}2&1\\2&1\end{bmatrix}x=0$, $x=(1,-2)$.
. Cek cepat: jumlah $5+2=7=4+3$, hasil kali $10=\det A$ ✓. ¦ Quick check: sum $5+2=7=4+3$, product $10=\det A$ ✓.
}
{! Jumlah nilai eigen sama dengan trace, dan hasil kalinya sama dengan determinan. ¦ The eigenvalues add up to the trace and multiply to the determinant.
. **Asumsi:** semua $n$ nilai eigen dihitung, termasuk yang kompleks dan yang berulang. ¦ **Assumption:** all $n$ eigenvalues are counted, including complex and repeated ones.
. $p(\lambda)=\det(A-\lambda I)=(\lambda_1-\lambda)(\lambda_2-\lambda)\cdots(\lambda_n-\lambda)$. Isi $\lambda=0$: $\det A=\lambda_1\cdots\lambda_n$. ¦ $p(\lambda)=\det(A-\lambda I)=(\lambda_1-\lambda)(\lambda_2-\lambda)\cdots(\lambda_n-\lambda)$. Put $\lambda=0$: $\det A=\lambda_1\cdots\lambda_n$.
. Koefisien $(-\lambda)^{n-1}$: dari ruas kanan $\sum\lambda_i$. Dari rumus besar determinan, suku yang keluar dari diagonal kehilangan paling sedikit **dua** faktor $\lambda$, jadi hanya $\prod(a_{ii}-\lambda)$ yang menyumbang: $\sum a_{ii}$. $\blacksquare$ ¦ The coefficient of $(-\lambda)^{n-1}$: from the right-hand side $\sum\lambda_i$. In the big formula, a term that leaves the diagonal loses at least **two** factors of $\lambda$, so only $\prod(a_{ii}-\lambda)$ contributes: $\sum a_{ii}$. $\blacksquare$
. **Batas berlakunya:** eliminasi mengubah nilai eigen, jadi nilai eigen **bukan** pivot, walau hasil kalinya sama. Hanya untuk matriks segitiga keduanya sama-sama terbaca di diagonal. ¦ **Where it stops:** elimination changes eigenvalues, so they are **not** the pivots, even though the products agree. Only for triangular matrices do both sit on the diagonal.
}
# Diagonalisasi ¦ Diagonalisation
. Kumpulkan vektor eigen sebagai kolom $S$ dan nilainya di $\Lambda$. $AS=S\Lambda$, dan kalau $S$ punya invers: ¦ Collect the eigenvectors as the columns of $S$ and the values in $\Lambda$. $AS=S\Lambda$, and if $S$ is invertible:
= A=S\Lambda S^{-1},\qquad A^k=S\Lambda^kS^{-1}
{! Vektor eigen dari nilai eigen yang **berbeda** selalu bebas linear. ¦ Eigenvectors of **different** eigenvalues are always independent.
. **Asumsi:** $\lambda_1,\dots,\lambda_k$ semuanya berbeda. ¦ **Assumption:** $\lambda_1,\dots,\lambda_k$ are all different.
. Misalkan ada hubungan $c_1x_1+\dots+c_kx_k=0$. Kalikan dengan $(A-\lambda_2I)(A-\lambda_3I)\cdots(A-\lambda_kI)$. Faktor-faktor ini membunuh $x_2,\dots,x_k$, dan mengalikan $x_1$ dengan angka: ¦ Suppose $c_1x_1+\dots+c_kx_k=0$. Multiply by $(A-\lambda_2I)(A-\lambda_3I)\cdots(A-\lambda_kI)$. These factors kill $x_2,\dots,x_k$ and multiply $x_1$ by a number:
= c_1(\lambda_1-\lambda_2)(\lambda_1-\lambda_3)\cdots(\lambda_1-\lambda_k)\,x_1=0\ \Rightarrow\ c_1=0
. Sama untuk $c$ yang lain. $\blacksquare$ Jadi $n$ nilai eigen berbeda menjamin diagonalisasi. ¦ The same for the other $c$. $\blacksquare$ So $n$ different eigenvalues guarantee diagonalisation.
. **Batas berlakunya:** kalau ada yang berulang, bisa ya bisa nggak. $I$ punya vektor eigen lengkap, $\begin{bmatrix}1&1\\0&1\end{bmatrix}$ cuma punya satu arah. ¦ **Where it stops:** with repeats it may or may not work. $I$ has a full set of eigenvectors, $\begin{bmatrix}1&1\\0&1\end{bmatrix}$ has only one direction.
}
{= Rumus tertutup bilangan Fibonacci. ¦ A closed formula for the Fibonacci numbers.
= \begin{bmatrix}F_{k+1}\\F_k\end{bmatrix}=\begin{bmatrix}1&1\\1&0\end{bmatrix}^k\begin{bmatrix}1\\0\end{bmatrix},\qquad\lambda^2-\lambda-1=0,\quad\lambda=\frac{1\pm\sqrt5}{2}
. Vektor eigennya $(\lambda,1)$. Pecah $(1,0)=\frac{1}{\sqrt5}\bigl((\lambda_1,1)-(\lambda_2,1)\bigr)$, lalu tiap bagian tumbuh sendiri: ¦ The eigenvectors are $(\lambda,1)$. Split $(1,0)=\frac{1}{\sqrt5}\bigl((\lambda_1,1)-(\lambda_2,1)\bigr)$, and each part grows by itself:
= F_k=\frac{1}{\sqrt5}\left[\left(\frac{1+\sqrt5}2\right)^k-\left(\frac{1-\sqrt5}2\right)^k\right]
. Suku kedua selalu di bawah 0.45, jadi $F_k$ adalah bilangan bulat terdekat dari suku pertama. Persamaan beda apa pun (filter IIR juga) punya bentuk ini, dan $\lambda$-nya adalah pole di materi transformasi Z. ¦ The second term is always below 0.45, so $F_k$ is the integer nearest to the first. Any difference equation (IIR filters included) has this form, and its $\lambda$ are the poles of the Z-transform lesson.
}
# Tantangan ¦ Challenges
{ $u_k$ banyaknya deret biner sepanjang $k$ tanpa dua angka 1 bersebelahan **dan** tanpa tiga angka 0 berturut-turut. Tulis matriksnya, dan cari laju pertumbuhannya. ¦ Let $u_k$ count binary strings of length $k$ with no two adjacent 1s **and** no three 0s in a row. Write the matrix, and find the growth rate.
. State: akhiran ‹1›, ‹10›, ‹100›. Dari ‹1› hanya bisa ke ‹10›. Dari ‹10› ke ‹1› atau ‹100›. Dari ‹100› hanya ke ‹1›. ¦ States: ending ‹1›, ‹10›, ‹100›. From ‹1› only to ‹10›. From ‹10› to ‹1› or ‹100›. From ‹100› only to ‹1›.
= A=\begin{bmatrix}0&1&1\\1&0&0\\0&1&0\end{bmatrix},\qquad\det(\lambda I-A)=\lambda^3-\lambda-1
. Akar realnya $\lambda=1.3247$, bilangan plastik. Dua akar lainnya punya besar $\frac{1}{\sqrt{1.3247}}=0.869<1$, jadi $u_k\approx c\cdot1.3247^k$. $\log_2\lambda=0.406$ bit per simbol adalah kapasitas kode ini, dan cara yang sama dipakai untuk kode di CD dan hard disk. ¦ The real root is $\lambda=1.3247$, the plastic number. The other two have size $\frac{1}{\sqrt{1.3247}}=0.869<1$, so $u_k\approx c\cdot1.3247^k$. $\log_2\lambda=0.406$ bits per symbol is the capacity of this code, and codes for CDs and hard disks are analysed the same way.
}
{ Buktikan $AB$ dan $BA$ punya nilai eigen bukan nol yang sama, walau $A$ berukuran $m\times n$ dan $B$ berukuran $n\times m$. ¦ Prove that $AB$ and $BA$ have the same nonzero eigenvalues, even when $A$ is $m\times n$ and $B$ is $n\times m$.
. $ABx=\lambda x$ dengan $\lambda\ne0$. Kalikan dengan $B$: $BA(Bx)=\lambda(Bx)$. Dan $Bx\ne0$, karena kalau nol maka $\lambda x=ABx=0$. Jadi $Bx$ vektor eigen $BA$. Peran $A$ dan $B$ simetris. $\blacksquare$ ¦ $ABx=\lambda x$ with $\lambda\ne0$. Multiply by $B$: $BA(Bx)=\lambda(Bx)$. And $Bx\ne0$, for otherwise $\lambda x=ABx=0$. So $Bx$ is an eigenvector of $BA$. The roles are symmetric. $\blacksquare$
. Pakai: nilai eigen matriks $1000\times1000$ $uv^T$ adalah nilai eigen matriks $1\times1$ $v^Tu$, ditambah 999 angka nol. ¦ A use: the eigenvalues of the $1000\times1000$ matrix $uv^T$ are that of the $1\times1$ matrix $v^Tu$, plus 999 zeros.
}
{ Buktikan nggak ada matriks $A,B$ yang memenuhi $AB-BA=I$. Tapi di mekanika kuantum $xp-px=i\hbar$. Di mana buktinya bocor? ¦ Prove that no matrices satisfy $AB-BA=I$. Yet in quantum mechanics $xp-px=i\hbar$. Where does the proof leak?
. $\operatorname{trace}(AB)=\sum_{ij}a_{ij}b_{ji}=\operatorname{trace}(BA)$, jadi trace ruas kiri 0, sedangkan $\operatorname{trace}I=n$. $\blacksquare$ ¦ $\operatorname{trace}(AB)=\sum_{ij}a_{ij}b_{ji}=\operatorname{trace}(BA)$, so the left side has trace 0, while $\operatorname{trace}I=n$. $\blacksquare$
. Di ruang berdimensi tak hingga, trace bisa nggak ada (jumlahnya divergen), jadi buktinya nggak jalan. Kesimpulan yang mengagumkan: posisi dan momentum **nggak mungkin** diwakili matriks berhingga. Ruang keadaan kuantum sebuah partikel harus berdimensi tak hingga. ¦ In infinite dimensions the trace may not exist (the sum diverges), so the proof fails. A striking conclusion: position and momentum **cannot** be represented by finite matrices. The state space of a quantum particle has to be infinite-dimensional.
}
? $A$ punya nilai eigen 2 dan $-3$. Nilai eigen $A^2+I$? ¦ $A$ has eigenvalues 2 and $-3$. The eigenvalues of $A^2+I$?
+ 5 dan 10 ¦ 5 and 10
- 4 dan 9 ¦ 4 and 9
- 3 dan $-2$ ¦ 3 and $-2$
- 5 dan $-8$ ¦ 5 and $-8$
^ Vektor eigennya sama: $\lambda^2+1$. ¦ The eigenvectors are the same: $\lambda^2+1$.
? Nilai eigen matriks proyeksi? ¦ The eigenvalues of a projection matrix?
+ Hanya 0 dan 1 ¦ Only 0 and 1
- Hanya 1 ¦ Only 1
- $\pm1$
- Antara 0 dan 1 ¦ Between 0 and 1
^ $P^2=P$ memaksa $\lambda^2=\lambda$. ¦ $P^2=P$ forces $\lambda^2=\lambda$.
? Satu nilai eigen $A$ adalah 0. Artinya? ¦ One eigenvalue of $A$ is 0. That means?
+ $A$ singular ¦ $A$ is singular
- $A=0$
- $A$ nggak bisa didiagonalkan ¦ $A$ cannot be diagonalised
- Vektor eigennya nol ¦ The eigenvector is zero
^ $Ax=0$ dengan $x\ne0$. ¦ $Ax=0$ with $x\ne0$.
? Putaran 90° di bidang punya nilai eigen? ¦ A 90° rotation of the plane has eigenvalues?
+ $\pm j$
- $\pm1$
- 0 dan 1 ¦ 0 and 1
- Nggak ada sama sekali ¦ None at all
^ Nggak ada arah real yang tetap lurus, tapi trace 0 dan determinan 1 memberi $\lambda^2=-1$. ¦ No real direction stays straight, but trace 0 and determinant 1 give $\lambda^2=-1$.
? Kapan $A^k\to0$? ¦ When does $A^k\to0$?
+ Semua $|\lambda|<1$ ¦ All $|\lambda|<1$
- Semua $\lambda<0$ ¦ All $\lambda<0$
- $|\det A|<1$
- Semua isi $A$ di bawah 1 ¦ All entries of $A$ below 1
^ $\begin{bmatrix}2&0\\0&0.1\end{bmatrix}$ punya determinan 0.2 tapi tetap meledak. ¦ $\begin{bmatrix}2&0\\0&0.1\end{bmatrix}$ has determinant 0.2 and still explodes.
? $A$ dan $A^T$ punya yang sama? ¦ $A$ and $A^T$ share?
+ Nilai eigen, tapi biasanya bukan vektor eigen ¦ Eigenvalues, but usually not eigenvectors
- Vektor eigen, tapi bukan nilai eigen ¦ Eigenvectors, but not eigenvalues
- Keduanya ¦ Both
- Nggak satu pun ¦ Neither
^ $\det(A-\lambda I)=\det(A^T-\lambda I)$.
`),

lesson('la-markov', 'la-nilai-eigen', 'Markov dan persamaan diferensial ¦ Markov matrices and differential equations', 'Dua jenis waktu, satu gagasan: tiap vektor eigen berjalan sendiri. ¦ Two kinds of time, one idea: every eigenvector travels alone.', String.raw`
. Waktu yang melompat memberi $u_{k+1}=Au_k$. Waktu yang mengalir memberi $\frac{du}{dt}=Au$. Pecah $u_0$ jadi campuran vektor eigen, dan keduanya selesai: ¦ Time that jumps gives $u_{k+1}=Au_k$. Time that flows gives $\frac{du}{dt}=Au$. Split $u_0$ into eigenvectors, and both are solved:
= u_k=\sum c_i\lambda_i^k\,x_i,\qquad u(t)=\sum c_ie^{\lambda_it}\,x_i
| | $u_{k+1}=Au_k$ | $u'=Au$
| Menuju nol ¦ Goes to zero | $|\lambda|<1$ | $\mathrm{Re}\,\lambda<0$
| Keadaan tunak ¦ Steady state | $\lambda=1$ | $\lambda=0$
| Meledak ¦ Blows up | $|\lambda|>1$ | $\mathrm{Re}\,\lambda>0$
# Matriks Markov ¦ Markov matrices
. Isinya peluang: semua $\ge0$ dan tiap kolom berjumlah 1. $a_{ij}$ adalah peluang pindah **dari** $j$ **ke** $i$. ¦ Its entries are probabilities: all $\ge0$, and every column sums to 1. $a_{ij}$ is the chance of moving **from** $j$ **to** $i$.
{! Matriks Markov selalu punya nilai eigen 1, dan semua nilai eigen lainnya memenuhi $|\lambda|\le1$. ¦ A Markov matrix always has eigenvalue 1, and every other eigenvalue satisfies $|\lambda|\le1$.
. **Asumsi:** isi $\ge0$, kolom berjumlah 1. ¦ **Assumption:** entries $\ge0$, columns summing to 1.
. Kolom berjumlah 1 berarti $A^T\mathbf1=\mathbf1$. Jadi 1 nilai eigen $A^T$, dan karena $A$ dan $A^T$ punya nilai eigen yang sama, juga nilai eigen $A$. ¦ Columns summing to 1 means $A^T\mathbf1=\mathbf1$. So 1 is an eigenvalue of $A^T$, and since $A$ and $A^T$ share eigenvalues, of $A$ too.
. Misalkan $Ax=\lambda x$. Jumlahkan nilai mutlaknya: ¦ Let $Ax=\lambda x$. Add up absolute values:
= |\lambda|\sum_i|x_i|=\sum_i\Bigl|\sum_ja_{ij}x_j\Bigr|\le\sum_j\Bigl(\sum_ia_{ij}\Bigr)|x_j|=\sum_j|x_j|\quad\blacksquare
. **Batas berlakunya:** $u_k$ pasti menuju keadaan tunak hanya kalau 1 satu-satunya nilai eigen dengan besar 1. Cukup: semua isi $A$ (atau suatu $A^m$) positif. Contoh gagal: $\begin{bmatrix}0&1\\1&0\end{bmatrix}$ berganti-ganti selamanya, karena $\lambda=-1$. ¦ **Where it stops:** $u_k$ is sure to settle only if 1 is the only eigenvalue of size 1. It is enough that all entries of $A$ (or of some $A^m$) are positive. A failure: $\begin{bmatrix}0&1\\1&0\end{bmatrix}$ alternates for ever, because $\lambda=-1$.
}
{= Sebuah mesin: dari baik (G) tiap hari 10% jadi aus (D). Dari aus, 30% jadi rusak (B). Dari rusak, 50% selesai diperbaiki. Berapa persen waktu ia rusak, dan seberapa cepat tebakan itu berlaku? ¦ A machine: from good (G), 10% a day become worn (D). From worn, 30% break (B). From broken, 50% get repaired. What share of the time is it broken, and how soon is that number valid?
= A=\begin{bmatrix}0.9&0&0.5\\0.1&0.7&0\\0&0.3&0.5\end{bmatrix}
. Di keadaan tunak arus keliling seimbang: $0.1G=0.3D=0.5B$, jadi $G:D:B=15:5:3$. Rusak $\frac3{23}=13.0\%$. ¦ In the steady state the flow around the loop balances: $0.1G=0.3D=0.5B$, so $G:D:B=15:5:3$. Broken: $\frac3{23}=13.0\%$.
. Dua nilai eigen lainnya: jumlahnya $2.1-1=1.1$, hasil kalinya $\det A=0.33$. $\lambda=0.55\pm0.166j$ dengan besar $\sqrt{0.33}=0.574$. Pengaruh awalnya turun di bawah 1% setelah $0.574^k<0.01$, yaitu 9 hari. ¦ The other two eigenvalues: their sum is $2.1-1=1.1$, their product $\det A=0.33$. $\lambda=0.55\pm0.166j$, of size $\sqrt{0.33}=0.574$. The starting point's influence drops below 1% once $0.574^k<0.01$, i.e. after 9 days.
}
& la-mesin Mesin mulai dari keadaan baik. Geser peluang perbaikannya, dan lihat keadaan tunak serta kecepatannya berubah. ¦ The machine starts out good. Move the repair chance and watch the steady state and the speed change.
# Eksponensial matriks ¦ The matrix exponential
. Supaya $u(t)=e^{At}u(0)$ berlaku untuk **semua** $A$, definisikan lewat deretnya: ¦ To make $u(t)=e^{At}u(0)$ hold for **every** $A$, define it by its series:
= e^{At}=I+At+\frac{(At)^2}{2!}+\frac{(At)^3}{3!}+\cdots
{! $\frac{d}{dt}e^{At}=Ae^{At}$, dan kalau $A=S\Lambda S^{-1}$ maka $e^{At}=Se^{\Lambda t}S^{-1}$. ¦ $\frac{d}{dt}e^{At}=Ae^{At}$, and if $A=S\Lambda S^{-1}$ then $e^{At}=Se^{\Lambda t}S^{-1}$.
. **Asumsi:** $A$ persegi. Deretnya konvergen untuk semua $A$ dan $t$, karena isi $A^k$ paling besar $(nM)^k$ (dengan $M$ isi terbesar) sedangkan pembaginya $k!$. ¦ **Assumption:** $A$ is square. The series converges for all $A$ and $t$, since entries of $A^k$ are at most $(nM)^k$ (with $M$ the largest entry) while the divisor is $k!$.
. Turunkan suku demi suku: $\frac{d}{dt}\frac{A^kt^k}{k!}=A\,\frac{A^{k-1}t^{k-1}}{(k-1)!}$. Jumlahnya $Ae^{At}$. ¦ Differentiate term by term: $\frac{d}{dt}\frac{A^kt^k}{k!}=A\,\frac{A^{k-1}t^{k-1}}{(k-1)!}$. The sum is $Ae^{At}$.
. $A^k=S\Lambda^kS^{-1}$ di tiap suku, dan $S$ bisa dikeluarkan ke kiri dan kanan. $\blacksquare$ ¦ $A^k=S\Lambda^kS^{-1}$ in every term, and $S$ factors out on both sides. $\blacksquare$
. **Batas berlakunya:** $e^{A+B}=e^Ae^B$ **hanya** kalau $AB=BA$. Selisihnya adalah sumber banyak hal menarik di kuantum. ¦ **Where it stops:** $e^{A+B}=e^Ae^B$ **only** if $AB=BA$. The difference is where much of the interest in quantum mechanics comes from.
}
{= Dua kapasitor 1 F saling terhubung lewat 1 Ω, dan masing-masing ke tanah lewat 1 Ω. Mula-mula 2 V dan 0 V. Berapa tegangan masing-masing setelah 1 s? ¦ Two 1 F capacitors are joined by 1 Ω, and each goes to ground through 1 Ω. They start at 2 V and 0 V. What are the voltages after 1 s?
= \frac{du}{dt}=\begin{bmatrix}-2&1\\1&-2\end{bmatrix}u,\qquad\lambda=-1:\ (1,1),\quad\lambda=-3:\ (1,-1)
. $u(0)=(2,0)=(1,1)+(1,-1)$, jadi $u(t)=e^{-t}(1,1)+e^{-3t}(1,-1)$. Di 1 s: $0.418$ V dan $0.318$ V. ¦ $u(0)=(2,0)=(1,1)+(1,-1)$, so $u(t)=e^{-t}(1,1)+e^{-3t}(1,-1)$. At 1 s: $0.418$ V and $0.318$ V.
. Bacaan fisiknya: **rata-ratanya** bocor pelan ke tanah, **selisihnya** habis tiga kali lebih cepat. Mode genap dan ganjil, tanpa aljabar tambahan. ¦ The physical reading: the **average** leaks slowly to ground, the **difference** dies three times faster. Even and odd modes, with no extra algebra.
}
# Tantangan ¦ Challenges
{ Mesin cari: halaman yang ditautkan halaman penting jadi penting. Buat itu jadi masalah nilai eigen, dan jelaskan kenapa Google menambahkan "15% lompat ke halaman acak". ¦ A search engine: a page linked from important pages is important. Turn that into an eigenvalue problem, and explain why Google added "15% jump to a random page".
. Orang acak mengeklik satu tautan dengan peluang sama. Matriks tautannya $L$ Markov, dan pentingnya halaman adalah keadaan tunaknya: $Lx=x$. ¦ A random surfer clicks each link with equal chance. The link matrix $L$ is Markov, and importance is its steady state: $Lx=x$.
. Tanpa lompatan bisa ada kelompok halaman tertutup (beberapa keadaan tunak) atau siklus ($|\lambda|=1$). $G=0.85L+\frac{0.15}n\mathbf1\mathbf1^T$ punya semua isi positif, jadi keadaan tunaknya tunggal. ¦ Without jumps there may be closed groups of pages (several steady states) or cycles ($|\lambda|=1$). $G=0.85L+\frac{0.15}n\mathbf1\mathbf1^T$ has only positive entries, so its steady state is unique.
. Bonusnya: nilai eigen lain dari $G$ paling besar 0.85. Untuk vektor eigen $y$ dengan $\lambda\ne1$, $\mathbf1^Ty=\mathbf1^TGy=\lambda\mathbf1^Ty$ memaksa $\mathbf1^Ty=0$, jadi $Gy=0.85Ly$. Galatnya turun 15% tiap perkalian: 50 kali untuk $3\times10^{-4}$, berapa pun jumlah halamannya. ¦ A bonus: the other eigenvalues of $G$ are at most 0.85. For an eigenvector $y$ with $\lambda\ne1$, $\mathbf1^Ty=\mathbf1^TGy=\lambda\mathbf1^Ty$ forces $\mathbf1^Ty=0$, so $Gy=0.85Ly$. The error falls by 15% per multiplication: 50 of them for $3\times10^{-4}$, however many pages there are.
}
{ Kalau $A^T=-A$, buktikan $e^{At}$ ortogonal. Hitung untuk $A=\begin{bmatrix}0&-1\\1&0\end{bmatrix}$. Rangkaian apa yang begini? ¦ If $A^T=-A$, prove that $e^{At}$ is orthogonal. Compute it for $A=\begin{bmatrix}0&-1\\1&0\end{bmatrix}$. Which circuit is like this?
. $(e^{At})^T=e^{A^Tt}=e^{-At}=(e^{At})^{-1}$. $\blacksquare$ (Dipakai: $A$ dan $-A$ bertukar.) ¦ $(e^{At})^T=e^{A^Tt}=e^{-At}=(e^{At})^{-1}$. $\blacksquare$ (Used: $A$ and $-A$ commute.)
. $A^2=-I$, jadi deretnya terbelah jadi kosinus dan sinus: $e^{At}=\cos t\,I+\sin t\,A$, putaran sebesar $t$. ¦ $A^2=-I$, so the series splits into cosine and sine: $e^{At}=\cos t\,I+\sin t\,A$, a rotation by $t$.
. Panjang $\lVert u\rVert$ tetap: energi kekal. Itu rangkaian LC tanpa rugi, dengan $u=(\sqrt C\,v,\sqrt L\,i)$. Versi kompleksnya adalah persamaan Schrödinger. ¦ The length $\lVert u\rVert$ stays fixed: energy is conserved. It is a lossless LC circuit with $u=(\sqrt C\,v,\sqrt L\,i)$. The complex version is the Schrödinger equation.
}
{ Dari keadaan baik, berapa hari rata-rata sampai mesin di contoh pertama kali rusak? Buat rumus umumnya dengan matriks. ¦ From good, how many days on average until the example machine first breaks? Give a general matrix formula.
. Buang state rusak. Sisanya $T=\begin{bmatrix}0.9&0\\0.1&0.7\end{bmatrix}$ mencatat peluang **belum** rusak. Lama rata-rata di tiap state adalah $\sum_{k\ge0}T^ke_1=(I-T)^{-1}e_1$. ¦ Delete the broken state. What is left, $T=\begin{bmatrix}0.9&0\\0.1&0.7\end{bmatrix}$, tracks the chance of **not yet** being broken. The mean time in each state is $\sum_{k\ge0}T^ke_1=(I-T)^{-1}e_1$.
= (I-T)^{-1}\begin{bmatrix}1\\0\end{bmatrix}=\begin{bmatrix}10\\3.33\end{bmatrix}\ \Rightarrow\ 13.3
. Sepuluh hari baik, 3.3 hari aus. Deret geometri matriks konvergen karena nilai eigen $T$ (0.9 dan 0.7) di bawah 1. ¦ Ten days good, 3.3 days worn. The matrix geometric series converges because the eigenvalues of $T$ (0.9 and 0.7) are below 1.
}
? $u'=Au$ dengan $\lambda=-1\pm2j$. $u$? ¦ $u'=Au$ with $\lambda=-1\pm2j$. Then $u$?
+ Berosilasi sambil meluruh ¦ Oscillates while decaying
- Meluruh tanpa osilasi ¦ Decays without oscillating
- Berosilasi selamanya ¦ Oscillates for ever
- Meledak ¦ Blows up
^ $e^{-t}$ kali $\cos2t$ dan $\sin2t$. ¦ $e^{-t}$ times $\cos2t$ and $\sin2t$.
? Keadaan tunak $\begin{bmatrix}0.8&0.3\\0.2&0.7\end{bmatrix}$? ¦ The steady state of $\begin{bmatrix}0.8&0.3\\0.2&0.7\end{bmatrix}$?
+ $(0.6,0.4)$
- $(0.5,0.5)$
- $(0.8,0.2)$
- $(0.4,0.6)$
^ $0.2x=0.3y$.
? Matriks Markov $2\times2$ dengan trace 1.3. Nilai eigen keduanya? ¦ A $2\times2$ Markov matrix with trace 1.3. Its second eigenvalue?
+ 0.3
- 1.3
- $-0.3$
- 0.7
^ Yang pertama pasti 1. ¦ The first is always 1.
? $\det(e^{A})$?
+ $e^{\operatorname{trace}A}$
- $e^{\det A}$
- $1$
- $\det A$
^ Hasil kali $e^{\lambda_i}$ adalah $e^{\sum\lambda_i}$. Jadi $e^A$ selalu punya invers. ¦ The product of the $e^{\lambda_i}$ is $e^{\sum\lambda_i}$. So $e^A$ is always invertible.
? Berapa cepat rantai Markov lupa keadaan awalnya? Ditentukan oleh? ¦ How fast does a Markov chain forget its start? It is set by?
+ Besar nilai eigen terbesar kedua ¦ The size of the second-largest eigenvalue
- Nilai eigen terkecil ¦ The smallest eigenvalue
- Jumlah state ¦ The number of states
- Determinannya ¦ Its determinant
^ Suku $\lambda_2^k$ yang paling lama bertahan. ¦ The term $\lambda_2^k$ survives longest.
? $e^{At}e^{-At}$?
+ $I$, selalu ¦ $I$, always
- $I$, hanya kalau $A$ bisa didiagonalkan ¦ $I$, only if $A$ can be diagonalised
- $e^{A^2t^2}$
- $2I$
^ $A$ bertukar dengan $-A$. ¦ $A$ commutes with $-A$.
`),

lesson('la-simetris', 'la-nilai-eigen', 'Matriks simetris dan definit positif ¦ Symmetric and positive definite matrices', 'Matriks terbaik di dunia: nilai eigennya real, vektor eigennya tegak lurus, dan ia mengukur energi. ¦ The best matrices there are: real eigenvalues, perpendicular eigenvectors, and they measure energy.', String.raw`
. Matriks konduktansi, kekakuan, kovarians, dan Hessian semuanya simetris. Alasannya sama: aksi ke $j$ dari $i$ sama dengan aksi ke $i$ dari $j$. Hadiahnya besar. ¦ Conductance, stiffness, covariance and Hessian matrices are all symmetric. The reason is shared: the effect on $j$ from $i$ equals the effect on $i$ from $j$. The reward is large.
# Teorema spektral ¦ The spectral theorem
{! Matriks real simetris punya nilai eigen real dan basis vektor eigen yang ortonormal: $A=Q\Lambda Q^T$. ¦ A real symmetric matrix has real eigenvalues and an orthonormal basis of eigenvectors: $A=Q\Lambda Q^T$.
. **Asumsi:** $A$ real, $A^T=A$. Nilai eigennya boleh berulang. ¦ **Assumption:** $A$ real, $A^T=A$. Repeated eigenvalues are allowed.
. **Real.** Misalkan $Ax=\lambda x$, mungkin kompleks. $\bar x^TAx=\lambda\,\bar x^Tx$. Konjugat-transpos ruas kiri adalah dirinya sendiri (karena $A^T=A$ dan real), jadi ia real. $\bar x^Tx>0$ juga real, maka $\lambda$ real. ¦ **Real.** Let $Ax=\lambda x$, possibly complex. $\bar x^TAx=\lambda\,\bar x^Tx$. The left side equals its own conjugate transpose (as $A^T=A$ is real), so it is real. $\bar x^Tx>0$ is real too, hence $\lambda$ is real.
. **Ortonormal.** Induksi pada ukuran. Ambil satu vektor eigen $q_1$ dengan panjang 1. Kalau $y\perp q_1$, maka $q_1^TAy=(Aq_1)^Ty=\lambda_1q_1^Ty=0$: $A$ mengirim ruang yang tegak lurus $q_1$ ke dirinya sendiri. Di ruang itu, yang dimensinya $n-1$, $A$ tetap simetris. Ulangi. $\blacksquare$ ¦ **Orthonormal.** Induct on the size. Take one eigenvector $q_1$ of length 1. If $y\perp q_1$ then $q_1^TAy=(Aq_1)^Ty=\lambda_1q_1^Ty=0$: $A$ maps the space perpendicular to $q_1$ into itself. There, in dimension $n-1$, $A$ is still symmetric. Repeat. $\blacksquare$
. **Batas berlakunya:** matriks yang nggak simetris bisa punya nilai eigen kompleks, vektor eigen miring, atau kurang vektor eigen. ¦ **Where it stops:** non-symmetric matrices can have complex eigenvalues, slanted eigenvectors, or too few of them.
}
= A=\lambda_1q_1q_1^T+\lambda_2q_2q_2^T+\dots+\lambda_nq_nq_n^T
. Jadi matriks simetris adalah jumlah proyeksi tegak lurus yang ditimbang. ¦ So a symmetric matrix is a weighted sum of perpendicular projections.
# Definit positif ¦ Positive definite
. $x^TAx$ adalah **bentuk kuadrat**: energi pegas, daya di resistor, varians. Kalau selalu positif untuk $x\ne0$, $A$ disebut **definit positif**. ¦ $x^TAx$ is a **quadratic form**: spring energy, power in resistors, variance. If it is positive for every $x\ne0$, $A$ is called **positive definite**.
{! Untuk $A$ simetris, lima pernyataan ini setara: (1) $x^TAx>0$ untuk semua $x\ne0$. (2) Semua $\lambda>0$. (3) Semua determinan kiri-atas positif. (4) Semua pivot positif (tanpa tukar baris). (5) $A=R^TR$ dengan kolom $R$ bebas linear. ¦ For symmetric $A$ these five are equivalent: (1) $x^TAx>0$ for all $x\ne0$. (2) All $\lambda>0$. (3) All upper-left determinants positive. (4) All pivots positive (without row swaps). (5) $A=R^TR$ with independent columns in $R$.
. **Asumsi:** $A$ real simetris. ¦ **Assumption:** $A$ is real symmetric.
. (1)⇒(2): isi $x$ dengan vektor eigen: $\lambda\lVert x\rVert^2>0$. (2)⇒(1): $x^TAx=\sum\lambda_i(q_i^Tx)^2>0$. ¦ (1)⇒(2): put an eigenvector for $x$: $\lambda\lVert x\rVert^2>0$. (2)⇒(1): $x^TAx=\sum\lambda_i(q_i^Tx)^2>0$.
. (1)⇒(3): ambil $x$ yang nol setelah posisi $k$. Maka blok kiri-atas $A_k$ juga memenuhi (1), jadi semua nilai eigennya positif dan $\det A_k>0$. (3)⇒(4): pivot ke-$k$ adalah $\frac{\det A_k}{\det A_{k-1}}$. ¦ (1)⇒(3): take $x$ zero beyond position $k$. Then the upper-left block $A_k$ satisfies (1) too, so its eigenvalues are positive and $\det A_k>0$. (3)⇒(4): the $k$th pivot is $\frac{\det A_k}{\det A_{k-1}}$.
. (4)⇒(5): $A=LDL^T=(\sqrt DL^T)^T(\sqrt DL^T)$, yaitu faktorisasi **Cholesky**. (5)⇒(1): $x^TR^TRx=\lVert Rx\rVert^2>0$. $\blacksquare$ ¦ (4)⇒(5): $A=LDL^T=(\sqrt DL^T)^T(\sqrt DL^T)$, the **Cholesky** factorisation. (5)⇒(1): $x^TR^TRx=\lVert Rx\rVert^2>0$. $\blacksquare$
. **Batas berlakunya:** semua **isi** positif nggak cukup: $\begin{bmatrix}1&2\\2&1\end{bmatrix}$ punya $\lambda=-1$. Untuk semidefinit ($\ge0$), tes (3) harus memeriksa semua minor utama, bukan yang kiri-atas saja. ¦ **Where it stops:** positive **entries** are not enough: $\begin{bmatrix}1&2\\2&1\end{bmatrix}$ has $\lambda=-1$. For semidefinite ($\ge0$), test (3) must check all principal minors, not just the upper-left ones.
}
{= Gambar $5x^2+8xy+5y^2=1$, dan hitung luasnya. ¦ Sketch $5x^2+8xy+5y^2=1$, and find its area.
. $A=\begin{bmatrix}5&4\\4&5\end{bmatrix}$: $\lambda=9$ searah $(1,1)$ dan $\lambda=1$ searah $(1,-1)$. Di sumbu yang diputar 45°: $9X^2+Y^2=1$. ¦ $A=\begin{bmatrix}5&4\\4&5\end{bmatrix}$: $\lambda=9$ along $(1,1)$ and $\lambda=1$ along $(1,-1)$. In axes turned by 45°: $9X^2+Y^2=1$.
. Setengah sumbunya $\frac1{\sqrt\lambda}$: $\frac13$ dan $1$. Luasnya $\frac\pi{\sqrt{\det A}}=\frac\pi3$. Nilai eigen **besar** berarti sumbu **pendek**: arah yang mahal energinya. ¦ The half-axes are $\frac1{\sqrt\lambda}$: $\frac13$ and $1$. The area is $\frac\pi{\sqrt{\det A}}=\frac\pi3$. A **large** eigenvalue means a **short** axis: a direction that costs a lot of energy.
}
# Minimum dan getaran ¦ Minima and vibrations
. Kalau $A$ definit positif, $f(x)=\frac12x^TAx-b^Tx$ punya tepat satu minimum, yaitu solusi $Ax=b$: ¦ If $A$ is positive definite, $f(x)=\frac12x^TAx-b^Tx$ has exactly one minimum, the solution of $Ax=b$:
= f(x)=\tfrac12(x-x^*)^TA(x-x^*)-\tfrac12b^TA^{-1}b,\qquad Ax^*=b
. Jaringan resistor mencari sendiri distribusi tegangan dengan daya buang paling kecil. Persamaan simpul dan prinsip minimum adalah hal yang sama. ¦ A resistor network finds by itself the voltages of least dissipation. Nodal equations and a minimum principle are the same thing.
{= Tiga massa 1 kg dihubungkan empat pegas 100 N/m di antara dua dinding. Frekuensi terendahnya? ¦ Three 1 kg masses joined by four 100 N/m springs between two walls. The lowest frequency?
. $\ddot u=-100K_3u$, dengan $K_3$ punya nilai eigen $2-\sqrt2,\ 2,\ 2+\sqrt2$. $\omega=10\sqrt{2-\sqrt2}=7.65$ rad/s, dengan bentuk $(1,\sqrt2,1)$: semua bergerak searah, yang tengah paling jauh. ¦ $\ddot u=-100K_3u$, where $K_3$ has eigenvalues $2-\sqrt2,\ 2,\ 2+\sqrt2$. $\omega=10\sqrt{2-\sqrt2}=7.65$ rad/s, with shape $(1,\sqrt2,1)$: all move together, the middle one furthest.
. Umum: $\lambda_k=2-2\cos\frac{k\pi}{n+1}$, dengan vektor eigen $\sin\frac{jk\pi}{n+1}$. Untuk $n$ besar jadi senar gitar. ¦ In general: $\lambda_k=2-2\cos\frac{k\pi}{n+1}$, with eigenvectors $\sin\frac{jk\pi}{n+1}$. For large $n$ it becomes a guitar string.
}
# Tantangan ¦ Challenges
{ Buktikan prinsip Rayleigh: $\max_{x\ne0}\frac{x^TAx}{x^Tx}=\lambda_{\max}$. Lalu buktikan nilai eigen terbesar naik (atau tetap) kalau sebuah matriks semidefinit positif ditambahkan. ¦ Prove Rayleigh's principle: $\max_{x\ne0}\frac{x^TAx}{x^Tx}=\lambda_{\max}$. Then prove that the largest eigenvalue rises (or stays) when a positive semidefinite matrix is added.
. Tulis $y=Q^Tx$. Rasionya $\frac{\sum\lambda_iy_i^2}{\sum y_i^2}$, rata-rata tertimbang dari $\lambda_i$. Paling besar $\lambda_{\max}$, tercapai di vektor eigennya. $\blacksquare$ ¦ Write $y=Q^Tx$. The ratio is $\frac{\sum\lambda_iy_i^2}{\sum y_i^2}$, a weighted mean of the $\lambda_i$. It is at most $\lambda_{\max}$, reached at its eigenvector. $\blacksquare$
. Isi $x$ dengan vektor eigen teratas dari $A$: $\lambda_{\max}(A+B)\ge\frac{x^T(A+B)x}{x^Tx}\ge\lambda_{\max}(A)$. $\blacksquare$ Fisiknya: menambah pegas ke struktur nggak pernah menurunkan frekuensinya. Untuk pendekatan energi keadaan dasar di kuantum, versi minimumnya disebut prinsip variasi. ¦ Put the top eigenvector of $A$ for $x$: $\lambda_{\max}(A+B)\ge\frac{x^T(A+B)x}{x^Tx}\ge\lambda_{\max}(A)$. $\blacksquare$ In physics: adding a spring to a structure never lowers its frequencies. The minimum version, used to estimate ground-state energies in quantum mechanics, is the variational principle.
}
{ Olimpiade: cari semua matriks real $A$ berukuran $n\times n$ yang semua nilai eigennya real dan memenuhi $A+A^k=A^T$ untuk suatu $k\ge n$. ¦ Olympiad: find all real $n\times n$ matrices $A$ with only real eigenvalues that satisfy $A+A^k=A^T$ for some $k\ge n$.
. Sumber: [IMC 2022, soal 2](https://www.imc-math.org.uk/imc2022/imc2022day1questions.pdf), ditulis ulang. ¦ Source: [IMC 2022, problem 2](https://www.imc-math.org.uk/imc2022/imc2022day1questions.pdf), rewritten.
. Transposkan: $A^T+(A^T)^k=A$. Jumlahkan dengan yang asli: $A^k+(A^T)^k=0$. ¦ Transpose: $A^T+(A^T)^k=A$. Add the original: $A^k+(A^T)^k=0$.
. $A^T=A+A^k$ adalah polinom dari $A$, jadi $A$ dan $A^T$ bertukar: $A$ **normal**. Matriks normal bisa didiagonalkan dengan basis ortonormal (materi berikutnya), dan kalau nilai eigennya real semua, ia simetris. ¦ $A^T=A+A^k$ is a polynomial in $A$, so $A$ and $A^T$ commute: $A$ is **normal**. Normal matrices have an orthonormal eigenbasis (next lesson), and if all eigenvalues are real, such a matrix is symmetric.
. Jadi $A=A^T$, maka $A^k=0$, semua nilai eigennya 0, dan $A=Q0Q^T=0$. Hanya matriks nol. $\blacksquare$ ¦ So $A=A^T$, hence $A^k=0$, all eigenvalues are 0, and $A=Q0Q^T=0$. Only the zero matrix. $\blacksquare$
}
{ Untuk $c$ mana $\begin{bmatrix}1&c&c\\c&1&c\\c&c&1\end{bmatrix}$ definit positif? Apa artinya untuk tiga variabel acak yang saling berkorelasi $c$? ¦ For which $c$ is $\begin{bmatrix}1&c&c\\c&1&c\\c&c&1\end{bmatrix}$ positive definite? What does it mean for three random variables with mutual correlation $c$?
. Matriksnya $(1-c)I+c\mathbf1\mathbf1^T$: nilai eigen $1+2c$ sekali dan $1-c$ dua kali. Syaratnya $-\frac12<c<1$. ¦ The matrix is $(1-c)I+c\mathbf1\mathbf1^T$: eigenvalue $1+2c$ once and $1-c$ twice. The condition is $-\frac12<c<1$.
. Matriks korelasi harus semidefinit positif, karena $x^TCx$ adalah varians. Jadi tiga besaran nggak bisa semuanya saling berlawanan kuat: paling jauh $-\frac12$. Untuk $n$ besaran batasnya $-\frac{1}{n-1}$. ¦ A correlation matrix must be positive semidefinite, because $x^TCx$ is a variance. So three quantities cannot all strongly oppose each other: $-\frac12$ at most. For $n$ quantities the limit is $-\frac{1}{n-1}$.
}
? $A$ simetris dengan $\lambda=1,4$ dan $q_1\perp q_2$. $x=2q_1+q_2$. $x^TAx$? ¦ $A$ is symmetric with $\lambda=1,4$ and $q_1\perp q_2$. $x=2q_1+q_2$. $x^TAx$?
+ 8
- 6
- 9
- 25
^ $1\cdot4+4\cdot1$.
? $\begin{bmatrix}2&3\\3&b\end{bmatrix}$ definit positif untuk? ¦ $\begin{bmatrix}2&3\\3&b\end{bmatrix}$ is positive definite for?
+ $b>4.5$
- $b>0$
- $b>3$
- $b>9$
^ $2b-9>0$.
? $A$ dan $B$ definit positif. $A+B$? ¦ $A$ and $B$ are positive definite. $A+B$?
+ Definit positif ¦ Positive definite
- Belum tentu ¦ Not necessarily
- Singular
- Definit positif hanya kalau $AB=BA$ ¦ Positive definite only if $AB=BA$
^ $x^TAx+x^TBx>0$. Hasil kalinya $AB$ yang belum tentu simetris. ¦ $x^TAx+x^TBx>0$. The product $AB$ need not even be symmetric.
? Kapan $A^TA$ definit positif? ¦ When is $A^TA$ positive definite?
+ Kolom $A$ bebas linear ¦ The columns of $A$ are independent
- Selalu ¦ Always
- $A$ simetris ¦ $A$ is symmetric
- $\det A>0$
^ $x^TA^TAx=\lVert Ax\rVert^2$, nol tepat di nullspace. ¦ $x^TA^TAx=\lVert Ax\rVert^2$, zero exactly on the nullspace.
? Titik kritis dengan Hessian $\begin{bmatrix}2&5\\5&3\end{bmatrix}$? ¦ A critical point with Hessian $\begin{bmatrix}2&5\\5&3\end{bmatrix}$?
+ Titik pelana ¦ A saddle
- Minimum
- Maksimum ¦ Maximum
- Nggak bisa ditentukan ¦ Undecided
^ Determinannya $6-25<0$: satu $\lambda$ positif, satu negatif. ¦ The determinant is $6-25<0$: one positive and one negative $\lambda$.
? Elipsoid $x^TAx=1$ paling panjang di arah? ¦ The ellipsoid $x^TAx=1$ is longest along?
+ Vektor eigen dari $\lambda$ terkecil ¦ The eigenvector of the smallest $\lambda$
- Vektor eigen dari $\lambda$ terbesar ¦ The eigenvector of the largest $\lambda$
- Sumbu $x$ ¦ The $x$ axis
- Kolom pertama $A$ ¦ The first column of $A$
^ Panjangnya $\frac1{\sqrt\lambda}$. ¦ Its length is $\frac1{\sqrt\lambda}$.
`),

lesson('la-hermitian', 'la-nilai-eigen', 'Matriks kompleks: Hermitian, uniter, DFT ¦ Complex matrices: Hermitian, unitary, the DFT', 'Bahasa mekanika kuantum dan Fourier diskrit, dalam satu materi. ¦ The language of quantum mechanics and of the discrete Fourier transform, in one lesson.', String.raw`
. Begitu ada osilasi, bilangan kompleks nggak terhindarkan. Yang harus diganti cuma satu: panjang. $x=(1,j)$ punya $x^Tx=1-1=0$, padahal ia bukan nol. Pakai konjugat: ¦ Once there are oscillations, complex numbers are unavoidable. Only one thing has to change: length. $x=(1,j)$ has $x^Tx=1-1=0$, though it is not zero. Use the conjugate:
= \langle x,y\rangle=x^Hy=\sum\bar x_ky_k,\qquad\lVert x\rVert^2=x^Hx=\sum|x_k|^2,\qquad A^H=\bar A^T
. Fisikawan menulis $\langle x|y\rangle$ untuk $x^Hy$ dan $A^\dagger$ untuk $A^H$. ¦ Physicists write $\langle x|y\rangle$ for $x^Hy$ and $A^\dagger$ for $A^H$.
| Real | Kompleks ¦ Complex | Sifat ¦ Property
| $A^T=A$ simetris ¦ $A^T=A$ symmetric | $A^H=A$ **Hermitian** | $\lambda$ real
| $Q^TQ=I$ ortogonal ¦ $Q^TQ=I$ orthogonal | $U^HU=I$ **uniter** ¦ $U^HU=I$ **unitary** | $|\lambda|=1$
| $A^T=-A$ | $A^H=-A$ | $\lambda$ imajiner ¦ $\lambda$ imaginary
# Hermitian dan uniter ¦ Hermitian and unitary
{! Matriks Hermitian punya nilai eigen real, dan vektor eigen dari nilai yang berbeda saling tegak lurus. ¦ A Hermitian matrix has real eigenvalues, and eigenvectors of different eigenvalues are perpendicular.
. **Asumsi:** $A^H=A$, dengan hasil kali $x^Hy$. ¦ **Assumption:** $A^H=A$, with the product $x^Hy$.
. $x^HAx$ sama dengan konjugatnya sendiri: $(x^HAx)^H=x^HA^Hx=x^HAx$, jadi real. Dari $x^HAx=\lambda x^Hx$, $\lambda$ real. ¦ $x^HAx$ equals its own conjugate: $(x^HAx)^H=x^HA^Hx=x^HAx$, so it is real. From $x^HAx=\lambda x^Hx$, $\lambda$ is real.
. $Ax=\lambda x$, $Ay=\mu y$. Hitung $x^HAy$ dua cara: $\mu\,x^Hy$ dan $(Ax)^Hy=\lambda\,x^Hy$. Karena $\lambda\ne\mu$, $x^Hy=0$. $\blacksquare$ ¦ $Ax=\lambda x$, $Ay=\mu y$. Compute $x^HAy$ two ways: $\mu\,x^Hy$ and $(Ax)^Hy=\lambda\,x^Hy$. As $\lambda\ne\mu$, $x^Hy=0$. $\blacksquare$
. Di kuantum: besaran yang bisa diukur diwakili matriks Hermitian. Hasil ukurnya nilai eigen, jadi real. Keadaan dengan hasil pasti yang berbeda saling tegak lurus, jadi bisa dibedakan dengan sempurna. ¦ In quantum mechanics measurable quantities are Hermitian matrices. The outcomes are eigenvalues, hence real. States with different definite outcomes are perpendicular, so they can be told apart perfectly.
. **Batas berlakunya:** "simetris" saja nggak cukup kalau isinya kompleks: $\begin{bmatrix}1&j\\j&-1\end{bmatrix}$ simetris, tapi kuadratnya nol dan ia bahkan nggak bisa didiagonalkan. ¦ **Where it stops:** plain "symmetric" is not enough with complex entries: $\begin{bmatrix}1&j\\j&-1\end{bmatrix}$ is symmetric, yet its square is zero and it cannot even be diagonalised.
}
{= Nilai dan vektor eigen $H=\begin{bmatrix}1&2-2j\\2+2j&3\end{bmatrix}$. ¦ The eigenvalues and eigenvectors of $H=\begin{bmatrix}1&2-2j\\2+2j&3\end{bmatrix}$.
. Trace 4, determinan $3-|2+2j|^2=3-8=-5$: $\lambda=5$ dan $-1$, real walau isinya kompleks. ¦ Trace 4, determinant $3-|2+2j|^2=3-8=-5$: $\lambda=5$ and $-1$, real although the entries are complex.
. $\lambda=5$: $-4x_1+(2-2j)x_2=0$, jadi $x=(1-j,\,2)$. $\lambda=-1$: $2x_1+(2-2j)x_2=0$, jadi $y=(1-j,\,-1)$. Cek: $x^Hy=(1+j)(1-j)-2=0$ ✓. ¦ $\lambda=5$: $-4x_1+(2-2j)x_2=0$, so $x=(1-j,\,2)$. $\lambda=-1$: $2x_1+(2-2j)x_2=0$, so $y=(1-j,\,-1)$. Check: $x^Hy=(1+j)(1-j)-2=0$ ✓.
}
{! Sebuah matriks punya basis vektor eigen ortonormal **tepat kalau** ia normal: $AA^H=A^HA$. ¦ A matrix has an orthonormal eigenbasis **exactly when** it is normal: $AA^H=A^HA$.
. **Asumsi:** $A$ persegi, kompleks. Dipakai lema Schur: $A=UTU^H$ dengan $U$ uniter dan $T$ segitiga atas. (Lema itu dari induksi: ambil satu vektor eigen sebagai kolom pertama $U$, lalu ulangi di sisanya.) ¦ **Assumption:** $A$ is square and complex. Uses Schur's lemma: $A=UTU^H$ with $U$ unitary and $T$ upper triangular. (The lemma follows by induction: take one eigenvector as the first column of $U$, then repeat on the rest.)
. Kalau $A=U\Lambda U^H$, jelas normal karena matriks diagonal saling bertukar. ¦ If $A=U\Lambda U^H$, it is clearly normal, since diagonal matrices commute.
. Balik: $A$ normal membuat $T$ normal. Bandingkan isi (1,1) dari $TT^H=T^HT$: $\sum_j|t_{1j}|^2=|t_{11}|^2$. Jadi baris pertama $T$ nol selain diagonalnya. Lanjut ke baris kedua, dan seterusnya: $T$ diagonal. $\blacksquare$ ¦ Conversely, $A$ normal makes $T$ normal. Compare the (1,1) entries of $TT^H=T^HT$: $\sum_j|t_{1j}|^2=|t_{11}|^2$. So the first row of $T$ is zero off the diagonal. Move on to row two, and so on: $T$ is diagonal. $\blacksquare$
. **Batas berlakunya:** Hermitian, uniter, dan antihermitian semuanya normal. Matriks yang nggak normal masih bisa punya vektor eigen lengkap, tapi miring, dan $\lVert A^kx\rVert$ bisa membesar dulu sebelum mengecil walau semua $|\lambda|<1$. ¦ **Where it stops:** Hermitian, unitary and anti-Hermitian matrices are all normal. A non-normal matrix may still have a full set of eigenvectors, but slanted, and $\lVert A^kx\rVert$ can grow at first before it shrinks even if all $|\lambda|<1$.
}
# DFT adalah matriks uniter ¦ The DFT is a unitary matrix
= F_{kn}=w^{kn},\quad w=e^{-j2\pi/N},\qquad F^HF=N\,I
. Kolom $F$ tegak lurus karena jumlah semua akar kesatuan adalah nol. Jadi $\frac1{\sqrt N}F$ uniter, inversnya $\frac1NF^H$, dan Parseval cuma kalimat "uniter menjaga panjang". ¦ The columns of $F$ are perpendicular because the roots of unity sum to zero. So $\frac1{\sqrt N}F$ is unitary, the inverse is $\frac1NF^H$, and Parseval is just the sentence "unitary matrices preserve length".
{= Buktikan kolom DFT adalah vektor eigen dari **setiap** matriks sirkulan, dan cari nilai eigen matriks dengan kolom pertama $(2,-1,0,0,0,-1)$. ¦ Show that the DFT columns are eigenvectors of **every** circulant matrix, and find the eigenvalues of the one with first column $(2,-1,0,0,0,-1)$.
. Sirkulan $C$ = konvolusi melingkar dengan $c$. Geseran melingkar mengalikan $e^{j2\pi kn/N}$ dengan sebuah angka, dan $C$ adalah campuran geseran. Nilai eigennya DFT dari $c$: ¦ A circulant $C$ is circular convolution with $c$. A circular shift multiplies $e^{j2\pi kn/N}$ by a number, and $C$ is a mix of shifts. Its eigenvalues are the DFT of $c$:
= \lambda_k=2-w^k-w^{-k}=2-2\cos\frac{2\pi k}6:\quad0,\ 1,\ 3,\ 4,\ 3,\ 1
. Inilah alasan sebenarnya transformasi Fourier penting: ia mendiagonalkan semua sistem LTI **sekaligus**. ¦ This is the real reason the Fourier transform matters: it diagonalises all LTI systems **at once**.
}
. FFT adalah faktorisasi matriks ini jadi $\log_2N$ matriks yang nyaris kosong: ¦ The FFT factors this matrix into $\log_2N$ nearly empty ones:
= F_{2m}=\begin{bmatrix}I&D\\I&-D\end{bmatrix}\begin{bmatrix}F_m&0\\0&F_m\end{bmatrix}P,\qquad D=\operatorname{diag}(1,w,\dots,w^{m-1})
# Tantangan ¦ Challenges
{ Persamaan Schrödinger $j\frac{d\psi}{dt}=H\psi$ dengan $H$ dari contoh dan $\psi(0)=(1,0)$. Buktikan $\lVert\psi\rVert$ tetap 1, lalu cari peluang terbesar menemukan state kedua dan kapan. ¦ Schrödinger's equation $j\frac{d\psi}{dt}=H\psi$ with $H$ from the example and $\psi(0)=(1,0)$. Prove that $\lVert\psi\rVert$ stays 1, then find the largest probability of finding the second state, and when.
. $\psi=e^{-jHt}\psi(0)$, dan $(e^{-jHt})^H=e^{jHt}$ adalah inversnya: uniter. $\blacksquare$ Hermitian menghasilkan uniter, seperti $e^{j\theta}$ dari $\theta$ real. ¦ $\psi=e^{-jHt}\psi(0)$, and $(e^{-jHt})^H=e^{jHt}$ is its inverse: unitary. $\blacksquare$ Hermitian generates unitary, just as real $\theta$ generates $e^{j\theta}$.
. Tulis $H=2I+M$, dengan $M$ bernilai eigen $\pm3$, jadi $M^2=9I$. Maka $e^{-jMt}=\cos3t\,I-\frac j3\sin3t\,M$, dan $|\psi_2|^2=\frac{|2+2j|^2}{9}\sin^23t=\frac89\sin^23t$. ¦ Write $H=2I+M$, where $M$ has eigenvalues $\pm3$, so $M^2=9I$. Then $e^{-jMt}=\cos3t\,I-\frac j3\sin3t\,M$, and $|\psi_2|^2=\frac{|2+2j|^2}{9}\sin^23t=\frac89\sin^23t$.
. Paling besar 0.889 di $t=\frac\pi6$. Nggak pernah 1, karena dua isi diagonalnya berbeda. Ini osilasi Rabi: begitulah qubit diputar. ¦ The largest is 0.889 at $t=\frac\pi6$. It never reaches 1, because the two diagonal entries differ. These are Rabi oscillations: this is how qubits are turned.
}
{ Olimpiade: $A,B,C$ matriks kompleks $n\times n$ dengan $A^2=B^2=C^2$ dan $B^3=ABC+2I$. Buktikan $A^6=I$. ¦ Olympiad: $A,B,C$ are complex $n\times n$ matrices with $A^2=B^2=C^2$ and $B^3=ABC+2I$. Prove $A^6=I$.
. Sumber: [IMC 2023, soal 2](https://www.imc-math.org.uk/imc2023/imc2023-day1-questions.pdf), ditulis ulang. ¦ Source: [IMC 2023, problem 2](https://www.imc-math.org.uk/imc2023/imc2023-day1-questions.pdf), rewritten.
. Tulis $D=A^2=B^2=C^2$. $D$ bertukar dengan $A$, $B$, dan $C$. Syaratnya $BD=ABC+2I$. ¦ Write $D=A^2=B^2=C^2$. $D$ commutes with $A$, $B$ and $C$. The condition reads $BD=ABC+2I$.
. **Langkah 1.** Kalikan dari kiri dengan $A$: $ABD=DBC+2A$. Dari kanan dengan $C$: $BCD=ABD+2C$. Jumlahkan: $A=-C$. Jadi $BD=2I-ABA$. ¦ **Step 1.** Multiply on the left by $A$: $ABD=DBC+2A$. On the right by $C$: $BCD=ABD+2C$. Add: $A=-C$. So $BD=2I-ABA$.
. **Langkah 2.** Kalikan dari kanan dengan $B$: $D^2=2B-(AB)^2$. Jadi $2B=D^2+(AB)^2$ bertukar dengan $AB$, yaitu $BAB=AB^2=AD$. Kalikan dari kiri dengan $B$: $D\,AB=D\,BA$. ¦ **Step 2.** Multiply on the right by $B$: $D^2=2B-(AB)^2$. So $2B=D^2+(AB)^2$ commutes with $AB$, i.e. $BAB=AB^2=AD$. Multiply on the left by $B$: $D\,AB=D\,BA$.
. **Langkah 3.** $D$ punya invers: kalau $Dv=0$, maka $2v=ABAv$, dan $2Av=DBAv=BA(Dv)=0$, jadi $2v=AB(Av)=0$. Maka $AB=BA$. ¦ **Step 3.** $D$ is invertible: if $Dv=0$ then $2v=ABAv$, and $2Av=DBAv=BA(Dv)=0$, so $2v=AB(Av)=0$. Hence $AB=BA$.
. **Akhir.** $ABA=BA^2=BD$, jadi $BD=2I-BD$ dan $B^3=BD=I$. $A^6=D^3=B^6=I$. $\blacksquare$ ¦ **Finish.** $ABA=BA^2=BD$, so $BD=2I-BD$ and $B^3=BD=I$. $A^6=D^3=B^6=I$. $\blacksquare$
}
{ Matriks Pauli $X=\begin{bmatrix}0&1\\1&0\end{bmatrix}$, $Y=\begin{bmatrix}0&-j\\j&0\end{bmatrix}$, $Z=\begin{bmatrix}1&0\\0&-1\end{bmatrix}$. Buktikan bersama $I$ mereka basis (dengan koefisien real) untuk semua matriks Hermitian $2\times2$, dan cari nilai eigen $aX+bY+cZ$. ¦ The Pauli matrices $X=\begin{bmatrix}0&1\\1&0\end{bmatrix}$, $Y=\begin{bmatrix}0&-j\\j&0\end{bmatrix}$, $Z=\begin{bmatrix}1&0\\0&-1\end{bmatrix}$. Prove that with $I$ they form a basis (real coefficients) of all $2\times2$ Hermitian matrices, and find the eigenvalues of $aX+bY+cZ$.
. Hermitian $2\times2$: dua angka real di diagonal dan satu kompleks di luar, jadi dimensi realnya 4. $dI+aX+bY+cZ=\begin{bmatrix}d+c&a-jb\\a+jb&d-c\end{bmatrix}$ nol hanya kalau semua koefisiennya nol. Empat yang bebas di ruang berdimensi 4: basis. $\blacksquare$ ¦ $2\times2$ Hermitian: two real numbers on the diagonal and one complex off it, so real dimension 4. $dI+aX+bY+cZ=\begin{bmatrix}d+c&a-jb\\a+jb&d-c\end{bmatrix}$ vanishes only if all coefficients do. Four independent members in dimension 4: a basis. $\blacksquare$
. Trace nol, determinan $-(a^2+b^2+c^2)$: $\lambda=\pm\sqrt{a^2+b^2+c^2}$. Jadi tiap besaran dua-keadaan adalah sebuah **panah** di ruang 3D, dan hasil ukurnya plus atau minus panjangnya. Itulah bola Bloch. ¦ Zero trace, determinant $-(a^2+b^2+c^2)$: $\lambda=\pm\sqrt{a^2+b^2+c^2}$. So every two-state observable is an **arrow** in 3D space, and its outcomes are plus or minus its length. That is the Bloch sphere.
}
? Panjang $(3,4j)$? ¦ The length of $(3,4j)$?
+ 5
- $\sqrt{-7}$
- 7
- 1
^ $\sqrt{9+16}$.
? $U$ uniter. Nilai eigennya? ¦ $U$ is unitary. Its eigenvalues?
+ Semuanya di lingkaran satuan ¦ All on the unit circle
- Semuanya real ¦ All real
- Semuanya 1 ¦ All equal to 1
- Semuanya imajiner ¦ All imaginary
^ $\lVert Ux\rVert=\lVert x\rVert$ memberi $|\lambda|=1$. ¦ $\lVert Ux\rVert=\lVert x\rVert$ gives $|\lambda|=1$.
? Diagonal matriks Hermitian selalu? ¦ The diagonal of a Hermitian matrix is always?
+ Real
- Positif ¦ Positive
- Nol ¦ Zero
- Imajiner ¦ Imaginary
^ $a_{kk}=\overline{a_{kk}}$.
? $\frac1NF^HF$ untuk matriks DFT? ¦ $\frac1NF^HF$ for the DFT matrix?
+ $I$
- $F$
- $NI$
- Matriks satuan yang dibalik ¦ The reversed identity
^ Kolomnya tegak lurus dengan panjang $\sqrt N$. ¦ Its columns are perpendicular, of length $\sqrt N$.
? $A$ dan $B$ Hermitian. Kapan $AB$ Hermitian? ¦ $A$ and $B$ are Hermitian. When is $AB$ Hermitian?
+ Kalau $AB=BA$ ¦ If $AB=BA$
- Selalu ¦ Always
- Nggak pernah ¦ Never
- Kalau $A=B$ saja ¦ Only if $A=B$
^ $(AB)^H=BA$. Di kuantum: besaran yang bertukar bisa diukur bersama. ¦ $(AB)^H=BA$. In quantum mechanics commuting quantities can be measured together.
? $jA$ dengan $A$ Hermitian adalah? ¦ $jA$ with $A$ Hermitian is?
+ Antihermitian ¦ Anti-Hermitian
- Hermitian
- Uniter ¦ Unitary
- Simetris ¦ Symmetric
^ $(jA)^H=-jA$.
`),
];
