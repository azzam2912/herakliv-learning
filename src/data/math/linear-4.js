// Linear algebra 13–15: the SVD, change of basis, numerical linear algebra. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const BEYOND = [
lesson('la-svd', 'la-lanjut', 'SVD: tiap matriks adalah putar, regang, putar ¦ The SVD: every matrix is turn, stretch, turn', 'Faktorisasi yang berlaku untuk semua matriks, dan cara terbaik membuang informasi. ¦ The factorisation that works for every matrix, and the best way to throw information away.', String.raw`
. Nilai eigen pilih-pilih: matriksnya harus persegi, dan vektornya bisa miring. Dekomposisi nilai singular (SVD) nggak pilih-pilih. Triknya: pakai **dua** basis ortonormal, satu untuk masukan dan satu untuk keluaran. ¦ Eigenvalues are picky: the matrix must be square, and the vectors may be slanted. The singular value decomposition (SVD) is not. The trick: use **two** orthonormal bases, one for the input and one for the output.
= Av_i=\sigma_iu_i,\qquad A=U\Sigma V^T=\sum_{i=1}^r\sigma_iu_iv_i^T,\qquad\sigma_1\ge\sigma_2\ge\dots\ge\sigma_r>0
. Secara geometri: $A$ mengubah bola satuan jadi elipsoid dengan setengah sumbu $\sigma_i$ searah $u_i$. ¦ Geometrically: $A$ turns the unit ball into an ellipsoid with half-axes $\sigma_i$ along $u_i$.
# Kenapa selalu ada ¦ Why it always exists
{! Setiap matriks real $A$ berukuran $m\times n$ punya SVD. ¦ Every real $m\times n$ matrix $A$ has an SVD.
. **Asumsi:** teorema spektral untuk matriks simetris. Selain itu nggak ada. ¦ **Assumption:** the spectral theorem for symmetric matrices. Nothing else.
. $A^TA$ simetris dan semidefinit positif, jadi punya basis ortonormal $v_i$ dengan $A^TAv_i=\sigma_i^2v_i$, $\sigma_i\ge0$. Untuk $\sigma_i>0$, definisikan $u_i=\frac{Av_i}{\sigma_i}$. Mereka ortonormal: ¦ $A^TA$ is symmetric and positive semidefinite, so it has an orthonormal basis $v_i$ with $A^TAv_i=\sigma_i^2v_i$, $\sigma_i\ge0$. For $\sigma_i>0$ define $u_i=\frac{Av_i}{\sigma_i}$. They are orthonormal:
= u_i^Tu_j=\frac{v_i^TA^TAv_j}{\sigma_i\sigma_j}=\frac{\sigma_j^2\,v_i^Tv_j}{\sigma_i\sigma_j}=\delta_{ij}
. Untuk $\sigma_i=0$, $\lVert Av_i\rVert^2=v_i^TA^TAv_i=0$. Lengkapi $u$ jadi basis $\mathbb R^m$ dengan Gram-Schmidt. Sekarang $AV=U\Sigma$ kolom demi kolom, dan $V^{-1}=V^T$. $\blacksquare$ ¦ For $\sigma_i=0$, $\lVert Av_i\rVert^2=v_i^TA^TAv_i=0$. Complete the $u$ to a basis of $\mathbb R^m$ by Gram-Schmidt. Now $AV=U\Sigma$ column by column, and $V^{-1}=V^T$. $\blacksquare$
. **Batas berlakunya:** $\sigma$-nya tunggal, tapi $u_i,v_i$ boleh dibalik tandanya bersama, dan kalau ada $\sigma$ yang sama arahnya bebas diputar. Untuk matriks kompleks ganti $T$ dengan $H$. ¦ **Where it stops:** the $\sigma$ are unique, but $u_i,v_i$ may flip sign together, and for equal $\sigma$ the directions can be rotated freely. For complex matrices replace $T$ by $H$.
}
. Keempat subruang langsung terbaca: $v_1..v_r$ basis ruang baris, sisanya nullspace. $u_1..u_r$ basis ruang kolom, sisanya nullspace kiri. ¦ All four subspaces can be read off: $v_1..v_r$ is a basis of the row space and the rest of the nullspace. $u_1..u_r$ is a basis of the column space and the rest of the left nullspace.
{= SVD dari $A=\begin{bmatrix}3&0\\4&5\end{bmatrix}$. ¦ The SVD of $A=\begin{bmatrix}3&0\\4&5\end{bmatrix}$.
. $A^TA=\begin{bmatrix}25&20\\20&25\end{bmatrix}$: nilai eigen 45 dan 5, jadi $\sigma_1=3\sqrt5=6.71$, $\sigma_2=\sqrt5=2.24$. Cek: $\sigma_1\sigma_2=15=\det A$ ✓. ¦ $A^TA=\begin{bmatrix}25&20\\20&25\end{bmatrix}$: eigenvalues 45 and 5, so $\sigma_1=3\sqrt5=6.71$, $\sigma_2=\sqrt5=2.24$. Check: $\sigma_1\sigma_2=15=\det A$ ✓.
. $v_1=\frac{1}{\sqrt2}(1,1)$, $v_2=\frac{1}{\sqrt2}(-1,1)$. $Av_1=\frac1{\sqrt2}(3,9)$ memberi $u_1=\frac1{\sqrt{10}}(1,3)$, dan $u_2=\frac1{\sqrt{10}}(-3,1)$. ¦ $v_1=\frac{1}{\sqrt2}(1,1)$, $v_2=\frac{1}{\sqrt2}(-1,1)$. $Av_1=\frac1{\sqrt2}(3,9)$ gives $u_1=\frac1{\sqrt{10}}(1,3)$, and $u_2=\frac1{\sqrt{10}}(-3,1)$.
. Nilai eigennya 3 dan 5. Beda dari $\sigma$, dan selalu $\sigma_{\min}\le|\lambda|\le\sigma_{\max}$. ¦ Its eigenvalues are 3 and 5. They differ from the $\sigma$, and always $\sigma_{\min}\le|\lambda|\le\sigma_{\max}$.
}
# Aproksimasi terbaik ¦ The best approximation
{! (Eckart-Young) Di antara semua matriks rank $\le k$, yang paling dekat ke $A$ adalah $A_k=\sum_{i\le k}\sigma_iu_iv_i^T$, dengan jarak $\lVert A-A_k\rVert_2=\sigma_{k+1}$. ¦ (Eckart-Young) Of all matrices of rank $\le k$, the closest to $A$ is $A_k=\sum_{i\le k}\sigma_iu_iv_i^T$, at distance $\lVert A-A_k\rVert_2=\sigma_{k+1}$.
. **Asumsi:** jarak diukur dengan norma $\lVert M\rVert_2=\max\frac{\lVert Mx\rVert}{\lVert x\rVert}$, yaitu $\sigma_1$ dari $M$. ¦ **Assumption:** distance is measured by $\lVert M\rVert_2=\max\frac{\lVert Mx\rVert}{\lVert x\rVert}$, which is $\sigma_1$ of $M$.
. $A-A_k$ punya nilai singular $\sigma_{k+1},\sigma_{k+2},\dots$, jadi jaraknya $\sigma_{k+1}$. Tinggal tunjukkan nggak ada yang lebih dekat. ¦ $A-A_k$ has singular values $\sigma_{k+1},\sigma_{k+2},\dots$, so the distance is $\sigma_{k+1}$. It remains to show that nothing is closer.
. Ambil $B$ dengan rank $\le k$. Nullspace-nya berdimensi $\ge n-k$. Ruang $v_1..v_{k+1}$ berdimensi $k+1$. Jumlahnya lebih dari $n$, jadi keduanya punya vektor $x$ bersama dengan panjang 1. Untuk $x$ itu: ¦ Take $B$ of rank $\le k$. Its nullspace has dimension $\ge n-k$. The span of $v_1..v_{k+1}$ has dimension $k+1$. Together that exceeds $n$, so they share a vector $x$ of length 1. For that $x$:
= \lVert(A-B)x\rVert^2=\lVert Ax\rVert^2=\sum_{i\le k+1}\sigma_i^2(v_i^Tx)^2\ge\sigma_{k+1}^2\quad\blacksquare
. **Batas berlakunya:** "terbaik" menurut jumlah kuadrat, bukan menurut mata. Untuk foto, JPEG (yang berbasis DCT per blok) biasanya lebih hemat karena basisnya nggak perlu disimpan. ¦ **Where it stops:** "best" by sums of squares, not by eye. For photographs JPEG (a blockwise DCT) usually does better, because its basis need not be stored.
}
{= Kompres gambar $24\times48$ piksel. Berapa rank yang cukup? ¦ Compress a $24\times48$ pixel image. What rank is enough?
. Program ini mencari $\sigma$ satu per satu dengan metode pangkat, tanpa pustaka apa pun. ¦ This program finds the $\sigma$ one by one with the power method, using no library at all.
$ kompresi.py
> kompresi
. Rank $k$ menyimpan $k(24+48+1)$ angka, bukan $1152$. Bentuk persegi yang sejajar sumbu sangat murah (rank 1), sedangkan lingkaran mahal. Itu petunjuk tentang data apa yang cocok untuk SVD. ¦ Rank $k$ stores $k(24+48+1)$ numbers instead of $1152$. Axis-aligned rectangles are very cheap (rank 1), circles are expensive. That tells you which data suits the SVD.
}
# Pseudoinvers ¦ The pseudoinverse
= A^+=V\Sigma^+U^T=\sum_{i=1}^r\frac1{\sigma_i}v_iu_i^T,\qquad x^+=A^+b
. $x^+$ adalah solusi kuadrat terkecil yang **terpendek**. Berlaku untuk matriks apa pun: tinggi, lebar, singular. Bahayanya terlihat dari rumusnya: $\sigma$ yang nyaris nol memperbesar derau $\frac1\sigma$ kali. Buang yang terlalu kecil. ¦ $x^+$ is the **shortest** least-squares solution. It works for any matrix: tall, wide, singular. The formula shows the danger: a $\sigma$ near zero amplifies noise by $\frac1\sigma$. Drop the ones that are too small.
# Tantangan ¦ Challenges
{ Buktikan dekomposisi polar: tiap $A$ persegi bisa ditulis $A=QS$ dengan $Q$ ortogonal dan $S$ simetris semidefinit positif. Apa padanannya untuk bilangan kompleks? ¦ Prove the polar decomposition: every square $A$ can be written $A=QS$ with $Q$ orthogonal and $S$ symmetric positive semidefinite. What is the analogue for complex numbers?
. $A=U\Sigma V^T=(UV^T)(V\Sigma V^T)$. $UV^T$ hasil kali dua matriks ortogonal, dan $V\Sigma V^T$ simetris dengan nilai eigen $\sigma_i\ge0$. $\blacksquare$ ¦ $A=U\Sigma V^T=(UV^T)(V\Sigma V^T)$. $UV^T$ is a product of two orthogonal matrices, and $V\Sigma V^T$ is symmetric with eigenvalues $\sigma_i\ge0$. $\blacksquare$
. Itu $z=e^{j\theta}r$: putaran kali besar. Di mekanika bahan, $S$ adalah regangan sebenarnya dan $Q$ putaran yang nggak menimbulkan tegangan. ¦ It is $z=e^{j\theta}r$: rotation times size. In solid mechanics $S$ is the true strain and $Q$ a rotation that causes no stress.
}
{ Dua awan titik 3D, $p_k$ dan $q_k$, adalah benda yang sama difoto dari dua arah. Cari matriks ortogonal $Q$ yang meminimumkan $\sum\lVert Qp_k-q_k\rVert^2$. ¦ Two 3D point clouds, $p_k$ and $q_k$, are the same object seen from two directions. Find the orthogonal $Q$ that minimises $\sum\lVert Qp_k-q_k\rVert^2$.
. Jabarkan: panjangnya tetap, jadi maksimumkan $\sum q_k^TQp_k=\operatorname{trace}(QM)$ dengan $M=\sum p_kq_k^T=U\Sigma V^T$. ¦ Expand: lengths are fixed, so maximise $\sum q_k^TQp_k=\operatorname{trace}(QM)$ with $M=\sum p_kq_k^T=U\Sigma V^T$.
. $\operatorname{trace}(QU\Sigma V^T)=\operatorname{trace}(Z\Sigma)=\sum z_{ii}\sigma_i$ dengan $Z=V^TQU$ ortogonal, jadi $|z_{ii}|\le1$. Terbesar saat $Z=I$: $Q=VU^T$. $\blacksquare$ ¦ $\operatorname{trace}(QU\Sigma V^T)=\operatorname{trace}(Z\Sigma)=\sum z_{ii}\sigma_i$ with $Z=V^TQU$ orthogonal, so $|z_{ii}|\le1$. Largest at $Z=I$: $Q=VU^T$. $\blacksquare$
. Kalau hasilnya cermin ($\det=-1$), balik tanda kolom terakhir $V$. Algoritma ini (Kabsch) menyelaraskan struktur protein dan peta robot. ¦ If the result is a mirror ($\det=-1$), flip the sign of the last column of $V$. This algorithm (Kabsch) aligns protein structures and robot maps.
}
{ Sebuah antena MIMO punya matriks kanal $H$ berukuran $4\times4$. Tunjukkan SVD mengubahnya jadi empat kanal terpisah. Kalau $\sigma=(3,2,1,0.1)$ dan derau tiap kanal 1, bagaimana membagi daya total 5 supaya kapasitas $\sum\log_2(1+\sigma_i^2p_i)$ terbesar? ¦ A MIMO antenna has a $4\times4$ channel matrix $H$. Show that the SVD turns it into four separate channels. If $\sigma=(3,2,1,0.1)$ with noise 1 in each, how should a total power of 5 be shared to maximise the capacity $\sum\log_2(1+\sigma_i^2p_i)$?
. Kirim $x=Vs$, dan kalikan yang diterima dengan $U^T$: $U^T(HVs+n)=\Sigma s+U^Tn$. $V$ nggak mengubah daya, $U^T$ nggak mengubah derau. ¦ Send $x=Vs$ and multiply what arrives by $U^T$: $U^T(HVs+n)=\Sigma s+U^Tn$. $V$ does not change the power, and $U^T$ does not change the noise.
. Pengali Lagrange memberi $p_i=\left(\mu-\frac1{\sigma_i^2}\right)^+$: **mengisi air**. Lantainya $\frac19,\frac14,1,100$. Dengan tiga kanal: $3\mu=5+\frac19+\frac14+1$, $\mu=2.120$, dan memang di bawah 100. ¦ A Lagrange multiplier gives $p_i=\left(\mu-\frac1{\sigma_i^2}\right)^+$: **water-filling**. The floors are $\frac19,\frac14,1,100$. With three channels: $3\mu=5+\frac19+\frac14+1$, $\mu=2.120$, indeed below 100.
. $p=(2.009,1.870,1.120,0)$, kapasitas $\log_2(9\mu)+\log_2(4\mu)+\log_2\mu=8.42$ bit per simbol. Kanal keempat dibiarkan mati. ¦ $p=(2.009,1.870,1.120,0)$, capacity $\log_2(9\mu)+\log_2(4\mu)+\log_2\mu=8.42$ bits per symbol. The fourth channel stays off.
}
? Nilai singular matriks ortogonal? ¦ The singular values of an orthogonal matrix?
+ Semuanya 1 ¦ All 1
- $\pm1$
- Sama dengan nilai eigennya ¦ Equal to its eigenvalues
- Berbeda-beda ¦ All different
^ $Q^TQ=I$. Nilai singular nggak pernah negatif. ¦ $Q^TQ=I$. Singular values are never negative.
? Rank $A$ dari SVD? ¦ The rank of $A$ from its SVD?
+ Banyaknya $\sigma$ yang bukan nol ¦ The number of nonzero $\sigma$
- Jumlah semua $\sigma$ ¦ The sum of all $\sigma$
- $\sigma_1$
- Banyaknya kolom $U$ ¦ The number of columns of $U$
^ $\Sigma$ punya rank yang sama dengan $A$. ¦ $\Sigma$ has the same rank as $A$.
? $\sigma=(10,5,0.1)$. Galat norma-2 terbaik dengan rank 2? ¦ $\sigma=(10,5,0.1)$. The best 2-norm error with rank 2?
+ 0.1
- 5
- 5.1
- 0.01
^ $\sigma_3$.
? Untuk $A$ simetris, hubungan $\sigma$ dan $\lambda$? ¦ For symmetric $A$, how do $\sigma$ and $\lambda$ relate?
+ $\sigma_i=|\lambda_i|$
- $\sigma_i=\lambda_i$, selalu ¦ $\sigma_i=\lambda_i$, always
- $\sigma_i=\lambda_i^2$
- Nggak ada ¦ They do not
^ $A^TA=A^2$ punya nilai eigen $\lambda^2$. ¦ $A^TA=A^2$ has eigenvalues $\lambda^2$.
? $\sum_{ij}a_{ij}^2$ sama dengan? ¦ $\sum_{ij}a_{ij}^2$ equals?
+ $\sum\sigma_i^2$
- $\sigma_1^2$
- $(\sum\sigma_i)^2$
- $\sum\lambda_i^2$, selalu ¦ $\sum\lambda_i^2$, always
^ Keduanya $\operatorname{trace}(A^TA)$. ¦ Both are $\operatorname{trace}(A^TA)$.
? $A^+$ untuk $A=\begin{bmatrix}2&0\\0&0\end{bmatrix}$? ¦ $A^+$ for $A=\begin{bmatrix}2&0\\0&0\end{bmatrix}$?
+ $\begin{bmatrix}\frac12&0\\0&0\end{bmatrix}$
- $\begin{bmatrix}\frac12&0\\0&\infty\end{bmatrix}$
- $\begin{bmatrix}2&0\\0&0\end{bmatrix}$
- Nggak ada ¦ It does not exist
^ Yang nol dibiarkan nol. ¦ The zeros stay zero.
`),

lesson('la-ganti-basis', 'la-lanjut', 'Transformasi, ganti basis, dan bentuk Jordan ¦ Transformations, change of basis and the Jordan form', 'Satu transformasi, banyak matriks. Mana yang benar-benar milik transformasinya? ¦ One transformation, many matrices. What truly belongs to the transformation?', String.raw`
. Putaran di bidang nggak tahu soal sumbu $x$ dan $y$. Matriksnya baru muncul setelah kamu memilih basis. Pilih basis yang tepat, dan matriksnya jadi sederhana. ¦ A rotation of the plane knows nothing of $x$ and $y$ axes. Its matrix appears only once you choose a basis. Choose the right one, and the matrix becomes simple.
# Dari transformasi ke matriks ¦ From transformation to matrix
. $T$ disebut linear kalau $T(cu+dv)=cT(u)+dT(v)$. Ia ditentukan sepenuhnya oleh nilainya di sebuah basis. **Kolom ke-$j$ matriksnya adalah koordinat $T(v_j)$.** ¦ $T$ is linear if $T(cu+dv)=cT(u)+dT(v)$. Its values on a basis determine it completely. **Column $j$ of its matrix holds the coordinates of $T(v_j)$.**
{= Matriks turunan $D$ di ruang polinom berderajat $\le3$ dengan basis $1,x,x^2,x^3$. Apa nullspace, ruang kolom, dan nilai eigennya? ¦ The matrix of the derivative $D$ on polynomials of degree $\le3$ in the basis $1,x,x^2,x^3$. What are its nullspace, column space and eigenvalues?
= D=\begin{bmatrix}0&1&0&0\\0&0&2&0\\0&0&0&3\\0&0&0&0\end{bmatrix}
. Nullspace: konstanta. Ruang kolom: derajat $\le2$. $1+3=4$ ✓. Semua nilai eigen 0 (segitiga), dan $D^4=0$: turunkan empat kali dan semuanya habis. Vektor eigennya cuma satu arah, jadi $D$ **nggak bisa** didiagonalkan. ¦ Nullspace: the constants. Column space: degree $\le2$. $1+3=4$ ✓. All eigenvalues are 0 (triangular), and $D^4=0$: differentiate four times and nothing is left. It has only one eigenvector direction, so $D$ **cannot** be diagonalised.
. Di ruang fungsi $e^{\lambda x}$ ceritanya lain: di sana tiap $\lambda$ adalah nilai eigen. Ruangnya menentukan segalanya. ¦ On the functions $e^{\lambda x}$ the story differs: there every $\lambda$ is an eigenvalue. The space decides everything.
}
# Matriks yang serupa ¦ Similar matrices
. Kalau kolom $M$ adalah basis baru yang ditulis di basis lama, maka $x_{\text{lama}}=Mx_{\text{baru}}$ dan matriksnya jadi ¦ If the columns of $M$ are the new basis written in the old one, then $x_{\text{old}}=Mx_{\text{new}}$ and the matrix becomes
= B=M^{-1}AM
{! Matriks yang serupa punya polinom karakteristik yang sama. Jadi nilai eigen, trace, determinan, dan rank-nya sama. ¦ Similar matrices have the same characteristic polynomial. So they share eigenvalues, trace, determinant and rank.
. **Asumsi:** $B=M^{-1}AM$. ¦ **Assumption:** $B=M^{-1}AM$.
= \det(B-\lambda I)=\det\bigl(M^{-1}(A-\lambda I)M\bigr)=\det(A-\lambda I)
. Trace dan determinan adalah koefisien polinom itu. Rank: mengalikan dengan matriks yang punya invers nggak mengubahnya. $\blacksquare$ Merekalah yang benar-benar milik transformasinya, bukan milik pilihan basisnya. ¦ Trace and determinant are coefficients of that polynomial. Rank: multiplying by invertible matrices does not change it. $\blacksquare$ These belong to the transformation itself, not to the choice of basis.
. **Batas berlakunya:** kebalikannya salah. $\begin{bmatrix}2&1\\0&2\end{bmatrix}$ dan $2I$ punya polinom yang sama tapi nggak serupa, karena $M^{-1}(2I)M=2I$. Kesimetrian juga hilang kecuali $M$ ortogonal. ¦ **Where it stops:** the converse is false. $\begin{bmatrix}2&1\\0&2\end{bmatrix}$ and $2I$ have the same polynomial but are not similar, since $M^{-1}(2I)M=2I$. Symmetry is lost too, unless $M$ is orthogonal.
}
# Bentuk Jordan ¦ The Jordan form
. Kalau vektor eigennya kurang, yang paling dekat dengan diagonal adalah blok Jordan: ¦ When eigenvectors are missing, the closest thing to diagonal is a Jordan block:
= J=\begin{bmatrix}\lambda&1&0\\0&\lambda&1\\0&0&\lambda\end{bmatrix}=\lambda I+N,\qquad N^3=0,\qquad J^k=\lambda^kI+k\lambda^{k-1}N+\tbinom k2\lambda^{k-2}N^2
. Setiap matriks serupa dengan susunan blok seperti ini (kami nggak membuktikannya di sini). Di persamaan diferensial, $N$ menghasilkan faktor $t$: $e^{Jt}=e^{\lambda t}(I+Nt+\frac{N^2t^2}2)$. Itulah asal $te^{-at}$ di redaman kritis. ¦ Every matrix is similar to an arrangement of such blocks (we do not prove that here). In differential equations $N$ produces the factor $t$: $e^{Jt}=e^{\lambda t}(I+Nt+\frac{N^2t^2}2)$. This is where the $te^{-at}$ of critical damping comes from.
{= Hitung $A^{10}$ dan $e^{At}$ untuk $A=\begin{bmatrix}3&1\\-1&1\end{bmatrix}$. ¦ Compute $A^{10}$ and $e^{At}$ for $A=\begin{bmatrix}3&1\\-1&1\end{bmatrix}$.
. $\lambda^2-4\lambda+4=0$: $\lambda=2$ berulang, dengan satu vektor eigen $(1,-1)$. Nggak perlu mencari $M$: tulis $A=2I+N$ dengan $N=\begin{bmatrix}1&1\\-1&-1\end{bmatrix}$, $N^2=0$. ¦ $\lambda^2-4\lambda+4=0$: $\lambda=2$ twice, with one eigenvector $(1,-1)$. No need to find $M$: write $A=2I+N$ with $N=\begin{bmatrix}1&1\\-1&-1\end{bmatrix}$, $N^2=0$.
= A^{10}=2^{10}I+10\cdot2^9N=\begin{bmatrix}6144&5120\\-5120&-4096\end{bmatrix},\qquad e^{At}=e^{2t}\begin{bmatrix}1+t&t\\-t&1-t\end{bmatrix}
}
{! (Cayley-Hamilton) Tiap matriks memenuhi persamaan karakteristiknya sendiri: $p(A)=0$. ¦ (Cayley-Hamilton) Every matrix satisfies its own characteristic equation: $p(A)=0$.
. **Asumsi:** $A$ persegi, boleh kompleks. Dipakai lema Schur: $A=UTU^H$ dengan $T$ segitiga atas. ¦ **Assumption:** $A$ square, possibly complex. Uses Schur's lemma: $A=UTU^H$ with $T$ upper triangular.
. $p(A)=U\,p(T)\,U^H$, jadi cukup $p(T)=(T-\lambda_1I)(T-\lambda_2I)\cdots(T-\lambda_nI)=0$. ¦ $p(A)=U\,p(T)\,U^H$, so it is enough that $p(T)=(T-\lambda_1I)(T-\lambda_2I)\cdots(T-\lambda_nI)=0$.
. $T-\lambda_kI$ punya 0 di posisi $(k,k)$, jadi ia mengirim $e_k$ ke rentang $e_1..e_{k-1}$. Kerjakan dari kanan: faktor terakhir mengirim segalanya ke $e_1..e_{n-1}$, berikutnya ke $e_1..e_{n-2}$, dan setelah $n$ faktor nggak ada yang tersisa. $\blacksquare$ ¦ $T-\lambda_kI$ has 0 in position $(k,k)$, so it sends $e_k$ into the span of $e_1..e_{k-1}$. Work from the right: the last factor sends everything into $e_1..e_{n-1}$, the next into $e_1..e_{n-2}$, and after $n$ factors nothing remains. $\blacksquare$
. **Batas berlakunya:** jangan "buktikan" dengan mengisi $\lambda=A$ di $\det(A-\lambda I)$. Ruas kirinya angka, ruas kanannya matriks. ¦ **Where it stops:** do not "prove" it by putting $\lambda=A$ into $\det(A-\lambda I)$. One side is a number, the other a matrix.
}
. Akibatnya $A^n$ adalah campuran $I,A,\dots,A^{n-1}$, dan setiap pangkat yang lebih tinggi juga. Di teori kontrol, ini alasan uji keterkendalian cukup berhenti di $A^{n-1}B$. ¦ So $A^n$ is a mix of $I,A,\dots,A^{n-1}$, and so is every higher power. In control theory this is why the controllability test may stop at $A^{n-1}B$.
# Tantangan ¦ Challenges
{ Olimpiade: $A$ matriks real $n\times n$ dengan $A^3=0$. Buktikan persamaan $X+AX+XA^2=A$ punya tepat satu solusi, dan tulis $X$ dengan $A$. ¦ Olympiad: $A$ is a real $n\times n$ matrix with $A^3=0$. Prove that $X+AX+XA^2=A$ has exactly one solution, and write $X$ in terms of $A$.
. Sumber: [IMC 2021, soal 1](https://www.imc-math.org.uk/imc2021/imc2021-day1-questions.pdf), ditulis ulang. ¦ Source: [IMC 2021, problem 1](https://www.imc-math.org.uk/imc2021/imc2021-day1-questions.pdf), rewritten.
. **Tebak:** cari $X$ berbentuk polinom $aA+bA^2$. Masukkan dengan $A^3=0$: $aA+bA^2+aA^2=A$, jadi $a=1$, $b=-1$. $X=A-A^2$. ¦ **Guess:** try a polynomial $X=aA+bA^2$. Substitute with $A^3=0$: $aA+bA^2+aA^2=A$, so $a=1$, $b=-1$. $X=A-A^2$.
. **Tunggal:** selisih dua solusi, $Y$, memenuhi $(I+A)Y=-YA^2$. $I+A$ punya invers ($I-A+A^2$), jadi $Y=-(I+A)^{-1}YA^2$. Masukkan ke dirinya sendiri: $Y=(I+A)^{-2}YA^4=0$. $\blacksquare$ ¦ **Unique:** the difference of two solutions, $Y$, satisfies $(I+A)Y=-YA^2$. $I+A$ is invertible (with inverse $I-A+A^2$), so $Y=-(I+A)^{-1}YA^2$. Substitute it into itself: $Y=(I+A)^{-2}YA^4=0$. $\blacksquare$
}
{ Buktikan $e^{hD}$ adalah **geseran**: $(e^{hD}p)(x)=p(x+h)$ untuk polinom. Lalu tulis selisih $\Delta p=p(x+1)-p(x)$ sebagai fungsi dari $D$. ¦ Prove that $e^{hD}$ is a **shift**: $(e^{hD}p)(x)=p(x+h)$ for polynomials. Then write the difference $\Delta p=p(x+1)-p(x)$ as a function of $D$.
= e^{hD}p=\sum_k\frac{h^k}{k!}p^{(k)}(x)=p(x+h)
. Itu deret Taylor, dan untuk polinom jumlahnya berhingga. $\blacksquare$ $\Delta=e^D-1$, jadi sebaliknya $D=\ln(1+\Delta)=\Delta-\frac{\Delta^2}2+\frac{\Delta^3}3-\dots$: rumus turunan numerik yang tepat untuk polinom. ¦ That is the Taylor series, a finite sum for polynomials. $\blacksquare$ $\Delta=e^D-1$, so in reverse $D=\ln(1+\Delta)=\Delta-\frac{\Delta^2}2+\frac{\Delta^3}3-\dots$: numerical differentiation formulas that are exact for polynomials.
. Di kuantum, momentum adalah $-i\hbar D$, jadi "momentum membangkitkan geseran" adalah kalimat ini juga. ¦ In quantum mechanics momentum is $-i\hbar D$, so "momentum generates translations" is this same sentence.
}
{ Matriks $R=\begin{bmatrix}0&0&1\\1&0&0\\0&1&0\end{bmatrix}$ adalah putaran di ruang 3D. Cari sumbu dan sudutnya **tanpa** menghitung vektor eigen kompleks. ¦ The matrix $R=\begin{bmatrix}0&0&1\\1&0&0\\0&1&0\end{bmatrix}$ is a rotation of 3D space. Find its axis and angle **without** computing complex eigenvectors.
. Sumbunya tetap: $Rx=x$ memberi $(1,1,1)$. Di basis dengan sumbu itu sebagai sumbu $z$, matriksnya putaran biasa dengan trace $1+2\cos\theta$. Trace nggak bergantung basis: $1+2\cos\theta=0$, jadi $\theta=120°$. ¦ The axis is fixed: $Rx=x$ gives $(1,1,1)$. In a basis with that axis as $z$, the matrix is an ordinary rotation with trace $1+2\cos\theta$. The trace does not depend on the basis: $1+2\cos\theta=0$, so $\theta=120°$.
. Masuk akal: $x\to y\to z\to x$, dan $R^3=I$. ¦ It makes sense: $x\to y\to z\to x$, and $R^3=I$.
}
? $A$ dan $B$ serupa. Yang **belum tentu** sama? ¦ $A$ and $B$ are similar. Which need **not** be equal?
+ Vektor eigen ¦ Eigenvectors
- Nilai eigen ¦ Eigenvalues
- Trace
- Rank
^ Vektor eigen ikut berganti koordinat: $M^{-1}x$. ¦ Eigenvectors change coordinates: $M^{-1}x$.
? Mana yang **bukan** transformasi linear? ¦ Which is **not** a linear transformation?
+ $T(v)=v+(1,0)$
- $T(v)=(v_2,v_1)$
- $T(f)=\int_0^1f$
- $T(A)=A^T$
^ $T(0)$ harus 0. Geseran itu afin. ¦ $T(0)$ must be 0. A shift is affine.
? $J=\begin{bmatrix}1&1\\0&1\end{bmatrix}$. $J^{100}$?
+ $\begin{bmatrix}1&100\\0&1\end{bmatrix}$
- $J$
- $\begin{bmatrix}1&2^{99}\\0&1\end{bmatrix}$
- $\begin{bmatrix}100&100\\0&100\end{bmatrix}$
^ $(I+N)^{100}=I+100N$ karena $N^2=0$. Tumbuh, walau semua $|\lambda|=1$. ¦ $(I+N)^{100}=I+100N$ since $N^2=0$. It grows, although all $|\lambda|=1$.
? $A^2-5A+6I=0$. $A^{-1}$?
+ $\frac{5I-A}6$
- $\frac{A-5I}6$
- $5A-6I$
- $6I-5A$
^ $A(5I-A)=6I$.
? Kapan matriks $2\times2$ dengan $\lambda$ berulang bisa didiagonalkan? ¦ When can a $2\times2$ matrix with a repeated $\lambda$ be diagonalised?
+ Hanya kalau ia $\lambda I$ ¦ Only if it is $\lambda I$
- Selalu ¦ Always
- Nggak pernah ¦ Never
- Kalau $\lambda\ne0$ ¦ If $\lambda\ne0$
^ $M(\lambda I)M^{-1}=\lambda I$.
? Kolom kedua matriks $T(p)=p'+p$ di basis $1,x,x^2$? ¦ The second column of $T(p)=p'+p$ in the basis $1,x,x^2$?
+ $(1,1,0)$
- $(0,1,0)$
- $(1,0,0)$
- $(0,1,1)$
^ $T(x)=1+x$.
`),

lesson('la-numerik', 'la-lanjut', 'Aljabar linear numerik ¦ Numerical linear algebra', 'Jawaban yang benar di kertas bisa salah di komputer. Bilangan kondisi memberi tahu seberapa jauh. ¦ An answer that is right on paper can be wrong on a computer. The condition number says by how much.', String.raw`
. Komputer menyimpan sekitar 16 angka. Biasanya cukup. Tapi ada matriks yang memakan 13 di antaranya dalam satu kali ‹solve›, dan nggak ada pesan error yang muncul. ¦ A computer keeps about 16 digits. That is usually plenty. But some matrices eat 13 of them in a single ‹solve›, and no error message appears.
# Bilangan kondisi ¦ The condition number
= \kappa(A)=\lVert A\rVert\,\lVert A^{-1}\rVert=\frac{\sigma_{\max}}{\sigma_{\min}}
{! Galat relatif di $b$ membesar paling banyak $\kappa(A)$ kali di $x$. ¦ A relative error in $b$ grows by at most $\kappa(A)$ in $x$.
. **Asumsi:** $A$ punya invers, $Ax=b\ne0$, dan $A(x+\delta x)=b+\delta b$. Normanya $\lVert A\rVert=\max\frac{\lVert Ax\rVert}{\lVert x\rVert}$. ¦ **Assumption:** $A$ is invertible, $Ax=b\ne0$, and $A(x+\delta x)=b+\delta b$. The norm is $\lVert A\rVert=\max\frac{\lVert Ax\rVert}{\lVert x\rVert}$.
. $\delta x=A^{-1}\delta b$ memberi $\lVert\delta x\rVert\le\lVert A^{-1}\rVert\lVert\delta b\rVert$. Dan $\lVert b\rVert\le\lVert A\rVert\lVert x\rVert$. Kalikan: ¦ $\delta x=A^{-1}\delta b$ gives $\lVert\delta x\rVert\le\lVert A^{-1}\rVert\lVert\delta b\rVert$. And $\lVert b\rVert\le\lVert A\rVert\lVert x\rVert$. Multiply:
= \frac{\lVert\delta x\rVert}{\lVert x\rVert}\le\kappa(A)\,\frac{\lVert\delta b\rVert}{\lVert b\rVert}\quad\blacksquare
. **Batas berlakunya:** ini kasus terburuk, tercapai saat $b$ searah $u_{\max}$ dan $\delta b$ searah $u_{\min}$. $\kappa$ milik **masalahnya**, bukan algoritmanya. Algoritma yang buruk bisa menambah galat bahkan saat $\kappa$ kecil. ¦ **Where it stops:** this is the worst case, reached when $b$ is along $u_{\max}$ and $\delta b$ along $u_{\min}$. $\kappa$ belongs to the **problem**, not the algorithm. A bad algorithm can add errors even when $\kappa$ is small.
}
. Aturan praktis: kamu kehilangan sekitar $\log_{10}\kappa$ angka. ¦ Rule of thumb: you lose about $\log_{10}\kappa$ digits.
{= $A=\begin{bmatrix}1&1\\1&1.0001\end{bmatrix}$. Bandingkan solusi untuk $b=(2,\,2.0001)$ dan $(2,\,2.0002)$. ¦ $A=\begin{bmatrix}1&1\\1&1.0001\end{bmatrix}$. Compare the solutions for $b=(2,\,2.0001)$ and $(2,\,2.0002)$.
. Yang pertama $(1,1)$. Yang kedua $(0,2)$. Perubahan 0.0035% di $b$ mengubah $x$ 100%: diperbesar 28 000 kali. ¦ The first is $(1,1)$. The second is $(0,2)$. A change of 0.0035% in $b$ changed $x$ by 100%: amplified 28,000 times.
. $\kappa=\frac{\sigma_{\max}}{\sigma_{\min}}\approx\frac{2.00005}{0.00005}=40\,002$, jadi masih di bawah batas. Geometrinya dua garis yang nyaris sejajar: titik potongnya lari jauh kalau salah satunya digeser sedikit. ¦ $\kappa=\frac{\sigma_{\max}}{\sigma_{\min}}\approx\frac{2.00005}{0.00005}=40\,002$, so this is within the bound. Geometrically, two nearly parallel lines: their crossing point runs far when either moves slightly.
}
# Pivot yang kecil ¦ Small pivots
{= Selesaikan $10^{-20}x+y=1$, $x+y=2$ di komputer. ¦ Solve $10^{-20}x+y=1$, $x+y=2$ on a computer.
. Jawaban sebenarnya hampir tepat $(1,1)$, dan $\kappa\approx2.6$: masalahnya sehat. ¦ The true answer is almost exactly $(1,1)$, and $\kappa\approx2.6$: the problem is healthy.
$ pivot.py
> pivot
. Tanpa tukar baris, pengalinya $10^{20}$ dan angka 2 lenyap saat $2-10^{20}$ dibulatkan. Tukar supaya pivotnya yang terbesar di kolomnya (**partial pivoting**), dan semuanya beres. ¦ Without a row swap the multiplier is $10^{20}$, and the 2 vanishes when $2-10^{20}$ is rounded. Swap so that the pivot is the largest in its column (**partial pivoting**), and all is well.
. Matriks Hilbert $h_{ij}=\frac1{i+j-1}$ cerita lain: di sana $\kappa$-nya sendiri yang raksasa, dan pivoting nggak menolong. ¦ The Hilbert matrix $h_{ij}=\frac1{i+j-1}$ is another story: there $\kappa$ itself is huge, and pivoting does not help.
}
# Metode iteratif ¦ Iterative methods
. Untuk sejuta variabel, $\frac{n^3}3$ mustahil. Tapi kalau matriksnya nyaris kosong, $Ax$ murah. Mulai dari tebakan, perbaiki terus. Pecah $A=S-T$ dengan $S$ yang mudah: $Sx_{k+1}=Tx_k+b$. Jacobi memakai $S$ = diagonal $A$. ¦ For a million unknowns $\frac{n^3}3$ is impossible. But if the matrix is nearly empty, $Ax$ is cheap. Start from a guess and keep improving. Split $A=S-T$ with an easy $S$: $Sx_{k+1}=Tx_k+b$. Jacobi takes $S$ = the diagonal of $A$.
{! Iterasi $x_{k+1}=Mx_k+c$ konvergen dari semua titik awal tepat kalau semua $|\lambda(M)|<1$. Jacobi pasti konvergen kalau $A$ dominan diagonal: $|a_{ii}|>\sum_{j\ne i}|a_{ij}|$. ¦ The iteration $x_{k+1}=Mx_k+c$ converges from every start exactly when all $|\lambda(M)|<1$. Jacobi is certain to converge if $A$ is diagonally dominant: $|a_{ii}|>\sum_{j\ne i}|a_{ij}|$.
. **Asumsi:** ada titik tetap $x=Mx+c$. Untuk arah "tepat kalau", $M$ bisa didiagonalkan (dengan blok Jordan hasilnya sama). ¦ **Assumption:** there is a fixed point $x=Mx+c$. For the "exactly when" part, $M$ can be diagonalised (with Jordan blocks the result is the same).
. Galat $e_k=x_k-x$ memenuhi $e_{k+1}=Me_k$, jadi $e_k=M^ke_0=\sum c_i\lambda_i^kx_i$. Menuju nol untuk semua $e_0$ tepat kalau semua $|\lambda_i|<1$. ¦ The error $e_k=x_k-x$ obeys $e_{k+1}=Me_k$, so $e_k=M^ke_0=\sum c_i\lambda_i^kx_i$. It goes to zero for every $e_0$ exactly when all $|\lambda_i|<1$.
. Jacobi: $M=-D^{-1}(A-D)$. Misalkan $Mx=\lambda x$ dan $x_i$ komponen terbesarnya. $|\lambda||x_i|\le\sum_{j\ne i}\frac{|a_{ij}|}{|a_{ii}|}|x_j|<|x_i|$. $\blacksquare$ ¦ Jacobi: $M=-D^{-1}(A-D)$. Let $Mx=\lambda x$ and let $x_i$ be its largest component. $|\lambda||x_i|\le\sum_{j\ne i}\frac{|a_{ij}|}{|a_{ii}|}|x_j|<|x_i|$. $\blacksquare$
. **Batas berlakunya:** $K_n$ hanya dominan "lemah" ($2\ge1+1$). Ia tetap konvergen, tapi pelan: $\lambda=\cos\frac{\pi}{n+1}$, hampir 1 untuk $n$ besar. ¦ **Where it stops:** $K_n$ is only "weakly" dominant ($2\ge1+1$). It still converges, but slowly: $\lambda=\cos\frac{\pi}{n+1}$, close to 1 for large $n$.
}
. Untuk $A$ definit positif, menuruni $f=\frac12x^TAx-b^Tx$ bekerja lebih baik. Turunan paling curam mengecilkan galat $\frac{\kappa-1}{\kappa+1}$ per langkah, sedangkan **gradien konjugat** $\frac{\sqrt\kappa-1}{\sqrt\kappa+1}$, dan selesai tepat dalam $n$ langkah di aritmetika sempurna. ¦ For positive definite $A$, descending $f=\frac12x^TAx-b^Tx$ works better. Steepest descent shrinks the error by $\frac{\kappa-1}{\kappa+1}$ per step, **conjugate gradients** by $\frac{\sqrt\kappa-1}{\sqrt\kappa+1}$, and in exact arithmetic it finishes in $n$ steps.
& la-iterasi Batas galat kedua metode. Geser $\kappa$: akar kuadrat itu bedanya antara sejam dan semenit. ¦ Error bounds of both methods. Move $\kappa$: that square root is the difference between an hour and a minute.
# Tantangan ¦ Challenges
{ Buktikan $\kappa(A^TA)=\kappa(A)^2$. Kenapa itu membuat orang memakai QR untuk kuadrat terkecil? ¦ Prove $\kappa(A^TA)=\kappa(A)^2$. Why does that make people use QR for least squares?
. Nilai singular $A^TA$ adalah $\sigma_i^2$, jadi rasionya dikuadratkan. $\blacksquare$ Kalau $\kappa(A)=10^8$, persamaan normal punya $\kappa=10^{16}$: semua angka hilang. ¦ The singular values of $A^TA$ are $\sigma_i^2$, so the ratio is squared. $\blacksquare$ If $\kappa(A)=10^8$, the normal equations have $\kappa=10^{16}$: every digit is gone.
. $R\hat x=Q^Tb$ hanya memuat $\kappa(R)=\kappa(A)$, karena $Q$ menjaga panjang. Separuh angkanya selamat. ¦ $R\hat x=Q^Tb$ only involves $\kappa(R)=\kappa(A)$, since $Q$ preserves length. Half the digits survive.
}
{ Kamu mendapat $\hat x$ dengan sisa $r=b-A\hat x$ yang sangat kecil. Buktikan itu nggak menjamin $\hat x$ dekat ke $x$, dan beri contoh dari materi ini. Lalu buktikan $\hat x$ adalah solusi **tepat** dari masalah yang sedikit berbeda. ¦ You get an $\hat x$ with a tiny residual $r=b-A\hat x$. Prove that this does not guarantee $\hat x$ is close to $x$, with an example from this lesson. Then prove that $\hat x$ is the **exact** solution of a slightly different problem.
. $x-\hat x=A^{-1}r$ bisa sebesar $\frac{\lVert r\rVert}{\sigma_{\min}}$. Dengan $A$ di atas dan $b=(2,2.0001)$, tebakan $(0,2)$ punya sisa $(0,-0.0001)$ tapi galat $\sqrt2$. ¦ $x-\hat x=A^{-1}r$ can be as large as $\frac{\lVert r\rVert}{\sigma_{\min}}$. With the $A$ above and $b=(2,2.0001)$, the guess $(0,2)$ has residual $(0,-0.0001)$ but error $\sqrt2$.
. Ambil $E=\frac{r\hat x^T}{\hat x^T\hat x}$: $(A+E)\hat x=b-r+r=b$, dengan $\lVert E\rVert=\frac{\lVert r\rVert}{\lVert\hat x\rVert}$. $\blacksquare$ Kalau data $A$ sendiri diukur dengan ketelitian seburuk $E$, $\hat x$ sama sahnya dengan $x$. ¦ Take $E=\frac{r\hat x^T}{\hat x^T\hat x}$: $(A+E)\hat x=b-r+r=b$, with $\lVert E\rVert=\frac{\lVert r\rVert}{\lVert\hat x\rVert}$. $\blacksquare$ If the data in $A$ were measured no better than $E$, $\hat x$ is as legitimate as $x$.
}
{ Metode pangkat: kalikan vektor acak dengan $A$ berulang-ulang. Buktikan arahnya menuju vektor eigen dominan, cari kecepatannya, dan rancang cara menemukan nilai eigen yang **paling dekat ke 3**. ¦ The power method: multiply a random vector by $A$ again and again. Prove that its direction tends to the dominant eigenvector, find the speed, and design a way to find the eigenvalue **closest to 3**.
= A^kx_0=\lambda_1^k\left(c_1x_1+c_2\left(\tfrac{\lambda_2}{\lambda_1}\right)^kx_2+\dots\right)
. Kalau $|\lambda_1|>|\lambda_2|$ dan $c_1\ne0$, sisanya menyusut dengan $\left|\frac{\lambda_2}{\lambda_1}\right|$ per langkah. $\blacksquare$ ¦ If $|\lambda_1|>|\lambda_2|$ and $c_1\ne0$, the rest shrinks by $\left|\frac{\lambda_2}{\lambda_1}\right|$ per step. $\blacksquare$
. Yang paling dekat ke 3: pakai $(A-3I)^{-1}$, yang nilai eigennya $\frac1{\lambda-3}$. Yang terdekat jadi yang **terbesar**, dengan jarak yang jauh. Tiap langkah cuma satu ‹solve› dengan LU yang sama. Kalau 3-nya diperbarui terus dengan tebakan terbaru, konvergensinya jadi kubik untuk matriks simetris. ¦ Closest to 3: use $(A-3I)^{-1}$, whose eigenvalues are $\frac1{\lambda-3}$. The closest becomes the **largest**, by a wide margin. Each step is one ‹solve› with the same LU. If the 3 is updated with the newest estimate, convergence becomes cubic for symmetric matrices.
}
? $\kappa(A)=10^{10}$, komputer dengan 16 angka. Berapa angka $x$ yang bisa dipercaya? ¦ $\kappa(A)=10^{10}$ on a 16-digit computer. How many digits of $x$ can you trust?
+ Sekitar 6 ¦ About 6
- Sekitar 10 ¦ About 10
- 16
- 0
^ $16-10$.
? $\kappa$ matriks ortogonal? ¦ $\kappa$ of an orthogonal matrix?
+ 1
- 0
- $n$
- Tak hingga ¦ Infinite
^ Semua $\sigma=1$. Terbaik yang mungkin. ¦ All $\sigma=1$. The best possible.
? $\kappa(1000A)$ dibanding $\kappa(A)$? ¦ $\kappa(1000A)$ compared with $\kappa(A)$?
+ Sama ¦ The same
- 1000 kali ¦ 1000 times larger
- $\frac1{1000}$ kali ¦ 1000 times smaller
- $10^6$ kali ¦ $10^6$ times larger
^ Rasionya nggak berubah, walau determinannya berubah drastis. ¦ The ratio is unchanged, though the determinant changes drastically.
? Partial pivoting memilih? ¦ Partial pivoting picks?
+ Isi terbesar (nilai mutlak) di kolom, di bawah pivot ¦ The largest entry (in size) in the column, at or below the pivot
- Isi terkecil yang bukan nol ¦ The smallest nonzero entry
- Isi terbesar di seluruh matriks ¦ The largest entry in the whole matrix
- Baris secara acak ¦ A random row
^ Supaya semua pengalinya $\le1$. Mencari di seluruh matriks namanya complete pivoting. ¦ So that all multipliers are $\le1$. Searching the whole matrix is complete pivoting.
? Jacobi punya $\lambda=0.9$. Berapa langkah untuk satu angka desimal lagi? ¦ Jacobi has $\lambda=0.9$. How many steps for one more decimal digit?
+ 22
- 9
- 10
- 1
^ $\frac{1}{-\log_{10}0.9}=21.9$.
? Kenapa ‹inv(A) @ b› dihindari? ¦ Why avoid ‹inv(A) @ b›?
+ Lebih mahal dan biasanya kurang teliti dari ‹solve› ¦ It costs more and is usually less accurate than ‹solve›
- Hasilnya selalu salah ¦ It is always wrong
- Inversnya biasanya nggak ada ¦ The inverse usually does not exist
- Python nggak punya ‹inv› ¦ Python has no ‹inv›
^ Tiga kali kerjanya LU, dan matriks nyaris kosong jadi penuh. ¦ Three times the work of LU, and a nearly empty matrix becomes full.
`),
];
