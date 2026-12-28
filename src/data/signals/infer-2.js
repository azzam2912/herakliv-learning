// Signals, systems and inference, part 2: random processes, noise through systems, power spectral density.
import { lesson } from '../notation.js';

export const INFER_NOISE = [
lesson('in-wss', 'in-acak', 'Proses acak ¦ Random processes', 'Bab ini menjelaskan cara menggambarkan sinyal yang acak dengan rata-rata dan korelasinya, dan kapan satu rekaman yang panjang cukup untuk mengenalnya. ¦ This chapter explains how to describe a random signal by its mean and its correlations, and when one long recording is enough to know it.', String.raw`
. Rekam desis sebuah radio dua kali. Kedua rekamannya berbeda di setiap sampel, tetapi telinga mendengarnya sebagai desis yang sama. Yang sama bukan nilainya, melainkan aturan yang menghasilkannya. Kita membutuhkan cara untuk menuliskan aturan seperti itu. ¦ Record the hiss of a radio twice. The two recordings differ in every sample, but the ear hears them as the same hiss. What they share is not the values but the rules that produce them. We need a way to write such rules down.
: Proses acak ¦ Random process :: Kumpulan semua rekaman yang mungkin beserta peluangnya. Pada setiap saat $n$ nilainya, $x[n]$, adalah sebuah variabel acak. ¦ The collection of all possible recordings together with their probabilities. At every time $n$ its value, $x[n]$, is a random variable.
: Autokorelasi proses $R[m]$ ¦ Autocorrelation of a process $R[m]$ :: Rata-rata hasil kali dua sampel yang berjarak $m$, $E[x[n+m]x[n]]$. Rata-ratanya diambil atas semua rekaman yang mungkin. ¦ The mean product of two samples a distance $m$ apart, $E[x[n+m]x[n]]$. The mean is taken over all possible recordings.
: WSS (stasioner lemah) ¦ WSS (wide-sense stationary) :: Proses yang rata-ratanya $\mu$ tetap, dan autokorelasinya hanya bergantung pada jarak $m$, tidak pada saat $n$. ¦ A process whose mean $\mu$ is constant, and whose autocorrelation depends only on the distance $m$, not on the time $n$.
: Autokovariansi $C[m]$ ¦ Autocovariance $C[m]$ :: Autokorelasi setelah rata-ratanya dikurangkan, $C[m]=R[m]-\mu^2$. Jadi $C[0]$ adalah variansinya. ¦ The autocorrelation after the mean has been subtracted, $C[m]=R[m]-\mu^2$. So $C[0]$ is the variance.
. Untuk [tebakan linear](#/signals/lessons/in-normal) dan filter linear rata-rata dan korelasi sudah cukup. Bentuk sebarannya tidak perlu diketahui. ¦ For [linear guesses](#/signals/lessons/in-normal) and linear filters the mean and the correlations are enough. The shape of the distribution need not be known.
# Autokorelasi mana yang mungkin ¦ Which autocorrelations are possible
{! Untuk proses WSS berlaku $R[-m]=R[m]$, $|R[m]|\le R[0]$, dan $\sum_{i,j}a_ia_jR[i-j]\ge0$ untuk bilangan $a_1,\dots,a_L$ mana pun. Kalau $R[P]=R[0]$ untuk suatu $P\ne0$, maka $R$ periodik dengan periode $P$. ¦ For a WSS process we have $R[-m]=R[m]$, $|R[m]|\le R[0]$, and $\sum_{i,j}a_ia_jR[i-j]\ge0$ for any numbers $a_1,\dots,a_L$. If $R[P]=R[0]$ for some $P\ne0$, then $R$ is periodic with period $P$.
. **Asumsi:** prosesnya real, dengan $R[0]<\infty$. ¦ **Assumption:** the process is real, with $R[0]<\infty$.
. **Langkah 1: simetri dan jumlahnya.** Simetri mengikuti dari definisinya. Jumlah itu sama dengan $E\left[\left(\sum a_ix[i]\right)^2\right]$, dan rata-rata sebuah kuadrat tidak pernah negatif. Dengan dua suku $a=(1,\pm1)$ didapat $R[0]\pm R[m]\ge0$. ¦ **Step 1: symmetry and the sum.** Symmetry follows from the definition. The sum equals $E\left[\left(\sum a_ix[i]\right)^2\right]$, and the mean of a square is never negative. With two terms $a=(1,\pm1)$ we get $R[0]\pm R[m]\ge0$.
. **Langkah 2: periodik.** $R[P]=R[0]$ berarti $E\left[(x[n+P]-x[n])^2\right]=2R[0]-2R[P]=0$. Lalu ketaksamaan Cauchy-Schwarz memberi ¦ **Step 2: periodic.** $R[P]=R[0]$ means $E\left[(x[n+P]-x[n])^2\right]=2R[0]-2R[P]=0$. The Cauchy-Schwarz inequality then gives
= \left|R[m+P]-R[m]\right|=\left|E\left[(x[m+P]-x[m])\,x[0]\right]\right|\le\sqrt{0\cdot R[0]}=0 \qquad\blacksquare
. **Artinya.** Tidak semua barisan bisa menjadi autokorelasi. Kebalikannya juga benar: setiap barisan simetris yang lolos syarat jumlah itu adalah autokorelasi suatu proses, seperti yang terlihat dari [spektrumnya](#/signals/lessons/in-psd). ¦ **What it means.** Not every sequence can be an autocorrelation. The converse is true as well: every symmetric sequence that passes the test of the sum is the autocorrelation of some process, as its [spectrum](#/signals/lessons/in-psd) shows.
. **Batas berlakunya:** proses yang sangat berbeda bisa punya $R$ yang sama. Derau Gauss dan lemparan koin $\pm1$ keduanya punya $R[m]=\delta[m]$. ¦ **Where it stops:** very different processes can have the same $R$. Gaussian noise and coin tosses $\pm1$ both have $R[m]=\delta[m]$.
}
: Derau putih ¦ White noise :: Proses berrata-rata nol yang sampel-sampelnya tidak saling berkorelasi: $R[m]=\sigma^2\delta[m]$, dengan $\sigma^2$ variansinya. ¦ A process of mean zero whose samples are uncorrelated: $R[m]=\sigma^2\delta[m]$, with $\sigma^2$ its variance.
{= Diberikan $x(t)=A\cos(\omega_0t+\Theta)$. Apakah proses ini WSS kalau (a) $\Theta$ bersebaran rata di $[0,2\pi)$ dan $A$ tetap, (b) $\Theta=0$ dan $A$ acak dengan rata-rata nol? ¦ Given is $x(t)=A\cos(\omega_0t+\Theta)$. Is this process WSS if (a) $\Theta$ is uniform on $[0,2\pi)$ and $A$ is fixed, (b) $\Theta=0$ and $A$ is random with mean zero?
. **(a)** $E[x(t+\tau)x(t)]=\frac{A^2}2\left(\cos\omega_0\tau+E[\cos(2\omega_0t+\omega_0\tau+2\Theta)]\right)=\frac{A^2}2\cos\omega_0\tau$, karena rata-rata sebuah kosinus atas putaran penuh adalah nol. Hasilnya tidak memuat $t$, jadi prosesnya WSS. ¦ **(a)** $E[x(t+\tau)x(t)]=\frac{A^2}2\left(\cos\omega_0\tau+E[\cos(2\omega_0t+\omega_0\tau+2\Theta)]\right)=\frac{A^2}2\cos\omega_0\tau$, because the mean of a cosine over full turns is zero. The result does not contain $t$, so the process is WSS.
. **(b)** $E[x(t)^2]=E[A^2]\cos^2\omega_0t$ berubah menurut waktu. Prosesnya tidak WSS, walaupun rata-ratanya selalu nol. ¦ **(b)** $E[x(t)^2]=E[A^2]\cos^2\omega_0t$ changes with time. The process is not WSS, even though its mean is always zero.
}
# Satu rekaman yang panjang ¦ One long recording
. Rata-rata $E$ diambil atas semua rekaman yang mungkin, padahal biasanya kita hanya punya satu. Bolehkah kita mengganti rata-rata atas rekaman dengan rata-rata sepanjang waktu? ¦ The mean $E$ is taken over all possible recordings, but usually we have only one. May we replace the mean over recordings by the mean along time?
: Ergodik dalam rata-rata ¦ Ergodic in the mean :: Proses yang rata-rata sepanjang waktunya, $\hat\mu=\frac1N\sum x[n]$, menuju $\mu$ kalau rekamannya makin panjang. ¦ A process whose mean along time, $\hat\mu=\frac1N\sum x[n]$, tends to $\mu$ as the recording grows longer.
{! Rata-rata $N$ sampel punya variansi $\frac1N\sum_{|m|<N}\left(1-\frac{|m|}N\right)C[m]$. Kalau $C[m]\to0$ untuk $m\to\infty$, variansi itu menuju 0, jadi prosesnya ergodik dalam rata-rata. ¦ The mean of $N$ samples has the variance $\frac1N\sum_{|m|<N}\left(1-\frac{|m|}N\right)C[m]$. If $C[m]\to0$ as $m\to\infty$, that variance goes to 0, so the process is ergodic in the mean.
. **Asumsi:** prosesnya WSS dengan $C[0]<\infty$. ¦ **Assumption:** the process is WSS with $C[0]<\infty$.
. **Langkah 1: variansinya.** $\operatorname{var}(\hat\mu)=\frac1{N^2}\sum_{i,j}C[i-j]$, dan di antara semua pasangan $(i,j)$ jarak $m$ muncul $N-|m|$ kali. ¦ **Step 1: the variance.** $\operatorname{var}(\hat\mu)=\frac1{N^2}\sum_{i,j}C[i-j]$, and among all pairs $(i,j)$ the distance $m$ occurs $N-|m|$ times.
. **Langkah 2: menuju nol.** Untuk setiap $\varepsilon>0$ ada $M$ dengan $|C[m]|<\varepsilon$ untuk $|m|>M$. Maka variansinya paling besar $\frac{(2M+1)C[0]}N+2\varepsilon$, dan itu bisa dibuat sekecil apa pun. $\blacksquare$ ¦ **Step 2: towards zero.** For every $\varepsilon>0$ there is an $M$ with $|C[m]|<\varepsilon$ for $|m|>M$. The variance is then at most $\frac{(2M+1)C[0]}N+2\varepsilon$, which can be made as small as we like. $\blacksquare$
. **Artinya.** Kalau sampel yang berjauhan hampir tidak berhubungan, rekaman yang panjang berisi banyak percobaan yang hampir saling bebas. ¦ **What it means.** If samples far apart are almost unrelated, a long recording holds many almost independent experiments.
. **Batas berlakunya:** misalkan sebuah koin dilempar sekali di awal, dan $x[n]=1$ atau $x[n]=-1$ untuk selamanya. Prosesnya WSS, tetapi satu rekaman tidak pernah memberi tahu bahwa rata-ratanya nol. ¦ **Where it stops:** suppose a coin is tossed once at the start, and $x[n]=1$ or $x[n]=-1$ forever. The process is WSS, but one recording never reveals that its mean is zero.
}
{= Sebuah proses punya $C[m]=0.9^{|m|}$. Seberapa teliti rata-rata 100 sampelnya, dan setara dengan berapa sampel yang saling bebas? ¦ A process has $C[m]=0.9^{|m|}$. How precise is the mean of 100 samples, and how many independent samples is that worth?
. **Jumlahnya.** Tulis $a=0.9$. $\sum_{|m|<N}\left(1-\frac{|m|}N\right)a^{|m|}=\frac{1+a}{1-a}-\frac{2a(1-a^N)}{N(1-a)^2}=19-1.8=17.2$. ¦ **The sum.** Write $a=0.9$. $\sum_{|m|<N}\left(1-\frac{|m|}N\right)a^{|m|}=\frac{1+a}{1-a}-\frac{2a(1-a^N)}{N(1-a)^2}=19-1.8=17.2$.
. **Ketelitiannya.** Variansinya $\frac{17.2}{100}=0.172$, jadi simpangan bakunya 0.41. ¦ **The precision.** The variance is $\frac{17.2}{100}=0.172$, so the standard deviation is 0.41.
. **Artinya.** Itu setara dengan $\frac1{0.172}=5.8$ sampel yang saling bebas, bukan 100. Melupakan korelasi adalah cara yang paling umum untuk terlalu yakin pada sebuah pengukuran. ¦ **What it means.** That is worth $\frac1{0.172}=5.8$ independent samples, not 100. Forgetting correlations is the commonest way to be too sure of a measurement.
}
& in-rekaman Dua rekaman dari proses orde satu yang sama, dengan simpangan 1. Penggeser: korelasi antarsampel. ¦ Two recordings of the same first-order process, with standard deviation 1. Slider: the correlation between neighbouring samples.
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Autokorelasi ¦ Autocorrelation | $R[m]=E[x[n+m]x[n]]$ |
| Autokovariansi ¦ Autocovariance | $C[m]=R[m]-\mu^2$ |
| Derau putih ¦ White noise | $R[m]=\sigma^2\delta[m]$ |
| Syarat untuk $R$ ¦ Condition on $R$ | $\sum_{i,j}a_ia_jR[i-j]\ge0$ |
| Variansi rata-rata $N$ sampel ¦ Variance of the mean of $N$ samples | $\frac1N\sum_{\lvert m\rvert<N}\left(1-\frac{\lvert m\rvert}N\right)C[m]$ |
# Tantangan ¦ Challenges
{ **Telegraf acak.** $x(t)=\pm1$ membalik tandanya pada saat-saat [Poisson](#/math/lessons/pr-poisson) dengan laju $\lambda$ per detik. Buktikan $R(\tau)=e^{-2\lambda|\tau|}$. Cacat yang menangkap dan melepas elektron di sebuah transistor berperilaku seperti ini. ¦ **The random telegraph.** $x(t)=\pm1$ flips its sign at [Poisson](#/math/lessons/pr-poisson) times with rate $\lambda$ per second. Prove $R(\tau)=e^{-2\lambda|\tau|}$. A defect that catches and releases electrons in a transistor behaves like this.
. **Bukti.** $x(t+\tau)x(t)=(-1)^K$, dengan $K$ banyaknya pembalikan, yang bersebaran Poisson dengan rata-rata $\lambda\tau$: ¦ **Proof.** $x(t+\tau)x(t)=(-1)^K$, with $K$ the number of flips, which is Poisson with mean $\lambda\tau$:
= E[(-1)^K]=e^{-\lambda\tau}\sum_k\frac{(-\lambda\tau)^k}{k!}=e^{-2\lambda\tau} \qquad\blacksquare
. **Artinya.** Bentuk itu sama dengan autokorelasi derau putih setelah filter RC, padahal gelombangnya kotak. ¦ **What it means.** That shape equals the autocorrelation of white noise after an RC filter, although the waveform is square.
}
{ **Korelasi satu langkah.** Misalkan $R[0]=1$, $R[\pm1]=\rho$, dan nol di tempat lain. Untuk $\rho$ mana ini sebuah autokorelasi? Buatlah proses yang memilikinya. ¦ **One-step correlation.** Let $R[0]=1$, $R[\pm1]=\rho$, and zero elsewhere. For which $\rho$ is this an autocorrelation? Build a process that has it.
. **Syaratnya.** Ambil semua $a_i=1$, atau $a_i=(-1)^i$. Jumlahnya $L\pm2(L-1)\rho\ge0$ untuk semua $L$, jadi $|\rho|\le\frac12$. ¦ **The condition.** Take all $a_i=1$, or $a_i=(-1)^i$. The sum is $L\pm2(L-1)\rho\ge0$ for all $L$, so $|\rho|\le\frac12$.
. **Prosesnya.** Untuk $w$ derau putih, $x[n]=w[n]+bw[n-1]$ punya $\rho=\frac b{1+b^2}$, dan itu mencakup seluruh $\left[-\frac12,\frac12\right]$. Jadi $\rho=0.8$ mustahil, walaupun kurang dari 1. $\blacksquare$ ¦ **The process.** For white noise $w$, $x[n]=w[n]+bw[n-1]$ has $\rho=\frac b{1+b^2}$, which covers all of $\left[-\frac12,\frac12\right]$. So $\rho=0.8$ is impossible, although it is below 1. $\blacksquare$
}
{ **Jalan acak.** $x[n]=x[n-1]+w[n]$ dengan $x[0]=0$ dan $w$ derau putih bervariansi 1. Tunjukkan bahwa prosesnya tidak WSS, dan cari koefisien korelasi $x[n]$ dan $x[4n]$. Apakah selisih-selisihnya WSS? ¦ **A random walk.** $x[n]=x[n-1]+w[n]$ with $x[0]=0$ and $w$ white noise of variance 1. Show that the process is not WSS, and find the correlation coefficient of $x[n]$ and $x[4n]$. Are its differences WSS?
. **Tidak WSS.** $\operatorname{var}(x[n])=n$ terus bertambah. Lebih umum, $E[x[n]x[k]]=\min(n,k)$. ¦ **Not WSS.** $\operatorname{var}(x[n])=n$ keeps growing. More generally, $E[x[n]x[k]]=\min(n,k)$.
. **Korelasinya** $\frac n{\sqrt{n\cdot4n}}=\frac12$ untuk setiap $n$, jadi kedua nilai itu tetap berkorelasi, sejauh apa pun jaraknya. ¦ **The correlation** is $\frac n{\sqrt{n\cdot4n}}=\frac12$ for every $n$, so the two values stay correlated, however far apart they are.
. **Selisihnya** $w[n]$, yang putih dan WSS. Harga saham dimodelkan seperti ini, dan karena itu yang diolah adalah perubahannya, bukan harganya. $\blacksquare$ ¦ **The differences** are $w[n]$, which is white and WSS. Stock prices are modelled like this, and that is why one works with the changes, not with the price. $\blacksquare$
}
? Sebuah proses dengan rata-rata positif punya $R[m]=2+3(0.5)^{|m|}$. Berapa rata-rata dan variansinya? ¦ A process with a positive mean has $R[m]=2+3(0.5)^{|m|}$. What are its mean and variance?
+ $\sqrt2$ dan 3 ¦ $\sqrt2$ and 3
- 2 dan 3 ¦ 2 and 3
- $\sqrt2$ dan 5 ¦ $\sqrt2$ and 5
- 0 dan 5 ¦ 0 and 5
^ Untuk $m$ yang besar $R\to\mu^2=2$, dan variansinya $R[0]-\mu^2=5-2$. ¦ For large $m$, $R\to\mu^2=2$, and the variance is $R[0]-\mu^2=5-2$.
? Yang mana mungkin menjadi $R[0],R[1],R[2]$? ¦ Which of these can be $R[0],R[1],R[2]$?
+ $1,\ 0.9,\ 0.8$
- $1,\ 0.9,\ 0$
- $1,\ 1.1,\ 1$
- $-1,\ 0,\ 0$
^ Dari matriks $3\times3$ didapat $R[2]\ge2R[1]^2-1=0.62$. ¦ The $3\times3$ matrix gives $R[2]\ge2R[1]^2-1=0.62$.
? Derau putih bervariansi 4 dirata-ratakan atas 100 sampel. Berapa simpangan baku hasilnya? ¦ White noise of variance 4 is averaged over 100 samples. What is the standard deviation of the result?
+ 0.2
- 0.04
- 0.4
- 2
^ $\sqrt{4/100}$.
? Koin dilempar sekali, dan $x[n]=\pm1$ sesuai hasilnya untuk selamanya. Sifat apa yang dimiliki prosesnya? ¦ A coin is tossed once, and $x[n]=\pm1$ by its outcome forever. Which property does the process have?
+ WSS, tetapi tidak ergodik ¦ WSS, but not ergodic
- Ergodik, tetapi tidak WSS ¦ Ergodic, but not WSS
- WSS dan ergodik ¦ WSS and ergodic
- Tidak WSS dan tidak ergodik ¦ Neither WSS nor ergodic
^ $R[m]=1$ untuk semua $m$, jadi korelasinya tidak pernah meluruh. ¦ $R[m]=1$ for all $m$, so the correlation never decays.
? Seperti apa $R(\tau)$ untuk derau putih dalam waktu kontinu? ¦ What is $R(\tau)$ like for white noise in continuous time?
+ Sebuah impuls ¦ An impulse
- Sebuah tetapan ¦ A constant
- Sebuah lonceng Gauss ¦ A Gaussian bell
- Nol di mana-mana ¦ Zero everywhere
^ Variansinya tak hingga, jadi derau seperti itu baru bermakna setelah melewati sebuah filter. ¦ Its variance is infinite, so such noise only makes sense after a filter.
? Dua proses WSS yang saling bebas dan berrata-rata nol dijumlahkan. Berapa autokorelasi jumlahnya? ¦ Two independent WSS processes of mean zero are added. What is the autocorrelation of the sum?
+ $R_1+R_2$
- $R_1R_2$
- $R_1*R_2$
- $\sqrt{R_1^2+R_2^2}$
^ Suku-suku silangnya nol. ¦ The cross terms are zero.
`),

lesson('in-lewat', 'in-acak', 'Derau lewat sistem ¦ Noise through a system', 'Bab ini menjelaskan apa yang terjadi pada rata-rata dan korelasi sebuah derau ketika ia melewati filter, dan cara mengenali filter itu dari keluarannya. ¦ This chapter explains what happens to the mean and the correlations of noise when it passes through a filter, and how to identify that filter from its output.', String.raw`
. Setiap penguat dan setiap filter dilewati bukan hanya oleh sinyal, tetapi juga oleh derau. Kita tidak bisa meramalkan nilai derau di keluarannya, tetapi rata-rata dan korelasinya bisa kita hitung. Hasil hitungan itu punya kegunaan yang tidak terduga: dengan derau kita bisa mengukur respons impuls sebuah sistem yang tidak kita kenal. ¦ Every amplifier and every filter is passed not only by the signal but also by noise. We cannot predict the values of the noise at the output, but we can compute its mean and its correlations. That calculation has an unexpected use: with noise we can measure the impulse response of a system we do not know.
. Masukannya $x$ dan keluarannya $y=h*x$, dengan $h$ [respons impuls](#/signals/lessons/sistem-lti) sistemnya. ¦ The input is $x$ and the output is $y=h*x$, with $h$ the [impulse response](#/signals/lessons/sistem-lti) of the system.
: Korelasi silang $R_{yx}[m]$ ¦ Cross-correlation $R_{yx}[m]$ :: Rata-rata hasil kali $E[y[n+m]x[n]]$. Ia mengukur kemiripan keluaran dengan masukan $m$ sampel sebelumnya. ¦ The mean product $E[y[n+m]x[n]]$. It measures how much the output resembles the input $m$ samples earlier.
# Dua konvolusi ¦ Two convolutions
{! Sebuah proses WSS $x$ masuk ke sistem LTI stabil $h$. Keluarannya $y$ juga WSS, dengan $\mu_y=\mu_xH(1)$, $R_{yx}=h*R_x$ dan $R_y=h*\overleftarrow h*R_x$, dengan $\overleftarrow h[m]=h[-m]$. ¦ A WSS process $x$ enters a stable LTI system $h$. The output $y$ is WSS as well, with $\mu_y=\mu_xH(1)$, $R_{yx}=h*R_x$ and $R_y=h*\overleftarrow h*R_x$, where $\overleftarrow h[m]=h[-m]$.
. **Asumsi:** $\sum|h|<\infty$, dan masukannya sudah menyala sejak lama. $H(1)=\sum h[k]$ adalah nilai fungsi transfer di frekuensi nol. ¦ **Assumptions:** $\sum|h|<\infty$, and the input has been on for a long time. $H(1)=\sum h[k]$ is the value of the transfer function at frequency zero.
. **Langkah 1: rata-ratanya.** $E[y[n]]=\sum_kh[k]E[x[n-k]]=\mu_x\sum_kh[k]$. ¦ **Step 1: the mean.** $E[y[n]]=\sum_kh[k]E[x[n-k]]=\mu_x\sum_kh[k]$.
. **Langkah 2: korelasi silangnya.** $R_{yx}[m]=E\left[\sum_kh[k]x[n+m-k]\,x[n]\right]=\sum_kh[k]R_x[m-k]$, dan itu tidak bergantung pada $n$. ¦ **Step 2: the cross-correlation.** $R_{yx}[m]=E\left[\sum_kh[k]x[n+m-k]\,x[n]\right]=\sum_kh[k]R_x[m-k]$, which does not depend on $n$.
. **Langkah 3: autokorelasinya.** $R_y[m]=E\left[y[n+m]\sum_kh[k]x[n-k]\right]=\sum_kh[k]R_{yx}[m+k]$. Itu konvolusi dengan $h$ yang dibalik. $\blacksquare$ ¦ **Step 3: the autocorrelation.** $R_y[m]=E\left[y[n+m]\sum_kh[k]x[n-k]\right]=\sum_kh[k]R_{yx}[m+k]$. That is a convolution with $h$ reversed. $\blacksquare$
. **Artinya.** Untuk masukan putih bervariansi $\sigma^2$ berlaku $R_{yx}[m]=\sigma^2h[m]$ dan $R_y=\sigma^2r_h$, dengan $r_h$ [autokorelasi](#/signals/lessons/in-korelasi) dari $h$ itu sendiri. ¦ **What it means.** For white input of variance $\sigma^2$ we have $R_{yx}[m]=\sigma^2h[m]$ and $R_y=\sigma^2r_h$, with $r_h$ the [autocorrelation](#/signals/lessons/in-korelasi) of $h$ itself.
. **Batas berlakunya:** kalau sistemnya baru dinyalakan, keluarannya belum WSS, karena variansinya masih naik. ¦ **Where it stops:** if the system has just been switched on, its output is not WSS yet, because its variance is still rising.
}
{= Derau putih bervariansi 1 masuk ke dua filter: rata-rata bergerak 5 titik, dan $y[n]=0.9y[n-1]+0.1x[n]$. Berapa variansi dan $R_y$ masing-masing? ¦ White noise of variance 1 enters two filters: a 5-point moving average, and $y[n]=0.9y[n-1]+0.1x[n]$. What are the variance and $R_y$ of each?
. **Rata-rata bergerak.** $\sum h^2=5\cdot0.2^2=0.2$, dan $R_y[m]=\frac{5-|m|}{25}$, sebuah segitiga yang habis di $m=5$. ¦ **The moving average.** $\sum h^2=5\cdot0.2^2=0.2$, and $R_y[m]=\frac{5-|m|}{25}$, a triangle that ends at $m=5$.
. **Filter rekursif.** $h[n]=0.1\cdot0.9^n$, jadi variansinya $\frac{0.01}{1-0.81}=0.0526$, dan $R_y[m]=0.0526\cdot0.9^{|m|}$. ¦ **The recursive filter.** $h[n]=0.1\cdot0.9^n$, so the variance is $\frac{0.01}{1-0.81}=0.0526$, and $R_y[m]=0.0526\cdot0.9^{|m|}$.
. **Artinya.** Filter rekursif itu setara dengan rata-rata $\frac{1+0.9}{1-0.9}=19$ titik, padahal ia hanya menyimpan satu bilangan. ¦ **What it means.** That recursive filter is worth an average of $\frac{1+0.9}{1-0.9}=19$ points, although it stores only one number.
}
# Mengenali sistem yang tidak dikenal ¦ Identifying an unknown system
. Rumus $R_{yx}=\sigma^2h$ memberi sebuah cara mengukur. Masukkan derau putih, korelasikan keluarannya dengan masukannya, dan $h$ akan muncul. Kita tidak perlu impuls yang keras, seperti letusan balon di ruang konser. ¦ The formula $R_{yx}=\sigma^2h$ gives a way to measure. Feed in white noise, correlate the output with the input, and $h$ appears. No loud impulse is needed, such as a bursting balloon in a concert hall.
. Dalam praktik kita hanya punya $N$ sampel, dan pengukurannya terganggu oleh derau lain $v$. Seberapa teliti hasilnya? ¦ In practice we have only $N$ samples, and the measurement is disturbed by other noise $v$. How precise is the result?
{! Masukan $x[n]=\pm1$ acak dan saling bebas, dan keluaran yang terukur $z=h*x+v$ dengan $v$ bebas berrata-rata nol. Maka $\hat h[m]=\frac1N\sum_nz[n]x[n-m]$ tak bias, dan variansinya $\frac1N\left(\sigma_v^2+\sum_{k\ne m}h[k]^2\right)$. ¦ The input $x[n]=\pm1$ is random and independent, and the measured output is $z=h*x+v$ with $v$ independent of mean zero. Then $\hat h[m]=\frac1N\sum_nz[n]x[n-m]$ is unbiased, and its variance is $\frac1N\left(\sigma_v^2+\sum_{k\ne m}h[k]^2\right)$.
. **Asumsi:** $v$ putih, dan suku-suku dalam jumlah itu tidak berkorelasi satu sama lain. Langkah 2 memeriksa asumsi yang kedua. ¦ **Assumptions:** $v$ is white, and the terms of the sum are uncorrelated with one another. Step 2 checks the second assumption.
. **Langkah 1: rata-ratanya.** $z[n]x[n-m]=h[m]+\sum_{k\ne m}h[k]x[n-k]x[n-m]+v[n]x[n-m]$, karena $x^2=1$. Rata-rata suku-suku selain yang pertama nol, jadi taksirannya tak bias. Sisanya kita sebut $e_n$, dan variansinya $\sigma_v^2+\sum_{k\ne m}h[k]^2$. ¦ **Step 1: the mean.** $z[n]x[n-m]=h[m]+\sum_{k\ne m}h[k]x[n-k]x[n-m]+v[n]x[n-m]$, because $x^2=1$. All terms but the first have mean zero, so the estimate is unbiased. Call the rest $e_n$. Its variance is $\sigma_v^2+\sum_{k\ne m}h[k]^2$.
. **Langkah 2: korelasi antarsuku.** Untuk $n\ne n'$, $E[e_ne_{n'}]$ berisi hasil kali empat nilai $x$. Hasil kali itu berrata-rata nol, kecuali kalau nilainya berpasangan, yaitu $n-k=n'-m$ dan $n-m=n'-k'$. Itu memberi $h[m+d]h[m-d]$ dengan $d=n-n'$. ¦ **Step 2: correlation between terms.** For $n\ne n'$, $E[e_ne_{n'}]$ holds products of four values of $x$. Such a product has mean zero, unless the values pair up, $n-k=n'-m$ and $n-m=n'-k'$. That gives $h[m+d]h[m-d]$ with $d=n-n'$.
. **Langkah 3: variansi yang tepat** adalah $\frac1N\big(\sigma_v^2+\sum_{k\ne m}h[k]^2$ $+\sum_{d\ne0}h[m+d]h[m-d]\big)$, kecuali suku tepi seukuran $\frac1{N^2}$. Rumus di atas berlaku kalau jumlah yang terakhir kecil. Untuk $m=0$ dan $h$ kausal jumlah itu tepat nol. $\blacksquare$ ¦ **Step 3: the exact variance** is $\frac1N\big(\sigma_v^2+\sum_{k\ne m}h[k]^2$ $+\sum_{d\ne0}h[m+d]h[m-d]\big)$, up to edge terms of size $\frac1{N^2}$. The formula above holds when the last sum is small. For $m=0$ and causal $h$ that sum is exactly zero. $\blacksquare$
. **Artinya.** Galatnya mengecil seperti $\frac{1}{\sqrt N}$, jadi pengukuran yang cukup lama menembus derau apa pun. ¦ **What it means.** The error shrinks like $\frac{1}{\sqrt N}$, so a long enough measurement gets through any noise.
. **Batas berlakunya:** galatnya tidak nol walaupun $v=0$, karena bagian $h$ yang lain ikut bekerja sebagai derau. Barisan yang autokorelasinya tepat nol, seperti pasangan Golay, menghilangkan bagian itu. ¦ **Where it stops:** the error is not zero even for $v=0$, because the other parts of $h$ act as noise. Sequences whose autocorrelation is exactly zero, such as Golay pairs, remove that part.
}
{= Sebuah ruang konser punya $h$ dengan $\sum h^2=1$, dan derau penontonnya $\sigma_v^2=4$. Berapa lama derau $\pm1$ dengan 48 000 sampel per detik harus dimainkan supaya setiap $h[m]$ diketahui sampai $\pm0.001$? ¦ A concert hall has $h$ with $\sum h^2=1$, and the noise of the audience is $\sigma_v^2=4$. How long must $\pm1$ noise at 48 000 samples per second be played so that every $h[m]$ is known to $\pm0.001$?
. **Hitung.** Simpangan bakunya harus 0.001, jadi $N=\frac{4+1}{10^{-6}}=5\times10^6$ sampel. Itu 104 detik. ¦ **Compute.** The standard deviation must be 0.001, so $N=\frac{4+1}{10^{-6}}=5\times10^6$ samples. That is 104 seconds.
. **Artinya.** Deraunya bahkan boleh lebih pelan dari musiknya, asalkan pengukurannya lebih lama. ¦ **What it means.** The noise may even be quieter than the music, provided that the measurement takes longer.
}
& in-kenal Respons impuls sebenarnya, dan yang ditebak dengan korelasi. Penggeser: banyak sampel (dalam ratusan). ¦ The true impulse response and the one found by correlation. Slider: the number of samples (in hundreds).
# Ringkasan ¦ Summary
| Besaran keluaran ¦ Output quantity | Rumus umum ¦ General formula | Masukan putih ¦ White input |
| Rata-rata ¦ Mean | $\mu_xH(1)$ | $0$ |
| Korelasi silang ¦ Cross-correlation | $h*R_x$ | $\sigma^2h$ |
| Autokorelasi ¦ Autocorrelation | $h*\overleftarrow h*R_x$ | $\sigma^2r_h$ |
| Variansi ¦ Variance | $R_y[0]$ | $\sigma^2\sum h^2$ |
# Tantangan ¦ Challenges
{ **Persamaan Yule-Walker.** Diberikan $x[n]=a_1x[n-1]+a_2x[n-2]+w[n]$ dengan $w$ derau putih. Buktikan $R[m]=a_1R[m-1]+a_2R[m-2]$ untuk $m\ge1$. Terukur $R[0]=1$, $R[1]=0.8$ dan $R[2]=0.5$. Cari $a_1$, $a_2$ dan variansi $w$. ¦ **The Yule-Walker equations.** Given is $x[n]=a_1x[n-1]+a_2x[n-2]+w[n]$ with $w$ white noise. Prove $R[m]=a_1R[m-1]+a_2R[m-2]$ for $m\ge1$. Measured are $R[0]=1$, $R[1]=0.8$ and $R[2]=0.5$. Find $a_1$, $a_2$ and the variance of $w$.
. **Bukti.** Kalikan persamaannya dengan $x[n-m]$ dan ambil rata-ratanya. Suku $w[n]$ hilang, karena ia tidak berkorelasi dengan masa lalu. ¦ **Proof.** Multiply the equation by $x[n-m]$ and take the mean. The term with $w[n]$ vanishes, because it is uncorrelated with the past.
. **Koefisiennya.** $0.8=a_1+0.8a_2$ dan $0.5=0.8a_1+a_2$ memberi $a_1=1.111$ dan $a_2=-0.389$. ¦ **The coefficients.** $0.8=a_1+0.8a_2$ and $0.5=0.8a_1+a_2$ give $a_1=1.111$ and $a_2=-0.389$.
. **Variansinya.** $\sigma_w^2=1-0.8a_1-0.5a_2=0.306$. Dari tiga bilangan kita mendapat sistem yang menghasilkan derau dengan korelasi yang sama. $\blacksquare$ ¦ **The variance.** $\sigma_w^2=1-0.8a_1-0.5a_2=0.306$. From three numbers we get a system that produces noise with the same correlations. $\blacksquare$
}
{ **Galat yang dibayar kembali.** Derau putih melewati pembeda $y[n]=x[n]-x[n-1]$. Buktikan bahwa rata-rata $N$ sampel $y$ punya variansi $\frac{2\sigma^2}{N^2}$, bukan $\frac{2\sigma^2}N$. Di mana sifat ini dipakai? ¦ **Errors that are paid back.** White noise passes a differencer $y[n]=x[n]-x[n-1]$. Prove that the mean of $N$ samples of $y$ has variance $\frac{2\sigma^2}{N^2}$, not $\frac{2\sigma^2}N$. Where is this property used?
. **Bukti.** Suku-suku di tengah saling menghapus: $\sum y=x[N]-x[0]$, yang bervariansi $2\sigma^2$. Bagi dengan $N^2$. ¦ **Proof.** The terms in the middle cancel: $\sum y=x[N]-x[0]$, which has variance $2\sigma^2$. Divide by $N^2$.
. **Pemakaiannya.** Setiap galat dibayar kembali oleh sampel berikutnya. Itulah **pembentukan derau** di [ADC sigma-delta](#/electronics/lessons/ms-sigma-delta). $\blacksquare$ ¦ **Its use.** Every error is paid back by the next sample. That is the **noise shaping** of a [sigma-delta ADC](#/electronics/lessons/ms-sigma-delta). $\blacksquare$
}
{ **Rata-rata terbaik untuk derau yang berkorelasi.** Sebuah filter FIR sepanjang $L$ harus meneruskan tetapan, jadi koefisiennya berjumlah 1. Deraunya punya matriks kovariansi $C$. Buktikan bahwa yang terbaik $\mathbf h=\frac{C^{-1}\mathbf1}{\mathbf1^TC^{-1}\mathbf1}$, dengan $\mathbf1$ vektor yang semua komponennya 1. Cari $\mathbf h$ untuk $L=3$ dan korelasi $\rho^{|m|}$. ¦ **The best average for correlated noise.** An FIR filter of length $L$ must pass constants, so its coefficients add up to 1. The noise has covariance matrix $C$. Prove that the best is $\mathbf h=\frac{C^{-1}\mathbf1}{\mathbf1^TC^{-1}\mathbf1}$, with $\mathbf1$ the vector whose components are all 1. Find $\mathbf h$ for $L=3$ and correlations $\rho^{|m|}$.
. **Bukti.** Kita meminimalkan $\mathbf h^TC\mathbf h$ dengan syarat $\mathbf1^T\mathbf h=1$. Pengali Lagrange memberi $C\mathbf h\propto\mathbf1$. Variansi terkecilnya $\frac1{\mathbf1^TC^{-1}\mathbf1}$. ¦ **Proof.** We minimise $\mathbf h^TC\mathbf h$ subject to $\mathbf1^T\mathbf h=1$. A Lagrange multiplier gives $C\mathbf h\propto\mathbf1$. The least variance is $\frac1{\mathbf1^TC^{-1}\mathbf1}$.
. **Untuk $L=3$** coba $(1,1-\rho,1)$. Baris pertama $C\mathbf h$ memberi $1+\rho(1-\rho)+\rho^2=1+\rho$, dan baris kedua $\rho+(1-\rho)+\rho=1+\rho$ ✓. Jadi $\mathbf h=\frac{(1,1-\rho,1)}{3-\rho}$. ¦ **For $L=3$** try $(1,1-\rho,1)$. The first row of $C\mathbf h$ gives $1+\rho(1-\rho)+\rho^2=1+\rho$, and the second $\rho+(1-\rho)+\rho=1+\rho$ ✓. So $\mathbf h=\frac{(1,1-\rho,1)}{3-\rho}$.
. **Artinya.** Sampel di ujung mendapat bobot yang lebih besar, karena ia membawa lebih banyak keterangan baru. $\blacksquare$ ¦ **What it means.** The samples at the ends get larger weights, because they carry more new information. $\blacksquare$
}
? Derau putih bervariansi 3 melewati $h=[2,-1]$. Berapa variansi keluarannya? ¦ White noise of variance 3 passes $h=[2,-1]$. What is the variance of the output?
+ 15
- 3
- 9
- 5
^ $\sigma^2\sum h^2=3(4+1)$.
? $\mu_x=2$ dan $h=[0.5,0.25,0.25]$. Berapa $\mu_y$? ¦ $\mu_x=2$ and $h=[0.5,0.25,0.25]$. What is $\mu_y$?
+ 2
- 1
- 0.75
- 4
^ Koefisiennya berjumlah 1, jadi $H(1)=1$. ¦ The coefficients add up to 1, so $H(1)=1$.
? Apa yang diperlihatkan $R_{yx}$ kalau masukannya putih? ¦ What does $R_{yx}$ show when the input is white?
+ Respons impuls sistemnya ¦ The impulse response of the system
- Hanya besarnya $|H|$ ¦ Only the magnitude $|H|$
- Autokorelasi dari $h$ ¦ The autocorrelation of $h$
- Selalu nol ¦ Always zero
^ Fasenya ikut diketahui, berbeda dengan $R_y$. ¦ The phase is included, unlike with $R_y$.
? Sebuah proses Gauss melewati sistem LTI. Apa sebaran keluarannya? ¦ A Gaussian process passes through an LTI system. What is the distribution of the output?
+ Sebaran Gauss ¦ A Gaussian distribution
- Sebaran rata ¦ A uniform distribution
- Sebaran eksponensial ¦ An exponential distribution
- Itu bergantung pada $h$ ¦ That depends on $h$
^ Kombinasi linear variabel Gauss bersama tetap Gauss. ¦ Linear combinations of jointly Gaussian variables stay Gaussian.
? $y[n]=ay[n-1]+w[n]$ dengan $a$ mendekati 1. Apa yang terjadi pada variansinya? ¦ $y[n]=ay[n-1]+w[n]$ with $a$ approaching 1. What happens to its variance?
+ Ia menuju tak hingga ¦ It tends to infinity
- Ia menuju 1 ¦ It tends to 1
- Ia menuju 0 ¦ It tends to 0
- Ia tetap ¦ It stays the same
^ Variansinya $\frac{\sigma^2}{1-a^2}$, dan untuk $a=1$ prosesnya jalan acak. ¦ The variance is $\frac{\sigma^2}{1-a^2}$, and for $a=1$ the process is a random walk.
? Hanya $R_y$ yang diketahui, dan masukannya putih. Sampai mana $h$ bisa ditemukan? ¦ Only $R_y$ is known, and the input is white. How far can $h$ be recovered?
+ Sampai pilihan apakah setiap nol ada di dalam atau di luar lingkaran satuan ¦ Up to the choice whether each zero lies inside or outside the unit circle
- Tepat ¦ Exactly
- Hanya sampai skalanya ¦ Only up to its scale
- Tidak ada yang diketahui ¦ Nothing is known
^ $R_y$ hanya menyimpan $|H|^2$. ¦ $R_y$ stores only $|H|^2$.
`),

lesson('in-psd', 'in-acak', 'Rapat spektral daya ¦ Power spectral density', 'Bab ini menjelaskan bagaimana daya sebuah derau tersebar di antara frekuensi, dan cara membuat derau dengan spektrum yang diinginkan. ¦ This chapter explains how the power of noise is spread over frequencies, and how to make noise with a desired spectrum.', String.raw`
. Desis radio terdengar tinggi, dan gemuruh lalu lintas terdengar rendah. Keduanya derau, tetapi dayanya ada di frekuensi yang berbeda. Kita ingin menggambarkan itu dengan sebuah spektrum. ¦ The hiss of a radio sounds high, and the rumble of traffic sounds low. Both are noise, but their power lies at different frequencies. We want to describe this by a spectrum.
. Derau yang tidak pernah berhenti punya energi tak hingga, jadi transformasi Fourier yang biasa tidak ada. Tetapi [autokorelasinya](#/signals/lessons/in-wss) adalah barisan biasa yang meluruh, dan barisan itu punya transformasi Fourier. Sepanjang bab ini rata-rata prosesnya nol. ¦ Noise that never ends has infinite energy, so the ordinary Fourier transform does not exist. But its [autocorrelation](#/signals/lessons/in-wss) is an ordinary decaying sequence, and that sequence has a Fourier transform. Throughout this chapter the process has mean zero.
: Rapat spektral daya $S$ ¦ Power spectral density $S$ :: Transformasi Fourier dari autokorelasi sebuah proses WSS. Luasnya dibagi $2\pi$ adalah daya rata-rata $R[0]$. ¦ The Fourier transform of the autocorrelation of a WSS process. Its area divided by $2\pi$ is the mean power $R[0]$.
= S(e^{j\omega})=\sum_mR[m]\,e^{-j\omega m},\qquad R[0]=\frac1{2\pi}\int_{-\pi}^{\pi}S\,d\omega
# Teorema Wiener-Khinchin ¦ The Wiener-Khinchin theorem
. Definisi itu masuk akal hanya kalau $S$ benar-benar mengukur daya di setiap frekuensi. Teorema berikut membuktikannya. ¦ That definition makes sense only if $S$ really measures the power at each frequency. The following theorem proves it.
{! Ambil $N$ sampel dan transformasi Fouriernya $X_N$. Maka $\frac{E|X_N(e^{j\omega})|^2}N\to S(e^{j\omega})$ untuk $N\to\infty$. Jadi $S\ge0$, dan $S$ adalah daya per frekuensi. Sebuah sistem LTI mengubahnya menjadi $S_y=|H|^2S_x$. ¦ Take $N$ samples and their Fourier transform $X_N$. Then $\frac{E|X_N(e^{j\omega})|^2}N\to S(e^{j\omega})$ as $N\to\infty$. So $S\ge0$, and $S$ is power per frequency. An LTI system turns it into $S_y=|H|^2S_x$.
. **Asumsi:** prosesnya WSS dan berrata-rata nol, dan $\sum|R[m]|<\infty$. ¦ **Assumptions:** the process is WSS with mean zero, and $\sum|R[m]|<\infty$.
. **Langkah 1: hitung rata-ratanya.** Jarak $m$ muncul $N-|m|$ kali di antara semua pasangan: ¦ **Step 1: compute the mean.** The distance $m$ occurs $N-|m|$ times among all pairs:
= \frac{E|X_N|^2}N=\frac1N\sum_{i,k}R[i-k]e^{-j\omega(i-k)}=\sum_{|m|<N}\left(1-\frac{|m|}N\right)R[m]e^{-j\omega m}
. **Langkah 2: limitnya.** Setiap suku menuju $R[m]e^{-j\omega m}$, dan jumlahnya dibatasi $\sum|R|$. Jadi limitnya $S$. Ruas kirinya tidak pernah negatif, maka $S\ge0$. ¦ **Step 2: the limit.** Every term tends to $R[m]e^{-j\omega m}$, and the sum is bounded by $\sum|R|$. So the limit is $S$. The left side is never negative, hence $S\ge0$.
. **Langkah 3: lewat sistem.** Dari [bab sebelumnya](#/signals/lessons/in-lewat) $R_y=h*\overleftarrow h*R_x$. Di frekuensi itu menjadi $H\overline HS_x$. $\blacksquare$ ¦ **Step 3: through a system.** By the [previous chapter](#/signals/lessons/in-lewat) $R_y=h*\overleftarrow h*R_x$. In frequency this becomes $H\overline HS_x$. $\blacksquare$
. **Artinya.** Derau putih punya $S=\sigma^2$ di semua frekuensi. Dari situlah namanya, karena cahaya putih juga memuat semua warna. ¦ **What it means.** White noise has $S=\sigma^2$ at all frequencies. That is where its name comes from, because white light contains all colours too.
. **Batas berlakunya:** perhatikan rata-rata $E$ di sana. $|X_N|^2$ dari **satu** rekaman tidak menuju $S$, sepanjang apa pun rekamannya. Bab [periodogram](#/signals/lessons/in-periodogram) membahas kejutan itu. ¦ **Where it stops:** note the mean $E$ there. $|X_N|^2$ of **one** recording does not tend to $S$, however long the recording is. The chapter on the [periodogram](#/signals/lessons/in-periodogram) treats that surprise.
}
{= Sebuah proses punya $R[m]=0.8^{|m|}$. Cari $S$. Berapa bagian dayanya yang ada di $|\omega|<\frac\pi4$? ¦ A process has $R[m]=0.8^{|m|}$. Find $S$. What share of its power lies in $|\omega|<\frac\pi4$?
. **Spektrumnya.** Jumlahkan dua deret geometri: $S=\frac{1-0.64}{1+0.64-1.6\cos\omega}=\frac{0.36}{1.64-1.6\cos\omega}$. Nilainya 9 di $\omega=0$ dan 0.11 di $\omega=\pi$. ¦ **The spectrum.** Add two geometric series: $S=\frac{1-0.64}{1+0.64-1.6\cos\omega}=\frac{0.36}{1.64-1.6\cos\omega}$. Its value is 9 at $\omega=0$ and 0.11 at $\omega=\pi$.
. **Bagian dayanya.** Dengan integral dari bab [autokorelasi](#/signals/lessons/in-korelasi) bagian itu $\frac2\pi\arctan\left(\frac{1.8}{0.2}\tan\frac\pi8\right)=0.833$. ¦ **The share of power.** With the integral from the chapter on [autocorrelation](#/signals/lessons/in-korelasi) the share is $\frac2\pi\arctan\left(\frac{1.8}{0.2}\tan\frac\pi8\right)=0.833$.
}
# Membuat derau berwarna ¦ Making coloured noise
. Derau yang spektrumnya tidak rata disebut **berwarna**. Karena $S_y=|H|^2S_x$, kita bisa membuatnya dengan melewatkan derau putih ke filter yang tepat. Filter mana yang harus dipilih? ¦ Noise whose spectrum is not flat is called **coloured**. Because $S_y=|H|^2S_x$, we can make it by passing white noise through the right filter. Which filter should we choose?
{! Kalau $S$ fungsi rasional dari $\cos\omega$ dan positif, ada tepat satu filter $H$ yang stabil dan kausal, dengan invers yang juga stabil dan kausal, sehingga $S=\sigma^2|H|^2$ dan $h[0]=1$. Derau putih yang melewati $H$ punya spektrum $S$, dan $\frac1H$ **memutihkannya** kembali. ¦ If $S$ is a positive rational function of $\cos\omega$, there is exactly one filter $H$ that is stable and causal, with an inverse that is stable and causal too, such that $S=\sigma^2|H|^2$ and $h[0]=1$. White noise passed through $H$ has the spectrum $S$, and $\frac1H$ **whitens** it again.
. **Asumsi:** $S>0$ di seluruh lingkaran satuan, dan $R$ real. ¦ **Assumptions:** $S>0$ on the whole unit circle, and $R$ is real.
. **Langkah 1: pasangan nol dan kutub.** $R$ genap, jadi $S(z)=S(z^{-1})$. Nol dan kutubnya datang berpasangan $\left(z_i,\frac1{z_i}\right)$, dan tidak ada yang terletak tepat di lingkaran. ¦ **Step 1: pairs of zeros and poles.** $R$ is even, so $S(z)=S(z^{-1})$. Its zeros and poles come in pairs $\left(z_i,\frac1{z_i}\right)$, and none lies exactly on the circle.
. **Langkah 2: ambil yang di dalam.** Beri $H$ semua nol dan kutub yang ada **di dalam** lingkaran. Maka $H(z)H(z^{-1})$ punya nol dan kutub yang sama dengan $S$, jadi keduanya hanya berbeda sebuah tetapan, $\sigma^2$. Setiap pilihan lain membuat $H$ atau $\frac1H$ tidak stabil dan kausal. $\blacksquare$ ¦ **Step 2: take the inner ones.** Give $H$ all zeros and poles that lie **inside** the circle. Then $H(z)H(z^{-1})$ has the same zeros and poles as $S$, so the two differ only by a constant, $\sigma^2$. Any other choice makes $H$ or $\frac1H$ fail to be stable and causal. $\blacksquare$
. **Artinya.** $H$ adalah pilihan [fase minimum](#/signals/lessons/in-korelasi). Sinyal $w=\frac1Hx$ putih, dan $w[n]$ adalah [inovasi](#/signals/lessons/in-normal): bagian sampel $x[n]$ yang benar-benar baru. ¦ **What it means.** $H$ is the [minimum phase](#/signals/lessons/in-korelasi) choice. The signal $w=\frac1Hx$ is white, and $w[n]$ is the [innovation](#/signals/lessons/in-normal): the truly new part of the sample $x[n]$.
. **Batas berlakunya:** kalau $S=0$ di seluruh sebuah pita, filter seperti itu tidak ada, dan prosesnya bisa diramalkan dengan sempurna dari masa lalunya. ¦ **Where it stops:** if $S=0$ over a whole band, no such filter exists, and the process can be predicted perfectly from its past.
}
{= Buatlah derau dengan $S=1.25+\cos\omega$. ¦ Make noise with $S=1.25+\cos\omega$.
. **Faktorkan.** $1.25+\frac{z+z^{-1}}2=\left(1+\frac12z^{-1}\right)\left(1+\frac12z\right)$. Jadi $x[n]=w[n]+\frac12w[n-1]$ dengan $w$ derau putih bervariansi 1. ¦ **Factor it.** $1.25+\frac{z+z^{-1}}2=\left(1+\frac12z^{-1}\right)\left(1+\frac12z\right)$. So $x[n]=w[n]+\frac12w[n-1]$ with $w$ white noise of variance 1.
. **Pilihan yang lain.** $x[n]=\frac12w[n]+w[n-1]$ punya spektrum yang sama, tetapi inversnya tidak stabil. Dari masa lalu $x$ kita tidak bisa mendapatkan $w$ kembali. ¦ **The other choice.** $x[n]=\frac12w[n]+w[n-1]$ has the same spectrum, but its inverse is unstable. From the past of $x$ we cannot recover $w$.
}
& in-warna Spektrum daya proses orde satu dan sepotong rekamannya. Penggeser: korelasi antarsampel, dari negatif (cerewet) ke positif (malas). ¦ The power spectrum of a first-order process and a piece of recording. Slider: the correlation of neighbours, from negative (restless) to positive (sluggish).
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Rapat spektral daya ¦ Power spectral density | $S=\sum_mR[m]e^{-j\omega m}$ |
| Daya total ¦ Total power | $R[0]=\frac1{2\pi}\int S\,d\omega$ |
| Derau putih ¦ White noise | $S=\sigma^2$ |
| Lewat filter ¦ Through a filter | $S_y=\lvert H\rvert^2S_x$ |
| Filter pemutih ¦ Whitening filter | $\frac1H$, dengan $S=\sigma^2\lvert H\rvert^2$ fase minimum ¦ $\frac1H$, where $S=\sigma^2\lvert H\rvert^2$ is minimum phase |
# Tantangan ¦ Challenges
{ **Rumus Kolmogorov.** Untuk proses dengan $S=\sigma^2|H|^2$ dan $H$ fase minimum, buktikan bahwa MSE terkecil untuk meramal satu langkah ke depan adalah $\sigma^2=\exp\left(\frac1{2\pi}\int\ln S\,d\omega\right)$. ¦ **Kolmogorov’s formula.** For a process with $S=\sigma^2|H|^2$ and $H$ minimum phase, prove that the least MSE of a prediction one step ahead is $\sigma^2=\exp\left(\frac1{2\pi}\int\ln S\,d\omega\right)$.
. **Langkah 1.** $x[n]=w[n]+h[1]w[n-1]+\cdots$. Karena $\frac1H$ kausal, masa lalu $x$ dan masa lalu $w$ memuat keterangan yang sama. Suku kedua dan seterusnya bisa diramalkan, dan $w[n]$ tidak. Jadi MSE-nya $\sigma^2$. ¦ **Step 1.** $x[n]=w[n]+h[1]w[n-1]+\cdots$. Because $\frac1H$ is causal, the past of $x$ and the past of $w$ hold the same information. The second term onwards can be predicted, and $w[n]$ cannot. So the MSE is $\sigma^2$.
. **Langkah 2.** $\ln S=\ln\sigma^2+2\operatorname{Re}\ln H$. Fungsi $\ln H(z)$ adalah deret pangkat dalam $z^{-1}$ tanpa suku tetap, karena $h[0]=1$. Jadi rata-ratanya di lingkaran satuan nol. $\blacksquare$ ¦ **Step 2.** $\ln S=\ln\sigma^2+2\operatorname{Re}\ln H$. The function $\ln H(z)$ is a power series in $z^{-1}$ without a constant term, because $h[0]=1$. So its mean over the unit circle is zero. $\blacksquare$
. **Artinya.** MSE-nya rata-rata geometri dari $S$, sedangkan $R[0]$ rata-rata aritmetikanya. Perbandingan keduanya disebut **kerataan spektrum**. Nilainya 1 untuk derau putih. ¦ **What it means.** The MSE is the geometric mean of $S$, while $R[0]$ is its arithmetic mean. Their ratio is called the **spectral flatness**. It is 1 for white noise.
}
{ **Pembentukan derau.** Pembulatan dengan langkah $\Delta$ dianggap derau putih bervariansi $\frac{\Delta^2}{12}$. Sinyalnya hanya ada di $|\omega|<\frac\pi M$, dan sisanya disaring. Hitung perbandingan derau yang tersisa (a) tanpa pembentukan, dan (b) kalau deraunya dibentuk oleh $1-z^{-1}$. Berapa bit yang didapat untuk $M=64$? ¦ **Noise shaping.** Rounding with step $\Delta$ is taken as white noise of variance $\frac{\Delta^2}{12}$. The signal lies only in $|\omega|<\frac\pi M$, and the rest is filtered away. Find the fraction of noise that is left (a) without shaping, and (b) if the noise is shaped by $1-z^{-1}$. How many bits are gained for $M=64$?
. **(a)** Yang tersisa $\frac1M$. Setiap bit menurunkan derau 4 kali, jadi keuntungannya $\frac12\log_2M=3$ bit. ¦ **(a)** A fraction $\frac1M$ is left. Every bit lowers the noise by a factor of 4, so the gain is $\frac12\log_2M=3$ bits.
. **(b)** $|1-e^{-j\omega}|^2=4\sin^2\frac\omega2\approx\omega^2$, jadi yang tersisa $\frac1{2\pi}\int_{-\pi/M}^{\pi/M}\omega^2d\omega=\frac{\pi^2}{3M^3}$. Keuntungannya $\frac12\log_2\frac{3M^3}{\pi^2}=8.1$ bit. $\blacksquare$ ¦ **(b)** $|1-e^{-j\omega}|^2=4\sin^2\frac\omega2\approx\omega^2$, so what is left is $\frac1{2\pi}\int_{-\pi/M}^{\pi/M}\omega^2d\omega=\frac{\pi^2}{3M^3}$. The gain is $\frac12\log_2\frac{3M^3}{\pi^2}=8.1$ bits. $\blacksquare$
}
{ **Derau $\frac1f$.** Jumlahkan banyak saklar acak dengan $R(\tau)=e^{-|\tau|/\tau_i}$, yang waktu-waktunya $\tau_i$ tersebar rata dalam **logaritma**. Buktikan bahwa spektrumnya sebanding dengan $\frac1f$ di antara kedua ujungnya. ¦ **$\frac1f$ noise.** Add many random switches with $R(\tau)=e^{-|\tau|/\tau_i}$, whose times $\tau_i$ are spread evenly in **logarithm**. Prove that the spectrum is proportional to $\frac1f$ between the two ends.
. **Bukti.** Satu saklar punya $S_i=\frac{2\tau_i}{1+\omega^2\tau_i^2}$. Rapat yang rata dalam logaritma adalah $\frac{d\tau}\tau$: ¦ **Proof.** One switch has $S_i=\frac{2\tau_i}{1+\omega^2\tau_i^2}$. A density that is even in the logarithm is $\frac{d\tau}\tau$:
= \int\frac{2\tau}{1+\omega^2\tau^2}\frac{d\tau}\tau=\frac2\omega\left[\arctan\omega\tau\right]_{\tau_1}^{\tau_2}\approx\frac\pi\omega
. kalau $\frac1{\tau_2}\ll\omega\ll\frac1{\tau_1}$. $\blacksquare$ ¦ when $\frac1{\tau_2}\ll\omega\ll\frac1{\tau_1}$. $\blacksquare$
. **Di sebuah MOSFET** elektron yang menembus oksida sedalam $d$ punya $\tau\propto e^{d/d_0}$, dengan $d_0$ sebuah tetapan. Kedalaman yang tersebar rata berarti logaritma yang tersebar rata, dan itulah asal derau $\frac1f$-nya. ¦ **In a MOSFET** an electron that tunnels a depth $d$ into the oxide has $\tau\propto e^{d/d_0}$, with $d_0$ a constant. Evenly spread depths mean evenly spread logarithms, and that is where its $\frac1f$ noise comes from.
}
? $S=4$ di semua frekuensi. Berapa $R[0]$? ¦ $S=4$ at all frequencies. What is $R[0]$?
+ 4
- $8\pi$
- $\frac4{2\pi}$
- 2
^ $\frac1{2\pi}\int_{-\pi}^\pi4\,d\omega=4$.
? Bisakah $S=1+2\cos\omega$ menjadi rapat spektral daya? ¦ Can $S=1+2\cos\omega$ be a power spectral density?
+ Tidak, karena ia negatif di dekat $\pi$ ¦ No, because it is negative near $\pi$
- Ya, karena ia genap ¦ Yes, because it is even
- Ya, karena ia real ¦ Yes, because it is real
- Tidak, karena ia periodik ¦ No, because it is periodic
^ Rapat daya tidak pernah negatif. ¦ A power density is never negative.
? $|H(e^{j\omega_0})|=3$. Bagaimana $S_y$ di $\omega_0$ dibanding $S_x$? ¦ $|H(e^{j\omega_0})|=3$. How does $S_y$ at $\omega_0$ compare with $S_x$?
+ 9 kali lebih besar ¦ 9 times as large
- 3 kali lebih besar ¦ 3 times as large
- $\sqrt3$ kali lebih besar ¦ $\sqrt3$ times as large
- Sama besar ¦ Equally large
^ Faktornya $|H|^2$. ¦ The factor is $|H|^2$.
? Spektrum sebuah proses terpusat di dekat $\pi$. Seperti apa rekamannya? ¦ The spectrum of a process is concentrated near $\pi$. What does a recording look like?
+ Tandanya berganti hampir di setiap sampel ¦ Its sign changes at almost every sample
- Halus dan lambat ¦ Smooth and slow
- Hampir tetap ¦ Almost constant
- Seperti derau putih ¦ Like white noise
^ Dua sampel bertetangga berkorelasi negatif, $R[1]<0$. ¦ Neighbouring samples are negatively correlated, $R[1]<0$.
? Apa filter pemutih untuk $x[n]=0.8x[n-1]+w[n]$? ¦ What is the whitening filter for $x[n]=0.8x[n-1]+w[n]$?
+ $1-0.8z^{-1}$
- $\frac1{1-0.8z^{-1}}$
- $1+0.8z^{-1}$
- $0.8z^{-1}$
^ $w[n]=x[n]-0.8x[n-1]$.
? $S_1$ tidak rata dengan rata-rata 1, dan $S_2=1$ di mana-mana. Proses mana yang lebih mudah diramalkan? ¦ $S_1$ is not flat and has mean 1, and $S_2=1$ everywhere. Which process is easier to predict?
+ Proses yang pertama ¦ The first process
- Proses yang kedua ¦ The second process
- Keduanya sama mudah ¦ Both are equally easy
- Tidak ada yang bisa diramalkan ¦ Neither can be predicted
^ Rata-rata geometri $S_1$ kurang dari 1, jadi MSE ramalannya lebih kecil. ¦ The geometric mean of $S_1$ is below 1, so the MSE of its prediction is smaller.
`),
];
