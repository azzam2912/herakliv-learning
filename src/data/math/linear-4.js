// Linear algebra 13–15: the SVD, change of basis, numerical linear algebra. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const BEYOND = [
lesson('la-svd', 'la-lanjut', 'SVD: tiap matriks adalah putar, regang, putar ¦ The SVD: every matrix is turn, stretch, turn', 'Bab ini menjelaskan dekomposisi nilai singular, faktorisasi yang ada untuk setiap matriks, dan cara memakainya untuk menyimpan data dengan kehilangan sesedikit mungkin. ¦ This chapter explains the singular value decomposition, the factorisation that exists for every matrix, and how to use it to store data with the least possible loss.', String.raw`
. [Nilai eigen](#/math/lessons/la-eigen) punya dua kekurangan. Matriksnya harus persegi, dan vektor-vektor eigennya bisa miring atau kurang. Tetapi data yang kita punya sering berbentuk tabel yang tidak persegi: foto, hasil pengukuran, penilaian film. Kita ingin sebuah alat yang selalu bekerja. ¦ [Eigenvalues](#/math/lessons/la-eigen) have two drawbacks. The matrix must be square, and the eigenvectors may be slanted or too few. But the data we have often come as tables that are not square: photographs, measurements, film ratings. We want a tool that always works.
. Kuncinya adalah memakai **dua** basis ortonormal: satu untuk masukan dan satu lagi untuk keluaran. Vektor $v_i$ dari basis yang pertama lalu dikirim oleh $A$ ke kelipatan dari vektor $u_i$ di basis yang kedua. ¦ The key is to use **two** orthonormal bases: one for the input and another for the output. $A$ then sends the vector $v_i$ of the first basis to a multiple of the vector $u_i$ of the second.
: Nilai singular ¦ Singular values :: bilangan $\sigma_i>0$ (sigma) di $Av_i=\sigma_iu_i$, diurutkan dari yang terbesar: $\sigma_1\ge\sigma_2\ge\dots\ge\sigma_r>0$. Banyaknya sama dengan rank $r$. ¦ the numbers $\sigma_i>0$ (sigma) in $Av_i=\sigma_iu_i$, ordered from the largest: $\sigma_1\ge\sigma_2\ge\dots\ge\sigma_r>0$. There are as many as the rank $r$.
: Dekomposisi nilai singular (SVD) ¦ Singular value decomposition (SVD) :: faktorisasi $A=U\Sigma V^T$. Kolom-kolom $U$ adalah $u_i$, kolom-kolom $V$ adalah $v_i$, keduanya [ortogonal](#/math/lessons/la-qr), dan $\Sigma$ (sigma besar) punya $\sigma_i$ di diagonal dan nol di tempat lain. ¦ the factorisation $A=U\Sigma V^T$. The columns of $U$ are the $u_i$, those of $V$ the $v_i$, both are [orthogonal](#/math/lessons/la-qr), and $\Sigma$ (capital sigma) has the $\sigma_i$ on its diagonal and zeros elsewhere.
= Av_i=\sigma_iu_i,\qquad A=U\Sigma V^T=\sum_{i=1}^r\sigma_iu_iv_i^T
. Dibaca dari kanan: $V^T$ memutar (atau mencerminkan), $\Sigma$ meregangkan sepanjang sumbu-sumbu koordinat, dan $U$ memutar lagi. Karena itu $A$ mengubah bola dengan jari-jari 1 menjadi sebuah elipsoid, dengan setengah sumbu $\sigma_i$ searah $u_i$. ¦ Read from the right: $V^T$ rotates (or reflects), $\Sigma$ stretches along the coordinate axes, and $U$ rotates again. So $A$ turns a ball of radius 1 into an ellipsoid with half-axes $\sigma_i$ along $u_i$.
# Mengapa selalu ada ¦ Why it always exists
{! Setiap matriks real $A$ berukuran $m\times n$ punya SVD. ¦ Every real $m\times n$ matrix $A$ has an SVD.
. **Asumsi:** kita hanya memakai [teorema spektral](#/math/lessons/la-simetris) untuk matriks simetris. ¦ **Assumption:** we use only the [spectral theorem](#/math/lessons/la-simetris) for symmetric matrices.
. **Langkah 1: cari $v_i$.** $A^TA$ simetris dan semidefinit positif, jadi ada basis ortonormal $v_1,\dots,v_n$ dengan $A^TAv_i=\sigma_i^2v_i$ dan $\sigma_i\ge0$. ¦ **Step 1: find the $v_i$.** $A^TA$ is symmetric and positive semidefinite, so there is an orthonormal basis $v_1,\dots,v_n$ with $A^TAv_i=\sigma_i^2v_i$ and $\sigma_i\ge0$.
. **Langkah 2: buat $u_i$.** Untuk $\sigma_i>0$ ambil $u_i=\frac{Av_i}{\sigma_i}$. Mereka ternyata ortonormal, karena untuk $i\ne j$ hasil ini nol dan untuk $i=j$ hasilnya 1: ¦ **Step 2: make the $u_i$.** For $\sigma_i>0$ take $u_i=\frac{Av_i}{\sigma_i}$. They turn out to be orthonormal, because this is zero for $i\ne j$ and 1 for $i=j$:
= u_i^Tu_j=\frac{v_i^TA^TAv_j}{\sigma_i\sigma_j}=\frac{\sigma_j^2\,v_i^Tv_j}{\sigma_i\sigma_j}
. **Langkah 3: yang nol.** Untuk $\sigma_i=0$ berlaku $\lVert Av_i\rVert^2=v_i^TA^TAv_i=0$, jadi $Av_i=0$. Lengkapi $u$ menjadi basis $\mathbb R^m$ dengan Gram-Schmidt. ¦ **Step 3: the zeros.** For $\sigma_i=0$ we have $\lVert Av_i\rVert^2=v_i^TA^TAv_i=0$, so $Av_i=0$. Complete the $u$ to a basis of $\mathbb R^m$ by Gram-Schmidt.
. **Langkah 4: kumpulkan.** Kolom demi kolom $AV=U\Sigma$. Karena $V^{-1}=V^T$, $A=U\Sigma V^T$. $\blacksquare$ ¦ **Step 4: collect.** Column by column $AV=U\Sigma$. As $V^{-1}=V^T$, $A=U\Sigma V^T$. $\blacksquare$
. **Batas berlakunya:** nilai-nilai singularnya tunggal, tetapi $u_i$ dan $v_i$ boleh dibalik tandanya bersama-sama. Kalau ada dua $\sigma$ yang sama, arahnya boleh diputar. Untuk matriks kompleks $T$ diganti dengan $H$. ¦ **Where it stops:** the singular values are unique, but $u_i$ and $v_i$ may change sign together. If two $\sigma$ are equal, their directions may be rotated. For complex matrices $T$ is replaced by $H$.
}
. [Keempat subruang](#/math/lessons/la-subruang) langsung bisa dibaca. $v_1,\dots,v_r$ adalah basis ruang baris, dan $v$ yang lain basis nullspace. $u_1,\dots,u_r$ adalah basis ruang kolom, dan $u$ yang lain basis nullspace kiri. ¦ The [four subspaces](#/math/lessons/la-subruang) can be read off at once. $v_1,\dots,v_r$ is a basis of the row space, and the other $v$ of the nullspace. $u_1,\dots,u_r$ is a basis of the column space, and the other $u$ of the left nullspace.
{= Cari SVD dari $A=\begin{bmatrix}3&0\\4&5\end{bmatrix}$. ¦ Find the SVD of $A=\begin{bmatrix}3&0\\4&5\end{bmatrix}$.
. **Nilai singularnya.** $A^TA=\begin{bmatrix}25&20\\20&25\end{bmatrix}$ punya nilai eigen 45 dan 5. Jadi $\sigma_1=3\sqrt5=6.71$ dan $\sigma_2=\sqrt5=2.24$. ¦ **The singular values.** $A^TA=\begin{bmatrix}25&20\\20&25\end{bmatrix}$ has the eigenvalues 45 and 5. So $\sigma_1=3\sqrt5=6.71$ and $\sigma_2=\sqrt5=2.24$.
. **Vektor masukannya.** $v_1=\frac{1}{\sqrt2}(1,1)$ dan $v_2=\frac{1}{\sqrt2}(-1,1)$. ¦ **The input vectors.** $v_1=\frac{1}{\sqrt2}(1,1)$ and $v_2=\frac{1}{\sqrt2}(-1,1)$.
. **Vektor keluarannya.** $Av_1=\frac1{\sqrt2}(3,9)$ memberi $u_1=\frac1{\sqrt{10}}(1,3)$, dan dengan cara yang sama $u_2=\frac1{\sqrt{10}}(-3,1)$. ¦ **The output vectors.** $Av_1=\frac1{\sqrt2}(3,9)$ gives $u_1=\frac1{\sqrt{10}}(1,3)$, and in the same way $u_2=\frac1{\sqrt{10}}(-3,1)$.
. **Periksa.** $\sigma_1\sigma_2=15=\det A$. Nilai eigen $A$ adalah 3 dan 5. Mereka berbeda dari $\sigma$, tetapi selalu terletak di antaranya: $\sigma_{\min}\le|\lambda|\le\sigma_{\max}$. ¦ **Check.** $\sigma_1\sigma_2=15=\det A$. The eigenvalues of $A$ are 3 and 5. They differ from the $\sigma$, but always lie between them: $\sigma_{\min}\le|\lambda|\le\sigma_{\max}$.
}
# Aproksimasi terbaik ¦ The best approximation
. Kalau hanya beberapa $\sigma$ yang besar, suku-suku yang lain di $\sum\sigma_iu_iv_i^T$ hampir tidak berarti. Kita bisa membuangnya dan menyimpan jauh lebih sedikit bilangan. Untuk mengatakan seberapa besar kesalahannya kita membutuhkan jarak antara dua matriks. ¦ If only a few $\sigma$ are large, the other terms in $\sum\sigma_iu_iv_i^T$ hardly matter. We can drop them and store far fewer numbers. To say how large the mistake is we need a distance between two matrices.
: Norma matriks ¦ Matrix norm :: $\lVert M\rVert_2$ adalah regangan terbesar yang bisa dilakukan $M$, yaitu nilai terbesar dari $\frac{\lVert Mx\rVert}{\lVert x\rVert}$. Dari gambar elipsoidnya itu sama dengan $\sigma_1$ dari $M$. ¦ $\lVert M\rVert_2$ is the largest stretch $M$ can produce, that is, the largest value of $\frac{\lVert Mx\rVert}{\lVert x\rVert}$. From the picture of the ellipsoid this equals $\sigma_1$ of $M$.
{! (Eckart-Young) Di antara semua matriks dengan rank paling besar $k$, yang paling dekat dengan $A$ adalah $A_k=\sum_{i\le k}\sigma_iu_iv_i^T$, dan jaraknya $\lVert A-A_k\rVert_2=\sigma_{k+1}$. ¦ (Eckart-Young) Of all matrices of rank at most $k$, the closest to $A$ is $A_k=\sum_{i\le k}\sigma_iu_iv_i^T$, and its distance is $\lVert A-A_k\rVert_2=\sigma_{k+1}$.
. **Asumsi:** $k<r$, dan jaraknya diukur dengan norma di atas. ¦ **Assumption:** $k<r$, and distance is measured by the norm above.
. **Langkah 1: jarak $A_k$.** $A-A_k=\sum_{i>k}\sigma_iu_iv_i^T$ punya nilai singular $\sigma_{k+1},\sigma_{k+2},\dots$, jadi normanya $\sigma_{k+1}$. ¦ **Step 1: the distance of $A_k$.** $A-A_k=\sum_{i>k}\sigma_iu_iv_i^T$ has the singular values $\sigma_{k+1},\sigma_{k+2},\dots$, so its norm is $\sigma_{k+1}$.
. **Langkah 2: ambil saingan $B$** dengan rank paling besar $k$. Nullspace-nya berdimensi paling kecil $n-k$. Ruang yang direntang $v_1,\dots,v_{k+1}$ berdimensi $k+1$. Jumlah keduanya lebih dari $n$, jadi ada vektor $x$ dengan panjang 1 yang termasuk keduanya. ¦ **Step 2: take a rival $B$** of rank at most $k$. Its nullspace has dimension at least $n-k$. The space spanned by $v_1,\dots,v_{k+1}$ has dimension $k+1$. Together that is more than $n$, so there is a vector $x$ of length 1 that belongs to both.
. **Langkah 3: uji $x$ itu.** $Bx=0$, jadi ¦ **Step 3: test that $x$.** $Bx=0$, so
= \lVert(A-B)x\rVert^2=\lVert Ax\rVert^2=\sum_{i\le k+1}\sigma_i^2(v_i^Tx)^2\ge\sigma_{k+1}^2\quad\blacksquare
. **Batas berlakunya:** "paling dekat" di sini menurut sebuah rumus, bukan menurut mata manusia. Untuk foto JPEG biasanya lebih hemat, karena ia memakai basis tetap yang tidak perlu ikut disimpan. ¦ **Where it stops:** "closest" here is by a formula, not by the human eye. For photographs JPEG is usually more economical, because it uses a fixed basis that need not be stored.
}
{= Sebuah gambar $24\times48$ piksel ditulis sebagai matriks dengan terang setiap piksel sebagai isinya. Rank berapa yang cukup untuk mengenali gambarnya? ¦ An image of $24\times48$ pixels is written as a matrix with the brightness of each pixel as its entries. Which rank is enough to recognise the picture?
. Program ini mencari nilai-nilai singularnya satu per satu dengan metode pangkat, yang dijelaskan di [bab tentang aljabar linear numerik](#/math/lessons/la-numerik). Ia tidak memakai pustaka apa pun. ¦ This program finds the singular values one by one with the power method, which is explained in the [chapter on numerical linear algebra](#/math/lessons/la-numerik). It uses no library at all.
$ kompresi.py
> kompresi
. **Yang dihemat.** Setiap suku $\sigma_iu_iv_i^T$ membutuhkan $24+48+1$ bilangan, jadi rank $k$ menyimpan $73k$ bilangan, bukan $1152$. ¦ **What is saved.** Each term $\sigma_iu_iv_i^T$ takes $24+48+1$ numbers, so rank $k$ stores $73k$ numbers instead of $1152$.
. **Data mana yang cocok.** Sebuah persegi panjang yang sejajar dengan tepi gambar hanya membutuhkan rank 1, karena semua barisnya kelipatan dari satu baris. Lingkaran membutuhkan jauh lebih banyak. ¦ **Which data are suitable.** A rectangle parallel to the edges of the picture needs only rank 1, because all its rows are multiples of one row. A circle needs far more.
}
# Pseudoinvers ¦ The pseudoinverse
. Matriks yang tidak persegi atau singular tidak punya invers. Tetapi di setiap arah $v_i$ dengan $\sigma_i>0$ matriksnya hanya mengalikan dengan $\sigma_i$, dan itu bisa dibatalkan. ¦ A matrix that is not square, or singular, has no inverse. But along each direction $v_i$ with $\sigma_i>0$ the matrix only multiplies by $\sigma_i$, and that can be undone.
: Pseudoinvers ¦ Pseudoinverse :: matriks $A^+$ yang membatalkan setiap $\sigma_i>0$ dan mengirim sisanya ke nol. ¦ the matrix $A^+$ that undoes every $\sigma_i>0$ and sends the rest to zero.
= A^+=\sum_{i=1}^r\frac1{\sigma_i}v_iu_i^T,\qquad x^+=A^+b
. $x^+$ adalah penyelesaian [kuadrat terkecil](#/math/lessons/la-proyeksi) yang **terpendek**, untuk matriks apa pun. Rumusnya juga menunjukkan bahayanya: $\sigma_i$ yang hampir nol memperbesar derau di $b$ sebanyak $\frac1{\sigma_i}$ kali. Dalam praktik suku-suku seperti itu dibuang. ¦ $x^+$ is the **shortest** [least-squares](#/math/lessons/la-proyeksi) solution, for any matrix whatever. The formula also shows the danger: a $\sigma_i$ close to zero amplifies the noise in $b$ by a factor $\frac1{\sigma_i}$. In practice such terms are dropped.
# Ringkasan ¦ Summary
| Hal ¦ Item | Artinya ¦ Meaning |
| $A=U\Sigma V^T$ | Putar, regangkan, putar lagi ¦ Turn, stretch, turn again |
| $\sigma_i^2$ | Nilai eigen dari $A^TA$ ¦ Eigenvalues of $A^TA$ |
| $\sigma_1$ | Regangan terbesar, $\lVert A\rVert_2$ ¦ The largest stretch, $\lVert A\rVert_2$ |
| $A_k$ | Pendekatan terbaik dengan rank $k$ ¦ Best approximation of rank $k$ |
| $A^+$ | Memberi penyelesaian kuadrat terkecil yang terpendek ¦ Gives the shortest least-squares solution |
# Tantangan ¦ Challenges
{ **Dekomposisi polar.** Buktikan bahwa setiap matriks persegi $A$ bisa ditulis $A=QS$, dengan $Q$ ortogonal dan $S$ simetris semidefinit positif. Apa pasangannya untuk bilangan kompleks? ¦ **The polar decomposition.** Prove that every square matrix $A$ can be written $A=QS$, with $Q$ orthogonal and $S$ symmetric positive semidefinite. What is its counterpart for complex numbers?
. **Buktinya.** $A=U\Sigma V^T=(UV^T)(V\Sigma V^T)$. $UV^T$ hasil kali dua matriks ortogonal, jadi ortogonal. $V\Sigma V^T$ simetris dengan nilai eigen $\sigma_i\ge0$. $\blacksquare$ ¦ **The proof.** $A=U\Sigma V^T=(UV^T)(V\Sigma V^T)$. $UV^T$ is a product of two orthogonal matrices, so orthogonal. $V\Sigma V^T$ is symmetric with eigenvalues $\sigma_i\ge0$. $\blacksquare$
. **Pasangannya** adalah $z=e^{j\theta}r$: sebuah putaran dikalikan sebuah besar yang tidak negatif. Dalam mekanika bahan $S$ adalah regangan yang sebenarnya, dan $Q$ sebuah putaran yang tidak menimbulkan tegangan. ¦ **Its counterpart** is $z=e^{j\theta}r$: a rotation times a nonnegative size. In the mechanics of materials $S$ is the true strain, and $Q$ a rotation that causes no stress.
}
{ **Mencocokkan dua foto.** $p_k$ dan $q_k$ adalah titik-titik yang sama dari sebuah benda, diukur dari dua arah, dan keduanya punya titik pusat di titik asal. Cari matriks ortogonal $Q$ yang meminimumkan $\sum\lVert Qp_k-q_k\rVert^2$. ¦ **Matching two photographs.** $p_k$ and $q_k$ are the same points of an object, measured from two directions, and both have their centre at the origin. Find the orthogonal matrix $Q$ that minimises $\sum\lVert Qp_k-q_k\rVert^2$.
. **Yang harus dimaksimumkan.** Jabarkan kuadratnya. Panjang $Qp_k$ dan $q_k$ tetap, jadi kita harus memaksimumkan $\sum q_k^TQp_k=\operatorname{trace}(QM)$, dengan $M=\sum p_kq_k^T$. ¦ **What to maximise.** Expand the squares. The lengths of $Qp_k$ and $q_k$ are fixed, so we must maximise $\sum q_k^TQp_k=\operatorname{trace}(QM)$, with $M=\sum p_kq_k^T$.
. **Masukkan SVD** $M=U\Sigma V^T$. Maka $\operatorname{trace}(QU\Sigma V^T)=\operatorname{trace}(Z\Sigma)=\sum z_{ii}\sigma_i$, dengan $Z=V^TQU$. $Z$ ortogonal, jadi $|z_{ii}|\le1$, dan nilai terbesarnya dicapai kalau $Z=I$. Jadi $Q=VU^T$. $\blacksquare$ ¦ **Insert the SVD** $M=U\Sigma V^T$. Then $\operatorname{trace}(QU\Sigma V^T)=\operatorname{trace}(Z\Sigma)=\sum z_{ii}\sigma_i$, with $Z=V^TQU$. $Z$ is orthogonal, so $|z_{ii}|\le1$, and the largest value is reached when $Z=I$. So $Q=VU^T$. $\blacksquare$
. Kalau hasilnya sebuah cermin, dengan determinan $-1$, kita membalik tanda kolom terakhir dari $V$. Cara ini, algoritma Kabsch, dipakai untuk membandingkan bentuk protein dan peta buatan robot. ¦ If the result is a mirror, with determinant $-1$, we reverse the sign of the last column of $V$. This method, the Kabsch algorithm, is used to compare the shapes of proteins and the maps made by robots.
}
{ **Empat antena.** Sebuah pemancar dan sebuah penerima punya empat antena masing-masing. Yang diterima adalah $Hx+n$, dengan $x$ yang dikirim, $H$ matriks $4\times4$ dari kanalnya, dan $n$ derau dengan daya 1 di setiap antena. Tunjukkan bahwa SVD mengubahnya menjadi empat kanal yang terpisah. Kalau $\sigma=(3,2,1,0.1)$, bagaimana daya total 5 harus dibagi menjadi $p_1,\dots,p_4$ supaya kapasitas $\sum\log_2(1+\sigma_i^2p_i)$ terbesar? ¦ **Four antennas.** A transmitter and a receiver have four antennas each. What is received is $Hx+n$, with $x$ what is sent, $H$ the $4\times4$ matrix of the channel, and $n$ noise of power 1 at each antenna. Show that the SVD turns this into four separate channels. If $\sigma=(3,2,1,0.1)$, how should a total power of 5 be divided into $p_1,\dots,p_4$ to make the capacity $\sum\log_2(1+\sigma_i^2p_i)$ largest?
. **Pisahkan kanalnya.** Kirim $x=Vs$, dan kalikan yang diterima dengan $U^T$. Hasilnya $U^T(HVs+n)=\Sigma s+U^Tn$. Kedua matriks itu ortogonal, jadi daya yang dikirim dan daya deraunya tidak berubah. ¦ **Separate the channels.** Send $x=Vs$, and multiply what is received by $U^T$. The result is $U^T(HVs+n)=\Sigma s+U^Tn$. Both matrices are orthogonal, so the power sent and the power of the noise do not change.
. **Bagi dayanya.** [Pengali Lagrange](#/math/lessons/mv-lagrange) memberi $p_i=\mu-\frac1{\sigma_i^2}$, atau 0 kalau itu negatif. Ini seperti menuang air ke dalam wadah dengan lantai $\frac1{\sigma_i^2}$ sampai tinggi $\mu$ yang sama. Lantainya $\frac19$, $\frac14$, $1$ dan $100$. ¦ **Divide the power.** A [Lagrange multiplier](#/math/lessons/mv-lagrange) gives $p_i=\mu-\frac1{\sigma_i^2}$, or 0 if that is negative. It is like pouring water into a vessel with floors $\frac1{\sigma_i^2}$ up to one common level $\mu$. The floors are $\frac19$, $\frac14$, $1$ and $100$.
. **Angkanya.** Dengan tiga kanal $3\mu=5+\frac19+\frac14+1$, jadi $\mu=2.120$. Itu di bawah 100, jadi kanal keempat memang tetap kosong. $p=(2.009,\,1.870,\,1.120,\,0)$, dan kapasitasnya $\log_2(9\mu)+\log_2(4\mu)+\log_2\mu=8.42$ bit per simbol. ¦ **The numbers.** With three channels $3\mu=5+\frac19+\frac14+1$, so $\mu=2.120$. That is below 100, so the fourth channel indeed stays empty. $p=(2.009,\,1.870,\,1.120,\,0)$, and the capacity is $\log_2(9\mu)+\log_2(4\mu)+\log_2\mu=8.42$ bits per symbol.
}
? Berapa nilai-nilai singular sebuah matriks ortogonal? ¦ What are the singular values of an orthogonal matrix?
+ Semuanya 1 ¦ All of them are 1
- $\pm1$
- Sama dengan nilai eigennya ¦ The same as its eigenvalues
- Semuanya berbeda ¦ All of them differ
^ $Q^TQ=I$ hanya punya nilai eigen 1. Nilai singular tidak pernah negatif. ¦ $Q^TQ=I$ has only the eigenvalue 1. Singular values are never negative.
? Bagaimana rank $A$ dibaca dari SVD-nya? ¦ How is the rank of $A$ read from its SVD?
+ Banyaknya $\sigma$ yang bukan nol ¦ The number of nonzero $\sigma$
- Jumlah semua $\sigma$ ¦ The sum of all $\sigma$
- Nilai $\sigma_1$ ¦ The value of $\sigma_1$
- Banyaknya kolom $U$ ¦ The number of columns of $U$
^ $U$ dan $V$ punya invers, jadi $A$ dan $\Sigma$ punya rank yang sama. ¦ $U$ and $V$ have inverses, so $A$ and $\Sigma$ have the same rank.
? $A$ punya nilai singular $10$, $5$ dan $0.1$. Berapa jarak terkecil dari $A$ ke sebuah matriks dengan rank 2? ¦ $A$ has the singular values $10$, $5$ and $0.1$. What is the smallest distance from $A$ to a matrix of rank 2?
+ 0.1
- 5
- 5.1
- 0.01
^ Menurut teorema Eckart-Young jaraknya $\sigma_3$. ¦ By the Eckart-Young theorem the distance is $\sigma_3$.
? $A$ simetris. Apa hubungan nilai singularnya dengan nilai eigennya? ¦ $A$ is symmetric. How are its singular values related to its eigenvalues?
+ $\sigma_i=|\lambda_i|$
- $\sigma_i=\lambda_i$, selalu ¦ $\sigma_i=\lambda_i$, always
- $\sigma_i=\lambda_i^2$
- Tidak ada hubungannya ¦ They are not related
^ $A^TA=A^2$ punya nilai eigen $\lambda_i^2$, dan $\sigma_i$ akarnya yang tidak negatif. ¦ $A^TA=A^2$ has the eigenvalues $\lambda_i^2$, and $\sigma_i$ is their nonnegative root.
? Dengan apa jumlah kuadrat semua isi $A$, $\sum_{i,j}a_{ij}^2$, selalu sama? ¦ What does the sum of the squares of all entries of $A$, $\sum_{i,j}a_{ij}^2$, always equal?
+ $\sum\sigma_i^2$
- $\sigma_1^2$
- $(\sum\sigma_i)^2$
- $\sum\lambda_i^2$
^ Keduanya sama dengan $\operatorname{trace}(A^TA)$. ¦ Both equal $\operatorname{trace}(A^TA)$.
? Apa pseudoinvers dari $\begin{bmatrix}2&0\\0&0\end{bmatrix}$? ¦ What is the pseudoinverse of $\begin{bmatrix}2&0\\0&0\end{bmatrix}$?
+ $\begin{bmatrix}\frac12&0\\0&0\end{bmatrix}$
- $\begin{bmatrix}\frac12&0\\0&\infty\end{bmatrix}$
- $\begin{bmatrix}2&0\\0&0\end{bmatrix}$
- Matriks ini tidak punya pseudoinvers ¦ This matrix has no pseudoinverse
^ $\sigma_1=2$ dibatalkan, dan arah yang dikirim ke nol tetap dikirim ke nol. ¦ $\sigma_1=2$ is undone, and the direction that is sent to zero stays at zero.
`),

lesson('la-ganti-basis', 'la-lanjut', 'Transformasi, ganti basis, dan bentuk Jordan ¦ Transformations, change of basis and the Jordan form', 'Bab ini menjelaskan bahwa satu transformasi linear punya banyak matriks, satu untuk setiap basis, dan apa yang tetap sama di semua matriks itu. ¦ This chapter explains that one linear transformation has many matrices, one for each basis, and what stays the same in all of them.', String.raw`
. Memutar sebuah gambar 30° adalah sebuah gerakan. Gerakan itu tidak tahu apa pun tentang sumbu $x$ dan $y$. Bilangan-bilangan di matriksnya baru muncul setelah kita memilih sebuah [basis](#/math/lessons/la-basis). Orang lain dengan basis lain mendapat bilangan lain untuk gerakan yang sama. Jadi kita boleh memilih basis yang membuat matriksnya sesederhana mungkin. ¦ Turning a picture by 30° is a movement. The movement knows nothing about $x$ and $y$ axes. The numbers in its matrix appear only after we have chosen a [basis](#/math/lessons/la-basis). Someone else with another basis gets other numbers for the same movement. So we are free to choose the basis that makes the matrix as simple as possible.
# Dari transformasi ke matriks ¦ From transformation to matrix
: Transformasi linear ¦ Linear transformation :: aturan $T$ yang mengirim vektor ke vektor dan menghormati campuran: $T(cu+dv)=c\,T(u)+d\,T(v)$ untuk semua vektor $u$, $v$ dan bilangan $c$, $d$. ¦ a rule $T$ that sends vectors to vectors and respects mixtures: $T(cu+dv)=c\,T(u)+d\,T(v)$ for all vectors $u$, $v$ and numbers $c$, $d$.
. Kalau kita tahu ke mana $T$ mengirim setiap anggota basis $v_1,\dots,v_n$, kita tahu ke mana ia mengirim setiap campuran mereka, jadi semuanya. Itulah yang dicatat matriksnya: **kolom ke-$j$ berisi koordinat dari $T(v_j)$.** ¦ If we know where $T$ sends each member of a basis $v_1,\dots,v_n$, we know where it sends every mixture of them, so everything. That is what its matrix records: **column $j$ holds the coordinates of $T(v_j)$.**
{= Menurunkan sebuah polinom adalah transformasi linear. Tulis matriksnya, $D$, untuk polinom berderajat paling tinggi 3 dengan basis $1,x,x^2,x^3$. Apa nullspace, ruang kolom dan nilai eigennya? ¦ Differentiating a polynomial is a linear transformation. Write its matrix, $D$, for polynomials of degree at most 3 with the basis $1,x,x^2,x^3$. What are its nullspace, its column space and its eigenvalues?
. **Kolom demi kolom.** Turunan $1$ adalah $0$, turunan $x$ adalah $1$, turunan $x^2$ adalah $2x$, dan turunan $x^3$ adalah $3x^2$: ¦ **Column by column.** The derivative of $1$ is $0$, that of $x$ is $1$, that of $x^2$ is $2x$, and that of $x^3$ is $3x^2$:
= D=\begin{bmatrix}0&1&0&0\\0&0&2&0\\0&0&0&3\\0&0&0&0\end{bmatrix}
. **Kedua subruangnya.** Nullspace-nya berisi semua konstanta, dan ruang kolomnya semua polinom berderajat paling tinggi 2. Dimensinya $1+3=4$, seperti seharusnya. ¦ **The two subspaces.** Its nullspace contains all constants, and its column space all polynomials of degree at most 2. Their dimensions are $1+3=4$, as they should be.
. **Nilai eigennya.** Matriksnya segitiga, jadi semuanya 0. Hanya konstanta yang menjadi vektor eigen, jadi $D$ **tidak bisa** didiagonalkan. Setelah diturunkan empat kali tidak ada yang tersisa: $D^4=0$. ¦ **The eigenvalues.** The matrix is triangular, so all are 0. Only the constants are eigenvectors, so $D$ **cannot** be diagonalised. After differentiating four times nothing is left: $D^4=0$.
. **Ruangnya menentukan.** Kalau ruangnya juga memuat fungsi $e^{\lambda x}$, turunannya $\lambda e^{\lambda x}$, dan setiap bilangan $\lambda$ menjadi nilai eigen. ¦ **The space decides.** If the space also contains the functions $e^{\lambda x}$, their derivative is $\lambda e^{\lambda x}$, and every number $\lambda$ becomes an eigenvalue.
}
# Matriks yang serupa ¦ Similar matrices
. Bagaimana matriksnya berubah kalau basisnya diganti? Tulis anggota-anggota basis yang baru, dengan koordinat yang lama, sebagai kolom-kolom sebuah matriks $M$. Kalau $y$ berisi koordinat sebuah vektor di basis yang baru, koordinat lamanya $My$. Sekarang baca $M^{-1}AM$ dari kanan: ubah ke koordinat lama, terapkan $A$, dan kembali ke koordinat baru. ¦ How does the matrix change when the basis is changed? Write the members of the new basis, in the old coordinates, as the columns of a matrix $M$. If $y$ holds the coordinates of a vector in the new basis, its old coordinates are $My$. Now read $M^{-1}AM$ from the right: convert to old coordinates, apply $A$, and return to new coordinates.
: Matriks yang serupa ¦ Similar matrices :: dua matriks persegi $A$ dan $B$ dengan $B=M^{-1}AM$ untuk suatu $M$ yang punya invers. Keduanya menggambarkan transformasi yang sama di dua basis. ¦ two square matrices $A$ and $B$ with $B=M^{-1}AM$ for some $M$ that has an inverse. Both describe the same transformation in two bases.
. [Diagonalisasi](#/math/lessons/la-eigen) adalah sebuah contohnya: di basis vektor eigen matriksnya menjadi $\Lambda$. ¦ [Diagonalisation](#/math/lessons/la-eigen) is an example: in the basis of eigenvectors the matrix becomes $\Lambda$.
{! Matriks yang serupa punya persamaan karakteristik yang sama. Jadi nilai eigen, trace, determinan dan rank-nya sama. ¦ Similar matrices have the same characteristic equation. So their eigenvalues, trace, determinant and rank agree.
. **Asumsi:** $B=M^{-1}AM$. ¦ **Assumption:** $B=M^{-1}AM$ with an invertible $M$.
. **Langkah 1: polinomnya.** Determinan dari hasil kali adalah hasil kali determinannya, dan $\det M^{-1}\det M=1$: ¦ **Step 1: the polynomial.** The determinant of a product is the product of the determinants, and $\det M^{-1}\det M=1$:
= \det(B-\lambda I)=\det\bigl(M^{-1}(A-\lambda I)M\bigr)=\det(A-\lambda I)
. **Langkah 2: yang mengikuti.** Nilai eigen adalah akar polinom itu, dan trace serta determinan adalah jumlah dan hasil kali akar-akarnya. Rank tidak berubah kalau kita mengalikan dengan matriks yang punya invers. $\blacksquare$ ¦ **Step 2: what follows.** The eigenvalues are the roots of that polynomial, and the trace and the determinant are the sum and the product of those roots. The rank does not change when we multiply by matrices with an inverse. $\blacksquare$
. **Artinya.** Bilangan-bilangan ini milik transformasinya sendiri, bukan milik pilihan basisnya. ¦ **What it means.** These numbers belong to the transformation itself, not to the choice of basis.
. **Batas berlakunya:** kebalikannya salah. $\begin{bmatrix}2&1\\0&2\end{bmatrix}$ dan $2I$ punya polinom yang sama, tetapi tidak serupa, karena $M^{-1}(2I)M=2I$ untuk setiap $M$. Kesimetrian juga biasanya hilang, kecuali kalau $M$ ortogonal. ¦ **Where it stops:** the converse is false. $\begin{bmatrix}2&1\\0&2\end{bmatrix}$ and $2I$ have the same polynomial, but are not similar, because $M^{-1}(2I)M=2I$ for every $M$. Symmetry is usually lost too, unless $M$ is orthogonal.
}
# Bentuk Jordan ¦ The Jordan form
. Kalau vektor eigennya kurang, matriksnya tidak bisa dijadikan diagonal. Yang paling dekat dengan itu adalah diagonal dengan beberapa angka 1 tepat di atasnya. ¦ If there are too few eigenvectors, the matrix cannot be made diagonal. The closest we can get is a diagonal with some ones right above it.
: Blok Jordan ¦ Jordan block :: matriks dengan satu nilai $\lambda$ di seluruh diagonal, 1 tepat di atasnya, dan 0 di tempat lain. Ia punya hanya satu arah vektor eigen. ¦ a matrix with a single value $\lambda$ all along the diagonal, ones right above it, and zeros elsewhere. It has only one direction of eigenvectors.
= J=\begin{bmatrix}\lambda&1&0\\0&\lambda&1\\0&0&\lambda\end{bmatrix}=\lambda I+N,\qquad N^3=0
. Setiap matriks serupa dengan matriks yang terdiri dari blok-blok seperti ini di sepanjang diagonal. (Kita tidak membuktikannya di sini.) Pangkatnya mudah, karena $N$ cepat menjadi nol dan jabaran binomialnya berhenti: ¦ Every matrix is similar to one made of such blocks along the diagonal. (We do not prove that here.) Its powers are easy, because $N$ soon becomes zero and the binomial expansion stops:
= J^k=\lambda^kI+k\lambda^{k-1}N+\tbinom k2\lambda^{k-2}N^2,\qquad e^{Jt}=e^{\lambda t}\Bigl(I+Nt+\frac{N^2t^2}2\Bigr)
. Bagian $N$ menghasilkan faktor $t$. Dari sinilah asalnya $te^{-at}$ di rangkaian dengan [redaman kritis](#/circuits/lessons/orde-dua), tempat dua nilai eigen menjadi sama. ¦ The part $N$ produces the factor $t$. This is where the $te^{-at}$ of a circuit with [critical damping](#/circuits/lessons/orde-dua) comes from, where two eigenvalues become equal.
{= Hitung $A^{10}$ dan $e^{At}$ untuk $A=\begin{bmatrix}3&1\\-1&1\end{bmatrix}$. ¦ Compute $A^{10}$ and $e^{At}$ for $A=\begin{bmatrix}3&1\\-1&1\end{bmatrix}$.
. **Nilai eigennya.** $\lambda^2-4\lambda+4=0$ memberi $\lambda=2$ dua kali. Vektor eigennya hanya satu arah, $(1,-1)$. ¦ **The eigenvalues.** $\lambda^2-4\lambda+4=0$ gives $\lambda=2$ twice. There is only one direction of eigenvectors, $(1,-1)$.
. **Pecah.** Kita tidak perlu mencari $M$. Tulis $A=2I+N$, dengan $N=\begin{bmatrix}1&1\\-1&-1\end{bmatrix}$, dan periksa bahwa $N^2=0$. ¦ **Split.** We need not find $M$. Write $A=2I+N$, with $N=\begin{bmatrix}1&1\\-1&-1\end{bmatrix}$, and check that $N^2=0$.
. **Masukkan.** ¦ **Substitute into the formulas.**
= A^{10}=2^{10}I+10\cdot2^9N=\begin{bmatrix}6144&5120\\-5120&-4096\end{bmatrix}
= e^{At}=e^{2t}(I+Nt)=e^{2t}\begin{bmatrix}1+t&t\\-t&1-t\end{bmatrix}
}
. Persamaan karakteristik $p(\lambda)=\det(A-\lambda I)=0$ adalah persamaan untuk bilangan. Kita juga boleh memasukkan matriks ke dalam polinomnya, dengan $I$ sebagai pengganti 1. ¦ The characteristic equation $p(\lambda)=\det(A-\lambda I)=0$ is an equation for numbers. We may also put matrices into the polynomial, with $I$ in place of 1.
{! (Cayley-Hamilton) Setiap matriks memenuhi persamaan karakteristiknya sendiri: $p(A)=0$. ¦ (Cayley-Hamilton) Every matrix satisfies its own characteristic equation: $p(A)=0$.
. **Asumsi:** $A$ persegi, dan boleh kompleks. Kita memakai [lema Schur](#/math/lessons/la-hermitian): $A=UTU^H$ dengan $T$ segitiga atas. ¦ **Assumption:** $A$ is square, and may be complex. We use [Schur’s lemma](#/math/lessons/la-hermitian): $A=UTU^H$ with $T$ upper triangular.
. **Langkah 1: cukup untuk $T$.** $p(A)=U\,p(T)\,U^H$, jadi kita harus menunjukkan bahwa $(T-\lambda_1I)(T-\lambda_2I)\cdots(T-\lambda_nI)=0$, dengan $\lambda_k$ isi diagonal $T$ yang ke-$k$. ¦ **Step 1: $T$ is enough.** $p(A)=U\,p(T)\,U^H$, so we must show that $(T-\lambda_1I)(T-\lambda_2I)\cdots(T-\lambda_nI)=0$, with $\lambda_k$ the $k$th diagonal entry of $T$.
. **Langkah 2: setiap faktor membuang satu arah.** $T-\lambda_kI$ punya 0 di tempat $(k,k)$, jadi ia mengirim semua campuran $e_1,\dots,e_k$ ke campuran $e_1,\dots,e_{k-1}$. ¦ **Step 2: each factor removes one direction.** $T-\lambda_kI$ has 0 in position $(k,k)$, so it sends all mixtures of $e_1,\dots,e_k$ to mixtures of $e_1,\dots,e_{k-1}$.
. **Langkah 3: terapkan dari kanan.** Faktor terakhir mengirim semua vektor ke campuran $e_1,\dots,e_{n-1}$, faktor sebelumnya ke campuran $e_1,\dots,e_{n-2}$, dan seterusnya. Setelah $n$ faktor hanya nol yang tersisa. $\blacksquare$ ¦ **Step 3: apply them from the right.** The last factor sends every vector to a mixture of $e_1,\dots,e_{n-1}$, the one before it to a mixture of $e_1,\dots,e_{n-2}$, and so on. After $n$ factors only zero is left. $\blacksquare$
. **Artinya.** $A^n$ adalah campuran dari $I,A,\dots,A^{n-1}$, dan begitu juga setiap pangkat yang lebih tinggi. Karena itu uji [keterkendalian](#/signals/lessons/ko-umpan-keadaan) di teori kontrol boleh berhenti di $A^{n-1}B$. ¦ **What it means.** $A^n$ is a mixture of $I,A,\dots,A^{n-1}$, and so is every higher power. That is why the test of [controllability](#/signals/lessons/ko-umpan-keadaan) in control theory may stop at $A^{n-1}B$.
. **Batas berlakunya:** "masukkan $\lambda=A$ ke dalam $\det(A-\lambda I)$" bukan sebuah bukti. Hasilnya di sana sebuah bilangan, sedangkan $p(A)$ sebuah matriks. ¦ **Where it stops:** "put $\lambda=A$ into $\det(A-\lambda I)$" is not a proof. The result there is a number, whereas $p(A)$ is a matrix.
}
# Ringkasan ¦ Summary
| Hal ¦ Item | Artinya ¦ Meaning |
| Kolom ke-$j$ ¦ Column $j$ | Koordinat dari $T(v_j)$ ¦ The coordinates of $T(v_j)$ |
| $B=M^{-1}AM$ | Transformasi yang sama di basis lain ¦ The same transformation in another basis |
| Yang tetap ¦ What stays | Nilai eigen, trace, determinan, rank ¦ Eigenvalues, trace, determinant, rank |
| $J=\lambda I+N$ | Blok Jordan, kalau vektor eigennya kurang ¦ Jordan block, if eigenvectors are missing |
| $p(A)=0$ | Teorema Cayley-Hamilton ¦ The Cayley-Hamilton theorem |
# Tantangan ¦ Challenges
{ Olimpiade: $A$ adalah matriks real $n\times n$ dengan $A^3=0$. Buktikan bahwa ada tepat satu matriks real $X$ berukuran $n\times n$ yang memenuhi $X+AX+XA^2=A$, dan tulis $X$ dengan $A$. ¦ Olympiad: $A$ is a real $n\times n$ matrix with $A^3=0$. Prove that there is exactly one real $n\times n$ matrix $X$ that satisfies $X+AX+XA^2=A$, and express $X$ in terms of $A$.
. Sumber: [IMC 2021, soal 1](https://www.imc-math.org.uk/imc2021/imc2021-day1-questions.pdf), ditulis dengan kata-kata kita sendiri. ¦ Source: [IMC 2021, problem 1](https://www.imc-math.org.uk/imc2021/imc2021-day1-questions.pdf), written in our own words.
. **Langkah 1: cari satu penyelesaian.** Coba sebuah polinom dari $A$, $X=aA+bA^2$. Dengan $A^3=0$ persamaannya menjadi $aA+(b+a)A^2=A$, jadi $a=1$ dan $b=-1$. Maka $X=A-A^2$. ¦ **Step 1: find one solution.** Try a polynomial in $A$, $X=aA+bA^2$. With $A^3=0$ the equation becomes $aA+(b+a)A^2=A$, so $a=1$ and $b=-1$. Hence $X=A-A^2$.
. **Langkah 2: tidak ada yang lain.** Selisih $Y$ dari dua penyelesaian memenuhi $(I+A)Y=-YA^2$. $I+A$ punya invers, yaitu $I-A+A^2$. Jadi $Y=-(I+A)^{-1}YA^2$. ¦ **Step 2: there is no other.** The difference $Y$ of two solutions satisfies $(I+A)Y=-YA^2$. $I+A$ has an inverse, namely $I-A+A^2$. So $Y=-(I+A)^{-1}YA^2$.
. **Langkah 3: masukkan ke dirinya sendiri.** $Y=(I+A)^{-2}YA^4=0$, karena $A^4=0$. $\blacksquare$ ¦ **Step 3: substitute it into itself.** $Y=(I+A)^{-2}YA^4=0$, because $A^4=0$. $\blacksquare$
}
{ **Turunan membangkitkan geseran.** $D$ adalah transformasi yang menurunkan sebuah polinom. Buktikan bahwa $e^{hD}$ menggesernya: $(e^{hD}p)(x)=p(x+h)$. Lalu tulis selisih $\Delta p=p(x+1)-p(x)$ sebagai fungsi dari $D$. ¦ **The derivative generates shifts.** $D$ is the transformation that differentiates a polynomial. Prove that $e^{hD}$ shifts it: $(e^{hD}p)(x)=p(x+h)$. Then write the difference $\Delta p=p(x+1)-p(x)$ as a function of $D$.
. **Buktinya.** Tulis [eksponensial matriksnya](#/math/lessons/la-markov) sebagai deret: ¦ **The proof.** Write the [matrix exponential](#/math/lessons/la-markov) as a series:
= e^{hD}p=\sum_k\frac{h^k}{k!}\,p^{(k)}(x)=p(x+h)
. Itu tepat deret Taylor di sekitar $x$. Untuk polinom jumlahnya berhingga, jadi tidak ada masalah konvergensi. $\blacksquare$ ¦ That is exactly the Taylor series about $x$. For polynomials the sum is finite, so there is no question of convergence. $\blacksquare$
. **Selisihnya.** $\Delta=e^D-1$. Sebaliknya $D=\ln(1+\Delta)=\Delta-\frac{\Delta^2}2+\frac{\Delta^3}3-\dots$. Ini memberi rumus untuk menghitung turunan dari sebuah tabel nilai, yang tepat untuk polinom. ¦ **The difference.** $\Delta=e^D-1$. In reverse $D=\ln(1+\Delta)=\Delta-\frac{\Delta^2}2+\frac{\Delta^3}3-\dots$. This gives formulas for computing a derivative from a table of values, exact for polynomials.
. Di mekanika kuantum momentum adalah $-i\hbar D$. Kalimat "momentum membangkitkan geseran" di buku-buku fisika mengatakan hal yang sama. ¦ In quantum mechanics momentum is $-i\hbar D$. The sentence "momentum generates translations" in physics books says the same thing.
}
{ **Sumbu dan sudut.** Matriks $R=\begin{bmatrix}0&0&1\\1&0&0\\0&1&0\end{bmatrix}$ adalah sebuah putaran di ruang. Cari sumbu dan sudutnya tanpa menghitung vektor eigen yang kompleks. ¦ **Axis and angle.** The matrix $R=\begin{bmatrix}0&0&1\\1&0&0\\0&1&0\end{bmatrix}$ is a rotation of space. Find its axis and its angle without computing complex eigenvectors.
. **Sumbunya** tidak bergerak, jadi $Rx=x$. Itu memberi arah $(1,1,1)$. ¦ **The axis** does not move, so $Rx=x$. That gives the direction $(1,1,1)$.
. **Sudutnya.** Di basis ortonormal dengan sumbu itu sebagai arah ketiga, matriksnya putaran biasa di dua arah yang lain dan 1 di arah ketiga, dengan trace $1+2\cos\theta$. Trace tidak bergantung pada basis, dan di sini 0. Jadi $\cos\theta=-\frac12$ dan $\theta=120°$. ¦ **The angle.** In an orthonormal basis with that axis as its third direction, the matrix is an ordinary rotation in the other two directions and 1 in the third, with trace $1+2\cos\theta$. The trace does not depend on the basis, and here it is 0. So $\cos\theta=-\frac12$ and $\theta=120°$.
. **Periksa.** $R$ mengirim sumbu $x$ ke $y$, $y$ ke $z$ dan $z$ ke $x$, jadi memang $R^3=I$. ¦ **Check.** $R$ sends the $x$ axis to $y$, $y$ to $z$ and $z$ to $x$, so indeed $R^3=I$.
}
? $A$ dan $B$ serupa. Apa yang **tidak** harus sama pada keduanya? ¦ $A$ and $B$ are similar. What need **not** be the same for both?
+ Vektor eigennya ¦ Their eigenvectors
- Nilai eigennya ¦ Their eigenvalues
- Trace-nya ¦ Their traces
- Rank-nya ¦ Their ranks
^ Vektor eigen ikut berganti koordinat: $x$ menjadi $M^{-1}x$. ¦ Eigenvectors change their coordinates as well: $x$ becomes $M^{-1}x$.
? Mana yang **bukan** transformasi linear? ¦ Which of these is **not** a linear transformation?
+ $T(v)=v+(1,0)$
- $T(v)=(v_2,v_1)$
- $T(f)=\int_0^1f$
- $T(A)=A^T$
^ Transformasi linear harus mengirim 0 ke 0. Geseran mengirimnya ke $(1,0)$. ¦ A linear transformation must send 0 to 0. A shift sends it to $(1,0)$.
? $J=\begin{bmatrix}1&1\\0&1\end{bmatrix}$. Berapa $J^{100}$? ¦ $J=\begin{bmatrix}1&1\\0&1\end{bmatrix}$. What is $J^{100}$?
+ $\begin{bmatrix}1&100\\0&1\end{bmatrix}$
- $J$
- $\begin{bmatrix}1&2^{99}\\0&1\end{bmatrix}$
- $\begin{bmatrix}100&100\\0&100\end{bmatrix}$
^ $(I+N)^{100}=I+100N$, karena $N^2=0$. Isinya membesar, walaupun semua $|\lambda|=1$. ¦ $(I+N)^{100}=I+100N$, because $N^2=0$. It grows, although all $|\lambda|=1$.
? Diketahui $A^2-5A+6I=0$. Berapa $A^{-1}$? ¦ Given is $A^2-5A+6I=0$. What is $A^{-1}$?
+ $\frac{5I-A}6$
- $\frac{A-5I}6$
- $5A-6I$
- $6I-5A$
^ Dari persamaan itu $A(5I-A)=6I$. ¦ From the equation $A(5I-A)=6I$.
? Kapan sebuah matriks $2\times2$ dengan nilai eigen $\lambda$ yang berulang bisa didiagonalkan? ¦ When can a $2\times2$ matrix with a repeated eigenvalue $\lambda$ be diagonalised?
+ Hanya kalau ia sama dengan $\lambda I$ ¦ Only if it equals $\lambda I$
- Selalu ¦ Always
- Tidak pernah ¦ Never
- Kalau $\lambda\ne0$ ¦ If $\lambda\ne0$
^ Bentuk diagonalnya pasti $\lambda I$, dan $M(\lambda I)M^{-1}=\lambda I$ untuk setiap $M$. ¦ Its diagonal form must be $\lambda I$, and $M(\lambda I)M^{-1}=\lambda I$ for every $M$.
? $T(p)=p'+p$ di basis $1,x,x^2$. Apa kolom kedua matriksnya? ¦ $T(p)=p'+p$ in the basis $1,x,x^2$. What is the second column of its matrix?
+ $(1,1,0)$
- $(0,1,0)$
- $(1,0,0)$
- $(0,1,1)$
^ Kolom kedua berisi koordinat dari $T(x)=1+x$. ¦ The second column holds the coordinates of $T(x)=1+x$.
`),

lesson('la-numerik', 'la-lanjut', 'Aljabar linear numerik ¦ Numerical linear algebra', 'Bab ini menjelaskan mengapa jawaban yang benar di kertas bisa salah di komputer, bagaimana bilangan kondisi meramalkannya, dan bagaimana sistem yang sangat besar diselesaikan. ¦ This chapter explains why an answer that is right on paper can be wrong on a computer, how the condition number predicts this, and how very large systems are solved.', String.raw`
. Sebuah komputer biasanya menyimpan setiap bilangan dengan kira-kira 16 angka penting, dan membulatkan sisanya. Itu terdengar lebih dari cukup. Tetapi ada matriks yang menghabiskan 13 dari 16 angka itu dalam satu kali menyelesaikan $Ax=b$, dan tidak ada peringatan apa pun yang muncul. ¦ A computer usually stores each number with about 16 significant digits, and rounds off the rest. That sounds more than enough. But there are matrices that use up 13 of those 16 digits in solving $Ax=b$ just once, and no warning appears.
# Bilangan kondisi ¦ The condition number
. Misalkan $b$ sedikit salah, karena diukur atau dibulatkan. Seberapa salah $x$ karenanya? Matriks $A$ meregangkan arah yang satu lebih dari yang lain, dan [nilai singularnya](#/math/lessons/la-svd) mengatakan seberapa banyak. Kalau perbedaannya besar, galat kecil di arah yang salah menjadi besar. ¦ Suppose $b$ is slightly wrong, because it was measured or rounded. How wrong does $x$ become? The matrix $A$ stretches some directions more than others, and its [singular values](#/math/lessons/la-svd) say how much. If the difference is large, a small error in the wrong direction becomes a large one.
: Bilangan kondisi ¦ Condition number :: $\kappa(A)$ (kappa), regangan terbesar dibagi regangan terkecil. Di sini $\lVert A\rVert$ adalah norma dari bab tentang SVD, yaitu $\sigma_{\max}$. ¦ $\kappa(A)$ (kappa), the largest stretch divided by the smallest. Here $\lVert A\rVert$ is the norm from the chapter on the SVD, which is $\sigma_{\max}$.
= \kappa(A)=\lVert A\rVert\,\lVert A^{-1}\rVert=\frac{\sigma_{\max}}{\sigma_{\min}}
{! Galat relatif di $b$ membesar paling banyak $\kappa(A)$ kali di $x$: $\frac{\lVert\delta x\rVert}{\lVert x\rVert}\le\kappa(A)\frac{\lVert\delta b\rVert}{\lVert b\rVert}$. ¦ A relative error in $b$ grows by at most a factor $\kappa(A)$ in $x$: $\frac{\lVert\delta x\rVert}{\lVert x\rVert}\le\kappa(A)\frac{\lVert\delta b\rVert}{\lVert b\rVert}$.
. **Asumsi:** $A$ punya invers, $Ax=b\ne0$, dan $A(x+\delta x)=b+\delta b$. $\delta b$ adalah galat di $b$, dan $\delta x$ akibatnya di $x$. ¦ **Assumption:** $A$ has an inverse, $Ax=b\ne0$, and $A(x+\delta x)=b+\delta b$. $\delta b$ is the error in $b$, and $\delta x$ its effect on $x$.
. **Langkah 1: galatnya.** $\delta x=A^{-1}\delta b$, jadi $\lVert\delta x\rVert\le\lVert A^{-1}\rVert\,\lVert\delta b\rVert$. ¦ **Step 1: the error.** $\delta x=A^{-1}\delta b$, so $\lVert\delta x\rVert\le\lVert A^{-1}\rVert\,\lVert\delta b\rVert$.
. **Langkah 2: ukuran $x$.** $b=Ax$, jadi $\lVert b\rVert\le\lVert A\rVert\,\lVert x\rVert$. ¦ **Step 2: the size of $x$.** $b=Ax$, so $\lVert b\rVert\le\lVert A\rVert\,\lVert x\rVert$.
. **Langkah 3: kalikan** kedua ketaksamaan itu, dan bagi dengan $\lVert x\rVert\,\lVert b\rVert$. $\blacksquare$ ¦ **Step 3: multiply** the two inequalities, and divide by $\lVert x\rVert\,\lVert b\rVert$. $\blacksquare$
. **Artinya.** Kira-kira $\log_{10}\kappa$ dari 16 angka penting itu hilang. ¦ **What it means.** About $\log_{10}\kappa$ of those 16 significant digits are lost.
. **Batas berlakunya:** ini kasus yang terburuk. Ia terjadi kalau $b$ searah dengan regangan terbesar dan $\delta b$ searah dengan yang terkecil. $\kappa$ adalah sifat dari **masalahnya**, bukan dari cara menghitungnya. Cara yang buruk bisa menambah galat, juga kalau $\kappa$ kecil. ¦ **Where it stops:** this is the worst case. It happens when $b$ points along the largest stretch and $\delta b$ along the smallest. $\kappa$ is a property of the **problem**, not of the way of computing. A bad method can add errors even if $\kappa$ is small.
}
{= $A=\begin{bmatrix}1&1\\1&1.0001\end{bmatrix}$. Bandingkan penyelesaian untuk $b=(2,\,2.0001)$ dan untuk $b=(2,\,2.0002)$. ¦ $A=\begin{bmatrix}1&1\\1&1.0001\end{bmatrix}$. Compare the solutions for $b=(2,\,2.0001)$ and for $b=(2,\,2.0002)$.
. **Hasilnya.** Yang pertama $(1,1)$, dan yang kedua $(0,2)$. Perubahan sebesar 0.0035% di $b$ mengubah $x$ sebesar 100%, jadi diperbesar 28 000 kali. ¦ **The results.** The first is $(1,1)$, and the second $(0,2)$. A change of 0.0035% in $b$ changes $x$ by 100%, so it is amplified 28,000 times.
. **Bandingkan dengan batasnya.** $\kappa=\frac{\sigma_{\max}}{\sigma_{\min}}\approx\frac{2.00005}{0.00005}=40\,002$, jadi hasil itu memang di bawah batasnya. ¦ **Compare with the bound.** $\kappa=\frac{\sigma_{\max}}{\sigma_{\min}}\approx\frac{2.00005}{0.00005}=40\,002$, so this result is indeed below the bound.
. **Gambarnya.** Kedua persamaan itu dua garis yang hampir sejajar. Kalau salah satunya digeser sedikit, titik potongnya bergerak jauh. ¦ **The picture.** The two equations are two nearly parallel lines. If one of them is moved slightly, their crossing point moves far.
}
# Pivot yang kecil ¦ Small pivots
. Contoh di atas gagal karena masalahnya sendiri. Contoh berikut gagal karena cara menghitungnya. ¦ The example above fails because of the problem itself. The next one fails because of the way of computing.
{= Selesaikan $10^{-20}x+y=1$ dan $x+y=2$ dengan sebuah komputer. ¦ Solve $10^{-20}x+y=1$ and $x+y=2$ with a computer.
. **Jawaban yang benar** hampir tepat $(1,1)$, dan $\kappa\approx2.6$. Jadi masalahnya sendiri mudah. ¦ **The right answer** is almost exactly $(1,1)$, and $\kappa\approx2.6$. So the problem itself is easy.
$ pivot.py
> pivot
. **Yang terjadi tanpa menukar baris.** Pengalinya $10^{20}$, dan baris kedua menjadi $(1-10^{20})y=2-10^{20}$. Setelah dibulatkan bilangan 1 dan 2 hilang sama sekali, dan bersama mereka seluruh persamaan yang kedua. ¦ **What happens without a row swap.** The multiplier is $10^{20}$, and the second row becomes $(1-10^{20})y=2-10^{20}$. After rounding the numbers 1 and 2 are gone completely, and with them the whole second equation.
. **Obatnya** adalah menukar baris sehingga pivotnya selalu bilangan terbesar di kolomnya, dari tempat pivot ke bawah. Itu disebut **partial pivoting**. Semua pengalinya lalu paling besar 1. ¦ **The cure** is to swap rows so that the pivot is always the largest number in its column, from the pivot position down. That is called **partial pivoting**. All multipliers are then at most 1.
. **Yang tidak tertolong.** Matriks Hilbert, dengan isi $h_{ij}=\frac1{i+j-1}$, punya $\kappa$ yang sangat besar. Di sana masalahnya sendiri yang peka, dan menukar baris tidak menolong. ¦ **What cannot be helped.** The Hilbert matrix, with entries $h_{ij}=\frac1{i+j-1}$, has a huge $\kappa$. There the problem itself is sensitive, and swapping rows does not help.
}
# Metode iteratif ¦ Iterative methods
. Untuk sejuta variabel eliminasi membutuhkan kira-kira $\frac{n^3}3=3\times10^{17}$ langkah, dan itu terlalu banyak. Tetapi kalau hampir semua isi $A$ nol, mengalikan $Ax$ itu murah. Kita mulai dari sebuah tebakan dan memperbaikinya berulang-ulang. ¦ For a million unknowns elimination takes about $\frac{n^3}3=3\times10^{17}$ steps, which is too many. But if almost all entries of $A$ are zero, multiplying $Ax$ is cheap. We start from a guess and improve it again and again.
: Iterasi Jacobi ¦ Jacobi iteration :: tulis $A=D+R$, dengan $D$ bagian diagonalnya. $Ax=b$ menjadi $Dx=b-Rx$, dan kita memakainya sebagai resep: $x_{k+1}=D^{-1}(b-Rx_k)$. Setiap persamaan jadi diselesaikan untuk variabelnya sendiri, dengan nilai lama untuk yang lain. ¦ write $A=D+R$, with $D$ its diagonal part. $Ax=b$ becomes $Dx=b-Rx$, and we use this as a recipe: $x_{k+1}=D^{-1}(b-Rx_k)$. Each equation is thus solved for its own variable, with the old values for the others.
{! Iterasi $x_{k+1}=Mx_k+c$ konvergen dari setiap titik awal tepat kalau semua nilai eigen $M$ memenuhi $|\lambda|<1$. Iterasi Jacobi pasti konvergen kalau $A$ **dominan diagonal**: $|a_{ii}|>\sum_{j\ne i}|a_{ij}|$ di setiap baris. ¦ The iteration $x_{k+1}=Mx_k+c$ converges from every start exactly when all eigenvalues of $M$ satisfy $|\lambda|<1$. The Jacobi iteration certainly converges if $A$ is **diagonally dominant**: $|a_{ii}|>\sum_{j\ne i}|a_{ij}|$ in every row.
. **Asumsi:** ada titik tetap $x=Mx+c$, dan $M$ bisa didiagonalkan. (Dengan blok Jordan hasilnya sama.) ¦ **Assumption:** there is a fixed point $x=Mx+c$, and $M$ can be diagonalised. (With Jordan blocks the result is the same.)
. **Langkah 1: ikuti galatnya.** $e_k=x_k-x$ memenuhi $e_{k+1}=Me_k$, jadi $e_k=M^ke_0=\sum c_i\lambda_i^kx_i$. Itu menuju nol untuk setiap awal tepat kalau semua $|\lambda_i|<1$. ¦ **Step 1: follow the error.** $e_k=x_k-x$ satisfies $e_{k+1}=Me_k$, so $e_k=M^ke_0=\sum c_i\lambda_i^kx_i$. It goes to zero for every start exactly when all $|\lambda_i|<1$.
. **Langkah 2: Jacobi.** Di sini $M=-D^{-1}R$. Ambil $Mx=\lambda x$, dan sebut $x_i$ isi $x$ yang terbesar menurut nilai mutlaknya. Baris ke-$i$ memberi ¦ **Step 2: Jacobi.** Here $M=-D^{-1}R$. Take $Mx=\lambda x$, and let $x_i$ be the entry of $x$ with the largest absolute value. Row $i$ gives
= |\lambda|\,|x_i|\le\sum_{j\ne i}\frac{|a_{ij}|}{|a_{ii}|}\,|x_j|<|x_i|\quad\blacksquare
. **Batas berlakunya:** matriks $K_n$, dengan 2 di diagonal dan $-1$ di sampingnya, hanya memenuhi $2\ge1+1$. Ia tetap konvergen, tetapi perlahan: nilai eigen terbesarnya $\cos\frac{\pi}{n+1}$, hampir 1 untuk $n$ yang besar. ¦ **Where it stops:** the matrix $K_n$, with 2 on the diagonal and $-1$ beside it, only satisfies $2\ge1+1$. It still converges, but slowly: its largest eigenvalue is $\cos\frac{\pi}{n+1}$, almost 1 for large $n$.
}
. Untuk $A$ yang [definit positif](#/math/lessons/la-simetris) ada cara yang lebih baik: turunlah di sepanjang fungsi $f=\frac12x^TAx-b^Tx$ sampai ke minimumnya. Cara **turunan paling curam** selalu melangkah ke arah yang paling menurun, dan memperkecil galatnya dengan faktor $\frac{\kappa-1}{\kappa+1}$ setiap langkah. Cara **gradien konjugat** juga memperhitungkan arah-arah sebelumnya. Batas faktornya $\frac{\sqrt\kappa-1}{\sqrt\kappa+1}$, dan tanpa pembulatan ia selesai dalam $n$ langkah. ¦ For a [positive definite](#/math/lessons/la-simetris) $A$ there is a better way: descend along the function $f=\frac12x^TAx-b^Tx$ to its minimum. The method of **steepest descent** always steps in the direction of fastest decrease, and shrinks the error by a factor $\frac{\kappa-1}{\kappa+1}$ per step. The method of **conjugate gradients** also takes the earlier directions into account. Its bound has the factor $\frac{\sqrt\kappa-1}{\sqrt\kappa+1}$, and without rounding it finishes in $n$ steps.
& la-iterasi Batas galat kedua metode. Geser $\kappa$: akar kuadrat itu bedanya antara sejam dan semenit. ¦ Error bounds of both methods. Move $\kappa$: that square root is the difference between an hour and a minute.
# Ringkasan ¦ Summary
| Hal ¦ Item | Artinya ¦ Meaning |
| $\kappa(A)=\frac{\sigma_{\max}}{\sigma_{\min}}$ | Pembesaran galat yang terburuk ¦ The worst amplification of errors |
| $\log_{10}\kappa$ | Kira-kira banyaknya angka yang hilang ¦ Roughly the number of digits lost |
| Partial pivoting ¦ Pivoting | Pivot terbesar di kolomnya ¦ The largest pivot in its column |
| $x_{k+1}=Mx_k+c$ | Konvergen kalau semua $\lvert\lambda(M)\rvert<1$ ¦ Converges if all $\lvert\lambda(M)\rvert<1$ |
| Gradien konjugat ¦ Conjugate gradients | Faktor $\frac{\sqrt\kappa-1}{\sqrt\kappa+1}$ per langkah ¦ Factor $\frac{\sqrt\kappa-1}{\sqrt\kappa+1}$ per step |
# Tantangan ¦ Challenges
{ **Mengapa QR.** Buktikan bahwa $\kappa(A^TA)=\kappa(A)^2$. Mengapa karena itu [kuadrat terkecil](#/math/lessons/la-proyeksi) dihitung dengan [QR](#/math/lessons/la-qr), bukan dengan persamaan normal? ¦ **Why QR.** Prove that $\kappa(A^TA)=\kappa(A)^2$. Why is [least squares](#/math/lessons/la-proyeksi) therefore computed with [QR](#/math/lessons/la-qr), and not with the normal equations?
. **Buktinya.** Nilai singular dari $A^TA$ adalah $\sigma_i^2$, jadi perbandingannya juga dikuadratkan. $\blacksquare$ ¦ **The proof.** The singular values of $A^TA$ are $\sigma_i^2$, so their ratio is squared too. $\blacksquare$
. **Akibatnya.** Kalau $\kappa(A)=10^8$, persamaan normalnya punya $\kappa=10^{16}$, dan semua 16 angka bisa hilang. Di $R\hat x=Q^Tb$ hanya muncul $\kappa(R)=\kappa(A)$, karena $Q$ menjaga panjang. Jadi kira-kira separuh angkanya selamat. ¦ **The consequence.** If $\kappa(A)=10^8$, the normal equations have $\kappa=10^{16}$, and all 16 digits may be lost. In $R\hat x=Q^Tb$ only $\kappa(R)=\kappa(A)$ appears, because $Q$ preserves length. So about half the digits survive.
}
{ **Sisa yang kecil.** Sebuah program memberi $\hat x$ dengan sisa $r=b-A\hat x$ yang sangat kecil. Tunjukkan dengan contoh dari bab ini bahwa $\hat x$ tetap bisa jauh dari $x$. Lalu buktikan bahwa $\hat x$ adalah penyelesaian yang **tepat** dari sebuah masalah yang hanya sedikit berbeda. ¦ **A small residual.** A program returns $\hat x$ with a very small residual $r=b-A\hat x$. Show with an example from this chapter that $\hat x$ can still be far from $x$. Then prove that $\hat x$ is the **exact** solution of a problem that differs only slightly.
. **Contohnya.** $x-\hat x=A^{-1}r$ bisa sebesar $\frac{\lVert r\rVert}{\sigma_{\min}}$. Ambil $A$ dari contoh pertama dan $b=(2,2.0001)$. Tebakan $(0,2)$ punya sisa $(0,-0.0001)$, tetapi jaraknya dari $(1,1)$ adalah $\sqrt2$. ¦ **The example.** $x-\hat x=A^{-1}r$ can be as large as $\frac{\lVert r\rVert}{\sigma_{\min}}$. Take $A$ from the first example and $b=(2,2.0001)$. The guess $(0,2)$ has the residual $(0,-0.0001)$, but its distance from $(1,1)$ is $\sqrt2$.
. **Masalah yang sedikit berbeda.** Ambil $E=\frac{r\hat x^T}{\hat x^T\hat x}$. Maka $(A+E)\hat x=(b-r)+r=b$, dan $\lVert E\rVert=\frac{\lVert r\rVert}{\lVert\hat x\rVert}$ kecil. $\blacksquare$ ¦ **A slightly different problem.** Take $E=\frac{r\hat x^T}{\hat x^T\hat x}$. Then $(A+E)\hat x=(b-r)+r=b$, and $\lVert E\rVert=\frac{\lVert r\rVert}{\lVert\hat x\rVert}$ is small. $\blacksquare$
. **Artinya.** Kalau isi $A$ sendiri diukur dengan ketelitian yang tidak lebih baik dari $E$, kita tidak punya alasan untuk lebih percaya pada $x$ daripada pada $\hat x$. ¦ **What it means.** If the entries of $A$ were themselves measured no more accurately than $E$, we have no reason to trust $x$ more than $\hat x$.
}
{ **Metode pangkat.** Kalikan sebuah vektor acak berulang-ulang dengan $A$. Buktikan bahwa arahnya menuju vektor eigen dari nilai eigen yang terbesar menurut nilai mutlaknya, dan cari kecepatannya. Lalu rancang sebuah cara untuk mencari nilai eigen yang paling dekat dengan 3. ¦ **The power method.** Multiply a random vector by $A$ again and again. Prove that its direction approaches the eigenvector of the eigenvalue largest in absolute value, and find the speed. Then design a way to find the eigenvalue closest to 3.
. **Buktinya.** Tulis $x_0=c_1x_1+c_2x_2+\dots$ dan keluarkan $\lambda_1^k$: ¦ **The proof.** Write $x_0=c_1x_1+c_2x_2+\dots$ and take out $\lambda_1^k$:
= A^kx_0=\lambda_1^k\left(c_1x_1+c_2\left(\tfrac{\lambda_2}{\lambda_1}\right)^kx_2+\dots\right)
. Kalau $|\lambda_1|>|\lambda_2|$ dan $c_1\ne0$, suku-suku yang lain mengecil dengan faktor $\left|\frac{\lambda_2}{\lambda_1}\right|$ setiap langkah. $\blacksquare$ ¦ If $|\lambda_1|>|\lambda_2|$ and $c_1\ne0$, the other terms shrink by a factor $\left|\frac{\lambda_2}{\lambda_1}\right|$ per step. $\blacksquare$
. **Yang paling dekat dengan 3.** Pakai $(A-3I)^{-1}$ sebagai ganti $A$. Nilai eigennya $\frac1{\lambda-3}$, jadi yang paling dekat dengan 3 menjadi yang terbesar. Setiap langkah hanya menyelesaikan satu sistem, dengan $LU$ yang sama. ¦ **Closest to 3.** Use $(A-3I)^{-1}$ instead of $A$. Its eigenvalues are $\frac1{\lambda-3}$, so the one closest to 3 becomes the largest. Each step solves only one system, with the same $LU$.
. Kalau bilangan 3 itu setiap kali diganti dengan taksiran yang terbaru, konvergensinya sangat cepat. Untuk matriks simetris banyaknya angka yang benar menjadi kira-kira tiga kali lipat setiap langkah. ¦ If that number 3 is replaced each time by the newest estimate, convergence is very fast. For symmetric matrices the number of correct digits roughly triples at each step.
}
? $\kappa(A)=10^{10}$, dan komputernya menghitung dengan 16 angka. Berapa angka dari $x$ yang masih bisa dipercaya? ¦ $\kappa(A)=10^{10}$, and the computer works with 16 digits. How many digits of $x$ can still be trusted?
+ Kira-kira 6 ¦ About 6
- Kira-kira 10 ¦ About 10
- Semua 16 ¦ All 16
- Tidak satu pun ¦ None
^ Kira-kira $\log_{10}\kappa=10$ angka hilang, dan $16-10=6$. ¦ About $\log_{10}\kappa=10$ digits are lost, and $16-10=6$.
? Berapa bilangan kondisi sebuah matriks ortogonal? ¦ What is the condition number of an orthogonal matrix?
+ 1
- 0
- $n$
- Tak hingga ¦ Infinity
^ Semua nilai singularnya 1. Ini bilangan kondisi terbaik yang mungkin. ¦ All its singular values are 1. This is the best possible condition number.
? Bagaimana $\kappa(1000A)$ dibandingkan dengan $\kappa(A)$? ¦ How does $\kappa(1000A)$ compare with $\kappa(A)$?
+ Keduanya sama ¦ They are equal
- Ia 1000 kali lebih besar ¦ It is 1000 times larger
- Ia 1000 kali lebih kecil ¦ It is 1000 times smaller
- Ia $10^6$ kali lebih besar ¦ It is $10^6$ times larger
^ Semua nilai singular dikalikan 1000, jadi perbandingannya tetap. Determinannya justru berubah banyak, dan karena itu ia bukan ukuran yang baik. ¦ All singular values are multiplied by 1000, so their ratio stays. The determinant does change a lot, which is why it is not a good measure.
? Isi mana yang dipilih sebagai pivot di partial pivoting? ¦ Which entry does partial pivoting choose as the pivot?
+ Yang nilai mutlaknya terbesar di kolom itu, dari tempat pivot ke bawah ¦ The largest in absolute value in that column, from the pivot position down
- Yang terkecil yang bukan nol ¦ The smallest that is not zero
- Yang terbesar di seluruh matriks ¦ The largest in the whole matrix
- Yang mana pun, dipilih secara acak ¦ Any one, chosen at random
^ Dengan pilihan itu semua pengalinya paling besar 1. Mencari di seluruh matriks disebut complete pivoting. ¦ With that choice all multipliers are at most 1. Searching the whole matrix is called complete pivoting.
? Di sebuah iterasi Jacobi nilai eigen terbesar dari $M$ adalah 0.9. Berapa langkah yang dibutuhkan untuk satu angka desimal lagi? ¦ In a Jacobi iteration the largest eigenvalue of $M$ is 0.9. How many steps are needed for one more decimal digit?
+ 22
- 9
- 10
- 1
^ $0.9^k=\frac1{10}$ memberi $k=\frac{1}{-\log_{10}0.9}=21.9$. ¦ $0.9^k=\frac1{10}$ gives $k=\frac{1}{-\log_{10}0.9}=21.9$.
? Mengapa ‹inv(A) @ b› sebaiknya dihindari? ¦ Why is ‹inv(A) @ b› better avoided?
+ Ia lebih mahal dan biasanya kurang teliti daripada ‹solve(A, b)› ¦ It costs more and is usually less accurate than ‹solve(A, b)›
- Hasilnya selalu salah ¦ Its result is always wrong
- Inversnya biasanya tidak ada ¦ The inverse usually does not exist
- Python tidak punya fungsi untuk invers ¦ Python has no function for the inverse
^ Menghitung inversnya tiga kali lebih mahal daripada $LU$. Selain itu invers dari matriks yang hampir kosong biasanya penuh. ¦ Computing the inverse costs three times as much as the $LU$. Moreover the inverse of a nearly empty matrix is usually full.
`),
];
