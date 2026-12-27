// Signals, systems and inference, part 2: random processes, noise through systems, power spectral density.
import { lesson } from '../notation.js';

export const INFER_NOISE = [
lesson('in-wss', 'in-acak', 'Proses acak ¦ Random processes', 'Derau yang aturannya nggak berubah menurut waktu, dan kapan satu rekaman panjang cukup untuk mengenalnya. ¦ Noise whose rules do not change with time, and when one long recording is enough to know it.', String.raw`
. Satu rekaman derau adalah satu dari banyak kemungkinan. **Proses acak** adalah seluruh kumpulan kemungkinan itu. Untuk filter linear kita cuma butuh dua hal: rata-rata dan korelasi. ¦ One recording of noise is one of many that could have happened. A **random process** is the whole collection. For linear filters we only need two things: the mean and the correlations.
. Prosesnya **WSS** (stasioner lemah) kalau rata-ratanya tetap dan $E[x[n+m]x[n]]=R[m]$ cuma bergantung pada jarak $m$. $C[m]=R[m]-\mu^2$. ¦ The process is **WSS** (wide-sense stationary) if its mean is constant and $E[x[n+m]x[n]]=R[m]$ depends only on the distance $m$. $C[m]=R[m]-\mu^2$.
# Bentuk yang boleh ¦ Allowed shapes
{! Untuk proses WSS: $R[-m]=R[m]$, $|R[m]|\le R[0]$, dan untuk bilangan $a_1,\dots,a_L$ mana pun $\sum_{i,j}a_ia_jR[i-j]\ge0$. Kalau $R[P]=R[0]$ untuk suatu $P\ne0$, maka $R$ periodik dengan periode $P$. ¦ For a WSS process: $R[-m]=R[m]$, $|R[m]|\le R[0]$, and for any numbers $a_1,\dots,a_L$, $\sum_{i,j}a_ia_jR[i-j]\ge0$. If $R[P]=R[0]$ for some $P\ne0$, then $R$ is periodic with period $P$.
. **Asumsi:** proses real dengan $R[0]<\infty$. ¦ **Assumption:** a real process with $R[0]<\infty$.
. Yang pertama dari definisi. Jumlahnya adalah $E\left[\left(\sum a_ix[i]\right)^2\right]\ge0$ ✓, dan dua suku dengan $a=(1,\pm1)$ memberi $R[0]\pm R[m]\ge0$ ✓. ¦ The first is the definition. The sum is $E\left[\left(\sum a_ix[i]\right)^2\right]\ge0$ ✓, and two terms with $a=(1,\pm1)$ give $R[0]\pm R[m]\ge0$ ✓.
. $R[P]=R[0]$ berarti $E\left[(x[n+P]-x[n])^2\right]=0$. Lalu Cauchy-Schwarz: ¦ $R[P]=R[0]$ means $E\left[(x[n+P]-x[n])^2\right]=0$. Then by Cauchy-Schwarz:
= \left|R[m+P]-R[m]\right|=\left|E\left[(x[m+P]-x[m])\,x[0]\right]\right|\le\sqrt{0\cdot R[0]}=0
. $\blacksquare$ Kebalikannya juga benar: setiap barisan yang lolos syarat jumlah itu adalah autokorelasi suatu proses (lewat [spektrumnya](#/signals/lessons/in-psd)). ¦ $\blacksquare$ The converse is true as well: every sequence passing the test of that sum is the autocorrelation of some process (through its [spectrum](#/signals/lessons/in-psd)).
. **Batas berlakunya:** $R$ yang sama bisa dimiliki proses yang sangat berbeda. Derau Gauss dan lemparan koin $\pm1$ sama-sama ber-$R[m]=\delta[m]$. ¦ **Where it stops:** very different processes can share one $R$. Gaussian noise and coin flips $\pm1$ both have $R[m]=\delta[m]$.
}
{= $x(t)=A\cos(\omega_0t+\Theta)$. WSS-kah kalau (a) $\Theta$ seragam di $[0,2\pi)$, (b) $\Theta=0$ dan $A$ acak berrata-rata nol? ¦ $x(t)=A\cos(\omega_0t+\Theta)$. Is it WSS if (a) $\Theta$ is uniform on $[0,2\pi)$, (b) $\Theta=0$ and $A$ is random with mean zero?
. (a) $E[x(t+\tau)x(t)]=\frac{A^2}2\left(\cos\omega_0\tau+E[\cos(2\omega_0t+\omega_0\tau+2\Theta)]\right)=\frac{A^2}2\cos\omega_0\tau$. Ya. ¦ (a) $E[x(t+\tau)x(t)]=\frac{A^2}2\left(\cos\omega_0\tau+E[\cos(2\omega_0t+\omega_0\tau+2\Theta)]\right)=\frac{A^2}2\cos\omega_0\tau$. Yes.
. (b) $E[x(t)^2]=E[A^2]\cos^2\omega_0t$ berubah menurut waktu. Nggak, walaupun rata-ratanya selalu nol. ¦ (b) $E[x(t)^2]=E[A^2]\cos^2\omega_0t$ changes with time. No, even though the mean is always zero.
}
# Satu rekaman panjang ¦ One long recording
{! Rata-rata $N$ sampel $\hat\mu=\frac1N\sum x[n]$ punya varians $\frac1N\sum_{|m|<N}\left(1-\frac{|m|}N\right)C[m]$. Kalau $C[m]\to0$, ia menuju $\mu$: satu rekaman panjang cukup (**ergodik** dalam rata-rata). ¦ The average of $N$ samples $\hat\mu=\frac1N\sum x[n]$ has variance $\frac1N\sum_{|m|<N}\left(1-\frac{|m|}N\right)C[m]$. If $C[m]\to0$, it tends to $\mu$: one long recording is enough (**ergodic** in the mean).
. **Asumsi:** WSS dengan $C[0]<\infty$. ¦ **Assumption:** WSS with $C[0]<\infty$.
. $\operatorname{var}(\hat\mu)=\frac1{N^2}\sum_{i,j}C[i-j]$, dan jarak $m$ muncul $N-|m|$ kali ✓. ¦ $\operatorname{var}(\hat\mu)=\frac1{N^2}\sum_{i,j}C[i-j]$, and the distance $m$ occurs $N-|m|$ times ✓.
. Kalau $|C[m]|<\varepsilon$ untuk $|m|>M$: jumlahnya $\le\frac{(2M+1)C[0]}N+2\varepsilon$, sekecil yang kamu mau. $\blacksquare$ ¦ If $|C[m]|<\varepsilon$ for $|m|>M$: the sum is $\le\frac{(2M+1)C[0]}N+2\varepsilon$, as small as you like. $\blacksquare$
. **Batas berlakunya:** kalau koin dilempar sekali di awal dan $x[n]=\pm1$ selamanya, prosesnya WSS tapi satu rekaman nggak pernah memberi tahu rata-ratanya. ¦ **Where it stops:** if a coin is flipped once at the start and $x[n]=\pm1$ forever, the process is WSS, yet one recording never reveals the mean.
}
{= $C[m]=0.9^{|m|}$. Seberapa teliti rata-rata 100 sampel, dan setara berapa sampel yang saling bebas? ¦ $C[m]=0.9^{|m|}$. How precise is the average of 100 samples, and how many independent samples is that worth?
. $\sum_{|m|<N}\left(1-\frac{|m|}N\right)a^{|m|}=\frac{1+a}{1-a}-\frac{2a(1-a^N)}{N(1-a)^2}=19-1.8=17.2$. Jadi variansnya 0.172, simpangannya 0.41. ¦ $\sum_{|m|<N}\left(1-\frac{|m|}N\right)a^{|m|}=\frac{1+a}{1-a}-\frac{2a(1-a^N)}{N(1-a)^2}=19-1.8=17.2$. So the variance is 0.172 and the standard deviation 0.41.
. Setara $\frac1{0.172}=5.8$ sampel bebas, bukan 100. Lupa soal ini adalah cara paling umum untuk terlalu yakin. ¦ Worth $\frac1{0.172}=5.8$ independent samples, not 100. Forgetting this is the commonest way to be overconfident.
}
& in-rekaman Dua rekaman dari proses orde satu yang sama, dengan simpangan 1. Penggeser: korelasi antarsampel. ¦ Two recordings of the same first-order process, with standard deviation 1. Slider: the correlation between neighbouring samples.
# Tantangan ¦ Challenges
{ (Telegraf acak) $x(t)=\pm1$ membalik tanda di saat-saat Poisson berlaju $\lambda$. Buktikan $R(\tau)=e^{-2\lambda|\tau|}$. Saklar bocor di transistor berperilaku begini. ¦ (Random telegraph) $x(t)=\pm1$ flips its sign at Poisson times of rate $\lambda$. Prove $R(\tau)=e^{-2\lambda|\tau|}$. A leaky trap in a transistor behaves like this.
. $x(t+\tau)x(t)=(-1)^K$ dengan $K$ Poisson berrata-rata $\lambda\tau$. ¦ $x(t+\tau)x(t)=(-1)^K$ with $K$ Poisson of mean $\lambda\tau$.
= E[(-1)^K]=e^{-\lambda\tau}\sum_k\frac{(-\lambda\tau)^k}{k!}=e^{-2\lambda\tau}
. $\blacksquare$ Bentuknya sama dengan derau yang lewat RC, padahal gelombangnya kotak. ¦ $\blacksquare$ The same shape as noise after an RC filter, though the waveform is square.
}
{ $R[0]=1$, $R[\pm1]=\rho$, dan nol di tempat lain. Untuk $\rho$ mana ini autokorelasi? Buat prosesnya. ¦ $R[0]=1$, $R[\pm1]=\rho$, and zero elsewhere. For which $\rho$ is this an autocorrelation? Build the process.
. Ambil $a_i=(-1)^i$ (atau semua 1): $\sum a_ia_jR[i-j]=L\mp2(L-1)\rho\ge0$ untuk semua $L$, jadi $|\rho|\le\frac12$. ¦ Take $a_i=(-1)^i$ (or all 1): $\sum a_ia_jR[i-j]=L\mp2(L-1)\rho\ge0$ for all $L$, so $|\rho|\le\frac12$.
. $x[n]=w[n]+bw[n-1]$ memberi $\rho=\frac b{1+b^2}$, yang mencakup seluruh $\left[-\frac12,\frac12\right]$ ✓. Jadi $0.8$ mustahil, walaupun kurang dari 1. $\blacksquare$ ¦ $x[n]=w[n]+bw[n-1]$ gives $\rho=\frac b{1+b^2}$, which covers all of $\left[-\frac12,\frac12\right]$ ✓. So $0.8$ is impossible, although it is below 1. $\blacksquare$
}
{ (Jalan acak) $x[n]=x[n-1]+w[n]$, $x[0]=0$, $w$ putih bervarians 1. Tunjukkan ia nggak WSS dan cari korelasi $x[n]$ dan $x[4n]$. Apakah selisihnya WSS? ¦ (Random walk) $x[n]=x[n-1]+w[n]$, $x[0]=0$, $w$ white of variance 1. Show that it is not WSS and find the correlation coefficient of $x[n]$ and $x[4n]$. Are its differences WSS?
. $\operatorname{var}(x[n])=n$, bertambah terus ✓. $E[x[n]x[k]]=\min(n,k)$. ¦ $\operatorname{var}(x[n])=n$, forever growing ✓. $E[x[n]x[k]]=\min(n,k)$.
. $\rho=\frac n{\sqrt{n\cdot4n}}=\frac12$, untuk $n$ mana pun: tetap berkorelasi, sejauh apa pun. Selisihnya $w[n]$, putih. Harga saham dimodelkan begini: selisihnya yang diolah, bukan harganya. $\blacksquare$ ¦ $\rho=\frac n{\sqrt{n\cdot4n}}=\frac12$ for every $n$: still correlated, however far. The differences are $w[n]$, white. Stock prices are modelled this way: one works with the differences, not the price. $\blacksquare$
}
? $R[m]=2+3(0.5)^{|m|}$ (rata-rata positif). Rata-rata dan varians? ¦ $R[m]=2+3(0.5)^{|m|}$ (positive mean). The mean and variance?
+ $\sqrt2$ dan 3 ¦ $\sqrt2$ and 3
- 2 dan 3 ¦ 2 and 3
- $\sqrt2$ dan 5 ¦ $\sqrt2$ and 5
- 0 dan 5 ¦ 0 and 5
^ $R[\infty]=\mu^2$, $C[0]=R[0]-\mu^2$.
? Mana yang mungkin $R[0],R[1],R[2]$? ¦ Which can be $R[0],R[1],R[2]$?
+ $1,\ 0.9,\ 0.8$
- $1,\ 0.9,\ 0$
- $1,\ 1.1,\ 1$
- $-1,\ 0,\ 0$
^ $R[2]\ge2R[1]^2-1=0.62$ dari matriks $3\times3$. ¦ $R[2]\ge2R[1]^2-1=0.62$ from the $3\times3$ matrix.
? Derau putih bervarians 4, rata-rata 100 sampel. Simpangannya? ¦ White noise of variance 4, average of 100 samples. Its standard deviation?
+ 0.2
- 0.04
- 0.4
- 2
^ $\sqrt{4/100}$.
? Koin dilempar sekali, $x[n]=\pm1$ selamanya. Prosesnya? ¦ A coin is flipped once and $x[n]=\pm1$ forever. The process is?
+ WSS tapi nggak ergodik ¦ WSS but not ergodic
- Ergodik tapi nggak WSS ¦ Ergodic but not WSS
- Keduanya ¦ Both
- Bukan keduanya ¦ Neither
^ $R[m]=1$ untuk semua $m$. ¦ $R[m]=1$ for all $m$.
? $R(\tau)$ derau putih waktu kontinu? ¦ $R(\tau)$ of continuous white noise?
+ Impuls ¦ An impulse
- Tetapan ¦ A constant
- Gauss ¦ A Gaussian
- Nol di mana-mana ¦ Zero everywhere
^ Variansnya tak hingga, jadi ia cuma berarti setelah difilter. ¦ Its variance is infinite, so it only makes sense after a filter.
? Dua proses WSS yang saling bebas berrata-rata nol dijumlah. $R$ jumlahnya? ¦ Two independent zero-mean WSS processes are added. The $R$ of the sum?
+ $R_1+R_2$
- $R_1R_2$
- $R_1*R_2$
- $\sqrt{R_1^2+R_2^2}$
^ Suku silangnya nol. ¦ The cross terms vanish.
`),

lesson('in-lewat', 'in-acak', 'Derau lewat sistem ¦ Noise through a system', 'Keluaran filter juga acak, dan korelasinya mengkhianati isi filter itu. ¦ The output of a filter is random too, and its correlations give the filter away.', String.raw`
# Dua konvolusi ¦ Two convolutions
{! $x$ WSS masuk ke sistem LTI stabil $h$. Keluarannya $y$ juga WSS, dengan $\mu_y=\mu_xH(1)$, korelasi silang $R_{yx}=h*R_x$, dan $R_y=h*\overleftarrow h*R_x$ dengan $\overleftarrow h[m]=h[-m]$. ¦ A WSS $x$ enters a stable LTI system $h$. The output $y$ is WSS as well, with $\mu_y=\mu_xH(1)$, cross-correlation $R_{yx}=h*R_x$, and $R_y=h*\overleftarrow h*R_x$ where $\overleftarrow h[m]=h[-m]$.
. **Asumsi:** $\sum|h|<\infty$, dan masukannya sudah menyala sejak lama. ¦ **Assumption:** $\sum|h|<\infty$, and the input has been on for a long time.
. $R_{yx}[m]=E\left[\sum_kh[k]x[n+m-k]\,x[n]\right]=\sum_kh[k]R_x[m-k]$ ✓, nggak bergantung pada $n$. ¦ $R_{yx}[m]=E\left[\sum_kh[k]x[n+m-k]\,x[n]\right]=\sum_kh[k]R_x[m-k]$ ✓, independent of $n$.
. $R_y[m]=E\left[y[n+m]\sum_kh[k]x[n-k]\right]=\sum_kh[k]R_{yx}[m+k]$, yaitu konvolusi dengan $h$ yang dibalik ✓. $\blacksquare$ ¦ $R_y[m]=E\left[y[n+m]\sum_kh[k]x[n-k]\right]=\sum_kh[k]R_{yx}[m+k]$, a convolution with $h$ reversed ✓. $\blacksquare$
. Untuk masukan putih bervarians $\sigma^2$: $R_{yx}[m]=\sigma^2h[m]$ dan $R_y=\sigma^2r_h$. Autokorelasi [materi pertama](#/signals/lessons/in-korelasi) kembali. ¦ For white input of variance $\sigma^2$: $R_{yx}[m]=\sigma^2h[m]$ and $R_y=\sigma^2r_h$. The autocorrelation of the [first lesson](#/signals/lessons/in-korelasi) is back.
. **Batas berlakunya:** kalau sistemnya baru dinyalakan, keluarannya belum WSS: variansnya sedang naik. ¦ **Where it stops:** if the system has just been switched on the output is not WSS yet: its variance is still rising.
}
{= Derau putih bervarians 1 masuk ke rata-rata bergerak 5 titik, dan ke $y[n]=0.9y[n-1]+0.1x[n]$. Berapa varians dan $R_y$ masing-masing? ¦ White noise of variance 1 enters a 5-point moving average, and $y[n]=0.9y[n-1]+0.1x[n]$. What are the variance and $R_y$ of each?
. Rata-rata: $\sum h^2=5\cdot0.04=0.2$, dan $R_y[m]=\frac{5-|m|}{25}$, segitiga yang habis di $m=5$. ¦ Average: $\sum h^2=5\cdot0.04=0.2$, and $R_y[m]=\frac{5-|m|}{25}$, a triangle that ends at $m=5$.
. Rekursif: $\frac{0.01}{1-0.81}=0.0526$, dan $R_y[m]=0.0526\cdot0.9^{|m|}$. Setara rata-rata $\frac{1+0.9}{1-0.9}=19$ titik, dengan satu memori saja. ¦ Recursive: $\frac{0.01}{1-0.81}=0.0526$, and $R_y[m]=0.0526\cdot0.9^{|m|}$. Worth an average of $\frac{1+0.9}{1-0.9}=19$ points, with a single memory.
}
# Mengenali kotak hitam ¦ Identifying a black box
. $R_{yx}=\sigma^2h$ berarti: masukkan derau, korelasikan keluaran dengan masukan, dan $h$ muncul. Nggak perlu impuls yang keras. ¦ $R_{yx}=\sigma^2h$ says: feed in noise, correlate output with input, and $h$ appears. No loud impulse needed.
{! Masukan $x[n]=\pm1$ acak saling bebas, keluaran terukur $z=h*x+v$ dengan $v$ bebas berrata-rata nol. Maka $\hat h[m]=\frac1N\sum_nz[n]x[n-m]$ nggak bias dan variansnya $\frac1N\left(\sigma_v^2+\sum_{k\ne m}h[k]^2\right)$. ¦ The input $x[n]=\pm1$ is random and independent, the measured output is $z=h*x+v$ with $v$ independent and mean zero. Then $\hat h[m]=\frac1N\sum_nz[n]x[n-m]$ is unbiased with variance $\frac1N\left(\sigma_v^2+\sum_{k\ne m}h[k]^2\right)$.
. **Asumsi:** $v$ putih, dan suku-suku di jumlah itu nggak berkorelasi satu sama lain (kita cek di bawah). ¦ **Assumption:** $v$ is white, and the terms of that sum are uncorrelated with one another (checked below).
. $z[n]x[n-m]=h[m]+\sum_{k\ne m}h[k]x[n-k]x[n-m]+v[n]x[n-m]$, karena $x^2=1$. Rata-ratanya $h[m]$ ✓. ¦ $z[n]x[n-m]=h[m]+\sum_{k\ne m}h[k]x[n-k]x[n-m]+v[n]x[n-m]$, since $x^2=1$. Its mean is $h[m]$ ✓.
. Sisanya $e_n$. Untuk $n\ne n'$, $E[e_ne_{n'}]$ berisi hasil kali empat $x$. Ia nol kecuali nilainya berpasangan, yaitu $n-k=n'-m$ dan $n-m=n'-k'$: itu memberi $h[m+d]h[m-d]$ dengan $d=n-n'$. ¦ Call the rest $e_n$. For $n\ne n'$, $E[e_ne_{n'}]$ holds products of four $x$. It vanishes unless they pair up, $n-k=n'-m$ and $n-m=n'-k'$: that gives $h[m+d]h[m-d]$ with $d=n-n'$.
. Jadi varians tepatnya $\frac1N\big(\sigma_v^2+\sum_{k\ne m}h[k]^2$ $+\sum_{d\ne0}h[m+d]h[m-d]\big)$, kecuali suku ujung $\frac1{N^2}$. Rumus di atas berlaku kalau suku terakhir kecil, misalnya untuk $m=0$ dan $h$ kausal, saat ia persis nol. $\blacksquare$ ¦ So the exact variance is $\frac1N\big(\sigma_v^2+\sum_{k\ne m}h[k]^2$ $+\sum_{d\ne0}h[m+d]h[m-d]\big)$, up to edge terms of order $\frac1{N^2}$. The formula above holds when the last sum is small, for instance for $m=0$ and causal $h$, when it is exactly zero. $\blacksquare$
. **Batas berlakunya:** galatnya nggak nol walaupun $v=0$: gema yang lain ikut jadi derau. Barisan yang autokorelasinya nol tepat (kode Golay, atau PN periodik) menghapusnya. ¦ **Where it stops:** the error is not zero even for $v=0$: the other echoes act as noise. Sequences whose autocorrelation is exactly zero (Golay codes, or periodic PN) remove it.
}
{= Ruang konser: $h$ dengan $\sum h^2=1$, derau penonton $\sigma_v^2=4$. Berapa lama derau $\pm1$ di 48 kHz harus dimainkan supaya tiap $h[m]$ diketahui sampai $\pm0.001$? ¦ A concert hall: $h$ with $\sum h^2=1$, audience noise $\sigma_v^2=4$. How long must $\pm1$ noise at 48 kHz play for every $h[m]$ to be known to $\pm0.001$?
. $N=\frac{4+1}{10^{-6}}=5\times10^6$ sampel: 104 detik. Bisa dimainkan pelan di bawah musiknya, tanpa ada yang sadar. ¦ $N=\frac{4+1}{10^{-6}}=5\times10^6$ samples: 104 seconds. It can play softly under the music without anyone noticing.
}
& in-kenal Respons impuls sebenarnya, dan yang ditebak dengan korelasi. Penggeser: banyak sampel (dalam ratusan). ¦ The true impulse response and the one found by correlation. Slider: the number of samples (in hundreds).
# Tantangan ¦ Challenges
{ (Yule-Walker) $x[n]=a_1x[n-1]+a_2x[n-2]+w[n]$ dengan $w$ putih. Buktikan $R[m]=a_1R[m-1]+a_2R[m-2]$ untuk $m\ge1$. Terukur $R=1,\ 0.8,\ 0.5$. Cari $a_1,a_2$ dan varians $w$. ¦ (Yule-Walker) $x[n]=a_1x[n-1]+a_2x[n-2]+w[n]$ with $w$ white. Prove $R[m]=a_1R[m-1]+a_2R[m-2]$ for $m\ge1$. Measured: $R=1,\ 0.8,\ 0.5$. Find $a_1,a_2$ and the variance of $w$.
. Kalikan dengan $x[n-m]$ dan rata-ratakan. $w[n]$ bebas dari masa lalu ✓. ¦ Multiply by $x[n-m]$ and average. $w[n]$ is independent of the past ✓.
. $0.8=a_1+0.8a_2$ dan $0.5=0.8a_1+a_2$: $a_1=1.111$, $a_2=-0.389$. ¦ $0.8=a_1+0.8a_2$ and $0.5=0.8a_1+a_2$: $a_1=1.111$, $a_2=-0.389$.
. $\sigma_w^2=1-0.8a_1-0.5a_2=0.306$. Dari tiga angka kita mendapat mesin yang bisa membuat derau yang berkorelasi sama. $\blacksquare$ ¦ $\sigma_w^2=1-0.8a_1-0.5a_2=0.306$. Three numbers give us a machine that makes noise with the same correlations. $\blacksquare$
}
{ Derau putih lewat pembeda $y[n]=x[n]-x[n-1]$. Buktikan rata-rata $N$ sampel $y$ punya varians $\frac{2\sigma^2}{N^2}$, bukan $\frac{2\sigma^2}N$. Di mana sifat ini dipakai? ¦ White noise passes a differencer $y[n]=x[n]-x[n-1]$. Prove that the average of $N$ samples of $y$ has variance $\frac{2\sigma^2}{N^2}$, not $\frac{2\sigma^2}N$. Where is this put to use?
. Jumlahnya teleskop: $\sum y=x[N]-x[0]$ ✓. ¦ The sum telescopes: $\sum y=x[N]-x[0]$ ✓.
. $R_y=\sigma^2(2,-1)$ berjumlah nol: galat yang satu dibayar lunas oleh berikutnya. Inilah **pembentukan derau** di [ADC sigma-delta](#/electronics/lessons/ms-sigma-delta). $\blacksquare$ ¦ $R_y=\sigma^2(2,-1)$ sums to zero: each error is paid back in full by the next. This is the **noise shaping** of a [sigma-delta ADC](#/electronics/lessons/ms-sigma-delta). $\blacksquare$
}
{ Filter FIR sepanjang $L$ harus meneruskan tetapan (jumlah koefisiennya 1). Deraunya berkovarians $C$. Buktikan yang terbaik $\mathbf h=\frac{C^{-1}\mathbf1}{\mathbf1^TC^{-1}\mathbf1}$. Untuk derau orde satu $\rho$, $L=3$: cari $\mathbf h$. ¦ An FIR filter of length $L$ must pass constants (its coefficients add up to 1). The noise has covariance $C$. Prove that the best is $\mathbf h=\frac{C^{-1}\mathbf1}{\mathbf1^TC^{-1}\mathbf1}$. For first-order noise $\rho$ and $L=3$: find $\mathbf h$.
. Minimalkan $\mathbf h^TC\mathbf h$ dengan $\mathbf1^T\mathbf h=1$: Lagrange memberi $C\mathbf h\propto\mathbf1$ ✓. Varians terkecilnya $\frac1{\mathbf1^TC^{-1}\mathbf1}$. ¦ Minimise $\mathbf h^TC\mathbf h$ with $\mathbf1^T\mathbf h=1$: Lagrange gives $C\mathbf h\propto\mathbf1$ ✓. The least variance is $\frac1{\mathbf1^TC^{-1}\mathbf1}$.
. $C\mathbf h\propto\mathbf1$ dicoba dengan $(1,1-\rho,1)$: baris pertama $1+\rho(1-\rho)+\rho^2$, baris kedua $\rho+(1-\rho)+\rho$, dan keduanya $1+\rho$ ✓. Jadi $\mathbf h=\frac{(1,1-\rho,1)}{3-\rho}$: yang di ujung lebih berharga karena punya lebih banyak kabar baru. $\blacksquare$ ¦ Try $(1,1-\rho,1)$ in $C\mathbf h\propto\mathbf1$: the first row gives $1+\rho(1-\rho)+\rho^2$, the second $\rho+(1-\rho)+\rho$, and both are $1+\rho$ ✓. So $\mathbf h=\frac{(1,1-\rho,1)}{3-\rho}$: the ends are worth more because they carry more news. $\blacksquare$
}
? Derau putih bervarians 3 lewat $h=[2,-1]$. Varians keluarannya? ¦ White noise of variance 3 through $h=[2,-1]$. The output variance?
+ 15
- 3
- 9
- 5
^ $3(4+1)$.
? $\mu_x=2$, $h=[0.5,0.25,0.25]$. $\mu_y$? ¦ $\mu_x=2$, $h=[0.5,0.25,0.25]$. $\mu_y$?
+ 2
- 1
- 0.75
- 4
^ $H(1)=1$.
? $R_{yx}$ untuk masukan putih menunjukkan? ¦ $R_{yx}$ for white input shows?
+ Respons impulsnya ¦ The impulse response
- Besar $|H|$ saja ¦ Only the size $|H|$
- Autokorelasi $h$ ¦ The autocorrelation of $h$
- Nol ¦ Zero
^ Fase pun ikut, beda dengan $R_y$. ¦ Phase included, unlike $R_y$.
? Keluaran proses Gauss lewat sistem LTI? ¦ A Gaussian process through an LTI system comes out?
+ Gauss ¦ Gaussian
- Seragam ¦ Uniform
- Eksponensial ¦ Exponential
- Bergantung $h$ ¦ Depending on $h$
^ Jumlah peubah Gauss tetap Gauss. ¦ Sums of Gaussians stay Gaussian.
? $y[n]=ay[n-1]+w[n]$, $a\to1$. Variansnya? ¦ $y[n]=ay[n-1]+w[n]$, $a\to1$. Its variance?
+ Menuju tak hingga ¦ Tends to infinity
- Menuju 1 ¦ Tends to 1
- Menuju 0 ¦ Tends to 0
- Tetap ¦ Stays
^ $\frac{\sigma^2}{1-a^2}$: jadi jalan acak. ¦ $\frac{\sigma^2}{1-a^2}$: it becomes a random walk.
? Dari $R_y$ saja (masukan putih), $h$ diketahui sampai? ¦ From $R_y$ alone (white input), $h$ is known up to?
+ Pilihan nol di dalam atau di luar lingkaran ¦ A choice of zeros inside or outside the circle
- Tepat ¦ Exactly
- Skala ¦ Scale
- Nggak diketahui sama sekali ¦ Nothing at all
^ $R_y$ cuma menyimpan $|H|^2$. ¦ $R_y$ only stores $|H|^2$.
`),

lesson('in-psd', 'in-acak', 'Rapat spektral daya ¦ Power spectral density', 'Di frekuensi mana derau menyimpan dayanya, dan cara membuat derau dengan warna yang kamu mau. ¦ At which frequencies noise keeps its power, and how to make noise of any colour.', String.raw`
. Derau yang nggak pernah berhenti nggak punya transformasi Fourier biasa. Tapi autokorelasinya punya: ¦ Noise that never ends has no ordinary Fourier transform. But its autocorrelation has one:
= S(e^{j\omega})=\sum_mR[m]\,e^{-j\omega m},\qquad R[0]=\frac1{2\pi}\int_{-\pi}^{\pi}S\,d\omega
# Wiener-Khinchin ¦ Wiener-Khinchin
{! Ambil $N$ sampel dan transformasinya $X_N$. Maka $\frac{E|X_N(e^{j\omega})|^2}N\to S(e^{j\omega})$. Jadi $S\ge0$, dan ia sungguh daya per frekuensi. Lewat sistem LTI: $S_y=|H|^2S_x$. ¦ Take $N$ samples and their transform $X_N$. Then $\frac{E|X_N(e^{j\omega})|^2}N\to S(e^{j\omega})$. So $S\ge0$, and it really is power per frequency. Through an LTI system: $S_y=|H|^2S_x$.
. **Asumsi:** WSS, berrata-rata nol, $\sum|R[m]|<\infty$. ¦ **Assumption:** WSS, mean zero, $\sum|R[m]|<\infty$.
= \frac{E|X_N|^2}N=\frac1N\sum_{i,k}R[i-k]e^{-j\omega(i-k)}=\sum_{|m|<N}\left(1-\frac{|m|}N\right)R[m]e^{-j\omega m}
. Tiap suku menuju $R[m]e^{-j\omega m}$ dan jumlahnya dibatasi $\sum|R|$, jadi limitnya $S$ ✓. Ruas kirinya nggak negatif ✓. ¦ Every term tends to $R[m]e^{-j\omega m}$ and the sum is bounded by $\sum|R|$, so the limit is $S$ ✓. The left side is not negative ✓.
. $R_y=h*\overleftarrow h*R_x$ ([materi sebelumnya](#/signals/lessons/in-lewat)) jadi $H\overline HS_x$ ✓. $\blacksquare$ ¦ $R_y=h*\overleftarrow h*R_x$ ([previous lesson](#/signals/lessons/in-lewat)) becomes $H\overline HS_x$ ✓. $\blacksquare$
. **Batas berlakunya:** ada $E$ di sana. $|X_N|^2$ dari **satu** rekaman nggak menuju $S$, sepanjang apa pun rekamannya. Itu kejutan di [materi periodogram](#/signals/lessons/in-periodogram). ¦ **Where it stops:** note the $E$. $|X_N|^2$ of **one** recording does not tend to $S$, however long it is. That is the surprise in the [periodogram lesson](#/signals/lessons/in-periodogram).
}
{= $R[m]=0.8^{|m|}$. Cari $S$, dan berapa bagian dayanya di $|\omega|<\frac\pi4$? ¦ $R[m]=0.8^{|m|}$. Find $S$, and what share of its power is in $|\omega|<\frac\pi4$?
. Dua deret geometri: $S=\frac{1-0.64}{1+0.64-1.6\cos\omega}=\frac{0.36}{1.64-1.6\cos\omega}$. Di 0 nilainya 9, di $\pi$ nilainya 0.11. ¦ Two geometric series: $S=\frac{1-0.64}{1+0.64-1.6\cos\omega}=\frac{0.36}{1.64-1.6\cos\omega}$. It is 9 at 0 and 0.11 at $\pi$.
. Bagiannya $\frac2\pi\arctan\left(\frac{1.8}{0.2}\tan\frac\pi8\right)=0.833$. ¦ The share is $\frac2\pi\arctan\left(\frac{1.8}{0.2}\tan\frac\pi8\right)=0.833$.
}
# Membuat derau berwarna ¦ Making coloured noise
{! Kalau $S$ rasional dalam $\cos\omega$ dan positif, ada tepat satu filter $H$ yang stabil, kausal, dan inversnya juga stabil dan kausal, dengan $S=\sigma^2|H|^2$ dan $h[0]=1$. Jadi derau putih lewat $H$ punya spektrum $S$, dan $\frac1H$ **memutihkannya** kembali. ¦ If $S$ is a positive rational function of $\cos\omega$, there is exactly one filter $H$, stable and causal with a stable causal inverse, such that $S=\sigma^2|H|^2$ and $h[0]=1$. So white noise through $H$ has the spectrum $S$, and $\frac1H$ **whitens** it again.
. **Asumsi:** $S>0$ di seluruh lingkaran satuan, dan $R$ real. ¦ **Assumption:** $S>0$ on the whole unit circle, and $R$ is real.
. $S(z)=S(z^{-1})$ karena $R$ genap. Jadi nol dan kutubnya datang berpasangan $\left(z_i,\frac1{z_i}\right)$, dan nggak ada yang tepat di lingkaran. ¦ $S(z)=S(z^{-1})$ because $R$ is even. So its zeros and poles come in pairs $\left(z_i,\frac1{z_i}\right)$, none of them on the circle.
. Beri $H$ semua nol dan kutub yang **di dalam**. Maka $H(z)H(z^{-1})$ punya nol dan kutub yang sama dengan $S$, jadi beda tetapan saja: $\sigma^2$ ✓. Pilihan lain memberi $H$ atau $\frac1H$ yang nggak kausal-stabil. $\blacksquare$ ¦ Give $H$ all zeros and poles **inside**. Then $H(z)H(z^{-1})$ has the zeros and poles of $S$, so they differ by a constant: $\sigma^2$ ✓. Any other choice makes $H$ or $\frac1H$ fail to be stable and causal. $\blacksquare$
. $w=\frac1Hx$ adalah **inovasi**: bagian tiap sampel yang benar-benar baru. ¦ $w=\frac1Hx$ is the **innovation**: the truly new part of every sample.
. **Batas berlakunya:** kalau $S=0$ di seluruh satu pita, filter seperti itu nggak ada, dan prosesnya bisa diramal sempurna dari masa lalunya. ¦ **Where it stops:** if $S=0$ over a whole band, no such filter exists, and the process can be predicted perfectly from its past.
}
{= Buat derau dengan $S=1.25+\cos\omega$. ¦ Make noise with $S=1.25+\cos\omega$.
. $1.25+\frac{z+z^{-1}}2=\left(1+\frac12z^{-1}\right)\left(1+\frac12z\right)$ ✓. Jadi $x[n]=w[n]+\frac12w[n-1]$ dengan $w$ putih bervarians 1. ¦ $1.25+\frac{z+z^{-1}}2=\left(1+\frac12z^{-1}\right)\left(1+\frac12z\right)$ ✓. So $x[n]=w[n]+\frac12w[n-1]$ with $w$ white of variance 1.
. $x[n]=\frac12w[n]+w[n-1]$ berspektrum sama, tapi inversnya tak stabil: $w$ nggak bisa didapat kembali dari masa lalu $x$. ¦ $x[n]=\frac12w[n]+w[n-1]$ has the same spectrum, but its inverse is unstable: $w$ cannot be recovered from the past of $x$.
}
& in-warna Spektrum daya proses orde satu dan sepotong rekamannya. Penggeser: korelasi antarsampel, dari negatif (cerewet) ke positif (malas). ¦ The power spectrum of a first-order process and a piece of recording. Slider: the correlation of neighbours, from negative (restless) to positive (sluggish).
# Tantangan ¦ Challenges
{ (Kolmogorov) Untuk proses dengan $S=\sigma^2|H|^2$ fase minimum, buktikan galat terkecil meramal satu langkah ke depan adalah $\sigma^2=\exp\left(\frac1{2\pi}\int\ln S\,d\omega\right)$. ¦ (Kolmogorov) For a process with $S=\sigma^2|H|^2$, minimum phase, prove that the least error of predicting one step ahead is $\sigma^2=\exp\left(\frac1{2\pi}\int\ln S\,d\omega\right)$.
. $x[n]=w[n]+h[1]w[n-1]+\cdots$. Masa lalu $x$ dan masa lalu $w$ membawa kabar yang sama (karena $\frac1H$ kausal). Jadi suku kedua dan seterusnya bisa diramal, dan $w[n]$ nggak: galatnya $\sigma^2$ ✓. ¦ $x[n]=w[n]+h[1]w[n-1]+\cdots$. The past of $x$ and the past of $w$ hold the same news (because $\frac1H$ is causal). So the second term onwards can be predicted and $w[n]$ cannot: the error is $\sigma^2$ ✓.
. $\ln S=\ln\sigma^2+2\operatorname{Re}\ln H$. $\ln H(z)$ adalah deret pangkat di $z^{-1}$ tanpa suku tetap (karena $h[0]=1$), jadi rata-ratanya di lingkaran nol ✓. $\blacksquare$ ¦ $\ln S=\ln\sigma^2+2\operatorname{Re}\ln H$. $\ln H(z)$ is a power series in $z^{-1}$ without a constant term (since $h[0]=1$), so it averages to zero over the circle ✓. $\blacksquare$
. Rata-rata geometri lawan rata-rata aritmetika $R[0]$: nisbahnya **kerataan spektrum**, 1 untuk derau putih. ¦ Geometric mean against the arithmetic mean $R[0]$: their ratio is the **spectral flatness**, 1 for white noise.
}
{ Kuantisasi berlangkah $\Delta$ dianggap derau putih bervarians $\frac{\Delta^2}{12}$, lalu disaring dan sinyalnya cuma di $|\omega|<\frac\pi M$. Hitung derau yang tersisa (a) biasa, (b) kalau dibentuk $1-z^{-1}$. Untuk $M=64$, berapa bit tambahannya? ¦ Quantising with step $\Delta$ counts as white noise of variance $\frac{\Delta^2}{12}$, and the signal only occupies $|\omega|<\frac\pi M$. Find the noise left after filtering (a) plainly, (b) if shaped by $1-z^{-1}$. For $M=64$, how many extra bits?
. (a) $\frac1M$: $\frac12\log_2M=3$ bit. ¦ (a) $\frac1M$: $\frac12\log_2M=3$ bits.
. (b) $|1-e^{-j\omega}|^2=4\sin^2\frac\omega2\approx\omega^2$: $\frac1{2\pi}\int_{-\pi/M}^{\pi/M}\omega^2d\omega=\frac{\pi^2}{3M^3}$. Itu $\frac12\log_2\frac{3M^3}{\pi^2}=8.1$ bit. $\blacksquare$ ¦ (b) $|1-e^{-j\omega}|^2=4\sin^2\frac\omega2\approx\omega^2$: $\frac1{2\pi}\int_{-\pi/M}^{\pi/M}\omega^2d\omega=\frac{\pi^2}{3M^3}$. That is $\frac12\log_2\frac{3M^3}{\pi^2}=8.1$ bits. $\blacksquare$
}
{ (Derau $\frac1f$) Jumlahkan banyak saklar acak dengan $R(\tau)=e^{-|\tau|/\tau_i}$ yang waktunya $\tau_i$ tersebar rata dalam **logaritma**. Buktikan spektrumnya $\propto\frac1f$ di antara kedua ujungnya. ¦ ($\frac1f$ noise) Add many random switches with $R(\tau)=e^{-|\tau|/\tau_i}$ whose times $\tau_i$ are spread evenly in **logarithm**. Prove that the spectrum is $\propto\frac1f$ between the two ends.
. Satu saklar: $S_i=\frac{2\tau_i}{1+\omega^2\tau_i^2}$. Rapatnya $\frac{d\tau}\tau$: ¦ One switch: $S_i=\frac{2\tau_i}{1+\omega^2\tau_i^2}$. With density $\frac{d\tau}\tau$:
= \int\frac{2\tau}{1+\omega^2\tau^2}\frac{d\tau}\tau=\frac2\omega\left[\arctan\omega\tau\right]_{\tau_1}^{\tau_2}\approx\frac\pi\omega
. kalau $\frac1{\tau_2}\ll\omega\ll\frac1{\tau_1}$ ✓. Elektron yang menembus oksida sedalam $d$ punya $\tau\propto e^{d/d_0}$, jadi kedalaman yang rata berarti logaritma yang rata: itulah derau $\frac1f$ MOSFET. $\blacksquare$ ¦ when $\frac1{\tau_2}\ll\omega\ll\frac1{\tau_1}$ ✓. An electron tunnelling a depth $d$ into the oxide has $\tau\propto e^{d/d_0}$, so evenly spread depths mean evenly spread logarithms: that is the $\frac1f$ noise of a MOSFET. $\blacksquare$
}
? $S=4$ di semua frekuensi. $R[0]$? ¦ $S=4$ at all frequencies. $R[0]$?
+ 4
- $8\pi$
- $\frac4{2\pi}$
- 2
^ $\frac1{2\pi}\int S\,d\omega$.
? $S=1+2\cos\omega$. Mungkinkah? ¦ $S=1+2\cos\omega$. Is it possible?
+ Nggak, ia negatif di dekat $\pi$ ¦ No, it is negative near $\pi$
- Ya, ia genap ¦ Yes, it is even
- Ya, ia real ¦ Yes, it is real
- Nggak, karena periodik ¦ No, because it is periodic
^ $S\ge0$ di mana-mana. ¦ $S\ge0$ everywhere.
? $|H(e^{j\omega_0})|=3$. $S_y$ di $\omega_0$ dibanding $S_x$? ¦ $|H(e^{j\omega_0})|=3$. $S_y$ at $\omega_0$ against $S_x$?
+ 9 kali ¦ 9 times
- 3 kali ¦ 3 times
- $\sqrt3$ kali ¦ $\sqrt3$ times
- Sama ¦ The same
^ $|H|^2$.
? Spektrum terpusat di $\pi$. Rekamannya terlihat? ¦ A spectrum concentrated near $\pi$. The recording looks?
+ Berganti tanda hampir tiap sampel ¦ Changing sign at almost every sample
- Halus dan lambat ¦ Smooth and slow
- Tetap ¦ Constant
- Seperti derau putih ¦ Like white noise
^ $R[1]<0$.
? Filter pemutih untuk $x[n]=0.8x[n-1]+w[n]$? ¦ The whitening filter for $x[n]=0.8x[n-1]+w[n]$?
+ $1-0.8z^{-1}$
- $\frac1{1-0.8z^{-1}}$
- $1+0.8z^{-1}$
- $0.8z^{-1}$
^ $w[n]=x[n]-0.8x[n-1]$.
? $S_1$ berrata-rata 1 dan nggak rata, $S_2=1$ di mana-mana. Mana yang lebih mudah diramal? ¦ $S_1$ averages 1 and is not flat, $S_2=1$ everywhere. Which is easier to predict?
+ Yang pertama ¦ The first
- Yang kedua ¦ The second
- Sama ¦ Equal
- Nggak ada yang bisa ¦ Neither can be
^ Rata-rata geometrinya kurang dari 1. ¦ Its geometric mean is below 1.
`),
];
