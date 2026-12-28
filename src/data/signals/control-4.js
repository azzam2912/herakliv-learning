// Modelling and control, part 4: describing functions, delay and sampled systems. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const CONTROL_REAL = [
lesson('ko-deskripsi', 'ko-nyata', 'Nonlinear dan fungsi deskripsi ¦ Nonlinear loops and describing functions', 'Bab ini menjelaskan ayunan yang besarnya selalu sama, yang tidak bisa dijelaskan teori linear, dan cara meramalkannya. ¦ This chapter explains swings that always have the same size, which linear theory cannot explain, and how to predict them.', String.raw`
. Kulkas menyala dan mati terus-menerus. Kaki yang lelah bisa gemetar dengan irama yang tetap. Pesawat tertentu bergoyang ke kiri dan ke kanan pada sudut serang yang besar. Dalam ketiga hal itu ayunannya selalu kembali ke besar yang sama. ¦ A fridge keeps switching on and off. A tired leg can shake at a steady rhythm. Some aircraft rock from side to side at a large angle of attack. In all three cases the swing always returns to the same size.
. Teori linear tidak bisa menjelaskannya. Loop linear punya tiga kemungkinan: ayunannya meluruh, meledak, atau tetap kalau kutubnya kebetulan tepat di sumbu. Dalam kasus ketiga besarnya bergantung pada keadaan awal, dan perubahan sekecil apa pun merusaknya. ¦ Linear theory cannot explain this. A linear loop has three possibilities: its swing decays, explodes, or stays constant if the poles happen to lie exactly on the axis. In the third case its size depends on the initial state, and the smallest change destroys it.
: Siklus batas ¦ Limit cycle :: Ayunan tetap yang amplitudonya ditentukan oleh sistemnya sendiri, bukan oleh titik awalnya. Ia hanya ada di sistem nonlinear. ¦ A steady swing whose amplitude is set by the system itself and not by the starting point. It exists only in nonlinear systems.
# Penguatan yang bergantung pada amplitudo ¦ A gain that depends on amplitude
. Bagian yang nonlinear sering sederhana. **Relay** hanya bisa mengeluarkan $+M$ atau $-M$, tergantung tanda masukannya. **Saturasi** meneruskan masukannya sampai batas $\pm\delta$, lalu berhenti naik. **Zona mati** tidak meneruskan apa pun selama masukannya di dalam celah $\pm\delta$. ¦ The nonlinear part is often simple. A **relay** can only put out $+M$ or $-M$, depending on the sign of its input. A **saturation** passes its input up to the limits $\pm\delta$, then stops rising. A **dead zone** passes nothing as long as the input is within the gap $\pm\delta$.
. Masukkan $A\sin\omega t$ ke nonlinearitas $f$ seperti itu. Keluarannya periodik, jadi menurut [deret Fourier](#/signals/lessons/deret-fourier) ia jumlah banyak harmonik. Kita hanya menyimpan harmonik pertamanya, dengan $\theta = \omega t$: ¦ Feed $A\sin\omega t$ into such a nonlinearity $f$. The output is periodic, so by the [Fourier series](#/signals/lessons/deret-fourier) it is a sum of many harmonics. We keep only the first one, with $\theta = \omega t$:
= N(A) = \frac{b_1 + ja_1}{A}, \qquad b_1 = \frac1\pi\int_0^{2\pi}f(A\sin\theta)\sin\theta\,d\theta, \quad a_1 = \frac1\pi\int_0^{2\pi}f(A\sin\theta)\cos\theta\,d\theta
: Fungsi deskripsi $N(A)$ ¦ Describing function $N(A)$ :: Harmonik pertama keluaran dibagi amplitudo masukan. Ia berperan sebagai penguatan, tetapi nilainya bergantung pada amplitudo $A$. ¦ The first harmonic of the output divided by the amplitude of the input. It acts as a gain, but its value depends on the amplitude $A$.
{! Relay $f = M\,\mathrm{sgn}(x)$ punya $N(A) = \frac{4M}{\pi A}$. Saturasi (kemiringan 1, batas $\pm\delta$) punya $N(A) = \frac2\pi\left(\arcsin\frac\delta A + \frac\delta A\sqrt{1-\frac{\delta^2}{A^2}}\right)$ untuk $A > \delta$. ¦ A relay $f = M\,\mathrm{sgn}(x)$ has $N(A) = \frac{4M}{\pi A}$. A saturation (slope 1, limits $\pm\delta$) has $N(A) = \frac2\pi\left(\arcsin\frac\delta A + \frac\delta A\sqrt{1-\frac{\delta^2}{A^2}}\right)$ for $A > \delta$.
. **Asumsi:** $f$ ganjil dan tanpa ingatan, artinya keluarannya hanya bergantung pada masukan saat itu. Karena itu $a_1 = 0$, dan $N$ real. ¦ **Assumptions:** $f$ is odd and memoryless, which means that the output depends only on the input at that moment. Hence $a_1 = 0$, and $N$ is real.
. **Langkah 1: relay.** Keluarannya $M$ di separuh pertama periode dan $-M$ di separuh yang lain. Kedua separuh menyumbang sama banyak, jadi $b_1 = \frac{2}{\pi}\int_0^\pi M\sin\theta\,d\theta = \frac{4M}{\pi}$. Bagi dengan $A$. ¦ **Step 1: the relay.** Its output is $M$ in the first half of the period and $-M$ in the other. Both halves contribute equally, so $b_1 = \frac{2}{\pi}\int_0^\pi M\sin\theta\,d\theta = \frac{4M}{\pi}$. Divide by $A$.
. **Langkah 2: saturasi.** Masukannya mencapai batas di sudut $\beta$ dengan $\sin\beta = \frac\delta A$. Empat perempat periode menyumbang sama banyak: ¦ **Step 2: the saturation.** The input reaches the limit at the angle $\beta$ with $\sin\beta = \frac\delta A$. The four quarters of the period contribute equally:
= b_1 = \frac4\pi\left(\int_0^\beta A\sin^2\theta\,d\theta + \int_\beta^{\pi/2}\delta\sin\theta\,d\theta\right) = \frac4\pi\left(\frac{A\beta}{2} - \frac{A\sin2\beta}{4} + \delta\cos\beta\right)
. **Langkah 3: sederhanakan.** Karena $\delta = A\sin\beta$, berlaku $\delta\cos\beta = \frac A2\sin2\beta$. Jadi $b_1 = \frac{2A}{\pi}\left(\beta + \tfrac12\sin2\beta\right)$. Bagi dengan $A$. $\blacksquare$ ¦ **Step 3: simplify.** Because $\delta = A\sin\beta$, we have $\delta\cos\beta = \frac A2\sin2\beta$. So $b_1 = \frac{2A}{\pi}\left(\beta + \tfrac12\sin2\beta\right)$. Divide by $A$. $\blacksquare$
. **Artinya.** $N$ untuk saturasi turun dari 1 ke 0 kalau $A$ naik. Makin besar ayunannya, makin lemah loopnya. ¦ **What it means.** The $N$ of a saturation falls from 1 to 0 as $A$ grows. The bigger the swing, the weaker the loop.
. **Batas berlakunya:** $N$ bukan fungsi alih. Superposisi tidak berlaku, dan $N$ hanya benar untuk satu sinus. ¦ **Where it stops:** $N$ is not a transfer function. Superposition fails, and $N$ is right only for a single sine.
}
. Tabel berikut memuat nonlinearitas yang sering muncul. **Histeresis** $h$ berarti relaynya baru berpindah setelah masukannya melewati nol sejauh $h$. ¦ The following table lists nonlinearities that occur often. **Hysteresis** $h$ means that the relay switches only after its input has passed zero by an amount $h$.
| Nonlinearitas ¦ Nonlinearity | $N(A)$ | Untuk $A \to \infty$ ¦ As $A \to \infty$
| Relay $\pm M$ | $\frac{4M}{\pi A}$ | 0
| Saturasi ¦ Saturation | $1 \to 0$ | $\frac{4\delta}{\pi A}$
| Zona mati (celah $\pm\delta$) ¦ Dead zone (gap $\pm\delta$) | $1 - N_{sat}$ | 1
| Relay dengan histeresis $h$ ¦ Relay with hysteresis $h$ | $\frac{4M}{\pi A^2}\left(\sqrt{A^2-h^2} - jh\right)$ | 0
# Ramalan siklus batas ¦ Predicting limit cycles
. Susun loopnya sebagai satu nonlinearitas $f$ yang diikuti satu sistem linear $G(s)$, dengan umpan balik negatif. Ayunan yang tetap harus kembali ke dirinya sendiri setelah satu putaran. ¦ Arrange the loop as one nonlinearity $f$ followed by one linear system $G(s)$, with negative feedback. A steady swing must return to itself after one trip around the loop.
{! Kalau loop $f \to G(s)$ berayun tetap dan $G$ menyaring harmonik tinggi, maka $1 + N(A)G(j\omega) = 0$, atau $G(j\omega) = -\frac{1}{N(A)}$. ¦ If the loop $f \to G(s)$ swings steadily and $G$ filters out the higher harmonics, then $1 + N(A)G(j\omega) = 0$, or $G(j\omega) = -\frac{1}{N(A)}$.
. **Asumsi:** (1) $f$ tidak bergantung pada waktu dan rata-rata keluarannya nol, (2) $|G(jk\omega)| \ll |G(j\omega)|$ untuk $k = 3, 5, \dots$, (3) tidak ada masukan dari luar. ¦ **Assumptions:** (1) $f$ does not depend on time and its output averages to zero, (2) $|G(jk\omega)| \ll |G(j\omega)|$ for $k = 3, 5, \dots$, (3) there is no outside input.
. **Bukti.** Misalkan masukan $f$ adalah $A\sin\omega t$. Keluarannya harmonik pertama dengan fasor $N(A)\cdot A$, ditambah harmonik yang dibuang $G$. Setelah lewat $G$ dan tanda minus, fasornya $-G(j\omega)N(A)A$. Itu harus sama dengan $A$ yang kita mulai. $\blacksquare$ ¦ **Proof.** Let the input of $f$ be $A\sin\omega t$. Its output is a first harmonic with phasor $N(A)\cdot A$, plus harmonics that $G$ removes. After passing $G$ and the minus sign the phasor is $-G(j\omega)N(A)A$. That must equal the $A$ we started with. $\blacksquare$
. **Artinya.** Gambar kurva [Nyquist](#/signals/lessons/ko-nyquist) $G$, lalu kurva $-\frac{1}{N(A)}$. Titik potongnya memberi $A$ dan $\omega$. Kurva $-\frac1N$ menggantikan titik $-1$ dari teori linear. ¦ **What it means.** Draw the [Nyquist](#/signals/lessons/ko-nyquist) curve of $G$, then the curve $-\frac{1}{N(A)}$. Their intersection gives $A$ and $\omega$. The curve $-\frac1N$ takes the place of the point $-1$ of linear theory.
. **Batas berlakunya:** ini hampiran, bukan teorema yang tepat. Kalau $G$ menyaring dengan buruk, angkanya meleset, dan kadang siklusnya tidak ada sama sekali. ¦ **Where it stops:** this is an approximation, not an exact theorem. If $G$ filters badly, the numbers are off, and sometimes the cycle does not exist at all.
}
{= Relay $\pm1$ mengendalikan $G = \frac{1}{(s+1)^3}$. Ramalkan ayunannya dan bandingkan dengan simulasi. ¦ A relay $\pm1$ controls $G = \frac{1}{(s+1)^3}$. Predict the swing and compare it with a simulation.
. **Cari titik potongnya.** $-\frac1N = -\frac{\pi A}{4}$ ada di sumbu real negatif. $G$ memotong sumbu itu di $\omega = \sqrt3$, dengan $G = -\frac18$. ¦ **Find the intersection.** $-\frac1N = -\frac{\pi A}{4}$ lies on the negative real axis. $G$ cuts that axis at $\omega = \sqrt3$, with $G = -\frac18$.
= A = \frac{4}{8\pi} = 0.159, \qquad T = \frac{2\pi}{\sqrt3} = 3.63\ \text{s}
. **Bandingkan.** Simulasinya memberi amplitudo 0.163 dan periode 3.68 s. Ramalannya meleset 2%. ¦ **Compare.** The simulation gives an amplitude of 0.163 and a period of 3.68 s. The prediction is 2% off.
. **Artinya.** Galatnya kecil karena harmonik ketiga sampai di keluaran hanya sebesar $\frac13\cdot\frac{8}{28^{1.5}} = 1.8\%$ dari harmonik pertama. ¦ **What it means.** The error is small because the third harmonic reaches the output at only $\frac13\cdot\frac{8}{28^{1.5}} = 1.8\%$ of the first.
}
& ko-relay Keluaran loop relay itu dari titik awal yang berbeda. Geser titik awalnya: ayunan akhirnya selalu sama. ¦ The output of that relay loop from different starting points. Move the start: the final swing is always the same.
{= Loop stabil bersyarat $K\frac{(s+1)^2}{s^3}$ dengan $K = 2$ (dari bab [Nyquist](#/signals/lessons/ko-nyquist)) punya aktuator yang jenuh di $\pm1$. Seberapa besar gangguan yang boleh datang? ¦ The conditionally stable loop $K\frac{(s+1)^2}{s^3}$ with $K = 2$ (from the chapter on [Nyquist](#/signals/lessons/ko-nyquist)) has an actuator that saturates at $\pm1$. How large a disturbance is allowed?
. **Batasnya.** Loop linearnya stabil untuk penguatan di atas $\frac12$, dan penguatan efektifnya $2N(A)$. Batasnya $N(A) = \frac14$, yang dipenuhi oleh $A = 5.06$. ¦ **The limit.** The linear loop is stable for gains above $\frac12$, and the effective gain is $2N(A)$. The limit is $N(A) = \frac14$, which is met at $A = 5.06$.
. **Siklus ini tidak stabil.** Ayunan sedikit di bawah 5.06 punya penguatan yang cukup dan meluruh. Sedikit di atasnya penguatannya kurang, dan ayunannya meledak. ¦ **This cycle is unstable.** A swing slightly below 5.06 has enough gain and decays. Slightly above it the gain is too small, and the swing explodes.
. **Bandingkan.** Simulasi dari ayunan 6 meluruh, dan dari 10 meledak. Ayunan pertama bukan sinus yang tunak, jadi batasnya hanya kira-kira. ¦ **Compare.** The simulation decays from a swing of 6 and explodes from 10. The first swing is not a steady sine, so the limit is only approximate.
. **Artinya.** Loop ini stabil di kertas, tetapi ada jurang di sampingnya. Gangguan yang cukup besar mendorongnya melewati tepi. ¦ **What it means.** This loop is stable on paper, but there is a cliff beside it. A large enough disturbance pushes it over the edge.
}
# Kapan ia salah ¦ When it is wrong
. Untuk melihat seberapa buruk hampirannya bisa menjadi, kita ambil sebuah kasus yang bisa dihitung dengan tepat. ¦ To see how bad the approximation can get, we take a case that can be computed exactly.
{! Relay $\pm M$ dengan histeresis $h$ mengendalikan $G = \frac{k}{\tau s+1}$, dengan $kM > h$. Periodenya **tepat** $2\tau\ln\frac{kM+h}{kM-h}$. ¦ A relay $\pm M$ with hysteresis $h$ controls $G = \frac{k}{\tau s+1}$, with $kM > h$. Its period is **exactly** $2\tau\ln\frac{kM+h}{kM-h}$.
. **Asumsi:** relaynya berpindah seketika saat keluaran mencapai $\pm h$. ¦ **Assumption:** the relay switches at once when the output reaches $\pm h$.
. **Bukti.** Setelah relay berpindah ke $+M$ di $y = -h$, keluarannya mendekati $kM$ secara eksponensial: $y = kM - (kM+h)e^{-t/\tau}$. Ia mencapai $+h$ saat $e^{-t/\tau} = \frac{kM-h}{kM+h}$. Separuh periode yang lain simetris. $\blacksquare$ ¦ **Proof.** After the relay switches to $+M$ at $y = -h$, the output heads exponentially for $kM$: $y = kM - (kM+h)e^{-t/\tau}$. It reaches $+h$ when $e^{-t/\tau} = \frac{kM-h}{kM+h}$. The other half of the period is symmetric. $\blacksquare$
. **Artinya.** Dengan $kM = 1$, $h = 0.2$ dan $\tau = 1$ periodenya 0.811 s. Fungsi deskripsi meramalkan 1.01 s, yang meleset 25%, karena sistem orde satu hampir tidak menyaring harmonik ketiga. ¦ **What it means.** With $kM = 1$, $h = 0.2$ and $\tau = 1$ the period is 0.811 s. The describing function predicts 1.01 s, which is 25% off, because a first-order plant hardly filters the third harmonic.
. **Batas berlakunya:** rumus yang tepat seperti ini hanya ada untuk kasus yang sederhana. Untuk yang lain, ramalkan dengan $N(A)$, lalu simulasikan. ¦ **Where it stops:** exact formulas like this exist only for simple cases. For the rest, predict with $N(A)$, then simulate.
}
# Ringkasan ¦ Summary
| Pertanyaan ¦ Question | Jawaban ¦ Answer |
| Penguatan efektif ¦ Effective gain | $N(A)$, harmonik pertama dibagi $A$ ¦ $N(A)$, the first harmonic divided by $A$ |
| Apakah ada siklus batas? ¦ Is there a limit cycle? | Cari titik potong $G(j\omega)$ dan $-\frac{1}{N(A)}$ ¦ Look for an intersection of $G(j\omega)$ and $-\frac{1}{N(A)}$ |
| Apakah siklus itu stabil? ¦ Is that cycle stable? | Ya, kalau $-\frac1N$ keluar dari kurva $G$ saat $A$ naik ¦ Yes, if $-\frac1N$ leaves the curve $G$ as $A$ rises |
| Kapan ramalannya baik? ¦ When is the prediction good? | Kalau $G$ menyaring harmonik ketiga ¦ When $G$ filters out the third harmonic |
# Tantangan ¦ Challenges
{ **Penala otomatis Åström-Hägglund.** Pasang sebuah relay sebagai ganti PID dan biarkan loopnya berayun. Buktikan $K_u \approx \frac{4d}{\pi a}$, dengan $d$ amplitudo relay, $a$ amplitudo keluaran, dan $K_u$ penguatan yang tepat membuat loop berayun tetap. Mengapa cara ini lebih aman dari Ziegler-Nichols? ¦ **The Åström-Hägglund autotuner.** Put a relay in place of the PID and let the loop swing. Prove $K_u \approx \frac{4d}{\pi a}$, with $d$ the relay amplitude, $a$ the output amplitude, and $K_u$ the gain that just makes the loop swing steadily. Why is this safer than Ziegler-Nichols?
. **Bukti.** $N(a) = \frac{4d}{\pi a}$ adalah penguatan efektif saat loopnya berayun tetap. Itu tepat definisi $K_u$, dan periodenya $T_u$. $\blacksquare$ ¦ **Proof.** $N(a) = \frac{4d}{\pi a}$ is the effective gain while the loop swings steadily. That is exactly the definition of $K_u$, and its period is $T_u$. $\blacksquare$
. **Artinya.** Dengan cara Ziegler-Nichols dari bab [PID](#/signals/lessons/ko-pid) kita menaikkan penguatan sampai di tepi ledakan. Relay menemukan tepi yang sama dengan ayunan yang besarnya kita pilih lewat $d$. Kalau sistemnya stabil, ayunan itu tidak pernah bisa meledak. Tombol "auto-tune" di pengendali industri bekerja seperti ini. ¦ **What it means.** With the Ziegler-Nichols method from the chapter on [PID](#/signals/lessons/ko-pid) we raise the gain to the edge of explosion. The relay finds the same edge with a swing whose size we choose through $d$. If the plant is stable, that swing can never explode. The "auto-tune" button on industrial controllers works like this.
}
{ **Siklus yang stabil.** Kapan titik potong $G$ dan $-\frac1N$ memberi siklus yang stabil? Turunkan aturannya dari kriteria Nyquist, untuk $G$ tanpa kutub di kanan. ¦ **A stable cycle.** When does an intersection of $G$ and $-\frac1N$ give a stable cycle? Derive the rule from the Nyquist criterion, for $G$ without right-half-plane poles.
. **Langkah 1: titik kritisnya.** Anggap $-\frac{1}{N(A)}$ sebagai titik kritis. Kalau ia dilingkari kurva $G$, amplitudonya tumbuh. Kalau tidak, amplitudonya turun. ¦ **Step 1: the critical point.** Treat $-\frac{1}{N(A)}$ as the critical point. If the curve $G$ encircles it, the amplitude grows. If not, it falls.
. **Langkah 2: ganggu sedikit.** Siklusnya stabil kalau $A$ yang sedikit lebih **besar** jatuh di **luar** kurva, jadi ayunannya mengecil kembali, dan $A$ yang sedikit lebih kecil jatuh di dalam, jadi ayunannya tumbuh kembali. $\blacksquare$ ¦ **Step 2: disturb it a little.** The cycle is stable if a slightly **larger** $A$ falls **outside** the curve, so that the swing shrinks back, and a slightly smaller $A$ falls inside, so that it grows back. $\blacksquare$
. **Artinya.** Kurva $-\frac1N$ harus **keluar** dari $G$ saat $A$ naik. Untuk relay dengan $\frac{1}{(s+1)^3}$ ia keluar, jadi siklusnya stabil. Untuk contoh saturasi yang stabil bersyarat ia masuk, jadi siklusnya tidak stabil. ¦ **What it means.** The curve $-\frac1N$ must **leave** $G$ as $A$ rises. For the relay with $\frac{1}{(s+1)^3}$ it leaves, so the cycle is stable. For the conditionally stable saturation example it enters, so the cycle is unstable.
}
{ **Relay yang bergetar.** Relay tanpa histeresis mengendalikan $G = \frac{1}{s(s+1)}$. Apa kata fungsi deskripsi? Apa yang terjadi di alat yang sungguhan? ¦ **A chattering relay.** A relay without hysteresis controls $G = \frac{1}{s(s+1)}$. What does the describing function say? What happens on real hardware?
. **Langkah 1: ramalannya.** $-\frac1N$ ada di sumbu real negatif. Fase $G$ di antara $-90°$ dan $-180°$, jadi $G$ tidak pernah menyentuh sumbu itu untuk $\omega$ berhingga. Titik potongnya ada di $\omega \to \infty$ dengan $A \to 0$: ayunan yang makin cepat dan makin kecil. ¦ **Step 1: the prediction.** $-\frac1N$ is on the negative real axis. The phase of $G$ is between $-90°$ and $-180°$, so $G$ never touches that axis for finite $\omega$. The intersection is at $\omega \to \infty$ with $A \to 0$: an ever faster and ever smaller swing.
. **Langkah 2: dengan tunda kecil.** Alat yang sungguhan punya tunda kecil $T$, yang memberi titik potong berhingga: $\arctan\frac1\omega = \omega T$, jadi $\omega \approx \frac{1}{\sqrt T}$ dan $A = \frac4\pi|G| \approx \frac{4T}{\pi}$. Untuk $T = 1$ ms itu sekitar 5 Hz dengan amplitudo 0.0013. ¦ **Step 2: with a small delay.** Real hardware has a small delay $T$, which gives a finite intersection: $\arctan\frac1\omega = \omega T$, so $\omega \approx \frac{1}{\sqrt T}$ and $A = \frac4\pi|G| \approx \frac{4T}{\pi}$. For $T = 1$ ms that is about 5 Hz with an amplitude of 0.0013.
. **Artinya.** Relaynya bergetar (chattering) sampai aus. Histeresis atau zona mati dipasang untuk mencegahnya. ¦ **What it means.** The relay chatters until it wears out. Hysteresis or a dead zone is added to prevent it.
}
? Apa yang membedakan siklus batas dari ayunan sistem linear di batas kestabilannya? ¦ What sets a limit cycle apart from a linear system swinging at its stability limit?
+ Amplitudonya tidak bergantung pada titik awal ¦ Its amplitude does not depend on the starting point
- Bentuknya selalu sinus ¦ Its shape is always a sine
- Frekuensinya selalu lebih tinggi ¦ Its frequency is always higher
- Ia membutuhkan masukan yang periodik ¦ It needs a periodic input
^ Di batas kestabilan sistem linear mempertahankan amplitudo awalnya, berapa pun itu. ¦ At the stability limit a linear system keeps its initial amplitude, whatever that is.
? Relay $\pm5$ diberi sinus dengan amplitudo 2. Berapa $N$? ¦ A relay $\pm5$ is driven by a sine of amplitude 2. What is $N$?
+ 3.18
- 2.5
- 10
- 6.37
^ $\frac{4\cdot5}{2\pi}$.
? Mengapa hanya harmonik pertama yang dipakai? ¦ Why is only the first harmonic used?
+ Karena $G$ biasanya low-pass dan meredam yang lain ¦ Because $G$ is usually low-pass and damps the others
- Karena harmonik yang lain nol ¦ Because the other harmonics are zero
- Karena $f$ fungsi ganjil ¦ Because $f$ is an odd function
- Karena relay tidak menghasilkan harmonik ¦ Because relays make no harmonics
^ Keluaran relay adalah gelombang kotak, yang harmonik ketiganya 33%. $G$ yang membuangnya. ¦ The output of a relay is a square wave, whose third harmonic is 33%. It is $G$ that removes it.
? Penala otomatis dengan $d = 1$ mengukur ayunan $a = 0.5$ dan periode 4 s. Berapa $K_u$? ¦ An autotuner with $d = 1$ measures a swing $a = 0.5$ and a period of 4 s. What is $K_u$?
+ 2.55
- 2
- 0.5
- 8
^ $\frac{4}{0.5\pi}$.
? Roda gigi punya zona mati. Berapa $N$ untuk ayunan yang jauh lebih kecil dari celahnya? ¦ Gears have a dead zone. What is $N$ for swings much smaller than the gap?
+ 0
- 1
- Tak hingga ¦ Infinite
- $\frac{4}{\pi}$
^ Tidak ada yang diteruskan. Karena itu robot dengan roda gigi yang longgar terus bergoyang sedikit. ¦ Nothing gets through. That is why robots with loose gears keep rocking slightly.
? Sebuah loop stabil untuk $0 < K < 10$, dan $K = 5$. Apakah saturasi saja bisa memberi siklus batas? ¦ A loop is stable for $0 < K < 10$, and $K = 5$. Can a saturation alone give a limit cycle?
+ Tidak ada yang diramalkan ¦ None is predicted
- Ada, di $N = 2$ ¦ Yes, at $N = 2$
- Ada, di $N = 0.5$ ¦ Yes, at $N = 0.5$
- Ada, untuk setiap loop ¦ Yes, for every loop
^ Saturasi hanya mengecilkan penguatan efektif, dan semua penguatan di bawah 5 stabil. ¦ Saturation only lowers the effective gain, and every gain below 5 is stable.
`),

lesson('ko-tunda', 'ko-nyata', 'Waktu tunda dan sistem tersampel ¦ Delay and sampled systems', 'Bab ini menjelaskan berapa fase yang hilang kalau pengendalinya sebuah komputer, dan seberapa sering komputer itu harus mengukur. ¦ This chapter explains how much phase is lost when the controller is a computer, and how often that computer must measure.', String.raw`
. Sampai sekarang pengendali kita rumus yang bekerja terus-menerus. Dalam kenyataan ia berjalan di mikrokontroler. Setiap $T$ detik ADC (pengubah tegangan menjadi bilangan) mengukur sekali, program menghitung, dan DAC (pengubah bilangan menjadi tegangan) menahan hasilnya sampai langkah berikutnya. Di antara dua pengukuran komputer itu buta. ¦ So far our controllers were formulas that work all the time. In reality they run on a microcontroller. Every $T$ seconds the ADC (which turns a voltage into a number) measures once, the program computes, and the DAC (which turns a number into a voltage) holds the result until the next step. Between two measurements the computer is blind.
: Tunda ¦ Delay :: Sistem yang keluarannya sama dengan masukannya, tetapi terlambat $T_d$. Fungsi alihnya $e^{-sT_d}$. ¦ A system whose output equals its input, but arrives late by $T_d$. Its transfer function is $e^{-sT_d}$.
: Penahan orde nol (ZOH) ¦ Zero-order hold (ZOH) :: Rangkaian yang mempertahankan nilai terakhir sampai nilai baru datang, sehingga keluarannya berbentuk tangga. ¦ A circuit that keeps the last value until a new one arrives, so that its output is a staircase.
@ loop-digital Loop digital: pengukuran, program, dan penahan (ZOH). ¦ A digital loop: sampling, program and hold (ZOH).
. Pengukuran, perhitungan dan penahanan semuanya berakibat sebagai tunda. Tunda tidak mengubah besar sebuah sinus. Ia hanya mengambil fasenya: ¦ Measuring, computing and holding all act as a delay. A delay does not change the size of a sine. It only takes away its phase:
= e^{-sT_d}: \quad |e^{-j\omega T_d}| = 1, \qquad \angle = -\omega T_d
# Penahan adalah tunda setengah langkah ¦ A hold is half a step of delay
{! Penahan orde nol (ZOH) punya respons frekuensi $\frac{1-e^{-j\omega T}}{j\omega T} = e^{-j\omega T/2}\,\frac{\sin(\omega T/2)}{\omega T/2}$ (relatif terhadap sampelnya). Untuk $\omega \ll \frac{2\pi}{T}$ ia hanya sebuah tunda $\frac T2$. ¦ A zero-order hold (ZOH) has frequency response $\frac{1-e^{-j\omega T}}{j\omega T} = e^{-j\omega T/2}\,\frac{\sin(\omega T/2)}{\omega T/2}$ (relative to its samples). For $\omega \ll \frac{2\pi}{T}$ it is just a delay of $\frac T2$.
. **Asumsi:** sinyalnya jauh di bawah frekuensi Nyquist $\frac{\pi}{T}$, jadi salinan spektrum dari [sampling](#/signals/lessons/sampling) boleh diabaikan. ¦ **Assumption:** the signal is far below the Nyquist frequency $\frac{\pi}{T}$, so the spectral copies from [sampling](#/signals/lessons/sampling) may be ignored.
. **Langkah 1: respons impulsnya.** Satu sampel ditahan selama $T$, jadi respons impuls ZOH adalah kotak selebar $T$. Transformasinya $\int_0^Te^{-j\omega t}dt = \frac{1-e^{-j\omega T}}{j\omega}$. Sampling membagi spektrum dengan $T$. ¦ **Step 1: the impulse response.** One sample is held for $T$, so the impulse response of the ZOH is a box of width $T$. Its transform is $\int_0^Te^{-j\omega t}dt = \frac{1-e^{-j\omega T}}{j\omega}$. Sampling divides the spectrum by $T$.
. **Langkah 2: keluarkan $e^{-j\omega T/2}$.** ¦ **Step 2: take out $e^{-j\omega T/2}$.**
= \frac{e^{-j\omega T/2}\left(e^{j\omega T/2}-e^{-j\omega T/2}\right)}{j\omega T} = e^{-j\omega T/2}\,\frac{\sin(\omega T/2)}{\omega T/2}
. **Langkah 3: frekuensi rendah.** Untuk $\omega T = 0.3$ faktor kedua 0.996. Jadi besarnya hampir tetap, dan yang hilang hanya fase $\frac{\omega T}{2}$. $\blacksquare$ ¦ **Step 3: low frequency.** At $\omega T = 0.3$ the second factor is 0.996. So the magnitude hardly changes, and only the phase $\frac{\omega T}{2}$ is lost. $\blacksquare$
. **Artinya.** Tangga yang menahan nilai lama rata-rata terlambat setengah langkah. ¦ **What it means.** A staircase that holds old values is on average half a step late.
. **Batas berlakunya:** di dekat $\omega = \frac\pi T$ hampiran ini gagal, dan kita harus memakai model diskrit yang tepat. ¦ **Where it stops:** near $\omega = \frac\pi T$ the approximation fails, and we need the exact discrete model.
}
. Kalau perhitungannya memakan satu langkah penuh, totalnya $\frac32T$. [Margin fasenya](#/signals/lessons/ko-margin) berkurang sebesar ¦ If the computation takes one full step, the total is $\frac32T$. The [phase margin](#/signals/lessons/ko-margin) then changes by
= \Delta\phi_m = -\tfrac32\,\omega_cT
{= Loop $\frac{10}{s(0.1s+1)}$ punya $\omega_c = 7.86$ rad/s dan $\phi_m = 51.8°$. Seberapa cepat komputernya harus mengukur supaya paling banyak $10°$ yang hilang? ¦ The loop $\frac{10}{s(0.1s+1)}$ has $\omega_c = 7.86$ rad/s and $\phi_m = 51.8°$. How fast must the computer sample to lose at most $10°$?
. **Hitung.** $10° = 0.1745$ rad, jadi $T \le \frac{0.1745}{1.5\cdot7.86} = 14.8$ ms, atau sekitar 68 Hz. ¦ **Compute.** $10° = 0.1745$ rad, so $T \le \frac{0.1745}{1.5\cdot7.86} = 14.8$ ms, or about 68 Hz.
. **Artinya.** Frekuensi silangnya hanya 1.25 Hz! Aturan praktisnya: **ukur 30 sampai 60 kali frekuensi silang**, jauh di atas dua kali menurut Nyquist-Shannon. Teorema sampling berbicara tentang **merekam** sebuah sinyal, bukan tentang bereaksi tepat waktu. ¦ **What it means.** The crossover is only 1.25 Hz! The rule of thumb is to **sample at 30 to 60 times the crossover**, far above the factor two of Nyquist-Shannon. The sampling theorem is about **recording** a signal, not about reacting in time.
}
# Model diskrit yang tepat ¦ The exact discrete model
. Hampiran dengan tunda cukup untuk memilih $T$. Untuk mengetahui kestabilan dengan pasti kita memakai solusi ruang keadaan yang tepat di antara dua sampel. ¦ The delay approximation is enough for choosing $T$. To be certain about stability we use the exact state-space solution between two samples.
{! Sistem $\dot x = Ax + Bu$ dengan $u$ ditahan memenuhi tepat $x[n+1] = \Phi x[n] + \Gamma u[n]$, dengan $\Phi = e^{AT}$ dan $\Gamma = \int_0^Te^{A\tau}d\tau\,B$. Loop $u = -Kx$ stabil jika dan hanya jika semua nilai eigen $\Phi - \Gamma K$ di dalam lingkaran satuan. ¦ The system $\dot x = Ax + Bu$ with $u$ held obeys exactly $x[n+1] = \Phi x[n] + \Gamma u[n]$, with $\Phi = e^{AT}$ and $\Gamma = \int_0^Te^{A\tau}d\tau\,B$. The loop $u = -Kx$ is stable if and only if all eigenvalues of $\Phi - \Gamma K$ lie inside the unit circle.
. **Asumsi:** $u$ tepat konstan di antara sampel, dan perhitungannya tidak memakan waktu. ¦ **Assumptions:** $u$ is exactly constant between samples, and the computation takes no time.
. **Langkah 1: modelnya.** Rumusnya adalah solusi [ruang keadaan](#/signals/lessons/ko-ruang-keadaan) dari $nT$ sampai $(n+1)T$, dengan $u$ dikeluarkan dari integralnya. ¦ **Step 1: the model.** The formula is the [state-space](#/signals/lessons/ko-ruang-keadaan) solution from $nT$ to $(n+1)T$, with $u$ taken out of the integral.
. **Langkah 2: kestabilan di sampelnya.** $x[n] = M^nx[0]$ dengan $M = \Phi - \Gamma K$. Kalau semua $|\lambda| < 1$, bentuk Jordan memberi suku-suku $n^k\lambda^n$, dan semuanya menuju 0. Kalau ada $|\lambda| \ge 1$, mulailah dari vektor eigennya: $|x[n]| = |\lambda|^n|x[0]|$ tidak meluruh. ¦ **Step 2: stability at the samples.** $x[n] = M^nx[0]$ with $M = \Phi - \Gamma K$. If all $|\lambda| < 1$, the Jordan form gives terms $n^k\lambda^n$, all of which tend to 0. If some $|\lambda| \ge 1$, start on its eigenvector: $|x[n]| = |\lambda|^n|x[0]|$ does not decay.
. **Langkah 3: di antara sampel.** Di sana $x(t)$ adalah kombinasi $x[n]$ dan $u[n]$ dengan koefisien yang terbatas, jadi ia ikut meluruh. $\blacksquare$ ¦ **Step 3: between the samples.** There $x(t)$ is a combination of $x[n]$ and $u[n]$ with bounded coefficients, so it decays too. $\blacksquare$
. **Artinya.** Setengah bidang kiri dari waktu kontinu berubah menjadi bagian dalam lingkaran satuan. ¦ **What it means.** The left half-plane of continuous time turns into the inside of the unit circle.
. **Batas berlakunya:** keluaran yang tampak bagus **di sampelnya** bisa bergelombang di antaranya. Selalu simulasikan waktu kontinunya. ¦ **Where it stops:** an output that looks fine **at the samples** can ripple in between. Always simulate continuous time.
}
. Untuk orde dua, $z^2 + bz + c$, ada uji yang cepat yang disebut **kriteria Jury**. Kedua akarnya di dalam lingkaran satuan jika dan hanya jika $|c| < 1$, $1 + b + c > 0$ dan $1 - b + c > 0$. ¦ For second order, $z^2 + bz + c$, there is a quick test called **Jury’s criterion**. Both roots are inside the unit circle if and only if $|c| < 1$, $1 + b + c > 0$ and $1 - b + c > 0$.
{= $P = \frac{1}{s(s+1)}$ dengan $u = K(r-y)$. Di waktu kontinu loop ini stabil untuk semua $K > 0$. Cari batasnya untuk $T = 1$ s. ¦ $P = \frac{1}{s(s+1)}$ with $u = K(r-y)$. In continuous time this loop is stable for all $K > 0$. Find the limit for $T = 1$ s.
. **Model diskritnya.** Dari kereta di bab [ruang keadaan](#/signals/lessons/ko-ruang-keadaan), dengan $E = e^{-1} = 0.368$: ¦ **The discrete model.** From the cart in the chapter on [state space](#/signals/lessons/ko-ruang-keadaan), with $E = e^{-1} = 0.368$:
= G(z) = \frac{(T-1+E)z + (1-E-TE)}{(z-1)(z-E)} = \frac{0.368z + 0.264}{z^2 - 1.368z + 0.368}
. **Polinomnya.** $z^2 + (0.368K - 1.368)z + (0.264K + 0.368)$. ¦ **The polynomial.** $z^2 + (0.368K - 1.368)z + (0.264K + 0.368)$.
. **Uji Jury.** $c < 1$ memberi $K < \frac{0.632}{0.264} = 2.39$. Dua syarat yang lain, $0.632K > 0$ dan $2.736 - 0.104K > 0$, lebih longgar. ¦ **Jury’s test.** $c < 1$ gives $K < \frac{0.632}{0.264} = 2.39$. The other two conditions, $0.632K > 0$ and $2.736 - 0.104K > 0$, are looser.
. **Artinya.** "Stabil untuk semua $K$" berubah menjadi "stabil sampai 2.39", hanya karena komputernya mengukur sekali setiap detik. ¦ **What it means.** "Stable for every $K$" turned into "stable up to 2.39", only because the computer measures once a second.
}
& ko-tersampel Loop itu dengan $K = 1.5$. Geser $T$: titiknya sampel, dan garisnya kenyataan di antaranya. ¦ That loop with $K = 1.5$. Move $T$: the dots are samples, and the line is what happens in between.
# Ringkasan ¦ Summary
| Sumber tunda ¦ Source of delay | Besarnya ¦ Size |
| Penahan (ZOH) ¦ Hold (ZOH) | $\frac T2$ |
| Perhitungan satu langkah ¦ One step of computing | $T$ |
| Fase yang hilang ¦ Phase lost | $\omega_cT_d$ radian ¦ $\omega_cT_d$ radians |
| Laju yang disarankan ¦ Recommended rate | 30 sampai 60 kali frekuensi silang ¦ 30 to 60 times the crossover |
| Kestabilan diskrit ¦ Discrete stability | Semua $\lvert\lambda\rvert < 1$ untuk $\Phi - \Gamma K$ ¦ All $\lvert\lambda\rvert < 1$ for $\Phi - \Gamma K$ |
# Tantangan ¦ Challenges
{ **Hampiran Padé.** Ganti $e^{-sT}$ dengan pecahan $\frac{1-sT/2}{1+sT/2}$. Mengapa bentuk ini, dan apa yang dikatakannya tentang batas $\omega_c$? ¦ **The Padé approximation.** Replace $e^{-sT}$ by the fraction $\frac{1-sT/2}{1+sT/2}$. Why this form, and what does it say about the limit on $\omega_c$?
. **Langkah 1: seberapa baik.** Deretnya $1 - sT + \frac{s^2T^2}{2} - \frac{s^3T^3}{4} + \dots$, yang cocok dengan $e^{-sT}$ sampai orde dua. Besarnya tepat 1 di sumbu $j\omega$, seperti tunda yang sebenarnya. Hampiran Taylor $1 - sT$ gagal di syarat yang kedua. ¦ **Step 1: how good it is.** Its series is $1 - sT + \frac{s^2T^2}{2} - \frac{s^3T^3}{4} + \dots$, which matches $e^{-sT}$ to second order. Its magnitude is exactly 1 on the $j\omega$ axis, like a true delay. The Taylor approximation $1 - sT$ fails the second condition.
. **Langkah 2: batasnya.** Pecahan itu punya **nol di kanan**, di $z = \frac2T$. Menurut tantangan di bab [kompensasi](#/signals/lessons/ko-kompensasi), $\omega_c \le 0.41z = \frac{0.83}{T}$ untuk margin $45°$. Hitungan langsung dengan tunda yang tepat, $90° - \omega_cT \ge 45°$, memberi $\frac{0.785}{T}$. ¦ **Step 2: the limit.** The fraction has a **right-half-plane zero** at $z = \frac2T$. By the challenge in the chapter on [compensation](#/signals/lessons/ko-kompensasi), $\omega_c \le 0.41z = \frac{0.83}{T}$ for a $45°$ margin. A direct calculation with the exact delay, $90° - \omega_cT \ge 45°$, gives $\frac{0.785}{T}$.
. **Artinya.** Bagi pengendali sebuah tunda hampir sama dengan nol di kanan. ¦ **What it means.** To a controller a delay is almost the same thing as a zero on the right.
}
{ **Peramal Smith.** $P = P_0e^{-sT}$. Pengendalinya memuat sebuah model: $C = \frac{C_0}{1 + C_0P_0(1-e^{-sT})}$. Hitung fungsi alih loop tertutupnya, dan temukan di mana trik ini gagal. ¦ **The Smith predictor.** $P = P_0e^{-sT}$. The controller contains a model: $C = \frac{C_0}{1 + C_0P_0(1-e^{-sT})}$. Work out the closed-loop transfer function, and find where the trick fails.
. **Langkah 1: loop tertutupnya.** ¦ **Step 1: the closed loop.**
= \frac{PC}{1+PC} = \frac{C_0P_0e^{-sT}}{1 + C_0P_0(1-e^{-sT}) + C_0P_0e^{-sT}} = \frac{C_0P_0}{1+C_0P_0}\,e^{-sT}
. **Artinya.** Tundanya keluar dari penyebut. Kita bisa merancang $C_0$ seolah-olah tidak ada tunda, dan hasilnya hanya terlambat $T$. ¦ **What it means.** The delay has left the denominator. We can design $C_0$ as if there were none, and the result is merely $T$ late.
. **Langkah 2: di mana ia gagal.** Pertama, kalau $P_0$ tidak stabil, kutubnya saling menghapus di dalam dan meledak. Kedua, kalau tunda di model salah $\Delta T$, sisa $C_0P_0(e^{-sT} - e^{-s(T+\Delta T)})$ kembali ke penyebut, dan $C_0$ yang agresif bisa menjadi tidak stabil. Ketiga, gangguan tetap tidak terlihat sebelum $T$ lewat, karena tidak ada pengendali yang tahu masa depan. ¦ **Step 2: where it fails.** First, if $P_0$ is unstable, its poles cancel inside and explode. Second, if the delay in the model is off by $\Delta T$, the remainder $C_0P_0(e^{-sT} - e^{-s(T+\Delta T)})$ returns to the denominator, and an aggressive $C_0$ can become unstable. Third, a disturbance still stays unseen until $T$ has passed, because no controller knows the future.
}
{ **Batas kekakuan.** $\ddot x = u$ disampel dengan $u = -K_px[n] - K_dv[n]$. Cari daerah stabilnya, dan buktikan bahwa $K_dT$ tidak bisa lebih dari 2. ¦ **The limit on stiffness.** $\ddot x = u$ is sampled with $u = -K_px[n] - K_dv[n]$. Find the stable region, and prove that $K_dT$ cannot exceed 2.
. **Langkah 1: matriksnya.** Dengan $p = K_pT^2$ dan $q = K_dT$: $M = \begin{pmatrix}1-\frac p2 & T(1-\frac q2)\\ -\frac pT & 1-q\end{pmatrix}$. Jejaknya $2 - \frac p2 - q$, dan determinannya $1 + \frac p2 - q$. ¦ **Step 1: the matrix.** With $p = K_pT^2$ and $q = K_dT$: $M = \begin{pmatrix}1-\frac p2 & T(1-\frac q2)\\ -\frac pT & 1-q\end{pmatrix}$. Its trace is $2 - \frac p2 - q$, and its determinant $1 + \frac p2 - q$.
. **Langkah 2: Jury.** $c < 1$ berarti $q > \frac p2$. Lalu $1 - \mathrm{tr} + c = p > 0$, dan $1 + \mathrm{tr} + c = 4 - 2q > 0$, jadi $q < 2$. Daerahnya segitiga $0 < \frac p2 < q < 2$. $\blacksquare$ ¦ **Step 2: Jury.** $c < 1$ means $q > \frac p2$. Next, $1 - \mathrm{tr} + c = p > 0$, and $1 + \mathrm{tr} + c = 4 - 2q > 0$, so $q < 2$. The region is the triangle $0 < \frac p2 < q < 2$. $\blacksquare$
. **Artinya.** Akibatnya $K_p < \frac{4}{T^2}$. Kekakuan terbesar yang bisa dirasakan tanganmu di alat haptik, yaitu alat yang meniru rasa sentuhan, ditentukan oleh **laju sampling**, bukan oleh motornya. Karena itu alat seperti itu berjalan di 1 kHz atau lebih. ¦ **What it means.** Hence $K_p < \frac{4}{T^2}$. The greatest stiffness your hand can feel in a haptic device, which imitates the sense of touch, is set by the **sampling rate**, not by the motor. That is why such devices run at 1 kHz or more.
}
? $\omega_c = 100$ rad/s dan tunda totalnya 3 ms. Berapa fase yang hilang? ¦ $\omega_c = 100$ rad/s and the total delay is 3 ms. How much phase is lost?
+ $17°$
- $0.3°$
- $30°$
- $1.7°$
^ $100\cdot0.003 = 0.3$ rad, dan itu $17°$. ¦ $100\cdot0.003 = 0.3$ rad, which is $17°$.
? Sebuah komputer mengukur setiap $T$ dan memakai ZOH, tanpa waktu hitung. Berapa tunda efektifnya? ¦ A computer samples every $T$ and uses a ZOH, with no computing time. What is the effective delay?
+ $\frac T2$
- $T$
- $0$
- $\frac32T$
^ Itu umur rata-rata nilai yang ditahan. ¦ That is the average age of the held value.
? Polinom karakteristiknya $z^2 - 0.5z + 0.9$. Apakah loop ini stabil? ¦ The characteristic polynomial is $z^2 - 0.5z + 0.9$. Is this loop stable?
+ Ya, karena $|z| = 0.95$ ¦ Yes, because $|z| = 0.95$
- Tidak, karena $|z| > 1$ ¦ No, because $|z| > 1$
- Ia tepat di batas kestabilan ¦ It is exactly at the stability limit
- Itu tidak bisa ditentukan ¦ It cannot be decided
^ Akarnya kompleks, dengan $|z|^2 = 0.9$. ¦ The roots are complex, with $|z|^2 = 0.9$.
? Mengapa mengukur dua kali frekuensi silang (Nyquist-Shannon) tidak cukup untuk kendali? ¦ Why is sampling at twice the crossover (Nyquist-Shannon) not enough for control?
+ Tundanya mengambil jauh lebih banyak dari margin fasenya ¦ The delay takes far more than the phase margin
- Sinyalnya tidak bisa direkonstruksi ¦ The signal cannot be reconstructed
- ADC-nya terlalu berderau ¦ The ADC is too noisy
- Itu sebenarnya cukup ¦ It is in fact enough
^ $T = \frac{\pi}{\omega_c}$ berarti ZOH saja sudah menghilangkan fase $\frac{\omega_cT}{2} = 90°$. ¦ $T = \frac{\pi}{\omega_c}$ means that the ZOH alone takes away a phase of $\frac{\omega_cT}{2} = 90°$.
? Apa yang diubah oleh sebuah tunda di diagram Bode sebuah loop? ¦ What does a delay change in the Bode plot of a loop?
+ Hanya fasenya ¦ Only the phase
- Hanya besarnya ¦ Only the magnitude
- Besar dan fasenya ¦ Both the magnitude and the phase
- Tidak ada yang berubah ¦ Nothing changes
^ $|e^{-j\omega T}| = 1$. Karena itu $\omega_c$ tetap, sedangkan marginnya habis. ¦ $|e^{-j\omega T}| = 1$. That is why $\omega_c$ stays while the margin runs out.
? Apa yang dilakukan peramal Smith? ¦ What does the Smith predictor do?
+ Ia mengeluarkan tunda dari persamaan karakteristik, tetapi tidak dari responsnya ¦ It takes the delay out of the characteristic equation, but not out of the response
- Ia menghilangkan tunda sama sekali ¦ It removes the delay completely
- Ia membuat gangguan terlihat lebih cepat ¦ It makes disturbances visible sooner
- Ia membuat sistem yang tidak stabil mudah dikendalikan ¦ It makes unstable plants easy to control
^ Responsnya tetap terlambat $T$. ¦ The response is still $T$ late.
`),
];
