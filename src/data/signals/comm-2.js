// Digital communication, part 2: signal space, pulses without intersymbol interference, carriers. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const COMM_WAVES = [
lesson('kd-ruang', 'kd-gelombang', 'Sinyal adalah vektor ¦ Signals are vectors', 'Bab ini menjelaskan cara menggambar gelombang sebagai titik di sebuah ruang, sehingga soal komunikasi menjadi soal geometri. ¦ This chapter explains how to draw waveforms as points in a space, so that questions of communication become questions of geometry.', String.raw`
. Pemancar yang mengirim dua bit sekaligus harus memilih satu dari empat gelombang. Gelombang-gelombang itu fungsi waktu yang bisa berbentuk apa saja. Untuk membandingkannya kita butuh ukuran yang mengatakan seberapa mirip dua gelombang, karena derau lebih mudah menukar gelombang yang mirip. ¦ A transmitter that sends two bits at once must choose one of four waveforms. These waveforms are functions of time that may have any shape. To compare them we need a measure of how similar two waveforms are, because noise confuses similar waveforms more easily.
. Kita menulis $s_1(t), \dots, s_M(t)$ untuk $M$ gelombang yang bisa dipilih. Ukurannya adalah [hasil kali dalam](#/math/lessons/la-proyeksi), sama seperti untuk vektor biasa, tetapi dengan integral sebagai ganti jumlah: ¦ We write $s_1(t), \dots, s_M(t)$ for the $M$ waveforms to choose from. The measure is an [inner product](#/math/lessons/la-proyeksi), just as for ordinary vectors, but with an integral in place of a sum:
= \langle x,y\rangle = \int x(t)\,\overline{y(t)}\,dt, \qquad \|x\|^2 = \langle x,x\rangle, \qquad d_{ij} = \|s_i - s_j\|
: Energi ¦ Energy :: $\lVert x\rVert^2 = \int\lvert x(t)\rvert^2dt$, yaitu kuadrat panjang sinyal sebagai vektor. ¦ $\lVert x\rVert^2 = \int\lvert x(t)\rvert^2dt$, the squared length of the signal as a vector.
: Jarak $d_{ij}$ ¦ Distance $d_{ij}$ :: Akar dari energi selisih kedua gelombang. Makin besar jaraknya, makin sulit derau menukar keduanya. ¦ The square root of the energy of the difference of two waveforms. The larger the distance, the harder it is for noise to confuse them.
: Ortogonal dan ortonormal ¦ Orthogonal and orthonormal :: Dua sinyal ortogonal kalau $\langle x,y\rangle = 0$. Sekumpulan sinyal ortonormal kalau semuanya saling ortogonal dan masing-masing berenergi 1. ¦ Two signals are orthogonal if $\langle x,y\rangle = 0$. A set of signals is orthonormal if they are all mutually orthogonal and each has energy 1.
# Proyeksi ¦ Projection
. Sering kita hanya bisa memakai beberapa gelombang dasar $\phi_1, \dots, \phi_n$. Semua kombinasi linearnya membentuk sebuah **ruang bagian** $S$. Sinyal mana di $S$ yang paling mirip dengan $x$? ¦ Often only a few basic waveforms $\phi_1, \dots, \phi_n$ are available. All their linear combinations form a **subspace** $S$. Which signal in $S$ is most like $x$?
{! (Teorema proyeksi) Untuk ruang bagian $S$ dengan basis ortonormal $\phi_1,\dots,\phi_n$, titik di $S$ yang paling dekat ke $x$ adalah $\hat x = \sum\langle x,\phi_k\rangle\phi_k$. Hanya titik itu yang selisihnya tegak lurus terhadap $S$. ¦ (The projection theorem) For a subspace $S$ with orthonormal basis $\phi_1,\dots,\phi_n$, the point of $S$ nearest to $x$ is $\hat x = \sum\langle x,\phi_k\rangle\phi_k$. It is the only point whose error is orthogonal to $S$.
. **Asumsi:** semua sinyal berenergi hingga, dan $n$ berhingga. ¦ **Assumptions:** all signals have finite energy, and $n$ is finite.
. **Langkah 1: selisihnya tegak lurus.** $\langle x - \hat x,\phi_j\rangle = \langle x,\phi_j\rangle - \langle x,\phi_j\rangle = 0$, karena $\langle\phi_k,\phi_j\rangle$ hanya 1 untuk $k = j$. ¦ **Step 1: the error is orthogonal.** $\langle x - \hat x,\phi_j\rangle = \langle x,\phi_j\rangle - \langle x,\phi_j\rangle = 0$, because $\langle\phi_k,\phi_j\rangle$ is 1 only for $k = j$.
. **Langkah 2: titik lain lebih jauh.** Untuk $y$ lain di $S$, $\hat x - y$ juga ada di $S$, jadi ia tegak lurus terhadap selisihnya. Pythagoras memberi $\|x-y\|^2 = \|x-\hat x\|^2 + \|\hat x-y\|^2$. $\blacksquare$ ¦ **Step 2: any other point is further.** For another $y$ in $S$, $\hat x - y$ is also in $S$, so it is orthogonal to the error. Pythagoras gives $\|x-y\|^2 = \|x-\hat x\|^2 + \|\hat x-y\|^2$. $\blacksquare$
. **Artinya.** Cukup hitung satu integral untuk setiap gelombang dasar. Angka $\langle x,\phi_k\rangle$ adalah koordinat $x$ di sumbu ke-$k$. ¦ **What it means.** One integral for each basic waveform is enough. The number $\langle x,\phi_k\rangle$ is the coordinate of $x$ along axis $k$.
. **Batas berlakunya:** untuk $n$ tak hingga, seperti pada deret Fourier, jumlahnya hanya menuju $\hat x$ **dalam energi**, belum tentu di setiap titik. ¦ **Where it stops:** for infinite $n$, as in Fourier series, the sum approaches $\hat x$ only **in energy**, not necessarily at every point.
}
. Dari mana gelombang dasarnya datang? Kita bisa membuatnya sendiri dari gelombang yang diberikan. ¦ Where do the basic waveforms come from? We can build them from the given waveforms.
{! (Gram-Schmidt) $M$ gelombang apa pun bisa ditulis $s_i = \sum_ks_{ik}\phi_k$ dengan paling banyak $M$ fungsi ortonormal, dan semua energi serta jaraknya sama dengan milik vektor $\mathbf s_i = (s_{i1}, s_{i2}, \dots)$. ¦ (Gram-Schmidt) Any $M$ waveforms can be written $s_i = \sum_ks_{ik}\phi_k$ with at most $M$ orthonormal functions, and all energies and distances equal those of the vectors $\mathbf s_i = (s_{i1}, s_{i2}, \dots)$.
. **Asumsi:** semua energinya hingga. ¦ **Assumption:** all energies are finite.
. **Langkah 1: buat basisnya.** Ambil $s_1$ dan bagi dengan panjangnya. Dari setiap $s_i$ berikutnya kurangi proyeksinya ke fungsi yang sudah ada. Kalau sisanya nol, tidak perlu fungsi baru. Kalau tidak, bagi sisanya dengan panjangnya dan tambahkan ke basis. ¦ **Step 1: build the basis.** Take $s_1$ and divide it by its length. From each next $s_i$ subtract its projection onto the functions already there. If nothing is left, no new function is needed. Otherwise divide the rest by its length and add it to the basis.
. **Langkah 2: hasil kali dalamnya sama.** Masukkan uraiannya: ¦ **Step 2: the inner products agree.** Insert the expansions:
= \langle s_i,s_j\rangle = \sum_{k,l}s_{ik}\overline{s_{jl}}\langle\phi_k,\phi_l\rangle = \sum_ks_{ik}\overline{s_{jk}} \qquad\blacksquare
. **Artinya.** Gelombang yang rumit boleh diganti titik di ruang biasa. Penerima hanya perlu melihat jarak antar titik. ¦ **What it means.** Complicated waveforms may be replaced by points in ordinary space. The receiver only needs to look at the distances between points.
. **Batas berlakunya:** basisnya tidak tunggal, karena urutan lain memberi basis lain, tetapi jaraknya sama. Bentuk gelombangnya hanya penting untuk lebar pita. ¦ **Where it stops:** the basis is not unique, because another order gives another one, but the distances are the same. The shape of the waveforms matters only for bandwidth.
}
{= $s_1 = 1$ di $[0,2]$, $s_2 = 1$ di $[0,1]$, dan $s_3 = 1$ di $[1,3]$, dan ketiganya nol di luar selang itu (waktu dalam detik). Berapa dimensinya, dan apa vektornya? ¦ $s_1 = 1$ on $[0,2]$, $s_2 = 1$ on $[0,1]$, and $s_3 = 1$ on $[1,3]$, and all three are zero elsewhere (time in seconds). How many dimensions are there, and what are the vectors?
. **Fungsi pertama.** $s_1$ berenergi 2, jadi $\phi_1 = \frac{s_1}{\sqrt2}$. ¦ **The first function.** $s_1$ has energy 2, so $\phi_1 = \frac{s_1}{\sqrt2}$.
. **Fungsi kedua.** Koefisien $s_2$ di $\phi_1$ adalah $\frac{1}{\sqrt2}$. Sisanya $s_2 - \frac{1}{\sqrt2}\phi_1$ bernilai $\frac12$ di detik pertama dan $-\frac12$ di detik kedua, dengan panjang $\frac{1}{\sqrt2}$. ¦ **The second function.** The coefficient of $s_2$ along $\phi_1$ is $\frac{1}{\sqrt2}$. The rest, $s_2 - \frac{1}{\sqrt2}\phi_1$, is $\frac12$ in the first second and $-\frac12$ in the second, with length $\frac{1}{\sqrt2}$.
. **Fungsi ketiga.** $s_3$ punya koefisien $\frac{1}{\sqrt2}$ dan $-\frac{1}{\sqrt2}$. Sisanya kotak di $[2,3]$, yang sudah berenergi 1. Jadi ada tiga dimensi: ¦ **The third function.** $s_3$ has coefficients $\frac{1}{\sqrt2}$ and $-\frac{1}{\sqrt2}$. What is left is the box on $[2,3]$, which already has energy 1. So there are three dimensions:
= \mathbf s_1 = (\sqrt2, 0, 0), \quad \mathbf s_2 = \left(\tfrac{1}{\sqrt2}, \tfrac{1}{\sqrt2}, 0\right), \quad \mathbf s_3 = \left(\tfrac{1}{\sqrt2}, -\tfrac{1}{\sqrt2}, 1\right)
. **Periksa.** Dari vektornya $\|s_1 - s_3\|^2 = \frac12 + \frac12 + 1 = 2$. Secara langsung selisihnya 1 di $[0,1]$ dan $-1$ di $[2,3]$, jadi energinya juga 2 ✓. ¦ **Check.** From the vectors $\|s_1 - s_3\|^2 = \frac12 + \frac12 + 1 = 2$. Directly the difference is 1 on $[0,1]$ and $-1$ on $[2,3]$, so its energy is also 2 ✓.
}
& kd-proyeksi Sebuah pulsa dan proyeksinya ke $n$ sinus pertama. Geser $n$. ¦ A pulse and its projection onto the first $n$ sines. Move $n$.
# Berapa dimensi yang tersedia? ¦ How many dimensions are there?
. Setiap dimensi membawa satu bilangan real yang bebas. Berapa dimensi yang bisa kita beli dengan pita dan waktu tertentu? ¦ Each dimension carries one free real number. How many dimensions can we buy with a given bandwidth and time?
{= Fungsi $\phi_k(t) = \sqrt{2W}\,\text{sinc}(2Wt - k)$, dengan $\text{sinc}\,x = \frac{\sin\pi x}{\pi x}$, ortonormal dan semuanya berpita $W$. Berapa bilangan real yang bebas bisa dikirim dalam pita 1 MHz selama 1 ms? ¦ The functions $\phi_k(t) = \sqrt{2W}\,\text{sinc}(2Wt - k)$, with $\text{sinc}\,x = \frac{\sin\pi x}{\pi x}$, are orthonormal and all have bandwidth $W$. How many free real numbers can be sent in a 1 MHz band during 1 ms?
. **Hitung.** Fungsi yang berurutan bergeser $\frac{1}{2W}$, jadi ada $2W$ per detik, tepat seperti di [teorema sampling](#/signals/lessons/sampling). Dalam waktu $T$ ada $2WT = 2000$ dimensi. ¦ **Compute.** Successive functions are shifted by $\frac{1}{2W}$, so there are $2W$ per second, exactly as in the [sampling theorem](#/signals/lessons/sampling). In a time $T$ there are $2WT = 2000$ dimensions.
. **Artinya.** Pita dan waktu adalah barang dagangannya, dan $2WT$ adalah satuannya. ¦ **What it means.** Bandwidth and time are the goods on sale, and $2WT$ is the unit in which they are counted.
}
# Ringkasan ¦ Summary
| Sinyal ¦ Signals | Geometri ¦ Geometry |
| Gelombang $s_i(t)$ ¦ Waveform $s_i(t)$ | Titik $\mathbf s_i$ ¦ Point $\mathbf s_i$ |
| $\int\lvert s_i\rvert^2dt$ | Kuadrat panjang ¦ Squared length |
| $\int s_i\overline{s_j}\,dt$ | Hasil kali dalam ¦ Inner product |
| Energi selisih ¦ Energy of the difference | Kuadrat jarak ¦ Squared distance |
| Pita $W$ selama $T$ ¦ Bandwidth $W$ during $T$ | $2WT$ dimensi ¦ $2WT$ dimensions |
# Tantangan ¦ Challenges
{ **Menggeser semua titik.** Pindahkan semua titik sinyal sejauh $-\mathbf m$. Jaraknya tetap. Buktikan bahwa energi rata-ratanya paling kecil kalau $\mathbf m$ rata-rata semua titik. Terapkan pada $M$ sinyal ortogonal yang masing-masing berenergi $E$. ¦ **Shifting all points.** Shift all signal points by $-\mathbf m$. The distances stay the same. Prove that the mean energy is least when $\mathbf m$ is the mean of the points. Apply this to $M$ orthogonal signals, each of energy $E$.
. **Bukti.** Tulis $\bar{\mathbf s}$ untuk rata-rata titiknya. Maka $\frac1M\sum\|\mathbf s_i - \mathbf m\|^2 = \frac1M\sum\|\mathbf s_i - \bar{\mathbf s}\|^2 + \|\bar{\mathbf s} - \mathbf m\|^2$, karena suku silangnya berjumlah nol. Suku kedua nol tepat kalau $\mathbf m = \bar{\mathbf s}$. $\blacksquare$ ¦ **Proof.** Write $\bar{\mathbf s}$ for the mean of the points. Then $\frac1M\sum\|\mathbf s_i - \mathbf m\|^2 = \frac1M\sum\|\mathbf s_i - \bar{\mathbf s}\|^2 + \|\bar{\mathbf s} - \mathbf m\|^2$, because the cross terms add up to zero. The second term is zero exactly when $\mathbf m = \bar{\mathbf s}$. $\blacksquare$
. **Sinyal ortogonal.** Di sini $\|\bar{\mathbf s}\|^2 = \frac EM$, jadi energinya turun menjadi $E\left(1 - \frac1M\right)$. Susunan itu disebut **simpleks**. Untuk $M = 2$ hasilnya sepasang sinyal $\pm$, yang hemat 3 dB. ¦ **Orthogonal signals.** Here $\|\bar{\mathbf s}\|^2 = \frac EM$, so the energy falls to $E\left(1 - \frac1M\right)$. That arrangement is called the **simplex** set. For $M = 2$ it is a pair of signals $\pm$, which saves 3 dB.
}
{ **Dua nada.** Nada $\cos2\pi f_1t$ dan $\cos2\pi f_2t$ berlangsung selama $T$, dan $f_1 + f_2$ kelipatan $\frac1{2T}$. Buktikan bahwa jarak frekuensi terkecil yang membuatnya ortogonal adalah $\frac{1}{2T}$. Mengapa jarak itu menjadi $\frac1T$ kalau fasenya tidak diketahui? ¦ **Two tones.** The tones $\cos2\pi f_1t$ and $\cos2\pi f_2t$ last for $T$, and $f_1 + f_2$ is a multiple of $\frac1{2T}$. Prove that the smallest spacing that makes them orthogonal is $\frac{1}{2T}$. Why does it become $\frac1T$ when the phase is unknown?
. **Bukti.** $\int_0^T\cos2\pi f_1t\cos2\pi f_2t\,dt = \frac{\sin2\pi(f_1-f_2)T}{4\pi(f_1-f_2)} + \frac{\sin2\pi(f_1+f_2)T}{4\pi(f_1+f_2)}$. Suku kedua nol karena syaratnya. Suku pertama pertama kali nol di $2(f_1-f_2)T = 1$. $\blacksquare$ ¦ **Proof.** $\int_0^T\cos2\pi f_1t\cos2\pi f_2t\,dt = \frac{\sin2\pi(f_1-f_2)T}{4\pi(f_1-f_2)} + \frac{\sin2\pi(f_1+f_2)T}{4\pi(f_1+f_2)}$. The second term is zero by the condition. The first is zero for the first time at $2(f_1-f_2)T = 1$. $\blacksquare$
. **Fase yang tidak diketahui.** Nadanya lalu juga memuat bagian sinus, dan suku $\frac{1-\cos2\pi\Delta T}{\Delta}$ harus nol juga, dengan $\Delta = f_1 - f_2$. Itu membutuhkan $\Delta T$ yang bulat. ¦ **Unknown phase.** The tone then also contains a sine part, and the term $\frac{1-\cos2\pi\Delta T}{\Delta}$ must vanish as well, with $\Delta = f_1 - f_2$. That needs $\Delta T$ to be a whole number.
}
{ **Ketaksamaan Bessel.** Buktikan $\sum_k|\langle x,\phi_k\rangle|^2 \le \|x\|^2$ untuk himpunan ortonormal apa pun. Lalu: bisakah sebuah sinyal berenergi 1 sekaligus mirip (korelasi paling sedikit 0.4) dengan 7 gelombang ortonormal? ¦ **Bessel’s inequality.** Prove $\sum_k|\langle x,\phi_k\rangle|^2 \le \|x\|^2$ for any orthonormal set. Then: can a signal of energy 1 resemble (with a correlation of at least 0.4) 7 orthonormal waveforms at once?
. **Bukti.** $0 \le \|x - \hat x\|^2 = \|x\|^2 - \sum|\langle x,\phi_k\rangle|^2$. $\blacksquare$ ¦ **Proof.** $0 \le \|x - \hat x\|^2 = \|x\|^2 - \sum|\langle x,\phi_k\rangle|^2$. $\blacksquare$
. **Jawabannya.** $7\cdot0.4^2 = 1.12 > 1$, jadi itu mustahil. Paling banyak 6 gelombang. ¦ **The answer.** $7\cdot0.4^2 = 1.12 > 1$, so it is impossible. At most 6 waveforms.
}
? Dua sinyal diwakili titik $(3,4)$ dan $(0,0)$. Berapa energi yang pertama dan jarak keduanya? ¦ Two signals are represented by the points $(3,4)$ and $(0,0)$. What are the energy of the first and the distance between them?
+ 25 dan 5 ¦ 25 and 5
- 7 dan 5 ¦ 7 and 5
- 5 dan 25 ¦ 5 and 25
- 12 dan 7 ¦ 12 and 7
^ Energi adalah kuadrat panjangnya, $3^2 + 4^2$. ¦ The energy is the squared length, $3^2 + 4^2$.
? Berapa dimensi yang dibutuhkan ketiga gelombang $s$, $2s$ dan $-s$? ¦ How many dimensions do the three waveforms $s$, $2s$ and $-s$ need?
+ 1
- 2
- 3
- 0
^ Semuanya kelipatan dari satu fungsi. ¦ They are all multiples of one function.
? Dua sinyal ortogonal masing-masing berenergi $E$. Berapa jaraknya? ¦ Two orthogonal signals each have energy $E$. What is the distance between them?
+ $\sqrt{2E}$
- $2\sqrt E$
- $\sqrt E$
- $E$
^ Itu Pythagoras. Sepasang sinyal $\pm$ memberi jarak yang lebih besar, $2\sqrt E$. ¦ That is Pythagoras. A pair of signals $\pm$ gives a larger distance, $2\sqrt E$.
? Bagaimana arah selisih $x - \hat x$ terhadap ruang bagian $S$? ¦ How is the error $x - \hat x$ directed relative to the subspace $S$?
+ Ia tegak lurus terhadap $S$ ¦ It is orthogonal to $S$
- Ia sejajar dengan $S$ ¦ It is parallel to $S$
- Ia selalu nol ¦ It is always zero
- Ia selalu lebih panjang dari $x$ ¦ It is always longer than $x$
^ Itulah isi teorema proyeksi. ¦ That is what the projection theorem says.
? Berapa dimensi real yang tersedia di pita dasar 5 kHz selama 2 s? ¦ How many real dimensions are available in a 5 kHz baseband over 2 s?
+ 20 000
- 10 000
- 5000
- 40 000
^ $2WT = 2\cdot5000\cdot2$.
? Gram-Schmidt dijalankan dengan urutan yang lain. Apa yang tetap sama? ¦ Gram-Schmidt is run in another order. What stays the same?
+ Semua jarak dan energi ¦ All distances and energies
- Fungsi basisnya ¦ The basis functions
- Koordinat titik-titiknya ¦ The coordinates of the points
- Tidak ada yang sama ¦ Nothing stays the same
^ Titik-titiknya hanya berputar atau tercermin bersama-sama. ¦ The points only rotate or reflect together.
`),

lesson('kd-nyquist', 'kd-gelombang', 'Pulsa yang nggak saling ganggu ¦ Pulses that do not interfere', 'Bab ini menjelaskan berapa simbol per detik yang muat di sebuah pita tanpa simbol yang satu merusak simbol berikutnya. ¦ This chapter explains how many symbols per second fit into a band without one symbol spoiling the next.', String.raw`
. Untuk mengirim deretan bilangan $a_0, a_1, a_2, \dots$ kita mengirim satu pulsa setiap $T$ detik dan mengalikan pulsa ke-$k$ dengan $a_k$. Pulsa yang pendek butuh pita yang lebar. Pulsa yang sempit pitanya berlangsung lama, jadi ia masih terasa saat pulsa berikutnya datang. Berapa cepat kita boleh mengirim? ¦ To send a list of numbers $a_0, a_1, a_2, \dots$ we send one pulse every $T$ seconds and multiply pulse $k$ by $a_k$. A short pulse needs a wide band. A pulse of narrow bandwidth lasts long, so it is still felt when the next pulse arrives. How fast may we send?
: PAM ¦ PAM :: Modulasi amplitudo pulsa: $u(t) = \sum_ka_k\,g(t-kT)$, dengan $g$ bentuk pulsanya dan $T$ waktu simbolnya. ¦ Pulse amplitude modulation: $u(t) = \sum_ka_k\,g(t-kT)$, with $g$ the shape of the pulse and $T$ the symbol time.
: Gangguan antarsimbol (ISI) ¦ Intersymbol interference (ISI) :: Sumbangan simbol-simbol lain pada nilai yang dibaca penerima untuk satu simbol. ¦ The contribution of other symbols to the value that the receiver reads for one symbol.
. Penerima menyaring sinyalnya dengan sebuah filter $h$ dan membaca nilainya di $t = kT$. Yang ia lihat adalah pulsa gabungan $p = g * h$, yaitu [konvolusi](#/signals/lessons/konvolusi) keduanya. ¦ The receiver passes the signal through a filter $h$ and reads its value at $t = kT$. What it sees is the combined pulse $p = g * h$, their [convolution](#/signals/lessons/konvolusi).
# Kriteria Nyquist ¦ The Nyquist criterion
. Pulsa boleh tumpang tindih, asalkan setiap pulsa bernilai nol tepat di saat simbol-simbol yang lain dibaca. Harry Nyquist menerjemahkan syarat itu ke frekuensi pada tahun 1928. Tulis $P(f)$ untuk transformasi Fourier $p(t)$. ¦ Pulses may overlap, as long as each pulse is zero exactly when the other symbols are read. Harry Nyquist translated that condition to frequency in 1928. Write $P(f)$ for the Fourier transform of $p(t)$.
{! Cuplikannya tepat $a_k$, tanpa ISI, untuk semua deretan jika dan hanya jika $\sum_mP\left(f - \frac mT\right) = T$ untuk semua $f$. ¦ The samples are exactly $a_k$, with no ISI, for all sequences if and only if $\sum_mP\left(f - \frac mT\right) = T$ for all $f$.
. **Asumsi:** $p$ kontinu, dan $P$ meluruh cukup cepat supaya jumlahnya konvergen. ¦ **Assumptions:** $p$ is continuous, and $P$ decays fast enough for the sum to converge.
. **Langkah 1: syarat dalam waktu.** Cuplikan ke-$n$ adalah $\sum_ka_kp((n-k)T)$. Ia sama dengan $a_n$ untuk semua deretan tepat kalau $p(0) = 1$ dan $p(nT) = 0$ untuk $n \ne 0$. ¦ **Step 1: the condition in time.** Sample $n$ is $\sum_ka_kp((n-k)T)$. It equals $a_n$ for all sequences exactly when $p(0) = 1$ and $p(nT) = 0$ for $n \ne 0$.
. **Langkah 2: pindah ke frekuensi.** Potong integralnya menjadi potongan selebar $\frac1T$ dan tumpuk: ¦ **Step 2: move to frequency.** Cut the integral into pieces of width $\frac1T$ and stack them:
= p(nT) = \int P(f)e^{j2\pi fnT}df = \int_{-1/2T}^{1/2T}\Big[\sum_mP\left(f - \tfrac mT\right)\Big]e^{j2\pi fnT}df
. **Langkah 3: baca sebagai deret Fourier.** Itu koefisien Fourier dari fungsi periodik di dalam kurung, dikalikan $\frac1T$. Hanya koefisien ke-0 yang tidak nol tepat kalau fungsinya konstan, dan $p(0) = 1$ memberi nilai $T$. $\blacksquare$ ¦ **Step 3: read it as a Fourier series.** Those are the Fourier coefficients of the periodic function in the bracket, times $\frac1T$. Only the zeroth is nonzero exactly when the function is constant, and $p(0) = 1$ gives the value $T$. $\blacksquare$
. **Artinya.** Pita dasar selebar $W$ membawa paling banyak $2W$ simbol per detik. Kalau $W < \frac{1}{2T}$, salinan-salinan $P$ tidak bersentuhan, dan jumlahnya pasti berlubang. ¦ **What it means.** A baseband of width $W$ carries at most $2W$ symbols per second. If $W < \frac{1}{2T}$, the copies of $P$ do not touch, and their sum must have holes.
. **Batas berlakunya:** kriteria ini hanya tentang ISI. Sistem modern sering membiarkan ISI, lalu menghapusnya dengan sebuah penyama atau dengan algoritma [Viterbi](#/signals/lessons/kd-viterbi). ¦ **Where it stops:** the criterion is about ISI alone. Modern systems often allow ISI, then remove it with an equaliser or with the [Viterbi](#/signals/lessons/kd-viterbi) algorithm.
}
. Tepat di batasnya pulsanya $p = \text{sinc}\frac tT$. Ekornya hanya turun seperti $\frac1t$, dan filter dengan tepi setajam itu mustahil dibuat. Dalam praktik orang memakai pulsa yang sedikit lebih lebar pitanya. ¦ Right at the limit the pulse is $p = \text{sinc}\frac tT$. Its tails fall only like $\frac1t$, and a filter with such sharp edges is impossible to build. In practice people use a pulse of slightly larger bandwidth.
: Raised cosine ¦ Raised cosine :: Pulsa Nyquist dengan tepi pita yang melandai seperti kosinus. Angka $\alpha$ di antara 0 dan 1, yaitu faktor **roll-off**, memberi pita $W = \frac{1+\alpha}{2T}$ dan ekor yang turun seperti $\frac{1}{t^3}$. ¦ A Nyquist pulse whose band edges fall off like a cosine. The number $\alpha$ between 0 and 1, the **roll-off** factor, gives a bandwidth $W = \frac{1+\alpha}{2T}$ and tails that fall like $\frac{1}{t^3}$.
= p(t) = \text{sinc}\frac tT\cdot\frac{\cos(\pi\alpha t/T)}{1 - (2\alpha t/T)^2}
& kd-cosinus Pulsa raised cosine dan spektrumnya. Geser $\alpha$. ¦ The raised cosine pulse and its spectrum. Move $\alpha$.
. Kriteria itu hanya menentukan gabungan pemancar dan penerima. Bagaimana kita membaginya? Pilihan yang terbaik melawan derau adalah **filter cocok**, yaitu filter penerima yang respons impulsnya pulsa pemancar yang dibalik dalam waktu. Alasannya ada di bab [derau](#/signals/lessons/kd-derau). ¦ The criterion fixes only the combination of transmitter and receiver. How do we split it? The best choice against noise is the **matched filter**, a receive filter whose impulse response is the transmit pulse reversed in time. The reason is in the chapter on [noise](#/signals/lessons/kd-derau).
{! Kalau penerimanya filter cocok $h(t) = \overline{g(-t)}$, maka ketiga hal ini setara: tidak ada ISI, geseran $g(t-kT)$ **ortonormal**, dan $|G(f)|^2$ memenuhi kriteria Nyquist. ¦ If the receiver is the matched filter $h(t) = \overline{g(-t)}$, then these three are equivalent: there is no ISI, the shifts $g(t-kT)$ are **orthonormal**, and $|G(f)|^2$ satisfies the Nyquist criterion.
. **Asumsi:** $g$ berenergi 1, dan kanalnya rata di seluruh pita. ¦ **Assumptions:** $g$ has unit energy, and the channel is flat over the band.
. **Bukti.** $p(nT) = \int g(\tau)\overline{g(\tau - nT)}d\tau = \langle g,g(\cdot - nT)\rangle$. Itu 1 untuk $n = 0$ dan 0 untuk yang lain tepat kalau geseran-geserannya ortonormal. Di frekuensi $P = G\,\overline G = |G|^2$. $\blacksquare$ ¦ **Proof.** $p(nT) = \int g(\tau)\overline{g(\tau - nT)}d\tau = \langle g,g(\cdot - nT)\rangle$. That is 1 for $n = 0$ and 0 otherwise exactly when the shifts are orthonormal. In frequency $P = G\,\overline G = |G|^2$. $\blacksquare$
. **Artinya.** Pemancar dan penerima masing-masing memakai **akar** dari raised cosine. Setiap simbol mendapat satu sumbu koordinatnya sendiri, jadi PAM adalah [ruang sinyal](#/signals/lessons/kd-ruang) yang terus berjalan. ¦ **What it means.** Transmitter and receiver each use the square **root** of a raised cosine. Every symbol gets its own coordinate axis, so PAM is a running [signal space](#/signals/lessons/kd-ruang).
. **Batas berlakunya:** pantulan di kanal merusak sifat ortonormal itu. ¦ **Where it stops:** echoes in the channel destroy the orthonormality.
}
# Berapa bit per simbol ¦ Bits per symbol
. Simbol $a_k$ tidak harus $\pm1$. Kalau ia bisa mengambil $M$ nilai, ia membawa $\log_2M$ bit. Harganya energi, karena nilai yang lebih banyak dengan jarak yang sama mengisi daerah yang lebih lebar. ¦ The symbol $a_k$ need not be $\pm1$. If it can take $M$ values, it carries $\log_2M$ bits. The price is energy, because more values at the same spacing fill a wider region.
: QAM ¦ QAM :: Modulasi dengan dua sumbu PAM sekaligus, sehingga simbolnya titik-titik dalam sebuah kisi persegi. [Bab berikutnya](#/signals/lessons/kd-pembawa) menjelaskan dari mana sumbu yang kedua datang. ¦ Modulation with two PAM axes at once, so that the symbols are points of a square grid. The [next chapter](#/signals/lessons/kd-pembawa) explains where the second axis comes from.
{= PAM dengan $M$ tingkat berjarak $d$ memakai nilai $\pm\frac d2, \pm\frac{3d}2, \dots$ Berapa energi rata-ratanya? ¦ PAM with $M$ levels at spacing $d$ uses the values $\pm\frac d2, \pm\frac{3d}2, \dots$ What is its mean energy?
. **Hitung.** Dari $\sum_{j=1}^{M/2}(2j-1)^2 = \frac{M(M^2-1)}{6}$ didapat $E_s = \frac{d^2(M^2-1)}{12}$. ¦ **Compute.** From $\sum_{j=1}^{M/2}(2j-1)^2 = \frac{M(M^2-1)}{6}$ we get $E_s = \frac{d^2(M^2-1)}{12}$.
. **Untuk QAM.** Setiap sumbu punya $\sqrt M$ tingkat, jadi $E_s = 2\cdot\frac{d^2(M-1)}{12} = \frac{d^2(M-1)}{6}$. ¦ **For QAM.** Each axis has $\sqrt M$ levels, so $E_s = 2\cdot\frac{d^2(M-1)}{12} = \frac{d^2(M-1)}{6}$.
. **Artinya.** Satu bit tambahan menggandakan $M$. Di PAM energinya menjadi kira-kira **empat kali**, yaitu 6 dB. Di QAM hanya dua kali, yaitu 3 dB. ¦ **What it means.** One more bit doubles $M$. In PAM the energy becomes about **four times** as large, which is 6 dB. In QAM it only doubles, which is 3 dB.
}
{= Sebuah kanal satelit punya lebar 36 MHz di sekitar frekuensi pembawanya. Berapa laju bitnya dengan $\alpha = 0.2$ dan 16-QAM? ¦ A satellite channel is 36 MHz wide around its carrier frequency. What is its bit rate with $\alpha = 0.2$ and 16-QAM?
. **Laju simbolnya.** Di sekitar pembawa lebarnya dua kali pita dasar, yaitu $\frac{1+\alpha}{T}$. Jadi $\frac1T = \frac{36}{1.2} = 30$ juta simbol per detik. ¦ **The symbol rate.** Around a carrier the width is twice the baseband, which is $\frac{1+\alpha}{T}$. So $\frac1T = \frac{36}{1.2} = 30$ million symbols per second.
. **Laju bitnya.** 16-QAM membawa 4 bit per simbol, jadi 120 Mbit/s. ¦ **The bit rate.** 16-QAM carries 4 bits per symbol, so 120 Mbit/s.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Nilai ¦ Value |
| Syarat tanpa ISI ¦ Condition for no ISI | $\sum_mP\left(f - \frac mT\right) = T$ |
| Laju simbol terbesar di pita dasar $W$ ¦ Highest symbol rate in a baseband $W$ | $2W$ |
| Pita raised cosine ¦ Raised cosine bandwidth | $\frac{1+\alpha}{2T}$ |
| Energi PAM ¦ PAM energy | $\frac{d^2(M^2-1)}{12}$ |
| Energi QAM ¦ QAM energy | $\frac{d^2(M-1)}{6}$ |
# Tantangan ¦ Challenges
{ **Mengapa sinc berbahaya.** Penerimanya membaca terlambat $\epsilon T$. Buktikan bahwa ISI terburuk pulsa sinc, atas semua deretan $\pm1$, **tak hingga**, sedangkan untuk raised cosine dengan $\alpha > 0$ berhingga. ¦ **Why sinc is dangerous.** The receiver reads late by $\epsilon T$. Prove that the worst ISI of the sinc pulse, over all $\pm1$ sequences, is **infinite**, while for a raised cosine with $\alpha > 0$ it is finite.
. **Pulsa sinc.** $\text{sinc}(n+\epsilon) = \frac{(-1)^n\sin\pi\epsilon}{\pi(n+\epsilon)}$. Deretan yang terburuk memilih tanda yang membuat semua suku positif: $\frac{\sin\pi\epsilon}{\pi}\sum\frac{1}{|n+\epsilon|} = \infty$, karena itu sebuah deret harmonik. ¦ **The sinc pulse.** $\text{sinc}(n+\epsilon) = \frac{(-1)^n\sin\pi\epsilon}{\pi(n+\epsilon)}$. The worst sequence picks signs that make every term positive: $\frac{\sin\pi\epsilon}{\pi}\sum\frac{1}{|n+\epsilon|} = \infty$, because that is a harmonic series.
. **Raised cosine.** Dengan ekor $\frac{1}{n^3}$ jumlahnya konvergen. $\blacksquare$ ¦ **The raised cosine.** With $\frac{1}{n^3}$ tails the sum converges. $\blacksquare$
}
{ **Simetri tepi pita.** Buktikan bahwa setiap spektrum real dan genap dengan $P(f) = T$ untuk $|f| \le \frac{1-\alpha}{2T}$ dan simetri $P\left(\frac{1}{2T} - x\right) + P\left(\frac{1}{2T} + x\right) = T$ memenuhi kriteria Nyquist. Pakai itu untuk spektrum segitiga dengan $W = \frac1T$. ¦ **Band-edge symmetry.** Prove that every real and even spectrum with $P(f) = T$ for $|f| \le \frac{1-\alpha}{2T}$ and the symmetry $P\left(\frac{1}{2T} - x\right) + P\left(\frac{1}{2T} + x\right) = T$ satisfies the Nyquist criterion. Apply this to a triangular spectrum with $W = \frac1T$.
. **Bukti.** Di sekitar $f = \frac{1}{2T} - x$ hanya ada dua salinan: $P(f)$ dan $P\left(f - \frac1T\right) = P\left(-\frac{1}{2T} - x\right) = P\left(\frac{1}{2T} + x\right)$, karena $P$ genap. Jumlahnya $T$. $\blacksquare$ ¦ **Proof.** Near $f = \frac{1}{2T} - x$ only two copies are present: $P(f)$ and $P\left(f - \frac1T\right) = P\left(-\frac{1}{2T} - x\right) = P\left(\frac{1}{2T} + x\right)$, because $P$ is even. Their sum is $T$. $\blacksquare$
. **Segitiganya.** $P = T(1-|f|T)$ memberi $T\left[\left(\frac12+xT\right)+\left(\frac12-xT\right)\right] = T$ ✓. Pulsanya $\text{sinc}^2\frac tT$. ¦ **The triangle.** $P = T(1-|f|T)$ gives $T\left[\left(\frac12+xT\right)+\left(\frac12-xT\right)\right] = T$ ✓. Its pulse is $\text{sinc}^2\frac tT$.
}
{ **Duobiner.** Biarkan ISI yang sudah diketahui: $p(0) = p(T) = 1$, dan nol di kelipatan $T$ yang lain. Tunjukkan bahwa pita terkecilnya tetap $\frac{1}{2T}$, tetapi sekarang $P$ **kontinu**. Untuk $a_k = \pm1$, apa yang dilihat penerima, dan bagaimana kita mencegah satu galat menular? ¦ **Duobinary.** Allow a known ISI: $p(0) = p(T) = 1$, and zero at the other multiples of $T$. Show that the smallest bandwidth is still $\frac{1}{2T}$, but that $P$ is now **continuous**. With $a_k = \pm1$, what does the receiver see, and how do we keep one error from spreading?
. **Spektrumnya.** $P(f) = T(1 + e^{-j2\pi fT})$ di $|f| \le \frac{1}{2T}$. Besarnya $2T\cos\pi fT$, dan itu nol di tepi pitanya. $\blacksquare$ ¦ **The spectrum.** $P(f) = T(1 + e^{-j2\pi fT})$ on $|f| \le \frac{1}{2T}$. Its magnitude is $2T\cos\pi fT$, which is zero at the band edge. $\blacksquare$
. **Yang terlihat.** Penerima membaca $a_k + a_{k-1}$, yang bernilai $-2$, 0 atau 2. ¦ **What is seen.** The receiver reads $a_k + a_{k-1}$, which is $-2$, 0 or 2.
. **Mencegah penularan.** Kirim $b_k = d_k \oplus b_{k-1}$ sebagai ganti datanya $d_k$, dengan $\oplus$ penjumlahan modulo 2. Maka 0 berarti $d_k = 1$ dan $\pm2$ berarti $d_k = 0$. Penerima tidak perlu mengetahui simbol sebelumnya. ¦ **Keeping errors from spreading.** Send $b_k = d_k \oplus b_{k-1}$ instead of the data $d_k$, with $\oplus$ addition modulo 2. Then 0 means $d_k = 1$ and $\pm2$ means $d_k = 0$. The receiver need not know the previous symbol.
}
? Pita dasar sebuah kanal 4 kHz. Berapa simbol per detik paling banyak tanpa ISI? ¦ The baseband of a channel is 4 kHz. What is the greatest number of symbols per second without ISI?
+ 8000
- 4000
- 16 000
- 2000
^ Batasnya $2W$. ¦ The limit is $2W$.
? Pulsa raised cosine dengan $\alpha = 1$ dibandingkan dengan $\alpha = 0$. Berapa pitanya? ¦ A raised cosine with $\alpha = 1$ is compared with $\alpha = 0$. What is its bandwidth?
+ Dua kali lebih lebar ¦ Twice as wide
- Sama lebar ¦ Equally wide
- Setengahnya ¦ Half as wide
- Empat kali lebih lebar ¦ Four times as wide
^ Pitanya sebanding dengan $1 + \alpha$. ¦ The bandwidth is proportional to $1 + \alpha$.
? Berapa bit yang dibawa setiap simbol 64-QAM? ¦ How many bits does each 64-QAM symbol carry?
+ 6
- 64
- 8
- 3
^ $\log_264 = 6$.
? Pada laju simbol berapa pulsa $p(t) = \text{sinc}^2\frac tT$ tidak punya ISI? ¦ At which symbol rate does the pulse $p(t) = \text{sinc}^2\frac tT$ have no ISI?
+ $\frac1T$
- $\frac2T$
- $\frac{3}{2T}$
- Tidak ada laju seperti itu ¦ There is no such rate
^ Ia nol di semua kelipatan $T$, kecuali di 0. ¦ It is zero at every multiple of $T$ except 0.
? Apakah akar raised cosine sendirian punya ISI? ¦ Does a root raised cosine on its own have ISI?
+ Ya, dan ISI itu baru hilang setelah filter penerimanya ¦ Yes, and it goes away only after the receive filter
- Tidak, tidak pernah ¦ No, never
- Ya, tetapi hanya untuk QAM ¦ Yes, but only for QAM
- Ya, tetapi hanya di sekitar pembawa ¦ Yes, but only around a carrier
^ Yang memenuhi kriteria Nyquist adalah kuadratnya. ¦ It is its square that satisfies the Nyquist criterion.
? PAM 4 tingkat diganti PAM 8 tingkat dengan $d$ yang sama. Kira-kira berapa kali energi rata-ratanya naik? ¦ 4-level PAM is replaced by 8-level PAM with the same $d$. By roughly what factor does the mean energy rise?
+ 4.2 kali ¦ 4.2 times
- 2 kali ¦ 2 times
- 8 kali ¦ 8 times
- 1.5 kali ¦ 1.5 times
^ $\frac{8^2-1}{4^2-1} = \frac{63}{15}$.
`),

lesson('kd-pembawa', 'kd-gelombang', 'Naik ke frekuensi pembawa ¦ Up to a carrier', 'Bab ini menjelaskan cara memindahkan sinyal ke frekuensi radio, dan mengapa satu bilangan kompleks cukup untuk menggambarkannya. ¦ This chapter explains how to move a signal to radio frequency, and why one complex number is enough to describe it.', String.raw`
. Antena bekerja baik kalau ukurannya sebanding dengan panjang gelombangnya. Untuk sinyal 10 kHz panjang gelombangnya 30 km, jadi antenanya mustahil. Karena itu sinyalnya dipindahkan ke frekuensi yang jauh lebih tinggi, misalnya 2.4 GHz. ¦ An antenna works well when its size is comparable to the wavelength. For a 10 kHz signal the wavelength is 30 km, so the antenna would be impossible. That is why the signal is moved to a much higher frequency, such as 2.4 GHz.
: Pita dasar ¦ Baseband :: Sinyal $u(t)$ dengan frekuensi di sekitar 0, sebelum dipindahkan. ¦ The signal $u(t)$ with frequencies around 0, before it is moved.
: Pembawa ¦ Carrier :: Sinus dengan frekuensi tinggi $f_c$ yang amplitudo dan fasenya diubah-ubah oleh sinyal pita dasar. ¦ A sine of high frequency $f_c$ whose amplitude and phase are varied by the baseband signal.
. Pada frekuensi yang sama ada kosinus dan sinus. Keduanya ternyata tidak saling mengganggu, jadi satu pembawa bisa membawa dua sinyal real sekaligus. Kita menulis keduanya sebagai satu sinyal kompleks $u = u_I + ju_Q$. ¦ At one frequency there are a cosine and a sine. They turn out not to interfere, so one carrier can carry two real signals at once. We write them as one complex signal $u = u_I + ju_Q$.
= x(t) = \sqrt2\,\text{Re}\{u(t)e^{j2\pi f_ct}\} = \sqrt2\,[u_I(t)\cos2\pi f_ct - u_Q(t)\sin2\pi f_ct]
: Cabang I dan Q ¦ I and Q branches :: $u_I$ (in-phase) mengendalikan kosinusnya, dan $u_Q$ (quadrature) sinusnya. Faktor $\sqrt2$ membuat energi $x$ sama dengan energi $u$. ¦ $u_I$ (in-phase) controls the cosine, and $u_Q$ (quadrature) the sine. The factor $\sqrt2$ makes the energy of $x$ equal to that of $u$.
@ kd-iq Modulator I/Q dan penerimanya. Setiap cabang real, tetapi bersama-sama keduanya satu bilangan kompleks. ¦ An I/Q modulator and its receiver. Each branch is real, but together they are one complex number.
# Padanan pita dasar ¦ The baseband equivalent
{! Kalau $u$ berpita kurang dari $f_c$, maka $\langle x_1,x_2\rangle = \text{Re}\langle u_1,u_2\rangle$. Jadi energi dan semua jarak sama persis di pita dasar dan di sekitar pembawa. ¦ If $u$ has bandwidth below $f_c$, then $\langle x_1,x_2\rangle = \text{Re}\langle u_1,u_2\rangle$. So energies and all distances are exactly the same at baseband and around the carrier.
. **Asumsi:** $U(f) = 0$ untuk $|f| \ge f_c$. Kita menulis $\omega_c = 2\pi f_c$. ¦ **Assumption:** $U(f) = 0$ for $|f| \ge f_c$. We write $\omega_c = 2\pi f_c$.
. **Langkah 1: tulis tanpa bagian real.** $x = \frac{1}{\sqrt2}(ue^{j\omega_ct} + \bar ue^{-j\omega_ct})$. Kalikan dua sinyal seperti itu: ¦ **Step 1: write it without the real part.** $x = \frac{1}{\sqrt2}(ue^{j\omega_ct} + \bar ue^{-j\omega_ct})$. Multiply two such signals:
= \int x_1x_2\,dt = \frac12\int(u_1\bar u_2 + \bar u_1u_2)\,dt + \text{Re}\int u_1u_2e^{j2\omega_ct}dt
. **Langkah 2: suku terakhirnya nol.** Suku itu adalah spektrum $u_1u_2$ di $-2f_c$. Tetapi $u_1u_2$ berpita kurang dari $2f_c$, jadi spektrumnya di sana nol. $\blacksquare$ ¦ **Step 2: the last term is zero.** That term is the spectrum of $u_1u_2$ at $-2f_c$. But $u_1u_2$ has bandwidth below $2f_c$, so its spectrum is zero there. $\blacksquare$
. **Artinya.** Ambil $u_1 = a$ dan $u_2 = jb$ dengan $a$ dan $b$ real. Keduanya ortogonal, jadi I dan Q berjalan sendiri-sendiri. Selanjutnya kita boleh melupakan pembawanya dan menghitung hanya dengan $u$. ¦ **What it means.** Take $u_1 = a$ and $u_2 = jb$ with real $a$ and $b$. They are orthogonal, so I and Q travel separately. From here on we may forget the carrier and compute with $u$ alone.
. **Batas berlakunya:** pada radio pita ultra lebar (UWB) dan radar tembus tanah pitanya sebesar $f_c$, dan gambaran ini tidak berlaku lagi. ¦ **Where it stops:** in ultra-wideband (UWB) radio and ground-penetrating radar the bandwidth is as large as $f_c$, and this picture no longer holds.
}
. Untuk kembali ke pita dasar penerima mengalikan $x(t)$ dengan pembawa buatannya sendiri dan membuang frekuensi tinggi dengan filter low-pass. Osilatornya tidak pernah tepat sefase dengan pemancar. ¦ To return to baseband the receiver multiplies $x(t)$ by a carrier of its own making and removes high frequencies with a low-pass filter. Its oscillator is never exactly in phase with the transmitter.
: Konstelasi ¦ Constellation :: Gambar semua nilai simbol $u$ yang mungkin sebagai titik di bidang kompleks. ¦ The picture of all possible symbol values $u$ as points in the complex plane.
{! Penerima yang fase osilatornya salah $\theta$ melihat $u\,e^{-j\theta}$: seluruh konstelasi berputar. Setelah kanal $h$ yang rata di pita sempit sekitar $f_c$ ia melihat $H(f_c)\,u\,e^{-j\theta}$. ¦ A receiver whose oscillator is off by a phase $\theta$ sees $u\,e^{-j\theta}$: the whole constellation turns. After a channel $h$ that is flat across the narrow band around $f_c$ it sees $H(f_c)\,u\,e^{-j\theta}$.
. **Asumsi:** filter low-pass-nya sempurna, dan $H$ hampir konstan di pitanya. ¦ **Assumptions:** the low-pass filter is perfect, and $H$ is nearly constant across the band.
. **Langkah 1: fasenya.** $\sqrt2\,x(t)e^{-j(\omega_ct+\theta)} = ue^{-j\theta} + \bar ue^{-j(2\omega_ct+\theta)}$, dan filter low-pass membuang suku kedua. ¦ **Step 1: the phase.** $\sqrt2\,x(t)e^{-j(\omega_ct+\theta)} = ue^{-j\theta} + \bar ue^{-j(2\omega_ct+\theta)}$, and the low-pass filter removes the second term.
. **Langkah 2: kanalnya.** Di dekat $f_c$ berlaku $X(f)H(f) \approx H(f_c)X(f)$. $\blacksquare$ ¦ **Step 2: the channel.** Near $f_c$ we have $X(f)H(f) \approx H(f_c)X(f)$. $\blacksquare$
. **Artinya.** Kanal radio yang sempit adalah **perkalian dengan satu bilangan kompleks**. Besarnya redaman, dan sudutnya pergeseran fase. ¦ **What it means.** A narrow radio channel is **multiplication by one complex number**. Its magnitude is the attenuation, and its angle the phase shift.
. **Batas berlakunya:** kalau osilatornya salah **frekuensi** sebesar $\Delta f$, $\theta = 2\pi\Delta f\,t$ terus berputar dan harus dikejar. ¦ **Where it stops:** if the oscillator is off in **frequency** by $\Delta f$, $\theta = 2\pi\Delta f\,t$ keeps turning and has to be tracked.
}
{= 16-QAM punya titik di $\pm1$ dan $\pm3$ pada setiap sumbu. Pada salah fase berapa titik sudut (3, 3) melewati batas keputusannya, tanpa derau? ¦ 16-QAM has points at $\pm1$ and $\pm3$ on each axis. At which phase error does the corner point (3, 3) cross its decision boundary, without noise?
. **Hitung.** Titik itu berjarak $\sqrt{18} = 4.243$ dari pusat, dengan sudut 45°. Batas di antara 1 dan 3 ada di 2. Jadi $\cos(45° + \theta) = \frac{2}{4.243}$, dan $\theta = 61.9° - 45° = 16.9°$. ¦ **Compute.** That point is $\sqrt{18} = 4.243$ from the centre, at an angle of 45°. The boundary between 1 and 3 is at 2. So $\cos(45° + \theta) = \frac{2}{4.243}$, and $\theta = 61.9° - 45° = 16.9°$.
. **Artinya.** QPSK, yang hanya punya satu titik di setiap kuadran, tahan sampai 45°. Konstelasi yang padat lebih peka terhadap fase. ¦ **What it means.** QPSK, which has only one point in each quadrant, survives up to 45°. Dense constellations are more sensitive to phase.
}
{= Sebuah kristal osilator punya ketelitian 20 ppm (20 per sejuta), dan $f_c = 2.4$ GHz. Seberapa cepat konstelasinya berputar, dan setelah berapa simbol sepanjang 1 µs QPSK rusak? ¦ An oscillator crystal is accurate to 20 ppm (20 parts per million), and $f_c = 2.4$ GHz. How fast does the constellation turn, and after how many symbols of 1 µs does QPSK break?
. **Hitung.** $\Delta f = 20\cdot10^{-6}\cdot2.4\cdot10^9 = 48$ kHz. Dalam 1 µs konstelasinya berputar $360°\cdot0.048 = 17.3°$. Batas 45° tercapai setelah **2.6** simbol. ¦ **Compute.** $\Delta f = 20\cdot10^{-6}\cdot2.4\cdot10^9 = 48$ kHz. In 1 µs the constellation turns by $360°\cdot0.048 = 17.3°$. The limit of 45° is reached after **2.6** symbols.
. **Artinya.** Itu sebabnya setiap paket WiFi dimulai dengan pola yang sudah diketahui, supaya penerima bisa mengukur $\Delta f$. ¦ **What it means.** That is why every WiFi packet starts with a known pattern, so that the receiver can measure $\Delta f$.
}
& kd-putar Konstelasi 16-QAM dengan fase yang salah. Geser sudutnya, dan lihat titik mana yang menyeberangi garis. ¦ A 16-QAM constellation with a phase error. Move the angle and see which points cross the lines.
# Ringkasan ¦ Summary
| Kejadian di sekitar pembawa ¦ What happens around the carrier | Di pita dasar ¦ At baseband |
| Kosinus dan sinus ¦ Cosine and sine | Bagian real dan imajiner $u$ ¦ Real and imaginary part of $u$ |
| Salah fase $\theta$ ¦ Phase error $\theta$ | Dikalikan $e^{-j\theta}$ ¦ Multiplied by $e^{-j\theta}$ |
| Kanal yang sempit ¦ A narrow channel | Dikalikan $H(f_c)$ ¦ Multiplied by $H(f_c)$ |
| Salah frekuensi $\Delta f$ ¦ Frequency error $\Delta f$ | Konstelasi terus berputar ¦ The constellation keeps turning |
| Lebar pita $2W$ ¦ Bandwidth $2W$ | Pita dasar $W$ ¦ Baseband $W$ |
# Tantangan ¦ Challenges
{ **OFDM.** Kirim blok $N$ simbol $X_k$ sebagai IDFT-nya, didahului salinan $L$ sampel terakhirnya (**cyclic prefix**). Kanalnya $h$ dengan panjang paling besar $L+1$. Buktikan bahwa penerima melihat $Y_k = H_kX_k$: kanal dengan gema pecah menjadi $N$ kanal tanpa gema. Berapa persen waktu yang terbuang di WiFi ($N = 64$, $L = 16$)? ¦ **OFDM.** Send a block of $N$ symbols $X_k$ as its inverse DFT, preceded by a copy of its last $L$ samples (a **cyclic prefix**). The channel is $h$, of length at most $L+1$. Prove that the receiver sees $Y_k = H_kX_k$: a channel with echoes falls apart into $N$ channels without. What percentage of the time does WiFi lose ($N = 64$, $L = 16$)?
. **Bukti.** Buang $L$ sampel yang pertama. Yang tersisa $y[n] = \sum_mh[m]x[n-m]$. Karena awalan itu, $x[n-m]$ untuk $n - m < 0$ tepat sama dengan $x[(n-m) \bmod N]$. Jadi ini sebuah [konvolusi melingkar](#/signals/lessons/konvolusi-melingkar), dan DFT-nya sebuah perkalian. $\blacksquare$ ¦ **Proof.** Drop the first $L$ samples. What is left is $y[n] = \sum_mh[m]x[n-m]$. Thanks to the prefix, $x[n-m]$ for $n - m < 0$ is exactly $x[(n-m) \bmod N]$. So this is a [circular convolution](#/signals/lessons/konvolusi-melingkar), and its DFT is a product. $\blacksquare$
. **Yang terbuang.** $\frac{16}{80} = 20\%$. ¦ **What is lost.** $\frac{16}{80} = 20\%$.
}
{ **Mengambil pembawa dari udara.** Sinyal BPSK $a(t)\cos(\omega_ct+\theta)$ dengan $a = \pm1$ yang seimbang tidak punya garis spektrum di $f_c$. Tunjukkan bahwa mengkuadratkannya memunculkan $2f_c$, dan ketidakpastian apa yang tersisa. Bagaimana untuk QPSK? ¦ **Carrier out of thin air.** The BPSK signal $a(t)\cos(\omega_ct+\theta)$ with balanced $a = \pm1$ has no spectral line at $f_c$. Show that squaring it makes $2f_c$ appear, and which ambiguity remains. What about QPSK?
. **BPSK.** Karena $a^2 = 1$, kuadratnya $\cos^2(\omega_ct+\theta) = \frac12 + \frac12\cos(2\omega_ct + 2\theta)$. Membagi dua fasenya menyisakan dua kemungkinan, $\theta$ atau $\theta + 180°$. $\blacksquare$ ¦ **BPSK.** Because $a^2 = 1$, the square is $\cos^2(\omega_ct+\theta) = \frac12 + \frac12\cos(2\omega_ct + 2\theta)$. Halving the phase leaves two possibilities, $\theta$ or $\theta + 180°$. $\blacksquare$
. **QPSK.** Dibutuhkan pangkat empat, dan ketidakpastian yang tersisa kelipatan 90°. Pengodean **diferensial**, yang menyimpan data di perubahan fasenya, membuat ketidakpastian itu tidak berbahaya. ¦ **QPSK.** The fourth power is needed, and the ambiguity left is a multiple of 90°. **Differential** encoding, which stores the data in changes of phase, makes that ambiguity harmless.
}
{ **Bayangan cermin.** Cabang Q punya penguatan $1+\epsilon$ dan fasenya meleset $\varphi$, dan keduanya kecil. Buktikan bahwa yang terlihat kira-kira $u + \gamma\bar u$ dengan $|\gamma| = \frac12\sqrt{\epsilon^2+\varphi^2}$. Berapa dB penolakan bayangannya untuk 1% dan 1°? ¦ **The mirror image.** The Q branch has gain $1+\epsilon$ and its phase is off by $\varphi$, both small. Prove that what is seen is about $u + \gamma\bar u$ with $|\gamma| = \frac12\sqrt{\epsilon^2+\varphi^2}$. How many dB of image rejection do 1% and 1° give?
. **Bukti.** Sampai orde satu yang terlihat $u_I + j[(1+\epsilon)u_Q - \varphi u_I]$. Ganti $u_I = \frac{u+\bar u}{2}$ dan $ju_Q = \frac{u-\bar u}{2}$. Koefisien $\bar u$ adalah $-\frac\epsilon2 - \frac{j\varphi}{2}$. $\blacksquare$ ¦ **Proof.** To first order what is seen is $u_I + j[(1+\epsilon)u_Q - \varphi u_I]$. Put $u_I = \frac{u+\bar u}{2}$ and $ju_Q = \frac{u-\bar u}{2}$. The coefficient of $\bar u$ is $-\frac\epsilon2 - \frac{j\varphi}{2}$. $\blacksquare$
. **Angkanya.** $|\gamma| = \frac12\sqrt{0.01^2 + 0.01745^2} = 0.0101$, yaitu **40 dB**. ¦ **The numbers.** $|\gamma| = \frac12\sqrt{0.01^2 + 0.01745^2} = 0.0101$, which is **40 dB**.
}
? $u = 3 + 4j$ dan tidak berubah. Berapa amplitudo $x(t)$? ¦ $u = 3 + 4j$ and does not change. What is the amplitude of $x(t)$?
+ $5\sqrt2$
- 5
- 7
- $7\sqrt2$
^ Amplitudonya $\sqrt2|u|$. ¦ The amplitude is $\sqrt2|u|$.
? Fase osilator penerima salah 90°. Apa yang terjadi pada I dan Q? ¦ The phase of the receiver’s oscillator is off by 90°. What happens to I and Q?
+ Keduanya bertukar, dan salah satunya berbalik tanda ¦ They swap, and one of them changes sign
- Keduanya hilang ¦ Both vanish
- Keduanya tetap ¦ Both stay the same
- Keduanya dijumlahkan ¦ They are added together
^ Sinyalnya dikalikan $e^{-j90°} = -j$. ¦ The signal is multiplied by $e^{-j90°} = -j$.
? Mengapa modulasi amplitudo yang biasa boros pita? ¦ Why does ordinary amplitude modulation waste bandwidth?
+ Karena hanya cabang I yang dipakai ¦ Because only the I branch is used
- Karena frekuensi pembawanya terlalu tinggi ¦ Because its carrier frequency is too high
- Karena pitanya nol ¦ Because its bandwidth is zero
- Karena ia memakai fase ¦ Because it uses phase
^ Cabang Q kosong, padahal ia tidak memakan pita tambahan. ¦ The Q branch is empty, although it takes no extra bandwidth.
? Sinyal pita dasar dengan pita $W$ dipindahkan ke pembawa. Berapa lebar pitanya di sana? ¦ A baseband signal of bandwidth $W$ is moved to a carrier. How wide is it there?
+ $2W$
- $W$
- $\frac W2$
- $f_c + W$
^ Tetapi ia membawa simbol kompleks, jadi banyaknya bilangan per hertz tetap sama. ¦ But it carries complex symbols, so the number of values per hertz is unchanged.
? Efek Doppler menggeser frekuensi 100 Hz. Berapa putaran konstelasinya dalam 1 ms? ¦ The Doppler effect shifts the frequency by 100 Hz. By how much does the constellation turn in 1 ms?
+ 36°
- 0.1°
- 100°
- 360°
^ $360°\cdot100\cdot0.001$.
? Bagaimana OFDM memperbaiki kanal yang bergema? ¦ How does OFDM correct a channel with echoes?
+ Dengan satu pembagian kompleks untuk setiap subpembawa ¦ With one complex division for each subcarrier
- Dengan sebuah filter yang panjang ¦ With one long filter
- Dengan algoritma Viterbi ¦ With the Viterbi algorithm
- Dengan menaikkan dayanya ¦ By raising the power
^ $X_k = \frac{Y_k}{H_k}$.
`),
];
