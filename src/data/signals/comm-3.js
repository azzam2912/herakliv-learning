// Digital communication, part 3: white Gaussian noise, detection, error probability, capacity. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const COMM_DETECT = [
lesson('kd-derau', 'kd-deteksi', 'Derau Gauss putih ¦ White Gaussian noise', 'Derau yang sama kuat ke segala arah di ruang sinyal, jadi hanya jarak yang penting. ¦ Noise equally strong in every direction of signal space, so that only distance matters.', String.raw`
. Derau termal adalah jumlah miliaran tumbukan kecil. Menurut teorema limit pusat ia Gauss, dan [spektrumnya rata](#/circuits/lessons/derau) sampai terahertz. Modelnya: rapat daya dua sisi $\frac{N_0}2$ di semua frekuensi. ¦ Thermal noise is the sum of billions of small collisions. By the central limit theorem it is Gaussian, and its [spectrum is flat](#/circuits/lessons/derau) up to terahertz. The model: a two-sided power density $\frac{N_0}2$ at every frequency.
. Daya totalnya tak hingga, jadi derau putih sendiri bukan sinyal yang bisa dilihat. Yang bisa dilihat adalah **proyeksinya** $\langle Z,\phi\rangle$, dan itu berhingga. ¦ Its total power is infinite, so white noise itself is no signal you could see. What you can see is its **projection** $\langle Z,\phi\rangle$, and that is finite.
# Sama ke segala arah ¦ The same in every direction
{! Untuk fungsi ortonormal $\phi_1,\dots,\phi_n$, proyeksi $Z_k = \langle Z,\phi_k\rangle$ adalah variabel Gauss yang **saling bebas**, masing-masing bervariansi $\frac{N_0}2$. ¦ For orthonormal functions $\phi_1,\dots,\phi_n$ the projections $Z_k = \langle Z,\phi_k\rangle$ are **independent** Gaussian variables, each of variance $\frac{N_0}2$.
. **Asumsi:** $Z$ proses Gauss dengan rata-rata nol dan $E[Z(t)Z(s)] = \frac{N_0}2\delta(t-s)$. ¦ **Assumption:** $Z$ is a zero-mean Gaussian process with $E[Z(t)Z(s)] = \frac{N_0}2\delta(t-s)$.
= E[Z_jZ_k] = \iint\phi_j(t)\phi_k(s)\,\tfrac{N_0}2\delta(t-s)\,dt\,ds = \tfrac{N_0}2\langle\phi_j,\phi_k\rangle = \tfrac{N_0}2\delta_{jk}
. Fungsi linear dari proses Gauss tetap Gauss bersama. Kepadatan bersamanya bergantung hanya pada matriks kovariansi, dan yang diagonal terurai jadi hasil kali. Jadi nggak berkorelasi berarti bebas. $\blacksquare$ ¦ Linear functions of a Gaussian process are jointly Gaussian. The joint density depends only on the covariance matrix, and a diagonal one factors into a product. So uncorrelated means independent. $\blacksquare$
= f(\mathbf z) = \frac{1}{(\pi N_0)^{n/2}}e^{-\|\mathbf z\|^2/N_0}
. Kepadatannya hanya bergantung pada $\|\mathbf z\|$: putar basisnya semaumu, deraunya sama saja. ¦ The density depends only on $\|\mathbf z\|$: rotate the basis as you like, the noise stays the same.
. **Batas berlakunya:** "nggak berkorelasi berarti bebas" hanya berlaku untuk Gauss **bersama**. ¦ **Where it stops:** "uncorrelated means independent" holds only for **jointly** Gaussian variables.
}
{! (Yang di luar nggak relevan) Kalau semua sinyal ada di ruang $S$, penerima boleh membuang semua bagian $r(t)$ di luar $S$ tanpa rugi sedikit pun. ¦ (What lies outside is irrelevant) If all signals lie in a space $S$, the receiver may throw away every part of $r(t)$ outside $S$ and lose nothing at all.
. **Asumsi:** derau putih Gauss yang bebas dari sinyalnya. ¦ **Assumption:** white Gaussian noise, independent of the signal.
. Perluas basis $S$ dengan arah $\phi_{n+1}, \dots$ di luarnya. $r_{n+1} = Z_{n+1}, \dots$ bebas dari $Z_1,\dots,Z_n$ dan dari sinyalnya. Kepadatannya jadi faktor yang sama untuk semua pesan, dan aturan MAP mencoretnya. $\blacksquare$ ¦ Extend the basis of $S$ by outside directions $\phi_{n+1}, \dots$ $r_{n+1} = Z_{n+1}, \dots$ is independent of $Z_1,\dots,Z_n$ and of the signal. Its density is the same factor for every message, and the MAP rule cancels it. $\blacksquare$
. Dari tak hingga banyak nilai $r(t)$ kamu hanya perlu $n$ angka. ¦ Out of infinitely many values of $r(t)$ you need only $n$ numbers.
. **Batas berlakunya:** kalau deraunya berwarna atau ada pengganggu, bagian luar **membawa petunjuk** tentang derau di dalam. ¦ **Where it stops:** with coloured noise or an interferer, the outside **does** hold clues about the noise inside.
}
# Angka yang sungguhan ¦ Real numbers
{= Penerima 20 MHz dengan angka derau 6 dB di 300 K. Daya deraunya dalam dBm? ¦ A 20 MHz receiver with a 6 dB noise figure at 300 K. Its noise power in dBm?
. $kT = 4.14\cdot10^{-21}$ W/Hz, $-174$ dBm/Hz. $-174 + 73 + 6 = -95$ dBm. Ponsel bekerja dengan sinyal yang nggak jauh di atas itu: 0.3 pW. ¦ $kT = 4.14\cdot10^{-21}$ W/Hz, $-174$ dBm/Hz. $-174 + 73 + 6 = -95$ dBm. Phones work with signals not far above that: 0.3 pW.
}
{= $Q(x)$ adalah peluang Gauss baku melewati $x$. Batasi dari atas, dan bandingkan di $x = 4$. ¦ $Q(x)$ is the chance that a standard Gaussian exceeds $x$. Bound it from above, and compare at $x = 4$.
. $Q(x) < \frac{1}{x\sqrt{2\pi}}e^{-x^2/2}$, karena $\int_x^\infty e^{-u^2/2}du < \int_x^\infty\frac uxe^{-u^2/2}du$. Di 4: $3.35\cdot10^{-5}$, nilai sebenarnya $3.17\cdot10^{-5}$. ¦ $Q(x) < \frac{1}{x\sqrt{2\pi}}e^{-x^2/2}$, since $\int_x^\infty e^{-u^2/2}du < \int_x^\infty\frac uxe^{-u^2/2}du$. At 4: $3.35\cdot10^{-5}$, the true value being $3.17\cdot10^{-5}$.
}
& kd-ekor $Q(x)$, batas di atas, dan $\frac12e^{-x^2/2}$, dalam $\log_{10}$. Geser $x$ untuk membaca nilainya. ¦ $Q(x)$, the bound above and $\frac12e^{-x^2/2}$, in $\log_{10}$. Move $x$ to read the values.
# Tantangan ¦ Challenges
{ (Rayleigh) Dua proyeksi derau bebas bervariansi $\sigma^2$. Buktikan $P(R > r) = e^{-r^2/2\sigma^2}$ untuk $R = \sqrt{Z_1^2+Z_2^2}$, dan sebagai hadiah hitung $\int e^{-x^2/2}dx$. ¦ (Rayleigh) Two independent noise projections of variance $\sigma^2$. Prove that $P(R > r) = e^{-r^2/2\sigma^2}$ for $R = \sqrt{Z_1^2+Z_2^2}$, and as a bonus work out $\int e^{-x^2/2}dx$.
. Polar: $\int_r^\infty\frac{\rho}{\sigma^2}e^{-\rho^2/2\sigma^2}d\rho$. $\blacksquare$ Kuadrat integral satu dimensi adalah integral seluruh bidang, $2\pi\int_0^\infty\rho e^{-\rho^2/2}d\rho = 2\pi$, jadi $\sqrt{2\pi}$. ¦ Polar: $\int_r^\infty\frac{\rho}{\sigma^2}e^{-\rho^2/2\sigma^2}d\rho$. $\blacksquare$ The square of the one-dimensional integral is the integral over the plane, $2\pi\int_0^\infty\rho e^{-\rho^2/2}d\rho = 2\pi$, so $\sqrt{2\pi}$.
}
{ Buktikan $Q(x) \le \frac12e^{-x^2/2}$ untuk $x \ge 0$ dengan soal sebelumnya dan sebuah gambar kuadran. ¦ Prove $Q(x) \le \frac12e^{-x^2/2}$ for $x \ge 0$ with the previous problem and a picture of a quadrant.
. $\{Z_1 > x, Z_2 > x\}$ ada di dalam $\{R > \sqrt2x\}$ di kuadran pertama: $Q(x)^2 \le \frac14e^{-x^2}$. Ambil akarnya. $\blacksquare$ ¦ $\{Z_1 > x, Z_2 > x\}$ lies within $\{R > \sqrt2x\}$ in the first quadrant: $Q(x)^2 \le \frac14e^{-x^2}$. Take the root. $\blacksquare$
}
{ (Kulit bola) Di $n$ dimensi $\|\mathbf Z\|^2$ punya rata-rata $n\sigma^2$ dan simpangan baku $\sqrt{2n}\,\sigma^2$. Buktikan, dan jelaskan kenapa derau berdimensi tinggi selalu ada di **kulit** bola, bukan di dekat pusat tempat kepadatannya terbesar. ¦ (The shell) In $n$ dimensions $\|\mathbf Z\|^2$ has mean $n\sigma^2$ and standard deviation $\sqrt{2n}\,\sigma^2$. Prove it, and explain why high-dimensional noise always sits on the **shell** of a ball, not near the centre where the density is greatest.
. $E[Z^4] = 3\sigma^4$, jadi $\text{var}(Z^2) = 2\sigma^4$, dan suku-suku bebas menjumlah. $\blacksquare$ Simpangan relatifnya $\sqrt{\frac2n} \to 0$. Volume tumbuh $r^{n-1}$ dan mengalahkan kepadatannya: ini AEP lagi, dengan titik sebagai barisan. ¦ $E[Z^4] = 3\sigma^4$, so $\text{var}(Z^2) = 2\sigma^4$, and independent terms add. $\blacksquare$ The relative deviation is $\sqrt{\frac2n} \to 0$. Volume grows like $r^{n-1}$ and beats the density: this is the AEP again, with points as sequences.
}
? $\phi$ berenergi 1 diganti $3\phi$. Variansi proyeksinya? ¦ A unit-energy $\phi$ becomes $3\phi$. The variance of the projection?
+ 9 kali ¦ 9 times
- 3 kali ¦ 3 times
- Tetap ¦ Unchanged
- $\frac13$
^ Sebanding dengan energinya. ¦ Proportional to the energy.
? Pita penerima digandakan. Daya deraunya? ¦ The receiver's bandwidth doubles. Its noise power?
+ Naik 3 dB ¦ Rises 3 dB
- Tetap ¦ Unchanged
- Naik 6 dB ¦ Rises 6 dB
- Turun 3 dB ¦ Falls 3 dB
^ $N_0W$.
? $Q(-1)$?
+ 0.841
- 0.159
- $-0.159$
- 0.5
^ $1 - Q(1)$.
? Derau di luar ruang sinyal boleh dibuang karena? ¦ Noise outside the signal space may be dropped because?
+ Bebas dari yang di dalam ¦ It is independent of what is inside
- Lebih kecil ¦ It is smaller
- Nol ¦ It is zero
- Berfrekuensi tinggi ¦ It has a high frequency
^ Teorema irelevansi. ¦ The theorem of irrelevance.
? $N_0 = 4\cdot10^{-21}$ J. Variansi proyeksi real ke fungsi berenergi 1? ¦ $N_0 = 4\cdot10^{-21}$ J. The variance of a real projection onto a unit-energy function?
+ $2\cdot10^{-21}$ J
- $4\cdot10^{-21}$ J
- $8\cdot10^{-21}$ J
- Bergantung bentuknya ¦ Depends on its shape
^ $\frac{N_0}2$.
? Basis diputar 30°. Komponen derau yang baru? ¦ The basis turns by 30°. The new noise components are?
+ Tetap bebas, variansinya sama ¦ Still independent, with the same variance
- Berkorelasi ¦ Correlated
- Lebih kecil ¦ Smaller
- Bukan Gauss lagi ¦ No longer Gaussian
^ Kepadatannya bulat. ¦ The density is round.
`),

lesson('kd-tebak', 'kd-deteksi', 'Penerima terbaik ¦ The best receiver', 'Titik terdekat, dan filter yang bentuknya cermin sinyalnya sendiri. ¦ The nearest point, and a filter shaped like the signal in a mirror.', String.raw`
. Sinyal jadi titik $\mathbf s_i$, derau bulat di sekitarnya. Penerima melihat $\mathbf r = \mathbf s_i + \mathbf Z$. Tinggal [aturan MAP](#/signals/lessons/kd-lapisan). ¦ Signals are points $\mathbf s_i$ with round noise about them. The receiver sees $\mathbf r = \mathbf s_i + \mathbf Z$. What remains is the [MAP rule](#/signals/lessons/kd-lapisan).
# Titik terdekat ¦ The nearest point
{! Di derau Gauss putih, MAP memilih $i$ yang meminimalkan $\|\mathbf r - \mathbf s_i\|^2 - N_0\ln p_i$. Kalau semua pesan sama mungkin: **titik terdekat**. ¦ In white Gaussian noise MAP picks the $i$ that minimises $\|\mathbf r - \mathbf s_i\|^2 - N_0\ln p_i$. If all messages are equally likely: **the nearest point**.
. **Asumsi:** derau bervariansi $\frac{N_0}2$ per dimensi, bebas dari pesannya. ¦ **Assumption:** noise of variance $\frac{N_0}2$ per dimension, independent of the message.
. Maksimalkan $p_i\,(\pi N_0)^{-n/2}e^{-\|\mathbf r-\mathbf s_i\|^2/N_0}$. Ambil logaritma dan kalikan $-N_0$. $\blacksquare$ ¦ Maximise $p_i\,(\pi N_0)^{-n/2}e^{-\|\mathbf r-\mathbf s_i\|^2/N_0}$. Take the logarithm and multiply by $-N_0$. $\blacksquare$
. Kuadratnya dijabarkan: cukup bandingkan $\langle\mathbf r,\mathbf s_i\rangle - \frac{E_i}2 + \frac{N_0}2\ln p_i$, sebuah **korelasi** dan satu tetapan. ¦ Expand the square: it is enough to compare $\langle\mathbf r,\mathbf s_i\rangle - \frac{E_i}2 + \frac{N_0}2\ln p_i$, a **correlation** and a constant.
. **Batas berlakunya:** derau impulsif (petir, saklar) bukan Gauss, dan titik terdekat bisa jauh dari terbaik. Di sana selisihnya dipotong dulu. ¦ **Where it stops:** impulsive noise (lightning, switches) is not Gaussian, and the nearest point can be far from best. There the differences are clipped first.
}
{= $\pm1$ V, $\sigma^2 = \frac{N_0}2 = 0.5$, dan $+1$ dikirim 90% dari waktu. Ambang keputusannya? ¦ $\pm1$ V, $\sigma^2 = \frac{N_0}2 = 0.5$, and $+1$ is sent 90% of the time. The decision threshold?
. $+1$ kalau $\frac{2r}{\sigma^2} > \ln\frac{0.1}{0.9}$: ambangnya $-\frac{\sigma^2}{2}\ln9 = -0.549$ V. Ia bergeser ke arah yang jarang. ¦ $+1$ if $\frac{2r}{\sigma^2} > \ln\frac{0.1}{0.9}$: the threshold is $-\frac{\sigma^2}{2}\ln9 = -0.549$ V. It moves towards the rare one.
}
# Filter cocok ¦ The matched filter
{! Di antara semua filter linear, yang memberi SNR terbesar di saat $T$ untuk pulsa $s$ di derau putih adalah $h(t) = s(T-t)$, dan SNR-nya $\frac{2E}{N_0}$, **apa pun bentuk pulsanya**. ¦ Among all linear filters, the one with the greatest SNR at time $T$ for a pulse $s$ in white noise is $h(t) = s(T-t)$, and that SNR is $\frac{2E}{N_0}$, **whatever the shape of the pulse**.
. **Asumsi:** derau putih rapat $\frac{N_0}2$, saat tibanya diketahui. ¦ **Assumption:** white noise of density $\frac{N_0}2$, known arrival time.
. Keluaran sinyalnya $\int s(\tau)h(T-\tau)d\tau = \langle s,g\rangle$ dengan $g(\tau) = h(T-\tau)$, variansi deraunya $\frac{N_0}2\|g\|^2$. Cauchy-Schwarz: ¦ The signal output is $\int s(\tau)h(T-\tau)d\tau = \langle s,g\rangle$ with $g(\tau) = h(T-\tau)$, the noise variance is $\frac{N_0}2\|g\|^2$. Cauchy-Schwarz:
= \text{SNR} = \frac{\langle s,g\rangle^2}{\frac{N_0}2\|g\|^2} \le \frac{2\|s\|^2}{N_0}, \qquad \text{=}\iff g \propto s \qquad\blacksquare
. Itu korelator yang tadi juga: dua jalan, satu penerima. ¦ It is the same correlator as before: two roads, one receiver.
. **Batas berlakunya:** untuk derau berwarna, putihkan dulu, lalu cocokkan dengan pulsa yang sudah berubah: $H \propto \frac{\overline{S}e^{-j\omega T}}{S_N}$. ¦ **Where it stops:** for coloured noise, whiten first and then match to the changed pulse: $H \propto \frac{\overline{S}e^{-j\omega T}}{S_N}$.
}
{= Radar memancarkan pulsa yang 1000 chip $\pm1$ panjangnya, 0.1 µs per chip. Berapa SNR setelah filter cocok dibanding satu chip, dan seberapa tajam puncaknya? ¦ A radar sends a pulse of 1000 chips of $\pm1$, 0.1 µs each. What is the SNR after a matched filter compared with one chip, and how sharp is the peak?
. Energinya 1000 kali: **30 dB**. Autokorelasi deret acak selebar satu chip, jadi ketelitiannya $\frac{c\cdot0.1\ \mu\text{s}}{2} = 15$ m, padahal pulsanya 15 km. Panjang untuk energi, lebar pita untuk ketelitian. ¦ 1000 times the energy: **30 dB**. The autocorrelation of a random sequence is one chip wide, so it resolves $\frac{c\cdot0.1\ \mu\text{s}}{2} = 15$ m, although the pulse is 15 km long. Length for energy, bandwidth for resolution.
}
& kd-cocok Deret 63 chip yang tenggelam dalam derau, sebelum dan sesudah filter cocok. Geser besar deraunya. ¦ A 63-chip sequence buried in noise, before and after its matched filter. Move the noise level.
# Tantangan ¦ Challenges
{ (Fase nggak diketahui) Pesan $i$ datang sebagai $e^{j\theta}\mathbf s_i$ (kompleks, energi sama) dengan $\theta$ rata di $[0,2\pi)$. Buktikan penerima terbaik memilih $|\langle\mathbf r,\mathbf s_i\rangle|$ terbesar. ¦ (Unknown phase) Message $i$ arrives as $e^{j\theta}\mathbf s_i$ (complex, equal energies) with $\theta$ uniform on $[0,2\pi)$. Prove that the best receiver picks the largest $|\langle\mathbf r,\mathbf s_i\rangle|$.
. Rata-ratakan kemungkinannya atas $\theta$: $\frac{1}{2\pi}\int e^{\frac{2}{N_0}\text{Re}(e^{-j\theta}\langle\mathbf r,\mathbf s_i\rangle)}d\theta = I_0\left(\frac{2|\langle\mathbf r,\mathbf s_i\rangle|}{N_0}\right)$, karena fase $\langle\mathbf r,\mathbf s_i\rangle$ hanya menggeser integral satu putaran penuh. $I_0$ naik. $\blacksquare$ ¦ Average the likelihood over $\theta$: $\frac{1}{2\pi}\int e^{\frac{2}{N_0}\text{Re}(e^{-j\theta}\langle\mathbf r,\mathbf s_i\rangle)}d\theta = I_0\left(\frac{2|\langle\mathbf r,\mathbf s_i\rangle|}{N_0}\right)$, since the phase of $\langle\mathbf r,\mathbf s_i\rangle$ only shifts an integral over a full turn. $I_0$ is increasing. $\blacksquare$
}
{ (Dua antena) Simbol yang sama diterima sebagai $r_1 = h_1s + z_1$ dan $r_2 = h_2s + z_2$, derau bebas bervariansi sama. Buktikan gabungan terbaiknya $\bar h_1r_1 + \bar h_2r_2$ dan SNR-nya **dijumlahkan**. ¦ (Two antennas) The same symbol arrives as $r_1 = h_1s + z_1$ and $r_2 = h_2s + z_2$, with independent noise of equal variance. Prove that the best combination is $\bar h_1r_1 + \bar h_2r_2$ and that the SNRs **add**.
. $\mathbf r = \mathbf hs + \mathbf z$: sinyalnya satu arah $\mathbf h$ di $\mathbb C^2$. Filter cocok: proyeksikan ke $\mathbf h$. SNR $\propto\|\mathbf h\|^2 = |h_1|^2 + |h_2|^2$. $\blacksquare$ Antena yang buruk pun nggak pernah merugikan. ¦ $\mathbf r = \mathbf hs + \mathbf z$: the signal lies along one direction $\mathbf h$ in $\mathbb C^2$. Matched filter: project onto $\mathbf h$. SNR $\propto\|\mathbf h\|^2 = |h_1|^2 + |h_2|^2$. $\blacksquare$ Even a bad antenna never hurts.
}
{ (Derau yang berkorelasi) $r_1 = \pm1 + z_1$, $r_2 = z_2$ dengan variansi 1 dan korelasi $\rho$. Buktikan $r_2$, yang **nggak berisi sinyal sama sekali**, menaikkan SNR dari 1 ke $\frac{1}{1-\rho^2}$. ¦ (Correlated noise) $r_1 = \pm1 + z_1$, $r_2 = z_2$ with variance 1 and correlation $\rho$. Prove that $r_2$, which holds **no signal at all**, raises the SNR from 1 to $\frac{1}{1-\rho^2}$.
. $r_1 - \rho r_2 = \pm1 + (z_1 - \rho z_2)$, dan variansi derau sisanya $1 - \rho^2$. $z_1 - \rho z_2$ bebas dari $z_2$, jadi nggak ada lagi yang bisa diambil. $\blacksquare$ Headphone peredam bising bekerja begini. ¦ $r_1 - \rho r_2 = \pm1 + (z_1 - \rho z_2)$, whose noise variance is $1 - \rho^2$. $z_1 - \rho z_2$ is independent of $z_2$, so there is nothing more to gain. $\blacksquare$ Noise-cancelling headphones work this way.
}
? Titik $(1,1)$, $(-1,1)$, $(0,-2)$, diterima $(0.2, -0.7)$. Sama mungkin. Pilih? ¦ Points $(1,1)$, $(-1,1)$, $(0,-2)$, received $(0.2, -0.7)$. Equally likely. Choose?
+ $(0,-2)$
- $(1,1)$
- $(-1,1)$
- Seri ¦ A tie
^ Kuadrat jaraknya 1.73, lawan 3.53 dan 4.33. ¦ Its squared distance is 1.73, against 3.53 and 4.33.
? Pulsa kotak dan pulsa segitiga berenergi sama. SNR filter cocoknya? ¦ A box and a triangular pulse of equal energy. Their matched filter SNRs?
+ Sama ¦ Equal
- Kotak lebih baik ¦ The box is better
- Segitiga lebih baik ¦ The triangle is better
- Bergantung panjangnya ¦ Depends on the length
^ $\frac{2E}{N_0}$.
? Filter cocok untuk $s(t) = e^{-t}$, $t \ge 0$, bentuknya? ¦ The matched filter for $s(t) = e^{-t}$, $t \ge 0$, looks like?
+ Eksponensial yang naik lalu berhenti ¦ A rising exponential that stops
- Eksponensial yang turun ¦ A falling exponential
- Kotak ¦ A box
- Gauss ¦ A Gaussian
^ Cermin waktu. ¦ A mirror in time.
? Derau sangat besar, $P(+1) = 0.9$. MAP cenderung? ¦ Very strong noise, $P(+1) = 0.9$. MAP tends to?
+ Selalu menebak $+1$ ¦ Always guess $+1$
- Menebak acak ¦ Guess at random
- Selalu menebak $-1$ ¦ Always guess $-1$
- Memakai ambang 0 ¦ Use threshold 0
^ Ambangnya $-\frac{\sigma^2}2\ln9$ menuju $-\infty$. ¦ The threshold $-\frac{\sigma^2}2\ln9$ runs to $-\infty$.
? Dua antena ber-SNR 3 dan 5. Gabungan terbaiknya? ¦ Two antennas with SNRs 3 and 5. The best combination gives?
+ 8
- 5
- 4
- 15
^ Dijumlah. ¦ They add.
? Korelator dan filter cocok berbeda di? ¦ A correlator and a matched filter differ in?
+ Hanya cara membuatnya ¦ Only how they are built
- SNR-nya ¦ Their SNR
- Keputusannya ¦ Their decisions
- Deraunya ¦ Their noise
^ Di $t = T$ keluarannya angka yang sama. ¦ At $t = T$ their outputs are the same number.
`),

lesson('kd-galat', 'kd-deteksi', 'Peluang galat ¦ The probability of error', 'Semuanya kembali ke satu fungsi Q dan jarak terdekat. ¦ Everything comes down to one function Q and the smallest distance.', String.raw`
. Dua titik berjarak $d$. Derau harus melewati setengah jarak itu, ke satu arah saja. ¦ Two points a distance $d$ apart. The noise must cross half that distance, in one direction only.
{! Peluang $\mathbf s_1$ dikira $\mathbf s_2$ adalah $Q\left(\frac{d}{\sqrt{2N_0}}\right)$, berapa pun dimensinya. ¦ The chance that $\mathbf s_1$ is taken for $\mathbf s_2$ is $Q\left(\frac{d}{\sqrt{2N_0}}\right)$, in any number of dimensions.
. **Asumsi:** dua titik, sama mungkin, derau putih Gauss. ¦ **Assumption:** two points, equally likely, white Gaussian noise.
. $\mathbf r$ lebih dekat ke $\mathbf s_2$ tepat kalau komponen $\mathbf Z$ ke arah $\mathbf s_2 - \mathbf s_1$ lebih dari $\frac d2$. Komponen itu Gauss bervariansi $\frac{N_0}2$: $Q\left(\frac{d/2}{\sqrt{N_0/2}}\right)$. $\blacksquare$ ¦ $\mathbf r$ is nearer to $\mathbf s_2$ exactly when the component of $\mathbf Z$ along $\mathbf s_2 - \mathbf s_1$ exceeds $\frac d2$. That component is Gaussian of variance $\frac{N_0}2$: $Q\left(\frac{d/2}{\sqrt{N_0/2}}\right)$. $\blacksquare$
. $\pm\sqrt{E_b}$ (BPSK): $Q\left(\sqrt{\frac{2E_b}{N_0}}\right)$. Dua sinyal ortogonal: $Q\left(\sqrt{\frac{E_b}{N_0}}\right)$, 3 dB lebih mahal. ¦ $\pm\sqrt{E_b}$ (BPSK): $Q\left(\sqrt{\frac{2E_b}{N_0}}\right)$. Two orthogonal signals: $Q\left(\sqrt{\frac{E_b}{N_0}}\right)$, 3 dB dearer.
. **Batas berlakunya:** penerimanya harus tahu fase dan saatnya. ¦ **Where it stops:** the receiver must know phase and timing.
}
{! (Batas gabungan) Untuk $M$ titik, $P(\text{salah}\,|\,i) \le \sum_{j\ne i}Q\left(\frac{d_{ij}}{\sqrt{2N_0}}\right)$, dan untuk derau kecil hanya tetangga terdekat yang berarti: $P \approx \bar N_{min}\,Q\left(\frac{d_{min}}{\sqrt{2N_0}}\right)$. ¦ (The union bound) For $M$ points, $P(\text{error}\,|\,i) \le \sum_{j\ne i}Q\left(\frac{d_{ij}}{\sqrt{2N_0}}\right)$, and for small noise only the nearest neighbours count: $P \approx \bar N_{min}\,Q\left(\frac{d_{min}}{\sqrt{2N_0}}\right)$.
. **Asumsi:** pesan sama mungkin, titik terdekat. ¦ **Assumption:** equally likely messages, nearest point.
. Salah berarti lebih dekat ke setidaknya satu $j$ lain. Peluang gabungan kejadian paling besar jumlah peluangnya. Lalu $\frac{Q(ax)}{Q(x)} \to 0$ untuk $a > 1$ saat $x \to \infty$. $\blacksquare$ ¦ An error means being nearer to at least one other $j$. The chance of a union is at most the sum of the chances. And $\frac{Q(ax)}{Q(x)} \to 0$ for $a > 1$ as $x \to \infty$. $\blacksquare$
. **Batas berlakunya:** di SNR rendah batasnya bisa melewati 1 dan nggak berkata apa-apa. ¦ **Where it stops:** at low SNR the bound can exceed 1 and says nothing.
}
# Konstelasi dibandingkan ¦ Constellations compared
{= $E_b/N_0$ untuk BPSK dengan galat bit $10^{-5}$? Dan QPSK? ¦ The $E_b/N_0$ of BPSK for a bit error rate of $10^{-5}$? And QPSK?
. $Q(x) = 10^{-5}$ di $x = 4.265$: $\frac{x^2}{2} = 9.09$, **9.6 dB**. QPSK adalah dua BPSK di I dan Q: galat bitnya **sama**, dengan laju dua kali di pita yang sama. ¦ $Q(x) = 10^{-5}$ at $x = 4.265$: $\frac{x^2}{2} = 9.09$, **9.6 dB**. QPSK is two BPSKs on I and Q: the **same** bit error rate, at twice the rate in the same band.
}
{= Berapa dB lebih mahal 16-QAM per bit? ¦ How many dB dearer is 16-QAM per bit?
. $E_s = \frac{15d^2}{6}$, $E_b = \frac{E_s}4$: $d^2 = 1.6E_b$, sedangkan QPSK $4E_b$. $10\log2.5 = $ **4.0 dB**, untuk dua kali laju per hertz. 64-QAM: $d^2 = \frac{6\cdot6}{63}E_b$, 8.5 dB. ¦ $E_s = \frac{15d^2}{6}$, $E_b = \frac{E_s}4$: $d^2 = 1.6E_b$, against $4E_b$ for QPSK. $10\log2.5 = $ **4.0 dB**, for twice the rate per hertz. 64-QAM: $d^2 = \frac{6\cdot6}{63}E_b$, 8.5 dB.
}
. Dengan **kode Gray** titik bertetangga hanya berbeda satu bit, jadi satu galat simbol kira-kira satu galat bit. ¦ With a **Gray code** neighbouring points differ in a single bit, so one symbol error is about one bit error.
& kd-ber Galat bit terhadap $E_b/N_0$ untuk QAM. Geser jumlah bit per simbol dan bandingkan dengan BPSK. ¦ Bit error rate against $E_b/N_0$ for QAM. Move the bits per symbol and compare with BPSK.
# Tantangan ¦ Challenges
{ (Tepat untuk QAM) Buktikan galat simbol $M$-QAM persegi tepat $1 - (1-p)^2$ dengan $p = 2\left(1-\frac{1}{\sqrt M}\right)Q\left(\sqrt{\frac{3E_s}{(M-1)N_0}}\right)$. ¦ (Exact for QAM) Prove that the symbol error rate of square $M$-QAM is exactly $1 - (1-p)^2$ with $p = 2\left(1-\frac{1}{\sqrt M}\right)Q\left(\sqrt{\frac{3E_s}{(M-1)N_0}}\right)$.
. Tiap sumbu PAM $\sqrt M$ tingkat: titik dalam salah ke dua sisi, dua titik ujung ke satu sisi, rata-ratanya $\frac{2(\sqrt M-1)}{\sqrt M}Q\left(\frac{d}{\sqrt{2N_0}}\right)$, dan $d^2 = \frac{6E_s}{M-1}$. Derau I dan Q bebas, jadi benar berarti benar di keduanya. $\blacksquare$ ¦ Each axis is $\sqrt M$-level PAM: inner points err on two sides, the two end points on one, on average $\frac{2(\sqrt M-1)}{\sqrt M}Q\left(\frac{d}{\sqrt{2N_0}}\right)$, and $d^2 = \frac{6E_s}{M-1}$. Noise on I and Q is independent, so being right means right on both. $\blacksquare$
}
{ (Gratis dengan pita) $M = 2^k$ sinyal ortogonal berenergi $E = kE_b$. Dengan batas gabungan dan $Q(x) \le \frac12e^{-x^2/2}$ buktikan galatnya ke 0 saat $k \to \infty$ asal $\frac{E_b}{N_0} > 2\ln2$ (1.4 dB). ¦ (Bandwidth buys it) $M = 2^k$ orthogonal signals of energy $E = kE_b$. With the union bound and $Q(x) \le \frac12e^{-x^2/2}$ prove that the error goes to 0 as $k \to \infty$ provided $\frac{E_b}{N_0} > 2\ln2$ (1.4 dB).
. $P < 2^kQ\left(\sqrt{\frac{kE_b}{N_0}}\right) \le \frac12e^{-k\left(\frac{E_b}{2N_0} - \ln2\right)}$. $\blacksquare$ ¦ $P < 2^kQ\left(\sqrt{\frac{kE_b}{N_0}}\right) \le \frac12e^{-k\left(\frac{E_b}{2N_0} - \ln2\right)}$. $\blacksquare$
. Batas sebenarnya $\ln2$, $-1.59$ dB, tepat batas Shannon untuk pita tak hingga. Batas gabungannya kehilangan 3 dB karena menghitung galat yang sama berkali-kali. ¦ The true limit is $\ln2$, $-1.59$ dB, exactly Shannon's for infinite bandwidth. The union bound loses 3 dB by counting the same errors many times.
}
{ (Diferensial) DBPSK membandingkan fase dua simbol berurutan. Pandang pasangan simbol sebagai satu sinyal: "sama" $(1,1)$ dan "beda" $(1,-1)$, ortogonal dengan energi $2E_b$ dan fase nggak diketahui. Buktikan galatnya $\frac12e^{-E_b/N_0}$. ¦ (Differential) DBPSK compares the phases of two successive symbols. See a pair of symbols as one signal: "same" $(1,1)$ and "different" $(1,-1)$, orthogonal with energy $2E_b$ and unknown phase. Prove that its error rate is $\frac12e^{-E_b/N_0}$.
. Pilih proyeksi yang lebih besar besarnya. Yang salah berisi derau saja: $P(R_2 > r) = e^{-r^2/N_0}$. Rata-ratakan atas $R_1$, Gauss kompleks berpusat di $\sqrt E$, $E = 2E_b$: ¦ Pick the projection of greater magnitude. The wrong one is noise only: $P(R_2 > r) = e^{-r^2/N_0}$. Average over $R_1$, a complex Gaussian centred at $\sqrt E$, $E = 2E_b$:
= \int\frac{1}{\pi N_0}e^{-|z-\sqrt E|^2/N_0}e^{-|z|^2/N_0}d^2z = e^{-E/2N_0}\int\frac{1}{\pi N_0}e^{-2|z-\sqrt E/2|^2/N_0}d^2z = \tfrac12e^{-E/2N_0} \qquad\blacksquare
. Di $10^{-5}$ butuh 10.3 dB, hanya 0.7 dB lebih mahal dari BPSK dan tanpa pengejar fase. ¦ At $10^{-5}$ it needs 10.3 dB, only 0.7 dB more than BPSK and without tracking the phase.
}
? Jarak digandakan. Argumen $Q$? ¦ The distance doubles. The argument of $Q$?
+ Dua kali ¦ Doubles
- Empat kali ¦ Four times
- $\sqrt2$ kali ¦ $\sqrt2$ times
- Tetap ¦ Unchanged
^ Dan galatnya dari $Q(2) = 2\%$ jadi $Q(4) = 3\cdot10^{-5}$. ¦ And the error goes from $Q(2) = 2\%$ to $Q(4) = 3\cdot10^{-5}$.
? QPSK dibanding BPSK di $E_b/N_0$ yang sama? ¦ QPSK against BPSK at the same $E_b/N_0$?
+ Galat bit sama, efisiensi pita dua kali ¦ Same bit errors, twice the bandwidth efficiency
- 3 dB lebih buruk ¦ 3 dB worse
- 3 dB lebih baik ¦ 3 dB better
- Dua kali galatnya ¦ Twice the errors
^ I dan Q ortogonal. ¦ I and Q are orthogonal.
? On-off (0 atau $A$) dibanding $\pm$, energi rata-rata sama? ¦ On-off (0 or $A$) against $\pm$ at the same mean energy?
+ 3 dB lebih buruk ¦ 3 dB worse
- Sama ¦ The same
- 6 dB lebih buruk ¦ 6 dB worse
- 3 dB lebih baik ¦ 3 dB better
^ $d^2 = 2E_b$ lawan $4E_b$. ¦ $d^2 = 2E_b$ against $4E_b$.
? $\bar N_{min}$ untuk 16-QAM? ¦ $\bar N_{min}$ of 16-QAM?
+ 3
- 4
- 2
- 15
^ $\frac{4\cdot4 + 8\cdot3 + 4\cdot2}{16}$.
? Kode Gray berguna karena? ¦ A Gray code helps because?
+ Galat simbol yang paling sering hanya merusak satu bit ¦ The most common symbol error damages one bit only
- Menaikkan jarak ¦ It increases distance
- Mengurangi derau ¦ It lowers noise
- Mengoreksi galat ¦ It corrects errors
^ Jaraknya nggak berubah. ¦ The distances do not change.
? Batas gabungan untuk $M = 1024$ sinyal ortogonal di SNR rendah? ¦ The union bound for $M = 1024$ orthogonal signals at low SNR?
+ Bisa lebih dari 1, jadi nggak berguna ¦ Can exceed 1, hence useless
- Selalu tepat ¦ Always exact
- Selalu terlalu kecil ¦ Always too small
- Nol ¦ Zero
^ $1023Q$. ¦ $1023Q$.
`),

lesson('kd-kapasitas', 'kd-deteksi', 'Kapasitas kanal ¦ Channel capacity', 'Setiap kanal punya satu angka. Di bawahnya galat bisa dibuat nol, di atasnya mustahil. ¦ Every channel has one number. Below it errors can be driven to zero, above it nothing helps.', String.raw`
. Ukuran yang kita butuhkan: berapa bit $Y$ bercerita tentang $X$. **Informasi timbal balik** adalah entropi yang hilang setelah melihat $Y$: ¦ The measure we need: how many bits $Y$ tells about $X$. **Mutual information** is the entropy that disappears once $Y$ is seen:
= I(X;Y) = H(X) - H(X|Y) = H(Y) - H(Y|X), \qquad C = \max_{P(x)}I(X;Y)
. Untuk BSC $H(Y|X) = h(p)$ dan $H(Y) \le 1$: $C = 1 - h(p)$, tercapai dengan masukan 50:50. ¦ For the BSC $H(Y|X) = h(p)$ and $H(Y) \le 1$: $C = 1 - h(p)$, reached with 50:50 inputs.
# Teorema Shannon ¦ Shannon's theorem
{! Untuk BSC dan laju $R < 1 - h(p)$ ada kode sepanjang $n$ dengan $2^{nR}$ kata yang peluang galatnya menuju 0. ¦ For the BSC and a rate $R < 1 - h(p)$ there are codes of length $n$ with $2^{nR}$ words whose error probability goes to 0.
. **Asumsi:** $p < \frac12$, galat bebas, panjang $n$ boleh besar. ¦ **Assumption:** $p < \frac12$, independent errors, $n$ may be large.
. **Pilih semua kata kode dengan melempar koin.** Penerima mencari kata yang jaraknya dari $\mathbf y$ paling besar $n(p+\epsilon)$. ¦ **Choose all codewords by tossing coins.** The receiver looks for a word at distance at most $n(p+\epsilon)$ from $\mathbf y$.
. Kegagalan 1: kata yang benar terlalu jauh. Hukum bilangan besar: peluangnya ke 0. Kegagalan 2: kata **lain** kebetulan dekat. Kata itu acak rata, dan bola itu berisi paling banyak $(n+1)2^{nh(p+\epsilon)}$ dari $2^n$ titik, jadi ¦ Failure 1: the right word is too far. By the law of large numbers its chance goes to 0. Failure 2: some **other** word happens to be near. That word is uniformly random, and the ball holds at most $(n+1)2^{nh(p+\epsilon)}$ of the $2^n$ points, so
= P_2 \le 2^{nR}\cdot(n+1)2^{nh(p+\epsilon)-n} = (n+1)2^{-n(1-h(p+\epsilon)-R)} \to 0
. asal $\epsilon$ cukup kecil. Rata-rata atas semua kode acak ke 0, jadi setidaknya satu kode sebaik itu. $\blacksquare$ ¦ provided $\epsilon$ is small enough. The mean over all random codes goes to 0, so at least one code is that good. $\blacksquare$
. **Batas berlakunya:** buktinya nggak menunjukkan kodenya, dan mencari satu per satu dari $2^{nR}$ kata mustahil. Butuh 45 tahun sampai kode turbo dan LDPC mendekatinya dengan penerima yang sungguh bisa dibuat. ¦ **Where it stops:** the proof does not show the code, and searching $2^{nR}$ words one by one is impossible. It took 45 years until turbo and LDPC codes came close with receivers one can actually build.
}
{! Kanal Gauss dengan daya $P$, pita $W$, dan derau $N_0$: $C = W\log_2\left(1 + \frac{P}{N_0W}\right)$ bit per detik. ¦ A Gaussian channel with power $P$, bandwidth $W$ and noise $N_0$: $C = W\log_2\left(1 + \frac{P}{N_0W}\right)$ bits per second.
. **Asumsi:** derau putih Gauss, daya rata-rata terbatas, $2W$ dimensi per detik. ¦ **Assumption:** white Gaussian noise, limited mean power, $2W$ dimensions per second.
. Per dimensi: $I = h(Y) - h(Z)$. Di antara semua sebaran bervariansi $s$, **Gauss punya entropi terbesar**: kalau $g$ Gauss itu, $0 \le \int f\log_2\frac fg = -h(f) + \int f\log_2\frac1g$, dan $\log\frac1g$ kuadratik sehingga rata-ratanya sama dengan milik $g$, yaitu $h(g)$. ¦ Per dimension: $I = h(Y) - h(Z)$. Among all densities of variance $s$ the **Gaussian has the largest entropy**: with $g$ that Gaussian, $0 \le \int f\log_2\frac fg = -h(f) + \int f\log_2\frac1g$, and $\log\frac1g$ is quadratic, so its mean equals that under $g$, which is $h(g)$.
. Dengan energi sinyal $\frac{P}{2W}$ dan derau $\frac{N_0}2$ per dimensi: ¦ With signal energy $\frac{P}{2W}$ and noise $\frac{N_0}2$ per dimension:
= I \le \tfrac12\log_2\left[2\pi e\left(\tfrac{P}{2W}+\tfrac{N_0}2\right)\right] - \tfrac12\log_2\left[2\pi e\tfrac{N_0}2\right] = \tfrac12\log_2\left(1 + \tfrac{P}{N_0W}\right)
. Tercapai oleh masukan Gauss. Kalikan $2W$. $\blacksquare$ ¦ Reached by Gaussian inputs. Multiply by $2W$. $\blacksquare$
. **Batas berlakunya:** tundaan. Blok pendek (100 bit) selalu kehilangan 1 sampai 3 dB. ¦ **Where it stops:** delay. Short blocks (100 bits) always lose 1 to 3 dB.
}
{= Saluran telepon 3.1 kHz dengan SNR 35 dB. Kapasitasnya? ¦ A 3.1 kHz telephone line with an SNR of 35 dB. Its capacity?
. $3100\log_2(1 + 3162) = 36$ kbit/s. Modem terakhir (V.34) mencapai 33.6. ¦ $3100\log_2(1 + 3162) = 36$ kbit/s. The last modems (V.34) reached 33.6.
}
# Pita atau daya ¦ Bandwidth or power
. Dengan $\eta = \frac CW$ bit/s per hertz dan $P = E_bC$: $\frac{E_b}{N_0} = \frac{2^\eta-1}{\eta}$. Untuk $\eta \to 0$ ia menuju $\ln2 = -1.59$ dB: **di bawahnya nggak ada komunikasi**, sebanyak apa pun pitanya. ¦ With $\eta = \frac CW$ bit/s per hertz and $P = E_bC$: $\frac{E_b}{N_0} = \frac{2^\eta-1}{\eta}$. As $\eta \to 0$ it tends to $\ln2 = -1.59$ dB: **below that there is no communication**, however much bandwidth you have.
{= QPSK tanpa kode butuh 9.6 dB untuk $10^{-5}$ di $\eta = 2$. Berapa jauh dari Shannon? ¦ Uncoded QPSK needs 9.6 dB for $10^{-5}$ at $\eta = 2$. How far is that from Shannon?
. $\frac{2^2-1}{2} = 1.5$, 1.76 dB. Jaraknya **7.8 dB**: enam kali daya yang bisa dihemat dengan kode yang baik. ¦ $\frac{2^2-1}{2} = 1.5$, 1.76 dB. The gap is **7.8 dB**: six times the power, to be saved by a good code.
}
& kd-shannon Batas Shannon di bidang $E_b/N_0$ dan bit/s/Hz, dengan QAM tanpa kode di galat yang dipilih. Geser galatnya. ¦ Shannon's limit in the plane of $E_b/N_0$ and bit/s/Hz, with uncoded QAM at a chosen error rate. Move the error rate.
# Tantangan ¦ Challenges
{ (Menuang air) Dua kanal Gauss sejajar dengan derau 1 dan 3, daya total 4. Buktikan pembagian terbaik $P_i = \max(0, \nu - N_i)$ dan hitung kapasitasnya dibanding pembagian rata. ¦ (Pouring water) Two parallel Gaussian channels with noise 1 and 3, total power 4. Prove that the best split is $P_i = \max(0, \nu - N_i)$ and compare its capacity with an equal split.
. Maksimalkan $\sum\frac12\log(N_i + P_i)$: turunan $\frac{1}{2(N_i+P_i)}$ harus sama di semua kanal yang dipakai. Fungsinya cekung, jadi itu maksimumnya. $\blacksquare$ $\nu = 4$: daya 3 dan 1, $C = \frac12\log_24 + \frac12\log_2\frac43 = 1.208$ bit. Rata: 1.161. ¦ Maximise $\sum\frac12\log(N_i + P_i)$: the derivative $\frac{1}{2(N_i+P_i)}$ must be equal on all channels in use. The function is concave, so that is the maximum. $\blacksquare$ $\nu = 4$: powers 3 and 1, $C = \frac12\log_24 + \frac12\log_2\frac43 = 1.208$ bits. Equal: 1.161.
}
{ (Kanal penghapus) Tiap bit hilang dengan peluang $\epsilon$, dan penerima **tahu** yang mana. Buktikan $C = 1 - \epsilon$, dan bahwa dengan umpan balik "kirim ulang yang hilang" sudah mencapainya. ¦ (The erasure channel) Each bit is lost with probability $\epsilon$, and the receiver **knows** which. Prove that $C = 1 - \epsilon$, and that with feedback "resend what is lost" already achieves it.
. $H(X|Y) = \epsilon H(X)$: kalau sampai, nggak ada sisa ragu, kalau hilang, semuanya. $I = (1-\epsilon)H(X) \le 1 - \epsilon$. Kirim ulang: tiap bit butuh rata-rata $\frac{1}{1-\epsilon}$ pemakaian. $\blacksquare$ Anehnya, umpan balik nggak menaikkan kapasitas. ¦ $H(X|Y) = \epsilon H(X)$: if it arrives nothing is left in doubt, if it is lost everything is. $I = (1-\epsilon)H(X) \le 1 - \epsilon$. Resending: each bit takes $\frac{1}{1-\epsilon}$ uses on average. $\blacksquare$ Strangely, feedback does not raise the capacity.
}
{ (Kebalikannya) Pakai ketaksamaan Fano $H(W|Y^n) \le 1 + P_enR$ dan $I(X^n;Y^n) \le nC$ untuk membuktikan $P_e \ge 1 - \frac CR - \frac{1}{nR}$. Lalu simpulkan teorema pemisahan untuk sumber berentropi $H$ per pemakaian kanal. ¦ (The converse) Use Fano's inequality $H(W|Y^n) \le 1 + P_enR$ and $I(X^n;Y^n) \le nC$ to prove $P_e \ge 1 - \frac CR - \frac{1}{nR}$. Then conclude the separation theorem for a source of entropy $H$ per channel use.
. $nR = H(W) = H(W|Y^n) + I(W;Y^n) \le 1 + P_enR + nC$. Bagi $nR$. $\blacksquare$ ¦ $nR = H(W) = H(W|Y^n) + I(W;Y^n) \le 1 + P_enR + nC$. Divide by $nR$. $\blacksquare$
. $H < C$: kompres ke sedikit di atas $H$ (AEP), kirim dengan kode berlaju di bawah $C$. $H > C$: barisan tipikalnya ada $2^{nH}$, hampir sama mungkin, jadi pesan berlaju $H$, dan galatnya nggak bisa ke 0, dengan skema gabungan sekalipun. ¦ $H < C$: compress to just above $H$ (AEP) and send with a code of rate below $C$. $H > C$: there are $2^{nH}$ nearly equally likely typical sequences, a message of rate $H$, and the error cannot go to 0, not even with a joint scheme.
}
? BSC dengan $p = 0.11$? ¦ A BSC with $p = 0.11$?
+ Setengah bit per pemakaian ¦ Half a bit per use
- 0.89 bit
- 0.11 bit
- 1 bit
^ $h(0.11) = 0.4999$.
? Pita digandakan, daya tetap, SNR awal sangat tinggi. $C$? ¦ Twice the bandwidth, same power, very high initial SNR. $C$?
+ Hampir dua kali ¦ Nearly doubles
- Tetap ¦ Unchanged
- Naik 1 bit/s ¦ Rises by 1 bit/s
- Setengah ¦ Halves
^ Logaritmanya hanya turun 1. ¦ The logarithm only drops by 1.
? SNR naik 3 dB di SNR tinggi. $C$ naik? ¦ 3 dB more SNR at high SNR. $C$ rises by?
+ $W$ bit/s ¦ $W$ bits/s
- Dua kali ¦ A factor of two
- 3 bit/s ¦ 3 bits/s
- Nggak naik ¦ Nothing
^ Satu bit per simbol kompleks. ¦ One bit per complex symbol.
? $R > C$ artinya? ¦ $R > C$ means?
+ Galatnya nggak bisa dibuat kecil dengan kode apa pun ¦ No code can make the error small
- Butuh kode lebih panjang ¦ A longer code is needed
- Butuh komputer lebih cepat ¦ A faster computer is needed
- Galatnya tepat 1 ¦ The error is exactly 1
^ $P_e \ge 1 - \frac CR$.
? Masukan yang mencapai kapasitas kanal Gauss? ¦ The input that reaches the capacity of the Gaussian channel?
+ Bersebaran Gauss ¦ Gaussian distributed
- $\pm1$
- QAM persegi ¦ Square QAM
- Rata ¦ Uniform
^ QAM rata kehilangan sampai 1.53 dB: bola lawan kubus lagi. ¦ Uniform QAM loses up to 1.53 dB: ball against cube again.
? Kode acak dipakai di bukti karena? ¦ Random codes appear in the proof because?
+ Rata-ratanya mudah dihitung, dan pasti ada yang sebaik rata-rata ¦ Their mean is easy to work out, and some code is at least that good
- Terbaik di praktik ¦ They are best in practice
- Mudah diurai ¦ They are easy to decode
- Mengacak deraunya ¦ They randomise the noise
^ Metode probabilistik. ¦ The probabilistic method.
`),
];
