// Differential equations 12–13: linear systems and nonlinear systems. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const SYSTEMS = [
lesson('pd-matriks', 'pd-sistem', 'Sistem linear dan eksponensial matriks ¦ Linear systems and the matrix exponential', 'Bab ini menjelaskan cara menyelesaikan banyak persamaan linear yang saling terhubung sekaligus, dengan vektor eigen dan dengan eksponensial sebuah matriks. ¦ This chapter explains how to solve many coupled linear equations at once, with eigenvectors and with the exponential of a matrix.', String.raw`
. Dua pendulum yang dihubungkan dengan sebuah pegas saling memengaruhi: gerak yang satu mengubah gaya pada yang lain. Kita tidak bisa menyelesaikan yang satu dulu lalu yang lain. Sebuah rangkaian dengan beberapa kapasitor dan induktor punya masalah yang sama. Di bab ini kita menulis semuanya sebagai **satu** persamaan untuk sebuah vektor. ¦ Two pendulums joined by a spring influence each other: the motion of one changes the force on the other. We cannot solve one first and then the other. A circuit with several capacitors and inductors has the same problem. In this chapter we write everything as **one** equation for a vector.
: Vektor keadaan ¦ State vector :: vektor $\vec x(t)$ dengan semua besaran yang perlu diketahui sekarang untuk menentukan masa depan, misalnya posisi dan kecepatan, atau tegangan dan arus. ¦ the vector $\vec x(t)$ of all quantities that must be known now to determine the future, such as positions and velocities, or voltages and currents.
: Sistem linear ¦ Linear system :: $\vec x'=A\vec x$, dengan $A$ sebuah matriks bujur sangkar yang konstan. ¦ $\vec x'=A\vec x$, with $A$ a constant square matrix.
. Persamaan orde berapa pun muat di bentuk ini. Untuk $y''+cy'+ky=0$ ambil $\vec x=(y,v)$ dengan $v=y'$. Maka $y'=v$ dan $v'=-ky-cv$, jadi $A=\begin{pmatrix}0&1\\-k&-c\end{pmatrix}$. [Nilai eigennya](#/math/lessons/la-eigen) memenuhi $\lambda^2+c\lambda+k=0$, persis [persamaan karakteristik](#/math/lessons/pd-homogen) yang sudah kita kenal. ¦ An equation of any order fits this form. For $y''+cy'+ky=0$ take $\vec x=(y,v)$ with $v=y'$. Then $y'=v$ and $v'=-ky-cv$, so $A=\begin{pmatrix}0&1\\-k&-c\end{pmatrix}$. Its [eigenvalues](#/math/lessons/la-eigen) satisfy $\lambda^2+c\lambda+k=0$, exactly the [characteristic equation](#/math/lessons/pd-homogen) that we already know.
# Lewat vektor eigen ¦ Through the eigenvectors
. Kebanyakan arah diputar oleh $A$, jadi semua komponennya bercampur. Vektor eigen $\vec v$ istimewa: $A\vec v=\lambda\vec v$ hanya mengalikannya. Kalau keadaannya mulai di arah itu, ia tetap di arah itu, dan yang tersisa satu persamaan biasa. ¦ Most directions are turned by $A$, so all their components get mixed. An eigenvector $\vec v$ is special: $A\vec v=\lambda\vec v$ only multiplies it. If the state starts in that direction, it stays in it, and one ordinary equation is left.
{! Kalau $A\vec v=\lambda\vec v$, maka $e^{\lambda t}\vec v$ sebuah penyelesaian. Kalau matriks $n\times n$ itu punya $n$ vektor eigen yang bebas linear, semua penyelesaiannya adalah $\sum_kc_ke^{\lambda_kt}\vec v_k$. ¦ If $A\vec v=\lambda\vec v$, then $e^{\lambda t}\vec v$ is a solution. If the $n\times n$ matrix has $n$ independent eigenvectors, all its solutions are $\sum_kc_ke^{\lambda_kt}\vec v_k$.
. **Asumsi:** $A$ konstan. $\lambda$ dan $\vec v$ boleh kompleks. ¦ **Assumption:** $A$ is constant. $\lambda$ and $\vec v$ may be complex.
. **Langkah 1: periksa satu suku.** $\left(e^{\lambda t}\vec v\right)'=\lambda e^{\lambda t}\vec v=A\left(e^{\lambda t}\vec v\right)$. Karena sistemnya linear, jumlah penyelesaian juga penyelesaian. ¦ **Step 1: check one term.** $\left(e^{\lambda t}\vec v\right)'=\lambda e^{\lambda t}\vec v=A\left(e^{\lambda t}\vec v\right)$. As the system is linear, a sum of solutions is a solution too.
. **Langkah 2: capai setiap titik awal.** Vektor-vektor $\vec v_k$ sebuah basis, jadi $\vec x(0)=\sum c_k\vec v_k$ untuk suatu $c_k$. ¦ **Step 2: reach every starting point.** The vectors $\vec v_k$ are a basis, so $\vec x(0)=\sum c_k\vec v_k$ for some $c_k$.
. **Langkah 3: tidak ada yang lain.** Menurut keunikan hanya ada satu penyelesaian dari titik awal itu, jadi inilah penyelesaiannya. $\blacksquare$ ¦ **Step 3: there is no other.** By uniqueness there is only one solution from that starting point, so this is it. $\blacksquare$
. **Batas berlakunya:** kalau vektor eigennya kurang dari $n$, seperti pada redaman kritis, muncul suku $te^{\lambda t}$. Untuk itu kita membutuhkan $e^{At}$ di bawah. ¦ **Where it stops:** if there are fewer than $n$ eigenvectors, as with critical damping, terms $te^{\lambda t}$ appear. For those we need the $e^{At}$ below.
}
{= Selesaikan $x'=x+2y$ dan $y'=2x+y$, mulai dari $(1,0)$. ¦ Solve $x'=x+2y$ and $y'=2x+y$, starting from $(1,0)$.
. **Nilai dan vektor eigennya.** $A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$ punya $\lambda=3$ dengan $(1,1)$, dan $\lambda=-1$ dengan $(1,-1)$. ¦ **Eigenvalues and eigenvectors.** $A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$ has $\lambda=3$ with $(1,1)$, and $\lambda=-1$ with $(1,-1)$.
. **Pecah titik awalnya.** $(1,0)=\frac12(1,1)+\frac12(1,-1)$. ¦ **Split the starting point.** $(1,0)=\frac12(1,1)+\frac12(1,-1)$ here.
. **Hasilnya** $x=\frac12\left(e^{3t}+e^{-t}\right)$ dan $y=\frac12\left(e^{3t}-e^{-t}\right)$. ¦ **The result** is $x=\frac12\left(e^{3t}+e^{-t}\right)$ and $y=\frac12\left(e^{3t}-e^{-t}\right)$.
. **Artinya.** Sesudah beberapa waktu suku $e^{-t}$ hilang, dan hampir setiap penyelesaian menjadi sejajar dengan $(1,1)$. ¦ **What it means.** After some time the term $e^{-t}$ has gone, and almost every solution lines up with $(1,1)$.
}
# Mode normal ¦ Normal modes
: Mode normal ¦ Normal mode :: gerak sebuah sistem tanpa redaman di mana semua bagiannya berayun dengan satu frekuensi yang sama. Setiap gerak lain adalah jumlah dari mode-mode normal. ¦ a motion of an undamped system in which all parts swing with one and the same frequency. Every other motion is a sum of normal modes.
{= Dua massa yang sama ($m=1$) masing-masing terikat pada dinding dengan pegas $k=1$, dan satu sama lain dengan pegas lemah $\kappa=0.1$. Massa pertama ditarik sejauh 1 dan dilepas. Kapan hampir seluruh geraknya sudah berpindah ke massa kedua? ¦ Two equal masses ($m=1$) are each tied to a wall by a spring $k=1$, and to each other by a weak spring $\kappa=0.1$. The first mass is pulled out by 1 and released. When has almost all of the motion passed to the second mass?
. **Persamaannya.** $x_1''=-x_1-\kappa(x_1-x_2)$ dan $x_2''=-x_2-\kappa(x_2-x_1)$. ¦ **The equations.** $x_1''=-x_1-\kappa(x_1-x_2)$ and $x_2''=-x_2-\kappa(x_2-x_1)$.
. **Pisahkan.** Jumlah $s=x_1+x_2$ dan selisih $d=x_1-x_2$ tidak saling memengaruhi: $s''=-s$ dan $d''=-(1+2\kappa)d$. Frekuensinya 1 dan $\sqrt{1.2}=1.0954$. Itulah kedua mode normalnya. ¦ **Separate them.** The sum $s=x_1+x_2$ and the difference $d=x_1-x_2$ do not affect each other: $s''=-s$ and $d''=-(1+2\kappa)d$. Their frequencies are 1 and $\sqrt{1.2}=1.0954$. Those are the two normal modes.
. **Gerak kedua massa.** $x_1=\frac12\left(\cos t+\cos1.0954t\right)$ dan $x_2=\frac12\left(\cos t-\cos1.0954t\right)$. ¦ **The motion of the two masses.** $x_1=\frac12\left(\cos t+\cos1.0954t\right)$ and $x_2=\frac12\left(\cos t-\cos1.0954t\right)$.
. **Waktunya.** $x_1$ hampir diam kalau kedua kosinus itu berlawanan fase: $0.0954t=\pi$, jadi $t=32.9$. Sesudah waktu yang sama lagi geraknya kembali ke massa pertama. ¦ **The time.** $x_1$ is almost still when those two cosines are in opposite phase: $0.0954t=\pi$, so $t=32.9$. After the same time again the motion is back in the first mass.
}
& pd-normal Dua massa yang terhubung pegas $\kappa$. Energinya bolak-balik, makin cepat kalau $\kappa$ makin besar. ¦ Two masses joined by a spring $\kappa$. The energy goes to and fro, faster for a larger $\kappa$.
# Eksponensial matriks ¦ The matrix exponential
. Satu persamaan $x'=ax$ punya penyelesaian $e^{at}x(0)$. Akan sangat enak kalau $\vec x'=A\vec x$ punya penyelesaian $e^{At}\vec x(0)$. Itu benar, asalkan kita mendefinisikan eksponensial sebuah matriks dengan deret yang sama seperti untuk bilangan. ¦ The single equation $x'=ax$ has the solution $e^{at}x(0)$. It would be very convenient if $\vec x'=A\vec x$ had the solution $e^{At}\vec x(0)$. That is true, provided we define the exponential of a matrix by the same series as for numbers.
: Eksponensial matriks ¦ Matrix exponential :: matriks $e^{At}=I+At+\frac{(At)^2}{2!}+\frac{(At)^3}{3!}+\cdots$, dengan $I$ matriks identitas. ¦ the matrix $e^{At}=I+At+\frac{(At)^2}{2!}+\frac{(At)^3}{3!}+\cdots$, with $I$ the identity matrix.
{! $\vec x(t)=e^{At}\vec x(0)$ menyelesaikan $\vec x'=A\vec x$ untuk **setiap** matriks konstan $A$. Kalau $AB=BA$, berlaku juga $e^{A+B}=e^Ae^B$. ¦ $\vec x(t)=e^{At}\vec x(0)$ solves $\vec x'=A\vec x$ for **every** constant matrix $A$. If $AB=BA$, also $e^{A+B}=e^Ae^B$.
. **Asumsi:** $A$ konstan dan berukuran $n\times n$. ¦ **Assumption:** $A$ is constant and of size $n\times n$.
. **Langkah 1: deretnya konvergen.** Kalau isi $A$ paling besar $a$, isi $A^k$ paling besar $n^{k-1}a^k$. Jadi deretnya konvergen setidaknya secepat deret $e^{nat}$. ¦ **Step 1: the series converges.** If the entries of $A$ are at most $a$, those of $A^k$ are at most $n^{k-1}a^k$. So the series converges at least as fast as that of $e^{nat}$.
. **Langkah 2: turunannya.** Turunkan suku demi suku: $\frac d{dt}\frac{A^kt^k}{k!}=A\,\frac{A^{k-1}t^{k-1}}{(k-1)!}$. Jumlahnya $\left(e^{At}\right)'=Ae^{At}$, dan di $t=0$ didapat $e^0=I$. ¦ **Step 2: its derivative.** Differentiate term by term: $\frac d{dt}\frac{A^kt^k}{k!}=A\,\frac{A^{k-1}t^{k-1}}{(k-1)!}$. The sum is $\left(e^{At}\right)'=Ae^{At}$, and at $t=0$ we get $e^0=I$.
. **Langkah 3: dua matriks.** Ambil $X(t)=e^{At}e^{Bt}$. Maka $X'=Ae^{At}e^{Bt}+e^{At}Be^{Bt}$. Karena $AB=BA$, $B$ boleh dipindahkan ke depan $e^{At}$, jadi $X'=(A+B)X$. Menurut keunikan $X=e^{(A+B)t}$. $\blacksquare$ ¦ **Step 3: two matrices.** Take $X(t)=e^{At}e^{Bt}$. Then $X'=Ae^{At}e^{Bt}+e^{At}Be^{Bt}$. As $AB=BA$, $B$ may be moved in front of $e^{At}$, so $X'=(A+B)X$. By uniqueness $X=e^{(A+B)t}$. $\blacksquare$
. **Batas berlakunya:** kalau $AB\ne BA$, rumus kedua salah. Kalau $A$ bergantung pada waktu, $e^{\int A\,dt}$ umumnya bukan penyelesaian juga. ¦ **Where it stops:** if $AB\ne BA$, the second formula is false. If $A$ depends on time, $e^{\int A\,dt}$ is in general not a solution either.
}
. Dengan [mengganti basis](#/math/lessons/la-ganti-basis) setiap matriks real $2\times2$ bisa dibawa ke salah satu dari tiga bentuk ini. Nama di kolom terakhir menggambarkan kurva $(x(t),y(t))$ di bidang, yang disebut **bidang fase**. Kurva-kurva itu masuk ke titik asal (simpul), melewatinya seperti di sebuah pelana, atau berputar mengelilinginya (spiral). ¦ By a [change of basis](#/math/lessons/la-ganti-basis) every real $2\times2$ matrix can be brought into one of these three forms. The names in the last column describe the curve $(x(t),y(t))$ in the plane, which is called the **phase plane**. These curves run into the origin (a node), pass it as on a saddle, or turn around it (a spiral).
| $A$ | $e^{At}$ | Gerak ¦ Motion |
| $\begin{pmatrix}\lambda&0\\0&\mu\end{pmatrix}$ | $\begin{pmatrix}e^{\lambda t}&0\\0&e^{\mu t}\end{pmatrix}$ | Simpul, atau pelana kalau tanda $\lambda$ dan $\mu$ berbeda ¦ Node, or saddle if $\lambda$ and $\mu$ have different signs |
| $\begin{pmatrix}a&-b\\b&a\end{pmatrix}$ | $e^{at}\begin{pmatrix}\cos bt&-\sin bt\\\sin bt&\cos bt\end{pmatrix}$ | Spiral, dan lingkaran kalau $a=0$ ¦ Spiral, and circles if $a=0$ |
| $\begin{pmatrix}\lambda&1\\0&\lambda\end{pmatrix}$ | $e^{\lambda t}\begin{pmatrix}1&t\\0&1\end{pmatrix}$ | Simpul miring ¦ Skewed node |
. Sering kita hanya ingin tahu apakah semuanya kembali ke nol. Untuk matriks $2\times2$ itu bisa dibaca tanpa menghitung nilai eigen, dari jejak $\operatorname{tr}A$ (jumlah diagonalnya) dan determinannya. ¦ Often we only want to know whether everything returns to zero. For a $2\times2$ matrix that can be read without computing eigenvalues, from the trace $\operatorname{tr}A$ (the sum of the diagonal) and the determinant.
{! Untuk matriks real $A$ berukuran $2\times2$, semua penyelesaian menuju nol jika dan hanya jika $\operatorname{tr}A<0$ dan $\det A>0$. ¦ For a real $2\times2$ matrix $A$, all solutions tend to zero if and only if $\operatorname{tr}A<0$ and $\det A>0$.
. **Asumsi:** $A$ real dan konstan. Nilai eigennya memenuhi $\lambda^2-\operatorname{tr}A\,\lambda+\det A=0$, jadi jumlahnya $\operatorname{tr}A$ dan hasil kalinya $\det A$. ¦ **Assumption:** $A$ is real and constant. Its eigenvalues satisfy $\lambda^2-\operatorname{tr}A\,\lambda+\det A=0$, so their sum is $\operatorname{tr}A$ and their product $\det A$.
. **Langkah 1: akar kompleks.** Bagian realnya $\frac12\operatorname{tr}A$, dan $\det A=|\lambda|^2>0$ selalu benar. Jadi yang menentukan hanya $\operatorname{tr}A<0$. ¦ **Step 1: complex roots.** Their real part is $\frac12\operatorname{tr}A$, and $\det A=|\lambda|^2>0$ is always true. So only $\operatorname{tr}A<0$ decides.
. **Langkah 2: akar real.** Keduanya negatif tepat kalau hasil kalinya positif dan jumlahnya negatif. $\blacksquare$ ¦ **Step 2: real roots.** Both are negative exactly when their product is positive and their sum is negative. $\blacksquare$
. **Batas berlakunya:** untuk $n\ge3$ jejak dan determinan tidak cukup. Di sana dipakai [kriteria Routh-Hurwitz](#/signals/lessons/ko-routh). ¦ **Where it stops:** for $n\ge3$ the trace and the determinant are not enough. There the [Routh-Hurwitz criterion](#/signals/lessons/ko-routh) is used.
}
. Kalau ada masukan, $\vec x'=A\vec x+\vec f(t)$, rumus dari [bab tentang orde satu](#/math/lessons/pd-linear) berlaku tanpa perubahan. Rumus ini juga pusat dari metode [ruang keadaan](#/signals/lessons/ko-ruang-keadaan) di teori kendali. ¦ If there is an input, $\vec x'=A\vec x+\vec f(t)$, the formula from the [chapter on first order](#/math/lessons/pd-linear) holds without change. This formula is also the centre of the [state-space](#/signals/lessons/ko-ruang-keadaan) method in control theory.
= \vec x(t)=e^{At}\vec x(0)+\int_0^te^{A(t-s)}\vec f(s)\,ds
# Ringkasan ¦ Summary
| Lambang ¦ Symbol | Artinya ¦ Meaning |
| $\vec x'=A\vec x$ | Sistem linear dengan vektor keadaan $\vec x$ ¦ Linear system with state vector $\vec x$ |
| $e^{\lambda t}\vec v$ | Penyelesaian di arah vektor eigen ¦ Solution along an eigenvector |
| Mode normal ¦ Normal mode | Semua bagian berayun dengan satu frekuensi ¦ All parts swing at one frequency |
| $e^{At}$ | Membawa keadaan sekarang ke keadaan sesudah $t$ ¦ Takes the present state to the state after a time $t$ |
| $\operatorname{tr}A<0$, $\det A>0$ | Stabil, untuk $2\times2$ ¦ Stable, for $2\times2$ |
# Tantangan ¦ Challenges
{ **Rumus Liouville.** Buktikan $\det e^{At}=e^{t\operatorname{tr}A}$. Apa artinya untuk luas di bidang fase, dan khususnya untuk sebuah pegas tanpa redaman? ¦ **Liouville’s formula.** Prove $\det e^{At}=e^{t\operatorname{tr}A}$. What does it mean for areas in the phase plane, and in particular for an undamped spring?
. **Satu langkah kecil.** $e^{Ah}=I+Ah+O(h^2)$, dan $\det(I+Ah)=1+h\operatorname{tr}A+O(h^2)$, karena suku lain di determinannya memuat setidaknya dua faktor $h$. ¦ **One small step.** $e^{Ah}=I+Ah+O(h^2)$, and $\det(I+Ah)=1+h\operatorname{tr}A+O(h^2)$, because the other terms of the determinant contain at least two factors $h$.
. **Persamaan untuk determinannya.** $D(t)=\det e^{At}$ memenuhi $D(t+h)=D(t)\left(1+h\operatorname{tr}A+\dots\right)$, jadi $D'=\operatorname{tr}A\,D$ dengan $D(0)=1$. ¦ **An equation for the determinant.** $D(t)=\det e^{At}$ satisfies $D(t+h)=D(t)\left(1+h\operatorname{tr}A+\dots\right)$, so $D'=\operatorname{tr}A\,D$ with $D(0)=1$.
. **Artinya.** Determinan adalah faktor luas. Jadi luas sekumpulan titik awal berubah seperti $e^{t\operatorname{tr}A}$. Untuk pegas tanpa redaman $\operatorname{tr}A=0$, dan luasnya tetap. $\blacksquare$ ¦ **What it means.** The determinant is the factor for areas. So the area of a set of starting points changes like $e^{t\operatorname{tr}A}$. For an undamped spring $\operatorname{tr}A=0$, and the area stays the same. $\blacksquare$
}
{ **Matriks yang tidak bisa ditukar.** Ambil $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ dan $B=\begin{pmatrix}0&0\\1&0\end{pmatrix}$. Bandingkan $e^Ae^B$ dengan $e^{A+B}$. ¦ **Matrices that do not commute.** Take $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ and $B=\begin{pmatrix}0&0\\1&0\end{pmatrix}$. Compare $e^Ae^B$ with $e^{A+B}$.
. **Yang pertama.** $A^2=B^2=0$, jadi deretnya berhenti: $e^Ae^B=(I+A)(I+B)=\begin{pmatrix}2&1\\1&1\end{pmatrix}$. ¦ **The first.** $A^2=B^2=0$, so the series stop: $e^Ae^B=(I+A)(I+B)=\begin{pmatrix}2&1\\1&1\end{pmatrix}$.
. **Yang kedua.** $(A+B)^2=I$, jadi suku genap memberi $\cosh1$ dan suku ganjil $\sinh1$: ¦ **The second.** $(A+B)^2=I$, so the even terms give $\cosh1$ and the odd ones $\sinh1$:
= e^{A+B}=\begin{pmatrix}\cosh1&\sinh1\\\sinh1&\cosh1\end{pmatrix}=\begin{pmatrix}1.543&1.175\\1.175&1.543\end{pmatrix}
. **Artinya.** Hasilnya berbeda, walaupun kedua determinannya 1. Simulasi yang memecah sebuah gerak menjadi dua bagian dan menjalankannya bergantian mendapat galatnya dari sini. $\blacksquare$ ¦ **What it means.** The results differ, although both determinants are 1. Simulations that split a motion into two parts and run them in turn get their error from here. $\blacksquare$
}
{ **Stabil, tetapi membesar dulu.** $x'=-x+20y$ dan $y'=-2y$, mulai dari $(0,1)$. Kedua nilai eigennya negatif. Sebesar apa $x$ bisa menjadi? ¦ **Stable, but growing first.** $x'=-x+20y$ and $y'=-2y$, starting from $(0,1)$. Both eigenvalues are negative. How large can $x$ become?
. **Selesaikan.** $y=e^{-2t}$, lalu $x=20\left(e^{-t}-e^{-2t}\right)$. ¦ **Solve.** $y=e^{-2t}$, and then $x=20\left(e^{-t}-e^{-2t}\right)$.
. **Maksimumnya.** $x'=0$ kalau $e^{-t}=\frac12$. Di sana $x=20\left(\frac12-\frac14\right)=5$, lima kali keadaan awalnya. ¦ **The maximum.** $x'=0$ when $e^{-t}=\frac12$. There $x=20\left(\frac12-\frac14\right)=5$, five times the initial state.
. **Artinya.** Nilai eigen hanya berbicara tentang akhirnya. Kalau vektor-vektor eigennya hampir sejajar, di tengah jalan bisa terjadi lonjakan yang besar. $\blacksquare$ ¦ **What it means.** Eigenvalues speak only about the end. If the eigenvectors are nearly parallel, a large surge can occur on the way. $\blacksquare$
}
? $\operatorname{tr}A=-3$ dan $\det A=-4$. Apa jenis titik asalnya? ¦ $\operatorname{tr}A=-3$ and $\det A=-4$. What kind of point is the origin?
+ Pelana ¦ A saddle
- Simpul yang stabil ¦ A stable node
- Spiral yang stabil ¦ A stable spiral
- Pusat, dengan lingkaran di sekelilingnya ¦ A centre, with circles around it
^ Nilai eigennya 1 dan $-4$, jadi tandanya berbeda. ¦ The eigenvalues are 1 and $-4$, so their signs differ.
? $A^2=0$. Berapa $e^{At}$? ¦ $A^2=0$. What is $e^{At}$?
+ $I+At$
- $I$
- $e^t A$
- $At$
^ Semua suku deretnya sesudah yang kedua nol. ¦ All terms of the series after the second are zero.
? Apa invers dari $e^{At}$? ¦ What is the inverse of $e^{At}$?
+ $e^{-At}$
- $e^{A^{-1}t}$
- $-e^{At}$
- $e^{A^Tt}$
^ $A$ dan $-A$ boleh ditukar, jadi $e^{At}e^{-At}=e^0=I$. ¦ $A$ and $-A$ commute, so $e^{At}e^{-At}=e^0=I$.
? $\lambda=-1\pm5i$. Seperti apa kurva-kurvanya di bidang fase? ¦ $\lambda=-1\pm5i$. What do the curves in the phase plane look like?
+ Spiral ke dalam ¦ Spirals inwards
- Lingkaran ¦ Circles
- Spiral ke luar ¦ Spirals outwards
- Simpul yang stabil ¦ A stable node
^ Geraknya sebuah putaran dikalikan $e^{-t}$. ¦ The motion is a rotation multiplied by $e^{-t}$.
? Berapa $\det e^A$ untuk $A=\begin{pmatrix}2&7\\0&-2\end{pmatrix}$? ¦ What is $\det e^A$ for $A=\begin{pmatrix}2&7\\0&-2\end{pmatrix}$?
+ 1
- $-4$
- $e^{-4}$
- $e^2$
^ $e^{\operatorname{tr}A}=e^0=1$.
? Dua pendulum yang sama dihubungkan dengan sebuah pegas. Berapa banyak frekuensi mode normalnya? ¦ Two equal pendulums are joined by a spring. How many normal-mode frequencies are there?
+ 2
- 1
- 4
- Tak hingga banyak ¦ Infinitely many
^ Ada satu mode untuk setiap derajat kebebasan: searah, dan berlawanan arah. ¦ There is one mode per degree of freedom: together, and in opposite directions.
`),
lesson('pd-nonlinear', 'pd-sistem', 'Sistem nonlinear ¦ Nonlinear systems', 'Bab ini menjelaskan cara memahami sistem yang tidak punya rumus: dengan melihat titik setimbangnya dari dekat, dan dengan alasan tentang energi dan luas. ¦ This chapter explains how to understand systems that have no formula: by looking closely at their equilibria, and with arguments about energy and area.', String.raw`
. Jantung, jam dinding dan pemancar radio berosilasi terus dengan ayunan yang selalu sama besar. Kalau diganggu sedikit, mereka kembali ke ayunan itu. Sistem linear tidak bisa melakukan itu: ayunannya meluruh, membesar tanpa batas, atau tetap sebesar dorongan awalnya. Jadi kita harus mempelajari sistem yang tidak linear. ¦ A heart, a wall clock and a radio transmitter keep oscillating with a swing that is always equally large. If disturbed a little, they return to that swing. A linear system cannot do this: its swing decays, grows without bound, or stays as large as the first push. So we must study systems that are not linear.
: Sistem nonlinear di bidang ¦ Nonlinear system in the plane :: $x'=f(x,y)$ dan $y'=g(x,y)$, dengan $f$ dan $g$ fungsi apa pun. Titik $(x(t),y(t))$ bergerak di bidang fase sepanjang sebuah kurva yang disebut **orbit**. ¦ $x'=f(x,y)$ and $y'=g(x,y)$, with $f$ and $g$ any functions. The point $(x(t),y(t))$ moves in the phase plane along a curve called an **orbit**.
. Untuk sistem seperti itu hampir tidak pernah ada rumus. Kita memakai rencana lain: cari titik-titik setimbangnya, yaitu tempat $f=g=0$; lihat masing-masing dari dekat dengan sebuah matriks; lalu sambungkan potongan-potongan itu dengan alasan tentang energi atau luas. ¦ For such systems there is almost never a formula. We use another plan: find the equilibria, the points where $f=g=0$; look at each closely with a matrix; then join the pieces with arguments about energy or area.
# Linearisasi ¦ Linearisation
. Dari dekat setiap fungsi yang mulus tampak lurus. Di dekat sebuah titik setimbang $(a,b)$ tulis $\vec u=(x-a,\,y-b)$ untuk selisihnya. Suku pertama dari deret Taylor memberi $\vec u'\approx J\vec u$. ¦ Seen closely, every smooth function looks straight. Near an equilibrium $(a,b)$ write $\vec u=(x-a,\,y-b)$ for the difference. The first terms of the Taylor series give $\vec u'\approx J\vec u$.
: Matriks Jacobi ¦ Jacobian matrix :: $J=\begin{pmatrix}f_x&f_y\\g_x&g_y\end{pmatrix}$, dengan turunan-turunan parsial $f$ dan $g$ dihitung di titik setimbang itu. ¦ $J=\begin{pmatrix}f_x&f_y\\g_x&g_y\end{pmatrix}$, with the partial derivatives of $f$ and $g$ taken at that equilibrium.
: Linearisasi ¦ Linearisation :: mengganti sistemnya di dekat sebuah titik setimbang dengan [sistem linear](#/math/lessons/pd-matriks) $\vec u'=J\vec u$. ¦ replacing the system near an equilibrium by the [linear system](#/math/lessons/pd-matriks) $\vec u'=J\vec u$.
. Kita membuang suku-suku yang lebih kecil. Bolehkah kita lalu percaya pada kesimpulannya? ¦ We have thrown away the smaller terms. May we then trust the conclusion?
{! Kalau semua nilai eigen $J$ punya bagian real yang negatif, setimbangnya stabil: penyelesaian yang mulai cukup dekat menuju ke sana. ¦ If all eigenvalues of $J$ have a negative real part, the equilibrium is stable: solutions that start close enough tend to it.
. **Asumsi:** $f$ dan $g$ punya turunan kedua yang kontinu. Maka $\vec u'=J\vec u+\vec r$, dengan sisa $|\vec r|\le C|\vec u|^2$ di dekat 0. ¦ **Assumption:** $f$ and $g$ have continuous second derivatives. Then $\vec u'=J\vec u+\vec r$, with a remainder $|\vec r|\le C|\vec u|^2$ near 0.
. **Langkah 1: buat sebuah "energi".** Matriks $P=\int_0^\infty e^{J^Tt}e^{Jt}\,dt$ konvergen karena $e^{Jt}$ meluruh. Ia simetris dan definit positif, dan $J^TP+PJ=\int_0^\infty\frac d{dt}\left(e^{J^Tt}e^{Jt}\right)dt=-I$. ¦ **Step 1: build an "energy".** The matrix $P=\int_0^\infty e^{J^Tt}e^{Jt}\,dt$ converges because $e^{Jt}$ decays. It is symmetric and positive definite, and $J^TP+PJ=\int_0^\infty\frac d{dt}\left(e^{J^Tt}e^{Jt}\right)dt=-I$.
. **Langkah 2: energi itu turun.** Ambil $V=\vec u^TP\vec u$. Maka $V'=-|\vec u|^2+2\vec u^TP\vec r\le-|\vec u|^2\left(1-2C\|P\||\vec u|\right)$, dengan $\|P\|$ nilai eigen terbesar $P$. ¦ **Step 2: that energy falls.** Take $V=\vec u^TP\vec u$. Then $V'=-|\vec u|^2+2\vec u^TP\vec r\le-|\vec u|^2\left(1-2C\|P\||\vec u|\right)$, with $\|P\|$ the largest eigenvalue of $P$.
. **Langkah 3: cukup dekat.** Untuk $|\vec u|$ yang kecil kurungnya lebih besar dari $\frac12$, jadi $V'\le-\frac12|\vec u|^2\le-\frac V{2\|P\|}$. Maka $V\to0$ secara eksponensial. $\blacksquare$ ¦ **Step 3: close enough.** For small $|\vec u|$ the bracket is larger than $\frac12$, so $V'\le-\frac12|\vec u|^2\le-\frac V{2\|P\|}$. Hence $V\to0$ exponentially. $\blacksquare$
. **Batas berlakunya:** kalau bagian realnya tepat nol, linearisasi tidak memutuskan apa-apa. $x'=y+x^3$, $y'=-x+y^3$ dan $x'=y-x^3$, $y'=-x-y^3$ punya $J$ yang sama di titik asal. Tetapi yang pertama berputar ke luar, dan yang kedua ke dalam. ¦ **Where it stops:** if the real part is exactly zero, linearisation decides nothing. $x'=y+x^3$, $y'=-x+y^3$ and $x'=y-x^3$, $y'=-x-y^3$ have the same $J$ at the origin. Yet the first spirals outwards, and the second inwards.
}
{= Sebuah pendulum teredam memenuhi $\theta''+0.5\theta'+\sin\theta=0$, dengan $\theta$ sudutnya dari posisi terbawah. Apa jenis setimbang di bawah dan di atas? ¦ A damped pendulum satisfies $\theta''+0.5\theta'+\sin\theta=0$, with $\theta$ its angle from the lowest position. What kinds of equilibrium are the bottom and the top?
. **Tulis sebagai sistem.** Dengan $\omega=\theta'$ didapat $\theta'=\omega$ dan $\omega'=-\sin\theta-0.5\omega$. Jadi $J=\begin{pmatrix}0&1\\-\cos\theta&-0.5\end{pmatrix}$. ¦ **Write it as a system.** With $\omega=\theta'$ we get $\theta'=\omega$ and $\omega'=-\sin\theta-0.5\omega$. So $J=\begin{pmatrix}0&1\\-\cos\theta&-0.5\end{pmatrix}$.
. **Di bawah, $\theta=0$.** $\lambda^2+0.5\lambda+1=0$ memberi $\lambda=-0.25\pm0.968i$. Itu spiral yang stabil: pendulumnya berayun sambil mereda. ¦ **At the bottom, $\theta=0$.** $\lambda^2+0.5\lambda+1=0$ gives $\lambda=-0.25\pm0.968i$. That is a stable spiral: the pendulum swings while dying away.
. **Di atas, $\theta=\pi$.** $\lambda^2+0.5\lambda-1=0$ memberi $\lambda=0.781$ dan $-1.281$. Itu sebuah pelana. ¦ **At the top, $\theta=\pi$.** $\lambda^2+0.5\lambda-1=0$ gives $\lambda=0.781$ and $-1.281$. That is a saddle.
. **Artinya.** Hanya ada satu garis yang masuk ke puncak. Jadi pendulumnya **bisa** berhenti di atas, tetapi hanya dengan dorongan yang persis tepat. ¦ **What it means.** Only one line leads into the top. So the pendulum **can** come to rest there, but only with exactly the right push.
}
{= Dua spesies bersaing untuk makanan yang sama: $x'=x(3-x-2y)$ dan $y'=y(2-x-y)$. Siapa yang menang? ¦ Two species compete for the same food: $x'=x(3-x-2y)$ and $y'=y(2-x-y)$. Who wins?
. **Titik setimbangnya.** $(0,0)$, $(3,0)$, $(0,2)$, dan titik tempat kedua kurungnya nol, $(1,1)$. ¦ **The equilibria.** $(0,0)$, $(3,0)$, $(0,2)$, and the point where both brackets are zero, $(1,1)$.
. **Di $(1,1)$.** $J=\begin{pmatrix}-1&-2\\-1&-1\end{pmatrix}$ punya $\det J=-1$, jadi ini sebuah pelana. ¦ **At $(1,1)$.** $J=\begin{pmatrix}-1&-2\\-1&-1\end{pmatrix}$ has $\det J=-1$, so this is a saddle.
. **Di kedua sumbu.** Di $(3,0)$ nilai eigennya $-3$ dan $2-3=-1$. Di $(0,2)$ nilai eigennya $-2$ dan $3-4=-1$. Keduanya stabil. ¦ **On the two axes.** At $(3,0)$ the eigenvalues are $-3$ and $2-3=-1$. At $(0,2)$ they are $-2$ and $3-4=-1$. Both are stable.
. **Artinya.** Satu spesies selalu punah. Titik awalnya yang menentukan siapa, dan hidup berdampingan tidak stabil. ¦ **What it means.** One species always dies out. The starting point decides which, and living side by side is unstable.
}
# Siklus batas ¦ Limit cycles
: Siklus batas ¦ Limit cycle :: orbit tertutup yang didekati oleh orbit-orbit di sekitarnya, dari dalam dan dari luar. Geraknya jadi berakhir dengan amplitudo yang sama, dari mana pun ia mulai. ¦ a closed orbit that the orbits near it approach, from inside and from outside. So the motion ends up with the same amplitude wherever it starts.
. Contoh yang paling terkenal datang dari pemancar dengan tabung radio, dan dipelajari oleh van der Pol. $\mu>0$ adalah sebuah konstanta: ¦ The best-known example comes from transmitters with radio valves, and was studied by van der Pol. $\mu>0$ is a constant:
= x''-\mu(1-x^2)x'+x=0
. Suku tengahnya adalah redaman yang bergantung pada tempat. Untuk $|x|<1$ ia negatif, jadi energi masuk dan ayunan kecil membesar. Untuk $|x|>1$ ia positif, jadi ayunan besar mengecil. Di antaranya ada satu ukuran yang bertahan. ¦ The middle term is a damping that depends on position. For $|x|<1$ it is negative, so energy flows in and small swings grow. For $|x|>1$ it is positive, so large swings shrink. In between there is one size that lasts.
& pd-vdp Osilator van der Pol di bidang $(x,x')$ dari dua titik awal. Keduanya jatuh ke kurva tertutup yang sama. ¦ The van der Pol oscillator in the $(x,x')$ plane from two starting points. Both fall onto the same closed curve.
. Membuktikan bahwa sebuah siklus batas ada biasanya sulit. Membuktikan bahwa ia **tidak** ada sering mudah: ¦ Proving that a limit cycle exists is usually hard. Proving that there is **none** is often easy:
{! (Bendixson) Kalau $f_x+g_y$ selalu positif, atau selalu negatif, di sebuah daerah tanpa lubang, di sana tidak ada orbit tertutup. ¦ (Bendixson) If $f_x+g_y$ is always positive, or always negative, on a region without holes, there is no closed orbit in it.
. **Asumsi:** $f$ dan $g$ punya turunan yang kontinu. Andaikan ada sebuah orbit tertutup $C$, dan sebut $D$ daerah di dalamnya. ¦ **Assumption:** $f$ and $g$ have continuous derivatives. Suppose there is a closed orbit $C$, and call $D$ the region inside it.
. **Langkah 1: pakai teorema Green.** Menurut [teorema Green](#/math/lessons/mv-green) $\iint_D(f_x+g_y)\,dA=\oint_C(f\,dy-g\,dx)$. ¦ **Step 1: use Green’s theorem.** By [Green’s theorem](#/math/lessons/mv-green) $\iint_D(f_x+g_y)\,dA=\oint_C(f\,dy-g\,dx)$.
. **Langkah 2: hitung ruas kanan.** Sepanjang orbit $dx=f\,dt$ dan $dy=g\,dt$, jadi ruas kanan $\oint(fg-gf)\,dt=0$. ¦ **Step 2: compute the right side.** Along an orbit $dx=f\,dt$ and $dy=g\,dt$, so the right side is $\oint(fg-gf)\,dt=0$.
. **Langkah 3: pertentangannya.** Ruas kirinya tidak nol, karena yang diintegralkan selalu bertanda sama. Jadi orbit itu tidak ada. $\blacksquare$ ¦ **Step 3: the contradiction.** The left side is not zero, because what is integrated always has the same sign. So that orbit does not exist. $\blacksquare$
. **Artinya.** Untuk pendulum teredam tadi $f_x+g_y=-0.5$, jadi ia tidak bisa berosilasi selamanya. Untuk van der Pol $f_x+g_y=\mu(1-x^2)$, jadi siklusnya harus melewati daerah $|x|>1$. ¦ **What it means.** For the damped pendulum above $f_x+g_y=-0.5$, so it cannot oscillate for ever. For van der Pol $f_x+g_y=\mu(1-x^2)$, so its cycle must enter the region $|x|>1$.
. **Batas berlakunya:** ini hanya di bidang. Dengan tiga variabel ada orbit yang tidak pernah tertutup dan tidak pernah tenang. Itu disebut kekacauan (chaos). ¦ **Where it stops:** this is only in the plane. With three variables there are orbits that never close and never settle down. That is called chaos.
}
# Ringkasan ¦ Summary
| Istilah ¦ Term | Artinya ¦ Meaning |
| $f=g=0$ | Titik setimbang ¦ Equilibrium |
| $J$ | Matriks turunan parsial di titik setimbang ¦ Matrix of partial derivatives at an equilibrium |
| Bagian real semua $\lambda$ negatif ¦ All $\lambda$ with negative real part | Stabil di dekat titik itu ¦ Stable near that point |
| Siklus batas ¦ Limit cycle | Orbit tertutup yang menarik tetangganya ¦ Closed orbit that attracts its neighbours |
| $f_x+g_y$ bertanda tetap ¦ $f_x+g_y$ of fixed sign | Tidak ada orbit tertutup ¦ No closed orbits |
# Tantangan ¦ Challenges
{ **Mengapa amplitudonya 2.** Taksir amplitudo siklus van der Pol untuk $\mu$ yang kecil dari keseimbangan energinya. ¦ **Why the amplitude is 2.** Estimate the amplitude of the van der Pol cycle for small $\mu$ from its energy balance.
. **Laju energinya.** Ambil $E=\frac12\left(x^2+x'^2\right)$. Maka $E'=\mu(1-x^2)x'^2$. Untuk $\mu$ yang kecil geraknya hampir $x=a\cos t$. ¦ **The rate of the energy.** Take $E=\frac12\left(x^2+x'^2\right)$. Then $E'=\mu(1-x^2)x'^2$. For small $\mu$ the motion is almost $x=a\cos t$.
. **Selama satu putaran.** Rata-rata $\sin^2t$ adalah $\frac12$, dan rata-rata $\cos^2t\sin^2t$ adalah $\frac18$. Jadi $\Delta E=\mu\left(\pi a^2-\frac{\pi a^4}4\right)$. ¦ **Over one turn.** The mean of $\sin^2t$ is $\frac12$, and that of $\cos^2t\sin^2t$ is $\frac18$. So $\Delta E=\mu\left(\pi a^2-\frac{\pi a^4}4\right)$.
. **Keseimbangannya.** $\Delta E=0$ di $a=2$. Untuk $a<2$ energinya naik, dan untuk $a>2$ ia turun. Jadi siklus itu stabil. $\blacksquare$ ¦ **The balance.** $\Delta E=0$ at $a=2$. For $a<2$ the energy rises, and for $a>2$ it falls. So the cycle is stable. $\blacksquare$
}
{ **Periode pendulum.** Turunkan dari kekekalan energi periode $T$ sebuah pendulum $\theta''=-\sin\theta$ yang berayun sampai sudut $\theta_0$, dan koreksi pertamanya untuk $\theta_0$ yang tidak kecil. ¦ **The period of a pendulum.** Derive from conservation of energy the period $T$ of a pendulum $\theta''=-\sin\theta$ that swings out to the angle $\theta_0$, and its first correction when $\theta_0$ is not small.
. **Energinya.** $\frac12\theta'^2=\cos\theta-\cos\theta_0=2\left(k^2-\sin^2\frac\theta2\right)$, dengan $k=\sin\frac{\theta_0}2$. ¦ **The energy.** $\frac12\theta'^2=\cos\theta-\cos\theta_0=2\left(k^2-\sin^2\frac\theta2\right)$, with $k=\sin\frac{\theta_0}2$.
. **Waktu untuk seperempat ayunan.** Dengan $\sin\frac\theta2=k\sin\phi$ didapat ¦ **The time for a quarter of a swing.** With $\sin\frac\theta2=k\sin\phi$ we get
= T=4\int_0^{\pi/2}\frac{d\phi}{\sqrt{1-k^2\sin^2\phi}}
. **Koreksi pertamanya.** Pakai $\frac1{\sqrt{1-u}}\approx1+\frac u2$, dan bahwa rata-rata $\sin^2$ adalah $\frac12$. Maka $T\approx2\pi\left(1+\frac{k^2}4\right)\approx2\pi\left(1+\frac{\theta_0^2}{16}\right)$. ¦ **The first correction.** Use $\frac1{\sqrt{1-u}}\approx1+\frac u2$, and that the mean of $\sin^2$ is $\frac12$. Then $T\approx2\pi\left(1+\frac{k^2}4\right)\approx2\pi\left(1+\frac{\theta_0^2}{16}\right)$.
. **Bandingkan.** Untuk $\theta_0=90°$ rumus itu memberi $1.154\cdot2\pi$, dan integral yang tepat $1.180\cdot2\pi$. $\blacksquare$ ¦ **Compare.** For $\theta_0=90°$ this formula gives $1.154\cdot2\pi$, and the exact integral $1.180\cdot2\pi$. $\blacksquare$
}
{ **Pemangsa dan mangsa.** Sebanyak $x$ mangsa dan $y$ pemangsa memenuhi $x'=x(a-by)$ dan $y'=y(-c+dx)$, dengan $a,b,c,d>0$. Buktikan bahwa orbitnya tertutup, dan bahwa rata-rata $x$ dan $y$ selama satu putaran persis sama dengan nilai setimbangnya. ¦ **Predator and prey.** A number $x$ of prey and $y$ of predators satisfy $x'=x(a-by)$ and $y'=y(-c+dx)$, with $a,b,c,d>0$. Prove that the orbits are closed, and that the means of $x$ and $y$ over one cycle are exactly the equilibrium values.
. **Besaran yang kekal.** Ambil $H=dx-c\ln x+by-a\ln y$. Maka $H'=(dx-c)(a-by)+(by-a)(dx-c)=0$. ¦ **A conserved quantity.** Take $H=dx-c\ln x+by-a\ln y$. Then $H'=(dx-c)(a-by)+(by-a)(dx-c)=0$.
. **Orbitnya tertutup.** $H$ cembung dengan satu minimum, jadi kurva tempat $H$ konstan adalah kurva tertutup di sekeliling setimbang $\left(\frac cd,\frac ab\right)$. ¦ **The orbits are closed.** $H$ is convex with a single minimum, so the curves of constant $H$ are closed curves around the equilibrium $\left(\frac cd,\frac ab\right)$.
. **Rata-ratanya.** $\frac d{dt}\ln x=a-by$. Selama satu putaran dengan periode $T$ $\ln x$ kembali ke nilai semula, jadi $0=aT-b\int_0^Ty\,dt$, dan rata-rata $y$ adalah $\frac ab$. Dengan cara yang sama rata-rata $x$ adalah $\frac cd$. ¦ **The means.** $\frac d{dt}\ln x=a-by$. Over one cycle of period $T$ $\ln x$ returns to its first value, so $0=aT-b\int_0^Ty\,dt$, and the mean of $y$ is $\frac ab$. In the same way the mean of $x$ is $\frac cd$.
. **Akibat yang aneh.** Kalau keduanya ditangkap dengan laju yang sama, $a$ mengecil dan $c$ membesar. Rata-rata mangsanya jadi **naik**. $\blacksquare$ ¦ **A strange consequence.** If both are caught at the same rate, $a$ becomes smaller and $c$ larger. So the mean number of prey **rises**. $\blacksquare$
}
? $J$ punya nilai eigen $\pm2i$ di sebuah titik setimbang. Apa yang bisa dikatakan tentang sistem nonlinearnya? ¦ $J$ has the eigenvalues $\pm2i$ at an equilibrium. What can be said about the nonlinear system?
+ Kestabilannya belum bisa diputuskan ¦ Its stability cannot be decided yet
- Titik itu pasti dikelilingi orbit tertutup ¦ The point is certainly surrounded by closed orbits
- Titik itu pasti stabil ¦ The point is certainly stable
- Titik itu pasti tidak stabil ¦ The point is certainly unstable
^ Bagian realnya nol, jadi suku yang kita buang yang menentukan. ¦ The real part is zero, so the terms we threw away decide.
? Apa saja titik setimbang $x'=y$, $y'=x-x^3$? ¦ What are the equilibria of $x'=y$, $y'=x-x^3$?
+ $(0,0)$ dan $(\pm1,0)$ ¦ $(0,0)$ and $(\pm1,0)$
- Hanya $(0,0)$ ¦ Only $(0,0)$
- Hanya $(\pm1,0)$ ¦ Only $(\pm1,0)$
- $(1,1)$ dan $(-1,-1)$ ¦ $(1,1)$ and $(-1,-1)$
^ $y=0$ dan $x(1-x^2)=0$. ¦ $y=0$ and $x(1-x^2)=0$.
? Apa beda sebuah siklus batas dengan orbit tertutup sebuah pegas ideal? ¦ How does a limit cycle differ from the closed orbits of an ideal spring?
+ Orbit-orbit di dekatnya tertarik ke sana ¦ The orbits near it are drawn to it
- Bentuknya selalu lingkaran ¦ Its shape is always a circle
- Ia hanya ada di sistem linear ¦ It exists only in linear systems
- Periodenya selalu $2\pi$ ¦ Its period is always $2\pi$
^ Pegas ideal punya satu orbit untuk setiap amplitudo, dan tidak ada yang menarik yang lain. ¦ An ideal spring has one orbit for every amplitude, and none attracts the others.
? Sebuah pendulum $\theta''=-\sin\theta$ didorong dari posisi terbawah. Berapa kecepatan sudut terkecil untuk mencapai puncak? ¦ A pendulum $\theta''=-\sin\theta$ is pushed from its lowest position. What is the smallest angular speed that reaches the top?
+ 2
- $\sqrt2$
- 1
- $\pi$
^ Menurut kekekalan energi $\frac12\theta'^2=1-\cos\pi=2$. ¦ By conservation of energy $\frac12\theta'^2=1-\cos\pi=2$.
? $x'=x+y^2$ dan $y'=2y-x$. Apakah ada orbit tertutup? ¦ $x'=x+y^2$ and $y'=2y-x$. Are there closed orbits?
+ Tidak, karena $f_x+g_y=3$ ¦ No, because $f_x+g_y=3$
- Ya, mengelilingi $(0,0)$ ¦ Yes, around $(0,0)$
- Ya, karena sistemnya tidak linear ¦ Yes, because the system is not linear
- Itu tidak bisa diketahui ¦ That cannot be known
^ $f_x+g_y$ selalu positif, jadi teorema Bendixson berlaku. ¦ $f_x+g_y$ is always positive, so Bendixson’s theorem applies.
? $x'=x(4-x)$ dan $y'=-y+xy$. Apa nilai eigen $J$ di $(4,0)$? ¦ $x'=x(4-x)$ and $y'=-y+xy$. What are the eigenvalues of $J$ at $(4,0)$?
+ $-4$ dan $3$ ¦ $-4$ and $3$
- $4$ dan $-1$ ¦ $4$ and $-1$
- $-4$ dan $-1$ ¦ $-4$ and $-1$
- $0$ dan $3$ ¦ $0$ and $3$
^ Di sana $J$ segitiga, dengan diagonal $4-2x=-4$ dan $-1+x=3$. ¦ There $J$ is triangular, with the diagonal $4-2x=-4$ and $-1+x=3$.
`),
];
