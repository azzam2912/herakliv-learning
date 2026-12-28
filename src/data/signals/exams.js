// Exam and olympiad problems of the signals track; format in ../circuits/exam.js.
// tests/signals.test.js works out every answer a second way.
import { exam, part, r } from '../circuits/exam.js';
import { DSP, FFT, SPECTRUM } from './exams-dsp.js';
import { CONTROL_LOOP_EXAMS, CONTROL_MODEL_EXAMS, CONTROL_OLYMPIAD, CONTROL_REAL_EXAMS, CONTROL_STATE_EXAMS } from './exams-ko.js';
import { COMM_CODE_EXAMS, COMM_DETECT_EXAMS, COMM_OLYMPIAD, COMM_SOURCE_EXAMS, COMM_WAVE_EXAMS } from './exams-kd.js';
import { INFER_DECIDE_EXAMS, INFER_FILTER_EXAMS, INFER_GUESS_EXAMS, INFER_NOISE_EXAMS, INFER_OLYMPIAD } from './exams-in.js';

const { PI, acosh, asin, atan, cos, exp, log, log10, sin, sqrt } = Math;
const deg = PI / 180;
/** Sine integral Si(x), by its series. */
const Si = (x) => { let s = 0; let t = x; for (let k = 1; k < 60; k += 2) { s += t / k; t *= (-x * x) / ((k + 1) * (k + 2)); } return s; };
const src = (name, url) => ({ source: { name, url } });

const TIME = [
  exam('ss-energi', 'sinyal-dasar', 25, ['Anggaran energi', 'An energy budget'],
    [r`Sebuah kapasitor yang bermuatan dikosongkan lewat sebuah resistor 1 Ω. Tegangan pada resistor itu adalah sinyal $x(t) = 3e^{-2t}u(t)$, dalam volt, dengan $t$ dalam detik. $u(t)$ adalah fungsi tangga satuan: nilainya 0 untuk $t<0$ dan 1 untuk $t>0$.

Energi sebuah sinyal didefinisikan sebagai $E = \int_{-\infty}^{\infty}|x(t)|^2dt$. Karena resistornya 1 Ω, bilangan itu sama dengan energi dalam joule yang diubah menjadi panas. Daya rata-rata sebuah sinyal periodik adalah energi dalam satu periode dibagi panjang periodenya.

Bagian genap sebuah sinyal adalah $x_e(t) = \tfrac12\left(x(t) + x(-t)\right)$, dan bagian ganjilnya $x_o(t) = \tfrac12\left(x(t) - x(-t)\right)$. Jumlah keduanya adalah $x(t)$.`,
     r`A charged capacitor is discharged through a 1 Ω resistor. The voltage across that resistor is the signal $x(t) = 3e^{-2t}u(t)$, in volts, with $t$ in seconds. $u(t)$ is the unit step: it is 0 for $t<0$ and 1 for $t>0$.

The energy of a signal is defined as $E = \int_{-\infty}^{\infty}|x(t)|^2dt$. Because the resistor is 1 Ω, that number equals the energy in joules turned into heat. The average power of a periodic signal is the energy in one period divided by the length of the period.

The even part of a signal is $x_e(t) = \tfrac12\left(x(t) + x(-t)\right)$, and its odd part is $x_o(t) = \tfrac12\left(x(t) - x(-t)\right)$. Their sum is $x(t)$.`], {},
    [r`Untuk bagian terakhir, jumlahkan dulu ekor dari semua pulsa sebelumnya di dalam satu periode.`, r`For the last part, first add up the tails of all earlier pulses inside one period.`],
    part([r`Hitung energi total $x(t)$.`, r`Compute the total energy of $x(t)$.`], 'J', 9 / 4, [r`Untuk $t<0$ sinyalnya nol, jadi integralnya mulai dari 0: $E = \int_0^\infty 9e^{-4t}dt = \tfrac94 = 2.25$ J.`, r`For $t<0$ the signal is zero, so the integral starts at 0: $E = \int_0^\infty 9e^{-4t}dt = \tfrac94 = 2.25$ J.`]),
    part([r`Hitung energi bagian genap $x_e(t)$.`, r`Compute the energy of the even part $x_e(t)$.`], 'J', 9 / 8,
      [r`$x(t)$ hanya tidak nol untuk $t>0$, dan $x(-t)$ hanya untuk $t<0$. Kedua suku itu tidak pernah bertumpuk, jadi suku silang $\int x(t)x(-t)\,dt$ sama dengan nol.

Maka energinya $\tfrac14(E + E) = \tfrac E2 = \tfrac98 = 1.125$ J. Bagian ganjilnya memuat separuh yang lain.`, r`$x(t)$ is nonzero only for $t>0$, and $x(-t)$ only for $t<0$. The two terms never overlap, so the cross term $\int x(t)x(-t)\,dt$ is zero.

The energy is therefore $\tfrac14(E + E) = \tfrac E2 = \tfrac98 = 1.125$ J. The odd part holds the other half.`]),
    part([r`Sinyal lain dibuat dari $x$ dengan $y(t) = 2x(5 - 3t)$. Hitung energi $y$.`, r`Another signal is made from $x$ by $y(t) = 2x(5 - 3t)$. Compute the energy of $y$.`], 'J', 3,
      [r`Ganti variabelnya: $s = 5 - 3t$, jadi $|dt| = \tfrac13|ds|$. Maka $\int|2x(5-3t)|^2dt = 4\cdot\tfrac13\int|x(s)|^2ds = \tfrac43E$.

Dengan $E = \tfrac94$ hasilnya 3 J. Amplitudo dua kali memberi faktor 4, dan penyempitan tiga kali memberi faktor $\tfrac13$. Pergeseran dan pembalikan waktu tidak mengubah energinya.`, r`Change the variable: $s = 5 - 3t$, so $|dt| = \tfrac13|ds|$. Then $\int|2x(5-3t)|^2dt = 4\cdot\tfrac13\int|x(s)|^2ds = \tfrac43E$.

With $E = \tfrac94$ this is 3 J. Doubling the amplitude gives a factor 4, and squeezing by three gives a factor $\tfrac13$. The shift and the reversal in time do not change the energy.`]),
    part([r`Pada saat berapa 99% dari energi $x(t)$ sudah diubah menjadi panas?`, r`At what time has 99% of the energy of $x(t)$ been turned into heat?`], 's', log(100) / 4, [r`Energi sampai saat $T$ adalah $\int_0^T9e^{-4t}dt = \tfrac94\left(1 - e^{-4T}\right)$. Itu 99% dari $\tfrac94$ kalau $e^{-4T} = 0.01$, jadi $T = \tfrac14\ln100 = 1.151$ s.`, r`The energy up to time $T$ is $\int_0^T9e^{-4t}dt = \tfrac94\left(1 - e^{-4T}\right)$. That is 99% of $\tfrac94$ when $e^{-4T} = 0.01$, so $T = \tfrac14\ln100 = 1.151$ s.`]),
    part([r`Pulsa ini sekarang diulang setiap detik, tanpa awal dan tanpa akhir: $\tilde x(t) = \sum_{k=-\infty}^{\infty}x(t-k)$. Hitung daya rata-rata $\tilde x(t)$ pada resistor 1 Ω.`, r`This pulse is now repeated every second, without beginning or end: $\tilde x(t) = \sum_{k=-\infty}^{\infty}x(t-k)$. Compute the average power of $\tilde x(t)$ in the 1 Ω resistor.`], 'W', (9 / 4) * (1 + exp(-2)) / (1 - exp(-2)),
      [r`Ambil periode $0 < t < 1$. Di sana ekor dari semua pulsa sebelumnya masih ada, dan jumlahnya sebuah deret geometri:

$$\tilde x(t) = 3e^{-2t}\sum_{k\ge0}e^{-2k} = \frac{3e^{-2t}}{1-e^{-2}}$$

Periodenya 1 s, jadi dayanya sama dengan energi dalam satu periode:

$$P = \frac{9}{(1-e^{-2})^2}\int_0^1e^{-4t}dt = \frac94\cdot\frac{1-e^{-4}}{(1-e^{-2})^2} = \frac94\cdot\frac{1+e^{-2}}{1-e^{-2}} = 2.954\text{ W}$$

Itu lebih dari 2.25 W. Ekor sebuah pulsa menambah tegangan pulsa berikutnya, dan dayanya sebanding dengan kuadrat tegangan.`, r`Take the period $0 < t < 1$. There the tails of all earlier pulses are still present, and their sum is a geometric series:

$$\tilde x(t) = 3e^{-2t}\sum_{k\ge0}e^{-2k} = \frac{3e^{-2t}}{1-e^{-2}}$$

The period is 1 s, so the power equals the energy in one period:

$$P = \frac{9}{(1-e^{-2})^2}\int_0^1e^{-4t}dt = \frac94\cdot\frac{1-e^{-4}}{(1-e^{-2})^2} = \frac94\cdot\frac{1+e^{-2}}{1-e^{-2}} = 2.954\text{ W}$$

That is more than 2.25 W. The tail of one pulse adds to the voltage of the next, and the power is proportional to the square of the voltage.`])),

  exam('ss-kotak-hitam', 'sifat-sistem', 30, ['Kotak hitam yang tidak kosong', 'A black box that is not empty'],
    [r`Sebuah kotak punya satu masukan $x(t)$ dan satu keluaran $y(t)$, keduanya tegangan dalam volt. Di dalamnya ada rangkaian yang memenuhi persamaan diferensial linear orde satu dengan koefisien tetap. Tetapi rangkaian itu menyimpan energi, misalnya di sebuah kapasitor, dan energi awalnya sama di setiap percobaan.

Keluarannya karena itu jumlah dua bagian. Bagian pertama adalah **respons masukan-nol**, yang hanya berasal dari energi awal dan selalu sama. Bagian kedua adalah **respons keadaan-nol**, yang hanya berasal dari masukan. Bagian kedua inilah yang bersifat linear dan tak berubah terhadap waktu (LTI).

Dua percobaan dilakukan, dengan $u(t)$ fungsi tangga satuan dan $t$ dalam detik. Masukan $x = u(t)$ memberi $y_1 = 4 - 3e^{-2t}$. Masukan $x = 2u(t)$ memberi $y_2 = 8 - 7e^{-2t}$. Keduanya berlaku untuk $t > 0$.`, r`A box has one input $x(t)$ and one output $y(t)$, both voltages in volts. Inside is a circuit that obeys a first-order linear differential equation with constant coefficients. But the circuit stores energy, for example in a capacitor, and its initial energy is the same in every experiment.

The output is therefore a sum of two parts. The first is the **zero-input response**, which comes only from the initial energy and is always the same. The second is the **zero-state response**, which comes only from the input. This second part is linear and time-invariant (LTI).

Two experiments are made, with $u(t)$ the unit step and $t$ in seconds. The input $x = u(t)$ gives $y_1 = 4 - 3e^{-2t}$. The input $x = 2u(t)$ gives $y_2 = 8 - 7e^{-2t}$. Both hold for $t > 0$.`], {},
    [r`Selisih dua keluaran hanya bergantung pada selisih masukannya, karena respons masukan-nolnya saling menghapus.`, r`The difference of two outputs depends only on the difference of the inputs, because the zero-input responses cancel.`],
    part([r`Berapa keluarannya di $t = 0.5$ s kalau tidak ada masukan sama sekali?`, r`What is the output at $t = 0.5$ s if there is no input at all?`], 'V', exp(-1), [r`Selisih kedua percobaan adalah respons keadaan-nol untuk masukan $2u - u = u$, jadi inilah respons tangga bagian LTI-nya: $s(t) = y_2 - y_1 = 4 - 4e^{-2t}$.

Respons masukan-nolnya $y_0(t) = y_1 - s = e^{-2t}$. Di $t=0.5$ s nilainya $e^{-1} = 0.368$ V.

Keluarannya tidak nol untuk masukan nol. Dilihat dari luar, kotak itu karena itu **tidak linear**.`, r`The difference of the two experiments is the zero-state response to the input $2u - u = u$, so it is the step response of the LTI part: $s(t) = y_2 - y_1 = 4 - 4e^{-2t}$.

The zero-input response is $y_0(t) = y_1 - s = e^{-2t}$. At $t=0.5$ s it is $e^{-1} = 0.368$ V.

The output is not zero for zero input. Seen from outside, the box is therefore **not linear**.`]),
    part([r`Masukannya sekarang sebuah pulsa selama satu detik, $x = u(t) - u(t-1)$. Hitung $y(2)$.`, r`The input is now a pulse of one second, $x = u(t) - u(t-1)$. Compute $y(2)$.`], 'V', 4 * exp(-2) - 3 * exp(-4), [r`Bagian LTI memberi $s(t) - s(t-1)$, karena ia linear dan tak berubah terhadap waktu. Respons masukan-nol ditambahkan sekali saja:

$$y(2) = s(2) - s(1) + e^{-4} = (4-4e^{-4}) - (4-4e^{-2}) + e^{-4} = 4e^{-2} - 3e^{-4} = 0.486\text{ V}$$`, r`The LTI part gives $s(t) - s(t-1)$, because it is linear and time-invariant. The zero-input response is added only once:

$$y(2) = s(2) - s(1) + e^{-4} = (4-4e^{-4}) - (4-4e^{-2}) + e^{-4} = 4e^{-2} - 3e^{-4} = 0.486\text{ V}$$`]),
    part([r`Masukannya naik dengan laju tetap 1 volt per detik, $x = t\,u(t)$. Hitung $y(2)$.`, r`The input rises at a constant rate of 1 volt per second, $x = t\,u(t)$. Compute $y(2)$.`], 'V', 8 - 2 * (1 - exp(-4)) + exp(-4), [r`Masukan ini adalah integral dari fungsi tangga. Untuk sistem LTI keluarannya jadi integral dari respons tangga: $\int_0^2(4-4e^{-2t})dt = 8 - 2(1-e^{-4}) = 6.037$.

Tambahkan respons masukan-nol $e^{-4} = 0.018$, jadi $y(2) = 6.055$ V. Yang boleh diintegralkan hanya $s$, bukan $y_1$, karena $y_1$ memuat energi awalnya.`, r`This input is the integral of the step. For an LTI system the output is then the integral of the step response: $\int_0^2(4-4e^{-2t})dt = 8 - 2(1-e^{-4}) = 6.037$.

Add the zero-input response $e^{-4} = 0.018$, so $y(2) = 6.055$ V. Only $s$ may be integrated, not $y_1$, because $y_1$ contains the initial energy.`]),
    part([r`Masukannya sembarang, tetapi besarnya selalu dibatasi $|x(t)| \le 3$ V. Berapa batas atas terkecil untuk $|y(t)|$ setelah waktu yang lama?`, r`The input is arbitrary, but its size is always limited to $|x(t)| \le 3$ V. What is the least upper bound of $|y(t)|$ after a long time?`], 'V', 12, [r`Setelah lama, respons masukan-nolnya hilang. Respons impuls bagian LTI adalah turunan respons tangganya: $h(t) = s'(t) = 8e^{-2t}u(t)$.

Dari konvolusi didapat $|y(t)| \le \int|h(\tau)||x(t-\tau)|d\tau \le 3\int_0^\infty8e^{-2\tau}d\tau = 3\cdot4 = 12$ V.

Batas itu dicapai oleh masukan tetap 3 V, karena $h$ tidak pernah negatif.`, r`After a long time the zero-input response has died out. The impulse response of the LTI part is the derivative of its step response: $h(t) = s'(t) = 8e^{-2t}u(t)$.

The convolution gives $|y(t)| \le \int|h(\tau)||x(t-\tau)|d\tau \le 3\int_0^\infty8e^{-2\tau}d\tau = 3\cdot4 = 12$ V.

The bound is reached by a constant input of 3 V, because $h$ is never negative.`])),

  exam('ss-gergaji', 'konvolusi', 25, ['Pulsa bertemu gigi gergaji', 'Pulse meets sawtooth'],
    [r`Sebuah sistem LTI punya respons impuls berbentuk satu gigi gergaji: $h(t) = t$ untuk $0 < t < 2$, dan $h(t) = 0$ di tempat lain. Masukannya sebuah pulsa kotak setinggi 1 selama satu detik, $x(t) = u(t) - u(t-1)$, dengan $u(t)$ fungsi tangga satuan.

Keluarannya adalah konvolusi

$$y(t) = \int_{-\infty}^{\infty}h(\tau)\,x(t-\tau)\,d\tau$$

Waktu $t$ dalam detik. Tinggi sinyalnya tidak bersatuan, jadi semua jawaban diberikan sebagai bilangan saja.`, r`An LTI system has an impulse response shaped like one tooth of a saw: $h(t) = t$ for $0 < t < 2$, and $h(t) = 0$ elsewhere. Its input is a rectangular pulse of height 1 lasting one second, $x(t) = u(t) - u(t-1)$, with $u(t)$ the unit step.

The output is the convolution

$$y(t) = \int_{-\infty}^{\infty}h(\tau)\,x(t-\tau)\,d\tau$$

Time $t$ is in seconds. The heights of the signals have no unit, so all answers are plain numbers.`], {},
    [r`$x(t-\tau)$ sama dengan 1 kalau $t-1 < \tau < t$. Jadi $y(t)$ adalah luas $h$ di dalam jendela dari $t-1$ sampai $t$.`, r`$x(t-\tau)$ equals 1 when $t-1 < \tau < t$. So $y(t)$ is the area of $h$ inside the window from $t-1$ to $t$.`],
    part([r`Hitung $y(1)$.`, r`Compute $y(1)$.`], '', 0.5, [r`Jendelanya dari 0 sampai 1, jadi $y(1) = \int_0^1\tau\,d\tau = \tfrac12$.`, r`The window runs from 0 to 1, so $y(1) = \int_0^1\tau\,d\tau = \tfrac12$.`]),
    part([r`Berapa nilai terbesar yang dicapai $y(t)$?`, r`What is the largest value reached by $y(t)$?`], '', 1.5, [r`$h$ paling besar di dekat $\tau=2$. Jendela selebar 1 yang luasnya terbesar jadi terletak dari 1 sampai 2, yaitu pada $t = 2$: $y(2) = \int_1^2\tau\,d\tau = \tfrac32$.`, r`$h$ is largest near $\tau=2$. The window of width 1 with the greatest area therefore lies from 1 to 2, which is at $t = 2$: $y(2) = \int_1^2\tau\,d\tau = \tfrac32$.`]),
    part([r`Hitung $y(2.5)$.`, r`Compute $y(2.5)$.`], '', 0.875, [r`Jendelanya dari 1.5 sampai 2.5, tetapi $h$ sudah nol setelah 2: $y(2.5) = \int_{1.5}^{2}\tau\,d\tau = \tfrac12(4 - 2.25) = 0.875$.`, r`The window runs from 1.5 to 2.5, but $h$ is already zero after 2: $y(2.5) = \int_{1.5}^{2}\tau\,d\tau = \tfrac12(4 - 2.25) = 0.875$.`]),
    part([r`Hitung luas keluarannya, $\int_{-\infty}^{\infty}y(t)\,dt$.`, r`Compute the area of the output, $\int_{-\infty}^{\infty}y(t)\,dt$.`], '', 2, [r`Luas sebuah konvolusi adalah hasil kali kedua luasnya. Luas $x$ adalah 1, dan luas $h$ adalah $\int_0^2t\,dt = 2$. Jadi luas $y$ adalah 2.`, r`The area of a convolution is the product of the two areas. The area of $x$ is 1, and the area of $h$ is $\int_0^2t\,dt = 2$. So the area of $y$ is 2.`]),
    part([r`Hitung energi keluarannya, $\int_{-\infty}^{\infty}y(t)^2dt$.`, r`Compute the energy of the output, $\int_{-\infty}^{\infty}y(t)^2dt$.`], '', 1 / 20 + 13 / 12 + (16 - 56 / 3 + 31 / 5) / 4,
      [r`Keluarannya terdiri dari tiga potongan. Untuk $0<t<1$ jendelanya baru masuk, dan $y = \tfrac{t^2}{2}$. Untuk $1<t<2$ jendelanya seluruhnya di dalam, dan $y = t - \tfrac12$. Untuk $2<t<3$ jendelanya mulai keluar, dan $y = \tfrac12\left(4 - (t-1)^2\right)$.

Energi ketiga potongan itu $\tfrac1{20}$, $\tfrac{13}{12}$ dan $\tfrac{53}{60}$. Jumlahnya $\tfrac{121}{60} = 2.017$.

Untuk energi **tidak** ada aturan hasil kali seperti untuk luas: energi $x$ adalah 1 dan energi $h$ adalah $\tfrac83$, tetapi hasil kalinya bukan energi $y$.`, r`The output consists of three pieces. For $0<t<1$ the window is entering, and $y = \tfrac{t^2}{2}$. For $1<t<2$ the window is completely inside, and $y = t - \tfrac12$. For $2<t<3$ the window is leaving, and $y = \tfrac12\left(4 - (t-1)^2\right)$.

The energies of the three pieces are $\tfrac1{20}$, $\tfrac{13}{12}$ and $\tfrac{53}{60}$. Their sum is $\tfrac{121}{60} = 2.017$.

Energy has **no** product rule like the one for area: the energy of $x$ is 1 and that of $h$ is $\tfrac83$, but their product is not the energy of $y$.`])),

  exam('ss-gema', 'sistem-lti', 30, ['Gema dan penghapusnya', 'An echo and its eraser'],
    [r`Sebuah alat gema digital mengulang suara yang masuk, setiap kali sedikit lebih pelan. Alat itu sebuah sistem LTI waktu diskrit dengan respons impuls

$$h[n] = \sum_{k=0}^{\infty}0.7^k\,\delta[n - kD]$$

$\delta[n]$ adalah impuls satuan: 1 untuk $n=0$ dan 0 untuk $n$ yang lain. $D = 2205$ adalah jarak antargema dalam sampel, dan laju samplingnya $f_s = 44\,100$ sampel per detik. Suku $k=0$ adalah suara aslinya, dan suku $k$ adalah gema yang ke-$k$.

Besar sebuah gema dinyatakan dalam desibel terhadap suara aslinya: $20\log_{10}$ dari perbandingan amplitudonya. Jadi $-60$ dB berarti amplitudo $10^{-3}$ kali aslinya.

Alat yang kedua, **penghapus gema**, dipasang di belakang alat gema itu. Respons impulsnya $g[n]$ dipilih supaya keluarannya sama dengan suara aslinya, yaitu $h*g = \delta$.`, r`A digital echo unit repeats the incoming sound, a little softer each time. It is a discrete-time LTI system with the impulse response

$$h[n] = \sum_{k=0}^{\infty}0.7^k\,\delta[n - kD]$$

$\delta[n]$ is the unit impulse: 1 for $n=0$ and 0 for all other $n$. $D = 2205$ is the distance between echoes in samples, and the sampling rate is $f_s = 44\,100$ samples per second. The term $k=0$ is the original sound, and term $k$ is echo number $k$.

The size of an echo is given in decibels relative to the original sound: $20\log_{10}$ of the ratio of the amplitudes. So $-60$ dB means an amplitude of $10^{-3}$ times the original.

A second unit, the **echo eraser**, is placed after the echo unit. Its impulse response $g[n]$ is chosen so that its output equals the original sound, that is $h*g = \delta$.`], {},
    [r`Deret geometri di $h$ sama dengan sebuah rekursi dengan satu suku umpan balik. Balikkan rekursi itu untuk mendapat penghapusnya.`, r`The geometric series in $h$ equals a recursion with one feedback term. Invert that recursion to get the eraser.`],
    part([r`Masukannya dibatasi $|x[n]| \le 1$. Berapa nilai $|y[n]|$ terbesar yang mungkin di keluaran alat gema?`, r`The input is limited to $|x[n]| \le 1$. What is the largest possible $|y[n]|$ at the output of the echo unit?`], '', 1 / 0.3, [r`Dari konvolusi $|y[n]| \le \sum_k|h[k]|\cdot1$, dan masukan tetap 1 mencapai batas itu. $\sum|h| = \sum_k0.7^k = \frac{1}{1-0.7} = 3.33$.

Alat itu jadi harus menyediakan ruang $20\log_{10}3.33 = 10.5$ dB supaya suaranya tidak terpotong.`, r`The convolution gives $|y[n]| \le \sum_k|h[k]|\cdot1$, and a constant input of 1 reaches that bound. $\sum|h| = \sum_k0.7^k = \frac{1}{1-0.7} = 3.33$.

The unit must therefore leave $20\log_{10}3.33 = 10.5$ dB of headroom so that the sound is not clipped.`]),
    part([r`Seseorang bertepuk satu kali. Berapa lama setelah tepukan itu terdengar gema pertama yang lebih lemah dari $-60$ dB?`, r`Someone claps once. How long after the clap is the first echo heard that is weaker than $-60$ dB?`], 's', 1, [r`Kita membutuhkan $0.7^k < 10^{-3}$, yaitu $k > \frac{3}{-\log_{10}0.7} = 19.4$. Gema pertama yang memenuhi itu adalah $k = 20$.

Jarak antargemanya $\frac D{f_s} = \frac{2205}{44\,100} = 50$ ms, jadi gema itu tiba setelah $20\cdot0.05 = 1.00$ s.`, r`We need $0.7^k < 10^{-3}$, that is $k > \frac{3}{-\log_{10}0.7} = 19.4$. The first echo that satisfies this is $k = 20$.

The echoes are $\frac D{f_s} = \frac{2205}{44\,100} = 50$ ms apart, so that echo arrives after $20\cdot0.05 = 1.00$ s.`]),
    part([r`Cari $g[n]$ dari penghapus gemanya, dan hitung penguatan terburuknya, $\sum_n|g[n]|$.`, r`Find $g[n]$ of the echo eraser, and compute its worst-case gain, $\sum_n|g[n]|$.`], '', 1.7, [r`Alat gema itu memenuhi rekursi $y[n] = x[n] + 0.7y[n-D]$, karena keluaran yang tertunda dan dikecilkan ditambahkan lagi ke masukannya.

Selesaikan untuk $x$: $x[n] = y[n] - 0.7y[n-D]$. Jadi $g[n] = \delta[n] - 0.7\delta[n-D]$. Hanya ada dua suku, dan jumlah nilai mutlaknya $1 + 0.7 = 1.7$.`, r`The echo unit obeys the recursion $y[n] = x[n] + 0.7y[n-D]$, because its delayed and reduced output is added to the input again.

Solve for $x$: $x[n] = y[n] - 0.7y[n-D]$. So $g[n] = \delta[n] - 0.7\delta[n-D]$. There are only two terms, and the sum of their absolute values is $1 + 0.7 = 1.7$.`]),
    part([r`Penghapus itu salah disetel: koefisiennya 0.65, bukan 0.7. Berapa jumlah nilai mutlak semua gema yang tersisa untuk satu impuls di masukan?`, r`The eraser is set wrongly: its coefficient is 0.65 instead of 0.7. What is the sum of the absolute values of all remaining echoes for one impulse at the input?`], '', 0.05 / 0.3, [r`Sekarang $g = \delta[n] - 0.65\delta[n-D]$. Pada sampel $kD$ dengan $k\ge1$, $h*g$ bernilai $0.7^k - 0.65\cdot0.7^{k-1} = 0.05\cdot0.7^{k-1}$.

Jumlahnya $0.05\sum_{k\ge1}0.7^{k-1} = \frac{0.05}{0.3} = 0.167$.

Galat 7% di koefisiennya menyisakan gema yang masih terdengar. Tetapi penghapusnya tidak pernah menjadi tidak stabil, karena ia hanya punya dua suku (FIR).`, r`Now $g = \delta[n] - 0.65\delta[n-D]$. At sample $kD$ with $k\ge1$, $h*g$ equals $0.7^k - 0.65\cdot0.7^{k-1} = 0.05\cdot0.7^{k-1}$.

The sum is $0.05\sum_{k\ge1}0.7^{k-1} = \frac{0.05}{0.3} = 0.167$.

An error of 7% in the coefficient leaves an audible echo. But the eraser never becomes unstable, because it has only two terms (FIR).`]),
    part([r`Masukan alat gema itu sekarang derau putih: setiap sampelnya acak, berrata-rata nol, bervariansi 1, dan tidak berkorelasi dengan sampel yang lain. Berapa daya keluarannya, $E[y[n]^2]$?`, r`The input of the echo unit is now white noise: every sample is random, has mean zero and variance 1, and is uncorrelated with the others. What is the output power, $E[y[n]^2]$?`], '', 1 / 0.51, [r`$y[n] = \sum_kh[k]x[n-k]$. Karena sampel-sampelnya tidak berkorelasi, semua suku silang berrata-rata nol, dan yang tersisa $E[y^2] = \sum_kh[k]^2$.

$\sum_k0.7^{2k} = \frac{1}{1-0.49} = 1.96$. Untuk derau penguatannya jauh lebih kecil daripada $3.33^2 = 11.1$ dari masukan terburuk.`, r`$y[n] = \sum_kh[k]x[n-k]$. Because the samples are uncorrelated, all cross terms have mean zero, and what remains is $E[y^2] = \sum_kh[k]^2$.

$\sum_k0.7^{2k} = \frac{1}{1-0.49} = 1.96$. For noise the gain in power is much smaller than the $3.33^2 = 11.1$ of the worst input.`])),

  exam('ss-rekursi', 'persamaan-lti', 30, ['Rekursi yang berayun', 'A swinging recursion'],
    [r`Sebuah sistem waktu diskrit menghitung keluarannya dari masukannya dan dari dua keluaran sebelumnya:

$$y[n] - y[n-1] + \tfrac12y[n-2] = x[n]$$

Sistemnya kausal, dan kecuali dinyatakan lain ia mulai dalam keadaan tenang: $y[n]=0$ sebelum masukannya datang. Sinyal-sinyalnya tidak bersatuan.

Respons impuls $h[n]$ adalah keluaran untuk masukan $\delta[n]$ (1 di $n=0$, dan 0 di tempat lain). Respons tangga $s[n]$ adalah keluaran untuk masukan $u[n]$ (1 untuk semua $n\ge0$).

**Persamaan karakteristik** sistem ini didapat dengan mencoba $y[n]=r^n$ tanpa masukan: $r^2 - r + \tfrac12 = 0$.`, r`A discrete-time system computes its output from its input and its two previous outputs:

$$y[n] - y[n-1] + \tfrac12y[n-2] = x[n]$$

The system is causal, and unless stated otherwise it starts at rest: $y[n]=0$ before the input arrives. The signals have no units.

The impulse response $h[n]$ is the output for the input $\delta[n]$ (1 at $n=0$, and 0 elsewhere). The step response $s[n]$ is the output for the input $u[n]$ (1 for all $n\ge0$).

The **characteristic equation** of this system is found by trying $y[n]=r^n$ without an input: $r^2 - r + \tfrac12 = 0$.`], {},
    [r`Akar karakteristiknya $\tfrac12(1 \pm j) = \frac{1}{\sqrt2}e^{\pm j\pi/4}$. Besarnya memberi peluruhannya, dan sudutnya memberi frekuensi ayunannya.`, r`The characteristic roots are $\tfrac12(1 \pm j) = \frac{1}{\sqrt2}e^{\pm j\pi/4}$. Their size gives the decay, and their angle gives the frequency of the swing.`],
    part([r`Hitung $h[4]$.`, r`Compute $h[4]$.`], '', -0.25, [r`Untuk sepasang akar $re^{\pm j\theta}$ respons impulsnya $h[n] = r^n\frac{\sin((n+1)\theta)}{\sin\theta}$. Di sini $r = \frac1{\sqrt2}$ dan $\theta=\frac\pi4$.

Untuk $n = 4$: $r^4 = \tfrac14$ dan $\frac{\sin(5\pi/4)}{\sin(\pi/4)} = -1$, jadi $h[4] = -\tfrac14$.

Rekursinya sendiri memberi $1,\ 1,\ \tfrac12,\ 0,\ -\tfrac14$, cocok ✓.`, r`For a pair of roots $re^{\pm j\theta}$ the impulse response is $h[n] = r^n\frac{\sin((n+1)\theta)}{\sin\theta}$. Here $r = \frac1{\sqrt2}$ and $\theta=\frac\pi4$.

For $n = 4$: $r^4 = \tfrac14$ and $\frac{\sin(5\pi/4)}{\sin(\pi/4)} = -1$, so $h[4] = -\tfrac14$.

The recursion itself gives $1,\ 1,\ \tfrac12,\ 0,\ -\tfrac14$, which matches ✓.`]),
    part([r`Ke nilai berapa respons tangganya $s[n]$ menuju setelah waktu yang lama?`, r`To what value does the step response $s[n]$ tend after a long time?`], '', 2, [r`Setelah lama keluarannya tetap, jadi $y[n]=y[n-1]=y[n-2]=y$. Persamaannya menjadi $y - y + \tfrac12y = 1$, dan $y = 2$. Nilai akhir itu ada karena $|r|<1$.`, r`After a long time the output is constant, so $y[n]=y[n-1]=y[n-2]=y$. The equation becomes $y - y + \tfrac12y = 1$, and $y = 2$. This final value exists because $|r|<1$.`]),
    part([r`Respons tangga itu naik melewati nilai akhirnya sebelum menetap. Berapa lonjakannya, yaitu nilai terbesar dikurangi nilai akhir, dalam persen dari nilai akhir?`, r`The step response rises above its final value before it settles. What is its overshoot, the largest value minus the final value, in percent of the final value?`], '%', 25, [r`Dari rekursi dengan $x=1$: $s = 1,\ 2,\ 2.5,\ 2.5,\ 2.25,\ 2,\dots$

$s$ adalah jumlah berjalan dari $h$, jadi puncaknya terletak di tempat $h$ berganti tanda, yaitu di $n = 2$ dan $n=3$. Lonjakannya $\frac{2.5}{2} - 1 = 25\%$.`, r`From the recursion with $x=1$: $s = 1,\ 2,\ 2.5,\ 2.5,\ 2.25,\ 2,\dots$

$s$ is the running sum of $h$, so its peak lies where $h$ changes sign, at $n = 2$ and $n=3$. The overshoot is $\frac{2.5}{2} - 1 = 25\%$.`]),
    part([r`Sekarang tidak ada masukan, tetapi sistemnya tidak mulai dari keadaan tenang: $y[-1] = 2$ dan $y[-2] = 0$. Hitung $y[12]$.`, r`Now there is no input, but the system does not start at rest: $y[-1] = 2$ and $y[-2] = 0$. Compute $y[12]$.`], '', -1 / 32, [r`Rekursinya memberi $y[0] = 2 - 0 = 2$ dan $y[1] = 2 - \tfrac12\cdot2 = 1$.

Penyelesaian umumnya $y[n] = 2^{-n/2}\left(A\cos\frac{n\pi}4 + B\sin\frac{n\pi}4\right)$. Dari $y[0]=2$ didapat $A=2$. Dari $y[1] = \frac{1}{\sqrt2}\cdot\frac{A+B}{\sqrt2} = 1$ didapat $B=0$.

Jadi $y[12] = 2\cdot2^{-6}\cos3\pi = -\tfrac{1}{32}$.`, r`The recursion gives $y[0] = 2 - 0 = 2$ and $y[1] = 2 - \tfrac12\cdot2 = 1$.

The general solution is $y[n] = 2^{-n/2}\left(A\cos\frac{n\pi}4 + B\sin\frac{n\pi}4\right)$. From $y[0]=2$ we get $A=2$. From $y[1] = \frac{1}{\sqrt2}\cdot\frac{A+B}{\sqrt2} = 1$ we get $B=0$.

So $y[12] = 2\cdot2^{-6}\cos3\pi = -\tfrac{1}{32}$.`]),
    part([r`Masukannya $x[n] = \cos(\pi n/4)$ yang sudah menyala sejak lama. Berapa amplitudo keluarannya?`, r`The input is $x[n] = \cos(\pi n/4)$, which has been on for a long time. What is the amplitude of the output?`], '', 1 / sqrt((1 - sqrt(0.5)) ** 2 + (sqrt(0.5) - 0.5) ** 2), [r`Untuk masukan $e^{j\omega n}$ keluarannya $H(e^{j\omega})e^{j\omega n}$ dengan $H = \frac{1}{1 - e^{-j\omega} + \frac12e^{-j2\omega}}$.

Di $\omega=\frac\pi4$: $1 - e^{-j\pi/4} + \frac12e^{-j\pi/2} = 0.2929 + j0.2071$. Besarnya 0.3587, jadi amplitudo keluarannya $\frac1{0.3587} = 2.79$.

Itu lebih besar dari penguatan 2 untuk masukan tetap, karena $\frac\pi4$ dekat dengan frekuensi alami sistemnya.`, r`For the input $e^{j\omega n}$ the output is $H(e^{j\omega})e^{j\omega n}$ with $H = \frac{1}{1 - e^{-j\omega} + \frac12e^{-j2\omega}}$.

At $\omega=\frac\pi4$: $1 - e^{-j\pi/4} + \frac12e^{-j\pi/2} = 0.2929 + j0.2071$. Its size is 0.3587, so the amplitude of the output is $\frac1{0.3587} = 2.79$.

That is more than the gain of 2 for a constant input, because $\frac\pi4$ is close to the natural frequency of the system.`])),
];

const FOURIER = [
  exam('ss-penyearah', 'deret-fourier', 30, ['Penyearah gelombang penuh', 'A full-wave rectifier'],
    [r`Sebuah adaptor mengubah listrik bolak-balik menjadi listrik searah. Langkah pertamanya adalah penyearah gelombang penuh, yang membalik semua bagian negatif gelombangnya menjadi positif. Dari listrik 50 Hz dengan puncak 10 V ia membuat

$$v(t) = 10\,|\sin100\pi t|\ \text{volt}$$

dengan $t$ dalam detik. Dioda-diodanya dianggap ideal.

Sinyal periodik dengan periode $T$ bisa ditulis sebagai deret Fourier $v(t) = \sum_ka_ke^{jk\omega_0t}$, dengan $\omega_0=\frac{2\pi}T$ dan $a_k = \frac1T\int_Tv(t)e^{-jk\omega_0t}dt$. Koefisien $a_0$ adalah nilai rata-ratanya, disebut komponen DC. Harmonik ke-$k$ punya amplitudo $2|a_k|$. Menurut teorema Parseval, rata-rata $v^2$ sama dengan $\sum_k|a_k|^2$.

Langkah keduanya adalah filter lolos rendah RC, sebuah resistor yang diikuti kapasitor ke tanah, dengan konstanta waktu $\tau = RC = 20$ ms. Penguatannya di frekuensi sudut $\omega$ adalah $\frac1{\sqrt{1+(\omega\tau)^2}}$. Sisa ayunan di keluarannya disebut riak.`, r`An adapter turns alternating current into direct current. Its first stage is a full-wave rectifier, which flips every negative part of the wave to positive. From 50 Hz mains with a peak of 10 V it makes

$$v(t) = 10\,|\sin100\pi t|\ \text{volts}$$

with $t$ in seconds. The diodes are taken as ideal.

A periodic signal of period $T$ can be written as a Fourier series $v(t) = \sum_ka_ke^{jk\omega_0t}$, with $\omega_0=\frac{2\pi}T$ and $a_k = \frac1T\int_Tv(t)e^{-jk\omega_0t}dt$. The coefficient $a_0$ is the mean, called the DC component. Harmonic number $k$ has the amplitude $2|a_k|$. By Parseval’s theorem the mean of $v^2$ equals $\sum_k|a_k|^2$.

The second stage is an RC low-pass filter, a resistor followed by a capacitor to ground, with time constant $\tau = RC = 20$ ms. Its gain at angular frequency $\omega$ is $\frac1{\sqrt{1+(\omega\tau)^2}}$. The swing that remains at its output is called ripple.`], {},
    [r`Periodenya 10 ms, bukan 20 ms, karena kedua setengah gelombangnya sekarang sama. Dengan $\theta=100\pi t$: $a_k = \frac{1}{\pi}\int_0^{\pi}10\sin\theta\,e^{-j2k\theta}d\theta$.`, r`The period is 10 ms, not 20 ms, because the two half waves are now equal. With $\theta=100\pi t$: $a_k = \frac{1}{\pi}\int_0^{\pi}10\sin\theta\,e^{-j2k\theta}d\theta$.`],
    part([r`Hitung komponen DC dari $v(t)$.`, r`Compute the DC component of $v(t)$.`], 'V', 20 / PI, [r`$a_0 = \frac{10}{\pi}\int_0^\pi\sin\theta\,d\theta = \frac{10}\pi\cdot2 = \frac{20}{\pi} = 6.37$ V.`, r`$a_0 = \frac{10}{\pi}\int_0^\pi\sin\theta\,d\theta = \frac{10}\pi\cdot2 = \frac{20}{\pi} = 6.37$ V.`]),
    part([r`Hitung amplitudo komponen 100 Hz dari $v(t)$.`, r`Compute the amplitude of the 100 Hz component of $v(t)$.`], 'V', 40 / (3 * PI), [r`Tulis $\sin\theta$ sebagai dua eksponensial dan integralkan. Hasilnya $a_k = \frac{20}{\pi(1-4k^2)}$.

Frekuensi 100 Hz adalah harmonik pertama, $k=1$. Amplitudonya $2|a_1| = 2\cdot\frac{20}{3\pi} = \frac{40}{3\pi} = 4.24$ V. Komponen 50 Hz tidak ada sama sekali, karena periodenya 10 ms.`, r`Write $\sin\theta$ as two exponentials and integrate. The result is $a_k = \frac{20}{\pi(1-4k^2)}$.

The frequency 100 Hz is the first harmonic, $k=1$. Its amplitude is $2|a_1| = 2\cdot\frac{20}{3\pi} = \frac{40}{3\pi} = 4.24$ V. There is no 50 Hz component at all, because the period is 10 ms.`]),
    part([r`Berapa persen dari daya $v(t)$ yang tidak berada di komponen DC?`, r`What percentage of the power of $v(t)$ is not in the DC component?`], '%', 100 * (1 - 8 / PI ** 2), [r`Daya totalnya adalah rata-rata $v^2 = 100\sin^2$, yaitu 50. Daya komponen DC adalah $a_0^2 = \frac{400}{\pi^2} = 40.5$.

Menurut teorema Parseval sisanya ada di harmonik-harmoniknya: $1 - \frac{400}{50\pi^2} = 1 - \frac8{\pi^2} = 18.9\%$. Kita tidak perlu menjumlahkan satu harmonik pun.`, r`The total power is the mean of $v^2 = 100\sin^2$, which is 50. The power of the DC component is $a_0^2 = \frac{400}{\pi^2} = 40.5$.

By Parseval’s theorem the rest is in the harmonics: $1 - \frac{400}{50\pi^2} = 1 - \frac8{\pi^2} = 18.9\%$. We need not sum a single harmonic.`]),
    part([r`$v(t)$ melewati filter RC. Hitung amplitudo riak 100 Hz di keluaran filter.`, r`$v(t)$ passes through the RC filter. Compute the amplitude of the 100 Hz ripple at the output of the filter.`], 'V', 40 / (3 * PI) / sqrt(1 + (4 * PI) ** 2), [r`Di 100 Hz $\omega\tau = 200\pi\cdot0.02 = 12.57$, jadi penguatannya $\frac{1}{\sqrt{1+158}} = 0.0793$.

Riaknya $4.244\cdot0.0793 = 0.337$ V, di atas tegangan DC 6.37 V yang lewat tanpa berubah.`, r`At 100 Hz $\omega\tau = 200\pi\cdot0.02 = 12.57$, so the gain is $\frac{1}{\sqrt{1+158}} = 0.0793$.

The ripple is $4.244\cdot0.0793 = 0.337$ V, on top of the DC voltage of 6.37 V that passes unchanged.`]),
    part([r`Di keluaran filter juga ada riak 200 Hz. Berapa perbandingan amplitudonya terhadap riak 100 Hz, $\frac{V_{200}}{V_{100}}$?`, r`The output of the filter also contains ripple at 200 Hz. What is the ratio of its amplitude to that of the 100 Hz ripple, $\frac{V_{200}}{V_{100}}$?`], '', 0.2 * sqrt((1 + (4 * PI) ** 2) / (1 + (8 * PI) ** 2)), [r`Di masukan filter perbandingannya $\left|\frac{a_2}{a_1}\right| = \frac{1/15}{1/3} = 0.2$.

Di frekuensi yang dua kali lebih tinggi penguatan filternya hampir separuh, jadi perbandingannya menjadi 0.100. Karena itu perkiraan riak cukup memakai harmonik yang pertama.`, r`At the input of the filter the ratio is $\left|\frac{a_2}{a_1}\right| = \frac{1/15}{1/3} = 0.2$.

At twice the frequency the gain of the filter is almost halved, so the ratio becomes 0.100. That is why an estimate of the ripple needs only the first harmonic.`])),

  exam('ss-lorentz', 'transformasi-fourier', 35, ['Integral tanpa integral', 'Integrals without integrating'],
    [r`Transformasi Fourier dari $x(t)$ adalah $X(j\omega) = \int_{-\infty}^{\infty}x(t)e^{-j\omega t}dt$, dan kebalikannya $x(t) = \frac1{2\pi}\int_{-\infty}^{\infty}X(j\omega)e^{j\omega t}d\omega$. Tanda $\leftrightarrow$ menghubungkan sebuah sinyal dengan transformasinya.

Di soal ini kita memakai pasangan $x(t) = e^{-|t|} \leftrightarrow X(j\omega) = \frac{2}{1+\omega^2}$. Bentuk $\frac2{1+\omega^2}$ disebut kurva Lorentz, dan ia muncul di setiap resonansi. $t$ dalam detik, dan $\omega$ dalam radian per detik.

Integral yang memuat kurva Lorentz sering sulit dihitung dengan antiturunan. Selesaikan semua bagian berikut hanya dengan sifat-sifat transformasi Fourier:

| Sifat | Rumus |
| Parseval | $\int\lvert x\rvert^2dt = \frac1{2\pi}\int\lvert X\rvert^2d\omega$ |
| Konvolusi | $x*y \leftrightarrow XY$ |
| Dualitas | $X(jt) \leftrightarrow 2\pi x(-\omega)$ |`, r`The Fourier transform of $x(t)$ is $X(j\omega) = \int_{-\infty}^{\infty}x(t)e^{-j\omega t}dt$, and its inverse is $x(t) = \frac1{2\pi}\int_{-\infty}^{\infty}X(j\omega)e^{j\omega t}d\omega$. The sign $\leftrightarrow$ links a signal with its transform.

In this problem we use the pair $x(t) = e^{-|t|} \leftrightarrow X(j\omega) = \frac{2}{1+\omega^2}$. The shape $\frac2{1+\omega^2}$ is called a Lorentz curve, and it appears in every resonance. $t$ is in seconds, and $\omega$ in radians per second.

Integrals that contain a Lorentz curve are often hard to do with an antiderivative. Solve all of the following parts using only the properties of the Fourier transform:

| Property | Formula |
| Parseval | $\int\lvert x\rvert^2dt = \frac1{2\pi}\int\lvert X\rvert^2d\omega$ |
| Convolution | $x*y \leftrightarrow XY$ |
| Duality | $X(jt) \leftrightarrow 2\pi x(-\omega)$ |`], {},
    [r`Untuk bagian ketiga, tunjukkan dulu bahwa $(x*x)(t) = (1+|t|)e^{-|t|}$.`, r`For the third part, first show that $(x*x)(t) = (1+|t|)e^{-|t|}$.`],
    part([r`Di frekuensi $\omega>0$ berapa $X(j\omega)$ tinggal 1% dari nilai puncaknya?`, r`At what frequency $\omega>0$ has $X(j\omega)$ fallen to 1% of its peak value?`], 'rad/s', sqrt(99), [r`Puncaknya $X(0)=2$. Kita membutuhkan $\frac1{1+\omega^2} = 0.01$, jadi $1 + \omega^2 = 100$ dan $\omega = \sqrt{99} = 9.95$ rad/s.`, r`The peak is $X(0)=2$. We need $\frac1{1+\omega^2} = 0.01$, so $1 + \omega^2 = 100$ and $\omega = \sqrt{99} = 9.95$ rad/s.`]),
    part([r`Hitung $\displaystyle\int_{-\infty}^{\infty}\frac{d\omega}{(1+\omega^2)^2}$.`, r`Compute $\displaystyle\int_{-\infty}^{\infty}\frac{d\omega}{(1+\omega^2)^2}$.`], '', PI / 2, [r`Energi $x$ mudah dihitung di waktu: $\int e^{-2|t|}dt = 1$. Menurut Parseval energi itu sama dengan $\frac{1}{2\pi}\int\frac{4}{(1+\omega^2)^2}d\omega$.

Jadi integral yang dicari $\frac{2\pi}4 = \frac\pi2$.`, r`The energy of $x$ is easy to compute in time: $\int e^{-2|t|}dt = 1$. By Parseval that energy equals $\frac{1}{2\pi}\int\frac{4}{(1+\omega^2)^2}d\omega$.

So the integral is $\frac{2\pi}4 = \frac\pi2$.`]),
    part([r`Hitung $\displaystyle\int_{-\infty}^{\infty}\frac{\cos2\omega}{(1+\omega^2)^2}d\omega$.`, r`Compute $\displaystyle\int_{-\infty}^{\infty}\frac{\cos2\omega}{(1+\omega^2)^2}d\omega$.`], '', (3 * PI / 2) * exp(-2), [r`$X^2 = \frac4{(1+\omega^2)^2}$ adalah transformasi dari $x*x$. Untuk $t>0$ konvolusi itu $\int e^{-|\tau|}e^{-|t-\tau|}d\tau = te^{-t} + 2\cdot\tfrac12e^{-t}$, jadi $(x*x)(t) = (1+|t|)e^{-|t|}$.

Transformasi baliknya di $t=2$: $\frac1{2\pi}\int X^2\cos2\omega\,d\omega = 3e^{-2}$. Bagian sinusnya nol, karena $X^2$ genap.

Integral yang dicari jadi $\frac{2\pi}4\cdot3e^{-2} = \frac{3\pi}2e^{-2} = 0.638$.`, r`$X^2 = \frac4{(1+\omega^2)^2}$ is the transform of $x*x$. For $t>0$ that convolution is $\int e^{-|\tau|}e^{-|t-\tau|}d\tau = te^{-t} + 2\cdot\tfrac12e^{-t}$, so $(x*x)(t) = (1+|t|)e^{-|t|}$.

Its inverse transform at $t=2$ is $\frac1{2\pi}\int X^2\cos2\omega\,d\omega = 3e^{-2}$. The sine part is zero, because $X^2$ is even.

The integral is therefore $\frac{2\pi}4\cdot3e^{-2} = \frac{3\pi}2e^{-2} = 0.638$.`]),
    part([r`Sekarang kurva Lorentz itu adalah sinyalnya sendiri, $y(t) = \frac{2}{1+t^2}$. Hitung transformasi Fouriernya di $\omega = 1.5$ rad/s.`, r`Now the Lorentz curve is the signal itself, $y(t) = \frac{2}{1+t^2}$. Compute its Fourier transform at $\omega = 1.5$ rad/s.`], '', 2 * PI * exp(-1.5), [r`$y(t) = X(jt)$. Menurut dualitas transformasinya $2\pi x(-\omega) = 2\pi e^{-|\omega|}$.

Di $\omega=1.5$ nilainya $2\pi e^{-1.5} = 1.402$.`, r`$y(t) = X(jt)$. By duality its transform is $2\pi x(-\omega) = 2\pi e^{-|\omega|}$.

At $\omega=1.5$ this is $2\pi e^{-1.5} = 1.402$.`])),


  exam('ss-trapesium', 'sifat-fourier', 30, ['Pulsa trapesium', 'A trapezoidal pulse'],
    [r`$x(t)$ genap: tinggi 1 untuk $|t| \le 1$ s, turun lurus ke 0 di $|t| = 2$ s. Pulsa clock sungguhan berbentuk begini.`, r`$x(t)$ is even: height 1 for $|t| \le 1$ s, falling in a straight line to 0 at $|t| = 2$ s. Real clock pulses look like this.`], {},
    [r`Trapesium adalah konvolusi dua pulsa dengan lebar 3 dan 1.`, r`A trapezoid is the convolution of two pulses of widths 3 and 1.`],
    part([r`$X(0)$?`, r`$X(0)$?`], '', 3, [r`Luasnya: $2 + 1 = 3$.`, r`Its area: $2 + 1 = 3$.`]),
    part([r`Frekuensi nol pertamanya, dalam hertz?`, r`The first zero, in hertz?`], 'Hz', 1 / 3, [r`$X = \frac{\sin3\pi f}{\pi f}\cdot\frac{\sin\pi f}{\pi f}$. Pulsa yang lebar habis lebih dulu, di $f = \tfrac13$ Hz.`, r`$X = \frac{\sin3\pi f}{\pi f}\cdot\frac{\sin\pi f}{\pi f}$. The wide pulse vanishes first, at $f = \tfrac13$ Hz.`]),
    part([r`$|X|$ di 0.5 Hz?`, r`$|X|$ at 0.5 Hz?`], '', 4 / PI ** 2, [r`$\left|\frac{\sin1.5\pi}{\pi/2}\right|\cdot\frac{\sin(\pi/2)}{\pi/2} = \frac{4}{\pi^2} = 0.405$.`, r`$\left|\frac{\sin1.5\pi}{\pi/2}\right|\cdot\frac{\sin(\pi/2)}{\pi/2} = \frac{4}{\pi^2} = 0.405$.`]),
    part([r`$\displaystyle\int_{-\infty}^{\infty}\omega^2|X(j\omega)|^2d\omega$?`, r`$\displaystyle\int_{-\infty}^{\infty}\omega^2|X(j\omega)|^2d\omega$?`], '', 4 * PI, [r`$j\omega X$ adalah transformasi $x'$, yang bernilai $\pm1$ di dua selang sepanjang 1. Parseval: $2\pi\cdot2 = 4\pi$. Untuk pulsa kotak integral ini tak hingga: sisi tegak itu yang mahal.`, r`$j\omega X$ is the transform of $x'$, which is $\pm1$ on two intervals of length 1. Parseval: $2\pi\cdot2 = 4\pi$. For a rectangular pulse this integral is infinite: vertical edges are what cost bandwidth.`]),
    part([r`$y(t) = x(t)\cos(10\pi t)$. Berapa $Y$ di 5 Hz?`, r`$y(t) = x(t)\cos(10\pi t)$. What is $Y$ at 5 Hz?`], '', 1.5, [r`$Y(f) = \tfrac12X(f-5) + \tfrac12X(f+5)$. Di 5 Hz: $\tfrac12X(0) + \tfrac12X(10)$, dan $X(10) = 0$. Hasilnya 1.5.`, r`$Y(f) = \tfrac12X(f-5) + \tfrac12X(f+5)$. At 5 Hz: $\tfrac12X(0) + \tfrac12X(10)$, and $X(10) = 0$. The result is 1.5.`])),

  exam('ss-rata-rata', 'fourier-diskrit', 25, ['Rata-rata lima titik', 'The five-point average'],
    [r`$y[n] = \tfrac15\left(x[n] + x[n-1] + \dots + x[n-4]\right)$.`, r`$y[n] = \tfrac15\left(x[n] + x[n-1] + \dots + x[n-4]\right)$.`], {},
    [r`$H(e^{j\omega}) = e^{-j2\omega}\,\frac{\sin(5\omega/2)}{5\sin(\omega/2)}$.`, r`$H(e^{j\omega}) = e^{-j2\omega}\,\frac{\sin(5\omega/2)}{5\sin(\omega/2)}$.`],
    part([r`Frekuensi positif terkecil yang dihapus total?`, r`The lowest positive frequency removed completely?`], 'rad', 2 * PI / 5, [r`$\frac{5\omega}{2} = \pi$, jadi $\omega = \frac{2\pi}{5} = 1.257$ rad/sampel: satu periode tepat lima sampel, dan rata-ratanya nol.`, r`$\frac{5\omega}{2} = \pi$, so $\omega = \frac{2\pi}{5} = 1.257$ rad/sample: exactly one period in five samples, with mean zero.`]),
    part([r`$|H|$ di $\omega = \pi$?`, r`$|H|$ at $\omega = \pi$?`], '', 0.2, [r`$\tfrac15|1 - 1 + 1 - 1 + 1| = \tfrac15$. Rata-rata bergerak adalah low-pass yang buruk.`, r`$\tfrac15|1 - 1 + 1 - 1 + 1| = \tfrac15$. A moving average is a poor low-pass.`]),
    part([r`Berapa sampel tundanya untuk semua frekuensi di pita lolos?`, r`By how many samples does it delay every passband frequency?`], '', 2, [r`Fasenya $-2\omega$: lurus, jadi tundanya 2 sampel. Itu akibat simetri $h$ di sekitar $n = 2$.`, r`Its phase is $-2\omega$: a straight line, so the delay is 2 samples. This follows from the symmetry of $h$ about $n = 2$.`]),
    part([r`Masukan $\cos(\pi n/4)$. Amplitudo keluarannya?`, r`Input $\cos(\pi n/4)$. The output amplitude?`], '', sin(5 * PI / 8) / (5 * sin(PI / 8)), [r`$\frac{\sin(5\pi/8)}{5\sin(\pi/8)} = \frac{0.9239}{1.9134} = 0.483$.`, r`$\frac{\sin(5\pi/8)}{5\sin(\pi/8)} = \frac{0.9239}{1.9134} = 0.483$.`]),
    part([r`Masukan derau putih dengan daya 3. Daya keluarannya?`, r`Input: white noise of power 3. The output power?`], '', 0.6, [r`$3\cdot\frac{1}{2\pi}\int|H|^2d\omega = 3\sum h^2 = 3\cdot5\cdot\tfrac{1}{25} = 0.6$. Merata-ratakan $N$ sampel menurunkan daya derau $N$ kali.`, r`$3\cdot\frac{1}{2\pi}\int|H|^2d\omega = 3\sum h^2 = 3\cdot5\cdot\tfrac{1}{25} = 0.6$. Averaging $N$ samples cuts noise power by a factor $N$.`])),
];

const APPLIED = [
  exam('ss-tangga-ideal', 'filter-ideal', 30, ['Harga ketajaman', 'The price of sharpness'],
    [r`Tangga 5 V masuk ke low-pass ideal (fase nol) dengan $f_c = 1$ kHz. $\mathrm{Si}(\pi) = 1.8519$.`, r`A 5 V step enters an ideal zero-phase low-pass with $f_c = 1$ kHz. $\mathrm{Si}(\pi) = 1.8519$.`], {},
    [r`Respons tangganya $\tfrac12 + \tfrac1\pi\mathrm{Si}(\omega_ct)$. Lebar pita derau: $\int_0^\infty|H(f)|^2df$.`, r`The step response is $\tfrac12 + \tfrac1\pi\mathrm{Si}(\omega_ct)$. Noise bandwidth: $\int_0^\infty|H(f)|^2df$.`],
    part([r`Tegangan puncak keluarannya?`, r`The peak output voltage?`], 'V', 5 * (0.5 + Si(PI) / PI), [r`$\mathrm{Si}$ terbesar di $\pi$: $5\left(0.5 + \frac{1.8519}{\pi}\right) = 5.447$ V. Lonjakan 8.9% ini nggak bergantung pada $f_c$.`, r`$\mathrm{Si}$ is largest at $\pi$: $5\left(0.5 + \frac{1.8519}{\pi}\right) = 5.447$ V. This 8.9% overshoot does not depend on $f_c$.`]),
    part([r`Berapa lama setelah tangganya puncak itu terjadi?`, r`How long after the step does that peak occur?`], 's', 0.5e-3, [r`$\omega_ct = \pi$, jadi $t = \frac{1}{2f_c} = 0.5$ ms.`, r`$\omega_ct = \pi$, so $t = \frac{1}{2f_c} = 0.5$ ms.`]),
    part([r`Berapa keluarannya 0.5 ms **sebelum** tangganya datang?`, r`What is the output 0.5 ms **before** the step arrives?`], 'V', 5 * (0.5 - Si(PI) / PI), [r`$5\left(0.5 - \frac{1.8519}{\pi}\right) = -0.447$ V. Keluarannya bereaksi sebelum ada masukan, jadi filternya nggak kausal.`, r`$5\left(0.5 - \frac{1.8519}{\pi}\right) = -0.447$ V. The output reacts before there is any input, so the filter is not causal.`]),
    part([r`Filter RC orde satu dengan $f_c = 1$ kHz meloloskan derau putih sebanyak filter ideal selebar berapa?`, r`A first-order RC filter with $f_c = 1$ kHz passes as much white noise as an ideal filter of what width?`], 'Hz', 500 * PI, [r`$\int_0^\infty\frac{df}{1+(f/f_c)^2} = \frac\pi2f_c = 1571$ Hz.`, r`$\int_0^\infty\frac{df}{1+(f/f_c)^2} = \frac\pi2f_c = 1571$ Hz.`]),
    part([r`Dan Butterworth orde dua dengan $f_c$ yang sama?`, r`And a second-order Butterworth with the same $f_c$?`], 'Hz', 1000 * PI / (2 * sqrt(2)), [r`$\int_0^\infty\frac{df}{1+(f/f_c)^{4}} = \frac{\pi/4}{\sin(\pi/4)}f_c = 1111$ Hz. Satu orde lagi sudah memotong kelebihan derau dari 57% jadi 11%.`, r`$\int_0^\infty\frac{df}{1+(f/f_c)^{4}} = \frac{\pi/4}{\sin(\pi/4)}f_c = 1111$ Hz. One more order already cuts the excess noise from 57% to 11%.`])),

  exam('ss-pemancar', 'modulasi', 30, ['Pemancar AM', 'An AM transmitter'],
    [r`$s(t) = 10\,(1 + 0.8\cos2\pi f_mt)\cos2\pi f_ct$ V pada beban 50 Ω, dengan $f_m = 2$ kHz dan $f_c = 100$ kHz.`, r`$s(t) = 10\,(1 + 0.8\cos2\pi f_mt)\cos2\pi f_ct$ V across 50 Ω, with $f_m = 2$ kHz and $f_c = 100$ kHz.`], {},
    [r`Uraikan jadi tiga sinus: pembawa dan dua pita sisi.`, r`Split it into three sinusoids: the carrier and two sidebands.`],
    part([r`Amplitudo komponen 102 kHz?`, r`The amplitude of the 102 kHz component?`], 'V', 4, [r`$10\cdot0.8\cdot\tfrac12 = 4$ V, sama dengan yang di 98 kHz.`, r`$10\cdot0.8\cdot\tfrac12 = 4$ V, the same as at 98 kHz.`]),
    part([r`Daya rata-rata total di beban?`, r`Total average power in the load?`], 'W', 1.32, [r`$\frac{1}{2\cdot50}(10^2 + 4^2 + 4^2) = 1.32$ W.`, r`$\frac{1}{2\cdot50}(10^2 + 4^2 + 4^2) = 1.32$ W.`]),
    part([r`Berapa persen yang membawa informasi?`, r`What percentage carries information?`], '%', 3200 / 132, [r`$\frac{32}{132} = 24.2\%$. Bahkan di $m = 1$ paling banyak sepertiga.`, r`$\frac{32}{132} = 24.2\%$. Even at $m = 1$ it is at most a third.`]),
    part([r`Penerima sinkron mengalikan dengan $2\cos(2\pi f_ct + 30°)$ lalu low-pass. Berapa amplitudo nada 2 kHz-nya?`, r`A synchronous receiver multiplies by $2\cos(2\pi f_ct + 30°)$ and low-passes. What is the amplitude of the 2 kHz tone?`], 'V', 8 * cos(30 * deg), [r`Galat fase mengalikan dengan $\cos30°$: $8\cdot0.866 = 6.93$ V.`, r`The phase error multiplies by $\cos30°$: $8\cdot0.866 = 6.93$ V.`]),
    part([r`Pemancar lain mengirim DSB tanpa pembawa. Osilator penerima meleset 50 Hz, dan awalnya sefase. Kapan suaranya hilang pertama kali?`, r`Another transmitter sends DSB without a carrier. The receiver's oscillator is off by 50 Hz and starts in phase. When does the sound first vanish?`], 's', 5e-3, [r`Keluarannya dikalikan $\cos(2\pi\cdot50t)$, yang nol di $t = \frac{1}{4\cdot50} = 5$ ms. Suaranya bergetar 100 kali per detik.`, r`The output is multiplied by $\cos(2\pi\cdot50t)$, which is zero at $t = \frac{1}{4\cdot50} = 5$ ms. The sound flutters 100 times a second.`])),

  exam('ss-lipatan', 'sampling', 30, ['Dua nada, satu alias', 'Two tones, one alias'],
    [r`$x(t) = 2\cos(2\pi\cdot3000t) + \cos(2\pi\cdot13000t + 60°)$.`, r`$x(t) = 2\cos(2\pi\cdot3000t) + \cos(2\pi\cdot13000t + 60°)$.`], {},
    [r`Untuk sinyal pita, $f_s$ yang sah memenuhi $\frac{2f_H}{n} \le f_s \le \frac{2f_L}{n-1}$.`, r`For a band-pass signal, valid $f_s$ satisfy $\frac{2f_H}{n} \le f_s \le \frac{2f_L}{n-1}$.`],
    part([r`Laju sampling yang harus dilampaui supaya $x$ bisa dipulihkan?`, r`What sampling rate must be exceeded to recover $x$?`], 'Hz', 26000, [r`Dua kali frekuensi tertinggi: 26 kHz.`, r`Twice the highest frequency: 26 kHz.`]),
    part([r`Disampel di 10 kHz. Nada 13 kHz muncul di frekuensi berapa?`, r`Sampled at 10 kHz. Where does the 13 kHz tone show up?`], 'Hz', 3000, [r`$13 - 10 = 3$ kHz.`, r`$13 - 10 = 3$ kHz.`]),
    part([r`Setelah rekonstruksi ideal, berapa amplitudo nada 3 kHz-nya?`, r`After ideal reconstruction, what is the amplitude of the 3 kHz tone?`], '', sqrt(7), [r`Aliasnya ikut membawa fase: $|2 + e^{j60°}| = \sqrt{4 + 2 + 1} = \sqrt7 = 2.65$. Nggak ada filter yang bisa memisahkannya lagi.`, r`The alias keeps its phase: $|2 + e^{j60°}| = \sqrt{4 + 2 + 1} = \sqrt7 = 2.65$. No filter can separate them again.`]),
    part([r`Filter RC orde satu dengan $f_c = 4$ kHz dipasang sebelum sampler. Berapa dB penguatannya di 13 kHz?`, r`A first-order RC filter with $f_c = 4$ kHz is placed before the sampler. What is its gain in dB at 13 kHz?`], 'dB', -10 * log10(1 + (13 / 4) ** 2), [r`$-10\log_{10}(1 + 3.25^2) = -10.6$ dB. Masih jauh dari cukup, jadi orang memilih $f_s$ lebih tinggi.`, r`$-10\log_{10}(1 + 3.25^2) = -10.6$ dB. Far from enough, which is why people choose a higher $f_s$.`]),
    part([r`Sinyal lain hanya mengisi 22 sampai 27 kHz. Laju sampling terkecil tanpa aliasing?`, r`Another signal occupies only 22 to 27 kHz. The lowest sampling rate without aliasing?`], 'Hz', 10800, [r`$n = \lfloor f_H/B\rfloor = \lfloor5.4\rfloor = 5$, jadi $f_s = \frac{2\cdot27}{5} = 10.8$ kHz. Batas atas $\frac{44}{4} = 11$ kHz, jadi jendelanya sempit.`, r`$n = \lfloor f_H/B\rfloor = \lfloor5.4\rfloor = 5$, so $f_s = \frac{2\cdot27}{5} = 10.8$ kHz. The upper limit is $\frac{44}{4} = 11$ kHz, so the window is narrow.`])),

  exam('ss-dac', 'rekonstruksi', 30, ['Dari sampel ke suara', 'From samples to sound'],
    [r`Sistem audio dengan $f_s = 8$ kHz. DAC-nya menahan tiap nilai selama satu periode sampel (zero-order hold).`, r`An audio system with $f_s = 8$ kHz. Its DAC holds each value for one sample period (zero-order hold).`], {},
    [r`Penguatan hold: $\left|\frac{\sin(\pi f/f_s)}{\pi f/f_s}\right|$. Tunda $\Delta$ sampel punya $h[n] = \frac{\sin\pi(n-\Delta)}{\pi(n-\Delta)}$.`, r`Gain of the hold: $\left|\frac{\sin(\pi f/f_s)}{\pi f/f_s}\right|$. A delay of $\Delta$ samples has $h[n] = \frac{\sin\pi(n-\Delta)}{\pi(n-\Delta)}$.`],
    part([r`Berapa dB penguatan hold di 3 kHz?`, r`What is the gain of the hold at 3 kHz, in dB?`], 'dB', 20 * log10(sin(3 * PI / 8) / (3 * PI / 8)), [r`$20\log_{10}\frac{\sin(0.375\pi)}{0.375\pi} = 20\log_{10}0.784 = -2.11$ dB.`, r`$20\log_{10}\frac{\sin(0.375\pi)}{0.375\pi} = 20\log_{10}0.784 = -2.11$ dB.`]),
    part([r`Nada 3 kHz juga menghasilkan bayangan di 5 kHz. Berapa amplitudonya dibanding nada 3 kHz di keluaran DAC?`, r`The 3 kHz tone also produces an image at 5 kHz. What is its amplitude relative to the 3 kHz tone at the DAC output?`], '', 0.6, [r`$\sin\frac{5\pi}{8} = \sin\frac{3\pi}{8}$, jadi yang tersisa hanya penyebutnya: $\frac35$. Karena itu DAC butuh filter setelahnya.`, r`$\sin\frac{5\pi}{8} = \sin\frac{3\pi}{8}$, so only the denominators differ: $\frac35$. That is why a DAC needs a filter after it.`]),
    part([r`Kamu butuh tunda setengah sampel. Berapa $h[2]$ filter idealnya?`, r`You need a delay of half a sample. What is $h[2]$ of the ideal filter?`], '', -2 / (3 * PI), [r`$\frac{\sin1.5\pi}{1.5\pi} = -\frac{2}{3\pi} = -0.212$. Panjangnya tak hingga walaupun cuma menunda 62.5 µs.`, r`$\frac{\sin1.5\pi}{1.5\pi} = -\frac{2}{3\pi} = -0.212$. It is infinitely long even though it delays by only 62.5 µs.`]),
    part([r`$y[n] = \tfrac12(x[n] + x[n-1])$ dipakai di antara ADC dan DAC ideal. Di berapa hertz penguatannya $-3$ dB?`, r`$y[n] = \tfrac12(x[n] + x[n-1])$ sits between an ideal ADC and DAC. At how many hertz is its gain $-3$ dB?`], 'Hz', 2000, [r`$|H| = \cos(\omega/2) = \frac{1}{\sqrt2}$ di $\omega = \frac\pi2$, yaitu $\frac{f_s}{4} = 2$ kHz. Ganti $f_s$ dan filter analognya ikut bergeser.`, r`$|H| = \cos(\omega/2) = \frac{1}{\sqrt2}$ at $\omega = \frac\pi2$, that is, $\frac{f_s}{4} = 2$ kHz. Change $f_s$ and the analogue filter moves with it.`]),
    part([r`Turunan dihitung dengan $\frac{x[n+1]-x[n-1]}{2T}$. Untuk nada 1 kHz, berapa hasilnya dibanding turunan yang benar?`, r`A derivative is computed as $\frac{x[n+1]-x[n-1]}{2T}$. For a 1 kHz tone, how does the result compare with the true derivative (as a ratio)?`], '', sin(PI / 4) / (PI / 4), [r`$\frac{j\sin\omega/T}{j\omega/T} = \frac{\sin(\pi/4)}{\pi/4} = 0.900$. Di 4 kHz hasilnya nol.`, r`$\frac{j\sin\omega/T}{j\omega/T} = \frac{\sin(\pi/4)}{\pi/4} = 0.900$. At 4 kHz the result is zero.`])),
];

const LAPLACE = [
  exam('ss-roc', 'laplace-dua-sisi', 30, ['Kausal atau stabil', 'Causal or stable'],
    [r`$H(s) = \frac{s+4}{(s+1)(s-2)}$.`, r`$H(s) = \frac{s+4}{(s+1)(s-2)}$.`], {},
    [r`Pecahan parsial sekali, lalu pilih arah tiap suku dari ROC-nya.`, r`Do partial fractions once, then pick each term's direction from the ROC.`],
    part([r`Sistem **stabil**: $h(1)$?`, r`The **stable** system: $h(1)$?`], '', -exp(-1), [r`$H = \frac{-1}{s+1} + \frac{2}{s-2}$. ROC $-1 < \mathrm{Re}\{s\} < 2$: $h = -e^{-t}u(t) - 2e^{2t}u(-t)$. Di $t = 1$: $-e^{-1}$.`, r`$H = \frac{-1}{s+1} + \frac{2}{s-2}$. ROC $-1 < \mathrm{Re}\{s\} < 2$: $h = -e^{-t}u(t) - 2e^{2t}u(-t)$. At $t = 1$: $-e^{-1}$.`]),
    part([r`Sistem stabil: $h(-1)$?`, r`The stable system: $h(-1)$?`], '', -2 * exp(-2), [r`$-2e^{-2} = -0.271$. Ada respons sebelum impulsnya.`, r`$-2e^{-2} = -0.271$. It responds before the impulse.`]),
    part([r`Sistem **kausal**: $h(1)$?`, r`The **causal** system: $h(1)$?`], '', 2 * exp(2) - exp(-1), [r`$h = (2e^{2t} - e^{-t})u(t)$, di 1: 14.41.`, r`$h = (2e^{2t} - e^{-t})u(t)$, at 1: 14.41.`]),
    part([r`Sistem stabil dengan masukan $u(t)$: berapa keluarannya setelah lama?`, r`The stable system with input $u(t)$: what is the output after a long time?`], '', -2, [r`$H(0) = \frac{4}{-2} = -2$. Cek: $\int h = -1 - 1 = -2$ ✓.`, r`$H(0) = \frac{4}{-2} = -2$. Check: $\int h = -1 - 1 = -2$ ✓.`]),
    part([r`$|H(j2)|$?`, r`$|H(j2)|$?`], '', sqrt(0.5), [r`Jarak ke nol $\sqrt{20}$, ke kutub $\sqrt5$ dan $\sqrt8$: $\frac{\sqrt{20}}{\sqrt{40}} = 0.707$.`, r`Distance to the zero $\sqrt{20}$, to the poles $\sqrt5$ and $\sqrt8$: $\frac{\sqrt{20}}{\sqrt{40}} = 0.707$.`])),

  exam('ss-resonator', 'transformasi-z', 35, ['Resonator digital', 'A digital resonator'],
    [r`$y[n] = 0.9y[n-1] - 0.81y[n-2] + x[n]$, dengan $f_s = 8$ kHz.`, r`$y[n] = 0.9y[n-1] - 0.81y[n-2] + x[n]$, with $f_s = 8$ kHz.`], {},
    [r`Kutubnya $0.9e^{\pm j\pi/3}$. Untuk energi, hitung residu $\frac{H(z)H(1/z)}{z}$ di dalam lingkaran satuan.`, r`The poles are $0.9e^{\pm j\pi/3}$. For the energy, take the residues of $\frac{H(z)H(1/z)}{z}$ inside the unit circle.`],
    part([r`$h[10]$?`, r`$h[10]$?`], '', -(0.9 ** 10), [r`$h[n] = 0.9^n\frac{\sin((n+1)\pi/3)}{\sin(\pi/3)}$. $\sin\frac{11\pi}{3} = -\sin\frac\pi3$, jadi $-0.9^{10} = -0.349$.`, r`$h[n] = 0.9^n\frac{\sin((n+1)\pi/3)}{\sin(\pi/3)}$. $\sin\frac{11\pi}{3} = -\sin\frac\pi3$, so $-0.9^{10} = -0.349$.`]),
    part([r`Penguatan di DC?`, r`The gain at DC?`], '', 1 / 0.91, [r`$H(1) = \frac{1}{1-0.9+0.81} = 1.10$.`, r`$H(1) = \frac{1}{1-0.9+0.81} = 1.10$.`]),
    part([r`Penguatan di frekuensi sudut kutubnya, $\omega = \pi/3$?`, r`The gain at the pole angle, $\omega = \pi/3$?`], '', 10 / sqrt(2.71), [r`Jarak ke kutub dekat 0.1, ke konjugatnya $|1 - 0.9e^{-j2\pi/3}| = \sqrt{1+0.9+0.81} = 1.646$. $\frac{1}{0.1646} = 6.07$.`, r`Distance to the near pole 0.1, to its conjugate $|1 - 0.9e^{-j2\pi/3}| = \sqrt{1+0.9+0.81} = 1.646$. $\frac{1}{0.1646} = 6.07$.`]),
    part([r`$\sum_n h^2[n]$?`, r`$\sum_n h^2[n]$?`], '', 1.81 / (0.19 * (1.81 ** 2 - 0.81)), [r`Untuk penyebut $1 + a_1z^{-1} + a_2z^{-2}$ residunya menjumlah jadi $\frac{1+a_2}{(1-a_2)\left((1+a_2)^2 - a_1^2\right)} = \frac{1.81}{0.19\cdot2.4661} = 3.86$. Ini penguatan daya derau pembulatan di filter.`, r`For the denominator $1 + a_1z^{-1} + a_2z^{-2}$ the residues add up to $\frac{1+a_2}{(1-a_2)\left((1+a_2)^2 - a_1^2\right)} = \frac{1.81}{0.19\cdot2.4661} = 3.86$. This is the power gain for round-off noise inside the filter.`]),
    part([r`Berapa lama sampai selubung dengungnya turun jadi $1/e$?`, r`How long until the ringing envelope falls to $1/e$?`], 's', 1 / (8000 * log(1 / 0.9)), [r`$0.9^n = e^{-1}$ di $n = 9.49$ sampel, yaitu 1.19 ms.`, r`$0.9^n = e^{-1}$ at $n = 9.49$ samples, that is, 1.19 ms.`])),

  exam('ss-spesifikasi', 'butterworth', 35, ['Dari spesifikasi ke orde', 'From specification to order'],
    [r`Low-pass Butterworth: redaman paling besar 0.5 dB sampai 3 kHz, minimal 40 dB mulai 12 kHz.`, r`A Butterworth low-pass: at most 0.5 dB of loss up to 3 kHz, at least 40 dB from 12 kHz.`], {},
    [r`Untuk versi digital, bandingkan $\tan(\pi f/f_s)$ kedua tepinya, bukan $f$.`, r`For the digital version, compare $\tan(\pi f/f_s)$ at the two edges, not $f$.`],
    part([r`Orde analog terkecil?`, r`The lowest analogue order?`], '', 5, [r`$N \ge \frac{\ln\frac{10^4-1}{10^{0.05}-1}}{2\ln4} = \frac{11.31}{2.773} = 4.08$, jadi 5.`, r`$N \ge \frac{\ln\frac{10^4-1}{10^{0.05}-1}}{2\ln4} = \frac{11.31}{2.773} = 4.08$, so 5.`], 0),
    part([r`$f_c$ kalau tepi pita lolosnya dipenuhi tepat?`, r`$f_c$ if the passband edge is met exactly?`], 'Hz', 3000 / (10 ** 0.05 - 1) ** 0.1, [r`$f_c = \frac{3000}{0.1220^{1/10}} = 3702$ Hz.`, r`$f_c = \frac{3000}{0.1220^{1/10}} = 3702$ Hz.`]),
    part([r`Redaman yang didapat di 12 kHz, dalam dB?`, r`The attenuation obtained at 12 kHz, in dB?`], 'dB', 10 * log10(1 + 4 ** 10 * (10 ** 0.05 - 1)), [r`$10\log_{10}\left(1 + 0.1220\cdot4^{10}\right) = 51.1$ dB: kelonggaran 11 dB dari pembulatan orde.`, r`$10\log_{10}\left(1 + 0.1220\cdot4^{10}\right) = 51.1$ dB: 11 dB to spare from rounding up the order.`]),
    part([r`$Q$ terbesar di antara bagian orde duanya?`, r`The largest $Q$ among its second-order sections?`], '', 1 / (2 * cos(72 * deg)), [r`Kutub di $180°$, $\pm144°$, $\pm108°$. Yang paling dekat sumbu: $\frac{1}{2\cos72°} = 1.618$. Rasio emas, kebetulan yang manis.`, r`Poles at $180°$, $\pm144°$, $\pm108°$. The one nearest the axis: $\frac{1}{2\cos72°} = 1.618$. The golden ratio, a sweet coincidence.`]),
    part([r`Orde terkecil kalau dibuat digital dengan bilinear di $f_s = 32$ kHz?`, r`The lowest order if it is made digital with the bilinear transform at $f_s = 32$ kHz?`], '', 3, [r`$\tan\frac{3\pi}{32} = 0.3033$ dan $\tan\frac{12\pi}{32} = 2.414$: rasionya 7.96, bukan 4. $N \ge \frac{11.31}{2\ln7.96} = 2.73$, jadi 3. Pelengkungan frekuensi kali ini membantu.`, r`$\tan\frac{3\pi}{32} = 0.3033$ and $\tan\frac{12\pi}{32} = 2.414$: the ratio is 7.96, not 4. $N \ge \frac{11.31}{2\ln7.96} = 2.73$, so 3. This time warping helps.`], 0)),

  exam('ss-motor', 'umpan-balik', 40, ['Pengatur posisi motor', 'A motor position controller'],
    [r`Motor dengan $P(s) = \frac{10}{s(s+5)}$ dari tegangan ke sudut, umpan balik satuan, dan pengendali $K$.`, r`A motor with $P(s) = \frac{10}{s(s+5)}$ from voltage to angle, unity feedback, and controller $K$.`], {},
    [r`Bandingkan penyebutnya dengan $s^2 + 2\zeta\omega_ns + \omega_n^2$. Tunda hanya menambah fase $-\omega T$.`, r`Match the denominator to $s^2 + 2\zeta\omega_ns + \omega_n^2$. A delay adds only the phase $-\omega T$.`],
    part([r`$K$ yang memberi $\zeta = \frac{1}{\sqrt2}$?`, r`The $K$ that gives $\zeta = \frac{1}{\sqrt2}$?`], '', 1.25, [r`$s^2 + 5s + 10K$: $\omega_n = \frac{5}{\sqrt2}$, jadi $10K = 12.5$.`, r`$s^2 + 5s + 10K$: $\omega_n = \frac{5}{\sqrt2}$, so $10K = 12.5$.`]),
    part([r`Dengan $K$ itu, berapa galat tunak saat mengikuti sudut yang naik 1 rad/s?`, r`With that $K$, what is the steady-state error when following an angle that rises at 1 rad/s?`], 'rad', 0.4, [r`$\lim sE = \lim\frac{s\cdot s^{-2}}{1+KP} = \frac{5}{10K} = 0.4$ rad. Untuk masukan tangga galatnya nol, karena $P$ sudah punya integrator.`, r`$\lim sE = \lim\frac{s\cdot s^{-2}}{1+KP} = \frac{5}{10K} = 0.4$ rad. For a step the error is zero, because $P$ already contains an integrator.`]),
    part([r`$K$ dinaikkan ke 10. Berapa persen lonjakannya?`, r`$K$ is raised to 10. What is the overshoot in percent?`], '%', 100 * exp((-PI * 0.25) / sqrt(1 - 0.0625)), [r`$\omega_n = 10$, $\zeta = 0.25$, jadi $e^{-\pi\zeta/\sqrt{1-\zeta^2}} = 44.4\%$.`, r`$\omega_n = 10$, $\zeta = 0.25$, so $e^{-\pi\zeta/\sqrt{1-\zeta^2}} = 44.4\%$.`]),
    part([r`Tetap $K = 10$, tapi tegangan motor juga dikurangi $K_t\theta'$. Berapa $K_t$ supaya $\zeta = \frac{1}{\sqrt2}$ lagi?`, r`Still $K = 10$, but the motor voltage is also reduced by $K_t\theta'$. What $K_t$ restores $\zeta = \frac{1}{\sqrt2}$?`], '', sqrt(2) - 0.5, [r`Penyebutnya $s^2 + (5+10K_t)s + 100$, jadi $5 + 10K_t = 10\sqrt2$ dan $K_t = 0.914$. Responsnya cepat dan lonjakannya kecil.`, r`The denominator is $s^2 + (5+10K_t)s + 100$, so $5 + 10K_t = 10\sqrt2$ and $K_t = 0.914$. The response is fast and the overshoot small.`]),
    part([r`Kembali ke $K$ dari bagian pertama. Berapa tunda terbesar di sensornya sebelum rangkaiannya nggak stabil?`, r`Back to the $K$ of the first part. What is the largest sensor delay before the loop becomes unstable?`], 's', (() => { const w = sqrt((sqrt(1250) - 25) / 2); return (PI / 2 - atan(w / 5)) / w; })(), [r`$|KP| = 1$: $\omega^2(\omega^2+25) = 12.5^2$, jadi $\omega = 2.275$ rad/s. Margin fasenya $90° - \arctan\frac{2.275}{5} = 65.5° = 1.144$ rad. $T = \frac{1.144}{2.275} = 0.503$ s.`, r`$|KP| = 1$: $\omega^2(\omega^2+25) = 12.5^2$, so $\omega = 2.275$ rad/s. The phase margin is $90° - \arctan\frac{2.275}{5} = 65.5° = 1.144$ rad. $T = \frac{1.144}{2.275} = 0.503$ s.`])),
];

const rootLC = sqrt(2e-3 * 5e-9);
const half = (f) => (PI * f * rootLC); // ω√(LC)/2
const OLYMPIAD = [
  exam('ss-kisi-lc', 'filter-ideal', 50, ['Gelombang di tangga LC', 'Waves on an LC ladder'],
    [r`Sebuah rantai yang tak berujung terdiri dari bagian-bagian yang sama. Setiap bagian punya satu induktor seri $L=2$ mH dan satu kapasitor $C=5$ nF ke tanah. Panjang satu bagian $A=1$ cm. Komponennya ideal, tanpa hambatan.

Gelombang sinus dengan frekuensi sudut $\omega$ merambat di sepanjang rantai itu. Tegangan semua kapasitor punya amplitudo yang sama, tetapi tegangan dua kapasitor yang bertetangga berbeda fase sebesar $\Phi$. Dengan fasor kita tulis $V_n=V_0e^{-jn\Phi}$ untuk kapasitor ke-$n$.

Di bab sinyal kita membahas sampel yang diskrit di waktu. Rantai ini diskrit di **ruang**: tegangannya hanya ada di titik $0,A,2A,\dots$. Karena itu ia juga punya batas seperti frekuensi Nyquist.`, r`An endless chain consists of equal sections. Each section has one series inductor $L=2$ mH and one capacitor $C=5$ nF to ground. The length of a section is $A=1$ cm. The components are ideal, without resistance.

A sine wave with the angular frequency $\omega$ travels along this chain. The voltages of all capacitors have the same amplitude, but the voltages of two neighbouring capacitors differ in phase by $\Phi$. With phasors we write $V_n=V_0e^{-jn\Phi}$ for the $n$-th capacitor.

In the signals chapters we treat samples that are discrete in time. This chain is discrete in **space**: its voltage exists only at the points $0,A,2A,\dots$. That is why it also has a limit like the Nyquist frequency.`],
    src(r`IPhO 1987 (Jena), soal 3 (ditulis ulang, dengan angka; (b), (d), dan (e) ditambahkan)`, 'https://martin.hi.is/raunvis/ipho_problems/ipho_1987_T3-P.pdf'),
    [r`Tulis hukum arus di kapasitor ke-$n$: $\frac{V_{n-1}-V_n}{j\omega L}+\frac{V_{n+1}-V_n}{j\omega L}=j\omega CV_n$. Masukkan $V_n=V_0e^{-jn\Phi}$.`, r`Write the current law at the $n$-th capacitor: $\frac{V_{n-1}-V_n}{j\omega L}+\frac{V_{n+1}-V_n}{j\omega L}=j\omega CV_n$. Insert $V_n=V_0e^{-jn\Phi}$.`],
    part([r`Cari $\Phi$ sebagai fungsi $\omega$. Berapa derajat $\Phi$ pada 50 kHz?`, r`Find $\Phi$ as a function of $\omega$. How many degrees is $\Phi$ at 50 kHz?`], '°', (2 * asin(half(50e3))) / deg, [r`Masukkan gelombangnya ke hukum arus dan bagi dengan $V_n$. Karena $e^{j\Phi}+e^{-j\Phi}=2\cos\Phi$, didapat

$$2\cos\Phi-2=-\omega^2LC$$

Pakai $1-\cos\Phi=2\sin^2\frac\Phi2$:

$$\sin\frac\Phi2=\frac{\omega\sqrt{LC}}2\quad\Rightarrow\quad\Phi=2\arcsin\frac{\omega\sqrt{LC}}2$$

Pada 50 kHz $\frac{\omega\sqrt{LC}}2=0.4967$, jadi $\Phi=59.6°$.`, r`Insert the wave into the current law and divide by $V_n$. Since $e^{j\Phi}+e^{-j\Phi}=2\cos\Phi$, we get

$$2\cos\Phi-2=-\omega^2LC$$

Use $1-\cos\Phi=2\sin^2\frac\Phi2$:

$$\sin\frac\Phi2=\frac{\omega\sqrt{LC}}2\quad\Rightarrow\quad\Phi=2\arcsin\frac{\omega\sqrt{LC}}2$$

At 50 kHz $\frac{\omega\sqrt{LC}}2=0.4967$, so $\Phi=59.6°$.`]),
    part([r`Berapa frekuensi tertinggi yang masih bisa merambat di rantai ini?`, r`What is the highest frequency that can still travel along this chain?`], 'Hz', 1 / (PI * rootLC), [r`Nilai sinus tidak bisa lebih dari 1. Jadi $\omega_{\max}=\frac2{\sqrt{LC}}$, dan

$$f_{\max}=\frac1{\pi\sqrt{LC}}=100.7\text{ kHz}$$

Di frekuensi itu $\Phi=180°$: kapasitor yang bertetangga selalu berlawanan tanda. Pola yang berganti tanda di setiap titik adalah pola tercepat yang bisa digambarkan oleh titik-titik yang diskrit. Itu persis arti batas Nyquist.`, r`A sine cannot exceed 1. So $\omega_{\max}=\frac2{\sqrt{LC}}$, and

$$f_{\max}=\frac1{\pi\sqrt{LC}}=100.7\text{ kHz}$$

At this frequency $\Phi=180°$: neighbouring capacitors always have opposite signs. A pattern that changes sign at every point is the fastest pattern that discrete points can represent. That is exactly the meaning of the Nyquist limit.`]),
    part([r`Kapan kecepatan rambatnya hampir tidak bergantung pada $\omega$? Berapa kecepatan itu?`, r`When is the speed of propagation almost independent of $\omega$? What is this speed?`], 'm/s', 0.01 / rootLC, [r`Sebuah puncak gelombang menempuh satu bagian, sepanjang $A$, selama $\frac\Phi\omega$. Jadi $v=\frac{\omega A}\Phi$. Kalau $\omega\ll\frac2{\sqrt{LC}}$, sudutnya kecil dan $\Phi\approx\omega\sqrt{LC}$. Lalu

$$v_0=\frac A{\sqrt{LC}}=3162\text{ m/s}$$

Panjang gelombangnya lalu jauh lebih besar daripada satu bagian, sehingga rantai itu berperilaku seperti kabel yang menerus.`, r`A crest of the wave covers one section, of length $A$, in the time $\frac\Phi\omega$. So $v=\frac{\omega A}\Phi$. If $\omega\ll\frac2{\sqrt{LC}}$, the angle is small and $\Phi\approx\omega\sqrt{LC}$. Then

$$v_0=\frac A{\sqrt{LC}}=3162\text{ m/s}$$

The wavelength is then much longer than a section, so the chain behaves like a continuous cable.`]),
    part([r`Energi sebuah paket gelombang bergerak dengan **kecepatan grup** $v_g=A\,\frac{d\omega}{d\Phi}$. Berapa itu pada 50 kHz?`, r`The energy of a wave packet moves with the **group velocity** $v_g=A\,\frac{d\omega}{d\Phi}$. What is it at 50 kHz?`], 'm/s', (0.01 / rootLC) * sqrt(1 - half(50e3) ** 2), [r`Dari (a) $\omega=\frac2{\sqrt{LC}}\sin\frac\Phi2$. Turunannya

$$v_g=\frac A{\sqrt{LC}}\cos\frac\Phi2=3162\cdot\cos29.8°=2745\text{ m/s}$$

Di frekuensi batas $\Phi=180°$ dan $v_g=0$. Gelombangnya lalu berdiri di tempat dan tidak mengangkut energi.`, r`From (a) $\omega=\frac2{\sqrt{LC}}\sin\frac\Phi2$. The derivative is

$$v_g=\frac A{\sqrt{LC}}\cos\frac\Phi2=3162\cdot\cos29.8°=2745\text{ m/s}$$

At the limiting frequency $\Phi=180°$ and $v_g=0$. The wave then stands still and carries no energy.`]),
    part([r`Pada 150 kHz, di atas batas itu, tegangannya mengecil dari bagian ke bagian. Berapa dB redamannya di setiap bagian?`, r`At 150 kHz, above this limit, the voltage gets smaller from section to section. How many dB are lost in each section?`], 'dB', 20 * log10(exp(2 * acosh(half(150e3)))), [r`Coba $V_n=V_0(-1)^ne^{-n\alpha}$, yaitu tanda yang berganti-ganti dan amplitudo yang meluruh. Hukum arus lalu memberi $2\cosh\alpha+2=\omega^2LC$, atau

$$\cosh\frac\alpha2=\frac{\omega\sqrt{LC}}2=1.490\quad\Rightarrow\quad\alpha=1.912$$

Setiap bagian mengalikan amplitudonya dengan $e^{-1.912}$, dan itu $20\log_{10}e^{1.912}=16.6$ dB. Di rantai ini tidak ada hambatan, jadi energinya tidak menjadi panas. Energi itu dipantulkan kembali ke sumbernya. Rantai LC adalah filter lolos-bawah.`, r`Try $V_n=V_0(-1)^ne^{-n\alpha}$, which means alternating signs and a decaying amplitude. The current law then gives $2\cosh\alpha+2=\omega^2LC$, or

$$\cosh\frac\alpha2=\frac{\omega\sqrt{LC}}2=1.490\quad\Rightarrow\quad\alpha=1.912$$

Every section multiplies the amplitude by $e^{-1.912}$, which is $20\log_{10}e^{1.912}=16.6$ dB. There is no resistance in this chain, so the energy does not turn into heat. It is reflected back to the source. An LC chain is a low-pass filter.`]),
    part([r`Usulkan sebuah sistem mekanis yang mengikuti persamaan yang sama. Sebagai contoh, manik-manik 2.0 g berjarak 1.0 cm dihubungkan oleh pegas dengan tetapan 50 N/m. Berapa kecepatan gelombang yang panjang di rantai manik itu?`, r`Propose a mechanical system that follows the same equations. As an example, beads of 2.0 g at distances of 1.0 cm are connected by springs with the constant 50 N/m. What is the speed of long waves along this chain of beads?`], 'm/s', 0.01 * sqrt(50 / 0.002), [r`**Persamaannya.** Untuk manik ke-$n$ dengan massa $m$, simpangan $x_n$, dan tetapan pegas $k$, hukum Newton memberi $m\ddot x_n=k(x_{n+1}-2x_n+x_{n-1})$. Tulis $Q_n$ untuk muatan yang sudah lewat induktor ke-$n$. Hukum tegangan memberi $L\ddot Q_n=\frac1C(Q_{n+1}-2Q_n+Q_{n-1})$. Bentuknya sama. Jadi $L$ berperan seperti $m$, $\frac1C$ seperti $k$, dan arus seperti kecepatan.

**Contohnya.** Ganti $LC$ dengan $\frac mk$ di hasil (c):

$$v_0=A\sqrt{\frac km}=0.010\cdot\sqrt{\frac{50}{0.0020}}=1.58\text{ m/s}$$`, r`**The equations.** For the $n$-th bead with mass $m$, displacement $x_n$ and spring constant $k$, Newton's law gives $m\ddot x_n=k(x_{n+1}-2x_n+x_{n-1})$. Write $Q_n$ for the charge that has passed the $n$-th inductor. The voltage law gives $L\ddot Q_n=\frac1C(Q_{n+1}-2Q_n+Q_{n-1})$. The form is the same. So $L$ plays the part of $m$, $\frac1C$ that of $k$, and the current that of the velocity.

**The example.** Replace $LC$ by $\frac mk$ in the result of (c):

$$v_0=A\sqrt{\frac km}=0.010\cdot\sqrt{\frac{50}{0.0020}}=1.58\text{ m/s}$$`])),

  exam('ss-lock-in', 'modulasi', 60, ['Penguat lock-in', 'The lock-in amplifier'],
    [r`Mikroskop gaya atom memeriksa permukaan dengan jarum di ujung sebuah lengan kecil yang bergetar. Cahaya laser dipantulkan oleh lengan itu ke sebuah detektor, dan detektor memberi tegangan yang sebanding dengan simpangannya. Sinyal itu sangat lemah dan tertutup derau. Karena itu dipakai **penguat lock-in**.

**Penguatnya.** Alat ini mengalikan masukannya dengan sebuah acuan $V_R\sin\omega t$, lalu hanya meloloskan bagian yang tetap (DC) dari hasil kalinya. Pengalinya memberi 1 V untuk masukan 1 V dan 1 V.

**Lengannya.** Simpangan $z(t)$ memenuhi

$$m\ddot z+b\dot z+kz=F(t)$$

dengan massa $m=1.0\times10^{-12}$ kg, tetapan pegas $k=1.0$ N/m, dan redaman $\frac bm=1.0\times10^3$ s⁻¹. Frekuensi alaminya $\omega_0=\sqrt{\frac km}$. Gaya penggeraknya $F(t)=F_0\sin\omega t$, dan setelah beberapa lama lengannya bergetar menurut $z=A\sin(\omega t-\phi)$.`, r`An atomic force microscope examines a surface with a tip at the end of a small vibrating arm. Laser light is reflected by the arm to a detector, and the detector gives a voltage proportional to the displacement. This signal is very weak and buried in noise. That is why a **lock-in amplifier** is used.

**The amplifier.** This device multiplies its input by a reference $V_R\sin\omega t$, and then passes only the constant part (DC) of the product. The multiplier gives 1 V for inputs of 1 V and 1 V.

**The arm.** Its displacement $z(t)$ satisfies

$$m\ddot z+b\dot z+kz=F(t)$$

with the mass $m=1.0\times10^{-12}$ kg, the spring constant $k=1.0$ N/m and the damping $\frac bm=1.0\times10^3$ s⁻¹. Its natural frequency is $\omega_0=\sqrt{\frac km}$. The driving force is $F(t)=F_0\sin\omega t$, and after a while the arm vibrates as $z=A\sin(\omega t-\phi)$.`],
    src(r`IPhO 2004 (Pohang), soal 3 (ditulis ulang, sebagian angka dari kami; (e) ditambahkan)`, 'https://martin.hi.is/raunvis/ipho_problems/ipho_2004_T3-P.pdf'),
    [r`Hasil kali dua sinus punya bagian DC hanya kalau frekuensinya sama. Untuk lengannya, tunjukkan dahulu bahwa $A=\frac{F_0/m}{\sqrt{(\omega_0^2-\omega^2)^2+(b\omega/m)^2}}$ dan $\tan\phi=\frac{(b/m)\,\omega}{\omega_0^2-\omega^2}$.`, r`The product of two sines has a DC part only if their frequencies are equal. For the arm, first show that $A=\frac{F_0/m}{\sqrt{(\omega_0^2-\omega^2)^2+(b\omega/m)^2}}$ and $\tan\phi=\frac{(b/m)\,\omega}{\omega_0^2-\omega^2}$.`],
    part([r`Masukan penguat itu $V_i\sin(\omega_it-40°)$ dengan $V_i=50$ mV, dan acuannya punya $V_R=2$ V. Pada syarat apa keluaran DC-nya tidak nol, dan berapa nilainya saat itu?`, r`The input of the amplifier is $V_i\sin(\omega_it-40°)$ with $V_i=50$ mV, and the reference has $V_R=2$ V. Under which condition is the DC output not zero, and what is it then?`], 'V', 0.05 * cos(40 * deg), [r`Tulis hasil kali dua sinus sebagai selisih dua kosinus:

$$\sin\omega t\,\sin(\omega_it-\phi)=\tfrac12\cos\left((\omega-\omega_i)t+\phi\right)-\tfrac12\cos\left((\omega+\omega_i)t-\phi\right)$$

Suku kedua selalu berayun, jadi rata-ratanya nol. Suku pertama tetap hanya kalau $\omega=\omega_i$. Keluarannya lalu

$$\tfrac12V_RV_i\cos\phi=\tfrac12\cdot2\cdot0.050\cdot\cos40°=38.3\text{ mV}$$`, r`Write the product of two sines as a difference of two cosines:

$$\sin\omega t\,\sin(\omega_it-\phi)=\tfrac12\cos\left((\omega-\omega_i)t+\phi\right)-\tfrac12\cos\left((\omega+\omega_i)t-\phi\right)$$

The second term always oscillates, so its mean is zero. The first term is constant only if $\omega=\omega_i$. The output is then

$$\tfrac12V_RV_i\cos\phi=\tfrac12\cdot2\cdot0.050\cdot\cos40°=38.3\text{ mV}$$`]),
    part([r`Cari amplitudo $A$ dan fase $\phi$ lengannya. Berapa kali lebih besar amplitudo di resonansi, $\omega=\omega_0$, dibandingkan dengan simpangan oleh gaya tetap sebesar $F_0$?`, r`Find the amplitude $A$ and the phase $\phi$ of the arm. How many times larger is the amplitude at resonance, $\omega=\omega_0$, than the displacement under a constant force of size $F_0$?`], '', 1000, [r`**Amplitudo dan fase.** Dengan fasor, $\ddot z$ menjadi $-\omega^2z$ dan $\dot z$ menjadi $j\omega z$. Jadi

$$z=\frac{F_0/m}{\omega_0^2-\omega^2+j\omega b/m}$$

Besarnya adalah $A$ dan sudut tertinggalnya $\phi$:

$$A=\frac{F_0/m}{\sqrt{(\omega_0^2-\omega^2)^2+(b\omega/m)^2}},\qquad\tan\phi=\frac{(b/m)\,\omega}{\omega_0^2-\omega^2}$$

**Di resonansi.** $\omega_0=\sqrt{\frac km}=10^6$ rad/s, $\phi=90°$, dan $A=\frac{F_0}{b\omega_0}$. Gaya tetap memberi $\frac{F_0}k$. Perbandingannya

$$\frac k{b\omega_0}=\frac{\omega_0}{b/m}=\frac{10^6}{10^3}=1000$$

Ini faktor kualitas $Q$ lengannya.`, r`**Amplitude and phase.** With phasors, $\ddot z$ becomes $-\omega^2z$ and $\dot z$ becomes $j\omega z$. So

$$z=\frac{F_0/m}{\omega_0^2-\omega^2+j\omega b/m}$$

Its size is $A$ and its lag is $\phi$:

$$A=\frac{F_0/m}{\sqrt{(\omega_0^2-\omega^2)^2+(b\omega/m)^2}},\qquad\tan\phi=\frac{(b/m)\,\omega}{\omega_0^2-\omega^2}$$

**At resonance.** $\omega_0=\sqrt{\frac km}=10^6$ rad/s, $\phi=90°$, and $A=\frac{F_0}{b\omega_0}$. A constant force gives $\frac{F_0}k$. The ratio is

$$\frac k{b\omega_0}=\frac{\omega_0}{b/m}=\frac{10^6}{10^3}=1000$$

This is the quality factor $Q$ of the arm.`]),
    part([r`Acuannya, $V_R\sin\omega t$ dengan $V_R=2$ V, juga dipakai untuk menggerakkan lengan. Sebelum itu fasenya digeser maju $90°$. Pada $\omega=\omega_0$ detektornya memberi sinyal dengan amplitudo 80 mV. Berapa keluaran DC penguatnya?`, r`The reference, $V_R\sin\omega t$ with $V_R=2$ V, is also used to drive the arm. Before that its phase is advanced by $90°$. At $\omega=\omega_0$ the detector gives a signal of amplitude 80 mV. What is the DC output of the amplifier?`], 'V', 0.08, [r`Gayanya sebanding dengan $\sin(\omega t+90°)$. Menurut (b) lengannya tertinggal $90°$ di resonansi. Jadi sinyal detektornya sebanding dengan $\sin\omega t$, tepat sefase dengan acuannya. Dengan $\phi=0$ di hasil (a):

$$\tfrac12\cdot2\cdot0.080=80\text{ mV}$$

Itu nilai terbesar yang mungkin. Karena itu penggeser fase dipasang di alat ini.`, r`The force is proportional to $\sin(\omega t+90°)$. By (b) the arm lags by $90°$ at resonance. So the detector signal is proportional to $\sin\omega t$, exactly in phase with the reference. With $\phi=0$ in the result of (a):

$$\tfrac12\cdot2\cdot0.080=80\text{ mV}$$

This is the largest value possible. That is why a phase shifter is built into this device.`]),
    part([r`Massa lengannya bertambah sedikit, $\Delta m$, misalnya karena ada molekul yang menempel. Frekuensi penggeraknya tetap $\omega_0$ yang semula. Fase bisa dibaca sampai $\frac\pi{1800}$ radian. Berapa perubahan massa relatif $\frac{\Delta m}m$ yang terkecil yang masih terlihat, dalam bagian per juta?`, r`The mass of the arm grows a little, by $\Delta m$, for example because a molecule sticks to it. The driving frequency stays at the original $\omega_0$. The phase can be read to $\frac\pi{1800}$ radians. What is the smallest relative change of mass $\frac{\Delta m}m$ that can still be seen, in parts per million?`], '', 1e6 * (PI / 1800) * 1e-3, [r`**Fase dan frekuensi.** Kalau frekuensi alaminya bergeser sebesar $\Delta\omega_0$, maka $\omega_0'^2-\omega^2\approx2\omega_0\Delta\omega_0$. Di dekat resonansi berlaku $\tan\left(\frac\pi2+x\right)\approx-\frac1x$, jadi pergeseran fasenya

$$\lvert\Delta\phi\rvert\approx\frac{2\lvert\Delta\omega_0\rvert}{b/m}\quad\Rightarrow\quad\lvert\Delta\omega_0\rvert=\frac12\cdot10^3\cdot\frac\pi{1800}=0.873\text{ s}^{-1}$$

**Frekuensi dan massa.** $\omega_0$ sebanding dengan $m^{-1/2}$, jadi $\frac{\Delta m}m=2\,\frac{\lvert\Delta\omega_0\rvert}{\omega_0}=1.75\times10^{-6}$.

Itu 1.75 bagian per juta, atau $\Delta m=1.7\times10^{-18}$ kg.`, r`**Phase and frequency.** If the natural frequency shifts by $\Delta\omega_0$, then $\omega_0'^2-\omega^2\approx2\omega_0\Delta\omega_0$. Near resonance $\tan\left(\frac\pi2+x\right)\approx-\frac1x$, so the shift of the phase is

$$\lvert\Delta\phi\rvert\approx\frac{2\lvert\Delta\omega_0\rvert}{b/m}\quad\Rightarrow\quad\lvert\Delta\omega_0\rvert=\frac12\cdot10^3\cdot\frac\pi{1800}=0.873\text{ s}^{-1}$$

**Frequency and mass.** $\omega_0$ is proportional to $m^{-1/2}$, so $\frac{\Delta m}m=2\,\frac{\lvert\Delta\omega_0\rvert}{\omega_0}=1.75\times10^{-6}$.

This is 1.75 parts per million, or $\Delta m=1.7\times10^{-18}$ kg.`]),
    part([r`Filter di penguat itu mengambil rata-rata selama waktu $T$. Ada sinyal pengganggu yang frekuensinya berbeda 250 Hz dari frekuensi acuan. Berapa $T$ terpendek yang menghapus gangguan itu?`, r`The filter in the amplifier takes the mean over a time $T$. There is an interfering signal whose frequency differs from the reference by 250 Hz. What is the shortest $T$ that removes this interference?`], 's', 4e-3, [r`Menurut (a) hasil kalinya mengandung ayunan dengan frekuensi selisih, 250 Hz, dan ayunan di dekat dua kali frekuensi acuan. Yang terakhir jauh lebih cepat dan hampir habis di dalam rata-rata.

Rata-rata sebuah sinus nol kalau $T$ memuat bilangan bulat periode. Yang terpendek satu periode: $T=\frac1{250}=4$ ms. Makin lama rata-ratanya diambil, makin sempit daerah frekuensi yang masih lolos. Karena itu lock-in bisa menemukan sinyal yang jauh lebih lemah daripada deraunya.`, r`By (a) the product contains an oscillation at the difference frequency, 250 Hz, and one near twice the reference frequency. The latter is much faster and almost vanishes in the mean.

The mean of a sine is zero if $T$ contains a whole number of periods. The shortest is one period: $T=\frac1{250}=4$ ms. The longer the mean is taken, the narrower the range of frequencies that still passes. That is why a lock-in can find a signal much weaker than the noise.`]),
    part([r`Sekarang jarumnya didekatkan ke sebuah permukaan. Permukaan itu menambah gaya $f(h)$ yang hanya bergantung pada jarak $h$. Di sekitar jarak setimbang yang baru gaya itu berubah secara linear, $f(h)\approx f(h_0)+c_3(h-h_0)$ dengan $c_3=-4.0\times10^{-5}$ N/m. Berapa kenaikan frekuensi resonansinya, dalam rad/s?`, r`Now the tip is brought close to a surface. The surface adds a force $f(h)$ that depends only on the distance $h$. Around the new equilibrium distance this force changes linearly, $f(h)\approx f(h_0)+c_3(h-h_0)$ with $c_3=-4.0\times10^{-5}$ N/m. By how much does the resonance frequency rise, in rad/s?`], '', 20, [r`Ukur simpangan $z$ dari letak setimbang yang baru. Bagian tetap $f(h_0)$ hanya menggeser letak itu. Persamaannya menjadi $m\ddot z+b\dot z+(k-c_3)z=F$. Jadi gaya itu mengubah tetapan pegasnya:

$$\omega_0'=\sqrt{\omega_0^2-\frac{c_3}m}\approx\omega_0-\frac{c_3}{2m\omega_0}$$

Kenaikannya $\frac{4.0\times10^{-5}}{2\cdot10^{-12}\cdot10^6}=20$ rad/s. Gaya tolak yang melemah dengan jarak punya $c_3<0$, jadi pegasnya seolah-olah lebih kaku.`, r`Measure the displacement $z$ from the new equilibrium. The constant part $f(h_0)$ only shifts this position. The equation becomes $m\ddot z+b\dot z+(k-c_3)z=F$. So the force changes the spring constant:

$$\omega_0'=\sqrt{\omega_0^2-\frac{c_3}m}\approx\omega_0-\frac{c_3}{2m\omega_0}$$

The rise is $\frac{4.0\times10^{-5}}{2\cdot10^{-12}\cdot10^6}=20$ rad/s. A repulsive force that weakens with distance has $c_3<0$, so the spring seems stiffer.`], 0.005),
    part([r`Jarumnya bermuatan $Q=6e$ dan lewat di atas satu elektron yang terjebak di bawah permukaan, dengan muatan yang besarnya $q=e$. Besar gaya antara keduanya $\frac{k_eqQ}{h^2}$. Pergeseran frekuensi terbesar yang terbaca 20 rad/s. Berapa jarak jarum ke elektron saat itu, dalam nm? Pakai $k_e=9.0\times10^9$ N m²/C² dan $e=1.6\times10^{-19}$ C.`, r`The tip carries the charge $Q=6e$ and passes above a single electron trapped below the surface, with a charge of size $q=e$. The size of the force between them is $\frac{k_eqQ}{h^2}$. The largest frequency shift read is 20 rad/s. How far is the tip from the electron at that moment, in nm? Use $k_e=9.0\times10^9$ N m²/C² and $e=1.6\times10^{-19}$ C.`], '', 1e9 * Math.cbrt((9e9 * 6 * 1.6e-19 ** 2) / (1e-12 * 1e6 * 20)), [r`Pergeserannya paling besar tepat di atas elektron, karena gayanya di sana searah dengan getaran lengannya. Turunan gaya itu terhadap $h$ besarnya $\lvert c_3\rvert=\frac{2k_eqQ}{d_0^3}$. Masukkan ke hasil (f):

$$\Delta\omega_0=\frac{k_eqQ}{m\omega_0d_0^3}\quad\Rightarrow\quad d_0=\left(\frac{k_eqQ}{m\,\omega_0\,\Delta\omega_0}\right)^{1/3}=41\text{ nm}$$

Jadi dengan cara ini satu elektron di bawah permukaan bisa ditemukan.`, r`The shift is largest exactly above the electron, because there the force points along the vibration of the arm. The derivative of this force with respect to $h$ has the size $\lvert c_3\rvert=\frac{2k_eqQ}{d_0^3}$. Insert it into the result of (f):

$$\Delta\omega_0=\frac{k_eqQ}{m\omega_0d_0^3}\quad\Rightarrow\quad d_0=\left(\frac{k_eqQ}{m\,\omega_0\,\Delta\omega_0}\right)^{1/3}=41\text{ nm}$$

So a single electron below a surface can be found in this way.`])),

  exam('ss-modus', 'deret-fourier', 50, ['Laser yang modenya terkunci', 'A mode-locked laser'],
    [r`Dua cermin yang sejajar berdiri berhadapan pada jarak $L=1.5$ m. Di antaranya hampa udara, jadi semua frekuensi cahaya berjalan dengan kecepatan yang sama, $c=3.00\times10^8$ m/s. Cahaya memantul bolak-balik di antara kedua cermin.

**Mode.** Gelombang berdiri hanya bisa bertahan kalau sebuah bilangan bulat setengah panjang gelombang muat di antara kedua cermin. Setiap gelombang seperti itu disebut sebuah **mode**. Frekuensi sudut dua mode yang berurutan berbeda sebesar $\Delta\omega$.

**Penguatnya.** Sebuah bahan penguat menghidupkan $N=101$ mode yang berurutan, dengan mode tengah di frekuensi sudut $\omega_0$. Semua mode punya amplitudo $E_0$ yang sama, dan semuanya sefase di $t=0$. Keadaan ini disebut **penguncian mode**. Medan listrik di sebuah titik perut lalu

$$E(t)=E_0\sum_{k=-(N-1)/2}^{(N-1)/2}\cos\left((\omega_0+k\,\Delta\omega)t\right)$$

Intensitas cahaya sebanding dengan kuadrat medannya, $I=\gamma E^2$.`, r`Two parallel mirrors face each other at the distance $L=1.5$ m. Between them is vacuum, so all frequencies of light travel at the same speed, $c=3.00\times10^8$ m/s. Light bounces back and forth between the mirrors.

**Modes.** A standing wave can survive only if a whole number of half wavelengths fits between the mirrors. Each such wave is called a **mode**. The angular frequencies of two successive modes differ by $\Delta\omega$.

**The amplifier.** An amplifying material keeps $N=101$ successive modes alive, with the middle one at the angular frequency $\omega_0$. All modes have the same amplitude $E_0$, and all are in phase at $t=0$. This state is called **mode locking**. The electric field at an antinode is then

$$E(t)=E_0\sum_{k=-(N-1)/2}^{(N-1)/2}\cos\left((\omega_0+k\,\Delta\omega)t\right)$$

The intensity of light is proportional to the square of the field, $I=\gamma E^2$.`],
    src(r`USAPhO 2025, soal B3 (ditulis ulang, dengan angka; (e) ditambahkan)`, 'https://www.aapt.org/physicsteam/upload/2025-USAPhO-Exam_solutions.pdf'),
    [r`Jumlahkan modenya dengan bilangan kompleks: hasilnya deret geometri, dan $E(t)=E_0\cos(\omega_0t)\,\frac{\sin(N\Delta\omega t/2)}{\sin(\Delta\omega t/2)}$. Pecahan ini kernel Dirichlet dari bab ini, dengan waktu dan frekuensi yang bertukar peran.`, r`Add the modes with complex numbers: the result is a geometric series, and $E(t)=E_0\cos(\omega_0t)\,\frac{\sin(N\Delta\omega t/2)}{\sin(\Delta\omega t/2)}$. This fraction is the Dirichlet kernel of this chapter, with time and frequency exchanged.`],
    part([r`Tulis syarat sebuah mode, dan cari frekuensi sudutnya. Berapa jarak antara dua mode yang berurutan, $\frac{\Delta\omega}{2\pi}$, dalam hertz?`, r`Write the condition for a mode, and find its angular frequency. What is the spacing of two successive modes, $\frac{\Delta\omega}{2\pi}$, in hertz?`], 'Hz', 1e8, [r`Syaratnya $m\frac\lambda2=L$ dengan $m$ bilangan bulat positif. Dengan $\omega=\frac{2\pi c}\lambda$ didapat

$$\omega_m=\frac{m\pi c}L,\qquad\Delta\omega=\omega_{m+1}-\omega_m=\frac{\pi c}L$$

Jadi $\frac{\Delta\omega}{2\pi}=\frac c{2L}=\frac{3.00\times10^8}{3.0}=100$ MHz.`, r`The condition is $m\frac\lambda2=L$ with a positive whole number $m$. With $\omega=\frac{2\pi c}\lambda$ we get

$$\omega_m=\frac{m\pi c}L,\qquad\Delta\omega=\omega_{m+1}-\omega_m=\frac{\pi c}L$$

So $\frac{\Delta\omega}{2\pi}=\frac c{2L}=\frac{3.00\times10^8}{3.0}=100$ MHz.`]),
    part([r`Cari rumus tertutup untuk $E(t)$. Berapa kali intensitas puncak satu mode adalah intensitas puncak seluruh cahayanya?`, r`Find a closed formula for $E(t)$. How many times the peak intensity of a single mode is the peak intensity of the whole light?`], '', 101 ** 2, [r`**Rumusnya.** $E(t)$ adalah bagian real dari $E_0e^{j\omega_0t}\sum_ke^{jk\Delta\omega t}$. Jumlah itu deret geometri, dan karena simetris hasilnya real:

$$\sum_{k=-(N-1)/2}^{(N-1)/2}e^{jk\Delta\omega t}=\frac{\sin(N\Delta\omega t/2)}{\sin(\Delta\omega t/2)}$$

Jadi $E(t)=E_0\cos(\omega_0t)\cdot\frac{\sin(N\Delta\omega t/2)}{\sin(\Delta\omega t/2)}$: gelombang cepat dengan selubung yang lambat.

**Puncaknya.** Di $t=0$ pembilang dan penyebutnya nol. Menurut aturan L'Hôpital pecahannya menuju $N$. Medannya $NE_0$, dan intensitasnya $N^2=10\,201$ kali intensitas puncak satu mode, $\gamma E_0^2$.`, r`**The formula.** $E(t)$ is the real part of $E_0e^{j\omega_0t}\sum_ke^{jk\Delta\omega t}$. This sum is a geometric series, and because it is symmetric the result is real:

$$\sum_{k=-(N-1)/2}^{(N-1)/2}e^{jk\Delta\omega t}=\frac{\sin(N\Delta\omega t/2)}{\sin(\Delta\omega t/2)}$$

So $E(t)=E_0\cos(\omega_0t)\cdot\frac{\sin(N\Delta\omega t/2)}{\sin(\Delta\omega t/2)}$: a fast wave with a slow envelope.

**The peak.** At $t=0$ numerator and denominator are zero. By L'Hôpital's rule the fraction tends to $N$. The field is $NE_0$, and the intensity is $N^2=10{,}201$ times the peak intensity of one mode, $\gamma E_0^2$.`]),
    part([r`Pada saat apa saja intensitasnya mencapai puncak? Berapa waktu antara dua denyut yang berurutan?`, r`At which moments does the intensity reach its peak? What is the time between two successive pulses?`], 's', 1e-8, [r`Penyebutnya nol kalau $\frac{\Delta\omega t}2=\pi m$. Di sana pecahannya lagi-lagi menuju $\pm N$. Jadi puncaknya di $t=\frac{2\pi m}{\Delta\omega}$, dan jaraknya

$$\frac{2\pi}{\Delta\omega}=\frac{2L}c=10\text{ ns}$$

Itu tepat waktu yang dibutuhkan cahaya untuk pergi dan kembali. Jadi di antara kedua cermin hanya ada satu denyut pendek yang memantul bolak-balik.`, r`The denominator is zero if $\frac{\Delta\omega t}2=\pi m$. There the fraction again tends to $\pm N$. So the peaks are at $t=\frac{2\pi m}{\Delta\omega}$, and their spacing is

$$\frac{2\pi}{\Delta\omega}=\frac{2L}c=10\text{ ns}$$

This is exactly the time light needs to go and come back. So there is just one short pulse bouncing between the mirrors.`]),
    part([r`Berapa waktu dari puncak sebuah denyut sampai selubungnya pertama kali nol? Bandingkan hasilnya dengan prinsip ketidakpastian $\Delta t\cdot\Delta\Omega\gtrsim1$, dengan $\Delta\Omega$ lebar seluruh daerah frekuensinya.`, r`How long is it from the peak of a pulse until its envelope is first zero? Compare the result with the uncertainty principle $\Delta t\cdot\Delta\Omega\gtrsim1$, where $\Delta\Omega$ is the width of the whole range of frequencies.`], 's', 1e-8 / 101, [r`Pembilangnya pertama kali nol di $\frac{N\Delta\omega t}2=\pi$:

$$t=\frac{2\pi}{N\,\Delta\omega}=\frac{10\text{ ns}}{101}=99.0\text{ ps}$$

Lebar daerah frekuensinya $\Delta\Omega=N\Delta\omega$. Jadi lama denyut kali lebar frekuensi adalah $2\pi$, sebuah bilangan yang tidak bergantung pada $N$ atau $L$. Itu sesuai dengan prinsip ketidakpastian. Untuk denyut yang lebih pendek diperlukan lebih banyak mode.`, r`The numerator is first zero at $\frac{N\Delta\omega t}2=\pi$:

$$t=\frac{2\pi}{N\,\Delta\omega}=\frac{10\text{ ns}}{101}=99.0\text{ ps}$$

The width of the frequency range is $\Delta\Omega=N\Delta\omega$. So the duration of the pulse times the width in frequency is $2\pi$, a number that does not depend on $N$ or $L$. This agrees with the uncertainty principle. A shorter pulse needs more modes.`]),
    part([r`Berapa perbandingan intensitas rata-rata dan intensitas puncaknya?`, r`What is the ratio of the mean intensity to the peak intensity?`], '', 1 / 202, [r`Mode yang berbeda saling ortogonal: rata-rata hasil kalinya nol. Jadi menurut rumus Parseval, rata-rata kuadrat medannya adalah jumlah rata-rata setiap mode, $N\cdot\frac12E_0^2$. Kuadrat puncaknya $N^2E_0^2$. Perbandingannya

$$\frac1{2N}=\frac1{202}=0.00495$$

Penguncian fase tidak menambah energi. Ia hanya mengumpulkan energi yang sama di dalam denyut-denyut yang pendek.`, r`Different modes are orthogonal: the mean of their product is zero. So by Parseval's formula the mean square of the field is the sum of the means of all modes, $N\cdot\frac12E_0^2$. The square of the peak is $N^2E_0^2$. The ratio is

$$\frac1{2N}=\frac1{202}=0.00495$$

Locking the phases adds no energy. It only gathers the same energy into short pulses.`])),
];

export const SIGNAL_EXAM_TOPICS = [
  { id: 'ss-waktu', items: TIME }, { id: 'ss-fourier', items: FOURIER }, { id: 'ss-terapan', items: APPLIED },
  { id: 'ss-laplacez', items: LAPLACE }, { id: 'ss-dsp', items: DSP }, { id: 'ss-fft', items: FFT }, { id: 'ss-spektrum', items: SPECTRUM },
  { id: 'ss-ko-model', items: CONTROL_MODEL_EXAMS }, { id: 'ss-ko-loop', items: CONTROL_LOOP_EXAMS }, { id: 'ss-ko-keadaan', items: CONTROL_STATE_EXAMS }, { id: 'ss-ko-nyata', items: CONTROL_REAL_EXAMS },
  { id: 'ss-kd-sumber', items: COMM_SOURCE_EXAMS }, { id: 'ss-kd-gelombang', items: COMM_WAVE_EXAMS }, { id: 'ss-kd-deteksi', items: COMM_DETECT_EXAMS }, { id: 'ss-kd-kode', items: COMM_CODE_EXAMS },
  { id: 'ss-in-tebak', items: INFER_GUESS_EXAMS }, { id: 'ss-in-acak', items: INFER_NOISE_EXAMS }, { id: 'ss-in-saring', items: INFER_FILTER_EXAMS }, { id: 'ss-in-putus', items: INFER_DECIDE_EXAMS },
  { id: 'ss-olimpiade', items: [...OLYMPIAD, ...CONTROL_OLYMPIAD, ...COMM_OLYMPIAD, ...INFER_OLYMPIAD] },
];
