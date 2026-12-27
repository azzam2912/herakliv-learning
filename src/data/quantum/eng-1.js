// Quantum systems engineering, lessons 1 to 5: state space, the Bloch sphere, gates, the rules, two qubits.
import { lesson } from '../notation.js';

export const QS_QUBITS = [
lesson('qs-ruang', 'qs-qubit', 'Kenapa sistem kuantum ¦ Why quantum systems', 'Menambah satu qubit menggandakan ruangnya. Tapi yang bisa dibaca tetap satu bit per qubit. ¦ Every extra qubit doubles the space. Yet you can still read only one bit per qubit.', String.raw`
. Di seluruh jalur ini komputer kuantum adalah mesin yang harus **dibangun**: ada bagian yang disimpan, digerakkan, dibaca, dan dilindungi dari derau. Modal matematikanya cuma aljabar linear dengan bilangan kompleks. Kita mulai dari pertanyaan paling jujur: apa sebenarnya yang bertambah saat bit diganti qubit? ¦ Throughout this course a quantum computer is a machine that has to be **built**: something is stored, driven, read out and protected from noise. The only mathematics you need is linear algebra with complex numbers. We start with the most honest question: what exactly grows when bits become qubits?
# Ruang keadaan ¦ The state space
. Satu qubit adalah vektor satuan $\alpha|0\rangle+\beta|1\rangle$ di $\mathbb C^2$. Untuk $n$ qubit, basisnya semua untaian $n$ bit, jadi keadaannya ¦ One qubit is a unit vector $\alpha|0\rangle+\beta|1\rangle$ in $\mathbb C^2$. For $n$ qubits the basis is all strings of $n$ bits, so the state is
= |\psi\rangle=\sum_{x\in\{0,1\}^n}c_x|x\rangle,\qquad\sum_x|c_x|^2=1
. Notasi $|x\rangle$ cuma nama untuk vektor basis, dan $\langle\varphi|\psi\rangle$ hasil kali dalam. Dua sistem yang disiapkan terpisah digabung dengan mengalikan amplitudonya: $(a|0\rangle+b|1\rangle)\otimes(c|0\rangle+d|1\rangle)=ac|00\rangle+ad|01\rangle+bc|10\rangle+bd|11\rangle$. ¦ The symbol $|x\rangle$ is only a name for a basis vector, and $\langle\varphi|\psi\rangle$ is the inner product. Two systems prepared separately combine by multiplying amplitudes: $(a|0\rangle+b|1\rangle)\otimes(c|0\rangle+d|1\rangle)=ac|00\rangle+ad|01\rangle+bc|10\rangle+bd|11\rangle$.
| | $n$ bit ¦ $n$ bits | $n$ bit acak ¦ $n$ random bits | $n$ qubit ¦ $n$ qubits |
| Keterangan lengkap ¦ Full description | $n$ angka 0 atau 1 ¦ $n$ digits 0 or 1 | $2^n-1$ peluang ¦ $2^n-1$ probabilities | $2^{n+1}-2$ angka real ¦ $2^{n+1}-2$ real numbers |
| Sekali baca ¦ One reading | $n$ bit ¦ $n$ bits | $n$ bit ¦ $n$ bits | $n$ bit ¦ $n$ bits |
| Bisa saling menghapus? ¦ Can terms cancel? | - | Nggak, peluang selalu positif ¦ No, probabilities are positive | Ya ¦ Yes |
. Kolom tengah itu penting. $n$ koin acak juga butuh $2^n-1$ angka. Jadi ukuran ruang saja bukan sihir kuantum. Bedanya di baris terakhir: amplitudo bisa negatif, jadi jawaban yang salah bisa dibuat **saling menghapus**. ¦ The middle column matters. $n$ random coins need $2^n-1$ numbers too. So size alone is not the quantum magic. The difference is the last row: amplitudes can be negative, so wrong answers can be made to **cancel**.
{! Keadaan umum $n$ qubit butuh $2^{n+1}-2$ parameter real, sedangkan keadaan yang qubit-qubitnya terpisah cuma $2n$. ¦ A general state of $n$ qubits needs $2^{n+1}-2$ real parameters, while a state of separate qubits needs only $2n$.
. **Asumsi:** keadaannya murni, dan fase bersama $e^{i\gamma}|\psi\rangle$ nggak bisa diukur (dibuktikan di [aturan kuantum](#/quantum/lessons/qs-aturan)). ¦ **Assumption:** the state is pure, and an overall phase $e^{i\gamma}|\psi\rangle$ cannot be measured (proved in [the rules](#/quantum/lessons/qs-aturan)).
. Ada $2^n$ bilangan kompleks, yaitu $2\cdot2^n$ angka real. Normalisasi membuang satu, fase bersama membuang satu: $2^{n+1}-2$. Untuk $n=1$ hasilnya 2. Keadaan terpisah adalah hasil kali $n$ keadaan satu qubit, masing-masing 2 parameter: $2n$. $\blacksquare$ ¦ There are $2^n$ complex numbers, or $2\cdot2^n$ real ones. Normalisation removes one, the overall phase another: $2^{n+1}-2$. For $n=1$ that is 2. A separable state is a product of $n$ one-qubit states with 2 parameters each: $2n$. $\blacksquare$
. Di $n=10$: 2046 lawan 20. Hampir semua keadaan **bukan** hasil kali. Sisanya disebut terbelit. ¦ At $n=10$: 2046 against 20. Almost every state is **not** a product. The rest are called entangled.
. **Batas berlakunya:** ini jumlah angka untuk **menuliskan** keadaan, bukan jumlah angka yang bisa dibaca dari sana. Bukti berikutnya membatasi yang kedua. ¦ **Where it stops:** this counts the numbers needed to **write down** a state, not the numbers that can be read from it. The next proof limits the latter.
}
{! Kalau satu dari $N$ pesan yang sama mungkin disimpan di $n$ qubit, peluang membacanya dengan benar paling besar $\frac{2^n}N$. ¦ If one of $N$ equally likely messages is stored in $n$ qubits, the chance to read it correctly is at most $\frac{2^n}N$.
. **Asumsi:** pesan $i$ disimpan sebagai vektor satuan $\psi_i$ di ruang berdimensi $d=2^n$, dan dibaca dengan pengukuran proyektif: proyektor $P_i$ yang saling tegak lurus dengan $\sum_iP_i=1$. ¦ **Assumption:** message $i$ is stored as a unit vector $\psi_i$ in a space of dimension $d=2^n$ and read by a projective measurement: mutually orthogonal projectors $P_i$ with $\sum_iP_i=1$.
. Peluang benar untuk pesan $i$ adalah $\lVert P_i\psi_i\rVert^2=\langle\psi_i|P_i|\psi_i\rangle\le\operatorname{tr}P_i$, karena trace adalah jumlah atas basis ortonormal yang boleh kita mulai dari $\psi_i$, dan semua sukunya nggak negatif. Rata-ratanya: ¦ The chance of success for message $i$ is $\lVert P_i\psi_i\rVert^2=\langle\psi_i|P_i|\psi_i\rangle\le\operatorname{tr}P_i$, because the trace sums over an orthonormal basis that we may start at $\psi_i$, and no term is negative. On average:
= P_{\text{benar}}\le\frac1N\sum_i\operatorname{tr}P_i=\frac{\operatorname{tr}1}N=\frac{2^n}N\qquad\blacksquare
. Bit biasa mencapai batas yang persis sama. Jadi $n$ qubit nggak bisa jadi tempat simpan data yang lebih padat dari $n$ bit. ¦ Ordinary bits reach exactly the same bound. So $n$ qubits are no denser a place to store data than $n$ bits.
. **Batas berlakunya:** buktinya memakai $P_i\ge0$ dan $\sum P_i=1$ saja, jadi pengukuran umum di [materi pengukuran](#/quantum/lessons/qs-ukur) juga kena. Ia **nggak** berlaku kalau penerima sudah memegang qubit yang terbelit dengan qubit yang dikirim: lihat tantangan di [keterbelitan](#/quantum/lessons/qs-belit). ¦ **Where it stops:** the proof uses only $P_i\ge0$ and $\sum P_i=1$, so the general measurements of [the measurement lesson](#/quantum/lessons/qs-ukur) obey it as well. It does **not** hold if the receiver already owns a qubit entangled with the one sent: see the challenge in [entanglement](#/quantum/lessons/qs-belit).
}
{= Berapa memori untuk menyimpan semua amplitudo 30, 45, dan 50 qubit, dengan 16 byte per bilangan kompleks? ¦ How much memory holds all the amplitudes of 30, 45 and 50 qubits, at 16 bytes per complex number?
. $2^{30}\cdot16=1.72\times10^{10}$ byte, yaitu 17.2 GB: laptop yang bagus. $2^{45}\cdot16=563$ TB: superkomputer. $2^{50}\cdot16=18.0$ PB: di luar memori mesin mana pun yang biasa disewa. ¦ $2^{30}\cdot16=1.72\times10^{10}$ bytes, or 17.2 GB: a good laptop. $2^{45}\cdot16=563$ TB: a supercomputer. $2^{50}\cdot16=18.0$ PB: beyond any machine you can ordinarily rent.
. Tiap qubit menggandakan. Itu sebabnya simulasi langsung mentok di sekitar 50 qubit. Tapi rangkaian yang pendek atau sedikit terbelit punya cara simulasi yang jauh lebih murah, jadi "50 qubit" saja belum berarti "nggak bisa ditiru". ¦ Every qubit doubles it. That is why direct simulation gets stuck near 50 qubits. But short circuits, or ones with little entanglement, can be simulated far more cheaply, so "50 qubits" alone does not mean "cannot be imitated".
}
# Membuat qubit sungguhan ¦ Making a real qubit
. Kamu butuh dua tingkat energi yang jelas, dan sistem yang bisa mulai dari $|0\rangle$. Syarat pertama yang paling keras: panasnya harus kalah. Untuk dua tingkat berjarak $hf$ di suhu $T$, statistik Boltzmann memberi ¦ You need two clear energy levels and a system that can start in $|0\rangle$. The first hard demand: heat must lose. For two levels a distance $hf$ apart at temperature $T$, Boltzmann statistics gives
= P_1=\frac{1}{1+e^{hf/k_BT}},\qquad\frac h{k_B}=0.04799\ \frac{\text{K}}{\text{GHz}}
{= Qubit superkonduktor bekerja di 5 GHz. Berapa peluang ia salah mulai di $|1\rangle$ pada 20 mK, dan pada 50 mK? ¦ A superconducting qubit runs at 5 GHz. What is the chance that it wrongly starts in $|1\rangle$ at 20 mK, and at 50 mK?
. $\frac{hf}{k_B}=0.240$ K. Di 20 mK: $\frac{hf}{k_BT}=12.0$, jadi $P_1=6.2\times10^{-6}$. Di 50 mK: 4.80, jadi $P_1=0.82\%$. ¦ $\frac{hf}{k_B}=0.240$ K. At 20 mK: $\frac{hf}{k_BT}=12.0$, so $P_1=6.2\times10^{-6}$. At 50 mK: 4.80, so $P_1=0.82\%$.
. Naik 2.5 kali suhunya, galatnya naik lebih dari seribu kali. Ini alasan kulkas pengencer yang besar itu ada. Untuk qubit optik ($f\approx500$ THz) suhu ruang pun sudah "dingin": $\frac{hf}{k_B}=24\,000$ K. ¦ With 2.5 times the temperature, the error is more than a thousand times larger. This is why those big dilution refrigerators exist. For an optical qubit ($f\approx500$ THz) even room temperature is "cold": $\frac{hf}{k_B}=24\,000$ K.
}
& qs-suhu Peluang mulai di $|1\rangle$ terhadap suhu, untuk frekuensi qubit yang kamu pilih. Garis putus: 0.1%. ¦ The chance of starting in $|1\rangle$ against temperature, for the qubit frequency you choose. Dashed: 0.1%.
# Tantangan ¦ Challenges
{ Kamu mau menghitung **satu** amplitudo $\langle x|U|0\ldots0\rangle$ dari rangkaian dengan $m$ gerbang Hadamard dan sejumlah gerbang yang cuma memindahkan atau memberi fase pada vektor basis. Tunjukkan memorinya cukup sebanding dengan ukuran rangkaian, tanpa $2^n$. ¦ You want **one** amplitude $\langle x|U|0\ldots0\rangle$ of a circuit with $m$ Hadamard gates and any number of gates that only permute basis vectors or give them phases. Show that memory proportional to the size of the circuit is enough, with no $2^n$.
. Setiap Hadamard memecah satu untaian bit jadi dua, dengan bobot $\pm\frac{1}{\sqrt2}$. Gerbang lain memetakan satu untaian ke satu untaian. Jadi amplitudonya jumlah atas $2^m$ jalur: ¦ Each Hadamard splits one bit string into two, with weight $\pm\frac{1}{\sqrt2}$. Every other gate maps one string to one string. So the amplitude is a sum over $2^m$ paths:
= \langle x|U|0\ldots0\rangle=2^{-m/2}\sum_{\text{jalur}\to x}e^{i\,\text{fase}}
. Telusuri jalur satu per satu, simpan cuma untaian sekarang, fase, dan jumlah sementara. Memorinya kecil, waktunya $2^m$. Jadi komputer biasa bisa meniru komputer kuantum dengan memori kecil: yang mahal **waktunya**. ¦ Walk the paths one by one, keeping only the current string, its phase and the running sum. Memory is small, time is $2^m$. So an ordinary computer can imitate a quantum one in little memory: what it pays is **time**.
}
{ Peluang salah mulai harus di bawah 1% tanpa trik apa pun. Untuk qubit 10 GHz, berapa suhu tertinggi? Lalu buktikan: dengan suhu tetap, frekuensi dua kali lipat mengkuadratkan (kira-kira) galatnya. ¦ The chance of a wrong start must stay below 1% without any tricks. For a 10 GHz qubit, what is the highest temperature? Then prove: at fixed temperature, doubling the frequency squares the error (roughly).
. $e^{hf/k_BT}=99$, jadi $T=\frac{0.4799}{\ln99}=0.104$ K. ¦ $e^{hf/k_BT}=99$, so $T=\frac{0.4799}{\ln99}=0.104$ K.
. Rasio $\frac{P_1}{P_0}=r=e^{-hf/k_BT}$ jadi $e^{-2hf/k_BT}=r^2$, tepat. Untuk $r\ll1$, $P_1\approx r$. ¦ The ratio $\frac{P_1}{P_0}=r=e^{-hf/k_BT}$ becomes $e^{-2hf/k_BT}=r^2$, exactly. For $r\ll1$, $P_1\approx r$.
}
{ Rangkaian acak menghasilkan salah satu dari $D=2^n$ untaian. Kamu menebak keluarannya $K$ kali berbeda, tanpa tahu apa-apa. Dengan $n=50$ dan sejuta tebakan per detik, berapa lama sampai peluang menebak benar 1%? ¦ A random circuit outputs one of $D=2^n$ strings. You guess the output $K$ different times, knowing nothing. With $n=50$ and a million guesses per second, how long until the chance of a hit is 1%?
. $\frac K{2^{50}}=0.01$ memberi $K=1.13\times10^{13}$, yaitu $1.13\times10^7$ detik, sekitar 130 hari. ¦ $\frac K{2^{50}}=0.01$ gives $K=1.13\times10^{13}$, or $1.13\times10^7$ seconds, about 130 days.
. Dan kamu bahkan nggak bisa memeriksa distribusinya: untuk melihat **satu** untaian tertentu dua kali saja, mesinnya harus dijalankan jutaan milyar kali. Memverifikasi komputer kuantum adalah bidang tersendiri. ¦ And you cannot even check the distribution: to see **one** particular string twice, the machine would have to run millions of billions of times. Verifying a quantum computer is a field of its own.
}
? Berapa amplitudo yang menggambarkan 10 qubit? ¦ How many amplitudes describe 10 qubits?
+ 1024
- 10
- 20
- 100
^ $2^{10}$.
? Berapa bit yang bisa disimpan dan dibaca lagi dengan pasti dari 10 qubit (tanpa keterbelitan bantuan)? ¦ How many bits can be stored in 10 qubits and read back with certainty (without extra entanglement)?
+ 10
- 1024
- 20
- 2046
^ $\frac{2^n}N\ge1$ berarti $N\le2^{10}$. ¦ $\frac{2^n}N\ge1$ means $N\le2^{10}$.
? Apa yang dimiliki amplitudo tapi nggak dimiliki peluang biasa? ¦ What can amplitudes do that ordinary probabilities cannot?
+ Saling menghapus ¦ Cancel each other
- Dijumlahkan ¦ Be added
- Berjumlah $2^n$ banyaknya ¦ Number $2^n$
- Berubah terhadap waktu ¦ Change in time
^ Peluang nggak pernah negatif. ¦ Probabilities are never negative.
? Simulasi 40 qubit butuh memori $M$. 43 qubit? ¦ Simulating 40 qubits takes memory $M$. And 43 qubits?
+ $8M$
- $3M$
- $1.075M$
- $M^3$
^ $2^3$.
? Suhu qubit 5 GHz turun dari 100 mK ke 50 mK. $\frac{P_1}{P_0}$ jadi? ¦ A 5 GHz qubit is cooled from 100 mK to 50 mK. $\frac{P_1}{P_0}$ becomes
+ Kuadrat dari semula ¦ Its own square
- Setengahnya ¦ Half as large
- Seperempatnya ¦ A quarter as large
- Tetap ¦ The same
^ $e^{-hf/k_BT}$: eksponennya dua kali. ¦ $e^{-hf/k_BT}$: the exponent doubles.
? Kenapa ion yang dikendalikan dengan cahaya nggak butuh kulkas milikelvin untuk mulai di $|0\rangle$? ¦ Why do ions driven with light need no millikelvin refrigerator to start in $|0\rangle$?
+ Jarak tingkatnya jauh di atas $k_BT$ ¦ Their level spacing is far above $k_BT$
- Ion nggak punya suhu ¦ Ions have no temperature
- Cahaya nggak membawa energi ¦ Light carries no energy
- Ion selalu terbelit ¦ Ions are always entangled
^ $\frac{hf}{k_B}\approx24\,000$ K di 500 THz. ¦ $\frac{hf}{k_B}\approx24\,000$ K at 500 THz.
`),
lesson('qs-bloch', 'qs-qubit', 'Qubit dan bola Bloch ¦ The qubit and the Bloch sphere', 'Dua bilangan kompleks ternyata satu titik di bola, dan setiap gerbang adalah putaran bola itu. ¦ Two complex numbers turn out to be one point on a sphere, and every gate is a rotation of that sphere.', String.raw`
. Satu qubit punya dua parameter, sama seperti titik di permukaan bola. Itu bukan kebetulan. Gambarnya begitu tepat sampai hampir semua kendali qubit dirancang dengan memikirkan panah yang diputar. ¦ One qubit has two parameters, just like a point on a sphere. That is no accident. The picture is so exact that nearly all qubit control is designed by thinking of an arrow being turned.
# Dari amplitudo ke panah ¦ From amplitudes to an arrow
. Buang fase bersama supaya koefisien $|0\rangle$ real dan nggak negatif. Maka selalu ¦ Remove the overall phase so that the coefficient of $|0\rangle$ is real and not negative. Then always
= |\psi\rangle=\cos\frac\theta2\,|0\rangle+e^{i\varphi}\sin\frac\theta2\,|1\rangle,\qquad\mathbf r=(\sin\theta\cos\varphi,\ \sin\theta\sin\varphi,\ \cos\theta)
. Matriks Pauli adalah tiga besaran yang bisa diukur dengan hasil $\pm1$: ¦ The Pauli matrices are three measurable quantities with outcomes $\pm1$:
= X=\begin{bmatrix}0&1\\1&0\end{bmatrix},\quad Y=\begin{bmatrix}0&-i\\i&0\end{bmatrix},\quad Z=\begin{bmatrix}1&0\\0&-1\end{bmatrix},\qquad(\mathbf a\cdot\boldsymbol\sigma)(\mathbf b\cdot\boldsymbol\sigma)=\mathbf a\cdot\mathbf b+i(\mathbf a\times\mathbf b)\cdot\boldsymbol\sigma
. Rumus terakhir merangkum semua perkaliannya ($X^2=1$, $XY=iZ$, dan seterusnya), dan akan kita pakai terus. Di sini $\boldsymbol\sigma=(X,Y,Z)$. ¦ The last formula holds all their products ($X^2=1$, $XY=iZ$, and so on), and we shall use it all the time. Here $\boldsymbol\sigma=(X,Y,Z)$.
| Keadaan ¦ State | $\mathbf r$ | Nama ¦ Name |
| $\lvert0\rangle,\ \lvert1\rangle$ | $\pm z$ | Kutub ¦ Poles |
| $\lvert\pm\rangle=\frac{\lvert0\rangle\pm\lvert1\rangle}{\sqrt2}$ | $\pm x$ | Hasil pasti kalau $X$ diukur ¦ Certain when $X$ is measured |
| $\lvert\pm i\rangle=\frac{\lvert0\rangle\pm i\lvert1\rangle}{\sqrt2}$ | $\pm y$ | Hasil pasti kalau $Y$ diukur ¦ Certain when $Y$ is measured |
{! Panah $\mathbf r$ adalah rata-rata $(\langle X\rangle,\langle Y\rangle,\langle Z\rangle)$, dan dua keadaan bertumpang tindih sebesar $|\langle\psi_{\mathbf m}|\psi_{\mathbf r}\rangle|^2=\frac{1+\mathbf m\cdot\mathbf r}2$. ¦ The arrow $\mathbf r$ is the average $(\langle X\rangle,\langle Y\rangle,\langle Z\rangle)$, and two states overlap by $|\langle\psi_{\mathbf m}|\psi_{\mathbf r}\rangle|^2=\frac{1+\mathbf m\cdot\mathbf r}2$.
. **Asumsi:** keadaannya murni dan ternormalkan. ¦ **Assumption:** the states are pure and normalised.
. Dengan $a=\cos\frac\theta2$ dan $b=e^{i\varphi}\sin\frac\theta2$: $\langle Z\rangle=|a|^2-|b|^2=\cos\theta$, dan $\langle X\rangle+i\langle Y\rangle=2a^*b=\sin\theta\,e^{i\varphi}$. Itu persis $\mathbf r$. Karena itu ¦ With $a=\cos\frac\theta2$ and $b=e^{i\varphi}\sin\frac\theta2$: $\langle Z\rangle=|a|^2-|b|^2=\cos\theta$, and $\langle X\rangle+i\langle Y\rangle=2a^*b=\sin\theta\,e^{i\varphi}$. That is exactly $\mathbf r$. Hence
= |\psi\rangle\langle\psi|=\begin{bmatrix}|a|^2&ab^*\\a^*b&|b|^2\end{bmatrix}=\tfrac12(1+\mathbf r\cdot\boldsymbol\sigma)
. Tumpang tindihnya $\langle\psi_{\mathbf r}|\,\frac12(1+\mathbf m\cdot\boldsymbol\sigma)\,|\psi_{\mathbf r}\rangle=\frac12(1+\mathbf m\cdot\langle\boldsymbol\sigma\rangle)=\frac{1+\mathbf m\cdot\mathbf r}2$. $\blacksquare$ ¦ The overlap is $\langle\psi_{\mathbf r}|\,\frac12(1+\mathbf m\cdot\boldsymbol\sigma)\,|\psi_{\mathbf r}\rangle=\frac12(1+\mathbf m\cdot\langle\boldsymbol\sigma\rangle)=\frac{1+\mathbf m\cdot\mathbf r}2$. $\blacksquare$
. Hati-hati: keadaan yang tegak lurus ($\langle\psi|\varphi\rangle=0$) berada di titik yang **berlawanan** di bola, bukan di sudut 90°. ¦ Careful: orthogonal states ($\langle\psi|\varphi\rangle=0$) sit at **opposite** points of the sphere, not 90° apart.
. **Batas berlakunya:** cuma satu qubit. Untuk dua qubit atau lebih nggak ada gambar bola yang setara, dan qubit yang terbelit dengan yang lain panahnya lebih pendek dari 1. ¦ **Where it stops:** one qubit only. For two or more there is no such sphere, and a qubit entangled with another has an arrow shorter than 1.
}
{= Di mana letak $\frac{3|0\rangle+4i|1\rangle}5$ di bola? Berapa peluang hasil $+1$ kalau $Y$ diukur? ¦ Where on the sphere is $\frac{3|0\rangle+4i|1\rangle}5$? What is the chance of $+1$ when $Y$ is measured?
. $z=\frac{9-16}{25}=-0.28$, dan $x+iy=2\cdot\frac35\cdot\frac{4i}5=0.96i$. Jadi $\mathbf r=(0,\ 0.96,\ -0.28)$, dengan $\theta=106.3^\circ$ dan $\varphi=90^\circ$. ¦ $z=\frac{9-16}{25}=-0.28$, and $x+iy=2\cdot\frac35\cdot\frac{4i}5=0.96i$. So $\mathbf r=(0,\ 0.96,\ -0.28)$, with $\theta=106.3^\circ$ and $\varphi=90^\circ$.
. Peluangnya $\frac{1+0.96}2=0.98$. Cek panjangnya: $0.96^2+0.28^2=1$. ✓ ¦ The chance is $\frac{1+0.96}2=0.98$. Check the length: $0.96^2+0.28^2=1$. ✓
}
& qs-bola Peluang hasil $+1$ kalau panah berada di sudut $\theta$ dari sumbu $z$ (penggeser) dan alat ukurnya diputar. Garis: rumus bola. Garis putus: kuadrat amplitudo dihitung langsung. ¦ The chance of $+1$ when the arrow lies at angle $\theta$ from the $z$ axis (slider) and the instrument is turned. Line: the sphere formula. Dashed: amplitudes squared directly.
# Gerbang memutar bola ¦ Gates turn the sphere
{! $U=e^{-i\frac\alpha2\mathbf n\cdot\boldsymbol\sigma}$ memutar panah $\mathbf r$ sebesar $\alpha$ mengelilingi sumbu $\mathbf n$. Tepat dua matriks, $U$ dan $-U$, memberi putaran yang sama. ¦ $U=e^{-i\frac\alpha2\mathbf n\cdot\boldsymbol\sigma}$ turns the arrow $\mathbf r$ by $\alpha$ about the axis $\mathbf n$. Exactly two matrices, $U$ and $-U$, give the same rotation.
. **Asumsi:** $\mathbf n$ vektor satuan real. Karena $(\mathbf n\cdot\boldsymbol\sigma)^2=1$, deret eksponensialnya pecah jadi $U=\cos\frac\alpha2-i\sin\frac\alpha2\,\mathbf n\cdot\boldsymbol\sigma$. ¦ **Assumption:** $\mathbf n$ is a real unit vector. Since $(\mathbf n\cdot\boldsymbol\sigma)^2=1$, the exponential series splits into $U=\cos\frac\alpha2-i\sin\frac\alpha2\,\mathbf n\cdot\boldsymbol\sigma$.
. Keadaan baru $U|\psi\rangle$ punya proyektor $\frac12(1+U(\mathbf r\cdot\boldsymbol\sigma)U^\dagger)$, jadi cukup hitung $U(\mathbf r\cdot\boldsymbol\sigma)U^\dagger$. Turunkan terhadap $\alpha$: ¦ The new state $U|\psi\rangle$ has the projector $\frac12(1+U(\mathbf r\cdot\boldsymbol\sigma)U^\dagger)$, so we only need $U(\mathbf r\cdot\boldsymbol\sigma)U^\dagger$. Differentiate with respect to $\alpha$:
= \frac{d}{d\alpha}(\mathbf r\cdot\boldsymbol\sigma)=-\tfrac i2\left[\mathbf n\cdot\boldsymbol\sigma,\ \mathbf r\cdot\boldsymbol\sigma\right]=-\tfrac i2\cdot2i(\mathbf n\times\mathbf r)\cdot\boldsymbol\sigma=(\mathbf n\times\mathbf r)\cdot\boldsymbol\sigma
. Jadi $\frac{d\mathbf r}{d\alpha}=\mathbf n\times\mathbf r$: persamaan benda yang berputar mengelilingi $\mathbf n$ dengan laju 1. Setelah $\alpha$, sudut putarnya $\alpha$. ¦ So $\frac{d\mathbf r}{d\alpha}=\mathbf n\times\mathbf r$: the equation of a body turning about $\mathbf n$ at rate 1. After $\alpha$ it has turned by $\alpha$.
. Kalau $U$ dan $V$ (determinan 1) memberi putaran sama, $W=V^\dagger U$ membiarkan semua $\mathbf r$ diam, jadi $W$ komut dengan $X,Y,Z$. Matriks begitu kelipatan identitas, dan determinannya 1: $W=\pm1$. $\blacksquare$ ¦ If $U$ and $V$ (determinant 1) give the same rotation, $W=V^\dagger U$ leaves every $\mathbf r$ in place, so $W$ commutes with $X,Y,Z$. Such a matrix is a multiple of the identity, and its determinant is 1: $W=\pm1$. $\blacksquare$
. **Batas berlakunya:** putaran penuh $\alpha=2\pi$ memberi $U=-1$. Untuk qubit sendirian tanda itu nggak terlihat, tapi kalau qubit lain menentukan **apakah** putarannya terjadi, tandanya jadi fase relatif yang terukur. Itu dasar gerbang CZ. ¦ **Where it stops:** a full turn $\alpha=2\pi$ gives $U=-1$. For a qubit alone that sign is invisible, but if another qubit decides **whether** the turn happens, the sign becomes a relative phase that can be measured. That is the basis of the CZ gate.
}
{= Qubit di $|0\rangle$ diputar 45° mengelilingi sumbu $y$, lalu 90° mengelilingi sumbu $z$. Di mana sekarang, dan berapa peluang $|1\rangle$? ¦ A qubit in $|0\rangle$ is turned 45° about the $y$ axis, then 90° about the $z$ axis. Where is it now, and what is the chance of $|1\rangle$?
. Putaran $y$: $(0,0,1)\to(\sin45^\circ,0,\cos45^\circ)=(0.707,0,0.707)$. Putaran $z$: $\to(0,0.707,0.707)$. ¦ The $y$ turn: $(0,0,1)\to(\sin45^\circ,0,\cos45^\circ)=(0.707,0,0.707)$. The $z$ turn: $\to(0,0.707,0.707)$.
. $P_1=\frac{1-0.707}2=0.146$. Putaran $z$ nggak mengubahnya: ia cuma mengubah fase. ¦ $P_1=\frac{1-0.707}2=0.146$. The $z$ turn did not change it: it only changes the phase.
}
# Tantangan ¦ Challenges
{ Banyak salinan satu keadaan diukur, masing-masing sepertiga di $X$, $Y$, $Z$. Hasil $+1$ muncul 83%, 50%, dan 87%. Tentukan panahnya. Apakah masuk akal? ¦ Many copies of one state are measured, a third each in $X$, $Y$, $Z$. The outcome $+1$ appears 83%, 50% and 87% of the time. Find the arrow. Does it make sense?
. $r=2P-1$: $(0.66,\ 0,\ 0.74)$, panjangnya $\sqrt{0.4356+0.5476}=0.992$. Masuk akal: hampir murni. ¦ $r=2P-1$: $(0.66,\ 0,\ 0.74)$, of length $\sqrt{0.4356+0.5476}=0.992$. It makes sense: almost pure.
. Kalau hasilnya **lebih** dari 1, itu derau statistik (atau alat ukur yang salah kalibrasi). Taksiran keadaan yang serius memaksa $|\mathbf r|\le1$. Cara ini disebut tomografi. ¦ Had it come out **above** 1, that would be statistical noise (or a badly calibrated instrument). Serious state estimation enforces $|\mathbf r|\le1$. The method is called tomography.
}
{ Dua keadaan murni dipilih acak merata di bola. Berapa rata-rata tumpang tindih $|\langle\psi|\varphi\rangle|^2$, dan simpangan bakunya? ¦ Two pure states are chosen uniformly at random on the sphere. What are the mean overlap $|\langle\psi|\varphi\rangle|^2$ and its standard deviation?
. $\frac{1+u}2$ dengan $u=\cos$ sudutnya. Luas bola antara $u$ dan $u+du$ sebanding $du$ (Archimedes), jadi $u$ merata di $[-1,1]$. ¦ $\frac{1+u}2$ with $u$ the cosine of the angle. The area of the sphere between $u$ and $u+du$ is proportional to $du$ (Archimedes), so $u$ is uniform on $[-1,1]$.
. Rata-ratanya $\frac12$ dan simpangan bakunya $\frac12\cdot\frac1{\sqrt3}=0.289$. Tumpang tindihnya sendiri merata di $[0,1]$. ¦ The mean is $\frac12$ and the standard deviation $\frac12\cdot\frac1{\sqrt3}=0.289$. The overlap itself is uniform on $[0,1]$.
}
{ Cari himpunan basis pengukuran satu qubit sebanyak mungkin supaya keadaan dari satu basis selalu memberi hasil 50:50 di basis lain. Buktikan jumlah terbanyaknya. ¦ Find as many one-qubit measurement bases as possible such that a state from one basis always gives 50:50 in the others. Prove the largest number.
. Satu basis adalah sepasang titik berlawanan, jadi satu garis lewat pusat. 50:50 berarti $\mathbf m\cdot\mathbf r=0$: garisnya saling tegak lurus. Di ruang tiga dimensi paling banyak tiga: $X,Y,Z$. $\blacksquare$ ¦ A basis is a pair of opposite points, so a line through the centre. 50:50 means $\mathbf m\cdot\mathbf r=0$: the lines are perpendicular. In three dimensions there are at most three: $X,Y,Z$. $\blacksquare$
. Dua di antaranya sudah cukup untuk [kriptografi kuantum](#/quantum/lessons/qs-kunci). ¦ Two of them are enough for [quantum cryptography](#/quantum/lessons/qs-kunci).
}
? Di mana $|+\rangle$ di bola Bloch? ¦ Where is $|+\rangle$ on the Bloch sphere?
+ Di sumbu $+x$ ¦ On the $+x$ axis
- Di kutub atas ¦ At the north pole
- Di pusat ¦ At the centre
- Di sumbu $+y$ ¦ On the $+y$ axis
^ $\theta=90^\circ$, $\varphi=0$.
? Dua keadaan yang tegak lurus berjarak berapa derajat di bola? ¦ How many degrees apart are two orthogonal states on the sphere?
+ 180
- 90
- 45
- 360
^ $\frac{1+\cos\Theta}2=0$.
? Panahnya $\mathbf r=(0.6,0,0.8)$. Peluang $|0\rangle$? ¦ The arrow is $\mathbf r=(0.6,0,0.8)$. The chance of $|0\rangle$?
+ 0.9
- 0.8
- 0.64
- 0.6
^ $\frac{1+0.8}2$.
? $e^{-i\frac\pi2X}$ pada $|0\rangle$ menghasilkan ¦ $e^{-i\frac\pi2X}$ on $|0\rangle$ gives
+ $-i|1\rangle$
- $|0\rangle$
- $|+\rangle$
- $-|0\rangle$
^ Putaran $\pi$: $\cos\frac\pi2-iX\sin\frac\pi2=-iX$. ¦ A turn by $\pi$: $\cos\frac\pi2-iX\sin\frac\pi2=-iX$.
? Putaran mengelilingi $z$ mengubah ¦ A turn about $z$ changes
+ Fase relatif, bukan peluang $|0\rangle$ ¦ The relative phase, not the chance of $|0\rangle$
- Peluang $|0\rangle$ ¦ The chance of $|0\rangle$
- Panjang panah ¦ The length of the arrow
- Nggak ada yang bisa diukur ¦ Nothing that can be measured
^ $r_z$ tetap, $r_x$ dan $r_y$ berputar. ¦ $r_z$ stays, $r_x$ and $r_y$ turn.
? Berapa kali putaran penuh supaya matriksnya kembali ke $+1$? ¦ How many full turns bring the matrix back to $+1$?
+ 2
- 1
- 4
- Nggak pernah ¦ Never
^ $\alpha=2\pi$ memberi $-1$, $4\pi$ memberi $+1$. ¦ $\alpha=2\pi$ gives $-1$, $4\pi$ gives $+1$.
`),
lesson('qs-gerbang', 'qs-qubit', 'Gerbang satu qubit ¦ One-qubit gates', 'Semua gerbang satu qubit adalah putaran. Dua sumbu cukup, dan separuh putarannya gratis. ¦ Every one-qubit gate is a rotation. Two axes are enough, and half of the rotations cost nothing.', String.raw`
. Gerbang harus linear dan menjaga panjang vektor, jadi ia matriks uniter. Ada tak hingga banyaknya. Pertanyaan insinyurnya: perangkat keras cuma bisa membuat beberapa macam pulsa. Apakah itu cukup? ¦ A gate has to be linear and keep the length of the vector, so it is a unitary matrix. There are infinitely many. The engineer's question: the hardware can only make a few kinds of pulse. Is that enough?
# Semua uniter adalah putaran ¦ Every unitary is a rotation
{! Setiap matriks uniter $2\times2$ berbentuk $U=e^{i\alpha}e^{-i\frac\theta2\mathbf n\cdot\boldsymbol\sigma}$: satu fase bersama kali satu putaran. ¦ Every unitary $2\times2$ matrix has the form $U=e^{i\alpha}e^{-i\frac\theta2\mathbf n\cdot\boldsymbol\sigma}$: an overall phase times a rotation.
. **Asumsi:** matriks uniter punya basis eigen ortonormal (teorema spektral, [Matematika](#/math/lessons/la-simetris)), dengan nilai eigen berukuran 1. ¦ **Assumption:** a unitary matrix has an orthonormal eigenbasis (the spectral theorem, [Mathematics](#/math/lessons/la-simetris)), with eigenvalues of size 1.
. Tulis nilai eigennya $e^{i(\alpha-\theta/2)}$ dan $e^{i(\alpha+\theta/2)}$. Dua vektor eigennya tegak lurus, jadi berlawanan di bola Bloch: $\pm\mathbf n$, dengan proyektor $\frac12(1\pm\mathbf n\cdot\boldsymbol\sigma)$. Jumlahkan: ¦ Write the eigenvalues as $e^{i(\alpha-\theta/2)}$ and $e^{i(\alpha+\theta/2)}$. The two eigenvectors are orthogonal, so opposite on the Bloch sphere: $\pm\mathbf n$, with projectors $\frac12(1\pm\mathbf n\cdot\boldsymbol\sigma)$. Add up:
= U=e^{i\alpha}\left[e^{-i\theta/2}\,\tfrac{1+\mathbf n\cdot\boldsymbol\sigma}2+e^{i\theta/2}\,\tfrac{1-\mathbf n\cdot\boldsymbol\sigma}2\right]=e^{i\alpha}\left[\cos\tfrac\theta2-i\sin\tfrac\theta2\,\mathbf n\cdot\boldsymbol\sigma\right]\qquad\blacksquare
. Jadi sumbu putarnya adalah keadaan yang **nggak berubah** oleh gerbang itu. ¦ So the axis of the rotation is the state that the gate leaves **unchanged**.
. **Batas berlakunya:** cuma satu qubit. Untuk dua qubit, uniter punya 15 parameter selain fase, dan nggak semuanya putaran dua bola: itulah gerbang yang membelitkan. ¦ **Where it stops:** one qubit only. For two qubits a unitary has 15 parameters besides the phase, and not all are rotations of two spheres: those are the entangling gates.
}
| Gerbang ¦ Gate | Matriks ¦ Matrix | Putaran ¦ Rotation |
| $X$ (NOT) | $\begin{bmatrix}0&1\\1&0\end{bmatrix}$ | 180°, sumbu $x$ ¦ 180° about $x$ |
| $Z$ | $\begin{bmatrix}1&0\\0&-1\end{bmatrix}$ | 180°, sumbu $z$ ¦ 180° about $z$ |
| $H$ (Hadamard) | $\frac1{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix}$ | 180°, sumbu $\frac{x+z}{\sqrt2}$ ¦ 180° about $\frac{x+z}{\sqrt2}$ |
| $S$ | $\begin{bmatrix}1&0\\0&i\end{bmatrix}$ | 90°, sumbu $z$ ¦ 90° about $z$ |
| $T$ | $\begin{bmatrix}1&0\\0&e^{i\pi/4}\end{bmatrix}$ | 45°, sumbu $z$ ¦ 45° about $z$ |
{= Urai gerbang $\frac1{\sqrt2}\begin{bmatrix}1&1\\i&-i\end{bmatrix}$ jadi fase, sumbu, dan sudut. ¦ Break the gate $\frac1{\sqrt2}\begin{bmatrix}1&1\\i&-i\end{bmatrix}$ into a phase, an axis and an angle.
. Determinannya $\frac{-i-i}2=-i$, jadi $e^{2i\alpha}=-i$ dan $\alpha=-45^\circ$. Kalikan $U$ dengan $e^{i\pi/4}$; tracenya $\frac{(1-i)}{\sqrt2}e^{i\pi/4}=1$. Karena trace $=2\cos\frac\theta2$, $\theta=120^\circ$. ¦ The determinant is $\frac{-i-i}2=-i$, so $e^{2i\alpha}=-i$ and $\alpha=-45^\circ$. Multiply $U$ by $e^{i\pi/4}$; its trace is $\frac{(1-i)}{\sqrt2}e^{i\pi/4}=1$. Since the trace is $2\cos\frac\theta2$, $\theta=120^\circ$.
. Matriksnya jadi $\frac12\begin{bmatrix}1+i&1+i\\-1+i&1-i\end{bmatrix}=\frac12(1+iX+iY+iZ)$. Dibanding $\cos\frac\theta2-i\sin\frac\theta2\,\mathbf n\cdot\boldsymbol\sigma$: $\mathbf n=-\frac{(1,1,1)}{\sqrt3}$. ¦ The matrix becomes $\frac12\begin{bmatrix}1+i&1+i\\-1+i&1-i\end{bmatrix}=\frac12(1+iX+iY+iZ)$. Compared with $\cos\frac\theta2-i\sin\frac\theta2\,\mathbf n\cdot\boldsymbol\sigma$: $\mathbf n=-\frac{(1,1,1)}{\sqrt3}$.
. Putaran 120° mengelilingi diagonal kubus: ia menukar sumbu $x\to z\to y\to x$ secara berputar. Gerbang ini memang $SH$. ¦ A 120° turn about the diagonal of a cube: it cycles the axes $x\to z\to y\to x$. The gate is in fact $SH$.
}
# Dua sumbu cukup ¦ Two axes are enough
{! Setiap gerbang satu qubit bisa ditulis $U=e^{i\alpha}R_z(\beta)R_y(\gamma)R_z(\delta)$. ¦ Every one-qubit gate can be written $U=e^{i\alpha}R_z(\beta)R_y(\gamma)R_z(\delta)$.
. **Asumsi:** $R_z(\beta)=\operatorname{diag}(e^{-i\beta/2},e^{i\beta/2})$ dan $R_y(\gamma)=\begin{bmatrix}\cos\frac\gamma2&-\sin\frac\gamma2\\\sin\frac\gamma2&\cos\frac\gamma2\end{bmatrix}$. ¦ **Assumption:** $R_z(\beta)=\operatorname{diag}(e^{-i\beta/2},e^{i\beta/2})$ and $R_y(\gamma)=\begin{bmatrix}\cos\frac\gamma2&-\sin\frac\gamma2\\\sin\frac\gamma2&\cos\frac\gamma2\end{bmatrix}$.
. Buang fase supaya $\det U=1$. Kolom kedua tegak lurus kolom pertama dan determinannya 1, jadi $U=\begin{bmatrix}a&-b^*\\b&a^*\end{bmatrix}$ dengan $|a|^2+|b|^2=1$. Hasil kali di kanan juga berbentuk begitu, dengan ¦ Remove a phase so that $\det U=1$. The second column is orthogonal to the first and the determinant is 1, so $U=\begin{bmatrix}a&-b^*\\b&a^*\end{bmatrix}$ with $|a|^2+|b|^2=1$. The product on the right has this form too, with
= a=\cos\tfrac\gamma2\,e^{-i(\beta+\delta)/2},\qquad b=\sin\tfrac\gamma2\,e^{i(\beta-\delta)/2}
. Pilih $\gamma$ dari $|a|=\cos\frac\gamma2$, lalu $\beta+\delta=-2\arg a$ dan $\beta-\delta=2\arg b$. Dua persamaan, dua sudut: selalu ada jawabannya. $\blacksquare$ ¦ Choose $\gamma$ from $|a|=\cos\frac\gamma2$, then $\beta+\delta=-2\arg a$ and $\beta-\delta=2\arg b$. Two equations, two angles: there is always a solution. $\blacksquare$
. **Batas berlakunya:** kalau $a=0$ atau $b=0$, salah satu fasenya bebas, jadi uraiannya nggak tunggal. Dengan sumbu yang nggak tegak lurus, tiga putaran bisa kurang. ¦ **Where it stops:** if $a=0$ or $b=0$, one of the phases is free, so the decomposition is not unique. With axes that are not perpendicular, three rotations may not be enough.
}
. Di mesin sungguhan, putaran $z$ malah **gratis**. Pulsa yang fasenya digeser $\varphi$ memutar mengelilingi sumbu lain di khatulistiwa, dan itu sama dengan $R_z(\varphi)R_x(\theta)R_z(-\varphi)$. Jadi $R_z$ nggak perlu dikerjakan: cukup dicatat, lalu fase semua pulsa sesudahnya digeser. Nol nanodetik, nol galat. ¦ On a real machine the $z$ rotation is actually **free**. A pulse whose phase is shifted by $\varphi$ turns about another axis in the equator, which equals $R_z(\varphi)R_x(\theta)R_z(-\varphi)$. So $R_z$ need not be carried out: write it down, and shift the phase of all later pulses. Zero nanoseconds, zero error.
{= Buat putaran sembarang $R_x(\theta)$ kalau perangkatmu cuma punya $\sqrt X=R_x(90^\circ)$ dan $R_z$. ¦ Make an arbitrary rotation $R_x(\theta)$ on hardware that only has $\sqrt X=R_x(90^\circ)$ and $R_z$.
. $R_x(90^\circ)R_z(\theta)R_x(-90^\circ)$ memutar mengelilingi sumbu $z$ yang sudah dibawa ke $-y$: hasilnya $R_y(-\theta)$. Lalu $R_x(-90^\circ)=R_z(180^\circ)R_x(90^\circ)R_z(-180^\circ)$. Jadi dua pulsa $\sqrt X$ membuat $R_y$ berapa pun, dan $R_z$ di kiri kanan memindahkannya ke $R_x$. ¦ $R_x(90^\circ)R_z(\theta)R_x(-90^\circ)$ turns about the $z$ axis carried to $-y$: it is $R_y(-\theta)$. And $R_x(-90^\circ)=R_z(180^\circ)R_x(90^\circ)R_z(-180^\circ)$. So two $\sqrt X$ pulses make any $R_y$, and $R_z$ on either side turns it into $R_x$.
. Kesimpulan: **setiap** gerbang satu qubit butuh paling banyak dua pulsa fisik yang sama persis. Cukup satu pulsa yang dikalibrasi. ¦ The upshot: **every** one-qubit gate takes at most two physical pulses, both identical. Only one pulse has to be calibrated.
}
# Dari sedikit gerbang ke semua gerbang ¦ From a few gates to all of them
. Mesin yang dikoreksi galatnya cuma bisa memakai himpunan gerbang diskret, misalnya $H$ dan $T$. Apakah dua itu cukup? $THTH$ adalah putaran 45° di $z$ dikali putaran 45° di $x$, dan sudut gabungannya memenuhi $\cos\frac\Theta2=\cos^2\frac\pi8$, jadi $\Theta=62.80^\circ$. Sudut ini bukan pecahan rasional dari putaran penuh (kita terima fakta ini tanpa bukti), jadi kelipatannya memenuhi seluruh lingkaran serapat apa pun. ¦ An error-corrected machine can only use a discrete set of gates, for example $H$ and $T$. Are those two enough? $THTH$ is a 45° turn about $z$ times a 45° turn about $x$, and the combined angle obeys $\cos\frac\Theta2=\cos^2\frac\pi8$, so $\Theta=62.80^\circ$. This is not a rational fraction of a full turn (we accept that fact without proof), so its multiples fill the circle as densely as you like.
& qs-rapat Ulangi $THTH$ sebanyak $k$ kali. Seberapa dekat sudut yang pernah dicapai ke sudut sasaran di penggeser? ¦ Repeat $THTH$ $k$ times. How close has any of the angles come to the target on the slider?
. Mengulang seperti ini lambat: jaraknya turun kira-kira $\frac1k$. Teorema Solovay-Kitaev menjamin cara yang jauh lebih baik, dengan jumlah gerbang yang tumbuh cuma seperti pangkat dari $\ln\frac1\varepsilon$. ¦ Plain repetition is slow: the distance falls roughly as $\frac1k$. The Solovay-Kitaev theorem guarantees a much better way, with a number of gates that grows only as a power of $\ln\frac1\varepsilon$.
# Tantangan ¦ Challenges
{ Buktikan rumus gabungan: putaran $\alpha$ di sumbu $\mathbf m$ lalu $\beta$ di sumbu $\mathbf n$ memberi putaran $\Theta$ dengan $\cos\frac\Theta2=\cos\frac\alpha2\cos\frac\beta2-\sin\frac\alpha2\sin\frac\beta2\,\mathbf m\cdot\mathbf n$. ¦ Prove the composition rule: a turn $\alpha$ about $\mathbf m$ followed by $\beta$ about $\mathbf n$ is a turn $\Theta$ with $\cos\frac\Theta2=\cos\frac\alpha2\cos\frac\beta2-\sin\frac\alpha2\sin\frac\beta2\,\mathbf m\cdot\mathbf n$.
. Kalikan dan ambil bagian yang sebanding identitas, dengan $(\mathbf n\cdot\boldsymbol\sigma)(\mathbf m\cdot\boldsymbol\sigma)=\mathbf n\cdot\mathbf m+i(\ldots)\cdot\boldsymbol\sigma$: ¦ Multiply and keep the part proportional to the identity, with $(\mathbf n\cdot\boldsymbol\sigma)(\mathbf m\cdot\boldsymbol\sigma)=\mathbf n\cdot\mathbf m+i(\ldots)\cdot\boldsymbol\sigma$:
= \left(\cos\tfrac\beta2-i\sin\tfrac\beta2\,\mathbf n\cdot\boldsymbol\sigma\right)\left(\cos\tfrac\alpha2-i\sin\tfrac\alpha2\,\mathbf m\cdot\boldsymbol\sigma\right)\ \to\ \cos\tfrac\alpha2\cos\tfrac\beta2-\sin\tfrac\alpha2\sin\tfrac\beta2\,\mathbf m\cdot\mathbf n\quad\blacksquare
. Uji: dua putaran 90° di sumbu tegak lurus: $\cos\frac\Theta2=\frac12$, jadi 120°. Coba dengan buku di tanganmu. ¦ Test: two 90° turns about perpendicular axes: $\cos\frac\Theta2=\frac12$, so 120°. Try it with a book in your hands.
}
{ Cari semua gerbang $V$ dengan $V^2=X$ (termasuk fasenya). Ada berapa? ¦ Find all gates $V$ with $V^2=X$ (phase included). How many are there?
. $V$ komut dengan $X=V^2$, jadi berbagi vektor eigen $|\pm\rangle$. Nilai eigennya akar dari $1$ dan $-1$: $\pm1$ dan $\pm i$. Empat pilihan. ¦ $V$ commutes with $X=V^2$, so it shares the eigenvectors $|\pm\rangle$. Its eigenvalues are roots of $1$ and $-1$: $\pm1$ and $\pm i$. Four choices.
= V=\pm\tfrac12\begin{bmatrix}1+i&1-i\\1-i&1+i\end{bmatrix}\quad\text{dan}\quad\pm\tfrac12\begin{bmatrix}1-i&1+i\\1+i&1-i\end{bmatrix}
. Setengah NOT nggak ada di logika biasa. Di sini ia putaran 90°, ke kiri atau ke kanan. ¦ Half a NOT does not exist in ordinary logic. Here it is a 90° turn, one way or the other.
}
{ Pulsa $X$ yang seharusnya 180° selalu kelebihan $\varepsilon$. Bandingkan galat setelah $N$ pulsa berurutan kalau (a) semuanya $+$, (b) tandanya bergantian $R_x(180^\circ+\varepsilon)R_x(-180^\circ-\varepsilon)$. ¦ An $X$ pulse meant to be 180° always overshoots by $\varepsilon$. Compare the error after $N$ pulses when (a) all have the same sign, (b) the signs alternate, $R_x(180^\circ+\varepsilon)R_x(-180^\circ-\varepsilon)$.
. (a) Sudutnya menumpuk: $N\varepsilon$, dan peluang salah $\sin^2\frac{N\varepsilon}2\approx\frac{N^2\varepsilon^2}4$, naik **kuadrat**. (b) Tiap pasang saling menghapus: nol untuk $N$ genap. ¦ (a) The angles pile up: $N\varepsilon$, and the error probability is $\sin^2\frac{N\varepsilon}2\approx\frac{N^2\varepsilon^2}4$, growing as the **square**. (b) Each pair cancels: zero for even $N$.
. Jadi galat yang teratur bisa jauh lebih buruk atau jauh lebih baik dari galat acak, tergantung rangkaiannya. Ingat ini saat membaca angka [benchmarking](#/quantum/lessons/qs-patok). ¦ So systematic errors can be far worse or far better than random ones, depending on the circuit. Remember this when you read [benchmarking](#/quantum/lessons/qs-patok) numbers.
}
? Sumbu putar gerbang $H$ di bola Bloch? ¦ The rotation axis of $H$ on the Bloch sphere?
+ Di tengah antara $x$ dan $z$ ¦ Halfway between $x$ and $z$
- $x$
- $z$
- $y$
^ $H=\frac{X+Z}{\sqrt2}$.
? $HZH$ sama dengan ¦ $HZH$ equals
+ $X$
- $Z$
- $Y$
- $H$
^ $H$ menukar sumbu $x$ dan $z$. ¦ $H$ swaps the $x$ and $z$ axes.
? $T^8$ sama dengan ¦ $T^8$ equals
+ 1
- $Z$
- $S$
- $X$
^ $e^{8i\pi/4}=1$.
? Gerbang dengan trace nol (setelah determinannya dibuat 1) memutar berapa derajat? ¦ By how many degrees does a gate with zero trace turn (once its determinant is made 1)?
+ 180
- 90
- 0
- 360
^ $2\cos\frac\theta2=0$.
? Kenapa $R_z$ bisa "gratis"? ¦ Why can $R_z$ be "free"?
+ Cukup menggeser fase pulsa sesudahnya ¦ Shifting the phase of later pulses is enough
- $R_z$ sama dengan identitas ¦ $R_z$ is the identity
- Ia nggak pernah dibutuhkan ¦ It is never needed
- Pulsanya terlalu cepat untuk diukur ¦ Its pulse is too fast to measure
^ Yang berputar kerangka acuannya. ¦ It is the frame of reference that turns.
? Kenapa gerbang harus linear dan uniter? ¦ Why must a gate be unitary?
+ Supaya total peluang tetap 1 ¦ So that total probability stays 1
- Supaya bisa dibuat dari transistor ¦ So that transistors can make it
- Supaya hasilnya real ¦ So that its output is real
- Supaya cepat ¦ So that it is fast
^ Panjang vektor harus terjaga untuk semua keadaan. ¦ The length must be kept for every state.
`),
lesson('qs-aturan', 'qs-qubit', 'Aturan kuantum ¦ The rules', 'Empat aturan, dan akibat paling anehnya: informasi kuantum nggak bisa disalin. ¦ Four rules, and their strangest consequence: quantum information cannot be copied.', String.raw`
. Seluruh teori yang kita pakai muat di empat kalimat. Yang sulit adalah percaya bahwa memang cuma itu. ¦ The whole theory we use fits in four sentences. The hard part is believing that there is nothing more.
# Empat aturan ¦ Four rules
* **Keadaan** adalah vektor satuan. $|\psi\rangle$ dan $e^{i\gamma}|\psi\rangle$ keadaan yang sama. ¦ A **state** is a unit vector. $|\psi\rangle$ and $e^{i\gamma}|\psi\rangle$ are the same state.
* **Evolusi** sistem tertutup adalah matriks uniter. ¦ The **evolution** of a closed system is a unitary matrix.
* **Pengukuran** dengan proyektor $P_k$: hasil $k$ muncul dengan peluang $\langle\psi|P_k|\psi\rangle$ (aturan Born), dan keadaannya jadi $\frac{P_k|\psi\rangle}{\lVert P_k\psi\rVert}$. ¦ A **measurement** with projectors $P_k$: outcome $k$ appears with probability $\langle\psi|P_k|\psi\rangle$ (the Born rule), and the state becomes $\frac{P_k|\psi\rangle}{\lVert P_k\psi\rVert}$.
* **Gabungan** dua sistem hidup di hasil kali tensor ruangnya. ¦ The **combination** of two systems lives in the tensor product of their spaces.
. Fase bersama memang nggak terlihat: $\langle\psi|e^{-i\gamma}P_ke^{i\gamma}|\psi\rangle=\langle\psi|P_k|\psi\rangle$, dan uniter apa pun melewatkannya. Fase **relatif** sebaliknya segalanya: $|+\rangle$ dan $|-\rangle$ cuma beda tanda, tapi pengukuran $X$ membedakannya dengan pasti. ¦ The overall phase is indeed invisible: $\langle\psi|e^{-i\gamma}P_ke^{i\gamma}|\psi\rangle=\langle\psi|P_k|\psi\rangle$, and any unitary passes it through. The **relative** phase is everything: $|+\rangle$ and $|-\rangle$ differ only by a sign, yet measuring $X$ tells them apart with certainty.
{! Untuk panah Bloch $\mathbf r$, mengukur sepanjang $\mathbf n$ (hasil $\pm1$) punya rata-rata $\mathbf n\cdot\mathbf r$ dan variansi $1-(\mathbf n\cdot\mathbf r)^2$. Akibatnya untuk keadaan murni variansi $X$, $Y$, $Z$ berjumlah **tepat** 2. ¦ For a Bloch arrow $\mathbf r$, measuring along $\mathbf n$ (outcomes $\pm1$) has mean $\mathbf n\cdot\mathbf r$ and variance $1-(\mathbf n\cdot\mathbf r)^2$. Hence for a pure state the variances of $X$, $Y$, $Z$ add up to **exactly** 2.
. **Asumsi:** proyektornya $P_\pm=\frac12(1\pm\mathbf n\cdot\boldsymbol\sigma)$, jadi menurut aturan Born $P(\pm)=\frac{1\pm\mathbf n\cdot\mathbf r}2$. ¦ **Assumption:** the projectors are $P_\pm=\frac12(1\pm\mathbf n\cdot\boldsymbol\sigma)$, so by the Born rule $P(\pm)=\frac{1\pm\mathbf n\cdot\mathbf r}2$.
. Rata-rata $P(+)-P(-)=\mathbf n\cdot\mathbf r$. Kuadrat hasilnya selalu 1, jadi variansinya $1-(\mathbf n\cdot\mathbf r)^2$. Untuk tiga sumbu: $3-(r_x^2+r_y^2+r_z^2)=3-1=2$. $\blacksquare$ ¦ The mean is $P(+)-P(-)=\mathbf n\cdot\mathbf r$. The square of the outcome is always 1, so the variance is $1-(\mathbf n\cdot\mathbf r)^2$. For the three axes: $3-(r_x^2+r_y^2+r_z^2)=3-1=2$. $\blacksquare$
. Ini prinsip ketidakpastian versi qubit, dan ia sebuah **kesamaan**. Pasti di $Z$ berarti acak penuh di $X$ dan $Y$. ¦ This is the uncertainty principle for a qubit, and it is an **equality**. Certain in $Z$ means completely random in $X$ and $Y$.
. **Batas berlakunya:** setiap besaran diukur pada salinan yang berbeda. Rumusnya nggak bicara tentang mengukur ketiganya pada satu qubit. Untuk qubit yang bising, $|\mathbf r|<1$ dan jumlahnya lebih dari 2. ¦ **Where it stops:** each quantity is measured on different copies. The formula says nothing about measuring all three on one qubit. For a noisy qubit $|\mathbf r|<1$ and the sum exceeds 2.
}
# Mengukur berurutan ¦ Measuring in sequence
{= Qubit di $|0\rangle$ diukur sepanjang sumbu miring 60° dari $z$, lalu $Z$ diukur. Berapa peluang akhirnya $|0\rangle$, kalau hasil tengahnya nggak dilihat? ¦ A qubit in $|0\rangle$ is measured along an axis 60° from $z$, and then $Z$ is measured. What is the chance of $|0\rangle$ at the end if nobody looks at the middle result?
. Hasil tengah $+$ dengan peluang $\cos^230^\circ=0.75$, lalu kembali ke $|0\rangle$ dengan 0.75 lagi. Hasil $-$: $0.25\cdot0.25$. Jumlahnya $0.5625+0.0625=0.625$. ¦ The middle result is $+$ with probability $\cos^230^\circ=0.75$, and then $|0\rangle$ again with 0.75. For $-$: $0.25\cdot0.25$. Together $0.5625+0.0625=0.625$.
. Tanpa pengukuran tengah peluangnya 1. Jadi mengukur mengubah keadaan meskipun hasilnya dibuang. Peluangnya dijumlahkan, bukan amplitudonya. ¦ Without the middle measurement it would be 1. So measuring changes the state even if the result is thrown away. Here probabilities are added, not amplitudes.
}
{= Kamu ingin tahu $P(|1\rangle)$ sebuah rangkaian dengan simpangan baku 1%. Berapa kali harus dijalankan? ¦ You want $P(|1\rangle)$ of a circuit with a standard error of 1%. How often must it be run?
. Simpangan baku rata-rata dari $N$ hasil 0/1 adalah $\sqrt{\frac{p(1-p)}N}$. Yang terburuk $p=\frac12$: $N=\frac{0.25}{10^{-4}}=2500$. Untuk 0.1%: 250 000. ¦ The standard error of the mean of $N$ outcomes 0/1 is $\sqrt{\frac{p(1-p)}N}$. The worst case is $p=\frac12$: $N=\frac{0.25}{10^{-4}}=2500$. For 0.1%: 250 000.
. Kalau satu putaran makan 200 µs, itu 50 detik untuk satu angka. Biaya $\frac1{\varepsilon^2}$ ini sering lebih mahal dari rangkaiannya sendiri. ¦ If one run takes 200 µs, that is 50 seconds for a single number. This $\frac1{\varepsilon^2}$ cost is often larger than that of the circuit itself.
}
# Nggak bisa disalin ¦ No copying
{! (No-cloning) Nggak ada mesin yang menyalin semua keadaan: $U|\psi\rangle|0\rangle=|\psi\rangle|\psi\rangle$ mustahil untuk semua $\psi$. ¦ (No-cloning) No machine copies every state: $U|\psi\rangle|0\rangle=|\psi\rangle|\psi\rangle$ is impossible for all $\psi$.
. **Asumsi:** $U$ uniter, boleh memakai ruang tambahan: $U|\psi\rangle|0\rangle|m\rangle=|\psi\rangle|\psi\rangle|m_\psi\rangle$. ¦ **Assumption:** $U$ is unitary and may use extra space: $U|\psi\rangle|0\rangle|m\rangle=|\psi\rangle|\psi\rangle|m_\psi\rangle$.
. Misalkan ia berhasil untuk $\psi$ dan $\varphi$. Uniter menjaga hasil kali dalam, jadi dengan $s=\langle\varphi|\psi\rangle$: ¦ Suppose it works for $\psi$ and $\varphi$. Unitaries keep inner products, so with $s=\langle\varphi|\psi\rangle$:
= s=s^2\,\langle m_\varphi|m_\psi\rangle\ \Rightarrow\ s=0\ \text{atau}\ 1=s\,\langle m_\varphi|m_\psi\rangle
. Yang kedua butuh $|s|=1$, artinya keadaannya sama. Jadi mesin penyalin cuma bisa bekerja untuk keadaan yang sama atau saling tegak lurus. $\blacksquare$ ¦ The second needs $|s|=1$, that is, the same state. So a copier can only work for states that are equal or orthogonal. $\blacksquare$
. Itu persis data biasa: 0 dan 1 tegak lurus, jadi file bisa disalin. ¦ That is exactly ordinary data: 0 and 1 are orthogonal, so files can be copied.
. **Batas berlakunya:** keadaan yang **diketahui** tetap bisa dibuat lagi sebanyak apa pun, dan salinan yang nggak sempurna boleh ada. Yang mustahil menyalin sempurna tanpa tahu. ¦ **Where it stops:** a **known** state can still be prepared as often as you like, and imperfect copies are allowed. What is impossible is a perfect copy of an unknown one.
}
. Akibatnya untuk insinyur: nggak ada penguat sinyal biasa untuk qubit, nggak ada tombol simpan, dan koreksi galat harus bekerja **tanpa** menyalin. Untungnya, penyadap juga nggak bisa menyalin. ¦ What it means for an engineer: no ordinary signal amplifier for qubits, no save button, and error correction has to work **without** copying. Luckily, an eavesdropper cannot copy either.
# Tantangan ¦ Challenges
{ Penyalin paling sederhana: ukur $Z$, lalu buat dua qubit sesuai hasilnya. Berapa rata-rata kemiripan salinannya, $\langle\psi|\rho|\psi\rangle$, untuk keadaan acak merata? ¦ The simplest copier: measure $Z$ and prepare two qubits according to the result. What is the average likeness of a copy, $\langle\psi|\rho|\psi\rangle$, for a uniformly random state?
. Hasil 0 dengan peluang $\frac{1+z}2$, dan salinannya mirip $\frac{1+z}2$. Begitu juga untuk 1. Kemiripannya $\left(\frac{1+z}2\right)^2+\left(\frac{1-z}2\right)^2=\frac{1+z^2}2$. ¦ Outcome 0 has probability $\frac{1+z}2$, and that copy has likeness $\frac{1+z}2$. The same goes for 1. The likeness is $\left(\frac{1+z}2\right)^2+\left(\frac{1-z}2\right)^2=\frac{1+z^2}2$.
. $z$ merata di $[-1,1]$, jadi $\langle z^2\rangle=\frac13$ dan rata-ratanya $\frac23$. Menebak asal memberi $\frac12$. Penyalin kuantum terbaik mencapai $\frac56$ (hasil Bužek dan Hillery), masih di bawah 1. ¦ $z$ is uniform on $[-1,1]$, so $\langle z^2\rangle=\frac13$ and the average is $\frac23$. Blind guessing gives $\frac12$. The best quantum copier reaches $\frac56$ (a result by Bužek and Hillery), still below 1.
}
{ Tunjukkan kalau penyalin sempurna ada, dua orang yang berbagi pasangan $\frac{|00\rangle+|11\rangle}{\sqrt2}$ bisa berkirim pesan lebih cepat dari cahaya. ¦ Show that if a perfect copier existed, two people sharing the pair $\frac{|00\rangle+|11\rangle}{\sqrt2}$ could send messages faster than light.
. Alice mengukur $Z$ untuk "0", $X$ untuk "1". Qubit Bob jadi salah satu dari $|0\rangle,|1\rangle$, atau salah satu dari $|+\rangle,|-\rangle$. Bob menyalin qubitnya 100 kali dan mengukur $Z$ di semuanya. ¦ Alice measures $Z$ for "0" and $X$ for "1". Bob's qubit becomes one of $|0\rangle,|1\rangle$, or one of $|+\rangle,|-\rangle$. Bob copies his qubit 100 times and measures $Z$ on all.
. Kalau semua hasilnya sama, Alice memilih $Z$. Kalau campur, $X$. Jarak nggak berperan. Jadi no-cloning menjaga relativitas. ¦ If all results agree, Alice chose $Z$. If they are mixed, $X$. Distance plays no part. So no-cloning protects relativity.
}
{ Qubit dengan panah $\mathbf r$ diukur sepanjang $\mathbf n$ dan hasilnya dibuang. Buktikan panah rata-ratanya jadi $(\mathbf n\cdot\mathbf r)\mathbf n$. Lalu cek contoh 60° tadi. ¦ A qubit with arrow $\mathbf r$ is measured along $\mathbf n$ and the result is thrown away. Prove that the average arrow becomes $(\mathbf n\cdot\mathbf r)\mathbf n$. Then check the 60° example.
. Setelah pengukuran panahnya $\pm\mathbf n$ dengan peluang $\frac{1\pm\mathbf n\cdot\mathbf r}2$. Rata-ratanya $\mathbf n\left(\frac{1+\mathbf n\cdot\mathbf r}2-\frac{1-\mathbf n\cdot\mathbf r}2\right)=(\mathbf n\cdot\mathbf r)\mathbf n$. $\blacksquare$ ¦ After the measurement the arrow is $\pm\mathbf n$ with probability $\frac{1\pm\mathbf n\cdot\mathbf r}2$. Its average is $\mathbf n\left(\frac{1+\mathbf n\cdot\mathbf r}2-\frac{1-\mathbf n\cdot\mathbf r}2\right)=(\mathbf n\cdot\mathbf r)\mathbf n$. $\blacksquare$
. Contohnya: $\cos60^\circ=\frac12$, lalu komponen $z$-nya $\frac14$, jadi $P_0=\frac{1.25}2=0.625$. ✓ ¦ The example: $\cos60^\circ=\frac12$, then its $z$ component is $\frac14$, so $P_0=\frac{1.25}2=0.625$. ✓
}
? Dua keadaan yang nggak bisa dibedakan oleh pengukuran apa pun? ¦ Which two states can no measurement tell apart?
+ $|\psi\rangle$ dan $-|\psi\rangle$ ¦ $|\psi\rangle$ and $-|\psi\rangle$
- $|+\rangle$ dan $|-\rangle$ ¦ $|+\rangle$ and $|-\rangle$
- $|0\rangle$ dan $|1\rangle$ ¦ $|0\rangle$ and $|1\rangle$
- $|0\rangle$ dan $|+\rangle$ ¦ $|0\rangle$ and $|+\rangle$
^ Cuma beda fase bersama. ¦ They differ only by an overall phase.
? $|0\rangle$ diukur di $X$, hasilnya $+$. Lalu $X$ diukur lagi. Hasilnya? ¦ $|0\rangle$ is measured in $X$ with result $+$. Then $X$ is measured again. The result?
+ Pasti $+$ ¦ Certainly $+$
- 50:50
- Pasti $-$ ¦ Certainly $-$
- $+$ dengan 75% ¦ $+$ with 75%
^ Keadaannya sudah $|+\rangle$. ¦ The state is now $|+\rangle$.
? CNOT memetakan $|0\rangle|0\rangle\to|0\rangle|0\rangle$ dan $|1\rangle|0\rangle\to|1\rangle|1\rangle$. Apakah ia penyalin? ¦ CNOT maps $|0\rangle|0\rangle\to|0\rangle|0\rangle$ and $|1\rangle|0\rangle\to|1\rangle|1\rangle$. Is it a copier?
+ Hanya untuk $|0\rangle$ dan $|1\rangle$ ¦ Only for $|0\rangle$ and $|1\rangle$
- Ya, untuk semua ¦ Yes, for all states
- Untuk $|+\rangle$ juga ¦ For $|+\rangle$ as well
- Nggak untuk apa pun ¦ Not for any state
^ $|+\rangle|0\rangle$ jadi terbelit, bukan $|+\rangle|+\rangle$. ¦ $|+\rangle|0\rangle$ becomes entangled, not $|+\rangle|+\rangle$.
? Variansi $Z$ untuk $|+\rangle$? ¦ The variance of $Z$ in $|+\rangle$?
+ 1
- 0
- 0.5
- 2
^ $1-0^2$.
? Galat statistik ingin 10 kali lebih kecil. Jumlah pengulangan? ¦ You want a statistical error 10 times smaller. The number of runs?
+ 100 kali lipat ¦ 100 times as many
- 10 kali lipat ¦ 10 times as many
- $\sqrt{10}$ kali lipat ¦ $\sqrt{10}$ times as many
- 1000 kali lipat ¦ 1000 times as many
^ $\frac1{\sqrt N}$.
? Kenapa sinyal qubit di serat optik nggak bisa diperkuat seperti sinyal biasa? ¦ Why can a qubit in an optical fibre not be amplified like an ordinary signal?
+ Memperkuat berarti menyalin keadaan yang nggak dikenal ¦ Amplifying means copying an unknown state
- Serat terlalu dingin ¦ The fibre is too cold
- Foton nggak punya energi ¦ Photons have no energy
- Penguat terlalu lambat ¦ Amplifiers are too slow
^ No-cloning.
`),
lesson('qs-dua', 'qs-qubit', 'Dua qubit dan rangkaian ¦ Two qubits and circuits', 'Satu gerbang dua qubit mengubah sekumpulan bola jadi komputer. ¦ One two-qubit gate turns a collection of spheres into a computer.', String.raw`
. Dengan gerbang satu qubit saja, $n$ qubit tetap $n$ panah terpisah: laptop kecil bisa mengikutinya. Semua yang menarik dimulai saat dua qubit saling memengaruhi. ¦ With one-qubit gates alone, $n$ qubits remain $n$ separate arrows: a small laptop can follow them. Everything interesting starts when two qubits influence each other.
# CNOT dan keterbelitan ¦ CNOT and entanglement
. CNOT membalik qubit kedua (sasaran) kalau qubit pertama (kendali) 1. CZ memberi tanda minus ke $|11\rangle$ saja. ¦ CNOT flips the second qubit (target) if the first (control) is 1. CZ puts a minus sign on $|11\rangle$ only.
= \text{CNOT}=\begin{bmatrix}1&0&0&0\\0&1&0&0\\0&0&0&1\\0&0&1&0\end{bmatrix},\qquad\text{CNOT}\,(H\otimes1)\,|00\rangle=\frac{|00\rangle+|11\rangle}{\sqrt2}
{! Keadaan $a|00\rangle+b|01\rangle+c|10\rangle+d|11\rangle$ adalah hasil kali dua keadaan satu qubit tepat kalau $ad=bc$. ¦ The state $a|00\rangle+b|01\rangle+c|10\rangle+d|11\rangle$ is a product of two one-qubit states exactly when $ad=bc$.
. **Asumsi:** susun amplitudonya jadi matriks $M=\begin{bmatrix}a&b\\c&d\end{bmatrix}$, dengan baris untuk qubit pertama. ¦ **Assumption:** arrange the amplitudes in a matrix $M=\begin{bmatrix}a&b\\c&d\end{bmatrix}$, with rows for the first qubit.
. Hasil kali $\mathbf u\otimes\mathbf v$ punya $M=\mathbf u\mathbf v^T$, berpangkat 1, jadi $\det M=0$. Sebaliknya, $\det M=0$ dan $M\ne0$ berarti pangkatnya 1, dan setiap matriks berpangkat 1 berbentuk $\mathbf u\mathbf v^T$. $\blacksquare$ ¦ A product $\mathbf u\otimes\mathbf v$ has $M=\mathbf u\mathbf v^T$, of rank 1, so $\det M=0$. Conversely, $\det M=0$ with $M\ne0$ means rank 1, and every matrix of rank 1 has the form $\mathbf u\mathbf v^T$. $\blacksquare$
. Untuk $\frac{|00\rangle+|11\rangle}{\sqrt2}$: $ad-bc=\frac12\ne0$. CNOT benar-benar membelitkan. ¦ For $\frac{|00\rangle+|11\rangle}{\sqrt2}$: $ad-bc=\frac12\ne0$. CNOT really does entangle.
. **Batas berlakunya:** untuk keadaan murni dua qubit saja. Untuk tiga qubit ada beberapa jenis keterbelitan yang nggak bisa diringkas jadi satu determinan. ¦ **Where it stops:** pure states of two qubits only. With three qubits there are several kinds of entanglement that no single determinant can summarise.
}
{! Gerbang satu qubit nggak bisa mengubah $C=2|ad-bc|$. Jadi tanpa gerbang dua qubit, keterbelitan nggak pernah muncul. ¦ One-qubit gates cannot change $C=2|ad-bc|$. So without a two-qubit gate, entanglement never appears.
. **Asumsi:** gerbangnya $A$ di qubit pertama dan $B$ di qubit kedua, keduanya uniter. ¦ **Assumption:** the gates are $A$ on the first qubit and $B$ on the second, both unitary.
. Amplitudonya jadi $M'=AMB^T$: $A$ mencampur baris, $B$ mencampur kolom. Maka $\det M'=\det A\,\det M\,\det B$, dan determinan matriks uniter berukuran 1. $\blacksquare$ ¦ The amplitudes become $M'=AMB^T$: $A$ mixes the rows, $B$ the columns. So $\det M'=\det A\,\det M\,\det B$, and the determinant of a unitary matrix has size 1. $\blacksquare$
. $C$ disebut *concurrence*. Ia 0 untuk hasil kali dan paling besar 1, karena $2|ad-bc|\le2(|a||d|+|b||c|)\le|a|^2+|b|^2+|c|^2+|d|^2=1$. ¦ $C$ is called the concurrence. It is 0 for products and at most 1, since $2|ad-bc|\le2(|a||d|+|b||c|)\le|a|^2+|b|^2+|c|^2+|d|^2=1$.
. **Batas berlakunya:** pengukuran dan derau bukan uniter dan bisa **mengurangi** keterbelitan. Menambahnya dari jauh tetap mustahil. ¦ **Where it stops:** measurements and noise are not unitary and can **reduce** entanglement. Raising it from a distance remains impossible.
}
{= Kendali disiapkan $\cos\frac\theta2|0\rangle+\sin\frac\theta2|1\rangle$, sasaran $|0\rangle$, lalu CNOT. Berapa $C$? Untuk $\theta$ berapa ia setengah? ¦ The control is prepared as $\cos\frac\theta2|0\rangle+\sin\frac\theta2|1\rangle$, the target as $|0\rangle$, then a CNOT. What is $C$? For which $\theta$ is it one half?
. Hasilnya $\cos\frac\theta2|00\rangle+\sin\frac\theta2|11\rangle$, jadi $C=2\cos\frac\theta2\sin\frac\theta2=\sin\theta$. Setengah di $\theta=30^\circ$ (atau 150°). ¦ The result is $\cos\frac\theta2|00\rangle+\sin\frac\theta2|11\rangle$, so $C=2\cos\frac\theta2\sin\frac\theta2=\sin\theta$. It is one half at $\theta=30^\circ$ (or 150°).
. Keterbelitan itu bukan ya atau tidak. Kendali yang di kutub nggak membelitkan sama sekali, yang di khatulistiwa membelitkan penuh. ¦ Entanglement is not a yes or no. A control at a pole entangles nothing, one on the equator entangles fully.
}
# Identitas rangkaian ¦ Circuit identities
. Rangkaian dibaca dari kiri ke kanan, tapi matriksnya dikalikan dari kanan ke kiri. Identitas yang paling sering dipakai: $HXH=Z$, $HZH=X$, dan $\text{CNOT}^2=1$. ¦ Circuits are read from left to right, but their matrices multiply from right to left. The identities used most: $HXH=Z$, $HZH=X$, and $\text{CNOT}^2=1$.
@ qs-d-balik Mengapit CNOT dengan empat Hadamard menukar kendali dan sasaran. Bulatan biru: kendali. Tanda +: sasaran. ¦ Four Hadamards around a CNOT swap its control and target. Blue dot: control. Plus sign: target.
{! $(H\otimes H)\,\text{CNOT}\,(H\otimes H)$ adalah CNOT dengan kendali dan sasaran tertukar. ¦ $(H\otimes H)\,\text{CNOT}\,(H\otimes H)$ is a CNOT with control and target swapped.
. **Asumsi:** $H^2=1$ dan $HXH=Z$. ¦ **Assumption:** $H^2=1$ and $HXH=Z$.
. $H$ di kiri dan kanan **sasaran** mengubah $X$ yang terkendali jadi $Z$ yang terkendali: CNOT jadi CZ. CZ memberi tanda minus ke $|11\rangle$ saja, jadi ia simetris: nggak ada bedanya qubit mana yang kendali. Sekarang $H$ di kiri dan kanan qubit **pertama** mengubah $Z$ yang terkendali oleh qubit kedua jadi $X$. Hasilnya CNOT dengan kendali qubit kedua. $\blacksquare$ ¦ $H$ on both sides of the **target** turns a controlled $X$ into a controlled $Z$: CNOT becomes CZ. CZ only puts a minus sign on $|11\rangle$, so it is symmetric: it makes no difference which qubit is the control. Now $H$ on both sides of the **first** qubit turns the $Z$ controlled by the second into an $X$. The result is a CNOT controlled by the second qubit. $\blacksquare$
. Pelajarannya: "kendali" bukan qubit yang diam saja. Fase sasaran bisa **menendang balik** ke kendali. Hampir semua [algoritma](#/quantum/lessons/qs-algoritma) memakai ini. ¦ The lesson: the "control" is not a passive qubit. The phase of the target can **kick back** onto it. Nearly every [algorithm](#/quantum/lessons/qs-algoritma) uses this.
. **Batas berlakunya:** kedua sisi butuh Hadamard yang tepat. Di mesin sungguhan tiap $H$ menambah galat, tapi jauh lebih kecil dari galat CNOT. ¦ **Where it stops:** it needs exact Hadamards on both sides. On a real machine each $H$ adds error, though far less than a CNOT does.
}
{= Tukar dua qubit (SWAP) dengan CNOT. Berapa yang dibutuhkan, dan kalau tiap CNOT gagal dengan peluang 0.5%, berapa peluang SWAP berhasil? ¦ Swap two qubits with CNOTs. How many are needed, and if each CNOT fails with probability 0.5%, how likely is the SWAP to succeed?
. Seperti trik XOR di pemrograman: $(x,y)\to(x,x\oplus y)\to(y,x\oplus y)\to(y,x)$. Tiga CNOT dengan kendali 1, 2, 1. Dua nggak cukup. ¦ Like the XOR trick in programming: $(x,y)\to(x,x\oplus y)\to(y,x\oplus y)\to(y,x)$. Three CNOTs with controls 1, 2, 1. Two are not enough.
. $0.995^3=0.985$. Di chip yang qubitnya cuma terhubung ke tetangga, memindahkan data makan tiga CNOT per langkah. Tata letak qubit jadi soal *routing*, persis seperti di chip biasa. ¦ $0.995^3=0.985$. On a chip where qubits connect only to neighbours, moving data costs three CNOTs per step. Placing qubits becomes a routing problem, exactly as on an ordinary chip.
}
. Himpunan {CNOT, semua gerbang satu qubit} bisa membuat **setiap** uniter $n$ qubit secara tepat. Kita terima hasil ini tanpa bukti. Harganya: uniter sembarang butuh sekitar $4^n$ CNOT, jadi yang berguna cuma yang punya struktur. ¦ The set {CNOT, all one-qubit gates} can make **every** unitary on $n$ qubits exactly. We accept this result without proof. The price: an arbitrary unitary needs about $4^n$ CNOTs, so only those with structure are useful.
# Tantangan ¦ Challenges
{ Buat gerbang $U$ terkendali untuk $U=R_z(\beta)R_y(\gamma)R_z(\delta)$ hanya dengan dua CNOT dan gerbang satu qubit. ¦ Make a controlled $U$ for $U=R_z(\beta)R_y(\gamma)R_z(\delta)$ from just two CNOTs and one-qubit gates.
. Cari $A,B,C$ dengan $ABC=1$ dan $AXBXC=U$. Kalau kendali 0, sasaran merasakan $ABC=1$; kalau 1, $U$. Pakai $XR_y(\gamma)X=R_y(-\gamma)$ dan $XR_z(\beta)X=R_z(-\beta)$: ¦ Find $A,B,C$ with $ABC=1$ and $AXBXC=U$. If the control is 0 the target feels $ABC=1$; if it is 1, $U$. Use $XR_y(\gamma)X=R_y(-\gamma)$ and $XR_z(\beta)X=R_z(-\beta)$:
= A=R_z(\beta)R_y(\tfrac\gamma2),\qquad B=R_y(-\tfrac\gamma2)R_z(-\tfrac{\beta+\delta}2),\qquad C=R_z(\tfrac{\delta-\beta}2)
. $ABC=R_z(\beta)R_z(-\frac{\beta+\delta}2)R_z(\frac{\delta-\beta}2)=1$ ✓, dan $XBX=R_y(\frac\gamma2)R_z(\frac{\beta+\delta}2)$ memberi $R_z(\beta)R_y(\gamma)R_z(\delta)$ ✓. ¦ $ABC=R_z(\beta)R_z(-\frac{\beta+\delta}2)R_z(\frac{\delta-\beta}2)=1$ ✓, and $XBX=R_y(\frac\gamma2)R_z(\frac{\beta+\delta}2)$ gives $R_z(\beta)R_y(\gamma)R_z(\delta)$ ✓.
}
{ Galat $X$ terjadi di kendali **sebelum** CNOT. Jadi galat apa sesudahnya? Bagaimana dengan $Z$ di sasaran? Apa artinya untuk mesin? ¦ An $X$ error hits the control **before** a CNOT. What error is it afterwards? And a $Z$ on the target? What does it mean for a machine?
. $\text{CNOT}(X\otimes1)=(X\otimes X)\text{CNOT}$: kendali yang terbalik membalik sasaran juga. Lewat identitas empat Hadamard, $\text{CNOT}(1\otimes Z)=(Z\otimes Z)\text{CNOT}$: galat fase merambat **ke belakang**, dari sasaran ke kendali. ¦ $\text{CNOT}(X\otimes1)=(X\otimes X)\text{CNOT}$: a flipped control flips the target as well. By the four-Hadamard identity, $\text{CNOT}(1\otimes Z)=(Z\otimes Z)\text{CNOT}$: phase errors travel **backwards**, from target to control.
. Satu galat jadi dua. Rangkaian koreksi galat harus dirancang supaya penyebaran ini nggak pernah mencapai dua qubit dalam satu blok. Itulah arti *fault tolerant*. ¦ One error becomes two. Error-correction circuits have to be designed so that this spread never reaches two qubits of one block. That is what fault tolerant means.
}
{ Rancang rangkaian yang membuat $\frac{|0\ldots0\rangle+|1\ldots1\rangle}{\sqrt2}$ di $n=2^k$ qubit dengan kedalaman (jumlah lapis gerbang) $k+1$. Kenapa nggak mungkin jauh lebih dangkal? ¦ Design a circuit that makes $\frac{|0\ldots0\rangle+|1\ldots1\rangle}{\sqrt2}$ on $n=2^k$ qubits with depth (number of gate layers) $k+1$. Why can it not be much shallower?
. $H$ di qubit pertama, lalu tiap lapis setiap qubit yang sudah ikut menjadi kendali untuk satu qubit baru: 1, 2, 4, ..., $2^k$. Total $1+k$ lapis. ¦ $H$ on the first qubit, then in every layer each qubit already included controls one new qubit: 1, 2, 4, ..., $2^k$. In all $1+k$ layers.
. Batas bawah: setiap qubit harus berkorelasi dengan setiap qubit lain. Telusuri mundur dari qubit keluaran: setelah $d$ lapis gerbang dua qubit, ia cuma bisa dipengaruhi $2^d$ masukan. Dua qubit berkorelasi harus punya nenek moyang bersama, jadi untuk semua pasangan $2^d\cdot2^d\ge n$ kira-kira, artinya $d\ge\frac{\log_2n}2$. ¦ Lower bound: every qubit has to be correlated with every other. Trace back from an output qubit: after $d$ layers of two-qubit gates only $2^d$ inputs can influence it. Correlated qubits need a common ancestor, so for all pairs roughly $2^d\cdot2^d\ge n$, that is $d\ge\frac{\log_2n}2$.
}
? $\frac12(|00\rangle+|01\rangle+|10\rangle-|11\rangle)$ terbelit? ¦ Is $\frac12(|00\rangle+|01\rangle+|10\rangle-|11\rangle)$ entangled?
+ Ya, penuh ($C=1$) ¦ Yes, fully ($C=1$)
- Nggak ¦ No
- Setengah ¦ Half
- Tergantung basisnya ¦ It depends on the basis
^ $2|ad-bc|=2\left|-\frac14-\frac14\right|=1$.
? $\frac12(|00\rangle+|01\rangle+|10\rangle+|11\rangle)$ adalah ¦ $\frac12(|00\rangle+|01\rangle+|10\rangle+|11\rangle)$ is
+ $|+\rangle|+\rangle$
- Pasangan Bell ¦ A Bell pair
- $|0\rangle|+\rangle$
- $|+\rangle|-\rangle$
^ $ad=bc$.
? Berapa CNOT untuk satu SWAP? ¦ How many CNOTs make a SWAP?
+ 3
- 1
- 2
- 4
^ Trik XOR. ¦ The XOR trick.
? Di CZ, qubit mana kendalinya? ¦ In a CZ, which qubit is the control?
+ Nggak ada bedanya ¦ It makes no difference
- Yang atas ¦ The upper one
- Yang bawah ¦ The lower one
- Yang lebih dulu diukur ¦ The one measured first
^ Cuma $|11\rangle$ yang berubah tanda. ¦ Only $|11\rangle$ changes sign.
? CNOT pada $|+\rangle|-\rangle$ menghasilkan ¦ CNOT on $|+\rangle|-\rangle$ gives
+ $|-\rangle|-\rangle$
- $|+\rangle|-\rangle$
- $|+\rangle|+\rangle$
- Pasangan Bell ¦ A Bell pair
^ $X|-\rangle=-|-\rangle$: tandanya pindah ke $|1\rangle$ di kendali. ¦ $X|-\rangle=-|-\rangle$: the sign moves to the $|1\rangle$ of the control.
? Alice cuma bisa mengerjakan qubitnya sendiri. Bisakah ia menambah keterbelitan dengan qubit Bob? ¦ Alice can only work on her own qubit. Can she increase its entanglement with Bob's?
+ Nggak ¦ No
- Ya, dengan $H$ ¦ Yes, with $H$
- Ya, dengan mengukur ¦ Yes, by measuring
- Ya, dengan $T$ ¦ Yes, with $T$
^ $|\det M|$ nggak berubah oleh gerbang lokal, dan mengukur malah menghapusnya. ¦ Local gates leave $|\det M|$ alone, and measuring destroys it.
`),
];
