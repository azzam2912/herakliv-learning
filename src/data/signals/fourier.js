// Signals and systems, Fourier analysis. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const FOURIER = [
lesson('deret-fourier', 'fourier', 'Deret Fourier ¦ Fourier series', 'Sinyal periodik sebagai jumlah harmonik, kenapa itu hampiran terbaik, dan kenapa ada lonjakan 9% yang nggak mau hilang. ¦ Periodic signals as sums of harmonics, why that is the best approximation, and the 9% overshoot that refuses to go away.', String.raw`
. Di materi 4 kita lihat bahwa sistem LTI mengubah $e^{j\omega t}$ jadi $H(j\omega)\,e^{j\omega t}$, nggak lebih. Jadi kalau sinyal periodik bisa ditulis sebagai jumlah eksponensial, keluarannya langsung ketemu. Fourier mengklaim di tahun 1807 bahwa itu **selalu** bisa, bahkan untuk sinyal yang melompat. Lagrange nggak percaya. Keduanya punya alasan yang bagus. ¦ In lesson 4 we saw that an LTI system turns $e^{j\omega t}$ into $H(j\omega)\,e^{j\omega t}$ and nothing more. So if a periodic signal can be written as a sum of exponentials, the output follows at once. In 1807 Fourier claimed this is **always** possible, even for signals with jumps. Lagrange did not believe it. Both had good reasons.
# Rumusnya ¦ The formulas
= x(t) = \sum_{k=-\infty}^{\infty} a_k\,e^{jk\omega_0t} \qquad a_k = \frac1T\int_T x(t)\,e^{-jk\omega_0t}\,dt, \qquad \omega_0 = \frac{2\pi}{T}
. $a_0$ rata-rata sinyal. $a_{\pm1}$ frekuensi dasar, $a_{\pm k}$ harmonik ke-$k$. Untuk $x$ real, $a_{-k} = a_k^*$, dan pasangannya bergabung jadi $2|a_k|\cos(k\omega_0t + \angle a_k)$. Integralnya boleh diambil di periode mana saja, jadi pilih yang paling mudah. ¦ $a_0$ is the average of the signal. $a_{\pm1}$ is the fundamental, $a_{\pm k}$ the $k$-th harmonic. For real $x$, $a_{-k} = a_k^*$, and each pair combines into $2|a_k|\cos(k\omega_0t + \angle a_k)$. The integral may be taken over any period, so pick the easiest one.
{! Eksponensial harmonik saling tegak lurus, dan dari situ rumus $a_k$ keluar. ¦ Harmonic exponentials are orthogonal, and the formula for $a_k$ follows.
. **Asumsi:** deretnya konvergen ke $x$ cukup baik sehingga integral dan jumlah boleh ditukar (misalnya konvergen seragam, atau dalam arti kuadrat rata-rata). ¦ **Assumption:** the series converges to $x$ well enough to swap integral and sum (for example uniformly, or in mean square).
. Untuk bilangan bulat $k \ne m$, karena $e^{j(k-m)2\pi} = 1$: ¦ For integers $k \ne m$, because $e^{j(k-m)2\pi} = 1$:
= \frac1T\int_0^T e^{jk\omega_0t}\,e^{-jm\omega_0t}\,dt = \frac{e^{j(k-m)2\pi} - 1}{j(k-m)2\pi} = 0
. Untuk $k = m$ integrannya 1 dan hasilnya 1. Jadi mereka seperti vektor basis satuan, dengan $\langle f, g\rangle = \frac1T\int_T f\,g^*\,dt$ sebagai perkalian titik. ¦ For $k = m$ the integrand is 1 and so is the result. So they behave like unit basis vectors, with $\langle f, g\rangle = \frac1T\int_T f\,g^*\,dt$ as the dot product.
. Kalikan $x = \sum a_ke^{jk\omega_0t}$ dengan $e^{-jm\omega_0t}$ dan rata-ratakan. Semua suku lenyap kecuali $k = m$, tersisa $a_m$. $\blacksquare$ ¦ Multiply $x = \sum a_ke^{jk\omega_0t}$ by $e^{-jm\omega_0t}$ and average. Every term vanishes except $k = m$, leaving $a_m$. $\blacksquare$
. **Batas berlakunya:** ini membuktikan bahwa **kalau** deretnya ada, koefisiennya pasti ini. Bahwa deretnya konvergen adalah pernyataan lain. Syarat Dirichlet (variasi terbatas dalam satu periode) menjaminnya, dan di titik lompat deretnya menuju **titik tengah** lompatan. ¦ **Where it stops:** this proves that **if** the series exists, its coefficients must be these. That it converges is a separate statement. Dirichlet's conditions (bounded variation in one period) guarantee it, and at a jump the series tends to the **midpoint** of the jump.
}
{= Gelombang kotak: $x = 1$ untuk $|t| < T_1$ dan 0 di sisa periode $T$. Cari $a_k$. ¦ A square wave: $x = 1$ for $|t| < T_1$ and 0 over the rest of the period $T$. Find $a_k$.
= a_k = \frac1T\int_{-T_1}^{T_1}e^{-jk\omega_0t}\,dt = \frac{2\sin(k\omega_0T_1)}{k\omega_0T} = \frac{\sin(k\omega_0T_1)}{k\pi}, \qquad a_0 = \frac{2T_1}{T}
. Dengan duty cycle 50% ($T_1 = T/4$): $a_k = \frac{\sin(k\pi/2)}{k\pi}$, jadi harmonik genap hilang dan yang ganjil $\frac1\pi, -\frac1{3\pi}, \frac1{5\pi}, \dots$ ¦ With a 50% duty cycle ($T_1 = T/4$): $a_k = \frac{\sin(k\pi/2)}{k\pi}$, so even harmonics vanish and the odd ones are $\frac1\pi, -\frac1{3\pi}, \frac1{5\pi}, \dots$
. Dengan duty cycle 1/3, harmonik ke-3, 6, 9 yang hilang. Aturan umumnya: duty cycle $1/m$ menghapus setiap harmonik kelipatan $m$. Inverter daya memakai trik ini untuk membuang harmonik ketiga. ¦ With a duty cycle of 1/3 it is harmonics 3, 6, 9 that vanish. In general a duty cycle of $1/m$ removes every multiple of $m$. Power inverters use this trick to get rid of the third harmonic.
}
# Hampiran terbaik dan Parseval ¦ Best approximation and Parseval
{! Di antara semua jumlah harmonik $\sum_{-N}^{N}c_ke^{jk\omega_0t}$, galat kuadrat rata-rata terkecil dicapai oleh $c_k = a_k$. ¦ Among all sums $\sum_{-N}^{N}c_ke^{jk\omega_0t}$, the smallest mean squared error is reached by $c_k = a_k$.
. **Asumsi:** $x$ punya daya berhingga di satu periode. ¦ **Assumption:** $x$ has finite power over one period.
. Tulis galat $\varepsilon = \frac1T\int_T\left|x - \sum c_ke^{jk\omega_0t}\right|^2dt$. Jabarkan kuadratnya dan pakai ketegaklurusan: ¦ Write the error $\varepsilon = \frac1T\int_T\left|x - \sum c_ke^{jk\omega_0t}\right|^2dt$. Expand the square and use orthogonality:
= \varepsilon = \frac1T\int_T|x|^2dt - \sum_{-N}^{N}\left(c_k^*a_k + c_ka_k^*\right) + \sum_{-N}^{N}|c_k|^2
= = \frac1T\int_T|x|^2dt - \sum_{-N}^{N}|a_k|^2 + \sum_{-N}^{N}|c_k - a_k|^2
. Hanya suku terakhir yang bergantung pada pilihan kita. Suku itu nggak negatif, dan nol tepat saat $c_k = a_k$. $\blacksquare$ ¦ Only the last term depends on our choice. It is never negative, and it is zero exactly when $c_k = a_k$. $\blacksquare$
. **Bonus.** Karena $\varepsilon \ge 0$, $\sum_{-N}^{N}|a_k|^2 \le \frac1T\int|x|^2$ (Bessel). Kalau galatnya menuju nol, jadilah **Parseval**: ¦ **Bonus.** Since $\varepsilon \ge 0$, $\sum_{-N}^{N}|a_k|^2 \le \frac1T\int|x|^2$ (Bessel). If the error tends to zero this becomes **Parseval's relation**:
= \frac1T\int_T|x(t)|^2dt = \sum_{k=-\infty}^{\infty}|a_k|^2
. **Batas berlakunya:** "terbaik" di sini berarti kuadrat rata-rata. Untuk galat **puncak** terkecil jawabannya lain, dan fenomena Gibbs di bawah menunjukkan betapa jauh bedanya. ¦ **Where it stops:** "best" here means in mean square. For the smallest **peak** error the answer is different, and the Gibbs phenomenon below shows how different.
}
. Menaikkan $N$ nggak mengubah koefisien yang sudah ada. Itu keuntungan besar basis tegak lurus: hampiran bisa diperhalus tanpa mengulang dari awal. ¦ Raising $N$ does not change the coefficients already found. That is the great advantage of an orthogonal basis: the approximation can be refined without starting over.
# Fenomena Gibbs ¦ The Gibbs phenomenon
& gibbs Gelombang kotak dan jumlah $N$ harmonik ganjil pertamanya. Lonjakannya makin sempit, tapi tingginya tetap. ¦ A square wave and the sum of its first $N$ odd harmonics. The overshoot gets narrower, but not lower.
{! Untuk gelombang kotak $\pm1$, puncak jumlah parsialnya menuju $\frac2\pi\int_0^\pi\frac{\sin u}{u}\,du \approx 1.179$, bukan 1. ¦ For a $\pm1$ square wave, the peak of the partial sums tends to $\frac2\pi\int_0^\pi\frac{\sin u}{u}\,du \approx 1.179$, not 1.
. **Asumsi:** gelombang kotak ganjil, $x = \mathrm{sgn}(\sin\theta)$, dengan $N$ harmonik ganjil. ¦ **Assumption:** the odd square wave $x = \mathrm{sgn}(\sin\theta)$ with $N$ odd harmonics.
. $S_N(\theta) = \frac4\pi\sum_{m=1}^{N}\frac{\sin(2m-1)\theta}{2m-1}$. Turunkan, lalu jumlahkan deret kosinusnya: ¦ $S_N(\theta) = \frac4\pi\sum_{m=1}^{N}\frac{\sin(2m-1)\theta}{2m-1}$. Differentiate and sum the cosines:
= S_N'(\theta) = \frac4\pi\sum_{m=1}^{N}\cos(2m-1)\theta = \frac{2}{\pi}\,\frac{\sin 2N\theta}{\sin\theta}
. Puncak pertama setelah 0 ada di $2N\theta = \pi$. Masukkan ke $S_N$: ¦ The first peak after 0 is at $2N\theta = \pi$. Substitute into $S_N$:
= S_N\!\left(\tfrac{\pi}{2N}\right) = \frac2\pi\sum_{m=1}^{N}\frac{\sin\left((2m-1)\frac{\pi}{2N}\right)}{(2m-1)\frac{\pi}{2N}}\cdot\frac{\pi}{N}
. Itu jumlah Riemann (aturan titik tengah, lebar $\pi/N$) untuk $\frac2\pi\int_0^\pi\frac{\sin u}{u}du = \frac2\pi(1.8519) = 1.179$. Lonjakannya 0.179 di atas 1, yaitu sekitar **8.95% dari tinggi lompatan** 2. $\blacksquare$ ¦ That is a Riemann sum (midpoint rule, width $\pi/N$) for $\frac2\pi\int_0^\pi\frac{\sin u}{u}du = \frac2\pi(1.8519) = 1.179$. The overshoot is 0.179 above 1, about **8.95% of the jump** of 2. $\blacksquare$
. **Batas berlakunya:** nggak ada kontradiksi dengan konvergensi. Untuk $\theta$ **tetap**, $S_N(\theta) \to 1$, karena puncaknya bergeser ke $0$. Konvergensinya titik demi titik, bukan seragam. Untuk sinyal tanpa lompatan, Gibbs nggak muncul. ¦ **Where it stops:** there is no contradiction with convergence. For a **fixed** $\theta$, $S_N(\theta) \to 1$, because the peak moves towards $0$. Convergence is pointwise, not uniform. For signals without jumps there is no Gibbs effect.
}
# Membaca spektrum ¦ Reading a spectrum
* **Lompatan** membuat $|a_k|$ turun seperti $1/k$. **Sudut** (turunannya melompat) memberi $1/k^2$. Makin mulus, makin cepat turunnya. ¦ A **jump** makes $|a_k|$ fall like $1/k$. A **corner** (a jump in the derivative) gives $1/k^2$. The smoother the signal, the faster the fall.
* **Turunan:** $x' \to jk\omega_0a_k$. Sering lebih mudah menghitung koefisien $x'$ atau $x''$ dulu, yang tinggal berisi impuls. ¦ **Derivative:** $x' \to jk\omega_0a_k$. It is often easier to find the coefficients of $x'$ or $x''$ first, which contain only impulses.
* **Geser:** $x(t - t_0) \to a_ke^{-jk\omega_0t_0}$. Besarnya tetap, hanya fasenya berubah. ¦ **Shift:** $x(t - t_0) \to a_ke^{-jk\omega_0t_0}$. The magnitudes stay, only the phase changes.
{= Gelombang kotak $\pm1$ berperiode $T$ masuk ke low-pass RC dengan $\omega_0RC = 1$. Berapa amplitudo harmonik ke-1 dan ke-3 di keluaran, dan berapa persen daya keluaran ada di harmonik ke-1? ¦ A $\pm1$ square wave of period $T$ enters an RC low-pass with $\omega_0RC = 1$. What are the amplitudes of harmonics 1 and 3 at the output, and what percentage of the output power is in harmonic 1?
. Masukan: amplitudo harmonik $\frac{4}{k\pi}$ untuk $k$ ganjil. Tiap harmonik dikalikan $|H| = \frac{1}{\sqrt{1 + k^2}}$. ¦ Input: harmonic amplitudes $\frac{4}{k\pi}$ for odd $k$. Each is multiplied by $|H| = \frac{1}{\sqrt{1 + k^2}}$.
. $k=1$: $1.2732/\sqrt2 = 0.9003$. $k=3$: $0.4244/\sqrt{10} = 0.1342$. ¦ $k=1$: $1.2732/\sqrt2 = 0.9003$. $k=3$: $0.4244/\sqrt{10} = 0.1342$.
. Daya total keluaran, dengan $\sum_{k\,\text{ganjil}}\frac{1}{k^2} = \frac{\pi^2}{8}$ dan $\sum_{k\,\text{ganjil}}\frac{1}{1+k^2} = \frac\pi4\tanh\frac\pi2$: ¦ Total output power, with $\sum_{k\,\text{odd}}\frac{1}{k^2} = \frac{\pi^2}{8}$ and $\sum_{k\,\text{odd}}\frac{1}{1+k^2} = \frac\pi4\tanh\frac\pi2$:
= P = \sum_{k\,\text{odd}}\frac{8}{\pi^2k^2(1+k^2)} = \frac{8}{\pi^2}\left(\frac{\pi^2}{8} - \frac\pi4\tanh\frac\pi2\right) = 1 - \frac2\pi\tanh\frac\pi2 = 0.4161
. Harmonik ke-1: $\tfrac12(0.9003)^2 = 0.4053$, atau **97.4%**. Masukannya cuma $8/\pi^2 = 81\%$. Satu resistor dan satu kapasitor sudah mengubah kotak jadi hampir sinus. ¦ Harmonic 1: $\tfrac12(0.9003)^2 = 0.4053$, or **97.4%**. At the input it was only $8/\pi^2 = 81\%$. One resistor and one capacitor already turn a square into nearly a sine.
}
# Tantangan ¦ Challenges
{ Pakai Parseval pada $x(t) = t$ di $(-\pi, \pi)$ yang diulang dengan periode $2\pi$ untuk menghitung $\sum_{k=1}^{\infty}1/k^2$. Lalu cari $\sum 1/k^4$. ¦ Apply Parseval to $x(t) = t$ on $(-\pi, \pi)$, repeated with period $2\pi$, to find $\sum_{k=1}^{\infty}1/k^2$. Then find $\sum 1/k^4$.
. Integral parsial memberi $a_k = \frac{j(-1)^k}{k}$ untuk $k \neq 0$ dan $a_0 = 0$. Dayanya $\frac{1}{2\pi}\int_{-\pi}^{\pi}t^2dt = \frac{\pi^2}{3}$. ¦ Integration by parts gives $a_k = \frac{j(-1)^k}{k}$ for $k \neq 0$ and $a_0 = 0$. The power is $\frac{1}{2\pi}\int_{-\pi}^{\pi}t^2dt = \frac{\pi^2}{3}$.
= \frac{\pi^2}{3} = 2\sum_{k=1}^{\infty}\frac{1}{k^2} \quad\Rightarrow\quad \sum_{k=1}^{\infty}\frac1{k^2} = \frac{\pi^2}{6}
. Untuk pangkat 4 pakai $x(t) = t^2$: $a_0 = \frac{\pi^2}{3}$ dan $a_k = \frac{2(-1)^k}{k^2}$. Parseval: $\frac{\pi^4}{5} = \frac{\pi^4}{9} + 8\sum\frac1{k^4}$, jadi $\sum\frac{1}{k^4} = \frac{\pi^4}{90}$. ¦ For the fourth power use $x(t) = t^2$: $a_0 = \frac{\pi^2}{3}$ and $a_k = \frac{2(-1)^k}{k^2}$. Parseval: $\frac{\pi^4}{5} = \frac{\pi^4}{9} + 8\sum\frac1{k^4}$, so $\sum\frac{1}{k^4} = \frac{\pi^4}{90}$.
}
{ Buktikan bahwa $x(t + T/2) = -x(t)$ jika dan hanya jika semua harmonik genap nol. Apa artinya untuk penguat push-pull? ¦ Prove that $x(t + T/2) = -x(t)$ if and only if all even harmonics are zero. What does this mean for a push-pull amplifier?
. Geser $T/2$ mengalikan $a_k$ dengan $e^{jk\omega_0T/2} = e^{jk\pi} = (-1)^k$. Karena koefisien Fourier tunggal, $x(t+T/2) = -x(t)$ setara dengan $(-1)^ka_k = -a_k$ untuk semua $k$. Untuk $k$ ganjil itu selalu benar. Untuk $k$ genap itu berarti $a_k = 0$. $\blacksquare$ ¦ A shift by $T/2$ multiplies $a_k$ by $e^{jk\omega_0T/2} = e^{jk\pi} = (-1)^k$. Since Fourier coefficients are unique, $x(t+T/2) = -x(t)$ is equivalent to $(-1)^ka_k = -a_k$ for all $k$. For odd $k$ this always holds. For even $k$ it means $a_k = 0$. $\blacksquare$
. Penguat push-pull memperlakukan setengah gelombang positif dan negatif dengan cara yang sama, jadi kurvanya ganjil: $f(-v) = -f(v)$. Masukan sinus memenuhi $x(t+T/2) = -x(t)$, jadi keluarannya juga. Distorsi genapnya hilang tanpa filter apa pun. ¦ A push-pull amplifier treats the positive and negative halves alike, so its curve is odd: $f(-v) = -f(v)$. A sine input satisfies $x(t+T/2) = -x(t)$, and so does the output. Even-order distortion vanishes without any filter.
}
{ **Ketaksamaan isoperimetri.** Kurva tertutup mulus sepanjang $2\pi$ melingkupi luas $A$. Buktikan $A \le \pi$ dengan deret Fourier, dan kapan sama dengan. ¦ **The isoperimetric inequality.** A smooth closed curve of length $2\pi$ encloses area $A$. Prove $A \le \pi$ with Fourier series, and say when equality holds.
. Parametrikan dengan panjang busur sebagai bilangan kompleks $z(s) = x + jy$, berperiode $2\pi$, dengan $|z'(s)| = 1$. Tulis $z = \sum a_ke^{jks}$. ¦ Parametrise by arc length as a complex number $z(s) = x + jy$ of period $2\pi$, with $|z'(s)| = 1$. Write $z = \sum a_ke^{jks}$.
. Parseval untuk $z'$: $1 = \frac{1}{2\pi}\int|z'|^2ds = \sum k^2|a_k|^2$. ¦ Parseval for $z'$: $1 = \frac{1}{2\pi}\int|z'|^2ds = \sum k^2|a_k|^2$.
. Luas dari teorema Green: $A = \tfrac12\int(x\,y' - y\,x')\,ds = \tfrac12\mathrm{Im}\int z^*z'\,ds = \pi\sum k|a_k|^2$. ¦ Area from Green's theorem: $A = \tfrac12\int(x\,y' - y\,x')\,ds = \tfrac12\mathrm{Im}\int z^*z'\,ds = \pi\sum k|a_k|^2$.
= \pi - A = \pi\sum_k(k^2 - k)\,|a_k|^2 \ge 0
. karena $k^2 - k \ge 0$ untuk setiap bilangan bulat. Sama dengan hanya kalau $a_k = 0$ kecuali $k = 0, 1$, yaitu $z = a_0 + a_1e^{js}$: **lingkaran**. $\blacksquare$ ¦ because $k^2 - k \ge 0$ for every integer. Equality needs $a_k = 0$ except for $k = 0, 1$, that is, $z = a_0 + a_1e^{js}$: a **circle**. $\blacksquare$
}
? $x(t) = 3 + 4\cos(2t) - 2\sin(6t)$. Berapa $a_3$, dengan $\omega_0 = 2$? ¦ $x(t) = 3 + 4\cos(2t) - 2\sin(6t)$. What is $a_3$, with $\omega_0 = 2$?
+ $j$
- $-j$
- $-2$
- $2$
^ $-2\sin6t = -2\cdot\frac{e^{j6t} - e^{-j6t}}{2j} = j\,e^{j6t} - j\,e^{-j6t}$. ¦ $-2\sin6t = -2\cdot\frac{e^{j6t} - e^{-j6t}}{2j} = j\,e^{j6t} - j\,e^{-j6t}$.
? Daya $x$ dari soal sebelumnya? ¦ The power of the $x$ in the previous question?
+ 19
- 29
- 9
- 13
^ $9 + \tfrac{16}{2} + \tfrac42 = 19$. Parseval: $3^2 + 2(2^2) + 2(1^2)$. ¦ $9 + \tfrac{16}{2} + \tfrac42 = 19$. Parseval: $3^2 + 2(2^2) + 2(1^2)$.
? Koefisien suatu sinyal turun seperti $1/k^2$. Apa yang bisa disimpulkan? ¦ The coefficients of a signal fall like $1/k^2$. What can you conclude?
+ Sinyalnya kontinu, tapi turunannya melompat ¦ The signal is continuous, but its derivative jumps
- Sinyalnya melompat ¦ The signal has a jump
- Sinyalnya mulus tak hingga kali ¦ The signal is infinitely smooth
- Sinyalnya genap ¦ The signal is even
^ Contohnya gelombang segitiga. $1/k$ berarti lompatan. ¦ The triangle wave is an example. $1/k$ would mean a jump.
? Di titik lompat gelombang kotak dari 0 ke 1, ke mana jumlah parsial Fourier-nya menuju? ¦ At the jump of a square wave from 0 to 1, what do the Fourier partial sums tend to?
+ $\tfrac12$
- 1
- 1.09
- Nggak konvergen ¦ They do not converge
^ Selalu titik tengah lompatan. Lonjakan 9% ada di **sebelahnya**, bukan di titik itu. ¦ Always the midpoint of the jump. The 9% overshoot sits **next to** it, not at that point.
? $x(t)$ real dan genap. Koefisiennya pasti... ¦ $x(t)$ is real and even. Its coefficients are always...
+ Real dan genap ¦ Real and even
- Imajiner dan ganjil ¦ Imaginary and odd
- Real dan ganjil ¦ Real and odd
- Kompleks tanpa pola ¦ Complex without a pattern
^ Real memberi $a_{-k} = a_k^*$, genap memberi $a_{-k} = a_k$. Gabungannya $a_k = a_k^*$. ¦ Real gives $a_{-k} = a_k^*$, even gives $a_{-k} = a_k$. Together $a_k = a_k^*$.
? Duty cycle mana yang menghapus harmonik ke-5? ¦ Which duty cycle removes the 5th harmonic?
+ 40%
- 50%
- 25%
- 10%
^ Perlu $\sin(5\pi D) = 0$, jadi $5D$ harus bulat: $D = 0.2, 0.4, 0.6, 0.8$. ¦ We need $\sin(5\pi D) = 0$, so $5D$ must be an integer: $D = 0.2, 0.4, 0.6, 0.8$.
`),

lesson('transformasi-fourier', 'fourier', 'Transformasi Fourier ¦ The Fourier transform', 'Sinyal yang nggak periodik adalah sinyal periodik dengan periode tak hingga. ¦ An aperiodic signal is a periodic one with infinite period.', String.raw`
. Deret Fourier hanya untuk sinyal periodik, padahal suara, pulsa radar, dan respons impuls nggak berulang. Triknya: anggap sinyal itu **satu periode** dari sinyal periodik, lalu dorong periodenya ke tak hingga. ¦ Fourier series are only for periodic signals, but speech, radar pulses and impulse responses do not repeat. The trick: treat the signal as **one period** of a periodic signal, then push the period to infinity.
# Dari deret ke integral ¦ From series to integral
{! Pasangan transformasi Fourier muncul sebagai limit deret Fourier saat $T \to \infty$. ¦ The Fourier transform pair arises as the limit of a Fourier series as $T \to \infty$.
. **Asumsi:** $x(t)$ nol di luar $|t| < T_1$, cukup mulus, dan $T > 2T_1$. ¦ **Assumptions:** $x(t)$ is zero outside $|t| < T_1$, reasonably smooth, and $T > 2T_1$.
. Buat $\tilde x(t)$, yaitu $x$ yang diulang tiap $T$. Di $|t| < T/2$ keduanya sama. Koefisiennya ¦ Build $\tilde x(t)$, which is $x$ repeated every $T$. For $|t| < T/2$ the two agree. Its coefficients are
= a_k = \frac1T\int_{-T/2}^{T/2}\tilde x\,e^{-jk\omega_0t}dt = \frac1T\int_{-\infty}^{\infty}x(t)\,e^{-jk\omega_0t}dt = \frac1TX(jk\omega_0)
. dengan $X(j\omega) = \int x(t)e^{-j\omega t}dt$. Jadi $T a_k$ adalah **cuplikan** dari satu kurva yang nggak bergantung pada $T$. Memperbesar $T$ cuma merapatkan cuplikannya. Karena $\frac1T = \frac{\omega_0}{2\pi}$: ¦ where $X(j\omega) = \int x(t)e^{-j\omega t}dt$. So $T a_k$ are **samples** of one curve that does not depend on $T$. A larger $T$ only packs the samples closer. Since $\frac1T = \frac{\omega_0}{2\pi}$:
= \tilde x(t) = \frac{1}{2\pi}\sum_k X(jk\omega_0)\,e^{jk\omega_0t}\,\omega_0 \;\xrightarrow{\;\omega_0\to0\;}\; x(t) = \frac{1}{2\pi}\int_{-\infty}^{\infty}X(j\omega)\,e^{j\omega t}\,d\omega
. Jumlahnya adalah jumlah Riemann dengan lebar $\omega_0$. $\blacksquare$ ¦ The sum is a Riemann sum of width $\omega_0$. $\blacksquare$
. **Batas berlakunya:** limitnya butuh $X$ yang meluruh cukup cepat. Hasilnya tetap berlaku untuk semua $x$ dengan $\int|x| < \infty$ dan variasi terbatas (di titik lompat menuju titik tengah), dan untuk semua sinyal energi dalam arti kuadrat rata-rata. ¦ **Where it stops:** the limit needs $X$ to decay fast enough. The result still holds for every $x$ with $\int|x| < \infty$ and bounded variation (at jumps it gives the midpoint), and for all energy signals in the mean-square sense.
}
= X(j\omega) = \int_{-\infty}^{\infty}x(t)\,e^{-j\omega t}\,dt \qquad\qquad x(t) = \frac{1}{2\pi}\int_{-\infty}^{\infty}X(j\omega)\,e^{j\omega t}\,d\omega
. $X(j\omega)$ adalah **kerapatan**: $X(j\omega)\frac{d\omega}{2\pi}$ banyaknya eksponensial di sekitar $\omega$. Kalau $x$ dalam volt, $X$ dalam volt per hertz. Nilai di titik nol selalu cek yang bagus: $X(0) = \int x\,dt$, dan $x(0) = \frac{1}{2\pi}\int X\,d\omega$. ¦ $X(j\omega)$ is a **density**: $X(j\omega)\frac{d\omega}{2\pi}$ is the amount of exponential near $\omega$. If $x$ is in volts, $X$ is in volts per hertz. The values at zero are always a good check: $X(0) = \int x\,dt$, and $x(0) = \frac{1}{2\pi}\int X\,d\omega$.
# Pasangan yang wajib dikenal ¦ Pairs worth knowing
| $x(t)$ | $X(j\omega)$ | Catatan ¦ Note
| $\delta(t)$ | $1$ | Semua frekuensi sama kuat ¦ All frequencies equally strong
| $1$ | $2\pi\delta(\omega)$ | Satu frekuensi, yaitu nol ¦ One frequency, namely zero
| $e^{j\omega_0t}$ | $2\pi\delta(\omega - \omega_0)$ | Satu garis ¦ A single line
| $e^{-at}u(t)$ | $\frac{1}{a + j\omega}$ | $\mathrm{Re}\{a\} > 0$
| $e^{-a|t|}$ | $\frac{2a}{a^2 + \omega^2}$ | $a > 0$
| Pulsa 1 untuk $|t| < T_1$ ¦ Pulse of 1 for $|t| < T_1$ | $\frac{2\sin\omega T_1}{\omega}$ | Nol pertama di $\pi/T_1$ ¦ First zero at $\pi/T_1$
| $\frac{\sin Wt}{\pi t}$ | 1 untuk $|\omega| < W$ ¦ 1 for $|\omega| < W$ | Low-pass ideal ¦ Ideal low-pass
| $e^{-t^2/2\sigma^2}$ | $\sigma\sqrt{2\pi}\,e^{-\sigma^2\omega^2/2}$ | Gauss tetap Gauss ¦ A Gaussian stays Gaussian
| $u(t)$ | $\frac{1}{j\omega} + \pi\delta(\omega)$ | Impulsnya dari rata-rata $\tfrac12$ ¦ The impulse comes from the average $\tfrac12$
& pulsa Pulsa selebar $2T_1$ dan spektrumnya. Persempit pulsanya dan spektrumnya melebar. Hasil kali kedua lebarnya tetap. ¦ A pulse of width $2T_1$ and its spectrum. Narrow the pulse and the spectrum widens. The product of the two widths is constant.
{= Cari transformasi $x(t) = e^{-a|t|}$, lalu pakai untuk menghitung $\int_{-\infty}^{\infty}\frac{\cos\omega t}{1 + \omega^2}\,d\omega$. ¦ Find the transform of $x(t) = e^{-a|t|}$, then use it to evaluate $\int_{-\infty}^{\infty}\frac{\cos\omega t}{1 + \omega^2}\,d\omega$.
= X(j\omega) = \int_{-\infty}^{0}e^{at}e^{-j\omega t}dt + \int_0^{\infty}e^{-at}e^{-j\omega t}dt = \frac{1}{a - j\omega} + \frac{1}{a + j\omega} = \frac{2a}{a^2 + \omega^2}
. **Cek:** $X(0) = 2/a$, dan $\int e^{-a|t|}dt = 2/a$. ✓ ¦ **Check:** $X(0) = 2/a$, and $\int e^{-a|t|}dt = 2/a$. ✓
. Ambil $a = 1$ dan tulis transformasi baliknya. Bagian ganjilnya hilang: ¦ Take $a = 1$ and write the inverse transform. The odd part drops out:
= e^{-|t|} = \frac{1}{2\pi}\int_{-\infty}^{\infty}\frac{2}{1+\omega^2}\,e^{j\omega t}\,d\omega \quad\Rightarrow\quad \int_{-\infty}^{\infty}\frac{\cos\omega t}{1+\omega^2}\,d\omega = \pi e^{-|t|}
. Integral ini susah kalau diserang langsung. Biasanya butuh teorema residu. ¦ This integral is hard to attack directly. It usually takes the residue theorem.
}
# Lonceng Gauss ¦ The Gaussian
{! Transformasi $e^{-t^2/2}$ adalah $\sqrt{2\pi}\,e^{-\omega^2/2}$: bentuknya nggak berubah. ¦ The transform of $e^{-t^2/2}$ is $\sqrt{2\pi}\,e^{-\omega^2/2}$: the shape does not change.
. **Asumsi:** turunan boleh masuk ke dalam integral, karena $t\,e^{-t^2/2}$ terintegralkan. ¦ **Assumption:** the derivative may move inside the integral, because $t\,e^{-t^2/2}$ is integrable.
. Turunkan $X(j\omega) = \int e^{-t^2/2}e^{-j\omega t}dt$ terhadap $\omega$, lalu integral parsial memakai $-t\,e^{-t^2/2} = \frac{d}{dt}e^{-t^2/2}$: ¦ Differentiate $X(j\omega) = \int e^{-t^2/2}e^{-j\omega t}dt$ with respect to $\omega$, then integrate by parts using $-t\,e^{-t^2/2} = \frac{d}{dt}e^{-t^2/2}$:
= \frac{dX}{d\omega} = j\int\left(-t\,e^{-t^2/2}\right)e^{-j\omega t}dt = -j\int e^{-t^2/2}\,(-j\omega)\,e^{-j\omega t}dt = -\omega X
. Persamaan orde satu ini punya solusi $X(j\omega) = X(0)\,e^{-\omega^2/2}$, dan $X(0) = \int e^{-t^2/2}dt = \sqrt{2\pi}$. $\blacksquare$ ¦ This first-order equation has the solution $X(j\omega) = X(0)\,e^{-\omega^2/2}$, and $X(0) = \int e^{-t^2/2}dt = \sqrt{2\pi}$. $\blacksquare$
. **Batas berlakunya:** rumus ini juga benar untuk $\sigma^2$ kompleks dengan $\mathrm{Re}\{\sigma^2\} > 0$. Versi itu dipakai untuk pulsa laser yang melebar di serat optik dan untuk paket gelombang kuantum. ¦ **Where it stops:** the formula also holds for complex $\sigma^2$ with $\mathrm{Re}\{\sigma^2\} > 0$. That version describes laser pulses spreading in optical fibre and quantum wave packets.
}
# Sinyal periodik juga boleh ¦ Periodic signals are welcome too
. Dengan impuls, transformasi Fourier mencakup deret Fourier. Sinyal periodik punya spektrum berupa garis: ¦ With impulses, the Fourier transform includes the Fourier series. A periodic signal has a line spectrum:
= x(t) = \sum_k a_ke^{jk\omega_0t} \quad\longleftrightarrow\quad X(j\omega) = \sum_k 2\pi a_k\,\delta(\omega - k\omega_0)
. Yang paling penting adalah deret impuls. Semua koefisiennya $a_k = 1/T$, jadi transformasinya deret impuls juga: ¦ The most important case is the impulse train. All its coefficients are $a_k = 1/T$, so its transform is an impulse train as well:
= \sum_n\delta(t - nT) \quad\longleftrightarrow\quad \frac{2\pi}{T}\sum_k\delta\!\left(\omega - \frac{2\pi k}{T}\right)
. Rapat di waktu berarti renggang di frekuensi. Ini akan jadi inti bukti teorema sampling. ¦ Dense in time means sparse in frequency. This will be the heart of the sampling theorem.
{= Cari transformasi $x(t) = \cos(\omega_0t)$ yang hanya menyala selama $|t| < T_1$. Berapa lebar garisnya? ¦ Find the transform of $x(t) = \cos(\omega_0t)$ that is on only for $|t| < T_1$. How wide is its line?
. Tulis kosinus sebagai dua eksponensial. Tiap eksponensial menggeser spektrum pulsa: ¦ Write the cosine as two exponentials. Each one shifts the spectrum of the pulse:
= X(j\omega) = \frac{\sin(\omega-\omega_0)T_1}{\omega-\omega_0} + \frac{\sin(\omega+\omega_0)T_1}{\omega+\omega_0}
. Dua puncak setinggi kira-kira $T_1$ di $\pm\omega_0$, dengan nol pertama sejauh $\pi/T_1$ dari puncaknya. Jadi lebar garis utamanya $2\pi/T_1$. ¦ Two peaks of height about $T_1$ at $\pm\omega_0$, with the first zeros $\pi/T_1$ away. So the main line has width $2\pi/T_1$.
. Akibat praktisnya: untuk membedakan nada 440 Hz dan 441 Hz kamu harus mendengarkan sekitar satu detik. Nggak ada algoritma yang bisa melewati batas ini tanpa asumsi tambahan. ¦ The practical consequence: to tell 440 Hz from 441 Hz you must listen for about one second. No algorithm gets around this without extra assumptions.
}
# Tantangan ¦ Challenges
{ Hitung $\displaystyle\int_{-\infty}^{\infty}\frac{\sin t}{t}\,dt$ tanpa kalkulus kompleks. ¦ Evaluate $\displaystyle\int_{-\infty}^{\infty}\frac{\sin t}{t}\,dt$ without complex analysis.
. Pulsa dengan $T_1 = 1$ punya $X(j\omega) = \frac{2\sin\omega}{\omega}$. Di $t = 0$ pulsanya kontinu dan bernilai 1, jadi rumus baliknya memberi ¦ The pulse with $T_1 = 1$ has $X(j\omega) = \frac{2\sin\omega}{\omega}$. At $t = 0$ the pulse is continuous and equals 1, so the inverse formula gives
= 1 = \frac{1}{2\pi}\int_{-\infty}^{\infty}\frac{2\sin\omega}{\omega}\,d\omega \quad\Rightarrow\quad \int_{-\infty}^{\infty}\frac{\sin\omega}{\omega}\,d\omega = \pi
. Di $t = \pm1$ (tepi pulsa) rumus yang sama memberi $\frac{1}{\pi}\int\frac{\sin\omega\cos\omega}{\omega}d\omega = \frac1\pi\cdot\frac\pi2 = \tfrac12$: titik tengah lompatan, sesuai teori. ¦ At $t = \pm1$ (the edge of the pulse) the same formula gives $\frac{1}{\pi}\int\frac{\sin\omega\cos\omega}{\omega}d\omega = \frac1\pi\cdot\frac\pi2 = \tfrac12$: the midpoint of the jump, as the theory says.
}
{ Cari transformasi $x(t) = \frac{1}{1+t^2}$ tanpa menghitung integral apa pun. ¦ Find the transform of $x(t) = \frac{1}{1+t^2}$ without computing any integral.
. Kedua rumus transformasi hampir sama. Kalau $x(t) \leftrightarrow X(j\omega)$, tukar nama variabel di rumus balik dan ganti $t \to -\omega$: $X(jt) \leftrightarrow 2\pi x(-\omega)$. Ini **dualitas**. ¦ The two transform formulas are nearly the same. If $x(t) \leftrightarrow X(j\omega)$, swap the names of the variables in the inverse formula and replace $t \to -\omega$: $X(jt) \leftrightarrow 2\pi x(-\omega)$. This is **duality**.
. Dari $e^{-|t|} \leftrightarrow \frac{2}{1+\omega^2}$: $\frac{2}{1+t^2} \leftrightarrow 2\pi e^{-|\omega|}$, jadi $\frac{1}{1+t^2} \leftrightarrow \pi e^{-|\omega|}$. ¦ From $e^{-|t|} \leftrightarrow \frac{2}{1+\omega^2}$: $\frac{2}{1+t^2} \leftrightarrow 2\pi e^{-|\omega|}$, so $\frac{1}{1+t^2} \leftrightarrow \pi e^{-|\omega|}$.
. **Cek:** $X(0) = \int\frac{dt}{1+t^2} = \pi$. ✓ ¦ **Check:** $X(0) = \int\frac{dt}{1+t^2} = \pi$. ✓
}
{ Turunkan $u(t) \leftrightarrow \frac{1}{j\omega} + \pi\delta(\omega)$ dengan hati-hati, dan jelaskan kenapa $\frac{1}{j\omega}$ saja salah. ¦ Derive $u(t) \leftrightarrow \frac{1}{j\omega} + \pi\delta(\omega)$ with care, and explain why $\frac{1}{j\omega}$ alone is wrong.
. Tulis $u(t) = \tfrac12 + \tfrac12\mathrm{sgn}(t)$. Suku pertama memberi $\pi\delta(\omega)$. ¦ Write $u(t) = \tfrac12 + \tfrac12\mathrm{sgn}(t)$. The first term gives $\pi\delta(\omega)$.
. Untuk sgn, ambil limit $a \to 0^+$ dari $e^{-at}u(t) - e^{at}u(-t)$: ¦ For sgn, take the limit $a \to 0^+$ of $e^{-at}u(t) - e^{at}u(-t)$:
= \frac{1}{a+j\omega} - \frac{1}{a-j\omega} = \frac{-2j\omega}{a^2+\omega^2} \to \frac{2}{j\omega}
. Jumlahnya $\pi\delta(\omega) + \frac{1}{j\omega}$. Kalau impulsnya dibuang, yang kamu punya adalah transformasi $\tfrac12\mathrm{sgn}(t)$. Turunannya sama-sama $\delta(t)$, jadi sifat turunan nggak bisa membedakan keduanya: konstanta hilang saat diturunkan. ¦ The sum is $\pi\delta(\omega) + \frac{1}{j\omega}$. Drop the impulse and what you have is the transform of $\tfrac12\mathrm{sgn}(t)$. Both have derivative $\delta(t)$, so the derivative property cannot tell them apart: a constant is lost in differentiation.
. Coba juga jalan pintas yang salah: limit langsung $\frac{1}{a+j\omega}$ terlihat menuju $\frac{1}{j\omega}$, tapi bagian realnya $\frac{a}{a^2+\omega^2}$ punya luas $\pi$ untuk setiap $a$. Luas itulah yang menjadi impuls. ¦ Try the wrong shortcut too: $\frac{1}{a+j\omega}$ seems to tend to $\frac{1}{j\omega}$, but its real part $\frac{a}{a^2+\omega^2}$ has area $\pi$ for every $a$. That area is what becomes the impulse.
}
? $x(t)$ pulsa 1 untuk $|t| < 2$. Berapa $X(0)$? ¦ $x(t)$ is a pulse of 1 for $|t| < 2$. What is $X(0)$?
+ 4
- 2
- 1
- $2\pi$
^ $X(0)$ adalah luas $x$. ¦ $X(0)$ is the area of $x$.
? Spektrum pulsa punya nol pertama di 1 MHz. Kira-kira berapa lebar pulsanya? ¦ The spectrum of a pulse has its first zero at 1 MHz. How wide is the pulse?
+ 1 µs
- 2 µs
- 0.5 µs
- 6.28 µs
^ $\omega = \pi/T_1$ berarti $f = \frac{1}{2T_1}$, kebalikan dari lebar penuhnya. ¦ $\omega = \pi/T_1$ means $f = \frac{1}{2T_1}$, the inverse of the full width.
? Transformasi $e^{-3t}u(t)$ di $\omega = 3$ punya fase... ¦ The transform of $e^{-3t}u(t)$ at $\omega = 3$ has phase...
+ $-45°$
- $45°$
- $-90°$
- $0°$
^ $\frac{1}{3+3j}$, dan pembaginya bersudut $+45°$. ¦ $\frac{1}{3+3j}$, whose denominator has angle $+45°$.
? $X(j\omega) = 2\pi\delta(\omega - 5) + 2\pi\delta(\omega + 5)$. Apa $x(t)$? ¦ $X(j\omega) = 2\pi\delta(\omega - 5) + 2\pi\delta(\omega + 5)$. What is $x(t)$?
+ $2\cos5t$
- $\cos5t$
- $2\sin5t$
- $\frac{1}{\pi}\cos5t$
^ $e^{j5t} + e^{-j5t}$. ¦ $e^{j5t} + e^{-j5t}$.
? Deret impuls dengan jarak 1 ms. Berapa jarak garis spektrumnya? ¦ An impulse train with spacing 1 ms. How far apart are its spectral lines?
+ 1 kHz
- 1 ms
- 500 Hz
- 6.28 kHz
^ $\frac{2\pi}{T}$ rad/s sama dengan $\frac1T$ Hz. ¦ $\frac{2\pi}{T}$ rad/s equals $\frac1T$ Hz.
? Sinyal mana yang **nggak** punya transformasi Fourier, bahkan dengan bantuan impuls? ¦ Which signal has **no** Fourier transform, even with impulses allowed?
+ $e^{2t}u(t)$
- $\cos 7t$
- $u(t)$
- $\frac{\sin t}{t}$
^ Pertumbuhan eksponensial nggak bisa diredam oleh $e^{-j\omega t}$. Di sinilah transformasi Laplace masuk. ¦ Exponential growth cannot be tamed by $e^{-j\omega t}$. This is where the Laplace transform comes in.
`),

lesson('sifat-fourier', 'fourier', 'Sifat transformasi Fourier ¦ Properties of the Fourier transform', 'Teorema konvolusi, Parseval, dan ketidakpastian waktu-frekuensi, dibuktikan dan dipakai menghitung. ¦ The convolution theorem, Parseval, and time-frequency uncertainty, proved and put to work.', String.raw`
. Transformasi Fourier jarang dihitung dari integralnya. Biasanya kamu mulai dari beberapa pasangan dasar dan menyusun sisanya lewat sifat. Tiga sifat di antaranya begitu dalam sehingga mengubah cara berpikir: konvolusi jadi perkalian, energi tetap, dan lebar waktu kali lebar frekuensi punya batas bawah. ¦ Fourier transforms are rarely computed from the integral. You start from a few basic pairs and build the rest with properties. Three of them are deep enough to change how you think: convolution becomes multiplication, energy is conserved, and duration times bandwidth has a lower limit.
# Tabel sifat ¦ Table of properties
| Sifat ¦ Property | Waktu ¦ Time | Frekuensi ¦ Frequency
| Geser waktu ¦ Time shift | $x(t - t_0)$ | $e^{-j\omega t_0}X(j\omega)$
| Geser frekuensi ¦ Frequency shift | $e^{j\omega_0t}x(t)$ | $X(j(\omega - \omega_0))$
| Skala ¦ Scaling | $x(at)$ | $\frac{1}{|a|}X\!\left(\frac{j\omega}{a}\right)$
| Turunan ¦ Derivative | $\frac{dx}{dt}$ | $j\omega X(j\omega)$
| Turunan frekuensi ¦ Frequency derivative | $t\,x(t)$ | $j\frac{dX}{d\omega}$
| Integral ¦ Integral | $\int_{-\infty}^{t}x\,d\tau$ | $\frac{X(j\omega)}{j\omega} + \pi X(0)\delta(\omega)$
| Konvolusi ¦ Convolution | $x * h$ | $X(j\omega)H(j\omega)$
| Perkalian ¦ Multiplication | $x(t)\,p(t)$ | $\frac{1}{2\pi}X * P$
| Dualitas ¦ Duality | $X(jt)$ | $2\pi x(-\omega)$
| Parseval ¦ Parseval | $\int|x|^2dt$ | $\frac{1}{2\pi}\int|X|^2d\omega$
. Untuk $x$ real: $X(-j\omega) = X^*(j\omega)$, jadi besarnya genap dan fasenya ganjil. Cukup gambar frekuensi positif. ¦ For real $x$: $X(-j\omega) = X^*(j\omega)$, so the magnitude is even and the phase is odd. Positive frequencies are enough.
# Teorema konvolusi ¦ The convolution theorem
{! $y = x * h$ di waktu berarti $Y(j\omega) = X(j\omega)H(j\omega)$ di frekuensi. ¦ $y = x * h$ in time means $Y(j\omega) = X(j\omega)H(j\omega)$ in frequency.
. **Asumsi:** $x$ dan $h$ terintegralkan mutlak, supaya urutan integral boleh ditukar. ¦ **Assumption:** $x$ and $h$ are absolutely integrable, so the order of integration may be swapped.
= Y(j\omega) = \int\left[\int x(\tau)h(t-\tau)d\tau\right]e^{-j\omega t}dt = \int x(\tau)\left[\int h(t-\tau)e^{-j\omega t}dt\right]d\tau
. Kurung dalam adalah transformasi $h$ yang tergeser, $e^{-j\omega\tau}H(j\omega)$. $H$ nggak bergantung pada $\tau$, jadi keluar: ¦ The inner bracket is the transform of a shifted $h$, $e^{-j\omega\tau}H(j\omega)$. $H$ does not depend on $\tau$, so it comes out:
= Y(j\omega) = H(j\omega)\int x(\tau)e^{-j\omega\tau}d\tau = H(j\omega)X(j\omega) \qquad\blacksquare
. Pembacaan lain tanpa integral: $x$ jumlah eksponensial, tiap eksponensial adalah fungsi eigen, jadi masing-masing cuma dikalikan $H(j\omega)$. ¦ Another reading without integrals: $x$ is a sum of exponentials, each is an eigenfunction, so each is simply multiplied by $H(j\omega)$.
. **Batas berlakunya:** sistemnya harus stabil supaya $H(j\omega)$ ada sebagai fungsi biasa. Untuk sistem nggak stabil, pakai Laplace. ¦ **Where it stops:** the system must be stable for $H(j\omega)$ to exist as an ordinary function. For unstable systems, use Laplace.
}
{= Sistem $y'' + 4y' + 3y = x' + 2x$ stabil dan kausal. Cari $H(j\omega)$, $h(t)$, dan keluaran untuk $x(t) = e^{-t}u(t)$. ¦ The system $y'' + 4y' + 3y = x' + 2x$ is stable and causal. Find $H(j\omega)$, $h(t)$ and the output for $x(t) = e^{-t}u(t)$.
. Turunan jadi perkalian dengan $j\omega$. Tulis $s = j\omega$ supaya ringkas: ¦ Derivatives become multiplication by $j\omega$. Write $s = j\omega$ for short:
= H = \frac{s+2}{s^2+4s+3} = \frac{s+2}{(s+1)(s+3)} = \frac{1/2}{s+1} + \frac{1/2}{s+3} \;\Rightarrow\; h(t) = \tfrac12\left(e^{-t} + e^{-3t}\right)u(t)
. Untuk masukannya, $X = \frac{1}{s+1}$ dan ada kutub ganda: ¦ For the input, $X = \frac{1}{s+1}$ and there is a double pole:
= Y = \frac{s+2}{(s+1)^2(s+3)} = \frac{1/4}{s+1} + \frac{1/2}{(s+1)^2} - \frac{1/4}{s+3}
= y(t) = \left(\tfrac14e^{-t} + \tfrac12t\,e^{-t} - \tfrac14e^{-3t}\right)u(t)
. **Cek:** $y(0) = 0$ ✓, dan luasnya $\tfrac14 + \tfrac12 - \tfrac1{12} = \tfrac23 = H(0)X(0)$. ✓ ¦ **Check:** $y(0) = 0$ ✓, and the area is $\tfrac14 + \tfrac12 - \tfrac1{12} = \tfrac23 = H(0)X(0)$. ✓
}
# Parseval sebagai alat hitung ¦ Parseval as a calculator
{! $\int|x(t)|^2dt = \frac{1}{2\pi}\int|X(j\omega)|^2d\omega$. ¦ $\int|x(t)|^2dt = \frac{1}{2\pi}\int|X(j\omega)|^2d\omega$.
. **Asumsi:** $x$ sinyal energi. ¦ **Assumption:** $x$ is an energy signal.
. Ganti satu faktor $x^*(t)$ dengan transformasi baliknya, lalu tukar urutan: ¦ Replace one factor $x^*(t)$ by its inverse transform, then swap the order:
= \int x(t)\,x^*(t)\,dt = \int x(t)\left[\frac{1}{2\pi}\int X^*(j\omega)e^{-j\omega t}d\omega\right]dt = \frac{1}{2\pi}\int X^*(j\omega)\underbrace{\left[\int x(t)e^{-j\omega t}dt\right]}_{X(j\omega)}d\omega
. $\blacksquare$ Bukti yang sama dengan dua sinyal berbeda memberi $\int x\,y^*dt = \frac{1}{2\pi}\int X\,Y^*d\omega$: transformasi Fourier menjaga sudut dan panjang, seperti rotasi. **Batas berlakunya:** untuk sinyal daya kedua ruasnya tak hingga. Pakai versi deretnya. ¦ $\blacksquare$ The same proof with two different signals gives $\int x\,y^*dt = \frac{1}{2\pi}\int X\,Y^*d\omega$: the Fourier transform preserves angles and lengths, like a rotation. **Where it stops:** for power signals both sides are infinite. Use the series version.
}
{= Hitung $\displaystyle\int_{-\infty}^{\infty}\frac{\sin^2t}{t^2}\,dt$ dan $\displaystyle\int_{-\infty}^{\infty}\frac{\sin at\,\sin bt}{t^2}\,dt$ dengan $0 < a \le b$. ¦ Evaluate $\displaystyle\int_{-\infty}^{\infty}\frac{\sin^2t}{t^2}\,dt$ and $\displaystyle\int_{-\infty}^{\infty}\frac{\sin at\,\sin bt}{t^2}\,dt$ with $0 < a \le b$.
. $\frac{\sin at}{t}$ punya transformasi $\pi$ untuk $|\omega| < a$ dan nol di luarnya. Pakai Parseval untuk dua sinyal: ¦ $\frac{\sin at}{t}$ has transform $\pi$ for $|\omega| < a$ and zero elsewhere. Use Parseval for two signals:
= \int\frac{\sin at\,\sin bt}{t^2}dt = \frac{1}{2\pi}\int_{-\min(a,b)}^{\min(a,b)}\pi\cdot\pi\,d\omega = \pi\min(a,b)
. Jadi yang pertama $\pi$, dan yang kedua $\pi a$. Hasilnya **nggak bergantung pada $b$** sama sekali, sesuatu yang sulit ditebak dari integralnya. ¦ So the first is $\pi$ and the second is $\pi a$. The result does **not depend on $b$** at all, which is hard to guess from the integral.
}
# Ketidakpastian ¦ Uncertainty
. Skala $x(at)$ mempersempit waktu dan melebarkan frekuensi dengan faktor yang sama. Jadi hasil kali lebarnya nggak bisa diubah dengan skala. Pertanyaannya: seberapa kecil hasil kali itu bisa dibuat dengan memilih **bentuk**? ¦ Scaling $x(at)$ shrinks time and stretches frequency by the same factor. So the product of the widths cannot be changed by scaling. The question: how small can the product be made by choosing the **shape**?
= \sigma_t^2 = \frac{\int t^2|x|^2dt}{\int|x|^2dt} \qquad \sigma_\omega^2 = \frac{\int\omega^2|X|^2d\omega}{\int|X|^2d\omega}
{! Untuk setiap sinyal energi dengan rata-rata waktu dan frekuensi nol, $\sigma_t\,\sigma_\omega \ge \tfrac12$, dan sama dengan hanya untuk Gauss. ¦ For every energy signal with zero mean time and frequency, $\sigma_t\,\sigma_\omega \ge \tfrac12$, with equality only for Gaussians.
. **Asumsi:** $x$ dan $x'$ sinyal energi, dan $\sqrt{|t|}\,x(t) \to 0$ saat $|t| \to \infty$. Ambil $x$ real dan energinya 1. ¦ **Assumptions:** $x$ and $x'$ are energy signals, and $\sqrt{|t|}\,x(t) \to 0$ as $|t| \to \infty$. Take $x$ real with energy 1.
. Dari sifat turunan dan Parseval, $\sigma_\omega^2 = \frac{1}{2\pi}\int|j\omega X|^2d\omega = \int|x'(t)|^2dt$. Pakai ketaksamaan Cauchy-Schwarz: ¦ By the derivative property and Parseval, $\sigma_\omega^2 = \frac{1}{2\pi}\int|j\omega X|^2d\omega = \int|x'(t)|^2dt$. Apply the Cauchy-Schwarz inequality:
= \sigma_t^2\,\sigma_\omega^2 = \int|t\,x|^2dt\int|x'|^2dt \ge \left|\int t\,x\,x'\,dt\right|^2
. Integral di kanan: $x\,x' = \tfrac12(x^2)'$, jadi integral parsial memberi $\left[\tfrac12t\,x^2\right]_{-\infty}^{\infty} - \tfrac12\int x^2dt = -\tfrac12$. Maka $\sigma_t^2\sigma_\omega^2 \ge \tfrac14$. ¦ The integral on the right: $x\,x' = \tfrac12(x^2)'$, so integration by parts gives $\left[\tfrac12t\,x^2\right]_{-\infty}^{\infty} - \tfrac12\int x^2dt = -\tfrac12$. Hence $\sigma_t^2\sigma_\omega^2 \ge \tfrac14$.
. Sama dengan di Cauchy-Schwarz terjadi kalau $x' = -c\,t\,x$, yaitu $x = Ae^{-ct^2/2}$. $\blacksquare$ ¦ Equality in Cauchy-Schwarz requires $x' = -c\,t\,x$, that is, $x = Ae^{-ct^2/2}$. $\blacksquare$
. **Batas berlakunya:** ini pernyataan matematika tentang fungsi dan transformasinya, bukan tentang alat ukur. Kalau $x$ fungsi gelombang dan $\omega$ diganti $p/\hbar$, jadilah $\Delta x\,\Delta p \ge \hbar/2$: prinsip ketidakpastian Heisenberg adalah teorema Fourier. ¦ **Where it stops:** this is a mathematical statement about a function and its transform, not about instruments. If $x$ is a wave function and $\omega$ is replaced by $p/\hbar$, it becomes $\Delta x\,\Delta p \ge \hbar/2$: Heisenberg's uncertainty principle is a theorem about Fourier transforms.
}
# Tantangan ¦ Challenges
{ Hitung $\displaystyle\int_{-\infty}^{\infty}\frac{d\omega}{(a^2+\omega^2)^2}$ dan $\displaystyle\int_{-\infty}^{\infty}\left(\frac{\sin\pi t}{\pi t}\right)^3dt$. ¦ Evaluate $\displaystyle\int_{-\infty}^{\infty}\frac{d\omega}{(a^2+\omega^2)^2}$ and $\displaystyle\int_{-\infty}^{\infty}\left(\frac{\sin\pi t}{\pi t}\right)^3dt$.
. **Pertama:** $\frac{2a}{a^2+\omega^2} \leftrightarrow e^{-a|t|}$. Parseval: $\int e^{-2a|t|}dt = \frac1a = \frac{1}{2\pi}\int\frac{4a^2}{(a^2+\omega^2)^2}d\omega$, jadi hasilnya $\frac{\pi}{2a^3}$. ¦ **First:** $\frac{2a}{a^2+\omega^2} \leftrightarrow e^{-a|t|}$. Parseval: $\int e^{-2a|t|}dt = \frac1a = \frac{1}{2\pi}\int\frac{4a^2}{(a^2+\omega^2)^2}d\omega$, so the answer is $\frac{\pi}{2a^3}$.
. **Kedua:** $\frac{\sin\pi t}{\pi t}$ punya transformasi pulsa $p$ dengan tinggi 1 dan lebar 1 di sumbu $f = \omega/2\pi$. Perkalian di waktu jadi konvolusi di $f$, tanpa faktor. Integral sepanjang waktu adalah nilai di $f = 0$: $(p*p*p)(0) = \tfrac34$ dari materi 3. ¦ **Second:** $\frac{\sin\pi t}{\pi t}$ transforms to a pulse $p$ of height 1 and width 1 on the axis $f = \omega/2\pi$. Multiplication in time is convolution in $f$, with no factor. The integral over time is the value at $f = 0$: $(p*p*p)(0) = \tfrac34$ from lesson 3.
}
{ Buktikan bahwa sinyal bukan nol nggak bisa sekaligus berhingga durasinya dan berhingga lebar pitanya. ¦ Prove that a nonzero signal cannot be both time-limited and band-limited.
. Misalkan $X(j\omega) = 0$ untuk $|\omega| > W$. Maka $x(t) = \frac{1}{2\pi}\int_{-W}^{W}X(j\omega)e^{j\omega t}d\omega$. Ruas kanan masuk akal juga untuk $t$ **kompleks**, karena batasnya berhingga, dan boleh diturunkan di dalam integral. Jadi $x$ fungsi analitik di seluruh bidang kompleks. ¦ Suppose $X(j\omega) = 0$ for $|\omega| > W$. Then $x(t) = \frac{1}{2\pi}\int_{-W}^{W}X(j\omega)e^{j\omega t}d\omega$. The right side makes sense for **complex** $t$ too, since the limits are finite, and it may be differentiated under the integral. So $x$ is analytic in the whole complex plane.
. Fungsi analitik yang nol di sebuah selang punya semua turunan nol di titik dalam selang itu. Deret Taylor-nya nol, jadi fungsinya nol di mana-mana. Kalau $x$ juga nol untuk $|t| > T_1$, maka $x = 0$. $\blacksquare$ ¦ An analytic function that is zero on an interval has all derivatives zero at an interior point. Its Taylor series is zero, so the function is zero everywhere. If $x$ were also zero for $|t| > T_1$, then $x = 0$. $\blacksquare$
. Jadi setiap rekaman yang berhingga secara prinsip punya spektrum tak hingga, dan sampling sinyal nyata selalu sedikit melanggar syarat Nyquist. Pertanyaannya bukan "apakah ada aliasing" tapi "seberapa kecil". ¦ So every finite recording in principle has an infinite spectrum, and sampling a real signal always violates the Nyquist condition a little. The question is not whether there is aliasing, but how small it is.
}
{ $x$ sinyal real dengan $X(j\omega)$ hanya diketahui **besarnya**. Bisakah $x$ ditentukan? Buktikan bahwa autokorelasinya bisa, dan beri dua sinyal berbeda dengan $|X|$ yang sama. ¦ For a real signal $x$ only the **magnitude** of $X(j\omega)$ is known. Can $x$ be determined? Prove that its autocorrelation can, and give two different signals with the same $|X|$.
. Autokorelasi $r(\tau) = \int x(t)\,x(t+\tau)\,dt = x(-\tau) * x(\tau)$. Balik waktu memberi $X^*$, jadi $R(j\omega) = X^*X = |X|^2$. Jadi $r$ ditentukan sepenuhnya oleh $|X|$. $\blacksquare$ ¦ The autocorrelation $r(\tau) = \int x(t)\,x(t+\tau)\,dt = x(-\tau) * x(\tau)$. Time reversal gives $X^*$, so $R(j\omega) = X^*X = |X|^2$. So $r$ is completely determined by $|X|$. $\blacksquare$
. $x$ sendiri nggak. $x(t)$, $x(t - 3)$, dan $x(-t)$ semuanya punya $|X|$ yang sama. Begitu juga $x$ yang dilewatkan sistem all-pass mana pun. ¦ $x$ itself is not. $x(t)$, $x(t - 3)$ and $x(-t)$ all share the same $|X|$. So does $x$ passed through any all-pass system.
. Ini **masalah fase** di kristalografi sinar-X: detektor hanya mengukur $|X|^2$, sedangkan struktur molekulnya tersembunyi di fase. Memecahkannya memberi Hauptman dan Karle hadiah Nobel Kimia 1985. ¦ This is the **phase problem** of X-ray crystallography: detectors only measure $|X|^2$, while the structure of the molecule hides in the phase. Solving it earned Hauptman and Karle the 1985 Nobel Prize in Chemistry.
}
? $x(t) \leftrightarrow X(j\omega)$. Transformasi $x(2t - 6)$? ¦ $x(t) \leftrightarrow X(j\omega)$. What is the transform of $x(2t - 6)$?
+ $\tfrac12e^{-j3\omega}X(j\omega/2)$
- $\tfrac12e^{-j6\omega}X(j\omega/2)$
- $2e^{-j3\omega}X(j2\omega)$
- $\tfrac12e^{j3\omega}X(j\omega/2)$
^ $x(2(t-3))$: skala dulu memberi $\tfrac12X(j\omega/2)$, lalu geser 3. ¦ $x(2(t-3))$: scaling gives $\tfrac12X(j\omega/2)$, then shift by 3.
? $X$ terbatas di $|\omega| < 3$ dan $P$ di $|\omega| < 5$. Lebar pita $x(t)\,p(t)$? ¦ $X$ is limited to $|\omega| < 3$ and $P$ to $|\omega| < 5$. The band of $x(t)\,p(t)$?
+ $|\omega| < 8$
- $|\omega| < 3$
- $|\omega| < 5$
- $|\omega| < 15$
^ Perkalian di waktu adalah konvolusi di frekuensi, jadi lebarnya dijumlahkan. ¦ Multiplication in time is convolution in frequency, so the widths add.
? $x * h$ dengan lebar pita $3$ dan $5$. Lebar pita hasilnya paling besar... ¦ For $x * h$ with bands $3$ and $5$, the band of the result is at most...
+ 3
- 5
- 8
- 15
^ Perkalian di frekuensi: di luar $|\omega| < 3$ salah satunya nol. ¦ Multiplication in frequency: outside $|\omega| < 3$ one of them is zero.
? Berapa $\int_{-\infty}^{\infty}\left|\frac{1}{2+j\omega}\right|^2d\omega$? ¦ What is $\int_{-\infty}^{\infty}\left|\frac{1}{2+j\omega}\right|^2d\omega$?
+ $\pi/2$
- $\pi$
- $1/4$
- $2\pi$
^ Energi $e^{-2t}u(t)$ adalah $\tfrac14$, dikali $2\pi$. ¦ The energy of $e^{-2t}u(t)$ is $\tfrac14$, times $2\pi$.
? Transformasi $t\,e^{-at}u(t)$? ¦ The transform of $t\,e^{-at}u(t)$?
+ $\frac{1}{(a+j\omega)^2}$
- $\frac{j\omega}{a+j\omega}$
- $\frac{1}{a+j\omega} \cdot \frac1{j\omega}$
- $\frac{2a}{a^2+\omega^2}$
^ $j\frac{d}{d\omega}(a+j\omega)^{-1} = (a+j\omega)^{-2}$, atau konvolusi $e^{-at}u$ dengan dirinya. ¦ $j\frac{d}{d\omega}(a+j\omega)^{-1} = (a+j\omega)^{-2}$, or $e^{-at}u$ convolved with itself.
? Pulsa Gauss punya $\sigma_t = 1$ ps. Berapa $\sigma_\omega$ minimumnya? ¦ A Gaussian pulse has $\sigma_t = 1$ ps. What is the smallest possible $\sigma_\omega$?
+ $5 \times 10^{11}$ rad/s
- $10^{12}$ rad/s
- $2 \times 10^{12}$ rad/s
- Bisa sekecil apa pun ¦ As small as you like
^ $\sigma_\omega \ge \frac{1}{2\sigma_t}$. Gauss mencapai batasnya. ¦ $\sigma_\omega \ge \frac{1}{2\sigma_t}$. The Gaussian reaches the limit.
`),

lesson('fourier-diskrit', 'fourier', 'Fourier untuk waktu diskrit ¦ Fourier in discrete time', 'Deret yang jumlahnya berhingga, transformasi yang berulang tiap 2π, dan dualitas di antara keempatnya. ¦ A series that is a finite sum, a transform that repeats every 2π, and the duality linking all four.', String.raw`
. Di waktu diskrit ada dua hal yang berubah, dan keduanya datang dari fakta di materi 1: $e^{j\omega n}$ dan $e^{j(\omega+2\pi)n}$ adalah sinyal yang sama. Akibatnya deret Fourier jadi **jumlah berhingga** tanpa masalah konvergensi, dan transformasi Fourier jadi **periodik** dengan periode $2\pi$. ¦ In discrete time two things change, and both come from the fact in lesson 1: $e^{j\omega n}$ and $e^{j(\omega+2\pi)n}$ are the same signal. As a result the Fourier series becomes a **finite sum** with no convergence questions, and the Fourier transform becomes **periodic** with period $2\pi$.
# Deret Fourier diskrit ¦ The discrete Fourier series
. Untuk $x[n]$ berperiode $N$ hanya ada $N$ harmonik yang berbeda, $e^{jk(2\pi/N)n}$ dengan $k = 0, \dots, N-1$: ¦ For $x[n]$ of period $N$ there are only $N$ different harmonics, $e^{jk(2\pi/N)n}$ with $k = 0, \dots, N-1$:
= x[n] = \sum_{k=\langle N\rangle}a_k\,e^{jk(2\pi/N)n} \qquad a_k = \frac1N\sum_{n=\langle N\rangle}x[n]\,e^{-jk(2\pi/N)n}
. $\langle N\rangle$ berarti $N$ bilangan bulat berurutan, mulai dari mana saja. ¦ $\langle N\rangle$ means any $N$ consecutive integers.
{! $N$ harmonik itu saling tegak lurus, jadi $x \leftrightarrow a$ adalah pertukaran **tepat** antara $N$ angka dan $N$ angka. ¦ The $N$ harmonics are orthogonal, so $x \leftrightarrow a$ is an **exact** exchange of $N$ numbers for $N$ numbers.
. **Asumsi:** hanya bahwa $x$ berperiode $N$. ¦ **Assumption:** only that $x$ has period $N$.
. Tulis $W = e^{j2\pi(k-m)/N}$. Jumlah geometri: ¦ Write $W = e^{j2\pi(k-m)/N}$. A geometric sum:
= \sum_{n=0}^{N-1}W^n = \begin{cases}N & k - m \equiv 0 \pmod N\\[2pt] \dfrac{1 - W^N}{1 - W} = 0 & \text{lainnya / otherwise}\end{cases}
. karena $W^N = e^{j2\pi(k-m)} = 1$. Jadi matriks $F_{nk} = e^{jk(2\pi/N)n}$ memenuhi $F^*F = N\,I$. Inversnya ada dan sama dengan $\frac1NF^*$, dan itu persis rumus $a_k$. $\blacksquare$ ¦ because $W^N = e^{j2\pi(k-m)} = 1$. So the matrix $F_{nk} = e^{jk(2\pi/N)n}$ satisfies $F^*F = N\,I$. Its inverse exists and equals $\frac1NF^*$, which is exactly the formula for $a_k$. $\blacksquare$
. Nggak ada syarat Dirichlet dan nggak ada Gibbs: dengan semua $N$ suku, hasilnya tepat. **Batas berlakunya:** kalau $x$ nggak periodik, jumlahnya jadi tak hingga dan pertanyaan konvergensi kembali. ¦ There are no Dirichlet conditions and no Gibbs effect: with all $N$ terms the result is exact. **Where it stops:** if $x$ is not periodic the sum becomes infinite and the convergence questions return.
}
. Deret inilah yang dihitung komputer, dengan nama lain: **DFT** adalah $N a_k$. ¦ This series is what computers calculate, under another name: the **DFT** is $N a_k$.
# DTFT
= X(e^{j\omega}) = \sum_{n=-\infty}^{\infty}x[n]\,e^{-j\omega n} \qquad\qquad x[n] = \frac{1}{2\pi}\int_{2\pi}X(e^{j\omega})\,e^{j\omega n}\,d\omega
{! $X(e^{j\omega})$ berperiode $2\pi$, dan rumus baliknya benar. ¦ $X(e^{j\omega})$ has period $2\pi$, and the inverse formula is correct.
. **Asumsi:** $\sum|x[n]| < \infty$, sehingga deretnya konvergen seragam dan boleh diintegralkan suku demi suku. ¦ **Assumption:** $\sum|x[n]| < \infty$, so the series converges uniformly and may be integrated term by term.
. **Periodik:** $e^{-j(\omega+2\pi)n} = e^{-j\omega n}$ untuk $n$ bulat, jadi tiap suku berulang. ¦ **Periodic:** $e^{-j(\omega+2\pi)n} = e^{-j\omega n}$ for integer $n$, so every term repeats.
. **Balik:** ¦ **Inverse:**
= \frac{1}{2\pi}\int_{-\pi}^{\pi}\left[\sum_mx[m]e^{-j\omega m}\right]e^{j\omega n}d\omega = \sum_mx[m]\underbrace{\frac{1}{2\pi}\int_{-\pi}^{\pi}e^{j\omega(n-m)}d\omega}_{\delta[n-m]} = x[n] \qquad\blacksquare
. Bandingkan dengan materi 6: ini rumus deret Fourier dengan peran waktu dan frekuensi ditukar. $X(e^{j\omega})$ adalah fungsi periodik dari $\omega$, dan $x[-n]$ koefisien Fourier-nya. ¦ Compare with lesson 6: this is the Fourier series formula with time and frequency swapped. $X(e^{j\omega})$ is a periodic function of $\omega$, and $x[-n]$ are its Fourier coefficients.
. **Batas berlakunya:** kalau hanya $\sum|x|^2 < \infty$, konvergensinya cuma kuadrat rata-rata dan Gibbs muncul di sumbu frekuensi. Itu yang terjadi saat respons filter ideal dipotong. ¦ **Where it stops:** if only $\sum|x|^2 < \infty$, convergence is only in mean square and Gibbs appears along the frequency axis. That is what happens when the response of an ideal filter is truncated.
}
| $x[n]$ | $X(e^{j\omega})$, $|\omega| \le \pi$
| $\delta[n - n_0]$ | $e^{-j\omega n_0}$
| $a^nu[n]$, $|a| < 1$ | $\frac{1}{1 - ae^{-j\omega}}$
| $a^{|n|}$, $|a| < 1$ | $\frac{1 - a^2}{1 - 2a\cos\omega + a^2}$
| $\frac{\sin\omega_cn}{\pi n}$ | 1 untuk $|\omega| < \omega_c$ ¦ 1 for $|\omega| < \omega_c$
| $e^{j\omega_0n}$ | $2\pi\delta(\omega - \omega_0)$
| $x[n] - x[n-1]$ | $(1 - e^{-j\omega})X(e^{j\omega})$
{= Pulsa $x[n] = 1$ untuk $|n| \le M$ dan nol di luarnya. Cari $X(e^{j\omega})$, nol-nolnya, dan nilai di $\omega = 0$ dan $\pi$. ¦ A pulse $x[n] = 1$ for $|n| \le M$ and zero elsewhere. Find $X(e^{j\omega})$, its zeros, and its values at $\omega = 0$ and $\pi$.
. Jumlah geometri dengan $2M+1$ suku. Keluarkan faktor setengah supaya simetris: ¦ A geometric sum of $2M+1$ terms. Pull out half a factor to make it symmetric:
= X(e^{j\omega}) = \sum_{n=-M}^{M}e^{-j\omega n} = \frac{e^{j\omega(M+\frac12)} - e^{-j\omega(M+\frac12)}}{e^{j\omega/2} - e^{-j\omega/2}} = \frac{\sin\left(\omega(M+\tfrac12)\right)}{\sin(\omega/2)}
. Nol di $\omega = \frac{2\pi k}{2M+1}$ untuk $k$ bukan kelipatan $2M+1$. Di $\omega = 0$: $2M+1$, yaitu jumlah semua sampel. Di $\omega = \pi$: $\frac{\sin(\pi M + \pi/2)}{1} = (-1)^M$, sama dengan jumlah berganti tanda. ✓ ¦ Zeros at $\omega = \frac{2\pi k}{2M+1}$ for $k$ not a multiple of $2M+1$. At $\omega = 0$: $2M+1$, the sum of all samples. At $\omega = \pi$: $\frac{\sin(\pi M + \pi/2)}{1} = (-1)^M$, equal to the alternating sum. ✓
. Ini **kernel Dirichlet**, sepupu diskrit dari $\frac{\sin x}{x}$. Bedanya: ia berulang, karena penyebutnya $\sin(\omega/2)$ dan bukan $\omega/2$. ¦ This is the **Dirichlet kernel**, the discrete cousin of $\frac{\sin x}{x}$. The difference: it repeats, because the denominator is $\sin(\omega/2)$ and not $\omega/2$.
}
& dirichlet Pulsa sepanjang $2M+1$ dan spektrumnya. Perhatikan bahwa spektrumnya berulang tiap $2\pi$. ¦ A pulse of length $2M+1$ and its spectrum. Note that the spectrum repeats every $2\pi$.
{= Rata-rata bergerak $y[n] = \frac15\sum_{k=0}^{4}x[n-k]$. Frekuensi mana yang dihapus total, dan berapa redaman di $\omega = \pi/2$? ¦ A moving average $y[n] = \frac15\sum_{k=0}^{4}x[n-k]$. Which frequencies are removed completely, and what is the attenuation at $\omega = \pi/2$?
. Pulsa tadi dengan $M = 2$, digeser 2 supaya kausal dan dibagi 5: ¦ The pulse above with $M = 2$, shifted by 2 to be causal and divided by 5:
= H(e^{j\omega}) = \frac15\,e^{-j2\omega}\,\frac{\sin(5\omega/2)}{\sin(\omega/2)}
. Nol di $\omega = \frac{2\pi}{5}$ dan $\frac{4\pi}{5}$: gelombang berperiode 5 dan 2.5 sampel. Masuk akal, karena rata-rata satu periode penuh adalah nol. Data harian dengan rata-rata 7 hari menghapus pola mingguan dengan cara yang sama. ¦ Zeros at $\omega = \frac{2\pi}{5}$ and $\frac{4\pi}{5}$: waves with periods of 5 and 2.5 samples. That makes sense, since the average over a full period is zero. A 7-day average removes the weekly pattern from daily data in the same way.
. Di $\pi/2$: $\frac15\cdot\frac{|\sin(5\pi/4)|}{\sin(\pi/4)} = \frac15$, atau $-14$ dB. Cek langsung: jumlah $1 - j - 1 + j + 1 = 1$, dibagi 5. ✓ ¦ At $\pi/2$: $\frac15\cdot\frac{|\sin(5\pi/4)|}{\sin(\pi/4)} = \frac15$, or $-14$ dB. Direct check: the sum $1 - j - 1 + j + 1 = 1$, divided by 5. ✓
}
# Empat keluarga, satu pola ¦ Four families, one pattern
| Waktu ¦ Time | Frekuensi ¦ Frequency | Nama ¦ Name
| Kontinu, periodik ¦ Continuous, periodic | Diskrit, tak periodik ¦ Discrete, aperiodic | Deret Fourier ¦ Fourier series
| Kontinu, tak periodik ¦ Continuous, aperiodic | Kontinu, tak periodik ¦ Continuous, aperiodic | Transformasi Fourier ¦ Fourier transform
| Diskrit, periodik ¦ Discrete, periodic | Diskrit, periodik ¦ Discrete, periodic | Deret Fourier diskrit ¦ Discrete Fourier series
| Diskrit, tak periodik ¦ Discrete, aperiodic | Kontinu, periodik ¦ Continuous, periodic | DTFT
. Hafalkan satu kalimat saja: **periodik di satu sisi berarti diskrit di sisi lain**. Tabel itu simetris kalau waktu dan frekuensi ditukar, dan itulah dualitas. Komputer hanya bisa menyimpan baris ketiga, karena hanya di sana kedua sisinya berhingga. ¦ Memorise just one sentence: **periodic on one side means discrete on the other**. The table is symmetric when time and frequency are swapped, and that is duality. Computers can only store the third row, because only there are both sides finite.
. Sifat-sifatnya hampir sama dengan versi kontinu. Yang berbeda: perkalian $x[n]p[n]$ memberi konvolusi **melingkar**, $\frac{1}{2\pi}\int_{2\pi}X(e^{j\theta})P(e^{j(\omega-\theta)})d\theta$, karena kedua spektrumnya berulang. ¦ The properties are nearly the same as in continuous time. One difference: the product $x[n]p[n]$ gives a **circular** convolution, $\frac{1}{2\pi}\int_{2\pi}X(e^{j\theta})P(e^{j(\omega-\theta)})d\theta$, because both spectra repeat.
# Tantangan ¦ Challenges
{ Hitung $\displaystyle\sum_{n=-\infty}^{\infty}\left(\frac{\sin(n\pi/4)}{\pi n}\right)^2$ dan $\displaystyle\sum_{n=1}^{\infty}\frac{\sin^2n}{n^2}$. ¦ Evaluate $\displaystyle\sum_{n=-\infty}^{\infty}\left(\frac{\sin(n\pi/4)}{\pi n}\right)^2$ and $\displaystyle\sum_{n=1}^{\infty}\frac{\sin^2n}{n^2}$.
. Parseval diskrit: $\sum|x[n]|^2 = \frac{1}{2\pi}\int_{2\pi}|X|^2d\omega$. Untuk low-pass ideal dengan $\omega_c$, ruas kanannya $\frac{2\omega_c}{2\pi} = \frac{\omega_c}{\pi}$. Dengan $\omega_c = \pi/4$ hasilnya $\tfrac14$. ¦ Discrete Parseval: $\sum|x[n]|^2 = \frac{1}{2\pi}\int_{2\pi}|X|^2d\omega$. For an ideal low-pass with cutoff $\omega_c$ the right side is $\frac{2\omega_c}{2\pi} = \frac{\omega_c}{\pi}$. With $\omega_c = \pi/4$ the answer is $\tfrac14$.
. Dengan $\omega_c = 1$: $\frac{1}{\pi^2} + \frac{2}{\pi^2}\sum_{n\ge1}\frac{\sin^2n}{n^2} = \frac1\pi$ (suku $n = 0$ bernilai $\omega_c/\pi$). Jadi $\sum_{n\ge1}\frac{\sin^2n}{n^2} = \frac{\pi-1}{2} \approx 1.071$. ¦ With $\omega_c = 1$: $\frac{1}{\pi^2} + \frac{2}{\pi^2}\sum_{n\ge1}\frac{\sin^2n}{n^2} = \frac1\pi$ (the $n = 0$ term is $\omega_c/\pi$). So $\sum_{n\ge1}\frac{\sin^2n}{n^2} = \frac{\pi-1}{2} \approx 1.071$.
. Kebetulan yang indah: $\sum_{n\ge1}\frac{\sin n}{n}$ juga $\frac{\pi-1}{2}$. Syaratnya $\omega_c \le \pi$. Di atas itu pulsa di frekuensi saling tumpang tindih dan rumusnya gagal. ¦ A pretty coincidence: $\sum_{n\ge1}\frac{\sin n}{n}$ is also $\frac{\pi-1}{2}$. It needs $\omega_c \le \pi$. Beyond that the pulses in frequency overlap and the formula fails.
}
{ $F$ matriks DFT dengan $F_{nk} = e^{-j2\pi nk/N}$. Buktikan $F^2 = N\,P$ dengan $P$ pembalik waktu, lalu cari semua nilai eigen $F$. ¦ Let $F$ be the DFT matrix with $F_{nk} = e^{-j2\pi nk/N}$. Prove $F^2 = N\,P$, where $P$ reverses time, then find all eigenvalues of $F$.
. $(F^2)_{nm} = \sum_ke^{-j2\pi k(n+m)/N}$, yaitu $N$ kalau $n + m \equiv 0 \pmod N$ dan nol kalau nggak. Jadi $F^2x = N\,x[-n]$, dengan indeks modulo $N$. ¦ $(F^2)_{nm} = \sum_ke^{-j2\pi k(n+m)/N}$, which is $N$ if $n + m \equiv 0 \pmod N$ and zero otherwise. So $F^2x = N\,x[-n]$, with the index taken modulo $N$.
. Membalik dua kali kembali ke asal: $F^4 = N^2I$. Jadi tiap nilai eigen memenuhi $\lambda^4 = N^2$: $\lambda \in \{\pm\sqrt N, \pm j\sqrt N\}$. $\blacksquare$ ¦ Reversing twice returns to the start: $F^4 = N^2I$. So every eigenvalue satisfies $\lambda^4 = N^2$: $\lambda \in \{\pm\sqrt N, \pm j\sqrt N\}$. $\blacksquare$
. Hanya empat nilai untuk matriks sebesar apa pun. Dalam versi kontinu, Gauss adalah vektor eigen dengan nilai eigen $\sqrt{2\pi}$, seperti yang dibuktikan di materi 7. ¦ Only four values, for a matrix of any size. In the continuous version the Gaussian is an eigenvector with eigenvalue $\sqrt{2\pi}$, as proved in lesson 7.
}
{ Sebuah matriks **sirkulan** punya baris yang digeser melingkar: $C_{nm} = c[(n-m) \bmod N]$. Buktikan bahwa semua matriks sirkulan punya vektor eigen yang sama, dan cari determinan untuk $N = 3$, $c = \{a, b, d\}$. ¦ A **circulant** matrix has circularly shifted rows: $C_{nm} = c[(n-m) \bmod N]$. Prove that all circulant matrices share the same eigenvectors, and find the determinant for $N = 3$, $c = \{a, b, d\}$.
. $C$ adalah sistem LTI untuk sinyal berperiode $N$, jadi eksponensial adalah fungsi eigen: ¦ $C$ is an LTI system acting on period-$N$ signals, so exponentials are eigenfunctions:
= (Cv_k)[n] = \sum_mc[n-m]\,e^{j2\pi km/N} = e^{j2\pi kn/N}\underbrace{\sum_lc[l]\,e^{-j2\pi kl/N}}_{\hat c[k]}
. Vektor eigennya nggak bergantung pada $c$, dan nilai eigennya DFT dari $c$. $\blacksquare$ ¦ The eigenvectors do not depend on $c$, and the eigenvalues are the DFT of $c$. $\blacksquare$
. Untuk $N = 3$, $w = e^{-j2\pi/3}$: $\det C = (a+b+d)(a + bw + dw^2)(a + bw^2 + dw) = a^3 + b^3 + d^3 - 3abd$. Identitas aljabar terkenal itu ternyata hasil kali tiga nilai eigen. ¦ For $N = 3$, $w = e^{-j2\pi/3}$: $\det C = (a+b+d)(a + bw + dw^2)(a + bw^2 + dw) = a^3 + b^3 + d^3 - 3abd$. That famous algebraic identity turns out to be the product of three eigenvalues.
}
? $x[n]$ berperiode 8. Berapa banyak koefisien deret Fourier yang berbeda? ¦ $x[n]$ has period 8. How many distinct Fourier series coefficients are there?
+ 8
- Tak hingga ¦ Infinitely many
- 4
- 16
^ $a_{k+8} = a_k$, karena $e^{j(k+8)(2\pi/8)n} = e^{jk(2\pi/8)n}$. ¦ $a_{k+8} = a_k$, because $e^{j(k+8)(2\pi/8)n} = e^{jk(2\pi/8)n}$.
? $X(e^{j\pi})$ untuk $x = \{1, 2, 3, 4\}$ mulai dari $n = 0$? ¦ $X(e^{j\pi})$ for $x = \{1, 2, 3, 4\}$ starting at $n = 0$?
+ $-2$
- 10
- 2
- $-10$
^ $1 - 2 + 3 - 4$. Frekuensi $\pi$ berarti jumlah berganti tanda. ¦ $1 - 2 + 3 - 4$. Frequency $\pi$ means the alternating sum.
? $H(e^{j\omega}) = \frac{1}{1 - 0.8e^{-j\omega}}$. Filter apa ini? ¦ $H(e^{j\omega}) = \frac{1}{1 - 0.8e^{-j\omega}}$. What kind of filter is it?
+ Low-pass, penguatan 5 di $\omega = 0$ ¦ Low-pass, gain 5 at $\omega = 0$
- High-pass, penguatan 5 di $\omega = \pi$ ¦ High-pass, gain 5 at $\omega = \pi$
- Low-pass, penguatan 1 di $\omega = 0$ ¦ Low-pass, gain 1 at $\omega = 0$
- All-pass ¦ All-pass
^ Di 0: $\frac{1}{0.2} = 5$. Di $\pi$: $\frac{1}{1.8} \approx 0.56$. ¦ At 0: $\frac{1}{0.2} = 5$. At $\pi$: $\frac{1}{1.8} \approx 0.56$.
? $(-1)^nx[n]$ punya DTFT... ¦ $(-1)^nx[n]$ has the DTFT...
+ $X(e^{j(\omega-\pi)})$
- $-X(e^{j\omega})$
- $X(e^{-j\omega})$
- $X(e^{j2\omega})$
^ $(-1)^n = e^{j\pi n}$, jadi spektrumnya bergeser $\pi$. Low-pass berubah jadi high-pass. ¦ $(-1)^n = e^{j\pi n}$, so the spectrum shifts by $\pi$. A low-pass becomes a high-pass.
? Sinyal di waktu yang diskrit **dan** periodik punya spektrum yang... ¦ A signal that is discrete **and** periodic in time has a spectrum that is...
+ Diskrit dan periodik ¦ Discrete and periodic
- Kontinu dan periodik ¦ Continuous and periodic
- Diskrit dan tak periodik ¦ Discrete and aperiodic
- Kontinu dan tak periodik ¦ Continuous and aperiodic
^ Diskrit di waktu memberi periodik di frekuensi, dan sebaliknya. Inilah yang bisa dihitung komputer. ¦ Discrete in time gives periodic in frequency, and the other way round. This is what a computer can calculate.
? Kenapa deret Fourier diskrit nggak punya fenomena Gibbs? ¦ Why does the discrete Fourier series have no Gibbs phenomenon?
+ Jumlahnya berhingga dan tepat ¦ The sum is finite and exact
- Sinyal diskrit nggak bisa berubah cepat ¦ Discrete signals cannot change quickly
- Koefisiennya turun lebih cepat ¦ The coefficients fall faster
- Karena $a_k$ real ¦ Because $a_k$ is real
^ $N$ persamaan dengan $N$ yang tak diketahui, dan matriksnya punya invers. Kalau sebagian suku dibuang, riaknya tetap muncul. ¦ $N$ equations in $N$ unknowns with an invertible matrix. If you drop some terms, ripples still appear.
`),
];
