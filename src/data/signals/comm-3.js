// Digital communication, part 3: white Gaussian noise, detection, error probability, capacity. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const COMM_DETECT = [
lesson('kd-derau', 'kd-deteksi', 'Derau Gauss putih ¦ White Gaussian noise', 'Bab ini menjelaskan model derau yang dipakai di hampir semua perhitungan komunikasi, dan mengapa di dalamnya hanya jarak yang penting. ¦ This chapter explains the noise model used in almost every calculation in communication, and why only distance matters in it.', String.raw`
. Putar volume pengeras suara sampai penuh tanpa musik, dan kamu mendengar desis. Desis itu berasal dari elektron yang bergerak acak karena panas. Setiap penerima radio punya derau termal seperti itu, dan sinyal yang datang dari jauh sering tidak lebih kuat darinya. ¦ Turn the volume of a loudspeaker all the way up without music, and you hear a hiss. That hiss comes from electrons moving at random because of heat. Every radio receiver has such thermal noise, and a signal from far away is often no stronger than it.
. Derau termal adalah jumlah miliaran tumbukan kecil. Menurut [teorema limit pusat](#/math/lessons/pr-pusat) jumlah seperti itu bersebaran Gauss. [Spektrumnya rata](#/circuits/lessons/derau) sampai frekuensi terahertz. Kedua sifat itu menjadi model kita. ¦ Thermal noise is the sum of billions of small collisions. By the [central limit theorem](#/math/lessons/pr-pusat) such a sum has a Gaussian distribution. Its [spectrum is flat](#/circuits/lessons/derau) up to terahertz frequencies. Those two properties become our model.
: Derau putih Gauss $Z(t)$ ¦ White Gaussian noise $Z(t)$ :: Proses Gauss dengan rata-rata nol dan rapat daya yang sama, $\frac{N_0}2$, di semua frekuensi, positif maupun negatif. ¦ A Gaussian process with zero mean and the same power density, $\frac{N_0}2$, at every frequency, positive and negative.
: $N_0$ ¦ $N_0$ (one-sided density) :: Rapat daya derau per hertz kalau hanya frekuensi positif dihitung. Satuannya W/Hz, sama dengan joule. ¦ The noise power per hertz when only positive frequencies are counted. Its unit is W/Hz, the same as joule.
. Dijumlahkan atas semua frekuensi, daya derau putih tak hingga. Jadi derau putih sendiri bukan sinyal yang bisa dilihat. Yang bisa diukur adalah **proyeksinya** $\langle Z,\phi\rangle = \int Z(t)\phi(t)\,dt$ pada sebuah fungsi $\phi$ berenergi hingga, seperti di bab [ruang sinyal](#/signals/lessons/kd-ruang), dan proyeksi itu berhingga. ¦ Summed over all frequencies, the power of white noise is infinite. So white noise itself is not a signal that can be seen. What can be measured is its **projection** $\langle Z,\phi\rangle = \int Z(t)\phi(t)\,dt$ onto a function $\phi$ of finite energy, as in the chapter on [signal space](#/signals/lessons/kd-ruang), and that projection is finite.
# Sama ke segala arah ¦ The same in every direction
{! Untuk fungsi ortonormal $\phi_1,\dots,\phi_n$, proyeksi $Z_k = \langle Z,\phi_k\rangle$ adalah variabel Gauss yang **saling bebas**, masing-masing bervariansi $\frac{N_0}2$. ¦ For orthonormal functions $\phi_1,\dots,\phi_n$ the projections $Z_k = \langle Z,\phi_k\rangle$ are **independent** Gaussian variables, each of variance $\frac{N_0}2$.
. **Asumsi:** $Z$ proses Gauss dengan rata-rata nol dan $E[Z(t)Z(s)] = \frac{N_0}2\delta(t-s)$. Persamaan itu mengatakan bahwa derau di dua saat yang berbeda tidak berkorelasi, dan itu sama dengan spektrum yang rata. ¦ **Assumption:** $Z$ is a zero-mean Gaussian process with $E[Z(t)Z(s)] = \frac{N_0}2\delta(t-s)$. That equation says that the noise at two different times is uncorrelated, which is the same as a flat spectrum.
. **Langkah 1: hitung korelasinya.** Impuls $\delta(t-s)$ memilih $s = t$: ¦ **Step 1: compute the correlation.** The impulse $\delta(t-s)$ picks out $s = t$:
= E[Z_jZ_k] = \iint\phi_j(t)\phi_k(s)\,\tfrac{N_0}2\delta(t-s)\,dt\,ds = \tfrac{N_0}2\langle\phi_j,\phi_k\rangle = \tfrac{N_0}2\delta_{jk}
. Di sini $\delta_{jk}$ adalah 1 untuk $j = k$ dan 0 untuk yang lain. ¦ Here $\delta_{jk}$ is 1 for $j = k$ and 0 otherwise.
. **Langkah 2: dari tidak berkorelasi ke bebas.** Fungsi linear dari proses Gauss bersebaran Gauss bersama. Rapat bersamanya bergantung hanya pada matriks kovariansinya, dan matriks yang diagonal membuatnya terurai menjadi hasil kali. Jadi proyeksi-proyeksi itu saling bebas. $\blacksquare$ ¦ **Step 2: from uncorrelated to independent.** Linear functions of a Gaussian process are jointly Gaussian. Their joint density depends only on the covariance matrix, and a diagonal matrix makes it factor into a product. So the projections are independent. $\blacksquare$
= f(\mathbf z) = \frac{1}{(\pi N_0)^{n/2}}e^{-\|\mathbf z\|^2/N_0}
. **Artinya.** Rapat itu hanya bergantung pada panjang $\|\mathbf z\|$, tidak pada arahnya. Kita boleh memutar basisnya sesuka kita, dan deraunya tetap sama. ¦ **What it means.** That density depends only on the length $\|\mathbf z\|$, not on the direction. We may rotate the basis as we like, and the noise stays the same.
. **Batas berlakunya:** "tidak berkorelasi berarti bebas" hanya berlaku untuk variabel yang Gauss **bersama**. ¦ **Where it stops:** "uncorrelated means independent" holds only for **jointly** Gaussian variables.
}
. Penerima melihat $r(t) = s_i(t) + Z(t)$, sebuah fungsi dengan tak hingga banyak nilai. Apakah semuanya harus disimpan? ¦ The receiver sees $r(t) = s_i(t) + Z(t)$, a function with infinitely many values. Must it keep all of them?
{! (Teorema irelevansi) Kalau semua sinyal ada di ruang $S$, penerima boleh membuang semua bagian $r(t)$ di luar $S$ tanpa rugi sedikit pun. ¦ (The theorem of irrelevance) If all signals lie in a space $S$, the receiver may throw away every part of $r(t)$ outside $S$ and lose nothing at all.
. **Asumsi:** derau putih Gauss yang bebas dari sinyalnya. ¦ **Assumption:** white Gaussian noise, independent of the signal.
. **Langkah 1: tambah arah di luar.** Perluas basis $S$ dengan arah-arah $\phi_{n+1}, \dots$ di luarnya. Di sana sinyalnya nol, jadi $r_{n+1} = Z_{n+1}$ dan seterusnya. ¦ **Step 1: add outside directions.** Extend the basis of $S$ by directions $\phi_{n+1}, \dots$ outside it. The signal is zero there, so $r_{n+1} = Z_{n+1}$ and so on.
. **Langkah 2: bandingkan pesannya.** Komponen itu bebas dari $Z_1,\dots,Z_n$ dan dari sinyalnya. Rapatnya menjadi faktor yang sama untuk semua pesan, dan [aturan MAP](#/signals/lessons/kd-lapisan), yang hanya membandingkan pesan, mencoretnya. $\blacksquare$ ¦ **Step 2: compare the messages.** Those components are independent of $Z_1,\dots,Z_n$ and of the signal. Their density is the same factor for every message, and the [MAP rule](#/signals/lessons/kd-lapisan), which only compares messages, cancels it. $\blacksquare$
. **Artinya.** Dari tak hingga banyak nilai $r(t)$ penerima hanya perlu $n$ bilangan. ¦ **What it means.** Out of infinitely many values of $r(t)$ the receiver needs only $n$ numbers.
. **Batas berlakunya:** kalau deraunya berwarna (spektrumnya tidak rata) atau ada pemancar lain yang mengganggu, bagian luar **membawa petunjuk** tentang derau di dalam. ¦ **Where it stops:** if the noise is coloured (its spectrum is not flat) or another transmitter interferes, the outside **does** hold clues about the noise inside.
}
# Angka yang sungguhan ¦ Real numbers
. Menurut Johnson dan Nyquist, penerima yang sempurna pada suhu $T$ punya $N_0 = kT$, dengan $k = 1.38\cdot10^{-23}$ J/K tetapan Boltzmann. Penerima yang nyata menambah deraunya sendiri. **Angka derau** mengatakan berapa dB tambahannya. Satuan **dBm** menyatakan daya dalam desibel terhadap 1 mW. ¦ According to Johnson and Nyquist, a perfect receiver at temperature $T$ has $N_0 = kT$, with $k = 1.38\cdot10^{-23}$ J/K Boltzmann’s constant. A real receiver adds noise of its own. The **noise figure** says by how many dB. The unit **dBm** states a power in decibels relative to 1 mW.
{= Sebuah penerima dengan pita 20 MHz dan angka derau 6 dB bekerja di 300 K. Berapa daya deraunya dalam dBm? ¦ A receiver with a bandwidth of 20 MHz and a noise figure of 6 dB works at 300 K. What is its noise power in dBm?
. **Per hertz.** $kT = 4.14\cdot10^{-21}$ W/Hz, yaitu $-174$ dBm/Hz. ¦ **Per hertz.** $kT = 4.14\cdot10^{-21}$ W/Hz, which is $-174$ dBm/Hz.
. **Untuk seluruh pita.** $20\cdot10^6$ Hz adalah 73 dB. Jadi dayanya $-174 + 73 + 6 = -95$ dBm, yaitu 0.3 pW. ¦ **For the whole band.** $20\cdot10^6$ Hz is 73 dB. So the power is $-174 + 73 + 6 = -95$ dBm, which is 0.3 pW.
. **Artinya.** Ponsel bekerja dengan sinyal yang tidak jauh di atas daya sekecil itu. ¦ **What it means.** Phones work with signals not far above such a tiny power.
}
. Peluang galat selalu bertanya: seberapa sering variabel Gauss melewati suatu batas? Jawabannya punya nama sendiri. ¦ Error probabilities always ask: how often does a Gaussian variable exceed some limit? The answer has its own name.
: Fungsi $Q(x)$ ¦ The function $Q(x)$ :: Peluang variabel Gauss baku (rata-rata 0, variansi 1) lebih besar dari $x$: $Q(x) = \frac{1}{\sqrt{2\pi}}\int_x^\infty e^{-u^2/2}du$. ¦ The probability that a standard Gaussian variable (mean 0, variance 1) is greater than $x$: $Q(x) = \frac{1}{\sqrt{2\pi}}\int_x^\infty e^{-u^2/2}du$.
{= Batasi $Q(x)$ dari atas dengan rumus yang mudah dihitung, dan bandingkan dengan nilai sebenarnya di $x = 4$. ¦ Bound $Q(x)$ from above by a formula that is easy to compute, and compare it with the true value at $x = 4$.
. **Batasnya.** Di daerah integral $u > x$, jadi $\frac ux > 1$ dan $\int_x^\infty e^{-u^2/2}du < \int_x^\infty\frac uxe^{-u^2/2}du = \frac1xe^{-x^2/2}$. Maka $Q(x) < \frac{1}{x\sqrt{2\pi}}e^{-x^2/2}$. ¦ **The bound.** In the range of integration $u > x$, so $\frac ux > 1$ and $\int_x^\infty e^{-u^2/2}du < \int_x^\infty\frac uxe^{-u^2/2}du = \frac1xe^{-x^2/2}$. Hence $Q(x) < \frac{1}{x\sqrt{2\pi}}e^{-x^2/2}$.
. **Di $x = 4$.** Batasnya $3.35\cdot10^{-5}$, dan nilai sebenarnya $3.17\cdot10^{-5}$. ¦ **At $x = 4$.** The bound is $3.35\cdot10^{-5}$, and the true value is $3.17\cdot10^{-5}$.
}
& kd-ekor $Q(x)$, batas di atas, dan $\frac12e^{-x^2/2}$, dalam $\log_{10}$. Geser $x$ untuk membaca nilainya. ¦ $Q(x)$, the bound above and $\frac12e^{-x^2/2}$, in $\log_{10}$. Move $x$ to read the values.
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Nilai ¦ Value |
| Rapat daya dua sisi ¦ Two-sided power density | $\frac{N_0}2$ |
| Variansi satu proyeksi ¦ Variance of one projection | $\frac{N_0}2$ |
| Daya derau di pita $W$ ¦ Noise power in a band $W$ | $N_0W$ |
| $kT$ di 300 K ¦ $kT$ at 300 K | $-174$ dBm/Hz |
| Batas untuk $Q(x)$ ¦ Bound for $Q(x)$ | $\frac12e^{-x^2/2}$ |
# Tantangan ¦ Challenges
{ **Sebaran Rayleigh.** Dua proyeksi derau $Z_1$ dan $Z_2$ saling bebas dan bervariansi $\sigma^2$. Buktikan $P(R > r) = e^{-r^2/2\sigma^2}$ untuk $R = \sqrt{Z_1^2+Z_2^2}$. Pakai hasilnya untuk menghitung $\int_{-\infty}^\infty e^{-x^2/2}dx$. ¦ **The Rayleigh distribution.** Two noise projections $Z_1$ and $Z_2$ are independent and have variance $\sigma^2$. Prove that $P(R > r) = e^{-r^2/2\sigma^2}$ for $R = \sqrt{Z_1^2+Z_2^2}$. Use the result to compute $\int_{-\infty}^\infty e^{-x^2/2}dx$.
. **Bukti.** Dalam koordinat polar sudutnya terintegral menjadi $2\pi$, dan yang tersisa $\int_r^\infty\frac{\rho}{\sigma^2}e^{-\rho^2/2\sigma^2}d\rho = e^{-r^2/2\sigma^2}$. $\blacksquare$ ¦ **Proof.** In polar coordinates the angle integrates to $2\pi$, and what is left is $\int_r^\infty\frac{\rho}{\sigma^2}e^{-\rho^2/2\sigma^2}d\rho = e^{-r^2/2\sigma^2}$. $\blacksquare$
. **Integralnya.** Kuadrat integral satu dimensi itu adalah integral atas seluruh bidang, $2\pi\int_0^\infty\rho e^{-\rho^2/2}d\rho = 2\pi$. Jadi nilainya $\sqrt{2\pi}$. ¦ **The integral.** The square of the one-dimensional integral is an integral over the whole plane, $2\pi\int_0^\infty\rho e^{-\rho^2/2}d\rho = 2\pi$. So its value is $\sqrt{2\pi}$.
}
{ **Batas yang sederhana.** Buktikan $Q(x) \le \frac12e^{-x^2/2}$ untuk $x \ge 0$ dengan soal sebelumnya dan sebuah gambar kuadran. ¦ **A simple bound.** Prove $Q(x) \le \frac12e^{-x^2/2}$ for $x \ge 0$ with the previous problem and a picture of a quadrant.
. **Bukti.** Ambil $\sigma = 1$. Daerah $\{Z_1 > x, Z_2 > x\}$ ada di kuadran pertama dan seluruhnya di luar lingkaran berjari-jari $\sqrt2x$. Kuadran itu memuat seperempat peluang di luar lingkaran, jadi $Q(x)^2 \le \frac14e^{-x^2}$. Ambil akarnya. $\blacksquare$ ¦ **Proof.** Take $\sigma = 1$. The region $\{Z_1 > x, Z_2 > x\}$ lies in the first quadrant and entirely outside the circle of radius $\sqrt2x$. That quadrant holds a quarter of the probability outside the circle, so $Q(x)^2 \le \frac14e^{-x^2}$. Take the root. $\blacksquare$
}
{ **Kulit bola.** Di $n$ dimensi $\|\mathbf Z\|^2$ punya rata-rata $n\sigma^2$ dan simpangan baku $\sqrt{2n}\,\sigma^2$. Buktikan, dan jelaskan mengapa derau berdimensi tinggi hampir selalu ada di **kulit** sebuah bola, bukan di dekat pusat, tempat rapatnya terbesar. ¦ **The shell.** In $n$ dimensions $\|\mathbf Z\|^2$ has mean $n\sigma^2$ and standard deviation $\sqrt{2n}\,\sigma^2$. Prove it, and explain why high-dimensional noise almost always sits on the **shell** of a ball, not near the centre, where the density is greatest.
. **Bukti.** Untuk Gauss $E[Z^4] = 3\sigma^4$, jadi $\text{var}(Z^2) = 3\sigma^4 - \sigma^4 = 2\sigma^4$. Suku-sukunya saling bebas, jadi variansinya dijumlahkan menjadi $2n\sigma^4$. $\blacksquare$ ¦ **Proof.** For a Gaussian $E[Z^4] = 3\sigma^4$, so $\text{var}(Z^2) = 3\sigma^4 - \sigma^4 = 2\sigma^4$. The terms are independent, so their variances add up to $2n\sigma^4$. $\blacksquare$
. **Penjelasannya.** Simpangan relatifnya $\sqrt{\frac2n}$, dan itu menuju 0. Volume kulit berjari-jari $r$ tumbuh seperti $r^{n-1}$ dan mengalahkan rapat yang turun. Ini gejala yang sama dengan [barisan tipikal](#/signals/lessons/kd-tipikal). ¦ **The explanation.** The relative deviation is $\sqrt{\frac2n}$, which goes to 0. The volume of a shell of radius $r$ grows like $r^{n-1}$ and beats the falling density. It is the same effect as that of [typical sequences](#/signals/lessons/kd-tipikal).
}
? Fungsi $\phi$ berenergi 1 diganti $3\phi$. Apa yang terjadi pada variansi proyeksi deraunya? ¦ A function $\phi$ of unit energy is replaced by $3\phi$. What happens to the variance of the noise projection?
+ Ia menjadi 9 kali ¦ It becomes 9 times as large
- Ia menjadi 3 kali ¦ It becomes 3 times as large
- Ia tetap ¦ It stays the same
- Ia menjadi sepertiganya ¦ It becomes a third
^ Variansinya sebanding dengan energi fungsinya. ¦ The variance is proportional to the energy of the function.
? Pita sebuah penerima digandakan. Apa yang terjadi pada daya deraunya? ¦ The bandwidth of a receiver is doubled. What happens to its noise power?
+ Ia naik 3 dB ¦ It rises by 3 dB
- Ia tetap ¦ It stays the same
- Ia naik 6 dB ¦ It rises by 6 dB
- Ia turun 3 dB ¦ It falls by 3 dB
^ Dayanya $N_0W$, dan dua kali lipat adalah 3 dB. ¦ The power is $N_0W$, and a factor of two is 3 dB.
? Berapa nilai $Q(-1)$? ¦ What is the value of $Q(-1)$?
+ 0.841
- 0.159
- $-0.159$
- 0.5
^ $Q(-1) = 1 - Q(1) = 1 - 0.159$.
? Mengapa derau di luar ruang sinyal boleh dibuang? ¦ Why may noise outside the signal space be thrown away?
+ Karena ia bebas dari derau di dalam ¦ Because it is independent of the noise inside
- Karena ia lebih kecil ¦ Because it is smaller
- Karena ia nol ¦ Because it is zero
- Karena frekuensinya tinggi ¦ Because its frequency is high
^ Itulah teorema irelevansi. ¦ That is the theorem of irrelevance.
? $N_0 = 4\cdot10^{-21}$ J. Berapa variansi proyeksi real pada fungsi berenergi 1? ¦ $N_0 = 4\cdot10^{-21}$ J. What is the variance of a real projection onto a unit-energy function?
+ $2\cdot10^{-21}$ J
- $4\cdot10^{-21}$ J
- $8\cdot10^{-21}$ J
- Itu bergantung pada bentuk fungsinya ¦ That depends on the shape of the function
^ Variansinya $\frac{N_0}2$, apa pun bentuknya. ¦ The variance is $\frac{N_0}2$, whatever the shape.
? Basisnya diputar 30°. Bagaimana komponen derau yang baru? ¦ The basis is rotated by 30°. What are the new noise components like?
+ Tetap saling bebas dengan variansi yang sama ¦ Still independent, with the same variance
- Saling berkorelasi ¦ Correlated with each other
- Lebih kecil dari sebelumnya ¦ Smaller than before
- Tidak lagi Gauss ¦ No longer Gaussian
^ Rapatnya sama ke segala arah. ¦ The density is the same in every direction.
`),

lesson('kd-tebak', 'kd-deteksi', 'Penerima terbaik ¦ The best receiver', 'Bab ini menjelaskan cara penerima menebak pesan dengan galat sesedikit mungkin, dan filter yang melakukan pekerjaan itu. ¦ This chapter explains how a receiver guesses the message with the fewest errors, and the filter that does the job.', String.raw`
. Setelah dua bab terakhir soalnya menjadi soal geometri. Setiap pesan $i$ adalah sebuah titik $\mathbf s_i$, dan derau menggeser titik itu secara acak, sama kuat ke segala arah. Penerima melihat $\mathbf r = \mathbf s_i + \mathbf Z$ dan harus menebak $i$. ¦ After the last two chapters the problem has become one of geometry. Every message $i$ is a point $\mathbf s_i$, and noise shifts that point at random, equally strongly in every direction. The receiver sees $\mathbf r = \mathbf s_i + \mathbf Z$ and must guess $i$.
. Kita sudah mengenal tebakan dengan galat paling sedikit: [aturan MAP](#/signals/lessons/kd-lapisan). Ia memilih pesan dengan peluang terbesar setelah $\mathbf r$ dilihat. Tulis $p_i$ untuk peluang pesan $i$ dikirim. ¦ We already know the guess with the fewest errors: the [MAP rule](#/signals/lessons/kd-lapisan). It chooses the message with the greatest probability once $\mathbf r$ has been seen. Write $p_i$ for the probability that message $i$ is sent.
# Titik terdekat ¦ The nearest point
{! Di derau Gauss putih, MAP memilih $i$ yang meminimalkan $\|\mathbf r - \mathbf s_i\|^2 - N_0\ln p_i$. Kalau semua pesan sama mungkin, itu **titik terdekat**. ¦ In white Gaussian noise MAP picks the $i$ that minimises $\|\mathbf r - \mathbf s_i\|^2 - N_0\ln p_i$. If all messages are equally likely, that is **the nearest point**.
. **Asumsi:** deraunya bervariansi $\frac{N_0}2$ per dimensi dan bebas dari pesannya. ¦ **Assumption:** the noise has variance $\frac{N_0}2$ per dimension and is independent of the message.
. **Bukti.** MAP memaksimalkan $p_i\,(\pi N_0)^{-n/2}e^{-\|\mathbf r-\mathbf s_i\|^2/N_0}$. Logaritma tidak mengubah letak maksimumnya. Kalikan hasilnya dengan $-N_0$, dan maksimum menjadi minimum. $\blacksquare$ ¦ **Proof.** MAP maximises $p_i\,(\pi N_0)^{-n/2}e^{-\|\mathbf r-\mathbf s_i\|^2/N_0}$. A logarithm does not move the maximum. Multiply the result by $-N_0$, and the maximum becomes a minimum. $\blacksquare$
. **Artinya.** Jabarkan kuadratnya dan buang $\|\mathbf r\|^2$, yang sama untuk semua pesan. Penerima cukup membandingkan $\langle\mathbf r,\mathbf s_i\rangle - \frac{E_i}2 + \frac{N_0}2\ln p_i$, dengan $E_i$ energi sinyal ke-$i$. Itu sebuah **korelasi** ditambah satu tetapan. ¦ **What it means.** Expand the square and drop $\|\mathbf r\|^2$, which is the same for all messages. The receiver need only compare $\langle\mathbf r,\mathbf s_i\rangle - \frac{E_i}2 + \frac{N_0}2\ln p_i$, with $E_i$ the energy of signal $i$. That is a **correlation** plus a constant.
. **Batas berlakunya:** derau impulsif, seperti dari petir atau saklar, tidak Gauss, dan titik terdekat bisa jauh dari tebakan terbaik. Di sana selisih yang besar dipotong dulu. ¦ **Where it stops:** impulsive noise, as from lightning or switches, is not Gaussian, and the nearest point can be far from the best guess. There, large differences are clipped first.
}
{= Sinyalnya $+1$ V atau $-1$ V, $\sigma^2 = \frac{N_0}2 = 0.5$, dan $+1$ dikirim 90% dari waktu. Di mana ambang keputusannya? ¦ The signal is $+1$ V or $-1$ V, $\sigma^2 = \frac{N_0}2 = 0.5$, and $+1$ is sent 90% of the time. Where is the decision threshold?
. **Hitung.** Penerima memilih $+1$ kalau $\frac{2r}{\sigma^2} > \ln\frac{0.1}{0.9}$. Jadi ambangnya $-\frac{\sigma^2}{2}\ln9 = -0.549$ V. ¦ **Compute.** The receiver picks $+1$ if $\frac{2r}{\sigma^2} > \ln\frac{0.1}{0.9}$. So the threshold is $-\frac{\sigma^2}{2}\ln9 = -0.549$ V.
. **Artinya.** Ambangnya bergeser ke arah pesan yang jarang, sehingga pesan yang sering mendapat daerah yang lebih luas. ¦ **What it means.** The threshold moves towards the rare message, so that the common message gets the larger region.
}
# Filter cocok ¦ The matched filter
. Bagaimana sebuah rangkaian menghitung korelasi itu? Pertanyaan yang serupa: filter mana yang membuat sebuah pulsa paling menonjol di atas derau? ¦ How does a circuit compute that correlation? A related question: which filter makes a pulse stand out most above the noise?
: SNR ¦ SNR :: Perbandingan sinyal terhadap derau: di sini kuadrat keluaran sinyalnya dibagi variansi keluaran deraunya pada saat pembacaan $T$. ¦ The signal-to-noise ratio: here the square of the signal output divided by the variance of the noise output at the reading time $T$.
{! Di antara semua filter linear, yang memberi SNR terbesar di saat $T$ untuk pulsa $s$ di derau putih adalah $h(t) = s(T-t)$, dan SNR-nya $\frac{2E}{N_0}$, **apa pun bentuk pulsanya**. ¦ Among all linear filters, the one with the greatest SNR at time $T$ for a pulse $s$ in white noise is $h(t) = s(T-t)$, and that SNR is $\frac{2E}{N_0}$, **whatever the shape of the pulse**.
. **Asumsi:** derau putih dengan rapat $\frac{N_0}2$, dan saat tiba pulsanya diketahui. $E = \|s\|^2$ adalah energi pulsanya. ¦ **Assumptions:** white noise of density $\frac{N_0}2$, and a known arrival time of the pulse. $E = \|s\|^2$ is the energy of the pulse.
. **Langkah 1: tulis keluarannya.** Keluaran sinyalnya $\int s(\tau)h(T-\tau)d\tau = \langle s,g\rangle$ dengan $g(\tau) = h(T-\tau)$. Variansi keluaran deraunya $\frac{N_0}2\|g\|^2$. ¦ **Step 1: write the output.** The signal output is $\int s(\tau)h(T-\tau)d\tau = \langle s,g\rangle$ with $g(\tau) = h(T-\tau)$. The variance of the noise output is $\frac{N_0}2\|g\|^2$.
. **Langkah 2: ketaksamaan Cauchy-Schwarz,** $\langle s,g\rangle^2 \le \|s\|^2\|g\|^2$, dengan kesamaan tepat kalau $g$ sebanding dengan $s$: ¦ **Step 2: the Cauchy-Schwarz inequality,** $\langle s,g\rangle^2 \le \|s\|^2\|g\|^2$, with equality exactly when $g$ is proportional to $s$:
= \text{SNR} = \frac{\langle s,g\rangle^2}{\frac{N_0}2\|g\|^2} \le \frac{2\|s\|^2}{N_0}, \qquad \text{=}\iff g \propto s \qquad\blacksquare
. **Artinya.** Filter yang terbaik adalah cermin waktu dari pulsanya, dan keluarannya di saat $T$ tepat korelasi dari penerima MAP. Dua pertanyaan yang berbeda menghasilkan penerima yang sama. ¦ **What it means.** The best filter is the mirror image in time of the pulse, and its output at time $T$ is exactly the correlation of the MAP receiver. Two different questions lead to the same receiver.
. **Batas berlakunya:** untuk derau berwarna, ratakan dulu spektrum deraunya, lalu cocokkan filternya dengan pulsa yang sudah berubah: $H \propto \frac{\overline{S}e^{-j\omega T}}{S_N}$, dengan $S_N$ rapat daya deraunya. ¦ **Where it stops:** for coloured noise, first flatten the spectrum of the noise and then match the filter to the changed pulse: $H \propto \frac{\overline{S}e^{-j\omega T}}{S_N}$, with $S_N$ the power density of the noise.
}
{= Sebuah radar memancarkan pulsa dari 1000 potongan (**chip**) bernilai $\pm1$ yang acak, masing-masing 0.1 µs. Berapa kenaikan SNR setelah filter cocok dibanding satu chip, dan seberapa tajam puncaknya? ¦ A radar sends a pulse made of 1000 random pieces (**chips**) of value $\pm1$, each 0.1 µs long. By how much does the matched filter raise the SNR compared with one chip, and how sharp is the peak?
. **SNR-nya.** Energinya 1000 kali energi satu chip, jadi SNR naik **30 dB**. ¦ **The SNR.** The energy is 1000 times that of one chip, so the SNR rises by **30 dB**.
. **Ketajamannya.** Autokorelasi deretan acak selebar kira-kira satu chip. Gelombangnya pergi dan pulang, jadi ketelitian jaraknya $\frac{c\cdot0.1\ \mu\text{s}}{2} = 15$ m, padahal pulsanya sepanjang 15 km. ¦ **The sharpness.** The autocorrelation of a random sequence is about one chip wide. The wave travels there and back, so the range resolution is $\frac{c\cdot0.1\ \mu\text{s}}{2} = 15$ m, although the pulse is 15 km long.
. **Artinya.** Panjang pulsa memberi energi, dan lebar pitanya memberi ketelitian. Keduanya bisa dipilih sendiri-sendiri. ¦ **What it means.** The length of the pulse gives energy, and its bandwidth gives resolution. The two can be chosen separately.
}
& kd-cocok Deret 63 chip yang tenggelam dalam derau, sebelum dan sesudah filter cocok. Geser besar deraunya. ¦ A 63-chip sequence buried in noise, before and after its matched filter. Move the noise level.
# Ringkasan ¦ Summary
| Keadaan ¦ Situation | Penerima terbaik ¦ Best receiver |
| Pesan sama mungkin ¦ Equally likely messages | Titik terdekat ¦ The nearest point |
| Peluang $p_i$ berbeda ¦ Different probabilities $p_i$ | Minimalkan $\lVert\mathbf r-\mathbf s_i\rVert^2 - N_0\ln p_i$ ¦ Minimise $\lVert\mathbf r-\mathbf s_i\rVert^2 - N_0\ln p_i$ |
| Pulsa $s$ di derau putih ¦ A pulse $s$ in white noise | $h(t) = s(T-t)$ |
| SNR terbaik ¦ Best SNR | $\frac{2E}{N_0}$ |
# Tantangan ¦ Challenges
{ **Fase yang tidak diketahui.** Pesan $i$ datang sebagai $e^{j\theta}\mathbf s_i$ (kompleks, energi yang sama) dengan $\theta$ bersebaran rata di $[0,2\pi)$. Buktikan bahwa penerima terbaik memilih $|\langle\mathbf r,\mathbf s_i\rangle|$ terbesar. ¦ **Unknown phase.** Message $i$ arrives as $e^{j\theta}\mathbf s_i$ (complex, equal energies) with $\theta$ uniform on $[0,2\pi)$. Prove that the best receiver picks the largest $|\langle\mathbf r,\mathbf s_i\rangle|$.
. **Langkah 1.** Rata-ratakan rapatnya atas $\theta$. Faktor yang bergantung pada $i$ adalah $\frac{1}{2\pi}\int_0^{2\pi}e^{\frac{2}{N_0}\text{Re}(e^{-j\theta}\langle\mathbf r,\mathbf s_i\rangle)}d\theta$. ¦ **Step 1.** Average the density over $\theta$. The factor that depends on $i$ is $\frac{1}{2\pi}\int_0^{2\pi}e^{\frac{2}{N_0}\text{Re}(e^{-j\theta}\langle\mathbf r,\mathbf s_i\rangle)}d\theta$.
. **Langkah 2.** Fase $\langle\mathbf r,\mathbf s_i\rangle$ hanya menggeser integral atas satu putaran penuh, jadi hasilnya $I_0\left(\frac{2|\langle\mathbf r,\mathbf s_i\rangle|}{N_0}\right)$, dengan $I_0$ fungsi Bessel termodifikasi. Fungsi itu naik. $\blacksquare$ ¦ **Step 2.** The phase of $\langle\mathbf r,\mathbf s_i\rangle$ only shifts an integral over a full turn, so the result is $I_0\left(\frac{2|\langle\mathbf r,\mathbf s_i\rangle|}{N_0}\right)$, with $I_0$ the modified Bessel function. That function is increasing. $\blacksquare$
}
{ **Dua antena.** Simbol $s$ yang sama diterima sebagai $r_1 = h_1s + z_1$ dan $r_2 = h_2s + z_2$, dengan derau yang saling bebas dan bervariansi sama. Buktikan bahwa gabungan terbaiknya $\bar h_1r_1 + \bar h_2r_2$, dan bahwa SNR-nya **dijumlahkan**. ¦ **Two antennas.** The same symbol $s$ arrives as $r_1 = h_1s + z_1$ and $r_2 = h_2s + z_2$, with independent noise of equal variance. Prove that the best combination is $\bar h_1r_1 + \bar h_2r_2$ and that the SNRs **add**.
. **Bukti.** Tulis $\mathbf r = \mathbf hs + \mathbf z$. Sinyalnya hanya ada di satu arah, $\mathbf h$, di $\mathbb C^2$. Menurut teorema irelevansi cukup proyeksi ke $\mathbf h$, dan SNR-nya sebanding dengan $\|\mathbf h\|^2 = |h_1|^2 + |h_2|^2$. $\blacksquare$ ¦ **Proof.** Write $\mathbf r = \mathbf hs + \mathbf z$. The signal lies along a single direction, $\mathbf h$, in $\mathbb C^2$. By the theorem of irrelevance the projection onto $\mathbf h$ is enough, and its SNR is proportional to $\|\mathbf h\|^2 = |h_1|^2 + |h_2|^2$. $\blacksquare$
. **Artinya.** Antena yang buruk pun tidak pernah merugikan. ¦ **What it means.** Even a bad antenna never hurts.
}
{ **Derau yang berkorelasi.** $r_1 = \pm1 + z_1$ dan $r_2 = z_2$, dengan variansi derau 1 dan korelasi $\rho$. Buktikan bahwa $r_2$, yang **tidak berisi sinyal sama sekali**, menaikkan SNR dari 1 menjadi $\frac{1}{1-\rho^2}$. ¦ **Correlated noise.** $r_1 = \pm1 + z_1$ and $r_2 = z_2$, with noise variance 1 and correlation $\rho$. Prove that $r_2$, which holds **no signal at all**, raises the SNR from 1 to $\frac{1}{1-\rho^2}$.
. **Bukti.** $r_1 - \rho r_2 = \pm1 + (z_1 - \rho z_2)$, dan variansi derau yang tersisa $1 - 2\rho^2 + \rho^2 = 1 - \rho^2$. Sisa itu bebas dari $z_2$, jadi tidak ada lagi yang bisa diambil dari $r_2$. $\blacksquare$ ¦ **Proof.** $r_1 - \rho r_2 = \pm1 + (z_1 - \rho z_2)$, and the noise left has variance $1 - 2\rho^2 + \rho^2 = 1 - \rho^2$. That remainder is independent of $z_2$, so nothing more can be gained from $r_2$. $\blacksquare$
. **Contohnya.** Headphone peredam bising bekerja dengan cara ini. ¦ **An example.** Noise-cancelling headphones work this way.
}
? Titik sinyalnya $(1,1)$, $(-1,1)$ dan $(0,-2)$, semuanya sama mungkin, dan yang diterima $(0.2, -0.7)$. Titik mana yang dipilih? ¦ The signal points are $(1,1)$, $(-1,1)$ and $(0,-2)$, all equally likely, and $(0.2, -0.7)$ is received. Which point is chosen?
+ $(0,-2)$
- $(1,1)$
- $(-1,1)$
- Dua titik sama dekatnya ¦ Two points are equally near
^ Kuadrat jaraknya 1.73, sedangkan dua yang lain 3.53 dan 4.33. ¦ Its squared distance is 1.73, against 3.53 and 4.33 for the other two.
? Pulsa kotak dan pulsa segitiga punya energi yang sama. Bagaimana SNR setelah filter cocoknya masing-masing? ¦ A box pulse and a triangular pulse have the same energy. How do the SNRs after their matched filters compare?
+ Keduanya sama ¦ They are equal
- Pulsa kotak lebih baik ¦ The box is better
- Pulsa segitiga lebih baik ¦ The triangle is better
- Itu bergantung pada panjangnya ¦ That depends on their length
^ SNR-nya $\frac{2E}{N_0}$, dan bentuknya tidak berperan. ¦ The SNR is $\frac{2E}{N_0}$, and the shape plays no part.
? Bagaimana bentuk filter cocok untuk $s(t) = e^{-t}$, $t \ge 0$? ¦ What is the shape of the matched filter for $s(t) = e^{-t}$, $t \ge 0$?
+ Eksponensial yang naik lalu berhenti ¦ A rising exponential that stops
- Eksponensial yang turun ¦ A falling exponential
- Sebuah kotak ¦ A box
- Sebuah lonceng Gauss ¦ A Gaussian bell
^ Ia cermin waktu dari pulsanya. ¦ It is the mirror image of the pulse in time.
? Deraunya sangat besar dan $P(+1) = 0.9$. Apa yang cenderung dilakukan MAP? ¦ The noise is very strong and $P(+1) = 0.9$. What does MAP tend to do?
+ Selalu menebak $+1$ ¦ Always guess $+1$
- Menebak secara acak ¦ Guess at random
- Selalu menebak $-1$ ¦ Always guess $-1$
- Memakai ambang nol ¦ Use a threshold of zero
^ Ambangnya $-\frac{\sigma^2}2\ln9$ menuju $-\infty$. ¦ The threshold $-\frac{\sigma^2}2\ln9$ runs to $-\infty$.
? Dua antena punya SNR 3 dan 5. Berapa SNR gabungan terbaiknya? ¦ Two antennas have SNRs 3 and 5. What is the SNR of their best combination?
+ 8
- 5
- 4
- 15
^ SNR-nya dijumlahkan. ¦ The SNRs add.
? Di mana letak perbedaan korelator dan filter cocok? ¦ Where do a correlator and a matched filter differ?
+ Hanya pada cara membuatnya ¦ Only in how they are built
- Pada SNR-nya ¦ In their SNR
- Pada keputusannya ¦ In their decisions
- Pada deraunya ¦ In their noise
^ Di $t = T$ keluaran keduanya bilangan yang sama. ¦ At $t = T$ their outputs are the same number.
`),

lesson('kd-galat', 'kd-deteksi', 'Peluang galat ¦ The probability of error', 'Bab ini menjelaskan cara menghitung seberapa sering penerima salah menebak, dari jarak antar titik sinyal dan kekuatan deraunya. ¦ This chapter explains how to compute how often a receiver guesses wrong, from the distances between signal points and the strength of the noise.', String.raw`
. Penerima terbaik memilih titik terdekat. Ia tetap salah kalau derau mendorong titik yang diterima terlalu jauh. Untuk merancang sebuah sistem kita perlu tahu seberapa sering itu terjadi, misalnya sekali dalam seratus ribu bit. ¦ The best receiver picks the nearest point. It is still wrong when the noise pushes the received point too far. To design a system we need to know how often that happens, for example once in a hundred thousand bits.
. Mulailah dengan dua titik berjarak $d$. Batas keputusannya ada di tengah, jadi derau harus melewati setengah jarak itu, dan hanya ke satu arah. ¦ Start with two points a distance $d$ apart. The decision boundary lies halfway, so the noise must cross half that distance, and in one direction only.
{! Peluang $\mathbf s_1$ dikira $\mathbf s_2$ adalah $Q\left(\frac{d}{\sqrt{2N_0}}\right)$, berapa pun dimensinya. ¦ The chance that $\mathbf s_1$ is taken for $\mathbf s_2$ is $Q\left(\frac{d}{\sqrt{2N_0}}\right)$, in any number of dimensions.
. **Asumsi:** ada dua titik yang sama mungkin, dan deraunya putih dan Gauss. ¦ **Assumptions:** there are two equally likely points, and the noise is white and Gaussian.
. **Bukti.** $\mathbf r$ lebih dekat ke $\mathbf s_2$ tepat kalau komponen $\mathbf Z$ ke arah $\mathbf s_2 - \mathbf s_1$ lebih besar dari $\frac d2$. Komponen itu Gauss dengan [variansi $\frac{N_0}2$](#/signals/lessons/kd-derau), jadi peluangnya $Q\left(\frac{d/2}{\sqrt{N_0/2}}\right)$. $\blacksquare$ ¦ **Proof.** $\mathbf r$ is nearer to $\mathbf s_2$ exactly when the component of $\mathbf Z$ along $\mathbf s_2 - \mathbf s_1$ exceeds $\frac d2$. That component is Gaussian with [variance $\frac{N_0}2$](#/signals/lessons/kd-derau), so its probability is $Q\left(\frac{d/2}{\sqrt{N_0/2}}\right)$. $\blacksquare$
. **Artinya.** Bentuk gelombang dan dimensinya tidak berperan. Hanya $\frac{d^2}{N_0}$ yang menentukan. ¦ **What it means.** The shape of the waveforms and the dimension play no part. Only $\frac{d^2}{N_0}$ decides.
. **Batas berlakunya:** penerimanya harus tahu fase dan saat pembacaan yang tepat. ¦ **Where it stops:** the receiver must know the right phase and reading time.
}
: Energi per bit $E_b$ ¦ Energy per bit $E_b$ :: Energi sinyal rata-rata dibagi banyaknya bit yang dibawanya. Perbandingan $\frac{E_b}{N_0}$, biasanya dalam dB, dipakai untuk membandingkan sistem secara adil. ¦ The mean signal energy divided by the number of bits it carries. The ratio $\frac{E_b}{N_0}$, usually in dB, is used to compare systems fairly.
: BPSK dan QPSK ¦ BPSK and QPSK :: BPSK memakai dua titik $\pm\sqrt{E_b}$ pada satu sumbu. QPSK memakai empat titik, satu di setiap kuadran bidang I/Q. ¦ BPSK uses two points $\pm\sqrt{E_b}$ on one axis. QPSK uses four points, one in each quadrant of the I/Q plane.
. Untuk BPSK $d = 2\sqrt{E_b}$, dan peluang galatnya $Q\left(\sqrt{\frac{2E_b}{N_0}}\right)$. Untuk dua sinyal ortogonal $d = \sqrt{2E_b}$, dan peluang galatnya $Q\left(\sqrt{\frac{E_b}{N_0}}\right)$. Sinyal ortogonal butuh daya dua kali lipat, yaitu 3 dB lebih banyak. ¦ For BPSK $d = 2\sqrt{E_b}$, and the error probability is $Q\left(\sqrt{\frac{2E_b}{N_0}}\right)$. For two orthogonal signals $d = \sqrt{2E_b}$, and the error probability is $Q\left(\sqrt{\frac{E_b}{N_0}}\right)$. Orthogonal signals need twice the power, which is 3 dB more.
# Banyak titik ¦ Many points
. Dengan lebih dari dua titik daerah galatnya rumit bentuknya. Kita membatasinya dari atas. Tulis $d_{ij}$ untuk jarak titik $i$ dan $j$, $d_{min}$ untuk yang terkecil, dan $\bar N_{min}$ untuk rata-rata banyaknya tetangga pada jarak terkecil itu. ¦ With more than two points the error region has a complicated shape. We bound it from above. Write $d_{ij}$ for the distance of points $i$ and $j$, $d_{min}$ for the smallest one, and $\bar N_{min}$ for the mean number of neighbours at that smallest distance.
{! (Batas gabungan) Untuk $M$ titik, $P(\text{salah}\,|\,i) \le \sum_{j\ne i}Q\left(\frac{d_{ij}}{\sqrt{2N_0}}\right)$, dan untuk derau kecil hanya tetangga terdekat yang berarti: $P \approx \bar N_{min}\,Q\left(\frac{d_{min}}{\sqrt{2N_0}}\right)$. ¦ (The union bound) For $M$ points, $P(\text{error}\,|\,i) \le \sum_{j\ne i}Q\left(\frac{d_{ij}}{\sqrt{2N_0}}\right)$, and for small noise only the nearest neighbours count: $P \approx \bar N_{min}\,Q\left(\frac{d_{min}}{\sqrt{2N_0}}\right)$.
. **Asumsi:** pesannya sama mungkin, dan penerima memilih titik terdekat. ¦ **Assumptions:** the messages are equally likely, and the receiver picks the nearest point.
. **Langkah 1: batasnya.** Salah berarti $\mathbf r$ lebih dekat ke setidaknya satu titik $j$ yang lain. Peluang gabungan beberapa kejadian paling besar jumlah peluangnya masing-masing. ¦ **Step 1: the bound.** An error means that $\mathbf r$ is nearer to at least one other point $j$. The probability of a union of events is at most the sum of their probabilities.
. **Langkah 2: derau kecil.** Untuk $a > 1$ berlaku $\frac{Q(ax)}{Q(x)} \to 0$ saat $x \to \infty$, jadi suku dengan jarak yang lebih besar lenyap dibanding yang terkecil. $\blacksquare$ ¦ **Step 2: small noise.** For $a > 1$ we have $\frac{Q(ax)}{Q(x)} \to 0$ as $x \to \infty$, so the terms with larger distances vanish compared with the smallest. $\blacksquare$
. **Artinya.** Untuk membandingkan dua konstelasi cukup bandingkan jarak terkecilnya pada energi yang sama. ¦ **What it means.** To compare two constellations it is enough to compare their smallest distances at equal energy.
. **Batas berlakunya:** pada SNR yang rendah batas itu bisa melewati 1, dan lalu ia tidak mengatakan apa-apa. ¦ **Where it stops:** at low SNR the bound can exceed 1, and then it says nothing.
}
# Konstelasi dibandingkan ¦ Constellations compared
{= Berapa $\frac{E_b}{N_0}$ yang dibutuhkan BPSK untuk peluang galat bit $10^{-5}$? Bagaimana dengan QPSK? ¦ Which $\frac{E_b}{N_0}$ does BPSK need for a bit error probability of $10^{-5}$? What about QPSK?
. **BPSK.** $Q(x) = 10^{-5}$ di $x = 4.265$. Dari $x^2 = \frac{2E_b}{N_0}$ didapat $\frac{E_b}{N_0} = \frac{x^2}{2} = 9.09$, yaitu **9.6 dB**. ¦ **BPSK.** $Q(x) = 10^{-5}$ at $x = 4.265$. From $x^2 = \frac{2E_b}{N_0}$ we get $\frac{E_b}{N_0} = \frac{x^2}{2} = 9.09$, which is **9.6 dB**.
. **QPSK.** Ia terdiri dari dua BPSK, di I dan di Q, dengan derau yang saling bebas. Peluang galat bitnya **sama**, tetapi lajunya dua kali di pita yang sama. ¦ **QPSK.** It consists of two BPSKs, on I and on Q, with independent noise. Its bit error probability is **the same**, but its rate is twice as high in the same band.
}
{= Berapa dB lebih banyak energi per bit yang dibutuhkan 16-QAM dibanding QPSK? ¦ How many dB more energy per bit does 16-QAM need than QPSK?
. **16-QAM.** Dari [energi QAM](#/signals/lessons/kd-nyquist) $E_s = \frac{15d^2}{6}$ dan $E_b = \frac{E_s}4$ didapat $d^2 = 1.6E_b$. ¦ **16-QAM.** From the [energy of QAM](#/signals/lessons/kd-nyquist) $E_s = \frac{15d^2}{6}$ and $E_b = \frac{E_s}4$ we get $d^2 = 1.6E_b$.
. **Bandingkan.** QPSK punya $d^2 = 4E_b$. Selisihnya $10\log_{10}\frac{4}{1.6} = 10\log_{10}2.5 = $ **4.0 dB**, untuk laju per hertz dua kali lipat. ¦ **Compare.** QPSK has $d^2 = 4E_b$. The difference is $10\log_{10}\frac{4}{1.6} = 10\log_{10}2.5 = $ **4.0 dB**, for twice the rate per hertz.
. **64-QAM.** Di sini $d^2 = \frac{6\cdot6}{63}E_b$, dan harganya 8.5 dB. ¦ **64-QAM.** Here $d^2 = \frac{6\cdot6}{63}E_b$, and the price is 8.5 dB.
}
: Kode Gray ¦ Gray code :: Cara memasangkan kelompok bit dengan titik sehingga titik-titik yang bertetangga hanya berbeda satu bit. ¦ A way of assigning groups of bits to points so that neighbouring points differ in a single bit.
. Dengan kode Gray galat yang paling sering, yaitu menuju tetangga terdekat, hanya merusak satu bit. Satu galat simbol jadi kira-kira satu galat bit. ¦ With a Gray code the most common error, towards the nearest neighbour, damages only one bit. One symbol error is then about one bit error.
& kd-ber Galat bit terhadap $E_b/N_0$ untuk QAM. Geser jumlah bit per simbol dan bandingkan dengan BPSK. ¦ Bit error rate against $E_b/N_0$ for QAM. Move the bits per symbol and compare with BPSK.
# Ringkasan ¦ Summary
| Sinyal ¦ Signals | $d_{min}^2$ | Peluang galat bit ¦ Bit error probability |
| BPSK, QPSK | $4E_b$ | $Q\left(\sqrt{2E_b/N_0}\right)$ |
| Dua sinyal ortogonal ¦ Two orthogonal signals | $2E_b$ | $Q\left(\sqrt{E_b/N_0}\right)$ |
| 16-QAM | $1.6E_b$ | 4.0 dB lebih mahal dari QPSK ¦ 4.0 dB dearer than QPSK |
| 64-QAM | $0.57E_b$ | 8.5 dB lebih mahal dari QPSK ¦ 8.5 dB dearer than QPSK |
# Tantangan ¦ Challenges
{ **Rumus tepat untuk QAM.** Buktikan bahwa peluang galat simbol $M$-QAM persegi tepat $1 - (1-p)^2$ dengan $p = 2\left(1-\frac{1}{\sqrt M}\right)Q\left(\sqrt{\frac{3E_s}{(M-1)N_0}}\right)$. ¦ **The exact formula for QAM.** Prove that the symbol error probability of square $M$-QAM is exactly $1 - (1-p)^2$ with $p = 2\left(1-\frac{1}{\sqrt M}\right)Q\left(\sqrt{\frac{3E_s}{(M-1)N_0}}\right)$.
. **Langkah 1: satu sumbu.** Setiap sumbu adalah PAM dengan $\sqrt M$ tingkat. Titik dalam bisa salah ke dua sisi, dan dua titik ujung hanya ke satu sisi. Rata-ratanya $\frac{2(\sqrt M-1)}{\sqrt M}Q\left(\frac{d}{\sqrt{2N_0}}\right)$, dan $d^2 = \frac{6E_s}{M-1}$. ¦ **Step 1: one axis.** Each axis is PAM with $\sqrt M$ levels. An inner point can err to two sides, and the two end points to one side only. The mean is $\frac{2(\sqrt M-1)}{\sqrt M}Q\left(\frac{d}{\sqrt{2N_0}}\right)$, and $d^2 = \frac{6E_s}{M-1}$.
. **Langkah 2: dua sumbu.** Derau di I dan Q saling bebas, dan simbolnya benar kalau kedua sumbunya benar, dengan peluang $(1-p)^2$. $\blacksquare$ ¦ **Step 2: two axes.** The noise on I and Q is independent, and the symbol is right when both axes are right, with probability $(1-p)^2$. $\blacksquare$
}
{ **Dibayar dengan pita.** Ambil $M = 2^k$ sinyal ortogonal berenergi $E = kE_b$. Buktikan dengan batas gabungan dan $Q(x) \le \frac12e^{-x^2/2}$ bahwa galatnya menuju 0 saat $k \to \infty$, asal $\frac{E_b}{N_0} > 2\ln2$ (1.4 dB). ¦ **Paid for with bandwidth.** Take $M = 2^k$ orthogonal signals of energy $E = kE_b$. Prove with the union bound and $Q(x) \le \frac12e^{-x^2/2}$ that the error goes to 0 as $k \to \infty$, provided $\frac{E_b}{N_0} > 2\ln2$ (1.4 dB).
. **Bukti.** Ada kurang dari $2^k$ titik lain, semuanya berjarak $\sqrt{2E}$. Maka $P < 2^kQ\left(\sqrt{\frac{kE_b}{N_0}}\right) \le \frac12e^{-k\left(\frac{E_b}{2N_0} - \ln2\right)}$. $\blacksquare$ ¦ **Proof.** There are fewer than $2^k$ other points, all at distance $\sqrt{2E}$. Hence $P < 2^kQ\left(\sqrt{\frac{kE_b}{N_0}}\right) \le \frac12e^{-k\left(\frac{E_b}{2N_0} - \ln2\right)}$. $\blacksquare$
. **Catatan.** Batas yang sebenarnya $\ln2$, yaitu $-1.59$ dB, tepat batas [Shannon](#/signals/lessons/kd-kapasitas) untuk pita tak hingga. Batas gabungan kehilangan 3 dB karena menghitung galat yang sama berkali-kali. ¦ **A remark.** The true limit is $\ln2$, which is $-1.59$ dB, exactly [Shannon’s](#/signals/lessons/kd-kapasitas) limit for infinite bandwidth. The union bound loses 3 dB because it counts the same errors many times.
}
{ **DBPSK.** BPSK diferensial membandingkan fase dua simbol berurutan. Pandang sepasang simbol sebagai satu sinyal: "sama" $(1,1)$ dan "beda" $(1,-1)$. Keduanya ortogonal dengan energi $2E_b$ dan fase yang tidak diketahui. Buktikan bahwa galatnya $\frac12e^{-E_b/N_0}$. ¦ **DBPSK.** Differential BPSK compares the phases of two successive symbols. See a pair of symbols as one signal: "same" $(1,1)$ and "different" $(1,-1)$. They are orthogonal, with energy $2E_b$ and an unknown phase. Prove that the error probability is $\frac12e^{-E_b/N_0}$.
. **Langkah 1.** Penerima memilih proyeksi yang lebih besar besarnya. Proyeksi yang salah hanya berisi derau, jadi $P(R_2 > r) = e^{-r^2/N_0}$. ¦ **Step 1.** The receiver picks the projection of greater magnitude. The wrong projection holds noise only, so $P(R_2 > r) = e^{-r^2/N_0}$.
. **Langkah 2.** Rata-ratakan atas proyeksi yang benar, sebuah Gauss kompleks yang berpusat di $\sqrt E$ dengan $E = 2E_b$: ¦ **Step 2.** Average over the right projection, a complex Gaussian centred at $\sqrt E$ with $E = 2E_b$:
= \int\frac{1}{\pi N_0}e^{-|z-\sqrt E|^2/N_0}e^{-|z|^2/N_0}d^2z = e^{-E/2N_0}\int\frac{1}{\pi N_0}e^{-2|z-\sqrt E/2|^2/N_0}d^2z = \tfrac12e^{-E/2N_0} \qquad\blacksquare
. **Artinya.** Untuk $10^{-5}$ dibutuhkan 10.3 dB. Itu hanya 0.7 dB lebih mahal dari BPSK, dan penerimanya tidak perlu mengejar fase. ¦ **What it means.** For $10^{-5}$ it needs 10.3 dB. That is only 0.7 dB more than BPSK, and the receiver need not track the phase.
}
? Jarak dua titik sinyal digandakan. Apa yang terjadi pada argumen $Q$? ¦ The distance of two signal points is doubled. What happens to the argument of $Q$?
+ Ia menjadi dua kali ¦ It doubles
- Ia menjadi empat kali ¦ It becomes four times as large
- Ia menjadi $\sqrt2$ kali ¦ It becomes $\sqrt2$ times as large
- Ia tetap ¦ It stays the same
^ Galatnya berubah jauh lebih banyak, misalnya dari $Q(2) = 2\%$ menjadi $Q(4) = 3\cdot10^{-5}$. ¦ The error changes far more, for example from $Q(2) = 2\%$ to $Q(4) = 3\cdot10^{-5}$.
? Bagaimana QPSK dibanding BPSK pada $\frac{E_b}{N_0}$ yang sama? ¦ How does QPSK compare with BPSK at the same $\frac{E_b}{N_0}$?
+ Galat bitnya sama, dan efisiensi pitanya dua kali ¦ Its bit errors are the same, and its bandwidth efficiency is doubled
- Ia 3 dB lebih buruk ¦ It is 3 dB worse
- Ia 3 dB lebih baik ¦ It is 3 dB better
- Galatnya dua kali lebih banyak ¦ It makes twice as many errors
^ I dan Q ortogonal, jadi keduanya tidak saling mengganggu. ¦ I and Q are orthogonal, so they do not disturb each other.
? Sinyal on-off (0 atau $A$) dibandingkan dengan $\pm$ pada energi rata-rata yang sama. Bagaimana hasilnya? ¦ On-off signals (0 or $A$) are compared with $\pm$ at the same mean energy. What is the outcome?
+ On-off 3 dB lebih buruk ¦ On-off is 3 dB worse
- Keduanya sama ¦ They are the same
- On-off 6 dB lebih buruk ¦ On-off is 6 dB worse
- On-off 3 dB lebih baik ¦ On-off is 3 dB better
^ $d^2 = 2E_b$ dibanding $4E_b$. ¦ $d^2 = 2E_b$ against $4E_b$.
? Berapa $\bar N_{min}$ untuk 16-QAM? ¦ What is $\bar N_{min}$ for 16-QAM?
+ 3
- 4
- 2
- 15
^ $\frac{4\cdot4 + 8\cdot3 + 4\cdot2}{16}$.
? Mengapa kode Gray berguna? ¦ Why is a Gray code useful?
+ Galat simbol yang paling sering hanya merusak satu bit ¦ The most common symbol error damages only one bit
- Ia menaikkan jarak antar titik ¦ It increases the distance between points
- Ia mengurangi deraunya ¦ It lowers the noise
- Ia mengoreksi galat ¦ It corrects errors
^ Jaraknya tidak berubah, hanya penamaan titiknya. ¦ The distances do not change, only the naming of the points.
? Bagaimana batas gabungan untuk $M = 1024$ sinyal ortogonal pada SNR yang rendah? ¦ What about the union bound for $M = 1024$ orthogonal signals at low SNR?
+ Ia bisa lebih dari 1, jadi tidak berguna ¦ It can exceed 1, so it is useless
- Ia selalu tepat ¦ It is always exact
- Ia selalu terlalu kecil ¦ It is always too small
- Ia selalu nol ¦ It is always zero
^ Batasnya $1023\,Q$, dan $Q$ mendekati $\frac12$ pada SNR yang sangat rendah. ¦ The bound is $1023\,Q$, and $Q$ approaches $\frac12$ at very low SNR.
`),

lesson('kd-kapasitas', 'kd-deteksi', 'Kapasitas kanal ¦ Channel capacity', 'Bab ini menjelaskan batas laju setiap kanal: di bawah batas itu galatnya bisa dibuat sekecil apa pun, dan di atasnya tidak ada kode yang menolong. ¦ This chapter explains the rate limit of every channel: below it errors can be made as rare as we like, and above it no code helps.', String.raw`
. Sampai tahun 1948 orang mengira bahwa galat hanya bisa dikurangi dengan mengirim lebih lambat, sampai lajunya nol. Claude Shannon membuktikan bahwa itu salah. Setiap kanal punya satu bilangan, kapasitasnya, dan di bawah bilangan itu laju tidak perlu dikorbankan lagi untuk membuat galatnya lebih kecil. ¦ Until 1948 people thought that errors could be made rarer only by sending more slowly, until the rate was zero. Claude Shannon proved this wrong. Every channel has one number, its capacity, and below that number no more rate need be sacrificed to make errors rarer.
. Kita butuh ukuran yang mengatakan berapa bit yang diceritakan keluaran $Y$ tentang masukan $X$. Ingat [entropi](#/signals/lessons/kd-awalan) $H(X)$, yaitu banyaknya bit ketidakpastian tentang $X$. Setelah $Y$ dilihat masih ada ketidakpastian $H(X|Y)$. ¦ We need a measure of how many bits the output $Y$ tells about the input $X$. Recall the [entropy](#/signals/lessons/kd-awalan) $H(X)$, the number of bits of uncertainty about $X$. Once $Y$ has been seen, an uncertainty $H(X|Y)$ is left.
: Informasi timbal balik ¦ Mutual information :: Entropi yang hilang setelah $Y$ dilihat, $I(X;Y) = H(X) - H(X|Y)$. Ia sama dengan $H(Y) - H(Y|X)$. ¦ The entropy that disappears once $Y$ is seen, $I(X;Y) = H(X) - H(X|Y)$. It equals $H(Y) - H(Y|X)$.
: Kapasitas $C$ ¦ Capacity $C$ :: Informasi timbal balik terbesar yang bisa dicapai dengan memilih sebaran masukannya. ¦ The greatest mutual information that can be reached by choosing the distribution of the input.
= I(X;Y) = H(X) - H(X|Y) = H(Y) - H(Y|X), \qquad C = \max_{P(x)}I(X;Y)
: BSC ¦ BSC :: Kanal biner simetris: setiap bit terbalik dengan peluang $p$, bebas dari bit yang lain. ¦ The binary symmetric channel: every bit is flipped with probability $p$, independently of the others.
. Untuk BSC $H(Y|X) = h(p)$, dengan $h(p) = -p\log_2p - (1-p)\log_2(1-p)$ entropi sebuah koin berat sebelah, dan $H(Y) \le 1$. Jadi $C = 1 - h(p)$, dan nilai itu dicapai kalau 0 dan 1 dikirim sama sering. ¦ For the BSC $H(Y|X) = h(p)$, with $h(p) = -p\log_2p - (1-p)\log_2(1-p)$ the entropy of a biased coin, and $H(Y) \le 1$. So $C = 1 - h(p)$, and that value is reached when 0 and 1 are sent equally often.
# Teorema Shannon ¦ Shannon’s theorem
. Untuk melawan galat kita memakai sebuah **kode**: dari $2^n$ deretan sepanjang $n$ bit kita hanya memakai $2^{nR}$, yaitu kata-kata kodenya. Bilangan $R$ adalah **lajunya**, dalam bit pesan per bit yang dikirim. ¦ To fight errors we use a **code**: of the $2^n$ sequences of length $n$ bits we use only $2^{nR}$, the codewords. The number $R$ is its **rate**, in message bits per bit sent.
{! Untuk BSC dan laju $R < 1 - h(p)$ ada kode sepanjang $n$ dengan $2^{nR}$ kata yang peluang galatnya menuju 0 saat $n \to \infty$. ¦ For the BSC and a rate $R < 1 - h(p)$ there are codes of length $n$ with $2^{nR}$ words whose error probability goes to 0 as $n \to \infty$.
. **Asumsi:** $p < \frac12$, galatnya saling bebas, dan $n$ boleh besar. ¦ **Assumptions:** $p < \frac12$, the errors are independent, and $n$ may be large.
. **Langkah 1: pilih kodenya secara acak.** Tentukan setiap bit setiap kata kode dengan melempar koin. Penerima mencari kata kode yang berbeda dari $\mathbf y$ di paling banyak $n(p+\epsilon)$ tempat, dengan $\epsilon$ bilangan positif yang kecil. ¦ **Step 1: choose the code at random.** Decide every bit of every codeword by tossing a coin. The receiver looks for a codeword that differs from $\mathbf y$ in at most $n(p+\epsilon)$ places, with $\epsilon$ a small positive number.
. **Langkah 2: kata yang benar terlalu jauh.** Banyaknya galat kira-kira $np$. Menurut [hukum bilangan besar](#/math/lessons/pr-besar) peluang bahwa ia melewati $n(p+\epsilon)$ menuju 0. ¦ **Step 2: the right word is too far.** The number of errors is about $np$. By the [law of large numbers](#/math/lessons/pr-besar) the probability that it exceeds $n(p+\epsilon)$ goes to 0.
. **Langkah 3: kata lain kebetulan dekat.** Setiap kata yang lain bersebaran rata atas $2^n$ titik, dan bola di sekitar $\mathbf y$ berisi paling banyak $(n+1)2^{nh(p+\epsilon)}$ titik. Peluang $P_2$ bahwa salah satunya jatuh di dalam bola memenuhi ¦ **Step 3: another word happens to be near.** Every other word is uniformly random over $2^n$ points, and the ball around $\mathbf y$ holds at most $(n+1)2^{nh(p+\epsilon)}$ points. The probability $P_2$ that one of them falls into the ball satisfies
= P_2 \le 2^{nR}\cdot(n+1)2^{nh(p+\epsilon)-n} = (n+1)2^{-n(1-h(p+\epsilon)-R)} \to 0
. asalkan $\epsilon$ cukup kecil. ¦ provided $\epsilon$ is small enough.
. **Langkah 4: ada kode yang baik.** Rata-rata galat atas semua kode acak menuju 0, jadi setidaknya satu kode sebaik rata-rata itu. $\blacksquare$ ¦ **Step 4: a good code exists.** The mean error over all random codes goes to 0, so at least one code is as good as that mean. $\blacksquare$
. **Artinya.** Galat yang jarang tidak menuntut laju yang mendekati nol. Yang dituntut adalah blok yang panjang. ¦ **What it means.** Rare errors do not demand a rate close to zero. What they demand is long blocks.
. **Batas berlakunya:** buktinya tidak menunjukkan kodenya, dan mencari satu per satu di antara $2^{nR}$ kata mustahil. Baru 45 tahun kemudian kode turbo dan LDPC mendekati batas ini dengan penerima yang bisa dibuat. ¦ **Where it stops:** the proof does not show the code, and searching $2^{nR}$ words one by one is impossible. Only 45 years later did turbo and LDPC codes come close to this limit with receivers that can be built.
}
. Kanal radio menerima bilangan real, bukan bit. Untuk kanal seperti itu yang membatasi adalah daya $P$ dan pita $W$. ¦ A radio channel accepts real numbers, not bits. For such a channel the limits are the power $P$ and the bandwidth $W$.
{! Kanal Gauss dengan daya $P$, pita $W$, dan derau $N_0$ punya kapasitas $C = W\log_2\left(1 + \frac{P}{N_0W}\right)$ bit per detik. ¦ A Gaussian channel with power $P$, bandwidth $W$ and noise $N_0$ has the capacity $C = W\log_2\left(1 + \frac{P}{N_0W}\right)$ bits per second.
. **Asumsi:** derau putih Gauss, daya rata-rata yang terbatas, dan [$2W$ dimensi per detik](#/signals/lessons/kd-ruang). ¦ **Assumptions:** white Gaussian noise, a limited mean power, and [$2W$ dimensions per second](#/signals/lessons/kd-ruang).
. **Langkah 1: satu dimensi.** Untuk variabel kontinu entropinya $h(f) = -\int f\log_2f$, dengan $f$ rapat peluangnya, dan $I = h(Y) - h(Z)$. Kita perlu membuat $h(Y)$ sebesar mungkin. ¦ **Step 1: one dimension.** For a continuous variable the entropy is $h(f) = -\int f\log_2f$, with $f$ its probability density, and $I = h(Y) - h(Z)$. We need to make $h(Y)$ as large as possible.
. **Langkah 2: Gauss punya entropi terbesar** di antara semua sebaran bervariansi $s$. Misalkan $g$ rapat Gauss itu. Maka $0 \le \int f\log_2\frac fg = -h(f) + \int f\log_2\frac1g$. Fungsi $\log\frac1g$ kuadratik, jadi rata-ratanya sama untuk $f$ dan untuk $g$, dan nilainya $h(g)$. Jadi $h(f) \le h(g) = \frac12\log_2(2\pi es)$. ¦ **Step 2: the Gaussian has the largest entropy** among all distributions of variance $s$. Let $g$ be that Gaussian density. Then $0 \le \int f\log_2\frac fg = -h(f) + \int f\log_2\frac1g$. The function $\log\frac1g$ is quadratic, so its mean is the same under $f$ and under $g$, and its value is $h(g)$. So $h(f) \le h(g) = \frac12\log_2(2\pi es)$.
. **Langkah 3: masukkan variansinya.** Per dimensi energi sinyalnya $\frac{P}{2W}$ dan energi deraunya $\frac{N_0}2$: ¦ **Step 3: insert the variances.** Per dimension the signal energy is $\frac{P}{2W}$ and the noise energy $\frac{N_0}2$:
= I \le \tfrac12\log_2\left[2\pi e\left(\tfrac{P}{2W}+\tfrac{N_0}2\right)\right] - \tfrac12\log_2\left[2\pi e\tfrac{N_0}2\right] = \tfrac12\log_2\left(1 + \tfrac{P}{N_0W}\right)
. Masukan yang Gauss mencapai batas itu. Kalikan dengan $2W$ dimensi per detik. $\blacksquare$ ¦ A Gaussian input reaches that bound. Multiply by $2W$ dimensions per second. $\blacksquare$
. **Artinya.** Pita masuk secara linear, dan daya hanya secara logaritmik. Menggandakan daya pada SNR yang tinggi hanya menambah satu bit per simbol kompleks. ¦ **What it means.** Bandwidth enters linearly, and power only logarithmically. Doubling the power at high SNR adds just one bit per complex symbol.
. **Batas berlakunya:** kapasitas dicapai dengan blok yang panjang, jadi dengan tundaan. Blok pendek (100 bit) kehilangan 1 sampai 3 dB. ¦ **Where it stops:** capacity is reached with long blocks, and so with delay. Short blocks (100 bits) lose 1 to 3 dB.
}
{= Sebuah saluran telepon punya pita 3.1 kHz dan SNR 35 dB. Berapa kapasitasnya? ¦ A telephone line has a bandwidth of 3.1 kHz and an SNR of 35 dB. What is its capacity?
. **Hitung.** 35 dB adalah perbandingan 3162. Jadi $C = 3100\log_2(1 + 3162) = 36$ kbit/s. ¦ **Compute.** 35 dB is a ratio of 3162. So $C = 3100\log_2(1 + 3162) = 36$ kbit/s.
. **Artinya.** Modem telepon terakhir untuk saluran seperti ini (V.34) mencapai 33.6 kbit/s, sangat dekat dengan batasnya. ¦ **What it means.** The last telephone modems for such a line (V.34) reached 33.6 kbit/s, very close to the limit.
}
# Pita atau daya ¦ Bandwidth or power
. Berapa energi per bit yang paling sedikit dibutuhkan? Tulis $\eta = \frac CW$ untuk **efisiensi spektral**, dalam bit per detik per hertz, dan pakai $P = E_bC$. Rumus Shannon menjadi $\frac{E_b}{N_0} = \frac{2^\eta-1}{\eta}$. ¦ What is the least energy per bit that is needed? Write $\eta = \frac CW$ for the **spectral efficiency**, in bits per second per hertz, and use $P = E_bC$. Shannon’s formula becomes $\frac{E_b}{N_0} = \frac{2^\eta-1}{\eta}$.
. Kalau pitanya sangat lebar, $\eta \to 0$, dan nilai itu menuju $\ln2 = 0.693$, yaitu $-1.59$ dB. **Di bawah nilai itu tidak ada komunikasi yang andal**, sebanyak apa pun pitanya. ¦ If the band is very wide, $\eta \to 0$, and that value tends to $\ln2 = 0.693$, which is $-1.59$ dB. **Below it no reliable communication exists**, however much bandwidth there is.
{= QPSK tanpa kode butuh 9.6 dB untuk peluang galat $10^{-5}$ pada $\eta = 2$. Berapa jauh itu dari batas Shannon? ¦ Uncoded QPSK needs 9.6 dB for an error probability of $10^{-5}$ at $\eta = 2$. How far is that from Shannon’s limit?
. **Hitung.** Batasnya $\frac{2^2-1}{2} = 1.5$, yaitu 1.76 dB. Jaraknya **7.8 dB**. ¦ **Compute.** The limit is $\frac{2^2-1}{2} = 1.5$, which is 1.76 dB. The gap is **7.8 dB**.
. **Artinya.** Dengan kode yang baik daya pemancarnya bisa enam kali lebih kecil. Bab-bab berikutnya membuat kode seperti itu. ¦ **What it means.** With a good code the transmit power can be six times smaller. The next chapters build such codes.
}
& kd-shannon Batas Shannon di bidang $E_b/N_0$ dan bit/s/Hz, dengan QAM tanpa kode di galat yang dipilih. Geser galatnya. ¦ Shannon's limit in the plane of $E_b/N_0$ and bit/s/Hz, with uncoded QAM at a chosen error rate. Move the error rate.
# Ringkasan ¦ Summary
| Kanal ¦ Channel | Kapasitas ¦ Capacity |
| BSC dengan peluang terbalik $p$ ¦ BSC with flip probability $p$ | $1 - h(p)$ |
| Kanal penghapus dengan peluang hilang $\epsilon$ ¦ Erasure channel with loss probability $\epsilon$ | $1 - \epsilon$ |
| Kanal Gauss ¦ Gaussian channel | $W\log_2\left(1 + \frac{P}{N_0W}\right)$ |
| Energi terkecil per bit ¦ Least energy per bit | $\frac{E_b}{N_0} = \ln2$ ($-1.59$ dB) |
# Tantangan ¦ Challenges
{ **Menuang air.** Dua kanal Gauss yang sejajar punya energi derau 1 dan 3, dan daya totalnya 4. Buktikan bahwa pembagian terbaik $P_i = \max(0, \nu - N_i)$, dengan $\nu$ satu tetapan untuk semua kanal. Bandingkan kapasitasnya dengan pembagian yang rata. ¦ **Pouring water.** Two parallel Gaussian channels have noise energies 1 and 3, and the total power is 4. Prove that the best split is $P_i = \max(0, \nu - N_i)$, with $\nu$ one constant for all channels. Compare its capacity with an equal split.
. **Bukti.** Kita memaksimalkan $\sum\frac12\log(N_i + P_i)$ dengan $\sum P_i$ tetap. Turunannya $\frac{1}{2(N_i+P_i)}$ harus sama di semua kanal yang dipakai. Fungsinya cekung, jadi titik itu maksimumnya. $\blacksquare$ ¦ **Proof.** We maximise $\sum\frac12\log(N_i + P_i)$ with $\sum P_i$ fixed. The derivative $\frac{1}{2(N_i+P_i)}$ must be equal on all channels in use. The function is concave, so that point is the maximum. $\blacksquare$
. **Angkanya.** $\nu = 4$, jadi dayanya 3 dan 1, dan $C = \frac12\log_24 + \frac12\log_2\frac43 = 1.208$ bit. Pembagian rata memberi 1.161 bit. Kanal yang lebih baik mendapat daya yang lebih banyak. ¦ **The numbers.** $\nu = 4$, so the powers are 3 and 1, and $C = \frac12\log_24 + \frac12\log_2\frac43 = 1.208$ bits. An equal split gives 1.161 bits. The better channel gets more power.
}
{ **Kanal penghapus.** Setiap bit hilang dengan peluang $\epsilon$, dan penerima **tahu** bit mana yang hilang. Buktikan $C = 1 - \epsilon$. Tunjukkan juga bahwa dengan umpan balik aturan "kirim ulang yang hilang" sudah mencapainya. ¦ **The erasure channel.** Every bit is lost with probability $\epsilon$, and the receiver **knows** which bits are lost. Prove that $C = 1 - \epsilon$. Show also that with feedback the rule "resend what is lost" already achieves it.
. **Kapasitasnya.** Kalau bitnya sampai, tidak ada ketidakpastian yang tersisa, dan kalau hilang semuanya tersisa. Jadi $H(X|Y) = \epsilon H(X)$ dan $I = (1-\epsilon)H(X) \le 1 - \epsilon$. ¦ **The capacity.** If the bit arrives, no uncertainty is left, and if it is lost all of it is left. So $H(X|Y) = \epsilon H(X)$ and $I = (1-\epsilon)H(X) \le 1 - \epsilon$.
. **Kirim ulang.** Setiap bit butuh rata-rata $\frac{1}{1-\epsilon}$ pemakaian kanal, jadi lajunya $1 - \epsilon$. $\blacksquare$ Umpan balik ternyata tidak menaikkan kapasitas, hanya menyederhanakan kodenya. ¦ **Resending.** Every bit takes $\frac{1}{1-\epsilon}$ channel uses on average, so the rate is $1 - \epsilon$. $\blacksquare$ Feedback turns out not to raise the capacity, only to simplify the code.
}
{ **Arah sebaliknya.** Pakai ketaksamaan Fano $H(W|Y^n) \le 1 + P_enR$, dengan $W$ pesannya dan $P_e$ peluang galatnya, dan $I(X^n;Y^n) \le nC$, untuk membuktikan $P_e \ge 1 - \frac CR - \frac{1}{nR}$. Lalu simpulkan teorema pemisahan untuk sumber berentropi $H$ per pemakaian kanal. ¦ **The converse.** Use Fano’s inequality $H(W|Y^n) \le 1 + P_enR$, with $W$ the message and $P_e$ the error probability, and $I(X^n;Y^n) \le nC$, to prove $P_e \ge 1 - \frac CR - \frac{1}{nR}$. Then conclude the separation theorem for a source of entropy $H$ per channel use.
. **Bukti.** $nR = H(W) = H(W|Y^n) + I(W;Y^n) \le 1 + P_enR + nC$. Bagi dengan $nR$. $\blacksquare$ ¦ **Proof.** $nR = H(W) = H(W|Y^n) + I(W;Y^n) \le 1 + P_enR + nC$. Divide by $nR$. $\blacksquare$
. **Kalau $H < C$:** kompres sumbernya sampai sedikit di atas $H$, lalu kirim dengan kode berlaju di bawah $C$. Kedua pekerjaan itu boleh dirancang terpisah. ¦ **If $H < C$:** compress the source to just above $H$, then send it with a code of rate below $C$. The two jobs may be designed separately.
. **Kalau $H > C$:** ada kira-kira $2^{nH}$ barisan tipikal yang hampir sama mungkin. Itu pesan berlaju $H$, dan galatnya tidak bisa menuju 0, bahkan dengan skema gabungan. ¦ **If $H > C$:** there are about $2^{nH}$ nearly equally likely typical sequences. That is a message of rate $H$, and its error cannot go to 0, not even with a joint scheme.
}
? Berapa kapasitas BSC dengan $p = 0.11$? ¦ What is the capacity of a BSC with $p = 0.11$?
+ Setengah bit per pemakaian ¦ Half a bit per use
- 0.89 bit per pemakaian ¦ 0.89 bit per use
- 0.11 bit per pemakaian ¦ 0.11 bit per use
- 1 bit per pemakaian ¦ 1 bit per use
^ $h(0.11) = 0.4999$.
? Pitanya digandakan dengan daya yang sama, dan SNR awalnya sangat tinggi. Apa yang terjadi pada $C$? ¦ The bandwidth is doubled at the same power, and the initial SNR is very high. What happens to $C$?
+ Ia hampir menjadi dua kali ¦ It nearly doubles
- Ia tetap ¦ It stays the same
- Ia naik 1 bit/s ¦ It rises by 1 bit/s
- Ia menjadi setengahnya ¦ It halves
^ SNR-nya menjadi setengah, jadi logaritmanya hanya turun 1. ¦ The SNR is halved, so the logarithm only drops by 1.
? SNR naik 3 dB dari nilai yang sudah tinggi. Berapa kenaikan $C$? ¦ The SNR rises by 3 dB from an already high value. By how much does $C$ rise?
+ Sebesar $W$ bit/s ¦ By $W$ bits/s
- Menjadi dua kali ¦ To twice the value
- Sebesar 3 bit/s ¦ By 3 bits/s
- $C$ tidak naik ¦ $C$ does not rise
^ Itu satu bit tambahan per simbol kompleks. ¦ That is one more bit per complex symbol.
? Apa arti $R > C$? ¦ What does $R > C$ mean?
+ Galatnya tidak bisa dibuat kecil dengan kode apa pun ¦ No code can make the error small
- Kodenya harus lebih panjang ¦ The code must be longer
- Komputernya harus lebih cepat ¦ The computer must be faster
- Peluang galatnya tepat 1 ¦ The error probability is exactly 1
^ Untuk $n$ besar $P_e \ge 1 - \frac CR$. ¦ For large $n$, $P_e \ge 1 - \frac CR$.
? Sebaran masukan mana yang mencapai kapasitas kanal Gauss? ¦ Which input distribution reaches the capacity of the Gaussian channel?
+ Sebaran Gauss ¦ A Gaussian distribution
- Hanya nilai $\pm1$ ¦ Only the values $\pm1$
- QAM persegi ¦ Square QAM
- Sebaran rata ¦ A uniform distribution
^ QAM dengan titik yang sama sering kehilangan sampai 1.53 dB, karena konstelasinya kubus dan bukan bola. ¦ QAM with equally frequent points loses up to 1.53 dB, because its constellation is a cube and not a ball.
? Mengapa buktinya memakai kode acak? ¦ Why does the proof use random codes?
+ Rata-ratanya mudah dihitung, dan pasti ada kode yang sebaik rata-rata itu ¦ Their mean is easy to compute, and some code is at least as good as that mean
- Kode acak yang terbaik dalam praktik ¦ Random codes are the best in practice
- Kode acak mudah diurai ¦ Random codes are easy to decode
- Kode acak mengacak deraunya ¦ Random codes randomise the noise
^ Cara membuktikan ini disebut metode probabilistik. ¦ This way of proving is called the probabilistic method.
`),
];
