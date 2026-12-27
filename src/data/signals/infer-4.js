// Signals, systems and inference, part 4: estimating spectra, testing hypotheses, radar.
// The program dsp/welch.py prints what the lesson shows.
import { lesson } from '../notation.js';

export const INFER_DECIDE = [
lesson('in-periodogram', 'in-putus', 'Menaksir spektrum ¦ Estimating a spectrum', 'Rekaman yang lebih panjang nggak membuat spektrumnya lebih halus. Merata-rata yang membuatnya. ¦ A longer recording does not make the spectrum any smoother. Averaging does.', String.raw`
. Dari $N$ sampel, taksiran yang wajar untuk $S$ adalah **periodogram** $P(\omega)=\frac1N\left|\sum_{n=0}^{N-1}x[n]e^{-j\omega n}\right|^2$. Ia punya dua masalah. ¦ From $N$ samples a natural estimate of $S$ is the **periodogram** $P(\omega)=\frac1N\left|\sum_{n=0}^{N-1}x[n]e^{-j\omega n}\right|^2$. It has two problems.
# Kabur dan berisik ¦ Blurred and noisy
{! (Bias) $E[P(\omega)]$ adalah $S$ yang dikaburkan: $\frac1{2\pi}\int S(\theta)\,F_N(\omega-\theta)\,d\theta$ dengan $F_N(\omega)=\frac1N\left(\frac{\sin(N\omega/2)}{\sin(\omega/2)}\right)^2$. Untuk $N\to\infty$ kaburannya hilang. ¦ (Bias) $E[P(\omega)]$ is a blurred $S$: $\frac1{2\pi}\int S(\theta)\,F_N(\omega-\theta)\,d\theta$ with $F_N(\omega)=\frac1N\left(\frac{\sin(N\omega/2)}{\sin(\omega/2)}\right)^2$. As $N\to\infty$ the blur goes away.
. **Asumsi:** WSS, berrata-rata nol, $S$ kontinu. ¦ **Assumption:** WSS, mean zero, $S$ continuous.
. [Sudah dihitung](#/signals/lessons/in-psd): $E[P]=\sum\left(1-\frac{|m|}N\right)R[m]e^{-j\omega m}$. Mengalikan $R$ dengan segitiga berarti mengonvolusi $S$ dengan transformasi segitiga itu, $F_N$ ✓. ¦ [Already computed](#/signals/lessons/in-psd): $E[P]=\sum\left(1-\frac{|m|}N\right)R[m]e^{-j\omega m}$. Multiplying $R$ by a triangle convolves $S$ with the transform of that triangle, $F_N$ ✓.
. $F_N\ge0$, luasnya $2\pi$, dan lebarnya $\sim\frac{2\pi}N$ ✓. $\blacksquare$ Tapi ekornya cuma turun sebagai $\frac1{N\omega^2}$: puncak yang kuat bocor ke lembah yang jauh. ¦ $F_N\ge0$, its area is $2\pi$ and its width $\sim\frac{2\pi}N$ ✓. $\blacksquare$ But its tails fall only as $\frac1{N\omega^2}$: a strong peak leaks into distant valleys.
. **Batas berlakunya:** jendela (Hann) mempercepat turunnya ekor, dengan harga puncak dua kali lebih lebar. ¦ **Where it stops:** a window (Hann) makes the tails fall faster, at the price of a peak twice as wide.
}
{! (Varians) Untuk derau putih Gauss, $\frac PS$ di frekuensi DFT adalah eksponensial berrata-rata 1, **berapa pun $N$**. Simpangannya selalu 100%. ¦ (Variance) For white Gaussian noise, $\frac PS$ at the DFT frequencies is exponential with mean 1, **whatever $N$ is**. Its standard deviation is always 100%.
. **Asumsi:** putih, Gauss, $\omega=\frac{2\pi k}N$ dengan $k\ne0,\frac N2$. ¦ **Assumption:** white, Gaussian, $\omega=\frac{2\pi k}N$ with $k\ne0,\frac N2$.
. Bagian real dan imajiner $X_N$ adalah jumlah peubah Gauss: Gauss. Variansnya $\sigma^2\sum\cos^2=\frac{N\sigma^2}2$ dan $\sigma^2\sum\sin^2=\frac{N\sigma^2}2$, dan kovariansnya $\sigma^2\sum\sin\cos=0$. ¦ The real and imaginary parts of $X_N$ are sums of Gaussians: Gaussian. Their variances are $\sigma^2\sum\cos^2=\frac{N\sigma^2}2$ and $\sigma^2\sum\sin^2=\frac{N\sigma^2}2$, their covariance $\sigma^2\sum\sin\cos=0$.
. Jumlah kuadrat dua Gauss bebas yang sama adalah eksponensial, berrata-rata $N\sigma^2$. Bagi $N$ ✓. $\blacksquare$ ¦ The sum of squares of two equal independent Gaussians is exponential, here with mean $N\sigma^2$. Divide by $N$ ✓. $\blacksquare$
. Data tambahan dipakai untuk membuat **lebih banyak** titik frekuensi, bukan titik yang lebih teliti. ¦ The extra data goes into **more** frequency points, not into better ones.
. **Batas berlakunya:** untuk spektrum yang nggak rata hasilnya sama selama $S$ hampir tetap selebar $\frac{2\pi}N$. Sinus murni lain ceritanya: puncaknya tumbuh sebagai $N$. ¦ **Where it stops:** for a spectrum that is not flat the same holds as long as $S$ hardly changes over a width $\frac{2\pi}N$. Pure sinusoids are different: their peak grows like $N$.
}
# Rata-ratakan ¦ Average
. Bartlett: potong jadi $K$ bagian sepanjang $L$, hitung periodogram tiap bagian, rata-ratakan. Simpangannya jadi $\frac1{\sqrt K}$, dan ketajamannya $\frac1L$. ¦ Bartlett: cut into $K$ pieces of length $L$, take the periodogram of each, average. The spread becomes $\frac1{\sqrt K}$, the resolution $\frac1L$.
= \frac{\sigma_{\hat S}}S=\frac1{\sqrt K},\qquad\Delta f\approx\frac{f_s}L,\qquad KL=N
$ welch.py
> welch
{= Baca cetakannya: kenapa Bartlett salah 46% di ujung, dan kenapa Welch menang di keduanya? ¦ Read the printout: why is Bartlett 46% off at the end, and why does Welch win on both counts?
. Spektrum ini berpuncak ratusan kali lebih tinggi dari lembahnya. Potongan 256 sampel tanpa jendela membocorkan puncaknya ke lembah. Jendela Hann menghentikannya. ¦ This spectrum has a peak hundreds of times higher than its valley. Pieces of 256 samples without a window leak the peak into the valley. The Hann window stops that.
. Jendela membuang data di tepi potongan, dan tumpang tindih separuh mengambilnya kembali: 127 potongan yang hampir bebas (tantangan pertama). ¦ The window wastes data at the edges of the pieces, and half overlap gets it back: 127 nearly independent pieces (first challenge).
}
{= 60 detik getaran mesin di 1 kHz. Kamu ingin membedakan garis berjarak 2 Hz. Seberapa teliti spektrumnya (Bartlett)? ¦ 60 seconds of machine vibration at 1 kHz. You want to separate lines 2 Hz apart. How precise is the spectrum (Bartlett)?
. $L=\frac{1000}2=500$, $K=\frac{60000}{500}=120$: 9%, atau sekitar 0.4 dB. Untuk ketajaman 0.2 Hz, $K=12$: 29%. Kamu membeli yang satu dengan yang lain. ¦ $L=\frac{1000}2=500$, $K=\frac{60000}{500}=120$: 9%, or about 0.4 dB. For a resolution of 0.2 Hz, $K=12$: 29%. You buy one with the other.
}
& in-welch Taksiran spektrum dari 4096 sampel yang sama, dan spektrum sebenarnya (log₁₀). Penggeser: jumlah potongan ($2^k$). ¦ Estimates from the same 4096 samples, and the true spectrum (log₁₀). Slider: the number of pieces ($2^k$).
# Tantangan ¦ Challenges
{ (Welch) Dua potongan derau putih Gauss berjendela $w$ yang bertumpuk separuh. Buktikan periodogramnya berkorelasi $\left(\frac{\sum w[n]w[n+L/2]}{\sum w^2}\right)^2$, dan hitung untuk Hann. Berapa kali lebih kecil variansnya dibanding tanpa tumpang tindih? ¦ (Welch) Two pieces of white Gaussian noise with window $w$ overlap by half. Prove that their periodograms have correlation $\left(\frac{\sum w[n]w[n+L/2]}{\sum w^2}\right)^2$ and compute it for Hann. How much smaller is the variance than without overlap?
. $X_1,X_2$ Gauss kompleks, $E[X_1\overline{X_2}]=\sigma^2e^{j\phi}\sum w[n+L/2]w[n]$. Untuk Gauss kompleks, $\operatorname{cov}(|X_1|^2,|X_2|^2)=|E[X_1\overline{X_2}]|^2$ ✓. ¦ $X_1,X_2$ are complex Gaussian with $E[X_1\overline{X_2}]=\sigma^2e^{j\phi}\sum w[n+L/2]w[n]$. For complex Gaussians $\operatorname{cov}(|X_1|^2,|X_2|^2)=|E[X_1\overline{X_2}]|^2$ ✓.
. Hann ($\sin^2$): $\int_0^{1/2}\sin^2\pi t\cos^2\pi t\,dt=\frac1{16}$ dan $\int_0^1\sin^4\pi t\,dt=\frac38$. Nisbahnya $\frac16$, jadi korelasinya cuma $\frac1{36}$. ¦ Hann ($\sin^2$): $\int_0^{1/2}\sin^2\pi t\cos^2\pi t\,dt=\frac1{16}$ and $\int_0^1\sin^4\pi t\,dt=\frac38$. The ratio is $\frac16$, so the correlation is only $\frac1{36}$.
. Dua kali lebih banyak potongan: $\frac1{2K}\left(1+\frac2{36}\right)=\frac{0.528}K$. Variansnya hampir separuh, gratis. $\blacksquare$ ¦ Twice as many pieces: $\frac1{2K}\left(1+\frac2{36}\right)=\frac{0.528}K$. Almost half the variance, for free. $\blacksquare$
}
{ Di antara 512 titik periodogram derau putih ada satu puncak setinggi 9 kali rata-rata. Tanda sinus tersembunyi, atau kebetulan? Berapa ambangnya supaya salah sangka cuma 1%? Seberapa kecil sinus yang bisa ditemukan dalam 1024 sampel? ¦ Among 512 periodogram points of white noise one peak is 9 times the average. A hidden sine, or luck? What threshold gives a 1% chance of a false find? How small a sine can be found in 1024 samples?
. $P(\text{maks}>T)=1-(1-e^{-T})^{512}\approx512e^{-T}$. Untuk $T=9$: 6.1%. Lumayan sering, jadi jangan percaya dulu. ¦ $P(\max>T)=1-(1-e^{-T})^{512}\approx512e^{-T}$. For $T=9$: 6.1%. Fairly common, so do not believe it yet.
. $T=\ln51200=10.8$. ¦ $T=\ln51200=10.8$.
. Sinus beramplitudo $A$ tepat di titik DFT memberi $\frac{NA^2}4$. Setara ambang kalau $A=\sqrt{\frac{4\cdot10.8}{1024}}\sigma=0.21\sigma$: 17 dB di bawah deraunya. $\blacksquare$ ¦ A sine of amplitude $A$ right on a DFT point gives $\frac{NA^2}4$. It reaches the threshold when $A=\sqrt{\frac{4\cdot10.8}{1024}}\sigma=0.21\sigma$: 17 dB below the noise. $\blacksquare$
}
{ Rata-rata $K$ periodogram bebas dibagi $S$ berrata-rata 1 dan bervarians $\frac1K$. Buktikan logaritmanya punya simpangan yang sama di **semua** frekuensi, kira-kira $\frac{4.34}{\sqrt K}$ dB. Kenapa spektrum hampir selalu digambar dalam dB? ¦ The average of $K$ independent periodograms divided by $S$ has mean 1 and variance $\frac1K$. Prove that its logarithm has the same spread at **all** frequencies, about $\frac{4.34}{\sqrt K}$ dB. Why are spectra nearly always drawn in dB?
. $10\log_{10}\hat S=10\log_{10}S+10\log_{10}(1+\epsilon)$, dan $10\log_{10}(1+\epsilon)\approx4.34\epsilon$ untuk $\epsilon$ kecil ✓. ¦ $10\log_{10}\hat S=10\log_{10}S+10\log_{10}(1+\epsilon)$, and $10\log_{10}(1+\epsilon)\approx4.34\epsilon$ for small $\epsilon$ ✓.
. Galatnya sebanding dengan $S$, jadi di skala biasa puncaknya berisik dan lembahnya tampak sempurna. Dalam dB satu pita galat berlaku di mana-mana. $\blacksquare$ ¦ The error is proportional to $S$, so on a plain scale the peaks look noisy and the valleys perfect. In dB one error band holds everywhere. $\blacksquare$
}
? Rekaman dibuat 4 kali lebih panjang, periodogramnya **satu**. Kerisauannya? ¦ The recording is made 4 times longer, with **one** periodogram. Its raggedness?
+ Tetap ¦ Unchanged
- Separuh ¦ Halved
- Seperempat ¦ A quarter
- Dua kali ¦ Doubled
^ Titiknya jadi 4 kali lebih banyak. ¦ There are just 4 times as many points.
? Bartlett dengan $K=100$. Simpangannya? ¦ Bartlett with $K=100$. The spread?
+ 10%
- 1%
- 100%
- 50%
^ $\frac1{\sqrt{100}}$.
? $f_s=8$ kHz, potongan 400 sampel. Ketajamannya kira-kira? ¦ $f_s=8$ kHz, pieces of 400 samples. The resolution is about?
+ 20 Hz
- 400 Hz
- 2 Hz
- 8 Hz
^ $\frac{8000}{400}$.
? Lembah di sebelah puncak yang tinggi tampak terlalu dangkal. Obatnya? ¦ A valley beside a high peak looks too shallow. The cure?
+ Jendela ¦ A window
- Lebih banyak rata-rata ¦ More averaging
- Potongan lebih pendek ¦ Shorter pieces
- Menaikkan $f_s$ ¦ Raising $f_s$
^ Itu bocoran, yaitu bias. ¦ That is leakage, a bias.
? Data dibagi jadi potongan yang terlalu pendek. Akibatnya? ¦ The data is cut into pieces that are too short. The result?
+ Halus tapi puncaknya melebar ¦ Smooth but with widened peaks
- Tajam tapi berisik ¦ Sharp but noisy
- Halus dan tajam ¦ Smooth and sharp
- Berisik dan lebar ¦ Noisy and wide
^ $K$ besar, $L$ kecil. ¦ Large $K$, small $L$.
? Puncak periodogram sinus murni, kalau $N$ dilipatduakan? ¦ The periodogram peak of a pure sine when $N$ doubles?
+ Dua kali ¦ Doubles
- Tetap ¦ Stays
- Empat kali ¦ Quadruples
- Separuh ¦ Halves
^ $\frac{NA^2}4$, sementara deraunya tetap. ¦ $\frac{NA^2}4$, while the noise stays.
`),

lesson('in-uji', 'in-putus', 'Uji hipotesis ¦ Hypothesis testing', 'Ada atau nggak? Aturan terbaik selalu membandingkan satu nisbah dengan satu ambang. ¦ Is it there or not? The best rule always compares one ratio with one threshold.', String.raw`
. Dua kemungkinan: $H_0$ (cuma derau) dan $H_1$ (ada sesuatu), dengan rapat peluang $f_0(x)$ dan $f_1(x)$. Dua cara untuk salah: **alarm palsu** ($P_F$, bilang ada padahal nggak) dan **lolos** ($1-P_D$). ¦ Two possibilities: $H_0$ (noise only) and $H_1$ (something is there), with densities $f_0(x)$ and $f_1(x)$. Two ways to be wrong: a **false alarm** ($P_F$, saying yes when there is nothing) and a **miss** ($1-P_D$).
. Kalau peluang awalnya diketahui, pakai [MAP](#/signals/lessons/kd-lapisan). Tapi berapa peluang ada pesawat musuh malam ini? ¦ If the prior chances are known, use [MAP](#/signals/lessons/kd-lapisan). But what is the chance of an enemy aircraft tonight?
# Neyman-Pearson ¦ Neyman-Pearson
{! Di antara semua aturan dengan alarm palsu paling banyak $\alpha$, yang $P_D$-nya terbesar adalah: bilang $H_1$ kalau $\Lambda(x)=\frac{f_1(x)}{f_0(x)}>\eta$, dengan $\eta$ dipilih supaya $P_F=\alpha$. ¦ Among all rules with a false alarm chance of at most $\alpha$, the one with the largest $P_D$ is: say $H_1$ when $\Lambda(x)=\frac{f_1(x)}{f_0(x)}>\eta$, with $\eta$ chosen so that $P_F=\alpha$.
. **Asumsi:** kedua rapat peluangnya diketahui persis, dan $P(\Lambda=\eta)=0$ (kalau nggak, lempar koin di batasnya). ¦ **Assumption:** both densities are known exactly, and $P(\Lambda=\eta)=0$ (otherwise flip a coin on the border).
. Misalkan $\varphi(x)\in[0,1]$ peluang bilang $H_1$ untuk aturan ini dan $\varphi'$ untuk aturan lain. Di mana $f_1>\eta f_0$, $\varphi=1\ge\varphi'$. Di mana $f_1<\eta f_0$, $\varphi=0\le\varphi'$. Jadi di semua $x$: ¦ Let $\varphi(x)\in[0,1]$ be the chance of saying $H_1$ under this rule and $\varphi'$ under another. Where $f_1>\eta f_0$, $\varphi=1\ge\varphi'$. Where $f_1<\eta f_0$, $\varphi=0\le\varphi'$. So at every $x$:
= (\varphi-\varphi')(f_1-\eta f_0)\ge0\ \Rightarrow\ P_D-P_D'\ge\eta\,(P_F-P_F')\ge0
. karena $P_F=\alpha\ge P_F'$. $\blacksquare$ ¦ since $P_F=\alpha\ge P_F'$. $\blacksquare$
. $\Lambda$ (atau logaritmanya) adalah semua yang perlu disimpan dari data. ¦ $\Lambda$ (or its logarithm) is all that needs to be kept from the data.
. **Batas berlakunya:** kalau $f_1$ punya parameter yang nggak diketahui (sebesar apa sasarannya?), aturan terbaiknya bisa berbeda untuk tiap nilainya. Kadang untungnya sama untuk semua, seperti contoh di bawah. ¦ **Where it stops:** if $f_1$ has an unknown parameter (how big is the target?), the best rule may differ for each value. Sometimes, luckily, it is the same for all, as in the example below.
}
{= $x$ Gauss bersimpangan 1, berrata-rata 0 ($H_0$) atau $d$ ($H_1$, $d>0$). Aturannya, dan $P_D$ untuk $\alpha=1\%$, $d=2$? ¦ $x$ is Gaussian with standard deviation 1 and mean 0 ($H_0$) or $d$ ($H_1$, $d>0$). The rule, and $P_D$ for $\alpha=1\%$, $d=2$?
. $\ln\Lambda=dx-\frac{d^2}2$ naik terhadap $x$, jadi aturannya $x>\gamma$ dengan $Q(\gamma)=\alpha$: $\gamma=2.326$. Ia nggak bergantung pada $d$. ¦ $\ln\Lambda=dx-\frac{d^2}2$ rises with $x$, so the rule is $x>\gamma$ with $Q(\gamma)=\alpha$: $\gamma=2.326$. It does not depend on $d$.
= P_D=Q\left(Q^{-1}(P_F)-d\right)=Q(0.326)=0.372
. Sinyal dua kali derau pun lebih sering lolos daripada tertangkap. ¦ Even a signal twice the noise is missed more often than caught.
}
# Kurva ROC ¦ The ROC curve
{! Gambar $P_D$ terhadap $P_F$ untuk semua ambang. Untuk uji nisbah: kemiringannya di tiap titik adalah $\eta$, kurvanya cekung, dan luas di bawahnya adalah peluang satu contoh dari $H_1$ punya $\Lambda$ lebih besar daripada satu contoh dari $H_0$. ¦ Plot $P_D$ against $P_F$ over all thresholds. For the ratio test: its slope at each point is $\eta$, the curve is concave, and the area under it is the chance that a sample from $H_1$ has a larger $\Lambda$ than a sample from $H_0$.
. **Asumsi:** $\Lambda$ punya rapat peluang $g_0,g_1$ di bawah kedua hipotesis. ¦ **Assumption:** $\Lambda$ has densities $g_0,g_1$ under the two hypotheses.
. $g_1(\ell)=\ell\,g_0(\ell)$, karena di semua $x$ dengan $\Lambda(x)=\ell$ berlaku $f_1=\ell f_0$. Jadi $\frac{dP_D}{dP_F}=\frac{-g_1(\eta)}{-g_0(\eta)}=\eta$ ✓. ¦ $g_1(\ell)=\ell\,g_0(\ell)$, since $f_1=\ell f_0$ at every $x$ with $\Lambda(x)=\ell$. So $\frac{dP_D}{dP_F}=\frac{-g_1(\eta)}{-g_0(\eta)}=\eta$ ✓.
. $P_F$ membesar saat $\eta$ mengecil, jadi kemiringannya menurun: cekung ✓. ¦ $P_F$ grows as $\eta$ falls, so the slope decreases: concave ✓.
. Luasnya $\int P_D\,dP_F=\int P(\Lambda_1>\eta)\,g_0(\eta)\,d\eta=P(\Lambda_1>\Lambda_0)$ ✓. $\blacksquare$ ¦ The area is $\int P_D\,dP_F=\int P(\Lambda_1>\eta)\,g_0(\eta)\,d\eta=P(\Lambda_1>\Lambda_0)$ ✓. $\blacksquare$
. **Batas berlakunya:** luas merangkum semua ambang, padahal kamu cuma bekerja di satu titik. Dua uji berluas sama bisa sangat beda di $P_F=10^{-6}$. ¦ **Where it stops:** the area sums up all thresholds, but you work at a single point. Two tests with equal area can differ enormously at $P_F=10^{-6}$.
}
{= Sebuah tes penyakit punya $P_D=99\%$ dan $P_F=1\%$. Penyakitnya diderita 1 dari 1000 orang. Hasilmu positif. Berapa peluang kamu sakit? ¦ A medical test has $P_D=99\%$ and $P_F=1\%$. One person in 1000 has the disease. Your result is positive. What is the chance that you are ill?
. $\frac{0.99\cdot0.001}{0.99\cdot0.001+0.01\cdot0.999}=9.0\%$. Yang sehat jauh lebih banyak, jadi alarm palsunya menang jumlah. ¦ $\frac{0.99\cdot0.001}{0.99\cdot0.001+0.01\cdot0.999}=9.0\%$. The healthy are far more numerous, so false alarms win by numbers.
. Tes kedua yang saling bebas mengalikan nisbahnya lagi dengan 99: 91%. ¦ A second independent test multiplies the odds by 99 again: 91%.
}
& in-roc Kurva ROC untuk dua Gauss berjarak $d$. Penggeser: $d$. ¦ The ROC curve of two Gaussians a distance $d$ apart. Slider: $d$.
# Tantangan ¦ Challenges
{ $n$ pengukuran bebas, masing-masing Gauss bersimpangan $\sigma$, berrata-rata 0 atau $\mu$. Tunjukkan yang penting cuma rata-ratanya, dengan $d=\frac{\sqrt n\,\mu}\sigma$. Berapa $n$ untuk $P_F=0.1\%$, $P_D=99\%$ kalau $\mu=\frac\sigma2$? ¦ $n$ independent measurements, each Gaussian with standard deviation $\sigma$ and mean 0 or $\mu$. Show that only their average matters, with $d=\frac{\sqrt n\,\mu}\sigma$. What $n$ gives $P_F=0.1\%$, $P_D=99\%$ if $\mu=\frac\sigma2$?
. $\ln\Lambda=\sum\left(\frac{\mu x_i}{\sigma^2}-\frac{\mu^2}{2\sigma^2}\right)$: fungsi naik dari $\sum x_i$, yang bersimpangan $\sqrt n\sigma$ ✓. ¦ $\ln\Lambda=\sum\left(\frac{\mu x_i}{\sigma^2}-\frac{\mu^2}{2\sigma^2}\right)$: an increasing function of $\sum x_i$, whose standard deviation is $\sqrt n\sigma$ ✓.
. $d=Q^{-1}(0.001)+Q^{-1}(0.01)=3.090+2.326=5.417$, jadi $n=(2d)^2=117.4$: 118. $\blacksquare$ ¦ $d=Q^{-1}(0.001)+Q^{-1}(0.01)=3.090+2.326=5.417$, so $n=(2d)^2=117.4$: 118. $\blacksquare$
}
{ (Pencacah foton) Hitungannya Poisson berrata-rata 1 (gelap) atau 5 (ada sinyal). Tentukan aturan terbaik, dan $P_F,P_D$ untuk ambang "paling sedikit 4". Bagaimana mendapat $P_F$ tepat 5%? ¦ (A photon counter) The count is Poisson with mean 1 (dark) or 5 (signal). Find the best rule, and $P_F,P_D$ for the threshold "at least 4". How do you get exactly $P_F=5\%$?
. $\Lambda=e^{-4}5^n$ naik terhadap $n$: ambang di hitungannya ✓. ¦ $\Lambda=e^{-4}5^n$ rises with $n$: a threshold on the count ✓.
. $P_F=1-e^{-1}\left(1+1+\frac12+\frac16\right)=1.90\%$, $P_D=1-e^{-5}\left(1+5+12.5+20.8\right)=73.5\%$. ¦ $P_F=1-e^{-1}\left(1+1+\frac12+\frac16\right)=1.90\%$, $P_D=1-e^{-5}\left(1+5+12.5+20.8\right)=73.5\%$.
. $P(n=3|H_0)=6.13\%$. Kalau $n=3$, lempar koin yang bilang "ada" dengan peluang $\frac{5-1.90}{6.13}=0.506$: $P_F=5\%$ dan $P_D=73.5+0.506\cdot14.0=80.6\%$. Mengacak terlihat aneh, tapi ia mengisi garis lurus di antara dua titik ROC. $\blacksquare$ ¦ $P(n=3|H_0)=6.13\%$. When $n=3$, flip a coin that says yes with chance $\frac{5-1.90}{6.13}=0.506$: $P_F=5\%$ and $P_D=73.5+0.506\cdot14.0=80.6\%$. Randomising looks odd, but it fills in the straight line between two ROC points. $\blacksquare$
}
{ Buktikan bahwa untuk aturan mana pun $P_F+(1-P_D)\ge1-\frac12\int|f_1-f_0|\,dx$, dan kapan tercapai. Berapa nilainya untuk dua Gauss berjarak $d$? ¦ Prove that for any rule $P_F+(1-P_D)\ge1-\frac12\int|f_1-f_0|\,dx$, and when it is reached. What is it for two Gaussians a distance $d$ apart?
. $P_D-P_F=\int\varphi(f_1-f_0)\le\int_{f_1>f_0}(f_1-f_0)$, dan karena keduanya berluas 1, bagian positif dan negatifnya sama besar: $\frac12\int|f_1-f_0|$ ✓. Tercapai dengan $\eta=1$. ¦ $P_D-P_F=\int\varphi(f_1-f_0)\le\int_{f_1>f_0}(f_1-f_0)$, and since both have area 1 the positive and negative parts are equal: $\frac12\int|f_1-f_0|$ ✓. Reached with $\eta=1$.
. Gauss: ambang di tengah, jumlah galatnya $2Q\left(\frac d2\right)$. Ini jarak yang juga dipakai di [membedakan keadaan kuantum](#/quantum/lessons/qc-kunci). $\blacksquare$ ¦ Gaussians: threshold in the middle, total error $2Q\left(\frac d2\right)$. The same distance is used to [tell quantum states apart](#/quantum/lessons/qc-kunci). $\blacksquare$
}
? $\eta$ dinaikkan. $P_F$ dan $P_D$? ¦ $\eta$ is raised. $P_F$ and $P_D$?
+ Keduanya turun ¦ Both fall
- Keduanya naik ¦ Both rise
- $P_F$ turun, $P_D$ naik ¦ $P_F$ falls, $P_D$ rises
- $P_F$ naik, $P_D$ turun ¦ $P_F$ rises, $P_D$ falls
^ Lebih susah diyakinkan. ¦ It is harder to convince.
? Titik ROC di bawah diagonal berarti? ¦ A ROC point below the diagonal means?
+ Balik jawabannya dan ia jadi baik ¦ Reverse its answer and it becomes good
- Ujinya terbaik ¦ The test is the best
- Mustahil ¦ Impossible
- $d=0$
^ $(1-P_F,1-P_D)$ ada di atasnya. ¦ $(1-P_F,1-P_D)$ lies above it.
? Luas ROC 0.5? ¦ A ROC area of 0.5?
+ Sama dengan menebak acak ¦ The same as guessing at random
- Benar separuh waktu di semua ambang ¦ Right half the time at every threshold
- Uji yang sempurna ¦ A perfect test
- $P_D=0.5$
^ $P(\Lambda_1>\Lambda_0)=\frac12$.
? Alarm palsunya harus $10^{-6}$. Rapat peluang mana yang paling perlu dikenal? ¦ The false alarm rate must be $10^{-6}$. Which density must be known best?
+ Ekor $f_0$ ¦ The tail of $f_0$
- Puncak $f_0$ ¦ The peak of $f_0$
- Puncak $f_1$ ¦ The peak of $f_1$
- Rata-rata $f_1$ ¦ The mean of $f_1$
^ Ambangnya duduk di sana. ¦ That is where the threshold sits.
? $d$ dua Gauss dinaikkan dari 2 ke 4 dengan data yang sama jenisnya. Data yang perlu? ¦ $d$ of two Gaussians must go from 2 to 4 with the same kind of data. How much data?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- 16 kali ¦ 16 times
- $\sqrt2$ kali ¦ $\sqrt2$ times
^ $d\propto\sqrt n$.
? Beda Neyman-Pearson dan MAP? ¦ How do Neyman-Pearson and MAP differ?
+ Cuma cara memilih ambangnya ¦ Only in how the threshold is chosen
- Statistik ujinya ¦ In the test statistic
- Yang satu nonlinear ¦ One is nonlinear
- Nggak ada ¦ Not at all
^ MAP: $\eta=\frac{P(H_0)}{P(H_1)}$. ¦ MAP: $\eta=\frac{P(H_0)}{P(H_1)}$.
`),

lesson('in-radar', 'in-putus', 'Radar ¦ Radar', 'Filter cocok untuk derau yang berwarna, sasaran yang berkedip, dan ambang yang menyesuaikan diri. ¦ A matched filter for coloured noise, targets that flicker, and a threshold that adapts.', String.raw`
. Semua di bagian ini bertemu di radar: gema yang bentuknya diketahui, derau yang dikenal dari datanya sendiri, dan satu keputusan. [Filter cocok](#/signals/lessons/kd-tebak) untuk derau putih sudah dibuktikan. Laut dan hujan nggak putih. ¦ Everything in this part meets in radar: an echo of known shape, noise that must be learnt from the data, and one decision. The [matched filter](#/signals/lessons/kd-tebak) for white noise has been proved. Sea and rain are not white.
# Derau berwarna ¦ Coloured noise
{! Pulsa $\mathbf p$ terkubur di derau berkovarians $C$. Filter linear dengan SNR terbesar adalah $\mathbf g=C^{-1}\mathbf p$, dan SNR-nya $\mathbf p^TC^{-1}\mathbf p$. Untuk pulsa panjang: $\frac1{2\pi}\int\frac{|P(e^{j\omega})|^2}{S_v(e^{j\omega})}\,d\omega$. ¦ A pulse $\mathbf p$ is buried in noise of covariance $C$. The linear filter with the greatest SNR is $\mathbf g=C^{-1}\mathbf p$, and its SNR is $\mathbf p^TC^{-1}\mathbf p$. For long signals: $\frac1{2\pi}\int\frac{|P(e^{j\omega})|^2}{S_v(e^{j\omega})}\,d\omega$.
. **Asumsi:** $C$ punya invers dan diketahui, dan waktu tibanya sudah ditebak (dicoba semua). ¦ **Assumption:** $C$ is invertible and known, and the arrival time is taken as given (all are tried).
. Keluaran $\mathbf g^T\mathbf x$ punya SNR $\frac{(\mathbf g^T\mathbf p)^2}{\mathbf g^TC\mathbf g}$. Tulis $C=BB^T$ dan $\mathbf u=B^T\mathbf g$: ¦ The output $\mathbf g^T\mathbf x$ has SNR $\frac{(\mathbf g^T\mathbf p)^2}{\mathbf g^TC\mathbf g}$. Write $C=BB^T$ and $\mathbf u=B^T\mathbf g$:
= \frac{(\mathbf u^TB^{-1}\mathbf p)^2}{\mathbf u^T\mathbf u}\le\left\|B^{-1}\mathbf p\right\|^2=\mathbf p^TC^{-1}\mathbf p
. menurut Cauchy-Schwarz, sama kalau $\mathbf u\propto B^{-1}\mathbf p$, yaitu $\mathbf g\propto C^{-1}\mathbf p$ ✓. $B^{-1}$ adalah **pemutih**: putihkan, lalu cocokkan. ¦ by Cauchy-Schwarz, with equality when $\mathbf u\propto B^{-1}\mathbf p$, that is $\mathbf g\propto C^{-1}\mathbf p$ ✓. $B^{-1}$ is a **whitener**: whiten, then match.
. Untuk derau WSS yang panjang, pemutihnya $\frac1H$ dengan $S_v=|H|^2$, dan Parseval memberi integralnya ✓. $\blacksquare$ ¦ For long WSS noise the whitener is $\frac1H$ with $S_v=|H|^2$, and Parseval gives the integral ✓. $\blacksquare$
. Kalau deraunya Gauss, ini juga uji Neyman-Pearson: $\ln\Lambda=\mathbf p^TC^{-1}\mathbf x-\frac12\mathbf p^TC^{-1}\mathbf p$, dan $d^2=$ SNR. ¦ If the noise is Gaussian this is also the Neyman-Pearson test: $\ln\Lambda=\mathbf p^TC^{-1}\mathbf x-\frac12\mathbf p^TC^{-1}\mathbf p$, and $d^2=$ SNR.
. **Batas berlakunya:** kalau $S_v\to0$ di suatu frekuensi, SNR-nya tak hingga. Di dunia nyata selalu ada lantai derau putih. ¦ **Where it stops:** if $S_v\to0$ at some frequency the SNR is infinite. In the real world there is always a floor of white noise.
}
{= Derau bervarians 1 dengan korelasi tetangga $\rho=0.9$. Bandingkan pulsa $[1,1]$ dan $[1,-1]$. ¦ Noise of variance 1 with neighbour correlation $\rho=0.9$. Compare the pulses $[1,1]$ and $[1,-1]$.
. $C^{-1}=\frac1{1-\rho^2}\begin{bmatrix}1&-\rho\\-\rho&1\end{bmatrix}$. SNR-nya $\frac2{1+\rho}=1.05$ dan $\frac2{1-\rho}=20$. ¦ $C^{-1}=\frac1{1-\rho^2}\begin{bmatrix}1&-\rho\\-\rho&1\end{bmatrix}$. The SNRs are $\frac2{1+\rho}=1.05$ and $\frac2{1-\rho}=20$.
. Energinya sama, hasilnya 19 kali beda. Pancarkan di tempat deraunya sepi. Radar Doppler memakai ini: gema tanah tetap dari pulsa ke pulsa, dan mengurangkan dua pulsa menghapusnya. ¦ Equal energy, results 19 times apart. Transmit where the noise is quiet. Doppler radar uses this: ground echoes stay the same from pulse to pulse, and subtracting two pulses erases them.
}
# Sasaran yang berkedip ¦ Targets that flicker
{! Gema dari pesawat adalah jumlah banyak pantulan berfase acak, jadi keluarannya (kompleks) Gauss berrata-rata nol: berdaya rata-rata 1 tanpa sasaran, $1+\text{SNR}$ dengan sasaran. Uji terbaik adalah ambang di dayanya, dan $P_D=P_F^{\,1/(1+\text{SNR})}$. ¦ The echo of an aircraft is a sum of many reflections with random phases, so the (complex) output is Gaussian with mean zero: average power 1 without a target, $1+\text{SNR}$ with one. The best test is a threshold on the power, and $P_D=P_F^{\,1/(1+\text{SNR})}$.
. **Asumsi:** satu pulsa, derau Gauss kompleks berdaya 1 yang diketahui. ¦ **Assumption:** one pulse, complex Gaussian noise of known power 1.
. Daya $z=|x|^2$ eksponensial, jadi $\Lambda=\frac{\frac1{1+s}e^{-z/(1+s)}}{e^{-z}}$ dengan $s=$ SNR: naik terhadap $z$, jadi ambang di $z$ terbaik ✓. ¦ The power $z=|x|^2$ is exponential, so $\Lambda=\frac{\frac1{1+s}e^{-z/(1+s)}}{e^{-z}}$ with $s=$ SNR: it rises with $z$, so a threshold on $z$ is best ✓.
. $P_F=e^{-T}$ dan $P_D=e^{-T/(1+s)}$ ✓. $\blacksquare$ ¦ $P_F=e^{-T}$ and $P_D=e^{-T/(1+s)}$ ✓. $\blacksquare$
. **Batas berlakunya:** kalau sasarannya bola logam, gemanya nggak berkedip dan $P_D$-nya jauh lebih baik. ¦ **Where it stops:** a metal sphere does not flicker, and its $P_D$ is far better.
}
{= Berapa SNR untuk $P_F=10^{-6}$ dan $P_D=90\%$? Dengan radar yang jangkauannya 100 km di SNR itu, berapa jangkauan untuk $P_D=50\%$? ¦ What SNR gives $P_F=10^{-6}$ and $P_D=90\%$? If a radar reaches 100 km at that SNR, how far does it reach at $P_D=50\%$?
. $1+s=\frac{\ln10^{-6}}{\ln0.9}=131.1$: $s=130$, yaitu 21.1 dB. ¦ $1+s=\frac{\ln10^{-6}}{\ln0.9}=131.1$: $s=130$, that is 21.1 dB.
. $P_D=0.5$: $s=18.9$. Daya gema turun sebagai $\frac1{r^4}$, jadi $r=100\left(\frac{130}{18.9}\right)^{1/4}=162$ km. Kepastian itu mahal. ¦ $P_D=0.5$: $s=18.9$. Echo power falls as $\frac1{r^4}$, so $r=100\left(\frac{130}{18.9}\right)^{1/4}=162$ km. Certainty is expensive.
}
& in-kedip Peluang terdeteksi terhadap SNR (dB), sasaran berkedip dan sasaran tetap. Penggeser: pangkat alarm palsu, $P_F=10^{-k}$. ¦ Detection chance against SNR (dB) for a flickering and a steady target. Slider: the exponent of the false alarm rate, $P_F=10^{-k}$.
# Tantangan ¦ Challenges
{ (CFAR) Daya deraunya nggak diketahui, jadi ditaksir dari rata-rata $M$ sel di sekitarnya, $\hat\sigma^2$, dan ambangnya $\alpha\hat\sigma^2$. Buktikan $P_F=\left(1+\frac\alpha M\right)^{-M}$, **berapa pun** daya deraunya. Berapa $\alpha$ untuk $M=16$, $P_F=10^{-6}$, dan berapa dB ruginya? ¦ (CFAR) The noise power is unknown, so it is estimated by the average of $M$ cells around, $\hat\sigma^2$, and the threshold is $\alpha\hat\sigma^2$. Prove $P_F=\left(1+\frac\alpha M\right)^{-M}$, **whatever** the noise power. What is $\alpha$ for $M=16$, $P_F=10^{-6}$, and what is the loss in dB?
. Diketahui $\hat\sigma^2$, $P_F=e^{-\alpha\hat\sigma^2/\sigma^2}$. $M\frac{\hat\sigma^2}{\sigma^2}$ adalah jumlah $M$ eksponensial bebas, dan $E[e^{-tE_1}]=\frac1{1+t}$ untuk masing-masing dengan $t=\frac\alpha M$ ✓. ¦ Given $\hat\sigma^2$, $P_F=e^{-\alpha\hat\sigma^2/\sigma^2}$. $M\frac{\hat\sigma^2}{\sigma^2}$ is a sum of $M$ independent exponentials, and $E[e^{-tE_1}]=\frac1{1+t}$ for each, with $t=\frac\alpha M$ ✓.
. $\alpha=16\left(10^{6/16}-1\right)=21.9$, lawan $\ln10^6=13.8$ kalau dayanya diketahui: ambangnya 2.0 dB lebih tinggi. Itu harga karena belajar dari 16 tetangga saja. $\blacksquare$ ¦ $\alpha=16\left(10^{6/16}-1\right)=21.9$, against $\ln10^6=13.8$ if the power were known: a threshold 2.0 dB higher. That is the price of learning from only 16 neighbours. $\blacksquare$
}
{ (Seteliti apa jaraknya) Gema $p(t-\tau)$ di derau putih dengan $\text{SNR}=\frac{2E}{N_0}$ yang besar. Buktikan simpangan waktu puncak filter cocoknya $\frac1{\beta\sqrt{\text{SNR}}}$, dengan $\beta^2=\frac{\int\omega^2|P|^2}{\int|P|^2}$. ¦ (How precise is the range) An echo $p(t-\tau)$ in white noise with a large $\text{SNR}=\frac{2E}{N_0}$. Prove that the peak of the matched filter output has a timing spread of $\frac1{\beta\sqrt{\text{SNR}}}$, with $\beta^2=\frac{\int\omega^2|P|^2}{\int|P|^2}$.
. Keluarannya $r_p(t)+n(t)$, dengan $r_p(t)\approx E\left(1-\frac{\beta^2t^2}2\right)$ di dekat puncak. Puncaknya bergeser ke $t=\frac{n'(0)}{E\beta^2}$. ¦ The output is $r_p(t)+n(t)$, with $r_p(t)\approx E\left(1-\frac{\beta^2t^2}2\right)$ near the peak. The peak moves to $t=\frac{n'(0)}{E\beta^2}$.
. $n$ berspektrum $\frac{N_0}2|P|^2$, jadi $\operatorname{var}(n')=\frac{N_0}2E\beta^2$. Bagi: $\operatorname{var}(t)=\frac{N_0}{2E\beta^2}$ ✓. ¦ $n$ has the spectrum $\frac{N_0}2|P|^2$, so $\operatorname{var}(n')=\frac{N_0}2E\beta^2$. Divide: $\operatorname{var}(t)=\frac{N_0}{2E\beta^2}$ ✓.
. Pita rata selebar $W$ Hz ($|f|<\frac W2$): $\beta=\frac{\pi W}{\sqrt3}$. Dengan $W=20$ MHz dan 20 dB: 2.8 ns, yaitu 41 cm. Jauh lebih halus dari $\frac c{2W}=7.5$ m, yang menentukan apakah **dua** sasaran bisa dibedakan. $\blacksquare$ ¦ A flat band of width $W$ Hz ($|f|<\frac W2$): $\beta=\frac{\pi W}{\sqrt3}$. With $W=20$ MHz and 20 dB: 2.8 ns, or 41 cm. Far finer than $\frac c{2W}=7.5$ m, which decides whether **two** targets can be told apart. $\blacksquare$
}
{ (Kecepatan) Radar mengirim $M$ pulsa berjarak $T$. Tunjukkan bahwa filter cocok untuk sasaran berkecepatan $v$ adalah satu titik DFT dari gema-gemanya, dengan SNR $M$ kali lipat. Berapa ketelitian dan batas kecepatannya di 10 GHz, $T=100$ µs, $M=128$? ¦ (Speed) A radar sends $M$ pulses $T$ apart. Show that the matched filter for a target of speed $v$ is one DFT point of its echoes, with $M$ times the SNR. What are the speed resolution and limit at 10 GHz, $T=100$ µs, $M=128$?
. Jaraknya berubah $vT$ per pulsa, jadi fasenya $\phi=\frac{4\pi vT}\lambda$: gema ke-$m$ adalah $ae^{jm\phi}$. Mencocokkan berarti $\sum x_me^{-jm\phi}$, sebuah DFT ✓. Amplitudonya $M$ kali, daya derau $M$ kali: SNR $M$ kali ✓. ¦ The range changes by $vT$ per pulse, so the phase by $\phi=\frac{4\pi vT}\lambda$: echo number $m$ is $ae^{jm\phi}$. Matching means $\sum x_me^{-jm\phi}$, a DFT ✓. Amplitude grows $M$ times, noise power $M$ times: SNR $M$ times ✓.
. $\lambda=3$ cm. Ketajamannya $\frac\lambda{2MT}=1.17$ m/s. $|\phi|<\pi$ memberi $|v|<\frac\lambda{4T}=75$ m/s: yang lebih cepat terlipat, persis [aliasing](#/signals/lessons/sampling). $\blacksquare$ ¦ $\lambda=3$ cm. The resolution is $\frac\lambda{2MT}=1.17$ m/s. $|\phi|<\pi$ gives $|v|<\frac\lambda{4T}=75$ m/s: anything faster folds over, exactly [aliasing](#/signals/lessons/sampling). $\blacksquare$
}
? Derau kuat di sekitar $\omega_0$. Filter cocoknya? ¦ The noise is strong around $\omega_0$. The matched filter?
+ Menekan $\omega_0$ ¦ Suppresses $\omega_0$
- Menguatkan $\omega_0$ ¦ Boosts $\omega_0$
- Nggak berubah ¦ Does not change
- Cuma mengambil $\omega_0$ ¦ Takes only $\omega_0$
^ $G\propto\frac{\overline P}{S_v}$.
? $P_F=10^{-4}$, $s=3$, sasaran berkedip. $P_D$? ¦ $P_F=10^{-4}$, $s=3$, a flickering target. $P_D$?
+ 0.1
- 0.01
- 0.5
- 0.25
^ $(10^{-4})^{1/4}$.
? Daya pancar dilipatkan 16 kali. Jangkauannya? ¦ The transmitted power grows 16 times. The range?
+ 2 kali ¦ 2 times
- 4 kali ¦ 4 times
- 16 kali ¦ 16 times
- 8 kali ¦ 8 times
^ $\frac1{r^4}$.
? Kenapa CFAR memakai sel tetangga? ¦ Why does CFAR use neighbouring cells?
+ Supaya alarm palsunya tetap walaupun deraunya berubah ¦ To keep false alarms constant when the noise changes
- Supaya SNR-nya naik ¦ To raise the SNR
- Supaya jaraknya lebih teliti ¦ To make the range more precise
- Supaya lebih cepat ¦ To be faster
^ Namanya *constant false alarm rate*. ¦ The name says it: constant false alarm rate.
? Untuk membedakan dua pesawat yang berdekatan (jaraknya), perlu? ¦ To separate two aircraft close together in range you need?
+ Pita lebih lebar ¦ More bandwidth
- Daya lebih besar ¦ More power
- Pulsa lebih panjang ¦ Longer pulses
- Lebih banyak pulsa ¦ More pulses
^ $\frac c{2W}$.
? Mobil 100 m/s diukur radar tadi (batas 75 m/s). Terbaca? ¦ A 100 m/s object seen by that radar (limit 75 m/s) reads?
+ $-50$ m/s
- 75 m/s
- 25 m/s
- 100 m/s
^ Dilipat sebesar 150 m/s. ¦ Folded by 150 m/s.
`),
];
