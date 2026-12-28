// Signals and systems, time domain. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const TIME = [
lesson('sinyal-dasar', 'waktu', 'Sinyal dasar ¦ Basic signals', 'Bab ini menjelaskan apa itu sinyal, cara menggeser dan meregangkannya, serta impuls dan eksponensial kompleks yang dipakai di seluruh jalur ini. ¦ This chapter explains what a signal is, how to shift and stretch it, and the impulse and complex exponential used throughout this track.', String.raw`
. Suara yang masuk ke mikrofon, tegangan di sebuah kabel, suhu di luar rumah sepanjang hari, dan harga saham setiap sore punya satu kesamaan. Semuanya adalah sebuah nilai yang berubah menurut waktu. Jalur ini mempelajari nilai seperti itu secara umum: bagaimana menuliskannya, bagaimana sebuah alat mengubahnya, dan bagaimana memilih alat yang menghasilkan perubahan yang kita inginkan. ¦ The sound entering a microphone, the voltage on a cable, the temperature outside during a day and the price of a share every afternoon have one thing in common. Each is a value that changes with time. This track studies such values in general: how to write them down, how a device changes them, and how to choose a device that makes the change we want.
. Bab pertama ini memperkenalkan bahan dasarnya. Kita memerlukan integral sederhana dan [turunan](#/math/lessons/ka-turunan), serta bilangan kompleks yang akan diulang singkat di bagian kelima. ¦ This first chapter introduces the basic material. We need simple integrals and [derivatives](#/math/lessons/ka-turunan), and complex numbers, which are recapped briefly in the fifth section.
# Apa itu sinyal? ¦ What is a signal?
: Sinyal ¦ Signal :: Sebuah fungsi yang memberikan satu nilai untuk setiap saat. Nilainya boleh berupa tegangan, tekanan, suhu, atau bilangan tanpa satuan. ¦ A function that gives one value for every moment. The value may be a voltage, a pressure, a temperature, or a number without a unit.
: Waktu kontinu ¦ Continuous time :: Waktu yang boleh bernilai bilangan real mana pun. Sinyalnya ditulis $x(t)$ dengan kurung biasa, dan $t$ biasanya dalam detik. ¦ Time that may take any real value. The signal is written $x(t)$ with round brackets, and $t$ is usually in seconds.
: Waktu diskrit ¦ Discrete time :: Waktu yang hanya bernilai bilangan bulat: ..., −1, 0, 1, 2, .... Sinyalnya ditulis $x[n]$ dengan kurung siku, dan $n$ adalah nomor urut, bukan detik. ¦ Time that takes only whole numbers: ..., −1, 0, 1, 2, .... The signal is written $x[n]$ with square brackets, and $n$ is a serial number, not a number of seconds.
. Tekanan udara di depan mikrofon adalah sinyal waktu kontinu, karena tekanannya punya nilai di setiap saat. Isi sebuah berkas suara WAV adalah sinyal waktu diskrit: daftar bilangan, misalnya 44100 bilangan untuk setiap detik rekaman. Satu bilangan di daftar itu disebut **sampel**. Di antara dua sampel sinyal diskrit tidak punya nilai apa pun. ¦ The air pressure in front of a microphone is a continuous-time signal, because the pressure has a value at every moment. The contents of a WAV sound file are a discrete-time signal: a list of numbers, for example 44100 numbers for each second of recording. One number in the list is called a **sample**. Between two samples a discrete signal has no value at all.
. Kita akan mempelajari kedua jenis itu berdampingan. Hampir setiap hasil untuk waktu kontinu punya pasangan untuk waktu diskrit, dengan integral diganti jumlah. Di beberapa tempat pasangannya tidak cocok, dan tempat-tempat itu akan selalu kita tandai. ¦ We will study the two kinds side by side. Almost every result for continuous time has a partner for discrete time, with integrals replaced by sums. In a few places the partners do not match, and we will always point those places out.
# Energi dan daya ¦ Energy and power
. Sebuah ketukan pintu berlangsung singkat lalu hilang, sedangkan dengung trafo berlangsung terus. Kita memerlukan ukuran besar sinyal yang masuk akal untuk keduanya. Ukuran itu dipinjam dari rangkaian listrik. ¦ A knock on a door is brief and then gone, while the hum of a transformer goes on and on. We need a measure of the size of a signal that makes sense for both. That measure is borrowed from electric circuits.
. Kalau $x(t)$ adalah tegangan pada resistor 1 Ω, daya yang diubah menjadi panas pada saat $t$ adalah $\frac{x(t)^2}{1}$ watt. Jumlahkan daya itu sepanjang waktu, dan kita memperoleh energi totalnya dalam joule. Definisi berikut memakai rumus yang sama untuk sinyal apa pun, juga yang bukan tegangan. ¦ If $x(t)$ is the voltage across a 1 Ω resistor, the power turned into heat at time $t$ is $\frac{x(t)^2}{1}$ watts. Add up this power over all time and we get the total energy in joules. The definition below uses the same formula for any signal, even one that is not a voltage.
: Energi sinyal $E$ ¦ Energy of a signal $E$ :: Integral dari $\lvert x(t)\rvert^2$ sepanjang seluruh waktu, atau jumlah dari $\lvert x[n]\rvert^2$ untuk semua $n$. ¦ The integral of $\lvert x(t)\rvert^2$ over all time, or the sum of $\lvert x[n]\rvert^2$ over all $n$.
: Daya sinyal $P$ ¦ Power of a signal $P$ :: Rata-rata $\lvert x\rvert^2$ terhadap waktu, dihitung di selang yang makin lama makin panjang. ¦ The average of $\lvert x\rvert^2$ over time, taken over a longer and longer interval.
= E = \int_{-\infty}^{\infty} |x(t)|^2\,dt \qquad P = \lim_{T\to\infty} \frac{1}{2T}\int_{-T}^{T} |x(t)|^2\,dt
= E = \sum_{n=-\infty}^{\infty} |x[n]|^2 \qquad P = \lim_{N\to\infty} \frac{1}{2N+1}\sum_{n=-N}^{N}|x[n]|^2
. Di rumus daya, $2T$ adalah panjang selang dari $-T$ sampai $T$. Di waktu diskrit ada $2N+1$ sampel dari $-N$ sampai $N$, karena nol ikut dihitung. Tanda mutlak diperlukan karena nanti sinyalnya boleh bernilai kompleks. ¦ In the formula for power, $2T$ is the length of the interval from $-T$ to $T$. In discrete time there are $2N+1$ samples from $-N$ to $N$, because zero counts too. The absolute value is needed because signals will later be allowed complex values.
. Kedua ukuran itu membagi sinyal menjadi beberapa golongan. **Sinyal energi** punya energi yang berhingga dan lebih besar dari nol, seperti ketukan pintu. Dayanya nol, karena energi yang berhingga dibagi waktu yang tak hingga panjangnya. **Sinyal daya** punya daya yang berhingga dan lebih besar dari nol, seperti dengung trafo. Energinya tak hingga. Ada juga sinyal yang bukan keduanya. Contohnya $x(t) = t$, yang dayanya pun tak hingga. ¦ These two measures divide signals into classes. An **energy signal** has a finite energy greater than zero, like the knock on the door. Its power is zero, because a finite energy is divided by an infinitely long time. A **power signal** has a finite power greater than zero, like the hum of the transformer. Its energy is infinite. Some signals are neither. An example is $x(t) = t$, whose power is infinite too.
# Mengubah sumbu waktu ¦ Changing the time axis
. Rekaman bisa diputar lebih lambat, ditunda, atau diputar mundur. Pada ketiga perubahan itu nilai-nilai sinyalnya tetap, hanya waktunya yang berubah. Semuanya tercakup dalam satu bentuk: ¦ A recording can be played more slowly, delayed, or played backwards. In all three changes the values of the signal stay the same and only their times change. One form covers them all:
= y(t) = x(at + b)
. Di sini $x$ sinyal asli, $y$ sinyal baru, dan $a \neq 0$ serta $b$ dua bilangan tetap. Beberapa contoh memperjelas artinya. ¦ Here $x$ is the original signal, $y$ the new one, and $a \neq 0$ and $b$ two fixed numbers. A few examples make the meaning clear.
* $y(t) = x(t - 3)$ adalah $x$ yang **ditunda** 3 satuan waktu. Pada $t = 3$ sinyal baru membaca $x(0)$, jadi yang dulu terjadi di 0 sekarang terjadi di 3. Tanda minus berarti geser ke **kanan**. ¦ $y(t) = x(t - 3)$ is $x$ **delayed** by 3 units of time. At $t = 3$ the new signal reads $x(0)$, so what used to happen at 0 now happens at 3. A minus sign means a shift to the **right**.
* $y(t) = x(2t)$ adalah $x$ yang **dimampatkan** dua kali, seperti rekaman yang diputar dua kali lebih cepat. ¦ $y(t) = x(2t)$ is $x$ **compressed** by a factor of two, like a recording played at double speed.
* $y(t) = x(-t)$ adalah $x$ yang **dibalik**, seperti rekaman yang diputar mundur. ¦ $y(t) = x(-t)$ is $x$ **reversed**, like a recording played backwards.
. Kalau $a$ dan $b$ muncul bersamaan, mudah sekali tersesat. Ada satu cara yang selalu berhasil. Tandai titik-titik penting pada grafik $x$, misalnya sudut dan ujungnya. Misalkan salah satunya ada di waktu $t_0$. Sinyal baru mencapai titik itu ketika argumennya sama dengan $t_0$, yaitu ketika $at + b = t_0$. Selesaikan untuk $t$: ¦ When $a$ and $b$ appear together it is easy to get lost. One method always works. Mark the landmarks on the graph of $x$, such as its corners and ends. Suppose one of them is at time $t_0$. The new signal reaches that point when its argument equals $t_0$, that is, when $at + b = t_0$. Solve for $t$:
= t = \frac{t_0 - b}{a}
. Kita juga bisa mengerjakannya dalam dua langkah, tetapi urutannya harus diperhatikan: ¦ We can also work in two steps, but the order matters:
* **Geser dulu, lalu skala.** Ganti $t$ dengan $t + b$, lalu ganti $t$ dengan $at$. Hasilnya $x(at + b)$. ¦ **Shift first, then scale.** Replace $t$ by $t + b$, then replace $t$ by $at$. The result is $x(at + b)$.
* **Skala dulu, lalu geser.** Ganti $t$ dengan $at$, lalu ganti $t$ dengan $t + \frac ba$. Pergeseran yang diperlukan sekarang $\frac ba$, bukan $b$. Lupa membagi dengan $a$ adalah kesalahan yang paling sering terjadi di bab ini. ¦ **Scale first, then shift.** Replace $t$ by $at$, then replace $t$ by $t + \frac ba$. The shift needed is now $\frac ba$, not $b$. Forgetting to divide by $a$ is the most common mistake of this chapter.
. Di waktu diskrit ada satu perbedaan penting. Sinyal $x[2n]$ hanya membaca sampel $x[0], x[2], x[4], \dots$, dan semua sampel ganjil **hilang**. Perubahan ini tidak bisa dibatalkan. Di waktu kontinu $x(2t)$ masih memuat semua nilai $x$, jadi masih bisa diregangkan kembali. ¦ In discrete time there is an important difference. The signal $x[2n]$ reads only the samples $x[0], x[2], x[4], \dots$, and all odd samples are **lost**. This change cannot be undone. In continuous time $x(2t)$ still contains every value of $x$, so it can be stretched back.
. Pembalikan waktu juga memberi cara berguna untuk membagi sinyal. Sinyal **genap** tidak berubah kalau dibalik, $x(-t) = x(t)$, seperti $\cos t$. Sinyal **ganjil** berubah tanda, $x(-t) = -x(t)$, seperti $\sin t$. Setiap sinyal adalah jumlah satu bagian genap $x_e$ dan satu bagian ganjil $x_o$: ¦ Time reversal also gives a useful way to divide a signal. An **even** signal does not change when reversed, $x(-t) = x(t)$, like $\cos t$. An **odd** signal changes sign, $x(-t) = -x(t)$, like $\sin t$. Every signal is the sum of one even part $x_e$ and one odd part $x_o$:
= x_e(t) = \tfrac12\left(x(t) + x(-t)\right) \qquad x_o(t) = \tfrac12\left(x(t) - x(-t)\right)
. Jumlah keduanya memang $x(t)$, sebab suku $x(-t)$ saling menghapus. Pembagian ini juga satu-satunya. Kalau ada dua pembagian, selisih bagian genapnya sama dengan selisih bagian ganjilnya, dan sinyal yang genap sekaligus ganjil hanyalah nol. ¦ Their sum is indeed $x(t)$, because the terms $x(-t)$ cancel. This division is also the only one. If there were two, the difference of the even parts would equal the difference of the odd parts, and the only signal that is both even and odd is zero.
{= Gambar $y(t) = x(2 - 3t)$, dengan $x(t) = t$ untuk $0 \le t \le 1$ dan nol di luarnya. ¦ Sketch $y(t) = x(2 - 3t)$, where $x(t) = t$ for $0 \le t \le 1$ and zero elsewhere.
. **Yang diketahui.** Grafik $x$ berupa garis miring yang naik dari 0 ke 1, lalu melompat turun ke 0 di $t = 1$. Bentuk $x(at+b)$ di sini punya $a = -3$ dan $b = 2$. ¦ **What is given.** The graph of $x$ is a sloping line that rises from 0 to 1, then jumps down to 0 at $t = 1$. The form $x(at+b)$ has $a = -3$ and $b = 2$ here.
. **Pindahkan titik-titik pentingnya.** Awal garis di $t_0 = 0$ pindah ke $t = \frac{0-2}{-3} = \tfrac23$. Ujungnya di $t_0 = 1$ pindah ke $t = \frac{1-2}{-3} = \tfrac13$. ¦ **Move the landmarks.** The start of the line at $t_0 = 0$ moves to $t = \frac{0-2}{-3} = \tfrac23$. Its end at $t_0 = 1$ moves to $t = \frac{1-2}{-3} = \tfrac13$.
. **Hubungkan.** Jadi $y$ hanya bukan nol di $\tfrac13 \le t \le \tfrac23$. Nilainya 1 di ujung kiri dan turun lurus ke 0 di ujung kanan, dengan rumus $y(t) = 2 - 3t$. Arahnya terbalik karena $a$ negatif, dan lebarnya sepertiga dari yang semula karena $\lvert a\rvert = 3$. ¦ **Connect them.** So $y$ is nonzero only on $\tfrac13 \le t \le \tfrac23$. It is 1 at the left end and falls in a straight line to 0 at the right end, by the formula $y(t) = 2 - 3t$. The direction is reversed because $a$ is negative, and the width is a third of the original because $\lvert a\rvert = 3$.
. **Periksa lewat energi.** Energi $x$ adalah $\int_0^1 t^2\,dt = \tfrac13$. Sinyal yang dimampatkan 3 kali harus punya energi sepertiganya, yaitu $\tfrac19$. Hitung langsung dengan $u = 2 - 3t$: $\int_{1/3}^{2/3}(2-3t)^2\,dt = \tfrac13\int_0^1 u^2\,du = \tfrac19$. ✓ ¦ **Check with energy.** The energy of $x$ is $\int_0^1 t^2\,dt = \tfrac13$. A signal compressed 3 times must have a third of that energy, $\tfrac19$. Directly, with $u = 2 - 3t$: $\int_{1/3}^{2/3}(2-3t)^2\,dt = \tfrac13\int_0^1 u^2\,du = \tfrac19$. ✓
}
# Tangga satuan dan impuls ¦ The unit step and the impulse
. Dua sinyal sederhana muncul terus-menerus. Yang pertama menggambarkan sakelar yang ditutup: sebelum saat itu tidak ada apa-apa, dan setelahnya ada nilai tetap. Yang kedua menggambarkan pukulan palu: sesuatu yang terjadi dalam sekejap. ¦ Two simple signals appear all the time. The first describes a switch being closed: before that moment there is nothing, and afterwards there is a constant value. The second describes the blow of a hammer: something that happens in an instant.
: Tangga satuan $u$ ¦ Unit step $u$ :: Sinyal yang bernilai 0 untuk waktu negatif dan 1 mulai waktu nol. Ditulis $u[n]$ atau $u(t)$. ¦ The signal that is 0 for negative times and 1 from time zero on. Written $u[n]$ or $u(t)$.
: Impuls satuan $\delta[n]$ ¦ Unit impulse $\delta[n]$ :: Sinyal diskrit yang bernilai 1 di $n = 0$ dan 0 di semua $n$ lainnya. ¦ The discrete signal that is 1 at $n = 0$ and 0 at every other $n$.
. Di waktu diskrit keduanya saling menentukan. Selisih tangga dan tangga yang ditunda satu langkah hanya bersisa di $n = 0$. Sebaliknya, jumlah semua impuls sampai saat $n$ bernilai 1 begitu $n$ mencapai nol: ¦ In discrete time each determines the other. The difference between the step and the step delayed by one leaves only the sample at $n = 0$. Conversely, the sum of the impulse up to time $n$ equals 1 as soon as $n$ reaches zero:
= \delta[n] = u[n] - u[n-1] \qquad u[n] = \sum_{k=-\infty}^{n} \delta[k]
. Di waktu kontinu pasangan dari selisih adalah turunan, jadi kita ingin menulis $\delta(t) = \frac{du}{dt}$. Tetapi $u(t)$ mendatar di mana-mana kecuali di 0, dan di 0 ia melompat, sehingga tidak punya turunan di sana. Tidak ada fungsi biasa yang bisa menjadi jawabannya. ¦ In continuous time the partner of a difference is a derivative, so we would like to write $\delta(t) = \frac{du}{dt}$. But $u(t)$ is flat everywhere except at 0, and at 0 it jumps, so it has no derivative there. No ordinary function can be the answer.
. Jalan keluarnya berasal dari pukulan palu. Bayangkan pulsa persegi selebar $\varepsilon$ dan setinggi $\frac1\varepsilon$, sehingga luasnya tepat 1. Buat $\varepsilon$ makin kecil. Pulsanya menjadi makin sempit dan makin tinggi, tetapi luasnya tetap. Kalikan pulsa itu dengan fungsi yang mulus $\varphi(t)$ lalu integralkan. Di selang yang sangat sempit $\varphi$ hampir tetap, jadi hasilnya mendekati $\varphi(0)$. Yang bisa kita pegang adalah hasil integral ini, bukan nilai pulsanya. ¦ The way out comes from the hammer blow. Picture a rectangular pulse of width $\varepsilon$ and height $\frac1\varepsilon$, so its area is exactly 1. Make $\varepsilon$ smaller and smaller. The pulse becomes narrower and taller, but its area stays the same. Multiply the pulse by a smooth function $\varphi(t)$ and integrate. Over a very narrow interval $\varphi$ is almost constant, so the result approaches $\varphi(0)$. What we can hold on to is the result of this integral, not the values of the pulse.
: Impuls satuan $\delta(t)$ ¦ Unit impulse $\delta(t)$ :: Objek yang didefinisikan lewat kerjanya di dalam integral: untuk setiap fungsi $\varphi$ yang kontinu, $\int \delta(t - t_0)\,\varphi(t)\,dt = \varphi(t_0)$. Juga disebut delta Dirac. ¦ An object defined by what it does inside an integral: for every continuous function $\varphi$, $\int \delta(t - t_0)\,\varphi(t)\,dt = \varphi(t_0)$. Also called the Dirac delta.
= \int_{-\infty}^{\infty} \delta(t - t_0)\,\varphi(t)\,dt = \varphi(t_0)
. Dalam kata-kata: $\delta(t - t_0)$ **memilih** nilai $\varphi$ di saat $t_0$. Fungsi $\varphi$ yang dipakai untuk menguji disebut fungsi uji, dan objek yang didefinisikan dengan cara ini disebut **distribusi**. Di grafik impuls digambar sebagai anak panah, dengan luasnya ditulis di sampingnya. ¦ In words: $\delta(t - t_0)$ **picks out** the value of $\varphi$ at time $t_0$. The function $\varphi$ used for testing is called a test function, and an object defined in this way is called a **distribution**. In graphs an impulse is drawn as an arrow, with its area written beside it.
. Dari definisi itu langsung mengikuti $x(t)\,\delta(t - t_0) = x(t_0)\,\delta(t - t_0)$. Kedua ruas memilih $x(t_0)\varphi(t_0)$ di dalam integral, jadi hanya nilai $x$ di tempat impuls itu yang berpengaruh. ¦ From the definition it follows at once that $x(t)\,\delta(t - t_0) = x(t_0)\,\delta(t - t_0)$. Both sides pick out $x(t_0)\varphi(t_0)$ inside an integral, so only the value of $x$ at the place of the impulse matters.
{! Memampatkan impuls mengubah luasnya: $\delta(at) = \dfrac{1}{|a|}\,\delta(t)$ untuk $a \ne 0$. ¦ Compressing an impulse changes its area: $\delta(at) = \dfrac{1}{|a|}\,\delta(t)$ for $a \ne 0$.
. **Asumsi:** fungsi uji $\varphi$ kontinu di 0. Penggantian variabel boleh dilakukan di dalam integral, sebab begitulah $\delta(at)$ didefinisikan. ¦ **Assumptions:** the test function $\varphi$ is continuous at 0. Substitution is allowed inside the integral, because that is how $\delta(at)$ is defined.
. **Langkah 1: kasus $a > 0$.** Ganti variabel $s = at$, sehingga $t = \frac sa$ dan $dt = \frac{ds}a$: ¦ **Step 1: the case $a > 0$.** Substitute $s = at$, so $t = \frac sa$ and $dt = \frac{ds}a$:
= \int_{-\infty}^{\infty} \delta(at)\,\varphi(t)\,dt = \int_{-\infty}^{\infty} \delta(s)\,\varphi(s/a)\,\frac{ds}{a} = \frac{1}{a}\,\varphi(0)
. **Langkah 2: kasus $a < 0$.** Sekarang $s$ bergerak dari $+\infty$ ke $-\infty$. Menukar kembali batasnya memberi tanda minus, jadi faktornya $-\frac1a$, yang sama dengan $\frac1{\lvert a\rvert}$ karena $a$ negatif. ¦ **Step 2: the case $a < 0$.** Now $s$ runs from $+\infty$ to $-\infty$. Swapping the limits back gives a minus sign, so the factor is $-\frac1a$, which equals $\frac1{\lvert a\rvert}$ because $a$ is negative.
. **Langkah 3: bandingkan.** Untuk **setiap** $\varphi$ hasilnya sama dengan $\int \frac{1}{\lvert a\rvert}\delta(t)\varphi(t)\,dt$. Dua distribusi yang bekerja sama pada semua fungsi uji adalah distribusi yang sama. $\blacksquare$ ¦ **Step 3: compare.** For **every** $\varphi$ the result equals $\int \frac{1}{\lvert a\rvert}\delta(t)\varphi(t)\,dt$. Two distributions that act alike on all test functions are the same distribution. $\blacksquare$
. **Artinya.** Pulsa setinggi $\frac1\varepsilon$ yang dimampatkan 2 kali tetap setinggi itu tetapi lebarnya separuh, jadi luasnya juga separuh. ¦ **What it means.** A pulse of height $\frac1\varepsilon$ compressed by 2 keeps its height but has half the width, so its area is halved too.
. **Batas berlakunya:** rumus ini hanya untuk impuls kontinu. Impuls diskrit memenuhi $\delta[an] = \delta[n]$ untuk bilangan bulat $a \neq 0$, tanpa faktor apa pun, karena ia ditentukan oleh tingginya dan bukan oleh luasnya. ¦ **Where it stops:** the formula holds only for the continuous impulse. The discrete impulse satisfies $\delta[an] = \delta[n]$ for integers $a \neq 0$, without any factor, because it is set by its height and not by an area.
}
# Eksponensial kompleks ¦ Complex exponentials
. Getaran adalah jenis sinyal yang paling penting di jalur ini. Bab-bab berikutnya akan menunjukkan bahwa hampir setiap sinyal bisa disusun dari getaran. Kita sebut dulu nama-nama bagiannya. ¦ Oscillations are the most important kind of signal in this track. Later chapters will show that almost every signal can be built from oscillations. First we name the parts of one.
: Sinusoid ¦ Sinusoid :: Sinyal $A\cos(\omega_0 t + \phi)$. Amplitudo $A$ adalah simpangan terbesarnya, dan fase $\phi$ menentukan di bagian mana getaran itu berada pada $t = 0$. ¦ The signal $A\cos(\omega_0 t + \phi)$. The amplitude $A$ is its largest deviation, and the phase $\phi$ sets which part of the oscillation it is in at $t = 0$.
: Frekuensi sudut $\omega_0$ ¦ Angular frequency $\omega_0$ :: Banyaknya radian yang ditempuh fase setiap detik, atau setiap sampel di waktu diskrit. Satu getaran penuh adalah $2\pi$ radian. ¦ The number of radians the phase advances per second, or per sample in discrete time. One full oscillation is $2\pi$ radians.
: Satuan khayal $j$ ¦ Imaginary unit $j$ :: Bilangan dengan $j^2 = -1$. Di matematika ditulis $i$. Di teknik elektro huruf $i$ sudah dipakai untuk arus. ¦ The number with $j^2 = -1$. In mathematics it is written $i$. In electrical engineering the letter $i$ is already used for current.
. Bilangan kompleks $a + jb$ bisa digambar sebagai titik di bidang, dengan $a$ mendatar dan $b$ tegak. **Rumus Euler** mengatakan ¦ A complex number $a + jb$ can be drawn as a point in the plane, with $a$ horizontal and $b$ vertical. **Euler’s formula** says
= e^{j\theta} = \cos\theta + j\sin\theta
. Jadi $e^{j\theta}$ adalah titik di lingkaran berjari-jari 1 dengan sudut $\theta$. Sinyal $e^{j\omega_0 t}$ adalah titik yang **berputar** di lingkaran itu dengan $\omega_0$ radian per detik. Bayangannya di sumbu mendatar adalah $\cos\omega_0 t$. ¦ So $e^{j\theta}$ is a point on the circle of radius 1 at angle $\theta$. The signal $e^{j\omega_0 t}$ is a point that **turns** on that circle at $\omega_0$ radians per second. Its shadow on the horizontal axis is $\cos\omega_0 t$.
. Sekarang kita tulis sinusoid dengan eksponensial. Bagian nyata sebuah bilangan kompleks, ditulis $\mathrm{Re}$, adalah setengah dari jumlah bilangan itu dan cerminannya terhadap sumbu mendatar: ¦ Now we write a sinusoid with exponentials. The real part of a complex number, written $\mathrm{Re}$, is half the sum of the number and its mirror image in the horizontal axis:
= A\cos(\omega_0 t + \phi) = \mathrm{Re}\left\{A e^{j\phi} e^{j\omega_0 t}\right\} = \tfrac{A}{2}e^{j\phi}e^{j\omega_0 t} + \tfrac{A}{2}e^{-j\phi}e^{-j\omega_0 t}
. Sinusoid yang nyata jadi terdiri dari **dua** eksponensial, yang satu berputar ke kiri dan yang lain ke kanan. Bagian khayal keduanya selalu saling menghapus. Frekuensi negatif di suku kedua tidak lebih dari putaran ke arah sebaliknya. ¦ A real sinusoid therefore consists of **two** exponentials, one turning anticlockwise and the other clockwise. Their imaginary parts always cancel. The negative frequency in the second term is nothing more than rotation the other way.
. Eksponensial lebih mudah dipakai daripada sinus dan kosinus, sebab menunda atau menurunkannya hanya mengalikannya dengan sebuah bilangan tetap: $e^{j\omega_0(t - T)} = e^{-j\omega_0T}e^{j\omega_0t}$. ¦ Exponentials are easier to work with than sines and cosines, because delaying or differentiating one only multiplies it by a constant: $e^{j\omega_0(t - T)} = e^{-j\omega_0T}e^{j\omega_0t}$.
# Frekuensi di waktu diskrit ¦ Frequency in discrete time
. Di sini waktu diskrit berperilaku lain daripada waktu kontinu. Tambahkan $2\pi$ pada frekuensinya. Karena $n$ bilangan bulat, $e^{j2\pi n} = 1$, sehingga ¦ Here discrete time behaves differently from continuous time. Add $2\pi$ to the frequency. Because $n$ is a whole number, $e^{j2\pi n} = 1$, so
= e^{j(\omega_0 + 2\pi)n} = e^{j\omega_0 n}\,e^{j2\pi n} = e^{j\omega_0 n}
. Frekuensi $\omega_0$ dan $\omega_0 + 2\pi$ jadi memberi **sinyal yang persis sama**. Sampelnya hanya melihat posisi titik yang berputar pada saat-saat tertentu, dan satu putaran tambahan di antara dua sampel tidak kelihatan. Semua frekuensi diskrit yang berbeda karena itu muat di satu selang selebar $2\pi$, misalnya dari $-\pi$ sampai $\pi$. ¦ So the frequencies $\omega_0$ and $\omega_0 + 2\pi$ give **exactly the same signal**. The samples only see the turning point at certain moments, and one extra turn between two samples goes unnoticed. All different discrete frequencies therefore fit into one interval of width $2\pi$, for example from $-\pi$ to $\pi$.
. Getaran yang paling cepat ada di $\omega = \pi$. Di sana sinyalnya $e^{j\pi n} = (-1)^n$, yang berganti tanda di setiap sampel. Tidak ada yang bisa berganti lebih cepat dari itu. Roda mobil yang tampak berputar mundur di film adalah gejala yang sama: kameranya hanya melihat roda itu 24 kali per detik. ¦ The fastest oscillation is at $\omega = \pi$. There the signal is $e^{j\pi n} = (-1)^n$, which changes sign at every sample. Nothing can alternate faster than that. The car wheels that seem to turn backwards in a film show the same effect: the camera sees the wheel only 24 times per second.
& sinus-diskrit Geser ω dari 0 ke 2π. Sampelnya makin cepat berganti sampai π, lalu melambat lagi, padahal kurva kontinunya terus makin rapat. ¦ Move ω from 0 to 2π. The samples alternate faster until π, then slow down again, even though the continuous curve keeps getting denser.
. Perbedaan kedua menyangkut periode. **Periode** sebuah sinyal adalah waktu $T > 0$ dengan $x(t + T) = x(t)$ untuk semua $t$, dan **periode dasarnya** adalah yang terkecil. Di waktu diskrit periodenya harus bilangan bulat, dan karena itu tidak semua sinusoid diskrit periodik. ¦ The second difference concerns the period. A **period** of a signal is a time $T > 0$ with $x(t + T) = x(t)$ for all $t$, and its **fundamental period** is the smallest one. In discrete time the period must be a whole number, and so not every discrete sinusoid is periodic.
{! $e^{j\omega_0 n}$ periodik jika dan hanya jika $\frac{\omega_0}{2\pi}$ rasional, yaitu pecahan bilangan bulat. Kalau $\frac{\omega_0}{2\pi} = \frac mN$ dalam bentuk paling sederhana, periode dasarnya $N$. ¦ $e^{j\omega_0 n}$ is periodic if and only if $\frac{\omega_0}{2\pi}$ is rational, a fraction of whole numbers. If $\frac{\omega_0}{2\pi} = \frac mN$ in lowest terms, the fundamental period is $N$.
. **Asumsi:** periode sinyal diskrit adalah bilangan bulat positif. ¦ **Assumption:** the period of a discrete signal is a positive whole number.
. **Langkah 1: periodik berarti rasional.** Misalkan periodenya $N$. Maka $e^{j\omega_0(n+N)} = e^{j\omega_0 n}$ untuk semua $n$, sehingga $e^{j\omega_0 N} = 1$. Titik di lingkaran kembali ke 1 hanya setelah sejumlah putaran penuh, jadi $\omega_0 N = 2\pi m$ untuk suatu bilangan bulat $m$. Dengan demikian $\frac{\omega_0}{2\pi} = \frac mN$. ¦ **Step 1: periodic implies rational.** Suppose the period is $N$. Then $e^{j\omega_0(n+N)} = e^{j\omega_0 n}$ for all $n$, so $e^{j\omega_0 N} = 1$. The point on the circle returns to 1 only after a number of full turns, so $\omega_0 N = 2\pi m$ for some whole number $m$. Hence $\frac{\omega_0}{2\pi} = \frac mN$.
. **Langkah 2: rasional berarti periodik.** Kalau $\frac{\omega_0}{2\pi} = \frac mN$, maka $\omega_0 N = 2\pi m$ dan $e^{j\omega_0 N} = 1$. Jadi $N$ adalah sebuah periode. ¦ **Step 2: rational implies periodic.** If $\frac{\omega_0}{2\pi} = \frac mN$, then $\omega_0 N = 2\pi m$ and $e^{j\omega_0 N} = 1$. So $N$ is a period.
. **Langkah 3: $N$ yang terkecil.** Misalkan $M$ juga periode, dan $m$ serta $N$ tidak punya faktor bersama. Menurut langkah 1, $\frac{\omega_0 M}{2\pi} = \frac{mM}N$ harus bulat, artinya $N$ membagi $mM$. Karena $N$ tidak punya faktor bersama dengan $m$, $N$ harus membagi $M$. Jadi $M \ge N$. $\blacksquare$ ¦ **Step 3: $N$ is the smallest.** Let $M$ also be a period, and let $m$ and $N$ have no common factor. By step 1, $\frac{\omega_0 M}{2\pi} = \frac{mM}N$ must be a whole number, meaning that $N$ divides $mM$. As $N$ shares no factor with $m$, it must divide $M$. So $M \ge N$. $\blacksquare$
. **Artinya.** Selama $N$ sampel titiknya berputar tepat $m$ kali. Kalau perbandingannya tidak rasional, titik itu tidak pernah kembali tepat ke tempat semula pada saat sebuah sampel diambil. ¦ **What it means.** During $N$ samples the point makes exactly $m$ turns. If the ratio is not rational, the point never comes back to exactly the same place at the moment of a sample.
. **Batas berlakunya:** di waktu kontinu $e^{j\omega_0 t}$ selalu periodik dengan $T = \frac{2\pi}{\lvert\omega_0\rvert}$, sebab di sana $T$ boleh bilangan real mana pun. Syarat rasional semata-mata akibat waktu yang bulat. ¦ **Where it stops:** in continuous time $e^{j\omega_0 t}$ is always periodic with $T = \frac{2\pi}{\lvert\omega_0\rvert}$, because there $T$ may be any real number. The condition of being rational comes purely from whole-number time.
}
{= Cari periode dasar $x[n] = \cos\!\left(\tfrac{3\pi}{5}n\right) + \sin\!\left(\tfrac{4\pi}{7}n + 1\right)$, dan hitung dayanya. ¦ Find the fundamental period of $x[n] = \cos\!\left(\tfrac{3\pi}{5}n\right) + \sin\!\left(\tfrac{4\pi}{7}n + 1\right)$, and compute its power.
. **Periode setiap suku.** Untuk suku pertama $\frac{3\pi/5}{2\pi} = \frac{3}{10}$, jadi $N_1 = 10$. Untuk suku kedua $\frac{4\pi/7}{2\pi} = \frac{2}{7}$, jadi $N_2 = 7$. Fase 1 tidak berpengaruh pada periode. ¦ **The period of each term.** For the first term $\frac{3\pi/5}{2\pi} = \frac{3}{10}$, so $N_1 = 10$. For the second term $\frac{4\pi/7}{2\pi} = \frac{2}{7}$, so $N_2 = 7$. The phase 1 does not affect the period.
. **Periode jumlahnya.** Jumlahnya berulang ketika kedua suku berulang bersamaan, yaitu di kelipatan bersama yang terkecil: $N = \mathrm{lcm}(10, 7) = 70$. ¦ **The period of the sum.** The sum repeats when both terms repeat together, at the least common multiple: $N = \mathrm{lcm}(10, 7) = 70$.
. **Daya.** Kuadratkan jumlahnya lalu rata-ratakan selama 70 sampel. Rata-rata $\cos^2$ dan $\sin^2$ masing-masing $\tfrac12$. Suku silang $2\cos(\cdot)\sin(\cdot)$ bisa ditulis sebagai jumlah dua sinusoid dengan frekuensi $\tfrac{3\pi}{5} \pm \tfrac{4\pi}{7}$. Keduanya bukan kelipatan $2\pi$, jadi rata-ratanya selama satu periode nol. ¦ **Power.** Square the sum and average over 70 samples. The averages of $\cos^2$ and $\sin^2$ are $\tfrac12$ each. The cross term $2\cos(\cdot)\sin(\cdot)$ can be written as the sum of two sinusoids at the frequencies $\tfrac{3\pi}{5} \pm \tfrac{4\pi}{7}$. Neither is a multiple of $2\pi$, so they average to zero over a period.
. **Hasilnya** $P = \tfrac12 + \tfrac12 = 1$. Daya boleh dijumlahkan hanya karena kedua frekuensinya **berbeda**. Kalau frekuensinya sama, suku silangnya tidak hilang, dan daya totalnya bergantung pada beda fasenya. ¦ **The result** is $P = \tfrac12 + \tfrac12 = 1$. The powers may be added only because the two frequencies **differ**. If they were equal, the cross term would remain, and the total power would depend on the phase difference.
}
# Ringkasan ¦ Summary
| Simbol ¦ Symbol | Arti ¦ Meaning | Hasil penting ¦ Key result |
| $x(t)$, $x[n]$ | Sinyal kontinu dan diskrit ¦ Continuous and discrete signal | $n$ bilangan bulat ¦ $n$ is a whole number |
| $E$, $P$ | Energi dan daya sinyal ¦ Energy and power of a signal | $E$ berhingga berarti $P = 0$ ¦ A finite $E$ means $P = 0$ |
| $x(at + b)$ | Sumbu waktu yang diubah ¦ A changed time axis | $t = \frac{t_0 - b}a$ |
| $u$, $\delta$ | Tangga dan impuls satuan ¦ Unit step and unit impulse | $\int \delta(t - t_0)\varphi(t)\,dt = \varphi(t_0)$ |
| $\delta(at)$ | Impuls yang dimampatkan ¦ A compressed impulse | $\frac1{\lvert a\rvert}\delta(t)$ |
| $e^{j\omega_0 n}$ | Eksponensial kompleks diskrit ¦ Discrete complex exponential | Periodik kalau $\frac{\omega_0}{2\pi}$ rasional ¦ Periodic if $\frac{\omega_0}{2\pi}$ is rational |
# Tantangan ¦ Challenges
{ **Frekuensi yang terus naik.** Apakah $x[n] = \cos\left(\frac{\pi n^2}8\right)$ periodik? Kalau ya, berapa periode dasarnya? ¦ **A frequency that keeps rising.** Is $x[n] = \cos\left(\frac{\pi n^2}8\right)$ periodic? If so, what is its fundamental period?
. **Langkah 1: bandingkan fasenya.** Ini bukan sinusoid, karena fasenya sebanding dengan $n^2$, jadi teorema tadi tidak bisa langsung dipakai. Hitung perubahan fase setelah $N$ sampel: ¦ **Step 1: compare the phases.** This is not a sinusoid, because its phase is proportional to $n^2$, so the theorem above does not apply directly. Compute the change of phase after $N$ samples:
= \frac{\pi (n+N)^2}{8} - \frac{\pi n^2}{8} = \frac{\pi(2nN + N^2)}{8}
. **Langkah 2: cari $N$ yang cukup.** Perubahan itu kelipatan $2\pi$ untuk semua $n$ kalau $\frac{2nN + N^2}{16}$ selalu bulat. Dari $n$ ke $n+1$ nilainya bertambah $\frac N8$, jadi $N$ harus kelipatan 8. Untuk $N = 8$ nilainya $\frac{16n + 64}{16} = n + 4$, memang bulat. Jadi 8 adalah sebuah periode. ¦ **Step 2: find an $N$ that suffices.** The change is a multiple of $2\pi$ for all $n$ if $\frac{2nN + N^2}{16}$ is always a whole number. From $n$ to $n+1$ it grows by $\frac N8$, so $N$ must be a multiple of 8. For $N = 8$ it is $\frac{16n + 64}{16} = n + 4$, a whole number indeed. So 8 is a period.
. **Langkah 3: periksa yang lebih kecil.** Kosinus juga sama kalau fasenya berlawanan tanda, jadi pembagi 8 masih harus diperiksa langsung. Nilai sinyalnya untuk $n = 0$ sampai 7 adalah 1, 0.924, 0, −0.924, 1, −0.924, 0, 0.924. Karena $x[1] \neq x[5]$, periode 4 gagal. Periode 1 dan 2 ikut gagal, sebab keduanya membagi 4. ¦ **Step 3: check the smaller ones.** Cosines also agree when their phases have opposite signs, so the divisors of 8 must still be checked directly. The values of the signal for $n = 0$ to 7 are 1, 0.924, 0, −0.924, 1, −0.924, 0, 0.924. As $x[1] \neq x[5]$, period 4 fails. Periods 1 and 2 fail as well, because both divide 4.
. Periode dasarnya **8**. Sinyal dengan frekuensi yang naik terus seperti ini disebut **chirp**, menurut kicauan burung. Ia muncul lagi di salah satu cara menghitung [DFT](#/signals/lessons/dft). ¦ The fundamental period is **8**. A signal whose frequency keeps rising like this is called a **chirp**, after the song of birds. It returns in one of the ways to compute the [DFT](#/signals/lessons/dft).
}
{ **Dua getaran yang tidak pernah bertemu lagi.** Buktikan bahwa $x(t) = \cos t + \cos\sqrt2\,t$ tidak periodik, padahal setiap sukunya periodik. ¦ **Two oscillations that never meet again.** Prove that $x(t) = \cos t + \cos\sqrt2\,t$ is not periodic, although each of its terms is.
. **Langkah 1: lihat nilai terbesarnya.** Kosinus tidak pernah lebih dari 1, jadi $x(t) \le 2$. Nilai 2 hanya tercapai kalau **kedua** kosinus bernilai 1 pada saat yang sama. Di $t = 0$ ini memang terjadi. ¦ **Step 1: look at the largest value.** A cosine never exceeds 1, so $x(t) \le 2$. The value 2 is reached only if **both** cosines equal 1 at the same time. At $t = 0$ this does happen.
. **Langkah 2: andaikan ada periode $T > 0$.** Maka $x(T) = x(0) = 2$, jadi kedua kosinus bernilai 1 di $T$. Artinya $T = 2\pi k$ dan $\sqrt2\,T = 2\pi l$, dengan $k$ dan $l$ bilangan bulat positif. ¦ **Step 2: suppose there is a period $T > 0$.** Then $x(T) = x(0) = 2$, so both cosines equal 1 at $T$. That means $T = 2\pi k$ and $\sqrt2\,T = 2\pi l$, with positive whole numbers $k$ and $l$.
. **Langkah 3: temukan kontradiksinya.** Bagi persamaan kedua dengan yang pertama: $\sqrt2 = \frac lk$. Ini mustahil, karena $\sqrt2$ bukan pecahan bilangan bulat. $\blacksquare$ ¦ **Step 3: find the contradiction.** Divide the second equation by the first: $\sqrt2 = \frac lk$. This is impossible, because $\sqrt2$ is not a fraction of whole numbers. $\blacksquare$
. Sinyal seperti ini disebut **hampir periodik**. Ia mendekati nilai 2 sedekat apa pun yang kita minta, dan itu terjadi tak hingga kali, tetapi tidak pernah tepat sampai lagi. ¦ Such a signal is called **almost periodic**. It comes as close to the value 2 as we ask, infinitely often, but never reaches it exactly again.
}
{ **Impuls dari sebuah fungsi.** Hitung $\displaystyle\int_{-\infty}^{\infty} \delta(t^2 - 4)\,e^{-t}\,dt$. ¦ **The impulse of a function.** Evaluate $\displaystyle\int_{-\infty}^{\infty} \delta(t^2 - 4)\,e^{-t}\,dt$.
. **Langkah 1: cari di mana impulsnya bekerja.** Impuls hanya berpengaruh ketika argumennya nol. Untuk $g(t) = t^2 - 4$ ini terjadi di $t = 2$ dan $t = -2$. ¦ **Step 1: find where the impulse acts.** An impulse matters only where its argument is zero. For $g(t) = t^2 - 4$ this happens at $t = 2$ and $t = -2$.
. **Langkah 2: luruskan $g$ di dekat setiap akar.** Di dekat akar $t_i$ berlaku $g(t) \approx g'(t_i)(t - t_i)$. Ini bentuk $\delta(a(t - t_i))$ dengan $a = g'(t_i)$, jadi sifat skala bisa dipakai. Di sini $g'(t) = 2t$, sehingga $\lvert g'(\pm2)\rvert = 4$: ¦ **Step 2: straighten $g$ near each root.** Near a root $t_i$ we have $g(t) \approx g'(t_i)(t - t_i)$. This is the form $\delta(a(t - t_i))$ with $a = g'(t_i)$, so the scaling property applies. Here $g'(t) = 2t$, so $\lvert g'(\pm2)\rvert = 4$:
= \delta(g(t)) = \sum_i \frac{\delta(t - t_i)}{|g'(t_i)|} = \frac{\delta(t-2) + \delta(t+2)}{4}
. **Langkah 3: integralkan.** Setiap impuls memilih nilai $e^{-t}$ di tempatnya: $\frac{e^{-2} + e^{2}}{4} \approx 1.881$. ¦ **Step 3: integrate.** Each impulse picks out the value of $e^{-t}$ at its place: $\frac{e^{-2} + e^{2}}{4} \approx 1.881$.
. Rumus ini gagal kalau $g'(t_i) = 0$. Karena itu $\delta(t^2)$ tidak punya arti. ¦ The formula fails when $g'(t_i) = 0$. That is why $\delta(t^2)$ has no meaning.
}
? Diketahui $y(t) = x(3t - 6)$, dan sinyal $x$ mulai di $t = 0$. Kapan sinyal $y$ mulai? ¦ Given $y(t) = x(3t - 6)$, where the signal $x$ starts at $t = 0$. When does the signal $y$ start?
+ $t = 2$
- $t = 6$
- $t = 18$
- $t = -2$
^ Sinyal $y$ mulai ketika argumennya nol: $3t - 6 = 0$ memberi $t = 2$. Pergeserannya $\frac ba$, bukan $b$. ¦ The signal $y$ starts when its argument is zero: $3t - 6 = 0$ gives $t = 2$. The shift is $\frac ba$, not $b$.
? Mana dari sinyal berikut yang tidak periodik? ¦ Which of the following signals is not periodic?
+ $\cos[3n]$
- $\cos[3\pi n]$
- $\cos(3t)$
- $\cos[3\pi n/7]$
^ $\frac3{2\pi}$ tidak rasional karena $\pi$ tidak rasional, jadi tidak ada bilangan bulat $N$ yang menjadi periode. Di waktu kontinu $\cos(3t)$ tetap periodik. ¦ $\frac3{2\pi}$ is not rational because $\pi$ is not, so no whole number $N$ is a period. In continuous time $\cos(3t)$ is still periodic.
? Berapa periode dasar sinyal $\cos[8\pi n/14]$? ¦ What is the fundamental period of the signal $\cos[8\pi n/14]$?
+ 7
- 14
- $7/2$
- 28
^ $\frac{8\pi/14}{2\pi} = \frac{4}{14} = \frac27$. Sederhanakan dulu pecahannya, lalu ambil penyebutnya. ¦ $\frac{8\pi/14}{2\pi} = \frac{4}{14} = \frac27$. First reduce the fraction, then take its denominator.
? Sinyal diskrit mana yang persis sama dengan $\cos[0.3\pi n]$? ¦ Which discrete signal is exactly the same as $\cos[0.3\pi n]$?
+ $\cos[1.7\pi n]$
- $\cos[1.3\pi n]$
- $\cos[0.7\pi n]$
- $\cos[3.3\pi n]$
^ $1.7\pi = 2\pi - 0.3\pi$, dan kosinus tidak berubah kalau frekuensinya berganti tanda atau ditambah $2\pi$. Frekuensi $3.3\pi$ setara dengan $1.3\pi$, bukan $0.3\pi$. ¦ $1.7\pi = 2\pi - 0.3\pi$, and a cosine does not change when its frequency changes sign or gains $2\pi$. The frequency $3.3\pi$ is equivalent to $1.3\pi$, not $0.3\pi$.
? Berapa nilai $\int_{-\infty}^{\infty} t^2\,\delta(2t - 6)\,dt$? ¦ What is the value of $\int_{-\infty}^{\infty} t^2\,\delta(2t - 6)\,dt$?
+ 4.5
- 9
- 36
- 18
^ Tulis $\delta(2(t-3)) = \tfrac12\delta(t-3)$. Impuls itu memilih $t^2$ di $t = 3$, jadi hasilnya $\tfrac12 \cdot 9 = 4.5$. ¦ Write $\delta(2(t-3)) = \tfrac12\delta(t-3)$. The impulse picks out $t^2$ at $t = 3$, so the result is $\tfrac12 \cdot 9 = 4.5$.
? Termasuk golongan apa sinyal $x(t) = e^{-2t}u(t)$? ¦ To which class does the signal $x(t) = e^{-2t}u(t)$ belong?
+ Sinyal energi dengan $E = \tfrac14$ ¦ An energy signal with $E = \tfrac14$
- Sinyal energi dengan $E = \tfrac12$ ¦ An energy signal with $E = \tfrac12$
- Sinyal daya dengan $P = \tfrac14$ ¦ A power signal with $P = \tfrac14$
- Bukan sinyal energi dan bukan sinyal daya ¦ Neither an energy signal nor a power signal
^ $E = \int_0^\infty e^{-4t}\,dt = \tfrac14$. Pangkatnya menjadi $-4t$ karena sinyalnya dikuadratkan. ¦ $E = \int_0^\infty e^{-4t}\,dt = \tfrac14$. The exponent becomes $-4t$ because the signal is squared.
`),

lesson('sifat-sistem', 'waktu', 'Sifat-sifat sistem ¦ Properties of systems', 'Bab ini menjelaskan enam sifat yang bisa dimiliki sebuah sistem, seperti linear dan kausal, serta cara membuktikan atau membantahnya. ¦ This chapter explains six properties a system can have, such as being linear or causal, and how to prove or refute them.', String.raw`
. Penguat suara, filter foto di ponsel, dan pegas mobil melakukan hal yang serupa: menerima sesuatu yang berubah menurut waktu dan mengeluarkan sesuatu yang lain. Isinya sangat berbeda, tetapi untuk banyak pertanyaan isi itu tidak penting. Yang penting hanya **bagaimana** keluarannya bergantung pada masukannya. ¦ An audio amplifier, a photo filter on a phone and the springs of a car do something similar: they take in something that varies with time and give out something else. What is inside them is very different, but for many questions that does not matter. What matters is only **how** the output depends on the input.
. Bab ini memberi nama untuk beberapa jenis kebergantungan itu. Nama-nama itu bukan sekadar penggolongan. Setiap sifat memberi izin untuk memakai alat hitung tertentu, dan alat-alat di sisa jalur ini gagal kalau sifatnya tidak terpenuhi. Kita memakai [sinyal dasar dan impuls](#/signals/lessons/sinyal-dasar) dari bab sebelumnya. ¦ This chapter gives names to several kinds of dependence. The names are more than a classification. Each property gives permission to use certain tools of calculation, and the tools in the rest of this track fail when the property does not hold. We use the [basic signals and the impulse](#/signals/lessons/sinyal-dasar) of the previous chapter.
# Apa itu sistem? ¦ What is a system?
: Sistem ¦ System :: Aturan yang mengubah satu sinyal, yaitu **masukan** $x$, menjadi sinyal lain, yaitu **keluaran** $y$. Ditulis $x \to y$. ¦ A rule that turns one signal, the **input** $x$, into another, the **output** $y$. Written $x \to y$.
. Aturan itu bekerja pada **seluruh sinyal**, bukan nilai demi nilai. Keluaran pada satu saat, misalnya $y(3)$, boleh bergantung pada semua nilai $x$, dari masa lalu sampai masa depan. Integral $y(t) = \int_{-\infty}^t x(\tau)\,d\tau$ adalah contohnya: untuk mengetahui $y(3)$ kita memerlukan seluruh riwayat $x$ sampai $t = 3$. Huruf $\tau$ di sini hanya variabel integrasi. ¦ The rule works on **whole signals**, not value by value. The output at one moment, such as $y(3)$, may depend on all values of $x$, from the past to the future. The integral $y(t) = \int_{-\infty}^t x(\tau)\,d\tau$ is an example: to know $y(3)$ we need the entire history of $x$ up to $t = 3$. The letter $\tau$ here is only the variable of integration.
# Enam sifat ¦ Six properties
. Kita definisikan dulu keenam sifatnya satu per satu. Di setiap definisi $x_1 \to y_1$ dan $x_2 \to y_2$ adalah dua masukan sembarang dengan keluarannya. ¦ First we define the six properties one by one. In each definition $x_1 \to y_1$ and $x_2 \to y_2$ are two arbitrary inputs with their outputs.
: Linear ¦ Linear :: Untuk semua bilangan $a$ dan $b$, masukan $ax_1 + bx_2$ memberi keluaran $ay_1 + by_2$. Menjumlahkan dan mengalikan boleh dilakukan sebelum atau sesudah sistem. ¦ For all numbers $a$ and $b$, the input $ax_1 + bx_2$ gives the output $ay_1 + by_2$. Adding and scaling may be done before or after the system.
: Tak berubah waktu ¦ Time-invariant :: Masukan yang ditunda $T$ memberi keluaran yang sama, ditunda $T$ juga, untuk semua $T$. Sistemnya bekerja sama hari ini dan besok. ¦ An input delayed by $T$ gives the same output, also delayed by $T$, for every $T$. The system works the same today and tomorrow.
: Tanpa memori ¦ Memoryless :: Keluaran pada saat $t$ hanya bergantung pada masukan di saat yang sama. ¦ The output at time $t$ depends only on the input at that same time.
: Kausal ¦ Causal :: Keluaran pada saat $t_0$ hanya bergantung pada masukan di saat $t \le t_0$, bukan pada masa depan. ¦ The output at time $t_0$ depends only on the input at times $t \le t_0$, not on the future.
: Stabil BIBO ¦ BIBO stable :: Setiap masukan yang terbatas memberi keluaran yang terbatas. BIBO singkatan dari bounded input, bounded output. Terbatas berarti ada satu bilangan yang tidak pernah dilampaui nilai mutlaknya. ¦ Every bounded input gives a bounded output. BIBO stands for bounded input, bounded output. Bounded means that there is one number the absolute value never exceeds.
: Punya invers ¦ Invertible :: Dua masukan yang berbeda selalu memberi keluaran yang berbeda, sehingga masukannya bisa ditemukan kembali dari keluarannya. ¦ Two different inputs always give different outputs, so the input can be recovered from the output.
. Tabel ini memberi satu sistem yang **gagal** untuk setiap sifat, dengan alasannya. ¦ This table gives one system that **fails** each property, with the reason.
| Sifat ¦ Property | Contoh yang gagal ¦ A failing example | Alasannya ¦ The reason |
| Linear ¦ Linear | $y = x^2$ | Masukan dua kali lebih besar memberi keluaran empat kali lebih besar ¦ Doubling the input makes the output four times larger |
| Tak berubah waktu ¦ Time-invariant | $y(t) = t\,x(t)$ | Penguatannya bertambah seiring waktu ¦ Its gain grows with time |
| Tanpa memori ¦ Memoryless | $y[n] = x[n-1]$ | Ia mengingat sampel sebelumnya ¦ It remembers the previous sample |
| Kausal ¦ Causal | $y[n] = x[n+1]$ | Ia memakai sampel yang belum datang ¦ It uses a sample that has not arrived yet |
| Stabil ¦ Stable | $y(t) = \int_{-\infty}^t x\,d\tau$ | Tangga $u(t)$ memberi keluaran $t$ yang terus naik ¦ The step $u(t)$ gives the output $t$, which keeps rising |
| Punya invers ¦ Invertible | $y = x^2$ | Masukan 2 dan −2 memberi keluaran yang sama ¦ The inputs 2 and −2 give the same output |
. Sistem fisik yang bekerja saat ini juga pasti kausal, sebab tidak ada alat yang mengetahui masa depan. Untuk rekaman yang sudah tersimpan sistem yang tidak kausal tetap berguna: filter foto boleh melihat piksel di sebelah kanan. ¦ A physical system working in real time is always causal, because no device knows the future. For data already stored, a non-causal system is still useful: a photo filter may look at the pixels to the right.
. **Cara membuktikan dan membantah.** Untuk **membuktikan** sebuah sifat kita harus menunjukkannya untuk masukan sembarang, dengan huruf dan bukan dengan angka. Untuk **membantahnya** satu contoh saja sudah cukup. Kalau ragu, cobalah masukan yang paling sederhana dulu: nol, konstanta, impuls, atau tangga. ¦ **How to prove and to refute.** To **prove** a property we must show it for an arbitrary input, with letters and not with numbers. To **refute** it a single example is enough. When in doubt, first try the simplest inputs: zero, a constant, an impulse, or a step.
! Ada uji yang sangat cepat untuk linearitas. Dengan $a = b = 0$ definisinya mengatakan bahwa masukan nol harus memberi keluaran nol. Sistem $y = 2x + 3$ punya grafik berupa garis lurus, tetapi masukan nol memberinya 3, jadi ia tidak linear. Sistem seperti itu disebut **afin**. ¦ There is a very quick test for linearity. With $a = b = 0$ the definition says that zero input must give zero output. The system $y = 2x + 3$ has a straight line as its graph, but zero input gives it 3, so it is not linear. Such a system is called **affine**.
# Menguji sifat tak berubah waktu ¦ Testing time invariance
. Sifat ini paling sering salah diperiksa, jadi kita susun langkah-langkahnya dengan hati-hati. Bandingkan dua jalur untuk sinyal $x$ dan pergeseran $T$ yang sembarang. ¦ This property is the one most often checked wrongly, so we set out the steps carefully. Compare two paths for an arbitrary signal $x$ and shift $T$.
* **Jalur A:** geser masukannya dulu, lalu lewatkan ke sistem. ¦ **Path A:** shift the input first, then pass it through the system.
* **Jalur B:** lewatkan ke sistem dulu, lalu geser keluarannya. ¦ **Path B:** pass it through the system first, then shift the output.
. Kalau kedua hasilnya sama untuk semua $x$ dan semua $T$, sistemnya tak berubah waktu. ¦ If the two results agree for every $x$ and every $T$, the system is time-invariant.
. Ambil $y(t) = x(2t)$ sebagai contoh. Di jalur A masukan yang digeser adalah sinyal baru $x_T(t) = x(t - T)$. Sistem mengganti $t$ dengan $2t$ **pada sinyal baru itu**: hasilnya $x_T(2t) = x(2t - T)$. Di jalur B keluaran $x(2t)$ digeser, jadi setiap $t$ diganti $t - T$: hasilnya $x(2(t - T)) = x(2t - 2T)$. Kedua hasil berbeda, jadi sistem ini **berubah waktu**. ¦ Take $y(t) = x(2t)$ as an example. In path A the shifted input is a new signal $x_T(t) = x(t - T)$. The system replaces $t$ by $2t$ **in that new signal**: the result is $x_T(2t) = x(2t - T)$. In path B the output $x(2t)$ is shifted, so every $t$ is replaced by $t - T$: the result is $x(2(t - T)) = x(2t - 2T)$. The two differ, so this system is **time-varying**.
. Kesalahan yang biasa terjadi adalah menulis $x(2(t - T))$ di jalur A juga. Memberi nama sendiri pada sinyal yang digeser, seperti $x_T$, mencegah hal itu. ¦ The usual mistake is to write $x(2(t - T))$ in path A too. Giving the shifted signal a name of its own, like $x_T$, prevents this.
& uji-geser Sistem $y(t) = x(2t)$. Geser masukannya dan lihat kedua jalur berpisah: jalur A bergeser $T/2$, jalur B bergeser $T$. ¦ The system $y(t) = x(2t)$. Shift the input and watch the two paths part: path A moves by $T/2$, path B by $T$.
{= Tentukan keenam sifat untuk sistem $y(t) = t\,x(t)$, dan buktikan setiap jawaban. ¦ Determine all six properties for the system $y(t) = t\,x(t)$, and prove each answer.
. Sistem ini mengalikan masukannya dengan waktu, seperti penguat yang tombolnya diputar terus-menerus. ¦ This system multiplies its input by the time, like an amplifier whose knob is being turned steadily.
* **Linear: ya.** Untuk semua $x_1$, $x_2$, $a$, $b$ berlaku $t\,(a x_1 + b x_2) = a\,(t x_1) + b\,(t x_2)$, dan ini $ay_1 + by_2$. ¦ **Linear: yes.** For all $x_1$, $x_2$, $a$, $b$ we have $t\,(a x_1 + b x_2) = a\,(t x_1) + b\,(t x_2)$, and this is $ay_1 + by_2$.
* **Tak berubah waktu: tidak.** Jalur A memberi $t\,x(t - T)$ dan jalur B memberi $(t - T)\,x(t - T)$. Selisihnya $T\,x(t-T)$, yang tidak nol. ¦ **Time-invariant: no.** Path A gives $t\,x(t - T)$ and path B gives $(t - T)\,x(t - T)$. The difference is $T\,x(t-T)$, which is not zero.
* **Tanpa memori: ya, dan karena itu juga kausal.** Untuk $y(t)$ hanya $x(t)$ di saat yang sama yang diperlukan. ¦ **Memoryless: yes, and therefore causal too.** For $y(t)$ only $x(t)$ at the same moment is needed.
* **Stabil: tidak.** Masukan $x(t) = 1$ terbatas, tetapi keluarannya $t$ tumbuh tanpa batas. ¦ **Stable: no.** The input $x(t) = 1$ is bounded, but its output $t$ grows without limit.
* **Punya invers: tidak, tetapi hampir.** Dari $y$ kita peroleh $x(t) = \frac{y(t)}t$ di mana-mana, kecuali di $t = 0$. Di sana keluarannya selalu nol, jadi nilai $x(0)$ hilang. ¦ **Invertible: no, but almost.** From $y$ we get $x(t) = \frac{y(t)}t$ everywhere except at $t = 0$. There the output is always zero, so the value $x(0)$ is lost.
}
# Dua akibat yang sering dipakai ¦ Two consequences used often
. Memeriksa kausalitas dari definisinya merepotkan, karena kita harus membandingkan pasangan masukan. Untuk sistem linear ada uji yang jauh lebih mudah. Cukup lihat apakah sistem itu tetap diam selama belum ada masukan. ¦ Checking causality from its definition is laborious, because we must compare pairs of inputs. For linear systems there is a much easier test. We only need to see whether the system stays at rest as long as there is no input.
: Diam awal ¦ Initial rest :: Sifat bahwa keluarannya nol sampai saat $t_0$ setiap kali masukannya nol sampai saat $t_0$. ¦ The property that the output is zero up to time $t_0$ whenever the input is zero up to time $t_0$.
{! Sistem **linear** kausal jika dan hanya jika memenuhi diam awal: kalau $x(t) = 0$ untuk $t \le t_0$, maka $y(t) = 0$ untuk $t \le t_0$. ¦ A **linear** system is causal if and only if it satisfies initial rest: if $x(t) = 0$ for $t \le t_0$, then $y(t) = 0$ for $t \le t_0$.
. **Asumsi:** hanya linearitas. Sifat tak berubah waktu tidak dipakai. ¦ **Assumption:** linearity only. Time invariance is not used.
. **Langkah 1: dari kausal ke diam awal.** Misalkan sistemnya kausal dan $x = 0$ sampai $t_0$. Bandingkan $x$ dengan sinyal nol. Sampai $t_0$ keduanya sama, jadi menurut kausalitas keluarannya juga sama sampai $t_0$. Karena sistemnya linear, keluaran untuk sinyal nol adalah nol. Jadi $y(t) = 0$ untuk $t \le t_0$. ¦ **Step 1: from causal to initial rest.** Let the system be causal and $x = 0$ up to $t_0$. Compare $x$ with the zero signal. Up to $t_0$ they are equal, so by causality their outputs are equal up to $t_0$ too. As the system is linear, the output for the zero signal is zero. So $y(t) = 0$ for $t \le t_0$.
. **Langkah 2: dari diam awal ke kausal.** Misalkan diam awal berlaku, dan ambil dua masukan $x_1$ dan $x_2$ yang sama untuk $t \le t_0$. Selisihnya $d = x_1 - x_2$ nol sampai $t_0$, jadi keluaran untuk $d$ nol sampai $t_0$. Karena sistemnya linear, keluaran itu sama dengan $y_1 - y_2$. Jadi $y_1 = y_2$ sampai $t_0$. ¦ **Step 2: from initial rest to causal.** Suppose initial rest holds, and take two inputs $x_1$ and $x_2$ that are equal for $t \le t_0$. Their difference $d = x_1 - x_2$ is zero up to $t_0$, so the output for $d$ is zero up to $t_0$. As the system is linear, that output equals $y_1 - y_2$. So $y_1 = y_2$ up to $t_0$.
. Dua masukan yang baru berbeda setelah $t_0$ ternyata memberi keluaran yang sama sampai $t_0$. Masa depan tidak berpengaruh, dan itulah definisi kausal. $\blacksquare$ ¦ Two inputs that differ only after $t_0$ thus give the same output up to $t_0$. The future has no influence, and that is the definition of causal. $\blacksquare$
. **Artinya.** Sistem linear kausal kalau tidak pernah menjawab sebelum ditanya. ¦ **What it means.** A linear system is causal if it never answers before it is asked.
. **Batas berlakunya:** tanpa linearitas kedua sifat itu terpisah. Sistem $y(t) = x(t) + 1$ kausal, tetapi keluarannya 1 padahal masukannya nol. Sebaliknya $y(t) = x(t)\,x(t+1)$ memenuhi diam awal, sebab keluarannya nol selama $x(t) = 0$, tetapi jelas memakai masa depan. ¦ **Where it stops:** without linearity the two properties come apart. The system $y(t) = x(t) + 1$ is causal, but its output is 1 while its input is zero. Conversely $y(t) = x(t)\,x(t+1)$ satisfies initial rest, because its output is zero as long as $x(t) = 0$, yet it clearly uses the future.
}
. Akibat kedua menyangkut masukan yang berulang, seperti nada yang tetap. ¦ The second consequence concerns inputs that repeat, like a steady tone.
{! Kalau sistem tak berubah waktu diberi masukan dengan periode $T$, keluarannya juga punya periode $T$. ¦ If a time-invariant system is given an input of period $T$, its output has period $T$ too.
. **Asumsi:** sistemnya tak berubah waktu dan keluarannya ada. Linearitas tidak diperlukan. ¦ **Assumptions:** the system is time-invariant and its output exists. Linearity is not needed.
. **Langkah 1.** Masukan dengan periode $T$ memenuhi $x(t + T) = x(t)$. Artinya masukan yang digeser $T$ **adalah masukan yang sama**, jadi keluarannya juga sama, yaitu $y(t)$. ¦ **Step 1.** An input of period $T$ satisfies $x(t + T) = x(t)$. So the input shifted by $T$ **is the same input**, and its output is the same too, namely $y(t)$.
. **Langkah 2.** Karena sistemnya tak berubah waktu, masukan yang digeser $T$ memberi keluaran yang digeser $T$, yaitu $y(t + T)$. ¦ **Step 2.** As the system is time-invariant, the input shifted by $T$ gives the output shifted by $T$, namely $y(t + T)$.
. **Langkah 3.** Satu masukan hanya punya satu keluaran, jadi $y(t + T) = y(t)$. $\blacksquare$ ¦ **Step 3.** One input has only one output, so $y(t + T) = y(t)$. $\blacksquare$
. **Artinya.** Frekuensi baru yang bukan kelipatan $\frac{2\pi}T$ tidak mungkin muncul. Penguat yang menyimpang dari garis lurus karena itu hanya menambahkan kelipatan nada aslinya, yang disebut **harmonik**. ¦ **What it means.** A new frequency that is not a multiple of $\frac{2\pi}T$ cannot appear. An amplifier that departs from a straight line therefore adds only multiples of the original tone, called **harmonics**.
. **Batas berlakunya:** $T$ adalah sebuah periode keluaran, tetapi belum tentu yang terkecil. Sistem $y = x^2$ mengubah $\cos t$ menjadi $\tfrac12 + \tfrac12\cos 2t$, dengan periode separuhnya. ¦ **Where it stops:** $T$ is a period of the output, but not necessarily the smallest. The system $y = x^2$ turns $\cos t$ into $\tfrac12 + \tfrac12\cos 2t$, whose period is half as long.
}
{= Sebuah sistem diukur dua kali. Masukan $x_1 = \delta[n]$ memberi $y_1 = \delta[n] + \delta[n-1]$, dan masukan $x_2 = \delta[n-1]$ memberi $y_2 = 2\,\delta[n-1]$. Apa yang bisa disimpulkan? Dan kalau sistemnya linear, berapa keluaran untuk $x = 3\delta[n] - \delta[n-1]$? ¦ A system is measured twice. The input $x_1 = \delta[n]$ gives $y_1 = \delta[n] + \delta[n-1]$, and the input $x_2 = \delta[n-1]$ gives $y_2 = 2\,\delta[n-1]$. What can be concluded? And if the system is linear, what is the output for $x = 3\delta[n] - \delta[n-1]$?
. **Sifat tak berubah waktu.** Masukan $x_2$ adalah $x_1$ yang ditunda satu sampel. Kalau sistemnya tak berubah waktu, $y_2$ harus sama dengan $y_1$ yang ditunda satu sampel, yaitu $\delta[n-1] + \delta[n-2]$. Yang terukur lain, jadi sistemnya **pasti berubah waktu**. ¦ **Time invariance.** The input $x_2$ is $x_1$ delayed by one sample. If the system were time-invariant, $y_2$ would be $y_1$ delayed by one sample, $\delta[n-1] + \delta[n-2]$. The measurement is different, so the system is **certainly time-varying**.
. **Linearitas.** Kedua pengukuran ini tidak membantah linearitas dan juga tidak membuktikannya. Data yang jumlahnya berhingga tidak pernah bisa membuktikan linearitas, sebab definisinya berbicara tentang semua masukan. ¦ **Linearity.** The two measurements neither refute linearity nor prove it. A finite amount of data can never prove linearity, because the definition speaks of all inputs.
. **Kalau linearitas diandaikan,** masukan barunya $3x_1 - x_2$, jadi keluarannya $3y_1 - y_2$: ¦ **If linearity is assumed,** the new input is $3x_1 - x_2$, so the output is $3y_1 - y_2$:
= y[n] = 3\delta[n] + 3\delta[n-1] - 2\delta[n-1] = 3\delta[n] + \delta[n-1]
}
# Menyambung sistem ¦ Connecting systems
. Sistem yang besar biasanya disusun dari yang kecil. Kalau keluaran sistem pertama menjadi masukan sistem kedua, susunannya disebut **kaskade**. ¦ Large systems are usually built from small ones. If the output of the first system becomes the input of the second, the arrangement is called a **cascade**.
. Kaskade dua sistem linear juga linear. Masukan $ax_1 + bx_2$ keluar dari sistem pertama sebagai $ay_1 + by_2$, dan sistem kedua mengolah gabungan itu dengan cara yang sama. Dengan alasan serupa, kaskade dua sistem tak berubah waktu juga tak berubah waktu, sebab penundaannya diteruskan tanpa perubahan. ¦ A cascade of two linear systems is linear too. The input $ax_1 + bx_2$ leaves the first system as $ay_1 + by_2$, and the second system treats that combination in the same way. By a similar argument a cascade of two time-invariant systems is time-invariant, because the delay is passed on unchanged.
. Kebalikannya **tidak** berlaku. Dua sistem yang berubah waktu bisa bersama-sama membentuk kaskade yang tak berubah waktu, seperti ditunjukkan tantangan kedua. ¦ The converse is **not** true. Two time-varying systems can together form a time-invariant cascade, as the second challenge shows.
# Ringkasan ¦ Summary
| Sifat ¦ Property | Pertanyaan yang harus dijawab ¦ The question to answer |
| Linear ¦ Linear | Apakah $ax_1 + bx_2 \to ay_1 + by_2$, dan nol memberi nol? ¦ Does $ax_1 + bx_2 \to ay_1 + by_2$, and does zero give zero? |
| Tak berubah waktu ¦ Time-invariant | Apakah jalur A dan jalur B sama untuk semua $T$? ¦ Do paths A and B agree for every $T$? |
| Tanpa memori ¦ Memoryless | Apakah hanya $x(t)$ di saat yang sama yang dipakai? ¦ Is only $x(t)$ at the same moment used? |
| Kausal ¦ Causal | Apakah masa depan tidak dipakai? Untuk sistem linear: apakah diam awal berlaku? ¦ Is the future unused? For linear systems: does initial rest hold? |
| Stabil BIBO ¦ BIBO stable | Apakah setiap masukan terbatas memberi keluaran terbatas? ¦ Does every bounded input give a bounded output? |
| Punya invers ¦ Invertible | Bisakah $x$ ditemukan kembali dari $y$? ¦ Can $x$ be recovered from $y$? |
# Tantangan ¦ Challenges
{ **Filter median.** Filter $y[n] = \mathrm{med}\{x[n-1], x[n], x[n+1]\}$ mengambil nilai yang di tengah kalau ketiga sampel itu diurutkan. Filter ini dipakai untuk membuang bintik derau di foto. Apakah ia linear, tak berubah waktu, stabil, dan punya invers? ¦ **The median filter.** The filter $y[n] = \mathrm{med}\{x[n-1], x[n], x[n+1]\}$ takes the middle value when the three samples are sorted. It is used to remove specks of noise from photos. Is it linear, time-invariant, stable, and invertible?
. **Tak berubah waktu: ya.** Aturannya sama untuk setiap $n$, jadi masukan yang ditunda memberi keluaran yang ditunda. **Stabil: ya.** Median selalu salah satu dari masukannya, jadi tidak pernah lebih besar dari nilai mutlak masukan yang terbesar. ¦ **Time-invariant: yes.** The rule is the same for every $n$, so a delayed input gives a delayed output. **Stable: yes.** A median is always one of its inputs, so it never exceeds the largest absolute value of the input.
. **Linear: tidak.** Mengalikan masukan dengan $c$ memang mengalikan median dengan $c$, juga untuk $c$ negatif, sebab yang di tengah tetap di tengah. Tetapi penjumlahannya gagal. Ambil $x_1 = \delta[n]$ dan $x_2 = \delta[n-1]$. Masing-masing memberi keluaran nol di mana-mana, karena satu nilai 1 di antara dua nol tidak pernah berada di tengah. Jumlah keduanya punya dua nilai 1 yang berdampingan, dan $y[0] = \mathrm{med}\{0,1,1\} = 1$. ¦ **Linear: no.** Multiplying the input by $c$ does multiply the median by $c$, even for negative $c$, because the middle one stays in the middle. But addition fails. Take $x_1 = \delta[n]$ and $x_2 = \delta[n-1]$. Each gives zero output everywhere, because a single 1 between two zeros is never in the middle. Their sum has two neighbouring 1s, and $y[0] = \mathrm{med}\{0,1,1\} = 1$.
. **Punya invers: tidak.** Masukan $\delta[n]$ dan sinyal nol memberi keluaran yang sama. Justru di situ gunanya: satu bintik hilang tanpa bekas, sedangkan filter linear hanya bisa menyebarkannya. ¦ **Invertible: no.** The input $\delta[n]$ and the zero signal give the same output. That is exactly its use: a single speck vanishes without a trace, while a linear filter can only spread it out.
}
{ **Urutan yang menentukan.** Sistem $A$ membuang setengah sampelnya: $y[n] = x[2n]$. Sistem $B$ menyelipkan nol: $y[n] = x[n/2]$ untuk $n$ genap dan 0 untuk $n$ ganjil. Selidiki kaskade $B$ lalu $A$, dan kaskade $A$ lalu $B$. ¦ **When order matters.** System $A$ throws away half the samples: $y[n] = x[2n]$. System $B$ inserts zeros: $y[n] = x[n/2]$ for even $n$ and 0 for odd $n$. Study the cascade $B$ then $A$, and the cascade $A$ then $B$.
. **$B$ lalu $A$.** Sistem $B$ menyelipkan nol di tempat-tempat ganjil, dan $A$ kemudian mengambil hanya tempat yang genap. Keluarannya $x[n]$, tepat sama dengan masukannya. Kaskade ini linear, tak berubah waktu, dan stabil, padahal $A$ dan $B$ masing-masing berubah waktu. ¦ **$B$ then $A$.** System $B$ inserts zeros at the odd places, and $A$ then takes only the even places. The output is $x[n]$, exactly the input. This cascade is linear, time-invariant and stable, although $A$ and $B$ are each time-varying.
. **$A$ lalu $B$.** Sampel ganjil dibuang dan diganti nol. Keluarannya $x[n]$ untuk $n$ genap dan 0 untuk $n$ ganjil, atau dalam satu rumus $\tfrac12\left(1 + (-1)^n\right)x[n]$. Kaskade ini berubah waktu: $\delta[n]$ keluar utuh, sedangkan $\delta[n-1]$ hilang. ¦ **$A$ then $B$.** The odd samples are thrown away and replaced by zeros. The output is $x[n]$ for even $n$ and 0 for odd $n$, or in one formula $\tfrac12\left(1 + (-1)^n\right)x[n]$. This cascade is time-varying: $\delta[n]$ comes out intact, while $\delta[n-1]$ vanishes.
. **Artinya.** $A$ membatalkan $B$, tetapi $B$ tidak membatalkan $A$. Untuk matriks persegi yang berhingga hal seperti ini mustahil: invers dari satu sisi selalu juga invers dari sisi yang lain. Di ruang sinyal yang dimensinya tak hingga aturan itu tidak berlaku. ¦ **What it means.** $A$ undoes $B$, but $B$ does not undo $A$. For finite square matrices this is impossible: an inverse from one side is always an inverse from the other side too. In a space of signals, whose dimension is infinite, that rule does not hold.
}
{ **Berapa jauh penjumlahan membawa kita?** Linear berarti dua hal: aditif, $T\{x_1 + x_2\} = T\{x_1\} + T\{x_2\}$, dan homogen, $T\{cx\} = c\,T\{x\}$. Di sini $T\{x\}$ keluaran sistem untuk masukan $x$. Buktikan bahwa aditif saja sudah memberi $T\{qx\} = q\,T\{x\}$ untuk semua $q$ **rasional**. Lalu beri contoh sistem yang aditif tetapi tidak homogen. ¦ **How far does addition take us?** Linear means two things: additive, $T\{x_1 + x_2\} = T\{x_1\} + T\{x_2\}$, and homogeneous, $T\{cx\} = c\,T\{x\}$. Here $T\{x\}$ is the output of the system for the input $x$. Prove that additivity alone gives $T\{qx\} = q\,T\{x\}$ for every **rational** $q$. Then give an example of a system that is additive but not homogeneous.
. **Langkah 1: nol dan bilangan bulat.** $T\{0\} = T\{0+0\} = 2T\{0\}$, jadi $T\{0\} = 0$. Menjumlahkan $x$ sebanyak $m$ kali memberi $T\{mx\} = m\,T\{x\}$ untuk $m$ bulat positif. Dari $T\{x\} + T\{-x\} = T\{0\} = 0$ didapat $T\{-x\} = -T\{x\}$. ¦ **Step 1: zero and whole numbers.** $T\{0\} = T\{0+0\} = 2T\{0\}$, so $T\{0\} = 0$. Adding $x$ to itself $m$ times gives $T\{mx\} = m\,T\{x\}$ for positive whole $m$. From $T\{x\} + T\{-x\} = T\{0\} = 0$ we get $T\{-x\} = -T\{x\}$.
. **Langkah 2: pecahan.** Untuk $q = \frac mk$ berlaku $k\,T\{\tfrac{m}{k}x\} = T\{mx\} = m\,T\{x\}$. Bagi dengan $k$: $T\{qx\} = q\,T\{x\}$. $\blacksquare$ ¦ **Step 2: fractions.** For $q = \frac mk$ we have $k\,T\{\tfrac{m}{k}x\} = T\{mx\} = m\,T\{x\}$. Divide by $k$: $T\{qx\} = q\,T\{x\}$. $\blacksquare$
. **Langkah 3: contoh yang gagal.** Izinkan bilangan kompleks dan ambil $T\{x\} = \mathrm{Re}\{x\}$, yaitu bagian nyatanya. Sistem ini aditif. Tetapi untuk $x$ yang nyata dan tidak nol, $T\{jx\} = 0$ sedangkan $j\,T\{x\} = jx$. ¦ **Step 3: an example that fails.** Allow complex numbers and take $T\{x\} = \mathrm{Re}\{x\}$, the real part. This system is additive. But for a real nonzero $x$, $T\{jx\} = 0$ while $j\,T\{x\} = jx$.
. Kalau hanya bilangan real yang diizinkan, contoh seperti itu tidak bisa ditulis dengan rumus dan tidak pernah kontinu. Untuk sistem fisik dengan nilai nyata, aditif jadi praktis sudah berarti linear. ¦ If only real numbers are allowed, such an example cannot be written as a formula and is never continuous. For physical systems with real values, additive therefore practically means linear.
}
? Sifat mana yang dimiliki sistem $y(t) = x(t) + 2$? ¦ Which properties does the system $y(t) = x(t) + 2$ have?
+ Tak berubah waktu, tetapi tidak linear ¦ Time-invariant, but not linear
- Linear dan tak berubah waktu ¦ Linear and time-invariant
- Linear, tetapi berubah waktu ¦ Linear, but time-varying
- Tidak linear dan berubah waktu ¦ Not linear and time-varying
^ Masukan nol memberi keluaran 2, jadi sistemnya tidak linear. Tambahan 2 itu sama kapan pun, jadi masukan yang ditunda memberi keluaran yang ditunda. ¦ Zero input gives the output 2, so the system is not linear. The added 2 is the same at any time, so a delayed input gives a delayed output.
? Mana yang benar tentang sistem $y[n] = x[-n]$, yang membalik waktu? ¦ What is true of the system $y[n] = x[-n]$, which reverses time?
+ Linear, berubah waktu, dan tidak kausal ¦ Linear, time-varying, and not causal
- Linear, tak berubah waktu, dan kausal ¦ Linear, time-invariant, and causal
- Tidak linear dan berubah waktu ¦ Not linear and time-varying
- Linear, tak berubah waktu, dan tidak kausal ¦ Linear, time-invariant, and not causal
^ $y[-1] = x[1]$ memakai sampel dari masa depan. Menggeser masukan ke kanan menggeser keluaran ke kiri, jadi sistemnya berubah waktu. ¦ $y[-1] = x[1]$ uses a sample from the future. Shifting the input to the right shifts the output to the left, so the system is time-varying.
? Sistem $y[n] = \sum_{k=-\infty}^{n} x[k]$ tidak stabil. Masukan mana yang membuktikannya? ¦ The system $y[n] = \sum_{k=-\infty}^{n} x[k]$ is not stable. Which input proves this?
+ $x[n] = u[n]$
- $x[n] = \delta[n]$
- $x[n] = (\tfrac12)^n u[n]$
- $x[n] = n\,u[n]$
^ $u[n]$ terbatas, dan keluarannya $n+1$ tumbuh tanpa batas. Masukan $n\,u[n]$ tidak membuktikan apa pun, sebab masukan itu sendiri tidak terbatas. ¦ $u[n]$ is bounded, and its output $n+1$ grows without limit. The input $n\,u[n]$ proves nothing, because it is itself unbounded.
? Masukan $\cos(5t)$ ke sebuah sistem yang tidak dikenal memberi keluaran $\cos(3t)$. Apa yang pasti? ¦ The input $\cos(5t)$ to an unknown system gives the output $\cos(3t)$. What is certain?
+ Sistemnya berubah waktu ¦ The system is time-varying
- Sistemnya tidak linear ¦ The system is not linear
- Sistemnya tidak kausal ¦ The system is not causal
- Pengukurannya pasti salah ¦ The measurement must be wrong
^ Sistem tak berubah waktu harus memberi keluaran dengan periode $\frac{2\pi}5$, dan $\cos(3t)$ tidak punya periode itu. Sistem linear yang berubah waktu, seperti pengali dengan kosinus, bisa menggeser frekuensi. ¦ A time-invariant system must give an output of period $\frac{2\pi}5$, and $\cos(3t)$ does not have that period. A linear but time-varying system, such as a multiplier by a cosine, can shift frequencies.
? Sistem mana yang tanpa memori? ¦ Which of these systems is memoryless?
+ $y(t) = \sin(t)\,x(t)$
- $y(t) = x(\sin t)$
- $y(t) = \int_{t-1}^{t} x(\tau)\,d\tau$
- $y(t) = dx/dt$
^ Di $\sin(t)\,x(t)$ hanya $x$ pada saat $t$ yang dipakai, dan $\sin t$ sekadar pengali. Sistem $x(\sin t)$ membaca $x$ di waktu lain, dan turunan memerlukan nilai di sekitarnya. ¦ In $\sin(t)\,x(t)$ only $x$ at time $t$ is used, and $\sin t$ is merely a multiplier. The system $x(\sin t)$ reads $x$ at another time, and a derivative needs the values nearby.
? Sebuah sistem linear diberi masukan yang nol sampai $t = 4$, dan keluarannya sudah tidak nol di $t = 3$. Apa kesimpulannya? ¦ A linear system is given an input that is zero until $t = 4$, and its output is already nonzero at $t = 3$. What follows?
+ Sistemnya pasti tidak kausal ¦ The system is certainly not causal
- Sistemnya pasti berubah waktu ¦ The system is certainly time-varying
- Sistemnya pasti tidak stabil ¦ The system is certainly not stable
- Sistemnya kausal kalau ada energi yang tersimpan sejak awal ¦ The system is causal if energy was stored from the start
^ Untuk sistem linear kausal setara dengan diam awal, dan di sini diam awal dilanggar. Energi yang tersimpan sejak awal memberi keluaran untuk masukan nol, jadi sistem seperti itu tidak linear. ¦ For a linear system causality is equivalent to initial rest, and here initial rest is violated. Energy stored from the start gives an output for zero input, so such a system is not linear.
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
