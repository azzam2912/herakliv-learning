// Digital signal processing: single bins, spectral analysis, short-time spectra, multirate. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const SPECTRUM = [
lesson('goertzel', 'spektrum', 'Goertzel dan transformasi chirp ¦ Goertzel and the chirp transform', 'Bab ini menjelaskan cara menghitung satu titik DFT dengan satu perkalian per sampel, dan cara menghitung DFT untuk panjang berapa pun. ¦ This chapter explains how to compute one DFT bin with one multiplication per sample, and how to compute a DFT of any length.', String.raw`
. Setiap tombol telepon membunyikan dua nada sekaligus, yang dipilih dari delapan frekuensi. Sentral telepon hanya perlu tahu **dua mana** dari delapan nada itu yang sedang berbunyi. [FFT](#/signals/lessons/fft-dit) menghitung semua $N$ titik frekuensi sekaligus, jadi hampir semua pekerjaannya akan terbuang. Untuk beberapa frekuensi saja ada cara yang lebih kecil, yang bahkan tidak perlu menyimpan sampelnya. ¦ Every key of a telephone sounds two tones at once, chosen from eight frequencies. The exchange only needs to know **which two** of those eight tones are sounding. An [FFT](#/signals/lessons/fft-dit) computes all $N$ frequency bins at once, so nearly all its work would be wasted. For just a few frequencies there is a smaller way, which need not even store the samples.
. Ingat bahwa $W_N = e^{-j2\pi/N}$ dan $X[k] = \sum_{n=0}^{N-1}x[n]W_N^{kn}$. Bilangan $X[k]$ mengukur seberapa banyak frekuensi $\frac{kf_s}{N}$ ada di dalam sinyal, dan kita menyebutnya **titik** (bin) ke-$k$. ¦ Recall that $W_N = e^{-j2\pi/N}$ and $X[k] = \sum_{n=0}^{N-1}x[n]W_N^{kn}$. The number $X[k]$ measures how much of the frequency $\frac{kf_s}{N}$ is in the signal, and we call it **bin** number $k$.
# DFT sebagai filter ¦ The DFT as a filter
. Gagasannya adalah melihat jumlah di atas sebagai keluaran sebuah filter pada satu saat. Filter memproses sampel satu demi satu, jadi tidak ada yang perlu disimpan selain keadaan filternya. ¦ The idea is to see the sum above as the output of a filter at one instant. A filter processes the samples one by one, so nothing needs to be stored except the state of the filter.
: Algoritma Goertzel ¦ Goertzel algorithm :: Cara menghitung satu titik DFT dengan sebuah rekursi orde dua yang koefisiennya real, diikuti satu perhitungan kecil setelah sampel yang terakhir. ¦ A way to compute one DFT bin with a second-order recursion with real coefficients, followed by one small calculation after the last sample.
{! $X[k]$ adalah keluaran di $n = N$ dari filter $H_k(z) = \frac{1}{1 - W_N^{-k}z^{-1}}$, dan bisa dihitung dengan rekursi real $s[n] = x[n] + 2\cos\theta\,s[n-1] - s[n-2]$, dengan $\theta = \frac{2\pi k}{N}$. ¦ $X[k]$ is the output at $n = N$ of the filter $H_k(z) = \frac{1}{1 - W_N^{-k}z^{-1}}$, and can be computed with the real recursion $s[n] = x[n] + 2\cos\theta\,s[n-1] - s[n-2]$, where $\theta = \frac{2\pi k}{N}$.
. **Asumsi:** $x[n] = 0$ di luar $0 \dots N-1$, dan filternya mulai dari keadaan nol. ¦ **Assumptions:** $x[n] = 0$ outside $0 \dots N-1$, and the filter starts from the zero state.
. **Langkah 1: keluaran filternya adalah DFT.** Respons impulsnya $h_k[n] = W_N^{-kn}u[n]$. Tulis konvolusinya di $n = N$ dan pakai $W_N^{-kN} = 1$: ¦ **Step 1: the output of the filter is the DFT.** Its impulse response is $h_k[n] = W_N^{-kn}u[n]$. Write the convolution at $n = N$ and use $W_N^{-kN} = 1$:
= y_k[N] = \sum_{m=0}^{N-1}x[m]\,W_N^{-k(N-m)} = \sum_{m=0}^{N-1}x[m]\,W_N^{km} = X[k]
. **Langkah 2: buat penyebutnya real.** Kalikan pembilang dan penyebut dengan $1 - W_N^kz^{-1}$, yaitu faktor dengan kutub yang konjugat: ¦ **Step 2: make the denominator real.** Multiply numerator and denominator by $1 - W_N^kz^{-1}$, the factor with the conjugate pole:
= H_k(z) = \frac{1 - W_N^kz^{-1}}{(1 - W_N^{-k}z^{-1})(1 - W_N^kz^{-1})} = \frac{1 - e^{-j\theta}z^{-1}}{1 - 2\cos\theta\,z^{-1} + z^{-2}}
. **Langkah 3: kerjakan penyebutnya dulu.** Bagian $\frac{1}{1 - 2\cos\theta\,z^{-1} + z^{-2}}$ adalah rekursi untuk $s$. Koefisiennya real, jadi $s$ real untuk $x$ real. Pembilangnya hanya perlu dihitung sekali, setelah sampel yang terakhir: $X[k] = s[N] - e^{-j\theta}s[N-1]$. $\blacksquare$ ¦ **Step 3: do the denominator first.** The part $\frac{1}{1 - 2\cos\theta\,z^{-1} + z^{-2}}$ is the recursion for $s$. Its coefficients are real, so $s$ is real for real $x$. The numerator needs to be computed only once, after the last sample: $X[k] = s[N] - e^{-j\theta}s[N-1]$. $\blacksquare$
. **Artinya.** Filternya beresonansi di frekuensi $\theta$. Kalau frekuensi itu ada di masukan, $s$ membesar dari sampel ke sampel, seperti ayunan yang didorong pada irama yang tepat. ¦ **What it means.** The filter resonates at the frequency $\theta$. If that frequency is present in the input, $s$ grows from sample to sample, like a swing pushed at the right rhythm.
. **Batas berlakunya:** kutubnya tepat di lingkaran satuan, jadi galat pembulatan menumpuk seiring $N$, dan paling parah untuk $\theta$ yang kecil. Di sisi lain, $k$ tidak harus bulat. Frekuensi apa pun boleh, asal hanya besarnya yang dipakai. ¦ **Where it stops:** the poles are exactly on the unit circle, so rounding errors build up with $N$, and are worst for small $\theta$. On the other hand, $k$ need not be whole. Any frequency is allowed, as long as only the magnitude is used.
}
. Untuk mendeteksi sebuah nada kita hanya perlu dayanya. Misalkan $s_1 = s[N]$ dan $s_2 = s[N-1]$ adalah dua nilai $s$ yang terakhir. Dari $\lvert s_1 - e^{-j\theta}s_2\rvert^2$ kita mendapat rumus tanpa bilangan kompleks: ¦ To detect a tone we only need its power. Let $s_1 = s[N]$ and $s_2 = s[N-1]$ be the last two values of $s$. From $\lvert s_1 - e^{-j\theta}s_2\rvert^2$ we get a formula without complex numbers:
= |X[k]|^2 = s_1^2 + s_2^2 - 2\cos\theta\,s_1s_2
. Jadi kita butuh satu perkalian per sampel dan dua variabel memori untuk setiap frekuensi. Program berikut membuat bunyi beberapa tombol, menambahkan derau, lalu mengenali tombolnya dengan mencari nada terkuat di kelompok rendah dan di kelompok tinggi. ¦ So for each frequency we need one multiplication per sample and two variables of memory. The following program makes the sounds of several keys, adds noise, and then recognises the keys by finding the strongest tone in the low group and in the high group.
$ goertzel.py
> goertzel
{= Pendeteksi tombol telepon memakai $N = 205$ di $f_s = 8$ kHz. Mengapa sepanjang itu? Periksa juga kebocoran dari nada 770 Hz ke titik 697 Hz. ¦ Telephone key detectors use $N = 205$ at $f_s = 8$ kHz. Why that length? Also check the leakage from the 770 Hz tone into the 697 Hz bin.
. **Resolusi.** Lebar satu titik adalah $\frac{8000}{205} = 39$ Hz, lebih kecil dari jarak dua nada yang paling dekat, yaitu 73 Hz. Lamanya $\frac{205}{8000} = 25.6$ ms, lebih pendek dari tekanan tombol yang tersingkat, sekitar 40 ms. ¦ **Resolution.** The width of one bin is $\frac{8000}{205} = 39$ Hz, smaller than the distance between the two closest tones, 73 Hz. The duration is $\frac{205}{8000} = 25.6$ ms, shorter than the briefest key press, around 40 ms.
. **Kebocoran.** Jarak 73 Hz sama dengan $d = 1.87$ titik. Untuk rekaman yang dipotong begitu saja, sebuah nada yang berjarak $d$ titik muncul dengan daya relatif ¦ **Leakage.** A distance of 73 Hz equals $d = 1.87$ bins. For a recording that is simply cut off, a tone $d$ bins away shows up with the relative power
= \left|\frac{\sin\pi d}{\pi d}\right|^2 = \left(\frac{0.395}{5.88}\right)^2 = 0.0045
. **Artinya.** Itu cocok dengan 0.005 di keluaran program ✓, dan sama dengan $-23$ dB. Nada tetangga tidak akan disangka nada yang sebenarnya. Rumus kebocoran ini dibuktikan di [bab berikutnya](#/signals/lessons/analisis-spektrum). ¦ **What it means.** This matches the 0.005 in the program’s output ✓, and equals $-23$ dB. A neighbouring tone will not be mistaken for the true one. This leakage formula is proved in the [next chapter](#/signals/lessons/analisis-spektrum).
}
. Goertzel melakukan hal yang sama dengan penguat lock-in, sebuah alat yang ada di soal olimpiade di halaman [Soal ujian](#/signals/exam): kalikan sinyal dengan acuan, lalu rata-ratakan. Yang berbeda hanya urutan hitungnya. ¦ Goertzel does the same as a lock-in amplifier, an instrument that appears in an olympiad problem on the [Exam problems](#/signals/exam) page: multiply the signal by a reference, then average. Only the order of the arithmetic differs.
# DFT sebagai konvolusi ¦ The DFT as a convolution
. Kalau kita memang butuh semua titik tetapi $N$ adalah bilangan prima, [pembagian FFT](#/signals/lessons/fft-dif) tidak bisa dipakai. Bluestein menemukan jalan lain: ubah DFT menjadi konvolusi, karena konvolusi boleh dihitung dengan FFT berukuran lain. ¦ If we do need all the bins but $N$ is a prime number, the [splitting of the FFT](#/signals/lessons/fft-dif) cannot be used. Bluestein found another way: turn the DFT into a convolution, because a convolution may be computed with an FFT of a different size.
: Chirp (kicau) ¦ Chirp :: Sinyal yang frekuensinya naik atau turun secara tetap terhadap waktu. Di sini $b[n] = e^{-j\pi n^2/N}$: fasenya kuadrat dari $n$, jadi frekuensinya sebanding dengan $n$. ¦ A signal whose frequency rises or falls steadily with time. Here $b[n] = e^{-j\pi n^2/N}$: its phase is quadratic in $n$, so its frequency is proportional to $n$.
{! Untuk $N$ **berapa pun**, $X[k] = b[k]\,\big((x\,b) * \overline b\big)[k]$ dengan $b[n] = e^{-j\pi n^2/N}$. Jadi DFT berpanjang apa pun bisa dihitung dalam $O(N\log N)$ operasi. ¦ For **any** $N$, $X[k] = b[k]\,\big((x\,b) * \overline b\big)[k]$ with $b[n] = e^{-j\pi n^2/N}$. So a DFT of any length can be computed in $O(N\log N)$ operations.
. **Asumsi:** tidak ada syarat untuk $N$ atau $x$. ¦ **Assumptions:** there is no condition on $N$ or $x$.
. **Langkah 1: tulis hasil kali sebagai kuadrat.** Dengan menguraikan $(k-n)^2$ kita mendapat $nk = \tfrac12\left(n^2 + k^2 - (k-n)^2\right)$. ¦ **Step 1: write the product as squares.** Expanding $(k-n)^2$ gives $nk = \tfrac12\left(n^2 + k^2 - (k-n)^2\right)$.
. **Langkah 2: masukkan ke DFT.** Faktor $e^{-j\pi k^2/N}$ tidak bergantung pada $n$, jadi boleh keluar dari jumlah: ¦ **Step 2: put it into the DFT.** The factor $e^{-j\pi k^2/N}$ does not depend on $n$, so it may leave the sum:
= X[k] = \sum_nx[n]\,e^{-j2\pi nk/N} = e^{-j\pi k^2/N}\sum_n\left(x[n]\,e^{-j\pi n^2/N}\right)e^{+j\pi(k-n)^2/N}
. **Langkah 3: kenali konvolusinya.** Jumlah itu berbentuk $\sum_na[n]\,\overline b[k-n]$ dengan $a = x\,b$. Itu konvolusi dengan chirp $\overline b$, yang bisa dihitung dengan FFT pangkat dua yang panjangnya paling sedikit $2N-1$. $\blacksquare$ ¦ **Step 3: recognise the convolution.** The sum has the form $\sum_na[n]\,\overline b[k-n]$ with $a = x\,b$. That is a convolution with the chirp $\overline b$, which can be computed with a power-of-two FFT of length at least $2N-1$. $\blacksquare$
. **Artinya.** Kalikan dengan chirp, konvolusikan dengan chirp, kalikan lagi dengan chirp. Panjang FFT-nya bebas kita pilih, jadi $N$ yang prima tidak lagi menjadi masalah. ¦ **What it means.** Multiply by a chirp, convolve with a chirp, multiply by a chirp again. We are free to choose the length of the FFT, so a prime $N$ is no longer a problem.
. **Batas berlakunya:** biayanya beberapa kali lipat FFT biasa, jadi cara ini hanya untuk $N$ yang faktor primanya besar. Tetapi gagasannya lebih luas: kalau jarak frekuensinya diganti, kita bisa memperbesar pita sempit mana pun. ¦ **Where it stops:** the cost is several times that of an ordinary FFT, so this is only for $N$ with large prime factors. But the idea goes further: with a different spacing of frequencies we can zoom into any narrow band.
}
{= $N = 1009$ adalah bilangan prima. Bandingkan banyaknya perkalian DFT langsung dengan cara chirp. ¦ $N = 1009$ is a prime number. Compare the number of multiplications of the direct DFT with the chirp method.
. **Langsung.** $1009^2 = 1\,018\,081$ perkalian. ¦ **Directly.** $1009^2 = 1\,018\,081$ multiplications.
. **Dengan chirp.** FFT-nya berukuran 2048, karena harus paling sedikit $2\cdot1009 - 1 = 2017$. FFT maju dan balik butuh $2\cdot1024\cdot11 = 22\,528$ perkalian. Spektrum chirp-nya dihitung sekali di awal dan disimpan. Tambahkan 2048 untuk hasil kali spektrum dan $2\cdot1009$ untuk kedua faktor $b$, jadi totalnya 26 594. ¦ **With the chirp.** The FFT has size 2048, because it must be at least $2\cdot1009 - 1 = 2017$. The forward and inverse FFTs need $2\cdot1024\cdot11 = 22\,528$ multiplications. The spectrum of the chirp is computed once in advance and stored. Add 2048 for the spectral product and $2\cdot1009$ for the two factors $b$, for a total of 26,594.
. **Artinya.** Cara chirp memakai **38 kali** lebih sedikit perkalian. ¦ **What it means.** The chirp method uses **38 times** fewer multiplications.
}
# Ringkasan ¦ Summary
| Cara ¦ Method | Biaya ¦ Cost | Dipakai kalau ¦ Used when |
| Goertzel ¦ The Goertzel recursion | 1 perkalian real per sampel per titik ¦ 1 real multiplication per sample per bin | Hanya beberapa frekuensi yang dicari ¦ Only a few frequencies are wanted |
| FFT ¦ The FFT | $\frac N2\log_2N$ perkalian kompleks ¦ $\frac N2\log_2N$ complex multiplications | Semua titik dibutuhkan dan $N$ mudah dibagi ¦ All bins are needed and $N$ splits easily |
| Transformasi chirp ¦ Chirp transform | Beberapa kali FFT ¦ Several FFTs | $N$ prima, atau untuk memperbesar satu pita ¦ $N$ is prime, or to zoom into one band |
# Tantangan ¦ Challenges
{ **Titik impas.** Sampai berapa titik frekuensi Goertzel lebih murah dari FFT, untuk masukan real dengan $N = 1024$? Hitung dalam perkalian real, dengan 4 perkalian real untuk setiap perkalian kompleks. ¦ **The break-even point.** Up to how many frequency bins is Goertzel cheaper than the FFT, for real input with $N = 1024$? Count real multiplications, with 4 real multiplications for each complex one.
. **Langkah 1: hitung keduanya.** Goertzel butuh $N$ perkalian per titik, ditambah beberapa di akhir, jadi $1024m$ untuk $m$ titik. FFT untuk sinyal real butuh kira-kira 2560 perkalian kompleks, seperti di [bab sebelumnya](#/signals/lessons/fft-praktik), yaitu $10\,240$ perkalian real. ¦ **Step 1: count both.** Goertzel needs $N$ multiplications per bin, plus a few at the end, so $1024m$ for $m$ bins. An FFT for a real signal needs about 2560 complex multiplications, as in the [previous chapter](#/signals/lessons/fft-praktik), which is $10\,240$ real ones.
. **Langkah 2: samakan.** Impasnya di $m = 10$, yang kebetulan sama dengan $\log_2N$. ¦ **Step 2: set them equal.** They break even at $m = 10$, which is just $\log_2N$.
. **Artinya.** Banyaknya perkalian bukan satu-satunya pertimbangan. FFT harus menyimpan 1024 sampel, sedangkan Goertzel hanya dua angka per titik. Di mikrokontroler kecil hal itu sering lebih menentukan. ¦ **What it means.** The number of multiplications is not the only consideration. The FFT must store 1024 samples, while Goertzel needs only two numbers per bin. On a small microcontroller that often matters more.
}
{ **DFT geser.** Turunkan cara memperbarui $X[k]$ dari jendela $n-N+1 \dots n$ setiap kali satu sampel baru datang, dan sebutkan bahayanya. ¦ **The sliding DFT.** Derive how to update $X[k]$ over the window $n-N+1 \dots n$ each time one new sample arrives, and name the danger.
. **Langkah 1: tulis definisinya.** $X_n[k] = \sum_{m=0}^{N-1}x[n-N+1+m]W_N^{km}$. ¦ **Step 1: write the definition.** $X_n[k] = \sum_{m=0}^{N-1}x[n-N+1+m]W_N^{km}$.
. **Langkah 2: geser satu sampel.** Sampel yang tertua, $x[n-N]$, keluar. Sampel yang baru, $x[n]$, masuk. Semua sampel yang lain nomornya turun satu, dan itu mengalikan sukunya dengan $W_N^{-k}$: ¦ **Step 2: slide by one sample.** The oldest sample, $x[n-N]$, leaves. The new sample, $x[n]$, enters. All other samples have their number lowered by one, which multiplies their terms by $W_N^{-k}$:
= X_n[k] = W_N^{-k}\left(X_{n-1}[k] + x[n] - x[n-N]\right)
. Sampel yang baru memang bernomor $m = N-1$, dan $W_N^{k(N-1)} = W_N^{-k}$ ✓. Biayanya satu perkalian kompleks per sampel per titik. ¦ The new sample indeed has $m = N-1$, and $W_N^{k(N-1)} = W_N^{-k}$ ✓. The cost is one complex multiplication per sample per bin.
. **Langkah 3: bahayanya.** Kutubnya tepat di lingkaran satuan, jadi galat pembulatan tidak pernah hilang. Ganti $W_N^{-k}$ dengan $rW_N^{-k}$ dan $x[n-N]$ dengan $r^Nx[n-N]$, dengan $r$ sedikit di bawah 1. Maka galat yang lama perlahan meluruh. ¦ **Step 3: the danger.** The pole lies exactly on the unit circle, so rounding errors never die. Replace $W_N^{-k}$ by $rW_N^{-k}$ and $x[n-N]$ by $r^Nx[n-N]$, with $r$ slightly below 1. Then old errors slowly decay.
}
{ **Memperbesar satu pita.** Kamu ingin 100 titik di antara 990 dan 1010 Hz dari 8192 sampel, dengan $f_s = 48$ kHz. Rancang perhitungannya dengan chirp, dan sebutkan apa yang **tidak** akan kamu dapatkan. ¦ **Zooming into one band.** You want 100 points between 990 and 1010 Hz from 8192 samples, with $f_s = 48$ kHz. Design the calculation with a chirp, and say what you will **not** get.
. **Langkah 1: titik frekuensinya.** $\omega_k = \omega_0 + k\Delta$ dengan $\Delta = 2\pi\frac{0.2}{48000}$, karena 20 Hz dibagi 100 titik. Maka $X(e^{j\omega_k}) = \sum x[n]e^{-j\omega_0n}e^{-jnk\Delta}$. ¦ **Step 1: the frequencies.** $\omega_k = \omega_0 + k\Delta$ with $\Delta = 2\pi\frac{0.2}{48000}$, because 20 Hz is divided into 100 points. Then $X(e^{j\omega_k}) = \sum x[n]e^{-j\omega_0n}e^{-jnk\Delta}$.
. **Langkah 2: pakai identitas yang sama.** Tulis $nk = \frac12(n^2+k^2-(k-n)^2)$, dengan $\Delta$ menggantikan $\frac{2\pi}{N}$. Konvolusinya sepanjang $8192 + 100 - 1$, jadi cukup FFT berukuran 16384. ¦ **Step 2: use the same identity.** Write $nk = \frac12(n^2+k^2-(k-n)^2)$, with $\Delta$ in place of $\frac{2\pi}{N}$. The convolution has length $8192 + 100 - 1$, so an FFT of size 16384 suffices.
. **Yang tidak didapat.** Kita tidak mendapat **resolusi** yang lebih baik. Rekamannya hanya 0.17 s, jadi dua nada yang berjarak kurang dari kira-kira 6 Hz tetap menyatu, serapat apa pun titiknya. ¦ **What we do not get.** We do not get better **resolution**. The recording lasts only 0.17 s, so two tones closer than about 6 Hz still merge, however dense the points are.
}
? Berapa perkalian real per sampel yang dibutuhkan Goertzel untuk menghitung $|X[k]|^2$? ¦ How many real multiplications per sample does Goertzel need to compute $|X[k]|^2$?
+ 1
- 2
- 4
- $\log_2N$
^ Di dalam rekursinya hanya ada satu hasil kali, yaitu $2\cos\theta\cdot s[n-1]$. ¦ The recursion contains only one product, $2\cos\theta\cdot s[n-1]$.
? Di mana letak kutub rekursi Goertzel? ¦ Where are the poles of the Goertzel recursion?
+ Di lingkaran satuan, pada sudut $\pm\theta$ ¦ On the unit circle, at angles $\pm\theta$
- Di titik asal, $z = 0$ ¦ At the origin, $z = 0$
- Di dalam lingkaran satuan ¦ Inside the unit circle
- Filternya tidak punya kutub ¦ The filter has no poles
^ Kutubnya memenuhi $z^2 - 2\cos\theta z + 1 = 0$, jadi $z = e^{\pm j\theta}$. ¦ The poles satisfy $z^2 - 2\cos\theta z + 1 = 0$, so $z = e^{\pm j\theta}$.
? Filter Goertzel tidak stabil BIBO. Mengapa ia tetap boleh dipakai? ¦ The Goertzel filter is not BIBO stable. Why may it still be used?
+ Keadaannya dinolkan lagi setelah $N$ sampel ¦ Its state is reset after $N$ samples
- Karena masukannya selalu kecil ¦ Because its input is always small
- Karena sudut $\theta$ selalu kecil ¦ Because the angle $\theta$ is always small
- Karena hanya besarnya yang dipakai ¦ Because only the magnitude is used
^ Dalam waktu yang berhingga keluarannya juga berhingga. ¦ In a finite time the output is also finite.
? Untuk $N$ yang seperti apa transformasi chirp paling berguna? ¦ For what kind of $N$ is the chirp transform most useful?
+ Bilangan prima ¦ A prime number
- Pangkat dua ¦ A power of two
- Bilangan yang kecil ¦ A small number
- Bilangan genap ¦ An even number
^ Untuk $N$ prima FFT biasa tidak bisa membagi apa pun. Transformasi chirp juga berguna kalau frekuensi yang dicari bukan kelipatan $\frac{f_s}{N}$. ¦ For a prime $N$ an ordinary FFT has nothing to split. The chirp transform is also useful when the wanted frequencies are not multiples of $\frac{f_s}{N}$.
? Sebuah detektor memakai $N = 400$ di 8 kHz. Berapa lebar satu titik frekuensinya? ¦ A detector uses $N = 400$ at 8 kHz. How wide is one of its frequency bins?
+ 20 Hz
- 50 Hz
- 40 Hz
- 5 Hz
^ Lebarnya $\frac{f_s}{N} = \frac{8000}{400}$. ¦ The width is $\frac{f_s}{N} = \frac{8000}{400}$.
? Identitas Bluestein menulis $nk$ sebagai apa? ¦ As what does Bluestein’s identity write $nk$?
+ $\frac{n^2 + k^2 - (k-n)^2}{2}$
- $\frac{(n+k)^2}{2}$
- $n^2 - k^2$
- $\frac{n^2 + k^2 + (k-n)^2}{2}$
^ Uraikan $(k-n)^2 = k^2 - 2kn + n^2$. ¦ Expand $(k-n)^2 = k^2 - 2kn + n^2$.
`),

lesson('analisis-spektrum', 'spektrum', 'Analisis spektrum ¦ Spectral analysis', 'Bab ini menjelaskan mengapa satu nada murni muncul di banyak titik DFT, dan bagaimana menemukan nada lemah di sebelah nada yang kuat. ¦ This chapter explains why one pure tone shows up in many DFT bins, and how to find a weak tone next to a strong one.', String.raw`
. Ambil 32 sampel dari sebuah nada murni dan hitung DFT-nya. Kalau rekaman itu memuat tepat sejumlah bulat periode, hanya satu titik yang menyala. Kalau frekuensinya meleset setengah titik, **semua** titik menyala. Sinyalnya tidak menjadi kotor. Yang kita lihat adalah akibat dari memotong sinyal menjadi rekaman yang pendek. ¦ Take 32 samples of a pure tone and compute the DFT. If the recording contains exactly a whole number of periods, only one bin lights up. If the frequency is off by half a bin, **all** the bins light up. The signal has not become dirty. What we see is the effect of cutting the signal into a short recording.
: Jendela ¦ Window :: Barisan $w[n]$ sepanjang $N$ yang dikalikan dengan sinyal sebelum DFT dihitung. Memotong begitu saja sama dengan memakai **jendela persegi**, $w[n] = 1$. ¦ A sequence $w[n]$ of length $N$ that multiplies the signal before the DFT is computed. Simply cutting the signal is the same as using a **rectangular window**, $w[n] = 1$.
: Kebocoran ¦ Leakage :: Munculnya sebuah nada di titik-titik DFT yang jauh dari frekuensi nada itu. ¦ The appearance of a tone in DFT bins far from the frequency of that tone.
: Lobus utama dan lobus samping ¦ Main lobe and side lobes :: Puncak lebar di tengah spektrum sebuah jendela, dan puncak-puncak kecil di kiri kanannya. Lobus utama menentukan seberapa dekat dua nada masih bisa dipisahkan. Lobus samping menentukan kebocorannya. ¦ The wide peak at the centre of the spectrum of a window, and the small peaks on either side of it. The main lobe decides how close two tones can be and still be separated. The side lobes decide the leakage.
# Kebocoran ¦ Leakage
. Kita hitung dulu tepatnya apa yang ditunjukkan DFT untuk satu nada. ¦ We first compute exactly what the DFT shows for a single tone.
{! DFT dari $w[n]\,Ae^{j\omega_0n}$ adalah spektrum jendela yang digeser: $X[k] = A\,W\!\left(e^{j(2\pi k/N-\omega_0)}\right)$. Untuk jendela persegi, $|X[k]| \approx AN\left|\frac{\sin\pi d}{\pi d}\right|$, dengan $d$ jarak dari titik $k$ ke nadanya, dihitung dalam titik. ¦ The DFT of $w[n]\,Ae^{j\omega_0n}$ is the spectrum of the window, shifted: $X[k] = A\,W\!\left(e^{j(2\pi k/N-\omega_0)}\right)$. For a rectangular window $|X[k]| \approx AN\left|\frac{\sin\pi d}{\pi d}\right|$, with $d$ the distance in bins from bin $k$ to the tone.
. **Asumsi:** sinyalnya satu eksponensial kompleks. Kosinus real juga punya bagian di $-\omega_0$, yang bisa diabaikan kalau jauh. ¦ **Assumption:** the signal is a single complex exponential. A real cosine also has a part at $-\omega_0$, which can be ignored when it is far away.
. **Langkah 1: gabungkan pangkatnya.** $W(e^{j\omega}) = \sum_nw[n]e^{-j\omega n}$ adalah [transformasi Fourier waktu diskrit](#/signals/lessons/fourier-diskrit) dari jendelanya. Maka ¦ **Step 1: combine the exponents.** $W(e^{j\omega}) = \sum_nw[n]e^{-j\omega n}$ is the [discrete-time Fourier transform](#/signals/lessons/fourier-diskrit) of the window. So
= X[k] = \sum_nw[n]Ae^{j\omega_0n}e^{-j2\pi kn/N} = A\,W\!\left(e^{j(2\pi k/N-\omega_0)}\right)
. **Langkah 2: jendela persegi.** Jumlah deret geometri memberi $|W| = \left|\frac{\sin(N\nu/2)}{\sin(\nu/2)}\right|$, dengan $\nu = \frac{2\pi d}{N}$ selisih frekuensinya. Jadi ¦ **Step 2: the rectangular window.** The geometric sum gives $|W| = \left|\frac{\sin(N\nu/2)}{\sin(\nu/2)}\right|$, with $\nu = \frac{2\pi d}{N}$ the difference in frequency. So
= |W| = \left|\frac{\sin\pi d}{\sin(\pi d/N)}\right| \approx N\left|\frac{\sin\pi d}{\pi d}\right| \qquad (d \ll N) \qquad\blacksquare
. **Artinya.** DFT tidak menunjukkan nadanya, tetapi spektrum jendela yang dipusatkan di nada itu dan diambil sampelnya di titik-titik bulat. ¦ **What it means.** The DFT does not show the tone itself, but the spectrum of the window centred on that tone and sampled at the whole-numbered bins.
. **Batas berlakunya:** kalau $d$ bulat, semua titik yang lain tepat nol, karena $\sin\pi d = 0$. Kalau tidak, kebocorannya hanya turun seperti $\frac1d$. Sepuluh titik jauhnya masih kira-kira $-30$ dB. ¦ **Where it stops:** if $d$ is whole, all other bins are exactly zero, because $\sin\pi d = 0$. If not, the leakage falls only like $\frac1d$. Ten bins away it is still about $-30$ dB.
}
& bocor Satu nada dan DFT 32 titiknya. Geser frekuensinya di antara dua titik: dengan jendela persegi nadanya bocor ke semua titik, dengan jendela Hann hampir tidak. ¦ One tone and its 32-point DFT. Move the frequency between two bins: with the rectangular window the tone leaks into all bins, with the Hann window hardly at all.
# Jendela Hann sebagai tiga titik ¦ The Hann window as three bins
. Kebocoran yang lambat turun berasal dari ujung rekaman yang tajam: sinyalnya tiba-tiba mulai dan tiba-tiba berhenti. Jendela Hann membuat sinyal naik perlahan dari nol dan turun lagi ke nol. ¦ The slow fall of the leakage comes from the sharp ends of the recording: the signal starts suddenly and stops suddenly. The Hann window makes the signal rise gently from zero and return to zero.
{! Mengalikan dengan $w[n] = \tfrac12 - \tfrac12\cos\frac{2\pi n}{N}$ sama dengan $X_w[k] = \tfrac12X[k] - \tfrac14X[k-1] - \tfrac14X[k+1]$. Responsnya terhadap satu nada adalah $\frac N2\left|\frac{\sin\pi d}{\pi d\,(1-d^2)}\right|$. ¦ Multiplying by $w[n] = \tfrac12 - \tfrac12\cos\frac{2\pi n}{N}$ equals $X_w[k] = \tfrac12X[k] - \tfrac14X[k-1] - \tfrac14X[k+1]$. Its response to a single tone is $\frac N2\left|\frac{\sin\pi d}{\pi d\,(1-d^2)}\right|$.
. **Asumsi:** kita memakai versi periodik jendela Hann, dengan $N$ di penyebut dan bukan $N-1$, dan $d \ll N$. ¦ **Assumptions:** we use the periodic version of the Hann window, with $N$ in the denominator and not $N-1$, and $d \ll N$.
. **Langkah 1: kosinus menggeser titik.** Tulis $\cos\frac{2\pi n}{N} = \tfrac12(W_N^{-n} + W_N^n)$. Mengalikan sinyal dengan $W_N^{\mp n}$ menggeser DFT-nya satu titik. Itu rumus yang pertama. ¦ **Step 1: the cosine shifts bins.** Write $\cos\frac{2\pi n}{N} = \tfrac12(W_N^{-n} + W_N^n)$. Multiplying a signal by $W_N^{\mp n}$ shifts its DFT by one bin. That is the first formula.
. **Langkah 2: masukkan satu nada.** Untuk satu nada $X[k] \approx AN\frac{\sin\pi d}{\pi d}e^{j\pi d}$, sampai tanda $d$. Kalau bergeser satu titik, $\sin\pi d$ menjadi $-\sin\pi d$ dan $e^{j\pi d}$ menjadi $-e^{j\pi d}$, jadi tandanya kembali seperti semula. Yang tersisa hanya penyebutnya: ¦ **Step 2: put in one tone.** For a single tone $X[k] \approx AN\frac{\sin\pi d}{\pi d}e^{j\pi d}$, up to the sign of $d$. Moving by one bin turns $\sin\pi d$ into $-\sin\pi d$ and $e^{j\pi d}$ into $-e^{j\pi d}$, so the sign is restored. Only the denominators remain:
= \frac12\cdot\frac1d - \frac14\cdot\frac{1}{d-1} - \frac14\cdot\frac{1}{d+1} = \frac12\left(\frac1d - \frac{d}{d^2-1}\right) = \frac{1}{2d(1-d^2)} \qquad\blacksquare
. **Artinya.** Ekor tiga titik yang bertetangga hampir saling menghapus. Kebocorannya sekarang turun seperti $\frac{1}{d^3}$. ¦ **What it means.** The tails of three neighbouring bins almost cancel. The leakage now falls like $\frac{1}{d^3}$.
. **Batas berlakunya:** ada harganya. Lobus utamanya dua kali lebih lebar, dengan nol pertama di $d = 2$, dan puncaknya tinggal setengah. ¦ **Where it stops:** there is a price. The main lobe is twice as wide, with its first zero at $d = 2$, and the peak is only half as high.
}
. Tabel berikut membandingkan beberapa jendela. Kolom "nol pertama" adalah jarak dalam titik dari puncak ke nol yang pertama. Kolom "turun" memberi kecepatan turunnya lobus samping setiap kali jaraknya digandakan (satu oktaf). Kolom terakhir adalah rugi kalau nadanya jatuh tepat di tengah dua titik. ¦ The following table compares several windows. The "first zero" column is the distance in bins from the peak to the first zero. The "roll-off" column gives how fast the side lobes fall each time the distance doubles (one octave). The last column is the loss when the tone falls exactly between two bins.
| Jendela ¦ Window | Nol pertama ¦ First zero | Lobus samping ¦ Side lobes | Turun ¦ Roll-off | Rugi setengah titik ¦ Half-bin loss |
| Persegi ¦ Rectangular | 1 | $-13$ dB | 6 dB/okt ¦ 6 dB/oct | 3.9 dB |
| Hann | 2 | $-31$ dB | 18 dB/okt ¦ 18 dB/oct | 1.4 dB |
| Hamming | 2 | $-43$ dB | 6 dB/okt ¦ 6 dB/oct | 1.8 dB |
| Blackman | 3 | $-58$ dB | 18 dB/okt ¦ 18 dB/oct | 1.1 dB |
{= Dua nada yang sama kuat berada di 1000 dan 1010 Hz, dan $f_s = 8$ kHz. Berapa sampel yang dibutuhkan untuk memisahkannya dengan jendela persegi, dan berapa dengan jendela Hann? ¦ Two equally strong tones are at 1000 and 1010 Hz, and $f_s = 8$ kHz. How many samples are needed to separate them with a rectangular window, and how many with a Hann window?
. **Aturan.** Jarak kedua nada paling sedikit harus sebesar jarak dari puncak ke nol yang pertama. ¦ **The rule.** The distance between the tones must be at least the distance from the peak to the first zero.
. **Persegi.** $\frac{f_s}{N} \le 10$ Hz, jadi $N \ge 800$, yaitu rekaman 0.1 s. ¦ **Rectangular.** $\frac{f_s}{N} \le 10$ Hz, so $N \ge 800$, a recording of 0.1 s.
. **Hann.** $\frac{2f_s}{N} \le 10$ Hz, jadi $N \ge 1600$. ¦ **Hann.** $\frac{2f_s}{N} \le 10$ Hz, so $N \ge 1600$.
. **Artinya.** Menaikkan $f_s$ tidak menolong, karena yang menentukan adalah lamanya rekaman, $\frac{N}{f_s}$. ¦ **What it means.** Raising $f_s$ does not help, because what matters is the duration of the recording, $\frac{N}{f_s}$.
}
{= Nada kedua 60 dB lebih lemah dari nada yang kuat dan berjarak 10.5 titik darinya. Jendela mana yang bisa memperlihatkannya? ¦ A second tone is 60 dB weaker than the strong one and 10.5 bins away from it. Which window can reveal it?
. **Persegi.** Kebocoran nada kuat di sana $20\log_{10}\frac{1}{10.5\pi} = -30$ dB. Nada lemahnya terkubur 30 dB di bawah kebocoran itu. ¦ **Rectangular.** The leakage of the strong tone there is $20\log_{10}\frac{1}{10.5\pi} = -30$ dB. The weak tone is buried 30 dB below that leakage.
. **Hann.** Terhadap puncaknya sendiri kebocorannya $20\log_{10}\frac{1}{10.5\pi\,(10.5^2-1)} = -71$ dB. Nada lemah menonjol 11 dB di atasnya ✓. ¦ **Hann.** Relative to its own peak the leakage is $20\log_{10}\frac{1}{10.5\pi\,(10.5^2-1)} = -71$ dB. The weak tone stands 11 dB above it ✓.
. **Artinya.** Lobus samping tertinggi jendela Hamming lebih rendah, tetapi turunnya lambat. Pilih jendela menurut **jarak** ke gangguannya, bukan menurut satu angka di tabel. ¦ **What it means.** The highest side lobe of the Hamming window is lower, but it falls slowly. Choose a window by the **distance** to the interference, not by a single number in a table.
}
# Lantai derau ¦ The noise floor
: Lantai derau ¦ Noise floor :: Tinggi rata-rata spektrum yang disebabkan oleh derau saja. Nada yang lebih rendah dari lantai ini tidak terlihat. ¦ The average height of the spectrum caused by noise alone. A tone lower than this floor is not visible.
. Derau putih, yaitu derau dengan sampel yang tidak berkorelasi, berdaya $\sigma^2$ memberi rata-rata $E|X[k]|^2 = N\sigma^2$ di setiap titik, karena $N$ suku yang tidak berkorelasi menjumlahkan **dayanya**. Sebuah nada beramplitudo $A$ di tepat satu titik memberi $\left(\frac{AN}{2}\right)^2$, karena $N$ sukunya sefase dan menjumlahkan **amplitudonya**. Perbandingannya adalah ¦ White noise, that is, noise with uncorrelated samples, of power $\sigma^2$ gives on average $E|X[k]|^2 = N\sigma^2$ in every bin, because $N$ uncorrelated terms add their **powers**. A tone of amplitude $A$ exactly on a bin gives $\left(\frac{AN}{2}\right)^2$, because its $N$ terms are in phase and add their **amplitudes**. The ratio is
= \frac{(AN/2)^2}{N\sigma^2} = \frac{NA^2}{4\sigma^2} = \frac N2\cdot\mathrm{SNR}, \qquad \mathrm{SNR} = \frac{A^2/2}{\sigma^2}
. Jadi setiap kali $N$ digandakan, nada naik 3 dB di atas lantai. Contohnya ADC 12 bit dengan $N = 4096$. SNR-nya hanya 74 dB, tetapi $10\log_{10}2048 = 33$ dB, jadi lantai deraunya $74 + 33 = 107$ dB di bawah skala penuh. ¦ So each time $N$ doubles, a tone rises 3 dB above the floor. Take a 12-bit ADC with $N = 4096$. Its SNR is only 74 dB, but $10\log_{10}2048 = 33$ dB, so its noise floor is $74 + 33 = 107$ dB below full scale.
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Hasil ¦ Result |
| Satu nada, jendela persegi ¦ One tone, rectangular window | $AN\left\lvert\frac{\sin\pi d}{\pi d}\right\rvert$, turun seperti $\frac1d$ ¦ $AN\left\lvert\frac{\sin\pi d}{\pi d}\right\rvert$, falls like $\frac1d$ |
| Satu nada, jendela Hann ¦ One tone, Hann window | $\frac{AN}{2}\left\lvert\frac{\sin\pi d}{\pi d(1-d^2)}\right\rvert$, turun seperti $\frac{1}{d^3}$ ¦ $\frac{AN}{2}\left\lvert\frac{\sin\pi d}{\pi d(1-d^2)}\right\rvert$, falls like $\frac{1}{d^3}$ |
| Resolusi ¦ Resolution | $\frac{f_s}{N}$ (persegi) atau $\frac{2f_s}{N}$ (Hann) ¦ $\frac{f_s}{N}$ (rectangular) or $\frac{2f_s}{N}$ (Hann) |
| Nada terhadap lantai derau ¦ Tone relative to the noise floor | $\frac N2\cdot\mathrm{SNR}$ |
# Tantangan ¦ Challenges
{ **Letak nada di antara dua titik.** Sebuah nada ada di antara titik $k$ dan $k+1$. Turunkan rumus tepat untuk letaknya dari dua besar DFT, untuk jendela persegi dan untuk Hann. ¦ **A tone between two bins.** A tone lies between bins $k$ and $k+1$. Derive exact formulas for its position from two DFT magnitudes, for the rectangular and for the Hann window.
. **Langkah 1: definisikan yang dicari.** Misalkan nadanya di $k + d$ dengan $0 < d < 1$, dan $r = \frac{|X[k+1]|}{|X[k]|}$. Jarak ke titik $k$ adalah $d$, dan ke titik $k+1$ adalah $1 - d$. ¦ **Step 1: define the unknown.** Let the tone be at $k + d$ with $0 < d < 1$, and $r = \frac{|X[k+1]|}{|X[k]|}$. Its distance to bin $k$ is $d$, and to bin $k+1$ it is $1 - d$.
. **Langkah 2: persegi.** Pembilang $|\sin\pi d|$ sama di kedua titik, jadi $r = \frac{d}{1-d}$ dan $d = \frac{r}{1+r}$. ¦ **Step 2: rectangular.** The numerator $|\sin\pi d|$ is the same in both bins, so $r = \frac{d}{1-d}$ and $d = \frac{r}{1+r}$.
. **Langkah 3: Hann.** $r = \frac{d(1-d^2)}{(1-d)(1-(1-d)^2)} = \frac{d(1-d)(1+d)}{(1-d)\,d\,(2-d)} = \frac{1+d}{2-d}$, jadi $d = \frac{2r-1}{1+r}$. ¦ **Step 3: Hann.** $r = \frac{d(1-d^2)}{(1-d)(1-(1-d)^2)} = \frac{d(1-d)(1+d)}{(1-d)\,d\,(2-d)} = \frac{1+d}{2-d}$, so $d = \frac{2r-1}{1+r}$.
. **Artinya.** Letak **satu** nada bisa diketahui jauh lebih teliti dari lebar titik. Itu tidak melanggar batas resolusi, karena batas itu berbicara tentang memisahkan **dua** nada. ¦ **What it means.** The position of **one** tone can be found far more precisely than the bin width. This does not violate the resolution limit, because that limit is about separating **two** tones.
}
{ **Rugi di tengah dua titik.** Berapa rugi terbesar kalau sebuah nada jatuh tepat di tengah dua titik? Buktikan angka 3.9 dan 1.4 dB di tabel. ¦ **The loss between two bins.** What is the largest loss when a tone falls exactly between two bins? Prove the 3.9 and 1.4 dB in the table.
. **Persegi.** Masukkan $d = \tfrac12$: $\frac{\sin(\pi/2)}{\pi/2} = \frac2\pi = 0.637$, yaitu $-3.92$ dB. ¦ **Rectangular.** Insert $d = \tfrac12$: $\frac{\sin(\pi/2)}{\pi/2} = \frac2\pi = 0.637$, that is, $-3.92$ dB.
. **Hann.** $\frac{2/\pi}{1-\frac14} = \frac{8}{3\pi} = 0.849$, yaitu $-1.42$ dB. $\blacksquare$ ¦ **Hann window.** $\frac{2/\pi}{1-\frac14} = \frac{8}{3\pi} = 0.849$, that is, $-1.42$ dB. $\blacksquare$
. **Artinya.** Untuk mengukur amplitudo orang memakai jendela "flat-top". Ruginya di bawah 0.02 dB, tetapi lobus utamanya sangat lebar. ¦ **What it means.** For measuring amplitudes people use "flat-top" windows. Their loss is below 0.02 dB, but their main lobe is very wide.
}
{ **Lebar pita derau.** Sebuah jendela menaikkan lantai derau relatif terhadap nada. Turunkan **lebar pita derau setara** $\frac{N\sum w^2}{(\sum w)^2}$, dan hitung nilainya untuk Hann. ¦ **Noise bandwidth.** A window raises the noise floor relative to a tone. Derive the **equivalent noise bandwidth** $\frac{N\sum w^2}{(\sum w)^2}$, and evaluate it for Hann.
. **Langkah 1: dayanya.** Daya derau di satu titik adalah $\sigma^2\sum w^2$, karena sampelnya tidak berkorelasi. Daya nada di puncaknya $\left(\frac A2\sum w\right)^2$. ¦ **Step 1: the powers.** The noise power in one bin is $\sigma^2\sum w^2$, because the samples are uncorrelated. The power of the tone at its peak is $\left(\frac A2\sum w\right)^2$.
. **Langkah 2: bandingkan dengan jendela persegi.** Perbandingan derau terhadap nada sebanding dengan $\frac{\sum w^2}{(\sum w)^2}$. Untuk jendela persegi itu $\frac{N}{N^2} = \frac1N$. Jadi faktornya $\frac{N\sum w^2}{(\sum w)^2}$. $\blacksquare$ ¦ **Step 2: compare with the rectangular window.** The ratio of noise to tone is proportional to $\frac{\sum w^2}{(\sum w)^2}$. For the rectangular window this is $\frac{N}{N^2} = \frac1N$. So the factor is $\frac{N\sum w^2}{(\sum w)^2}$. $\blacksquare$
. **Langkah 3: Hann.** Rata-rata $w$ adalah $\tfrac12$, dan rata-rata $w^2$ adalah $\tfrac14 + \tfrac18 = \tfrac38$. Jadi $\frac{3/8}{1/4} = 1.5$ titik, atau 1.76 dB. Kalau kamu menjumlahkan daya dari beberapa titik, bagi hasilnya dengan 1.5. ¦ **Step 3: Hann.** The mean of $w$ is $\tfrac12$, and the mean of $w^2$ is $\tfrac14 + \tfrac18 = \tfrac38$. So $\frac{3/8}{1/4} = 1.5$ bins, or 1.76 dB. If you add up the power over several bins, divide the result by 1.5.
}
? Sebuah nada tepat di titik 10, dan jendelanya persegi. Apa yang terlihat di titik 11? ¦ A tone is exactly on bin 10, and the window is rectangular. What appears in bin 11?
+ Nol ¦ Zero
- $-13$ dB
- $-3.9$ dB
- $-6$ dB
^ $\sin\pi d = 0$ untuk setiap $d$ bulat yang bukan nol. ¦ $\sin\pi d = 0$ for every whole $d$ other than zero.
? Tindakan mana yang memperbaiki resolusi frekuensi? ¦ Which action improves the frequency resolution?
+ Merekam lebih lama ¦ Recording for longer
- Menambah nol di belakang rekaman ¦ Padding the recording with zeros
- Mengambil sampel lebih cepat dengan $N$ tetap ¦ Sampling faster with $N$ fixed
- Memakai jendela Blackman ¦ Using a Blackman window
^ Mengambil sampel lebih cepat dengan $N$ tetap justru memendekkan rekamannya. ¦ Sampling faster with $N$ fixed actually shortens the recording.
? $N$ dijadikan empat kali lipat. Berapa nada naik terhadap lantai derau? ¦ $N$ is made four times larger. By how much does a tone rise above the noise floor?
+ 6 dB
- 3 dB
- 12 dB
- 0 dB
^ Kenaikannya sebanding dengan $N$, jadi $10\log_{10}4 = 6$ dB. ¦ The gain is proportional to $N$, so $10\log_{10}4 = 6$ dB.
? Dua nada yang sama kuat sangat berdekatan, dengan jarak $d = 1.5$ titik. Jendela mana yang terbaik? ¦ Two equally strong tones are very close, $d = 1.5$ bins apart. Which window is best?
+ Persegi ¦ Rectangular
- Blackman
- Hann
- Flat-top
^ Lobus utama jendela persegi paling sempit. Lobus utama Hann baru nol di $d = 2$. ¦ The rectangular window has the narrowest main lobe. The main lobe of Hann reaches zero only at $d = 2$.
? Dengan jendela persegi didapat $|X[21]|/|X[20]| = 1$. Di titik berapa nadanya? ¦ With a rectangular window we find $|X[21]|/|X[20]| = 1$. At which bin is the tone?
+ 20.5
- 20
- 21
- 20.25
^ $d = \frac{r}{1+r} = \frac{1}{1+1}$.
? Sebuah nada tepat di satu titik. Apa yang terjadi pada tinggi puncaknya setelah dikalikan jendela Hann? ¦ A tone is exactly on a bin. What happens to the height of its peak after multiplying by a Hann window?
+ Menjadi setengahnya ¦ It becomes half
- Tetap sama ¦ It stays the same
- Menjadi dua kali ¦ It doubles
- Turun 1.4 dB ¦ It drops by 1.4 dB
^ $\sum w = \frac N2$. Kalikan dengan 2 kalau kamu ingin membaca amplitudonya. ¦ $\sum w = \frac N2$. Multiply by 2 if you want to read the amplitude.
`),

lesson('stft', 'spektrum', 'STFT dan spektrogram ¦ The STFT and the spectrogram', 'Bab ini menjelaskan cara melihat frekuensi yang berubah terhadap waktu, dan batas ketelitian yang tidak bisa dihindari. ¦ This chapter explains how to see frequencies that change with time, and a limit on precision that cannot be avoided.', String.raw`
. DFT dari satu lagu memberi semua nada yang dimainkan, tetapi tidak memberi tahu **kapan** nada itu dimainkan. Telinga kita mendengar keduanya. Untuk menirunya, kita ambil jendela yang pendek, geser jendela itu sepanjang lagu, dan hitung DFT di setiap posisi. ¦ The DFT of a whole song gives every note that was played, but it does not tell **when** it was played. Our ears hear both. To imitate them, we take a short window, slide it along the song, and compute a DFT at each position.
: Transformasi Fourier waktu pendek (STFT) ¦ Short-time Fourier transform (STFT) :: DFT dari potongan sinyal di sekitar suatu saat, sebagai fungsi dari saat itu dan dari frekuensi. ¦ The DFT of a piece of the signal around some instant, as a function of that instant and of frequency.
= X[m, k] = \sum_{n}x[n]\,w[n - mR]\,e^{-j2\pi kn/N}
. Di sini $m$ adalah nomor posisi jendela, $w$ [jendelanya](#/signals/lessons/analisis-spektrum), dan $R$ **langkahnya** (hop), yaitu berapa sampel jendela itu digeser setiap kali. ¦ Here $m$ is the number of the window position, $w$ the [window](#/signals/lessons/analisis-spektrum), and $R$ the **hop**, the number of samples the window moves each time.
: Spektrogram ¦ Spectrogram :: Gambar dari $\lvert X[m,k]\rvert^2$, dengan waktu di sumbu mendatar, frekuensi di sumbu tegak, dan daya sebagai gelap terangnya. ¦ A picture of $\lvert X[m,k]\rvert^2$, with time on the horizontal axis, frequency on the vertical axis, and the power as the shade.
. Pertanyaan yang tersisa adalah seberapa pendek jendelanya. Coba dulu dengan gambar berikut. ¦ The question that remains is how short the window should be. First try it with the following picture.
& stft Sebuah jendela sepanjang $T$ melihat dua nada yang berjarak 30 Hz (atas) dan dua ketukan yang berjarak 20 ms (bawah). Tidak ada $T$ yang memisahkan keduanya dengan baik. ¦ A window of length $T$ looks at two tones 30 Hz apart (top) and two clicks 20 ms apart (bottom). No $T$ separates both of them well.
# Ketidakpastian ¦ Uncertainty
. Apa yang kamu lihat di gambar bukan kelemahan alatnya. Ada teorema yang mengatakan bahwa tidak ada sinyal yang sempit di waktu **dan** di frekuensi sekaligus. ¦ What you see in the picture is not a weakness of the instrument. There is a theorem that says that no signal is narrow in time **and** in frequency at once.
. Untuk mengukur "lebar" kita pakai simpangan baku. $\lvert x(t)\rvert^2$ kita anggap sebagai sebaran di waktu, dan $\frac{1}{2\pi}\lvert X(j\omega)\rvert^2$ sebagai sebaran di frekuensi. Kalau energi sinyalnya satu, keduanya berjumlah satu, seperti peluang. ¦ To measure the "width" we use the standard deviation. We regard $\lvert x(t)\rvert^2$ as a distribution over time, and $\frac{1}{2\pi}\lvert X(j\omega)\rvert^2$ as a distribution over frequency. If the energy of the signal is one, both add up to one, like probabilities.
{! Untuk sinyal berenergi satu dengan simpangan baku $\sigma_t$ di waktu dan $\sigma_\omega$ di frekuensi berlaku $\sigma_t\sigma_\omega \ge \tfrac12$. ¦ For a signal of unit energy with standard deviation $\sigma_t$ in time and $\sigma_\omega$ in frequency we have $\sigma_t\sigma_\omega \ge \tfrac12$.
. **Asumsi:** kedua sebarannya berpusat di 0, $x$ real, dan $t\,x^2 \to 0$ di tak hingga. Syarat pertama tidak mengurangi apa pun, karena menggeser dan memodulasi tidak mengubah lebarnya. ¦ **Assumptions:** both distributions are centred at 0, $x$ is real, and $t\,x^2 \to 0$ at infinity. The first condition costs nothing, because shifting and modulating do not change the widths.
. **Langkah 1: pindahkan $\sigma_\omega$ ke waktu.** Turunan $x'$ berpasangan dengan $j\omega X$, jadi menurut [teorema Parseval](#/signals/lessons/sifat-fourier) $\sigma_\omega^2 = \frac{1}{2\pi}\int\omega^2|X|^2d\omega = \int x'^2dt$. ¦ **Step 1: move $\sigma_\omega$ to time.** The derivative $x'$ is paired with $j\omega X$, so by [Parseval’s theorem](#/signals/lessons/sifat-fourier) $\sigma_\omega^2 = \frac{1}{2\pi}\int\omega^2|X|^2d\omega = \int x'^2dt$.
. **Langkah 2: Cauchy-Schwarz.** Untuk dua fungsi mana pun $\int f^2\int g^2 \ge \left(\int fg\right)^2$. Ambil $f = tx$ dan $g = x'$, lalu integralkan per bagian: ¦ **Step 2: Cauchy-Schwarz.** For any two functions $\int f^2\int g^2 \ge \left(\int fg\right)^2$. Take $f = tx$ and $g = x'$, then integrate by parts:
= \sigma_t^2\sigma_\omega^2 = \int t^2x^2dt\int x'^2dt \ge \left(\int t\,x\,x'\,dt\right)^2 = \left(\left[\tfrac12tx^2\right]_{-\infty}^{\infty} - \tfrac12\int x^2dt\right)^2 = \tfrac14 \qquad\blacksquare
. **Artinya.** Jendela yang dua kali lebih pendek pasti punya spektrum yang paling sedikit dua kali lebih lebar. Kamu harus memilih apa yang ingin kamu lihat dengan tajam. ¦ **What it means.** A window that is twice as short necessarily has a spectrum at least twice as wide. You have to choose what you want to see sharply.
. **Batas berlakunya:** kesamaan tercapai kalau $x' \propto -tx$, yaitu untuk fungsi **Gauss** $e^{-t^2/4\sigma_t^2}$. Ini teorema yang sama dengan [ketidakpastian Heisenberg](#/quantum/lessons/ku-paket), dengan $p = \hbar k$. Batasnya milik sinyal itu sendiri, bukan milik alat ukurnya. ¦ **Where it stops:** equality holds when $x' \propto -tx$, that is, for the **Gaussian** $e^{-t^2/4\sigma_t^2}$. This is the same theorem as [Heisenberg’s uncertainty](#/quantum/lessons/ku-paket), with $p = \hbar k$. The limit belongs to the signal itself, not to the instrument.
}
{= Seseorang berbicara dengan nada dasar 100 Hz. Jendela sepanjang berapa yang memperlihatkan harmoniknya, dan berapa yang memperlihatkan setiap denyut pita suaranya? ¦ Someone speaks with a fundamental of 100 Hz. What window length shows the harmonics, and what length shows each pulse of the vocal cords?
. **Harmonik (pita sempit).** Harmoniknya berjarak 100 Hz. Dengan jendela Hann kita butuh $\frac2T \le 100$ Hz, jadi $T \ge 20$ ms. Biasanya dipakai 30 sampai 40 ms. Di gambar terlihat garis-garis mendatar. ¦ **Harmonics (narrowband).** The harmonics are 100 Hz apart. With a Hann window we need $\frac2T \le 100$ Hz, so $T \ge 20$ ms. Usually 30 to 40 ms is used. The picture shows horizontal lines.
. **Denyut (pita lebar).** Denyutnya berjarak 10 ms, jadi kita pilih $T \approx 5$ ms. Terlihat satu garis tegak untuk setiap denyut, dan harmoniknya melebur menjadi pita-pita lebar. Pita itu disebut **formant**, yaitu resonansi rongga mulut yang membedakan huruf vokal. ¦ **Pulses (wideband).** The pulses are 10 ms apart, so we choose $T \approx 5$ ms. There is one vertical line for each pulse, and the harmonics melt into broad bands. These bands are called **formants**, the resonances of the mouth cavity that distinguish the vowels.
. **Artinya.** Kita mendapat dua gambar yang berbeda dari suara yang sama, dan keduanya benar. ¦ **What it means.** We get two different pictures of the same voice, and both are true.
}
{= Sebuah chirp punya frekuensi yang naik $\beta = 1000$ Hz per detik. Berapa panjang jendela yang memberi garis paling tajam di spektrogram? ¦ A chirp has a frequency that rises by $\beta = 1000$ Hz per second. Which window length gives the sharpest line in the spectrogram?
. **Dua sumber lebar.** Jendela sepanjang $T$ punya resolusi kira-kira $\frac1T$. Selain itu frekuensi chirp-nya sendiri bergerak sejauh $\beta T$ selama jendela itu. ¦ **Two sources of width.** A window of length $T$ has a resolution of about $\frac1T$. Besides, the frequency of the chirp itself moves by $\beta T$ during that window.
. **Cari minimumnya.** Turunan jumlahnya harus nol: ¦ **Find the minimum.** The derivative of their sum must be zero:
= \frac{d}{dT}\left(\frac1T + \beta T\right) = 0 \quad\Rightarrow\quad T = \frac{1}{\sqrt\beta} = 31.6\ \text{ms}
. **Hasilnya.** Di 8 kHz itu 253 sampel, dan lebar garisnya $2\sqrt\beta = 63$ Hz. Di titik terbaik kedua sumbernya sama besar. ¦ **The result.** At 8 kHz that is 253 samples, and the line is $2\sqrt\beta = 63$ Hz wide. At the best point the two sources are equal.
}
# Kembali dari STFT ¦ Back from the STFT
. Program penghapus derau mengubah spektrogram lalu membuat suara lagi darinya. Untuk itu kita harus tahu cara kembali dari STFT ke sinyal. ¦ A noise-removal program changes the spectrogram and then makes sound from it again. For that we must know how to go back from the STFT to the signal.
{! Kalau $\sum_mw[n - mR] = C$ untuk semua $n$, sinyalnya bisa dibangun lagi dengan menjumlahkan IDFT semua jendela: $x[n] = \frac1C\sum_m\mathrm{IDFT}_k\{X[m,k]\}$. ¦ If $\sum_mw[n - mR] = C$ for all $n$, the signal can be rebuilt by adding the inverse DFTs of all windows: $x[n] = \frac1C\sum_m\mathrm{IDFT}_k\{X[m,k]\}$.
. **Asumsi:** panjang jendelanya paling besar $N$, jadi tidak ada aliasing di waktu. ¦ **Assumption:** the window is at most $N$ long, so there is no aliasing in time.
. **Bukti.** IDFT dari $X[m, \cdot]$ adalah $x[n]w[n-mR]$ di dalam jendelanya. Jumlahkan terhadap $m$: $x[n]\sum_mw[n-mR] = C\,x[n]$. $\blacksquare$ ¦ **Proof.** The inverse DFT of $X[m, \cdot]$ is $x[n]w[n-mR]$ within the window. Sum over $m$: $x[n]\sum_mw[n-mR] = C\,x[n]$. $\blacksquare$
. **Artinya.** Jendela-jendela yang tumpang tindih harus berjumlah tetap. Jendela Hann periodik dengan $R = \frac N2$ memenuhinya dengan $C = 1$, karena $\cos\frac{2\pi(n+N/2)}{N} = -\cos\frac{2\pi n}{N}$. ¦ **What it means.** The overlapping windows must add up to a constant. The periodic Hann window with $R = \frac N2$ satisfies this with $C = 1$, because $\cos\frac{2\pi(n+N/2)}{N} = -\cos\frac{2\pi n}{N}$.
. **Batas berlakunya:** kalau $X[m,k]$ **diubah** dulu, misalnya untuk menghapus derau, hasilnya bukan lagi STFT dari sinyal mana pun, dan sambungan antar jendela bisa terdengar. Karena itu orang mengalikan dengan jendela sekali lagi saat menyusunnya kembali. ¦ **Where it stops:** if $X[m,k]$ is **modified** first, for example to remove noise, the result is no longer the STFT of any signal, and the joins between windows may be audible. That is why people multiply by a window once more when putting it together.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Hasil ¦ Result |
| STFT ¦ The STFT | $X[m,k] = \sum_nx[n]w[n-mR]e^{-j2\pi kn/N}$ |
| Ketidakpastian ¦ Uncertainty | $\sigma_t\sigma_\omega \ge \frac12$, sama dengan untuk Gauss ¦ $\sigma_t\sigma_\omega \ge \frac12$, with equality for a Gaussian |
| Jendela panjang ¦ A long window | Frekuensi tajam, waktu kabur ¦ Sharp in frequency, blurred in time |
| Jendela pendek ¦ A short window | Waktu tajam, frekuensi kabur ¦ Sharp in time, blurred in frequency |
| Jendela terbaik untuk chirp ¦ Best window for a chirp | $T = \frac{1}{\sqrt\beta}$ |
| Membangun kembali ¦ Rebuilding | Jumlah $w[n-mR]$ harus tetap ¦ The sum of $w[n-mR]$ must be constant |
# Tantangan ¦ Challenges
{ **Lebar sebuah eksponensial.** Hitung $\sigma_t\sigma_\omega$ untuk $x(t) = e^{-|t|}$, yang energinya satu. Berapa kali di atas batasnya? ¦ **The width of an exponential.** Compute $\sigma_t\sigma_\omega$ for $x(t) = e^{-|t|}$, which has unit energy. How far above the limit is it?
. **Langkah 1: kedua lebarnya.** $\sigma_t^2 = \int t^2e^{-2|t|}dt = 2\cdot\frac{2}{8} = \tfrac12$. Dengan rumus dari bukti di atas $\sigma_\omega^2 = \int x'^2dt = \int e^{-2|t|}dt = 1$. ¦ **Step 1: the two widths.** $\sigma_t^2 = \int t^2e^{-2|t|}dt = 2\cdot\frac{2}{8} = \tfrac12$. With the formula from the proof above $\sigma_\omega^2 = \int x'^2dt = \int e^{-2|t|}dt = 1$.
. **Langkah 2: hasil kalinya.** $\sigma_t\sigma_\omega = \frac{1}{\sqrt2} = 0.707$, yaitu $\sqrt2$ kali batasnya. ¦ **Step 2: their product.** $\sigma_t\sigma_\omega = \frac{1}{\sqrt2} = 0.707$, which is $\sqrt2$ times the limit.
. **Artinya.** Untuk pulsa kotak $\int x'^2 = \infty$, karena sisinya tegak. Sudut dan loncatan yang tajam mahal di frekuensi. ¦ **What it means.** For a rectangular pulse $\int x'^2 = \infty$, because its sides are vertical. Sharp corners and jumps are expensive in frequency.
}
{ **Fase yang hilang.** Spektrogram membuang fase. Beri dua sinyal berbeda dengan spektrogram yang persis sama. Jelaskan juga mengapa sinyal dengan jendela yang tumpang tindih hampir selalu tetap bisa dipulihkan. ¦ **The lost phase.** A spectrogram throws the phase away. Give two different signals with exactly the same spectrogram. Also explain why with overlapping windows the signal can almost always be recovered anyway.
. **Contohnya.** Ambil $x$ dan $-x$. Contoh lain adalah dua ketukan yang berjarak lebih dari satu jendela, dengan tanda yang sama atau berlawanan. Tidak ada jendela yang melihat keduanya sekaligus. ¦ **The examples.** Take $x$ and $-x$. Another example is two clicks further apart than one window, with equal or opposite signs. No window ever sees both at once.
. **Mengapa biasanya tetap bisa.** Kalau jendelanya tumpang tindih 75%, setiap $\frac N4$ sampel baru membawa kira-kira $\frac N2$ besaran real. Jadi persamaannya dua kali lebih banyak dari yang dicari. Hubungan antar jendela menentukan fasenya sampai satu tanda. Algoritma Griffin-Lim mencarinya secara berulang. ¦ **Why it usually works.** If the windows overlap by 75%, each $\frac N4$ new samples bring about $\frac N2$ real magnitudes. So there are twice as many equations as unknowns. The ties between windows fix the phase up to one sign. The Griffin-Lim algorithm searches for it iteratively.
}
{ **Nada terendah piano.** Nada terendah piano adalah A0 (27.5 Hz), dan tetangganya A♯0 (29.1 Hz). Berapa lama jendela yang memisahkannya, dan apa akibatnya untuk nada-nada cepat? Usulkan jalan keluar. ¦ **The lowest notes of a piano.** The lowest note of a piano is A0 (27.5 Hz), and its neighbour is A♯0 (29.1 Hz). How long a window separates them, and what does that mean for fast notes? Suggest a way out.
. **Langkah 1: panjang jendelanya.** $29.14 - 27.5 = 1.64$ Hz. Jendela persegi butuh $T = 0.61$ s, dan Hann 1.2 s. Dalam waktu itu pemain bisa memainkan sepuluh nada, dan semuanya akan tercampur. ¦ **Step 1: the window length.** $29.14 - 27.5 = 1.64$ Hz. A rectangular window needs $T = 0.61$ s, and Hann 1.2 s. In that time a player can play ten notes, and all of them would be mixed together.
. **Langkah 2: jalan keluarnya.** Nada-nada musik berjarak **rasio** yang tetap, bukan selisih yang tetap. Jadi pakai jendela panjang di frekuensi rendah dan jendela pendek di frekuensi tinggi. Itu dilakukan transformasi Q-konstan dan wavelet. ¦ **Step 2: the way out.** Musical notes are spaced by a fixed **ratio**, not by a fixed difference. So use long windows at low frequencies and short windows at high ones. That is what the constant-Q transform and wavelets do.
. **Petunjuk lain.** Harmonik ke-10 dari kedua nada berjarak 16 Hz, dan itu mudah dipisahkan dengan jendela yang pendek. ¦ **Another clue.** The tenth harmonics of the two notes are 16 Hz apart, which is easy to separate with a short window.
}
? Jendela dipendekkan 4 kali. Apa yang terjadi pada resolusi frekuensinya? ¦ The window is made 4 times shorter. What happens to its frequency resolution?
+ Menjadi 4 kali lebih buruk ¦ It gets 4 times worse
- Menjadi 4 kali lebih baik ¦ It gets 4 times better
- Tetap sama ¦ It stays the same
- Menjadi 2 kali lebih buruk ¦ It gets 2 times worse
^ $\Delta f$ sebanding dengan $\frac1T$. ¦ $\Delta f$ is proportional to $\frac1T$.
? Bentuk mana yang punya $\sigma_t\sigma_\omega$ terkecil? ¦ Which shape has the smallest $\sigma_t\sigma_\omega$?
+ Gauss ¦ Gaussian
- Kotak ¦ Rectangular
- Sinc
- Hann
^ Hanya untuk Gauss kesamaan di ketaksamaan Cauchy-Schwarz tercapai. ¦ Only for the Gaussian does equality hold in the Cauchy-Schwarz inequality.
? Langkah $R$ diperkecil dengan jendela yang tetap. Apa yang didapat? ¦ The hop $R$ is reduced with the window fixed. What do we gain?
+ Gambar yang lebih halus dengan resolusi yang sama ¦ A smoother picture with the same resolution
- Resolusi waktu yang lebih baik ¦ Better time resolution
- Resolusi frekuensi yang lebih baik ¦ Better frequency resolution
- Gambar yang persis sama ¦ Exactly the same picture
^ Ini mirip dengan menambah nol di DFT, tetapi di arah waktu. ¦ This is like zero padding in the DFT, but along time.
? Jendela Hann periodik dipakai dengan $R = \frac N4$. Berapa $\sum_mw[n-mR]$? ¦ A periodic Hann window is used with $R = \frac N4$. What is $\sum_mw[n-mR]$?
+ 2
- 1
- 4
- Nilainya berubah terhadap $n$ ¦ Its value varies with $n$
^ Empat jendela yang tumpang tindih membentuk dua pasang, dan setiap pasang berjumlah 1. ¦ The four overlapping windows form two pairs, and each pair adds up to 1.
? Sebuah chirp punya $\beta = 400$ Hz/s. Jendela sepanjang berapa yang terbaik? ¦ A chirp has $\beta = 400$ Hz/s. Which window length is best?
+ 50 ms
- 20 ms
- 2.5 ms
- 400 ms
^ $T = \frac{1}{\sqrt{400}}$ s.
? Seperti apa satu ketukan yang sangat pendek terlihat di spektrogram? ¦ What does a single very short click look like in a spectrogram?
+ Garis tegak selebar jendela ¦ A vertical stripe as wide as the window
- Garis mendatar yang panjang ¦ A long horizontal line
- Satu titik kecil ¦ A single small dot
- Garis yang miring ¦ A slanted line
^ Impuls memuat semua frekuensi di satu saat. ¦ An impulse contains all frequencies at one instant.
`),

lesson('polyphase', 'spektrum', 'Multirate dan polyphase ¦ Multirate and polyphase', 'Bab ini menjelaskan cara mengubah laju sampling tanpa menghitung keluaran yang akan dibuang, dan cara membagi sinyal menjadi pita-pita. ¦ This chapter explains how to change the sampling rate without computing outputs that will be thrown away, and how to split a signal into bands.', String.raw`
. Di bab [mengubah laju sampling](#/signals/lessons/ubah-laju) kita melihat bahwa sebelum **desimasi** $M$, yaitu mengambil satu dari setiap $M$ sampel (ditulis $\downarrow M$), harus ada low-pass. Kalau filter itu berjalan di laju yang tinggi, $M - 1$ dari setiap $M$ keluarannya langsung dibuang. Dengan menata ulang jumlahnya, semua perkalian bisa dipindah ke laju yang rendah, dengan hasil yang persis sama. ¦ In the chapter on [changing the sampling rate](#/signals/lessons/ubah-laju) we saw that before **decimation** by $M$, that is, keeping one of every $M$ samples (written $\downarrow M$), there must be a low-pass. If that filter runs at the high rate, $M - 1$ of every $M$ of its outputs are thrown straight away. By rearranging the sum, all multiplications can be moved to the low rate, with exactly the same result.
# Identitas Noble ¦ The Noble identities
. Pertanyaan pertama adalah kapan sebuah filter boleh bertukar tempat dengan desimasi, atau dengan **ekspansi** $L$, yaitu menyisipkan $L - 1$ nol di antara sampel (ditulis $\uparrow L$). ¦ The first question is when a filter may trade places with decimation, or with **expansion** by $L$, that is, inserting $L - 1$ zeros between samples (written $\uparrow L$).
{! Filter $G(z^M)$ diikuti desimasi $M$ sama dengan desimasi $M$ diikuti $G(z)$. Ekspansi $L$ diikuti $G(z^L)$ sama dengan $G(z)$ diikuti ekspansi $L$. ¦ A filter $G(z^M)$ followed by decimation by $M$ equals decimation by $M$ followed by $G(z)$. Expansion by $L$ followed by $G(z^L)$ equals $G(z)$ followed by expansion by $L$.
. **Asumsi:** $G$ rasional dalam $z$, atau FIR. ¦ **Assumption:** $G$ is rational in $z$, or an FIR.
. **Langkah 1: desimasi.** Respons impuls $G(z^M)$ adalah $g[k]$ dengan $M - 1$ nol di antaranya, jadi $y[n] = \sum_kg[k]\,x[n-kM]$. Desimasi mengambil $n = Mr$. Tulis $x_d[r] = x[Mr]$ untuk masukan yang sudah didesimasi: ¦ **Step 1: decimation.** The impulse response of $G(z^M)$ is $g[k]$ with $M - 1$ zeros in between, so $y[n] = \sum_kg[k]\,x[n-kM]$. Decimation takes $n = Mr$. Write $x_d[r] = x[Mr]$ for the decimated input:
= y[Mr] = \sum_kg[k]\,x[M(r-k)] = \sum_kg[k]\,x_d[r-k]
. Itu adalah $g$ yang bekerja pada $x_d$. ¦ That is $g$ acting on $x_d$.
. **Langkah 2: ekspansi.** Ekspansi mengubah $X(z)$ menjadi $X(z^L)$. Jadi keluarannya $G(z^L)X(z^L)$, dan itu ekspansi dari $G(z)X(z)$. $\blacksquare$ ¦ **Step 2: expansion.** Expansion turns $X(z)$ into $X(z^L)$. So the output is $G(z^L)X(z^L)$, which is the expansion of $G(z)X(z)$. $\blacksquare$
. **Artinya.** Filter yang hanya melihat setiap sampel ke-$M$ tidak peduli apakah sampel yang lain sudah dibuang. ¦ **What it means.** A filter that looks only at every $M$-th sample does not care whether the other samples have already been thrown away.
. **Batas berlakunya:** ini hanya untuk filter yang responsnya sudah renggang. Low-pass biasa tidak begitu, jadi kita harus memecahnya dulu. ¦ **Where it stops:** this is only for filters whose response is already sparse. An ordinary low-pass is not, so we must split it first.
}
# Uraian polyphase ¦ The polyphase decomposition
: Uraian polyphase ¦ Polyphase decomposition :: Pemecahan sebuah filter menjadi $M$ filter pendek. Filter nomor $m$ berisi koefisien $h[m], h[M+m], h[2M+m], \dots$ ¦ The splitting of a filter into $M$ short filters. Filter number $m$ contains the coefficients $h[m], h[M+m], h[2M+m], \dots$
{! Setiap $H(z) = \sum_{m=0}^{M-1}z^{-m}E_m(z^M)$ dengan $e_m[k] = h[Mk + m]$. Jadi filter lalu desimasi $M$ bisa dihitung dengan $M$ cabang pendek di laju rendah, dan perkaliannya $M$ kali lebih sedikit. ¦ Every $H(z) = \sum_{m=0}^{M-1}z^{-m}E_m(z^M)$ with $e_m[k] = h[Mk + m]$. So filtering followed by decimation by $M$ can be done with $M$ short branches at the low rate, with $M$ times fewer multiplications.
. **Asumsi:** $H$ adalah FIR sepanjang $P$. Untuk IIR penyebutnya harus dijadikan fungsi $z^M$ dulu. ¦ **Assumption:** $H$ is an FIR of length $P$. For an IIR the denominator must first be made a function of $z^M$.
. **Langkah 1: kelompokkan koefisiennya.** Setiap $n$ bisa ditulis dengan tepat satu cara sebagai $Mk + m$ dengan $0 \le m < M$: ¦ **Step 1: group the coefficients.** Every $n$ can be written in exactly one way as $Mk + m$ with $0 \le m < M$:
= \sum_nh[n]z^{-n} = \sum_{m=0}^{M-1}z^{-m}\sum_kh[Mk+m]\,(z^M)^{-k}
. **Langkah 2: pindahkan desimasinya.** Desimasi linear, jadi boleh dikerjakan di setiap cabang. Menurut identitas Noble, $E_m(z^M)$ lalu $\downarrow M$ menjadi $\downarrow M$ lalu $E_m(z)$. Cabang $m$ menerima $x[Mn - m]$. ¦ **Step 2: move the decimation.** Decimation is linear, so it may be done in each branch. By the Noble identity, $E_m(z^M)$ then $\downarrow M$ becomes $\downarrow M$ then $E_m(z)$. Branch $m$ receives $x[Mn - m]$.
. **Langkah 3: hitung biayanya.** Koefisiennya tetap $P$, tetapi setiap koefisien hanya dipakai sekali per $M$ sampel masukan. $\blacksquare$ ¦ **Step 3: count the cost.** There are still $P$ coefficients, but each is used only once per $M$ input samples. $\blacksquare$
. **Artinya.** Kita hanya menghitung keluaran yang akan dipakai. ¦ **What it means.** We only compute the outputs that will be used.
. **Batas berlakunya:** yang turun adalah banyaknya perkalian per detik, bukan per keluaran. Memorinya tetap $P$. ¦ **Where it stops:** what drops is the number of multiplications per second, not per output. The memory is still $P$.
}
@ cabang-polyphase Desimasi 3 dalam bentuk polyphase: sebuah sakelar membagikan sampel bergiliran ke tiga filter pendek yang berjalan di laju rendah. ¦ Decimation by 3 in polyphase form: a switch deals the samples in turn to three short filters running at the low rate.
. Program berikut menghitung keluarannya dengan kedua cara, membandingkannya, dan menghitung perkaliannya. ¦ The following program computes the output in both ways, compares them, and counts the multiplications.
$ polyphase.py
> polyphase
{= Sebuah sinyal diturunkan dari 1.92 MHz ke 48 kHz ($M = 40$). Pita lolosnya sampai 20 kHz, dan redamannya 80 dB mulai 24 kHz. Bandingkan satu tahap dengan dua tahap, $10 \times 4$. ¦ A signal goes from 1.92 MHz down to 48 kHz ($M = 40$). The passband reaches 20 kHz, with 80 dB of attenuation from 24 kHz. Compare one stage with two stages, $10 \times 4$.
. **Rumusnya.** Panjang FIR dengan [jendela Kaiser](#/signals/lessons/fir-jendela) kira-kira $\frac{A - 8}{2.285\,\Delta\omega}$, dengan $A$ redaman dalam dB dan $\Delta\omega$ lebar transisi. Di sini $A - 8 = 72$. ¦ **The formula.** The length of an FIR with a [Kaiser window](#/signals/lessons/fir-jendela) is about $\frac{A - 8}{2.285\,\Delta\omega}$, with $A$ the attenuation in dB and $\Delta\omega$ the transition width. Here $A - 8 = 72$.
. **Satu tahap.** $\Delta\omega = 2\pi\frac{4}{1920} = 0.01309$, jadi panjangnya $\frac{72}{2.285\cdot0.01309} = 2407$. Dengan polyphase itu $2407\cdot48\,000 = 116$ juta perkalian per detik. ¦ **One stage.** $\Delta\omega = 2\pi\frac{4}{1920} = 0.01309$, so the length is $\frac{72}{2.285\cdot0.01309} = 2407$. In polyphase form that is $2407\cdot48\,000 = 116$ million multiplications per second.
. **Tahap 1** ($\div10$, ke 192 kHz). Yang harus diredam hanya frekuensi yang akan terlipat ke bawah 24 kHz, jadi mulai $192 - 24 = 168$ kHz. $\Delta\omega = 2\pi\frac{148}{1920} = 0.484$ memberi 66 koefisien, atau 12.7 juta perkalian per detik. ¦ **Stage 1** ($\div10$, to 192 kHz). Only the frequencies that would fold below 24 kHz must be removed, so from $192 - 24 = 168$ kHz. $\Delta\omega = 2\pi\frac{148}{1920} = 0.484$ gives 66 coefficients, or 12.7 million multiplications per second.
. **Tahap 2** ($\div4$). $\Delta\omega = 2\pi\frac{4}{192} = 0.131$ memberi 241 koefisien, atau 11.6 juta per detik. ¦ **Stage 2** ($\div4$). $\Delta\omega = 2\pi\frac{4}{192} = 0.131$ gives 241 coefficients, or 11.6 million per second.
. **Artinya.** Totalnya 24.2 juta, **4.8 kali** lebih hemat. Transisi yang tajam dikerjakan di laju rendah, dan di sana ia murah. ¦ **What it means.** The total is 24.2 million, **4.8 times** cheaper. The sharp transition is done at the low rate, and there it is cheap.
}
# Bank filter ¦ Filter banks
: Bank filter ¦ Filter bank :: Sekumpulan filter yang membagi sebuah sinyal menjadi beberapa pita frekuensi (**analisis**), dan sekumpulan filter lain yang menyusunnya kembali (**sintesis**). ¦ A set of filters that splits a signal into several frequency bands (**analysis**), and another set that puts it back together (**synthesis**).
. Kompresi suara dan gambar bekerja seperti ini. Pisahkan sinyal menjadi pita rendah dengan $H_0$ dan pita tinggi dengan $H_1$, lalu desimasi masing-masing dengan 2. Banyaknya sampel tidak bertambah. Untuk menyusunnya kembali, ekspansikan keduanya dengan 2, saring dengan $G_0$ dan $G_1$, lalu jumlahkan. ¦ Compression of sound and images works like this. Split the signal into a low band with $H_0$ and a high band with $H_1$, then decimate each by 2. The number of samples does not grow. To put it back together, expand both by 2, filter with $G_0$ and $G_1$, then add.
. Desimasi 2 yang diikuti ekspansi 2 mengubah $V(z)$ menjadi $\tfrac12\left[V(z) + V(-z)\right]$, karena sampel yang ganjil menjadi nol. Jadi keluarannya ¦ Decimation by 2 followed by expansion by 2 turns $V(z)$ into $\tfrac12\left[V(z) + V(-z)\right]$, because the odd samples become zero. So the output is
= \hat X(z) = \tfrac12\left[H_0(z)G_0(z) + H_1(z)G_1(z)\right]X(z) + \tfrac12\left[H_0(-z)G_0(z) + H_1(-z)G_1(z)\right]X(-z)
. Suku kedua adalah aliasing. Kedua pitanya memang mengalami aliasing, tetapi keluarannya masih bisa tepat kalau kedua alias itu saling menghapus. ¦ The second term is aliasing. Both bands are indeed aliased, but the output can still be exact if the two aliases cancel each other.
{= Pilih $G_0(z) = H_1(-z)$ dan $G_1(z) = -H_0(-z)$. Tunjukkan bahwa aliasing-nya hilang, lalu periksa hasilnya untuk $H_0 = \frac{1+z^{-1}}{2}$ dan $H_1 = \frac{1-z^{-1}}{2}$. ¦ Choose $G_0(z) = H_1(-z)$ and $G_1(z) = -H_0(-z)$. Show that the aliasing vanishes, then check the result for $H_0 = \frac{1+z^{-1}}{2}$ and $H_1 = \frac{1-z^{-1}}{2}$.
. **Suku $X(-z)$.** $H_0(-z)H_1(-z) - H_1(-z)H_0(-z) = 0$ ✓, untuk filter apa pun. ¦ **The $X(-z)$ term.** $H_0(-z)H_1(-z) - H_1(-z)H_0(-z) = 0$ ✓, for any filters.
. **Yang tersisa.** $\tfrac12\left[H_0(z)H_1(-z) - H_1(z)H_0(-z)\right] = \tfrac12\cdot\frac{(1+z^{-1})^2 - (1-z^{-1})^2}{4} = \tfrac12z^{-1}$. Jadi $\hat x[n] = \tfrac12x[n-1]$, yang tepat kecuali tunda dan skalanya. ¦ **What remains.** $\tfrac12\left[H_0(z)H_1(-z) - H_1(z)H_0(-z)\right] = \tfrac12\cdot\frac{(1+z^{-1})^2 - (1-z^{-1})^2}{4} = \tfrac12z^{-1}$. So $\hat x[n] = \tfrac12x[n-1]$, which is exact apart from delay and scale.
. **Artinya.** Ini wavelet Haar: rata-rata dan selisih dari dua sampel yang bertetangga. Kalau pita rendahnya dibagi lagi dan lagi, kita mendapat versi kecil dari cara kerja JPEG 2000. ¦ **What it means.** This is the Haar wavelet: the mean and the difference of two neighbouring samples. If the low band is split again and again, we get a small version of how JPEG 2000 works.
}
# Ringkasan ¦ Summary
| Alat ¦ Tool | Isi ¦ Content |
| Identitas Noble ¦ Noble identity | $G(z^M)$ lalu $\downarrow M$ sama dengan $\downarrow M$ lalu $G(z)$ ¦ $G(z^M)$ then $\downarrow M$ equals $\downarrow M$ then $G(z)$ |
| Cabang polyphase ¦ Polyphase branch | $e_m[k] = h[Mk+m]$ |
| Biaya desimasi ¦ Cost of decimation | $P$ perkalian per keluaran, $\frac PM$ per masukan ¦ $P$ multiplications per output, $\frac PM$ per input |
| Beberapa tahap ¦ Several stages | Transisi tajam di laju rendah ¦ The sharp transition at the low rate |
| Bank filter tanpa alias ¦ Alias-free filter bank | $G_0(z) = H_1(-z)$, $G_1(z) = -H_0(-z)$ |
# Tantangan ¦ Challenges
{ **Interpolasi.** Turunkan bentuk polyphase untuk **interpolasi** $L$, yaitu ekspansi $L$ lalu low-pass, dan hitung perkalian per keluaran. ¦ **Interpolation.** Derive the polyphase form for **interpolation** by $L$, that is, expansion by $L$ followed by a low-pass, and count the multiplications per output.
. **Langkah 1: pakai identitas Noble.** Kita mulai dari $\uparrow L$ lalu $H(z) = \sum_mz^{-m}E_m(z^L)$. Menurut Noble, $E_m(z)$ boleh dikerjakan dulu di laju rendah, lalu $\uparrow L$, lalu $z^{-m}$. ¦ **Step 1: use the Noble identity.** We start with $\uparrow L$ then $H(z) = \sum_mz^{-m}E_m(z^L)$. By Noble, $E_m(z)$ may be done first at the low rate, then $\uparrow L$, then $z^{-m}$.
. **Langkah 2: susun keluarannya.** Setiap cabang hanya bukan nol di fasenya sendiri. Jadi menjumlahkannya sama dengan mengambil keluaran cabang secara bergiliran: $y[Ln + m] = (e_m * x)[n]$. ¦ **Step 2: assemble the output.** Each branch is nonzero only in its own phase. So adding them is the same as taking the branch outputs in turn: $y[Ln + m] = (e_m * x)[n]$.
. **Artinya.** Setiap keluaran memakai satu cabang, jadi $\frac PL$ perkalian. Dari situlah angka 108 di bab [mengubah laju sampling](#/signals/lessons/ubah-laju). ¦ **What it means.** Each output uses one branch, so $\frac PL$ multiplications. That is where the 108 in the chapter on [changing the sampling rate](#/signals/lessons/ubah-laju) comes from.
}
{ **Filter CIC.** Tunjukkan bahwa $\left(\frac{1-z^{-M}}{1-z^{-1}}\right)^K$ yang diikuti $\downarrow M$ bisa dibuat **tanpa perkalian**, dan bahwa integrator yang meluap tidak merusak hasilnya. ¦ **CIC filters.** Show that $\left(\frac{1-z^{-M}}{1-z^{-1}}\right)^K$ followed by $\downarrow M$ can be built with **no multiplications**, and that overflowing integrators do not spoil the result.
. **Langkah 1: pindahkan pembilangnya.** Filter itu adalah $K$ rata-rata bergerak. Identitas Noble memindahkan $1 - z^{-M}$ ke belakang desimasi sebagai $1 - z^{-1}$. Jadi kita butuh $K$ akumulator di laju tinggi, desimasi, dan $K$ pengurang di laju rendah. Semuanya hanya penjumlahan. ¦ **Step 1: move the numerator.** The filter is $K$ moving averages. The Noble identity moves $1 - z^{-M}$ behind the decimator as $1 - z^{-1}$. So we need $K$ accumulators at the high rate, a decimator, and $K$ differences at the low rate. All of it is just addition.
. **Langkah 2: luapan.** Bilangan komplemen dua dengan $B$ bit dihitung modulo $2^B$, dan semua operasinya penjumlahan, jadi hasil akhirnya benar modulo $2^B$. Keluaran yang sebenarnya paling besar $M^K$ kali masukannya. Jadi cukup $B \ge B_{in} + K\log_2M$ supaya hasil modulo itu sama dengan hasil yang sebenarnya. $\blacksquare$ ¦ **Step 2: overflow.** Two’s complement numbers with $B$ bits are computed modulo $2^B$, and all operations are additions, so the final result is right modulo $2^B$. The true output is at most $M^K$ times the input. So $B \ge B_{in} + K\log_2M$ is enough for the result modulo $2^B$ to equal the true one. $\blacksquare$
}
{ **64 kanal sekaligus.** Rancang penerima yang memisahkan 64 kanal yang sama lebar sekaligus. Berapa biayanya dengan 64 filter yang terpisah, dan berapa dengan polyphase ditambah FFT? ¦ **64 channels at once.** Design a receiver that separates 64 equally wide channels at once. What does it cost with 64 separate filters, and what with polyphase plus an FFT?
. **Langkah 1: tulis satu kanal.** Untuk kanal $k$ kita menggeser sinyal ke 0 dengan $W_{64}^{kn}$, menyaring dengan low-pass $h$, dan mendesimasi dengan 64. Tulis $n = 64r$ dan indeks $h$ sebagai $64q + m$: ¦ **Step 1: write one channel.** For channel $k$ we shift the signal to 0 with $W_{64}^{kn}$, filter with a low-pass $h$, and decimate by 64. Write $n = 64r$ and the index of $h$ as $64q + m$:
= y_k[r] = \sum_{m=0}^{63}W_{64}^{-km}\underbrace{\sum_qe_m[q]\,x[64(r-q)-m]}_{v_m[r]}
. **Langkah 2: kenali DFT-nya.** $W_{64}^{k\cdot64r} = 1$, jadi pergeserannya hilang. Bagian $v_m[r]$ sama untuk semua kanal. Yang tersisa adalah **satu** DFT terhadap $m$ dari keluaran 64 cabang. ¦ **Step 2: recognise the DFT.** $W_{64}^{k\cdot64r} = 1$, so the shift disappears. The part $v_m[r]$ is the same for all channels. What remains is **one** DFT over $m$ of the 64 branch outputs.
. **Langkah 3: hitung biayanya.** Ambil $P = 1024$, dan hitung per 64 sampel masukan. Filter yang terpisah butuh $64\cdot1024 = 65\,536$ perkalian, belum termasuk pergeserannya. Bersama-sama kita butuh 1024 di cabang ditambah $32\cdot6 = 192$ di FFT. ¦ **Step 3: count the cost.** Take $P = 1024$, and count per 64 input samples. Separate filters need $64\cdot1024 = 65\,536$ multiplications, not counting the shifts. Together we need 1024 in the branches plus $32\cdot6 = 192$ in the FFT.
. **Artinya.** Itu **54 kali** lebih hemat. Radio perangkat lunak dan teleskop radio bekerja dengan cara ini. ¦ **What it means.** That is **54 times** cheaper. Software radios and radio telescopes work this way.
}
? Filter $h$ punya 60 koefisien, dan $M = 5$. Berapa koefisien di setiap cabang polyphase? ¦ The filter $h$ has 60 coefficients, and $M = 5$. How many coefficients are in each polyphase branch?
+ 12
- 60
- 5
- 300
^ Koefisiennya dibagi rata ke lima cabang, jadi $\frac{60}{5}$. ¦ The coefficients are divided evenly over five branches, so $\frac{60}{5}$.
? Apa isi cabang $e_1[k]$ untuk $M = 3$? ¦ What does the branch $e_1[k]$ contain for $M = 3$?
+ $h[1], h[4], h[7], \dots$
- $h[0], h[3], h[6], \dots$
- $h[1], h[2], h[3], \dots$
- $h[3], h[4], h[5], \dots$
^ $e_1[k] = h[3k + 1]$.
? $\downarrow3$ yang diikuti $G(z)$ sama dengan susunan yang mana? ¦ Which arrangement equals $\downarrow3$ followed by $G(z)$?
+ $G(z^3)$ lalu $\downarrow3$ ¦ $G(z^3)$ then $\downarrow3$
- $G(z)$ lalu $\downarrow3$ ¦ $G(z)$ then $\downarrow3$
- $G(z^{1/3})$ lalu $\downarrow3$ ¦ $G(z^{1/3})$ then $\downarrow3$
- $3G(z)$ lalu $\downarrow3$ ¦ $3G(z)$ then $\downarrow3$
^ Satu penunda di laju rendah sama lamanya dengan tiga penunda di laju tinggi. ¦ One delay at the low rate lasts as long as three delays at the high rate.
? Mengapa desimasi dalam beberapa tahap lebih murah? ¦ Why is decimation in several stages cheaper?
+ Transisi yang tajam dikerjakan di laju rendah ¦ The sharp transition is done at the low rate
- Jumlah filternya menjadi lebih sedikit ¦ The number of filters becomes smaller
- Aliasing-nya hilang dengan sendirinya ¦ The aliasing cancels by itself
- Fase filternya menjadi lurus ¦ The phase of the filters becomes linear
^ Panjang FIR ditentukan oleh lebar transisi **relatif** terhadap laju samplingnya. ¦ The length of an FIR depends on the transition width **relative** to its sampling rate.
? Sebuah filter CIC punya $M = 16$, $K = 3$ dan masukan 12 bit. Berapa lebar akumulatornya? ¦ A CIC filter has $M = 16$, $K = 3$ and a 12-bit input. How wide are its accumulators?
+ 24 bit ¦ 24 bits
- 12 bit ¦ 12 bits
- 16 bit ¦ 16 bits
- 60 bit ¦ 60 bits
^ $B_{in} + K\log_2M = 12 + 3\cdot4$.
? Apa yang menghapus aliasing di bank filter dua kanal? ¦ What removes the aliasing in a two-channel filter bank?
+ Filter sintesis yang dipilih supaya kedua alias saling menghapus ¦ Synthesis filters chosen so that the two aliases cancel
- Low-pass yang sangat tajam di analisisnya ¦ A very sharp low-pass in the analysis
- Laju sampling yang lebih tinggi ¦ A higher sampling rate
- Tidak ada, karena aliasing selalu tersisa ¦ Nothing, because some aliasing always remains
^ Setiap kanal sendiri-sendiri boleh mengalami aliasing yang parah. ¦ Each channel by itself may be badly aliased.
`),
];
