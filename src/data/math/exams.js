// Exam and olympiad problems of the mathematics track (calculus in exams-calc.js and exams-multi.js); format in ../circuits/exam.js.
// tests/math.test.js works out every answer a second way.
import { ODE_EXAM_TOPICS } from './exams-pd.js';
import { COMPLEX_EXAM_TOPICS } from './exams-vk.js';
import { PROB_EXAM_TOPICS } from './exams-pr.js';
import { exam, part, r } from '../circuits/exam.js';
import { CALCULUS_EXAM_TOPICS } from './exams-calc.js';
import { MULTI_EXAM_TOPICS } from './exams-multi.js';
import { PY_EXAM_TOPICS } from './exams-py.js';
import { ALGO_EXAM_TOPICS } from './exams-ag.js';

const { PI, ceil, cos, exp, log, log10, sqrt } = Math;
const deg = PI / 180;
const src = (name, url) => ({ source: { name, url } });
const KEDLAYA = 'https://kskedlaya.org/putnam-archive/2019.pdf';
const BARBEAU = 'https://www.math.utoronto.ca/barbeau/putnamla.pdf';

const SPACES = [
  exam('la-x-eliminasi', 'la-eliminasi', 25, ['Tiga bidang dan dua kenop', 'Three planes and two knobs'],
    [r`Sistem $\begin{bmatrix}1&2&-1\\2&3&1\\1&4&k\end{bmatrix}\begin{bmatrix}x\\y\\z\end{bmatrix} = \begin{bmatrix}1\\4\\c\end{bmatrix}$ punya dua kenop, $k$ dan $c$.`, r`The system $\begin{bmatrix}1&2&-1\\2&3&1\\1&4&k\end{bmatrix}\begin{bmatrix}x\\y\\z\end{bmatrix} = \begin{bmatrix}1\\4\\c\end{bmatrix}$ has two knobs, $k$ and $c$.`], {},
    [r`Eliminasi dulu dengan $k$ dan $c$ sebagai huruf. Baris terakhirnya cuma memuat $z$.`, r`Eliminate first, with $k$ and $c$ as letters. The last row contains only $z$.`],
    part([r`Untuk $k$ berapa sistemnya nggak punya solusi tunggal?`, r`For which $k$ does the system fail to have a unique solution?`], '', -7, [r`Baris 2 jadi $-y+3z=2$, baris 3 jadi $2y+(k+1)z=c-1$. Tambahkan dua kali baris 2: $(k+7)z=c+3$. Pivotnya hilang di $k=-7$.`, r`Row 2 becomes $-y+3z=2$, row 3 becomes $2y+(k+1)z=c-1$. Add twice row 2: $(k+7)z=c+3$. The pivot vanishes at $k=-7$.`], 0),
    part([r`Untuk $k$ itu, $c$ berapa yang masih memberi solusi?`, r`For that $k$, which $c$ still allows solutions?`], '', -3, [r`$0=c+3$. Selain itu ketiga bidangnya nggak punya titik bersama.`, r`$0=c+3$. Otherwise the three planes share no point.`], 0),
    part([r`Dengan $k$ dan $c$ itu, berapa $x$ kalau $z=2$?`, r`With that $k$ and $c$, what is $x$ when $z=2$?`], '', -5, [r`$y=3z-2=4$, $x=1-2y+z=-5$. Umumnya $(x,y,z)=(5,-2,0)+z(-5,3,1)$.`, r`$y=3z-2=4$, $x=1-2y+z=-5$. In general $(x,y,z)=(5,-2,0)+z(-5,3,1)$.`], 0),
    part([r`Panjang solusi terpendek di garis itu?`, r`The length of the shortest solution on that line?`], '', sqrt(54 / 35), [r`Yang terpendek tegak lurus arah garis: $(5-5z)(-5)+(-2+3z)3+z=0$ memberi $z=\frac{31}{35}$. Panjang kuadratnya $29-\frac{31^2}{35}=\frac{54}{35}$, jadi 1.242.`, r`The shortest is perpendicular to the line: $(5-5z)(-5)+(-2+3z)3+z=0$ gives $z=\frac{31}{35}$. Its squared length is $29-\frac{31^2}{35}=\frac{54}{35}$, so 1.242.`]),
    part([r`Sekarang $k=-6$ dan $c=0$. Berapa $x$? Bandingkan dengan sensitivitas terhadap $c$.`, r`Now $k=-6$ and $c=0$. What is $x$? Compare its sensitivity to $c$.`], '', -10, [r`$z=3$, $y=7$, $x=1-14+3=-10$. Umumnya $z=\frac{c+3}{k+7}$ dan $x=5-5z$: dekat $k=-7$, perubahan kecil di $c$ membuat jawabannya lari jauh.`, r`$z=3$, $y=7$, $x=1-14+3=-10$. In general $z=\frac{c+3}{k+7}$ and $x=5-5z$: near $k=-7$ a small change in $c$ throws the answer far away.`], 0)),

  exam('la-x-lu', 'la-lu', 25, ['Tangga resistor dan jadwal komputer', 'A resistor ladder and a computer schedule'],
    [r`$K_4=\begin{bmatrix}2&-1&0&0\\-1&2&-1&0\\0&-1&2&-1\\0&0&-1&2\end{bmatrix}$ adalah matriks simpul tangga dengan resistor 1 Ω. Di bagian akhir, sebuah komputer butuh 8 s untuk LU matriks penuh $4000\times4000$.`, r`$K_4=\begin{bmatrix}2&-1&0&0\\-1&2&-1&0\\0&-1&2&-1\\0&0&-1&2\end{bmatrix}$ is the node matrix of a ladder of 1 Ω resistors. In the last parts, a computer needs 8 s for the LU of a full $4000\times4000$ matrix.`], {},
    [r`Pivot barunya $2-\frac{1}{\text{pivot sebelumnya}}$. LU: $\frac{n^3}3$ perkalian, satu ruas kanan: $n^2$.`, r`Each new pivot is $2-\frac{1}{\text{previous pivot}}$. LU: $\frac{n^3}3$ multiplications, one right-hand side: $n^2$.`],
    part([r`Pivot terakhir?`, r`The last pivot?`], '', 5 / 4, [r`$2,\frac32,\frac43,\frac54$. Polanya $\frac{k+1}{k}$, dan hasil kalinya $\det K_4=5$.`, r`$2,\frac32,\frac43,\frac54$. The pattern is $\frac{k+1}{k}$, and their product is $\det K_4=5$.`]),
    part([r`Isi $\ell_{43}$?`, r`The entry $\ell_{43}$?`], '', -3 / 4, [r`$\frac{-1}{\text{pivot ke-3}}=-\frac34$.`, r`$\frac{-1}{\text{third pivot}}=-\frac34$.`]),
    part([r`Arus 1 A masuk ke simpul 1. Berapa tegangan simpul 1?`, r`A current of 1 A enters node 1. What is the voltage of node 1?`], 'V', 4 / 5, [r`Itu $(K_4^{-1})_{11}=\frac{\det K_3}{\det K_4}=\frac45$. Cek dengan rangkaian: 1 Ω ke tanah paralel dengan $4$ Ω: $\frac{4}{5}$ ✓.`, r`That is $(K_4^{-1})_{11}=\frac{\det K_3}{\det K_4}=\frac45$. Check with the circuit: 1 Ω to ground in parallel with $4$ Ω: $\frac{4}{5}$ ✓.`]),
    part([r`LU sudah jadi. Berapa lama satu ruas kanan tambahan?`, r`The LU is done. How long does one more right-hand side take?`], 's', 0.006, [r`$\frac{n^2}{n^3/3}=\frac3n$, jadi $8\cdot\frac{3}{4000}=6$ ms.`, r`$\frac{n^2}{n^3/3}=\frac3n$, so $8\cdot\frac{3}{4000}=6$ ms.`]),
    part([r`Berapa lama LU untuk $n=8000$?`, r`How long is the LU for $n=8000$?`], 's', 64, [r`Dua kali ukuran, delapan kali waktu. (Kalau matriksnya tridiagonal seperti $K_n$, waktunya sebanding $n$ dan hampir nggak terasa.)`, r`Twice the size, eight times the time. (For a tridiagonal matrix like $K_n$ the time grows as $n$ and is hardly noticeable.)`])),

  exam('la-x-nullspace', 'la-nullspace', 25, ['Semua solusi, lalu yang terpendek', 'All solutions, then the shortest'],
    [r`$A=\begin{bmatrix}1&3&0&2\\2&6&1&7\\3&9&1&9\end{bmatrix}$ dan $b=(2,3,c)$.`, r`$A=\begin{bmatrix}1&3&0&2\\2&6&1&7\\3&9&1&9\end{bmatrix}$ and $b=(2,3,c)$.`], {},
    [r`Baris ketiga sama dengan jumlah dua baris pertama.`, r`The third row is the sum of the first two.`],
    part([r`Dimensi nullspace-nya?`, r`The dimension of its nullspace?`], '', 2, [r`Pivot di kolom 1 dan 3. Rank 2, jadi $4-2=2$.`, r`Pivots in columns 1 and 3. Rank 2, so $4-2=2$.`], 0),
    part([r`Nilai $c$ supaya $Ax=b$ punya solusi?`, r`The value of $c$ for which $Ax=b$ has a solution?`], '', 5, [r`Baris 3 = baris 1 + baris 2, jadi $c=2+3$.`, r`Row 3 = row 1 + row 2, so $c=2+3$.`], 0),
    part([r`Untuk $c$ itu, $x_2=1$ dan $x_4=-1$, berapa $x_3$?`, r`For that $c$, with $x_2=1$ and $x_4=-1$, what is $x_3$?`], '', 2, [r`Bentuk tereduksinya $x_1=2-3x_2-2x_4$ dan $x_3=-1-3x_4=2$.`, r`The reduced form is $x_1=2-3x_2-2x_4$ and $x_3=-1-3x_4=2$.`], 0),
    part([r`Panjang solusi terpendek?`, r`The length of the shortest solution?`], '', sqrt(3) / 2, [r`Yang terpendek tegak lurus nullspace, yaitu $(-3,1,0,0)$ dan $(-2,0,-3,1)$: $x_2=3x_1$ dan $x_4=2x_1+3x_3$. Masukkan ke dua persamaan tadi: $x=\frac14(1,3,-1,-1)$, panjangnya $\frac{\sqrt{12}}4=0.866$.`, r`The shortest is perpendicular to the nullspace, that is, to $(-3,1,0,0)$ and $(-2,0,-3,1)$: $x_2=3x_1$ and $x_4=2x_1+3x_3$. Put these into the two equations: $x=\frac14(1,3,-1,-1)$, of length $\frac{\sqrt{12}}4=0.866$.`]),
    part([r`$b$ diganti $(2,3,8)$. Berapa jarak terdekat $Ax$ ke $b$?`, r`$b$ is replaced by $(2,3,8)$. How close can $Ax$ get to $b$?`], '', sqrt(3), [r`Ruang kolomnya bidang $b_1+b_2-b_3=0$. Jarak ke bidang: $\frac{|2+3-8|}{\sqrt3}=\sqrt3$.`, r`The column space is the plane $b_1+b_2-b_3=0$. The distance to it: $\frac{|2+3-8|}{\sqrt3}=\sqrt3$.`])),

  exam('la-x-basis', 'la-basis', 30, ['Menghitung derajat kebebasan', 'Counting degrees of freedom'],
    [r`Tiap himpunan berikut adalah ruang vektor. Cari dimensinya.`, r`Each of the following sets is a vector space. Find its dimension.`], {},
    [r`Dimensi = banyaknya angka bebas dikurangi banyaknya syarat yang **bebas**. Awas syarat yang saling bergantung.`, r`Dimension = free numbers minus **independent** conditions. Watch for conditions that depend on each other.`],
    part([r`Matriks simetris $4\times4$ dengan trace nol?`, r`Symmetric $4\times4$ matrices with trace zero?`], '', 9, [r`$\frac{4\cdot5}{2}-1=9$. Di elastisitas, ini bagian yang mengubah bentuk tanpa mengubah volume.`, r`$\frac{4\cdot5}{2}-1=9$. In elasticity this is the part that changes shape without changing volume.`], 0),
    part([r`Polinom berderajat $\le6$ dengan $p(1)=p'(1)=p(-1)=0$?`, r`Polynomials of degree $\le6$ with $p(1)=p'(1)=p(-1)=0$?`], '', 4, [r`$p=(x-1)^2(x+1)q$ dengan $q$ berderajat $\le3$: 4. Sama dengan $7-3$.`, r`$p=(x-1)^2(x+1)q$ with $q$ of degree $\le3$: 4. The same as $7-3$.`], 0),
    part([r`Matriks $3\times3$ yang semua jumlah baris dan kolomnya sama?`, r`$3\times3$ matrices whose row sums and column sums are all equal?`], '', 5, [r`Lima persamaan "sama dengan jumlah baris pertama", tapi satu ikut dari yang lain karena total baris = total kolom. $9-4=5$.`, r`Five equations "equal to the first row sum", but one follows from the rest, because the rows and the columns have the same total. $9-4=5$.`], 0),
    part([r`Yang juga punya kedua diagonal berjumlah sama (persegi ajaib)?`, r`Those whose two diagonals also have the same sum (magic squares)?`], '', 3, [r`Dua syarat lagi, bebas dari yang sebelumnya: $5-2=3$. Pusatnya selalu sepertiga jumlahnya.`, r`Two more conditions, independent of the earlier ones: $5-2=3$. The centre is always a third of the sum.`], 0),
    part([r`Matriks $3\times3$ yang komutatif dengan $D=\operatorname{diag}(1,1,2)$?`, r`$3\times3$ matrices that commute with $D=\operatorname{diag}(1,1,2)$?`], '', 5, [r`$(d_i-d_j)x_{ij}=0$: isi yang menghubungkan $d$ berbeda harus nol. Sisa blok $2\times2$ dan $1\times1$: $4+1$. Di kuantum, dimensi ini menghitung besaran yang bisa diukur bersama $D$ tanpa mengganggunya.`, r`$(d_i-d_j)x_{ij}=0$: entries linking different $d$ must vanish. A $2\times2$ and a $1\times1$ block remain: $4+1$. In quantum mechanics this counts the quantities compatible with $D$.`], 0)),

  exam('la-x-subruang', 'la-subruang', 30, ['Kubus resistor lewat subruang', 'The resistor cube through subspaces'],
    [r`Dua belas resistor 1 Ω membentuk rusuk kubus. $A$ adalah matriks insidensi $12\times8$: tiap baris satu rusuk dengan $+1$ dan $-1$.`, r`Twelve 1 Ω resistors form the edges of a cube. $A$ is the $12\times8$ incidence matrix: one row per edge, with a $+1$ and a $-1$.`], {},
    [r`Nilai eigen $A^TA$ untuk kubus: $0,2,2,2,4,4,4,6$. Vektor eigennya $\pm1$ menurut tanda di tiap arah.`, r`The eigenvalues of $A^TA$ for the cube: $0,2,2,2,4,4,4,6$. Its eigenvectors are $\pm1$ by the signs in each direction.`],
    part([r`Rank $A$?`, r`The rank of $A$?`], '', 7, [r`Grafnya terhubung, jadi nullspace-nya hanya tegangan konstan: $8-1$.`, r`The graph is connected, so its nullspace is just the constant voltages: $8-1$.`], 0),
    part([r`Berapa loop yang bebas?`, r`How many independent loops?`], '', 5, [r`$m-n+1=12-8+1=5$. Kubus punya 6 sisi, dan satu ikut dari lima lainnya.`, r`$m-n+1=12-8+1=5$. A cube has 6 faces, and one follows from the other five.`], 0),
    part([r`Hambatan antara dua sudut yang berseberangan ruang?`, r`The resistance between opposite corners of the cube?`], 'Ω', 5 / 6, [r`$R=\sum_{\lambda\ne0}\frac{(q_\lambda^T(e_a-e_b))^2}{\lambda}$ dengan $q=\frac{\pm1}{\sqrt8}$. Selisihnya nol atau $\frac{2}{\sqrt8}$. Untuk sudut berseberangan hanya vektor dengan jumlah tanda ganjil yang berubah: tiga dengan $\lambda=2$ dan satu dengan $\lambda=6$. $R=\frac12\left(\frac32+\frac16\right)=\frac56$.`, r`$R=\sum_{\lambda\ne0}\frac{(q_\lambda^T(e_a-e_b))^2}{\lambda}$ with $q=\frac{\pm1}{\sqrt8}$. Each difference is zero or $\frac{2}{\sqrt8}$. For opposite corners only vectors with an odd number of sign directions change: three with $\lambda=2$ and one with $\lambda=6$. $R=\frac12\left(\frac32+\frac16\right)=\frac56$.`]),
    part([r`Hambatan antara dua ujung satu rusuk?`, r`The resistance between the ends of one edge?`], 'Ω', 7 / 12, [r`Yang berubah: vektor yang memuat arah rusuk itu, dengan $\lambda=2,4,4,6$: $\frac12\left(\frac12+\frac14+\frac14+\frac16\right)=\frac7{12}$. Cek (Foster): jumlah atas 12 rusuk $=12\cdot\frac{7}{12}=7=n-1$ ✓.`, r`Those that change contain the direction of that edge, with $\lambda=2,4,4,6$: $\frac12\left(\frac12+\frac14+\frac14+\frac16\right)=\frac7{12}$. Check (Foster): the sum over 12 edges is $12\cdot\frac{7}{12}=7=n-1$ ✓.`]),
    part([r`Berapa pohon rentang (cara membuang resistor sampai nggak ada loop, tapi tetap terhubung)?`, r`How many spanning trees (ways to remove resistors until no loop is left but all stays connected)?`], '', 384, [r`Teorema pohon matriks: $\frac18\cdot2^3\cdot4^3\cdot6=384$.`, r`The matrix-tree theorem: $\frac18\cdot2^3\cdot4^3\cdot6=384$.`], 0)),
];

const ORTHOGONAL = [
  exam('la-x-proyeksi', 'la-proyeksi', 30, ['Titik mana yang paling berpengaruh', 'Which point matters most'],
    [r`Lima pengukuran $(t,y)$: $(0,1),(1,2),(2,2),(3,4),(4,6)$. Garis terbaiknya $0.6+1.2t$ dengan jumlah kuadrat galat 1.6 (dari materi).`, r`Five measurements $(t,y)$: $(0,1),(1,2),(2,2),(3,4),(4,6)$. The best line is $0.6+1.2t$ with a sum of squared errors of 1.6 (from the lesson).`], {},
    [r`Pakai basis yang tegak lurus di kelima titik: $1$, $t-2$, dan $(t-2)^2-2$.`, r`Use a basis that is perpendicular on the five points: $1$, $t-2$ and $(t-2)^2-2$.`],
    part([r`Buang titik $t=2$. Berapa perpotongan garis baru dengan sumbu $y$?`, r`Drop the point $t=2$. Where does the new line cross the $y$ axis?`], '', 0.85, [r`Rata-rata $t$ tetap 2, jadi kemiringannya tetap 1.2. Rata-rata $y$ jadi 3.25: $3.25-2.4=0.85$. Titik di tengah hanya menaikturunkan garis, nggak memutarnya.`, r`The mean of $t$ stays 2, so the slope stays 1.2. The mean of $y$ becomes 3.25: $3.25-2.4=0.85$. A point in the middle only shifts the line up or down, it never turns it.`]),
    part([r`Kembali ke lima titik. Pasang parabola $c_0+c_1(t-2)+c_2\bigl((t-2)^2-2\bigr)$. Berapa $c_2$?`, r`Back to five points. Fit the parabola $c_0+c_1(t-2)+c_2\bigl((t-2)^2-2\bigr)$. What is $c_2$?`], '', 2 / 7, [r`Vektornya $(2,-1,-2,-1,2)$ tegak lurus dua yang lain, jadi $c_2=\frac{2-2-4-4+12}{14}=\frac27$. $c_0$ dan $c_1$ nggak berubah.`, r`Its vector $(2,-1,-2,-1,2)$ is perpendicular to the other two, so $c_2=\frac{2-2-4-4+12}{14}=\frac27$. $c_0$ and $c_1$ do not change.`]),
    part([r`Jumlah kuadrat galat parabolanya?`, r`The sum of squared errors of the parabola?`], '', 1.6 - 16 / 14, [r`Pythagoras: $1.6-c_2^2\cdot14=1.6-\frac{16}{14}=0.457$.`, r`Pythagoras: $1.6-c_2^2\cdot14=1.6-\frac{16}{14}=0.457$.`]),
    part([r`Untuk garis, kalau $y$ di $t=0$ naik 1, berapa naiknya nilai garis di $t=0$?`, r`For the line: if $y$ at $t=0$ rises by 1, by how much does the line rise at $t=0$?`], '', 0.6, [r`Itu $P_{11}=\frac15+\frac{(0-2)^2}{10}=0.6$, "daya ungkit" titik itu. Titik tengah hanya $0.2$. Jumlah semua $P_{ii}$ adalah trace $P=2$, jumlah parameternya.`, r`That is $P_{11}=\frac15+\frac{(0-2)^2}{10}=0.6$, the "leverage" of that point. The middle point has only $0.2$. All $P_{ii}$ add up to the trace of $P$, 2, the number of parameters.`]),
    part([r`Derau tiap pengukuran punya simpangan baku 0.5. Berapa simpangan baku kemiringannya?`, r`Each measurement has noise with standard deviation 0.5. What is the standard deviation of the slope?`], '', 0.5 / sqrt(10), [r`Kovarians $\hat x$ adalah $\sigma^2(A^TA)^{-1}$. Untuk kemiringan: $\frac{\sigma}{\sqrt{\sum(t-\bar t)^2}}=\frac{0.5}{\sqrt{10}}=0.158$. Ukur di $t$ yang lebih tersebar supaya lebih teliti.`, r`The covariance of $\hat x$ is $\sigma^2(A^TA)^{-1}$. For the slope: $\frac{\sigma}{\sqrt{\sum(t-\bar t)^2}}=\frac{0.5}{\sqrt{10}}=0.158$. Spread out the $t$ values for better precision.`])),

  exam('la-x-qr', 'la-qr', 35, ['Meluruskan sudut yang patah', 'Smoothing a sharp corner'],
    [r`Bagian pertama: $a=(2,1,2)$, $b=(3,3,0)$. Sisanya: fungsi di $[-1,1]$ dengan hasil kali dalam $\int_{-1}^1fg\,dt$, dan $f(t)=|t|$ yang patah di nol.`, r`First part: $a=(2,1,2)$, $b=(3,3,0)$. The rest: functions on $[-1,1]$ with inner product $\int_{-1}^1fg\,dt$, and $f(t)=|t|$ with its corner at zero.`], {},
    [r`Polinom Legendre $1$, $t$, $\frac12(3t^2-1)$ sudah ortogonal, dengan panjang kuadrat $2,\frac23,\frac25$. $|t|$ genap, jadi suku ganjilnya nol.`, r`The Legendre polynomials $1$, $t$, $\frac12(3t^2-1)$ are already orthogonal, with squared lengths $2,\frac23,\frac25$. $|t|$ is even, so its odd terms vanish.`],
    part([r`$r_{22}$ di faktorisasi $QR$ dari $[a\ b]$?`, r`$r_{22}$ in the $QR$ factorisation of $[a\ b]$?`], '', 3, [r`$\lVert a\rVert=3$, $r_{12}=\frac{9}{3}=3$. $r_{22}^2=\lVert b\rVert^2-9=18-9=9$.`, r`$\lVert a\rVert=3$, $r_{12}=\frac{9}{3}=3$. $r_{22}^2=\lVert b\rVert^2-9=18-9=9$.`]),
    part([r`$\int_{-1}^1(|t|-\text{garis})^2dt$ untuk garis terbaik?`, r`$\int_{-1}^1(|t|-\text{line})^2dt$ for the best line?`], '', 1 / 6, [r`Garis terbaiknya datar, $\frac12$. Pythagoras: $\frac23-2\cdot\frac14=\frac16$.`, r`The best line is flat, $\frac12$. Pythagoras: $\frac23-2\cdot\frac14=\frac16$.`]),
    part([r`Parabola terbaik: berapa koefisien $t^2$-nya?`, r`The best parabola: what is its $t^2$ coefficient?`], '', 15 / 16, [r`$c_2=\frac52\int|t|\frac{3t^2-1}2dt=\frac52\left(\frac34-\frac12\right)=\frac58$, dan $t^2$ mendapat $\frac32c_2=\frac{15}{16}$.`, r`$c_2=\frac52\int|t|\frac{3t^2-1}2dt=\frac52\left(\frac34-\frac12\right)=\frac58$, and $t^2$ gets $\frac32c_2=\frac{15}{16}$.`]),
    part([r`Jumlah kuadrat galat parabola itu, $\int_{-1}^1(\dots)^2dt$?`, r`The squared error of that parabola, $\int_{-1}^1(\dots)^2dt$?`], '', 1 / 96, [r`$\frac16-\frac25c_2^2=\frac16-\frac5{32}=\frac1{96}$: enam belas kali lebih kecil dari garis.`, r`$\frac16-\frac25c_2^2=\frac16-\frac5{32}=\frac1{96}$: sixteen times smaller than for the line.`]),
    part([r`Berapa nilai parabola itu di $t=0$, tempat patahannya?`, r`What is the value of that parabola at $t=0$, at the corner?`], '', 3 / 16, [r`$\frac12-\frac12c_2=\frac3{16}$. Di sinilah galatnya terbesar: polinom nggak bisa patah. Masalah yang sama dengan gejala Gibbs.`, r`$\frac12-\frac12c_2=\frac3{16}$. This is where the error is largest: a polynomial cannot have a corner. The same trouble as the Gibbs phenomenon.`])),

  exam('la-x-determinan', 'la-determinan', 35, ['Determinan tanpa kalkulator', 'Determinants without a calculator'],
    [r`Semua matriks di sini punya pola. Cari operasi baris yang meruntuhkannya, jangan jabarkan.`, r`Every matrix here has a pattern. Find the row operation that collapses it, do not expand.`], {},
    [r`Untuk $\max$: kurangi tiap baris dengan baris di bawahnya. Untuk FPB: $\gcd(i,j)=\sum_{d|i,\,d|j}\varphi(d)$.`, r`For $\max$: subtract from each row the row below it. For the gcd: $\gcd(i,j)=\sum_{d|i,\,d|j}\varphi(d)$.`],
    part([r`$a_{ij}=\max(i,j)$, $5\times5$?`, r`$a_{ij}=\max(i,j)$, $5\times5$?`], '', 5, [r`Baris $i$ dikurangi baris $i+1$ memberi $-1$ di kolom $\le i$ dan 0 sisanya. Jadi segitiga bawah dengan diagonal $-1,-1,-1,-1,5$: $(-1)^4\cdot5$.`, r`Row $i$ minus row $i+1$ gives $-1$ in columns $\le i$ and 0 elsewhere. So lower triangular with diagonal $-1,-1,-1,-1,5$: $(-1)^4\cdot5$.`], 0),
    part([r`$a_{ij}=\frac{1}{\max(i,j)}$, $4\times4$?`, r`$a_{ij}=\frac{1}{\max(i,j)}$, $4\times4$?`], '', 1 / 576, [r`Cara yang sama: diagonalnya $\frac1i-\frac1{i+1}=\frac{1}{i(i+1)}$ dan $\frac14$. $\frac12\cdot\frac16\cdot\frac1{12}\cdot\frac14=\frac1{576}$.`, r`The same way: the diagonal is $\frac1i-\frac1{i+1}=\frac{1}{i(i+1)}$ and $\frac14$. $\frac12\cdot\frac16\cdot\frac1{12}\cdot\frac14=\frac1{576}$.`]),
    part([r`$a_{ij}=\gcd(i,j)$ (FPB), $6\times6$?`, r`$a_{ij}=\gcd(i,j)$, $6\times6$?`], '', 32, [r`$\gcd(i,j)=\sum_d\varphi(d)[d|i][d|j]$, jadi $A=E\Phi E^T$ dengan $E$ segitiga bawah berdiagonal 1. $\det=\varphi(1)\cdots\varphi(6)=1\cdot1\cdot2\cdot2\cdot4\cdot2=32$ (Smith, 1876).`, r`$\gcd(i,j)=\sum_d\varphi(d)[d|i][d|j]$, so $A=E\Phi E^T$ with $E$ lower triangular and 1s on its diagonal. $\det=\varphi(1)\cdots\varphi(6)=1\cdot1\cdot2\cdot2\cdot4\cdot2=32$ (Smith, 1876).`], 0),
    part([r`Tridiagonal $6\times6$ dengan 3 di diagonal dan 1 di sampingnya?`, r`Tridiagonal $6\times6$ with 3 on the diagonal and 1 beside it?`], '', 377, [r`$D_n=3D_{n-1}-D_{n-2}$: 3, 8, 21, 55, 144, 377. Tiap bilangan Fibonacci kedua.`, r`$D_n=3D_{n-1}-D_{n-2}$: 3, 8, 21, 55, 144, 377. Every second Fibonacci number.`], 0),
    part([r`Matriks $5\times5$ dengan $x$ di diagonal dan 1 di tempat lain singular untuk dua nilai $x$. Berapa yang negatif?`, r`The $5\times5$ matrix with $x$ on the diagonal and 1 elsewhere is singular for two values of $x$. What is the negative one?`], '', -4, [r`$(x-1)I+\mathbf1\mathbf1^T$: $\det=(x-1)^4(x+4)$. Di $x=1$ semua baris sama, di $x=-4$ semua baris berjumlah nol.`, r`$(x-1)I+\mathbf1\mathbf1^T$: $\det=(x-1)^4(x+4)$. At $x=1$ all rows are equal, at $x=-4$ every row adds up to zero.`], 0)),
];

const EIGEN = [
  exam('la-x-eigen', 'la-eigen', 30, ['Pangkat, jejak, dan kata biner', 'Powers, traces and binary words'],
    [r`$A=\begin{bmatrix}1&2\\4&3\end{bmatrix}$. Dua bagian terakhir menghitung kata biner (barisan 0 dan 1).`, r`$A=\begin{bmatrix}1&2\\4&3\end{bmatrix}$. The last two parts count binary words (strings of 0 and 1).`], {},
    [r`$\lambda=5$ dengan $(1,2)$, $\lambda=-1$ dengan $(1,-1)$. Untuk kata biner: kelompokkan menurut banyaknya 1 di ujungnya.`, r`$\lambda=5$ with $(1,2)$, $\lambda=-1$ with $(1,-1)$. For the words: sort them by the number of 1s at the end.`],
    part([r`Isi kiri atas $A^6$?`, r`The top left entry of $A^6$?`], '', 5209, [r`$(1,0)=\frac13(1,2)+\frac23(1,-1)$, jadi $(A^n)_{11}=\frac{5^n+2(-1)^n}{3}$. $n=6$: $\frac{15627}{3}=5209$.`, r`$(1,0)=\frac13(1,2)+\frac23(1,-1)$, so $(A^n)_{11}=\frac{5^n+2(-1)^n}{3}$. $n=6$: $\frac{15627}{3}=5209$.`], 0),
    part([r`Trace $A^3$?`, r`The trace of $A^3$?`], '', 124, [r`$5^3+(-1)^3=124$.`, r`$5^3+(-1)^3=124$.`], 0),
    part([r`Mulai dari $(1,0)$ dan kalikan $A$ terus. Setelah berapa langkah arahnya kurang dari $0.1°$ dari $(1,2)$?`, r`Start from $(1,0)$ and keep multiplying by $A$. After how many steps is its direction within $0.1°$ of $(1,2)$?`], '', 5, [r`Bagian yang tegak lurus $(1,2)$ dibagi bagian yang searah: $\tan\theta\approx\frac{6/5}{5^k}<0.001745$, jadi $5^k>688$. $k=4$ memberi 625, belum cukup. Itu metode pangkat, dengan laju $\left|\frac{\lambda_2}{\lambda_1}\right|=\frac15$.`, r`The part perpendicular to $(1,2)$ over the part along it: $\tan\theta\approx\frac{6/5}{5^k}<0.001745$, so $5^k>688$. $k=4$ gives 625, not enough. That is the power method, with rate $\left|\frac{\lambda_2}{\lambda_1}\right|=\frac15$.`], 0),
    part([r`Berapa kata biner sepanjang 12 yang nggak memuat "111"?`, r`How many binary words of length 12 do not contain "111"?`], '', 1705, [r`Kata yang sah berakhir dengan 0, 01, atau 011, jadi $w_n=w_{n-1}+w_{n-2}+w_{n-3}$ dengan $2,4,7$: 13, 24, 44, 81, 149, 274, 504, 927, 1705.`, r`A valid word ends in 0, 01 or 011, so $w_n=w_{n-1}+w_{n-2}+w_{n-3}$ from $2,4,7$: 13, 24, 44, 81, 149, 274, 504, 927, 1705.`], 0),
    part([r`Berapa bit informasi per simbol yang bisa dibawa kode panjang tanpa "111"?`, r`How many bits of information per symbol can a long code without "111" carry?`], '', Math.log2(1.8392867552), [r`$w_n$ tumbuh seperti $\lambda_1^n$ dengan $\lambda^3=\lambda^2+\lambda+1$, $\lambda_1=1.8393$. Kapasitasnya $\log_2\lambda_1=0.879$: larangan ini hanya memakan 12%. USB memakai aturan sejenis (setelah enam angka 1, sebuah 0 disisipkan).`, r`$w_n$ grows like $\lambda_1^n$ with $\lambda^3=\lambda^2+\lambda+1$, $\lambda_1=1.8393$. The capacity is $\log_2\lambda_1=0.879$: this ban costs only 12%. USB uses a similar rule (after six 1s it inserts a 0).`])),

  exam('la-x-markov', 'la-markov', 30, ['Mesin yang rusak dan dua tangki', 'A failing machine and two tanks'],
    [r`Sebuah mesin tiap hari: baik jadi aus dengan peluang 0.2, aus jadi rusak 0.25, rusak selesai diperbaiki 0.4. Di bagian terakhir, dua tangki panas bertukar kalor: $u_1'=-3u_1+u_2$, $u_2'=u_1-3u_2$ dengan $u(0)=(4,0)$.`, r`Each day a machine goes from good to worn with probability 0.2, from worn to broken 0.25, and from broken to repaired 0.4. In the last part two hot tanks exchange heat: $u_1'=-3u_1+u_2$, $u_2'=u_1-3u_2$ with $u(0)=(4,0)$.`], {},
    [r`Di keadaan tunak arus keliling seimbang. Jumlah nilai eigen = trace, hasil kali = determinan.`, r`In the steady state the flow around the loop balances. Eigenvalues add up to the trace and multiply to the determinant.`],
    part([r`Berapa persen waktu mesinnya rusak dalam jangka panjang?`, r`What percentage of the time is the machine broken in the long run?`], '%', (100 * 5) / 23, [r`$0.2G=0.25D=0.4B$: $G:D:B=5:4:2.5$, jadi $\frac{2.5}{11.5}=21.7\%$.`, r`$0.2G=0.25D=0.4B$: $G:D:B=5:4:2.5$, so $\frac{2.5}{11.5}=21.7\%$.`]),
    part([r`Rata-rata berapa hari dari baru diperbaiki sampai rusak lagi?`, r`On average, how many days from repaired to broken again?`], '', 9, [r`$\frac{1}{0.2}+\frac{1}{0.25}=9$. Cocok: tiap putaran $9+2.5=11.5$ hari, dan $\frac{2.5}{11.5}$ di antaranya rusak ✓.`, r`$\frac{1}{0.2}+\frac{1}{0.25}=9$. It fits: each round takes $9+2.5=11.5$ days, of which $\frac{2.5}{11.5}$ broken ✓.`]),
    part([r`Besar dua nilai eigen lainnya?`, r`The size of the other two eigenvalues?`], '', sqrt(0.38), [r`$\det A=0.8\cdot0.75\cdot0.6+0.4\cdot0.2\cdot0.25=0.38$, jumlahnya $2.15-1=1.15$, dan $1.15^2<4\cdot0.38$: pasangan kompleks dengan $|\lambda|=\sqrt{0.38}=0.616$.`, r`$\det A=0.8\cdot0.75\cdot0.6+0.4\cdot0.2\cdot0.25=0.38$, their sum is $2.15-1=1.15$, and $1.15^2<4\cdot0.38$: a complex pair with $|\lambda|=\sqrt{0.38}=0.616$.`]),
    part([r`Setelah berapa hari $|\lambda|^k$ di bawah 1%?`, r`After how many days is $|\lambda|^k$ below 1%?`], '', ceil(log(0.01) / log(sqrt(0.38))), [r`$k>\frac{\ln0.01}{\ln0.616}=9.52$, jadi 10. Setelah itu kondisi awalnya nggak lagi penting.`, r`$k>\frac{\ln0.01}{\ln0.616}=9.52$, so 10. After that the initial state no longer matters.`], 0),
    part([r`Suhu tangki pertama, $u_1(1)$?`, r`The temperature of the first tank, $u_1(1)$?`], '', 2 * exp(-2) + 2 * exp(-4), [r`$u(0)=2(1,1)+2(1,-1)$, dengan $\lambda=-2$ dan $-4$. $u_1=2e^{-2t}+2e^{-4t}=0.307$. Selisihnya hilang dua kali lebih cepat daripada rata-ratanya.`, r`$u(0)=2(1,1)+2(1,-1)$, with $\lambda=-2$ and $-4$. $u_1=2e^{-2t}+2e^{-4t}=0.307$. The difference dies twice as fast as the mean.`])),

  exam('la-x-simetris', 'la-simetris', 35, ['Mangkuk, elips, dan pegas', 'Bowls, ellipses and springs'],
    [r`Lima pertanyaan tentang matriks simetris. $K_n$ punya 2 di diagonal dan $-1$ di sampingnya.`, r`Five questions about symmetric matrices. $K_n$ has 2 on the diagonal and $-1$ beside it.`], {},
    [r`Matriks korelasi nggak boleh punya nilai eigen negatif. $\lambda_k(K_n)=2-2\cos\frac{k\pi}{n+1}$.`, r`A correlation matrix may not have a negative eigenvalue. $\lambda_k(K_n)=2-2\cos\frac{k\pi}{n+1}$.`],
    part([r`$x$ berkorelasi 0.8 dengan $y$, dan $y$ berkorelasi 0.8 dengan $z$. Berapa korelasi $x$ dan $z$ paling kecil?`, r`$x$ has correlation 0.8 with $y$, and $y$ has 0.8 with $z$. What is the smallest possible correlation of $x$ and $z$?`], '', 0.28, [r`$\det\begin{bmatrix}1&0.8&c\\0.8&1&0.8\\c&0.8&1\end{bmatrix}=(1-c)(1+c-1.28)\ge0$ memberi $c\ge0.28$. Secara geometri: korelasi adalah kosinus, dan $\cos(2\arccos0.8)=0.28$. Kalau korelasinya di bawah $\frac1{\sqrt2}$, "teman dari teman" bisa berlawanan.`, r`$\det\begin{bmatrix}1&0.8&c\\0.8&1&0.8\\c&0.8&1\end{bmatrix}=(1-c)(1+c-1.28)\ge0$ gives $c\ge0.28$. Geometrically: correlations are cosines, and $\cos(2\arccos0.8)=0.28$. With correlations below $\frac1{\sqrt2}$, a "friend of a friend" can be an opponent.`]),
    part([r`Luas elips $3x^2+2xy+3y^2=4$?`, r`The area of the ellipse $3x^2+2xy+3y^2=4$?`], '', PI * sqrt(2), [r`$\begin{bmatrix}3&1\\1&3\end{bmatrix}$ punya $\lambda=4,2$. Setengah sumbunya $\sqrt{4/4}=1$ dan $\sqrt{4/2}=\sqrt2$, luasnya $\pi\sqrt2=4.44$.`, r`$\begin{bmatrix}3&1\\1&3\end{bmatrix}$ has $\lambda=4,2$. The half-axes are $\sqrt{4/4}=1$ and $\sqrt{4/2}=\sqrt2$, the area $\pi\sqrt2=4.44$.`]),
    part([r`Lima massa 1 kg berjejer, dihubungkan enam pegas 100 N/m ke dua dinding. Frekuensi sudut terendahnya?`, r`Five 1 kg masses in a row are joined by six 100 N/m springs to two walls. The lowest angular frequency?`], 'rad/s', 10 * sqrt(2 - sqrt(3)), [r`$\ddot x=-100K_5x$, jadi $\omega^2=100\left(2-2\cos\frac\pi6\right)=26.8$ dan $\omega=5.18$ rad/s.`, r`$\ddot x=-100K_5x$, so $\omega^2=100\left(2-2\cos\frac\pi6\right)=26.8$ and $\omega=5.18$ rad/s.`]),
    part([r`Taksir frekuensi itu tanpa vektor eigen: masukkan bentuk $x=(5,8,9,8,5)$ ke hasil bagi Rayleigh. Berapa $\omega$-nya?`, r`Estimate it without an eigenvector: put the shape $x=(5,8,9,8,5)$ into the Rayleigh quotient. What $\omega$ does it give?`], 'rad/s', 10 * sqrt(70 / 259), [r`$x^TK_5x$ = jumlah kuadrat selisih $=25+9+1+1+9+25=70$, dan $x^Tx=259$. $\omega=10\sqrt{0.2703}=5.20$: meleset 0.4%, dan selalu dari atas. Insinyur menaksir getaran gedung dengan cara ini.`, r`$x^TK_5x$ = the sum of squared differences $=25+9+1+1+9+25=70$, and $x^Tx=259$. $\omega=10\sqrt{0.2703}=5.20$: off by 0.4%, and always from above. Engineers estimate the vibration of buildings this way.`], 0.003),
    part([r`Nilai terkecil $\frac12x^TK_3x-x_2$?`, r`The smallest value of $\frac12x^TK_3x-x_2$?`], '', -0.5, [r`$-\frac12b^TK_3^{-1}b=-\frac12(K_3^{-1})_{22}=-\frac12\cdot\frac{2\cdot2}{4}=-\frac12$.`, r`$-\frac12b^TK_3^{-1}b=-\frac12(K_3^{-1})_{22}=-\frac12\cdot\frac{2\cdot2}{4}=-\frac12$.`])),

  exam('la-x-hermitian', 'la-hermitian', 35, ['Cincin dan sistem dua keadaan', 'A ring and a two-state system'],
    [r`$C_n$ adalah matriks sirkulan $n\times n$: 2 di diagonal, $-1$ di antara tetangga (melingkar). $H=\begin{bmatrix}0&3i\\-3i&8\end{bmatrix}$.`, r`$C_n$ is the $n\times n$ circulant matrix with 2 on the diagonal and $-1$ between neighbours (going round). $H=\begin{bmatrix}0&3i\\-3i&8\end{bmatrix}$.`], {},
    [r`$\lambda_k(C_n)=2-2\cos\frac{2\pi k}{n}$. Untuk bagian akhir, tulis $H=4I+M$ dengan $M^2=25I$.`, r`$\lambda_k(C_n)=2-2\cos\frac{2\pi k}{n}$. For the last parts, write $H=4I+M$ with $M^2=25I$.`],
    part([r`Nilai eigen terbesar $C_7$?`, r`The largest eigenvalue of $C_7$?`], '', 2 - 2 * cos((6 * PI) / 7), [r`$k=3$ atau $4$: $2-2\cos\frac{6\pi}7=3.80$. Bukan 4, karena di cincin ganjil tandanya nggak bisa berganti-ganti sempurna.`, r`$k=3$ or $4$: $2-2\cos\frac{6\pi}7=3.80$. Not 4, because signs cannot alternate perfectly around an odd ring.`]),
    part([r`$\det(C_8+I)$?`, r`$\det(C_8+I)$?`], '', 2205, [r`Faktornya $3-2\cos\frac{\pi k}{4}$: $1$, $5$, $3$ dua kali, $3-\sqrt2$ dan $3+\sqrt2$ masing-masing dua kali. $1\cdot5\cdot9\cdot(9-2)^2=2205$.`, r`The factors are $3-2\cos\frac{\pi k}{4}$: $1$, $5$, $3$ twice, and $3-\sqrt2$ and $3+\sqrt2$ twice each. $1\cdot5\cdot9\cdot(9-2)^2=2205$.`], 0),
    part([r`Nilai eigen terbesar $H$?`, r`The largest eigenvalue of $H$?`], '', 9, [r`Trace 8, determinan $0-|3i|^2=-9$: $\lambda=9$ dan $-1$. Real, walau isinya imajiner.`, r`Trace 8, determinant $0-|3i|^2=-9$: $\lambda=9$ and $-1$. Real, although the entries are imaginary.`], 0),
    part([r`Sistem kuantum mulai di keadaan 1 dan berubah menurut $e^{-iHt}$. Berapa peluang terbesar ditemukan di keadaan 2?`, r`A quantum system starts in state 1 and evolves by $e^{-iHt}$. What is the largest probability of finding it in state 2?`], '', 0.36, [r`$e^{-iHt}=e^{-4it}(\cos5t\,I-\frac i5\sin5t\,M)$. Peluangnya $\frac{9}{25}\sin^25t$, paling besar 0.36. Makin jauh beda energi diagonalnya (0 dan 8), makin sulit berpindah.`, r`$e^{-iHt}=e^{-4it}(\cos5t\,I-\frac i5\sin5t\,M)$. The probability is $\frac{9}{25}\sin^25t$, at most 0.36. The further apart the diagonal energies (0 and 8), the harder it is to switch.`]),
    part([r`Kapan pertama kali peluang itu tercapai?`, r`When is it first reached?`], '', PI / 10, [r`$5t=\frac\pi2$. Dibanding diagonal yang sama ($3t=\frac\pi2$), osilasinya lebih cepat tapi lebih dangkal. Ini osilasi Rabi yang nggak tepat resonansi.`, r`$5t=\frac\pi2$. Compared with equal diagonal entries ($3t=\frac\pi2$), the oscillation is faster but shallower. This is an off-resonance Rabi oscillation.`])),

];

const BEYOND = [
  exam('la-x-svd', 'la-svd', 30, ['Regang, kompres, dan balik', 'Stretch, compress and invert'],
    [r`$A=\begin{bmatrix}4&0\\3&5\end{bmatrix}$. Di dua bagian terakhir, matriksnya besar.`, r`$A=\begin{bmatrix}4&0\\3&5\end{bmatrix}$. In the last two parts the matrices are large.`], {},
    [r`$A^TA=\begin{bmatrix}25&15\\15&25\end{bmatrix}$.`, r`$A^TA=\begin{bmatrix}25&15\\15&25\end{bmatrix}$.`],
    part([r`Nilai singular terbesar?`, r`The largest singular value?`], '', sqrt(40), [r`Nilai eigen $A^TA$: 40 dan 10. $\sigma_1=\sqrt{40}=6.32$.`, r`Eigenvalues of $A^TA$: 40 and 10. $\sigma_1=\sqrt{40}=6.32$.`]),
    part([r`Seberapa dekat matriks singular yang terdekat (norma 2)?`, r`How far is the nearest singular matrix (2-norm)?`], '', sqrt(10), [r`Singular berarti rank $\le1$, dan Eckart-Young memberi jarak $\sigma_2=\sqrt{10}=3.16$. Determinannya 20 nggak memberi tahu ini.`, r`Singular means rank $\le1$, and Eckart-Young gives the distance $\sigma_2=\sqrt{10}=3.16$. The determinant, 20, does not tell you this.`]),
    part([r`$\lVert b\rVert=1$. Berapa panjang terbesar solusi $Ax=b$?`, r`$\lVert b\rVert=1$. How long can the solution of $Ax=b$ be?`], '', 1 / sqrt(10), [r`$\lVert A^{-1}\rVert=\frac{1}{\sigma_2}=0.316$.`, r`$\lVert A^{-1}\rVert=\frac{1}{\sigma_2}=0.316$.`]),
    part([r`Foto $1000\times800$ disimpan dengan rank 50. Berapa persen dari penyimpanan aslinya?`, r`A $1000\times800$ picture is stored at rank 50. What percentage of the original storage is that?`], '%', (100 * 50 * 1801) / 8e5, [r`Tiap suku butuh $1000+800+1$ angka: $\frac{50\cdot1801}{800\,000}=11.3\%$.`, r`Each term needs $1000+800+1$ numbers: $\frac{50\cdot1801}{800\,000}=11.3\%$.`]),
    part([r`Sebuah matriks sangat besar punya $\sigma_k=\frac1k$. Berapa galat relatif rank 10 dalam norma Frobenius, $\sqrt{\sum_{k>10}\sigma_k^2/\sum\sigma_k^2}$?`, r`A very large matrix has $\sigma_k=\frac1k$. What is the relative error of rank 10 in the Frobenius norm, $\sqrt{\sum_{k>10}\sigma_k^2/\sum\sigma_k^2}$?`], '', sqrt(1 - ([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].reduce((s, k) => s + 1 / (k * k), 0) * 6) / PI ** 2), [r`$\sum\frac1{k^2}=\frac{\pi^2}{6}$ dan sepuluh suku pertama berjumlah 1.5498, jadi $\sqrt{1-\frac{1.5498}{1.6449}}=0.2405$. Spektrum yang turun lambat sulit dikompres.`, r`$\sum\frac1{k^2}=\frac{\pi^2}{6}$ and the first ten terms add up to 1.5498, so $\sqrt{1-\frac{1.5498}{1.6449}}=0.2405$. A slowly falling spectrum is hard to compress.`])),

  exam('la-x-ganti-basis', 'la-ganti-basis', 35, ['Ketika vektor eigennya kurang', 'When eigenvectors run short'],
    [r`$A=\begin{bmatrix}5&1\\-1&3\end{bmatrix}$. Di bagian berikutnya, $T(p)=x\,p'(x)$ bekerja pada polinom berderajat $\le4$, dan $B=\begin{bmatrix}0&1&2\\0&0&3\\0&0&0\end{bmatrix}$.`, r`$A=\begin{bmatrix}5&1\\-1&3\end{bmatrix}$. In later parts $T(p)=x\,p'(x)$ acts on polynomials of degree $\le4$, and $B=\begin{bmatrix}0&1&2\\0&0&3\\0&0&0\end{bmatrix}$.`], {},
    [r`$A=4I+N$ dengan $N^2=0$. Trace nggak bergantung pada basis. $B^3=0$.`, r`$A=4I+N$ with $N^2=0$. The trace does not depend on the basis. $B^3=0$.`],
    part([r`Isi kiri atas $A^5$?`, r`The top left entry of $A^5$?`], '', 2304, [r`$4^5+5\cdot4^4\cdot1=1024+1280$.`, r`$4^5+5\cdot4^4\cdot1=1024+1280$.`], 0),
    part([r`Isi kanan atas $e^{A}$?`, r`The top right entry of $e^{A}$?`], '', exp(4), [r`$e^A=e^4(I+N)$, dan $N_{12}=1$: $e^4=54.6$.`, r`$e^A=e^4(I+N)$, and $N_{12}=1$: $e^4=54.6$.`]),
    part([r`Trace $T$?`, r`The trace of $T$?`], '', 10, [r`$T(x^k)=kx^k$: monomialnya vektor eigen, dengan $\lambda=0,1,2,3,4$. Jumlahnya 10 di basis mana pun.`, r`$T(x^k)=kx^k$: the monomials are eigenvectors, with $\lambda=0,1,2,3,4$. The sum is 10 in any basis.`], 0),
    part([r`$\det(I+T)$?`, r`$\det(I+T)$?`], '', 120, [r`$1\cdot2\cdot3\cdot4\cdot5=5!$.`, r`$1\cdot2\cdot3\cdot4\cdot5=5!$.`], 0),
    part([r`$X+BX+XB^2=B$. Berapa isi kanan atas $X$?`, r`$X+BX+XB^2=B$. What is the top right entry of $X$?`], '', -1, [r`Dari tantangan di materi (IMC 2021, soal 1): $X=B-B^2$. $(B^2)_{13}=1\cdot3$, jadi $2-3=-1$.`, r`From the challenge in the lesson (IMC 2021, problem 1): $X=B-B^2$. $(B^2)_{13}=1\cdot3$, so $2-3=-1$.`], 0)),

  exam('la-x-numerik', 'la-numerik', 35, ['Angka yang hilang dan iterasi yang lambat', 'Lost digits and slow iterations'],
    [r`$A=\begin{bmatrix}1&2\\2&4.001\end{bmatrix}$ dan $b=(3,\,6.001)$, jadi $x=(1,1)$. Di dua bagian terakhir, $K_{20}$ punya 2 di diagonal dan $-1$ di sampingnya.`, r`$A=\begin{bmatrix}1&2\\2&4.001\end{bmatrix}$ and $b=(3,\,6.001)$, so $x=(1,1)$. In the last two parts $K_{20}$ has 2 on the diagonal and $-1$ beside it.`], {},
    [r`$\sigma_1\sigma_2=|\det A|$ dan $\sigma_1^2+\sigma_2^2=\sum a_{ij}^2$. $\lambda_k(K_n)=4\sin^2\frac{k\pi}{2(n+1)}$.`, r`$\sigma_1\sigma_2=|\det A|$ and $\sigma_1^2+\sigma_2^2=\sum a_{ij}^2$. $\lambda_k(K_n)=4\sin^2\frac{k\pi}{2(n+1)}$.`],
    part([r`$\kappa(A)$?`, r`$\kappa(A)$?`], '', (25.008001 + sqrt(25.008001 ** 2 - 4e-6)) / 2e-3, [r`$\sigma_1^2+\sigma_2^2=25.008$, $\sigma_1\sigma_2=0.001$. Karena $\sigma_2$ kecil, $\kappa\approx\frac{25.008}{0.001}=25\,008$.`, r`$\sigma_1^2+\sigma_2^2=25.008$, $\sigma_1\sigma_2=0.001$. Since $\sigma_2$ is tiny, $\kappa\approx\frac{25.008}{0.001}=25\,008$.`]),
    part([r`$b_2$ dibulatkan jadi 6.002. Berapa $x_1$ sekarang?`, r`$b_2$ is rounded to 6.002. What is $x_1$ now?`], '', -1, [r`Kurangi dua kali baris 1: $0.001y=0.002$, $y=2$, $x=3-4=-1$.`, r`Subtract twice row 1: $0.001y=0.002$, $y=2$, $x=3-4=-1$.`]),
    part([r`Berapa kali galat relatifnya diperbesar, dari $b$ ke $x$?`, r`By what factor was the relative error amplified, from $b$ to $x$?`], '', (sqrt(5) / sqrt(2)) / (0.001 / Math.hypot(3, 6.001)), [r`$\frac{\lVert(-2,1)\rVert}{\sqrt2}=1.58$ dibagi $\frac{0.001}{6.709}$: 10 600. Masih di bawah $\kappa$, seperti seharusnya.`, r`$\frac{\lVert(-2,1)\rVert}{\sqrt2}=1.58$ divided by $\frac{0.001}{6.709}$: 10,600. Below $\kappa$, as it must be.`]),
    part([r`Jacobi di $K_{20}$: berapa langkah supaya $\rho^k<10^{-6}$?`, r`Jacobi on $K_{20}$: how many steps until $\rho^k<10^{-6}$?`], '', ceil(-6 / log10(cos(PI / 21))), [r`$\rho=1-\frac{\lambda_1}{2}=\cos\frac{\pi}{21}=0.98883$. $k>\frac{6}{-\log_{10}\rho}\approx1230$. Eliminasi tridiagonal selesai dalam 20 langkah.`, r`$\rho=1-\frac{\lambda_1}{2}=\cos\frac{\pi}{21}=0.98883$. $k>\frac{6}{-\log_{10}\rho}\approx1230$. Tridiagonal elimination finishes in 20 steps.`]),
    part([r`$\kappa(K_{20})$?`, r`$\kappa(K_{20})$?`], '', 1 / Math.tan(PI / 42) ** 2, [r`$\frac{\sin^2(20\pi/42)}{\sin^2(\pi/42)}=\cot^2\frac{\pi}{42}=178$. Gradien konjugat dijamin $2\left(\frac{\sqrt\kappa-1}{\sqrt\kappa+1}\right)^k<10^{-6}$ setelah 97 langkah, dan di aritmetika tepat paling banyak 20.`, r`$\frac{\sin^2(20\pi/42)}{\sin^2(\pi/42)}=\cot^2\frac{\pi}{42}=178$. Conjugate gradients guarantee $2\left(\frac{\sqrt\kappa-1}{\sqrt\kappa+1}\right)^k<10^{-6}$ after 97 steps, and in exact arithmetic need at most 20.`])),
];

const OLYMPIAD = [
  exam('la-x-hadamard', 'la-qr', 45, ['Papan plus minus', 'A board of plus and minus'],
    [r`Matriks $H$ berukuran $n\times n$. Setiap isinya $+1$ atau $-1$, dan setiap dua baris yang berbeda saling tegak lurus, artinya hasil kali titiknya nol. Matriks seperti ini disebut **matriks Hadamard**. Contoh untuk $n=2$ adalah

$$\begin{pmatrix}1&1\\1&-1\end{pmatrix}$$

Matriks seperti ini juga ada untuk $n=4$ dan $n=16$.

Soal aslinya: misalkan $H$ punya sebuah **submatriks** $a\times b$, yaitu isi di $a$ baris dan $b$ kolom yang dipilih, yang seluruhnya $+1$. Baris dan kolomnya tidak harus bersebelahan. Buktikan bahwa $ab\le n$.

Buktinya ada di pembahasan (a). Bagian (b) sampai (d) kami tambahkan.`, r`The matrix $H$ has the size $n\times n$. Each of its entries is $+1$ or $-1$, and every two different rows are perpendicular, which means that their dot product is zero. Such a matrix is called a **Hadamard matrix**. An example for $n=2$ is

$$\begin{pmatrix}1&1\\1&-1\end{pmatrix}$$

Matrices of this kind also exist for $n=4$ and $n=16$.

The original problem: suppose that $H$ has an $a\times b$ **submatrix**, the entries in $a$ chosen rows and $b$ chosen columns, that consists entirely of $+1$. The rows and columns need not be adjacent. Prove that $ab\le n$.

The proof is in the solution of (a). Parts (b) to (d) were added by us.`],
    src(r`Putnam 2005, A4 (ditulis ulang; (b) sampai (d) ditambahkan)`, BARBEAU),
    [r`Dari syaratnya $HH^T=nI$, jadi $\frac H{\sqrt n}$ matriks ortogonal dan tidak mengubah panjang vektor. Kalikan $H$ dari kiri dan kanan dengan vektor yang isinya hanya 0 dan 1, lalu pakai ketaksamaan Cauchy-Schwarz: $\lvert u\cdot w\rvert\le\lVert u\rVert\,\lVert w\rVert$.`, r`The condition gives $HH^T=nI$, so $\frac H{\sqrt n}$ is an orthogonal matrix and does not change the length of vectors. Multiply $H$ from the left and the right by vectors that contain only 0 and 1, then use the Cauchy-Schwarz inequality: $\lvert u\cdot w\rvert\le\lVert u\rVert\,\lVert w\rVert$.`],
    part([r`Misalkan $n=16$, dan sebuah submatriks $a\times b$ seluruhnya $+1$ dengan $a=4$. Berapa $b$ paling besar?`, r`Let $n=16$, and let an $a\times b$ submatrix consist entirely of $+1$, with $a=4$. How large can $b$ be?`], '', 4, [r`**Bukti $ab\le n$.** Ambil vektor $u$ yang isinya 1 di $a$ baris yang dipilih dan 0 di yang lain. Ambil $v$ dengan 1 di $b$ kolom yang dipilih dan 0 di yang lain. Hasil $u^THv$ adalah jumlah semua isi submatriks itu, yaitu $ab$.

Panjang vektornya $\lVert u\rVert=\sqrt a$ dan $\lVert v\rVert=\sqrt b$. Karena $\frac H{\sqrt n}$ ortogonal, $\lVert Hv\rVert=\sqrt n\,\sqrt b$. Menurut Cauchy-Schwarz

$$ab=u^T(Hv)\le\lVert u\rVert\,\lVert Hv\rVert=\sqrt{a\,n\,b}$$

Kuadratkan dan bagi dengan $ab$: $ab\le n$. $\blacksquare$

**Di sini.** $4b\le16$, jadi $b\le4$. Nilai itu tercapai: matriks Hadamard $16\times16$ yang dibuat dengan cara Sylvester, yaitu dengan mengulang pola $\begin{pmatrix}H&H\\H&-H\end{pmatrix}$, punya blok $4\times4$ seperti itu.`, r`**Proof of $ab\le n$.** Take the vector $u$ with 1 in the $a$ chosen rows and 0 in the others. Take $v$ with 1 in the $b$ chosen columns and 0 in the others. The product $u^THv$ is the sum of all entries of the submatrix, which is $ab$.

The lengths of the vectors are $\lVert u\rVert=\sqrt a$ and $\lVert v\rVert=\sqrt b$. Since $\frac H{\sqrt n}$ is orthogonal, $\lVert Hv\rVert=\sqrt n\,\sqrt b$. By Cauchy-Schwarz

$$ab=u^T(Hv)\le\lVert u\rVert\,\lVert Hv\rVert=\sqrt{a\,n\,b}$$

Square this and divide by $ab$: $ab\le n$. $\blacksquare$

**Here.** $4b\le16$, so $b\le4$. This value is reached: the $16\times16$ Hadamard matrix made by Sylvester's method, by repeating the pattern $\begin{pmatrix}H&H\\H&-H\end{pmatrix}$, has such a $4\times4$ block.`], 0),
    part([r`Berapa $\lvert\det H\rvert$ untuk $n=4$?`, r`What is $\lvert\det H\rvert$ for $n=4$?`], '', 16, [r`Ambil determinan dari $HH^T=nI$. Di kiri $\det H\cdot\det H^T=(\det H)^2$, dan di kanan $n^n$. Jadi $\lvert\det H\rvert=n^{n/2}=4^2=16$.

Nilai ini juga yang terbesar untuk semua matriks $4\times4$ yang isinya $\pm1$. Nilai mutlak determinan adalah volume balok miring yang rusuknya baris-baris matriks itu, dan volumenya paling besar kalau semua rusuknya tegak lurus. Ini ketaksamaan Hadamard.`, r`Take the determinant of $HH^T=nI$. The left side is $\det H\cdot\det H^T=(\det H)^2$, and the right side is $n^n$. So $\lvert\det H\rvert=n^{n/2}=4^2=16$.

This is also the largest value for all $4\times4$ matrices with entries $\pm1$. The absolute value of a determinant is the volume of the slanted box whose edges are the rows of the matrix, and this volume is largest if all edges are perpendicular. This is Hadamard's inequality.`], 0),
    part([r`Berapa jumlah semua isi $H$ yang paling besar untuk $n=16$?`, r`How large can the sum of all entries of $H$ be for $n=16$?`], '', 64, [r`Tulis $\mathbf1$ untuk vektor yang semua isinya 1. Panjangnya $\sqrt n$, dan jumlah semua isi $H$ adalah $\mathbf1^TH\,\mathbf1$. Seperti di (a)

$$\mathbf1^TH\,\mathbf1\le\sqrt n\cdot\sqrt n\cdot\sqrt n=n^{3/2}=64$$

Kesamaan memerlukan $H\,\mathbf1$ searah dengan $\mathbf1$, jadi setiap baris harus berjumlah sama, yaitu 4. Contohnya bisa dibuat dari matriks $4\times4$ yang diagonalnya $-1$ dan isi lainnya $+1$. Ganti setiap isinya dengan matriks itu sendiri dikali isi tersebut. Hasilnya matriks Hadamard $16\times16$ dengan jumlah baris $2\cdot2=4$.`, r`Write $\mathbf1$ for the vector whose entries are all 1. Its length is $\sqrt n$, and the sum of all entries of $H$ is $\mathbf1^TH\,\mathbf1$. As in (a)

$$\mathbf1^TH\,\mathbf1\le\sqrt n\cdot\sqrt n\cdot\sqrt n=n^{3/2}=64$$

Equality needs $H\,\mathbf1$ to point along $\mathbf1$, so every row must have the same sum, which is 4. An example can be made from the $4\times4$ matrix with $-1$ on the diagonal and $+1$ elsewhere. Replace each of its entries by the matrix itself times that entry. The result is a $16\times16$ Hadamard matrix with row sums $2\cdot2=4$.`], 0),
    part([r`Sebuah pesan berisi 16 bilangan, $x$, dikirim sebagai $y=\frac H4x$ dengan $H$ berukuran $16\times16$. Di jalan satu bilangan di $y$ terkena galat sebesar 1. Penerima menghitung kembali $x$ dengan inversnya. Berapa galat terbesar di satu bilangan hasilnya?`, r`A message of 16 numbers, $x$, is sent as $y=\frac H4x$ with $H$ of size $16\times16$. On the way one number in $y$ picks up an error of 1. The receiver computes $x$ again with the inverse. What is the largest error in any one number of the result?`], '', 0.25, [r`Matriks $\frac H4$ ortogonal, jadi inversnya $\frac{H^T}4$. Galatnya adalah vektor dengan satu isi 1. Kalau dikali $\frac{H^T}4$, hasilnya satu kolom matriks itu, dan semua isinya $\pm\frac14$.

Jadi galat yang besar di satu tempat tersebar rata menjadi galat kecil di semua tempat. Wahana Mariner 9 mengirim foto Mars dengan sandi yang dibuat dari matriks Hadamard $32\times32$, karena alasan yang serupa.`, r`The matrix $\frac H4$ is orthogonal, so its inverse is $\frac{H^T}4$. The error is a vector with a single entry 1. Multiplied by $\frac{H^T}4$ it gives one column of that matrix, and all its entries are $\pm\frac14$.

So a large error in one place is spread evenly into small errors everywhere. The spacecraft Mariner 9 sent its pictures of Mars with a code made from a $32\times32$ Hadamard matrix, for a similar reason.`])),

  exam('la-x-cermin', 'la-eigen', 45, ['Putaran bertemu cermin', 'A rotation meets a mirror'],
    [r`Matriks real $Q$ disebut **ortogonal** kalau $Q^TQ=I$. Matriks seperti ini tidak mengubah panjang dan sudut. Untuk vektor satuan $u$, matriks

$$P=I-2uu^T$$

adalah sebuah **cermin**: ia membalik arah $u$ dan tidak mengubah semua vektor yang tegak lurus $u$.

Soal aslinya: misalkan $Q$ ortogonal berukuran $n\times n$, dan 1 **bukan** nilai eigen $Q$. Buktikan bahwa 1 adalah nilai eigen $PQ$. Dengan kata lain, kalau $Q$ tidak punya arah yang diam, maka $Q$ yang diikuti cermin selalu punya arah yang diam.

**Contoh kita.** Di ruang empat dimensi, $Q$ memutar bidang $(x_1,x_2)$ sebesar $30°$ dan bidang $(x_3,x_4)$ sebesar $90°$. Cerminnya memakai $u=\frac1{\sqrt2}(1,0,1,0)$.`, r`A real matrix $Q$ is called **orthogonal** if $Q^TQ=I$. Such a matrix does not change lengths and angles. For a unit vector $u$, the matrix

$$P=I-2uu^T$$

is a **mirror**: it reverses the direction $u$ and does not change any vector perpendicular to $u$.

The original problem: let $Q$ be orthogonal of size $n\times n$, and let 1 **not** be an eigenvalue of $Q$. Prove that 1 is an eigenvalue of $PQ$. In other words, if $Q$ has no direction that stays fixed, then $Q$ followed by a mirror always has one.

**Our example.** In four-dimensional space, $Q$ rotates the $(x_1,x_2)$ plane by $30°$ and the $(x_3,x_4)$ plane by $90°$. The mirror uses $u=\frac1{\sqrt2}(1,0,1,0)$.`],
    src(r`Putnam 2019, B3 (ditulis ulang; contoh dengan angka ditambahkan, buktinya di (b))`, KEDLAYA),
    [r`Bandingkan determinan $Q$ dan $PQ$. Determinan adalah hasil kali semua nilai eigen, dan nilai eigen matriks ortogonal real yang tidak real selalu datang berpasangan.`, r`Compare the determinants of $Q$ and $PQ$. The determinant is the product of all eigenvalues, and the non-real eigenvalues of a real orthogonal matrix always come in pairs.`],
    part([r`Periksa dahulu syaratnya: 1 bukan nilai eigen $Q$ persis kalau $\det(I-Q)\ne0$. Berapa $\det(I-Q)$ untuk contoh kita?`, r`First check the condition: 1 is not an eigenvalue of $Q$ exactly if $\det(I-Q)\ne0$. What is $\det(I-Q)$ for our example?`], '', (2 - 2 * cos(30 * deg)) * 2, [r`Putaran sebuah bidang sebesar $\theta$ punya nilai eigen $e^{i\theta}$ dan $e^{-i\theta}$. Sumbangannya ke $\det(I-Q)$ adalah

$$(1-e^{i\theta})(1-e^{-i\theta})=2-2\cos\theta$$

Untuk $30°$ itu 0.268, dan untuk $90°$ itu 2. Hasil kalinya 0.536. Itu tidak nol, jadi syaratnya terpenuhi.`, r`The rotation of a plane by $\theta$ has the eigenvalues $e^{i\theta}$ and $e^{-i\theta}$. Its contribution to $\det(I-Q)$ is

$$(1-e^{i\theta})(1-e^{-i\theta})=2-2\cos\theta$$

For $30°$ this is 0.268, and for $90°$ it is 2. The product is 0.536. It is not zero, so the condition holds.`]),
    part([r`Berapa $\det(PQ)$ untuk contoh kita? Lalu buktikan pernyataan umumnya.`, r`What is $\det(PQ)$ for our example? Then prove the general statement.`], '', -1, [r`**Contohnya.** Cermin $P$ punya nilai eigen $-1$ sekali (arah $u$) dan 1 untuk semua arah yang lain, jadi $\det P=-1$. Sebuah putaran punya determinan 1. Maka $\det(PQ)=-1$.

**Bukti umum.** Nilai eigen matriks ortogonal real punya besar 1. Yang tidak real berpasangan, $\lambda$ dengan $\bar\lambda$, dan hasil kalinya 1. Yang real hanya bisa 1 atau $-1$.

Misalkan sebuah matriks ortogonal $n\times n$ tidak punya nilai eigen 1. Tulis $m$ untuk banyaknya nilai eigen $-1$. Nilai eigen lainnya berpasangan, jadi $n-m$ genap, dan determinannya $(-1)^m=(-1)^n$.

Menurut syaratnya $Q$ tidak punya nilai eigen 1, jadi $\det Q=(-1)^n$. Maka $\det(PQ)=-(-1)^n$. Kalau $PQ$ juga tidak punya nilai eigen 1, determinannya harus $(-1)^n$, dan itu bertentangan. Jadi 1 adalah nilai eigen $PQ$. $\blacksquare$`, r`**The example.** The mirror $P$ has the eigenvalue $-1$ once (the direction $u$) and 1 for all other directions, so $\det P=-1$. A rotation has determinant 1. Hence $\det(PQ)=-1$.

**General proof.** The eigenvalues of a real orthogonal matrix have absolute value 1. Those that are not real come in pairs, $\lambda$ with $\bar\lambda$, and their product is 1. The real ones can only be 1 or $-1$.

Suppose an orthogonal $n\times n$ matrix does not have the eigenvalue 1. Write $m$ for the number of eigenvalues $-1$. The other eigenvalues are in pairs, so $n-m$ is even, and the determinant is $(-1)^m=(-1)^n$.

By assumption $Q$ does not have the eigenvalue 1, so $\det Q=(-1)^n$. Hence $\det(PQ)=-(-1)^n$. If $PQ$ also did not have the eigenvalue 1, its determinant would have to be $(-1)^n$, which is a contradiction. So 1 is an eigenvalue of $PQ$. $\blacksquare$`], 0),
    part([r`Berapa trace $PQ$ untuk contoh kita, yaitu jumlah isi diagonalnya?`, r`What is the trace of $PQ$ for our example, the sum of its diagonal entries?`], '', cos(30 * deg), [r`Uraikan $PQ=Q-2uu^TQ$. Trace dari $uu^TQ$ sama dengan bilangan $u^TQu$. Trace $Q$ adalah $2\cos30°+2\cos90°$, dan

$$u^TQu=\frac12(Q_{11}+Q_{33}+Q_{13}+Q_{31})=\frac12(\cos30°+\cos90°)$$

Jadi trace $PQ=2\cos30°-\cos30°=\cos30°=0.866$, karena $\cos90°=0$.`, r`Expand $PQ=Q-2uu^TQ$. The trace of $uu^TQ$ equals the number $u^TQu$. The trace of $Q$ is $2\cos30°+2\cos90°$, and

$$u^TQu=\frac12(Q_{11}+Q_{33}+Q_{13}+Q_{31})=\frac12(\cos30°+\cos90°)$$

So the trace of $PQ$ is $2\cos30°-\cos30°=\cos30°=0.866$, because $\cos90°=0$.`]),
    part([r`Matriks $PQ$ punya satu arah yang diam, satu arah yang dibalik, dan satu bidang yang diputar. Berapa sudut putaran bidang itu, dalam derajat?`, r`The matrix $PQ$ has one direction that stays fixed, one that is reversed, and one plane that is rotated. By what angle is this plane rotated, in degrees?`], '°', Math.acos(cos(30 * deg) / 2) / deg, [r`Menurut (b) nilai eigen 1 ada. Determinannya $-1$, jadi $-1$ juga nilai eigen. Dua nilai eigen yang tersisa $e^{\pm i\theta}$. Trace adalah jumlah semua nilai eigen:

$$1-1+2\cos\theta=0.866\quad\Rightarrow\quad\theta=64.3°$$`, r`By (b) the eigenvalue 1 is present. The determinant is $-1$, so $-1$ is also an eigenvalue. The two eigenvalues that are left are $e^{\pm i\theta}$. The trace is the sum of all eigenvalues:

$$1-1+2\cos\theta=0.866\quad\Rightarrow\quad\theta=64.3°$$`])),

  exam('la-x-kosinus', 'la-basis', 40, ['Matriks dari kosinus', 'A matrix of cosines'],
    [r`Sebuah matriks $n\times n$ diisi baris demi baris dari kiri ke kanan dengan bilangan

$$\cos1,\ \cos2,\ \cos3,\ \dots,\ \cos n^2$$

Semua sudutnya dalam radian. Untuk $n=3$, misalnya, matriksnya

$$\begin{pmatrix}\cos1&\cos2&\cos3\\\cos4&\cos5&\cos6\\\cos7&\cos8&\cos9\end{pmatrix}$$

Tulis $d_n$ untuk determinannya. Soal aslinya: cari $\lim_{n\to\infty}d_n$. Jawabannya ada di pembahasan (b).

**Rank** sebuah matriks adalah banyaknya baris yang bebas linear. Kalau rank-nya kurang dari $n$, determinannya nol.`, r`An $n\times n$ matrix is filled row by row, from left to right, with the numbers

$$\cos1,\ \cos2,\ \cos3,\ \dots,\ \cos n^2$$

All angles are in radians. For $n=3$, for example, the matrix is

$$\begin{pmatrix}\cos1&\cos2&\cos3\\\cos4&\cos5&\cos6\\\cos7&\cos8&\cos9\end{pmatrix}$$

Write $d_n$ for its determinant. The original problem: find $\lim_{n\to\infty}d_n$. The answer is in the solution of (b).

The **rank** of a matrix is the number of linearly independent rows. If the rank is less than $n$, the determinant is zero.`],
    src(r`Putnam 2009, A3 (ditulis ulang; (a), (c), dan (d) ditambahkan)`, BARBEAU),
    [r`Pakai $\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta$, dengan $\alpha$ yang hanya bergantung pada baris dan $\beta$ yang hanya bergantung pada kolom. Setiap hasil kali "vektor kolom kali vektor baris" adalah matriks dengan rank 1.`, r`Use $\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta$, with $\alpha$ depending only on the row and $\beta$ only on the column. Every product "column vector times row vector" is a matrix of rank 1.`],
    part([r`Berapa $d_2$?`, r`What is $d_2$?`], '', (cos(3) - cos(1)) / 2, [r`Matriksnya $\begin{pmatrix}\cos1&\cos2\\\cos3&\cos4\end{pmatrix}$, jadi $d_2=\cos1\cos4-\cos2\cos3$. Dengan $\cos\alpha\cos\beta=\frac12\left(\cos(\alpha+\beta)+\cos(\alpha-\beta)\right)$:

$$d_2=\frac12(\cos5+\cos3)-\frac12(\cos5+\cos1)=\frac12(\cos3-\cos1)=-0.765$$`, r`The matrix is $\begin{pmatrix}\cos1&\cos2\\\cos3&\cos4\end{pmatrix}$, so $d_2=\cos1\cos4-\cos2\cos3$. With $\cos\alpha\cos\beta=\frac12\left(\cos(\alpha+\beta)+\cos(\alpha-\beta)\right)$:

$$d_2=\frac12(\cos5+\cos3)-\frac12(\cos5+\cos1)=\frac12(\cos3-\cos1)=-0.765$$`]),
    part([r`Berapa rank matriks itu untuk $n=8$? Lalu jawab soal aslinya.`, r`What is the rank of this matrix for $n=8$? Then answer the original problem.`], '', 2, [r`Isi di baris $i$ dan kolom $j$ adalah $\cos\left((i-1)n+j\right)$. Dengan rumus kosinus jumlah

$$\cos\left((i-1)n+j\right)=\cos\left((i-1)n\right)\cos j-\sin\left((i-1)n\right)\sin j$$

Jadi matriksnya $ab^T-cd^T$, dengan $a$ dan $c$ yang hanya bergantung pada baris dan $b$ dan $d$ yang hanya bergantung pada kolom. Setiap barisnya kombinasi dari dua vektor saja, $b^T$ dan $d^T$. Rank-nya paling besar 2, untuk setiap $n$. Untuk $n=8$ rank-nya tepat 2, karena baris pertama dan kedua tidak sebanding.

**Soal aslinya.** Untuk $n\ge3$ rank-nya kurang dari $n$, jadi $d_n=0$. Maka $\lim_{n\to\infty}d_n=0$. $\blacksquare$`, r`The entry in row $i$ and column $j$ is $\cos\left((i-1)n+j\right)$. By the formula for the cosine of a sum

$$\cos\left((i-1)n+j\right)=\cos\left((i-1)n\right)\cos j-\sin\left((i-1)n\right)\sin j$$

So the matrix is $ab^T-cd^T$, with $a$ and $c$ depending only on the row and $b$ and $d$ only on the column. Each of its rows is a combination of just two vectors, $b^T$ and $d^T$. Its rank is at most 2, for every $n$. For $n=8$ the rank is exactly 2, because the first and the second row are not proportional.

**The original problem.** For $n\ge3$ the rank is less than $n$, so $d_n=0$. Hence $\lim_{n\to\infty}d_n=0$. $\blacksquare$`], 0),
    part([r`Setiap isi matriks untuk $n=8$ dikuadratkan, jadi isinya $\cos^21,\cos^22,\dots,\cos^264$. Berapa rank-nya sekarang?`, r`Every entry of the matrix for $n=8$ is squared, so the entries are $\cos^21,\cos^22,\dots,\cos^264$. What is the rank now?`], '', 3, [r`Pakai $\cos^2\theta=\frac12+\frac12\cos2\theta$. Suku $\frac12$ memberi matriks yang semua isinya sama, dengan rank 1. Suku $\cos2\theta$ memberi dua matriks rank 1, seperti di (b). Jumlahnya 3.

Umumnya $\cos^m\theta$ memberi rank $m+1$. Itu sama dengan banyaknya fungsi $e^{ik\theta}$ yang berbeda di dalam uraiannya.`, r`Use $\cos^2\theta=\frac12+\frac12\cos2\theta$. The term $\frac12$ gives a matrix with all entries equal, of rank 1. The term $\cos2\theta$ gives two matrices of rank 1, as in (b). The total is 3.

In general $\cos^m\theta$ gives the rank $m+1$. This is the number of different functions $e^{ik\theta}$ in its expansion.`], 0),
    part([r`Sinyal $x[n]=2\cos(0.3n)+\cos(1.1n)+5$ disusun menjadi matriks $20\times20$ dengan isi $a_{ij}=x[i+j]$. Berapa rank-nya?`, r`The signal $x[n]=2\cos(0.3n)+\cos(1.1n)+5$ is arranged into a $20\times20$ matrix with the entries $a_{ij}=x[i+j]$. What is its rank?`], '', 5, [r`Setiap kosinus memberi rank 2, seperti di (b), karena $\cos(\omega i+\omega j)$ juga jumlah dua hasil kali. Konstanta 5 memberi rank 1. Frekuensinya berbeda-beda, jadi semuanya bebas linear: $2+2+1=5$.

Jadi rank matriks ini menghitung nada di dalam sinyal. Metode subruang seperti MUSIC dan ESPRIT memakai hal ini untuk mengukur frekuensi jauh lebih tajam daripada FFT.`, r`Every cosine gives rank 2, as in (b), because $\cos(\omega i+\omega j)$ is also a sum of two products. The constant 5 gives rank 1. The frequencies are different, so all of these are linearly independent: $2+2+1=5$.

So the rank of this matrix counts the tones in the signal. Subspace methods such as MUSIC and ESPRIT use this to measure frequencies much more sharply than an FFT.`], 0)),
];

export const MATH_EXAM_TOPICS = [
  ...CALCULUS_EXAM_TOPICS,
  ...MULTI_EXAM_TOPICS,
  { id: 'la-ruang', items: SPACES }, { id: 'la-ortogonal', items: ORTHOGONAL }, { id: 'la-nilai-eigen', items: EIGEN },
  { id: 'la-lanjut', items: BEYOND }, { id: 'la-olimpiade', items: OLYMPIAD },
  ...ODE_EXAM_TOPICS,
  ...COMPLEX_EXAM_TOPICS,
  ...PROB_EXAM_TOPICS,
  ...PY_EXAM_TOPICS,
  ...ALGO_EXAM_TOPICS,
];
