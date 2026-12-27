// Digital communication, part 2: signal space, pulses without intersymbol interference, carriers. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const COMM_WAVES = [
lesson('kd-ruang', 'kd-gelombang', 'Sinyal adalah vektor ¦ Signals are vectors', 'Gelombang yang rumit jadi titik di ruang, dan jarak antar titik itu menentukan segalanya. ¦ A complicated waveform becomes a point in space, and the distances between points decide everything.', String.raw`
. Pemancar memilih satu dari $M$ gelombang $s_i(t)$. Hanya dua angka yang nanti penting: energinya dan jaraknya satu sama lain. Keduanya datang dari satu [hasil kali dalam](#/math/lessons/la-proyeksi): ¦ The transmitter chooses one of $M$ waveforms $s_i(t)$. Only two numbers will matter: their energies and their distances. Both come from one [inner product](#/math/lessons/la-proyeksi):
= \langle x,y\rangle = \int x(t)\,\overline{y(t)}\,dt, \qquad \|x\|^2 = \langle x,x\rangle = \text{energi}, \qquad d_{ij} = \|s_i - s_j\|
# Proyeksi ¦ Projection
{! (Teorema proyeksi) Untuk ruang bagian $S$ berbasis ortonormal $\phi_1,\dots,\phi_n$, titik di $S$ yang paling dekat ke $x$ adalah $\hat x = \sum\langle x,\phi_k\rangle\phi_k$. Hanya itu yang selisihnya tegak lurus terhadap $S$. ¦ (The projection theorem) For a subspace $S$ with orthonormal basis $\phi_1,\dots,\phi_n$, the point of $S$ nearest to $x$ is $\hat x = \sum\langle x,\phi_k\rangle\phi_k$. It is the only one whose error is orthogonal to $S$.
. **Asumsi:** sinyal berenergi hingga, $n$ berhingga. ¦ **Assumption:** signals of finite energy, $n$ finite.
. $\langle x - \hat x,\phi_j\rangle = \langle x,\phi_j\rangle - \langle x,\phi_j\rangle = 0$. Untuk $y \in S$ lain, $\hat x - y \in S$, jadi Pythagoras: $\|x-y\|^2 = \|x-\hat x\|^2 + \|\hat x-y\|^2$. $\blacksquare$ ¦ $\langle x - \hat x,\phi_j\rangle = \langle x,\phi_j\rangle - \langle x,\phi_j\rangle = 0$. For another $y \in S$, $\hat x - y \in S$, so Pythagoras: $\|x-y\|^2 = \|x-\hat x\|^2 + \|\hat x-y\|^2$. $\blacksquare$
. **Batas berlakunya:** untuk $n$ tak hingga, seperti deret Fourier, jumlahnya hanya menuju $\hat x$ **dalam energi**, belum tentu di setiap titik. ¦ **Where it stops:** for infinite $n$, as in Fourier series, the sum approaches $\hat x$ only **in energy**, not necessarily at every point.
}
{! (Gram-Schmidt) $M$ gelombang apa pun bisa ditulis $s_i = \sum_ks_{ik}\phi_k$ dengan paling banyak $M$ fungsi ortonormal, dan semua energi serta jaraknya sama dengan milik vektor $\mathbf s_i$. ¦ (Gram-Schmidt) Any $M$ waveforms can be written $s_i = \sum_ks_{ik}\phi_k$ with at most $M$ orthonormal functions, and all energies and distances equal those of the vectors $\mathbf s_i$.
. **Asumsi:** energi hingga. ¦ **Assumption:** finite energies.
. Ambil $s_1$, normalkan. Untuk setiap $s_i$ berikutnya kurangi proyeksinya ke yang sudah ada. Kalau sisanya nol, nggak perlu fungsi baru, kalau tidak, normalkan. ¦ Take $s_1$ and normalise. From each next $s_i$ subtract its projection onto what is there. If nothing is left, no new function is needed, otherwise normalise.
= \langle s_i,s_j\rangle = \sum_{k,l}s_{ik}\overline{s_{jl}}\langle\phi_k,\phi_l\rangle = \sum_ks_{ik}\overline{s_{jk}} \qquad\blacksquare
. **Batas berlakunya:** basisnya nggak tunggal (urutan lain memberi basis lain), tapi jaraknya sama. Bentuk gelombang hanya soal lebar pita. ¦ **Where it stops:** the basis is not unique (another order gives another one), but the distances are the same. The shape of the waveforms matters only for bandwidth.
}
{= $s_1 = 1$ di $[0,2]$, $s_2 = 1$ di $[0,1]$, $s_3 = 1$ di $[1,3]$ (waktu dalam detik). Berapa dimensinya, dan vektornya? ¦ $s_1 = 1$ on $[0,2]$, $s_2 = 1$ on $[0,1]$, $s_3 = 1$ on $[1,3]$ (time in seconds). How many dimensions, and which vectors?
. $\phi_1 = \frac{s_1}{\sqrt2}$. $s_2 - \frac{1}{\sqrt2}\phi_1 = \pm\frac12$ di dua detik pertama, normanya $\frac{1}{\sqrt2}$. $s_3$: koefisien $\frac{1}{\sqrt2}$ dan $-\frac{1}{\sqrt2}$, sisanya kotak di $[2,3]$. ¦ $\phi_1 = \frac{s_1}{\sqrt2}$. $s_2 - \frac{1}{\sqrt2}\phi_1 = \pm\frac12$ on the first two seconds, of norm $\frac{1}{\sqrt2}$. $s_3$: coefficients $\frac{1}{\sqrt2}$ and $-\frac{1}{\sqrt2}$, leaving the box on $[2,3]$.
= \mathbf s_1 = (\sqrt2, 0, 0), \quad \mathbf s_2 = \left(\tfrac{1}{\sqrt2}, \tfrac{1}{\sqrt2}, 0\right), \quad \mathbf s_3 = \left(\tfrac{1}{\sqrt2}, -\tfrac{1}{\sqrt2}, 1\right)
. Cek: $\|s_1 - s_3\|^2 = \frac12 + \frac12 + 1 = 2$, dan memang selisihnya 1 di $[0,1]$ dan $-1$ di $[2,3]$ ✓. ¦ Check: $\|s_1 - s_3\|^2 = \frac12 + \frac12 + 1 = 2$, and indeed the difference is 1 on $[0,1]$ and $-1$ on $[2,3]$ ✓.
}
& kd-proyeksi Sebuah pulsa dan proyeksinya ke $n$ sinus pertama. Geser $n$. ¦ A pulse and its projection onto the first $n$ sines. Move $n$.
# Berapa dimensi yang tersedia? ¦ How many dimensions are there?
{= Fungsi $\phi_k(t) = \sqrt{2W}\,\text{sinc}(2Wt - k)$ ortonormal dan semuanya berpita $W$. Berapa angka real bebas yang bisa dikirim dalam pita 1 MHz selama 1 ms? ¦ The functions $\phi_k(t) = \sqrt{2W}\,\text{sinc}(2Wt - k)$ are orthonormal and all of bandwidth $W$. How many free real numbers fit into a 1 MHz band for 1 ms?
. Menurut [teorema sampling](#/signals/lessons/sampling) $2W$ per detik: $2WT = 2000$ dimensi. Pita dan waktu adalah barang dagangan, dan $2WT$ satuannya. ¦ By the [sampling theorem](#/signals/lessons/sampling) $2W$ per second: $2WT = 2000$ dimensions. Bandwidth and time are the commodity, and $2WT$ counts it.
}
# Tantangan ¦ Challenges
{ Pindahkan semua titik sinyal sejauh $-\mathbf m$. Jaraknya tetap. Buktikan energi rata-ratanya terkecil kalau $\mathbf m$ rata-rata titiknya. Terapkan pada $M$ sinyal ortogonal berenergi $E$. ¦ Shift all signal points by $-\mathbf m$. Distances stay. Prove that the mean energy is least when $\mathbf m$ is the mean of the points. Apply it to $M$ orthogonal signals of energy $E$.
. $\frac1M\sum\|\mathbf s_i - \mathbf m\|^2 = \frac1M\sum\|\mathbf s_i - \bar{\mathbf s}\|^2 + \|\bar{\mathbf s} - \mathbf m\|^2$. $\blacksquare$ Untuk sinyal ortogonal $\|\bar{\mathbf s}\|^2 = \frac EM$, jadi energinya $E\left(1 - \frac1M\right)$: susunan **simpleks**. Untuk $M = 2$ itu berarti $\pm$, hemat 3 dB. ¦ $\frac1M\sum\|\mathbf s_i - \mathbf m\|^2 = \frac1M\sum\|\mathbf s_i - \bar{\mathbf s}\|^2 + \|\bar{\mathbf s} - \mathbf m\|^2$. $\blacksquare$ For orthogonal signals $\|\bar{\mathbf s}\|^2 = \frac EM$, so the energy is $E\left(1 - \frac1M\right)$: the **simplex** set. For $M = 2$ it means $\pm$, saving 3 dB.
}
{ Dua nada $\cos2\pi f_1t$ dan $\cos2\pi f_2t$ selama $T$, dengan $f_1 + f_2$ kelipatan $\frac1{2T}$. Buktikan jarak frekuensi terkecil supaya ortogonal adalah $\frac{1}{2T}$. Kenapa jadi $\frac1T$ kalau fasenya nggak diketahui? ¦ Two tones $\cos2\pi f_1t$ and $\cos2\pi f_2t$ of length $T$, with $f_1 + f_2$ a multiple of $\frac1{2T}$. Prove that the smallest spacing that makes them orthogonal is $\frac{1}{2T}$. Why does it become $\frac1T$ when the phase is unknown?
. $\int_0^T\cos a\cos b = \frac{\sin2\pi(f_1-f_2)T}{4\pi(f_1-f_2)} + \frac{\sin2\pi(f_1+f_2)T}{4\pi(f_1+f_2)}$. Suku kedua nol. Yang pertama nol mulai $2(f_1-f_2)T = 1$. $\blacksquare$ ¦ $\int_0^T\cos a\cos b = \frac{\sin2\pi(f_1-f_2)T}{4\pi(f_1-f_2)} + \frac{\sin2\pi(f_1+f_2)T}{4\pi(f_1+f_2)}$. The second term is zero. The first vanishes from $2(f_1-f_2)T = 1$ on. $\blacksquare$
. Dengan fase bebas, suku $\frac{1-\cos2\pi\Delta T}{\Delta}$ juga harus nol: $\Delta T$ bulat. ¦ With a free phase the term $\frac{1-\cos2\pi\Delta T}{\Delta}$ must vanish too: $\Delta T$ is whole.
}
{ (Bessel) Buktikan $\sum_k|\langle x,\phi_k\rangle|^2 \le \|x\|^2$ untuk himpunan ortonormal apa pun. Lalu: sinyal berenergi 1 mungkinkah mirip sekaligus (korelasi $\ge 0.4$) dengan 7 gelombang yang saling ortogonal? ¦ (Bessel) Prove $\sum_k|\langle x,\phi_k\rangle|^2 \le \|x\|^2$ for any orthonormal set. Then: can a signal of energy 1 resemble (correlation $\ge 0.4$) 7 mutually orthogonal waveforms at once?
. $0 \le \|x - \hat x\|^2 = \|x\|^2 - \sum|\langle x,\phi_k\rangle|^2$. $\blacksquare$ $7\cdot0.16 = 1.12 > 1$: mustahil. Paling banyak 6. ¦ $0 \le \|x - \hat x\|^2 = \|x\|^2 - \sum|\langle x,\phi_k\rangle|^2$. $\blacksquare$ $7\cdot0.16 = 1.12 > 1$: impossible. At most 6.
}
? Titik $(3,4)$ dan $(0,0)$. Energi dan jaraknya? ¦ Points $(3,4)$ and $(0,0)$. The first one's energy and their distance?
+ 25 dan 5 ¦ 25 and 5
- 7 dan 5 ¦ 7 and 5
- 5 dan 25 ¦ 5 and 25
- 12 dan 7 ¦ 12 and 7
^ Energi adalah kuadrat panjang. ¦ Energy is the squared length.
? Tiga gelombang $s$, $2s$, $-s$. Dimensinya? ¦ Three waveforms $s$, $2s$, $-s$. Dimensions?
+ 1
- 2
- 3
- 0
^ Semuanya kelipatan satu fungsi. ¦ All multiples of one function.
? Dua sinyal ortogonal berenergi $E$. Jaraknya? ¦ Two orthogonal signals of energy $E$. Their distance?
+ $\sqrt{2E}$
- $2\sqrt E$
- $\sqrt E$
- $E$
^ Sedangkan $\pm$ memberi $2\sqrt E$. ¦ While $\pm$ gives $2\sqrt E$.
? Selisih $x - \hat x$ terhadap $S$? ¦ The error $x - \hat x$ relative to $S$?
+ Tegak lurus ¦ Orthogonal
- Sejajar ¦ Parallel
- Nol selalu ¦ Always zero
- Lebih panjang dari $x$ ¦ Longer than $x$
^ Teorema proyeksi. ¦ The projection theorem.
? Dimensi real di pita dasar 5 kHz selama 2 s? ¦ Real dimensions in a 5 kHz baseband over 2 s?
+ 20 000
- 10 000
- 5000
- 40 000
^ $2WT$.
? Urutan Gram-Schmidt diganti. Yang tetap? ¦ Gram-Schmidt runs in another order. What stays?
+ Semua jarak dan energi ¦ All distances and energies
- Fungsi basisnya ¦ The basis functions
- Koordinatnya ¦ The coordinates
- Nggak ada ¦ Nothing
^ Vektornya hanya berputar atau tercermin. ¦ The vectors only rotate or reflect.
`),

lesson('kd-nyquist', 'kd-gelombang', 'Pulsa yang nggak saling ganggu ¦ Pulses that do not interfere', 'PAM, QAM, dan syarat Nyquist: berapa simbol per detik muat di sebuah pita. ¦ PAM, QAM and the Nyquist criterion: how many symbols per second fit into a band.', String.raw`
. Kirim deretan angka $a_k$ sebagai $u(t) = \sum_ka_k\,g(t-kT)$. Itu **PAM**. Penerima menyaring dengan $h$ dan mencuplik di $t = kT$. Yang ia lihat adalah pulsa gabungan $p = g * h$. ¦ Send a list of numbers $a_k$ as $u(t) = \sum_ka_k\,g(t-kT)$. That is **PAM**. The receiver filters with $h$ and samples at $t = kT$. What it sees is the combined pulse $p = g * h$.
# Kriteria Nyquist ¦ The Nyquist criterion
{! Cuplikannya tepat $a_k$, tanpa gangguan antarsimbol (**ISI**), untuk semua deretan jika dan hanya jika $\sum_mP\left(f - \frac mT\right) = T$ untuk semua $f$. ¦ The samples are exactly $a_k$, with no intersymbol interference (**ISI**), for all sequences if and only if $\sum_mP\left(f - \frac mT\right) = T$ for all $f$.
. **Asumsi:** $p$ kontinu dengan $P$ yang cukup cepat meluruh sehingga jumlahnya konvergen. ¦ **Assumption:** $p$ continuous, with $P$ decaying fast enough for the sum to converge.
. Cuplikan ke-$n$ adalah $\sum_ka_kp((n-k)T)$. Ia $a_n$ untuk semua deretan tepat kalau $p(0) = 1$ dan $p(nT) = 0$ untuk $n \ne 0$. ¦ Sample $n$ is $\sum_ka_kp((n-k)T)$. It is $a_n$ for all sequences exactly when $p(0) = 1$ and $p(nT) = 0$ for $n \ne 0$.
= p(nT) = \int P(f)e^{j2\pi fnT}df = \int_{-1/2T}^{1/2T}\Big[\sum_mP\left(f - \tfrac mT\right)\Big]e^{j2\pi fnT}df
. Itu koefisien Fourier dari fungsi periodik di kurung (kali $\frac1T$). Hanya koefisien ke-0 yang nggak nol tepat kalau fungsinya tetap, dan $p(0) = 1$ memberi nilai $T$. $\blacksquare$ ¦ Those are the Fourier coefficients of the periodic function in the bracket (times $\frac1T$). Only the zeroth is nonzero exactly when the function is constant, and $p(0) = 1$ gives the value $T$. $\blacksquare$
. Akibatnya: pita dasar $W$ membawa paling banyak $2W$ simbol per detik. Di bawah $W = \frac{1}{2T}$ salinannya nggak bersentuhan dan jumlahnya pasti berlubang. ¦ The consequence: a baseband of width $W$ carries at most $2W$ symbols per second. Below $W = \frac{1}{2T}$ the copies do not touch and the sum must have holes.
. **Batas berlakunya:** kriteria ini soal ISI saja. Sistem modern sering membiarkan ISI lalu menghapusnya dengan penyama atau Viterbi. ¦ **Where it stops:** the criterion is about ISI alone. Modern systems often allow ISI and remove it with an equaliser or Viterbi.
}
. Tepat di batasnya $p = \text{sinc}\frac tT$, yang ekornya $\frac1t$ dan mustahil dibuat. **Raised cosine** menukar sedikit pita dengan ekor $\frac{1}{t^3}$: pitanya $W = \frac{1+\alpha}{2T}$. ¦ Right at the limit $p = \text{sinc}\frac tT$, with $\frac1t$ tails and impossible to build. The **raised cosine** trades a little bandwidth for $\frac{1}{t^3}$ tails: its bandwidth is $W = \frac{1+\alpha}{2T}$.
= p(t) = \text{sinc}\frac tT\cdot\frac{\cos(\pi\alpha t/T)}{1 - (2\alpha t/T)^2}
& kd-cosinus Pulsa raised cosine dan spektrumnya. Geser $\alpha$. ¦ The raised cosine pulse and its spectrum. Move $\alpha$.
{! Kalau penerimanya $h(t) = \overline{g(-t)}$ (filter cocok), maka tanpa ISI $\iff$ geseran $g(t-kT)$ **ortonormal** $\iff$ $|G(f)|^2$ memenuhi kriteria Nyquist. ¦ If the receiver is $h(t) = \overline{g(-t)}$ (a matched filter), then no ISI $\iff$ the shifts $g(t-kT)$ are **orthonormal** $\iff$ $|G(f)|^2$ satisfies the Nyquist criterion.
. **Asumsi:** $g$ berenergi 1, kanalnya rata di pita. ¦ **Assumption:** $g$ has unit energy, and the channel is flat over the band.
. $p(nT) = \int g(\tau)\overline{g(\tau - nT)}d\tau = \langle g,g(\cdot - nT)\rangle$, dan $P = G\,\overline G = |G|^2$. $\blacksquare$ ¦ $p(nT) = \int g(\tau)\overline{g(\tau - nT)}d\tau = \langle g,g(\cdot - nT)\rangle$, and $P = G\,\overline G = |G|^2$. $\blacksquare$
. Jadi pemancar dan penerima masing-masing memakai **akar** raised cosine. Satu gelombang jadi satu sumbu koordinat per simbol: PAM adalah [ruang sinyal](#/signals/lessons/kd-ruang) yang berjalan. ¦ So transmitter and receiver each use a **root** raised cosine. One waveform becomes one coordinate axis per symbol: PAM is a running [signal space](#/signals/lessons/kd-ruang).
. **Batas berlakunya:** pantulan di kanal merusak ortonormalitasnya. ¦ **Where it stops:** echoes in the channel destroy the orthonormality.
}
# Berapa bit per simbol ¦ Bits per symbol
{= PAM $M$ tingkat berjarak $d$: $\pm\frac d2, \pm\frac{3d}2, \dots$ Energi rata-ratanya? ¦ $M$-level PAM with spacing $d$: $\pm\frac d2, \pm\frac{3d}2, \dots$ Its mean energy?
. $E_s = \frac{d^2(M^2-1)}{12}$, dari $\sum_{j=1}^{M/2}(2j-1)^2 = \frac{M(M^2-1)}{6}$. Satu bit tambahan menggandakan $M$, jadi **empat kali** energi, 6 dB. QAM memakai dua sumbu: $E_s = \frac{d^2(M-1)}{6}$, dan satu bit tambahan hanya 3 dB. ¦ $E_s = \frac{d^2(M^2-1)}{12}$, from $\sum_{j=1}^{M/2}(2j-1)^2 = \frac{M(M^2-1)}{6}$. One more bit doubles $M$, so **four times** the energy, 6 dB. QAM uses two axes: $E_s = \frac{d^2(M-1)}{6}$, and one more bit costs only 3 dB.
}
{= Kanal satelit 36 MHz (di pita pembawa), $\alpha = 0.2$, 16-QAM. Laju bitnya? ¦ A 36 MHz satellite channel (at the carrier), $\alpha = 0.2$, 16-QAM. The bit rate?
. Di pita pembawa lebarnya $\frac{1+\alpha}{T}$: $\frac1T = \frac{36}{1.2} = 30$ juta simbol per detik, 120 Mbit/s. ¦ At the carrier the width is $\frac{1+\alpha}{T}$: $\frac1T = \frac{36}{1.2} = 30$ million symbols per second, 120 Mbit/s.
}
# Tantangan ¦ Challenges
{ (Kenapa sinc berbahaya) Pencuplik penerima meleset $\epsilon T$. Buktikan ISI terburuk pulsa sinc, atas semua deretan $\pm1$, **tak hingga**, sedangkan untuk raised cosine $\alpha > 0$ berhingga. ¦ (Why sinc is dangerous) The receiver samples late by $\epsilon T$. Prove that the worst ISI of the sinc pulse, over all $\pm1$ sequences, is **infinite**, while for a raised cosine with $\alpha > 0$ it is finite.
. $\text{sinc}(n+\epsilon) = \frac{(-1)^n\sin\pi\epsilon}{\pi(n+\epsilon)}$. Deretan terburuk memilih tanda yang membuat semua positif: $\frac{\sin\pi\epsilon}{\pi}\sum\frac{1}{|n+\epsilon|} = \infty$, deret harmonik. Dengan ekor $\frac{1}{n^3}$ jumlahnya konvergen. $\blacksquare$ ¦ $\text{sinc}(n+\epsilon) = \frac{(-1)^n\sin\pi\epsilon}{\pi(n+\epsilon)}$. The worst sequence picks signs that make every term positive: $\frac{\sin\pi\epsilon}{\pi}\sum\frac{1}{|n+\epsilon|} = \infty$, the harmonic series. With $\frac{1}{n^3}$ tails the sum converges. $\blacksquare$
}
{ Buktikan spektrum real apa pun berbentuk $P(f) = T$ untuk $|f| \le \frac{1-\alpha}{2T}$ dengan **simetri tepi pita** $P\left(\frac{1}{2T} - x\right) + P\left(\frac{1}{2T} + x\right) = T$ memenuhi Nyquist. Pakai itu untuk pulsa segitiga di frekuensi, $W = \frac1T$. ¦ Prove that any real spectrum with $P(f) = T$ for $|f| \le \frac{1-\alpha}{2T}$ and **band-edge symmetry** $P\left(\frac{1}{2T} - x\right) + P\left(\frac{1}{2T} + x\right) = T$ satisfies Nyquist. Apply it to a triangular spectrum, $W = \frac1T$.
. Di sekitar $f = \frac{1}{2T} - x$ hanya dua salinan yang ada: $P(f)$ dan $P\left(f - \frac1T\right) = P\left(-\frac{1}{2T} - x\right) = P\left(\frac{1}{2T} + x\right)$ karena $P$ genap. $\blacksquare$ ¦ Near $f = \frac{1}{2T} - x$ only two copies are present: $P(f)$ and $P\left(f - \frac1T\right) = P\left(-\frac{1}{2T} - x\right) = P\left(\frac{1}{2T} + x\right)$ since $P$ is even. $\blacksquare$
. Segitiga $T(1-|f|T)$: jumlahnya $T\left[\left(\frac12+xT\right)+\left(\frac12-xT\right)\right] = T$ ✓. Pulsanya $\text{sinc}^2\frac tT$. ¦ The triangle $T(1-|f|T)$: the sum is $T\left[\left(\frac12+xT\right)+\left(\frac12-xT\right)\right] = T$ ✓. Its pulse is $\text{sinc}^2\frac tT$.
}
{ (Duobiner) Biarkan ISI yang diketahui: $p(0) = p(T) = 1$, sisanya 0. Tunjukkan pita terkecilnya tetap $\frac{1}{2T}$ tapi $P$-nya **kontinu**. Untuk $a_k = \pm1$ apa yang dilihat penerima, dan bagaimana membuat satu galat nggak menular? ¦ (Duobinary) Allow a known ISI: $p(0) = p(T) = 1$, the rest 0. Show that the smallest bandwidth is still $\frac{1}{2T}$ but now $P$ is **continuous**. With $a_k = \pm1$ what does the receiver see, and how do you keep one error from spreading?
. $P(f) = T(1 + e^{-j2\pi fT})$ di $|f| \le \frac{1}{2T}$: besarnya $2T\cos\pi fT$, nol di tepi pita. $\blacksquare$ Yang terlihat $a_k + a_{k-1} \in \{-2, 0, 2\}$. ¦ $P(f) = T(1 + e^{-j2\pi fT})$ on $|f| \le \frac{1}{2T}$: magnitude $2T\cos\pi fT$, zero at the band edge. $\blacksquare$ The receiver sees $a_k + a_{k-1} \in \{-2, 0, 2\}$.
. Kirim $b_k = d_k \oplus b_{k-1}$ alih-alih datanya $d_k$. Maka 0 berarti $d_k = 1$ dan $\pm2$ berarti $d_k = 0$, tanpa perlu tahu simbol sebelumnya. ¦ Send $b_k = d_k \oplus b_{k-1}$ instead of the data $d_k$. Then 0 means $d_k = 1$ and $\pm2$ means $d_k = 0$, without knowing the previous symbol.
}
? Pita dasar 4 kHz. Simbol per detik paling banyak tanpa ISI? ¦ A 4 kHz baseband. The most symbols per second without ISI?
+ 8000
- 4000
- 16 000
- 2000
^ $2W$.
? $\alpha = 1$ dibanding $\alpha = 0$. Pitanya? ¦ $\alpha = 1$ against $\alpha = 0$. Its bandwidth?
+ Dua kali ¦ Double
- Sama ¦ The same
- Setengah ¦ Half
- Empat kali ¦ Four times
^ $1 + \alpha$.
? 64-QAM membawa? ¦ 64-QAM carries?
+ 6 bit per simbol ¦ 6 bits per symbol
- 64 bit per simbol ¦ 64 bits per symbol
- 8 bit per simbol ¦ 8 bits per symbol
- 3 bit per simbol ¦ 3 bits per symbol
^ $\log_264$.
? $p(t) = \text{sinc}^2\frac tT$ tanpa ISI di laju? ¦ $p(t) = \text{sinc}^2\frac tT$ has no ISI at the rate?
+ $\frac1T$
- $\frac2T$
- $\frac{3}{2T}$
- Nggak ada ¦ None
^ Nol di semua kelipatan $T$. ¦ Zero at every multiple of $T$.
? Akar raised cosine sendirian punya ISI? ¦ Does a root raised cosine on its own have ISI?
+ Ya, baru hilang setelah filter penerimanya ¦ Yes, it goes away only after the receive filter
- Nggak pernah ¦ Never
- Hanya untuk QAM ¦ Only for QAM
- Hanya di pita pembawa ¦ Only at the carrier
^ Yang Nyquist adalah kuadratnya. ¦ It is its square that is Nyquist.
? PAM 4 ke PAM 8 dengan $d$ sama. Energi rata-ratanya kira-kira? ¦ From 4-PAM to 8-PAM with the same $d$. The mean energy rises about?
+ 4.2 kali ¦ 4.2 times
- 2 kali ¦ 2 times
- 8 kali ¦ 8 times
- 1.5 kali ¦ 1.5 times
^ $\frac{63}{15}$.
`),

lesson('kd-pembawa', 'kd-gelombang', 'Naik ke frekuensi pembawa ¦ Up to a carrier', 'Dua sinyal real di satu frekuensi, satu bilangan kompleks yang mewakilinya, dan apa yang terjadi kalau fasenya meleset. ¦ Two real signals on one frequency, one complex number that stands for them, and what a phase error does.', String.raw`
. Antena yang wajar butuh ratusan megahertz, jadi pita dasarnya digeser ke $f_c$. Kosinus dan sinus di frekuensi yang sama ternyata nggak saling mengganggu: gratis dua kali lipat. ¦ A reasonable antenna needs hundreds of megahertz, so the baseband is moved up to $f_c$. Cosine and sine at the same frequency turn out not to interfere: a free factor of two.
= x(t) = \sqrt2\,\text{Re}\{u(t)e^{j2\pi f_ct}\} = \sqrt2\,[u_I(t)\cos2\pi f_ct - u_Q(t)\sin2\pi f_ct]
@ kd-iq Modulator I/Q dan penerimanya. Setiap cabang real, tapi bersama-sama mereka satu bilangan kompleks. ¦ An I/Q modulator and its receiver. Each branch is real, but together they are one complex number.
# Padanan pita dasar ¦ The baseband equivalent
{! Kalau $u$ berpita kurang dari $f_c$, maka $\langle x_1,x_2\rangle = \text{Re}\langle u_1,u_2\rangle$. Jadi energi dan semua jarak sama persis di pita dasar dan di pembawa. ¦ If $u$ has bandwidth below $f_c$, then $\langle x_1,x_2\rangle = \text{Re}\langle u_1,u_2\rangle$. So energies and all distances are exactly the same at baseband and at the carrier.
. **Asumsi:** $U(f) = 0$ untuk $|f| \ge f_c$. ¦ **Assumption:** $U(f) = 0$ for $|f| \ge f_c$.
. Tulis $x = \frac{1}{\sqrt2}(ue^{j\omega_ct} + \bar ue^{-j\omega_ct})$. Hasil kalinya: ¦ Write $x = \frac{1}{\sqrt2}(ue^{j\omega_ct} + \bar ue^{-j\omega_ct})$. The product:
= \int x_1x_2\,dt = \frac12\int(u_1\bar u_2 + \bar u_1u_2)\,dt + \text{Re}\int u_1u_2e^{j2\omega_ct}dt
. Suku terakhir adalah spektrum $u_1u_2$ di $-2f_c$, dan $u_1u_2$ berpita kurang dari $2f_c$, jadi nol. $\blacksquare$ ¦ The last term is the spectrum of $u_1u_2$ at $-2f_c$, and $u_1u_2$ has bandwidth below $2f_c$, so it is zero. $\blacksquare$
. Khususnya $u_1 = a$ dan $u_2 = jb$ (real $a,b$) ortogonal: I dan Q berjalan sendiri-sendiri. ¦ In particular $u_1 = a$ and $u_2 = jb$ (real $a,b$) are orthogonal: I and Q travel separately.
. **Batas berlakunya:** pada UWB dan radar tembus tanah, pitanya sebesar $f_c$ dan gambaran ini runtuh. ¦ **Where it stops:** in ultra-wideband and ground-penetrating radar the bandwidth is as large as $f_c$ and the picture collapses.
}
{! Penerima yang osilatornya berfase salah $\theta$ melihat $u\,e^{-j\theta}$: seluruh konstelasi berputar. Setelah kanal $h$ dengan pita sempit di sekitar $f_c$ ia melihat $H(f_c)\,u\,e^{-j\theta}$. ¦ A receiver whose oscillator is off by a phase $\theta$ sees $u\,e^{-j\theta}$: the whole constellation turns. After a channel $h$ that is flat across the narrow band around $f_c$ it sees $H(f_c)\,u\,e^{-j\theta}$.
. **Asumsi:** low-pass yang sempurna, $H$ hampir tetap di pitanya. ¦ **Assumption:** a perfect low-pass, $H$ nearly constant across the band.
. $\sqrt2\,x(t)e^{-j(\omega_ct+\theta)} = ue^{-j\theta} + \bar ue^{-j(2\omega_ct+\theta)}$, dan low-pass membuang suku kedua. Kanalnya: $X(f)H(f)$ di dekat $f_c$ adalah $H(f_c)X(f)$. $\blacksquare$ ¦ $\sqrt2\,x(t)e^{-j(\omega_ct+\theta)} = ue^{-j\theta} + \bar ue^{-j(2\omega_ct+\theta)}$, and the low-pass removes the second term. The channel: $X(f)H(f)$ near $f_c$ is $H(f_c)X(f)$. $\blacksquare$
. Jadi satu kanal radio sempit adalah **perkalian dengan satu bilangan kompleks**. ¦ So a narrow radio channel is **multiplication by one complex number**.
. **Batas berlakunya:** kalau osilatornya salah **frekuensi** $\Delta f$, $\theta = 2\pi\Delta f\,t$ terus berputar dan harus dikejar. ¦ **Where it stops:** if the oscillator is off in **frequency** by $\Delta f$, $\theta = 2\pi\Delta f\,t$ keeps turning and has to be tracked.
}
{= 16-QAM dengan titik di $\pm1, \pm3$. Pada fase salah berapa titik sudut (3, 3) melewati batas keputusannya, tanpa derau? ¦ 16-QAM with points at $\pm1, \pm3$. At which phase error does the corner point (3, 3) cross its decision boundary, without noise?
. Panjangnya $\sqrt{18}$, sudutnya 45°. Batasnya di 2: $\cos(45° + \theta) = \frac{2}{4.243}$, $\theta = 61.9° - 45° = 16.9°$. QPSK tahan sampai 45°. ¦ Its length is $\sqrt{18}$ at 45°. The boundary is at 2: $\cos(45° + \theta) = \frac{2}{4.243}$, $\theta = 61.9° - 45° = 16.9°$. QPSK survives up to 45°.
}
{= Kristal 20 ppm di 2.4 GHz. Seberapa cepat konstelasinya berputar, dan setelah berapa simbol (1 µs) QPSK rusak? ¦ A 20 ppm crystal at 2.4 GHz. How fast does the constellation turn, and after how many 1 µs symbols does QPSK break?
. $\Delta f = 48$ kHz, 17.3° per simbol. Setelah **2.6** simbol. Itu sebabnya setiap paket WiFi dimulai dengan pola yang sudah diketahui, untuk mengukur $\Delta f$. ¦ $\Delta f = 48$ kHz, 17.3° per symbol. After **2.6** symbols. That is why every WiFi packet starts with a known pattern, to measure $\Delta f$.
}
& kd-putar Konstelasi 16-QAM dengan fase yang salah. Geser sudutnya, dan lihat titik mana yang menyeberangi garis. ¦ A 16-QAM constellation with a phase error. Move the angle and see which points cross the lines.
# Tantangan ¦ Challenges
{ (OFDM) Kirim blok $N$ simbol $X_k$ sebagai IDFT-nya, didahului salinan $L$ sampel terakhir (*cyclic prefix*). Kanalnya $h$ dengan panjang $\le L+1$. Buktikan penerima melihat $Y_k = H_kX_k$: kanal dengan gema pecah jadi $N$ kanal tanpa gema. Berapa persen waktu yang terbuang di WiFi ($N = 64$, $L = 16$)? ¦ (OFDM) Send a block of $N$ symbols $X_k$ as its inverse DFT, preceded by a copy of its last $L$ samples (a *cyclic prefix*). The channel is $h$ of length $\le L+1$. Prove that the receiver sees $Y_k = H_kX_k$: a channel with echoes falls apart into $N$ channels without. What percentage of the time does WiFi lose ($N = 64$, $L = 16$)?
. Setelah membuang $L$ sampel pertama, $y[n] = \sum_mh[m]x[n-m]$, dan karena awalannya, $x[n-m]$ untuk $n - m < 0$ tepat $x[(n-m) \bmod N]$. Jadi ini [konvolusi melingkar](#/signals/lessons/konvolusi-melingkar), dan DFT-nya perkalian. $\blacksquare$ $\frac{16}{80} = 20\%$. ¦ After dropping the first $L$ samples, $y[n] = \sum_mh[m]x[n-m]$, and thanks to the prefix $x[n-m]$ for $n - m < 0$ is exactly $x[(n-m) \bmod N]$. So it is a [circular convolution](#/signals/lessons/konvolusi-melingkar), and its DFT is a product. $\blacksquare$ $\frac{16}{80} = 20\%$.
}
{ (Mengambil pembawa dari udara) Sinyal BPSK $a(t)\cos(\omega_ct+\theta)$ nggak punya garis di $f_c$ kalau $a = \pm1$ seimbang. Tunjukkan mengkuadratkannya memunculkan $2f_c$, dan apa ketaksaan yang tersisa. Bagaimana untuk QPSK? ¦ (Carrier out of thin air) The BPSK signal $a(t)\cos(\omega_ct+\theta)$ has no line at $f_c$ if $a = \pm1$ is balanced. Show that squaring makes $2f_c$ appear, and which ambiguity remains. What about QPSK?
. $a^2 = 1$: $\cos^2 = \frac12 + \frac12\cos(2\omega_ct + 2\theta)$. Membagi dua fasenya menyisakan $\theta$ atau $\theta + 180°$. QPSK: pangkat empat, sisa 90°. Pengodean **diferensial** membuat ketaksaan itu nggak penting. $\blacksquare$ ¦ $a^2 = 1$: $\cos^2 = \frac12 + \frac12\cos(2\omega_ct + 2\theta)$. Halving the phase leaves $\theta$ or $\theta + 180°$. QPSK: the fourth power, with 90° left. **Differential** encoding makes the ambiguity harmless. $\blacksquare$
}
{ (Cermin) Cabang Q punya penguatan $1+\epsilon$ dan fase meleset $\varphi$ (keduanya kecil). Buktikan yang terlihat $\approx u + \gamma\bar u$ dengan $|\gamma| = \frac12\sqrt{\epsilon^2+\varphi^2}$. Berapa dB penolakan bayangannya untuk 1% dan 1°? ¦ (The mirror) The Q branch has gain $1+\epsilon$ and a phase off by $\varphi$ (both small). Prove that what is seen is $\approx u + \gamma\bar u$ with $|\gamma| = \frac12\sqrt{\epsilon^2+\varphi^2}$. How many dB of image rejection do 1% and 1° give?
. $u_I + j[(1+\epsilon)u_Q - \varphi u_I]$ sampai orde satu. Ganti $u_I = \frac{u+\bar u}{2}$, $ju_Q = \frac{u-\bar u}{2}$: koefisien $\bar u$ adalah $-\frac\epsilon2 - \frac{j\varphi}{2}$. $\blacksquare$ $|\gamma| = \frac12\sqrt{0.01^2 + 0.01745^2} = 0.0101$: **40 dB**. ¦ $u_I + j[(1+\epsilon)u_Q - \varphi u_I]$ to first order. Put $u_I = \frac{u+\bar u}{2}$, $ju_Q = \frac{u-\bar u}{2}$: the coefficient of $\bar u$ is $-\frac\epsilon2 - \frac{j\varphi}{2}$. $\blacksquare$ $|\gamma| = \frac12\sqrt{0.01^2 + 0.01745^2} = 0.0101$: **40 dB**.
}
? $u = 3 + 4j$ tetap. Amplitudo $x(t)$? ¦ A constant $u = 3 + 4j$. The amplitude of $x(t)$?
+ $5\sqrt2$
- 5
- 7
- $7\sqrt2$
^ $\sqrt2|u|$.
? Fase salah 90°. I dan Q? ¦ A phase error of 90°. I and Q?
+ Bertukar (satu berbalik tanda) ¦ Swap (one changes sign)
- Hilang ¦ Vanish
- Tetap ¦ Stay
- Dijumlah ¦ Add
^ Dikali $-j$. ¦ Multiplied by $-j$.
? Kenapa modulasi amplitudo biasa boros pita? ¦ Why does ordinary amplitude modulation waste bandwidth?
+ Hanya I yang dipakai ¦ Only I is used
- Pembawanya terlalu tinggi ¦ Its carrier is too high
- Pitanya nol ¦ Its bandwidth is zero
- Memakai fase ¦ It uses phase
^ Q kosong, padahal gratis. ¦ Q is empty although it is free.
? Pita dasar $W$ di pita pembawa jadi? ¦ A baseband of $W$ becomes what width at the carrier?
+ $2W$
- $W$
- $\frac W2$
- $f_c + W$
^ Tapi membawa simbol kompleks, jadi per hertz sama saja. ¦ But it carries complex symbols, so per hertz nothing changes.
? Doppler menggeser frekuensi 100 Hz. Dalam 1 ms konstelasinya berputar? ¦ Doppler shifts the frequency by 100 Hz. In 1 ms the constellation turns by?
+ 36°
- 0.1°
- 100°
- 360°
^ $360\cdot0.1$.
? Di OFDM kanal dengan gema disamakan dengan? ¦ In OFDM an echoing channel is equalised by?
+ Satu pembagian kompleks per subpembawa ¦ One complex division per subcarrier
- Filter panjang ¦ A long filter
- Viterbi selalu ¦ Always Viterbi
- Menaikkan daya ¦ Raising the power
^ $X_k = \frac{Y_k}{H_k}$.
`),
];
