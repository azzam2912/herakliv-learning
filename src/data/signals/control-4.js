// Modelling and control, part 4: describing functions, delay and sampled systems. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const CONTROL_REAL = [
lesson('ko-deskripsi', 'ko-nyata', 'Nonlinear dan fungsi deskripsi ¦ Nonlinear loops and describing functions', 'Kulkas, kaki yang gemetar, dan pesawat yang bergoyang: ayunan yang besarnya tetap dan nggak bisa dijelaskan teori linear. ¦ Fridges, shaking legs and rocking aircraft: swings of fixed size that linear theory cannot explain.', String.raw`
. Loop linear punya tiga nasib: meluruh, meledak, atau (kebetulan yang nggak mungkin bertahan) berayun tetap. Kenyataannya banyak loop berayun tetap dengan **amplitudo yang selalu sama**, dari mana pun mulainya. Itu **siklus batas**, dan ia hanya ada di sistem nonlinear. ¦ A linear loop has three fates: decay, explode, or (a coincidence that cannot last) swing steadily. In reality many loops swing steadily with **always the same amplitude**, wherever they start. That is a **limit cycle**, and it exists only in nonlinear systems.
# Penguatan yang bergantung pada amplitudo ¦ A gain that depends on amplitude
. Masukkan $A\sin\omega t$ ke nonlinearitas $f$. Keluarannya periodik dengan banyak harmonik. Simpan harmonik pertamanya saja: ¦ Feed $A\sin\omega t$ into a nonlinearity $f$. The output is periodic with many harmonics. Keep only the first:
= N(A) = \frac{b_1 + ja_1}{A}, \qquad b_1 = \frac1\pi\int_0^{2\pi}f(A\sin\theta)\sin\theta\,d\theta, \quad a_1 = \frac1\pi\int_0^{2\pi}f(A\sin\theta)\cos\theta\,d\theta
{! Relay $f = M\,\mathrm{sgn}(x)$ punya $N(A) = \frac{4M}{\pi A}$. Saturasi (kemiringan 1, batas $\pm\delta$) punya $N(A) = \frac2\pi\left(\arcsin\frac\delta A + \frac\delta A\sqrt{1-\frac{\delta^2}{A^2}}\right)$ untuk $A > \delta$. ¦ A relay $f = M\,\mathrm{sgn}(x)$ has $N(A) = \frac{4M}{\pi A}$. A saturation (slope 1, limits $\pm\delta$) has $N(A) = \frac2\pi\left(\arcsin\frac\delta A + \frac\delta A\sqrt{1-\frac{\delta^2}{A^2}}\right)$ for $A > \delta$.
. **Asumsi:** $f$ ganjil dan tanpa ingatan, jadi $a_1 = 0$ dan $N$ real. ¦ **Assumption:** $f$ is odd and memoryless, so $a_1 = 0$ and $N$ is real.
. **Relay:** keluarannya $M$ di separuh pertama periode, jadi $b_1 = \frac{2}{\pi}\int_0^\pi M\sin\theta\,d\theta = \frac{4M}{\pi}$. ¦ **Relay:** its output is $M$ in the first half period, so $b_1 = \frac{2}{\pi}\int_0^\pi M\sin\theta\,d\theta = \frac{4M}{\pi}$.
. **Saturasi:** dengan $\sin\beta = \frac\delta A$ dan simetri seperempat periode, ¦ **Saturation:** with $\sin\beta = \frac\delta A$ and quarter-period symmetry,
= b_1 = \frac4\pi\left(\int_0^\beta A\sin^2\theta\,d\theta + \int_\beta^{\pi/2}\delta\sin\theta\,d\theta\right) = \frac4\pi\left(\frac{A\beta}{2} - \frac{A\sin2\beta}{4} + \delta\cos\beta\right)
. Pakai $\delta = A\sin\beta$, jadi $\delta\cos\beta = \frac A2\sin2\beta$: $b_1 = \frac{2A}{\pi}\left(\beta + \tfrac12\sin2\beta\right)$. Bagi dengan $A$. $\blacksquare$ ¦ Use $\delta = A\sin\beta$, so $\delta\cos\beta = \frac A2\sin2\beta$: $b_1 = \frac{2A}{\pi}\left(\beta + \tfrac12\sin2\beta\right)$. Divide by $A$. $\blacksquare$
. $N$ saturasi turun dari 1 ke 0 seiring $A$: makin besar ayunannya, makin lemah loopnya. ¦ The saturation's $N$ falls from 1 to 0 as $A$ grows: the bigger the swing, the weaker the loop.
. **Batas berlakunya:** $N$ bukan fungsi alih. Superposisi nggak berlaku, dan $N$ hanya benar untuk satu sinus. ¦ **Where it stops:** $N$ is not a transfer function. Superposition fails, and $N$ is right only for a single sine.
}
| Nonlinearitas ¦ Nonlinearity | $N(A)$ | Untuk $A \to \infty$ ¦ As $A \to \infty$
| Relay $\pm M$ | $\frac{4M}{\pi A}$ | 0
| Saturasi ¦ Saturation | $1 \to 0$ | $\frac{4\delta}{\pi A}$
| Zona mati (celah $\pm\delta$) ¦ Dead zone (gap $\pm\delta$) | $1 - N_{sat}$ | 1
| Relay dengan histeresis $h$ ¦ Relay with hysteresis $h$ | $\frac{4M}{\pi A^2}\left(\sqrt{A^2-h^2} - jh\right)$ | 0
# Ramalan siklus batas ¦ Predicting limit cycles
{! Kalau loop $f \to G(s)$ berayun tetap dan $G$ menyaring harmonik tinggi, maka $1 + N(A)G(j\omega) = 0$, atau $G(j\omega) = -\frac{1}{N(A)}$. ¦ If the loop $f \to G(s)$ swings steadily and $G$ filters out the higher harmonics, then $1 + N(A)G(j\omega) = 0$, or $G(j\omega) = -\frac{1}{N(A)}$.
. **Asumsi:** (1) $f$ nggak bergantung waktu dan rata-rata keluarannya nol; (2) $|G(jk\omega)| \ll |G(j\omega)|$ untuk $k = 3, 5, \dots$; (3) nggak ada masukan dari luar. ¦ **Assumption:** (1) $f$ does not depend on time and its output averages to zero; (2) $|G(jk\omega)| \ll |G(j\omega)|$ for $k = 3, 5, \dots$; (3) there is no outside input.
. Misalkan masukan $f$ adalah $A\sin\omega t$. Keluarannya $\approx$ harmonik pertama dengan fasor $N(A)\cdot A$ ditambah harmonik yang dibuang $G$. Setelah lewat $G$ dan tanda minus, fasornya $-G(j\omega)N(A)A$, dan itu harus sama dengan $A$ yang kita mulai. $\blacksquare$ ¦ Let the input of $f$ be $A\sin\omega t$. Its output is $\approx$ a first harmonic with phasor $N(A)\cdot A$ plus harmonics that $G$ removes. After passing $G$ and the minus sign the phasor is $-G(j\omega)N(A)A$, which must equal the $A$ we started with. $\blacksquare$
. **Bacaannya:** gambar kurva Nyquist $G$, lalu kurva $-\frac{1}{N(A)}$. Titik potong memberi $A$ dan $\omega$. Kurva $-\frac1N$ menggantikan titik $-1$. ¦ **How to read it:** draw the Nyquist curve of $G$, then the curve $-\frac{1}{N(A)}$. An intersection gives $A$ and $\omega$. The curve $-\frac1N$ takes the place of the point $-1$.
. **Batas berlakunya:** ini hampiran, bukan teorema. Kalau $G$ menyaring dengan buruk, angkanya meleset, dan kadang siklusnya nggak ada sama sekali. ¦ **Where it stops:** this is an approximation, not a theorem. If $G$ filters badly the numbers are off, and sometimes the cycle does not exist at all.
}
{= Relay $\pm1$ mengendalikan $G = \frac{1}{(s+1)^3}$. Ramalkan ayunannya dan bandingkan dengan simulasi. ¦ A relay $\pm1$ controls $G = \frac{1}{(s+1)^3}$. Predict the swing and compare with simulation.
. $-\frac1N = -\frac{\pi A}{4}$ ada di sumbu real negatif. $G$ memotongnya di $\omega = \sqrt3$ dengan $G = -\frac18$. ¦ $-\frac1N = -\frac{\pi A}{4}$ lies on the negative real axis. $G$ cuts it at $\omega = \sqrt3$ with $G = -\frac18$.
= A = \frac{4}{8\pi} = 0.159, \qquad T = \frac{2\pi}{\sqrt3} = 3.63\ \text{s}
. Simulasi: amplitudo 0.163 dan periode 3.68 s. Meleset 2%, karena harmonik ketiga sampai di keluaran hanya sebesar $\frac13\cdot\frac{8}{28^{1.5}} = 1.8\%$. ¦ Simulation: amplitude 0.163 and period 3.68 s. It is 2% off, because the third harmonic reaches the output at only $\frac13\cdot\frac{8}{28^{1.5}} = 1.8\%$.
}
& ko-relay Keluaran loop relay itu dari titik awal yang berbeda. Geser titik awalnya: ayunan akhirnya selalu sama. ¦ The output of that relay loop from different starting points. Move the start: the final swing is always the same.
{= Loop stabil bersyarat $K\frac{(s+1)^2}{s^3}$ dengan $K = 2$ (materi [Nyquist](#/signals/lessons/ko-nyquist)) dan aktuator yang jenuh di $\pm1$. Seberapa besar gangguan yang boleh datang? ¦ The conditionally stable loop $K\frac{(s+1)^2}{s^3}$ with $K = 2$ (lesson [Nyquist](#/signals/lessons/ko-nyquist)) and an actuator that saturates at $\pm1$. How large a disturbance is allowed?
. Loop linearnya stabil untuk penguatan di atas $\frac12$, dan penguatan efektifnya $2N(A)$. Batasnya $N(A) = \frac14$, yang dipenuhi $A = 5.06$. ¦ The linear loop is stable for gains above $\frac12$, and the effective gain is $2N(A)$. The limit is $N(A) = \frac14$, met at $A = 5.06$.
. Siklus ini **nggak stabil**: ayunan sedikit di bawah 5.06 punya penguatan cukup dan meluruh, sedikit di atasnya penguatannya kurang dan meledak. Simulasi dari ayunan 6 meluruh, dari 10 meledak. Ayunan pertama bukan sinus tunak, jadi batasnya kira-kira saja. Yang pasti: **loop ini stabil di kertas dan punya jurang di sampingnya.** ¦ This cycle is **unstable**: a swing slightly below 5.06 has enough gain and decays, slightly above it has too little and explodes. Simulated from a swing of 6 it decays, from 10 it explodes. The first swing is not a steady sine, so the limit is only approximate. What is certain: **this loop is stable on paper and has a cliff beside it.**
}
# Kapan ia salah ¦ When it is wrong
{! Relay $\pm M$ dengan histeresis $h$ mengendalikan $G = \frac{k}{\tau s+1}$, $kM > h$. Periodenya **tepat** $2\tau\ln\frac{kM+h}{kM-h}$. ¦ A relay $\pm M$ with hysteresis $h$ controls $G = \frac{k}{\tau s+1}$, $kM > h$. Its period is **exactly** $2\tau\ln\frac{kM+h}{kM-h}$.
. **Asumsi:** relay pindah seketika saat keluaran mencapai $\pm h$. ¦ **Assumption:** the relay switches at once when the output reaches $\pm h$.
. Setelah pindah ke $+M$ di $y = -h$, $y$ mendekati $kM$ secara eksponensial: $y = kM - (kM+h)e^{-t/\tau}$. Ia mencapai $+h$ saat $e^{-t/\tau} = \frac{kM-h}{kM+h}$. Separuh yang lain simetris. $\blacksquare$ ¦ After switching to $+M$ at $y = -h$, $y$ heads exponentially for $kM$: $y = kM - (kM+h)e^{-t/\tau}$. It reaches $+h$ when $e^{-t/\tau} = \frac{kM-h}{kM+h}$. The other half is symmetric. $\blacksquare$
. Dengan $kM = 1$, $h = 0.2$, $\tau = 1$: 0.811 s. Fungsi deskripsi meramalkan 1.01 s, meleset 25%, karena sistem orde satu hampir nggak menyaring harmonik ketiga. ¦ With $kM = 1$, $h = 0.2$, $\tau = 1$: 0.811 s. The describing function predicts 1.01 s, 25% off, because a first-order plant hardly filters the third harmonic.
. **Batas berlakunya:** rumus tepat seperti ini hanya ada untuk kasus sederhana. Untuk yang lain: ramalkan dengan $N(A)$, lalu simulasikan. ¦ **Where it stops:** exact formulas like this exist only for simple cases. For the rest: predict with $N(A)$, then simulate.
}
# Tantangan ¦ Challenges
{ (Penala otomatis Åström-Hägglund) Pasang relay sebagai ganti PID dan biarkan loopnya berayun. Buktikan $K_u \approx \frac{4d}{\pi a}$, dengan $d$ amplitudo relay dan $a$ amplitudo keluaran. Kenapa cara ini lebih aman dari Ziegler-Nichols? ¦ (Åström-Hägglund autotuner) Put a relay in place of the PID and let the loop swing. Prove $K_u \approx \frac{4d}{\pi a}$, with $d$ the relay amplitude and $a$ the output amplitude. Why is this safer than Ziegler-Nichols?
. $N(a) = \frac{4d}{\pi a}$ adalah penguatan efektif saat loop berayun tetap. Itu persis definisi $K_u$, dan periodenya $T_u$. $\blacksquare$ ¦ $N(a) = \frac{4d}{\pi a}$ is the effective gain while the loop swings steadily. That is exactly the definition of $K_u$, and its period is $T_u$. $\blacksquare$
. Dengan Ziegler-Nichols kamu menaikkan penguatan sampai batas ledakan. Relay menemukan batas yang sama dengan ayunan yang besarnya kamu pilih lewat $d$, dan ia nggak pernah bisa meledak kalau sistemnya stabil. Tombol "auto-tune" di pengendali industri bekerja seperti ini. ¦ With Ziegler-Nichols you raise the gain to the edge of explosion. The relay finds the same edge with a swing whose size you choose through $d$, and it can never explode if the plant is stable. The "auto-tune" button on industrial controllers works like this.
}
{ Kapan titik potong $G$ dan $-\frac1N$ memberi siklus yang stabil? Turunkan aturannya dari kriteria Nyquist, untuk $G$ tanpa kutub kanan. ¦ When does an intersection of $G$ and $-\frac1N$ give a stable cycle? Derive the rule from Nyquist's criterion, for $G$ without right-half-plane poles.
. Anggap $-\frac{1}{N(A)}$ sebagai titik kritis. Kalau dilingkari kurva $G$, amplitudonya tumbuh. Kalau nggak, amplitudonya turun. ¦ Treat $-\frac{1}{N(A)}$ as the critical point. If the curve $G$ encircles it, the amplitude grows. If not, it falls.
. Siklus stabil kalau $A$ yang sedikit lebih **besar** jatuh di **luar** kurva (turun kembali) dan $A$ yang sedikit lebih kecil di dalam (tumbuh kembali). Jadi: kurva $-\frac1N$ harus **keluar** dari $G$ saat $A$ naik. Relay dengan $\frac{1}{(s+1)^3}$: keluar, stabil. Contoh saturasi stabil bersyarat: masuk, nggak stabil. $\blacksquare$ ¦ The cycle is stable if a slightly **larger** $A$ falls **outside** the curve (shrinks back) and a slightly smaller one inside (grows back). So the curve $-\frac1N$ must **leave** $G$ as $A$ rises. Relay with $\frac{1}{(s+1)^3}$: leaves, stable. The conditionally stable saturation example: enters, unstable. $\blacksquare$
}
{ Relay tanpa histeresis mengendalikan $G = \frac{1}{s(s+1)}$. Fungsi deskripsi bilang apa? Apa yang terjadi di alat sungguhan? ¦ A relay without hysteresis controls $G = \frac{1}{s(s+1)}$. What does the describing function say? What happens on real hardware?
. $-\frac1N$ di sumbu real negatif, dan $G$ (fase antara $-90°$ dan $-180°$) nggak pernah menyentuhnya untuk $\omega$ berhingga. Titik potongnya di $\omega \to \infty$ dengan $A \to 0$: ayunan yang makin cepat dan makin kecil. ¦ $-\frac1N$ is on the negative real axis, and $G$ (phase between $-90°$ and $-180°$) never touches it for finite $\omega$. The intersection is at $\omega \to \infty$ with $A \to 0$: an ever faster, ever smaller swing.
. Di alat sungguhan ada tunda kecil $T$, yang memberi titik potong berhingga: $\arctan\frac1\omega = \omega T$, jadi $\omega \approx \frac{1}{\sqrt T}$ dan $A = \frac4\pi|G| \approx \frac{4T}{\pi}$. Dengan $T = 1$ ms: sekitar 5 Hz dan amplitudo 0.0013. Relaynya **bergetar** (chattering) sampai aus. Histeresis atau zona mati dipasang untuk mencegahnya. ¦ On real hardware there is a small delay $T$, which gives a finite intersection: $\arctan\frac1\omega = \omega T$, so $\omega \approx \frac{1}{\sqrt T}$ and $A = \frac4\pi|G| \approx \frac{4T}{\pi}$. With $T = 1$ ms: about 5 Hz and amplitude 0.0013. The relay **chatters** until it wears out. Hysteresis or a dead zone is added to prevent it.
}
? Apa yang membedakan siklus batas dari ayunan sistem linear di batas kestabilan? ¦ What sets a limit cycle apart from a linear system swinging at its stability limit?
+ Amplitudonya nggak bergantung pada titik awal ¦ Its amplitude does not depend on the start
- Bentuknya selalu sinus ¦ It is always a sine
- Frekuensinya selalu lebih tinggi ¦ Its frequency is always higher
- Ia butuh masukan periodik ¦ It needs a periodic input
^ Sistem linear mengalikan amplitudo awal dengan 1 selamanya. ¦ A linear system multiplies the initial amplitude by 1 forever.
? Relay $\pm5$ diberi sinus beramplitudo 2. $N$? ¦ A relay $\pm5$ is driven by a sine of amplitude 2. $N$?
+ 3.18
- 2.5
- 10
- 6.37
^ $\frac{4\cdot5}{2\pi}$.
? Kenapa hanya harmonik pertama yang dipakai? ¦ Why is only the first harmonic used?
+ Karena $G$ biasanya low-pass dan meredam sisanya ¦ Because $G$ is usually low-pass and damps the rest
- Karena harmonik lain nol ¦ Because the other harmonics are zero
- Karena $f$ ganjil ¦ Because $f$ is odd
- Karena relay nggak menghasilkan harmonik ¦ Because relays make no harmonics
^ Keluaran relay adalah gelombang kotak: harmonik ketiganya 33%. $G$ yang membuangnya. ¦ A relay puts out a square wave: its third harmonic is 33%. It is $G$ that removes it.
? Penala otomatis dengan $d = 1$ mengukur ayunan $a = 0.5$ dan periode 4 s. $K_u$? ¦ An autotuner with $d = 1$ measures a swing $a = 0.5$ and period 4 s. $K_u$?
+ 2.55
- 2
- 0.5
- 8
^ $\frac{4}{0.5\pi}$.
? Zona mati di roda gigi: untuk ayunan yang jauh lebih kecil dari celahnya, $N$... ¦ A dead zone in gears: for swings much smaller than the gap, $N$...
+ 0
- 1
- Tak hingga ¦ Infinite
- $\frac{4}{\pi}$
^ Nggak ada yang diteruskan. Karena itu robot dengan roda gigi longgar bergoyang kecil terus. ¦ Nothing gets through. That is why robots with loose gears keep rocking slightly.
? Saturasi di loop yang stabil untuk $0 < K < 10$ dengan $K = 5$. Siklus batas dari saturasi saja? ¦ A saturation in a loop stable for $0 < K < 10$ with $K = 5$. A limit cycle from the saturation alone?
+ Nggak diramalkan ¦ None predicted
- Diramalkan di $N = 2$ ¦ Predicted at $N = 2$
- Diramalkan di $N = 0.5$ ¦ Predicted at $N = 0.5$
- Selalu ada ¦ There always is one
^ Saturasi hanya mengecilkan penguatan efektif, dan semua penguatan di bawah 5 stabil. ¦ Saturation only lowers the effective gain, and every gain below 5 is stable.
`),

lesson('ko-tunda', 'ko-nyata', 'Waktu tunda dan sistem tersampel ¦ Delay and sampled systems', 'Komputer hanya melihat dunia sesekali. Berapa fase yang hilang, dan seberapa cepat ia harus mengedip. ¦ A computer only glimpses the world now and then. How much phase is lost, and how fast it must blink.', String.raw`
. Pengendalimu berjalan di mikrokontroler: ADC mengukur tiap $T$, program menghitung, DAC menahan hasilnya sampai langkah berikutnya. Tiga hal itu semuanya **tunda**, dan tunda hanya mengambil fase. ¦ Your controller runs on a microcontroller: the ADC measures every $T$, the program computes, the DAC holds the result until the next step. All three are **delay**, and delay only takes phase.
@ loop-digital Loop digital: sampling, program, dan penahan (ZOH). ¦ A digital loop: sampling, program and hold (ZOH).
= e^{-sT_d}: \quad |e^{-j\omega T_d}| = 1, \qquad \angle = -\omega T_d
# Penahan adalah tunda setengah langkah ¦ A hold is half a step of delay
{! Penahan orde nol (ZOH) punya respons frekuensi $\frac{1-e^{-j\omega T}}{j\omega T} = e^{-j\omega T/2}\,\frac{\sin(\omega T/2)}{\omega T/2}$ (relatif terhadap sampelnya). Untuk $\omega \ll \frac{2\pi}{T}$ ia hanyalah tunda $\frac T2$. ¦ A zero-order hold (ZOH) has frequency response $\frac{1-e^{-j\omega T}}{j\omega T} = e^{-j\omega T/2}\,\frac{\sin(\omega T/2)}{\omega T/2}$ (relative to its samples). For $\omega \ll \frac{2\pi}{T}$ it is just a delay of $\frac T2$.
. **Asumsi:** sinyalnya jauh di bawah frekuensi Nyquist, jadi salinan spektrumnya diabaikan. ¦ **Assumption:** the signal is far below the Nyquist frequency, so spectral copies are ignored.
. Respons impuls ZOH kotak selebar $T$. Transformasinya $\int_0^Te^{-j\omega t}dt = \frac{1-e^{-j\omega T}}{j\omega}$. Sampling membagi spektrum dengan $T$. Keluarkan $e^{-j\omega T/2}$: ¦ The ZOH impulse response is a box of width $T$. Its transform is $\int_0^Te^{-j\omega t}dt = \frac{1-e^{-j\omega T}}{j\omega}$. Sampling divides the spectrum by $T$. Take out $e^{-j\omega T/2}$:
= \frac{e^{-j\omega T/2}\left(e^{j\omega T/2}-e^{-j\omega T/2}\right)}{j\omega T} = e^{-j\omega T/2}\,\frac{\sin(\omega T/2)}{\omega T/2}
. Untuk $\omega T = 0.3$ faktor kedua 0.996. Jadi besarnya hampir tetap dan yang hilang hanya fase $\frac{\omega T}{2}$. $\blacksquare$ Secara gambar: tangga yang menahan nilai lama rata-rata terlambat setengah langkah. ¦ At $\omega T = 0.3$ the second factor is 0.996. So the magnitude hardly changes and only the phase $\frac{\omega T}{2}$ is lost. $\blacksquare$ In a picture: a staircase holding old values is on average half a step late.
. **Batas berlakunya:** di dekat $\omega = \frac\pi T$ hampiran ini gagal, dan kamu harus memakai model diskrit yang tepat. ¦ **Where it stops:** near $\omega = \frac\pi T$ the approximation fails and you need the exact discrete model.
}
. Tambahkan waktu hitung satu langkah penuh dan totalnya $\frac32T$: ¦ Add one full step of computing time and the total is $\frac32T$:
= \Delta\phi_m = -\tfrac32\,\omega_cT
{= Loop $\frac{10}{s(0.1s+1)}$ punya $\omega_c = 7.86$ rad/s dan $\phi_m = 51.8°$. Seberapa cepat komputernya supaya paling banyak $10°$ hilang? ¦ The loop $\frac{10}{s(0.1s+1)}$ has $\omega_c = 7.86$ rad/s and $\phi_m = 51.8°$. How fast must the computer be to lose at most $10°$?
. $10° = 0.1745$ rad, jadi $T \le \frac{0.1745}{1.5\cdot7.86} = 14.8$ ms, sekitar 68 Hz. ¦ $10° = 0.1745$ rad, so $T \le \frac{0.1745}{1.5\cdot7.86} = 14.8$ ms, about 68 Hz.
. Frekuensi silangnya cuma 1.25 Hz! Aturan praktisnya: **sampling 30 sampai 60 kali frekuensi silang**, jauh di atas dua kali menurut Nyquist-Shannon. Teorema sampling bicara soal **merekam** sinyal, bukan soal bereaksi tepat waktu. ¦ The crossover is only 1.25 Hz! The rule of thumb: **sample at 30 to 60 times the crossover**, far above the factor two of Nyquist-Shannon. The sampling theorem is about **recording** a signal, not about reacting in time.
}
# Model diskrit yang tepat ¦ The exact discrete model
{! Sistem $\dot x = Ax + Bu$ dengan $u$ ditahan memenuhi tepat $x[n+1] = \Phi x[n] + \Gamma u[n]$, $\Phi = e^{AT}$, $\Gamma = \int_0^Te^{A\tau}d\tau\,B$. Loop $u = -Kx$ stabil jika dan hanya jika semua nilai eigen $\Phi - \Gamma K$ di dalam lingkaran satuan. ¦ The system $\dot x = Ax + Bu$ with $u$ held obeys exactly $x[n+1] = \Phi x[n] + \Gamma u[n]$, $\Phi = e^{AT}$, $\Gamma = \int_0^Te^{A\tau}d\tau\,B$. The loop $u = -Kx$ is stable if and only if all eigenvalues of $\Phi - \Gamma K$ lie inside the unit circle.
. **Asumsi:** $u$ tepat konstan di antara sampel, tanpa waktu hitung. ¦ **Assumption:** $u$ exactly constant between samples, no computing time.
. Rumusnya adalah solusi [ruang keadaan](#/signals/lessons/ko-ruang-keadaan) dari $nT$ sampai $(n+1)T$ dengan $u$ keluar dari integral. ¦ The formula is the [state-space](#/signals/lessons/ko-ruang-keadaan) solution from $nT$ to $(n+1)T$ with $u$ taken out of the integral.
. Kestabilan: $x[n] = M^nx[0]$ dengan $M = \Phi - \Gamma K$. Kalau semua $|\lambda| < 1$, bentuk Jordan memberi suku $n^k\lambda^n \to 0$. Kalau ada $|\lambda| \ge 1$, mulai dari vektor eigennya dan $|x[n]| = |\lambda|^n|x[0]|$ nggak meluruh. Di antara sampel, $x(t) = $ kombinasi berhingga dari $x[n]$ dan $u[n]$, jadi ikut meluruh. $\blacksquare$ ¦ Stability: $x[n] = M^nx[0]$ with $M = \Phi - \Gamma K$. If all $|\lambda| < 1$, the Jordan form gives terms $n^k\lambda^n \to 0$. If some $|\lambda| \ge 1$, start on its eigenvector and $|x[n]| = |\lambda|^n|x[0]|$ does not decay. Between samples $x(t)$ is a bounded combination of $x[n]$ and $u[n]$, so it decays too. $\blacksquare$
. **Batas berlakunya:** keluaran yang bagus **di sampel** bisa bergelombang di antaranya. Selalu simulasikan waktu kontinunya. ¦ **Where it stops:** an output that looks fine **at the samples** can ripple in between. Always simulate continuous time.
}
. Untuk orde dua, $z^2 + bz + c$, ujinya cepat (**kriteria Jury**): $|c| < 1$, $1 + b + c > 0$, $1 - b + c > 0$. ¦ For second order, $z^2 + bz + c$, there is a quick test (**Jury's criterion**): $|c| < 1$, $1 + b + c > 0$, $1 - b + c > 0$.
{= $P = \frac{1}{s(s+1)}$ dengan $u = K(r-y)$. Di waktu kontinu ia stabil untuk semua $K > 0$. Cari batasnya untuk $T = 1$ s. ¦ $P = \frac{1}{s(s+1)}$ with $u = K(r-y)$. In continuous time it is stable for all $K > 0$. Find the limit for $T = 1$ s.
. Dari kereta di materi Ruang keadaan, dengan $E = e^{-1} = 0.368$: ¦ From the cart in the State space lesson, with $E = e^{-1} = 0.368$:
= G(z) = \frac{(T-1+E)z + (1-E-TE)}{(z-1)(z-E)} = \frac{0.368z + 0.264}{z^2 - 1.368z + 0.368}
. Karakteristik: $z^2 + (0.368K - 1.368)z + (0.264K + 0.368)$. $c < 1$ memberi $K < \frac{0.632}{0.264} = 2.39$. Dua syarat lain: $0.632K > 0$ dan $2.736 - 0.104K > 0$, lebih longgar. ¦ Characteristic: $z^2 + (0.368K - 1.368)z + (0.264K + 0.368)$. $c < 1$ gives $K < \frac{0.632}{0.264} = 2.39$. The other two: $0.632K > 0$ and $2.736 - 0.104K > 0$, which are looser.
. "Stabil untuk semua $K$" berubah jadi "stabil sampai 2.39" hanya karena komputernya mengedip tiap detik. ¦ "Stable for every $K$" turned into "stable up to 2.39" only because the computer blinks once a second.
}
& ko-tersampel Loop itu dengan $K = 1.5$. Geser $T$: titiknya sampel, garisnya kenyataan di antaranya. ¦ That loop with $K = 1.5$. Move $T$: the dots are samples, the line is what happens in between.
# Tantangan ¦ Challenges
{ Ganti $e^{-sT}$ dengan aproksimasi **Padé** $\frac{1-sT/2}{1+sT/2}$. Kenapa bentuk ini, dan apa ia bilang tentang batas $\omega_c$? ¦ Replace $e^{-sT}$ by the **Padé** approximation $\frac{1-sT/2}{1+sT/2}$. Why this form, and what does it say about the limit on $\omega_c$?
. Deretnya $1 - sT + \frac{s^2T^2}{2} - \frac{s^3T^3}{4} + \dots$, cocok dengan $e^{-sT}$ sampai orde dua, dan besarnya tepat 1 di sumbu $j\omega$ seperti tunda sungguhan. Taylor biasa $1 - sT$ gagal di syarat kedua itu. ¦ Its series is $1 - sT + \frac{s^2T^2}{2} - \frac{s^3T^3}{4} + \dots$, matching $e^{-sT}$ to second order, and its magnitude is exactly 1 on the $j\omega$ axis like a true delay. Plain Taylor, $1 - sT$, fails that second point.
. Ia punya **nol kanan** di $z = \frac2T$. Dari materi [Lead dan lag](#/signals/lessons/ko-kompensasi), $\omega_c \le 0.41z = \frac{0.83}{T}$ untuk margin $45°$. Hitungan langsung dengan tunda tepat: $90° - \omega_cT \ge 45°$ memberi $\frac{0.785}{T}$. Tunda adalah nol kanan yang menyamar. ¦ It has a **right-half-plane zero** at $z = \frac2T$. From [Lead and lag](#/signals/lessons/ko-kompensasi), $\omega_c \le 0.41z = \frac{0.83}{T}$ for a $45°$ margin. Directly with the exact delay: $90° - \omega_cT \ge 45°$ gives $\frac{0.785}{T}$. A delay is a right-half-plane zero in disguise.
}
{ (Peramal Smith) $P = P_0e^{-sT}$. Pengendalinya memuat model: $C = \frac{C_0}{1 + C_0P_0(1-e^{-sT})}$. Hitung $T(s)$ loop tertutup, dan temukan di mana trik ini gagal. ¦ (Smith predictor) $P = P_0e^{-sT}$. The controller contains a model: $C = \frac{C_0}{1 + C_0P_0(1-e^{-sT})}$. Work out the closed-loop $T(s)$, and find where the trick fails.
= \frac{PC}{1+PC} = \frac{C_0P_0e^{-sT}}{1 + C_0P_0(1-e^{-sT}) + C_0P_0e^{-sT}} = \frac{C_0P_0}{1+C_0P_0}\,e^{-sT}
. Tundanya keluar dari penyebut: kamu bisa merancang $C_0$ seolah nggak ada tunda, dan hasilnya hanya terlambat $T$. ¦ The delay has left the denominator: design $C_0$ as if there were none, and the result is merely $T$ late.
. Gagalnya di tiga tempat. (1) Kalau $P_0$ nggak stabil, kutubnya saling hapus di dalam dan meledak. (2) Kalau tundamu salah $\Delta T$, sisa $C_0P_0(e^{-sT} - e^{-s(T+\Delta T)})$ kembali ke penyebut, dan $C_0$ yang agresif bisa jadi nggak stabil. (3) Gangguan tetap nggak terlihat sebelum $T$ lewat. Nggak ada pengendali yang bisa tahu masa depan. ¦ It fails in three places. (1) If $P_0$ is unstable, its poles cancel inside and explode. (2) If your delay is off by $\Delta T$, the remainder $C_0P_0(e^{-sT} - e^{-s(T+\Delta T)})$ returns to the denominator, and an aggressive $C_0$ can go unstable. (3) A disturbance still stays unseen until $T$ has passed. No controller knows the future.
}
{ $\ddot x = u$ disampel dengan $u = -K_px[n] - K_dv[n]$. Cari daerah stabilnya dan buktikan bahwa $K_dT$ nggak bisa lebih dari 2. ¦ $\ddot x = u$ is sampled with $u = -K_px[n] - K_dv[n]$. Find the stable region and prove that $K_dT$ cannot exceed 2.
. Dengan $p = K_pT^2$ dan $q = K_dT$: $M = \begin{pmatrix}1-\frac p2 & T(1-\frac q2)\\ -\frac pT & 1-q\end{pmatrix}$. Jejaknya $2 - \frac p2 - q$, determinannya $1 + \frac p2 - q$. ¦ With $p = K_pT^2$ and $q = K_dT$: $M = \begin{pmatrix}1-\frac p2 & T(1-\frac q2)\\ -\frac pT & 1-q\end{pmatrix}$. Its trace is $2 - \frac p2 - q$, its determinant $1 + \frac p2 - q$.
. Jury: $c < 1$: $q > \frac p2$. $1 - \mathrm{tr} + c = p > 0$. $1 + \mathrm{tr} + c = 4 - 2q > 0$: $q < 2$. Jadi daerahnya segitiga $0 < \frac p2 < q < 2$. $\blacksquare$ ¦ Jury: $c < 1$: $q > \frac p2$. $1 - \mathrm{tr} + c = p > 0$. $1 + \mathrm{tr} + c = 4 - 2q > 0$: $q < 2$. So the region is the triangle $0 < \frac p2 < q < 2$. $\blacksquare$
. Akibatnya $K_p < \frac{4}{T^2}$: kekakuan terbesar yang bisa dirasakan tanganmu di alat haptik ditentukan oleh **laju sampling**, bukan oleh motornya. Karena itu alat seperti itu berjalan di 1 kHz atau lebih. ¦ Hence $K_p < \frac{4}{T^2}$: the greatest stiffness your hand can feel in a haptic device is set by the **sampling rate**, not the motor. That is why such devices run at 1 kHz or more.
}
? $\omega_c = 100$ rad/s, tunda total 3 ms. Fase yang hilang? ¦ $\omega_c = 100$ rad/s, total delay 3 ms. The phase lost?
+ $17°$
- $0.3°$
- $30°$
- $1.7°$
^ 0.3 rad.
? Sampling $T$ dengan ZOH, tanpa waktu hitung. Tunda efektifnya? ¦ Sampling at $T$ with a ZOH, no computing time. The effective delay?
+ $\frac T2$
- $T$
- $0$
- $\frac32T$
^ Rata-rata umur nilai yang ditahan. ¦ The average age of the held value.
? $z^2 - 0.5z + 0.9$. Stabil? ¦ $z^2 - 0.5z + 0.9$. Stable?
+ Ya, $|z| = 0.95$ ¦ Yes, $|z| = 0.95$
- Nggak, $|z| > 1$ ¦ No, $|z| > 1$
- Tepat di batas ¦ Exactly at the limit
- Nggak bisa ditentukan ¦ It cannot be decided
^ Akar kompleks dengan $|z|^2 = 0.9$. ¦ Complex roots with $|z|^2 = 0.9$.
? Kenapa sampling dua kali frekuensi silang (Nyquist-Shannon) nggak cukup untuk kontrol? ¦ Why is sampling at twice the crossover (Nyquist-Shannon) not enough for control?
+ Tundanya akan mengambil jauh lebih banyak dari margin fase ¦ The delay would take far more than the phase margin
- Karena sinyalnya nggak bisa direkonstruksi ¦ Because the signal cannot be reconstructed
- Karena ADC-nya berderau ¦ Because the ADC is noisy
- Itu cukup ¦ It is enough
^ $T = \frac{\pi}{\omega_c}$ berarti fase hilang $\frac{\omega_cT}{2} = 90°$ hanya dari ZOH. ¦ $T = \frac{\pi}{\omega_c}$ means $\frac{\omega_cT}{2} = 90°$ lost to the ZOH alone.
? Tunda mengubah apa dari diagram Bode loop? ¦ What does a delay change in a loop's Bode plot?
+ Hanya fasenya ¦ Only the phase
- Hanya besarnya ¦ Only the magnitude
- Keduanya ¦ Both
- Nggak ada ¦ Nothing
^ $|e^{-j\omega T}| = 1$. Itu sebabnya $\omega_c$ tetap dan marginnya habis. ¦ $|e^{-j\omega T}| = 1$. That is why $\omega_c$ stays and the margin runs out.
? Peramal Smith membuat... ¦ The Smith predictor...
+ Tunda keluar dari persamaan karakteristik, tapi nggak dari respons ¦ Takes the delay out of the characteristic equation, but not out of the response
- Tunda hilang sama sekali ¦ Removes the delay completely
- Gangguan terlihat lebih cepat ¦ Makes disturbances visible sooner
- Sistem nggak stabil jadi mudah dikendalikan ¦ Makes unstable plants easy to control
^ Responsnya tetap terlambat $T$. ¦ The response is still $T$ late.
`),
];
