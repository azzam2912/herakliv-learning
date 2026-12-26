// Multivariable calculus 1–7: vectors, planes, curves, partial derivatives, extrema, gradient, Lagrange. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const MULTI_SPACE = [
lesson('mv-vektor', 'mv-vektor', 'Vektor, dot, dan cross ¦ Vectors, dot and cross', 'Dua cara mengalikan vektor. Yang satu mengukur searahnya, yang lain mengukur luasnya. ¦ Two ways to multiply vectors. One measures how aligned they are, the other the area between them.', String.raw`
. Semua soal geometri di ruang bisa dikerjakan dengan dua operasi. Dot menjawab "berapa banyak ke arah itu". Cross menjawab "seberapa luas, dan menghadap ke mana". ¦ Every geometry problem in space can be done with two operations. Dot answers "how much in that direction". Cross answers "how large an area, and facing which way".
# Dot: panjang dan sudut ¦ Dot: length and angle
{! $\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3=|\vec a||\vec b|\cos\theta$. ¦ $\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3=|\vec a||\vec b|\cos\theta$.
. **Asumsi:** koordinat tegak lurus dengan satuan sama, dan kedua vektor bukan nol. ¦ **Assumption:** perpendicular coordinates with equal units, and neither vector is zero.
. Aturan kosinus di segitiga bersisi $\vec a,\vec b,\vec a-\vec b$: $|\vec a-\vec b|^2=|\vec a|^2+|\vec b|^2-2|\vec a||\vec b|\cos\theta$. Jabarkan sisi kiri per komponen: $|\vec a|^2+|\vec b|^2-2\sum a_ib_i$. Bandingkan. $\blacksquare$ ¦ The cosine rule in the triangle with sides $\vec a,\vec b,\vec a-\vec b$: $|\vec a-\vec b|^2=|\vec a|^2+|\vec b|^2-2|\vec a||\vec b|\cos\theta$. Expand the left side by components: $|\vec a|^2+|\vec b|^2-2\sum a_ib_i$. Compare. $\blacksquare$
. **Batas berlakunya:** di sumbu miring rumus $\sum a_ib_i$ salah. Di dimensi lebih tinggi rumus ini justru jadi **definisi** sudut. ¦ **Where it stops:** on slanted axes $\sum a_ib_i$ is wrong. In higher dimensions this formula becomes the **definition** of angle.
}
* Proyeksi $\vec a$ ke arah $\vec b$: panjangnya $\frac{\vec a\cdot\vec b}{|\vec b|}$. ¦ The projection of $\vec a$ on $\vec b$ has length $\frac{\vec a\cdot\vec b}{|\vec b|}$.
* Tegak lurus tepat ketika $\vec a\cdot\vec b=0$. ¦ Perpendicular exactly when $\vec a\cdot\vec b=0$.
{= Berapa sudut antara diagonal kubus dan rusuknya? Antara dua diagonal ruangnya? ¦ What is the angle between a cube's diagonal and an edge? Between two space diagonals?
. $(1,1,1)\cdot(1,0,0)=1=\sqrt3\cos\theta$: $54.7°$. Dua diagonal $(1,1,1)$ dan $(1,1,-1)$: $\cos\theta=\frac13$, $70.5°$. Itu $180°$ dikurangi sudut ikatan metana, $109.5°$. ¦ $(1,1,1)\cdot(1,0,0)=1=\sqrt3\cos\theta$: $54.7°$. Two diagonals $(1,1,1)$ and $(1,1,-1)$: $\cos\theta=\frac13$, $70.5°$. That is $180°$ minus the bond angle of methane, $109.5°$.
}
# Cross: luas dan arah tegak ¦ Cross: area and the perpendicular
= \vec a\times\vec b=\begin{vmatrix}\hat i&\hat j&\hat k\\a_1&a_2&a_3\\b_1&b_2&b_3\end{vmatrix}=(a_2b_3-a_3b_2,\ a_3b_1-a_1b_3,\ a_1b_2-a_2b_1)
{! $\vec a\times\vec b$ tegak lurus keduanya, dan panjangnya luas jajar genjang $|\vec a||\vec b|\sin\theta$. ¦ $\vec a\times\vec b$ is perpendicular to both, and its length is the area of the parallelogram $|\vec a||\vec b|\sin\theta$.
. **Asumsi:** tiga dimensi, sumbu tangan kanan. ¦ **Assumption:** three dimensions, right-handed axes.
. $\vec a\cdot(\vec a\times\vec b)$ adalah determinan dengan dua baris sama, jadi nol. Begitu juga $\vec b$. ¦ $\vec a\cdot(\vec a\times\vec b)$ is a determinant with two equal rows, so it is zero. The same for $\vec b$.
. Jabarkan (identitas Lagrange): $|\vec a\times\vec b|^2=|\vec a|^2|\vec b|^2-(\vec a\cdot\vec b)^2=|\vec a|^2|\vec b|^2(1-\cos^2\theta)$. $\blacksquare$ ¦ Expand (Lagrange's identity): $|\vec a\times\vec b|^2=|\vec a|^2|\vec b|^2-(\vec a\cdot\vec b)^2=|\vec a|^2|\vec b|^2(1-\cos^2\theta)$. $\blacksquare$
. **Batas berlakunya:** $\vec a\times\vec b=-\vec b\times\vec a$, dan nggak asosiatif: $\hat i\times(\hat i\times\hat j)=-\hat j$ tapi $(\hat i\times\hat i)\times\hat j=0$. Operasi ini hanya ada di 3 dimensi (dan 7). ¦ **Where it stops:** $\vec a\times\vec b=-\vec b\times\vec a$, and it is not associative: $\hat i\times(\hat i\times\hat j)=-\hat j$ but $(\hat i\times\hat i)\times\hat j=0$. It exists only in 3 dimensions (and 7).
}
. Volume balok miring adalah $|\vec a\cdot(\vec b\times\vec c)|$: luas alas kali tinggi. Itu determinan $3\times3$. ¦ The volume of a slanted box is $|\vec a\cdot(\vec b\times\vec c)|$: base area times height. It is the $3\times3$ determinant.
{= Seberapa jauh titik $(1,1,1)$ dari bidang lewat $(1,0,0),(0,2,0),(0,0,3)$? ¦ How far is $(1,1,1)$ from the plane through $(1,0,0),(0,2,0),(0,0,3)$?
. Dua sisi: $(-1,2,0)$ dan $(-1,0,3)$. Normal: $(6,3,2)$, panjangnya 7. Bidangnya $6x+3y+2z=6$. ¦ Two sides: $(-1,2,0)$ and $(-1,0,3)$. Normal: $(6,3,2)$, length 7. The plane is $6x+3y+2z=6$.
. Jarak: $\frac{|6+3+2-6|}7=\frac57$. Bonus: luas segitiganya $\frac72$. ¦ Distance: $\frac{|6+3+2-6|}7=\frac57$. A bonus: the triangle's area is $\frac72$.
}
# Tantangan ¦ Challenges
{ Buktikan $\vec a\times(\vec b\times\vec c)=\vec b(\vec a\cdot\vec c)-\vec c(\vec a\cdot\vec b)$, lalu pakai untuk $\vec\omega\times(\vec\omega\times\vec r)$. ¦ Prove $\vec a\times(\vec b\times\vec c)=\vec b(\vec a\cdot\vec c)-\vec c(\vec a\cdot\vec b)$, then use it for $\vec\omega\times(\vec\omega\times\vec r)$.
. Kedua sisi linear di tiap vektor, jadi cukup periksa vektor basis. Kalau $\vec b=\vec c$ keduanya nol. Untuk $\vec b=\hat i$, $\vec c=\hat j$: kiri $\vec a\times\hat k=(a_2,-a_1,0)$, kanan $\hat i a_2-\hat ja_1$. Sisanya dari rotasi sumbu. $\blacksquare$ ¦ Both sides are linear in every vector, so checking basis vectors is enough. If $\vec b=\vec c$ both vanish. For $\vec b=\hat i$, $\vec c=\hat j$: the left is $\vec a\times\hat k=(a_2,-a_1,0)$, the right $\hat i a_2-\hat ja_1$. The rest follow by rotating the axes. $\blacksquare$
. $\vec\omega(\vec\omega\cdot\vec r)-\omega^2\vec r=-\omega^2\vec r_\perp$: percepatan sentripetal. ¦ $\vec\omega(\vec\omega\cdot\vec r)-\omega^2\vec r=-\omega^2\vec r_\perp$: the centripetal acceleration.
}
{ (Pythagoras untuk tetrahedron) Tiga muka tetrahedron saling tegak lurus dengan luas $A,B,C$. Buktikan muka keempatnya $D^2=A^2+B^2+C^2$. ¦ (Pythagoras for a tetrahedron) Three faces of a tetrahedron are mutually perpendicular with areas $A,B,C$. Prove that the fourth has $D^2=A^2+B^2+C^2$.
. Titik sudut $(a,0,0),(0,b,0),(0,0,c)$: normal muka keempat $\frac12(-a,b,0)\times(-a,0,c)=\frac12(bc,ac,ab)$. Komponennya persis ketiga luas itu. $\blacksquare$ ¦ With vertices $(a,0,0),(0,b,0),(0,0,c)$ the fourth face has normal $\frac12(-a,b,0)\times(-a,0,c)=\frac12(bc,ac,ab)$. Its components are exactly the three areas. $\blacksquare$
}
{ Cari jarak dua garis bersilangan $(t,0,0)$ dan $(0,s,s+2)$, dan rumus umumnya. ¦ Find the distance between the skew lines $(t,0,0)$ and $(0,s,s+2)$, and the general formula.
. Arah tegak lurus keduanya: $\vec n=(1,0,0)\times(0,1,1)=(0,-1,1)$. Proyeksikan penghubung mana pun: $\frac{|(0,0,2)\cdot\vec n|}{\sqrt2}=\sqrt2$. ¦ The direction perpendicular to both: $\vec n=(1,0,0)\times(0,1,1)=(0,-1,1)$. Project any connecting vector: $\frac{|(0,0,2)\cdot\vec n|}{\sqrt2}=\sqrt2$.
. Umumnya $d=\frac{|(\vec p-\vec q)\cdot(\vec u\times\vec v)|}{|\vec u\times\vec v|}$: volume dibagi luas alas. ¦ In general $d=\frac{|(\vec p-\vec q)\cdot(\vec u\times\vec v)|}{|\vec u\times\vec v|}$: volume over base area.
}
? $(1,2,2)\cdot(2,-1,2)$ dan sudutnya? ¦ $(1,2,2)\cdot(2,-1,2)$ and the angle?
+ 4, $63.6°$
- 4, $26.4°$
- 6, $48.2°$
- 0, $90°$
^ $\cos\theta=\frac49$.
? $|\vec a+\vec b|=|\vec a-\vec b|$ berarti? ¦ $|\vec a+\vec b|=|\vec a-\vec b|$ means?
+ $\vec a\perp\vec b$
- $\vec a\parallel\vec b$
- $|\vec a|=|\vec b|$
- $\vec a=\vec b$
^ Selisih kuadratnya $4\vec a\cdot\vec b$: jajar genjang dengan diagonal sama panjang adalah persegi panjang. ¦ The squares differ by $4\vec a\cdot\vec b$: a parallelogram with equal diagonals is a rectangle.
? Luas segitiga $(0,0,0),(1,2,0),(0,1,2)$? ¦ The area of the triangle $(0,0,0),(1,2,0),(0,1,2)$?
+ $\frac{\sqrt{21}}2$
- $\sqrt{21}$
- $\frac52$
- 2
^ $(4,-2,1)$.
? Tiga vektor sebidang kalau... ¦ Three vectors lie in one plane when...
+ $\vec a\cdot(\vec b\times\vec c)=0$
- $\vec a\cdot\vec b=\vec b\cdot\vec c$
- $\vec a\times\vec b=\vec c$
- $\vec a+\vec b+\vec c\ne0$
^ Volumenya nol. ¦ Zero volume.
? $\hat j\times\hat i$?
+ $-\hat k$
- $\hat k$
- 0
- 1
^ Aturan tangan kanan. ¦ The right-hand rule.
? $\vec a\cdot\vec b=\vec a\cdot\vec c$ untuk satu $\vec a\ne0$. Maka? ¦ $\vec a\cdot\vec b=\vec a\cdot\vec c$ for one $\vec a\ne0$. Then?
+ $\vec b-\vec c\perp\vec a$
- $\vec b=\vec c$
- $\vec b\parallel\vec c$
- $|\vec b|=|\vec c|$
^ Vektor nggak bisa "dicoret". ¦ Vectors cannot be cancelled.
`),

lesson('mv-bidang', 'mv-vektor', 'Garis, bidang, dan sistem 3 × 3 ¦ Lines, planes and 3 × 3 systems', 'Tiga persamaan adalah tiga bidang. Berpotongan di satu titik, satu garis, atau nggak sama sekali. ¦ Three equations are three planes. They meet in a point, in a line, or not at all.', String.raw`
. Bidang ditentukan oleh satu vektor normal dan satu titik: $\vec n\cdot(\vec r-\vec r_0)=0$, yaitu $ax+by+cz=d$. Koefisiennya **adalah** normalnya. Garis ditentukan oleh satu arah: $\vec r=\vec r_0+t\vec v$. ¦ A plane is fixed by a normal and a point: $\vec n\cdot(\vec r-\vec r_0)=0$, that is $ax+by+cz=d$. The coefficients **are** the normal. A line is fixed by a direction: $\vec r=\vec r_0+t\vec v$.
# Jarak dan perpotongan ¦ Distances and intersections
{! Jarak titik $\vec p$ ke bidang $\vec n\cdot\vec r=d$ adalah $\frac{|\vec n\cdot\vec p-d|}{|\vec n|}$. ¦ The distance from $\vec p$ to the plane $\vec n\cdot\vec r=d$ is $\frac{|\vec n\cdot\vec p-d|}{|\vec n|}$.
. **Asumsi:** $\vec n\ne0$. ¦ **Assumption:** $\vec n\ne0$.
. Untuk titik $\vec q$ mana pun di bidang, $\vec n\cdot(\vec p-\vec q)=\vec n\cdot\vec p-d$. Jadi $|\vec n||\vec p-\vec q|\ge|\vec n\cdot\vec p-d|$ (Cauchy-Schwarz), dan sama kalau $\vec p-\vec q\parallel\vec n$, yang selalu bisa dicapai. $\blacksquare$ ¦ For any $\vec q$ on the plane, $\vec n\cdot(\vec p-\vec q)=\vec n\cdot\vec p-d$. So $|\vec n||\vec p-\vec q|\ge|\vec n\cdot\vec p-d|$ (Cauchy-Schwarz), with equality when $\vec p-\vec q\parallel\vec n$, which can always be reached. $\blacksquare$
. **Batas berlakunya:** berlaku di dimensi berapa pun. Di pembelajaran mesin, $\vec n\cdot\vec p-d$ tanpa nilai mutlak memberi tahu sisi mana titik itu berada. ¦ **Where it stops:** it holds in any dimension. In machine learning, $\vec n\cdot\vec p-d$ without the bars says which side of the plane the point is on.
}
{= Cari garis potong $x+y+z=3$ dan $x-y+2z=2$, dan sudut kedua bidangnya. ¦ Find the line where $x+y+z=3$ meets $x-y+2z=2$, and the angle between the planes.
. Arah garis tegak lurus kedua normal: $(1,1,1)\times(1,-1,2)=(3,-1,-2)$. Satu titik, dengan $z=1$: $(1,1,1)$. ¦ The direction is perpendicular to both normals: $(1,1,1)\times(1,-1,2)=(3,-1,-2)$. One point, with $z=1$: $(1,1,1)$.
. Sudut bidang = sudut normal: $\cos\theta=\frac{2}{\sqrt3\sqrt6}=0.471$, $61.9°$. ¦ The angle between planes is that between normals: $\cos\theta=\frac{2}{\sqrt3\sqrt6}=0.471$, $61.9°$.
}
# Tiga bidang ¦ Three planes
{! Sistem $A\vec x=\vec b$ berukuran $3\times3$ punya tepat satu solusi untuk setiap $\vec b$ kalau dan hanya kalau $\det A\ne0$, dan $x_1=\frac{\det(\vec b,\vec a_2,\vec a_3)}{\det A}$ (Cramer). ¦ A $3\times3$ system $A\vec x=\vec b$ has exactly one solution for every $\vec b$ if and only if $\det A\ne0$, and $x_1=\frac{\det(\vec b,\vec a_2,\vec a_3)}{\det A}$ (Cramer).
. **Asumsi:** $\vec a_1,\vec a_2,\vec a_3$ kolom $A$. ¦ **Assumption:** $\vec a_1,\vec a_2,\vec a_3$ are the columns of $A$.
. Tulis $x_1\vec a_1+x_2\vec a_2+x_3\vec a_3=\vec b$. Dot dengan $\vec a_2\times\vec a_3$: dua suku hilang, sisanya $x_1\det A=\vec b\cdot(\vec a_2\times\vec a_3)$. Begitu juga $x_2,x_3$. Jadi solusinya tunggal, dan vektor yang dibangun begitu memang memenuhi. ¦ Write $x_1\vec a_1+x_2\vec a_2+x_3\vec a_3=\vec b$. Dot with $\vec a_2\times\vec a_3$: two terms vanish, leaving $x_1\det A=\vec b\cdot(\vec a_2\times\vec a_3)$. Likewise $x_2,x_3$. So the solution is unique, and the vector built this way does satisfy the system.
. Kalau $\det A=0$, ketiga kolom sebidang, dan $\vec b$ di luar bidang itu nggak bisa dicapai. $\blacksquare$ ¦ If $\det A=0$ the columns lie in a plane, and a $\vec b$ outside it cannot be reached. $\blacksquare$
. **Batas berlakunya:** determinan kecil bukan ukuran "hampir gagal": kalikan semua persamaan dengan $0.01$, dan determinannya turun sejuta kali tanpa mengubah apa pun. ¦ **Where it stops:** a small determinant does not measure "almost singular": multiply all the equations by $0.01$ and it shrinks a millionfold while nothing changes.
}
| $\det A=0$, lalu ¦ $\det A=0$, and | Gambarnya ¦ The picture
| Ada solusi ¦ There is a solution | Tiga bidang berbagi satu garis: tak hingga solusi ¦ Three planes share a line: infinitely many
| Nggak ada solusi ¦ There is none | Prisma segitiga, atau ada bidang sejajar ¦ A triangular prism, or parallel planes
{= Untuk $a$ dan $b$ berapa $x+y+z=2$, $x+2y+3z=5$, $x+3y+az=b$ punya nol, satu, atau banyak solusi? ¦ For which $a$ and $b$ do $x+y+z=2$, $x+2y+3z=5$, $x+3y+az=b$ have none, one or many solutions?
. Kurangkan: $y+2z=3$ dan $2y+(a-1)z=b-2$, lalu $(a-5)z=b-8$. ¦ Subtract: $y+2z=3$ and $2y+(a-1)z=b-2$, then $(a-5)z=b-8$.
. $a\ne5$: satu. $a=5,b=8$: satu garis $(z-1,3-2z,z)$. $a=5,b\ne8$: nggak ada, prisma. ¦ $a\ne5$: one. $a=5,b=8$: the line $(z-1,3-2z,z)$. $a=5,b\ne8$: none, a prism.
}
# Tantangan ¦ Challenges
{ Cahaya datang dengan arah $\vec d$ memantul di cermin bernormal satuan $\hat n$. Tulis arah pantulnya, dan buktikan tiga cermin saling tegak lurus selalu mengembalikan cahaya ke arah asalnya. ¦ Light in direction $\vec d$ reflects off a mirror with unit normal $\hat n$. Write the reflected direction, and prove that three perpendicular mirrors always send light back where it came from.
. $\vec d'=\vec d-2(\vec d\cdot\hat n)\hat n$: hanya komponen normalnya berbalik. Tiga cermin membalik ketiga komponen, jadi $\vec d'''=-\vec d$. $\blacksquare$ Reflektor di Bulan dan di belakang sepeda bekerja begini. ¦ $\vec d'=\vec d-2(\vec d\cdot\hat n)\hat n$: only the normal part flips. Three mirrors flip all three components, so $\vec d'''=-\vec d$. $\blacksquare$ The reflectors on the Moon and on bicycles work this way.
}
{ Buktikan semua bidang yang lewat garis potong $P_1=0$ dan $P_2=0$ berbentuk $\lambda P_1+\mu P_2=0$. Cari yang lewat titik asal untuk contoh di atas. ¦ Prove that every plane through the line where $P_1=0$ and $P_2=0$ meet has the form $\lambda P_1+\mu P_2=0$. Find the one through the origin for the example above.
. Normalnya harus tegak lurus arah garis $\vec n_1\times\vec n_2$, jadi ada di bidang yang direntang $\vec n_1,\vec n_2$: $\vec n=\lambda\vec n_1+\mu\vec n_2$. Lewat satu titik garis itu, konstantanya ikut tertentu. $\blacksquare$ ¦ Its normal must be perpendicular to $\vec n_1\times\vec n_2$, so it lies in the span of $\vec n_1,\vec n_2$: $\vec n=\lambda\vec n_1+\mu\vec n_2$. Passing through a point of the line fixes the constant. $\blacksquare$
. $2(x+y+z-3)-3(x-y+2z-2)=0$: $-x+5y-4z=0$. ¦ $2(x+y+z-3)-3(x-y+2z-2)=0$: $-x+5y-4z=0$.
}
{ Empat bidang membentuk tetrahedron. Tunjukkan jumlah keempat vektor luas (mengarah ke luar) selalu nol, dan artikan sebagai tekanan air. ¦ Four planes form a tetrahedron. Show that the four outward area vectors always sum to zero, and read it as water pressure.
. Dengan sisi $\vec a,\vec b,\vec c$ dari satu titik: $\frac12(\vec b\times\vec a+\vec c\times\vec b+\vec a\times\vec c+(\vec b-\vec a)\times(\vec c-\vec a))=0$ setelah dijabarkan. $\blacksquare$ ¦ With edges $\vec a,\vec b,\vec c$ from one vertex: $\frac12(\vec b\times\vec a+\vec c\times\vec b+\vec a\times\vec c+(\vec b-\vec a)\times(\vec c-\vec a))=0$ once expanded. $\blacksquare$
. Tekanan seragam nggak mendorong benda ke mana-mana. Nanti teorema divergensi mengatakannya untuk bentuk apa pun. ¦ Uniform pressure pushes a body nowhere. The divergence theorem will later say so for any shape.
}
? Normal bidang $2x-z=5$? ¦ The normal of the plane $2x-z=5$?
+ $(2,0,-1)$
- $(2,-1,5)$
- $(2,-1,0)$
- $(0,5,0)$
^ Koefisien $y$ nol: bidangnya sejajar sumbu $y$. ¦ The coefficient of $y$ is zero: the plane is parallel to the $y$ axis.
? Jarak titik asal ke $2x+3y+6z=14$? ¦ The distance from the origin to $2x+3y+6z=14$?
+ 2
- 14
- $\frac{14}{11}$
- 7
^ $\frac{14}7$.
? Jarak bidang $x+2y+2z=3$ dan $x+2y+2z=9$? ¦ The distance between $x+2y+2z=3$ and $x+2y+2z=9$?
+ 2
- 6
- 3
- $\frac65$
^ $\frac{9-3}3$.
? Garis $(1+t,2t,3-t)$ menembus $x+y+z=6$ di $t=$? ¦ The line $(1+t,2t,3-t)$ meets $x+y+z=6$ at $t=$?
+ 1
- 2
- 0
- Nggak pernah ¦ Never
^ $4+2t=6$.
? $\det A=0$ dan $A\vec x=\vec b$ punya solusi. Banyaknya? ¦ $\det A=0$ and $A\vec x=\vec b$ has a solution. How many?
+ Tak hingga ¦ Infinitely many
- Satu ¦ One
- Dua ¦ Two
- Tiga ¦ Three
^ Tambahkan solusi $A\vec x=0$ mana pun. ¦ Add any solution of $A\vec x=0$.
? Sistem $A\vec x=0$ dengan $\det A\ne0$? ¦ The system $A\vec x=0$ with $\det A\ne0$?
+ Hanya $\vec x=0$ ¦ Only $\vec x=0$
- Nggak ada solusi ¦ No solution
- Tak hingga solusi ¦ Infinitely many solutions
- Bergantung pada $A$ ¦ It depends on $A$
^ Ketiga bidang lewat titik asal dan hanya bertemu di sana. ¦ All three planes pass through the origin and meet only there.
`),

lesson('mv-kurva', 'mv-vektor', 'Kurva dan gerak di ruang ¦ Curves and motion in space', 'Satu parameter, tiga koordinat. Turunannya kecepatan, dan dari cross product keluar kelengkungan dan hukum Kepler. ¦ One parameter, three coordinates. The derivative is velocity, and the cross product yields curvature and Kepler\'s law.', String.raw`
. $\vec r(t)=(x(t),y(t),z(t))$. Turunkan per komponen: $\vec v=\vec r'$, $\vec a=\vec r''$. Aturan hasil kali tetap berlaku untuk dot dan cross, asal urutan cross-nya dijaga. ¦ $\vec r(t)=(x(t),y(t),z(t))$. Differentiate by components: $\vec v=\vec r'$, $\vec a=\vec r''$. The product rule holds for dot and cross alike, as long as you keep the order in the cross.
# Laju dan belokan ¦ Speed and turning
& mv-trokoid Titik di roda yang menggelinding, sejauh $a$ dari porosnya. Di $a=1$ (tepi roda) ia berhenti sesaat di tanah. ¦ A point on a rolling wheel, a distance $a$ from the axle. At $a=1$ (the rim) it stops for an instant on the ground.
{! $\vec a=\frac{dv}{dt}\hat T+\kappa v^2\hat N$, dengan kelengkungan $\kappa=\frac{|\vec v\times\vec a|}{v^3}$. ¦ $\vec a=\frac{dv}{dt}\hat T+\kappa v^2\hat N$, with curvature $\kappa=\frac{|\vec v\times\vec a|}{v^3}$.
. **Asumsi:** $\vec r$ bisa diturunkan dua kali dan $v\ne0$. $\hat T=\frac{\vec v}v$, $\kappa=\left|\frac{d\hat T}{ds}\right|$. ¦ **Assumption:** $\vec r$ is twice differentiable and $v\ne0$. $\hat T=\frac{\vec v}v$, $\kappa=\left|\frac{d\hat T}{ds}\right|$.
. $\vec v=v\hat T$, jadi $\vec a=\dot v\hat T+v\frac{d\hat T}{dt}$. Karena $\hat T\cdot\hat T=1$, turunannya memberi $\hat T\cdot\frac{d\hat T}{dt}=0$: tegak lurus. Besarnya $\kappa\frac{ds}{dt}=\kappa v$. ¦ $\vec v=v\hat T$, so $\vec a=\dot v\hat T+v\frac{d\hat T}{dt}$. Since $\hat T\cdot\hat T=1$, differentiating gives $\hat T\cdot\frac{d\hat T}{dt}=0$: perpendicular. Its size is $\kappa\frac{ds}{dt}=\kappa v$.
. $\vec v\times\vec a=\kappa v^3\,\hat T\times\hat N$. $\blacksquare$ ¦ $\vec v\times\vec a=\kappa v^3\,\hat T\times\hat N$. $\blacksquare$
. **Batas berlakunya:** di titik $v=0$ kurvanya bisa punya sudut tajam walau $\vec r(t)$ mulus: sikloida di tanah. ¦ **Where it stops:** where $v=0$ the curve may have a sharp corner although $\vec r(t)$ is smooth: a cycloid on the ground.
}
{= Heliks $(3\cos t,3\sin t,4t)$: laju, panjang satu putaran, dan jari-jari kelengkungannya? ¦ The helix $(3\cos t,3\sin t,4t)$: its speed, the length of one turn, and its radius of curvature?
. $\vec v=(-3\sin t,3\cos t,4)$, $v=5$, panjangnya $10\pi$. $\vec a=(-3\cos t,-3\sin t,0)$ tegak lurus $\vec v$, jadi $\kappa=\frac{3}{25}$ dan jari-jarinya $\frac{25}3=8.33$, lebih besar dari 3. ¦ $\vec v=(-3\sin t,3\cos t,4)$, $v=5$, length $10\pi$. $\vec a=(-3\cos t,-3\sin t,0)$ is perpendicular to $\vec v$, so $\kappa=\frac{3}{25}$ and the radius is $\frac{25}3=8.33$, larger than 3.
}
# Gaya sentral ¦ Central forces
{! (Kepler kedua) Kalau $\vec a$ selalu sejajar $\vec r$, geraknya di satu bidang dan $\vec r$ menyapu luas dengan laju tetap $\frac12|\vec r\times\vec v|$. ¦ (Kepler's second law) If $\vec a$ is always parallel to $\vec r$, the motion stays in a plane and $\vec r$ sweeps area at the constant rate $\frac12|\vec r\times\vec v|$.
. **Asumsi:** gayanya menuju atau menjauhi titik tetap, sebesar apa pun. ¦ **Assumption:** the force points towards or away from a fixed point, with any strength.
. $\frac d{dt}(\vec r\times\vec v)=\vec v\times\vec v+\vec r\times\vec a=0$. Jadi $\vec r\times\vec v=\vec h$ tetap, dan $\vec r\cdot\vec h=0$: bidang. ¦ $\frac d{dt}(\vec r\times\vec v)=\vec v\times\vec v+\vec r\times\vec a=0$. So $\vec r\times\vec v=\vec h$ is constant, and $\vec r\cdot\vec h=0$: a plane.
. Dalam $dt$ disapu segitiga $\vec r,\vec v\,dt$ seluas $\frac12|\vec r\times\vec v|dt$. $\blacksquare$ ¦ In $dt$ the triangle $\vec r,\vec v\,dt$ of area $\frac12|\vec r\times\vec v|dt$ is swept. $\blacksquare$
. **Batas berlakunya:** hukum pertama dan ketiga Kepler butuh $\frac1{r^2}$. Yang kedua nggak: ia berlaku juga untuk pegas. ¦ **Where it stops:** Kepler's first and third laws need $\frac1{r^2}$. The second does not: it holds for a spring too.
}
{= Sikloida $x=t-\sin t$, $y=1-\cos t$: panjang satu lengkung dan luas di bawahnya? ¦ The cycloid $x=t-\sin t$, $y=1-\cos t$: the length of one arch and the area under it?
. $v^2=2-2\cos t=4\sin^2\frac t2$, jadi panjangnya $\int_0^{2\pi}2\sin\frac t2dt=8$. ¦ $v^2=2-2\cos t=4\sin^2\frac t2$, so the length is $\int_0^{2\pi}2\sin\frac t2dt=8$.
. $\int y\,dx=\int_0^{2\pi}(1-\cos t)^2dt=3\pi$: tiga kali luas rodanya. ¦ $\int y\,dx=\int_0^{2\pi}(1-\cos t)^2dt=3\pi$: three times the area of the wheel.
}
# Tantangan ¦ Challenges
{ Buktikan sikloida terbalik adalah lintasan **isokron**: dilepas dari titik mana pun, benda sampai di dasar dalam waktu sama. ¦ Prove that an upside-down cycloid is **isochronous**: released from any point, a body reaches the bottom in the same time.
. Ukur panjang busur $s$ dari dasar. Untuk roda berjari-jari $R$: $s=4R\sin\frac\phi2$ dan tingginya $h=2R\sin^2\frac\phi2=\frac{s^2}{8R}$. ¦ Measure arc length $s$ from the bottom. For a wheel of radius $R$: $s=4R\sin\frac\phi2$ and the height is $h=2R\sin^2\frac\phi2=\frac{s^2}{8R}$.
. Energi potensialnya tepat kuadrat di $s$, jadi $\ddot s=-\frac g{4R}s$: periode $4\pi\sqrt{\frac Rg}$ apa pun amplitudonya. $\blacksquare$ Huygens membuat jam dari ini pada 1673. ¦ The potential energy is exactly quadratic in $s$, so $\ddot s=-\frac g{4R}s$: a period of $4\pi\sqrt{\frac Rg}$ at any amplitude. $\blacksquare$ Huygens built clocks on this in 1673.
}
{ Kalau $|\vec r(t)|$ tetap, buktikan $\vec v\perp\vec r$. Lalu buktikan gaya magnet $\vec a=\vec v\times\vec B$ nggak mengubah laju, dan di $\vec B$ seragam lintasannya heliks. ¦ If $|\vec r(t)|$ is constant, prove $\vec v\perp\vec r$. Then prove that a magnetic force $\vec a=\vec v\times\vec B$ never changes the speed, and that in a uniform $\vec B$ the path is a helix.
. $\frac d{dt}\vec r\cdot\vec r=2\vec r\cdot\vec v=0$. Sama untuk $\vec v$: $\vec v\cdot\vec a=\vec v\cdot(\vec v\times\vec B)=0$. ¦ $\frac d{dt}\vec r\cdot\vec r=2\vec r\cdot\vec v=0$. The same for $\vec v$: $\vec v\cdot\vec a=\vec v\cdot(\vec v\times\vec B)=0$.
. Komponen sepanjang $\vec B$ tetap, karena $\vec a\perp\vec B$. Komponen lainnya berlaju tetap dengan percepatan tegak lurus tetap: lingkaran. $\blacksquare$ ¦ The component along $\vec B$ is constant, since $\vec a\perp\vec B$. The rest has constant speed and constant perpendicular acceleration: a circle. $\blacksquare$
}
{ Seekor anjing di $(0,0)$ mengejar kucing yang lari dari $(1,0)$ ke arah $+y$ dengan laju sama $1$, selalu mengarah ke kucing. Sedekat apa ia akhirnya? ¦ A dog at $(0,0)$ chases a cat running from $(1,0)$ in the $+y$ direction at the same speed $1$, always aiming at it. How close does it get in the end?
. Sebut jaraknya $\rho$ dan sudut antara arah kejar dan $+y$ adalah $\alpha$. $\dot\rho=\cos\alpha-1$. Proyeksi jarak ke $y$: $p=\rho\cos\alpha$, $\dot p=1-\cos\alpha$. ¦ Call the distance $\rho$ and the angle between the chase and $+y$ $\alpha$. $\dot\rho=\cos\alpha-1$. The $y$ projection $p=\rho\cos\alpha$ has $\dot p=1-\cos\alpha$.
. $\rho+p$ tetap: di awal $1+0$, di akhir $\alpha\to0$ dan $2\rho=1$. Jaraknya menuju $\frac12$. ¦ $\rho+p$ is constant: $1+0$ at the start, and at the end $\alpha\to0$ and $2\rho=1$. The distance tends to $\frac12$.
}
? Laju $\vec r=(2t,t^2,\frac13t^3)$ di $t=1$? ¦ The speed of $\vec r=(2t,t^2,\frac13t^3)$ at $t=1$?
+ 3
- $\sqrt5$
- 9
- 5
^ $\sqrt{4+4t^2+t^4}=t^2+2$.
? $\vec v\cdot\vec a>0$ berarti? ¦ $\vec v\cdot\vec a>0$ means?
+ Lajunya naik ¦ The speed grows
- Berbelok ke kiri ¦ Turning left
- Lajunya tetap ¦ The speed is constant
- Lintasannya lurus ¦ The path is straight
^ $\frac d{dt}\frac{v^2}2=\vec v\cdot\vec a$.
? Kelengkungan lingkaran berjari-jari 5? ¦ The curvature of a circle of radius 5?
+ 0.2
- 5
- 25
- $10\pi$
^ $\frac1R$.
? Kurva $(\cos t,\sin t)$ dan $(\cos2t,\sin2t)$? ¦ The curves $(\cos t,\sin t)$ and $(\cos2t,\sin2t)$?
+ Jejak sama, laju beda ¦ Same track, different speed
- Jejak beda ¦ Different tracks
- Sama persis ¦ Identical
- Yang kedua berjari-jari 2 ¦ The second has radius 2
^ Lajunya 1 dan 2. ¦ Speeds 1 and 2.
? $\frac d{dt}(\vec r\times\vec v)$?
+ $\vec r\times\vec a$
- $\vec v\times\vec a$
- 0 selalu ¦ 0 always
- $2\vec r\times\vec v$
^ $\vec v\times\vec v=0$.
? Titik roda yang menyentuh jalan, saat mobil melaju 100 km/jam, berlaju? ¦ The point of a tyre touching the road, on a car at 100 km/h, moves at?
+ 0
- 100 km/jam ¦ 100 km/h
- 200 km/jam ¦ 200 km/h
- 50 km/jam ¦ 50 km/h
^ Titik balik sikloida. ¦ The cusp of the cycloid.
`),
];

export const MULTI_CHANGE = [
lesson('mv-parsial', 'mv-turunan', 'Turunan parsial dan bidang singgung ¦ Partial derivatives and tangent planes', 'Bekukan semua variabel kecuali satu. Lalu kumpulkan hasilnya jadi satu hampiran linear. ¦ Freeze every variable but one. Then gather the results into one linear approximation.', String.raw`
. $f(x,y)$ adalah permukaan. $\frac{\partial f}{\partial x}$ kemiringannya kalau kamu berjalan ke timur, $\frac{\partial f}{\partial y}$ kalau ke utara. ¦ $f(x,y)$ is a surface. $\frac{\partial f}{\partial x}$ is its slope if you walk east, $\frac{\partial f}{\partial y}$ if you walk north.
# Hampiran linear ¦ The linear approximation
{! Kalau $f_x$ dan $f_y$ ada di sekitar $(a,b)$ dan kontinu di sana, maka $f(a+h,b+k)=f+f_xh+f_yk+o\left(\sqrt{h^2+k^2}\right)$. ¦ If $f_x$ and $f_y$ exist near $(a,b)$ and are continuous there, then $f(a+h,b+k)=f+f_xh+f_yk+o\left(\sqrt{h^2+k^2}\right)$.
. **Asumsi:** kontinuitas turunan parsialnya di $(a,b)$. ¦ **Assumption:** the partial derivatives are continuous at $(a,b)$.
. Jalan dua langkah: $f(a+h,b+k)-f(a,b)=[f(a+h,b+k)-f(a,b+k)]+[f(a,b+k)-f(a,b)]$. Teorema nilai rata-rata di masing-masing: $f_x(\xi,b+k)h+f_y(a,\eta)k$. Karena kontinu, keduanya $f_x(a,b)$ dan $f_y(a,b)$ ditambah galat yang menuju nol. $\blacksquare$ ¦ Walk in two steps: $f(a+h,b+k)-f(a,b)=[f(a+h,b+k)-f(a,b+k)]+[f(a,b+k)-f(a,b)]$. The mean value theorem on each: $f_x(\xi,b+k)h+f_y(a,\eta)k$. By continuity these are $f_x(a,b)$ and $f_y(a,b)$ plus errors that vanish. $\blacksquare$
. **Batas berlakunya:** turunan parsial yang cuma "ada" nggak cukup. $f=\frac{xy}{x^2+y^2}$ (nol di asal) punya $f_x=f_y=0$ di asal, tapi bahkan nggak kontinu di sana: di garis $y=x$ nilainya $\frac12$. ¦ **Where it stops:** partial derivatives that merely exist are not enough. $f=\frac{xy}{x^2+y^2}$ (zero at the origin) has $f_x=f_y=0$ at the origin, yet it is not even continuous there: on $y=x$ it equals $\frac12$.
}
. Bidang singgung: $z=f(a,b)+f_x(x-a)+f_y(y-b)$, dengan normal $(f_x,f_y,-1)$. Ditulis singkat sebagai **diferensial total** $df=f_xdx+f_ydy$. ¦ The tangent plane: $z=f(a,b)+f_x(x-a)+f_y(y-b)$, with normal $(f_x,f_y,-1)$. In short, the **total differential** $df=f_xdx+f_ydy$.
{= Bidang singgung $z=x^2y+y^3$ di $(1,2)$, dan taksiran $f(1.02,1.97)$? ¦ The tangent plane of $z=x^2y+y^3$ at $(1,2)$, and an estimate of $f(1.02,1.97)$?
. $f=10$, $f_x=2xy=4$, $f_y=x^2+3y^2=13$. $z=10+4(x-1)+13(y-2)$. ¦ $f=10$, $f_x=2xy=4$, $f_y=x^2+3y^2=13$. $z=10+4(x-1)+13(y-2)$.
. Taksiran: $10+0.08-0.39=9.69$. Nilai aslinya 9.695. ¦ The estimate: $10+0.08-0.39=9.69$. The true value is 9.695.
}
# Rambatan galat ¦ Propagation of error
{= Dua resistor paralel, 100 Ω (toleransi 1%) dan 300 Ω (5%). Toleransi gabungannya? ¦ Two parallel resistors, 100 Ω (1% tolerance) and 300 Ω (5%). The tolerance of the pair?
. $R=\frac{R_1R_2}{R_1+R_2}=75$. $\frac{\partial R}{\partial R_1}=\frac{R^2}{R_1^2}=0.5625$, $\frac{\partial R}{\partial R_2}=0.0625$. ¦ $R=\frac{R_1R_2}{R_1+R_2}=75$. $\frac{\partial R}{\partial R_1}=\frac{R^2}{R_1^2}=0.5625$, $\frac{\partial R}{\partial R_2}=0.0625$.
. Terburuk: $0.5625\cdot1+0.0625\cdot15=1.5$ Ω, yaitu 2%. Kalau galatnya acak dan bebas, jumlahkan kuadratnya: $\sqrt{0.5625^2+0.9375^2}=1.09$ Ω. ¦ Worst case: $0.5625\cdot1+0.0625\cdot15=1.5$ Ω, or 2%. If the errors are random and independent, add squares: $\sqrt{0.5625^2+0.9375^2}=1.09$ Ω.
}
# Turunan campuran ¦ Mixed derivatives
{! (Clairaut) Kalau $f_{xy}$ dan $f_{yx}$ kontinu, keduanya sama. ¦ (Clairaut) If $f_{xy}$ and $f_{yx}$ are continuous, they are equal.
. **Asumsi:** kedua turunan campurannya kontinu di sekitar $(a,b)$. ¦ **Assumption:** both mixed derivatives are continuous near $(a,b)$.
. Ambil $\Delta=f(a+h,b+k)-f(a+h,b)-f(a,b+k)+f(a,b)$. Dengan $g(x)=f(x,b+k)-f(x,b)$: $\Delta=hg'(\xi)=h[f_x(\xi,b+k)-f_x(\xi,b)]=hk\,f_{xy}(\xi,\eta)$. Dikelompokkan sebaliknya: $\Delta=hk\,f_{yx}(\xi',\eta')$. Biarkan $h,k\to0$. $\blacksquare$ ¦ Take $\Delta=f(a+h,b+k)-f(a+h,b)-f(a,b+k)+f(a,b)$. With $g(x)=f(x,b+k)-f(x,b)$: $\Delta=hg'(\xi)=h[f_x(\xi,b+k)-f_x(\xi,b)]=hk\,f_{xy}(\xi,\eta)$. Grouped the other way: $\Delta=hk\,f_{yx}(\xi',\eta')$. Let $h,k\to0$. $\blacksquare$
. **Batas berlakunya:** $f=xy\frac{x^2-y^2}{x^2+y^2}$ punya $f_{xy}(0,0)=-1$ dan $f_{yx}(0,0)=1$, karena turunan keduanya nggak kontinu di asal. ¦ **Where it stops:** $f=xy\frac{x^2-y^2}{x^2+y^2}$ has $f_{xy}(0,0)=-1$ and $f_{yx}(0,0)=1$, because its second derivatives are not continuous at the origin.
}
. Akibatnya besar: kalau $M\,dx+N\,dy$ adalah $df$, maka $M_y=N_x$. Itu uji untuk medan konservatif, dan sumber relasi Maxwell di termodinamika. ¦ The consequence is large: if $M\,dx+N\,dy$ is a $df$, then $M_y=N_x$. That is the test for conservative fields, and the source of the Maxwell relations in thermodynamics.
# Tantangan ¦ Challenges
{ Buktikan $u=\ln\sqrt{x^2+y^2}$ dan $u=\arctan\frac yx$ memenuhi persamaan Laplace $u_{xx}+u_{yy}=0$. Kenapa itu penting untuk listrik? ¦ Prove that $u=\ln\sqrt{x^2+y^2}$ and $u=\arctan\frac yx$ satisfy Laplace's equation $u_{xx}+u_{yy}=0$. Why does it matter for electricity?
. $u_x=\frac x{r^2}$, $u_{xx}=\frac{r^2-2x^2}{r^4}$, dan simetris: jumlahnya $\frac{2r^2-2r^2}{r^4}=0$. Untuk arctan: $u_x=-\frac y{r^2}$, $u_{xx}=\frac{2xy}{r^4}$, $u_{yy}=-\frac{2xy}{r^4}$. $\blacksquare$ ¦ $u_x=\frac x{r^2}$, $u_{xx}=\frac{r^2-2x^2}{r^4}$, and by symmetry the sum is $\frac{2r^2-2r^2}{r^4}=0$. For the arctan: $u_x=-\frac y{r^2}$, $u_{xx}=\frac{2xy}{r^4}$, $u_{yy}=-\frac{2xy}{r^4}$. $\blacksquare$
. Yang pertama potensial kawat bermuatan (kabel koaksial). Yang kedua potensial di antara dua pelat yang membentuk sudut. ¦ The first is the potential of a charged wire (a coaxial cable). The second is the potential between two plates at an angle.
}
{ Gas ideal: $pV=nRT$. Hitung $\left(\frac{\partial p}{\partial V}\right)_T\left(\frac{\partial V}{\partial T}\right)_p\left(\frac{\partial T}{\partial p}\right)_V$, lalu buktikan untuk hubungan $F(p,V,T)=0$ apa pun. ¦ For an ideal gas $pV=nRT$. Compute $\left(\frac{\partial p}{\partial V}\right)_T\left(\frac{\partial V}{\partial T}\right)_p\left(\frac{\partial T}{\partial p}\right)_V$, then prove it for any relation $F(p,V,T)=0$.
. $-\frac{nRT}{V^2}\cdot\frac{nR}p\cdot\frac V{nR}=-\frac{nRT}{pV}=-1$, bukan $+1$. ¦ $-\frac{nRT}{V^2}\cdot\frac{nR}p\cdot\frac V{nR}=-\frac{nRT}{pV}=-1$, not $+1$.
. Umumnya $\left(\frac{\partial p}{\partial V}\right)_T=-\frac{F_V}{F_p}$ dan seterusnya. Tiga tanda minus, sisanya saling hapus. $\blacksquare$ Turunan parsial bukan pecahan. ¦ In general $\left(\frac{\partial p}{\partial V}\right)_T=-\frac{F_V}{F_p}$ and so on. Three minus signs, and the rest cancels. $\blacksquare$ Partial derivatives are not fractions.
}
{ (Dari Putnam 2010 A3) $h$ terbatas di seluruh bidang dan $h=a\,h_x+b\,h_y$ dengan $a,b$ tetap. Buktikan $h=0$. ¦ (After Putnam 2010 A3) $h$ is bounded on the whole plane and $h=a\,h_x+b\,h_y$ with constants $a,b$. Prove that $h=0$.
. Ikuti $h$ di sepanjang garis $(x_0+at,y_0+bt)$: $g(t)=h(x_0+at,y_0+bt)$ memenuhi $g'=ah_x+bh_y=g$. Jadi $g=g(0)e^t$, dan terbatas hanya kalau $g(0)=0$. Titiknya sembarang. $\blacksquare$ ¦ Follow $h$ along $(x_0+at,y_0+bt)$: $g(t)=h(x_0+at,y_0+bt)$ satisfies $g'=ah_x+bh_y=g$. So $g=g(0)e^t$, bounded only if $g(0)=0$. The point was arbitrary. $\blacksquare$
. Cara ini (mengubah persamaan parsial jadi biasa di sepanjang kurva) disebut metode karakteristik. ¦ Turning a partial equation into an ordinary one along curves is called the method of characteristics.
}
? $f=x^3y-e^{xy}$. $f_x$?
+ $3x^2y-ye^{xy}$
- $3x^2y-e^{xy}$
- $x^3-xe^{xy}$
- $3x^2-ye^{xy}$
^ $y$ dianggap tetap. ¦ $y$ is held constant.
? Normal bidang singgung $z=f(x,y)$? ¦ The normal of the tangent plane of $z=f(x,y)$?
+ $(f_x,f_y,-1)$
- $(f_x,f_y,1)$
- $(1,1,f_xf_y)$
- $(f_y,f_x,0)$
^ $f_xdx+f_ydy-dz=0$.
? $V=\pi r^2h$, $r$ naik 1% dan $h$ turun 2%. $V$? ¦ $V=\pi r^2h$, $r$ grows by 1% and $h$ falls by 2%. $V$?
+ Kira-kira tetap ¦ About unchanged
- Turun 1% ¦ Falls by 1%
- Naik 3% ¦ Grows by 3%
- Naik 1% ¦ Grows by 1%
^ $2\cdot1-2$.
? Adakah $f$ dengan $f_x=y$ dan $f_y=2x$? ¦ Is there an $f$ with $f_x=y$ and $f_y=2x$?
+ Nggak ada ¦ No
- $2xy$
- $xy+x^2$
- $xy$
^ $f_{xy}=1$ tapi $f_{yx}=2$. ¦ $f_{xy}=1$ but $f_{yx}=2$.
? $f(x,y)$ punya $f_x=f_y=0$ di seluruh bidang. $f$? ¦ $f_x=f_y=0$ on the whole plane. $f$ is?
+ Konstan ¦ Constant
- Nol ¦ Zero
- Linear
- Nggak tentu ¦ Undetermined
^ Jalan dua langkah lagi. ¦ Two steps again.
? $f=\sin(x-ct)$ memenuhi? ¦ $f=\sin(x-ct)$ satisfies?
+ $f_{tt}=c^2f_{xx}$
- $f_t=cf_x$
- $f_{tt}=-c^2f_{xx}$
- $f_t=c^2f_{xx}$
^ Persamaan gelombang. $f_t=-cf_x$. ¦ The wave equation. $f_t=-cf_x$.
`),

lesson('mv-ekstrem', 'mv-turunan', 'Maksimum, minimum, dan kuadrat terkecil ¦ Maxima, minima and least squares', 'Di dua dimensi ada jenis titik baru: pelana. Naik ke satu arah, turun ke arah lain. ¦ In two dimensions a new kind of point appears: the saddle. Up in one direction, down in another.', String.raw`
. Di maksimum atau minimum di **dalam** daerah, bidang singgungnya mendatar: $f_x=f_y=0$. Kebalikannya nggak benar, dan yang memutuskan adalah suku kuadratnya. ¦ At a maximum or minimum **inside** the region the tangent plane is level: $f_x=f_y=0$. The converse fails, and the quadratic terms decide.
# Uji Hessian ¦ The Hessian test
& mv-hessian $x^2+axy+y^2$ di sepanjang lingkaran satuan. Begitu $a$ lewat 2, ada arah yang turun: titik pelana. ¦ $x^2+axy+y^2$ along the unit circle. Once $a$ passes 2, some directions go down: a saddle.
{! Di titik kritis, dengan $A=f_{xx},B=f_{xy},C=f_{yy}$ dan $D=AC-B^2$: $D>0,A>0$ minimum; $D>0,A<0$ maksimum; $D<0$ pelana. ¦ At a critical point, with $A=f_{xx},B=f_{xy},C=f_{yy}$ and $D=AC-B^2$: $D>0,A>0$ is a minimum; $D>0,A<0$ a maximum; $D<0$ a saddle.
. **Asumsi:** turunan kedua kontinu, $f_x=f_y=0$. ¦ **Assumption:** continuous second derivatives, $f_x=f_y=0$.
. Taylor: $\Delta f\approx\frac12(Ah^2+2Bhk+Ck^2)$. Lengkapkan kuadrat (untuk $A\ne0$): ¦ Taylor: $\Delta f\approx\frac12(Ah^2+2Bhk+Ck^2)$. Complete the square (for $A\ne0$):
= \frac A2\left(h+\frac BAk\right)^2+\frac{D}{2A}k^2
. $D>0$: kedua suku bertanda sama dengan $A$, dan nilai terkecilnya di lingkaran satuan sebanding $h^2+k^2$, jadi mengalahkan galat orde tiga. $D<0$: tandanya berlawanan. Kalau $A=0$ dan $D<0$, bentuknya $2Bhk+Ck^2$ yang juga berganti tanda. $\blacksquare$ ¦ $D>0$: both terms share the sign of $A$, and the form is at least a multiple of $h^2+k^2$, which beats the third-order error. $D<0$: opposite signs. If $A=0$ and $D<0$, the form $2Bhk+Ck^2$ also changes sign. $\blacksquare$
. **Batas berlakunya:** $D=0$ nggak memutuskan apa-apa: $x^4+y^4$, $x^4-y^4$, dan $x^2$ semuanya punya $D=0$. Di lebih dari dua variabel, periksa semua nilai eigen matriks Hessian. ¦ **Where it stops:** $D=0$ decides nothing: $x^4+y^4$, $x^4-y^4$ and $x^2$ all have $D=0$. With more variables, check every eigenvalue of the Hessian matrix.
}
{= Klasifikasikan titik kritis $f=x^3+y^3-3xy$. ¦ Classify the critical points of $f=x^3+y^3-3xy$.
. $x^2=y$ dan $y^2=x$: $(0,0)$ dan $(1,1)$. $D=36xy-9$: di asal $-9$, pelana. Di $(1,1)$: $27$ dan $A=6$, minimum lokal $-1$. Bukan minimum global: $f\to-\infty$ kalau $x\to-\infty$. ¦ $x^2=y$ and $y^2=x$: $(0,0)$ and $(1,1)$. $D=36xy-9$: at the origin $-9$, a saddle. At $(1,1)$: $27$ and $A=6$, a local minimum $-1$. Not global: $f\to-\infty$ as $x\to-\infty$.
}
. Untuk ekstrem global di daerah tertutup, periksa juga **tepinya**. Fungsi kontinu di daerah tertutup dan terbatas pasti punya maksimum dan minimum, tapi sering di tepi. ¦ For global extrema on a closed region check the **boundary** too. A continuous function on a closed bounded region always has a maximum and minimum, but often on the edge.
# Kuadrat terkecil ¦ Least squares
{! Garis $y=mx+c$ yang meminimalkan $S=\sum(y_i-mx_i-c)^2$ punya $m=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2}$ dan lewat $(\bar x,\bar y)$. ¦ The line $y=mx+c$ minimising $S=\sum(y_i-mx_i-c)^2$ has $m=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2}$ and passes through $(\bar x,\bar y)$.
. **Asumsi:** paling sedikit dua $x_i$ berbeda, dan yang diukur galat **tegak**. ¦ **Assumption:** at least two different $x_i$, and **vertical** errors are what count.
. $S_c=-2\sum(y_i-mx_i-c)=0$ memberi $\bar y=m\bar x+c$. Masukkan ke $S_m=-2\sum x_i(y_i-mx_i-c)=0$: $\sum x_i[(y_i-\bar y)-m(x_i-\bar x)]=0$, dan $x_i$ boleh diganti $x_i-\bar x$ karena jumlah isinya nol. ¦ $S_c=-2\sum(y_i-mx_i-c)=0$ gives $\bar y=m\bar x+c$. Put it into $S_m=-2\sum x_i(y_i-mx_i-c)=0$: $\sum x_i[(y_i-\bar y)-m(x_i-\bar x)]=0$, and $x_i$ may be replaced by $x_i-\bar x$ since the brackets sum to zero.
. Hessian: $4\left(n\sum x_i^2-(\sum x_i)^2\right)=4n\sum(x_i-\bar x)^2>0$: minimum. $\blacksquare$ ¦ The Hessian: $4\left(n\sum x_i^2-(\sum x_i)^2\right)=4n\sum(x_i-\bar x)^2>0$: a minimum. $\blacksquare$
. **Batas berlakunya:** satu titik yang jauh melenceng bisa menarik garisnya habis-habisan, karena galatnya dikuadratkan. ¦ **Where it stops:** a single wild point can drag the line badly, because errors are squared.
}
{= Cocokkan garis ke $(0,1),(1,3),(2,4),(3,4)$. ¦ Fit a line to $(0,1),(1,3),(2,4),(3,4)$.
. $\bar x=1.5$, $\bar y=3$. $\sum(x-\bar x)(y-\bar y)=(-1.5)(-2)+0+0.5+1.5=5$, $\sum(x-\bar x)^2=5$. $m=1$, $c=1.5$. ¦ $\bar x=1.5$, $\bar y=3$. $\sum(x-\bar x)(y-\bar y)=(-1.5)(-2)+0+0.5+1.5=5$, $\sum(x-\bar x)^2=5$. $m=1$, $c=1.5$.
. Sisanya $-0.5,0.5,0.5,-0.5$: polanya melengkung, jadi parabola mungkin lebih cocok. ¦ Residuals $-0.5,0.5,0.5,-0.5$: a curved pattern, so a parabola may fit better.
}
# Tantangan ¦ Challenges
{ Cari titik di permukaan $z^2=xy+4$ yang paling dekat ke titik asal. ¦ Find the points of the surface $z^2=xy+4$ closest to the origin.
. Minimalkan $x^2+y^2+xy+4$: titik kritis hanya $(0,0)$ dengan $D=3>0$, jadi $(0,0,\pm2)$ berjarak 2. ¦ Minimise $x^2+y^2+xy+4$: the only critical point is $(0,0)$ with $D=3>0$, so $(0,0,\pm2)$ at distance 2.
. Hati-hati: untuk $z^2=xy-4$ cara yang sama memberi titik yang nggak ada di permukaan ($z^2=-4$). Di situ tepi daerah $xy\ge4$ yang menentukan: $x=y=\pm2$, jarak $2\sqrt2$. ¦ Careful: for $z^2=xy-4$ the same method gives a point off the surface ($z^2=-4$). There the edge of the region $xy\ge4$ decides: $x=y=\pm2$, distance $2\sqrt2$.
}
{ Cari fungsi mulus di bidang yang punya **satu** titik kritis, sebuah minimum lokal, tapi nggak punya minimum global. (Di satu variabel itu mustahil.) ¦ Find a smooth function on the plane with a **single** critical point, a local minimum, but no global minimum. (With one variable that is impossible.)
. $f=x^2+y^2(1+x)^3$. $f_y=2y(1+x)^3=0$ berarti $y=0$ atau $x=-1$. Kalau $x=-1$, $f_x=-2\ne0$. Kalau $y=0$, $f_x=2x=0$. Jadi hanya asal, dengan $D=4$. Tapi $f(-3,y)=9-8y^2\to-\infty$. $\blacksquare$ ¦ $f=x^2+y^2(1+x)^3$. $f_y=2y(1+x)^3=0$ means $y=0$ or $x=-1$. If $x=-1$, $f_x=-2\ne0$. If $y=0$, $f_x=2x=0$. So only the origin, with $D=4$. But $f(-3,y)=9-8y^2\to-\infty$. $\blacksquare$
. Di satu variabel, untuk turun lagi kamu harus lewat puncak. Di bidang kamu bisa memutarinya. ¦ With one variable you must cross a peak to go down again. In the plane you can walk around it.
}
{ (Dari Putnam 2018 B5) $\vec f:\mathbb R^2\to\mathbb R^2$ punya matriks Jacobi $J$ dengan $v^TJv>0$ untuk semua $v\ne0$ di setiap titik. Buktikan $\vec f$ satu-satu. ¦ (After Putnam 2018 B5) $\vec f:\mathbb R^2\to\mathbb R^2$ has a Jacobian matrix $J$ with $v^TJv>0$ for every $v\ne0$ at every point. Prove that $\vec f$ is one-to-one.
. Untuk $p\ne q$ ambil $v=q-p$ dan $\phi(t)=v\cdot\vec f(p+tv)$. $\phi'(t)=v^TJv>0$, jadi $\phi(1)>\phi(0)$, yaitu $v\cdot(\vec f(q)-\vec f(p))>0$. $\blacksquare$ ¦ For $p\ne q$ take $v=q-p$ and $\phi(t)=v\cdot\vec f(p+tv)$. $\phi'(t)=v^TJv>0$, so $\phi(1)>\phi(0)$, that is $v\cdot(\vec f(q)-\vec f(p))>0$. $\blacksquare$
. $\det J>0$ saja **nggak** cukup: $(e^x\cos y,e^x\sin y)$ punya $\det J=e^{2x}>0$ tapi berulang tiap $2\pi$. ¦ $\det J>0$ alone is **not** enough: $(e^x\cos y,e^x\sin y)$ has $\det J=e^{2x}>0$ but repeats every $2\pi$.
}
? $f=x^2-6xy+y^2$ di asal? ¦ $f=x^2-6xy+y^2$ at the origin?
+ Pelana ¦ A saddle
- Minimum
- Maksimum ¦ A maximum
- Nggak bisa ditentukan ¦ Undecided
^ $D=4-36$.
? $f=xy$ di asal? ¦ $f=xy$ at the origin?
+ Pelana ¦ A saddle
- Minimum
- Maksimum ¦ A maximum
- Bukan titik kritis ¦ Not critical
^ Naik di $y=x$, turun di $y=-x$. ¦ Up along $y=x$, down along $y=-x$.
? $D=0$ berarti? ¦ $D=0$ means?
+ Uji ini diam ¦ The test is silent
- Pelana ¦ A saddle
- Minimum
- Bukan titik kritis ¦ Not critical
^ Lihat suku yang lebih tinggi. ¦ Look at higher terms.
? Minimum $x^2+y^2-2x+4y$?
+ $-5$
- 0
- $-4$
- $-1$
^ $(x-1)^2+(y+2)^2-5$.
? Garis regresi selalu lewat? ¦ The regression line always passes through?
+ $(\bar x,\bar y)$
- $(0,0)$
- Titik data pertama ¦ The first data point
- Median datanya ¦ The median of the data
^ Dari $S_c=0$. ¦ From $S_c=0$.
? Maksimum $x+y$ di segitiga $x,y\ge0$, $x+2y\le4$? ¦ The maximum of $x+y$ on the triangle $x,y\ge0$, $x+2y\le4$?
+ 4, di sudut $(4,0)$ ¦ 4, at the corner $(4,0)$
- 2, di sudut $(0,2)$ ¦ 2, at the corner $(0,2)$
- 3, di tengah sisi miring ¦ 3, in the middle of the slanted side
- Nggak ada, karena $f_x\ne0$ ¦ None, since $f_x\ne0$
^ Fungsi linear selalu maksimal di sudut. ¦ A linear function peaks at a corner.
`),

lesson('mv-gradien', 'mv-turunan', 'Aturan rantai dan gradien ¦ The chain rule and the gradient', 'Semua turunan parsial dalam satu vektor. Ia menunjuk ke arah tercuram dan tegak lurus garis kontur. ¦ All the partial derivatives in one vector. It points up the steepest way and is perpendicular to the contour lines.', String.raw`
. Suhu berubah di ruang, dan kamu bergerak di dalamnya. Seberapa cepat suhu yang **kamu** rasakan berubah? ¦ Temperature varies in space, and you move through it. How fast does the temperature **you** feel change?
{! $\frac{d}{dt}f(\vec r(t))=f_x\dot x+f_y\dot y+f_z\dot z=\nabla f\cdot\vec v$. ¦ $\frac{d}{dt}f(\vec r(t))=f_x\dot x+f_y\dot y+f_z\dot z=\nabla f\cdot\vec v$.
. **Asumsi:** turunan parsial $f$ kontinu dan $\vec r$ terdiferensialkan. ¦ **Assumption:** $f$ has continuous partial derivatives and $\vec r$ is differentiable.
. Hampiran linear: $\Delta f=f_x\Delta x+f_y\Delta y+f_z\Delta z+o(|\Delta\vec r|)$. Bagi dengan $\Delta t$; galatnya $\frac{o(|\Delta\vec r|)}{|\Delta\vec r|}\cdot\frac{|\Delta\vec r|}{\Delta t}\to0\cdot v$. $\blacksquare$ ¦ The linear approximation: $\Delta f=f_x\Delta x+f_y\Delta y+f_z\Delta z+o(|\Delta\vec r|)$. Divide by $\Delta t$; the error is $\frac{o(|\Delta\vec r|)}{|\Delta\vec r|}\cdot\frac{|\Delta\vec r|}{\Delta t}\to0\cdot v$. $\blacksquare$
. **Batas berlakunya:** kalau $f$ juga bergantung langsung pada waktu, tambah $\frac{\partial f}{\partial t}$. Di mekanika fluida jumlahnya disebut turunan material. ¦ **Where it stops:** if $f$ also depends on time directly, add $\frac{\partial f}{\partial t}$. Fluid mechanics calls the sum the material derivative.
}
# Arah tercuram ¦ The steepest direction
{! $\nabla f$ menunjuk ke arah $f$ naik paling cepat, dengan laju $|\nabla f|$, dan tegak lurus kurva atau permukaan level $f=c$. ¦ $\nabla f$ points where $f$ rises fastest, at the rate $|\nabla f|$, and is perpendicular to the level curve or surface $f=c$.
. **Asumsi:** $\nabla f\ne0$ di titik itu. ¦ **Assumption:** $\nabla f\ne0$ at the point.
. Turunan ke arah satuan $\hat u$: $D_{\hat u}f=\nabla f\cdot\hat u=|\nabla f|\cos\theta$, paling besar di $\theta=0$. ¦ The derivative in a unit direction $\hat u$: $D_{\hat u}f=\nabla f\cdot\hat u=|\nabla f|\cos\theta$, largest at $\theta=0$.
. Di kurva mana pun di dalam level $f=c$: $0=\frac{dc}{dt}=\nabla f\cdot\vec v$, dan $\vec v$ menyinggung level itu. $\blacksquare$ ¦ Along any curve inside the level $f=c$: $0=\frac{dc}{dt}=\nabla f\cdot\vec v$, and $\vec v$ is tangent to it. $\blacksquare$
. **Batas berlakunya:** "tercuram" bergantung pada cara mengukur jarak. Kalau satuan $x$ dan $y$ berbeda, mengubah skala satu sumbu mengubah arahnya; itu sebabnya penurunan gradien di pembelajaran mesin sangat peka terhadap skala data. ¦ **Where it stops:** "steepest" depends on how distance is measured. If $x$ and $y$ have different units, rescaling an axis changes the direction; that is why gradient descent in machine learning is so sensitive to data scaling.
}
{= Bukit setinggi $h=200-0.01x^2-0.02y^2$ (m). Kamu di $(50,-50)$. Ke mana arah tercuram, dan seberapa curam? Bagaimana kalau berjalan ke timur laut? ¦ A hill of height $h=200-0.01x^2-0.02y^2$ (m). You are at $(50,-50)$. Which way is steepest, and how steep? And if you walk north-east?
. $\nabla h=(-0.02x,-0.04y)=(-1,2)$: besarnya $2.24$, kemiringan $65.9°$. Bukan ke arah puncak! ¦ $\nabla h=(-0.02x,-0.04y)=(-1,2)$: size $2.24$, a slope of $65.9°$. Not towards the summit!
. Timur laut $\hat u=\frac{(1,1)}{\sqrt2}$: $D_{\hat u}h=\frac1{\sqrt2}=0.71$. ¦ North-east $\hat u=\frac{(1,1)}{\sqrt2}$: $D_{\hat u}h=\frac1{\sqrt2}=0.71$.
}
. Akibat praktis: normal permukaan $F(x,y,z)=c$ adalah $\nabla F$, tanpa harus menyelesaikan untuk $z$. ¦ A practical consequence: the normal to a surface $F(x,y,z)=c$ is $\nabla F$, without solving for $z$.
{= Bidang singgung elipsoida $x^2+2y^2+3z^2=20$ di $(3,2,1)$? ¦ The tangent plane to the ellipsoid $x^2+2y^2+3z^2=20$ at $(3,2,1)$?
. $\nabla F=(2x,4y,6z)=(6,8,6)$, jadi $3x+4y+3z=20$. Untuk bentuk kuadrat, konstantanya selalu sama dengan ruas kanan aslinya. ¦ $\nabla F=(2x,4y,6z)=(6,8,6)$, so $3x+4y+3z=20$. For a quadratic form the constant always equals the original right-hand side.
}
# Ganti koordinat ¦ Changing coordinates
. $f(x,y)$ dengan $x=r\cos\theta$, $y=r\sin\theta$: ¦ $f(x,y)$ with $x=r\cos\theta$, $y=r\sin\theta$:
= f_r=f_x\cos\theta+f_y\sin\theta,\qquad f_\theta=-rf_x\sin\theta+rf_y\cos\theta,\qquad|\nabla f|^2=f_r^2+\tfrac1{r^2}f_\theta^2
# Tantangan ¦ Challenges
{ (Euler) $f(tx,ty)=t^nf(x,y)$ untuk semua $t>0$. Buktikan $xf_x+yf_y=nf$, dan pakai untuk bidang singgung elipsoida tadi. ¦ (Euler) $f(tx,ty)=t^nf(x,y)$ for all $t>0$. Prove $xf_x+yf_y=nf$, and use it for the ellipsoid's tangent plane.
. Turunkan terhadap $t$ dengan aturan rantai, lalu $t=1$. $\blacksquare$ Untuk $F$ derajat 2: $\vec r_0\cdot\nabla F=2F=2c$, jadi bidang $\nabla F\cdot\vec r=\nabla F\cdot\vec r_0=2c$. ¦ Differentiate in $t$ by the chain rule, then set $t=1$. $\blacksquare$ For $F$ of degree 2: $\vec r_0\cdot\nabla F=2F=2c$, so the plane is $\nabla F\cdot\vec r=\nabla F\cdot\vec r_0=2c$.
}
{ Turunkan Laplacian polar: $f_{xx}+f_{yy}=f_{rr}+\frac1rf_r+\frac1{r^2}f_{\theta\theta}$. Cari semua solusi yang hanya bergantung pada $r$. ¦ Derive the polar Laplacian: $f_{xx}+f_{yy}=f_{rr}+\frac1rf_r+\frac1{r^2}f_{\theta\theta}$. Find every solution depending on $r$ alone.
. $f_{rr}=c^2f_{xx}+2csf_{xy}+s^2f_{yy}$ (dengan $c=\cos\theta,s=\sin\theta$). $f_{\theta\theta}=r^2(s^2f_{xx}-2csf_{xy}+c^2f_{yy})-r(cf_x+sf_y)$. Suku terakhir adalah $-rf_r$. Jumlahkan. $\blacksquare$ ¦ $f_{rr}=c^2f_{xx}+2csf_{xy}+s^2f_{yy}$ (with $c=\cos\theta,s=\sin\theta$). $f_{\theta\theta}=r^2(s^2f_{xx}-2csf_{xy}+c^2f_{yy})-r(cf_x+sf_y)$. The last term is $-rf_r$. Add. $\blacksquare$
. $(rf_r)_r=0$: $f=A\ln r+B$, potensial kabel koaksial. ¦ $(rf_r)_r=0$: $f=A\ln r+B$, the potential of a coaxial cable.
}
{ Penurunan gradien di $f=\frac12(x^2+Ky^2)$: $\vec r_{n+1}=\vec r_n-\eta\nabla f$. Untuk $\eta$ berapa ia konvergen, dan seberapa cepat paling baiknya? ¦ Gradient descent on $f=\frac12(x^2+Ky^2)$: $\vec r_{n+1}=\vec r_n-\eta\nabla f$. For which $\eta$ does it converge, and how fast at best?
. $x$ dikali $1-\eta$, $y$ dikali $1-K\eta$. Konvergen kalau $0<\eta<\frac2K$. Terbaik saat $1-\eta=K\eta-1$: $\eta=\frac2{K+1}$, faktornya $\frac{K-1}{K+1}$. ¦ $x$ is multiplied by $1-\eta$, $y$ by $1-K\eta$. It converges for $0<\eta<\frac2K$. Best when $1-\eta=K\eta-1$: $\eta=\frac2{K+1}$, a factor $\frac{K-1}{K+1}$.
. $K=100$: 0.98 tiap langkah, 115 langkah untuk satu angka desimal. Lembah yang sempit itu mahal. ¦ $K=100$: 0.98 per step, 115 steps per decimal digit. Narrow valleys are expensive.
}
? $f=x^2y$. $\nabla f$ di $(1,2)$? ¦ $f=x^2y$. $\nabla f$ at $(1,2)$?
+ $(4,1)$
- $(2,1)$
- $(4,4)$
- $(1,4)$
^ $(2xy,x^2)$.
? $|\nabla f|=5$. Turunan $f$ ke arah $60°$ dari gradien? ¦ $|\nabla f|=5$. The derivative at $60°$ from the gradient?
+ 2.5
- 5
- 4.33
- 0
^ $5\cos60°$.
? $f_x=3$, $f_y=-1$, kamu bergerak dengan $\vec v=(2,5)$. $\frac{df}{dt}$? ¦ $f_x=3$, $f_y=-1$, you move with $\vec v=(2,5)$. $\frac{df}{dt}$?
+ 1
- 11
- $\sqrt{10}$
- 2
^ $6-5$.
? Di peta kontur, garis yang rapat berarti? ¦ On a contour map, crowded lines mean?
+ $|\nabla f|$ besar ¦ $|\nabla f|$ is large
- Puncak ¦ A summit
- $f$ besar ¦ $f$ is large
- $\nabla f=0$
^ Naik banyak dalam jarak pendek. ¦ Much climb in a short distance.
? $\nabla$ dari $\frac1{|\vec r|}$? ¦ $\nabla$ of $\frac1{|\vec r|}$?
+ $-\frac{\vec r}{|\vec r|^3}$
- $\frac{\vec r}{|\vec r|^2}$
- $-\frac{1}{|\vec r|^2}$
- $\frac{\vec r}{|\vec r|^3}$
^ Medan Coulomb adalah minus gradien potensialnya. ¦ The Coulomb field is minus the gradient of its potential.
? Air mengalir di permukaan $z=h(x,y)$ ke arah? ¦ Water on a surface $z=h(x,y)$ flows along?
+ $-\nabla h$
- $\nabla h$
- Garis kontur ¦ The contour lines
- $(0,0)$ selalu ¦ Always $(0,0)$
^ Turun paling curam. ¦ Steepest descent.
`),

lesson('mv-lagrange', 'mv-turunan', 'Pengali Lagrange ¦ Lagrange multipliers', 'Terbaik dengan syarat. Di titik optimum, kontur fungsi dan kurva syaratnya bersinggungan. ¦ The best under a condition. At the optimum, the contour of the function touches the constraint curve.', String.raw`
. Kotak terbesar dari kardus terbatas, daya maksimum dengan arus terbatas, sinyal terbaik dengan energi tetap. Semuanya: maksimalkan $f$ dengan syarat $g=c$. ¦ The largest box from limited cardboard, the most power with limited current, the best signal with fixed energy. All of them: maximise $f$ subject to $g=c$.
& mv-lagrange Syarat $x+2y=8$ dan kontur $xy=c$. Naikkan $c$ sampai konturnya tepat menyentuh garisnya. ¦ The constraint $x+2y=8$ and the contour $xy=c$. Raise $c$ until the contour just touches the line.
# Syarat gradien sejajar ¦ Parallel gradients
{! Kalau $f$ punya ekstrem lokal di $g=c$ di titik dengan $\nabla g\ne0$, maka $\nabla f=\lambda\nabla g$ di sana. ¦ If $f$ has a local extremum on $g=c$ at a point with $\nabla g\ne0$, then $\nabla f=\lambda\nabla g$ there.
. **Asumsi:** $f$ dan $g$ punya turunan parsial kontinu. ¦ **Assumption:** $f$ and $g$ have continuous partial derivatives.
. Karena $\nabla g\ne0$, permukaan $g=c$ mulus di sana: setiap arah $\vec v\perp\nabla g$ adalah kecepatan suatu kurva $\vec r(t)$ di permukaan itu. $f(\vec r(t))$ punya ekstrem, jadi $\nabla f\cdot\vec v=0$. ¦ As $\nabla g\ne0$, the surface $g=c$ is smooth there: every direction $\vec v\perp\nabla g$ is the velocity of a curve $\vec r(t)$ on it. $f(\vec r(t))$ has an extremum, so $\nabla f\cdot\vec v=0$.
. $\nabla f$ tegak lurus **semua** yang tegak lurus $\nabla g$, jadi sejajar $\nabla g$. $\blacksquare$ ¦ $\nabla f$ is perpendicular to **everything** perpendicular to $\nabla g$, so it is parallel to $\nabla g$. $\blacksquare$
. **Batas berlakunya:** periksa sendiri titik dengan $\nabla g=0$. Minimum $x$ di $y^2=x^3$ ada di asal, tapi $\nabla f=(1,0)$ bukan kelipatan $\nabla g=(0,0)$. ¦ **Where it stops:** check points with $\nabla g=0$ yourself. The minimum of $x$ on $y^2=x^3$ is at the origin, but $\nabla f=(1,0)$ is no multiple of $\nabla g=(0,0)$.
}
{= Kotak tanpa tutup dari 12 m² bahan. Volume terbesarnya? ¦ An open box from 12 m² of material. The largest volume?
. $f=xyz$, $g=xy+2xz+2yz=12$. $yz=\lambda(y+2z)$, $xz=\lambda(x+2z)$, $xy=\lambda(2x+2y)$. Kalikan dengan $x,y,z$: ketiga ruas kiri sama, jadi $x=y=2z$. ¦ $f=xyz$, $g=xy+2xz+2yz=12$. $yz=\lambda(y+2z)$, $xz=\lambda(x+2z)$, $xy=\lambda(2x+2y)$. Multiply by $x,y,z$: the left sides agree, so $x=y=2z$.
. $12z^2=12$: $2\times2\times1$, volumenya 4 m³. ¦ $12z^2=12$: $2\times2\times1$, a volume of 4 m³.
}
# Arti λ ¦ The meaning of λ
{! Kalau $f^*(c)$ nilai optimum untuk syarat $g=c$, maka $\frac{df^*}{dc}=\lambda$. ¦ If $f^*(c)$ is the optimal value under $g=c$, then $\frac{df^*}{dc}=\lambda$.
. **Asumsi:** titik optimumnya $\vec r^*(c)$ berubah mulus dengan $c$. ¦ **Assumption:** the optimal point $\vec r^*(c)$ varies smoothly with $c$.
. $\frac{df^*}{dc}=\nabla f\cdot\frac{d\vec r^*}{dc}=\lambda\nabla g\cdot\frac{d\vec r^*}{dc}=\lambda\frac{d}{dc}g(\vec r^*(c))=\lambda$. $\blacksquare$ ¦ $\frac{df^*}{dc}=\nabla f\cdot\frac{d\vec r^*}{dc}=\lambda\nabla g\cdot\frac{d\vec r^*}{dc}=\lambda\frac{d}{dc}g(\vec r^*(c))=\lambda$. $\blacksquare$
. Jadi $\lambda$ adalah **harga** satu satuan syarat. Di kotak tadi $\lambda=\frac{yz}{y+2z}=\frac12$: tiap m² bahan tambahan menambah kira-kira 0.5 m³. ¦ So $\lambda$ is the **price** of one unit of the constraint. In the box $\lambda=\frac{yz}{y+2z}=\frac12$: each extra m² of material adds about 0.5 m³.
. **Batas berlakunya:** hanya untuk perubahan kecil, dan $\lambda$ berubah tanda kalau kamu menukar penulisan syaratnya. ¦ **Where it stops:** only for small changes, and $\lambda$ changes sign if you write the constraint the other way round.
}
{= Tiga pembangkit berbiaya $C_i=a_iP_i^2$ dengan $a=1,2,4$ harus menghasilkan total 70 MW. Pembagian termurahnya? ¦ Three generators with costs $C_i=a_iP_i^2$, $a=1,2,4$, must supply 70 MW. The cheapest split?
. $2a_iP_i=\lambda$: biaya marjinal harus sama. $P_i\propto\frac1{a_i}$: 40, 20, 10 MW, $\lambda=80$. Begitulah jaringan listrik sungguhan dijadwalkan, dan $\lambda$ jadi harga listriknya. ¦ $2a_iP_i=\lambda$: marginal costs must agree. $P_i\propto\frac1{a_i}$: 40, 20, 10 MW, $\lambda=80$. Real power grids are scheduled this way, and $\lambda$ becomes the price of electricity.
}
. Dua syarat: $\nabla f=\lambda\nabla g+\mu\nabla h$. Pertidaksamaan $g\le c$: entah syaratnya longgar ($\lambda=0$), entah ketat dengan $\lambda\ge0$ untuk maksimum. Itu inti syarat KKT. ¦ Two constraints: $\nabla f=\lambda\nabla g+\mu\nabla h$. An inequality $g\le c$: either it is slack ($\lambda=0$), or tight with $\lambda\ge0$ for a maximum. That is the core of the KKT conditions.
# Tantangan ¦ Challenges
{ Buktikan ketaksamaan rata-rata: $\sqrt[n]{x_1\cdots x_n}\le\frac{x_1+\dots+x_n}n$ untuk $x_i\ge0$. ¦ Prove the inequality of means: $\sqrt[n]{x_1\cdots x_n}\le\frac{x_1+\dots+x_n}n$ for $x_i\ge0$.
. Maksimalkan $P=x_1\cdots x_n$ di $\sum x_i=S$, $x_i\ge0$ (tertutup dan terbatas, jadi maksimumnya ada). Di tepi $P=0$. Di dalam $\frac P{x_i}=\lambda$, jadi semua sama: $P\le\left(\frac Sn\right)^n$. $\blacksquare$ ¦ Maximise $P=x_1\cdots x_n$ on $\sum x_i=S$, $x_i\ge0$ (closed and bounded, so a maximum exists). On the edge $P=0$. Inside $\frac P{x_i}=\lambda$, so all are equal: $P\le\left(\frac Sn\right)^n$. $\blacksquare$
}
{ Maksimalkan $\vec x^TA\vec x$ di $|\vec x|=1$ untuk $A$ simetris. Buktikan jawabannya nilai eigen terbesar. ¦ Maximise $\vec x^TA\vec x$ on $|\vec x|=1$ for symmetric $A$. Prove that the answer is the largest eigenvalue.
. $\nabla(\vec x^TA\vec x)=2A\vec x$, $\nabla(\vec x^T\vec x)=2\vec x$: $A\vec x=\lambda\vec x$. Nilainya $\vec x^TA\vec x=\lambda$. Bola satuan tertutup dan terbatas, jadi maksimumnya ada dan sama dengan $\lambda$ terbesar. $\blacksquare$ ¦ $\nabla(\vec x^TA\vec x)=2A\vec x$, $\nabla(\vec x^T\vec x)=2\vec x$: $A\vec x=\lambda\vec x$. The value is $\vec x^TA\vec x=\lambda$. The unit sphere is closed and bounded, so the maximum exists and is the largest $\lambda$. $\blacksquare$
. Sekaligus ini bukti bahwa matriks simetris selalu punya nilai eigen real. ¦ This also proves that a symmetric matrix always has a real eigenvalue.
}
{ Dari semua sebaran peluang $p_1..p_n$ dengan $\sum p_i=1$ dan rata-rata energi $\sum p_iE_i=U$, mana yang entropinya $-\sum p_i\ln p_i$ terbesar? ¦ Among all distributions $p_1..p_n$ with $\sum p_i=1$ and mean energy $\sum p_iE_i=U$, which has the largest entropy $-\sum p_i\ln p_i$?
. $-\ln p_i-1=\alpha+\beta E_i$, jadi $p_i\propto e^{-\beta E_i}$: sebaran Boltzmann. $\beta=\frac1{k_BT}$ hanyalah pengali Lagrange dari energi. Entropi cekung, jadi titik kritisnya maksimum global. $\blacksquare$ ¦ $-\ln p_i-1=\alpha+\beta E_i$, so $p_i\propto e^{-\beta E_i}$: the Boltzmann distribution. $\beta=\frac1{k_BT}$ is just the Lagrange multiplier of energy. Entropy is concave, so the critical point is the global maximum. $\blacksquare$
}
? Maksimum $x+y$ di $x^2+y^2=8$? ¦ The maximum of $x+y$ on $x^2+y^2=8$?
+ 4
- $2\sqrt2$
- 8
- $4\sqrt2$
^ $x=y=2$.
? Maksimum $xy$ dengan $x+2y=8$? ¦ The maximum of $xy$ with $x+2y=8$?
+ 8
- 16
- 7
- 10
^ $(4,2)$.
? $\lambda=0$ berarti? ¦ $\lambda=0$ means?
+ Syaratnya nggak mengikat ¦ The constraint does not bind
- Nggak ada solusi ¦ There is no solution
- $\nabla g=0$
- Titiknya maksimum ¦ The point is a maximum
^ Titik itu optimum juga tanpa syarat. ¦ It would be optimal without the constraint too.
? Kaleng bervolume tetap dengan luas terkecil punya? ¦ A can of fixed volume with the least surface has?
+ $h=2r$
- $h=r$
- $h=4r$
- $h=\frac r2$
^ Penampangnya persegi. ¦ Its cross-section is a square.
? $f$ optimum 50 dengan $\lambda=3$, dan $c$ naik dari 10 ke 10.2. $f$ baru kira-kira? ¦ The optimum is 50 with $\lambda=3$, and $c$ rises from 10 to 10.2. The new optimum is about?
+ 50.6
- 53
- 50.2
- 51
^ $3\cdot0.2$.
? Jarak terdekat titik asal ke $3x+4y=10$ lewat Lagrange: $(x,y)\propto$? ¦ The point of $3x+4y=10$ closest to the origin, by Lagrange: $(x,y)\propto$?
+ $(3,4)$
- $(4,3)$
- $(4,-3)$
- $(1,1)$
^ $2(x,y)=\lambda(3,4)$.
`),
];
