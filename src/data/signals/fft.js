// Digital signal processing: the DFT, fast convolution and the FFT. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const FFT = [
lesson('dft', 'fft', 'DFT ¦ The DFT', 'Bab ini menjelaskan DFT, yaitu spektrum yang benar-benar bisa dihitung komputer: N bilangan masuk, dan N bilangan keluar. ¦ This chapter explains the DFT, the spectrum a computer can actually compute: N numbers go in, and N numbers come out.', String.raw`
. Kamu merekam setengah detik sebuah gitar dan ingin tahu nada apa saja yang terdengar. Yang kamu punya adalah 4000 bilangan. [DTFT](#/signals/lessons/fourier-diskrit) memberi spektrumnya di atas kertas, tetapi ia punya dua masalah di komputer: jumlahnya bisa tak hingga, dan frekuensi $\omega$ berubah kontinu. ¦ You record half a second of a guitar and want to know which notes are sounding. What you have is 4000 numbers. The [DTFT](#/signals/lessons/fourier-diskrit) gives the spectrum on paper, but it has two problems on a computer: its sum may be infinite, and the frequency $\omega$ is continuous.
. Untuk barisan yang panjangnya $N$ masalah pertama hilang. Dan ternyata masalah kedua juga: $N$ nilai frekuensi sudah cukup untuk menyimpan seluruh informasinya. ¦ For a sequence of length $N$ the first problem goes away. And so, it turns out, does the second: $N$ frequency values are enough to hold all the information.
: DFT ¦ DFT :: Discrete Fourier transform. Untuk $x[0], \dots, x[N-1]$: $X[k] = \sum_{n=0}^{N-1}x[n]\,W_N^{kn}$, dengan $k = 0, \dots, N-1$. ¦ Discrete Fourier transform. For $x[0], \dots, x[N-1]$: $X[k] = \sum_{n=0}^{N-1}x[n]\,W_N^{kn}$, with $k = 0, \dots, N-1$.
: Faktor putar $W_N$ ¦ Twiddle factor $W_N$ :: $W_N = e^{-j2\pi/N}$, yaitu putaran sebesar $\frac1N$ lingkaran searah jarum jam. Karena itu $W_N^N = 1$. ¦ $W_N = e^{-j2\pi/N}$, a clockwise turn through $\frac1N$ of a circle. That is why $W_N^N = 1$.
: Titik frekuensi $k$ ¦ Frequency bin $k$ :: Bilangan $X[k]$, yang mengukur seberapa kuat ayunan dengan $k$ putaran penuh sepanjang rekaman. ¦ The number $X[k]$, which measures the strength of an oscillation with $k$ full turns over the recording.
. Arti rumusnya sama dengan di [deret Fourier](#/signals/lessons/deret-fourier). Setiap $X[k]$ adalah perbandingan sinyalnya dengan satu eksponensial kompleks. Kebalikannya, yang disebut **IDFT**, menyusun sinyalnya kembali: ¦ The meaning of the formula is the same as in the [Fourier series](#/signals/lessons/deret-fourier). Each $X[k]$ compares the signal with one complex exponential. The inverse, called the **IDFT**, puts the signal back together:
= x[n] = \frac1N\sum_{k=0}^{N-1}X[k]\,W_N^{-kn}
# Kolom yang saling tegak lurus ¦ Columns at right angles
. Mengapa IDFT benar-benar mengembalikan $x$? Tulis DFT sebagai perkalian matriks, $\mathbf X = F\mathbf x$, dengan $F$ matriks $N \times N$ yang elemennya $W_N^{kn}$. ¦ Why does the IDFT really return $x$? Write the DFT as a matrix product, $\mathbf X = F\mathbf x$, with $F$ an $N \times N$ matrix whose elements are $W_N^{kn}$.
{! Matriks DFT $F_{kn} = W_N^{kn}$ memenuhi $\overline{F}F = N\,I$. Jadi inversnya $\frac1N\overline F$, dan $\sum\lvert x[n]\rvert^2 = \frac1N\sum\lvert X[k]\rvert^2$. ¦ The DFT matrix $F_{kn} = W_N^{kn}$ satisfies $\overline{F}F = N\,I$. So its inverse is $\frac1N\overline F$, and $\sum\lvert x[n]\rvert^2 = \frac1N\sum\lvert X[k]\rvert^2$.
. **Asumsi:** tidak ada, selain bahwa $N$ bilangan bulat positif. Semua jumlahnya berhingga, jadi tidak ada soal kekonvergenan. Garis di atas berarti konjugat, dan $I$ matriks identitas. ¦ **Assumptions:** none, apart from $N$ being a positive whole number. All sums are finite, so there are no questions of convergence. The bar means the conjugate, and $I$ is the identity matrix.
. **Langkah 1: kalikan baris dengan kolom.** ¦ **Step 1: multiply row by column.**
= (\overline FF)_{mn} = \sum_{k=0}^{N-1}W_N^{-km}W_N^{kn} = \sum_{k=0}^{N-1}\left(W_N^{\,n-m}\right)^k
. **Langkah 2: dua kasus.** Kalau $m = n$, semua sukunya 1 dan jumlahnya $N$. Kalau $m \ne n$, namakan $q = W_N^{n-m} \ne 1$. Jumlah geometrinya $\frac{1-q^N}{1-q} = 0$, karena $q^N = 1$. Jadi $\overline FF = NI$. ¦ **Step 2: two cases.** If $m = n$, every term is 1 and the sum is $N$. If $m \ne n$, call $q = W_N^{n-m} \ne 1$. The geometric sum is $\frac{1-q^N}{1-q} = 0$, because $q^N = 1$. So $\overline FF = NI$.
. **Langkah 3: rumus Parseval.** $F$ simetris, jadi transpos konjugatnya $F^* = \overline F$. Maka $\sum\lvert X[k]\rvert^2 = \mathbf X^*\mathbf X = \mathbf x^*F^*F\mathbf x = N\mathbf x^*\mathbf x$. $\blacksquare$ ¦ **Step 3: Parseval’s formula.** $F$ is symmetric, so its conjugate transpose is $F^* = \overline F$. Then $\sum\lvert X[k]\rvert^2 = \mathbf X^*\mathbf X = \mathbf x^*F^*F\mathbf x = N\mathbf x^*\mathbf x$. $\blacksquare$
. **Artinya.** Kolom-kolom $F$ saling tegak lurus. DFT hanya memutar vektor sinyalnya ke sumbu yang lain, dan tidak ada informasi yang hilang. ¦ **What it means.** The columns of $F$ are at right angles to one another. The DFT merely turns the signal vector onto other axes, and no information is lost.
. **Batas berlakunya:** rumus baliknya periodik, $x[n+N] = x[n]$. DFT tidak tahu apa-apa tentang sinyal di luar $0$ sampai $N-1$, dan **berpura-pura** bahwa sinyalnya berulang. Banyak kejutan di bab-bab berikutnya datang dari sini. ¦ **Where it stops:** the inverse formula is periodic, $x[n+N] = x[n]$. The DFT knows nothing about the signal outside $0$ to $N-1$, and **pretends** that the signal repeats. Many surprises in the next chapters come from this.
}
{= Hitung DFT dari $x = \{1, 2, 3, 4\}$ dengan tangan, dan periksa dengan rumus Parseval. ¦ Compute the DFT of $x = \{1, 2, 3, 4\}$ by hand, and check with Parseval’s formula.
. **Faktor putarnya.** $W_4 = e^{-j\pi/2} = -j$, jadi pangkatnya hanya $1, -j, -1, j$, lalu berulang. ¦ **The twiddle factor.** $W_4 = e^{-j\pi/2} = -j$, so its powers are only $1, -j, -1, j$, and then they repeat.
. **Masukkan ke rumus.** ¦ **Insert into the formula.**
= X[0] = 10, \quad X[1] = 1 - 2j - 3 + 4j = -2 + 2j, \quad X[2] = 1 - 2 + 3 - 4 = -2, \quad X[3] = -2 - 2j
. **Periksa.** $X[3] = \overline{X[1]}$, sebagaimana seharusnya untuk $x$ yang real. Parseval: $\sum x^2 = 30$ dan $\frac14(100 + 8 + 4 + 8) = 30$ ✓. ¦ **Check.** $X[3] = \overline{X[1]}$, as it should be for a real $x$. Parseval: $\sum x^2 = 30$ and $\frac14(100 + 8 + 4 + 8) = 30$ ✓.
}
# Cuplikan dari DTFT ¦ Samples of the DTFT
. Bandingkan rumus DFT dengan DTFT. Untuk barisan di $0, \dots, N-1$ berlaku $X[k] = X(e^{j2\pi k/N})$. Jadi DFT adalah $N$ cuplikan dari DTFT, berjarak sama di sekeliling lingkaran satuan. Kalau sinyalnya disampel dengan laju $f_s$, titik ke-$k$ ada di frekuensi $\frac{kf_s}{N}$. ¦ Compare the formula of the DFT with that of the DTFT. For a sequence on $0, \dots, N-1$ we have $X[k] = X(e^{j2\pi k/N})$. So the DFT is $N$ samples of the DTFT, equally spaced around the unit circle. If the signal was sampled at the rate $f_s$, bin $k$ lies at the frequency $\frac{kf_s}{N}$.
. Apa yang terjadi kalau barisannya lebih panjang dari banyaknya cuplikan? ¦ What happens if the sequence is longer than the number of samples?
{! Ambil $N$ cuplikan $X(e^{j2\pi k/N})$ dari DTFT barisan apa pun, lalu balik dengan IDFT. Hasilnya $\tilde x[n] = \sum_{r}x[n + rN]$: barisannya terlipat di waktu. ¦ Take $N$ samples $X(e^{j2\pi k/N})$ of the DTFT of any sequence and apply the inverse DFT. The result is $\tilde x[n] = \sum_{r}x[n + rN]$: the sequence folds over in time.
. **Asumsi:** $\sum\lvert x[n]\rvert < \infty$, supaya DTFT-nya ada dan urutan jumlahnya boleh ditukar. ¦ **Assumption:** $\sum\lvert x[n]\rvert < \infty$, so that the DTFT exists and the order of summation may be swapped.
. **Langkah 1: masukkan cuplikannya ke IDFT.** ¦ **Step 1: insert the samples into the IDFT.**
= \tilde x[n] = \frac1N\sum_{k=0}^{N-1}\left(\sum_mx[m]W_N^{km}\right)W_N^{-kn} = \sum_mx[m]\left(\frac1N\sum_{k=0}^{N-1}W_N^{k(m-n)}\right)
. **Langkah 2: pakai bukti sebelumnya.** Kurung yang terakhir bernilai 1 kalau $m - n$ kelipatan $N$, dan 0 kalau tidak. Jadi yang tersisa adalah $m = n + rN$. $\blacksquare$ ¦ **Step 2: use the previous proof.** The last bracket is 1 if $m - n$ is a multiple of $N$, and 0 otherwise. So only $m = n + rN$ remains. $\blacksquare$
. **Artinya.** Ini cermin dari teorema sampling. Mencuplik di waktu membuat frekuensi terlipat, dan mencuplik di frekuensi membuat waktu terlipat. ¦ **What it means.** This is the mirror image of the sampling theorem. Sampling in time folds the frequencies, and sampling in frequency folds time.
. **Batas berlakunya:** tidak ada yang bertumpuk kalau panjang barisannya paling banyak $N$. Hanya pada saat itulah $N$ cuplikan menentukan seluruh DTFT-nya. ¦ **Where it stops:** nothing overlaps if the length of the sequence is at most $N$. Only then do $N$ samples determine its entire DTFT.
}
{= Rekaman 0.5 s pada 8 kHz diolah dengan DFT $N = 4000$ titik. Di titik berapa nada 440 Hz muncul, dan apa arti $X[3780]$? ¦ A 0.5 s recording at 8 kHz is processed with a DFT of $N = 4000$ points. At which bin does a 440 Hz tone appear, and what does $X[3780]$ mean?
. **Jarak titiknya.** $\frac{f_s}{N} = \frac{8000}{4000} = 2$ Hz, yang sama dengan satu dibagi lama rekamannya, $\frac{1}{0.5\ \text{s}}$. ¦ **The bin spacing.** $\frac{f_s}{N} = \frac{8000}{4000} = 2$ Hz, which equals one over the length of the recording, $\frac{1}{0.5\ \text{s}}$.
. **Nada 440 Hz.** Letaknya di $k = \frac{440}{2} = 220$. Untuk kosinus beramplitudo $A$ besarnya $\lvert X[220]\rvert = \frac{AN}{2} = 2000A$. ¦ **The 440 Hz tone.** It lies at $k = \frac{440}{2} = 220$. For a cosine of amplitude $A$ its size is $\lvert X[220]\rvert = \frac{AN}{2} = 2000A$.
. **Titik 3780.** $3780 = 4000 - 220$, yaitu frekuensi $-440$ Hz. Separuh atas DFT berisi frekuensi negatif. Untuk sinyal real isinya hanya konjugat dari separuh bawah. ¦ **Bin 3780.** $3780 = 4000 - 220$, that is, the frequency $-440$ Hz. The upper half of a DFT holds the negative frequencies. For a real signal it is just the conjugate of the lower half.
}
# Ringkasan ¦ Summary
| Hasil ¦ Result | Arti ¦ Meaning |
| $X[k] = \sum x[n]\,W_N^{kn}$ | DFT, dengan $W_N = e^{-j2\pi/N}$ ¦ The DFT, with $W_N = e^{-j2\pi/N}$ |
| $x[n] = \frac1N\sum X[k]\,W_N^{-kn}$ | IDFT, tepat untuk $N$ berapa pun ¦ The IDFT, exact for any $N$ |
| $f_k = \frac{kf_s}{N}$ | Frekuensi titik ke-$k$ ¦ The frequency of bin $k$ |
| $X[N-k] = \overline{X[k]}$ | Berlaku untuk sinyal real ¦ Holds for real signals |
| $\frac{f_s}{N} = \frac{1}{T_{\text{rec}}}$ | Jarak titik adalah satu dibagi lama rekaman ¦ The bin spacing is one over the recording length |
# Tantangan ¦ Challenges
{ **DFT empat kali.** Tunjukkan bahwa DFT yang diterapkan empat kali mengembalikan $x$, dikalikan $N^2$. Apa saja nilai eigen dari $\frac{1}{\sqrt N}F$? ¦ **The DFT four times.** Show that applying the DFT four times returns $x$, multiplied by $N^2$. What are the eigenvalues of $\frac{1}{\sqrt N}F$?
. **Langkah 1: dua kali.** $(F^2)_{mn} = \sum_kW_N^{k(m+n)}$, yang bernilai $N$ kalau $m + n$ kelipatan $N$ dan 0 kalau tidak. Jadi $F^2x$ adalah $N\,x[-n \bmod N]$: sinyalnya dibalik di waktu. ¦ **Step 1: twice.** $(F^2)_{mn} = \sum_kW_N^{k(m+n)}$, which is $N$ if $m + n$ is a multiple of $N$ and 0 otherwise. So $F^2x$ is $N\,x[-n \bmod N]$: the signal is reversed in time.
. **Langkah 2: empat kali.** Membalik dua kali kembali ke semula, jadi $F^4 = N^2I$. $\blacksquare$ ¦ **Step 2: four times.** Reversing twice restores the original, so $F^4 = N^2I$. $\blacksquare$
. **Langkah 3: nilai eigennya.** Untuk $U = \frac{1}{\sqrt N}F$ berlaku $U^4 = I$, jadi $\lambda^4 = 1$ dan $\lambda$ hanya bisa $1$, $-1$, $j$ atau $-j$. Lonceng Gauss yang dicuplik dengan tepat adalah contoh vektor eigen dengan $\lambda = 1$. ¦ **Step 3: the eigenvalues.** For $U = \frac{1}{\sqrt N}F$ we have $U^4 = I$, so $\lambda^4 = 1$ and $\lambda$ can only be $1$, $-1$, $j$ or $-j$. A suitably sampled Gaussian bell is an example of an eigenvector with $\lambda = 1$.
}
{ **Jumlah sinus kuadrat.** Buktikan $\displaystyle\sum_{k=1}^{N-1}\frac{1}{\sin^2(\pi k/N)} = \frac{N^2-1}{3}$ dengan DFT dari $x[n] = n$. ¦ **A sum of squared sines.** Prove $\displaystyle\sum_{k=1}^{N-1}\frac{1}{\sin^2(\pi k/N)} = \frac{N^2-1}{3}$ using the DFT of $x[n] = n$.
. **Langkah 1: cari DFT-nya.** Untuk $k \ne 0$ tulis $q = W_N^k$. Maka $(1-q)\sum nq^n = \sum_{n=1}^{N-1}q^n - (N-1)q^N = -1 - (N-1) = -N$. Jadi $X[k] = \frac{-N}{1-q}$, dan $\lvert X[k]\rvert^2 = \frac{N^2}{4\sin^2(\pi k/N)}$. ¦ **Step 1: find the DFT.** For $k \ne 0$ write $q = W_N^k$. Then $(1-q)\sum nq^n = \sum_{n=1}^{N-1}q^n - (N-1)q^N = -1 - (N-1) = -N$. So $X[k] = \frac{-N}{1-q}$, and $\lvert X[k]\rvert^2 = \frac{N^2}{4\sin^2(\pi k/N)}$.
. **Langkah 2: Parseval.** Pindahkan suku $k = 0$ ke kanan: $\sum_{k\ne0}\lvert X[k]\rvert^2 = N\sum n^2 - \left(\sum n\right)^2 = \frac{N^2(N-1)(2N-1)}{6} - \frac{N^2(N-1)^2}{4} = \frac{N^2(N^2-1)}{12}$. ¦ **Step 2: Parseval.** Move the term $k = 0$ to the right: $\sum_{k\ne0}\lvert X[k]\rvert^2 = N\sum n^2 - \left(\sum n\right)^2 = \frac{N^2(N-1)(2N-1)}{6} - \frac{N^2(N-1)^2}{4} = \frac{N^2(N^2-1)}{12}$.
. **Langkah 3: samakan.** Kalikan dengan $\frac{4}{N^2}$ dan didapat $\frac{N^2-1}{3}$. $\blacksquare$ Untuk $N \to \infty$ rumus ini memberi $\sum\frac{1}{k^2} = \frac{\pi^2}{6}$. ¦ **Step 3: equate.** Multiply by $\frac{4}{N^2}$ to get $\frac{N^2-1}{3}$. $\blacksquare$ For $N \to \infty$ this formula gives $\sum\frac{1}{k^2} = \frac{\pi^2}{6}$.
}
{ **Nol yang ditambahkan.** Seseorang menambahkan 3000 nol di belakang 1000 sampel, lalu berkata bahwa resolusi frekuensinya menjadi empat kali lebih baik. Benarkah? ¦ **Added zeros.** Someone appends 3000 zeros to 1000 samples, then says the frequency resolution has become four times better. Is that right?
. **Langkah 1: apa yang berubah.** DTFT-nya sama sekali tidak berubah, karena nol tidak menambah suku. Yang berubah hanya tempat ia dicuplik: empat kali lebih rapat. ¦ **Step 1: what changes.** The DTFT does not change at all, because zeros add no terms. Only the places where it is sampled change: four times closer together.
. **Langkah 2: dua nada yang berdekatan.** Dua nada yang berjarak kurang dari $\frac{f_s}{1000}$ menyatu menjadi satu bukit di DTFT. Mencuplik bukit itu lebih rapat tetap memberi satu bukit. ¦ **Step 2: two close tones.** Two tones less than $\frac{f_s}{1000}$ apart merge into a single hill in the DTFT. Sampling that hill more finely still gives a single hill.
. **Artinya.** Resolusi datang dari **lamanya rekaman**. Menambahkan nol tetap berguna untuk menggambar kurva yang halus dan untuk mencari letak puncaknya. ¦ **What it means.** Resolution comes from the **length of the recording**. Adding zeros is still useful for drawing a smooth curve and for locating its peak.
}
? Apa DFT 8 titik dari impuls $\delta[n]$? ¦ What is the 8-point DFT of the impulse $\delta[n]$?
+ Semua titiknya bernilai 1 ¦ All bins equal 1
- Hanya $X[0] = 8$ yang bukan nol ¦ Only $X[0] = 8$ is nonzero
- Hanya $X[0] = 1$ yang bukan nol ¦ Only $X[0] = 1$ is nonzero
- $1, -1, 1, -1, \dots$
^ Hanya suku $n = 0$ yang tersisa, dan $W_8^0 = 1$. Sebuah impuls memuat semua frekuensi sama kuatnya. ¦ Only the term $n = 0$ remains, and $W_8^0 = 1$. An impulse contains every frequency equally strongly.
? Barisan $x[n] = 1$ untuk $n = 0, \dots, 7$. Apa DFT 8 titiknya? ¦ The sequence $x[n] = 1$ for $n = 0, \dots, 7$. What is its 8-point DFT?
+ $X[0] = 8$, dan sisanya 0 ¦ $X[0] = 8$, and the rest 0
- Semua titiknya bernilai 1 ¦ All bins equal 1
- Berbentuk seperti sinc ¦ It is shaped like a sinc
- Semua titiknya bernilai 8 ¦ All bins equal 8
^ DTFT-nya memang berbentuk seperti sinc, tetapi titik-titik DFT jatuh tepat di semua nolnya. ¦ The DTFT is indeed shaped like a sinc, but the DFT bins land exactly on all its zeros.
? Diketahui $f_s = 48$ kHz dan $N = 1024$. Berapa jarak antara dua titik frekuensi? ¦ Given $f_s = 48$ kHz and $N = 1024$. What is the distance between two frequency bins?
+ 46.9 Hz
- 48 Hz
- 21.3 Hz
- 93.8 Hz
^ $\frac{f_s}{N} = \frac{48000}{1024}$ Hz.
? Sebuah sinyal real punya $N = 16$ dan $X[3] = 2 - j$. Berapa $X[13]$? ¦ A real signal has $N = 16$ and $X[3] = 2 - j$. What is $X[13]$?
+ $2 + j$
- $2 - j$
- $-2 + j$
- $0$
^ Untuk sinyal real $X[N-k] = \overline{X[k]}$, dan $16 - 3 = 13$. ¦ For a real signal $X[N-k] = \overline{X[k]}$, and $16 - 3 = 13$.
? Barisan $x$ punya panjang 10, tetapi DTFT-nya hanya dicuplik di 8 titik. Apa yang diberikan IDFT-nya? ¦ A sequence $x$ has length 10, but its DTFT is sampled at only 8 points. What does the IDFT give?
+ $x$ dengan dua sampel terakhir ditambahkan ke dua yang pertama ¦ $x$ with its last two samples added to the first two
- 8 sampel pertama dari $x$ ¦ The first 8 samples of $x$
- $x$ yang lengkap dan benar ¦ The complete, correct $x$
- $x$ yang dirata-ratakan ¦ A smoothed $x$
^ Barisannya terlipat dengan periode 8: $\tilde x[0] = x[0] + x[8]$ dan $\tilde x[1] = x[1] + x[9]$. ¦ The sequence folds with period 8: $\tilde x[0] = x[0] + x[8]$ and $\tilde x[1] = x[1] + x[9]$.
? Berapa perkalian kompleks yang dibutuhkan DFT yang dihitung langsung dengan $N = 1000$? ¦ How many complex multiplications does a directly computed DFT with $N = 1000$ take?
+ $10^6$
- $10^3$
- $10^4$
- $5\times10^5$
^ Ada $N$ keluaran, dan masing-masing butuh $N$ perkalian. ¦ There are $N$ outputs, and each needs $N$ multiplications.
`),

lesson('konvolusi-melingkar', 'fft', 'Konvolusi melingkar ¦ Circular convolution', 'Bab ini menjelaskan apa yang sebenarnya dihitung kalau dua DFT dikalikan, dan cara memakainya untuk filter yang panjang dan sinyal tanpa akhir. ¦ This chapter explains what is really computed when two DFTs are multiplied, and how to use it for long filters and endless signals.', String.raw`
. Gema sebuah katedral bisa ditirukan dengan [konvolusi](#/signals/lessons/konvolusi): rekam bunyi tepukan tangan di sana, lalu konvolusikan lagumu dengan rekaman itu. Tetapi gema yang lamanya 3 detik punya lebih dari seratus ribu sampel, dan setiap sampel keluaran butuh sebanyak itu perkalian. ¦ The echo of a cathedral can be imitated with [convolution](#/signals/lessons/konvolusi): record a hand clap there, then convolve your song with that recording. But an echo of 3 seconds has over a hundred thousand samples, and every output sample needs that many multiplications.
. Di domain frekuensi konvolusi menjadi perkalian, $Y(e^{j\omega}) = X(e^{j\omega})H(e^{j\omega})$. Kalau DFT bisa dihitung dengan cepat, dan itu isi bab berikutnya, kita bisa menghemat banyak. Tetapi apakah $Y[k] = X[k]H[k]$ juga memberi konvolusi? Hampir. ¦ In the frequency domain convolution becomes multiplication, $Y(e^{j\omega}) = X(e^{j\omega})H(e^{j\omega})$. If the DFT can be computed quickly, which is the content of the next chapter, we can save a lot. But does $Y[k] = X[k]H[k]$ give convolution too? Almost.
. DFT menganggap semua sinyal periodik. Bayangkan barisannya ditulis di sekeliling jam dengan $N$ angka. Yang bergeser melewati ujung masuk kembali dari awal. ¦ The DFT regards every signal as periodic. Imagine the sequence written around a clock face with $N$ numbers. What shifts past the end comes back in at the beginning.
: $n \bmod N$ ¦ $n \bmod N$ :: Sisa pembagian $n$ oleh $N$, sebuah bilangan dari 0 sampai $N-1$. ¦ The remainder of $n$ on division by $N$, a number from 0 to $N-1$.
: Konvolusi melingkar $\circledast$ ¦ Circular convolution $\circledast$ :: $(x \circledast h)[n] = \sum_{m=0}^{N-1}x[m]\,h[(n-m) \bmod N]$, konvolusi dengan indeks yang berputar. ¦ $(x \circledast h)[n] = \sum_{m=0}^{N-1}x[m]\,h[(n-m) \bmod N]$, convolution with indices that go round.
# Teorema konvolusi DFT ¦ The DFT convolution theorem
{! DFT dari $x \circledast h$ adalah $X[k]\,H[k]$. ¦ The DFT of $x \circledast h$ is $X[k]\,H[k]$.
. **Asumsi:** kedua barisan panjangnya $N$, ditambah nol kalau perlu, dan DFT-nya $N$ titik. ¦ **Assumptions:** both sequences have length $N$, padded with zeros if needed, and the DFTs have $N$ points.
. **Langkah 1: masukkan definisinya.** ¦ **Step 1: insert the definition.**
= \sum_{n=0}^{N-1}\sum_{m=0}^{N-1}x[m]\,h[(n-m)\bmod N]\,W_N^{kn} = \sum_mx[m]W_N^{km}\sum_nh[(n-m)\bmod N]\,W_N^{k(n-m)}
. **Langkah 2: jumlah yang di dalam.** $W_N^{k\ell}$ hanya bergantung pada $\ell \bmod N$. Kalau $n$ berjalan dari 0 sampai $N-1$, $(n-m) \bmod N$ mengunjungi setiap sisa tepat sekali. Jadi jumlah yang di dalam adalah $H[k]$, untuk setiap $m$. Yang tersisa adalah $X[k]$. $\blacksquare$ ¦ **Step 2: the inner sum.** $W_N^{k\ell}$ depends only on $\ell \bmod N$. As $n$ runs from 0 to $N-1$, $(n-m) \bmod N$ visits each remainder exactly once. So the inner sum is $H[k]$, for every $m$. What remains is $X[k]$. $\blacksquare$
. **Artinya.** Mengalikan DFT selalu memberi konvolusi, tetapi konvolusi yang melingkar. ¦ **What it means.** Multiplying DFTs always gives a convolution, but a circular one.
. **Batas berlakunya:** kedua DFT harus sama panjangnya. ¦ **Where it stops:** the two DFTs must have the same length.
}
. Yang biasanya kita inginkan adalah konvolusi biasa. Teorema berikutnya mengatakan kapan keduanya sama. ¦ What we usually want is ordinary convolution. The next theorem says when the two agree.
{! Konvolusi melingkar $N$ titik adalah konvolusi biasa yang dilipat: $(x\circledast h)[n] = \sum_r(x*h)[n+rN]$. Keduanya sama kalau $N \ge L + P - 1$, dengan $L$ dan $P$ panjang $x$ dan $h$. ¦ An $N$-point circular convolution is the ordinary one folded over: $(x\circledast h)[n] = \sum_r(x*h)[n+rN]$. The two agree if $N \ge L + P - 1$, where $L$ and $P$ are the lengths of $x$ and $h$.
. **Asumsi:** $L$ dan $P$ paling banyak $N$. ¦ **Assumption:** $L$ and $P$ are at most $N$.
. **Langkah 1: cuplikan dari sebuah DTFT.** $X[k]H[k]$ adalah cuplikan DTFT dari $x * h$ di $\omega = \frac{2\pi k}{N}$. Menurut [bab DFT](#/signals/lessons/dft) IDFT-nya adalah $x * h$ yang dilipat dengan periode $N$. ¦ **Step 1: samples of a DTFT.** $X[k]H[k]$ samples the DTFT of $x * h$ at $\omega = \frac{2\pi k}{N}$. By the [chapter on the DFT](#/signals/lessons/dft) its IDFT is $x * h$ folded with period $N$.
. **Langkah 2: hitung panjangnya.** Panjang $x*h$ adalah $L+P-1$, jadi tidak ada yang bertumpuk kalau $N$ sebesar itu. $\blacksquare$ ¦ **Step 2: count the length.** The length of $x*h$ is $L+P-1$, so nothing overlaps if $N$ is that large. $\blacksquare$
. **Artinya.** Tambahkan cukup banyak nol sebelum DFT, dan konvolusi melingkar memberi jawaban yang biasa. ¦ **What it means.** Append enough zeros before the DFT, and circular convolution gives the ordinary answer.
. **Batas berlakunya:** kalau $N$ terlalu kecil, yang rusak hanya $L + P - 1 - N$ sampel **pertama**. Sisanya benar, dan metode overlap-save di bawah memanfaatkan itu. ¦ **Where it stops:** if $N$ is too small, only the **first** $L + P - 1 - N$ samples are wrong. The rest are right, and the overlap-save method below exploits this.
}
{= Hitung $\{1,2,3,4\} \circledast \{1,1,1,0\}$ dengan $N = 4$, dan bandingkan dengan konvolusi biasa. ¦ Compute $\{1,2,3,4\} \circledast \{1,1,1,0\}$ with $N = 4$, and compare with ordinary convolution.
. **Dengan melipat.** Konvolusi biasa memberi $\{1, 3, 6, 9, 7, 4\}$. Lipat dua sampel terakhir ke depan: $\{1+7,\ 3+4,\ 6,\ 9\} = \{8, 7, 6, 9\}$. ¦ **By folding.** Ordinary convolution gives $\{1, 3, 6, 9, 7, 4\}$. Fold the last two samples to the front: $\{1+7,\ 3+4,\ 6,\ 9\} = \{8, 7, 6, 9\}$.
. **Periksa lewat DFT.** $X = \{10, -2+2j, -2, -2-2j\}$ dan $H = \{3, -j, 1, j\}$, jadi $XH = \{30, 2+2j, -2, 2-2j\}$. Sampel pertama adalah rata-ratanya, $\frac{30+4-2}{4} = 8$ ✓. ¦ **Check through the DFT.** $X = \{10, -2+2j, -2, -2-2j\}$ and $H = \{3, -j, 1, j\}$, so $XH = \{30, 2+2j, -2, 2-2j\}$. The first sample is their mean, $\frac{30+4-2}{4} = 8$ ✓.
}
# Sinyal yang tidak ada habisnya ¦ Signals that never end
. Sebuah mikrofon tidak memberi sinyal yang panjangnya tertentu. Suaranya datang terus. Jadi kita memotongnya menjadi blok, mengolah setiap blok dengan DFT, lalu menyambung hasilnya. Ada dua cara menyambung: ¦ A microphone does not deliver a signal of a fixed length. The sound keeps coming. So we cut it into blocks, process each block with the DFT, and then join the results. There are two ways to join them:
* **Overlap-add.** Ambil blok sepanjang $N-P+1$ dan tambahkan nol. Hasil setiap blok punya ekor sepanjang $P-1$ sampel, yang **dijumlahkan** ke awal blok berikutnya. ¦ **Overlap-add.** Take blocks of length $N-P+1$ and append zeros. The result of each block has a tail of $P-1$ samples, which is **added** to the start of the next block.
* **Overlap-save.** Ambil blok sepanjang $N$ yang saling menumpuk $P-1$ sampel. $P-1$ keluaran pertama rusak karena terlipat, jadi **dibuang**. ¦ **Overlap-save.** Take blocks of length $N$ that overlap by $P-1$ samples. The first $P-1$ outputs are spoiled by folding, so they are **discarded**.
. Program di bawah menjalankan kedua cara dan membandingkannya dengan konvolusi langsung. ¦ The program below runs both methods and compares them with direct convolution.
$ tumpang.py
> tumpang
{= Sebuah gema 3 detik pada 48 kHz punya $P = 144\,000$ koefisien. Berapa perkalian kompleks per sampel dengan $N = 2^{20}$? Apa yang menjadi masalahnya? ¦ A 3-second echo at 48 kHz has $P = 144\,000$ coefficients. How many complex multiplications per sample with $N = 2^{20}$? What becomes the problem?
. **Hitungan per blok.** DFT yang cepat, FFT di [bab berikutnya](#/signals/lessons/fft-dit), butuh $\frac N2\log_2N$ perkalian. Setiap blok butuh satu FFT, satu perkalian titik demi titik dan satu FFT balik, karena $H$ cukup dihitung sekali: $2\cdot\frac N2\log_2N + N = N(\log_2N + 1)$. ¦ **Work per block.** The fast DFT, the FFT of the [next chapter](#/signals/lessons/fft-dit), takes $\frac N2\log_2N$ multiplications. Each block needs one FFT, one pointwise product and one inverse FFT, because $H$ is computed only once: $2\cdot\frac N2\log_2N + N = N(\log_2N + 1)$.
. **Per sampel yang berguna.** Setiap blok memberi $N - P + 1$ sampel baru: ¦ **Per useful sample.** Each block yields $N - P + 1$ new samples:
= \frac{N(\log_2N+1)}{N-P+1} = \frac{1\,048\,576\cdot21}{904\,577} = 24.3
. **Bandingkan.** Cara langsung butuh 144 000 perkalian per sampel, jadi ini ribuan kali lebih murah. Masalahnya **tunda**: kita harus menunggu 904 577 sampel, hampir 19 detik. Untuk panggung $h$ dipotong menjadi bagian-bagian. Bagian awalnya memakai blok yang kecil, dan ekornya blok yang besar. ¦ **Compare.** The direct way needs 144 000 multiplications per sample, so this is thousands of times cheaper. The problem is **delay**: we must wait for 904 577 samples, almost 19 seconds. For the stage $h$ is cut into parts. Its beginning uses small blocks, and its tail large ones.
}
# Ringkasan ¦ Summary
| Hasil ¦ Result | Arti ¦ Meaning |
| $X[k]H[k]$ | DFT dari konvolusi **melingkar** ¦ The DFT of the **circular** convolution |
| $N \ge L + P - 1$ | Melingkar sama dengan biasa ¦ Circular equals ordinary |
| Overlap-add ¦ Overlap-add method | Ekor setiap blok dijumlahkan ¦ The tail of each block is added |
| Overlap-save ¦ Overlap-save method | $P-1$ keluaran pertama dibuang ¦ The first $P-1$ outputs are discarded |
| $\frac{N(\log_2N+1)}{N-P+1}$ | Perkalian kompleks per sampel ¦ Complex multiplications per sample |
# Tantangan ¦ Challenges
{ **Kapan cara cepat menang?** Mulai panjang filter berapa cara FFT lebih murah? Hitung untuk $P = 33$ dengan $N$ yang terbaik, dalam perkalian real. ¦ **When does the fast way win?** From what filter length is the FFT way cheaper? Work it out for $P = 33$ with the best $N$, in real multiplications.
. **Langkah 1: cari $N$ terbaik.** $\frac{N(\log_2N+1)}{N-32}$ memberi 10.67 untuk $N = 128$, 10.29 untuk $N = 256$, dan 10.67 untuk $N = 512$. Yang terbaik 256. ¦ **Step 1: find the best $N$.** $\frac{N(\log_2N+1)}{N-32}$ gives 10.67 for $N = 128$, 10.29 for $N = 256$, and 10.67 for $N = 512$. The best is 256.
. **Langkah 2: ubah ke perkalian real.** Satu perkalian kompleks sama dengan 4 perkalian real, jadi 41 per sampel. Tetapi dua blok sinyal real bisa diolah sekaligus, satu sebagai bagian real dan satu sebagai bagian imajiner, jadi sekitar 21. Cara langsung butuh 33, atau 17 kalau $h$ simetris. ¦ **Step 2: convert to real multiplications.** One complex multiplication equals 4 real ones, so 41 per sample. But two blocks of a real signal can be processed at once, one as the real part and one as the imaginary part, so about 21. The direct way needs 33, or 17 if $h$ is symmetric.
. **Artinya.** Titik impasnya ada di sekitar $P = 20$ sampai $50$. Untuk filter yang lebih pendek cara langsung lebih cepat. ¦ **What it means.** The break-even point lies around $P = 20$ to $50$. For shorter filters the direct way is faster.
}
{ **Mengapa Wi-Fi tahan gema.** Di OFDM pemancar mengirim IDFT dari datanya, didahului salinan dari $G$ sampel **terakhirnya**, yang disebut awalan siklik. Buktikan bahwa kanal yang panjangnya paling banyak $G + 1$ hanya mengalikan setiap data dengan satu bilangan. ¦ **Why Wi-Fi withstands echoes.** In OFDM the transmitter sends the IDFT of the data, preceded by a copy of its **last** $G$ samples, called the cyclic prefix. Prove that a channel of length at most $G + 1$ merely multiplies each data symbol by one number.
. **Langkah 1: apa yang diterima.** Penerima membuang $G$ sampel pertama. Untuk $n \ge 0$ setelah awalan itu berlaku $y[n] = \sum_{m=0}^{G}h[m]\,x[n-m]$, dan berkat awalannya $x[-i] = x[N-i]$. Jadi $y = x \circledast h$ dengan tepat. ¦ **Step 1: what is received.** The receiver discards the first $G$ samples. For $n \ge 0$ after that prefix we have $y[n] = \sum_{m=0}^{G}h[m]\,x[n-m]$, and thanks to the prefix $x[-i] = x[N-i]$. So $y = x \circledast h$ exactly.
. **Langkah 2: ambil DFT-nya.** $Y[k] = H[k]X[k]$. $\blacksquare$ ¦ **Step 2: take the DFT.** $Y[k] = H[k]X[k]$. $\blacksquare$
. **Artinya.** Gema yang rumit menjadi satu pembagian untuk setiap nada. Itulah sebabnya Wi-Fi dan 5G memakainya. ¦ **What it means.** A complicated echo becomes one division for each tone. That is why Wi-Fi and 5G use it.
}
{ **Filter yang tidak bisa dibalik.** Diketahui $y = x \circledast h$ dan $h$. Kapan $x$ bisa dipulihkan? Cari contoh $h$ dengan $N = 4$ yang tidak bisa. ¦ **A filter that cannot be undone.** Given $y = x \circledast h$ and $h$. When can $x$ be recovered? Find an example of $h$ with $N = 4$ for which it cannot.
. **Langkah 1: syaratnya.** $X[k] = \frac{Y[k]}{H[k]}$, jadi haruslah $H[k] \ne 0$ untuk semua $k$. ¦ **Step 1: the condition.** $X[k] = \frac{Y[k]}{H[k]}$, so we need $H[k] \ne 0$ for all $k$.
. **Langkah 2: contohnya.** Untuk $h = \{1, 1, 0, 0\}$ berlaku $H[2] = 1 - 1 = 0$. Komponen $\{1,-1,1,-1\}$ hilang tanpa jejak. Dengan $N = 5$ filter yang sama bisa dibalik, karena $-1$ bukan akar kelima dari 1. ¦ **Step 2: the example.** For $h = \{1, 1, 0, 0\}$ we have $H[2] = 1 - 1 = 0$. The component $\{1,-1,1,-1\}$ vanishes without a trace. With $N = 5$ the same filter can be undone, because $-1$ is not a fifth root of 1.
}
? Barisan $x$ punya panjang 100 dan $h$ punya panjang 20. Berapa $N$ terkecil supaya konvolusi melingkar sama dengan konvolusi biasa? ¦ A sequence $x$ has length 100 and $h$ has length 20. What is the smallest $N$ for which circular convolution equals ordinary convolution?
+ 119
- 120
- 100
- 128
^ $L + P - 1 = 119$. Di praktik orang memakai 128, pangkat dua berikutnya. ¦ $L + P - 1 = 119$. In practice people use 128, the next power of two.
? Berapa $\{1, 0, 0, 0\} \circledast \{5, 6, 7, 8\}$? ¦ What is $\{1, 0, 0, 0\} \circledast \{5, 6, 7, 8\}$?
+ $\{5, 6, 7, 8\}$
- $\{26, 0, 0, 0\}$
- $\{8, 5, 6, 7\}$
- $\{5, 0, 0, 0\}$
^ Impuls $\delta$ tidak mengubah apa pun, juga di konvolusi melingkar. ¦ The impulse $\delta$ changes nothing, in circular convolution as well.
? Berapa $\{0, 1, 0, 0\} \circledast \{5, 6, 7, 8\}$? ¦ What is $\{0, 1, 0, 0\} \circledast \{5, 6, 7, 8\}$?
+ $\{8, 5, 6, 7\}$
- $\{0, 5, 6, 7\}$
- $\{6, 7, 8, 5\}$
- $\{0, 6, 0, 0\}$
^ Ini penundaan melingkar satu sampel: yang keluar di ujung masuk lagi dari depan. ¦ This is a circular delay of one sample: what leaves at the end comes back in at the front.
? Metode overlap-save dipakai dengan $N = 1024$ dan $P = 101$. Berapa sampel baru yang didapat per blok? ¦ The overlap-save method is used with $N = 1024$ and $P = 101$. How many new samples does each block give?
+ 924
- 1024
- 923
- 823
^ $N - P + 1 = 1024 - 101 + 1$.
? Mengapa $P-1$ keluaran pertama dibuang di metode overlap-save? ¦ Why are the first $P-1$ outputs discarded in the overlap-save method?
+ Isinya tercampur dengan ujung blok yang terlipat ¦ They are mixed with the folded end of the block
- Filternya belum stabil ¦ The filter has not settled yet
- Untuk mengurangi derau ¦ To reduce the noise
- FFT tidak teliti di ujung ¦ The FFT is inaccurate at the ends
^ Konvolusi melingkar melipat ekor hasilnya ke $P-1$ sampel yang pertama. ¦ Circular convolution folds the tail of the result onto the first $P-1$ samples.
? Awalan siklik OFDM harus lebih panjang dari apa? ¦ What must the OFDM cyclic prefix be longer than?
+ Gema terpanjang di kanalnya ¦ The longest echo in the channel
- Ukuran FFT-nya ¦ The size of the FFT
- Periode gelombang pembawanya ¦ The period of the carrier wave
- Banyaknya nada ¦ The number of tones
^ Kalau tidak, simbol yang sebelumnya bocor ke simbol yang sekarang. ¦ Otherwise the previous symbol leaks into the present one.
`),

lesson('fft-dit', 'fft', 'FFT radix-2 ¦ The radix-2 FFT', 'Bab ini menjelaskan FFT, cara menghitung DFT yang mengubah satu juta perkalian menjadi lima ribu, tanpa perkiraan apa pun. ¦ This chapter explains the FFT, a way of computing the DFT that turns a million multiplications into five thousand, with no approximation at all.', String.raw`
. [DFT](#/signals/lessons/dft) yang dihitung langsung butuh $N^2$ perkalian. Untuk satu detik audio, dengan $N$ sekitar 44 100, itu dua miliar. Ponselmu melakukan hal seperti ini ratusan kali per detik, jadi pasti ada cara lain. ¦ A [DFT](#/signals/lessons/dft) computed directly takes $N^2$ multiplications. For one second of audio, with $N$ about 44 100, that is two billion. Your phone does this sort of thing hundreds of times per second, so there must be another way.
. Cara itu berangkat dari sebuah pengamatan. Di antara $N^2$ hasil kali tadi banyak yang sama, karena $W_N^{kn}$ hanya punya $N$ nilai yang berbeda. Kalau kita mengelompokkan sampelnya dengan pintar, hasil yang sama cukup dihitung sekali. ¦ That way starts from an observation. Among those $N^2$ products many are the same, because $W_N^{kn}$ has only $N$ different values. If we group the samples cleverly, equal results need computing only once.
: FFT ¦ FFT :: Fast Fourier transform, keluarga algoritma yang menghitung DFT dengan sekitar $N\log_2N$ langkah. Hasilnya **sama persis** dengan DFT. ¦ Fast Fourier transform, a family of algorithms that compute the DFT in about $N\log_2N$ steps. The result is **exactly the same** as the DFT.
. James Cooley dan John Tukey menerbitkannya pada 1965. Belakangan ternyata Carl Friedrich Gauss sudah menulisnya sekitar 1805, untuk menghitung orbit asteroid. ¦ James Cooley and John Tukey published it in 1965. Later it turned out that Carl Friedrich Gauss had already written it down around 1805, to compute the orbits of asteroids.
# Genap dan ganjil ¦ Even and odd
. Gagasannya membagi masalah yang besar menjadi dua yang kecil: satu untuk sampel bernomor genap, dan satu untuk sampel bernomor ganjil. ¦ The idea is to split a large problem into two small ones: one for the even-numbered samples, and one for the odd-numbered samples.
{! Untuk $N$ genap, dengan $G$ dan $H$ DFT $\frac N2$ titik dari sampel bernomor genap dan ganjil: $X[k] = G[k] + W_N^kH[k]$ dan $X[k+\frac N2] = G[k] - W_N^kH[k]$ untuk $0 \le k < \frac N2$. ¦ For even $N$, with $G$ and $H$ the $\frac N2$-point DFTs of the even- and odd-numbered samples: $X[k] = G[k] + W_N^kH[k]$ and $X[k+\frac N2] = G[k] - W_N^kH[k]$ for $0 \le k < \frac N2$.
. **Asumsi:** hanya bahwa $N$ genap. ¦ **Assumption:** only that $N$ is even.
. **Langkah 1: pisahkan jumlahnya.** Tulis $n = 2r$ untuk yang genap dan $n = 2r+1$ untuk yang ganjil: ¦ **Step 1: split the sum.** Write $n = 2r$ for the even ones and $n = 2r+1$ for the odd ones:
= X[k] = \sum_{r=0}^{N/2-1}x[2r]\,W_N^{2rk} + \sum_{r=0}^{N/2-1}x[2r+1]\,W_N^{(2r+1)k}
. **Langkah 2: kenali dua DFT yang kecil.** $W_N^2 = e^{-j4\pi/N} = W_{N/2}$, jadi keduanya DFT dengan $\frac N2$ titik. Dari yang kedua keluar satu faktor $W_N^k$. ¦ **Step 2: recognise two small DFTs.** $W_N^2 = e^{-j4\pi/N} = W_{N/2}$, so both are DFTs with $\frac N2$ points. A factor $W_N^k$ comes out of the second.
. **Langkah 3: separuh keluaran yang lain.** $G$ dan $H$ punya periode $\frac N2$, dan $W_N^{k+N/2} = W_N^k\cdot e^{-j\pi} = -W_N^k$. Jadi untuk $k + \frac N2$ hanya tandanya yang berubah. $\blacksquare$ ¦ **Step 3: the other half of the outputs.** $G$ and $H$ have period $\frac N2$, and $W_N^{k+N/2} = W_N^k\cdot e^{-j\pi} = -W_N^k$. So for $k + \frac N2$ only the sign changes. $\blacksquare$
. **Artinya.** Satu perkalian $W_N^kH[k]$ melayani **dua** keluaran. ¦ **What it means.** One multiplication $W_N^kH[k]$ serves **two** outputs.
. **Batas berlakunya:** kalau $\frac N2$ ganjil kita tidak bisa membagi lagi. Karena itu orang suka memilih $N$ pangkat dua. ¦ **Where it stops:** if $\frac N2$ is odd we cannot split again. That is why people like to choose $N$ as a power of two.
}
: Kupu-kupu ¦ Butterfly :: Operasi dasar FFT, $(a, b) \to (a + Wb,\ a - Wb)$, dinamakan menurut bentuk gambarnya. ¦ The basic operation of the FFT, $(a, b) \to (a + Wb,\ a - Wb)$, named after the shape of its drawing.
. Kedua DFT yang kecil bisa dipecah lagi dengan cara yang sama, sampai tersisa DFT satu titik, yang tidak perlu dihitung. FFT seperti ini disebut **radix-2**, karena setiap kali dibagi dua, dan **decimation in time** (DIT), karena yang dibagi adalah waktunya. ¦ The two small DFTs can be split again in the same way, until only one-point DFTs remain, which need no computation. Such an FFT is called **radix-2**, because it divides by two each time, and **decimation in time** (DIT), because it is time that is divided.
{! Kalau $N = 2^\nu$, FFT butuh $\frac N2\log_2N$ perkalian dan $N\log_2N$ penjumlahan kompleks. ¦ If $N = 2^\nu$, the FFT takes $\frac N2\log_2N$ complex multiplications and $N\log_2N$ complex additions.
. **Asumsi:** setiap kupu-kupu dihitung satu perkalian, termasuk yang $W = 1$. ¦ **Assumption:** each butterfly counts as one multiplication, including those with $W = 1$.
. **Langkah 1: rekursinya.** Misalkan $T(N)$ banyaknya perkalian. Dua DFT setengah ukuran ditambah $\frac N2$ kupu-kupu memberi $T(N) = 2T(\frac N2) + \frac N2$, dengan $T(1) = 0$. ¦ **Step 1: the recursion.** Let $T(N)$ be the number of multiplications. Two half-size DFTs plus $\frac N2$ butterflies give $T(N) = 2T(\frac N2) + \frac N2$, with $T(1) = 0$.
. **Langkah 2: selesaikan.** Bagi dengan $N$: $\frac{T(N)}{N} = \frac{T(N/2)}{N/2} + \frac12$. Setiap pembagian dua menambah $\tfrac12$, dan ada $\log_2N$ pembagian. Jadi $T(N) = \frac N2\log_2N$. Setiap kupu-kupu punya dua penjumlahan. $\blacksquare$ ¦ **Step 2: solve it.** Divide by $N$: $\frac{T(N)}{N} = \frac{T(N/2)}{N/2} + \frac12$. Every halving adds $\tfrac12$, and there are $\log_2N$ halvings. So $T(N) = \frac N2\log_2N$. Each butterfly has two additions. $\blacksquare$
. **Artinya.** Menggandakan $N$ hanya sedikit lebih dari menggandakan pekerjaannya. ¦ **What it means.** Doubling $N$ only slightly more than doubles the work.
. **Batas berlakunya:** ini banyaknya operasi, bukan waktu. Untuk $N$ yang besar yang lambat adalah memorinya, karena tahap-tahap yang akhir melompat jauh dan keluar dari [cache](#/chips/lessons/ak-cache). ¦ **Where it stops:** this counts operations, not time. For large $N$ memory is the slow part, because the last stages jump far and fall out of the [cache](#/chips/lessons/ak-cache).
}
| $N$ | $N^2$ | $\frac N2\log_2N$ | Rasio ¦ Ratio |
| 64 | 4 096 | 192 | 21 |
| 1 024 | 1 048 576 | 5 120 | 205 |
| 65 536 | $4.3\times10^9$ | 524 288 | 8 192 |
@ kupu-kupu Sebuah FFT 8 titik: tiga tahap, masing-masing dengan empat kupu-kupu. Masukannya diacak dan keluarannya urut. Bilangan di garisnya adalah pangkat dari $W_8$. ¦ An 8-point FFT: three stages, each with four butterflies. The input is shuffled and the output is in order. The numbers on the lines are powers of $W_8$.
# Urutan yang dibalik bitnya ¦ Bit-reversed order
. Di gambar masukannya tidak urut: $0, 4, 2, 6, 1, 5, 3, 7$. Itu akibat pemisahan genap dan ganjil yang diulang. Ternyata urutannya punya pola yang sederhana. ¦ In the drawing the input is not in order: $0, 4, 2, 6, 1, 5, 3, 7$. That results from the repeated splitting into even and odd. The order turns out to have a simple pattern.
{! Setelah semua pemisahan genap dan ganjil, sampel $n$ berada di posisi yang bit-bitnya adalah bit $n$ dibaca terbalik. ¦ After all the splits into even and odd, sample $n$ sits at the position whose bits are the bits of $n$ read backwards.
. **Asumsi:** $N = 2^\nu$, dan bagian genap selalu ditaruh di atas. Nomornya ditulis dalam bilangan biner dengan $\nu$ bit. ¦ **Assumptions:** $N = 2^\nu$, and the even part is always placed on top. The numbers are written in binary with $\nu$ bits.
. **Langkah 1: pemisahan pertama.** Ia melihat bit **terakhir** $n$: 0 masuk ke paruh atas, dan 1 ke paruh bawah. Jadi bit terakhir $n$ menjadi bit **pertama** posisinya. ¦ **Step 1: the first split.** It looks at the **last** bit of $n$: 0 goes to the upper half, and 1 to the lower. So the last bit of $n$ becomes the **first** bit of its position.
. **Langkah 2: ulangi.** Di dalam setiap paruh nomor barunya adalah $n$ tanpa bit terakhirnya. Jadi bit kedua dari belakang menjadi bit kedua dari depan, dan seterusnya. $\blacksquare$ ¦ **Step 2: repeat.** Inside each half the new number is $n$ without its last bit. So the second bit from the end becomes the second bit from the front, and so on. $\blacksquare$
. **Artinya.** Untuk $N = 8$ sampel $1 = 001$ pindah ke posisi $100 = 4$, dan sampel 4 pindah ke posisi 1. ¦ **What it means.** For $N = 8$ sample $1 = 001$ moves to position $100 = 4$, and sample 4 moves to position 1.
. **Batas berlakunya:** membalik dua kali mengembalikan urutannya, jadi pengacakan ini hanya menukar pasangan dan bisa dilakukan di tempat. Seluruh FFT tidak butuh memori tambahan. Untuk $N$ yang bukan pangkat dua polanya lebih rumit. ¦ **Where it stops:** reversing twice restores the order, so this shuffle only swaps pairs and can be done in place. The whole FFT needs no extra memory. For $N$ that is not a power of two the pattern is more complicated.
}
. Program berikut adalah FFT yang lengkap dalam dua puluhan baris. Hasilnya dibandingkan dengan DFT langsung, dan banyaknya perkalian dihitung. ¦ The following program is a complete FFT in some twenty lines. Its result is compared with the direct DFT, and its multiplications are counted.
$ fft.py
> fft
{= Hitung FFT dari $\{1,2,3,4\}$ tahap demi tahap. ¦ Compute the FFT of $\{1,2,3,4\}$ stage by stage.
. **Urutan masukannya.** Dengan bit terbalik urutannya menjadi $\{1, 3, 2, 4\}$. ¦ **The input order.** With reversed bits the order becomes $\{1, 3, 2, 4\}$.
. **Tahap 1, dengan $W = 1$.** Pasangan pertama memberi $(1+3,\ 1-3) = (4, -2)$ dan yang kedua $(2+4,\ 2-4) = (6, -2)$. ¦ **Stage 1, with $W = 1$.** The first pair gives $(1+3,\ 1-3) = (4, -2)$ and the second $(2+4,\ 2-4) = (6, -2)$.
. **Tahap 2, dengan $W_4^0 = 1$ dan $W_4^1 = -j$.** $X[0]$ dan $X[2]$ adalah $4 \pm 6$, yaitu $10$ dan $-2$. $X[1]$ dan $X[3]$ adalah $-2 \pm (-j)(-2) = -2 \pm 2j$. ¦ **Stage 2, with $W_4^0 = 1$ and $W_4^1 = -j$.** $X[0]$ and $X[2]$ are $4 \pm 6$, that is, $10$ and $-2$. $X[1]$ and $X[3]$ are $-2 \pm (-j)(-2) = -2 \pm 2j$.
. **Periksa.** Ini sama dengan keluaran programnya dan dengan hitungan langsung di bab DFT ✓. Tidak ada satu pun perkalian yang sungguhan, karena mengalikan dengan $-j$ hanya menukar bagian real dan imajiner. ¦ **Check.** This agrees with the output of the program and with the direct calculation in the chapter on the DFT ✓. Not one true multiplication was needed, because multiplying by $-j$ only swaps the real and imaginary parts.
}
{= Sebuah radar mengumpulkan 4096 sampel setiap 1 ms dan harus menghitung spektrumnya sebelum blok berikutnya datang. Berapa kupu-kupu per detik, dan berapa yang harus bekerja serentak di FPGA 200 MHz? ¦ A radar collects 4096 samples every 1 ms and must compute their spectrum before the next block arrives. How many butterflies per second, and how many must work in parallel on a 200 MHz FPGA?
. **Banyaknya kupu-kupu.** $\frac{4096}{2}\cdot12 = 24\,576$ per blok, jadi 24.6 juta per detik. ¦ **The number of butterflies.** $\frac{4096}{2}\cdot12 = 24\,576$ per block, so 24.6 million per second.
. **Di FPGA.** Satu rangkaian kupu-kupu yang selesai setiap clock sudah memberi 200 juta per detik. Jadi satu cukup, dengan sisa 8 kali. ¦ **On the FPGA.** One butterfly circuit that finishes every clock already gives 200 million per second. So one is enough, with a factor of 8 to spare.
. **Tanpa FFT.** DFT langsung butuh $1.7\times10^{10}$ perkalian per detik, yaitu 84 pengali kompleks yang bekerja tanpa henti. ¦ **Without the FFT.** A direct DFT needs $1.7\times10^{10}$ multiplications per second, which is 84 complex multipliers working non-stop.
}
# Ringkasan ¦ Summary
| Hasil ¦ Result | Arti ¦ Meaning |
| $X[k] = G[k] + W_N^kH[k]$ | Gabungan DFT genap dan ganjil ¦ Combining the even and odd DFTs |
| $X[k+\tfrac N2] = G[k] - W_N^kH[k]$ | Keluaran kedua dari kupu-kupu yang sama ¦ The second output of the same butterfly |
| $\log_2N$ tahap ¦ $\log_2N$ stages | Masing-masing $\frac N2$ kupu-kupu ¦ Each with $\frac N2$ butterflies |
| $\frac N2\log_2N$ | Banyaknya perkalian kompleks ¦ The number of complex multiplications |
| Urutan bit terbalik ¦ Bit-reversed order | Letak masukan di FFT decimation in time ¦ The input order of a decimation-in-time FFT |
# Tantangan ¦ Challenges
{ **Perkalian yang sungguh perlu.** Berapa perkalian yang benar-benar dibutuhkan FFT 8 titik kalau $\pm1$ dan $\pm j$ dianggap gratis? Cari rumus untuk $N = 2^\nu$. ¦ **Multiplications truly needed.** How many multiplications does an 8-point FFT really need if $\pm1$ and $\pm j$ count as free? Find a formula for $N = 2^\nu$.
. **Langkah 1: hitung yang gratis.** Tahap dengan setengah ukuran $m$ punya $\frac{N}{2m}$ kelompok, dan setiap kelompok memakai $W_{2m}^0, \dots, W_{2m}^{m-1}$ sekali. $W^0 = 1$ muncul sekali per kelompok, jadi totalnya $\sum\frac{N}{2m} = N - 1$. $W = -j$ muncul sekali per kelompok kalau $m \ge 2$, jadi totalnya $\frac N2 - 1$. ¦ **Step 1: count the free ones.** The stage with half-size $m$ has $\frac{N}{2m}$ groups, and each group uses $W_{2m}^0, \dots, W_{2m}^{m-1}$ once. $W^0 = 1$ occurs once per group, so in total $\sum\frac{N}{2m} = N - 1$. $W = -j$ occurs once per group if $m \ge 2$, so in total $\frac N2 - 1$.
. **Langkah 2: kurangkan.** ¦ **Step 2: subtract.**
= \frac N2\log_2N - \frac{3N}{2} + 2
. **Untuk $N = 8$.** $12 - 12 + 2 = 2$, yaitu $W_8^1$ dan $W_8^3$. Keduanya $\frac{\pm1-j}{\sqrt2}$, jadi masing-masing hanya butuh dua perkalian real. ¦ **For $N = 8$.** $12 - 12 + 2 = 2$, namely $W_8^1$ and $W_8^3$. Both are $\frac{\pm1-j}{\sqrt2}$, so each needs only two real multiplications.
}
{ **Bilangan dengan sejuta angka.** Kalikan dua bilangan bulat yang masing-masing punya sejuta angka. Mengapa FFT menolong, dan apa yang harus dijaga? ¦ **Numbers with a million digits.** Multiply two integers with a million digits each. Why does the FFT help, and what must be watched?
. **Langkah 1: perkalian adalah konvolusi.** Angka-angkanya adalah koefisien polinom dalam 10, dan mengalikan polinom sama dengan mengonvolusikan koefisiennya. Tambahkan nol sampai $N = 2^{21}$, kalikan DFT-nya, balik, lalu selesaikan simpanannya. Pekerjaannya sebanding dengan $N\log N$, dibanding $10^{12}$ perkalian angka. ¦ **Step 1: multiplication is convolution.** The digits are the coefficients of a polynomial in 10, and multiplying polynomials is the same as convolving their coefficients. Append zeros up to $N = 2^{21}$, multiply the DFTs, invert, then resolve the carries. The work is proportional to $N\log N$, against $10^{12}$ digit products.
. **Langkah 2: pembulatan.** Hasil yang benar berupa bilangan bulat sampai $81\times10^6$, jadi galatnya harus di bawah $\tfrac12$. Presisi ganda, dengan 16 angka, masih cukup di sini. Untuk ukuran yang lebih besar orang memakai akar satuan di antara bilangan bulat modulo prima, yang tidak punya galat sama sekali. ¦ **Step 2: rounding.** The correct results are whole numbers up to $81\times10^6$, so the error must stay below $\tfrac12$. Double precision, with 16 digits, is still enough here. For larger sizes people use roots of unity among the integers modulo a prime, which have no error at all.
}
{ **Hanya delapan keluaran.** Dari $N = 1024$ kamu hanya butuh $X[0]$ sampai $X[7]$. Bisakah FFT-nya dipangkas, dan berapa biayanya? ¦ **Only eight outputs.** Out of $N = 1024$ you need only $X[0]$ to $X[7]$. Can the FFT be pruned, and at what cost?
. **Langkah 1: mundur dari akhir.** 8 keluaran di tahap terakhir butuh 8 kupu-kupu. Mereka memakai $G[0..7]$ dan $H[0..7]$, jadi 16 kupu-kupu di tahap sebelumnya. Begitu seterusnya berlipat dua, sampai tahapnya penuh dengan 512. ¦ **Step 1: work back from the end.** 8 outputs of the last stage need 8 butterflies. They use $G[0..7]$ and $H[0..7]$, so 16 butterflies in the stage before. It keeps doubling like this, until a stage is full with 512.
. **Langkah 2: jumlahkan.** $8 + 16 + 32 + 64 + 128 + 256 + 512 = 1016$, lalu tiga tahap yang penuh, $3\cdot512 = 1536$. Totalnya 2552, sekitar separuh dari 5120. Cara langsung butuh $8\cdot1024 = 8192$. ¦ **Step 2: add up.** $8 + 16 + 32 + 64 + 128 + 256 + 512 = 1016$, then three full stages, $3\cdot512 = 1536$. In total 2552, about half of 5120. The direct way needs $8\cdot1024 = 8192$.
. **Artinya.** Memangkas menghemat separuh, jauh dari 128 kali yang mungkin kamu harapkan. ¦ **What it means.** Pruning saves half, nowhere near the factor of 128 you might have hoped for.
}
? Berapa perkalian kupu-kupu yang dibutuhkan FFT dengan $N = 256$? ¦ How many butterfly multiplications does an FFT with $N = 256$ take?
+ 1024
- 2048
- 65536
- 256
^ $\frac N2\log_2N = 128\times8$.
? Di urutan bit terbalik 16 titik, di posisi berapa sampel 3 berada? ¦ In 16-point bit-reversed order, at which position is sample 3?
+ 12
- 6
- 13
- 3
^ $3 = 0011$, dan dibaca terbalik menjadi $1100 = 12$. ¦ $3 = 0011$, and read backwards it becomes $1100 = 12$.
? Bagaimana hasil FFT dibandingkan dengan hasil DFT langsung? ¦ How does the result of an FFT compare with that of a direct DFT?
+ Sama persis, kecuali galat pembulatan ¦ Exactly the same, apart from rounding errors
- Perkiraan yang baik saja ¦ Only a good approximation
- Hanya benar untuk sinyal periodik ¦ Correct only for periodic signals
- Selalu lebih halus ¦ Always smoother
^ FFT adalah cara menghitung, bukan transformasi yang lain. ¦ The FFT is a way of computing, not a different transform.
? $N$ digandakan. Kira-kira menjadi berapa kali waktu hitung FFT? ¦ $N$ is doubled. By roughly what factor does the FFT time grow?
+ Sedikit lebih dari 2 kali ¦ A little over 2 times
- Tepat 4 kali ¦ Exactly 4 times
- Tepat 2 kali ¦ Exactly 2 times
- Hampir tidak bertambah ¦ It hardly grows
^ $\frac{2N\log_2(2N)}{N\log_2N} = 2\left(1 + \frac{1}{\log_2N}\right)$.
? Bilangan mana yang sama dengan $W_8^5$? ¦ Which number equals $W_8^5$?
+ $-W_8^1$
- $W_8^1$
- $W_8^3$
- $-j$
^ $W_8^5 = W_8^4\,W_8^1$, dan $W_8^4 = -1$. ¦ $W_8^5 = W_8^4\,W_8^1$, and $W_8^4 = -1$.
? Apa arti keluaran atas kupu-kupu terakhir untuk $k = 0$? ¦ What is the upper output of the last butterfly for $k = 0$?
+ Jumlah semua sampelnya ¦ The sum of all samples
- Sampel pertama, $x[0]$ ¦ The first sample, $x[0]$
- Rata-rata sampelnya ¦ The mean of the samples
- Selisih yang genap dan yang ganjil ¦ The difference of the evens and the odds
^ $X[0] = G[0] + H[0]$. Selisihnya, $G[0] - H[0]$, adalah $X[N/2]$. ¦ $X[0] = G[0] + H[0]$. The difference, $G[0] - H[0]$, is $X[N/2]$.
`),

lesson('fft-dif', 'fft', 'Bentuk lain FFT dan IFFT ¦ Other FFTs and the inverse', 'Bab ini menjelaskan FFT yang membagi frekuensinya, cara menghitung kebaliknya, dan apa yang dilakukan kalau N bukan pangkat dua. ¦ This chapter explains the FFT that divides the frequencies, how to compute the inverse, and what to do when N is not a power of two.', String.raw`
. Di [bab sebelumnya](#/signals/lessons/fft-dit) kita membagi **waktu** menjadi sampel genap dan ganjil. Kita juga bisa membagi **frekuensinya**. Itu memberi algoritma kedua dengan biaya yang sama, tetapi urutan kerjanya terbalik. Untuk konvolusi cepat pasangan kedua algoritma ini ternyata lebih baik daripada salah satunya saja. ¦ In the [previous chapter](#/signals/lessons/fft-dit) we divided **time** into even and odd samples. We can also divide the **frequencies**. That gives a second algorithm with the same cost, but with the work in reverse order. For fast convolution the pair of algorithms turns out to be better than either one alone.
# Membagi frekuensi ¦ Decimation in frequency
: Decimation in frequency (DIF) ¦ Decimation in frequency (DIF) :: FFT yang membagi **keluaran** menjadi $X[k]$ bernomor genap dan ganjil, sedangkan masukannya dibagi menjadi paruh pertama dan paruh kedua. ¦ An FFT that divides the **output** into even- and odd-numbered $X[k]$, while the input is divided into its first and second halves.
{! Untuk $N$ genap, $X[2r]$ adalah DFT $\frac N2$ titik dari $x[n] + x[n+\frac N2]$, dan $X[2r+1]$ dari $\left(x[n] - x[n+\frac N2]\right)W_N^n$. ¦ For even $N$, $X[2r]$ is the $\frac N2$-point DFT of $x[n] + x[n+\frac N2]$, and $X[2r+1]$ that of $\left(x[n] - x[n+\frac N2]\right)W_N^n$.
. **Asumsi:** hanya bahwa $N$ genap. ¦ **Assumption:** only that $N$ is even.
. **Langkah 1: bagi jumlahnya di tengah.** Suku $n + \frac N2$ membawa faktor tambahan $W_N^{kN/2} = (-1)^k$: ¦ **Step 1: split the sum in the middle.** The term $n + \frac N2$ carries an extra factor $W_N^{kN/2} = (-1)^k$:
= X[k] = \sum_{n=0}^{N/2-1}\left(x[n] + (-1)^kx[n+\tfrac N2]\right)W_N^{kn}
. **Langkah 2: pisahkan $k$.** Untuk $k = 2r$ berlaku $W_N^{2rn} = W_{N/2}^{rn}$, dan tandanya plus. Untuk $k = 2r+1$ berlaku $W_N^{(2r+1)n} = W_N^nW_{N/2}^{rn}$, dan tandanya minus. $\blacksquare$ ¦ **Step 2: separate $k$.** For $k = 2r$ we have $W_N^{2rn} = W_{N/2}^{rn}$, and the sign is plus. For $k = 2r+1$ we have $W_N^{(2r+1)n} = W_N^nW_{N/2}^{rn}$, and the sign is minus. $\blacksquare$
. **Artinya.** Kupu-kupunya sekarang $(a, b) \to (a+b,\ (a-b)W)$: kita mengalikan **setelah** mengurangkan. Masukannya urut, dan **keluarannya** yang bit-bitnya terbalik. ¦ **What it means.** The butterfly is now $(a, b) \to (a+b,\ (a-b)W)$: we multiply **after** subtracting. The input is in order, and it is the **output** that is bit-reversed.
. **Batas berlakunya:** biayanya sama dengan DIT, jadi untuk satu DFT saja tidak ada keuntungannya. ¦ **Where it stops:** the cost equals that of DIT, so for a single DFT there is no gain.
}
. Keuntungannya muncul di [konvolusi cepat](#/signals/lessons/konvolusi-melingkar). Pakai DIF untuk arah maju dan DIT untuk arah balik. Keluaran DIF dan masukan DIT sama-sama dalam urutan bit terbalik, dan perkalian titik demi titik di antaranya tidak peduli urutan. Jadi pengacakan bit tidak perlu sama sekali. ¦ The gain appears in [fast convolution](#/signals/lessons/konvolusi-melingkar). Use DIF for the forward direction and DIT for the inverse. The output of DIF and the input of DIT are both in bit-reversed order, and the pointwise multiplication between them does not care about order. So no bit reversal is needed at all.
{= Tunjukkan dengan matriks bahwa DIF adalah DIT yang dibalik. ¦ Show with matrices that DIF is DIT turned around.
. **DIT sebagai hasil kali.** DIT menghitung $F = B_\nu\cdots B_2B_1P$. Pengacakan $P$ dikerjakan lebih dulu, lalu tahap $B_1$, $B_2$, dan seterusnya. ¦ **DIT as a product.** DIT computes $F = B_\nu\cdots B_2B_1P$. The shuffle $P$ is done first, then stages $B_1$, $B_2$ and so on.
. **Ambil transposnya.** $F$ simetris, karena $W^{kn} = W^{nk}$, jadi ¦ **Take the transpose.** $F$ is symmetric, because $W^{kn} = W^{nk}$, so
= F = F^T = P^TB_1^TB_2^T\cdots B_\nu^T
. **Baca hasilnya.** Tahapnya berjalan terbalik, dan pengacakannya di akhir. Itu DIF. Kupu-kupunya juga ditranspos, $\begin{pmatrix}1 & W\\1 & -W\end{pmatrix}^T = \begin{pmatrix}1 & 1\\W & -W\end{pmatrix}$, yang tepat memberi $(a+b,\ (a-b)W)$ ✓. Ini [transposisi](#/signals/lessons/struktur-filter) dari bab struktur filter. ¦ **Read the result.** The stages run backwards, and the shuffle is at the end. That is DIF. The butterfly is transposed too, $\begin{pmatrix}1 & W\\1 & -W\end{pmatrix}^T = \begin{pmatrix}1 & 1\\W & -W\end{pmatrix}$, which gives exactly $(a+b,\ (a-b)W)$ ✓. This is the [transposition](#/signals/lessons/struktur-filter) of the chapter on filter structures.
}
# IFFT dari FFT ¦ The inverse from the forward
. Rumus IDFT hanya berbeda pada tanda pangkatnya dan faktor $\frac1N$. Kita tidak perlu menulis program kedua. ¦ The formula of the IDFT differs only in the sign of the exponent and the factor $\frac1N$. We need not write a second program.
{! $\mathrm{IDFT}\{X\} = \frac1N\overline{\mathrm{DFT}\{\overline X\}}$. Jadi satu program cukup untuk dua arah. ¦ $\mathrm{IDFT}\{X\} = \frac1N\overline{\mathrm{DFT}\{\overline X\}}$. So one program serves both directions.
. **Asumsi:** tidak ada. ¦ **Assumptions:** none.
. **Bukti.** Konjugat dari sebuah jumlah adalah jumlah dari konjugatnya, dan $\overline{W_N} = W_N^{-1}$: ¦ **Proof.** The conjugate of a sum is the sum of the conjugates, and $\overline{W_N} = W_N^{-1}$:
= \overline{\sum_k\overline{X[k]}\,W_N^{kn}} = \sum_kX[k]\,W_N^{-kn} = N\,x[n] \qquad\blacksquare
. **Artinya.** Konjugasikan masukannya, jalankan FFT, konjugasikan keluarannya, lalu bagi dengan $N$. ¦ **What it means.** Conjugate the input, run the FFT, conjugate the output, then divide by $N$.
. **Batas berlakunya:** kalau program FFT-nya menerima bagian real dan imajiner sebagai dua larik yang terpisah, konjugat pun tidak perlu. Cukup tukar kedua larik itu di masukan dan di keluaran, seperti di tantangan pertama. ¦ **Where it stops:** if the FFT program takes the real and imaginary parts as two separate arrays, not even the conjugates are needed. It is enough to swap those two arrays at the input and at the output, as in the first challenge.
}
# N yang bukan pangkat dua ¦ When N is not a power of two
. Membagi dua hanyalah satu pilihan. Gagasan yang sama berlaku untuk faktorisasi apa pun. Bayangkan sampelnya ditulis dalam tabel dengan $N_1$ kolom dan $N_2$ baris: kerjakan DFT di satu arah, lalu di arah yang lain. ¦ Splitting in two is just one choice. The same idea works for any factorisation. Imagine the samples written in a table with $N_1$ columns and $N_2$ rows: do DFTs in one direction, then in the other.
{! Kalau $N = N_1N_2$, DFT $N$ titik bisa dibuat dari $N_1$ DFT ukuran $N_2$, $N$ perkalian, dan $N_2$ DFT ukuran $N_1$. ¦ If $N = N_1N_2$, an $N$-point DFT can be built from $N_1$ DFTs of size $N_2$, $N$ multiplications, and $N_2$ DFTs of size $N_1$.
. **Asumsi:** $N_1$ dan $N_2$ bilangan bulat yang lebih besar dari 1. Keduanya tidak harus prima atau relatif prima. ¦ **Assumption:** $N_1$ and $N_2$ are whole numbers larger than 1. They need not be prime or coprime.
. **Langkah 1: beri nomor ganda.** Tulis $n = N_1n_2 + n_1$ dan $k = k_2 + N_2k_1$, dengan $n_1$ dan $k_1$ dari 0 sampai $N_1 - 1$, dan $n_2$ dan $k_2$ dari 0 sampai $N_2 - 1$. Setiap $n$ dan $k$ muncul tepat sekali. Pangkatnya menjadi ¦ **Step 1: give double numbers.** Write $n = N_1n_2 + n_1$ and $k = k_2 + N_2k_1$, with $n_1$ and $k_1$ from 0 to $N_1 - 1$, and $n_2$ and $k_2$ from 0 to $N_2 - 1$. Every $n$ and $k$ occurs exactly once. The exponent becomes
= nk = N_1n_2k_2 + N\,n_2k_1 + n_1k_2 + N_2n_1k_1
. **Langkah 2: sederhanakan pangkatnya.** Pakai $W_N^{N} = 1$, $W_N^{N_1} = W_{N_2}$ dan $W_N^{N_2} = W_{N_1}$: ¦ **Step 2: simplify the powers.** Use $W_N^{N} = 1$, $W_N^{N_1} = W_{N_2}$ and $W_N^{N_2} = W_{N_1}$:
= X[k_2 + N_2k_1] = \sum_{n_1}\left[W_N^{n_1k_2}\left(\sum_{n_2}x[N_1n_2+n_1]\,W_{N_2}^{n_2k_2}\right)\right]W_{N_1}^{n_1k_1} \qquad\blacksquare
. **Artinya.** Kurung yang di dalam adalah DFT ukuran $N_2$. Lalu datang perkalian dengan $W_N^{n_1k_2}$, dan terakhir DFT ukuran $N_1$. ¦ **What it means.** The inner bracket is a DFT of size $N_2$. Then comes the multiplication by $W_N^{n_1k_2}$, and last a DFT of size $N_1$.
. **Batas berlakunya:** biayanya $N(N_1 + N_2 + 1)$. Kalau diulang, kira-kira $N\sum p_i$ dengan $p_i$ faktor-faktor prima $N$. Untuk $N$ yang **prima** tidak ada yang bisa dibagi. Kasus itu diselesaikan [transformasi chirp](#/signals/lessons/goertzel). ¦ **Where it stops:** the cost is $N(N_1 + N_2 + 1)$. Applied repeatedly it is roughly $N\sum p_i$, with $p_i$ the prime factors of $N$. For a **prime** $N$ there is nothing to split. That case is solved by the [chirp transform](#/signals/lessons/goertzel).
}
{= Di radix-4 kita mengambil $N_1 = 4$ di setiap tahap. Berapa perkalian yang dihemat dibanding radix-2 untuk $N = 1024$? ¦ In radix-4 we take $N_1 = 4$ at every stage. How many multiplications does it save compared with radix-2 for $N = 1024$?
. **DFT 4 titik gratis.** Ia hanya memakai $\pm1$ dan $\pm j$. Yang tersisa adalah faktor putarnya: 3 per kupu-kupu, karena untuk $n_1 = 0$ faktornya selalu 1. ¦ **The 4-point DFT is free.** It uses only $\pm1$ and $\pm j$. What remains are the twiddle factors: 3 per butterfly, because for $n_1 = 0$ the factor is always 1.
. **Hitung.** Ada $\frac N4$ kupu-kupu per tahap, dan $\log_4N = \frac12\log_2N$ tahap: ¦ **Count.** There are $\frac N4$ butterflies per stage, and $\log_4N = \frac12\log_2N$ stages:
= \frac34N\cdot\tfrac12\log_2N = \frac38N\log_2N
. **Untuk $N = 1024$.** Didapat 3840 dibanding 5120, jadi hemat 25%. Banyaknya penjumlahan sama. Karena itu FFT di perangkat keras sering memakai radix-4. ¦ **For $N = 1024$.** We get 3840 against 5120, a saving of 25%. The number of additions is the same. That is why FFTs in hardware often use radix-4.
}
# Ringkasan ¦ Summary
| Algoritma ¦ Algorithm | Kupu-kupu atau biaya ¦ Butterfly or cost | Urutan ¦ Order |
| DIT, radix-2 ¦ DIT radix-2 | $(a+Wb,\ a-Wb)$ | Masukan terbalik, keluaran urut ¦ Input reversed, output in order |
| DIF, radix-2 ¦ DIF radix-2 | $(a+b,\ (a-b)W)$ | Masukan urut, keluaran terbalik ¦ Input in order, output reversed |
| Radix-4 ¦ Radix-4 FFT | $\frac38N\log_2N$ perkalian ¦ $\frac38N\log_2N$ multiplications | Digit basis 4 terbalik ¦ Base-4 digits reversed |
| $N = N_1N_2$ | $N(N_1+N_2+1)$ | Tabel $N_1$ kali $N_2$ ¦ A table of $N_1$ by $N_2$ |
| IFFT ¦ Inverse FFT | $\frac1N\overline{\mathrm{DFT}\{\overline X\}}$ | Memakai program yang sama ¦ Uses the same program |
# Tantangan ¦ Challenges
{ **Menukar dua larik.** Buktikan akal berikut. Kalau $\mathrm{FFT}(re, im)$ menghitung arah maju di tempat, maka $\mathrm{FFT}(im, re)$ menghitung arah balik, tanpa faktor $\frac1N$. ¦ **Swapping two arrays.** Prove the following trick. If $\mathrm{FFT}(re, im)$ computes the forward direction in place, then $\mathrm{FFT}(im, re)$ computes the inverse, without the factor $\frac1N$.
. **Langkah 1: apa arti menukar.** $a + jb$ menjadi $b + ja = j\overline{(a+jb)}$. Jadi masukannya $j\overline X$, dan karena DFT linear keluarannya $j\,\mathrm{DFT}\{\overline X\} = j\,\overline{Nx}$. ¦ **Step 1: what swapping means.** $a + jb$ becomes $b + ja = j\overline{(a+jb)}$. So the input is $j\overline X$, and as the DFT is linear the output is $j\,\mathrm{DFT}\{\overline X\} = j\,\overline{Nx}$.
. **Langkah 2: tukar lagi di keluaran.** $j\overline{(j\overline{Nx})} = j\cdot(-j)\,Nx = Nx$. $\blacksquare$ ¦ **Step 2: swap again at the output.** $j\overline{(j\overline{Nx})} = j\cdot(-j)\,Nx = Nx$. $\blacksquare$
}
{ **Enam titik dengan tangan.** Hitung DFT 6 titik dari $\{1, 0, 2, 0, 3, 0\}$ tanpa mengalikan dengan apa pun selain pangkat $W_3$. ¦ **Six points by hand.** Compute the 6-point DFT of $\{1, 0, 2, 0, 3, 0\}$ without multiplying by anything other than powers of $W_3$.
. **Langkah 1: sampel ganjilnya nol.** Jadi $X[k] = G[k]$ dengan $G$ DFT 3 titik dari $\{1, 2, 3\}$, dan $X[k+3] = G[k]$. ¦ **Step 1: the odd samples are zero.** So $X[k] = G[k]$ with $G$ the 3-point DFT of $\{1, 2, 3\}$, and $X[k+3] = G[k]$.
. **Langkah 2: hitung $G$.** $G[0] = 6$. Dengan $W = -\tfrac12 - j\tfrac{\sqrt3}{2}$ didapat $G[1] = 1 + 2W + 3W^2 = 1 - 1 - 1.5 + j(-\sqrt3 + 1.5\sqrt3) = -1.5 + j0.866$. $G[2]$ adalah konjugatnya. ¦ **Step 2: compute $G$.** $G[0] = 6$. With $W = -\tfrac12 - j\tfrac{\sqrt3}{2}$ we get $G[1] = 1 + 2W + 3W^2 = 1 - 1 - 1.5 + j(-\sqrt3 + 1.5\sqrt3) = -1.5 + j0.866$. $G[2]$ is its conjugate.
. **Artinya.** $X$ adalah $\{6,\ -1.5+j0.866,\ -1.5-j0.866\}$ yang diulang dua kali. Nol yang disisipkan membuat spektrumnya berulang, persis seperti ekspansi di [bab laju sampling](#/signals/lessons/ubah-laju). ¦ **What it means.** $X$ is $\{6,\ -1.5+j0.866,\ -1.5-j0.866\}$ repeated twice. Inserted zeros make the spectrum repeat, just like expansion in the [chapter on sampling rates](#/signals/lessons/ubah-laju).
}
{ **Bagi tiga atau tambah nol?** Untuk $N = 3\cdot2^m$, bandingkan dua cara: memecah faktor 3 lebih dulu, atau menambah nol sampai pangkat dua berikutnya. ¦ **Split by three or pad?** For $N = 3\cdot2^m$, compare two ways: splitting off the factor 3 first, or padding with zeros to the next power of two.
. **Cara 1: dipecah.** Ada 3 FFT ukuran $2^m$ dan $2^m$ DFT 3 titik. DFT 3 titik butuh dua perkalian real dengan kompleks, untuk bagian real dan imajiner $W_3$, ditambah 2 faktor putar. Totalnya kira-kira $\frac N2\log_2\frac N3 + \frac N3\cdot3 = \frac N2\left(\log_2\frac N3 + 2\right)$. ¦ **Way 1: split.** There are 3 FFTs of size $2^m$ and $2^m$ DFTs of 3 points. A 3-point DFT needs two real-by-complex products, for the real and imaginary parts of $W_3$, plus 2 twiddle factors. In total about $\frac N2\log_2\frac N3 + \frac N3\cdot3 = \frac N2\left(\log_2\frac N3 + 2\right)$.
. **Cara 2: ditambah nol.** Ukurannya menjadi $\frac{4N}{3}$, jadi $\frac{2N}{3}\log_2\frac{4N}{3} = \frac{2N}{3}\left(\log_2\frac N3 + 2\right)$. ¦ **Way 2: padded.** The size becomes $\frac{4N}{3}$, so $\frac{2N}{3}\log_2\frac{4N}{3} = \frac{2N}{3}\left(\log_2\frac N3 + 2\right)$.
. **Artinya.** Memecah 25% lebih murah **dan** memberi titik frekuensi yang benar. Menambah nol menggeser titik-titiknya, jadi tidak boleh kalau yang dibutuhkan tepat $\frac{kf_s}{N}$. LTE memakai $1536 = 3\cdot2^9$ karena alasan seperti ini. ¦ **What it means.** Splitting is 25% cheaper **and** gives the right frequency bins. Padding moves the bins, so it is not allowed when exactly $\frac{kf_s}{N}$ is needed. LTE uses $1536 = 3\cdot2^9$ for reasons like this.
}
? Kapan faktor $W$ dikalikan di kupu-kupu DIF? ¦ When is the factor $W$ multiplied in a DIF butterfly?
+ Setelah pengurangan ¦ After the subtraction
- Sebelum penjumlahan ¦ Before the addition
- Hanya di tahap terakhir ¦ Only in the last stage
- Pada kedua keluarannya ¦ On both outputs
^ Kupu-kupunya $(a+b,\ (a-b)W)$. Di DIT perkaliannya datang lebih dulu. ¦ The butterfly is $(a+b,\ (a-b)W)$. In DIT the multiplication comes first.
? Apa yang dihemat dengan memakai DIF maju dan DIT balik di konvolusi cepat? ¦ What is saved by using forward DIF and inverse DIT in fast convolution?
+ Pengacakan bitnya ¦ The bit reversal
- Separuh perkaliannya ¦ Half the multiplications
- Satu FFT penuh ¦ One whole FFT
- Penambahan nolnya ¦ The zero padding
^ Keluaran DIF dan masukan DIT sama-sama dalam urutan bit terbalik. ¦ The output of DIF and the input of DIT are both in bit-reversed order.
? Berapa perkalian yang dibutuhkan radix-4 untuk $N = 256$? ¦ How many multiplications does radix-4 need for $N = 256$?
+ 768
- 1024
- 512
- 3072
^ $\frac38N\log_2N = \frac38\cdot256\cdot8$.
? Berapa perkalian yang sungguhan dibutuhkan DFT 4 titik? ¦ How many true multiplications does a 4-point DFT need?
+ 0
- 4
- 16
- 3
^ Mengalikan dengan $\pm1$ dan $\pm j$ hanya menukar bagian dan membalik tanda. ¦ Multiplying by $\pm1$ and $\pm j$ only swaps parts and flips signs.
? $N = 1000 = 2^35^3$. Kira-kira sebanding dengan apa biaya FFT-nya? ¦ $N = 1000 = 2^35^3$. What is the cost of its FFT roughly proportional to?
+ $1000\,(2\cdot3 + 5\cdot3)$
- $1000^2$
- $1000\cdot2\cdot5$
- $1024$
^ $N\sum p_i = 1000\cdot21 = 21\,000$, dengan setiap faktor prima dihitung sebanyak kemunculannya. ¦ $N\sum p_i = 1000\cdot21 = 21\,000$, with each prime factor counted as often as it occurs.
? Kamu hanya punya program DFT dan ingin menghitung $x = \mathrm{IDFT}\{X\}$. Rumus mana yang benar? ¦ You only have a DFT program and want to compute $x = \mathrm{IDFT}\{X\}$. Which formula is right?
+ $\frac1N\overline{\mathrm{DFT}\{\overline X\}}$
- $\frac1N\mathrm{DFT}\{X\}$
- $\overline{\mathrm{DFT}\{X\}}$
- $N\,\mathrm{DFT}\{\overline X\}$
^ Pilihan $\frac1N\mathrm{DFT}\{X\}$ memberi $x[-n \bmod N]$, yaitu jawaban yang masih harus dibalik urutannya. ¦ The option $\frac1N\mathrm{DFT}\{X\}$ gives $x[-n \bmod N]$, an answer whose order still has to be reversed.
`),

lesson('fft-praktik', 'fft', 'FFT dalam praktik ¦ The FFT in practice', 'Bab ini membahas dua hal yang ditemui FFT di alat sungguhan: masukan yang real, dan bilangan yang hanya punya 16 bit. ¦ This chapter treats two things an FFT meets in real devices: input that is real, and numbers that have only 16 bits.', String.raw`
. FFT di buku memakai bilangan kompleks dengan ketelitian yang tak terbatas. Di alat sungguhan, misalnya di headphone, masukannya real dan bilangannya hanya punya 16 bit. Yang pertama memberi kita kesempatan untuk menghemat. Yang kedua butuh kehati-hatian, karena angka-angka di dalam FFT membesar dari tahap ke tahap. ¦ The FFT in books uses complex numbers of unlimited precision. In a real device, in headphones for example, the input is real and the numbers have only 16 bits. The first gives us an opportunity to save. The second needs care, because the numbers inside an FFT grow from stage to stage.
# Dua sinyal real dalam satu FFT ¦ Two real signals in one FFT
. Program FFT punya tempat untuk bagian imajiner. Kalau masukannya real, tempat itu kosong. Kita bisa mengisinya dengan sinyal yang kedua, misalnya kanal kiri dan kanan dari sebuah lagu. ¦ An FFT program has room for an imaginary part. If the input is real, that room is empty. We can fill it with a second signal, such as the left and right channels of a song.
{! Kalau $x$ dan $y$ real dan $z = x + jy$, maka $X[k] = \tfrac12\left(Z[k] + \overline{Z[N-k]}\right)$ dan $Y[k] = \tfrac{1}{2j}\left(Z[k] - \overline{Z[N-k]}\right)$. ¦ If $x$ and $y$ are real and $z = x + jy$, then $X[k] = \tfrac12\left(Z[k] + \overline{Z[N-k]}\right)$ and $Y[k] = \tfrac{1}{2j}\left(Z[k] - \overline{Z[N-k]}\right)$.
. **Asumsi:** $x$ dan $y$ real. Indeksnya dihitung modulo $N$, jadi $Z[N] = Z[0]$. ¦ **Assumptions:** $x$ and $y$ are real. Indices are taken modulo $N$, so $Z[N] = Z[0]$.
. **Langkah 1: DFT linear.** Jadi $Z[k] = X[k] + jY[k]$. ¦ **Step 1: the DFT is linear.** So $Z[k] = X[k] + jY[k]$.
. **Langkah 2: pakai simetri sinyal real.** $\overline{X[N-k]} = X[k]$, dan begitu juga untuk $Y$. Maka $\overline{Z[N-k]} = X[k] - jY[k]$. Jumlahkan dan kurangkan kedua persamaannya. $\blacksquare$ ¦ **Step 2: use the symmetry of real signals.** $\overline{X[N-k]} = X[k]$, and likewise for $Y$. Hence $\overline{Z[N-k]} = X[k] - jY[k]$. Add and subtract the two equations. $\blacksquare$
. **Artinya.** Dua spektrum didapat dengan harga satu FFT ditambah beberapa penjumlahan. ¦ **What it means.** Two spectra are obtained for the price of one FFT plus a few additions.
. **Batas berlakunya:** kalau $x$ jauh lebih lemah dari $y$, galat pembulatan dari $y$ bocor ke $X$. Samakan dulu kekuatannya. ¦ **Where it stops:** if $x$ is much weaker than $y$, rounding errors from $y$ leak into $X$. Equalise their levels first.
}
. Untuk **satu** sinyal real sepanjang $N$ akalnya serupa. Taruh sampel genap di bagian real dan sampel ganjil di bagian imajiner, lalu jalankan FFT $\frac N2$ titik. Pisahkan hasilnya seperti di atas, dan gabungkan dengan satu tahap kupu-kupu yang terakhir. Biayanya kira-kira separuh. ¦ For **one** real signal of length $N$ the trick is similar. Put the even samples in the real part and the odd samples in the imaginary part, then run an $\frac N2$-point FFT. Separate the result as above, and combine with one last butterfly stage. The cost is about half.
{= Diketahui $x = \{1,2,3,4\}$ dan $y = \{1,0,0,0\}$. Cari kedua DFT-nya dari satu DFT saja. ¦ Given $x = \{1,2,3,4\}$ and $y = \{1,0,0,0\}$. Find both DFTs from a single DFT.
. **Gabungkan.** $z = \{1+j, 2, 3, 4\}$, dan $Z = \{10+j,\ -2+3j,\ -2+j,\ -2-j\}$. ¦ **Combine.** $z = \{1+j, 2, 3, 4\}$, and $Z = \{10+j,\ -2+3j,\ -2+j,\ -2-j\}$.
. **Pisahkan di $k = 1$.** $\overline{Z[3]} = -2 + j$, jadi $X[1] = \tfrac12(-4 + 4j) = -2 + 2j$ ✓ dan $Y[1] = \tfrac{1}{2j}(2j) = 1$ ✓. ¦ **Separate at $k = 1$.** $\overline{Z[3]} = -2 + j$, so $X[1] = \tfrac12(-4 + 4j) = -2 + 2j$ ✓ and $Y[1] = \tfrac{1}{2j}(2j) = 1$ ✓.
. **Pisahkan di $k = 0$.** $X[0]$ adalah bagian real $Z[0]$, yaitu 10, dan $Y[0]$ bagian imajinernya, 1 ✓. ¦ **Separate at $k = 0$.** $X[0]$ is the real part of $Z[0]$, which is 10, and $Y[0]$ its imaginary part, 1 ✓.
}
# Bilangan yang membesar ¦ Numbers that grow
: Titik tetap ¦ Fixed point :: Bilangan yang disimpan sebagai bilangan bulat dengan letak koma yang tetap. Dengan 16 bit rentangnya dari $-1$ sampai hampir $1$. Kalau hasilnya di luar itu, terjadi **luapan**. ¦ Numbers stored as integers with the point in a fixed place. With 16 bits their range is from $-1$ to almost $1$. A result outside that range is an **overflow**.
{! Di setiap tahap FFT nilai terbesar $\max\lvert X\rvert$ naik paling banyak 2 kali, dan rata-rata kuadratnya naik tepat 2 kali. ¦ At each stage of the FFT the largest magnitude $\max\lvert X\rvert$ grows by at most a factor of 2, and the mean square by exactly 2.
. **Asumsi:** kupu-kupunya tepat $(a+Wb,\ a-Wb)$ dengan $\lvert W\rvert = 1$, dan tidak ada pembulatan. ¦ **Assumptions:** the butterflies are exactly $(a+Wb,\ a-Wb)$ with $\lvert W\rvert = 1$, and there is no rounding.
. **Langkah 1: nilai terbesar.** Pakai ketaksamaan segitiga: ¦ **Step 1: the largest value.** Use the triangle inequality:
= \lvert a \pm Wb\rvert \le \lvert a\rvert + \lvert b\rvert \le 2\max(\lvert a\rvert, \lvert b\rvert)
. **Langkah 2: rata-rata kuadrat.** Suku silangnya saling menghapus: ¦ **Step 2: the mean square.** The cross terms cancel:
= \lvert a+Wb\rvert^2 + \lvert a-Wb\rvert^2 = 2\lvert a\rvert^2 + 2\lvert b\rvert^2
. Jumlahkan untuk semua kupu-kupu dalam satu tahap. $\blacksquare$ ¦ Sum over all butterflies of one stage. $\blacksquare$
. **Artinya.** Setelah $\nu$ tahap bilangannya bisa $2^\nu = N$ kali lebih besar. Untuk $N = 1024$ itu 10 bit tambahan. ¦ **What it means.** After $\nu$ stages the numbers may be $2^\nu = N$ times larger. For $N = 1024$ that is 10 extra bits.
. **Batas berlakunya:** batas 2 kali per tahap berlaku untuk besar bilangan **kompleks**. Bagian realnya sendiri bisa naik $1 + \sqrt2 = 2.41$ kali, misalnya untuk $a = 1$, $b = 1 + j$ dan $W = \frac{1-j}{\sqrt2}$. Jadi yang harus dijaga adalah $\lvert x\rvert < 1$ sebagai bilangan kompleks. ¦ **Where it stops:** the limit of 2 per stage holds for the magnitude of the **complex** number. Its real part alone can grow $1 + \sqrt2 = 2.41$ times, for example for $a = 1$, $b = 1 + j$ and $W = \frac{1-j}{\sqrt2}$. So what must be kept is $\lvert x\rvert < 1$ as a complex number.
}
. Ada tiga cara untuk menampung pertumbuhan itu: ¦ There are three ways to accommodate that growth:
* **Bagi dua di setiap tahap.** Bilangannya tidak pernah meluap, dan keluarannya $\frac{X}{N}$. Cara ini sederhana, tetapi derau pembulatannya paling besar. ¦ **Halve at every stage.** The numbers never overflow, and the output is $\frac{X}{N}$. This is simple, but it has the most rounding noise.
* **Block floating point.** Bagi dua hanya kalau ada nilai yang hampir penuh, dan catat berapa kali itu dilakukan. ¦ **Block floating point.** Halve only if some value is almost full, and record how often that was done.
* **Lebarkan bilangannya** satu bit di setiap tahap. Cara ini paling teliti, tetapi butuh memori paling banyak. ¦ **Widen the word** by one bit at every stage. This is the most precise, but needs the most memory.
. Program di bawah menjalankan FFT 16 bit untuk beberapa $N$. Kolom pertama menghitung berapa kali terjadi luapan kalau tidak ada pembagian. Kolom kedua memberi SNR kalau setiap tahap dibagi dua. ¦ The program below runs a 16-bit FFT for several $N$. The first column counts how often an overflow occurs if nothing is halved. The second gives the SNR if every stage is halved.
$ titik_tetap.py
> titik_tetap
{= Di keluaran program SNR turun sekitar 6 dB setiap kali $N$ naik 4 kali. Jelaskan. ¦ In the program’s output the SNR drops by about 6 dB each time $N$ grows 4 times. Explain.
. **Sinyalnya.** Keluarannya $\frac XN$, dengan daya $\frac{1}{N^2}\cdot N\sigma_x^2 = \frac{\sigma_x^2}{N}$. Daya itu turun 3 dB setiap $N$ digandakan. ¦ **The signal.** The output is $\frac XN$, with power $\frac{1}{N^2}\cdot N\sigma_x^2 = \frac{\sigma_x^2}{N}$. That power falls by 3 dB each time $N$ doubles.
. **Deraunya.** Setiap tahap menambahkan daya $\sigma_q^2$ yang sama. Derau dari tahap sebelumnya dibagi dua amplitudonya, jadi dayanya menjadi $\frac14$. Tetapi dua derau yang bebas dijumlahkan, jadi dayanya kali 2. Bersama-sama derau lama tinggal separuh di setiap tahap, dan jumlahnya $\sigma_q^2(1 + \tfrac12 + \tfrac14 + \dots) \le 2\sigma_q^2$, hampir tetap. ¦ **The noise.** Each stage adds the same power $\sigma_q^2$. Noise from the previous stage has its amplitude halved, so its power becomes $\frac14$. But two independent noises are added, so the power is multiplied by 2. Together old noise is halved at every stage, and the sum is $\sigma_q^2(1 + \tfrac12 + \tfrac14 + \dots) \le 2\sigma_q^2$, nearly constant.
. **Hasilnya.** SNR sebanding dengan $\frac1N$, jadi turun 3 dB atau **setengah bit** per tahap ✓. Kalau semua pembagiannya dilakukan di masukan, deraunya tidak ikut mengecil dan SNR turun 6 dB per tahap. ¦ **The result.** The SNR is proportional to $\frac1N$, so it falls by 3 dB or **half a bit** per stage ✓. If all the halving were done at the input, the noise would not shrink along the way and the SNR would fall by 6 dB per stage.
}
# Ringkasan ¦ Summary
| Masalah ¦ Problem | Jawaban ¦ Answer |
| Dua sinyal real ¦ Two real signals | $z = x + jy$, satu FFT, lalu pisahkan ¦ $z = x + jy$, one FFT, then separate |
| Satu sinyal real ¦ One real signal | FFT $\frac N2$ titik ditambah satu tahap ¦ An $\frac N2$-point FFT plus one stage |
| Pertumbuhan per tahap ¦ Growth per stage | Paling banyak 2 kali, total $N$ kali ¦ At most 2 times, $N$ times in total |
| Dibagi dua per tahap ¦ Halving per stage | SNR turun 3 dB per tahap ¦ The SNR falls 3 dB per stage |
| Block floating point ¦ Using block floating point | Baik untuk sinyal yang lemah ¦ Good for weak signals |
# Tantangan ¦ Challenges
{ **Satu sinyal real.** Turunkan rumus lengkap untuk FFT $N$ titik dari satu sinyal real lewat FFT $\frac N2$ titik, dan hitung biayanya untuk $N = 1024$. ¦ **One real signal.** Derive the full formula for the $N$-point FFT of one real signal through an $\frac N2$-point FFT, and count its cost for $N = 1024$.
. **Langkah 1: gabungkan dan pisahkan.** Ambil $z[r] = x[2r] + jx[2r+1]$ dengan DFT $\frac N2$ titik $Z$. Maka $G[k] = \tfrac12(Z[k] + \overline{Z[\frac N2-k]})$ dan $H[k] = \tfrac{1}{2j}(Z[k] - \overline{Z[\frac N2-k]})$. ¦ **Step 1: combine and separate.** Take $z[r] = x[2r] + jx[2r+1]$ with $\frac N2$-point DFT $Z$. Then $G[k] = \tfrac12(Z[k] + \overline{Z[\frac N2-k]})$ and $H[k] = \tfrac{1}{2j}(Z[k] - \overline{Z[\frac N2-k]})$.
. **Langkah 2: tahap terakhir.** $X[k] = G[k] + W_N^kH[k]$ untuk $0 \le k < \frac N2$, dan $X[\frac N2] = G[0] - H[0]$. ¦ **Step 2: the last stage.** $X[k] = G[k] + W_N^kH[k]$ for $0 \le k < \frac N2$, and $X[\frac N2] = G[0] - H[0]$.
. **Langkah 3: biayanya.** $256\cdot9 = 2304$ perkalian di FFT, ditambah sekitar 256 faktor putar, karena $k$ dan $\frac N2-k$ berbagi satu. Totalnya 2560, tepat separuh dari 5120. ¦ **Step 3: the cost.** $256\cdot9 = 2304$ multiplications in the FFT, plus about 256 twiddle factors, because $k$ and $\frac N2-k$ share one. In total 2560, exactly half of 5120.
}
{ **Tiga perkalian, bukan empat.** Tunjukkan bahwa $(a+jb)(c+js)$ bisa dihitung dengan 3 perkalian real. Kapan itu berguna? ¦ **Three multiplications, not four.** Show that $(a+jb)(c+js)$ can be computed with 3 real multiplications. When is that useful?
. **Langkah 1: tiga hasil kali.** Hitung $k_1 = c(a+b)$, $k_2 = a(s-c)$ dan $k_3 = b(c+s)$. Maka $k_1 - k_3 = ac - bs$ adalah bagian real, dan $k_1 + k_2 = bc + as$ bagian imajinernya ✓. Nilai $s-c$ dan $c+s$ disimpan di tabel. ¦ **Step 1: three products.** Compute $k_1 = c(a+b)$, $k_2 = a(s-c)$ and $k_3 = b(c+s)$. Then $k_1 - k_3 = ac - bs$ is the real part, and $k_1 + k_2 = bc + as$ the imaginary part ✓. The values $s-c$ and $c+s$ are kept in a table.
. **Artinya.** Kita butuh 3 perkalian dan 3 penjumlahan, bukan 4 dan 2. Di FPGA pengali adalah blok yang terbatas banyaknya, jadi ini menghemat 25%. Di prosesor dengan perintah kali dan tambah sekaligus cara yang biasa lebih cepat. ¦ **What it means.** We need 3 multiplications and 3 additions instead of 4 and 2. On an FPGA multipliers are blocks in limited supply, so this saves 25%. On a processor with a combined multiply-and-add instruction the usual way is faster.
}
{ **Menguji tanpa kunci jawaban.** Bagaimana kamu menguji FFT di dalam chip tanpa membandingkan setiap keluarannya dengan program acuan? Beri beberapa sifat yang harus dipenuhinya. ¦ **Testing without an answer key.** How do you test an FFT inside a chip without comparing every output with a reference program? Give several properties it must satisfy.
. **Impuls.** Impuls di $n_0$ harus memberi $W_N^{kn_0}$, yang semuanya sama besar. Uji ini memeriksa semua faktor putarnya. ¦ **An impulse.** An impulse at $n_0$ must give $W_N^{kn_0}$, all of equal magnitude. This test exercises all the twiddle factors.
. **Eksponensial, Parseval dan kelinearan.** Eksponensial di titik $k_0$ harus memberi hanya satu keluaran yang bukan nol. Untuk masukan acak harus berlaku $\sum\lvert x\rvert^2 = \frac1N\sum\lvert X\rvert^2$ dan $F(ax + y) = aF(x) + F(y)$. ¦ **An exponential, Parseval and linearity.** An exponential at bin $k_0$ must give only one nonzero output. For random input we must have $\sum\lvert x\rvert^2 = \frac1N\sum\lvert X\rvert^2$ and $F(ax + y) = aF(x) + F(y)$.
. **Artinya.** Semua $N$ impuls bersama kelinearan **membuktikan** bahwa FFT-nya benar, karena impuls adalah basis. Untuk titik tetap "sama" berarti sama dalam batas derau yang sudah dihitung di atas. Di testbench sifat-sifat ini ditulis sebagai assertion, seperti dijelaskan di [jalur Chip](#/chips). ¦ **What it means.** All $N$ impulses together with linearity **prove** that the FFT is correct, because impulses form a basis. In fixed point "equal" means equal within the noise bound computed above. In a testbench these properties are written as assertions, as explained in the [Chip track](#/chips).
}
? Sebuah sinyal real diolah dengan $N = 4096$. Berapa titik spektrum yang perlu disimpan? ¦ A real signal is processed with $N = 4096$. How many spectrum bins need to be stored?
+ 2049
- 4096
- 2048
- 1024
^ Cukup $k = 0$ sampai $\frac N2$. Sisanya konjugat dari itu, dan kedua ujungnya real. ¦ $k = 0$ to $\frac N2$ is enough. The rest are conjugates of these, and the two ends are real.
? FFT 256 titik dijalankan tanpa pembagian. Berapa bit tambahan yang paling banyak dibutuhkan? ¦ A 256-point FFT is run without halving. How many extra bits are needed at most?
+ 8
- 4
- 16
- 256
^ Bilangannya bisa membesar $N = 2^8$ kali. ¦ The numbers can grow $N = 2^8$ times.
? FFT dengan pembagian dua di setiap tahap: berapa SNR-nya turun setiap kali $N$ digandakan? ¦ For an FFT that halves at every stage: by how much does its SNR fall each time $N$ doubles?
+ 3 dB
- 6 dB
- 1 dB
- Tidak turun ¦ It does not fall
^ Daya sinyalnya turun 3 dB, sedangkan deraunya hampir tetap. ¦ The signal power falls by 3 dB, while the noise hardly changes.
? $Z$ adalah DFT dari $x + jy$ dengan $x$ dan $y$ real. Apa bagian real dari $Z[0]$? ¦ $Z$ is the DFT of $x + jy$ with $x$ and $y$ real. What is the real part of $Z[0]$?
+ $X[0]$
- $Y[0]$
- $X[0] + Y[0]$
- $\tfrac12X[0]$
^ $Z[0] = X[0] + jY[0]$, dan $X[0]$ serta $Y[0]$ keduanya real. ¦ $Z[0] = X[0] + jY[0]$, and $X[0]$ and $Y[0]$ are both real.
? Kapan block floating point paling unggul dibanding pembagian di setiap tahap? ¦ When does block floating point gain most over halving at every stage?
+ Kalau sinyalnya lemah ¦ When the signal is weak
- Kalau sinyalnya sinus skala penuh ¦ When the signal is a full-scale sine
- Kalau $N$ kecil ¦ When $N$ is small
- Kalau masukannya kompleks ¦ When the input is complex
^ Sinyal yang lemah tidak perlu dibagi dua, jadi tidak kehilangan bit. ¦ A weak signal need not be halved, so it loses no bits.
? Sebuah impuls di $n = 0$ masuk ke FFT yang benar. Seperti apa keluarannya? ¦ An impulse at $n = 0$ enters a correct FFT. What does the output look like?
+ Semua titiknya sama besar dan real ¦ All bins are equal and real
- Hanya titik 0 yang bukan nol ¦ Only bin 0 is nonzero
- Tandanya bergantian ¦ The signs alternate
- Tampak acak ¦ It looks random
^ $W_N^{0} = 1$ untuk semua $k$. Ini uji pertama yang selalu dijalankan orang. ¦ $W_N^{0} = 1$ for all $k$. This is the first test everyone runs.
`),
];
