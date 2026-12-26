// Digital signal processing: single bins, spectral analysis, short-time spectra, multirate. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const SPECTRUM = [
lesson('goertzel', 'spektrum', 'Goertzel dan transformasi chirp ¦ Goertzel and the chirp transform', 'Satu titik DFT dengan satu perkalian per sampel, dan DFT untuk panjang berapa pun. ¦ One DFT bin with one multiplication per sample, and a DFT of any length.', String.raw`
. FFT menghitung semua $N$ titik sekaligus. Telepon hanya perlu tahu apakah delapan frekuensi tertentu ada. Untuk itu ada cara yang lebih kecil, yang nggak menyimpan data sama sekali. ¦ An FFT computes all $N$ bins at once. A telephone only needs to know whether eight particular frequencies are present. For that there is a smaller way, one that stores no data at all.
# DFT sebagai filter ¦ The DFT as a filter
{! $X[k]$ adalah keluaran di $n = N$ dari filter $H_k(z) = \frac{1}{1 - W_N^{-k}z^{-1}}$, dan bisa dihitung dengan rekursi real $s[n] = x[n] + 2\cos\theta\,s[n-1] - s[n-2]$, $\theta = \frac{2\pi k}{N}$. ¦ $X[k]$ is the output at $n = N$ of the filter $H_k(z) = \frac{1}{1 - W_N^{-k}z^{-1}}$, and can be computed with the real recursion $s[n] = x[n] + 2\cos\theta\,s[n-1] - s[n-2]$, $\theta = \frac{2\pi k}{N}$.
. **Asumsi:** $x[n] = 0$ di luar $0 \dots N-1$, mulai dari diam. ¦ **Assumption:** $x[n] = 0$ outside $0 \dots N-1$, starting at rest.
. $h_k[n] = W_N^{-kn}u[n]$, jadi $y_k[N] = \sum_{m=0}^{N-1}x[m]W_N^{-k(N-m)} = \sum x[m]W_N^{km} = X[k]$, karena $W_N^{-kN} = 1$. ¦ $h_k[n] = W_N^{-kn}u[n]$, so $y_k[N] = \sum_{m=0}^{N-1}x[m]W_N^{-k(N-m)} = \sum x[m]W_N^{km} = X[k]$, because $W_N^{-kN} = 1$.
. Kalikan pembilang dan penyebut dengan konjugatnya: ¦ Multiply numerator and denominator by the conjugate factor:
= H_k(z) = \frac{1 - W_N^kz^{-1}}{(1 - W_N^{-k}z^{-1})(1 - W_N^kz^{-1})} = \frac{1 - e^{-j\theta}z^{-1}}{1 - 2\cos\theta\,z^{-1} + z^{-2}}
. Penyebutnya real, jadi rekursi $s$ real untuk $x$ real. Pembilangnya hanya perlu sekali di akhir: $X[k] = s[N] - e^{-j\theta}s[N-1]$. $\blacksquare$ ¦ The denominator is real, so the recursion for $s$ is real when $x$ is. The numerator is needed only once, at the end: $X[k] = s[N] - e^{-j\theta}s[N-1]$. $\blacksquare$
. **Batas berlakunya:** kutubnya tepat di lingkaran satuan, jadi galat pembulatan menumpuk seiring $N$, paling parah untuk $\theta$ kecil. Dan $k$ nggak harus bulat: frekuensi apa pun boleh, asal hanya besarnya yang dipakai. ¦ **Where it stops:** its poles are exactly on the unit circle, so rounding errors build up with $N$, worst for small $\theta$. And $k$ need not be whole: any frequency works as long as only the magnitude is used.
}
. Untuk mendeteksi nada cukup dayanya, tanpa bilangan kompleks: ¦ To detect a tone the power is enough, with no complex numbers:
= |X[k]|^2 = s_1^2 + s_2^2 - 2\cos\theta\,s_1s_2
. dengan $s_1$, $s_2$ dua nilai $s$ terakhir. Satu perkalian per sampel, dua variabel memori. ¦ where $s_1$, $s_2$ are the last two values of $s$. One multiplication per sample, two variables of memory.
$ goertzel.py
> goertzel
{= Tombol telepon memakai $N = 205$ di $f_s = 8$ kHz. Kenapa sepanjang itu? Cek kebocoran dari 770 Hz ke 697 Hz. ¦ Telephone key detectors use $N = 205$ at $f_s = 8$ kHz. Why that length? Check the leakage from 770 Hz into 697 Hz.
. Resolusinya $\frac{8000}{205} = 39$ Hz, di bawah jarak nada terdekat (73 Hz). Lamanya 25.6 ms, lebih pendek dari tekanan tombol tersingkat (sekitar 40 ms). ¦ The resolution is $\frac{8000}{205} = 39$ Hz, below the closest spacing of tones (73 Hz). It lasts 25.6 ms, shorter than the briefest key press (around 40 ms).
. 73 Hz adalah $d = 1.87$ titik. Kebocoran jendela persegi: $\left|\frac{\sin\pi d}{\pi d}\right|^2 = \left(\frac{0.395}{5.88}\right)^2 = 0.0045$, cocok dengan 0.005 di keluaran program ✓. Itu $-23$ dB: aman. ¦ 73 Hz is $d = 1.87$ bins. Rectangular-window leakage: $\left|\frac{\sin\pi d}{\pi d}\right|^2 = \left(\frac{0.395}{5.88}\right)^2 = 0.0045$, matching the 0.005 in the program's output ✓. That is $-23$ dB: safe.
}
. Goertzel adalah penguat lock-in dari soal olimpiade di [Soal ujian](#/signals/exam): kalikan dengan acuan, rata-ratakan. Bedanya hanya urutan hitungnya. ¦ Goertzel is the lock-in amplifier from the olympiad problem in [Exam problems](#/signals/exam): multiply by a reference, then average. Only the order of the arithmetic differs.
# DFT sebagai konvolusi ¦ The DFT as a convolution
{! Untuk $N$ **berapa pun**, $X[k] = b[k]\,\big((x\,b) * \overline b\big)[k]$ dengan $b[n] = e^{-j\pi n^2/N}$. Jadi DFT berpanjang apa pun bisa dihitung dalam $O(N\log N)$. ¦ For **any** $N$, $X[k] = b[k]\,\big((x\,b) * \overline b\big)[k]$ with $b[n] = e^{-j\pi n^2/N}$. So a DFT of any length can be computed in $O(N\log N)$.
. **Asumsi:** nggak ada. ¦ **Assumption:** none.
. Bluestein menulis hasil kali sebagai kuadrat: $nk = \tfrac12\left(n^2 + k^2 - (k-n)^2\right)$. Maka ¦ Bluestein wrote the product as squares: $nk = \tfrac12\left(n^2 + k^2 - (k-n)^2\right)$. So
= X[k] = \sum_nx[n]\,e^{-j2\pi nk/N} = e^{-j\pi k^2/N}\sum_n\left(x[n]\,e^{-j\pi n^2/N}\right)e^{+j\pi(k-n)^2/N}
. Jumlahnya konvolusi dengan chirp $\overline b$. Hitung dengan FFT pangkat dua yang panjangnya $\ge 2N-1$. $\blacksquare$ ¦ The sum is a convolution with the chirp $\overline b$. Compute it with a power-of-two FFT of length $\ge 2N-1$. $\blacksquare$
. **Batas berlakunya:** tiga kali lipat atau lebih dari FFT biasa, jadi hanya untuk $N$ yang faktor primanya besar. Tapi idenya lebih luas: ganti jarak frekuensinya dan kamu dapat zoom ke pita sempit mana pun. ¦ **Where it stops:** it costs several times an ordinary FFT, so it is only for $N$ with large prime factors. But the idea goes further: change the frequency spacing and you can zoom into any narrow band.
}
{= $N = 1009$ prima. Bandingkan jumlah perkalian DFT langsung dengan chirp. ¦ $N = 1009$ is prime. Compare the number of multiplications of the direct DFT and the chirp.
. Langsung: $1009^2 = 1\,018\,081$. Chirp: FFT ukuran 2048 ($\ge 2017$), maju dan balik, $2\cdot1024\cdot11 = 22\,528$, ditambah 2048 hasil kali spektrum dan $2\cdot1009$ untuk kedua faktor $b$: 26 594. **38 kali** lebih sedikit. ¦ Directly: $1009^2 = 1\,018\,081$. Chirp: FFTs of size 2048 ($\ge 2017$), forward and inverse, $2\cdot1024\cdot11 = 22\,528$, plus 2048 spectral products and $2\cdot1009$ for the two factors $b$: 26,594. **38 times** fewer.
}
# Tantangan ¦ Challenges
{ Sampai berapa titik Goertzel mengalahkan FFT, untuk masukan real dengan $N = 1024$? Hitung perkalian real. ¦ Up to how many bins does Goertzel beat the FFT for real input with $N = 1024$? Count real multiplications.
. Goertzel: $N$ per titik (ditambah beberapa di akhir), jadi $1024m$. FFT real: $\approx 2560$ perkalian kompleks $= 10\,240$ real. Impas di $m = 10$, yaitu $\log_2N$. ¦ Goertzel: $N$ per bin (plus a few at the end), so $1024m$. A real FFT: $\approx 2560$ complex multiplications $= 10\,240$ real ones. Break-even at $m = 10$, that is, $\log_2N$.
. Tapi FFT butuh menyimpan 1024 sampel, Goertzel dua angka per titik. Di mikrokontroler kecil itu sering lebih menentukan. ¦ But the FFT must store 1024 samples, Goertzel two numbers per bin. On a small microcontroller that often matters more.
}
{ **DFT geser:** turunkan cara memperbarui $X[k]$ dari jendela $n-N+1 \dots n$ saat satu sampel baru datang, dan sebutkan bahayanya. ¦ **Sliding DFT:** derive how to update $X[k]$ over the window $n-N+1 \dots n$ when one new sample arrives, and name the danger.
. $X_n[k] = \sum_{m=0}^{N-1}x[n-N+1+m]W_N^{km}$. Geser satu: buang yang tertua, tambah yang baru, dan semua indeks turun satu: ¦ $X_n[k] = \sum_{m=0}^{N-1}x[n-N+1+m]W_N^{km}$. Slide by one: drop the oldest, add the newest, and every index falls by one:
= X_n[k] = W_N^{-k}\left(X_{n-1}[k] + x[n] - x[n-N]\right)
. (Yang baru punya $m = N-1$, dan $W_N^{k(N-1)} = W_N^{-k}$ ✓.) Satu perkalian kompleks per sampel per titik. ¦ (The newest has $m = N-1$, and $W_N^{k(N-1)} = W_N^{-k}$ ✓.) One complex multiplication per sample per bin.
. Kutubnya di lingkaran satuan, jadi galat pembulatan nggak pernah hilang. Ganti $W_N^{-k}$ dengan $rW_N^{-k}$ dan $x[n-N]$ dengan $r^Nx[n-N]$, $r$ sedikit di bawah 1. ¦ The pole is on the unit circle, so rounding errors never die. Replace $W_N^{-k}$ by $rW_N^{-k}$ and $x[n-N]$ by $r^Nx[n-N]$ with $r$ slightly below 1.
}
{ Kamu mau 100 titik di antara 990 dan 1010 Hz dari 8192 sampel ($f_s = 48$ kHz). Rancang dengan chirp, dan bilang apa yang **nggak** akan kamu dapat. ¦ You want 100 points between 990 and 1010 Hz from 8192 samples ($f_s = 48$ kHz). Design it with a chirp, and say what you will **not** get.
. $\omega_k = \omega_0 + k\Delta$ dengan $\Delta = 2\pi\frac{0.2}{48000}$. $X(e^{j\omega_k}) = \sum x[n]e^{-j\omega_0n}e^{-jnk\Delta}$, dan $nk = \frac12(n^2+k^2-(k-n)^2)$ lagi, dengan $\Delta$ menggantikan $\frac{2\pi}{N}$. Konvolusinya sepanjang $8192 + 100 - 1$: FFT 16384. ¦ $\omega_k = \omega_0 + k\Delta$ with $\Delta = 2\pi\frac{0.2}{48000}$. $X(e^{j\omega_k}) = \sum x[n]e^{-j\omega_0n}e^{-jnk\Delta}$, and $nk = \frac12(n^2+k^2-(k-n)^2)$ again, with $\Delta$ in place of $\frac{2\pi}{N}$. The convolution has length $8192 + 100 - 1$: a 16384-point FFT.
. Yang nggak didapat: **resolusi**. Rekamannya 0.17 s, jadi dua nada yang berjarak di bawah $\approx 6$ Hz tetap menyatu, serapat apa pun titiknya. ¦ What you do not get: **resolution**. The recording lasts 0.17 s, so two tones closer than $\approx 6$ Hz still merge, however dense the points.
}
? Perkalian real Goertzel per sampel untuk $|X[k]|^2$? ¦ Real multiplications per sample in Goertzel for $|X[k]|^2$?
+ 1
- 2
- 4
- $\log_2N$
^ Hanya $2\cos\theta\cdot s[n-1]$. ¦ Only $2\cos\theta\cdot s[n-1]$.
? Di mana kutub rekursi Goertzel? ¦ Where are the poles of the Goertzel recursion?
+ Di lingkaran satuan, sudut $\pm\theta$ ¦ On the unit circle at angles $\pm\theta$
- Di $z = 0$ ¦ At $z = 0$
- Di dalam lingkaran satuan ¦ Inside the unit circle
- Nggak ada kutub ¦ There are none
^ $z^2 - 2\cos\theta z + 1 = 0$.
? Filter ini nggak stabil BIBO. Kenapa tetap boleh dipakai? ¦ The filter is not BIBO stable. Why may it still be used?
+ Ia dinolkan lagi setelah $N$ sampel ¦ It is reset after $N$ samples
- Karena masukannya kecil ¦ Because the input is small
- Karena $\theta$ kecil ¦ Because $\theta$ is small
- Karena hanya besarnya yang dipakai ¦ Because only the magnitude is used
^ Dalam waktu berhingga keluarannya berhingga. ¦ In finite time the output is finite.
? Transformasi chirp berguna terutama kalau $N$... ¦ The chirp transform is useful mainly when $N$ is...
+ Prima ¦ Prime
- Pangkat dua ¦ A power of two
- Kecil ¦ Small
- Genap ¦ Even
^ Atau kalau titik frekuensinya bukan kelipatan $\frac{f_s}{N}$. ¦ Or when the frequencies are not multiples of $\frac{f_s}{N}$.
? $N = 400$ di 8 kHz. Lebar satu titik? ¦ $N = 400$ at 8 kHz. The width of one bin?
+ 20 Hz
- 50 Hz
- 40 Hz
- 5 Hz
^ $\frac{8000}{400}$.
? $nk = \dots$ (identitas Bluestein) ¦ $nk = \dots$ (Bluestein's identity)
+ $\frac{n^2 + k^2 - (k-n)^2}{2}$
- $\frac{(n+k)^2}{2}$
- $n^2 - k^2$
- $\frac{n^2 + k^2 + (k-n)^2}{2}$
^ Uraikan $(k-n)^2$. ¦ Expand $(k-n)^2$.
`),

lesson('analisis-spektrum', 'spektrum', 'Analisis spektrum ¦ Spectral analysis', 'Kenapa satu nada murni muncul di banyak titik, dan bagaimana menemukan nada lemah di sebelah yang kuat. ¦ Why one pure tone shows up in many bins, and how to find a weak tone next to a strong one.', String.raw`
. Ambil 32 sampel dari nada murni dan hitung DFT-nya. Kalau periodenya pas, satu titik menyala. Kalau meleset setengah titik, **semuanya** menyala. Sinyalnya nggak berubah jadi kotor. Yang kita lihat adalah jendelanya. ¦ Take 32 samples of a pure tone and compute the DFT. If whole periods fit, one bin lights up. If it is off by half a bin, **all** of them do. The signal has not become dirty. What we see is the window.
# Kebocoran ¦ Leakage
{! DFT dari $w[n]\,Ae^{j\omega_0n}$ adalah spektrum jendela yang digeser: $X[k] = A\,W\!\left(e^{j(2\pi k/N-\omega_0)}\right)$. Untuk jendela persegi, $|X[k]| \approx AN\left|\frac{\sin\pi d}{\pi d}\right|$ dengan $d$ jarak dari titik $k$ ke nadanya, dihitung dalam titik. ¦ The DFT of $w[n]\,Ae^{j\omega_0n}$ is the window's spectrum, shifted: $X[k] = A\,W\!\left(e^{j(2\pi k/N-\omega_0)}\right)$. For a rectangular window $|X[k]| \approx AN\left|\frac{\sin\pi d}{\pi d}\right|$, with $d$ the distance in bins from bin $k$ to the tone.
. **Asumsi:** satu eksponensial kompleks. Untuk kosinus real ada juga bagian di $-\omega_0$, yang bisa diabaikan kalau jauh. ¦ **Assumption:** a single complex exponential. A real cosine also has a part at $-\omega_0$, which can be ignored when it is far away.
= X[k] = \sum_nw[n]Ae^{j\omega_0n}e^{-j2\pi kn/N} = A\,W\!\left(e^{j(2\pi k/N-\omega_0)}\right)
. Untuk $w = 1$: $|W| = \left|\frac{\sin(N\nu/2)}{\sin(\nu/2)}\right|$ dengan $\nu = \frac{2\pi d}{N}$, yaitu $\left|\frac{\sin\pi d}{\sin(\pi d/N)}\right| \approx N\left|\frac{\sin\pi d}{\pi d}\right|$ untuk $d \ll N$. $\blacksquare$ ¦ For $w = 1$: $|W| = \left|\frac{\sin(N\nu/2)}{\sin(\nu/2)}\right|$ with $\nu = \frac{2\pi d}{N}$, that is, $\left|\frac{\sin\pi d}{\sin(\pi d/N)}\right| \approx N\left|\frac{\sin\pi d}{\pi d}\right|$ for $d \ll N$. $\blacksquare$
. **Batas berlakunya:** kalau $d$ bulat, semua titik lain tepat nol. Kalau nggak, kebocorannya hanya turun seperti $\frac1d$: 10 titik jauhnya masih $-30$ dB. ¦ **Where it stops:** if $d$ is whole, all other bins are exactly zero. If not, leakage falls only like $\frac1d$: ten bins away it is still at $-30$ dB.
}
& bocor Satu nada dan DFT 32 titiknya. Geser frekuensinya di antara dua titik: jendela persegi bocor ke mana-mana, jendela Hann hampir nggak. ¦ One tone and its 32-point DFT. Move the frequency between two bins: the rectangular window leaks everywhere, the Hann window hardly at all.
# Jendela Hann sebagai tiga titik ¦ The Hann window as three bins
{! Mengalikan dengan $w[n] = \tfrac12 - \tfrac12\cos\frac{2\pi n}{N}$ sama dengan $X_w[k] = \tfrac12X[k] - \tfrac14X[k-1] - \tfrac14X[k+1]$. Responsnya $\frac N2\left|\frac{\sin\pi d}{\pi d\,(1-d^2)}\right|$. ¦ Multiplying by $w[n] = \tfrac12 - \tfrac12\cos\frac{2\pi n}{N}$ equals $X_w[k] = \tfrac12X[k] - \tfrac14X[k-1] - \tfrac14X[k+1]$. Its response is $\frac N2\left|\frac{\sin\pi d}{\pi d\,(1-d^2)}\right|$.
. **Asumsi:** versi periodik jendela Hann ($N$ di penyebut, bukan $N-1$), dan $d \ll N$. ¦ **Assumption:** the periodic version of the Hann window ($N$ in the denominator, not $N-1$), and $d \ll N$.
. $\cos\frac{2\pi n}{N} = \tfrac12(W_N^{-n} + W_N^n)$, dan mengalikan dengan $W_N^{\mp n}$ menggeser DFT satu titik. Itu rumus pertama. ¦ $\cos\frac{2\pi n}{N} = \tfrac12(W_N^{-n} + W_N^n)$, and multiplying by $W_N^{\mp n}$ shifts the DFT by one bin. That is the first formula.
. Untuk satu nada $X[k] \approx AN\frac{\sin\pi d}{\pi d}e^{j\pi d}$ (sampai tanda $d$). Bergeser satu titik mengubah $\sin\pi d$ jadi $-\sin\pi d$ dan $e^{j\pi d}$ jadi $-e^{j\pi d}$, jadi tandanya kembali: ¦ For one tone $X[k] \approx AN\frac{\sin\pi d}{\pi d}e^{j\pi d}$ (up to the sign of $d$). Moving one bin turns $\sin\pi d$ into $-\sin\pi d$ and $e^{j\pi d}$ into $-e^{j\pi d}$, so the sign is restored:
= \frac12\cdot\frac1d - \frac14\cdot\frac{1}{d-1} - \frac14\cdot\frac{1}{d+1} = \frac12\left(\frac1d - \frac{d}{d^2-1}\right) = \frac{1}{2d(1-d^2)} \qquad\blacksquare
. **Batas berlakunya:** kebocorannya sekarang turun seperti $\frac{1}{d^3}$. Harganya: lobus utamanya dua kali lebih lebar (nol pertama di $d = 2$), dan puncaknya setengah. ¦ **Where it stops:** leakage now falls like $\frac{1}{d^3}$. The price: a main lobe twice as wide (first zero at $d = 2$), and half the peak height.
}
| Jendela ¦ Window | Nol pertama ¦ First zero | Lobus samping ¦ Side lobes | Turun ¦ Roll-off | Rugi setengah titik ¦ Half-bin loss
| Persegi ¦ Rectangular | 1 | $-13$ dB | 6 dB/okt ¦ 6 dB/oct | 3.9 dB
| Hann | 2 | $-31$ dB | 18 dB/okt ¦ 18 dB/oct | 1.4 dB
| Hamming | 2 | $-43$ dB | 6 dB/okt ¦ 6 dB/oct | 1.8 dB
| Blackman | 3 | $-58$ dB | 18 dB/okt ¦ 18 dB/oct | 1.1 dB
{= Dua nada sama kuat di 1000 dan 1010 Hz, $f_s = 8$ kHz. Berapa sampel untuk memisahkannya dengan jendela persegi dan Hann? ¦ Two equally strong tones at 1000 and 1010 Hz, $f_s = 8$ kHz. How many samples separate them with a rectangular and with a Hann window?
. Aturan praktis: jaraknya minimal sebesar jarak puncak ke nol pertama. Persegi: $\frac{f_s}{N} \le 10$, jadi $N \ge 800$ (0.1 s). Hann: $\frac{2f_s}{N} \le 10$, jadi $N \ge 1600$. ¦ Rule of thumb: they must be at least one peak-to-first-zero distance apart. Rectangular: $\frac{f_s}{N} \le 10$, so $N \ge 800$ (0.1 s). Hann: $\frac{2f_s}{N} \le 10$, so $N \ge 1600$.
. Menaikkan $f_s$ nggak menolong, karena yang berarti lamanya rekaman $\frac{N}{f_s}$. ¦ Raising $f_s$ does not help, since what matters is the duration $\frac{N}{f_s}$.
}
{= Nada kedua 60 dB lebih lemah dan berjarak 10.5 titik dari yang kuat. Mana jendela yang bisa melihatnya? ¦ The second tone is 60 dB weaker and 10.5 bins from the strong one. Which window can see it?
. Persegi: $20\log_{10}\frac{1}{10.5\pi} = -30$ dB. Nada lemahnya terkubur 30 dB di bawah kebocoran. ¦ Rectangular: $20\log_{10}\frac{1}{10.5\pi} = -30$ dB. The weak tone is buried 30 dB below the leakage.
. Hann: $20\log_{10}\frac{1}{10.5\pi\,(10.5^2-1)} = -71$ dB (terhadap puncaknya sendiri). Nada lemah menonjol 11 dB ✓. ¦ Hann: $20\log_{10}\frac{1}{10.5\pi\,(10.5^2-1)} = -71$ dB (relative to its own peak). The weak tone stands out by 11 dB ✓.
. Hamming punya lobus samping tertinggi yang lebih rendah, tapi turunnya lambat. Pilih jendela menurut **jarak** ke gangguannya, bukan menurut satu angka di tabel. ¦ Hamming has a lower highest side lobe but falls slowly. Choose a window by the **distance** to the interference, not by a single number in a table.
}
# Lantai derau ¦ The noise floor
. Derau putih berdaya $\sigma^2$ memberi $E|X[k]|^2 = N\sigma^2$, sedangkan nada beramplitudo $A$ memberi $\left(\frac{AN}{2}\right)^2$. Rasionya $\frac{NA^2}{4\sigma^2} = \frac N2\cdot\mathrm{SNR}$. Jadi tiap penggandaan $N$ mengangkat nada 3 dB di atas lantai. ADC 12 bit dengan $N = 4096$ punya lantai $74 + 33 = 107$ dB di bawah skala penuh, walaupun SNR-nya hanya 74 dB. ¦ White noise of power $\sigma^2$ gives $E|X[k]|^2 = N\sigma^2$, while a tone of amplitude $A$ gives $\left(\frac{AN}{2}\right)^2$. The ratio is $\frac{NA^2}{4\sigma^2} = \frac N2\cdot\mathrm{SNR}$. So each doubling of $N$ lifts a tone 3 dB above the floor. A 12-bit ADC with $N = 4096$ has its floor $74 + 33 = 107$ dB below full scale, although its SNR is only 74 dB.
# Tantangan ¦ Challenges
{ Nada ada di antara titik $k$ dan $k+1$. Turunkan rumus tepat untuk letaknya dari dua besar DFT, untuk jendela persegi dan Hann. ¦ A tone lies between bins $k$ and $k+1$. Derive exact formulas for its position from two DFT magnitudes, for the rectangular and the Hann window.
. Misalkan nadanya di $k + d$ dan $r = \frac{|X[k+1]|}{|X[k]|}$. **Persegi:** pembilang $|\sin\pi d|$ sama di keduanya, jadi $r = \frac{d}{1-d}$ dan $d = \frac{r}{1+r}$. ¦ Let the tone be at $k + d$ and $r = \frac{|X[k+1]|}{|X[k]|}$. **Rectangular:** the numerator $|\sin\pi d|$ is the same in both, so $r = \frac{d}{1-d}$ and $d = \frac{r}{1+r}$.
. **Hann:** $r = \frac{d(1-d^2)}{(1-d)(1-(1-d)^2)} = \frac{d(1-d)(1+d)}{(1-d)\,d\,(2-d)} = \frac{1+d}{2-d}$, jadi $d = \frac{2r-1}{1+r}$. ¦ **Hann:** $r = \frac{d(1-d^2)}{(1-d)(1-(1-d)^2)} = \frac{d(1-d)(1+d)}{(1-d)\,d\,(2-d)} = \frac{1+d}{2-d}$, so $d = \frac{2r-1}{1+r}$.
. Letak satu nada bisa diketahui jauh lebih teliti dari lebar titik. Itu nggak melanggar batas resolusi, yang bicara tentang memisahkan **dua** nada. ¦ The position of a single tone can be found far more precisely than the bin width. This does not violate the resolution limit, which is about separating **two** tones.
}
{ Berapa rugi terbesar kalau nada jatuh tepat di tengah dua titik? Buktikan angka 3.9 dan 1.4 dB di tabel. ¦ What is the largest loss when a tone falls exactly between two bins? Prove the 3.9 and 1.4 dB in the table.
. $d = \tfrac12$. Persegi: $\frac{\sin(\pi/2)}{\pi/2} = \frac2\pi = 0.637$, yaitu $-3.92$ dB. ¦ $d = \tfrac12$. Rectangular: $\frac{\sin(\pi/2)}{\pi/2} = \frac2\pi = 0.637$, that is, $-3.92$ dB.
. Hann: $\frac{2/\pi}{1-\frac14} = \frac{8}{3\pi} = 0.849$, yaitu $-1.42$ dB. $\blacksquare$ Untuk mengukur amplitudo orang memakai jendela "flat-top" yang ruginya di bawah 0.02 dB, dengan lobus utama yang sangat lebar. ¦ Hann: $\frac{2/\pi}{1-\frac14} = \frac{8}{3\pi} = 0.849$, that is, $-1.42$ dB. $\blacksquare$ For measuring amplitudes people use "flat-top" windows with a loss below 0.02 dB and a very wide main lobe.
}
{ Jendela menaikkan lantai derau relatif terhadap nada. Turunkan **lebar pita derau setara** $\frac{N\sum w^2}{(\sum w)^2}$ dan hitung untuk Hann. ¦ A window raises the noise floor relative to a tone. Derive the **equivalent noise bandwidth** $\frac{N\sum w^2}{(\sum w)^2}$ and evaluate it for Hann.
. Daya derau di satu titik: $\sigma^2\sum w^2$ (sampelnya nggak berkorelasi). Daya nada di puncak: $\left(\frac A2\sum w\right)^2$. Bandingkan rasionya dengan jendela persegi, yang memberi $\frac{N}{N^2}$: faktornya $\frac{\sum w^2/(\sum w)^2}{1/N}$. $\blacksquare$ ¦ Noise power in one bin: $\sigma^2\sum w^2$ (the samples are uncorrelated). Tone power at the peak: $\left(\frac A2\sum w\right)^2$. Compare the ratio with the rectangular window, which gives $\frac{N}{N^2}$: the factor is $\frac{\sum w^2/(\sum w)^2}{1/N}$. $\blacksquare$
. Hann: rata-rata $w$ adalah $\tfrac12$, rata-rata $w^2$ adalah $\tfrac14 + \tfrac18 = \tfrac38$. $\frac{3/8}{1/4} = 1.5$ titik, atau 1.76 dB. Kalau kamu menjumlah daya dari beberapa titik, bagi dengan 1.5. ¦ Hann: the mean of $w$ is $\tfrac12$, the mean of $w^2$ is $\tfrac14 + \tfrac18 = \tfrac38$. $\frac{3/8}{1/4} = 1.5$ bins, or 1.76 dB. If you add up power over several bins, divide by 1.5.
}
? Nada tepat di titik 10, jendela persegi. Apa yang terlihat di titik 11? ¦ A tone exactly on bin 10, rectangular window. What appears in bin 11?
+ Nol ¦ Zero
- $-13$ dB
- $-3.9$ dB
- $-6$ dB
^ $\sin\pi d = 0$ untuk $d$ bulat. ¦ $\sin\pi d = 0$ for whole $d$.
? Cara apa yang memperbaiki resolusi? ¦ Which of these improves resolution?
+ Merekam lebih lama ¦ Recording longer
- Menambah nol ¦ Zero padding
- Menyampel lebih cepat dengan $N$ tetap ¦ Sampling faster with $N$ fixed
- Jendela Blackman ¦ A Blackman window
^ Menyampel lebih cepat dengan $N$ tetap malah memendekkan rekamannya. ¦ Sampling faster with $N$ fixed actually shortens the recording.
? $N$ digandakan empat kali lipat. Nada terhadap lantai derau naik... ¦ $N$ is quadrupled. The tone rises above the noise floor by...
+ 6 dB
- 3 dB
- 12 dB
- 0 dB
^ $10\log_{10}4$.
? Dua nada sama kuat sangat berdekatan ($d = 1.5$). Jendela terbaik? ¦ Two equally strong tones are very close ($d = 1.5$). The best window?
+ Persegi ¦ Rectangular
- Blackman
- Hann
- Flat-top
^ Lobus utama Hann baru nol di $d = 2$. ¦ The Hann main lobe reaches zero only at $d = 2$.
? $|X[21]|/|X[20]| = 1$ dengan jendela persegi. Nadanya di titik... ¦ $|X[21]|/|X[20]| = 1$ with a rectangular window. The tone is at bin...
+ 20.5
- 20
- 21
- 20.25
^ $d = \frac{1}{1+1}$.
? Setelah jendela Hann, puncak nada tepat di titik jadi... ¦ After a Hann window, the peak of a tone exactly on a bin becomes...
+ Setengahnya ¦ Half
- Tetap ¦ The same
- Dua kali ¦ Double
- 1.4 dB lebih rendah ¦ 1.4 dB lower
^ $\sum w = \frac N2$. Kalikan 2 kalau mau membaca amplitudo. ¦ $\sum w = \frac N2$. Multiply by 2 to read amplitudes.
`),

lesson('stft', 'spektrum', 'STFT dan spektrogram ¦ The STFT and the spectrogram', 'Frekuensi yang berubah terhadap waktu, dan batas yang nggak bisa ditawar. ¦ Frequency that changes with time, and a limit that cannot be bargained with.', String.raw`
. DFT dari satu lagu memberi semua nada yang dimainkan, tanpa bilang **kapan**. Solusinya: ambil jendela pendek, geser, dan hitung DFT di tiap posisi. ¦ The DFT of a whole song gives every note played, without saying **when**. The fix: take a short window, slide it, and compute a DFT at each position.
= X[m, k] = \sum_{n}x[n]\,w[n - mR]\,e^{-j2\pi kn/N}
. $R$ adalah langkah (hop), dan gambar $|X[m,k]|^2$ disebut **spektrogram**. Pertanyaannya: seberapa pendek jendelanya? ¦ $R$ is the hop, and a picture of $|X[m,k]|^2$ is a **spectrogram**. The question is: how short should the window be?
& stft Jendela sepanjang $T$ melihat dua nada berjarak 30 Hz (atas) dan dua ketukan berjarak 20 ms (bawah). Nggak ada $T$ yang memisahkan keduanya dengan baik. ¦ A window of length $T$ looks at two tones 30 Hz apart (top) and two clicks 20 ms apart (bottom). No $T$ separates both well.
# Ketidakpastian ¦ Uncertainty
{! Untuk sinyal berenergi satu dengan simpangan baku $\sigma_t$ di waktu ($|x|^2$) dan $\sigma_\omega$ di frekuensi ($\frac{1}{2\pi}|X|^2$): $\sigma_t\sigma_\omega \ge \tfrac12$. ¦ For a signal of unit energy with standard deviation $\sigma_t$ in time (of $|x|^2$) and $\sigma_\omega$ in frequency (of $\frac{1}{2\pi}|X|^2$): $\sigma_t\sigma_\omega \ge \tfrac12$.
. **Asumsi:** kedua pusatnya di 0 (geser dan modulasi nggak mengubah lebarnya), $x$ real, dan $t\,x^2 \to 0$ di tak hingga. ¦ **Assumption:** both centred at 0 (shifting and modulating do not change widths), $x$ real, and $t\,x^2 \to 0$ at infinity.
. $x' \leftrightarrow j\omega X$, jadi menurut Parseval $\sigma_\omega^2 = \frac{1}{2\pi}\int\omega^2|X|^2d\omega = \int x'^2dt$. Cauchy-Schwarz untuk $tx$ dan $x'$: ¦ $x' \leftrightarrow j\omega X$, so by Parseval $\sigma_\omega^2 = \frac{1}{2\pi}\int\omega^2|X|^2d\omega = \int x'^2dt$. Cauchy-Schwarz for $tx$ and $x'$:
= \sigma_t^2\sigma_\omega^2 = \int t^2x^2dt\int x'^2dt \ge \left(\int t\,x\,x'\,dt\right)^2 = \left(\left[\tfrac12tx^2\right]_{-\infty}^{\infty} - \tfrac12\int x^2dt\right)^2 = \tfrac14 \qquad\blacksquare
. **Batas berlakunya:** kesamaan kalau $x' \propto -tx$, yaitu **Gauss** $e^{-t^2/4\sigma_t^2}$. Ini teorema yang sama dengan Heisenberg, dengan $p = \hbar k$. Batasnya milik sinyal, bukan alat ukurnya. ¦ **Where it stops:** equality when $x' \propto -tx$, the **Gaussian** $e^{-t^2/4\sigma_t^2}$. This is the same theorem as Heisenberg's, with $p = \hbar k$. The limit belongs to the signal, not to the instrument.
}
{= Suara orang dengan nada dasar 100 Hz. Jendela berapa untuk melihat harmoniknya, dan berapa untuk melihat tiap denyut pita suara? ¦ A voice with a fundamental of 100 Hz. What window shows its harmonics, and what window shows each pulse of the vocal cords?
. **Pita sempit:** pisahkan harmonik berjarak 100 Hz dengan Hann: $\frac2T \le 100$, jadi $T \ge 20$ ms, biasanya 30 sampai 40 ms. Terlihat garis-garis mendatar. ¦ **Narrowband:** separate harmonics 100 Hz apart with Hann: $\frac2T \le 100$, so $T \ge 20$ ms, usually 30 to 40 ms. You see horizontal lines.
. **Pita lebar:** denyutnya berjarak 10 ms, jadi $T \approx 5$ ms. Terlihat garis tegak tiap denyut, dan harmoniknya melebur jadi pita formant. Dua gambar dari suara yang sama, dan keduanya benar. ¦ **Wideband:** the pulses are 10 ms apart, so $T \approx 5$ ms. You see a vertical line per pulse, and the harmonics melt into formant bands. Two pictures of the same voice, and both are true.
}
{= Kicau (chirp) yang frekuensinya naik $\beta = 1000$ Hz per detik. Berapa panjang jendela yang memberi garis paling tajam? ¦ A chirp whose frequency rises by $\beta = 1000$ Hz per second. Which window length gives the sharpest line?
. Lebar garisnya punya dua sumber: resolusi jendela $\approx \frac1T$, dan frekuensinya sendiri bergerak $\beta T$ selama jendela. Jumlahnya paling kecil saat keduanya sama: ¦ The line's width has two sources: the window's resolution $\approx \frac1T$, and the frequency itself moving by $\beta T$ during the window. Their sum is smallest when they are equal:
= \frac{d}{dT}\left(\frac1T + \beta T\right) = 0 \quad\Rightarrow\quad T = \frac{1}{\sqrt\beta} = 31.6\ \text{ms}
. Di 8 kHz itu 253 sampel, dan lebar garisnya $2\sqrt\beta = 63$ Hz. ¦ At 8 kHz that is 253 samples, and the line is $2\sqrt\beta = 63$ Hz wide.
}
# Kembali dari STFT ¦ Back from the STFT
{! Kalau $\sum_mw[n - mR] = C$ untuk semua $n$, sinyalnya bisa dibangun lagi dengan menjumlahkan IDFT semua jendela: $x[n] = \frac1C\sum_m\mathrm{IDFT}_k\{X[m,k]\}$. ¦ If $\sum_mw[n - mR] = C$ for all $n$, the signal is rebuilt by adding the inverse DFTs of all windows: $x[n] = \frac1C\sum_m\mathrm{IDFT}_k\{X[m,k]\}$.
. **Asumsi:** panjang jendela $\le N$. ¦ **Assumption:** window length $\le N$.
. IDFT dari $X[m, \cdot]$ adalah $x[n]w[n-mR]$ di dalam jendelanya. Jumlahkan terhadap $m$: $x[n]\sum_mw[n-mR] = C\,x[n]$. $\blacksquare$ ¦ The inverse DFT of $X[m, \cdot]$ is $x[n]w[n-mR]$ within the window. Sum over $m$: $x[n]\sum_mw[n-mR] = C\,x[n]$. $\blacksquare$
. **Batas berlakunya:** Hann periodik dengan $R = \frac N2$ memenuhinya dengan $C = 1$, karena $\cos\frac{2\pi(n+N/2)}{N} = -\cos\frac{2\pi n}{N}$. Kalau $X[m,k]$ **diubah** dulu (menghapus derau, mengubah nada), hasilnya bukan STFT dari sinyal mana pun, dan sambungannya bisa terdengar. Karena itu orang mengalikan jendela lagi saat menyusun. ¦ **Where it stops:** the periodic Hann window with $R = \frac N2$ satisfies it with $C = 1$, because $\cos\frac{2\pi(n+N/2)}{N} = -\cos\frac{2\pi n}{N}$. If $X[m,k]$ is **modified** first (removing noise, shifting pitch), the result is no longer the STFT of any signal, and the joins may be audible. That is why people apply a window again when putting it together.
}
# Tantangan ¦ Challenges
{ Hitung $\sigma_t\sigma_\omega$ untuk $x(t) = e^{-|t|}$ (energi satu). Berapa kali di atas batasnya? ¦ Compute $\sigma_t\sigma_\omega$ for $x(t) = e^{-|t|}$ (unit energy). How far above the limit is it?
. $\sigma_t^2 = \int t^2e^{-2|t|}dt = 2\cdot\frac{2}{8} = \tfrac12$. $\sigma_\omega^2 = \int x'^2dt = \int e^{-2|t|}dt = 1$. ¦ $\sigma_t^2 = \int t^2e^{-2|t|}dt = 2\cdot\frac{2}{8} = \tfrac12$. $\sigma_\omega^2 = \int x'^2dt = \int e^{-2|t|}dt = 1$.
. $\sigma_t\sigma_\omega = \frac{1}{\sqrt2} = 0.707$, $\sqrt2$ kali batasnya. Untuk pulsa kotak $\int x'^2 = \infty$: sudut yang tajam mahal di frekuensi. ¦ $\sigma_t\sigma_\omega = \frac{1}{\sqrt2} = 0.707$, $\sqrt2$ times the limit. For a rectangular pulse $\int x'^2 = \infty$: sharp corners are expensive in frequency.
}
{ Spektrogram membuang fase. Beri dua sinyal berbeda dengan spektrogram yang persis sama, dan jelaskan kenapa sinyal dengan jendela yang menumpuk hampir selalu bisa dipulihkan juga. ¦ A spectrogram throws the phase away. Give two different signals with exactly the same spectrogram, and explain why with overlapping windows the signal can almost always be recovered anyway.
. $x$ dan $-x$. Juga dua ketukan yang berjarak lebih dari satu jendela, dengan tanda yang sama atau berlawanan: nggak ada jendela yang melihat keduanya. ¦ $x$ and $-x$. Also two clicks further apart than one window, with equal or opposite signs: no window ever sees both.
. Kalau jendelanya menumpuk 75%, tiap $\frac N4$ sampel baru membawa sekitar $\frac N2$ besaran real: persamaannya dua kali lebih banyak dari yang dicari. Hubungan antar jendela menentukan fasenya sampai satu tanda, dan algoritma Griffin-Lim mencarinya secara berulang. ¦ With 75% overlap each hop of $\frac N4$ new samples brings about $\frac N2$ real magnitudes: twice as many equations as unknowns. The ties between windows fix the phase up to one sign, and the Griffin-Lim algorithm searches for it iteratively.
}
{ Piano: nada terendah A0 (27.5 Hz) dan tetangganya A♯0 (29.1 Hz). Berapa lama jendelanya, dan apa akibatnya untuk nada cepat? Usulkan jalan keluar. ¦ A piano: the lowest note A0 (27.5 Hz) and its neighbour A♯0 (29.1 Hz). How long must the window be, and what does that mean for fast notes? Suggest a way out.
. $29.14 - 27.5 = 1.64$ Hz. Persegi: $T = 0.61$ s, Hann 1.2 s. Dalam waktu itu pemain bisa memainkan sepuluh nada, dan semuanya tercampur. ¦ $29.14 - 27.5 = 1.64$ Hz. Rectangular: $T = 0.61$ s, Hann 1.2 s. In that time a player can play ten notes, all mixed together.
. Nada berjarak **rasio** tetap, bukan selisih tetap. Jadi pakai jendela panjang di frekuensi rendah dan pendek di frekuensi tinggi (transformasi Q-konstan, wavelet). Petunjuk lain: harmonik ke-10 keduanya berjarak 16 Hz, dan itu mudah dipisahkan. ¦ Notes are spaced by a fixed **ratio**, not a fixed difference. So use long windows at low frequencies and short ones at high (constant-Q transform, wavelets). Another clue: their tenth harmonics are 16 Hz apart, which is easy to separate.
}
? Jendela dipendekkan 4 kali. Resolusi frekuensinya... ¦ The window is made 4 times shorter. Its frequency resolution...
+ 4 kali lebih buruk ¦ Gets 4 times worse
- 4 kali lebih baik ¦ Gets 4 times better
- Tetap ¦ Stays the same
- 2 kali lebih buruk ¦ Gets 2 times worse
^ $\Delta f \propto \frac1T$.
? Bentuk dengan $\sigma_t\sigma_\omega$ terkecil? ¦ The shape with the smallest $\sigma_t\sigma_\omega$?
+ Gauss ¦ Gaussian
- Kotak ¦ Rectangular
- Sinc
- Hann
^ Kesamaan di Cauchy-Schwarz. ¦ Equality in Cauchy-Schwarz.
? Hop $R$ diperkecil dengan jendela tetap. Yang didapat? ¦ The hop $R$ is reduced with the window fixed. What do you gain?
+ Gambar lebih halus, resolusi sama ¦ A smoother picture, the same resolution
- Resolusi waktu lebih baik ¦ Better time resolution
- Resolusi frekuensi lebih baik ¦ Better frequency resolution
- Nggak ada bedanya ¦ No difference
^ Mirip padding nol, tapi di arah waktu. ¦ Like zero padding, but along time.
? Hann periodik dengan $R = \frac N4$. $\sum_mw[n-mR]$? ¦ Periodic Hann with $R = \frac N4$. $\sum_mw[n-mR]$?
+ 2
- 1
- 4
- Berubah terhadap $n$ ¦ Varies with $n$
^ Dua pasang yang masing-masing berjumlah 1. ¦ Two pairs, each adding up to 1.
? Kicau dengan $\beta = 400$ Hz/s. Jendela terbaik? ¦ A chirp with $\beta = 400$ Hz/s. The best window?
+ 50 ms
- 20 ms
- 2.5 ms
- 400 ms
^ $\frac{1}{\sqrt{400}}$ s.
? Ketukan tunggal di spektrogram terlihat sebagai... ¦ A single click in a spectrogram looks like...
+ Garis tegak selebar jendela ¦ A vertical stripe as wide as the window
- Garis mendatar ¦ A horizontal line
- Titik ¦ A dot
- Garis miring ¦ A slanted line
^ Impuls memuat semua frekuensi, di satu saat. ¦ An impulse contains all frequencies at one instant.
`),

lesson('polyphase', 'spektrum', 'Multirate dan polyphase ¦ Multirate and polyphase', 'Jangan hitung yang akan dibuang. ¦ Never compute what you will throw away.', String.raw`
. Sebelum desimasi $M$ harus ada low-pass. Kalau filternya berjalan di laju tinggi, $M - 1$ dari tiap $M$ keluarannya langsung dibuang. Dengan mengatur ulang jumlahnya, semua perkalian bisa pindah ke laju rendah, dengan hasil yang sama persis. ¦ Before decimating by $M$ there must be a low-pass. If it runs at the high rate, $M - 1$ out of every $M$ of its outputs are thrown straight away. By rearranging the sum, all multiplications can move to the low rate, with exactly the same result.
# Identitas Noble ¦ The Noble identities
{! Filter $G(z^M)$ diikuti desimasi $M$ sama dengan desimasi $M$ diikuti $G(z)$. Ekspansi $L$ diikuti $G(z^L)$ sama dengan $G(z)$ diikuti ekspansi $L$. ¦ A filter $G(z^M)$ followed by decimation by $M$ equals decimation by $M$ followed by $G(z)$. Expansion by $L$ followed by $G(z^L)$ equals $G(z)$ followed by expansion by $L$.
. **Asumsi:** $G$ rasional dalam $z$, atau FIR. ¦ **Assumption:** $G$ rational in $z$, or FIR.
. $G(z^M)$ punya respons impuls $g[k]$ yang disisipi nol: $y[n] = \sum_kg[k]\,x[n-kM]$. Ambil $n = Mr$: ¦ $G(z^M)$ has impulse response $g[k]$ with zeros inserted: $y[n] = \sum_kg[k]\,x[n-kM]$. Take $n = Mr$:
= y[Mr] = \sum_kg[k]\,x[M(r-k)] = \sum_kg[k]\,x_d[r-k]
. Itu $g$ yang bekerja pada $x_d$. Untuk ekspansi: $V(z) = G(z^L)X(z^L)$, dan itu ekspansi dari $G(z)X(z)$. $\blacksquare$ ¦ That is $g$ acting on $x_d$. For expansion: $V(z) = G(z^L)X(z^L)$, which is the expansion of $G(z)X(z)$. $\blacksquare$
. **Batas berlakunya:** hanya untuk filter yang responsnya sudah renggang. Low-pass biasa nggak begitu. Karena itu kita perlu memecahnya dulu. ¦ **Where it stops:** only for filters whose response is already sparse. An ordinary low-pass is not. So we must first split it.
}
# Uraian polyphase ¦ The polyphase decomposition
{! Setiap $H(z) = \sum_{m=0}^{M-1}z^{-m}E_m(z^M)$ dengan $e_m[k] = h[Mk + m]$. Jadi filter lalu desimasi $M$ bisa dihitung dengan $M$ cabang pendek di laju rendah, dan perkaliannya $M$ kali lebih sedikit. ¦ Every $H(z) = \sum_{m=0}^{M-1}z^{-m}E_m(z^M)$ with $e_m[k] = h[Mk + m]$. So filtering followed by decimation by $M$ can be done with $M$ short branches at the low rate, with $M$ times fewer multiplications.
. **Asumsi:** FIR sepanjang $P$ (untuk IIR penyebutnya perlu dijadikan fungsi $z^M$ dulu). ¦ **Assumption:** an FIR of length $P$ (for an IIR the denominator must first be made a function of $z^M$).
. Setiap $n$ tertulis tunggal sebagai $Mk + m$: $\sum_nh[n]z^{-n} = \sum_mz^{-m}\sum_kh[Mk+m]\,(z^M)^{-k}$. ¦ Every $n$ is uniquely $Mk + m$: $\sum_nh[n]z^{-n} = \sum_mz^{-m}\sum_kh[Mk+m]\,(z^M)^{-k}$.
. Desimasi linear, jadi boleh dipindah ke tiap cabang. Menurut Noble, $E_m(z^M)$ lalu $\downarrow M$ menjadi $\downarrow M$ lalu $E_m(z)$. Cabang $m$ menerima $x[Mn - m]$. Total koefisiennya tetap $P$, tapi masing-masing dipakai sekali per $M$ sampel masukan. $\blacksquare$ ¦ Decimation is linear, so it can be moved into each branch. By Noble, $E_m(z^M)$ then $\downarrow M$ becomes $\downarrow M$ then $E_m(z)$. Branch $m$ receives $x[Mn - m]$. There are still $P$ coefficients in all, but each is used once per $M$ input samples. $\blacksquare$
. **Batas berlakunya:** yang turun jumlah perkalian per detik, bukan per keluaran. Memorinya tetap $P$. ¦ **Where it stops:** what drops is multiplications per second, not per output. Memory is still $P$.
}
@ cabang-polyphase Desimasi 3 secara polyphase: sakelar membagi sampel ke tiga filter pendek yang berjalan di laju rendah. ¦ Decimation by 3 in polyphase form: a commutator deals samples to three short filters running at the low rate.
$ polyphase.py
> polyphase
{= 1.92 MHz ke 48 kHz ($M = 40$), pita lolos 20 kHz, redaman 80 dB mulai 24 kHz. Bandingkan satu tahap dengan dua tahap $10 \times 4$. ¦ From 1.92 MHz to 48 kHz ($M = 40$), passband 20 kHz, 80 dB from 24 kHz. Compare one stage with two stages $10 \times 4$.
. **Satu tahap:** $\Delta\omega = 2\pi\frac{4}{1920} = 0.01309$, panjangnya $\frac{72}{2.285\cdot0.01309} = 2407$. Polyphase: $2407\cdot48\,000 = 116$ juta perkalian per detik. ¦ **One stage:** $\Delta\omega = 2\pi\frac{4}{1920} = 0.01309$, length $\frac{72}{2.285\cdot0.01309} = 2407$. Polyphase: $2407\cdot48\,000 = 116$ million multiplications per second.
. **Tahap 1** ($\div10$, ke 192 kHz): yang harus diredam hanya yang akan terlipat ke bawah 24 kHz, jadi mulai $192 - 24 = 168$ kHz. $\Delta\omega = 2\pi\frac{148}{1920} = 0.484$: 66 koefisien, 12.7 juta per detik. ¦ **Stage 1** ($\div10$, to 192 kHz): only what would fold below 24 kHz must be removed, so from $192 - 24 = 168$ kHz. $\Delta\omega = 2\pi\frac{148}{1920} = 0.484$: 66 coefficients, 12.7 million per second.
. **Tahap 2** ($\div4$): $\Delta\omega = 2\pi\frac{4}{192} = 0.131$: 241 koefisien, 11.6 juta. Totalnya 24.2 juta, **4.8 kali** lebih hemat. Transisi yang tajam dikerjakan di laju rendah, tempat ia murah. ¦ **Stage 2** ($\div4$): $\Delta\omega = 2\pi\frac{4}{192} = 0.131$: 241 coefficients, 11.6 million. In total 24.2 million, **4.8 times** cheaper. The sharp transition is done at the low rate, where it is cheap.
}
# Bank filter ¦ Filter banks
. Pisahkan sinyal jadi pita rendah dan tinggi, desimasi masing-masing 2. Jumlah sampelnya tetap. Keduanya mengalami aliasing, tapi keluarannya masih bisa tepat: ¦ Split a signal into a low and a high band and decimate each by 2. The number of samples is unchanged. Both are aliased, yet the output can still be exact:
= \hat X(z) = \tfrac12\left[H_0(z)G_0(z) + H_1(z)G_1(z)\right]X(z) + \tfrac12\left[H_0(-z)G_0(z) + H_1(-z)G_1(z)\right]X(-z)
{= Pilih $G_0(z) = H_1(-z)$ dan $G_1(z) = -H_0(-z)$. Tunjukkan aliasing-nya hilang, lalu periksa dengan $H_0 = \frac{1+z^{-1}}{2}$, $H_1 = \frac{1-z^{-1}}{2}$. ¦ Choose $G_0(z) = H_1(-z)$ and $G_1(z) = -H_0(-z)$. Show that the aliasing vanishes, then check with $H_0 = \frac{1+z^{-1}}{2}$, $H_1 = \frac{1-z^{-1}}{2}$.
. Suku $X(-z)$: $H_0(-z)H_1(-z) - H_1(-z)H_0(-z) = 0$ ✓, untuk filter apa pun. ¦ The $X(-z)$ term: $H_0(-z)H_1(-z) - H_1(-z)H_0(-z) = 0$ ✓, for any filters.
. Sisanya $\tfrac12\left[H_0(z)H_1(-z) - H_1(z)H_0(-z)\right] = \tfrac12\cdot\frac{(1+z^{-1})^2 - (1-z^{-1})^2}{4} = \tfrac12z^{-1}$. Jadi $\hat x[n] = \tfrac12x[n-1]$: tepat, kecuali tunda dan skala. ¦ What remains is $\tfrac12\left[H_0(z)H_1(-z) - H_1(z)H_0(-z)\right] = \tfrac12\cdot\frac{(1+z^{-1})^2 - (1-z^{-1})^2}{4} = \tfrac12z^{-1}$. So $\hat x[n] = \tfrac12x[n-1]$: exact, apart from delay and scale.
. Itu wavelet Haar: rata-rata dan selisih dari dua sampel bertetangga. Ulangi di pita rendahnya dan kamu punya JPEG 2000 versi mini. ¦ This is the Haar wavelet: the mean and difference of two neighbouring samples. Repeat it on the low band and you have a miniature JPEG 2000.
}
# Tantangan ¦ Challenges
{ Turunkan bentuk polyphase untuk **interpolasi** $L$, dan hitung perkalian per keluaran. ¦ Derive the polyphase form for **interpolation** by $L$, and count multiplications per output.
. $\uparrow L$ lalu $H(z) = \sum_mz^{-m}E_m(z^L)$. Menurut Noble: $E_m(z)$ dulu di laju rendah, lalu $\uparrow L$, lalu $z^{-m}$. Karena tiap cabang hanya bukan nol di fasenya sendiri, menjumlahkan sama dengan mengambil keluaran cabang bergiliran: $y[Ln + m] = (e_m * x)[n]$. ¦ $\uparrow L$ then $H(z) = \sum_mz^{-m}E_m(z^L)$. By Noble: $E_m(z)$ first at the low rate, then $\uparrow L$, then $z^{-m}$. Since each branch is nonzero only in its own phase, adding is the same as taking the branch outputs in turn: $y[Ln + m] = (e_m * x)[n]$.
. Tiap keluaran memakai satu cabang: $\frac PL$ perkalian. Itulah angka 108 di materi Mengubah laju sampling. ¦ Each output uses one branch: $\frac PL$ multiplications. That is where the 108 in the Changing the sampling rate lesson comes from.
}
{ **Filter CIC:** tunjukkan bahwa $\left(\frac{1-z^{-M}}{1-z^{-1}}\right)^K$ lalu $\downarrow M$ bisa dibuat **tanpa perkalian**, dan bahwa integrator yang meluap nggak apa-apa. ¦ **CIC filters:** show that $\left(\frac{1-z^{-M}}{1-z^{-1}}\right)^K$ followed by $\downarrow M$ can be built with **no multiplications**, and that overflowing integrators do no harm.
. Itu $K$ rata-rata bergerak. Noble memindahkan $1 - z^{-M}$ ke belakang desimasi sebagai $1 - z^{-1}$. Jadi: $K$ akumulator di laju tinggi, desimasi, $K$ pengurang di laju rendah. Hanya penjumlahan. ¦ These are $K$ moving averages. Noble moves $1 - z^{-M}$ past the decimator as $1 - z^{-1}$. So: $K$ accumulators at the high rate, decimation, $K$ differences at the low rate. Only additions.
. Komplemen dua dengan $B$ bit adalah aritmetika modulo $2^B$, dan semua operasinya penjumlahan. Hasil akhirnya benar modulo $2^B$. Karena keluaran sebenarnya paling besar $M^K$ kali masukan, cukup $B \ge B_{in} + K\log_2M$ supaya hasil modulo itu hasil yang benar. $\blacksquare$ ¦ Two's complement with $B$ bits is arithmetic modulo $2^B$, and every operation is an addition. The final result is right modulo $2^B$. Since the true output is at most $M^K$ times the input, $B \ge B_{in} + K\log_2M$ is enough for the result modulo $2^B$ to be the true one. $\blacksquare$
}
{ Rancang penerima yang memisahkan 64 kanal sama lebar sekaligus. Berapa biayanya kalau dibuat dengan 64 filter terpisah, dan kalau dengan polyphase dan FFT? ¦ Design a receiver that separates 64 equal channels at once. What does it cost with 64 separate filters, and with polyphase plus an FFT?
. Kanal $k$: geser ke 0 dengan $W_{64}^{kn}$, low-pass $h$, desimasi 64. Tulis $n = 64r$ dan indeks $h$ sebagai $64q + m$: ¦ Channel $k$: shift to 0 with $W_{64}^{kn}$, low-pass $h$, decimate by 64. Write $n = 64r$ and the index of $h$ as $64q + m$:
= y_k[r] = \sum_{m=0}^{63}W_{64}^{-km}\underbrace{\sum_qe_m[q]\,x[64(r-q)-m]}_{v_m[r]}
. $W_{64}^{k\cdot64r} = 1$, jadi pergeserannya hilang dan yang tersisa **satu** DFT terhadap $m$ dari keluaran 64 cabang. ¦ $W_{64}^{k\cdot64r} = 1$, so the shift disappears and what remains is **one** DFT over $m$ of the 64 branch outputs.
. Dengan $P = 1024$, tiap 64 sampel masukan: terpisah $64\cdot1024 = 65\,536$ perkalian (ditambah pergeseran). Bersama: 1024 di cabang ditambah $32\cdot6 = 192$ di FFT: **54 kali** lebih hemat. Beginilah radio perangkat lunak dan teleskop radio bekerja. ¦ With $P = 1024$, per 64 input samples: separately $64\cdot1024 = 65\,536$ multiplications (plus the shifts). Together: 1024 in the branches plus $32\cdot6 = 192$ in the FFT: **54 times** cheaper. This is how software radios and radio telescopes work.
}
? $h$ dengan 60 koefisien, $M = 5$. Berapa koefisien per cabang? ¦ $h$ has 60 coefficients, $M = 5$. How many per branch?
+ 12
- 60
- 5
- 300
^ $\frac{60}{5}$.
? $e_1[k]$ untuk $M = 3$ berisi... ¦ $e_1[k]$ for $M = 3$ contains...
+ $h[1], h[4], h[7], \dots$
- $h[0], h[3], h[6], \dots$
- $h[1], h[2], h[3], \dots$
- $h[3], h[4], h[5], \dots$
^ $h[3k + 1]$.
? $\downarrow3$ lalu $G(z)$ setara dengan... ¦ $\downarrow3$ then $G(z)$ equals...
+ $G(z^3)$ lalu $\downarrow3$ ¦ $G(z^3)$ then $\downarrow3$
- $G(z)$ lalu $\downarrow3$ ¦ $G(z)$ then $\downarrow3$
- $G(z^{1/3})$ lalu $\downarrow3$ ¦ $G(z^{1/3})$ then $\downarrow3$
- $3G(z)$ lalu $\downarrow3$ ¦ $3G(z)$ then $\downarrow3$
^ Satu penunda di laju rendah adalah tiga di laju tinggi. ¦ One delay at the low rate is three at the high rate.
? Kenapa desimasi bertahap lebih murah? ¦ Why is multistage decimation cheaper?
+ Transisi yang tajam dikerjakan di laju rendah ¦ The sharp transition is done at the low rate
- Karena filternya lebih sedikit ¦ Because there are fewer filters
- Karena aliasing-nya hilang sendiri ¦ Because aliasing cancels by itself
- Karena fasenya lurus ¦ Because the phase is linear
^ Panjang FIR ditentukan lebar transisi **relatif** terhadap lajunya. ¦ An FIR's length depends on the transition width **relative** to its rate.
? CIC dengan $M = 16$, $K = 3$, masukan 12 bit. Lebar akumulator? ¦ A CIC with $M = 16$, $K = 3$ and 12-bit input. The accumulator width?
+ 24 bit ¦ 24 bits
- 12 bit ¦ 12 bits
- 16 bit ¦ 16 bits
- 60 bit ¦ 60 bits
^ $12 + 3\cdot4$.
? Di bank filter dua kanal, siapa yang menghapus aliasing? ¦ In a two-channel filter bank, what removes the aliasing?
+ Filter sintesis yang dipilih supaya kedua alias saling hapus ¦ Synthesis filters chosen so that the two aliases cancel
- Low-pass yang sangat tajam ¦ A very sharp low-pass
- Laju sampling yang lebih tinggi ¦ A higher sampling rate
- Nggak ada, aliasing tetap tersisa ¦ Nothing, some aliasing always remains
^ Tiap kanal boleh kena aliasing parah. ¦ Each channel may be badly aliased.
`),
];
