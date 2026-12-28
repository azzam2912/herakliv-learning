// Level "advanced" in textbook style, continued: two-ports, nonlinear circuits, transistors, transmission lines, noise.
// Notation: ../notation.js; drawings in drawings-deep.js.
import { lesson, insertAfter } from '../notation.js';
import { simTime, simBode } from '../blocks.js';

export const ADV_2 = [
lesson('dua-port', 'advanced', 'Jaringan dua-port ¦ Two-port networks', 'Rangkaian dengan sisi masuk dan sisi keluar diringkas menjadi empat angka, dan rangkaian berantai menjadi perkalian matriks. ¦ A circuit with an input side and an output side is summed up in four numbers, and a chain of circuits becomes a product of matrices.', String.raw`
. Teorema Thévenin meringkas rangkaian yang dilihat dari **satu** pasang terminal menjadi dua angka. Kabel, filter, dan penguat punya **dua** pasang: satu untuk sinyal masuk dan satu untuk sinyal keluar. Kita ingin meringkasnya juga, supaya bisa menyambung beberapa bagian tanpa melihat lagi isinya. ¦ Thévenin's theorem sums up a circuit seen from **one** pair of terminals in two numbers. Cables, filters and amplifiers have **two** pairs: one for the signal going in and one for the signal coming out. We want to sum these up as well, so that several parts can be joined without looking inside them again.
# Port dan parameternya ¦ Ports and their parameters
: Port ¦ Port :: Sepasang terminal dengan syarat bahwa arus yang masuk di satu terminal sama dengan arus yang keluar di terminal pasangannya. ¦ A pair of terminals such that the current entering one of them equals the current leaving the other.
: Dua-port ¦ Two-port :: Rangkaian linear tanpa sumber independen yang punya dua port. ¦ A linear circuit without independent sources that has two ports.
@ skema/twoport Kedua arus dihitung **masuk** ke kotak. ¦ Both currents are counted as **entering** the box.
. Ada empat besaran, $v_1$, $i_1$, $v_2$, $i_2$. Kalau dua di antaranya dipilih bebas, rangkaiannya menentukan dua yang lain. Karena linear, hubungannya berupa matriks $2\times2$, jadi empat angka. Yang berbeda hanya pilihan mana yang dianggap diketahui. ¦ There are four quantities, $v_1$, $i_1$, $v_2$, $i_2$. If two of them are chosen freely, the circuit determines the other two. By linearity the relation is a $2\times2$ matrix, hence four numbers. The variants differ only in which two are taken as known.
| Parameter ¦ Parameters | Hubungan ¦ Relation | Paling berguna untuk ¦ Most useful for
| $Z$ | $v_1=z_{11}i_1+z_{12}i_2$, $v_2=z_{21}i_1+z_{22}i_2$ | port yang disambung seri ¦ ports joined in series
| $Y$ | $i_1=y_{11}v_1+y_{12}v_2$, $i_2=y_{21}v_1+y_{22}v_2$ | port yang disambung paralel ¦ ports joined in parallel
| $h$ | $v_1$ dan $i_2$ dari $i_1$ dan $v_2$ ¦ $v_1$ and $i_2$ from $i_1$ and $v_2$ | transistor bipolar ¦ bipolar transistors
| $ABCD$ | $v_1$ dan $i_1$ dari $v_2$ dan $-i_2$ ¦ $v_1$ and $i_1$ from $v_2$ and $-i_2$ | rangkaian berantai ¦ chains
| $S$ | gelombang pantul dari gelombang datang ¦ reflected waves from incident waves | frekuensi tinggi ¦ high frequencies
. Setiap angka bisa diukur. Misalnya $z_{21}=\frac{v_2}{i_1}$ dengan port 2 terbuka, karena di sana $i_2=0$. ¦ Each number can be measured. For example $z_{21}=\frac{v_2}{i_1}$ with port 2 open, since then $i_2=0$.
{= Sebuah rangkaian T punya $R_1=1$ kΩ dan $R_2=2$ kΩ sebagai lengan seri dan $R_3=3$ kΩ di kaki tengah ke ground. Cari parameter $Z$-nya. ¦ A T circuit has $R_1=1$ kΩ and $R_2=2$ kΩ as series arms and $R_3=3$ kΩ in the middle leg to ground. Find its $Z$ parameters.
. Port 2 terbuka: arus $i_1$ mengalir lewat $R_1$ dan $R_3$. Jadi $z_{11}=1+3=4$ kΩ. Tidak ada arus di $R_2$, jadi $v_2$ sama dengan tegangan $R_3$, dan $z_{21}=3$ kΩ. ¦ Port 2 open: $i_1$ flows through $R_1$ and $R_3$. So $z_{11}=1+3=4$ kΩ. No current flows in $R_2$, so $v_2$ equals the voltage of $R_3$, and $z_{21}=3$ kΩ.
. Port 1 terbuka: dengan cara yang sama $z_{22}=2+3=5$ kΩ dan $z_{12}=3$ kΩ. ¦ Port 1 open: in the same way $z_{22}=2+3=5$ kΩ and $z_{12}=3$ kΩ.
. $z_{12}=z_{21}$ bukan kebetulan. Itu [resiprositas](#/circuits/lessons/teorema), yang berlaku untuk setiap rangkaian resistor. ¦ $z_{12}=z_{21}$ is no accident. It is [reciprocity](#/circuits/lessons/teorema), which holds for every circuit of resistors.
}
# Parameter ABCD: rantai menjadi perkalian ¦ ABCD parameters: a chain becomes a product
: Matriks ABCD ¦ ABCD matrix :: Matriks yang menyatakan sisi masuk dari sisi keluar: $\begin{bmatrix}v_1\\i_1\end{bmatrix}=\begin{bmatrix}A&B\\C&D\end{bmatrix}\begin{bmatrix}v_2\\-i_2\end{bmatrix}$. ¦ The matrix that gives the input side from the output side: $\begin{bmatrix}v_1\\i_1\end{bmatrix}=\begin{bmatrix}A&B\\C&D\end{bmatrix}\begin{bmatrix}v_2\\-i_2\end{bmatrix}$.
. Mengapa $-i_2$? Karena $-i_2$ adalah arus yang **keluar** dari port 2, yaitu persis arus yang masuk ke tahap berikutnya. Jadi keluaran satu tahap langsung menjadi masukan tahap berikutnya, dan matriks sebuah rantai adalah hasil kali matriks tahap-tahapnya, dengan urutan yang sama. ¦ Why $-i_2$? Because $-i_2$ is the current **leaving** port 2, which is exactly the current entering the next stage. So the output of one stage is directly the input of the next, and the matrix of a chain is the product of the matrices of its stages, in the same order.
. Dua blok sudah cukup untuk semua rangkaian tangga. Impedansi seri $Z$ memberi $v_1=v_2+Z(-i_2)$ dan $i_1=-i_2$. Admitansi paralel $Y$ memberi $v_1=v_2$ dan $i_1=Yv_2+(-i_2)$: ¦ Two blocks are enough for every ladder circuit. A series impedance $Z$ gives $v_1=v_2+Z(-i_2)$ and $i_1=-i_2$. A shunt admittance $Y$ gives $v_1=v_2$ and $i_1=Yv_2+(-i_2)$:
= T_{seri/series}=\begin{bmatrix}1&Z\\0&1\end{bmatrix}\qquad T_{paralel/shunt}=\begin{bmatrix}1&0\\Y&1\end{bmatrix}
. Admitansi adalah kebalikan impedansi, $Y=\frac1Z$. ¦ Admittance is the inverse of impedance, $Y=\frac1Z$.
{! Untuk dua-port yang resiprokal, $AD-BC=1$. ¦ For a reciprocal two-port, $AD-BC=1$.
. **Langkah 1.** Nyatakan $ABCD$ dengan parameter $Z$. Dari $v_2=z_{21}i_1+z_{22}i_2$ diperoleh $i_1=\frac1{z_{21}}v_2+\frac{z_{22}}{z_{21}}(-i_2)$, jadi $C=\frac1{z_{21}}$ dan $D=\frac{z_{22}}{z_{21}}$. ¦ **Step 1.** Express $ABCD$ through the $Z$ parameters. From $v_2=z_{21}i_1+z_{22}i_2$ follows $i_1=\frac1{z_{21}}v_2+\frac{z_{22}}{z_{21}}(-i_2)$, so $C=\frac1{z_{21}}$ and $D=\frac{z_{22}}{z_{21}}$.
. **Langkah 2.** Masukkan ke $v_1=z_{11}i_1+z_{12}i_2$: $A=\frac{z_{11}}{z_{21}}$ dan $B=\frac{z_{11}z_{22}-z_{12}z_{21}}{z_{21}}$. ¦ **Step 2.** Put this into $v_1=z_{11}i_1+z_{12}i_2$: $A=\frac{z_{11}}{z_{21}}$ and $B=\frac{z_{11}z_{22}-z_{12}z_{21}}{z_{21}}$.
. **Langkah 3.** Hitung: $AD-BC=\frac{z_{11}z_{22}-z_{11}z_{22}+z_{12}z_{21}}{z_{21}^2}=\frac{z_{12}}{z_{21}}$. Nilainya 1 tepat kalau $z_{12}=z_{21}$. $\blacksquare$ ¦ **Step 3.** Compute: $AD-BC=\frac{z_{11}z_{22}-z_{11}z_{22}+z_{12}z_{21}}{z_{21}^2}=\frac{z_{12}}{z_{21}}$. It equals 1 exactly when $z_{12}=z_{21}$. $\blacksquare$
. **Batas berlakunya:** penguat tidak resiprokal, jadi determinannya bukan 1. ¦ **Where it stops:** amplifiers are not reciprocal, so their determinant is not 1.
}
{= Hitung kembali tangga $RC$ dua tahap dari [bab domain s](#/circuits/lessons/laplace) dengan matriks. ¦ Recompute the two-stage $RC$ ladder of [the s-domain chapter](#/circuits/lessons/laplace) with matrices.
. Satu tahap adalah $R$ seri diikuti $C$ paralel. Tulis $x=sRC$: ¦ One stage is a series $R$ followed by a shunt $C$. Write $x=sRC$:
= T=\begin{bmatrix}1&R\\0&1\end{bmatrix}\begin{bmatrix}1&0\\sC&1\end{bmatrix}=\begin{bmatrix}1+x&R\\sC&1\end{bmatrix}
. Isi kiri atas $T^2$ adalah $(1+x)^2+R\cdot sC=1+3x+x^2$. Dengan keluaran terbuka $v_1=Av_2$, jadi $H=\frac1A=\frac1{1+3x+x^2}$. Hasilnya sama, dan suku $R\cdot sC$ menunjukkan pengaruh beban tahap kedua. ¦ The top left entry of $T^2$ is $(1+x)^2+R\cdot sC=1+3x+x^2$. With the output open $v_1=Av_2$, so $H=\frac1A=\frac1{1+3x+x^2}$. The result is the same, and the term $R\cdot sC$ shows the loading by the second stage.
}
# Tangga yang sangat panjang ¦ Very long ladders
. Rangkaikan banyak sel yang sama, masing-masing berisi $L$ seri dan $C$ paralel. Apakah sinyal bisa melewatinya? ¦ Chain many equal cells, each with a series $L$ and a shunt $C$. Can a signal get through?
{! Tangga $LC$ tak hingga meneruskan sinus tanpa redaman untuk $\omega<\dfrac2{\sqrt{LC}}$, dan meredamnya secara eksponensial di atas itu. ¦ An infinite $LC$ ladder passes sines without attenuation for $\omega<\dfrac2{\sqrt{LC}}$, and attenuates them exponentially above that.
. **Langkah 1.** Cari pola yang dari sel ke sel hanya dikalikan satu bilangan $\mu$. Artinya $\mu$ atau kebalikannya adalah nilai eigen matriks sel $T$. ¦ **Step 1.** Look for a pattern that is merely multiplied by one number $\mu$ from cell to cell. That means that $\mu$ or its inverse is an eigenvalue of the cell matrix $T$.
. **Langkah 2.** $T=\begin{bmatrix}1-\omega^2LC&j\omega L\\j\omega C&1\end{bmatrix}$ dengan determinan 1. Jadi kedua nilai eigennya $\mu$ dan $\frac1\mu$, dan jumlahnya sama dengan jumlah diagonal: $\mu+\frac1\mu=2-\omega^2LC$. ¦ **Step 2.** $T=\begin{bmatrix}1-\omega^2LC&j\omega L\\j\omega C&1\end{bmatrix}$ has determinant 1. So its eigenvalues are $\mu$ and $\frac1\mu$, and their sum is the sum of the diagonal: $\mu+\frac1\mu=2-\omega^2LC$.
. **Langkah 3.** Kalau ruas kanan di antara $-2$ dan $2$, jawabannya $\mu=e^{\pm j\varphi}$ dengan $2\cos\varphi=2-\omega^2LC$. Panjangnya 1, jadi amplitudonya tetap dan hanya fasenya yang bergeser. Itu terjadi untuk $\omega^2LC<4$. Di luar itu $\mu$ real dengan $|\mu|\ne1$, jadi amplitudonya mengecil dari sel ke sel. $\blacksquare$ ¦ **Step 3.** If the right side lies between $-2$ and $2$, the solution is $\mu=e^{\pm j\varphi}$ with $2\cos\varphi=2-\omega^2LC$. Its length is 1, so the amplitude stays the same and only the phase shifts. This happens for $\omega^2LC<4$. Beyond it $\mu$ is real with $|\mu|\ne1$, so the amplitude shrinks from cell to cell. $\blacksquare$
}
. Jadi ada pita frekuensi yang lewat, walaupun tidak ada satu elemen pun yang bertugas menyaring. Pita itu muncul dari keteraturannya. Elektron dalam kristal mengikuti matematika yang sama. Untuk frekuensi rendah tangga ini bersikap seperti [saluran transmisi](#/circuits/lessons/saluran-transmisi). ¦ So there is a band of frequencies that pass, although no single element does any filtering. The band arises from the regularity. Electrons in a crystal follow the same mathematics. At low frequencies the ladder behaves like a [transmission line](#/circuits/lessons/saluran-transmisi).
# Ringkasan ¦ Summary
| Sambungan ¦ Connection | Yang dilakukan pada matriks ¦ What happens to the matrices
| berantai ¦ chain | kalikan $ABCD$ ¦ multiply $ABCD$
| kedua sisi paralel ¦ parallel on both sides | jumlahkan $Y$ ¦ add $Y$
| kedua sisi seri ¦ series on both sides | jumlahkan $Z$ ¦ add $Z$
| resiprokal ¦ reciprocal | $z_{12}=z_{21}$, $AD-BC=1$
# Tantangan ¦ Challenges
{ Rancang peredam T yang simetris: tegangan keluarnya $\frac1K$ dari tegangan masuknya, dan kalau satu sisinya diberi beban $Z_0$, sisi lainnya juga terlihat sebagai $Z_0$. Hitung untuk 10 dB dan $Z_0=50$ Ω. ¦ Design a symmetric T attenuator: its output voltage is $\frac1K$ of its input voltage, and when one side is loaded with $Z_0$ the other side also looks like $Z_0$. Compute it for 10 dB and $Z_0=50$ Ω.
@ skema/pad
. **Langkah 1.** Sebut lengan serinya $R_1$ dan kaki tengahnya $R_2$. Karena masukannya terlihat sebagai $Z_0$, arusnya $\frac{v_1}{Z_0}$, dan tegangan simpul tengah $v_m=v_1\frac{Z_0-R_1}{Z_0}$. Dari simpul tengah ke beban ada pembagi: $v_2=v_m\frac{Z_0}{Z_0+R_1}$. ¦ **Step 1.** Call the series arms $R_1$ and the middle leg $R_2$. As the input looks like $Z_0$, the current is $\frac{v_1}{Z_0}$, and the middle node is at $v_m=v_1\frac{Z_0-R_1}{Z_0}$. From the middle node to the load there is a divider: $v_2=v_m\frac{Z_0}{Z_0+R_1}$.
= \frac{v_1}{v_2}=\frac{Z_0+R_1}{Z_0-R_1}=K\quad\Rightarrow\quad R_1=Z_0\frac{K-1}{K+1}
. **Langkah 2.** Hambatan yang terlihat setelah $R_1$ harus $Z_0-R_1$, yaitu $R_2$ paralel ($R_1+Z_0$): ¦ **Step 2.** The resistance seen after $R_1$ must be $Z_0-R_1$, which is $R_2$ in parallel with ($R_1+Z_0$):
= \frac1{R_2}=\frac1{Z_0-R_1}-\frac1{Z_0+R_1}\quad\Rightarrow\quad R_2=Z_0\frac{2K}{K^2-1}
. **Langkah 3.** 10 dB berarti $K=\sqrt{10}$: $R_1=25.97$ Ω dan $R_2=35.14$ Ω. Karena kedua sisinya cocok, dua peredam 10 dB berantai tepat meredam 20 dB. ¦ **Step 3.** 10 dB means $K=\sqrt{10}$: $R_1=25.97$ Ω and $R_2=35.14$ Ω. As both sides are matched, two 10 dB attenuators in a chain give exactly 20 dB.
}
{ Tangga $RC$ **tiga** tahap dipakai sebagai umpan balik sebuah penguat membalik. Pada frekuensi berapa rangkaiannya bisa berayun sendiri, dan berapa penguatan yang diperlukan? ¦ A **three**-stage $RC$ ladder is used as the feedback of an inverting amplifier. At what frequency can the circuit oscillate by itself, and what gain does it need?
. Kalikan sekali lagi: isi kiri atas $T^3$ adalah $1+6x+5x^2+x^3$. Masukkan $x=ju$ dengan $u=\omega RC$: $1-5u^2+j(6u-u^3)$. ¦ Multiply once more: the top left entry of $T^3$ is $1+6x+5x^2+x^3$. Put $x=ju$ with $u=\omega RC$: $1-5u^2+j(6u-u^3)$.
. Tangganya harus membalik tanda, jadi hasilnya harus real: $u^2=6$, yaitu $\omega=\frac{\sqrt6}{RC}$. Di sana nilainya $1-30=-29$, jadi $H=-\frac1{29}$. Penguatnya harus menguatkan 29 kali supaya ayunannya bertahan. Rangkaian ini disebut **osilator geser fase**. ¦ The ladder must invert the sign, so the result must be real: $u^2=6$, that is $\omega=\frac{\sqrt6}{RC}$. There the value is $1-30=-29$, so $H=-\frac1{29}$. The amplifier must have a gain of 29 for the oscillation to last. This circuit is called a **phase-shift oscillator**.
}
{ Sebuah kotak punya $A=2$, $B=30$ Ω, $C=0.1$ S, $D=2$. Berapa hambatan masuknya dengan beban 10 Ω, dan berapa bagian tegangan yang sampai ke beban? ¦ A box has $A=2$, $B=30$ Ω, $C=0.1$ S, $D=2$. What is its input resistance with a 10 Ω load, and what fraction of the voltage reaches the load?
. Pada beban $v_2=R_L(-i_2)$. Jadi $Z_{in}=\frac{AR_L+B}{CR_L+D}=\frac{20+30}{1+2}=16.7$ Ω. ¦ At the load $v_2=R_L(-i_2)$. So $Z_{in}=\frac{AR_L+B}{CR_L+D}=\frac{20+30}{1+2}=16.7$ Ω.
. $\frac{v_1}{v_2}=A+\frac B{R_L}=5$, jadi seperlimanya sampai. $AD-BC=4-3=1$, jadi kotaknya resiprokal. ¦ $\frac{v_1}{v_2}=A+\frac B{R_L}=5$, so one fifth arrives. $AD-BC=4-3=1$, so the box is reciprocal.
}
? Dua dua-port dipasang berantai. Parameter mana yang dikalikan? ¦ Two two-ports are chained. Which parameters are multiplied?
+ $ABCD$
- $Z$
- $Y$
- $h$
^ Keluaran satu tahap langsung menjadi masukan tahap berikutnya. ¦ The output of one stage is directly the input of the next.
? $A=3$, $B=10$ Ω, $C=0.5$ S, $D=2$. Apakah dua-port ini resiprokal? ¦ $A=3$, $B=10$ Ω, $C=0.5$ S, $D=2$. Is this two-port reciprocal?
+ Ya, $AD-BC=1$ ¦ Yes, $AD-BC=1$
- Tidak, $AD-BC=11$ ¦ No, $AD-BC=11$
- Tidak, karena $A\ne D$ ¦ No, because $A\ne D$
- Tidak bisa ditentukan ¦ It cannot be determined
^ $3\cdot2-10\cdot0.5=1$.
? Dua dua-port $Y_a$ dan $Y_b$ dipasang paralel di kedua sisi. Berapa gabungannya? ¦ Two two-ports $Y_a$ and $Y_b$ are connected in parallel on both sides. What is the combination?
+ $Y_a+Y_b$
- $Y_aY_b$
- $(Y_a^{-1}+Y_b^{-1})^{-1}$
- $Y_a-Y_b$
^ Tegangannya sama dan arusnya dijumlahkan. ¦ The voltages are equal and the currents add.
? Bagaimana cara mengukur $z_{11}$? ¦ How is $z_{11}$ measured?
+ $\frac{v_1}{i_1}$ dengan port 2 terbuka ¦ $\frac{v_1}{i_1}$ with port 2 open
- $\frac{v_1}{i_1}$ dengan port 2 dihubung singkat ¦ $\frac{v_1}{i_1}$ with port 2 shorted
- $\frac{v_2}{i_1}$ dengan port 2 terbuka ¦ $\frac{v_2}{i_1}$ with port 2 open
- $\frac{v_1}{i_2}$ dengan port 1 terbuka ¦ $\frac{v_1}{i_2}$ with port 1 open
^ Terbuka berarti $i_2=0$. ¦ Open means $i_2=0$.
? Apa isi $A$ dari matriks $ABCD$? ¦ What is the entry $A$ of the $ABCD$ matrix?
+ $\frac{v_1}{v_2}$ dengan keluaran terbuka ¦ $\frac{v_1}{v_2}$ with the output open
- $\frac{v_2}{v_1}$ dengan keluaran terbuka ¦ $\frac{v_2}{v_1}$ with the output open
- $\frac{v_1}{i_1}$ dengan keluaran terbuka ¦ $\frac{v_1}{i_1}$ with the output open
- $\frac{i_1}{v_2}$ dengan keluaran terbuka ¦ $\frac{i_1}{v_2}$ with the output open
^ Karena itu $H=\frac1A$. ¦ That is why $H=\frac1A$.
? Tangga $LC$ dengan $L=1$ µH dan $C=1$ nF per sel. Di atas frekuensi sudut berapa sinyal diredam? ¦ An $LC$ ladder has $L=1$ µH and $C=1$ nF per cell. Above what angular frequency are signals attenuated?
+ $6.3\times10^7$ rad/s
- $3.2\times10^7$ rad/s
- $1.0\times10^7$ rad/s
- $2.0\times10^9$ rad/s
^ $\frac2{\sqrt{10^{-15}}}$.
`),

lesson('nonlinear', 'advanced', 'Rangkaian nonlinear dan dioda ¦ Nonlinear circuits and diodes', 'Elemen yang tidak mengikuti hukum Ohm, cara menghitungnya dengan tebakan yang diperbaiki, dan arti "sinyal kecil". ¦ Elements that do not obey Ohm\'s law, how to compute them by improving a guess, and the meaning of "small signal".', String.raw`
. Semua cara sejauh ini bergantung pada satu sifat: rangkaiannya linear. Dioda dan transistor tidak linear. Justru karena itu mereka bisa menyearahkan arus, menguatkan, dan menghitung. Bab ini menunjukkan cara menangani rangkaian yang mengandung elemen seperti itu. ¦ All methods so far rest on one property: the circuit is linear. Diodes and transistors are not. That is precisely why they can rectify, amplify and compute. This chapter shows how to handle circuits that contain such elements.
# Persamaan dioda ¦ The diode equation
: Dioda ¦ Diode :: Komponen yang mudah dilewati arus ke satu arah (dari **anoda** ke **katoda**) dan hampir tidak ke arah lain. ¦ A component that lets current pass easily in one direction (from **anode** to **cathode**) and hardly at all in the other.
. Arus dan tegangannya dihubungkan oleh sebuah eksponensial. Asalnya dari fisika semikonduktor dibahas di [jalur Elektronika](#/electronics): ¦ Its current and voltage are related by an exponential. Where that comes from in semiconductor physics is covered in [the Electronics track](#/electronics):
= i=I_s\left(e^{v/V_T}-1\right)\qquad V_T=\frac{kT}q\approx25.85\ \text{mV}\ \text{(300 K)}
. $I_s$ disebut **arus saturasi**, sangat kecil, misalnya $10^{-14}$ A. $V_T$ adalah **tegangan termal**, dengan $k$ tetapan Boltzmann, $T$ suhu mutlak, dan $q$ muatan elektron. ¦ $I_s$ is the **saturation current**, very small, for example $10^{-14}$ A. $V_T$ is the **thermal voltage**, with $k$ Boltzmann's constant, $T$ the absolute temperature and $q$ the electron charge.
. Kalau arusnya menjadi 10 kali, tegangannya hanya naik $V_T\ln10=59.5$ mV. Dari 1 µA sampai 1 A tegangannya bergeser hanya 0,36 V. Karena itu orang sering menganggap dioda yang menghantar bertegangan tetap sekitar 0,7 V. Itu bukan ambang yang tajam, melainkan akibat logaritma yang hampir datar. ¦ When the current grows tenfold, the voltage rises by only $V_T\ln10=59.5$ mV. From 1 µA to 1 A it moves by only 0.36 V. That is why a conducting diode is often taken to have a fixed voltage of about 0.7 V. This is no sharp threshold but the effect of a logarithm that is nearly flat.
# Mencari titik kerja ¦ Finding the operating point
@ skema/diodeR $I_s=10^{-14}$ A. Berapa tegangan dan arus diodanya? ¦ $I_s=10^{-14}$ A. What are the diode's voltage and current?
. KVL memberi $\frac{5-v}{1000}=I_s\left(e^{v/V_T}-1\right)$. Ruas kiri garis lurus, ruas kanan eksponensial. Persamaan seperti ini tidak bisa diselesaikan dengan aljabar biasa. ¦ KVL gives $\frac{5-v}{1000}=I_s\left(e^{v/V_T}-1\right)$. The left side is a straight line, the right side an exponential. Such an equation cannot be solved by ordinary algebra.
: Titik kerja ¦ Operating point :: Pasangan tegangan dan arus tetap $(V,I)$ yang memenuhi persamaan elemen dan persamaan rangkaiannya sekaligus. ¦ The pair of constant voltage and current $(V,I)$ that satisfies the equation of the element and that of the circuit at once.
: Garis beban ¦ Load line :: Garis lurus $i=\frac{V_{th}-v}{R_{th}}$ yang menyatakan rangkaian di luar elemen nonlinear. Perpotongannya dengan kurva elemen adalah titik kerja. ¦ The straight line $i=\frac{V_{th}-v}{R_{th}}$ that describes the circuit outside the nonlinear element. Where it crosses the curve of the element is the operating point.
. Gambar memberi perkiraan. Untuk angka yang teliti dipakai cara berikut. ¦ A drawing gives an estimate. For precise numbers the following method is used.
: Metode Newton-Raphson ¦ Newton-Raphson method :: Cara menyelesaikan $f(v)=0$ dengan memperbaiki tebakan berulang kali: ganti kurva dengan garis singgungnya di tebakan $v_k$, dan ambil titik nol garis itu sebagai tebakan berikutnya, $v_{k+1}=v_k-\frac{f(v_k)}{f'(v_k)}$. ¦ A way to solve $f(v)=0$ by repeatedly improving a guess: replace the curve by its tangent at the guess $v_k$, and take the zero of that line as the next guess, $v_{k+1}=v_k-\frac{f(v_k)}{f'(v_k)}$.
{! Satu langkah Newton untuk rangkaian berdioda sama dengan menyelesaikan rangkaian **linear** yang diodanya diganti resistor $\frac1{g_k}$ paralel dengan sumber arus $I_k$. ¦ One Newton step for a circuit with a diode is the same as solving a **linear** circuit in which the diode is replaced by a resistor $\frac1{g_k}$ in parallel with a current source $I_k$.
. Garis singgung kurva dioda di $v_k$ adalah $i=i(v_k)+g_k(v-v_k)$ dengan kemiringan $g_k=\frac{I_s}{V_T}e^{v_k/V_T}$. ¦ The tangent of the diode curve at $v_k$ is $i=i(v_k)+g_k(v-v_k)$ with slope $g_k=\frac{I_s}{V_T}e^{v_k/V_T}$.
. Susun ulang: $i=g_kv+I_k$ dengan $I_k=i(v_k)-g_kv_k$. Suku pertama adalah konduktansi $g_k$ dan suku kedua sumber arus tetap. $\blacksquare$ ¦ Rearrange: $i=g_kv+I_k$ with $I_k=i(v_k)-g_kv_k$. The first term is a conductance $g_k$ and the second a constant current source. $\blacksquare$
. **Batas berlakunya:** kalau tebakannya jauh, langkahnya bisa meleset sangat jauh. Lihat contoh berikut. ¦ **Where it stops:** if the guess is far off, a step can go badly wrong. See the next example.
}
{= Selesaikan rangkaian di atas, mulai dari tebakan 0,6 V. ¦ Solve the circuit above, starting from the guess 0.6 V.
. **Newton biasa** melompat ke 1,357 V, tempat dioda seharusnya mengalirkan $6\times10^8$ A. Dari sana setiap langkah hanya mundur sekitar $V_T$, jadi diperlukan puluhan langkah. ¦ **Plain Newton** jumps to 1.357 V, where the diode ought to carry $6\times10^8$ A. From there each step retreats by only about $V_T$, so dozens of steps are needed.
. **Perbaikannya:** untuk lompatan $\Delta v$ yang besar, percayai arusnya, bukan tegangannya, yaitu $v_{k+1}=v_k+V_T\ln\left(1+\frac{\Delta v}{V_T}\right)$. Lab di situs ini memakai cara itu: ¦ **The remedy:** for a large jump $\Delta v$, trust the current instead of the voltage: $v_{k+1}=v_k+V_T\ln\left(1+\frac{\Delta v}{V_T}\right)$. The lab on this site does so:
| Langkah ¦ Step | $v_k$ (V) | Kesalahan ¦ Error
| 0 | 0.600000 | 92 mV
| 1 | 0.688160 | 4.3 mV
| 2 | 0.692871 | 0.38 mV
| 3 | 0.692493 | 2.8 µV
| 4 | 0.692490 | < 1 nV
. Hasilnya $V=0.6925$ V dan $I=\frac{5-0.6925}{1000}=4.31$ mA. Di dekat jawaban, banyaknya angka yang benar kira-kira berlipat dua setiap langkah. ¦ The result is $V=0.6925$ V and $I=\frac{5-0.6925}{1000}=4.31$ mA. Close to the solution the number of correct digits roughly doubles with every step.
}
# Sinyal kecil ¦ Small signals
. Sekarang tambahkan sinyal kecil pada tegangan tetap itu. Selama ayunannya kecil, kurva di sekitar titik kerja hampir sama dengan garis singgungnya, dan rangkaiannya kembali linear **untuk sinyal itu**. ¦ Now add a small signal to that constant voltage. As long as its swing is small, the curve near the operating point is almost the same as its tangent, and the circuit is linear again **for the signal**.
: Hambatan sinyal kecil ¦ Small-signal resistance :: Kebalikan kemiringan kurva di titik kerja, $r_d=\frac{dv}{di}$. Untuk dioda $r_d=\frac{V_T}I$. ¦ The inverse slope of the curve at the operating point, $r_d=\frac{dv}{di}$. For a diode $r_d=\frac{V_T}I$.
. Rumus itu datang dari $\frac{di}{dv}=\frac{I_s}{V_T}e^{v/V_T}\approx\frac I{V_T}$. Untuk contoh kita $r_d=\frac{25.85}{4.31}=6.0$ Ω, sangat berbeda dari $\frac VI=161$ Ω. ¦ The formula comes from $\frac{di}{dv}=\frac{I_s}{V_T}e^{v/V_T}\approx\frac I{V_T}$. For our example $r_d=\frac{25.85}{4.31}=6.0$ Ω, very different from $\frac VI=161$ Ω.
{! Untuk $v=V_m\cos\omega t$ di atas titik kerja, amplitudo frekuensi $2\omega$ dalam arus dioda kira-kira $\dfrac{V_m}{4V_T}$ dari amplitudo $\omega$. ¦ For $v=V_m\cos\omega t$ on top of the operating point, the amplitude of the frequency $2\omega$ in the diode current is about $\dfrac{V_m}{4V_T}$ of the amplitude at $\omega$.
. **Asumsi:** $V_m\ll V_T$, supaya deretnya bisa dipotong setelah suku kuadrat. ¦ **Assumption:** $V_m\ll V_T$, so that the series may be cut after the square term.
. $\frac iI=e^{v/V_T}=1+\frac v{V_T}+\frac12\left(\frac v{V_T}\right)^2+\dots$ Suku linearnya beramplitudo $\frac{V_m}{V_T}$. ¦ $\frac iI=e^{v/V_T}=1+\frac v{V_T}+\frac12\left(\frac v{V_T}\right)^2+\dots$ The linear term has amplitude $\frac{V_m}{V_T}$.
. Karena $\cos^2\omega t=\frac12(1+\cos2\omega t)$, suku kuadratnya menghasilkan frekuensi $2\omega$ dengan amplitudo $\frac14\left(\frac{V_m}{V_T}\right)^2$. Bagi keduanya. $\blacksquare$ ¦ As $\cos^2\omega t=\frac12(1+\cos2\omega t)$, the square term yields the frequency $2\omega$ with amplitude $\frac14\left(\frac{V_m}{V_T}\right)^2$. Divide the two. $\blacksquare$
}
. Supaya frekuensi tambahan itu di bawah 1%, amplitudonya paling banyak sekitar 1 mV. Jadi "kecil" di sini berarti jauh lebih kecil daripada $V_T$. ¦ To keep this extra frequency below 1%, the amplitude can be at most about 1 mV. So "small" here means far smaller than $V_T$.
. Frekuensi baru tidak selalu merugikan. Kalau dua frekuensi masuk bersama, suku kuadrat menghasilkan juga $\cos(\omega_1-\omega_2)t$. Rangkaian yang memanfaatkannya disebut **mixer**, dan setiap radio memakainya. Rangkaian linear tidak pernah bisa membuat frekuensi baru. ¦ New frequencies are not always harmful. If two frequencies enter together, the square term also yields $\cos(\omega_1-\omega_2)t$. A circuit that exploits this is called a **mixer**, and every radio has one. A linear circuit can never create a new frequency.
# Penyearah dengan kapasitor ¦ The rectifier with a capacitor
. Pengisi daya mengubah tegangan bolak-balik menjadi tegangan yang hampir tetap. Rangkaian paling sederhana terdiri dari dioda yang mengisi kapasitor. Dioda menghantar hanya di dekat puncak sinus, dan di antara dua puncak kapasitor memberi arus ke beban sendirian. ¦ A charger turns alternating voltage into nearly constant voltage. The simplest circuit is a diode that charges a capacitor. The diode conducts only near the peaks of the sine, and between two peaks the capacitor supplies the load alone.
: Riak ¦ Ripple :: Besarnya naik turun tegangan keluaran, $\Delta V$. ¦ The size of the rise and fall of the output voltage, $\Delta V$.
# Simulasi penyearah ¦ Simulating the rectifier
. Selama satu periode $\frac1f$ kapasitor kehilangan muatan sekitar $\frac If$, jadi $\Delta V\approx\frac I{fC}=\frac{9.3\ \text{mA}}{50\cdot10^{-4}}=1.9$ V. Simulasinya memberi 1,5 V, karena dioda sudah menghantar lagi sebelum satu periode habis. ¦ During one period $\frac1f$ the capacitor loses a charge of about $\frac If$, so $\Delta V\approx\frac I{fC}=\frac{9.3\ \text{mA}}{50\cdot10^{-4}}=1.9$ V. The simulation gives 1.5 V, because the diode conducts again before a full period is over.
# Tantangan ¦ Challenges
{ Perkirakan arus terbesar dioda dalam penyearah tadi ($V_p=9.3$ V di keluaran, $\Delta V=1.5$ V, $C=100$ µF, 50 Hz). Mengapa kapasitor yang lebih besar memperburuknya? ¦ Estimate the peak diode current of that rectifier ($V_p=9.3$ V at the output, $\Delta V=1.5$ V, $C=100$ µF, 50 Hz). Why does a larger capacitor make it worse?
. **Langkah 1.** Dioda mulai menghantar ketika sinus mencapai $V_p-\Delta V$, pada sudut $\theta_c$ sebelum puncak. Di dekat puncak $\cos\theta\approx1-\frac{\theta^2}2$: ¦ **Step 1.** The diode begins to conduct when the sine reaches $V_p-\Delta V$, at an angle $\theta_c$ before the peak. Near the peak $\cos\theta\approx1-\frac{\theta^2}2$:
= \theta_c=\sqrt{\frac{2\Delta V}{V_p}}=\sqrt{\frac{3}{9.3}}=0.57\ \text{rad}
. **Langkah 2.** Arus kapasitornya $C\frac{dv}{dt}=\omega CV_p\sin\theta_c\approx0.16$ A. Ditambah arus beban, sekitar 0,17 A. Simulasinya memberi 0,15 A, 16 kali arus rata-ratanya. ¦ **Step 2.** The capacitor current is $C\frac{dv}{dt}=\omega CV_p\sin\theta_c\approx0.16$ A. With the load current that is about 0.17 A. The simulation gives 0.15 A, 16 times the average current.
. **Langkah 3.** $\Delta V\propto\frac1C$, jadi $\theta_c\propto\frac1{\sqrt C}$ dan arus puncaknya $\propto\sqrt C$. Muatan yang sama harus masuk dalam waktu yang makin singkat. Denyut arus inilah yang memperburuk faktor daya di [bab daya kompleks](#/circuits/lessons/daya-kompleks). ¦ **Step 3.** $\Delta V\propto\frac1C$, so $\theta_c\propto\frac1{\sqrt C}$ and the peak current $\propto\sqrt C$. The same charge must enter in an ever shorter time. These pulses are what spoil the power factor in [the chapter on complex power](#/circuits/lessons/daya-kompleks).
}
{ Sebuah op-amp punya resistor $R$ di masukan $-$ dan dioda sebagai umpan balik. Apa keluarannya untuk $v_i>0$? Bagaimana rangkaian seperti ini bisa mengalikan dua sinyal? ¦ An op-amp has a resistor $R$ at its $-$ input and a diode as feedback. What is its output for $v_i>0$? How can circuits of this kind multiply two signals?
. Masukan $-$ adalah ground semu, jadi arusnya $\frac{v_i}R$, dan seluruhnya lewat dioda. Tegangan diodanya $-v_o$: ¦ The $-$ input is a virtual ground, so the current is $\frac{v_i}R$, all of it through the diode. The diode voltage is $-v_o$:
= \frac{v_i}R=I_se^{-v_o/V_T}\quad\Rightarrow\quad v_o=-V_T\ln\frac{v_i}{RI_s}
. Jadi keluarannya logaritma masukan. Ambil logaritma kedua sinyal, jumlahkan, lalu lewatkan ke rangkaian dengan dioda dan resistor yang ditukar, yang menghitung eksponensial: $e^{\ln a+\ln b}=ab$. ¦ So the output is the logarithm of the input. Take the logarithms of both signals, add them, and pass the sum through a circuit with diode and resistor exchanged, which computes the exponential: $e^{\ln a+\ln b}=ab$.
}
{ Dua dioda yang sama dipasang **paralel** supaya masing-masing membawa setengah arus. Suhu salah satunya sedikit lebih tinggi, sehingga $I_s$-nya dua kali lebih besar. Bagaimana arusnya terbagi, dan apa yang terjadi selanjutnya? ¦ Two equal diodes are put in **parallel** so that each carries half the current. One is slightly warmer, so that its $I_s$ is twice as large. How does the current divide, and what happens next?
. Tegangannya sama, jadi arusnya sebanding dengan $I_s$: yang lebih hangat membawa $\frac23$. ¦ The voltages are equal, so the currents are proportional to $I_s$: the warmer one carries $\frac23$.
. Ia menerima daya lebih besar, menjadi lebih panas lagi, $I_s$-nya naik lagi, dan seterusnya, sampai ia membawa hampir seluruh arusnya. Resistor kecil yang seri dengan setiap dioda mencegah hal itu. ¦ It receives more power, gets hotter still, its $I_s$ rises again, and so on, until it carries almost all the current. A small resistor in series with each diode prevents this.
}
? Arus dioda naik dari 1 mA menjadi 100 mA. Tegangannya naik kira-kira… ¦ The current of a diode rises from 1 mA to 100 mA. Its voltage rises by about…
+ 120 mV
- 60 mV
- 0.7 V
- 7 mV
^ Dua kali 59,5 mV. ¦ Twice 59.5 mV.
? Setiap langkah Newton pada rangkaian nonlinear sama dengan… ¦ Each Newton step on a nonlinear circuit is the same as…
+ menyelesaikan sebuah rangkaian linear pengganti ¦ solving a linear substitute circuit
- menebak secara acak ¦ guessing at random
- mengabaikan diodanya ¦ ignoring the diode
- mengintegralkan terhadap waktu ¦ integrating over time
^ Dioda diganti resistor paralel sumber arus. ¦ The diode becomes a resistor in parallel with a current source.
? Berapa hambatan sinyal kecil dioda pada 0,5 mA? ¦ What is the small-signal resistance of a diode at 0.5 mA?
+ 52 Ω
- 1.4 kΩ
- 13 Ω
- 0.7 Ω
^ $\frac{25.85}{0.5}$.
? Masukannya 10 kHz dan 11 kHz, dan keluarannya mengandung 1 kHz. Rangkaiannya pasti… ¦ The inputs are 10 kHz and 11 kHz, and the output contains 1 kHz. The circuit must be…
+ nonlinear atau berubah terhadap waktu ¦ nonlinear or changing with time
- linear dengan pole di 1 kHz ¦ linear with a pole at 1 kHz
- tidak stabil ¦ unstable
- resiprokal ¦ reciprocal
^ Rangkaian linear yang tetap hanya mengubah amplitudo dan fase. ¦ A fixed linear circuit only changes amplitude and phase.
? Apa kegunaan garis beban? ¦ What is a load line used for?
+ Mencari titik kerja lewat perpotongan dengan kurva elemen ¦ Finding the operating point where it crosses the element's curve
- Menghitung daya terbesar op-amp ¦ Computing the maximum power of an op-amp
- Menggambar respons frekuensi ¦ Drawing a frequency response
- Mengukur suhu ¦ Measuring temperature
^ Garis itu menyatakan seluruh rangkaian linear di luar elemennya. ¦ The line describes the whole linear circuit outside the element.
? Kapasitor penyearah dijadikan 4 kali lebih besar. Riaknya menjadi kira-kira… ¦ The capacitor of a rectifier is made 4 times larger. The ripple becomes about…
+ $\frac14$ semula ¦ $\frac14$ of before
- 4 kali semula ¦ 4 times as large
- $\frac12$ semula ¦ $\frac12$ of before
- tetap ¦ unchanged
^ $\Delta V\approx\frac I{fC}$.
`),

lesson('transistor', 'advanced', 'Penguat MOSFET ¦ MOSFET amplifiers', 'Cara kerja transistor MOSFET, model sinyal kecilnya, dan penguat dari satu sampai dua transistor. ¦ How a MOSFET transistor works, its small-signal model, and amplifiers with one and two transistors.', String.raw`
. Di dalam setiap op-amp ada puluhan transistor. Transistorlah yang sebenarnya menguatkan. Bab ini menunjukkan bagaimana satu transistor menghasilkan penguatan, apa batasnya, dan bagaimana transistor kedua melampaui batas itu. Fisika di dalamnya dibahas lebih lengkap di [jalur Elektronika](#/electronics). ¦ Inside every op-amp there are dozens of transistors. They do the actual amplifying. This chapter shows how a single transistor produces gain, what its limits are, and how a second transistor goes beyond them. The physics inside is covered more fully in [the Electronics track](#/electronics).
# Apa itu MOSFET ¦ What a MOSFET is
: MOSFET ¦ MOSFET :: Transistor dengan tiga kaki utama: **gate** (G), **drain** (D), dan **source** (S). Tegangan antara gate dan source, $V_{GS}$, mengatur arus dari drain ke source, $I_D$. Gate terisolasi, jadi hampir tidak dilewati arus tetap. ¦ A transistor with three main legs: **gate** (G), **drain** (D) and **source** (S). The voltage between gate and source, $V_{GS}$, controls the current from drain to source, $I_D$. The gate is insulated, so almost no constant current enters it.
: Tegangan ambang ¦ Threshold voltage :: Tegangan $V_t$ yang harus dilewati $V_{GS}$ sebelum terbentuk lapisan penghantar (**kanal**) di bawah gate. Selisihnya, $V_{ov}=V_{GS}-V_t$, disebut **tegangan overdrive**. ¦ The voltage $V_t$ that $V_{GS}$ must exceed before a conducting layer (the **channel**) forms under the gate. The excess, $V_{ov}=V_{GS}-V_t$, is called the **overdrive voltage**.
. Jangan tertukar: $V_t$ di sini adalah tegangan ambang, bukan tegangan termal $V_T$ dari bab dioda. ¦ Do not mix them up: here $V_t$ is the threshold voltage, not the thermal voltage $V_T$ of the diode chapter.
{! Kalau $V_{DS}\ge V_{ov}$, arusnya $I_D=\frac12\mu C_{ox}\dfrac WL\,V_{ov}^2$, dan hampir tidak bergantung pada $V_{DS}$. ¦ If $V_{DS}\ge V_{ov}$, the current is $I_D=\frac12\mu C_{ox}\dfrac WL\,V_{ov}^2$, almost independent of $V_{DS}$.
. $\mu$ adalah mobilitas elektron, $C_{ox}$ kapasitansi gate per luas, $W$ lebar kanal, dan $L$ panjangnya. **Asumsi:** kanalnya panjang, sehingga kecepatan elektron sebanding dengan medan listrik. ¦ $\mu$ is the mobility of the electrons, $C_{ox}$ the gate capacitance per area, $W$ the width of the channel and $L$ its length. **Assumption:** the channel is long, so that the speed of the electrons is proportional to the electric field.
. **Langkah 1.** Gate dan kanal membentuk kapasitor. Di titik $x$ kanal bertegangan $V(x)$, jadi muatannya per luas $C_{ox}(V_{ov}-V(x))$. Arus = lebar × muatan per luas × kecepatan, dengan kecepatan $\mu\frac{dV}{dx}$: ¦ **Step 1.** Gate and channel form a capacitor. At the point $x$ the channel is at $V(x)$, so its charge per area is $C_{ox}(V_{ov}-V(x))$. Current = width × charge per area × speed, with speed $\mu\frac{dV}{dx}$:
= I_D\,dx=W\mu C_{ox}(V_{ov}-V)\,dV
. **Langkah 2.** Arusnya sama di setiap $x$. Integralkan dari source ($x=0$, $V=0$) sampai drain ($x=L$, $V=V_{DS}$): ¦ **Step 2.** The current is the same at every $x$. Integrate from source ($x=0$, $V=0$) to drain ($x=L$, $V=V_{DS}$):
= I_D=\mu C_{ox}\frac WL\left(V_{ov}V_{DS}-\tfrac12V_{DS}^2\right)
. **Langkah 3.** Pada $V_{DS}=V_{ov}$ muatan di ujung drain habis. Di atas nilai itu, kelebihan tegangannya jatuh di celah sempit di ujung, dan arusnya tidak naik lagi. Masukkan $V_{DS}=V_{ov}$. $\blacksquare$ ¦ **Step 3.** At $V_{DS}=V_{ov}$ the charge at the drain end runs out. Above that value the extra voltage drops across a narrow gap at the end, and the current no longer rises. Put $V_{DS}=V_{ov}$. $\blacksquare$
}
: Daerah saturasi ¦ Saturation region :: Keadaan $V_{DS}\ge V_{ov}>0$, tempat MOSFET bersikap seperti sumber arus yang diatur gate. Penguat bekerja di sini. ¦ The state $V_{DS}\ge V_{ov}>0$, in which the MOSFET behaves like a current source controlled by the gate. Amplifiers work here.
# Model sinyal kecil ¦ The small-signal model
. Seperti pada [dioda](#/circuits/lessons/nonlinear), kita pilih titik kerja dengan tegangan tetap, lalu mengganti kurvanya dengan garis singgung. Untuk sinyal kecil, MOSFET menjadi sumber arus dependen yang paralel dengan sebuah hambatan. ¦ As with [the diode](#/circuits/lessons/nonlinear), we choose an operating point with constant voltages and replace the curve by its tangent. For small signals a MOSFET becomes a dependent current source in parallel with a resistance.
: Transkonduktansi ¦ Transconductance :: $g_m=\frac{\partial I_D}{\partial V_{GS}}=\frac{2I_D}{V_{ov}}$, yaitu perubahan arus drain per volt perubahan di gate, dalam siemens. ¦ $g_m=\frac{\partial I_D}{\partial V_{GS}}=\frac{2I_D}{V_{ov}}$, the change of drain current per volt of change at the gate, in siemens.
: Hambatan keluaran ¦ Output resistance :: $r_o=\frac1{\lambda I_D}$. Arus sebenarnya masih naik sedikit dengan $V_{DS}$, dan $\lambda$ mengukur kenaikan itu. ¦ $r_o=\frac1{\lambda I_D}$. The current does in fact rise slightly with $V_{DS}$, and $\lambda$ measures that rise.
. Contoh yang kita pakai seterusnya: $I_D=0.2$ mA, $V_{ov}=0.2$ V, $\lambda=0.1$ /V. Jadi $g_m=2$ mS dan $r_o=50$ kΩ. ¦ The example we use from here on: $I_D=0.2$ mA, $V_{ov}=0.2$ V, $\lambda=0.1$ /V. So $g_m=2$ mS and $r_o=50$ kΩ.
: Penguatan intrinsik ¦ Intrinsic gain :: $g_mr_o=\frac2{\lambda V_{ov}}$, penguatan terbesar yang bisa dicapai satu transistor. Di contoh ini 100. ¦ $g_mr_o=\frac2{\lambda V_{ov}}$, the greatest gain that one transistor can reach. In the example it is 100.
# Hambatan yang terlihat dari kaki transistor ¦ The resistance seen from the transistor's legs
{! Dilihat ke **drain**, dengan hambatan $R_S$ di source: $R=r_o(1+g_mR_S)+R_S$. Dilihat ke **source**, dengan hambatan $R_D$ di drain: $R=\dfrac{r_o+R_D}{1+g_mr_o}$. ¦ Looking into the **drain**, with a resistance $R_S$ at the source: $R=r_o(1+g_mR_S)+R_S$. Looking into the **source**, with a resistance $R_D$ at the drain: $R=\dfrac{r_o+R_D}{1+g_mr_o}$.
. **Asumsi:** gate bertegangan tetap, jadi nol untuk sinyal. ¦ **Assumption:** the gate is at a constant voltage, so zero for the signal.
. **Drain.** Masukkan arus uji $i$. Arus yang sama keluar lewat $R_S$, jadi $v_s=iR_S$ dan $v_{gs}=-iR_S$. Arus di $r_o$ adalah $i-g_mv_{gs}=i(1+g_mR_S)$. Tegangannya $v=iR_S+i(1+g_mR_S)r_o$. ¦ **Drain.** Send in a test current $i$. The same current leaves through $R_S$, so $v_s=iR_S$ and $v_{gs}=-iR_S$. The current in $r_o$ is $i-g_mv_{gs}=i(1+g_mR_S)$. The voltage is $v=iR_S+i(1+g_mR_S)r_o$.
. **Source.** Pasang tegangan uji $v$, jadi $v_{gs}=-v$. Arus $i$ masuk di source dan keluar lewat $R_D$. Beda tegangan di $r_o$ adalah $v-iR_D$, dan arusnya $i-g_mv$: $v-iR_D=r_o(i-g_mv)$. Selesaikan untuk $\frac vi$. $\blacksquare$ ¦ **Source.** Apply a test voltage $v$, so $v_{gs}=-v$. The current $i$ enters at the source and leaves through $R_D$. The voltage across $r_o$ is $v-iR_D$ and its current $i-g_mv$: $v-iR_D=r_o(i-g_mv)$. Solve for $\frac vi$. $\blacksquare$
}
. Kalau $R_D\ll r_o$, hasil kedua kira-kira $\frac1{g_m}$, di sini 500 Ω. Jadi drain terlihat sebagai hambatan yang besar dan source sebagai hambatan yang kecil. ¦ If $R_D\ll r_o$, the second result is about $\frac1{g_m}$, here 500 Ω. So the drain looks like a large resistance and the source like a small one.
# Penguat common-source ¦ The common-source amplifier
: Common-source ¦ Common source :: Penguat dengan masukan di gate dan keluaran di drain. ¦ An amplifier with its input at the gate and its output at the drain.
@ skema/csAmp Tegangan tetap untuk titik kerja tidak digambar. ¦ The constant voltages for the operating point are not drawn.
. Kalau gate naik sedikit, arus drain naik, tegangan pada $R_D$ membesar, dan tegangan drain **turun**. Jadi penguatannya negatif. ¦ If the gate rises a little, the drain current rises, the voltage across $R_D$ grows, and the drain voltage **falls**. So the gain is negative.
{= Hitung penguatannya untuk $R_D=10$ kΩ, dengan $R_S=0$ dan dengan $R_S=1$ kΩ. ¦ Compute the gain for $R_D=10$ kΩ, with $R_S=0$ and with $R_S=1$ kΩ.
@ skema/csModel Model sinyal kecilnya. ¦ The small-signal model.
. **$R_S=0$:** arus $g_mv_i$ mengalir lewat $r_o\parallel R_D=8.33$ kΩ, jadi $A_v=-2\ \text{mS}\cdot8.33\ \text{kΩ}=-16.7$. ¦ **$R_S=0$:** the current $g_mv_i$ flows through $r_o\parallel R_D=8.33$ kΩ, so $A_v=-2\ \text{mS}\cdot8.33\ \text{kΩ}=-16.7$.
. **$R_S=1$ kΩ:** sebut arus drain $i$. Maka $v_s=iR_S$, $v_{gs}=v_i-iR_S$, dan $v_o=-iR_D$. Arus di $r_o$: $i-g_mv_{gs}=\frac{v_o-v_s}{r_o}$. Selesaikan untuk $i$: ¦ **$R_S=1$ kΩ:** call the drain current $i$. Then $v_s=iR_S$, $v_{gs}=v_i-iR_S$ and $v_o=-iR_D$. The current in $r_o$: $i-g_mv_{gs}=\frac{v_o-v_s}{r_o}$. Solve for $i$:
= A_v=\frac{-g_mr_oR_D}{r_o(1+g_mR_S)+R_S+R_D}=\frac{-10^6}{161\ \text{k}}=-6.21
. $R_S$ mengurangi penguatan, tetapi hasilnya mendekati $-\frac{R_D}{R_S+1/g_m}=-6.67$, yang lebih ditentukan oleh resistor daripada oleh transistor. Ini [umpan balik negatif](#/circuits/lessons/umpan-balik) dengan penguatan loop sekitar $g_mR_S$. ¦ $R_S$ reduces the gain, but the result comes close to $-\frac{R_D}{R_S+1/g_m}=-6.67$, which depends more on the resistors than on the transistor. It is [negative feedback](#/circuits/lessons/umpan-balik) with a loop gain of about $g_mR_S$.
}
# Efek Miller ¦ The Miller effect
. Di antara gate dan drain selalu ada kapasitansi kecil $C_{gd}$. Kelihatannya tidak penting, tetapi pengaruhnya diperbesar oleh penguatannya sendiri. ¦ Between gate and drain there is always a small capacitance $C_{gd}$. It looks unimportant, but its effect is enlarged by the gain itself.
: Kapasitansi Miller ¦ Miller capacitance :: Kapasitansi $C_M=C_{gd}(1+|A|)$ yang terasa di masukan penguat membalik dengan penguatan $-|A|$. ¦ The capacitance $C_M=C_{gd}(1+|A|)$ felt at the input of an inverting amplifier of gain $-|A|$.
. Alasannya sederhana: kalau gate naik $v$, drain turun $|A|v$, jadi tegangan pada $C_{gd}$ berubah $(1+|A|)v$, dan muatan yang harus diberikan masukan juga sebanyak itu. ¦ The reason is simple: if the gate rises by $v$, the drain falls by $|A|v$, so the voltage across $C_{gd}$ changes by $(1+|A|)v$, and the input must supply that much more charge.
{= $C_{gs}=50$ fF, $C_{gd}=10$ fF, sumber sinyal berhambatan 10 kΩ, dan penguatan $-16.7$. Perkirakan lebar pitanya. ¦ $C_{gs}=50$ fF, $C_{gd}=10$ fF, a signal source of 10 kΩ, and a gain of $-16.7$. Estimate the bandwidth.
. $C_M=10\cdot17.7=177$ fF. Kapasitansi totalnya $50+177=227$ fF, jadi $f=\frac1{2\pi\cdot10^4\cdot227\times10^{-15}}=70$ MHz. Simulasi lengkap memberi 68 MHz. ¦ $C_M=10\cdot17.7=177$ fF. The total is $50+177=227$ fF, so $f=\frac1{2\pi\cdot10^4\cdot227\times10^{-15}}=70$ MHz. A full simulation gives 68 MHz.
. Kapasitor yang lima kali lebih kecil ternyata yang paling menentukan. ¦ The capacitor that is five times smaller turns out to matter most.
}
# Kaskode ¦ The cascode
: Kaskode ¦ Cascode :: Dua transistor bertumpuk: yang bawah menerima sinyal di gate, dan yang atas, dengan gate bertegangan tetap, meneruskan arusnya ke beban. ¦ Two stacked transistors: the lower one receives the signal at its gate, and the upper one, with its gate at a constant voltage, passes the current on to the load.
. Transistor bawah sekarang melihat source transistor atas di drain-nya, yaitu hambatan kecil sekitar $\frac1{g_m}$. Penguatan di titik itu hanya sekitar $-1$, jadi efek Miller hampir hilang. Dari sisi keluaran, hambatannya menjadi sangat besar: ¦ The lower transistor now sees the source of the upper one at its drain, a small resistance of about $\frac1{g_m}$. The gain at that point is only about $-1$, so the Miller effect almost disappears. From the output side the resistance becomes very large:
= R_{out}=r_{o2}(1+g_{m2}r_{o1})+r_{o1}\approx g_mr_o^2=5.1\ \text{MΩ}
. Dengan beban yang hambatannya setinggi itu juga, penguatannya mendekati $(g_mr_o)^2=10^4$. Harganya adalah ruang tegangan, karena setiap transistor memerlukan paling sedikit $V_{ov}$ supaya tetap di saturasi. ¦ With a load of equally high resistance the gain approaches $(g_mr_o)^2=10^4$. The price is voltage headroom, as every transistor needs at least $V_{ov}$ to remain in saturation.
# Perbandingan lebar pita ¦ Comparing the bandwidths
# Tantangan ¦ Challenges
{ **Pasangan diferensial.** Source dua MOSFET yang sama disatukan dan dihubungkan ke sumber arus dengan hambatan $R_{SS}$. Setiap drain punya $R_D$ sendiri. Cari penguatan untuk **selisih** masukan, penguatan untuk bagian masukan yang **sama**, dan perbandingan keduanya. Abaikan $r_o$. ¦ **The differential pair.** The sources of two equal MOSFETs are joined and connected to a current source with resistance $R_{SS}$. Each drain has its own $R_D$. Find the gain for the **difference** of the inputs, the gain for the part that is **common** to both, and the ratio of the two. Ignore $r_o$.
. **Selisih.** Masukannya $\pm\frac{v_d}2$. Karena simetris, dorongan dari kiri dan kanan pada source saling menghapus, jadi source tidak bergerak dan bersikap seperti ground. Setiap sisi adalah penguat common-source: $\frac{v_{o1}}{v_d}=-\frac12g_mR_D$. ¦ **Difference.** The inputs are $\pm\frac{v_d}2$. By symmetry the pushes from left and right on the source cancel, so the source does not move and acts as ground. Each side is a common-source amplifier: $\frac{v_{o1}}{v_d}=-\frac12g_mR_D$.
. **Bagian yang sama.** Kedua sisi identik, jadi $R_{SS}$ boleh dibelah menjadi dua hambatan $2R_{SS}$ yang paralel. Setiap sisi punya $2R_{SS}$ di source-nya: $A_{cm}=\frac{-g_mR_D}{1+2g_mR_{SS}}$. ¦ **Common part.** Both sides are identical, so $R_{SS}$ may be split into two resistances $2R_{SS}$ in parallel. Each side has $2R_{SS}$ at its source: $A_{cm}=\frac{-g_mR_D}{1+2g_mR_{SS}}$.
. Perbandingannya disebut **CMRR** (common-mode rejection ratio): $\frac{1+2g_mR_{SS}}2\approx g_mR_{SS}$. Gangguan yang sama di kedua masukan ditolak sebaik mutu sumber arusnya. ¦ The ratio is called the **CMRR** (common-mode rejection ratio): $\frac{1+2g_mR_{SS}}2\approx g_mR_{SS}$. A disturbance equal on both inputs is rejected as well as the current source is good.
}
{ Rancang penguat common-source ($R_S=0$, abaikan $r_o$) dengan penguatan $-10$, $I_D=0.5$ mA, dan catu 1,8 V. Pilih $V_{ov}=0.2$ V. Apakah transistornya tetap di saturasi? ¦ Design a common-source amplifier ($R_S=0$, ignore $r_o$) with a gain of $-10$, $I_D=0.5$ mA and a 1.8 V supply. Choose $V_{ov}=0.2$ V. Does the transistor stay in saturation?
. $g_m=\frac{2\cdot0.5}{0.2}=5$ mS, jadi $R_D=\frac{10}{5\ \text{mS}}=2$ kΩ. Tegangan drain $1.8-0.5\cdot2=0.8$ V, di atas $V_{ov}=0.2$ V. Ya, dengan ruang turun 0,6 V. ¦ $g_m=\frac{2\cdot0.5}{0.2}=5$ mS, so $R_D=\frac{10}{5\ \text{mS}}=2$ kΩ. The drain is at $1.8-0.5\cdot2=0.8$ V, above $V_{ov}=0.2$ V. Yes, with room to fall by 0.6 V.
. Secara umum $|A_v|=\frac{2I_DR_D}{V_{ov}}$: penguatannya sama dengan dua kali tegangan pada $R_D$ dibagi $V_{ov}$. Jadi catu dayanya membatasi penguatan. ¦ In general $|A_v|=\frac{2I_DR_D}{V_{ov}}$: the gain is twice the voltage across $R_D$ divided by $V_{ov}$. So the supply limits the gain.
}
{ Tunjukkan bahwa untuk ukuran transistor yang tetap, penguatan intrinsik **turun** kalau arusnya dinaikkan, dan sebutkan apa yang diperoleh sebagai gantinya. ¦ Show that for a transistor of fixed size the intrinsic gain **falls** when the current is raised, and name what is gained in return.
. $V_{ov}\propto\sqrt{I_D}$, jadi $g_m=\frac{2I_D}{V_{ov}}\propto\sqrt{I_D}$ sedangkan $r_o\propto\frac1{I_D}$. Hasil kalinya $\propto\frac1{\sqrt{I_D}}$. ¦ $V_{ov}\propto\sqrt{I_D}$, so $g_m=\frac{2I_D}{V_{ov}}\propto\sqrt{I_D}$ while $r_o\propto\frac1{I_D}$. Their product is $\propto\frac1{\sqrt{I_D}}$.
. Sebagai gantinya $g_m$ lebih besar, sehingga kapasitansi yang sama bisa diisi lebih cepat. Jadi penguatan ditukar dengan kecepatan. ¦ In return $g_m$ is larger, so the same capacitance can be charged faster. Gain is traded for speed.
}
? Arus sebuah MOSFET dinaikkan 4 kali pada ukuran yang tetap. $g_m$ dan $g_mr_o$ menjadi… ¦ The current of a MOSFET is raised 4 times at fixed size. $g_m$ and $g_mr_o$ become…
+ 2 kali dan $\frac12$ kali ¦ 2 times and $\frac12$ times
- 4 kali dan 1 kali ¦ 4 times and 1 times
- 2 kali dan 2 kali ¦ 2 times and 2 times
- $\frac12$ kali dan 2 kali ¦ $\frac12$ times and 2 times
^ $g_m\propto\sqrt{I_D}$ dan $r_o\propto\frac1{I_D}$. ¦ $g_m\propto\sqrt{I_D}$ and $r_o\propto\frac1{I_D}$.
? Berapa kira-kira hambatan yang terlihat ke source kalau $g_m=5$ mS dan drain terhubung ke catu? ¦ What is roughly the resistance seen into the source if $g_m=5$ mS and the drain is at the supply?
+ 200 Ω
- 5 kΩ
- 50 kΩ
- 0
^ $\frac1{g_m}$.
? Mengapa kaskode memperlebar pita? ¦ Why does a cascode widen the bandwidth?
+ Penguatan di drain transistor masukan kecil, jadi kapasitansi Miller-nya kecil ¦ The gain at the input transistor's drain is small, so its Miller capacitance is small
- Arusnya lebih besar ¦ Its current is larger
- $C_{gd}$ hilang ¦ $C_{gd}$ disappears
- Bebannya lebih kecil ¦ Its load is smaller
^ $C_{gd}$ tetap ada, tetapi hanya dikalikan sekitar 2. ¦ $C_{gd}$ is still there but multiplied only by about 2.
? Pasangan diferensial dengan $g_m=1$ mS dan $R_{SS}=1$ MΩ. Berapa CMRR-nya? ¦ A differential pair has $g_m=1$ mS and $R_{SS}=1$ MΩ. What is its CMRR?
+ 60 dB
- 40 dB
- 80 dB
- 30 dB
^ $g_mR_{SS}=1000$.
? $V_t=0.5$ V, $V_{GS}=0.8$ V, $V_{DS}=0.2$ V. Apakah MOSFET ini di saturasi? ¦ $V_t=0.5$ V, $V_{GS}=0.8$ V, $V_{DS}=0.2$ V. Is this MOSFET in saturation?
+ Tidak, $V_{DS}$ harus paling sedikit 0,3 V ¦ No, $V_{DS}$ must be at least 0.3 V
- Ya, karena $V_{GS}>V_t$ ¦ Yes, because $V_{GS}>V_t$
- Tidak, transistornya mati ¦ No, the transistor is off
- Ya, karena $V_{DS}>0$ ¦ Yes, because $V_{DS}>0$
^ Syaratnya $V_{DS}\ge V_{ov}=0.3$ V. ¦ The condition is $V_{DS}\ge V_{ov}=0.3$ V.
? $C_{gd}=5$ fF dan penguatannya $-20$. Berapa kapasitansi Miller-nya? ¦ $C_{gd}=5$ fF and the gain is $-20$. What is the Miller capacitance?
+ 105 fF
- 100 fF
- 5 fF
- 95 fF
^ $5\cdot(1+20)$.
`),

lesson('saluran-transmisi', 'advanced', 'Saluran transmisi ¦ Transmission lines', 'Kabel yang begitu panjang sehingga sinyal memerlukan waktu untuk melewatinya, dan pantulan yang terjadi di ujungnya. ¦ Cables so long that a signal takes time to pass through them, and the reflections that occur at their ends.', String.raw`
. Di [bab Maxwell](#/circuits/lessons/maxwell-kirchhoff) kita melihat bahwa sebuah kawat hanya boleh dianggap satu simpul kalau ia jauh lebih pendek daripada panjang gelombang. Kabel antena, kabel jaringan, dan jalur cepat di papan komputer melanggar syarat itu. Tegangan di kedua ujungnya bisa berbeda pada saat yang sama. ¦ In [the chapter on Maxwell](#/circuits/lessons/maxwell-kirchhoff) we saw that a wire may be treated as one node only if it is much shorter than the wavelength. Antenna cables, network cables and fast traces on a computer board break that condition. The voltages at their two ends can differ at the same moment.
# Persamaan gelombang dari Kirchhoff ¦ The wave equation from Kirchhoff
. Potonglah kabel itu menjadi irisan yang sangat pendek, $dx$. Setiap irisan cukup kecil untuk hukum Kirchhoff. Kedua penghantarnya punya induktansi $L$ dan kapasitansi $C$ **per meter**. ¦ Cut the cable into very short slices $dx$. Each slice is small enough for Kirchhoff's laws. Its two conductors have an inductance $L$ and a capacitance $C$ **per metre**.
: Saluran transmisi ¦ Transmission line :: Sepasang penghantar yang cukup panjang sehingga waktu rambat sinyalnya harus diperhitungkan. ¦ A pair of conductors long enough that the travel time of signals must be taken into account.
{! Tegangan di saluran tanpa rugi berupa gelombang yang bergerak dengan kecepatan $u=\dfrac1{\sqrt{LC}}$, dan untuk gelombang ke satu arah $\dfrac vi=Z_0=\sqrt{\dfrac LC}$. ¦ The voltage on a lossless line consists of waves that move at the speed $u=\dfrac1{\sqrt{LC}}$, and for a wave in one direction $\dfrac vi=Z_0=\sqrt{\dfrac LC}$.
. **Langkah 1.** KVL pada satu irisan: tegangan turun sebesar $L\,dx\,\frac{\partial i}{\partial t}$. KCL: arus berkurang sebesar $C\,dx\,\frac{\partial v}{\partial t}$. Bagi dengan $dx$: ¦ **Step 1.** KVL on one slice: the voltage drops by $L\,dx\,\frac{\partial i}{\partial t}$. KCL: the current decreases by $C\,dx\,\frac{\partial v}{\partial t}$. Divide by $dx$:
= \frac{\partial v}{\partial x}=-L\frac{\partial i}{\partial t}\qquad\frac{\partial i}{\partial x}=-C\frac{\partial v}{\partial t}
. **Langkah 2.** Turunkan yang pertama terhadap $x$ dan masukkan yang kedua: $\frac{\partial^2v}{\partial x^2}=LC\frac{\partial^2v}{\partial t^2}$. Ini persamaan gelombang. Setiap fungsi $f(x-ut)$ memenuhinya kalau $u^2=\frac1{LC}$. Bentuknya bergeser ke kanan tanpa berubah. $f(x+ut)$ bergeser ke kiri. ¦ **Step 2.** Differentiate the first with respect to $x$ and insert the second: $\frac{\partial^2v}{\partial x^2}=LC\frac{\partial^2v}{\partial t^2}$. This is the wave equation. Every function $f(x-ut)$ satisfies it if $u^2=\frac1{LC}$. Its shape moves to the right unchanged. $f(x+ut)$ moves to the left.
. **Langkah 3.** Untuk $v=f(x-ut)$, persamaan kedua memberi $\frac{\partial i}{\partial x}=Cuf'$, jadi $i=Cuf=\frac v{Z_0}$ dengan $Z_0=\frac1{Cu}=\sqrt{\frac LC}$. Untuk gelombang ke kiri tandanya terbalik, $i=-\frac v{Z_0}$. $\blacksquare$ ¦ **Step 3.** For $v=f(x-ut)$ the second equation gives $\frac{\partial i}{\partial x}=Cuf'$, so $i=Cuf=\frac v{Z_0}$ with $Z_0=\frac1{Cu}=\sqrt{\frac LC}$. For a wave to the left the sign is reversed, $i=-\frac v{Z_0}$. $\blacksquare$
. **Batas berlakunya:** kabel sungguhan punya hambatan, sehingga gelombangnya makin lemah sepanjang jalan. ¦ **Where it stops:** real cables have resistance, so the wave weakens along the way.
}
: Impedansi karakteristik ¦ Characteristic impedance :: $Z_0=\sqrt{\frac LC}$, perbandingan tegangan dan arus dalam gelombang yang berjalan ke satu arah. Nilai yang umum 50 Ω dan 75 Ω. ¦ $Z_0=\sqrt{\frac LC}$, the ratio of voltage to current in a wave travelling in one direction. Common values are 50 Ω and 75 Ω.
. $Z_0$ bukan hambatan yang membuang daya. Energinya hanya diteruskan sepanjang kabel. Kalau ohmmeter biasa dipasang pada kabel 50 Ω yang ujungnya terbuka, bacaannya tak hingga, karena pantulan dari ujungnya sudah lama kembali. ¦ $Z_0$ is not a resistance that burns power. The energy is just passed along the cable. An ordinary ohmmeter on a 50 Ω cable with an open end reads infinity, because the reflection from the end has long returned.
# Pantulan ¦ Reflections
. Di ujung kabel ada beban $Z_L$, yang memaksa $\frac vi=Z_L$. Gelombang yang datang punya $\frac vi=Z_0$. Kalau keduanya berbeda, satu gelombang tidak bisa memenuhi syarat itu, jadi muncul gelombang kedua yang berjalan kembali. ¦ At the end of the cable there is a load $Z_L$, which forces $\frac vi=Z_L$. The arriving wave has $\frac vi=Z_0$. If the two differ, a single wave cannot satisfy the condition, so a second wave appears that travels back.
: Koefisien pantul ¦ Reflection coefficient :: Perbandingan $\Gamma=\frac{V^-}{V^+}$ antara gelombang pantul $V^-$ dan gelombang datang $V^+$ di ujung kabel. ¦ The ratio $\Gamma=\frac{V^-}{V^+}$ of the reflected wave $V^-$ to the incident wave $V^+$ at the end of the cable.
{! $\Gamma=\dfrac{Z_L-Z_0}{Z_L+Z_0}$.
. Di ujung, tegangannya $V^++V^-$ dan arusnya $\frac{V^+-V^-}{Z_0}$. Perbandingannya harus $Z_L$: ¦ At the end the voltage is $V^++V^-$ and the current $\frac{V^+-V^-}{Z_0}$. Their ratio must be $Z_L$:
= Z_L=Z_0\,\frac{1+\Gamma}{1-\Gamma}
. Selesaikan untuk $\Gamma$. $\blacksquare$ ¦ Solve for $\Gamma$. $\blacksquare$
}
| Ujung kabel ¦ End of the cable | $\Gamma$ | Yang terjadi ¦ What happens
| terbuka ¦ open | $+1$ | dipantulkan utuh, tegangan di ujung menjadi dua kali ¦ fully reflected, the voltage at the end doubles
| dihubung singkat ¦ shorted | $-1$ | dipantulkan terbalik, tegangan di ujung nol ¦ reflected inverted, the voltage at the end is zero
| $Z_L=Z_0$ | $0$ | tidak ada pantulan ¦ no reflection
: Terminasi ¦ Termination :: Resistor sebesar $Z_0$ di ujung kabel, yang menyerap gelombang sehingga tidak ada yang kembali. ¦ A resistor of value $Z_0$ at the end of a cable, which absorbs the wave so that nothing returns.
# Melihat gelombangnya ¦ Watching the wave
. Baca kedua kurva menurut urutan waktunya. Mula-mula sumber hanya merasakan $Z_0$, karena gelombangnya belum sampai di ujung. Resistor sumber 50 Ω dan $Z_0$ membagi 1 V, jadi masukannya 0,5 V. Setelah 5 ns gelombangnya tiba di ujung yang terbuka, dipantulkan utuh, dan tegangan di sana melompat ke 1 V. Setelah 10 ns pantulannya sampai di sumber. Hambatan sumbernya sama dengan $Z_0$, jadi pantulan itu diserap dan semuanya tenang. ¦ Read the two curves in order of time. At first the source feels only $Z_0$, as the wave has not reached the end. The 50 Ω source resistor and $Z_0$ share the 1 V, so the input is at 0.5 V. After 5 ns the wave arrives at the open end, is fully reflected, and the voltage there jumps to 1 V. After 10 ns the reflection reaches the source. The source resistance equals $Z_0$, so the reflection is absorbed and all is quiet.
. Kabelnya ditiru dengan 30 sel $LC$. Riak kecil di kurva berasal dari pemotongan itu, bukan dari kabel yang sebenarnya. ¦ The cable is imitated by 30 $LC$ cells. The small ripples in the curves come from that slicing, not from a real cable.
. Dari waktu kembalinya pantulan, letak kerusakan pada kabel bisa dihitung. Cara mengukur ini disebut **TDR** (time-domain reflectometry). ¦ From the return time of a reflection one can compute where a cable is damaged. This way of measuring is called **TDR** (time-domain reflectometry).
{= Kabel dengan $u=2\times10^8$ m/s menunjukkan pantulan terbalik setelah 300 ns. Di mana kerusakannya dan apa jenisnya? ¦ A cable with $u=2\times10^8$ m/s shows an inverted reflection after 300 ns. Where is the fault and of what kind is it?
. Gelombangnya menempuh jalan pergi dan pulang, jadi jaraknya $\frac{2\times10^8\cdot300\times10^{-9}}2=30$ m. Pantulan yang terbalik berarti $\Gamma<0$, jadi hambatannya lebih kecil daripada $Z_0$: hubung singkat, atau hampir. ¦ The wave travels there and back, so the distance is $\frac{2\times10^8\cdot300\times10^{-9}}2=30$ m. An inverted reflection means $\Gamma<0$, so the resistance is below $Z_0$: a short circuit, or nearly one.
}
# Kapan pantulan perlu dipikirkan ¦ When reflections matter
. Kalau pantulannya kembali sebelum tepi sinyal selesai naik, pengaruhnya tenggelam di dalam tepi itu. Aturan praktisnya: aman kalau waktu bolak-balik kurang dari sepertiga waktu naik. Di papan rangkaian biasa ($u\approx15$ cm/ns) dengan waktu naik 1 ns, batasnya 2,5 cm. ¦ If the reflection returns before the edge of the signal has finished rising, its effect drowns in that edge. The rule of thumb: safe if the round trip takes less than a third of the rise time. On an ordinary circuit board ($u\approx15$ cm/ns) with a rise time of 1 ns, the limit is 2.5 cm.
! Yang menentukan adalah **waktu naik**, bukan frekuensi jamnya. Sinyal jam 1 MHz dengan tepi 1 ns tetap memerlukan terminasi. ¦ What decides is the **rise time**, not the clock frequency. A 1 MHz clock with 1 ns edges still needs termination.
# Sinus di saluran transmisi ¦ Sines on a transmission line
. Untuk sinus, gelombang datang dan pantul bercampur di setiap titik, dan impedansi yang terlihat bergantung pada jaraknya ke beban. ¦ For sines, incident and reflected waves mix at every point, and the impedance one sees depends on the distance to the load.
{! Pada jarak $\ell$ dari beban, $Z_{in}=Z_0\dfrac{Z_L+jZ_0\tan\beta\ell}{Z_0+jZ_L\tan\beta\ell}$ dengan $\beta=\dfrac{2\pi}\lambda$. ¦ At a distance $\ell$ from the load, $Z_{in}=Z_0\dfrac{Z_L+jZ_0\tan\beta\ell}{Z_0+jZ_L\tan\beta\ell}$ with $\beta=\dfrac{2\pi}\lambda$.
. **Langkah 1.** Sejauh $\ell$ sebelum beban, gelombang datang mendahului fase $+\beta\ell$ dan gelombang pantul tertinggal $-\beta\ell$. Jadi $\Gamma(\ell)=\Gamma_Le^{-2j\beta\ell}$: panjangnya tetap, hanya sudutnya yang berputar. ¦ **Step 1.** At $\ell$ before the load the incident wave is ahead by the phase $+\beta\ell$ and the reflected one behind by $-\beta\ell$. So $\Gamma(\ell)=\Gamma_Le^{-2j\beta\ell}$: its length stays, only its angle rotates.
. **Langkah 2.** Masukkan ke $Z_{in}=Z_0\frac{1+\Gamma(\ell)}{1-\Gamma(\ell)}$ dan kalikan dengan $(Z_L+Z_0)e^{j\beta\ell}$: ¦ **Step 2.** Put this into $Z_{in}=Z_0\frac{1+\Gamma(\ell)}{1-\Gamma(\ell)}$ and multiply by $(Z_L+Z_0)e^{j\beta\ell}$:
= Z_{in}=Z_0\frac{(Z_L+Z_0)e^{j\beta\ell}+(Z_L-Z_0)e^{-j\beta\ell}}{(Z_L+Z_0)e^{j\beta\ell}-(Z_L-Z_0)e^{-j\beta\ell}}
. **Langkah 3.** Pakai $e^{j\beta\ell}\pm e^{-j\beta\ell}=2\cos\beta\ell$ atau $2j\sin\beta\ell$, lalu bagi dengan $\cos\beta\ell$. $\blacksquare$ ¦ **Step 3.** Use $e^{j\beta\ell}\pm e^{-j\beta\ell}=2\cos\beta\ell$ or $2j\sin\beta\ell$, and divide by $\cos\beta\ell$. $\blacksquare$
}
| Panjang ¦ Length | $Z_{in}$ | Artinya ¦ Meaning
| $\frac\lambda2$ | $Z_L$ | seolah kabelnya tidak ada ¦ as if the cable were not there
| $\frac\lambda4$ | $\frac{Z_0^2}{Z_L}$ | hubung singkat terlihat terbuka, dan sebaliknya ¦ a short looks open, and vice versa
| $<\frac\lambda4$, ujung singkat ¦ $<\frac\lambda4$, shorted end | $jZ_0\tan\beta\ell$ | bersikap seperti induktor ¦ behaves like an inductor
# Tantangan ¦ Challenges
{ Beban $Z_L=100+j50$ Ω ada di ujung kabel 50 Ω. Cari $\Gamma$, bagian daya yang dipantulkan, dan cara mencocokkannya dengan sepotong kabel sepanjang $\frac\lambda4$. ¦ A load $Z_L=100+j50$ Ω sits at the end of a 50 Ω cable. Find $\Gamma$, the fraction of power reflected, and a way to match it with a piece of cable of length $\frac\lambda4$.
. $\Gamma=\frac{50+j50}{150+j50}=0.4+j0.2=0.447\angle26.6°$. Daya yang dipantulkan $|\Gamma|^2=20\%$. ¦ $\Gamma=\frac{50+j50}{150+j50}=0.4+j0.2=0.447\angle26.6°$. The reflected power is $|\Gamma|^2=20\%$.
. Potongan $\frac\lambda4$ hanya mencocokkan impedansi real. Mundur dulu sampai $\Gamma$ real dan positif: $2\beta\ell=26.6°$, jadi $\ell=\frac{26.6}{720}\lambda=0.037\lambda$. Di sana $Z=50\cdot\frac{1.447}{0.553}=131$ Ω. ¦ A piece of $\frac\lambda4$ only matches real impedances. First move back until $\Gamma$ is real and positive: $2\beta\ell=26.6°$, so $\ell=\frac{26.6}{720}\lambda=0.037\lambda$. There $Z=50\cdot\frac{1.447}{0.553}=131$ Ω.
. Potongan $\frac\lambda4$ mengubahnya menjadi $\frac{Z_T^2}{131}$, yang harus 50 Ω: $Z_T=\sqrt{50\cdot131}=80.9$ Ω. ¦ The $\frac\lambda4$ piece turns this into $\frac{Z_T^2}{131}$, which must be 50 Ω: $Z_T=\sqrt{50\cdot131}=80.9$ Ω.
}
{ Sumber dengan hambatan 25 Ω memberi lompatan 1 V ke kabel 50 Ω yang ujungnya terbuka. Waktu tempuhnya $t_d$. Bagaimana tegangan di ujungnya berubah terhadap waktu? ¦ A source with 25 Ω of resistance sends a 1 V jump into a 50 Ω cable with an open end. The travel time is $t_d$. How does the voltage at the end change with time?
. Gelombang pertama $\frac{50}{75}=0.667$ V. Di ujung $\Gamma_L=1$, di sumber $\Gamma_S=\frac{25-50}{25+50}=-\frac13$. Setiap kali gelombang tiba, tegangan ujung bertambah dua kali gelombang itu: ¦ The first wave is $\frac{50}{75}=0.667$ V. At the end $\Gamma_L=1$, at the source $\Gamma_S=\frac{25-50}{25+50}=-\frac13$. With each arrival the end voltage gains twice the wave:
| Waktu ¦ Time | $t_d$ | $3t_d$ | $5t_d$ | $7t_d$
| Tegangan ujung ¦ End voltage | 1.333 V | 0.889 V | 1.037 V | 0.988 V
. Deret geometrinya berjumlah $\frac{1.333}{1+1/3}=1$ V, sesuai dengan rangkaian terbuka. Ayunan yang terlihat di jalur digital sering berasal dari deret ini. ¦ The geometric series adds up to $\frac{1.333}{1+1/3}=1$ V, as an open circuit requires. The ringing seen on digital traces often comes from this series.
}
{ Kabel dengan rugi punya hambatan $R$ dan konduktansi $G$ per meter. Heaviside menemukan bahwa bentuk sinyal tetap terjaga kalau $\frac RL=\frac GC$. Tunjukkan bahwa saat itu $Z_0$ tidak bergantung pada frekuensi. ¦ A lossy cable has a resistance $R$ and a conductance $G$ per metre. Heaviside found that the shape of signals is preserved if $\frac RL=\frac GC$. Show that $Z_0$ is then independent of frequency.
. Untuk sinus, ganti $j\omega L$ dengan $R+j\omega L$ dan $j\omega C$ dengan $G+j\omega C$. Jadi $Z_0=\sqrt{\frac{R+j\omega L}{G+j\omega C}}$. ¦ For sines, replace $j\omega L$ by $R+j\omega L$ and $j\omega C$ by $G+j\omega C$. So $Z_0=\sqrt{\frac{R+j\omega L}{G+j\omega C}}$.
. Tulis $R+j\omega L=L\left(\frac RL+j\omega\right)$ dan $G+j\omega C=C\left(\frac GC+j\omega\right)$. Kalau $\frac RL=\frac GC$, kurungnya saling coret dan $Z_0=\sqrt{\frac LC}$. $\blacksquare$ Redamannya $\sqrt{RG}$ juga sama untuk semua frekuensi. Karena itu kabel telepon jarak jauh dahulu diberi induktor tambahan. ¦ Write $R+j\omega L=L\left(\frac RL+j\omega\right)$ and $G+j\omega C=C\left(\frac GC+j\omega\right)$. If $\frac RL=\frac GC$ the brackets cancel and $Z_0=\sqrt{\frac LC}$. $\blacksquare$ The attenuation $\sqrt{RG}$ is also the same for all frequencies. That is why long-distance telephone cables used to be fitted with extra inductors.
}
? Kabel 75 Ω berakhir di resistor 25 Ω. Berapa $\Gamma$? ¦ A 75 Ω cable ends in a 25 Ω resistor. What is $\Gamma$?
+ −0.5
- +0.5
- −0.33
- 0
^ $\frac{25-75}{25+75}$.
? Kabel 50 Ω sepanjang $\frac\lambda4$ dihubung singkat di ujungnya. Berapa impedansi masuknya? ¦ A 50 Ω cable of length $\frac\lambda4$ is shorted at its end. What is its input impedance?
+ Tak hingga ¦ Infinite
- 0
- 50 Ω
- 25 Ω
^ $\frac{Z_0^2}0$.
? Apa yang menentukan apakah jalur digital memerlukan terminasi? ¦ What decides whether a digital trace needs termination?
+ Waktu naik dibandingkan waktu tempuh ¦ The rise time compared with the travel time
- Frekuensi jam ¦ The clock frequency
- Lebar jalur ¦ The width of the trace
- Tegangan catu ¦ The supply voltage
^ Tepi sinyal mengandung frekuensi yang tinggi. ¦ The edge of the signal contains the high frequencies.
? Ohmmeter yang sangat cepat dipasang ke kabel 50 Ω sepanjang 1 km dengan ujung terbuka. Apa yang terbaca di mikrodetik pertama? ¦ A very fast ohmmeter is connected to 1 km of 50 Ω cable with an open end. What does it read in the first microsecond?
+ 50 Ω
- Tak hingga ¦ Infinity
- 0
- 100 Ω
^ Pantulannya baru kembali setelah sekitar 10 µs. ¦ The reflection returns only after about 10 µs.
? $L=250$ nH/m dan $C=100$ pF/m. Berapa $Z_0$ dan $u$? ¦ $L=250$ nH/m and $C=100$ pF/m. What are $Z_0$ and $u$?
+ 50 Ω dan $2\times10^8$ m/s ¦ 50 Ω and $2\times10^8$ m/s
- 50 Ω dan $3\times10^8$ m/s ¦ 50 Ω and $3\times10^8$ m/s
- 2500 Ω dan $2\times10^8$ m/s ¦ 2500 Ω and $2\times10^8$ m/s
- 75 Ω dan $2\times10^8$ m/s ¦ 75 Ω and $2\times10^8$ m/s
^ $\sqrt{2500}$ dan $\frac1{\sqrt{2.5\times10^{-17}}}$. ¦ $\sqrt{2500}$ and $\frac1{\sqrt{2.5\times10^{-17}}}$.
? $|\Gamma|=0.3$. Berapa bagian daya yang sampai ke beban? ¦ $|\Gamma|=0.3$. What fraction of the power reaches the load?
+ 91%
- 70%
- 30%
- 9%
^ $1-|\Gamma|^2$.
`),

lesson('derau', 'advanced', 'Derau: batas dari termodinamika ¦ Noise: the limit set by thermodynamics', 'Mengapa setiap resistor menghasilkan tegangan acak, cara menghitungnya, dan cara merancang penguat yang tenang. ¦ Why every resistor produces a random voltage, how to calculate it, and how to design a quiet amplifier.', String.raw`
. Naikkan volume pengeras suara tanpa memutar apa-apa, dan terdengar desis. Desis itu tidak bisa dihilangkan sepenuhnya dengan komponen yang lebih baik. Sebagian darinya diwajibkan oleh hukum termodinamika. Bab ini mencari besarnya, karena besarnya itulah yang menentukan sinyal terkecil yang masih bisa dilihat. ¦ Turn up a loudspeaker with nothing playing and you hear a hiss. That hiss cannot be removed entirely by better components. Part of it is demanded by the laws of thermodynamics. This chapter finds its size, because that size decides the smallest signal that can still be seen.
# Mengukur sesuatu yang acak ¦ Measuring something random
: Derau ¦ Noise :: Tegangan atau arus acak yang bercampur dengan sinyal. Rata-ratanya nol, jadi ukurannya adalah nilai efektif $v_n=\sqrt{\langle v^2\rangle}$, dengan $\langle\ \rangle$ berarti rata-rata. ¦ A random voltage or current mixed with the signal. Its average is zero, so it is measured by its effective value $v_n=\sqrt{\langle v^2\rangle}$, where $\langle\ \rangle$ means the average.
: Rapat derau ¦ Noise density :: Besar $\langle v^2\rangle$ per hertz lebar pita, $S_v(f)$ dalam V²/Hz. Akarnya, $e_n=\sqrt{S_v}$, biasanya ditulis dalam nV/√Hz. ¦ The amount of $\langle v^2\rangle$ per hertz of bandwidth, $S_v(f)$ in V²/Hz. Its square root, $e_n=\sqrt{S_v}$, is usually given in nV/√Hz.
. Jadi derau dengan rapat yang rata pada lebar pita $B$ punya nilai efektif $e_n\sqrt B$. Karena itu lebar pita yang tidak diperlukan selalu merugikan. ¦ So noise of flat density over a bandwidth $B$ has the effective value $e_n\sqrt B$. That is why bandwidth that is not needed always does harm.
# Derau termal ¦ Thermal noise
. Atom dan elektron di dalam resistor bergerak acak karena panas, dan gerakan muatan itu menghasilkan tegangan. Termodinamika bahkan mewajibkannya: benda yang bisa mengubah energi listrik menjadi panas harus juga bisa mengubah panas menjadi listrik, sama banyaknya saat setimbang. ¦ The atoms and electrons in a resistor move randomly because of heat, and the motion of the charges produces a voltage. Thermodynamics even demands it: a body that can turn electrical energy into heat must also turn heat into electricity, in equal amounts at equilibrium.
{! Resistor $R$ pada suhu mutlak $T$ punya rapat derau $S_v=4kTR$, dengan $k=1.38\times10^{-23}$ J/K. ¦ A resistor $R$ at absolute temperature $T$ has the noise density $S_v=4kTR$, with $k=1.38\times10^{-23}$ J/K.
. **Asumsi:** resistornya setimbang dengan sekitarnya, dan rapat deraunya sama di semua frekuensi yang penting. ¦ **Assumption:** the resistor is in equilibrium with its surroundings, and its noise density is the same at all relevant frequencies.
. **Langkah 1.** Pasang $R$ paralel dengan kapasitor $C$ dan tunggu sampai setimbang. Menurut mekanika statistik, setiap simpanan energi yang berbentuk kuadrat, seperti $\frac12Cv^2$, menyimpan rata-rata $\frac12kT$. Jadi $\langle v^2\rangle=\frac{kT}C$. ¦ **Step 1.** Put $R$ across a capacitor $C$ and wait for equilibrium. By statistical mechanics every store of energy of square form, such as $\frac12Cv^2$, holds $\frac12kT$ on average. So $\langle v^2\rangle=\frac{kT}C$.
. **Langkah 2.** Derau itu berasal dari $R$ dengan rapat $S$ yang belum diketahui, lalu disaring oleh rangkaian $RC$: ¦ **Step 2.** That noise comes from $R$ with an unknown density $S$, and is filtered by the $RC$ circuit:
= \langle v^2\rangle=\int_0^\infty\frac{S\,df}{1+(2\pi fRC)^2}=\frac S{4RC}
. **Langkah 3.** Samakan kedua hasil itu: $S=4kTR$. $\blacksquare$ ¦ **Step 3.** Equate the two results: $S=4kTR$. $\blacksquare$
. **Batas berlakunya:** sampai sekitar 6 THz pada suhu kamar. Di atas itu mekanika kuantum membuatnya mengecil. ¦ **Where it stops:** at about 6 THz at room temperature. Above that quantum mechanics makes it smaller.
}
. Untuk 1 kΩ pada 300 K hasilnya $e_n=\sqrt{4\cdot1.38\times10^{-23}\cdot300\cdot1000}=4.07$ nV/√Hz. Angka ini mudah diingat, dan untuk resistor lain kalikan dengan akar perbandingannya. ¦ For 1 kΩ at 300 K this gives $e_n=\sqrt{4\cdot1.38\times10^{-23}\cdot300\cdot1000}=4.07$ nV/√Hz. This number is easy to remember, and for other resistors multiply by the square root of the ratio.
# Derau kT/C ¦ kT/C noise
. Langkah 1 dari bukti itu punya arti sendiri. Derau total di kapasitor adalah $\sqrt{\frac{kT}C}$, dan $R$ tidak muncul. Resistor yang kecil punya rapat yang lebih rendah, tetapi lebar pitanya lebih besar, dan keduanya tepat saling mengimbangi. Untuk 1 pF pada 300 K nilainya 64 µV. ¦ Step 1 of that proof has a meaning of its own. The total noise on the capacitor is $\sqrt{\frac{kT}C}$, and $R$ does not appear. A small resistor has a lower density but a wider bandwidth, and the two balance exactly. For 1 pF at 300 K it is 64 µV.
{= Pengubah analog ke digital (ADC) 14 bit dengan rentang 2 V menyimpan tegangan di kapasitor sebelum mengukurnya. Kapasitor sebesar apa yang membuat derau $\frac{kT}C$ sama besar dengan kesalahan pembulatannya? ¦ A 14-bit analogue-to-digital converter (ADC) with a range of 2 V stores the voltage on a capacitor before measuring it. What capacitor makes the $\frac{kT}C$ noise as large as the rounding error?
. Satu langkah ADC adalah $\Delta=\frac2{2^{14}}=122$ µV. Kesalahan pembulatannya tersebar rata antara $-\frac\Delta2$ dan $\frac\Delta2$, jadi rata-rata kuadratnya $\frac{\Delta^2}{12}$. ¦ One step of the ADC is $\Delta=\frac2{2^{14}}=122$ µV. The rounding error is spread evenly between $-\frac\Delta2$ and $\frac\Delta2$, so its mean square is $\frac{\Delta^2}{12}$.
. Samakan dengan $\frac{kT}C$: $C=\frac{12kT}{\Delta^2}=\frac{12\cdot4.14\times10^{-21}}{(1.22\times10^{-4})^2}=3.3$ pF. ¦ Equate it to $\frac{kT}C$: $C=\frac{12kT}{\Delta^2}=\frac{12\cdot4.14\times10^{-21}}{(1.22\times10^{-4})^2}=3.3$ pF.
. Satu bit tambahan membuat $\Delta$ setengahnya, jadi $C$ harus **empat kali** lebih besar, begitu juga energi untuk mengisinya. Karena itu ADC yang sangat teliti lambat atau boros daya. ¦ One more bit halves $\Delta$, so $C$ must be **four times** larger, and so must the energy to charge it. That is why very precise ADCs are slow or power-hungry.
}
# Cara menjumlahkan derau ¦ How to add noise
{! Derau dari dua sumber yang tidak saling berhubungan dijumlahkan kuadratnya: $e^2=e_1^2+e_2^2$. ¦ Noise from two unrelated sources adds in squares: $e^2=e_1^2+e_2^2$.
. $\langle(v_1+v_2)^2\rangle=\langle v_1^2\rangle+2\langle v_1v_2\rangle+\langle v_2^2\rangle$. Karena keduanya tidak berhubungan, hasil kali $v_1v_2$ sama sering positif dan negatif, jadi rata-ratanya nol. $\blacksquare$ ¦ $\langle(v_1+v_2)^2\rangle=\langle v_1^2\rangle+2\langle v_1v_2\rangle+\langle v_2^2\rangle$. As the two are unrelated, the product $v_1v_2$ is positive as often as negative, so its average is zero. $\blacksquare$
}
. Akibatnya yang terbesar mendominasi: 10 nV dan 3 nV bersama-sama hanya 10,4 nV. Untuk menghitung derau keluaran sebuah rangkaian, kalikan rapat setiap sumber derau dengan $|H|^2$ dari tempatnya ke keluaran, jumlahkan, lalu integralkan terhadap frekuensi. ¦ As a result the largest dominates: 10 nV and 3 nV together make only 10.4 nV. To find the output noise of a circuit, multiply the density of each noise source by $|H|^2$ from its place to the output, add them up, and integrate over frequency.
: Lebar pita derau ¦ Noise bandwidth :: Lebar pita persegi yang meneruskan derau sebanyak rangkaian aslinya. Untuk satu pole nilainya $\frac\pi2f_{3dB}$, lebih besar daripada $f_{3dB}$ karena ekor kurvanya ikut dihitung. ¦ The width of a rectangular band that passes as much noise as the actual circuit. For a single pole it is $\frac\pi2f_{3dB}$, more than $f_{3dB}$ because the tail of the curve counts too.
# Derau tembakan ¦ Shot noise
. Arus yang melewati sambungan dioda terdiri dari elektron yang menyeberang satu per satu pada saat yang acak, seperti tetes hujan di atap. Karena itu arusnya berfluktuasi. ¦ The current across a diode junction consists of electrons that cross one by one at random moments, like raindrops on a roof. So the current fluctuates.
: Derau tembakan ¦ Shot noise :: Derau arus dengan rapat $S_i=2qI$, dengan $q$ muatan elektron dan $I$ arus rata-ratanya. ¦ The current noise of density $S_i=2qI$, with $q$ the electron charge and $I$ the average current.
. Untuk 1 mA nilainya 17,9 pA/√Hz. Dalam resistor logam derau ini tidak muncul, karena elektron-elektronnya saling memengaruhi sehingga alirannya jauh lebih teratur. ¦ For 1 mA it is 17.9 pA/√Hz. In a metal resistor this noise does not appear, because the electrons influence each other and flow much more evenly.
# Derau penguat ¦ Amplifier noise
. Derau op-amp digambarkan dengan sumber tegangan derau $e_n$ dan sumber arus derau $i_n$ di masukannya. Arus $i_n$ mengalir lewat hambatan sumber sinyal $R_s$ dan menjadi tegangan $i_nR_s$. Totalnya, dihitung di masukan: ¦ The noise of an op-amp is described by a noise voltage source $e_n$ and a noise current source $i_n$ at its input. The current $i_n$ flows through the resistance $R_s$ of the signal source and becomes a voltage $i_nR_s$. The total, referred to the input:
= e_{tot}^2=4kTR_s+e_n^2+(i_nR_s)^2
: Faktor derau ¦ Noise factor :: $F=\frac{e_{tot}^2}{4kTR_s}$, yaitu berapa kali lebih besar derau totalnya dibandingkan derau yang memang sudah ada di sumbernya. $F=1$ berarti penguatnya sempurna. ¦ $F=\frac{e_{tot}^2}{4kTR_s}$, how many times larger the total noise is than the noise the source already has. $F=1$ means a perfect amplifier.
{! $F$ paling kecil kalau $R_s=\dfrac{e_n}{i_n}$. ¦ $F$ is smallest when $R_s=\dfrac{e_n}{i_n}$.
. $F-1=\frac1{4kT}\left(\frac{e_n^2}{R_s}+i_n^2R_s\right)$. Kedua suku di dalam kurung punya hasil kali tetap, $e_n^2i_n^2$. Jumlah dua bilangan positif dengan hasil kali tetap paling kecil kalau keduanya sama: $\frac{e_n^2}{R_s}=i_n^2R_s$. $\blacksquare$ ¦ $F-1=\frac1{4kT}\left(\frac{e_n^2}{R_s}+i_n^2R_s\right)$. The two terms in brackets have a constant product, $e_n^2i_n^2$. The sum of two positive numbers with a fixed product is smallest when they are equal: $\frac{e_n^2}{R_s}=i_n^2R_s$. $\blacksquare$
. **Batas berlakunya:** $R_s$ harus diubah tanpa menambah derau, misalnya dengan transformator. Menambahkan resistor seri tidak menolong, karena resistor itu ikut berderau. ¦ **Where it stops:** $R_s$ must be changed without adding noise, for example with a transformer. Adding a series resistor does not help, for that resistor makes noise too.
}
. Kalau beberapa penguat dipasang berantai, derau tahap kedua dan seterusnya dibagi dengan penguatan daya di depannya: ¦ If several amplifiers are chained, the noise of the second and later stages is divided by the power gain in front of them:
= F=F_1+\frac{F_2-1}{G_1}+\frac{F_3-1}{G_1G_2}+\dots
. Ini rumus **Friis**, dan artinya tahap pertama hampir menentukan segalanya. Karena itu penguat antena dipasang tepat di antena, sebelum kabel yang panjang. ¦ This is the **Friis** formula, and it means that the first stage decides almost everything. That is why an antenna amplifier is mounted right at the antenna, before the long cable.
# Tantangan ¦ Challenges
{ Penguat tak membalik punya $R_g=1$ kΩ, $R_f=99$ kΩ, $e_n=5$ nV/√Hz, dan $i_n$ yang boleh diabaikan. Sumbernya 1 kΩ, op-ampnya punya $f_t=10$ MHz, dan suhunya 300 K. Berapa derau keluaran totalnya? ¦ A non-inverting amplifier has $R_g=1$ kΩ, $R_f=99$ kΩ, $e_n=5$ nV/√Hz and negligible $i_n$. Its source is 1 kΩ, the op-amp has $f_t=10$ MHz, and the temperature is 300 K. What is the total output noise?
. **Langkah 1.** Hitung semuanya di masukan. Sumber: 4,07 nV. Op-amp: 5 nV. Kedua resistor umpan balik terlihat paralel, 990 Ω: 4,05 nV. Totalnya $\sqrt{4.07^2+5^2+4.05^2}=7.62$ nV/√Hz. ¦ **Step 1.** Refer everything to the input. Source: 4.07 nV. Op-amp: 5 nV. The two feedback resistors appear in parallel, 990 Ω: 4.05 nV. The total is $\sqrt{4.07^2+5^2+4.05^2}=7.62$ nV/√Hz.
. **Langkah 2.** Penguatannya 100, jadi $f_{3dB}=100$ kHz dan lebar pita deraunya 157 kHz. ¦ **Step 2.** The gain is 100, so $f_{3dB}=100$ kHz and the noise bandwidth is 157 kHz.
. **Langkah 3.** $v_n=100\cdot7.62\ \text{nV}\cdot\sqrt{157\,080}=302$ µV. ¦ **Step 3.** $v_n=100\cdot7.62\ \text{nV}\cdot\sqrt{157\,080}=302$ µV.
. Resistor umpan baliknya berderau hampir sebesar sumbernya. Dengan 100 Ω dan 9,9 kΩ totalnya turun menjadi sekitar 260 µV. ¦ The feedback resistors are almost as noisy as the source. With 100 Ω and 9.9 kΩ the total drops to about 260 µV.
}
{ Hambatan sinyal kecil dioda adalah $r_d=\frac{V_T}I$. Tunjukkan bahwa derau tegangannya hanya **setengah** dari resistor yang sama besar, dan jelaskan mengapa ini tidak melanggar termodinamika. ¦ The small-signal resistance of a diode is $r_d=\frac{V_T}I$. Show that its voltage noise is only **half** that of an equal resistor, and explain why this does not violate thermodynamics.
. $S_v=2qI\,r_d^2=2qI\cdot\frac{kT}{qI}\cdot r_d=2kTr_d$. ¦ $S_v=2qI\,r_d^2=2qI\cdot\frac{kT}{qI}\cdot r_d=2kTr_d$.
. Dioda yang dialiri arus tidak setimbang: ada sumber yang terus mendorongnya. Rumus $4kTR$ mensyaratkan keseimbangan. ¦ A diode carrying current is not in equilibrium: a source keeps driving it. The formula $4kTR$ requires equilibrium.
. Pada $I=0$ keseimbangan itu ada. Di sana mengalir dua arus $I_s$ yang berlawanan. Rata-ratanya saling menghapus, tetapi deraunya dijumlahkan: $S_i=4qI_s$. Dengan $r_d=\frac{V_T}{I_s}$ hasilnya $S_v=4kTr_d$, seperti seharusnya. ¦ At $I=0$ there is equilibrium. Two opposite currents $I_s$ flow there. Their averages cancel but their noises add: $S_i=4qI_s$. With $r_d=\frac{V_T}{I_s}$ this gives $S_v=4kTr_d$, as it must.
}
{ Mikrofon 150 Ω dihubungkan ke penguat dengan $e_n=4$ nV/√Hz dan $i_n=0.4$ pA/√Hz. Berapa $F$? Transformator dengan perbandingan lilitan berapa yang terbaik, dan berapa $F$ setelah itu? ¦ A 150 Ω microphone is connected to an amplifier with $e_n=4$ nV/√Hz and $i_n=0.4$ pA/√Hz. What is $F$? What turns ratio of a transformer is best, and what is $F$ then?
. Derau mikrofon sendiri $4kTR_s=(1.576\ \text{nV})^2=2.48$. Derau penguat $16+0.06^2\approx16.0$ (dalam nV²/Hz). Jadi $F=1+\frac{16.0}{2.48}=7.4$. ¦ The microphone's own noise is $4kTR_s=(1.576\ \text{nV})^2=2.48$. The amplifier's is $16+0.06^2\approx16.0$ (in nV²/Hz). So $F=1+\frac{16.0}{2.48}=7.4$.
. Hambatan terbaiknya $\frac{e_n}{i_n}=10$ kΩ. Transformator menaikkan hambatan $n^2$ kali: $n=\sqrt{\frac{10\,000}{150}}=8.2$. ¦ The best resistance is $\frac{e_n}{i_n}=10$ kΩ. A transformer raises resistance by $n^2$: $n=\sqrt{\frac{10\,000}{150}}=8.2$.
. Setelah itu $F=1+\frac{16+16}{165.6}=1.19$. Penguat yang sama sekarang hampir tidak menambah derau. ¦ Then $F=1+\frac{16+16}{165.6}=1.19$. The same amplifier now adds hardly any noise.
}
? Nilai resistor dinaikkan 100 kali. Rapat derau tegangannya menjadi… ¦ A resistor is made 100 times larger. Its voltage noise density becomes…
+ 10 kali ¦ 10 times as large
- 100 kali ¦ 100 times as large
- tetap ¦ unchanged
- $\frac1{10}$ kali ¦ $\frac1{10}$ as large
^ $e_n\propto\sqrt R$.
? Pada rangkaian $RC$ dengan $C$ tetap, $R$ dijadikan $\frac1{10}$. Derau total di kapasitor… ¦ In an $RC$ circuit with fixed $C$, $R$ is reduced to $\frac1{10}$. The total noise on the capacitor…
+ tetap ¦ stays the same
- turun $\sqrt{10}$ kali ¦ falls by $\sqrt{10}$
- naik $\sqrt{10}$ kali ¦ rises by $\sqrt{10}$
- turun 10 kali ¦ falls by 10
^ $\sqrt{\frac{kT}C}$ tidak bergantung pada $R$. ¦ $\sqrt{\frac{kT}C}$ does not depend on $R$.
? Dua sumber derau yang tidak berhubungan, 3 µV dan 4 µV efektif. Berapa totalnya? ¦ Two unrelated noise sources of 3 µV and 4 µV effective. What is the total?
+ 5 µV
- 7 µV
- 3.5 µV
- 1 µV
^ $\sqrt{3^2+4^2}$.
? Tahap pertama punya penguatan daya 20 dB dan $F_1=2$, tahap kedua $F_2=11$. Berapa $F$ totalnya? ¦ The first stage has a power gain of 20 dB and $F_1=2$, the second $F_2=11$. What is the total $F$?
+ 2.1
- 13
- 2.5
- 22
^ $2+\frac{10}{100}$.
? Lebar pita sebuah pengukuran dikecilkan menjadi $\frac14$. Derau efektifnya menjadi… ¦ The bandwidth of a measurement is reduced to $\frac14$. Its effective noise becomes…
+ $\frac12$ semula ¦ $\frac12$ of before
- $\frac14$ semula ¦ $\frac14$ of before
- $\frac1{16}$ semula ¦ $\frac1{16}$ of before
- tetap ¦ unchanged
^ $v_n=e_n\sqrt B$.
? Apa penyebab derau tembakan? ¦ What causes shot noise?
+ Muatan menyeberang satu per satu pada saat yang acak ¦ Charges cross one by one at random moments
- Resistornya terlalu panas ¦ The resistor is too hot
- Catu dayanya bergetar ¦ The power supply vibrates
- Kapasitornya bocor ¦ The capacitor leaks
^ Rapatnya $2qI$, dan bergantung pada arus. ¦ Its density is $2qI$, and depends on the current.
`),
];

/** Matched source into an open lumped line: 250 nH and 100 pF in total (Z0 = 50 Ω, 5 ns). */
const LINE = ['V1 s 0 1', 'Rs s in 50', 'C0 in 0 1.6667p',
  ...Array.from({ length: 30 }, (_, i) => `L${i + 1} ${i ? `n${i}` : 'in'} ${i === 29 ? 'end' : `n${i + 1}`} 8.3333n\nC${i + 1} ${i === 29 ? 'end' : `n${i + 1}`} 0 ${i === 29 ? '1.6667p' : '3.3333p'}`)].join('\n');

insertAfter(ADV_2, 'nonlinear', 'Simulasi penyearah',
  simTime('V1 in 0 10\nD1 in out\nR1 out 0 1k\nC1 out 0 100u', { tEnd: 0.08, omega: 314.159, nodes: ['in', 'out'], check: [{ node: 'out', t: 0.0603, v: 9.27, tol: 0.03 }] },
    'Sinus 10 V (amplitudo), 50 Hz, dengan beban $R=1$ kΩ dan $C=100$ µF.', 'A 10 V (amplitude) sine at 50 Hz, with a load $R=1$ kΩ and $C=100$ µF.'));

insertAfter(ADV_2, 'transistor', 'Perbandingan lebar pita',
  simBode('V1 in 0 1\nR1 in g 10k\nC1 g 0 50f\nC2 g cs 10f\nG1 cs 0 g 0 2m\nR2 cs 0 50k\nR3 cs 0 10k\nR4 in h 10k\nC3 h 0 50f\nC4 h x 10f\nG2 x 0 h 0 2m\nR5 x 0 50k\nG3 cascode x 0 x 2m\nR6 cascode x 50k\nR7 cascode 0 10k\nC5 x 0 50f\nC6 cascode 0 10f', { w1: 1e7, w2: 1e11, nodes: ['cs', 'cascode'], check: [{ node: 'cs', w: 2 * Math.PI * 68.388e6, db: 20 * Math.log10(16.6667) - 3.01, tol: 0.05 }, { node: 'cascode', w: 2 * Math.PI * 214.6e6, db: 20 * Math.log10(19.765) - 3.01, tol: 0.05 }] },
    'Transistor, beban, dan sumber yang sama. Common-source (cs) mencapai 68 MHz, kaskode (cascode) 215 MHz.', 'The same transistors, load and source. The common source (cs) reaches 68 MHz, the cascode 215 MHz.'));

insertAfter(ADV_2, 'saluran-transmisi', 'Melihat gelombangnya',
  simTime(LINE, { tEnd: 20e-9, nodes: ['in', 'end'], check: [{ node: 'in', t: 5e-9, v: 0.5, tol: 0.03 }, { node: 'end', t: 3e-9, v: 0, tol: 0.03 }, { node: 'end', t: 18e-9, v: 1, tol: 0.08 }, { node: 'in', t: 18e-9, v: 1, tol: 0.08 }] },
    'Lompatan 1 V lewat resistor 50 Ω ke kabel 50 Ω dengan ujung terbuka. Waktu tempuhnya 5 ns.', 'A 1 V jump through a 50 Ω resistor into a 50 Ω cable with an open end. The travel time is 5 ns.'));
