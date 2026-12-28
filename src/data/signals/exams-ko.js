// Exam problems on modelling and control; format in ../circuits/exam.js, second calculations in tests/control.js.
import { exam, part, r } from '../circuits/exam.js';

const { E, PI, asin, atan, exp, hypot, log, log10, sin, sqrt } = Math;
const deg = 180 / PI;
/** Where a rising or falling f crosses zero between a and b. */
const zero = (f, a, b) => { const up = f(b) > 0; for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (f(m) > 0 === up) b = m; else a = m; } return (a + b) / 2; };

const damping = (os) => -log(os) / hypot(PI, log(os));
const Z30 = damping(0.3); const WD = PI / 0.15; const W30 = WD / sqrt(1 - Z30 ** 2); const A30 = 2 * Z30 * W30;
const BREAK = (-20 + sqrt(112)) / 6;
const WC = zero((w) => 4 / (w * hypot(1, w) * hypot(1, 0.1 * w)) - 1, 0.1, 10);
const PM = 90 - deg * (atan(WC) + atan(0.1 * WC));
const ALPHA = (1 + sin(50 / deg)) / (1 - sin(50 / deg));
const SAT = zero((A) => (2 / PI) * (asin(5 / A) + (5 / A) * sqrt(1 - 25 / (A * A))) - 0.4, 5.001, 100);
const E5 = exp(-0.5);
const WLATE = zero((w) => atan(w / 10) + 0.025 * w - PI / 2, 1, 60);
const V = sqrt(12); const RISE = 0.05 * log((V / 4 - 1 / 6) / (V / 4 - 0.5)); const FALL = (0.2 / 36) * log((0.5 - V / 36) / (1 / 6 - V / 36));

export const CONTROL_MODEL_EXAMS = [
  exam('ko-x-oven', 'ko-umpan-balik', 45, ['Oven yang tidak pernah sampai', 'The oven that never arrives'],
    [r`Suhu sebuah oven, dihitung dari suhu ruangan, bergantung pada daya pemanasnya. Fungsi alihnya

$$P(s) = \frac{0.5}{200s+1}\ \text{°C/W}$$

Artinya, setiap watt akhirnya menaikkan suhu 0.5 °C, dengan konstanta waktu 200 s.

Sebuah pengendali membandingkan suhu yang diminta $r$ dengan suhu terukur $y$. Selisihnya adalah galat $e=r-y$, dan daya pemanasnya sebanding dengan galat itu: $u=Ce$ dengan $C = 40$ W/°C. Semua suhu dihitung dari suhu ruangan, dan sebelum perintah datang oven bersuhu ruangan.

Gangguan pada daya, misalnya panas yang hilang lewat pintu, dijumlahkan dengan $u$ di masukan oven. Setiap pertanyaan berdiri sendiri: keadaan yang tidak disebut sama dengan yang di atas.`, r`The temperature of an oven, counted from room temperature, depends on its heater power. The transfer function is

$$P(s) = \frac{0.5}{200s+1}\ \text{°C/W}$$

That is, every watt finally raises the temperature by 0.5 °C, with a time constant of 200 s.

A controller compares the requested temperature $r$ with the measured temperature $y$. Their difference is the error $e=r-y$, and the heater power is proportional to that error: $u=Ce$ with $C = 40$ W/°C. All temperatures are counted from room temperature, and before the command arrives the oven is at room temperature.

A disturbance in power, such as heat lost through the door, adds to $u$ at the input of the oven. Every question stands alone: whatever is not mentioned is as described above.`], {},
    [r`Semua fungsi alih loop tertutup punya penyebut $1 + PC$. Tulis masing-masing dari masukan yang ditanyakan. Di keadaan akhir, pakai $s=0$.`, r`Every closed-loop transfer function has the denominator $1 + PC$. Write each one from the input in question. For the final state, use $s=0$.`],
    part([r`Diminta suhu $r=100$ °C. Berapa galat akhirnya, dalam °C?`, r`A temperature of $r=100$ °C is requested. What is the final error, in °C?`], '', 100 / 21, [r`Dari $y=PCe$ dan $e=r-y$ didapat $e=\frac{r}{1+PC}$. Di keadaan akhir $P(0)C = 0.5\cdot40=20$.

Jadi $e=\frac{100}{1+20} = 4.76$ °C. Galatnya tidak pernah nol, karena pemanas hanya menyala kalau ada galat.`, r`From $y=PCe$ and $e=r-y$ follows $e=\frac{r}{1+PC}$. In the final state $P(0)C = 0.5\cdot40=20$.

So $e=\frac{100}{1+20} = 4.76$ °C. The error never becomes zero, because the heater is on only if there is an error.`]),
    part([r`Berapa konstanta waktu loop tertutupnya?`, r`What is the time constant of the closed loop?`], 's', 200 / 21, [r`Kutubnya memenuhi $1+PC=0$, yaitu $200s + 1 + 20 = 0$. Jadi $\tau = \frac{200}{21} = 9.52$ s, dua puluh satu kali lebih cepat dari oven tanpa pengendali.`, r`The pole satisfies $1+PC=0$, which is $200s + 1 + 20 = 0$. So $\tau = \frac{200}{21} = 9.52$ s, twenty-one times faster than the oven without a controller.`]),
    part([r`Pintu dibuka, dan panas yang hilang bertambah sebanyak 50 W. Berapa °C suhu akhirnya turun?`, r`The door is opened, and the heat loss grows by 50 W. By how many °C does the final temperature drop?`], '', 25 / 21, [r`Dari gangguan $d$ ke keluaran fungsi alihnya $\frac{P}{1+PC}$. Di keadaan akhir penurunannya $\frac{0.5}{21}\cdot50 = \frac{25}{21} = 1.19$ °C.

Tanpa umpan balik penurunannya $0.5\cdot50=25$ °C.`, r`From a disturbance $d$ to the output the transfer function is $\frac{P}{1+PC}$. In the final state the drop is $\frac{0.5}{21}\cdot50 = \frac{25}{21} = 1.19$ °C.

Without feedback the drop would be $0.5\cdot50=25$ °C.`]),
    part([r`Perintahnya tetap 100 °C. Elemen pemanasnya menua, sehingga penguatan oven turun 15% menjadi 0.425 °C/W. Berapa °C suhu akhirnya turun?`, r`The command stays at 100 °C. The heating element ages, so the gain of the oven falls by 15% to 0.425 °C/W. By how many °C does the final temperature drop?`], '', 100 * (20 / 21 - 17 / 18), [r`Suhu akhirnya $\frac{PC}{1+PC}r$. Sekarang $PC=0.425\cdot40=17$, jadi penurunannya $100\left(\frac{20}{21} - \frac{17}{18}\right) = 0.79$ °C.

Sensitivitasnya $\frac1{1+PC}=\frac{1}{21}$, dan itu memberi perkiraan $95.2\cdot\frac{0.15}{21}=0.68$ °C. Perkiraan itu hanya tepat untuk perubahan yang kecil.`, r`The final temperature is $\frac{PC}{1+PC}r$. Now $PC=0.425\cdot40=17$, so the drop is $100\left(\frac{20}{21} - \frac{17}{18}\right) = 0.79$ °C.

The sensitivity is $\frac1{1+PC}=\frac{1}{21}$, and it gives the estimate $95.2\cdot\frac{0.15}{21}=0.68$ °C. That estimate is accurate only for small changes.`]),
    part([r`Pemanasnya sanggup memberi paling banyak 1000 W. Oven mulai dari suhu ruangan. Berapa lompatan perintah terbesar, dalam °C, yang tidak membuat pemanas mencapai batas itu?`, r`The heater can give at most 1000 W. The oven starts at room temperature. What is the largest jump of the command, in °C, that does not drive the heater to that limit?`], '', 25, [r`Daya yang diminta paling besar tepat setelah lompatan, saat suhunya belum berubah dan $e=r$. Maka $u = Cr\le1000$, jadi $r\le\frac{1000}{40}=25$ °C.

Untuk 100 °C pengendali meminta 4000 W, jadi di awal pemanasnya jenuh.`, r`The requested power is largest just after the jump, when the temperature has not yet changed and $e=r$. Then $u = Cr\le1000$, so $r\le\frac{1000}{40}=25$ °C.

For 100 °C the controller asks for 4000 W, so at the start the heater saturates.`]),
    part([r`Sensor suhunya mempunyai derau berbentuk sinus dengan amplitudo 0.1 °C dan frekuensi sudut 0.5 rad/s. Berapa amplitudo daya pemanas yang diakibatkannya, dalam watt?`, r`The temperature sensor has sinusoidal noise of amplitude 0.1 °C and angular frequency 0.5 rad/s. What is the amplitude of the heater power it causes, in watts?`], '', (4 * hypot(1, 100)) / hypot(21, 100), [r`Dari derau sensor ke daya pemanas besarnya fungsi alih $\left|\frac{C}{1+PC}\right|$. Dengan $200\cdot0.5=100$:

$$40\left|\frac{1+100j}{21+100j}\right| = 39.1\ \text{W/°C}$$

Dikali 0.1 °C didapat 3.91 W. Di frekuensi setinggi ini oven tidak sempat menanggapi. Loopnya seolah terputus, dan derau lewat dengan penguatan $C$.`, r`From the sensor noise to the heater power the size of the transfer function is $\left|\frac{C}{1+PC}\right|$. With $200\cdot0.5=100$:

$$40\left|\frac{1+100j}{21+100j}\right| = 39.1\ \text{W/°C}$$

Times 0.1 °C this gives 3.91 W. At a frequency this high the oven has no time to respond. The loop is as good as cut, and the noise passes with the gain $C$.`])),

  exam('ko-x-tangki', 'ko-linearisasi', 40, ['Tangki dan akar kuadrat', 'A tank and a square root'],
    [r`Air masuk ke sebuah tangki yang luas alasnya $A=2$ m² dengan aliran $q$ (m³/s), dan bocor lewat lubang di dasarnya. Menurut hukum Torricelli kecepatan bocornya sebanding dengan akar dari tinggi air $h$ (meter). Persamaan volumenya

$$2\frac{dh}{dt} = q - 0.04\sqrt h$$

dengan semua besaran dalam satuan SI. Aliran masuk nominalnya $q_0 = 0.06$ m³/s, dan tinggi air saat setimbang dengan aliran itu disebut $h_0$.

Model **linear** di sekitar titik kerja itu memakai simpangan kecil $\delta h=h-h_0$ dan $\delta q=q-q_0$. Akarnya diganti oleh garis singgungnya: $\sqrt h\approx\sqrt{h_0}+\frac{\delta h}{2\sqrt{h_0}}$.`, r`Water enters a tank of base area $A=2$ m² with a flow $q$ (m³/s), and leaks through a hole in its bottom. By Torricelli's law the speed of the leak is proportional to the root of the water level $h$ (metres). The equation for the volume is

$$2\frac{dh}{dt} = q - 0.04\sqrt h$$

with all quantities in SI units. The nominal inflow is $q_0 = 0.06$ m³/s, and the level in equilibrium with that flow is called $h_0$.

The **linear** model around that operating point uses small deviations $\delta h=h-h_0$ and $\delta q=q-q_0$. The root is replaced by its tangent: $\sqrt h\approx\sqrt{h_0}+\frac{\delta h}{2\sqrt{h_0}}$.`], {},
    [r`Cari titik kerjanya dulu, lalu turunan $\sqrt h$ di titik itu.`, r`Find the operating point first, and then the derivative of $\sqrt h$ at that point.`],
    part([r`Berapa tinggi air $h_0$ dalam keadaan setimbang, dalam meter?`, r`What is the equilibrium level $h_0$, in metres?`], '', 2.25, [r`Setimbang berarti $\frac{dh}{dt}=0$, jadi $\sqrt{h_0} = \frac{0.06}{0.04} = 1.5$ dan $h_0=2.25$ m.`, r`Equilibrium means $\frac{dh}{dt}=0$, so $\sqrt{h_0} = \frac{0.06}{0.04} = 1.5$ and $h_0=2.25$ m.`]),
    part([r`Berapa konstanta waktu model linearnya?`, r`What is the time constant of the linear model?`], 's', 150, [r`Masukkan garis singgungnya: $2\frac{d\,\delta h}{dt} = \delta q - \frac{0.04}{2\cdot1.5}\delta h = \delta q-0.01333\,\delta h$.

Konstanta waktunya $\tau = \frac{2}{0.01333}=150$ s.`, r`Insert the tangent: $2\frac{d\,\delta h}{dt} = \delta q - \frac{0.04}{2\cdot1.5}\delta h = \delta q-0.01333\,\delta h$.

The time constant is $\tau = \frac{2}{0.01333}=150$ s.`]),
    part([r`Aliran masuk naik 10% dan tetap di sana. Model linear meramalkan tinggi akhir yang terlalu rendah. Berapa meter selisihnya dari yang sebenarnya?`, r`The inflow rises by 10% and stays there. The linear model predicts a final level that is too low. By how many metres does it differ from the true one?`], '', 0.0225, [r`Sebenarnya $\sqrt h=\frac{0.066}{0.04}=1.65$, jadi $h=2.7225$ m. Model linear memberi $\delta h=\frac{\delta q}{0.01333} = 0.006\cdot75=0.45$, jadi $h=2.70$ m.

Selisihnya 0.0225 m. Itu tepat $\left(\frac{\delta q}{0.04}\right)^2 = 0.15^2$, suku kuadrat yang dibuang waktu melinearkan.`, r`In truth $\sqrt h=\frac{0.066}{0.04}=1.65$, so $h=2.7225$ m. The linear model gives $\delta h=\frac{\delta q}{0.01333} = 0.006\cdot75=0.45$, so $h=2.70$ m.

The difference is 0.0225 m. That is exactly $\left(\frac{\delta q}{0.04}\right)^2 = 0.15^2$, the quadratic term dropped in the linearisation.`]),
    part([r`Aliran masuk dimatikan saat tangki berada di titik kerjanya. Menurut model yang nonlinear, setelah berapa lama tangki **tepat kosong**?`, r`The inflow is shut off while the tank is at its operating point. According to the nonlinear model, after how long is the tank **exactly empty**?`], 's', 150, [r`Dengan $q=0$: $\frac{dh}{\sqrt h} = -0.02\,dt$. Integralkan dari $h_0$ sampai 0: $2\sqrt{h_0} = 0.02t$, jadi $t = \frac{3}{0.02}=150$ s.

Model linear meluruh secara eksponensial dari titik kerjanya, dan tidak menggambarkan pengosongan sejauh ini dengan benar. Ia hanya berlaku untuk simpangan yang kecil.`, r`With $q=0$: $\frac{dh}{\sqrt h} = -0.02\,dt$. Integrate from $h_0$ to 0: $2\sqrt{h_0} = 0.02t$, so $t = \frac{3}{0.02}=150$ s.

The linear model decays exponentially from its operating point, and does not describe an emptying this deep correctly. It holds only for small deviations.`]),
    part([r`Sebuah pengendali mengatur aliran masuk menurut $\delta q = -0.05\,\delta h$. Berapa konstanta waktu model linearnya sekarang?`, r`A controller sets the inflow by $\delta q = -0.05\,\delta h$. What is the time constant of the linear model now?`], 's', 2 / (0.05 + 0.04 / 3), [r`$2\frac{d\,\delta h}{dt} = -(0.01333+0.05)\,\delta h$, jadi $\tau=\frac{2}{0.06333}=31.6$ s. Simpangan sekarang hilang hampir lima kali lebih cepat.`, r`$2\frac{d\,\delta h}{dt} = -(0.01333+0.05)\,\delta h$, so $\tau=\frac{2}{0.06333}=31.6$ s. A deviation now disappears almost five times faster.`])),

  exam('ko-x-drone', 'ko-orde-satu', 50, ['Drone yang melihat masa lalu', 'A drone that sees the past'],
    [r`Komputer di sebuah drone mengatur ketinggiannya dalam langkah-langkah $T = 0.02$ s. Di langkah ke-$n$ ketinggiannya $h[n]$ (meter), dan komputer memerintahkan kecepatan naik $v[n]$ (m/s) yang bertahan selama satu langkah:

$$h[n+1] = h[n] + Tv[n]$$

Ketinggian yang diminta adalah $r$, yang tetap. Sensor ketinggiannya **terlambat satu langkah**, jadi komputer hanya mengenal $h[n-1]$. Pengendalinya sebanding dengan galat yang sudah lewat itu:

$$v[n] = K\left(r - h[n-1]\right)$$

$K$ adalah penguatannya, dalam 1/s. Dengan galat $e[n]=r-h[n]$ kedua persamaan itu menjadi $e[n+1] = e[n]-KT\,e[n-1]$.`, r`The computer in a drone controls its height in steps of $T = 0.02$ s. At step $n$ the height is $h[n]$ (metres), and the computer commands a climbing speed $v[n]$ (m/s) that is held for one step:

$$h[n+1] = h[n] + Tv[n]$$

The requested height is $r$, which is constant. The height sensor is **one step late**, so the computer knows only $h[n-1]$. The controller is proportional to that past error:

$$v[n] = K\left(r - h[n-1]\right)$$

$K$ is the gain, in 1/s. With the error $e[n]=r-h[n]$ the two equations become $e[n+1] = e[n]-KT\,e[n-1]$.`], {},
    [r`Coba $e[n]=z^n$. Didapat $z^2 - z + KT = 0$. Loopnya stabil kalau kedua akarnya punya $|z|<1$.`, r`Try $e[n]=z^n$. This gives $z^2 - z + KT = 0$. The loop is stable if both roots have $|z|<1$.`],
    part([r`Loopnya stabil untuk $K$ di bawah berapa, dalam 1/s?`, r`Below which $K$, in 1/s, is the loop stable?`], '', 50, [r`Untuk $KT>\frac14$ akarnya sepasang bilangan kompleks konjugat. Hasil kali akar adalah $|z|^2 = KT$, dan itu harus kurang dari 1: $K<\frac1{0.02}=50$.

Dengan sensor yang tidak terlambat akarnya $z=1-KT$, dan batasnya $\frac2T = 100$. Satu langkah keterlambatan memotongnya menjadi separuh.`, r`For $KT>\frac14$ the roots are a pair of complex conjugates. The product of the roots is $|z|^2 = KT$, and that must be less than 1: $K<\frac1{0.02}=50$.

With a sensor that is not late the root is $z=1-KT$, and the limit is $\frac2T = 100$. One step of delay cuts it in half.`]),
    part([r`Berapa $K$ terbesar yang tidak membuat ketinggiannya berayun, dalam 1/s?`, r`What is the largest $K$ that does not make the height oscillate, in 1/s?`], '', 12.5, [r`Tidak ada ayunan selama akarnya real. Batasnya diskriminan yang nol: $1 - 4KT = 0$, jadi $K=\frac1{4T}=12.5$.`, r`There is no oscillation as long as the roots are real. The limit is a zero discriminant: $1 - 4KT = 0$, so $K=\frac1{4T}=12.5$.`]),
    part([r`$K$ dipasang di nilai itu. Galat awalnya $e[0] = e[-1] = 1$ m. Setelah berapa langkah galatnya pertama kali di bawah 1 cm?`, r`$K$ is set to that value. The initial error is $e[0] = e[-1] = 1$ m. After how many steps is the error below 1 cm for the first time?`], '', 10, [r`Akarnya kembar, $z=\frac12$, jadi $e[n] = \frac{a + bn}{2^n}$. Dari $e[0]=1$ didapat $a=1$. Dari $e[-1]=2(1-b)=1$ didapat $b=\frac12$.

$e[n] = \frac{1 + n/2}{2^n}$ memberi $e[9] = 0.0107$ dan $e[10] = 0.0059$. Jadi 10 langkah, yaitu 0.2 s.`, r`The root is double, $z=\frac12$, so $e[n] = \frac{a + bn}{2^n}$. From $e[0]=1$ follows $a=1$. From $e[-1]=2(1-b)=1$ follows $b=\frac12$.

$e[n] = \frac{1 + n/2}{2^n}$ gives $e[9] = 0.0107$ and $e[10] = 0.0059$. So 10 steps, which is 0.2 s.`], 0),
    part([r`Angin menambahkan kecepatan tetap 0.3 m/s pada kecepatan yang diperintahkan. Berapa besar galat akhirnya dengan $K = 12.5$, dalam meter?`, r`Wind adds a constant speed of 0.3 m/s to the commanded one. What is the size of the final error with $K = 12.5$, in metres?`], '', 0.024, [r`Di keadaan akhir ketinggiannya tetap, jadi kecepatan yang diperintahkan harus tepat melawan angin: $K|e| = 0.3$. Maka $|e|=\frac{0.3}{12.5}=0.024$ m.`, r`In the final state the height is constant, so the commanded speed must exactly oppose the wind: $K|e| = 0.3$. Hence $|e|=\frac{0.3}{12.5}=0.024$ m.`]),
    part([r`Dengan $K = 20$, berapa periode ayunan ketinggiannya?`, r`With $K = 20$, what is the period of the oscillation of the height?`], 's', (2 * PI * 0.02) / Math.acos(0.5 / sqrt(0.4)), [r`Sekarang $KT=0.4$, jadi $z = \sqrt{0.4}\,e^{\pm j\theta}$. Jumlah kedua akarnya 1, jadi $2\sqrt{0.4}\cos\theta=1$ dan $\theta = 37.8°$ per langkah.

Satu periode terdiri dari $\frac{360}{37.8}=9.53$ langkah, yaitu 0.191 s.`, r`Now $KT=0.4$, so $z = \sqrt{0.4}\,e^{\pm j\theta}$. The two roots add up to 1, so $2\sqrt{0.4}\cos\theta=1$ and $\theta = 37.8°$ per step.

One period takes $\frac{360}{37.8}=9.53$ steps, which is 0.191 s.`])),

  exam('ko-x-lonjakan', 'ko-orde-dua', 45, ['Membaca sistem dari satu rekaman', 'Reading a system from one recording'],
    [r`Sebuah sistem punya fungsi alih $P = \frac{K}{s(s+a)}$, tetapi $K$ dan $a$ tidak diketahui. Sistem itu dipasang dalam loop dengan umpan balik satu, artinya keluarannya langsung dikurangkan dari perintahnya. Loop tertutupnya

$$\frac{K}{s^2+as+K} = \frac{\omega_n^2}{s^2+2\zeta\omega_ns+\omega_n^2}$$

$\omega_n$ adalah **frekuensi alami** dan $\zeta$ **rasio redaman**.

Perintahnya dibuat melompat, dan keluarannya direkam. Rekaman itu menunjukkan **lonjakan** 30%: keluarannya naik sampai 1.3 kali nilai akhirnya. Puncak itu tercapai 0.15 s setelah lompatan.

Untuk $\zeta<1$ lonjakannya $e^{-\pi\zeta/\sqrt{1-\zeta^2}}$, dan puncaknya di $t_p=\frac\pi{\omega_d}$ dengan $\omega_d=\omega_n\sqrt{1-\zeta^2}$.`, r`A system has the transfer function $P = \frac{K}{s(s+a)}$, but $K$ and $a$ are unknown. It is placed in a loop with unity feedback, meaning that its output is directly subtracted from the command. The closed loop is

$$\frac{K}{s^2+as+K} = \frac{\omega_n^2}{s^2+2\zeta\omega_ns+\omega_n^2}$$

$\omega_n$ is the **natural frequency** and $\zeta$ the **damping ratio**.

The command is made to jump, and the output is recorded. The recording shows an **overshoot** of 30%: the output rises to 1.3 times its final value. That peak is reached 0.15 s after the jump.

For $\zeta<1$ the overshoot is $e^{-\pi\zeta/\sqrt{1-\zeta^2}}$, and the peak is at $t_p=\frac\pi{\omega_d}$ with $\omega_d=\omega_n\sqrt{1-\zeta^2}$.`], {},
    [r`Lonjakannya menentukan $\zeta$, dan waktu puncaknya menentukan $\omega_d$.`, r`The overshoot fixes $\zeta$, and the peak time fixes $\omega_d$.`],
    part([r`Berapa rasio redaman $\zeta$?`, r`What is the damping ratio $\zeta$?`], '', Z30, [r`Ambil logaritma dari $e^{-\pi\zeta/\sqrt{1-\zeta^2}}=0.3$ dan kuadratkan. Didapat $\zeta = \frac{-\ln0.3}{\sqrt{\pi^2 + \ln^20.3}} = 0.358$.`, r`Take the logarithm of $e^{-\pi\zeta/\sqrt{1-\zeta^2}}=0.3$ and square it. This gives $\zeta = \frac{-\ln0.3}{\sqrt{\pi^2 + \ln^20.3}} = 0.358$.`]),
    part([r`Berapa frekuensi alami $\omega_n$?`, r`What is the natural frequency $\omega_n$?`], 'rad/s', W30, [r`$\omega_d = \frac{\pi}{0.15} = 20.9$ rad/s, jadi $\omega_n = \frac{\omega_d}{\sqrt{1-\zeta^2}} = 22.4$ rad/s.`, r`$\omega_d = \frac{\pi}{0.15} = 20.9$ rad/s, so $\omega_n = \frac{\omega_d}{\sqrt{1-\zeta^2}} = 22.4$ rad/s.`]),
    part([r`Berapa parameter $a$, dalam 1/s?`, r`What is the parameter $a$, in 1/s?`], '', A30, [r`Bandingkan koefisien $s$ di kedua bentuk penyebutnya: $a = 2\zeta\omega_n = 16.1$ /s.`, r`Compare the coefficients of $s$ in the two forms of the denominator: $a = 2\zeta\omega_n = 16.1$ /s.`]),
    part([r`$K$ boleh diubah, sedangkan $a$ tetap. Dengan berapa $K$ harus dikalikan supaya lonjakannya 5%?`, r`$K$ may be changed, while $a$ stays. By what must $K$ be multiplied for an overshoot of 5%?`], '', (Z30 / damping(0.05)) ** 2, [r`Lonjakan 5% membutuhkan $\zeta=0.690$. Karena $\omega_n=\sqrt K$ dan $\zeta=\frac a{2\sqrt K}$, rasio redaman sebanding dengan $\frac{1}{\sqrt K}$.

Faktornya $\left(\frac{0.358}{0.690}\right)^2 = 0.269$.`, r`An overshoot of 5% needs $\zeta=0.690$. Since $\omega_n=\sqrt K$ and $\zeta=\frac a{2\sqrt K}$, the damping ratio is proportional to $\frac{1}{\sqrt K}$.

The factor is $\left(\frac{0.358}{0.690}\right)^2 = 0.269$.`]),
    part([r`Amplitudo ayunannya meluruh menurut $e^{-\zeta\omega_nt}$. Dengan $K$ yang baru itu, kapan faktor ini turun ke 2%?`, r`The amplitude of the oscillation decays as $e^{-\zeta\omega_nt}$. With that new $K$, when does this factor fall to 2%?`], 's', (2 * log(50)) / A30, [r`$\zeta\omega_n = \frac a2 = 8.03$ /s, dan ini tidak bergantung pada $K$. Waktunya $\frac{\ln50}{8.03} = 0.487$ s.

Menurunkan $K$ jadi menghilangkan lonjakan, tetapi tidak membuat sistemnya lebih cepat tenang.`, r`$\zeta\omega_n = \frac a2 = 8.03$ /s, and this does not depend on $K$. The time is $\frac{\ln50}{8.03} = 0.487$ s.

So lowering $K$ removes the overshoot, but it does not make the system settle any sooner.`])),

  exam('ko-x-antena', 'ko-galat', 45, ['Antena yang mengejar satelit', 'An antenna chasing a satellite'],
    [r`Sebuah motor memutar antena supaya selalu mengarah ke satelit. Dari sinyal kendali $u$ ke sudut antena $y$ (derajat) fungsi alihnya

$$P(s) = \frac{1}{s(0.5s+1)}$$

Faktor $\frac1s$ ada karena $u$ menentukan **kecepatan** putar, dan sudut adalah integralnya. Umpan baliknya satu: galat $e=r-y$, dengan $r$ arah satelit, masuk ke pengendali $C$, dan $u=Ce$.

Angin mendorong antena seperti gangguan $d$ yang dijumlahkan dengan $u$ di masukan $P$.

Tuliskan $L=PC$. Kalau loopnya stabil, galat akhirnya bisa dicari dengan teorema nilai akhir: $e(\infty)=\lim_{s\to0}s\,E(s)$, dengan $E=\frac{R-PD}{1+L}$.`, r`A motor turns an antenna so that it always points at a satellite. From the control signal $u$ to the angle of the antenna $y$ (degrees) the transfer function is

$$P(s) = \frac{1}{s(0.5s+1)}$$

The factor $\frac1s$ is there because $u$ sets the turning **speed**, and the angle is its integral. The feedback is unity: the error $e=r-y$, with $r$ the direction of the satellite, enters the controller $C$, and $u=Ce$.

Wind pushes the antenna like a disturbance $d$ that adds to $u$ at the input of $P$.

Write $L=PC$. If the loop is stable, the final error can be found with the final value theorem: $e(\infty)=\lim_{s\to0}s\,E(s)$, with $E=\frac{R-PD}{1+L}$.`], {},
    [r`Perintah yang naik $vt$ punya transformasi $\frac v{s^2}$, dan perintah $\tfrac12at^2$ punya $\frac a{s^3}$.`, r`A command rising as $vt$ has the transform $\frac v{s^2}$, and a command $\tfrac12at^2$ has $\frac a{s^3}$.`],
    part([r`Pengendalinya $C = 8$, dan satelit bergerak 2° per detik. Berapa galat akhirnya, dalam derajat?`, r`The controller is $C = 8$, and the satellite moves at 2° per second. What is the final error, in degrees?`], '', 0.25, [r`$e(\infty)=\frac{v}{K_v}$ dengan $K_v = \lim_{s\to0}sL = 8$. Jadi $e=\frac28 = 0.25°$. Untuk terus berputar 2° per detik motor membutuhkan $u=2$, dan itu hanya datang dari galat.`, r`$e(\infty)=\frac{v}{K_v}$ with $K_v = \lim_{s\to0}sL = 8$. So $e=\frac28 = 0.25°$. To keep turning at 2° per second the motor needs $u=2$, and that comes only from an error.`]),
    part([r`Satelitnya diam, tetapi angin mendorong dengan $d = 0.4$ yang tetap. Berapa besar galat akhirnya dengan $C=8$, dalam derajat?`, r`The satellite stands still, but the wind pushes with a constant $d = 0.4$. What is the size of the final error with $C=8$, in degrees?`], '', 0.05, [r`Kalau antenanya diam, masukan $P$ harus nol: $8e +0.4=0$. Jadi $|e| = 0.05°$.

Integrator di dalam $P$ tidak menolong di sini, karena gangguannya masuk sebelum integrator itu.`, r`If the antenna is at rest, the input of $P$ must be zero: $8e+0.4=0$. So $|e| = 0.05°$.

The integrator inside $P$ does not help here, because the disturbance enters before it.`]),
    part([r`Pengendalinya diberi suku integral: $C = 8 + \frac{K_i}{s}$. Loopnya stabil untuk $K_i$ di bawah berapa?`, r`An integral term is added to the controller: $C = 8 + \frac{K_i}{s}$. Below which $K_i$ is the loop stable?`], '', 16, [r`$1+L=0$ memberi $0.5s^3 + s^2 + 8s + K_i=0$. Menurut Routh, persamaan orde tiga stabil kalau hasil kali kedua koefisien tengahnya melebihi hasil kali kedua koefisien tepinya: $1\cdot8 > 0.5K_i$, jadi $K_i<16$.`, r`$1+L=0$ gives $0.5s^3 + s^2 + 8s + K_i=0$. By Routh, a third-order equation is stable if the product of its two middle coefficients exceeds that of its two outer ones: $1\cdot8 > 0.5K_i$, so $K_i<16$.`]),
    part([r`Dengan $K_i = 4$, satelitnya dipercepat 0.5°/s², yaitu $r = 0.25t^2$. Berapa galat akhirnya, dalam derajat?`, r`With $K_i = 4$, the satellite accelerates at 0.5°/s², that is $r = 0.25t^2$. What is the final error, in degrees?`], '', 0.125, [r`Sekarang $L$ punya dua faktor $\frac1s$. $K_a = \lim_{s\to0} s^2L = K_i=4$, dan $e = \frac{0.5}{4} = 0.125°$.`, r`Now $L$ has two factors $\frac1s$. $K_a = \lim_{s\to0} s^2L = K_i=4$, and $e = \frac{0.5}{4} = 0.125°$.`]),
    part([r`Satelitnya diam, $K_i = 4$, dan semuanya tenang. Lalu angin $d = 0.4$ mulai bertiup dan tidak berhenti. Berapa besar $\int_0^\infty e\,dt$, dalam derajat detik?`, r`The satellite stands still, $K_i = 4$, and everything is at rest. Then the wind $d = 0.4$ starts and does not stop. What is the size of $\int_0^\infty e\,dt$, in degree seconds?`], '', 0.1, [r`Di keadaan akhir $e = 0$, dan pengendali harus tepat melawan angin: $u = -d$. Karena suku proporsionalnya nol, seluruhnya datang dari suku integral: $K_i\int_0^\infty e\,dt = -0.4$.

Besarnya $\frac{0.4}4=0.1$. Tidak ada persamaan diferensial yang harus diselesaikan.`, r`In the final state $e = 0$, and the controller must exactly oppose the wind: $u = -d$. Since the proportional term is zero, all of it comes from the integral term: $K_i\int_0^\infty e\,dt = -0.4$.

The size is $\frac{0.4}4=0.1$. No differential equation had to be solved.`])),

  exam('ko-x-pid', 'ko-pid', 55, ['PID untuk motor cepat', 'A PID for a fast motor'],
    [r`Sebuah motor kecil punya fungsi alih dari sinyal kendali ke sudutnya $P = \frac{500}{s(s+5)}$. Ia dikendalikan oleh PID yang ideal, dengan umpan balik satu:

$$C(s) = K_p + \frac{K_i}{s} + K_ds$$

Sinyal kendalinya jadi jumlah dari tiga suku: satu sebanding dengan galat $e$, satu dengan integral galat, dan satu dengan turunan galat.

Persamaan karakteristik loopnya, $1+PC=0$, berorde tiga. Ketiga penguatan itu dipilih supaya kutub-kutub loop tertutup terletak di $-50$ dan $-30 \pm 30j$ (1/s). Letak kutub yang diminta itu berlaku untuk semua bagian, kecuali disebut lain.`, r`A small motor has the transfer function $P = \frac{500}{s(s+5)}$ from the control signal to its angle. It is controlled by an ideal PID with unity feedback:

$$C(s) = K_p + \frac{K_i}{s} + K_ds$$

The control signal is thus the sum of three terms: one proportional to the error $e$, one to the integral of the error, and one to the derivative of the error.

The characteristic equation of the loop, $1+PC=0$, is of third order. The three gains are chosen so that the closed-loop poles lie at $-50$ and $-30 \pm 30j$ (1/s). Those requested pole positions hold for all parts, unless stated otherwise.`], {},
    [r`Uraikan $(s+50)(s^2+60s+1800)$, lalu cocokkan koefisiennya dengan $s^3+(5+500K_d)s^2+500K_ps+500K_i$.`, r`Expand $(s+50)(s^2+60s+1800)$, and then match its coefficients with $s^3+(5+500K_d)s^2+500K_ps+500K_i$.`],
    part([r`Berapa penguatan turunan $K_d$?`, r`What is the derivative gain $K_d$?`], '', 0.21, [r`Yang diminta: $(s+50)(s^2+60s+1800)=s^3+110s^2+4800s+90\,000$. Koefisien $s^2$: $5 + 500K_d = 110$, jadi $K_d=0.21$.`, r`What is requested: $(s+50)(s^2+60s+1800)=s^3+110s^2+4800s+90\,000$. The coefficient of $s^2$: $5 + 500K_d = 110$, so $K_d=0.21$.`]),
    part([r`Berapa penguatan proporsional $K_p$?`, r`What is the proportional gain $K_p$?`], '', 9.6, [r`Koefisien $s$: $500K_p = 1800 + 50\cdot60=4800$, jadi $K_p=9.6$.`, r`The coefficient of $s$: $500K_p = 1800 + 50\cdot60=4800$, so $K_p=9.6$.`]),
    part([r`Berapa penguatan integral $K_i$?`, r`What is the integral gain $K_i$?`], '', 180, [r`Suku tetapnya: $500K_i = 50\cdot1800=90\,000$, jadi $K_i=180$.`, r`The constant term: $500K_i = 50\cdot1800=90\,000$, so $K_i=180$.`]),
    part([r`$K_p$ dan $K_d$ dibiarkan, sedangkan $K_i$ dinaikkan. Mulai $K_i$ berapa loopnya tidak stabil?`, r`$K_p$ and $K_d$ are left alone, while $K_i$ is raised. From which $K_i$ on is the loop unstable?`], '', 1056, [r`Untuk $s^3+110s^2+4800s+500K_i$ syarat Routh adalah $110\cdot4800 > 500K_i$. Batasnya $K_i=1056$, hampir enam kali nilai yang dipakai.`, r`For $s^3+110s^2+4800s+500K_i$ the Routh condition is $110\cdot4800 > 500K_i$. The limit is $K_i=1056$, almost six times the value in use.`]),
    part([r`Sensor sudutnya berderau: sinus dengan amplitudo 0.001 dan frekuensi sudut 1000 rad/s. Berapa amplitudo keluaran suku turunannya, kalau hanya derau itu yang masuk?`, r`The angle sensor is noisy: a sinusoid of amplitude 0.001 and angular frequency 1000 rad/s. What is the amplitude of the output of the derivative term, if only that noise enters it?`], '', 0.21, [r`Turunan sinus mengalikan amplitudonya dengan $\omega$: $K_d\omega\cdot0.001 = 0.21\cdot1000\cdot0.001 = 0.21$.

Suku proporsionalnya hanya memberi 0.0096. Karena itu suku turunan di alat sungguhan selalu diberi filter lolos rendah.`, r`Differentiating a sinusoid multiplies its amplitude by $\omega$: $K_d\omega\cdot0.001 = 0.21\cdot1000\cdot0.001 = 0.21$.

The proportional term gives only 0.0096. That is why the derivative term in a real device always gets a low-pass filter.`]),
    part([r`Setelah perintah yang besar, aktuatornya jenuh selama 40 ms, dan selama itu galatnya bertahan di 0.5. Berapa yang menumpuk di suku integral, $K_i\int e\,dt$?`, r`After a large command the actuator is saturated for 40 ms, and during that time the error stays at 0.5. How much piles up in the integral term, $K_i\int e\,dt$?`], '', 3.6, [r`$180\cdot0.5\cdot0.04 = 3.6$. Tumpukan ini hanya bisa dikosongkan oleh galat yang negatif, jadi keluarannya harus melewati perintahnya dulu. Itulah lonjakan karena **windup**.`, r`$180\cdot0.5\cdot0.04 = 3.6$. This pile can be drained only by a negative error, so the output must first go past the command. That is the overshoot caused by **windup**.`])),
];

export const CONTROL_LOOP_EXAMS = [

  exam('ko-x-routh', 'ko-routh', 45, ['Batas penguatan tiga kutub', 'The gain limit of three poles'],
    [r`Sebuah sistem dengan tiga kutub, $P = \frac{1}{(s+1)(s+2)(s+4)}$, dipasang dalam loop dengan umpan balik satu dan pengendali $C(s)$. Di tiga pertanyaan pertama pengendalinya hanya sebuah penguatan, $C=K>0$.

Loopnya stabil kalau semua akar persamaan karakteristik $1+PC=0$ punya bagian real yang negatif. **Kriteria Routh** memeriksa itu tanpa mencari akarnya. Untuk $s^3+a_2s^2+a_1s+a_0$ dengan koefisien yang positif syaratnya $a_2a_1>a_0$. Untuk orde yang lebih tinggi kita menyusun tabel Routh: banyaknya pergantian tanda di kolom pertama sama dengan banyaknya akar di setengah bidang kanan.`, r`A system with three poles, $P = \frac{1}{(s+1)(s+2)(s+4)}$, is placed in a loop with unity feedback and a controller $C(s)$. In the first three questions the controller is just a gain, $C=K>0$.

The loop is stable if all roots of the characteristic equation $1+PC=0$ have a negative real part. The **Routh criterion** checks that without finding the roots. For $s^3+a_2s^2+a_1s+a_0$ with positive coefficients the condition is $a_2a_1>a_0$. For higher orders we build the Routh table: the number of sign changes in its first column equals the number of roots in the right half-plane.`], {},
    [r`Persamaannya $s^3 + 7s^2 + 14s + 8 + K=0$. Untuk pertanyaan ketiga, geser sumbunya dengan $s = z - 0.5$.`, r`The equation is $s^3 + 7s^2 + 14s + 8 + K=0$. For the third question shift the axis with $s = z - 0.5$.`],
    part([r`Sampai $K$ berapa loopnya stabil?`, r`Up to which $K$ is the loop stable?`], '', 90, [r`Syaratnya $7\cdot14 > 8 + K$, jadi $K<98-8=90$.`, r`The condition is $7\cdot14 > 8 + K$, so $K<98-8=90$.`]),
    part([r`Tepat di batas itu keluarannya berayun terus. Berapa frekuensi sudutnya?`, r`Exactly at that limit the output keeps oscillating. What is its angular frequency?`], 'rad/s', sqrt(14), [r`Di batasnya baris $s^1$ tabel Routh nol, dan baris $s^2$ memberi dua akar imajinernya: $7s^2 + 98 = 0$, jadi $s=\pm j\sqrt{14}$ dan $\omega=3.74$ rad/s.`, r`At the limit the $s^1$ row of the Routh table is zero, and the $s^2$ row gives the two imaginary roots: $7s^2 + 98 = 0$, so $s=\pm j\sqrt{14}$ and $\omega=3.74$ rad/s.`]),
    part([r`Stabil saja sering tidak cukup. Berapa $K$ terbesar yang membuat semua kutubnya terletak di kiri $-0.5$?`, r`Being merely stable is often not enough. What is the largest $K$ for which all poles lie to the left of $-0.5$?`], '', 40, [r`Dengan $s=z-0.5$ persamaannya menjadi $z^3 + 5.5z^2 + 7.75z + 2.625 + K=0$. Semua $z$ harus di setengah bidang kiri: $5.5\cdot7.75=42.625>2.625+K$.

Jadi $K < 40$, kurang dari separuh batas stabilnya.`, r`With $s=z-0.5$ the equation becomes $z^3 + 5.5z^2 + 7.75z + 2.625 + K=0$. All $z$ must lie in the left half-plane: $5.5\cdot7.75=42.625>2.625+K$.

So $K < 40$, less than half of the stability limit.`]),
    part([r`Pengendalinya diganti $C = 10 + \frac{K_i}{s}$. Di bawah $K_i$ berapa loopnya stabil?`, r`The controller is replaced by $C = 10 + \frac{K_i}{s}$. Below which $K_i$ is the loop stable?`], '', (80 / 7) * 18 / 7, [r`Persamaannya $s^4 + 7s^3 + 14s^2 + 18s + K_i=0$. Elemen pertama baris $s^2$ adalah $\frac{7\cdot14-18}{7} = 11.43$.

Baris $s^1$ harus positif: $11.43\cdot18 > 7K_i$, jadi $K_i<29.4$.`, r`The equation is $s^4 + 7s^3 + 14s^2 + 18s + K_i=0$. The first element of the $s^2$ row is $\frac{7\cdot14-18}{7} = 11.43$.

The $s^1$ row must be positive: $11.43\cdot18 > 7K_i$, so $K_i<29.4$.`]),
    part([r`Dengan $C = 200$, berapa kutub loop tertutup yang terletak di setengah bidang kanan?`, r`With $C = 200$, how many closed-loop poles lie in the right half-plane?`], '', 2, [r`Suku tetapnya $8+200=208$. Kolom pertama tabel Routh: $1,\ 7,\ \frac{98-208}7=-15.7,\ 208$.

Tandanya berganti dua kali, jadi ada dua kutub di kanan: sepasang bilangan kompleks konjugat.`, r`The constant term is $8+200=208$. The first column of the Routh table: $1,\ 7,\ \frac{98-208}7=-15.7,\ 208$.

The sign changes twice, so there are two poles on the right: a pair of complex conjugates.`], 0)),

  exam('ko-x-lintasan', 'ko-root-locus', 45, ['Tiga cabang', 'Three branches'],
    [r`Fungsi alih loop terbuka sebuah sistem adalah $L = \frac{K}{s(s+4)(s+6)}$, dengan umpan balik satu. Kutub-kutub loop tertutupnya adalah akar dari

$$s(s+4)(s+6)+K = s^3+10s^2+24s+K=0$$

Kalau $K$ dinaikkan dari 0 sampai tak hingga, ketiga akar itu bergerak di bidang kompleks. Jejaknya disebut **root locus**. Ia mulai di kutub-kutub loop terbuka: 0, $-4$ dan $-6$. Karena $L$ tidak punya nol, ketiga cabangnya pergi ke tak hingga di sepanjang tiga **asimtot**.

Untuk sepasang kutub kompleks, rasio redaman $\zeta$ didefinisikan oleh $s^2+2\zeta\omega s+\omega^2$, dengan $\omega$ jarak kutub itu dari titik asal.`, r`The open-loop transfer function of a system is $L = \frac{K}{s(s+4)(s+6)}$, with unity feedback. The closed-loop poles are the roots of

$$s(s+4)(s+6)+K = s^3+10s^2+24s+K=0$$

As $K$ is raised from 0 to infinity, those three roots move in the complex plane. Their track is called the **root locus**. It starts at the open-loop poles: 0, $-4$ and $-6$. Since $L$ has no zeros, its three branches go to infinity along three **asymptotes**.

For a pair of complex poles the damping ratio $\zeta$ is defined by $s^2+2\zeta\omega s+\omega^2$, with $\omega$ the distance of the poles from the origin.`], {},
    [r`Koefisien $s^2$ tidak bergantung pada $K$, jadi jumlah ketiga kutub loop tertutup selalu $-10$.`, r`The coefficient of $s^2$ does not depend on $K$, so the three closed-loop poles always add up to $-10$.`],
    part([r`Di titik real mana ketiga asimtotnya berpotongan?`, r`At which real point do the three asymptotes meet?`], '', -10 / 3, [r`Titiknya adalah jumlah kutub dikurangi jumlah nol, dibagi selisih banyaknya: $\frac{0-4-6}{3} = -3.33$.`, r`The point is the sum of the poles minus the sum of the zeros, divided by the difference of their numbers: $\frac{0-4-6}{3} = -3.33$.`]),
    part([r`Di titik mana dua cabang meninggalkan sumbu real?`, r`At which point do two branches leave the real axis?`], '', BREAK, [r`Di sana $K=-s(s+4)(s+6)$ paling besar di antara dua kutub, jadi turunannya nol: $3s^2 + 20s + 24 = 0$. Akarnya $-1.57$ dan $-5.10$.

Lintasan di sumbu real hanya terletak di antara 0 dan $-4$, dan di kiri $-6$. Jadi titiknya $-1.57$.`, r`There $K=-s(s+4)(s+6)$ is largest between two poles, so its derivative is zero: $3s^2 + 20s + 24 = 0$. Its roots are $-1.57$ and $-5.10$.

On the real axis the locus lies only between 0 and $-4$, and to the left of $-6$. So the point is $-1.57$.`]),
    part([r`Berapa $K$ di titik itu?`, r`What is $K$ at that point?`], '', -BREAK * (BREAK + 4) * (BREAK + 6), [r`$K = -s(s+4)(s+6)=1.57\cdot2.43\cdot4.43 = 16.9$. Di atas nilai ini responsnya mulai berayun.`, r`$K = -s(s+4)(s+6)=1.57\cdot2.43\cdot4.43 = 16.9$. Above this value the response starts to oscillate.`]),
    part([r`Untuk $K$ berapa pasangan kutub kompleksnya punya $\zeta = 0.5$?`, r`For which $K$ does the complex pair have $\zeta = 0.5$?`], '', 43.776, [r`Tulis penyebutnya $(s+c)(s^2+\omega s+\omega^2)$, dengan $c$ kutub yang ketiga. Bandingkan koefisiennya: $c + \omega = 10$ dan $\omega(c+\omega) = 24$.

Jadi $\omega = 2.4$, $c = 7.6$, dan $K = c\omega^2 = 43.8$.`, r`Write the denominator as $(s+c)(s^2+\omega s+\omega^2)$, with $c$ the third pole. Compare coefficients: $c + \omega = 10$ and $\omega(c+\omega) = 24$.

So $\omega = 2.4$, $c = 7.6$, and $K = c\omega^2 = 43.8$.`]),
    part([r`Di mana kutub yang ketiga pada $K$ itu?`, r`Where is the third pole at that $K$?`], '', -7.6, [r`Di $-c=-7.6$. Bagian real pasangan kompleksnya $-1.2$, jadi kutub ketiga lebih dari enam kali lebih jauh ke kiri dan cepat hilang. Bentuk responsnya ditentukan oleh pasangan kompleks itu.`, r`At $-c=-7.6$. The real part of the complex pair is $-1.2$, so the third pole lies over six times further to the left and dies out quickly. The shape of the response is set by the complex pair.`]),
    part([r`Berapa $K$ terbesar yang masih stabil?`, r`What is the largest $K$ that is still stable?`], '', 240, [r`Menurut Routh $10\cdot24>K$, jadi batasnya 240.`, r`By Routh $10\cdot24>K$, so the limit is 240.`])),

  exam('ko-x-nyquist', 'ko-nyquist', 50, ['Penguatan yang terlalu kecil juga berbahaya', 'Too little gain is dangerous too'],
    [r`Sebuah sistem tidak stabil sendiri: salah satu kutubnya di $+2$. Bersama pengendali $K>0$ fungsi alih loop terbukanya

$$L(s) = \frac{10K}{(s-2)(s+10)}$$

dan umpan baliknya satu.

**Kriteria Nyquist** membaca kestabilan loop tertutup dari kurva $L(j\omega)$ untuk $\omega$ dari $-\infty$ sampai $\infty$. Loop tertutupnya stabil kalau kurva itu mengelilingi titik $-1$ berlawanan arah jarum jam sebanyak jumlah kutub $L$ di setengah bidang kanan.

**Margin penguatan** adalah faktor yang masih boleh dikalikan ke penguatan sebelum loopnya kehilangan kestabilan. Di sini ada dua: satu ke atas, dan satu ke bawah.`, r`A system is unstable on its own: one of its poles is at $+2$. Together with a controller $K>0$ its open-loop transfer function is

$$L(s) = \frac{10K}{(s-2)(s+10)}$$

and the feedback is unity.

The **Nyquist criterion** reads the stability of the closed loop off the curve $L(j\omega)$ for $\omega$ from $-\infty$ to $\infty$. The closed loop is stable if that curve goes around the point $-1$ counter-clockwise as many times as $L$ has poles in the right half-plane.

A **gain margin** is the factor by which the gain may still be multiplied before the loop loses its stability. Here there are two: one upwards, and one downwards.`], {},
    [r`$L(0) = -\frac K2$. Supaya titik $-1$ dikelilingi, kurvanya harus memotong sumbu real di sebelah kiri $-1$.`, r`$L(0) = -\frac K2$. For the point $-1$ to be encircled, the curve must cross the real axis to the left of $-1$.`],
    part([r`Di atas $K$ berapa loop tertutupnya stabil?`, r`Above which $K$ is the closed loop stable?`], '', 2, [r`Persamaan karakteristiknya $(s-2)(s+10)+10K=s^2 + 8s + 10K - 20=0$. Semua koefisiennya harus positif, jadi $K>2$. Kurva Nyquist mengatakan hal yang sama: $L(0)=-\frac K2$ harus melewati $-1$.`, r`The characteristic equation is $(s-2)(s+10)+10K=s^2 + 8s + 10K - 20=0$. All coefficients must be positive, so $K>2$. The Nyquist curve says the same: $L(0)=-\frac K2$ must go beyond $-1$.`]),
    part([r`Untuk $K = 10$, berapa kali kurva $L$ mengelilingi $-1$ berlawanan arah jarum jam?`, r`For $K = 10$, how many times does the curve $L$ go around $-1$ counter-clockwise?`], '', 1, [r`$L$ punya satu kutub di kanan, dan loop tertutupnya stabil karena $10>2$. Menurut kriteria Nyquist banyaknya putaran harus 1.`, r`$L$ has one pole on the right, and the closed loop is stable because $10>2$. By the Nyquist criterion the number of turns must be 1.`], 0),
    part([r`Aktuatornya ternyata tidak bekerja seketika. Ia menambahkan faktor $\frac{50}{s+50}$ pada $L$. Berapa $K$ terbesar yang stabil sekarang?`, r`The actuator turns out not to act instantly. It adds a factor $\frac{50}{s+50}$ to $L$. What is the largest stable $K$ now?`], '', 23040 / 500, [r`Persamaannya $(s-2)(s+10)(s+50)+500K = s^3 + 58s^2 + 380s + 500K - 1000=0$. Menurut Routh $58\cdot380 > 500K - 1000$, jadi $K<\frac{23\,040}{500}=46.1$.`, r`The equation is $(s-2)(s+10)(s+50)+500K = s^3 + 58s^2 + 380s + 500K - 1000=0$. By Routh $58\cdot380 > 500K - 1000$, so $K<\frac{23\,040}{500}=46.1$.`]),
    part([r`Berapa frekuensi sudut ayunannya di batas atas itu?`, r`What is the angular frequency of the oscillation at that upper limit?`], 'rad/s', sqrt(380), [r`Dengan $s=j\omega$ bagian imajinernya $-\omega^3+380\omega=0$, jadi $\omega=\sqrt{380}=19.5$ rad/s.`, r`With $s=j\omega$ the imaginary part is $-\omega^3+380\omega=0$, so $\omega=\sqrt{380}=19.5$ rad/s.`]),
    part([r`Berapa margin penguatan **ke atas** untuk $K = 10$ dengan aktuator itu?`, r`What is the **upward** gain margin for $K = 10$ with that actuator?`], 'dB', 20 * log10(4.608), [r`Faktornya $\frac{46.08}{10}=4.61$, yaitu 13.3 dB. Ke bawah faktornya $\frac{10}2=5$. Loop ini aman hanya selama penguatannya terletak di antara kedua batas itu.`, r`The factor is $\frac{46.08}{10}=4.61$, which is 13.3 dB. Downwards the factor is $\frac{10}2=5$. This loop is safe only while its gain lies between those two limits.`]),
    part([r`Untuk $K = 10$, berapa nilai akhir keluarannya kalau perintahnya 1? Itu adalah $T(0)$, dengan $T=\frac{L}{1+L}$.`, r`For $K = 10$, what is the final value of the output if the command is 1? That is $T(0)$, with $T=\frac{L}{1+L}$.`], '', 1.25, [r`$L(0)=-5$, jadi $T(0)=\frac{-5}{1-5}=1.25$.

Keluarannya melebihi perintahnya, jadi galatnya negatif. Sistem yang tidak stabil harus didorong ke arah yang berlawanan supaya bisa diam.`, r`$L(0)=-5$, so $T(0)=\frac{-5}{1-5}=1.25$.

The output exceeds the command, so the error is negative. An unstable system must be pushed the opposite way to be held at rest.`])),

  exam('ko-x-margin', 'ko-margin', 45, ['Dua margin dan satu tunda', 'Two margins and one delay'],
    [r`Fungsi alih loop terbuka sebuah sistem, dengan umpan balik satu, adalah

$$L(s) = \frac{4}{s(s+1)(0.1s+1)}$$

Dua angka menunjukkan seberapa jauh loop itu dari ketidakstabilan:

| Margin | Dibaca di | Artinya |
| **Margin penguatan** | frekuensi dengan fase $-180°$ | faktor $\frac1{\lvert L\rvert}$ yang masih boleh dikalikan ke penguatan |
| **Margin fase** $\phi_m$ | frekuensi silang $\omega_c$, tempat $\lvert L\rvert=1$ | fase tambahan yang masih boleh hilang |

Sebuah tunda $\tau$ mengubah fase sebesar $-\omega\tau$ radian, dan tidak mengubah besarnya.`, r`The open-loop transfer function of a system with unity feedback is

$$L(s) = \frac{4}{s(s+1)(0.1s+1)}$$

Two numbers tell how far that loop is from instability:

| Margin | Read at | Meaning |
| **Gain margin** | the frequency where the phase is $-180°$ | the factor $\frac1{\lvert L\rvert}$ by which the gain may still be multiplied |
| **Phase margin** $\phi_m$ | the crossover $\omega_c$, where $\lvert L\rvert=1$ | the extra phase that may still be lost |

A delay $\tau$ changes the phase by $-\omega\tau$ radians, and does not change the magnitude.`], {},
    [r`Frekuensi silangnya harus dicari dengan coba-coba atau kalkulator: $\omega\sqrt{1+\omega^2}\sqrt{1+0.01\omega^2} = 4$.`, r`The crossover must be found by trial and error or with a calculator: $\omega\sqrt{1+\omega^2}\sqrt{1+0.01\omega^2} = 4$.`],
    part([r`Di frekuensi sudut berapa fase $L$ tepat $-180°$?`, r`At which angular frequency is the phase of $L$ exactly $-180°$?`], 'rad/s', sqrt(10), [r`Faktor $\frac1s$ memberi $-90°$, jadi dua faktor yang lain harus memberi $-90°$ lagi: $\arctan\omega + \arctan0.1\omega = 90°$. Itu terjadi kalau $\omega\cdot0.1\omega = 1$, jadi $\omega=\sqrt{10}=3.16$ rad/s.`, r`The factor $\frac1s$ gives $-90°$, so the two others must give another $-90°$: $\arctan\omega + \arctan0.1\omega = 90°$. That happens if $\omega\cdot0.1\omega = 1$, so $\omega=\sqrt{10}=3.16$ rad/s.`]),
    part([r`Berapa margin penguatannya?`, r`What is the gain margin?`], 'dB', 20 * log10(2.75), [r`$|L| = \frac{4}{\sqrt{10}\sqrt{11}\sqrt{1.1}} = \frac{4}{11}$ di frekuensi itu. Penguatannya boleh naik dengan faktor $\frac{11}4=2.75$, yaitu 8.8 dB.`, r`$|L| = \frac{4}{\sqrt{10}\sqrt{11}\sqrt{1.1}} = \frac{4}{11}$ at that frequency. The gain may rise by a factor $\frac{11}4=2.75$, which is 8.8 dB.`]),
    part([r`Berapa frekuensi silang $\omega_c$?`, r`What is the crossover frequency $\omega_c$?`], 'rad/s', WC, [r`Mulai dari $\omega \approx 2$, karena untuk frekuensi itu $\omega^2 \approx 4$, lalu perbaiki. Didapat $\omega_c=1.86$: $1.86\cdot2.11\cdot1.017=3.99$ ✓.`, r`Start from $\omega \approx 2$, since around there $\omega^2 \approx 4$, and refine. This gives $\omega_c=1.86$: $1.86\cdot2.11\cdot1.017=3.99$ ✓.`]),
    part([r`Berapa margin fasenya?`, r`What is the phase margin?`], '°', PM, [r`$\phi_m=180° - 90° - \arctan\omega_c - \arctan0.1\omega_c=17.7°$. Itu jauh di bawah 45° sampai 60° yang biasa diminta, jadi loop ini akan banyak berayun.`, r`$\phi_m=180° - 90° - \arctan\omega_c - \arctan0.1\omega_c=17.7°$. That is far below the 45° to 60° usually asked for, so this loop will oscillate a lot.`]),
    part([r`Berapa tunda tambahan di dalam loop yang tepat membuatnya tidak stabil?`, r`Which extra delay inside the loop just makes it unstable?`], 's', PM / deg / WC, [r`Tunda itu harus menghabiskan seluruh margin fase di $\omega_c$: $\omega_c\tau=\phi_m$, jadi $\tau=\frac{\phi_m}{\omega_c}$ dengan $\phi_m$ dalam radian.`, r`The delay must use up the whole phase margin at $\omega_c$: $\omega_c\tau=\phi_m$, so $\tau=\frac{\phi_m}{\omega_c}$ with $\phi_m$ in radians.`])),

  exam('ko-x-lead', 'ko-kompensasi', 50, ['Menjinakkan massa bebas', 'Taming a free mass'],
    [r`Sebuah benda yang bergerak tanpa gesekan, misalnya satelit yang berputar, menanggapi gaya $u$ per satuan massa menurut $\ddot y=u$. Fungsi alihnya $P = \frac{1}{s^2}$. Fasenya $-180°$ di semua frekuensi, jadi sebuah penguatan saja tidak pernah memberi margin fase.

Margin itu harus datang dari **kompensator lead**

$$C(s) = K\,\frac{\alpha Ts+1}{Ts+1},\qquad \alpha>1$$

Fase $C$ positif di antara $\frac1{\alpha T}$ dan $\frac1T$. Yang terbesar tercapai di $\omega_m=\frac1{T\sqrt\alpha}$. Di sana fasenya $\phi_m$ dengan $\sin\phi_m=\frac{\alpha-1}{\alpha+1}$, dan besarnya $|C|=K\sqrt\alpha$.

Rancanglah $C$ supaya frekuensi silangnya $\omega_c = 10$ rad/s dan margin fasenya 50°, dengan $\alpha$ sekecil mungkin.`, r`A body that moves without friction, such as a turning satellite, responds to a force $u$ per unit mass by $\ddot y=u$. Its transfer function is $P = \frac{1}{s^2}$. Its phase is $-180°$ at all frequencies, so a gain alone never gives any phase margin.

The margin must come from a **lead compensator**

$$C(s) = K\,\frac{\alpha Ts+1}{Ts+1},\qquad \alpha>1$$

The phase of $C$ is positive between $\frac1{\alpha T}$ and $\frac1T$. The largest is reached at $\omega_m=\frac1{T\sqrt\alpha}$. There the phase is $\phi_m$ with $\sin\phi_m=\frac{\alpha-1}{\alpha+1}$, and the magnitude is $|C|=K\sqrt\alpha$.

Design $C$ for a crossover of $\omega_c = 10$ rad/s and a phase margin of 50°, with the smallest possible $\alpha$.`], {},
    [r`Seluruh margin harus datang dari $C$. Taruh puncak fasenya tepat di frekuensi silang, $\omega_m=\omega_c$.`, r`The whole margin must come from $C$. Put its phase peak right at the crossover, $\omega_m=\omega_c$.`],
    part([r`Berapa $\alpha$ yang dibutuhkan?`, r`Which $\alpha$ is needed?`], '', ALPHA, [r`Dari $\sin50°=\frac{\alpha-1}{\alpha+1}$ didapat $\alpha = \frac{1+\sin50°}{1-\sin50°}=7.55$.`, r`From $\sin50°=\frac{\alpha-1}{\alpha+1}$ follows $\alpha = \frac{1+\sin50°}{1-\sin50°}=7.55$.`]),
    part([r`Berapa $T$?`, r`What is $T$?`], 's', 1 / (10 * sqrt(ALPHA)), [r`Puncaknya di $\omega_c$: $T = \frac{1}{\omega_c\sqrt\alpha} = 36.4$ ms.`, r`The peak is at $\omega_c$: $T = \frac{1}{\omega_c\sqrt\alpha} = 36.4$ ms.`]),
    part([r`Berapa $K$?`, r`What is $K$?`], '', 100 / sqrt(ALPHA), [r`Di frekuensi silang $|PC|=1$, jadi $|C(j\omega_c)| = K\sqrt\alpha = \omega_c^2=100$ dan $K=36.4$.`, r`At the crossover $|PC|=1$, so $|C(j\omega_c)| = K\sqrt\alpha = \omega_c^2=100$ and $K=36.4$.`]),
    part([r`Berapa penguatan $C$ untuk derau berfrekuensi sangat tinggi, $|C(j\infty)|$?`, r`What is the gain of $C$ for noise of very high frequency, $|C(j\infty)|$?`], '', 100 * sqrt(ALPHA), [r`$K\alpha=275$, 7.55 kali penguatannya di frekuensi rendah. Usaha dan derau yang lebih besar adalah harga dari fase yang didapat.`, r`$K\alpha=275$, 7.55 times its gain at low frequency. More effort and more noise are the price of the phase that was gained.`]),
    part([r`Berapa tunda tambahan yang masih bisa ditahan loop ini?`, r`How much extra delay can this loop still take?`], 's', 50 / deg / 10, [r`$\frac{\phi_m}{\omega_c}=\frac{0.873}{10}=87$ ms.`, r`$\frac{\phi_m}{\omega_c}=\frac{0.873}{10}=87$ ms.`]),
    part([r`Gaya tetap sebesar 1 (per satuan massa) mendorong bendanya. Berapa simpangan akhirnya dari posisi yang diminta?`, r`A constant force of 1 (per unit mass) pushes the body. What is its final displacement from the requested position?`], '', sqrt(ALPHA) / 100, [r`Di keadaan akhir bendanya diam, jadi pengendali harus melawan gaya itu tepat: $C(0)\,|e|=1$. Simpangannya $\frac{1}{C(0)} = \frac1K=0.0275$. Untuk menghilangkannya dibutuhkan suku integral.`, r`In the final state the body is at rest, so the controller must exactly oppose that force: $C(0)\,|e|=1$. The displacement is $\frac{1}{C(0)} = \frac1K=0.0275$. Removing it takes an integral term.`])),
];

export const CONTROL_STATE_EXAMS = [
  exam('ko-x-keadaan', 'ko-ruang-keadaan', 45, ['Dua kecepatan dalam satu matriks', 'Two speeds in one matrix'],
    [r`Sebuah sistem linear ditulis dalam bentuk ruang keadaan. $x=(x_1,x_2)$ adalah keadaannya, $u$ masukannya, dan $y$ keluarannya:

$$\dot x = Ax+Bu,\qquad y=Cx$$

$$A = \begin{pmatrix}0&1\\-5&-6\end{pmatrix},\qquad B = \begin{pmatrix}0\\1\end{pmatrix},\qquad C = (1\ \ 0)$$

Baris pertamanya mengatakan bahwa $\dot x_1=x_2$: kalau $x_1$ sebuah posisi, $x_2$ adalah kecepatannya. Tanpa masukan penyelesaiannya $x(t)=e^{At}x(0)$, dengan $e^{At}$ eksponensial matriks.

Tiga pertanyaan pertama memakai keadaan awal $x(0) = (1, 0)$ dan $u = 0$.`, r`A linear system is written in state-space form. $x=(x_1,x_2)$ is its state, $u$ its input, and $y$ its output:

$$\dot x = Ax+Bu,\qquad y=Cx$$

$$A = \begin{pmatrix}0&1\\-5&-6\end{pmatrix},\qquad B = \begin{pmatrix}0\\1\end{pmatrix},\qquad C = (1\ \ 0)$$

The first row says that $\dot x_1=x_2$: if $x_1$ is a position, $x_2$ is its velocity. Without an input the solution is $x(t)=e^{At}x(0)$, with $e^{At}$ the matrix exponential.

The first three questions use the initial state $x(0) = (1, 0)$ and $u = 0$.`], {},
    [r`Nilai eigen $A$ memenuhi $s^2+6s+5=0$, jadi $-1$ dan $-5$. Setiap keadaan adalah campuran $e^{-t}$ dan $e^{-5t}$.`, r`The eigenvalues of $A$ satisfy $s^2+6s+5=0$, so they are $-1$ and $-5$. Every state is a mix of $e^{-t}$ and $e^{-5t}$.`],
    part([r`Berapa $x_1$ pada $t=0.5$?`, r`What is $x_1$ at $t=0.5$?`], '', (5 * exp(-0.5) - exp(-2.5)) / 4, [r`Tulis $x_1=ae^{-t}+be^{-5t}$. Syarat awalnya $a+b=1$ dan $\dot x_1(0)=-a-5b=0$, jadi $a=\frac54$ dan $b=-\frac14$.

$x_1(0.5) = \frac{5e^{-0.5} - e^{-2.5}}{4}=0.738$.`, r`Write $x_1=ae^{-t}+be^{-5t}$. The initial conditions are $a+b=1$ and $\dot x_1(0)=-a-5b=0$, so $a=\frac54$ and $b=-\frac14$.

$x_1(0.5) = \frac{5e^{-0.5} - e^{-2.5}}{4}=0.738$.`]),
    part([r`Kapan $x_2$ paling negatif?`, r`When is $x_2$ most negative?`], 's', log(5) / 4, [r`$x_2 =\dot x_1= -\frac54(e^{-t} - e^{-5t})$. Turunannya nol saat $e^{-t}=5e^{-5t}$, yaitu $e^{4t} = 5$ dan $t=\frac{\ln5}4=0.402$ s.`, r`$x_2 =\dot x_1= -\frac54(e^{-t} - e^{-5t})$. Its derivative is zero when $e^{-t}=5e^{-5t}$, that is $e^{4t} = 5$ and $t=\frac{\ln5}4=0.402$ s.`]),
    part([r`Berapa nilai $x_2$ saat itu?`, r`What is the value of $x_2$ then?`], '', -1.25 * (5 ** -0.25 - 5 ** -1.25), [r`Dengan $e^{-t}=5^{-1/4}$: $x_2=-\frac54\left(5^{-1/4} - 5^{-5/4}\right) = -5^{-1/4}=-0.669$.`, r`With $e^{-t}=5^{-1/4}$: $x_2=-\frac54\left(5^{-1/4} - 5^{-5/4}\right) = -5^{-1/4}=-0.669$.`]),
    part([r`Masukannya dibuat tetap, $u=1$. Berapa nilai akhir keluaran $y$, yaitu penguatan DC sistem ini?`, r`The input is made constant, $u=1$. What is the final value of the output $y$, that is, the DC gain of this system?`], '', 0.2, [r`Di keadaan akhir $\dot x=0$, jadi $x=-A^{-1}Bu$ dan penguatannya $-CA^{-1}B$. Dari baris kedua langsung didapat $5x_1=u$, jadi $\frac15$.`, r`In the final state $\dot x=0$, so $x=-A^{-1}Bu$ and the gain is $-CA^{-1}B$. The second row gives it directly: $5x_1=u$, so $\frac15$.`]),
    part([r`Sebuah komputer membutuhkan model per langkah $T = 0.1$ s, jadi ia harus tahu $e^{AT}$. Berapa elemen baris pertama kolom kedua, $\left(e^{AT}\right)_{12}$?`, r`A computer needs a model per step of $T = 0.1$ s, so it must know $e^{AT}$. What is the element in the first row and second column, $\left(e^{AT}\right)_{12}$?`], '', (exp(-0.1) - exp(-0.5)) / 4, [r`Elemen itu adalah $x_1(T)$ kalau mulai dari $x(0)=(0,1)$. Sekarang $a+b=0$ dan $-a-5b=1$, jadi $a=\frac14$ dan $b=-\frac14$.

$\frac{e^{-0.1} - e^{-0.5}}{4}=0.0746$.`, r`That element is $x_1(T)$ when starting from $x(0)=(0,1)$. Now $a+b=0$ and $-a-5b=1$, so $a=\frac14$ and $b=-\frac14$.

$\frac{e^{-0.1} - e^{-0.5}}{4}=0.0746$.`]),
    part([r`Dipasang umpan balik $u = -kx_1$. Untuk $k$ berapa kedua nilai eigennya sama?`, r`Feedback $u = -kx_1$ is added. For which $k$ are the two eigenvalues equal?`], '', 4, [r`Persamaan karakteristiknya menjadi $s^2 + 6s + 5 + k=0$. Akarnya kembar kalau $5 + k = 3^2$, jadi $k=4$, dan keduanya di $-3$.`, r`The characteristic equation becomes $s^2 + 6s + 5 + k=0$. It has a double root if $5 + k = 3^2$, so $k=4$, and both are at $-3$.`])),

  exam('ko-x-wahana', 'ko-umpan-keadaan', 50, ['Dari jatuh ke diam', 'From falling to rest'],
    [r`Soal ini tentang dua benda.

**Benda pertama** adalah wahana yang tidak stabil, seperti tongkat yang ditegakkan di tangan. Simpangannya $x$ dari posisi tegak memenuhi

$$\ddot x = 9x + u$$

dengan $u$ percepatan yang diberikan aktuator. Tanpa kendali simpangannya tumbuh seperti $e^{3t}$. Pertanyaan 1 sampai 3 membahas wahana ini.

**Benda kedua** bebas bergerak, $\ddot x = u$. Ia harus dipindahkan sejauh $d=1$ m dalam waktu $T=2$ s, dan harus diam di awal maupun di akhir. Pertanyaan 4 sampai 6 membahas benda ini. Usahanya diukur dengan $\int_0^2u^2\,dt$.`, r`This problem is about two bodies.

The **first body** is an unstable vehicle, like a stick balanced on a hand. Its deviation $x$ from the upright position satisfies

$$\ddot x = 9x + u$$

with $u$ the acceleration supplied by the actuator. Without control the deviation grows like $e^{3t}$. Questions 1 to 3 are about this vehicle.

The **second body** moves freely, $\ddot x = u$. It must be moved over a distance $d=1$ m in a time $T=2$ s, and must be at rest both at the start and at the end. Questions 4 to 6 are about this body. The effort is measured by $\int_0^2u^2\,dt$.`], {},
    [r`Gerakan yang paling hemat, dengan $\int u^2\,dt$ terkecil, punya $u$ yang berubah linear terhadap waktu.`, r`The most economical move, with the smallest $\int u^2\,dt$, has a $u$ that changes linearly in time.`],
    part([r`Wahana dikendalikan dengan $u = -k_1x - k_2\dot x$. Kutub yang diminta $-3 \pm 3j$. Berapa $k_1$?`, r`The vehicle is controlled by $u = -k_1x - k_2\dot x$. The requested poles are $-3 \pm 3j$. What is $k_1$?`], '', 27, [r`Persamaannya $s^2+k_2s+(k_1-9)=0$. Yang diminta $(s+3)^2+9=s^2+6s+18$. Jadi $k_1 - 9 = 18$ dan $k_1=27$.`, r`The equation is $s^2+k_2s+(k_1-9)=0$. What is requested is $(s+3)^2+9=s^2+6s+18$. So $k_1 - 9 = 18$ and $k_1=27$.`]),
    part([r`Berapa $k_2$?`, r`What is $k_2$?`], '', 6, [r`Bandingkan koefisien $s$: $k_2=6$.`, r`Compare the coefficients of $s$: $k_2=6$.`]),
    part([r`Aktuatornya hanya sanggup $|u| \le 2$. Wahana mulai dari keadaan diam di $x(0)$. Berapa $x(0)$ terbesar yang **masih mungkin** diselamatkan, dengan pengendali apa pun?`, r`The actuator can only supply $|u| \le 2$. The vehicle starts at rest at $x(0)$. What is the largest $x(0)$ that **can still** be saved, by any controller whatsoever?`], '', 2 / 9, [r`Kalau $9x > 2$, percepatannya $9x+u$ selalu menjauh dari nol, apa pun $u$-nya. Wahana yang mulai dari diam jadi tidak akan pernah kembali. Batasnya $\frac29=0.222$.

Umpan balik di atas mencapai $|u|=2$ sudah di $x = \frac{2}{27}=0.074$.`, r`If $9x > 2$, the acceleration $9x+u$ always points away from zero, whatever $u$ is. A vehicle starting at rest will then never come back. The limit is $\frac29=0.222$.

The feedback above reaches $|u|=2$ already at $x = \frac{2}{27}=0.074$.`]),
    part([r`Benda kedua dipindahkan dengan cara yang paling hemat. Berapa $\int_0^2u^2dt$ yang terkecil itu, dalam m²/s³?`, r`The second body is moved in the most economical way. What is that smallest $\int_0^2u^2dt$, in m²/s³?`], '', 1.5, [r`Tulis $u=u_0\left(1-\frac{2t}T\right)$, supaya kecepatan akhirnya nol. Integralkan dua kali: jaraknya $\frac{u_0T^2}6=d$, jadi $u_0=\frac{6d}{T^2}$.

$\int_0^Tu^2dt=\frac{u_0^2T}3=\frac{12d^2}{T^3}=\frac{12}8=1.5$.`, r`Write $u=u_0\left(1-\frac{2t}T\right)$, so that the final velocity is zero. Integrate twice: the distance is $\frac{u_0T^2}6=d$, so $u_0=\frac{6d}{T^2}$.

$\int_0^Tu^2dt=\frac{u_0^2T}3=\frac{12d^2}{T^3}=\frac{12}8=1.5$.`]),
    part([r`Berapa $|u|$ terbesar dalam gerakan yang hemat itu, dalam m/s²?`, r`What is the largest $|u|$ in that economical move, in m/s²?`], '', 1.5, [r`$|u|$ terbesar di awal dan di akhir: $u_0=\frac{6d}{T^2} = \frac64=1.5$.`, r`$|u|$ is largest at the start and at the end: $u_0=\frac{6d}{T^2} = \frac64=1.5$.`]),
    part([r`Sekarang yang dibatasi adalah $|u|$, dan usahanya tidak dihitung. Berapa batas terkecil, dalam m/s², yang masih cukup untuk pindah 1 m dalam 2 s?`, r`Now $|u|$ is what is limited, and the effort does not count. What is the smallest limit, in m/s², that still suffices to move 1 m in 2 s?`], '', 1, [r`Yang tercepat adalah penuh ke depan selama separuh waktu, lalu penuh ke belakang. Jaraknya $2\cdot\frac12u\left(\frac T2\right)^2=\frac{uT^2}{4}$, jadi $u=\frac{4d}{T^2}=1$.

Batasnya lebih rendah dari 1.5, tetapi usahanya $\int u^2dt=2$, lebih besar dari 1.5.`, r`The fastest way is full forward for half the time, and then full backward. The distance is $2\cdot\frac12u\left(\frac T2\right)^2=\frac{uT^2}{4}$, so $u=\frac{4d}{T^2}=1$.

The limit is lower than 1.5, but the effort is $\int u^2dt=2$, larger than 1.5.`])),

  exam('ko-x-lqr', 'ko-lqr', 40, ['Harga dari kestabilan', 'The price of stability'],
    [r`Sebuah sistem dengan satu keadaan tidak stabil: $\dot x = 2x + u$. Ia mulai di $x(0) = 1$, dan harus dibawa ke nol. Kita mengukur biayanya dengan

$$J = \int_0^\infty\left(qx^2 + u^2\right)dt$$

Bilangan $q\ge0$ mengatur seberapa mahal simpangan dibandingkan dengan usaha. Kecuali disebut lain $q = 12$.

Pengendali yang membuat $J$ sekecil mungkin disebut **LQR**. Bentuknya $u=-Kx$. Penguatannya $K=P$, dengan $P$ akar positif dari persamaan Riccati, yang di sini berbunyi

$$4P - P^2 + q = 0$$

Biaya terkecilnya $P\,x(0)^2$. Untuk $K$ lain yang menstabilkan, $x(t)=e^{(2-K)t}$, dan $J$ bisa dihitung langsung.`, r`A system with one state is unstable: $\dot x = 2x + u$. It starts at $x(0) = 1$, and must be brought to zero. We measure the cost by

$$J = \int_0^\infty\left(qx^2 + u^2\right)dt$$

The number $q\ge0$ sets how expensive a deviation is compared with effort. Unless stated otherwise $q = 12$.

The controller that makes $J$ as small as possible is called the **LQR**. Its form is $u=-Kx$. The gain is $K=P$, with $P$ the positive root of the Riccati equation, which reads here

$$4P - P^2 + q = 0$$

The smallest cost is $P\,x(0)^2$. For any other stabilising $K$, $x(t)=e^{(2-K)t}$, and $J$ can be computed directly.`], {},
    [r`Akar positifnya $P=2+\sqrt{4+q}$, jadi kutub loop tertutupnya $2-P=-\sqrt{4+q}$.`, r`The positive root is $P=2+\sqrt{4+q}$, so the closed-loop pole is $2-P=-\sqrt{4+q}$.`],
    part([r`Berapa penguatan $K$ yang optimal?`, r`What is the optimal gain $K$?`], '', 6, [r`$K=P = 2 + \sqrt{4+12}=6$.`, r`$K=P = 2 + \sqrt{4+12}=6$.`]),
    part([r`Di mana kutub loop tertutupnya?`, r`Where is the closed-loop pole?`], '', -4, [r`$\dot x=(2-6)x$, jadi kutubnya $-4$.`, r`$\dot x=(2-6)x$, so the pole is $-4$.`]),
    part([r`Berapa biaya $J$ kalau yang dipakai bukan $K=6$, tetapi $K = 5$?`, r`What is the cost $J$ if $K = 5$ is used instead of $K=6$?`], '', 37 / 6, [r`$x = e^{-3t}$ dan $u=-5x$, jadi $J=\int_0^\infty(12+25)e^{-6t}dt=\frac{37}{6} = 6.17$. Yang optimal memberi 6.

Di dekat optimum biayanya hampir tidak berubah, jadi penguatannya tidak perlu tepat.`, r`$x = e^{-3t}$ and $u=-5x$, so $J=\int_0^\infty(12+25)e^{-6t}dt=\frac{37}{6} = 6.17$. The optimum gives 6.

Near the optimum the cost hardly changes, so the gain need not be exact.`]),
    part([r`Aktuatornya melemah, sehingga hanya sebagian $\gamma$ dari perintahnya yang terlaksana: $u=-6\gamma x$. Di bawah $\gamma$ berapa loopnya tidak stabil?`, r`The actuator weakens, so only a fraction $\gamma$ of its command is carried out: $u=-6\gamma x$. Below which $\gamma$ is the loop unstable?`], '', 1 / 3, [r`Kestabilan membutuhkan $6\gamma > 2$, jadi $\gamma>\frac13$. Teori LQR menjamin bahwa loopnya selalu tahan paling sedikit sampai $\gamma=\frac12$.`, r`Stability needs $6\gamma > 2$, so $\gamma>\frac13$. LQR theory guarantees that the loop always survives at least down to $\gamma=\frac12$.`]),
    part([r`Simpangan dianggap hampir tidak penting, $q \to 0$. Ke berapa $K$ mendekat?`, r`Deviations are considered almost unimportant, $q \to 0$. Which value does $K$ approach?`], '', 4, [r`$K=2 + \sqrt4=4$, dan kutubnya $-2$, cermin dari $+2$ yang tidak stabil.

Yang paling hemat bukan $K$ yang sedikit di atas 2. Dengan $K$ seperti itu simpangannya hilang terlalu pelan, dan usahanya harus diberikan terlalu lama.`, r`$K=2 + \sqrt4=4$, and the pole is $-2$, the mirror image of the unstable $+2$.

The cheapest is not a $K$ just above 2. With such a $K$ the deviation vanishes too slowly, and effort must be supplied for too long.`]),
    part([r`Berapa $q$ yang membuat kutub loop tertutupnya di $-10$?`, r`Which $q$ puts the closed-loop pole at $-10$?`], '', 96, [r`$\sqrt{4+q} = 10$, jadi $q=96$. Penguatannya 12.`, r`$\sqrt{4+q} = 10$, so $q=96$. The gain is then 12.`])),

  exam('ko-x-pengamat', 'ko-pengamat', 45, ['Kecepatan tanpa sensor kecepatan', 'Velocity without a velocity sensor'],
    [r`Sebuah kereta kecil punya posisi $p$ (meter) dan kecepatan $v$ (m/s), dengan

$$\dot p = v,\qquad \dot v = -5v + u$$

Suku $-5v$ adalah gesekan, dan $u$ percepatan dari motor. Hanya $p$ yang diukur. Kecepatannya diperkirakan oleh sebuah **pengamat**: tiruan dari model itu yang terus-menerus dibetulkan dengan selisih antara posisi terukur dan posisi perkiraan. Tanda topi berarti perkiraan:

$$\dot{\hat p} = \hat v+l_1(p-\hat p),\qquad \dot{\hat v} = -5\hat v+u+l_2(p-\hat p)$$

Galat perkiraannya $e_p=p-\hat p$ dan $e_v=v-\hat v$. Bilangan $l_1$ dan $l_2$ dipilih supaya kedua kutub dari persamaan galat itu terletak di $-20$ (1/s).`, r`A small cart has the position $p$ (metres) and the velocity $v$ (m/s), with

$$\dot p = v,\qquad \dot v = -5v + u$$

The term $-5v$ is friction, and $u$ the acceleration from the motor. Only $p$ is measured. The velocity is estimated by an **observer**: a copy of the model that is corrected all the time with the difference between the measured and the estimated position. A hat means an estimate:

$$\dot{\hat p} = \hat v+l_1(p-\hat p),\qquad \dot{\hat v} = -5\hat v+u+l_2(p-\hat p)$$

The estimation errors are $e_p=p-\hat p$ and $e_v=v-\hat v$. The numbers $l_1$ and $l_2$ are chosen so that both poles of the error equation lie at $-20$ (1/s).`], {},
    [r`Kurangkan persamaannya: $\dot e_p = -l_1e_p + e_v$ dan $\dot e_v = -l_2e_p - 5e_v$. Masukan $u$ hilang.`, r`Subtract the equations: $\dot e_p = -l_1e_p + e_v$ and $\dot e_v = -l_2e_p - 5e_v$. The input $u$ drops out.`],
    part([r`Berapa $l_1$, dalam 1/s?`, r`What is $l_1$, in 1/s?`], '', 35, [r`Persamaan karakteristik galatnya $(s+l_1)(s+5)+l_2=0$. Yang diminta $(s+20)^2=s^2+40s+400$. Koefisien $s$: $l_1 + 5 = 40$, jadi $l_1=35$.`, r`The characteristic equation of the error is $(s+l_1)(s+5)+l_2=0$. What is requested is $(s+20)^2=s^2+40s+400$. The coefficient of $s$: $l_1 + 5 = 40$, so $l_1=35$.`]),
    part([r`Berapa $l_2$, dalam 1/s²?`, r`What is $l_2$, in 1/s²?`], '', 225, [r`Suku tetapnya $5l_1 + l_2 = 400$, jadi $l_2=400-175=225$.`, r`The constant term is $5l_1 + l_2 = 400$, so $l_2=400-175=225$.`]),
    part([r`Pengamat mulai dengan posisi yang benar tetapi tidak tahu kecepatannya: $e_p = 0$ dan $e_v = 1$ m/s. Berapa galat posisi terbesar yang muncul, dalam meter?`, r`The observer starts with the right position but does not know the velocity: $e_p = 0$ and $e_v = 1$ m/s. What is the largest position error that appears, in metres?`], '', 0.05 / E, [r`Kutubnya kembar, $e_p(0)=0$ dan $\dot e_p(0)=1$, jadi $e_p = te^{-20t}$. Turunannya nol di $t=\frac1{20}=0.05$ s, dan di sana $e_p=\frac{0.05}e=0.0184$ m.`, r`The pole is double, $e_p(0)=0$ and $\dot e_p(0)=1$, so $e_p = te^{-20t}$. Its derivative is zero at $t=\frac1{20}=0.05$ s, and there $e_p=\frac{0.05}e=0.0184$ m.`]),
    part([r`Lintasannya ternyata miring, sehingga ada percepatan tetap 10 m/s² yang tidak ada di model. Berapa galat posisi akhirnya, dalam meter?`, r`The track turns out to slope, so there is a constant acceleration of 10 m/s² that is missing from the model. What is the final position error, in metres?`], '', 0.025, [r`Sekarang $\dot e_v = -225e_p - 5e_v+10$. Di keadaan akhir kedua turunannya nol: $e_v = 35e_p$, dan $225e_p + 175e_p = 10$.

Jadi $e_p=\frac{10}{400}=0.025$ m.`, r`Now $\dot e_v = -225e_p - 5e_v+10$. In the final state both derivatives are zero: $e_v = 35e_p$, and $225e_p + 175e_p = 10$.

So $e_p=\frac{10}{400}=0.025$ m.`]),
    part([r`Berapa galat kecepatannya di keadaan akhir itu?`, r`What is the velocity error in that final state?`], 'm/s', 0.875, [r`$e_v=35\cdot0.025=0.875$ m/s. Pengamat mewarisi semua kesalahan modelnya, dan di sini kesalahan itu tidak hilang dengan menunggu.

Obatnya adalah menambahkan gangguan yang tetap itu sebagai keadaan ketiga yang ikut diperkirakan.`, r`$e_v=35\cdot0.025=0.875$ m/s. An observer inherits every error of its model, and here the error does not go away by waiting.

The cure is to add that constant disturbance as a third state, to be estimated along with the others.`])),
];

export const CONTROL_REAL_EXAMS = [
  exam('ko-x-relay', 'ko-deskripsi', 50, ['Relay yang bernyanyi', 'The relay that sings'],
    [r`Pengendali yang paling sederhana adalah **relay**: keluarannya $+5$ kalau galatnya positif, dan $-5$ kalau galatnya negatif. Relay ini mengendalikan sistem $G(s) = \frac{2}{s(s+1)(s+4)}$ dengan umpan balik satu, dan perintahnya nol. Loop seperti ini tidak pernah diam, tetapi berayun terus dalam sebuah **siklus batas**.

Kita memperkirakan ayunan itu dengan **fungsi deskripsi**. Kalau masukan relay sinus dengan amplitudo $A$, keluarannya gelombang kotak. Harmonik pertamanya beramplitudo $\frac{4\cdot5}\pi$, jadi "penguatan" relay adalah $N(A)=\frac{4\cdot5}{\pi A}$. Harmonik yang lebih tinggi diabaikan, karena $G$ meredamnya. Siklus batas terjadi kalau

$$N(A)\,G(j\omega)=-1$$

Untuk penguat yang keluarannya jenuh, fungsi deskripsinya lain. Kalau masukannya beramplitudo $A$ dan mulai jenuh di $\pm5$, maka dengan $x=\frac5A<1$

$$N = \frac2\pi\left(\arcsin x + x\sqrt{1-x^2}\right)$$`, r`The simplest controller of all is a **relay**: its output is $+5$ if the error is positive, and $-5$ if the error is negative. This relay controls the system $G(s) = \frac{2}{s(s+1)(s+4)}$ with unity feedback, and the command is zero. Such a loop never comes to rest, but keeps swinging in a **limit cycle**.

We estimate that swing with a **describing function**. If the input of the relay is a sinusoid of amplitude $A$, its output is a square wave. The first harmonic of that has the amplitude $\frac{4\cdot5}\pi$, so the "gain" of the relay is $N(A)=\frac{4\cdot5}{\pi A}$. Higher harmonics are neglected, because $G$ damps them. A limit cycle occurs if

$$N(A)\,G(j\omega)=-1$$

For an amplifier whose output saturates the describing function is different. If its input has amplitude $A$ and starts to saturate at $\pm5$, then with $x=\frac5A<1$

$$N = \frac2\pi\left(\arcsin x + x\sqrt{1-x^2}\right)$$`], {},
    [r`$N$ real dan positif, jadi fase $G$ harus $-180°$. Cari dulu frekuensinya, lalu amplitudonya.`, r`$N$ is real and positive, so the phase of $G$ must be $-180°$. Find the frequency first, and then the amplitude.`],
    part([r`Berapa periode ayunan yang diramalkan?`, r`What period of oscillation is predicted?`], 's', PI, [r`Penyebut $G$ adalah $s^3 + 5s^2 + 4s$. Dengan $s=j\omega$ bagian imajinernya $4\omega-\omega^3$, dan itu nol di $\omega = 2$ rad/s. Periodenya $\frac{2\pi}2=\pi$ s.`, r`The denominator of $G$ is $s^3 + 5s^2 + 4s$. With $s=j\omega$ its imaginary part is $4\omega-\omega^3$, which is zero at $\omega = 2$ rad/s. The period is $\frac{2\pi}2=\pi$ s.`]),
    part([r`Berapa amplitudo keluaran sistemnya?`, r`What is the amplitude of the output of the system?`], '', 2 / PI, [r`Di $\omega=2$ penyebutnya $-5\cdot4=-20$, jadi $|G(2j)| = 0.1$. Keluarannya adalah harmonik pertama relay dikali itu: $A = \frac{4\cdot5}{\pi}\cdot0.1=0.637$.`, r`At $\omega=2$ the denominator is $-5\cdot4=-20$, so $|G(2j)| = 0.1$. The output is the first harmonic of the relay times that: $A = \frac{4\cdot5}{\pi}\cdot0.1=0.637$.`]),
    part([r`Penala PID otomatis memakai ayunan seperti ini untuk mengukur $K_u$, penguatan yang tepat membuat loopnya berayun. Berapa $K_u$ yang dilaporkannya?`, r`An automatic PID tuner uses a swing like this to measure $K_u$, the gain that just makes the loop oscillate. Which $K_u$ does it report?`], '', 10, [r`$K_u=N(A)=\frac{4\cdot5}{\pi A}=\frac1{|G(2j)|}=10$. Routh memberi hal yang sama: $5\cdot4=2K_u$.`, r`$K_u=N(A)=\frac{4\cdot5}{\pi A}=\frac1{|G(2j)|}=10$. Routh gives the same: $5\cdot4=2K_u$.`]),
    part([r`Harmonik ketiga dari gelombang kotak beramplitudo sepertiga harmonik pertamanya. Berapa persen harmonik ketiga itu dari harmonik pertama di **keluaran** $G$?`, r`The third harmonic of a square wave has a third of the amplitude of its first. How large is that third harmonic at the **output** of $G$, in percent of the first?`], '%', (100 / 3) * (2 / (6 * sqrt(37) * sqrt(52))) / 0.1, [r`Harmonik ketiga berfrekuensi 6 rad/s. $|G(6j)|=\frac2{6\sqrt{37}\sqrt{52}}=0.0076$, jadi perbandingannya $\frac13\cdot\frac{0.0076}{0.1}=2.5\%$.

Yang sampai di relay hampir sinus murni, jadi ramalannya bisa dipercaya.`, r`The third harmonic has a frequency of 6 rad/s. $|G(6j)|=\frac2{6\sqrt{37}\sqrt{52}}=0.0076$, so the ratio is $\frac13\cdot\frac{0.0076}{0.1}=2.5\%$.

What reaches the relay is almost a pure sinusoid, so the prediction can be trusted.`]),
    part([r`Relay diganti penguat dengan penguatan 25, yang keluarannya jenuh di $\pm5$. Berapa nilai $N$ dari saturasi itu di siklus batasnya?`, r`The relay is replaced by an amplifier of gain 25, whose output saturates at $\pm5$. What is the value of $N$ of that saturation on the limit cycle?`], '', 0.4, [r`Penguatan totalnya harus lagi $K_u$: $25N = 10$, jadi $N=0.4$.`, r`The total gain must again be $K_u$: $25N = 10$, so $N=0.4$.`]),
    part([r`Berapa amplitudo sinyal di dalam penguat itu, sesudah dikalikan 25 tetapi **sebelum** dipotong saturasi?`, r`What is the amplitude of the signal inside that amplifier, after multiplication by 25 but **before** the saturation clips it?`], '', SAT, [r`Selesaikan $\frac2\pi\left(\arcsin x + x\sqrt{1-x^2}\right) = 0.4$ secara numerik. Didapat $x = 0.320$, jadi $A = \frac5x=15.6$. Sinyalnya diminta tiga kali lebih besar dari yang bisa diberikan.`, r`Solve $\frac2\pi\left(\arcsin x + x\sqrt{1-x^2}\right) = 0.4$ numerically. This gives $x = 0.320$, so $A = \frac5x=15.6$. The signal asked for is three times what can be delivered.`])),

  exam('ko-x-digital', 'ko-tunda', 50, ['Memilih laju komputer', 'Choosing the computer rate'],
    [r`Sistem $P = \frac{1}{s(s+10)}$ dikendalikan oleh komputer. Setiap $T$ detik komputer membaca keluaran $y$, menghitung $u = K(r-y)$, dan menahan $u$ itu sampai langkah berikutnya. Itu disebut **penahan orde nol**. Kecuali disebut lain $T = 50$ ms.

Penahan itu berlaku kira-kira seperti tunda $\frac T2$. Kalau perhitungannya sendiri makan waktu satu langkah penuh, tundanya bertambah $T$ lagi. Sebuah tunda $\tau$ mengurangi fase di frekuensi $\omega$ sebesar $\omega\tau$ radian.

Model diskrit yang tepat untuk sistem ini, dengan $E = e^{-10T}$, punya persamaan karakteristik

$$(z-1)(z-E)+\frac K{100}\Big[(10T-1+E)z+(1-E-10TE)\Big]=0$$

Loopnya stabil kalau kedua akarnya punya $|z|<1$.`, r`The system $P = \frac{1}{s(s+10)}$ is controlled by a computer. Every $T$ seconds the computer reads the output $y$, computes $u = K(r-y)$, and holds that $u$ until the next step. That is called a **zero-order hold**. Unless stated otherwise $T = 50$ ms.

The hold acts roughly like a delay of $\frac T2$. If the computation itself takes one full step, another $T$ is added to the delay. A delay $\tau$ reduces the phase at the frequency $\omega$ by $\omega\tau$ radians.

The exact discrete model of this system, with $E = e^{-10T}$, has the characteristic equation

$$(z-1)(z-E)+\frac K{100}\Big[(10T-1+E)z+(1-E-10TE)\Big]=0$$

The loop is stable if both of its roots have $|z|<1$.`], {},
    [r`Untuk sepasang akar kompleks, $|z|^2$ sama dengan suku tetap dari persamaan kuadratnya.`, r`For a pair of complex roots, $|z|^2$ equals the constant term of the quadratic equation.`],
    part([r`Frekuensi silangnya $\omega_c = 5$ rad/s, dan perhitungannya makan waktu satu langkah penuh. Berapa derajat fase yang hilang di sana?`, r`The crossover is at $\omega_c = 5$ rad/s, and the computation takes one full step. How many degrees of phase are lost there?`], '°', 0.375 * deg, [r`Tundanya $1.5T=75$ ms, jadi fase yang hilang $0.075\cdot5 = 0.375$ rad, yaitu 21.5°.`, r`The delay is $1.5T=75$ ms, so the phase lost is $0.075\cdot5 = 0.375$ rad, which is 21.5°.`]),
    part([r`Berapa laju sampling yang dibutuhkan supaya yang hilang hanya 10°, dengan tunda $1.5T$ yang sama?`, r`Which sampling rate is needed for a loss of only 10°, with the same delay of $1.5T$?`], 'Hz', (7.5 * deg) / 10, [r`$1.5T\cdot5=10°=0.1745$ rad, jadi $T = \frac{0.1745}{7.5}=23.3$ ms, dan lajunya 43 Hz. Itu sekitar 54 kali frekuensi silangnya, yang besarnya 0.8 Hz.`, r`$1.5T\cdot5=10°=0.1745$ rad, so $T = \frac{0.1745}{7.5}=23.3$ ms, and the rate is 43 Hz. That is about 54 times the crossover frequency, which is 0.8 Hz.`]),
    part([r`Untuk $K=0$ model diskritnya punya kutub di $z=1$. Di mana kutubnya yang kedua?`, r`For $K=0$ the discrete model has a pole at $z=1$. Where is its second pole?`], '', E5, [r`Di $E=e^{-10T}=e^{-0.5}=0.607$. Kutub kontinu $s$ selalu menjadi $z=e^{sT}$.`, r`At $E=e^{-10T}=e^{-0.5}=0.607$. A continuous pole $s$ always becomes $z=e^{sT}$.`]),
    part([r`Waktu hitungnya sekarang diabaikan. Berapa $K$ terbesar yang stabil menurut model diskrit yang tepat?`, r`The computing time is now neglected. What is the largest stable $K$ according to the exact discrete model?`], '', (100 * (1 - E5)) / (1 - 1.5 * E5), [r`Di batasnya suku tetap persamaan itu tepat 1: $E + \frac{K}{100}(1 - E - 0.5E) = 1$.

Jadi $K=\frac{100(1-E)}{1-1.5E}=436$. Dengan pengendali kontinu tidak ada batas seperti ini.`, r`At the limit the constant term of that equation is exactly 1: $E + \frac{K}{100}(1 - E - 0.5E) = 1$.

So $K=\frac{100(1-E)}{1-1.5E}=436$. With a continuous controller there is no such limit.`]),
    part([r`Berapa batas $K$ itu kalau penahannya dihampiri oleh tunda $\frac T2$ dalam waktu kontinu?`, r`What is that limit on $K$ if the hold is approximated by a delay of $\frac T2$ in continuous time?`], '', WLATE * hypot(WLATE, 10), [r`Di batasnya fase loopnya $-180°$: $90°+\arctan\frac{\omega}{10} + 0.025\omega = 180°$, dan itu terjadi di $\omega = 18.0$ rad/s. Di sana $|L|=1$ memberi $K = \omega\sqrt{\omega^2+100}$.

Hasilnya hanya beberapa persen dari yang tepat, padahal $\omega T$ sudah 0.9. Hampiran $\frac T2$ karena itu cukup baik untuk merancang.`, r`At the limit the phase of the loop is $-180°$: $90°+\arctan\frac{\omega}{10} + 0.025\omega = 180°$, which happens at $\omega = 18.0$ rad/s. There $|L|=1$ gives $K = \omega\sqrt{\omega^2+100}$.

The result is only a few percent from the exact one, although $\omega T$ is already 0.9. That makes the approximation by $\frac T2$ good enough for design.`])),
];


export const CONTROL_OLYMPIAD = [
  exam('ko-o-neuristor', 'ko-deskripsi', 70, ['Elemen yang membentuk denyut', 'An element that makes pulses'],
    [r`**Elemennya.** Elemen X adalah komponen dua kaki dengan dua keadaan. Dalam keadaan **mati** ia berperilaku seperti resistor 10 Ω. Kalau tegangannya naik sampai 10 V, ia berpindah ke keadaan **hidup** dan berperilaku seperti resistor 1 Ω. Ia tetap hidup sampai tegangannya turun ke 4 V, lalu mati lagi. Di grafik arus $I$ terhadap tegangan $U$, kedua ruas garis itu dihubungkan oleh ruas ketiga, $I=6-\frac U2$ dengan $I$ dalam ampere dan $U$ dalam volt. Di ruas tengah ini arusnya turun kalau tegangannya naik. Elemen seperti itu dikatakan punya **resistansi negatif**.

**Rangkaiannya.** X dipasang seri dengan resistor $R=4$ Ω dan sumber tegangan tetap 16 V. Mulai bagian (b) sebuah kapasitor $C=1$ µF dipasang paralel dengan X. Tegangan kapasitor tidak bisa melompat, jadi tegangan X juga tidak. Arus X boleh melompat.

**Kegunaannya.** Rangkaian ini bisa berayun terus-menerus dan menjadi pemancar radio. Dengan tegangan sumber yang sedikit lebih kecil ia diam, tetapi satu dorongan membuatnya mengirim satu denyut penuh, seperti sel saraf. Rangkaian seperti itu disebut **neuristor**. Kecepatan cahaya $3.00\times10^8$ m/s.`, r`**The element.** Element X is a two-terminal component with two states. In the **off** state it behaves like a 10 Ω resistor. If its voltage rises to 10 V, it switches to the **on** state and behaves like a 1 Ω resistor. It stays on until its voltage falls to 4 V, and then switches off again. On the graph of the current $I$ against the voltage $U$, these two line segments are joined by a third one, $I=6-\frac U2$ with $I$ in amperes and $U$ in volts. On this middle segment the current falls as the voltage rises. Such an element is said to have a **negative resistance**.

**The circuit.** X is in series with a resistor $R=4$ Ω and a constant voltage source of 16 V. From part (b) on, a capacitor $C=1$ µF is connected in parallel with X. The voltage of a capacitor cannot jump, so the voltage of X cannot either. The current of X may jump.

**What it is for.** This circuit can oscillate steadily and become a radio transmitter. With a slightly smaller source voltage it is at rest, but one push makes it send a single full pulse, like a nerve cell. Such a circuit is called a **neuristor**. The speed of light is $3.00\times10^8$ m/s.`],
    { source: { name: 'IPhO 2016, soal 2 (ditulis ulang, angka diganti; daya pemancar tidak diambil)', url: 'https://ipho.physics.bme.hu/pdfs/ipho_probs/2016/T2_solution_marking_scheme.pdf' } },
    [r`Di setiap keadaan rangkaian ini RC biasa, dengan tegangan tujuan $U_\infty$ dan tetapan waktu $\tau$ sendiri. Waktu dari $U_1$ ke $U_2$ adalah $\tau\ln\frac{U_\infty-U_1}{U_\infty-U_2}$.`, r`In each state this is an ordinary RC circuit, with its own target voltage $U_\infty$ and time constant $\tau$. The time from $U_1$ to $U_2$ is $\tau\ln\frac{U_\infty-U_1}{U_\infty-U_2}$.`],
    part([r`Tanpa kapasitor: rangkaian ini punya satu titik kerja di ruas tengah. Berapa tegangan X di sana?`, r`Without the capacitor: this circuit has one operating point on the middle segment. What is the voltage of X there?`], 'V', 8, [r`Hukum tegangan memberi $16=4I+U$, dan di ruas tengah $I=6-\frac U2$. Jadi

$$16=24-2U+U\quad\Rightarrow\quad U=8\text{ V},\quad I=2\text{ A}$$

Titik ini memang ada di antara 4 V dan 10 V. Ruas mati memerlukan $U=16\cdot\frac{10}{14}=11.4$ V, di luar daerahnya, dan ruas hidup $U=3.2$ V, juga di luar. Jadi hanya ada satu titik kerja.`, r`The voltage law gives $16=4I+U$, and on the middle segment $I=6-\frac U2$. So

$$16=24-2U+U\quad\Rightarrow\quad U=8\text{ V},\quad I=2\text{ A}$$

This point does lie between 4 V and 10 V. The off segment would need $U=16\cdot\frac{10}{14}=11.4$ V, outside its range, and the on segment $U=3.2$ V, also outside. So there is only one operating point.`]),
    part([r`Sekarang kapasitornya dipasang. Di atas nilai $R$ berapa sebuah titik kerja di ruas tengah menjadi tidak stabil?`, r`Now the capacitor is connected. Above which value of $R$ does an operating point on the middle segment become unstable?`], 'Ω', 2, [r`Tulis $u$ untuk simpangan kecil tegangan X dari titik kerjanya. Arus lewat $R$ berkurang sebesar $\frac uR$, dan arus X berubah sebesar $-\frac u2$. Arus yang mengisi kapasitor

$$C\dot u=-\frac uR+\frac u2=\left(\frac12-\frac1R\right)u$$

Simpangannya membesar kalau $\frac12>\frac1R$, jadi kalau $R>2$ Ω. Di rangkaian kita $R=4$ Ω, jadi titik kerjanya tidak stabil. Rangkaian ini tidak bisa diam, dan karena itu berayun.`, r`Write $u$ for a small deviation of the voltage of X from its operating point. The current through $R$ falls by $\frac uR$, and the current of X changes by $-\frac u2$. The current that charges the capacitor is

$$C\dot u=-\frac uR+\frac u2=\left(\frac12-\frac1R\right)u$$

The deviation grows if $\frac12>\frac1R$, so if $R>2$ Ω. In our circuit $R=4$ Ω, so the operating point is unstable. The circuit cannot rest, and therefore it oscillates.`]),
    part([r`Selama ayunan itu, berapa lama X mati di setiap periode?`, r`During this oscillation, how long is X off in each period?`], 's', (40 / 14) * 1e-6 * log((160 / 14 - 4) / (160 / 14 - 10)), [r`X baru saja mati di 4 V, dan akan hidup di 10 V. Selama itu ia resistor 10 Ω. Kapasitornya melihat pembagi tegangan dengan tujuan dan resistansi

$$U_\infty=16\cdot\frac{10}{14}=11.43\text{ V},\qquad\frac{4\cdot10}{14}=2.857\text{ Ω},\qquad\tau=2.857\text{ µs}$$

Jadi waktunya $\tau\ln\frac{11.43-4}{11.43-10}=2.857\cdot\ln5.2=4.71$ µs.`, r`X has just switched off at 4 V, and will switch on at 10 V. During this time it is a 10 Ω resistor. The capacitor sees a voltage divider with the target and the resistance

$$U_\infty=16\cdot\frac{10}{14}=11.43\text{ V},\qquad\frac{4\cdot10}{14}=2.857\text{ Ω},\qquad\tau=2.857\text{ µs}$$

So the time is $\tau\ln\frac{11.43-4}{11.43-10}=2.857\cdot\ln5.2=4.71$ µs.`]),
    part([r`Berapa lama X hidup di setiap periode?`, r`How long is X on in each period?`], 's', 0.8e-6 * log(8.5), [r`Sekarang X resistor 1 Ω. Tujuannya $16\cdot\frac15=3.2$ V, dan $\tau=\frac{4\cdot1}5\cdot1$ µs $=0.8$ µs. Tegangannya turun dari 10 V ke 4 V:

$$0.8\cdot\ln\frac{10-3.2}{4-3.2}=0.8\cdot\ln8.5=1.71\text{ µs}$$

Seluruh periodenya 6.42 µs.`, r`X is now a 1 Ω resistor. The target is $16\cdot\frac15=3.2$ V, and $\tau=\frac{4\cdot1}5\cdot1$ µs $=0.8$ µs. The voltage falls from 10 V to 4 V:

$$0.8\cdot\ln\frac{10-3.2}{4-3.2}=0.8\cdot\ln8.5=1.71\text{ µs}$$

The whole period is 6.42 µs.`]),
    part([r`Berapa arus X tepat setelah ia hidup?`, r`What is the current of X just after it switches on?`], 'A', 10, [r`Tegangannya tetap 10 V, karena kapasitor menahannya. Resistansinya sekarang 1 Ω, jadi arusnya 10 A. Sesaat sebelumnya arusnya hanya $\frac{10}{10}=1$ A. Sumber lewat $R$ hanya memberi $\frac{16-10}4=1.5$ A. Selebihnya datang dari kapasitor.`, r`The voltage is still 10 V, because the capacitor holds it. The resistance is now 1 Ω, so the current is 10 A. A moment before it was only $\frac{10}{10}=1$ A. The source supplies only $\frac{16-10}4=1.5$ A through $R$. The rest comes from the capacitor.`]),
    part([r`Tegangan sumbernya sekarang bisa diatur. Berapa tegangan sumber paling kecil yang masih membuat rangkaian ini berayun terus?`, r`The source voltage can now be adjusted. What is the smallest source voltage that still keeps this circuit oscillating?`], 'V', 14, [r`Dalam keadaan mati kapasitornya diisi menuju $\frac{10}{14}E$. X hanya bisa hidup kalau tujuan itu di atas 10 V, jadi $E>14$ V. Di bawah itu tegangannya berhenti sebelum 10 V, dan rangkaian diam dalam keadaan mati.`, r`In the off state the capacitor charges towards $\frac{10}{14}E$. X can switch on only if this target is above 10 V, so $E>14$ V. Below that the voltage stops short of 10 V, and the circuit rests in the off state.`]),
    part([r`Sumbernya sudah lama 12 V, jadi rangkaiannya diam. Lalu sumber itu dinaikkan menjadi 16 V selama waktu $T$, dan setelah itu kembali ke 12 V. Berapa $T$ paling pendek supaya X mengirim satu denyut?`, r`The source has been at 12 V for a long time, so the circuit is at rest. Then the source is raised to 16 V for a time $T$, and afterwards returns to 12 V. What is the shortest $T$ for which X sends a pulse?`], 's', (40 / 14) * 1e-6 * log(2), [r`Dalam keadaan diam $U=12\cdot\frac{10}{14}=8.57$ V. Selama dorongan itu tujuannya 11.43 V. X hidup kalau tegangannya sempat mencapai 10 V:

$$T=2.857\cdot\ln\frac{11.43-8.57}{11.43-10}=2.857\cdot\ln2=1.98\text{ µs}$$

Dorongan yang lebih pendek tidak menghasilkan denyut sama sekali. Dorongan yang lebih panjang menghasilkan denyut yang penuh, lalu rangkaiannya kembali diam. Perilaku "semua atau tidak sama sekali" ini juga dimiliki sel saraf.`, r`At rest $U=12\cdot\frac{10}{14}=8.57$ V. During the push the target is 11.43 V. X switches on if the voltage reaches 10 V in time:

$$T=2.857\cdot\ln\frac{11.43-8.57}{11.43-10}=2.857\cdot\ln2=1.98\text{ µs}$$

A shorter push gives no pulse at all. A longer one gives a full pulse, and then the circuit returns to rest. Nerve cells show the same "all or nothing" behaviour.`]),
    part([r`Dengan sumber 16 V rangkaian ini dipakai sebagai pemancar radio. Antena tegak bekerja baik kalau panjangnya seperempat panjang gelombang dari frekuensi ayunannya. Berapa panjang antena itu, dalam meter?`, r`With the 16 V source this circuit is used as a radio transmitter. A vertical antenna works well if its length is a quarter of the wavelength of the oscillation frequency. How long is this antenna, in metres?`], '', (3e8 / 4) * ((40 / 14) * 1e-6 * log(5.2) + 0.8e-6 * log(8.5)), [r`Periodenya $T_0=4.71+1.71=6.42$ µs, jadi frekuensinya 156 kHz. Panjang gelombangnya $cT_0=1.93$ km, dan seperempatnya 482 m. Itu daerah gelombang panjang, dan antenanya memang besar sekali.`, r`The period is $T_0=4.71+1.71=6.42$ µs, so the frequency is 156 kHz. The wavelength is $cT_0=1.93$ km, and a quarter of it is 482 m. This is the long-wave band, and its antennas are indeed very large.`])),
  exam('ko-o-panas', 'ko-deskripsi', 70, ['Resistor yang mengatur suhunya sendiri', 'A resistor that regulates its own temperature'],
    [r`Resistansi sebuah resistor kecil bergantung pada suhunya $T$ dengan cara yang tiba-tiba. Di bawah suhu kritis $T_c=70$ °C resistansinya $R_1=4$ Ω. Di atas suhu itu $R_2=36$ Ω.

Resistor itu melepas panas ke udara dengan daya $\alpha(T-T_0)$, dengan $\alpha=20$ mW/K dan suhu udara $T_0=20$ °C. Kapasitas panasnya sangat kecil, jadi suhunya selalu langsung menyesuaikan diri: di setiap saat daya listriknya $I^2R$ sama dengan panas yang dilepas.

Resistor itu dihubungkan seri dengan induktor $L=0.2$ H dan sumber tegangan tetap $V$. Resistansi lain diabaikan. Arus di induktor tidak bisa melompat.

Untuk nilai $V$ tertentu arus dan suhunya tidak pernah menjadi tetap, tetapi berayun terus-menerus. Soal ini mencari kapan itu terjadi, seberapa jauh suhunya berayun, dan berapa periodenya.`, r`The resistance of a small resistor depends on its temperature $T$ in an abrupt way. Below the critical temperature $T_c=70$ °C its resistance is $R_1=4$ Ω. Above this temperature it is $R_2=36$ Ω.

The resistor gives heat to the air with the power $\alpha(T-T_0)$, with $\alpha=20$ mW/K and the air temperature $T_0=20$ °C. Its heat capacity is very small, so its temperature always adjusts at once: at every moment the electrical power $I^2R$ equals the heat given off.

The resistor is connected in series with an inductor $L=0.2$ H and a constant voltage source $V$. Other resistances are neglected. The current in the inductor cannot jump.

For certain values of $V$ the current and the temperature never become constant, but oscillate forever. This problem finds when this happens, how far the temperature swings, and what the period is.`],
    { source: { name: 'EuPhO 2022, soal 2 (ditulis ulang, dengan angka)', url: 'https://ipho.physics.bme.hu/pdfs/eupho_probs/2022/T_solution.pdf' } },
    [r`Cari arus tempat resistornya berpindah dari dingin ke panas, dan arus tempat ia kembali dingin. Di antara dua perpindahan, rangkaian ini RL biasa dengan tujuan $\frac VR$ dan tetapan waktu $\frac LR$.`, r`Find the current at which the resistor changes from cold to hot, and the current at which it becomes cold again. Between two changes this is an ordinary RL circuit with the target $\frac VR$ and the time constant $\frac LR$.`],
    part([r`Resistornya mula-mula dingin, dan arusnya naik perlahan. Pada arus berapa suhunya mencapai 70 °C?`, r`The resistor is cold at first, and the current rises slowly. At which current does its temperature reach 70 °C?`], 'A', 0.5, [r`Di 70 °C panas yang dilepas $0.020\cdot(70-20)=1.0$ W. Dalam keadaan dingin $R=4$ Ω:

$$I_1=\sqrt{\frac{\alpha(T_c-T_0)}{R_1}}=\sqrt{\frac{1.0}4}=0.50\text{ A}$$`, r`At 70 °C the heat given off is $0.020\cdot(70-20)=1.0$ W. In the cold state $R=4$ Ω:

$$I_1=\sqrt{\frac{\alpha(T_c-T_0)}{R_1}}=\sqrt{\frac{1.0}4}=0.50\text{ A}$$`]),
    part([r`Berapa tegangan sumber paling besar yang masih memberi ayunan?`, r`What is the largest source voltage that still gives an oscillation?`], 'V', 6, [r`Dalam keadaan panas arusnya menuju $\frac V{36}$. Supaya resistornya kembali dingin, arusnya harus turun sampai

$$I_2=\sqrt{\frac{1.0}{36}}=\frac16\text{ A}$$

Itu hanya terjadi kalau tujuannya lebih rendah, $\frac V{36}<\frac16$, jadi $V<6$ V. Kalau $V$ lebih besar, resistornya tetap panas selamanya. Umumnya batas ini $V_2=\sqrt{R_2\,\alpha(T_c-T_0)}$.`, r`In the hot state the current heads for $\frac V{36}$. For the resistor to become cold again, the current must fall to

$$I_2=\sqrt{\frac{1.0}{36}}=\frac16\text{ A}$$

This happens only if the target is lower, $\frac V{36}<\frac16$, so $V<6$ V. If $V$ is larger, the resistor stays hot forever. In general this limit is $V_2=\sqrt{R_2\,\alpha(T_c-T_0)}$.`]),
    part([r`Berapa suhu tertinggi selama ayunan, dalam °C?`, r`What is the highest temperature during the oscillation, in °C?`], '', 470, [r`Di antara dua perpindahan arusnya berubah secara halus. Saat resistansinya melompat dari 4 Ω ke 36 Ω arusnya masih 0.50 A. Selama keadaan panas arusnya hanya turun, jadi dayanya paling besar tepat setelah lompatan:

$$T_{\max}=T_0+\frac{I_1^2R_2}\alpha=20+\frac{0.25\cdot36}{0.020}=470\text{ °C}$$`, r`Between two changes the current varies smoothly. When the resistance jumps from 4 Ω to 36 Ω the current is still 0.50 A. During the hot state the current only falls, so the power is largest just after the jump:

$$T_{\max}=T_0+\frac{I_1^2R_2}\alpha=20+\frac{0.25\cdot36}{0.020}=470\text{ °C}$$`]),
    part([r`Berapa suhu terendah selama ayunan, dalam °C?`, r`What is the lowest temperature during the oscillation, in °C?`], '', 20 + 50 / 9, [r`Suhunya paling rendah tepat setelah resistansinya kembali ke 4 Ω, dengan arus $\frac16$ A:

$$T_{\min}=T_0+\frac{I_2^2R_1}\alpha=20+\frac{0.111}{0.020}=25.6\text{ °C}$$

Perbandingan kedua kenaikan suhu itu $\frac{T_{\max}-T_0}{T_{\min}-T_0}=\left(\frac{R_2}{R_1}\right)^2=81$. Hasil ini tidak bergantung pada $V$ atau $L$.`, r`The temperature is lowest just after the resistance has returned to 4 Ω, with the current $\frac16$ A:

$$T_{\min}=T_0+\frac{I_2^2R_1}\alpha=20+\frac{0.111}{0.020}=25.6\text{ °C}$$

The ratio of the two temperature rises is $\frac{T_{\max}-T_0}{T_{\min}-T_0}=\left(\frac{R_2}{R_1}\right)^2=81$. This result does not depend on $V$ or $L$.`]),
    part([r`Ambil $V=\sqrt{12}$ V, rata-rata geometris dari kedua tegangan batasnya. Berapa lama resistor itu dingin di setiap periode?`, r`Take $V=\sqrt{12}$ V, the geometric mean of the two limiting voltages. How long is the resistor cold in each period?`], 's', RISE, [r`Dalam keadaan dingin tetapan waktunya $\frac L{R_1}=50$ ms, dan arusnya menuju $\frac V4=0.866$ A. Arus itu naik dari $\frac16$ A sampai $\frac12$ A:

$$t_1=50\text{ ms}\cdot\ln\frac{0.866-0.1667}{0.866-0.5}=32.4\text{ ms}$$`, r`In the cold state the time constant is $\frac L{R_1}=50$ ms, and the current heads for $\frac V4=0.866$ A. It rises from $\frac16$ A to $\frac12$ A:

$$t_1=50\text{ ms}\cdot\ln\frac{0.866-0.1667}{0.866-0.5}=32.4\text{ ms}$$`]),
    part([r`Berapa periode seluruhnya?`, r`What is the full period?`], 's', RISE + FALL, [r`Dalam keadaan panas tetapan waktunya $\frac L{R_2}=5.56$ ms, dan arusnya menuju $\frac V{36}=0.0962$ A. Arus itu turun dari $\frac12$ A sampai $\frac16$ A:

$$t_2=5.56\text{ ms}\cdot\ln\frac{0.5-0.0962}{0.1667-0.0962}=9.7\text{ ms}$$

Periodenya $32.4+9.7=42.1$ ms. Ini sebuah relay dengan histeresis, seperti di termostat. Bedanya, di sini histeresisnya berasal dari bahan resistornya, bukan dari rangkaian tambahan.`, r`In the hot state the time constant is $\frac L{R_2}=5.56$ ms, and the current heads for $\frac V{36}=0.0962$ A. It falls from $\frac12$ A to $\frac16$ A:

$$t_2=5.56\text{ ms}\cdot\ln\frac{0.5-0.0962}{0.1667-0.0962}=9.7\text{ ms}$$

The period is $32.4+9.7=42.1$ ms. This is a relay with hysteresis, as in a thermostat. The difference is that here the hysteresis comes from the material of the resistor, not from an extra circuit.`]),
    part([r`Di bawah tegangan sumber berapa ayunannya juga berhenti, karena resistornya tidak pernah menjadi panas?`, r`Below which source voltage does the oscillation also stop, because the resistor never becomes hot?`], 'V', 2, [r`Dalam keadaan dingin arusnya menuju $\frac V4$. Resistornya menjadi panas hanya kalau tujuan itu di atas $I_1=0.50$ A, jadi $V>2$ V. Umumnya $V_1=\sqrt{R_1\,\alpha(T_c-T_0)}$.

Jadi rangkaian ini berayun untuk $2\text{ V}<V<6\text{ V}$.`, r`In the cold state the current heads for $\frac V4$. The resistor becomes hot only if this target is above $I_1=0.50$ A, so $V>2$ V. In general $V_1=\sqrt{R_1\,\alpha(T_c-T_0)}$.

So this circuit oscillates for $2\text{ V}<V<6\text{ V}$.`])),
];
