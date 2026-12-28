// Exam and olympiad problems on differential equations; format in ../circuits/exam.js. tests/ode.test.js works out every answer another way.
import { exam, part, r } from '../circuits/exam.js';

const { PI, acos, acosh, atan, atan2, cos, cosh, exp, log, sin, sinh, sqrt, tan } = Math;
const D = PI / 180;
const same = (s) => [s, s];
const putnam = (year) => ({ source: { name: `Putnam ${year}`, url: `https://kskedlaya.org/putnam-archive/${year}.pdf` } });
const V = 0.4 ** (2 / 3); // where the salt in the draining tank peaks, as a fraction of the full tank
const agm = (k) => { let [a, b] = [1, sqrt(1 - k * k)]; for (let i = 0; i < 8; i++) [a, b] = [(a + b) / 2, sqrt(a * b)]; return 1 / a; }; // period of a pendulum over that of small swings

const FIRST = [
  exam('pd-x-arah', 'pd-arah', 35, ['Pagar, cabang, dan ledakan', 'Fences, branches and blow-ups'],
    [r`Beberapa persamaan pendek. Bagian yang satu nggak bergantung pada yang lain.`, r`Some short equations. The parts do not depend on each other.`], {},
    [r`Untuk $y'=y-x^2$ coba polinom derajat dua. Untuk $3y^{2/3}$ ingat solusi yang diam dulu.`, r`For $y'=y-x^2$ try a polynomial of degree two. For $3y^{2/3}$ remember the solutions that wait first.`],
    part([r`$y'=y-x^2$ punya satu solusi berupa polinom. Nilainya di $x=1$?`, r`$y'=y-x^2$ has one solution that is a polynomial. Its value at $x=1$?`], '', 5, [r`$y=x^2+2x+2$. Cek: $2x+2=y-x^2$ ✓.`, r`$y=x^2+2x+2$. Check: $2x+2=y-x^2$ ✓.`], 0),
    part([r`Persamaan yang sama dengan $y(0)=1$. $y(2)$?`, r`The same equation with $y(0)=1$. $y(2)$?`], '', 10 - exp(2), [r`$y=x^2+2x+2-e^x$. Sedikit di bawah pagar polinom, jadi akhirnya jatuh ke $-\infty$.`, r`$y=x^2+2x+2-e^x$. Slightly below the polynomial fence, so it finally falls to $-\infty$.`]),
    part([r`$y'=3y^{2/3}$, $y(0)=0$, dan $y(5)=8$. Sampai $x$ berapa solusinya diam di 0?`, r`$y'=3y^{2/3}$, $y(0)=0$ and $y(5)=8$. Up to which $x$ does the solution rest at 0?`], '', 3, [r`$(5-c)^3=8$. Syarat awalnya nggak menentukan $c$, jadi dibutuhkan syarat kedua.`, r`$(5-c)^3=8$. The initial value does not fix $c$, so a second condition is needed.`], 0),
    part([r`$y'=1+y^2$, $y(0)=1$. Di $x$ berapa ia meledak?`, r`$y'=1+y^2$, $y(0)=1$. At which $x$ does it blow up?`], '', PI / 4, [r`$y=\tan\left(x+\frac\pi4\right)$.`, r`$y=\tan\left(x+\frac\pi4\right)$.`]),
    part([r`$f$ Lipschitz dengan $L=3$. Dua titik awal berselisih $10^{-4}$. Batas Grönwall untuk selisihnya setelah 2 satuan?`, r`$f$ is Lipschitz with $L=3$. Two starts differ by $10^{-4}$. Grönwall's bound on their difference after 2 units?`], '', 1e-4 * exp(6), [r`$10^{-4}e^6$.`, r`$10^{-4}e^6$.`]),
    part([r`Iterasi Picard untuk $y'=y$, $y(0)=1$, mulai dari $y_0=1$. $y_3(1)$?`, r`Picard's iteration for $y'=y$, $y(0)=1$, starting from $y_0=1$. $y_3(1)$?`], '', 8 / 3, [r`$1+1+\frac12+\frac16$.`, r`$1+1+\frac12+\frac16$.`])),
  exam('pd-x-numerik', 'pd-numerik', 35, ['Tiga metode, satu persamaan', 'Three methods, one equation'],
    [r`$y'=-2ty$, $y(0)=1$ untuk tiga bagian pertama. Hitung dengan tangan.`, r`$y'=-2ty$, $y(0)=1$ for the first three parts. Work by hand.`], {},
    [r`Jangan lupa menggeser $t$ juga di $k_2,k_3,k_4$. Solusinya $e^{-t^2}$.`, r`Do not forget to move $t$ as well in $k_2,k_3,k_4$. The solution is $e^{-t^2}$.`],
    part([r`Euler, dua langkah $h=0.25$: $y(0.5)\approx$?`, r`Euler, two steps of $h=0.25$: $y(0.5)\approx$?`], '', 0.875, [r`$y_1=1$ (kemiringan awal 0), $y_2=1-0.25\cdot2\cdot0.25$.`, r`$y_1=1$ (initial slope 0), $y_2=1-0.25\cdot2\cdot0.25$.`], 0),
    part([r`Titik tengah, satu langkah $h=0.5$?`, r`Midpoint, one step of $h=0.5$?`], '', 0.75, [r`$k_1=0$, $k_2=-2\cdot0.25\cdot1=-0.5$. Yang benar 0.7788.`, r`$k_1=0$, $k_2=-2\cdot0.25\cdot1=-0.5$. The truth is 0.7788.`], 0),
    part([r`Berapa **galat** RK4 dengan satu langkah $h=0.5$ (nilai mutlak)?`, r`What is the **error** of RK4 with one step of $h=0.5$ (absolute value)?`], '', exp(-0.25) - (1 - 2.65625 / 12), [r`$k=0,\,-0.5,\,-0.4375,\,-0.78125$. $y=1-\frac{2.65625}{12}=0.778646$, dan $e^{-0.25}=0.778801$.`, r`$k=0,\,-0.5,\,-0.4375,\,-0.78125$. $y=1-\frac{2.65625}{12}=0.778646$, and $e^{-0.25}=0.778801$.`], 0.004),
    part([r`$y'=-400(y-\cos t)$ dengan RK4. Langkah terbesar yang stabil?`, r`$y'=-400(y-\cos t)$ with RK4. The largest stable step?`], 's', 2.785293563 / 400, [r`$R(z)=1$ di $z=-2.785$.`, r`$R(z)=1$ at $z=-2.785$.`]),
    part([r`Sebuah metode punya galat $3.2\cdot10^{-3}$ dengan $h=0.1$ dan $2.0\cdot10^{-4}$ dengan $h=0.05$. Ordenya?`, r`A method has an error of $3.2\cdot10^{-3}$ with $h=0.1$ and $2.0\cdot10^{-4}$ with $h=0.05$. Its order?`], '', 4, [r`$\log_216$.`, r`$\log_216$.`], 0),
    part([r`Lompat katak untuk $x''=-\omega^2x$ dengan $\omega h=1$. Frekuensi hasil dibagi $\omega$?`, r`Leapfrog for $x''=-\omega^2x$ with $\omega h=1$. The resulting frequency divided by $\omega$?`], '', PI / 3, [r`$2\arcsin\frac12$. Urutannya berulang tiap 6 langkah: $1,\frac12,-\frac12,-1,\dots$`, r`$2\arcsin\frac12$. The sequence repeats every 6 steps: $1,\frac12,-\frac12,-1,\dots$`])),
  exam('pd-x-linear', 'pd-linear', 40, ['Tangki yang dikuras', 'A draining tank'],
    [r`Tangki 200 L berisi air murni. Air garam 20 g/L masuk 3 L/menit, campurannya keluar 5 L/menit, jadi tangkinya kosong setelah 100 menit. Tiga bagian terakhir berdiri sendiri.`, r`A 200 L tank holds pure water. Brine of 20 g/L flows in at 3 L/min, the mixture flows out at 5 L/min, so the tank is empty after 100 minutes. The last three parts stand alone.`], {},
    [r`$V=200-2t$ dan $y'+\frac{5}{V}y=60$. $y=20V$ adalah solusi khusus.`, r`$V=200-2t$ and $y'+\frac{5}{V}y=60$. $y=20V$ is a particular solution.`],
    part([r`Berapa gram garam di menit ke-50?`, r`How many grams of salt at minute 50?`], '', 20 * (100 - 200 * 0.5 ** 2.5), [r`$y=20\left(V-200\left(\frac V{200}\right)^{5/2}\right)$ di $V=100$.`, r`$y=20\left(V-200\left(\frac V{200}\right)^{5/2}\right)$ at $V=100$.`]),
    part([r`Di menit berapa garamnya paling banyak?`, r`At which minute is there most salt?`], '', 100 * (1 - V), [r`$\frac{dy}{dV}=0$: $\left(\frac V{200}\right)^{3/2}=\frac25$, $V=108.6$ L.`, r`$\frac{dy}{dV}=0$: $\left(\frac V{200}\right)^{3/2}=\frac25$, $V=108.6$ L.`]),
    part([r`$ty'+2y=4t^2$, $y(1)=2$. $y(2)$?`, r`$ty'+2y=4t^2$, $y(1)=2$. $y(2)$?`], '', 4.25, [r`$(t^2y)'=4t^3$, $t^2y=t^4+1$.`, r`$(t^2y)'=4t^3$, $t^2y=t^4+1$.`], 0),
    part([r`Benda 37 °C ditinggal di ruang 21 °C. Jam 23.00 suhunya 30 °C, jam 24.00 28 °C. Berapa jam sebelum 23.00 ia ditinggal?`, r`An object at 37 °C is left in a room at 21 °C. At 23:00 it is at 30 °C, at 24:00 at 28 °C. How many hours before 23:00 was it left?`], '', log(16 / 9) / log(9 / 7), [r`Selisihnya 16, 9, 7. $k=\ln\frac97$ per jam, $t=\frac{\ln(16/9)}k$.`, r`The differences are 16, 9, 7. $k=\ln\frac97$ per hour, $t=\frac{\ln(16/9)}k$.`]),
    part([r`$y'-2y=-10\cos t$ punya tepat satu solusi yang terbatas untuk $t\ge0$. $y(0)$-nya?`, r`$y'-2y=-10\cos t$ has exactly one solution that is bounded for $t\ge0$. Its $y(0)$?`], '', 4, [r`Semua yang lain memuat $e^{2t}$. $\operatorname{Re}\frac{-10e^{it}}{i-2}=4\cos t-2\sin t$.`, r`All others contain $e^{2t}$. $\operatorname{Re}\frac{-10e^{it}}{i-2}=4\cos t-2\sin t$.`])),
  exam('pd-x-fasor', 'pd-fasor', 30, ['Pakai satu pembagian', 'Use one division'],
    [r`Semua bagian selesai dalam satu atau dua baris kalau ditulis sebagai eksponensial.`, r`Every part takes one or two lines when written with exponentials.`], {},
    [r`$\operatorname{Re}$ dari yang kompleks. Untuk jumlah fasor pakai deret geometri.`, r`$\operatorname{Re}$ of something complex. For a sum of phasors use the geometric series.`],
    part([r`Waktu maksimum pertama $8\cos t+15\sin t$ untuk $t>0$?`, r`The first maximum of $8\cos t+15\sin t$ for $t>0$?`], '', atan(15 / 8), [r`$17\cos(t-\phi)$, $\phi=\arctan\frac{15}8$.`, r`$17\cos(t-\phi)$, $\phi=\arctan\frac{15}8$.`]),
    part([r`Amplitudo tunak $y'+3y=13\cos2t$?`, r`The steady amplitude of $y'+3y=13\cos2t$?`], '', sqrt(13), [r`$\frac{13}{|3+2i|}$.`, r`$\frac{13}{|3+2i|}$.`]),
    part(same(r`$\int_0^\infty e^{-2t}\cos3t\,dt$?`), '', 2 / 13, [r`$\operatorname{Re}\frac1{2-3i}$.`, r`$\operatorname{Re}\frac1{2-3i}$.`]),
    part(same(r`$1+\frac1{4!}+\frac1{8!}+\frac1{12!}+\dots$?`), '', (cosh(1) + cos(1)) / 2, [r`$y''''=y$: rata-rata $e^{t},e^{it},e^{-t},e^{-it}$, yaitu $\frac12(\cosh t+\cos t)$.`, r`$y''''=y$: the mean of $e^{t},e^{it},e^{-t},e^{-it}$, that is $\frac12(\cosh t+\cos t)$.`], 0.001),
    part([r`Lima antena memancarkan $\cos(\omega t-30°k)$, $k=0,\dots,4$. Amplitudo jumlahnya?`, r`Five antennas send $\cos(\omega t-30°k)$, $k=0,\dots,4$. The amplitude of the sum?`], '', sin(75 * D) / sin(15 * D), [r`$\left|\frac{1-e^{-150°i}}{1-e^{-30°i}}\right|=\frac{\sin75°}{\sin15°}$.`, r`$\left|\frac{1-e^{-150°i}}{1-e^{-30°i}}\right|=\frac{\sin75°}{\sin15°}$.`])),
  exam('pd-x-otonom', 'pd-otonom', 40, ['Danau yang dipancing', 'A lake that is fished'],
    [r`Ikan di danau: $y'=0.8y\left(1-\frac y{500}\right)-h$, waktu dalam tahun. Bagian terakhir tentang penerjun, $g=9.8$ m/s².`, r`Fish in a lake: $y'=0.8y\left(1-\frac y{500}\right)-h$, time in years. The last part is about a skydiver, $g=9.8$ m/s².`], {},
    [r`Tulis $f(y)=-\frac{r}{K}(y-p)(y-q)$. Kalau nggak ada akar, lengkapi kuadratnya dan pakai $\arctan$.`, r`Write $f(y)=-\frac{r}{K}(y-p)(y-q)$. If there are no roots, complete the square and use $\arctan$.`],
    part([r`$h$ terbesar yang masih punya setimbang?`, r`The largest $h$ that still has an equilibrium?`], '', 100, [r`$\frac{rK}4$.`, r`$\frac{rK}4$.`], 0),
    part([r`$h=64$. Setimbang stabilnya?`, r`$h=64$. The stable equilibrium?`], '', 400, [r`$y^2-500y+40000=0$: 100 dan 400. $f'(400)<0$.`, r`$y^2-500y+40000=0$: 100 and 400. $f'(400)<0$.`], 0),
    part([r`$h=64$, mulai dari 250 ekor. Berapa tahun sampai 370?`, r`$h=64$, starting from 250 fish. How many years until 370?`], '', log(9) / 0.48, [r`$z=\frac{y-100}{400-y}$ naik dari 1 ke 9 dengan laju $\frac{0.8\cdot300}{500}=0.48$.`, r`$z=\frac{y-100}{400-y}$ rises from 1 to 9 at the rate $\frac{0.8\cdot300}{500}=0.48$.`]),
    part([r`$h=125$, mulai dari 500 ekor. Berapa tahun sampai habis?`, r`$h=125$, starting from 500 fish. How many years until none are left?`], '', 10 * atan(2), [r`$u=y-250$: $u'=-(0.0016u^2+25)$. $T=\frac{2}{0.2}\arctan\left(250\sqrt{\frac{0.0016}{25}}\right)$.`, r`$u=y-250$: $u'=-(0.0016u^2+25)$. $T=\frac{2}{0.2}\arctan\left(250\sqrt{\frac{0.0016}{25}}\right)$.`]),
    part([r`Penerjun membuka parasut di 50 m/s. Kecepatan akhir dengan parasut 5 m/s, hambatannya $\propto v^2$. Berapa detik sampai 6 m/s?`, r`A skydiver opens the parachute at 50 m/s. The terminal speed with it is 5 m/s and drag is $\propto v^2$. How many seconds until 6 m/s?`], '', (5 / 9.8) * 0.5 * (log(11) - log(11 / 9)), [r`$v=5\coth\left(\frac{gt}5+c\right)$. $\operatorname{arcoth}x=\frac12\ln\frac{x+1}{x-1}$: $\frac5{9.8}(1.199-0.100)$. Hampir seluruh kecepatannya hilang dalam setengah detik.`, r`$v=5\coth\left(\frac{gt}5+c\right)$. $\operatorname{arcoth}x=\frac12\ln\frac{x+1}{x-1}$: $\frac5{9.8}(1.199-0.100)$. Nearly all of the speed is gone in half a second.`])),
];

const SECOND = [
  exam('pd-x-homogen', 'pd-homogen', 35, ['Suspensi mobil', 'A car suspension'],
    [r`Seperempat mobil: 300 kg di pegas 30 000 N/m. Tiga bagian terakhir berdiri sendiri.`, r`A quarter of a car: 300 kg on a spring of 30,000 N/m. The last three parts stand alone.`], {},
    [r`$\omega_0=10$ rad/s. Setelah dilepas diam, puncak berikutnya terjadi setengah putaran $\omega_d$ kemudian.`, r`$\omega_0=10$ rad/s. After release from rest, the next peak comes half a turn of $\omega_d$ later.`],
    part([r`Redaman kritisnya dalam N·s/m?`, r`The critical damping in N·s/m?`], '', 6000, [r`$2\sqrt{km}$.`, r`$2\sqrt{km}$.`], 0),
    part([r`Dengan redaman 3600 N·s/m, dilepas diam dari 5 cm. Sejauh berapa cm ia melewati titik setimbang?`, r`With damping 3600 N·s/m, released at rest from 5 cm. How many cm does it overshoot the equilibrium?`], '', 5 * exp((-6 * PI) / 8), [r`$\zeta=0.6$, $\omega_d=8$. $5e^{-6\cdot\pi/8}$.`, r`$\zeta=0.6$, $\omega_d=8$. $5e^{-6\cdot\pi/8}$.`]),
    part(same(r`$y''+5y'+6y=0$, $y(0)=1$, $y'(0)=0$. $y(1)$?`), '', 3 * exp(-2) - 2 * exp(-3), [r`$3e^{-2t}-2e^{-3t}$.`, r`$3e^{-2t}-2e^{-3t}$.`]),
    part([r`$y''+2y'+y=0$, $y(0)=1$, $y'(0)=-3$. Kapan ia melewati nol?`, r`$y''+2y'+y=0$, $y(0)=1$, $y'(0)=-3$. When does it pass zero?`], '', 0.5, [r`$(1-2t)e^{-t}$. Sekali, dan nggak pernah lagi.`, r`$(1-2t)e^{-t}$. Once, and never again.`], 0),
    part(same(r`$t^2y''-2ty'+2y=0$, $y(1)=1$, $y'(1)=4$. $y(2)$?`), '', 8, [r`$s^2-3s+2=0$: $y=3t^2-2t$.`, r`$s^2-3s+2=0$: $y=3t^2-2t$.`], 0)),
  exam('pd-x-resonansi', 'pd-resonansi', 40, ['Meja getar', 'A shaking table'],
    [r`Massa 2 kg, redaman 4 N·s/m, pegas 200 N/m, digetarkan gaya $20\cos\omega t$ N. Dua bagian terakhir berdiri sendiri.`, r`A mass of 2 kg, damping 4 N·s/m, a spring of 200 N/m, driven by a force $20\cos\omega t$ N. The last two parts stand alone.`], {},
    [r`$P(i\omega)=200-2\omega^2+4i\omega$. Keterlambatan fasenya adalah sudut $P$, dan bisa lewat $90°$.`, r`$P(i\omega)=200-2\omega^2+4i\omega$. The phase lag is the angle of $P$, and it can exceed $90°$.`],
    part([r`Amplitudo di $\omega=10$ rad/s, dalam meter?`, r`The amplitude at $\omega=10$ rad/s, in metres?`], '', 0.5, [r`$\frac{20}{40}$, lima kali simpangan statis 0.1 m: $Q=5$.`, r`$\frac{20}{40}$, five times the static displacement of 0.1 m: $Q=5$.`]),
    part([r`Frekuensi dengan amplitudo terbesar (rad/s)?`, r`The frequency with the largest amplitude (rad/s)?`], '', 10 * sqrt(0.98), [r`$\zeta=0.1$: $\omega_0\sqrt{1-2\zeta^2}$.`, r`$\zeta=0.1$: $\omega_0\sqrt{1-2\zeta^2}$.`], 0.001),
    part([r`Di $\omega=12$ rad/s, berapa derajat ia terlambat dari gayanya?`, r`At $\omega=12$ rad/s, by how many degrees does it lag the force?`], '°', atan2(48, -88) / D, [r`$P=-88+48i$, di kuadran kedua.`, r`$P=-88+48i$, in the second quadrant.`]),
    part([r`$y''+4y=\cos2t$ dari diam. $y\left(\frac{9\pi}4\right)$?`, r`$y''+4y=\cos2t$ from rest. $y\left(\frac{9\pi}4\right)$?`], '', (9 * PI) / 16, [r`$y=\frac t4\sin2t$.`, r`$y=\frac t4\sin2t$.`]),
    part([r`Mesin bergetar di 50 rad/s. Peredamnya massa 0.4 kg yang digantung di pegas. Konstanta pegasnya (N/m) supaya mesinnya diam?`, r`A machine shakes at 50 rad/s. Its absorber is a mass of 0.4 kg hung on a spring. Which spring constant (N/m) makes the machine stand still?`], '', 1000, [r`$k_2=m_2\omega^2$.`, r`$k_2=m_2\omega^2$.`], 0)),
  exam('pd-x-deret', 'pd-deret', 40, ['Harmonik, besi, dan senar', 'Harmonics, iron and strings'],
    [r`$\operatorname{sq}(t)$ adalah gelombang kotak $\pm1$ berperiode $2\pi$. Batang besinya sepanjang 1 m, ujungnya dijaga 0 °C, dengan $u_t=\alpha u_{xx}$ dan $\alpha=10^{-4}$ m²/s.`, r`$\operatorname{sq}(t)$ is the $\pm1$ square wave of period $2\pi$. The iron bar is 1 m long with its ends held at 0 °C, and $u_t=\alpha u_{xx}$ with $\alpha=10^{-4}$ m²/s.`], {},
    [r`Tiap harmonik sendiri-sendiri. Untuk batang sepanjang $L$, mode pertama meluruh dengan laju $\frac{\alpha\pi^2}{L^2}$.`, r`Each harmonic on its own. For a bar of length $L$ the first mode decays at the rate $\frac{\alpha\pi^2}{L^2}$.`],
    part([r`$x''+24x=\operatorname{sq}(t)$. Amplitudo harmonik terbesar di solusi periodiknya?`, r`$x''+24x=\operatorname{sq}(t)$. The amplitude of the largest harmonic in the periodic solution?`], '', 4 / (5 * PI), [r`$n=5$: $\frac4{5\pi}\cdot\frac1{|24-25|}$. $n=1$ cuma $\frac4{23\pi}=0.055$.`, r`$n=5$: $\frac4{5\pi}\cdot\frac1{|24-25|}$. $n=1$ gives only $\frac4{23\pi}=0.055$.`]),
    part([r`Seluruh batang mulai dari 100 °C. Berapa detik sampai tengahnya 10 °C?`, r`The whole bar starts at 100 °C. How many seconds until its middle is at 10 °C?`], '', log(40 / PI) / (1e-4 * PI * PI), [r`$\frac{400}\pi e^{-\alpha\pi^2t}=10$. Suku ketiga sudah $10^{-9}$ kali lebih kecil.`, r`$\frac{400}\pi e^{-\alpha\pi^2t}=10$. The third term is already $10^{-9}$ times smaller.`]),
    part([r`Batang dengan bahan sama sepanjang 0.5 m. Berapa kali lebih cepat?`, r`A bar of the same material, 0.5 m long. How many times faster?`], '', 4, [r`Waktunya $\propto L^2$.`, r`The time is $\propto L^2$.`], 0),
    part([r`$|\sin t|=\frac{a_0}2+\sum a_n\cos nt$. $a_2$?`, r`$|\sin t|=\frac{a_0}2+\sum a_n\cos nt$. $a_2$?`], '', -4 / (3 * PI), [r`$\frac2\pi\int_0^\pi\sin t\cos2t\,dt=-\frac4{3\pi}$. Ini riak yang harus dibuang penyearah gelombang penuh.`, r`$\frac2\pi\int_0^\pi\sin t\cos2t\,dt=-\frac4{3\pi}$. This is the ripple a full-wave rectifier must remove.`]),
    part([r`Integralkan $\operatorname{sq}$ dua kali untuk mencari $1-\frac1{3^3}+\frac1{5^3}-\dots$`, r`Integrate $\operatorname{sq}$ twice to find $1-\frac1{3^3}+\frac1{5^3}-\dots$`], '', PI ** 3 / 32, [r`$\frac4\pi\sum\frac{\sin nt}{n^3}=\frac{t(\pi-t)}2$ untuk $0\le t\le\pi$. Di $t=\frac\pi2$: $\frac{\pi^2}8$.`, r`$\frac4\pi\sum\frac{\sin nt}{n^3}=\frac{t(\pi-t)}2$ for $0\le t\le\pi$. At $t=\frac\pi2$: $\frac{\pi^2}8$.`], 0.001),
    part([r`Senar dipetik di $\frac15$ panjangnya. Harmonik pertama yang hilang?`, r`A string is plucked at $\frac15$ of its length. The first missing harmonic?`], '', 5, [r`$\sin\frac{n\pi}5=0$.`, r`$\sin\frac{n\pi}5=0$.`], 0)),
  exam('pd-x-impuls', 'pd-impuls', 35, ['Pukulan dan suntikan', 'Blows and injections'],
    [r`Semua sistem mulai dari diam. Obatnya: 200 mg tiap 6 jam, dibuang dengan laju 0.15 per jam.`, r`All systems start at rest. The medicine: 200 mg every 6 hours, removed at a rate of 0.15 per hour.`], {},
    [r`Pukulan mengubah $y'$ sebesar $\frac Am$. Suntikan mengubah $y$ sendiri.`, r`A blow changes $y'$ by $\frac Am$. An injection changes $y$ itself.`],
    part(same(r`$\int_{-\infty}^\infty\delta(t-1)(t^2+3t)\,dt$?`), '', 4, [r`Nilai di 1.`, r`The value at 1.`], 0),
    part([r`Massa 2 kg di pegas 50 N/m dipukul 4 N·s. Amplitudonya, dalam meter?`, r`A mass of 2 kg on a spring of 50 N/m is struck with 4 N·s. The amplitude, in metres?`], '', 0.4, [r`$\frac{A}{m\omega_0}=\frac4{2\cdot5}$.`, r`$\frac{A}{m\omega_0}=\frac4{2\cdot5}$.`]),
    part([r`Setelah lama, berapa mg obat yang tersisa tepat **sebelum** suntikan?`, r`In the long run, how many mg are left just **before** an injection?`], '', (200 * exp(-0.9)) / (1 - exp(-0.9)), [r`$\frac{200q}{1-q}$, $q=e^{-0.9}$.`, r`$\frac{200q}{1-q}$, $q=e^{-0.9}$.`]),
    part([r`Suntikan ke berapa yang pertama kali membawa puncaknya di atas 90% dari puncak jangka panjang?`, r`Which injection is the first to bring the peak above 90% of the long-run peak?`], '', 3, [r`$1-q^n>0.9$: $n>\frac{\ln10}{0.9}=2.56$. Laju buang yang menentukan, bukan dosisnya.`, r`$1-q^n>0.9$: $n>\frac{\ln10}{0.9}=2.56$. The removal rate decides, not the dose.`], 0),
    part([r`Pulsa berluas 1 selama $\epsilon$ pada $y''+\omega^2y$, dengan $\omega\epsilon=1$. Amplitudonya dibagi amplitudo dari delta?`, r`A pulse of area 1 lasting $\epsilon$ on $y''+\omega^2y$, with $\omega\epsilon=1$. Its amplitude over that from a delta?`], '', 2 * sin(0.5), [r`$\frac{\sin(1/2)}{1/2}$: cuma 4% lebih kecil.`, r`$\frac{\sin(1/2)}{1/2}$: only 4% smaller.`]),
    part([r`$y''+4y=\delta(t)+\delta\left(t-\frac\pi3\right)$. Amplitudo sesudahnya?`, r`$y''+4y=\delta(t)+\delta\left(t-\frac\pi3\right)$. The amplitude afterwards?`], '', 0.5, [r`$\frac12\left|1+e^{-2i\pi/3}\right|=\cos\frac\pi3$.`, r`$\frac12\left|1+e^{-2i\pi/3}\right|=\cos\frac\pi3$.`])),
  exam('pd-x-konvolusi', 'pd-konvolusi', 40, ['Akibat dari semua masa lalu', 'The effect of the whole past'],
    [r`$*$ adalah konvolusi di $t\ge0$.`, r`$*$ is convolution on $t\ge0$.`], {},
    [r`$\frac{t^m}{m!}*\frac{t^n}{n!}=\frac{t^{m+n+1}}{(m+n+1)!}$. Untuk Abel, konvolusikan sekali lagi dengan $\frac1{\sqrt t}$.`, r`$\frac{t^m}{m!}*\frac{t^n}{n!}=\frac{t^{m+n+1}}{(m+n+1)!}$. For Abel, convolve once more with $\frac1{\sqrt t}$.`],
    part([r`$t^2*t^3$ di $t=2$?`, r`$t^2*t^3$ at $t=2$?`], '', 64 / 60, [r`$\frac{2!\,3!}{6!}t^6=\frac{t^6}{60}$.`, r`$\frac{2!\,3!}{6!}t^6=\frac{t^6}{60}$.`]),
    part([r`A meluruh jadi B dengan laju 0.5 per jam, B hilang dengan 0.2 per jam. Setelah berapa jam B terbanyak?`, r`A decays into B at 0.5 per hour, B disappears at 0.2 per hour. After how many hours is there most B?`], '', log(2.5) / 0.3, [r`$\frac{\ln(a/b)}{a-b}$.`, r`$\frac{\ln(a/b)}{a-b}$.`]),
    part([r`Berapa bagian dari A semula yang ada sebagai B saat itu?`, r`What fraction of the original A exists as B at that time?`], '', 0.4 ** (2 / 3), [r`Di puncak $bB=aA$, jadi $B=\frac abe^{-at}=\left(\frac ba\right)^{b/(a-b)}$.`, r`At the peak $bB=aA$, so $B=\frac abe^{-at}=\left(\frac ba\right)^{b/(a-b)}$.`]),
    part([r`$y''+4y=f$ dari diam, $|f|\le1$. Nilai terbesar yang mungkin untuk $y(\pi)$?`, r`$y''+4y=f$ from rest, $|f|\le1$. The largest possible $y(\pi)$?`], '', 1, [r`$\int_0^\pi\frac{|\sin2t|}2dt=1$, dengan $f=\operatorname{sign}\sin2(\pi-s)$. Gaya konstan memberi 0 di sana.`, r`$\int_0^\pi\frac{|\sin2t|}2dt=1$, with $f=\operatorname{sign}\sin2(\pi-s)$. A constant force gives 0 there.`]),
    part([r`$\int_0^t\frac{y(s)}{\sqrt{t-s}}ds=t^2$. $y(1)$?`, r`$\int_0^t\frac{y(s)}{\sqrt{t-s}}ds=t^2$. $y(1)$?`], '', 8 / (3 * PI), [r`$\pi\int_0^ty=\int_0^t\frac{s^2}{\sqrt{t-s}}ds=\frac{16}{15}t^{5/2}$, jadi $y=\frac8{3\pi}t^{3/2}$.`, r`$\pi\int_0^ty=\int_0^t\frac{s^2}{\sqrt{t-s}}ds=\frac{16}{15}t^{5/2}$, so $y=\frac8{3\pi}t^{3/2}$.`])),
  exam('pd-x-laplace', 'pd-laplace', 35, ['Bolak-balik ke bidang s', 'To the s plane and back'],
    [r`Semua sistem mulai dari diam kalau nggak disebut lain.`, r`All systems start at rest unless stated otherwise.`], {},
    [r`Tutup faktornya untuk pecahan parsial. $\int_0^\infty\frac ft\,dt=\int_0^\infty F\,ds$ dan $\mathcal L\{tf\}=-F'$.`, r`Cover up factors for the partial fractions. $\int_0^\infty\frac ft\,dt=\int_0^\infty F\,ds$ and $\mathcal L\{tf\}=-F'$.`],
    part([r`$F=\frac{s+7}{(s+1)(s+3)}$. $f(0.5)$?`, r`$F=\frac{s+7}{(s+1)(s+3)}$. $f(0.5)$?`], '', 3 * exp(-0.5) - 2 * exp(-1.5), [r`$3e^{-t}-2e^{-3t}$.`, r`$3e^{-t}-2e^{-3t}$.`]),
    part(same(r`$y'+2y=6u(t-1)$. $y(2)$?`), '', 3 * (1 - exp(-2)), [r`$3\left(1-e^{-2(t-1)}\right)$.`, r`$3\left(1-e^{-2(t-1)}\right)$.`]),
    part(same(r`$y(t)=t+\int_0^t(t-s)\,y(s)\,ds$. $y(1)$?`), '', sinh(1), [r`$Y=\frac{1}{s^2}+\frac Y{s^2}$, $Y=\frac1{s^2-1}$.`, r`$Y=\frac{1}{s^2}+\frac Y{s^2}$, $Y=\frac1{s^2-1}$.`]),
    part(same(r`$\int_0^\infty\frac{e^{-2t}-e^{-5t}}t\,dt$?`), '', log(2.5), [r`$\int_0^\infty\left(\frac1{s+2}-\frac1{s+5}\right)ds=\ln\frac52$.`, r`$\int_0^\infty\left(\frac1{s+2}-\frac1{s+5}\right)ds=\ln\frac52$.`]),
    part(same(r`$\int_0^\infty te^{-3t}\sin t\,dt$?`), '', 0.06, [r`$-\frac d{ds}\frac1{s^2+1}=\frac{2s}{(s^2+1)^2}$ di $s=3$.`, r`$-\frac d{ds}\frac1{s^2+1}=\frac{2s}{(s^2+1)^2}$ at $s=3$.`]),
    part([r`$Y=\frac{4}{s(s^2+2s+8)}$. $y(\infty)$?`, r`$Y=\frac{4}{s(s^2+2s+8)}$. $y(\infty)$?`], '', 0.5, [r`Kutub lainnya di $-1\pm i\sqrt7$, jadi teorema nilai akhir berlaku: $\frac48$.`, r`The other poles are at $-1\pm i\sqrt7$, so the final value theorem applies: $\frac48$.`])),
];

const SYSTEM = [
  exam('pd-x-matriks', 'pd-matriks', 40, ['Dua tangki, dua massa', 'Two tanks, two masses'],
    [r`Dua tangki bertukar cairan: $x'=-3x+y$, $y'=x-3y$, mulai dari $(2,0)$. Sisanya berdiri sendiri.`, r`Two tanks exchange liquid: $x'=-3x+y$, $y'=x-3y$, starting from $(2,0)$. The rest stand alone.`], {},
    [r`Jumlah dan selisih memisahkan sistem yang simetris.`, r`Sums and differences separate a symmetric system.`],
    part(same(r`$x(0.5)$?`), '', exp(-1) + exp(-2), [r`$x+y=2e^{-2t}$, $x-y=2e^{-4t}$.`, r`$x+y=2e^{-2t}$, $x-y=2e^{-4t}$.`]),
    part([r`$\det e^{At}$ di $t=0.5$ untuk matriks tangkinya?`, r`$\det e^{At}$ at $t=0.5$ for the tank matrix?`], '', exp(-3), [r`$e^{t\operatorname{tr}A}$ dengan $\operatorname{tr}A=-6$.`, r`$e^{t\operatorname{tr}A}$ with $\operatorname{tr}A=-6$.`]),
    part([r`$A=\begin{pmatrix}-1&1\\0&-1\end{pmatrix}$. Isi kanan atas $e^{2A}$?`, r`$A=\begin{pmatrix}-1&1\\0&-1\end{pmatrix}$. The upper right entry of $e^{2A}$?`], '', 2 * exp(-2), [r`$te^{-t}$ di $t=2$.`, r`$te^{-t}$ at $t=2$.`]),
    part([r`Dua massa 1 kg, masing-masing di pegas 4 N/m, terhubung pegas 0.25 N/m. Massa pertama dilepas. Berapa detik sampai geraknya hampir seluruhnya pindah ke massa kedua untuk pertama kali?`, r`Two masses of 1 kg, each on a spring of 4 N/m, are joined by a spring of 0.25 N/m. The first is released. After how many seconds has nearly all the motion first moved to the second?`], '', PI / (sqrt(4.5) - 2), [r`Mode 2 dan $\sqrt{4+0.5}$ rad/s. Selisih fasenya $\pi$.`, r`Modes of 2 and $\sqrt{4+0.5}$ rad/s. Their phases differ by $\pi$.`]),
    part([r`$x'=-2x+30y$, $y'=-3y$, mulai dari $(0,1)$. Nilai terbesar $x$?`, r`$x'=-2x+30y$, $y'=-3y$, starting from $(0,1)$. The largest $x$?`], '', 40 / 9, [r`$30\left(e^{-2t}-e^{-3t}\right)$, puncaknya di $e^{t}=\frac32$: $30\left(\frac49-\frac8{27}\right)$.`, r`$30\left(e^{-2t}-e^{-3t}\right)$, with its peak at $e^{t}=\frac32$: $30\left(\frac49-\frac8{27}\right)$.`]),
    part([r`$A=\begin{pmatrix}a&2\\-3&-1\end{pmatrix}$ stabil untuk semua $a$ di bawah berapa?`, r`$A=\begin{pmatrix}a&2\\-3&-1\end{pmatrix}$ is stable for all $a$ below which value?`], '', 1, [r`$\operatorname{tr}=a-1<0$ dan $\det=6-a>0$. Yang pertama lebih ketat.`, r`$\operatorname{tr}=a-1<0$ and $\det=6-a>0$. The first is stricter.`], 0)),
  exam('pd-x-nonlinear', 'pd-nonlinear', 45, ['Pemangsa, bandul, osilator', 'Predators, pendulums, oscillators'],
    [r`Pemangsa dan mangsa di padang terbatas: $x'=x(4-x-y)$, $y'=y(x-2)$. Bandulnya $\theta''=-\sin\theta$.`, r`Predator and prey on a limited meadow: $x'=x(4-x-y)$, $y'=y(x-2)$. The pendulum is $\theta''=-\sin\theta$.`], {},
    [r`Linearisasi di setimbang yang keduanya positif. Untuk bandul pakai energi.`, r`Linearise at the equilibrium where both are positive. For the pendulum use energy.`],
    part([r`$y$ di setimbang dengan $x,y>0$?`, r`$y$ at the equilibrium with $x,y>0$?`], '', 2, [r`$x=2$, $y=4-2$.`, r`$x=2$, $y=4-2$.`], 0),
    part([r`Di dekatnya populasinya berputar sambil meluruh. Frekuensi sudutnya?`, r`Near it the populations circle while decaying. The angular frequency?`], '', sqrt(3), [r`$J=\begin{pmatrix}-2&-2\\2&0\end{pmatrix}$, $\lambda=-1\pm i\sqrt3$.`, r`$J=\begin{pmatrix}-2&-2\\2&0\end{pmatrix}$, $\lambda=-1\pm i\sqrt3$.`]),
    part([r`Tanpa batas padang: $x'=x(0.6-0.02y)$, $y'=y(-0.5+0.01x)$. Keduanya ditangkap dengan laju 0.1. Rata-rata $x$ yang baru?`, r`Without the limit: $x'=x(0.6-0.02y)$, $y'=y(-0.5+0.01x)$. Both are caught at the rate 0.1. The new mean of $x$?`], '', 60, [r`$\bar x=\frac{0.5+0.1}{0.01}$, naik dari 50.`, r`$\bar x=\frac{0.5+0.1}{0.01}$, up from 50.`]),
    part([r`Bandul dengan simpangan $120°$. Periodenya berapa kali periode simpangan kecil?`, r`A pendulum with an amplitude of $120°$. Its period is how many times that of small swings?`], '', agm(sin(60 * D)), [r`$\frac2\pi\int_0^{\pi/2}\frac{d\phi}{\sqrt{1-\frac34\sin^2\phi}}=1.373$.`, r`$\frac2\pi\int_0^{\pi/2}\frac{d\phi}{\sqrt{1-\frac34\sin^2\phi}}=1.373$.`]),
    part([r`Bandul lewat titik bawah dengan $\theta'=1.5$. Simpangan terbesarnya, dalam derajat?`, r`A pendulum passes the bottom with $\theta'=1.5$. Its largest angle, in degrees?`], '°', acos(-0.125) / D, [r`$1-\cos\theta=\frac{1.5^2}2$.`, r`$1-\cos\theta=\frac{1.5^2}2$.`]),
    part([r`$x''-\mu(4-x^2)x'+x=0$ dengan $\mu$ sangat kecil. Amplitudo siklus batasnya?`, r`$x''-\mu(4-x^2)x'+x=0$ with very small $\mu$. The amplitude of its limit cycle?`], '', 4, [r`$\int(4-x^2)x'^2dt=4\pi a^2-\frac{\pi a^4}4=0$.`, r`$\int(4-x^2)x'^2dt=4\pi a^2-\frac{\pi a^4}4=0$.`], 0)),
];

const K60 = (tan(60 * D) / cos(60 * D)) ** (1 / 6) / 2 ** (1 / 12);
const OLYMPIAD = [
  exam('pd-o-tiga-fungsi', 'pd-otonom', 45, ['Tiga fungsi, satu hasil kali', 'Three functions, one product'],
    [r`Fungsi $f$, $g$, dan $h$ bernilai real dan bisa diturunkan di sebuah selang terbuka yang memuat 0. Di selang itu berlaku

$$f'=2f^2gh+\frac1{gh},\qquad g'=fg^2h+\frac4{fh},\qquad h'=3fgh^2+\frac1{fg}$$

dan $f(0)=g(0)=h(0)=1$. Tanda aksen menyatakan turunan terhadap $x$.

Soal aslinya: cari rumus eksplisit untuk $f(x)$ di sekitar 0. Ketiga persamaan itu saling terkait, jadi tidak bisa diselesaikan satu per satu. Tetapi ada satu gabungan dari ketiga fungsi yang memenuhi persamaan sendiri.`, r`The functions $f$, $g$ and $h$ are real and differentiable on an open interval that contains 0. On this interval

$$f'=2f^2gh+\frac1{gh},\qquad g'=fg^2h+\frac4{fh},\qquad h'=3fgh^2+\frac1{fg}$$

and $f(0)=g(0)=h(0)=1$. The prime denotes the derivative with respect to $x$.

The original problem: find an explicit formula for $f(x)$ near 0. The three equations are linked, so they cannot be solved one by one. But there is one combination of the three functions that satisfies an equation of its own.`], putnam(2009),
    [r`Tulis $k=fgh$ dan hitung $\frac{k'}k=\frac{f'}f+\frac{g'}g+\frac{h'}h$.`, r`Write $k=fgh$ and compute $\frac{k'}k=\frac{f'}f+\frac{g'}g+\frac{h'}h$.`],
    part([r`Cari persamaan diferensial untuk $k=fgh$. Berapa $k'(0)$?`, r`Find a differential equation for $k=fgh$. What is $k'(0)$?`], '', 12, [r`Bagi setiap persamaan dengan fungsinya sendiri:

$$\frac{f'}f=2k+\frac1k,\qquad\frac{g'}g=k+\frac4k,\qquad\frac{h'}h=3k+\frac1k$$

Menurut aturan hasil kali, jumlah ketiganya adalah $\frac{k'}k$. Jadi $\frac{k'}k=6k+\frac6k$, atau

$$k'=6k^2+6$$

Persamaan ini hanya memuat $k$. Di $x=0$ berlaku $k=1$, jadi $k'(0)=12$.`, r`Divide every equation by its own function:

$$\frac{f'}f=2k+\frac1k,\qquad\frac{g'}g=k+\frac4k,\qquad\frac{h'}h=3k+\frac1k$$

By the product rule the sum of the three is $\frac{k'}k$. So $\frac{k'}k=6k+\frac6k$, or

$$k'=6k^2+6$$

This equation contains only $k$. At $x=0$ we have $k=1$, so $k'(0)=12$.`], 0),
    part([r`Selesaikan persamaan untuk $k$. Berapa $k\left(\frac\pi{72}\right)$?`, r`Solve the equation for $k$. What is $k\left(\frac\pi{72}\right)$?`], '', sqrt(3), [r`Pisahkan variabelnya: $\frac{dk}{k^2+1}=6\,dx$. Integralnya $\arctan k=6x+c$. Dari $k(0)=1$ didapat $c=\frac\pi4$, jadi

$$k(x)=\tan\left(6x+\frac\pi4\right)$$

Di $x=\frac\pi{72}$ sudutnya $\frac\pi{12}+\frac\pi4=\frac\pi3$, dan $\tan60°=\sqrt3=1.732$.`, r`Separate the variables: $\frac{dk}{k^2+1}=6\,dx$. The integral is $\arctan k=6x+c$. From $k(0)=1$ we get $c=\frac\pi4$, so

$$k(x)=\tan\left(6x+\frac\pi4\right)$$

At $x=\frac\pi{72}$ the angle is $\frac\pi{12}+\frac\pi4=\frac\pi3$, and $\tan60°=\sqrt3=1.732$.`]),
    part([r`Solusinya tidak ada untuk semua $x$. Di $x>0$ berapa solusi itu berakhir karena nilainya menuju tak hingga?`, r`The solution does not exist for all $x$. At which $x>0$ does it end because its value tends to infinity?`], '', PI / 24, [r`Tangen menuju tak hingga kalau sudutnya mendekati $\frac\pi2$. Jadi $6x+\frac\pi4=\frac\pi2$, dan $x=\frac\pi{24}=0.131$. Karena $k$ menuju tak hingga dan $\frac{f'}f$ positif, $f$, $g$, dan $h$ juga menuju tak hingga di sana. Rumus yang dicari berlaku untuk $-\frac\pi{24}<x<\frac\pi{24}$.`, r`The tangent tends to infinity when its angle approaches $\frac\pi2$. So $6x+\frac\pi4=\frac\pi2$, and $x=\frac\pi{24}=0.131$. Since $k$ tends to infinity and $\frac{f'}f$ is positive, $f$, $g$ and $h$ also tend to infinity there. The formula we look for holds for $-\frac\pi{24}<x<\frac\pi{24}$.`]),
    part([r`Cari rumus untuk $f(x)$. Berapa $f\left(\frac\pi{72}\right)$?`, r`Find the formula for $f(x)$. What is $f\left(\frac\pi{72}\right)$?`], '', K60, [r`Dari (a) $\frac{f'}f=2k+\frac1k$ dengan $k$ yang sudah diketahui. Tulis $u=6x+\frac\pi4$, jadi $dx=\frac{du}6$:

$$\ln f=\frac16\int(2\tan u+\cot u)\,du=\frac16\left(-2\ln\cos u+\ln\sin u\right)+c$$

Di $x=0$ berlaku $u=\frac\pi4$ dan $f=1$. Di sana $\frac{\sin u}{\cos^2u}=\sqrt2$, jadi

$$f(x)=2^{-1/12}\left(\frac{\sin(6x+\frac\pi4)}{\cos^2(6x+\frac\pi4)}\right)^{1/6}\qquad\blacksquare$$

Di $u=60°$ kurungnya $\frac{0.866}{0.25}=3.464$, dan $f=1.161$.`, r`From (a) $\frac{f'}f=2k+\frac1k$ with $k$ now known. Write $u=6x+\frac\pi4$, so $dx=\frac{du}6$:

$$\ln f=\frac16\int(2\tan u+\cot u)\,du=\frac16\left(-2\ln\cos u+\ln\sin u\right)+c$$

At $x=0$ we have $u=\frac\pi4$ and $f=1$. There $\frac{\sin u}{\cos^2u}=\sqrt2$, so

$$f(x)=2^{-1/12}\left(\frac{\sin(6x+\frac\pi4)}{\cos^2(6x+\frac\pi4)}\right)^{1/6}\qquad\blacksquare$$

At $u=60°$ the bracket is $\frac{0.866}{0.25}=3.464$, and $f=1.161$.`])),
  exam('pd-o-tumbuh', 'pd-arah', 45, ['Tumbuh tanpa rumus', 'Growing without a formula'],
    [r`Fungsi $f$ terdefinisi untuk $x>1$, bisa diturunkan, dan memenuhi

$$f'(x)=\frac{x^2-f(x)^2}{x^2\left(f(x)^2+1\right)}$$

Soal aslinya: buktikan bahwa $\lim_{x\to\infty}f(x)=\infty$, apa pun nilai awalnya.

Persamaan ini tidak punya solusi yang bisa ditulis dengan rumus. Jadi buktinya harus memakai persamaan itu sendiri: tanda dan besar kemiringannya di setiap daerah bidang $(x,f)$. Bagian (a) sampai (c) menyiapkan langkah-langkahnya, dan buktinya lengkap di (c). Bagian (d) adalah tambahan.`, r`The function $f$ is defined for $x>1$, is differentiable, and satisfies

$$f'(x)=\frac{x^2-f(x)^2}{x^2\left(f(x)^2+1\right)}$$

The original problem: prove that $\lim_{x\to\infty}f(x)=\infty$, whatever its starting value is.

This equation has no solution that can be written as a formula. So the proof must use the equation itself: the sign and the size of the slope in each region of the $(x,f)$ plane. Parts (a) to (c) prepare the steps, and the proof is completed in (c). Part (d) is an addition.`], putnam(2009),
    [r`Lihat tanda $f'$ di daerah $\lvert f\rvert<x$ dan di daerah $\lvert f\rvert>x$. Lalu tanyakan: kalau $f$ terbatas, seberapa besar $f'$ untuk $x$ yang besar?`, r`Look at the sign of $f'$ in the region $\lvert f\rvert<x$ and in the region $\lvert f\rvert>x$. Then ask: if $f$ is bounded, how large is $f'$ for large $x$?`],
    part([r`Sebuah solusi melewati titik $f(2)=1$. Berapa kemiringannya di sana, $f'(2)$?`, r`A solution passes through the point $f(2)=1$. What is its slope there, $f'(2)$?`], '', 0.375, [r`Masukkan $x=2$ dan $f=1$:

$$f'(2)=\frac{4-1}{4\cdot(1+1)}=\frac38$$

Kemiringannya positif di seluruh daerah $\lvert f\rvert<x$, sebab di sana pembilangnya positif.`, r`Insert $x=2$ and $f=1$:

$$f'(2)=\frac{4-1}{4\cdot(1+1)}=\frac38$$

The slope is positive in the whole region $\lvert f\rvert<x$, because the numerator is positive there.`], 0),
    part([r`Solusi lain mulai di $f(2)=10$, jadi di luar daerah $\lvert f\rvert<x$. Di sana $f$ turun. Tunjukkan bahwa $f'>-\frac1{x^2}$. Paling banyak berapa $f$ bisa turun seluruhnya untuk $x\ge2$?`, r`Another solution starts at $f(2)=10$, so outside the region $\lvert f\rvert<x$. There $f$ falls. Show that $f'>-\frac1{x^2}$. By how much can $f$ fall at most in total for $x\ge2$?`], '', 0.5, [r`Untuk $\lvert f\rvert>x$ berlaku

$$-f'=\frac{f^2-x^2}{x^2(f^2+1)}<\frac{f^2+1}{x^2(f^2+1)}=\frac1{x^2}$$

Jadi seluruh penurunannya kurang dari $\int_2^\infty\frac{dx}{x^2}=\frac12$. Sementara itu $x$ terus membesar, jadi pada suatu saat $x$ menyusul $f$, dan solusinya masuk ke daerah $\lvert f\rvert<x$. Kalau $f<-x$, $f$ juga turun dengan jumlah yang terbatas, dan solusinya masuk dengan cara yang sama.`, r`For $\lvert f\rvert>x$ we have

$$-f'=\frac{f^2-x^2}{x^2(f^2+1)}<\frac{f^2+1}{x^2(f^2+1)}=\frac1{x^2}$$

So the total fall is less than $\int_2^\infty\frac{dx}{x^2}=\frac12$. Meanwhile $x$ keeps growing, so at some moment $x$ catches up with $f$, and the solution enters the region $\lvert f\rvert<x$. If $f<-x$, $f$ also falls by a limited amount, and the solution enters in the same way.`]),
    part([r`Andaikan $\lvert f(x)\rvert\le3$ untuk semua $x$. Berapa nilai terkecil yang mungkin untuk $f'$ kalau $x\ge3\sqrt2$? Lalu selesaikan bukti soal aslinya.`, r`Suppose $\lvert f(x)\rvert\le3$ for all $x$. What is the smallest possible value of $f'$ if $x\ge3\sqrt2$? Then complete the proof of the original problem.`], '', 0.05, [r`Bagi pembilang dan penyebut dengan $x^2$. Untuk $x\ge3\sqrt2$ berlaku $\frac{f^2}{x^2}\le\frac9{18}=\frac12$, dan $f^2+1\le10$:

$$f'=\frac{1-f^2/x^2}{f^2+1}\ge\frac{1-\frac12}{10}=0.05$$

**Langkah 1: solusinya masuk.** Menurut (b) setiap solusi akhirnya ada di daerah $\lvert f\rvert<x$.

**Langkah 2: solusinya tidak keluar lagi.** Di garis $f=x$ kemiringannya 0, sedangkan garis itu naik dengan kemiringan 1. Jadi solusi tidak bisa menembus garis itu ke atas. Di $f=-x$ kemiringannya juga 0, sedangkan garis itu turun, jadi ke bawah pun tidak bisa. Di dalam daerah itu $f$ selalu naik.

**Langkah 3: $f$ tidak terbatas.** Andaikan $\lvert f\rvert\le M$ untuk semua $x$. Perhitungan di atas, dengan $M$ di tempat 3, memberi $f'\ge\frac1{2(M^2+1)}$ untuk $x\ge M\sqrt2$. Kemiringan yang selalu lebih besar dari bilangan positif yang tetap membawa $f$ melewati $M$. Itu bertentangan dengan pengandaian.

Jadi $f$ naik dan tidak terbatas, artinya $f(x)\to\infty$. $\blacksquare$`, r`Divide numerator and denominator by $x^2$. For $x\ge3\sqrt2$ we have $\frac{f^2}{x^2}\le\frac9{18}=\frac12$, and $f^2+1\le10$:

$$f'=\frac{1-f^2/x^2}{f^2+1}\ge\frac{1-\frac12}{10}=0.05$$

**Step 1: the solution enters.** By (b) every solution ends up in the region $\lvert f\rvert<x$.

**Step 2: it does not leave again.** On the line $f=x$ the slope is 0, while the line itself rises with slope 1. So a solution cannot cross that line upwards. On $f=-x$ the slope is also 0, while the line falls, so it cannot leave downwards either. Inside this region $f$ always rises.

**Step 3: $f$ is unbounded.** Suppose $\lvert f\rvert\le M$ for all $x$. The calculation above, with $M$ in place of 3, gives $f'\ge\frac1{2(M^2+1)}$ for $x\ge M\sqrt2$. A slope that always exceeds a fixed positive number takes $f$ beyond $M$. This contradicts the assumption.

So $f$ rises and is unbounded, which means that $f(x)\to\infty$. $\blacksquare$`]),
    part([r`Seberapa cepat $f$ tumbuh? Berapa $\lim_{x\to\infty}\frac{f(x)^3}x$?`, r`How fast does $f$ grow? What is $\lim_{x\to\infty}\frac{f(x)^3}x$?`], '', 3, [r`Di dalam daerah $\lvert f\rvert<x$ berlaku $f'\le\frac1{f^2+1}$. Karena $f\to\infty$, kemiringannya menuju 0, jadi $\frac fx\to0$. Maka

$$(f^2+1)\,f'=1-\frac{f^2}{x^2}\longrightarrow1$$

Ruas kiri adalah turunan dari $\frac{f^3}3+f$. Kalau turunan sebuah fungsi menuju 1, fungsi itu dibagi $x$ juga menuju 1. Suku $\frac fx$ menuju 0, jadi $\frac{f^3}{3x}\to1$, dan limitnya 3. Untuk $x$ besar $f\approx\sqrt[3]{3x}$.`, r`Inside the region $\lvert f\rvert<x$ we have $f'\le\frac1{f^2+1}$. Since $f\to\infty$, the slope tends to 0, so $\frac fx\to0$. Hence

$$(f^2+1)\,f'=1-\frac{f^2}{x^2}\longrightarrow1$$

The left side is the derivative of $\frac{f^3}3+f$. If the derivative of a function tends to 1, the function divided by $x$ also tends to 1. The term $\frac fx$ tends to 0, so $\frac{f^3}{3x}\to1$, and the limit is 3. For large $x$, $f\approx\sqrt[3]{3x}$.`], 0)),
  exam('pd-o-lima-nol', 'pd-linear', 45, ['Lima nol menyisakan dua', 'Five zeros leave two'],
    [r`Fungsi $f$ bernilai real dan punya turunan ketiga di seluruh garis bilangan. Fungsi itu punya paling sedikit lima **nol** yang berbeda, artinya ada paling sedikit lima bilangan $x$ dengan $f(x)=0$.

Soal aslinya: buktikan bahwa fungsi

$$f+6f'+12f''+8f'''$$

punya paling sedikit dua nol yang berbeda.

Yang diperlukan ada dua. Yang pertama **teorema Rolle**: di antara dua nol sebuah fungsi yang bisa diturunkan selalu ada paling sedikit satu nol turunannya. Yang kedua notasi operator $D=\frac d{dx}$, sehingga ungkapan di atas bisa ditulis $(1+6D+12D^2+8D^3)f$.`, r`The function $f$ is real and has a third derivative on the whole number line. It has at least five distinct **zeros**, which means that there are at least five numbers $x$ with $f(x)=0$.

The original problem: prove that the function

$$f+6f'+12f''+8f'''$$

has at least two distinct zeros.

Two things are needed. The first is **Rolle's theorem**: between two zeros of a differentiable function there is always at least one zero of its derivative. The second is the operator notation $D=\frac d{dx}$, so that the expression above can be written as $(1+6D+12D^2+8D^3)f$.`], putnam(2015),
    [r`Faktorkan $1+6D+12D^2+8D^3$. Lalu tulis setiap faktor sebagai sebuah turunan dengan bantuan faktor integrasi $e^{x/2}$.`, r`Factor $1+6D+12D^2+8D^3$. Then write each factor as a derivative with the help of the integrating factor $e^{x/2}$.`],
    part([r`Polinom $1+6r+12r^2+8r^3$ punya satu akar yang rangkap tiga. Berapa akar itu?`, r`The polynomial $1+6r+12r^2+8r^3$ has a single triple root. What is it?`], '', -0.5, [r`Koefisien $1,6,12,8$ adalah koefisien binomial $1,3,3,1$ dikali $1,2,4,8$. Jadi polinom itu $(1+2r)^3$, dengan akar rangkap tiga $r=-\frac12$. Operatornya juga terurai: $(1+2D)^3$.`, r`The coefficients $1,6,12,8$ are the binomial coefficients $1,3,3,1$ times $1,2,4,8$. So the polynomial is $(1+2r)^3$, with the triple root $r=-\frac12$. The operator factors in the same way: $(1+2D)^3$.`], 0),
    part([r`Tunjukkan bahwa $f+6f'+12f''+8f'''=c\,e^{-x/2}\left(e^{x/2}f\right)'''$ dengan sebuah bilangan $c$. Berapa $c$? Lalu buktikan soal aslinya.`, r`Show that $f+6f'+12f''+8f'''=c\,e^{-x/2}\left(e^{x/2}f\right)'''$ with a number $c$. What is $c$? Then prove the original problem.`], '', 8, [r`**Satu faktor.** Menurut aturan hasil kali $\left(e^{x/2}f\right)'=e^{x/2}\left(\frac12f+f'\right)$. Jadi

$$(1+2D)f=f+2f'=2e^{-x/2}\left(e^{x/2}f\right)'$$

**Tiga faktor.** Pakai rumus itu tiga kali. Faktor $e^{-x/2}$ dan $e^{x/2}$ di tengah saling menghapus, dan yang tersisa

$$(1+2D)^3f=8\,e^{-x/2}\left(e^{x/2}f\right)'''$$

**Bukti.** Tulis $F=e^{x/2}f$. Karena $e^{x/2}$ tidak pernah nol, $F$ punya nol yang sama dengan $f$, jadi paling sedikit lima. Menurut teorema Rolle $F'$ punya paling sedikit empat nol, $F''$ paling sedikit tiga, dan $F'''$ paling sedikit dua. Faktor $8e^{-x/2}$ tidak pernah nol, jadi fungsi di soal punya paling sedikit dua nol. $\blacksquare$`, r`**One factor.** By the product rule $\left(e^{x/2}f\right)'=e^{x/2}\left(\frac12f+f'\right)$. So

$$(1+2D)f=f+2f'=2e^{-x/2}\left(e^{x/2}f\right)'$$

**Three factors.** Use this formula three times. The factors $e^{-x/2}$ and $e^{x/2}$ in the middle cancel, and what is left is

$$(1+2D)^3f=8\,e^{-x/2}\left(e^{x/2}f\right)'''$$

**Proof.** Write $F=e^{x/2}f$. Since $e^{x/2}$ is never zero, $F$ has the same zeros as $f$, so at least five. By Rolle's theorem $F'$ has at least four zeros, $F''$ at least three, and $F'''$ at least two. The factor $8e^{-x/2}$ is never zero, so the function of the problem has at least two zeros. $\blacksquare$`], 0),
    part([r`Sebuah contoh dengan lima nol adalah $f(x)=x(x^2-1)(x^2-4)$. Berapa nilai $f+6f'+12f''+8f'''$ di $x=0$?`, r`An example with five zeros is $f(x)=x(x^2-1)(x^2-4)$. What is the value of $f+6f'+12f''+8f'''$ at $x=0$?`], '', -216, [r`Uraikan $f(x)=x^5-5x^3+4x$. Di 0 berlaku $f=0$, $f'=4$, $f''=0$, dan $f'''=-5\cdot6=-30$. Jadi nilainya $6\cdot4+8\cdot(-30)=-216$.

Untuk $x$ positif yang besar nilainya positif, sebab $x^5$ menang. Jadi di kanan 0 memang ada perubahan tanda, sesuai dengan (b).`, r`Expand $f(x)=x^5-5x^3+4x$. At 0 we have $f=0$, $f'=4$, $f''=0$ and $f'''=-5\cdot6=-30$. So the value is $6\cdot4+8\cdot(-30)=-216$.

For large positive $x$ the value is positive, because $x^5$ wins. So there is indeed a change of sign to the right of 0, as (b) says.`], 0),
    part([r`Sebuah fungsi yang bisa diturunkan lima kali punya 9 nol yang berbeda. Paling sedikit berapa nol yang dimiliki $(1+2D)^5f$?`, r`A function that can be differentiated five times has 9 distinct zeros. At least how many zeros does $(1+2D)^5f$ have?`], '', 4, [r`Seperti di (b), $(1+2D)^5f=32\,e^{-x/2}\left(e^{x/2}f\right)^{(5)}$. Setiap turunan menghilangkan paling banyak satu nol, jadi yang pasti tersisa $9-5=4$.`, r`As in (b), $(1+2D)^5f=32\,e^{-x/2}\left(e^{x/2}f\right)^{(5)}$. Every derivative loses at most one zero, so $9-5=4$ are sure to be left.`], 0)),
  exam('pd-o-mulai-lagi', 'pd-impuls', 50, ['Percepatan yang naik, kecepatan yang hilang', 'Rising acceleration, lost velocity'],
    [r`Kamu memilih sebuah bilangan bulat $n\ge0$ dan waktu $t_0<t_1<\dots<t_n$ yang berjarak **paling sedikit 1**: $t_{k+1}\ge t_k+1$. Setelah itu fungsi $f$ ditentukan oleh aturan berikut.

Pertama, $f(t)$ kontinu untuk $t\ge t_0$, dan $f(t_0)=\frac12$. Kedua, di setiap $t_k$ kecepatannya mulai lagi dari nol: $f'(t)\to0$ kalau $t\to t_k$ dari kanan. Ketiga, di antara $t_k$ dan $t_{k+1}$ percepatannya tetap, $f''(t)=k+1$. Setelah $t_n$ percepatannya $n+1$ seterusnya.

Bayangkan sebuah mobil dengan gigi yang makin kuat. Setiap pindah gigi percepatannya bertambah 1, tetapi kecepatannya hilang, dan kamu harus menunggu paling sedikit satu satuan waktu sebelum pindah lagi.

Yang dicari: dari semua pilihan $n$ dan $t_0,\dots,t_n$, berapa $T$ terkecil dengan $f(t_0+T)=2023$?`, r`You choose a whole number $n\ge0$ and times $t_0<t_1<\dots<t_n$ that are **at least 1** apart: $t_{k+1}\ge t_k+1$. The function $f$ is then determined by the following rules.

First, $f(t)$ is continuous for $t\ge t_0$, and $f(t_0)=\frac12$. Second, at every $t_k$ the velocity starts again from zero: $f'(t)\to0$ as $t\to t_k$ from the right. Third, between $t_k$ and $t_{k+1}$ the acceleration is constant, $f''(t)=k+1$. After $t_n$ the acceleration stays $n+1$.

Think of a car with stronger and stronger gears. With every change of gear the acceleration grows by 1, but the velocity is lost, and you must wait at least one unit of time before changing again.

The aim: over all choices of $n$ and $t_0,\dots,t_n$, what is the smallest $T$ with $f(t_0+T)=2023$?`], putnam(2023),
    [r`Tulis kenaikan $f$ di setiap potongan dengan panjangnya, $s_k$. Lalu tanyakan: potongan mana yang sebaiknya sesingkat mungkin?`, r`Write the rise of $f$ in each stretch in terms of its length $s_k$. Then ask: which stretches should be as short as possible?`],
    part([r`Berapa kenaikan $f$ selama potongan dengan $k=2$ yang panjangnya 3?`, r`By how much does $f$ rise during a stretch with $k=2$ of length 3?`], '', 13.5, [r`Kecepatannya mulai dari 0 dan percepatannya $k+1=3$. Jadi kecepatan setelah waktu $s$ adalah $(k+1)s$, dan kenaikannya

$$\frac{(k+1)s^2}2=\frac{3\cdot9}2=13.5$$`, r`The velocity starts from 0 and the acceleration is $k+1=3$. So the velocity after the time $s$ is $(k+1)s$, and the rise is

$$\frac{(k+1)s^2}2=\frac{3\cdot9}2=13.5$$`], 0),
    part([r`Tulis $s_k$ untuk panjang potongan ke-$k$, dan $s_n$ untuk waktu dari $t_n$ sampai $f$ mencapai 2023. Berapa $\sum_{k=0}^n(k+1)s_k^2$ seharusnya?`, r`Write $s_k$ for the length of the $k$-th stretch, and $s_n$ for the time from $t_n$ until $f$ reaches 2023. What must $\sum_{k=0}^n(k+1)s_k^2$ be?`], '', 4045, [r`Jumlah semua kenaikan harus $2023-\frac12$. Menurut (a) jumlah itu $\frac12\sum(k+1)s_k^2$. Jadi

$$\sum_{k=0}^n(k+1)s_k^2=2\left(2023-\tfrac12\right)=4045$$

Yang harus dibuat sekecil mungkin adalah $T=s_0+s_1+\dots+s_n$, dengan $s_k\ge1$ untuk $k<n$.`, r`All rises together must be $2023-\frac12$. By (a) this sum is $\frac12\sum(k+1)s_k^2$. So

$$\sum_{k=0}^n(k+1)s_k^2=2\left(2023-\tfrac12\right)=4045$$

What must be made as small as possible is $T=s_0+s_1+\dots+s_n$, with $s_k\ge1$ for $k<n$.`], 0),
    part([r`Berapa $T$ kalau kamu tidak pernah memulai lagi, jadi $n=0$?`, r`What is $T$ if you never start again, so $n=0$?`], '', sqrt(4045), [r`Hanya ada satu potongan dengan percepatan 1: $s_0^2=4045$, jadi $T=63.6$.`, r`There is only one stretch, with acceleration 1: $s_0^2=4045$, so $T=63.6$.`]),
    part([r`Berapa $T$ terbaik dengan $n=1$?`, r`What is the best $T$ with $n=1$?`], '', 1 + sqrt(2022), [r`Potongan pertama hanya punya percepatan 1, jadi buat sesingkat mungkin: $s_0=1$. Lalu $2s_1^2=4045-1$, jadi $s_1=\sqrt{2022}=44.97$ dan $T=45.97$. Itu sudah jauh lebih cepat daripada (c).`, r`The first stretch has only the acceleration 1, so make it as short as possible: $s_0=1$. Then $2s_1^2=4045-1$, so $s_1=\sqrt{2022}=44.97$ and $T=45.97$. This is already much faster than (c).`]),
    part([r`Berapa $T$ terkecil dari semua pilihan? Buktikan juga bahwa semua potongan kecuali yang terakhir sebaiknya sepanjang 1.`, r`What is the smallest $T$ over all choices? Prove also that all stretches except the last should have length 1.`], '', 29, [r`**Kenapa potongannya 1.** Balik pertanyaannya: untuk $T$ dan $n$ yang tetap, buat $\sum(k+1)s_k^2$ sebesar mungkin. Ungkapan ini cembung di setiap $s_k$. Kalau dua potongan $s_i$ dan $s_j$ sama-sama masih bisa dipendekkan, memindahkan waktu dari yang satu ke yang lain memperbesar jumlah itu di salah satu arahnya. Jadi di pilihan terbaik paling banyak satu potongan yang lebih panjang dari batas bawahnya. Yang paling menguntungkan untuk dipanjangkan adalah yang percepatannya terbesar, yaitu yang terakhir.

**Hitung.** Dengan $s_0=\dots=s_{n-1}=1$ jumlah $n$ suku pertama $1+2+\dots+n=\frac{n(n+1)}2$. Jadi

$$T(n)=n+\sqrt{\frac{4045-\frac{n(n+1)}2}{n+1}}$$

| $n$ | $T(n)$ |
| 7 | 29.38 |
| 8 | 29.11 |
| 9 | $9+\sqrt{\frac{4000}{10}}=29$ |
| 10 | 29.05 |
| 11 | 29.21 |

Yang terkecil $T=29$, di $n=9$. Untuk $n$ yang lebih kecil atau lebih besar $T(n)$ terus naik. $\blacksquare$`, r`**Why the lengths are 1.** Turn the question around: for fixed $T$ and $n$, make $\sum(k+1)s_k^2$ as large as possible. This expression is convex in every $s_k$. If two stretches $s_i$ and $s_j$ can both still be shortened, moving time from one to the other increases the sum in one of the two directions. So in the best choice at most one stretch is longer than its lower limit. The one worth lengthening is the one with the largest acceleration, the last.

**Compute.** With $s_0=\dots=s_{n-1}=1$ the first $n$ terms add up to $1+2+\dots+n=\frac{n(n+1)}2$. So

$$T(n)=n+\sqrt{\frac{4045-\frac{n(n+1)}2}{n+1}}$$

| $n$ | $T(n)$ |
| 7 | 29.38 |
| 8 | 29.11 |
| 9 | $9+\sqrt{\frac{4000}{10}}=29$ |
| 10 | 29.05 |
| 11 | 29.21 |

The smallest is $T=29$, at $n=9$. For smaller or larger $n$, $T(n)$ keeps growing. $\blacksquare$`], 0)),
  exam('pd-o-tolak', 'pd-homogen', 40, ['Pegas yang menolak', 'A spring that repels'],
    [r`Sebuah pegas biasa menarik benda kembali ke titik setimbangnya. Di soal ini gayanya terbalik: sebuah partikel bermassa $m$ di garis lurus **ditolak** dari titik asal dengan gaya $F=+m\alpha^2x$. Jadi makin jauh partikelnya, makin kuat ia didorong menjauh. Di sini $\alpha=0.5$ per detik.

Menurut hukum Newton

$$x''=\alpha^2x$$

Partikel pertama dilepas dari keadaan diam di $x_0=4$ m. Partikel lain muncul di bagian (b) dan (e). Partikel-partikel itu tidak saling mempengaruhi.

Yang berguna di sini adalah fungsi hiperbolik $\cosh u=\frac{e^u+e^{-u}}2$ dan $\sinh u=\frac{e^u-e^{-u}}2$. Turunan $\cosh$ adalah $\sinh$, dan sebaliknya.`, r`An ordinary spring pulls a body back to its equilibrium. In this problem the force is reversed: a particle of mass $m$ on a straight line is **repelled** from the origin with the force $F=+m\alpha^2x$. So the farther the particle is, the harder it is pushed away. Here $\alpha=0.5$ per second.

By Newton's law

$$x''=\alpha^2x$$

The first particle is released from rest at $x_0=4$ m. Other particles appear in parts (b) and (e). The particles do not influence each other.

Useful here are the hyperbolic functions $\cosh u=\frac{e^u+e^{-u}}2$ and $\sinh u=\frac{e^u-e^{-u}}2$. The derivative of $\cosh$ is $\sinh$, and the other way round.`], { source: { name: 'USAPhO 2012, soal B1 (ditulis ulang, dengan angka; (d) dan (e) ditambahkan)', url: 'https://www.aapt.org/physicsteam/upload/USAPhO-2012-Solutions.pdf' } },
    [r`Solusi umumnya $x=Ae^{\alpha t}+Be^{-\alpha t}$. Dua partikel saling mendekat dalam jangka panjang kalau bagian yang tumbuh, $Ae^{\alpha t}$, sama untuk keduanya.`, r`The general solution is $x=Ae^{\alpha t}+Be^{-\alpha t}$. Two particles approach each other in the long run if the growing part, $Ae^{\alpha t}$, is the same for both.`],
    part([r`Berapa jarak partikel pertama dari titik asal setelah 3 detik, dalam meter?`, r`How far from the origin is the first particle after 3 seconds, in metres?`], '', 4 * cosh(1.5), [r`Coba $x=e^{rt}$ di persamaannya: $r^2=\alpha^2$, jadi $r=\pm\alpha$. Syarat awalnya $x(0)=4$ dan $x'(0)=0$ memberi $A=B=2$:

$$x(t)=x_0\cosh\alpha t=4\cosh1.5=9.41\text{ m}$$`, r`Try $x=e^{rt}$ in the equation: $r^2=\alpha^2$, so $r=\pm\alpha$. The initial conditions $x(0)=4$ and $x'(0)=0$ give $A=B=2$:

$$x(t)=x_0\cosh\alpha t=4\cosh1.5=9.41\text{ m}$$`]),
    part([r`Partikel kedua berangkat dari titik asal pada saat yang sama, dengan kecepatan $v_0$ ke arah partikel pertama. Untuk $v_0$ berapa (dalam m/s) jarak kedua partikel itu menuju nol dalam jangka panjang?`, r`A second particle leaves the origin at the same moment, with the velocity $v_0$ towards the first particle. For which $v_0$ (in m/s) does the distance between the two particles tend to zero in the long run?`], '', 2, [r`Untuk partikel kedua $x(0)=0$ dan $x'(0)=v_0$, jadi $x=\frac{v_0}\alpha\sinh\alpha t$. Bagian yang tumbuh di sini $\frac{v_0}{2\alpha}e^{\alpha t}$, dan untuk partikel pertama $\frac{x_0}2e^{\alpha t}$. Keduanya sama kalau

$$v_0=\alpha x_0=0.5\cdot4=2\text{ m/s}$$

Untuk $v_0$ yang lebih kecil partikel kedua tertinggal makin jauh, dan untuk yang lebih besar ia menyusul.`, r`For the second particle $x(0)=0$ and $x'(0)=v_0$, so $x=\frac{v_0}\alpha\sinh\alpha t$. The growing part here is $\frac{v_0}{2\alpha}e^{\alpha t}$, and for the first particle $\frac{x_0}2e^{\alpha t}$. The two are equal if

$$v_0=\alpha x_0=0.5\cdot4=2\text{ m/s}$$

For a smaller $v_0$ the second particle falls farther and farther behind, and for a larger one it overtakes.`], 0),
    part([r`Dengan $v_0$ dari (b), berapa jarak kedua partikel itu setelah 4 detik, dalam meter?`, r`With the $v_0$ of (b), how far apart are the two particles after 4 seconds, in metres?`], '', 4 * exp(-2), [r`Kurangkan kedua solusinya. Yang tersisa hanya bagian yang meluruh:

$$x_0(\cosh\alpha t-\sinh\alpha t)=x_0e^{-\alpha t}=4e^{-2}=0.541\text{ m}$$

Padahal kedua partikel itu sendiri sudah berada sekitar 15 m dari titik asal.`, r`Subtract the two solutions. Only the decaying part is left:

$$x_0(\cosh\alpha t-\sinh\alpha t)=x_0e^{-\alpha t}=4e^{-2}=0.541\text{ m}$$

Yet the two particles themselves are already about 15 m from the origin.`]),
    part([r`Setelah berapa detik jarak partikel pertama dari titik asal menjadi tiga kali jarak awalnya?`, r`After how many seconds is the first particle three times as far from the origin as at the start?`], '', acosh(3) / 0.5, [r`Syaratnya $\cosh\alpha t=3$. Dengan $e^{\alpha t}=y$ ini menjadi $y^2-6y+1=0$, jadi $y=3+\sqrt8=5.83$:

$$t=\frac{\ln5.83}{0.5}=3.53\text{ s}$$`, r`The condition is $\cosh\alpha t=3$. With $e^{\alpha t}=y$ this becomes $y^2-6y+1=0$, so $y=3+\sqrt8=5.83$:

$$t=\frac{\ln5.83}{0.5}=3.53\text{ s}$$`]),
    part([r`Partikel ketiga dilempar dari 4 m ke arah titik asal dengan kecepatan 1.5 m/s. Seberapa dekat ia sampai ke titik asal sebelum berbalik, dalam meter?`, r`A third particle is thrown from 4 m towards the origin at 1.5 m/s. How close to the origin does it get before it turns back, in metres?`], '', sqrt(7), [r`Kalikan persamaannya dengan $x'$ dan integralkan: $x'^2-\alpha^2x^2$ tidak berubah. Ini hukum kekekalan energi. Di titik baliknya $x'=0$:

$$-\alpha^2x^2=1.5^2-\alpha^2\cdot16\quad\Rightarrow\quad x^2=16-\frac{2.25}{0.25}=7$$

Jadi jarak terdekatnya $\sqrt7=2.65$ m. Dengan kecepatan tepat 2 m/s hasilnya $x^2=0$: partikel itu mendekati titik asal selamanya tanpa pernah sampai.`, r`Multiply the equation by $x'$ and integrate: $x'^2-\alpha^2x^2$ does not change. This is the conservation of energy. At the turning point $x'=0$:

$$-\alpha^2x^2=1.5^2-\alpha^2\cdot16\quad\Rightarrow\quad x^2=16-\frac{2.25}{0.25}=7$$

So the closest distance is $\sqrt7=2.65$ m. With a speed of exactly 2 m/s the result is $x^2=0$: this particle approaches the origin forever without ever arriving.`])),
];

export const ODE_EXAM_TOPICS = [
  { id: 'pd-satu', items: FIRST }, { id: 'pd-dua', items: SECOND }, { id: 'pd-sistem', items: SYSTEM }, { id: 'pd-olimpiade', items: OLYMPIAD },
];
