// Signals and systems: Laplace, Z, filter design, feedback. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const LAPLACE = [
lesson('laplace-dua-sisi', 'laplacez', 'Transformasi Laplace ¦ The Laplace transform', 'Satu rumus bisa milik dua sinyal yang berbeda. Daerah kekonvergenan yang menentukan mana. ¦ One formula can belong to two different signals. The region of convergence decides which.', String.raw`
. Transformasi Fourier menyerah pada $e^{2t}u(t)$. Laplace menolongnya dengan meredam dulu: kalikan dengan $e^{-\sigma t}$, **lalu** ambil Fourier. Dengan $s = \sigma + j\omega$: ¦ The Fourier transform gives up on $e^{2t}u(t)$. Laplace helps by damping first: multiply by $e^{-\sigma t}$, **then** take Fourier. With $s = \sigma + j\omega$:
= X(s) = \int_{-\infty}^{\infty}x(t)\,e^{-st}\,dt = \mathcal F\{x(t)\,e^{-\sigma t}\}
. Kumpulan $s$ yang membuat integral ini konvergen disebut **daerah kekonvergenan** (ROC). Kalau ROC memuat sumbu $j\omega$, transformasi Fourier-nya ada dan sama dengan $X(j\omega)$. Materi Domain s di Jalur Rangkaian memakai versi satu sisi, yang ROC-nya nggak pernah perlu disebut. Di sini kita pakai versi dua sisi, dan ROC jadi tokoh utama. ¦ The set of $s$ for which this integral converges is the **region of convergence** (ROC). If the ROC contains the $j\omega$ axis, the Fourier transform exists and equals $X(j\omega)$. The s-domain lesson in the Circuits track uses the one-sided version, where the ROC never needs mentioning. Here we use the two-sided version, and the ROC becomes the main character.
# Satu rumus, dua sinyal ¦ One formula, two signals
{! $e^{-at}u(t)$ dan $-e^{-at}u(-t)$ punya $X(s) = \frac{1}{s+a}$ yang sama, dengan ROC yang berlawanan. ¦ $e^{-at}u(t)$ and $-e^{-at}u(-t)$ share $X(s) = \frac{1}{s+a}$, with opposite ROCs.
. **Asumsi:** $a$ real. Untuk $a$ kompleks, ganti $a$ dengan $\mathrm{Re}\{a\}$ di syaratnya. ¦ **Assumption:** $a$ real. For complex $a$, replace $a$ by $\mathrm{Re}\{a\}$ in the conditions.
= \int_0^{\infty}e^{-(s+a)t}dt = \left[\frac{-e^{-(s+a)t}}{s+a}\right]_0^{\infty} = \frac{1}{s+a} \quad\text{kalau / if}\quad \mathrm{Re}\{s\} > -a
= -\int_{-\infty}^{0}e^{-(s+a)t}dt = \left[\frac{e^{-(s+a)t}}{s+a}\right]_{-\infty}^{0} = \frac{1}{s+a} \quad\text{kalau / if}\quad \mathrm{Re}\{s\} < -a
. Batas di tak hingga hilang hanya di sisi yang disebut. $\blacksquare$ ¦ The limit at infinity vanishes only on the stated side. $\blacksquare$
. **Batas berlakunya:** jadi "transformasi balik dari $\frac{1}{s+a}$" adalah pertanyaan yang belum lengkap tanpa ROC, atau tanpa kata "kausal" atau "stabil" yang menggantikannya. ¦ **Where it stops:** so "the inverse transform of $\frac{1}{s+a}$" is an incomplete question without an ROC, or without a word such as "causal" or "stable" that stands in for it.
}
. Aturan bentuk ROC: ¦ The shape of the ROC:
* Selalu berupa **pita tegak** di bidang $s$, karena kekonvergenan hanya bergantung pada $\sigma$. ¦ Always a **vertical strip** in the $s$-plane, because convergence depends only on $\sigma$.
* Nggak pernah memuat kutub, dan dibatasi oleh kutub atau tak hingga. ¦ It never contains a pole, and is bounded by poles or infinity.
* Sinyal sisi kanan: di **kanan** kutub paling kanan. Sisi kiri: di **kiri** kutub paling kiri. Dua sisi: pita di antara dua kutub. ¦ Right-sided signal: to the **right** of the rightmost pole. Left-sided: to the **left** of the leftmost pole. Two-sided: a strip between two poles.
* Sinyal berdurasi terbatas: seluruh bidang $s$. ¦ Finite-duration signal: the entire $s$-plane.
{= $X(s) = \frac{1}{(s+1)(s-2)}$. Cari semua sinyal yang mungkin. ¦ $X(s) = \frac{1}{(s+1)(s-2)}$. Find all possible signals.
. Pecahan parsial: $X = \frac{-1/3}{s+1} + \frac{1/3}{s-2}$. Kutubnya $-1$ dan $2$, jadi ada tiga ROC. ¦ Partial fractions: $X = \frac{-1/3}{s+1} + \frac{1/3}{s-2}$. The poles are $-1$ and $2$, so there are three ROCs.
* $\mathrm{Re}\{s\} > 2$: $x = \tfrac13\left(-e^{-t} + e^{2t}\right)u(t)$. **Kausal**, meledak. ¦ $\mathrm{Re}\{s\} > 2$: $x = \tfrac13\left(-e^{-t} + e^{2t}\right)u(t)$. **Causal**, explodes.
* $-1 < \mathrm{Re}\{s\} < 2$: $x = -\tfrac13e^{-t}u(t) - \tfrac13e^{2t}u(-t)$. **Stabil**, dua sisi. ¦ $-1 < \mathrm{Re}\{s\} < 2$: $x = -\tfrac13e^{-t}u(t) - \tfrac13e^{2t}u(-t)$. **Stable**, two-sided.
* $\mathrm{Re}\{s\} < -1$: $x = \tfrac13\left(e^{-t} - e^{2t}\right)u(-t)$. Antikausal, meledak ke arah masa lalu. ¦ $\mathrm{Re}\{s\} < -1$: $x = \tfrac13\left(e^{-t} - e^{2t}\right)u(-t)$. Anticausal, explodes towards the past.
. Kalau ini fungsi sistem, kamu harus memilih: kausal atau stabil. Nggak bisa keduanya. ¦ If this is a system function you must choose: causal or stable. You cannot have both.
}
# Kausal dan stabil dari letak kutub ¦ Causality and stability from the poles
{! Sistem dengan $H(s)$ rasional yang kausal adalah stabil jika dan hanya jika semua kutubnya punya $\mathrm{Re}\{s\} < 0$ (dan derajat pembilang nggak melebihi penyebut). ¦ A causal system with rational $H(s)$ is stable if and only if all its poles have $\mathrm{Re}\{s\} < 0$ (and the numerator's degree does not exceed the denominator's).
. **Asumsi:** $H$ rasional, pecahannya sudah disederhanakan. ¦ **Assumption:** $H$ rational, with common factors cancelled.
. **Langkah 1:** stabil berarti ROC memuat sumbu $j\omega$. Kalau $\int|h|dt < \infty$, maka $|\int he^{-j\omega t}dt| \le \int|h|dt$, jadi integralnya konvergen di $\sigma = 0$. ¦ **Step 1:** stable means the ROC contains the $j\omega$ axis. If $\int|h|dt < \infty$, then $|\int he^{-j\omega t}dt| \le \int|h|dt$, so the integral converges at $\sigma = 0$.
. **Langkah 2:** kausal berarti $h$ sisi kanan, jadi ROC adalah semua yang di kanan kutub paling kanan. ¦ **Step 2:** causal means $h$ is right-sided, so the ROC is everything to the right of the rightmost pole.
. ($\Rightarrow$) Sumbu $j\omega$ ada di ROC dan ROC di kanan semua kutub, jadi semua kutub di kiri sumbu. ($\Leftarrow$) Pecahan parsial memberi $h = \sum C\,t^me^{p_kt}u(t)$, ditambah paling banyak satu $\delta(t)$. Dengan $\mathrm{Re}\{p_k\} < 0$ tiap suku terintegralkan mutlak. $\blacksquare$ ¦ ($\Rightarrow$) The $j\omega$ axis is in the ROC and the ROC is to the right of all poles, so all poles are left of the axis. ($\Leftarrow$) Partial fractions give $h = \sum C\,t^me^{p_kt}u(t)$, plus at most one $\delta(t)$. With $\mathrm{Re}\{p_k\} < 0$ each term is absolutely integrable. $\blacksquare$
. **Batas berlakunya:** kalau pembilang lebih tinggi derajatnya, $h$ memuat $\delta'(t)$. Pendiferensial $H = s$ nggak punya kutub sama sekali, tapi masukan terbatas $\sin(t^2)$ memberi keluaran $2t\cos(t^2)$ yang nggak terbatas. ¦ **Where it stops:** if the numerator has the higher degree, $h$ contains $\delta'(t)$. The differentiator $H = s$ has no poles at all, yet the bounded input $\sin(t^2)$ gives the unbounded output $2t\cos(t^2)$.
}
& kutub-s Satu pasang kutub $\sigma \pm j3$. Geser $\sigma$: di kiri sumbu responsnya meluruh, di sumbu berayun terus, di kanan meledak. ¦ One pole pair $\sigma \pm j3$. Move $\sigma$: left of the axis the response decays, on the axis it rings forever, to the right it explodes.
# Dari kutub ke respons frekuensi ¦ From poles to frequency response
. $|H(j\omega)|$ bisa dibaca dengan penggaris: kalikan jarak dari $j\omega$ ke semua nol, bagi dengan jarak ke semua kutub. Fasenya jumlah sudut dari nol dikurangi jumlah sudut dari kutub. Kutub di dekat sumbu berarti puncak tajam di dekat frekuensi itu. ¦ $|H(j\omega)|$ can be read with a ruler: multiply the distances from $j\omega$ to all zeros, divide by the distances to all poles. The phase is the sum of the angles from the zeros minus the sum of the angles from the poles. A pole near the axis means a sharp peak near that frequency.
{= Sistem kausal $y'' + 2y' + 5y = x$ dengan keadaan awal $y(0^-) = 1$, $y'(0^-) = -1$, dan masukan $x = 5u(t)$. Pisahkan respons keadaan-nol dan masukan-nol. ¦ The causal system $y'' + 2y' + 5y = x$ has initial state $y(0^-) = 1$, $y'(0^-) = -1$ and input $x = 5u(t)$. Separate the zero-state and zero-input responses.
. Dengan transformasi satu sisi, $y' \to sY - y(0^-)$ dan $y'' \to s^2Y - sy(0^-) - y'(0^-)$: ¦ With the one-sided transform, $y' \to sY - y(0^-)$ and $y'' \to s^2Y - sy(0^-) - y'(0^-)$:
= Y = \underbrace{\frac{5}{s(s^2+2s+5)}}_{\text{keadaan-nol / zero-state}} + \underbrace{\frac{s+1}{s^2+2s+5}}_{\text{masukan-nol / zero-input}}
. Suku kedua langsung: $\frac{s+1}{(s+1)^2+4} \to e^{-t}\cos2t$. Suku pertama: $\frac1s - \frac{(s+1)+1}{(s+1)^2+4} \to 1 - e^{-t}\cos2t - \tfrac12e^{-t}\sin2t$. ¦ The second term is direct: $\frac{s+1}{(s+1)^2+4} \to e^{-t}\cos2t$. The first: $\frac1s - \frac{(s+1)+1}{(s+1)^2+4} \to 1 - e^{-t}\cos2t - \tfrac12e^{-t}\sin2t$.
= y(t) = 1 - \tfrac12e^{-t}\sin2t, \qquad t > 0
. Kosinusnya saling hapus: keadaan awal ini kebetulan membuat transiennya lebih kecil. **Cek:** $y(0) = 1$ ✓ dan $y'(0) = -\tfrac12\cdot2 = -1$ ✓. ¦ The cosines cancel: this initial state happens to make the transient smaller. **Check:** $y(0) = 1$ ✓ and $y'(0) = -\tfrac12\cdot2 = -1$ ✓.
}
# Tantangan ¦ Challenges
{ $H(s) = \frac{s-1}{s+1}$. Buktikan $|H(j\omega)| = 1$ untuk semua $\omega$, cari respons tangganya, dan cari invers stabilnya. ¦ $H(s) = \frac{s-1}{s+1}$. Prove $|H(j\omega)| = 1$ for all $\omega$, find its step response, and find its stable inverse.
. Nol di $+1$ dan kutub di $-1$ berjarak sama dari tiap titik sumbu $j\omega$: $|j\omega-1| = |j\omega+1|$. $\blacksquare$ ¦ The zero at $+1$ and the pole at $-1$ are equally far from every point of the $j\omega$ axis: $|j\omega-1| = |j\omega+1|$. $\blacksquare$
. Respons tangga: $\frac{s-1}{s(s+1)} = -\frac1s + \frac{2}{s+1}$, jadi $s(t) = (2e^{-t} - 1)u(t)$. Mulai di $+1$ lalu berakhir di $-1$: awalnya bergerak ke **arah yang salah**. Itu tanda nol di setengah bidang kanan, dan mobil yang mundur sambil belok berperilaku begini. ¦ Step response: $\frac{s-1}{s(s+1)} = -\frac1s + \frac{2}{s+1}$, so $s(t) = (2e^{-t} - 1)u(t)$. It starts at $+1$ and ends at $-1$: at first it goes the **wrong way**. That is the mark of a right-half-plane zero, and a car reversing around a corner behaves like this.
. Inversnya $\frac{s+1}{s-1} = 1 + \frac{2}{s-1}$. Stabil berarti ROC di kiri 1: $g(t) = \delta(t) - 2e^{t}u(-t)$. Nggak kausal. Jadi distorsi fase dari nol kanan nggak bisa dibatalkan secara waktu nyata. ¦ The inverse is $\frac{s+1}{s-1} = 1 + \frac{2}{s-1}$. Stable means the ROC is left of 1: $g(t) = \delta(t) - 2e^{t}u(-t)$. Not causal. So phase distortion from a right-half-plane zero cannot be undone in real time.
}
{ Teorema nilai akhir bilang $\lim_{t\to\infty}y(t) = \lim_{s\to0}sY(s)$. Buktikan, lalu cari apa yang salah untuk $Y = \frac{1}{s^2+1}$. ¦ The final value theorem says $\lim_{t\to\infty}y(t) = \lim_{s\to0}sY(s)$. Prove it, then find what goes wrong for $Y = \frac{1}{s^2+1}$.
. Dari sifat turunan satu sisi, $sY(s) - y(0^+) = \int_{0^+}^{\infty}y'(t)e^{-st}dt$. Kalau $y'$ terintegralkan mutlak, limit $s \to 0$ boleh masuk: $\int y'dt = y(\infty) - y(0^+)$. $\blacksquare$ ¦ From the one-sided derivative property, $sY(s) - y(0^+) = \int_{0^+}^{\infty}y'(t)e^{-st}dt$. If $y'$ is absolutely integrable, the limit $s \to 0$ may move inside: $\int y'dt = y(\infty) - y(0^+)$. $\blacksquare$
. $Y = \frac{1}{s^2+1}$ berarti $y = \sin t$. Rumusnya memberi 0, padahal limitnya nggak ada. Asumsinya gagal karena $\cos t$ nggak terintegralkan mutlak. Untuk $Y = \frac{1}{s-1}$ rumusnya juga memberi 0, padahal $y$ meledak. ¦ $Y = \frac{1}{s^2+1}$ means $y = \sin t$. The formula gives 0, but the limit does not exist. The assumption fails because $\cos t$ is not absolutely integrable. For $Y = \frac{1}{s-1}$ the formula also gives 0, although $y$ explodes.
. Jadi periksa dulu: semua kutub $sY(s)$ harus di setengah bidang **kiri**. Teorema ini nggak pernah memberi tahu kamu bahwa limitnya ada. ¦ So check first: all poles of $sY(s)$ must be in the **left** half-plane. The theorem never tells you that the limit exists.
}
{ Diketahui $h$ real, kausal, dan stabil, dan $H(s)$ rasional dengan tepat dua kutub dan satu nol berhingga. Masukan $x = 1$ memberi $y = 0$. Untuk masukan $u(t)$, $y(t)$ terintegralkan mutlak. $h(0^+) = 4$. Salah satu kutubnya $-1 + 3j$. Cari $H(s)$. ¦ Given: $h$ is real, causal and stable, and $H(s)$ is rational with exactly two poles and one finite zero. The input $x = 1$ gives $y = 0$. For the input $u(t)$ the output is absolutely integrable. $h(0^+) = 4$. One of the poles is $-1 + 3j$. Find $H(s)$.
. $h$ real berarti kutubnya berpasangan konjugat: $-1 \pm 3j$, penyebut $s^2 + 2s + 10$. ¦ $h$ real means the poles come in a conjugate pair: $-1 \pm 3j$, denominator $s^2 + 2s + 10$.
. $x = 1 = e^{0t}$ adalah fungsi eigen, jadi $H(0) = 0$: nolnya di $s = 0$. Fakta ketiga cocok: $\frac{H(s)}{s}$ nggak punya kutub di 0. ¦ $x = 1 = e^{0t}$ is an eigenfunction, so $H(0) = 0$: the zero is at $s = 0$. The third fact agrees: $\frac{H(s)}{s}$ has no pole at 0.
. Jadi $H = \frac{Ks}{s^2+2s+10}$. Teorema nilai awal: $h(0^+) = \lim_{s\to\infty}sH(s) = K = 4$. ¦ So $H = \frac{Ks}{s^2+2s+10}$. Initial value theorem: $h(0^+) = \lim_{s\to\infty}sH(s) = K = 4$.
= H(s) = \frac{4s}{s^2+2s+10}, \qquad h(t) = 4e^{-t}\left(\cos3t - \tfrac13\sin3t\right)u(t)
. Ini filter band-pass RLC dengan puncak di $\omega = \sqrt{10}$. ¦ This is an RLC band-pass filter with its peak at $\omega = \sqrt{10}$.
}
? $X(s) = \frac{1}{s+3}$ dengan ROC $\mathrm{Re}\{s\} < -3$. Apa $x(t)$? ¦ $X(s) = \frac{1}{s+3}$ with ROC $\mathrm{Re}\{s\} < -3$. What is $x(t)$?
+ $-e^{-3t}u(-t)$
- $e^{-3t}u(t)$
- $e^{-3t}u(-t)$
- $-e^{3t}u(-t)$
^ ROC di kiri kutub berarti sinyal sisi kiri, dengan tanda minus. ¦ An ROC to the left of the pole means a left-sided signal, with a minus sign.
? Kutub di $-2$ dan $+1$. Sistemnya diketahui stabil. Maka... ¦ Poles at $-2$ and $+1$. The system is known to be stable. Then...
+ Nggak kausal ¦ It is not causal
- Kausal ¦ It is causal
- ROC-nya $\mathrm{Re}\{s\} > 1$ ¦ Its ROC is $\mathrm{Re}\{s\} > 1$
- Mustahil ada sistem seperti itu ¦ No such system can exist
^ ROC harus memuat sumbu $j\omega$, jadi $-2 < \mathrm{Re}\{s\} < 1$: dua sisi. ¦ The ROC must contain the $j\omega$ axis, so $-2 < \mathrm{Re}\{s\} < 1$: two-sided.
? $x(t)$ punya durasi terbatas dan terintegralkan. ROC-nya? ¦ $x(t)$ has finite duration and is integrable. Its ROC?
+ Seluruh bidang $s$ ¦ The entire $s$-plane
- Hanya sumbu $j\omega$ ¦ Only the $j\omega$ axis
- $\mathrm{Re}\{s\} > 0$
- Nggak ada ¦ None
^ Di selang berhingga $e^{-\sigma t}$ selalu terbatas. ¦ On a finite interval $e^{-\sigma t}$ is always bounded.
? $Y(s) = \frac{10}{s(s+2)(s+5)}$ kausal. Berapa $y(\infty)$? ¦ $Y(s) = \frac{10}{s(s+2)(s+5)}$, causal. What is $y(\infty)$?
+ 1
- 10
- 0
- 5
^ $\lim_{s\to0}\frac{10}{(s+2)(s+5)} = 1$, dan kutub sisanya di kiri. ¦ $\lim_{s\to0}\frac{10}{(s+2)(s+5)} = 1$, and the remaining poles are on the left.
? Kutub di $-0.1 \pm 10j$, tanpa nol. Apa bentuk $|H(j\omega)|$? ¦ Poles at $-0.1 \pm 10j$, no zeros. What does $|H(j\omega)|$ look like?
+ Puncak tajam di dekat $\omega = 10$ ¦ A sharp peak near $\omega = 10$
- Puncak lebar di $\omega = 0$ ¦ A broad peak at $\omega = 0$
- Datar ¦ Flat
- Nol di $\omega = 10$ ¦ A zero at $\omega = 10$
^ Jarak ke kutub paling kecil, 0.1, di $\omega = 10$. $Q \approx \frac{10}{0.2} = 50$. ¦ The distance to the pole is smallest, 0.1, at $\omega = 10$. $Q \approx \frac{10}{0.2} = 50$.
? $x_1$ punya ROC $\mathrm{Re}\{s\} > -1$, $x_2$ punya $\mathrm{Re}\{s\} < -2$. Transformasi $x_1 + x_2$... ¦ $x_1$ has ROC $\mathrm{Re}\{s\} > -1$, $x_2$ has $\mathrm{Re}\{s\} < -2$. The transform of $x_1 + x_2$...
+ Nggak ada, karena ROC-nya nggak beririsan ¦ Does not exist, because the ROCs do not meet
- Punya ROC $-2 < \mathrm{Re}\{s\} < -1$ ¦ Has ROC $-2 < \mathrm{Re}\{s\} < -1$
- Punya ROC seluruh bidang ¦ Has the whole plane as ROC
- Punya ROC $\mathrm{Re}\{s\} > -1$ ¦ Has ROC $\mathrm{Re}\{s\} > -1$
^ Nggak ada $s$ yang membuat keduanya konvergen. ¦ No $s$ makes both converge.
`),

lesson('transformasi-z', 'laplacez', 'Transformasi Z ¦ The Z-transform', 'Laplace untuk barisan: lingkaran satuan menggantikan sumbu jω. ¦ Laplace for sequences: the unit circle takes the place of the jω axis.', String.raw`
= X(z) = \sum_{n=-\infty}^{\infty}x[n]\,z^{-n}
. Tulis $z = re^{j\omega}$ dan terlihat bahwa ini DTFT dari $x[n]r^{-n}$: diredam dulu, lalu Fourier. Persis hubungan Laplace dengan Fourier. Untuk $r = 1$, di **lingkaran satuan**, $X(z)$ adalah DTFT. ¦ Write $z = re^{j\omega}$ and you see the DTFT of $x[n]r^{-n}$: damp first, then Fourier. Exactly how Laplace relates to Fourier. For $r = 1$, on the **unit circle**, $X(z)$ is the DTFT.
# Dari bidang s ke bidang z ¦ From the s-plane to the z-plane
{! Kalau $x[n] = x_c(nT)$, transformasi Z dari $x$ adalah transformasi Laplace dari $x_p(t) = \sum x_c(nT)\delta(t-nT)$ dengan $z = e^{sT}$. ¦ If $x[n] = x_c(nT)$, the Z-transform of $x$ is the Laplace transform of $x_p(t) = \sum x_c(nT)\delta(t-nT)$ with $z = e^{sT}$.
. **Asumsi:** integral dan jumlah boleh ditukar di dalam ROC. ¦ **Assumption:** integral and sum may be swapped inside the ROC.
= X_p(s) = \int\sum_nx_c(nT)\,\delta(t-nT)\,e^{-st}dt = \sum_nx_c(nT)\,e^{-snT} = X(z)\Big|_{z=e^{sT}} \qquad\blacksquare
. Dengan $s = \sigma + j\Omega$: $|z| = e^{\sigma T}$ dan $\angle z = \Omega T$. Jadi: ¦ With $s = \sigma + j\Omega$: $|z| = e^{\sigma T}$ and $\angle z = \Omega T$. So:
* sumbu $j\Omega$ menjadi lingkaran satuan, setengah bidang kiri menjadi bagian dalamnya, ¦ the $j\Omega$ axis becomes the unit circle, and the left half-plane becomes its inside,
* garis tegak menjadi lingkaran, jadi ROC pita menjadi ROC **cincin**. ¦ vertical lines become circles, so strip ROCs become **ring** ROCs.
. **Batas berlakunya:** pemetaannya nggak satu-satu. $s$ dan $s + j2\pi/T$ jatuh di $z$ yang sama. Itu aliasing, dilihat dari sisi lain. ¦ **Where it stops:** the map is not one-to-one. $s$ and $s + j2\pi/T$ land on the same $z$. That is aliasing seen from another side.
}
| Bidang s ¦ s-plane | Bidang z ¦ z-plane
| $\frac{1}{s+a}$, $\mathrm{Re}\{s\} > -a$ | $\frac{1}{1-az^{-1}}$, $|z| > |a|$
| Stabil: ROC memuat sumbu $j\omega$ ¦ Stable: ROC contains the $j\omega$ axis | Stabil: ROC memuat $|z| = 1$ ¦ Stable: ROC contains $|z| = 1$
| Kausal dan stabil: kutub di kiri ¦ Causal and stable: poles on the left | Kausal dan stabil: kutub di dalam lingkaran satuan ¦ Causal and stable: poles inside the unit circle
| Integrator $\frac1s$ ¦ Integrator $\frac1s$ | Akumulator $\frac{1}{1-z^{-1}}$ ¦ Accumulator $\frac{1}{1-z^{-1}}$
| Turunan: kalikan $s$ ¦ Derivative: multiply by $s$ | Tunda satu: kalikan $z^{-1}$ ¦ Unit delay: multiply by $z^{-1}$
. Sama seperti Laplace, $a^nu[n]$ dan $-a^nu[-n-1]$ punya rumus yang sama, $\frac{1}{1-az^{-1}}$. ROC-nya $|z| > |a|$ dan $|z| < |a|$. ¦ Just as with Laplace, $a^nu[n]$ and $-a^nu[-n-1]$ share the formula $\frac{1}{1-az^{-1}}$. Their ROCs are $|z| > |a|$ and $|z| < |a|$.
& kutub-z Sepasang kutub $re^{\pm j\theta}$ dengan $\theta = \pi/4$. Geser $r$: makin dekat ke lingkaran satuan, makin tajam puncaknya dan makin lama berdengungnya. ¦ A pole pair $re^{\pm j\theta}$ with $\theta = \pi/4$. Move $r$: the closer to the unit circle, the sharper the peak and the longer the ringing.
# Kembali ke waktu ¦ Back to time
{! $x[n] = \frac{1}{2\pi j}\oint_CX(z)\,z^{n-1}dz$, dengan $C$ lingkaran di dalam ROC. Untuk $X$ rasional hasilnya jumlah residu. ¦ $x[n] = \frac{1}{2\pi j}\oint_CX(z)\,z^{n-1}dz$, where $C$ is a circle in the ROC. For rational $X$ this is a sum of residues.
. **Asumsi:** $C$ berpusat di 0, berjari-jari $r$ di dalam ROC, ditempuh berlawanan arah jarum jam. ¦ **Assumption:** $C$ is centred at 0 with radius $r$ inside the ROC, traversed counterclockwise.
. $X(re^{j\omega})$ adalah DTFT dari $x[n]r^{-n}$. Pakai DTFT balik: ¦ $X(re^{j\omega})$ is the DTFT of $x[n]r^{-n}$. Use the inverse DTFT:
= x[n] = r^n\cdot\frac{1}{2\pi}\int_{2\pi}X(re^{j\omega})e^{j\omega n}d\omega = \frac{1}{2\pi}\int_{2\pi}X(z)\,z^nd\omega, \qquad z = re^{j\omega}
. $dz = jz\,d\omega$, jadi $d\omega = \frac{dz}{jz}$, dan rumusnya keluar. Teorema residu Cauchy mengubahnya jadi $\sum\mathrm{Res}\left[X(z)z^{n-1}\right]$ di semua kutub **di dalam** $C$. $\blacksquare$ ¦ $dz = jz\,d\omega$, so $d\omega = \frac{dz}{jz}$, and the formula follows. Cauchy's residue theorem turns it into $\sum\mathrm{Res}\left[X(z)z^{n-1}\right]$ over all poles **inside** $C$. $\blacksquare$
. **Batas berlakunya:** untuk $n < 0$ faktor $z^{n-1}$ menambah kutub di $z = 0$. Lebih mudah menghitung residu di **luar** $C$ dengan tanda minus. ¦ **Where it stops:** for $n < 0$ the factor $z^{n-1}$ adds a pole at $z = 0$. It is easier to take the residues **outside** $C$ with a minus sign.
}
{= Cari $x[n]$ untuk $X(z) = \frac{1}{(1-\frac12z^{-1})(1-2z^{-1})}$ kalau sistemnya stabil, dengan dua cara. ¦ Find $x[n]$ for $X(z) = \frac{1}{(1-\frac12z^{-1})(1-2z^{-1})}$ if the system is stable, in two ways.
. **Pecahan parsial** dalam $z^{-1}$: $X = \frac{-1/3}{1-\frac12z^{-1}} + \frac{4/3}{1-2z^{-1}}$. Stabil berarti ROC $\tfrac12 < |z| < 2$, jadi suku pertama sisi kanan dan suku kedua sisi kiri: ¦ **Partial fractions** in $z^{-1}$: $X = \frac{-1/3}{1-\frac12z^{-1}} + \frac{4/3}{1-2z^{-1}}$. Stable means the ROC is $\tfrac12 < |z| < 2$, so the first term is right-sided and the second left-sided:
= x[n] = -\tfrac13\left(\tfrac12\right)^nu[n] - \tfrac43\,2^nu[-n-1]
. **Residu** untuk $n \ge 0$: $X z^{n-1} = \frac{z^{n+1}}{(z-\frac12)(z-2)}$, dan di dalam lingkaran satuan hanya ada $z = \tfrac12$: $\frac{(1/2)^{n+1}}{1/2 - 2} = -\tfrac13(\tfrac12)^n$ ✓. Untuk $n < 0$ pakai kutub luar $z = 2$ dengan tanda minus: $-\frac{2^{n+1}}{3/2} = -\tfrac43\,2^n$ ✓. ¦ **Residues** for $n \ge 0$: $X z^{n-1} = \frac{z^{n+1}}{(z-\frac12)(z-2)}$, and inside the unit circle there is only $z = \tfrac12$: $\frac{(1/2)^{n+1}}{1/2 - 2} = -\tfrac13(\tfrac12)^n$ ✓. For $n < 0$ use the outer pole $z = 2$ with a minus sign: $-\frac{2^{n+1}}{3/2} = -\tfrac43\,2^n$ ✓.
}
# Persamaan beda dan kutub ¦ Difference equations and poles
. Tunda $n_0$ menjadi $z^{-n_0}$, jadi persamaan beda langsung terbaca: ¦ A delay of $n_0$ becomes $z^{-n_0}$, so a difference equation can be read off directly:
= \sum_ka_ky[n-k] = \sum_kb_kx[n-k] \quad\Rightarrow\quad H(z) = \frac{\sum_kb_kz^{-k}}{\sum_ka_kz^{-k}}
{= Perbaiki filter pembuang 50 Hz di materi 10 dengan kutub di $0.95e^{\pm j\omega_0}$, $\omega_0 = 0.2\pi$. Tulis programnya, dan hitung penguatan di 0 Hz, 40 Hz, dan 50 Hz ($f_s = 500$ Hz). ¦ Improve the 50 Hz notch from lesson 10 with poles at $0.95e^{\pm j\omega_0}$, $\omega_0 = 0.2\pi$. Write the program, and find the gain at 0 Hz, 40 Hz and 50 Hz ($f_s = 500$ Hz).
= H(z) = \frac{1 - 2\cos\omega_0z^{-1} + z^{-2}}{1 - 2(0.95)\cos\omega_0z^{-1} + 0.95^2z^{-2}} = \frac{1 - 1.6180z^{-1} + z^{-2}}{1 - 1.5371z^{-1} + 0.9025z^{-2}}
_ y[n] = 1.5371*y[n-1] - 0.9025*y[n-2] + x[n] - 1.6180*x[n-1] + x[n-2]
. Di 0 Hz: $\frac{0.3820}{0.3654} = 1.045$. Di 50 Hz: tepat 0. Di 40 Hz ($z = e^{j0.16\pi}$): 0.973. Tanpa kutub, penguatan relatif di 40 Hz hanya $\frac{0.1346}{0.3820} = 0.352$. ¦ At 0 Hz: $\frac{0.3820}{0.3654} = 1.045$. At 50 Hz: exactly 0. At 40 Hz ($z = e^{j0.16\pi}$): 0.973. Without the poles the relative gain at 40 Hz was only $\frac{0.1346}{0.3820} = 0.352$.
. Kutub di dekat nol membatalkan efeknya di mana-mana kecuali tepat di $\omega_0$. Lebar takiknya kira-kira $2(1-r) = 0.1$ rad, sekitar 8 Hz. Harganya: transien yang bertahan $\frac{1}{1-r} = 20$ sampel. ¦ A pole near each zero cancels its effect everywhere except right at $\omega_0$. The notch width is about $2(1-r) = 0.1$ rad, around 8 Hz. The price: a transient lasting $\frac{1}{1-r} = 20$ samples.
}
# Tantangan ¦ Challenges
{ Hitung $\displaystyle\sum_{n=0}^{\infty}n^2\left(\tfrac13\right)^n$ dengan transformasi Z. ¦ Evaluate $\displaystyle\sum_{n=0}^{\infty}n^2\left(\tfrac13\right)^n$ with the Z-transform.
. $n\,x[n] \leftrightarrow -z\frac{dX}{dz}$, karena $\frac{d}{dz}z^{-n} = -nz^{-n-1}$. Mulai dari $a^nu[n] \leftrightarrow \frac{z}{z-a}$: ¦ $n\,x[n] \leftrightarrow -z\frac{dX}{dz}$, because $\frac{d}{dz}z^{-n} = -nz^{-n-1}$. Start from $a^nu[n] \leftrightarrow \frac{z}{z-a}$:
= n\,a^n \leftrightarrow \frac{az}{(z-a)^2} \qquad n^2a^n \leftrightarrow \frac{az(z+a)}{(z-a)^3}
. Jumlahnya adalah nilai di $z = 1$, yang ada di ROC $|z| > \tfrac13$: $\frac{\frac13\cdot\frac43}{(\frac23)^3} = \frac{4/9}{8/27} = \tfrac32$. ¦ The sum is the value at $z = 1$, which lies in the ROC $|z| > \tfrac13$: $\frac{\frac13\cdot\frac43}{(\frac23)^3} = \frac{4/9}{8/27} = \tfrac32$.
}
{ Buktikan bahwa $H(z) = \frac{z^{-1} - a^*}{1 - az^{-1}}$ punya $|H(e^{j\omega})| = 1$ untuk semua $\omega$, dan tunjukkan bahwa setiap $H$ rasional yang stabil dan kausal terurai jadi fase minimum kali all-pass. ¦ Prove that $H(z) = \frac{z^{-1} - a^*}{1 - az^{-1}}$ has $|H(e^{j\omega})| = 1$ for all $\omega$, and show that every stable, causal rational $H$ splits into minimum phase times all-pass.
. Di lingkaran satuan keluarkan $e^{-j\omega}$ dari pembilang: $e^{-j\omega}(1 - a^*e^{j\omega})$. Yang di kurung adalah konjugat dari penyebut $1 - ae^{-j\omega}$, jadi besarnya sama. $\blacksquare$ ¦ On the unit circle pull $e^{-j\omega}$ out of the numerator: $e^{-j\omega}(1 - a^*e^{j\omega})$. The bracket is the conjugate of the denominator $1 - ae^{-j\omega}$, so the magnitudes are equal. $\blacksquare$
. Kalau $H$ punya nol $z_0$ di luar lingkaran satuan, tulis $a = 1/z_0^*$, yang ada di dalam. Faktor $z^{-1} - a^* = (1 - az^{-1})\cdot\frac{z^{-1}-a^*}{1-az^{-1}}$: nolnya dipindah ke dalam, ke titik cermin $1/z_0^*$, dan sisanya all-pass. Ulangi untuk semua nol di luar. $\blacksquare$ ¦ If $H$ has a zero $z_0$ outside the unit circle, set $a = 1/z_0^*$, which is inside. The factor $z^{-1} - a^* = (1 - az^{-1})\cdot\frac{z^{-1}-a^*}{1-az^{-1}}$: the zero moves inside, to the mirror point $1/z_0^*$, and the rest is all-pass. Repeat for every zero outside. $\blacksquare$
. Bagian fase minimum punya invers yang stabil dan kausal. Jadi ekualiser bisa memperbaiki **besarnya** dengan sempurna, dan yang tersisa hanya distorsi fase. ¦ The minimum-phase part has a stable, causal inverse. So an equaliser can fix the **magnitude** perfectly, leaving only phase distortion.
}
{ Koin seimbang dilempar sampai muncul dua sisi gambar berturut-turut. Pakai transformasi Z untuk mencari peluang berhenti di lemparan ke-$n$ dan rata-rata jumlah lemparannya. ¦ A fair coin is tossed until two heads appear in a row. Use the Z-transform to find the probability of stopping at toss $n$ and the mean number of tosses.
. Misalkan $p[n]$ peluang berhenti tepat di $n$. Lihat awal yang gagal: angka dulu (peluang $\tfrac12$, mulai lagi setelah 1 lemparan), atau gambar lalu angka ($\tfrac14$, mulai lagi setelah 2). Jadi $p[n] = \tfrac12p[n-1] + \tfrac14p[n-2] + \tfrac14\delta[n-2]$. ¦ Let $p[n]$ be the probability of stopping exactly at $n$. Look at failed starts: tails first (probability $\tfrac12$, start again after 1 toss), or heads then tails ($\tfrac14$, start again after 2). So $p[n] = \tfrac12p[n-1] + \tfrac14p[n-2] + \tfrac14\delta[n-2]$.
= P(z) = \frac{\frac14z^{-2}}{1 - \frac12z^{-1} - \frac14z^{-2}}
. $P(1) = \frac{1/4}{1/4} = 1$: pasti berhenti. ✓ Kutubnya $\frac{1\pm\sqrt5}{4}$, dan $p[n] = F_{n-1}/2^n$ dengan $F$ bilangan Fibonacci. ¦ $P(1) = \frac{1/4}{1/4} = 1$: it certainly stops. ✓ The poles are $\frac{1\pm\sqrt5}{4}$, and $p[n] = F_{n-1}/2^n$ with $F$ the Fibonacci numbers.
. Rata-ratanya $\sum n\,p[n] = -zP'(z)|_{z=1}$. Dengan $w = z^{-1}$, $P = \frac{w^2}{4 - 2w - w^2}$ dan $\frac{dP}{dw} = \frac{2w(4-2w-w^2) + w^2(2+2w)}{(4-2w-w^2)^2} = \frac{2 + 4}{1} = 6$ di $w = 1$. Rata-ratanya **6** lemparan. ¦ The mean is $\sum n\,p[n] = -zP'(z)|_{z=1}$. With $w = z^{-1}$, $P = \frac{w^2}{4 - 2w - w^2}$ and $\frac{dP}{dw} = \frac{2w(4-2w-w^2) + w^2(2+2w)}{(4-2w-w^2)^2} = \frac{2 + 4}{1} = 6$ at $w = 1$. The mean is **6** tosses.
}
? $H(z) = \frac{1}{1 - 1.2z^{-1} + 0.72z^{-2}}$ kausal. Stabil? ¦ $H(z) = \frac{1}{1 - 1.2z^{-1} + 0.72z^{-2}}$, causal. Is it stable?
+ Ya, $|p| = \sqrt{0.72}$ ¦ Yes, $|p| = \sqrt{0.72}$
- Nggak, karena $1.2 > 1$ ¦ No, because $1.2 > 1$
- Nggak, kutubnya di luar ¦ No, the poles are outside
- Tepat di batas ¦ Exactly on the edge
^ Kutubnya $0.6 \pm 0.6j$. Hasil kali pasangan konjugat adalah $|p|^2 = 0.72$. ¦ The poles are $0.6 \pm 0.6j$. The product of a conjugate pair is $|p|^2 = 0.72$.
? Kutub kontinu di $s = -100$ disampel dengan $T = 10$ ms. Di mana kutub $z$-nya? ¦ A continuous pole at $s = -100$ is sampled with $T = 10$ ms. Where is the pole in $z$?
+ $e^{-1} \approx 0.368$
- $-1$
- $0$
- $0.99$
^ $z = e^{sT}$.
? $X(z) = 2 + 3z^{-1} - z^{-3}$. Apa $x[3]$? ¦ $X(z) = 2 + 3z^{-1} - z^{-3}$. What is $x[3]$?
+ $-1$
- $3$
- $2$
- $0$
^ Koefisien $z^{-n}$ adalah $x[n]$, dan suku $z^{-2}$ nggak ada. ¦ The coefficient of $z^{-n}$ is $x[n]$, and there is no $z^{-2}$ term.
? ROC $\tfrac12 < |z| < 3$. Sinyalnya... ¦ The ROC is $\tfrac12 < |z| < 3$. The signal is...
+ Dua sisi dan stabil ¦ Two-sided and stable
- Kausal dan stabil ¦ Causal and stable
- Sisi kiri ¦ Left-sided
- Dua sisi dan nggak stabil ¦ Two-sided and unstable
^ Cincin berarti dua sisi, dan lingkaran satuan ada di dalamnya. ¦ A ring means two-sided, and the unit circle is inside it.
? Semua kutub sebuah filter FIR kausal ada di... ¦ All poles of a causal FIR filter are at...
+ $z = 0$
- $z = \infty$
- Lingkaran satuan ¦ The unit circle
- Di mana saja ¦ Anywhere
^ $H = \sum_0^Mb_kz^{-k} = z^{-M}(\dots)$. Itu sebabnya FIR selalu stabil. ¦ $H = \sum_0^Mb_kz^{-k} = z^{-M}(\dots)$. That is why an FIR filter is always stable.
? Kutub di $0.99e^{\pm j\pi/3}$ dengan $f_s = 6$ kHz. Filter ini menonjolkan frekuensi... ¦ Poles at $0.99e^{\pm j\pi/3}$ with $f_s = 6$ kHz. This filter boosts...
+ 1 kHz
- 2 kHz
- 3 kHz
- 500 Hz
^ $\frac{\pi/3}{2\pi}\cdot6000 = 1000$ Hz. ¦ $\frac{\pi/3}{2\pi}\cdot6000 = 1000$ Hz.
`),

lesson('butterworth', 'laplacez', 'Butterworth dan pemetaan ke diskrit ¦ Butterworth and mapping to discrete time', 'Dari spesifikasi ke koefisien: orde, letak kutub, transformasi bilinear, sampai program yang jalan. ¦ From a specification to coefficients: order, pole positions, the bilinear transform, and a running program.', String.raw`
. Materi 10 membuktikan filter ideal mustahil. Jadi pertanyaannya diganti: dengan $N$ kutub, seberapa dekat kita bisa? Jawabannya bergantung pada arti "dekat". Stephen Butterworth memilih di tahun 1930: serata mungkin di $\omega = 0$. ¦ Lesson 10 proved that the ideal filter is impossible. So the question changes: with $N$ poles, how close can we get? The answer depends on what "close" means. In 1930 Stephen Butterworth chose: as flat as possible at $\omega = 0$.
= |H(j\omega)|^2 = \frac{1}{1 + (\omega/\omega_c)^{2N}}
. Berapa pun $N$-nya, penguatan di $\omega_c$ selalu $-3$ dB. Jauh di atasnya turun $20N$ dB per dekade. ¦ Whatever $N$ is, the gain at $\omega_c$ is always $-3$ dB. Far above it falls $20N$ dB per decade.
& butterworth Naikkan orde $N$: makin tajam, tapi respons tangganya makin berdering dan makin terlambat. ¦ Raise the order $N$: sharper, but the step response rings more and arrives later.
# Kenapa bentuk itu ¦ Why that shape
{! Di antara semua $|H|^2 = \frac{1}{1 + P(\omega^2)}$ dengan $P$ polinom berderajat $N$ dan $P(0) = 0$, Butterworth yang paling datar di 0: turunan pertama sampai ke-$(2N-1)$ semuanya nol. ¦ Among all $|H|^2 = \frac{1}{1 + P(\omega^2)}$ with $P$ a polynomial of degree $N$ and $P(0) = 0$, Butterworth is the flattest at 0: derivatives one through $2N-1$ all vanish.
. **Asumsi:** filter tanpa nol berhingga (semua nol di tak hingga), dengan $|H(0)| = 1$. ¦ **Assumption:** a filter with no finite zeros (all at infinity) and $|H(0)| = 1$.
. Tulis $P(\omega^2) = c_1\omega^2 + c_2\omega^4 + \dots + c_N\omega^{2N}$. Deret Taylor di sekitar 0: $|H|^2 = 1 - P + P^2 - \dots$ ¦ Write $P(\omega^2) = c_1\omega^2 + c_2\omega^4 + \dots + c_N\omega^{2N}$. Taylor series around 0: $|H|^2 = 1 - P + P^2 - \dots$
. Kalau $c_m$ koefisien bukan nol yang pertama, suku pertama setelah 1 adalah $-c_m\omega^{2m}$, jadi turunan ke-$2m$ nggak nol. Membuat sebanyak mungkin turunan nol berarti $m = N$, yaitu $c_1 = \dots = c_{N-1} = 0$. Sisanya $P = c_N\omega^{2N}$, dan syarat $-3$ dB di $\omega_c$ memberi $c_N = \omega_c^{-2N}$. $\blacksquare$ ¦ If $c_m$ is the first nonzero coefficient, the first term after 1 is $-c_m\omega^{2m}$, so derivative number $2m$ is nonzero. Making as many derivatives vanish as possible means $m = N$, that is, $c_1 = \dots = c_{N-1} = 0$. What remains is $P = c_N\omega^{2N}$, and $-3$ dB at $\omega_c$ gives $c_N = \omega_c^{-2N}$. $\blacksquare$
. **Batas berlakunya:** paling datar di satu titik bukan berarti paling tajam. Filter Chebyshev membolehkan riak kecil di seluruh pita lolos dan butuh orde lebih rendah untuk spesifikasi yang sama. ¦ **Where it stops:** flattest at one point is not the same as sharpest. A Chebyshev filter allows a small ripple across the passband and needs a lower order for the same specification.
}
# Letak kutub ¦ Where the poles are
{! Kutub Butterworth kausal dan stabil adalah $s_k = \omega_c\,e^{j\pi\frac{2k+N-1}{2N}}$, $k = 1, \dots, N$: tersebar merata di setengah lingkaran kiri. ¦ The poles of the causal, stable Butterworth filter are $s_k = \omega_c\,e^{j\pi\frac{2k+N-1}{2N}}$, $k = 1, \dots, N$: spread evenly over the left half of a circle.
. **Asumsi:** $h$ real, jadi $|H(j\omega)|^2 = H(s)H(-s)$ di $s = j\omega$. ¦ **Assumption:** $h$ real, so $|H(j\omega)|^2 = H(s)H(-s)$ at $s = j\omega$.
. Ganti $\omega = s/j$: $H(s)H(-s) = \frac{1}{1 + (s/j\omega_c)^{2N}}$. Kutubnya memenuhi $(s/j\omega_c)^{2N} = -1 = e^{j\pi(2k-1)}$, jadi ¦ Substitute $\omega = s/j$: $H(s)H(-s) = \frac{1}{1 + (s/j\omega_c)^{2N}}$. The poles satisfy $(s/j\omega_c)^{2N} = -1 = e^{j\pi(2k-1)}$, so
= s_k = \omega_c\,e^{j\pi/2}\,e^{j\pi\frac{2k-1}{2N}} = \omega_c\,e^{j\pi\frac{2k+N-1}{2N}}, \qquad k = 1, \dots, 2N
. Semuanya $2N$ titik berjarak sudut $\pi/N$. Nggak ada yang jatuh di sumbu $j\omega$, karena di sana $1 + (\omega/\omega_c)^{2N} > 0$. Kalau $s$ kutub, $-s$ juga, jadi tepat setengahnya di kiri. Beri yang kiri ke $H(s)$ supaya stabil. $\blacksquare$ ¦ There are $2N$ points spaced by the angle $\pi/N$. None falls on the $j\omega$ axis, because there $1 + (\omega/\omega_c)^{2N} > 0$. If $s$ is a pole so is $-s$, so exactly half are on the left. Give the left ones to $H(s)$ for stability. $\blacksquare$
. **Batas berlakunya:** memberi sebagian kutub kanan ke $H$ memberi $|H|$ yang sama tapi nggak stabil. Besarnya saja nggak menentukan filter. ¦ **Where it stops:** giving some right-half poles to $H$ yields the same $|H|$ but an unstable filter. Magnitude alone does not determine a filter.
}
. Untuk $N = 2$: kutub di $\omega_ce^{\pm j135°}$, jadi $H = \frac{\omega_c^2}{s^2 + \sqrt2\,\omega_cs + \omega_c^2}$, yaitu $Q = \frac{1}{\sqrt2}$. Itu angka yang muncul di materi Filter aktif. ¦ For $N = 2$: poles at $\omega_ce^{\pm j135°}$, so $H = \frac{\omega_c^2}{s^2 + \sqrt2\,\omega_cs + \omega_c^2}$, that is, $Q = \frac{1}{\sqrt2}$. This is the number that appears in the Active filters lesson.
{= Rancang low-pass: redaman paling besar 1 dB sampai 1 kHz, minimal 30 dB mulai 3 kHz. Cari $N$ dan $f_c$. ¦ Design a low-pass: at most 1 dB of loss up to 1 kHz, at least 30 dB from 3 kHz. Find $N$ and $f_c$.
. Dari $1 + (f/f_c)^{2N} = 10^{A/10}$: $(1/f_c)^{2N} = 10^{0.1} - 1 = 0.2589$ dan $(3/f_c)^{2N} = 10^3 - 1 = 999$. Bagi keduanya: ¦ From $1 + (f/f_c)^{2N} = 10^{A/10}$: $(1/f_c)^{2N} = 10^{0.1} - 1 = 0.2589$ and $(3/f_c)^{2N} = 10^3 - 1 = 999$. Divide:
= N \ge \frac{\ln(999/0.2589)}{2\ln3} = \frac{8.258}{2.197} = 3.76 \quad\Rightarrow\quad N = 4
. Orde bulat meninggalkan kelonggaran. Penuhi tepi pita lolos tepat: $f_c = \frac{1\,\text{kHz}}{0.2589^{1/8}} = 1.184$ kHz. Redaman di 3 kHz jadi $10\log_{10}\left(1 + 2.534^8\right) = 32.3$ dB, lebih baik dari yang diminta. ¦ A whole-number order leaves slack. Meet the passband edge exactly: $f_c = \frac{1\,\text{kHz}}{0.2589^{1/8}} = 1.184$ kHz. The attenuation at 3 kHz becomes $10\log_{10}\left(1 + 2.534^8\right) = 32.3$ dB, better than required.
}
# Transformasi bilinear ¦ The bilinear transform
. Kita ingin filter digital dengan perilaku yang sama. Invarian impuls menderita aliasing. Transformasi bilinear mengganti $s$ langsung: ¦ We want a digital filter with the same behaviour. Impulse invariance suffers from aliasing. The bilinear transform substitutes for $s$ directly:
= s = \frac2T\,\frac{1 - z^{-1}}{1 + z^{-1}} \qquad\Longleftrightarrow\qquad z = \frac{1 + sT/2}{1 - sT/2}
. Asalnya aturan trapesium: integrator $\frac1s$ menjadi $y[n] = y[n-1] + \frac T2(x[n] + x[n-1])$. ¦ It comes from the trapezoidal rule: the integrator $\frac1s$ becomes $y[n] = y[n-1] + \frac T2(x[n] + x[n-1])$.
{! Transformasi bilinear memetakan setengah bidang kiri tepat ke dalam lingkaran satuan, dan sumbu $j\Omega$ ke lingkaran satuan satu kali, dengan $\Omega = \frac2T\tan\frac\omega2$. ¦ The bilinear transform maps the left half-plane exactly onto the inside of the unit circle, and the $j\Omega$ axis onto the unit circle once, with $\Omega = \frac2T\tan\frac\omega2$.
. **Asumsi:** $T > 0$. ¦ **Assumption:** $T > 0$.
. Tulis $q = sT/2 = a + jb$: ¦ Write $q = sT/2 = a + jb$:
= |z|^2 = \frac{(1+a)^2 + b^2}{(1-a)^2 + b^2}, \qquad |z| < 1 \iff (1+a)^2 < (1-a)^2 \iff a < 0
. Jadi filter analog stabil **selalu** menjadi filter digital stabil. Di lingkaran satuan: ¦ So a stable analogue filter **always** becomes a stable digital one. On the unit circle:
= s = \frac2T\,\frac{1 - e^{-j\omega}}{1 + e^{-j\omega}} = \frac2T\,\frac{2j\sin(\omega/2)}{2\cos(\omega/2)} = j\,\frac2T\tan\frac\omega2 \qquad\blacksquare
. **Batas berlakunya:** seluruh sumbu $\Omega$ dari 0 sampai tak hingga dijejalkan ke $0$ sampai $\pi$. Nggak ada aliasing, tapi frekuensinya **melengkung**. Bentuk yang datar per bagian (low-pass, band-pass) selamat. Fase lurus dan pendiferensial rusak. ¦ **Where it stops:** the whole $\Omega$ axis from 0 to infinity is squeezed into $0$ to $\pi$. There is no aliasing, but frequencies are **warped**. Piecewise-flat shapes (low-pass, band-pass) survive. Linear phase and differentiators do not.
}
. Karena itu frekuensi penting harus dilengkungkan dulu (**prewarping**): hitung $\Omega = \frac2T\tan\frac\omega2$ untuk tiap tepi pita, rancang filter analognya, lalu ganti $s$. Faktor $\frac2T$ selalu saling hapus, jadi boleh diambil 1. ¦ So the important frequencies must be warped first (**prewarping**): compute $\Omega = \frac2T\tan\frac\omega2$ for each band edge, design the analogue filter, then substitute for $s$. The factor $\frac2T$ always cancels, so it may be taken as 1.
{= Rancang Butterworth digital: redaman $\le 1$ dB sampai $0.2\pi$, $\ge 15$ dB mulai $0.3\pi$. Berapa ordenya, dan apa koefisien untuk orde dua dengan $f_c = 1$ kHz, $f_s = 8$ kHz? ¦ Design a digital Butterworth: loss $\le 1$ dB up to $0.2\pi$, $\ge 15$ dB from $0.3\pi$. What order is needed, and what are the coefficients of a second-order filter with $f_c = 1$ kHz, $f_s = 8$ kHz?
. Lengkungkan dengan $\frac2T = 1$: $\Omega_p = \tan0.1\pi = 0.3249$, $\Omega_s = \tan0.15\pi = 0.5095$. ¦ Prewarp with $\frac2T = 1$: $\Omega_p = \tan0.1\pi = 0.3249$, $\Omega_s = \tan0.15\pi = 0.5095$.
= N \ge \frac{\ln\frac{10^{1.5}-1}{10^{0.1}-1}}{2\ln\frac{0.5095}{0.3249}} = \frac{4.773}{0.8998} = 5.30 \quad\Rightarrow\quad N = 6
. Untuk orde dua: $K = \tan\frac{\pi f_c}{f_s} = \tan\frac\pi8 = 0.4142$. Ganti $s \to \frac{1-z^{-1}}{1+z^{-1}}$ di $\frac{K^2}{s^2+\sqrt2Ks+K^2}$, kalikan $(1+z^{-1})^2$: ¦ For second order: $K = \tan\frac{\pi f_c}{f_s} = \tan\frac\pi8 = 0.4142$. Substitute $s \to \frac{1-z^{-1}}{1+z^{-1}}$ in $\frac{K^2}{s^2+\sqrt2Ks+K^2}$ and multiply by $(1+z^{-1})^2$:
= H(z) = \frac{K^2(1+z^{-1})^2}{(1+\sqrt2K+K^2) + 2(K^2-1)z^{-1} + (1-\sqrt2K+K^2)z^{-2}} = \frac{0.09763\,(1+z^{-1})^2}{1 - 0.9428z^{-1} + 0.3333z^{-2}}
. Nol ganda di $z = -1$ datang dari nol analog di tak hingga: penguatan tepat nol di 4 kHz. ¦ The double zero at $z = -1$ comes from the analogue zeros at infinity: exactly zero gain at 4 kHz.
}
. Program ini merancang orde berapa pun dari kutubnya, lalu menguji hasilnya dengan sinus sungguhan. ¦ This program designs any order from its poles, then tests the result with real sinusoids.
$ butterworth.py
> butterworth
# Tantangan ¦ Challenges
{ Ubah low-pass jadi high-pass dengan $s \to \omega_c^2/s$. Buktikan stabilitasnya tetap, dan cari $H$ high-pass orde 3. ¦ Turn a low-pass into a high-pass with $s \to \omega_c^2/s$. Prove that stability is preserved, and find the third-order high-pass $H$.
. Kutub baru $s' = \omega_c^2/s_k = \omega_c^2s_k^*/|s_k|^2$. Bagian realnya bertanda sama dengan $s_k$, jadi kutub kiri tetap di kiri. $\blacksquare$ Untuk Butterworth $|s_k| = \omega_c$, jadi $s' = s_k^*$: himpunan kutubnya **sama persis**. ¦ The new pole is $s' = \omega_c^2/s_k = \omega_c^2s_k^*/|s_k|^2$. Its real part has the same sign as that of $s_k$, so left poles stay left. $\blacksquare$ For Butterworth $|s_k| = \omega_c$, so $s' = s_k^*$: the set of poles is **exactly the same**.
. Low-pass orde 3 dengan $\omega_c = 1$: $\frac{1}{(s+1)(s^2+s+1)}$. Ganti $s \to 1/s$ dan kalikan $s^3$: $\frac{s^3}{(s+1)(s^2+s+1)}$. Penyebutnya sama, hanya pembilangnya berubah. ¦ Third-order low-pass with $\omega_c = 1$: $\frac{1}{(s+1)(s^2+s+1)}$. Substitute $s \to 1/s$ and multiply by $s^3$: $\frac{s^3}{(s+1)(s^2+s+1)}$. Same denominator, only the numerator changes.
. Di frekuensi, $\omega \to \omega_c^2/\omega$: kurva Bode-nya dicerminkan di $\omega_c$. ¦ In frequency, $\omega \to \omega_c^2/\omega$: the Bode plot is mirrored about $\omega_c$.
}
{ Kaskade dua filter Butterworth orde 2 dengan $\omega_c$ sama **bukan** Butterworth orde 4. Buktikan, dan cari $Q$ yang benar untuk kedua bagian. ¦ Two cascaded second-order Butterworth filters with the same $\omega_c$ are **not** a fourth-order Butterworth. Prove it, and find the correct $Q$ of the two sections.
. Di $\omega_c$ masing-masing $-3$ dB, jadi kaskadenya $-6$ dB. Butterworth orde berapa pun $-3$ dB di sana. $\blacksquare$ ¦ At $\omega_c$ each is $-3$ dB, so the cascade is $-6$ dB. A Butterworth of any order is $-3$ dB there. $\blacksquare$
. Pasangan kutub di sudut $180° \pm \theta$ memberi $s^2 + 2\cos\theta\,\omega_cs + \omega_c^2$, jadi $Q = \frac{1}{2\cos\theta}$. Untuk $N = 4$, $\theta = 22.5°$ dan $67.5°$: $Q = 0.541$ dan $Q = 1.307$. ¦ A pole pair at angles $180° \pm \theta$ gives $s^2 + 2\cos\theta\,\omega_cs + \omega_c^2$, so $Q = \frac{1}{2\cos\theta}$. For $N = 4$, $\theta = 22.5°$ and $67.5°$: $Q = 0.541$ and $Q = 1.307$.
. Bagian kedua punya puncak sebesar 3.0 dB yang mengisi penurunan bagian pertama. Hasil kalinya di $\omega_c$: $0.541 \times 1.307 = 0.707$. ✓ ¦ The second section has a 3.0 dB peak that fills in the droop of the first. Their product at $\omega_c$: $0.541 \times 1.307 = 0.707$. ✓
}
{ Bandingkan RC $H = \frac{1}{1+s}$ yang dijadikan digital dengan invarian impuls dan dengan bilinear, $T = 0.5$. Berapa penguatan masing-masing di $\omega = \pi$, dan mana yang benar? ¦ Take the RC filter $H = \frac{1}{1+s}$ to discrete time by impulse invariance and by bilinear, with $T = 0.5$. What is the gain of each at $\omega = \pi$, and which one is right?
. **Invarian impuls:** $h[n] = Te^{-nT}$, $H = \frac{T}{1-e^{-T}z^{-1}}$. Di $z = -1$: $\frac{0.5}{1.6065} = 0.311$. ¦ **Impulse invariance:** $h[n] = Te^{-nT}$, $H = \frac{T}{1-e^{-T}z^{-1}}$. At $z = -1$: $\frac{0.5}{1.6065} = 0.311$.
. **Bilinear:** nol di $z = -1$, jadi penguatannya **0**. ¦ **Bilinear:** a zero at $z = -1$, so the gain is **0**.
. Filter analognya di $\Omega = \pi/T = 6.28$ punya $\frac{1}{\sqrt{1+39.5}} = 0.157$. Keduanya salah ke arah berlawanan: yang satu ketambahan alias, yang lain sudah memasukkan tak hingga ke $\pi$. Di DC: bilinear tepat 1, sedangkan invarian impuls $\frac{0.5}{0.3935} = 1.27$. ¦ The analogue filter at $\Omega = \pi/T = 6.28$ has $\frac{1}{\sqrt{1+39.5}} = 0.157$. Both are wrong, in opposite directions: one has gained aliases, the other has already put infinity at $\pi$. At DC: bilinear is exactly 1, impulse invariance $\frac{0.5}{0.3935} = 1.27$.
. Kesalahan DC itu sebagian besar datang dari lompatan $h$ di $t = 0$. Memakai $\tfrac12h(0)$ untuk sampel pertama (titik tengah lompatan) menurunkannya jadi $1.27 - 0.25 = 1.02$. ¦ Most of that DC error comes from the jump of $h$ at $t = 0$. Using $\tfrac12h(0)$ for the first sample (the midpoint of the jump) brings it down to $1.27 - 0.25 = 1.02$.
}
? Butterworth orde 5 dengan $f_c = 2$ kHz. Penguatan di 2 kHz? ¦ A fifth-order Butterworth with $f_c = 2$ kHz. The gain at 2 kHz?
+ $-3$ dB
- $-15$ dB
- $-5$ dB
- $0$ dB
^ Selalu $\frac{1}{1+1}$, berapa pun $N$. ¦ Always $\frac{1}{1+1}$, for any $N$.
? Berapa redaman orde 3 di $10\omega_c$? ¦ What is the attenuation of a third-order filter at $10\omega_c$?
+ 60 dB
- 30 dB
- 20 dB
- 180 dB
^ $10\log_{10}(1 + 10^6) \approx 60$. ¦ $10\log_{10}(1 + 10^6) \approx 60$.
? Kutub Butterworth orde 3, $\omega_c = 1$? ¦ The poles of a third-order Butterworth with $\omega_c = 1$?
+ $-1,\ -\tfrac12 \pm j\tfrac{\sqrt3}{2}$
- $-1, -1, -1$
- $-1,\ -1 \pm j$
- $\pm j,\ -1$
^ Sudut $180°$ dan $180° \pm 60°$ di lingkaran satuan. ¦ Angles $180°$ and $180° \pm 60°$ on the unit circle.
? Kenapa bilinear nggak punya aliasing? ¦ Why does the bilinear transform have no aliasing?
+ Pemetaannya satu-satu antara sumbu $j\Omega$ dan lingkaran satuan ¦ It maps the $j\Omega$ axis one-to-one onto the unit circle
- Karena memakai filter anti-aliasing ¦ Because it uses an anti-aliasing filter
- Karena $T$ kecil ¦ Because $T$ is small
- Karena Butterworth terbatas pita ¦ Because Butterworth is band-limited
^ Bandingkan dengan $z = e^{sT}$, yang melilit lingkaran berkali-kali. ¦ Compare $z = e^{sT}$, which wraps around the circle many times.
? $f_s = 10$ kHz, $f_c = 2.5$ kHz. Berapa $\Omega_c$ yang sudah dilengkungkan, dengan $2/T = 1$? ¦ $f_s = 10$ kHz, $f_c = 2.5$ kHz. What is the prewarped $\Omega_c$, with $2/T = 1$?
+ 1
- 0.785
- 1.571
- 0.5
^ $\omega_c = \pi/2$ dan $\tan\frac\pi4 = 1$. ¦ $\omega_c = \pi/2$ and $\tan\frac\pi4 = 1$.
? Mana yang rusak oleh bilinear? ¦ Which of these does the bilinear transform spoil?
+ Fase yang lurus ¦ Linear phase
- Kestabilan ¦ Stability
- Orde filter ¦ The order of the filter
- Penguatan di DC ¦ The gain at DC
^ $\tan$ melengkungkan sumbu frekuensi, jadi garis lurus nggak lagi lurus. ¦ $\tan$ bends the frequency axis, so a straight line is no longer straight.
`),

lesson('umpan-balik', 'laplacez', 'Umpan balik ¦ Feedback', 'Menstabilkan bandul terbalik, membuat penguat presisi dari komponen buruk, dan kenapa mikrofon berdenging. ¦ Stabilising an inverted pendulum, making precise amplifiers from bad parts, and why microphones howl.', String.raw`
. Semua sistem sejauh ini berjalan maju: masukan masuk, keluaran keluar. Umpan balik mengukur keluarannya dan memakainya untuk memperbaiki masukan. Idenya sederhana, tapi ia bisa melakukan sesuatu yang nggak bisa dilakukan kaskade apa pun: **memindahkan kutub**. ¦ Every system so far ran forwards: input in, output out. Feedback measures the output and uses it to correct the input. The idea is simple, but it can do something no cascade can: **move poles**.
@ umpan-balik Selisih antara yang diminta dan yang terukur menggerakkan sistem. ¦ The difference between what is wanted and what is measured drives the system.
# Rumus Black ¦ Black's formula
{! Rangkaian umpan balik negatif punya $Q(s) = \frac{H(s)}{1 + G(s)H(s)}$. Kalau $|GH| \gg 1$, $Q \approx \frac1G$, dan kesalahan $H$ ditekan sebesar $\frac{1}{1+GH}$. ¦ A negative feedback loop has $Q(s) = \frac{H(s)}{1 + G(s)H(s)}$. If $|GH| \gg 1$, $Q \approx \frac1G$, and errors in $H$ are suppressed by $\frac{1}{1+GH}$.
. **Asumsi:** $H$ dan $G$ LTI, dan menyambungnya nggak mengubah masing-masing (nggak ada pembebanan). ¦ **Assumption:** $H$ and $G$ are LTI, and connecting them does not change either (no loading).
. Sinyal galat $E = X - GY$, dan $Y = HE$. Jadi $Y = HX - GHY$, dan $Y(1 + GH) = HX$. Itu rumus pertama. ¦ The error signal is $E = X - GY$, and $Y = HE$. So $Y = HX - GHY$, and $Y(1 + GH) = HX$. That is the first formula.
. Untuk kepekaannya, turunkan terhadap $H$: ¦ For the sensitivity, differentiate with respect to $H$:
= \frac{dQ}{dH} = \frac{1}{(1+GH)^2} \quad\Rightarrow\quad \frac{dQ/Q}{dH/H} = \frac{H}{Q}\cdot\frac{1}{(1+GH)^2} = \frac{1}{1+GH} \qquad\blacksquare
. **Batas berlakunya:** kesalahan di $G$ **nggak** ditekan: $\frac{dQ/Q}{dG/G} = -\frac{GH}{1+GH} \approx -1$. Umpan balik memindahkan tuntutan presisi dari penguat ke sensornya. Dan semua ini mengandaikan rangkaiannya stabil. ¦ **Where it stops:** errors in $G$ are **not** suppressed: $\frac{dQ/Q}{dG/G} = -\frac{GH}{1+GH} \approx -1$. Feedback moves the burden of precision from the amplifier to the sensor. And all of this assumes the loop is stable.
}
. Harold Black menemukannya di feri menuju kantor tahun 1927 untuk penguat telepon. Kantor paten butuh sembilan tahun untuk percaya bahwa membuang penguatan bisa berguna. ¦ Harold Black found it on the ferry to work in 1927, for telephone amplifiers. It took the patent office nine years to believe that throwing gain away could be useful.
{= Penguat dengan $H = 10^4$ yang bisa berubah $\pm20\%$ diberi umpan balik $G = 0.01$. Berapa penguatan tertutupnya, dan berapa persen berubahnya? ¦ An amplifier with $H = 10^4$ that may vary by $\pm20\%$ gets feedback $G = 0.01$. What is the closed-loop gain, and by what percentage does it vary?
. $GH = 100$, $Q = \frac{10^4}{101} = 99.01$. ¦ $GH = 100$, $Q = \frac{10^4}{101} = 99.01$.
. Untuk perubahan kecil: $\frac{20\%}{101} \approx 0.2\%$. Tepatnya: $H = 8000$ memberi $\frac{8000}{81} = 98.77$ ($-0.25\%$), dan $H = 12000$ memberi $\frac{12000}{121} = 99.17$ ($+0.17\%$). ¦ For small changes: $\frac{20\%}{101} \approx 0.2\%$. Exactly: $H = 8000$ gives $\frac{8000}{81} = 98.77$ ($-0.25\%$), and $H = 12000$ gives $\frac{12000}{121} = 99.17$ ($+0.17\%$).
. Penguatan 100 kali dibuang, ketelitian 100 kali didapat. Kalau penguatnya juga orde satu, lebar pitanya ikut naik 101 kali. ¦ A factor of 100 in gain was thrown away and a factor of 100 in precision gained. If the amplifier is also first-order, its bandwidth rises 101 times too.
}
# Menstabilkan yang nggak stabil ¦ Stabilising the unstable
. Bandul terbalik di atas kereta, dengan sudut $\theta$ dari tegak lurus, panjang $L$, dan percepatan kereta $a$. Untuk sudut kecil: ¦ An inverted pendulum on a cart, with angle $\theta$ from vertical, length $L$, and cart acceleration $a$. For small angles:
= L\,\theta'' = g\,\theta - a(t) + L\,x(t)
. dengan $x$ gangguan angin. Tanpa kendali, kutubnya $\pm\sqrt{g/L}$, dan yang positif membuatnya jatuh. ¦ where $x$ is the disturbance from wind. Without control the poles are $\pm\sqrt{g/L}$, and the positive one makes it fall.
{! Umpan balik proporsional $a = K_1\theta$ nggak pernah bisa menstabilkan bandul. Proporsional plus turunan, $a = K_1\theta + K_2\theta'$, bisa, jika dan hanya jika $K_1 > g$ dan $K_2 > 0$. ¦ Proportional feedback $a = K_1\theta$ can never stabilise the pendulum. Proportional plus derivative, $a = K_1\theta + K_2\theta'$, can, if and only if $K_1 > g$ and $K_2 > 0$.
. **Asumsi:** sudut kecil ($\sin\theta \approx \theta$), sensor dan motor tanpa tunda. ¦ **Assumption:** small angles ($\sin\theta \approx \theta$), sensor and motor without delay.
. Masukkan $a$ ke persamaannya. Persamaan karakteristiknya ¦ Insert $a$ into the equation. The characteristic equation is
= s^2 + \frac{K_2}{L}s + \frac{K_1 - g}{L} = 0
. **Proporsional saja** ($K_2 = 0$): $s = \pm\sqrt{(g-K_1)/L}$. Kalau $K_1 < g$ ada akar positif. Kalau $K_1 > g$ akarnya murni imajiner: bandul berayun selamanya. Di kedua kasus nggak stabil. ¦ **Proportional only** ($K_2 = 0$): $s = \pm\sqrt{(g-K_1)/L}$. If $K_1 < g$ one root is positive. If $K_1 > g$ the roots are purely imaginary: the pendulum swings forever. Neither is stable.
. **Dengan turunan:** jumlah akarnya $-K_2/L$ dan hasil kalinya $(K_1-g)/L$. Kedua akar punya bagian real negatif jika dan hanya jika jumlahnya negatif dan hasil kalinya positif (kalau real, keduanya harus bertanda sama dan negatif; kalau kompleks, bagian realnya setengah jumlahnya). $\blacksquare$ ¦ **With the derivative:** the roots sum to $-K_2/L$ and their product is $(K_1-g)/L$. Both have negative real part if and only if the sum is negative and the product positive (if real, they must share a sign, the negative one; if complex, the real part is half the sum). $\blacksquare$
. **Batas berlakunya:** "jumlah dan hasil kali" hanya cukup untuk orde dua. Orde lebih tinggi butuh kriteria Routh. Dan kendali $K_2$ besar memperkuat derau sensor, karena turunan memperkuat frekuensi tinggi. ¦ **Where it stops:** "sum and product" is enough only for second order. Higher orders need Routh's criterion. And a large $K_2$ amplifies sensor noise, because a derivative boosts high frequencies.
}
& bandul Bandul $L = 0.5$ m didorong sedikit, dengan $K_1 = 2g$. Geser $K_2$: nol membuatnya berayun terus, terlalu besar membuatnya lambat kembali. ¦ A pendulum with $L = 0.5$ m gets a small push, with $K_1 = 2g$. Move $K_2$: zero leaves it swinging, too much makes it slow to return.
{= Pilih $K_1$ dan $K_2$ untuk $L = 0.5$ m supaya kedua kutub di $s = -5$. ($g = 9.8$.) Berapa simpangan maksimum setelah dorongan yang memberi $\theta'(0) = 0.5$ rad/s? ¦ Choose $K_1$ and $K_2$ for $L = 0.5$ m to put both poles at $s = -5$. ($g = 9.8$.) What is the largest deflection after a push that gives $\theta'(0) = 0.5$ rad/s?
. Kita ingin $(s+5)^2 = s^2 + 10s + 25$. Jadi $\frac{K_2}{L} = 10 \Rightarrow K_2 = 5$, dan $\frac{K_1-g}{L} = 25 \Rightarrow K_1 = 22.3$. ¦ We want $(s+5)^2 = s^2 + 10s + 25$. So $\frac{K_2}{L} = 10 \Rightarrow K_2 = 5$, and $\frac{K_1-g}{L} = 25 \Rightarrow K_1 = 22.3$.
. Akar kembar: $\theta(t) = 0.5\,t\,e^{-5t}$. Puncaknya di $t = \tfrac15$ s: $\frac{0.5}{5e} = 0.0368$ rad, sekitar 2.1°. Percepatan awal kereta $K_2\theta'(0) = 2.5$ m/s², masih wajar. ¦ Double root: $\theta(t) = 0.5\,t\,e^{-5t}$. The peak is at $t = \tfrac15$ s: $\frac{0.5}{5e} = 0.0368$ rad, about 2.1°. The cart's initial acceleration is $K_2\theta'(0) = 2.5$ m/s², still reasonable.
}
# Kriteria Nyquist ¦ The Nyquist criterion
. Untuk rangkaian tertutup, kutubnya adalah nol dari $1 + GH$. Mencari nolnya sering susah, apalagi kalau ada tunda $e^{-sT}$. Nyquist menemukan cara **menghitung** jumlahnya hanya dari respons frekuensi $GH$ yang bisa diukur. ¦ The poles of the closed loop are the zeros of $1 + GH$. Finding them is often hard, especially with a delay $e^{-sT}$. Nyquist found a way to **count** them from the frequency response of $GH$ alone, which can be measured.
{! Jumlah kutub tertutup di setengah bidang kanan: $Z = N + P$, dengan $N$ jumlah lilitan searah jarum jam kurva $G(j\omega)H(j\omega)$ mengelilingi titik $-1$, dan $P$ jumlah kutub $GH$ di kanan. ¦ The number of closed-loop poles in the right half-plane is $Z = N + P$, where $N$ is the number of clockwise turns of the curve $G(j\omega)H(j\omega)$ around the point $-1$, and $P$ is the number of right-half-plane poles of $GH$.
. **Asumsi:** $GH$ menuju konstanta (atau nol) di $|s| \to \infty$, dan nggak ada kutub di sumbu $j\omega$. ¦ **Assumption:** $GH$ tends to a constant (or zero) as $|s| \to \infty$, and has no poles on the $j\omega$ axis.
. Telusuri setengah bidang kanan searah jarum jam: naik sepanjang sumbu $j\omega$, lalu kembali lewat setengah lingkaran tak hingga. Lihat sudut $F(s) = 1 + GH = C\frac{\prod(s-z_i)}{\prod(s-p_i)}$. ¦ Go around the right half-plane clockwise: up the $j\omega$ axis, then back along an infinite semicircle. Watch the angle of $F(s) = 1 + GH = C\frac{\prod(s-z_i)}{\prod(s-p_i)}$.
. Untuk nol **di dalam** lintasan, sudut $(s - z_i)$ berputar satu putaran penuh searah jarum jam. Untuk yang di luar, sudutnya kembali ke awal tanpa berputar. Kutub memberi putaran sebaliknya. Jadi $F$ melilit titik 0 sebanyak $Z - P$ kali searah jarum jam. ¦ For a zero **inside** the path, the angle of $(s - z_i)$ makes one full clockwise turn. For one outside, the angle returns without turning. Poles turn the other way. So $F$ winds around 0 a total of $Z - P$ times clockwise.
. $F$ melilit 0 persis saat $GH = F - 1$ melilit $-1$. Setengah lingkaran tak hingga cuma satu titik, jadi hanya sumbu $j\omega$ yang penting. Kutub $1 + GH$ sama dengan kutub $GH$. $\blacksquare$ ¦ $F$ winds around 0 exactly when $GH = F - 1$ winds around $-1$. The infinite semicircle maps to a single point, so only the $j\omega$ axis matters. The poles of $1 + GH$ are the poles of $GH$. $\blacksquare$
. **Batas berlakunya:** kutub di sumbu (integrator) harus dihindari dengan lekukan kecil. Kalau $P = 0$, aturannya sederhana: jangan mengelilingi $-1$. Jarak ke $-1$ adalah **margin penguatan** dan **margin fase**. ¦ **Where it stops:** poles on the axis (integrators) must be avoided with a small detour. If $P = 0$ the rule is simple: do not encircle $-1$. The distance to $-1$ is the **gain margin** and the **phase margin**.
}
# Tantangan ¦ Challenges
{ Kenapa nggak menstabilkan $H = \frac{1}{s-1}$ dengan kaskade $\frac{s-1}{s+1}$ saja, tanpa umpan balik? ¦ Why not stabilise $H = \frac{1}{s-1}$ with a cascade $\frac{s-1}{s+1}$ and no feedback?
. Di kertas hasil kalinya $\frac{1}{s+1}$, stabil. Ada dua masalah. ¦ On paper the product is $\frac{1}{s+1}$, which is stable. There are two problems.
. **Ketelitian:** kutub sungguhan di $1.01$ memberi $\frac{s-1}{(s-1.01)(s+1)}$. Residunya di $1.01$ adalah $\frac{0.01}{2.01} \approx 0.005$. Kecil, tapi dikalikan $e^{1.01t}$. Setelah 10 detik suku itu sudah 121 kali masukan. ¦ **Precision:** a real pole at $1.01$ gives $\frac{s-1}{(s-1.01)(s+1)}$. Its residue at $1.01$ is $\frac{0.01}{2.01} \approx 0.005$. Small, but multiplied by $e^{1.01t}$. After 10 seconds that term is already 121 times the input.
. **Keadaan awal:** walaupun pembatalannya tepat, keadaan dalam $H$ tetap tumbuh kalau ia nggak mulai tepat dari nol. Gangguan sekecil apa pun setelah pengendali nggak pernah melewati $(s-1)$. ¦ **Initial state:** even with exact cancellation, the state inside $H$ still grows unless it starts at exactly zero. Any disturbance entering after the controller never passes through $(s-1)$.
. Umpan balik $K > 1$ memindahkan kutubnya ke $1 - K$, dan berfungsi untuk **semua** kutub di bawah $K$. Umpan balik nggak perlu tahu persis di mana kutubnya. ¦ Feedback $K > 1$ moves the pole to $1 - K$, and works for **every** pole below $K$. Feedback does not need to know exactly where the pole is.
}
{ Mikrofon menangkap suara pengeras dengan penguatan $K_2$ dan tunda $T$, lalu dikuatkan $K_1$. Kapan berdenging, dan di frekuensi berapa? ¦ A microphone picks up its own loudspeaker with gain $K_2$ and delay $T$, then amplifies by $K_1$. When does it howl, and at what frequency?
. $Q = \frac{K_1}{1 - K_1K_2e^{-sT}}$ (umpan balik positif). Kutub: $e^{sT} = K_1K_2$, jadi $s = \frac{\ln(K_1K_2) + j2\pi k}{T}$. Semuanya di kiri jika dan hanya jika $K_1K_2 < 1$. ¦ $Q = \frac{K_1}{1 - K_1K_2e^{-sT}}$ (positive feedback). Poles: $e^{sT} = K_1K_2$, so $s = \frac{\ln(K_1K_2) + j2\pi k}{T}$. All are on the left if and only if $K_1K_2 < 1$.
. Kalau lewat 1, semua frekuensi kelipatan $\frac1T$ tumbuh. Dengan jarak 3.4 m, $T = 10$ ms dan jaraknya 100 Hz. Di ruangan sungguhan $K_2$ bergantung pada frekuensi, jadi yang menang adalah satu frekuensi dengan $K_2$ terbesar, dan kamu mendengar satu nada. ¦ Beyond 1, every multiple of $\frac1T$ grows. At a distance of 3.4 m, $T = 10$ ms and the spacing is 100 Hz. In a real room $K_2$ depends on frequency, so the single frequency with the largest $K_2$ wins, and you hear one tone.
. Sebelum berdenging pun sudah terdengar: di $K_1K_2 = 0.9$, puncaknya $\frac{1}{1-0.9} = 10$ kali dan lembahnya $\frac{1}{1.9}$. Karena itu suara jadi "berlonceng" sesaat sebelum berdenging. ¦ You can hear it before it howls: at $K_1K_2 = 0.9$ the peaks are $\frac{1}{1-0.9} = 10$ times and the dips $\frac{1}{1.9}$. That is why the sound rings like a bell just before it howls.
}
{ Sistem nggak stabil $\frac{1}{s-a}$ dikendalikan $K$ lewat tunda $T$. Buktikan bahwa ada $K$ yang menstabilkan jika dan hanya jika $aT < 1$. ¦ An unstable system $\frac{1}{s-a}$ is controlled by a gain $K$ through a delay $T$. Prove that a stabilising $K$ exists if and only if $aT < 1$.
. Persamaan karakteristik: $f(s) = s - a + Ke^{-sT} = 0$. Tanpa tunda perlu $K > a$. ¦ Characteristic equation: $f(s) = s - a + Ke^{-sT} = 0$. Without delay we need $K > a$.
. **Perlu.** Misalkan stabil. Maka $f$ nggak punya akar real $\ge 0$, dan karena $f(+\infty) = +\infty$, $f(s) > 0$ untuk semua $s \ge 0$. Jadi $K > (a-s)e^{sT}$ untuk $s \ge 0$, khususnya $K > a$. Di sumbu imajiner, $f(j\omega) = 0$ berarti $K\cos\omega T = a$ dan $K\sin\omega T = \omega$, jadi $\tan\omega T = \omega/a$. Naikkan tunda dari 0 dengan $K$ tetap: kutub pertama kali menyentuh sumbu di $\omega = \sqrt{K^2-a^2}$, saat $T_c = \frac{\arccos(a/K)}{\sqrt{K^2-a^2}}$, dan arah penyeberangannya selalu ke kanan, karena $\mathrm{Re}\left(\frac{ds}{dT}\right)^{-1} = \frac{1}{\omega^2+a^2} > 0$ di sana. ¦ **Necessary.** Suppose it is stable. Then $f$ has no real root $\ge 0$, and since $f(+\infty) = +\infty$, $f(s) > 0$ for all $s \ge 0$. So $K > (a-s)e^{sT}$ for $s \ge 0$, in particular $K > a$. On the imaginary axis $f(j\omega) = 0$ means $K\cos\omega T = a$ and $K\sin\omega T = \omega$, so $\tan\omega T = \omega/a$. Raise the delay from 0 with $K$ fixed: a pole first touches the axis at $\omega = \sqrt{K^2-a^2}$, when $T_c = \frac{\arccos(a/K)}{\sqrt{K^2-a^2}}$, and the crossing is always to the right, because $\mathrm{Re}\left(\frac{ds}{dT}\right)^{-1} = \frac{1}{\omega^2+a^2} > 0$ there.
. Tulis $\cos\phi = a/K$: $aT_c = \frac{\phi\cos\phi}{\sin\phi} = \frac{\phi}{\tan\phi}$, yang selalu di bawah 1 dan mendekati 1 saat $\phi \to 0$ ($K \to a$). Jadi stabil mensyaratkan $aT < aT_c < 1$. ¦ Write $\cos\phi = a/K$: $aT_c = \frac{\phi\cos\phi}{\sin\phi} = \frac{\phi}{\tan\phi}$, which is always below 1 and approaches 1 as $\phi \to 0$ ($K \to a$). So stability requires $aT < aT_c < 1$.
. **Cukup.** Kalau $aT < 1$, pilih $\phi$ kecil sehingga $\frac{\phi}{\tan\phi} > aT$. $K = a/\cos\phi$ menstabilkan. $\blacksquare$ ¦ **Sufficient.** If $aT < 1$, choose $\phi$ small enough that $\frac{\phi}{\tan\phi} > aT$. Then $K = a/\cos\phi$ stabilises. $\blacksquare$
. Pakai sebagai perkiraan kasar untuk menyeimbangkan tongkat di jari: $a = \sqrt{g/L}$ dan waktu reaksi sekitar 0.2 s memberi $L > gT^2 \approx 0.4$ m. Pensil memang nggak bisa diseimbangkan, sapu bisa. ¦ Use it as a rough estimate for balancing a stick on your finger: $a = \sqrt{g/L}$ and a reaction time of about 0.2 s give $L > gT^2 \approx 0.4$ m. A pencil indeed cannot be balanced, a broom can.
}
? $H = \frac{10}{s+1}$ dengan umpan balik $G = 1$. Konstanta waktunya jadi... ¦ $H = \frac{10}{s+1}$ with feedback $G = 1$. Its time constant becomes...
+ $\tfrac{1}{11}$ s
- 1 s
- 11 s
- $\tfrac1{10}$ s
^ $\frac{10}{s+11}$. Penguatan DC turun dari 10 ke 0.91, kecepatan naik 11 kali. ¦ $\frac{10}{s+11}$. The DC gain falls from 10 to 0.91, the speed rises 11 times.
? Penguatan loop $GH = 1000$. $H$ berubah 10%. Penguatan tertutup berubah sekitar... ¦ The loop gain $GH$ is 1000. $H$ changes by 10%. The closed-loop gain changes by about...
+ 0.01%
- 10%
- 1%
- 0.1%
^ $\frac{10\%}{1001}$.
? Kenapa kendali proporsional murni nggak menstabilkan bandul? ¦ Why does pure proportional control not stabilise the pendulum?
+ Nggak ada redaman, jadi berayun terus ¦ There is no damping, so it keeps swinging
- Penguatannya selalu kurang ¦ The gain is always too low
- Bandulnya nggak linear ¦ The pendulum is nonlinear
- Keretanya terlalu berat ¦ The cart is too heavy
^ Koefisien $s$ nol, jadi jumlah akarnya nol dan nggak mungkin keduanya di kiri. ¦ The coefficient of $s$ is zero, so the roots sum to zero and cannot both be on the left.
? $GH = \frac{K}{(s+1)^3}$ mencapai fase $-180°$ di $\omega = \sqrt3$. $K$ terbesar yang stabil? ¦ $GH = \frac{K}{(s+1)^3}$ reaches phase $-180°$ at $\omega = \sqrt3$. The largest stable $K$?
+ 8
- 3
- 1
- 27
^ $|j\sqrt3 + 1|^3 = 2^3 = 8$. Di atas itu kurvanya mengelilingi $-1$. ¦ $|j\sqrt3 + 1|^3 = 2^3 = 8$. Beyond that the curve encircles $-1$.
? $GH$ punya satu kutub kanan. Supaya rangkaian tertutup stabil, kurva Nyquist harus... ¦ $GH$ has one right-half-plane pole. For a stable closed loop the Nyquist curve must...
+ Mengelilingi $-1$ sekali berlawanan jarum jam ¦ Encircle $-1$ once counterclockwise
- Nggak mengelilingi $-1$ ¦ Not encircle $-1$
- Mengelilingi $-1$ sekali searah jarum jam ¦ Encircle $-1$ once clockwise
- Melewati $-1$ ¦ Pass through $-1$
^ $Z = N + P = 0$ berarti $N = -1$. ¦ $Z = N + P = 0$ means $N = -1$.
? Galat tunak untuk masukan tangga nol kalau... ¦ The steady-state error for a step input is zero if...
+ Loop punya integrator dan stabil ¦ The loop has an integrator and is stable
- Penguatannya 100 ¦ The gain is 100
- Loop nggak punya kutub ¦ The loop has no poles
- $G = 0$ ¦ $G = 0$
^ $E = \frac{X}{1+GH}$, dan $GH(0) = \infty$. Dengan penguatan berhingga selalu tersisa $\frac{1}{1+K}$. ¦ $E = \frac{X}{1+GH}$, and $GH(0) = \infty$. With finite gain there is always $\frac{1}{1+K}$ left.
`),
];
