// Linear algebra 6–8: projections, Gram-Schmidt, determinants. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const ORTHOGONAL = [
lesson('la-proyeksi', 'la-ortogonal', 'Proyeksi dan kuadrat terkecil ¦ Projections and least squares', 'Bab ini menjelaskan apa yang dilakukan kalau sebuah sistem tidak punya jawaban yang tepat: kita mencari jawaban yang paling dekat, dan sudut siku-siku memberi rumusnya. ¦ This chapter explains what to do when a system has no exact answer: we look for the closest one, and a right angle gives the formula.', String.raw`
. Kita mengukur sebuah besaran seratus kali dan menduga bahwa grafiknya sebuah garis lurus. Garis hanya punya dua parameter, tetapi ada seratus titik. Jadi $Ax=b$ punya seratus persamaan dengan dua variabel. Setiap pengukuran punya sedikit galat, jadi tidak ada garis yang tepat melewati semuanya. Garis mana yang **terbaik**? ¦ We measure a quantity a hundred times and suspect that its graph is a straight line. A line has only two parameters, but there are a hundred points. So $Ax=b$ has a hundred equations with two unknowns. Every measurement has a small error, so no line passes exactly through all of them. Which line is **best**?
: Galat (residu) ¦ Error (residual) :: untuk sebuah pilihan $x$, vektor $e=b-Ax$: selisih antara yang diukur dan yang diramalkan, satu bilangan untuk setiap pengukuran. ¦ for a choice of $x$, the vector $e=b-Ax$: the difference between what was measured and what is predicted, one number per measurement.
: Kuadrat terkecil ¦ Least squares :: memilih $x$ yang membuat jumlah kuadrat galatnya, $\lVert e\rVert^2=e_1^2+\dots+e_m^2$, sekecil mungkin. Pilihan itu ditulis $\hat x$. ¦ choosing the $x$ that makes the sum of the squared errors, $\lVert e\rVert^2=e_1^2+\dots+e_m^2$, as small as possible. That choice is written $\hat x$.
# Titik terdekat ada di kaki tegak lurus ¦ The closest point is the foot of a perpendicular
. Semua vektor $Ax$ bersama-sama membentuk [ruang kolom](#/math/lessons/la-nullspace) $C(A)$. Bayangkan ia sebagai sebuah lantai, dan $b$ sebagai sebuah lampu yang tergantung di atasnya. Titik di lantai yang paling dekat dengan lampu terletak tepat di bawahnya: garis dari titik itu ke lampu tegak lurus pada lantai. ¦ All vectors $Ax$ together form the [column space](#/math/lessons/la-nullspace) $C(A)$. Think of it as a floor, and of $b$ as a lamp hanging above it. The point on the floor closest to the lamp lies right below it: the line from that point to the lamp is perpendicular to the floor.
{! $\lVert b-Ax\rVert$ minimum tepat kalau $A^T(b-A\hat x)=0$, yaitu $A^TA\hat x=A^Tb$. Persamaan ini disebut **persamaan normal**. ¦ $\lVert b-Ax\rVert$ is smallest exactly when $A^T(b-A\hat x)=0$, that is, $A^TA\hat x=A^Tb$. These are called the **normal equations**.
. **Asumsi:** panjang diukur dengan jumlah kuadrat. $A$ boleh matriks real apa saja. ¦ **Assumption:** length is measured by a sum of squares. $A$ may be any real matrix.
. **Langkah 1: arti persamaannya.** $A^Te=0$ berarti bahwa $e=b-A\hat x$ tegak lurus pada setiap kolom $A$, jadi pada seluruh $C(A)$. ¦ **Step 1: what the equation means.** $A^Te=0$ says that $e=b-A\hat x$ is perpendicular to every column of $A$, and so to all of $C(A)$.
. **Langkah 2: bandingkan dengan $x$ yang lain.** Tulis $b-Ax=e+A(\hat x-x)$. Suku kedua ada di $C(A)$, jadi tegak lurus pada $e$, dan teorema Pythagoras memberi ¦ **Step 2: compare with any other $x$.** Write $b-Ax=e+A(\hat x-x)$. The second term lies in $C(A)$, so it is perpendicular to $e$, and the theorem of Pythagoras gives
= \lVert b-Ax\rVert^2=\lVert e\rVert^2+\lVert A(\hat x-x)\rVert^2\ge\lVert e\rVert^2
. **Langkah 3: kapan sama.** Hanya kalau $Ax=A\hat x$. Jadi titik terdekatnya tunggal, dan kita menemukannya tanpa menurunkan apa pun. $\blacksquare$ ¦ **Step 3: when equal.** Only if $Ax=A\hat x$. So the closest point is unique, and we found it without differentiating anything. $\blacksquare$
. **Batas berlakunya:** titik $p=A\hat x$ selalu tunggal, tetapi $\hat x$ sendiri hanya tunggal kalau kolom-kolom $A$ bebas linear. Kalau kita memilih meminimumkan jumlah nilai mutlak galatnya, yang lebih tahan terhadap data yang aneh, rumus ini tidak berlaku. ¦ **Where it stops:** the point $p=A\hat x$ is always unique, but $\hat x$ itself is unique only if the columns of $A$ are independent. If we choose to minimise the sum of the absolute errors instead, which is more robust to outliers, this formula does not apply.
}
. Kalau kolom-kolom $A$ bebas linear, $A^TA$ punya invers, dan ¦ If the columns of $A$ are independent, $A^TA$ has an inverse, and
= \hat x=(A^TA)^{-1}A^Tb,\qquad p=Pb,\qquad P=A(A^TA)^{-1}A^T
: Proyeksi ¦ Projection :: $p=Pb$ adalah titik di $C(A)$ yang paling dekat dengan $b$, dan $P$ matriks yang memindahkan setiap $b$ ke titik itu. ¦ $p=Pb$ is the point of $C(A)$ closest to $b$, and $P$ is the matrix that sends every $b$ to that point.
{= Cocokkan garis $y=C+Dt$ ke titik-titik $(0,1)$, $(1,2)$, $(2,2)$, $(3,4)$, $(4,6)$. ¦ Fit a line $y=C+Dt$ to the points $(0,1)$, $(1,2)$, $(2,2)$, $(3,4)$, $(4,6)$.
. **Tulis sebagai $Ax=b$.** Yang dicari $x=(C,D)$. Setiap baris $A$ berisi $(1,t)$, jadi kolom pertamanya semua 1 dan kolom keduanya $0,1,2,3,4$. $b=(1,2,2,4,6)$. ¦ **Write it as $Ax=b$.** The unknowns are $x=(C,D)$. Each row of $A$ is $(1,t)$, so its first column is all ones and its second is $0,1,2,3,4$. $b=(1,2,2,4,6)$.
. **Persamaan normalnya.** ¦ **The normal equations.**
= A^TA=\begin{bmatrix}5&10\\10&30\end{bmatrix},\quad A^Tb=\begin{bmatrix}15\\42\end{bmatrix}\ \Rightarrow\ C=0.6,\ D=1.2
. **Galatnya.** Garis itu meramalkan 0.6, 1.8, 3, 4.2 dan 5.4. Jadi $e=(0.4,\,0.2,\,-1,\,-0.2,\,0.6)$ dan $\lVert e\rVert^2=1.6$. ¦ **The errors.** The line predicts 0.6, 1.8, 3, 4.2 and 5.4. So $e=(0.4,\,0.2,\,-1,\,-0.2,\,0.6)$ and $\lVert e\rVert^2=1.6$.
. **Periksa.** $e$ harus tegak lurus pada kedua kolomnya. Jumlah $e$ memang nol, dan $\sum t_ke_k=0.2-2-0.6+2.4=0$. ¦ **Check.** $e$ must be perpendicular to both columns. The sum of $e$ is indeed zero, and $\sum t_ke_k=0.2-2-0.6+2.4=0$.
. **Cara yang lebih cepat.** Ukur $t$ dari rata-ratanya, $\bar t$. Kedua kolomnya lalu saling tegak lurus dan $A^TA$ menjadi diagonal, jadi $D=\frac{\sum(t-\bar t)(y-\bar y)}{\sum(t-\bar t)^2}=\frac{12}{10}$ langsung didapat. ¦ **A quicker way.** Measure $t$ from its mean, $\bar t$. The two columns are then perpendicular and $A^TA$ becomes diagonal, so $D=\frac{\sum(t-\bar t)(y-\bar y)}{\sum(t-\bar t)^2}=\frac{12}{10}$ follows at once.
}
& la-garis Geser kemiringan garisnya. Tiap batang adalah satu galat, dan jumlah kuadratnya paling kecil di 1.2. ¦ Move the slope of the line. Each bar is one error, and the sum of squares is smallest at 1.2.
# Matriks proyeksi ¦ Projection matrices
. Bagaimana kita mengenali sebuah proyeksi hanya dari matriksnya? Memproyeksikan dua kali tidak mengubah apa pun lagi, karena titik yang sudah di lantai tetap di sana. Jadi $P^2=P$. Sifat yang kedua menjamin bahwa arahnya tegak lurus. ¦ How do we recognise a projection from its matrix alone? Projecting twice changes nothing more, because a point already on the floor stays there. So $P^2=P$. A second property ensures that the direction is perpendicular.
{! $P$ adalah proyeksi tegak lurus ke suatu subruang tepat kalau $P^2=P$ dan $P^T=P$. ¦ $P$ is an orthogonal projection onto a subspace exactly when $P^2=P$ and $P^T=P$.
. **Asumsi:** $P$ matriks real persegi. ¦ **Assumption:** $P$ is a real square matrix.
. **Langkah 1: setiap proyeksi punya kedua sifat itu.** $P^2=A(A^TA)^{-1}(A^TA)(A^TA)^{-1}A^T=P$. $P$ simetris karena $(A^TA)^{-1}$ simetris. ¦ **Step 1: every projection has both properties.** $P^2=A(A^TA)^{-1}(A^TA)(A^TA)^{-1}A^T=P$. $P$ is symmetric because $(A^TA)^{-1}$ is.
. **Langkah 2: sebaliknya.** Misalkan $P^2=P=P^T$. $Pb$ ada di $C(P)$. Kita harus menunjukkan bahwa galatnya $b-Pb$ tegak lurus pada setiap vektor $Py$ di ruang itu: ¦ **Step 2: the converse.** Let $P^2=P=P^T$. $Pb$ lies in $C(P)$. We must show that the error $b-Pb$ is perpendicular to every vector $Py$ of that space:
= (Py)^T(b-Pb)=y^TP^T(I-P)b=y^T(P-P^2)b=0\quad\blacksquare
. **Batas berlakunya:** $P^2=P$ tanpa simetri adalah proyeksi **miring**. Ia tetap mendarat di subruangnya, tetapi tidak di titik terdekat, seperti bayangan di sore hari. Contohnya $\begin{bmatrix}1&1\\0&0\end{bmatrix}$. ¦ **Where it stops:** $P^2=P$ without symmetry is an **oblique** projection. It still lands in the subspace, but not at the closest point, like a shadow in the late afternoon. An example is $\begin{bmatrix}1&1\\0&0\end{bmatrix}$.
}
. $I-P$ juga sebuah proyeksi: ia memberi galatnya, dan memproyeksikan ke semua vektor yang tegak lurus pada $C(A)$. ¦ $I-P$ is a projection too: it gives the error, and projects onto all vectors perpendicular to $C(A)$.
: Trace ¦ Trace of a matrix :: jumlah bilangan-bilangan di diagonal sebuah matriks persegi. Berlaku $\operatorname{trace}(XY)=\operatorname{trace}(YX)$. ¦ the sum of the diagonal entries of a square matrix. It satisfies $\operatorname{trace}(XY)=\operatorname{trace}(YX)$.
. Karena itu trace dari $P$ sama dengan trace dari $(A^TA)^{-1}A^TA=I_n$, yaitu $n$: dimensi subruangnya. Dalam statistik bilangan $P_{kk}$ disebut leverage. Ia mengatakan seberapa kuat pengukuran ke-$k$ menarik garisnya ke arah dirinya sendiri. ¦ So the trace of $P$ equals the trace of $(A^TA)^{-1}A^TA=I_n$, which is $n$: the dimension of the subspace. In statistics the number $P_{kk}$ is called the leverage. It says how strongly measurement $k$ pulls the line towards itself.
{= Proyeksikan $b=(1,2,3)$ ke bidang $x+y+z=0$. ¦ Project $b=(1,2,3)$ onto the plane $x+y+z=0$.
. **Pakai arah yang tegak lurus.** Bidang itu tegak lurus pada $a=(1,1,1)$. Proyeksi ke garis searah $a$ lebih mudah, karena $A$ hanya satu kolom: $\frac{a^Tb}{a^Ta}\,a=\frac63(1,1,1)=(2,2,2)$. ¦ **Use the perpendicular direction.** The plane is perpendicular to $a=(1,1,1)$. Projecting onto the line along $a$ is easier, because $A$ is a single column: $\frac{a^Tb}{a^Ta}\,a=\frac63(1,1,1)=(2,2,2)$.
. **Ambil sisanya.** $p=b-(2,2,2)=(-1,0,1)$. ¦ **Take what remains.** $p=b-(2,2,2)=(-1,0,1)$.
. **Artinya.** Mengurangi rata-rata dari sekumpulan data adalah sebuah proyeksi. Di jaringan listrik tiga fase langkah yang sama membuang bagian yang sama besar di ketiga kabelnya, yang disebut komponen urutan nol. ¦ **What it means.** Subtracting the mean from a set of data is a projection. In a three-phase power network the same step removes the part that is equal in all three wires, called the zero-sequence component.
}
# Ringkasan ¦ Summary
| Lambang ¦ Symbol | Artinya ¦ Meaning |
| $A^TA\hat x=A^Tb$ | Persamaan normal untuk $x$ yang terbaik ¦ The normal equations for the best $x$ |
| $p=A\hat x=Pb$ | Titik terdekat di $C(A)$ ¦ The closest point of $C(A)$ |
| $e=b-p$ | Galatnya, tegak lurus pada $C(A)$ ¦ The error, perpendicular to $C(A)$ |
| $P^2=P=P^T$ | Tanda sebuah proyeksi tegak lurus ¦ The mark of an orthogonal projection |
| $\operatorname{trace}P$ | Dimensi subruangnya ¦ The dimension of the subspace |
# Tantangan ¦ Challenges
{ **Dua termometer.** Pengukuran ke-$k$ punya simpangan baku $\sigma_k$, ukuran besarnya galat yang biasa. Persamaan apa yang didapat kalau kita meminimumkan $\sum\frac{e_k^2}{\sigma_k^2}$? Dua termometer menunjukkan 20.0 (dengan σ = 0.1) dan 20.6 (dengan σ = 0.2). Berapa tebakan terbaik untuk suhunya, dan berapa σ tebakan itu? ¦ **Two thermometers.** Measurement $k$ has standard deviation $\sigma_k$, the size of its typical error. Which equation do we get by minimising $\sum\frac{e_k^2}{\sigma_k^2}$? Two thermometers read 20.0 (with σ = 0.1) and 20.6 (with σ = 0.2). What is the best estimate of the temperature, and what is the σ of that estimate?
. **Rumusnya.** Bagi setiap baris dengan $\sigma_k$, lalu pakai rumus yang biasa. Hasilnya $A^TWA\hat x=A^TWb$, dengan $W$ matriks diagonal yang berisi bobot $\frac1{\sigma_k^2}$. ¦ **The formula.** Divide each row by $\sigma_k$, then use the ordinary formula. The result is $A^TWA\hat x=A^TWb$, with $W$ the diagonal matrix of the weights $\frac1{\sigma_k^2}$.
. **Angkanya.** Bobotnya 100 dan 25, jadi $\hat x=\frac{100\cdot20.0+25\cdot20.6}{125}=20.12$. ¦ **The numbers.** The weights are 100 and 25, so $\hat x=\frac{100\cdot20.0+25\cdot20.6}{125}=20.12$.
. **Ketelitiannya.** Untuk galat yang saling bebas [variansnya](#/math/lessons/pr-diskrit) $\frac1{125}$, jadi $\sigma=0.089$. Itu lebih baik daripada termometer yang terbaik. Kalau diulang di setiap langkah waktu, cara ini menjadi [filter Kalman](#/signals/lessons/in-kalman). ¦ **Its accuracy.** For independent errors its [variance](#/math/lessons/pr-diskrit) is $\frac1{125}$, so $\sigma=0.089$. That is better than the better thermometer. Repeated at every time step, this method becomes the [Kalman filter](#/signals/lessons/in-kalman).
}
{ **Cauchy-Schwarz dari sebuah proyeksi.** Buktikan: kalau $P$ proyeksi tegak lurus, maka $\lVert Pb\rVert\le\lVert b\rVert$, dan keduanya hanya sama kalau $Pb=b$. Pakai itu untuk membuktikan ketaksamaan Cauchy-Schwarz, $\lvert a^Tb\rvert\le\lVert a\rVert\,\lVert b\rVert$. ¦ **Cauchy-Schwarz from a projection.** Prove: if $P$ is an orthogonal projection, then $\lVert Pb\rVert\le\lVert b\rVert$, with equality only if $Pb=b$. Use it to prove the Cauchy-Schwarz inequality, $\lvert a^Tb\rvert\le\lVert a\rVert\,\lVert b\rVert$.
. **Bagian pertama.** $b=Pb+(I-P)b$, dan kedua suku itu saling tegak lurus. Jadi $\lVert b\rVert^2=\lVert Pb\rVert^2+\lVert(I-P)b\rVert^2$. $\blacksquare$ ¦ **The first part.** $b=Pb+(I-P)b$, and the two terms are perpendicular. So $\lVert b\rVert^2=\lVert Pb\rVert^2+\lVert(I-P)b\rVert^2$. $\blacksquare$
. **Bagian kedua.** Ambil proyeksi ke garis searah $a$, $P=\frac{aa^T}{a^Ta}$. Maka $\lVert Pb\rVert^2=\frac{(a^Tb)^2}{a^Ta}\le b^Tb$, dan itulah ketaksamaannya. Keduanya sama tepat kalau $b$ sejajar dengan $a$. $\blacksquare$ ¦ **The second part.** Take the projection onto the line along $a$, $P=\frac{aa^T}{a^Ta}$. Then $\lVert Pb\rVert^2=\frac{(a^Tb)^2}{a^Ta}\le b^Tb$, which is the inequality. The two are equal exactly when $b$ is parallel to $a$. $\blacksquare$
. Filter yang paling baik mengenali sebuah sinyal di dalam derau, yang disebut matched filter, adalah kasus "sama" ini. ¦ The filter that best recognises a signal in noise, called the matched filter, is this case of equality.
}
{ **Terlalu banyak parameter.** Kalau parameternya terlalu banyak, $A^TA$ hampir singular dan $\hat x$ menjadi sangat besar. Tambahkan sebuah denda: minimumkan $\lVert b-Ax\rVert^2+\lambda\lVert x\rVert^2$ dengan $\lambda>0$. Turunkan rumusnya tanpa menghitung turunan, dan buktikan bahwa selalu ada tepat satu jawaban. ¦ **Too many parameters.** If there are too many parameters, $A^TA$ is almost singular and $\hat x$ becomes huge. Add a penalty: minimise $\lVert b-Ax\rVert^2+\lambda\lVert x\rVert^2$ with $\lambda>0$. Derive the formula without differentiating, and prove that there is always exactly one answer.
. **Tumpuk.** Ini kuadrat terkecil biasa untuk sistem yang lebih tinggi, $\begin{bmatrix}A\\\sqrt\lambda I\end{bmatrix}x\approx\begin{bmatrix}b\\0\end{bmatrix}$, karena jumlah kuadrat galatnya tepat yang harus diminimumkan. Persamaan normalnya ¦ **Stack.** This is ordinary least squares for a taller system, $\begin{bmatrix}A\\\sqrt\lambda I\end{bmatrix}x\approx\begin{bmatrix}b\\0\end{bmatrix}$, because its sum of squared errors is exactly what we must minimise. Its normal equations are
= (A^TA+\lambda I)\hat x=A^Tb
. **Tepat satu jawaban.** Kolom-kolom matriks tumpukan itu bebas linear, karena bagian bawahnya $\sqrt\lambda I$. Jadi inversnya ada. $\blacksquare$ ¦ **Exactly one answer.** The columns of that stacked matrix are independent, because its lower part is $\sqrt\lambda I$. So the inverse exists. $\blacksquare$
. Cara ini disebut regresi ridge atau regularisasi Tikhonov. Harganya: $\hat x$ sedikit tertarik ke arah nol. ¦ This method is called ridge regression or Tikhonov regularisation. Its price is that $\hat x$ is pulled slightly towards zero.
}
? Di subruang mana galat $e=b-A\hat x$ terletak? ¦ In which subspace does the error $e=b-A\hat x$ lie?
+ $N(A^T)$
- $C(A)$
- $N(A)$
- $C(A^T)$
^ Persamaan normalnya berbunyi $A^Te=0$. ¦ The normal equations say $A^Te=0$.
? $b$ sudah ada di $C(A)$. Berapa $Pb$? ¦ $b$ already lies in $C(A)$. What is $Pb$?
+ $b$
- $0$
- $A^Tb$
- $\frac12b$
^ Titik di $C(A)$ yang paling dekat dengan $b$ adalah $b$ sendiri. ¦ The point of $C(A)$ closest to $b$ is $b$ itself.
? $P$ memproyeksikan $\mathbb R^{10}$ ke subruang berdimensi 4. Berapa trace dari $P$? ¦ $P$ projects $\mathbb R^{10}$ onto a subspace of dimension 4. What is the trace of $P$?
+ 4
- 10
- 6
- 1
^ Trace sebuah proyeksi sama dengan dimensi subruang tempat ia mendarat. ¦ The trace of a projection equals the dimension of the subspace it lands in.
? Kapan $A^TA$ singular? ¦ When is $A^TA$ singular?
+ Kalau kolom-kolom $A$ tidak bebas linear ¦ When the columns of $A$ are dependent
- Kalau $A$ tidak persegi ¦ When $A$ is not square
- Kalau baris-baris $A$ tidak bebas linear ¦ When the rows of $A$ are dependent
- Kalau $b$ tidak ada di $C(A)$ ¦ When $b$ is not in $C(A)$
^ $A^TA$ punya nullspace yang sama dengan $A$. ¦ $A^TA$ has the same nullspace as $A$.
? Titik mana yang selalu dilewati garis kuadrat terkecil $C+Dt$? ¦ Through which point does the least-squares line $C+Dt$ always pass?
+ $(\bar t,\bar y)$
- Titik yang pertama ¦ The first point
- Median datanya ¦ The median of the data
- Titik asal ¦ The origin
^ $e$ tegak lurus pada kolom yang berisi 1, jadi jumlah galatnya nol. Maka rata-rata ramalannya sama dengan $\bar y$. ¦ $e$ is perpendicular to the column of ones, so the errors sum to zero. Hence the mean of the predictions equals $\bar y$.
? Kamu menambahkan satu parameter ke modelmu. Apa yang terjadi dengan $\lVert e\rVert^2$? ¦ You add a parameter to your model. What happens to $\lVert e\rVert^2$?
+ Ia turun atau tetap sama ¦ It falls or stays the same
- Ia pasti turun ¦ It certainly falls
- Ia bisa naik ¦ It can rise
- Ia menjadi nol ¦ It becomes zero
^ $C(A)$ membesar atau tetap sama, jadi titik terdekatnya tidak bisa lebih jauh. Galat yang lebih kecil tidak berarti bahwa modelnya lebih benar. ¦ $C(A)$ grows or stays the same, so the closest point cannot be farther away. A smaller error does not mean that the model is more true.
`),

lesson('la-qr', 'la-ortogonal', 'Gram-Schmidt, QR, dan matriks ortogonal ¦ Gram-Schmidt, QR and orthogonal matrices', 'Bab ini menjelaskan mengapa basis yang saling tegak lurus membuat semua perhitungan mudah, dan cara membuat basis seperti itu dari basis apa pun. ¦ This chapter explains why a basis of perpendicular vectors makes every calculation easy, and how to build such a basis from any other.', String.raw`
. Untuk mencari [koordinat](#/math/lessons/la-basis) sebuah vektor di basis yang miring kita harus menyelesaikan sebuah sistem persamaan. Di kertas kotak-kotak itu tidak perlu: kita tinggal membaca setiap koordinat sendiri-sendiri. Bedanya hanya bahwa garis-garis di kertas itu saling tegak lurus. ¦ To find the [coordinates](#/math/lessons/la-basis) of a vector in a slanted basis we must solve a system of equations. On squared paper there is no need: we simply read off each coordinate by itself. The only difference is that the lines on that paper are perpendicular.
: Ortonormal ¦ Orthonormal :: vektor-vektor $q_1,\dots,q_n$ yang saling tegak lurus dan panjangnya 1. Jadi $q_i^Tq_j=0$ untuk $i\ne j$, dan $q_i^Tq_i=1$. ¦ vectors $q_1,\dots,q_n$ that are perpendicular to each other and have length 1. So $q_i^Tq_j=0$ for $i\ne j$, and $q_i^Tq_i=1$.
. Di basis ortonormal setiap koordinat hanyalah satu hasil kali titik. Tulis $x=c_1q_1+\dots+c_nq_n$ dan kalikan dengan $q_k^T$: semua suku hilang kecuali satu, dan $c_k=q_k^Tx$. [Deret Fourier](#/signals/lessons/deret-fourier) bekerja karena alasan yang sama. ¦ In an orthonormal basis each coordinate is just one dot product. Write $x=c_1q_1+\dots+c_nq_n$ and multiply by $q_k^T$: all terms vanish except one, and $c_k=q_k^Tx$. [Fourier series](#/signals/lessons/deret-fourier) work for the same reason.
# Matriks ortogonal ¦ Orthogonal matrices
. Taruh vektor-vektor ortonormal itu sebagai kolom-kolom sebuah matriks $Q$. Isi $Q^TQ$ adalah semua hasil kali titiknya, jadi $Q^TQ=I$. ¦ Put those orthonormal vectors in the columns of a matrix $Q$. The entries of $Q^TQ$ are all their dot products, so $Q^TQ=I$.
: Matriks ortogonal ¦ Orthogonal matrix :: matriks **persegi** $Q$ dengan kolom-kolom ortonormal. Inversnya langsung diketahui: $Q^{-1}=Q^T$. ¦ a **square** matrix $Q$ with orthonormal columns. Its inverse is known at once: $Q^{-1}=Q^T$.
. Rumus-rumus dari [bab yang lalu](#/math/lessons/la-proyeksi) menjadi jauh lebih pendek, karena $A^TA$ diganti dengan $I$: ¦ The formulas of the [previous chapter](#/math/lessons/la-proyeksi) become much shorter, because $A^TA$ is replaced by $I$:
= x=\sum_k(q_k^Tx)\,q_k,\qquad P=QQ^T,\qquad\hat x=Q^Tb
{! $Q$ menjaga semua panjang **tepat kalau** $Q^TQ=I$. ¦ $Q$ preserves all lengths **exactly when** $Q^TQ=I$.
. **Asumsi:** $Q$ real. ¦ **Assumption:** $Q$ is real.
. **Langkah 1: dari $Q^TQ=I$ ke panjang.** $\lVert Qx\rVert^2=x^TQ^TQx=x^Tx=\lVert x\rVert^2$. ¦ **Step 1: from $Q^TQ=I$ to lengths.** $\lVert Qx\rVert^2=x^TQ^TQx=x^Tx=\lVert x\rVert^2$.
. **Langkah 2: dari panjang ke hasil kali titik.** Hasil kali titik bisa ditulis dengan panjang saja: $4x^Ty=\lVert x+y\rVert^2-\lVert x-y\rVert^2$. Jadi kalau semua panjang terjaga, $(Qx)^T(Qy)=x^Ty$ juga. ¦ **Step 2: from lengths to dot products.** A dot product can be written with lengths only: $4x^Ty=\lVert x+y\rVert^2-\lVert x-y\rVert^2$. So if all lengths are preserved, $(Qx)^T(Qy)=x^Ty$ as well.
. **Langkah 3: baca isinya.** Ambil $x=e_i$ dan $y=e_j$, kolom ke-$i$ dan ke-$j$ dari $I$. Maka isi $(i,j)$ dari $Q^TQ$ adalah $e_i^Te_j$: 1 kalau $i=j$ dan 0 kalau tidak. $\blacksquare$ ¦ **Step 3: read the entries.** Take $x=e_i$ and $y=e_j$, columns $i$ and $j$ of $I$. Then the $(i,j)$ entry of $Q^TQ$ is $e_i^Te_j$: 1 if $i=j$ and 0 otherwise. $\blacksquare$
. **Batas berlakunya:** kalau $Q$ punya lebih banyak baris daripada kolom, $QQ^T\ne I$. Matriks itu proyeksi ke $C(Q)$. ¦ **Where it stops:** if $Q$ has more rows than columns, $QQ^T\ne I$. That matrix is the projection onto $C(Q)$.
}
. Matriks ortogonal adalah putaran dan cermin: gerakan yang tidak mengubah bentuk apa pun. Cermin yang tegak lurus pada vektor $u$ dengan panjang 1 adalah $H=I-2uu^T$. Ia mengurangkan dua kali bagian $x$ yang searah $u$, sehingga $x$ sampai di sisi yang lain. $H$ simetris **dan** ortogonal, jadi $H^2=I$: bercermin dua kali mengembalikan semuanya. ¦ Orthogonal matrices are rotations and reflections: movements that change no shape. The mirror perpendicular to a vector $u$ of length 1 is $H=I-2uu^T$. It subtracts twice the part of $x$ along $u$, so that $x$ ends up on the other side. $H$ is symmetric **and** orthogonal, so $H^2=I$: reflecting twice restores everything.
# Gram-Schmidt ¦ The Gram-Schmidt method
. Dari mana kita mendapat basis ortonormal? Ambil vektor-vektor dari basis yang biasa satu per satu. Dari setiap vektor baru kurangkan bagian-bagiannya yang searah dengan $q$ yang sudah ada. Yang tersisa tegak lurus pada semuanya, dan kita membaginya dengan panjangnya sendiri. ¦ Where do we get an orthonormal basis? Take the vectors of an ordinary basis one at a time. From each new vector subtract its parts along the $q$ found so far. What remains is perpendicular to all of them, and we divide it by its own length.
{= Buat basis ortonormal dari $a=(1,2,2)$ dan $b=(1,1,3)$, lalu tulis hasilnya sebagai $A=QR$. ¦ Make an orthonormal basis from $a=(1,2,2)$ and $b=(1,1,3)$, then write the result as $A=QR$.
. **Vektor pertama.** $\lVert a\rVert=3$, jadi $q_1=\frac13(1,2,2)$. ¦ **The first vector.** $\lVert a\rVert=3$, so $q_1=\frac13(1,2,2)$.
. **Vektor kedua.** Bagian $b$ yang searah $q_1$ besarnya $q_1^Tb=\frac{1+2+6}3=3$. Kurangkan: $B=b-3q_1=(0,-1,1)$. Panjangnya $\sqrt2$, jadi $q_2=\frac1{\sqrt2}(0,-1,1)$. ¦ **The second vector.** The part of $b$ along $q_1$ has size $q_1^Tb=\frac{1+2+6}3=3$. Subtract it: $B=b-3q_1=(0,-1,1)$. Its length is $\sqrt2$, so $q_2=\frac1{\sqrt2}(0,-1,1)$.
. **Baca mundur.** $a=3q_1$ dan $b=3q_1+\sqrt2\,q_2$. Kumpulkan takaran-takaran itu di matriks $R$: ¦ **Read it backwards.** $a=3q_1$ and $b=3q_1+\sqrt2\,q_2$. Collect those amounts in a matrix $R$:
= \begin{bmatrix}1&1\\2&1\\2&3\end{bmatrix}=\begin{bmatrix}\frac13&0\\[2pt]\frac23&-\frac1{\sqrt2}\\[2pt]\frac23&\frac1{\sqrt2}\end{bmatrix}\begin{bmatrix}3&3\\0&\sqrt2\end{bmatrix}
. $R$ segitiga atas, karena kolom ke-$k$ dari $A$ hanya membutuhkan $q_1$ sampai $q_k$. ¦ $R$ is upper triangular, because column $k$ of $A$ needs only $q_1$ to $q_k$.
}
{! Setiap $A$ dengan kolom-kolom yang bebas linear bisa ditulis sebagai $A=QR$ dengan $r_{kk}>0$, dan itu hanya dengan satu cara. ¦ Every $A$ with independent columns can be written as $A=QR$ with $r_{kk}>0$, and in only one way.
. **Asumsi:** kolom-kolom $A$ bebas linear, $Q$ punya kolom-kolom ortonormal, dan $R$ segitiga atas. ¦ **Assumption:** the columns of $A$ are independent, $Q$ has orthonormal columns, and $R$ is upper triangular.
. **Langkah 1: faktorisasinya ada.** Gram-Schmidt hanya bisa macet kalau ada sisa yang nol, karena kita tidak bisa membagi dengan panjang 0. Sisa ke-$k$ hanya nol kalau kolom ke-$k$ campuran dari kolom-kolom sebelumnya, dan itu dilarang oleh asumsinya. ¦ **Step 1: the factorisation exists.** Gram-Schmidt can only get stuck when a remainder is zero, because we cannot divide by a length 0. Remainder $k$ is zero only if column $k$ is a mixture of the earlier columns, which the assumption forbids.
. **Langkah 2: $R$ tunggal.** $A^TA=R^TQ^TQR=R^TR$. Baris pertama dari persamaan ini menentukan $r_{11}>0$, dan sesudah itu seluruh baris pertama $R$. Baris kedua menentukan $r_{22}>0$ dan sisanya, dan seterusnya. ¦ **Step 2: $R$ is unique.** $A^TA=R^TQ^TQR=R^TR$. The first row of this equation fixes $r_{11}>0$, and after that the whole first row of $R$. The second row fixes $r_{22}>0$ and the rest, and so on.
. **Langkah 3: $Q$ tunggal.** $Q=AR^{-1}$. $\blacksquare$ ¦ **Step 3: $Q$ is unique.** We have $Q=AR^{-1}$. $\blacksquare$
. **Batas berlakunya:** di komputer Gram-Schmidt yang biasa kehilangan ketegaklurusannya kalau kolom-kolomnya hampir sejajar, karena sisanya hanya terdiri dari galat pembulatan. Perangkat lunak yang baik memakai cermin-cermin $H$ di atas, yang disebut cermin Householder. ¦ **Where it stops:** on a computer ordinary Gram-Schmidt loses its perpendicularity when the columns are nearly parallel, because the remainder consists only of rounding error. Good software uses the mirrors $H$ above, called Householder reflections.
}
. Dengan $A=QR$ kuadrat terkecil menjadi $R\hat x=Q^Tb$. Itu hanya substitusi dari bawah ke atas, dan $A^TA$ tidak pernah dihitung. ¦ With $A=QR$ least squares becomes $R\hat x=Q^Tb$. That is only substitution from the bottom up, and $A^TA$ is never computed.
# Fungsi juga vektor ¦ Functions are vectors too
. Fungsi bisa dijumlahkan dan dikalikan dengan bilangan, jadi mereka membentuk [ruang vektor](#/math/lessons/la-nullspace). Yang masih kurang hanyalah sebuah hasil kali titik. Kita ambil jumlah hasil kali semua nilainya, yaitu sebuah integral: ¦ Functions can be added and multiplied by numbers, so they form a [vector space](#/math/lessons/la-nullspace). All that is missing is a dot product. We take the sum of the products of all their values, which is an integral:
= \langle f,g\rangle=\int_{-1}^1f(t)\,g(t)\,dt
. Dua fungsi disebut tegak lurus kalau integral ini nol. Semua yang di atas lalu tetap berlaku, karena buktinya hanya memakai sifat-sifat hasil kali titik. ¦ Two functions are called perpendicular if this integral is zero. Everything above then still holds, because the proofs use only the properties of a dot product.
{= Pakai Gram-Schmidt pada $1$, $t$ dan $t^2$ di selang $[-1,1]$. Lalu cari garis yang paling dekat dengan $e^t$. ¦ Apply Gram-Schmidt to $1$, $t$ and $t^2$ on the interval $[-1,1]$. Then find the line closest to $e^t$.
. **Basisnya.** $1$ dan $t$ sudah saling tegak lurus. Untuk yang ketiga, $\langle t^2,1\rangle=\frac23$ dan $\langle1,1\rangle=2$, jadi kita kurangkan $\frac{2/3}2=\frac13$ dan mendapat $t^2-\frac13$. Fungsi-fungsi ini disebut polinom Legendre (sampai sebuah faktor). ¦ **The basis.** $1$ and $t$ are already perpendicular. For the third, $\langle t^2,1\rangle=\frac23$ and $\langle1,1\rangle=2$, so we subtract $\frac{2/3}2=\frac13$ and get $t^2-\frac13$. These functions are called the Legendre polynomials (up to a factor).
. **Garis terbaik.** Proyeksikan $e^t$ ke $1$ dan $t$ satu per satu: ¦ **The best line.** Project $e^t$ onto $1$ and $t$ one at a time:
= \frac{\langle e^t,1\rangle}2+\frac{\langle e^t,t\rangle}{2/3}\,t=\sinh1+\frac3e\,t=1.175+1.104\,t
. **Bandingkan dengan [Taylor](#/math/lessons/ka-aproksimasi).** Garis Taylor adalah $1+t$. Ia terbaik di **satu titik**, $t=0$. Proyeksinya terbaik di **seluruh selang**. ¦ **Compare with [Taylor](#/math/lessons/ka-aproksimasi).** The Taylor line is $1+t$. It is best at **one point**, $t=0$. The projection is best over the **whole interval**.
}
# Ringkasan ¦ Summary
| Hal ¦ Item | Artinya ¦ Meaning |
| $Q^TQ=I$ | Kolom-kolomnya ortonormal ¦ The columns are orthonormal |
| $Q^{-1}=Q^T$ | Hanya kalau $Q$ persegi ¦ Only if $Q$ is square |
| $\lVert Qx\rVert=\lVert x\rVert$ | Panjang tidak berubah ¦ Lengths do not change |
| $A=QR$ | $Q$ ortonormal, $R$ segitiga atas ¦ $Q$ orthonormal, $R$ upper triangular |
| $H=I-2uu^T$ | Cermin yang tegak lurus pada $u$ ¦ The mirror perpendicular to $u$ |
# Tantangan ¦ Challenges
{ Olimpiade: sebuah matriks $H$ berukuran $n\times n$ hanya berisi bilangan $1$ dan $-1$, dan semua barisnya saling tegak lurus. Kita memilih $a$ baris dan $b$ kolom, yang tidak harus bersebelahan, dan ternyata di semua $ab$ tempat perpotongannya ada bilangan $1$. Buktikan bahwa $ab\le n$. ¦ Olympiad: an $n\times n$ matrix $H$ contains only the numbers $1$ and $-1$, and all its rows are perpendicular to each other. We choose $a$ rows and $b$ columns, which need not be adjacent, and it turns out that all $ab$ places where they cross contain a $1$. Prove that $ab\le n$.
. Sumber: [Putnam 2005 A4](https://www.math.utoronto.ca/barbeau/putnamla.pdf), ditulis dengan kata-kata kita sendiri. ¦ Source: [Putnam 2005 A4](https://www.math.utoronto.ca/barbeau/putnamla.pdf), written in our own words.
. **Langkah 1: jumlahkan $a$ baris itu**, dan sebut hasilnya $v$. Panjang kuadrat setiap baris adalah $n$, karena ia berisi $n$ bilangan yang kuadratnya 1. Baris-barisnya saling tegak lurus, jadi menurut Pythagoras $\lVert v\rVert^2=an$. ¦ **Step 1: add those $a$ rows**, and call the result $v$. The squared length of each row is $n$, because it holds $n$ numbers with square 1. The rows are perpendicular, so by Pythagoras $\lVert v\rVert^2=an$.
. **Langkah 2: lihat $b$ kolom itu.** Di sana setiap isi $v$ adalah jumlah $a$ bilangan 1, jadi $a$. Maka $\lVert v\rVert^2\ge b\,a^2$. ¦ **Step 2: look at those $b$ columns.** There each entry of $v$ is a sum of $a$ ones, so $a$. Hence $\lVert v\rVert^2\ge b\,a^2$.
. **Langkah 3: gabungkan.** $a^2b\le an$, jadi $ab\le n$. $\blacksquare$ ¦ **Step 3: combine.** $a^2b\le an$, so $ab\le n$. $\blacksquare$
. Matriks seperti ini disebut matriks Hadamard. Ia dipakai untuk memisahkan pengguna di jaringan telepon CDMA, dan sebagai [gerbang Hadamard](#/quantum/lessons/qs-gerbang) di komputer kuantum. ¦ Such matrices are called Hadamard matrices. They are used to separate the users in CDMA telephone networks, and as the [Hadamard gate](#/quantum/lessons/qs-gerbang) in quantum computers.
}
{ Olimpiade: $Q$ adalah matriks ortogonal real $n\times n$, dan $u$ vektor kolom dengan panjang 1. Bentuk cermin $H=I-2uu^T$. Diketahui bahwa bilangan 1 **bukan** nilai eigen $Q$: tidak ada $x\ne0$ dengan $Qx=x$. Buktikan bahwa 1 adalah nilai eigen $HQ$: ada $x\ne0$ dengan $HQx=x$. ¦ Olympiad: $Q$ is a real orthogonal $n\times n$ matrix, and $u$ a column vector of length 1. Form the mirror $H=I-2uu^T$. It is given that the number 1 is **not** an eigenvalue of $Q$: there is no $x\ne0$ with $Qx=x$. Prove that 1 is an eigenvalue of $HQ$: there is an $x\ne0$ with $HQx=x$.
. Sumber: [Putnam 2019 B3](https://kskedlaya.org/putnam-archive/2019.pdf), ditulis dengan kata-kata kita sendiri. ¦ Source: [Putnam 2019 B3](https://kskedlaya.org/putnam-archive/2019.pdf), written in our own words.
. **Langkah 1: ubah syaratnya.** Kalikan $HQx=x$ dengan $H$. Karena $H^2=I$, syaratnya menjadi $Qx=Hx=x-2(u^Tx)u$. Jadi $(I-Q)x$ harus kelipatan dari $u$. ¦ **Step 1: rewrite the condition.** Multiply $HQx=x$ by $H$. As $H^2=I$, the condition becomes $Qx=Hx=x-2(u^Tx)u$. So $(I-Q)x$ must be a multiple of $u$.
. **Langkah 2: pilih $x$.** Tidak ada $x\ne0$ dengan $(I-Q)x=0$, jadi $I-Q$ punya invers. Ambil $x=(I-Q)^{-1}u$. Ia bukan nol, dan $Qx=x-u$. ¦ **Step 2: choose $x$.** There is no $x\ne0$ with $(I-Q)x=0$, so $I-Q$ has an inverse. Take $x=(I-Q)^{-1}u$. It is not zero, and $Qx=x-u$.
. **Langkah 3: periksa kelipatannya.** Yang masih harus ditunjukkan adalah $2u^Tx=1$. $Q$ menjaga panjang, jadi $\lVert x\rVert^2=\lVert x-u\rVert^2=\lVert x\rVert^2-2u^Tx+1$, dan itu tepat yang kita butuhkan. $\blacksquare$ ¦ **Step 3: check the multiple.** It remains to show $2u^Tx=1$. $Q$ preserves length, so $\lVert x\rVert^2=\lVert x-u\rVert^2=\lVert x\rVert^2-2u^Tx+1$, and that is exactly what we need. $\blacksquare$
}
{ **Merancang sebuah cermin.** Cari cermin yang mengirim $a=(3,4)$ ke $(5,0)$. Mengapa sebuah program komputer lebih suka mengirimnya ke $(-5,0)$? ¦ **Designing a mirror.** Find the mirror that sends $a=(3,4)$ to $(5,0)$. Why would a computer program rather send it to $(-5,0)$?
. **Cari $u$.** Cermin menggeser setiap titik searah $u$. Di sini geserannya $a-(5,0)=(-2,4)$, jadi $u=\frac{1}{\sqrt5}(-1,2)$: ¦ **Find $u$.** A mirror moves every point along $u$. Here the displacement is $a-(5,0)=(-2,4)$, so $u=\frac{1}{\sqrt5}(-1,2)$:
= H=I-\tfrac25\begin{bmatrix}1&-2\\-2&4\end{bmatrix}=\begin{bmatrix}0.6&0.8\\0.8&-0.6\end{bmatrix},\qquad H\begin{bmatrix}3\\4\end{bmatrix}=\begin{bmatrix}5\\0\end{bmatrix}
. **Pembulatannya.** Kalau $a$ hampir searah dengan sumbu, $a_1-\lVert a\rVert$ mengurangkan dua bilangan yang hampir sama, dan hampir semua angka pentingnya hilang. Dengan $a_1+\lVert a\rVert$, yaitu cermin yang ke arah sebaliknya, tidak ada yang dikurangkan. ¦ **The rounding.** If $a$ nearly lies along the axis, $a_1-\lVert a\rVert$ subtracts two almost equal numbers, and almost all significant digits are lost. With $a_1+\lVert a\rVert$, the mirror to the opposite side, nothing is subtracted.
}
? $Q$ matriks ortogonal $4\times4$. Berapa $\lVert Qx\rVert$ untuk $x=(1,1,1,1)$? ¦ $Q$ is a $4\times4$ orthogonal matrix. What is $\lVert Qx\rVert$ for $x=(1,1,1,1)$?
+ 2
- 4
- 1
- Itu bergantung pada $Q$ ¦ It depends on $Q$
^ Matriks ortogonal menjaga panjang, dan $\lVert x\rVert=\sqrt4$. ¦ Orthogonal matrices preserve length, and $\lVert x\rVert=\sqrt4$.
? $Q$ berukuran $5\times2$ dengan kolom-kolom ortonormal. Apa $QQ^T$? ¦ $Q$ is $5\times2$ with orthonormal columns. What is $QQ^T$?
+ Sebuah proyeksi dengan rank 2 ¦ A projection of rank 2
- $I_5$
- $I_2$
- Matriks nol ¦ The zero matrix
^ $Q^TQ=I_2$, tetapi $QQ^T$ berukuran $5\times5$ dan rank-nya hanya 2. ¦ $Q^TQ=I_2$, but $QQ^T$ is $5\times5$ and has rank only 2.
? Kolom-kolom $A$ sudah saling tegak lurus, dengan panjang 2 dan 3. Apa $R$? ¦ The columns of $A$ are already perpendicular, with lengths 2 and 3. What is $R$?
+ $\begin{bmatrix}2&0\\0&3\end{bmatrix}$
- $I$
- $\begin{bmatrix}2&3\\0&1\end{bmatrix}$
- $\begin{bmatrix}4&0\\0&9\end{bmatrix}$
^ Di diagonal $R$ ada panjang sisanya, dan di atasnya $q_1^Tb=0$. ¦ The diagonal of $R$ holds the lengths of the remainders, and above it is $q_1^Tb=0$.
? Dua cermin di bidang dipakai berturut-turut. Apa hasilnya? ¦ Two mirrors in the plane are applied one after the other. What is the result?
+ Sebuah putaran ¦ A rotation
- Sebuah cermin ¦ A mirror
- Sebuah proyeksi ¦ A projection
- Selalu $I$ ¦ Always $I$
^ Arah putar dibalik dua kali, jadi kembali seperti semula. Sudut putarnya dua kali sudut antara kedua cermin. ¦ The orientation is flipped twice, so it is restored. The angle of rotation is twice the angle between the mirrors.
? Di Gram-Schmidt vektor yang ketiga meninggalkan sisa nol. Apa artinya? ¦ In Gram-Schmidt the third vector leaves a remainder of zero. What does it mean?
+ Ia campuran dari dua vektor pertama ¦ It is a mixture of the first two vectors
- Ia tegak lurus pada keduanya ¦ It is perpendicular to both
- Ia pasti vektor nol ¦ It must be the zero vector
- Pasti ada yang salah dihitung ¦ There must be an arithmetic error
^ Seluruh vektornya sudah dikurangkan sebagai bagian yang searah $q_1$ dan $q_2$. Vektor nol hanya salah satu kemungkinannya. ¦ The whole vector was subtracted as parts along $q_1$ and $q_2$. The zero vector is only one possibility.
? Mengapa $\int_{-1}^1t\cdot1\,dt=0$ berguna? ¦ Why is $\int_{-1}^1t\cdot1\,dt=0$ useful?
+ Koefisien $1$ dan $t$ bisa dihitung sendiri-sendiri ¦ The coefficients of $1$ and $t$ can be computed separately
- Koefisien $t$ selalu nol ¦ The coefficient of $t$ is always zero
- $1$ dan $t$ tidak bebas linear ¦ $1$ and $t$ are not independent
- Setiap integral dari $-1$ ke $1$ nol ¦ Every integral from $-1$ to $1$ is zero
^ Kedua fungsi itu saling tegak lurus, jadi $A^TA$ diagonal dan setiap persamaan hanya berisi satu koefisien. ¦ The two functions are perpendicular, so $A^TA$ is diagonal and each equation contains only one coefficient.
`),

lesson('la-determinan', 'la-ortogonal', 'Determinan ¦ Determinants', 'Bab ini menjelaskan bagaimana tiga sifat sederhana menentukan satu bilangan, determinan, yang mengukur volume dan mengatakan apakah sebuah matriks punya invers. ¦ This chapter explains how three simple properties fix a single number, the determinant, which measures volume and tells whether a matrix has an inverse.', String.raw`
. Dua vektor di bidang membentuk sebuah jajar genjang, dan tiga vektor di ruang membentuk sebuah kotak miring. Berapa luas atau volumenya? Kalau hasilnya nol, vektor-vektornya terletak di satu garis atau satu bidang, jadi tidak bebas linear. Determinan adalah volume itu, dengan sebuah tanda. ¦ Two vectors in the plane form a parallelogram, and three vectors in space form a slanted box. What is its area or volume? If the result is zero, the vectors lie in one line or one plane, so they are not independent. The determinant is that volume, with a sign.
. Determinan punya sebuah rumus besar dengan $n!=n(n-1)\cdots2\cdot1$ suku. Untuk $n=20$ itu $2.4\times10^{18}$ suku. Karena itu kita tidak mulai dari rumus itu, tetapi dari sifat-sifat yang seharusnya dimiliki sebuah volume. ¦ The determinant has a big formula with $n!=n(n-1)\cdots2\cdot1$ terms. For $n=20$ that is $2.4\times10^{18}$ terms. So we do not start from that formula, but from the properties a volume ought to have.
# Tiga sifat ¦ Three properties
: Determinan ¦ Determinant :: bilangan $\det A$ yang diberikan pada setiap matriks persegi $A$, dan yang memenuhi ketiga sifat berikut. ¦ the number $\det A$ given to every square matrix $A$, satisfying the following three properties.
* **(1)** $\det I=1$. Volume kubus satuan 1. ¦ **(1)** $\det I=1$. The unit cube has volume 1.
* **(2)** Menukar dua baris membalik tandanya. Tanda itu mencatat orientasinya, seperti tangan kanan dan tangan kiri. ¦ **(2)** Swapping two rows reverses the sign. That sign records the orientation, like a right hand and a left hand.
* **(3)** Determinan linear di setiap baris, selama baris-baris yang lain tidak diubah. Kalau satu sisi kotaknya digandakan, volumenya juga digandakan. ¦ **(3)** The determinant is linear in each row, as long as the other rows are not changed. If one edge of the box is doubled, so is its volume.
{! Ketiga sifat itu menentukan $\det$ sepenuhnya, dan nilainya $\pm$ hasil kali semua pivot. ¦ These three properties determine $\det$ completely, and its value is $\pm$ the product of all pivots.
. **Asumsi:** ada sebuah fungsi dengan ketiga sifat itu. Rumus besar di bawah punya ketiganya, jadi fungsi itu memang ada. ¦ **Assumption:** there is a function with these three properties. The big formula below has all three, so the function does exist.
. **Langkah 1: dua baris yang sama memberi 0.** Tukar kedua baris itu. Matriksnya tidak berubah, tetapi menurut (2) tandanya berbalik. Jadi $\det=-\det$, dan itu hanya mungkin kalau $\det=0$. ¦ **Step 1: two equal rows give 0.** Swap those two rows. The matrix does not change, but by (2) the sign reverses. So $\det=-\det$, which is only possible if $\det=0$.
. **Langkah 2: eliminasi tidak mengubah determinan.** Kurangkan $c$ kali baris $i$ dari baris $j$. Menurut (3) determinannya berubah sebesar $-c$ kali determinan dari matriks dengan dua baris yang sama, jadi sebesar 0. ¦ **Step 2: elimination does not change the determinant.** Subtract $c$ times row $i$ from row $j$. By (3) the determinant changes by $-c$ times the determinant of a matrix with two equal rows, so by 0.
. **Langkah 3: sampai ke bentuk segitiga.** Ubah $A$ menjadi $U$ dengan [eliminasi](#/math/lessons/la-eliminasi) dan $k$ kali menukar baris. Kalau ada pivot yang hilang, ada baris nol, dan (3) dengan faktor 0 memberi $\det=0$. ¦ **Step 3: down to triangular form.** Turn $A$ into $U$ by [elimination](#/math/lessons/la-eliminasi) with $k$ row swaps. If a pivot is missing there is a zero row, and (3) with factor 0 gives $\det=0$.
. **Langkah 4: sampai ke $I$.** Kalau semua pivot $d_1,\dots,d_n$ ada, eliminasi ke atas membuat matriksnya diagonal, dan (3) mengeluarkan pivotnya satu per satu: ¦ **Step 4: down to $I$.** If all pivots $d_1,\dots,d_n$ are there, eliminating upwards makes the matrix diagonal, and (3) takes the pivots out one by one:
= \det A=(-1)^k\,d_1d_2\cdots d_n\det I=(-1)^k\,d_1d_2\cdots d_n\quad\blacksquare
. **Artinya.** $\det A=0$ tepat kalau $A$ singular, jadi tepat kalau $A$ tidak punya invers. ¦ **What it means.** $\det A=0$ exactly when $A$ is singular, so exactly when $A$ has no inverse.
. **Batas berlakunya:** determinan hanya ada untuk matriks persegi. Determinan yang kecil **bukan** tanda bahwa matriksnya hampir singular: $\det(0.1\,I_{20})=10^{-20}$, padahal matriks itu mudah dibalik. ¦ **Where it stops:** determinants exist only for square matrices. A small determinant is **not** a sign that the matrix is almost singular: $\det(0.1\,I_{20})=10^{-20}$, although that matrix is easy to invert.
}
{! $\det(AB)=\det A\,\det B$, dan $\det A^T=\det A$. ¦ $\det(AB)=\det A\,\det B$, and $\det A^T=\det A$.
. **Asumsi:** $A$ dan $B$ persegi dengan ukuran yang sama. ¦ **Assumption:** $A$ and $B$ are square and of equal size.
. **Langkah 1: kalau $B$ singular**, $AB$ juga singular, dan pernyataannya berbunyi $0=0$. ¦ **Step 1: if $B$ is singular**, so is $AB$, and the statement reads $0=0$.
. **Langkah 2: kalau tidak**, lihat fungsi $D(A)=\frac{\det(AB)}{\det B}$ dan periksa ketiga sifatnya. $D(I)=1$. Menukar dua baris $A$ menukar dua baris $AB$. Setiap baris $AB$ adalah baris $A$ yang dikalikan $B$, jadi $D$ linear di setiap baris $A$. Hanya ada satu fungsi dengan ketiga sifat itu, jadi $D=\det$. $\blacksquare$ ¦ **Step 2: if not**, look at the function $D(A)=\frac{\det(AB)}{\det B}$ and check the three properties. $D(I)=1$. Swapping two rows of $A$ swaps two rows of $AB$. Each row of $AB$ is a row of $A$ multiplied by $B$, so $D$ is linear in each row of $A$. There is only one function with these three properties, so $D=\det$. $\blacksquare$
. **Langkah 3: transposnya.** [$PA=LU$](#/math/lessons/la-lu) memberi $A^TP^T=U^TL^T$. Matriks segitiga dan transposnya punya diagonal yang sama, jadi determinan yang sama. Karena $PP^T=I$, $\det P=\det P^T=\pm1$. Jadi $\det A^T=\det A$. $\blacksquare$ ¦ **Step 3: the transpose.** [$PA=LU$](#/math/lessons/la-lu) gives $A^TP^T=U^TL^T$. A triangular matrix and its transpose have the same diagonal, so the same determinant. As $PP^T=I$, $\det P=\det P^T=\pm1$. So $\det A^T=\det A$. $\blacksquare$
. **Artinya.** Semua aturan untuk baris juga berlaku untuk kolom. ¦ **What it means.** All rules for rows also hold for columns.
. **Batas berlakunya:** untuk $\det(A+B)$ tidak ada rumus yang sederhana. ¦ **Where it stops:** there is no simple formula for $\det(A+B)$.
}
# Menghitungnya ¦ Computing it
. Dari sifat (3) setiap baris bisa dipecah menjadi isi-isinya satu per satu. Yang tidak nol hanya suku-suku yang mengambil satu isi dari setiap baris dan setiap kolom. Itulah rumus besarnya. Kalau suku-suku itu dikelompokkan menurut isi baris $i$, didapat rumus **kofaktor**: ¦ By property (3) each row can be split into its single entries. Only those terms are nonzero that take one entry from each row and each column. That is the big formula. Grouping these terms by the entries of row $i$ gives the **cofactor** formula:
= \det A=\sum\pm\,a_{1\alpha}a_{2\beta}\cdots a_{n\omega}=a_{i1}C_{i1}+\dots+a_{in}C_{in}
. Jumlahnya meliputi semua urutan $(\alpha,\beta,\dots,\omega)$ dari kolom $1$ sampai $n$. Tandanya $+$ kalau urutan itu dicapai dengan banyak penukaran yang genap, dan $-$ kalau ganjil. $C_{ij}=(-1)^{i+j}\det M_{ij}$, dengan $M_{ij}$ matriks $A$ tanpa baris $i$ dan kolom $j$. Untuk $2\times2$ hasilnya $ad-bc$. ¦ The sum runs over all orders $(\alpha,\beta,\dots,\omega)$ of the columns $1$ to $n$. The sign is $+$ if the order is reached by an even number of swaps, and $-$ if odd. $C_{ij}=(-1)^{i+j}\det M_{ij}$, with $M_{ij}$ the matrix $A$ without row $i$ and column $j$. For $2\times2$ the result is $ad-bc$.
. Kofaktor berguna kalau ada baris yang hampir kosong. Selain itu lebih baik memakai eliminasi dan mengalikan pivotnya. ¦ Cofactors are useful when some row is almost empty. Otherwise it is better to use elimination and multiply the pivots.
{= Cari determinan $K_n$ (2 di diagonal dan $-1$ tepat di sampingnya), dan determinan $T_n$, matriks yang sama tetapi dengan $+1$ di samping diagonal. ¦ Find the determinant of $K_n$ (2 on the diagonal and $-1$ right beside it), and of $T_n$, the same matrix but with $+1$ beside the diagonal.
. **Kembangkan di baris pertama.** Hanya dua isinya yang tidak nol, dan hasilnya $D_n=2D_{n-1}-(-1)(-1)D_{n-2}$. ¦ **Expand along the first row.** Only two of its entries are nonzero, and the result is $D_n=2D_{n-1}-(-1)(-1)D_{n-2}$.
. **Selesaikan.** $D_1=2$ dan $D_2=3$, lalu $D_3=2\cdot3-2=4$. Jadi $D_n=n+1$. Itu sama dengan hasil kali pivot-pivotnya, $\frac21\cdot\frac32\cdots\frac{n+1}n$. ¦ **Solve.** $D_1=2$ and $D_2=3$, then $D_3=2\cdot3-2=4$. So $D_n=n+1$. That equals the product of the pivots, $\frac21\cdot\frac32\cdots\frac{n+1}n$.
. **Untuk $T_n$** yang muncul $1\cdot1$, dan itu sama dengan $(-1)(-1)$. Jadi determinannya juga $n+1$. ¦ **For $T_n$** the product that appears is $1\cdot1$, which equals $(-1)(-1)$. So its determinant is $n+1$ as well.
}
{= Cari luas segitiga dengan titik sudut $(1,1)$, $(4,2)$ dan $(2,6)$, dan luas elips $\frac{x^2}{a^2}+\frac{y^2}{b^2}\le1$. ¦ Find the area of the triangle with corners $(1,1)$, $(4,2)$ and $(2,6)$, and the area of the ellipse $\frac{x^2}{a^2}+\frac{y^2}{b^2}\le1$.
. **Segitiganya.** Dari $(1,1)$ sisi-sisinya $(3,1)$ dan $(1,5)$. Luasnya separuh jajar genjangnya: ¦ **The triangle.** From $(1,1)$ its edges are $(3,1)$ and $(1,5)$. Its area is half the parallelogram:
= \tfrac12\left|\det\begin{bmatrix}3&1\\1&5\end{bmatrix}\right|=\tfrac12(15-1)=7
. **Elipsnya.** Ia didapat dari lingkaran satuan dengan mengalikan setiap titik dengan matriks diagonal yang berisi $a$ dan $b$. Setiap daerah kecil membesar dengan faktor $\lvert\det\rvert=ab$, jadi luasnya $\pi ab$. Faktor yang sama muncul di [integral ganda](#/math/lessons/mv-lipat) sebagai Jacobian. ¦ **The ellipse.** It comes from the unit disc by multiplying every point by the diagonal matrix with $a$ and $b$. Every small region grows by the factor $\lvert\det\rvert=ab$, so its area is $\pi ab$. The same factor appears in [double integrals](#/math/lessons/mv-lipat) as the Jacobian.
}
. **Aturan Cramer** memberi rumus untuk penyelesaian $Ax=b$: $x_j=\frac{\det B_j}{\det A}$, dengan $B_j$ matriks $A$ yang kolom ke-$j$-nya diganti dengan $b$. Ini berguna untuk menurunkan rumus, misalnya [fungsi alih](#/circuits/lessons/bode) sebuah rangkaian. Untuk menghitung angka ia terlalu lambat. ¦ **Cramer’s rule** gives a formula for the solution of $Ax=b$: $x_j=\frac{\det B_j}{\det A}$, with $B_j$ the matrix $A$ with column $j$ replaced by $b$. This is useful for deriving formulas, such as the [transfer function](#/circuits/lessons/bode) of a circuit. For computing numbers it is too slow.
# Ringkasan ¦ Summary
| Sifat ¦ Property | Rumus ¦ Formula |
| Hasil kali pivot ¦ Product of pivots | $\det A=(-1)^kd_1\cdots d_n$ |
| Singular ¦ Singular case | $\det A=0$ |
| Perkalian ¦ Products | $\det(AB)=\det A\det B$ |
| Transpos dan invers ¦ Transpose and inverse | $\det A^T=\det A$, $\det A^{-1}=\frac1{\det A}$ |
| Volume ¦ Volume factor | Setiap daerah membesar dengan faktor $\lvert\det A\rvert$ ¦ Every region grows by the factor $\lvert\det A\rvert$ |
# Tantangan ¦ Challenges
{ Olimpiade: dua pemain, A dan B, bergantian mengisi sebuah papan $2008\times2008$ yang mula-mula kosong. Pada gilirannya setiap pemain memilih satu petak yang masih kosong dan menulis sebuah bilangan real di sana. A mulai. Setelah semua petak terisi, papan itu dibaca sebagai matriks. A menang kalau determinannya bukan nol, dan B menang kalau determinannya nol. Pemain mana yang punya strategi yang pasti menang? ¦ Olympiad: two players, A and B, take turns filling a $2008\times2008$ board that is empty at first. On each turn a player chooses one empty cell and writes a real number in it. A starts. When all cells are full, the board is read as a matrix. A wins if its determinant is nonzero, and B wins if it is zero. Which player has a strategy that always wins?
. Sumber: [Putnam 2008 A2](https://www.math.utoronto.ca/barbeau/putnamla.pdf), ditulis dengan kata-kata kita sendiri. ¦ Source: [Putnam 2008 A2](https://www.math.utoronto.ca/barbeau/putnamla.pdf), written in our own words.
. **Strategi untuk B.** Pasangkan baris 1 dengan baris 2, baris 3 dengan baris 4, dan seterusnya. Kalau A menulis $x$ di sebuah petak, B menulis $x$ juga di petak pasangannya: kolom yang sama, di baris pasangannya. ¦ **A strategy for B.** Pair row 1 with row 2, row 3 with row 4, and so on. When A writes $x$ in a cell, B writes $x$ as well in its partner cell: the same column, in the partner row.
. **Mengapa selalu bisa.** Setelah setiap giliran B petak-petaknya terisi berpasangan. Jadi kalau A memilih petak yang kosong, pasangannya juga masih kosong. ¦ **Why it is always possible.** After each turn of B the cells are filled in pairs. So if A picks an empty cell, its partner is still empty too.
. **Hasilnya.** Di akhir baris 1 dan baris 2 sama, jadi determinannya 0 dan B menang. $\blacksquare$ Yang dibutuhkan hanya banyak baris yang genap. ¦ **The result.** At the end rows 1 and 2 are equal, so the determinant is 0 and B wins. $\blacksquare$ All that is needed is an even number of rows.
}
{ Olimpiade: untuk setiap bilangan bulat $n\ge1$ sebuah matriks $n\times n$ punya isi $\frac{1}{\min(i,j)}$ di baris $i$ dan kolom $j$. Cari determinannya sebagai fungsi dari $n$. ¦ Olympiad: for each integer $n\ge1$ an $n\times n$ matrix has the entry $\frac{1}{\min(i,j)}$ in row $i$ and column $j$. Find its determinant as a function of $n$.
. Sumber: [Putnam 2014 A2](https://kskedlaya.org/putnam-archive/2014.pdf), ditulis dengan kata-kata kita sendiri. ¦ Source: [Putnam 2014 A2](https://kskedlaya.org/putnam-archive/2014.pdf), written in our own words.
. **Langkah 1: kurangkan baris-baris yang berurutan.** Dari setiap baris kurangkan baris di atasnya, mulai dari bawah. Baris $i$ dan $i-1$ sama di kolom $1$ sampai $i-1$, karena di sana yang terkecil adalah $j$. Mulai kolom $i$ selisihnya $\frac1i-\frac1{i-1}$. ¦ **Step 1: subtract consecutive rows.** From each row subtract the row above it, starting at the bottom. Rows $i$ and $i-1$ agree in columns $1$ to $i-1$, because there the minimum is $j$. From column $i$ on their difference is $\frac1i-\frac1{i-1}$.
. **Langkah 2: kalikan diagonalnya.** Matriksnya sekarang segitiga atas, dan determinannya tidak berubah: ¦ **Step 2: multiply the diagonal.** The matrix is now upper triangular, and its determinant has not changed:
= \det=1\cdot\prod_{i=2}^n\left(\frac1i-\frac1{i-1}\right)=\prod_{i=2}^n\frac{-1}{i(i-1)}=\frac{(-1)^{n-1}}{n!\,(n-1)!}
}
{ Olimpiade: himpunan $\{1,\dots,n\}$ punya $m=2^n-1$ himpunan bagian yang tidak kosong. Beri mereka nomor $S_1,\dots,S_m$ dalam urutan apa pun. Bentuk matriks $m\times m$ yang isinya di baris $i$ dan kolom $j$ adalah 0 kalau $S_i\cap S_j$ kosong, dan 1 kalau tidak kosong. Cari determinannya. ¦ Olympiad: the set $\{1,\dots,n\}$ has $m=2^n-1$ nonempty subsets. Number them $S_1,\dots,S_m$ in any order. Form the $m\times m$ matrix whose entry in row $i$ and column $j$ is 0 if $S_i\cap S_j$ is empty, and 1 if it is not. Find its determinant.
. Sumber: [Putnam 2018 A2](https://kskedlaya.org/putnam-archive/2018s.pdf), ditulis dengan kata-kata kita sendiri. ¦ Source: [Putnam 2018 A2](https://kskedlaya.org/putnam-archive/2018s.pdf), written in our own words.
. **Langkah 1: matriks yang lebih mudah.** Sertakan dulu himpunan kosong, dan pakai matriks $Z_n$ berukuran $2^n$ dengan 1 kalau kedua himpunan **tidak** beririsan, dan 0 kalau beririsan. Taruh dulu semua himpunan tanpa anggota $n$, lalu yang dengan $n$. Dua himpunan yang keduanya memuat $n$ pasti beririsan, jadi ¦ **Step 1: an easier matrix.** First include the empty set, and use the matrix $Z_n$ of size $2^n$ with 1 if the two sets are **disjoint**, and 0 if they intersect. Put all sets without the member $n$ first, then those with $n$. Two sets that both contain $n$ certainly intersect, so
= Z_n=\begin{bmatrix}Z_{n-1}&Z_{n-1}\\Z_{n-1}&0\end{bmatrix},\qquad Z_0=[1]
. **Langkah 2: determinannya.** Kurangkan baris-baris atas dari baris-baris bawah. Yang tersisa segitiga dengan $Z_{n-1}$ dan $-Z_{n-1}$ di diagonalnya. Jadi $\det Z_n=\pm(\det Z_{n-1})^2$, dan maka $\det Z_n=\pm1$ untuk semua $n$. ¦ **Step 2: its determinant.** Subtract the upper rows from the lower ones. What remains is triangular with $Z_{n-1}$ and $-Z_{n-1}$ on its diagonal. So $\det Z_n=\pm(\det Z_{n-1})^2$, and hence $\det Z_n=\pm1$ for all $n$.
. **Langkah 3: kembali ke matriks yang ditanyakan.** Sebut matriks itu $M$. Baris himpunan kosong di $Z_n$ semuanya 1. Kurangkan baris itu dari semua baris yang lain. Isi 1 lalu menjadi 0 dan isi 0 menjadi $-1$, jadi didapat $-M$, dan kolom himpunan kosong menjadi 0 kecuali di barisnya sendiri. Maka $\det Z_n=\det(-M)=\pm\det M$, dan $\det M=\pm1$. $\blacksquare$ ¦ **Step 3: back to the matrix in question.** Call that matrix $M$. The row of the empty set in $Z_n$ is all ones. Subtract that row from all the others. Entries 1 become 0 and entries 0 become $-1$, which gives $-M$, and the column of the empty set becomes 0 except in its own row. So $\det Z_n=\det(-M)=\pm\det M$, and $\det M=\pm1$. $\blacksquare$
. **Tandanya.** Untuk $n=1$ matriksnya $[1]$, jadi $+1$. Menghitung tanda di kedua langkah itu memberi $-1$ untuk semua $n\ge2$. Mengganti urutan himpunannya menukar baris dan kolom sekaligus, jadi tandanya tidak bergantung pada penomorannya. ¦ **The sign.** For $n=1$ the matrix is $[1]$, so $+1$. Keeping track of the signs in both steps gives $-1$ for all $n\ge2$. Changing the order of the sets swaps rows and columns together, so the sign does not depend on the numbering.
}
? $A$ berukuran $3\times3$ dan $\det A=5$. Berapa $\det(2A)$? ¦ $A$ is $3\times3$ and $\det A=5$. What is $\det(2A)$?
+ 40
- 10
- 30
- 5
^ Ketiga barisnya digandakan, jadi faktornya $2^3$, dan $2^3\cdot5=40$. ¦ All three rows are doubled, so the factor is $2^3$, and $2^3\cdot5=40$.
? $\det A=4$. Berapa $\det(A^{-1})$? ¦ $\det A=4$. What is $\det(A^{-1})$?
+ $\frac14$
- $-4$
- $4$
- $\frac1{16}$
^ $\det A\,\det A^{-1}=\det I=1$.
? $Q$ matriks ortogonal. Berapa $\det Q$? ¦ $Q$ is an orthogonal matrix. What is $\det Q$?
+ $1$ atau $-1$ ¦ $1$ or $-1$
- Selalu 1 ¦ Always 1
- Selalu 0 ¦ Always 0
- Bilangan real apa pun ¦ Any real number
^ $\det(Q^TQ)=(\det Q)^2=1$. Putaran punya 1, dan cermin punya $-1$. ¦ $\det(Q^TQ)=(\det Q)^2=1$. Rotations have 1, and reflections have $-1$.
? Baris 3 dari sebuah matriks $3\times3$ adalah baris 1 ditambah baris 2. Berapa determinannya? ¦ Row 3 of a $3\times3$ matrix is row 1 plus row 2. What is its determinant?
+ 0
- 1
- Jumlah dua determinan yang bukan nol ¦ A sum of two nonzero determinants
- Itu tidak bisa ditentukan ¦ It cannot be determined
^ Eliminasi mengubah baris 3 menjadi baris nol. ¦ Elimination turns row 3 into a zero row.
? $A$ matriks antisimetris $5\times5$, jadi $A^T=-A$. Berapa $\det A$? ¦ $A$ is a $5\times5$ antisymmetric matrix, so $A^T=-A$. What is $\det A$?
+ 0
- 1
- $-1$
- Selalu positif ¦ Always positive
^ $\det A=\det A^T=(-1)^5\det A$, jadi $\det A=0$. Untuk ukuran yang genap determinannya tidak harus nol. ¦ $\det A=\det A^T=(-1)^5\det A$, so $\det A=0$. For even sizes the determinant need not be zero.
? Apa cara tercepat untuk menghitung determinan sebuah matriks $100\times100$? ¦ What is the fastest way to compute the determinant of a $100\times100$ matrix?
+ Hitung $LU$, lalu kalikan pivotnya ¦ Compute $LU$, then multiply the pivots
- Kembangkan dengan kofaktor ¦ Expand in cofactors
- Pakai rumus besarnya ¦ Use the big formula
- Pakai aturan Cramer ¦ Use Cramer’s rule
^ $LU$ membutuhkan kira-kira $\frac{n^3}3$ langkah, dan rumus besarnya $n!$ suku. ¦ $LU$ takes about $\frac{n^3}3$ steps, and the big formula has $n!$ terms.
`),
];
