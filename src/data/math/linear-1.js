// Linear algebra 1–5: elimination, LU, vector spaces, the four subspaces. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const SPACES = [
lesson('la-eliminasi', 'la-ruang', 'Persamaan linear dan eliminasi ¦ Linear equations and elimination', 'Cara menyelesaikan sistem yang kamu tahu dari SMA, dilihat sebagai perkalian matriks. ¦ The way you solved systems at school, seen as matrix multiplication.', String.raw`
. Analisis simpul sebuah rangkaian dengan seribu simpul menghasilkan seribu persamaan. Komputer menyelesaikannya dengan cara yang sama seperti kamu di SMA: hilangkan satu variabel demi satu. Yang baru di sini adalah cara melihatnya. ¦ Nodal analysis of a circuit with a thousand nodes gives a thousand equations. A computer solves them the way you did at school: remove one variable at a time. What is new here is how to look at it.
= \begin{aligned}x+2y+z&=3\\2x+5y&=1\\-x+y+4z&=4\end{aligned}\qquad\Longleftrightarrow\qquad\underbrace{\begin{bmatrix}1&2&1\\2&5&0\\-1&1&4\end{bmatrix}}_{A}\begin{bmatrix}x\\y\\z\end{bmatrix}=\begin{bmatrix}3\\1\\4\end{bmatrix}
# Dua cara membaca Ax = b ¦ Two ways to read Ax = b
* **Per baris:** tiap persamaan adalah bidang, dan solusinya titik potong ketiganya. ¦ **By rows:** each equation is a plane, and the solution is where all three meet.
* **Per kolom:** $x\,\mathbf a_1+y\,\mathbf a_2+z\,\mathbf a_3=\mathbf b$. Pertanyaannya: campuran kolom mana yang menghasilkan $\mathbf b$? ¦ **By columns:** $x\,\mathbf a_1+y\,\mathbf a_2+z\,\mathbf a_3=\mathbf b$. The question: which mix of columns gives $\mathbf b$?
. Cara kedua terasa aneh di awal, tapi dialah yang dipakai di sisa mata kuliah ini. "Apakah ada solusinya?" berubah jadi "apakah $\mathbf b$ ada di ruang yang direntang kolom-kolom $A$?" ¦ The second feels odd at first, but it is the one the rest of this course uses. "Is there a solution?" becomes "does $\mathbf b$ lie in the space spanned by the columns of $A$?"
{= Selesaikan sistem di atas dengan eliminasi. ¦ Solve the system above by elimination.
. Tulis matriks yang diperluas, lalu kurangi baris dengan kelipatan baris di atasnya. Angka pertama yang tersisa di tiap baris disebut **pivot**. ¦ Write the augmented matrix, then subtract multiples of the rows above. The first number left in each row is called a **pivot**.
= \left[\begin{array}{rrr|r}1&2&1&3\\2&5&0&1\\-1&1&4&4\end{array}\right]\to\left[\begin{array}{rrr|r}1&2&1&3\\0&1&-2&-5\\0&3&5&7\end{array}\right]\to\left[\begin{array}{rrr|r}1&2&1&3\\0&1&-2&-5\\0&0&11&22\end{array}\right]
. Pivotnya 1, 1, 11. Substitusi balik dari bawah: $z=2$, $y=-5+2z=-1$, $x=3-2y-z=3$. ¦ The pivots are 1, 1, 11. Substitute back from the bottom: $z=2$, $y=-5+2z=-1$, $x=3-2y-z=3$.
. Cek lewat kolom: $3(1,2,-1)-(2,5,1)+2(1,0,4)=(3,1,4)$ ✓. ¦ Check by columns: $3(1,2,-1)-(2,5,1)+2(1,0,4)=(3,1,4)$ ✓.
}
# Tiap langkah adalah sebuah matriks ¦ Every step is a matrix
. "Kurangi baris 2 dengan 2 kali baris 1" sama dengan mengalikan dari kiri dengan ¦ "Subtract 2 times row 1 from row 2" is the same as multiplying from the left by
= E_{21}=\begin{bmatrix}1&0&0\\-2&1&0\\0&0&1\end{bmatrix}
. Baris hasil kali $EA$ adalah campuran baris $A$, dengan takaran dari baris $E$. Kalikan dari **kiri** untuk mengolah baris, dari **kanan** untuk mengolah kolom. ¦ Each row of $EA$ is a mix of the rows of $A$, with amounts taken from the row of $E$. Multiply from the **left** to act on rows, from the **right** to act on columns.
{! Eliminasi nggak mengubah himpunan solusi. ¦ Elimination does not change the set of solutions.
. **Asumsi:** langkahnya hanya: menambah kelipatan satu baris ke baris lain, menukar dua baris, atau mengalikan baris dengan angka bukan nol. ¦ **Assumption:** the only steps are adding a multiple of one row to another, swapping two rows, or multiplying a row by a nonzero number.
. Tiap langkah adalah perkalian dengan matriks $E$ yang punya kebalikan: tambahkan yang tadi dikurangkan, tukar lagi, atau bagi lagi. ¦ Each step multiplies by a matrix $E$ that can be undone: add back what was subtracted, swap again, or divide again.
. Kalau $Ax=b$, maka $EAx=Eb$. Sebaliknya kalau $EAx=Eb$, kalikan dengan $E^{-1}$ dan dapat $Ax=b$. Jadi kedua sistem punya solusi yang persis sama. $\blacksquare$ ¦ If $Ax=b$ then $EAx=Eb$. Conversely, if $EAx=Eb$, multiply by $E^{-1}$ to get $Ax=b$. So both systems have exactly the same solutions. $\blacksquare$
. **Batas berlakunya:** kuncinya "bisa dibatalkan". Mengalikan baris dengan 0, atau mengkuadratkan kedua ruas, bisa menambah solusi palsu. ¦ **Where it stops:** the key is "can be undone". Multiplying a row by 0, or squaring both sides, can add false solutions.
}
# Kalau pivotnya habis ¦ When pivots run out
. Kalau di posisi pivot muncul 0, tukar dengan baris di bawahnya. Kalau semua di bawahnya juga 0, matriksnya **singular**: kolom itu cuma campuran kolom sebelumnya. ¦ If a 0 appears in a pivot position, swap with a row below. If everything below is 0 too, the matrix is **singular**: that column is just a mix of earlier columns.
{! Sistem linear punya nol, satu, atau tak hingga solusi. Nggak pernah tepat dua. ¦ A linear system has zero, one or infinitely many solutions. Never exactly two.
. **Asumsi:** koefisiennya bilangan real (atau kompleks). ¦ **Assumption:** the coefficients are real (or complex).
. Misalkan $x\ne y$ dua-duanya solusi. Untuk sembarang $t$: ¦ Suppose $x\ne y$ are both solutions. For any $t$:
= A\bigl(tx+(1-t)y\bigr)=t\,b+(1-t)\,b=b
. Jadi seluruh garis lewat $x$ dan $y$ adalah solusi. $\blacksquare$ ¦ So the whole line through $x$ and $y$ consists of solutions. $\blacksquare$
. Dalam bahasa pivot, untuk matriks persegi $n\times n$: $n$ pivot berarti tepat satu solusi untuk **setiap** $b$. Kurang dari $n$ berarti nol atau tak hingga, tergantung $b$. ¦ In terms of pivots, for a square $n\times n$ matrix: $n$ pivots mean exactly one solution for **every** $b$. Fewer mean zero or infinitely many, depending on $b$.
. **Batas berlakunya:** persamaan nonlinear bebas dari aturan ini: $x^2=4$ punya tepat dua. Di aritmetika modulo 2, "tak hingga" jadi $2^k$. ¦ **Where it stops:** nonlinear equations are free of this rule: $x^2=4$ has exactly two. In arithmetic modulo 2, "infinitely many" becomes $2^k$.
}
{= Untuk $k$ dan $c$ mana sistem ini punya nol, satu, atau tak hingga solusi? $x+y+z=1$, $x+2y+3z=2$, $x+3y+kz=c$. ¦ For which $k$ and $c$ does this have zero, one or infinitely many solutions? $x+y+z=1$, $x+2y+3z=2$, $x+3y+kz=c$.
= \left[\begin{array}{rrr|r}1&1&1&1\\1&2&3&2\\1&3&k&c\end{array}\right]\to\left[\begin{array}{rrr|r}1&1&1&1\\0&1&2&1\\0&0&k-5&c-3\end{array}\right]
. $k\ne5$: tiga pivot, satu solusi. $k=5$ dan $c\ne3$: baris terakhir berbunyi $0=c-3$, mustahil. $k=5$ dan $c=3$: baris terakhir $0=0$, jadi $z$ bebas dan solusinya satu garis. ¦ $k\ne5$: three pivots, one solution. $k=5$ and $c\ne3$: the last row says $0=c-3$, impossible. $k=5$ and $c=3$: the last row is $0=0$, so $z$ is free and the solutions form a line.
. Secara geometri, saat $k=5$ ketiga bidang sejajar dengan satu garis yang sama, seperti halaman buku (tak hingga) atau sisi prisma segitiga (nol). ¦ Geometrically, at $k=5$ all three planes are parallel to one common line, like pages of a book (infinitely many) or the sides of a triangular prism (none).
}
# Tantangan ¦ Challenges
{ Matriks tridiagonal $K_n$ punya 2 di diagonal dan $-1$ di sampingnya (dari rangkaian tangga, atau dari turunan kedua yang didiskritkan). Buktikan pivot ke-$k$-nya $\frac{k+1}{k}$. ¦ The tridiagonal matrix $K_n$ has 2 on the diagonal and $-1$ beside it (from a ladder circuit, or a discretised second derivative). Prove that its $k$th pivot is $\frac{k+1}{k}$.
. Eliminasi di kolom $k-1$ hanya menyentuh baris $k$, karena yang lain sudah 0. Pivot barunya $d_k=2-\frac{(-1)(-1)}{d_{k-1}}=2-\frac1{d_{k-1}}$, dengan $d_1=2$. ¦ Eliminating column $k-1$ touches only row $k$, since the rest is already 0. The new pivot is $d_k=2-\frac{(-1)(-1)}{d_{k-1}}=2-\frac1{d_{k-1}}$, with $d_1=2$.
. Induksi: kalau $d_{k-1}=\frac{k}{k-1}$, maka $d_k=2-\frac{k-1}{k}=\frac{k+1}{k}$. $\blacksquare$ Semuanya di atas 1, jadi nggak pernah perlu menukar baris. Hasil kalinya $n+1$, dan nanti itu jadi determinannya. ¦ Induction: if $d_{k-1}=\frac{k}{k-1}$, then $d_k=2-\frac{k-1}{k}=\frac{k+1}{k}$. $\blacksquare$ All are above 1, so no row swap is ever needed. Their product is $n+1$, which will turn out to be the determinant.
}
{ Buktikan bahwa selalu ada tepat satu polinom berderajat paling tinggi $n-1$ yang melewati $n$ titik dengan $t_1,\dots,t_n$ berbeda, tanpa menghitung satu pivot pun. ¦ Prove that exactly one polynomial of degree at most $n-1$ passes through $n$ points with distinct $t_1,\dots,t_n$, without computing a single pivot.
. Syaratnya sistem persegi $n\times n$ untuk koefisiennya. Cukup buktikan pivotnya $n$, dan itu setara dengan: sistem **homogen** (semua nilai 0) hanya punya solusi nol. ¦ The conditions form a square $n\times n$ system for the coefficients. It is enough to show that it has $n$ pivots, which is the same as: the **homogeneous** system (all values 0) has only the zero solution.
. Solusi homogen adalah polinom berderajat $\le n-1$ dengan $n$ akar berbeda. Polinom bukan nol nggak bisa punya akar lebih banyak dari derajatnya, jadi polinomnya nol. $\blacksquare$ Pola ini sering dipakai: **keunikan yang mudah memberi keberadaan secara gratis**, asal matriksnya persegi. ¦ A homogeneous solution is a polynomial of degree $\le n-1$ with $n$ distinct roots. A nonzero polynomial cannot have more roots than its degree, so it is zero. $\blacksquare$ A pattern worth remembering: **easy uniqueness gives existence for free**, as long as the matrix is square.
}
{ $A$ dan $B$ matriks persegi dan $AB=I$. Buktikan $BA=I$. Lalu beri contoh $A$ dan $B$ bukan persegi yang memenuhi $AB=I$ tapi $BA\ne I$. ¦ $A$ and $B$ are square with $AB=I$. Prove that $BA=I$. Then give non-square $A$ and $B$ with $AB=I$ but $BA\ne I$.
. Kalau $Bx=0$ maka $x=ABx=0$. Jadi $B$ punya $n$ pivot, dan $By=c$ bisa diselesaikan untuk setiap $c$. Ambil sembarang $c=By$: $BAc=BABy=By=c$. Karena $c$ sembarang, $BA=I$. $\blacksquare$ ¦ If $Bx=0$ then $x=ABx=0$. So $B$ has $n$ pivots, and $By=c$ is solvable for every $c$. Take any $c=By$: $BAc=BABy=By=c$. Since $c$ was arbitrary, $BA=I$. $\blacksquare$
. Bukan persegi: $A=\begin{bmatrix}1&0\end{bmatrix}$, $B=\begin{bmatrix}1\\0\end{bmatrix}$. $AB=1$, tapi $BA=\begin{bmatrix}1&0\\0&0\end{bmatrix}$. Di ruang berdimensi tak hingga buktinya juga gagal: geser barisan ke kanan lalu ke kiri mengembalikannya, tapi kebalikannya membuang suku pertama. ¦ Not square: $A=\begin{bmatrix}1&0\end{bmatrix}$, $B=\begin{bmatrix}1\\0\end{bmatrix}$. $AB=1$, but $BA=\begin{bmatrix}1&0\\0&0\end{bmatrix}$. In infinite dimensions the proof fails as well: shifting a sequence right then left restores it, but the other order loses the first term.
}
? Matriks $E$ dikalikan ke $A$ dari **kanan**, $AE$. Yang diolah? ¦ A matrix $E$ multiplies $A$ from the **right**, $AE$. What does it act on?
+ Kolom $A$ ¦ The columns of $A$
- Baris $A$ ¦ The rows of $A$
- Diagonal $A$ saja ¦ Only the diagonal of $A$
- Baris dan kolom sekaligus ¦ Rows and columns at once
^ Kolom ke-$j$ dari $AE$ adalah $A$ kali kolom ke-$j$ dari $E$, yaitu campuran kolom $A$. ¦ Column $j$ of $AE$ is $A$ times column $j$ of $E$, a mix of the columns of $A$.
? Sistem $3\times3$ berakhir dengan baris $0\ 0\ 0\ |\ 4$. Artinya? ¦ A $3\times3$ system ends with the row $0\ 0\ 0\ |\ 4$. That means?
+ Nggak ada solusi ¦ No solution
- Tak hingga solusi ¦ Infinitely many solutions
- $z=4$
- Harus tukar baris dulu ¦ Rows must be swapped first
^ Baris itu berbunyi $0=4$. ¦ That row says $0=4$.
? $x$ dan $y$ dua-duanya memenuhi $Ax=b$. Yang pasti memenuhi $Av=0$? ¦ Both $x$ and $y$ satisfy $Ax=b$. Which certainly satisfies $Av=0$?
+ $x-y$
- $x+y$
- $2x$
- $\frac{x+y}{2}$
^ $A(x-y)=b-b=0$. Rata-ratanya justru solusi $Ax=b$ lagi. ¦ $A(x-y)=b-b=0$. The average is again a solution of $Ax=b$.
? Pivot pertama 0, tapi di bawahnya ada angka bukan nol. Langkahmu? ¦ The first pivot is 0, but there is a nonzero number below it. What next?
+ Tukar baris, lalu lanjut ¦ Swap rows and carry on
- Berhenti: matriksnya singular ¦ Stop: the matrix is singular
- Bagi baris itu dengan 0 ¦ Divide the row by 0
- Hapus kolomnya ¦ Delete the column
^ Singular baru terbukti kalau seluruh kolom di bawah posisi pivot juga nol. ¦ It is singular only if the whole column below the pivot position is zero too.
? $E$ mengurangi baris 3 dengan 5 kali baris 1. $E^{-1}$? ¦ $E$ subtracts 5 times row 1 from row 3. $E^{-1}$?
+ Menambah 5 kali baris 1 ke baris 3 ¦ Adds 5 times row 1 to row 3
- Mengurangi baris 1 dengan 5 kali baris 3 ¦ Subtracts 5 times row 3 from row 1
- Membagi baris 3 dengan 5 ¦ Divides row 3 by 5
- Nggak ada ¦ It does not exist
^ Baris 1 nggak berubah, jadi langkahnya bisa langsung dibatalkan. ¦ Row 1 did not change, so the step can be undone directly.
? $\mathbf b$ bukan campuran kolom $A$. $Ax=\mathbf b$ punya? ¦ $\mathbf b$ is not a mix of the columns of $A$. Then $Ax=\mathbf b$ has?
+ Nol solusi ¦ No solution
- Satu solusi ¦ One solution
- Tak hingga solusi ¦ Infinitely many solutions
- Tergantung ukuran $A$ ¦ It depends on the size of $A$
^ $Ax$ **adalah** campuran kolom $A$. ¦ $Ax$ **is** a mix of the columns of $A$.
`),

lesson('la-lu', 'la-ruang', 'Invers dan faktorisasi LU ¦ Inverses and LU factorisation', 'Kenapa komputer hampir nggak pernah menghitung invers, dan apa yang disimpannya sebagai ganti. ¦ Why computers almost never compute an inverse, and what they store instead.', String.raw`
. Rangkaian yang sama, sumber yang berbeda-beda: matriksnya tetap, ruas kanannya berganti seribu kali. Mengulang eliminasi seribu kali itu boros. Simpan saja langkah-langkahnya. ¦ The same circuit with different sources: the matrix stays, the right-hand side changes a thousand times. Repeating elimination a thousand times is a waste. Store the steps instead.
# Eliminasi yang diingat ¦ Elimination, remembered
. Eliminasi memberi $E_{32}E_{31}E_{21}A=U$, dengan $U$ segitiga atas. Pindahkan ke kanan: ¦ Elimination gives $E_{32}E_{31}E_{21}A=U$, with $U$ upper triangular. Move the $E$s across:
= A=E_{21}^{-1}E_{31}^{-1}E_{32}^{-1}\,U=LU
. Keajaiban kecilnya: $L$ berisi pengali-pengalinya **apa adanya**, tanpa perhitungan tambahan. ¦ The small miracle: $L$ holds the multipliers **as they are**, with no extra computation.
= \begin{bmatrix}1&2&1\\2&5&0\\-1&1&4\end{bmatrix}=\begin{bmatrix}1&0&0\\2&1&0\\-1&3&1\end{bmatrix}\begin{bmatrix}1&2&1\\0&1&-2\\0&0&11\end{bmatrix}
. Alasannya: baris 3 dari $U$ adalah baris 3 dari $A$ dikurangi $l_{31}$ kali baris 1 dari $U$ dan $l_{32}$ kali baris 2 dari $U$. Pindahkan kembali, dan itulah baris 3 dari $LU$. ¦ The reason: row 3 of $U$ is row 3 of $A$ minus $l_{31}$ times row 1 of $U$ and $l_{32}$ times row 2 of $U$. Move those back and you have row 3 of $LU$.
{= Pakai LU di atas untuk menyelesaikan $Ax=(3,1,4)$. ¦ Use the LU above to solve $Ax=(3,1,4)$.
. Pecah jadi dua sistem segitiga. Pertama $Lc=b$ dari atas: $c_1=3$, $c_2=1-2\cdot3=-5$, $c_3=4+3-3(-5)=22$. ¦ Split it into two triangular systems. First $Lc=b$ from the top: $c_1=3$, $c_2=1-2\cdot3=-5$, $c_3=4+3-3(-5)=22$.
. Lalu $Ux=c$ dari bawah: $x_3=2$, $x_2=-5+4=-1$, $x_1=3+2-2=3$. Sama seperti sebelumnya, dan untuk $b$ berikutnya matriks $A$ nggak perlu disentuh lagi. ¦ Then $Ux=c$ from the bottom: $x_3=2$, $x_2=-5+4=-1$, $x_1=3+2-2=3$. The same as before, and for the next $b$ the matrix $A$ need not be touched again.
}
{! Faktorisasi $A=LDU$ unik. ¦ The factorisation $A=LDU$ is unique.
. **Asumsi:** $A$ punya invers dan bisa dieliminasi tanpa tukar baris. $L$ dan $U$ segitiga dengan angka 1 di diagonal, $D$ diagonal. ¦ **Assumption:** $A$ is invertible and needs no row swaps. $L$ and $U$ are triangular with ones on the diagonal, $D$ is diagonal.
. Misalkan $L_1D_1U_1=L_2D_2U_2$. Pindahkan: ¦ Suppose $L_1D_1U_1=L_2D_2U_2$. Rearrange:
= L_2^{-1}L_1\,D_1=D_2\,U_2U_1^{-1}
. Ruas kiri segitiga bawah, ruas kanan segitiga atas (hasil kali dan invers matriks segitiga tetap segitiga). Jadi keduanya diagonal. $L_2^{-1}L_1$ punya angka 1 di diagonal, maka $L_2^{-1}L_1=I$. Sama untuk $U$, dan akhirnya $D_1=D_2$. $\blacksquare$ ¦ The left side is lower triangular and the right side upper triangular (products and inverses of triangular matrices stay triangular). So both are diagonal. $L_2^{-1}L_1$ has ones on its diagonal, hence $L_2^{-1}L_1=I$. The same for $U$, and then $D_1=D_2$. $\blacksquare$
. **Akibatnya:** kalau $A$ simetris, $A=A^T=U^TDL^T$ juga faktorisasi yang sah, jadi $U=L^T$ dan $A=LDL^T$. Separuh pekerjaan hilang. ¦ **A consequence:** if $A$ is symmetric, $A=A^T=U^TDL^T$ is a valid factorisation too, so $U=L^T$ and $A=LDL^T$. Half the work disappears.
. **Batas berlakunya:** $\begin{bmatrix}0&1\\1&0\end{bmatrix}$ punya invers tapi nggak punya LU sama sekali. Dengan tukar baris selalu ada $PA=LU$. Untuk matriks singular, LU bisa ada tapi nggak unik. ¦ **Where it stops:** $\begin{bmatrix}0&1\\1&0\end{bmatrix}$ is invertible but has no LU at all. With row swaps there is always $PA=LU$. For singular matrices an LU may exist but need not be unique.
}
# Berapa mahal? ¦ What does it cost?
{! LU matriks $n\times n$ penuh butuh kira-kira $\frac{n^3}{3}$ perkalian. ¦ LU of a full $n\times n$ matrix takes about $\frac{n^3}{3}$ multiplications.
. **Asumsi:** matriksnya penuh, dan satu "langkah" adalah satu perkalian dan satu pengurangan. ¦ **Assumption:** the matrix is full, and one "step" is one multiplication and one subtraction.
. Saat menghapus kolom $k$, ada $m=n-k$ baris di bawahnya, masing-masing dengan $m$ angka yang harus diubah (dan 1 pengali). Jadi $m^2+m$ langkah. ¦ When clearing column $k$ there are $m=n-k$ rows below, each with $m$ numbers to change (plus 1 multiplier). That is $m^2+m$ steps.
= \sum_{m=1}^{n-1}(m^2+m)=\frac{(n-1)n(n+1)}{3}=\frac{n^3-n}{3}
. Lalu tiap ruas kanan cuma $n^2$ langkah: $\frac{n(n-1)}2$ untuk $L$ dan $\frac{n(n+1)}2$ untuk $U$. $\blacksquare$ ¦ After that each right-hand side costs only $n^2$ steps: $\frac{n(n-1)}2$ for $L$ and $\frac{n(n+1)}2$ for $U$. $\blacksquare$
. **Batas berlakunya:** matriks rangkaian hampir seluruhnya nol. Untuk matriks tridiagonal biayanya cuma sebanding dengan $n$. SPICE hidup dari itu. ¦ **Where it stops:** circuit matrices are almost all zeros. For a tridiagonal matrix the cost only grows like $n$. SPICE lives off that.
}
| Pekerjaan untuk $n=1000$ ¦ Job for $n=1000$ | Langkah ¦ Steps
| LU sekali ¦ One LU | $3.3\times10^8$
| Satu ruas kanan lagi ¦ One more right-hand side | $10^6$
| Menghitung $A^{-1}$ ¦ Computing $A^{-1}$ | $10^9$
| Mengalikan $A^{-1}b$ ¦ Multiplying $A^{-1}b$ | $10^6$
. Baris terakhir sama mahalnya dengan memakai $L$ dan $U$. Jadi invers nggak menghemat apa-apa, tiga kali lebih mahal di awal, dan biasanya kurang teliti. **Tulis $A^{-1}b$ di kertas, tapi hitung dengan ‹solve(A, b)›.** ¦ The last row costs as much as using $L$ and $U$. So the inverse saves nothing, costs three times more up front, and is usually less accurate. **Write $A^{-1}b$ on paper, but compute ‹solve(A, b)›.**
# Invers, saat memang dibutuhkan ¦ The inverse, when you do need it
. Gauss-Jordan mengerjakan semua kolom $I$ sekaligus: $[A\,|\,I]\to[I\,|\,A^{-1}]$. Untuk $2\times2$: ¦ Gauss-Jordan handles all columns of $I$ at once: $[A\,|\,I]\to[I\,|\,A^{-1}]$. For $2\times2$:
= \begin{bmatrix}a&b\\c&d\end{bmatrix}^{-1}=\frac{1}{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix},\qquad (AB)^{-1}=B^{-1}A^{-1}
{= Sebuah resistor ditambahkan ke rangkaian. Matriksnya berubah jadi $A+uv^T$ (rank satu). Hitung inversnya dari $A^{-1}$ yang lama, untuk $A=2I$, $u=v=(1,1,1)$. ¦ A resistor is added to a circuit. The matrix becomes $A+uv^T$ (rank one). Find its inverse from the old $A^{-1}$, for $A=2I$, $u=v=(1,1,1)$.
. Rumus Sherman-Morrison: ¦ The Sherman-Morrison formula:
= (A+uv^T)^{-1}=A^{-1}-\frac{A^{-1}uv^TA^{-1}}{1+v^TA^{-1}u}
. Cek dengan mengalikan $A+uv^T$. Tulis $w=A^{-1}u$ dan $s=v^Tw$: $I+uv^TA^{-1}-\frac{u v^TA^{-1}+u\,s\,v^TA^{-1}}{1+s}=I$ ✓. ¦ Check by multiplying by $A+uv^T$. Write $w=A^{-1}u$ and $s=v^Tw$: $I+uv^TA^{-1}-\frac{u v^TA^{-1}+u\,s\,v^TA^{-1}}{1+s}=I$ ✓.
. Di sini $s=\frac32$, jadi inversnya $\frac12I-\frac{1/4}{5/2}\mathbf 1\mathbf 1^T=\frac12I-\frac1{10}\mathbf 1\mathbf 1^T$: 0.4 di diagonal, $-0.1$ di luar. Rumus ini dipakai filter adaptif untuk memperbarui diri di tiap sampel. ¦ Here $s=\frac32$, so the inverse is $\frac12I-\frac{1/4}{5/2}\mathbf 1\mathbf 1^T=\frac12I-\frac1{10}\mathbf 1\mathbf 1^T$: 0.4 on the diagonal, $-0.1$ elsewhere. Adaptive filters use this formula to update themselves at every sample.
}
# Tantangan ¦ Challenges
{ Buktikan rumus invers $K_n$ (2 di diagonal, $-1$ di samping): $(K_n^{-1})_{ij}=\frac{i\,(n+1-j)}{n+1}$ untuk $i\le j$. Kenapa inversnya penuh padahal $K_n$ nyaris kosong? ¦ Prove the formula for the inverse of $K_n$ (2 on the diagonal, $-1$ beside it): $(K_n^{-1})_{ij}=\frac{i\,(n+1-j)}{n+1}$ for $i\le j$. Why is the inverse full although $K_n$ is nearly empty?
. Kolom ke-$j$ dari inversnya, $x$, memenuhi $-x_{i-1}+2x_i-x_{i+1}=\delta_{ij}$ dengan $x_0=x_{n+1}=0$. Jadi $x$ lurus di kiri dan kanan $j$, dan kemiringannya turun 1 di $j$. ¦ Column $j$ of the inverse, $x$, satisfies $-x_{i-1}+2x_i-x_{i+1}=\delta_{ij}$ with $x_0=x_{n+1}=0$. So $x$ is straight on both sides of $j$, and its slope drops by 1 at $j$.
. Dari kiri: $x_i=i\,\alpha$. Dari kanan: $x_i=(n+1-i)\,\beta$. Sama di $j$: $j\alpha=(n+1-j)\beta$. Patahannya: $\alpha+\beta=1$. Hasilnya $\alpha=\frac{n+1-j}{n+1}$. $\blacksquare$ ¦ From the left: $x_i=i\,\alpha$. From the right: $x_i=(n+1-i)\,\beta$. Equal at $j$: $j\alpha=(n+1-j)\beta$. The kink: $\alpha+\beta=1$. This gives $\alpha=\frac{n+1-j}{n+1}$. $\blacksquare$
. Artinya: satu sumber arus di simpul $j$ mengangkat tegangan **semua** simpul tangga resistor. Pengaruh lokal, akibat global. Ini versi diskrit dari fungsi Green. ¦ The meaning: one current source at node $j$ raises the voltage of **every** node of a resistor ladder. Local cause, global effect. This is the discrete version of a Green's function.
}
{ Tunjukkan bahwa $I-A$ punya invers $I+A+A^2+\dots+A^{m-1}$ kalau $A^m=0$. Terapkan pada $\begin{bmatrix}1&-2&0\\0&1&-3\\0&0&1\end{bmatrix}$. ¦ Show that $I-A$ has inverse $I+A+A^2+\dots+A^{m-1}$ when $A^m=0$. Apply it to $\begin{bmatrix}1&-2&0\\0&1&-3\\0&0&1\end{bmatrix}$.
. Kalikan: $(I-A)(I+A+\dots+A^{m-1})=I-A^m=I$. Deret geometri, tapi berhenti sendiri. $\blacksquare$ ¦ Multiply: $(I-A)(I+A+\dots+A^{m-1})=I-A^m=I$. A geometric series that stops by itself. $\blacksquare$
. Di sini $A$ punya 2 dan 3 tepat di atas diagonal, $A^2$ hanya punya $2\cdot3=6$ di pojok, dan $A^3=0$: ¦ Here $A$ has 2 and 3 just above the diagonal, $A^2$ has only $2\cdot3=6$ in the corner, and $A^3=0$:
= \begin{bmatrix}1&2&6\\0&1&3\\0&0&1\end{bmatrix}
. Ekonom menyebutnya model Leontief: untuk membuat satu mobil butuh baja, untuk baja butuh listrik, dan seterusnya. $A^k$ adalah kebutuhan di tingkat ke-$k$. ¦ Economists call it the Leontief model: a car needs steel, steel needs electricity, and so on. $A^k$ is the demand at level $k$.
}
{ Buktikan: kalau $I-AB$ punya invers, maka $I-BA$ juga, dengan $(I-BA)^{-1}=I+B(I-AB)^{-1}A$. Dari mana orang bisa menemukan rumus ini? ¦ Prove: if $I-AB$ is invertible then so is $I-BA$, with $(I-BA)^{-1}=I+B(I-AB)^{-1}A$. How could anyone discover this formula?
. Menemukannya: pura-pura deret geometrinya konvergen. $I+BA+BABA+\dots=I+B(I+AB+ABAB+\dots)A$. Itu tebakan, bukan bukti. ¦ Discovering it: pretend that the geometric series converges. $I+BA+BABA+\dots=I+B(I+AB+ABAB+\dots)A$. That is a guess, not a proof.
. Membuktikannya: tulis $M=(I-AB)^{-1}$, jadi $M-ABM=I$. ¦ Proving it: write $M=(I-AB)^{-1}$, so $M-ABM=I$.
= (I-BA)(I+BMA)=I-BA+B(M-ABM)A=I-BA+BA=I\quad\blacksquare
. $A$ dan $B$ boleh bukan persegi. Kalau $A$ berukuran $1\times n$, invers matriks $n\times n$ berubah jadi satu pembagian. Itulah Sherman-Morrison. ¦ $A$ and $B$ need not be square. If $A$ is $1\times n$, an $n\times n$ inverse turns into a single division. That is Sherman-Morrison.
}
? $l_{32}$ di $L$ adalah? ¦ The entry $l_{32}$ of $L$ is?
+ Pengali yang dipakai saat menghapus posisi (3, 2) ¦ The multiplier used to clear position (3, 2)
- Negatif dari pengali itu ¦ Minus that multiplier
- Pivot kedua ¦ The second pivot
- Isi (3, 2) dari $A$ ¦ The (3, 2) entry of $A$
^ $E$ berisi negatifnya, dan $L$ berisi inversnya. ¦ $E$ holds the negative, and $L$ holds the inverse.
? $n$ digandakan. LU jadi berapa kali lebih lama? ¦ $n$ doubles. LU takes how many times longer?
+ 8
- 2
- 4
- 6
^ $n^3$. ¦ $n^3$.
? $(ABC)^{-1}$?
+ $C^{-1}B^{-1}A^{-1}$
- $A^{-1}B^{-1}C^{-1}$
- $B^{-1}A^{-1}C^{-1}$
- $C^{-1}A^{-1}B^{-1}$
^ Lepas sepatu dulu, baru kaus kaki. ¦ Take off the shoes first, then the socks.
? Kapan $PA=LU$ membutuhkan $P\ne I$? ¦ When does $PA=LU$ need $P\ne I$?
+ Saat ada nol di posisi pivot ¦ When a zero sits in a pivot position
- Saat $A$ nggak simetris ¦ When $A$ is not symmetric
- Saat $A$ singular ¦ When $A$ is singular
- Selalu ¦ Always
^ Di komputer $P$ juga dipakai untuk pivot yang kecil, supaya galat pembulatannya nggak membengkak. ¦ Computers also use $P$ for small pivots, to keep rounding errors from growing.
? $A$ simetris dan bisa dieliminasi tanpa tukar baris. Maka? ¦ $A$ is symmetric and needs no row swaps. Then?
+ $A=LDL^T$
- $A=LL$
- $A=L+L^T$
- $A=DLU^T$
^ Dari keunikan $LDU$. ¦ From the uniqueness of $LDU$.
? Kamu punya $LU$ dan 500 ruas kanan, $n=2000$. Biaya totalnya setelah LU? ¦ You have $LU$ and 500 right-hand sides, $n=2000$. Total cost after the LU?
+ $2\times10^9$
- $4\times10^6$
- $1.3\times10^{12}$
- $10^6$
^ $500\cdot n^2=500\cdot4\times10^6$. LU-nya sendiri $2.7\times10^9$. ¦ $500\cdot n^2=500\cdot4\times10^6$. The LU itself took $2.7\times10^9$.
`),

lesson('la-nullspace', 'la-ruang', 'Ruang vektor dan nullspace ¦ Vector spaces and the nullspace', 'Semua solusi Ax = b sekaligus: satu solusi khusus ditambah seluruh nullspace. ¦ Every solution of Ax = b at once: one particular solution plus the whole nullspace.', String.raw`
. Tiga persamaan dengan empat variabel nggak punya jawaban tunggal. Pertanyaan yang benar bukan "berapa $x$?" tapi "seperti apa **kumpulan** semua jawabannya?" ¦ Three equations in four unknowns have no single answer. The right question is not "what is $x$?" but "what does the **set** of all answers look like?"
# Ruang dan subruang ¦ Spaces and subspaces
. **Ruang vektor** adalah kumpulan benda yang bisa dijumlahkan dan dikalikan angka tanpa keluar dari kumpulan itu. Bendanya nggak harus panah: matriks, polinom, dan sinyal juga bisa. **Subruang** adalah bagian yang tertutup terhadap dua operasi itu. ¦ A **vector space** is a collection of things you can add and scale without leaving the collection. They need not be arrows: matrices, polynomials and signals qualify too. A **subspace** is a part closed under both operations.
* **Ruang kolom** $C(A)$: semua $Ax$. $Ax=b$ punya solusi tepat kalau $b\in C(A)$. ¦ **Column space** $C(A)$: all $Ax$. $Ax=b$ is solvable exactly when $b\in C(A)$.
* **Nullspace** $N(A)$: semua $x$ dengan $Ax=0$. ¦ **Nullspace** $N(A)$: all $x$ with $Ax=0$.
. Tes tercepat untuk menolak: subruang selalu memuat nol. Garis yang nggak lewat titik asal gugur seketika. ¦ The fastest test for rejection: a subspace always contains zero. A line that misses the origin fails at once.
{! $N(A)$ adalah subruang, dan himpunan solusi $Ax=b$ adalah $x_p+N(A)$. ¦ $N(A)$ is a subspace, and the solution set of $Ax=b$ is $x_p+N(A)$.
. **Asumsi:** ada paling sedikit satu solusi $x_p$. ¦ **Assumption:** there is at least one solution $x_p$.
. Kalau $Au=Av=0$, maka $A(cu+dv)=0$. Jadi $N(A)$ tertutup. ¦ If $Au=Av=0$ then $A(cu+dv)=0$. So $N(A)$ is closed.
. Kalau $n\in N(A)$, $A(x_p+n)=b$. Sebaliknya, kalau $Ax=b$, maka $A(x-x_p)=0$, jadi $x=x_p+n$ dengan $n=x-x_p\in N(A)$. Nggak ada solusi yang terlewat. $\blacksquare$ ¦ If $n\in N(A)$, then $A(x_p+n)=b$. Conversely, if $Ax=b$ then $A(x-x_p)=0$, so $x=x_p+n$ with $n=x-x_p\in N(A)$. No solution is missed. $\blacksquare$
. **Batas berlakunya:** kalau $b\ne0$, himpunan solusinya sendiri **bukan** subruang (nolnya nggak ikut), melainkan subruang yang digeser. Bentuk yang sama muncul di persamaan diferensial: solusi partikular ditambah solusi homogen. ¦ **Where it stops:** if $b\ne0$ the solution set itself is **not** a subspace (zero is missing) but a shifted one. The same form appears in differential equations: a particular solution plus the homogeneous ones.
}
# Bentuk eselon tereduksi ¦ Reduced row echelon form
. Lanjutkan eliminasi ke atas juga, dan jadikan tiap pivot 1. Hasilnya $R$, **bentuk eselon tereduksi**. Kolom berpivot jadi kolom identitas. Kolom lain disebut kolom **bebas**. Jumlah pivot adalah **rank** $r$. ¦ Continue elimination upwards too, and make each pivot 1. The result $R$ is the **reduced row echelon form**. Pivot columns become columns of the identity. The others are **free** columns. The number of pivots is the **rank** $r$.
{= Cari semua solusi $Ax=b$ untuk ¦ Find all solutions of $Ax=b$ for
= A=\begin{bmatrix}1&2&0&1\\2&4&1&4\\3&6&1&5\end{bmatrix},\qquad b=\begin{bmatrix}1\\5\\6\end{bmatrix}
= \left[\begin{array}{rrrr|r}1&2&0&1&1\\2&4&1&4&5\\3&6&1&5&6\end{array}\right]\to\left[\begin{array}{rrrr|r}1&2&0&1&1\\0&0&1&2&3\\0&0&0&0&0\end{array}\right]
. Pivot di kolom 1 dan 3, jadi $r=2$. $x_2$ dan $x_4$ bebas. ¦ Pivots in columns 1 and 3, so $r=2$. $x_2$ and $x_4$ are free.
. **Solusi khusus:** isi yang bebas dengan 0: $x_p=(1,0,3,0)$. ¦ **Particular solution:** set the free variables to 0: $x_p=(1,0,3,0)$.
. **Nullspace:** isi satu variabel bebas dengan 1, sisanya 0, dan ruas kanan 0: $s_1=(-2,1,0,0)$, $s_2=(-1,0,-2,1)$. ¦ **Nullspace:** set one free variable to 1, the rest to 0, with right-hand side 0: $s_1=(-2,1,0,0)$, $s_2=(-1,0,-2,1)$.
= x=\begin{bmatrix}1\\0\\3\\0\end{bmatrix}+c_1\begin{bmatrix}-2\\1\\0\\0\end{bmatrix}+c_2\begin{bmatrix}-1\\0\\-2\\1\end{bmatrix}
}
{! Setiap vektor di nullspace adalah campuran $n-r$ solusi istimewa, dengan cara tunggal. ¦ Every nullspace vector is a mix of the $n-r$ special solutions, in exactly one way.
. **Asumsi:** $A$ berukuran $m\times n$ dengan rank $r$, dan $s_1,\dots,s_{n-r}$ dibuat seperti di contoh. ¦ **Assumption:** $A$ is $m\times n$ of rank $r$, and $s_1,\dots,s_{n-r}$ are built as in the example.
. Ambil $x\in N(A)$ dengan variabel bebas $c_1,\dots,c_{n-r}$. Vektor $y=x-\sum c_js_j$ juga ada di $N(A)$, dan semua variabel bebasnya 0. Tapi di $Ry=0$, tiap baris lalu berbunyi "variabel pivot = 0". Jadi $y=0$. ¦ Take $x\in N(A)$ with free variables $c_1,\dots,c_{n-r}$. The vector $y=x-\sum c_js_j$ is in $N(A)$ too, and all its free variables are 0. But then each row of $Ry=0$ says "pivot variable = 0". So $y=0$.
. Tunggal, karena $c_j$ bisa dibaca langsung sebagai variabel bebas ke-$j$ dari $x$. $\blacksquare$ ¦ Unique, because $c_j$ can be read off as the $j$th free variable of $x$. $\blacksquare$
. **Batas berlakunya:** $n-r$ solusi istimewa itu bergantung pada urutan kolomnya, tapi ruang yang direntangnya nggak. ¦ **Where it stops:** those $n-r$ special solutions depend on the order of the columns, but the space they span does not.
}
# Empat kemungkinan bentuk ¦ The four possible shapes
| Rank | $R$ | Solusi $Ax=b$ ¦ Solutions of $Ax=b$
| $r=m=n$ | $I$ | Tepat 1 ¦ Exactly 1
| $r=n<m$ | $\begin{bmatrix}I\\0\end{bmatrix}$ | 0 atau 1 ¦ 0 or 1
| $r=m<n$ | $\begin{bmatrix}I&F\end{bmatrix}$ | Tak hingga ¦ Infinitely many
| $r<m,\ r<n$ | $\begin{bmatrix}I&F\\0&0\end{bmatrix}$ | 0 atau tak hingga ¦ 0 or infinitely many
. Baca dua pertanyaan terpisah: $r=m$ menjamin **ada**, dan $r=n$ menjamin **paling banyak satu**. ¦ Read two separate questions: $r=m$ guarantees **existence**, and $r=n$ guarantees **at most one**.
{= Dimensi berapa nullspace dari $A=\begin{bmatrix}1&1&1&1&1\end{bmatrix}$, dan apa artinya di rangkaian? ¦ What is the dimension of the nullspace of $A=\begin{bmatrix}1&1&1&1&1\end{bmatrix}$, and what does it mean in a circuit?
. $r=1$, jadi $5-1=4$. $Ax=0$ adalah KCL di satu simpul dengan lima cabang: empat arus boleh dipilih bebas, dan yang kelima dipaksa. ¦ $r=1$, so $5-1=4$. $Ax=0$ is KCL at one node with five branches: four currents may be chosen freely, and the fifth is forced.
. Tiap persamaan baru yang **berguna** memotong satu dimensi. Persamaan yang cuma campuran dari yang sudah ada nggak memotong apa pun. ¦ Each new **useful** equation removes one dimension. An equation that is only a mix of existing ones removes nothing.
}
# Tantangan ¦ Challenges
{ $A$ adalah $4\times3$ dengan nullspace hanya $\{0\}$. Bentuk $B=\begin{bmatrix}A&A\end{bmatrix}$ dan $C=\begin{bmatrix}A&A\\A&0\end{bmatrix}$. Cari rank dan nullspace masing-masing. ¦ $A$ is $4\times3$ with nullspace $\{0\}$. Form $B=\begin{bmatrix}A&A\end{bmatrix}$ and $C=\begin{bmatrix}A&A\\A&0\end{bmatrix}$. Find the rank and nullspace of each.
. $B\begin{bmatrix}x\\y\end{bmatrix}=A(x+y)=0$ memaksa $y=-x$: nullspace-nya berdimensi 3, dan rank-nya $6-3=3$. ¦ $B\begin{bmatrix}x\\y\end{bmatrix}=A(x+y)=0$ forces $y=-x$: a nullspace of dimension 3, and rank $6-3=3$.
. $C$: baris bawah memberi $Ax=0$, jadi $x=0$. Lalu $Ay=0$, jadi $y=0$. Nullspace nol, rank 6. Untuk matriks blok, eliminasi dengan blok sebagai "angka" tetap sah selama urutan perkaliannya dijaga. ¦ $C$: the bottom row gives $Ax=0$, so $x=0$. Then $Ay=0$, so $y=0$. Zero nullspace, rank 6. For block matrices, elimination with blocks as "numbers" stays valid as long as the order of multiplication is kept.
}
{ Buktikan $N(A^TA)=N(A)$ untuk matriks real apa pun. Kenapa ini penting untuk kuadrat terkecil? Tunjukkan bahwa pernyataannya gagal untuk $A^2$ sebagai pengganti $A^TA$. ¦ Prove $N(A^TA)=N(A)$ for any real matrix. Why does it matter for least squares? Show that the statement fails with $A^2$ in place of $A^TA$.
. $Ax=0\Rightarrow A^TAx=0$ jelas. Sebaliknya, kalau $A^TAx=0$, kalikan dengan $x^T$: $x^TA^TAx=\lVert Ax\rVert^2=0$, jadi $Ax=0$. $\blacksquare$ ¦ $Ax=0\Rightarrow A^TAx=0$ is clear. Conversely, if $A^TAx=0$, multiply by $x^T$: $x^TA^TAx=\lVert Ax\rVert^2=0$, so $Ax=0$. $\blacksquare$
. Jadi $A^TA$ punya invers tepat kalau kolom $A$ bebas linear, dan persamaan normal nanti punya satu jawaban. ¦ So $A^TA$ is invertible exactly when the columns of $A$ are independent, and the normal equations will have one answer.
. $A=\begin{bmatrix}0&1\\0&0\end{bmatrix}$: $A^2=0$ punya nullspace seluruh $\mathbb R^2$, padahal $N(A)$ cuma satu garis. Untuk matriks kompleks pakai $A^H$ (transpos lalu konjugat), kalau nggak, $x^Tx$ bisa nol untuk $x\ne0$. ¦ $A=\begin{bmatrix}0&1\\0&0\end{bmatrix}$: $A^2=0$ has all of $\mathbb R^2$ as its nullspace, while $N(A)$ is only a line. For complex matrices use $A^H$ (transpose and conjugate), otherwise $x^Tx$ can vanish for $x\ne0$.
}
{ Apakah gabungan dua subruang juga subruang? Bagaimana dengan irisannya? Buktikan: ruang vektor real nggak bisa jadi gabungan dua subruang sejatinya. ¦ Is the union of two subspaces a subspace? And the intersection? Prove: a real vector space is never the union of two proper subspaces.
. Irisan: ya, karena keduanya tertutup. Gabungan: sumbu $x$ dan sumbu $y$ di bidang gagal, karena $(1,0)+(0,1)$ keluar dari keduanya. ¦ Intersection: yes, since both are closed. Union: the $x$ and $y$ axes of the plane fail, because $(1,0)+(0,1)$ lies in neither.
. Misalkan $V=S\cup T$ dengan keduanya sejati. Ambil $s\notin T$ dan $t\notin S$. Maka $s\in S$ dan $t\in T$. Di mana $s+t$? Kalau di $S$, maka $t=(s+t)-s\in S$, kontradiksi. Kalau di $T$, sama. $\blacksquare$ ¦ Suppose $V=S\cup T$ with both proper. Take $s\notin T$ and $t\notin S$. Then $s\in S$ and $t\in T$. Where is $s+t$? If in $S$, then $t=(s+t)-s\in S$, a contradiction. The same for $T$. $\blacksquare$
}
? $A$ berukuran $3\times5$ dengan rank 3. Berapa variabel bebas? ¦ $A$ is $3\times5$ with rank 3. How many free variables?
+ 2
- 3
- 0
- 5
^ $n-r=5-3$.
? Mana yang subruang dari $\mathbb R^3$? ¦ Which is a subspace of $\mathbb R^3$?
+ Semua $(x,y,z)$ dengan $x+y=2z$ ¦ All $(x,y,z)$ with $x+y=2z$
- Semua $(x,y,z)$ dengan $x+y=2$ ¦ All $(x,y,z)$ with $x+y=2$
- Semua $(x,y,z)$ dengan $xyz=0$ ¦ All $(x,y,z)$ with $xyz=0$
- Semua $(x,y,z)$ dengan $x\ge0$ ¦ All $(x,y,z)$ with $x\ge0$
^ Yang kedua nggak memuat nol. Yang ketiga gagal di penjumlahan, yang keempat di perkalian dengan $-1$. ¦ The second lacks zero. The third fails under addition, the fourth under multiplication by $-1$.
? $Ax=b$ punya solusi untuk setiap $b$. Pasti? ¦ $Ax=b$ is solvable for every $b$. Then certainly?
+ $r=m$
- $r=n$
- $m=n$
- $N(A)=\{0\}$
^ Tiap baris harus berpivot, supaya nggak ada baris nol di $R$. ¦ Every row must have a pivot, so that $R$ has no zero row.
? Menambah kolom baru ke $A$. $C(A)$ bisa? ¦ A new column is added to $A$. $C(A)$ can?
+ Tetap atau membesar ¦ Stay or grow
- Mengecil ¦ Shrink
- Hanya membesar ¦ Only grow
- Hanya tetap ¦ Only stay
^ Tetap kalau kolom barunya campuran kolom lama. ¦ It stays if the new column is a mix of the old ones.
? $x_p$ solusi $Ax=b$ dan $n\in N(A)$. $A(2x_p+3n)$? ¦ $x_p$ solves $Ax=b$ and $n\in N(A)$. $A(2x_p+3n)$?
+ $2b$
- $b$
- $5b$
- $0$
^ $2Ax_p+3An=2b+0$.
? $\{f: f''+f=0\}$ adalah ruang vektor. Kenapa? ¦ $\{f: f''+f=0\}$ is a vector space. Why?
+ Itu nullspace dari operator linear $D^2+I$ ¦ It is the nullspace of the linear operator $D^2+I$
- Karena semua fungsi membentuk ruang vektor ¦ Because all functions form a vector space
- Karena $f$ kontinu ¦ Because $f$ is continuous
- Karena ruas kanannya konstan ¦ Because the right-hand side is constant
^ Anggotanya $c_1\cos t+c_2\sin t$, berdimensi 2. ¦ Its members are $c_1\cos t+c_2\sin t$, of dimension 2.
`),

lesson('la-basis', 'la-ruang', 'Basis, dimensi, dan rank ¦ Basis, dimension and rank', 'Kenapa "jumlah derajat kebebasan" adalah angka yang nggak bisa diperdebatkan. ¦ Why the "number of degrees of freedom" is a number nobody can argue with.', String.raw`
. Rangkaian dengan 3 kapasitor dan 2 induktor "biasanya" berorde 5. Kata biasanya itu menyembunyikan sebuah teorema: dimensi terdefinisi dengan tunggal, dan dua orang yang memilih variabel berbeda pasti mendapat angka yang sama. ¦ A circuit with 3 capacitors and 2 inductors is "usually" of order 5. That "usually" hides a theorem: dimension is uniquely defined, and two people who choose different variables must arrive at the same number.
# Bebas linear, merentang, basis ¦ Independent, spanning, basis
* $v_1,\dots,v_k$ **bebas linear** kalau $c_1v_1+\dots+c_kv_k=0$ hanya terjadi saat semua $c_i=0$. Setara: matriks dengan kolom $v_i$ punya nullspace nol. ¦ $v_1,\dots,v_k$ are **independent** if $c_1v_1+\dots+c_kv_k=0$ only when every $c_i=0$. Equivalently: the matrix with columns $v_i$ has zero nullspace.
* Mereka **merentang** $V$ kalau tiap anggota $V$ adalah campurannya. ¦ They **span** $V$ if every member of $V$ is a mix of them.
* **Basis** adalah keduanya sekaligus: cukup banyak, dan nggak ada yang mubazir. Tiap vektor lalu punya koordinat tunggal. ¦ A **basis** is both at once: enough of them, and none wasted. Every vector then has unique coordinates.
{! Semua basis dari satu ruang punya jumlah anggota yang sama. ¦ All bases of a space have the same number of members.
. **Asumsi:** ruangnya punya basis yang berhingga. ¦ **Assumption:** the space has a finite basis.
. Misalkan $v_1,\dots,v_m$ dan $w_1,\dots,w_n$ dua basis dengan $n>m$. Tiap $w_j$ adalah campuran $v$: $w_j=\sum_i a_{ij}v_i$. Kumpulkan takarannya di matriks $A$ berukuran $m\times n$. ¦ Suppose $v_1,\dots,v_m$ and $w_1,\dots,w_n$ are two bases with $n>m$. Each $w_j$ is a mix of the $v$: $w_j=\sum_i a_{ij}v_i$. Collect the amounts in an $m\times n$ matrix $A$.
. $A$ lebih lebar daripada tinggi, jadi ada variabel bebas dan $x\ne0$ dengan $Ax=0$. Maka ¦ $A$ is wider than tall, so there is a free variable and an $x\ne0$ with $Ax=0$. Then
= \sum_jx_jw_j=\sum_i\Bigl(\sum_ja_{ij}x_j\Bigr)v_i=\sum_i0\cdot v_i=0
. Berarti $w$ nggak bebas linear, kontradiksi. Jadi $n\le m$, dan dengan menukar peran, $m\le n$. $\blacksquare$ ¦ So the $w$ are not independent, a contradiction. Hence $n\le m$, and by swapping roles $m\le n$. $\blacksquare$
. Angka bersama itu disebut **dimensi**. ¦ That common number is called the **dimension**.
. **Batas berlakunya:** ruang semua polinom atau semua sinyal nggak punya basis berhingga. Di sana dimensinya tak hingga, dan "basis" seperti $e^{jk\omega t}$ butuh gagasan kekonvergenan. ¦ **Where it stops:** the space of all polynomials, or of all signals, has no finite basis. Its dimension is infinite, and a "basis" such as $e^{jk\omega t}$ needs a notion of convergence.
}
# Rank-nullity
{! $\dim C(A)+\dim N(A)=n$ untuk $A$ berukuran $m\times n$. ¦ $\dim C(A)+\dim N(A)=n$ for an $m\times n$ matrix $A$.
. **Asumsi:** hanya bahwa $A$ punya $n$ kolom. ¦ **Assumption:** only that $A$ has $n$ columns.
. $\dim N(A)=n-r$: solusi istimewa adalah basisnya (dibuktikan di materi sebelumnya). ¦ $\dim N(A)=n-r$: the special solutions are a basis (proved in the previous lesson).
. $\dim C(A)=r$: kolom berpivot dari $A$ adalah basisnya. Hubungan $Ax=0$ sama dengan $Rx=0$, jadi kolom $A$ punya hubungan linear yang persis sama dengan kolom $R$. Di $R$, kolom berpivot jelas bebas (kolom identitas), dan tiap kolom bebas adalah campuran kolom berpivot di kirinya. ¦ $\dim C(A)=r$: the pivot columns of $A$ are a basis. $Ax=0$ is the same as $Rx=0$, so the columns of $A$ obey exactly the same linear relations as those of $R$. In $R$ the pivot columns are clearly independent (columns of the identity), and each free column is a mix of the pivot columns to its left.
. Jumlahkan: $r+(n-r)=n$. $\blacksquare$ ¦ Add: $r+(n-r)=n$. $\blacksquare$
. **Batas berlakunya:** ambil kolom dari $A$, **bukan** dari $R$. Eliminasi menjaga hubungan antar kolom, tapi mengubah ruang kolomnya. Untuk ruang baris justru kebalikannya. ¦ **Where it stops:** take the columns from $A$, **not** from $R$. Elimination keeps the relations between columns but changes the column space. For the row space it is the other way round.
}
. Bacaannya: dari $n$ derajat kebebasan di masukan, $r$ sampai ke keluaran dan $n-r$ hilang jadi nol. ¦ In words: of $n$ degrees of freedom at the input, $r$ reach the output and $n-r$ are crushed to zero.
{= Berapa dimensi ruang matriks simetris $n\times n$? Yang antisimetris? Cek jumlahnya. ¦ What is the dimension of the symmetric $n\times n$ matrices? The antisymmetric ones? Check the sum.
. Simetris: pilih bebas diagonal dan yang di atasnya: $\frac{n(n+1)}2$. Antisimetris: diagonal dipaksa 0: $\frac{n(n-1)}2$. ¦ Symmetric: choose the diagonal and what is above it: $\frac{n(n+1)}2$. Antisymmetric: the diagonal must be 0: $\frac{n(n-1)}2$.
. Jumlahnya $n^2$, seluruh ruang. Memang harus begitu: $M=\frac{M+M^T}2+\frac{M-M^T}2$, dan hanya matriks nol yang jadi anggota keduanya. ¦ The sum is $n^2$, the whole space. It has to be: $M=\frac{M+M^T}2+\frac{M-M^T}2$, and only the zero matrix belongs to both.
}
{= Polinom berderajat $\le4$ yang memenuhi $p(1)=0$ dan $p'(1)=0$: berapa dimensinya, dan apa basisnya? ¦ Polynomials of degree $\le4$ with $p(1)=0$ and $p'(1)=0$: what is the dimension, and a basis?
. Ruang awalnya berdimensi 5. Dua syarat linear yang bebas memotong dua: 3. ¦ The original space has dimension 5. Two independent linear conditions remove two: 3.
. Syaratnya berarti $(x-1)^2$ membagi $p$, jadi $p=(x-1)^2q$ dengan $q$ berderajat $\le2$. Basis: $(x-1)^2,\ x(x-1)^2,\ x^2(x-1)^2$ ✓. ¦ The conditions mean that $(x-1)^2$ divides $p$, so $p=(x-1)^2q$ with $q$ of degree $\le2$. A basis: $(x-1)^2,\ x(x-1)^2,\ x^2(x-1)^2$ ✓.
}
# Aturan rank ¦ Rules for rank
. **Rank satu:** tiap matriks rank satu adalah $uv^T$. Matriks rank $r$ adalah jumlah $r$ matriks seperti itu, dan nggak bisa kurang. ¦ **Rank one:** every rank-one matrix is $uv^T$. A matrix of rank $r$ is a sum of $r$ of them, and no fewer.
= \operatorname{rank}(A+B)\le\operatorname{rank}A+\operatorname{rank}B,\qquad\operatorname{rank}(AB)\le\min(\operatorname{rank}A,\operatorname{rank}B)
. Yang pertama: kolom $A+B$ ada di ruang yang direntang kolom $A$ dan $B$ bersama. Yang kedua: kolom $AB$ adalah campuran kolom $A$, dan barisnya campuran baris $B$. ¦ The first: columns of $A+B$ lie in the space spanned by the columns of $A$ and $B$ together. The second: columns of $AB$ are mixes of the columns of $A$, and its rows are mixes of the rows of $B$.
# Tantangan ¦ Challenges
{ Olimpiade: matriks $m\times n$ berisi bilangan rasional. Di antara nilai mutlak isinya ada paling sedikit $m+n$ bilangan prima yang berbeda. Buktikan rank-nya paling sedikit 2. ¦ Olympiad: an $m\times n$ matrix has rational entries. Among the absolute values of its entries there are at least $m+n$ different primes. Prove that its rank is at least 2.
. Sumber: [Putnam 2014 B3](https://kskedlaya.org/putnam-archive/2014.pdf), ditulis ulang. ¦ Source: [Putnam 2014 B3](https://kskedlaya.org/putnam-archive/2014.pdf), rewritten.
. Andaikan rank-nya 1 (rank 0 jelas mustahil). Maka $a_{ij}=u_iv_j$. Buat graf: $m$ titik untuk baris, $n$ titik untuk kolom, dan satu sisi untuk tiap prima yang dipilih, menghubungkan baris dan kolom tempatnya. ¦ Suppose the rank is 1 (rank 0 is clearly impossible). Then $a_{ij}=u_iv_j$. Draw a graph: $m$ vertices for rows, $n$ for columns, and one edge for each chosen prime, joining its row and column.
. Ada $m+n$ titik dan $m+n$ sisi, jadi pasti ada **siklus** (pohon cuma punya $m+n-1$ sisi). Panjangnya genap, karena sisi selalu menyeberang antara baris dan kolom. ¦ There are $m+n$ vertices and $m+n$ edges, so there must be a **cycle** (a tree has only $m+n-1$ edges). Its length is even, because edges always cross between rows and columns.
. Kalikan sisi bernomor ganjil di siklus itu, dan yang bernomor genap. Keduanya sama dengan hasil kali semua $u_i$ dan $v_j$ yang dilewati. Jadi dua hasil kali prima yang seluruhnya berbeda bernilai sama (sampai tanda). Itu melanggar keunikan faktorisasi prima. $\blacksquare$ ¦ Multiply the odd-numbered edges of the cycle, and the even-numbered ones. Both equal the product of all $u_i$ and $v_j$ visited. So two products of entirely different primes are equal (up to sign). That contradicts unique factorisation. $\blacksquare$
}
{ Buktikan ketaksamaan Sylvester: $\operatorname{rank}(AB)\ge\operatorname{rank}A+\operatorname{rank}B-n$, dengan $n$ jumlah kolom $A$. ¦ Prove Sylvester's inequality: $\operatorname{rank}(AB)\ge\operatorname{rank}A+\operatorname{rank}B-n$, where $n$ is the number of columns of $A$.
. Batasi $A$ pada subruang $C(B)$, yang berdimensi $\operatorname{rank}B$. Gambarnya adalah $C(AB)$. Rank-nullity untuk pemetaan terbatas ini: ¦ Restrict $A$ to the subspace $C(B)$, of dimension $\operatorname{rank}B$. Its image is $C(AB)$. Rank-nullity for this restricted map:
= \operatorname{rank}(AB)=\operatorname{rank}B-\dim\bigl(C(B)\cap N(A)\bigr)\ge\operatorname{rank}B-(n-\operatorname{rank}A)\quad\blacksquare
. Contoh pakai: kalau $A^2=0$, maka $0\ge2\operatorname{rank}A-n$, jadi rank-nya paling besar $\frac n2$. ¦ A use: if $A^2=0$ then $0\ge2\operatorname{rank}A-n$, so the rank is at most $\frac n2$.
}
{ Matriks $n\times n$ dengan isi $a_{ij}=(i+j)^2$. Berapa rank-nya untuk $n$ besar? Umumkan ke $(i+j)^d$. ¦ The $n\times n$ matrix with entries $a_{ij}=(i+j)^2$. What is its rank for large $n$? Generalise to $(i+j)^d$.
. $(i+j)^2=i^2\cdot1+2i\cdot j+1\cdot j^2$: jumlah **tiga** matriks rank satu. Jadi rank $\le3$. ¦ $(i+j)^2=i^2\cdot1+2i\cdot j+1\cdot j^2$: a sum of **three** rank-one matrices. So the rank is $\le3$.
. Tepat 3: $A=PDP^T$, dengan $P$ berkolom $1,i,i^2$ dan $D=\begin{bmatrix}0&0&1\\0&2&0\\1&0&0\end{bmatrix}$ yang punya invers. Kolom $P$ bebas untuk $n\ge3$ (polinom derajat 2 nggak bisa punya 3 akar). ¦ Exactly 3: $A=PDP^T$, where $P$ has columns $1,i,i^2$ and $D=\begin{bmatrix}0&0&1\\0&2&0\\1&0&0\end{bmatrix}$ is invertible. The columns of $P$ are independent for $n\ge3$ (a quadratic cannot have 3 roots).
. Umum: rank $\min(n,d+1)$. Matriks sejuta kali sejuta ini cuma butuh enam vektor untuk disimpan. Memanfaatkan rank rendah adalah tema materi SVD. ¦ In general: rank $\min(n,d+1)$. This million-by-million matrix needs only six vectors to store. Exploiting low rank is the theme of the SVD lesson.
}
? Lima vektor di $\mathbb R^4$. Yang pasti? ¦ Five vectors in $\mathbb R^4$. What is certain?
+ Mereka nggak bebas linear ¦ They are dependent
- Mereka merentang $\mathbb R^4$ ¦ They span $\mathbb R^4$
- Empat di antaranya basis ¦ Four of them form a basis
- Mereka bebas linear ¦ They are independent
^ Matriksnya $4\times5$, pasti ada kolom bebas. Bisa saja kelimanya sejajar. ¦ The matrix is $4\times5$, so it has a free column. All five might even be parallel.
? $A$ berukuran $7\times9$ dan $\dim N(A)=4$. Rank-nya? ¦ $A$ is $7\times9$ with $\dim N(A)=4$. Its rank?
+ 5
- 3
- 4
- 7
^ $9-4$.
? Dimensi ruang matriks $3\times3$ dengan trace nol? ¦ The dimension of the $3\times3$ matrices with zero trace?
+ 8
- 6
- 9
- 3
^ Satu syarat linear dari 9. ¦ One linear condition out of 9.
? Rank $uv^T$ dengan $u,v\ne0$? ¦ The rank of $uv^T$ with $u,v\ne0$?
+ 1
- 0
- 2
- Tergantung panjangnya ¦ It depends on their length
^ Semua kolomnya kelipatan $u$. ¦ Every column is a multiple of $u$.
? $A$ rank 3 dan $B$ rank 2, sama ukurannya. Rank $A+B$ bisa? ¦ $A$ has rank 3 and $B$ rank 2, with equal sizes. The rank of $A+B$ can be?
+ 1 sampai 5 ¦ 1 to 5
- 3 sampai 5 ¦ 3 to 5
- Tepat 5 ¦ Exactly 5
- 0 sampai 5 ¦ 0 to 5
^ $A=(A+B)-B$ memberi $3\le\operatorname{rank}(A+B)+2$, jadi minimal 1. ¦ $A=(A+B)-B$ gives $3\le\operatorname{rank}(A+B)+2$, so at least 1.
? Basis $C(A)$ diambil dari? ¦ A basis of $C(A)$ is taken from?
+ Kolom $A$ di posisi pivot ¦ The columns of $A$ in pivot positions
- Kolom $R$ di posisi pivot ¦ The columns of $R$ in pivot positions
- Baris $R$ yang bukan nol ¦ The nonzero rows of $R$
- Kolom bebas dari $A$ ¦ The free columns of $A$
^ Eliminasi mengubah ruang kolom, tapi menjaga posisi pivotnya. ¦ Elimination changes the column space but keeps the pivot positions.
`),

lesson('la-subruang', 'la-ruang', 'Empat subruang dan rangkaian ¦ The four subspaces and circuits', 'KCL, KVL, dan teorema Tellegen ternyata satu teorema tentang matriks. ¦ KCL, KVL and Tellegen’s theorem turn out to be one theorem about matrices.', String.raw`
. Tiap matriks $m\times n$ menyimpan empat ruang. Hubungan antar keempatnya disebut Strang sebagai teorema dasar aljabar linear. Buat orang elektro, dua pasang ruang itu bernama KCL dan KVL. ¦ Every $m\times n$ matrix carries four spaces. Strang calls the relations between them the fundamental theorem of linear algebra. For an electrical engineer, those two pairs of spaces are named KCL and KVL.
| Subruang ¦ Subspace | Hidup di ¦ Lives in | Dimensi ¦ Dimension
| Ruang baris $C(A^T)$ ¦ Row space $C(A^T)$ | $\mathbb R^n$ | $r$
| Nullspace $N(A)$ | $\mathbb R^n$ | $n-r$
| Ruang kolom $C(A)$ ¦ Column space $C(A)$ | $\mathbb R^m$ | $r$
| Nullspace kiri $N(A^T)$ ¦ Left nullspace $N(A^T)$ | $\mathbb R^m$ | $m-r$
# Tegak lurus, bukan kebetulan ¦ Perpendicular, and not by accident
{! Ruang baris dan nullspace saling tegak lurus, dan bersama-sama mengisi $\mathbb R^n$. ¦ The row space and the nullspace are perpendicular, and together they fill $\mathbb R^n$.
. **Asumsi:** matriks real, dengan hasil kali titik biasa. ¦ **Assumption:** a real matrix, with the ordinary dot product.
. $Ax=0$ berbunyi "tiap baris $A$ dikali titik $x$ sama dengan 0". Jadi $x$ tegak lurus terhadap semua baris, maka juga terhadap semua campurannya. ¦ $Ax=0$ says "every row of $A$ has dot product 0 with $x$". So $x$ is perpendicular to every row, hence to every mix of rows.
. Ruang baris berdimensi $r$ dan nullspace $n-r$. Gabungkan basisnya: $n$ vektor. Mereka bebas: kalau $a+b=0$ dengan $a$ di ruang baris dan $b$ di nullspace, maka $0=a\cdot(a+b)=\lVert a\rVert^2$, jadi $a=b=0$. Maka mereka basis $\mathbb R^n$. $\blacksquare$ ¦ The row space has dimension $r$, the nullspace $n-r$. Put their bases together: $n$ vectors. They are independent: if $a+b=0$ with $a$ in the row space and $b$ in the nullspace, then $0=a\cdot(a+b)=\lVert a\rVert^2$, so $a=b=0$. So they form a basis of $\mathbb R^n$. $\blacksquare$
. **Batas berlakunya:** jadi tiap $x$ terbelah tunggal menjadi $x_r+x_n$, dan $Ax=Ax_r$. Di antara ruang baris dan ruang kolom, $A$ punya invers. Untuk matriks kompleks, pakai $A^H$. ¦ **Where it stops:** so each $x$ splits uniquely into $x_r+x_n$, and $Ax=Ax_r$. Between the row space and the column space, $A$ is invertible. For complex matrices use $A^H$.
}
. Akibatnya (alternatif Fredholm): $Ax=b$ punya solusi **tepat kalau** $y^Tb=0$ untuk setiap $y$ dengan $A^Ty=0$. Untuk membuktikan sebuah sistem mustahil, cukup tunjukkan satu $y$. ¦ A consequence (the Fredholm alternative): $Ax=b$ is solvable **exactly when** $y^Tb=0$ for every $y$ with $A^Ty=0$. To prove a system impossible, showing one $y$ is enough.
{= Buktikan $x+y=1$, $y+z=2$, $x+2y+z=4$ nggak punya solusi, dengan satu vektor. ¦ Prove with a single vector that $x+y=1$, $y+z=2$, $x+2y+z=4$ has no solution.
. $y=(1,1,-1)$: baris 1 + baris 2 − baris 3 $=0$, jadi $A^Ty=0$. Tapi $y^Tb=1+2-4=-1\ne0$. Selesai. Vektor $y$ ini adalah **sertifikat**: siapa pun bisa memeriksanya dalam satu baris tanpa mengulang eliminasinya. ¦ $y=(1,1,-1)$: row 1 + row 2 − row 3 $=0$, so $A^Ty=0$. But $y^Tb=1+2-4=-1\ne0$. Done. This $y$ is a **certificate**: anyone can check it in one line without redoing the elimination.
}
# Graf dan matriks insidensi ¦ Graphs and the incidence matrix
. Beri tiap cabang rangkaian sebuah arah. Baris ke-$k$ dari $A$ punya $-1$ di simpul asal dan $+1$ di simpul tujuan. Untuk $n$ simpul dan $m$ cabang, $A$ berukuran $m\times n$. ¦ Give every branch of a circuit a direction. Row $k$ of $A$ has $-1$ at the node it leaves and $+1$ at the node it enters. For $n$ nodes and $m$ branches, $A$ is $m\times n$.
* $Ax$: dari potensial simpul ke **beda potensial** tiap cabang. $C(A)$ = semua tegangan yang memenuhi KVL. ¦ $Ax$: from node potentials to the **potential difference** of each branch. $C(A)$ = all voltages that satisfy KVL.
* $N(A)$: potensial yang nggak menghasilkan tegangan apa pun, yaitu semua simpul sama. Itulah kenapa harus ada ground. ¦ $N(A)$: potentials that produce no voltage at all, i.e. all nodes equal. That is why a ground is needed.
* $A^Ty=0$: arus yang memenuhi KCL. $N(A^T)$ = semua arus loop. ¦ $A^Ty=0$: currents that satisfy KCL. $N(A^T)$ = all loop currents.
{! Untuk graf terhubung, $\operatorname{rank}A=n-1$, jadi jumlah loop bebasnya $m-n+1$. ¦ For a connected graph, $\operatorname{rank}A=n-1$, so it has $m-n+1$ independent loops.
. **Asumsi:** grafnya terhubung. ¦ **Assumption:** the graph is connected.
. Kalau $Ax=0$, kedua ujung tiap cabang punya potensial yang sama. Karena terhubung, semua simpul sama: $x=c(1,\dots,1)$. Jadi $\dim N(A)=1$ dan $r=n-1$. ¦ If $Ax=0$, both ends of every branch have the same potential. As the graph is connected, all nodes agree: $x=c(1,\dots,1)$. So $\dim N(A)=1$ and $r=n-1$.
. $\dim N(A^T)=m-r=m-n+1$. $\blacksquare$ Ini rumus Euler untuk graf bidang: simpul − cabang + loop $=1$. ¦ $\dim N(A^T)=m-r=m-n+1$. $\blacksquare$ This is Euler's formula for planar graphs: nodes − branches + loops $=1$.
. **Batas berlakunya:** kalau grafnya punya $k$ bagian terpisah (misalnya dua sisi transformator), rank-nya $n-k$, dan tiap bagian butuh ground sendiri. ¦ **Where it stops:** if the graph has $k$ separate parts (say, the two sides of a transformer), the rank is $n-k$, and each part needs its own ground.
}
. Sekarang teorema Tellegen: tegangan $v=Ax\in C(A)$ dan arus $y\in N(A^T)$ tegak lurus, jadi $\sum v_ky_k=0$. Nggak ada satu pun komponen yang disebut. Tegangan dan arusnya bahkan boleh diambil dari dua rangkaian berbeda dengan graf yang sama. ¦ Now Tellegen's theorem: voltages $v=Ax\in C(A)$ and currents $y\in N(A^T)$ are perpendicular, so $\sum v_ky_k=0$. Not a single component was mentioned. The voltages and currents may even come from two different circuits with the same graph.
{= Tiga simpul, tiga resistor 1 Ω membentuk segitiga. Hitung matriks simpul $A^TA$ dan hambatan antara dua simpul. ¦ Three nodes, three 1 Ω resistors in a triangle. Find the nodal matrix $A^TA$ and the resistance between two nodes.
. Hukum Ohm: arus $=-CAx$ dengan $C$ matriks konduktansi. KCL lalu memberi $A^TCA\,x=f$. Di sini $C=I$: ¦ Ohm's law: current $=-CAx$ with $C$ the matrix of conductances. KCL then gives $A^TCA\,x=f$. Here $C=I$:
= A^TA=\begin{bmatrix}2&-1&-1\\-1&2&-1\\-1&-1&2\end{bmatrix}
. Kirim 1 A masuk di simpul 1 dan keluar di simpul 3 (ground). Buang baris dan kolom 3: $2x_1-x_2=1$, $-x_1+2x_2=0$, jadi $x_1=\frac23$. Hambatannya $\frac23$ Ω, sama dengan $1\parallel2$ ✓. ¦ Send 1 A in at node 1 and out at node 3 (ground). Delete row and column 3: $2x_1-x_2=1$, $-x_1+2x_2=0$, so $x_1=\frac23$. The resistance is $\frac23$ Ω, the same as $1\parallel2$ ✓.
. $A^TCA$ muncul di mana-mana: jembatan (gaya dan regangan), elemen hingga, kuadrat terkecil berbobot. ¦ $A^TCA$ is everywhere: bridges (forces and strains), finite elements, weighted least squares.
}
# Tantangan ¦ Challenges
{ Graf lengkap $K_n$ dengan resistor 1 Ω di tiap sisi. Berapa hambatan antara dua simpul? Pakai $A^TA=nI-\mathbf1\mathbf1^T$. ¦ The complete graph $K_n$ with a 1 Ω resistor on every edge. What is the resistance between two nodes? Use $A^TA=nI-\mathbf1\mathbf1^T$.
. Tiap simpul punya $n-1$ tetangga, jadi diagonalnya $n-1$ dan sisanya $-1$. Cocok dengan rumusnya. ¦ Each node has $n-1$ neighbours, so the diagonal is $n-1$ and the rest $-1$. That matches the formula.
. Arus $f=e_1-e_2$ berjumlah nol, jadi $\mathbf1^Tf=0$. Coba $x=\frac fn$: $A^TAx=f-\mathbf1(\mathbf1^Tf)/n=f$ ✓. Beda potensialnya $x_1-x_2=\frac2n$. Hambatannya $\frac2n$ Ω. ¦ The current $f=e_1-e_2$ sums to zero, so $\mathbf1^Tf=0$. Try $x=\frac fn$: $A^TAx=f-\mathbf1(\mathbf1^Tf)/n=f$ ✓. The potential difference is $x_1-x_2=\frac2n$. The resistance is $\frac2n$ Ω.
. Cek: $n=2$ memberi 1 Ω, $n=3$ memberi $\frac23$ Ω ✓. Kubus dan graf simetris lain bisa dikerjakan dengan cara yang sama, lewat nilai eigen. ¦ Check: $n=2$ gives 1 Ω, $n=3$ gives $\frac23$ Ω ✓. Cubes and other symmetric graphs yield to the same method, through eigenvalues.
}
{ Buktikan teorema resiprositas: di jaringan resistor, arus di cabang $b$ akibat sumber tegangan di cabang $a$ sama dengan arus di $a$ kalau sumbernya dipindah ke $b$. ¦ Prove reciprocity: in a resistor network, the current in branch $b$ due to a voltage source in branch $a$ equals the current in $a$ when the source moves to $b$.
. Ambil dua keadaan rangkaian yang sama, $(v,i)$ dan $(v',i')$. Tellegen silang: $\sum v_ki'_k=0=\sum v'_ki_k$. ¦ Take two states of the same circuit, $(v,i)$ and $(v',i')$. Crossed Tellegen: $\sum v_ki'_k=0=\sum v'_ki_k$.
. Di resistor, $v_ki'_k=R_ki_ki'_k=v'_ki_k$, jadi sukunya saling hapus. Sisanya hanya cabang sumber: di keadaan pertama $v_a=E$, $v_b=0$, dan di yang kedua $v'_a=0$, $v'_b=E$. Maka $E\,i'_a=E\,i_b$. $\blacksquare$ ¦ In resistors $v_ki'_k=R_ki_ki'_k=v'_ki_k$, so those terms cancel. Only the source branches remain: in the first state $v_a=E$, $v_b=0$, in the second $v'_a=0$, $v'_b=E$. So $E\,i'_a=E\,i_b$. $\blacksquare$
. Dalam bahasa matriks: $(A^TCA)^{-1}$ simetris karena $C$ diagonal. Sumber dependen merusak simetri itu, dan resiprositasnya ikut hilang. ¦ In matrix terms: $(A^TCA)^{-1}$ is symmetric because $C$ is diagonal. Dependent sources break that symmetry, and reciprocity goes with it.
}
{ Empat tim saling bertanding, dan $b_k$ selisih skor tiap pertandingan. Kapan ada "kekuatan" $x_i$ sehingga tiap selisih skor tepat $x_i-x_j$? Kalau nggak ada, apa yang bisa dilakukan? ¦ Four teams play each other, and $b_k$ is the score difference of each game. When do "strengths" $x_i$ exist such that every score difference is exactly $x_i-x_j$? If they do not, what can be done?
. Itu $Ax=b$ dengan $A$ matriks insidensi graf pertandingan. Bisa tepat kalau $b\perp N(A^T)$: jumlah selisih di tiap loop nol. Itu KVL: kalau A menang 3 atas B, B menang 2 atas C, maka A harus menang 5 atas C. ¦ This is $Ax=b$ with $A$ the incidence matrix of the graph of games. It works exactly when $b\perp N(A^T)$: the differences around every loop add to zero. That is KVL: if A beats B by 3 and B beats C by 2, A must beat C by 5.
. Kalau nggak, cari $x$ yang paling dekat: kuadrat terkecil, $A^TAx=A^Tb$. Itu persis persamaan simpul sebuah rangkaian dengan "baterai" $b_k$ di tiap cabang. Peringkat tim sebagai masalah rangkaian. ¦ If not, find the closest $x$: least squares, $A^TAx=A^Tb$. That is exactly the nodal equation of a circuit with a "battery" $b_k$ in each branch. Ranking teams is a circuit problem.
}
? $A$ berukuran $5\times8$ dengan rank 3. $\dim N(A^T)$? ¦ $A$ is $5\times8$ with rank 3. $\dim N(A^T)$?
+ 2
- 5
- 3
- 0
^ $m-r=5-3$.
? $b$ tegak lurus terhadap semua $y$ dengan $A^Ty=0$. Maka? ¦ $b$ is perpendicular to every $y$ with $A^Ty=0$. Then?
+ $Ax=b$ punya solusi ¦ $Ax=b$ has a solution
- $b=0$
- $Ax=b$ punya tepat satu solusi ¦ $Ax=b$ has exactly one solution
- $b\in N(A)$
^ $C(A)$ adalah komplemen tegak lurus dari $N(A^T)$. Keunikannya soal lain. ¦ $C(A)$ is the orthogonal complement of $N(A^T)$. Uniqueness is another matter.
? Rangkaian 6 simpul, 10 cabang, terhubung. Berapa persamaan loop yang bebas? ¦ A connected circuit with 6 nodes and 10 branches. How many independent loop equations?
+ 5
- 4
- 6
- 10
^ $10-6+1$.
? Nullspace matriks insidensi graf terhubung berisi? ¦ The nullspace of a connected graph's incidence matrix holds?
+ Semua simpul berpotensial sama ¦ All nodes at the same potential
- Semua arus loop ¦ All loop currents
- Hanya nol ¦ Only zero
- Semua tegangan cabang ¦ All branch voltages
^ Itulah kebebasan memilih ground. ¦ It is the freedom to choose the ground.
? Tellegen berlaku untuk rangkaian dengan dioda? ¦ Does Tellegen hold for circuits with diodes?
+ Ya, ia hanya memakai KCL dan KVL ¦ Yes, it uses only KCL and KVL
- Tidak, dioda nggak linear ¦ No, diodes are not linear
- Hanya di DC ¦ Only at DC
- Hanya kalau diodanya ideal ¦ Only for ideal diodes
^ Kelinearan yang dipakai adalah kelinearan graf, bukan komponennya. ¦ The linearity it uses belongs to the graph, not to the components.
? $x=x_r+x_n$ (ruang baris dan nullspace). Solusi $Ax=b$ yang **terpendek**? ¦ $x=x_r+x_n$ (row space and nullspace). The **shortest** solution of $Ax=b$?
+ $x_r$ saja ¦ $x_r$ alone
- $x_n$ saja ¦ $x_n$ alone
- $x_r-x_n$
- Nggak ada yang terpendek ¦ There is no shortest one
^ $\lVert x\rVert^2=\lVert x_r\rVert^2+\lVert x_n\rVert^2$, dan $x_n$ boleh dibuang. Ini cikal bakal pseudoinvers. ¦ $\lVert x\rVert^2=\lVert x_r\rVert^2+\lVert x_n\rVert^2$, and $x_n$ may be dropped. This is where the pseudoinverse comes from.
`),
];
