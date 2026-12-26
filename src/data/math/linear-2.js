// Linear algebra 6–8: projections, Gram-Schmidt, determinants. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const ORTHOGONAL = [
lesson('la-proyeksi', 'la-ortogonal', 'Proyeksi dan kuadrat terkecil ¦ Projections and least squares', 'Kalau nggak ada jawaban yang tepat, cari yang paling dekat. Sudut siku-siku memberi rumusnya. ¦ When no exact answer exists, find the closest one. A right angle gives the formula.', String.raw`
. Seratus pengukuran, dua parameter. $Ax=b$ punya seratus persamaan dan dua variabel, dan derau memastikan nggak ada yang cocok semuanya. Cari $\hat x$ yang membuat galat $e=b-A\hat x$ sependek mungkin. ¦ A hundred measurements, two parameters. $Ax=b$ has a hundred equations in two unknowns, and noise makes sure they never all agree. Find the $\hat x$ that makes the error $e=b-A\hat x$ as short as possible.
# Titik terdekat ada di kaki tegak lurus ¦ The closest point is the foot of a perpendicular
{! $\lVert b-Ax\rVert$ minimum tepat saat $A^T(b-A\hat x)=0$, yaitu $A^TA\hat x=A^Tb$ (**persamaan normal**). ¦ $\lVert b-Ax\rVert$ is smallest exactly when $A^T(b-A\hat x)=0$, that is $A^TA\hat x=A^Tb$ (the **normal equations**).
. **Asumsi:** panjang diukur dengan jumlah kuadrat. $A$ boleh apa saja. ¦ **Assumption:** length is measured by a sum of squares. $A$ may be anything.
. Misalkan $e=b-A\hat x$ tegak lurus terhadap semua kolom $A$. Untuk $x$ lain, tulis $b-Ax=e+A(\hat x-x)$. Suku kedua ada di $C(A)$, jadi tegak lurus terhadap $e$: ¦ Let $e=b-A\hat x$ be perpendicular to every column of $A$. For any other $x$ write $b-Ax=e+A(\hat x-x)$. The second term lies in $C(A)$, so it is perpendicular to $e$:
= \lVert b-Ax\rVert^2=\lVert e\rVert^2+\lVert A(\hat x-x)\rVert^2\ge\lVert e\rVert^2
. Sama hanya kalau $Ax=A\hat x$. Jadi titik terdekatnya tunggal, dan ditemukan **tanpa kalkulus**. $\blacksquare$ ¦ Equality only when $Ax=A\hat x$. So the closest point is unique, and was found **without calculus**. $\blacksquare$
. **Batas berlakunya:** titik $p=A\hat x$ selalu tunggal, tapi $\hat x$ hanya tunggal kalau kolom $A$ bebas linear. Kalau yang diminimumkan jumlah nilai mutlak (lebih tahan data aneh), rumus ini nggak berlaku. ¦ **Where it stops:** the point $p=A\hat x$ is always unique, but $\hat x$ is only unique if the columns of $A$ are independent. If you minimise the sum of absolute values instead (more robust to outliers), this formula does not apply.
}
. Kalau kolom $A$ bebas: ¦ If the columns of $A$ are independent:
= \hat x=(A^TA)^{-1}A^Tb,\qquad p=Pb,\qquad P=A(A^TA)^{-1}A^T
{= Cocokkan garis $y=C+Dt$ ke titik $(0,1),(1,2),(2,2),(3,4),(4,6)$. ¦ Fit a line $y=C+Dt$ to the points $(0,1),(1,2),(2,2),(3,4),(4,6)$.
= A^TA=\begin{bmatrix}5&10\\10&30\end{bmatrix},\quad A^Tb=\begin{bmatrix}15\\42\end{bmatrix}\ \Rightarrow\ C=0.6,\ D=1.2
. Tebakannya 0.6, 1.8, 3, 4.2, 5.4, jadi galatnya $e=(0.4,0.2,-1,-0.2,0.6)$ dengan $\lVert e\rVert^2=1.6$. ¦ The fit gives 0.6, 1.8, 3, 4.2, 5.4, so the errors are $e=(0.4,0.2,-1,-0.2,0.6)$ with $\lVert e\rVert^2=1.6$.
. Cek tegak lurus: jumlah $e$ nol, dan $\sum t_ke_k=0.2-2-0.6+2.4=0$ ✓. ¦ Check perpendicularity: the $e$ sum to zero, and $\sum t_ke_k=0.2-2-0.6+2.4=0$ ✓.
. Trik: ukur $t$ dari rata-ratanya. Kedua kolom jadi tegak lurus, $A^TA$ jadi diagonal, dan $D=\frac{\sum(t-\bar t)(y-\bar y)}{\sum(t-\bar t)^2}=\frac{12}{10}$ langsung keluar. ¦ A trick: measure $t$ from its mean. The two columns become perpendicular, $A^TA$ turns diagonal, and $D=\frac{\sum(t-\bar t)(y-\bar y)}{\sum(t-\bar t)^2}=\frac{12}{10}$ drops out.
}
& la-garis Geser kemiringan garisnya. Tiap batang adalah satu galat, dan jumlah kuadratnya paling kecil di 1.2. ¦ Move the slope of the line. Each bar is one error, and the sum of squares is smallest at 1.2.
# Matriks proyeksi ¦ Projection matrices
{! $P$ adalah proyeksi tegak lurus ke suatu subruang tepat kalau $P^2=P$ dan $P^T=P$. ¦ $P$ is an orthogonal projection onto a subspace exactly when $P^2=P$ and $P^T=P$.
. **Asumsi:** $P$ matriks real persegi. ¦ **Assumption:** $P$ is a real square matrix.
. Maju: $P^2=A(A^TA)^{-1}(A^TA)(A^TA)^{-1}A^T=P$. Simetris karena $(A^TA)^{-1}$ simetris. ¦ Forward: $P^2=A(A^TA)^{-1}(A^TA)(A^TA)^{-1}A^T=P$. Symmetric because $(A^TA)^{-1}$ is.
. Balik: misalkan $P^2=P=P^T$. $Pb$ ada di $C(P)$. Galatnya tegak lurus terhadap setiap $Py$: ¦ Backward: let $P^2=P=P^T$. $Pb$ lies in $C(P)$. The error is perpendicular to every $Py$:
= (Py)^T(b-Pb)=y^TP^T(I-P)b=y^T(P-P^2)b=0\quad\blacksquare
. **Batas berlakunya:** $P^2=P$ tanpa simetri adalah proyeksi **miring**: tetap mendarat di subruang, tapi nggak di titik terdekat. Contohnya $\begin{bmatrix}1&1\\0&0\end{bmatrix}$. ¦ **Where it stops:** $P^2=P$ without symmetry is an **oblique** projection: it still lands in the subspace, but not at the closest point. An example is $\begin{bmatrix}1&1\\0&0\end{bmatrix}$.
}
. $I-P$ memproyeksikan ke komplemennya. $\operatorname{trace}P=\operatorname{trace}\bigl((A^TA)^{-1}A^TA\bigr)=n$, yaitu dimensi subruangnya. Di statistik, $P_{kk}$ disebut leverage: seberapa besar data ke-$k$ menarik garisnya ke arah dirinya sendiri. ¦ $I-P$ projects onto the complement. $\operatorname{trace}P=\operatorname{trace}\bigl((A^TA)^{-1}A^TA\bigr)=n$, the dimension of the subspace. Statisticians call $P_{kk}$ the leverage: how strongly data point $k$ pulls the line towards itself.
{= Proyeksikan $b=(1,2,3)$ ke bidang $x+y+z=0$. ¦ Project $b=(1,2,3)$ onto the plane $x+y+z=0$.
. Lebih mudah lewat komplemennya: garis searah $a=(1,1,1)$. $\frac{a^Tb}{a^Ta}a=\frac63(1,1,1)=(2,2,2)$. ¦ It is easier through the complement, the line along $a=(1,1,1)$. $\frac{a^Tb}{a^Ta}a=\frac63(1,1,1)=(2,2,2)$.
. Jadi $p=b-(2,2,2)=(-1,0,1)$. Mengurangi rata-rata **adalah** sebuah proyeksi. Di rangkaian tiga fase, ini membuang komponen urutan nol. ¦ So $p=b-(2,2,2)=(-1,0,1)$. Subtracting the mean **is** a projection. In a three-phase circuit it removes the zero-sequence component.
}
# Tantangan ¦ Challenges
{ Pengukuran ke-$k$ punya simpangan baku $\sigma_k$. Meminimumkan $\sum\frac{e_k^2}{\sigma_k^2}$ memberi persamaan apa? Dua termometer menunjukkan 20.0 (σ = 0.1) dan 20.6 (σ = 0.2). Berapa tebakan terbaiknya, dan berapa σ-nya? ¦ Measurement $k$ has standard deviation $\sigma_k$. What equation does minimising $\sum\frac{e_k^2}{\sigma_k^2}$ give? Two thermometers read 20.0 (σ = 0.1) and 20.6 (σ = 0.2). What is the best estimate, and its σ?
. Bagi tiap baris dengan $\sigma_k$, lalu pakai rumus biasa: $A^TWA\hat x=A^TWb$ dengan $W=\operatorname{diag}(1/\sigma_k^2)$. ¦ Divide each row by $\sigma_k$, then use the ordinary formula: $A^TWA\hat x=A^TWb$ with $W=\operatorname{diag}(1/\sigma_k^2)$.
. Bobotnya 100 dan 25: $\hat x=\frac{100\cdot20.0+25\cdot20.6}{125}=20.12$. Variansnya $\frac1{125}$, jadi $\sigma=0.089$: lebih baik dari yang terbaik di antara keduanya. Diulang di tiap langkah waktu, ini filter Kalman. ¦ The weights are 100 and 25: $\hat x=\frac{100\cdot20.0+25\cdot20.6}{125}=20.12$. Its variance is $\frac1{125}$, so $\sigma=0.089$: better than the better of the two. Repeated at every time step, this is the Kalman filter.
}
{ Buktikan: $P$ proyeksi tegak lurus, maka $\lVert Pb\rVert\le\lVert b\rVert$, dan sama hanya kalau $Pb=b$. Pakai itu untuk membuktikan ketaksamaan Cauchy-Schwarz. ¦ Prove: if $P$ is an orthogonal projection, then $\lVert Pb\rVert\le\lVert b\rVert$, with equality only if $Pb=b$. Use it to prove the Cauchy-Schwarz inequality.
. $b=Pb+(I-P)b$ tegak lurus, jadi $\lVert b\rVert^2=\lVert Pb\rVert^2+\lVert(I-P)b\rVert^2$. $\blacksquare$ ¦ $b=Pb+(I-P)b$ is a perpendicular split, so $\lVert b\rVert^2=\lVert Pb\rVert^2+\lVert(I-P)b\rVert^2$. $\blacksquare$
. Ambil $P=\frac{aa^T}{a^Ta}$. $\lVert Pb\rVert^2=\frac{(a^Tb)^2}{a^Ta}\le b^Tb$, jadi $|a^Tb|\le\lVert a\rVert\lVert b\rVert$. Sama tepat kalau $b$ sejajar $a$. Filter cocok (matched filter) yang memaksimalkan SNR adalah kasus kesamaan ini. ¦ Take $P=\frac{aa^T}{a^Ta}$. $\lVert Pb\rVert^2=\frac{(a^Tb)^2}{a^Ta}\le b^Tb$, so $|a^Tb|\le\lVert a\rVert\lVert b\rVert$. Equality exactly when $b$ is parallel to $a$. The matched filter that maximises SNR is this case of equality.
}
{ Data kebanyakan parameter: $A^TA$ hampir singular dan $\hat x$ meledak. Tambahkan denda: minimumkan $\lVert b-Ax\rVert^2+\lambda\lVert x\rVert^2$. Turunkan rumusnya tanpa kalkulus, dan buktikan selalu punya jawaban tunggal untuk $\lambda>0$. ¦ Too many parameters: $A^TA$ is almost singular and $\hat x$ explodes. Add a penalty: minimise $\lVert b-Ax\rVert^2+\lambda\lVert x\rVert^2$. Derive the formula without calculus, and prove that it always has a unique answer for $\lambda>0$.
. Tumpuk: itu kuadrat terkecil biasa untuk $\begin{bmatrix}A\\\sqrt\lambda I\end{bmatrix}x\approx\begin{bmatrix}b\\0\end{bmatrix}$. Persamaan normalnya: ¦ Stack it: this is ordinary least squares for $\begin{bmatrix}A\\\sqrt\lambda I\end{bmatrix}x\approx\begin{bmatrix}b\\0\end{bmatrix}$. Its normal equations:
= (A^TA+\lambda I)\hat x=A^Tb
. Kolom matriks tumpukan itu pasti bebas (bagian bawahnya $\sqrt\lambda I$), jadi inversnya ada. $\blacksquare$ Namanya regresi ridge atau regularisasi Tikhonov. Harganya: $\hat x$ sedikit ditarik ke nol. ¦ The columns of that stack are certainly independent (its lower part is $\sqrt\lambda I$), so the inverse exists. $\blacksquare$ It is called ridge regression or Tikhonov regularisation. The price: $\hat x$ is pulled slightly towards zero.
}
? Galat $e=b-A\hat x$ ada di subruang mana? ¦ In which subspace does the error $e=b-A\hat x$ lie?
+ $N(A^T)$
- $C(A)$
- $N(A)$
- $C(A^T)$
^ $A^Te=0$. ¦ $A^Te=0$.
? $b$ sudah ada di $C(A)$. $Pb$? ¦ $b$ already lies in $C(A)$. $Pb$?
+ $b$
- $0$
- $A^Tb$
- $\frac12b$
^ Titik terdekatnya adalah dirinya sendiri. ¦ The closest point is $b$ itself.
? $P$ memproyeksikan $\mathbb R^{10}$ ke subruang berdimensi 4. Trace $P$? ¦ $P$ projects $\mathbb R^{10}$ onto a subspace of dimension 4. The trace of $P$?
+ 4
- 10
- 6
- 1
^ Nilai eigennya empat angka 1 dan enam angka 0. ¦ Its eigenvalues are four 1s and six 0s.
? Kapan $A^TA$ singular? ¦ When is $A^TA$ singular?
+ Saat kolom $A$ nggak bebas linear ¦ When the columns of $A$ are dependent
- Saat $A$ bukan persegi ¦ When $A$ is not square
- Saat baris $A$ nggak bebas ¦ When the rows of $A$ are dependent
- Saat $b\notin C(A)$ ¦ When $b\notin C(A)$
^ $N(A^TA)=N(A)$.
? Garis kuadrat terkecil $C+Dt$ selalu melewati? ¦ The least-squares line $C+Dt$ always passes through?
+ $(\bar t,\bar y)$
- Titik pertama ¦ The first point
- Median datanya ¦ The median of the data
- Titik asal ¦ The origin
^ Kolom satuan membuat jumlah galatnya nol. ¦ The column of ones makes the errors sum to zero.
? Kamu menambah satu parameter ke modelmu. $\lVert e\rVert^2$? ¦ You add a parameter to your model. $\lVert e\rVert^2$?
+ Turun atau tetap ¦ Falls or stays
- Selalu turun ¦ Always falls
- Bisa naik ¦ Can rise
- Jadi nol ¦ Becomes zero
^ $C(A)$ membesar atau tetap. Turun bukan berarti modelnya lebih benar. ¦ $C(A)$ grows or stays. A smaller error does not mean that the model is more true.
`),

lesson('la-qr', 'la-ortogonal', 'Gram-Schmidt, QR, dan matriks ortogonal ¦ Gram-Schmidt, QR and orthogonal matrices', 'Basis yang siku-siku membuat semuanya mudah. Ini cara membuatnya. ¦ A right-angled basis makes everything easy. Here is how to build one.', String.raw`
. Koordinat di basis miring butuh menyelesaikan sistem persamaan. Di basis **ortonormal** (saling tegak lurus, panjang 1) tiap koordinat cuma satu hasil kali titik. Deret Fourier bekerja karena alasan yang sama. ¦ Coordinates in a slanted basis require solving a system. In an **orthonormal** basis (perpendicular, length 1) each coordinate is a single dot product. Fourier series work for the same reason.
# Matriks ortogonal ¦ Orthogonal matrices
. Taruh vektor ortonormal $q_1,\dots,q_n$ sebagai kolom $Q$. Maka $Q^TQ=I$. Kalau $Q$ persegi, ia disebut **ortogonal**, dan $Q^{-1}=Q^T$: invers gratis. ¦ Put orthonormal vectors $q_1,\dots,q_n$ in the columns of $Q$. Then $Q^TQ=I$. If $Q$ is square it is called **orthogonal**, and $Q^{-1}=Q^T$: a free inverse.
= x=\sum_k(q_k^Tx)\,q_k,\qquad P=QQ^T,\qquad\hat x=Q^Tb
{! $Q$ menjaga semua panjang **tepat kalau** $Q^TQ=I$. ¦ $Q$ preserves all lengths **exactly when** $Q^TQ=I$.
. **Asumsi:** $Q$ real. ¦ **Assumption:** $Q$ is real.
. Kalau $Q^TQ=I$: $\lVert Qx\rVert^2=x^TQ^TQx=\lVert x\rVert^2$. ¦ If $Q^TQ=I$: $\lVert Qx\rVert^2=x^TQ^TQx=\lVert x\rVert^2$.
. Balik: hasil kali titik bisa ditulis lewat panjang, $4x^Ty=\lVert x+y\rVert^2-\lVert x-y\rVert^2$. Jadi kalau panjang terjaga, hasil kali titik juga: $(Qx)^T(Qy)=x^Ty$. Ambil $x=e_i$, $y=e_j$: $(Q^TQ)_{ij}=\delta_{ij}$. $\blacksquare$ ¦ Backward: a dot product can be written through lengths, $4x^Ty=\lVert x+y\rVert^2-\lVert x-y\rVert^2$. So if lengths are preserved, dot products are too: $(Qx)^T(Qy)=x^Ty$. Take $x=e_i$, $y=e_j$: $(Q^TQ)_{ij}=\delta_{ij}$. $\blacksquare$
. **Batas berlakunya:** kalau $Q$ tinggi (bukan persegi), $QQ^T\ne I$. Ia proyeksi ke $C(Q)$. ¦ **Where it stops:** if $Q$ is tall (not square), $QQ^T\ne I$. It is the projection onto $C(Q)$.
}
. Matriks ortogonal adalah putaran dan cermin. Cermin tegak lurus $u$ (panjang 1): $H=I-2uu^T$. Ia simetris **dan** ortogonal, jadi $H^2=I$. ¦ Orthogonal matrices are rotations and reflections. The mirror perpendicular to $u$ (length 1): $H=I-2uu^T$. It is symmetric **and** orthogonal, so $H^2=I$.
# Gram-Schmidt
. Ambil vektor satu per satu. Dari tiap vektor baru, buang bagian yang searah dengan yang sudah ada, lalu jadikan panjangnya 1. ¦ Take the vectors one at a time. From each new one, remove the parts along those you already have, then scale to length 1.
{= Ortonormalkan $a=(1,2,2)$ dan $b=(1,1,3)$, lalu tulis $A=QR$. ¦ Orthonormalise $a=(1,2,2)$ and $b=(1,1,3)$, then write $A=QR$.
. $\lVert a\rVert=3$, $q_1=\frac13(1,2,2)$. $q_1^Tb=\frac{1+2+6}3=3$. ¦ $\lVert a\rVert=3$, $q_1=\frac13(1,2,2)$. $q_1^Tb=\frac{1+2+6}3=3$.
. $B=b-3q_1=(0,-1,1)$, $\lVert B\rVert=\sqrt2$, $q_2=\frac1{\sqrt2}(0,-1,1)$. ¦ $B=b-3q_1=(0,-1,1)$, $\lVert B\rVert=\sqrt2$, $q_2=\frac1{\sqrt2}(0,-1,1)$.
= \begin{bmatrix}1&1\\2&1\\2&3\end{bmatrix}=\begin{bmatrix}\frac13&0\\[2pt]\frac23&-\frac1{\sqrt2}\\[2pt]\frac23&\frac1{\sqrt2}\end{bmatrix}\begin{bmatrix}3&3\\0&\sqrt2\end{bmatrix}
. $R$ segitiga atas karena $q_k$ hanya dibuat dari $k$ kolom pertama. ¦ $R$ is upper triangular because $q_k$ is made from the first $k$ columns only.
}
{! Setiap $A$ dengan kolom bebas linear bisa ditulis $A=QR$ dengan $r_{kk}>0$, dan caranya tunggal. ¦ Every $A$ with independent columns can be written $A=QR$ with $r_{kk}>0$, in exactly one way.
. **Asumsi:** kolomnya bebas linear, $Q$ berkolom ortonormal, dan $R$ segitiga atas. ¦ **Assumption:** independent columns, $Q$ with orthonormal columns, and $R$ upper triangular.
. Ada: Gram-Schmidt nggak pernah macet. Vektor sisa $B_k$ nol hanya kalau $a_k$ campuran kolom sebelumnya. ¦ Existence: Gram-Schmidt never gets stuck. The remainder $B_k$ is zero only if $a_k$ is a mix of earlier columns.
. Tunggal: $A^TA=R^TQ^TQR=R^TR$. Baris pertama persamaan ini menentukan $r_{11}>0$ lalu seluruh baris pertama $R$. Baris kedua menentukan $r_{22}>0$ lalu sisanya, dan seterusnya. Setelah $R$ pasti, $Q=AR^{-1}$. $\blacksquare$ ¦ Uniqueness: $A^TA=R^TQ^TQR=R^TR$. The first row of this equation fixes $r_{11}>0$ and then all of the first row of $R$. The second fixes $r_{22}>0$ and the rest, and so on. With $R$ known, $Q=AR^{-1}$. $\blacksquare$
. **Batas berlakunya:** di komputer, Gram-Schmidt klasik kehilangan ketegaklurusan kalau kolomnya hampir sejajar. Perangkat lunak sungguhan memakai cermin Householder. ¦ **Where it stops:** on a computer classical Gram-Schmidt loses orthogonality when columns are nearly parallel. Real software uses Householder mirrors.
}
. Kuadrat terkecil jadi $R\hat x=Q^Tb$: substitusi balik saja, tanpa pernah menghitung $A^TA$. ¦ Least squares becomes $R\hat x=Q^Tb$: just back substitution, without ever forming $A^TA$.
# Fungsi juga vektor ¦ Functions are vectors too
. Ganti hasil kali titik dengan $\langle f,g\rangle=\int_{-1}^1fg\,dt$, dan semua di atas tetap sah. ¦ Replace the dot product by $\langle f,g\rangle=\int_{-1}^1fg\,dt$, and everything above still holds.
{= Terapkan Gram-Schmidt ke $1,t,t^2$ di $[-1,1]$. Lalu cari garis terbaik untuk $e^t$. ¦ Apply Gram-Schmidt to $1,t,t^2$ on $[-1,1]$. Then find the best line for $e^t$.
. $1$ dan $t$ sudah tegak lurus. $\langle t^2,1\rangle=\frac23$ dan $\langle1,1\rangle=2$, jadi yang ketiga $t^2-\frac13$. Inilah polinom Legendre (sampai skala). ¦ $1$ and $t$ are already perpendicular. $\langle t^2,1\rangle=\frac23$ and $\langle1,1\rangle=2$, so the third is $t^2-\frac13$. These are the Legendre polynomials (up to scale).
. Garis terbaik: $\frac{\langle e^t,1\rangle}2+\frac{\langle e^t,t\rangle}{2/3}t=\sinh1+\frac3e\,t=1.175+1.104\,t$. Bukan $1+t$ dari Taylor: Taylor terbaik di **satu titik**, proyeksi terbaik di **seluruh selang**. ¦ The best line: $\frac{\langle e^t,1\rangle}2+\frac{\langle e^t,t\rangle}{2/3}t=\sinh1+\frac3e\,t=1.175+1.104\,t$. Not Taylor's $1+t$: Taylor is best at **one point**, the projection over the **whole interval**.
}
# Tantangan ¦ Challenges
{ Olimpiade: matriks $H$ berukuran $n\times n$ hanya berisi $\pm1$, dan baris-barisnya saling tegak lurus. Di dalamnya ada kotak $a\times b$ yang seluruhnya $+1$ (baris dan kolomnya boleh nggak bersebelahan). Buktikan $ab\le n$. ¦ Olympiad: an $n\times n$ matrix $H$ holds only $\pm1$, and its rows are perpendicular. It contains an $a\times b$ block of all $+1$ (the rows and columns need not be adjacent). Prove $ab\le n$.
. Sumber: [Putnam 2005 A4](https://www.math.utoronto.ca/barbeau/putnamla.pdf), ditulis ulang. ¦ Source: [Putnam 2005 A4](https://www.math.utoronto.ca/barbeau/putnamla.pdf), rewritten.
. Jumlahkan $a$ baris itu jadi $v$. Tiap baris punya panjang kuadrat $n$ dan semuanya tegak lurus, jadi $\lVert v\rVert^2=an$ (Pythagoras). ¦ Add those $a$ rows to get $v$. Each has squared length $n$ and all are perpendicular, so $\lVert v\rVert^2=an$ (Pythagoras).
. Di $b$ kolom kotak itu, tiap komponen $v$ bernilai $a$. Jadi $\lVert v\rVert^2\ge b\,a^2$. Gabungkan: $a^2b\le an$, maka $ab\le n$. $\blacksquare$ ¦ In the $b$ columns of the block every component of $v$ equals $a$. So $\lVert v\rVert^2\ge b\,a^2$. Together: $a^2b\le an$, hence $ab\le n$. $\blacksquare$
. Matriks seperti ini (Hadamard) dipakai di CDMA dan di gerbang Hadamard komputer kuantum. ¦ Such (Hadamard) matrices are used in CDMA and in the Hadamard gate of quantum computers.
}
{ Olimpiade: $Q$ ortogonal dan 1 **bukan** nilai eigennya. $H=I-2uu^T$ sebuah cermin. Buktikan 1 adalah nilai eigen $HQ$. ¦ Olympiad: $Q$ is orthogonal and 1 is **not** an eigenvalue of it. $H=I-2uu^T$ is a mirror. Prove that 1 is an eigenvalue of $HQ$.
. Sumber: [Putnam 2019 B3](https://kskedlaya.org/putnam-archive/2019.pdf), ditulis ulang. ¦ Source: [Putnam 2019 B3](https://kskedlaya.org/putnam-archive/2019.pdf), rewritten.
. Cari $x\ne0$ dengan $HQx=x$, yaitu $Qx=Hx=x-2(u^Tx)u$. Jadi $(I-Q)x$ harus kelipatan $u$. Karena $I-Q$ punya invers, ambil $x=(I-Q)^{-1}u$, sehingga $Qx=x-u$. ¦ Look for $x\ne0$ with $HQx=x$, that is $Qx=Hx=x-2(u^Tx)u$. So $(I-Q)x$ must be a multiple of $u$. As $I-Q$ is invertible, take $x=(I-Q)^{-1}u$, so that $Qx=x-u$.
. Tinggal menunjukkan $2u^Tx=1$. $Q$ menjaga panjang: $\lVert x\rVert^2=\lVert x-u\rVert^2=\lVert x\rVert^2-2u^Tx+1$. $\blacksquare$ ¦ It remains to show $2u^Tx=1$. $Q$ preserves length: $\lVert x\rVert^2=\lVert x-u\rVert^2=\lVert x\rVert^2-2u^Tx+1$. $\blacksquare$
}
{ Rancang cermin yang mengirim $a=(3,4)$ ke $(5,0)$. Kenapa komputer lebih suka mengirimnya ke $(-5,0)$? ¦ Design the mirror that sends $a=(3,4)$ to $(5,0)$. Why would a computer rather send it to $(-5,0)$?
. $u$ searah $a-(5,0)=(-2,4)$, jadi $u=\frac{1}{\sqrt5}(-1,2)$: ¦ $u$ points along $a-(5,0)=(-2,4)$, so $u=\frac{1}{\sqrt5}(-1,2)$:
= H=I-\tfrac25\begin{bmatrix}1&-2\\-2&4\end{bmatrix}=\begin{bmatrix}0.6&0.8\\0.8&-0.6\end{bmatrix},\qquad H\begin{bmatrix}3\\4\end{bmatrix}=\begin{bmatrix}5\\0\end{bmatrix}
. Kalau $a$ hampir searah sumbu, $a_1-\lVert a\rVert$ mengurangkan dua angka yang nyaris sama dan angkanya habis dimakan pembulatan. Dengan $a_1+\lVert a\rVert$ nggak ada pengurangan. ¦ When $a$ nearly lies on the axis, $a_1-\lVert a\rVert$ subtracts two almost equal numbers and rounding eats the digits. With $a_1+\lVert a\rVert$ nothing is subtracted.
}
? $Q$ ortogonal $4\times4$. $\lVert Qx\rVert$ untuk $x=(1,1,1,1)$? ¦ $Q$ is $4\times4$ orthogonal. $\lVert Qx\rVert$ for $x=(1,1,1,1)$?
+ 2
- 4
- 1
- Tergantung $Q$ ¦ It depends on $Q$
^ Panjangnya terjaga: $\sqrt4$. ¦ Length is preserved: $\sqrt4$.
? $Q$ berukuran $5\times2$ dengan kolom ortonormal. $QQ^T$? ¦ $Q$ is $5\times2$ with orthonormal columns. $QQ^T$?
+ Proyeksi dengan rank 2 ¦ A projection of rank 2
- $I_5$
- $I_2$
- Matriks nol ¦ The zero matrix
^ $Q^TQ=I_2$, tapi $QQ^T$ berukuran $5\times5$ dan rank-nya 2. ¦ $Q^TQ=I_2$, but $QQ^T$ is $5\times5$ with rank 2.
? Kolom $A$ sudah saling tegak lurus dengan panjang 2 dan 3. $R$? ¦ The columns of $A$ are already perpendicular, with lengths 2 and 3. $R$?
+ $\begin{bmatrix}2&0\\0&3\end{bmatrix}$
- $I$
- $\begin{bmatrix}2&3\\0&1\end{bmatrix}$
- $\begin{bmatrix}4&0\\0&9\end{bmatrix}$
^ Yang di luar diagonal adalah $q_1^Tb=0$. ¦ The off-diagonal entry is $q_1^Tb=0$.
? Hasil kali dua cermin di bidang? ¦ The product of two mirrors in the plane?
+ Putaran ¦ A rotation
- Cermin ¦ A mirror
- Proyeksi ¦ A projection
- Selalu $I$ ¦ Always $I$
^ Determinannya $(-1)(-1)=1$. Sudut putarnya dua kali sudut antara kedua cermin. ¦ Its determinant is $(-1)(-1)=1$. It turns by twice the angle between the mirrors.
? Di Gram-Schmidt, vektor ketiga menghasilkan sisa nol. Artinya? ¦ In Gram-Schmidt the third vector leaves a zero remainder. That means?
+ Ia campuran dua vektor pertama ¦ It is a mix of the first two
- Ia tegak lurus terhadap keduanya ¦ It is perpendicular to both
- Ia vektor nol ¦ It is the zero vector
- Ada salah hitung ¦ There was an arithmetic error
^ Seluruhnya sudah terbuang sebagai proyeksi. Vektor nol cuma salah satu kasusnya. ¦ All of it was removed as projections. The zero vector is only one case.
? Kenapa $\int_{-1}^1t\cdot1\,dt=0$ berguna? ¦ Why is $\int_{-1}^1t\cdot1\,dt=0$ useful?
+ Koefisien $1$ dan $t$ bisa dihitung sendiri-sendiri ¦ The coefficients of $1$ and $t$ can be computed separately
- $t$ jadi nol ¦ $t$ becomes zero
- $1$ dan $t$ nggak bebas ¦ $1$ and $t$ are dependent
- Integralnya selalu nol ¦ The integral is always zero
^ Tegak lurus berarti matriks $A^TA$ diagonal. ¦ Perpendicular means that $A^TA$ is diagonal.
`),

lesson('la-determinan', 'la-ortogonal', 'Determinan ¦ Determinants', 'Tiga sifat sederhana menentukan satu angka yang mengukur volume dan mendeteksi singular. ¦ Three simple properties determine one number that measures volume and detects singularity.', String.raw`
. Rumus besar determinan punya $n!$ suku. Untuk $n=20$ itu $2.4\times10^{18}$. Jadi jangan mulai dari rumus. Mulai dari apa yang kita **inginkan** darinya. ¦ The big formula for a determinant has $n!$ terms. For $n=20$ that is $2.4\times10^{18}$. So do not start from the formula. Start from what we **want** it to do.
# Tiga sifat ¦ Three properties
* **(1)** $\det I=1$.
* **(2)** Menukar dua baris membalik tandanya. ¦ **(2)** Swapping two rows flips the sign.
* **(3)** Linear di tiap baris, kalau baris lain ditahan. ¦ **(3)** Linear in each row, with the others held fixed.
. Bayangkan volume bertanda dari kotak miring yang sisinya baris-baris $A$. Volume kubus satuan 1, menggandakan satu sisi menggandakan volume, dan arah menentukan tanda. ¦ Think of the signed volume of the slanted box whose edges are the rows of $A$. The unit cube has volume 1, doubling an edge doubles the volume, and orientation sets the sign.
{! Ketiga sifat itu menentukan $\det$ sepenuhnya, dan nilainya $\pm$ hasil kali pivot. ¦ These three properties determine $\det$ completely, and its value is $\pm$ the product of the pivots.
. **Asumsi:** ada fungsi dengan ketiga sifat itu (rumus besar di bawah membuktikannya ada). ¦ **Assumption:** some function with these three properties exists (the big formula below shows that one does).
. Dua baris sama: tukar keduanya, matriksnya tetap, tapi tandanya berbalik. Jadi $\det=-\det=0$. ¦ Two equal rows: swap them; the matrix is the same, but the sign flips. So $\det=-\det=0$.
. Mengurangi baris $j$ dengan $c$ kali baris $i$: menurut (3) determinannya berubah sebesar $-c$ kali determinan dengan dua baris sama, yaitu 0. **Eliminasi nggak mengubah determinan.** ¦ Subtracting $c$ times row $i$ from row $j$: by (3) the determinant changes by $-c$ times a determinant with two equal rows, which is 0. **Elimination leaves the determinant unchanged.**
. Jadi turunkan $A$ ke $U$ dengan $k$ kali tukar. Kalau ada pivot 0, ada baris nol, dan (3) dengan faktor 0 memberi $\det=0$. Kalau nggak, eliminasi ke atas membuatnya diagonal, dan (3) mengeluarkan tiap pivot: $\det A=(-1)^kd_1d_2\cdots d_n\det I$. $\blacksquare$ ¦ So reduce $A$ to $U$ with $k$ swaps. If a pivot is 0 there is a zero row, and (3) with factor 0 gives $\det=0$. If not, eliminating upwards makes it diagonal, and (3) pulls out each pivot: $\det A=(-1)^kd_1d_2\cdots d_n\det I$. $\blacksquare$
. **Batas berlakunya:** hanya untuk matriks persegi. Determinan kecil **bukan** tanda hampir singular: $\det(0.1\,I_{20})=10^{-20}$, padahal matriksnya sehat. ¦ **Where it stops:** square matrices only. A small determinant is **not** a sign of near-singularity: $\det(0.1\,I_{20})=10^{-20}$, though that matrix is perfectly healthy.
}
{! $\det(AB)=\det A\,\det B$, dan $\det A^T=\det A$. ¦ $\det(AB)=\det A\,\det B$, and $\det A^T=\det A$.
. **Asumsi:** $A$ dan $B$ persegi dan sama ukurannya. ¦ **Assumption:** $A$ and $B$ are square and of equal size.
. Kalau $B$ singular, $AB$ juga, dan $0=0$. Kalau nggak, periksa fungsi $D(A)=\frac{\det(AB)}{\det B}$. $D(I)=1$. Menukar baris $A$ menukar baris $AB$. Baris $AB$ adalah baris $A$ kali $B$, jadi linear di baris $A$. Ketiga sifat terpenuhi, maka $D=\det$. $\blacksquare$ ¦ If $B$ is singular so is $AB$, and $0=0$. If not, look at the function $D(A)=\frac{\det(AB)}{\det B}$. $D(I)=1$. Swapping rows of $A$ swaps rows of $AB$. A row of $AB$ is a row of $A$ times $B$, so it is linear in that row. All three properties hold, so $D=\det$. $\blacksquare$
. Transpos: $PA=LU$ memberi $A^TP^T=U^TL^T$. Matriks segitiga punya determinan yang sama dengan transposnya, dan $\det P=\det P^T=\pm1$ karena $PP^T=I$. $\blacksquare$ Jadi semua aturan baris juga berlaku untuk kolom. ¦ Transpose: $PA=LU$ gives $A^TP^T=U^TL^T$. A triangular matrix and its transpose have the same determinant, and $\det P=\det P^T=\pm1$ since $PP^T=I$. $\blacksquare$ So every rule for rows also holds for columns.
. **Batas berlakunya:** nggak ada rumus sederhana untuk $\det(A+B)$. ¦ **Where it stops:** there is no simple formula for $\det(A+B)$.
}
# Menghitungnya ¦ Computing it
= \det A=\sum_{\text{perm.}}\pm\,a_{1\alpha}a_{2\beta}\cdots a_{n\omega}=a_{i1}C_{i1}+\dots+a_{in}C_{in},\qquad C_{ij}=(-1)^{i+j}\det M_{ij}
. Kofaktor berguna saat ada baris yang hampir kosong. Selain itu, pakai eliminasi. ¦ Cofactors help when a row is almost empty. Otherwise use elimination.
{= Determinan $K_n$ (2 di diagonal, $-1$ di samping), dan $T_n$ yang sama tapi dengan $+1$ di samping. ¦ The determinant of $K_n$ (2 on the diagonal, $-1$ beside it), and of $T_n$, the same with $+1$ beside it.
. Kembangkan di baris pertama: $D_n=2D_{n-1}-(-1)(-1)D_{n-2}$. Dari $D_1=2$, $D_2=3$: $D_n=n+1$ ✓ (sama dengan hasil kali pivotnya). ¦ Expand along the first row: $D_n=2D_{n-1}-(-1)(-1)D_{n-2}$. From $D_1=2$, $D_2=3$: $D_n=n+1$ ✓ (the product of the pivots, as before).
. Untuk $T_n$ rekursinya sama, karena yang muncul $1\cdot1=(-1)(-1)$. Jadi juga $n+1$. Hanya hasil kali dua sisi yang berarti. ¦ For $T_n$ the recursion is the same, since $1\cdot1=(-1)(-1)$. So also $n+1$. Only the product of the two sides matters.
}
{= Luas segitiga dengan titik $(1,1),(4,2),(2,6)$, dan volume elips $\frac{x^2}{a^2}+\frac{y^2}{b^2}\le1$. ¦ The area of the triangle $(1,1),(4,2),(2,6)$, and the area of the ellipse $\frac{x^2}{a^2}+\frac{y^2}{b^2}\le1$.
= \tfrac12\left|\det\begin{bmatrix}3&1\\1&5\end{bmatrix}\right|=7
. Elips adalah lingkaran satuan yang dikalikan $\operatorname{diag}(a,b)$. Tiap daerah membesar dengan faktor $|\det|$, jadi luasnya $\pi ab$. Faktor yang sama muncul sebagai Jacobian di integral ganda. ¦ The ellipse is the unit disc multiplied by $\operatorname{diag}(a,b)$. Every region grows by the factor $|\det|$, so its area is $\pi ab$. The same factor appears as the Jacobian in double integrals.
}
. **Aturan Cramer:** $x_j=\frac{\det B_j}{\det A}$, dengan $B_j$ = $A$ yang kolom ke-$j$-nya diganti $b$. Bagus untuk rumus (fungsi alih rangkaian), buruk untuk angka. ¦ **Cramer's rule:** $x_j=\frac{\det B_j}{\det A}$, where $B_j$ is $A$ with column $j$ replaced by $b$. Good for formulas (transfer functions of circuits), bad for numbers.
# Tantangan ¦ Challenges
{ Olimpiade: dua pemain bergantian mengisi papan $2008\times2008$ yang kosong dengan bilangan real. A mulai. Setelah penuh, A menang kalau determinannya bukan nol, B menang kalau nol. Siapa yang bisa memastikan menang? ¦ Olympiad: two players take turns filling an empty $2008\times2008$ board with real numbers. A starts. When it is full, A wins if the determinant is nonzero, B if it is zero. Who can force a win?
. Sumber: [Putnam 2008 A2](https://www.math.utoronto.ca/barbeau/putnamla.pdf), ditulis ulang. ¦ Source: [Putnam 2008 A2](https://www.math.utoronto.ca/barbeau/putnamla.pdf), rewritten.
. **B.** Pasangkan baris 1 dengan 2, 3 dengan 4, dan seterusnya. Kalau A menulis $x$ di suatu petak, B menulis $x$ di petak pasangannya (kolom sama, baris pasangan). Petak itu selalu masih kosong, karena petak selalu terisi berpasangan. ¦ **B.** Pair row 1 with 2, 3 with 4, and so on. When A writes $x$ in a cell, B writes $x$ in its partner (same column, partner row). That cell is always still empty, because cells fill up in pairs.
. Di akhir baris 1 dan 2 sama, jadi determinannya 0. $\blacksquare$ Yang diperlukan cuma jumlah baris yang genap. ¦ At the end rows 1 and 2 are equal, so the determinant is 0. $\blacksquare$ All it needs is an even number of rows.
}
{ Olimpiade: isi baris $i$ kolom $j$ adalah $\frac{1}{\min(i,j)}$. Hitung determinan matriks $n\times n$-nya. ¦ Olympiad: the entry in row $i$, column $j$ is $\frac{1}{\min(i,j)}$. Find the determinant of the $n\times n$ matrix.
. Sumber: [Putnam 2014 A2](https://kskedlaya.org/putnam-archive/2014.pdf), ditulis ulang. ¦ Source: [Putnam 2014 A2](https://kskedlaya.org/putnam-archive/2014.pdf), rewritten.
. Kurangi tiap baris dengan baris di atasnya, mulai dari bawah. Baris $i$ dan $i-1$ sama di kolom $1,\dots,i-1$, dan sesudahnya selisihnya $\frac1i-\frac1{i-1}$. Hasilnya segitiga atas: ¦ Subtract from each row the one above it, starting at the bottom. Rows $i$ and $i-1$ agree in columns $1,\dots,i-1$, and after that they differ by $\frac1i-\frac1{i-1}$. The result is upper triangular:
= \det=1\cdot\prod_{i=2}^n\left(\frac1i-\frac1{i-1}\right)=\prod_{i=2}^n\frac{-1}{i(i-1)}=\frac{(-1)^{n-1}}{n!\,(n-1)!}
}
{ Olimpiade: beri nomor semua himpunan bagian tak kosong dari $\{1,\dots,n\}$. Isi matriksnya 1 kalau dua himpunan beririsan, 0 kalau nggak. Buktikan determinannya $\pm1$. ¦ Olympiad: number all nonempty subsets of $\{1,\dots,n\}$. The matrix entry is 1 if two subsets intersect, 0 if not. Prove that the determinant is $\pm1$.
. Sumber: [Putnam 2018 A2](https://kskedlaya.org/putnam-archive/2018s.pdf), ditulis ulang. ¦ Source: [Putnam 2018 A2](https://kskedlaya.org/putnam-archive/2018s.pdf), rewritten.
. Sertakan dulu himpunan kosong, dan pakai matriks "nggak beririsan" $Z_n$ (1 kalau $S\cap T=\varnothing$), berukuran $2^n$. Pisahkan menurut apakah $n$ ikut: $Z_n=\begin{bmatrix}Z_{n-1}&Z_{n-1}\\Z_{n-1}&0\end{bmatrix}$. Eliminasi blok: $\det Z_n=\pm(\det Z_{n-1})^2$, dan $Z_0=[1]$. Jadi $\det Z_n=\pm1$. ¦ First include the empty set, and use the "disjoint" matrix $Z_n$ (1 if $S\cap T=\varnothing$), of size $2^n$. Split by whether $n$ belongs: $Z_n=\begin{bmatrix}Z_{n-1}&Z_{n-1}\\Z_{n-1}&0\end{bmatrix}$. Block elimination: $\det Z_n=\pm(\det Z_{n-1})^2$, and $Z_0=[1]$. So $\det Z_n=\pm1$.
. Baris himpunan kosong di $Z_n$ semuanya 1. Kurangkan ia dari semua baris lain: isinya jadi $-M$, dengan $M$ matriks irisan yang dicari, dan kolom himpunan kosong jadi 0 selain di baris pertama. Jadi $\det Z_n=\det(-M)=\pm\det M$. $\blacksquare$ ¦ The row of the empty set in $Z_n$ is all ones. Subtract it from every other row: the entries become $-M$, with $M$ the matrix we want, and the empty set's column becomes 0 outside the first row. So $\det Z_n=\det(-M)=\pm\det M$. $\blacksquare$
. Tandanya: $+1$ untuk $n=1$ dan $-1$ untuk $n\ge2$. ¦ The sign: $+1$ for $n=1$ and $-1$ for $n\ge2$.
}
? $A$ berukuran $3\times3$ dengan $\det A=5$. $\det(2A)$? ¦ $A$ is $3\times3$ with $\det A=5$. $\det(2A)$?
+ 40
- 10
- 30
- 5
^ $2^3\cdot5$: tiap dari tiga baris digandakan. ¦ $2^3\cdot5$: each of three rows is doubled.
? $\det(A^{-1})$ kalau $\det A=4$? ¦ $\det(A^{-1})$ if $\det A=4$?
+ $\frac14$
- $-4$
- $4$
- $\frac1{16}$
^ $\det A\det A^{-1}=\det I=1$.
? $\det Q$ untuk $Q$ ortogonal? ¦ $\det Q$ for orthogonal $Q$?
+ $\pm1$
- Selalu 1 ¦ Always 1
- 0
- Berapa pun ¦ Anything
^ $\det(Q^TQ)=(\det Q)^2=1$.
? Baris 3 = baris 1 + baris 2. $\det$? ¦ Row 3 = row 1 + row 2. $\det$?
+ 0
- 1
- Jumlah dua determinan ¦ A sum of two determinants
- Nggak bisa ditentukan ¦ It cannot be determined
^ Eliminasi memberi baris nol. ¦ Elimination gives a zero row.
? Matriks antisimetris $5\times5$ ($A^T=-A$). $\det A$? ¦ A $5\times5$ antisymmetric matrix ($A^T=-A$). $\det A$?
+ 0
- 1
- $-1$
- Selalu positif ¦ Always positive
^ $\det A=\det A^T=(-1)^5\det A$. Untuk ukuran genap nggak harus nol. ¦ $\det A=\det A^T=(-1)^5\det A$. For even sizes it need not vanish.
? Cara tercepat menghitung $\det$ matriks $100\times100$? ¦ The fastest way to compute the $\det$ of a $100\times100$ matrix?
+ LU, lalu kalikan pivotnya ¦ LU, then multiply the pivots
- Kofaktor ¦ Cofactors
- Rumus besar ¦ The big formula
- Aturan Cramer ¦ Cramer's rule
^ $n^3/3$ lawan $n!$. ¦ $n^3/3$ against $n!$.
`),
];
