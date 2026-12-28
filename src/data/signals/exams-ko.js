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
  exam('ko-x-oven', 'ko-umpan-balik', 45, ['Oven yang nggak pernah sampai', 'The oven that never arrives'],
    [r`Oven punya $P = \frac{0.5}{200s+1}$ °C/W (suhu di atas ruangan terhadap daya) dan pengendali $C = 40$ W/°C.`, r`An oven has $P = \frac{0.5}{200s+1}$ °C/W (temperature above the room per watt) and a controller $C = 40$ W/°C.`], {},
    [r`Semua fungsi alih punya penyebut $1 + PC$. Tulis satu per satu dari masukan yang ditanyakan.`, r`Every transfer function has the denominator $1 + PC$. Write each one from the input in question.`],
    part([r`Galat akhir untuk perintah 100 °C, dalam °C?`, r`The final error for a command of 100 °C, in °C?`], '', 100 / 21, [r`$\frac{100}{1+20}$.`, r`$\frac{100}{1+20}$.`]),
    part([r`Konstanta waktu loop tertutup?`, r`The closed-loop time constant?`], 's', 200 / 21, [r`$200s + 1 + 20 = 0$, jadi $\tau = \frac{200}{21}$. Dua puluh satu kali lebih cepat dari ovennya.`, r`$200s + 1 + 20 = 0$, so $\tau = \frac{200}{21}$. Twenty-one times faster than the oven.`]),
    part([r`Pintu dibuka: rugi panas tambahan setara 50 W. Suhu akhirnya turun berapa °C?`, r`The door opens: an extra heat loss worth 50 W. By how many °C does the final temperature drop?`], '', 25 / 21, [r`$\frac{P(0)}{1+PC(0)}\cdot50 = \frac{25}{21}$. Tanpa umpan balik: 25 °C.`, r`$\frac{P(0)}{1+PC(0)}\cdot50 = \frac{25}{21}$. Without feedback: 25 °C.`]),
    part([r`Perintahnya tetap 100 °C. Penguatan oven turun 15% karena elemennya tua. Suhu akhirnya turun berapa °C?`, r`The command stays 100 °C. The oven gain falls 15% as its element ages. By how many °C does the final temperature drop?`], '', 100 * (20 / 21 - 17 / 18), [r`$100\left(\frac{20}{21} - \frac{17}{18}\right)$. Sensitivitas $\frac{1}{21}$ memberi 0.68: hampiran untuk perubahan kecil.`, r`$100\left(\frac{20}{21} - \frac{17}{18}\right)$. The sensitivity $\frac{1}{21}$ gives 0.68: an approximation for small changes.`]),
    part([r`Pemanasnya paling banyak 1000 W. Dari suhu ruang, lompatan perintah terbesar dalam °C yang nggak membuatnya jenuh?`, r`The heater gives at most 1000 W. From room temperature, the largest jump of the command in °C that does not saturate it?`], '', 25, [r`Sesaat setelah lompatan, $u = Cr$: $\frac{1000}{40}$.`, r`Just after the jump, $u = Cr$: $\frac{1000}{40}$.`]),
    part([r`Sensornya berderau sinus beramplitudo 0.1 °C di 0.5 rad/s. Amplitudo daya pemanas yang diakibatkannya, dalam watt?`, r`The sensor has sinusoidal noise of amplitude 0.1 °C at 0.5 rad/s. The amplitude of heater power it causes, in watts?`], '', (4 * hypot(1, 100)) / hypot(21, 100), [r`$\left|\frac{C}{1+PC}\right| = 40\left|\frac{1+100j}{21+100j}\right| = 39.1$. Di frekuensi tinggi loopnya buta, dan derau lewat dengan penguatan $C$.`, r`$\left|\frac{C}{1+PC}\right| = 40\left|\frac{1+100j}{21+100j}\right| = 39.1$. At high frequency the loop is blind and noise passes with gain $C$.`])),
  exam('ko-x-tangki', 'ko-linearisasi', 40, ['Tangki dan akar kuadrat', 'A tank and a square root'],
    [r`Tangki berluas 2 m² bocor lewat lubang: $2\dot h = q - 0.04\sqrt h$ (SI). Aliran masuk nominalnya $q_0 = 0.06$ m³/s.`, r`A 2 m² tank leaks through a hole: $2\dot h = q - 0.04\sqrt h$ (SI). The nominal inflow is $q_0 = 0.06$ m³/s.`], {},
    [r`Cari titik kerja dulu, lalu turunan $\sqrt h$ di sana.`, r`Find the operating point first, then the derivative of $\sqrt h$ there.`],
    part([r`Tinggi air setimbangnya, dalam meter?`, r`The equilibrium water level, in metres?`], '', 2.25, [r`$\sqrt{h_0} = \frac{0.06}{0.04} = 1.5$.`, r`$\sqrt{h_0} = \frac{0.06}{0.04} = 1.5$.`]),
    part([r`Konstanta waktu model linearnya?`, r`The time constant of the linear model?`], 's', 150, [r`$2\dot{\delta h} = \delta q - \frac{0.04}{2\cdot1.5}\delta h$, jadi $\tau = \frac{2}{0.01333}$.`, r`$2\dot{\delta h} = \delta q - \frac{0.04}{2\cdot1.5}\delta h$, so $\tau = \frac{2}{0.01333}$.`]),
    part([r`Aliran naik 10%. Berapa meter ramalan linear untuk tinggi akhirnya terlalu rendah?`, r`The inflow rises by 10%. By how many metres is the linear prediction of the final level too low?`], '', 0.0225, [r`Sebenarnya $1.65^2 = 2.7225$. Linear: $2.25 + 0.006\cdot75 = 2.70$. Selisihnya persis $\left(\frac{\delta q}{c}\right)^2 = 0.15^2$, suku kedua yang dibuang.`, r`In truth $1.65^2 = 2.7225$. Linear: $2.25 + 0.006\cdot75 = 2.70$. The difference is exactly $\left(\frac{\delta q}{c}\right)^2 = 0.15^2$, the dropped second-order term.`]),
    part([r`Aliran masuk dimatikan. Berapa lama sampai tangki **tepat kosong** dari titik kerja (model nonlinear)?`, r`The inflow is shut off. How long until the tank is **exactly empty** from the operating point (nonlinear model)?`], 's', 150, [r`$\frac{dh}{\sqrt h} = -0.02\,dt$, jadi $2\sqrt{h_0} = 0.02t$ dan $t = 150$ s. Model linear bilang nggak pernah kosong.`, r`$\frac{dh}{\sqrt h} = -0.02\,dt$, so $2\sqrt{h_0} = 0.02t$ and $t = 150$ s. The linear model says it never empties.`]),
    part([r`Dengan $\delta q = -0.05\,\delta h$, konstanta waktu barunya?`, r`With $\delta q = -0.05\,\delta h$, the new time constant?`], 's', 2 / (0.05 + 0.04 / 3), [r`$\frac{2}{0.01333+0.05}$.`, r`$\frac{2}{0.01333+0.05}$.`])),
  exam('ko-x-drone', 'ko-orde-satu', 50, ['Drone yang melihat masa lalu', 'A drone that sees the past'],
    [r`Ketinggian drone mengikuti perintah kecepatan: $h[n+1] = h[n] + Tv[n]$ dengan $T = 0.02$ s. Sensornya terlambat satu langkah, jadi $v[n] = K(r - h[n-1])$.`, r`A drone's height follows a speed command: $h[n+1] = h[n] + Tv[n]$ with $T = 0.02$ s. Its sensor is one step late, so $v[n] = K(r - h[n-1])$.`], {},
    [r`Galat memenuhi $z^2 - z + KT = 0$.`, r`The error obeys $z^2 - z + KT = 0$.`],
    part([r`Loopnya stabil untuk $K$ di bawah berapa (1/s)?`, r`Below which $K$ (1/s) is the loop stable?`], '', 50, [r`Untuk akar kompleks $|z|^2 = KT < 1$. Tanpa keterlambatan batasnya $\frac2T = 100$.`, r`For complex roots $|z|^2 = KT < 1$. Without the late sensor the limit is $\frac2T = 100$.`]),
    part([r`$K$ terbesar tanpa ayunan?`, r`The largest $K$ without oscillation?`], '', 12.5, [r`Diskriminan $1 - 4KT = 0$.`, r`Discriminant $1 - 4KT = 0$.`]),
    part([r`Dengan $K$ itu dan galat awal $e[0] = e[-1] = 1$, setelah berapa langkah galatnya pertama kali di bawah 1%?`, r`With that $K$ and initial error $e[0] = e[-1] = 1$, after how many steps is the error first below 1%?`], '', 10, [r`Akar kembar $\frac12$: $e[n] = \frac{1 + n/2}{2^n}$. $e[9] = 0.0107$, $e[10] = 0.0059$.`, r`A double root $\frac12$: $e[n] = \frac{1 + n/2}{2^n}$. $e[9] = 0.0107$, $e[10] = 0.0059$.`], 0),
    part([r`Angin menambah kecepatan tetap 0.3 m/s. Galat akhirnya dengan $K = 12.5$, dalam meter?`, r`Wind adds a constant 0.3 m/s. The final error with $K = 12.5$, in metres?`], '', 0.024, [r`Diam berarti $Ke = 0.3$.`, r`At rest $Ke = 0.3$.`]),
    part([r`Dengan $K = 20$, periode ayunannya?`, r`With $K = 20$, the period of the oscillation?`], 's', (2 * PI * 0.02) / Math.acos(0.5 / sqrt(0.4)), [r`$z = \sqrt{0.4}\,e^{\pm j\theta}$ dengan $\cos\theta = \frac{0.5}{\sqrt{0.4}}$: $\theta = 37.8°$ per langkah.`, r`$z = \sqrt{0.4}\,e^{\pm j\theta}$ with $\cos\theta = \frac{0.5}{\sqrt{0.4}}$: $\theta = 37.8°$ per step.`])),
  exam('ko-x-lonjakan', 'ko-orde-dua', 45, ['Membaca sistem dari satu rekaman', 'Reading a system from one recording'],
    [r`Loop $P = \frac{K}{s(s+a)}$ dengan umpan balik satu melonjak 30% dan puncaknya di 0.15 s.`, r`The loop $P = \frac{K}{s(s+a)}$ with unity feedback overshoots by 30%, peaking at 0.15 s.`], {},
    [r`Dari lonjakan dapat $\zeta$, dari waktu puncak dapat $\omega_d$.`, r`The overshoot gives $\zeta$, the peak time gives $\omega_d$.`],
    part([r`Rasio redaman $\zeta$?`, r`The damping ratio $\zeta$?`], '', Z30, [r`$\zeta = \frac{-\ln0.3}{\sqrt{\pi^2 + \ln^20.3}}$.`, r`$\zeta = \frac{-\ln0.3}{\sqrt{\pi^2 + \ln^20.3}}$.`]),
    part([r`Frekuensi alami $\omega_n$?`, r`The natural frequency $\omega_n$?`], 'rad/s', W30, [r`$\omega_d = \frac{\pi}{0.15} = 20.9$, $\omega_n = \frac{\omega_d}{\sqrt{1-\zeta^2}}$.`, r`$\omega_d = \frac{\pi}{0.15} = 20.9$, $\omega_n = \frac{\omega_d}{\sqrt{1-\zeta^2}}$.`]),
    part([r`Berapa $a$ (1/s)?`, r`What is $a$ (1/s)?`], '', A30, [r`$a = 2\zeta\omega_n$.`, r`$a = 2\zeta\omega_n$.`]),
    part([r`$K$ harus dikali berapa supaya lonjakannya 5%?`, r`By what must $K$ be multiplied for a 5% overshoot?`], '', (Z30 / damping(0.05)) ** 2, [r`$a$ tetap, jadi $\zeta \propto \frac{1}{\sqrt K}$: $\left(\frac{0.358}{0.690}\right)^2$.`, r`$a$ stays, so $\zeta \propto \frac{1}{\sqrt K}$: $\left(\frac{0.358}{0.690}\right)^2$.`]),
    part([r`Dengan $K$ baru itu, kapan faktor $e^{-\zeta\omega_nt}$ turun ke 2%?`, r`With that new $K$, when does the factor $e^{-\zeta\omega_nt}$ fall to 2%?`], 's', (2 * log(50)) / A30, [r`$\zeta\omega_n = \frac a2$, nggak bergantung pada $K$! Menurunkan $K$ membuang lonjakan tapi nggak mempercepat penenangannya.`, r`$\zeta\omega_n = \frac a2$, independent of $K$! Lowering $K$ removes the overshoot but does not settle any faster.`])),
  exam('ko-x-antena', 'ko-galat', 45, ['Antena yang mengejar satelit', 'An antenna chasing a satellite'],
    [r`$P = \frac{1}{s(0.5s+1)}$ (derajat per satuan kendali), umpan balik satu, gangguan $d$ masuk di masukan $P$.`, r`$P = \frac{1}{s(0.5s+1)}$ (degrees per control unit), unity feedback, disturbance $d$ enters at the input of $P$.`], {},
    [r`Teorema nilai akhir, setelah kestabilannya dicek.`, r`The final value theorem, once stability is checked.`],
    part([r`$C = 8$, satelit bergerak 2°/s. Galat akhirnya, dalam derajat?`, r`$C = 8$, the satellite moves at 2°/s. The final error, in degrees?`], '', 0.25, [r`$K_v = 8$.`, r`$K_v = 8$.`]),
    part([r`Dorongan angin tetap $d = 0.4$. Galatnya, dalam derajat (besarnya)?`, r`A constant wind push $d = 0.4$. The error, in degrees (magnitude)?`], '', 0.05, [r`Diam berarti $8e = 0.4$. Integrator di $P$ nggak menolong: gangguannya masuk sebelum integrator itu.`, r`At rest $8e = 0.4$. The integrator in $P$ does not help: the disturbance enters before it.`]),
    part([r`$C = 8 + \frac{K_i}{s}$. Stabil untuk $K_i$ di bawah berapa?`, r`$C = 8 + \frac{K_i}{s}$. Below which $K_i$ is it stable?`], '', 16, [r`$0.5s^3 + s^2 + 8s + K_i$: $8 > 0.5K_i$.`, r`$0.5s^3 + s^2 + 8s + K_i$: $8 > 0.5K_i$.`]),
    part([r`Dengan $K_i = 4$ dan satelit yang dipercepat 0.5°/s² ($r = 0.25t^2$), galat akhirnya dalam derajat?`, r`With $K_i = 4$ and a satellite accelerating at 0.5°/s² ($r = 0.25t^2$), the final error in degrees?`], '', 0.125, [r`$K_a = \lim s^2L = 4$, $e = \frac{0.5}{4}$.`, r`$K_a = \lim s^2L = 4$, $e = \frac{0.5}{4}$.`]),
    part([r`Dengan $K_i = 4$, angin $d = 0.4$ mulai bertiup. Berapa besar $\int_0^\infty e\,dt$, dalam derajat detik?`, r`With $K_i = 4$, the wind $d = 0.4$ starts. What is the size of $\int_0^\infty e\,dt$, in degree seconds?`], '', 0.1, [r`Akhirnya $e = 0$ dan $u = -d$, jadi $K_i\int e = -0.4$. Nggak perlu menyelesaikan persamaan diferensial apa pun.`, r`In the end $e = 0$ and $u = -d$, so $K_i\int e = -0.4$. No differential equation needs solving.`])),
  exam('ko-x-pid', 'ko-pid', 55, ['PID untuk motor cepat', 'A PID for a fast motor'],
    [r`$P = \frac{500}{s(s+5)}$ dan PID ideal $K_p + \frac{K_i}{s} + K_ds$. Kutub yang diminta: $-50$ dan $-30 \pm 30j$.`, r`$P = \frac{500}{s(s+5)}$ and an ideal PID $K_p + \frac{K_i}{s} + K_ds$. The desired poles: $-50$ and $-30 \pm 30j$.`], {},
    [r`$(s+50)(s^2+60s+1800)$, lalu cocokkan koefisien.`, r`$(s+50)(s^2+60s+1800)$, then match coefficients.`],
    part([r`$K_d$?`, r`$K_d$?`], '', 0.21, [r`$5 + 500K_d = 110$.`, r`$5 + 500K_d = 110$.`]),
    part([r`$K_p$?`, r`$K_p$?`], '', 9.6, [r`$500K_p = 1800 + 3000$.`, r`$500K_p = 1800 + 3000$.`]),
    part([r`$K_i$?`, r`$K_i$?`], '', 180, [r`$500K_i = 90\,000$.`, r`$500K_i = 90\,000$.`]),
    part([r`$K_p$ dan $K_d$ tetap. Mulai $K_i$ berapa loopnya nggak stabil?`, r`$K_p$ and $K_d$ stay. From which $K_i$ is the loop unstable?`], '', 1056, [r`$110\cdot4800 = 500K_i$.`, r`$110\cdot4800 = 500K_i$.`]),
    part([r`Deraunya 0.001 di 1000 rad/s. Amplitudo keluaran suku D-nya?`, r`The noise is 0.001 at 1000 rad/s. The output amplitude of the D term?`], '', 0.21, [r`$K_d\omega\cdot0.001$. Suku P-nya hanya 0.0096. Karena itu turunan selalu diberi filter.`, r`$K_d\omega\cdot0.001$. The P term gives only 0.0096. That is why the derivative always gets a filter.`]),
    part([r`Aktuatornya jenuh selama 40 ms sementara galatnya bertahan di 0.5. Berapa yang menumpuk di suku I?`, r`The actuator is saturated for 40 ms while the error stays at 0.5. How much piles up in the I term?`], '', 3.6, [r`$180\cdot0.5\cdot0.04$. Untuk membuangnya galat harus negatif, dan itulah lonjakannya.`, r`$180\cdot0.5\cdot0.04$. Draining it takes a negative error, and that is the overshoot.`])),
];

export const CONTROL_LOOP_EXAMS = [
  exam('ko-x-routh', 'ko-routh', 45, ['Batas penguatan tiga kutub', 'The gain limit of three poles'],
    [r`$P = \frac{1}{(s+1)(s+2)(s+4)}$ dengan umpan balik satu.`, r`$P = \frac{1}{(s+1)(s+2)(s+4)}$ with unity feedback.`], {},
    [r`$s^3 + 7s^2 + 14s + 8 + K$. Untuk pertanyaan ketiga, geser sumbunya: $s = z - 0.5$.`, r`$s^3 + 7s^2 + 14s + 8 + K$. For the third question shift the axis: $s = z - 0.5$.`],
    part([r`Loopnya stabil untuk $K$ sampai berapa?`, r`Up to which $K$ is the loop stable?`], '', 90, [r`$7\cdot14 = 8 + K$.`, r`$7\cdot14 = 8 + K$.`]),
    part([r`Frekuensi ayunannya di batas itu?`, r`The frequency of its oscillation at that limit?`], 'rad/s', sqrt(14), [r`Baris $s^2$: $7s^2 + 98 = 0$.`, r`The $s^2$ row: $7s^2 + 98 = 0$.`]),
    part([r`Semua kutub harus di kiri $-0.5$. $K$ terbesar?`, r`All poles must lie left of $-0.5$. The largest $K$?`], '', 40, [r`$z^3 + 5.5z^2 + 7.75z + 2.625 + K$: $K < 42.625 - 2.625$.`, r`$z^3 + 5.5z^2 + 7.75z + 2.625 + K$: $K < 42.625 - 2.625$.`]),
    part([r`$C = 10 + \frac{K_i}{s}$. Batas $K_i$?`, r`$C = 10 + \frac{K_i}{s}$. The limit on $K_i$?`], '', (80 / 7) * 18 / 7, [r`$s^4 + 7s^3 + 14s^2 + 18s + K_i$: baris $s^2$ $\frac{98-18}{7} = 11.43$, lalu $11.43\cdot18 > 7K_i$.`, r`$s^4 + 7s^3 + 14s^2 + 18s + K_i$: the $s^2$ row is $\frac{98-18}{7} = 11.43$, then $11.43\cdot18 > 7K_i$.`]),
    part([r`Dengan $C = 200$, berapa kutub di setengah bidang kanan?`, r`With $C = 200$, how many poles in the right half-plane?`], '', 2, [r`Kolom pertama: $1, 7, -15.7, 208$: dua pergantian tanda.`, r`First column: $1, 7, -15.7, 208$: two sign changes.`], 0)),
  exam('ko-x-lintasan', 'ko-root-locus', 45, ['Tiga cabang', 'Three branches'],
    [r`$L = \frac{K}{s(s+4)(s+6)}$, $K$ naik dari 0.`, r`$L = \frac{K}{s(s+4)(s+6)}$, $K$ rising from 0.`], {},
    [r`Jumlah ketiga kutub tertutup selalu $-10$.`, r`The three closed-loop poles always add up to $-10$.`],
    part([r`Titik potong asimtotnya?`, r`Where do the asymptotes meet?`], '', -10 / 3, [r`$\frac{0-4-6}{3}$.`, r`$\frac{0-4-6}{3}$.`]),
    part([r`Di mana kedua cabang meninggalkan sumbu real?`, r`Where do two branches leave the real axis?`], '', BREAK, [r`$3s^2 + 20s + 24 = 0$, akar di antara 0 dan $-4$. Akar lain ($-5.10$) bukan bagian lintasan untuk $K > 0$.`, r`$3s^2 + 20s + 24 = 0$, the root between 0 and $-4$. The other root ($-5.10$) is not on the locus for $K > 0$.`]),
    part([r`$K$ di titik itu?`, r`$K$ at that point?`], '', -BREAK * (BREAK + 4) * (BREAK + 6), [r`$K = -s(s+4)(s+6)$.`, r`$K = -s(s+4)(s+6)$.`]),
    part([r`$K$ untuk pasangan kompleks dengan $\zeta = 0.5$?`, r`$K$ for a complex pair with $\zeta = 0.5$?`], '', 43.776, [r`$(s+c)(s^2+\omega s+\omega^2)$: $c + \omega = 10$ dan $\omega(c+\omega) = 24$. Jadi $\omega = 2.4$, $c = 7.6$, $K = c\omega^2$.`, r`$(s+c)(s^2+\omega s+\omega^2)$: $c + \omega = 10$ and $\omega(c+\omega) = 24$. So $\omega = 2.4$, $c = 7.6$, $K = c\omega^2$.`]),
    part([r`Kutub ketiganya di sana?`, r`The third pole there?`], '', -7.6, [r`Lebih dari enam kali lebih jauh dari $-1.2$, jadi pasangan kompleksnya menentukan bentuk respons.`, r`Over six times further out than $-1.2$, so the complex pair sets the shape of the response.`]),
    part([r`$K$ terbesar yang stabil?`, r`The largest stable $K$?`], '', 240, [r`$10\cdot24$.`, r`$10\cdot24$.`])),
  exam('ko-x-nyquist', 'ko-nyquist', 50, ['Penguatan yang terlalu kecil juga berbahaya', 'Too little gain is dangerous too'],
    [r`$L = \frac{10K}{(s-2)(s+10)}$: sistemnya sendiri nggak stabil.`, r`$L = \frac{10K}{(s-2)(s+10)}$: the plant itself is unstable.`], {},
    [r`$L(0) = -\frac K2$. Titik $-1$ harus dilingkari sebanyak kutub kanannya, berlawanan jarum jam.`, r`$L(0) = -\frac K2$. The point $-1$ must be circled as often as there are right-half-plane poles, counter-clockwise.`],
    part([r`Stabil untuk $K$ di atas berapa?`, r`Above which $K$ is it stable?`], '', 2, [r`$s^2 + 8s + 10K - 20$.`, r`$s^2 + 8s + 10K - 20$.`]),
    part([r`Untuk $K = 10$, berapa kali $L$ mengelilingi $-1$ berlawanan jarum jam?`, r`For $K = 10$, how often does $L$ go around $-1$ counter-clockwise?`], '', 1, [r`Satu kutub kanan, loop tertutup stabil.`, r`One right-half-plane pole, stable closed loop.`], 0),
    part([r`Aktuatornya ternyata punya $\frac{50}{s+50}$. $K$ terbesar sekarang?`, r`The actuator turns out to have $\frac{50}{s+50}$. The largest $K$ now?`], '', 23040 / 500, [r`$s^3 + 58s^2 + 380s + 500K - 1000$: $58\cdot380 = 500K - 1000$.`, r`$s^3 + 58s^2 + 380s + 500K - 1000$: $58\cdot380 = 500K - 1000$.`]),
    part([r`Frekuensi ayunannya di batas itu?`, r`The oscillation frequency at that limit?`], 'rad/s', sqrt(380), [r`$\sqrt{380}$.`, r`$\sqrt{380}$.`]),
    part([r`Margin penguatan **ke atas** untuk $K = 10$ dengan aktuator itu?`, r`The **upward** gain margin at $K = 10$ with that actuator?`], 'dB', 20 * log10(4.608), [r`Faktor 4.61. Ke bawah marginnya faktor 5.`, r`A factor of 4.61. Downwards the margin is a factor of 5.`]),
    part([r`$T(0)$ untuk $K = 10$?`, r`$T(0)$ at $K = 10$?`], '', 1.25, [r`$\frac{-5}{1-5}$. Lebih dari satu: untuk sistem yang nggak stabil galatnya berlawanan tanda.`, r`$\frac{-5}{1-5}$. More than one: for an unstable plant the error has the opposite sign.`])),
  exam('ko-x-margin', 'ko-margin', 45, ['Dua margin dan satu tunda', 'Two margins and one delay'],
    [r`$L = \frac{4}{s(s+1)(0.1s+1)}$.`, r`$L = \frac{4}{s(s+1)(0.1s+1)}$.`], {},
    [r`Frekuensi silangnya perlu dicari dengan coba-coba atau kalkulator: $\omega\sqrt{1+\omega^2}\sqrt{1+0.01\omega^2} = 4$.`, r`The crossover needs trial and error or a calculator: $\omega\sqrt{1+\omega^2}\sqrt{1+0.01\omega^2} = 4$.`],
    part([r`Frekuensi saat fasenya $-180°$?`, r`The frequency where the phase is $-180°$?`], 'rad/s', sqrt(10), [r`$\arctan\omega + \arctan0.1\omega = 90°$ berarti $0.1\omega^2 = 1$.`, r`$\arctan\omega + \arctan0.1\omega = 90°$ means $0.1\omega^2 = 1$.`]),
    part([r`Margin penguatannya?`, r`The gain margin?`], 'dB', 20 * log10(2.75), [r`$|L| = \frac{4}{\sqrt{10}\sqrt{11}\sqrt{1.1}} = \frac{4}{11}$.`, r`$|L| = \frac{4}{\sqrt{10}\sqrt{11}\sqrt{1.1}} = \frac{4}{11}$.`]),
    part([r`Frekuensi silang $\omega_c$?`, r`The crossover $\omega_c$?`], 'rad/s', WC, [r`Mulai dari $\omega \approx 2$ (karena $\omega^2 \approx 4$) dan perbaiki.`, r`Start from $\omega \approx 2$ (since $\omega^2 \approx 4$) and refine.`]),
    part([r`Margin fasenya?`, r`The phase margin?`], '°', PM, [r`$90° - \arctan\omega_c - \arctan0.1\omega_c$. Terlalu kecil untuk alat apa pun.`, r`$90° - \arctan\omega_c - \arctan0.1\omega_c$. Too small for any real device.`]),
    part([r`Tunda tambahan yang membuatnya nggak stabil?`, r`The extra delay that makes it unstable?`], 's', PM / deg / WC, [r`$\frac{\phi_m}{\omega_c}$ dengan $\phi_m$ dalam radian.`, r`$\frac{\phi_m}{\omega_c}$ with $\phi_m$ in radians.`])),
  exam('ko-x-lead', 'ko-kompensasi', 50, ['Menjinakkan massa bebas', 'Taming a free mass'],
    [r`$P = \frac{1}{s^2}$. Rancang $C = K\frac{\alpha Ts+1}{Ts+1}$ dengan $\omega_c = 10$ rad/s dan margin fase 50°.`, r`$P = \frac{1}{s^2}$. Design $C = K\frac{\alpha Ts+1}{Ts+1}$ with $\omega_c = 10$ rad/s and a phase margin of 50°.`], {},
    [r`Seluruh margin harus datang dari $C$. Taruh puncak fasenya tepat di $\omega_c$.`, r`The whole margin must come from $C$. Put its phase peak right at $\omega_c$.`],
    part([r`$\alpha$?`, r`$\alpha$?`], '', ALPHA, [r`$\alpha = \frac{1+\sin50°}{1-\sin50°}$.`, r`$\alpha = \frac{1+\sin50°}{1-\sin50°}$.`]),
    part([r`$T$?`, r`$T$?`], 's', 1 / (10 * sqrt(ALPHA)), [r`$T = \frac{1}{\omega_c\sqrt\alpha}$.`, r`$T = \frac{1}{\omega_c\sqrt\alpha}$.`]),
    part([r`$K$?`, r`$K$?`], '', 100 / sqrt(ALPHA), [r`$|C(j\omega_c)| = K\sqrt\alpha = \omega_c^2$.`, r`$|C(j\omega_c)| = K\sqrt\alpha = \omega_c^2$.`]),
    part([r`Penguatan derau frekuensi tingginya, $|C(j\infty)|$?`, r`Its high-frequency noise gain, $|C(j\infty)|$?`], '', 100 * sqrt(ALPHA), [r`$K\alpha$. Usaha dan derau adalah harga dari fase.`, r`$K\alpha$. Effort and noise are the price of phase.`]),
    part([r`Tunda yang masih bisa ditahan?`, r`The delay it can still take?`], 's', 50 / deg / 10, [r`$\frac{0.873}{10}$.`, r`$\frac{0.873}{10}$.`]),
    part([r`Gaya tetap 1 (per satuan massa) mendorong massanya. Simpangan akhirnya?`, r`A constant force of 1 (per unit mass) pushes the mass. The final displacement?`], '', sqrt(ALPHA) / 100, [r`$\frac{1}{C(0)} = \frac1K$.`, r`$\frac{1}{C(0)} = \frac1K$.`])),
];

export const CONTROL_STATE_EXAMS = [
  exam('ko-x-keadaan', 'ko-ruang-keadaan', 45, ['Dua kecepatan dalam satu matriks', 'Two speeds in one matrix'],
    [r`$A = \begin{pmatrix}0&1\\-5&-6\end{pmatrix}$, $B = \begin{pmatrix}0\\1\end{pmatrix}$, $C = (1\ \ 0)$.`, r`$A = \begin{pmatrix}0&1\\-5&-6\end{pmatrix}$, $B = \begin{pmatrix}0\\1\end{pmatrix}$, $C = (1\ \ 0)$.`], {},
    [r`Nilai eigennya $-1$ dan $-5$.`, r`The eigenvalues are $-1$ and $-5$.`],
    part([r`$x(0) = (1, 0)$, $u = 0$. Berapa $x_1(0.5)$?`, r`$x(0) = (1, 0)$, $u = 0$. What is $x_1(0.5)$?`], '', (5 * exp(-0.5) - exp(-2.5)) / 4, [r`$x_1 = \frac{5e^{-t} - e^{-5t}}{4}$.`, r`$x_1 = \frac{5e^{-t} - e^{-5t}}{4}$.`]),
    part([r`Kapan $x_2$ paling negatif?`, r`When is $x_2$ most negative?`], 's', log(5) / 4, [r`$x_2 = -\frac54(e^{-t} - e^{-5t})$, turunannya nol saat $e^{4t} = 5$.`, r`$x_2 = -\frac54(e^{-t} - e^{-5t})$, with zero derivative when $e^{4t} = 5$.`]),
    part([r`Berapa nilainya saat itu?`, r`What is its value then?`], '', -1.25 * (5 ** -0.25 - 5 ** -1.25), [r`$-\frac54\left(5^{-1/4} - 5^{-5/4}\right) = -5^{-1/4}$.`, r`$-\frac54\left(5^{-1/4} - 5^{-5/4}\right) = -5^{-1/4}$.`]),
    part([r`Penguatan DC dari $u$ ke $y$?`, r`The DC gain from $u$ to $y$?`], '', 0.2, [r`$-CA^{-1}B = \frac15$.`, r`$-CA^{-1}B = \frac15$.`]),
    part([r`$\left(e^{AT}\right)_{12}$ untuk $T = 0.1$?`, r`$\left(e^{AT}\right)_{12}$ for $T = 0.1$?`], '', (exp(-0.1) - exp(-0.5)) / 4, [r`$\frac{e^{-T} - e^{-5T}}{4}$.`, r`$\frac{e^{-T} - e^{-5T}}{4}$.`]),
    part([r`Dengan $u = -kx_1$, berapa $k$ supaya kedua nilai eigennya sama?`, r`With $u = -kx_1$, which $k$ makes both eigenvalues equal?`], '', 4, [r`$s^2 + 6s + 5 + k$ punya akar kembar kalau $5 + k = 9$.`, r`$s^2 + 6s + 5 + k$ has a double root if $5 + k = 9$.`])),
  exam('ko-x-wahana', 'ko-umpan-keadaan', 50, ['Dari jatuh ke diam', 'From falling to rest'],
    [r`Wahana yang nggak stabil memenuhi $\ddot x = 9x + u$. Di pertanyaan ke-4 sampai ke-6 benda lain, $\ddot x = u$, harus pindah 1 m dalam 2 s, dari diam ke diam.`, r`An unstable vehicle obeys $\ddot x = 9x + u$. In questions 4 to 6 another body, $\ddot x = u$, must move 1 m in 2 s, from rest to rest.`], {},
    [r`Yang paling hemat ($\int u^2$ terkecil) punya $u$ yang linear terhadap waktu.`, r`The most economical one (smallest $\int u^2$) has $u$ linear in time.`],
    part([r`Untuk kutub $-3 \pm 3j$, berapa $k_1$ di $u = -k_1x - k_2\dot x$?`, r`For poles $-3 \pm 3j$, what is $k_1$ in $u = -k_1x - k_2\dot x$?`], '', 27, [r`$k_1 - 9 = 18$.`, r`$k_1 - 9 = 18$.`]),
    part([r`Dan $k_2$?`, r`And $k_2$?`], '', 6, [r`$s^2 + 6s + 18$.`, r`$s^2 + 6s + 18$.`]),
    part([r`Aktuatornya hanya sanggup $|u| \le 2$. Dari keadaan diam, $x(0)$ terbesar yang **masih mungkin** diselamatkan, oleh pengendali apa pun?`, r`The actuator can only do $|u| \le 2$. From rest, the largest $x(0)$ that **can still** be saved, by any controller?`], '', 2 / 9, [r`Kalau $9x > 2$ percepatannya selalu menjauh, apa pun $u$-nya. Batasnya $\frac29$, dan umpan balik di atas malah sudah jenuh di $x = \frac{2}{27}$.`, r`If $9x > 2$ the acceleration always points away, whatever $u$ is. The limit is $\frac29$, and the feedback above already saturates at $x = \frac{2}{27}$.`]),
    part([r`$\int_0^2u^2dt$ terkecil?`, r`The smallest $\int_0^2u^2dt$?`], '', 1.5, [r`$\frac{12d^2}{T^3}$.`, r`$\frac{12d^2}{T^3}$.`]),
    part([r`$|u|$ terbesar di gerakan hemat itu?`, r`The largest $|u|$ in that economical move?`], '', 1.5, [r`$u = \frac{6d}{T^2}\left(1 - \frac{2t}{T}\right)$.`, r`$u = \frac{6d}{T^2}\left(1 - \frac{2t}{T}\right)$.`]),
    part([r`Kalau yang dibatasi justru $|u|$, batas terkecil yang masih cukup?`, r`If $|u|$ is what is limited, the smallest limit that still suffices?`], '', 1, [r`Penuh ke depan separuh waktu, lalu penuh ke belakang: $d = \frac{uT^2}{4}$.`, r`Full forward for half the time, then full backward: $d = \frac{uT^2}{4}$.`])),
  exam('ko-x-lqr', 'ko-lqr', 40, ['Harga dari kestabilan', 'The price of stability'],
    [r`$\dot x = 2x + u$, biaya $J = \int_0^\infty(qx^2 + u^2)\,dt$, $x(0) = 1$. Kecuali disebut lain, $q = 12$.`, r`$\dot x = 2x + u$, cost $J = \int_0^\infty(qx^2 + u^2)\,dt$, $x(0) = 1$. Unless stated otherwise, $q = 12$.`], {},
    [r`Riccati skalar: $4P - P^2 + q = 0$, ambil akar positifnya.`, r`The scalar Riccati equation: $4P - P^2 + q = 0$, take the positive root.`],
    part([r`Penguatan optimalnya?`, r`The optimal gain?`], '', 6, [r`$P = 2 + \sqrt{4+12}$ dan $K = P$.`, r`$P = 2 + \sqrt{4+12}$ and $K = P$.`]),
    part([r`Kutub loop tertutupnya?`, r`The closed-loop pole?`], '', -4, [r`$2 - 6$.`, r`$2 - 6$.`]),
    part([r`Biaya kalau kamu memakai $K = 5$?`, r`The cost if you use $K = 5$?`], '', 37 / 6, [r`$x = e^{-3t}$: $\frac{12+25}{6} = 6.17$, sedikit di atas 6. Di dekat optimum biayanya datar.`, r`$x = e^{-3t}$: $\frac{12+25}{6} = 6.17$, slightly above 6. Near the optimum the cost is flat.`]),
    part([r`Aktuator melemah: $K$ efektif $= 6\gamma$. Mulai $\gamma$ berapa ke bawah loopnya nggak stabil?`, r`The actuator weakens: the effective gain is $6\gamma$. Below which $\gamma$ is the loop unstable?`], '', 1 / 3, [r`$6\gamma > 2$. Teorinya menjamin paling tidak sampai $\frac12$.`, r`$6\gamma > 2$. Theory guarantees at least down to $\frac12$.`]),
    part([r`$K$ untuk $q \to 0$?`, r`$K$ as $q \to 0$?`], '', 4, [r`$2 + 2$. Kutubnya $-2$: cermin dari $+2$. Itu cara termurah untuk menstabilkan, bukan $K$ yang sedikit di atas 2.`, r`$2 + 2$. The pole is $-2$: the mirror image of $+2$. That is the cheapest way to stabilise, not a $K$ just above 2.`]),
    part([r`$q$ yang memberi kutub $-10$?`, r`The $q$ that gives a pole at $-10$?`], '', 96, [r`$\sqrt{4+q} = 10$.`, r`$\sqrt{4+q} = 10$.`])),
  exam('ko-x-pengamat', 'ko-pengamat', 45, ['Kecepatan tanpa sensor kecepatan', 'Velocity without a velocity sensor'],
    [r`$\dot p = v$, $\dot v = -5v + u$, hanya $p$ yang diukur. Pengamatnya memakai $L = (l_1, l_2)$ dengan kedua kutub di $-20$.`, r`$\dot p = v$, $\dot v = -5v + u$, only $p$ is measured. The observer uses $L = (l_1, l_2)$ with both poles at $-20$.`], {},
    [r`Galatnya: $\dot e_p = -l_1e_p + e_v$, $\dot e_v = -l_2e_p - 5e_v$.`, r`The error: $\dot e_p = -l_1e_p + e_v$, $\dot e_v = -l_2e_p - 5e_v$.`],
    part([r`$l_1$?`, r`$l_1$?`], '', 35, [r`$l_1 + 5 = 40$.`, r`$l_1 + 5 = 40$.`]),
    part([r`$l_2$?`, r`$l_2$?`], '', 225, [r`$5l_1 + l_2 = 400$.`, r`$5l_1 + l_2 = 400$.`]),
    part([r`Galat awalnya $e_p = 0$, $e_v = 1$ m/s. $e_p$ terbesar, dalam meter?`, r`The initial error is $e_p = 0$, $e_v = 1$ m/s. The largest $e_p$, in metres?`], '', 0.05 / E, [r`$e_p = te^{-20t}$, puncaknya di 0.05 s.`, r`$e_p = te^{-20t}$, peaking at 0.05 s.`]),
    part([r`Ada percepatan tetap 10 m/s² yang nggak ada di model. $e_p$ akhirnya, dalam meter?`, r`There is a constant acceleration of 10 m/s² the model does not know. The final $e_p$, in metres?`], '', 0.025, [r`$e_v = 35e_p$ dan $225e_p + 175e_p = 10$.`, r`$e_v = 35e_p$ and $225e_p + 175e_p = 10$.`]),
    part([r`Galat kecepatannya saat itu?`, r`The velocity error then?`], 'm/s', 0.875, [r`$35\cdot0.025$. Pengamat mewarisi semua kesalahan modelnya. Obatnya: tambahkan gangguan tetap sebagai keadaan ketiga.`, r`$35\cdot0.025$. An observer inherits every error of its model. The cure: add the constant disturbance as a third state.`])),
];

export const CONTROL_REAL_EXAMS = [
  exam('ko-x-relay', 'ko-deskripsi', 50, ['Relay yang bernyanyi', 'The relay that sings'],
    [r`Relay $\pm5$ mengendalikan $G = \frac{2}{s(s+1)(s+4)}$.`, r`A relay $\pm5$ controls $G = \frac{2}{s(s+1)(s+4)}$.`], {},
    [r`Fase $-180°$ di mana $\omega^2 = 4$.`, r`The phase is $-180°$ where $\omega^2 = 4$.`],
    part([r`Periode ayunan yang diramalkan?`, r`The predicted period?`], 's', PI, [r`$s^3 + 5s^2 + 4s$ real kalau $\omega^2 = 4$.`, r`$s^3 + 5s^2 + 4s$ is real if $\omega^2 = 4$.`]),
    part([r`Amplitudo keluarannya?`, r`The output amplitude?`], '', 2 / PI, [r`$|G(2j)| = \frac{2}{5\cdot4} = 0.1$, $A = \frac{4\cdot5}{\pi}\cdot0.1$.`, r`$|G(2j)| = \frac{2}{5\cdot4} = 0.1$, $A = \frac{4\cdot5}{\pi}\cdot0.1$.`]),
    part([r`$K_u$ yang dilaporkan penala otomatis dari ayunan itu?`, r`The $K_u$ an autotuner reports from this swing?`], '', 10, [r`$\frac{4\cdot5}{\pi A}$.`, r`$\frac{4\cdot5}{\pi A}$.`]),
    part([r`Harmonik ketiga di keluaran, dalam persen dari harmonik pertama?`, r`The third harmonic at the output, in percent of the first?`], '%', (100 / 3) * (2 / (6 * sqrt(37) * sqrt(52))) / 0.1, [r`$\frac13\cdot\frac{|G(6j)|}{|G(2j)|}$. Kecil, jadi ramalannya bisa dipercaya.`, r`$\frac13\cdot\frac{|G(6j)|}{|G(2j)|}$. Small, so the prediction can be trusted.`]),
    part([r`Relay diganti penguat 25 yang keluarannya jenuh di $\pm5$. Penguatan saturasi $N$ di siklus batasnya?`, r`The relay is replaced by a gain of 25 whose output saturates at $\pm5$. The saturation's gain $N$ on the limit cycle?`], '', 0.4, [r`$25N = 10$.`, r`$25N = 10$.`]),
    part([r`Amplitudo sinyal **sebelum** saturasi?`, r`The amplitude of the signal **before** the saturation?`], '', SAT, [r`Selesaikan $\frac2\pi\left(\arcsin x + x\sqrt{1-x^2}\right) = 0.4$ secara numerik: $x = 0.320$, lalu $A = \frac5x$.`, r`Solve $\frac2\pi\left(\arcsin x + x\sqrt{1-x^2}\right) = 0.4$ numerically: $x = 0.320$, then $A = \frac5x$.`])),
  exam('ko-x-digital', 'ko-tunda', 50, ['Memilih laju komputer', 'Choosing the computer rate'],
    [r`$P = \frac{1}{s(s+10)}$, $u = K(r-y)$ dihitung komputer dengan penahan orde nol. Kecuali disebut lain, $T = 50$ ms.`, r`$P = \frac{1}{s(s+10)}$, $u = K(r-y)$ computed by a computer with a zero-order hold. Unless stated otherwise, $T = 50$ ms.`], {},
    [r`Pakai $E = e^{-10T}$ dan model diskrit dari materi. Tundanya $\frac T2$ dari penahan dan $T$ dari waktu hitung.`, r`Use $E = e^{-10T}$ and the discrete model of the lesson. The delay is $\frac T2$ from the hold and $T$ from computing.`],
    part([r`Fase yang hilang di $\omega_c = 5$ rad/s kalau menghitung butuh satu langkah penuh?`, r`The phase lost at $\omega_c = 5$ rad/s if computing takes a full step?`], '°', 0.375 * deg, [r`$1.5\cdot0.05\cdot5 = 0.375$ rad.`, r`$1.5\cdot0.05\cdot5 = 0.375$ rad.`]),
    part([r`Laju sampling supaya yang hilang hanya 10°?`, r`The sampling rate for a loss of only 10°?`], 'Hz', (7.5 * deg) / 10, [r`$T = \frac{0.1745}{7.5}$.`, r`$T = \frac{0.1745}{7.5}$.`]),
    part([r`Kutub kedua model diskritnya (yang bukan 1)?`, r`The second pole of the discrete model (the one that is not 1)?`], '', E5, [r`$e^{-0.5}$.`, r`$e^{-0.5}$.`]),
    part([r`Tanpa waktu hitung, $K$ terbesar yang stabil menurut model diskrit yang tepat?`, r`Without computing time, the largest stable $K$ by the exact discrete model?`], '', (100 * (1 - E5)) / (1 - 1.5 * E5), [r`$c = E + \frac{K}{100}(1 - E - 0.5E) = 1$.`, r`$c = E + \frac{K}{100}(1 - E - 0.5E) = 1$.`]),
    part([r`Dan menurut hampiran tunda $\frac T2$ di waktu kontinu?`, r`And by the approximation of a delay $\frac T2$ in continuous time?`], '', WLATE * hypot(WLATE, 10), [r`$\arctan\frac{\omega}{10} + 0.025\omega = 90°$ di $\omega = 18.0$, lalu $K = \omega\sqrt{\omega^2+100}$. Meleset beberapa persen saja, padahal $\omega T$ sudah 0.9.`, r`$\arctan\frac{\omega}{10} + 0.025\omega = 90°$ at $\omega = 18.0$, then $K = \omega\sqrt{\omega^2+100}$. Only a few percent off, although $\omega T$ is already 0.9.`])),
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
