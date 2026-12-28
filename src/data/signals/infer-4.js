// Signals, systems and inference, part 4: estimating spectra, testing hypotheses, radar.
// The program dsp/welch.py prints what the lesson shows.
import { lesson } from '../notation.js';

export const INFER_DECIDE = [
lesson('in-periodogram', 'in-putus', 'Menaksir spektrum ¦ Estimating a spectrum', 'Bab ini menjelaskan cara menaksir spektrum daya dari sebuah rekaman, dan mengapa rekaman yang lebih panjang saja tidak cukup. ¦ This chapter explains how to estimate a power spectrum from a recording, and why a longer recording alone is not enough.', String.raw`
. Seorang teknisi merekam getaran sebuah mesin dan ingin tahu di frekuensi mana dayanya. Ia menghitung transformasi Fouriernya dan mendapat gambar yang penuh duri. Ia merekam sepuluh kali lebih lama, dan durinya tetap ada. Bab ini menjelaskan mengapa, dan apa yang harus dilakukan. ¦ A technician records the vibration of a machine and wants to know at which frequencies its power lies. They compute the Fourier transform and get a picture full of spikes. They record ten times longer, and the spikes are still there. This chapter explains why, and what to do.
. Yang dicari adalah [rapat spektral daya](#/signals/lessons/in-psd) $S(e^{j\omega})$. Yang tersedia adalah $N$ sampel $x[0],\dots,x[N-1]$ dari satu rekaman. ¦ What we look for is the [power spectral density](#/signals/lessons/in-psd) $S(e^{j\omega})$. What we have are $N$ samples $x[0],\dots,x[N-1]$ of one recording.
: Periodogram $P(\omega)$ ¦ Periodogram $P(\omega)$ :: Taksiran spektrum $P(\omega)=\frac1N\left|\sum_{n=0}^{N-1}x[n]e^{-j\omega n}\right|^2$ dari satu rekaman. ¦ The estimate $P(\omega)=\frac1N\left|\sum_{n=0}^{N-1}x[n]e^{-j\omega n}\right|^2$ of the spectrum from one recording.
: Bias taksiran ¦ Bias of an estimate :: Selisih antara rata-rata taksirannya dan nilai yang sebenarnya. ¦ The difference between the mean of the estimate and the true value.
. Sebuah taksiran bisa meleset dengan dua cara. Rata-ratanya bisa salah (bias), dan nilainya bisa berubah-ubah dari rekaman ke rekaman (variansi). Periodogram punya kedua masalah itu. ¦ An estimate can be off in two ways. Its mean can be wrong (bias), and its value can vary from recording to recording (variance). The periodogram has both problems.
# Kabur dan berisik ¦ Blurred and noisy
{! **Bias.** $E[P(\omega)]$ adalah $S$ yang dikaburkan: $E[P(\omega)]=\frac1{2\pi}\int S(\theta)\,F_N(\omega-\theta)\,d\theta$ dengan $F_N(\omega)=\frac1N\left(\frac{\sin(N\omega/2)}{\sin(\omega/2)}\right)^2$. Untuk $N\to\infty$ kaburannya hilang. ¦ **Bias.** $E[P(\omega)]$ is a blurred version of $S$: $E[P(\omega)]=\frac1{2\pi}\int S(\theta)\,F_N(\omega-\theta)\,d\theta$ with $F_N(\omega)=\frac1N\left(\frac{\sin(N\omega/2)}{\sin(\omega/2)}\right)^2$. As $N\to\infty$ the blur goes away.
. **Asumsi:** prosesnya WSS dan berrata-rata nol, dan $S$ kontinu. ¦ **Assumptions:** the process is WSS with mean zero, and $S$ is continuous.
. **Langkah 1.** Di [bab spektrum](#/signals/lessons/in-psd) sudah dihitung $E[P]=\sum\left(1-\frac{|m|}N\right)R[m]e^{-j\omega m}$. Mengalikan $R$ dengan segitiga itu berarti mengonvolusi $S$ dengan transformasi segitiganya, yaitu $F_N$. ¦ **Step 1.** The [chapter on spectra](#/signals/lessons/in-psd) already found $E[P]=\sum\left(1-\frac{|m|}N\right)R[m]e^{-j\omega m}$. Multiplying $R$ by that triangle means convolving $S$ with the transform of the triangle, which is $F_N$.
. **Langkah 2.** $F_N\ge0$, luasnya $2\pi$, dan lebar puncaknya sekitar $\frac{2\pi}N$. Kalau $N$ membesar, ia menjadi impuls, dan $E[P]\to S$. $\blacksquare$ ¦ **Step 2.** $F_N\ge0$, its area is $2\pi$, and its peak is about $\frac{2\pi}N$ wide. As $N$ grows it becomes an impulse, and $E[P]\to S$. $\blacksquare$
. **Artinya.** Ekor $F_N$ hanya turun seperti $\frac1{N\omega^2}$. Karena itu puncak yang kuat **bocor** ke lembah yang jauh. ¦ **What it means.** The tails of $F_N$ fall only like $\frac1{N\omega^2}$. That is why a strong peak **leaks** into distant valleys.
. **Batas berlakunya:** sebuah [jendela](#/signals/lessons/fir-jendela) seperti jendela Hann membuat ekornya turun lebih cepat. Harganya, puncaknya menjadi dua kali lebih lebar. ¦ **Where it stops:** a [window](#/signals/lessons/fir-jendela) such as the Hann window makes the tails fall faster. The price is a peak twice as wide.
}
{! **Variansi.** Untuk derau putih Gauss, $\frac PS$ di frekuensi DFT bersebaran eksponensial dengan rata-rata 1, **berapa pun $N$**. Simpangan bakunya selalu 100% dari $S$. ¦ **Variance.** For white Gaussian noise, $\frac PS$ at the DFT frequencies has an exponential distribution with mean 1, **whatever $N$ is**. Its standard deviation is always 100% of $S$.
. **Asumsi:** deraunya putih dan Gauss, dan $\omega=\frac{2\pi k}N$ dengan $k\ne0,\frac N2$. ¦ **Assumptions:** the noise is white and Gaussian, and $\omega=\frac{2\pi k}N$ with $k\ne0,\frac N2$.
. **Langkah 1.** Bagian real dan imajiner dari $X_N$ adalah jumlah variabel Gauss, jadi keduanya Gauss. Variansinya $\sigma^2\sum\cos^2=\frac{N\sigma^2}2$ dan $\sigma^2\sum\sin^2=\frac{N\sigma^2}2$. Kovariansinya $\sigma^2\sum\sin\cos=0$, jadi keduanya saling bebas. ¦ **Step 1.** The real and imaginary parts of $X_N$ are sums of Gaussian variables, so both are Gaussian. Their variances are $\sigma^2\sum\cos^2=\frac{N\sigma^2}2$ and $\sigma^2\sum\sin^2=\frac{N\sigma^2}2$. Their covariance is $\sigma^2\sum\sin\cos=0$, so they are independent.
. **Langkah 2.** Jumlah kuadrat dua variabel Gauss yang bebas dan bervariansi sama bersebaran eksponensial, di sini dengan rata-rata $N\sigma^2$. Bagi dengan $N$. $\blacksquare$ ¦ **Step 2.** The sum of the squares of two independent Gaussian variables of equal variance has an exponential distribution, here with mean $N\sigma^2$. Divide by $N$. $\blacksquare$
. **Artinya.** Data tambahan dipakai untuk **lebih banyak** titik frekuensi, bukan untuk titik yang lebih teliti. Itulah sebabnya durinya tidak hilang. ¦ **What it means.** Extra data goes into **more** frequency points, not into more precise ones. That is why the spikes do not go away.
. **Batas berlakunya:** untuk spektrum yang tidak rata hasilnya tetap sama selama $S$ hampir tidak berubah dalam lebar $\frac{2\pi}N$. Sinus murni berbeda: puncaknya tumbuh sebanding dengan $N$. ¦ **Where it stops:** for a spectrum that is not flat the same holds as long as $S$ hardly changes over a width $\frac{2\pi}N$. A pure sinusoid is different: its peak grows in proportion to $N$.
}
# Rata-ratakan ¦ Average
. Obatnya adalah rata-rata. Potong rekamannya, hitung satu periodogram dari setiap potongan, lalu ambil rata-ratanya. ¦ The cure is averaging. Cut the recording into pieces, compute one periodogram from each piece, and take their mean.
: Metode Bartlett ¦ Bartlett’s method :: Rata-rata periodogram dari $K$ potongan yang masing-masing sepanjang $L$, dengan $KL=N$. ¦ The mean of the periodograms of $K$ pieces of length $L$ each, with $KL=N$.
: Metode Welch ¦ Welch’s method :: Seperti metode Bartlett, tetapi setiap potongan dikalikan sebuah jendela, dan potongan-potongannya bertumpuk separuh. ¦ Like Bartlett’s method, but every piece is multiplied by a window, and the pieces overlap by half.
. Untuk Bartlett simpangan baku relatifnya turun menjadi $\frac1{\sqrt K}$, karena $K$ potongannya hampir saling bebas. Ketajaman frekuensinya $\Delta f$, yaitu jarak terkecil dua garis yang masih bisa dibedakan, ditentukan oleh panjang potongannya. Di sini $f_s$ laju samplingnya: ¦ For Bartlett the relative standard deviation falls to $\frac1{\sqrt K}$, because the $K$ pieces are almost independent. The frequency resolution $\Delta f$, the smallest distance at which two lines can still be told apart, is set by the length of the pieces. Here $f_s$ is the sampling rate:
= \frac{\sigma_{\hat S}}S=\frac1{\sqrt K},\qquad\Delta f\approx\frac{f_s}L,\qquad KL=N
. Program berikut membandingkan ketiga cara untuk sebuah spektrum yang diketahui. Kolom terakhir adalah taksiran di lembah dibagi nilai yang sebenarnya, jadi yang ideal adalah 1. ¦ The following program compares the three methods for a known spectrum. The last column is the estimate in the valley divided by the true value, so the ideal is 1.
$ welch.py
> welch
{= Mengapa metode Bartlett meleset 46% di lembah itu, dan mengapa metode Welch lebih baik di kedua kolom? ¦ Why is Bartlett’s method 46% off in that valley, and why is Welch’s method better in both columns?
. **Kebocoran.** Puncak spektrum ini ratusan kali lebih tinggi dari lembahnya. Potongan 256 sampel tanpa jendela membocorkan puncak itu ke lembahnya. Jendela Hann menghentikan kebocoran itu. ¦ **Leakage.** The peak of this spectrum is hundreds of times higher than its valley. Pieces of 256 samples without a window leak that peak into the valley. The Hann window stops the leak.
. **Variansi.** Jendela mengecilkan data di tepi setiap potongan. Tumpang tindih separuh memakai data itu kembali di potongan yang berikutnya, sehingga ada 127 potongan yang hampir bebas. Tantangan pertama membuktikannya. ¦ **Variance.** The window shrinks the data at the edges of every piece. Half overlap uses that data again in the next piece, so there are 127 almost independent pieces. The first challenge proves this.
}
{= Getaran sebuah mesin direkam selama 60 detik dengan 1000 sampel per detik. Kita ingin membedakan garis-garis yang berjarak 2 Hz. Seberapa teliti spektrumnya dengan metode Bartlett? ¦ The vibration of a machine is recorded for 60 seconds at 1000 samples per second. We want to tell lines 2 Hz apart. How precise is the spectrum with Bartlett’s method?
. **Panjang potongannya.** $L=\frac{1000}2=500$, jadi $K=\frac{60000}{500}=120$. Simpangan baku relatifnya $\frac1{\sqrt{120}}=9\%$, atau sekitar 0.4 dB. ¦ **The length of the pieces.** $L=\frac{1000}2=500$, so $K=\frac{60000}{500}=120$. The relative standard deviation is $\frac1{\sqrt{120}}=9\%$, or about 0.4 dB.
. **Kalau ingin lebih tajam.** Untuk 0.2 Hz hanya ada $K=12$ potongan, jadi simpangannya 29%. Dengan rekaman yang sama ketajaman dibayar dengan ketelitian. ¦ **If we want it sharper.** For 0.2 Hz there are only $K=12$ pieces, so the deviation is 29%. With the same recording, resolution is paid for with precision.
}
& in-welch Taksiran spektrum dari 4096 sampel yang sama, dan spektrum sebenarnya (log₁₀). Penggeser: jumlah potongan ($2^k$). ¦ Estimates from the same 4096 samples, and the true spectrum (log₁₀). Slider: the number of pieces ($2^k$).
# Ringkasan ¦ Summary
| Cara ¦ Method | Simpangan relatif ¦ Relative deviation | Ketajaman ¦ Resolution |
| Satu periodogram ¦ One periodogram | $1$ | $\frac{f_s}N$ |
| Bartlett, $K$ potongan ¦ Bartlett, $K$ pieces | $\frac1{\sqrt K}$ | $\frac{f_s}L$ |
| Welch, Hann, tumpang separuh ¦ Welch, Hann, half overlap | $\approx\sqrt{\frac{0.53}K}$ | $\approx\frac{2f_s}L$ |
# Tantangan ¦ Challenges
{ **Keuntungan tumpang tindih.** Dua potongan derau putih Gauss dikalikan jendela $w$ sepanjang $L$ dan bertumpuk separuh. Buktikan bahwa korelasi kedua periodogramnya $\left(\frac{\sum w[n]w[n+L/2]}{\sum w^2}\right)^2$, dan hitung nilainya untuk jendela Hann. Seberapa kecil variansinya dibandingkan dengan tanpa tumpang tindih? ¦ **The gain of overlap.** Two pieces of white Gaussian noise are multiplied by a window $w$ of length $L$ and overlap by half. Prove that the correlation of their periodograms is $\left(\frac{\sum w[n]w[n+L/2]}{\sum w^2}\right)^2$, and compute it for the Hann window. How small is the variance compared with no overlap?
. **Bukti.** $X_1,X_2$ adalah variabel Gauss kompleks dengan $E[X_1\overline{X_2}]=\sigma^2e^{j\phi}\sum w[n+L/2]w[n]$. Untuk variabel seperti itu $\operatorname{cov}(|X_1|^2,|X_2|^2)=|E[X_1\overline{X_2}]|^2$. ¦ **Proof.** $X_1,X_2$ are complex Gaussian variables with $E[X_1\overline{X_2}]=\sigma^2e^{j\phi}\sum w[n+L/2]w[n]$. For such variables $\operatorname{cov}(|X_1|^2,|X_2|^2)=|E[X_1\overline{X_2}]|^2$.
. **Hann.** $w=\sin^2\pi t$: $\int_0^{1/2}\sin^2\pi t\cos^2\pi t\,dt=\frac1{16}$ dan $\int_0^1\sin^4\pi t\,dt=\frac38$. Perbandingannya $\frac16$, jadi korelasinya hanya $\frac1{36}$. ¦ **Hann.** $w=\sin^2\pi t$: $\int_0^{1/2}\sin^2\pi t\cos^2\pi t\,dt=\frac1{16}$ and $\int_0^1\sin^4\pi t\,dt=\frac38$. The ratio is $\frac16$, so the correlation is only $\frac1{36}$.
. **Variansinya.** Potongannya dua kali lebih banyak: $\frac1{2K}\left(1+\frac2{36}\right)=\frac{0.528}K$. Variansinya hampir separuh, tanpa data tambahan. $\blacksquare$ ¦ **The variance.** There are twice as many pieces: $\frac1{2K}\left(1+\frac2{36}\right)=\frac{0.528}K$. The variance is almost halved, without extra data. $\blacksquare$
}
{ **Puncak yang kebetulan.** Di antara 512 titik periodogram derau putih ada satu puncak setinggi 9 kali rata-ratanya. Apakah itu tanda sinus yang tersembunyi, atau kebetulan? Berapa ambangnya supaya peluang salah sangka hanya 1%? Seberapa kecil sinus yang masih bisa ditemukan dalam 1024 sampel? ¦ **A peak by chance.** Among 512 periodogram points of white noise one peak is 9 times the mean. Is that the sign of a hidden sinusoid, or chance? What threshold gives a probability of only 1% of being fooled? How small a sinusoid can still be found in 1024 samples?
. **Kebetulan atau bukan.** $P(\text{maks}>T)=1-(1-e^{-T})^{512}\approx512e^{-T}$. Untuk $T=9$ itu 6.1%. Kebetulan seperti itu cukup sering terjadi, jadi puncaknya belum bisa dipercaya. ¦ **Chance or not.** $P(\max>T)=1-(1-e^{-T})^{512}\approx512e^{-T}$. For $T=9$ this is 6.1%. Such a coincidence is fairly common, so the peak cannot be trusted yet.
. **Ambangnya.** $512e^{-T}=0.01$ memberi $T=\ln51200=10.8$. ¦ **The threshold.** $512e^{-T}=0.01$ gives $T=\ln51200=10.8$.
. **Sinus terkecil.** Sinus beramplitudo $A$ tepat di sebuah titik DFT memberi $\frac{NA^2}4$. Itu mencapai ambangnya kalau $A=\sqrt{\frac{4\cdot10.8}{1024}}\sigma=0.21\sigma$. Dayanya 17 dB di bawah daya deraunya. $\blacksquare$ ¦ **The smallest sinusoid.** A sinusoid of amplitude $A$ exactly on a DFT point gives $\frac{NA^2}4$. It reaches the threshold when $A=\sqrt{\frac{4\cdot10.8}{1024}}\sigma=0.21\sigma$. Its power is 17 dB below that of the noise. $\blacksquare$
}
{ **Mengapa dB.** Rata-rata $K$ periodogram yang saling bebas, dibagi $S$, punya rata-rata 1 dan variansi $\frac1K$. Buktikan bahwa logaritmanya punya simpangan baku yang sama di **semua** frekuensi, sekitar $\frac{4.34}{\sqrt K}$ dB. Mengapa spektrum hampir selalu digambar dalam dB? ¦ **Why dB.** The mean of $K$ independent periodograms, divided by $S$, has mean 1 and variance $\frac1K$. Prove that its logarithm has the same standard deviation at **all** frequencies, about $\frac{4.34}{\sqrt K}$ dB. Why are spectra almost always drawn in dB?
. **Bukti.** Tulis $\hat S=S(1+\epsilon)$. Maka $10\log_{10}\hat S=10\log_{10}S+10\log_{10}(1+\epsilon)$, dan $10\log_{10}(1+\epsilon)\approx4.34\epsilon$ untuk $\epsilon$ yang kecil. ¦ **Proof.** Write $\hat S=S(1+\epsilon)$. Then $10\log_{10}\hat S=10\log_{10}S+10\log_{10}(1+\epsilon)$, and $10\log_{10}(1+\epsilon)\approx4.34\epsilon$ for small $\epsilon$.
. **Artinya.** Galatnya sebanding dengan $S$. Di skala biasa puncaknya terlihat berisik dan lembahnya terlihat sempurna. Dalam dB satu pita galat berlaku di mana-mana. $\blacksquare$ ¦ **What it means.** The error is proportional to $S$. On a plain scale the peaks look noisy and the valleys look perfect. In dB one error band holds everywhere. $\blacksquare$
}
? Sebuah rekaman dibuat 4 kali lebih panjang, dan darinya dihitung **satu** periodogram. Apa yang terjadi pada simpangan relatifnya? ¦ A recording is made 4 times longer, and **one** periodogram is computed from it. What happens to its relative deviation?
+ Tidak berubah ¦ It does not change
- Menjadi separuh ¦ It is halved
- Menjadi seperempat ¦ It becomes a quarter
- Menjadi dua kali ¦ It doubles
^ Hanya titik frekuensinya yang menjadi 4 kali lebih banyak. ¦ Only the number of frequency points becomes 4 times larger.
? Berapa simpangan relatif metode Bartlett dengan $K=100$? ¦ What is the relative deviation of Bartlett’s method with $K=100$?
+ 10%
- 1%
- 100%
- 50%
^ $\frac1{\sqrt{100}}$.
? $f_s=8$ kHz dan setiap potongan berisi 400 sampel. Berapa kira-kira ketajamannya? ¦ $f_s=8$ kHz and every piece holds 400 samples. What is the resolution, approximately?
+ 20 Hz
- 400 Hz
- 2 Hz
- 8 Hz
^ $\frac{8000}{400}$.
? Lembah di sebelah puncak yang tinggi terlihat terlalu dangkal. Apa obatnya? ¦ A valley beside a high peak looks too shallow. What is the cure?
+ Memakai jendela ¦ Using a window
- Lebih banyak rata-rata ¦ More averaging
- Potongan yang lebih pendek ¦ Shorter pieces
- Menaikkan $f_s$ ¦ Raising $f_s$
^ Itu kebocoran, yaitu bias. Rata-rata hanya mengurangi variansi. ¦ That is leakage, which is a bias. Averaging only reduces the variance.
? Data dipotong menjadi bagian yang terlalu pendek. Seperti apa spektrumnya? ¦ The data is cut into pieces that are too short. What does the spectrum look like?
+ Halus, tetapi puncaknya melebar ¦ Smooth, but with widened peaks
- Tajam, tetapi berisik ¦ Sharp, but noisy
- Halus dan tajam ¦ Smooth and sharp
- Berisik, dan puncaknya melebar ¦ Noisy, and with widened peaks
^ $K$ menjadi besar, dan $L$ menjadi kecil. ¦ $K$ becomes large, and $L$ becomes small.
? $N$ dilipatduakan. Apa yang terjadi pada puncak periodogram sebuah sinus murni? ¦ $N$ is doubled. What happens to the periodogram peak of a pure sinusoid?
+ Tingginya menjadi dua kali ¦ Its height doubles
- Tingginya tetap ¦ Its height stays the same
- Tingginya menjadi empat kali ¦ Its height quadruples
- Tingginya menjadi separuh ¦ Its height is halved
^ Puncaknya $\frac{NA^2}4$, sedangkan deraunya tetap. ¦ The peak is $\frac{NA^2}4$, while the noise stays the same.
`),

lesson('in-uji', 'in-putus', 'Uji hipotesis ¦ Hypothesis testing', 'Bab ini menjelaskan cara memutuskan apakah sesuatu ada atau tidak, dan mengapa aturan terbaik selalu membandingkan satu perbandingan peluang dengan satu ambang. ¦ This chapter explains how to decide whether something is there or not, and why the best rule always compares one likelihood ratio with one threshold.', String.raw`
. Sebuah detektor asap harus berbunyi kalau ada kebakaran, dan diam kalau seseorang memanggang roti. Pengukurannya sebuah bilangan yang berderau, dan jawabannya hanya "ya" atau "tidak". Di mana ambangnya harus diletakkan? ¦ A smoke detector must sound if there is a fire, and stay silent when someone makes toast. Its measurement is a noisy number, and its answer is only "yes" or "no". Where should the threshold be placed?
: Hipotesis $H_0$ dan $H_1$ ¦ Hypotheses $H_0$ and $H_1$ :: Dua kemungkinan yang harus dipilih. Pada $H_0$ hanya ada derau, dan pada $H_1$ ada sesuatu. Datanya $x$ punya rapat peluang $f_0(x)$ atau $f_1(x)$. ¦ The two possibilities to choose from. Under $H_0$ there is only noise, and under $H_1$ something is there. The data $x$ has the density $f_0(x)$ or $f_1(x)$.
: Peluang alarm palsu $P_F$ ¦ False alarm probability $P_F$ :: Peluang aturannya berkata $H_1$, padahal $H_0$ yang benar. ¦ The probability that the rule says $H_1$ although $H_0$ is true.
: Peluang deteksi $P_D$ ¦ Detection probability $P_D$ :: Peluang aturannya berkata $H_1$ kalau $H_1$ memang benar. Peluang lolos, yaitu tidak terdeteksi, adalah $1-P_D$. ¦ The probability that the rule says $H_1$ when $H_1$ is indeed true. The probability of a miss is $1-P_D$.
. Kalau peluang awal kedua hipotesis diketahui, kita bisa memakai [aturan MAP](#/signals/lessons/kd-lapisan), yang memilih hipotesis yang paling mungkin. Tetapi sering peluang awal itu tidak ada. Berapa peluang sebuah kebakaran malam ini? Untuk keadaan seperti itu kita menetapkan $P_F$ yang masih bisa diterima, lalu mencari $P_D$ yang terbesar. ¦ If the prior probabilities of the two hypotheses are known, we can use the [MAP rule](#/signals/lessons/kd-lapisan), which picks the most probable hypothesis. But often there is no such prior. What is the probability of a fire tonight? In that situation we fix the $P_F$ that we can accept, and look for the largest $P_D$.
# Lema Neyman-Pearson ¦ The Neyman-Pearson lemma
: Perbandingan peluang $\Lambda(x)$ ¦ Likelihood ratio $\Lambda(x)$ :: $\Lambda(x)=\frac{f_1(x)}{f_0(x)}$. Ia mengatakan berapa kali lebih wajar datanya kalau $H_1$ benar daripada kalau $H_0$ benar. ¦ $\Lambda(x)=\frac{f_1(x)}{f_0(x)}$. It says how many times more likely the data is if $H_1$ is true than if $H_0$ is true.
{! Di antara semua aturan dengan alarm palsu paling banyak $\alpha$, $P_D$ yang terbesar dicapai oleh aturan "pilih $H_1$ kalau $\Lambda(x)=\frac{f_1(x)}{f_0(x)}>\eta$", dengan ambang $\eta$ yang dipilih supaya $P_F=\alpha$. ¦ Among all rules with a false alarm probability of at most $\alpha$, the largest $P_D$ is reached by the rule "choose $H_1$ when $\Lambda(x)=\frac{f_1(x)}{f_0(x)}>\eta$", with the threshold $\eta$ chosen so that $P_F=\alpha$.
. **Asumsi:** kedua rapat peluangnya diketahui dengan tepat, dan $P(\Lambda=\eta)=0$. Kalau tidak nol, lemparlah sebuah koin tepat di batasnya. ¦ **Assumptions:** both densities are known exactly, and $P(\Lambda=\eta)=0$. If it is not zero, toss a coin exactly on the border.
. **Langkah 1: bandingkan dua aturan.** Misalkan $\varphi(x)\in[0,1]$ peluang memilih $H_1$ menurut aturan ini, dan $\varphi'(x)$ menurut aturan lain. Di tempat $f_1>\eta f_0$ berlaku $\varphi=1\ge\varphi'$, dan di tempat $f_1<\eta f_0$ berlaku $\varphi=0\le\varphi'$. Jadi hasil kali berikut tidak pernah negatif: ¦ **Step 1: compare two rules.** Let $\varphi(x)\in[0,1]$ be the probability of choosing $H_1$ under this rule, and $\varphi'(x)$ under another rule. Where $f_1>\eta f_0$ we have $\varphi=1\ge\varphi'$, and where $f_1<\eta f_0$ we have $\varphi=0\le\varphi'$. So the following product is never negative:
= (\varphi-\varphi')(f_1-\eta f_0)\ge0\ \Rightarrow\ P_D-P_D'\ge\eta\,(P_F-P_F')\ge0
. **Langkah 2: integralkan.** Ketaksamaan yang kedua adalah integral yang pertama atas semua $x$. Yang terakhir berlaku karena $P_F=\alpha\ge P_F'$. $\blacksquare$ ¦ **Step 2: integrate.** The second inequality is the integral of the first over all $x$. The last one holds because $P_F=\alpha\ge P_F'$. $\blacksquare$
. **Artinya.** Dari seluruh datanya, $\Lambda$ (atau logaritmanya) adalah satu-satunya bilangan yang perlu disimpan untuk memutuskan. ¦ **What it means.** Of all the data, $\Lambda$ (or its logarithm) is the only number that must be kept in order to decide.
. **Batas berlakunya:** kalau $f_1$ memuat parameter yang tidak diketahui, misalnya besar sasarannya, aturan terbaiknya bisa berbeda untuk setiap nilai parameter itu. Kadang-kadang aturannya sama untuk semua nilai, seperti di contoh berikut. ¦ **Where it stops:** if $f_1$ contains an unknown parameter, such as the size of the target, the best rule may differ for every value of that parameter. Sometimes the rule is the same for all values, as in the following example.
}
{= $x$ adalah variabel Gauss dengan simpangan baku 1. Rata-ratanya 0 pada $H_0$ dan $d>0$ pada $H_1$. Cari aturan terbaiknya, dan $P_D$ untuk $\alpha=1\%$ dan $d=2$. ¦ $x$ is a Gaussian variable of standard deviation 1. Its mean is 0 under $H_0$ and $d>0$ under $H_1$. Find the best rule, and $P_D$ for $\alpha=1\%$ and $d=2$.
. **Aturannya.** $\ln\Lambda=dx-\frac{d^2}2$ naik terhadap $x$, jadi aturannya $x>\gamma$ dengan $Q(\gamma)=\alpha$. Di sini $Q(\gamma)$ adalah peluang variabel Gauss baku melebihi $\gamma$. Untuk 1% $\gamma=2.326$, dan ambang itu tidak bergantung pada $d$. ¦ **The rule.** $\ln\Lambda=dx-\frac{d^2}2$ rises with $x$, so the rule is $x>\gamma$ with $Q(\gamma)=\alpha$. Here $Q(\gamma)$ is the probability that a standard Gaussian variable exceeds $\gamma$. For 1% $\gamma=2.326$, and that threshold does not depend on $d$.
. **Peluang deteksinya** adalah peluang variabel dengan rata-rata $d$ melebihi $\gamma$: ¦ **The detection probability** is the probability that a variable of mean $d$ exceeds $\gamma$:
= P_D=Q\left(Q^{-1}(P_F)-d\right)=Q(0.326)=0.372
. **Artinya.** Sinyal yang dua kali lebih besar dari simpangan deraunya pun lebih sering lolos daripada terdeteksi. ¦ **What it means.** Even a signal twice as large as the deviation of the noise is missed more often than it is detected.
}
# Kurva ROC ¦ The ROC curve
. Setiap ambang memberi satu pasangan $(P_F,P_D)$. Dengan menggerakkan ambangnya kita mendapat sebuah kurva yang menggambarkan semua kemungkinan dari satu alat uji. ¦ Every threshold gives one pair $(P_F,P_D)$. Moving the threshold gives a curve that describes everything one test can do.
: Kurva ROC ¦ ROC curve :: Grafik $P_D$ terhadap $P_F$ untuk semua ambang. Singkatan dari receiver operating characteristic. ¦ The graph of $P_D$ against $P_F$ over all thresholds. The letters stand for receiver operating characteristic.
{! Untuk uji perbandingan peluang, kemiringan kurva ROC di setiap titik adalah $\eta$ dan kurvanya cekung. Luas di bawahnya adalah peluang bahwa satu contoh dari $H_1$ punya $\Lambda$ lebih besar daripada satu contoh dari $H_0$. ¦ For a likelihood ratio test, the slope of the ROC curve at every point is $\eta$ and the curve is concave. The area under it is the probability that a sample from $H_1$ has a larger $\Lambda$ than a sample from $H_0$.
. **Asumsi:** $\Lambda$ punya rapat peluang $g_0$ dan $g_1$ pada kedua hipotesis, dan kedua contohnya saling bebas. ¦ **Assumptions:** $\Lambda$ has the densities $g_0$ and $g_1$ under the two hypotheses, and the two samples are independent.
. **Langkah 1: kemiringannya.** Di semua $x$ dengan $\Lambda(x)=\ell$ berlaku $f_1=\ell f_0$, jadi $g_1(\ell)=\ell\,g_0(\ell)$. Maka $\frac{dP_D}{dP_F}=\frac{-g_1(\eta)}{-g_0(\eta)}=\eta$. ¦ **Step 1: the slope.** At every $x$ with $\Lambda(x)=\ell$ we have $f_1=\ell f_0$, so $g_1(\ell)=\ell\,g_0(\ell)$. Hence $\frac{dP_D}{dP_F}=\frac{-g_1(\eta)}{-g_0(\eta)}=\eta$.
. **Langkah 2: cekung.** $P_F$ membesar kalau $\eta$ mengecil, jadi kemiringannya menurun sepanjang kurva. ¦ **Step 2: concave.** $P_F$ grows as $\eta$ falls, so the slope decreases along the curve.
. **Langkah 3: luasnya.** $\int P_D\,dP_F=\int P(\Lambda_1>\eta)\,g_0(\eta)\,d\eta=P(\Lambda_1>\Lambda_0)$. $\blacksquare$ ¦ **Step 3: the area.** $\int P_D\,dP_F=\int P(\Lambda_1>\eta)\,g_0(\eta)\,d\eta=P(\Lambda_1>\Lambda_0)$. $\blacksquare$
. **Batas berlakunya:** luas itu merangkum semua ambang, padahal kita hanya bekerja di satu titik. Dua uji dengan luas yang sama bisa sangat berbeda di $P_F=10^{-6}$. ¦ **Where it stops:** the area sums up all thresholds, but we work at only one point. Two tests with the same area can be very different at $P_F=10^{-6}$.
}
{= Sebuah tes penyakit punya $P_D=99\%$ dan $P_F=1\%$. Penyakitnya diderita 1 dari 1000 orang. Hasil tes seseorang positif. Berapa peluang orang itu sakit? ¦ A medical test has $P_D=99\%$ and $P_F=1\%$. One person in 1000 has the disease. Someone tests positive. What is the probability that this person is ill?
. **Aturan Bayes.** $\frac{0.99\cdot0.001}{0.99\cdot0.001+0.01\cdot0.999}=9.0\%$. Orang yang sehat jauh lebih banyak, jadi sebagian besar hasil positif adalah alarm palsu. ¦ **Bayes’ rule.** $\frac{0.99\cdot0.001}{0.99\cdot0.001+0.01\cdot0.999}=9.0\%$. Healthy people are far more numerous, so most positive results are false alarms.
. **Tes kedua.** Kalau tes kedua yang saling bebas juga positif, perbandingan peluangnya dikalikan 99 sekali lagi. Peluang sakitnya menjadi 91%. ¦ **A second test.** If a second, independent test is positive too, the odds are multiplied by 99 once more. The probability of being ill becomes 91%.
}
& in-roc Kurva ROC untuk dua Gauss berjarak $d$. Penggeser: $d$. ¦ The ROC curve of two Gaussians a distance $d$ apart. Slider: $d$.
# Ringkasan ¦ Summary
| Lambang ¦ Symbol | Arti atau rumus ¦ Meaning or formula |
| $P_F$, $P_D$ | Peluang alarm palsu dan peluang deteksi ¦ False alarm and detection probability |
| $\Lambda(x)$ | $\frac{f_1(x)}{f_0(x)}$ |
| Aturan Neyman-Pearson ¦ Neyman-Pearson rule | $\Lambda>\eta$, dengan $\eta$ dari $P_F=\alpha$ ¦ $\Lambda>\eta$, with $\eta$ from $P_F=\alpha$ |
| Aturan MAP ¦ MAP rule | $\eta=\frac{P(H_0)}{P(H_1)}$ |
| Dua Gauss berjarak $d$ ¦ Two Gaussians $d$ apart | $P_D=Q(Q^{-1}(P_F)-d)$ |
# Tantangan ¦ Challenges
{ **Banyak pengukuran.** Ada $n$ pengukuran yang saling bebas, masing-masing Gauss dengan simpangan baku $\sigma$ dan rata-rata 0 atau $\mu$. Tunjukkan bahwa hanya rata-ratanya yang penting, dengan $d=\frac{\sqrt n\,\mu}\sigma$. Berapa $n$ untuk $P_F=0.1\%$ dan $P_D=99\%$ kalau $\mu=\frac\sigma2$? ¦ **Many measurements.** There are $n$ independent measurements, each Gaussian with standard deviation $\sigma$ and mean 0 or $\mu$. Show that only their average matters, with $d=\frac{\sqrt n\,\mu}\sigma$. What $n$ gives $P_F=0.1\%$ and $P_D=99\%$ if $\mu=\frac\sigma2$?
. **Bukti.** $\ln\Lambda=\sum\left(\frac{\mu x_i}{\sigma^2}-\frac{\mu^2}{2\sigma^2}\right)$ adalah fungsi naik dari $\sum x_i$. Jumlah itu bersimpangan baku $\sqrt n\sigma$, dan rata-ratanya bergeser $n\mu$. ¦ **Proof.** $\ln\Lambda=\sum\left(\frac{\mu x_i}{\sigma^2}-\frac{\mu^2}{2\sigma^2}\right)$ is an increasing function of $\sum x_i$. That sum has the standard deviation $\sqrt n\sigma$, and its mean shifts by $n\mu$.
. **Angkanya.** $d=Q^{-1}(0.001)+Q^{-1}(0.01)=3.090+2.326=5.417$. Dengan $d=\frac{\sqrt n}2$ didapat $n=(2d)^2=117.4$, jadi 118 pengukuran. $\blacksquare$ ¦ **The numbers.** $d=Q^{-1}(0.001)+Q^{-1}(0.01)=3.090+2.326=5.417$. With $d=\frac{\sqrt n}2$ we get $n=(2d)^2=117.4$, so 118 measurements. $\blacksquare$
}
{ **Pencacah foton.** Banyaknya hitungan $n$ bersebaran Poisson dengan rata-rata 1 (gelap) atau 5 (ada sinyal). Cari aturan terbaiknya, dan $P_F$ serta $P_D$ untuk ambang "paling sedikit 4". Bagaimana cara mendapat $P_F$ tepat 5%? ¦ **A photon counter.** The number of counts $n$ is Poisson with mean 1 (dark) or 5 (signal). Find the best rule, and $P_F$ and $P_D$ for the threshold "at least 4". How can we get $P_F=5\%$ exactly?
. **Aturannya.** $\Lambda=e^{-4}5^n$ naik terhadap $n$, jadi aturannya sebuah ambang pada hitungannya. ¦ **The rule.** $\Lambda=e^{-4}5^n$ rises with $n$, so the rule is a threshold on the count.
. **Peluangnya.** $P_F=1-e^{-1}\left(1+1+\frac12+\frac16\right)=1.90\%$ dan $P_D=1-e^{-5}\left(1+5+12.5+20.8\right)=73.5\%$. ¦ **The probabilities.** $P_F=1-e^{-1}\left(1+1+\frac12+\frac16\right)=1.90\%$ and $P_D=1-e^{-5}\left(1+5+12.5+20.8\right)=73.5\%$.
. **Tepat 5%.** $P(n=3|H_0)=6.13\%$. Kalau $n=3$, lemparlah koin yang berkata "ada" dengan peluang $\frac{5-1.90}{6.13}=0.506$. Maka $P_F=5\%$ dan $P_D=73.5+0.506\cdot14.0=80.6\%$. ¦ **Exactly 5%.** $P(n=3|H_0)=6.13\%$. When $n=3$, toss a coin that says "yes" with probability $\frac{5-1.90}{6.13}=0.506$. Then $P_F=5\%$ and $P_D=73.5+0.506\cdot14.0=80.6\%$.
. **Artinya.** Memutuskan dengan koin terlihat aneh, tetapi ia mengisi garis lurus di antara dua titik ROC. $\blacksquare$ ¦ **What it means.** Deciding with a coin looks odd, but it fills in the straight line between two ROC points. $\blacksquare$
}
{ **Jumlah galat terkecil.** Buktikan bahwa untuk aturan mana pun $P_F+(1-P_D)\ge1-\frac12\int|f_1-f_0|\,dx$. Kapan batas itu tercapai, dan berapa nilainya untuk dua Gauss berjarak $d$? ¦ **The least total error.** Prove that for any rule $P_F+(1-P_D)\ge1-\frac12\int|f_1-f_0|\,dx$. When is the bound reached, and what is it for two Gaussians a distance $d$ apart?
. **Bukti.** $P_D-P_F=\int\varphi(f_1-f_0)\le\int_{f_1>f_0}(f_1-f_0)$. Kedua rapat punya luas 1, jadi bagian positif dan bagian negatif selisihnya sama besar, masing-masing $\frac12\int|f_1-f_0|$. Batasnya tercapai dengan $\eta=1$. ¦ **Proof.** $P_D-P_F=\int\varphi(f_1-f_0)\le\int_{f_1>f_0}(f_1-f_0)$. Both densities have area 1, so the positive and the negative part of their difference are equal, $\frac12\int|f_1-f_0|$ each. The bound is reached with $\eta=1$.
. **Dua Gauss.** Ambangnya di tengah, dan jumlah galatnya $2Q\left(\frac d2\right)$. Jarak $\frac12\int|f_1-f_0|$ juga dipakai untuk [membedakan keadaan kuantum](#/quantum/lessons/qc-kunci). $\blacksquare$ ¦ **Two Gaussians.** The threshold is in the middle, and the total error is $2Q\left(\frac d2\right)$. The distance $\frac12\int|f_1-f_0|$ is also used to [tell quantum states apart](#/quantum/lessons/qc-kunci). $\blacksquare$
}
? Ambang $\eta$ dinaikkan. Apa yang terjadi pada $P_F$ dan $P_D$? ¦ The threshold $\eta$ is raised. What happens to $P_F$ and $P_D$?
+ Keduanya turun ¦ Both fall
- Keduanya naik ¦ Both rise
- $P_F$ turun dan $P_D$ naik ¦ $P_F$ falls and $P_D$ rises
- $P_F$ naik dan $P_D$ turun ¦ $P_F$ rises and $P_D$ falls
^ Aturannya lebih jarang memilih $H_1$, entah itu benar atau salah. ¦ The rule chooses $H_1$ less often, whether that is right or wrong.
? Sebuah uji punya titik ROC di bawah diagonal. Apa artinya? ¦ A test has a ROC point below the diagonal. What does that mean?
+ Kalau jawabannya dibalik, uji itu lebih baik daripada menebak ¦ If its answer is reversed, the test is better than guessing
- Uji itu yang terbaik ¦ The test is the best possible
- Itu mustahil terjadi ¦ That is impossible
- Kedua sebarannya pasti sama ¦ The two distributions must be equal
^ Setelah dibalik titiknya $(1-P_F,1-P_D)$, dan itu ada di atas diagonal. ¦ Reversed, the point is $(1-P_F,1-P_D)$, which lies above the diagonal.
? Apa artinya kalau luas di bawah kurva ROC 0.5? ¦ What does an area of 0.5 under the ROC curve mean?
+ Uji itu sama dengan menebak secara acak ¦ The test is the same as guessing at random
- Uji itu benar separuh waktu di semua ambang ¦ The test is right half the time at every threshold
- Uji itu sempurna ¦ The test is perfect
- $P_D=0.5$ di semua ambang ¦ $P_D=0.5$ at every threshold
^ $P(\Lambda_1>\Lambda_0)=\frac12$.
? Alarm palsunya harus $10^{-6}$. Bagian mana dari rapat peluangnya yang paling perlu diketahui dengan teliti? ¦ The false alarm probability must be $10^{-6}$. Which part of the densities must be known most precisely?
+ Ekor dari $f_0$ ¦ The tail of $f_0$
- Puncak dari $f_0$ ¦ The peak of $f_0$
- Puncak dari $f_1$ ¦ The peak of $f_1$
- Rata-rata dari $f_1$ ¦ The mean of $f_1$
^ Ambangnya terletak di sana. ¦ That is where the threshold lies.
? Jarak $d$ harus naik dari 2 ke 4 dengan merata-ratakan lebih banyak pengukuran yang sejenis. Berapa kali lebih banyak data yang dibutuhkan? ¦ The distance $d$ must go from 2 to 4 by averaging more measurements of the same kind. How many times more data is needed?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- 16 kali ¦ 16 times
- $\sqrt2$ kali ¦ $\sqrt2$ times
^ $d\propto\sqrt n$.
? Apa beda aturan Neyman-Pearson dan aturan MAP? ¦ How do the Neyman-Pearson rule and the MAP rule differ?
+ Hanya cara memilih ambangnya ¦ Only in how the threshold is chosen
- Besaran yang dibandingkan dengan ambang ¦ In the quantity compared with the threshold
- Salah satunya nonlinear ¦ One of them is nonlinear
- Keduanya selalu sama ¦ They are always the same
^ Keduanya membandingkan $\Lambda$ dengan sebuah ambang. Untuk MAP $\eta=\frac{P(H_0)}{P(H_1)}$. ¦ Both compare $\Lambda$ with a threshold. For MAP $\eta=\frac{P(H_0)}{P(H_1)}$.
`),

lesson('in-radar', 'in-putus', 'Radar ¦ Radar systems', 'Bab ini menjelaskan cara menemukan gema di antara derau yang berwarna, sasaran yang gemanya berubah-ubah, dan ambang yang menyesuaikan diri. ¦ This chapter explains how to find an echo in coloured noise, targets whose echo fluctuates, and a threshold that adapts itself.', String.raw`
. Radar memancarkan sebuah pulsa pendek dan mendengarkan gemanya. Waktu tunda gemanya memberi jarak sasarannya. Kesulitannya adalah gema itu sangat lemah, dan laut serta hujan juga memantulkan pulsanya. ¦ A radar sends out a short pulse and listens for its echo. The delay of the echo gives the distance of the target. The difficulty is that the echo is very weak, and the sea and the rain reflect the pulse as well.
. Di sini bertemu semua yang sudah kita pelajari: sinyal yang bentuknya diketahui, derau yang harus dikenal dari datanya, dan satu [keputusan](#/signals/lessons/in-uji). [Filter cocok](#/signals/lessons/kd-tebak) untuk derau putih sudah dibuktikan. Gema dari laut dan hujan tidak putih, jadi kita mulai dari sana. ¦ Here everything we have learnt comes together: a signal of known shape, noise that must be learnt from the data, and one [decision](#/signals/lessons/in-uji). The [matched filter](#/signals/lessons/kd-tebak) for white noise has been proved. The echoes of sea and rain are not white, so we begin there.
: SNR keluaran ¦ Output SNR :: Kuadrat nilai sinyal di keluaran filter dibagi variansi derau di sana. Singkatan dari signal-to-noise ratio. ¦ The square of the signal value at the output of the filter divided by the variance of the noise there. The letters stand for signal-to-noise ratio.
# Derau berwarna ¦ Coloured noise
{! Pulsa $\mathbf p$ terkubur dalam derau dengan matriks kovariansi $C$. Filter linear dengan SNR terbesar adalah $\mathbf g=C^{-1}\mathbf p$, dan SNR-nya $\mathbf p^TC^{-1}\mathbf p$. Untuk sinyal yang panjang SNR itu menjadi $\frac1{2\pi}\int\frac{|P(e^{j\omega})|^2}{S_v(e^{j\omega})}\,d\omega$. ¦ A pulse $\mathbf p$ is buried in noise with covariance matrix $C$. The linear filter with the greatest SNR is $\mathbf g=C^{-1}\mathbf p$, and its SNR is $\mathbf p^TC^{-1}\mathbf p$. For long signals this SNR becomes $\frac1{2\pi}\int\frac{|P(e^{j\omega})|^2}{S_v(e^{j\omega})}\,d\omega$.
. **Asumsi:** $C$ diketahui dan punya invers, dan waktu tiba gemanya diketahui. Dalam praktik semua waktu tiba dicoba satu demi satu. ¦ **Assumptions:** $C$ is known and invertible, and the arrival time of the echo is known. In practice all arrival times are tried one after another.
. **Langkah 1: tulis SNR-nya.** Keluaran $\mathbf g^T\mathbf x$ punya SNR $\frac{(\mathbf g^T\mathbf p)^2}{\mathbf g^TC\mathbf g}$. Tulis $C=BB^T$ dan $\mathbf u=B^T\mathbf g$, lalu pakai ketaksamaan Cauchy-Schwarz: ¦ **Step 1: write the SNR.** The output $\mathbf g^T\mathbf x$ has the SNR $\frac{(\mathbf g^T\mathbf p)^2}{\mathbf g^TC\mathbf g}$. Write $C=BB^T$ and $\mathbf u=B^T\mathbf g$, and use the Cauchy-Schwarz inequality:
= \frac{(\mathbf u^TB^{-1}\mathbf p)^2}{\mathbf u^T\mathbf u}\le\left\|B^{-1}\mathbf p\right\|^2=\mathbf p^TC^{-1}\mathbf p
. **Langkah 2: kapan sama.** Keduanya sama kalau $\mathbf u\propto B^{-1}\mathbf p$, yaitu $\mathbf g\propto C^{-1}\mathbf p$. ¦ **Step 2: when equal.** The two are equal when $\mathbf u\propto B^{-1}\mathbf p$, that is $\mathbf g\propto C^{-1}\mathbf p$.
. **Langkah 3: sinyal panjang.** Untuk derau WSS dengan $S_v=|H|^2$, matriks $B^{-1}$ menjadi [filter pemutih](#/signals/lessons/in-psd) $\frac1H$, dan teorema Parseval memberi integralnya. $\blacksquare$ ¦ **Step 3: long signals.** For WSS noise with $S_v=|H|^2$, the matrix $B^{-1}$ becomes the [whitening filter](#/signals/lessons/in-psd) $\frac1H$, and Parseval’s theorem gives the integral. $\blacksquare$
. **Artinya.** Putihkan deraunya dulu, lalu cocokkan dengan pulsa yang ikut berubah oleh pemutih itu. Kalau deraunya Gauss, ini juga uji Neyman-Pearson, karena $\ln\Lambda=\mathbf p^TC^{-1}\mathbf x-\frac12\mathbf p^TC^{-1}\mathbf p$, dan $d^2$ sama dengan SNR-nya. ¦ **What it means.** First whiten the noise, then match with the pulse as changed by that whitener. If the noise is Gaussian this is also the Neyman-Pearson test, because $\ln\Lambda=\mathbf p^TC^{-1}\mathbf x-\frac12\mathbf p^TC^{-1}\mathbf p$, and $d^2$ equals the SNR.
. **Batas berlakunya:** kalau $S_v\to0$ di suatu frekuensi, SNR-nya tak hingga menurut rumus ini. Di dunia nyata selalu ada derau putih dari penguatnya sendiri. ¦ **Where it stops:** if $S_v\to0$ at some frequency, the SNR is infinite by this formula. In the real world there is always white noise from the amplifier itself.
}
{= Derau bervariansi 1 punya korelasi $\rho=0.9$ antara dua sampel bertetangga. Bandingkan pulsa $[1,1]$ dan $[1,-1]$. ¦ Noise of variance 1 has the correlation $\rho=0.9$ between neighbouring samples. Compare the pulses $[1,1]$ and $[1,-1]$.
. **Hitung.** $C^{-1}=\frac1{1-\rho^2}\begin{bmatrix}1&-\rho\\-\rho&1\end{bmatrix}$. SNR untuk $[1,1]$ adalah $\frac2{1+\rho}=1.05$, dan untuk $[1,-1]$ adalah $\frac2{1-\rho}=20$. ¦ **Compute.** $C^{-1}=\frac1{1-\rho^2}\begin{bmatrix}1&-\rho\\-\rho&1\end{bmatrix}$. The SNR for $[1,1]$ is $\frac2{1+\rho}=1.05$, and for $[1,-1]$ it is $\frac2{1-\rho}=20$.
. **Artinya.** Energi kedua pulsa sama, tetapi hasilnya berbeda 19 kali. Pancarkanlah di frekuensi yang deraunya lemah. Radar Doppler memakai ini: gema dari tanah sama dari pulsa ke pulsa, jadi selisih dua pulsa menghapusnya. ¦ **What it means.** The two pulses have equal energy, but the results differ by a factor of 19. Transmit at the frequencies where the noise is weak. Doppler radar uses this: ground echoes are the same from pulse to pulse, so the difference of two pulses erases them.
}
# Sasaran yang berkedip ¦ Targets that flicker
. Gema sebuah pesawat adalah jumlah pantulan dari sayap, badan dan ekornya. Fasenya berubah setiap kali pesawat itu berputar sedikit, sehingga pantulan-pantulan itu kadang saling menguatkan dan kadang saling menghapus. Gemanya "berkedip". ¦ The echo of an aircraft is the sum of reflections from its wings, body and tail. Their phases change whenever the aircraft turns a little, so the reflections sometimes reinforce and sometimes cancel each other. The echo "flickers".
. Menurut [teorema limit pusat](#/math/lessons/pr-pusat) jumlah banyak pantulan seperti itu mendekati variabel Gauss kompleks berrata-rata nol. Daya rata-rata keluaran filternya kita buat 1 kalau hanya ada derau. ¦ By the [central limit theorem](#/math/lessons/pr-pusat) the sum of many such reflections is close to a complex Gaussian variable of mean zero. We scale the filter output so that its mean power is 1 when there is only noise.
{! Keluaran filter $x$ adalah Gauss kompleks berrata-rata nol, dengan daya rata-rata 1 tanpa sasaran dan $1+\text{SNR}$ dengan sasaran. Uji terbaiknya adalah sebuah ambang pada daya $|x|^2$, dan $P_D=P_F^{\,1/(1+\text{SNR})}$. ¦ The filter output $x$ is complex Gaussian with mean zero, with mean power 1 without a target and $1+\text{SNR}$ with one. The best test is a threshold on the power $|x|^2$, and $P_D=P_F^{\,1/(1+\text{SNR})}$.
. **Asumsi:** hanya satu pulsa, dan daya deraunya diketahui. ¦ **Assumptions:** only one pulse, and the noise power is known.
. **Langkah 1: ujinya.** Daya $z=|x|^2$ bersebaran eksponensial. Dengan $s=$ SNR berlaku $\Lambda=\frac{\frac1{1+s}e^{-z/(1+s)}}{e^{-z}}$. Itu naik terhadap $z$, jadi ambang pada $z$ adalah uji yang terbaik. ¦ **Step 1: the test.** The power $z=|x|^2$ has an exponential distribution. With $s=$ SNR we have $\Lambda=\frac{\frac1{1+s}e^{-z/(1+s)}}{e^{-z}}$. This rises with $z$, so a threshold on $z$ is the best test.
. **Langkah 2: peluangnya.** Untuk ambang $T$, $P_F=e^{-T}$ dan $P_D=e^{-T/(1+s)}$. Hapus $T$ dari kedua persamaan itu. $\blacksquare$ ¦ **Step 2: the probabilities.** For a threshold $T$, $P_F=e^{-T}$ and $P_D=e^{-T/(1+s)}$. Eliminate $T$ from the two equations. $\blacksquare$
. **Batas berlakunya:** gema sebuah bola logam tidak berkedip, dan untuk SNR yang tinggi $P_D$-nya jauh lebih baik dari rumus ini. ¦ **Where it stops:** the echo of a metal sphere does not flicker, and at high SNR its $P_D$ is far better than this formula.
}
{= Berapa SNR yang dibutuhkan untuk $P_F=10^{-6}$ dan $P_D=90\%$? Sebuah radar menjangkau 100 km dengan SNR itu. Berapa jangkauannya kalau $P_D=50\%$ sudah cukup? ¦ What SNR is needed for $P_F=10^{-6}$ and $P_D=90\%$? A radar reaches 100 km at that SNR. How far does it reach if $P_D=50\%$ is enough?
. **SNR-nya.** $1+s=\frac{\ln10^{-6}}{\ln0.9}=131.1$, jadi $s=130$ atau 21.1 dB. ¦ **The SNR.** $1+s=\frac{\ln10^{-6}}{\ln0.9}=131.1$, so $s=130$ or 21.1 dB.
. **Jangkauannya.** Untuk $P_D=0.5$ didapat $s=18.9$. Daya gema turun seperti $\frac1{r^4}$, karena gelombangnya menyebar seperti $\frac1{r^2}$ saat pergi dan sekali lagi saat pulang. Jadi $r=100\left(\frac{130}{18.9}\right)^{1/4}=162$ km. ¦ **The range.** For $P_D=0.5$ we get $s=18.9$. The echo power falls like $\frac1{r^4}$, because the wave spreads like $\frac1{r^2}$ on the way out and again on the way back. So $r=100\left(\frac{130}{18.9}\right)^{1/4}=162$ km.
}
& in-kedip Peluang terdeteksi terhadap SNR (dB), sasaran berkedip dan sasaran tetap. Penggeser: pangkat alarm palsu, $P_F=10^{-k}$. ¦ Detection chance against SNR (dB) for a flickering and a steady target. Slider: the exponent of the false alarm rate, $P_F=10^{-k}$.
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Filter cocok untuk derau berwarna ¦ Matched filter for coloured noise | $\mathbf g=C^{-1}\mathbf p$ |
| SNR terbesar ¦ Greatest SNR | $\mathbf p^TC^{-1}\mathbf p$ |
| Sasaran berkedip ¦ Flickering target | $P_D=P_F^{1/(1+\text{SNR})}$ |
| Daya gema ¦ Echo power | $\propto\frac1{r^4}$ |
| Ketajaman jarak, pita $W$ ¦ Range resolution, bandwidth $W$ | $\frac c{2W}$ |
# Tantangan ¦ Challenges
{ **Ambang yang menyesuaikan diri (CFAR).** Daya derau di sebuah sel tidak diketahui. Ia ditaksir dengan rata-rata daya $M$ sel di sekitarnya, $\hat\sigma^2$, dan ambangnya $\alpha\hat\sigma^2$. Buktikan $P_F=\left(1+\frac\alpha M\right)^{-M}$, **berapa pun** daya deraunya. Berapa $\alpha$ untuk $M=16$ dan $P_F=10^{-6}$, dan berapa dB kerugiannya? ¦ **A threshold that adapts (CFAR).** The noise power in a cell is unknown. It is estimated by the mean power of $M$ cells around it, $\hat\sigma^2$, and the threshold is $\alpha\hat\sigma^2$. Prove $P_F=\left(1+\frac\alpha M\right)^{-M}$, **whatever** the noise power is. What is $\alpha$ for $M=16$ and $P_F=10^{-6}$, and how many dB are lost?
. **Bukti.** Untuk $\hat\sigma^2$ tertentu peluang alarm palsunya $e^{-\alpha\hat\sigma^2/\sigma^2}$. Besaran $M\frac{\hat\sigma^2}{\sigma^2}$ adalah jumlah $M$ variabel eksponensial yang saling bebas dengan rata-rata 1. Untuk masing-masing $E[e^{-tE_1}]=\frac1{1+t}$ dengan $t=\frac\alpha M$, dan hasil kalinya memberi rumus itu. ¦ **Proof.** For a given $\hat\sigma^2$ the false alarm probability is $e^{-\alpha\hat\sigma^2/\sigma^2}$. The quantity $M\frac{\hat\sigma^2}{\sigma^2}$ is a sum of $M$ independent exponential variables of mean 1. For each of them $E[e^{-tE_1}]=\frac1{1+t}$ with $t=\frac\alpha M$, and the product gives the formula.
. **Angkanya.** $\alpha=16\left(10^{6/16}-1\right)=21.9$. Kalau daya deraunya diketahui, ambangnya $\ln10^6=13.8$. Jadi ambangnya 2.0 dB lebih tinggi, dan itulah harga karena deraunya dipelajari dari 16 sel saja. $\blacksquare$ ¦ **The numbers.** $\alpha=16\left(10^{6/16}-1\right)=21.9$. If the noise power were known, the threshold would be $\ln10^6=13.8$. So the threshold is 2.0 dB higher, and that is the price of learning the noise from only 16 cells. $\blacksquare$
}
{ **Seteliti apa jaraknya.** Gema $p(t-\tau)$ berenergi $E$ tiba dalam derau putih berapat $\frac{N_0}2$, dengan $\text{SNR}=\frac{2E}{N_0}$ yang besar. Buktikan bahwa waktu puncak keluaran filter cocoknya punya simpangan baku $\frac1{\beta\sqrt{\text{SNR}}}$, dengan $\beta^2=\frac{\int\omega^2|P|^2}{\int|P|^2}$. ¦ **How precise the range is.** An echo $p(t-\tau)$ of energy $E$ arrives in white noise of density $\frac{N_0}2$, with a large $\text{SNR}=\frac{2E}{N_0}$. Prove that the time of the peak of the matched filter output has the standard deviation $\frac1{\beta\sqrt{\text{SNR}}}$, with $\beta^2=\frac{\int\omega^2|P|^2}{\int|P|^2}$.
. **Langkah 1.** Keluarannya $r_p(t)+n(t)$, dengan $r_p(t)\approx E\left(1-\frac{\beta^2t^2}2\right)$ di dekat puncak. Turunannya nol di $t=\frac{n'(0)}{E\beta^2}$. ¦ **Step 1.** The output is $r_p(t)+n(t)$, with $r_p(t)\approx E\left(1-\frac{\beta^2t^2}2\right)$ near the peak. Its derivative is zero at $t=\frac{n'(0)}{E\beta^2}$.
. **Langkah 2.** $n$ punya spektrum $\frac{N_0}2|P|^2$, jadi $\operatorname{var}(n')=\frac{N_0}2E\beta^2$. Maka $\operatorname{var}(t)=\frac{N_0}{2E\beta^2}$. ¦ **Step 2.** $n$ has the spectrum $\frac{N_0}2|P|^2$, so $\operatorname{var}(n')=\frac{N_0}2E\beta^2$. Hence $\operatorname{var}(t)=\frac{N_0}{2E\beta^2}$.
. **Angkanya.** Untuk pita rata selebar $W$ hertz, $\beta=\frac{\pi W}{\sqrt3}$. Dengan $W=20$ MHz dan SNR 20 dB hasilnya 2.8 ns, yaitu 41 cm. Itu jauh lebih halus dari $\frac c{2W}=7.5$ m, yang menentukan apakah **dua** sasaran bisa dibedakan. $\blacksquare$ ¦ **The numbers.** For a flat band of width $W$ hertz, $\beta=\frac{\pi W}{\sqrt3}$. With $W=20$ MHz and an SNR of 20 dB this gives 2.8 ns, which is 41 cm. That is far finer than $\frac c{2W}=7.5$ m, which decides whether **two** targets can be told apart. $\blacksquare$
}
{ **Mengukur kecepatan.** Sebuah radar mengirim $M$ pulsa dengan jarak waktu $T$. Tunjukkan bahwa filter cocok untuk sasaran berkecepatan $v$ adalah satu titik DFT dari gema-gemanya, dengan SNR $M$ kali lipat. Berapa ketajaman dan batas kecepatannya untuk 10 GHz, $T=100$ µs dan $M=128$? ¦ **Measuring speed.** A radar sends $M$ pulses a time $T$ apart. Show that the matched filter for a target of speed $v$ is one DFT point of its echoes, with $M$ times the SNR. What are the speed resolution and the speed limit for 10 GHz, $T=100$ µs and $M=128$?
. **Bukti.** Jaraknya berubah $vT$ per pulsa, dan gelombangnya menempuh jarak itu dua kali. Fasenya jadi berubah $\phi=\frac{4\pi vT}\lambda$, dan gema ke-$m$ adalah $ae^{jm\phi}$. Mencocokkannya berarti menghitung $\sum x_me^{-jm\phi}$, yaitu sebuah titik DFT. Amplitudonya tumbuh $M$ kali dan daya deraunya juga $M$ kali, jadi SNR-nya $M$ kali. ¦ **Proof.** The range changes by $vT$ per pulse, and the wave travels that distance twice. So the phase changes by $\phi=\frac{4\pi vT}\lambda$, and echo number $m$ is $ae^{jm\phi}$. Matching it means computing $\sum x_me^{-jm\phi}$, a DFT point. The amplitude grows $M$ times and the noise power $M$ times as well, so the SNR grows $M$ times.
. **Angkanya.** $\lambda=3$ cm. Ketajamannya $\frac\lambda{2MT}=1.17$ m/s. Syarat $|\phi|<\pi$ memberi $|v|<\frac\lambda{4T}=75$ m/s. Kecepatan yang lebih besar terlipat, seperti pada [aliasing](#/signals/lessons/sampling). $\blacksquare$ ¦ **The numbers.** $\lambda=3$ cm. The resolution is $\frac\lambda{2MT}=1.17$ m/s. The condition $|\phi|<\pi$ gives $|v|<\frac\lambda{4T}=75$ m/s. Higher speeds fold over, as in [aliasing](#/signals/lessons/sampling). $\blacksquare$
}
? Deraunya kuat di sekitar $\omega_0$. Apa yang dilakukan filter cocoknya di sana? ¦ The noise is strong around $\omega_0$. What does the matched filter do there?
+ Ia melemahkan $\omega_0$ ¦ It attenuates $\omega_0$
- Ia menguatkan $\omega_0$ ¦ It boosts $\omega_0$
- Ia tidak berubah ¦ It does not change
- Ia hanya meneruskan $\omega_0$ ¦ It passes only $\omega_0$
^ $G\propto\frac{\overline P}{S_v}$.
? $P_F=10^{-4}$ dan SNR $s=3$ untuk sasaran yang berkedip. Berapa $P_D$? ¦ $P_F=10^{-4}$ and the SNR is $s=3$ for a flickering target. What is $P_D$?
+ 0.1
- 0.01
- 0.5
- 0.25
^ $(10^{-4})^{1/4}$.
? Daya pancar sebuah radar dinaikkan 16 kali. Apa yang terjadi pada jangkauannya? ¦ The transmitted power of a radar is raised 16 times. What happens to its range?
+ Menjadi 2 kali ¦ It becomes 2 times as long
- Menjadi 4 kali ¦ It becomes 4 times as long
- Menjadi 16 kali ¦ It becomes 16 times as long
- Menjadi 8 kali ¦ It becomes 8 times as long
^ Daya gemanya turun seperti $\frac1{r^4}$. ¦ The echo power falls like $\frac1{r^4}$.
? Mengapa CFAR memakai sel-sel tetangga? ¦ Why does CFAR use neighbouring cells?
+ Supaya peluang alarm palsunya tetap walaupun deraunya berubah ¦ To keep the false alarm probability constant when the noise changes
- Supaya SNR-nya naik ¦ To raise the SNR
- Supaya jaraknya lebih teliti ¦ To make the range more precise
- Supaya hitungannya lebih cepat ¦ To make the computation faster
^ CFAR adalah singkatan dari constant false alarm rate, laju alarm palsu yang tetap. ¦ CFAR stands for constant false alarm rate.
? Dua pesawat jaraknya hampir sama dari radar. Apa yang dibutuhkan untuk membedakannya? ¦ Two aircraft are at almost the same distance from the radar. What is needed to tell them apart?
+ Pita yang lebih lebar ¦ More bandwidth
- Daya yang lebih besar ¦ More power
- Pulsa yang lebih panjang ¦ Longer pulses
- Pulsa yang lebih banyak ¦ More pulses
^ Ketajaman jaraknya $\frac c{2W}$. ¦ The range resolution is $\frac c{2W}$.
? Radar di tantangan ketiga punya batas 75 m/s. Berapa yang terbaca untuk sasaran berkecepatan 100 m/s? ¦ The radar of the third challenge has a limit of 75 m/s. What does it read for a target at 100 m/s?
+ $-50$ m/s
- 75 m/s
- 25 m/s
- 100 m/s
^ Kecepatannya terlipat sebesar 150 m/s. ¦ The speed is folded by 150 m/s.
`),
];
