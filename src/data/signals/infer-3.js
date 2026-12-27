// Signals, systems and inference, part 3: Wiener filters, Kalman filters, linear prediction.
// The programs dsp/kalman.py and dsp/lpc.py print what the lessons show.
import { lesson } from '../notation.js';

export const INFER_FILTER = [
lesson('in-wiener', 'in-saring', 'Filter Wiener ¦ The Wiener filter', 'Filter terbaik untuk memisahkan sinyal dari derau, dan harga karena nggak bisa melihat masa depan. ¦ The best filter for pulling a signal out of noise, and the price of not seeing the future.', String.raw`
. [Persamaan normal](#/signals/lessons/in-normal) memberi tebakan dari beberapa pengukuran. Sekarang pengukurannya seluruh sinyal $x$, dan yang dicari sinyal $y$, sampel demi sampel. Bobotnya jadi sebuah **filter**. ¦ The [normal equations](#/signals/lessons/in-normal) guess from a few measurements. Now the measurement is a whole signal $x$ and we want a signal $y$, sample by sample. The weights become a **filter**.
# Boleh melihat masa depan ¦ Allowed to see the future
{! Untuk $x,y$ yang bersama-sama WSS, filter LTI terbaik adalah $H=\frac{S_{yx}}{S_x}$, dengan MSE $\frac1{2\pi}\int\left(S_y-\frac{|S_{yx}|^2}{S_x}\right)d\omega$. Untuk $x=y+v$ dengan derau $v$ yang bebas: ¦ For jointly WSS $x,y$ the best LTI filter is $H=\frac{S_{yx}}{S_x}$, with MSE $\frac1{2\pi}\int\left(S_y-\frac{|S_{yx}|^2}{S_x}\right)d\omega$. For $x=y+v$ with independent noise $v$:
= H=\frac{S_y}{S_y+S_v},\qquad\text{MSE}=\frac1{2\pi}\int\frac{S_yS_v}{S_y+S_v}\,d\omega
. **Asumsi:** rata-rata nol, spektrum diketahui, $S_x>0$, dan filternya boleh memakai $x[n+1],x[n+2],\dots$ (rekaman, foto). ¦ **Assumption:** mean zero, known spectra, $S_x>0$, and the filter may use $x[n+1],x[n+2],\dots$ (recordings, photos).
. Galat harus tegak lurus ke setiap $x[n-m]$: $R_{yx}[m]=\sum_kh[k]R_x[m-k]$ untuk **semua** $m$. Itu konvolusi, jadi $S_{yx}=HS_x$ ✓. ¦ The error must be orthogonal to every $x[n-m]$: $R_{yx}[m]=\sum_kh[k]R_x[m-k]$ for **all** $m$. That is a convolution, so $S_{yx}=HS_x$ ✓.
. Galatnya $E[(y-\hat y)y]=\frac1{2\pi}\int(S_y-H\overline{S_{yx}})d\omega$ ✓. Untuk derau bebas $S_{yx}=S_y$ dan $S_x=S_y+S_v$ ✓. $\blacksquare$ ¦ The error is $E[(y-\hat y)y]=\frac1{2\pi}\int(S_y-H\overline{S_{yx}})d\omega$ ✓. For independent noise $S_{yx}=S_y$ and $S_x=S_y+S_v$ ✓. $\blacksquare$
. Tiap frekuensi dikerjakan sendiri-sendiri, persis tebakan skalar $\frac{\sigma_Y^2}{\sigma_Y^2+\sigma_W^2}$: yang jernih diteruskan, yang tenggelam dibuang. ¦ Each frequency is handled by itself, exactly the scalar guess $\frac{\sigma_Y^2}{\sigma_Y^2+\sigma_W^2}$: pass what is clear, drop what is drowned.
. **Batas berlakunya:** tepi foto dan awal nada bukan WSS. Di sana filter ini mengaburkan, dan cara yang menyesuaikan diri lebih baik. ¦ **Where it stops:** the edges in a photo and the onsets of notes are not WSS. There this filter blurs, and methods that adapt do better.
}
{= $R_y[m]=0.8^{|m|}$, $v$ putih bervarians 1. Cari $h$ dan MSE-nya. Bandingkan dengan memakai $x[n]$ saja. ¦ $R_y[m]=0.8^{|m|}$, $v$ white of variance 1. Find $h$ and its MSE. Compare with using $x[n]$ alone.
. $S_y=\frac{0.36}{1.64-1.6\cos\omega}$, jadi $H=\frac{0.36}{2-1.6\cos\omega}$. Itu bentuk orde satu dengan $b=\frac12$: $h[m]=0.3\cdot0.5^{|m|}$. ¦ $S_y=\frac{0.36}{1.64-1.6\cos\omega}$, so $H=\frac{0.36}{2-1.6\cos\omega}$. That is a first-order shape with $b=\frac12$: $h[m]=0.3\cdot0.5^{|m|}$.
. MSE $=\frac1{2\pi}\int HS_v=h[0]=0.3$. Dengan satu sampel: $\frac{1\cdot1}{1+1}=0.5$. ¦ MSE $=\frac1{2\pi}\int HS_v=h[0]=0.3$. With one sample: $\frac{1\cdot1}{1+1}=0.5$.
}
# Hanya masa lalu ¦ Only the past
{! Tulis $S_x=\sigma^2M(z)M(z^{-1})$ dengan $M$ fase minimum dan $M(\infty)=1$. Filter **kausal** terbaik adalah $H=\frac1{\sigma^2M(z)}\left[\frac{S_{yx}(z)}{M(z^{-1})}\right]_+$, dengan $[\ ]_+$ mengambil suku $m\ge0$ saja. ¦ Write $S_x=\sigma^2M(z)M(z^{-1})$ with $M$ minimum phase and $M(\infty)=1$. The best **causal** filter is $H=\frac1{\sigma^2M(z)}\left[\frac{S_{yx}(z)}{M(z^{-1})}\right]_+$, where $[\ ]_+$ keeps only the terms $m\ge0$.
. **Asumsi:** $S_x$ rasional dan positif, seperti di [materi spektrum](#/signals/lessons/in-psd). ¦ **Assumption:** $S_x$ is rational and positive, as in the [lesson on spectra](#/signals/lessons/in-psd).
. Putihkan dulu: $w=\frac1Mx$ putih bervarians $\sigma^2$, dan karena $M$ dan $\frac1M$ kausal, masa lalu $w$ sama isinya dengan masa lalu $x$. ¦ Whiten first: $w=\frac1Mx$ is white of variance $\sigma^2$, and since $M$ and $\frac1M$ are causal, the past of $w$ holds the same as the past of $x$.
. Dari masukan putih, tiap sampel menyumbang sendiri-sendiri: koefisien terbaiknya $g[m]=\frac{R_{yw}[m]}{\sigma^2}$, berapa pun sampel lain yang dipakai. Kalau cuma masa lalu yang boleh, **potong saja** $m<0$. ¦ From white input every sample contributes by itself: its best coefficient is $g[m]=\frac{R_{yw}[m]}{\sigma^2}$, whichever other samples are used. If only the past is allowed, **just cut off** $m<0$.
. $S_{yw}=\frac{S_{yx}}{M(z^{-1})}$, dan $H=\frac GM$ ✓. $\blacksquare$ ¦ $S_{yw}=\frac{S_{yx}}{M(z^{-1})}$, and $H=\frac GM$ ✓. $\blacksquare$
. **Batas berlakunya:** memotong $h$ nonkausal langsung, tanpa memutihkan, **bukan** jawabannya. ¦ **Where it stops:** cutting the noncausal $h$ directly, without whitening, is **not** the answer.
}
{= Versi kausal untuk contoh tadi. ¦ The causal version of the last example.
. $S_x=\frac{2-1.6\cos\omega}{1.64-1.6\cos\omega}$. Pembilangnya $1.6\left(1-\frac12z^{-1}\right)\left(1-\frac12z\right)$: $\sigma^2=1.6$, $M=\frac{1-0.5z^{-1}}{1-0.8z^{-1}}$. ¦ $S_x=\frac{2-1.6\cos\omega}{1.64-1.6\cos\omega}$. The numerator is $1.6\left(1-\frac12z^{-1}\right)\left(1-\frac12z\right)$: $\sigma^2=1.6$, $M=\frac{1-0.5z^{-1}}{1-0.8z^{-1}}$.
. $\frac{S_y}{M(z^{-1})}=\frac{0.36}{(1-0.8z^{-1})(1-0.5z)}$, dan bagian kausalnya $\frac{0.36}{1-0.4}\cdot\frac1{1-0.8z^{-1}}$. Jadi ¦ $\frac{S_y}{M(z^{-1})}=\frac{0.36}{(1-0.8z^{-1})(1-0.5z)}$, whose causal part is $\frac{0.36}{1-0.4}\cdot\frac1{1-0.8z^{-1}}$. So
= H=\frac{0.375}{1-0.5z^{-1}},\qquad\hat y[n]=0.5\,\hat y[n-1]+0.375\,x[n]
. MSE $=1-\sum_{m\ge0}h[m]\,0.8^m=1-\frac{0.375}{1-0.4}=0.375$. Tiga angka untuk diingat: 0.5 (sekarang saja), 0.375 (masa lalu), 0.3 (semuanya). ¦ MSE $=1-\sum_{m\ge0}h[m]\,0.8^m=1-\frac{0.375}{1-0.4}=0.375$. Three numbers to remember: 0.5 (the present only), 0.375 (the past), 0.3 (everything).
}
& in-pisah Spektrum sinyal, spektrum derau, dan filter Wienernya. Penggeser: daya derau. ¦ The spectrum of the signal, that of the noise, and their Wiener filter. Slider: the noise power.
# Tantangan ¦ Challenges
{ (Foto buram) $x=g*y+v$ dengan $g$ kaburan yang diketahui. Buktikan $H=\frac{\overline GS_y}{|G|^2S_y+S_v}$. Apa yang terjadi di frekuensi tempat $G\approx0$, dan kenapa $\frac1G$ gagal? ¦ (A blurred photo) $x=g*y+v$ with a known blur $g$. Prove $H=\frac{\overline GS_y}{|G|^2S_y+S_v}$. What happens at frequencies where $G\approx0$, and why does $\frac1G$ fail?
. $S_{yx}=\overline GS_y$ dan $S_x=|G|^2S_y+S_v$ ✓. ¦ $S_{yx}=\overline GS_y$ and $S_x=|G|^2S_y+S_v$ ✓.
. Kalau $|G|^2S_y\gg S_v$, $H\approx\frac1G$. Kalau $G\approx0$, $H\approx0$: yang sudah hilang nggak dikarang. $\frac1G$ di sana mengalikan derau dengan bilangan raksasa. $\blacksquare$ ¦ Where $|G|^2S_y\gg S_v$, $H\approx\frac1G$. Where $G\approx0$, $H\approx0$: what is lost is not made up. There $\frac1G$ multiplies the noise by an enormous number. $\blacksquare$
}
{ (Buktikan harganya) Untuk sinyal orde satu $a$ di derau putih, tunjukkan filter kausal terbaik selalu $\hat y[n]=a\hat y[n-1]+K\left(x[n]-a\hat y[n-1]\right)$ untuk suatu $K$. ¦ (The recursive form) For a first-order signal $a$ in white noise, show that the best causal filter always reads $\hat y[n]=a\hat y[n-1]+K\left(x[n]-a\hat y[n-1]\right)$ for some $K$.
. Seperti di contoh, $S_x$ berpembilang $\sigma^2(1-bz^{-1})(1-bz)$ dan $H=\frac{K}{1-bz^{-1}}$ dengan $K=\frac q{\sigma^2(1-ab)}$, $q=1-a^2$ (sinyal bervarians 1). Tinggal cek $b=a(1-K)$. ¦ As in the example, $S_x$ has the numerator $\sigma^2(1-bz^{-1})(1-bz)$ and $H=\frac{K}{1-bz^{-1}}$ with $K=\frac q{\sigma^2(1-ab)}$, $q=1-a^2$ (unit signal variance). It remains to check $b=a(1-K)$.
. $\sigma^2(1-bz^{-1})(1-bz)=q+r(1-az^{-1})(1-az)$ untuk semua $z$. Ambil $z=a$: $\sigma^2(1-\frac ba)(1-ab)=q$. Jadi $K=1-\frac ba$ ✓. $\blacksquare$ Ramal, lalu perbaiki: ini [filter Kalman](#/signals/lessons/in-kalman). ¦ $\sigma^2(1-bz^{-1})(1-bz)=q+r(1-az^{-1})(1-az)$ for all $z$. Take $z=a$: $\sigma^2(1-\frac ba)(1-ab)=q$. So $K=1-\frac ba$ ✓. $\blacksquare$ Predict, then correct: this is the [Kalman filter](#/signals/lessons/in-kalman).
}
{ Buktikan filter Wiener selalu mengecilkan daya: $\operatorname{var}(\hat y)=\operatorname{var}(y)-\text{MSE}$. Apa akibatnya untuk foto yang dibersihkan? ¦ Prove that a Wiener filter always loses power: $\operatorname{var}(\hat y)=\operatorname{var}(y)-\text{MSE}$. What does this do to a cleaned photo?
. $y=\hat y+e$ dengan $e\perp\hat y$ ✓. ¦ $y=\hat y+e$ with $e\perp\hat y$ ✓.
. Detail yang nggak pasti dilicinkan jadi rata-ratanya: fotonya terlihat seperti plastik. Kamera yang ingin terlihat tajam sengaja memilih tebakan yang **lebih buruk** MSE-nya. $\blacksquare$ ¦ Uncertain detail is smoothed into its average: the photo looks like plastic. A camera that wants to look sharp deliberately picks a guess with a **worse** MSE. $\blacksquare$
}
? $S_y=3$, $S_v=1$ di suatu frekuensi. $H$? ¦ $S_y=3$, $S_v=1$ at some frequency. $H$?
+ 0.75
- 3
- 0.25
- 1
^ $\frac3{3+1}$.
? Sinyal dan derau putih dua-duanya, varians 1 dan 1. Filter terbaik? ¦ Signal and noise both white, variances 1 and 1. The best filter?
+ $\hat y=0.5x[n]$
- Rata-rata 10 sampel ¦ An average of 10 samples
- $\hat y=x[n]$
- Low-pass
^ Tetangganya nggak membawa kabar. ¦ The neighbours bring no news.
? Mana yang urutannya benar untuk MSE? ¦ Which order of MSE is right?
+ Nonkausal ≤ kausal ≤ satu sampel ¦ Noncausal ≤ causal ≤ one sample
- Kausal ≤ nonkausal ≤ satu sampel ¦ Causal ≤ noncausal ≤ one sample
- Satu sampel ≤ kausal ≤ nonkausal ¦ One sample ≤ causal ≤ noncausal
- Semuanya sama ¦ All equal
^ Lebih banyak data nggak pernah merugikan. ¦ More data never hurts.
? Spektrum sinyal dan derau nggak bertumpuk sama sekali. MSE nonkausalnya? ¦ The spectra of signal and noise do not overlap at all. The noncausal MSE?
+ 0
- $\frac12\sigma_y^2$
- $\sigma_v^2$
- $\sigma_y^2$
^ $S_yS_v=0$ di mana-mana. ¦ $S_yS_v=0$ everywhere.
? Filter Wiener nonkausal untuk derau bebas punya fase? ¦ The noncausal Wiener filter for independent noise has phase?
+ Nol ¦ Zero
- Linear
- Minimum
- Acak ¦ Random
^ $H$ real dan positif. ¦ $H$ is real and positive.
? Kenapa memutihkan dulu? ¦ Why whiten first?
+ Supaya koefisien tiap sampel nggak bergantung pada yang lain ¦ So that each sample's coefficient does not depend on the others
- Supaya deraunya hilang ¦ So that the noise disappears
- Supaya sinyalnya kausal ¦ So that the signal becomes causal
- Supaya lebih cepat ¦ To make it faster
^ Lalu memotong itu sah. ¦ Then cutting is legitimate.
`),

lesson('in-kalman', 'in-saring', 'Filter Kalman ¦ The Kalman filter', 'Ramal, ukur, perbaiki. Pengamat yang memilih sendiri seberapa ia percaya pada pengukuran. ¦ Predict, measure, correct. An observer that decides for itself how far to trust a measurement.', String.raw`
. Filter Wiener butuh proses yang tunak. Roket nggak tunak. Kalman menulis ulang semuanya untuk [ruang keadaan](#/signals/lessons/in-mode): ¦ The Wiener filter needs a steady process. A rocket is not steady. Kalman rewrote everything for [state space](#/signals/lessons/in-mode):
= \mathbf x[n+1]=A\mathbf x[n]+\mathbf w[n],\qquad\mathbf y[n]=C\mathbf x[n]+\mathbf v[n]
. $\mathbf w$ berkovarians $Q$ (dunia yang nggak kamu tahu), $\mathbf v$ berkovarians $R$ (alat ukur yang buruk). ¦ $\mathbf w$ has covariance $Q$ (the world you do not know), $\mathbf v$ covariance $R$ (the poor instrument).
# Turunannya ¦ Where it comes from
{! Misalkan $\hat{\mathbf x}^-$ tebakan $\mathbf x[n]$ dari $\mathbf y[0..n-1]$, dengan kovarians galat $P^-$. Tebakan linear terbaik setelah $\mathbf y[n]$ datang: ¦ Let $\hat{\mathbf x}^-$ be the guess of $\mathbf x[n]$ from $\mathbf y[0..n-1]$, with error covariance $P^-$. The best linear guess once $\mathbf y[n]$ arrives:
= \hat{\mathbf x}=\hat{\mathbf x}^-+K\left(\mathbf y-C\hat{\mathbf x}^-\right),\quad K=P^-C^T\left(CP^-C^T+R\right)^{-1},\quad P=(I-KC)P^-
. lalu ramalan berikutnya $\hat{\mathbf x}^-\leftarrow A\hat{\mathbf x}$, $P^-\leftarrow APA^T+Q$. ¦ and then the next prediction $\hat{\mathbf x}^-\leftarrow A\hat{\mathbf x}$, $P^-\leftarrow APA^T+Q$.
. **Asumsi:** $\mathbf w,\mathbf v$ putih, saling bebas, bebas dari keadaan awal, dan $A,C,Q,R$ diketahui (boleh berubah tiap langkah). ¦ **Assumption:** $\mathbf w,\mathbf v$ are white, independent of each other and of the initial state, and $A,C,Q,R$ are known (they may change at every step).
. Inovasinya $\mathbf i=\mathbf y-C\hat{\mathbf x}^-=C\mathbf e^-+\mathbf v$, dengan $\mathbf e^-=\mathbf x-\hat{\mathbf x}^-$. Kovariansnya $CP^-C^T+R$, dan $E[\mathbf x\,\mathbf i^T]=P^-C^T$ (karena $\hat{\mathbf x}^-\perp\mathbf e^-$). ¦ The innovation is $\mathbf i=\mathbf y-C\hat{\mathbf x}^-=C\mathbf e^-+\mathbf v$ with $\mathbf e^-=\mathbf x-\hat{\mathbf x}^-$. Its covariance is $CP^-C^T+R$, and $E[\mathbf x\,\mathbf i^T]=P^-C^T$ (because $\hat{\mathbf x}^-\perp\mathbf e^-$).
. Menurut [aturan satu per satu](#/signals/lessons/in-normal), perbaikannya $E[\mathbf x\mathbf i^T]E[\mathbf i\mathbf i^T]^{-1}\mathbf i$ ✓, dan kovarians galat turun $K\,E[\mathbf i\mathbf i^T]K^T=KCP^-$ ✓. ¦ By the [one-at-a-time rule](#/signals/lessons/in-normal) the correction is $E[\mathbf x\mathbf i^T]E[\mathbf i\mathbf i^T]^{-1}\mathbf i$ ✓, and the error covariance drops by $K\,E[\mathbf i\mathbf i^T]K^T=KCP^-$ ✓.
. Meramal: $\mathbf w[n]$ bebas dari semua yang sudah terukur, jadi tebakannya nol dan kovariansnya ditambahkan ✓. $\blacksquare$ ¦ Predicting: $\mathbf w[n]$ is independent of everything measured so far, so its guess is zero and its covariance is added ✓. $\blacksquare$
. Bentuknya [pengamat Luenberger](#/signals/lessons/ko-pengamat). Bedanya $K$ nggak dipilih dengan perasaan. ¦ The shape is that of the [Luenberger observer](#/signals/lessons/ko-pengamat). The difference: $K$ is not chosen by feel.
. **Batas berlakunya:** $P$ dihitung dari model, nggak pernah melihat data. Kalau modelnya salah, filter ini salah dengan penuh percaya diri. Cek inovasinya: kalau nggak putih, modelnya yang keliru. ¦ **Where it stops:** $P$ is computed from the model and never looks at the data. If the model is wrong, the filter is confidently wrong. Check the innovations: if they are not white, the model is at fault.
}
{= Kembali ke $a=0.8$, $q=0.36$, $r=1$. Cari $K$ tunaknya dan cocokkan dengan filter Wiener. ¦ Back to $a=0.8$, $q=0.36$, $r=1$. Find the steady $K$ and match it with the Wiener filter.
. Tunak: $P^-=a^2\frac{P^-r}{P^-+r}+q$. Kalikan: $(P^-)^2+P^-(1-0.64-0.36)-0.36=0$, jadi $P^-=0.6$. ¦ Steady: $P^-=a^2\frac{P^-r}{P^-+r}+q$. Multiply out: $(P^-)^2+P^-(1-0.64-0.36)-0.36=0$, so $P^-=0.6$.
. $K=\frac{0.6}{1.6}=0.375$ dan $P=0.375$ ✓. $\hat y[n]=0.8(1-0.375)\hat y[n-1]+0.375x[n]$: sama persis. ¦ $K=\frac{0.6}{1.6}=0.375$ and $P=0.375$ ✓. $\hat y[n]=0.8(1-0.375)\hat y[n-1]+0.375x[n]$: exactly the same.
}
# Lupa titik mulanya ¦ Forgetting the start
{! Untuk satu keadaan dengan $q>0$, $r>0$, varians ramalan $P^-$ menuju satu nilai yang sama dari mana pun ia mulai. ¦ For a single state with $q>0$, $r>0$, the prediction variance $P^-$ tends to one and the same value wherever it starts.
. **Asumsi:** $a$ boleh berapa saja, bahkan $|a|>1$. ¦ **Assumption:** $a$ may be anything, even $|a|>1$.
. $f(P)=\frac{a^2rP}{P+r}+q$ naik, cekung, $f(0)=q>0$, dan dibatasi $a^2r+q$. Jadi $\frac{f(P)}P$ turun tegas dari $\infty$ ke 0, dan $f(P)=P$ tepat sekali, di $P^*$. ¦ $f(P)=\frac{a^2rP}{P+r}+q$ is increasing and concave, $f(0)=q>0$, and it is bounded by $a^2r+q$. So $\frac{f(P)}P$ falls strictly from $\infty$ to 0, and $f(P)=P$ exactly once, at $P^*$.
. Kalau $P<P^*$: $P<f(P)<f(P^*)=P^*$, jadi barisannya naik dan terbatas. Kalau $P>P^*$, ia turun. Limitnya harus titik tetap ✓. $\blacksquare$ ¦ If $P<P^*$: $P<f(P)<f(P^*)=P^*$, so the sequence rises and is bounded. If $P>P^*$ it falls. The limit must be a fixed point ✓. $\blacksquare$
. Sistem tak stabil pun bisa diikuti, selama terukur. Persamaannya kembar dengan [Riccati di LQR](#/signals/lessons/ko-lqr): $A\leftrightarrow A^T$, $B\leftrightarrow C^T$. ¦ Even an unstable system can be tracked, as long as it is measured. The equation is the twin of the [Riccati equation of LQR](#/signals/lessons/ko-lqr): $A\leftrightarrow A^T$, $B\leftrightarrow C^T$.
. **Batas berlakunya:** kalau $q=0$ dan $|a|\le1$, $K\to0$: filternya berhenti belajar. Untuk benda yang mungkin berubah, jangan pernah menulis $q=0$. ¦ **Where it stops:** if $q=0$ and $|a|\le1$, $K\to0$: the filter stops learning. For anything that might change, never write $q=0$.
}
. Program ini mengikuti benda yang didorong acak, dan cuma mengukur posisinya: ¦ This program follows an object under random pushes, measuring only its position:
$ kalman.py
> kalman
{= Baca cetakannya. Dari mana kecepatannya, dan kenapa selisih dua titik begitu buruk? ¦ Read the printout. Where does the speed come from, and why is the difference of two points so poor?
. Selisih dua titik: derau $\frac{\sqrt2\cdot1}{0.1}=14.1$, cocok dengan 14.3. Kalman 24 kali lebih baik, karena ia tahu benda itu nggak bisa tiba-tiba berpindah. ¦ Differencing two points: noise $\frac{\sqrt2\cdot1}{0.1}=14.1$, matching 14.3. Kalman is 24 times better, because it knows the object cannot suddenly jump.
. Galat posisi yang diharapkan 0.426, terukur 0.422 ✓. Di awal $K_1\approx1$ (tebakan awalnya nggak dipercaya), lalu mengecil sendiri. ¦ The position error expected is 0.426, the one measured 0.422 ✓. At the start $K_1\approx1$ (the first guess is not trusted), then it shrinks by itself.
}
& in-ikut Benda yang bergerak acak, pengukurannya, dan tebakan Kalman. Penggeser: simpangan derau pengukuran. ¦ A randomly moving object, its measurements and the Kalman guess. Slider: the standard deviation of the measurement noise.
# Tantangan ¦ Challenges
{ (Rata-rata yang lupa) Untuk jalan acak ($a=1$) buktikan $K=\frac{-s+\sqrt{s^2+4s}}2$ dengan $s=\frac qr$. Berapa $K$ untuk $s=0.01$, dan setara rata-rata berapa sampel? ¦ (A forgetful average) For a random walk ($a=1$) prove $K=\frac{-s+\sqrt{s^2+4s}}2$ with $s=\frac qr$. What is $K$ for $s=0.01$, and how many samples does it average?
. $(P^-)^2-qP^--qr=0$ dan $K=\frac{P^-}{P^-+r}$. Karena $P=Kr$ dan $P^-=Kr+q$: $K(Kr+q+r)=Kr+q$, jadi $K^2+sK-s=0$ ✓. ¦ $(P^-)^2-qP^--qr=0$ and $K=\frac{P^-}{P^-+r}$. Since $P=Kr$ and $P^-=Kr+q$: $K(Kr+q+r)=Kr+q$, so $K^2+sK-s=0$ ✓.
. $K=0.095$. Bobotnya $K(1-K)^m$, dengan $\sum h^2=\frac K{2-K}=\frac1{20}$: setara 20 sampel. Rata-rata eksponensial yang dipakai di mana-mana adalah filter Kalman untuk jalan acak. $\blacksquare$ ¦ $K=0.095$. The weights are $K(1-K)^m$ with $\sum h^2=\frac K{2-K}=\frac1{20}$: worth 20 samples. The exponential average used everywhere is the Kalman filter of a random walk. $\blacksquare$
}
{ (Pengukuran yang hilang) Sistem $|a|>1$, dan tiap pengukuran sampai dengan peluang $p$. Buktikan rata-rata $P^-$ meledak kalau $a^2(1-p)\ge1$. ¦ (Lost measurements) A system with $|a|>1$ whose measurements arrive with chance $p$. Prove that the average $P^-$ blows up if $a^2(1-p)\ge1$.
. Tanpa pengukuran: $P^-\to a^2P^-+q$. Dengan pengukuran, hasilnya masih $\ge q$. ¦ Without a measurement: $P^-\to a^2P^-+q$. With one, the result is still $\ge q$.
. Jadi $E[P^-_{n+1}]\ge(1-p)a^2E[P^-_n]+q$, yang tumbuh tanpa batas kalau $(1-p)a^2\ge1$ ✓. Untuk $a=1.2$ jaringannya harus sampai lebih dari 31% waktu. Ini syarat nyata untuk mengendalikan drone lewat Wi-Fi. $\blacksquare$ ¦ So $E[P^-_{n+1}]\ge(1-p)a^2E[P^-_n]+q$, which grows without bound if $(1-p)a^2\ge1$ ✓. For $a=1.2$ the network must deliver more than 31% of the time. This is a real condition for flying a drone over Wi-Fi. $\blacksquare$
}
{ (Dua sensor) Posisi diukur GPS (varians 9, tanpa bias) dan akselerometer memberi perpindahan tiap detik dengan galat bervarians 0.04. Tulis sebagai filter Kalman satu keadaan dan cari galat tunaknya. Berapa jadinya tanpa akselerometer untuk orang yang berpindah acak 1.5 m tiap detik? ¦ (Two sensors) Position comes from GPS (variance 9, no bias), and an accelerometer gives the displacement each second with an error of variance 0.04. Write this as a one-state Kalman filter and find its steady error. What would it be without the accelerometer, for a person moving 1.5 m at random each second?
. Akselerometer dipakai di langkah **ramal**: $x\to x+$ perpindahan, $q=0.04$, $r=9$. $P=Kr$ dengan $s=0.00444$: $K=0.0645$, $P=0.58$: 0.76 m. ¦ Use the accelerometer in the **prediction**: $x\to x+$ displacement, $q=0.04$, $r=9$. $P=Kr$ with $s=0.00444$: $K=0.0645$, $P=0.58$: 0.76 m.
. Tanpanya $q=2.25$, $s=0.25$: $K=0.39$, $P=3.51$: 1.87 m. Sensor yang hanyut dan sensor yang berderau saling menutupi. $\blacksquare$ ¦ Without it $q=2.25$, $s=0.25$: $K=0.39$, $P=3.51$: 1.87 m. A drifting sensor and a noisy one cover for each other. $\blacksquare$
}
? $R\to\infty$. $K$? ¦ $R\to\infty$. $K$?
+ 0: pengukurannya diabaikan ¦ 0: measurements are ignored
- 1
- $\infty$
- $Q$
^ Percaya modelnya saja. ¦ Trust the model alone.
? $P^-=3$, $r=1$, $C=1$. $P$ setelah pengukuran? ¦ $P^-=3$, $r=1$, $C=1$. $P$ after the measurement?
+ 0.75
- 1
- 3
- 0.25
^ $\frac{3\cdot1}{3+1}$.
? Inovasi filter yang benar terlihat seperti? ¦ The innovations of a correct filter look like?
+ Derau putih ¦ White noise
- Sinyalnya ¦ The signal
- Nol ¦ Zero
- Jalan acak ¦ A random walk
^ Kalau masih bisa diramal, seharusnya sudah diramal. ¦ If they could be predicted, they already would have been.
? $P$ bergantung pada data yang terukur? ¦ Does $P$ depend on the measured data?
+ Nggak, bisa dihitung sebelumnya ¦ No, it can be computed beforehand
- Ya, lewat inovasi ¦ Yes, through the innovations
- Ya, lewat $\hat{\mathbf x}$ ¦ Yes, through $\hat{\mathbf x}$
- Cuma di awal ¦ Only at the start
^ Persamaannya cuma berisi $A,C,Q,R$. ¦ Its equations hold only $A,C,Q,R$.
? $q=0$, $a=1$, setelah $n$ pengukuran bervarians $r$ tanpa tahu apa-apa di awal. $P$? ¦ $q=0$, $a=1$, after $n$ measurements of variance $r$, knowing nothing at first. $P$?
+ $\frac rn$
- $r$
- $\frac r{n^2}$
- 0
^ Rata-rata biasa. ¦ A plain average.
? Kecepatan nggak pernah diukur, tapi tebakannya baik. Karena? ¦ The speed is never measured, yet its guess is good. Because?
+ Modelnya menghubungkannya dengan posisi ¦ The model ties it to the position
- Derau posisinya kecil ¦ The position noise is small
- $K$ besar ¦ $K$ is large
- Kebetulan ¦ Luck
^ Sistemnya teramati. ¦ The system is observable.
`),

lesson('in-prediksi', 'in-saring', 'Prediksi linear ¦ Linear prediction', 'Tebak sampel berikutnya dari yang sudah lewat, dan simpan cuma kesalahannya. Begitulah suara muat di telepon. ¦ Guess the next sample from those before, and keep only the mistakes. That is how speech fits into a telephone.', String.raw`
. Ramal $x[n]$ dari $p$ sampel sebelumnya: $\hat x[n]=\sum_{k=1}^pa_kx[n-k]$. Persamaan normalnya punya bentuk istimewa, dengan diagonal-diagonal yang tetap (**Toeplitz**): ¦ Predict $x[n]$ from the $p$ samples before it: $\hat x[n]=\sum_{k=1}^pa_kx[n-k]$. The normal equations have a special shape, constant along diagonals (**Toeplitz**):
= \sum_{k=1}^pR[i-k]\,a_k=R[i],\qquad i=1,\dots,p
# Levinson-Durbin ¦ Levinson-Durbin
{! Kalau prediktor orde $p$ dan galatnya $E_p$ diketahui, orde $p+1$ cuma butuh satu bilangan baru: ¦ Once the predictor of order $p$ and its error $E_p$ are known, order $p+1$ needs only one new number:
= k=\frac{R[p+1]-\sum_{i=1}^pa_iR[p+1-i]}{E_p},\quad a_i\leftarrow a_i-k\,a_{p+1-i},\quad a_{p+1}=k,\quad E_{p+1}=(1-k^2)E_p
. **Asumsi:** proses WSS real dan $E_p>0$. ¦ **Assumption:** a real WSS process and $E_p>0$.
. Sampel baru yang dipakai adalah $x[n-p-1]$. Menurut [aturan inovasi](#/signals/lessons/in-normal), yang berguna cuma bagiannya yang nggak bisa diramal dari $x[n-1..n-p]$. ¦ The new sample in use is $x[n-p-1]$. By the [innovation rule](#/signals/lessons/in-normal) only its part that cannot be predicted from $x[n-1..n-p]$ matters.
. Meramal **mundur** punya korelasi yang sama ($R$ genap), jadi koefisiennya sama tapi terbalik: $b=x[n-p-1]-\sum_ia_ix[n-p-1+i]$, dengan galat $E_p$ juga. ¦ Predicting **backwards** involves the same correlations ($R$ is even), so its coefficients are the same but reversed: $b=x[n-p-1]-\sum_ia_ix[n-p-1+i]$, also with error $E_p$.
. $E[x[n]b]=R[p+1]-\sum a_iR[p+1-i]$ ✓, dibagi $E_p$ memberi $k$. Tambahkan $kb$ ke tebakan lama: koefisien $x[n-i]$ berubah $-ka_{p+1-i}$ ✓. Galatnya turun $\frac{(kE_p)^2}{E_p}$ ✓. $\blacksquare$ ¦ $E[x[n]b]=R[p+1]-\sum a_iR[p+1-i]$ ✓, divided by $E_p$ gives $k$. Add $kb$ to the old guess: the coefficient of $x[n-i]$ changes by $-ka_{p+1-i}$ ✓. The error drops by $\frac{(kE_p)^2}{E_p}$ ✓. $\blacksquare$
. $p$ langkah dengan $\sim2i$ perkalian masing-masing: $p^2$, bukan $\frac{p^3}3$ seperti eliminasi. ¦ $p$ steps of $\sim2i$ multiplications each: $p^2$, not the $\frac{p^3}3$ of elimination.
. **Batas berlakunya:** ia butuh $R$ yang sungguh autokorelasi. Kalau $R$ ditaksir dengan cara yang nggak semi-definit positif, $|k|$ bisa lewat 1 dan semuanya runtuh. ¦ **Where it stops:** it needs an $R$ that truly is an autocorrelation. If $R$ is estimated in a way that is not positive semidefinite, $|k|$ can exceed 1 and everything collapses.
}
{= $R=1,\ 0.8,\ 0.5$. Kerjakan sampai orde 2. ¦ $R=1,\ 0.8,\ 0.5$. Work it out to order 2.
. Orde 1: $k_1=0.8$, $E_1=1-0.64=0.36$. ¦ Order 1: $k_1=0.8$, $E_1=1-0.64=0.36$.
. Orde 2: $k_2=\frac{0.5-0.8\cdot0.8}{0.36}=-0.389$. $a_1=0.8+0.389\cdot0.8=1.111$, $a_2=-0.389$, $E_2=0.36(1-0.151)=0.306$. Sama dengan [Yule-Walker](#/signals/lessons/in-lewat) ✓. ¦ Order 2: $k_2=\frac{0.5-0.8\cdot0.8}{0.36}=-0.389$. $a_1=0.8+0.389\cdot0.8=1.111$, $a_2=-0.389$, $E_2=0.36(1-0.151)=0.306$. The same as [Yule-Walker](#/signals/lessons/in-lewat) ✓.
}
# Selalu stabil ¦ Always stable
{! Kalau semua $|k_i|<1$, semua nol $A(z)=1-\sum a_kz^{-k}$ ada di dalam lingkaran satuan. Jadi filter pembuat suaranya, $\frac1{A(z)}$, pasti stabil. ¦ If all $|k_i|<1$, every zero of $A(z)=1-\sum a_kz^{-k}$ lies inside the unit circle. So the filter that rebuilds the sound, $\frac1{A(z)}$, is surely stable.
. **Asumsi:** koefisien dihitung dengan rekursi di atas. ¦ **Assumption:** the coefficients come from the recursion above.
. Rekursinya: $A_{p+1}(z)=A_p(z)-k\,z^{-(p+1)}A_p(z^{-1})$. Di lingkaran satuan kedua suku sama besar, karena $A_p(z^{-1})=\overline{A_p(z)}$. ¦ The recursion says $A_{p+1}(z)=A_p(z)-k\,z^{-(p+1)}A_p(z^{-1})$. On the unit circle both terms have equal size, because $A_p(z^{-1})=\overline{A_p(z)}$.
. Gerakkan $k$ dari 0 ke nilainya. Selama $|k|<1$ suku kedua lebih kecil, jadi $A_{p+1}$ nggak pernah nol di lingkaran, dan nggak ada nol yang bisa menyeberang. Di $k=0$ semuanya di dalam (yang lama, ditambah satu di $z=0$) ✓. Lanjutkan dengan induksi. $\blacksquare$ ¦ Move $k$ from 0 to its value. While $|k|<1$ the second term is smaller, so $A_{p+1}$ never vanishes on the circle and no zero can cross it. At $k=0$ all are inside (the old ones plus one at $z=0$) ✓. Continue by induction. $\blacksquare$
. Karena itu yang dikirim lewat telepon adalah $k_i$, bukan $a_i$: setelah dibulatkan pun asal $|k_i|<1$ tetap stabil. ¦ That is why telephones send the $k_i$ and not the $a_i$: after rounding, any $|k_i|<1$ is still stable.
. **Batas berlakunya:** stabil belum berarti terdengar benar. Pembulatan di dekat $|k|=1$ menggeser resonansi paling banyak, jadi di sana dibulatkan lebih halus. ¦ **Where it stops:** stable does not mean it sounds right. Rounding near $|k|=1$ shifts resonances the most, so it is made finer there.
}
. Tenggorokan adalah tabung dengan beberapa resonansi, didorong denyut pita suara. Program ini membuat huruf "a" buatan, lalu menemukan resonansinya kembali: ¦ The throat is a tube with a few resonances, driven by pulses of the vocal cords. This program makes an artificial "a" and then finds its resonances again:
$ lpc.py
> lpc
{= Kenapa galatnya anjlok di orde 6, dan berapa penghematannya? ¦ Why does the error plunge at order 6, and what does it save?
. Tiga resonansi butuh $2\cdot3=6$ koefisien. Setelah itu yang tersisa cuma denyut pita suaranya, yang nggak bisa diramal dari 6 sampel. ¦ Three resonances need $2\cdot3=6$ coefficients. What remains are the pulses of the vocal cords, which 6 samples cannot predict.
. 1920 bit jadi 48, 40 kali lebih kecil: 1600 bit per detik. Yang dikirim bukan suaranya, tapi **mesin** yang membuatnya. ¦ 1920 bits become 48, 40 times fewer: 1600 bits per second. What is sent is not the sound but the **machine** that makes it.
}
& in-vokal Spektrum huruf "a" buatan dan model prediksi linearnya. Penggeser: orde prediktor. ¦ The spectrum of an artificial "a" and its linear prediction model. Slider: the order of the predictor.
# Tantangan ¦ Challenges
{ Proses $x[n]=\cos(\omega_0n+\Theta)$ dengan $\Theta$ seragam. Jalankan rekursinya. Kapan $E=0$, dan apa prediktornya? ¦ The process $x[n]=\cos(\omega_0n+\Theta)$ with $\Theta$ uniform. Run the recursion. When is $E=0$, and what is the predictor?
. $R[m]\propto\cos\omega_0m$. $k_1=\cos\omega_0$, $E_1\propto\sin^2\omega_0$. $k_2=\frac{\cos2\omega_0-\cos^2\omega_0}{\sin^2\omega_0}=-1$, jadi $E_2=0$ ✓. ¦ $R[m]\propto\cos\omega_0m$. $k_1=\cos\omega_0$, $E_1\propto\sin^2\omega_0$. $k_2=\frac{\cos2\omega_0-\cos^2\omega_0}{\sin^2\omega_0}=-1$, so $E_2=0$ ✓.
. $\hat x[n]=2\cos\omega_0\,x[n-1]-x[n-2]$, nol-nolnya tepat di lingkaran. $M$ sinus habis di orde $2M$: itu cara menemukan frekuensi yang lebih rapat dari $\frac1N$. $\blacksquare$ ¦ $\hat x[n]=2\cos\omega_0\,x[n-1]-x[n-2]$, with zeros exactly on the circle. $M$ sinusoids are used up at order $2M$: a way to find frequencies closer together than $\frac1N$. $\blacksquare$
}
{ Buktikan sebaliknya: barisan $k_1,\dots,k_p$ apa pun di $(-1,1)$ dan $R[0]>0$ memberi tepat satu autokorelasi $R[0..p]$. Apa gunanya untuk pembuat suara? ¦ Prove the converse: any $k_1,\dots,k_p$ in $(-1,1)$ and $R[0]>0$ give exactly one autocorrelation $R[0..p]$. What is that good for in a speech synthesiser?
. Baca rekursinya terbalik: $R[p+1]=kE_p+\sum a_iR[p+1-i]$ menentukan $R$ satu per satu, tunggal ✓. ¦ Read the recursion the other way: $R[p+1]=kE_p+\sum a_iR[p+1-i]$ gives $R$ one value at a time, uniquely ✓.
. Ini sungguh autokorelasi: derau putih bervarians $E_p$ lewat $\frac1{A_p}$ (stabil menurut bukti kedua) punya $R$ itu, karena keduanya memenuhi persamaan yang sama. ¦ It truly is an autocorrelation: white noise of variance $E_p$ through $\frac1{A_p}$ (stable by the second proof) has that $R$, since both satisfy the same equations.
. Jadi $k_i$ adalah koordinat yang bebas: kamu bisa menggerakkan tiap angka dari satu vokal ke vokal lain tanpa pernah mendapat filter yang rusak. $\blacksquare$ ¦ So the $k_i$ are free coordinates: you can slide each number from one vowel to another without ever getting a broken filter. $\blacksquare$
}
{ (Entropi maksimum, Burg) $R[0..p]$ diketahui, sisanya nggak. Di antara semua spektrum yang cocok, tunjukkan yang **paling sulit diramal** adalah $\frac{E_p}{|A_p|^2}$. ¦ (Maximum entropy, Burg) $R[0..p]$ is known, the rest is not. Among all spectra that fit, show that the one **hardest to predict** is $\frac{E_p}{|A_p|^2}$.
. Galat ramalan dari seluruh masa lalu nggak pernah lebih besar dari galat orde $p$, yaitu $E_p$, dan $E_p$ sudah ditentukan $R[0..p]$. ¦ The prediction error from the whole past never exceeds that of order $p$, which is $E_p$, and $E_p$ is fixed by $R[0..p]$.
. Batas itu dicapai saat $k_{p+1}=k_{p+2}=\cdots=0$, yaitu proses autoregresif orde $p$, dengan spektrum itu ✓. Menurut [Kolmogorov](#/signals/lessons/in-psd), itu juga yang memaksimalkan $\int\ln S$. $\blacksquare$ ¦ The bound is reached when $k_{p+1}=k_{p+2}=\cdots=0$, the autoregressive process of order $p$, with that spectrum ✓. By [Kolmogorov](#/signals/lessons/in-psd) it also maximises $\int\ln S$. $\blacksquare$
}
? $E_1=0.5$ dan $k_2=0.6$. $E_2$? ¦ $E_1=0.5$ and $k_2=0.6$. $E_2$?
+ 0.32
- 0.3
- 0.2
- 0.18
^ $0.5(1-0.36)$.
? Derau putih. Semua $k$? ¦ White noise. All the $k$?
+ 0
- 1
- 0.5
- Acak ¦ Random
^ Nggak ada yang bisa diramal. ¦ Nothing can be predicted.
? Proses orde satu, $a=0.9$. $k_1,k_2,k_3$? ¦ A first-order process, $a=0.9$. $k_1,k_2,k_3$?
+ $0.9,\ 0,\ 0$
- $0.9,\ 0.81,\ 0.73$
- $0.9,\ 0.9,\ 0.9$
- $0.9,\ -0.9,\ 0$
^ Sampel yang lebih lama nggak menambah kabar. ¦ Older samples add no news.
? Kenapa mengirim $k_i$, bukan $a_i$? ¦ Why send $k_i$ instead of $a_i$?
+ Kestabilannya mudah dijaga setelah dibulatkan ¦ Stability is easy to keep after rounding
- Bitnya lebih sedikit karena lebih pendek ¦ There are fewer of them
- $a_i$ nggak bisa dihitung ¦ $a_i$ cannot be computed
- $k_i$ selalu positif ¦ $k_i$ are always positive
^ Syaratnya cuma $|k_i|<1$. ¦ The condition is just $|k_i|<1$.
? $|k_3|=1$ berarti? ¦ $|k_3|=1$ means?
+ Prosesnya bisa diramal sempurna dari 3 sampel ¦ The process is perfectly predictable from 3 samples
- Prosesnya putih ¦ The process is white
- Prosesnya tak stabil ¦ The process is unstable
- Hitungannya salah ¦ The computation is wrong
^ $E_3=0$.
? Suara orang berbisik dibuat dengan mendorong $\frac1{A(z)}$ memakai? ¦ A whisper is made by driving $\frac1{A(z)}$ with?
+ Derau ¦ Noise
- Denyut teratur ¦ Regular pulses
- Sinus ¦ A sine
- Nggak ada ¦ Nothing
^ Pita suaranya diam, udaranya berdesis. ¦ The cords are still, the air hisses.
`),
];
