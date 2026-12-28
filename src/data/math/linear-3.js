// Linear algebra 9–12: eigenvalues, Markov, symmetric and Hermitian matrices. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const EIGEN = [
lesson('la-eigen', 'la-nilai-eigen', 'Nilai eigen dan diagonalisasi ¦ Eigenvalues and diagonalisation', 'Bab ini menjelaskan arah-arah yang tidak dibelokkan oleh sebuah matriks. Di arah itu matriksnya hanya mengalikan dengan sebuah bilangan, dan semua pangkatnya mudah dihitung. ¦ This chapter explains the directions that a matrix does not turn. Along them the matrix only multiplies by a number, and all its powers are easy to compute.', String.raw`
. Sampai sekarang $Ax=b$ adalah masalah yang diam: satu masukan, satu jawaban. Kalau ada waktu, matriks yang sama dipakai berulang-ulang. Setelah 100 langkah keadaannya $A^{100}u_0$. Contohnya getaran, filter digital yang memakai keluarannya sendiri, dan jumlah kelinci dari tahun ke tahun. Mengalikan matriksnya seratus kali tidak memberi pengertian apa pun. ¦ Until now $Ax=b$ was a problem at rest: one input, one answer. When time enters, the same matrix is applied again and again. After 100 steps the state is $A^{100}u_0$. Examples are vibrations, digital filters that reuse their own output, and the number of rabbits from year to year. Multiplying the matrix a hundred times gives no insight at all.
. Umumnya $A$ memutar dan meregangkan sebuah vektor sekaligus. Tetapi di beberapa arah yang istimewa ia hanya meregangkan. Di arah itu setiap langkah adalah perkalian dengan bilangan yang sama. ¦ In general $A$ turns and stretches a vector at the same time. But along a few special directions it only stretches. Along those, every step is a multiplication by the same number.
: Vektor eigen dan nilai eigen ¦ Eigenvector and eigenvalue :: vektor $x\ne0$ dengan $Ax=\lambda x$ untuk suatu bilangan $\lambda$ disebut vektor eigen dari $A$. Bilangan $\lambda$ (lambda) disebut nilai eigennya. ¦ a vector $x\ne0$ with $Ax=\lambda x$ for some number $\lambda$ is called an eigenvector of $A$. The number $\lambda$ (lambda) is its eigenvalue.
# Mencari dan memeriksa ¦ Finding and checking
. $Ax=\lambda x$ sama dengan $(A-\lambda I)x=0$. Kita mencari penyelesaian yang bukan nol, dan itu hanya ada kalau $A-\lambda I$ singular, jadi kalau [determinannya](#/math/lessons/la-determinan) nol: ¦ $Ax=\lambda x$ is the same as $(A-\lambda I)x=0$. We look for a nonzero solution, and that exists only if $A-\lambda I$ is singular, so if its [determinant](#/math/lessons/la-determinan) is zero:
= \det(A-\lambda I)=0
: Persamaan karakteristik ¦ Characteristic equation :: nama persamaan itu. Untuk matriks $n\times n$ ruas kirinya polinom berderajat $n$ dalam $\lambda$, jadi ada $n$ nilai eigen kalau yang kompleks dan yang berulang ikut dihitung. ¦ the name of that equation. For an $n\times n$ matrix its left side is a polynomial of degree $n$ in $\lambda$, so there are $n$ eigenvalues when complex and repeated ones are counted.
{= Cari nilai dan vektor eigen dari $A=\begin{bmatrix}4&1\\2&3\end{bmatrix}$. ¦ Find the eigenvalues and eigenvectors of $A=\begin{bmatrix}4&1\\2&3\end{bmatrix}$.
. **Nilai eigennya.** $\det(A-\lambda I)=(4-\lambda)(3-\lambda)-2=\lambda^2-7\lambda+10=(\lambda-5)(\lambda-2)$. Jadi $\lambda=5$ dan $\lambda=2$. ¦ **The eigenvalues.** $\det(A-\lambda I)=(4-\lambda)(3-\lambda)-2=\lambda^2-7\lambda+10=(\lambda-5)(\lambda-2)$. So $\lambda=5$ and $\lambda=2$.
. **Vektor eigen untuk $\lambda=5$.** $\begin{bmatrix}-1&1\\2&-2\end{bmatrix}x=0$ memberi $x=(1,1)$, atau kelipatannya. ¦ **Eigenvector for $\lambda=5$.** $\begin{bmatrix}-1&1\\2&-2\end{bmatrix}x=0$ gives $x=(1,1)$, or any multiple.
. **Vektor eigen untuk $\lambda=2$.** $\begin{bmatrix}2&1\\2&1\end{bmatrix}x=0$ memberi $x=(1,-2)$. ¦ **Eigenvector for $\lambda=2$.** $\begin{bmatrix}2&1\\2&1\end{bmatrix}x=0$ gives $x=(1,-2)$.
. **Periksa cepat.** Jumlahnya $5+2=7=4+3$, dan hasil kalinya $10=\det A$. Mengapa ini selalu benar dibuktikan di bawah. ¦ **Quick check.** Their sum is $5+2=7=4+3$, and their product $10=\det A$. Why this always holds is proved below.
}
{! Jumlah semua nilai eigen sama dengan trace (jumlah diagonal $A$), dan hasil kalinya sama dengan determinan. ¦ The sum of all eigenvalues equals the trace (the sum of the diagonal of $A$), and their product equals the determinant.
. **Asumsi:** semua $n$ nilai eigen dihitung, termasuk yang kompleks dan yang berulang. ¦ **Assumption:** all $n$ eigenvalues are counted, including complex and repeated ones.
. **Langkah 1: faktorkan.** $p(\lambda)=\det(A-\lambda I)=(\lambda_1-\lambda)(\lambda_2-\lambda)\cdots(\lambda_n-\lambda)$. ¦ **Step 1: factor it.** $p(\lambda)=\det(A-\lambda I)=(\lambda_1-\lambda)(\lambda_2-\lambda)\cdots(\lambda_n-\lambda)$.
. **Langkah 2: hasil kalinya.** Masukkan $\lambda=0$: $\det A=\lambda_1\lambda_2\cdots\lambda_n$. ¦ **Step 2: the product.** Put $\lambda=0$: $\det A=\lambda_1\lambda_2\cdots\lambda_n$.
. **Langkah 3: jumlahnya.** Bandingkan koefisien dari $(-\lambda)^{n-1}$. Dari bentuk yang difaktorkan ia $\lambda_1+\dots+\lambda_n$. Di rumus besar determinan setiap suku yang meninggalkan diagonal melewatkan paling sedikit **dua** isi diagonal, jadi berderajat paling tinggi $n-2$. Hanya $(a_{11}-\lambda)\cdots(a_{nn}-\lambda)$ yang menyumbang, dan ia memberi $a_{11}+\dots+a_{nn}$. $\blacksquare$ ¦ **Step 3: the sum.** Compare the coefficients of $(-\lambda)^{n-1}$. From the factored form it is $\lambda_1+\dots+\lambda_n$. In the big formula for the determinant every term that leaves the diagonal misses at least **two** diagonal entries, so has degree at most $n-2$. Only $(a_{11}-\lambda)\cdots(a_{nn}-\lambda)$ contributes, and it gives $a_{11}+\dots+a_{nn}$. $\blacksquare$
. **Batas berlakunya:** eliminasi mengubah nilai eigen, jadi nilai eigen **bukan** pivot, walaupun hasil kalinya sama (sampai tandanya). Hanya untuk matriks segitiga nilai eigen dan pivot sama-sama bisa dibaca di diagonal. ¦ **Where it stops:** elimination changes the eigenvalues, so they are **not** the pivots, even though the products agree (up to sign). Only for triangular matrices can both the eigenvalues and the pivots be read off the diagonal.
}
# Diagonalisasi ¦ Diagonalisation
. Misalkan $A$ punya $n$ vektor eigen yang [bebas linear](#/math/lessons/la-basis). Taruh mereka sebagai kolom-kolom matriks $S$, dan nilai-nilai eigennya di matriks diagonal $\Lambda$ (lambda besar). Kolom demi kolom $Ax_i=\lambda_ix_i$ menjadi $AS=S\Lambda$, jadi ¦ Suppose $A$ has $n$ [independent](#/math/lessons/la-basis) eigenvectors. Put them in the columns of a matrix $S$, and their eigenvalues in a diagonal matrix $\Lambda$ (capital lambda). Column by column $Ax_i=\lambda_ix_i$ becomes $AS=S\Lambda$, so
= A=S\Lambda S^{-1},\qquad A^k=S\Lambda^kS^{-1}
. Rumus yang kedua benar karena di $S\Lambda S^{-1}S\Lambda S^{-1}\cdots$ setiap $S^{-1}S$ menjadi $I$. Pangkat matriks diagonal $\Lambda$ hanya pangkat dari setiap isinya. ¦ The second formula holds because in $S\Lambda S^{-1}S\Lambda S^{-1}\cdots$ every $S^{-1}S$ becomes $I$. Powers of the diagonal matrix $\Lambda$ are just powers of each entry.
. Dibaca dari kanan ke kiri: $S^{-1}$ menulis vektornya sebagai campuran vektor-vektor eigen, $\Lambda^k$ mengalikan setiap bagian dengan $\lambda_i^k$, dan $S$ menjumlahkan semuanya kembali. ¦ Read from right to left: $S^{-1}$ writes the vector as a mixture of eigenvectors, $\Lambda^k$ multiplies each part by $\lambda_i^k$, and $S$ adds everything up again.
{! Vektor-vektor eigen dari nilai eigen yang **berbeda** selalu bebas linear. ¦ Eigenvectors of **different** eigenvalues are always independent.
. **Asumsi:** $\lambda_1,\dots,\lambda_k$ semuanya berbeda, dengan vektor eigen $x_1,\dots,x_k$. ¦ **Assumption:** $\lambda_1,\dots,\lambda_k$ are all different, with eigenvectors $x_1,\dots,x_k$.
. **Langkah 1: andaikan ada hubungan.** $c_1x_1+\dots+c_kx_k=0$. ¦ **Step 1: suppose there is a relation.** $c_1x_1+\dots+c_kx_k=0$.
. **Langkah 2: hapus semua kecuali satu.** Kalikan dengan $(A-\lambda_2I)(A-\lambda_3I)\cdots(A-\lambda_kI)$. Faktor $A-\lambda_iI$ membuat $x_i$ menjadi nol, dan mengalikan $x_1$ dengan $\lambda_1-\lambda_i$. Yang tersisa ¦ **Step 2: remove all but one.** Multiply by $(A-\lambda_2I)(A-\lambda_3I)\cdots(A-\lambda_kI)$. The factor $A-\lambda_iI$ turns $x_i$ into zero, and multiplies $x_1$ by $\lambda_1-\lambda_i$. What remains is
= c_1(\lambda_1-\lambda_2)(\lambda_1-\lambda_3)\cdots(\lambda_1-\lambda_k)\,x_1=0
. **Langkah 3: kesimpulannya.** Tidak satu pun selisihnya nol, jadi $c_1=0$. Untuk $c$ yang lain buktinya sama. $\blacksquare$ ¦ **Step 3: the conclusion.** None of the differences is zero, so $c_1=0$. The proof for the other $c$ is the same. $\blacksquare$
. **Artinya.** Matriks $n\times n$ dengan $n$ nilai eigen yang berbeda selalu bisa didiagonalkan. ¦ **What it means.** An $n\times n$ matrix with $n$ different eigenvalues can always be diagonalised.
. **Batas berlakunya:** kalau ada nilai yang berulang, matriksnya kadang bisa dan kadang tidak. $I$ punya vektor eigen yang lengkap, tetapi $\begin{bmatrix}1&1\\0&1\end{bmatrix}$ hanya punya satu arah, $(1,0)$. ¦ **Where it stops:** with a repeated value it sometimes works and sometimes not. $I$ has a full set of eigenvectors, but $\begin{bmatrix}1&1\\0&1\end{bmatrix}$ has only one direction, $(1,0)$.
}
{= Bilangan Fibonacci adalah $0,1,1,2,3,5,\dots$, dengan $F_{k+1}=F_k+F_{k-1}$. Cari rumus langsung untuk $F_k$. ¦ The Fibonacci numbers are $0,1,1,2,3,5,\dots$, with $F_{k+1}=F_k+F_{k-1}$. Find a direct formula for $F_k$.
. **Jadikan matriks.** Kumpulkan dua bilangan yang berurutan dalam sebuah vektor: ¦ **Turn it into a matrix.** Collect two consecutive numbers in a vector:
= \begin{bmatrix}F_{k+1}\\F_k\end{bmatrix}=\begin{bmatrix}1&1\\1&0\end{bmatrix}^k\begin{bmatrix}1\\0\end{bmatrix},\qquad\lambda^2-\lambda-1=0,\quad\lambda=\frac{1\pm\sqrt5}{2}
. **Pecah keadaan awalnya.** Vektor eigennya $(\lambda,1)$, dan $(1,0)=\frac{1}{\sqrt5}\bigl((\lambda_1,1)-(\lambda_2,1)\bigr)$. Setiap bagian lalu dikalikan dengan $\lambda^k$ miliknya sendiri. Baca baris yang kedua: ¦ **Split the starting state.** The eigenvectors are $(\lambda,1)$, and $(1,0)=\frac{1}{\sqrt5}\bigl((\lambda_1,1)-(\lambda_2,1)\bigr)$. Each part is then multiplied by its own $\lambda^k$. Read the second row:
= F_k=\frac{1}{\sqrt5}\left[\left(\frac{1+\sqrt5}2\right)^k-\left(\frac{1-\sqrt5}2\right)^k\right]
. **Artinya.** Suku kedua selalu lebih kecil dari 0.45, jadi $F_k$ adalah bilangan bulat yang terdekat dengan suku pertama. Setiap persamaan beda, juga sebuah filter digital, punya jawaban seperti ini. $\lambda$-nya di sana disebut [pole](#/signals/lessons/transformasi-z). ¦ **What it means.** The second term is always smaller than 0.45, so $F_k$ is the integer nearest to the first term. Every difference equation, a digital filter included, has an answer like this. There the $\lambda$ are called [poles](#/signals/lessons/transformasi-z).
}
# Ringkasan ¦ Summary
| Hal ¦ Item | Rumus ¦ Formula |
| Nilai eigen ¦ Eigenvalues | $\det(A-\lambda I)=0$ |
| Vektor eigen ¦ Eigenvectors | $(A-\lambda I)x=0$, $x\ne0$ |
| Pemeriksaan ¦ Checks | $\sum\lambda_i=\operatorname{trace}A$, $\prod\lambda_i=\det A$ |
| Diagonalisasi ¦ Diagonal form | $A=S\Lambda S^{-1}$ |
| Pangkat ¦ Powers | $A^k=S\Lambda^kS^{-1}$ |
# Tantangan ¦ Challenges
{ **Kode untuk sebuah cakram.** $u_k$ adalah banyaknya deret bilangan 0 dan 1 sepanjang $k$ yang tidak punya dua angka 1 bersebelahan **dan** tidak punya tiga angka 0 berturut-turut. Tulis matriks untuk perkembangannya, dan cari seberapa cepat $u_k$ tumbuh. ¦ **A code for a disc.** $u_k$ is the number of strings of zeros and ones of length $k$ that have no two adjacent 1s **and** no three 0s in a row. Write the matrix of its growth, and find how fast $u_k$ grows.
. **Keadaannya.** Yang menentukan hanya bagaimana deret itu berakhir: ‹1›, ‹10› atau ‹100›. Dari ‹1› hanya boleh ke ‹10›. Dari ‹10› boleh ke ‹1› atau ‹100›. Dari ‹100› hanya boleh ke ‹1›. ¦ **The states.** All that matters is how the string ends: ‹1›, ‹10› or ‹100›. From ‹1› it may only go to ‹10›. From ‹10› it may go to ‹1› or ‹100›. From ‹100› only to ‹1›.
= A=\begin{bmatrix}0&1&1\\1&0&0\\0&1&0\end{bmatrix},\qquad\det(\lambda I-A)=\lambda^3-\lambda-1
. **Akar-akarnya.** Yang real $\lambda=1.3247$. Hasil kali ketiganya 1, jadi dua yang kompleks masing-masing punya besar $\frac{1}{\sqrt{1.3247}}=0.869$. Itu di bawah 1, jadi sumbangannya hilang dan $u_k\approx c\cdot1.3247^k$. ¦ **The roots.** The real one is $\lambda=1.3247$. The product of all three is 1, so the two complex ones each have size $\frac{1}{\sqrt{1.3247}}=0.869$. That is below 1, so their contribution dies out and $u_k\approx c\cdot1.3247^k$.
. **Artinya.** Dengan $k$ simbol kita bisa membedakan kira-kira $1.3247^k$ pesan, jadi setiap simbol membawa $\log_2 1.3247=0.406$ bit. Kode pada CD dan hard disk, yang juga melarang pola-pola tertentu, dianalisis dengan cara yang sama. ¦ **What it means.** With $k$ symbols we can distinguish about $1.3247^k$ messages, so each symbol carries $\log_2 1.3247=0.406$ bits. The codes on CDs and hard disks, which also forbid certain patterns, are analysed in the same way.
}
{ **$AB$ dan $BA$.** $A$ berukuran $m\times n$ dan $B$ berukuran $n\times m$. Buktikan bahwa $AB$ dan $BA$ punya nilai eigen bukan nol yang sama. ¦ **$AB$ and $BA$.** $A$ is $m\times n$ and $B$ is $n\times m$. Prove that $AB$ and $BA$ have the same nonzero eigenvalues.
. **Pindahkan vektornya.** Ambil $ABx=\lambda x$ dengan $\lambda\ne0$ dan $x\ne0$. Kalikan dengan $B$: $BA(Bx)=\lambda(Bx)$. ¦ **Move the vector.** Take $ABx=\lambda x$ with $\lambda\ne0$ and $x\ne0$. Multiply by $B$: $BA(Bx)=\lambda(Bx)$.
. **$Bx$ bukan nol.** Kalau $Bx=0$, maka $\lambda x=A(Bx)=0$, dan itu salah. Jadi $Bx$ adalah vektor eigen $BA$ dengan nilai yang sama. Peran $A$ dan $B$ bisa ditukar. $\blacksquare$ ¦ **$Bx$ is not zero.** If $Bx=0$, then $\lambda x=A(Bx)=0$, which is false. So $Bx$ is an eigenvector of $BA$ with the same value. The roles of $A$ and $B$ can be exchanged. $\blacksquare$
. **Sebuah pemakaian.** Matriks $uv^T$ berukuran $1000\times1000$ punya nilai eigen yang sama dengan matriks $1\times1$ $v^Tu$, ditambah 999 bilangan nol. ¦ **One use.** The $1000\times1000$ matrix $uv^T$ has the same eigenvalue as the $1\times1$ matrix $v^Tu$, plus 999 zeros.
}
{ **Matriks yang tidak mungkin.** Buktikan bahwa tidak ada matriks $A$ dan $B$ dengan $AB-BA=I$. Di mekanika kuantum posisi $x$ dan momentum $p$ memenuhi $xp-px=i\hbar$, dan itu persamaan yang sama sampai sebuah faktor. Di mana buktinya gagal? ¦ **An impossible matrix.** Prove that there are no matrices $A$ and $B$ with $AB-BA=I$. In quantum mechanics position $x$ and momentum $p$ satisfy $xp-px=i\hbar$, which is the same equation up to a factor. Where does the proof fail?
. **Buktinya.** $\operatorname{trace}(AB)=\sum_{i,j}a_{ij}b_{ji}=\operatorname{trace}(BA)$. Jadi ruas kiri punya trace 0, sedangkan $\operatorname{trace}I=n$. $\blacksquare$ ¦ **The proof.** $\operatorname{trace}(AB)=\sum_{i,j}a_{ij}b_{ji}=\operatorname{trace}(BA)$. So the left side has trace 0, while $\operatorname{trace}I=n$. $\blacksquare$
. **Di dimensi tak hingga** trace-nya sebuah jumlah tak hingga yang bisa divergen, jadi buktinya tidak berlaku. Kesimpulannya mengejutkan: posisi dan momentum **tidak mungkin** diwakili oleh matriks yang berhingga, jadi ruang keadaan sebuah partikel harus berdimensi tak hingga. ¦ **In infinite dimensions** the trace is an infinite sum that may diverge, so the proof does not apply. The conclusion is surprising: position and momentum **cannot** be represented by finite matrices, so the state space of a particle must have infinite dimension.
}
? $A$ punya nilai eigen 2 dan $-3$. Apa nilai eigen $A^2+I$? ¦ $A$ has the eigenvalues 2 and $-3$. What are the eigenvalues of $A^2+I$?
+ 5 dan 10 ¦ 5 and 10
- 4 dan 9 ¦ 4 and 9
- 3 dan $-2$ ¦ 3 and $-2$
- 5 dan $-8$ ¦ 5 and $-8$
^ Vektor eigennya tetap sama, dan $(A^2+I)x=(\lambda^2+1)x$. ¦ The eigenvectors stay the same, and $(A^2+I)x=(\lambda^2+1)x$.
? Nilai eigen apa saja yang bisa dimiliki sebuah matriks proyeksi? ¦ Which eigenvalues can a projection matrix have?
+ Hanya 0 dan 1 ¦ Only 0 and 1
- Hanya 1 ¦ Only 1
- $\pm1$
- Semua bilangan antara 0 dan 1 ¦ All numbers between 0 and 1
^ $P^2=P$ memberi $\lambda^2=\lambda$. ¦ $P^2=P$ gives $\lambda^2=\lambda$.
? Salah satu nilai eigen $A$ adalah 0. Apa artinya? ¦ One of the eigenvalues of $A$ is 0. What does it mean?
+ $A$ singular ¦ $A$ is singular
- $A=0$
- $A$ tidak bisa didiagonalkan ¦ $A$ cannot be diagonalised
- Vektor eigennya nol ¦ Its eigenvector is zero
^ Ada $x\ne0$ dengan $Ax=0\cdot x=0$. ¦ There is an $x\ne0$ with $Ax=0\cdot x=0$.
? Apa nilai eigen dari putaran 90° di bidang? ¦ What are the eigenvalues of a 90° rotation of the plane?
+ $\pm j$
- $\pm1$
- 0 dan 1 ¦ 0 and 1
- Tidak ada, juga tidak yang kompleks ¦ None, not even complex ones
^ Tidak ada arah real yang tetap sama. Trace 0 dan determinan 1 memberi $\lambda^2=-1$. Di sini $j$ satuan imajiner. ¦ No real direction stays the same. Trace 0 and determinant 1 give $\lambda^2=-1$. Here $j$ is the imaginary unit.
? Kapan $A^k\to0$ untuk $k\to\infty$? ¦ When does $A^k\to0$ as $k\to\infty$?
+ Kalau semua $|\lambda|<1$ ¦ If all $|\lambda|<1$
- Kalau semua $\lambda<0$ ¦ If all $\lambda<0$
- Kalau $|\det A|<1$ ¦ If $|\det A|<1$
- Kalau semua isi $A$ di bawah 1 ¦ If all entries of $A$ are below 1
^ $\begin{bmatrix}2&0\\0&0.1\end{bmatrix}$ punya determinan 0.2, tetapi pangkat-pangkatnya tetap membesar tanpa batas. ¦ $\begin{bmatrix}2&0\\0&0.1\end{bmatrix}$ has determinant 0.2, but its powers still grow without bound.
? Apa yang sama pada $A$ dan $A^T$? ¦ What do $A$ and $A^T$ have in common?
+ Nilai eigennya, tetapi biasanya bukan vektor eigennya ¦ The eigenvalues, but usually not the eigenvectors
- Vektor eigennya, tetapi bukan nilai eigennya ¦ The eigenvectors, but not the eigenvalues
- Nilai dan vektor eigennya ¦ Both eigenvalues and eigenvectors
- Tidak ada yang sama ¦ Nothing at all
^ $\det(A-\lambda I)=\det(A^T-\lambda I)$, jadi persamaan karakteristiknya sama. ¦ $\det(A-\lambda I)=\det(A^T-\lambda I)$, so the characteristic equations are the same.
`),

lesson('la-markov', 'la-nilai-eigen', 'Markov dan persamaan diferensial ¦ Markov matrices and differential equations', 'Bab ini menjelaskan apa yang terjadi kalau sebuah matriks bekerja berulang-ulang, dalam langkah atau terus-menerus. Setiap vektor eigen berkembang sendiri, tanpa terganggu yang lain. ¦ This chapter explains what happens when a matrix acts again and again, in steps or continuously. Every eigenvector develops by itself, undisturbed by the others.', String.raw`
. Ada dua cara waktu bisa berjalan. Sebuah mesin diperiksa sekali sehari, jadi keadaannya melompat: $u_{k+1}=Au_k$. Tegangan di sebuah rangkaian berubah terus-menerus: $\frac{du}{dt}=Au$. Di kedua kasus $u$ sebuah vektor yang menggambarkan keadaannya, dan $A$ matriks yang tetap. ¦ There are two ways in which time can pass. A machine is inspected once a day, so its state jumps: $u_{k+1}=Au_k$. The voltages in a circuit change continuously: $\frac{du}{dt}=Au$. In both cases $u$ is a vector describing the state, and $A$ a fixed matrix.
. [Nilai dan vektor eigen](#/math/lessons/la-eigen) menyelesaikan keduanya sekaligus. Tulis keadaan awalnya sebagai campuran vektor-vektor eigen, $u_0=c_1x_1+\dots+c_nx_n$. Untuk satu vektor eigen setiap langkah hanyalah perkalian dengan $\lambda_i$. Kalau waktunya kontinu, setiap bagian memenuhi $c'=\lambda_ic$, dan jawabannya sebuah [eksponensial](#/math/lessons/ka-eksponen): ¦ [Eigenvalues and eigenvectors](#/math/lessons/la-eigen) solve both at once. Write the starting state as a mixture of eigenvectors, $u_0=c_1x_1+\dots+c_nx_n$. For a single eigenvector each step is just a multiplication by $\lambda_i$. In continuous time each part satisfies $c'=\lambda_ic$, and its answer is an [exponential](#/math/lessons/ka-eksponen):
= u_k=\sum c_i\lambda_i^k\,x_i,\qquad u(t)=\sum c_ie^{\lambda_it}\,x_i
. Nilai eigennya jadi menentukan nasib setiap bagian. Di tabel ini $\mathrm{Re}$ berarti bagian real. ¦ So the eigenvalues decide the fate of each part. In this table $\mathrm{Re}$ means the real part.
| Perilaku ¦ Behaviour | $u_{k+1}=Au_k$ | $u'=Au$ |
| Menuju nol ¦ Goes to zero | $\lvert\lambda\rvert<1$ | $\mathrm{Re}\,\lambda<0$ |
| Keadaan tunak: tidak berubah lagi ¦ Steady state: no longer changes | $\lambda=1$ | $\lambda=0$ |
| Membesar tanpa batas ¦ Grows without bound | $\lvert\lambda\rvert>1$ | $\mathrm{Re}\,\lambda>0$ |
# Matriks Markov ¦ Markov matrices
. Banyak sistem berpindah secara acak di antara beberapa keadaan: cuaca, sebuah mesin, seorang pengunjung yang mengeklik tautan. Kita tidak tahu di mana ia besok, tetapi kita tahu peluang setiap perpindahannya. ¦ Many systems move at random between a few states: the weather, a machine, a visitor clicking links. We do not know where it will be tomorrow, but we do know the probability of each move.
: Matriks Markov ¦ Markov matrix :: matriks persegi dengan isi yang tidak negatif, dan dengan jumlah 1 di setiap kolom. $a_{ij}$ adalah peluang pindah **dari** keadaan $j$ **ke** keadaan $i$. Kalau $u_k$ berisi peluang untuk setiap keadaan di langkah $k$, maka $u_{k+1}=Au_k$. ¦ a square matrix with nonnegative entries, and with the sum 1 in every column. $a_{ij}$ is the probability of moving **from** state $j$ **to** state $i$. If $u_k$ holds the probability of each state at step $k$, then $u_{k+1}=Au_k$.
. Setiap kolom berjumlah 1 karena sistemnya pasti pergi ke suatu tempat. (Di [bab tentang rantai Markov](#/math/lessons/pr-markov) peluang yang sama ditulis per baris.) ¦ Every column sums to 1 because the system must go somewhere. (In the [chapter on Markov chains](#/math/lessons/pr-markov) the same probabilities are written by rows.)
{! Matriks Markov selalu punya nilai eigen 1, dan semua nilai eigen yang lain memenuhi $|\lambda|\le1$. ¦ A Markov matrix always has the eigenvalue 1, and all other eigenvalues satisfy $|\lambda|\le1$.
. **Asumsi:** semua isinya $\ge0$, dan setiap kolom berjumlah 1. ¦ **Assumption:** all entries are $\ge0$, and every column sums to 1.
. **Langkah 1: nilai eigen 1.** Kolom yang berjumlah 1 berarti $A^T\mathbf1=\mathbf1$, dengan $\mathbf1$ vektor yang semua isinya 1. Jadi 1 nilai eigen dari $A^T$. $A$ dan $A^T$ punya nilai eigen yang sama, jadi 1 juga nilai eigen dari $A$. ¦ **Step 1: the eigenvalue 1.** Columns summing to 1 means $A^T\mathbf1=\mathbf1$, with $\mathbf1$ the vector of all ones. So 1 is an eigenvalue of $A^T$. $A$ and $A^T$ have the same eigenvalues, so 1 is an eigenvalue of $A$ too.
. **Langkah 2: tidak ada yang lebih besar.** Ambil $Ax=\lambda x$ dan jumlahkan nilai mutlak semua isinya: ¦ **Step 2: none is larger.** Take $Ax=\lambda x$ and add up the absolute values of all entries:
= |\lambda|\sum_i|x_i|=\sum_i\Bigl|\sum_ja_{ij}x_j\Bigr|\le\sum_j\Bigl(\sum_ia_{ij}\Bigr)|x_j|=\sum_j|x_j|
. Bagi dengan $\sum|x_j|$, yang tidak nol, dan didapat $|\lambda|\le1$. $\blacksquare$ ¦ Divide by $\sum|x_j|$, which is not zero, to get $|\lambda|\le1$. $\blacksquare$
. **Batas berlakunya:** $u_k$ pasti menuju satu keadaan tunak hanya kalau 1 satu-satunya nilai eigen dengan besar 1. Itu terjamin kalau semua isi $A$, atau semua isi suatu pangkat $A^m$, positif. Contoh yang gagal adalah $\begin{bmatrix}0&1\\1&0\end{bmatrix}$. Ia berganti-ganti selamanya, karena nilai eigennya yang lain $-1$. ¦ **Where it stops:** $u_k$ is sure to approach one steady state only if 1 is the only eigenvalue of size 1. That is guaranteed if all entries of $A$, or of some power $A^m$, are positive. An example that fails is $\begin{bmatrix}0&1\\1&0\end{bmatrix}$. It alternates for ever, because its other eigenvalue is $-1$.
}
{= Sebuah mesin punya tiga keadaan. Dari baik (G) setiap hari 10% menjadi aus (D). Dari aus 30% menjadi rusak (B). Dari rusak 50% selesai diperbaiki dan kembali baik. Berapa bagian dari waktunya mesin itu rusak, dan setelah berapa hari jawaban itu berlaku? ¦ A machine has three states. From good (G) each day 10% become worn (D). From worn 30% break (B). From broken 50% are repaired and become good again. What part of the time is the machine broken, and after how many days is that answer valid?
. **Matriksnya**, dengan urutan G, D, B: ¦ **The matrix**, in the order G, D, B:
= A=\begin{bmatrix}0.9&0&0.5\\0.1&0.7&0\\0&0.3&0.5\end{bmatrix}
. **Keadaan tunaknya.** Di sana yang masuk ke setiap keadaan sama dengan yang keluar: $0.1G=0.3D=0.5B$, jadi $G:D:B=15:5:3$. Mesinnya rusak $\frac3{23}=13.0\%$ dari waktunya. ¦ **The steady state.** There as much enters each state as leaves it: $0.1G=0.3D=0.5B$, so $G:D:B=15:5:3$. The machine is broken $\frac3{23}=13.0\%$ of the time.
. **Kecepatannya.** Jumlah dua nilai eigen yang lain adalah trace dikurangi 1, yaitu $2.1-1=1.1$, dan hasil kalinya $\det A=0.33$. Jadi $\lambda=0.55\pm0.166j$, dengan besar $\sqrt{0.33}=0.574$. ¦ **The speed.** The other two eigenvalues add up to the trace minus 1, so $2.1-1=1.1$, and their product is $\det A=0.33$. So $\lambda=0.55\pm0.166j$, of size $\sqrt{0.33}=0.574$.
. **Artinya.** Pengaruh keadaan awalnya turun di bawah 1% kalau $0.574^k<0.01$, jadi setelah 9 hari. ¦ **What it means.** The influence of the starting state falls below 1% when $0.574^k<0.01$, so after 9 days.
}
& la-mesin Mesin mulai dari keadaan baik. Geser peluang perbaikannya, dan lihat keadaan tunak serta kecepatannya berubah. ¦ The machine starts out good. Move the repair chance and watch the steady state and the speed change.
# Eksponensial matriks ¦ The matrix exponential
. Untuk satu bilangan $u'=au$ punya jawaban $u(t)=e^{at}u(0)$. Kita ingin menulis hal yang sama untuk sebuah matriks. Tetapi apa arti $e$ pangkat sebuah matriks? [Deret Taylor](#/math/lessons/ka-aproksimasi) dari $e^x$ hanya memakai penjumlahan dan perkalian, dan keduanya bisa dilakukan dengan matriks: ¦ For a single number $u'=au$ has the answer $u(t)=e^{at}u(0)$. We would like to write the same for a matrix. But what does $e$ to the power of a matrix mean? The [Taylor series](#/math/lessons/ka-aproksimasi) of $e^x$ uses only addition and multiplication, and both can be done with matrices:
= e^{At}=I+At+\frac{(At)^2}{2!}+\frac{(At)^3}{3!}+\cdots
{! $\frac{d}{dt}e^{At}=Ae^{At}$, dan kalau $A=S\Lambda S^{-1}$ maka $e^{At}=Se^{\Lambda t}S^{-1}$. ¦ $\frac{d}{dt}e^{At}=Ae^{At}$, and if $A=S\Lambda S^{-1}$ then $e^{At}=Se^{\Lambda t}S^{-1}$.
. **Asumsi:** $A$ matriks persegi $n\times n$. ¦ **Assumption:** $A$ is a square $n\times n$ matrix.
. **Langkah 1: deretnya konvergen.** Kalau $M$ isi terbesar dari $A$, isi $A^k$ paling besar $(nM)^k$. Pembaginya $k!$, dan itu tumbuh lebih cepat, untuk setiap $t$. ¦ **Step 1: the series converges.** If $M$ is the largest entry of $A$, the entries of $A^k$ are at most $(nM)^k$. The divisor is $k!$, which grows faster, for every $t$.
. **Langkah 2: turunkan suku demi suku.** $\frac{d}{dt}\frac{A^kt^k}{k!}=A\,\frac{A^{k-1}t^{k-1}}{(k-1)!}$. Jumlah semua suku itu $Ae^{At}$. ¦ **Step 2: differentiate term by term.** $\frac{d}{dt}\frac{A^kt^k}{k!}=A\,\frac{A^{k-1}t^{k-1}}{(k-1)!}$. The sum of all these terms is $Ae^{At}$.
. **Langkah 3: bentuk diagonalnya.** Di setiap suku $A^k=S\Lambda^kS^{-1}$, jadi $S$ bisa dikeluarkan ke kiri dan $S^{-1}$ ke kanan. $\blacksquare$ ¦ **Step 3: the diagonal form.** In every term $A^k=S\Lambda^kS^{-1}$, so $S$ can be taken out to the left and $S^{-1}$ to the right. $\blacksquare$
. **Artinya.** $u(t)=e^{At}u(0)$ memenuhi $u'=Au$ untuk **setiap** $A$, juga kalau $A$ tidak bisa didiagonalkan. ¦ **What it means.** $u(t)=e^{At}u(0)$ satisfies $u'=Au$ for **every** $A$, even if $A$ cannot be diagonalised.
. **Batas berlakunya:** $e^{A+B}=e^Ae^B$ pasti benar kalau $AB=BA$, tetapi umumnya salah kalau tidak. Di mekanika kuantum perbedaan itu punya akibat yang bisa diukur. ¦ **Where it stops:** $e^{A+B}=e^Ae^B$ is certain if $AB=BA$, but generally false otherwise. In quantum mechanics that difference has measurable consequences.
}
{= Dua kapasitor 1 F dihubungkan oleh resistor 1 Ω, dan masing-masing juga dihubungkan ke tanah lewat resistor 1 Ω. Mula-mula tegangannya 2 V dan 0 V. Berapa tegangan keduanya setelah 1 s? ¦ Two 1 F capacitors are joined by a 1 Ω resistor, and each is also connected to ground through a 1 Ω resistor. At first their voltages are 2 V and 0 V. What are both voltages after 1 s?
. **Persamaannya.** Arus yang keluar dari kapasitor pertama adalah $u_1$ ke tanah dan $u_1-u_2$ ke kapasitor kedua, jadi $u_1'=-2u_1+u_2$. Untuk yang kedua sama: ¦ **The equations.** The currents leaving the first capacitor are $u_1$ to ground and $u_1-u_2$ to the second capacitor, so $u_1'=-2u_1+u_2$. The second is alike:
= \frac{du}{dt}=\begin{bmatrix}-2&1\\1&-2\end{bmatrix}u,\qquad\lambda=-1:\ (1,1),\quad\lambda=-3:\ (1,-1)
. **Pecah keadaan awalnya.** $u(0)=(2,0)=(1,1)+(1,-1)$, jadi $u(t)=e^{-t}(1,1)+e^{-3t}(1,-1)$. Setelah 1 s tegangannya $0.418$ V dan $0.318$ V. ¦ **Split the starting state.** $u(0)=(2,0)=(1,1)+(1,-1)$, so $u(t)=e^{-t}(1,1)+e^{-3t}(1,-1)$. After 1 s the voltages are $0.418$ V and $0.318$ V.
. **Artinya.** Rata-rata kedua tegangan bocor perlahan ke tanah. Selisihnya hilang tiga kali lebih cepat, karena untuk itu ada jalan tambahan di antara keduanya. ¦ **What it means.** The average of the two voltages leaks slowly to ground. Their difference disappears three times faster, because for it there is an extra path between the two.
}
# Ringkasan ¦ Summary
| Hal ¦ Item | Langkah demi langkah ¦ Step by step | Kontinu ¦ Continuous |
| Persamaan ¦ Equation | $u_{k+1}=Au_k$ | $u'=Au$ |
| Jawaban ¦ Answer | $u_k=A^ku_0$ | $u(t)=e^{At}u(0)$ |
| Satu bagian ¦ One part | $c_i\lambda_i^kx_i$ | $c_ie^{\lambda_it}x_i$ |
| Stabil kalau ¦ Stable if | $\lvert\lambda_i\rvert<1$ | $\mathrm{Re}\,\lambda_i<0$ |
# Tantangan ¦ Challenges
{ **Sebuah mesin pencari.** Sebuah halaman web penting kalau halaman-halaman penting menautkannya. Ubah kalimat yang berputar itu menjadi sebuah masalah nilai eigen. Jelaskan juga mengapa Google menambahkan "dengan peluang 15% lompat ke halaman acak". ¦ **A search engine.** A web page is important if important pages link to it. Turn that circular sentence into an eigenvalue problem. Also explain why Google added "with probability 15% jump to a random page".
. **Masalahnya.** Bayangkan seseorang yang di setiap halaman mengeklik salah satu tautannya dengan peluang yang sama. Matriks tautannya $L$ sebuah matriks Markov. Pentingnya sebuah halaman adalah bagian dari waktu yang dihabiskan di sana, jadi keadaan tunaknya: $Lx=x$. ¦ **The problem.** Imagine someone who on each page clicks one of its links, each with equal probability. The link matrix $L$ is a Markov matrix. The importance of a page is the part of the time spent there, so the steady state: $Lx=x$.
. **Mengapa ada lompatan.** Tanpanya bisa ada kelompok halaman yang tertutup, sehingga ada beberapa keadaan tunak, atau sebuah siklus dengan $|\lambda|=1$. Matriks $G=0.85L+\frac{0.15}n\mathbf1\mathbf1^T$ hanya punya isi yang positif, jadi keadaan tunaknya tunggal. ¦ **Why there are jumps.** Without them there can be closed groups of pages, so that there are several steady states, or a cycle with $|\lambda|=1$. The matrix $G=0.85L+\frac{0.15}n\mathbf1\mathbf1^T$ has only positive entries, so its steady state is unique.
. **Kecepatannya juga terjamin.** Untuk vektor eigen $y$ dengan $\lambda\ne1$ berlaku $\mathbf1^Ty=\mathbf1^TGy=\lambda\mathbf1^Ty$, jadi $\mathbf1^Ty=0$ dan $Gy=0.85Ly$. Karena itu $|\lambda|\le0.85$. Setelah 50 perkalian galatnya $0.85^{50}=3\times10^{-4}$, berapa pun banyaknya halaman. ¦ **The speed is guaranteed too.** For an eigenvector $y$ with $\lambda\ne1$ we have $\mathbf1^Ty=\mathbf1^TGy=\lambda\mathbf1^Ty$, so $\mathbf1^Ty=0$ and $Gy=0.85Ly$. Hence $|\lambda|\le0.85$. After 50 multiplications the error is $0.85^{50}=3\times10^{-4}$, however many pages there are.
}
{ **Energi yang kekal.** Buktikan: kalau $A^T=-A$, maka $e^{At}$ [ortogonal](#/math/lessons/la-qr). Hitung $e^{At}$ untuk $A=\begin{bmatrix}0&-1\\1&0\end{bmatrix}$. Rangkaian mana yang berperilaku seperti ini? ¦ **Conserved energy.** Prove: if $A^T=-A$, then $e^{At}$ is [orthogonal](#/math/lessons/la-qr). Compute $e^{At}$ for $A=\begin{bmatrix}0&-1\\1&0\end{bmatrix}$. Which circuit behaves like this?
. **Buktinya.** $(e^{At})^T=e^{A^Tt}=e^{-At}$. $A$ dan $-A$ boleh ditukar urutannya, jadi $e^{-At}e^{At}=e^0=I$, dan $e^{-At}$ adalah inversnya. $\blacksquare$ ¦ **The proof.** $(e^{At})^T=e^{A^Tt}=e^{-At}$. $A$ and $-A$ may be exchanged, so $e^{-At}e^{At}=e^0=I$, and $e^{-At}$ is the inverse. $\blacksquare$
. **Contohnya.** $A^2=-I$, jadi deretnya terpisah menjadi deret kosinus dan deret sinus: $e^{At}=\cos t\,I+\sin t\,A$. Itu putaran dengan sudut $t$. ¦ **The example.** $A^2=-I$, so the series splits into the cosine series and the sine series: $e^{At}=\cos t\,I+\sin t\,A$. That is a rotation by the angle $t$.
. **Rangkaiannya.** Panjang $\lVert u\rVert$ tidak berubah, jadi ada sesuatu yang kekal. Itu rangkaian LC tanpa rugi, dengan $u=(\sqrt C\,v,\sqrt L\,i)$, dan $\lVert u\rVert^2$ adalah dua kali energinya. Persamaan Schrödinger adalah versi kompleks dari hal yang sama. ¦ **The circuit.** The length $\lVert u\rVert$ does not change, so something is conserved. This is a lossless LC circuit, with $u=(\sqrt C\,v,\sqrt L\,i)$, and $\lVert u\rVert^2$ is twice its energy. The Schrödinger equation is the complex version of the same thing.
}
{ **Kapan pertama kali rusak?** Mesin di contoh mulai dalam keadaan baik. Setelah rata-rata berapa hari ia pertama kali rusak? Berikan juga rumus umumnya dengan matriks. ¦ **When does it first break?** The machine of the example starts out good. After how many days on average does it break for the first time? Also give the general formula with matrices.
. **Buang keadaan rusak.** Matriks yang tersisa, $T=\begin{bmatrix}0.9&0\\0.1&0.7\end{bmatrix}$, mencatat peluang bahwa mesinnya **belum** rusak. Peluang berada di setiap keadaan di hari $k$ adalah $T^ke_1$, dengan $e_1=(1,0)$. ¦ **Remove the broken state.** The matrix that remains, $T=\begin{bmatrix}0.9&0\\0.1&0.7\end{bmatrix}$, records the probability that the machine is **not yet** broken. The probabilities of being in each state on day $k$ are $T^ke_1$, with $e_1=(1,0)$.
. **Jumlahkan semua hari.** Banyaknya hari rata-rata di setiap keadaan adalah sebuah deret geometri, yang konvergen karena nilai eigen $T$ (0.9 dan 0.7) di bawah 1: ¦ **Add up all days.** The mean number of days in each state is a geometric series, which converges because the eigenvalues of $T$ (0.9 and 0.7) are below 1:
= \sum_{k\ge0}T^ke_1=(I-T)^{-1}\begin{bmatrix}1\\0\end{bmatrix}=\begin{bmatrix}10\\3.33\end{bmatrix}
. **Hasilnya.** Sepuluh hari baik dan 3.3 hari aus, jadi bersama-sama 13.3 hari. ¦ **The result.** Ten days good and 3.3 days worn, so 13.3 days together.
}
? $u'=Au$, dan nilai eigen $A$ adalah $-1\pm2j$. Bagaimana perilaku $u$? ¦ $u'=Au$, and the eigenvalues of $A$ are $-1\pm2j$. How does $u$ behave?
+ Ia berosilasi sambil meluruh ¦ It oscillates while decaying
- Ia meluruh tanpa osilasi ¦ It decays without oscillating
- Ia berosilasi selamanya ¦ It oscillates for ever
- Ia membesar tanpa batas ¦ It grows without bound
^ Jawabannya berisi $e^{-t}$ dikalikan $\cos2t$ dan $\sin2t$. ¦ The answer contains $e^{-t}$ times $\cos2t$ and $\sin2t$.
? Apa keadaan tunak dari $\begin{bmatrix}0.8&0.3\\0.2&0.7\end{bmatrix}$? ¦ What is the steady state of $\begin{bmatrix}0.8&0.3\\0.2&0.7\end{bmatrix}$?
+ $(0.6,0.4)$
- $(0.5,0.5)$
- $(0.8,0.2)$
- $(0.4,0.6)$
^ Yang berpindah ke dua arah harus sama banyak: $0.2x=0.3y$. ¦ The moves in both directions must balance: $0.2x=0.3y$.
? Sebuah matriks Markov $2\times2$ punya trace 1.3. Berapa nilai eigennya yang kedua? ¦ A $2\times2$ Markov matrix has trace 1.3. What is its second eigenvalue?
+ 0.3
- 1.3
- $-0.3$
- 0.7
^ Yang pertama pasti 1, dan jumlah keduanya sama dengan trace. ¦ The first is certainly 1, and the two add up to the trace.
? Berapa $\det(e^{A})$? ¦ What is $\det(e^{A})$?
+ $e^{\operatorname{trace}A}$
- $e^{\det A}$
- $1$
- $\det A$
^ Hasil kali semua $e^{\lambda_i}$ adalah $e^{\sum\lambda_i}$. Jadi determinannya tidak pernah nol, dan $e^A$ selalu punya invers. ¦ The product of all $e^{\lambda_i}$ is $e^{\sum\lambda_i}$. So the determinant is never zero, and $e^A$ always has an inverse.
? Apa yang menentukan seberapa cepat sebuah rantai Markov melupakan keadaan awalnya? ¦ What determines how fast a Markov chain forgets its starting state?
+ Besarnya nilai eigen terbesar yang kedua ¦ The size of the second-largest eigenvalue
- Nilai eigen yang terkecil ¦ The smallest eigenvalue
- Banyaknya keadaan ¦ The number of states
- Determinannya ¦ Its determinant
^ Suku dengan $\lambda_2^k$ bertahan paling lama di antara semua suku yang hilang. ¦ Of all terms that die out, the one with $\lambda_2^k$ survives longest.
? Berapa $e^{At}e^{-At}$? ¦ What is $e^{At}e^{-At}$?
+ $I$, selalu ¦ $I$, always
- $I$, tetapi hanya kalau $A$ bisa didiagonalkan ¦ $I$, but only if $A$ can be diagonalised
- $e^{A^2t^2}$
- $2I$
^ $At$ dan $-At$ boleh ditukar urutannya, jadi pangkatnya boleh dijumlahkan. ¦ $At$ and $-At$ may be exchanged, so the exponents may be added.
`),


lesson('la-simetris', 'la-nilai-eigen', 'Matriks simetris dan definit positif ¦ Symmetric and positive definite matrices', 'Bab ini menjelaskan mengapa matriks simetris selalu punya nilai eigen real dan vektor eigen yang saling tegak lurus, dan bagaimana matriks seperti itu mengukur energi. ¦ This chapter explains why symmetric matrices always have real eigenvalues and perpendicular eigenvectors, and how such matrices measure energy.', String.raw`
. Banyak matriks dari fisika simetris: $A^T=A$. Di [rangkaian resistor](#/math/lessons/la-subruang) pengaruh simpul $i$ pada simpul $j$ sama besar dengan pengaruh $j$ pada $i$. Di sebuah jembatan hal yang sama berlaku untuk gaya, dan turunan kedua sebuah fungsi juga membentuk [matriks simetris](#/math/lessons/mv-ekstrem). Kesamaan yang kecil ini punya akibat yang besar. ¦ Many matrices from physics are symmetric: $A^T=A$. In a [resistor circuit](#/math/lessons/la-subruang) the effect of node $i$ on node $j$ is as large as that of $j$ on $i$. In a bridge the same holds for forces, and the second derivatives of a function form a [symmetric matrix](#/math/lessons/mv-ekstrem) too. This small coincidence has large consequences.
# Teorema spektral ¦ The spectral theorem
. Matriks biasa bisa punya [nilai eigen](#/math/lessons/la-eigen) yang kompleks, vektor eigen yang miring, atau vektor eigen yang kurang. Untuk matriks simetris ketiganya tidak pernah terjadi. ¦ An ordinary matrix can have complex [eigenvalues](#/math/lessons/la-eigen), slanted eigenvectors, or too few eigenvectors. For symmetric matrices none of the three ever happens.
{! Setiap matriks real yang simetris punya nilai eigen real dan sebuah basis ortonormal dari vektor eigen: $A=Q\Lambda Q^T$. ¦ Every real symmetric matrix has real eigenvalues and an orthonormal basis of eigenvectors: $A=Q\Lambda Q^T$.
. **Asumsi:** $A$ real dan $A^T=A$. Nilai eigennya boleh berulang. ¦ **Assumption:** $A$ is real and $A^T=A$. Repeated eigenvalues are allowed.
. **Langkah 1: nilai eigennya real.** Ambil $Ax=\lambda x$, dengan $x$ yang mungkin kompleks, dan sebut $\bar x$ konjugatnya. Maka $\bar x^TAx=\lambda\,\bar x^Tx$. Ruas kiri sama dengan konjugat dari transposnya sendiri, karena $A$ real dan simetris, jadi ia real. $\bar x^Tx=\sum|x_i|^2$ real dan positif. Jadi $\lambda$ real. ¦ **Step 1: the eigenvalues are real.** Take $Ax=\lambda x$, with $x$ possibly complex, and call its conjugate $\bar x$. Then $\bar x^TAx=\lambda\,\bar x^Tx$. The left side equals the conjugate of its own transpose, because $A$ is real and symmetric, so it is real. $\bar x^Tx=\sum|x_i|^2$ is real and positive. So $\lambda$ is real.
. **Langkah 2: pisahkan satu arah.** Ambil satu vektor eigen $q_1$ dengan panjang 1. Kalau $y$ tegak lurus pada $q_1$, maka $q_1^TAy=(Aq_1)^Ty=\lambda_1q_1^Ty=0$. Jadi $Ay$ juga tegak lurus pada $q_1$: $A$ tidak mencampur arah $q_1$ dengan ruang yang tegak lurus padanya. ¦ **Step 2: split off one direction.** Take one eigenvector $q_1$ of length 1. If $y$ is perpendicular to $q_1$, then $q_1^TAy=(Aq_1)^Ty=\lambda_1q_1^Ty=0$. So $Ay$ is perpendicular to $q_1$ too: $A$ does not mix the direction $q_1$ with the space perpendicular to it.
. **Langkah 3: ulangi.** Di ruang yang tegak lurus itu, yang dimensinya $n-1$, $A$ tetap simetris. Di sana kita ambil $q_2$, dan seterusnya sampai ada $n$ vektor. $\blacksquare$ ¦ **Step 3: repeat.** In that perpendicular space, of dimension $n-1$, $A$ is still symmetric. There we take $q_2$, and so on until there are $n$ vectors. $\blacksquare$
. **Batas berlakunya:** kesimetriannya memang dibutuhkan. Untuk matriks kompleks syarat yang tepat adalah [Hermitian](#/math/lessons/la-hermitian). ¦ **Where it stops:** the symmetry is really needed. For complex matrices the right condition is [Hermitian](#/math/lessons/la-hermitian).
}
. Kalau $Q\Lambda Q^T$ dikalikan kolom demi baris, didapat ¦ Multiplying out $Q\Lambda Q^T$, columns times rows, gives
= A=\lambda_1q_1q_1^T+\lambda_2q_2q_2^T+\dots+\lambda_nq_nq_n^T
. Setiap $q_iq_i^T$ adalah [proyeksi](#/math/lessons/la-proyeksi) ke satu garis. Jadi matriks simetris adalah jumlah dari proyeksi-proyeksi yang saling tegak lurus, dengan bobot $\lambda_i$. ¦ Each $q_iq_i^T$ is the [projection](#/math/lessons/la-proyeksi) onto one line. So a symmetric matrix is a sum of perpendicular projections, with weights $\lambda_i$.
# Definit positif ¦ Positive definite
. Energi sebuah pegas adalah $\frac12kx^2$, dan daya di sebuah resistor $Gv^2$ (dengan $G$ konduktansinya). Keduanya kuadrat dikalikan bilangan positif, jadi tidak pernah negatif. Untuk sistem dengan banyak pegas atau banyak resistor muncul hal yang sama dengan sebuah matriks. ¦ The energy of a spring is $\frac12kx^2$, and the power in a resistor $Gv^2$ (with $G$ its conductance). Both are a square times a positive number, so they are never negative. For systems with many springs or many resistors the same appears with a matrix.
: Bentuk kuadrat ¦ Quadratic form :: bilangan $x^TAx=\sum_{i,j}a_{ij}x_ix_j$, dengan $A$ simetris. ¦ the number $x^TAx=\sum_{i,j}a_{ij}x_ix_j$, with $A$ symmetric.
: Definit positif ¦ Positive definite matrix :: matriks simetris dengan $x^TAx>0$ untuk setiap $x\ne0$. Kalau hanya $x^TAx\ge0$ yang berlaku, ia disebut semidefinit positif. ¦ a symmetric matrix with $x^TAx>0$ for every $x\ne0$. If only $x^TAx\ge0$ holds, it is called positive semidefinite.
. Memeriksa semua $x$ tidak mungkin. Untungnya ada empat cara lain yang setara. ¦ Checking every $x$ is impossible. Fortunately there are four other, equivalent ways.
{! Untuk $A$ yang simetris lima pernyataan ini setara: (1) $x^TAx>0$ untuk semua $x\ne0$. (2) Semua nilai eigennya positif. (3) Semua determinan kiri atas positif. (4) Semua pivotnya positif, tanpa menukar baris. (5) $A=R^TR$ dengan kolom-kolom $R$ yang bebas linear. ¦ For symmetric $A$ these five statements are equivalent: (1) $x^TAx>0$ for all $x\ne0$. (2) All its eigenvalues are positive. (3) All upper-left determinants are positive. (4) All its pivots are positive, without row swaps. (5) $A=R^TR$ with independent columns in $R$.
. **Asumsi:** $A$ real dan simetris. Determinan kiri atas ke-$k$ adalah determinan dari $A_k$, blok $k\times k$ di pojok kiri atas. ¦ **Assumption:** $A$ is real and symmetric. The $k$th upper-left determinant is that of $A_k$, the $k\times k$ block in the upper left corner.
. **Langkah 1: (1) dan (2).** Untuk vektor eigen $x^TAx=\lambda\lVert x\rVert^2$, jadi (1) memberi $\lambda>0$. Sebaliknya, $x^TAx=\sum\lambda_i(q_i^Tx)^2$, dan itu positif kalau semua $\lambda_i>0$. ¦ **Step 1: (1) and (2).** For an eigenvector $x^TAx=\lambda\lVert x\rVert^2$, so (1) gives $\lambda>0$. Conversely, $x^TAx=\sum\lambda_i(q_i^Tx)^2$, which is positive if all $\lambda_i>0$.
. **Langkah 2: dari (1) ke (3).** Ambil $x$ yang nol setelah tempat ke-$k$. Maka $A_k$ juga memenuhi (1), jadi semua nilai eigennya positif, dan determinannya, hasil kali mereka, juga positif. ¦ **Step 2: from (1) to (3).** Take $x$ zero after position $k$. Then $A_k$ satisfies (1) as well, so all its eigenvalues are positive, and its determinant, their product, is positive too.
. **Langkah 3: dari (3) ke (4).** Determinan $A_k$ adalah hasil kali $k$ pivot yang pertama, jadi pivot ke-$k$ adalah $\frac{\det A_k}{\det A_{k-1}}>0$. ¦ **Step 3: from (3) to (4).** The determinant of $A_k$ is the product of the first $k$ pivots, so the $k$th pivot is $\frac{\det A_k}{\det A_{k-1}}>0$.
. **Langkah 4: dari (4) ke (5).** [$A=LDL^T$](#/math/lessons/la-lu) dengan pivot positif di $D$, jadi $R=\sqrt D\,L^T$ memenuhi $R^TR=A$. Ini disebut faktorisasi **Cholesky**. ¦ **Step 4: from (4) to (5).** [$A=LDL^T$](#/math/lessons/la-lu) with positive pivots in $D$, so $R=\sqrt D\,L^T$ satisfies $R^TR=A$. This is called the **Cholesky** factorisation.
. **Langkah 5: dari (5) ke (1).** $x^TR^TRx=\lVert Rx\rVert^2$, dan itu hanya nol kalau $Rx=0$, jadi kalau $x=0$. $\blacksquare$ ¦ **Step 5: from (5) to (1).** $x^TR^TRx=\lVert Rx\rVert^2$, which is zero only if $Rx=0$, so if $x=0$. $\blacksquare$
. **Batas berlakunya:** semua **isi** yang positif tidak cukup: $\begin{bmatrix}1&2\\2&1\end{bmatrix}$ punya nilai eigen $-1$. Untuk semidefinit positif determinan kiri atas saja juga tidak cukup. Di sana harus diperiksa determinan setiap blok yang didapat dengan memilih baris dan kolom yang sama. ¦ **Where it stops:** positive **entries** are not enough: $\begin{bmatrix}1&2\\2&1\end{bmatrix}$ has the eigenvalue $-1$. For positive semidefinite the upper-left determinants alone are not enough either. There the determinant of every block obtained by choosing the same rows and columns must be checked.
}
{= Seperti apa kurva $5x^2+8xy+5y^2=1$, dan berapa luas di dalamnya? ¦ What does the curve $5x^2+8xy+5y^2=1$ look like, and what is the area inside it?
. **Matriksnya.** $8xy$ dibagi dua di kedua tempat di luar diagonal: $A=\begin{bmatrix}5&4\\4&5\end{bmatrix}$. Nilai eigennya $9$ searah $(1,1)$ dan $1$ searah $(1,-1)$. ¦ **The matrix.** $8xy$ is split over the two places off the diagonal: $A=\begin{bmatrix}5&4\\4&5\end{bmatrix}$. Its eigenvalues are $9$ along $(1,1)$ and $1$ along $(1,-1)$.
. **Putar sumbunya.** Dengan koordinat $X$ dan $Y$ searah kedua vektor eigen itu, yang diputar 45°, kurvanya menjadi $9X^2+Y^2=1$: sebuah elips. ¦ **Turn the axes.** With coordinates $X$ and $Y$ along those two eigenvectors, turned by 45°, the curve becomes $9X^2+Y^2=1$: an ellipse.
. **Ukurannya.** Setengah sumbunya $\frac1{\sqrt\lambda}$, jadi $\frac13$ dan $1$. Luasnya $\pi\cdot\frac13\cdot1=\frac\pi{\sqrt{\det A}}=\frac\pi3$. ¦ **Its size.** The half-axes are $\frac1{\sqrt\lambda}$, so $\frac13$ and $1$. The area is $\pi\cdot\frac13\cdot1=\frac\pi{\sqrt{\det A}}=\frac\pi3$.
. **Artinya.** Nilai eigen yang **besar** memberi sumbu yang **pendek**: di arah itu energinya naik dengan cepat. ¦ **What it means.** A **large** eigenvalue gives a **short** axis: in that direction the energy rises quickly.
}
# Minimum dan getaran ¦ Minima and vibrations
. Fungsi $f(x)=\frac12ax^2-bx$ dengan $a>0$ adalah parabola yang terbuka ke atas, dengan minimum di $x=\frac ba$. Dengan matriks yang definit positif hal yang sama terjadi. Tulis $x^*$ untuk penyelesaian $Ax^*=b$, dan lengkapi kuadratnya: ¦ The function $f(x)=\frac12ax^2-bx$ with $a>0$ is a parabola opening upwards, with its minimum at $x=\frac ba$. With a positive definite matrix the same happens. Write $x^*$ for the solution of $Ax^*=b$, and complete the square:
= f(x)=\tfrac12x^TAx-b^Tx=\tfrac12(x-x^*)^TA(x-x^*)-\tfrac12b^TA^{-1}b
. Suku pertama tidak pernah negatif, dan hanya nol di $x^*$. Jadi menyelesaikan $Ax=b$ sama dengan mencari minimum $f$. Sebuah jaringan resistor memilih sendiri tegangan-tegangan dengan daya terkecil yang mungkin, dan itulah juga jawaban persamaan simpulnya. ¦ The first term is never negative, and is zero only at $x^*$. So solving $Ax=b$ is the same as finding the minimum of $f$. A resistor network chooses by itself the voltages of least possible power, and those are also the answer of its nodal equations.
{= Tiga massa 1 kg berderet di antara dua dinding dan dihubungkan oleh empat pegas 100 N/m. Berapa frekuensi sudut terendah dari getarannya, dan bagaimana massa-massanya bergerak? ¦ Three 1 kg masses in a row between two walls are joined by four 100 N/m springs. What is the lowest angular frequency of vibration, and how do the masses move?
. **Persamaannya.** Setiap massa ditarik oleh dua pegas, jadi untuk simpangan $u$ berlaku $\ddot u=-100K_3u$, dengan $K_3$ matriks yang punya 2 di diagonal dan $-1$ di sampingnya. ¦ **The equation.** Each mass is pulled by two springs, so the displacements $u$ satisfy $\ddot u=-100K_3u$, with $K_3$ the matrix that has 2 on the diagonal and $-1$ beside it.
. **Pecah menurut vektor eigen.** Setiap bagian memenuhi $\ddot c=-100\lambda c$ dan [bergetar](#/physics/lessons/fi-osilasi) dengan $\omega=10\sqrt\lambda$. Nilai eigen $K_3$ adalah $2-\sqrt2$, $2$ dan $2+\sqrt2$. ¦ **Split into eigenvectors.** Each part satisfies $\ddot c=-100\lambda c$ and [oscillates](#/physics/lessons/fi-osilasi) with $\omega=10\sqrt\lambda$. The eigenvalues of $K_3$ are $2-\sqrt2$, $2$ and $2+\sqrt2$.
. **Yang terendah.** $\omega=10\sqrt{2-\sqrt2}=7.65$ rad/s, dengan bentuk $(1,\sqrt2,1)$: semua massa bergerak ke arah yang sama, dan yang tengah paling jauh. ¦ **The lowest.** $\omega=10\sqrt{2-\sqrt2}=7.65$ rad/s, with shape $(1,\sqrt2,1)$: all masses move in the same direction, the middle one furthest.
. **Umumnya** untuk $n$ massa $\lambda_k=2-2\cos\frac{k\pi}{n+1}$, dan isi ke-$j$ dari vektor eigennya $\sin\frac{jk\pi}{n+1}$. Untuk $n$ yang besar ini menjadi getaran sebuah senar gitar. ¦ **In general** for $n$ masses $\lambda_k=2-2\cos\frac{k\pi}{n+1}$, and entry $j$ of the eigenvector is $\sin\frac{jk\pi}{n+1}$. For large $n$ this becomes the vibration of a guitar string.
}
# Ringkasan ¦ Summary
| Hal ¦ Item | Artinya ¦ Meaning |
| $A=Q\Lambda Q^T$ | Teorema spektral untuk $A^T=A$ ¦ The spectral theorem for $A^T=A$ |
| $x^TAx$ | Bentuk kuadrat: energi, daya, varians ¦ Quadratic form: energy, power, variance |
| Definit positif ¦ Positive definite | $x^TAx>0$, atau semua $\lambda>0$, atau semua pivot $>0$ ¦ $x^TAx>0$, or all $\lambda>0$, or all pivots $>0$ |
| $A=R^TR$ | Faktorisasi Cholesky ¦ Cholesky factorisation |
| Minimum $\frac12x^TAx-b^Tx$ ¦ Minimum of $\frac12x^TAx-b^Tx$ | Di penyelesaian $Ax=b$ ¦ At the solution of $Ax=b$ |
# Tantangan ¦ Challenges
{ **Prinsip Rayleigh.** Buktikan bahwa untuk $A$ simetris nilai terbesar dari $\frac{x^TAx}{x^Tx}$ adalah nilai eigen terbesarnya, $\lambda_{\max}$. Buktikan juga bahwa $\lambda_{\max}$ naik atau tetap kalau kita menambahkan sebuah matriks semidefinit positif $B$. ¦ **Rayleigh’s principle.** Prove that for symmetric $A$ the largest value of $\frac{x^TAx}{x^Tx}$ is its largest eigenvalue, $\lambda_{\max}$. Also prove that $\lambda_{\max}$ rises or stays the same when we add a positive semidefinite matrix $B$.
. **Bagian pertama.** Tulis $y=Q^Tx$. Perbandingannya menjadi $\frac{\sum\lambda_iy_i^2}{\sum y_i^2}$, rata-rata berbobot dari semua $\lambda_i$. Itu tidak bisa lebih besar dari $\lambda_{\max}$, dan di vektor eigennya keduanya sama. $\blacksquare$ ¦ **The first part.** Write $y=Q^Tx$. The ratio becomes $\frac{\sum\lambda_iy_i^2}{\sum y_i^2}$, a weighted mean of all $\lambda_i$. It cannot exceed $\lambda_{\max}$, and at that eigenvector the two are equal. $\blacksquare$
. **Bagian kedua.** Masukkan vektor eigen $x$ dari $\lambda_{\max}(A)$: $\lambda_{\max}(A+B)\ge\frac{x^T(A+B)x}{x^Tx}\ge\lambda_{\max}(A)$. $\blacksquare$ ¦ **The second part.** Put in the eigenvector $x$ of $\lambda_{\max}(A)$: $\lambda_{\max}(A+B)\ge\frac{x^T(A+B)x}{x^Tx}\ge\lambda_{\max}(A)$. $\blacksquare$
. Dengan cara yang sama nilai terkecilnya $\lambda_{\min}$. Di mekanika kuantum ini dipakai untuk menaksir energi terendah sebuah sistem, dengan nama prinsip variasi. ¦ In the same way the smallest value is $\lambda_{\min}$. In quantum mechanics this is used to estimate the lowest energy of a system, under the name of the variational principle.
}
{ Olimpiade: diketahui bilangan bulat positif $n$. Cari semua matriks real $A$ berukuran $n\times n$ yang semua nilai eigennya real, dan yang memenuhi $A+A^k=A^T$ untuk suatu bilangan bulat $k\ge n$. ¦ Olympiad: given is a positive integer $n$. Find all real $n\times n$ matrices $A$ whose eigenvalues are all real, and which satisfy $A+A^k=A^T$ for some integer $k\ge n$.
. Sumber: [IMC 2022, soal 2](https://www.imc-math.org.uk/imc2022/imc2022day1questions.pdf), ditulis dengan kata-kata kita sendiri. ¦ Source: [IMC 2022, problem 2](https://www.imc-math.org.uk/imc2022/imc2022day1questions.pdf), written in our own words.
. **Langkah 1: transposkan.** $A^T+(A^T)^k=A$. Jumlahkan dengan persamaan aslinya: $A^k+(A^T)^k=0$. ¦ **Step 1: transpose.** $A^T+(A^T)^k=A$. Add this to the original equation: $A^k+(A^T)^k=0$.
. **Langkah 2: $A$ simetris.** $A^T=A+A^k$ hanya dibuat dari pangkat $A$, jadi $AA^T=A^TA$. Matriks seperti itu disebut normal, dan ia punya basis ortonormal dari vektor eigen (ini dibuktikan di [bab berikutnya](#/math/lessons/la-hermitian)). Karena semua nilai eigennya real, $A=Q\Lambda Q^T$, dan itu simetris. ¦ **Step 2: $A$ is symmetric.** $A^T=A+A^k$ is made of powers of $A$ only, so $AA^T=A^TA$. Such a matrix is called normal, and it has an orthonormal basis of eigenvectors (this is proved in the [next chapter](#/math/lessons/la-hermitian)). As all its eigenvalues are real, $A=Q\Lambda Q^T$, which is symmetric.
. **Langkah 3: $A$ nol.** Dengan $A=A^T$ persamaan aslinya menjadi $A^k=0$. Jadi semua nilai eigennya 0, dan $A=Q\,0\,Q^T=0$. Hanya matriks nol yang memenuhi. $\blacksquare$ ¦ **Step 3: $A$ is zero.** With $A=A^T$ the original equation becomes $A^k=0$. So all its eigenvalues are 0, and $A=Q\,0\,Q^T=0$. Only the zero matrix satisfies the conditions. $\blacksquare$
}
{ **Tiga yang saling berlawanan.** Untuk nilai $c$ yang mana $\begin{bmatrix}1&c&c\\c&1&c\\c&c&1\end{bmatrix}$ definit positif? Apa artinya untuk tiga besaran acak yang setiap pasangannya punya korelasi $c$? ¦ **Three mutual opponents.** For which values of $c$ is $\begin{bmatrix}1&c&c\\c&1&c\\c&c&1\end{bmatrix}$ positive definite? What does it mean for three random quantities of which every pair has correlation $c$?
. **Nilai eigennya.** Matriksnya $(1-c)I+c\,\mathbf1\mathbf1^T$. Untuk $(1,1,1)$ nilainya $1+2c$, dan untuk setiap vektor yang tegak lurus padanya $1-c$, dua kali. Syaratnya $-\frac12<c<1$. ¦ **The eigenvalues.** The matrix is $(1-c)I+c\,\mathbf1\mathbf1^T$. For $(1,1,1)$ the value is $1+2c$, and for every vector perpendicular to it $1-c$, twice. The condition is $-\frac12<c<1$.
. **Artinya.** Korelasi mengukur dari $-1$ sampai $1$ seberapa kuat dua besaran bergerak bersama. Matriks korelasi $C$ harus semidefinit positif, karena $x^TCx$ sebuah [varians](#/math/lessons/pr-gabungan). Jadi tiga besaran tidak bisa semuanya saling berlawanan dengan kuat: paling jauh $-\frac12$. Untuk $n$ besaran batasnya $-\frac{1}{n-1}$. ¦ **What it means.** Correlation measures from $-1$ to $1$ how strongly two quantities move together. A correlation matrix $C$ must be positive semidefinite, because $x^TCx$ is a [variance](#/math/lessons/pr-gabungan). So three quantities cannot all oppose each other strongly: $-\frac12$ is the limit. For $n$ quantities the limit is $-\frac{1}{n-1}$.
}
? $A$ simetris dengan nilai eigen 1 dan 4, dan vektor eigen ortonormal $q_1$ dan $q_2$. Berapa $x^TAx$ untuk $x=2q_1+q_2$? ¦ $A$ is symmetric with eigenvalues 1 and 4, and orthonormal eigenvectors $q_1$ and $q_2$. What is $x^TAx$ for $x=2q_1+q_2$?
+ 8
- 6
- 9
- 25
^ $x^TAx=\sum\lambda_i(q_i^Tx)^2=1\cdot4+4\cdot1$.
? Untuk $b$ yang mana $\begin{bmatrix}2&3\\3&b\end{bmatrix}$ definit positif? ¦ For which $b$ is $\begin{bmatrix}2&3\\3&b\end{bmatrix}$ positive definite?
+ $b>4.5$
- $b>0$
- $b>3$
- $b>9$
^ Isi pertamanya sudah positif, dan determinannya harus positif: $2b-9>0$. ¦ The first entry is positive already, and the determinant must be positive: $2b-9>0$.
? $A$ dan $B$ definit positif. Apa yang bisa dikatakan tentang $A+B$? ¦ $A$ and $B$ are positive definite. What can be said about $A+B$?
+ Ia pasti definit positif ¦ It is certainly positive definite
- Ia belum tentu definit positif ¦ It need not be positive definite
- Ia pasti singular ¦ It is certainly singular
- Ia hanya definit positif kalau $AB=BA$ ¦ It is positive definite only if $AB=BA$
^ $x^T(A+B)x=x^TAx+x^TBx>0$. Hasil kali $AB$ lain ceritanya: ia belum tentu simetris. ¦ $x^T(A+B)x=x^TAx+x^TBx>0$. The product $AB$ is another matter: it need not even be symmetric.
? Kapan $A^TA$ definit positif? ¦ When is $A^TA$ positive definite?
+ Kalau kolom-kolom $A$ bebas linear ¦ If the columns of $A$ are independent
- Selalu ¦ Always
- Hanya kalau $A$ simetris ¦ Only if $A$ is symmetric
- Hanya kalau $\det A>0$ ¦ Only if $\det A>0$
^ $x^TA^TAx=\lVert Ax\rVert^2$, dan itu nol tepat di nullspace $A$. ¦ $x^TA^TAx=\lVert Ax\rVert^2$, which is zero exactly on the nullspace of $A$.
? Di sebuah titik gradien $f(x,y)$ nol dan matriks turunan keduanya $\begin{bmatrix}2&5\\5&3\end{bmatrix}$. Titik apa itu? ¦ At some point the gradient of $f(x,y)$ is zero and the matrix of second derivatives is $\begin{bmatrix}2&5\\5&3\end{bmatrix}$. What kind of point is it?
+ Sebuah titik pelana ¦ A saddle point
- Sebuah minimum ¦ A minimum
- Sebuah maksimum ¦ A maximum
- Itu tidak bisa ditentukan ¦ It cannot be determined
^ Determinannya $6-25<0$, jadi satu nilai eigen positif dan satu negatif. ¦ The determinant is $6-25<0$, so one eigenvalue is positive and one negative.
? Di arah mana elipsoid $x^TAx=1$ paling panjang? ¦ In which direction is the ellipsoid $x^TAx=1$ longest?
+ Searah vektor eigen dari $\lambda$ yang terkecil ¦ Along the eigenvector of the smallest $\lambda$
- Searah vektor eigen dari $\lambda$ yang terbesar ¦ Along the eigenvector of the largest $\lambda$
- Searah sumbu $x$ ¦ Along the $x$ axis
- Searah kolom pertama $A$ ¦ Along the first column of $A$
^ Setengah sumbunya $\frac1{\sqrt\lambda}$, jadi yang terpanjang milik $\lambda$ yang terkecil. ¦ The half-axes are $\frac1{\sqrt\lambda}$, so the longest belongs to the smallest $\lambda$.
`),

lesson('la-hermitian', 'la-nilai-eigen', 'Matriks kompleks: Hermitian, uniter, DFT ¦ Complex matrices: Hermitian, unitary, the DFT', 'Bab ini menjelaskan apa yang berubah kalau isi sebuah matriks bilangan kompleks. Hasilnya adalah bahasa untuk mekanika kuantum dan untuk transformasi Fourier diskrit. ¦ This chapter explains what changes when the entries of a matrix are complex numbers. The result is the language of quantum mechanics and of the discrete Fourier transform.', String.raw`
. Matriks sesederhana sebuah [putaran](#/math/lessons/la-eigen) sudah punya nilai eigen kompleks. Jadi bilangan kompleks tidak bisa dihindari. Di bab ini $j$ adalah satuan imajiner, $j^2=-1$, dan $\bar z$ konjugat dari $z$, yaitu $z$ dengan tanda bagian imajinernya dibalik. ¦ Even a matrix as simple as a [rotation](#/math/lessons/la-eigen) has complex eigenvalues. So complex numbers cannot be avoided. In this chapter $j$ is the imaginary unit, $j^2=-1$, and $\bar z$ the conjugate of $z$, that is, $z$ with the sign of its imaginary part reversed.
. Hanya satu hal yang harus diganti: panjang. Vektor $x=(1,j)$ punya $x^Tx=1+j^2=0$, padahal ia bukan vektor nol. Kalau satu faktornya dikonjugatkan, hasilnya $1\cdot1+(-j)\cdot j=2$, dan itu masuk akal. ¦ Only one thing has to be replaced: length. The vector $x=(1,j)$ has $x^Tx=1+j^2=0$, although it is not the zero vector. If one factor is conjugated, the result is $1\cdot1+(-j)\cdot j=2$, which makes sense.
: Transpos konjugat ¦ Conjugate transpose :: $A^H=\bar A^T$: transpos dari $A$ dengan semua isinya dikonjugatkan. Fisikawan menulis $A^\dagger$. ¦ $A^H=\bar A^T$: the transpose of $A$ with all entries conjugated. Physicists write $A^\dagger$.
: Hasil kali dalam ¦ Inner product :: pengganti hasil kali titik untuk vektor kompleks, $x^Hy=\sum\bar x_ky_k$. Panjangnya lalu $\lVert x\rVert^2=x^Hx=\sum|x_k|^2$, dan "tegak lurus" berarti $x^Hy=0$. Fisikawan menulis $\langle x|y\rangle$. ¦ the replacement of the dot product for complex vectors, $x^Hy=\sum\bar x_ky_k$. Length is then $\lVert x\rVert^2=x^Hx=\sum|x_k|^2$, and "perpendicular" means $x^Hy=0$. Physicists write $\langle x|y\rangle$.
. Dengan penggantian itu setiap jenis matriks real yang penting punya pasangan kompleksnya: ¦ With that replacement every important kind of real matrix has its complex counterpart:
| Real ¦ Real case | Kompleks ¦ Complex case | Nilai eigennya ¦ Its eigenvalues |
| $A^T=A$, simetris ¦ $A^T=A$, symmetric | $A^H=A$, **Hermitian** ¦ $A^H=A$, called **Hermitian** | Real semua ¦ All real |
| $Q^TQ=I$, ortogonal ¦ $Q^TQ=I$, orthogonal | $U^HU=I$, **uniter** ¦ $U^HU=I$, **unitary** | $\lvert\lambda\rvert=1$ |
| $A^T=-A$, antisimetris ¦ $A^T=-A$, antisymmetric | $A^H=-A$, antihermitian ¦ $A^H=-A$, anti-Hermitian | Imajiner semua ¦ All imaginary |
# Hermitian dan uniter ¦ Hermitian and unitary
{! Matriks Hermitian punya nilai eigen real, dan vektor eigen dari nilai yang berbeda saling tegak lurus. ¦ A Hermitian matrix has real eigenvalues, and eigenvectors of different eigenvalues are perpendicular.
. **Asumsi:** $A^H=A$, dan hasil kali dalamnya $x^Hy$. ¦ **Assumption:** $A^H=A$, and the inner product is $x^Hy$.
. **Langkah 1: real.** $(x^HAx)^H=x^HA^Hx=x^HAx$. Bilangan ini sama dengan konjugatnya sendiri, jadi real. Untuk vektor eigen ia sama dengan $\lambda\,x^Hx$, dan $x^Hx>0$, jadi $\lambda$ real. ¦ **Step 1: real.** $(x^HAx)^H=x^HA^Hx=x^HAx$. This number equals its own conjugate, so it is real. For an eigenvector it equals $\lambda\,x^Hx$, and $x^Hx>0$, so $\lambda$ is real.
. **Langkah 2: tegak lurus.** Ambil $Ax=\lambda x$ dan $Ay=\mu y$ dengan $\lambda\ne\mu$. Hitung $x^HAy$ dengan dua cara. Ia sama dengan $x^H(Ay)=\mu\,x^Hy$, dan juga dengan $(Ax)^Hy=\lambda\,x^Hy$. Jadi $(\lambda-\mu)\,x^Hy=0$, dan $x^Hy=0$. $\blacksquare$ ¦ **Step 2: perpendicular.** Take $Ax=\lambda x$ and $Ay=\mu y$ with $\lambda\ne\mu$. Compute $x^HAy$ in two ways. It equals $x^H(Ay)=\mu\,x^Hy$, and also $(Ax)^Hy=\lambda\,x^Hy$. So $(\lambda-\mu)\,x^Hy=0$, and $x^Hy=0$. $\blacksquare$
. **Artinya di mekanika kuantum.** Setiap besaran yang bisa diukur diwakili oleh sebuah matriks Hermitian. Hasil pengukurannya salah satu nilai eigennya, jadi sebuah bilangan real. Dua keadaan dengan hasil pasti yang berbeda saling tegak lurus, dan karena itu bisa dibedakan tanpa salah. ¦ **What it means in quantum mechanics.** Every measurable quantity is represented by a Hermitian matrix. The result of a measurement is one of its eigenvalues, so a real number. Two states with different certain results are perpendicular, and can therefore be told apart without error.
. **Batas berlakunya:** simetris saja tidak cukup kalau isinya kompleks. $\begin{bmatrix}1&j\\j&-1\end{bmatrix}$ simetris, tetapi kuadratnya nol, dan matriks itu bahkan tidak bisa didiagonalkan. ¦ **Where it stops:** symmetric alone is not enough when the entries are complex. $\begin{bmatrix}1&j\\j&-1\end{bmatrix}$ is symmetric, but its square is zero, and that matrix cannot even be diagonalised.
}
{= Cari nilai dan vektor eigen dari $H=\begin{bmatrix}1&2-2j\\2+2j&3\end{bmatrix}$. ¦ Find the eigenvalues and eigenvectors of $H=\begin{bmatrix}1&2-2j\\2+2j&3\end{bmatrix}$.
. **Nilai eigennya.** Trace-nya 4, dan determinannya $3-|2+2j|^2=3-8=-5$. Jadi $\lambda=5$ dan $\lambda=-1$, keduanya real walaupun isinya kompleks. ¦ **The eigenvalues.** The trace is 4, and the determinant $3-|2+2j|^2=3-8=-5$. So $\lambda=5$ and $\lambda=-1$, both real although the entries are complex.
. **Untuk $\lambda=5$.** $-4x_1+(2-2j)x_2=0$ memberi $x=(1-j,\,2)$. ¦ **For $\lambda=5$.** $-4x_1+(2-2j)x_2=0$ gives $x=(1-j,\,2)$.
. **Untuk $\lambda=-1$.** $2x_1+(2-2j)x_2=0$ memberi $y=(1-j,\,-1)$. ¦ **For $\lambda=-1$.** $2x_1+(2-2j)x_2=0$ gives $y=(1-j,\,-1)$.
. **Periksa.** $x^Hy=(1+j)(1-j)-2=2-2=0$, jadi keduanya memang tegak lurus. ¦ **Check.** $x^Hy=(1+j)(1-j)-2=2-2=0$, so the two are indeed perpendicular.
}
. Matriks mana saja yang punya basis ortonormal dari vektor eigen? Hermitian dan uniter punya, dan ada satu syarat sederhana yang mencakup semuanya. ¦ Exactly which matrices have an orthonormal basis of eigenvectors? Hermitian and unitary ones do, and one simple condition covers them all.
: Matriks normal ¦ Normal matrix :: matriks persegi yang boleh ditukar urutannya dengan transpos konjugatnya: $AA^H=A^HA$. ¦ a square matrix that may be exchanged with its conjugate transpose: $AA^H=A^HA$.
{! Sebuah matriks punya basis ortonormal dari vektor eigen **tepat kalau** ia normal. ¦ A matrix has an orthonormal basis of eigenvectors **exactly when** it is normal.
. **Asumsi:** $A$ persegi dan boleh kompleks. Kita memakai **lema Schur**: setiap matriks persegi bisa ditulis $A=UTU^H$ dengan $U$ uniter dan $T$ segitiga atas. (Lema itu didapat dengan mengambil satu vektor eigen sebagai kolom pertama $U$, lalu mengulanginya untuk sisanya.) ¦ **Assumption:** $A$ is square and may be complex. We use **Schur’s lemma**: every square matrix can be written $A=UTU^H$ with $U$ unitary and $T$ upper triangular. (That lemma is obtained by taking one eigenvector as the first column of $U$, and repeating this for the rest.)
. **Langkah 1: kalau basisnya ada.** Maka $A=U\Lambda U^H$. Matriks diagonal $\Lambda$ dan $\Lambda^H$ boleh ditukar urutannya, jadi $A$ dan $A^H$ juga. ¦ **Step 1: if the basis exists.** Then $A=U\Lambda U^H$. The diagonal matrices $\Lambda$ and $\Lambda^H$ may be exchanged, so $A$ and $A^H$ may be too.
. **Langkah 2: sebaliknya.** Kalau $A$ normal, $T=U^HAU$ juga normal. Bandingkan isi $(1,1)$ dari $TT^H=T^HT$: $\sum_j|t_{1j}|^2=|t_{11}|^2$. Jadi semua isi lain di baris pertama nol. ¦ **Step 2: the converse.** If $A$ is normal, so is $T=U^HAU$. Compare the $(1,1)$ entries of $TT^H=T^HT$: $\sum_j|t_{1j}|^2=|t_{11}|^2$. So all other entries of the first row are zero.
. **Langkah 3: baris demi baris.** Dengan baris pertama yang sudah kosong, argumen yang sama berlaku untuk baris kedua, dan seterusnya. Jadi $T$ diagonal. $\blacksquare$ ¦ **Step 3: row by row.** With the first row cleared, the same argument works for the second row, and so on. So $T$ is diagonal. $\blacksquare$
. **Batas berlakunya:** matriks yang tidak normal masih bisa punya vektor eigen yang lengkap, tetapi miring. Akibatnya $\lVert A^kx\rVert$ bisa membesar dulu sebelum mengecil, walaupun semua $|\lambda|<1$. ¦ **Where it stops:** a matrix that is not normal may still have a full set of eigenvectors, but slanted ones. As a result $\lVert A^kx\rVert$ can grow at first before it shrinks, even if all $|\lambda|<1$.
}
# DFT adalah matriks uniter ¦ The DFT is a unitary matrix
. [Transformasi Fourier diskrit](#/signals/lessons/fourier-diskrit) mengubah $N$ sampel sebuah sinyal menjadi $N$ bilangan yang mengatakan seberapa banyak setiap frekuensi ada di dalamnya. Setiap keluarannya campuran dari sampel-sampelnya, jadi seluruhnya sebuah perkalian dengan sebuah matriks $F$. Barisnya kita hitung dengan $k$ dan kolomnya dengan $n$, keduanya dari 0 sampai $N-1$: ¦ The [discrete Fourier transform](#/signals/lessons/fourier-diskrit) turns $N$ samples of a signal into $N$ numbers that say how much of each frequency it contains. Each output is a mixture of the samples, so the whole is a multiplication by a matrix $F$. We number its rows by $k$ and its columns by $n$, both from 0 to $N-1$:
= F_{kn}=w^{kn},\quad w=e^{-j2\pi/N},\qquad F^HF=N\,I
. Rumus terakhir berarti bahwa kolom-kolom $F$ saling tegak lurus dengan panjang $\sqrt N$. Hasil kali dalam dua kolom yang berbeda adalah jumlah bilangan-bilangan yang tersebar merata di lingkaran satuan, dan jumlah itu nol. ¦ The last formula says that the columns of $F$ are perpendicular with length $\sqrt N$. The inner product of two different columns is a sum of numbers spread evenly round the unit circle, and that sum is zero.
. Jadi $\frac1{\sqrt N}F$ uniter, dan inversnya langsung diketahui: $F^{-1}=\frac1NF^H$. Teorema Parseval, yang mengatakan bahwa energi sebuah sinyal bisa dihitung dari frekuensinya, hanyalah kalimat "matriks uniter menjaga panjang". ¦ So $\frac1{\sqrt N}F$ is unitary, and its inverse is known at once: $F^{-1}=\frac1NF^H$. Parseval’s theorem, which says that the energy of a signal can be computed from its frequencies, is just the sentence "unitary matrices preserve length".
: Matriks sirkulan ¦ Circulant matrix :: matriks persegi yang setiap kolomnya adalah kolom sebelumnya yang digeser satu tempat ke bawah, dan yang keluar di bawah masuk lagi di atas. ¦ a square matrix in which each column is the previous one shifted down by one place, with what leaves at the bottom coming back in at the top.
{= Tunjukkan bahwa vektor-vektor gelombang $e^{j2\pi kn/N}$ adalah vektor eigen dari **setiap** matriks sirkulan. Lalu cari nilai eigen dari matriks sirkulan dengan kolom pertama $(2,-1,0,0,0,-1)$. ¦ Show that the wave vectors $e^{j2\pi kn/N}$ are eigenvectors of **every** circulant matrix. Then find the eigenvalues of the circulant matrix with first column $(2,-1,0,0,0,-1)$.
. **Satu geseran.** Menggeser gelombang $e^{j2\pi kn/N}$ satu tempat mengubah $n$ menjadi $n-1$, dan itu hanya mengalikannya dengan bilangan $w^k$. Jadi gelombang itu vektor eigen dari geseran. ¦ **One shift.** Shifting the wave $e^{j2\pi kn/N}$ by one place changes $n$ into $n-1$, which only multiplies it by the number $w^k$. So the wave is an eigenvector of the shift.
. **Setiap sirkulan** adalah campuran dari geseran 0, 1, 2, … tempat, dengan takaran $c_0,c_1,c_2,\dots$ dari kolom pertamanya. Jadi nilai eigennya $\lambda_k=\sum c_nw^{kn}$, dan itu tepat DFT dari kolom itu. ¦ **Every circulant** is a mixture of shifts by 0, 1, 2, … places, in the amounts $c_0,c_1,c_2,\dots$ of its first column. So its eigenvalues are $\lambda_k=\sum c_nw^{kn}$, which is exactly the DFT of that column.
. **Contohnya**, dengan $N=6$ dan $k=0$ sampai $5$: ¦ **The example**, with $N=6$ and $k=0$ to $5$:
= \lambda_k=2-w^k-w^{-k}=2-2\cos\frac{2\pi k}6:\quad0,\ 1,\ 3,\ 4,\ 3,\ 1
. **Artinya.** Sistem yang tidak berubah oleh waktu hanya melakukan geseran dan campuran. Transformasi Fourier mendiagonalkan semua sistem seperti itu **sekaligus**, dan itulah alasan ia begitu penting. ¦ **What it means.** Systems that do not change with time do nothing but shift and mix. The Fourier transform diagonalises all such systems **at once**, and that is why it matters so much.
}
. Menghitung $Fx$ langsung membutuhkan $N^2$ perkalian. [FFT](#/signals/lessons/fft-dit) memecah $F$ menjadi $\log_2N$ matriks yang hampir kosong. Satu langkahnya, dengan $P$ yang menaruh sampel genap di depan dan sampel ganjil di belakang, adalah ¦ Computing $Fx$ directly takes $N^2$ multiplications. The [FFT](#/signals/lessons/fft-dit) splits $F$ into $\log_2N$ nearly empty matrices. One step of it, with $P$ putting the even samples first and the odd ones last, is
= F_{2m}=\begin{bmatrix}I&D\\I&-D\end{bmatrix}\begin{bmatrix}F_m&0\\0&F_m\end{bmatrix}P
. Di sini $D$ matriks diagonal yang berisi $1,w,\dots,w^{m-1}$. ¦ Here $D$ is the diagonal matrix with the entries $1,w,\dots,w^{m-1}$.
# Ringkasan ¦ Summary
| Lambang ¦ Symbol | Artinya ¦ Meaning |
| $A^H$ | Transpos dengan konjugat ¦ Transpose with conjugation |
| $x^Hy$ | Hasil kali dalam untuk vektor kompleks ¦ Inner product of complex vectors |
| Hermitian ¦ Hermitian matrix | $A^H=A$, nilai eigen real ¦ $A^H=A$, real eigenvalues |
| Uniter ¦ Unitary matrix | $U^HU=I$, menjaga panjang ¦ $U^HU=I$, preserves length |
| Normal ¦ Normal matrix | $AA^H=A^HA$, basis eigen ortonormal ¦ $AA^H=A^HA$, orthonormal eigenbasis |
| $F^HF=NI$ | DFT uniter, sampai sebuah faktor ¦ The DFT is unitary, up to a factor |
# Tantangan ¦ Challenges
{ **Memutar sebuah qubit.** Persamaan Schrödinger untuk sistem dengan dua keadaan adalah $j\frac{d\psi}{dt}=H\psi$, dengan $H$ dari contoh di atas (dalam satuan dengan $\hbar=1$) dan $\psi(0)=(1,0)$. Peluang menemukan sistemnya di keadaan kedua adalah $|\psi_2|^2$. Buktikan bahwa $\lVert\psi\rVert$ tetap 1. Lalu cari nilai terbesar dari peluang itu, dan kapan nilai itu dicapai. ¦ **Turning a qubit.** The Schrödinger equation for a system with two states is $j\frac{d\psi}{dt}=H\psi$, with $H$ from the example above (in units with $\hbar=1$) and $\psi(0)=(1,0)$. The probability of finding the system in the second state is $|\psi_2|^2$. Prove that $\lVert\psi\rVert$ stays 1. Then find the largest value of that probability, and when it is reached.
. **Panjangnya.** [$\psi=e^{-jHt}\psi(0)$](#/math/lessons/la-markov), dan $(e^{-jHt})^H=e^{jHt}$ adalah inversnya. Jadi $e^{-jHt}$ uniter dan menjaga panjang. $\blacksquare$ ¦ **Its length.** [$\psi=e^{-jHt}\psi(0)$](#/math/lessons/la-markov), and $(e^{-jHt})^H=e^{jHt}$ is its inverse. So $e^{-jHt}$ is unitary and preserves length. $\blacksquare$
. **Pecah $H$.** Tulis $H=2I+M$. Nilai eigen $M$ adalah $\pm3$, jadi $M^2=9I$, dan deretnya terpisah menjadi kosinus dan sinus: $e^{-jMt}=\cos3t\,I-\frac j3\sin3t\,M$. Bagian $2I$ hanya memberi faktor $e^{-2jt}$, yang panjangnya 1. ¦ **Split $H$.** Write $H=2I+M$. The eigenvalues of $M$ are $\pm3$, so $M^2=9I$, and the series splits into cosine and sine: $e^{-jMt}=\cos3t\,I-\frac j3\sin3t\,M$. The part $2I$ only gives a factor $e^{-2jt}$, of size 1.
. **Peluangnya.** $|\psi_2|^2=\frac{|2+2j|^2}{9}\sin^23t=\frac89\sin^23t$. Yang terbesar $\frac89=0.889$, di $t=\frac\pi6$. ¦ **The probability.** $|\psi_2|^2=\frac{|2+2j|^2}{9}\sin^23t=\frac89\sin^23t$. The largest value is $\frac89=0.889$, at $t=\frac\pi6$.
. Nilai itu tidak mencapai 1, karena kedua isi di diagonal $H$ berbeda. Gerakan ini disebut [osilasi Rabi](#/quantum/lessons/qs-rabi), dan dengan cara itulah qubit diputar. ¦ It does not reach 1, because the two diagonal entries of $H$ differ. This motion is called [Rabi oscillation](#/quantum/lessons/qs-rabi), and it is how qubits are turned.
}
{ Olimpiade: $A$, $B$ dan $C$ adalah matriks $n\times n$ dengan isi kompleks yang memenuhi $A^2=B^2=C^2$ dan $B^3=ABC+2I$. Buktikan bahwa $A^6=I$. ¦ Olympiad: $A$, $B$ and $C$ are $n\times n$ matrices with complex entries that satisfy $A^2=B^2=C^2$ and $B^3=ABC+2I$. Prove that $A^6=I$.
. Sumber: [IMC 2023, soal 2](https://www.imc-math.org.uk/imc2023/imc2023-day1-questions.pdf), ditulis dengan kata-kata kita sendiri. ¦ Source: [IMC 2023, problem 2](https://www.imc-math.org.uk/imc2023/imc2023-day1-questions.pdf), written in our own words.
. **Persiapan.** Sebut $D=A^2=B^2=C^2$. Sebagai kuadrat dari ketiganya $D$ boleh ditukar urutannya dengan $A$, $B$ dan $C$. Syaratnya menjadi $BD=ABC+2I$. ¦ **Preparation.** Call $D=A^2=B^2=C^2$. As the square of all three, $D$ may be exchanged with $A$, $B$ and $C$. The condition becomes $BD=ABC+2I$.
. **Langkah 1: $C=-A$.** Kalikan syaratnya dari kiri dengan $A$: $ABD=DBC+2A$. Kalikan dari kanan dengan $C$: $BCD=ABD+2C$. Jumlahkan keduanya: $0=2A+2C$. Jadi $BD=2I-ABA$. ¦ **Step 1: $C=-A$.** Multiply the condition on the left by $A$: $ABD=DBC+2A$. Multiply it on the right by $C$: $BCD=ABD+2C$. Add the two: $0=2A+2C$. So $BD=2I-ABA$.
. **Langkah 2: hampir bisa ditukar.** Kalikan dari kanan dengan $B$: $D^2=2B-(AB)^2$. Jadi $2B=D^2+(AB)^2$ boleh ditukar dengan $AB$, artinya $B(AB)=(AB)B=AD$. Kalikan ini dari kiri dengan $B$: $D\,AB=D\,BA$. ¦ **Step 2: almost exchangeable.** Multiply on the right by $B$: $D^2=2B-(AB)^2$. So $2B=D^2+(AB)^2$ may be exchanged with $AB$, meaning $B(AB)=(AB)B=AD$. Multiply this on the left by $B$: $D\,AB=D\,BA$.
. **Langkah 3: $D$ punya invers.** Misalkan $Dv=0$. Dari $BD=2I-ABA$ didapat $2v=ABAv$. Kalikan dengan $A$: $2Av=DBAv=BA(Dv)=0$. Jadi $Av=0$, dan $2v=AB(Av)=0$. Maka dari langkah 2 $AB=BA$. ¦ **Step 3: $D$ has an inverse.** Suppose $Dv=0$. From $BD=2I-ABA$ we get $2v=ABAv$. Multiply by $A$: $2Av=DBAv=BA(Dv)=0$. So $Av=0$, and $2v=AB(Av)=0$. Hence step 2 gives $AB=BA$.
. **Langkah 4: selesai.** Sekarang $ABA=BA^2=BD$, jadi $BD=2I-BD$ dan $B^3=BD=I$. Maka $A^6=D^3=B^6=I$. $\blacksquare$ ¦ **Step 4: finish.** Now $ABA=BA^2=BD$, so $BD=2I-BD$ and $B^3=BD=I$. Hence $A^6=D^3=B^6=I$. $\blacksquare$
}
{ **Matriks Pauli.** $X=\begin{bmatrix}0&1\\1&0\end{bmatrix}$, $Y=\begin{bmatrix}0&-j\\j&0\end{bmatrix}$ dan $Z=\begin{bmatrix}1&0\\0&-1\end{bmatrix}$. Buktikan bahwa bersama $I$ mereka membentuk basis, dengan koefisien real, untuk semua matriks Hermitian $2\times2$. Lalu cari nilai eigen $aX+bY+cZ$ untuk $a$, $b$, $c$ real. ¦ **The Pauli matrices.** $X=\begin{bmatrix}0&1\\1&0\end{bmatrix}$, $Y=\begin{bmatrix}0&-j\\j&0\end{bmatrix}$ and $Z=\begin{bmatrix}1&0\\0&-1\end{bmatrix}$. Prove that together with $I$ they form a basis, with real coefficients, of all $2\times2$ Hermitian matrices. Then find the eigenvalues of $aX+bY+cZ$ for real $a$, $b$, $c$.
. **Dimensinya.** Sebuah matriks Hermitian $2\times2$ ditentukan oleh dua bilangan real di diagonal dan satu bilangan kompleks di luarnya, jadi oleh empat bilangan real. ¦ **The dimension.** A $2\times2$ Hermitian matrix is fixed by two real numbers on the diagonal and one complex number off it, so by four real numbers.
. **Bebas linear.** $dI+aX+bY+cZ=\begin{bmatrix}d+c&a-jb\\a+jb&d-c\end{bmatrix}$ hanya nol kalau semua koefisiennya nol. Empat anggota yang bebas linear di ruang berdimensi 4 membentuk sebuah basis. $\blacksquare$ ¦ **Independent.** $dI+aX+bY+cZ=\begin{bmatrix}d+c&a-jb\\a+jb&d-c\end{bmatrix}$ is zero only if all coefficients are zero. Four independent members in a space of dimension 4 form a basis. $\blacksquare$
. **Nilai eigennya.** Trace-nya nol dan determinannya $-(a^2+b^2+c^2)$, jadi $\lambda=\pm\sqrt{a^2+b^2+c^2}$. ¦ **The eigenvalues.** The trace is zero and the determinant $-(a^2+b^2+c^2)$, so $\lambda=\pm\sqrt{a^2+b^2+c^2}$.
. **Artinya.** Setiap besaran pada sistem dengan dua keadaan bisa digambar sebagai sebuah panah $(a,b,c)$ di ruang biasa, dan hasil ukurnya plus atau minus panjang panah itu. Dari sini berasal bola Bloch. ¦ **What it means.** Every quantity of a system with two states can be drawn as an arrow $(a,b,c)$ in ordinary space, and the results of measuring it are plus or minus the length of that arrow. This is where the Bloch sphere comes from.
}
? Berapa panjang vektor $(3,4j)$? ¦ What is the length of the vector $(3,4j)$?
+ 5
- $\sqrt{-7}$
- 7
- 1
^ $\lVert x\rVert^2=|3|^2+|4j|^2=9+16$.
? $U$ matriks uniter. Di mana nilai eigennya? ¦ $U$ is a unitary matrix. Where are its eigenvalues?
+ Semuanya di lingkaran satuan ¦ All on the unit circle
- Semuanya real ¦ All real
- Semuanya sama dengan 1 ¦ All equal to 1
- Semuanya imajiner ¦ All imaginary
^ $\lVert Ux\rVert=\lVert x\rVert$ dan $Ux=\lambda x$ memberi $|\lambda|=1$. ¦ $\lVert Ux\rVert=\lVert x\rVert$ and $Ux=\lambda x$ give $|\lambda|=1$.
? Bilangan apa yang selalu ada di diagonal sebuah matriks Hermitian? ¦ What kind of numbers are always on the diagonal of a Hermitian matrix?
+ Bilangan real ¦ Real numbers
- Bilangan positif ¦ Positive numbers
- Hanya nol ¦ Only zeros
- Bilangan imajiner ¦ Imaginary numbers
^ $A^H=A$ di diagonal berbunyi $a_{kk}=\overline{a_{kk}}$. ¦ On the diagonal $A^H=A$ reads $a_{kk}=\overline{a_{kk}}$.
? Apa $\frac1NF^HF$ untuk matriks DFT? ¦ What is $\frac1NF^HF$ for the DFT matrix?
+ $I$
- $F$
- $NI$
- $I$ dengan urutan kolom yang dibalik ¦ $I$ with its columns in reverse order
^ Kolom-kolom $F$ saling tegak lurus dengan panjang $\sqrt N$. ¦ The columns of $F$ are perpendicular with length $\sqrt N$.
? $A$ dan $B$ Hermitian. Kapan $AB$ juga Hermitian? ¦ $A$ and $B$ are Hermitian. When is $AB$ Hermitian too?
+ Tepat kalau $AB=BA$ ¦ Exactly if $AB=BA$
- Selalu ¦ Always
- Tidak pernah ¦ Never
- Hanya kalau $A=B$ ¦ Only if $A=B$
^ $(AB)^H=B^HA^H=BA$. Di mekanika kuantum dua besaran yang boleh ditukar urutannya bisa diukur bersama-sama. ¦ $(AB)^H=B^HA^H=BA$. In quantum mechanics two quantities that may be exchanged can be measured together.
? $A$ Hermitian. Matriks apa $jA$? ¦ $A$ is Hermitian. What kind of matrix is $jA$?
+ Antihermitian ¦ Anti-Hermitian
- Hermitian juga ¦ Hermitian as well
- Uniter ¦ Unitary
- Simetris ¦ Symmetric
^ $(jA)^H=\bar jA^H=-jA$.
`),
];
