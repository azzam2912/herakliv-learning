// Signals and systems, time domain. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const TIME = [
lesson('sinyal-dasar', 'waktu', 'Sinyal dasar ¦ Basic signals', 'Geser, balik, skala, impuls, dan kenapa sinus diskrit nggak selalu periodik. ¦ Shift, flip, scale, impulses, and why a discrete sinusoid is not always periodic.', String.raw`
. **Sinyal** adalah fungsi. Kalau waktunya kontinu kita tulis $x(t)$ dengan $t \in \mathbb{R}$. Kalau waktunya diskrit kita tulis $x[n]$ dengan $n \in \mathbb{Z}$. Rekaman mikrofon di udara itu kontinu, isi file WAV itu diskrit. Mata kuliah ini membahas keduanya berdampingan, karena hampir semua hasilnya punya pasangan, dan tempat pasangannya **gagal cocok** justru yang paling menarik. ¦ A **signal** is a function. In continuous time we write $x(t)$ with $t \in \mathbb{R}$. In discrete time we write $x[n]$ with $n \in \mathbb{Z}$. Sound in air is continuous, the contents of a WAV file are discrete. This course treats both side by side, because nearly every result comes in a pair, and the places where the pair **fails to match** are the most interesting ones.
# Energi dan daya ¦ Energy and power
= E = \int_{-\infty}^{\infty} |x(t)|^2\,dt \qquad P = \lim_{T\to\infty} \frac{1}{2T}\int_{-T}^{T} |x(t)|^2\,dt
. Versi diskritnya memakai jumlah: $E = \sum |x[n]|^2$ dan $P = \lim \frac{1}{2N+1}\sum_{-N}^{N}|x[n]|^2$. Kalau $x$ tegangan pada resistor 1 Ω, $E$ benar-benar energi dalam joule. Sinyal dengan $0 < E < \infty$ disebut **sinyal energi**, dan dayanya nol. Sinyal dengan $0 < P < \infty$ disebut **sinyal daya**, dan energinya tak hingga. Sinyal seperti $x(t) = t$ bukan keduanya. ¦ The discrete versions use sums: $E = \sum |x[n]|^2$ and $P = \lim \frac{1}{2N+1}\sum_{-N}^{N}|x[n]|^2$. If $x$ is the voltage across a 1 Ω resistor, $E$ really is energy in joules. A signal with $0 < E < \infty$ is an **energy signal**, and its power is zero. A signal with $0 < P < \infty$ is a **power signal**, and its energy is infinite. A signal such as $x(t) = t$ is neither.
# Mengubah sumbu waktu ¦ Changing the time axis
. Semua perubahan sumbu waktu linear berbentuk $y(t) = x(at + b)$. Cara yang nggak pernah salah: cari kapan argumennya mencapai titik penting $x$. Kalau $x$ punya sudut di $t_0$, maka $y$ punya sudut di $at + b = t_0$, yaitu $t = (t_0 - b)/a$. ¦ Every linear change of the time axis has the form $y(t) = x(at + b)$. The method that never fails: ask when the argument reaches a landmark of $x$. If $x$ has a corner at $t_0$, then $y$ has one where $at + b = t_0$, that is, at $t = (t_0 - b)/a$.
* **Geser dulu, baru skala:** ganti $t$ jadi $t + b$, lalu ganti $t$ jadi $at$. Hasilnya $x(at + b)$. ¦ **Shift first, then scale:** replace $t$ by $t + b$, then replace $t$ by $at$. The result is $x(at + b)$.
* **Skala dulu, baru geser:** ganti $t$ jadi $at$, lalu $t$ jadi $t + b/a$. Pergeserannya $b/a$, bukan $b$. Ini kesalahan yang paling sering terjadi. ¦ **Scale first, then shift:** replace $t$ by $at$, then $t$ by $t + b/a$. The shift is $b/a$, not $b$. This is the most common mistake.
* Di waktu diskrit $x[2n]$ **membuang** semua sampel ganjil. Beda dari $x(2t)$, operasi ini nggak bisa dibatalkan. ¦ In discrete time $x[2n]$ **throws away** every odd sample. Unlike $x(2t)$, it cannot be undone.
. Setiap sinyal terurai secara unik jadi bagian genap dan ganjil: ¦ Every signal splits uniquely into an even and an odd part:
= x_e(t) = \tfrac12\left(x(t) + x(-t)\right) \qquad x_o(t) = \tfrac12\left(x(t) - x(-t)\right)
{= Gambar $y(t) = x(2 - 3t)$, dengan $x(t) = t$ untuk $0 \le t \le 1$ dan nol di luarnya. ¦ Sketch $y(t) = x(2 - 3t)$, where $x(t) = t$ for $0 \le t \le 1$ and zero elsewhere.
. Di sini $a = -3$ dan $b = 2$. Sudut di $t_0 = 0$ pindah ke $t = (0-2)/(-3) = \tfrac23$. Sudut di $t_0 = 1$ pindah ke $t = (1-2)/(-3) = \tfrac13$. ¦ Here $a = -3$ and $b = 2$. The corner at $t_0 = 0$ moves to $t = (0-2)/(-3) = \tfrac23$. The corner at $t_0 = 1$ moves to $t = (1-2)/(-3) = \tfrac13$.
. Jadi $y$ hidup di $\tfrac13 \le t \le \tfrac23$, bernilai 1 di ujung kiri dan turun lurus ke 0 di ujung kanan: $y(t) = 2 - 3t$. Urutannya terbalik karena $a < 0$, dan lebarnya jadi sepertiga. ¦ So $y$ lives on $\tfrac13 \le t \le \tfrac23$, is 1 at the left end and falls in a straight line to 0 at the right end: $y(t) = 2 - 3t$. The order is reversed because $a < 0$, and the width is a third of the original.
. Cek lewat energi: $\int_0^1 t^2\,dt = \tfrac13$, dan energi $x(at+b)$ harus $\tfrac{1}{|a|}$ kalinya, yaitu $\tfrac19$. Langsung: $\int_{1/3}^{2/3}(2-3t)^2\,dt = \tfrac13\int_0^1 u^2\,du = \tfrac19$. ✓ ¦ Check with energy: $\int_0^1 t^2\,dt = \tfrac13$, and the energy of $x(at+b)$ must be $\tfrac{1}{|a|}$ times that, $\tfrac19$. Directly: $\int_{1/3}^{2/3}(2-3t)^2\,dt = \tfrac13\int_0^1 u^2\,du = \tfrac19$. ✓
}
# Tangga satuan dan impuls ¦ The unit step and the impulse
. Di waktu diskrit nggak ada yang rumit: $u[n] = 1$ untuk $n \ge 0$, dan $\delta[n] = 1$ hanya di $n = 0$. Keduanya terkait lewat selisih dan jumlah: ¦ In discrete time nothing is subtle: $u[n] = 1$ for $n \ge 0$, and $\delta[n] = 1$ only at $n = 0$. They are related by a difference and a sum:
= \delta[n] = u[n] - u[n-1] \qquad u[n] = \sum_{k=-\infty}^{n} \delta[k]
. Di waktu kontinu kita ingin $\delta(t) = du/dt$, padahal $u$ melompat dan nggak punya turunan di 0. Jalan keluarnya: $\delta$ **bukan fungsi biasa**. Ia didefinisikan lewat apa yang dilakukannya pada fungsi uji $\varphi$ yang mulus: ¦ In continuous time we want $\delta(t) = du/dt$, but $u$ jumps and has no derivative at 0. The way out: $\delta$ is **not an ordinary function**. It is defined by what it does to a smooth test function $\varphi$:
= \int_{-\infty}^{\infty} \delta(t - t_0)\,\varphi(t)\,dt = \varphi(t_0)
. Bayangkan pulsa selebar $\varepsilon$ dan setinggi $1/\varepsilon$, lalu $\varepsilon \to 0$. Bentuk pulsanya nggak penting, yang penting luasnya 1. Akibat langsungnya: $x(t)\,\delta(t - t_0) = x(t_0)\,\delta(t - t_0)$. ¦ Picture a pulse of width $\varepsilon$ and height $1/\varepsilon$, then let $\varepsilon \to 0$. The shape of the pulse does not matter, only that its area is 1. An immediate consequence: $x(t)\,\delta(t - t_0) = x(t_0)\,\delta(t - t_0)$.
{! $\delta(at) = \dfrac{1}{|a|}\,\delta(t)$ untuk $a \ne 0$. ¦ $\delta(at) = \dfrac{1}{|a|}\,\delta(t)$ for $a \ne 0$.
. **Asumsi:** $\varphi$ kontinu di 0, dan ganti variabel berlaku di dalam integral, karena begitulah $\delta(at)$ didefinisikan. ¦ **Assumptions:** $\varphi$ is continuous at 0, and substitution is allowed inside the integral, since that is how $\delta(at)$ is defined.
. Ambil $a > 0$ dan $s = at$: ¦ Take $a > 0$ and $s = at$:
= \int_{-\infty}^{\infty} \delta(at)\,\varphi(t)\,dt = \int_{-\infty}^{\infty} \delta(s)\,\varphi(s/a)\,\frac{ds}{a} = \frac{1}{a}\,\varphi(0)
. Untuk $a < 0$ batas integralnya bertukar. Membaliknya memberi tanda minus, jadi faktornya $-1/a = 1/|a|$. ¦ For $a < 0$ the limits of integration swap. Turning them back gives a minus sign, so the factor is $-1/a = 1/|a|$.
. Hasilnya sama dengan $\int \tfrac{1}{|a|}\delta(t)\varphi(t)\,dt$ untuk **setiap** $\varphi$, dan dua distribusi yang bekerja sama pada semua fungsi uji adalah distribusi yang sama. $\blacksquare$ ¦ The result equals $\int \tfrac{1}{|a|}\delta(t)\varphi(t)\,dt$ for **every** $\varphi$, and two distributions that act alike on all test functions are the same distribution. $\blacksquare$
. **Batas berlakunya:** hanya untuk impuls kontinu. Impuls diskrit memenuhi $\delta[an] = \delta[n]$ untuk bilangan bulat $a \neq 0$, tanpa faktor, karena tingginya 1 dan luas nggak ada artinya di sana. ¦ **Where it stops:** this holds for the continuous impulse only. The discrete impulse satisfies $\delta[an] = \delta[n]$ for integers $a \neq 0$, with no factor, because its height is 1 and area means nothing there.
}
# Eksponensial kompleks ¦ Complex exponentials
. Dengan rumus Euler $e^{j\theta} = \cos\theta + j\sin\theta$, semua sinus jadi bagian dari satu keluarga: ¦ With Euler's formula $e^{j\theta} = \cos\theta + j\sin\theta$, every sinusoid belongs to one family:
= A\cos(\omega_0 t + \phi) = \mathrm{Re}\left\{A e^{j\phi} e^{j\omega_0 t}\right\} = \tfrac{A}{2}e^{j\phi}e^{j\omega_0 t} + \tfrac{A}{2}e^{-j\phi}e^{-j\omega_0 t}
. Sinus nyata adalah **dua** eksponensial, satu berputar maju dan satu mundur. Frekuensi negatif bukan hal aneh, itu cuma putaran ke arah lain. ¦ A real sinusoid is **two** exponentials, one turning forwards and one backwards. Negative frequency is nothing odd, just rotation the other way.
. Di sinilah waktu diskrit mulai berbeda. Karena $n$ bulat, $e^{j(\omega_0 + 2\pi)n} = e^{j\omega_0 n}\,e^{j2\pi n} = e^{j\omega_0 n}$. Jadi frekuensi $\omega_0$ dan $\omega_0 + 2\pi$ adalah **sinyal yang persis sama**. Semua frekuensi diskrit ada di satu selang selebar $2\pi$, dan getaran paling cepat ada di $\omega = \pi$, yaitu $(-1)^n$. ¦ This is where discrete time starts to differ. Because $n$ is an integer, $e^{j(\omega_0 + 2\pi)n} = e^{j\omega_0 n}\,e^{j2\pi n} = e^{j\omega_0 n}$. So the frequencies $\omega_0$ and $\omega_0 + 2\pi$ are **exactly the same signal**. All discrete frequencies fit in one interval of width $2\pi$, and the fastest oscillation is at $\omega = \pi$, which is $(-1)^n$.
& sinus-diskrit Geser ω dari 0 ke 2π. Sampelnya makin cepat berganti sampai π, lalu melambat lagi, padahal kurva kontinunya terus makin rapat. ¦ Move ω from 0 to 2π. The samples alternate faster until π, then slow down again, even though the continuous curve keeps getting denser.
{! $e^{j\omega_0 n}$ periodik jika dan hanya jika $\omega_0/2\pi$ rasional. Kalau $\omega_0/2\pi = m/N$ dalam bentuk paling sederhana, periode dasarnya $N$. ¦ $e^{j\omega_0 n}$ is periodic if and only if $\omega_0/2\pi$ is rational. If $\omega_0/2\pi = m/N$ in lowest terms, the fundamental period is $N$.
. **Asumsi:** periode sinyal diskrit harus bilangan bulat positif. ¦ **Assumption:** the period of a discrete signal must be a positive integer.
. ($\Rightarrow$) Kalau periodenya $N$, maka $e^{j\omega_0(n+N)} = e^{j\omega_0 n}$ untuk semua $n$, jadi $e^{j\omega_0 N} = 1$. Itu terjadi hanya kalau $\omega_0 N = 2\pi m$ untuk suatu bilangan bulat $m$. Maka $\omega_0/2\pi = m/N$, rasional. ¦ ($\Rightarrow$) If the period is $N$, then $e^{j\omega_0(n+N)} = e^{j\omega_0 n}$ for all $n$, so $e^{j\omega_0 N} = 1$. That happens only when $\omega_0 N = 2\pi m$ for some integer $m$. Hence $\omega_0/2\pi = m/N$, which is rational.
. ($\Leftarrow$) Kalau $\omega_0/2\pi = m/N$, maka $\omega_0 N = 2\pi m$ dan $e^{j\omega_0 N} = 1$, jadi $N$ adalah sebuah periode. ¦ ($\Leftarrow$) If $\omega_0/2\pi = m/N$, then $\omega_0 N = 2\pi m$ and $e^{j\omega_0 N} = 1$, so $N$ is a period.
. **Terkecil:** misalkan $M$ juga periode dan $\gcd(m, N) = 1$. Dari langkah pertama, $\omega_0 M/2\pi = mM/N$ harus bulat. Karena $m$ dan $N$ nggak punya faktor bersama, $N$ membagi $M$. Jadi $M \ge N$. $\blacksquare$ ¦ **Smallest:** let $M$ also be a period and $\gcd(m, N) = 1$. By the first step $\omega_0 M/2\pi = mM/N$ must be an integer. Since $m$ and $N$ share no factor, $N$ divides $M$. So $M \ge N$. $\blacksquare$
. **Batas berlakunya:** di waktu kontinu $e^{j\omega_0 t}$ selalu periodik dengan $T = 2\pi/|\omega_0|$, karena $T$ boleh bilangan real. Syarat rasional murni akibat waktu yang bulat. ¦ **Where it stops:** in continuous time $e^{j\omega_0 t}$ is always periodic with $T = 2\pi/|\omega_0|$, because $T$ may be any real number. The rationality condition comes purely from integer time.
}
{= Cari periode dasar $x[n] = \cos\!\left(\tfrac{3\pi}{5}n\right) + \sin\!\left(\tfrac{4\pi}{7}n + 1\right)$, dan hitung dayanya. ¦ Find the fundamental period of $x[n] = \cos\!\left(\tfrac{3\pi}{5}n\right) + \sin\!\left(\tfrac{4\pi}{7}n + 1\right)$, and its power.
. Suku pertama: $\frac{3\pi/5}{2\pi} = \frac{3}{10}$, jadi $N_1 = 10$. Suku kedua: $\frac{4\pi/7}{2\pi} = \frac{2}{7}$, jadi $N_2 = 7$. Fase 1 nggak berpengaruh. ¦ First term: $\frac{3\pi/5}{2\pi} = \frac{3}{10}$, so $N_1 = 10$. Second term: $\frac{4\pi/7}{2\pi} = \frac{2}{7}$, so $N_2 = 7$. The phase 1 has no effect.
. Jumlahnya berulang di kelipatan bersama terkecil: $N = \mathrm{lcm}(10, 7) = 70$. ¦ The sum repeats at the least common multiple: $N = \mathrm{lcm}(10, 7) = 70$.
. Daya: kuadratkan dan rata-ratakan selama 70 sampel. Suku kuadrat masing-masing memberi $\tfrac12$. Suku silang $2\cos(\cdot)\sin(\cdot)$ adalah jumlah dua sinus berfrekuensi $\tfrac{3\pi}{5} \pm \tfrac{4\pi}{7}$. Keduanya bukan kelipatan $2\pi$, jadi rata-ratanya nol. Maka $P = \tfrac12 + \tfrac12 = 1$. ¦ Power: square and average over 70 samples. Each squared term gives $\tfrac12$. The cross term $2\cos(\cdot)\sin(\cdot)$ is a sum of two sinusoids at $\tfrac{3\pi}{5} \pm \tfrac{4\pi}{7}$. Neither is a multiple of $2\pi$, so they average to zero. Hence $P = \tfrac12 + \tfrac12 = 1$.
. Kalau frekuensinya **sama**, suku silangnya nggak hilang dan fasenya jadi penting. Daya hanya bisa dijumlahkan kalau frekuensinya berbeda. ¦ If the frequencies were **equal**, the cross term would survive and the phase would matter. Powers add only when the frequencies differ.
}
# Tantangan ¦ Challenges
{ Apakah $x[n] = \cos(\pi n^2/8)$ periodik? Kalau ya, berapa periode dasarnya? ¦ Is $x[n] = \cos(\pi n^2/8)$ periodic? If so, what is its fundamental period?
. Ini bukan sinus, jadi teorema tadi nggak bisa langsung dipakai. Bandingkan fasenya: ¦ This is not a sinusoid, so the theorem does not apply directly. Compare the phases:
= \frac{\pi (n+N)^2}{8} - \frac{\pi n^2}{8} = \frac{\pi(2nN + N^2)}{8}
. Agar ini kelipatan $2\pi$ untuk semua $n$, perlu $\frac{2nN + N^2}{16}$ bulat untuk semua $n$. Selisih antara $n$ dan $n+1$ adalah $N/8$, jadi $8 \mid N$. Untuk $N = 8$: $\frac{16n + 64}{16} = n + 4$. ✓ ¦ For this to be a multiple of $2\pi$ for all $n$, $\frac{2nN + N^2}{16}$ must be an integer for all $n$. Going from $n$ to $n+1$ changes it by $N/8$, so $8 \mid N$. For $N = 8$: $\frac{16n + 64}{16} = n + 4$. ✓
. Kosinus juga bisa sama kalau fasenya **berlawanan tanda**, jadi periode 1, 2, 4 masih harus dicek langsung. Nilainya untuk $n = 0,\dots,7$: $1,\ 0.924,\ 0,\ -0.924,\ 1,\ -0.924,\ 0,\ 0.924$. Karena $x[1] \neq x[5]$, periode 4 gagal, dan 1 serta 2 ikut gagal karena membagi 4. Periode dasarnya **8**. ¦ Cosines also agree when the phases are **opposite in sign**, so the periods 1, 2 and 4 still need a direct check. The values for $n = 0,\dots,7$ are $1,\ 0.924,\ 0,\ -0.924,\ 1,\ -0.924,\ 0,\ 0.924$. Since $x[1] \neq x[5]$, period 4 fails, and 1 and 2 fail too because they divide 4. The fundamental period is **8**.
. Sinyal seperti ini disebut **chirp**. Sinyal ini muncul lagi di transformasi chirp-Z untuk menghitung DFT. ¦ Such a signal is called a **chirp**. It comes back in the chirp-Z transform for computing the DFT.
}
{ Buktikan bahwa $x(t) = \cos t + \cos\sqrt2\,t$ nggak periodik, padahal tiap sukunya periodik. ¦ Prove that $x(t) = \cos t + \cos\sqrt2\,t$ is not periodic, although each term is.
. Lihat nilai maksimumnya. $x(0) = 2$, dan 2 hanya tercapai kalau **kedua** kosinus bernilai 1 bersamaan. ¦ Look at its maximum. $x(0) = 2$, and 2 is reached only when **both** cosines equal 1 at once.
. Andaikan periodenya $T > 0$. Maka $x(T) = x(0) = 2$, jadi $T = 2\pi k$ dan $\sqrt2\,T = 2\pi l$ dengan $k, l$ bilangan bulat positif. Membagi keduanya: $\sqrt2 = l/k$, mustahil karena $\sqrt2$ irasional. $\blacksquare$ ¦ Suppose it had period $T > 0$. Then $x(T) = x(0) = 2$, so $T = 2\pi k$ and $\sqrt2\,T = 2\pi l$ with positive integers $k, l$. Dividing: $\sqrt2 = l/k$, impossible because $\sqrt2$ is irrational. $\blacksquare$
. Sinyal ini disebut **hampir periodik**: ia mendekati 2 sedekat apa pun yang kamu mau, tak hingga kali, tapi nggak pernah tepat sampai lagi. ¦ This signal is called **almost periodic**: it comes back as close to 2 as you like, infinitely often, but never exactly.
}
{ Hitung $\displaystyle\int_{-\infty}^{\infty} \delta(t^2 - 4)\,e^{-t}\,dt$. ¦ Evaluate $\displaystyle\int_{-\infty}^{\infty} \delta(t^2 - 4)\,e^{-t}\,dt$.
. Impulsnya menyala saat $g(t) = t^2 - 4 = 0$, yaitu di $t = \pm 2$. Di dekat tiap akar, $g(t) \approx g'(t_i)(t - t_i)$, jadi dari sifat skala: ¦ The impulse fires where $g(t) = t^2 - 4 = 0$, at $t = \pm 2$. Near each root $g(t) \approx g'(t_i)(t - t_i)$, so by the scaling property:
= \delta(g(t)) = \sum_i \frac{\delta(t - t_i)}{|g'(t_i)|} = \frac{\delta(t-2) + \delta(t+2)}{4}
. Hasilnya $\frac{e^{-2} + e^{2}}{4} = \tfrac12\cosh 2 \approx 1.881$. Rumus ini gagal kalau $g'(t_i) = 0$: $\delta(t^2)$ nggak punya arti. ¦ The result is $\frac{e^{-2} + e^{2}}{4} = \tfrac12\cosh 2 \approx 1.881$. The formula breaks when $g'(t_i) = 0$: $\delta(t^2)$ has no meaning.
}
? $y(t) = x(3t - 6)$. Kalau $x$ dimulai di $t = 0$, kapan $y$ dimulai? ¦ $y(t) = x(3t - 6)$. If $x$ starts at $t = 0$, when does $y$ start?
+ $t = 2$
- $t = 6$
- $t = 18$
- $t = -2$
^ $3t - 6 = 0$ memberi $t = 2$. Pergeserannya $b/a$, bukan $b$. ¦ $3t - 6 = 0$ gives $t = 2$. The shift is $b/a$, not $b$.
? Mana yang nggak periodik? ¦ Which one is not periodic?
+ $\cos[3n]$
- $\cos[3\pi n]$
- $\cos(3t)$
- $\cos[3\pi n/7]$
^ $3/2\pi$ irasional karena $\pi$ irasional, jadi nggak ada $N$ bulat yang cocok. ¦ $3/2\pi$ is irrational because $\pi$ is, so no integer $N$ works.
? Berapa periode dasar $\cos[8\pi n/14]$? ¦ What is the fundamental period of $\cos[8\pi n/14]$?
+ 7
- 14
- $7/2$
- 28
^ $\frac{8\pi/14}{2\pi} = \frac{4}{14} = \frac27$. Sederhanakan dulu pecahannya, baru ambil penyebutnya. ¦ $\frac{8\pi/14}{2\pi} = \frac{4}{14} = \frac27$. Reduce the fraction first, then take the denominator.
? Sinyal diskrit mana yang sama persis dengan $\cos[0.3\pi n]$? ¦ Which discrete signal is identical to $\cos[0.3\pi n]$?
+ $\cos[1.7\pi n]$
- $\cos[1.3\pi n]$
- $\cos[0.7\pi n]$
- $\cos[3.3\pi n]$
^ $1.7\pi = 2\pi - 0.3\pi$, dan kosinus genap. $3.3\pi$ setara dengan $1.3\pi$, bukan $0.3\pi$. ¦ $1.7\pi = 2\pi - 0.3\pi$, and cosine is even. $3.3\pi$ is equivalent to $1.3\pi$, not $0.3\pi$.
? Berapa $\int_{-\infty}^{\infty} t^2\,\delta(2t - 6)\,dt$? ¦ What is $\int_{-\infty}^{\infty} t^2\,\delta(2t - 6)\,dt$?
+ 4.5
- 9
- 36
- 18
^ $\delta(2(t-3)) = \tfrac12\delta(t-3)$, jadi $\tfrac12 \cdot 9$. ¦ $\delta(2(t-3)) = \tfrac12\delta(t-3)$, so $\tfrac12 \cdot 9$.
? $x(t) = e^{-2t}u(t)$ termasuk sinyal apa? ¦ What kind of signal is $x(t) = e^{-2t}u(t)$?
+ Sinyal energi, $E = \tfrac14$ ¦ An energy signal, $E = \tfrac14$
- Sinyal energi, $E = \tfrac12$ ¦ An energy signal, $E = \tfrac12$
- Sinyal daya, $P = \tfrac14$ ¦ A power signal, $P = \tfrac14$
- Bukan keduanya ¦ Neither
^ $\int_0^\infty e^{-4t}\,dt = \tfrac14$. Jangan lupa kuadratnya mengubah pangkat jadi $-4t$. ¦ $\int_0^\infty e^{-4t}\,dt = \tfrac14$. Remember that squaring turns the exponent into $-4t$.
`),

lesson('sifat-sistem', 'waktu', 'Sifat-sifat sistem ¦ Properties of systems', 'Linear, tak berubah waktu, kausal, stabil: cara membuktikan dan cara membantah. ¦ Linear, time-invariant, causal, stable: how to prove it and how to refute it.', String.raw`
. **Sistem** adalah aturan yang mengubah sinyal masukan jadi sinyal keluaran, $x \to y$. Yang dipetakan adalah **seluruh sinyal**, bukan nilai per nilai: $y(3)$ boleh bergantung pada semua nilai $x$, dari masa lalu sampai masa depan. ¦ A **system** is a rule that turns an input signal into an output signal, $x \to y$. It maps **whole signals**, not value by value: $y(3)$ may depend on every value of $x$, from the distant past to the future.
. Enam sifat di bawah menentukan alat apa yang boleh kamu pakai. Dua yang pertama, linear dan tak berubah waktu, membuka seluruh sisa mata kuliah ini. ¦ The six properties below decide which tools you may use. The first two, linearity and time invariance, open up the entire rest of this course.
# Enam sifat ¦ Six properties
| Sifat ¦ Property | Definisi ¦ Definition | Contoh yang gagal ¦ A failing example
| Linear ¦ Linear | $ax_1 + bx_2 \to ay_1 + by_2$ | $y = x^2$, $y = x + 1$
| Tak berubah waktu ¦ Time-invariant | $x(t - T) \to y(t - T)$ untuk semua $T$ ¦ $x(t - T) \to y(t - T)$ for all $T$ | $y(t) = t\,x(t)$
| Tanpa memori ¦ Memoryless | $y(t)$ hanya bergantung pada $x(t)$ di saat yang sama ¦ $y(t)$ depends only on $x(t)$ at that same instant | $y[n] = x[n-1]$
| Kausal ¦ Causal | $y(t_0)$ hanya bergantung pada $x(t)$ untuk $t \le t_0$ ¦ $y(t_0)$ depends only on $x(t)$ for $t \le t_0$ | $y[n] = x[n+1]$
| Stabil (BIBO) ¦ Stable (BIBO) | Masukan terbatas selalu memberi keluaran terbatas ¦ Every bounded input gives a bounded output | $y(t) = \int_{-\infty}^t x\,d\tau$
| Punya invers ¦ Invertible | Masukan berbeda selalu memberi keluaran berbeda ¦ Different inputs always give different outputs | $y = x^2$
. Untuk **membuktikan** sebuah sifat, kamu harus menunjukkannya untuk masukan sembarang. Untuk **membantahnya**, satu contoh lawan cukup. Jadi kalau ragu, coba dulu masukan paling sederhana: nol, konstan, impuls, tangga. ¦ To **prove** a property you must show it for an arbitrary input. To **refute** it, one counterexample is enough. So when in doubt, try the simplest inputs first: zero, a constant, an impulse, a step.
! Uji tercepat untuk linearitas: masukan nol harus memberi keluaran nol, karena $0 \cdot x \to 0 \cdot y$. Sistem $y = 2x + 3$ grafiknya garis lurus, tapi gagal di uji ini. Namanya **afin**, bukan linear. ¦ The fastest test for linearity: zero input must give zero output, because $0 \cdot x \to 0 \cdot y$. The system $y = 2x + 3$ has a straight-line graph but fails this test. It is **affine**, not linear.
# Uji tak berubah waktu ¦ Testing time invariance
. Bandingkan dua jalur. Jalur A: geser masukan dulu, lalu lewatkan sistem. Jalur B: lewatkan sistem dulu, lalu geser keluarannya. Kalau hasilnya sama untuk semua $x$ dan semua pergeseran, sistemnya tak berubah waktu. ¦ Compare two paths. Path A: shift the input first, then apply the system. Path B: apply the system first, then shift the output. If they agree for every $x$ and every shift, the system is time-invariant.
& uji-geser Sistem $y(t) = x(2t)$. Geser masukannya dan lihat kedua jalur berpisah: jalur A bergeser $T/2$, jalur B bergeser $T$. ¦ The system $y(t) = x(2t)$. Shift the input and watch the two paths part: path A moves by $T/2$, path B by $T$.
. Kesalahan yang sering terjadi ada di jalur A. Untuk $y(t) = x(2t)$, masukan tergeser adalah $x_T(t) = x(t - T)$, dan sistem mengganti $t$ dengan $2t$ **pada $x_T$**: hasilnya $x_T(2t) = x(2t - T)$, bukan $x(2(t - T))$. ¦ The usual slip is in path A. For $y(t) = x(2t)$ the shifted input is $x_T(t) = x(t - T)$, and the system replaces $t$ by $2t$ **in $x_T$**: the result is $x_T(2t) = x(2t - T)$, not $x(2(t - T))$.
{= Klasifikasikan $y(t) = t\,x(t)$ dan buktikan tiap jawabanmu. ¦ Classify $y(t) = t\,x(t)$ and prove each answer.
* **Linear, ya.** $t\,(a x_1 + b x_2) = a\,(t x_1) + b\,(t x_2)$ untuk semua $x_1, x_2, a, b$. ¦ **Linear, yes.** $t\,(a x_1 + b x_2) = a\,(t x_1) + b\,(t x_2)$ for all $x_1, x_2, a, b$.
* **Tak berubah waktu, nggak.** Jalur A: $t\,x(t - T)$. Jalur B: $(t - T)\,x(t - T)$. Selisihnya $T\,x(t-T)$, nggak nol. ¦ **Time-invariant, no.** Path A: $t\,x(t - T)$. Path B: $(t - T)\,x(t - T)$. They differ by $T\,x(t-T)$, which is not zero.
* **Tanpa memori dan kausal, ya.** Hanya $x(t)$ di saat yang sama yang dipakai. ¦ **Memoryless and causal, yes.** Only $x(t)$ at the same instant is used.
* **Stabil, nggak.** Masukan $x = 1$ terbatas, tapi keluarannya $t$ tumbuh tanpa batas. ¦ **Stable, no.** The input $x = 1$ is bounded, yet the output $t$ grows without limit.
* **Punya invers, hampir.** $x(t) = y(t)/t$ di mana-mana kecuali di $t = 0$. Nilai $x(0)$ hilang, jadi kalau kita ketat, jawabannya nggak. ¦ **Invertible, almost.** $x(t) = y(t)/t$ everywhere except at $t = 0$. The value $x(0)$ is lost, so strictly the answer is no.
}
# Dua akibat penting ¦ Two consequences
{! Sistem **linear** kausal jika dan hanya jika memenuhi syarat diam awal: kalau $x(t) = 0$ untuk $t \le t_0$, maka $y(t) = 0$ untuk $t \le t_0$. ¦ A **linear** system is causal if and only if it satisfies initial rest: if $x(t) = 0$ for $t \le t_0$, then $y(t) = 0$ for $t \le t_0$.
. **Asumsi:** hanya linearitas. Tak berubah waktu nggak dipakai. ¦ **Assumption:** linearity only. Time invariance is not used.
. ($\Rightarrow$) Misalkan sistemnya kausal dan $x = 0$ sampai $t_0$. Bandingkan dengan masukan nol. Keduanya sama sampai $t_0$, jadi karena kausal keluarannya juga sama sampai $t_0$. Keluaran dari masukan nol adalah nol karena linear. Maka $y(t) = 0$ untuk $t \le t_0$. ¦ ($\Rightarrow$) Let the system be causal and $x = 0$ up to $t_0$. Compare it with the zero input. The two agree up to $t_0$, so by causality their outputs agree up to $t_0$. The output for zero input is zero by linearity. Hence $y(t) = 0$ for $t \le t_0$.
. ($\Leftarrow$) Misalkan syarat diam awal berlaku, dan ambil dua masukan $x_1, x_2$ yang sama untuk $t \le t_0$. Selisihnya $d = x_1 - x_2$ nol sampai $t_0$, jadi keluaran untuk $d$ nol sampai $t_0$. Karena linear, keluaran itu $y_1 - y_2$. Jadi $y_1 = y_2$ sampai $t_0$: masa depan nggak memengaruhi keluaran, dan itu persis definisi kausal. $\blacksquare$ ¦ ($\Leftarrow$) Suppose initial rest holds, and take two inputs $x_1, x_2$ that agree for $t \le t_0$. Their difference $d = x_1 - x_2$ is zero up to $t_0$, so the output for $d$ is zero up to $t_0$. By linearity that output is $y_1 - y_2$. So $y_1 = y_2$ up to $t_0$: the future does not affect the output, which is exactly causality. $\blacksquare$
. **Batas berlakunya:** tanpa linearitas keduanya terpisah. $y(t) = x(t) + 1$ kausal tapi nggak diam di awal. $y(t) = x(t)\,x(t+1)$ diam di awal (keluarannya nol selama $x(t) = 0$), tapi jelas mengintip masa depan. ¦ **Where it stops:** without linearity the two come apart. $y(t) = x(t) + 1$ is causal but not at initial rest. $y(t) = x(t)\,x(t+1)$ is at initial rest (its output is zero as long as $x(t) = 0$), yet it plainly looks into the future.
}
{! Kalau sistem tak berubah waktu diberi masukan periodik dengan periode $T$, keluarannya juga periodik dengan periode $T$. ¦ If a time-invariant system gets an input of period $T$, its output also has period $T$.
. **Asumsi:** tak berubah waktu, dan keluarannya ada. Linearitas nggak perlu. ¦ **Assumptions:** time invariance, and that the output exists. Linearity is not needed.
. Periodik berarti $x(t + T) = x(t)$, artinya masukan yang digeser $T$ **adalah masukan yang sama**. Masukan yang sama memberi keluaran yang sama, $y(t)$. Tapi karena tak berubah waktu, masukan yang digeser juga memberi $y(t + T)$. Jadi $y(t + T) = y(t)$. $\blacksquare$ ¦ Periodic means $x(t + T) = x(t)$, so the input shifted by $T$ **is the same input**. The same input gives the same output, $y(t)$. But by time invariance the shifted input also gives $y(t + T)$. So $y(t + T) = y(t)$. $\blacksquare$
. **Batas berlakunya:** $T$ adalah sebuah periode keluaran, belum tentu yang terkecil. $y = x^2$ mengubah $\cos t$ jadi $\tfrac12 + \tfrac12\cos 2t$, yang periodenya setengahnya. Yang mustahil adalah frekuensi baru yang **bukan** kelipatan $2\pi/T$. Itu sebabnya distorsi di penguat hanya menambah harmonik. ¦ **Where it stops:** $T$ is a period of the output, not necessarily the smallest. $y = x^2$ turns $\cos t$ into $\tfrac12 + \tfrac12\cos 2t$, with half the period. What cannot appear is a new frequency that is **not** a multiple of $2\pi/T$. That is why distortion in an amplifier only adds harmonics.
}
{= Seorang teman mengukur sistem dan mencatat: $x_1 = \delta[n] \to y_1 = \delta[n] + \delta[n-1]$, dan $x_2 = \delta[n-1] \to y_2 = 2\,\delta[n-1]$. Kesimpulan apa yang bisa ditarik? Lalu, kalau sistemnya linear, berapa keluaran untuk $x = 3\delta[n] - \delta[n-1]$? ¦ A friend measures a system and notes: $x_1 = \delta[n] \to y_1 = \delta[n] + \delta[n-1]$, and $x_2 = \delta[n-1] \to y_2 = 2\,\delta[n-1]$. What can you conclude? And if the system is linear, what is the output for $x = 3\delta[n] - \delta[n-1]$?
. $x_2$ adalah $x_1$ yang digeser 1. Kalau sistemnya tak berubah waktu, $y_2$ harus $\delta[n-1] + \delta[n-2]$. Yang terukur beda, jadi sistemnya **pasti berubah waktu**. ¦ $x_2$ is $x_1$ shifted by 1. If the system were time-invariant, $y_2$ would be $\delta[n-1] + \delta[n-2]$. The measurement differs, so the system is **certainly time-varying**.
. Soal linear, dua pengukuran ini nggak membantah dan nggak membuktikan. Data berhingga nggak pernah bisa **membuktikan** linearitas, hanya bisa membantahnya. ¦ On linearity these two measurements neither refute nor prove anything. A finite amount of data can never **prove** linearity, only refute it.
. Kalau linearitas diasumsikan: $y = 3y_1 - y_2 = 3\delta[n] + 3\delta[n-1] - 2\delta[n-1] = 3\delta[n] + \delta[n-1]$. ¦ Assuming linearity: $y = 3y_1 - y_2 = 3\delta[n] + 3\delta[n-1] - 2\delta[n-1] = 3\delta[n] + \delta[n-1]$.
}
# Menyambung sistem ¦ Connecting systems
. Kaskade dua sistem linear itu linear, dan kaskade dua sistem tak berubah waktu itu tak berubah waktu. Buktinya sebaris: lewatkan kombinasi atau pergeseran ke sistem pertama, lalu ke yang kedua. Kebalikannya **nggak** berlaku, seperti yang terlihat di tantangan kedua. ¦ A cascade of two linear systems is linear, and a cascade of two time-invariant systems is time-invariant. The proof is one line: push the combination or the shift through the first system, then the second. The converse is **false**, as the second challenge shows.
# Tantangan ¦ Challenges
{ Filter median $y[n] = \mathrm{med}\{x[n-1], x[n], x[n+1]\}$ dipakai untuk membuang bintik derau di foto. Linear, tak berubah waktu, stabil, atau punya invers? ¦ The median filter $y[n] = \mathrm{med}\{x[n-1], x[n], x[n+1]\}$ is used to remove speckle from photos. Is it linear, time-invariant, stable, invertible?
. **Tak berubah waktu dan stabil:** aturannya sama untuk tiap $n$, dan median nggak pernah lebih besar dari nilai mutlak terbesar masukannya. ¦ **Time-invariant and stable:** the rule is the same for every $n$, and a median never exceeds the largest absolute value of its inputs.
. **Homogen tapi nggak aditif.** Median dari $c\,x$ adalah $c$ kali median, juga untuk $c < 0$, karena yang di tengah tetap di tengah. Tapi ambil $x_1 = \delta[n]$ dan $x_2 = \delta[n-1]$. Masing-masing memberi keluaran nol di mana-mana, karena satu paku di antara dua nol selalu kalah. Jumlahnya $\{1, 1\}$ memberi $y[0] = \mathrm{med}\{0,1,1\} = 1$. Jadi nggak linear. ¦ **Homogeneous but not additive.** The median of $c\,x$ is $c$ times the median, also for $c < 0$, because the middle one stays in the middle. But take $x_1 = \delta[n]$ and $x_2 = \delta[n-1]$. Each gives zero output everywhere, because a lone spike between two zeros always loses. Their sum $\{1, 1\}$ gives $y[0] = \mathrm{med}\{0,1,1\} = 1$. So it is not linear.
. **Nggak punya invers:** $\delta[n]$ dan sinyal nol memberi keluaran yang sama. Justru karena itu ia berguna: bintik tunggal lenyap tanpa bekas, sedangkan filter linear hanya bisa mengaburkannya. ¦ **Not invertible:** $\delta[n]$ and the zero signal give the same output. That is exactly why it is useful: a single speckle disappears without a trace, whereas a linear filter can only smear it.
}
{ Sistem $A$: $y[n] = x[2n]$. Sistem $B$: $y[n] = x[n/2]$ untuk $n$ genap dan 0 untuk $n$ ganjil. Selidiki kaskade $B$ lalu $A$, dan $A$ lalu $B$. ¦ System $A$: $y[n] = x[2n]$. System $B$: $y[n] = x[n/2]$ for even $n$ and 0 for odd $n$. Study the cascades $B$ then $A$, and $A$ then $B$.
. **$B$ lalu $A$:** $B$ menyelipkan nol, $A$ mengambil yang genap, jadi keluarannya $x[n]$. Kaskadenya identitas: linear, tak berubah waktu, dan stabil. Padahal $A$ dan $B$ masing-masing berubah waktu. ¦ **$B$ then $A$:** $B$ inserts zeros and $A$ picks the even samples, so the output is $x[n]$. The cascade is the identity: linear, time-invariant and stable. Yet $A$ and $B$ are each time-varying.
. **$A$ lalu $B$:** keluarannya $x[n]$ untuk $n$ genap dan 0 untuk $n$ ganjil, atau $\tfrac12\left(1 + (-1)^n\right)x[n]$. Ini berubah waktu: $\delta[n] \to \delta[n]$ tapi $\delta[n-1] \to 0$. ¦ **$A$ then $B$:** the output is $x[n]$ for even $n$ and 0 for odd $n$, or $\tfrac12\left(1 + (-1)^n\right)x[n]$. This is time-varying: $\delta[n] \to \delta[n]$ but $\delta[n-1] \to 0$.
. Jadi $B$ adalah invers kanan dari $A$, bukan invers kiri. Untuk matriks persegi berhingga kedua hal itu selalu sama. Di ruang sinyal yang dimensinya tak hingga, nggak. ¦ So $B$ is a right inverse of $A$ but not a left inverse. For finite square matrices the two always coincide. In a signal space of infinite dimension they do not.
}
{ Linearitas punya dua syarat: aditif dan homogen. Buktikan bahwa aditif saja sudah memberi $T\{qx\} = q\,T\{x\}$ untuk semua $q$ **rasional**, lalu beri contoh sistem aditif yang nggak homogen. ¦ Linearity has two parts: additivity and homogeneity. Prove that additivity alone gives $T\{qx\} = q\,T\{x\}$ for every **rational** $q$, then give an additive system that is not homogeneous.
. Dari aditif, $T\{0\} = T\{0+0\} = 2T\{0\}$, jadi $T\{0\} = 0$. Lalu $T\{mx\} = m\,T\{x\}$ untuk $m$ bulat positif lewat induksi, dan $T\{-x\} = -T\{x\}$ dari $T\{x\} + T\{-x\} = T\{0\} = 0$. ¦ By additivity $T\{0\} = T\{0+0\} = 2T\{0\}$, so $T\{0\} = 0$. Then $T\{mx\} = m\,T\{x\}$ for positive integers $m$ by induction, and $T\{-x\} = -T\{x\}$ from $T\{x\} + T\{-x\} = T\{0\} = 0$.
. Untuk $q = m/k$: $k\,T\{\tfrac{m}{k}x\} = T\{mx\} = m\,T\{x\}$, jadi $T\{qx\} = q\,T\{x\}$. $\blacksquare$ ¦ For $q = m/k$: $k\,T\{\tfrac{m}{k}x\} = T\{mx\} = m\,T\{x\}$, so $T\{qx\} = q\,T\{x\}$. $\blacksquare$
. Contoh lawan untuk skalar kompleks: $T\{x\} = \mathrm{Re}\{x\}$. Ini aditif, tapi $T\{j\,x\} \neq j\,T\{x\}$ untuk $x$ nyata, karena ruas kirinya nol. ¦ A counterexample with complex scalars: $T\{x\} = \mathrm{Re}\{x\}$. It is additive, but $T\{j\,x\} \neq j\,T\{x\}$ for real $x$, because the left side is zero.
. Untuk skalar **real**, contoh lawannya butuh aksioma pilihan dan nggak pernah kontinu. Jadi untuk semua sistem fisik dengan skalar real, aditif praktis sudah berarti linear. ¦ With **real** scalars a counterexample needs the axiom of choice and is never continuous. So for physical systems with real scalars, additive in practice already means linear.
}
? $y(t) = x(t) + 2$. Sistem ini... ¦ $y(t) = x(t) + 2$. This system is...
+ Tak berubah waktu tapi nggak linear ¦ Time-invariant but not linear
- Linear dan tak berubah waktu ¦ Linear and time-invariant
- Linear tapi berubah waktu ¦ Linear but time-varying
- Bukan keduanya ¦ Neither
^ Masukan nol memberi 2, jadi nggak linear. Tapi konstanta 2 sama kapan pun, jadi geserannya cocok. ¦ Zero input gives 2, so it is not linear. But the constant 2 is the same at any time, so the shifts agree.
? $y[n] = x[-n]$. Mana yang benar? ¦ $y[n] = x[-n]$. Which is true?
+ Linear, berubah waktu, nggak kausal ¦ Linear, time-varying, not causal
- Linear, tak berubah waktu, kausal ¦ Linear, time-invariant, causal
- Nggak linear, berubah waktu ¦ Not linear, time-varying
- Linear, tak berubah waktu, nggak kausal ¦ Linear, time-invariant, not causal
^ $y[-1] = x[1]$ memakai masa depan. Menggeser masukan ke kanan menggeser keluaran ke kiri, jadi berubah waktu. ¦ $y[-1] = x[1]$ uses the future. Shifting the input right shifts the output left, so it is time-varying.
? $y[n] = \sum_{k=-\infty}^{n} x[k]$ nggak stabil. Masukan mana yang membuktikannya? ¦ $y[n] = \sum_{k=-\infty}^{n} x[k]$ is unstable. Which input proves it?
+ $x[n] = u[n]$
- $x[n] = \delta[n]$
- $x[n] = (\tfrac12)^n u[n]$
- $x[n] = n\,u[n]$
^ $u[n]$ terbatas dan memberi $y[n] = n+1$. $n\,u[n]$ sendiri nggak terbatas, jadi nggak membuktikan apa-apa. ¦ $u[n]$ is bounded and gives $y[n] = n+1$. $n\,u[n]$ is itself unbounded, so it proves nothing.
? Masukan $\cos(5t)$ ke sebuah kotak hitam memberi keluaran $\cos(3t)$. Apa kesimpulannya? ¦ The input $\cos(5t)$ to a black box gives the output $\cos(3t)$. What follows?
+ Sistemnya berubah waktu ¦ The system is time-varying
- Sistemnya nggak linear ¦ The system is nonlinear
- Sistemnya nggak kausal ¦ The system is not causal
- Pengukurannya pasti salah ¦ The measurement must be wrong
^ Sistem tak berubah waktu harus memberi keluaran berperiode $2\pi/5$. Sistem linear yang berubah waktu, misalnya pengali dengan $\cos$, bisa menggeser frekuensi. ¦ A time-invariant system must give an output of period $2\pi/5$. A linear but time-varying system, such as a multiplier by a cosine, can shift frequencies.
? Sistem mana yang tanpa memori? ¦ Which system is memoryless?
+ $y(t) = \sin(t)\,x(t)$
- $y(t) = x(\sin t)$
- $y(t) = \int_{t-1}^{t} x(\tau)\,d\tau$
- $y(t) = dx/dt$
^ $\sin t$ hanya koefisien. $x(\sin t)$ membaca $x$ di waktu lain, dan turunan butuh nilai di sekitarnya. ¦ $\sin t$ is only a coefficient. $x(\sin t)$ reads $x$ at another time, and a derivative needs values nearby.
? Sistem linear diberi masukan yang nol sampai $t = 4$, dan keluarannya sudah bukan nol di $t = 3$. Maka... ¦ A linear system gets an input that is zero until $t = 4$, and its output is already nonzero at $t = 3$. So...
+ Pasti nggak kausal ¦ It is certainly not causal
- Pasti berubah waktu ¦ It is certainly time-varying
- Pasti nggak stabil ¦ It is certainly unstable
- Kausal kalau ada energi awal tersimpan ¦ It is causal if energy was stored initially
^ Untuk sistem linear, kausal setara dengan diam awal. Energi awal yang tersimpan memberi keluaran untuk masukan nol, jadi melanggar linearitas. ¦ For a linear system, causality is equivalent to initial rest. Stored initial energy would give an output for zero input, which breaks linearity.
`),

lesson('konvolusi', 'waktu', 'Konvolusi ¦ Convolution', 'Satu pengukuran, respons impuls, cukup untuk meramal keluaran sistem LTI untuk semua masukan. ¦ One measurement, the impulse response, is enough to predict an LTI system for every input.', String.raw`
. Tepuk tangan sekali di gereja, rekam gemanya, dan kamu bisa menghitung bagaimana suara piano terdengar di gereja itu tanpa membawa pianonya ke sana. Itu bukan perumpamaan, begitulah plugin gema bekerja. Alasannya: untuk sistem yang **linear dan tak berubah waktu** (LTI), respons terhadap satu impuls menentukan segalanya. ¦ Clap once in a church, record the echo, and you can compute how a piano sounds in that church without carrying the piano there. That is not a metaphor, it is how reverb plugins work. The reason: for a **linear, time-invariant** (LTI) system, the response to one impulse determines everything.
# Dari impuls ke semua masukan ¦ From one impulse to every input
. Setiap sinyal diskrit adalah jumlah impuls yang digeser dan diberi bobot. Ini cuma cara menulis ulang, tapi akibatnya besar: ¦ Every discrete signal is a sum of shifted, weighted impulses. This is only a rewriting, but it has large consequences:
= x[n] = \sum_{k=-\infty}^{\infty} x[k]\,\delta[n-k]
{! Untuk sistem LTI dengan respons impuls $h[n]$: $y[n] = \sum_k x[k]\,h[n-k]$. ¦ For an LTI system with impulse response $h[n]$: $y[n] = \sum_k x[k]\,h[n-k]$.
. **Asumsi:** linear, tak berubah waktu, dan linearitas berlaku juga untuk jumlah tak hingga. Yang terakhir otomatis kalau $x$ berhingga panjangnya. ¦ **Assumptions:** linear, time-invariant, and linearity extends to infinite sums. The last is automatic when $x$ has finite length.
. 1. Definisi: $\delta[n] \to h[n]$. 2. Tak berubah waktu: $\delta[n-k] \to h[n-k]$. 3. Homogen: $x[k]\,\delta[n-k] \to x[k]\,h[n-k]$, karena untuk $k$ tetap $x[k]$ hanyalah angka. 4. Aditif: jumlahkan untuk semua $k$. $\blacksquare$ ¦ 1. Definition: $\delta[n] \to h[n]$. 2. Time invariance: $\delta[n-k] \to h[n-k]$. 3. Homogeneity: $x[k]\,\delta[n-k] \to x[k]\,h[n-k]$, because for fixed $k$ the value $x[k]$ is just a number. 4. Additivity: sum over all $k$. $\blacksquare$
. **Versi kontinu:** dekati $x$ dengan tangga selebar $\Delta$, $x(t) \approx \sum_k x(k\Delta)\,p_\Delta(t - k\Delta)\,\Delta$, dengan $p_\Delta$ pulsa berluas 1. Sistem memberi $\sum_k x(k\Delta)\,h_\Delta(t - k\Delta)\,\Delta$. Saat $\Delta \to 0$, jumlah Riemann itu menuju integral. ¦ **Continuous version:** approximate $x$ by a staircase of width $\Delta$, $x(t) \approx \sum_k x(k\Delta)\,p_\Delta(t - k\Delta)\,\Delta$, where $p_\Delta$ is a pulse of area 1. The system gives $\sum_k x(k\Delta)\,h_\Delta(t - k\Delta)\,\Delta$. As $\Delta \to 0$ this Riemann sum becomes an integral.
= y(t) = \int_{-\infty}^{\infty} x(\tau)\,h(t-\tau)\,d\tau
. **Batas berlakunya:** kalau sistemnya linear tapi berubah waktu, langkah 2 gagal. Kamu butuh respons impuls sendiri untuk tiap saat, $h_k[n]$, dan satu pengukuran nggak cukup lagi. ¦ **Where it stops:** if the system is linear but time-varying, step 2 fails. You need a separate impulse response for every instant, $h_k[n]$, and one measurement is no longer enough.
}
. Operasi ini disebut **konvolusi** dan ditulis $y = x * h$. ¦ The operation is called **convolution**, written $y = x * h$.
# Cara menghitungnya: balik, geser, kali, jumlahkan ¦ How to compute it: flip, shift, multiply, add
. Untuk satu nilai $t$: gambar $h(\tau)$, **balik** jadi $h(-\tau)$, **geser** ke kanan sejauh $t$, **kalikan** dengan $x(\tau)$, lalu hitung **luasnya**. Bagian tersulit hampir selalu batas integral, jadi gambar dulu dan catat kapan tepinya bertemu. ¦ For one value of $t$: draw $h(\tau)$, **flip** it to $h(-\tau)$, **shift** it right by $t$, **multiply** by $x(\tau)$, then take the **area**. The hard part is nearly always the limits of integration, so draw first and note when the edges meet.
& konvolusi Pulsa $x$ dan eksponensial $h(\tau) = e^{-\tau}u(\tau)$. Geser $t$: luas hasil kalinya adalah satu titik di kurva $y$. ¦ A pulse $x$ and an exponential $h(\tau) = e^{-\tau}u(\tau)$. Move $t$: the area of the product is one point on the curve $y$.
{= Hitung $y = x * h$ untuk $x(t) = u(t) - u(t-2)$ dan $h(t) = e^{-t}u(t)$. ¦ Compute $y = x * h$ for $x(t) = u(t) - u(t-2)$ and $h(t) = e^{-t}u(t)$.
. $h(t-\tau)$ bukan nol untuk $\tau \le t$, dan $x(\tau)$ bukan nol untuk $0 \le \tau \le 2$. Ada tiga daerah. ¦ $h(t-\tau)$ is nonzero for $\tau \le t$, and $x(\tau)$ is nonzero for $0 \le \tau \le 2$. There are three regions.
* **$t < 0$:** nggak ada tumpang tindih, $y = 0$. ¦ **$t < 0$:** no overlap, $y = 0$.
* **$0 \le t \le 2$:** $y = \int_0^t e^{-(t-\tau)}\,d\tau = 1 - e^{-t}$. ¦ **$0 \le t \le 2$:** $y = \int_0^t e^{-(t-\tau)}\,d\tau = 1 - e^{-t}$.
* **$t > 2$:** $y = \int_0^2 e^{-(t-\tau)}\,d\tau = e^{-t}(e^2 - 1)$. ¦ **$t > 2$:** $y = \int_0^2 e^{-(t-\tau)}\,d\tau = e^{-t}(e^2 - 1)$.
. **Cek:** di $t = 2$ keduanya memberi $1 - e^{-2} \approx 0.865$, jadi kurvanya nyambung. Luas totalnya harus $2 \times 1 = 2$. Ini persis pengisian dan pengosongan kapasitor dengan $RC = 1$. ¦ **Check:** at $t = 2$ both give $1 - e^{-2} \approx 0.865$, so the curve is continuous. The total area must be $2 \times 1 = 2$. This is exactly a capacitor charging and discharging with $RC = 1$.
}
{= Hitung $x * h$ untuk $x(t) = e^{-at}u(t)$ dan $h(t) = e^{-bt}u(t)$, $a \ne b$. Lalu cari hasilnya saat $b \to a$. ¦ Compute $x * h$ for $x(t) = e^{-at}u(t)$ and $h(t) = e^{-bt}u(t)$, $a \ne b$. Then find the limit $b \to a$.
. Untuk $t \ge 0$: ¦ For $t \ge 0$:
= y(t) = \int_0^t e^{-a\tau}e^{-b(t-\tau)}\,d\tau = e^{-bt}\,\frac{e^{(b-a)t} - 1}{b-a} = \frac{e^{-at} - e^{-bt}}{b-a}
. Limitnya bentuk $0/0$. Turunkan terhadap $b$ (L'Hôpital): $y(t) = t\,e^{-at}u(t)$. Munculnya faktor $t$ saat dua laju bertemu akan kamu lihat berkali-kali: di RLC redaman kritis, di akar kembar persamaan beda, dan di kutub ganda transformasi Laplace. ¦ The limit is of the form $0/0$. Differentiate with respect to $b$ (L'Hôpital): $y(t) = t\,e^{-at}u(t)$. You will see a factor $t$ appear whenever two rates meet: in critically damped RLC, in repeated roots of difference equations, and in double poles of the Laplace transform.
. Puncak $y$ ada di $t = \frac{\ln(b/a)}{b-a}$. Coba turunkan sendiri. ¦ The peak of $y$ is at $t = \frac{\ln(b/a)}{b-a}$. Try deriving it yourself.
}
# Sifat konvolusi ¦ Properties of convolution
| Sifat ¦ Property | Rumus ¦ Formula | Artinya untuk sistem ¦ What it means for systems
| Komutatif ¦ Commutative | $x * h = h * x$ | Masukan dan sistem bisa bertukar peran ¦ Input and system can swap roles
| Asosiatif ¦ Associative | $(x * h_1) * h_2 = x * (h_1 * h_2)$ | Kaskade bisa diganti satu sistem ¦ A cascade can be replaced by one system
| Distributif ¦ Distributive | $x * (h_1 + h_2) = x*h_1 + x*h_2$ | Paralel berarti dijumlah ¦ Parallel means added
| Identitas ¦ Identity | $x * \delta = x$ | Kabel ideal ¦ An ideal wire
| Geser ¦ Shift | $x * \delta(t-T) = x(t-T)$ | Penunda ideal ¦ An ideal delay
| Turunan ¦ Derivative | $(x * h)' = x' * h = x * h'$ | Pindahkan turunan ke yang lebih mudah ¦ Move the derivative to the easier one
{! Konvolusi bersifat komutatif dan asosiatif. ¦ Convolution is commutative and associative.
. **Asumsi:** $x$, $h_1$, $h_2$ terintegralkan mutlak, supaya urutan integral boleh ditukar (teorema Fubini). ¦ **Assumption:** $x$, $h_1$, $h_2$ are absolutely integrable, so that the order of integration may be swapped (Fubini's theorem).
. **Komutatif.** Ganti $s = t - \tau$, $ds = -d\tau$: ¦ **Commutative.** Substitute $s = t - \tau$, $ds = -d\tau$:
= \int_{-\infty}^{\infty} x(\tau)h(t-\tau)\,d\tau = \int_{-\infty}^{\infty} x(t-s)h(s)\,ds = (h*x)(t)
. **Asosiatif.** Tulis ruas kiri dan tukar urutannya: ¦ **Associative.** Write out the left side and swap the order:
= ((x*h_1)*h_2)(t) = \int\!\!\int x(\tau)\,h_1(s-\tau)\,h_2(t-s)\,d\tau\,ds
= = \int x(\tau)\left[\int h_1(v)\,h_2(t-\tau-v)\,dv\right]d\tau = (x*(h_1*h_2))(t), \qquad v = s-\tau
. $\blacksquare$ **Batas berlakunya:** tanpa syarat terintegralkan, asosiatif bisa gagal. Ambil $x = 1$ (konstan), $h_1 = \delta'$, dan $h_2 = u$. Maka $(1 * \delta') * u = 0 * u = 0$, tapi $1 * (\delta' * u) = 1 * \delta = 1$. Mengintegralkan setelah menurunkan menghapus konstanta, dan urutannya jadi penting. ¦ $\blacksquare$ **Where it stops:** without integrability, associativity can fail. Take $x = 1$ (constant), $h_1 = \delta'$ and $h_2 = u$. Then $(1 * \delta') * u = 0 * u = 0$, but $1 * (\delta' * u) = 1 * \delta = 1$. Differentiating destroys the constant before the integral can restore it, so the order matters.
}
. Dua cek cepat yang selalu berguna: **luas** hasil konvolusi adalah hasil kali luasnya, dan **panjangnya** adalah jumlah panjangnya. Untuk barisan, panjang $L$ dan $M$ memberi panjang $L + M - 1$. ¦ Two quick checks that always help: the **area** of a convolution is the product of the areas, and its **duration** is the sum of the durations. For sequences, lengths $L$ and $M$ give length $L + M - 1$.
# Konvolusi di kode ¦ Convolution in code
. Konvolusi diskrit adalah perkalian polinom. Kalau $X(z) = \sum x[n]z^n$, koefisien $X(z)H(z)$ persis $x * h$. Program ini menghitungnya dengan dua cara, lalu menambahkan gema ke sebuah sinyal. ¦ Discrete convolution is polynomial multiplication. If $X(z) = \sum x[n]z^n$, the coefficients of $X(z)H(z)$ are exactly $x * h$. This program computes it in two ways, then adds an echo to a signal.
$ konvolusi.py
> konvolusi
. Biayanya $L \times M$ perkalian. Untuk gema gereja 3 detik pada 48 kHz, itu 144.000 perkalian per sampel, atau hampir 7 miliar per detik. FFT nanti memangkasnya ratusan kali lipat. ¦ The cost is $L \times M$ multiplications. For a 3-second church reverb at 48 kHz that is 144,000 multiplications per sample, or nearly 7 billion per second. The FFT will later cut this by a factor of hundreds.
# Tantangan ¦ Challenges
{ $p(t)$ adalah pulsa dengan tinggi 1 dan lebar 1, berpusat di 0. Cari nilai puncak $p * p * p$. ¦ $p(t)$ is a pulse of height 1 and width 1 centred at 0. Find the peak value of $p * p * p$.
. $p * p$ adalah segitiga $\Lambda(t) = 1 - |t|$ untuk $|t| \le 1$. Konvolusi dengan $p$ sekali lagi berarti merata-ratakan $\Lambda$ di jendela selebar 1: ¦ $p * p$ is the triangle $\Lambda(t) = 1 - |t|$ for $|t| \le 1$. Convolving once more with $p$ averages $\Lambda$ over a window of width 1:
= (p*p*p)(0) = \int_{-1/2}^{1/2}(1 - |\tau|)\,d\tau = 1 - 2\cdot\tfrac18 = \tfrac34
. Hasilnya parabola potong-potong selebar 3 dengan luas 1. Kalau diteruskan, bentuknya mendekati lonceng Gauss. Itu teorema limit pusat: kerapatan jumlah variabel acak bebas adalah konvolusi kerapatannya. ¦ The result is a piecewise parabola of width 3 and area 1. Keep going and it approaches a Gaussian bell. That is the central limit theorem: the density of a sum of independent random variables is the convolution of their densities.
}
{ Peluang jumlah dua dadu adalah konvolusi barisan $\{1,1,1,1,1,1\}$ dengan dirinya sendiri. Adakah dua dadu **lain**, dengan angka bulat positif di sisinya, yang peluang jumlahnya persis sama? ¦ The counts for the sum of two dice are the convolution of $\{1,1,1,1,1,1\}$ with itself. Are there two **other** dice, with positive integers on their faces, whose sums have exactly the same distribution?
. Tulis dadu sebagai polinom: $D(z) = z + z^2 + \dots + z^6 = z(1+z)(1+z+z^2)(1-z+z^2)$. Kita perlu $A(z)B(z) = D(z)^2$ dengan pembagian faktor yang lain. ¦ Write a die as a polynomial: $D(z) = z + z^2 + \dots + z^6 = z(1+z)(1+z+z^2)(1-z+z^2)$. We need $A(z)B(z) = D(z)^2$ with the factors shared out differently.
. Syaratnya $A(1) = B(1) = 6$ (enam sisi) dan masing-masing punya faktor $z$ (angka positif). Di $z = 1$ nilai faktornya $1, 2, 3, 1$. Jadi tiap dadu harus dapat satu $(1+z)$ dan satu $(1+z+z^2)$. Yang bebas hanya dua faktor $(1-z+z^2)$: beri keduanya ke $B$. ¦ The conditions are $A(1) = B(1) = 6$ (six faces) and a factor $z$ in each (positive numbers). At $z = 1$ the factors equal $1, 2, 3, 1$. So each die must get one $(1+z)$ and one $(1+z+z^2)$. Only the two factors $(1-z+z^2)$ are free: give both to $B$.
= A(z) = z(1+z)(1+z+z^2) = z + 2z^2 + 2z^3 + z^4
= B(z) = z(1+z)(1+z+z^2)(1-z+z^2)^2 = z + z^3 + z^4 + z^5 + z^6 + z^8
. Dadunya $\{1,2,2,3,3,4\}$ dan $\{1,3,4,5,6,8\}$. Ini **dadu Sicherman**, dan argumen faktor tadi membuktikan nggak ada pasangan lain. ¦ The dice are $\{1,2,2,3,3,4\}$ and $\{1,3,4,5,6,8\}$. These are the **Sicherman dice**, and the factor argument proves there is no other pair.
}
{ Definisikan pusat $\mu_x = \frac{\int t\,x\,dt}{\int x\,dt}$ dan lebar kuadrat $\sigma_x^2 = \frac{\int (t-\mu_x)^2 x\,dt}{\int x\,dt}$. Buktikan keduanya **dijumlahkan** oleh konvolusi, lalu pakai untuk memperkirakan waktu naik kaskade $n$ tahap RC yang sama. ¦ Define the centre $\mu_x = \frac{\int t\,x\,dt}{\int x\,dt}$ and the squared width $\sigma_x^2 = \frac{\int (t-\mu_x)^2 x\,dt}{\int x\,dt}$. Prove that convolution **adds** both, then use it to estimate the rise time of $n$ equal cascaded RC stages.
. Boleh dinormalkan supaya luas $x$ dan $h$ sama dengan 1. Dengan $t = \tau + s$: ¦ Normalise so that $x$ and $h$ have area 1. With $t = \tau + s$:
= \int t\,y(t)\,dt = \int\!\!\int (\tau + s)\,x(\tau)h(s)\,d\tau\,ds = \mu_x + \mu_h
. Lalu $(t - \mu_y)^2 = \left((\tau-\mu_x) + (s-\mu_h)\right)^2$. Suku silangnya jadi $2\int(\tau-\mu_x)x\,d\tau\int(s-\mu_h)h\,ds = 0$, jadi $\sigma_y^2 = \sigma_x^2 + \sigma_h^2$. $\blacksquare$ ¦ Then $(t - \mu_y)^2 = \left((\tau-\mu_x) + (s-\mu_h)\right)^2$. The cross term becomes $2\int(\tau-\mu_x)x\,d\tau\int(s-\mu_h)h\,ds = 0$, so $\sigma_y^2 = \sigma_x^2 + \sigma_h^2$. $\blacksquare$
. Satu tahap RC punya $\mu = \sigma = RC$. Jadi $n$ tahap terlambat $nRC$, tapi tepinya hanya melebar $\sqrt n\,RC$. Itu asal aturan praktis di osiloskop: waktu naik total $\approx \sqrt{t_1^2 + t_2^2}$. ¦ One RC stage has $\mu = \sigma = RC$. So $n$ stages delay by $nRC$, but the edge only widens by $\sqrt n\,RC$. This is where the oscilloscope rule of thumb comes from: total rise time $\approx \sqrt{t_1^2 + t_2^2}$.
. Rumusnya butuh $x, h$ dengan luas bukan nol dan momen yang berhingga. Untuk $h$ yang berganti tanda, $\sigma^2$ bisa negatif dan nggak berarti lebar lagi. ¦ The formula needs $x, h$ with nonzero area and finite moments. When $h$ changes sign, $\sigma^2$ can be negative and no longer means a width.
}
? $\{1,2,3\} * \{1,1\}$ = ?
+ $\{1,3,5,3\}$
- $\{1,2,3\}$
- $\{1,3,5\}$
- $\{2,5,3\}$
^ $(1 + 2z + 3z^2)(1+z)$. Panjangnya $3 + 2 - 1 = 4$, dan jumlahnya $6 \times 2 = 12$. ✓ ¦ $(1 + 2z + 3z^2)(1+z)$. The length is $3 + 2 - 1 = 4$, and the sum is $6 \times 2 = 12$. ✓
? $x(t)$ hidup di $[1, 4]$ dan $h(t)$ di $[-1, 2]$. Di mana $x * h$ bisa bukan nol? ¦ $x(t)$ lives on $[1, 4]$ and $h(t)$ on $[-1, 2]$. Where can $x * h$ be nonzero?
+ $[0, 6]$
- $[1, 2]$
- $[-1, 4]$
- $[2, 5]$
^ Ujung kiri dijumlahkan dengan ujung kiri, ujung kanan dengan ujung kanan. ¦ Add the left ends together and the right ends together.
? $x(t-2) * h(t+5)$ sama dengan $y$ digeser berapa, kalau $y = x * h$? ¦ If $y = x * h$, what is $x(t-2) * h(t+5)$?
+ $y(t+3)$
- $y(t-3)$
- $y(t+7)$
- $y(t-2)\,y(t+5)$
^ Pergeseran ikut dijumlahkan: $-2 + 5 = +3$. ¦ Shifts add: $-2 + 5 = +3$.
? Apa hasil $u(t) * u(t)$? ¦ What is $u(t) * u(t)$?
+ $t\,u(t)$
- $u(t)$
- $\delta(t)$
- $\tfrac12 t^2\,u(t)$
^ Konvolusi dengan $u$ sama dengan mengintegralkan. Integral dari tangga adalah tanjakan. ¦ Convolving with $u$ is integrating. The integral of a step is a ramp.
? Kenapa satu pengukuran respons impuls cukup untuk sistem LTI, tapi nggak cukup untuk $y = x^2$? ¦ Why is one impulse-response measurement enough for an LTI system but not for $y = x^2$?
+ Karena masukan bisa disusun dari impuls hanya kalau sistemnya linear ¦ Because building the output from impulses works only when the system is linear
- Karena $x^2$ berubah waktu ¦ Because $x^2$ is time-varying
- Karena impuls nggak bisa dikuadratkan di komputer ¦ Because a computer cannot square an impulse
- Karena $x^2$ nggak stabil ¦ Because $x^2$ is unstable
^ $x^2$ tak berubah waktu dan stabil. Yang gagal adalah menjumlahkan respons: $(a+b)^2 \ne a^2 + b^2$. ¦ $x^2$ is time-invariant and stable. What fails is adding responses: $(a+b)^2 \ne a^2 + b^2$.
? Luas $x$ adalah 3 dan luas $h$ adalah $-2$. Luas $x * h$? ¦ The area of $x$ is 3 and the area of $h$ is $-2$. The area of $x * h$?
+ $-6$
- $1$
- $6$
- Tergantung bentuknya ¦ It depends on the shapes
^ $\int\!\int x(\tau)h(t-\tau)\,d\tau\,dt = \int x \int h$. Bentuknya nggak berpengaruh. ¦ $\int\!\int x(\tau)h(t-\tau)\,d\tau\,dt = \int x \int h$. The shapes do not matter.
`),

lesson('sistem-lti', 'waktu', 'Sifat sistem LTI ¦ Properties of LTI systems', 'Kausal, stabil, dan punya invers, dibaca langsung dari respons impuls. ¦ Causality, stability and inverses, read straight from the impulse response.', String.raw`
. Karena $h$ menentukan sistem LTI sepenuhnya, setiap sifat sistem harus bisa dibaca dari $h$. Materi ini menerjemahkan daftar sifat di materi 2 jadi syarat pada satu fungsi. ¦ Since $h$ determines an LTI system completely, every property of the system must be readable from $h$. This lesson turns the list of properties from lesson 2 into conditions on a single function.
# Kamus sifat ¦ A dictionary
| Sifat ¦ Property | Syarat pada $h$ ¦ Condition on $h$
| Tanpa memori ¦ Memoryless | $h[n] = K\,\delta[n]$
| Kausal ¦ Causal | $h[n] = 0$ untuk $n < 0$ ¦ $h[n] = 0$ for $n < 0$
| Stabil ¦ Stable | $\sum_n |h[n]| < \infty$
| Invers $g$ ¦ Inverse $g$ | $h * g = \delta$
| Respons tangga ¦ Step response | $s[n] = \sum_{k \le n} h[k]$, jadi $h[n] = s[n] - s[n-1]$ ¦ $s[n] = \sum_{k \le n} h[k]$, so $h[n] = s[n] - s[n-1]$
. Versi kontinunya sama dengan integral di tempat jumlah. Baris terakhir penting di lab: impuls sungguhan nggak bisa dibuat, tapi tangga gampang. Ukur respons tangga, lalu turunkan. ¦ The continuous versions are the same with integrals instead of sums. The last row matters in a lab: a true impulse cannot be made, but a step is easy. Measure the step response, then differentiate.
{! Sistem LTI diskrit stabil BIBO **jika dan hanya jika** $\sum_n |h[n]| < \infty$. ¦ A discrete LTI system is BIBO stable **if and only if** $\sum_n |h[n]| < \infty$.
. **Asumsi:** LTI, dan $y$ diberikan oleh jumlah konvolusi. ¦ **Assumptions:** LTI, with $y$ given by the convolution sum.
. **Cukup.** Misalkan $|x[n]| \le B$ dan $S = \sum|h[k]| < \infty$. Dari ketaksamaan segitiga: ¦ **Sufficient.** Let $|x[n]| \le B$ and $S = \sum|h[k]| < \infty$. By the triangle inequality:
= |y[n]| = \left|\sum_k h[k]\,x[n-k]\right| \le \sum_k |h[k]|\,|x[n-k]| \le B\,S
. **Perlu.** Buktikan kontraposisinya: kalau $\sum|h[k]| = \infty$, ada masukan terbatas yang membuat keluaran tak terbatas. Pilih masukan terburuk, yang membuat semua suku searah di $n = 0$: ¦ **Necessary.** Prove the contrapositive: if $\sum|h[k]| = \infty$, some bounded input gives an unbounded output. Choose the worst input, the one that lines up every term at $n = 0$:
= x[-k] = \mathrm{sgn}(h[k]) \quad\Rightarrow\quad y[0] = \sum_k h[k]\,\mathrm{sgn}(h[k]) = \sum_k |h[k]| = \infty
. Masukan ini nggak pernah lebih dari 1, tapi $y[0]$ divergen. Jadi sistemnya nggak stabil. $\blacksquare$ ¦ This input never exceeds 1, yet $y[0]$ diverges. So the system is unstable. $\blacksquare$
. Bukti ini juga memberi angkanya: penguatan puncak terburuk sistem LTI tepat $\sum|h|$, nggak bisa lebih kecil. Perancang filter titik tetap memakai angka ini untuk menjamin register nggak pernah meluap. ¦ The proof also gives the number: the worst-case peak gain of an LTI system is exactly $\sum|h|$, and no smaller bound holds. Designers of fixed-point filters use it to guarantee that a register never overflows.
. **Batas berlakunya:** $h[n] \to 0$ saja nggak cukup. $h[n] = \frac{1}{n}u[n-1]$ menuju nol tapi jumlahnya divergen. ¦ **Where it stops:** $h[n] \to 0$ alone is not enough. $h[n] = \frac{1}{n}u[n-1]$ tends to zero but its sum diverges.
}
& bibo $h[n] = r^n\cos(0.6n)$ diberi masukan terburuk $\mathrm{sgn}(h[-n])$ yang dimulai makin awal. Untuk $r < 1$ keluarannya mentok, untuk $r \ge 1$ nggak. ¦ $h[n] = r^n\cos(0.6n)$ driven by the worst input $\mathrm{sgn}(h[-n])$, started ever earlier. For $r < 1$ the output levels off, for $r \ge 1$ it does not.
{! Sistem LTI kausal jika dan hanya jika $h[n] = 0$ untuk semua $n < 0$. ¦ An LTI system is causal if and only if $h[n] = 0$ for all $n < 0$.
. **Asumsi:** LTI. ¦ **Assumption:** LTI.
. Pecah jumlah konvolusi: $y[n] = \sum_{k \ge 0} h[k]\,x[n-k] + \sum_{k<0} h[k]\,x[n-k]$. Jumlah kedua berisi $x[n+1], x[n+2], \dots$, yaitu masa depan. ¦ Split the convolution sum: $y[n] = \sum_{k \ge 0} h[k]\,x[n-k] + \sum_{k<0} h[k]\,x[n-k]$. The second sum contains $x[n+1], x[n+2], \dots$, which is the future.
. Kalau $h[k] = 0$ untuk $k < 0$, jumlah kedua hilang dan sistemnya kausal. Sebaliknya, kalau ada $k_0 < 0$ dengan $h[k_0] \neq 0$, masukan $\delta[n]$ memberi $y[k_0] = h[k_0] \neq 0$ sebelum masukannya datang di $n = 0$. Masukan nol memberi keluaran nol dan sama dengan $\delta[n]$ sampai $n = -1$, tapi keluarannya beda di $k_0 \le -1$. Jadi nggak kausal. $\blacksquare$ ¦ If $h[k] = 0$ for $k < 0$, the second sum vanishes and the system is causal. Conversely, if some $k_0 < 0$ has $h[k_0] \neq 0$, the input $\delta[n]$ gives $y[k_0] = h[k_0] \neq 0$ before the input arrives at $n = 0$. The zero input gives zero output and agrees with $\delta[n]$ up to $n = -1$, yet the outputs differ at $k_0 \le -1$. So it is not causal. $\blacksquare$
. **Batas berlakunya:** nggak kausal bukan berarti nggak berguna. Untuk rekaman dan gambar, "masa depan" sudah ada di memori. ¦ **Where it stops:** noncausal does not mean useless. For recordings and images the "future" is already in memory.
}
# Fungsi eigen ¦ Eigenfunctions
. Masukkan $x[n] = z^n$ dengan $z$ bilangan kompleks: ¦ Feed in $x[n] = z^n$ for a complex number $z$:
= y[n] = \sum_k h[k]\,z^{n-k} = z^n \sum_k h[k]\,z^{-k} = H(z)\,z^n
. Yang keluar adalah **sinyal yang sama**, cuma dikalikan konstanta $H(z)$. Persis vektor eigen pada matriks. Di waktu kontinu $e^{st} \to H(s)\,e^{st}$ dengan $H(s) = \int h(\tau)e^{-s\tau}\,d\tau$. ¦ Out comes the **same signal**, only multiplied by a constant $H(z)$. Exactly like an eigenvector of a matrix. In continuous time $e^{st} \to H(s)\,e^{st}$ with $H(s) = \int h(\tau)e^{-s\tau}\,d\tau$.
. Ini alasan seluruh sisa mata kuliah ini ada. Kalau sinyal bisa diuraikan jadi eksponensial, konvolusi yang melelahkan berubah jadi perkalian biasa. Fourier, Laplace, dan Z adalah tiga cara melakukan penguraian itu. ¦ This is why the entire rest of the course exists. If a signal can be decomposed into exponentials, tedious convolution turns into ordinary multiplication. Fourier, Laplace and Z are three ways of doing that decomposition.
# Kaskade dan invers ¦ Cascades and inverses
{= Sebuah ruangan menambah gema: $y[n] = x[n] + a\,x[n-N]$, $0 < a < 1$. Cari sistem penghapus gema yang kausal dan stabil. ¦ A room adds an echo: $y[n] = x[n] + a\,x[n-N]$, $0 < a < 1$. Find a causal, stable system that removes it.
. $h[n] = \delta[n] + a\,\delta[n-N]$. Kita cari $g$ dengan $h * g = \delta$, yaitu $g[n] + a\,g[n-N] = \delta[n]$. Selesaikan maju dari keadaan diam: $g[0] = 1$, $g[N] = -a$, $g[2N] = a^2$, dan seterusnya: ¦ $h[n] = \delta[n] + a\,\delta[n-N]$. We need $g$ with $h * g = \delta$, that is, $g[n] + a\,g[n-N] = \delta[n]$. Solve forwards from rest: $g[0] = 1$, $g[N] = -a$, $g[2N] = a^2$, and so on:
= g[n] = \sum_{k=0}^{\infty} (-a)^k\,\delta[n - kN]
. **Cek:** $h * g$ berisi $\sum(-a)^k\delta[n-kN] + a\sum(-a)^k\delta[n-(k+1)N]$. Semua suku saling hapus kecuali $k = 0$. ✓ ¦ **Check:** $h * g$ contains $\sum(-a)^k\delta[n-kN] + a\sum(-a)^k\delta[n-(k+1)N]$. All terms cancel except $k = 0$. ✓
. Stabil karena $\sum|g| = \frac{1}{1-a} < \infty$ selama $a < 1$. Dan nggak perlu menyimpan $g$ yang tak hingga panjangnya: cukup $w[n] = y[n] - a\,w[n-N]$. Satu perkalian per sampel. ¦ It is stable because $\sum|g| = \frac{1}{1-a} < \infty$ as long as $a < 1$. And there is no need to store the infinitely long $g$: just run $w[n] = y[n] - a\,w[n-N]$. One multiplication per sample.
. Kalau $a > 1$, gema lebih kuat dari suara asli, invers kausal ini meledak. Tantangan ketiga menunjukkan jalan keluarnya. ¦ If $a > 1$, an echo louder than the original, this causal inverse blows up. The third challenge shows the way out.
}
{= Respons tangga sebuah sistem LTI terukur $s(t) = (1 - e^{-2t} - 2t\,e^{-2t})\,u(t)$. Cari $h(t)$, cek kestabilannya, dan cari keluaran akhir untuk masukan konstan 5. ¦ The measured step response of an LTI system is $s(t) = (1 - e^{-2t} - 2t\,e^{-2t})\,u(t)$. Find $h(t)$, check stability, and find the final output for a constant input 5.
. Turunkan. Karena $s(0) = 0$, nggak ada impuls di $t = 0$: ¦ Differentiate. Since $s(0) = 0$ there is no impulse at $t = 0$:
= h(t) = \left(2e^{-2t} - 2e^{-2t} + 4t\,e^{-2t}\right)u(t) = 4t\,e^{-2t}u(t)
. $h \ge 0$, jadi $\int|h| = \int h = s(\infty) = 1$. Stabil. ¦ $h \ge 0$, so $\int|h| = \int h = s(\infty) = 1$. Stable.
. Keluaran untuk masukan $5u(t)$ menuju $5\,s(\infty) = 5$. Perhatikan bahwa $h$ adalah konvolusi $2e^{-2t}u(t)$ dengan dirinya sendiri: sistem ini dua tahap RC identik dengan penyangga di antaranya. ¦ The output for the input $5u(t)$ tends to $5\,s(\infty) = 5$. Note that $h$ is $2e^{-2t}u(t)$ convolved with itself: the system is two identical RC stages with a buffer between them.
}
# Tantangan ¦ Challenges
{ Filter low-pass ideal punya $h[n] = \frac{\sin(\omega_c n)}{\pi n}$. Buktikan bahwa filter ini nggak stabil BIBO, padahal penguatannya di semua frekuensi paling besar 1. ¦ The ideal low-pass filter has $h[n] = \frac{\sin(\omega_c n)}{\pi n}$. Prove that it is not BIBO stable, although its gain is at most 1 at every frequency.
. Pakai $|\sin\theta| \ge \sin^2\theta = \tfrac12(1 - \cos 2\theta)$: ¦ Use $|\sin\theta| \ge \sin^2\theta = \tfrac12(1 - \cos 2\theta)$:
= \sum_{n=1}^{N} \frac{|\sin\omega_c n|}{\pi n} \ge \frac{1}{2\pi}\sum_{n=1}^{N}\frac1n - \frac{1}{2\pi}\sum_{n=1}^{N}\frac{\cos 2\omega_c n}{n}
. Jumlah pertama divergen seperti $\ln N$. Jumlah kedua konvergen untuk $0 < \omega_c < \pi$ (uji Dirichlet, karena jumlah parsial $\cos 2\omega_c n$ terbatas). Jadi totalnya divergen. $\blacksquare$ ¦ The first sum diverges like $\ln N$. The second converges for $0 < \omega_c < \pi$ (Dirichlet's test, because the partial sums of $\cos 2\omega_c n$ are bounded). So the total diverges. $\blacksquare$
. Nggak ada kontradiksi. Penguatan per frekuensi membatasi **energi** keluaran, sedangkan BIBO membatasi **puncaknya**. Masukan terburuk $\mathrm{sgn}(h[-n])$ menumpuk puncak yang tumbuh sangat lambat, seperti $\ln N$. ¦ There is no contradiction. Gain at each frequency limits output **energy**, while BIBO limits its **peak**. The worst input $\mathrm{sgn}(h[-n])$ stacks up a peak that grows very slowly, like $\ln N$.
}
{ Sistem LTI memberi $x_1(t) = u(t) - u(t-1) \to y_1(t)$, dengan $y_1$ segitiga yang naik dari 0 di $t=0$ ke 1 di $t=1$ lalu turun ke 0 di $t = 2$. Tanpa mencari $h$ dulu, tentukan keluaran untuk $x_2(t) = u(t) - u(t-3)$. Lalu cari $h$. ¦ An LTI system gives $x_1(t) = u(t) - u(t-1) \to y_1(t)$, where $y_1$ is a triangle rising from 0 at $t=0$ to 1 at $t=1$ and falling to 0 at $t = 2$. Without finding $h$ first, determine the output for $x_2(t) = u(t) - u(t-3)$. Then find $h$.
. $x_2(t) = x_1(t) + x_1(t-1) + x_1(t-2)$, jadi $y_2(t) = y_1(t) + y_1(t-1) + y_1(t-2)$. Segitiga yang bertetangga berjumlah tepat 1, jadi $y_2$ adalah trapesium: naik di $[0,1]$, datar 1 di $[1,3]$, turun di $[3,4]$. ¦ $x_2(t) = x_1(t) + x_1(t-1) + x_1(t-2)$, so $y_2(t) = y_1(t) + y_1(t-1) + y_1(t-2)$. Neighbouring triangles add up to exactly 1, so $y_2$ is a trapezium: rising on $[0,1]$, flat at 1 on $[1,3]$, falling on $[3,4]$.
. Untuk $h$: turunkan. $x_1' = \delta(t) - \delta(t-1)$, jadi $h(t) - h(t-1) = y_1'(t)$, yaitu $+1$ di $(0,1)$ dan $-1$ di $(1,2)$. Dengan syarat kausal, di $(0,1)$ kita dapat $h = 1$. Di $(1,2)$: $h(t) = h(t-1) - 1 = 0$, dan seterusnya nol. Jadi $h = u(t) - u(t-1)$. ¦ For $h$: differentiate. $x_1' = \delta(t) - \delta(t-1)$, so $h(t) - h(t-1) = y_1'(t)$, which is $+1$ on $(0,1)$ and $-1$ on $(1,2)$. Assuming causality, on $(0,1)$ we get $h = 1$. On $(1,2)$: $h(t) = h(t-1) - 1 = 0$, and zero from then on. So $h = u(t) - u(t-1)$.
. Tanpa syarat kausal jawabannya nggak tunggal: menambahkan sinyal berperiode 1 yang rata-ratanya nol ke $h$ nggak mengubah $h(t) - h(t-1)$ sama sekali. ¦ Without causality the answer is not unique: adding a period-1 signal of zero mean to $h$ does not change $h(t) - h(t-1)$ at all.
}
{ $h[n] = \delta[n] - 2\delta[n-1]$. Cari semua inversnya. Adakah yang kausal sekaligus stabil? ¦ $h[n] = \delta[n] - 2\delta[n-1]$. Find all its inverses. Is any of them both causal and stable?
. Invers memenuhi $g[n] - 2g[n-1] = \delta[n]$. Maju dari diam: $g_1[n] = 2^n u[n]$, kausal tapi meledak. Mundur, $g[n-1] = \tfrac12(g[n] - \delta[n])$ dengan $g = 0$ di masa depan: $g_2[n] = -2^n u[-n-1]$, yaitu $-\tfrac12, -\tfrac14, \dots$ untuk $n = -1, -2, \dots$ ¦ An inverse satisfies $g[n] - 2g[n-1] = \delta[n]$. Forwards from rest: $g_1[n] = 2^n u[n]$, causal but exploding. Backwards, $g[n-1] = \tfrac12(g[n] - \delta[n])$ with $g = 0$ in the future: $g_2[n] = -2^n u[-n-1]$, that is, $-\tfrac12, -\tfrac14, \dots$ for $n = -1, -2, \dots$
. $g_2$ stabil karena $\sum|g_2| = \tfrac12 + \tfrac14 + \dots = 1$, tapi antikausal. Selisih dua invers memenuhi persamaan homogen, jadi semua inversnya $g = g_1 + C\,2^n$. $C = 0$ satu-satunya yang kausal, $C = -1$ satu-satunya yang stabil. Nggak ada yang keduanya. $\blacksquare$ ¦ $g_2$ is stable because $\sum|g_2| = \tfrac12 + \tfrac14 + \dots = 1$, but anticausal. The difference of two inverses solves the homogeneous equation, so all inverses are $g = g_1 + C\,2^n$. Only $C = 0$ is causal and only $C = -1$ is stable. None is both. $\blacksquare$
. Di praktik kita potong ekor $g_2$ dan menundanya: keluarannya benar, cuma terlambat beberapa sampel. Begitulah ekualiser modem menangani saluran seperti ini. Nanti kamu akan melihat sebabnya di bidang $z$: nolnya ada di luar lingkaran satuan. ¦ In practice we truncate the tail of $g_2$ and delay it: the output is right, only a few samples late. That is how a modem equaliser handles such channels. Later you will see the reason in the $z$-plane: the zero lies outside the unit circle.
}
? $h[n] = (0.9)^n u[n]$. Berapa penguatan puncak terburuknya? ¦ $h[n] = (0.9)^n u[n]$. What is its worst-case peak gain?
+ 10
- 1
- 0.9
- Tak hingga ¦ Infinite
^ $\sum 0.9^n = \frac{1}{1-0.9} = 10$, dicapai oleh masukan konstan karena $h$ selalu positif. ¦ $\sum 0.9^n = \frac{1}{1-0.9} = 10$, reached by a constant input because $h$ is always positive.
? Mana yang stabil? ¦ Which one is stable?
+ $h[n] = 3^n u[-n]$
- $h[n] = 3^n u[n]$
- $h[n] = u[n]$
- $h[n] = \cos(\pi n/4)\,u[n]$
^ Untuk $n \le 0$, $3^n$ mengecil ke arah $-\infty$: $1 + \tfrac13 + \tfrac19 + \dots = \tfrac32$. ¦ For $n \le 0$, $3^n$ shrinks towards $-\infty$: $1 + \tfrac13 + \tfrac19 + \dots = \tfrac32$.
? $h[n] = u[n+2] - u[n-3]$. Sistem ini... ¦ $h[n] = u[n+2] - u[n-3]$. This system is...
+ Stabil, nggak kausal ¦ Stable, not causal
- Stabil, kausal ¦ Stable, causal
- Nggak stabil, kausal ¦ Unstable, causal
- Nggak stabil, nggak kausal ¦ Unstable, not causal
^ Lima sampel bernilai 1 dari $n=-2$ sampai $2$. Panjangnya berhingga jadi pasti stabil, tapi $h[-2] \ne 0$. ¦ Five samples of value 1 from $n=-2$ to $2$. Finite length means certainly stable, but $h[-2] \ne 0$.
? Masukan $e^{j3t}$ ke sistem LTI. Apa yang **mustahil** keluar? ¦ The input $e^{j3t}$ goes into an LTI system. What can **not** come out?
+ $e^{j6t}$
- $0$
- $-2j\,e^{j3t}$
- $e^{j3(t-1)}$
^ $e^{j3t}$ fungsi eigen, jadi keluarannya selalu konstanta kali $e^{j3t}$, termasuk nol dan versi tertunda. ¦ $e^{j3t}$ is an eigenfunction, so the output is always a constant times $e^{j3t}$, including zero and a delayed copy.
? Dua sistem LTI dikaskade, $h_1 = \delta[n] - \delta[n-1]$ dan $h_2 = u[n]$. Kaskadenya? ¦ Two LTI systems are cascaded, $h_1 = \delta[n] - \delta[n-1]$ and $h_2 = u[n]$. What is the cascade?
+ $\delta[n]$
- $u[n] - u[n-2]$
- $u[n-1]$
- $0$
^ $u[n] - u[n-1] = \delta[n]$. Selisih membatalkan akumulasi. ¦ $u[n] - u[n-1] = \delta[n]$. Differencing undoes accumulation.
? Respons tangga sistem LTI menuju 4 dan nggak pernah turun. Berapa $\int|h|\,dt$? ¦ The step response of an LTI system tends to 4 and never decreases. What is $\int|h|\,dt$?
+ 4
- 2
- Tak bisa ditentukan ¦ It cannot be determined
- 16
^ Nggak pernah turun berarti $h = s' \ge 0$, jadi $\int|h| = \int h = s(\infty)$. ¦ Never decreasing means $h = s' \ge 0$, so $\int|h| = \int h = s(\infty)$.
`),

lesson('persamaan-lti', 'waktu', 'Persamaan diferensial dan beda ¦ Differential and difference equations', 'Dari persamaan ke respons impuls, dan kapan sebuah persamaan benar-benar mendefinisikan sistem LTI. ¦ From an equation to an impulse response, and when an equation really defines an LTI system.', String.raw`
. Hampir semua sistem LTI yang bisa dibangun, dari RC sampai filter di ponselmu, dijelaskan oleh persamaan linear berkoefisien konstan: ¦ Nearly every LTI system you can build, from an RC circuit to the filters in your phone, is described by a linear equation with constant coefficients:
= \sum_{k=0}^{N} a_k \frac{d^k y}{dt^k} = \sum_{k=0}^{M} b_k \frac{d^k x}{dt^k} \qquad\qquad \sum_{k=0}^{N} a_k\,y[n-k] = \sum_{k=0}^{M} b_k\,x[n-k]
. Yang sering terlewat: persamaan ini **belum** menentukan sistem. Untuk satu $x$ ada tak hingga banyak $y$ yang memenuhinya. Yang menentukan sistemnya adalah persamaan **plus** syarat tambahan. ¦ What is easy to miss: this equation does **not** yet determine a system. For one $x$ there are infinitely many $y$ that satisfy it. What determines the system is the equation **plus** extra conditions.
# Homogen plus partikular ¦ Homogeneous plus particular
. Kalau $y_p$ satu solusi, maka $y_p + y_h$ juga solusi untuk setiap $y_h$ yang memenuhi persamaan dengan ruas kanan nol. Dan sebaliknya, selisih dua solusi selalu solusi homogen. Jadi solusi umum = satu solusi partikular + semua solusi homogen. ¦ If $y_p$ is one solution, then so is $y_p + y_h$ for every $y_h$ that solves the equation with a zero right-hand side. Conversely, the difference of two solutions is always a homogeneous solution. So general solution = one particular solution + all homogeneous solutions.
. Coba $y_h = e^{st}$: persamaannya berubah jadi polinom $\sum a_k s^k = 0$, **persamaan karakteristik**. Untuk persamaan beda coba $y_h = r^n$, dan hasilnya $\sum a_k r^{-k} = 0$. ¦ Try $y_h = e^{st}$: the equation becomes the polynomial $\sum a_k s^k = 0$, the **characteristic equation**. For a difference equation try $y_h = r^n$, giving $\sum a_k r^{-k} = 0$.
| Akar ¦ Root | Kontinu ¦ Continuous | Diskrit ¦ Discrete
| Tunggal, real ¦ Simple, real | $e^{st}$ | $r^n$
| Pasangan kompleks ¦ Complex pair | $e^{\sigma t}\cos(\omega t + \phi)$ | $\rho^n\cos(\theta n + \phi)$
| Kembar ¦ Double | $(A + Bt)\,e^{st}$ | $(A + Bn)\,r^n$
| Meluruh kalau ¦ Decays if | $\mathrm{Re}\{s\} < 0$ | $|r| < 1$
{! Kalau $r$ akar kembar dari $1 - a_1 r^{-1} - a_2 r^{-2} = 0$, maka $n\,r^n$ juga solusi $y[n] = a_1 y[n-1] + a_2 y[n-2]$. ¦ If $r$ is a double root of $1 - a_1 r^{-1} - a_2 r^{-2} = 0$, then $n\,r^n$ also solves $y[n] = a_1 y[n-1] + a_2 y[n-2]$.
. **Asumsi:** koefisien konstan dan $r \ne 0$. ¦ **Assumptions:** constant coefficients and $r \ne 0$.
. Definisikan operator $L\{y\}[n] = y[n] - a_1y[n-1] - a_2y[n-2]$. Untuk $q$ sembarang, $L\{q^n\} = q^{n-2}p(q)$ dengan $p(q) = q^2 - a_1q - a_2$. ¦ Define the operator $L\{y\}[n] = y[n] - a_1y[n-1] - a_2y[n-2]$. For any $q$, $L\{q^n\} = q^{n-2}p(q)$ with $p(q) = q^2 - a_1q - a_2$.
. Turunkan kedua ruas terhadap $q$. $L$ hanya melibatkan $n$, jadi turunan boleh masuk: ¦ Differentiate both sides with respect to $q$. $L$ only involves $n$, so the derivative may move inside:
= L\{n\,q^{n-1}\} = (n-2)\,q^{n-3}\,p(q) + q^{n-2}\,p'(q)
. Di akar kembar $p(r) = 0$ **dan** $p'(r) = 0$, jadi ruas kanannya nol. Kalikan dengan $r$: $L\{n\,r^n\} = 0$. $\blacksquare$ ¦ At a double root $p(r) = 0$ **and** $p'(r) = 0$, so the right side is zero. Multiply by $r$: $L\{n\,r^n\} = 0$. $\blacksquare$
. Turunan ke-$m$ memberi $n^m r^n$ untuk akar berlipat $m+1$, dan bukti yang sama persis berlaku untuk $t^m e^{st}$. **Batas berlakunya:** untuk akar tunggal $p'(r) \neq 0$, jadi $n\,r^n$ bukan solusi. ¦ The $m$-th derivative gives $n^m r^n$ for a root of multiplicity $m+1$, and the very same proof works for $t^m e^{st}$. **Where it stops:** at a simple root $p'(r) \neq 0$, so $n\,r^n$ is not a solution.
}
# Syarat diam awal ¦ Initial rest
. **Diam awal** artinya: selama masukan masih nol, keluaran juga nol. Jangan tertukar dengan "$y(0) = 0$ selalu". Titik nolnya ikut bergeser bersama masukan, dan justru itu yang membuat sistemnya tak berubah waktu. ¦ **Initial rest** means: as long as the input is still zero, so is the output. Do not confuse it with "$y(0) = 0$ always". The zero point moves along with the input, and that is exactly what makes the system time-invariant.
{! Persamaan $y' + a\,y = x$ dengan syarat diam awal mendefinisikan sistem LTI kausal dengan $h(t) = e^{-at}u(t)$. ¦ The equation $y' + a\,y = x$ with initial rest defines a causal LTI system with $h(t) = e^{-at}u(t)$.
. **Asumsi:** $x$ nol sebelum suatu saat $t_0$. ¦ **Assumption:** $x$ is zero before some time $t_0$.
. Kalikan kedua ruas dengan faktor integrasi $e^{at}$. Ruas kiri jadi turunan utuh: ¦ Multiply both sides by the integrating factor $e^{at}$. The left side becomes a full derivative:
= \frac{d}{dt}\left(e^{at}y\right) = e^{at}x \quad\Rightarrow\quad e^{at}y(t) - \underbrace{e^{at_0}y(t_0)}_{=\,0} = \int_{t_0}^{t} e^{a\tau}x(\tau)\,d\tau
. Suku $y(t_0)$ hilang karena diam awal. Karena $x = 0$ sebelum $t_0$, batas bawahnya boleh dijadikan $-\infty$: ¦ The $y(t_0)$ term vanishes by initial rest. Because $x = 0$ before $t_0$, the lower limit may be taken to $-\infty$:
= y(t) = \int_{-\infty}^{t} e^{-a(t-\tau)}\,x(\tau)\,d\tau = \int_{-\infty}^{\infty} x(\tau)\,h(t-\tau)\,d\tau, \qquad h(t) = e^{-at}u(t)
. Ini konvolusi, jadi sistemnya linear dan tak berubah waktu, dan kausal karena $h = 0$ untuk $t<0$. $\blacksquare$ ¦ This is a convolution, so the system is linear and time-invariant, and causal because $h = 0$ for $t<0$. $\blacksquare$
. **Batas berlakunya:** ganti syaratnya jadi $y(0) = y_0 \neq 0$ dan suku $y_0e^{-at}$ muncul walaupun $x = 0$. Sistemnya jadi nggak linear. Kapasitor yang sudah bermuatan bukan sistem linear dari masukan ke keluaran, sampai kamu memperlakukan muatan awalnya sebagai masukan kedua. ¦ **Where it stops:** change the condition to $y(0) = y_0 \neq 0$ and a term $y_0e^{-at}$ appears even when $x = 0$. The system is then not linear. A charged capacitor is not a linear system from input to output, until you treat its initial charge as a second input.
}
# Respons impuls tanpa menebak ¦ The impulse response without guessing
. Untuk $a_N y^{(N)} + \dots + a_0 y = x$ dengan $x = \delta$: setelah $t = 0$ masukannya nol lagi, jadi $h$ solusi homogen untuk $t > 0$. Kondisi awalnya ditentukan oleh impuls. Hanya suku turunan tertinggi yang boleh memuat $\delta$, karena kalau suku yang lebih rendah memuat $\delta$, suku di atasnya memuat $\delta'$ dan nggak ada yang bisa membatalkannya. Integralkan dari $0^-$ ke $0^+$: ¦ For $a_N y^{(N)} + \dots + a_0 y = x$ with $x = \delta$: after $t = 0$ the input is zero again, so $h$ is a homogeneous solution for $t > 0$. The impulse sets its initial conditions. Only the highest derivative may contain $\delta$, because if a lower one did, the one above it would contain $\delta'$ with nothing to cancel it. Integrate from $0^-$ to $0^+$:
= a_N\,h^{(N-1)}(0^+) = 1, \qquad h(0^+) = h'(0^+) = \dots = h^{(N-2)}(0^+) = 0
{= Cari $h(t)$ untuk $y'' + 3y' + 2y = x$, lalu keluaran untuk $x(t) = e^{-3t}u(t)$ dengan diam awal. ¦ Find $h(t)$ for $y'' + 3y' + 2y = x$, then the output for $x(t) = e^{-3t}u(t)$ at initial rest.
. Karakteristik: $s^2 + 3s + 2 = (s+1)(s+2)$, jadi $h = Ae^{-t} + Be^{-2t}$. Syaratnya $h(0^+) = 0$ dan $h'(0^+) = 1$: $A + B = 0$ dan $-A - 2B = 1$. Maka $A = 1$, $B = -1$, dan $h(t) = (e^{-t} - e^{-2t})u(t)$. ¦ Characteristic: $s^2 + 3s + 2 = (s+1)(s+2)$, so $h = Ae^{-t} + Be^{-2t}$. The conditions are $h(0^+) = 0$ and $h'(0^+) = 1$: $A + B = 0$ and $-A - 2B = 1$. Hence $A = 1$, $B = -1$, and $h(t) = (e^{-t} - e^{-2t})u(t)$.
. Partikular: coba $y_p = Ke^{-3t}$. $(9 - 9 + 2)K = 1$, jadi $K = \tfrac12$. ¦ Particular: try $y_p = Ke^{-3t}$. $(9 - 9 + 2)K = 1$, so $K = \tfrac12$.
. Masukannya nggak memuat impuls, jadi $y$ dan $y'$ kontinu: $y(0) = y'(0) = 0$. $C + D + \tfrac12 = 0$ dan $-C - 2D - \tfrac32 = 0$ memberi $C = \tfrac12$ dan $D = -1$: ¦ The input contains no impulse, so $y$ and $y'$ are continuous: $y(0) = y'(0) = 0$. $C + D + \tfrac12 = 0$ and $-C - 2D - \tfrac32 = 0$ give $C = \tfrac12$ and $D = -1$:
= y(t) = \left(\tfrac12e^{-t} - e^{-2t} + \tfrac12e^{-3t}\right)u(t)
. **Cek dengan luas:** $\int y = \tfrac12 - \tfrac12 + \tfrac16 = \tfrac16$. Harus sama dengan $\int x \int h = \tfrac13 \times (1 - \tfrac12) = \tfrac16$. ✓ ¦ **Check with areas:** $\int y = \tfrac12 - \tfrac12 + \tfrac16 = \tfrac16$. It must equal $\int x \int h = \tfrac13 \times (1 - \tfrac12) = \tfrac16$. ✓
}
{= Sistem $y[n] = y[n-1] + y[n-2] + x[n]$ mulai dari diam. Cari $h[n]$ dalam bentuk tertutup, dan putuskan apakah stabil. ¦ The system $y[n] = y[n-1] + y[n-2] + x[n]$ starts from rest. Find $h[n]$ in closed form and decide whether it is stable.
. Rekursinya memberi $1, 1, 2, 3, 5, 8, \dots$ yaitu bilangan Fibonacci. Karakteristik $r^2 - r - 1 = 0$: $\varphi = \frac{1+\sqrt5}{2}$ dan $\psi = \frac{1-\sqrt5}{2}$. ¦ The recursion gives $1, 1, 2, 3, 5, 8, \dots$, the Fibonacci numbers. Characteristic $r^2 - r - 1 = 0$: $\varphi = \frac{1+\sqrt5}{2}$ and $\psi = \frac{1-\sqrt5}{2}$.
. $h[n] = A\varphi^n + B\psi^n$ dengan $h[0] = 1$ dan $h[-1] = 0$ (diam). Hasilnya $A = \frac{\varphi}{\sqrt5}$, $B = -\frac{\psi}{\sqrt5}$: ¦ $h[n] = A\varphi^n + B\psi^n$ with $h[0] = 1$ and $h[-1] = 0$ (rest). This gives $A = \frac{\varphi}{\sqrt5}$, $B = -\frac{\psi}{\sqrt5}$:
= h[n] = \frac{\varphi^{n+1} - \psi^{n+1}}{\sqrt5}\,u[n]
. $\varphi \approx 1.618 > 1$, jadi nggak stabil: tiap sampel keluaran sekitar 62% lebih besar dari sebelumnya. Menarik bahwa semua nilainya bulat, padahal rumusnya penuh akar. ¦ $\varphi \approx 1.618 > 1$, so it is unstable: each output sample is about 62% larger than the last. Note that every value is an integer although the formula is full of square roots.
}
# Diagram blok ¦ Block diagrams
. Persamaan beda langsung jadi rangkaian dari tiga komponen: penjumlah, pengali konstanta, dan penunda satu sampel ($z^{-1}$, satu register). Untuk $y[n] = a\,y[n-1] + b_0x[n] + b_1x[n-1]$ ada dua susunan: ¦ A difference equation turns directly into a circuit of three parts: adders, constant multipliers and one-sample delays ($z^{-1}$, one register). For $y[n] = a\,y[n-1] + b_0x[n] + b_1x[n-1]$ there are two layouts:
@ bentuk-langsung Bentuk langsung I di atas memakai dua penunda. Bentuk langsung II di bawah cukup satu, karena bagian umpan baliknya ditaruh di depan. ¦ Direct form I on top uses two delays. Direct form II below needs only one, because the feedback part comes first.
. Di waktu kontinu blok penundanya diganti **integrator**, bukan pendiferensial. Pendiferensial memperkuat derau frekuensi tinggi tanpa batas, sedangkan integrator mudah dibuat dari op-amp dan kapasitor. ¦ In continuous time the delay is replaced by an **integrator**, not a differentiator. A differentiator amplifies high-frequency noise without limit, while an integrator is easy to build from an op-amp and a capacitor.
# Tantangan ¦ Challenges
{ Pinjaman Rp200 juta, bunga 0,8% per bulan, dicicil sama besar selama 120 bulan. Susun persamaan bedanya, dan cari cicilannya. ¦ A loan of 200 million, 0.8% interest per month, repaid in 120 equal instalments. Set up the difference equation and find the instalment.
. $y[n]$ sisa utang setelah cicilan ke-$n$: $y[n] = 1.008\,y[n-1] - c$, dengan $y[0] = 200$ juta. Partikular konstan: $K = 1.008K - c$, jadi $K = c/0.008$. Solusinya: ¦ Let $y[n]$ be the debt after instalment $n$: $y[n] = 1.008\,y[n-1] - c$, with $y[0] = 200$ million. Constant particular solution: $K = 1.008K - c$, so $K = c/0.008$. The solution is:
= y[n] = \left(y[0] - \frac{c}{0.008}\right)1.008^n + \frac{c}{0.008}
. $y[120] = 0$ memberi $c = \frac{0.008\,y[0]}{1 - 1.008^{-120}}$. $1.008^{120} \approx 2.602$, jadi $c \approx 2.599$ juta per bulan, total sekitar 312 juta. ¦ $y[120] = 0$ gives $c = \frac{0.008\,y[0]}{1 - 1.008^{-120}}$. $1.008^{120} \approx 2.602$, so $c \approx 2.599$ million a month, about 312 million in total.
. Akarnya 1.008, sedikit di luar 1: sistemnya nggak stabil. Kalau cicilanmu kurang dari bunga bulan pertama, 1,6 juta, sisa utangnya tumbuh selamanya. ¦ The root is 1.008, just outside 1: the system is unstable. If you pay less than the first month's interest, 1.6 million, the debt grows forever.
}
{ $y'' + \omega_0^2y = \cos(\omega_0t)\,u(t)$ dengan diam awal. Tebakan partikular biasa gagal. Kenapa, dan apa solusinya? ¦ $y'' + \omega_0^2y = \cos(\omega_0t)\,u(t)$ at initial rest. The usual particular guess fails. Why, and what is the solution?
. Tebakan $A\cos\omega_0t + B\sin\omega_0t$ sudah menjadi solusi homogen, jadi ruas kirinya nol. Masukannya tepat di akar karakteristik. Dari pelajaran akar kembar, kalikan dengan $t$: coba $y_p = Ct\sin\omega_0t$. ¦ The guess $A\cos\omega_0t + B\sin\omega_0t$ is already a homogeneous solution, so the left side is zero. The input sits exactly on a characteristic root. As with double roots, multiply by $t$: try $y_p = Ct\sin\omega_0t$.
. $y_p'' = 2C\omega_0\cos\omega_0t - C\omega_0^2t\sin\omega_0t$, jadi $y_p'' + \omega_0^2y_p = 2C\omega_0\cos\omega_0t$ dan $C = \frac{1}{2\omega_0}$. Nilai awalnya sudah nol, jadi ¦ $y_p'' = 2C\omega_0\cos\omega_0t - C\omega_0^2t\sin\omega_0t$, so $y_p'' + \omega_0^2y_p = 2C\omega_0\cos\omega_0t$ and $C = \frac{1}{2\omega_0}$. Its initial values are already zero, so
= y(t) = \frac{t}{2\omega_0}\sin(\omega_0t)\,u(t)
. Amplitudonya tumbuh lurus tanpa batas. Masukan terbatas, keluaran tak terbatas: rangkaian LC tanpa hambatan nggak stabil BIBO, walaupun responsnya terhadap impuls cuma berayun. ¦ The amplitude grows linearly without limit. Bounded input, unbounded output: a lossless LC circuit is not BIBO stable, even though its impulse response merely oscillates.
}
{ Buktikan bahwa bentuk langsung I dan II memberi keluaran yang sama untuk semua masukan dari keadaan diam, lalu tunjukkan satu keadaan di mana keduanya berbeda. ¦ Prove that direct forms I and II give the same output for every input from rest, then show one situation in which they differ.
. Bentuk I adalah kaskade $F$ (maju, $v = b_0x[n] + b_1x[n-1]$) lalu $R$ (rekursif, $y[n] = a\,y[n-1] + v[n]$). Dari diam, keduanya LTI. Konvolusi komutatif, jadi $h_F * h_R = h_R * h_F$ dan urutannya boleh ditukar: $w[n] = a\,w[n-1] + x[n]$, lalu $y[n] = b_0w[n] + b_1w[n-1]$. ¦ Form I is the cascade of $F$ (forward, $v = b_0x[n] + b_1x[n-1]$) and $R$ (recursive, $y[n] = a\,y[n-1] + v[n]$). From rest both are LTI. Convolution commutes, so $h_F * h_R = h_R * h_F$ and the order may be swapped: $w[n] = a\,w[n-1] + x[n]$, then $y[n] = b_0w[n] + b_1w[n-1]$.
. Kedua bagian sekarang menyimpan sinyal yang sama, $w[n-1]$, jadi satu penunda cukup untuk keduanya. $\blacksquare$ ¦ Both parts now store the same signal, $w[n-1]$, so one delay serves both. $\blacksquare$
. **Bedanya:** dengan presisi terbatas. Penguatan ke $w$ di bentuk II bisa jauh lebih besar dari penguatan ke $y$. Untuk $a = 0.99$, $b_0 = 1$, $b_1 = -1$, masukan konstan 1 membuat $w$ menuju 100 walaupun $y$ menuju 0. Register 8 bit akan meluap di bentuk II dan aman di bentuk I. ¦ **The difference:** finite precision. The gain to $w$ in form II can be far larger than the gain to $y$. For $a = 0.99$, $b_0 = 1$, $b_1 = -1$, a constant input 1 drives $w$ to 100 although $y$ tends to 0. An 8-bit register overflows in form II and is safe in form I.
}
? Persamaan $y' + 2y = x$ dengan $y(0) = 1$ selalu. Sistem dari $x$ ke $y$... ¦ The equation $y' + 2y = x$ with $y(0) = 1$ always. The system from $x$ to $y$ is...
+ Nggak linear ¦ Not linear
- LTI
- Linear tapi berubah waktu ¦ Linear but time-varying
- Linear dan stabil ¦ Linear and stable
^ Masukan nol memberi $e^{-2t} \neq 0$. ¦ Zero input gives $e^{-2t} \neq 0$.
? Akar karakteristik $y[n] - y[n-1] + 0.5\,y[n-2] = x[n]$ adalah $0.5 \pm 0.5j$. Sistem kausalnya... ¦ The characteristic roots of $y[n] - y[n-1] + 0.5\,y[n-2] = x[n]$ are $0.5 \pm 0.5j$. The causal system is...
+ Stabil dan berosilasi ¦ Stable and oscillating
- Nggak stabil ¦ Unstable
- Stabil tanpa osilasi ¦ Stable without oscillation
- Tepat di batas ¦ Exactly on the edge
^ $|r| = \sqrt{0.5} \approx 0.707 < 1$, dan sudutnya $\pi/4$, jadi berayun sambil mengecil. ¦ $|r| = \sqrt{0.5} \approx 0.707 < 1$, with angle $\pi/4$, so it oscillates while shrinking.
? $h(t)$ untuk $2y'' + 5y' + 3y = x$. Berapa $h'(0^+)$? ¦ $h(t)$ for $2y'' + 5y' + 3y = x$. What is $h'(0^+)$?
+ $\tfrac12$
- 1
- 0
- 2
^ $a_N h^{(N-1)}(0^+) = 1$ dengan $a_2 = 2$. ¦ $a_N h^{(N-1)}(0^+) = 1$ with $a_2 = 2$.
? Untuk $y' + 3y = e^{-3t}u(t)$ dengan diam awal, $y(t)$ = ? ¦ For $y' + 3y = e^{-3t}u(t)$ at initial rest, $y(t)$ = ?
+ $t\,e^{-3t}u(t)$
- $\tfrac16e^{-3t}u(t)$
- $e^{-3t}u(t)$
- $(1 - e^{-3t})u(t)$
^ Masukannya tepat di akar karakteristik, jadi muncul faktor $t$. ¦ The input sits on the characteristic root, so a factor $t$ appears.
? Berapa penunda minimum untuk $y[n] = 0.5y[n-1] - 0.2y[n-2] + x[n] + 3x[n-2]$? ¦ What is the minimum number of delays for $y[n] = 0.5y[n-1] - 0.2y[n-2] + x[n] + 3x[n-2]$?
+ 2
- 4
- 3
- 1
^ Bentuk langsung II butuh $\max(N, M) = 2$. ¦ Direct form II needs $\max(N, M) = 2$.
? Kenapa simulator analog dibangun dari integrator, bukan pendiferensial? ¦ Why are analogue simulators built from integrators and not differentiators?
+ Pendiferensial memperkuat derau frekuensi tinggi ¦ Differentiators amplify high-frequency noise
- Pendiferensial nggak linear ¦ Differentiators are nonlinear
- Integrator selalu stabil ¦ Integrators are always stable
- Persamaan diferensial nggak bisa ditulis dengan turunan ¦ Differential equations cannot be written with derivatives
^ Penguatan pendiferensial sebanding dengan $\omega$. Integrator sendiri justru nggak stabil BIBO, tapi umpan balik memperbaikinya. ¦ The gain of a differentiator grows with $\omega$. An integrator on its own is not BIBO stable, but feedback takes care of that.
`),
];
