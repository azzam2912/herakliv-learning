// Linear algebra 1–5: elimination, LU, vector spaces, the four subspaces. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const SPACES = [
lesson('la-eliminasi', 'la-ruang', 'Persamaan linear dan eliminasi ¦ Linear equations and elimination', 'Bab ini menjelaskan cara menyelesaikan banyak persamaan sekaligus dengan eliminasi, dan cara melihat setiap langkahnya sebagai perkalian matriks. ¦ This chapter explains how to solve many equations at once by elimination, and how to see each step as a matrix multiplication.', String.raw`
. Sebuah rangkaian dengan seribu simpul menghasilkan seribu [persamaan arus](#/circuits/lessons/kirchhoff), dengan seribu tegangan yang tidak diketahui. Komputer menyelesaikannya dengan cara yang sama seperti kita di sekolah: hapus satu variabel demi satu. Yang baru di bab ini adalah cara melihatnya, dan cara itu akan kita pakai di seluruh aljabar linear. ¦ A circuit with a thousand nodes gives a thousand [current equations](#/circuits/lessons/kirchhoff), with a thousand unknown voltages. A computer solves them the way we did at school: eliminate one variable after another. What is new in this chapter is the way of looking at it, and that way we shall use throughout linear algebra.
: Persamaan linear ¦ Linear equation :: persamaan yang hanya berisi variabel dikalikan bilangan, lalu dijumlahkan, seperti $x+2y+z=3$. Tidak ada $x^2$, $xy$ atau $\sin x$. ¦ an equation that contains only variables multiplied by numbers and then added, such as $x+2y+z=3$. There is no $x^2$, $xy$ or $\sin x$.
: Matriks dan vektor kolom ¦ Matrix and column vector :: matriks adalah tabel bilangan. Matriks $m\times n$ punya $m$ baris dan $n$ kolom. Vektor kolom adalah matriks dengan satu kolom. Kalau semua koefisien dikumpulkan di matriks $A$, semua yang dicari di vektor $x$ dan semua ruas kanan di vektor $b$, sistemnya ditulis $Ax=b$. ¦ a matrix is a table of numbers. An $m\times n$ matrix has $m$ rows and $n$ columns. A column vector is a matrix with one column. If all coefficients are collected in a matrix $A$, all unknowns in a vector $x$ and all right sides in a vector $b$, the system is written $Ax=b$.
= \begin{aligned}x+2y+z&=3\\2x+5y&=1\\-x+y+4z&=4\end{aligned}\qquad\Longleftrightarrow\qquad\underbrace{\begin{bmatrix}1&2&1\\2&5&0\\-1&1&4\end{bmatrix}}_{A}\begin{bmatrix}x\\y\\z\end{bmatrix}=\begin{bmatrix}3\\1\\4\end{bmatrix}
# Dua cara membaca Ax = b ¦ Two ways to read Ax = b
. **Per baris.** Setiap baris adalah satu persamaan. Dengan tiga variabel setiap persamaan adalah sebuah [bidang di ruang](#/math/lessons/mv-bidang), dan penyelesaiannya adalah titik tempat ketiga bidang bertemu. ¦ **By rows.** Each row is one equation. With three variables each equation is a [plane in space](#/math/lessons/mv-bidang), and the solution is the point where the three planes meet.
. **Per kolom.** Sebut kolom-kolom $A$ sebagai $\mathbf a_1,\mathbf a_2,\mathbf a_3$. Maka $Ax$ adalah $x\,\mathbf a_1+y\,\mathbf a_2+z\,\mathbf a_3$: sebuah campuran dari ketiga kolom, dengan takaran $x$, $y$ dan $z$. Pertanyaannya menjadi: campuran mana yang menghasilkan $\mathbf b$? ¦ **By columns.** Call the columns of $A$ $\mathbf a_1,\mathbf a_2,\mathbf a_3$. Then $Ax$ is $x\,\mathbf a_1+y\,\mathbf a_2+z\,\mathbf a_3$: a mixture of the three columns, in the amounts $x$, $y$ and $z$. The question becomes: which mixture gives $\mathbf b$?
: Kombinasi linear ¦ Linear combination :: nama resmi dari campuran seperti itu: beberapa vektor, masing-masing dikalikan sebuah bilangan, lalu dijumlahkan. ¦ the official name of such a mixture: several vectors, each multiplied by a number, and then added.
. Cara kedua terasa asing pada awalnya, tetapi itulah yang dipakai di bab-bab berikutnya. Pertanyaan "apakah ada penyelesaiannya?" berubah menjadi "apakah $\mathbf b$ termasuk vektor-vektor yang bisa dibuat dari kolom-kolom $A$?" ¦ The second way feels strange at first, but it is the one used in the following chapters. The question "is there a solution?" turns into "is $\mathbf b$ among the vectors that can be made from the columns of $A$?"
# Eliminasi ¦ Elimination
. Idenya: kurangkan kelipatan satu persamaan dari persamaan-persamaan di bawahnya, sampai setiap persamaan punya satu variabel lebih sedikit daripada yang di atasnya. Persamaan terakhir lalu hanya berisi satu variabel, dan dari sana kita bekerja kembali ke atas. ¦ The idea: subtract multiples of one equation from the equations below it, until each equation has one variable fewer than the one above. The last equation then contains only one variable, and from there we work back up.
: Pivot ¦ Pivot :: bilangan bukan nol pertama di sebuah baris setelah eliminasi. Dengan pivot itulah variabel di bawahnya dihapus. ¦ the first nonzero number in a row after elimination. It is the number used to eliminate the variable below it.
{= Selesaikan sistem di atas dengan eliminasi. ¦ Solve the system above by elimination.
. **Tulis hanya bilangannya.** Ruas kanannya kita taruh di belakang sebuah garis. Tabel ini disebut matriks yang diperluas. ¦ **Write only the numbers.** We put the right sides behind a bar. This table is called the augmented matrix.
. **Hapus $x$, lalu $y$.** Dari baris 2 kurangkan 2 kali baris 1. Ke baris 3 tambahkan baris 1. Lalu dari baris 3 kurangkan 3 kali baris 2 yang baru. ¦ **Eliminate $x$, then $y$.** From row 2 subtract 2 times row 1. To row 3 add row 1. Then from row 3 subtract 3 times the new row 2.
= \left[\begin{array}{rrr|r}1&2&1&3\\2&5&0&1\\-1&1&4&4\end{array}\right]\to\left[\begin{array}{rrr|r}1&2&1&3\\0&1&-2&-5\\0&3&5&7\end{array}\right]\to\left[\begin{array}{rrr|r}1&2&1&3\\0&1&-2&-5\\0&0&11&22\end{array}\right]
. **Kembali dari bawah.** Pivotnya 1, 1 dan 11. Baris terakhir memberi $z=2$. Lalu $y=-5+2z=-1$, dan $x=3-2y-z=3$. ¦ **Work back from the bottom.** The pivots are 1, 1 and 11. The last row gives $z=2$. Then $y=-5+2z=-1$, and $x=3-2y-z=3$.
. **Periksa dengan kolom.** $3\,(1,2,-1)-(2,5,1)+2\,(1,0,4)=(3,1,4)$, tepat ruas kanannya. ¦ **Check by columns.** $3\,(1,2,-1)-(2,5,1)+2\,(1,0,4)=(3,1,4)$, exactly the right side.
}
# Setiap langkah adalah sebuah matriks ¦ Every step is a matrix
: Perkalian matriks ¦ Matrix multiplication :: kolom ke-$j$ dari hasil kali $AB$ adalah $A$ dikalikan kolom ke-$j$ dari $B$. Setara dengan itu, isi baris $i$ kolom $j$ adalah hasil kali titik baris ke-$i$ dari $A$ dengan kolom ke-$j$ dari $B$. Urutannya penting: $AB$ biasanya tidak sama dengan $BA$. ¦ column $j$ of the product $AB$ is $A$ times column $j$ of $B$. Equivalently, the entry in row $i$ and column $j$ is the dot product of row $i$ of $A$ with column $j$ of $B$. The order matters: $AB$ is usually not equal to $BA$.
: Matriks identitas dan invers ¦ Identity matrix and inverse :: $I$ punya bilangan 1 di diagonal dan 0 di tempat lain, dan $IA=A$ untuk setiap $A$. Invers $A^{-1}$ adalah matriks yang membatalkan $A$: $A^{-1}A=AA^{-1}=I$. Tidak setiap matriks punya invers. ¦ $I$ has ones on the diagonal and zeros elsewhere, and $IA=A$ for every $A$. The inverse $A^{-1}$ is the matrix that undoes $A$: $A^{-1}A=AA^{-1}=I$. Not every matrix has an inverse.
. Langkah "dari baris 2 kurangkan 2 kali baris 1" sama dengan mengalikan dari kiri dengan ¦ The step "from row 2 subtract 2 times row 1" is the same as multiplying from the left by
= E_{21}=\begin{bmatrix}1&0&0\\-2&1&0\\0&0&1\end{bmatrix}
. Sebabnya, setiap baris dari $EA$ adalah campuran baris-baris $A$, dengan takaran dari baris $E$. Baris kedua dari $E_{21}$ berbunyi "ambil $-2$ kali baris 1 dan 1 kali baris 2". Kesimpulannya: mengalikan dari **kiri** mengolah baris, dan mengalikan dari **kanan** mengolah kolom. ¦ The reason is that each row of $EA$ is a mixture of the rows of $A$, in the amounts given by the row of $E$. The second row of $E_{21}$ says "take $-2$ times row 1 and 1 times row 2". In short: multiplying from the **left** acts on rows, and multiplying from the **right** acts on columns.
{! Langkah-langkah eliminasi tidak mengubah himpunan penyelesaian dari $Ax=b$. ¦ The steps of elimination do not change the set of solutions of $Ax=b$.
. **Asumsi:** langkah yang dipakai hanya tiga: menambahkan kelipatan satu baris ke baris lain, menukar dua baris, dan mengalikan sebuah baris dengan bilangan bukan nol. ¦ **Assumption:** only three kinds of steps are used: adding a multiple of one row to another, swapping two rows, and multiplying a row by a nonzero number.
. **Langkah 1: setiap langkah bisa dibatalkan.** Yang dikurangkan bisa ditambahkan lagi, yang ditukar bisa ditukar lagi, dan yang dikalikan bisa dibagi. Jadi matriks $E$ dari langkah itu punya invers. ¦ **Step 1: every step can be undone.** What was subtracted can be added back, what was swapped can be swapped again, and what was multiplied can be divided. So the matrix $E$ of the step has an inverse.
. **Langkah 2: maju.** Kalau $Ax=b$, maka $EAx=Eb$. Jadi tidak ada penyelesaian yang hilang. ¦ **Step 2: forwards.** If $Ax=b$, then $EAx=Eb$. So no solution is lost.
. **Langkah 3: mundur.** Kalau $EAx=Eb$, kalikan dengan $E^{-1}$ dan didapat $Ax=b$. Jadi tidak ada penyelesaian palsu yang muncul. $\blacksquare$ ¦ **Step 3: backwards.** If $EAx=Eb$, multiply by $E^{-1}$ to get $Ax=b$. So no false solution appears. $\blacksquare$
. **Batas berlakunya:** kuncinya adalah "bisa dibatalkan". Mengalikan sebuah baris dengan 0, atau mengkuadratkan kedua ruas, tidak bisa dibatalkan, dan bisa menambah penyelesaian palsu. ¦ **Where it stops:** the key is "can be undone". Multiplying a row by 0, or squaring both sides, cannot be undone, and can add false solutions.
}
# Kalau pivotnya habis ¦ When the pivots run out
. Kadang di tempat pivot muncul bilangan 0. Kalau di bawahnya ada bilangan yang bukan nol, kita tukar kedua barisnya dan melanjutkan. Kalau semua yang di bawahnya juga 0, kolom itu tidak punya pivot. ¦ Sometimes a 0 appears where a pivot should be. If there is a nonzero number below it, we swap the two rows and carry on. If everything below it is 0 as well, that column has no pivot.
: Matriks singular ¦ Singular matrix :: matriks persegi yang pivotnya kurang dari banyaknya barisnya. Salah satu kolomnya adalah campuran dari kolom-kolom sebelumnya, dan matriks itu tidak punya invers. ¦ a square matrix with fewer pivots than rows. One of its columns is a mixture of the earlier columns, and the matrix has no inverse.
{! Sebuah sistem persamaan linear punya nol, satu, atau tak hingga banyaknya penyelesaian. Tidak pernah tepat dua. ¦ A system of linear equations has zero, one, or infinitely many solutions. Never exactly two.
. **Asumsi:** koefisiennya bilangan real (atau kompleks). ¦ **Assumption:** the coefficients are real (or complex) numbers.
. **Langkah 1: misalkan ada dua.** Sebut $x$ dan $y$ dua penyelesaian yang berbeda, jadi $Ax=b$ dan $Ay=b$. ¦ **Step 1: suppose there are two.** Call $x$ and $y$ two different solutions, so $Ax=b$ and $Ay=b$.
. **Langkah 2: campur keduanya.** Untuk setiap bilangan $t$ berlaku ¦ **Step 2: mix them.** For every number $t$
= A\bigl(tx+(1-t)y\bigr)=t\,Ax+(1-t)\,Ay=t\,b+(1-t)\,b=b
. **Langkah 3: kesimpulannya.** Jadi setiap titik di garis yang melewati $x$ dan $y$ adalah penyelesaian juga, dan titik di garis itu tak hingga banyaknya. $\blacksquare$ ¦ **Step 3: the conclusion.** So every point on the line through $x$ and $y$ is a solution too, and that line has infinitely many points. $\blacksquare$
. **Artinya.** Untuk matriks persegi $n\times n$ pivotnya yang memutuskan. Dengan $n$ pivot ada tepat satu penyelesaian untuk **setiap** $b$. Dengan pivot yang kurang ada nol atau tak hingga, tergantung pada $b$. ¦ **What it means.** For a square $n\times n$ matrix the pivots decide. With $n$ pivots there is exactly one solution for **every** $b$. With fewer there are none or infinitely many, depending on $b$.
. **Batas berlakunya:** persamaan yang tidak linear tidak mengikuti aturan ini: $x^2=4$ punya tepat dua penyelesaian. Dalam aritmetika modulo 2, dengan hanya bilangan 0 dan 1, "tak hingga" menjadi $2^k$. ¦ **Where it stops:** equations that are not linear do not follow this rule: $x^2=4$ has exactly two solutions. In arithmetic modulo 2, with only the numbers 0 and 1, "infinitely many" becomes $2^k$.
}
{= Untuk nilai $k$ dan $c$ yang mana sistem $x+y+z=1$, $x+2y+3z=2$, $x+3y+kz=c$ punya nol, satu, atau tak hingga penyelesaian? ¦ For which values of $k$ and $c$ does the system $x+y+z=1$, $x+2y+3z=2$, $x+3y+kz=c$ have zero, one, or infinitely many solutions?
. **Eliminasi.** ¦ **Elimination steps.**
= \left[\begin{array}{rrr|r}1&1&1&1\\1&2&3&2\\1&3&k&c\end{array}\right]\to\left[\begin{array}{rrr|r}1&1&1&1\\0&1&2&1\\0&0&k-5&c-3\end{array}\right]
. **Kalau $k\ne5$** ada tiga pivot, jadi satu penyelesaian. ¦ **If $k\ne5$** there are three pivots, so one solution.
. **Kalau $k=5$ dan $c\ne3$** baris terakhir berbunyi $0=c-3$. Itu mustahil, jadi tidak ada penyelesaian. ¦ **If $k=5$ and $c\ne3$** the last row reads $0=c-3$. That is impossible, so there is no solution.
. **Kalau $k=5$ dan $c=3$** baris terakhir berbunyi $0=0$. $z$ boleh dipilih bebas, dan penyelesaiannya membentuk sebuah garis. ¦ **If $k=5$ and $c=3$** the last row reads $0=0$. $z$ may be chosen freely, and the solutions form a line.
. **Gambarnya.** Untuk $k=5$ ketiga bidang sejajar dengan satu garis yang sama. Mereka seperti halaman buku yang terbuka (tak hingga penyelesaian), atau seperti ketiga sisi sebuah prisma (tidak ada penyelesaian). ¦ **The picture.** For $k=5$ all three planes are parallel to one common line. They are like the pages of an open book (infinitely many solutions), or like the three sides of a prism (no solution).
}
# Ringkasan ¦ Summary
| Istilah ¦ Term | Artinya ¦ Meaning |
| $Ax=b$ | Campuran kolom $A$ dengan takaran $x$ harus sama dengan $b$ ¦ The mixture of the columns of $A$ in the amounts $x$ must equal $b$ |
| Pivot ¦ Pivot number | Bilangan bukan nol pertama di sebuah baris setelah eliminasi ¦ The first nonzero number in a row after elimination |
| $EA$ | Baris-baris $A$ yang diolah ¦ The rows of $A$, reworked |
| $AE$ | Kolom-kolom $A$ yang diolah ¦ The columns of $A$, reworked |
| $n$ pivot di matriks $n\times n$ ¦ $n$ pivots in an $n\times n$ matrix | Satu penyelesaian untuk setiap $b$ ¦ One solution for every $b$ |
| Kurang dari $n$ pivot ¦ Fewer than $n$ pivots | Nol atau tak hingga penyelesaian ¦ Zero or infinitely many solutions |
# Tantangan ¦ Challenges
{ **Pivot sebuah tangga.** Matriks $K_n$ berukuran $n\times n$, dengan 2 di diagonal, $-1$ tepat di samping diagonal, dan 0 di tempat lain. Ia muncul dari rangkaian resistor yang berbentuk tangga, dan dari turunan kedua yang dihitung dengan komputer. Buktikan bahwa pivot ke-$k$ adalah $\frac{k+1}{k}$. ¦ **The pivots of a ladder.** The matrix $K_n$ is $n\times n$, with 2 on the diagonal, $-1$ right beside the diagonal, and 0 elsewhere. It comes from resistor circuits shaped like a ladder, and from second derivatives computed numerically. Prove that its $k$th pivot is $\frac{k+1}{k}$.
. **Satu langkah eliminasi.** Menghapus kolom $k-1$ hanya mengubah baris $k$, karena yang di bawahnya sudah 0. Pengalinya $\frac{-1}{d_{k-1}}$, jadi pivot yang baru $d_k=2-\frac{(-1)(-1)}{d_{k-1}}=2-\frac1{d_{k-1}}$, dengan $d_1=2$. ¦ **One step of elimination.** Clearing column $k-1$ changes only row $k$, because everything below is already 0. The multiplier is $\frac{-1}{d_{k-1}}$, so the new pivot is $d_k=2-\frac{(-1)(-1)}{d_{k-1}}=2-\frac1{d_{k-1}}$, with $d_1=2$.
. **Induksi.** Rumusnya benar untuk $k=1$. Kalau $d_{k-1}=\frac k{k-1}$, maka $d_k=2-\frac{k-1}k=\frac{k+1}k$. $\blacksquare$ ¦ **Induction.** The formula is true for $k=1$. If $d_{k-1}=\frac k{k-1}$, then $d_k=2-\frac{k-1}k=\frac{k+1}k$. $\blacksquare$
. **Artinya.** Semua pivot lebih besar dari 1, jadi barisnya tidak pernah perlu ditukar. Hasil kali semua pivot $n+1$, dan nanti itu ternyata [determinannya](#/math/lessons/la-determinan). ¦ **What it means.** All pivots are larger than 1, so rows never have to be swapped. The product of all pivots is $n+1$, which will turn out to be the [determinant](#/math/lessons/la-determinan).
}
{ **Satu polinom lewat semua titik.** Diketahui $n$ titik $(t_i,y_i)$ dengan $t_1,\dots,t_n$ semuanya berbeda. Buktikan bahwa ada tepat satu polinom dengan derajat paling tinggi $n-1$ yang melewati semuanya, tanpa menghitung satu pivot pun. ¦ **One polynomial through all points.** Given are $n$ points $(t_i,y_i)$ with $t_1,\dots,t_n$ all different. Prove that exactly one polynomial of degree at most $n-1$ passes through all of them, without computing a single pivot.
. **Sebuah sistem persegi.** Polinom itu punya $n$ koefisien, dan setiap titik memberi satu persamaan linear untuk koefisien-koefisien itu. Jadi matriksnya $n\times n$. Kita harus membuktikan bahwa ia punya $n$ pivot. Itu sama dengan: kalau semua $y_i=0$, satu-satunya penyelesaian adalah nol. ¦ **A square system.** The polynomial has $n$ coefficients, and each point gives one linear equation for them. So the matrix is $n\times n$. We must prove that it has $n$ pivots. That is the same as: if all $y_i=0$, the only solution is zero.
. **Hitung akarnya.** Penyelesaian untuk $y_i=0$ adalah polinom berderajat paling tinggi $n-1$ dengan $n$ akar yang berbeda. Polinom yang bukan nol tidak bisa punya akar lebih banyak dari derajatnya. Jadi polinom itu nol. $\blacksquare$ ¦ **Count the roots.** A solution for $y_i=0$ is a polynomial of degree at most $n-1$ with $n$ different roots. A nonzero polynomial cannot have more roots than its degree. So this polynomial is zero. $\blacksquare$
. **Pola yang berguna.** Untuk matriks persegi, ketunggalan memberi keberadaan secara cuma-cuma. ¦ **A useful pattern.** For a square matrix, uniqueness gives existence for free.
}
{ **Invers dari kiri dan dari kanan.** $A$ dan $B$ matriks persegi dengan $AB=I$. Buktikan bahwa $BA=I$. Lalu beri contoh $A$ dan $B$ yang tidak persegi, dengan $AB=I$ tetapi $BA\ne I$. ¦ **Inverse from the left and from the right.** $A$ and $B$ are square matrices with $AB=I$. Prove that $BA=I$. Then give an example of $A$ and $B$ that are not square, with $AB=I$ but $BA\ne I$.
. **$B$ punya $n$ pivot.** Kalau $Bx=0$, maka $x=ABx=A0=0$. Jadi $Bx=0$ hanya punya penyelesaian nol, dan $By=c$ bisa diselesaikan untuk setiap $c$. ¦ **$B$ has $n$ pivots.** If $Bx=0$, then $x=ABx=A0=0$. So $Bx=0$ has only the zero solution, and $By=c$ can be solved for every $c$.
. **Uji $BA$.** Ambil sembarang $c$ dan tulis $c=By$. Maka $BAc=B(AB)y=By=c$. $BA$ tidak mengubah vektor apa pun, jadi $BA=I$. $\blacksquare$ ¦ **Test $BA$.** Take any $c$ and write $c=By$. Then $BAc=B(AB)y=By=c$. $BA$ leaves every vector unchanged, so $BA=I$. $\blacksquare$
. **Yang tidak persegi.** $A=\begin{bmatrix}1&0\end{bmatrix}$ dan $B=\begin{bmatrix}1\\0\end{bmatrix}$ memberi $AB=1$, tetapi $BA=\begin{bmatrix}1&0\\0&0\end{bmatrix}$. ¦ **Not square.** $A=\begin{bmatrix}1&0\end{bmatrix}$ and $B=\begin{bmatrix}1\\0\end{bmatrix}$ give $AB=1$, but $BA=\begin{bmatrix}1&0\\0&0\end{bmatrix}$.
. Dengan dimensi tak hingga pernyataannya juga gagal. Menggeser sebuah barisan ke kanan lalu ke kiri mengembalikannya. Dalam urutan sebaliknya suku pertamanya hilang. ¦ In infinitely many dimensions the statement fails too. Shifting a sequence to the right and then to the left restores it. In the opposite order its first term is lost.
}
? $A$ dikalikan dengan $E$ dari **kanan**, menjadi $AE$. Apa yang diolah? ¦ $A$ is multiplied by $E$ from the **right**, giving $AE$. What is reworked?
+ Kolom-kolom $A$ ¦ The columns of $A$
- Baris-baris $A$ ¦ The rows of $A$
- Hanya diagonal $A$ ¦ Only the diagonal of $A$
- Baris dan kolomnya sekaligus ¦ Its rows and columns at once
^ Kolom ke-$j$ dari $AE$ adalah $A$ kali kolom ke-$j$ dari $E$, jadi sebuah campuran kolom-kolom $A$. ¦ Column $j$ of $AE$ is $A$ times column $j$ of $E$, so a mixture of the columns of $A$.
? Eliminasi sebuah sistem $3\times3$ berakhir dengan baris $0\ 0\ 0\ |\ 4$. Apa artinya? ¦ Elimination of a $3\times3$ system ends with the row $0\ 0\ 0\ |\ 4$. What does it mean?
+ Tidak ada penyelesaian ¦ There is no solution
- Ada tak hingga penyelesaian ¦ There are infinitely many solutions
- $z=4$
- Barisnya harus ditukar dulu ¦ The rows must be swapped first
^ Baris itu berbunyi $0x+0y+0z=4$, dan itu tidak mungkin dipenuhi. ¦ That row reads $0x+0y+0z=4$, which cannot be satisfied.
? $x$ dan $y$ keduanya memenuhi $Ax=b$, dengan $b\ne0$. Vektor mana yang pasti memenuhi $Av=0$? ¦ $x$ and $y$ both satisfy $Ax=b$, with $b\ne0$. Which vector certainly satisfies $Av=0$?
+ $x-y$
- $x+y$
- $2x$
- $\frac{x+y}{2}$
^ $A(x-y)=b-b=0$. Rata-ratanya $\frac{x+y}2$ adalah penyelesaian lagi dari $Ax=b$. ¦ $A(x-y)=b-b=0$. The average $\frac{x+y}2$ is again a solution of $Ax=b$.
? Di tempat pivot pertama ada 0, tetapi di bawahnya ada bilangan bukan nol. Apa langkah berikutnya? ¦ There is a 0 in the first pivot position, but a nonzero number below it. What is the next step?
+ Tukar kedua barisnya, lalu lanjutkan ¦ Swap the two rows, then carry on
- Berhenti, karena matriksnya singular ¦ Stop, because the matrix is singular
- Bagi baris itu dengan 0 ¦ Divide that row by 0
- Hapus kolom itu dari matriksnya ¦ Delete that column from the matrix
^ Matriksnya baru singular kalau semua bilangan di bawah tempat pivot itu juga nol. ¦ The matrix is singular only if all the numbers below that pivot position are zero too.
? $E$ mengurangkan 5 kali baris 1 dari baris 3. Apa yang dilakukan $E^{-1}$? ¦ $E$ subtracts 5 times row 1 from row 3. What does $E^{-1}$ do?
+ Menambahkan 5 kali baris 1 ke baris 3 ¦ It adds 5 times row 1 to row 3
- Mengurangkan 5 kali baris 3 dari baris 1 ¦ It subtracts 5 times row 3 from row 1
- Membagi baris 3 dengan 5 ¦ It divides row 3 by 5
- $E$ tidak punya invers ¦ $E$ has no inverse
^ Baris 1 tidak diubah oleh $E$, jadi yang dikurangkan tadi bisa langsung ditambahkan kembali. ¦ Row 1 was not changed by $E$, so what was subtracted can be added back directly.
? $\mathbf b$ bukan campuran kolom-kolom $A$. Berapa banyak penyelesaian $Ax=\mathbf b$? ¦ $\mathbf b$ is not a mixture of the columns of $A$. How many solutions does $Ax=\mathbf b$ have?
+ Nol ¦ None
- Tepat satu ¦ Exactly one
- Tak hingga banyaknya ¦ Infinitely many
- Itu bergantung pada ukuran $A$ ¦ That depends on the size of $A$
^ $Ax$ selalu sebuah campuran dari kolom-kolom $A$, apa pun $x$-nya. ¦ $Ax$ is always a mixture of the columns of $A$, whatever $x$ is.
`),

lesson('la-lu', 'la-ruang', 'Invers dan faktorisasi LU ¦ Inverses and LU factorisation', 'Bab ini menjelaskan cara menyimpan langkah-langkah eliminasi dalam dua matriks segitiga, berapa biayanya untuk sebuah komputer, dan mengapa invers hampir tidak pernah dihitung. ¦ This chapter explains how to store the steps of elimination in two triangular matrices, what it costs a computer, and why an inverse is almost never computed.', String.raw`
. Kita ingin tahu bagaimana sebuah rangkaian menanggapi seribu sinyal masukan yang berbeda. Matriksnya selalu sama, karena rangkaiannya sama. Hanya ruas kanan $b$ yang berganti. Mengulang [eliminasi](#/math/lessons/la-eliminasi) seribu kali adalah pemborosan, karena langkah-langkahnya setiap kali sama. Lebih baik kita menyimpannya. ¦ We want to know how a circuit responds to a thousand different input signals. The matrix is always the same, because the circuit is the same. Only the right side $b$ changes. Repeating the [elimination](#/math/lessons/la-eliminasi) a thousand times is a waste, because the steps are the same every time. It is better to store them.
# Eliminasi yang disimpan ¦ Elimination, stored
: Matriks segitiga ¦ Triangular matrix :: matriks persegi yang semua isinya di satu sisi diagonal nol. $U$ (dari kata upper) segitiga atas: di bawah diagonalnya nol. $L$ (dari kata lower) segitiga bawah: di atas diagonalnya nol. ¦ a square matrix with only zeros on one side of the diagonal. $U$ (for upper) is upper triangular: zeros below the diagonal. $L$ (for lower) is lower triangular: zeros above the diagonal.
. Eliminasi mengubah $A$ menjadi matriks segitiga atas $U$. Setiap langkahnya adalah perkalian dengan sebuah matriks $E$, jadi $E_{32}E_{31}E_{21}A=U$. Pindahkan matriks-matriks $E$ ke sisi yang lain: ¦ Elimination turns $A$ into an upper triangular matrix $U$. Each step is a multiplication by a matrix $E$, so $E_{32}E_{31}E_{21}A=U$. Move the matrices $E$ to the other side:
= A=E_{21}^{-1}E_{31}^{-1}E_{32}^{-1}\,U=LU
: Pengali ¦ Multiplier :: $l_{ij}$ adalah bilangan yang dipakai di langkah "dari baris $i$ kurangkan $l_{ij}$ kali baris $j$". ¦ $l_{ij}$ is the number used in the step "from row $i$ subtract $l_{ij}$ times row $j$".
. Yang menyenangkan: $L$ berisi pengali-pengali itu **apa adanya**, dengan 1 di diagonal. Kita tidak perlu menghitung apa pun lagi. Untuk contoh dari bab yang lalu pengalinya 2, $-1$ dan 3: ¦ The pleasant part: $L$ holds those multipliers **just as they are**, with ones on the diagonal. We need not compute anything more. For the example of the previous chapter the multipliers are 2, $-1$ and 3:
= \begin{bmatrix}1&2&1\\2&5&0\\-1&1&4\end{bmatrix}=\begin{bmatrix}1&0&0\\2&1&0\\-1&3&1\end{bmatrix}\begin{bmatrix}1&2&1\\0&1&-2\\0&0&11\end{bmatrix}
. Sebabnya mudah dilihat di baris 3. Baris 3 dari $U$ adalah baris 3 dari $A$, dikurangi $l_{31}$ kali baris 1 dari $U$ dan $l_{32}$ kali baris 2 dari $U$. Pindahkan kedua suku itu kembali: baris 3 dari $A$ adalah campuran baris-baris $U$ dengan takaran $l_{31}$, $l_{32}$ dan 1. Itu tepat baris 3 dari $LU$. ¦ The reason is easy to see in row 3. Row 3 of $U$ is row 3 of $A$, minus $l_{31}$ times row 1 of $U$ and $l_{32}$ times row 2 of $U$. Move those two terms back: row 3 of $A$ is a mixture of the rows of $U$ in the amounts $l_{31}$, $l_{32}$ and 1. That is exactly row 3 of $LU$.
{= Pakai $LU$ di atas untuk menyelesaikan $Ax=(3,1,4)$. ¦ Use the $LU$ above to solve $Ax=(3,1,4)$.
. **Pecah menjadi dua.** $LUx=b$. Sebut $c=Ux$, lalu selesaikan $Lc=b$ dan sesudah itu $Ux=c$. Keduanya mudah, karena matriksnya segitiga. ¦ **Split it in two.** $LUx=b$. Call $c=Ux$, then solve $Lc=b$ and after that $Ux=c$. Both are easy, because the matrices are triangular.
. **$Lc=b$, dari atas.** $c_1=3$, $c_2=1-2\cdot3=-5$, $c_3=4+3-3\cdot(-5)=22$. ¦ **$Lc=b$, from the top.** $c_1=3$, $c_2=1-2\cdot3=-5$, $c_3=4+3-3\cdot(-5)=22$.
. **$Ux=c$, dari bawah.** $x_3=2$, $x_2=-5+4=-1$, $x_1=3+2-2=3$. Hasilnya sama seperti di bab yang lalu, dan untuk $b$ berikutnya $A$ tidak perlu disentuh lagi. ¦ **$Ux=c$, from the bottom.** $x_3=2$, $x_2=-5+4=-1$, $x_1=3+2-2=3$. The result is the same as in the previous chapter, and for the next $b$ the matrix $A$ need not be touched again.
}
. Kita juga bisa mengeluarkan pivot-pivotnya dari $U$ dan menaruhnya di sebuah matriks diagonal $D$. Maka $A=LDU$, dan sekarang $L$ dan $U$ keduanya punya bilangan 1 di diagonal. **Transpos** $A^T$, yang dipakai di bawah, adalah $A$ dengan baris dan kolomnya ditukar. Matriks dengan $A^T=A$ disebut **simetris**. ¦ We can also take the pivots out of $U$ and put them in a diagonal matrix $D$. Then $A=LDU$, and now $L$ and $U$ both have ones on the diagonal. The **transpose** $A^T$, used below, is $A$ with its rows and columns exchanged. A matrix with $A^T=A$ is called **symmetric**.
{! Faktorisasi $A=LDU$ tunggal: hanya ada satu $L$, satu $D$ dan satu $U$ dengan sifat-sifat itu. ¦ The factorisation $A=LDU$ is unique: there is only one $L$, one $D$ and one $U$ with those properties.
. **Asumsi:** $A$ punya invers dan bisa dieliminasi tanpa menukar baris. $L$ dan $U$ segitiga dengan bilangan 1 di diagonal, dan $D$ diagonal. ¦ **Assumption:** $A$ has an inverse and can be eliminated without swapping rows. $L$ and $U$ are triangular with ones on the diagonal, and $D$ is diagonal.
. **Langkah 1: bandingkan dua faktorisasi.** Misalkan $L_1D_1U_1=L_2D_2U_2$. Kalikan dari kiri dengan $L_2^{-1}$ dan dari kanan dengan $U_1^{-1}$: ¦ **Step 1: compare two factorisations.** Suppose $L_1D_1U_1=L_2D_2U_2$. Multiply from the left by $L_2^{-1}$ and from the right by $U_1^{-1}$:
= L_2^{-1}L_1\,D_1=D_2\,U_2U_1^{-1}
. **Langkah 2: keduanya diagonal.** Hasil kali dan invers matriks segitiga bawah tetap segitiga bawah, dan untuk segitiga atas juga begitu. Ruas kiri jadi segitiga bawah dan ruas kanan segitiga atas. Karena sama, keduanya diagonal. ¦ **Step 2: both are diagonal.** Products and inverses of lower triangular matrices stay lower triangular, and likewise for upper ones. So the left side is lower triangular and the right side upper triangular. As they are equal, both are diagonal.
. **Langkah 3: diagonalnya 1.** $L_2^{-1}L_1$ punya bilangan 1 di diagonal, jadi ia sama dengan $I$, dan $L_1=L_2$. Dengan cara yang sama $U_1=U_2$, dan maka $D_1=D_2$. $\blacksquare$ ¦ **Step 3: the diagonal is 1.** $L_2^{-1}L_1$ has ones on its diagonal, so it equals $I$, and $L_1=L_2$. In the same way $U_1=U_2$, and then $D_1=D_2$. $\blacksquare$
. **Artinya untuk matriks simetris.** $A=A^T=U^TDL^T$ juga sebuah faktorisasi seperti itu. Karena tunggal, $U=L^T$ dan $A=LDL^T$. Jadi hanya separuh yang perlu dihitung dan disimpan. ¦ **What it means for symmetric matrices.** $A=A^T=U^TDL^T$ is such a factorisation too. As it is unique, $U=L^T$ and $A=LDL^T$. So only half needs to be computed and stored.
. **Batas berlakunya:** $\begin{bmatrix}0&1\\1&0\end{bmatrix}$ punya invers, tetapi tidak punya $LU$ sama sekali, karena pivot pertamanya 0. Kalau barisnya boleh ditukar dulu dengan sebuah **matriks permutasi** $P$, selalu ada $PA=LU$. ¦ **Where it stops:** $\begin{bmatrix}0&1\\1&0\end{bmatrix}$ has an inverse, but no $LU$ at all, because its first pivot is 0. If the rows may first be swapped by a **permutation matrix** $P$, there is always $PA=LU$.
}
# Berapa biayanya? ¦ What does it cost?
. Untuk sebuah komputer waktu yang diperlukan sebanding dengan banyaknya perkalian. Kita hitung satu perkalian beserta satu pengurangan sebagai satu langkah. ¦ For a computer the time needed is proportional to the number of multiplications. We count one multiplication together with one subtraction as one step.
{! $LU$ dari matriks penuh $n\times n$ membutuhkan $\frac{n^3-n}3$ langkah, jadi kira-kira $\frac{n^3}3$. Setiap ruas kanan sesudahnya membutuhkan $n^2$ langkah. ¦ The $LU$ of a full $n\times n$ matrix takes $\frac{n^3-n}3$ steps, so about $\frac{n^3}3$. Each right side after that takes $n^2$ steps.
. **Asumsi:** matriksnya penuh, artinya hampir tidak ada nol di dalamnya. ¦ **Assumption:** the matrix is full, meaning that it contains hardly any zeros.
. **Langkah 1: satu kolom.** Saat menghapus kolom $k$ ada $m=n-k$ baris di bawah pivotnya. Untuk setiap baris kita menghitung satu pengali dan mengubah $m$ bilangan, jadi $m^2+m$ langkah. ¦ **Step 1: one column.** When clearing column $k$ there are $m=n-k$ rows below the pivot. For each row we compute one multiplier and change $m$ numbers, so $m^2+m$ steps.
. **Langkah 2: semua kolom.** ¦ **Step 2: all columns.**
= \sum_{m=1}^{n-1}(m^2+m)=\frac{(n-1)n(n+1)}{3}=\frac{n^3-n}{3}
. **Langkah 3: satu ruas kanan.** $Lc=b$ membutuhkan $\frac{n(n-1)}2$ langkah dan $Ux=c$ membutuhkan $\frac{n(n+1)}2$. Jumlahnya $n^2$. $\blacksquare$ ¦ **Step 3: one right side.** $Lc=b$ takes $\frac{n(n-1)}2$ steps and $Ux=c$ takes $\frac{n(n+1)}2$. Their sum is $n^2$. $\blacksquare$
. **Batas berlakunya:** matriks rangkaian hampir seluruhnya berisi nol, karena setiap simpul hanya terhubung dengan beberapa simpul lain. Untuk matriks **tridiagonal**, yang hanya punya isi di diagonal dan tepat di sampingnya, biayanya hanya sebanding dengan $n$. Program simulasi rangkaian seperti SPICE hanya mungkin karena ini. ¦ **Where it stops:** circuit matrices consist almost entirely of zeros, because each node is connected to only a few others. For a **tridiagonal** matrix, with entries only on the diagonal and right beside it, the cost is only proportional to $n$. Circuit simulators such as SPICE are possible only because of this.
}
| Pekerjaan untuk $n=1000$ ¦ Job for $n=1000$ | Langkah ¦ Steps |
| Satu kali $LU$ ¦ One $LU$ | $3.3\times10^8$ |
| Satu ruas kanan lagi, dengan $L$ dan $U$ ¦ One more right side, with $L$ and $U$ | $10^6$ |
| Menghitung $A^{-1}$ ¦ Computing $A^{-1}$ | $10^9$ |
| Mengalikan $A^{-1}b$ ¦ Multiplying $A^{-1}b$ | $10^6$ |
. Baris terakhir sama mahalnya dengan baris kedua. Jadi invers tidak menghemat apa pun. Di awal ia tiga kali lebih mahal, dan hasilnya biasanya kurang teliti. **Tulis $A^{-1}b$ di kertas, tetapi di program pakailah ‹solve(A, b)›.** ¦ The last row costs as much as the second. So the inverse saves nothing. At the start it is three times more expensive, and its result is usually less accurate. **Write $A^{-1}b$ on paper, but in a program use ‹solve(A, b)›.**
# Invers, kalau memang dibutuhkan ¦ The inverse, when we do need it
. Kolom ke-$j$ dari $A^{-1}$ adalah penyelesaian $Ax=e_j$, dengan $e_j$ kolom ke-$j$ dari $I$. Metode **Gauss-Jordan** menyelesaikan semuanya sekaligus: tulis $[A\,|\,I]$, lalu eliminasi sampai di sebelah kiri ada $I$. Di sebelah kanan lalu ada $A^{-1}$. Untuk matriks $2\times2$ hasilnya ¦ Column $j$ of $A^{-1}$ is the solution of $Ax=e_j$, with $e_j$ column $j$ of $I$. The **Gauss-Jordan** method solves them all at once: write $[A\,|\,I]$, then eliminate until $I$ stands on the left. On the right then stands $A^{-1}$. For a $2\times2$ matrix the result is
= \begin{bmatrix}a&b\\c&d\end{bmatrix}^{-1}=\frac{1}{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}
. Invers dari sebuah hasil kali membalik urutannya, $(AB)^{-1}=B^{-1}A^{-1}$, karena $B^{-1}A^{-1}AB=B^{-1}B=I$. Yang dikerjakan terakhir harus dibatalkan lebih dulu, seperti sepatu dan kaus kaki. ¦ The inverse of a product reverses the order, $(AB)^{-1}=B^{-1}A^{-1}$, because $B^{-1}A^{-1}AB=B^{-1}B=I$. What was done last must be undone first, like shoes and socks.
{= Sebuah resistor ditambahkan ke rangkaian. Matriksnya berubah dari $A$ menjadi $A+uv^T$, dengan $u$ dan $v$ dua vektor kolom. ($uv^T$ adalah matriks yang isinya $u_iv_j$.) Cari invers yang baru dari yang lama, untuk $A=2I$ dan $u=v=(1,1,1)$. ¦ A resistor is added to a circuit. The matrix changes from $A$ to $A+uv^T$, with $u$ and $v$ two column vectors. ($uv^T$ is the matrix with the entries $u_iv_j$.) Find the new inverse from the old one, for $A=2I$ and $u=v=(1,1,1)$.
. **Rumus umumnya** (Sherman-Morrison): ¦ **The general formula** (Sherman-Morrison):
= (A+uv^T)^{-1}=A^{-1}-\frac{A^{-1}uv^TA^{-1}}{1+v^TA^{-1}u}
. **Periksa rumusnya.** Kalikan dari kiri dengan $A+uv^T$, dan sebut bilangan $s=v^TA^{-1}u$. Hasilnya $I+uv^TA^{-1}-\frac{uv^TA^{-1}+s\,uv^TA^{-1}}{1+s}$. Pecahannya sama dengan $uv^TA^{-1}$, jadi yang tersisa $I$. ¦ **Check the formula.** Multiply from the left by $A+uv^T$, and call the number $s=v^TA^{-1}u$. The result is $I+uv^TA^{-1}-\frac{uv^TA^{-1}+s\,uv^TA^{-1}}{1+s}$. The fraction equals $uv^TA^{-1}$, so $I$ remains.
. **Angkanya.** $A^{-1}=\frac12I$ dan $s=\frac32$. Setiap isi $uv^T$ adalah 1, jadi pengurangnya $\frac{1/4}{5/2}=\frac1{10}$ di setiap tempat. Inversnya punya 0.4 di diagonal dan $-0.1$ di tempat lain. ¦ **The numbers.** $A^{-1}=\frac12I$ and $s=\frac32$. Every entry of $uv^T$ is 1, so the correction is $\frac{1/4}{5/2}=\frac1{10}$ everywhere. The inverse has 0.4 on the diagonal and $-0.1$ elsewhere.
. Filter adaptif memakai rumus ini untuk memperbarui dirinya di setiap sampel. ¦ Adaptive filters use this formula to update themselves at every sample.
}
# Ringkasan ¦ Summary
| Hal ¦ Item | Artinya ¦ Meaning |
| $A=LU$ | $L$ berisi pengali, $U$ hasil eliminasi ¦ $L$ holds the multipliers, $U$ the result of elimination |
| $PA=LU$ | Dengan baris yang ditukar lebih dulu ¦ With the rows swapped first |
| $A=LDL^T$ | Untuk matriks simetris ¦ For symmetric matrices |
| Biaya $LU$ ¦ Cost of $LU$ | $\frac{n^3}3$ langkah, lalu $n^2$ per ruas kanan ¦ $\frac{n^3}3$ steps, then $n^2$ per right side |
| $(AB)^{-1}$ | $B^{-1}A^{-1}$ |
# Tantangan ¦ Challenges
{ **Invers yang penuh dari matriks yang kosong.** $K_n$ punya 2 di diagonal dan $-1$ tepat di sampingnya. Buktikan bahwa untuk $i\le j$ isi inversnya $(K_n^{-1})_{ij}=\frac{i\,(n+1-j)}{n+1}$. Mengapa inversnya penuh, padahal $K_n$ hampir kosong? ¦ **A full inverse of an empty matrix.** $K_n$ has 2 on the diagonal and $-1$ right beside it. Prove that for $i\le j$ its inverse has the entries $(K_n^{-1})_{ij}=\frac{i\,(n+1-j)}{n+1}$. Why is the inverse full, although $K_n$ is almost empty?
. **Persamaan untuk satu kolom.** Kolom ke-$j$ dari inversnya, sebut $x$, memenuhi $-x_{i-1}+2x_i-x_{i+1}=0$ untuk $i\ne j$, dan $=1$ untuk $i=j$, dengan $x_0=x_{n+1}=0$. Persamaan dengan nol berarti $x_i$ adalah rata-rata kedua tetangganya, jadi $x$ lurus di sebelah kiri dan kanan $j$. Di $j$ kemiringannya turun 1. ¦ **The equation for one column.** Column $j$ of the inverse, call it $x$, satisfies $-x_{i-1}+2x_i-x_{i+1}=0$ for $i\ne j$, and $=1$ for $i=j$, with $x_0=x_{n+1}=0$. The equation with zero says that $x_i$ is the mean of its two neighbours, so $x$ is straight to the left and right of $j$. At $j$ its slope drops by 1.
. **Sambungkan.** Di kiri $x_i=i\,\alpha$, di kanan $x_i=(n+1-i)\,\beta$. Keduanya sama di $j$: $j\alpha=(n+1-j)\beta$. Kemiringannya turun dari $\alpha$ ke $-\beta$, jadi $\alpha+\beta=1$. Hasilnya $\alpha=\frac{n+1-j}{n+1}$. $\blacksquare$ ¦ **Join them.** On the left $x_i=i\,\alpha$, on the right $x_i=(n+1-i)\,\beta$. They agree at $j$: $j\alpha=(n+1-j)\beta$. The slope drops from $\alpha$ to $-\beta$, so $\alpha+\beta=1$. This gives $\alpha=\frac{n+1-j}{n+1}$. $\blacksquare$
. **Artinya.** Satu sumber arus di simpul $j$ menaikkan tegangan **semua** simpul sebuah tangga resistor. Sebabnya di satu tempat, akibatnya di mana-mana. ¦ **What it means.** One current source at node $j$ raises the voltage of **all** nodes of a resistor ladder. The cause is in one place, the effect everywhere.
}
{ **Deret yang berhenti sendiri.** Diketahui $A^m=0$ untuk suatu $m$. Tunjukkan bahwa invers $I-A$ adalah $I+A+A^2+\dots+A^{m-1}$. Terapkan pada $\begin{bmatrix}1&-2&0\\0&1&-3\\0&0&1\end{bmatrix}$. ¦ **A series that stops by itself.** Given is $A^m=0$ for some $m$. Show that the inverse of $I-A$ is $I+A+A^2+\dots+A^{m-1}$. Apply it to $\begin{bmatrix}1&-2&0\\0&1&-3\\0&0&1\end{bmatrix}$.
. **Kalikan.** Di $(I-A)(I+A+\dots+A^{m-1})$ setiap suku dihapus oleh suku berikutnya, dan yang tersisa $I-A^m=I$. $\blacksquare$ ¦ **Multiply.** In $(I-A)(I+A+\dots+A^{m-1})$ each term is cancelled by the next, and $I-A^m=I$ remains. $\blacksquare$
. **Contohnya.** Di sini $A$ punya 2 dan 3 tepat di atas diagonalnya. $A^2$ hanya punya $2\cdot3=6$ di pojok kanan atas, dan $A^3=0$. Jadi inversnya ¦ **The example.** Here $A$ has 2 and 3 just above its diagonal. $A^2$ has only $2\cdot3=6$ in the top right corner, and $A^3=0$. So the inverse is
= \begin{bmatrix}1&2&6\\0&1&3\\0&0&1\end{bmatrix}
. Para ekonom memakai ini di model Leontief: sebuah mobil membutuhkan baja, baja membutuhkan listrik, dan seterusnya. $A^k$ berisi kebutuhan di tingkat ke-$k$. ¦ Economists use this in the Leontief model: a car needs steel, steel needs electricity, and so on. $A^k$ holds the needs at level $k$.
}
{ **Menukar urutannya.** Buktikan: kalau $I-AB$ punya invers, $I-BA$ juga, dan $(I-BA)^{-1}=I+B(I-AB)^{-1}A$. Bagaimana orang bisa menemukan rumus ini? ¦ **Swapping the order.** Prove: if $I-AB$ has an inverse, so does $I-BA$, and $(I-BA)^{-1}=I+B(I-AB)^{-1}A$. How could anyone find this formula?
. **Menemukannya.** Berpura-puralah bahwa deret geometrinya konvergen: $I+BA+BABA+\dots=I+B(I+AB+ABAB+\dots)A$. Itu sebuah tebakan, belum sebuah bukti. ¦ **Finding it.** Pretend that the geometric series converges: $I+BA+BABA+\dots=I+B(I+AB+ABAB+\dots)A$. That is a guess, not yet a proof.
. **Membuktikannya.** Sebut $M=(I-AB)^{-1}$, jadi $M-ABM=I$. Maka ¦ **Proving it.** Call $M=(I-AB)^{-1}$, so $M-ABM=I$. Then
= (I-BA)(I+BMA)=I-BA+B(M-ABM)A=I-BA+BA=I\quad\blacksquare
. **Kegunaannya.** $A$ dan $B$ tidak harus persegi. Kalau $A$ berukuran $1\times n$, $AB$ hanya sebuah bilangan, dan invers sebuah matriks $n\times n$ berubah menjadi satu pembagian. Itulah Sherman-Morrison. ¦ **Its use.** $A$ and $B$ need not be square. If $A$ is $1\times n$, $AB$ is just a number, and the inverse of an $n\times n$ matrix turns into a single division. That is Sherman-Morrison.
}
? Apa isi $l_{32}$ di matriks $L$? ¦ What is the entry $l_{32}$ of the matrix $L$?
+ Pengali yang dipakai untuk menghapus tempat $(3,2)$ ¦ The multiplier used to clear the position $(3,2)$
- Pengali itu dengan tanda yang dibalik ¦ That multiplier with its sign reversed
- Pivot yang kedua ¦ The second pivot
- Isi $(3,2)$ dari $A$ ¦ The entry $(3,2)$ of $A$
^ Matriks langkah $E$ berisi $-l_{32}$, dan $L$ berisi inversnya. ¦ The step matrix $E$ holds $-l_{32}$, and $L$ holds its inverse.
? Ukuran $n$ digandakan. Berapa kali lebih lama $LU$ dari matriks penuh? ¦ The size $n$ is doubled. How many times longer does the $LU$ of a full matrix take?
+ 8
- 2
- 4
- 6
^ Biayanya sebanding dengan $n^3$, dan $2^3=8$. ¦ The cost is proportional to $n^3$, and $2^3=8$.
? Apa $(ABC)^{-1}$? ¦ What is $(ABC)^{-1}$?
+ $C^{-1}B^{-1}A^{-1}$
- $A^{-1}B^{-1}C^{-1}$
- $B^{-1}A^{-1}C^{-1}$
- $C^{-1}A^{-1}B^{-1}$
^ Di $ABCx$ yang bekerja terakhir adalah $A$, jadi $A$ yang harus dibatalkan lebih dulu. ¦ In $ABCx$ the last to act is $A$, so $A$ must be undone first.
? Kapan $PA=LU$ membutuhkan $P\ne I$? ¦ When does $PA=LU$ need $P\ne I$?
+ Kalau di tempat sebuah pivot muncul nol ¦ When a zero appears in a pivot position
- Kalau $A$ tidak simetris ¦ When $A$ is not symmetric
- Kalau $A$ singular ¦ When $A$ is singular
- Selalu, untuk setiap $A$ ¦ Always, for every $A$
^ Di komputer baris juga ditukar kalau pivotnya kecil, supaya galat pembulatannya tidak membesar. ¦ Computers also swap rows when a pivot is small, to keep rounding errors from growing.
? $A$ simetris dan bisa dieliminasi tanpa menukar baris. Faktorisasi mana yang berlaku? ¦ $A$ is symmetric and can be eliminated without swapping rows. Which factorisation holds?
+ $A=LDL^T$
- $A=LL$
- $A=L+L^T$
- $A=DLU^T$
^ $LDU$ tunggal, dan $A=A^T=U^TDL^T$, jadi $U=L^T$. ¦ $LDU$ is unique, and $A=A^T=U^TDL^T$, so $U=L^T$.
? $LU$ sudah dihitung untuk $n=2000$. Berapa langkah lagi untuk menyelesaikan 500 ruas kanan? ¦ The $LU$ has been computed for $n=2000$. How many more steps are needed to solve 500 right sides?
+ $2\times10^9$
- $4\times10^6$
- $1.3\times10^{12}$
- $10^6$
^ $500\cdot n^2=500\cdot4\times10^6$. $LU$-nya sendiri membutuhkan $\frac{n^3}3=2.7\times10^9$. ¦ $500\cdot n^2=500\cdot4\times10^6$. The $LU$ itself took $\frac{n^3}3=2.7\times10^9$.
`),

lesson('la-nullspace', 'la-ruang', 'Ruang vektor dan nullspace ¦ Vector spaces and the nullspace', 'Bab ini menjelaskan apa itu ruang vektor dan subruang, dan cara menulis semua penyelesaian sebuah sistem sekaligus: satu penyelesaian khusus ditambah seluruh nullspace. ¦ This chapter explains what vector spaces and subspaces are, and how to write all solutions of a system at once: one particular solution plus the whole nullspace.', String.raw`
. Tiga persamaan dengan empat variabel tidak punya jawaban tunggal: satu variabel paling sedikit masih boleh dipilih. Jadi pertanyaan "berapa $x$?" bukan pertanyaan yang tepat. Yang tepat: "seperti apa **kumpulan** semua jawabannya?" ¦ Three equations with four variables have no single answer: at least one variable may still be chosen. So "what is $x$?" is not the right question. The right one is: "what does the **set** of all answers look like?"
# Ruang vektor dan subruang ¦ Vector spaces and subspaces
: Ruang vektor ¦ Vector space :: kumpulan benda yang boleh dijumlahkan dan dikalikan dengan bilangan, dan hasilnya selalu termasuk kumpulan itu lagi. $\mathbb R^n$, semua daftar berisi $n$ bilangan real, adalah contoh utamanya. ¦ a collection of things that may be added and multiplied by numbers, with results that always belong to the collection again. $\mathbb R^n$, all lists of $n$ real numbers, is the main example.
. Bendanya tidak harus anak panah. Matriks $3\times3$, polinom berderajat paling tinggi 4, dan sinyal juga bisa dijumlahkan dan dikalikan dengan bilangan, jadi semuanya membentuk ruang vektor. Apa yang kita buktikan untuk ruang vektor berlaku untuk semuanya sekaligus. ¦ The things need not be arrows. $3\times3$ matrices, polynomials of degree at most 4, and signals can also be added and multiplied by numbers, so they all form vector spaces. What we prove for vector spaces holds for all of them at once.
: Subruang ¦ Subspace :: bagian dari ruang vektor yang tertutup: jumlah dua anggotanya, dan kelipatan setiap anggotanya, tetap di bagian itu. Di $\mathbb R^3$ subruangnya adalah titik nol, garis dan bidang yang melewati titik asal, dan $\mathbb R^3$ sendiri. ¦ a part of a vector space that is closed: the sum of two of its members, and any multiple of a member, stay in that part. In $\mathbb R^3$ the subspaces are the zero point, the lines and planes through the origin, and $\mathbb R^3$ itself.
. Setiap subruang memuat vektor nol, karena 0 kali sebuah anggota harus termasuk. Itu cara tercepat untuk menolak: sebuah garis yang tidak melewati titik asal bukan subruang. ¦ Every subspace contains the zero vector, because 0 times a member must belong. That is the quickest way to reject: a line that misses the origin is not a subspace.
. Setiap matriks $A$ membawa dua subruang yang penting. ¦ Every matrix $A$ comes with two important subspaces.
: Ruang kolom $C(A)$ ¦ Column space $C(A)$ :: semua vektor $Ax$, jadi semua campuran kolom-kolom $A$. Sistem $Ax=b$ punya penyelesaian tepat kalau $b$ ada di $C(A)$. ¦ all vectors $Ax$, so all mixtures of the columns of $A$. The system $Ax=b$ has a solution exactly when $b$ is in $C(A)$.
: Nullspace $N(A)$ ¦ Nullspace $N(A)$ (kernel) :: semua vektor $x$ dengan $Ax=0$. Dalam bahasa Indonesia ia juga disebut ruang nol. ¦ all vectors $x$ with $Ax=0$. It is also called the kernel.
{! $N(A)$ adalah sebuah subruang, dan semua penyelesaian $Ax=b$ adalah $x_p+N(A)$: satu penyelesaian $x_p$ ditambah setiap anggota nullspace. ¦ $N(A)$ is a subspace, and all solutions of $Ax=b$ are $x_p+N(A)$: one solution $x_p$ plus every member of the nullspace.
. **Asumsi:** paling sedikit ada satu penyelesaian $x_p$. ¦ **Assumption:** there is at least one solution $x_p$.
. **Langkah 1: $N(A)$ tertutup.** Kalau $Au=0$ dan $Av=0$, maka $A(cu+dv)=c\,Au+d\,Av=0$ untuk semua bilangan $c$ dan $d$. ¦ **Step 1: $N(A)$ is closed.** If $Au=0$ and $Av=0$, then $A(cu+dv)=c\,Au+d\,Av=0$ for all numbers $c$ and $d$.
. **Langkah 2: semua $x_p+n$ adalah penyelesaian.** Untuk $n$ di $N(A)$ berlaku $A(x_p+n)=b+0=b$. ¦ **Step 2: every $x_p+n$ is a solution.** For $n$ in $N(A)$ we have $A(x_p+n)=b+0=b$.
. **Langkah 3: tidak ada yang lain.** Kalau $Ax=b$, ambil $n=x-x_p$. Maka $An=b-b=0$, jadi $n$ ada di $N(A)$ dan $x=x_p+n$. $\blacksquare$ ¦ **Step 3: there are no others.** If $Ax=b$, take $n=x-x_p$. Then $An=b-b=0$, so $n$ is in $N(A)$ and $x=x_p+n$. $\blacksquare$
. **Artinya.** Cukup mencari satu jawaban, dengan cara apa pun, lalu nullspace-nya. Pola yang sama muncul di persamaan diferensial: satu penyelesaian khusus ditambah semua penyelesaian homogen. ¦ **What it means.** It is enough to find one answer, by any method, and then the nullspace. The same pattern appears in differential equations: one particular solution plus all homogeneous solutions.
. **Batas berlakunya:** kalau $b\ne0$, kumpulan penyelesaian itu sendiri **bukan** subruang, karena vektor nol tidak termasuk. Ia sebuah subruang yang digeser. ¦ **Where it stops:** if $b\ne0$, the set of solutions itself is **not** a subspace, because the zero vector does not belong. It is a subspace that has been shifted.
}
# Bentuk eselon tereduksi ¦ Reduced row echelon form
. Untuk mendapat semua penyelesaian kita melanjutkan [eliminasi](#/math/lessons/la-eliminasi) lebih jauh dari biasanya. Bilangan di **atas** setiap pivot juga dihapus, dan setiap pivot dijadikan 1. ¦ To get all solutions we carry the [elimination](#/math/lessons/la-eliminasi) further than usual. The numbers **above** each pivot are cleared too, and every pivot is made 1.
: Bentuk eselon tereduksi $R$ ¦ Reduced row echelon form $R$ :: hasil dari eliminasi yang lengkap itu. Kolom yang punya pivot hanya berisi satu 1 dan sisanya nol. ¦ the result of this complete elimination. A column with a pivot contains a single 1 and otherwise zeros.
: Variabel pivot dan variabel bebas ¦ Pivot variables and free variables :: variabel pivot milik kolom yang punya pivot. Variabel bebas milik kolom yang lain, dan nilainya boleh dipilih sesuka kita. ¦ pivot variables belong to columns with a pivot. Free variables belong to the other columns, and their values may be chosen as we like.
: Rank $r$ ¦ Rank $r$ of a matrix :: banyaknya pivot. Ia menghitung berapa persamaan yang benar-benar memberi keterangan baru. ¦ the number of pivots. It counts how many equations really give new information.
{= Cari semua penyelesaian $Ax=b$ untuk ¦ Find all solutions of $Ax=b$ for
= A=\begin{bmatrix}1&2&0&1\\2&4&1&4\\3&6&1&5\end{bmatrix},\qquad b=\begin{bmatrix}1\\5\\6\end{bmatrix}
. **Eliminasi lengkap.** ¦ **Complete elimination.**
= \left[\begin{array}{rrrr|r}1&2&0&1&1\\2&4&1&4&5\\3&6&1&5&6\end{array}\right]\to\left[\begin{array}{rrrr|r}1&2&0&1&1\\0&0&1&2&3\\0&0&0&0&0\end{array}\right]
. **Baca pivotnya.** Pivotnya di kolom 1 dan 3, jadi $r=2$. $x_2$ dan $x_4$ bebas. Persamaannya $x_1=1-2x_2-x_4$ dan $x_3=3-2x_4$. ¦ **Read the pivots.** They are in columns 1 and 3, so $r=2$. $x_2$ and $x_4$ are free. The equations are $x_1=1-2x_2-x_4$ and $x_3=3-2x_4$.
. **Satu penyelesaian khusus.** Beri kedua variabel bebas nilai 0: $x_p=(1,0,3,0)$. ¦ **One particular solution.** Give both free variables the value 0: $x_p=(1,0,3,0)$.
. **Nullspace-nya.** Sekarang ruas kanannya 0. Beri satu variabel bebas nilai 1 dan yang lain 0: $s_1=(-2,1,0,0)$ dan $s_2=(-1,0,-2,1)$. Vektor seperti ini disebut **penyelesaian istimewa**. ¦ **The nullspace.** Now the right side is 0. Give one free variable the value 1 and the other 0: $s_1=(-2,1,0,0)$ and $s_2=(-1,0,-2,1)$. Vectors like these are called **special solutions**.
. **Semuanya bersama-sama**, dengan $c_1$ dan $c_2$ bilangan apa pun: ¦ **All of them together**, with $c_1$ and $c_2$ any numbers:
= x=\begin{bmatrix}1\\0\\3\\0\end{bmatrix}+c_1\begin{bmatrix}-2\\1\\0\\0\end{bmatrix}+c_2\begin{bmatrix}-1\\0\\-2\\1\end{bmatrix}
}
{! Setiap vektor di $N(A)$ adalah campuran dari $n-r$ penyelesaian istimewa, dengan tepat satu cara. ¦ Every vector in $N(A)$ is a mixture of the $n-r$ special solutions, in exactly one way.
. **Asumsi:** $A$ punya $n$ kolom dan rank $r$, jadi $n-r$ variabel bebas. $s_1,\dots,s_{n-r}$ dibuat seperti di contoh. ¦ **Assumption:** $A$ has $n$ columns and rank $r$, so $n-r$ free variables. $s_1,\dots,s_{n-r}$ are made as in the example.
. **Langkah 1: kurangkan campurannya.** Ambil $x$ di $N(A)$, dan sebut nilai variabel bebasnya $c_1,\dots,c_{n-r}$. Vektor $y=x-\sum c_js_j$ juga ada di $N(A)$, dan semua variabel bebasnya 0. ¦ **Step 1: subtract the mixture.** Take $x$ in $N(A)$, and call the values of its free variables $c_1,\dots,c_{n-r}$. The vector $y=x-\sum c_js_j$ is also in $N(A)$, and all its free variables are 0.
. **Langkah 2: $y$ nol.** Kalau semua variabel bebas nol, setiap baris dari $Ry=0$ berbunyi "variabel pivot ini sama dengan 0". Jadi $y=0$, dan $x=\sum c_js_j$. ¦ **Step 2: $y$ is zero.** If all free variables are zero, each row of $Ry=0$ reads "this pivot variable equals 0". So $y=0$, and $x=\sum c_js_j$.
. **Langkah 3: hanya satu cara.** Takaran $c_j$ adalah nilai variabel bebas ke-$j$ dari $x$, jadi tidak ada pilihan lain. $\blacksquare$ ¦ **Step 3: only one way.** The amount $c_j$ is the value of the $j$th free variable of $x$, so there is no other choice. $\blacksquare$
. **Batas berlakunya:** kalau urutan variabelnya diganti, penyelesaian istimewanya lain. Nullspace yang dibentuknya tetap sama. ¦ **Where it stops:** if the order of the variables is changed, the special solutions differ. The nullspace they form stays the same.
}
# Empat bentuk yang mungkin ¦ The four possible shapes
. Untuk matriks dengan $m$ baris dan $n$ kolom ada dua pertanyaan yang terpisah. Apakah **selalu ada** penyelesaian? Ya, kalau $r=m$, karena tidak ada baris nol di $R$. Apakah ada **paling banyak satu**? Ya, kalau $r=n$, karena tidak ada variabel bebas. Di tabel ini $F$ adalah kolom-kolom bebasnya. ¦ For a matrix with $m$ rows and $n$ columns there are two separate questions. Does a solution **always exist**? Yes, if $r=m$, because $R$ has no zero row. Is there **at most one**? Yes, if $r=n$, because there are no free variables. In this table $F$ stands for the free columns.
| Rank | $R$ | Banyaknya penyelesaian $Ax=b$ ¦ Number of solutions of $Ax=b$ |
| $r=m=n$ | $I$ | Tepat 1 ¦ Exactly 1 |
| $r=n<m$ | $\begin{bmatrix}I\\0\end{bmatrix}$ | 0 atau 1 ¦ 0 or 1 |
| $r=m<n$ | $\begin{bmatrix}I&F\end{bmatrix}$ | Tak hingga ¦ Infinitely many |
| $r<m,\ r<n$ | $\begin{bmatrix}I&F\\0&0\end{bmatrix}$ | 0 atau tak hingga ¦ 0 or infinitely many |
{= Berapa banyak variabel bebas di $Ax=0$ untuk $A=\begin{bmatrix}1&1&1&1&1\end{bmatrix}$, dan apa artinya di sebuah rangkaian? ¦ How many free variables does $Ax=0$ have for $A=\begin{bmatrix}1&1&1&1&1\end{bmatrix}$, and what does it mean in a circuit?
. **Hitung.** Ada satu pivot, jadi $5-1=4$ variabel bebas. ¦ **Count.** There is one pivot, so $5-1=4$ free variables.
. **Di rangkaian.** $x_1+x_2+x_3+x_4+x_5=0$ adalah [hukum arus Kirchhoff](#/circuits/lessons/kirchhoff) di sebuah simpul dengan lima cabang. Empat arus boleh dipilih bebas, dan yang kelima lalu sudah tertentu. ¦ **In the circuit.** $x_1+x_2+x_3+x_4+x_5=0$ is [Kirchhoff’s current law](#/circuits/lessons/kirchhoff) at a node with five branches. Four currents may be chosen freely, and the fifth is then fixed.
. **Umumnya.** Setiap persamaan baru yang berguna mengurangi kebebasannya dengan satu. Persamaan yang hanya campuran dari persamaan sebelumnya tidak mengurangi apa pun. ¦ **In general.** Every new useful equation reduces the freedom by one. An equation that is only a mixture of earlier ones reduces nothing.
}
# Ringkasan ¦ Summary
| Istilah ¦ Term | Artinya ¦ Meaning |
| $C(A)$ | Semua $Ax$: ruas kanan yang bisa dicapai ¦ All $Ax$: the right sides that can be reached |
| $N(A)$ | Semua $x$ dengan $Ax=0$ ¦ All $x$ with $Ax=0$ |
| $r$ | Rank: banyaknya pivot ¦ Rank: the number of pivots |
| $n-r$ | Banyaknya variabel bebas ¦ The number of free variables |
| $x_p+N(A)$ | Semua penyelesaian $Ax=b$ ¦ All solutions of $Ax=b$ |
# Tantangan ¦ Challenges
{ **Matriks dari matriks.** $A$ berukuran $4\times3$, dan nullspace-nya hanya berisi vektor nol. Bentuk $B=\begin{bmatrix}A&A\end{bmatrix}$ dan $C=\begin{bmatrix}A&A\\A&0\end{bmatrix}$. Cari rank dan nullspace keduanya. ¦ **Matrices of matrices.** $A$ is $4\times3$, and its nullspace contains only the zero vector. Form $B=\begin{bmatrix}A&A\end{bmatrix}$ and $C=\begin{bmatrix}A&A\\A&0\end{bmatrix}$. Find the rank and nullspace of both.
. **$B$.** Tulis masukannya sebagai $x$ di atas $y$, masing-masing dengan 3 bilangan. $B\begin{bmatrix}x\\y\end{bmatrix}=A(x+y)=0$ berarti $x+y=0$, jadi $y=-x$. $x$ boleh bebas, jadi ada 3 variabel bebas, dan rank-nya $6-3=3$. ¦ **$B$.** Write the input as $x$ above $y$, each with 3 numbers. $B\begin{bmatrix}x\\y\end{bmatrix}=A(x+y)=0$ means $x+y=0$, so $y=-x$. $x$ may be anything, so there are 3 free variables, and the rank is $6-3=3$.
. **$C$.** Baris bawahnya memberi $Ax=0$, jadi $x=0$. Baris atasnya lalu memberi $Ay=0$, jadi $y=0$. Nullspace-nya hanya nol, dan rank-nya 6. ¦ **$C$.** The lower row gives $Ax=0$, so $x=0$. The upper row then gives $Ay=0$, so $y=0$. The nullspace is only zero, and the rank is 6.
. Eliminasi juga boleh dilakukan dengan blok-blok seolah mereka bilangan, asalkan urutan perkaliannya dijaga. ¦ Elimination may also be done with blocks as if they were numbers, provided the order of multiplication is kept.
}
{ **Nullspace dari $A^TA$.** Buktikan bahwa $N(A^TA)=N(A)$ untuk setiap matriks real. Mengapa ini penting untuk [kuadrat terkecil](#/math/lessons/la-proyeksi)? Tunjukkan juga bahwa pernyataan itu salah untuk $A^2$ sebagai ganti $A^TA$. ¦ **The nullspace of $A^TA$.** Prove that $N(A^TA)=N(A)$ for every real matrix. Why does this matter for [least squares](#/math/lessons/la-proyeksi)? Also show that the statement is false with $A^2$ in place of $A^TA$.
. **Satu arah.** Kalau $Ax=0$, maka $A^TAx=0$. ¦ **One direction.** If $Ax=0$, then $A^TAx=0$.
. **Arah yang lain.** Kalau $A^TAx=0$, kalikan dengan $x^T$: $x^TA^TAx=(Ax)\cdot(Ax)=\lVert Ax\rVert^2=0$. Tulisan $\lVert\cdot\rVert$ berarti panjang. Vektor dengan panjang nol adalah nol, jadi $Ax=0$. $\blacksquare$ ¦ **The other direction.** If $A^TAx=0$, multiply by $x^T$: $x^TA^TAx=(Ax)\cdot(Ax)=\lVert Ax\rVert^2=0$. The notation $\lVert\cdot\rVert$ means length. A vector of length zero is zero, so $Ax=0$. $\blacksquare$
. **Kegunaannya.** Kalau $N(A)$ hanya berisi nol, matriks persegi $A^TA$ punya invers. Karena itu masalah kuadrat terkecil lalu punya tepat satu jawaban. ¦ **Its use.** If $N(A)$ contains only zero, the square matrix $A^TA$ has an inverse. That is why the least-squares problem then has exactly one answer.
. **Untuk $A^2$.** $A=\begin{bmatrix}0&1\\0&0\end{bmatrix}$ punya $A^2=0$, dengan nullspace seluruh bidang, padahal $N(A)$ hanya sebuah garis. Untuk matriks kompleks $A^T$ harus diganti dengan $A^H$ (transpos dengan semua isinya dikonjugatkan), karena $x^Tx$ bisa nol untuk $x\ne0$. ¦ **For $A^2$.** $A=\begin{bmatrix}0&1\\0&0\end{bmatrix}$ has $A^2=0$, with the whole plane as nullspace, while $N(A)$ is only a line. For complex matrices $A^T$ must be replaced by $A^H$ (the transpose with all entries conjugated), because $x^Tx$ can be zero for $x\ne0$.
}
{ **Gabungan dan irisan.** Apakah irisan dua subruang sebuah subruang? Bagaimana dengan gabungannya? Buktikan juga: sebuah ruang vektor real tidak pernah sama dengan gabungan dua subruang yang masing-masing lebih kecil dari ruang itu. ¦ **Unions and intersections.** Is the intersection of two subspaces a subspace? What about their union? Also prove: a real vector space is never the union of two subspaces that are each smaller than the space.
. **Irisannya** ya: jumlah dua anggotanya ada di keduanya. **Gabungannya** biasanya tidak: sumbu $x$ dan sumbu $y$ di bidang adalah subruang, tetapi $(1,0)+(0,1)$ tidak ada di keduanya. ¦ **The intersection** yes: the sum of two members lies in both. **The union** usually not: the $x$ axis and the $y$ axis of the plane are subspaces, but $(1,0)+(0,1)$ lies in neither.
. **Buktinya.** Misalkan $V=S\cup T$. Ambil $s$ yang tidak di $T$ dan $t$ yang tidak di $S$. Maka $s$ di $S$ dan $t$ di $T$. Di mana $s+t$? Kalau di $S$, maka $t=(s+t)-s$ juga di $S$, dan itu salah. Kalau di $T$, maka $s$ di $T$, dan itu juga salah. $\blacksquare$ ¦ **The proof.** Suppose $V=S\cup T$. Take $s$ not in $T$ and $t$ not in $S$. Then $s$ is in $S$ and $t$ in $T$. Where is $s+t$? If in $S$, then $t=(s+t)-s$ is in $S$ too, which is false. If in $T$, then $s$ is in $T$, which is also false. $\blacksquare$
}
? $A$ berukuran $3\times5$ dengan rank 3. Berapa banyak variabel bebas di $Ax=0$? ¦ $A$ is $3\times5$ with rank 3. How many free variables does $Ax=0$ have?
+ 2
- 3
- 0
- 5
^ $n-r=5-3=2$: kolom yang tidak punya pivot. ¦ $n-r=5-3=2$: the columns without a pivot.
? Mana yang merupakan subruang dari $\mathbb R^3$? ¦ Which of these is a subspace of $\mathbb R^3$?
+ Semua $(x,y,z)$ dengan $x+y=2z$ ¦ All $(x,y,z)$ with $x+y=2z$
- Semua $(x,y,z)$ dengan $x+y=2$ ¦ All $(x,y,z)$ with $x+y=2$
- Semua $(x,y,z)$ dengan $xyz=0$ ¦ All $(x,y,z)$ with $xyz=0$
- Semua $(x,y,z)$ dengan $x\ge0$ ¦ All $(x,y,z)$ with $x\ge0$
^ Yang kedua tidak memuat vektor nol. Yang ketiga gagal untuk penjumlahan, misalnya $(1,1,0)+(0,0,1)$. Yang keempat gagal untuk perkalian dengan $-1$. ¦ The second does not contain the zero vector. The third fails for addition, for example $(1,1,0)+(0,0,1)$. The fourth fails for multiplication by $-1$.
? $Ax=b$ punya penyelesaian untuk **setiap** $b$. Apa yang pasti benar? ¦ $Ax=b$ has a solution for **every** $b$. What is certainly true?
+ $r=m$
- $r=n$
- $m=n$
- $N(A)=\{0\}$
^ Setiap baris harus punya pivot. Kalau $R$ punya baris nol, ada $b$ yang memberi $0=1$ di baris itu. ¦ Every row must have a pivot. If $R$ had a zero row, some $b$ would give $0=1$ in that row.
? Sebuah kolom baru ditambahkan pada $A$. Apa yang bisa terjadi dengan $C(A)$? ¦ A new column is added to $A$. What can happen to $C(A)$?
+ Ia tetap sama atau membesar ¦ It stays the same or grows
- Ia bisa mengecil ¦ It can shrink
- Ia pasti membesar ¦ It must grow
- Ia pasti tetap sama ¦ It must stay the same
^ Ia tetap sama kalau kolom yang baru adalah campuran dari kolom-kolom yang lama. ¦ It stays the same if the new column is a mixture of the old ones.
? $x_p$ adalah penyelesaian $Ax=b$, dan $n$ ada di $N(A)$. Berapa $A(2x_p+3n)$? ¦ $x_p$ is a solution of $Ax=b$, and $n$ is in $N(A)$. What is $A(2x_p+3n)$?
+ $2b$
- $b$
- $5b$
- $0$
^ $2Ax_p+3An=2b+0$.
? Semua fungsi $f$ dengan $f''+f=0$ membentuk ruang vektor. Apa alasannya? ¦ All functions $f$ with $f''+f=0$ form a vector space. What is the reason?
+ Mereka adalah nullspace dari operasi linear $f\mapsto f''+f$ ¦ They are the nullspace of the linear operation $f\mapsto f''+f$
- Setiap kumpulan fungsi membentuk ruang vektor ¦ Every set of functions forms a vector space
- Setiap $f$ di dalamnya kontinu ¦ Every $f$ in it is continuous
- Ruas kanan persamaannya konstan ¦ The right side of the equation is constant
^ Jumlah dua penyelesaian adalah penyelesaian lagi. Anggotanya $c_1\cos t+c_2\sin t$. Dengan ruas kanan 1, yang juga konstan, itu tidak benar lagi. ¦ The sum of two solutions is a solution again. The members are $c_1\cos t+c_2\sin t$. With the right side 1, which is constant too, this would no longer be true.
`),

lesson('la-basis', 'la-ruang', 'Basis, dimensi, dan rank ¦ Basis, dimension and rank', 'Bab ini menjelaskan cara menggambarkan sebuah ruang dengan vektor sesedikit mungkin, dan mengapa banyaknya vektor itu, dimensinya, selalu sama siapa pun yang memilihnya. ¦ This chapter explains how to describe a space with as few vectors as possible, and why that number of vectors, its dimension, is always the same whoever chooses them.', String.raw`
. Keadaan sebuah rangkaian dengan 3 kapasitor dan 2 induktor biasanya ditentukan oleh 5 bilangan. Kamu mungkin memilih tegangan dan arus tertentu, dan orang lain memilih yang lain. Apakah kalian pasti sampai pada bilangan 5 yang sama? Ya, dan itu sebuah teorema yang dibuktikan di bab ini. ¦ The state of a circuit with 3 capacitors and 2 inductors is usually fixed by 5 numbers. You may choose certain voltages and currents, and someone else may choose others. Will you both arrive at the same number 5? Yes, and that is a theorem proved in this chapter.
# Bebas linear, merentang, basis ¦ Independent, spanning, basis
. Untuk menggambarkan sebuah [ruang vektor](#/math/lessons/la-nullspace) kita ingin sekumpulan vektor yang cukup banyak untuk membuat semua anggotanya, tetapi tidak ada yang berlebih. ¦ To describe a [vector space](#/math/lessons/la-nullspace) we want a set of vectors large enough to make all its members, but with none to spare.
: Merentang ¦ Spanning :: $v_1,\dots,v_k$ merentang $V$ kalau setiap anggota $V$ adalah campuran dari mereka. ¦ $v_1,\dots,v_k$ span $V$ if every member of $V$ is a mixture of them.
: Bebas linear ¦ Linearly independent :: $v_1,\dots,v_k$ bebas linear kalau $c_1v_1+\dots+c_kv_k=0$ hanya mungkin dengan semua $c_i=0$. Artinya tidak satu pun dari mereka campuran dari yang lain. Kalau $v_1,\dots,v_k$ dijadikan kolom sebuah matriks, nullspace-nya hanya berisi nol. ¦ $v_1,\dots,v_k$ are linearly independent if $c_1v_1+\dots+c_kv_k=0$ is only possible with all $c_i=0$. This means that none of them is a mixture of the others. If $v_1,\dots,v_k$ are made the columns of a matrix, its nullspace contains only zero.
: Basis ¦ Basis of a space :: sekumpulan vektor yang merentang $V$ **dan** bebas linear. Setiap anggota $V$ lalu bisa ditulis sebagai campuran dari mereka dengan tepat satu cara. Takarannya disebut **koordinat**. ¦ a set of vectors that spans $V$ **and** is linearly independent. Every member of $V$ can then be written as a mixture of them in exactly one way. The amounts are called **coordinates**.
. Di bidang $(1,0)$ dan $(0,1)$ membentuk basis. $(1,1)$ dan $(1,-1)$ juga. Ada tak hingga banyaknya basis, tetapi semuanya punya dua anggota. ¦ In the plane $(1,0)$ and $(0,1)$ form a basis. So do $(1,1)$ and $(1,-1)$. There are infinitely many bases, but all of them have two members.
{! Semua basis dari satu ruang vektor punya banyak anggota yang sama. ¦ All bases of one vector space have the same number of members.
. **Asumsi:** ruangnya punya sebuah basis dengan anggota yang berhingga banyaknya. ¦ **Assumption:** the space has a basis with finitely many members.
. **Langkah 1: misalkan tidak sama.** $v_1,\dots,v_m$ dan $w_1,\dots,w_n$ keduanya basis, dan $n>m$. Setiap $w_j$ adalah campuran dari $v$: $w_j=\sum_ia_{ij}v_i$. Kumpulkan takarannya dalam matriks $A$ dengan $m$ baris dan $n$ kolom. ¦ **Step 1: suppose they differ.** $v_1,\dots,v_m$ and $w_1,\dots,w_n$ are both bases, and $n>m$. Each $w_j$ is a mixture of the $v$: $w_j=\sum_ia_{ij}v_i$. Collect the amounts in a matrix $A$ with $m$ rows and $n$ columns.
. **Langkah 2: ada variabel bebas.** $A$ punya lebih banyak kolom daripada baris, jadi tidak semua kolomnya punya pivot. Karena itu ada $x\ne0$ dengan $Ax=0$. ¦ **Step 2: there is a free variable.** $A$ has more columns than rows, so not all its columns have a pivot. Hence there is an $x\ne0$ with $Ax=0$.
. **Langkah 3: sebuah kontradiksi.** Campur $w$ dengan takaran $x$: ¦ **Step 3: a contradiction.** Mix the $w$ in the amounts $x$:
= \sum_jx_jw_j=\sum_i\Bigl(\sum_ja_{ij}x_j\Bigr)v_i=\sum_i0\cdot v_i=0
. Jadi $w_1,\dots,w_n$ tidak bebas linear, padahal mereka basis. Maka $n\le m$. Dengan menukar peran keduanya didapat $m\le n$. $\blacksquare$ ¦ So $w_1,\dots,w_n$ are not independent, although they are a basis. Hence $n\le m$. Swapping the roles gives $m\le n$. $\blacksquare$
. **Artinya.** Bilangan bersama itu disebut **dimensi**, ditulis $\dim V$. Itulah arti yang tepat dari "banyaknya derajat kebebasan". ¦ **What it means.** That common number is called the **dimension**, written $\dim V$. It is the precise meaning of "the number of degrees of freedom".
. **Batas berlakunya:** ruang semua polinom, atau semua sinyal, tidak punya basis yang berhingga. Dimensinya tak hingga, dan untuk "basis" seperti gelombang-gelombang [deret Fourier](#/signals/lessons/deret-fourier) kita membutuhkan juga pengertian konvergensi. ¦ **Where it stops:** the space of all polynomials, or of all signals, has no finite basis. Its dimension is infinite, and for a "basis" such as the waves of a [Fourier series](#/signals/lessons/deret-fourier) we also need the idea of convergence.
}
# Teorema rank dan nullspace ¦ The rank-nullity theorem
. Sebuah matriks dengan $n$ kolom menerima $n$ bilangan sebagai masukan. Berapa dari kebebasan itu yang sampai ke keluarannya? ¦ A matrix with $n$ columns takes $n$ numbers as its input. How much of that freedom reaches the output?
{! $\dim C(A)=r$ dan $\dim N(A)=n-r$, jadi $\dim C(A)+\dim N(A)=n$. ¦ $\dim C(A)=r$ and $\dim N(A)=n-r$, so $\dim C(A)+\dim N(A)=n$.
. **Asumsi:** $A$ punya $n$ kolom, dan rank $r$ adalah banyaknya pivotnya. ¦ **Assumption:** $A$ has $n$ columns, and the rank $r$ is the number of its pivots.
. **Langkah 1: nullspace-nya.** Di [bab yang lalu](#/math/lessons/la-nullspace) dibuktikan bahwa $n-r$ penyelesaian istimewa membentuk sebuah basis dari $N(A)$. ¦ **Step 1: the nullspace.** The [previous chapter](#/math/lessons/la-nullspace) proved that the $n-r$ special solutions form a basis of $N(A)$.
. **Langkah 2: hubungan antara kolom-kolomnya.** $Ax=0$ punya penyelesaian yang sama dengan $Rx=0$. Setiap penyelesaian adalah sebuah hubungan linear antara kolom-kolomnya. Jadi kolom-kolom $A$ punya hubungan yang tepat sama dengan kolom-kolom $R$. ¦ **Step 2: the relations between the columns.** $Ax=0$ has the same solutions as $Rx=0$. Each solution is a linear relation between the columns. So the columns of $A$ have exactly the same relations as the columns of $R$.
. **Langkah 3: basis ruang kolom.** Di $R$ kolom-kolom pivot adalah kolom-kolom identitas, jadi bebas linear. Setiap kolom yang lain adalah campuran dari kolom pivot di sebelah kirinya. Maka hal yang sama berlaku di $A$: $r$ kolom pivotnya adalah basis dari $C(A)$. $\blacksquare$ ¦ **Step 3: a basis of the column space.** In $R$ the pivot columns are columns of the identity, so they are independent. Every other column is a mixture of the pivot columns to its left. So the same holds in $A$: its $r$ pivot columns are a basis of $C(A)$. $\blacksquare$
. **Artinya.** Dari $n$ derajat kebebasan di masukannya, $r$ sampai ke keluaran, dan $n-r$ hilang menjadi nol. ¦ **What it means.** Of the $n$ degrees of freedom at the input, $r$ reach the output, and $n-r$ are lost in zero.
. **Batas berlakunya:** ambil kolom-kolom itu dari $A$, **bukan** dari $R$. Eliminasi menjaga hubungan antara kolom-kolomnya, tetapi mengubah ruang kolomnya. Untuk ruang yang direntang baris-barisnya justru sebaliknya: baris-baris $R$ boleh dipakai. ¦ **Where it stops:** take those columns from $A$, **not** from $R$. Elimination keeps the relations between the columns, but changes the column space. For the space spanned by the rows it is the other way round: the rows of $R$ may be used.
}
{= Berapa dimensi ruang semua matriks simetris $n\times n$ ($M^T=M$)? Dan ruang semua matriks antisimetris ($M^T=-M$)? ¦ What is the dimension of the space of all symmetric $n\times n$ matrices ($M^T=M$)? And of all antisymmetric matrices ($M^T=-M$)?
. **Simetris.** Diagonalnya dan semua yang di atasnya boleh dipilih bebas, dan yang di bawahnya lalu tertentu. Itu $\frac{n(n+1)}2$ bilangan. ¦ **Symmetric.** The diagonal and everything above it may be chosen freely, and what is below is then fixed. That is $\frac{n(n+1)}2$ numbers.
. **Antisimetris.** Diagonalnya harus 0, jadi hanya yang di atasnya yang bebas: $\frac{n(n-1)}2$. ¦ **Antisymmetric.** The diagonal must be 0, so only what is above it is free: $\frac{n(n-1)}2$.
. **Periksa.** Jumlahnya $n^2$, dimensi ruang semua matriks $n\times n$. Memang harus begitu: setiap matriks terpisah menjadi $M=\frac{M+M^T}2+\frac{M-M^T}2$, dan hanya matriks nol yang termasuk keduanya. ¦ **Check.** The sum is $n^2$, the dimension of the space of all $n\times n$ matrices. It has to be: every matrix splits into $M=\frac{M+M^T}2+\frac{M-M^T}2$, and only the zero matrix belongs to both.
}
{= Polinom berderajat paling tinggi 4 dengan $p(1)=0$ dan $p'(1)=0$ membentuk sebuah subruang. Berapa dimensinya, dan apa basisnya? ¦ The polynomials of degree at most 4 with $p(1)=0$ and $p'(1)=0$ form a subspace. What is its dimension, and what is a basis?
. **Hitung.** Polinom berderajat paling tinggi 4 punya 5 koefisien, jadi ruangnya berdimensi 5. Dua syarat linear yang tidak saling bergantung menguranginya menjadi 3. ¦ **Count.** Polynomials of degree at most 4 have 5 coefficients, so their space has dimension 5. Two independent linear conditions reduce it to 3.
. **Basisnya.** Kedua syarat itu berarti bahwa $(x-1)^2$ membagi $p$, jadi $p=(x-1)^2q$ dengan $q$ berderajat paling tinggi 2. Sebuah basis: $(x-1)^2$, $x(x-1)^2$, $x^2(x-1)^2$. Memang ada tiga. ¦ **A basis.** The two conditions mean that $(x-1)^2$ divides $p$, so $p=(x-1)^2q$ with $q$ of degree at most 2. A basis: $(x-1)^2$, $x(x-1)^2$, $x^2(x-1)^2$. There are indeed three.
}
# Aturan untuk rank ¦ Rules for the rank
. Matriks yang paling sederhana, selain nol, adalah $uv^T$: vektor kolom $u$ kali vektor baris $v^T$. Setiap kolomnya kelipatan dari $u$, jadi rank-nya 1. Setiap matriks dengan rank $r$ adalah jumlah dari $r$ matriks seperti ini, dan tidak bisa dengan yang lebih sedikit. ¦ The simplest matrix, apart from zero, is $uv^T$: a column vector $u$ times a row vector $v^T$. Each of its columns is a multiple of $u$, so its rank is 1. Every matrix of rank $r$ is a sum of $r$ such matrices, and fewer will not do.
= \operatorname{rank}(A+B)\le\operatorname{rank}A+\operatorname{rank}B,\qquad\operatorname{rank}(AB)\le\min(\operatorname{rank}A,\operatorname{rank}B)
. Yang pertama benar karena kolom-kolom $A+B$ adalah campuran dari kolom-kolom $A$ dan $B$ bersama-sama. Yang kedua benar karena kolom-kolom $AB$ adalah campuran kolom-kolom $A$, dan baris-barisnya campuran baris-baris $B$. ¦ The first is true because the columns of $A+B$ are mixtures of the columns of $A$ and $B$ together. The second is true because the columns of $AB$ are mixtures of the columns of $A$, and its rows are mixtures of the rows of $B$.
# Ringkasan ¦ Summary
| Istilah ¦ Term | Artinya ¦ Meaning |
| Merentang ¦ Spanning | Cukup untuk membuat semua anggota ruangnya ¦ Enough to make every member of the space |
| Bebas linear ¦ Independent | Tidak ada yang berlebih ¦ None to spare |
| Basis ¦ A basis | Keduanya: koordinatnya tunggal ¦ Both: the coordinates are unique |
| $\dim V$ | Banyaknya anggota setiap basis ¦ Number of members of any basis |
| $\dim C(A)+\dim N(A)=n$ | $r$ sampai ke keluaran, $n-r$ hilang ¦ $r$ reach the output, $n-r$ are lost |
# Tantangan ¦ Challenges
{ Olimpiade: sebuah matriks dengan $m$ baris dan $n$ kolom berisi bilangan rasional. Di antara nilai mutlak isinya ada paling sedikit $m+n$ bilangan prima yang berbeda. Buktikan bahwa rank-nya paling sedikit 2. ¦ Olympiad: a matrix with $m$ rows and $n$ columns has rational entries. Among the absolute values of its entries there are at least $m+n$ different primes. Prove that its rank is at least 2.
. Sumber: [Putnam 2014 B3](https://kskedlaya.org/putnam-archive/2014.pdf), ditulis dengan kata-kata kita sendiri. ¦ Source: [Putnam 2014 B3](https://kskedlaya.org/putnam-archive/2014.pdf), written in our own words.
. **Langkah 1: andaikan rank-nya 1.** Rank 0 mustahil, karena matriksnya bukan nol. Dengan rank 1 isinya $a_{ij}=u_iv_j$. ¦ **Step 1: suppose the rank is 1.** Rank 0 is impossible, because the matrix is not zero. With rank 1 its entries are $a_{ij}=u_iv_j$.
. **Langkah 2: buat sebuah graf.** Gambar $m$ titik untuk baris-barisnya dan $n$ titik untuk kolom-kolomnya. Untuk masing-masing dari $m+n$ prima itu pilih satu tempatnya, dan hubungkan titik baris dan titik kolomnya dengan sebuah sisi. ¦ **Step 2: make a graph.** Draw $m$ points for the rows and $n$ points for the columns. For each of those $m+n$ primes choose one place where it occurs, and join the points of its row and its column by an edge.
. **Langkah 3: ada lintasan tertutup.** Graf dengan $m+n$ titik tanpa lintasan tertutup punya paling banyak $m+n-1$ sisi. Kita punya $m+n$, jadi ada sebuah lintasan tertutup. Panjangnya genap, karena setiap sisi menyeberang dari baris ke kolom atau sebaliknya. ¦ **Step 3: there is a closed path.** A graph with $m+n$ points and no closed path has at most $m+n-1$ edges. We have $m+n$, so there is a closed path. Its length is even, because every edge crosses from a row to a column or back.
. **Langkah 4: kalikan berselang-seling.** Hasil kali isi di sisi ke-1, 3, 5 dan seterusnya sama dengan hasil kali di sisi ke-2, 4, 6 dan seterusnya. Keduanya adalah hasil kali semua $u_i$ dan $v_j$ yang dilewati. Jadi dua hasil kali prima, tanpa satu pun prima yang sama, bernilai sama, mungkin dengan tanda yang berbeda. Itu bertentangan dengan ketunggalan faktorisasi prima. $\blacksquare$ ¦ **Step 4: multiply alternately.** The product of the entries on edges 1, 3, 5 and so on equals the product on edges 2, 4, 6 and so on. Both are the product of all $u_i$ and $v_j$ that are passed. So two products of primes, without a single prime in common, are equal, possibly up to sign. That contradicts the uniqueness of prime factorisation. $\blacksquare$
}
{ **Ketaksamaan Sylvester.** $A$ punya $n$ kolom dan $B$ punya $n$ baris. Buktikan bahwa $\operatorname{rank}(AB)\ge\operatorname{rank}A+\operatorname{rank}B-n$. ¦ **Sylvester’s inequality.** $A$ has $n$ columns and $B$ has $n$ rows. Prove that $\operatorname{rank}(AB)\ge\operatorname{rank}A+\operatorname{rank}B-n$.
. **Batasi masukannya.** Pakai $A$ hanya untuk vektor-vektor di $C(B)$, subruang dengan dimensi $\operatorname{rank}B$. Keluarannya lalu tepat $C(AB)$. Yang hilang adalah vektor-vektor di $C(B)$ yang juga ada di $N(A)$. ¦ **Restrict the input.** Use $A$ only on vectors in $C(B)$, a subspace of dimension $\operatorname{rank}B$. Its outputs are then exactly $C(AB)$. What is lost are the vectors in $C(B)$ that are also in $N(A)$.
= \operatorname{rank}(AB)=\operatorname{rank}B-\dim\bigl(C(B)\cap N(A)\bigr)\ge\operatorname{rank}B-(n-\operatorname{rank}A)\quad\blacksquare
. **Sebuah pemakaian.** Kalau $A$ persegi dan $A^2=0$, maka $0\ge2\operatorname{rank}A-n$, jadi rank-nya paling besar $\frac n2$. ¦ **One use.** If $A$ is square and $A^2=0$, then $0\ge2\operatorname{rank}A-n$, so its rank is at most $\frac n2$.
}
{ **Matriks yang besar tetapi sederhana.** Matriks $n\times n$ punya isi $a_{ij}=(i+j)^2$. Berapa rank-nya untuk $n$ yang besar? Bagaimana untuk $(i+j)^d$? ¦ **A large but simple matrix.** An $n\times n$ matrix has the entries $a_{ij}=(i+j)^2$. What is its rank for large $n$? And for $(i+j)^d$?
. **Paling besar 3.** $(i+j)^2=i^2\cdot1+2i\cdot j+1\cdot j^2$. Setiap suku adalah fungsi dari $i$ kali fungsi dari $j$, jadi matriks rank 1. Jumlah tiga matriks seperti itu punya rank paling besar 3. ¦ **At most 3.** $(i+j)^2=i^2\cdot1+2i\cdot j+1\cdot j^2$. Each term is a function of $i$ times a function of $j$, so a matrix of rank 1. A sum of three such matrices has rank at most 3.
. **Tepat 3.** Tulis $A=PDP^T$. Kolom-kolom $P$ berisi $1$, $i$ dan $i^2$, dan $D=\begin{bmatrix}0&0&1\\0&2&0\\1&0&0\end{bmatrix}$ punya invers. Untuk $n\ge3$ kolom-kolom $P$ bebas linear, karena polinom berderajat 2 tidak bisa punya 3 akar. ¦ **Exactly 3.** Write $A=PDP^T$. The columns of $P$ hold $1$, $i$ and $i^2$, and $D=\begin{bmatrix}0&0&1\\0&2&0\\1&0&0\end{bmatrix}$ has an inverse. For $n\ge3$ the columns of $P$ are independent, because a polynomial of degree 2 cannot have 3 roots.
. **Umumnya** rank-nya yang terkecil dari $n$ dan $d+1$. Matriks sejuta kali sejuta ini bisa disimpan dengan enam vektor saja. Memanfaatkan rank yang rendah adalah tema bab [SVD](#/math/lessons/la-svd). ¦ **In general** the rank is the smaller of $n$ and $d+1$. This million-by-million matrix can be stored with only six vectors. Exploiting a low rank is the theme of the chapter on the [SVD](#/math/lessons/la-svd).
}
? Diberikan lima vektor di $\mathbb R^4$. Apa yang pasti benar? ¦ Given are five vectors in $\mathbb R^4$. What is certainly true?
+ Mereka tidak bebas linear ¦ They are not independent
- Mereka merentang $\mathbb R^4$ ¦ They span $\mathbb R^4$
- Empat dari mereka membentuk basis ¦ Four of them form a basis
- Mereka bebas linear ¦ They are independent
^ Matriks dengan kelima kolom itu punya 4 baris, jadi paling banyak 4 pivot, dan pasti ada variabel bebas. Bisa saja kelimanya sejajar, jadi yang lain tidak pasti. ¦ The matrix with those five columns has 4 rows, so at most 4 pivots, and there must be a free variable. All five could be parallel, so the other claims are not certain.
? $A$ berukuran $7\times9$ dan $\dim N(A)=4$. Berapa rank-nya? ¦ $A$ is $7\times9$ and $\dim N(A)=4$. What is its rank?
+ 5
- 3
- 4
- 7
^ $r=n-\dim N(A)=9-4$. Banyaknya barisnya tidak dipakai. ¦ $r=n-\dim N(A)=9-4$. The number of rows is not used.
? Berapa dimensi ruang matriks $3\times3$ yang jumlah diagonalnya nol? ¦ What is the dimension of the space of $3\times3$ matrices whose diagonal sums to zero?
+ 8
- 6
- 9
- 3
^ Matriks $3\times3$ punya 9 isi, dan satu syarat linear menguranginya dengan satu. ¦ A $3\times3$ matrix has 9 entries, and one linear condition reduces that by one.
? $u$ dan $v$ vektor kolom yang bukan nol. Berapa rank dari $uv^T$? ¦ $u$ and $v$ are nonzero column vectors. What is the rank of $uv^T$?
+ 1
- 0
- 2
- Itu bergantung pada panjang keduanya ¦ That depends on their lengths
^ Setiap kolomnya kelipatan dari $u$, dan paling sedikit satu kolom tidak nol. ¦ Every column is a multiple of $u$, and at least one column is not zero.
? $A$ punya rank 3 dan $B$ rank 2, dengan ukuran yang sama. Berapa rank $A+B$ yang mungkin? ¦ $A$ has rank 3 and $B$ rank 2, with the same size. Which ranks are possible for $A+B$?
+ 1 sampai 5 ¦ 1 to 5
- 3 sampai 5 ¦ 3 to 5
- Hanya 5 ¦ Only 5
- 0 sampai 5 ¦ 0 to 5
^ Paling besar $3+2$. Dari $A=(A+B)-B$ didapat $3\le\operatorname{rank}(A+B)+2$, jadi paling kecil 1. ¦ At most $3+2$. From $A=(A+B)-B$ we get $3\le\operatorname{rank}(A+B)+2$, so at least 1.
? Dari mana kita mengambil sebuah basis untuk $C(A)$? ¦ Where do we take a basis of $C(A)$ from?
+ Dari kolom-kolom $A$ di tempat pivot ¦ From the columns of $A$ in the pivot positions
- Dari kolom-kolom $R$ di tempat pivot ¦ From the columns of $R$ in the pivot positions
- Dari baris-baris $R$ yang bukan nol ¦ From the nonzero rows of $R$
- Dari kolom-kolom $A$ tanpa pivot ¦ From the columns of $A$ without a pivot
^ Eliminasi mengubah ruang kolomnya, tetapi menjaga tempat-tempat pivotnya. ¦ Elimination changes the column space, but keeps the positions of the pivots.
`),

lesson('la-subruang', 'la-ruang', 'Empat subruang dan rangkaian ¦ The four subspaces and circuits', 'Bab ini menjelaskan empat subruang yang dimiliki setiap matriks dan hubungan tegak lurus di antaranya. Untuk rangkaian listrik hubungan itu menjadi KCL, KVL, dan teorema Tellegen. ¦ This chapter explains the four subspaces that belong to every matrix, and the perpendicular relations between them. For electric circuits those relations become KCL, KVL and Tellegen’s theorem.', String.raw`
. [Hukum arus dan hukum tegangan Kirchhoff](#/circuits/lessons/kirchhoff) tampak seperti dua hukum yang terpisah: yang satu tentang simpul, yang lain tentang loop. Ternyata keduanya dua sisi dari satu matriks yang sama. Untuk melihatnya kita membutuhkan semua subruang dari sebuah matriks. ¦ [Kirchhoff’s current law and voltage law](#/circuits/lessons/kirchhoff) look like two separate laws: one about nodes, the other about loops. It turns out that they are two sides of one and the same matrix. To see this we need all the subspaces of a matrix.
. Ruang kolom $C(A)$ dan nullspace $N(A)$ sudah kita kenal dari [bab-bab yang lalu](#/math/lessons/la-basis). Dua yang lain adalah ruang yang sama untuk transposnya, $A^T$, yang kolom-kolomnya adalah baris-baris $A$. ¦ The column space $C(A)$ and the nullspace $N(A)$ are known from the [previous chapters](#/math/lessons/la-basis). The other two are the same spaces for the transpose $A^T$, whose columns are the rows of $A$.
: Ruang baris dan nullspace kiri ¦ Row space and left nullspace :: ruang baris $C(A^T)$ adalah semua campuran baris-baris $A$. Nullspace kiri $N(A^T)$ adalah semua $y$ dengan $A^Ty=0$, atau $y^TA=0$: takaran yang membuat campuran baris-barisnya nol. ¦ the row space $C(A^T)$ is all mixtures of the rows of $A$. The left nullspace $N(A^T)$ is all $y$ with $A^Ty=0$, or $y^TA=0$: the amounts for which the mixture of the rows is zero.
. Untuk matriks dengan $m$ baris, $n$ kolom dan rank $r$ dimensinya sebagai berikut. Ruang baris dan ruang kolom punya dimensi yang sama, karena setiap pivot terletak di satu baris dan satu kolom. ¦ For a matrix with $m$ rows, $n$ columns and rank $r$ the dimensions are as follows. The row space and the column space have the same dimension, because each pivot lies in one row and one column.
| Subruang ¦ Subspace | Bagian dari ¦ Part of | Dimensi ¦ Dimension |
| Ruang baris $C(A^T)$ ¦ Row space $C(A^T)$ | $\mathbb R^n$ | $r$ |
| Nullspace $N(A)$ | $\mathbb R^n$ | $n-r$ |
| Ruang kolom $C(A)$ ¦ Column space $C(A)$ | $\mathbb R^m$ | $r$ |
| Nullspace kiri $N(A^T)$ ¦ Left nullspace $N(A^T)$ | $\mathbb R^m$ | $m-r$ |
# Berpasangan dan tegak lurus ¦ In pairs, and perpendicular
{! Setiap vektor di ruang baris tegak lurus pada setiap vektor di nullspace, dan bersama-sama keduanya mengisi $\mathbb R^n$. ¦ Every vector of the row space is perpendicular to every vector of the nullspace, and together they fill $\mathbb R^n$.
. **Asumsi:** matriksnya real, dan "tegak lurus" berarti hasil kali titiknya nol. ¦ **Assumption:** the matrix is real, and "perpendicular" means that the dot product is zero.
. **Langkah 1: tegak lurus.** Setiap baris dari $Ax=0$ berbunyi: hasil kali titik baris $A$ itu dengan $x$ nol. Jadi $x$ tegak lurus pada semua baris, dan maka pada semua campurannya. ¦ **Step 1: perpendicular.** Each row of $Ax=0$ reads: the dot product of that row of $A$ with $x$ is zero. So $x$ is perpendicular to all rows, and therefore to all their mixtures.
. **Langkah 2: gabungkan kedua basisnya.** Keduanya bersama-sama berisi $r+(n-r)=n$ vektor. Mereka bebas linear: kalau $a+b=0$ dengan $a$ di ruang baris dan $b$ di nullspace, maka $0=a\cdot(a+b)=\lVert a\rVert^2+0$, jadi $a=0$ dan $b=0$. ¦ **Step 2: join the two bases.** Together they contain $r+(n-r)=n$ vectors. These are independent: if $a+b=0$ with $a$ in the row space and $b$ in the nullspace, then $0=a\cdot(a+b)=\lVert a\rVert^2+0$, so $a=0$ and $b=0$.
. **Langkah 3: kesimpulannya.** $n$ vektor yang bebas linear di $\mathbb R^n$ membentuk sebuah basis. $\blacksquare$ ¦ **Step 3: the conclusion.** $n$ independent vectors in $\mathbb R^n$ form a basis. $\blacksquare$
. **Artinya.** Setiap $x$ terpisah dengan satu cara menjadi $x_r+x_n$, dengan $x_r$ di ruang baris dan $x_n$ di nullspace, dan $Ax=Ax_r$. Untuk $A^T$ hal yang sama berlaku: $C(A)$ dan $N(A^T)$ saling tegak lurus dan mengisi $\mathbb R^m$. ¦ **What it means.** Every $x$ splits in one way into $x_r+x_n$, with $x_r$ in the row space and $x_n$ in the nullspace, and $Ax=Ax_r$. The same holds for $A^T$: $C(A)$ and $N(A^T)$ are perpendicular and fill $\mathbb R^m$.
. **Batas berlakunya:** untuk matriks kompleks $A^T$ harus diganti dengan $A^H$, transpos dengan semua isinya dikonjugatkan. ¦ **Where it stops:** for complex matrices $A^T$ must be replaced by $A^H$, the transpose with all entries conjugated.
}
. Dari sini mengikuti sebuah alat yang berguna, yang disebut **alternatif Fredholm**. $Ax=b$ punya penyelesaian tepat kalau $b$ ada di $C(A)$, jadi tepat kalau $b$ tegak lurus pada setiap $y$ di $N(A^T)$. Untuk membuktikan bahwa sebuah sistem **tidak** punya penyelesaian cukup menunjukkan satu $y$ dengan $A^Ty=0$ dan $y^Tb\ne0$. ¦ From this follows a useful tool, called the **Fredholm alternative**. $Ax=b$ has a solution exactly when $b$ is in $C(A)$, so exactly when $b$ is perpendicular to every $y$ in $N(A^T)$. To prove that a system has **no** solution it is enough to show one $y$ with $A^Ty=0$ and $y^Tb\ne0$.
{= Buktikan dengan satu vektor bahwa $x+y=1$, $y+z=2$, $x+2y+z=4$ tidak punya penyelesaian. ¦ Prove with a single vector that $x+y=1$, $y+z=2$, $x+2y+z=4$ has no solution.
. **Cari takarannya.** Ruas kiri persamaan pertama ditambah yang kedua dikurangi yang ketiga adalah nol. Jadi untuk $(1,1,-1)$ berlaku $A^Ty=0$. ¦ **Find the amounts.** The left side of the first equation plus the second minus the third is zero. So for $(1,1,-1)$ we have $A^Ty=0$.
. **Lakukan yang sama di kanan.** $1+2-4=-1\ne0$. Jadi $0=-1$, dan itu mustahil. ¦ **Do the same on the right.** $1+2-4=-1\ne0$. So $0=-1$, which is impossible.
. **Artinya.** Vektor ini sebuah **sertifikat**: siapa pun bisa memeriksanya dalam satu baris, tanpa mengulang eliminasinya. ¦ **What it means.** This vector is a **certificate**: anyone can check it in one line, without repeating the elimination.
}
# Rangkaian sebagai matriks ¦ A circuit as a matrix
. Lupakan dulu komponen-komponennya, dan lihat hanya bagaimana sebuah rangkaian tersambung. Yang tersisa sebuah **graf**: titik-titik (simpul) yang dihubungkan garis-garis (cabang). Beri setiap cabang sebuah arah, terserah ke mana. ¦ Forget the components for a moment, and look only at how a circuit is connected. What remains is a **graph**: points (nodes) joined by lines (branches). Give each branch a direction, whichever you like.
: Matriks insidensi ¦ Incidence matrix :: untuk $n$ simpul dan $m$ cabang matriks $A$ dengan $m$ baris dan $n$ kolom. Baris ke-$k$ punya $-1$ di simpul tempat cabang $k$ mulai, $+1$ di simpul tempat ia berakhir, dan 0 di tempat lain. ¦ for $n$ nodes and $m$ branches, the matrix $A$ with $m$ rows and $n$ columns. Row $k$ has $-1$ at the node where branch $k$ starts, $+1$ at the node where it ends, and 0 elsewhere.
. Keempat subruangnya sekarang punya arti listrik. ¦ The four subspaces now have an electrical meaning.
* **$C(A)$: tegangan.** Kalau $x$ berisi potensial semua simpul, $Ax$ berisi beda potensial di setiap cabang. Jadi $C(A)$ adalah semua tegangan cabang yang memenuhi hukum tegangan Kirchhoff (KVL). ¦ **$C(A)$: voltages.** If $x$ holds the potentials of all nodes, $Ax$ holds the potential difference across every branch. So $C(A)$ is all branch voltages that satisfy Kirchhoff’s voltage law (KVL).
* **$N(A)$: ground.** Potensial yang tidak menghasilkan tegangan apa pun, yaitu semua simpul sama. Karena itu satu simpul boleh dipilih sebagai titik nol. ¦ **$N(A)$: the ground.** Potentials that produce no voltage at all, that is, all nodes equal. That is why one node may be chosen as the zero.
* **$N(A^T)$: arus.** $A^Ty=0$ berarti bahwa di setiap simpul arus yang masuk sama dengan yang keluar. Itu hukum arus Kirchhoff (KCL). Jadi $N(A^T)$ adalah semua arus yang mengalir berputar di dalam loop. ¦ **$N(A^T)$: currents.** $A^Ty=0$ means that at each node as much current enters as leaves. That is Kirchhoff’s current law (KCL). So $N(A^T)$ is all currents that flow round in loops.
{! Untuk graf yang terhubung $\operatorname{rank}A=n-1$, dan banyaknya loop yang bebas adalah $m-n+1$. ¦ For a connected graph $\operatorname{rank}A=n-1$, and the number of independent loops is $m-n+1$.
. **Asumsi:** grafnya terhubung, artinya ada jalan dari setiap simpul ke setiap simpul lain. ¦ **Assumption:** the graph is connected, meaning that there is a path from every node to every other.
. **Langkah 1: nullspace-nya.** Kalau $Ax=0$, kedua ujung setiap cabang punya potensial yang sama. Karena terhubung, semua simpul punya potensial yang sama, jadi $x=c\,(1,\dots,1)$. Maka $\dim N(A)=1$. ¦ **Step 1: the nullspace.** If $Ax=0$, the two ends of each branch have the same potential. As the graph is connected, all nodes have the same potential, so $x=c\,(1,\dots,1)$. Hence $\dim N(A)=1$.
. **Langkah 2: rank-nya.** $r=n-\dim N(A)=n-1$. ¦ **Step 2: the rank.** $r=n-\dim N(A)=n-1$.
. **Langkah 3: loop-loopnya.** $\dim N(A^T)=m-r=m-n+1$. $\blacksquare$ ¦ **Step 3: the loops.** $\dim N(A^T)=m-r=m-n+1$. $\blacksquare$
. **Artinya.** Untuk graf yang bisa digambar tanpa garis yang berpotongan ini adalah rumus Euler: banyaknya simpul, dikurangi cabang, ditambah loop, selalu 1. ¦ **What it means.** For a graph that can be drawn without crossing lines this is Euler’s formula: the number of nodes, minus branches, plus loops, is always 1.
. **Batas berlakunya:** kalau grafnya terdiri dari $k$ bagian yang terpisah, seperti kedua sisi sebuah trafo, rank-nya $n-k$, dan setiap bagian membutuhkan titik nolnya sendiri. ¦ **Where it stops:** if the graph consists of $k$ separate parts, like the two sides of a transformer, the rank is $n-k$, and each part needs its own zero.
}
. **Teorema Tellegen.** Tegangan $v$ ada di $C(A)$, dan arus $y$ ada di $N(A^T)$. Kedua ruang itu saling tegak lurus, jadi $\sum v_ky_k=0$: jumlah daya di seluruh rangkaian nol. Kita tidak memakai sifat satu pun komponen. Tegangan dan arusnya bahkan boleh berasal dari dua rangkaian yang berbeda, asalkan tersambung dengan cara yang sama. ¦ **Tellegen’s theorem.** The voltages $v$ lie in $C(A)$, and the currents $y$ in $N(A^T)$. Those two spaces are perpendicular, so $\sum v_ky_k=0$: the total power in the whole circuit is zero. We used no property of any component. The voltages and currents may even come from two different circuits, as long as they are connected in the same way.
{= Tiga simpul dihubungkan oleh tiga resistor 1 Ω dalam bentuk segitiga. Cari matriks simpulnya, dan hambatan antara dua simpul. ¦ Three nodes are joined by three 1 Ω resistors in a triangle. Find the nodal matrix, and the resistance between two nodes.
. **Rumus umumnya.** Hukum Ohm mengatakan bahwa arus di setiap cabang adalah konduktansinya kali beda potensialnya. Kumpulkan konduktansi $\frac1R$ di matriks diagonal $C$. Menggabungkannya dengan KCL memberi $A^TCA\,x=f$, dengan $f$ arus yang dimasukkan dari luar ke setiap simpul. ¦ **The general formula.** Ohm’s law says that the current in each branch is its conductance times its potential difference. Collect the conductances $\frac1R$ in a diagonal matrix $C$. Combined with KCL this gives $A^TCA\,x=f$, with $f$ the currents fed into the nodes from outside.
. **Di sini** $C=I$, jadi ¦ **Here** $C=I$, so
= A^TA=\begin{bmatrix}2&-1&-1\\-1&2&-1\\-1&-1&2\end{bmatrix}
. **Hambatannya.** Masukkan 1 A di simpul 1 dan keluarkan di simpul 3, yang kita jadikan titik nol. Baris dan kolom 3 lalu hilang: $2x_1-x_2=1$ dan $-x_1+2x_2=0$, jadi $x_1=\frac23$. Hambatannya $\frac23$ Ω. Itu cocok dengan 1 Ω yang paralel dengan 2 Ω. ¦ **The resistance.** Feed in 1 A at node 1 and take it out at node 3, which we make the zero. Row and column 3 then drop out: $2x_1-x_2=1$ and $-x_1+2x_2=0$, so $x_1=\frac23$. The resistance is $\frac23$ Ω. That agrees with 1 Ω in parallel with 2 Ω.
. Bentuk $A^TCA$ muncul di banyak bidang: gaya di sebuah jembatan, metode elemen hingga, dan kuadrat terkecil dengan bobot. ¦ The form $A^TCA$ appears in many fields: the forces in a bridge, the finite element method, and weighted least squares.
}
# Ringkasan ¦ Summary
| Subruang ¦ Subspace | Tegak lurus pada ¦ Perpendicular to | Di sebuah rangkaian ¦ In a circuit |
| $C(A)$ | $N(A^T)$ | Tegangan yang memenuhi KVL ¦ Voltages satisfying KVL |
| $N(A^T)$ | $C(A)$ | Arus yang memenuhi KCL ¦ Currents satisfying KCL |
| $N(A)$ | $C(A^T)$ | Semua simpul berpotensial sama ¦ All nodes at the same potential |
| $C(A^T)$ | $N(A)$ | Arus masukan dengan jumlah nol ¦ Input currents that sum to zero |
# Tantangan ¦ Challenges
{ **Semua terhubung dengan semua.** Di graf lengkap $K_n$ setiap pasang dari $n$ simpul dihubungkan oleh resistor 1 Ω. Berapa hambatan antara dua simpul? Pakai $A^TA=nI-\mathbf1\mathbf1^T$, dengan $\mathbf1$ vektor yang semua isinya 1. ¦ **Everyone connected to everyone.** In the complete graph $K_n$ every pair of the $n$ nodes is joined by a 1 Ω resistor. What is the resistance between two nodes? Use $A^TA=nI-\mathbf1\mathbf1^T$, with $\mathbf1$ the vector of all ones.
. **Periksa rumusnya.** Setiap simpul punya $n-1$ tetangga, jadi di diagonal ada $n-1$, dan di tempat lain $-1$. ¦ **Check the formula.** Each node has $n-1$ neighbours, so the diagonal holds $n-1$, and all other places $-1$.
. **Selesaikan.** Masukkan 1 A di simpul 1 dan keluarkan di simpul 2, jadi $f=e_1-e_2$ dan $\mathbf1^Tf=0$. Coba $x=\frac fn$: $A^TAx=f-\frac1n\mathbf1(\mathbf1^Tf)=f$. Beda potensialnya $x_1-x_2=\frac2n$, jadi hambatannya $\frac2n$ Ω. ¦ **Solve.** Feed in 1 A at node 1 and take it out at node 2, so $f=e_1-e_2$ and $\mathbf1^Tf=0$. Try $x=\frac fn$: $A^TAx=f-\frac1n\mathbf1(\mathbf1^Tf)=f$. The potential difference is $x_1-x_2=\frac2n$, so the resistance is $\frac2n$ Ω.
. **Periksa hasilnya.** $n=2$ memberi 1 Ω, dan $n=3$ memberi $\frac23$ Ω seperti di contoh. ¦ **Check the result.** $n=2$ gives 1 Ω, and $n=3$ gives $\frac23$ Ω as in the example.
}
{ **Resiprositas.** Di sebuah jaringan resistor kita menaruh sumber tegangan $E$ di cabang $a$ dan mengukur arus di cabang $b$. Lalu sumbernya dipindahkan ke $b$ dan arusnya diukur di $a$. Buktikan bahwa kedua arus itu sama. ¦ **Reciprocity.** In a network of resistors we place a voltage source $E$ in branch $a$ and measure the current in branch $b$. Then the source is moved to $b$ and the current is measured in $a$. Prove that the two currents are equal.
. **Dua keadaan.** Sebut $(v,i)$ tegangan dan arus di keadaan pertama, dan $(v',i')$ di keadaan kedua. Sambungannya sama, jadi teorema Tellegen boleh dipakai bersilangan: $\sum v_ki'_k=0=\sum v'_ki_k$. ¦ **Two states.** Call $(v,i)$ the voltages and currents in the first state, and $(v',i')$ in the second. The connections are the same, so Tellegen’s theorem may be used crosswise: $\sum v_ki'_k=0=\sum v'_ki_k$.
. **Resistornya hilang.** Di setiap resistor $v_ki'_k=R_ki_ki'_k=v'_ki_k$, jadi di selisih kedua jumlah itu resistor-resistornya saling menghapus. ¦ **The resistors drop out.** In each resistor $v_ki'_k=R_ki_ki'_k=v'_ki_k$, so in the difference of the two sums the resistors cancel.
. **Yang tersisa cabang $a$ dan $b$.** Di keadaan pertama $v_a=E$ dan $v_b=0$, dan di yang kedua $v'_a=0$ dan $v'_b=E$. Jadi $E\,i'_a=E\,i_b$. $\blacksquare$ ¦ **Branches $a$ and $b$ remain.** In the first state $v_a=E$ and $v_b=0$, and in the second $v'_a=0$ and $v'_b=E$. So $E\,i'_a=E\,i_b$. $\blacksquare$
. Dalam bahasa matriks: $A^TCA$ simetris, jadi inversnya juga. Transistor merusak simetri ini, dan karena itu penguat bisa meneruskan sinyal ke satu arah saja. ¦ In the language of matrices: $A^TCA$ is symmetric, so its inverse is too. Transistors break this symmetry, and that is why an amplifier can pass a signal in one direction only.
}
{ **Peringkat tim.** Empat tim saling bertanding, dan $b_k$ adalah selisih skor di pertandingan ke-$k$. Kapan ada "kekuatan" $x_i$ untuk setiap tim, sehingga setiap selisih skor tepat $x_i-x_j$? Apa yang bisa dilakukan kalau tidak ada? ¦ **Ranking teams.** Four teams play each other, and $b_k$ is the score difference in game $k$. When are there "strengths" $x_i$ for each team, such that every score difference is exactly $x_i-x_j$? What can be done if there are none?
. **Syaratnya.** Ini $Ax=b$ dengan matriks insidensi dari graf pertandingannya. $b$ harus tegak lurus pada $N(A^T)$, jadi selisih-selisih di sepanjang setiap loop harus berjumlah nol, seperti KVL. Kalau A menang 3 atas B, dan B menang 2 atas C, maka A harus menang 5 atas C. ¦ **The condition.** This is $Ax=b$ with the incidence matrix of the graph of games. $b$ must be perpendicular to $N(A^T)$, so the differences around every loop must sum to zero, as in KVL. If A beats B by 3, and B beats C by 2, then A must beat C by 5.
. **Kalau tidak dipenuhi**, cari $x$ yang paling cocok dengan kuadrat terkecil: $A^TAx=A^Tb$. Itu tepat persamaan simpul sebuah rangkaian dengan baterai $b_k$ di setiap cabang. ¦ **If it is not met**, find the best-fitting $x$ by least squares: $A^TAx=A^Tb$. That is exactly the nodal equation of a circuit with a battery $b_k$ in each branch.
}
? $A$ berukuran $5\times8$ dengan rank 3. Berapa $\dim N(A^T)$? ¦ $A$ is $5\times8$ with rank 3. What is $\dim N(A^T)$?
+ 2
- 5
- 3
- 0
^ $A^T$ punya $m=5$ kolom, jadi $m-r=5-3$. ¦ $A^T$ has $m=5$ columns, so $m-r=5-3$.
? $b$ tegak lurus pada setiap $y$ dengan $A^Ty=0$. Apa yang mengikuti? ¦ $b$ is perpendicular to every $y$ with $A^Ty=0$. What follows?
+ $Ax=b$ punya paling sedikit satu penyelesaian ¦ $Ax=b$ has at least one solution
- $b=0$
- $Ax=b$ punya tepat satu penyelesaian ¦ $Ax=b$ has exactly one solution
- $b$ ada di $N(A)$ ¦ $b$ lies in $N(A)$
^ $C(A)$ berisi tepat semua vektor yang tegak lurus pada $N(A^T)$. Apakah penyelesaiannya tunggal ditentukan oleh $N(A)$. ¦ $C(A)$ consists of exactly all vectors perpendicular to $N(A^T)$. Whether the solution is unique is decided by $N(A)$.
? Sebuah rangkaian yang terhubung punya 6 simpul dan 10 cabang. Berapa persamaan loop yang bebas? ¦ A connected circuit has 6 nodes and 10 branches. How many independent loop equations are there?
+ 5
- 4
- 6
- 10
^ $m-n+1=10-6+1$.
? Apa isi nullspace dari matriks insidensi sebuah graf yang terhubung? ¦ What does the nullspace of the incidence matrix of a connected graph contain?
+ Potensial yang sama di semua simpul ¦ The same potential at all nodes
- Semua arus loop ¦ All loop currents
- Hanya vektor nol ¦ Only the zero vector
- Semua tegangan cabang ¦ All branch voltages
^ Menambahkan bilangan yang sama ke semua potensial tidak mengubah satu tegangan pun. Itulah kebebasan untuk memilih ground. ¦ Adding the same number to all potentials changes no voltage at all. That is the freedom to choose the ground.
? Apakah teorema Tellegen berlaku untuk rangkaian dengan dioda? ¦ Does Tellegen’s theorem hold for a circuit with diodes?
+ Ya, karena ia hanya memakai KCL dan KVL ¦ Yes, because it uses only KCL and KVL
- Tidak, karena dioda tidak linear ¦ No, because diodes are not linear
- Ya, tetapi hanya untuk arus searah ¦ Yes, but only for direct current
- Ya, tetapi hanya untuk dioda ideal ¦ Yes, but only for ideal diodes
^ Yang linear di sini adalah sambungannya (matriks insidensinya), bukan komponennya. ¦ What is linear here is the way of connecting (the incidence matrix), not the components.
? Tulis $x=x_r+x_n$, dengan $x_r$ di ruang baris dan $x_n$ di nullspace. Mana penyelesaian $Ax=b$ yang **terpendek**? ¦ Write $x=x_r+x_n$, with $x_r$ in the row space and $x_n$ in the nullspace. Which is the **shortest** solution of $Ax=b$?
+ $x_r$ saja ¦ $x_r$ alone
- $x_n$ saja ¦ $x_n$ alone
- $x_r-x_n$
- Tidak ada yang terpendek ¦ There is no shortest one
^ Karena tegak lurus, $\lVert x\rVert^2=\lVert x_r\rVert^2+\lVert x_n\rVert^2$, dan $x_n$ boleh dibuang tanpa mengubah $Ax$. Dari sini berasal pseudoinvers. ¦ As they are perpendicular, $\lVert x\rVert^2=\lVert x_r\rVert^2+\lVert x_n\rVert^2$, and $x_n$ may be dropped without changing $Ax$. This is where the pseudoinverse comes from.
`),
];
