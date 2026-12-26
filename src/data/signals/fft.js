// Digital signal processing: the DFT, fast convolution and the FFT. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const FFT = [
lesson('dft', 'fft', 'DFT ¦ The DFT', 'Spektrum yang benar-benar bisa dihitung: N angka masuk, N angka keluar. ¦ The spectrum you can actually compute: N numbers in, N numbers out.', String.raw`
. DTFT punya dua masalah di komputer: jumlahnya tak hingga, dan $\omega$ kontinu. Untuk barisan sepanjang $N$ jumlahnya berhingga. Dan ternyata $N$ cuplikan frekuensi sudah cukup. ¦ The DTFT has two problems on a computer: an infinite sum, and a continuous $\omega$. For a sequence of length $N$ the sum is finite. And it turns out that $N$ frequency samples are enough.
= X[k] = \sum_{n=0}^{N-1}x[n]\,W_N^{kn}, \qquad x[n] = \frac1N\sum_{k=0}^{N-1}X[k]\,W_N^{-kn}, \qquad W_N = e^{-j2\pi/N}
# Kolom yang saling tegak lurus ¦ Columns at right angles
{! Matriks DFT $F_{kn} = W_N^{kn}$ memenuhi $\overline{F}F = N\,I$. Jadi inversnya $\frac1N\overline F$, dan $\sum|x[n]|^2 = \frac1N\sum|X[k]|^2$. ¦ The DFT matrix $F_{kn} = W_N^{kn}$ satisfies $\overline{F}F = N\,I$. So its inverse is $\frac1N\overline F$, and $\sum|x[n]|^2 = \frac1N\sum|X[k]|^2$.
. **Asumsi:** nggak ada, selain $N$ bilangan bulat positif. Ini aljabar berhingga, tanpa soal konvergensi. ¦ **Assumption:** none, apart from $N$ being a positive whole number. This is finite algebra with no convergence questions.
= (\overline FF)_{mn} = \sum_{k=0}^{N-1}W_N^{-km}W_N^{kn} = \sum_{k=0}^{N-1}\left(W_N^{\,n-m}\right)^k
. Kalau $m = n$ semua sukunya 1: jumlahnya $N$. Kalau $m \ne n$, $q = W_N^{n-m} \ne 1$ dan deret geometrinya $\frac{1-q^N}{1-q} = 0$, karena $q^N = 1$. Jadi $\overline FF = NI$. Parseval: $\mathbf X^*\mathbf X = \mathbf x^*F^*F\mathbf x = N\mathbf x^*\mathbf x$, karena $F$ simetris sehingga $F^* = \overline F$. $\blacksquare$ ¦ If $m = n$ every term is 1: the sum is $N$. If $m \ne n$, $q = W_N^{n-m} \ne 1$ and the geometric series is $\frac{1-q^N}{1-q} = 0$, because $q^N = 1$. So $\overline FF = NI$. Parseval: $\mathbf X^*\mathbf X = \mathbf x^*F^*F\mathbf x = N\mathbf x^*\mathbf x$, since $F$ is symmetric and so $F^* = \overline F$. $\blacksquare$
. **Batas berlakunya:** rumus baliknya periodik: $x[n+N] = x[n]$. DFT nggak tahu apa-apa tentang sinyal di luar $0$ sampai $N-1$, dan ia **berpura-pura** sinyalnya berulang. Banyak kejutan di materi berikutnya datang dari sini. ¦ **Where it stops:** the inverse formula is periodic: $x[n+N] = x[n]$. The DFT knows nothing about the signal outside $0$ to $N-1$, and it **pretends** the signal repeats. Many surprises in the coming lessons start here.
}
{= Hitung DFT dari $x = \{1, 2, 3, 4\}$ dengan tangan, dan periksa dengan Parseval. ¦ Work out the DFT of $x = \{1, 2, 3, 4\}$ by hand, and check with Parseval.
. $W_4 = -j$, jadi pangkatnya hanya $1, -j, -1, j$. ¦ $W_4 = -j$, so its powers are only $1, -j, -1, j$.
= X[0] = 10, \quad X[1] = 1 - 2j - 3 + 4j = -2 + 2j, \quad X[2] = 1 - 2 + 3 - 4 = -2, \quad X[3] = -2 - 2j
. $X[3] = \overline{X[1]}$ karena $x$ real. Parseval: $\sum x^2 = 30$ dan $\frac14(100 + 8 + 4 + 8) = 30$ ✓. ¦ $X[3] = \overline{X[1]}$ because $x$ is real. Parseval: $\sum x^2 = 30$ and $\frac14(100 + 8 + 4 + 8) = 30$ ✓.
}
# Cuplikan dari DTFT ¦ Samples of the DTFT
. Untuk barisan di $0 \dots N-1$, $X[k] = X(e^{j2\pi k/N})$. Jadi titik ke-$k$ ada di frekuensi $\frac{kf_s}{N}$. Bagaimana kalau barisannya lebih panjang dari jumlah cuplikannya? ¦ For a sequence on $0 \dots N-1$, $X[k] = X(e^{j2\pi k/N})$. So bin $k$ sits at frequency $\frac{kf_s}{N}$. What if the sequence is longer than the number of samples?
{! Ambil $N$ cuplikan $X(e^{j2\pi k/N})$ dari DTFT barisan apa pun, lalu balik dengan IDFT. Hasilnya $\tilde x[n] = \sum_{r}x[n + rN]$: barisannya terlipat di waktu. ¦ Take $N$ samples $X(e^{j2\pi k/N})$ of the DTFT of any sequence and apply the inverse DFT. The result is $\tilde x[n] = \sum_{r}x[n + rN]$: the sequence folds over in time.
. **Asumsi:** $\sum|x[n]| < \infty$. ¦ **Assumption:** $\sum|x[n]| < \infty$.
= \tilde x[n] = \frac1N\sum_{k=0}^{N-1}\left(\sum_mx[m]W_N^{km}\right)W_N^{-kn} = \sum_mx[m]\left(\frac1N\sum_{k=0}^{N-1}W_N^{k(m-n)}\right)
. Yang di kurung bernilai 1 kalau $m - n$ kelipatan $N$, selain itu 0, menurut bukti sebelumnya. $\blacksquare$ ¦ The bracket is 1 if $m - n$ is a multiple of $N$ and 0 otherwise, by the previous proof. $\blacksquare$
. **Batas berlakunya:** ini cermin teorema sampling. Mencuplik di waktu melipat frekuensi, mencuplik di frekuensi melipat waktu. Nggak ada tumpang tindih kalau panjangnya $\le N$, dan saat itulah $N$ cuplikan menentukan seluruh DTFT. ¦ **Where it stops:** this mirrors the sampling theorem. Sampling in time folds frequency, sampling in frequency folds time. There is no overlap if the length is $\le N$, and then $N$ samples determine the entire DTFT.
}
{= Rekaman 0.5 s pada 8 kHz di-DFT dengan $N = 4000$. Di titik berapa nada 440 Hz muncul, dan apa arti $X[3780]$? ¦ A 0.5 s recording at 8 kHz goes through a DFT with $N = 4000$. At which bin does a 440 Hz tone appear, and what does $X[3780]$ mean?
. Jarak titiknya $\frac{8000}{4000} = 2$ Hz $= \frac{1}{0.5\ \text{s}}$. $k = \frac{440}{2} = 220$. Dengan amplitudo $A$, $|X[220]| = \frac{AN}{2} = 2000A$. ¦ The bin spacing is $\frac{8000}{4000} = 2$ Hz $= \frac{1}{0.5\ \text{s}}$. $k = \frac{440}{2} = 220$. With amplitude $A$, $|X[220]| = \frac{AN}{2} = 2000A$.
. $3780 = 4000 - 220$: frekuensi $-440$ Hz. Separuh atas DFT adalah frekuensi negatif, dan untuk sinyal real isinya cuma konjugat dari separuh bawah. ¦ $3780 = 4000 - 220$: the frequency $-440$ Hz. The upper half of a DFT is negative frequencies, and for real signals it is just the conjugate of the lower half.
}
# Tantangan ¦ Challenges
{ Tunjukkan bahwa DFT yang diterapkan empat kali mengembalikan $x$ (kali $N^2$). Apa saja nilai eigen $\frac{1}{\sqrt N}F$? ¦ Show that applying the DFT four times returns $x$ (times $N^2$). What are the eigenvalues of $\frac{1}{\sqrt N}F$?
. $(F^2)_{mn} = \sum_kW_N^{k(m+n)}$, yang $N$ kalau $m + n \equiv 0 \pmod N$. Jadi $F^2x$ adalah $N\,x[-n \bmod N]$: pembalikan waktu. Balik dua kali kembali semula: $F^4 = N^2I$. $\blacksquare$ ¦ $(F^2)_{mn} = \sum_kW_N^{k(m+n)}$, which is $N$ if $m + n \equiv 0 \pmod N$. So $F^2x$ is $N\,x[-n \bmod N]$: time reversal. Reversing twice restores it: $F^4 = N^2I$. $\blacksquare$
. Untuk $U = \frac{1}{\sqrt N}F$: $U^4 = I$, jadi $\lambda^4 = 1$ dan $\lambda \in \{1, -1, j, -j\}$. Gauss diskrit adalah contoh vektor eigen dengan $\lambda = 1$. ¦ For $U = \frac{1}{\sqrt N}F$: $U^4 = I$, so $\lambda^4 = 1$ and $\lambda \in \{1, -1, j, -j\}$. A suitably sampled Gaussian is an example of an eigenvector with $\lambda = 1$.
}
{ Buktikan $\displaystyle\sum_{k=1}^{N-1}\frac{1}{\sin^2(\pi k/N)} = \frac{N^2-1}{3}$ dengan DFT dari $x[n] = n$. ¦ Prove $\displaystyle\sum_{k=1}^{N-1}\frac{1}{\sin^2(\pi k/N)} = \frac{N^2-1}{3}$ using the DFT of $x[n] = n$.
. Untuk $k \ne 0$, $q = W_N^k$: $(1-q)\sum nq^n = \sum_{n=1}^{N-1}q^n - (N-1)q^N = -1 - (N-1) = -N$. Jadi $X[k] = \frac{-N}{1-q}$ dan $|X[k]|^2 = \frac{N^2}{4\sin^2(\pi k/N)}$. ¦ For $k \ne 0$, $q = W_N^k$: $(1-q)\sum nq^n = \sum_{n=1}^{N-1}q^n - (N-1)q^N = -1 - (N-1) = -N$. So $X[k] = \frac{-N}{1-q}$ and $|X[k]|^2 = \frac{N^2}{4\sin^2(\pi k/N)}$.
. Menurut Parseval: $\sum_{k\ne0}|X[k]|^2 = N\sum n^2 - \left(\sum n\right)^2 = \frac{N^2(N-1)(2N-1)}{6} - \frac{N^2(N-1)^2}{4} = \frac{N^2(N^2-1)}{12}$. ¦ By Parseval: $\sum_{k\ne0}|X[k]|^2 = N\sum n^2 - \left(\sum n\right)^2 = \frac{N^2(N-1)(2N-1)}{6} - \frac{N^2(N-1)^2}{4} = \frac{N^2(N^2-1)}{12}$.
. Kalikan $\frac{4}{N^2}$: $\frac{N^2-1}{3}$. $\blacksquare$ Dengan $N \to \infty$ ini memberi $\sum\frac{1}{k^2} = \frac{\pi^2}{6}$. ¦ Multiply by $\frac{4}{N^2}$: $\frac{N^2-1}{3}$. $\blacksquare$ Letting $N \to \infty$ gives $\sum\frac{1}{k^2} = \frac{\pi^2}{6}$.
}
{ Seseorang menambah 3000 nol di belakang 1000 sampel lalu bilang resolusinya jadi empat kali lebih baik. Benarkah? ¦ Someone appends 3000 zeros to 1000 samples and claims four times better resolution. Is that right?
. DTFT-nya nggak berubah sama sekali: nol nggak menambah suku. Yang berubah hanya di mana ia dicuplik: empat kali lebih rapat. ¦ The DTFT does not change at all: zeros add no terms. Only the places where it is sampled change: four times closer together.
. Dua nada yang berjarak kurang dari $\frac{f_s}{1000}$ menyatu jadi satu bukit di DTFT, dan mencuplik bukit itu lebih rapat tetap memberi satu bukit. Resolusi datang dari **lama rekaman**. Padding tetap berguna: menggambar kurva yang halus dan mencari letak puncaknya. ¦ Two tones closer than $\frac{f_s}{1000}$ merge into one hill in the DTFT, and sampling that hill more finely still shows one hill. Resolution comes from the **length of the recording**. Padding is still useful: for drawing a smooth curve and locating its peak.
}
? DFT 8 titik dari $\delta[n]$? ¦ The 8-point DFT of $\delta[n]$?
+ Semua 1 ¦ All ones
- Hanya $X[0] = 8$ ¦ Only $X[0] = 8$
- Hanya $X[0] = 1$ ¦ Only $X[0] = 1$
- $1, -1, 1, -1, \dots$
^ Impuls memuat semua frekuensi sama kuat. ¦ An impulse contains every frequency equally.
? $x[n] = 1$ untuk $n = 0 \dots 7$. DFT 8 titiknya? ¦ $x[n] = 1$ for $n = 0 \dots 7$. Its 8-point DFT?
+ $X[0] = 8$, sisanya 0 ¦ $X[0] = 8$, the rest 0
- Semua 1 ¦ All ones
- Bentuk sinc ¦ A sinc shape
- Semua 8 ¦ All eights
^ DTFT-nya memang sinc, tapi titik-titik DFT jatuh tepat di semua nolnya. ¦ The DTFT is indeed sinc-like, but the DFT bins land exactly on all its zeros.
? $f_s = 48$ kHz, $N = 1024$. Jarak antar titik? ¦ $f_s = 48$ kHz, $N = 1024$. The bin spacing?
+ 46.9 Hz
- 48 Hz
- 21.3 Hz
- 93.8 Hz
^ $\frac{48000}{1024}$.
? $x$ real, $N = 16$, $X[3] = 2 - j$. Berapa $X[13]$? ¦ $x$ is real, $N = 16$, $X[3] = 2 - j$. What is $X[13]$?
+ $2 + j$
- $2 - j$
- $-2 + j$
- $0$
^ $X[N-k] = \overline{X[k]}$.
? $x$ sepanjang 10, tapi DTFT-nya hanya dicuplik di 8 titik. IDFT-nya memberi... ¦ $x$ has length 10, but its DTFT is sampled at only 8 points. The inverse DFT gives...
+ $x$ dengan dua sampel terakhir ditambahkan ke dua yang pertama ¦ $x$ with the last two samples added to the first two
- 8 sampel pertama $x$ ¦ The first 8 samples of $x$
- $x$ yang benar ¦ The correct $x$
- $x$ yang dirata-ratakan ¦ A smoothed $x$
^ $\tilde x[0] = x[0] + x[8]$, $\tilde x[1] = x[1] + x[9]$.
? Berapa perkalian kompleks untuk DFT langsung dengan $N = 1000$? ¦ How many complex multiplications does a direct DFT with $N = 1000$ take?
+ $10^6$
- $10^3$
- $10^4$
- $5\times10^5$
^ $N$ keluaran, masing-masing $N$ perkalian. ¦ $N$ outputs with $N$ multiplications each.
`),

lesson('konvolusi-melingkar', 'fft', 'Konvolusi melingkar ¦ Circular convolution', 'Perkalian DFT memberi konvolusi yang ujungnya menyambung. Cara memakainya untuk filter panjang. ¦ Multiplying DFTs gives a convolution whose end joins its beginning. How to use that for long filters.', String.raw`
. Kalau $Y(e^{j\omega}) = X(e^{j\omega})H(e^{j\omega})$ memberi konvolusi, apakah $Y[k] = X[k]H[k]$ juga? Hampir. DFT menganggap semuanya periodik, jadi yang didapat: ¦ If $Y(e^{j\omega}) = X(e^{j\omega})H(e^{j\omega})$ gives convolution, does $Y[k] = X[k]H[k]$ do so too? Almost. The DFT treats everything as periodic, so what you get is
= (x \circledast h)[n] = \sum_{m=0}^{N-1}x[m]\,h[(n-m) \bmod N]
# Teorema konvolusi DFT ¦ The DFT convolution theorem
{! $x \circledast h \longleftrightarrow X[k]\,H[k]$.
. **Asumsi:** keduanya sepanjang $N$ (ditambah nol kalau perlu), DFT $N$ titik. ¦ **Assumption:** both have length $N$ (padded with zeros if needed), $N$-point DFTs.
= \sum_{n=0}^{N-1}\sum_{m=0}^{N-1}x[m]\,h[(n-m)\bmod N]\,W_N^{kn} = \sum_mx[m]W_N^{km}\sum_nh[(n-m)\bmod N]\,W_N^{k(n-m)}
. $W_N^{k\ell}$ hanya bergantung pada $\ell \bmod N$, dan saat $n$ berjalan dari 0 sampai $N-1$, $(n-m) \bmod N$ mengunjungi setiap sisa tepat sekali. Jadi jumlah dalam adalah $H[k]$ untuk setiap $m$. $\blacksquare$ ¦ $W_N^{k\ell}$ depends only on $\ell \bmod N$, and as $n$ runs from 0 to $N-1$, $(n-m) \bmod N$ visits every residue exactly once. So the inner sum is $H[k]$ for every $m$. $\blacksquare$
. **Batas berlakunya:** kedua DFT harus sama panjang. Dalam bahasa matriks: setiap matriks sirkulan didiagonalkan oleh $F$. Itu alasan OFDM bekerja. ¦ **Where it stops:** the two DFTs must have the same length. In matrix language: every circulant matrix is diagonalised by $F$. That is why OFDM works.
}
{! Konvolusi melingkar $N$ titik adalah konvolusi biasa yang dilipat: $(x\circledast h)[n] = \sum_r(x*h)[n+rN]$. Keduanya sama kalau $N \ge L + P - 1$, dengan $L$ dan $P$ panjang $x$ dan $h$. ¦ An $N$-point circular convolution is the ordinary one folded over: $(x\circledast h)[n] = \sum_r(x*h)[n+rN]$. The two agree if $N \ge L + P - 1$, where $L$ and $P$ are the lengths of $x$ and $h$.
. **Asumsi:** $L, P \le N$. ¦ **Assumption:** $L, P \le N$.
. $X[k]H[k]$ adalah cuplikan dari DTFT $x * h$ di $\frac{2\pi k}{N}$. Menurut materi sebelumnya, IDFT-nya adalah $x * h$ yang dilipat dengan periode $N$. Panjang $x*h$ adalah $L+P-1$, jadi nggak ada yang menumpuk kalau $N$ sebesar itu. $\blacksquare$ ¦ $X[k]H[k]$ samples the DTFT of $x * h$ at $\frac{2\pi k}{N}$. By the previous lesson its inverse DFT is $x * h$ folded with period $N$. The length of $x*h$ is $L+P-1$, so nothing overlaps if $N$ is that large. $\blacksquare$
. **Batas berlakunya:** kalau $N$ kurang, yang rusak hanya $L + P - 1 - N$ sampel **pertama**. Sisanya benar. Overlap-save memanfaatkan persis itu. ¦ **Where it stops:** if $N$ is too small, only the **first** $L + P - 1 - N$ samples are wrong. The rest are right. Overlap-save exploits exactly that.
}
{= Hitung $\{1,2,3,4\} \circledast \{1,1,1,0\}$ dengan $N = 4$, dan bandingkan dengan konvolusi biasa. ¦ Compute $\{1,2,3,4\} \circledast \{1,1,1,0\}$ with $N = 4$, and compare with ordinary convolution.
. Biasa: $\{1, 3, 6, 9, 7, 4\}$. Lipat dua yang terakhir ke depan: $\{1+7,\ 3+4,\ 6,\ 9\} = \{8, 7, 6, 9\}$. ¦ Ordinary: $\{1, 3, 6, 9, 7, 4\}$. Fold the last two back to the front: $\{1+7,\ 3+4,\ 6,\ 9\} = \{8, 7, 6, 9\}$.
. Cek lewat DFT: $X = \{10, -2+2j, -2, -2-2j\}$ dan $H = \{3, -j, 1, j\}$. $XH = \{30, 2+2j, -2, 2-2j\}$. Rata-ratanya $\frac{30+4-2}{4} = 8$ ✓. ¦ Check through the DFT: $X = \{10, -2+2j, -2, -2-2j\}$ and $H = \{3, -j, 1, j\}$. $XH = \{30, 2+2j, -2, 2-2j\}$. Their mean is $\frac{30+4-2}{4} = 8$ ✓.
}
# Sinyal yang nggak ada habisnya ¦ Signals that never end
. Mikrofon nggak memberi sinyal sepanjang $L$. Potong jadi blok, dan ada dua cara menyambung hasilnya: ¦ A microphone does not deliver a signal of length $L$. Cut it into blocks, and there are two ways to join the results:
* **Overlap-add:** blok sepanjang $N-P+1$ ditambah nol. Ekor tiap hasil ($P-1$ sampel) **dijumlahkan** ke blok berikutnya. ¦ **Overlap-add:** blocks of length $N-P+1$ padded with zeros. The tail of each result ($P-1$ samples) is **added** to the next block.
* **Overlap-save:** blok sepanjang $N$ yang saling menumpuk $P-1$ sampel. $P-1$ keluaran pertama rusak karena terlipat, jadi **dibuang**. ¦ **Overlap-save:** blocks of length $N$ that overlap by $P-1$ samples. The first $P-1$ outputs are spoiled by folding, so they are **discarded**.
$ tumpang.py
> tumpang
{= Gema 3 detik pada 48 kHz: $P = 144\,000$. Berapa perkalian kompleks per sampel dengan $N = 2^{20}$? Apa yang jadi masalah? ¦ A 3-second reverb at 48 kHz: $P = 144\,000$. How many complex multiplications per sample with $N = 2^{20}$? What becomes the problem?
. Tiap blok butuh FFT, perkalian, dan IFFT ($H$ dihitung sekali saja): $2\cdot\frac N2\log_2N + N = N(\log_2N + 1)$. Yang berguna $N - P + 1$ sampel: ¦ Each block needs an FFT, a product and an inverse FFT ($H$ is computed only once): $2\cdot\frac N2\log_2N + N = N(\log_2N + 1)$. Useful samples: $N - P + 1$:
= \frac{N(\log_2N+1)}{N-P+1} = \frac{1\,048\,576\cdot21}{904\,577} = 24.3
. Dibanding 144 000 secara langsung: ribuan kali lebih murah. Masalahnya **tunda**: harus menunggu 904 577 sampel, hampir 19 detik. Untuk panggung, $h$ dipotong jadi bagian-bagian: yang awal dengan blok kecil, yang belakang dengan blok besar. ¦ Compared with 144,000 directly: thousands of times cheaper. The problem is **delay**: you must wait for 904,577 samples, almost 19 seconds. For live use $h$ is cut into parts: the beginning in small blocks, the tail in large ones.
}
# Tantangan ¦ Challenges
{ Mulai panjang filter berapa cara FFT menang? Hitung untuk $P = 33$ dengan $N$ terbaik, dalam perkalian real. ¦ From what filter length does the FFT way win? Work it out for $P = 33$ with the best $N$, in real multiplications.
. $\frac{N(\log_2N+1)}{N-32}$: $N = 128$ memberi 10.67, $N = 256$ memberi 10.29, $N = 512$ memberi 10.67. Terbaik di 256. ¦ $\frac{N(\log_2N+1)}{N-32}$: $N = 128$ gives 10.67, $N = 256$ gives 10.29, $N = 512$ gives 10.67. The best is 256.
. Satu perkalian kompleks adalah 4 perkalian real: 41 per sampel. Tapi dua blok sinyal real bisa dimasukkan sekaligus ke bagian real dan imajiner, jadi $\approx 21$. Langsung: 33, atau 17 kalau $h$ simetris. Jadi titik impasnya sekitar $P \approx 20$ sampai $50$, dan di bawah itu cara langsung lebih cepat. ¦ One complex multiplication is 4 real ones: 41 per sample. But two blocks of a real signal can go in at once as real and imaginary parts, so $\approx 21$. Directly: 33, or 17 if $h$ is symmetric. So the break-even lies around $P \approx 20$ to $50$, and below it the direct way is faster.
}
{ Di OFDM pemancar mengirim IDFT dari data, didahului salinan $G$ sampel **terakhirnya** (awalan siklik). Buktikan bahwa kanal dengan panjang $\le G + 1$ hanya mengalikan tiap data dengan satu bilangan. ¦ In OFDM the transmitter sends the inverse DFT of the data, preceded by a copy of its **last** $G$ samples (the cyclic prefix). Prove that a channel of length $\le G + 1$ merely multiplies each data symbol by one number.
. Penerima membuang $G$ sampel pertama. Untuk $n \ge 0$ (setelah awalan), $y[n] = \sum_{m=0}^{G}h[m]\,x[n-m]$, dan $x[-i] = x[N-i]$ karena awalannya. Jadi $y = x \circledast h$ persis. ¦ The receiver discards the first $G$ samples. For $n \ge 0$ (after the prefix), $y[n] = \sum_{m=0}^{G}h[m]\,x[n-m]$, and $x[-i] = x[N-i]$ thanks to the prefix. So $y = x \circledast h$ exactly.
. DFT-nya $Y[k] = H[k]X[k]$. $\blacksquare$ Gema yang rumit jadi satu pembagian per nada. Itu sebabnya Wi-Fi dan 5G memakainya. ¦ Its DFT is $Y[k] = H[k]X[k]$. $\blacksquare$ A complicated echo becomes one division per tone. That is why Wi-Fi and 5G use it.
}
{ $y = x \circledast h$ dan $h$ diketahui. Kapan $x$ bisa dipulihkan? Cari contoh $h$ dengan $N = 4$ yang nggak bisa. ¦ $y = x \circledast h$ and $h$ is known. When can $x$ be recovered? Find an $h$ with $N = 4$ for which it cannot.
. $X[k] = \frac{Y[k]}{H[k]}$, jadi syaratnya $H[k] \ne 0$ untuk semua $k$. ¦ $X[k] = \frac{Y[k]}{H[k]}$, so the condition is $H[k] \ne 0$ for all $k$.
. $h = \{1, 1, 0, 0\}$: $H[2] = 1 - 1 = 0$. Komponen $\{1,-1,1,-1\}$ hilang tanpa jejak. Dengan $N = 5$ filter yang sama bisa dibalik, karena $-1$ bukan akar kelima dari 1. ¦ $h = \{1, 1, 0, 0\}$: $H[2] = 1 - 1 = 0$. The component $\{1,-1,1,-1\}$ vanishes without trace. With $N = 5$ the same filter is invertible, because $-1$ is not a fifth root of unity.
}
? $x$ sepanjang 100, $h$ sepanjang 20. $N$ terkecil supaya konvolusi melingkar = biasa? ¦ $x$ has length 100, $h$ length 20. The smallest $N$ for circular = ordinary convolution?
+ 119
- 120
- 100
- 128
^ $L + P - 1$. Di praktik orang memakai 128. ¦ $L + P - 1$. In practice people use 128.
? $\{1, 0, 0, 0\} \circledast \{5, 6, 7, 8\}$?
+ $\{5, 6, 7, 8\}$
- $\{26, 0, 0, 0\}$
- $\{8, 5, 6, 7\}$
- $\{5, 0, 0, 0\}$
^ $\delta$ adalah identitas di konvolusi melingkar juga. ¦ $\delta$ is the identity for circular convolution too.
? $\{0, 1, 0, 0\} \circledast \{5, 6, 7, 8\}$?
+ $\{8, 5, 6, 7\}$
- $\{0, 5, 6, 7\}$
- $\{6, 7, 8, 5\}$
- $\{0, 6, 0, 0\}$
^ Tunda melingkar: yang jatuh di ujung masuk lagi dari depan. ¦ A circular delay: what falls off the end re-enters at the front.
? Overlap-save, $N = 1024$, $P = 101$. Berapa sampel baru per blok? ¦ Overlap-save, $N = 1024$, $P = 101$. How many new samples per block?
+ 924
- 1024
- 923
- 823
^ $N - P + 1$.
? Di overlap-save, kenapa $P-1$ keluaran pertama dibuang? ¦ In overlap-save, why are the first $P-1$ outputs dropped?
+ Isinya tercampur ujung blok yang terlipat ¦ They are mixed with the folded end of the block
- Filternya belum stabil ¦ The filter has not settled
- Untuk mengurangi derau ¦ To reduce noise
- FFT nggak akurat di ujung ¦ The FFT is inaccurate at the ends
^ Lihat batas berlakunya bukti kedua. ¦ See where the second proof stops.
? Awalan siklik OFDM harus lebih panjang dari... ¦ The OFDM cyclic prefix must be longer than...
+ Gema terpanjang kanal ¦ The channel's longest echo
- Ukuran FFT ¦ The FFT size
- Periode pembawa ¦ The carrier period
- Jumlah nada ¦ The number of tones
^ Kalau nggak, simbol sebelumnya bocor ke yang sekarang. ¦ Otherwise the previous symbol leaks into this one.
`),

lesson('fft-dit', 'fft', 'FFT radix-2 ¦ The radix-2 FFT', 'Satu juta perkalian jadi lima ribu, tanpa perkiraan apa pun. ¦ A million multiplications become five thousand, with no approximation at all.', String.raw`
. DFT langsung butuh $N^2$ perkalian. Untuk satu detik audio itu dua miliar. FFT menghitung angka yang **sama persis** dengan memakai ulang hasil antara. Cooley dan Tukey menerbitkannya di tahun 1965. Gauss ternyata sudah menulisnya sekitar 1805, untuk menghitung orbit asteroid. ¦ A direct DFT takes $N^2$ multiplications. For one second of audio that is two billion. The FFT computes **exactly the same** numbers by reusing intermediate results. Cooley and Tukey published it in 1965. Gauss, it turned out, had written it down around 1805, to compute asteroid orbits.
# Genap dan ganjil ¦ Even and odd
{! Untuk $N$ genap, dengan $G$ dan $H$ DFT $\frac N2$ titik dari sampel bernomor genap dan ganjil: $X[k] = G[k] + W_N^kH[k]$ dan $X[k+\frac N2] = G[k] - W_N^kH[k]$ untuk $0 \le k < \frac N2$. ¦ For even $N$, with $G$ and $H$ the $\frac N2$-point DFTs of the even- and odd-numbered samples: $X[k] = G[k] + W_N^kH[k]$ and $X[k+\frac N2] = G[k] - W_N^kH[k]$ for $0 \le k < \frac N2$.
. **Asumsi:** hanya $N$ genap. ¦ **Assumption:** only that $N$ is even.
= X[k] = \sum_{r=0}^{N/2-1}x[2r]\,W_N^{2rk} + \sum_{r=0}^{N/2-1}x[2r+1]\,W_N^{(2r+1)k}
. $W_N^2 = e^{-j4\pi/N} = W_{N/2}$, jadi keduanya DFT setengah ukuran dan $W_N^k$ keluar dari yang kedua. Untuk $k + \frac N2$: $G$ dan $H$ periodik dengan periode $\frac N2$, dan $W_N^{k+N/2} = W_N^k\cdot e^{-j\pi} = -W_N^k$. $\blacksquare$ ¦ $W_N^2 = e^{-j4\pi/N} = W_{N/2}$, so both are half-size DFTs and $W_N^k$ comes out of the second. For $k + \frac N2$: $G$ and $H$ are periodic with period $\frac N2$, and $W_N^{k+N/2} = W_N^k\cdot e^{-j\pi} = -W_N^k$. $\blacksquare$
. **Batas berlakunya:** satu perkalian menghasilkan **dua** keluaran. Operasi $(a, b) \to (a + Wb,\ a - Wb)$ disebut **kupu-kupu**, dari bentuk gambarnya. ¦ **Where it stops:** one multiplication serves **two** outputs. The operation $(a, b) \to (a + Wb,\ a - Wb)$ is called a **butterfly**, after its shape.
}
{! Kalau $N = 2^\nu$, FFT butuh $\frac N2\log_2N$ perkalian dan $N\log_2N$ penjumlahan kompleks. ¦ If $N = 2^\nu$, the FFT takes $\frac N2\log_2N$ complex multiplications and $N\log_2N$ complex additions.
. **Asumsi:** tiap kupu-kupu dihitung satu perkalian, termasuk yang $W = 1$. ¦ **Assumption:** each butterfly counts as one multiplication, including those with $W = 1$.
. Misalkan $T(N)$ jumlah perkaliannya. $T(N) = 2T(\frac N2) + \frac N2$ dan $T(1) = 0$. Bagi $N$: $\frac{T(N)}{N} = \frac{T(N/2)}{N/2} + \frac12$. Tiap pembagian dua menambah $\tfrac12$, dan ada $\log_2N$ pembagian. $\blacksquare$ Tiap kupu-kupu punya dua penjumlahan. ¦ Let $T(N)$ be the number of multiplications. $T(N) = 2T(\frac N2) + \frac N2$ and $T(1) = 0$. Divide by $N$: $\frac{T(N)}{N} = \frac{T(N/2)}{N/2} + \frac12$. Every halving adds $\tfrac12$, and there are $\log_2N$ halvings. $\blacksquare$ Each butterfly has two additions.
. **Batas berlakunya:** ini jumlah operasi, bukan waktu. Untuk $N$ besar yang lambat adalah memori: tahap-tahap akhir melompat jauh dan keluar dari cache. ¦ **Where it stops:** this counts operations, not time. For large $N$ memory is the slow part: the last stages jump far and fall out of the cache.
}
| $N$ | $N^2$ | $\frac N2\log_2N$ | Rasio ¦ Ratio
| 64 | 4 096 | 192 | 21
| 1 024 | 1 048 576 | 5 120 | 205
| 65 536 | $4.3\times10^9$ | 524 288 | 8 192
@ kupu-kupu FFT 8 titik: tiga tahap, masing-masing empat kupu-kupu. Masukannya diacak, keluarannya urut. Angka di garis adalah pangkat $W_8$. ¦ An 8-point FFT: three stages of four butterflies each. The input is shuffled, the output is in order. The numbers on the lines are powers of $W_8$.
# Urutan yang dibalik bitnya ¦ Bit-reversed order
{! Setelah semua pemisahan genap-ganjil, sampel $n$ berada di posisi yang bit-bitnya dibaca terbalik. ¦ After all the even-odd splits, sample $n$ sits at the position whose bits read backwards.
. **Asumsi:** $N = 2^\nu$, dan bagian genap selalu ditaruh di atas. ¦ **Assumption:** $N = 2^\nu$, with the even part always placed on top.
. Pemisahan pertama melihat bit **terakhir** $n$: 0 ke paruh atas, 1 ke paruh bawah. Jadi bit terakhir $n$ menjadi bit **pertama** posisinya. Di dalam tiap paruh, nomor barunya $\lfloor n/2\rfloor$, yaitu bit yang tersisa. Ulangi: bit kedua dari belakang menjadi bit kedua dari depan, dan seterusnya. $\blacksquare$ ¦ The first split looks at the **last** bit of $n$: 0 goes to the upper half, 1 to the lower. So the last bit of $n$ becomes the **first** bit of its position. Inside each half the new number is $\lfloor n/2\rfloor$, the remaining bits. Repeat: the second-last bit becomes the second bit, and so on. $\blacksquare$
. **Batas berlakunya:** membalik dua kali kembali semula, jadi pengacakannya hanya pertukaran pasangan dan bisa dilakukan di tempat. Seluruh FFT hanya butuh memori sebesar datanya. ¦ **Where it stops:** reversing twice restores the order, so the shuffle is just swaps of pairs and can be done in place. The whole FFT needs only as much memory as the data.
}
. Untuk $N = 8$: $0, 4, 2, 6, 1, 5, 3, 7$. Program ini FFT lengkap dalam dua puluhan baris, dicek terhadap DFT langsung. ¦ For $N = 8$: $0, 4, 2, 6, 1, 5, 3, 7$. This program is a complete FFT in some twenty lines, checked against the direct DFT.
$ fft.py
> fft
{= Hitung FFT dari $\{1,2,3,4\}$ tahap demi tahap. ¦ Work out the FFT of $\{1,2,3,4\}$ stage by stage.
. Urutan terbalik: $\{1, 3, 2, 4\}$. **Tahap 1** ($W = 1$): $(1+3,\ 1-3) = (4, -2)$ dan $(2+4,\ 2-4) = (6, -2)$. ¦ Reversed order: $\{1, 3, 2, 4\}$. **Stage 1** ($W = 1$): $(1+3,\ 1-3) = (4, -2)$ and $(2+4,\ 2-4) = (6, -2)$.
. **Tahap 2** ($W_4^0 = 1$, $W_4^1 = -j$): $X[0], X[2] = 4 \pm 6 = 10, -2$. $X[1], X[3] = -2 \pm (-j)(-2) = -2 \pm 2j$. ¦ **Stage 2** ($W_4^0 = 1$, $W_4^1 = -j$): $X[0], X[2] = 4 \pm 6 = 10, -2$. $X[1], X[3] = -2 \pm (-j)(-2) = -2 \pm 2j$.
. Sama dengan keluaran program dan hitungan langsung di materi DFT ✓. Nggak ada satu pun perkalian sungguhan. ¦ The same as the program's output and the direct calculation in the DFT lesson ✓. Not one true multiplication was needed.
}
{= Radar mengumpulkan 4096 sampel tiap 1 ms dan harus menghitung spektrumnya sebelum blok berikutnya. Berapa kupu-kupu per detik, dan berapa kupu-kupu paralel di FPGA 200 MHz? ¦ A radar collects 4096 samples every 1 ms and must compute their spectrum before the next block. How many butterflies per second, and how many in parallel on a 200 MHz FPGA?
. $\frac{4096}{2}\cdot12 = 24\,576$ per blok, 24.6 juta per detik. Satu kupu-kupu yang selesai tiap clock sudah memberi 200 juta: cukup satu, dengan sisa 8 kali. DFT langsung butuh $1.7\times10^{10}$ perkalian per detik, 84 pengali kompleks yang bekerja tanpa henti. ¦ $\frac{4096}{2}\cdot12 = 24\,576$ per block, 24.6 million per second. One butterfly finished every clock already gives 200 million: one is enough, with a factor 8 to spare. A direct DFT needs $1.7\times10^{10}$ multiplications per second, 84 complex multipliers working non-stop.
}
# Tantangan ¦ Challenges
{ Berapa perkalian yang benar-benar perlu di FFT 8 titik, kalau $\pm1$ dan $\pm j$ gratis? Buat rumus untuk $N = 2^\nu$. ¦ How many multiplications does an 8-point FFT really need if $\pm1$ and $\pm j$ are free? Find a formula for $N = 2^\nu$.
. Tahap dengan setengah ukuran $m$ punya $\frac{N}{2m}$ grup, dan tiap grup memakai $W_{2m}^0, \dots, W_{2m}^{m-1}$ sekali. $W^0 = 1$ ada satu per grup: totalnya $\sum\frac{N}{2m} = N - 1$. $W = -j$ ada satu per grup kalau $m \ge 2$: totalnya $\frac N2 - 1$. ¦ The stage with half-size $m$ has $\frac{N}{2m}$ groups, each using $W_{2m}^0, \dots, W_{2m}^{m-1}$ once. $W^0 = 1$ occurs once per group: $\sum\frac{N}{2m} = N - 1$ in total. $W = -j$ occurs once per group when $m \ge 2$: $\frac N2 - 1$ in total.
= \frac N2\log_2N - \frac{3N}{2} + 2
. $N = 8$: $12 - 12 + 2 = 2$, yaitu $W_8^1$ dan $W_8^3$. Keduanya $\frac{\pm1-j}{\sqrt2}$, jadi hanya dua perkalian real masing-masing. ¦ $N = 8$: $12 - 12 + 2 = 2$, namely $W_8^1$ and $W_8^3$. Both are $\frac{\pm1-j}{\sqrt2}$, so just two real multiplications each.
}
{ Kalikan dua bilangan bulat dengan sejuta digit. Kenapa FFT menolong, dan apa yang harus dijaga? ¦ Multiply two integers of a million digits. Why does the FFT help, and what must you watch?
. Digitnya koefisien polinom di 10, dan mengalikan polinom adalah konvolusi. Tambah nol sampai $N = 2^{21}$, kalikan DFT-nya, balik, lalu urus simpanan (carry). $O(N\log N)$ dibanding $10^{12}$ perkalian digit. ¦ The digits are coefficients of a polynomial in 10, and multiplying polynomials is convolution. Pad to $N = 2^{21}$, multiply the DFTs, invert, then handle the carries. $O(N\log N)$ instead of $10^{12}$ digit products.
. **Pembulatan:** nilai sebenarnya bulat, sampai $81\times10^6$, jadi galatnya harus di bawah $\tfrac12$. Presisi ganda (16 digit) masih cukup di sini. Untuk yang lebih besar orang memakai akar satuan di bilangan bulat modulo prima, yang nggak punya galat sama sekali. ¦ **Rounding:** the true values are whole numbers up to $81\times10^6$, so the error must stay below $\tfrac12$. Double precision (16 digits) is still enough here. For larger sizes people use roots of unity among integers modulo a prime, which have no error at all.
}
{ Kamu hanya butuh $X[0]$ sampai $X[7]$ dari $N = 1024$. Bisakah FFT dipangkas, dan berapa biayanya? ¦ You need only $X[0]$ to $X[7]$ out of $N = 1024$. Can the FFT be pruned, and at what cost?
. Mundur dari akhir: 8 keluaran di tahap terakhir butuh 8 kupu-kupu. Mereka memakai $G[0..7]$ dan $H[0..7]$: 16 kupu-kupu di tahap sebelumnya. Dan seterusnya dua kali lipat, sampai tahapnya penuh (512). ¦ Work backwards from the end: 8 outputs in the last stage need 8 butterflies. They use $G[0..7]$ and $H[0..7]$: 16 butterflies in the stage before. And so on, doubling until a stage is full (512).
. $8 + 16 + 32 + 64 + 128 + 256 + 512 = 1016$, lalu tiga tahap penuh: $3\cdot512 = 1536$. Totalnya 2552, separuh dari 5120. Langsung: $8\cdot1024 = 8192$. Hemat, tapi jauh dari 128 kali. ¦ $8 + 16 + 32 + 64 + 128 + 256 + 512 = 1016$, then three full stages: $3\cdot512 = 1536$. In total 2552, half of 5120. Directly: $8\cdot1024 = 8192$. A saving, but nowhere near a factor of 128.
}
? Berapa perkalian kupu-kupu untuk $N = 256$? ¦ How many butterfly multiplications for $N = 256$?
+ 1024
- 2048
- 65536
- 256
^ $128\times8$.
? Di urutan bit terbalik 16 titik, di posisi berapa sampel 3? ¦ In 16-point bit-reversed order, where does sample 3 go?
+ 12
- 6
- 13
- 3
^ $0011 \to 1100$.
? FFT dibanding DFT, hasilnya... ¦ Compared with the DFT, the FFT's result is...
+ Sama persis (kecuali galat pembulatan) ¦ Exactly the same (apart from rounding)
- Perkiraan yang baik ¦ A good approximation
- Hanya benar untuk sinyal periodik ¦ Correct only for periodic signals
- Lebih halus ¦ Smoother
^ FFT adalah cara menghitung, bukan transformasi lain. ¦ The FFT is a way of computing, not another transform.
? $N$ digandakan. Waktu FFT kira-kira... ¦ $N$ doubles. The FFT time becomes about...
+ Sedikit lebih dari 2 kali ¦ A little over 2 times
- 4 kali ¦ 4 times
- 2 kali tepat ¦ Exactly 2 times
- Naik satu tahap saja ¦ Just one more stage
^ $\frac{2N\log_2(2N)}{N\log_2N} = 2\left(1 + \frac{1}{\log_2N}\right)$.
? $W_8^5 = $?
+ $-W_8^1$
- $W_8^1$
- $W_8^3$
- $-j$
^ $W_8^4 = -1$.
? Keluaran atas kupu-kupu terakhir untuk $k = 0$ adalah... ¦ The upper output of the last butterfly for $k = 0$ is...
+ Jumlah semua sampel ¦ The sum of all samples
- $x[0]$
- Rata-rata sampel ¦ The mean of the samples
- Selisih genap dan ganjil ¦ The difference of evens and odds
^ $X[0] = G[0] + H[0]$. Selisihnya adalah $X[N/2]$. ¦ $X[0] = G[0] + H[0]$. The difference is $X[N/2]$.
`),

lesson('fft-dif', 'fft', 'Bentuk lain FFT dan IFFT ¦ Other FFTs and the inverse', 'Decimation in frequency, radix-4, dan apa yang dilakukan kalau N bukan pangkat dua. ¦ Decimation in frequency, radix-4, and what to do when N is not a power of two.', String.raw`
. Di materi sebelumnya kita memisahkan **waktu** jadi genap dan ganjil. Memisahkan **frekuensi** memberi algoritma kedua dengan biaya yang sama, dan urutan kerja yang terbalik. ¦ In the previous lesson we split **time** into even and odd. Splitting **frequency** gives a second algorithm with the same cost and the work in reverse order.
# Decimation in frequency ¦ Decimation in frequency
{! Untuk $N$ genap, $X[2r]$ adalah DFT $\frac N2$ titik dari $x[n] + x[n+\frac N2]$, dan $X[2r+1]$ dari $\left(x[n] - x[n+\frac N2]\right)W_N^n$. ¦ For even $N$, $X[2r]$ is the $\frac N2$-point DFT of $x[n] + x[n+\frac N2]$, and $X[2r+1]$ that of $\left(x[n] - x[n+\frac N2]\right)W_N^n$.
. **Asumsi:** hanya $N$ genap. ¦ **Assumption:** only that $N$ is even.
. Bagi jumlahnya jadi paruh pertama dan kedua, dan pakai $W_N^{kN/2} = (-1)^k$: ¦ Split the sum into first and second halves, and use $W_N^{kN/2} = (-1)^k$:
= X[k] = \sum_{n=0}^{N/2-1}\left(x[n] + (-1)^kx[n+\tfrac N2]\right)W_N^{kn}
. $k = 2r$: $W_N^{2rn} = W_{N/2}^{rn}$. $k = 2r+1$: $W_N^{(2r+1)n} = W_N^nW_{N/2}^{rn}$. $\blacksquare$ ¦ $k = 2r$: $W_N^{2rn} = W_{N/2}^{rn}$. $k = 2r+1$: $W_N^{(2r+1)n} = W_N^nW_{N/2}^{rn}$. $\blacksquare$
. **Batas berlakunya:** kupu-kupunya $(a, b) \to (a+b,\ (a-b)W)$: kalikan **setelah** mengurangi. Masukannya urut dan **keluarannya** yang terbalik bitnya. ¦ **Where it stops:** the butterfly is $(a, b) \to (a+b,\ (a-b)W)$: multiply **after** subtracting. The input is in order and the **output** is bit-reversed.
}
. Kegunaannya: untuk konvolusi cepat, pakai DIF untuk maju dan DIT untuk balik. Perkalian titik demi titik nggak peduli urutan, jadi pengacakan bitnya nggak perlu sama sekali. ¦ What it is good for: in fast convolution, use DIF forwards and DIT backwards. Pointwise multiplication does not care about order, so no bit reversal is needed at all.
{= Kenapa DIF adalah DIT yang dibalik? Pakai matriks. ¦ Why is DIF simply DIT turned around? Use matrices.
. DIT adalah faktorisasi $F = B_\nu\cdots B_2B_1P$: pengacakan $P$, lalu tahap demi tahap. $F$ simetris ($W^{kn} = W^{nk}$), jadi ¦ DIT is the factorisation $F = B_\nu\cdots B_2B_1P$: the shuffle $P$, then stage after stage. $F$ is symmetric ($W^{kn} = W^{nk}$), so
= F = F^T = P^TB_1^TB_2^T\cdots B_\nu^T
. Itu tahap-tahap terbalik dengan pengacakan di akhir: DIF. Kupu-kupunya ikut ditranspos, $\begin{pmatrix}1 & W\\1 & -W\end{pmatrix}^T = \begin{pmatrix}1 & 1\\W & -W\end{pmatrix}$, persis $(a+b,\ (a-b)W)$ ✓. Ini transposisi dari materi Struktur filter lagi. ¦ These are the stages reversed with the shuffle at the end: DIF. The butterfly is transposed too, $\begin{pmatrix}1 & W\\1 & -W\end{pmatrix}^T = \begin{pmatrix}1 & 1\\W & -W\end{pmatrix}$, exactly $(a+b,\ (a-b)W)$ ✓. This is the transposition from the Filter structures lesson again.
}
# IFFT dari FFT ¦ The inverse from the forward
{! $\mathrm{IDFT}\{X\} = \frac1N\overline{\mathrm{DFT}\{\overline X\}}$. Jadi satu program cukup untuk dua arah. ¦ $\mathrm{IDFT}\{X\} = \frac1N\overline{\mathrm{DFT}\{\overline X\}}$. So one program serves both directions.
. **Asumsi:** nggak ada. ¦ **Assumption:** none.
= \overline{\sum_k\overline{X[k]}\,W_N^{kn}} = \sum_kX[k]\,W_N^{-kn} = N\,x[n] \qquad\blacksquare
. **Batas berlakunya:** kalau program FFT-nya menerima bagian real dan imajiner sebagai dua larik terpisah, konjugat pun nggak perlu: tukar saja kedua larik itu di masukan dan di keluaran (lihat tantangan). ¦ **Where it stops:** if the FFT routine takes real and imaginary parts as two separate arrays, not even the conjugates are needed: just swap the two arrays at the input and at the output (see the challenge).
}
# N yang bukan pangkat dua ¦ When N is not a power of two
{! Kalau $N = N_1N_2$, DFT $N$ titik bisa dibuat dari $N_1$ DFT ukuran $N_2$, $N$ perkalian, dan $N_2$ DFT ukuran $N_1$. ¦ If $N = N_1N_2$, an $N$-point DFT can be built from $N_1$ DFTs of size $N_2$, $N$ multiplications, and $N_2$ DFTs of size $N_1$.
. **Asumsi:** $N_1, N_2 > 1$ bulat, nggak harus prima atau relatif prima. ¦ **Assumption:** $N_1, N_2 > 1$ whole, not necessarily prime or coprime.
. Tulis $n = N_1n_2 + n_1$ dan $k = k_2 + N_2k_1$, dengan $0 \le n_1, k_1 < N_1$ dan $0 \le n_2, k_2 < N_2$. Tiap $n$ dan $k$ muncul tepat sekali. Pangkatnya: ¦ Write $n = N_1n_2 + n_1$ and $k = k_2 + N_2k_1$, with $0 \le n_1, k_1 < N_1$ and $0 \le n_2, k_2 < N_2$. Every $n$ and $k$ occurs exactly once. The exponent:
= nk = N_1n_2k_2 + N\,n_2k_1 + n_1k_2 + N_2n_1k_1
= X[k_2 + N_2k_1] = \sum_{n_1}\left[W_N^{n_1k_2}\left(\sum_{n_2}x[N_1n_2+n_1]\,W_{N_2}^{n_2k_2}\right)\right]W_{N_1}^{n_1k_1}
. karena $W_N^{N} = 1$, $W_N^{N_1} = W_{N_2}$, dan $W_N^{N_2} = W_{N_1}$. $\blacksquare$ ¦ because $W_N^{N} = 1$, $W_N^{N_1} = W_{N_2}$ and $W_N^{N_2} = W_{N_1}$. $\blacksquare$
. **Batas berlakunya:** biayanya $N(N_1 + N_2 + 1)$, dan kalau diulang kira-kira $N\sum p_i$ untuk faktor prima $p_i$. Untuk $N$ **prima** nggak ada yang bisa dibagi. Transformasi chirp di materi 13 menyelesaikan kasus itu. ¦ **Where it stops:** the cost is $N(N_1 + N_2 + 1)$, and applied repeatedly roughly $N\sum p_i$ for the prime factors $p_i$. For **prime** $N$ there is nothing to split. The chirp transform in lesson 13 handles that case.
}
{= Radix-4: ambil $N_1 = 4$ di setiap tahap. Berapa perkalian yang dihemat dari radix-2 untuk $N = 1024$? ¦ Radix-4: take $N_1 = 4$ at every stage. How many multiplications does it save over radix-2 for $N = 1024$?
. DFT 4 titik hanya memakai $\pm1, \pm j$: nol perkalian. Yang tersisa perkalian putar: 3 per kupu-kupu (yang $n_1 = 0$ selalu 1). $\frac N4$ kupu-kupu per tahap dan $\log_4N = \frac12\log_2N$ tahap: ¦ A 4-point DFT uses only $\pm1, \pm j$: no multiplications. What remains are the twiddles: 3 per butterfly ($n_1 = 0$ is always 1). $\frac N4$ butterflies per stage and $\log_4N = \frac12\log_2N$ stages:
= \frac34N\cdot\tfrac12\log_2N = \frac38N\log_2N
. $N = 1024$: 3840 dibanding 5120, hemat 25%. Penjumlahannya sama. Karena itu FFT di perangkat keras sering memakai radix-4 atau $2^2$. ¦ $N = 1024$: 3840 against 5120, a saving of 25%. The additions are the same. That is why hardware FFTs often use radix-4 or radix-$2^2$.
}
# Tantangan ¦ Challenges
{ Buktikan cara menukar larik: kalau $\mathrm{FFT}(re, im)$ menghitung maju di tempat, maka $\mathrm{FFT}(im, re)$ menghitung balik (tanpa $\frac1N$). ¦ Prove the array-swap trick: if $\mathrm{FFT}(re, im)$ computes the forward transform in place, then $\mathrm{FFT}(im, re)$ computes the inverse (without $\frac1N$).
. Menukar bagian real dan imajiner: $a + jb \to b + ja = j\overline{(a+jb)}$. Jadi masukannya $j\overline X$. Karena linear, keluarannya $j\,\mathrm{DFT}\{\overline X\} = j\,\overline{Nx}$. ¦ Swapping real and imaginary parts: $a + jb \to b + ja = j\overline{(a+jb)}$. So the input is $j\overline X$. By linearity the output is $j\,\mathrm{DFT}\{\overline X\} = j\,\overline{Nx}$.
. Hasilnya dibaca dengan larik yang tertukar juga: $j\overline{(j\overline{Nx})} = j\cdot(-j)\,Nx = Nx$. $\blacksquare$ ¦ The result is read with the arrays swapped too: $j\overline{(j\overline{Nx})} = j\cdot(-j)\,Nx = Nx$. $\blacksquare$
}
{ Hitung DFT 6 titik dari $\{1, 0, 2, 0, 3, 0\}$ tanpa mengalikan apa pun selain dengan $W_3$. ¦ Compute the 6-point DFT of $\{1, 0, 2, 0, 3, 0\}$ without multiplying by anything other than $W_3$.
. Semua sampel ganjil nol, jadi $X[k] = G[k]$ dengan $G$ DFT 3 titik dari $\{1, 2, 3\}$, dan $X[k+3] = G[k]$. ¦ All odd samples are zero, so $X[k] = G[k]$ with $G$ the 3-point DFT of $\{1, 2, 3\}$, and $X[k+3] = G[k]$.
. $G[0] = 6$. $G[1] = 1 + 2W + 3W^2$ dengan $W = -\tfrac12 - j\tfrac{\sqrt3}{2}$: $1 - 1 - 1.5 + j(-\sqrt3 + 1.5\sqrt3) = -1.5 + j0.866$. $G[2]$ konjugatnya. ¦ $G[0] = 6$. $G[1] = 1 + 2W + 3W^2$ with $W = -\tfrac12 - j\tfrac{\sqrt3}{2}$: $1 - 1 - 1.5 + j(-\sqrt3 + 1.5\sqrt3) = -1.5 + j0.866$. $G[2]$ is its conjugate.
. $X = \{6,\ -1.5+j0.866,\ -1.5-j0.866\}$ diulang dua kali. Nol yang disisipkan memberi spektrum yang berulang: ekspansi, persis seperti di materi Mengubah laju sampling. ¦ $X = \{6,\ -1.5+j0.866,\ -1.5-j0.866\}$, repeated twice. Inserted zeros give a repeating spectrum: expansion, just as in the Changing the sampling rate lesson.
}
{ Untuk $N = 3\cdot2^m$, bandingkan memecah faktor 3 dulu atau menambah nol sampai pangkat dua berikutnya. ¦ For $N = 3\cdot2^m$, compare splitting off the factor 3 with padding to the next power of two.
. **Dipecah:** 3 FFT ukuran $2^m$ ditambah $2^m$ DFT 3 titik. DFT 3 titik butuh dua perkalian real-kompleks (bagian real dan imajiner $W_3$), ditambah 2 perkalian putar. Kira-kira $\frac N2\log_2\frac N3 + \frac N3\cdot3 = \frac N2\left(\log_2\frac N3 + 2\right)$. ¦ **Split:** 3 FFTs of size $2^m$ plus $2^m$ 3-point DFTs. A 3-point DFT needs two real-by-complex products (the real and imaginary parts of $W_3$), plus 2 twiddles. Roughly $\frac N2\log_2\frac N3 + \frac N3\cdot3 = \frac N2\left(\log_2\frac N3 + 2\right)$.
. **Ditambah nol:** ukuran $\frac{4N}{3}$: $\frac{2N}{3}\log_2\frac{4N}{3} = \frac{2N}{3}\left(\log_2\frac N3 + 2\right)$. ¦ **Padded:** size $\frac{4N}{3}$: $\frac{2N}{3}\log_2\frac{4N}{3} = \frac{2N}{3}\left(\log_2\frac N3 + 2\right)$.
. Memecah 25% lebih murah, **dan** memberi titik frekuensi yang benar. Padding menggeser titik-titiknya, jadi nggak boleh kalau yang dibutuhkan persis $\frac{kf_s}{N}$. LTE memakai $1536 = 3\cdot2^9$ karena alasan seperti ini. ¦ Splitting is 25% cheaper **and** gives the right frequency bins. Padding moves the bins, so it is not allowed when exactly $\frac{kf_s}{N}$ is needed. LTE uses $1536 = 3\cdot2^9$ for reasons like this.
}
? Di DIF, faktor $W$ dikalikan... ¦ In DIF the factor $W$ is multiplied...
+ Setelah pengurangan ¦ After the subtraction
- Sebelum penjumlahan ¦ Before the addition
- Hanya di tahap terakhir ¦ Only in the last stage
- Pada kedua keluaran ¦ Onto both outputs
^ $(a+b,\ (a-b)W)$.
? Gabungan DIF maju dan DIT balik di konvolusi cepat menghemat... ¦ Using forward DIF with inverse DIT in fast convolution saves...
+ Pengacakan bit ¦ The bit reversal
- Separuh perkalian ¦ Half the multiplications
- Satu FFT ¦ One FFT
- Padding nol ¦ Zero padding
^ Keluaran DIF dan masukan DIT sama-sama terbalik bitnya. ¦ DIF output and DIT input are both bit-reversed.
? Perkalian radix-4 untuk $N = 256$? ¦ Radix-4 multiplications for $N = 256$?
+ 768
- 1024
- 512
- 3072
^ $\frac38\cdot256\cdot8$.
? DFT 4 titik butuh berapa perkalian sungguhan? ¦ How many true multiplications does a 4-point DFT need?
+ 0
- 4
- 16
- 3
^ $\pm1$ dan $\pm j$ hanya menukar dan membalik tanda. ¦ $\pm1$ and $\pm j$ only swap parts and flip signs.
? $N = 1000 = 2^35^3$. Biaya kira-kira sebanding dengan... ¦ $N = 1000 = 2^35^3$. The cost is roughly proportional to...
+ $1000\,(2\cdot3 + 5\cdot3)$
- $1000^2$
- $1000\cdot2\cdot5$
- $1024$
^ $N\sum p_i = 21\,000$.
? $x = \mathrm{IDFT}\{X\}$ dan kamu hanya punya program DFT. Hitung... ¦ $x = \mathrm{IDFT}\{X\}$ and you only have a DFT routine. Compute...
+ $\frac1N\overline{\mathrm{DFT}\{\overline X\}}$
- $\frac1N\mathrm{DFT}\{X\}$
- $\overline{\mathrm{DFT}\{X\}}$
- $N\,\mathrm{DFT}\{\overline X\}$
^ $\frac1N\mathrm{DFT}\{X\}$ memberi $x[-n \bmod N]$, juga benar setelah dibalik. ¦ $\frac1N\mathrm{DFT}\{X\}$ gives $x[-n \bmod N]$, which is right too once reversed.
`),

lesson('fft-praktik', 'fft', 'FFT dalam praktik ¦ The FFT in practice', 'Masukan real, bilangan 16 bit, dan kenapa FFT di chip membagi dua di setiap tahap. ¦ Real input, 16-bit numbers, and why an FFT on a chip halves at every stage.', String.raw`
. FFT di buku memakai bilangan kompleks dengan presisi tak hingga. Di alat sungguhan masukannya real dan angkanya 16 bit. Keduanya butuh trik, dan yang kedua butuh kehati-hatian. ¦ Textbook FFTs use complex numbers of infinite precision. In real devices the input is real and the numbers have 16 bits. Both need tricks, and the second needs care.
# Dua sinyal real dalam satu FFT ¦ Two real signals in one FFT
{! Kalau $x$ dan $y$ real dan $z = x + jy$, maka $X[k] = \tfrac12\left(Z[k] + \overline{Z[N-k]}\right)$ dan $Y[k] = \tfrac{1}{2j}\left(Z[k] - \overline{Z[N-k]}\right)$. ¦ If $x$ and $y$ are real and $z = x + jy$, then $X[k] = \tfrac12\left(Z[k] + \overline{Z[N-k]}\right)$ and $Y[k] = \tfrac{1}{2j}\left(Z[k] - \overline{Z[N-k]}\right)$.
. **Asumsi:** $x$, $y$ real. Indeks dihitung modulo $N$, jadi $Z[N] = Z[0]$. ¦ **Assumption:** $x$, $y$ real. Indices are taken modulo $N$, so $Z[N] = Z[0]$.
. $Z = X + jY$ karena DFT linear. Untuk sinyal real $\overline{X[N-k]} = X[k]$, jadi $\overline{Z[N-k]} = X[k] - jY[k]$. Jumlahkan dan kurangkan. $\blacksquare$ ¦ $Z = X + jY$ because the DFT is linear. For real signals $\overline{X[N-k]} = X[k]$, so $\overline{Z[N-k]} = X[k] - jY[k]$. Add and subtract. $\blacksquare$
. **Batas berlakunya:** kalau $x$ jauh lebih lemah dari $y$, galat pembulatan $y$ bocor ke $X$. Seimbangkan dulu kekuatannya. ¦ **Where it stops:** if $x$ is much weaker than $y$, rounding errors of $y$ leak into $X$. Balance their levels first.
}
. Untuk **satu** sinyal real sepanjang $N$: taruh sampel genap di bagian real dan ganjil di bagian imajiner, jalankan FFT $\frac N2$ titik, pisahkan seperti di atas, lalu satu tahap kupu-kupu terakhir. Biayanya kira-kira separuh. ¦ For **one** real signal of length $N$: put the even samples in the real part and the odd ones in the imaginary part, run an $\frac N2$-point FFT, separate as above, then do one last butterfly stage. It costs about half.
{= $x = \{1,2,3,4\}$ dan $y = \{1,0,0,0\}$. Hitung kedua DFT dari satu DFT. ¦ $x = \{1,2,3,4\}$ and $y = \{1,0,0,0\}$. Get both DFTs from a single one.
. $z = \{1+j, 2, 3, 4\}$, $Z = \{10+j,\ -2+3j,\ -2+j,\ -2-j\}$. ¦ $z = \{1+j, 2, 3, 4\}$, $Z = \{10+j,\ -2+3j,\ -2+j,\ -2-j\}$.
. $k = 1$: $\overline{Z[3]} = -2 + j$. $X[1] = \tfrac12(-4 + 4j) = -2 + 2j$ ✓. $Y[1] = \tfrac{1}{2j}(2j) = 1$ ✓. $k = 0$: $X[0] = \mathrm{Re}\,Z[0] = 10$, $Y[0] = \mathrm{Im}\,Z[0] = 1$ ✓. ¦ $k = 1$: $\overline{Z[3]} = -2 + j$. $X[1] = \tfrac12(-4 + 4j) = -2 + 2j$ ✓. $Y[1] = \tfrac{1}{2j}(2j) = 1$ ✓. $k = 0$: $X[0] = \mathrm{Re}\,Z[0] = 10$, $Y[0] = \mathrm{Im}\,Z[0] = 1$ ✓.
}
# Angka yang membesar ¦ Numbers that grow
{! Di setiap tahap, besar terbesar $\max|X|$ naik paling banyak 2 kali, dan rata-rata kuadratnya tepat 2 kali. ¦ At each stage the largest magnitude $\max|X|$ grows by at most a factor 2, and the mean square by exactly 2.
. **Asumsi:** kupu-kupu tepat $(a+Wb,\ a-Wb)$ dengan $|W| = 1$, tanpa pembulatan. ¦ **Assumption:** exact butterflies $(a+Wb,\ a-Wb)$ with $|W| = 1$, no rounding.
= |a \pm Wb| \le |a| + |b| \le 2\max(|a|, |b|)
= |a+Wb|^2 + |a-Wb|^2 = 2|a|^2 + 2|b|^2
. Baris kedua adalah hukum jajar genjang. Jumlahkan untuk semua kupu-kupu di satu tahap. $\blacksquare$ ¦ The second line is the parallelogram law. Sum over all butterflies of a stage. $\blacksquare$
. **Batas berlakunya:** batas 2 per tahap untuk besar **kompleks**. Bagian real sendiri bisa naik $1 + \sqrt2 = 2.41$ kali: ambil $a = 1$, $b = 1 + j$, dan $W = \frac{1-j}{\sqrt2}$. Jadi masukan harus dijaga $|x| < 1$ sebagai bilangan kompleks, bukan tiap bagiannya. ¦ **Where it stops:** the limit 2 per stage is for **complex** magnitudes. The real part alone can grow $1 + \sqrt2 = 2.41$ times: take $a = 1$, $b = 1 + j$ and $W = \frac{1-j}{\sqrt2}$. So the input must satisfy $|x| < 1$ as a complex number, not part by part.
}
. Setelah $\nu$ tahap angkanya bisa $N$ kali lebih besar: 10 bit tambahan untuk $N = 1024$. Tiga pilihan: ¦ After $\nu$ stages numbers may be $N$ times larger: 10 extra bits for $N = 1024$. Three choices:
* **Bagi dua di setiap tahap.** Nggak pernah meluap, keluarannya $\frac{X}{N}$. Sederhana, tapi derau pembulatannya paling besar. ¦ **Halve at every stage.** Never overflows, output $\frac{X}{N}$. Simple, but with the most rounding noise.
* **Block floating point.** Bagi dua hanya kalau ada nilai yang hampir penuh, dan catat berapa kali. ¦ **Block floating point.** Halve only if some value is nearly full, and record how often.
* **Lebarkan bitnya** satu per tahap. Paling teliti, paling banyak memori. ¦ **Widen the word** by one bit per stage. Most precise, most memory.
$ titik_tetap.py
> titik_tetap
{= Di keluaran program, SNR turun sekitar 6 dB tiap $N$ naik 4 kali. Jelaskan. ¦ In the program's output the SNR drops by about 6 dB each time $N$ grows 4 times. Explain.
. Keluarannya $\frac XN$. Dayanya $\frac{1}{N^2}\cdot N\sigma_x^2 = \frac{\sigma_x^2}{N}$: turun 3 dB tiap $N$ digandakan. ¦ The output is $\frac XN$. Its power is $\frac{1}{N^2}\cdot N\sigma_x^2 = \frac{\sigma_x^2}{N}$: down 3 dB each time $N$ doubles.
. Derau: tiap tahap menambah daya $\sigma_q^2$ yang tetap. Tapi derau dari tahap-tahap awal dibagi dua amplitudonya (dayanya $\frac14$) dan dua derau bebas dijumlahkan (kali 2), jadi berkurang separuh per tahap. Jumlahnya $\sigma_q^2(1 + \tfrac12 + \tfrac14 + \dots) \le 2\sigma_q^2$: hampir tetap. ¦ Noise: each stage adds a fixed power $\sigma_q^2$. But noise from earlier stages has its amplitude halved (power $\frac14$) and two independent noises are added (times 2), so it halves per stage. The sum is $\sigma_q^2(1 + \tfrac12 + \tfrac14 + \dots) \le 2\sigma_q^2$: nearly constant.
. Jadi SNR $\propto \frac1N$: 3 dB per tahap, **setengah bit** ✓. Kalau pembagiannya semua dilakukan di masukan, deraunya nggak ikut mengecil dan SNR turun 6 dB per tahap. ¦ So SNR $\propto \frac1N$: 3 dB per stage, **half a bit** ✓. If all the scaling were done at the input, the noise would not shrink along the way and the SNR would fall 6 dB per stage.
}
# Tantangan ¦ Challenges
{ Turunkan rumus lengkap untuk FFT $N$ titik dari satu sinyal real lewat FFT $\frac N2$ titik, dan hitung biayanya untuk $N = 1024$. ¦ Derive the full formula for the $N$-point FFT of one real signal through an $\frac N2$-point FFT, and count its cost for $N = 1024$.
. $z[r] = x[2r] + jx[2r+1]$, $Z$ DFT $\frac N2$ titik. $G[k] = \tfrac12(Z[k] + \overline{Z[\frac N2-k]})$, $H[k] = \tfrac{1}{2j}(Z[k] - \overline{Z[\frac N2-k]})$, lalu $X[k] = G[k] + W_N^kH[k]$ untuk $0 \le k < \frac N2$ dan $X[\frac N2] = G[0] - H[0]$. ¦ $z[r] = x[2r] + jx[2r+1]$, $Z$ its $\frac N2$-point DFT. $G[k] = \tfrac12(Z[k] + \overline{Z[\frac N2-k]})$, $H[k] = \tfrac{1}{2j}(Z[k] - \overline{Z[\frac N2-k]})$, then $X[k] = G[k] + W_N^kH[k]$ for $0 \le k < \frac N2$ and $X[\frac N2] = G[0] - H[0]$.
. Biaya: $256\cdot9 = 2304$ di FFT, ditambah $\approx 256$ perkalian putar (pasangan $k$ dan $\frac N2-k$ berbagi satu). Totalnya 2560, tepat separuh dari 5120. ¦ Cost: $256\cdot9 = 2304$ in the FFT, plus $\approx 256$ twiddles (the pair $k$ and $\frac N2-k$ share one). In total 2560, exactly half of 5120.
}
{ Kupu-kupu dengan tiga perkalian: tunjukkan bahwa $(a+jb)(c+js)$ bisa dihitung dengan 3 perkalian real. Kapan itu berguna? ¦ A butterfly with three multiplications: show that $(a+jb)(c+js)$ can be computed with 3 real multiplications. When is that useful?
. $k_1 = c(a+b)$, $k_2 = a(s-c)$, $k_3 = b(c+s)$. Maka $k_1 - k_3 = ac - bs$ dan $k_1 + k_2 = bc + as$ ✓. $s-c$ dan $c+s$ disimpan di tabel. ¦ $k_1 = c(a+b)$, $k_2 = a(s-c)$, $k_3 = b(c+s)$. Then $k_1 - k_3 = ac - bs$ and $k_1 + k_2 = bc + as$ ✓. $s-c$ and $c+s$ are kept in a table.
. 3 perkalian dan 3 penjumlahan, bukan 4 dan 2. Di FPGA pengali itu blok yang terbatas, jadi hemat 25%. Di prosesor dengan perintah kali-tambah, cara biasa lebih cepat. ¦ 3 multiplications and 3 additions instead of 4 and 2. On an FPGA multipliers are scarce blocks, so this saves 25%. On a processor with multiply-add instructions the usual way is faster.
}
{ Bagaimana kamu menguji FFT di chip tanpa membandingkan setiap keluaran dengan program acuan? Beri tiga sifat yang harus dipenuhi. ¦ How do you test an FFT on a chip without comparing each output against a reference program? Give three properties it must satisfy.
. **Impuls** di $n_0$: keluarannya $W_N^{kn_0}$, besarnya semua sama. Ini menguji setiap faktor putar. **Eksponensial** di titik $k_0$: hanya satu keluaran yang bukan nol. **Parseval:** $\sum|x|^2 = \frac1N\sum|X|^2$ untuk masukan acak. **Linear:** $F(ax + y) = aF(x) + F(y)$. ¦ **An impulse** at $n_0$: the output is $W_N^{kn_0}$, all of equal magnitude. This exercises every twiddle factor. **An exponential** at bin $k_0$: only one nonzero output. **Parseval:** $\sum|x|^2 = \frac1N\sum|X|^2$ for random input. **Linearity:** $F(ax + y) = aF(x) + F(y)$.
. Semua $N$ impuls ditambah linearitas **membuktikan** FFT-nya benar, karena impuls adalah basis. Untuk aritmetika titik tetap, "sama" berarti dalam batas derau yang dihitung di atas. Sifat seperti ini jadi assertion di testbench: lihat [jalur Chip](#/chips). ¦ All $N$ impulses plus linearity **prove** the FFT correct, because impulses form a basis. In fixed point, "equal" means within the noise bound worked out above. Properties like these become assertions in a testbench: see the [Chip track](#/chips).
}
? Sinyal real, $N = 4096$. Berapa titik spektrum yang perlu disimpan? ¦ A real signal, $N = 4096$. How many spectrum bins need storing?
+ 2049
- 4096
- 2048
- 1024
^ $k = 0$ sampai $\frac N2$. Dua ujungnya real. ¦ $k = 0$ to $\frac N2$. The two ends are real.
? FFT 256 titik tanpa penskalaan. Berapa bit tambahan paling banyak? ¦ A 256-point FFT without scaling. How many extra bits at most?
+ 8
- 4
- 16
- 256
^ Faktor $N = 2^8$. ¦ A factor $N = 2^8$.
? SNR FFT dengan pembagian dua per tahap turun berapa per penggandaan $N$? ¦ By how much does the SNR of an FFT with a half per stage fall each time $N$ doubles?
+ 3 dB
- 6 dB
- 1 dB
- Nggak turun ¦ It does not
^ Sinyal turun 3 dB, derau hampir tetap. ¦ The signal drops 3 dB, the noise hardly changes.
? $Z = \mathrm{DFT}\{x + jy\}$ dengan $x, y$ real. $\mathrm{Re}\,Z[0]$? ¦ $Z = \mathrm{DFT}\{x + jy\}$ with $x, y$ real. $\mathrm{Re}\,Z[0]$?
+ $X[0]$
- $Y[0]$
- $X[0] + Y[0]$
- $\tfrac12X[0]$
^ $Z[0] = X[0] + jY[0]$, dan keduanya real. ¦ $Z[0] = X[0] + jY[0]$, and both are real.
? Block floating point lebih baik dari pembagian tetap terutama kalau... ¦ Block floating point beats fixed scaling especially when...
+ Sinyalnya lemah ¦ The signal is weak
- Sinyalnya sinus skala penuh ¦ The signal is a full-scale sine
- $N$ kecil ¦ $N$ is small
- Masukannya kompleks ¦ The input is complex
^ Sinyal lemah nggak perlu dibagi dua, jadi nggak kehilangan bit. ¦ A weak signal need not be halved, so it loses no bits.
? Impuls di $n = 0$ masuk ke FFT yang benar. Keluarannya? ¦ An impulse at $n = 0$ enters a correct FFT. The output?
+ Semua sama besar dan real ¦ All equal and real
- Hanya titik 0 ¦ Only bin 0
- Bergantian tanda ¦ Alternating signs
- Acak ¦ Random
^ Tes pertama yang selalu dijalankan orang. ¦ The first test everyone runs.
`),
];
