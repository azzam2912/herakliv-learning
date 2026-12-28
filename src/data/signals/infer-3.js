// Signals, systems and inference, part 3: Wiener filters, Kalman filters, linear prediction.
// The programs dsp/kalman.py and dsp/lpc.py print what the lessons show.
import { lesson } from '../notation.js';

export const INFER_FILTER = [
lesson('in-wiener', 'in-saring', 'Filter Wiener ¦ The Wiener filter', 'Bab ini menjelaskan filter terbaik untuk memisahkan sinyal dari derau, baik yang boleh memakai masa depan maupun yang hanya memakai masa lalu. ¦ This chapter explains the best filter for separating a signal from noise, both when it may use the future and when it may use only the past.', String.raw`
. Sebuah rekaman lama berisi musik dan desis. Kita ingin musiknya saja. Membuang frekuensi tinggi menghilangkan sebagian desis, tetapi juga sebagian musiknya. Seberapa banyak yang sebaiknya dibuang di setiap frekuensi? ¦ An old recording holds music and hiss. We want only the music. Removing the high frequencies takes away part of the hiss, but also part of the music. How much should be removed at each frequency?
. [Persamaan normal](#/signals/lessons/in-normal) memberi tebakan linear terbaik dari beberapa pengukuran: galatnya harus tegak lurus ke setiap pengukuran. Sekarang pengukurannya seluruh sinyal $x$, dan yang dicari adalah sinyal $y$, sampel demi sampel. Bobot-bobotnya menjadi respons impuls sebuah filter. ¦ The [normal equations](#/signals/lessons/in-normal) give the best linear guess from a few measurements: the error must be orthogonal to every measurement. Now the measurement is a whole signal $x$, and we look for a signal $y$, sample by sample. The weights become the impulse response of a filter.
: Filter Wiener ¦ Wiener filter :: Filter LTI yang keluarannya $\hat y=h*x$ punya galat kuadrat rata-rata (MSE) $E[(y-\hat y)^2]$ terkecil. ¦ The LTI filter whose output $\hat y=h*x$ has the smallest mean square error (MSE) $E[(y-\hat y)^2]$.
: Spektrum silang $S_{yx}$ ¦ Cross-spectrum $S_{yx}$ :: Transformasi Fourier dari [korelasi silang](#/signals/lessons/in-lewat) $R_{yx}[m]=E[y[n+m]x[n]]$. ¦ The Fourier transform of the [cross-correlation](#/signals/lessons/in-lewat) $R_{yx}[m]=E[y[n+m]x[n]]$.
# Boleh melihat masa depan ¦ Allowed to see the future
. Kalau rekamannya sudah lengkap, tebakan untuk saat $n$ boleh memakai sampel sesudah $n$. Filternya boleh **nonkausal**. Inilah kasus yang paling mudah. ¦ If the recording is complete, the guess for time $n$ may use samples after $n$. The filter may be **noncausal**. This is the easiest case.
{! Untuk $x,y$ yang bersama-sama WSS, filter LTI terbaik adalah $H=\frac{S_{yx}}{S_x}$, dengan MSE $\frac1{2\pi}\int\left(S_y-\frac{|S_{yx}|^2}{S_x}\right)d\omega$. Untuk $x=y+v$ dengan derau $v$ yang bebas dari $y$, itu menjadi $H=\frac{S_y}{S_y+S_v}$ dengan MSE $\frac1{2\pi}\int\frac{S_yS_v}{S_y+S_v}\,d\omega$. ¦ For jointly WSS $x,y$ the best LTI filter is $H=\frac{S_{yx}}{S_x}$, with MSE $\frac1{2\pi}\int\left(S_y-\frac{|S_{yx}|^2}{S_x}\right)d\omega$. For $x=y+v$ with noise $v$ independent of $y$, this becomes $H=\frac{S_y}{S_y+S_v}$ with MSE $\frac1{2\pi}\int\frac{S_yS_v}{S_y+S_v}\,d\omega$.
. **Asumsi:** rata-ratanya nol, semua spektrumnya diketahui, $S_x>0$, dan filternya boleh memakai $x[n+1],x[n+2],\dots$ seperti untuk rekaman atau foto. ¦ **Assumptions:** the means are zero, all spectra are known, $S_x>0$, and the filter may use $x[n+1],x[n+2],\dots$ as for recordings or photos.
. **Langkah 1: syarat tegak lurus.** Galat harus tegak lurus ke setiap $x[n-m]$. Itu berarti $R_{yx}[m]=\sum_kh[k]R_x[m-k]$ untuk **semua** $m$. Ruas kanannya sebuah konvolusi, jadi $S_{yx}=HS_x$. ¦ **Step 1: the orthogonality condition.** The error must be orthogonal to every $x[n-m]$. That means $R_{yx}[m]=\sum_kh[k]R_x[m-k]$ for **all** $m$. The right side is a convolution, so $S_{yx}=HS_x$.
. **Langkah 2: galatnya.** Karena galat tegak lurus ke $\hat y$, MSE-nya $E[(y-\hat y)y]=\frac1{2\pi}\int(S_y-H\overline{S_{yx}})d\omega$. ¦ **Step 2: the error.** Because the error is orthogonal to $\hat y$, the MSE is $E[(y-\hat y)y]=\frac1{2\pi}\int(S_y-H\overline{S_{yx}})d\omega$.
. **Langkah 3: derau yang bebas.** Suku silang $y$ dan $v$ nol, jadi $S_{yx}=S_y$ dan $S_x=S_y+S_v$. Masukkan ke kedua rumus itu. $\blacksquare$ ¦ **Step 3: independent noise.** The cross terms of $y$ and $v$ are zero, so $S_{yx}=S_y$ and $S_x=S_y+S_v$. Insert them into the two formulas. $\blacksquare$
. **Artinya.** Setiap frekuensi dikerjakan sendiri-sendiri, dengan tebakan skalar $\frac{\sigma_Y^2}{\sigma_Y^2+\sigma_W^2}$ yang sudah kita kenal. Frekuensi yang jernih diteruskan, dan frekuensi yang tenggelam dalam derau dibuang. ¦ **What it means.** Every frequency is handled by itself, with the scalar guess $\frac{\sigma_Y^2}{\sigma_Y^2+\sigma_W^2}$ that we already know. Clear frequencies are passed, and frequencies drowned in noise are removed.
. **Batas berlakunya:** tepi benda dalam foto dan awal sebuah nada bukan bagian dari proses WSS. Di sana filter ini mengaburkan, dan cara yang menyesuaikan diri bekerja lebih baik. ¦ **Where it stops:** the edges of objects in a photo and the onset of a note are not part of a WSS process. There this filter blurs, and methods that adapt work better.
}
{= Diberikan $R_y[m]=0.8^{|m|}$ dan $v$ derau putih bervariansi 1. Cari $h$ dan MSE-nya, lalu bandingkan dengan tebakan dari $x[n]$ saja. ¦ Given are $R_y[m]=0.8^{|m|}$ and white noise $v$ of variance 1. Find $h$ and its MSE, and compare with a guess from $x[n]$ alone.
. **Filternya.** Dari [bab sebelumnya](#/signals/lessons/in-psd) $S_y=\frac{0.36}{1.64-1.6\cos\omega}$, jadi $H=\frac{S_y}{S_y+1}=\frac{0.36}{2-1.6\cos\omega}$. Itu bentuk $\frac{c}{1+b^2-2b\cos\omega}$ dengan $b=\frac12$, yang punya respons impuls $h[m]=0.3\cdot0.5^{|m|}$. ¦ **The filter.** From the [previous chapter](#/signals/lessons/in-psd) $S_y=\frac{0.36}{1.64-1.6\cos\omega}$, so $H=\frac{S_y}{S_y+1}=\frac{0.36}{2-1.6\cos\omega}$. That is the form $\frac{c}{1+b^2-2b\cos\omega}$ with $b=\frac12$, which has the impulse response $h[m]=0.3\cdot0.5^{|m|}$.
. **MSE-nya** $\frac1{2\pi}\int HS_v\,d\omega=h[0]=0.3$. Dengan satu sampel saja MSE-nya $\frac{1\cdot1}{1+1}=0.5$. ¦ **The MSE** is $\frac1{2\pi}\int HS_v\,d\omega=h[0]=0.3$. With one sample alone it is $\frac{1\cdot1}{1+1}=0.5$.
}
# Hanya masa lalu ¦ Only the past
. Sebuah alat bantu dengar tidak bisa menunggu masa depan. Filternya harus **kausal**: $h[m]=0$ untuk $m<0$. Syarat tegak lurusnya kini hanya berlaku untuk $m\ge0$, jadi kita tidak bisa langsung memakai transformasi Fourier. Jalan keluarnya adalah [memutihkan](#/signals/lessons/in-psd) $x$ terlebih dahulu. ¦ A hearing aid cannot wait for the future. Its filter must be **causal**: $h[m]=0$ for $m<0$. The orthogonality condition now holds only for $m\ge0$, so we cannot use the Fourier transform directly. The way out is to [whiten](#/signals/lessons/in-psd) $x$ first.
{! Tulis $S_x=\sigma^2M(z)M(z^{-1})$ dengan $M$ fase minimum dan $M(\infty)=1$. Filter **kausal** terbaik adalah $H=\frac1{\sigma^2M(z)}\left[\frac{S_{yx}(z)}{M(z^{-1})}\right]_+$, dengan $[\ ]_+$ mengambil suku-suku dengan $m\ge0$ saja. ¦ Write $S_x=\sigma^2M(z)M(z^{-1})$ with $M$ minimum phase and $M(\infty)=1$. The best **causal** filter is $H=\frac1{\sigma^2M(z)}\left[\frac{S_{yx}(z)}{M(z^{-1})}\right]_+$, where $[\ ]_+$ keeps only the terms with $m\ge0$.
. **Asumsi:** $S_x$ rasional dan positif, seperti di [bab spektrum](#/signals/lessons/in-psd). ¦ **Assumption:** $S_x$ is rational and positive, as in the [chapter on spectra](#/signals/lessons/in-psd).
. **Langkah 1: putihkan.** $w=\frac1Mx$ adalah derau putih bervariansi $\sigma^2$. Karena $M$ dan $\frac1M$ keduanya kausal, masa lalu $w$ memuat keterangan yang sama dengan masa lalu $x$. ¦ **Step 1: whiten.** $w=\frac1Mx$ is white noise of variance $\sigma^2$. Because $M$ and $\frac1M$ are both causal, the past of $w$ holds the same information as the past of $x$.
. **Langkah 2: tebak dari $w$.** Sampel-sampel $w$ saling tegak lurus, jadi masing-masing menyumbang sendiri. Koefisien terbaiknya $g[m]=\frac{R_{yw}[m]}{\sigma^2}$, sampel lain mana pun yang ikut dipakai. Kalau hanya masa lalu yang boleh, kita **cukup membuang** suku $m<0$. ¦ **Step 2: guess from $w$.** The samples of $w$ are orthogonal to one another, so each contributes by itself. Its best coefficient is $g[m]=\frac{R_{yw}[m]}{\sigma^2}$, whichever other samples are used. If only the past is allowed, we **simply drop** the terms $m<0$.
. **Langkah 3: gabungkan.** $S_{yw}=\frac{S_{yx}}{M(z^{-1})}$, dan pemutih yang diikuti $G$ memberi $H=\frac GM$. $\blacksquare$ ¦ **Step 3: combine.** $S_{yw}=\frac{S_{yx}}{M(z^{-1})}$, and the whitener followed by $G$ gives $H=\frac GM$. $\blacksquare$
. **Batas berlakunya:** membuang suku $m<0$ langsung dari $h$ yang nonkausal, tanpa memutihkan, **tidak** memberi filter kausal yang terbaik. ¦ **Where it stops:** dropping the terms $m<0$ directly from the noncausal $h$, without whitening, does **not** give the best causal filter.
}
{= Cari versi kausal untuk contoh yang tadi. ¦ Find the causal version for the previous example.
. **Faktorkan.** $S_x=\frac{2-1.6\cos\omega}{1.64-1.6\cos\omega}$. Pembilangnya $1.6\left(1-\frac12z^{-1}\right)\left(1-\frac12z\right)$, jadi $\sigma^2=1.6$ dan $M=\frac{1-0.5z^{-1}}{1-0.8z^{-1}}$. ¦ **Factor.** $S_x=\frac{2-1.6\cos\omega}{1.64-1.6\cos\omega}$. The numerator is $1.6\left(1-\frac12z^{-1}\right)\left(1-\frac12z\right)$, so $\sigma^2=1.6$ and $M=\frac{1-0.5z^{-1}}{1-0.8z^{-1}}$.
. **Ambil bagian kausalnya.** $\frac{S_y}{M(z^{-1})}=\frac{0.36}{(1-0.8z^{-1})(1-0.5z)}$, dan bagian kausalnya $\frac{0.36}{1-0.4}\cdot\frac1{1-0.8z^{-1}}$. Setelah dibagi $\sigma^2M$ didapat ¦ **Take the causal part.** $\frac{S_y}{M(z^{-1})}=\frac{0.36}{(1-0.8z^{-1})(1-0.5z)}$, whose causal part is $\frac{0.36}{1-0.4}\cdot\frac1{1-0.8z^{-1}}$. Dividing by $\sigma^2M$ gives
= H=\frac{0.375}{1-0.5z^{-1}},\qquad\hat y[n]=0.5\,\hat y[n-1]+0.375\,x[n]
. **MSE-nya** $1-\sum_{m\ge0}h[m]\,0.8^m=1-\frac{0.375}{1-0.4}=0.375$. ¦ **The MSE** is $1-\sum_{m\ge0}h[m]\,0.8^m=1-\frac{0.375}{1-0.4}=0.375$.
. **Artinya.** MSE-nya 0.5 kalau kita hanya memakai sampel sekarang, 0.375 dengan masa lalu, dan 0.3 dengan seluruh rekaman. ¦ **What it means.** The MSE is 0.5 if we use only the present sample, 0.375 with the past, and 0.3 with the whole recording.
}
& in-pisah Spektrum sinyal, spektrum derau, dan filter Wienernya. Penggeser: daya derau. ¦ The spectrum of the signal, that of the noise, and their Wiener filter. Slider: the noise power.
# Ringkasan ¦ Summary
| Keadaan ¦ Situation | Filter terbaik ¦ Best filter |
| Umum, nonkausal ¦ General, noncausal | $H=\frac{S_{yx}}{S_x}$ |
| Derau bebas, nonkausal ¦ Independent noise, noncausal | $H=\frac{S_y}{S_y+S_v}$ |
| Kausal ¦ Causal | $H=\frac1{\sigma^2M(z)}\left[\frac{S_{yx}(z)}{M(z^{-1})}\right]_+$ |
| MSE untuk derau bebas ¦ MSE for independent noise | $\frac1{2\pi}\int\frac{S_yS_v}{S_y+S_v}\,d\omega$ |
# Tantangan ¦ Challenges
{ **Foto yang buram.** Diberikan $x=g*y+v$, dengan $y$ foto aslinya, $g$ kaburan yang diketahui, dan $v$ derau yang bebas. Buktikan $H=\frac{\overline GS_y}{|G|^2S_y+S_v}$. Apa yang terjadi di frekuensi tempat $G\approx0$, dan mengapa filter $\frac1G$ gagal? ¦ **A blurred photo.** Given is $x=g*y+v$, with $y$ the original photo, $g$ a known blur, and $v$ independent noise. Prove $H=\frac{\overline GS_y}{|G|^2S_y+S_v}$. What happens at frequencies where $G\approx0$, and why does the filter $\frac1G$ fail?
. **Bukti.** $S_{yx}=\overline GS_y$ dan $S_x=|G|^2S_y+S_v$. Bagi yang pertama dengan yang kedua. ¦ **Proof.** $S_{yx}=\overline GS_y$ and $S_x=|G|^2S_y+S_v$. Divide the first by the second.
. **Artinya.** Kalau $|G|^2S_y\gg S_v$, maka $H\approx\frac1G$, jadi kaburannya dibalik. Kalau $G\approx0$, maka $H\approx0$, jadi keterangan yang sudah hilang tidak dikarang. Di sana $\frac1G$ mengalikan derau dengan bilangan yang sangat besar. $\blacksquare$ ¦ **What it means.** Where $|G|^2S_y\gg S_v$, we have $H\approx\frac1G$, so the blur is undone. Where $G\approx0$, we have $H\approx0$, so information that is lost is not made up. There $\frac1G$ multiplies the noise by a very large number. $\blacksquare$
}
{ **Bentuk rekursif.** Sinyal orde satu $R_y[m]=a^{|m|}$ terukur dalam derau putih bervariansi $r$. Tunjukkan bahwa filter kausal terbaiknya selalu $\hat y[n]=a\hat y[n-1]+K\left(x[n]-a\hat y[n-1]\right)$ untuk suatu $K$. ¦ **The recursive form.** A first-order signal $R_y[m]=a^{|m|}$ is measured in white noise of variance $r$. Show that the best causal filter always reads $\hat y[n]=a\hat y[n-1]+K\left(x[n]-a\hat y[n-1]\right)$ for some $K$.
. **Langkah 1.** Seperti di contoh, pembilang $S_x$ adalah $\sigma^2(1-bz^{-1})(1-bz)$, dan $H=\frac{K}{1-bz^{-1}}$ dengan $K=\frac q{\sigma^2(1-ab)}$ dan $q=1-a^2$. Kita tinggal memeriksa bahwa $b=a(1-K)$. ¦ **Step 1.** As in the example, the numerator of $S_x$ is $\sigma^2(1-bz^{-1})(1-bz)$, and $H=\frac{K}{1-bz^{-1}}$ with $K=\frac q{\sigma^2(1-ab)}$ and $q=1-a^2$. It remains to check that $b=a(1-K)$.
. **Langkah 2.** $\sigma^2(1-bz^{-1})(1-bz)=q+r(1-az^{-1})(1-az)$ untuk semua $z$. Ambil $z=a$: $\sigma^2(1-\frac ba)(1-ab)=q$. Jadi $K=1-\frac ba$. $\blacksquare$ ¦ **Step 2.** $\sigma^2(1-bz^{-1})(1-bz)=q+r(1-az^{-1})(1-az)$ for all $z$. Take $z=a$: $\sigma^2(1-\frac ba)(1-ab)=q$. So $K=1-\frac ba$. $\blacksquare$
. **Artinya.** Filternya meramal dengan $a\hat y[n-1]$, lalu memperbaiki ramalan itu dengan pengukuran. Itulah gagasan [filter Kalman](#/signals/lessons/in-kalman). ¦ **What it means.** The filter predicts with $a\hat y[n-1]$ and then corrects that prediction with the measurement. That is the idea of the [Kalman filter](#/signals/lessons/in-kalman).
}
{ **Daya yang hilang.** Buktikan bahwa keluaran filter Wiener selalu punya daya yang lebih kecil dari sinyalnya: $\operatorname{var}(\hat y)=\operatorname{var}(y)-\text{MSE}$. Apa akibatnya untuk foto yang dibersihkan dengan cara ini? ¦ **The power that is lost.** Prove that the output of a Wiener filter always has less power than the signal: $\operatorname{var}(\hat y)=\operatorname{var}(y)-\text{MSE}$. What does this do to a photo cleaned in this way?
. **Bukti.** $y=\hat y+e$ dengan $e\perp\hat y$, jadi variansinya dijumlahkan, $\operatorname{var}(y)=\operatorname{var}(\hat y)+\text{MSE}$. ¦ **Proof.** $y=\hat y+e$ with $e\perp\hat y$, so the variances add up, $\operatorname{var}(y)=\operatorname{var}(\hat y)+\text{MSE}$.
. **Akibatnya.** Detail yang tidak pasti diganti rata-ratanya, sehingga fotonya terlihat seperti plastik. Kamera yang ingin terlihat tajam sengaja memilih tebakan dengan MSE yang **lebih buruk**. $\blacksquare$ ¦ **The consequence.** Uncertain detail is replaced by its average, so the photo looks like plastic. A camera that wants to look sharp deliberately picks a guess with a **worse** MSE. $\blacksquare$
}
? Di suatu frekuensi $S_y=3$ dan $S_v=1$, dan deraunya bebas. Berapa $H$ di sana? ¦ At some frequency $S_y=3$ and $S_v=1$, and the noise is independent. What is $H$ there?
+ 0.75
- 3
- 0.25
- 1
^ $\frac3{3+1}$.
? Sinyal dan deraunya sama-sama putih, masing-masing bervariansi 1. Apa filter terbaiknya? ¦ The signal and the noise are both white, each of variance 1. What is the best filter?
+ $\hat y=0.5x[n]$
- Rata-rata 10 sampel ¦ An average of 10 samples
- $\hat y=x[n]$
- Sebuah filter lolos rendah ¦ A low-pass filter
^ Sampel tetangganya tidak membawa keterangan apa pun tentang $y[n]$. ¦ The neighbouring samples carry no information about $y[n]$.
? Urutan MSE mana yang benar? ¦ Which order of the MSEs is right?
+ Nonkausal ≤ kausal ≤ satu sampel ¦ Noncausal ≤ causal ≤ one sample
- Kausal ≤ nonkausal ≤ satu sampel ¦ Causal ≤ noncausal ≤ one sample
- Satu sampel ≤ kausal ≤ nonkausal ¦ One sample ≤ causal ≤ noncausal
- Ketiganya selalu sama ¦ All three are always equal
^ Data tambahan tidak pernah memperburuk tebakan yang terbaik. ¦ Extra data never makes the best guess worse.
? Spektrum sinyal dan spektrum derau tidak bertumpuk sama sekali. Berapa MSE nonkausalnya? ¦ The spectra of the signal and the noise do not overlap at all. What is the noncausal MSE?
+ 0
- $\frac12\sigma_y^2$
- $\sigma_v^2$
- $\sigma_y^2$
^ $S_yS_v=0$ di semua frekuensi. ¦ $S_yS_v=0$ at all frequencies.
? Fase apa yang dimiliki filter Wiener nonkausal untuk derau yang bebas? ¦ Which phase does the noncausal Wiener filter for independent noise have?
+ Fase nol ¦ Zero phase
- Fase linear ¦ Linear phase
- Fase minimum ¦ Minimum phase
- Fase acak ¦ Random phase
^ $H=\frac{S_y}{S_y+S_v}$ real dan tidak negatif. ¦ $H=\frac{S_y}{S_y+S_v}$ is real and not negative.
? Mengapa $x$ diputihkan dulu dalam penurunan filter kausal? ¦ Why is $x$ whitened first in the derivation of the causal filter?
+ Supaya koefisien setiap sampel tidak bergantung pada sampel yang lain ¦ So that the coefficient of each sample does not depend on the others
- Supaya deraunya hilang ¦ So that the noise disappears
- Supaya sinyalnya menjadi kausal ¦ So that the signal becomes causal
- Supaya hitungannya lebih cepat ¦ So that the computation is faster
^ Sesudah itu suku-suku masa depan boleh dibuang begitu saja. ¦ After that the terms of the future may simply be dropped.
`),

lesson('in-kalman', 'in-saring', 'Filter Kalman ¦ The Kalman filter', 'Bab ini menjelaskan filter yang meramal keadaan sebuah sistem, mengukurnya, lalu memperbaiki ramalannya dengan bobot yang terbaik. ¦ This chapter explains the filter that predicts the state of a system, measures it, and then corrects the prediction with the best weight.', String.raw`
. Ponselmu tahu posisimu dari GPS, yang meleset beberapa meter, dan dari pengetahuan bahwa orang tidak berpindah 50 m dalam satu detik. Bagaimana keduanya digabungkan dengan cara yang terbaik, setiap detik, tanpa menyimpan semua data lama? ¦ Your phone knows your position from GPS, which is a few metres off, and from the knowledge that people do not move 50 m in one second. How can the two be combined in the best way, every second, without storing all old data?
. [Filter Wiener](#/signals/lessons/in-wiener) membutuhkan proses yang stasioner, padahal roket yang baru lepas landas tidak stasioner. Rudolf Kalman menulis ulang masalah ini pada tahun 1960 dalam [ruang keadaan](#/signals/lessons/in-mode): ¦ The [Wiener filter](#/signals/lessons/in-wiener) needs a stationary process, but a rocket that has just taken off is not stationary. In 1960 Rudolf Kalman rewrote the problem in [state space](#/signals/lessons/in-mode):
= \mathbf x[n+1]=A\mathbf x[n]+\mathbf w[n],\qquad\mathbf y[n]=C\mathbf x[n]+\mathbf v[n]
. $\mathbf x$ adalah vektor keadaan yang ingin kita ketahui, misalnya posisi dan kecepatan. Matriks $A$ menggerakkan keadaan itu satu langkah. Matriks $C$ mengatakan apa yang terukur, dan $\mathbf y$ adalah hasil pengukurannya. ¦ $\mathbf x$ is the state vector that we want to know, for example position and speed. The matrix $A$ moves that state by one step. The matrix $C$ says what is measured, and $\mathbf y$ is the result of the measurement.
: Derau proses $\mathbf w$ ¦ Process noise $\mathbf w$ :: Gangguan acak pada gerak sistemnya, dengan matriks kovariansi $Q$. Ia mewakili hal-hal di dunia yang tidak kita ketahui. ¦ Random disturbances of the motion of the system, with covariance matrix $Q$. It stands for the things in the world that we do not know.
: Derau pengukuran $\mathbf v$ ¦ Measurement noise $\mathbf v$ :: Galat alat ukurnya, dengan matriks kovariansi $R$. ¦ The errors of the instrument, with covariance matrix $R$.
# Ramal, ukur, perbaiki ¦ Predict, measure, correct
. Filternya mengulang dua langkah. Ia meramal keadaan berikutnya dengan model. Lalu ia membandingkan pengukuran baru dengan ramalannya. Selisihnya disebut **inovasi**, seperti di bab [persamaan normal](#/signals/lessons/in-normal). ¦ The filter repeats two steps. It predicts the next state with the model. Then it compares the new measurement with that prediction. The difference is called the **innovation**, as in the chapter on the [normal equations](#/signals/lessons/in-normal).
{! Misalkan $\hat{\mathbf x}^-$ tebakan linear terbaik untuk $\mathbf x[n]$ dari $\mathbf y[0..n-1]$, dengan kovariansi galat $P^-$. Setelah $\mathbf y[n]$ datang, tebakan linear terbaiknya $\hat{\mathbf x}=\hat{\mathbf x}^-+K\left(\mathbf y-C\hat{\mathbf x}^-\right)$ dengan $K=P^-C^T\left(CP^-C^T+R\right)^{-1}$, dan kovariansi galatnya $P=(I-KC)P^-$. Ramalan berikutnya $\hat{\mathbf x}^-\leftarrow A\hat{\mathbf x}$ dengan $P^-\leftarrow APA^T+Q$. ¦ Let $\hat{\mathbf x}^-$ be the best linear guess of $\mathbf x[n]$ from $\mathbf y[0..n-1]$, with error covariance $P^-$. Once $\mathbf y[n]$ arrives, the best linear guess is $\hat{\mathbf x}=\hat{\mathbf x}^-+K\left(\mathbf y-C\hat{\mathbf x}^-\right)$ with $K=P^-C^T\left(CP^-C^T+R\right)^{-1}$, and its error covariance is $P=(I-KC)P^-$. The next prediction is $\hat{\mathbf x}^-\leftarrow A\hat{\mathbf x}$ with $P^-\leftarrow APA^T+Q$.
. **Asumsi:** $\mathbf w$ dan $\mathbf v$ putih, saling bebas, dan bebas dari keadaan awal. $A,C,Q,R$ diketahui, dan boleh berubah di setiap langkah. ¦ **Assumptions:** $\mathbf w$ and $\mathbf v$ are white, independent of each other and of the initial state. $A,C,Q,R$ are known, and they may change at every step.
. **Langkah 1: inovasinya.** $\mathbf i=\mathbf y-C\hat{\mathbf x}^-=C\mathbf e^-+\mathbf v$, dengan $\mathbf e^-=\mathbf x-\hat{\mathbf x}^-$ galat ramalan. Kovariansinya $CP^-C^T+R$. Karena $\hat{\mathbf x}^-\perp\mathbf e^-$, berlaku $E[\mathbf x\,\mathbf i^T]=P^-C^T$. ¦ **Step 1: the innovation.** $\mathbf i=\mathbf y-C\hat{\mathbf x}^-=C\mathbf e^-+\mathbf v$, with $\mathbf e^-=\mathbf x-\hat{\mathbf x}^-$ the prediction error. Its covariance is $CP^-C^T+R$. Because $\hat{\mathbf x}^-\perp\mathbf e^-$, we have $E[\mathbf x\,\mathbf i^T]=P^-C^T$.
. **Langkah 2: perbaikannya.** Menurut [aturan inovasi](#/signals/lessons/in-normal) tebakan lama ditambah $E[\mathbf x\mathbf i^T]E[\mathbf i\mathbf i^T]^{-1}\mathbf i=K\mathbf i$. Kovariansi galatnya turun sebesar $K\,E[\mathbf i\mathbf i^T]K^T=KCP^-$. ¦ **Step 2: the correction.** By the [innovation rule](#/signals/lessons/in-normal) we add $E[\mathbf x\mathbf i^T]E[\mathbf i\mathbf i^T]^{-1}\mathbf i=K\mathbf i$ to the old guess. The error covariance drops by $K\,E[\mathbf i\mathbf i^T]K^T=KCP^-$.
. **Langkah 3: ramalannya.** $\mathbf w[n]$ bebas dari semua yang sudah terukur, jadi tebakan terbaiknya nol. Galat barunya $A(\mathbf x-\hat{\mathbf x})+\mathbf w$, dan kovariansinya $APA^T+Q$. $\blacksquare$ ¦ **Step 3: the prediction.** $\mathbf w[n]$ is independent of everything measured so far, so its best guess is zero. The new error is $A(\mathbf x-\hat{\mathbf x})+\mathbf w$, and its covariance is $APA^T+Q$. $\blacksquare$
. **Artinya.** Penguatan $K$ menimbang ramalan terhadap pengukuran. Kalau alat ukurnya buruk ($R$ besar), $K$ kecil. Bentuknya sama dengan [pengamat Luenberger](#/signals/lessons/ko-pengamat), tetapi di sini $K$ dihitung, bukan dipilih. ¦ **What it means.** The gain $K$ weighs the prediction against the measurement. If the instrument is poor ($R$ large), $K$ is small. The form is that of the [Luenberger observer](#/signals/lessons/ko-pengamat), but here $K$ is computed, not chosen.
. **Batas berlakunya:** $P$ dihitung dari modelnya, dan tidak pernah melihat data. Kalau modelnya salah, filter ini salah dengan penuh percaya diri. Karena itu periksalah inovasinya. Kalau inovasinya tidak putih, modelnya keliru. ¦ **Where it stops:** $P$ is computed from the model and never looks at the data. If the model is wrong, the filter is confidently wrong. So check the innovations. If they are not white, the model is at fault.
}
{= Kembali ke contoh [filter Wiener](#/signals/lessons/in-wiener): satu keadaan dengan $A=a=0.8$, $C=1$, $Q=q=0.36$ dan $R=r=1$. Cari $K$ setelah filternya lama berjalan. ¦ Back to the example of the [Wiener filter](#/signals/lessons/in-wiener): one state with $A=a=0.8$, $C=1$, $Q=q=0.36$ and $R=r=1$. Find $K$ after the filter has run for a long time.
. **Keadaan tunak.** $P^-$ tidak berubah lagi, jadi $P^-=a^2\frac{P^-r}{P^-+r}+q$. Setelah dikalikan silang: $(P^-)^2+P^-(1-0.64-0.36)-0.36=0$, jadi $P^-=0.6$. ¦ **The steady state.** $P^-$ no longer changes, so $P^-=a^2\frac{P^-r}{P^-+r}+q$. Multiplied out: $(P^-)^2+P^-(1-0.64-0.36)-0.36=0$, so $P^-=0.6$.
. **Penguatannya.** $K=\frac{0.6}{1.6}=0.375$ dan $P=0.375$. Filternya $\hat y[n]=0.8(1-0.375)\hat y[n-1]+0.375x[n]$, sama persis dengan filter Wiener kausal ✓. ¦ **The gain.** $K=\frac{0.6}{1.6}=0.375$ and $P=0.375$. The filter is $\hat y[n]=0.8(1-0.375)\hat y[n-1]+0.375x[n]$, exactly the causal Wiener filter ✓.
}
# Lupa titik mulanya ¦ Forgetting the start
. Saat mulai kita harus memberi $P^-$ sebuah nilai, padahal sering kita tidak tahu apa-apa. Berpengaruhkah tebakan awal itu untuk selamanya? ¦ At the start we must give $P^-$ some value, although we often know nothing. Does that first guess matter forever?
{! Untuk satu keadaan dengan $q>0$ dan $r>0$, variansi ramalan $P^-$ menuju satu nilai yang sama, dari mana pun ia mulai. ¦ For a single state with $q>0$ and $r>0$, the prediction variance $P^-$ tends to one and the same value, wherever it starts.
. **Asumsi:** $C=1$, dan $a$ boleh berapa saja, bahkan $|a|>1$. ¦ **Assumptions:** $C=1$, and $a$ may be anything, even $|a|>1$.
. **Langkah 1: satu titik tetap.** Satu putaran mengubah $P$ menjadi $f(P)=\frac{a^2rP}{P+r}+q$. Fungsi ini naik dan cekung, dengan $f(0)=q>0$, dan dibatasi $a^2r+q$. Jadi $\frac{f(P)}P$ turun tegas dari $\infty$ ke 0, dan $f(P)=P$ terjadi tepat sekali, di $P^*$. ¦ **Step 1: one fixed point.** One round turns $P$ into $f(P)=\frac{a^2rP}{P+r}+q$. This function is increasing and concave, with $f(0)=q>0$, and it is bounded by $a^2r+q$. So $\frac{f(P)}P$ falls strictly from $\infty$ to 0, and $f(P)=P$ happens exactly once, at $P^*$.
. **Langkah 2: menuju ke sana.** Kalau $P<P^*$, maka $P<f(P)<f(P^*)=P^*$, jadi barisannya naik dan terbatas. Kalau $P>P^*$, barisannya turun. Limitnya harus sebuah titik tetap, jadi $P^*$. $\blacksquare$ ¦ **Step 2: moving there.** If $P<P^*$, then $P<f(P)<f(P^*)=P^*$, so the sequence rises and is bounded. If $P>P^*$, the sequence falls. The limit must be a fixed point, so it is $P^*$. $\blacksquare$
. **Artinya.** Tebakan awal yang buruk akan terlupakan. Sistem yang tidak stabil pun bisa diikuti, selama ia terukur. Persamaan ini kembar dengan [persamaan Riccati dari LQR](#/signals/lessons/ko-lqr), dengan $A\leftrightarrow A^T$ dan $B\leftrightarrow C^T$. ¦ **What it means.** A bad first guess is forgotten. Even an unstable system can be tracked, as long as it is measured. The equation is the twin of the [Riccati equation of LQR](#/signals/lessons/ko-lqr), with $A\leftrightarrow A^T$ and $B\leftrightarrow C^T$.
. **Batas berlakunya:** kalau $q=0$ dan $|a|\le1$, maka $K\to0$, dan filternya berhenti belajar. Untuk sesuatu yang mungkin berubah, jangan menulis $q=0$. ¦ **Where it stops:** if $q=0$ and $|a|\le1$, then $K\to0$, and the filter stops learning. For anything that might change, do not write $q=0$.
}
. Program berikut mengikuti sebuah benda yang didorong secara acak. Keadaannya posisi dan kecepatan, tetapi yang terukur hanya posisinya: ¦ The following program tracks an object under random pushes. Its state is position and speed, but only the position is measured:
$ kalman.py
> kalman
{= Dari mana tebakan kecepatan di cetakan itu, dan mengapa selisih dua titik begitu buruk? ¦ Where does the guess of the speed in that printout come from, and why is the difference of two points so poor?
. **Selisih dua titik.** Jarak antarpengukuran 0.1 detik dan deraunya bersimpangan baku 1. Selisih dua pengukuran dibagi waktunya punya galat $\frac{\sqrt2\cdot1}{0.1}=14.1$, cocok dengan 14.3 di cetakan. ¦ **The difference of two points.** The measurements are 0.1 seconds apart and their noise has standard deviation 1. The difference of two measurements divided by the time has the error $\frac{\sqrt2\cdot1}{0.1}=14.1$, matching the 14.3 of the printout.
. **Filter Kalman** 24 kali lebih baik, karena modelnya tahu bahwa posisi tidak bisa melompat tiba-tiba. Setiap galat posisi karena itu juga memberi tahu sesuatu tentang kecepatannya. ¦ **The Kalman filter** is 24 times better, because its model knows that the position cannot jump suddenly. Every position error therefore also says something about the speed.
. **Galat posisinya.** Yang diharapkan 0.426, dan yang terukur 0.422 ✓. Di awal $K_1\approx1$, karena tebakan awalnya tidak dipercaya. Sesudah itu $K_1$ mengecil sendiri. ¦ **The position error.** Expected is 0.426, and measured is 0.422 ✓. At the start $K_1\approx1$, because the first guess is not trusted. After that $K_1$ shrinks by itself.
}
& in-ikut Benda yang bergerak acak, pengukurannya, dan tebakan Kalman. Penggeser: simpangan derau pengukuran. ¦ A randomly moving object, its measurements and the Kalman guess. Slider: the standard deviation of the measurement noise.
# Ringkasan ¦ Summary
| Lambang atau langkah ¦ Symbol or step | Arti atau rumus ¦ Meaning or formula |
| $\hat{\mathbf x}^-,\ P^-$ | Ramalan sebelum pengukuran, dan kovariansi galatnya ¦ The prediction before the measurement, and its error covariance |
| $K$ | $P^-C^T(CP^-C^T+R)^{-1}$ |
| Perbaiki ¦ Correct | $\hat{\mathbf x}=\hat{\mathbf x}^-+K(\mathbf y-C\hat{\mathbf x}^-)$, $P=(I-KC)P^-$ |
| Ramal ¦ Predict | $\hat{\mathbf x}^-\leftarrow A\hat{\mathbf x}$, $P^-\leftarrow APA^T+Q$ |
| Pemeriksaan ¦ Check | Inovasinya harus putih ¦ The innovations must be white |
# Tantangan ¦ Challenges
{ **Rata-rata yang lupa.** Untuk jalan acak ($a=1$) buktikan bahwa penguatan tunaknya $K=\frac{-s+\sqrt{s^2+4s}}2$ dengan $s=\frac qr$. Berapa $K$ untuk $s=0.01$, dan itu setara dengan rata-rata berapa sampel? ¦ **A forgetful average.** For a random walk ($a=1$) prove that the steady gain is $K=\frac{-s+\sqrt{s^2+4s}}2$ with $s=\frac qr$. What is $K$ for $s=0.01$, and how many samples is that average worth?
. **Bukti.** $K=\frac{P^-}{P^-+r}$, dengan $P=Kr$ dan $P^-=Kr+q$. Jadi $K(Kr+q+r)=Kr+q$, atau $K^2+sK-s=0$. Ambil akar yang positif. ¦ **Proof.** $K=\frac{P^-}{P^-+r}$, with $P=Kr$ and $P^-=Kr+q$. So $K(Kr+q+r)=Kr+q$, or $K^2+sK-s=0$. Take the positive root.
. **Angkanya.** $K=0.095$. Bobotnya $K(1-K)^m$, dengan $\sum h^2=\frac K{2-K}=\frac1{20}$, jadi setara dengan 20 sampel. ¦ **The numbers.** $K=0.095$. The weights are $K(1-K)^m$, with $\sum h^2=\frac K{2-K}=\frac1{20}$, so it is worth 20 samples.
. **Artinya.** Rata-rata eksponensial yang dipakai di mana-mana adalah filter Kalman untuk jalan acak. $\blacksquare$ ¦ **What it means.** The exponential average used everywhere is the Kalman filter of a random walk. $\blacksquare$
}
{ **Pengukuran yang hilang.** Sebuah sistem punya $|a|>1$, dan setiap pengukuran sampai dengan peluang $p$. Buktikan bahwa rata-rata $P^-$ tumbuh tanpa batas kalau $a^2(1-p)\ge1$. ¦ **Lost measurements.** A system has $|a|>1$, and every measurement arrives with probability $p$. Prove that the mean of $P^-$ grows without bound if $a^2(1-p)\ge1$.
. **Langkah 1.** Tanpa pengukuran $P^-\to a^2P^-+q$. Dengan pengukuran hasilnya masih $\ge q$. ¦ **Step 1.** Without a measurement $P^-\to a^2P^-+q$. With a measurement the result is still $\ge q$.
. **Langkah 2.** Jadi $E[P^-_{n+1}]\ge(1-p)a^2E[P^-_n]+q$, dan itu tumbuh tanpa batas kalau $(1-p)a^2\ge1$. $\blacksquare$ ¦ **Step 2.** So $E[P^-_{n+1}]\ge(1-p)a^2E[P^-_n]+q$, which grows without bound if $(1-p)a^2\ge1$. $\blacksquare$
. **Artinya.** Untuk $a=1.2$ jaringannya harus menyampaikan lebih dari 31% pengukuran. Itu syarat yang nyata kalau sebuah drone dikendalikan lewat Wi-Fi. ¦ **What it means.** For $a=1.2$ the network must deliver more than 31% of the measurements. That is a real condition when a drone is flown over Wi-Fi.
}
{ **Dua sensor.** Posisi seseorang diukur GPS setiap detik (variansi 9 m², tak bias). Sebuah akselerometer memberi perpindahan setiap detik dengan galat bervariansi 0.04 m². Tulis ini sebagai filter Kalman satu keadaan, dan cari galat tunaknya. Berapa galatnya tanpa akselerometer, kalau orang itu berpindah acak dengan simpangan baku 1.5 m setiap detik? ¦ **Two sensors.** The position of a person is measured by GPS every second (variance 9 m², unbiased). An accelerometer gives the displacement in each second with an error of variance 0.04 m². Write this as a Kalman filter with one state, and find its steady error. What is the error without the accelerometer, if the person moves at random with a standard deviation of 1.5 m each second?
. **Dengan akselerometer.** Pakailah akselerometer di langkah **ramal**: $x\to x+$ perpindahan, dengan $q=0.04$ dan $r=9$. Maka $s=0.00444$, $K=0.0645$ dan $P=Kr=0.58$, jadi galatnya 0.76 m. ¦ **With the accelerometer.** Use the accelerometer in the **prediction**: $x\to x+$ displacement, with $q=0.04$ and $r=9$. Then $s=0.00444$, $K=0.0645$ and $P=Kr=0.58$, so the error is 0.76 m.
. **Tanpanya** $q=2.25$ dan $s=0.25$, jadi $K=0.39$ dan $P=3.51$. Galatnya 1.87 m. ¦ **Without it** $q=2.25$ and $s=0.25$, so $K=0.39$ and $P=3.51$. The error is 1.87 m.
. **Artinya.** Akselerometer sendirian makin lama makin hanyut, dan GPS sendirian berderau. Bersama-sama keduanya saling menutupi kelemahannya. $\blacksquare$ ¦ **What it means.** The accelerometer alone drifts further and further, and GPS alone is noisy. Together each covers the weakness of the other. $\blacksquare$
}
? Apa yang terjadi pada $K$ kalau $R\to\infty$? ¦ What happens to $K$ when $R\to\infty$?
+ Ia menuju 0, jadi pengukurannya diabaikan ¦ It tends to 0, so measurements are ignored
- Ia menuju 1 ¦ It tends to 1
- Ia menuju tak hingga ¦ It tends to infinity
- Ia menuju $Q$ ¦ It tends to $Q$
^ Alat ukurnya tidak berguna, jadi filternya hanya percaya pada model. ¦ The instrument is useless, so the filter trusts only the model.
? $P^-=3$, $r=1$ dan $C=1$. Berapa $P$ setelah pengukuran? ¦ $P^-=3$, $r=1$ and $C=1$. What is $P$ after the measurement?
+ 0.75
- 1
- 3
- 0.25
^ $\frac{3\cdot1}{3+1}$.
? Seperti apa inovasi dari filter yang modelnya benar? ¦ What do the innovations of a filter with the right model look like?
+ Seperti derau putih ¦ Like white noise
- Seperti sinyalnya sendiri ¦ Like the signal itself
- Selalu nol ¦ Always zero
- Seperti jalan acak ¦ Like a random walk
^ Kalau inovasinya masih bisa diramal, filternya seharusnya sudah meramalnya. ¦ If the innovations could still be predicted, the filter should already have predicted them.
? Apakah $P$ bergantung pada data yang terukur? ¦ Does $P$ depend on the measured data?
+ Tidak, ia bisa dihitung sebelumnya ¦ No, it can be computed beforehand
- Ya, lewat inovasinya ¦ Yes, through the innovations
- Ya, lewat $\hat{\mathbf x}$ ¦ Yes, through $\hat{\mathbf x}$
- Hanya di awal ¦ Only at the start
^ Persamaannya hanya memuat $A,C,Q,R$. ¦ Its equations contain only $A,C,Q,R$.
? $q=0$ dan $a=1$, dan di awal kita tidak tahu apa-apa. Berapa $P$ setelah $n$ pengukuran bervariansi $r$? ¦ $q=0$ and $a=1$, and at the start we know nothing. What is $P$ after $n$ measurements of variance $r$?
+ $\frac rn$
- $r$
- $\frac r{n^2}$
- 0
^ Filternya menjadi rata-rata biasa. ¦ The filter becomes a plain average.
? Kecepatannya tidak pernah diukur, tetapi tebakannya baik. Mengapa? ¦ The speed is never measured, yet its guess is good. Why?
+ Modelnya menghubungkan kecepatan dengan posisi ¦ The model ties the speed to the position
- Derau posisinya kecil ¦ The position noise is small
- $K$ besar ¦ $K$ is large
- Itu kebetulan ¦ It is luck
^ Sistemnya teramati: keadaan yang tidak terukur meninggalkan jejak di pengukuran. ¦ The system is observable: the unmeasured state leaves its trace in the measurements.
`),

lesson('in-prediksi', 'in-saring', 'Prediksi linear ¦ Linear prediction', 'Bab ini menjelaskan cara meramal sampel berikutnya dari sampel-sampel sebelumnya, dan bagaimana ramalan itu memampatkan suara di telepon. ¦ This chapter explains how to predict the next sample from the samples before it, and how that prediction compresses speech in a telephone.', String.raw`
. Ucapkan "a" yang panjang. Gelombangnya hampir berulang, jadi sampel berikutnya hampir bisa ditebak dari beberapa sampel sebelumnya. Kalau pengirim dan penerima memakai ramalan yang sama, yang perlu dikirim hanya aturan ramalannya dan sedikit keterangan tentang galatnya. Begitulah telepon genggam pertama memampatkan suara. ¦ Say a long "a". Its waveform almost repeats, so the next sample can almost be guessed from a few samples before it. If sender and receiver use the same prediction, only the rule of the prediction and a little information about its errors need to be sent. That is how the first mobile phones compressed speech.
: Prediktor linear orde $p$ ¦ Linear predictor of order $p$ :: Ramalan $\hat x[n]=\sum_{k=1}^pa_kx[n-k]$ dari $p$ sampel sebelumnya. MSE terkecilnya kita sebut $E_p$. ¦ The prediction $\hat x[n]=\sum_{k=1}^pa_kx[n-k]$ from the $p$ samples before. We call its least MSE $E_p$.
. Menurut [persamaan normal](#/signals/lessons/in-normal) galatnya harus tegak lurus ke $x[n-i]$ untuk $i=1,\dots,p$. Untuk proses WSS dengan autokorelasi $R$ itu memberi ¦ By the [normal equations](#/signals/lessons/in-normal) the error must be orthogonal to $x[n-i]$ for $i=1,\dots,p$. For a WSS process with autocorrelation $R$ this gives
= \sum_{k=1}^pR[i-k]\,a_k=R[i],\qquad i=1,\dots,p
: Matriks Toeplitz ¦ Toeplitz matrix :: Matriks yang nilainya tetap sepanjang setiap diagonal. Matriks $R[i-k]$ di atas adalah contohnya. ¦ A matrix whose values are constant along every diagonal. The matrix $R[i-k]$ above is an example.
# Rekursi Levinson-Durbin ¦ The Levinson-Durbin recursion
. Eliminasi biasa membutuhkan sekitar $\frac{p^3}3$ perkalian. Bentuk Toeplitz memungkinkan cara yang jauh lebih murah: menaikkan ordenya satu demi satu. ¦ Ordinary elimination needs about $\frac{p^3}3$ multiplications. The Toeplitz form allows a far cheaper way: raising the order one by one.
{! Kalau prediktor orde $p$ dan MSE-nya $E_p$ diketahui, orde $p+1$ hanya membutuhkan satu bilangan baru, **koefisien pantulan** $k=\frac1{E_p}\left(R[p+1]-\sum_{i=1}^pa_iR[p+1-i]\right)$. Lalu $a_i\leftarrow a_i-k\,a_{p+1-i}$, $a_{p+1}=k$ dan $E_{p+1}=(1-k^2)E_p$. ¦ Once the predictor of order $p$ and its MSE $E_p$ are known, order $p+1$ needs only one new number, the **reflection coefficient** $k=\frac1{E_p}\left(R[p+1]-\sum_{i=1}^pa_iR[p+1-i]\right)$. Then $a_i\leftarrow a_i-k\,a_{p+1-i}$, $a_{p+1}=k$ and $E_{p+1}=(1-k^2)E_p$.
. **Asumsi:** prosesnya WSS dan real, dan $E_p>0$. ¦ **Assumptions:** the process is WSS and real, and $E_p>0$.
. **Langkah 1: apa yang baru.** Sampel baru yang dipakai adalah $x[n-p-1]$. Menurut [aturan inovasi](#/signals/lessons/in-normal) yang berguna hanya bagian $b$ dari sampel itu yang tidak bisa diramal dari $x[n-1],\dots,x[n-p]$. ¦ **Step 1: what is new.** The new sample in use is $x[n-p-1]$. By the [innovation rule](#/signals/lessons/in-normal) only the part $b$ of that sample matters that cannot be predicted from $x[n-1],\dots,x[n-p]$.
. **Langkah 2: meramal mundur.** Karena $R$ genap, meramal ke belakang memakai korelasi yang sama. Koefisiennya jadi sama, dalam urutan terbalik: $b=x[n-p-1]-\sum_ia_ix[n-p-1+i]$, dan $E[b^2]=E_p$ juga. ¦ **Step 2: predicting backwards.** Because $R$ is even, predicting backwards uses the same correlations. So its coefficients are the same, in reverse order: $b=x[n-p-1]-\sum_ia_ix[n-p-1+i]$, and $E[b^2]=E_p$ as well.
. **Langkah 3: koefisiennya.** $E[x[n]b]=R[p+1]-\sum a_iR[p+1-i]$, dan dibagi $E_p$ itu memberi $k$. Kita tambahkan $kb$ ke tebakan lama, jadi koefisien $x[n-i]$ berubah sebesar $-ka_{p+1-i}$. MSE-nya turun sebesar $\frac{(kE_p)^2}{E_p}=k^2E_p$. $\blacksquare$ ¦ **Step 3: the coefficient.** $E[x[n]b]=R[p+1]-\sum a_iR[p+1-i]$, and divided by $E_p$ this gives $k$. We add $kb$ to the old guess, so the coefficient of $x[n-i]$ changes by $-ka_{p+1-i}$. The MSE drops by $\frac{(kE_p)^2}{E_p}=k^2E_p$. $\blacksquare$
. **Artinya.** Langkah ke-$i$ membutuhkan sekitar $2i$ perkalian, jadi semuanya sekitar $p^2$. ¦ **What it means.** Step $i$ needs about $2i$ multiplications, so the whole takes about $p^2$.
. **Batas berlakunya:** $R$ harus benar-benar sebuah [autokorelasi](#/signals/lessons/in-wss). Kalau $R$ ditaksir dengan cara yang melanggar syaratnya, $|k|$ bisa melebihi 1, dan $E_{p+1}$ menjadi negatif. ¦ **Where it stops:** $R$ must truly be an [autocorrelation](#/signals/lessons/in-wss). If $R$ is estimated in a way that breaks its condition, $|k|$ can exceed 1, and $E_{p+1}$ becomes negative.
}
{= Diberikan $R[0]=1$, $R[1]=0.8$ dan $R[2]=0.5$. Jalankan rekursinya sampai orde 2. ¦ Given are $R[0]=1$, $R[1]=0.8$ and $R[2]=0.5$. Run the recursion up to order 2.
. **Orde 1.** Mulai dari $E_0=R[0]=1$. $k_1=0.8$ dan $E_1=1-0.64=0.36$. ¦ **Order 1.** Start from $E_0=R[0]=1$. $k_1=0.8$ and $E_1=1-0.64=0.36$.
. **Orde 2.** $k_2=\frac{0.5-0.8\cdot0.8}{0.36}=-0.389$. Maka $a_1=0.8+0.389\cdot0.8=1.111$, $a_2=-0.389$ dan $E_2=0.36(1-0.151)=0.306$. Itu sama dengan hasil [persamaan Yule-Walker](#/signals/lessons/in-lewat) ✓. ¦ **Order 2.** $k_2=\frac{0.5-0.8\cdot0.8}{0.36}=-0.389$. Then $a_1=0.8+0.389\cdot0.8=1.111$, $a_2=-0.389$ and $E_2=0.36(1-0.151)=0.306$. That equals the result of the [Yule-Walker equations](#/signals/lessons/in-lewat) ✓.
}
# Selalu stabil ¦ Always stable
. Galat ramalannya $e[n]=x[n]-\hat x[n]$ adalah keluaran filter $A(z)=1-\sum a_kz^{-k}$. Penerima membuat $x$ kembali dengan filter kebalikannya, $\frac1{A(z)}$. Filter itu punya umpan balik, jadi ia bisa tidak stabil. ¦ The prediction error $e[n]=x[n]-\hat x[n]$ is the output of the filter $A(z)=1-\sum a_kz^{-k}$. The receiver rebuilds $x$ with the opposite filter, $\frac1{A(z)}$. That filter has feedback, so it could be unstable.
{! Kalau semua $|k_i|<1$, semua nol dari $A(z)=1-\sum a_kz^{-k}$ ada di dalam lingkaran satuan. Jadi filter $\frac1{A(z)}$ pasti stabil. ¦ If all $|k_i|<1$, every zero of $A(z)=1-\sum a_kz^{-k}$ lies inside the unit circle. So the filter $\frac1{A(z)}$ is certainly stable.
. **Asumsi:** koefisiennya dihitung dengan rekursi di atas. ¦ **Assumption:** the coefficients come from the recursion above.
. **Langkah 1: rekursi untuk $A$.** $A_{p+1}(z)=A_p(z)-k\,z^{-(p+1)}A_p(z^{-1})$. Di lingkaran satuan $A_p(z^{-1})=\overline{A_p(z)}$, jadi besar suku kedua $|k|$ kali besar suku pertama. ¦ **Step 1: the recursion for $A$.** $A_{p+1}(z)=A_p(z)-k\,z^{-(p+1)}A_p(z^{-1})$. On the unit circle $A_p(z^{-1})=\overline{A_p(z)}$, so the size of the second term is $|k|$ times that of the first.
. **Langkah 2: gerakkan $k$ dari 0 ke nilainya.** Selama $|k|<1$, $A_{p+1}$ tidak pernah nol di lingkaran, jadi tidak ada nol yang bisa menyeberang. Untuk $k=0$ semua nolnya di dalam: nol-nol yang lama, dan satu lagi di $z=0$. ¦ **Step 2: move $k$ from 0 to its value.** While $|k|<1$, $A_{p+1}$ is never zero on the circle, so no zero can cross it. For $k=0$ all zeros are inside: the old ones, and one more at $z=0$.
. **Langkah 3.** Ulangi untuk setiap orde (induksi), mulai dari $A_0=1$. $\blacksquare$ ¦ **Step 3.** Repeat this for every order (induction), starting from $A_0=1$. $\blacksquare$
. **Artinya.** Yang dikirim lewat telepon adalah $k_i$, bukan $a_i$. Setelah dibulatkan pun filternya tetap stabil, asalkan $|k_i|<1$. ¦ **What it means.** Telephones send the $k_i$ and not the $a_i$. Even after rounding the filter stays stable, provided that $|k_i|<1$.
. **Batas berlakunya:** filter yang stabil belum tentu terdengar benar. Pembulatan di dekat $|k|=1$ paling banyak menggeser resonansinya, jadi di sana langkahnya dibuat lebih halus. ¦ **Where it stops:** a stable filter does not necessarily sound right. Rounding near $|k|=1$ shifts the resonances most, so the steps are made finer there.
}
. Tenggorokan dan mulut membentuk sebuah tabung dengan beberapa resonansi, yang didorong oleh denyut pita suara. Program berikut membuat huruf "a" tiruan, lalu menemukan kembali resonansinya: ¦ The throat and the mouth form a tube with a few resonances, driven by the pulses of the vocal cords. The following program makes an artificial "a" and then finds its resonances again:
$ lpc.py
> lpc
{= Mengapa galat di cetakan itu anjlok di orde 6, dan berapa banyak bit yang dihemat? ¦ Why does the error in that printout plunge at order 6, and how many bits are saved?
. **Orde 6.** Setiap resonansi adalah sepasang kutub kompleks, jadi tiga resonansi membutuhkan $2\cdot3=6$ koefisien. Yang tersisa hanya denyut pita suaranya, yang tidak bisa diramal dari 6 sampel. ¦ **Order 6.** Every resonance is a pair of complex poles, so three resonances need $2\cdot3=6$ coefficients. What remains are only the pulses of the vocal cords, which cannot be predicted from 6 samples.
. **Penghematannya.** 1920 bit menjadi 48 bit, yaitu 40 kali lebih sedikit. Lajunya menjadi 1600 bit per detik. ¦ **The saving.** 1920 bits become 48 bits, which is 40 times fewer. The rate becomes 1600 bits per second.
. **Artinya.** Yang dikirim bukan gelombang suaranya, melainkan keterangan tentang **mesin** yang membuatnya. ¦ **What it means.** What is sent is not the waveform of the sound, but a description of the **machine** that makes it.
}
& in-vokal Spektrum huruf "a" buatan dan model prediksi linearnya. Penggeser: orde prediktor. ¦ The spectrum of an artificial "a" and its linear prediction model. Slider: the order of the predictor.
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus atau arti ¦ Formula or meaning |
| Prediktor ¦ Predictor | $\hat x[n]=\sum_{k=1}^pa_kx[n-k]$ |
| Koefisien pantulan ¦ Reflection coefficient | $k=\frac1{E_p}\left(R[p+1]-\sum a_iR[p+1-i]\right)$ |
| Koefisien baru ¦ New coefficients | $a_i\leftarrow a_i-ka_{p+1-i}$, $a_{p+1}=k$ |
| MSE ramalan ¦ MSE of the prediction | $E_{p+1}=(1-k^2)E_p$ |
| Syarat stabil ¦ Condition for stability | $\lvert k_i\rvert<1$ untuk semua $i$ ¦ $\lvert k_i\rvert<1$ for all $i$ |
# Tantangan ¦ Challenges
{ **Sebuah sinus.** Prosesnya $x[n]=\cos(\omega_0n+\Theta)$ dengan $\Theta$ bersebaran rata di $[0,2\pi)$. Jalankan rekursinya. Pada orde berapa $E=0$, dan apa prediktornya? ¦ **A sinusoid.** The process is $x[n]=\cos(\omega_0n+\Theta)$ with $\Theta$ uniform on $[0,2\pi)$. Run the recursion. At which order is $E=0$, and what is the predictor?
. **Rekursinya.** $R[m]\propto\cos\omega_0m$. Jadi $k_1=\cos\omega_0$ dan $E_1\propto\sin^2\omega_0$. Lalu $k_2=\frac{\cos2\omega_0-\cos^2\omega_0}{\sin^2\omega_0}=-1$, jadi $E_2=0$. ¦ **The recursion.** $R[m]\propto\cos\omega_0m$. So $k_1=\cos\omega_0$ and $E_1\propto\sin^2\omega_0$. Then $k_2=\frac{\cos2\omega_0-\cos^2\omega_0}{\sin^2\omega_0}=-1$, so $E_2=0$.
. **Prediktornya** $\hat x[n]=2\cos\omega_0\,x[n-1]-x[n-2]$, dan nol-nol $A(z)$ tepat di lingkaran satuan. ¦ **The predictor** is $\hat x[n]=2\cos\omega_0\,x[n-1]-x[n-2]$, and the zeros of $A(z)$ lie exactly on the unit circle.
. **Artinya.** $M$ sinus habis diramal pada orde $2M$. Dengan cara itu frekuensi yang jaraknya kurang dari $\frac1N$ pun bisa dipisahkan. $\blacksquare$ ¦ **What it means.** $M$ sinusoids are predicted completely at order $2M$. In this way even frequencies less than $\frac1N$ apart can be separated. $\blacksquare$
}
{ **Kebalikannya.** Buktikan bahwa setiap barisan $k_1,\dots,k_p$ di $(-1,1)$ bersama $R[0]>0$ menentukan tepat satu autokorelasi $R[0..p]$. Apa gunanya untuk alat pembuat suara? ¦ **The converse.** Prove that any $k_1,\dots,k_p$ in $(-1,1)$ together with $R[0]>0$ determine exactly one autocorrelation $R[0..p]$. What is that good for in a speech synthesiser?
. **Langkah 1: tunggal.** Baca rekursinya terbalik. $R[p+1]=kE_p+\sum a_iR[p+1-i]$ menentukan nilai $R$ satu demi satu. ¦ **Step 1: unique.** Read the recursion the other way round. $R[p+1]=kE_p+\sum a_iR[p+1-i]$ determines the values of $R$ one by one.
. **Langkah 2: sungguh autokorelasi.** Lewatkan derau putih bervariansi $E_p$ ke $\frac1{A_p}$, yang stabil menurut bukti kedua. Keluarannya punya $R$ itu, karena keduanya memenuhi persamaan yang sama. ¦ **Step 2: truly an autocorrelation.** Pass white noise of variance $E_p$ through $\frac1{A_p}$, which is stable by the second proof. Its output has that $R$, since both satisfy the same equations.
. **Gunanya.** Setiap $k_i$ bisa digeser bebas dari satu vokal ke vokal lain, dan filternya tidak pernah rusak di tengah jalan. $\blacksquare$ ¦ **What it is good for.** Every $k_i$ can be slid freely from one vowel to another, and the filter never breaks on the way. $\blacksquare$
}
{ **Entropi maksimum (Burg).** $R[0..p]$ diketahui, dan nilai-nilai selanjutnya tidak. Di antara semua spektrum yang cocok, tunjukkan bahwa yang **paling sulit diramal** adalah $\frac{E_p}{|A_p|^2}$. ¦ **Maximum entropy (Burg).** $R[0..p]$ is known, and the later values are not. Among all spectra that fit, show that the one **hardest to predict** is $\frac{E_p}{|A_p|^2}$.
. **Langkah 1.** MSE ramalan dari seluruh masa lalu tidak pernah melebihi $E_p$, dan $E_p$ sudah ditentukan oleh $R[0..p]$. ¦ **Step 1.** The MSE of a prediction from the whole past never exceeds $E_p$, and $E_p$ is already determined by $R[0..p]$.
. **Langkah 2.** Batas itu dicapai kalau $k_{p+1}=k_{p+2}=\cdots=0$. Itulah proses autoregresif orde $p$, dan spektrumnya $\frac{E_p}{|A_p|^2}$. Menurut [rumus Kolmogorov](#/signals/lessons/in-psd) spektrum itu juga memaksimalkan $\int\ln S\,d\omega$. $\blacksquare$ ¦ **Step 2.** That bound is reached if $k_{p+1}=k_{p+2}=\cdots=0$. This is the autoregressive process of order $p$, and its spectrum is $\frac{E_p}{|A_p|^2}$. By [Kolmogorov’s formula](#/signals/lessons/in-psd) that spectrum also maximises $\int\ln S\,d\omega$. $\blacksquare$
}
? $E_1=0.5$ dan $k_2=0.6$. Berapa $E_2$? ¦ $E_1=0.5$ and $k_2=0.6$. What is $E_2$?
+ 0.32
- 0.3
- 0.2
- 0.18
^ $0.5(1-0.36)$.
? Berapa semua koefisien pantulan untuk derau putih? ¦ What are all the reflection coefficients of white noise?
+ 0
- 1
- 0.5
- Nilainya acak ¦ Their values are random
^ Pada derau putih tidak ada yang bisa diramal. ¦ In white noise nothing can be predicted.
? Untuk proses orde satu dengan $a=0.9$, berapa $k_1,k_2,k_3$? ¦ For a first-order process with $a=0.9$, what are $k_1,k_2,k_3$?
+ $0.9,\ 0,\ 0$
- $0.9,\ 0.81,\ 0.73$
- $0.9,\ 0.9,\ 0.9$
- $0.9,\ -0.9,\ 0$
^ Sampel yang lebih lama tidak menambah keterangan baru. ¦ Older samples add no new information.
? Mengapa telepon mengirim $k_i$, bukan $a_i$? ¦ Why do telephones send the $k_i$ instead of the $a_i$?
+ Kestabilannya mudah dijaga setelah pembulatan ¦ Stability is easy to keep after rounding
- Banyaknya $k_i$ lebih sedikit ¦ There are fewer of the $k_i$
- $a_i$ tidak bisa dihitung ¦ The $a_i$ cannot be computed
- $k_i$ selalu positif ¦ The $k_i$ are always positive
^ Syaratnya hanya $|k_i|<1$. ¦ The only condition is $|k_i|<1$.
? Apa artinya kalau $|k_3|=1$? ¦ What does it mean if $|k_3|=1$?
+ Prosesnya bisa diramal dengan sempurna dari 3 sampel ¦ The process can be predicted perfectly from 3 samples
- Prosesnya putih ¦ The process is white
- Prosesnya tidak stabil ¦ The process is unstable
- Hitungannya pasti salah ¦ The computation must be wrong
^ $E_3=(1-1)E_2=0$.
? Dengan apa $\frac1{A(z)}$ harus didorong untuk meniru orang yang berbisik? ¦ What must drive $\frac1{A(z)}$ to imitate a whispering person?
+ Dengan derau ¦ Noise
- Dengan denyut yang teratur ¦ Regular pulses
- Dengan sebuah sinus ¦ A sinusoid
- Tanpa masukan apa pun ¦ No input at all
^ Saat berbisik pita suaranya diam, dan yang terdengar adalah desis udara. ¦ During a whisper the vocal cords are still, and what we hear is the hiss of air.
`),
];
