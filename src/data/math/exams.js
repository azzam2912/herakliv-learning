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
    [r`Perhatikan sistem tiga persamaan linear dengan tiga bilangan yang tidak diketahui, $x$, $y$, dan $z$:

$$\begin{bmatrix}1&2&-1\\2&3&1\\1&4&k\end{bmatrix}\begin{bmatrix}x\\y\\z\end{bmatrix}=\begin{bmatrix}1\\4\\c\end{bmatrix}$$

Setiap baris adalah persamaan sebuah bidang di ruang, dan sebuah solusi adalah titik yang terletak di ketiga bidang itu sekaligus. Bilangan $k$ dan $c$ bisa kita atur, seperti dua kenop: $k$ memiringkan bidang yang ketiga, dan $c$ menggesernya.

**Eliminasi** mengurangkan kelipatan satu baris dari baris yang lain, sampai setiap baris memuat satu bilangan lebih sedikit. **Pivot** adalah bilangan pertama yang tidak nol di setiap baris setelah eliminasi. Solusinya tunggal tepat kalau ada tiga pivot.

Bagian (a) sampai (d) saling melanjutkan. Bagian (e) memakai nilai $k$ dan $c$ yang baru.`, r`Consider a system of three linear equations with three unknown numbers, $x$, $y$ and $z$:

$$\begin{bmatrix}1&2&-1\\2&3&1\\1&4&k\end{bmatrix}\begin{bmatrix}x\\y\\z\end{bmatrix}=\begin{bmatrix}1\\4\\c\end{bmatrix}$$

Every row is the equation of a plane in space, and a solution is a point that lies on all three planes at once. We can set the numbers $k$ and $c$, like two knobs: $k$ tilts the third plane, and $c$ shifts it.

**Elimination** subtracts multiples of one row from the other rows, until each row contains one unknown fewer. A **pivot** is the first number that is not zero in each row after elimination. The solution is unique exactly if there are three pivots.

Parts (a) to (d) follow on from each other. Part (e) uses new values of $k$ and $c$.`], {},
    [r`Lakukan eliminasi dulu dengan $k$ dan $c$ sebagai huruf. Baris terakhirnya lalu hanya memuat $z$.`, r`Do the elimination first, with $k$ and $c$ as letters. The last row then contains only $z$.`],
    part([r`Untuk nilai $k$ yang mana sistemnya tidak punya solusi yang tunggal, apa pun nilai $c$?`, r`For which value of $k$ does the system fail to have a unique solution, whatever $c$ is?`], '', -7, [r`Kurangi baris 2 dengan dua kali baris 1: $-y+3z=2$. Kurangi baris 3 dengan baris 1: $2y+(k+1)z=c-1$.

Tambahkan dua kali baris 2 yang baru ke baris 3, supaya $y$ hilang:

$$(k+7)z=c+3$$

Pivot yang ketiga adalah $k+7$, dan ia hilang di $k=-7$.`, r`Subtract twice row 1 from row 2: $-y+3z=2$. Subtract row 1 from row 3: $2y+(k+1)z=c-1$.

Add twice the new row 2 to row 3, so that $y$ disappears:

$$(k+7)z=c+3$$

The third pivot is $k+7$, and it vanishes at $k=-7$.`], 0),
    part([r`Dengan $k$ dari bagian (a), untuk nilai $c$ yang mana sistemnya masih punya solusi?`, r`With the $k$ of part (a), for which value of $c$ does the system still have solutions?`], '', -3, [r`Baris terakhirnya menjadi $0=c+3$, jadi $c=-3$. Untuk nilai $c$ yang lain persamaan itu mustahil: ketiga bidangnya tidak punya titik bersama.`, r`The last row becomes $0=c+3$, so $c=-3$. For any other $c$ that equation is impossible: the three planes share no point.`], 0),
    part([r`Dengan $k$ dan $c$ itu solusinya membentuk sebuah garis, dan $z$ boleh dipilih bebas. Berapa $x$ untuk $z=2$?`, r`With that $k$ and $c$ the solutions form a line, and $z$ may be chosen freely. What is $x$ for $z=2$?`], '', -5, [r`Baris 2 memberi $y=3z-2$, dan baris 1 memberi $x=1-2y+z=5-5z$. Seluruh garisnya jadi

$$(x,y,z)=(5,-2,0)+z\,(-5,3,1)$$

Untuk $z=2$ kita dapat $y=4$ dan $x=-5$.`, r`Row 2 gives $y=3z-2$, and row 1 gives $x=1-2y+z=5-5z$. So the whole line is

$$(x,y,z)=(5,-2,0)+z\,(-5,3,1)$$

For $z=2$ we get $y=4$ and $x=-5$.`], 0),
    part([r`Berapa panjang $\sqrt{x^2+y^2+z^2}$ dari solusi yang terpendek di garis itu?`, r`What is the length $\sqrt{x^2+y^2+z^2}$ of the shortest solution on that line?`], '', sqrt(54 / 35), [r`Titik di garis yang terdekat ke titik asal tegak lurus ke arah garisnya, $(-5,3,1)$. Syaratnya

$$(5-5z)(-5)+(-2+3z)\cdot3+z=0,$$

yang memberi $35z=31$, jadi $z=\frac{31}{35}$.

Kuadrat panjangnya $29-62z+35z^2=29-\frac{31^2}{35}=\frac{54}{35}$, jadi panjangnya 1.242.`, r`The point on the line that is closest to the origin is perpendicular to the direction of the line, $(-5,3,1)$. The condition is

$$(5-5z)(-5)+(-2+3z)\cdot3+z=0,$$

which gives $35z=31$, so $z=\frac{31}{35}$.

The squared length is $29-62z+35z^2=29-\frac{31^2}{35}=\frac{54}{35}$, so the length is 1.242.`]),
    part([r`Sekarang $k=-6$ dan $c=0$. Berapa $x$? Perhatikan juga seberapa peka jawabannya terhadap $c$.`, r`Now $k=-6$ and $c=0$. What is $x$? Notice also how sensitive the answer is to $c$.`], '', -10, [r`Dari baris terakhir $z=\frac{c+3}{k+7}=3$. Lalu $y=3z-2=7$ dan $x=5-5z=-10$.

Rumus $z=\frac{c+3}{k+7}$ juga menunjukkan kepekaannya. Kalau $k$ dekat ke $-7$, penyebutnya kecil, dan perubahan kecil di $c$ menggeser jawabannya jauh. Bidang-bidangnya lalu hampir berpotongan di sebuah garis.`, r`From the last row $z=\frac{c+3}{k+7}=3$. Then $y=3z-2=7$ and $x=5-5z=-10$.

The formula $z=\frac{c+3}{k+7}$ also shows the sensitivity. If $k$ is near $-7$ the denominator is small, and a small change in $c$ moves the answer far. The planes then almost meet in a line.`], 0)),

  exam('la-x-lu', 'la-lu', 25, ['Tangga resistor dan jadwal komputer', 'A resistor ladder and a computer schedule'],
    [r`**Faktorisasi LU** menulis sebuah matriks sebagai $A=LU$. $U$ adalah matriks segitiga atas yang tersisa setelah eliminasi, dengan pivotnya di diagonal. $L$ adalah matriks segitiga bawah dengan 1 di diagonalnya, dan $\ell_{ij}$ adalah kelipatan baris $j$ yang dikurangkan dari baris $i$.

Bagian (a) sampai (c) memakai

$$K_4=\begin{bmatrix}2&-1&0&0\\-1&2&-1&0\\0&-1&2&-1\\0&0&-1&2\end{bmatrix}$$

Matriks ini muncul dari sebuah rangkaian: empat simpul berderet, dihubungkan oleh lima resistor 1 Ω. Resistor yang pertama menghubungkan simpul 1 ke tanah, dan yang terakhir menghubungkan simpul 4 ke tanah. Kalau $v$ berisi tegangan simpulnya dan $i$ berisi arus yang masuk dari luar ke setiap simpul, hukum arus Kirchhoff berbunyi $K_4v=i$.

Bagian (d) dan (e) tentang sebuah komputer yang memerlukan 8 s untuk LU dari sebuah matriks penuh berukuran $4000\times4000$. LU dari matriks $n\times n$ memerlukan sekitar $\frac{n^3}3$ perkalian. Setelah itu setiap ruas kanan yang baru memerlukan $n^2$ perkalian. Anggap waktunya sebanding dengan banyaknya perkalian.`, r`The **LU factorisation** writes a matrix as $A=LU$. $U$ is the upper triangular matrix left over after elimination, with the pivots on its diagonal. $L$ is a lower triangular matrix with 1s on its diagonal, and $\ell_{ij}$ is the multiple of row $j$ that is subtracted from row $i$.

Parts (a) to (c) use

$$K_4=\begin{bmatrix}2&-1&0&0\\-1&2&-1&0\\0&-1&2&-1\\0&0&-1&2\end{bmatrix}$$

This matrix comes from a circuit: four nodes in a row, joined by five 1 Ω resistors. The first resistor joins node 1 to ground, and the last joins node 4 to ground. If $v$ holds the node voltages and $i$ the currents that enter each node from outside, Kirchhoff's current law reads $K_4v=i$.

Parts (d) and (e) are about a computer that needs 8 s for the LU of a full matrix of size $4000\times4000$. The LU of an $n\times n$ matrix takes about $\frac{n^3}3$ multiplications. After that every new right-hand side takes $n^2$ multiplications. Assume that the time is proportional to the number of multiplications.`], {},
    [r`Di $K_4$ setiap pivot yang baru adalah $2-\frac1{\text{pivot sebelumnya}}$. Hasil kali semua pivot adalah determinannya.`, r`In $K_4$ every new pivot is $2-\frac1{\text{previous pivot}}$. The product of all pivots is the determinant.`],
    part([r`Berapa pivot yang terakhir dari $K_4$?`, r`What is the last pivot of $K_4$?`], '', 5 / 4, [r`Pivotnya berturut-turut $2$, $2-\frac12=\frac32$, $2-\frac23=\frac43$, dan $2-\frac34=\frac54$. Polanya $\frac{k+1}k$. Hasil kalinya $\det K_4=5$.`, r`The pivots are $2$, $2-\frac12=\frac32$, $2-\frac23=\frac43$ and $2-\frac34=\frac54$ in turn. The pattern is $\frac{k+1}k$. Their product is $\det K_4=5$.`]),
    part([r`Berapa isi $\ell_{43}$ dari $L$?`, r`What is the entry $\ell_{43}$ of $L$?`], '', -3 / 4, [r`Untuk menghilangkan $-1$ di baris 4, kita kurangkan baris 3 dikalikan $\frac{-1}{\text{pivot ke-3}}=\frac{-1}{4/3}=-\frac34$.`, r`To remove the $-1$ in row 4 we subtract row 3 times $\frac{-1}{\text{third pivot}}=\frac{-1}{4/3}=-\frac34$.`]),
    part([r`Arus 1 A masuk ke simpul 1, dan tidak ada arus dari luar ke simpul yang lain. Berapa tegangan simpul 1?`, r`A current of 1 A enters node 1, and no current enters the other nodes from outside. What is the voltage of node 1?`], 'V', 4 / 5, [r`Yang dicari adalah isi kiri atas dari $K_4^{-1}$. Menurut rumus kofaktor itu $\frac{\det K_3}{\det K_4}=\frac45$.

**Periksa dengan rangkaiannya.** Dari simpul 1 ada dua jalan ke tanah: satu resistor 1 Ω, dan empat resistor berderet, 4 Ω. Secara paralel $\frac{1\cdot4}{1+4}=\frac45$ Ω ✓`, r`We want the top left entry of $K_4^{-1}$. By the cofactor formula it is $\frac{\det K_3}{\det K_4}=\frac45$.

**Check with the circuit.** From node 1 there are two ways to ground: one 1 Ω resistor, and four resistors in series, 4 Ω. In parallel $\frac{1\cdot4}{1+4}=\frac45$ Ω ✓`]),
    part([r`LU dari matriks $4000\times4000$ itu sudah selesai. Berapa lama waktu untuk satu ruas kanan tambahan?`, r`The LU of that $4000\times4000$ matrix is finished. How long does one more right-hand side take?`], 's', 0.006, [r`Perbandingan pekerjaannya $\frac{n^2}{n^3/3}=\frac3n$. Jadi waktunya $8\cdot\frac3{4000}=0.006$ s, atau 6 ms. Karena itu sebuah faktorisasi disimpan kalau matriksnya dipakai berkali-kali.`, r`The ratio of the work is $\frac{n^2}{n^3/3}=\frac3n$. So the time is $8\cdot\frac3{4000}=0.006$ s, or 6 ms. That is why a factorisation is kept if the matrix is used many times.`]),
    part([r`Berapa lama LU dari sebuah matriks penuh dengan $n=8000$?`, r`How long does the LU of a full matrix with $n=8000$ take?`], 's', 64, [r`Dua kali ukuran berarti $2^3=8$ kali waktu: 64 s.

Untuk matriks tridiagonal seperti $K_n$ hanya ada satu bilangan untuk dihilangkan di setiap kolom. Waktunya lalu sebanding dengan $n$, dan hampir tidak terasa.`, r`Twice the size means $2^3=8$ times the time: 64 s.

For a tridiagonal matrix like $K_n$ there is only one number to remove in every column. The time then grows in proportion to $n$, and is hardly noticeable.`])),

  exam('la-x-nullspace', 'la-nullspace', 25, ['Semua solusi, lalu yang terpendek', 'All solutions, then the shortest'],
    [r`Perhatikan sistem $Ax=b$ dengan tiga persamaan dan empat bilangan yang tidak diketahui:

$$A=\begin{bmatrix}1&3&0&2\\2&6&1&7\\3&9&1&9\end{bmatrix},\qquad b=\begin{bmatrix}2\\3\\c\end{bmatrix}$$

**Rank** adalah banyaknya pivot. **Nullspace** adalah himpunan semua $x$ dengan $Ax=0$, dan dimensinya adalah banyaknya kolom dikurangi rank. **Ruang kolom** adalah himpunan semua $Ax$. Jadi $Ax=b$ punya solusi tepat kalau $b$ ada di ruang kolom.

Kalau satu solusi ditemukan, semua yang lain didapat dengan menambahkan vektor dari nullspace.`, r`Consider the system $Ax=b$ with three equations and four unknowns:

$$A=\begin{bmatrix}1&3&0&2\\2&6&1&7\\3&9&1&9\end{bmatrix},\qquad b=\begin{bmatrix}2\\3\\c\end{bmatrix}$$

The **rank** is the number of pivots. The **nullspace** is the set of all $x$ with $Ax=0$, and its dimension is the number of columns minus the rank. The **column space** is the set of all $Ax$. So $Ax=b$ has a solution exactly if $b$ is in the column space.

Once one solution is found, all others are obtained by adding vectors from the nullspace.`], {},
    [r`Bandingkan baris yang ketiga dari $A$ dengan jumlah dua baris yang pertama.`, r`Compare the third row of $A$ with the sum of the first two rows.`],
    part([r`Berapa dimensi dari nullspace $A$?`, r`What is the dimension of the nullspace of $A$?`], '', 2, [r`Kurangi baris 2 dengan dua kali baris 1: $(0,0,1,3)$. Baris 3 adalah jumlah baris 1 dan baris 2, jadi eliminasi mengubahnya menjadi nol. Pivotnya ada di kolom 1 dan 3, jadi ranknya 2, dan dimensinya $4-2=2$.`, r`Subtract twice row 1 from row 2: $(0,0,1,3)$. Row 3 is the sum of rows 1 and 2, so elimination turns it into zero. The pivots are in columns 1 and 3, so the rank is 2, and the dimension is $4-2=2$.`], 0),
    part([r`Untuk nilai $c$ yang mana $Ax=b$ punya solusi?`, r`For which value of $c$ does $Ax=b$ have a solution?`], '', 5, [r`Karena baris 3 adalah jumlah dua baris yang pertama, ruas kanannya harus memenuhi hal yang sama: $c=2+3=5$.`, r`Because row 3 is the sum of the first two rows, the right-hand side must satisfy the same: $c=2+3=5$.`], 0),
    part([r`Dengan $c$ itu, kita pilih $x_2=1$ dan $x_4=-1$. Berapa $x_3$?`, r`With that $c$, we choose $x_2=1$ and $x_4=-1$. What is $x_3$?`], '', 2, [r`Setelah eliminasi persamaannya $x_1=2-3x_2-2x_4$ dan $x_3=-1-3x_4$. Dengan $x_4=-1$ kita dapat $x_3=2$. Bilangan $x_2$ dan $x_4$ memang boleh dipilih bebas, karena kolomnya tidak punya pivot.`, r`After elimination the equations are $x_1=2-3x_2-2x_4$ and $x_3=-1-3x_4$. With $x_4=-1$ we get $x_3=2$. The numbers $x_2$ and $x_4$ may indeed be chosen freely, because their columns have no pivot.`], 0),
    part([r`Masih dengan $c$ itu, berapa panjang dari solusi yang terpendek?`, r`Still with that $c$, what is the length of the shortest solution?`], '', sqrt(3) / 2, [r`Solusi yang terpendek tegak lurus ke nullspace, karena bagian di dalam nullspace hanya menambah panjang. Basis nullspace-nya $(-3,1,0,0)$ dan $(-2,0,-3,1)$. Tegak lurus ke keduanya berarti $x_2=3x_1$ dan $x_4=2x_1+3x_3$.

Masukkan keduanya ke dua persamaan dari bagian (c): hasilnya $x=\frac14(1,3,-1,-1)$. Panjangnya $\frac{\sqrt{12}}4=0.866$.`, r`The shortest solution is perpendicular to the nullspace, because any part inside the nullspace only adds length. A basis of the nullspace is $(-3,1,0,0)$ and $(-2,0,-3,1)$. Being perpendicular to both means $x_2=3x_1$ and $x_4=2x_1+3x_3$.

Put both into the two equations of part (c): the result is $x=\frac14(1,3,-1,-1)$. Its length is $\frac{\sqrt{12}}4=0.866$.`]),
    part([r`Sekarang $b=(2,3,8)$, yang tidak punya solusi. Berapa jarak terkecil di antara $Ax$ dan $b$, kalau $x$ boleh apa saja?`, r`Now $b=(2,3,8)$, which has no solution. What is the smallest distance between $Ax$ and $b$, if $x$ may be anything?`], '', sqrt(3), [r`Ruang kolomnya adalah bidang $b_1+b_2-b_3=0$, menurut bagian (b). Jarak dari $(2,3,8)$ ke bidang itu

$$\frac{\lvert2+3-8\rvert}{\sqrt{1+1+1}}=\sqrt3=1.73$$`, r`The column space is the plane $b_1+b_2-b_3=0$, by part (b). The distance from $(2,3,8)$ to that plane is

$$\frac{\lvert2+3-8\rvert}{\sqrt{1+1+1}}=\sqrt3=1.73$$`])),

  exam('la-x-basis', 'la-basis', 30, ['Menghitung derajat kebebasan', 'Counting degrees of freedom'],
    [r`Sebuah **ruang vektor** adalah himpunan yang anggotanya boleh dijumlahkan dan dikalikan dengan bilangan, dan hasilnya tetap di dalam himpunan itu. Anggotanya tidak harus berupa anak panah: matriks dan polinom juga bisa.

**Dimensinya** adalah banyaknya bilangan yang bisa dipilih bebas untuk menentukan satu anggota. Kalau kita mulai dari sebuah ruang dan menambahkan syarat linear yang ruas kanannya nol, setiap syarat yang **bebas** dari syarat yang lain mengurangi dimensinya dengan satu.

Semua himpunan di bawah ini adalah ruang vektor, dengan bilangan real. Matriks $3\times3$ punya 9 isi, jadi ruang semuanya berdimensi 9. Polinom dengan derajat paling tinggi 6 punya 7 koefisien. **Trace** adalah jumlah isi di diagonal utama.`, r`A **vector space** is a set whose members may be added and multiplied by numbers, with results that stay in the set. Its members need not be arrows: matrices and polynomials work too.

Its **dimension** is the number of values that can be chosen freely to fix one member. If we start from a space and add linear conditions with right-hand side zero, every condition that is **independent** of the others lowers the dimension by one.

All sets below are vector spaces, over the real numbers. A $3\times3$ matrix has 9 entries, so the space of all of them has dimension 9. Polynomials of degree at most 6 have 7 coefficients. The **trace** is the sum of the entries on the main diagonal.`], {},
    [r`Hitung bilangan yang bebas, dan kurangi dengan banyaknya syarat yang bebas satu sama lain. Hati-hati dengan syarat yang mengikuti dari syarat yang lain.`, r`Count the free numbers, and subtract the number of conditions that are independent of each other. Watch for conditions that follow from the others.`],
    part([r`Berapa dimensi ruang matriks simetris $4\times4$ (dengan $a_{ij}=a_{ji}$) yang trace-nya nol?`, r`What is the dimension of the space of symmetric $4\times4$ matrices (with $a_{ij}=a_{ji}$) whose trace is zero?`], '', 9, [r`Matriks simetris ditentukan oleh diagonal dan segitiga di atasnya: $\frac{4\cdot5}2=10$ bilangan. Syarat trace menguranginya dengan satu: 9.

Dalam teori elastisitas matriks seperti ini mengubah bentuk sebuah benda tanpa mengubah volumenya.`, r`A symmetric matrix is fixed by its diagonal and the triangle above it: $\frac{4\cdot5}2=10$ numbers. The trace condition removes one: 9.

In the theory of elasticity such a matrix changes the shape of a body without changing its volume.`], 0),
    part([r`Berapa dimensi ruang polinom $p$ dengan derajat paling tinggi 6 yang memenuhi $p(1)=0$, $p'(1)=0$, dan $p(-1)=0$?`, r`What is the dimension of the space of polynomials $p$ of degree at most 6 that satisfy $p(1)=0$, $p'(1)=0$ and $p(-1)=0$?`], '', 4, [r`Syaratnya berarti bahwa $p$ habis dibagi $(x-1)^2(x+1)$. Jadi $p=(x-1)^2(x+1)\,q$, dengan $q$ polinom apa pun yang derajatnya paling tinggi 3. $q$ punya 4 koefisien.

Itu cocok dengan $7-3=4$: ketiga syaratnya bebas.`, r`The conditions mean that $p$ is divisible by $(x-1)^2(x+1)$. So $p=(x-1)^2(x+1)\,q$, with $q$ any polynomial of degree at most 3. $q$ has 4 coefficients.

That agrees with $7-3=4$: the three conditions are independent.`], 0),
    part([r`Berapa dimensi ruang matriks $3\times3$ yang ketiga jumlah barisnya dan ketiga jumlah kolomnya semua sama?`, r`What is the dimension of the space of $3\times3$ matrices whose three row sums and three column sums are all equal?`], '', 5, [r`Ada enam jumlah yang harus sama, jadi lima persamaan dari bentuk “sama dengan jumlah baris yang pertama”. Satu di antaranya mengikuti dari yang lain, karena jumlah semua baris selalu sama dengan jumlah semua kolom. Jadi hanya 4 syarat yang bebas, dan dimensinya $9-4=5$.`, r`Six sums must agree, so there are five equations of the form “equal to the first row sum”. One of them follows from the others, because the rows and the columns always have the same total. So only 4 conditions are independent, and the dimension is $9-4=5$.`], 0),
    part([r`Kita tambahkan syarat bahwa jumlah di kedua diagonal juga sama dengan jumlah itu. Matriks seperti ini disebut **persegi ajaib**. Berapa dimensi ruangnya?`, r`We add the condition that the sums along the two diagonals are equal to that sum as well. Such a matrix is called a **magic square**. What is the dimension of the space?`], '', 3, [r`Kedua syarat ini bebas dari yang sebelumnya: $5-2=3$. Jadi satu persegi ajaib $3\times3$ ditentukan oleh tiga bilangan. Isi di tengahnya selalu sepertiga dari jumlah itu.`, r`These two conditions are independent of the earlier ones: $5-2=3$. So a $3\times3$ magic square is fixed by three numbers. Its centre entry is always a third of that sum.`], 0),
    part([r`Berapa dimensi ruang matriks $X$ yang berukuran $3\times3$ dan memenuhi $DX=XD$, dengan $D$ matriks diagonal yang isinya 1, 1, 2?`, r`What is the dimension of the space of $3\times3$ matrices $X$ with $DX=XD$, where $D$ is the diagonal matrix with entries 1, 1, 2?`], '', 5, [r`Isi ke-$(i,j)$ dari $DX-XD$ adalah $(d_i-d_j)\,x_{ij}$. Jadi $x_{ij}$ harus nol kalau $d_i\ne d_j$, dan bebas kalau $d_i=d_j$. Yang tersisa adalah sebuah blok $2\times2$ dan sebuah blok $1\times1$: $4+1=5$.

Dalam mekanika kuantum hitungan ini menunjukkan besaran mana yang bisa diukur bersama dengan $D$ tanpa mengganggunya.`, r`Entry $(i,j)$ of $DX-XD$ is $(d_i-d_j)\,x_{ij}$. So $x_{ij}$ must be zero if $d_i\ne d_j$, and is free if $d_i=d_j$. What is left is a $2\times2$ block and a $1\times1$ block: $4+1=5$.

In quantum mechanics this count tells which quantities can be measured together with $D$ without disturbing it.`], 0)),

  exam('la-x-subruang', 'la-subruang', 30, ['Kubus resistor lewat subruang', 'The resistor cube through subspaces'],
    [r`Dua belas resistor, masing-masing 1 Ω, membentuk rusuk sebuah kubus. Kedelapan sudutnya adalah simpul rangkaian itu.

**Matriks insidensi** $A$ dari rangkaian ini punya satu baris untuk setiap rusuk dan satu kolom untuk setiap simpul, jadi ukurannya $12\times8$. Di setiap baris ada $+1$ di satu ujung rusuk dan $-1$ di ujung yang lain. Kalau $v$ berisi tegangan simpulnya, $Av$ berisi beda tegangan di setiap rusuk. Karena semua resistor 1 Ω, arus dari luar yang masuk ke simpul-simpulnya adalah $A^TAv$.

Matriks $A^TA$ untuk kubus punya nilai eigen $0,2,2,2,4,4,4,6$. Beri setiap sudut koordinat $(\pm1,\pm1,\pm1)$. Vektor eigennya lalu adalah hasil kali dari sebagian koordinat itu, dibagi $\sqrt8$ supaya panjangnya 1. Untuk hasil kali dari 0, 1, 2, atau 3 koordinat nilai eigennya 0, 2, 4, atau 6.

Tulis $q_\lambda$ untuk vektor eigennya, dan $e_a$ untuk vektor dengan 1 di simpul $a$ dan 0 di simpul yang lain. Hambatan di antara simpul $a$ dan $b$ lalu

$$R=\sum_{\lambda\ne0}\frac{\left(q_\lambda^T(e_a-e_b)\right)^2}\lambda$$`, r`Twelve resistors of 1 Ω each form the edges of a cube. Its eight corners are the nodes of the circuit.

The **incidence matrix** $A$ of this circuit has one row for every edge and one column for every node, so its size is $12\times8$. Every row has $+1$ at one end of the edge and $-1$ at the other end. If $v$ holds the node voltages, $Av$ holds the voltage difference over every edge. Because all resistors are 1 Ω, the currents entering the nodes from outside are $A^TAv$.

For the cube the matrix $A^TA$ has the eigenvalues $0,2,2,2,4,4,4,6$. Give every corner the coordinates $(\pm1,\pm1,\pm1)$. The eigenvectors are then the products of some of these coordinates, divided by $\sqrt8$ so that their length is 1. For a product of 0, 1, 2 or 3 coordinates the eigenvalue is 0, 2, 4 or 6.

Write $q_\lambda$ for the eigenvectors, and $e_a$ for the vector with 1 at node $a$ and 0 at the other nodes. The resistance between nodes $a$ and $b$ is then

$$R=\sum_{\lambda\ne0}\frac{\left(q_\lambda^T(e_a-e_b)\right)^2}\lambda$$`], {},
    [r`Sebuah vektor eigen menyumbang ke $R$ hanya kalau nilainya di $a$ dan di $b$ berbeda. Selisihnya lalu $\frac2{\sqrt8}$, dengan kuadrat $\frac12$.`, r`An eigenvector contributes to $R$ only if its values at $a$ and at $b$ differ. The difference is then $\frac2{\sqrt8}$, with square $\frac12$.`],
    part([r`Berapa rank dari matriks insidensi $A$?`, r`What is the rank of the incidence matrix $A$?`], '', 7, [r`$Av=0$ berarti tidak ada beda tegangan di rusuk mana pun. Karena semua simpul terhubung, semua tegangannya lalu sama. Jadi nullspace-nya berdimensi 1, dan ranknya $8-1=7$.`, r`$Av=0$ means that no edge has a voltage difference. Because all nodes are connected, all voltages are then equal. So the nullspace has dimension 1, and the rank is $8-1=7$.`], 0),
    part([r`Berapa banyak loop (jalan tertutup) yang bebas satu sama lain di rangkaian ini?`, r`How many loops (closed paths) that are independent of each other does this circuit have?`], '', 5, [r`Loop yang bebas dihitung oleh dimensi nullspace dari $A^T$: $m-r=12-7=5$, dengan $m$ banyaknya rusuk dan $r$ rank. Kubus punya 6 sisi, dan loop di sisi yang keenam mengikuti dari lima yang lain.`, r`Independent loops are counted by the dimension of the nullspace of $A^T$: $m-r=12-7=5$, with $m$ the number of edges and $r$ the rank. A cube has 6 faces, and the loop around the sixth follows from the other five.`], 0),
    part([r`Berapa hambatan di antara dua sudut yang berseberangan lewat pusat kubus?`, r`What is the resistance between two corners that are opposite through the centre of the cube?`], 'Ω', 5 / 6, [r`Di antara kedua sudut itu ketiga koordinatnya berganti tanda. Hasil kali dari koordinat yang banyaknya ganjil ikut berganti tanda, dan yang genap tidak. Jadi yang menyumbang adalah tiga vektor dengan $\lambda=2$ dan satu dengan $\lambda=6$:

$$R=\frac12\left(\frac32+\frac16\right)=\frac56\approx0.833$$`, r`Between those two corners all three coordinates change sign. Products of an odd number of coordinates change sign too, and those of an even number do not. So the contributions come from three vectors with $\lambda=2$ and one with $\lambda=6$:

$$R=\frac12\left(\frac32+\frac16\right)=\frac56\approx0.833$$`]),
    part([r`Berapa hambatan di antara kedua ujung dari satu rusuk?`, r`What is the resistance between the two ends of one edge?`], 'Ω', 7 / 12, [r`Sekarang hanya satu koordinat berganti tanda. Yang menyumbang adalah hasil kali yang memuat koordinat itu, dengan $\lambda=2,4,4,6$:

$$R=\frac12\left(\frac12+\frac14+\frac14+\frac16\right)=\frac7{12}\approx0.583$$

**Periksa.** Teorema Foster berkata bahwa jumlah hambatan ini di semua rusuk, untuk resistor 1 Ω, adalah $n-1$ dengan $n$ banyaknya simpul: $12\cdot\frac7{12}=7$ ✓`, r`Now only one coordinate changes sign. The contributions come from the products that contain that coordinate, with $\lambda=2,4,4,6$:

$$R=\frac12\left(\frac12+\frac14+\frac14+\frac16\right)=\frac7{12}\approx0.583$$

**Check.** Foster's theorem says that the sum of these resistances over all edges, for 1 Ω resistors, is $n-1$ with $n$ the number of nodes: $12\cdot\frac7{12}=7$ ✓`]),
    part([r`**Pohon rentang** adalah pilihan rusuk yang menghubungkan semua simpul tanpa satu pun loop. Berapa banyak pohon rentang yang dimiliki kubus? Teorema pohon matriks berkata bahwa banyaknya adalah hasil kali semua nilai eigen $A^TA$ yang tidak nol, dibagi dengan banyaknya simpul.`, r`A **spanning tree** is a choice of edges that connects all nodes without a single loop. How many spanning trees does the cube have? The matrix-tree theorem says that their number is the product of all nonzero eigenvalues of $A^TA$, divided by the number of nodes.`], '', 384, [r`$\frac18\cdot2^3\cdot4^3\cdot6=\frac{3072}8=384$.`, r`$\frac18\cdot2^3\cdot4^3\cdot6=\frac{3072}8=384$.`], 0)),
];

const ORTHOGONAL = [
  exam('la-x-proyeksi', 'la-proyeksi', 30, ['Titik mana yang paling berpengaruh', 'Which point matters most'],
    [r`Lima pengukuran memberi pasangan $(t,y)$ berikut:

| $t$ | 0 | 1 | 2 | 3 | 4 |
| $y$ | 1 | 2 | 2 | 4 | 6 |

**Garis terbaik** menurut kuadrat terkecil adalah garis yang membuat jumlah kuadrat galatnya, $\sum(y-\text{garis})^2$, sekecil mungkin. Di babnya kita dapatkan $0.6+1.2t$, dengan jumlah kuadrat galat 1.6.

Secara geometri, kelima nilai $y$ membentuk satu vektor di $\mathbb R^5$. Semua garis yang mungkin membentuk sebuah bidang di dalamnya, dan garis yang terbaik adalah **proyeksi** $y$ ke bidang itu. Matriks yang melakukannya, $P$, disebut matriks proyeksi.

Ditulis di sekeliling rata-rata $\bar t=2$, garisnya adalah $\bar y+c\,(t-\bar t)$. Vektor dari $1$ dan dari $t-2$ tegak lurus satu sama lain, jadi kedua koefisiennya bisa dihitung sendiri-sendiri.`, r`Five measurements give the following pairs $(t,y)$:

| $t$ | 0 | 1 | 2 | 3 | 4 |
| $y$ | 1 | 2 | 2 | 4 | 6 |

The **best line** in the sense of least squares is the line that makes the sum of its squared errors, $\sum(y-\text{line})^2$, as small as possible. In the chapter we found $0.6+1.2t$, with a sum of squared errors of 1.6.

Geometrically, the five values of $y$ form one vector in $\mathbb R^5$. All possible lines form a plane in it, and the best line is the **projection** of $y$ onto that plane. The matrix that does this, $P$, is called the projection matrix.

Written about the mean $\bar t=2$, the line is $\bar y+c\,(t-\bar t)$. The vectors of $1$ and of $t-2$ are perpendicular to each other, so the two coefficients can be computed separately.`], {},
    [r`Pakai fungsi yang saling tegak lurus di kelima titik: $1$, $t-2$, dan $(t-2)^2-2$. Koefisien di sebuah vektor $u$ adalah $\frac{u\cdot y}{u\cdot u}$.`, r`Use functions that are perpendicular to each other on the five points: $1$, $t-2$ and $(t-2)^2-2$. The coefficient on a vector $u$ is $\frac{u\cdot y}{u\cdot u}$.`],
    part([r`Kita buang titik dengan $t=2$ dan mencari garis terbaik untuk empat titik yang tersisa. Di mana garis itu memotong sumbu $y$?`, r`We drop the point with $t=2$ and look for the best line for the four remaining points. Where does that line cross the $y$ axis?`], '', 0.85, [r`Rata-rata $t$ tetap 2, dan titik itu punya $t-2=0$. Jadi kemiringannya tetap 1.2. Rata-rata $y$ menjadi $\frac{1+2+4+6}4=3.25$. Garisnya di $t=0$ bernilai $3.25-1.2\cdot2=0.85$.

Sebuah titik di tengah hanya menaikkan atau menurunkan garisnya. Ia tidak pernah memutarnya.`, r`The mean of $t$ stays 2, and that point has $t-2=0$. So the slope stays 1.2. The mean of $y$ becomes $\frac{1+2+4+6}4=3.25$. At $t=0$ the line has the value $3.25-1.2\cdot2=0.85$.

A point in the middle only raises or lowers the line. It never turns it.`]),
    part([r`Kembali ke lima titik. Kita cari parabola terbaik $c_0+c_1(t-2)+c_2\left((t-2)^2-2\right)$. Berapa $c_2$?`, r`Back to five points. We look for the best parabola $c_0+c_1(t-2)+c_2\left((t-2)^2-2\right)$. What is $c_2$?`], '', 2 / 7, [r`Di kelima titik $(t-2)^2-2$ bernilai $(2,-1,-2,-1,2)$. Vektor ini tegak lurus ke kedua vektor yang lain, jadi

$$c_2=\frac{2\cdot1-2-2\cdot2-4+2\cdot6}{4+1+4+1+4}=\frac4{14}=\frac27$$

Nilai $c_0$ dan $c_1$ sama seperti untuk garisnya.`, r`On the five points $(t-2)^2-2$ has the values $(2,-1,-2,-1,2)$. This vector is perpendicular to the other two, so

$$c_2=\frac{2\cdot1-2-2\cdot2-4+2\cdot6}{4+1+4+1+4}=\frac4{14}=\frac27$$

The values of $c_0$ and $c_1$ are the same as for the line.`]),
    part([r`Berapa jumlah kuadrat galat dari parabola yang terbaik itu?`, r`What is the sum of squared errors of that best parabola?`], '', 1.6 - 16 / 14, [r`Suku yang baru tegak lurus ke galat yang lama yang tersisa, jadi menurut Pythagoras jumlah kuadratnya berkurang dengan $c_2^2\cdot14$:

$$1.6-\frac4{49}\cdot14=1.6-\frac{16}{14}=0.457$$`, r`The new term is perpendicular to the error that remains, so by Pythagoras the sum of squares drops by $c_2^2\cdot14$:

$$1.6-\frac4{49}\cdot14=1.6-\frac{16}{14}=0.457$$`]),
    part([r`Kembali ke garis untuk lima titik. Kalau nilai $y$ yang diukur di $t=0$ naik dengan 1, dengan berapa nilai garisnya di $t=0$ naik?`, r`Back to the line for five points. If the measured value of $y$ at $t=0$ rises by 1, by how much does the value of the line at $t=0$ rise?`], '', 0.6, [r`Itu adalah isi $P_{11}$ dari matriks proyeksinya:

$$P_{11}=\frac15+\frac{(0-2)^2}{\sum(t-2)^2}=\frac15+\frac4{10}=0.6$$

Bilangan ini disebut **daya ungkit** dari titik itu. Untuk titik di tengah hanya 0.2, jadi titik di ujung paling berpengaruh. Jumlah semua daya ungkit adalah trace dari $P$, yaitu 2, banyaknya koefisien garisnya.`, r`That is the entry $P_{11}$ of the projection matrix:

$$P_{11}=\frac15+\frac{(0-2)^2}{\sum(t-2)^2}=\frac15+\frac4{10}=0.6$$

This number is called the **leverage** of that point. For the middle point it is only 0.2, so the points at the ends matter most. All leverages add up to the trace of $P$, which is 2, the number of coefficients of the line.`]),
    part([r`Misalkan setiap pengukuran $y$ punya derau yang bebas dengan simpangan baku $\sigma=0.5$. Berapa simpangan baku dari kemiringan garisnya?`, r`Suppose every measurement of $y$ has independent noise with standard deviation $\sigma=0.5$. What is the standard deviation of the slope of the line?`], '', 0.5 / sqrt(10), [r`Kemiringannya $c=\frac{\sum(t-2)\,y}{\sum(t-2)^2}$. Ragam dari jumlah suku yang bebas adalah jumlah ragamnya, jadi ragam $c$ adalah $\frac{\sigma^2}{\sum(t-2)^2}$, dan simpangan bakunya

$$\frac{0.5}{\sqrt{10}}=0.158$$

Kalau nilai $t$ dibuat lebih tersebar, penyebutnya naik, dan kemiringannya lebih teliti.`, r`The slope is $c=\frac{\sum(t-2)\,y}{\sum(t-2)^2}$. The variance of a sum of independent terms is the sum of their variances, so the variance of $c$ is $\frac{\sigma^2}{\sum(t-2)^2}$, and its standard deviation is

$$\frac{0.5}{\sqrt{10}}=0.158$$

If the values of $t$ are spread out more, the denominator grows, and the slope becomes more precise.`])),

  exam('la-x-qr', 'la-qr', 35, ['Meluruskan sudut yang patah', 'Smoothing a sharp corner'],
    [r`**Gram-Schmidt** mengubah sebuah basis menjadi basis yang vektornya saling tegak lurus dengan panjang 1. Hasilnya ditulis sebagai faktorisasi $A=QR$. Kolom $Q$ adalah vektor yang baru, dan $R$ adalah matriks segitiga atas yang mencatat langkah-langkahnya. Untuk dua kolom $a$ dan $b$, $r_{11}=\lVert a\rVert$, $r_{12}=\frac{a\cdot b}{\lVert a\rVert}$, dan $r_{22}$ adalah panjang dari bagian $b$ yang tegak lurus ke $a$. Bagian (a) memakai $a=(2,1,2)$ dan $b=(3,3,0)$.

Cara yang sama berlaku untuk fungsi. Di selang $[-1,1]$ kita pakai hasil kali dalam

$$\langle f,g\rangle=\int_{-1}^1f(t)\,g(t)\,dt$$

dan menyebut dua fungsi **ortogonal** kalau hasil kali dalamnya nol. **Polinom Legendre** yang pertama, $1$, $t$, dan $\frac12(3t^2-1)$, saling ortogonal, dengan kuadrat panjang $2$, $\frac23$, dan $\frac25$.

Di bagian (b) sampai (e) kita mendekati $f(t)=\lvert t\rvert$, yang punya sebuah sudut patah di $t=0$, dengan polinom. Yang **terbaik** adalah yang membuat $\int_{-1}^1(\lvert t\rvert-p(t))^2\,dt$ sekecil mungkin.`, r`**Gram-Schmidt** turns a basis into one whose vectors are perpendicular to each other and have length 1. The result is written as the factorisation $A=QR$. The columns of $Q$ are the new vectors, and $R$ is an upper triangular matrix that records the steps. For two columns $a$ and $b$, $r_{11}=\lVert a\rVert$, $r_{12}=\frac{a\cdot b}{\lVert a\rVert}$, and $r_{22}$ is the length of the part of $b$ that is perpendicular to $a$. Part (a) uses $a=(2,1,2)$ and $b=(3,3,0)$.

The same method works for functions. On the interval $[-1,1]$ we use the inner product

$$\langle f,g\rangle=\int_{-1}^1f(t)\,g(t)\,dt$$

and call two functions **orthogonal** if their inner product is zero. The first **Legendre polynomials**, $1$, $t$ and $\frac12(3t^2-1)$, are orthogonal to each other, with squared lengths $2$, $\frac23$ and $\frac25$.

In parts (b) to (e) we approximate $f(t)=\lvert t\rvert$, which has a sharp corner at $t=0$, by polynomials. The **best** one makes $\int_{-1}^1(\lvert t\rvert-p(t))^2\,dt$ as small as possible.`], {},
    [r`Koefisien di sebuah polinom Legendre $P$ adalah $\frac{\langle f,P\rangle}{\langle P,P\rangle}$. Fungsi $\lvert t\rvert$ genap, jadi koefisiennya di $t$ nol.`, r`The coefficient on a Legendre polynomial $P$ is $\frac{\langle f,P\rangle}{\langle P,P\rangle}$. The function $\lvert t\rvert$ is even, so its coefficient on $t$ is zero.`],
    part([r`Berapa $r_{22}$ di faktorisasi $QR$ dari matriks dengan kolom $a$ dan $b$?`, r`What is $r_{22}$ in the $QR$ factorisation of the matrix with the columns $a$ and $b$?`], '', 3, [r`$\lVert a\rVert=\sqrt{4+1+4}=3$ dan $r_{12}=\frac{6+3+0}3=3$. Menurut Pythagoras bagian $b$ yang tegak lurus ke $a$ punya kuadrat panjang $\lVert b\rVert^2-r_{12}^2=18-9=9$. Jadi $r_{22}=3$.`, r`$\lVert a\rVert=\sqrt{4+1+4}=3$ and $r_{12}=\frac{6+3+0}3=3$. By Pythagoras the part of $b$ perpendicular to $a$ has the squared length $\lVert b\rVert^2-r_{12}^2=18-9=9$. So $r_{22}=3$.`]),
    part([r`Garis yang mana yang paling baik mendekati $\lvert t\rvert$, dan berapa nilai $\int_{-1}^1(\lvert t\rvert-\text{garis})^2\,dt$ untuk garis itu? Berikan nilai integralnya.`, r`Which line approximates $\lvert t\rvert$ best, and what is $\int_{-1}^1(\lvert t\rvert-\text{line})^2\,dt$ for it? Give the value of the integral.`], '', 1 / 6, [r`Koefisien di $1$ adalah $\frac{\int\lvert t\rvert dt}2=\frac12$, dan koefisien di $t$ nol. Jadi garis terbaiknya datar, di ketinggian $\frac12$.

Menurut Pythagoras galatnya $\int t^2\,dt-\left(\frac12\right)^2\cdot2=\frac23-\frac12=\frac16$.`, r`The coefficient on $1$ is $\frac{\int\lvert t\rvert dt}2=\frac12$, and the coefficient on $t$ is zero. So the best line is flat, at the height $\frac12$.

By Pythagoras its error is $\int t^2\,dt-\left(\frac12\right)^2\cdot2=\frac23-\frac12=\frac16$.`]),
    part([r`Sekarang parabola yang terbaik. Berapa koefisien dari $t^2$-nya?`, r`Now the best parabola. What is its coefficient of $t^2$?`], '', 15 / 16, [r`Koefisien di $P_2=\frac12(3t^2-1)$ adalah

$$c_2=\frac52\int_{-1}^1\lvert t\rvert\,\frac{3t^2-1}2\,dt=\frac52\left(\frac34-\frac12\right)=\frac58$$

Di dalam $P_2$ koefisien $t^2$ adalah $\frac32$, jadi parabolanya punya $\frac32\cdot\frac58=\frac{15}{16}$.`, r`The coefficient on $P_2=\frac12(3t^2-1)$ is

$$c_2=\frac52\int_{-1}^1\lvert t\rvert\,\frac{3t^2-1}2\,dt=\frac52\left(\frac34-\frac12\right)=\frac58$$

Inside $P_2$ the coefficient of $t^2$ is $\frac32$, so the parabola has $\frac32\cdot\frac58=\frac{15}{16}$.`]),
    part([r`Berapa nilai $\int_{-1}^1(\lvert t\rvert-\text{parabola})^2\,dt$ untuk parabola yang terbaik itu?`, r`What is $\int_{-1}^1(\lvert t\rvert-\text{parabola})^2\,dt$ for that best parabola?`], '', 1 / 96, [r`Lagi menurut Pythagoras galatnya berkurang dengan $c_2^2\cdot\frac25$:

$$\frac16-\frac{25}{64}\cdot\frac25=\frac16-\frac5{32}=\frac1{96}$$

Itu enam belas kali lebih kecil daripada untuk garisnya.`, r`Again by Pythagoras the error drops by $c_2^2\cdot\frac25$:

$$\frac16-\frac{25}{64}\cdot\frac25=\frac16-\frac5{32}=\frac1{96}$$

That is sixteen times smaller than for the line.`]),
    part([r`Berapa nilai parabola yang terbaik itu di $t=0$, tempat sudut patahnya?`, r`What is the value of that best parabola at $t=0$, where the corner is?`], '', 3 / 16, [r`$\frac12+c_2P_2(0)=\frac12-\frac12\cdot\frac58=\frac3{16}=0.1875$, sedangkan nilai yang benar 0. Di sinilah galatnya terbesar, karena sebuah polinom tidak bisa punya sudut patah.`, r`$\frac12+c_2P_2(0)=\frac12-\frac12\cdot\frac58=\frac3{16}=0.1875$, while the true value is 0. This is where the error is largest, because a polynomial cannot have a corner.`])),

  exam('la-x-determinan', 'la-determinan', 35, ['Determinan tanpa kalkulator', 'Determinants without a calculator'],
    [r`**Determinan** sebuah matriks persegi mengatakan berapa kali volume diperbesar oleh matriks itu. Ia nol tepat kalau matriksnya **singular**, yaitu tidak punya invers.

Tiga aturan cukup untuk soal ini. Menambahkan kelipatan satu baris ke baris yang lain tidak mengubah determinannya. Determinan matriks segitiga adalah hasil kali isi diagonalnya. Dan $\det(AB)=\det A\cdot\det B$.

Setiap matriks di bawah ini punya pola, dan $a_{ij}$ berarti isi di baris $i$ dan kolom $j$, dihitung mulai dari 1. Menjabarkan determinan $6\times6$ memberi 720 suku, jadi carilah dulu operasi baris yang memakai polanya.`, r`The **determinant** of a square matrix says by how much the matrix magnifies volumes. It is zero exactly if the matrix is **singular**, that is, has no inverse.

Three rules are enough for this problem. Adding a multiple of one row to another does not change the determinant. The determinant of a triangular matrix is the product of its diagonal entries. And $\det(AB)=\det A\cdot\det B$.

Every matrix below has a pattern, and $a_{ij}$ means the entry in row $i$ and column $j$, counted from 1. Expanding a $6\times6$ determinant gives 720 terms, so look first for the row operation that uses the pattern.`], {},
    [r`Untuk bagian (a) dan (b), kurangi setiap baris dengan baris di bawahnya. Untuk (c) pakai $\gcd(i,j)=\sum\varphi(d)$, dijumlahkan untuk semua $d$ yang membagi $i$ dan $j$. Di sini $\varphi(d)$ adalah banyaknya bilangan dari 1 sampai $d$ yang tidak punya faktor bersama dengan $d$.`, r`For parts (a) and (b), subtract from every row the row below it. For (c) use $\gcd(i,j)=\sum\varphi(d)$, summed over all $d$ that divide $i$ and $j$. Here $\varphi(d)$ is how many of the numbers 1 to $d$ share no factor with $d$.`],
    part([r`Berapa determinan matriks $5\times5$ dengan $a_{ij}=\max(i,j)$, yaitu yang lebih besar dari $i$ dan $j$?`, r`What is the determinant of the $5\times5$ matrix with $a_{ij}=\max(i,j)$, the larger of $i$ and $j$?`], '', 5, [r`Baris $i$ dikurangi baris $i+1$ bernilai $i-(i+1)=-1$ di kolom $j\le i$, dan 0 di kolom yang lain. Lakukan itu untuk $i=1,2,3,4$. Hasilnya matriks segitiga bawah dengan diagonal $-1,-1,-1,-1,5$. Determinannya $(-1)^4\cdot5=5$.`, r`Row $i$ minus row $i+1$ is $i-(i+1)=-1$ in the columns $j\le i$, and 0 in the other columns. Do this for $i=1,2,3,4$. The result is lower triangular with the diagonal $-1,-1,-1,-1,5$. Its determinant is $(-1)^4\cdot5=5$.`], 0),
    part([r`Berapa determinan matriks $4\times4$ dengan $a_{ij}=\frac1{\max(i,j)}$?`, r`What is the determinant of the $4\times4$ matrix with $a_{ij}=\frac1{\max(i,j)}$?`], '', 1 / 576, [r`Cara yang sama memberi matriks segitiga bawah dengan diagonal $\frac1i-\frac1{i+1}=\frac1{i(i+1)}$ untuk $i=1,2,3$, dan $\frac14$ di akhir:

$$\frac12\cdot\frac16\cdot\frac1{12}\cdot\frac14=\frac1{576}$$`, r`The same method gives a lower triangular matrix with the diagonal $\frac1i-\frac1{i+1}=\frac1{i(i+1)}$ for $i=1,2,3$, and $\frac14$ at the end:

$$\frac12\cdot\frac16\cdot\frac1{12}\cdot\frac14=\frac1{576}$$`]),
    part([r`Berapa determinan matriks $6\times6$ dengan $a_{ij}=\gcd(i,j)$, faktor persekutuan terbesar dari $i$ dan $j$?`, r`What is the determinant of the $6\times6$ matrix with $a_{ij}=\gcd(i,j)$, the greatest common divisor of $i$ and $j$?`], '', 32, [r`Definisikan $E$ dengan $e_{id}=1$ kalau $d$ membagi $i$, dan 0 kalau tidak. Rumus di petunjuk lalu berbunyi $A=E\Phi E^T$, dengan $\Phi$ matriks diagonal berisi $\varphi(1),\dots,\varphi(6)$.

$E$ adalah segitiga bawah dengan 1 di diagonalnya, jadi $\det E=1$. Maka

$$\det A=\varphi(1)\cdots\varphi(6)=1\cdot1\cdot2\cdot2\cdot4\cdot2=32$$

Hasil ini ditemukan oleh Smith di tahun 1876.`, r`Define $E$ by $e_{id}=1$ if $d$ divides $i$, and 0 otherwise. The formula in the hint then reads $A=E\Phi E^T$, with $\Phi$ the diagonal matrix containing $\varphi(1),\dots,\varphi(6)$.

$E$ is lower triangular with 1s on its diagonal, so $\det E=1$. Hence

$$\det A=\varphi(1)\cdots\varphi(6)=1\cdot1\cdot2\cdot2\cdot4\cdot2=32$$

Smith found this result in 1876.`], 0),
    part([r`Berapa determinan matriks $6\times6$ dengan 3 di diagonal, 1 tepat di atas dan di bawah diagonal, dan 0 di tempat lain?`, r`What is the determinant of the $6\times6$ matrix with 3 on the diagonal, 1 directly above and below the diagonal, and 0 elsewhere?`], '', 377, [r`Tulis $D_n$ untuk determinan yang berukuran $n$. Jabarkan menurut baris yang terakhir: $D_n=3D_{n-1}-D_{n-2}$, dengan $D_1=3$ dan $D_2=8$. Berturut-turut kita dapat 3, 8, 21, 55, 144, 377.

Itu setiap bilangan Fibonacci yang kedua.`, r`Write $D_n$ for the determinant of size $n$. Expand along the last row: $D_n=3D_{n-1}-D_{n-2}$, with $D_1=3$ and $D_2=8$. In turn we get 3, 8, 21, 55, 144, 377.

These are every second Fibonacci number.`], 0),
    part([r`Sebuah matriks $5\times5$ punya $x$ di diagonal dan 1 di semua tempat lain. Ia singular untuk dua nilai $x$. Yang mana yang negatif?`, r`A $5\times5$ matrix has $x$ on the diagonal and 1 everywhere else. It is singular for two values of $x$. Which one is negative?`], '', -4, [r`Matriksnya $(x-1)I$ ditambah matriks yang semua isinya 1. Matriks yang kedua punya nilai eigen 5 (sekali) dan 0 (empat kali). Jadi

$$\det=(x-1)^4(x+4)$$

Di $x=1$ semua baris sama. Di $x=-4$ isi setiap baris berjumlah nol, jadi vektor $(1,1,1,1,1)$ ada di nullspace.`, r`The matrix is $(x-1)I$ plus the matrix with all entries 1. The second matrix has the eigenvalues 5 (once) and 0 (four times). So

$$\det=(x-1)^4(x+4)$$

At $x=1$ all rows are equal. At $x=-4$ the entries of every row add up to zero, so the vector $(1,1,1,1,1)$ is in the nullspace.`], 0)),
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
