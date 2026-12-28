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
