// Multivariable calculus 1–7: vectors, planes, curves, partial derivatives, extrema, gradient, Lagrange. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const MULTI_SPACE = [
lesson('mv-vektor', 'mv-vektor', 'Vektor, dot, dan cross ¦ Vectors, dot and cross', 'Bab ini menjelaskan apa itu vektor di ruang, lalu dua cara mengalikan dua vektor: hasil kali titik, yang mengukur panjang dan sudut, dan hasil kali silang, yang mengukur luas dan arah tegak lurus. ¦ This chapter explains what a vector in space is, and then two ways of multiplying two vectors: the dot product, which measures lengths and angles, and the cross product, which measures areas and perpendicular directions.', String.raw`
. Untuk menyebut suhu sebuah ruangan satu bilangan cukup. Untuk menyebut angin tidak: kita harus mengatakan seberapa kencang **dan** ke mana. Gaya, kecepatan dan medan listrik juga begitu. Besaran seperti ini disebut vektor. ¦ To state the temperature of a room one number is enough. To state the wind it is not: we must say how strong **and** in which direction. Force, velocity and electric field are the same. Such quantities are called vectors.
: Vektor ¦ Vector :: besaran dengan panjang dan arah, digambar sebagai anak panah. Di ruang ia ditulis dengan tiga bilangan, $\vec a=(a_1,a_2,a_3)$, yaitu seberapa jauh ia berjalan ke arah $x$, $y$ dan $z$. Ketiga bilangan itu disebut **komponen**. ¦ a quantity with a length and a direction, drawn as an arrow. In space it is written with three numbers, $\vec a=(a_1,a_2,a_3)$, which say how far it goes in the $x$, $y$ and $z$ directions. Those three numbers are called its **components**.
. Dua vektor dijumlahkan komponen demi komponen: berjalan menurut $\vec a$, lalu menurut $\vec b$. Mengalikan dengan bilangan $t$ mengalikan semua komponennya, jadi panjangnya berubah dan arahnya tidak (kalau $t>0$). Panjang $\vec a$ ditulis $|\vec a|$, dan menurut teorema Pythagoras sama dengan $\sqrt{a_1^2+a_2^2+a_3^2}$. ¦ Two vectors are added component by component: walk along $\vec a$, then along $\vec b$. Multiplying by a number $t$ multiplies all components, so the length changes and the direction does not (if $t>0$). The length of $\vec a$ is written $|\vec a|$, and by Pythagoras’ theorem equals $\sqrt{a_1^2+a_2^2+a_3^2}$.
. Vektor dengan panjang 1 disebut **vektor satuan** dan ditulis dengan topi. $\hat i=(1,0,0)$, $\hat j=(0,1,0)$ dan $\hat k=(0,0,1)$ menunjuk ke arah ketiga sumbunya, jadi $\vec a=a_1\hat i+a_2\hat j+a_3\hat k$. ¦ A vector of length 1 is called a **unit vector** and written with a hat. $\hat i=(1,0,0)$, $\hat j=(0,1,0)$ and $\hat k=(0,0,1)$ point along the three axes, so $\vec a=a_1\hat i+a_2\hat j+a_3\hat k$.
# Hasil kali titik: panjang dan sudut ¦ The dot product: lengths and angles
. Pertanyaan yang pertama: seberapa searah dua vektor? Kalau kita menarik kereta dengan tali yang miring, hanya bagian gaya yang searah dengan rel yang membantu. Hasil kali berikut mengukur hal itu. ¦ The first question: how aligned are two vectors? If we pull a cart with a slanted rope, only the part of the force along the rails helps. The following product measures that.
: Hasil kali titik (dot) ¦ Dot product :: $\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3$. Hasilnya sebuah **bilangan**, bukan vektor. Khususnya $\vec a\cdot\vec a=|\vec a|^2$. ¦ $\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3$. The result is a **number**, not a vector. In particular $\vec a\cdot\vec a=|\vec a|^2$.
{! $\vec a\cdot\vec b=|\vec a|\,|\vec b|\cos\theta$, dengan $\theta$ sudut di antara kedua vektor. ¦ $\vec a\cdot\vec b=|\vec a|\,|\vec b|\cos\theta$, with $\theta$ the angle between the two vectors.
. **Asumsi:** ketiga sumbunya saling tegak lurus dengan satuan yang sama, dan kedua vektor bukan nol. ¦ **Assumption:** the three axes are perpendicular with equal units, and neither vector is zero.
. **Langkah 1: aturan kosinus.** Gambar $\vec a$ dan $\vec b$ dari satu titik. Sisi ketiga segitiganya adalah $\vec a-\vec b$, dan aturan kosinus mengatakan ¦ **Step 1: the cosine rule.** Draw $\vec a$ and $\vec b$ from one point. The third side of the triangle is $\vec a-\vec b$, and the cosine rule says
= |\vec a-\vec b|^2=|\vec a|^2+|\vec b|^2-2|\vec a|\,|\vec b|\cos\theta
. **Langkah 2: hitung dengan komponen.** $|\vec a-\vec b|^2=\sum(a_i-b_i)^2=|\vec a|^2+|\vec b|^2-2\sum a_ib_i$. Lambang $\sum$ menjumlahkan ketiga komponennya. ¦ **Step 2: compute with components.** $|\vec a-\vec b|^2=\sum(a_i-b_i)^2=|\vec a|^2+|\vec b|^2-2\sum a_ib_i$. The symbol $\sum$ adds the three components.
. **Langkah 3: bandingkan.** Kedua ruas kanan sama, jadi $\sum a_ib_i=|\vec a|\,|\vec b|\cos\theta$. $\blacksquare$ ¦ **Step 3: compare.** The two right sides are equal, so $\sum a_ib_i=|\vec a|\,|\vec b|\cos\theta$. $\blacksquare$
. **Artinya.** Sudut antara dua vektor bisa dihitung dari komponennya tanpa menggambar. Dua vektor tegak lurus tepat kalau $\vec a\cdot\vec b=0$. ¦ **What it means.** The angle between two vectors can be computed from their components without a drawing. Two vectors are perpendicular exactly when $\vec a\cdot\vec b=0$.
. **Batas berlakunya:** kalau sumbunya miring, rumus $\sum a_ib_i$ salah. Di ruang dengan lebih dari tiga dimensi sudut tidak bisa digambar, dan rumus ini dipakai sebagai **definisi** sudut. ¦ **Where it stops:** if the axes are slanted, the formula $\sum a_ib_i$ is wrong. In spaces of more than three dimensions an angle cannot be drawn, and this formula is used as the **definition** of the angle.
}
: Proyeksi ¦ Projection :: bagian dari $\vec a$ yang searah dengan $\vec b$. Panjangnya $|\vec a|\cos\theta=\frac{\vec a\cdot\vec b}{|\vec b|}$, dan negatif kalau arahnya berlawanan. ¦ the part of $\vec a$ in the direction of $\vec b$. Its length is $|\vec a|\cos\theta=\frac{\vec a\cdot\vec b}{|\vec b|}$, negative if the direction is opposite.
{= (a) Berapa sudut antara diagonal ruang sebuah kubus dan salah satu rusuknya? (b) Berapa sudut antara dua diagonal ruang? ¦ (a) What is the angle between a space diagonal of a cube and one of its edges? (b) What is the angle between two space diagonals?
. **(a)** Ambil kubus dengan rusuk 1. Diagonalnya $(1,1,1)$ dengan panjang $\sqrt3$, dan sebuah rusuk $(1,0,0)$. Hasil kali titiknya 1, jadi $\cos\theta=\frac1{\sqrt3}$ dan $\theta=54.7°$. ¦ **(a)** Take a cube with edge 1. Its diagonal is $(1,1,1)$ with length $\sqrt3$, and an edge is $(1,0,0)$. The dot product is 1, so $\cos\theta=\frac1{\sqrt3}$ and $\theta=54.7°$.
. **(b)** Diagonal yang lain searah dengan $(1,1,-1)$. Hasil kali titiknya $1+1-1=1$, jadi $\cos\theta=\frac1{\sqrt3\sqrt3}=\frac13$ dan $\theta=70.5°$. ¦ **(b)** Another diagonal has the direction $(1,1,-1)$. The dot product is $1+1-1=1$, so $\cos\theta=\frac1{\sqrt3\sqrt3}=\frac13$ and $\theta=70.5°$.
. **Artinya.** $180°-70.5°=109.5°$ adalah sudut di antara ikatan-ikatan molekul metana. Keempat atom hidrogennya terletak di sudut-sudut sebuah kubus, berselang-seling. ¦ **What it means.** $180°-70.5°=109.5°$ is the angle between the bonds of a methane molecule. Its four hydrogen atoms sit on alternate corners of a cube.
}
# Hasil kali silang: luas dan arah tegak ¦ The cross product: area and the perpendicular
. Pertanyaan yang kedua: seberapa luas jajar genjang yang dibentuk dua vektor, dan ke mana ia menghadap? Jawabannya sebuah vektor lagi: panjangnya adalah luas itu, dan arahnya tegak lurus pada jajar genjangnya. ¦ The second question: how large is the parallelogram spanned by two vectors, and which way does it face? The answer is another vector: its length is that area, and its direction is perpendicular to the parallelogram.
: Hasil kali silang (cross) ¦ Cross product :: $\vec a\times\vec b=(a_2b_3-a_3b_2,\ a_3b_1-a_1b_3,\ a_1b_2-a_2b_1)$. Setiap komponen memakai dua komponen yang **lain**, dalam urutan berputar 1, 2, 3, 1, 2. ¦ $\vec a\times\vec b=(a_2b_3-a_3b_2,\ a_3b_1-a_1b_3,\ a_1b_2-a_2b_1)$. Each component uses the two **other** components, in the cyclic order 1, 2, 3, 1, 2.
{! $\vec a\times\vec b$ tegak lurus pada $\vec a$ dan pada $\vec b$, dan panjangnya $|\vec a|\,|\vec b|\sin\theta$, yaitu luas jajar genjang yang dibentuk keduanya. ¦ $\vec a\times\vec b$ is perpendicular to $\vec a$ and to $\vec b$, and its length is $|\vec a|\,|\vec b|\sin\theta$, the area of the parallelogram they span.
. **Asumsi:** ruang berdimensi tiga dengan sumbu yang saling tegak lurus. ¦ **Assumption:** a three-dimensional space with perpendicular axes.
. **Langkah 1: tegak lurus.** Hitung hasil kali titik dengan $\vec a$. Keenam sukunya saling menghapus dua-dua: ¦ **Step 1: perpendicular.** Compute the dot product with $\vec a$. Its six terms cancel in pairs:
= a_1(a_2b_3-a_3b_2)+a_2(a_3b_1-a_1b_3)+a_3(a_1b_2-a_2b_1)=0
. Untuk $\vec b$ perhitungannya sama. ¦ For $\vec b$ the computation is the same.
. **Langkah 2: panjangnya.** Kuadratkan ketiga komponennya dan jabarkan. Hasilnya bisa disusun menjadi (identitas Lagrange) ¦ **Step 2: the length.** Square the three components and expand. The result can be arranged into (Lagrange’s identity)
= |\vec a\times\vec b|^2=|\vec a|^2|\vec b|^2-(\vec a\cdot\vec b)^2=|\vec a|^2|\vec b|^2\left(1-\cos^2\theta\right)
. **Langkah 3: luasnya.** Jadi panjangnya $|\vec a|\,|\vec b|\sin\theta$. Jajar genjang dengan alas $|\vec a|$ punya tinggi $|\vec b|\sin\theta$. $\blacksquare$ ¦ **Step 3: the area.** So the length is $|\vec a|\,|\vec b|\sin\theta$. A parallelogram with the base $|\vec a|$ has the height $|\vec b|\sin\theta$. $\blacksquare$
. **Arahnya.** Ada dua arah yang tegak lurus. **Aturan tangan kanan** memilih satu: kalau jari-jari tangan kanan menutup dari $\vec a$ ke $\vec b$, ibu jarinya menunjuk ke arah $\vec a\times\vec b$. Contohnya $\hat i\times\hat j=\hat k$. ¦ **Its direction.** There are two perpendicular directions. The **right-hand rule** picks one: if the fingers of the right hand curl from $\vec a$ to $\vec b$, the thumb points along $\vec a\times\vec b$. For example $\hat i\times\hat j=\hat k$.
. **Batas berlakunya:** urutannya penting, karena $\vec b\times\vec a=-\vec a\times\vec b$. Letak kurungnya juga: $\hat i\times(\hat i\times\hat j)=-\hat j$, tetapi $(\hat i\times\hat i)\times\hat j=0$. Operasi ini juga hanya ada di ruang berdimensi tiga (dan tujuh). ¦ **Where it stops:** the order matters, because $\vec b\times\vec a=-\vec a\times\vec b$. So do the brackets: $\hat i\times(\hat i\times\hat j)=-\hat j$, but $(\hat i\times\hat i)\times\hat j=0$. The operation also exists only in spaces of three (and seven) dimensions.
}
. Dari kedua hasil kali itu kita bisa membuat volume. Tiga vektor membentuk sebuah balok miring. Luas alasnya $|\vec b\times\vec c|$, dan tingginya proyeksi $\vec a$ ke arah yang tegak lurus pada alas itu. ¦ From the two products we can make a volume. Three vectors span a slanted box. The area of its base is $|\vec b\times\vec c|$, and its height the projection of $\vec a$ on the direction perpendicular to that base.
: Determinan ¦ Determinant :: bilangan $\det(\vec a,\vec b,\vec c)=\vec a\cdot(\vec b\times\vec c)$. Besarnya adalah volume balok miring yang dibentuk ketiga vektor. Ia nol tepat kalau ketiganya terletak di satu bidang. ¦ the number $\det(\vec a,\vec b,\vec c)=\vec a\cdot(\vec b\times\vec c)$. Its size is the volume of the slanted box spanned by the three vectors. It is zero exactly when all three lie in one plane.
{= Sebuah bidang melewati tiga titik $(1,0,0)$, $(0,2,0)$ dan $(0,0,3)$. Seberapa jauh titik $(1,1,1)$ dari bidang itu? ¦ A plane passes through the three points $(1,0,0)$, $(0,2,0)$ and $(0,0,3)$. How far is the point $(1,1,1)$ from that plane?
. **Arah yang tegak lurus.** Dua vektor di dalam bidang, mulai dari titik pertama, adalah $(-1,2,0)$ dan $(-1,0,3)$. Hasil kali silangnya $\vec n=(6,3,2)$, dengan panjang $\sqrt{36+9+4}=7$. ¦ **The perpendicular direction.** Two vectors in the plane, starting at the first point, are $(-1,2,0)$ and $(-1,0,3)$. Their cross product is $\vec n=(6,3,2)$, with length $\sqrt{36+9+4}=7$.
. **Jaraknya.** Ambil vektor dari titik pertama ke $(1,1,1)$, yaitu $(0,1,1)$, dan proyeksikan ke $\vec n$: ¦ **The distance.** Take the vector from the first point to $(1,1,1)$, which is $(0,1,1)$, and project it on $\vec n$:
= \frac{(0,1,1)\cdot(6,3,2)}7=\frac57
. **Bonusnya.** Luas segitiga di antara ketiga titik adalah separuh jajar genjangnya, $\frac72$. ¦ **A bonus.** The area of the triangle between the three points is half of the parallelogram, $\frac72$.
}
# Ringkasan ¦ Summary
| Lambang ¦ Symbol | Rumus ¦ Formula | Artinya ¦ Meaning |
| $\lvert\vec a\rvert$ | $\sqrt{a_1^2+a_2^2+a_3^2}$ | Panjang ¦ Length |
| $\vec a\cdot\vec b$ | $\sum a_ib_i=\lvert\vec a\rvert\lvert\vec b\rvert\cos\theta$ | Bilangan; nol kalau tegak lurus ¦ A number; zero if perpendicular |
| $\vec a\times\vec b$ | $(a_2b_3-a_3b_2,\dots)$ | Vektor yang tegak lurus; panjangnya luas jajar genjang ¦ A perpendicular vector; its length is the area of the parallelogram |
| $\vec a\cdot(\vec b\times\vec c)$ | $\det(\vec a,\vec b,\vec c)$ | Volume balok miring; nol kalau sebidang ¦ Volume of the slanted box; zero if in one plane |
# Tantangan ¦ Challenges
{ **Dua kali silang.** Buktikan bahwa $\vec a\times(\vec b\times\vec c)=\vec b(\vec a\cdot\vec c)-\vec c(\vec a\cdot\vec b)$. Pakai rumus itu untuk menyederhanakan $\vec\omega\times(\vec\omega\times\vec r)$. ¦ **A double cross.** Prove that $\vec a\times(\vec b\times\vec c)=\vec b(\vec a\cdot\vec c)-\vec c(\vec a\cdot\vec b)$. Use the formula to simplify $\vec\omega\times(\vec\omega\times\vec r)$.
. **Langkah 1: cukup vektor satuan.** Kedua ruas linear di setiap vektornya, jadi cukup memeriksa $\vec b$ dan $\vec c$ di antara $\hat i,\hat j,\hat k$. Kalau $\vec b=\vec c$, kedua ruasnya nol. ¦ **Step 1: unit vectors are enough.** Both sides are linear in each vector, so it is enough to check $\vec b$ and $\vec c$ among $\hat i,\hat j,\hat k$. If $\vec b=\vec c$, both sides are zero.
. **Langkah 2: satu kasus.** Untuk $\vec b=\hat i$ dan $\vec c=\hat j$ ruas kirinya $\vec a\times\hat k=(a_2,-a_1,0)$. Ruas kanannya $\hat i\,a_2-\hat j\,a_1$, vektor yang sama. Kasus yang lain didapat dengan memutar nama sumbunya, atau menukar $\vec b$ dan $\vec c$. $\blacksquare$ ¦ **Step 2: one case.** For $\vec b=\hat i$ and $\vec c=\hat j$ the left side is $\vec a\times\hat k=(a_2,-a_1,0)$. The right side is $\hat i\,a_2-\hat j\,a_1$, the same vector. The other cases follow by rotating the names of the axes, or swapping $\vec b$ and $\vec c$. $\blacksquare$
. **Pemakaiannya.** $\vec\omega\times(\vec\omega\times\vec r)=\vec\omega(\vec\omega\cdot\vec r)-\omega^2\vec r=-\omega^2\vec r_\perp$, dengan $\vec r_\perp$ bagian $\vec r$ yang tegak lurus pada $\vec\omega$. Ini percepatan sentripetal benda yang berputar dengan kecepatan sudut $\vec\omega$. ¦ **Using it.** $\vec\omega\times(\vec\omega\times\vec r)=\vec\omega(\vec\omega\cdot\vec r)-\omega^2\vec r=-\omega^2\vec r_\perp$, with $\vec r_\perp$ the part of $\vec r$ perpendicular to $\vec\omega$. This is the centripetal acceleration of a body rotating with the angular velocity $\vec\omega$.
}
{ **Pythagoras di ruang.** Sebuah tetrahedron (limas segitiga) punya tiga muka yang saling tegak lurus, dengan luas $A$, $B$ dan $C$. Buktikan bahwa luas $D$ dari muka keempat memenuhi $D^2=A^2+B^2+C^2$. ¦ **Pythagoras in space.** A tetrahedron (a triangular pyramid) has three mutually perpendicular faces, with the areas $A$, $B$ and $C$. Prove that the area $D$ of the fourth face satisfies $D^2=A^2+B^2+C^2$.
. **Letakkan di sumbu.** Titik sudut muka keempat adalah $(a,0,0)$, $(0,b,0)$ dan $(0,0,c)$. Ketiga muka yang tegak lurus punya luas $\frac{bc}2$, $\frac{ac}2$ dan $\frac{ab}2$. ¦ **Place it on the axes.** The corners of the fourth face are $(a,0,0)$, $(0,b,0)$ and $(0,0,c)$. The three perpendicular faces have the areas $\frac{bc}2$, $\frac{ac}2$ and $\frac{ab}2$.
. **Muka keempat.** Vektor luasnya $\frac12(-a,b,0)\times(-a,0,c)=\frac12(bc,ac,ab)$. Komponennya tepat ketiga luas itu, jadi kuadrat panjangnya jumlah kuadratnya. $\blacksquare$ ¦ **The fourth face.** Its area vector is $\frac12(-a,b,0)\times(-a,0,c)=\frac12(bc,ac,ab)$. Its components are exactly those three areas, so its squared length is the sum of their squares. $\blacksquare$
}
{ **Dua garis yang tidak bertemu.** Garis pertama terdiri dari titik $(t,0,0)$, dan garis kedua dari titik $(0,s,s+2)$, untuk semua bilangan $t$ dan $s$. Berapa jarak terpendek di antara keduanya? Cari juga rumus umumnya. ¦ **Two lines that never meet.** The first line consists of the points $(t,0,0)$, and the second of the points $(0,s,s+2)$, for all numbers $t$ and $s$. What is the shortest distance between them? Find the general formula as well.
. **Arah yang tegak lurus pada keduanya.** $\vec n=(1,0,0)\times(0,1,1)=(0,-1,1)$, dengan panjang $\sqrt2$. ¦ **The direction perpendicular to both.** $\vec n=(1,0,0)\times(0,1,1)=(0,-1,1)$, with length $\sqrt2$.
. **Proyeksikan.** Ambil penghubung mana pun, misalnya dari $(0,0,0)$ ke $(0,0,2)$. Bergerak di sepanjang salah satu garis tidak mengubah proyeksinya ke $\vec n$. Jaraknya $\frac{(0,0,2)\cdot\vec n}{\sqrt2}=\sqrt2$. ¦ **Project.** Take any connecting vector, for example from $(0,0,0)$ to $(0,0,2)$. Moving along either line does not change its projection on $\vec n$. The distance is $\frac{(0,0,2)\cdot\vec n}{\sqrt2}=\sqrt2$.
. **Umumnya**, untuk garis lewat $\vec p$ dengan arah $\vec u$ dan garis lewat $\vec q$ dengan arah $\vec v$: ¦ **In general**, for a line through $\vec p$ with direction $\vec u$ and a line through $\vec q$ with direction $\vec v$:
= d=\frac{|(\vec p-\vec q)\cdot(\vec u\times\vec v)|}{|\vec u\times\vec v|}
. Itu volume sebuah balok miring dibagi luas alasnya, jadi tingginya. ¦ That is the volume of a slanted box divided by the area of its base, so its height.
}
? Berapa $(1,2,2)\cdot(2,-1,2)$, dan berapa sudut di antara kedua vektor? ¦ What is $(1,2,2)\cdot(2,-1,2)$, and what is the angle between the two vectors?
+ 4, dengan sudut $63.6°$ ¦ 4, with the angle $63.6°$
- 4, dengan sudut $26.4°$ ¦ 4, with the angle $26.4°$
- 6, dengan sudut $48.2°$ ¦ 6, with the angle $48.2°$
- 0, dengan sudut $90°$ ¦ 0, with the angle $90°$
^ $2-2+4=4$. Kedua vektor punya panjang 3, jadi $\cos\theta=\frac49$. ¦ $2-2+4=4$. Both vectors have length 3, so $\cos\theta=\frac49$.
? Untuk dua vektor yang bukan nol berlaku $|\vec a+\vec b|=|\vec a-\vec b|$. Apa artinya? ¦ For two nonzero vectors $|\vec a+\vec b|=|\vec a-\vec b|$. What does this mean?
+ Kedua vektor saling tegak lurus ¦ The two vectors are perpendicular
- Kedua vektor sejajar ¦ The two vectors are parallel
- Kedua vektor sama panjang ¦ The two vectors have the same length
- Kedua vektor sama ¦ The two vectors are equal
^ Selisih kuadrat kedua panjang itu $4\,\vec a\cdot\vec b$, jadi hasil kali titiknya nol. Secara geometris: jajar genjang dengan dua diagonal yang sama panjang adalah persegi panjang. ¦ The squares of those lengths differ by $4\,\vec a\cdot\vec b$, so the dot product is zero. Geometrically: a parallelogram with two equal diagonals is a rectangle.
? Berapa luas segitiga dengan titik sudut $(0,0,0)$, $(1,2,0)$ dan $(0,1,2)$? ¦ What is the area of the triangle with corners $(0,0,0)$, $(1,2,0)$ and $(0,1,2)$?
+ $\frac{\sqrt{21}}2$
- $\sqrt{21}$
- $\frac52$
- 2
^ Hasil kali silang kedua sisinya $(4,-2,1)$, dengan panjang $\sqrt{21}$. Luas segitiganya separuh dari jajar genjangnya. ¦ The cross product of the two sides is $(4,-2,1)$, with length $\sqrt{21}$. The area of the triangle is half of the parallelogram.
? Kapan tiga vektor yang bukan nol terletak di satu bidang? ¦ When do three nonzero vectors lie in one plane?
+ Kalau $\vec a\cdot(\vec b\times\vec c)=0$ ¦ If $\vec a\cdot(\vec b\times\vec c)=0$
- Kalau $\vec a\cdot\vec b=\vec b\cdot\vec c$ ¦ If $\vec a\cdot\vec b=\vec b\cdot\vec c$
- Kalau $\vec a\times\vec b=\vec c$ ¦ If $\vec a\times\vec b=\vec c$
- Kalau $\vec a+\vec b+\vec c\ne0$ ¦ If $\vec a+\vec b+\vec c\ne0$
^ Bilangan itu adalah volume balok miring di antara ketiganya. Balok yang gepeng punya volume nol. ¦ That number is the volume of the slanted box between them. A flat box has zero volume.
? Berapa $\hat j\times\hat i$? ¦ What is $\hat j\times\hat i$?
+ $-\hat k$
- $\hat k$
- 0
- 1
^ $\hat i\times\hat j=\hat k$ menurut aturan tangan kanan, dan menukar urutannya membalik tandanya. ¦ $\hat i\times\hat j=\hat k$ by the right-hand rule, and swapping the order reverses the sign.
? Untuk satu vektor $\vec a\ne0$ berlaku $\vec a\cdot\vec b=\vec a\cdot\vec c$. Apa yang bisa disimpulkan? ¦ For one vector $\vec a\ne0$ we have $\vec a\cdot\vec b=\vec a\cdot\vec c$. What can be concluded?
+ $\vec b-\vec c$ tegak lurus pada $\vec a$ ¦ $\vec b-\vec c$ is perpendicular to $\vec a$
- $\vec b$ sama dengan $\vec c$ ¦ $\vec b$ equals $\vec c$
- $\vec b$ sejajar dengan $\vec c$ ¦ $\vec b$ is parallel to $\vec c$
- $\vec b$ dan $\vec c$ sama panjang ¦ $\vec b$ and $\vec c$ have the same length
^ $\vec a\cdot(\vec b-\vec c)=0$. Sebuah vektor tidak boleh "dicoret" dari kedua ruas seperti sebuah bilangan. ¦ $\vec a\cdot(\vec b-\vec c)=0$. A vector may not be "cancelled" from both sides like a number.
`),

lesson('mv-bidang', 'mv-vektor', 'Garis, bidang, dan sistem 3 × 3 ¦ Lines, planes and 3 × 3 systems', 'Bab ini menjelaskan cara menulis garis dan bidang di ruang dengan vektor, cara menghitung jarak dan perpotongannya, dan apa arti geometris dari tiga persamaan dengan tiga bilangan yang tidak diketahui. ¦ This chapter explains how to write lines and planes in space with vectors, how to compute their distances and intersections, and what three equations with three unknowns mean geometrically.', String.raw`
. Di sekolah kita menyelesaikan persamaan seperti $x+y+z=2$ bersama dua persamaan lain, dengan menghapus satu huruf setiap kali. Bab ini menunjukkan apa yang sebenarnya terjadi: setiap persamaan adalah sebuah bidang di ruang, dan penyelesaiannya adalah titik tempat ketiga bidang bertemu. Gambar itu menjelaskan mengapa kadang ada satu jawaban, kadang banyak, dan kadang tidak ada. ¦ At school we solve an equation like $x+y+z=2$ together with two others by eliminating one letter at a time. This chapter shows what really happens: each equation is a plane in space, and the solution is the point where the three planes meet. That picture explains why there is sometimes one answer, sometimes many, and sometimes none.
# Garis dan bidang ¦ Lines and planes
. Sebuah titik di ruang kita sebut dengan vektor $\vec r=(x,y,z)$ dari titik asal ke titik itu. Untuk menentukan sebuah **garis** kita membutuhkan satu titik $\vec r_0$ di garis itu dan satu arah $\vec v$. Semua titik yang lain dicapai dengan berjalan searah $\vec v$ sejauh $t$ kali. ¦ We name a point in space by the vector $\vec r=(x,y,z)$ from the origin to that point. To fix a **line** we need one point $\vec r_0$ on it and one direction $\vec v$. All other points are reached by walking along $\vec v$, $t$ times.
= \vec r=\vec r_0+t\,\vec v
. Sebuah **bidang** punya tak hingga banyaknya arah di dalamnya, tetapi hanya satu arah yang tegak lurus padanya. Jadi lebih mudah menentukannya dengan arah yang tegak lurus itu. ¦ A **plane** has infinitely many directions within it, but only one direction perpendicular to it. So it is easier to fix it by that perpendicular direction.
: Vektor normal ¦ Normal vector :: vektor $\vec n$ yang tegak lurus pada sebuah bidang. Sebuah titik $\vec r$ terletak di bidang yang melewati $\vec r_0$ tepat kalau $\vec r-\vec r_0$ tegak lurus pada $\vec n$, jadi kalau $\vec n\cdot(\vec r-\vec r_0)=0$. ¦ a vector $\vec n$ perpendicular to a plane. A point $\vec r$ lies in the plane through $\vec r_0$ exactly when $\vec r-\vec r_0$ is perpendicular to $\vec n$, so when $\vec n\cdot(\vec r-\vec r_0)=0$.
. Dengan $\vec n=(a,b,c)$ dan $d=\vec n\cdot\vec r_0$ ini menjadi $ax+by+cz=d$. Koefisien di depan $x$, $y$ dan $z$ langsung memberi vektor normalnya. [Hasil kali titik dan silang](#/math/lessons/mv-vektor) dari bab yang lalu sekarang menjadi alat kita. ¦ With $\vec n=(a,b,c)$ and $d=\vec n\cdot\vec r_0$ this becomes $ax+by+cz=d$. The coefficients of $x$, $y$ and $z$ give the normal vector at once. The [dot and cross products](#/math/lessons/mv-vektor) of the previous chapter now become our tools.
{! Jarak dari titik $\vec p$ ke bidang $\vec n\cdot\vec r=d$ adalah $\frac{|\vec n\cdot\vec p-d|}{|\vec n|}$. ¦ The distance from the point $\vec p$ to the plane $\vec n\cdot\vec r=d$ is $\frac{|\vec n\cdot\vec p-d|}{|\vec n|}$.
. **Asumsi:** $\vec n\ne0$. "Jarak" berarti jarak ke titik bidang yang **terdekat**. ¦ **Assumption:** $\vec n\ne0$. "Distance" means the distance to the **nearest** point of the plane.
. **Langkah 1: bandingkan dengan titik mana pun.** Ambil titik $\vec q$ di bidang, jadi $\vec n\cdot\vec q=d$. Maka $\vec n\cdot(\vec p-\vec q)=\vec n\cdot\vec p-d$, bilangan yang sama untuk semua $\vec q$. ¦ **Step 1: compare with any point.** Take a point $\vec q$ in the plane, so $\vec n\cdot\vec q=d$. Then $\vec n\cdot(\vec p-\vec q)=\vec n\cdot\vec p-d$, the same number for all $\vec q$.
. **Langkah 2: batasi.** Hasil kali titik adalah $|\vec n|\,|\vec p-\vec q|\cos\theta$, jadi besarnya paling banyak $|\vec n|\,|\vec p-\vec q|$. Maka $|\vec p-\vec q|\ge\frac{|\vec n\cdot\vec p-d|}{|\vec n|}$. ¦ **Step 2: bound.** The dot product is $|\vec n|\,|\vec p-\vec q|\cos\theta$, so its size is at most $|\vec n|\,|\vec p-\vec q|$. Hence $|\vec p-\vec q|\ge\frac{|\vec n\cdot\vec p-d|}{|\vec n|}$.
. **Langkah 3: batas itu tercapai.** Tanda sama dengan berlaku kalau $\vec p-\vec q$ sejajar dengan $\vec n$, yaitu kalau kita berjalan tegak lurus dari $\vec p$ ke bidang. Titik seperti itu selalu ada. $\blacksquare$ ¦ **Step 3: that bound is reached.** Equality holds if $\vec p-\vec q$ is parallel to $\vec n$, that is, if we walk perpendicularly from $\vec p$ to the plane. Such a point always exists. $\blacksquare$
. **Artinya.** Tanpa nilai mutlaknya, tanda dari $\vec n\cdot\vec p-d$ memberi tahu di sisi mana dari bidang titik itu berada. Banyak metode klasifikasi di pembelajaran mesin memakai tanda ini. ¦ **What it means.** Without the absolute value, the sign of $\vec n\cdot\vec p-d$ tells on which side of the plane the point lies. Many classification methods in machine learning use this sign.
. **Batas berlakunya:** rumus ini berlaku untuk sebuah bidang yang tak terbatas. Untuk sepotong bidang, misalnya sebuah segitiga, titik kaki garis tegak lurusnya bisa jatuh di luar potongan itu, dan titik terdekatnya ada di tepi. ¦ **Where it stops:** this formula is for an unlimited plane. For a piece of a plane, such as a triangle, the foot of the perpendicular may fall outside that piece, and then the nearest point is on its edge.
}
{= Bidang $x+y+z=3$ dan $x-y+2z=2$ berpotongan. Cari garis potongnya, dan sudut di antara kedua bidang. ¦ The planes $x+y+z=3$ and $x-y+2z=2$ intersect. Find their line of intersection, and the angle between the planes.
. **Arah garisnya.** Garis itu terletak di kedua bidang, jadi ia tegak lurus pada kedua normal. Arahnya $(1,1,1)\times(1,-1,2)=(3,-1,-2)$. ¦ **The direction of the line.** The line lies in both planes, so it is perpendicular to both normals. Its direction is $(1,1,1)\times(1,-1,2)=(3,-1,-2)$.
. **Satu titiknya.** Pilih $z=1$. Yang tersisa $x+y=2$ dan $x-y=0$, jadi $x=y=1$. Garisnya $(1,1,1)+t\,(3,-1,-2)$. ¦ **A point on it.** Choose $z=1$. What remains is $x+y=2$ and $x-y=0$, so $x=y=1$. The line is $(1,1,1)+t\,(3,-1,-2)$.
. **Sudutnya.** Sudut antara dua bidang sama dengan sudut antara kedua normalnya: $\cos\theta=\frac{1-1+2}{\sqrt3\sqrt6}=0.471$, jadi $\theta=61.9°$. ¦ **The angle.** The angle between two planes equals the angle between their normals: $\cos\theta=\frac{1-1+2}{\sqrt3\sqrt6}=0.471$, so $\theta=61.9°$.
}
# Tiga persamaan, tiga bidang ¦ Three equations, three planes
. Tiga persamaan dengan tiga bilangan yang tidak diketahui ditulis singkat sebagai $A\vec x=\vec b$. Di sini $\vec x=(x_1,x_2,x_3)$ berisi yang dicari, $\vec b$ ruas kanan ketiga persamaan, dan $A$ tabel koefisiennya, yang disebut **matriks**. Kolom-kolomnya kita sebut $\vec a_1,\vec a_2,\vec a_3$: kolom pertama berisi koefisien $x_1$ dari ketiga persamaan, dan seterusnya. ¦ Three equations with three unknowns are written briefly as $A\vec x=\vec b$. Here $\vec x=(x_1,x_2,x_3)$ holds the unknowns, $\vec b$ the right sides of the three equations, and $A$ is the table of coefficients, called a **matrix**. We call its columns $\vec a_1,\vec a_2,\vec a_3$: the first column holds the coefficients of $x_1$ in the three equations, and so on.
. Ditulis dengan kolom, sistem itu berbunyi $x_1\vec a_1+x_2\vec a_2+x_3\vec a_3=\vec b$. Pertanyaannya jadi: seberapa jauh kita harus berjalan ke ketiga arah itu untuk sampai di $\vec b$? Determinan $\det A=\vec a_1\cdot(\vec a_2\times\vec a_3)$ adalah volume balok miring di antara ketiga kolom. ¦ Written with columns the system reads $x_1\vec a_1+x_2\vec a_2+x_3\vec a_3=\vec b$. So the question is: how far must we walk in those three directions to arrive at $\vec b$? The determinant $\det A=\vec a_1\cdot(\vec a_2\times\vec a_3)$ is the volume of the slanted box between the three columns.
{! Sistem $A\vec x=\vec b$ punya tepat satu penyelesaian untuk **setiap** $\vec b$ tepat kalau $\det A\ne0$. Maka $x_1=\frac{\det(\vec b,\vec a_2,\vec a_3)}{\det A}$, dan $x_2$ dan $x_3$ didapat dengan mengganti kolom kedua dan ketiga (aturan Cramer). ¦ The system $A\vec x=\vec b$ has exactly one solution for **every** $\vec b$ exactly when $\det A\ne0$. Then $x_1=\frac{\det(\vec b,\vec a_2,\vec a_3)}{\det A}$, and $x_2$ and $x_3$ follow by replacing the second and third columns (Cramer’s rule).
. **Asumsi:** tiga persamaan dengan tiga bilangan yang tidak diketahui; $\vec a_1,\vec a_2,\vec a_3$ kolom-kolom $A$. ¦ **Assumption:** three equations with three unknowns; $\vec a_1,\vec a_2,\vec a_3$ are the columns of $A$.
. **Langkah 1: kalau $\det A\ne0$, hanya ada satu calon.** Ambil hasil kali titik kedua ruas dengan $\vec a_2\times\vec a_3$. Vektor ini tegak lurus pada $\vec a_2$ dan $\vec a_3$, jadi dua suku hilang: ¦ **Step 1: if $\det A\ne0$ there is only one candidate.** Take the dot product of both sides with $\vec a_2\times\vec a_3$. This vector is perpendicular to $\vec a_2$ and $\vec a_3$, so two terms vanish:
= x_1\,\vec a_1\cdot(\vec a_2\times\vec a_3)=\vec b\cdot(\vec a_2\times\vec a_3)
. Ini rumus untuk $x_1$. Untuk $x_2$ dan $x_3$ caranya sama. ¦ This is the formula for $x_1$. For $x_2$ and $x_3$ the method is the same.
. **Langkah 2: calon itu memang memenuhi.** Ketiga kolom tidak sebidang, jadi setiap $\vec b$ bisa dicapai dengan suatu gabungan ketiganya. Menurut langkah 1 gabungan itu harus yang diberikan rumusnya. ¦ **Step 2: that candidate does satisfy it.** The three columns do not lie in one plane, so every $\vec b$ can be reached by some combination of them. By step 1 that combination must be the one given by the formula.
. **Langkah 3: kalau $\det A=0$.** Ketiga kolom terletak di satu bidang, dan semua gabungannya juga. Sebuah $\vec b$ di luar bidang itu tidak bisa dicapai. $\blacksquare$ ¦ **Step 3: if $\det A=0$.** The three columns lie in one plane, and so do all their combinations. A $\vec b$ outside that plane cannot be reached. $\blacksquare$
. **Batas berlakunya:** determinan yang kecil **tidak** berarti bahwa sistemnya hampir gagal. Kalikan semua persamaan dengan 0.01. Penyelesaiannya tidak berubah, tetapi determinannya menjadi sejuta kali lebih kecil. ¦ **Where it stops:** a small determinant does **not** mean that the system almost fails. Multiply all the equations by 0.01. The solution does not change, but the determinant becomes a million times smaller.
}
. Sekarang gambarnya. Kalau $\det A\ne0$, ketiga bidang bertemu di satu titik, seperti dua dinding dan lantai di sudut kamar. Kalau $\det A=0$, ada dua kemungkinan. ¦ Now the picture. If $\det A\ne0$, the three planes meet in one point, like two walls and the floor in the corner of a room. If $\det A=0$, there are two possibilities.
| Kalau $\det A=0$ dan... ¦ If $\det A=0$ and... | Gambarnya ¦ The picture | Banyaknya penyelesaian ¦ Number of solutions |
| ada penyelesaian ¦ there is a solution | Ketiga bidang berbagi satu garis, seperti halaman buku ¦ The three planes share a line, like the pages of a book | Tak hingga ¦ Infinitely many |
| tidak ada penyelesaian ¦ there is no solution | Prisma segitiga, atau ada bidang yang sejajar ¦ A triangular prism, or some planes are parallel | Nol ¦ Zero |
{= Untuk nilai $a$ dan $b$ yang mana sistem $x+y+z=2$, $x+2y+3z=5$, $x+3y+az=b$ punya nol, satu, atau tak hingga banyaknya penyelesaian? ¦ For which values of $a$ and $b$ does the system $x+y+z=2$, $x+2y+3z=5$, $x+3y+az=b$ have none, one or infinitely many solutions?
. **Hapus $x$.** Kurangkan persamaan pertama dari kedua yang lain: $y+2z=3$ dan $2y+(a-1)z=b-2$. ¦ **Eliminate $x$.** Subtract the first equation from the other two: $y+2z=3$ and $2y+(a-1)z=b-2$.
. **Hapus $y$.** Kurangkan dua kali yang pertama dari yang kedua: $(a-5)z=b-8$. ¦ **Eliminate $y$.** Subtract twice the first of these from the second: $(a-5)z=b-8$.
. **Baca hasilnya.** Kalau $a\ne5$, $z$ tertentu, lalu $y$ dan $x$ juga: satu penyelesaian. Kalau $a=5$ dan $b=8$, persamaan terakhir berbunyi $0=0$. $z$ boleh dipilih bebas, dan penyelesaiannya garis $(z-1,\ 3-2z,\ z)$. Kalau $a=5$ dan $b\ne8$, tidak ada penyelesaian: bidangnya membentuk sebuah prisma. ¦ **Read the result.** If $a\ne5$, $z$ is fixed, and then $y$ and $x$ too: one solution. If $a=5$ and $b=8$, the last equation reads $0=0$. $z$ can be chosen freely, and the solutions form the line $(z-1,\ 3-2z,\ z)$. If $a=5$ and $b\ne8$, there is no solution: the planes form a prism.
}
# Ringkasan ¦ Summary
| Hal ¦ Item | Rumus ¦ Formula |
| Garis ¦ Line | $\vec r=\vec r_0+t\,\vec v$ |
| Bidang ¦ Plane | $\vec n\cdot\vec r=d$, atau $ax+by+cz=d$ dengan $\vec n=(a,b,c)$ ¦ $\vec n\cdot\vec r=d$, or $ax+by+cz=d$ with $\vec n=(a,b,c)$ |
| Jarak titik ke bidang ¦ Distance from point to plane | $\frac{\lvert\vec n\cdot\vec p-d\rvert}{\lvert\vec n\rvert}$ |
| Arah garis potong dua bidang ¦ Direction of the line where two planes meet | $\vec n_1\times\vec n_2$ |
| Satu penyelesaian untuk setiap $\vec b$ ¦ One solution for every $\vec b$ | Tepat kalau $\det A\ne0$ ¦ Exactly when $\det A\ne0$ |
# Tantangan ¦ Challenges
{ **Cermin sudut.** Cahaya yang bergerak searah $\vec d$ mengenai cermin dengan normal satuan $\hat n$. Tulis arah pantulannya. Lalu buktikan bahwa tiga cermin yang saling tegak lurus selalu mengembalikan cahaya ke arah asalnya. ¦ **The corner mirror.** Light travelling in the direction $\vec d$ hits a mirror with unit normal $\hat n$. Write the direction of the reflected light. Then prove that three mutually perpendicular mirrors always send light back in the direction it came from.
. **Satu cermin.** Bagian $\vec d$ yang tegak lurus pada cermin, $(\vec d\cdot\hat n)\hat n$, berbalik arah. Bagian yang sejajar dengan cermin tetap. Jadi $\vec d'=\vec d-2(\vec d\cdot\hat n)\hat n$. ¦ **One mirror.** The part of $\vec d$ perpendicular to the mirror, $(\vec d\cdot\hat n)\hat n$, reverses. The part parallel to the mirror stays. So $\vec d'=\vec d-2(\vec d\cdot\hat n)\hat n$.
. **Tiga cermin.** Letakkan ketiganya tegak lurus pada sumbu $x$, $y$ dan $z$. Setiap cermin membalik satu komponen, jadi setelah ketiganya arahnya $-\vec d$. $\blacksquare$ Reflektor di sepeda dan yang ditinggalkan astronaut di Bulan bekerja seperti ini. ¦ **Three mirrors.** Place them perpendicular to the $x$, $y$ and $z$ axes. Each mirror reverses one component, so after all three the direction is $-\vec d$. $\blacksquare$ The reflectors on bicycles and those left on the Moon by astronauts work this way.
}
{ **Semua bidang lewat satu garis.** Dua bidang $P_1=0$ dan $P_2=0$ berpotongan di sebuah garis, dengan $P_i=\vec n_i\cdot\vec r-d_i$. Buktikan bahwa setiap bidang lewat garis itu berbentuk $\lambda P_1+\mu P_2=0$, dengan bilangan $\lambda$ dan $\mu$. Cari bidang yang juga melewati titik asal untuk $x+y+z=3$ dan $x-y+2z=2$. ¦ **All planes through one line.** Two planes $P_1=0$ and $P_2=0$ meet in a line, with $P_i=\vec n_i\cdot\vec r-d_i$. Prove that every plane through that line has the form $\lambda P_1+\mu P_2=0$, with numbers $\lambda$ and $\mu$. Find the plane that also passes through the origin for $x+y+z=3$ and $x-y+2z=2$.
. **Normalnya.** Normal bidang yang dicari tegak lurus pada garis itu, jadi pada $\vec n_1\times\vec n_2$. Semua vektor seperti itu terletak di bidang yang dibentuk $\vec n_1$ dan $\vec n_2$, jadi $\vec n=\lambda\vec n_1+\mu\vec n_2$. ¦ **Its normal.** The normal of the plane we want is perpendicular to that line, so to $\vec n_1\times\vec n_2$. All such vectors lie in the plane spanned by $\vec n_1$ and $\vec n_2$, so $\vec n=\lambda\vec n_1+\mu\vec n_2$.
. **Tetapannya.** Bidangnya harus melewati sebuah titik garis itu, dan di sana $P_1=P_2=0$. Jadi persamaannya $\lambda P_1+\mu P_2=0$. $\blacksquare$ ¦ **Its constant.** The plane must pass through a point of the line, where $P_1=P_2=0$. So its equation is $\lambda P_1+\mu P_2=0$. $\blacksquare$
. **Contohnya.** Di titik asal $P_1=-3$ dan $P_2=-2$. Pilih $\lambda=2$ dan $\mu=-3$, supaya $-6+6=0$: $2(x+y+z-3)-3(x-y+2z-2)=0$, yaitu $-x+5y-4z=0$. ¦ **The example.** At the origin $P_1=-3$ and $P_2=-2$. Choose $\lambda=2$ and $\mu=-3$, so that $-6+6=0$: $2(x+y+z-3)-3(x-y+2z-2)=0$, which is $-x+5y-4z=0$.
}
{ **Tekanan yang tidak mendorong.** Untuk setiap muka sebuah tetrahedron ambil vektor yang tegak lurus padanya, mengarah ke luar, dengan panjang sama dengan luasnya. Tunjukkan bahwa jumlah keempat vektor itu nol. Apa artinya untuk benda di dalam air? ¦ **Pressure that does not push.** For each face of a tetrahedron take the vector perpendicular to it, pointing outwards, with a length equal to its area. Show that the sum of the four vectors is zero. What does this mean for a body in water?
. **Tulis dengan tiga rusuk.** Sebut $\vec a,\vec b,\vec c$ rusuk-rusuk dari satu titik sudut. Tiga muka di titik itu punya vektor luas $\frac12\vec b\times\vec a$, $\frac12\vec c\times\vec b$ dan $\frac12\vec a\times\vec c$. Muka yang di seberangnya punya $\frac12(\vec b-\vec a)\times(\vec c-\vec a)$. ¦ **Write it with three edges.** Call $\vec a,\vec b,\vec c$ the edges from one corner. The three faces at that corner have the area vectors $\frac12\vec b\times\vec a$, $\frac12\vec c\times\vec b$ and $\frac12\vec a\times\vec c$. The opposite face has $\frac12(\vec b-\vec a)\times(\vec c-\vec a)$.
. **Jabarkan.** Yang terakhir sama dengan $\frac12(\vec b\times\vec c-\vec b\times\vec a-\vec a\times\vec c)$, dan itu tepat menghapus ketiga yang lain. $\blacksquare$ ¦ **Expand.** The last equals $\frac12(\vec b\times\vec c-\vec b\times\vec a-\vec a\times\vec c)$, which exactly cancels the other three. $\blacksquare$
. **Artinya.** Tekanan $p$ mendorong setiap muka dengan gaya $p$ kali luasnya, ke dalam. Kalau tekanannya sama di mana-mana, jumlah gayanya nol. Gaya apung ada hanya karena tekanan air bertambah dengan kedalaman. ¦ **What it means.** A pressure $p$ pushes each face with a force $p$ times its area, inwards. If the pressure is the same everywhere, the total force is zero. Buoyancy exists only because water pressure increases with depth.
}
? Apa vektor normal dari bidang $2x-z=5$? ¦ What is a normal vector of the plane $2x-z=5$?
+ $(2,0,-1)$
- $(2,-1,5)$
- $(2,-1,0)$
- $(0,5,0)$
^ Normalnya berisi koefisien $x$, $y$ dan $z$. Koefisien $y$ di sini nol, jadi bidangnya sejajar dengan sumbu $y$. ¦ The normal holds the coefficients of $x$, $y$ and $z$. Here the coefficient of $y$ is zero, so the plane is parallel to the $y$ axis.
? Berapa jarak dari titik asal ke bidang $2x+3y+6z=14$? ¦ What is the distance from the origin to the plane $2x+3y+6z=14$?
+ 2
- 14
- $\frac{14}{11}$
- 7
^ Panjang normalnya $\sqrt{4+9+36}=7$, jadi jaraknya $\frac{|0-14|}7=2$. ¦ The length of the normal is $\sqrt{4+9+36}=7$, so the distance is $\frac{|0-14|}7=2$.
? Berapa jarak antara bidang $x+2y+2z=3$ dan $x+2y+2z=9$? ¦ What is the distance between the planes $x+2y+2z=3$ and $x+2y+2z=9$?
+ 2
- 6
- 3
- $\frac65$
^ Keduanya punya normal yang sama, dengan panjang 3. Titik di bidang pertama punya $\vec n\cdot\vec p=3$, jadi jaraknya ke yang kedua $\frac{|3-9|}3$. ¦ They have the same normal, of length 3. A point in the first plane has $\vec n\cdot\vec p=3$, so its distance to the second is $\frac{|3-9|}3$.
? Garis $(1+t,\ 2t,\ 3-t)$ menembus bidang $x+y+z=6$. Pada nilai $t$ berapa? ¦ The line $(1+t,\ 2t,\ 3-t)$ passes through the plane $x+y+z=6$. At which value of $t$?
+ 1
- 2
- 0
- Garis itu tidak pernah menembusnya ¦ The line never passes through it
^ Masukkan koordinatnya: $(1+t)+2t+(3-t)=4+2t=6$, jadi $t=1$. ¦ Insert the coordinates: $(1+t)+2t+(3-t)=4+2t=6$, so $t=1$.
? Diketahui $\det A=0$, dan $A\vec x=\vec b$ punya paling sedikit satu penyelesaian. Berapa banyak penyelesaiannya? ¦ Given is $\det A=0$, and $A\vec x=\vec b$ has at least one solution. How many solutions are there?
+ Tak hingga banyaknya ¦ Infinitely many
- Tepat satu ¦ Exactly one
- Tepat dua ¦ Exactly two
- Tepat tiga ¦ Exactly three
^ Karena $\det A=0$, ada $\vec x\ne0$ dengan $A\vec x=0$. Setiap kelipatannya boleh ditambahkan pada penyelesaian yang sudah ada. ¦ Because $\det A=0$, there is an $\vec x\ne0$ with $A\vec x=0$. Any multiple of it may be added to a solution we already have.
? Apa penyelesaian dari $A\vec x=0$ kalau $\det A\ne0$? ¦ What are the solutions of $A\vec x=0$ if $\det A\ne0$?
+ Hanya $\vec x=0$ ¦ Only $\vec x=0$
- Tidak ada penyelesaian ¦ There is no solution
- Tak hingga banyaknya penyelesaian ¦ There are infinitely many solutions
- Itu bergantung pada isi $A$ ¦ That depends on the entries of $A$
^ Ketiga bidangnya melewati titik asal, dan karena $\det A\ne0$ mereka hanya bertemu di satu titik. ¦ All three planes pass through the origin, and because $\det A\ne0$ they meet in only one point.
`),

lesson('mv-kurva', 'mv-vektor', 'Kurva dan gerak di ruang ¦ Curves and motion in space', 'Bab ini menjelaskan gerak sebuah titik di ruang dengan vektor: kecepatan, percepatan, dan kelengkungan lintasannya. Hukum Kepler yang kedua mengikuti dari hasil kali silang. ¦ This chapter describes the motion of a point in space with vectors: velocity, acceleration and the curvature of its path. Kepler’s second law follows from the cross product.', String.raw`
. Di mobil yang menikung dengan kelajuan tetap kamu terdorong ke samping, walaupun jarum spedometernya tidak bergerak. Jadi ada percepatan, padahal kelajuannya tidak berubah. Untuk mengerti ini kita harus memperlakukan kecepatan sebagai [vektor](#/math/lessons/mv-vektor), yang bisa berubah panjangnya dan bisa berubah arahnya. ¦ In a car taking a bend at constant speed you are pushed sideways, although the needle of the speedometer does not move. So there is an acceleration, while the speed does not change. To understand this we must treat velocity as a [vector](#/math/lessons/mv-vektor), which can change in length and can change in direction.
# Letak, kecepatan, percepatan ¦ Position, velocity, acceleration
. Letak sebuah titik yang bergerak kita tulis sebagai $\vec r(t)=(x(t),y(t),z(t))$. Turunannya dihitung komponen demi komponen. Di bab ini aksen dan titik sama-sama berarti turunan terhadap waktu. ¦ We write the position of a moving point as $\vec r(t)=(x(t),y(t),z(t))$. Its derivative is computed component by component. In this chapter a prime and a dot both mean the derivative with respect to time.
: Kecepatan dan kelajuan ¦ Velocity and speed :: kecepatan adalah vektor $\vec v=\dot{\vec r}$, yang menyinggung lintasan. Kelajuan adalah panjangnya, $v=|\vec v|$. ¦ velocity is the vector $\vec v=\dot{\vec r}$, which is tangent to the path. Speed is its length, $v=|\vec v|$.
: Percepatan ¦ Acceleration :: turunan dari kecepatan, $\vec a=\dot{\vec v}$. ¦ the derivative of the velocity, $\vec a=\dot{\vec v}$.
. Aturan hasil kali berlaku juga untuk vektor: $\frac d{dt}(\vec a\cdot\vec b)=\dot{\vec a}\cdot\vec b+\vec a\cdot\dot{\vec b}$, dan sama untuk hasil kali silang, asalkan urutannya dijaga. Ini mengikuti dari aturan biasa untuk setiap komponen. ¦ The product rule holds for vectors too: $\frac d{dt}(\vec a\cdot\vec b)=\dot{\vec a}\cdot\vec b+\vec a\cdot\dot{\vec b}$, and likewise for the cross product, provided the order is kept. This follows from the ordinary rule for each component.
& mv-trokoid Titik di roda yang menggelinding, sejauh $a$ dari porosnya. Di $a=1$ (tepi roda) ia berhenti sesaat di tanah. ¦ A point on a rolling wheel, a distance $a$ from the axle. At $a=1$ (the rim) it stops for an instant on the ground.
# Mempercepat dan membelok ¦ Speeding up and turning
. Sekarang kita memisahkan percepatan menjadi dua bagian: yang mengubah kelajuan, dan yang mengubah arah. Untuk itu kita membutuhkan ukuran seberapa tajam sebuah lintasan membelok. ¦ We now split the acceleration into two parts: one that changes the speed, and one that changes the direction. For that we need a measure of how sharply a path turns.
: Arah singgung dan kelengkungan ¦ Tangent direction and curvature :: $\hat T=\frac{\vec v}v$ adalah vektor satuan searah gerak. Kelengkungan $\kappa$ (kappa) adalah seberapa cepat $\hat T$ berubah per satuan **jarak** $s$ di sepanjang lintasan, $\kappa=\left|\frac{d\hat T}{ds}\right|$. ¦ $\hat T=\frac{\vec v}v$ is the unit vector along the motion. The curvature $\kappa$ (kappa) is how fast $\hat T$ changes per unit of **distance** $s$ along the path, $\kappa=\left|\frac{d\hat T}{ds}\right|$.
. Untuk lingkaran berjari-jari $R$, $\hat T$ berputar $2\pi$ radian di jarak $2\pi R$, jadi $\kappa=\frac1R$. Untuk kurva yang lain $\frac1\kappa$ disebut **jari-jari kelengkungan**: jari-jari lingkaran yang paling cocok di titik itu. ¦ For a circle of radius $R$, $\hat T$ turns by $2\pi$ radians over the distance $2\pi R$, so $\kappa=\frac1R$. For other curves $\frac1\kappa$ is called the **radius of curvature**: the radius of the circle that fits best at that point.
{! $\vec a=\dot v\,\hat T+\kappa v^2\hat N$, dengan $\hat N$ vektor satuan yang tegak lurus pada $\hat T$ dan mengarah ke bagian dalam tikungan. Karena itu $\kappa=\frac{|\vec v\times\vec a|}{v^3}$. ¦ $\vec a=\dot v\,\hat T+\kappa v^2\hat N$, with $\hat N$ the unit vector perpendicular to $\hat T$ and pointing to the inside of the bend. Therefore $\kappa=\frac{|\vec v\times\vec a|}{v^3}$.
. **Asumsi:** $\vec r(t)$ bisa diturunkan dua kali, dan $v\ne0$. ¦ **Assumption:** $\vec r(t)$ can be differentiated twice, and $v\ne0$.
. **Langkah 1: turunkan $\vec v=v\hat T$.** Aturan hasil kali memberi $\vec a=\dot v\,\hat T+v\frac{d\hat T}{dt}$. ¦ **Step 1: differentiate $\vec v=v\hat T$.** The product rule gives $\vec a=\dot v\,\hat T+v\frac{d\hat T}{dt}$.
. **Langkah 2: arah suku kedua.** Panjang $\hat T$ selalu 1, jadi $\hat T\cdot\hat T=1$. Turunkan: $2\hat T\cdot\frac{d\hat T}{dt}=0$. Perubahannya jadi tegak lurus pada $\hat T$. Arah itulah yang kita sebut $\hat N$. ¦ **Step 2: the direction of the second term.** The length of $\hat T$ is always 1, so $\hat T\cdot\hat T=1$. Differentiate: $2\hat T\cdot\frac{d\hat T}{dt}=0$. So the change is perpendicular to $\hat T$. That direction is what we call $\hat N$.
. **Langkah 3: besarnya.** Dalam waktu $dt$ ditempuh jarak $ds=v\,dt$, jadi $\left|\frac{d\hat T}{dt}\right|=\kappa v$. Suku kedua menjadi $\kappa v^2\hat N$. ¦ **Step 3: its size.** In the time $dt$ the distance $ds=v\,dt$ is covered, so $\left|\frac{d\hat T}{dt}\right|=\kappa v$. The second term becomes $\kappa v^2\hat N$.
. **Langkah 4: rumus untuk $\kappa$.** $\vec v\times\vec a=v\hat T\times(\dot v\hat T+\kappa v^2\hat N)=\kappa v^3\,\hat T\times\hat N$, dan panjang $\hat T\times\hat N$ adalah 1. $\blacksquare$ ¦ **Step 4: the formula for $\kappa$.** $\vec v\times\vec a=v\hat T\times(\dot v\hat T+\kappa v^2\hat N)=\kappa v^3\,\hat T\times\hat N$, and the length of $\hat T\times\hat N$ is 1. $\blacksquare$
. **Artinya.** Suku pertama adalah gas dan rem. Suku kedua adalah belokan, dan dengan $\kappa=\frac1R$ ia menjadi $\frac{v^2}R$ yang kita kenal dari gerak melingkar. ¦ **What it means.** The first term is accelerator and brake. The second is the bend, and with $\kappa=\frac1R$ it becomes the $\frac{v^2}R$ we know from circular motion.
. **Batas berlakunya:** di titik dengan $v=0$ arah $\hat T$ tidak terdefinisi. Lintasannya bisa punya sudut tajam di sana, seperti titik di tepi roda saat menyentuh tanah. ¦ **Where it stops:** at a point with $v=0$ the direction $\hat T$ is undefined. The path may have a sharp corner there, like the point on the rim of a wheel when it touches the ground.
}
{= Sebuah titik bergerak di heliks (bentuk pegas) $\vec r=(3\cos t,\ 3\sin t,\ 4t)$. Cari kelajuannya, panjang satu putaran, dan jari-jari kelengkungannya. ¦ A point moves on the helix (the shape of a coil spring) $\vec r=(3\cos t,\ 3\sin t,\ 4t)$. Find its speed, the length of one turn, and its radius of curvature.
. **Kelajuannya.** $\vec v=(-3\sin t,\ 3\cos t,\ 4)$, jadi $v=\sqrt{9+16}=5$, selalu sama. ¦ **Its speed.** $\vec v=(-3\sin t,\ 3\cos t,\ 4)$, so $v=\sqrt{9+16}=5$, always the same.
. **Panjangnya.** Satu putaran memakan waktu $2\pi$, jadi panjangnya $5\cdot2\pi=10\pi$. ¦ **The length.** One turn takes the time $2\pi$, so its length is $5\cdot2\pi=10\pi$.
. **Kelengkungannya.** $\vec a=(-3\cos t,\ -3\sin t,\ 0)$ punya panjang 3 dan tegak lurus pada $\vec v$. Maka $\kappa=\frac{5\cdot3}{5^3}=\frac3{25}$, dan jari-jari kelengkungannya $\frac{25}3=8.33$. ¦ **The curvature.** $\vec a=(-3\cos t,\ -3\sin t,\ 0)$ has length 3 and is perpendicular to $\vec v$. So $\kappa=\frac{5\cdot3}{5^3}=\frac3{25}$, and the radius of curvature is $\frac{25}3=8.33$.
. **Artinya.** Jari-jari itu lebih besar dari 3, jari-jari silindernya. Pegas yang ditarik lebih panjang membelok lebih landai. ¦ **What it means.** That radius is larger than 3, the radius of the cylinder. A spring that is stretched out bends more gently.
}
# Gaya yang menuju ke satu pusat ¦ Forces towards one centre
. Matahari menarik planet selalu ke arahnya. Menurut hukum Newton percepatannya searah dengan gaya, jadi percepatan planet selalu sejajar dengan $\vec r$, kalau titik asalnya kita letakkan di Matahari. Dari keterangan itu saja sudah mengikuti dua hal. ¦ The Sun always pulls a planet towards itself. By Newton’s law the acceleration has the direction of the force, so the acceleration of a planet is always parallel to $\vec r$, if we put the origin at the Sun. From that fact alone two things already follow.
{! (Hukum Kepler kedua) Kalau $\vec a$ selalu sejajar dengan $\vec r$, geraknya tetap di satu bidang, dan garis dari titik asal ke benda itu menyapu luas dengan laju tetap $\frac12|\vec r\times\vec v|$. ¦ (Kepler’s second law) If $\vec a$ is always parallel to $\vec r$, the motion stays in one plane, and the line from the origin to the body sweeps area at the constant rate $\frac12|\vec r\times\vec v|$.
. **Asumsi:** gayanya mengarah ke titik asal atau menjauhinya, dengan besar apa pun. ¦ **Assumption:** the force points towards the origin or away from it, with any strength.
. **Langkah 1: sebuah vektor yang tetap.** Ambil $\vec h=\vec r\times\vec v$. Aturan hasil kali memberi $\dot{\vec h}=\vec v\times\vec v+\vec r\times\vec a$. Kedua sukunya nol, karena hasil kali silang dari dua vektor yang sejajar nol. Jadi $\vec h$ tetap. ¦ **Step 1: a constant vector.** Take $\vec h=\vec r\times\vec v$. The product rule gives $\dot{\vec h}=\vec v\times\vec v+\vec r\times\vec a$. Both terms are zero, because the cross product of two parallel vectors is zero. So $\vec h$ is constant.
. **Langkah 2: satu bidang.** $\vec r$ selalu tegak lurus pada $\vec h$, dan $\vec h$ tidak berubah. Jadi $\vec r$ selalu di bidang yang tegak lurus pada $\vec h$. ¦ **Step 2: one plane.** $\vec r$ is always perpendicular to $\vec h$, and $\vec h$ does not change. So $\vec r$ always lies in the plane perpendicular to $\vec h$.
. **Langkah 3: luasnya.** Dalam waktu $dt$ garis itu menyapu segitiga dengan sisi $\vec r$ dan $\vec v\,dt$. Luasnya $\frac12|\vec r\times\vec v|\,dt=\frac12|\vec h|\,dt$. $\blacksquare$ ¦ **Step 3: the area.** In the time $dt$ the line sweeps a triangle with the sides $\vec r$ and $\vec v\,dt$. Its area is $\frac12|\vec r\times\vec v|\,dt=\frac12|\vec h|\,dt$. $\blacksquare$
. **Artinya.** Sebuah planet bergerak lebih cepat kalau ia lebih dekat ke Matahari. Massanya kali $\vec h$ disebut momentum sudut. ¦ **What it means.** A planet moves faster when it is closer to the Sun. Its mass times $\vec h$ is called angular momentum.
. **Batas berlakunya:** hukum Kepler yang pertama dan ketiga membutuhkan gaya yang mengecil seperti $\frac1{r^2}$. Yang kedua tidak, dan berlaku juga untuk benda di ujung pegas. ¦ **Where it stops:** Kepler’s first and third laws need a force that falls off like $\frac1{r^2}$. The second does not, and holds for a body on a spring as well.
}
{= Tepi sebuah roda berjari-jari 1 menggambar sikloid $x=t-\sin t$, $y=1-\cos t$. Berapa panjang satu lengkungan, dan berapa luas di bawahnya? ¦ The rim of a wheel of radius 1 draws the cycloid $x=t-\sin t$, $y=1-\cos t$. What is the length of one arch, and the area under it?
. **Kelajuannya.** $\vec v=(1-\cos t,\ \sin t)$, jadi $v^2=2-2\cos t=4\sin^2\frac t2$. ¦ **The speed.** $\vec v=(1-\cos t,\ \sin t)$, so $v^2=2-2\cos t=4\sin^2\frac t2$.
. **Panjangnya.** Jarak adalah integral dari kelajuan: $\int_0^{2\pi}2\sin\frac t2\,dt=8$. ¦ **The length.** Distance is the integral of speed: $\int_0^{2\pi}2\sin\frac t2\,dt=8$.
. **Luasnya.** $\int y\,dx=\int_0^{2\pi}(1-\cos t)^2dt=3\pi$, tepat tiga kali luas rodanya. ¦ **The area.** $\int y\,dx=\int_0^{2\pi}(1-\cos t)^2dt=3\pi$, exactly three times the area of the wheel.
}
# Ringkasan ¦ Summary
| Lambang ¦ Symbol | Artinya ¦ Meaning | Rumus ¦ Formula |
| $\vec v$, $v$ | Kecepatan dan kelajuan ¦ Velocity and speed | $\dot{\vec r}$, $\lvert\dot{\vec r}\rvert$ |
| $\hat T$ | Arah gerak ¦ Direction of motion | $\frac{\vec v}v$ |
| $\kappa$ | Kelengkungan, $\frac1R$ untuk lingkaran ¦ Curvature, $\frac1R$ for a circle | $\frac{\lvert\vec v\times\vec a\rvert}{v^3}$ |
| $\vec a$ | Percepatan ¦ Acceleration | $\dot v\,\hat T+\kappa v^2\hat N$ |
| $\vec r\times\vec v$ | Tetap untuk gaya yang menuju satu pusat ¦ Constant for a force towards one centre | Laju luas $\frac12\lvert\vec r\times\vec v\rvert$ ¦ Rate of area $\frac12\lvert\vec r\times\vec v\rvert$ |
# Tantangan ¦ Challenges
{ **Jam yang tidak peduli ayunannya.** Sebuah benda meluncur tanpa gesekan di sikloid yang terbalik. Buktikan bahwa ia sampai di titik terendah dalam waktu yang sama, dari titik mana pun ia dilepas. ¦ **A clock that does not mind its swing.** A body slides without friction on an upside-down cycloid. Prove that it reaches the lowest point in the same time, wherever it is released.
. **Ukur jarak di sepanjang kurva.** Untuk roda berjari-jari $R$, sebut $\phi$ sudut putarnya dari titik terendah. Jarak di sepanjang kurva dari titik itu $s=4R\sin\frac\phi2$, dan tingginya $h=R(1-\cos\phi)=2R\sin^2\frac\phi2=\frac{s^2}{8R}$. ¦ **Measure distance along the curve.** For a wheel of radius $R$, call $\phi$ the angle turned from the lowest point. The distance along the curve from that point is $s=4R\sin\frac\phi2$, and the height $h=R(1-\cos\phi)=2R\sin^2\frac\phi2=\frac{s^2}{8R}$.
. **Persamaan geraknya.** Percepatan di sepanjang kurva adalah $-g\frac{dh}{ds}=-\frac g{4R}s$. Ini persamaan sebuah pegas, dengan periode $4\pi\sqrt{\frac Rg}$ yang tidak bergantung pada lebar ayunannya. Waktu sampai ke titik terendah selalu seperempatnya. $\blacksquare$ Huygens membuat jam dengan prinsip ini pada tahun 1673. ¦ **The equation of motion.** The acceleration along the curve is $-g\frac{dh}{ds}=-\frac g{4R}s$. This is the equation of a spring, with the period $4\pi\sqrt{\frac Rg}$, which does not depend on the width of the swing. The time to the lowest point is always a quarter of it. $\blacksquare$ Huygens built clocks on this principle in 1673.
}
{ **Gaya magnet.** (a) Kalau $|\vec r(t)|$ tetap, buktikan bahwa $\vec v$ tegak lurus pada $\vec r$. (b) Sebuah muatan di medan magnet punya percepatan $\vec a=\vec v\times\vec B$, dalam satuan yang cocok. Buktikan bahwa kelajuannya tidak pernah berubah. (c) Tunjukkan bahwa di medan $\vec B$ yang sama di mana-mana lintasannya sebuah heliks. ¦ **Magnetic force.** (a) If $|\vec r(t)|$ is constant, prove that $\vec v$ is perpendicular to $\vec r$. (b) A charge in a magnetic field has the acceleration $\vec a=\vec v\times\vec B$, in suitable units. Prove that its speed never changes. (c) Show that in a field $\vec B$ that is the same everywhere the path is a helix.
. **(a)** $\frac d{dt}(\vec r\cdot\vec r)=2\vec r\cdot\vec v$. Kalau $\vec r\cdot\vec r$ tetap, ini nol. ¦ **(a)** $\frac d{dt}(\vec r\cdot\vec r)=2\vec r\cdot\vec v$. If $\vec r\cdot\vec r$ is constant, this is zero.
. **(b)** Dengan cara yang sama $\frac d{dt}(v^2)=2\vec v\cdot\vec a=2\vec v\cdot(\vec v\times\vec B)=0$, karena hasil kali silang tegak lurus pada $\vec v$. ¦ **(b)** In the same way $\frac d{dt}(v^2)=2\vec v\cdot\vec a=2\vec v\cdot(\vec v\times\vec B)=0$, because the cross product is perpendicular to $\vec v$.
. **(c)** $\vec a$ juga tegak lurus pada $\vec B$, jadi komponen kecepatan yang searah $\vec B$ tetap. Komponen yang lain, $\vec v_\perp$, jadi juga punya kelajuan yang tetap, dengan percepatan tegak lurus yang besarnya tetap $v_\perp B$. Kelengkungannya tetap, jadi itu lingkaran. Lingkaran ditambah gerak lurus yang tegak lurus padanya adalah heliks. $\blacksquare$ ¦ **(c)** $\vec a$ is also perpendicular to $\vec B$, so the velocity component along $\vec B$ is constant. So the other component, $\vec v_\perp$, has a constant speed as well, with a perpendicular acceleration of constant size $v_\perp B$. Its curvature is constant, so it is a circle. A circle plus a straight motion perpendicular to it is a helix. $\blacksquare$
}
{ **Anjing dan kucing.** Seekor kucing lari dari $(1,0)$ ke arah $+y$ dengan kelajuan 1. Pada saat yang sama seekor anjing mulai dari $(0,0)$ dengan kelajuan yang sama, dan selalu berlari tepat ke arah kucing. Sedekat apa anjing itu akhirnya? ¦ **The dog and the cat.** A cat runs from $(1,0)$ in the $+y$ direction with speed 1. At the same moment a dog starts from $(0,0)$ with the same speed, always running straight towards the cat. How close does the dog get in the end?
. **Dua jarak.** Sebut $\rho$ jarak antara keduanya, dan $\alpha$ sudut antara arah lari anjing dan arah $+y$. Anjing mendekat dengan kelajuan 1, dan kucing menjauh dengan $\cos\alpha$, jadi $\dot\rho=\cos\alpha-1$. ¦ **Two distances.** Call $\rho$ the distance between them, and $\alpha$ the angle between the dog’s direction and $+y$. The dog approaches at speed 1, and the cat recedes at $\cos\alpha$, so $\dot\rho=\cos\alpha-1$.
. Sebut $p=\rho\cos\alpha$ ketertinggalan anjing dalam arah $y$. Kucing maju 1 dan anjing $\cos\alpha$, jadi $\dot p=1-\cos\alpha$. ¦ Call $p=\rho\cos\alpha$ how far the dog lags behind in the $y$ direction. The cat advances by 1 and the dog by $\cos\alpha$, so $\dot p=1-\cos\alpha$.
. **Jumlahnya tetap.** $\dot\rho+\dot p=0$. Di awal $\rho=1$ dan $p=0$, jadi $\rho+p=1$ selamanya. Akhirnya anjing berlari tepat di belakang kucing, $\alpha\to0$ dan $p\to\rho$, jadi $2\rho=1$. Jaraknya mendekati $\frac12$. ¦ **Their sum is constant.** $\dot\rho+\dot p=0$. At the start $\rho=1$ and $p=0$, so $\rho+p=1$ for ever. In the end the dog runs right behind the cat, $\alpha\to0$ and $p\to\rho$, so $2\rho=1$. The distance approaches $\frac12$.
}
? Berapa kelajuan dari $\vec r=(2t,\ t^2,\ \frac13t^3)$ di $t=1$? ¦ What is the speed of $\vec r=(2t,\ t^2,\ \frac13t^3)$ at $t=1$?
+ 3
- $\sqrt5$
- 9
- 5
^ $\vec v=(2,2t,t^2)$, jadi $v=\sqrt{4+4t^2+t^4}=t^2+2$, dan di $t=1$ nilainya 3. ¦ $\vec v=(2,2t,t^2)$, so $v=\sqrt{4+4t^2+t^4}=t^2+2$, and at $t=1$ its value is 3.
? Pada suatu saat $\vec v\cdot\vec a>0$. Apa artinya untuk geraknya? ¦ At some moment $\vec v\cdot\vec a>0$. What does this mean for the motion?
+ Kelajuannya sedang bertambah ¦ Its speed is increasing
- Ia sedang berbelok ke kiri ¦ It is turning left
- Kelajuannya tetap ¦ Its speed is constant
- Lintasannya sebuah garis lurus ¦ Its path is a straight line
^ $\frac d{dt}\frac{v^2}2=\vec v\cdot\vec a$. Belokannya tidak terlihat dari hasil kali titik ini, tetapi dari hasil kali silangnya. ¦ $\frac d{dt}\frac{v^2}2=\vec v\cdot\vec a$. The turning is not visible in this dot product, but in the cross product.
? Berapa kelengkungan sebuah lingkaran berjari-jari 5? ¦ What is the curvature of a circle of radius 5?
+ 0.2
- 5
- 25
- $10\pi$
^ $\kappa=\frac1R$. Lingkaran yang lebih besar membelok lebih landai, jadi kelengkungannya lebih kecil. ¦ $\kappa=\frac1R$. A larger circle bends more gently, so its curvature is smaller.
? Bandingkan gerak $(\cos t,\sin t)$ dan $(\cos2t,\sin2t)$. Apa yang benar? ¦ Compare the motions $(\cos t,\sin t)$ and $(\cos2t,\sin2t)$. What is true?
+ Lintasannya sama, tetapi kelajuannya berbeda ¦ The path is the same, but the speeds differ
- Lintasannya berbeda ¦ The paths differ
- Kedua gerak itu sama persis ¦ The two motions are identical
- Yang kedua berjari-jari 2 ¦ The second has radius 2
^ Keduanya berjalan di lingkaran berjari-jari 1, dengan kelajuan 1 dan 2. ¦ Both run along the circle of radius 1, with the speeds 1 and 2.
? Dengan apa $\frac d{dt}(\vec r\times\vec v)$ sama? ¦ What does $\frac d{dt}(\vec r\times\vec v)$ equal?
+ $\vec r\times\vec a$
- $\vec v\times\vec a$
- Selalu 0 ¦ It is always 0
- $2\vec r\times\vec v$
^ Aturan hasil kali memberi $\vec v\times\vec v+\vec r\times\vec a$, dan $\vec v\times\vec v=0$. Hasilnya nol hanya kalau $\vec a$ sejajar dengan $\vec r$. ¦ The product rule gives $\vec v\times\vec v+\vec r\times\vec a$, and $\vec v\times\vec v=0$. The result is zero only if $\vec a$ is parallel to $\vec r$.
? Sebuah mobil melaju 100 km/jam tanpa selip. Berapa kelajuan titik ban yang sedang menyentuh jalan? ¦ A car drives at 100 km/h without slipping. What is the speed of the point of the tyre that is touching the road?
+ 0
- 100 km/jam ¦ 100 km/h
- 200 km/jam ¦ 200 km/h
- 50 km/jam ¦ 50 km/h
^ Titik itu berada di ujung tajam sebuah sikloid, tempat $\vec v=0$. Titik di puncak ban bergerak dengan 200 km/jam. ¦ That point is at the sharp tip of a cycloid, where $\vec v=0$. The point at the top of the tyre moves at 200 km/h.
`),
];


export const MULTI_CHANGE = [
lesson('mv-parsial', 'mv-turunan', 'Turunan parsial dan bidang singgung ¦ Partial derivatives and tangent planes', 'Bab ini menjelaskan cara menurunkan fungsi dengan beberapa variabel: satu variabel berubah, yang lain dibekukan. Hasilnya digabungkan menjadi satu hampiran linear, yang dipakai untuk menaksir nilai dan galat. ¦ This chapter explains how to differentiate a function of several variables: one variable changes, the others are frozen. The results are combined into one linear approximation, used to estimate values and errors.', String.raw`
. Tinggi sebuah tempat di peta bergantung pada dua bilangan: seberapa jauh ke timur, $x$, dan seberapa jauh ke utara, $y$. Kita menulisnya $z=f(x,y)$. Grafiknya bukan lagi sebuah kurva, melainkan sebuah permukaan, seperti pemandangan berbukit di atas peta. ¦ The height of a place on a map depends on two numbers: how far east it is, $x$, and how far north, $y$. We write $z=f(x,y)$. Its graph is no longer a curve but a surface, like a hilly landscape above the map.
. Untuk fungsi satu variabel, [turunan](#/math/lessons/ka-turunan) menjawab seberapa curam grafiknya. Di sebuah bukit pertanyaan itu belum lengkap, karena jawabannya bergantung pada arah berjalan. Kita mulai dengan dua arah yang paling sederhana. ¦ For a function of one variable, the [derivative](#/math/lessons/ka-turunan) tells how steep its graph is. On a hill that question is incomplete, because the answer depends on the direction of walking. We begin with the two simplest directions.
: Turunan parsial ¦ Partial derivative :: $\frac{\partial f}{\partial x}$, juga ditulis $f_x$, adalah turunan $f$ terhadap $x$ saat $y$ dianggap tetap. $f_y$ adalah turunan terhadap $y$ saat $x$ dianggap tetap. Lambang $\partial$ mengingatkan bahwa ada variabel lain yang dibekukan. ¦ $\frac{\partial f}{\partial x}$, also written $f_x$, is the derivative of $f$ with respect to $x$ while $y$ is held constant. $f_y$ is the derivative with respect to $y$ while $x$ is held constant. The symbol $\partial$ is a reminder that other variables are frozen.
. Di bukit tadi $f_x$ adalah kemiringan kalau kamu berjalan ke timur, dan $f_y$ kemiringan kalau kamu berjalan ke utara. Untuk $f=x^2y$, misalnya, $f_x=2xy$, karena $y$ di sini diperlakukan seperti sebuah bilangan, dan $f_y=x^2$. ¦ On that hill $f_x$ is the slope if you walk east, and $f_y$ the slope if you walk north. For $f=x^2y$, for example, $f_x=2xy$, because $y$ is treated here as a number, and $f_y=x^2$.
# Hampiran linear ¦ The linear approximation
. Fungsi satu variabel yang bisa diturunkan hampir sama dengan garis singgungnya, asal kita tetap dekat. Untuk dua variabel perannya diambil sebuah **bidang**. Dengan $h$ dan $k$ langkah kecil ke arah $x$ dan $y$, kita berharap bahwa kenaikannya $f_xh+f_yk$: kemiringan ke timur kali langkah ke timur, ditambah kemiringan ke utara kali langkah ke utara. ¦ A differentiable function of one variable is almost the same as its tangent line, as long as we stay close. For two variables a **plane** takes that role. With $h$ and $k$ small steps in the $x$ and $y$ directions, we hope that the rise is $f_xh+f_yk$: the slope to the east times the step east, plus the slope to the north times the step north.
{! Kalau $f_x$ dan $f_y$ ada di sekitar $(a,b)$ dan kontinu di sana, maka $f(a+h,b+k)=f(a,b)+f_xh+f_yk+o\left(\sqrt{h^2+k^2}\right)$, dengan $f_x$ dan $f_y$ dihitung di $(a,b)$. ¦ If $f_x$ and $f_y$ exist near $(a,b)$ and are continuous there, then $f(a+h,b+k)=f(a,b)+f_xh+f_yk+o\left(\sqrt{h^2+k^2}\right)$, with $f_x$ and $f_y$ taken at $(a,b)$.
. **Asumsi:** kedua turunan parsial kontinu di $(a,b)$. Tulisan $o(d)$ berarti galat yang jauh lebih kecil dari jaraknya $d$: galat dibagi $d$ menuju nol kalau $d\to0$. ¦ **Assumption:** both partial derivatives are continuous at $(a,b)$. The notation $o(d)$ means an error much smaller than the distance $d$: the error divided by $d$ goes to zero as $d\to0$.
. **Langkah 1: berjalan dalam dua langkah.** Mula-mula ke utara, lalu ke timur: ¦ **Step 1: walk in two steps.** First north, then east:
= f(a+h,b+k)-f(a,b)=[f(a+h,b+k)-f(a,b+k)]+[f(a,b+k)-f(a,b)]
. **Langkah 2: [teorema nilai rata-rata](#/math/lessons/ka-nilai-rata).** Di setiap kurung hanya satu variabel yang berubah. Jadi yang pertama sama dengan $f_x(\xi,b+k)\,h$ untuk suatu $\xi$ di antara $a$ dan $a+h$, dan yang kedua $f_y(a,\eta)\,k$ untuk suatu $\eta$ di antara $b$ dan $b+k$. ¦ **Step 2: the [mean value theorem](#/math/lessons/ka-nilai-rata).** In each bracket only one variable changes. So the first equals $f_x(\xi,b+k)\,h$ for some $\xi$ between $a$ and $a+h$, and the second $f_y(a,\eta)\,k$ for some $\eta$ between $b$ and $b+k$.
. **Langkah 3: pakai kekontinuan.** Titik-titik itu mendekati $(a,b)$, jadi kedua turunannya sama dengan $f_x(a,b)$ dan $f_y(a,b)$ ditambah galat yang menuju nol. Galat itu dikalikan $h$ dan $k$, yang tidak lebih besar dari $\sqrt{h^2+k^2}$. $\blacksquare$ ¦ **Step 3: use continuity.** Those points approach $(a,b)$, so the two derivatives equal $f_x(a,b)$ and $f_y(a,b)$ plus errors that go to zero. Those errors are multiplied by $h$ and $k$, which are no larger than $\sqrt{h^2+k^2}$. $\blacksquare$
. **Artinya.** Di dekat satu titik, permukaan yang mulus tampak datar, seperti Bumi di sekitar rumahmu. Dua bilangan sudah cukup untuk menggambarkan kemiringannya ke **semua** arah. ¦ **What it means.** Near one point a smooth surface looks flat, like the Earth around your house. Two numbers are enough to describe its slope in **all** directions.
. **Batas berlakunya:** turunan parsial yang hanya "ada" tidak cukup. Fungsi $f=\frac{xy}{x^2+y^2}$ (dan nol di titik asal) punya $f_x=f_y=0$ di titik asal, tetapi ia bahkan tidak kontinu di sana: di seluruh garis $y=x$ nilainya $\frac12$. ¦ **Where it stops:** partial derivatives that merely "exist" are not enough. The function $f=\frac{xy}{x^2+y^2}$ (and zero at the origin) has $f_x=f_y=0$ at the origin, but it is not even continuous there: along the whole line $y=x$ its value is $\frac12$.
}
: Bidang singgung ¦ Tangent plane :: bidang yang paling cocok dengan permukaan $z=f(x,y)$ di dekat titik $(a,b)$, yaitu $z=f(a,b)+f_x\,(x-a)+f_y\,(y-b)$. Vektor normalnya $(f_x,f_y,-1)$. ¦ the plane that fits the surface $z=f(x,y)$ best near the point $(a,b)$, namely $z=f(a,b)+f_x\,(x-a)+f_y\,(y-b)$. Its normal vector is $(f_x,f_y,-1)$.
: Diferensial total ¦ Total differential :: tulisan singkat untuk hampiran linear, $df=f_x\,dx+f_y\,dy$. Di sini $dx$ dan $dy$ perubahan kecil kedua variabel, dan $df$ perubahan $f$ yang diakibatkannya. ¦ the short way to write the linear approximation, $df=f_x\,dx+f_y\,dy$. Here $dx$ and $dy$ are small changes of the two variables, and $df$ the change of $f$ they cause.
{= Tentukan bidang singgung permukaan $z=x^2y+y^3$ di $(1,2)$, lalu pakai bidang itu untuk menaksir nilainya di $(1.02,\ 1.97)$. ¦ Find the tangent plane of the surface $z=x^2y+y^3$ at $(1,2)$, then use that plane to estimate the value at $(1.02,\ 1.97)$.
. **Nilai dan turunannya.** Di $(1,2)$: $f=2+8=10$, $f_x=2xy=4$ dan $f_y=x^2+3y^2=13$. ¦ **The value and derivatives.** At $(1,2)$: $f=2+8=10$, $f_x=2xy=4$ and $f_y=x^2+3y^2=13$.
. **Bidangnya.** $z=10+4(x-1)+13(y-2)$. ¦ **The plane.** It is $z=10+4(x-1)+13(y-2)$.
. **Taksirannya.** Langkahnya $h=0.02$ dan $k=-0.03$, jadi $10+4\cdot0.02-13\cdot0.03=10+0.08-0.39=9.69$. Nilai yang sebenarnya 9.695. ¦ **The estimate.** The steps are $h=0.02$ and $k=-0.03$, so $10+4\cdot0.02-13\cdot0.03=10+0.08-0.39=9.69$. The true value is 9.695.
}
# Rambatan galat ¦ Propagation of error
. Setiap hasil ukur punya galat. Kalau sebuah besaran dihitung dari dua hasil ukur, diferensial total memberi tahu seberapa besar galat masing-masing diteruskan: turunan parsial adalah faktor penerusnya. ¦ Every measurement has an error. If a quantity is computed from two measurements, the total differential tells how much of each error is passed on: the partial derivative is the factor.
{= Dua [resistor paralel](#/circuits/lessons/ohm-seri-paralel) punya hambatan 100 Ω dengan toleransi 1%, dan 300 Ω dengan toleransi 5%. Toleransi berarti seberapa jauh nilai aslinya boleh menyimpang. Berapa toleransi gabungannya? ¦ Two [resistors in parallel](#/circuits/lessons/ohm-seri-paralel) have 100 Ω with a tolerance of 1%, and 300 Ω with a tolerance of 5%. The tolerance is how far the real value may deviate. What is the tolerance of the pair?
. **Hambatan gabungannya.** $R=\frac{R_1R_2}{R_1+R_2}=75$ Ω. ¦ **The combined resistance.** $R=\frac{R_1R_2}{R_1+R_2}=75$ Ω.
. **Faktor penerusnya.** Aturan hasil bagi memberi $\frac{\partial R}{\partial R_1}=\frac{R_2^2}{(R_1+R_2)^2}=\frac{R^2}{R_1^2}=0.5625$, dan dengan cara yang sama $\frac{\partial R}{\partial R_2}=\frac{R^2}{R_2^2}=0.0625$. ¦ **The factors.** The quotient rule gives $\frac{\partial R}{\partial R_1}=\frac{R_2^2}{(R_1+R_2)^2}=\frac{R^2}{R_1^2}=0.5625$, and in the same way $\frac{\partial R}{\partial R_2}=\frac{R^2}{R_2^2}=0.0625$.
. **Kasus terburuk.** Penyimpangannya 1 Ω dan 15 Ω, ke arah yang sama: $0.5625\cdot1+0.0625\cdot15=1.5$ Ω, yaitu 2% dari 75 Ω. ¦ **The worst case.** The deviations are 1 Ω and 15 Ω, in the same direction: $0.5625\cdot1+0.0625\cdot15=1.5$ Ω, which is 2% of 75 Ω.
. **Kalau galatnya acak.** Dua galat acak yang tidak saling bergantung kadang saling menghapus. Yang dijumlahkan adalah kuadratnya: $\sqrt{0.5625^2+0.9375^2}=1.09$ Ω. ¦ **If the errors are random.** Two random errors that do not depend on each other sometimes cancel. What adds up is their squares: $\sqrt{0.5625^2+0.9375^2}=1.09$ Ω.
}
# Turunan campuran ¦ Mixed derivatives
. Turunan parsial bisa diturunkan lagi. $f_{xx}$ berarti dua kali terhadap $x$. $f_{xy}$ berarti pertama terhadap $x$, lalu terhadap $y$: seberapa cepat kemiringan ke timur berubah kalau kita berjalan ke utara. Apakah urutannya penting? ¦ A partial derivative can be differentiated again. $f_{xx}$ means twice with respect to $x$. $f_{xy}$ means first with respect to $x$, then to $y$: how fast the slope to the east changes when we walk north. Does the order matter?
{! (Teorema Clairaut) Kalau $f_{xy}$ dan $f_{yx}$ kontinu, keduanya sama. ¦ (Clairaut’s theorem) If $f_{xy}$ and $f_{yx}$ are continuous, they are equal.
. **Asumsi:** kedua turunan campuran ada dan kontinu di sekitar $(a,b)$. ¦ **Assumption:** both mixed derivatives exist and are continuous near $(a,b)$.
. **Langkah 1: gabungan empat titik sudut.** Ambil persegi panjang kecil dengan sisi $h$ dan $k$, dan hitung ¦ **Step 1: a combination of four corners.** Take a small rectangle with sides $h$ and $k$, and compute
= \Delta=f(a+h,b+k)-f(a+h,b)-f(a,b+k)+f(a,b)
. **Langkah 2: kelompokkan menurut $x$.** Dengan $g(x)=f(x,b+k)-f(x,b)$ berlaku $\Delta=g(a+h)-g(a)$. Teorema nilai rata-rata, dua kali, memberi $\Delta=h\,g'(\xi)=h\,[f_x(\xi,b+k)-f_x(\xi,b)]=hk\,f_{xy}(\xi,\eta)$. ¦ **Step 2: group by $x$.** With $g(x)=f(x,b+k)-f(x,b)$ we have $\Delta=g(a+h)-g(a)$. The mean value theorem, used twice, gives $\Delta=h\,g'(\xi)=h\,[f_x(\xi,b+k)-f_x(\xi,b)]=hk\,f_{xy}(\xi,\eta)$.
. **Langkah 3: kelompokkan menurut $y$.** Keempat suku yang sama, dalam urutan yang lain, memberi $\Delta=hk\,f_{yx}(\xi',\eta')$. ¦ **Step 3: group by $y$.** The same four terms in the other order give $\Delta=hk\,f_{yx}(\xi',\eta')$.
. **Langkah 4: kecilkan persegi panjangnya.** Bagi dengan $hk$. Kalau $h,k\to0$, kedua titik mendekati $(a,b)$, dan karena kontinu $f_{xy}(a,b)=f_{yx}(a,b)$. $\blacksquare$ ¦ **Step 4: shrink the rectangle.** Divide by $hk$. As $h,k\to0$, both points approach $(a,b)$, and by continuity $f_{xy}(a,b)=f_{yx}(a,b)$. $\blacksquare$
. **Artinya.** Kalau diketahui dua fungsi $M$ dan $N$, dan $M\,dx+N\,dy$ adalah diferensial total dari suatu $f$, maka $M=f_x$ dan $N=f_y$, jadi $M_y=N_x$. Itu uji untuk medan gaya yang punya energi potensial, dan sumber relasi Maxwell di termodinamika. ¦ **What it means.** If two functions $M$ and $N$ are given, and $M\,dx+N\,dy$ is the total differential of some $f$, then $M=f_x$ and $N=f_y$, so $M_y=N_x$. That is the test for force fields with a potential energy, and the source of the Maxwell relations in thermodynamics.
. **Batas berlakunya:** $f=xy\frac{x^2-y^2}{x^2+y^2}$ punya $f_{xy}(0,0)=-1$ dan $f_{yx}(0,0)=1$, karena turunan keduanya tidak kontinu di titik asal. ¦ **Where it stops:** $f=xy\frac{x^2-y^2}{x^2+y^2}$ has $f_{xy}(0,0)=-1$ and $f_{yx}(0,0)=1$, because its second derivatives are not continuous at the origin.
}
# Ringkasan ¦ Summary
| Lambang ¦ Symbol | Artinya ¦ Meaning |
| $f_x$, $\frac{\partial f}{\partial x}$ | Turunan terhadap $x$ dengan $y$ tetap ¦ Derivative with respect to $x$ with $y$ constant |
| $df=f_x\,dx+f_y\,dy$ | Perubahan $f$ untuk langkah yang kecil ¦ Change of $f$ for small steps |
| $(f_x,f_y,-1)$ | Normal bidang singgung ¦ Normal of the tangent plane |
| $f_{xy}=f_{yx}$ | Berlaku kalau keduanya kontinu ¦ Holds if both are continuous |
| $M_y=N_x$ | Syarat supaya $M\,dx+N\,dy$ berasal dari sebuah $f$ ¦ Condition for $M\,dx+N\,dy$ to come from an $f$ |
# Tantangan ¦ Challenges
{ **Persamaan Laplace.** Buktikan bahwa $u=\ln\sqrt{x^2+y^2}$ dan $u=\arctan\frac yx$ memenuhi persamaan Laplace $u_{xx}+u_{yy}=0$. Mengapa ini penting untuk listrik? ¦ **Laplace’s equation.** Prove that $u=\ln\sqrt{x^2+y^2}$ and $u=\arctan\frac yx$ satisfy Laplace’s equation $u_{xx}+u_{yy}=0$. Why does this matter for electricity?
. **Yang pertama.** Tulis $r^2=x^2+y^2$, jadi $u=\frac12\ln(x^2+y^2)$ dan $u_x=\frac x{r^2}$. Aturan hasil bagi memberi $u_{xx}=\frac{r^2-2x^2}{r^4}$. Karena simetris, $u_{yy}=\frac{r^2-2y^2}{r^4}$. Jumlahnya $\frac{2r^2-2r^2}{r^4}=0$. ¦ **The first.** Write $r^2=x^2+y^2$, so $u=\frac12\ln(x^2+y^2)$ and $u_x=\frac x{r^2}$. The quotient rule gives $u_{xx}=\frac{r^2-2x^2}{r^4}$. By symmetry $u_{yy}=\frac{r^2-2y^2}{r^4}$. The sum is $\frac{2r^2-2r^2}{r^4}=0$.
. **Yang kedua.** $u_x=-\frac y{r^2}$ dan $u_y=\frac x{r^2}$, jadi $u_{xx}=\frac{2xy}{r^4}$ dan $u_{yy}=-\frac{2xy}{r^4}$. $\blacksquare$ ¦ **The second.** $u_x=-\frac y{r^2}$ and $u_y=\frac x{r^2}$, so $u_{xx}=\frac{2xy}{r^4}$ and $u_{yy}=-\frac{2xy}{r^4}$. $\blacksquare$
. **Artinya.** Potensial listrik di ruang tanpa muatan memenuhi persamaan ini. Yang pertama potensial di sekitar kawat bermuatan, seperti di kabel koaksial. Yang kedua potensial di antara dua pelat yang membentuk sudut. ¦ **What it means.** The electric potential in space without charge satisfies this equation. The first is the potential around a charged wire, as in a coaxial cable. The second is the potential between two plates at an angle.
}
{ **Tiga turunan dan sebuah tanda minus.** Untuk gas ideal berlaku $pV=nRT$, dengan $p$ tekanan, $V$ volume, $T$ suhu, dan $nR$ sebuah tetapan. Huruf di bawah kurung menunjukkan besaran yang dibekukan. Hitung $\left(\frac{\partial p}{\partial V}\right)_T\left(\frac{\partial V}{\partial T}\right)_p\left(\frac{\partial T}{\partial p}\right)_V$, lalu buktikan hasilnya untuk hubungan $F(p,V,T)=0$ apa pun. ¦ **Three derivatives and a minus sign.** An ideal gas obeys $pV=nRT$, with $p$ the pressure, $V$ the volume, $T$ the temperature, and $nR$ a constant. The letter below a bracket shows which quantity is frozen. Compute $\left(\frac{\partial p}{\partial V}\right)_T\left(\frac{\partial V}{\partial T}\right)_p\left(\frac{\partial T}{\partial p}\right)_V$, then prove the result for any relation $F(p,V,T)=0$.
. **Gas ideal.** Ketiga turunannya $-\frac{nRT}{V^2}$, $\frac{nR}p$ dan $\frac V{nR}$. Hasil kalinya $-\frac{nRT}{pV}=-1$, bukan $+1$. ¦ **The ideal gas.** The three derivatives are $-\frac{nRT}{V^2}$, $\frac{nR}p$ and $\frac V{nR}$. Their product is $-\frac{nRT}{pV}=-1$, not $+1$.
. **Umumnya.** Kalau $T$ tetap, $0=dF=F_p\,dp+F_V\,dV$, jadi $\left(\frac{\partial p}{\partial V}\right)_T=-\frac{F_V}{F_p}$. Dua yang lain didapat dengan memutar hurufnya. Hasil kalinya punya tiga tanda minus, dan semua turunan $F$ saling menghapus. $\blacksquare$ Jadi turunan parsial bukan pecahan yang boleh dicoret. ¦ **In general.** If $T$ is constant, $0=dF=F_p\,dp+F_V\,dV$, so $\left(\frac{\partial p}{\partial V}\right)_T=-\frac{F_V}{F_p}$. The other two follow by rotating the letters. The product has three minus signs, and all derivatives of $F$ cancel. $\blacksquare$ So partial derivatives are not fractions that may be cancelled.
}
{ **Terbatas di mana-mana** (dari Putnam 2010 A3). Fungsi $h(x,y)$ terbatas di seluruh bidang: ada bilangan $M$ dengan $|h|\le M$ di mana-mana. Ia juga memenuhi $h=a\,h_x+b\,h_y$, dengan $a$ dan $b$ tetapan. Buktikan bahwa $h=0$ di mana-mana. ¦ **Bounded everywhere** (after Putnam 2010 A3). A function $h(x,y)$ is bounded on the whole plane: there is a number $M$ with $|h|\le M$ everywhere. It also satisfies $h=a\,h_x+b\,h_y$, with constants $a$ and $b$. Prove that $h=0$ everywhere.
. **Ikuti $h$ di sepanjang satu garis.** Ambil titik $(x_0,y_0)$ mana pun, dan sebut $g(t)=h(x_0+at,\ y_0+bt)$. Dalam waktu $dt$ langkahnya $a\,dt$ dan $b\,dt$, jadi menurut hampiran linear $g'=a\,h_x+b\,h_y=g$. ¦ **Follow $h$ along one line.** Take any point $(x_0,y_0)$, and call $g(t)=h(x_0+at,\ y_0+bt)$. In the time $dt$ the steps are $a\,dt$ and $b\,dt$, so by the linear approximation $g'=a\,h_x+b\,h_y=g$.
. **Kesimpulannya.** Fungsi dengan $g'=g$ adalah $g=g(0)e^t$. Itu tumbuh tanpa batas kalau $t\to\infty$, kecuali kalau $g(0)=0$. Jadi $h(x_0,y_0)=0$, dan titik itu kita pilih sembarang. $\blacksquare$ ¦ **The conclusion.** A function with $g'=g$ is $g=g(0)e^t$. It grows without bound as $t\to\infty$, unless $g(0)=0$. So $h(x_0,y_0)=0$, and we chose that point freely. $\blacksquare$
. Mengubah sebuah persamaan dengan turunan parsial menjadi persamaan biasa di sepanjang kurva disebut **metode karakteristik**. ¦ Turning an equation with partial derivatives into an ordinary one along curves is called the **method of characteristics**.
}
? Diketahui $f=x^3y-e^{xy}$. Apa $f_x$? ¦ Given is $f=x^3y-e^{xy}$. What is $f_x$?
+ $3x^2y-ye^{xy}$
- $3x^2y-e^{xy}$
- $x^3-xe^{xy}$
- $3x^2-ye^{xy}$
^ $y$ dianggap sebagai bilangan. Turunan $x^3y$ adalah $3x^2y$, dan turunan $e^{xy}$ mendapat faktor $y$ dari aturan rantai. ¦ $y$ is treated as a number. The derivative of $x^3y$ is $3x^2y$, and that of $e^{xy}$ gets a factor $y$ from the chain rule.
? Apa vektor normal bidang singgung pada permukaan $z=f(x,y)$? ¦ What is a normal vector of the tangent plane to the surface $z=f(x,y)$?
+ $(f_x,f_y,-1)$
- $(f_x,f_y,1)$
- $(1,1,f_xf_y)$
- $(f_y,f_x,0)$
^ Di bidang itu berlaku $f_x\,dx+f_y\,dy-dz=0$. Itu hasil kali titik dari $(f_x,f_y,-1)$ dengan langkah $(dx,dy,dz)$. ¦ In that plane $f_x\,dx+f_y\,dy-dz=0$. That is the dot product of $(f_x,f_y,-1)$ with the step $(dx,dy,dz)$.
? Volume sebuah silinder adalah $V=\pi r^2h$. Jari-jari $r$ naik 1% dan tinggi $h$ turun 2%. Apa yang terjadi dengan $V$? ¦ The volume of a cylinder is $V=\pi r^2h$. The radius $r$ grows by 1% and the height $h$ falls by 2%. What happens to $V$?
+ Kira-kira tetap ¦ It stays about the same
- Turun kira-kira 1% ¦ It falls by about 1%
- Naik kira-kira 3% ¦ It grows by about 3%
- Naik kira-kira 1% ¦ It grows by about 1%
^ Dari diferensial total $\frac{dV}V=2\frac{dr}r+\frac{dh}h=2\cdot1\%-2\%=0$. ¦ From the total differential $\frac{dV}V=2\frac{dr}r+\frac{dh}h=2\cdot1\%-2\%=0$.
? Adakah fungsi $f$ dengan $f_x=y$ dan $f_y=2x$? ¦ Is there a function $f$ with $f_x=y$ and $f_y=2x$?
+ Tidak ada fungsi seperti itu ¦ There is no such function
- Ada, yaitu $2xy$ ¦ Yes, namely $2xy$
- Ada, yaitu $xy+x^2$ ¦ Yes, namely $xy+x^2$
- Ada, yaitu $xy$ ¦ Yes, namely $xy$
^ Turunan campurannya harus sama, tetapi di sini $f_{xy}=1$ dan $f_{yx}=2$. ¦ The mixed derivatives must agree, but here $f_{xy}=1$ and $f_{yx}=2$.
? Di seluruh bidang berlaku $f_x=f_y=0$. Apa yang kita ketahui tentang $f$? ¦ On the whole plane $f_x=f_y=0$. What do we know about $f$?
+ $f$ konstan ¦ $f$ is constant
- $f$ sama dengan nol ¦ $f$ equals zero
- $f$ linear dan tidak konstan ¦ $f$ is linear and not constant
- Tidak ada yang bisa disimpulkan ¦ Nothing can be concluded
^ Dari satu titik ke titik lain kita bisa berjalan dalam dua langkah, dan di masing-masing nilainya tidak berubah. ¦ From one point to another we can walk in two steps, and on each of them the value does not change.
? Persamaan apa yang dipenuhi $f=\sin(x-ct)$, dengan $c$ sebuah tetapan? ¦ Which equation does $f=\sin(x-ct)$ satisfy, with $c$ a constant?
+ $f_{tt}=c^2f_{xx}$
- $f_t=cf_x$
- $f_{tt}=-c^2f_{xx}$
- $f_t=c^2f_{xx}$
^ $f_{tt}=-c^2\sin(x-ct)$ dan $f_{xx}=-\sin(x-ct)$. Ini persamaan gelombang. Yang kedua salah tandanya: $f_t=-cf_x$. ¦ $f_{tt}=-c^2\sin(x-ct)$ and $f_{xx}=-\sin(x-ct)$. This is the wave equation. The second option has the wrong sign: $f_t=-cf_x$.
`),

lesson('mv-ekstrem', 'mv-turunan', 'Maksimum, minimum, dan kuadrat terkecil ¦ Maxima, minima and least squares', 'Bab ini menjelaskan cara mencari nilai terbesar dan terkecil dari fungsi dua variabel, mengapa ada titik pelana, dan cara menarik garis terbaik lewat data pengukuran. ¦ This chapter explains how to find the largest and smallest values of a function of two variables, why saddle points exist, and how to draw the best line through measured data.', String.raw`
. Di puncak gunung tanahnya mendatar ke segala arah. Di dasar danau juga. Tetapi ada tempat ketiga yang mendatar: celah di antara dua gunung. Dari sana tanahnya naik ke kedua gunung dan turun ke kedua lembah. Bentuknya seperti pelana kuda. Fungsi satu variabel tidak punya titik seperti ini. ¦ On the top of a mountain the ground is level in all directions. At the bottom of a lake it is too. But there is a third kind of level place: the pass between two mountains. From there the ground rises towards both mountains and falls towards both valleys. Its shape is that of a saddle. Functions of one variable have no such point.
: Titik kritis ¦ Critical point :: titik dengan $f_x=f_y=0$, jadi dengan bidang singgung yang mendatar. ($f_x$ dan $f_y$ adalah [turunan parsial](#/math/lessons/mv-parsial).) ¦ a point with $f_x=f_y=0$, so with a level tangent plane. ($f_x$ and $f_y$ are the [partial derivatives](#/math/lessons/mv-parsial).)
: Titik pelana ¦ Saddle point :: titik kritis yang bukan maksimum dan bukan minimum: ke satu arah $f$ naik, ke arah lain $f$ turun. ¦ a critical point that is neither a maximum nor a minimum: in one direction $f$ rises, in another it falls.
. Setiap maksimum atau minimum di **dalam** daerahnya adalah titik kritis. Kalau tidak, kita bisa berjalan sedikit ke arah yang naik atau turun. Kebalikannya tidak benar, dan untuk memutuskan jenisnya kita harus melihat turunan kedua. ¦ Every maximum or minimum **inside** the region is a critical point. Otherwise we could walk a little in a rising or falling direction. The converse is not true, and to decide the kind we must look at the second derivatives.
# Uji Hessian ¦ The Hessian test
. Di dekat titik kritis suku linearnya nol, jadi bentuk permukaannya ditentukan suku kuadrat. Suku kuadrat yang paling umum adalah $Ah^2+2Bhk+Ck^2$, dengan $h$ dan $k$ langkah ke arah $x$ dan $y$. Gambar berikut menunjukkan nilainya ke semua arah. ¦ Near a critical point the linear terms are zero, so the shape of the surface is set by the quadratic terms. The most general quadratic terms are $Ah^2+2Bhk+Ck^2$, with $h$ and $k$ the steps in the $x$ and $y$ directions. The picture below shows their value in all directions.
& mv-hessian $x^2+axy+y^2$ di sepanjang lingkaran satuan. Begitu $a$ lewat 2, ada arah yang turun: titik pelana. ¦ $x^2+axy+y^2$ along the unit circle. Once $a$ passes 2, some directions go down: a saddle.
{! Di titik kritis, dengan $A=f_{xx}$, $B=f_{xy}$, $C=f_{yy}$ dan $D=AC-B^2$: kalau $D>0$ dan $A>0$ titik itu minimum lokal, kalau $D>0$ dan $A<0$ maksimum lokal, dan kalau $D<0$ titik pelana. ¦ At a critical point, with $A=f_{xx}$, $B=f_{xy}$, $C=f_{yy}$ and $D=AC-B^2$: if $D>0$ and $A>0$ the point is a local minimum, if $D>0$ and $A<0$ a local maximum, and if $D<0$ a saddle point.
. **Asumsi:** turunan kedua dan ketiga $f$ kontinu, dan $f_x=f_y=0$ di titik itu. ¦ **Assumption:** the second and third derivatives of $f$ are continuous, and $f_x=f_y=0$ at the point.
. **Langkah 1: suku kuadratnya.** Terapkan [hampiran kuadrat](#/math/lessons/ka-aproksimasi) pada $g(t)=f(a+th,\ b+tk)$, fungsi satu variabel di sepanjang satu arah. Turunan keduanya di $t=0$ adalah $Ah^2+2Bhk+Ck^2$. Jadi perubahan $f$ adalah $\Delta f\approx\frac12(Ah^2+2Bhk+Ck^2)$. ¦ **Step 1: the quadratic terms.** Apply the [quadratic approximation](#/math/lessons/ka-aproksimasi) to $g(t)=f(a+th,\ b+tk)$, a function of one variable along one direction. Its second derivative at $t=0$ is $Ah^2+2Bhk+Ck^2$. So the change of $f$ is $\Delta f\approx\frac12(Ah^2+2Bhk+Ck^2)$.
. **Langkah 2: lengkapkan kuadratnya**, untuk $A\ne0$: ¦ **Step 2: complete the square**, for $A\ne0$:
= \Delta f\approx\frac A2\left(h+\frac BAk\right)^2+\frac{D}{2A}k^2
. **Langkah 3: baca tandanya.** Kalau $D>0$, kedua suku bertanda sama dengan $A$, ke semua arah. Kalau $D<0$, tandanya berlawanan, jadi ada arah naik dan arah turun. Kalau $A=0$ dan $D<0$, bentuknya $2Bhk+Ck^2$ dengan $B\ne0$, yang juga berganti tanda. ¦ **Step 3: read the signs.** If $D>0$, both terms have the sign of $A$, in all directions. If $D<0$, the signs are opposite, so there is a direction up and a direction down. If $A=0$ and $D<0$, the form is $2Bhk+Ck^2$ with $B\ne0$, which changes sign too.
. **Langkah 4: suku yang diabaikan.** Galatnya sebanding dengan pangkat tiga jaraknya. Untuk $D>0$ suku kuadratnya paling sedikit suatu kelipatan dari $h^2+k^2$, jadi cukup dekat dengan titiknya galat itu kalah. $\blacksquare$ ¦ **Step 4: the neglected terms.** The error is proportional to the cube of the distance. For $D>0$ the quadratic terms are at least some multiple of $h^2+k^2$, so close enough to the point the error loses. $\blacksquare$
. **Batas berlakunya:** $D=0$ tidak memutuskan apa pun. $x^4+y^4$, $x^4-y^4$ dan $x^2$ semuanya punya $D=0$ di titik asal, dengan perilaku yang berbeda. Dengan lebih dari dua variabel, turunan kedua disusun dalam **matriks Hessian**, dan yang harus diperiksa adalah tanda semua [nilai eigennya](#/math/lessons/la-eigen). ¦ **Where it stops:** $D=0$ decides nothing. $x^4+y^4$, $x^4-y^4$ and $x^2$ all have $D=0$ at the origin, with different behaviour. With more than two variables the second derivatives are arranged in the **Hessian matrix**, and what must be checked is the sign of all its [eigenvalues](#/math/lessons/la-eigen).
}
{= Cari semua titik kritis $f=x^3+y^3-3xy$ dan tentukan jenisnya. ¦ Find all critical points of $f=x^3+y^3-3xy$ and determine their kinds.
. **Titik kritisnya.** $f_x=3x^2-3y=0$ dan $f_y=3y^2-3x=0$, jadi $y=x^2$ dan $x=y^2=x^4$. Maka $x=0$ atau $x=1$, dan titiknya $(0,0)$ dan $(1,1)$. ¦ **The critical points.** $f_x=3x^2-3y=0$ and $f_y=3y^2-3x=0$, so $y=x^2$ and $x=y^2=x^4$. So $x=0$ or $x=1$, and the points are $(0,0)$ and $(1,1)$.
. **Jenisnya.** $A=6x$, $C=6y$ dan $B=-3$, jadi $D=36xy-9$. Di titik asal $D=-9$: titik pelana. Di $(1,1)$ $D=27$ dan $A=6$: minimum lokal, dengan nilai $-1$. ¦ **Their kinds.** $A=6x$, $C=6y$ and $B=-3$, so $D=36xy-9$. At the origin $D=-9$: a saddle point. At $(1,1)$ $D=27$ and $A=6$: a local minimum, with the value $-1$.
. **Hati-hati.** Ini bukan minimum global, karena $f\to-\infty$ kalau $x\to-\infty$. ¦ **Careful.** This is not a global minimum, because $f\to-\infty$ as $x\to-\infty$.
}
. Uji ini hanya bicara tentang sekitar satu titik. Fungsi yang kontinu di daerah yang tertutup dan terbatas pasti punya nilai terbesar dan terkecil, tetapi sering di **tepi** daerahnya, tempat $f_x$ dan $f_y$ tidak harus nol. Jadi bandingkan nilai di titik-titik kritis dengan nilai di sepanjang tepi. ¦ This test speaks only about the surroundings of one point. A continuous function on a closed and bounded region always has a largest and a smallest value, but often on the **edge** of the region, where $f_x$ and $f_y$ need not be zero. So compare the values at the critical points with those along the edge.
# Kuadrat terkecil ¦ Least squares
. Pemakaian yang paling terkenal datang dari pengukuran. Kita punya $n$ titik data $(x_i,y_i)$ yang seharusnya terletak di sebuah garis, tetapi galat pengukuran membuatnya berserakan. Garis $y=mx+c$ mana yang paling cocok? ¦ The most famous use comes from measurement. We have $n$ data points $(x_i,y_i)$ that should lie on a line, but measurement errors scatter them. Which line $y=mx+c$ fits best?
: Kuadrat terkecil ¦ Least squares :: garis yang membuat jumlah kuadrat galat $S(m,c)=\sum(y_i-mx_i-c)^2$ sekecil mungkin. $y_i-mx_i-c$ adalah jarak tegak dari titik ke-$i$ ke garis itu, yang disebut **sisa** (residual). ¦ the line that makes the sum of squared errors $S(m,c)=\sum(y_i-mx_i-c)^2$ as small as possible. $y_i-mx_i-c$ is the vertical distance from the $i$th point to the line, called the **residual**.
. Di sini $m$ dan $c$ yang menjadi variabel, sedangkan datanya bilangan yang sudah diketahui. Rata-rata datanya kita tulis $\bar x=\frac1n\sum x_i$ dan $\bar y=\frac1n\sum y_i$. ¦ Here $m$ and $c$ are the variables, while the data are known numbers. We write the means of the data as $\bar x=\frac1n\sum x_i$ and $\bar y=\frac1n\sum y_i$.
{! Garis $y=mx+c$ yang meminimalkan $S=\sum(y_i-mx_i-c)^2$ punya $m=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2}$, dan melewati titik $(\bar x,\bar y)$. ¦ The line $y=mx+c$ that minimises $S=\sum(y_i-mx_i-c)^2$ has $m=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2}$, and passes through the point $(\bar x,\bar y)$.
. **Asumsi:** paling sedikit dua $x_i$ berbeda, dan yang dihitung sebagai galat adalah jarak **tegak**. ¦ **Assumption:** at least two of the $x_i$ differ, and what counts as the error is the **vertical** distance.
. **Langkah 1: turunkan terhadap $c$.** $S_c=-2\sum(y_i-mx_i-c)=0$ memberi $\bar y=m\bar x+c$. Jadi garisnya melewati $(\bar x,\bar y)$. ¦ **Step 1: differentiate with respect to $c$.** $S_c=-2\sum(y_i-mx_i-c)=0$ gives $\bar y=m\bar x+c$. So the line passes through $(\bar x,\bar y)$.
. **Langkah 2: turunkan terhadap $m$.** $S_m=-2\sum x_i(y_i-mx_i-c)=0$. Masukkan $c=\bar y-m\bar x$: ¦ **Step 2: differentiate with respect to $m$.** $S_m=-2\sum x_i(y_i-mx_i-c)=0$. Insert $c=\bar y-m\bar x$:
= \sum x_i\,[(y_i-\bar y)-m(x_i-\bar x)]=0
. **Langkah 3: ganti $x_i$ dengan $x_i-\bar x$.** Ini boleh, karena jumlah semua isi kurung siku nol, jadi mengurangkan $\bar x$ kali jumlah itu tidak mengubah apa pun. Selesaikan untuk $m$, dan rumusnya didapat. ¦ **Step 3: replace $x_i$ by $x_i-\bar x$.** This is allowed, because all the square brackets sum to zero, so subtracting $\bar x$ times that sum changes nothing. Solve for $m$, and the formula follows.
. **Langkah 4: ini memang minimum.** $S_{mm}=2\sum x_i^2>0$, dan $D=4\left(n\sum x_i^2-(\sum x_i)^2\right)=4n\sum(x_i-\bar x)^2>0$. $\blacksquare$ ¦ **Step 4: it is indeed a minimum.** $S_{mm}=2\sum x_i^2>0$, and $D=4\left(n\sum x_i^2-(\sum x_i)^2\right)=4n\sum(x_i-\bar x)^2>0$. $\blacksquare$
. **Batas berlakunya:** galatnya dikuadratkan, jadi satu titik yang jauh melenceng bisa menarik seluruh garisnya. Selalu gambar datanya dulu. Di [aljabar linear](#/math/lessons/la-proyeksi) masalah yang sama muncul sebagai proyeksi. ¦ **Where it stops:** the errors are squared, so one point that is far off can drag the whole line along. Always plot the data first. In [linear algebra](#/math/lessons/la-proyeksi) the same problem appears as a projection.
}
{= Cari garis terbaik lewat $(0,1)$, $(1,3)$, $(2,4)$ dan $(3,4)$. ¦ Find the best line through $(0,1)$, $(1,3)$, $(2,4)$ and $(3,4)$.
. **Rata-ratanya.** $\bar x=1.5$ dan $\bar y=3$. ¦ **The means.** They are $\bar x=1.5$ and $\bar y=3$.
. **Kemiringannya.** $\sum(x_i-\bar x)(y_i-\bar y)=(-1.5)(-2)+(-0.5)(0)+(0.5)(1)+(1.5)(1)=5$, dan $\sum(x_i-\bar x)^2=2.25+0.25+0.25+2.25=5$. Jadi $m=1$ dan $c=3-1.5=1.5$. ¦ **The slope.** $\sum(x_i-\bar x)(y_i-\bar y)=(-1.5)(-2)+(-0.5)(0)+(0.5)(1)+(1.5)(1)=5$, and $\sum(x_i-\bar x)^2=2.25+0.25+0.25+2.25=5$. So $m=1$ and $c=3-1.5=1.5$.
. **Sisanya.** $-0.5,\ 0.5,\ 0.5,\ -0.5$. Polanya melengkung: di tengah datanya di atas garis, di kedua ujungnya di bawah. Sebuah parabola mungkin lebih cocok. ¦ **The residuals.** $-0.5,\ 0.5,\ 0.5,\ -0.5$. The pattern is curved: in the middle the data lie above the line, at both ends below. A parabola may fit better.
}
# Ringkasan ¦ Summary
| Keadaan di titik kritis ¦ Situation at the critical point | Jenisnya ¦ Kind |
| $D=f_{xx}f_{yy}-f_{xy}^2>0$, $f_{xx}>0$ | Minimum lokal ¦ Local minimum |
| $D>0$, $f_{xx}<0$ | Maksimum lokal ¦ Local maximum |
| $D<0$ | Titik pelana ¦ Saddle point |
| $D=0$ | Belum diketahui ¦ Not yet known |
. Untuk nilai terbesar dan terkecil di sebuah daerah, periksa titik kritis di dalamnya **dan** seluruh tepinya. ¦ For the largest and smallest values on a region, check the critical points inside it **and** its whole edge.
# Tantangan ¦ Challenges
{ **Titik terdekat di sebuah permukaan.** Cari titik di permukaan $z^2=xy+4$ yang paling dekat dengan titik asal. Lalu lakukan yang sama untuk $z^2=xy-4$. ¦ **The nearest point of a surface.** Find the points of the surface $z^2=xy+4$ closest to the origin. Then do the same for $z^2=xy-4$.
. **Permukaan pertama.** Kuadrat jaraknya $x^2+y^2+z^2=x^2+y^2+xy+4$. Titik kritisnya hanya $(0,0)$, dengan $D=4-1=3>0$ dan $A=2>0$. Titik terdekatnya $(0,0,\pm2)$, dengan jarak 2. ¦ **The first surface.** The squared distance is $x^2+y^2+z^2=x^2+y^2+xy+4$. Its only critical point is $(0,0)$, with $D=4-1=3>0$ and $A=2>0$. The nearest points are $(0,0,\pm2)$, at distance 2.
. **Permukaan kedua.** Cara yang sama memberi $x=y=0$ lagi, tetapi di sana $z^2=-4$, yang mustahil. Permukaannya hanya ada kalau $xy\ge4$, dan minimumnya di tepi daerah itu, di $z=0$: $x=y=\pm2$, dengan jarak $2\sqrt2$. ¦ **The second surface.** The same method gives $x=y=0$ again, but there $z^2=-4$, which is impossible. The surface exists only where $xy\ge4$, and the minimum is on the edge of that region, at $z=0$: $x=y=\pm2$, at distance $2\sqrt2$.
}
{ **Satu lembah tanpa dasar.** Cari sebuah fungsi mulus di bidang yang punya hanya **satu** titik kritis, sebuah minimum lokal, tetapi tidak punya minimum global. Untuk satu variabel itu mustahil. ¦ **One valley without a bottom.** Find a smooth function on the plane with only **one** critical point, a local minimum, but no global minimum. With one variable that is impossible.
. **Calonnya.** $f=x^2+y^2(1+x)^3$. ¦ **The candidate.** Take $f=x^2+y^2(1+x)^3$.
. **Titik kritisnya.** $f_y=2y(1+x)^3=0$ berarti $y=0$ atau $x=-1$. $f_x=2x+3y^2(1+x)^2$. Kalau $x=-1$, $f_x=-2\ne0$. Kalau $y=0$, $f_x=2x$, jadi $x=0$. Hanya titik asal, dengan $D=4>0$ dan $A=2>0$: minimum lokal. ¦ **Its critical points.** $f_y=2y(1+x)^3=0$ means $y=0$ or $x=-1$. $f_x=2x+3y^2(1+x)^2$. If $x=-1$, $f_x=-2\ne0$. If $y=0$, $f_x=2x$, so $x=0$. Only the origin, with $D=4>0$ and $A=2>0$: a local minimum.
. **Tidak ada minimum global.** $f(-3,y)=9-8y^2\to-\infty$. $\blacksquare$ Dengan satu variabel, untuk turun lagi kita harus melewati sebuah puncak, dan itu titik kritis yang kedua. Di bidang kita bisa memutarinya. ¦ **No global minimum.** $f(-3,y)=9-8y^2\to-\infty$. $\blacksquare$ With one variable, to go down again we must cross a peak, which is a second critical point. In the plane we can walk around it.
}
{ **Pemetaan yang tidak pernah kembali** (dari Putnam 2018 B5). $\vec f$ memetakan setiap titik bidang ke sebuah titik bidang. Matriks turunannya $J$ (matriks Jacobi) berisi turunan parsial kedua komponennya. Di setiap titik berlaku $\vec v^TJ\vec v>0$ untuk semua vektor $\vec v\ne0$. Tulisan $\vec v^TJ\vec v$ berarti $\vec v\cdot(J\vec v)$. Buktikan bahwa dua titik yang berbeda selalu dipetakan ke dua titik yang berbeda. ¦ **A map that never returns** (after Putnam 2018 B5). $\vec f$ maps every point of the plane to a point of the plane. Its derivative matrix $J$ (the Jacobian matrix) holds the partial derivatives of its two components. At every point $\vec v^TJ\vec v>0$ for all vectors $\vec v\ne0$. The notation $\vec v^TJ\vec v$ means $\vec v\cdot(J\vec v)$. Prove that two different points are always mapped to two different points.
. **Berjalan dari satu titik ke yang lain.** Untuk $p\ne q$ ambil $\vec v=q-p$, dan $\phi(t)=\vec v\cdot\vec f(p+t\vec v)$ untuk $0\le t\le1$. Turunannya $\phi'(t)=\vec v^TJ\vec v>0$. ¦ **Walk from one point to the other.** For $p\ne q$ take $\vec v=q-p$, and $\phi(t)=\vec v\cdot\vec f(p+t\vec v)$ for $0\le t\le1$. Its derivative is $\phi'(t)=\vec v^TJ\vec v>0$.
. **Kesimpulannya.** $\phi(1)>\phi(0)$, jadi $\vec v\cdot(\vec f(q)-\vec f(p))>0$. Kedua bayangannya tidak mungkin sama. $\blacksquare$ ¦ **The conclusion.** $\phi(1)>\phi(0)$, so $\vec v\cdot(\vec f(q)-\vec f(p))>0$. The two images cannot be equal. $\blacksquare$
. **Syarat yang lebih lemah tidak cukup.** $(e^x\cos y,\ e^x\sin y)$ punya $\det J=e^{2x}>0$ di mana-mana, tetapi nilainya berulang setiap $y$ bertambah $2\pi$. ¦ **A weaker condition is not enough.** $(e^x\cos y,\ e^x\sin y)$ has $\det J=e^{2x}>0$ everywhere, but its values repeat whenever $y$ grows by $2\pi$.
}
? Jenis titik apa titik asal untuk $f=x^2-6xy+y^2$? ¦ What kind of point is the origin for $f=x^2-6xy+y^2$?
+ Titik pelana ¦ A saddle point
- Minimum ¦ A minimum
- Maksimum ¦ A maximum
- Tidak bisa ditentukan dengan uji ini ¦ This test cannot decide
^ $D=2\cdot2-(-6)^2=4-36<0$. Di arah $y=x$ nilainya $-4x^2$, jadi memang turun. ¦ $D=2\cdot2-(-6)^2=4-36<0$. In the direction $y=x$ its value is $-4x^2$, so it does go down.
? Jenis titik apa titik asal untuk $f=xy$? ¦ What kind of point is the origin for $f=xy$?
+ Titik pelana ¦ A saddle point
- Minimum ¦ A minimum
- Maksimum ¦ A maximum
- Bukan titik kritis ¦ Not a critical point
^ $f$ naik di sepanjang $y=x$ dan turun di sepanjang $y=-x$. ¦ $f$ rises along $y=x$ and falls along $y=-x$.
? Di sebuah titik kritis $D=0$. Apa artinya? ¦ At a critical point $D=0$. What does this mean?
+ Uji ini tidak bisa memutuskan jenisnya ¦ This test cannot decide its kind
- Titik itu titik pelana ¦ The point is a saddle
- Titik itu minimum ¦ The point is a minimum
- Titik itu bukan titik kritis ¦ The point is not critical
^ Suku kuadratnya nol ke paling sedikit satu arah, jadi suku yang lebih tinggi yang menentukan. ¦ The quadratic terms vanish in at least one direction, so higher terms decide.
? Berapa nilai terkecil dari $x^2+y^2-2x+4y$? ¦ What is the smallest value of $x^2+y^2-2x+4y$?
+ $-5$
- 0
- $-4$
- $-1$
^ Lengkapkan kuadratnya: $(x-1)^2+(y+2)^2-5$. Minimumnya di $(1,-2)$. ¦ Complete the squares: $(x-1)^2+(y+2)^2-5$. The minimum is at $(1,-2)$.
? Titik apa yang selalu dilewati garis kuadrat terkecil? ¦ Which point does the least-squares line always pass through?
+ $(\bar x,\bar y)$
- $(0,0)$
- Titik data yang pertama ¦ The first data point
- Median dari datanya ¦ The median of the data
^ Itu isi persamaan $S_c=0$: jumlah semua sisa nol, jadi $\bar y=m\bar x+c$. ¦ That is what $S_c=0$ says: the residuals sum to zero, so $\bar y=m\bar x+c$.
? Berapa nilai terbesar $x+y$ di segitiga $x\ge0$, $y\ge0$, $x+2y\le4$? ¦ What is the largest value of $x+y$ on the triangle $x\ge0$, $y\ge0$, $x+2y\le4$?
+ 4, di sudut $(4,0)$ ¦ 4, at the corner $(4,0)$
- 2, di sudut $(0,2)$ ¦ 2, at the corner $(0,2)$
- 3, di tengah sisi miringnya ¦ 3, in the middle of the slanted side
- Tidak ada, karena $f_x\ne0$ ¦ There is none, because $f_x\ne0$
^ Fungsi linear tidak punya titik kritis, jadi nilai terbesarnya di tepi, dan di sepanjang setiap sisi di salah satu sudutnya. ¦ A linear function has no critical point, so its largest value is on the edge, and along each side at one of the corners.
`),

lesson('mv-gradien', 'mv-turunan', 'Aturan rantai dan gradien ¦ The chain rule and the gradient', 'Bab ini menggabungkan semua turunan parsial dalam satu vektor, gradien. Ia menunjuk ke arah tempat fungsi naik paling cepat, dan tegak lurus pada garis konturnya. ¦ This chapter combines all the partial derivatives into one vector, the gradient. It points in the direction in which the function rises fastest, and is perpendicular to its contour lines.', String.raw`
. Suhu berbeda di setiap tempat di sebuah ruangan, dan kamu berjalan di dalamnya. Seberapa cepat suhu yang **kamu** rasakan berubah? Itu bergantung pada dua hal: bagaimana suhunya berbeda dari tempat ke tempat, dan ke mana serta seberapa cepat kamu berjalan. ¦ The temperature differs from place to place in a room, and you walk through it. How fast does the temperature **you** feel change? That depends on two things: how the temperature differs from place to place, and where and how fast you walk.
: Gradien ¦ Gradient :: vektor yang komponennya [turunan-turunan parsial](#/math/lessons/mv-parsial) dari $f$, ditulis $\nabla f=(f_x,f_y,f_z)$. Lambang $\nabla$ dibaca "nabla". Di bidang ia punya dua komponen. ¦ the vector whose components are the [partial derivatives](#/math/lessons/mv-parsial) of $f$, written $\nabla f=(f_x,f_y,f_z)$. The symbol $\nabla$ is read "nabla". In the plane it has two components.
. Letakmu kita tulis $\vec r(t)=(x(t),y(t),z(t))$, dan kecepatanmu $\vec v=(\dot x,\dot y,\dot z)$, dengan titik untuk turunan terhadap waktu. ¦ We write your position as $\vec r(t)=(x(t),y(t),z(t))$, and your velocity as $\vec v=(\dot x,\dot y,\dot z)$, with a dot for the derivative with respect to time.
{! (Aturan rantai) $\frac{d}{dt}f(\vec r(t))=f_x\dot x+f_y\dot y+f_z\dot z=\nabla f\cdot\vec v$. ¦ (The chain rule) $\frac{d}{dt}f(\vec r(t))=f_x\dot x+f_y\dot y+f_z\dot z=\nabla f\cdot\vec v$.
. **Asumsi:** turunan parsial $f$ kontinu, dan $\vec r(t)$ bisa diturunkan. ¦ **Assumption:** the partial derivatives of $f$ are continuous, and $\vec r(t)$ can be differentiated.
. **Langkah 1: satu langkah kecil.** Dalam waktu $\Delta t$ kamu berpindah $\Delta\vec r=(\Delta x,\Delta y,\Delta z)$. Hampiran linear memberi $\Delta f=f_x\Delta x+f_y\Delta y+f_z\Delta z$, ditambah galat yang jauh lebih kecil dari $|\Delta\vec r|$. ¦ **Step 1: one small step.** In the time $\Delta t$ you move by $\Delta\vec r=(\Delta x,\Delta y,\Delta z)$. The linear approximation gives $\Delta f=f_x\Delta x+f_y\Delta y+f_z\Delta z$, plus an error much smaller than $|\Delta\vec r|$.
. **Langkah 2: bagi dengan $\Delta t$.** Suku-suku pertamanya menjadi $f_x\dot x+f_y\dot y+f_z\dot z$. Galatnya menjadi $\frac{\text{error}}{|\Delta\vec r|}\cdot\frac{|\Delta\vec r|}{\Delta t}$. Faktor pertama menuju nol, dan yang kedua menuju kelajuanmu, jadi hasil kalinya menuju nol. $\blacksquare$ ¦ **Step 2: divide by $\Delta t$.** The first terms become $f_x\dot x+f_y\dot y+f_z\dot z$. The error becomes $\frac{\text{error}}{|\Delta\vec r|}\cdot\frac{|\Delta\vec r|}{\Delta t}$. The first factor goes to zero, and the second to your speed, so the product goes to zero. $\blacksquare$
. **Batas berlakunya:** kalau suhunya sendiri juga berubah dengan waktu, tambahkan $\frac{\partial f}{\partial t}$. Di mekanika fluida jumlahnya disebut **turunan material**. ¦ **Where it stops:** if the temperature itself also changes with time, add $\frac{\partial f}{\partial t}$. In fluid mechanics the sum is called the **material derivative**.
}
# Arah yang paling curam ¦ The steepest direction
. Aturan rantai menjawab juga pertanyaan dari bab turunan parsial: seberapa curam bukitnya ke arah **mana pun**? Cukup berjalan dengan kelajuan 1 ke arah itu. ¦ The chain rule also answers the question left open in the chapter on partial derivatives: how steep is the hill in **any** direction? Just walk with speed 1 in that direction.
: Turunan berarah ¦ Directional derivative :: laju perubahan $f$ per satuan jarak ke arah vektor satuan $\hat u$, ditulis $D_{\hat u}f=\nabla f\cdot\hat u$. ¦ the rate of change of $f$ per unit of distance in the direction of the unit vector $\hat u$, written $D_{\hat u}f=\nabla f\cdot\hat u$.
: Kurva level ¦ Level curve :: kumpulan titik dengan nilai $f$ yang sama, $f=c$. Di peta tinggi kurva ini disebut garis kontur. Untuk tiga variabel ia berupa permukaan. ¦ the set of points with the same value of $f$, $f=c$. On a height map these curves are called contour lines. For three variables it is a surface.
{! $\nabla f$ menunjuk ke arah tempat $f$ naik paling cepat, dengan laju $|\nabla f|$, dan tegak lurus pada kurva atau permukaan level $f=c$. ¦ $\nabla f$ points in the direction in which $f$ rises fastest, at the rate $|\nabla f|$, and is perpendicular to the level curve or surface $f=c$.
. **Asumsi:** $\nabla f\ne0$ di titik itu. ¦ **Assumption:** $\nabla f\ne0$ at that point.
. **Langkah 1: arah yang terbaik.** $D_{\hat u}f=\nabla f\cdot\hat u=|\nabla f|\cos\theta$, dengan $\theta$ sudut antara $\hat u$ dan gradien. Nilai terbesarnya $|\nabla f|$, di $\theta=0$. ¦ **Step 1: the best direction.** $D_{\hat u}f=\nabla f\cdot\hat u=|\nabla f|\cos\theta$, with $\theta$ the angle between $\hat u$ and the gradient. Its largest value is $|\nabla f|$, at $\theta=0$.
. **Langkah 2: tegak lurus pada kontur.** Berjalanlah di sepanjang kontur. Nilai $f$ tidak berubah, jadi $0=\frac d{dt}f(\vec r(t))=\nabla f\cdot\vec v$. Kecepatan $\vec v$ menyinggung kontur, jadi gradiennya tegak lurus padanya. $\blacksquare$ ¦ **Step 2: perpendicular to the contour.** Walk along a contour. The value of $f$ does not change, so $0=\frac d{dt}f(\vec r(t))=\nabla f\cdot\vec v$. The velocity $\vec v$ is tangent to the contour, so the gradient is perpendicular to it. $\blacksquare$
. **Artinya.** Air di bukit mengalir searah $-\nabla f$ dan memotong garis kontur tegak lurus. Di tempat garis konturnya rapat, $|\nabla f|$ besar dan bukitnya curam. ¦ **What it means.** Water on a hill flows along $-\nabla f$ and crosses the contour lines at right angles. Where the contour lines are close together, $|\nabla f|$ is large and the hill is steep.
. **Batas berlakunya:** "paling curam" bergantung pada cara mengukur jarak. Kalau satuan $x$ dan $y$ berbeda, mengubah skala satu sumbu mengubah arahnya. Karena itu metode penurunan gradien di pembelajaran mesin peka terhadap skala datanya. ¦ **Where it stops:** "steepest" depends on how distance is measured. If $x$ and $y$ have different units, rescaling one axis changes the direction. That is why gradient descent in machine learning is sensitive to the scaling of the data.
}
{= Tinggi sebuah bukit adalah $h=200-0.01x^2-0.02y^2$ meter, dengan $x$ ke timur dan $y$ ke utara, dalam meter. Kamu berdiri di $(50,-50)$. Ke mana arah yang paling curam, dan securam apa? Bagaimana kalau kamu berjalan ke timur laut? ¦ The height of a hill is $h=200-0.01x^2-0.02y^2$ metres, with $x$ to the east and $y$ to the north, in metres. You stand at $(50,-50)$. Which direction is steepest, and how steep is it? What if you walk north-east?
. **Gradiennya.** $\nabla h=(-0.02x,\ -0.04y)=(-1,\ 2)$, dengan panjang $\sqrt5=2.24$. Setiap meter mendatar naik 2.24 meter, kemiringan $\arctan2.24=65.9°$. ¦ **The gradient.** $\nabla h=(-0.02x,\ -0.04y)=(-1,\ 2)$, with length $\sqrt5=2.24$. Each horizontal metre climbs 2.24 metres, a slope of $\arctan2.24=65.9°$.
. **Bukan ke arah puncak.** Puncaknya di $(0,0)$, ke arah $(-1,1)$. Arah yang paling curam di sini hanya memperhitungkan tempatmu berdiri. ¦ **Not towards the summit.** The summit is at $(0,0)$, in the direction $(-1,1)$. The steepest direction only takes into account the place where you stand.
. **Ke timur laut.** $\hat u=\frac{(1,1)}{\sqrt2}$ memberi $D_{\hat u}h=\frac{-1+2}{\sqrt2}=0.71$. ¦ **To the north-east.** $\hat u=\frac{(1,1)}{\sqrt2}$ gives $D_{\hat u}h=\frac{-1+2}{\sqrt2}=0.71$.
}
. Untuk permukaan yang ditulis sebagai $F(x,y,z)=c$ hasil ini memberi vektor normal secara langsung, yaitu $\nabla F$, tanpa harus menyelesaikan persamaannya untuk $z$ dulu. ¦ For a surface written as $F(x,y,z)=c$ this result gives a normal vector directly, namely $\nabla F$, without first solving the equation for $z$.
{= Tentukan bidang singgung elipsoida $x^2+2y^2+3z^2=20$ di titik $(3,2,1)$. ¦ Find the tangent plane of the ellipsoid $x^2+2y^2+3z^2=20$ at the point $(3,2,1)$.
. **Normalnya.** $\nabla F=(2x,4y,6z)=(6,8,6)$, searah dengan $(3,4,3)$. ¦ **The normal.** $\nabla F=(2x,4y,6z)=(6,8,6)$, in the direction of $(3,4,3)$.
. **Bidangnya.** $3x+4y+3z=d$, dan titik $(3,2,1)$ memberi $d=9+8+3=20$. Bukan kebetulan bahwa $d$ sama dengan ruas kanan yang semula: tantangan pertama menjelaskan sebabnya. ¦ **The plane.** $3x+4y+3z=d$, and the point $(3,2,1)$ gives $d=9+8+3=20$. It is no coincidence that $d$ equals the original right side: the first challenge explains why.
}
# Mengganti koordinat ¦ Changing coordinates
. Aturan rantai berlaku juga kalau $x$ dan $y$ bergantung pada beberapa variabel. Yang paling sering adalah koordinat polar: $r$ jarak ke titik asal, dan $\theta$ sudut dari sumbu $x$, jadi $x=r\cos\theta$ dan $y=r\sin\theta$. Bekukan $\theta$ untuk mendapat $f_r$, dan bekukan $r$ untuk mendapat $f_\theta$: ¦ The chain rule also holds if $x$ and $y$ depend on several variables. The most common case is polar coordinates: $r$ the distance to the origin, and $\theta$ the angle from the $x$ axis, so $x=r\cos\theta$ and $y=r\sin\theta$. Freeze $\theta$ to get $f_r$, and freeze $r$ to get $f_\theta$:
= f_r=f_x\cos\theta+f_y\sin\theta,\qquad f_\theta=-rf_x\sin\theta+rf_y\cos\theta
. Kuadratkan $f_r$ dan $\frac1rf_\theta$, lalu jumlahkan. Suku campurannya saling menghapus: ¦ Square $f_r$ and $\frac1rf_\theta$ and add them. The mixed terms cancel:
= |\nabla f|^2=f_r^2+\frac1{r^2}f_\theta^2
. Faktor $\frac1r$ muncul karena $f_\theta$ adalah perubahan per radian, dan satu radian di jarak $r$ sama dengan jarak $r$. ¦ The factor $\frac1r$ appears because $f_\theta$ is a change per radian, and one radian at the distance $r$ covers the distance $r$.
# Ringkasan ¦ Summary
| Lambang ¦ Symbol | Artinya ¦ Meaning |
| $\nabla f=(f_x,f_y,f_z)$ | Arah naik yang paling cepat; panjangnya laju naiknya ¦ Direction of the fastest rise; its length is the rate of rise |
| $\nabla f\cdot\vec v$ | Laju perubahan $f$ untuk yang bergerak dengan $\vec v$ ¦ Rate of change of $f$ for someone moving with $\vec v$ |
| $\nabla f\cdot\hat u$ | Turunan ke arah $\hat u$ ¦ Derivative in the direction $\hat u$ |
| $\nabla F$ | Normal permukaan $F=c$ ¦ Normal of the surface $F=c$ |
# Tantangan ¦ Challenges
{ **Fungsi homogen (Euler).** Sebuah fungsi memenuhi $f(tx,ty)=t^nf(x,y)$ untuk semua $t>0$. Buktikan bahwa $xf_x+yf_y=nf$. Pakai hasilnya untuk menjelaskan bidang singgung elipsoida tadi. ¦ **Homogeneous functions (Euler).** A function satisfies $f(tx,ty)=t^nf(x,y)$ for all $t>0$. Prove that $xf_x+yf_y=nf$. Use the result to explain the tangent plane of the ellipsoid above.
. **Buktinya.** Turunkan kedua ruas terhadap $t$. Kiri: aturan rantai dengan "kecepatan" $(x,y)$ memberi $xf_x+yf_y$, dihitung di $(tx,ty)$. Kanan: $nt^{n-1}f(x,y)$. Ambil $t=1$. $\blacksquare$ ¦ **The proof.** Differentiate both sides with respect to $t$. Left: the chain rule with the "velocity" $(x,y)$ gives $xf_x+yf_y$, taken at $(tx,ty)$. Right: $nt^{n-1}f(x,y)$. Set $t=1$. $\blacksquare$
. **Elipsoidanya.** $F=x^2+2y^2+3z^2$ punya $n=2$, jadi di titik singgung $\vec r_0$ berlaku $\vec r_0\cdot\nabla F=2F=2c$. Bidang singgungnya $\nabla F\cdot\vec r=2c$. Setelah dibagi 2, ruas kanannya $c$ lagi. ¦ **The ellipsoid.** $F=x^2+2y^2+3z^2$ has $n=2$, so at the point of contact $\vec r_0$ we have $\vec r_0\cdot\nabla F=2F=2c$. The tangent plane is $\nabla F\cdot\vec r=2c$. After dividing by 2 the right side is $c$ again.
}
{ **Laplacian dalam koordinat polar.** Buktikan bahwa $f_{xx}+f_{yy}=f_{rr}+\frac1rf_r+\frac1{r^2}f_{\theta\theta}$. Cari lalu semua fungsi yang hanya bergantung pada $r$ dan memenuhi $f_{xx}+f_{yy}=0$. ¦ **The Laplacian in polar coordinates.** Prove that $f_{xx}+f_{yy}=f_{rr}+\frac1rf_r+\frac1{r^2}f_{\theta\theta}$. Then find all functions that depend only on $r$ and satisfy $f_{xx}+f_{yy}=0$.
. **Turunkan dua kali.** Tulis $c=\cos\theta$ dan $s=\sin\theta$. Dari $f_r=cf_x+sf_y$ didapat $f_{rr}=c^2f_{xx}+2cs\,f_{xy}+s^2f_{yy}$. Untuk $f_{\theta\theta}$ faktor $\sin\theta$ dan $\cos\theta$ di depannya juga harus diturunkan: ¦ **Differentiate twice.** Write $c=\cos\theta$ and $s=\sin\theta$. From $f_r=cf_x+sf_y$ we get $f_{rr}=c^2f_{xx}+2cs\,f_{xy}+s^2f_{yy}$. For $f_{\theta\theta}$ the factors $\sin\theta$ and $\cos\theta$ in front must be differentiated too:
= f_{\theta\theta}=r^2(s^2f_{xx}-2cs\,f_{xy}+c^2f_{yy})-r(cf_x+sf_y)
. **Jumlahkan.** Suku terakhir adalah $-rf_r$. Jadi $f_{rr}+\frac1{r^2}f_{\theta\theta}=f_{xx}+f_{yy}-\frac1rf_r$. $\blacksquare$ ¦ **Add.** The last term is $-rf_r$. So $f_{rr}+\frac1{r^2}f_{\theta\theta}=f_{xx}+f_{yy}-\frac1rf_r$. $\blacksquare$
. **Hanya bergantung pada $r$.** $f_{rr}+\frac1rf_r=\frac1r(rf_r)_r=0$, jadi $rf_r=A$ dan $f=A\ln r+B$. Ini potensial di dalam kabel koaksial. ¦ **Depending only on $r$.** $f_{rr}+\frac1rf_r=\frac1r(rf_r)_r=0$, so $rf_r=A$ and $f=A\ln r+B$. This is the potential inside a coaxial cable.
}
{ **Penurunan gradien.** Untuk mencari minimum $f=\frac12(x^2+Ky^2)$, dengan $K>1$, sebuah program mengulangi $\vec r_{n+1}=\vec r_n-\eta\nabla f$. Bilangan $\eta>0$ adalah ukuran langkahnya. Untuk $\eta$ berapa ia sampai di minimum, dan seberapa cepat paling baiknya? ¦ **Gradient descent.** To find the minimum of $f=\frac12(x^2+Ky^2)$, with $K>1$, a program repeats $\vec r_{n+1}=\vec r_n-\eta\nabla f$. The number $\eta>0$ is the step size. For which $\eta$ does it reach the minimum, and how fast at best?
. **Satu langkah.** $\nabla f=(x,Ky)$, jadi $x$ dikalikan $1-\eta$ dan $y$ dikalikan $1-K\eta$. Keduanya mengecil kalau besar kedua faktor itu kurang dari 1, yaitu $0<\eta<\frac2K$. ¦ **One step.** $\nabla f=(x,Ky)$, so $x$ is multiplied by $1-\eta$ and $y$ by $1-K\eta$. Both shrink if the size of both factors is less than 1, that is $0<\eta<\frac2K$.
. **Langkah terbaiknya.** Yang paling lambat menentukan. Terbaik kalau kedua faktor sama besar: $1-\eta=K\eta-1$, jadi $\eta=\frac2{K+1}$, dan faktornya $\frac{K-1}{K+1}$. ¦ **The best step.** The slower one decides. It is best when both factors have the same size: $1-\eta=K\eta-1$, so $\eta=\frac2{K+1}$, and the factor is $\frac{K-1}{K+1}$.
. **Artinya.** Untuk $K=100$ faktornya 0.98, jadi perlu 115 langkah untuk memperkecil galatnya sepuluh kali. Lembah yang panjang dan sempit membuat metode ini lambat. ¦ **What it means.** For $K=100$ the factor is 0.98, so 115 steps are needed to make the error ten times smaller. A long narrow valley makes this method slow.
}
? Diketahui $f=x^2y$. Berapa $\nabla f$ di $(1,2)$? ¦ Given is $f=x^2y$. What is $\nabla f$ at $(1,2)$?
+ $(4,1)$
- $(2,1)$
- $(4,4)$
- $(1,4)$
^ $\nabla f=(2xy,\ x^2)$, dan di $(1,2)$ itu $(4,1)$. ¦ $\nabla f=(2xy,\ x^2)$, and at $(1,2)$ this is $(4,1)$.
? Di sebuah titik $|\nabla f|=5$. Berapa turunan $f$ ke arah yang membentuk sudut $60°$ dengan gradiennya? ¦ At a point $|\nabla f|=5$. What is the derivative of $f$ in a direction at an angle of $60°$ to the gradient?
+ 2.5
- 5
- 4.33
- 0
^ Turunan berarahnya $|\nabla f|\cos\theta=5\cos60°$. ¦ The directional derivative is $|\nabla f|\cos\theta=5\cos60°$.
? Diketahui $f_x=3$ dan $f_y=-1$, dan kamu bergerak dengan $\vec v=(2,5)$. Berapa $\frac{df}{dt}$? ¦ Given are $f_x=3$ and $f_y=-1$, and you move with $\vec v=(2,5)$. What is $\frac{df}{dt}$?
+ 1
- 11
- $\sqrt{10}$
- 2
^ $\nabla f\cdot\vec v=3\cdot2-1\cdot5=1$.
? Di sebuah peta, garis-garis konturnya rapat. Apa artinya? ¦ On a map the contour lines are close together. What does this mean?
+ $|\nabla f|$ besar di sana ¦ $|\nabla f|$ is large there
- Di sana ada puncak ¦ There is a summit there
- Nilai $f$ besar di sana ¦ The value of $f$ is large there
- $\nabla f=0$ di sana ¦ $\nabla f=0$ there
^ Nilai $f$ banyak berubah dalam jarak yang pendek, jadi lerengnya curam. ¦ The value of $f$ changes a lot over a short distance, so the slope is steep.
? Apa gradien dari $\frac1{|\vec r|}$? ¦ What is the gradient of $\frac1{|\vec r|}$?
+ $-\frac{\vec r}{|\vec r|^3}$
- $\frac{\vec r}{|\vec r|^2}$
- $-\frac{1}{|\vec r|^2}$
- $\frac{\vec r}{|\vec r|^3}$
^ Ia mengarah ke titik asal, tempat nilainya naik, dengan besar $\frac1{r^2}$. Medan listrik sebuah muatan adalah minus gradien dari potensialnya. ¦ It points towards the origin, where the value rises, with the size $\frac1{r^2}$. The electric field of a charge is minus the gradient of its potential.
? Ke arah mana air mengalir di permukaan dengan tinggi $h(x,y)$? ¦ In which direction does water flow on a surface with the height $h(x,y)$?
+ Searah $-\nabla h$ ¦ Along $-\nabla h$
- Searah $\nabla h$ ¦ Along $\nabla h$
- Di sepanjang garis kontur ¦ Along the contour lines
- Selalu ke titik $(0,0)$ ¦ Always towards the point $(0,0)$
^ Air mencari jalan turun yang paling curam, dan itu kebalikan dari arah naik yang paling curam. ¦ Water takes the steepest way down, which is the opposite of the steepest way up.
`),

lesson('mv-lagrange', 'mv-turunan', 'Pengali Lagrange ¦ Lagrange multipliers', 'Bab ini menjelaskan cara mencari nilai terbaik kalau ada sebuah syarat yang harus dipenuhi. Di titik terbaik, garis kontur fungsinya menyinggung kurva syaratnya. ¦ This chapter explains how to find the best value when a condition must be met. At the best point, a contour line of the function is tangent to the curve of the condition.', String.raw`
. Kotak terbesar dari selembar kardus, daya terbesar dengan arus yang terbatas, sinyal terbaik dengan energi yang sudah ditentukan: di semua masalah ini kita mencari yang terbaik, tetapi tidak bebas memilih. Bentuk umumnya: maksimalkan $f$ dengan syarat $g=c$. ¦ The largest box from one sheet of cardboard, the most power with limited current, the best signal with a given energy: in all these problems we look for the best, but we are not free to choose. The general form is: maximise $f$ subject to $g=c$.
: Syarat ¦ Constraint :: persamaan $g(x,y)=c$ yang harus dipenuhi, dengan $c$ sebuah bilangan. Di bidang ia berupa sebuah kurva, dan hanya titik-titik di kurva itu yang boleh dipilih. ¦ the equation $g(x,y)=c$ that must hold, with $c$ a number. In the plane it is a curve, and only points on that curve may be chosen.
. Bayangkan peta sebuah bukit $f$ dengan garis-garis konturnya, dan sebuah jalan setapak $g=c$ di atasnya. Titik tertinggi jalan setapak biasanya bukan puncak bukitnya. Selama jalan setapak **memotong** sebuah garis kontur, kita bisa naik lebih tinggi dengan terus berjalan. Di titik tertinggi jalan itu hanya **menyinggung** garis kontur. ¦ Picture the map of a hill $f$ with its contour lines, and a footpath $g=c$ across it. The highest point of the path is usually not the summit of the hill. As long as the path **crosses** a contour line, we can climb higher by walking on. At its highest point the path only **touches** a contour line.
& mv-lagrange Syarat $x+2y=8$ dan kontur $xy=c$. Naikkan $c$ sampai konturnya tepat menyentuh garisnya. ¦ The constraint $x+2y=8$ and the contour $xy=c$. Raise $c$ until the contour just touches the line.
# Syarat gradien sejajar ¦ Parallel gradients
. Dua kurva yang bersinggungan punya garis tegak lurus yang sama. Dari bab [gradien](#/math/lessons/mv-gradien) kita tahu bahwa $\nabla f$ tegak lurus pada kontur $f$, dan $\nabla g$ pada kurva $g=c$. Jadi di titik terbaik kedua gradien itu sejajar. ¦ Two curves that touch have the same perpendicular. From the chapter on the [gradient](#/math/lessons/mv-gradien) we know that $\nabla f$ is perpendicular to the contours of $f$, and $\nabla g$ to the curve $g=c$. So at the best point these two gradients are parallel.
{! Kalau $f$ punya ekstrem lokal di $g=c$ di sebuah titik dengan $\nabla g\ne0$, maka di sana $\nabla f=\lambda\nabla g$ untuk suatu bilangan $\lambda$. ¦ If $f$ has a local extremum on $g=c$ at a point with $\nabla g\ne0$, then there $\nabla f=\lambda\nabla g$ for some number $\lambda$.
. **Asumsi:** turunan parsial $f$ dan $g$ kontinu. ¦ **Assumption:** the partial derivatives of $f$ and $g$ are continuous.
. **Langkah 1: arah yang boleh dilalui.** Karena $\nabla g\ne0$, permukaan $g=c$ mulus di titik itu. Setiap arah $\vec v$ yang tegak lurus pada $\nabla g$ adalah kecepatan dari suatu kurva $\vec r(t)$ di permukaan itu. ¦ **Step 1: the allowed directions.** Because $\nabla g\ne0$, the surface $g=c$ is smooth at that point. Every direction $\vec v$ perpendicular to $\nabla g$ is the velocity of some curve $\vec r(t)$ on that surface.
. **Langkah 2: tidak ada perbaikan.** Di sepanjang kurva itu $f(\vec r(t))$ punya ekstrem di titik kita, jadi turunannya nol: $\nabla f\cdot\vec v=0$. ¦ **Step 2: no improvement.** Along that curve $f(\vec r(t))$ has an extremum at our point, so its derivative is zero: $\nabla f\cdot\vec v=0$.
. **Langkah 3: kesimpulannya.** $\nabla f$ tegak lurus pada **semua** arah yang tegak lurus pada $\nabla g$. Hanya vektor yang sejajar dengan $\nabla g$ yang seperti itu. $\blacksquare$ ¦ **Step 3: the conclusion.** $\nabla f$ is perpendicular to **all** directions perpendicular to $\nabla g$. Only vectors parallel to $\nabla g$ are like that. $\blacksquare$
. **Artinya.** Masalah dengan syarat menjadi sebuah sistem persamaan: semua komponen dari $\nabla f=\lambda\nabla g$, ditambah $g=c$. Yang dicari koordinat titiknya dan $\lambda$, yang disebut **pengali Lagrange**. ¦ **What it means.** The problem with a constraint becomes a system of equations: all components of $\nabla f=\lambda\nabla g$, plus $g=c$. The unknowns are the coordinates of the point and $\lambda$, called the **Lagrange multiplier**.
. **Batas berlakunya:** titik dengan $\nabla g=0$ harus diperiksa sendiri. Nilai terkecil $x$ di kurva $y^2=x^3$ ada di titik asal, tetapi di sana $\nabla f=(1,0)$ bukan kelipatan dari $\nabla g=(0,0)$. ¦ **Where it stops:** points with $\nabla g=0$ must be checked separately. The smallest value of $x$ on the curve $y^2=x^3$ is at the origin, but there $\nabla f=(1,0)$ is not a multiple of $\nabla g=(0,0)$.
}
{= Sebuah kotak tanpa tutup dibuat dari 12 m² bahan. Berapa volume terbesarnya? ¦ An open box without a lid is made from 12 m² of material. What is its largest volume?
. **Tulis masalahnya.** Alasnya $x$ kali $y$ dan tingginya $z$. Yang dimaksimalkan $f=xyz$, dengan syarat $g=xy+2xz+2yz=12$: satu alas dan empat dinding. ¦ **Write the problem.** The base is $x$ by $y$ and the height $z$. We maximise $f=xyz$, subject to $g=xy+2xz+2yz=12$: one base and four walls.
. **Persamaannya.** $yz=\lambda(y+2z)$, $xz=\lambda(x+2z)$ dan $xy=\lambda(2x+2y)$. ¦ **The equations.** $yz=\lambda(y+2z)$, $xz=\lambda(x+2z)$ and $xy=\lambda(2x+2y)$.
. **Selesaikan.** Kalikan ketiganya berturut-turut dengan $x$, $y$ dan $z$. Semua ruas kirinya menjadi $xyz$, jadi $xy+2xz=xy+2yz=2xz+2yz$. Yang pertama memberi $x=y$, yang kedua $x=2z$. ¦ **Solve.** Multiply them in turn by $x$, $y$ and $z$. All left sides become $xyz$, so $xy+2xz=xy+2yz=2xz+2yz$. The first equality gives $x=y$, the second $x=2z$.
. **Masukkan ke syaratnya.** $4z^2+4z^2+4z^2=12$, jadi $z=1$. Kotaknya $2\times2\times1$ meter dengan volume 4 m³. ¦ **Insert into the constraint.** $4z^2+4z^2+4z^2=12$, so $z=1$. The box is $2\times2\times1$ metres with a volume of 4 m³.
}
# Arti dari λ ¦ The meaning of λ
. Bilangan $\lambda$ tampak seperti alat bantu, tetapi ia menjawab pertanyaan yang berguna: berapa yang kita dapat kalau syaratnya dilonggarkan sedikit? ¦ The number $\lambda$ looks like a mere tool, but it answers a useful question: how much do we gain if the constraint is relaxed a little?
{! Kalau $f^*(c)$ adalah nilai terbaik dengan syarat $g=c$, maka $\frac{df^*}{dc}=\lambda$. ¦ If $f^*(c)$ is the best value under the constraint $g=c$, then $\frac{df^*}{dc}=\lambda$.
. **Asumsi:** titik terbaiknya $\vec r^*(c)$ berubah dengan mulus kalau $c$ berubah. ¦ **Assumption:** the best point $\vec r^*(c)$ changes smoothly when $c$ changes.
. **Langkah 1: aturan rantai untuk $f$.** $\frac{df^*}{dc}=\nabla f\cdot\frac{d\vec r^*}{dc}=\lambda\,\nabla g\cdot\frac{d\vec r^*}{dc}$. ¦ **Step 1: the chain rule for $f$.** $\frac{df^*}{dc}=\nabla f\cdot\frac{d\vec r^*}{dc}=\lambda\,\nabla g\cdot\frac{d\vec r^*}{dc}$.
. **Langkah 2: aturan rantai untuk $g$.** $\nabla g\cdot\frac{d\vec r^*}{dc}=\frac d{dc}g(\vec r^*(c))$. Titiknya selalu memenuhi syarat, jadi $g(\vec r^*(c))=c$, dan turunannya 1. $\blacksquare$ ¦ **Step 2: the chain rule for $g$.** $\nabla g\cdot\frac{d\vec r^*}{dc}=\frac d{dc}g(\vec r^*(c))$. The point always satisfies the constraint, so $g(\vec r^*(c))=c$, and its derivative is 1. $\blacksquare$
. **Artinya.** $\lambda$ adalah **harga** dari satu satuan syaratnya. Untuk kotak tadi $\lambda=\frac{yz}{y+2z}=\frac12$, jadi setiap meter persegi bahan tambahan menambah kira-kira 0.5 m³. ¦ **What it means.** $\lambda$ is the **price** of one unit of the constraint. For the box above $\lambda=\frac{yz}{y+2z}=\frac12$, so each extra square metre of material adds about 0.5 m³.
. **Batas berlakunya:** ini hanya benar untuk perubahan $c$ yang kecil. Tanda $\lambda$ juga bergantung pada cara menulisnya: dengan $\nabla f+\lambda\nabla g=0$, yang dipakai sebagian buku, tandanya terbalik. ¦ **Where it stops:** this is only true for small changes of $c$. The sign of $\lambda$ also depends on how it is written: with $\nabla f+\lambda\nabla g=0$, used in some books, the sign is reversed.
}
{= Tiga pembangkit listrik punya biaya $C_i=a_iP_i^2$, dengan $P_i$ daya yang dihasilkan pembangkit ke-$i$ dalam MW, dan $a=1,2,4$. Bersama-sama mereka harus menghasilkan 70 MW. Bagaimana pembagian yang termurah? ¦ Three power plants have the costs $C_i=a_iP_i^2$, with $P_i$ the power of plant $i$ in MW, and $a=1,2,4$. Together they must supply 70 MW. What is the cheapest split?
. **Persamaannya.** $f=\sum a_iP_i^2$ dan $g=\sum P_i=70$, jadi $2a_iP_i=\lambda$ untuk setiap pembangkit. ¦ **The equations.** $f=\sum a_iP_i^2$ and $g=\sum P_i=70$, so $2a_iP_i=\lambda$ for every plant.
. **Selesaikan.** $P_i$ sebanding dengan $\frac1{a_i}$, jadi berbanding $4:2:1$. Hasilnya 40, 20 dan 10 MW, dan $\lambda=80$. ¦ **Solve.** $P_i$ is proportional to $\frac1{a_i}$, so in the ratio $4:2:1$. The result is 40, 20 and 10 MW, and $\lambda=80$.
. **Artinya.** $2a_iP_i$ adalah biaya satu MW tambahan di pembangkit $i$, yang disebut biaya marjinal. Di pembagian termurah biaya itu sama di mana-mana. Kalau tidak, kita bisa memindahkan produksi ke yang lebih murah. Jaringan listrik sungguhan dijadwalkan dengan cara ini, dan $\lambda$ menjadi harga listriknya. ¦ **What it means.** $2a_iP_i$ is the cost of one extra MW at plant $i$, called the marginal cost. At the cheapest split it is the same everywhere. Otherwise we could shift production to the cheaper one. Real power grids are scheduled this way, and $\lambda$ becomes the price of electricity.
}
. **Lebih dari satu syarat.** Dengan dua syarat, $g=c$ dan $h=d$, setiap syarat mendapat pengalinya sendiri: $\nabla f=\lambda\nabla g+\mu\nabla h$. ¦ **More than one constraint.** With two constraints, $g=c$ and $h=d$, each gets its own multiplier: $\nabla f=\lambda\nabla g+\mu\nabla h$.
. **Pertidaksamaan.** Untuk syarat $g\le c$ ada dua kemungkinan. Syaratnya longgar, artinya titik terbaiknya memang punya $g<c$, dan maka $\lambda=0$. Atau syaratnya ketat, $g=c$, dan maka $\lambda\ge0$ untuk sebuah maksimum, karena melonggarkannya tidak mungkin merugikan. Inilah inti dari **syarat KKT** (Karush, Kuhn, Tucker). ¦ **Inequalities.** For a constraint $g\le c$ there are two possibilities. The constraint is slack, meaning that the best point has $g<c$ anyway, and then $\lambda=0$. Or it is tight, $g=c$, and then $\lambda\ge0$ for a maximum, because relaxing it cannot hurt. This is the core of the **KKT conditions** (Karush, Kuhn, Tucker).
# Ringkasan ¦ Summary
| Lambang ¦ Symbol | Artinya ¦ Meaning |
| $g=c$ | Syarat yang harus dipenuhi ¦ The constraint that must hold |
| $\nabla f=\lambda\nabla g$ | Kontur $f$ menyinggung kurva syaratnya ¦ A contour of $f$ touches the constraint curve |
| $\lambda=\frac{df^*}{dc}$ | Harga satu satuan syarat ¦ Price of one unit of the constraint |
| $\nabla g=0$ | Titik yang harus diperiksa sendiri ¦ Points to check separately |
# Tantangan ¦ Challenges
{ **Dua macam rata-rata.** Buktikan bahwa rata-rata geometris tidak pernah lebih besar dari rata-rata biasa: $\sqrt[n]{x_1\cdots x_n}\le\frac{x_1+\dots+x_n}n$ untuk $x_i\ge0$. ¦ **Two kinds of mean.** Prove that the geometric mean is never larger than the ordinary mean: $\sqrt[n]{x_1\cdots x_n}\le\frac{x_1+\dots+x_n}n$ for $x_i\ge0$.
. **Ubah menjadi masalah maksimum.** Tetapkan jumlahnya, $\sum x_i=S$, dan maksimalkan $P=x_1\cdots x_n$. Daerahnya tertutup dan terbatas, jadi maksimumnya ada. ¦ **Turn it into a maximum problem.** Fix the sum, $\sum x_i=S$, and maximise $P=x_1\cdots x_n$. The region is closed and bounded, so a maximum exists.
. **Cari titiknya.** Di tepi ada $x_i=0$ dan $P=0$, jadi maksimumnya di dalam. Di sana $\frac P{x_i}=\lambda$ untuk semua $i$, jadi semua $x_i$ sama dengan $\frac Sn$. Maka $P\le\left(\frac Sn\right)^n$. $\blacksquare$ ¦ **Find the point.** On the edge some $x_i=0$ and $P=0$, so the maximum is inside. There $\frac P{x_i}=\lambda$ for all $i$, so all $x_i$ equal $\frac Sn$. Hence $P\le\left(\frac Sn\right)^n$. $\blacksquare$
}
{ **Nilai eigen terbesar.** $A$ sebuah matriks simetris. Maksimalkan $\vec x^TA\vec x$, yaitu $\vec x\cdot(A\vec x)$, dengan syarat $|\vec x|=1$. Buktikan bahwa jawabannya [nilai eigen](#/math/lessons/la-eigen) terbesar: bilangan $\lambda$ dengan $A\vec x=\lambda\vec x$ untuk suatu $\vec x\ne0$. ¦ **The largest eigenvalue.** $A$ is a symmetric matrix. Maximise $\vec x^TA\vec x$, that is $\vec x\cdot(A\vec x)$, subject to $|\vec x|=1$. Prove that the answer is the largest [eigenvalue](#/math/lessons/la-eigen): a number $\lambda$ with $A\vec x=\lambda\vec x$ for some $\vec x\ne0$.
. **Persamaannya.** $\nabla(\vec x^TA\vec x)=2A\vec x$ (di sini simetrinya dipakai) dan $\nabla(\vec x^T\vec x)=2\vec x$. Jadi $A\vec x=\lambda\vec x$: titiknya harus vektor eigen. ¦ **The equations.** $\nabla(\vec x^TA\vec x)=2A\vec x$ (symmetry is used here) and $\nabla(\vec x^T\vec x)=2\vec x$. So $A\vec x=\lambda\vec x$: the point must be an eigenvector.
. **Nilainya.** Di sana $\vec x^TA\vec x=\lambda\,\vec x^T\vec x=\lambda$. Bola satuan tertutup dan terbatas, jadi maksimumnya ada, dan sama dengan $\lambda$ yang terbesar. $\blacksquare$ ¦ **The value.** There $\vec x^TA\vec x=\lambda\,\vec x^T\vec x=\lambda$. The unit sphere is closed and bounded, so the maximum exists, and equals the largest $\lambda$. $\blacksquare$
. Ini sekaligus membuktikan bahwa matriks simetris selalu punya paling sedikit satu nilai eigen real. ¦ This also proves that a symmetric matrix always has at least one real eigenvalue.
}
{ **Dari mana sebaran Boltzmann datang.** Sebuah sistem ada di keadaan $i$ dengan peluang $p_i$, dan energinya di sana $E_i$. Diketahui $\sum p_i=1$ dan rata-rata energinya $\sum p_iE_i=U$. Sebaran mana yang punya entropi $-\sum p_i\ln p_i$ terbesar? ¦ **Where the Boltzmann distribution comes from.** A system is in state $i$ with probability $p_i$, and its energy there is $E_i$. Given are $\sum p_i=1$ and the mean energy $\sum p_iE_i=U$. Which distribution has the largest entropy $-\sum p_i\ln p_i$?
. **Persamaannya.** Ada dua syarat, jadi dua pengali, $\alpha$ dan $\beta$: $-\ln p_i-1=\alpha+\beta E_i$. Maka $p_i$ sebanding dengan $e^{-\beta E_i}$. Itu sebaran Boltzmann. ¦ **The equations.** There are two constraints, so two multipliers, $\alpha$ and $\beta$: $-\ln p_i-1=\alpha+\beta E_i$. So $p_i$ is proportional to $e^{-\beta E_i}$. That is the Boltzmann distribution.
. **Artinya.** Di fisika $\beta=\frac1{k_BT}$, dengan $T$ suhu dan $k_B$ tetapan Boltzmann. Jadi suhu adalah pengali Lagrange dari energi. Entropinya fungsi yang cekung (melengkung ke bawah di mana-mana), jadi titik ini maksimum global. $\blacksquare$ ¦ **What it means.** In physics $\beta=\frac1{k_BT}$, with $T$ the temperature and $k_B$ Boltzmann’s constant. So temperature is the Lagrange multiplier of energy. The entropy is a concave function (curving downwards everywhere), so this point is the global maximum. $\blacksquare$
}
? Berapa nilai terbesar $x+y$ di lingkaran $x^2+y^2=8$? ¦ What is the largest value of $x+y$ on the circle $x^2+y^2=8$?
+ 4
- $2\sqrt2$
- 8
- $4\sqrt2$
^ $(1,1)=\lambda(2x,2y)$ memberi $x=y$, dan syaratnya memberi $x=y=2$. ¦ $(1,1)=\lambda(2x,2y)$ gives $x=y$, and the constraint gives $x=y=2$.
? Berapa nilai terbesar $xy$ dengan syarat $x+2y=8$? ¦ What is the largest value of $xy$ subject to $x+2y=8$?
+ 8
- 16
- 7
- 10
^ $(y,x)=\lambda(1,2)$ memberi $x=2y$, jadi titiknya $(4,2)$. ¦ $(y,x)=\lambda(1,2)$ gives $x=2y$, so the point is $(4,2)$.
? Apa artinya kalau $\lambda=0$ di titik terbaik? ¦ What does it mean if $\lambda=0$ at the best point?
+ Syaratnya tidak membatasi apa pun di titik itu ¦ The constraint does not restrict anything at that point
- Masalahnya tidak punya penyelesaian ¦ The problem has no solution
- $\nabla g=0$ di titik itu ¦ $\nabla g=0$ at that point
- Titik itu pasti sebuah maksimum ¦ The point must be a maximum
^ Maka $\nabla f=0$: titik itu juga titik kritis tanpa syaratnya, dan melonggarkan syaratnya tidak menambah apa pun. ¦ Then $\nabla f=0$: the point is also critical without the constraint, and relaxing the constraint adds nothing.
? Sebuah kaleng silinder tertutup punya volume tetap dan luas permukaan terkecil. Apa hubungan antara tinggi $h$ dan jari-jari $r$? ¦ A closed cylindrical can has a fixed volume and the smallest surface area. What is the relation between the height $h$ and the radius $r$?
+ $h=2r$
- $h=r$
- $h=4r$
- $h=\frac r2$
^ Syarat Lagrange memberi $h=2r$: dilihat dari samping kalengnya berbentuk persegi. ¦ The Lagrange condition gives $h=2r$: seen from the side the can is a square.
? Nilai terbaik $f$ adalah 50, dengan $\lambda=3$. Lalu $c$ dinaikkan dari 10 menjadi 10.2. Berapa kira-kira nilai terbaik yang baru? ¦ The best value of $f$ is 50, with $\lambda=3$. Then $c$ is raised from 10 to 10.2. What is the new best value, approximately?
+ 50.6
- 53
- 50.2
- 51
^ Perubahannya kira-kira $\lambda\,\Delta c=3\cdot0.2=0.6$. ¦ The change is about $\lambda\,\Delta c=3\cdot0.2=0.6$.
? Kita mencari titik di garis $3x+4y=10$ yang paling dekat dengan titik asal. Dengan apa $(x,y)$ sebanding menurut Lagrange? ¦ We look for the point on the line $3x+4y=10$ closest to the origin. What is $(x,y)$ proportional to, according to Lagrange?
+ $(3,4)$
- $(4,3)$
- $(4,-3)$
- $(1,1)$
^ $\nabla(x^2+y^2)=2(x,y)=\lambda(3,4)$: titik terdekat dicapai tegak lurus pada garisnya. ¦ $\nabla(x^2+y^2)=2(x,y)=\lambda(3,4)$: the nearest point is reached perpendicular to the line.
`),
];
