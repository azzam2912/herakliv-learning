// Modelling and control, part 1: models, pole positions, steady error, PID. Notation: ../notation.js.
// Second calculations for exams and practice are in tests/control.js.
import { lesson } from '../notation.js';

export const CONTROL_MODEL = [
lesson('ko-umpan-balik', 'ko-model', 'Kenapa umpan balik ¦ Why feedback', 'Mobil yang tahu massanya sendiri tetap kalah oleh tanjakan. Mobil yang mengukur kecepatannya nggak. ¦ A car that knows its own mass still loses to a hill. A car that measures its speed does not.', String.raw`
. Kamu ingin mobil melaju 25 m/s. Cara pertama: hitung gaya yang dibutuhkan, lalu setel gasnya. Itu **loop terbuka**, dan hasilnya sebaik modelmu. Cara kedua: ukur kecepatannya dan injak gas sebanding dengan kekurangannya. Itu **loop tertutup**. Kuliah ini tentang apa yang didapat dan dibayar oleh cara kedua. ¦ You want a car to run at 25 m/s. First way: work out the force needed and set the throttle. That is **open loop**, and it is as good as your model. Second way: measure the speed and press the throttle in proportion to the shortfall. That is **closed loop**. This course is about what the second way gains and what it costs.
@ loop-kontrol Loop dengan pengendali $C$, sistem $P$, gangguan $d$, dan derau sensor $n$. ¦ A loop with controller $C$, plant $P$, disturbance $d$ and sensor noise $n$.
. Materi [Umpan balik](#/signals/lessons/umpan-balik) sudah menurunkan rumus Black. Di sini kita masukkan **semua** sinyal sekaligus. Dengan $L = PC$, yang disebut **penguatan loop**: ¦ The lesson [Feedback](#/signals/lessons/umpan-balik) derived Black's formula. Here we feed in **every** signal at once. With $L = PC$, called the **loop gain**:
= y = \underbrace{\frac{L}{1+L}}_{T}\,r \;+\; \frac{P}{1+L}\,d \;-\; \frac{L}{1+L}\,n
# Dua fungsi yang menentukan segalanya ¦ The two functions that decide everything
{! $S = \frac{1}{1+L}$ (kepekaan) dan $T = \frac{L}{1+L}$ memenuhi $S + T = 1$, dan kesalahan relatif $T$ adalah $S$ kali kesalahan relatif $P$: $\frac{dT/T}{dP/P} = S$. ¦ $S = \frac{1}{1+L}$ (sensitivity) and $T = \frac{L}{1+L}$ satisfy $S + T = 1$, and the relative error of $T$ is $S$ times the relative error of $P$: $\frac{dT/T}{dP/P} = S$.
. **Asumsi:** $P$ dan $C$ LTI, loopnya stabil, dan perubahan $P$ kecil. ¦ **Assumption:** $P$ and $C$ are LTI, the loop is stable, and the change in $P$ is small.
. Jumlahnya langsung: $\frac{1+L}{1+L} = 1$. Untuk kepekaannya, turunkan $T = \frac{PC}{1+PC}$ terhadap $P$: ¦ The sum is immediate: $\frac{1+L}{1+L} = 1$. For the sensitivity, differentiate $T = \frac{PC}{1+PC}$ with respect to $P$:
= \frac{dT}{dP} = \frac{C}{(1+PC)^2} \quad\Rightarrow\quad \frac{dT}{dP}\cdot\frac{P}{T} = \frac{PC}{(1+PC)^2}\cdot\frac{1+PC}{PC} = \frac{1}{1+PC} = S \qquad\blacksquare
. Untuk perubahan **besar** dari $P$ ke $P'$ ada rumus yang tepat: $\frac{T'-T}{T'} = S\,\frac{P'-P}{P'}$, dengan $S$ dari sistem lama. ¦ For a **large** change from $P$ to $P'$ there is an exact formula: $\frac{T'-T}{T'} = S\,\frac{P'-P}{P'}$, with $S$ taken from the old system.
. **Batas berlakunya:** di frekuensi yang sama, $S$ dan $T$ nggak bisa sama-sama kecil. $S$ kecil menolak gangguan, $T$ kecil menolak derau sensor. Jalan keluarnya: kecilkan $S$ di frekuensi rendah, tempat perintah dan gangguan berada, dan $T$ di frekuensi tinggi, tempat derau berada. ¦ **Where it stops:** at one and the same frequency $S$ and $T$ cannot both be small. A small $S$ rejects disturbances, a small $T$ rejects sensor noise. The way out: make $S$ small at low frequencies, where commands and disturbances live, and $T$ small at high frequencies, where the noise lives.
}
| Yang kamu mau ¦ What you want | Yang harus kecil ¦ What must be small | Syarat pada $L$ ¦ Condition on $L$
| Ikut perintah ¦ Follow the command | $S$ | $|L| \gg 1$
| Tahan gangguan ¦ Resist disturbances | $PS$ | $|C| \gg 1$
| Tahan perubahan $P$ ¦ Resist changes in $P$ | $S$ | $|L| \gg 1$
| Abaikan derau sensor ¦ Ignore sensor noise | $T$ | $|L| \ll 1$
{= Mobil bermassa 1200 kg dengan hambatan $b = 60$ N·s/m: $P = \frac{1}{1200s+60}$. Ia masuk tanjakan 4%. Bandingkan loop terbuka dengan $C = K = 1200$ N per m/s, yang ditambahkan di atas gaya datar 1500 N. ¦ A car of mass 1200 kg with drag $b = 60$ N·s/m: $P = \frac{1}{1200s+60}$. It enters a 4% slope. Compare open loop with $C = K = 1200$ N per m/s, added on top of the flat-road force of 1500 N.
. Tanjakan menarik balik dengan $1200\cdot9.8\cdot0.04 = 470.4$ N. ¦ The slope pulls back with $1200\cdot9.8\cdot0.04 = 470.4$ N.
. **Terbuka:** kecepatannya turun $\frac{470.4}{60} = 7.84$ m/s, dengan konstanta waktu $\frac{1200}{60} = 20$ s. Dari 25 jadi 17 m/s. ¦ **Open:** the speed falls by $\frac{470.4}{60} = 7.84$ m/s, with time constant $\frac{1200}{60} = 20$ s. From 25 to 17 m/s.
. **Tertutup:** $\frac{P}{1+PK} = \frac{1}{1200s + 1260}$. Turunnya $\frac{470.4}{1260} = 0.373$ m/s dengan konstanta waktu 0.95 s. Gangguannya 21 kali lebih kecil, karena $1 + L(0) = 1 + \frac{1200}{60} = 21$. ¦ **Closed:** $\frac{P}{1+PK} = \frac{1}{1200s + 1260}$. The drop is $\frac{470.4}{1260} = 0.373$ m/s with time constant 0.95 s. The disturbance is 21 times smaller, because $1 + L(0) = 1 + \frac{1200}{60} = 21$.
. Harganya: kekurangan 5 m/s meminta $6000$ N, dan di 25 m/s itu 150 kW. Penguatan selalu dibatasi oleh aktuator. ¦ The price: a shortfall of 5 m/s asks for $6000$ N, which at 25 m/s is 150 kW. Gain is always limited by the actuator.
}
& ko-mobil Kecepatan mobil saat jalan mulai menanjak di detik ke-5. Geser $K$ dari 0 (loop terbuka). ¦ The car's speed when the road starts climbing at 5 s. Move $K$ up from 0 (open loop).
# Umpan balik meluruskan yang bengkok ¦ Feedback straightens what is bent
{! Misalkan aktuatornya nonlinear, $y = f(u)$ dengan $m \le f'(u) \le M$, $m > 0$, dan $u = K(r-y)$. Maka kemiringan $r \to y$ selalu di antara $\frac{Km}{1+Km}$ dan $\frac{KM}{1+KM}$. ¦ Let the actuator be nonlinear, $y = f(u)$ with $m \le f'(u) \le M$, $m > 0$, and $u = K(r-y)$. Then the slope of $r \to y$ always lies between $\frac{Km}{1+Km}$ and $\frac{KM}{1+KM}$.
. **Asumsi:** $f$ terdiferensialkan, dan perubahannya cukup lambat sehingga dinamikanya bisa diabaikan. ¦ **Assumption:** $f$ is differentiable, and changes are slow enough to ignore its dynamics.
. Turunkan $y = f(K(r-y))$ terhadap $r$: ¦ Differentiate $y = f(K(r-y))$ with respect to $r$:
= y' = f'(u)\,K\,(1 - y') \quad\Rightarrow\quad y' = \frac{Kf'(u)}{1+Kf'(u)}
. Fungsi $x \mapsto \frac{Kx}{1+Kx}$ naik terus, jadi batas $f'$ langsung jadi batas $y'$. $\blacksquare$ ¦ The function $x \mapsto \frac{Kx}{1+Kx}$ always increases, so bounds on $f'$ turn directly into bounds on $y'$. $\blacksquare$
. **Batas berlakunya:** begitu aktuatornya jenuh, $f' = 0$, batas bawahnya nol dan umpan balik nggak menolong lagi. Itu tema materi [PID](#/signals/lessons/ko-pid). ¦ **Where it stops:** once the actuator saturates, $f' = 0$, the lower bound is zero and feedback no longer helps. That is a theme of the lesson [PID](#/signals/lessons/ko-pid).
}
{= Katup dengan kemiringan yang berubah antara 0.2 dan 1 dipasang di loop dengan $K = 100$. Seberapa lurus hasilnya, dan apa yang terjadi kalau sensornya salah 2%? ¦ A valve whose slope varies between 0.2 and 1 is put in a loop with $K = 100$. How straight is the result, and what if the sensor is off by 2%?
. Kemiringannya antara $\frac{20}{21} = 0.952$ dan $\frac{100}{101} = 0.990$. Perbandingan 5 : 1 jadi 1.04 : 1. ¦ The slope lies between $\frac{20}{21} = 0.952$ and $\frac{100}{101} = 0.990$. A ratio of 5 : 1 becomes 1.04 : 1.
. Sensor yang membaca $1.02y$ membuat loop menyamakan $1.02y$ dengan $r$. Jadi $y$ salah hampir penuh 2%. Loop mempercayai sensornya: **ketelitian sistem nggak pernah melebihi ketelitian sensor**. ¦ A sensor that reads $1.02y$ makes the loop match $1.02y$ to $r$. So $y$ is off by almost the full 2%. The loop trusts its sensor: **the system is never more accurate than its sensor**.
}
# Tantangan ¦ Challenges
{ Kamu punya dua tahap penguat, masing-masing $100 \pm 10\%$, dan butuh penguatan total sekitar 100. Umpan balik per tahap, atau satu umpan balik di sekeliling keduanya? ¦ You have two amplifier stages, each $100 \pm 10\%$, and need a total gain near 100. Feedback around each stage, or one loop around both?
. **Per tahap:** tiap tahap dibuat 10, jadi $1 + L = 10$ dan kesalahannya $\frac{10\%}{10} = 1\%$. Dua tahap: 2%. ¦ **Per stage:** each stage is set to 10, so $1 + L = 10$ and its error is $\frac{10\%}{10} = 1\%$. Two stages: 2%.
. **Satu loop:** penguatan depan $10^4 \pm 20\%$, dibuat 100, jadi $1 + L = 100$ dan kesalahannya 0.2%. Sepuluh kali lebih baik dengan komponen yang sama. ¦ **One loop:** forward gain $10^4 \pm 20\%$, set to 100, so $1 + L = 100$ and the error is 0.2%. Ten times better with the same parts.
. Harganya kestabilan: dua tahap di dalam satu loop membawa dua kali geseran fase. Batas ini dihitung di [Bode dan margin](#/signals/lessons/ko-margin). ¦ The price is stability: two stages inside one loop bring twice the phase shift. That limit is worked out in [Bode and margins](#/signals/lessons/ko-margin).
}
{ Gangguan $d$ masuk di antara dua tahap: $y = P_2(P_1Ke + d)$. Buktikan bahwa untuk meredamnya hanya penguatan **sebelum** titik masuknya yang berguna. ¦ A disturbance $d$ enters between two stages: $y = P_2(P_1Ke + d)$. Prove that only the gain **before** its entry point helps against it.
. Dengan $r = 0$, $e = -y$: $y(1 + P_1P_2K) = P_2d$, jadi ¦ With $r = 0$, $e = -y$: $y(1 + P_1P_2K) = P_2d$, so
= \frac{y}{d} = \frac{P_2}{1+P_1P_2K} \approx \frac{1}{P_1K} \quad (|L| \gg 1)
. $P_2$ hilang. Menaikkan $P_2$ menaikkan loop, tapi juga menaikkan gangguannya, dan keduanya saling hapus. Karena itu tahap pertama penguat harus yang paling bersih, dan integrator pengendali ditaruh sebelum gangguan. $\blacksquare$ ¦ $P_2$ is gone. Raising $P_2$ raises the loop but also the disturbance, and the two cancel. That is why the first stage of an amplifier must be the cleanest, and why a controller's integrator goes before the disturbance. $\blacksquare$
}
{ Seseorang mengusulkan loop terbuka $C = \frac{1}{P}$ yang disetel sempurna: "galatnya nol, jadi umpan balik nggak perlu." Di mana argumennya gagal, dan kapan ia benar? ¦ Someone proposes a perfectly tuned open loop $C = \frac{1}{P}$: "the error is zero, so feedback is not needed." Where does the argument fail, and when is it right?
. Tiga kegagalan: (1) $\frac{dT/T}{dP/P} = 1$, jadi setiap persen kesalahan model jadi satu persen galat; (2) $d$ diteruskan utuh sebagai $Pd$; (3) kalau $P$ nggak stabil, pembatalan kutub nggak pernah tepat dan keadaan dalamnya meledak. ¦ Three failures: (1) $\frac{dT/T}{dP/P} = 1$, so each percent of model error becomes a percent of output error; (2) $d$ passes through whole, as $Pd$; (3) if $P$ is unstable, the cancellation is never exact and the internal state explodes.
. Ia benar kalau modelnya bagus, nggak ada gangguan, dan sensor mahal atau berderau: motor langkah di printer berjalan loop terbuka. Yang terbaik biasanya **gabungan**: umpan maju memberi sebagian besar $u$ dari model, umpan balik membereskan sisanya. Gaya datar 1500 N di contoh mobil adalah umpan maju. ¦ It is right when the model is good, there is no disturbance, and a sensor is costly or noisy: stepper motors in printers run open loop. The best is usually **both**: feedforward supplies most of $u$ from the model, feedback cleans up the rest. The flat-road force of 1500 N in the car example is feedforward.
}
? $L = 49$ di frekuensi rendah. Penguatan $P$ turun 10%. Berapa kira-kira perubahan $T$? ¦ $L = 49$ at low frequency. The gain of $P$ falls by 10%. By about how much does $T$ change?
+ 0.2%
- 10%
- 2%
- 0.02%
^ $S = \frac1{50}$, jadi $\frac{10\%}{50}$. ¦ $S = \frac1{50}$, so $\frac{10\%}{50}$.
? Di frekuensi dengan $|L| \gg 1$, derau sensor... ¦ At frequencies where $|L| \gg 1$, sensor noise...
+ Muncul utuh di keluaran ¦ Appears in full at the output
- Ditekan sebesar $1 + L$ ¦ Is suppressed by $1 + L$
- Dikuatkan sebesar $L$ ¦ Is amplified by $L$
- Hanya muncul di galat ¦ Appears only in the error
^ Koefisiennya $-T \approx -1$. Loop mengira derau itu gerakan sungguhan dan mengikutinya. ¦ Its coefficient is $-T \approx -1$. The loop takes the noise for real motion and follows it.
? Kenapa $S$ dan $T$ nggak bisa sama-sama 0.1 di satu frekuensi? ¦ Why can't $S$ and $T$ both be 0.1 at one frequency?
+ Karena $S + T = 1$ ¦ Because $S + T = 1$
- Karena loopnya jadi nggak stabil ¦ Because the loop becomes unstable
- Karena aktuatornya jenuh ¦ Because the actuator saturates
- Bisa, dengan $C$ yang rumit ¦ They can, with a complicated $C$
^ Itu identitas aljabar, berlaku untuk $C$ apa pun. ¦ It is an algebraic identity, true for any $C$.
? Loop dengan $K$ sangat besar memakai termometer yang selalu membaca 1 °C terlalu tinggi. Suhu sebenarnya... ¦ A loop with very large $K$ uses a thermometer that always reads 1 °C too high. The true temperature is...
+ Hampir 1 °C terlalu rendah ¦ Almost 1 °C too low
- Tepat ¦ Exactly right
- 1 °C terlalu tinggi ¦ 1 °C too high
- $\frac{1}{1+K}$ °C terlalu rendah ¦ $\frac{1}{1+K}$ °C too low
^ Loop membuat **bacaannya** benar. Kesalahan sensor nggak ditekan. ¦ The loop makes the **reading** right. Sensor errors are not suppressed.
? Umpan balik proporsional $K$ di $P = \frac{1}{s+1}$. Selain mengecilkan galat, $K$ besar membuat loop... ¦ Proportional feedback $K$ around $P = \frac{1}{s+1}$. Besides shrinking the error, a large $K$ makes the loop...
+ Lebih cepat ¦ Faster
- Lebih lambat ¦ Slower
- Berayun ¦ Oscillate
- Nggak berubah kecepatannya ¦ Unchanged in speed
^ Kutubnya pindah dari $-1$ ke $-(1+K)$. ¦ The pole moves from $-1$ to $-(1+K)$.
? Gangguan masuk tepat di keluaran $y$ (setelah $P$). Fungsi alih ke $y$ adalah... ¦ A disturbance enters right at the output $y$ (after $P$). Its transfer function to $y$ is...
+ $S$
- $T$
- $PS$
- $1$
^ $y = d - Ly$, jadi $y = \frac{d}{1+L}$. ¦ $y = d - Ly$, so $y = \frac{d}{1+L}$.
`),

lesson('ko-linearisasi', 'ko-model', 'Pemodelan dan linearisasi ¦ Modelling and linearisation', 'Hampir nggak ada benda yang linear. Kenapa teori linear tetap bekerja, dan sejauh mana. ¦ Almost nothing is linear. Why linear theory still works, and how far.', String.raw`
. Model dimulai dari hukum fisika: Newton untuk massa, Kirchhoff untuk rangkaian, kekekalan energi untuk panas. Pilih **keadaan** $x$: besaran yang menyimpan energi atau materi (posisi, kecepatan, arus induktor, suhu). Hasilnya selalu berbentuk ¦ A model starts from physical laws: Newton for masses, Kirchhoff for circuits, energy conservation for heat. Choose the **state** $x$: the quantities that store energy or matter (position, velocity, inductor current, temperature). The result always has the form
= \dot x = f(x, u)
# Motor DC ¦ The DC motor
. Arus $i$ memberi torsi $K_mi$, dan putaran $\omega$ memberi tegangan balik $K_m\omega$ (konstantanya sama, karena daya listrik yang hilang sama dengan daya mekanik yang muncul): ¦ A current $i$ gives a torque $K_mi$, and rotation $\omega$ gives a back voltage $K_m\omega$ (the constant is the same, because the electrical power lost equals the mechanical power gained):
= J\dot\omega = K_mi - b\omega \qquad L\,\dot i = V - Ri - K_m\omega
{= Motor kecil: $R = 2$ Ω, $L = 1$ mH, $K_m = 0.05$ N·m/A, $J = 10^{-4}$ kg·m², $b = 10^{-5}$ N·m·s. Cari fungsi alih dari $V$ ke $\omega$, dan sederhanakan. ¦ A small motor: $R = 2$ Ω, $L = 1$ mH, $K_m = 0.05$ N·m/A, $J = 10^{-4}$ kg·m², $b = 10^{-5}$ N·m·s. Find the transfer function from $V$ to $\omega$, and simplify it.
= \frac{\Omega}{V} = \frac{K_m}{(Ls+R)(Js+b) + K_m^2}
. Kutubnya $-12.7$ dan $-1987$ rad/s. Yang kedua, dari $L/R = 0.5$ ms, 157 kali lebih cepat, jadi buang $L$: ¦ The poles are $-12.7$ and $-1987$ rad/s. The second, from $L/R = 0.5$ ms, is 157 times faster, so drop $L$:
= \frac{\Omega}{V} \approx \frac{K_m}{RJs + Rb + K_m^2} = \frac{19.8}{0.0794s + 1}
. Perhatikan $K_m^2 = 0.0025$ jauh lebih besar dari $Rb = 0.00002$: yang mengerem motor ini tegangan baliknya, bukan gesekan. Motor DC punya umpan balik bawaan. ¦ Note that $K_m^2 = 0.0025$ is far larger than $Rb = 0.00002$: what brakes this motor is its back voltage, not friction. A DC motor has built-in feedback.
}
# Linearisasi ¦ Linearisation
. **Titik setimbang** $(x_0, u_0)$ memenuhi $f(x_0,u_0) = 0$. Tulis $x = x_0 + \delta x$ dan $u = u_0 + \delta u$. Deret Taylor memberi ¦ An **equilibrium** $(x_0, u_0)$ satisfies $f(x_0,u_0) = 0$. Write $x = x_0 + \delta x$ and $u = u_0 + \delta u$. Taylor gives
= \delta\dot x = A\,\delta x + B\,\delta u, \qquad A = \frac{\partial f}{\partial x}\Big|_{0}, \quad B = \frac{\partial f}{\partial u}\Big|_{0}
. $A$ adalah [matriks Jacobi](#/math/lessons/mv-lipat): baris ke-$i$ berisi turunan $f_i$ terhadap setiap keadaan. ¦ $A$ is the [Jacobian matrix](#/math/lessons/mv-lipat): row $i$ holds the derivatives of $f_i$ with respect to each state.
{! Kalau $|f''| \le M$ di selang yang dilewati, galat dari membuang suku tinggi paling besar $\frac{M}{2}\delta x^2$. ¦ If $|f''| \le M$ on the interval visited, dropping the higher terms makes an error of at most $\frac{M}{2}\delta x^2$.
. **Asumsi:** satu keadaan, $f$ punya turunan kedua yang kontinu, dan $f(x_0) = 0$. ¦ **Assumption:** one state, $f$ has a continuous second derivative, and $f(x_0) = 0$.
. Teorema Taylor dengan sisa: $f(x_0+\delta x) = f'(x_0)\delta x + \tfrac12f''(\xi)\delta x^2$ untuk satu $\xi$ di antara keduanya. Jadi $|f - f'(x_0)\delta x| \le \frac M2\delta x^2$. $\blacksquare$ ¦ Taylor's theorem with remainder: $f(x_0+\delta x) = f'(x_0)\delta x + \tfrac12f''(\xi)\delta x^2$ for some $\xi$ in between. So $|f - f'(x_0)\delta x| \le \frac M2\delta x^2$. $\blacksquare$
. **Batas berlakunya:** galatnya kuadrat, jadi simpangan setengahnya memberi galat seperempatnya. Itu janji tentang $f$, bukan tentang $x(t)$ untuk waktu yang lama. Di dekat titik yang nggak stabil, simpangan tumbuh dan modelnya berhenti berlaku. ¦ **Where it stops:** the error is quadratic, so half the deviation gives a quarter of the error. That is a promise about $f$, not about $x(t)$ over long times. Near an unstable point the deviation grows and the model stops applying.
}
{! (Lyapunov) Kalau $f'(x_0) = -a < 0$ dan $|f''| \le M$, setiap simpangan awal $|\delta x| < \frac aM$ meluruh ke nol, paling lambat seperti $e^{-at/2}$. ¦ (Lyapunov) If $f'(x_0) = -a < 0$ and $|f''| \le M$, every initial deviation $|\delta x| < \frac aM$ decays to zero, at least as fast as $e^{-at/2}$.
. **Asumsi:** satu keadaan, masukan tetap di $u_0$. ¦ **Assumption:** one state, input held at $u_0$.
. Lihat $V = \tfrac12\delta x^2$, sebuah "energi". Pakai bukti sebelumnya: ¦ Consider $V = \tfrac12\delta x^2$, an "energy". Use the previous proof:
= \dot V = \delta x\,f(x_0+\delta x) \le -a\,\delta x^2 + \tfrac M2|\delta x|^3 = -\delta x^2\left(a - \tfrac M2|\delta x|\right)
. Selama $|\delta x| \le \frac aM$, kurungnya paling kecil $\frac a2$, jadi $\dot V \le -aV$. $V$ turun, jadi $|\delta x|$ nggak pernah keluar dari selangnya, dan $V \le V(0)e^{-at}$ berarti $|\delta x| \le |\delta x(0)|e^{-at/2}$. $\blacksquare$ ¦ While $|\delta x| \le \frac aM$, the bracket is at least $\frac a2$, so $\dot V \le -aV$. $V$ falls, so $|\delta x|$ never leaves the interval, and $V \le V(0)e^{-at}$ means $|\delta x| \le |\delta x(0)|e^{-at/2}$. $\blacksquare$
. Untuk banyak keadaan pernyataannya sama: kalau semua nilai eigen $A$ punya bagian real negatif, titik itu stabil untuk simpangan yang cukup kecil. Kalau ada satu yang positif, ia nggak stabil. ¦ For several states the statement is the same: if all eigenvalues of $A$ have negative real part, the point is stable for small enough deviations. If one is positive, it is unstable.
. **Batas berlakunya:** kalau $f'(x_0) = 0$, linearisasi **nggak bilang apa-apa**. $\dot x = -x^3$ stabil, $\dot x = +x^3$ meledak, padahal keduanya punya $A = 0$. ¦ **Where it stops:** if $f'(x_0) = 0$, linearisation says **nothing**. $\dot x = -x^3$ is stable, $\dot x = +x^3$ explodes, yet both have $A = 0$.
}
{= Bola besi $m = 50$ g melayang di bawah elektromagnet. Gaya tariknya $k\frac{i^2}{x^2}$ dengan $x$ jarak ke bawah. Titik kerjanya $x_0 = 10$ mm, $i_0 = 1$ A. Seberapa nggak stabil? ¦ An iron ball of $m = 50$ g floats under an electromagnet. The pull is $k\frac{i^2}{x^2}$, with $x$ the distance downwards. The operating point is $x_0 = 10$ mm, $i_0 = 1$ A. How unstable is it?
. Setimbang: $k\frac{i_0^2}{x_0^2} = mg$, jadi $k = 0.05\cdot9.8\cdot10^{-4} = 4.9\times10^{-5}$ N·m²/A². ¦ Balance: $k\frac{i_0^2}{x_0^2} = mg$, so $k = 0.05\cdot9.8\cdot10^{-4} = 4.9\times10^{-5}$ N·m²/A².
. $\ddot x = g - \frac{k\,i^2}{m\,x^2}$. Turunkan di titik kerja, dan $k$ serta $m$ hilang: ¦ $\ddot x = g - \frac{k\,i^2}{m\,x^2}$. Differentiate at the operating point, and $k$ and $m$ vanish:
= \delta\ddot x = \frac{2g}{x_0}\,\delta x - \frac{2g}{i_0}\,\delta i = 1960\,\delta x - 19.6\,\delta i
. Kutubnya $\pm\sqrt{1960} = \pm44.3$ rad/s. Simpangan jadi dua kali lipat tiap $\frac{\ln2}{44.3} = 15.7$ ms. Pengendalinya harus jauh lebih cepat dari itu. Loop ini dirancang di [Umpan balik keadaan](#/signals/lessons/ko-umpan-keadaan). ¦ The poles are $\pm\sqrt{1960} = \pm44.3$ rad/s. A deviation doubles every $\frac{\ln2}{44.3} = 15.7$ ms. The controller must be much faster than that. The loop is designed in [State feedback](#/signals/lessons/ko-umpan-keadaan).
}
& ko-linear Bandul dilepas dari sudut tertentu: model penuh $\ddot\theta = -\omega_0^2\sin\theta$ dan versi linearnya. Naikkan sudutnya. ¦ A pendulum released from an angle: the full model $\ddot\theta = -\omega_0^2\sin\theta$ and the linear one. Raise the angle.
# Tantangan ¦ Challenges
{ Tangki dengan luas $A$ diisi $q$ dan bocor $c\sqrt h$. Buktikan bahwa konstanta waktunya dua kali volume dibagi aliran, berapa pun $c$. ¦ A tank of area $A$ is filled at rate $q$ and leaks $c\sqrt h$. Prove that its time constant is twice the volume divided by the flow, whatever $c$ is.
. $A\dot h = q - c\sqrt h$. Setimbang: $q_0 = c\sqrt{h_0}$. Linearisasi: $A\,\delta\dot h = \delta q - \frac{c}{2\sqrt{h_0}}\delta h$, jadi ¦ $A\dot h = q - c\sqrt h$. Balance: $q_0 = c\sqrt{h_0}$. Linearise: $A\,\delta\dot h = \delta q - \frac{c}{2\sqrt{h_0}}\delta h$, so
= \tau = \frac{2A\sqrt{h_0}}{c} = \frac{2Ah_0}{c\sqrt{h_0}} = \frac{2V_0}{q_0} \qquad\blacksquare
. Tangki yang terisi penuh dalam 1 jam butuh 2 jam untuk satu konstanta waktu. Angka 2 datang dari akar kuadratnya: untuk bocor yang linear angkanya 1. ¦ A tank that holds one hour of flow needs two hours for one time constant. The 2 comes from the square root: for a linear leak it would be 1.
}
{ Regulator switching menarik **daya tetap** $P$: arusnya $\frac Pv$, jadi tegangan turun malah menaikkan arus. Ia dipasok dari $V$ lewat $R$, dengan kapasitor $C$ di masukannya. Kapan titik kerjanya stabil? ¦ A switching regulator draws **constant power** $P$: its current is $\frac Pv$, so a lower voltage raises the current. It is fed from $V$ through $R$, with a capacitor $C$ at its input. When is its operating point stable?
. $C\dot v = \frac{V-v}{R} - \frac Pv$. Turunannya di titik kerja: $f' = \frac1C\left(-\frac1R + \frac{P}{v_0^2}\right)$. Beban ini berperilaku seperti hambatan **negatif** $-\frac{v_0^2}{P}$. ¦ $C\dot v = \frac{V-v}{R} - \frac Pv$. The derivative at the operating point: $f' = \frac1C\left(-\frac1R + \frac{P}{v_0^2}\right)$. The load behaves like a **negative** resistance $-\frac{v_0^2}{P}$.
. Stabil jika $v_0^2 > PR$. Setimbangnya $v_0(V - v_0) = PR$, jadi syaratnya $v_0 > V - v_0$, yaitu $v_0 > \frac V2$. ¦ Stable if $v_0^2 > PR$. Balance gives $v_0(V - v_0) = PR$, so the condition is $v_0 > V - v_0$, i.e. $v_0 > \frac V2$.
. Dari dua titik setimbang, yang atas stabil dan yang bawah nggak. Keduanya bertemu di $P = \frac{V^2}{4R}$. Di atas daya itu nggak ada titik setimbang sama sekali dan tegangannya **runtuh**. Jaringan listrik bisa padam dengan cara ini. ¦ Of the two equilibria the upper is stable and the lower is not. They meet at $P = \frac{V^2}{4R}$. Above that power there is no equilibrium at all and the voltage **collapses**. Power grids can black out this way.
}
{ Bandul dengan torsi: $\ddot\theta = -\omega_0^2\sin\theta - \gamma\dot\theta + u$. Cari kedua titik setimbang untuk $u = 0$, nilai eigennya, dan simpulkan. ¦ A pendulum with torque: $\ddot\theta = -\omega_0^2\sin\theta - \gamma\dot\theta + u$. Find both equilibria for $u = 0$ and their eigenvalues, and conclude.
. Keadaan $(\theta, \dot\theta)$. Setimbang di $\theta = 0$ dan $\theta = \pi$. Jacobinya ¦ State $(\theta, \dot\theta)$. Equilibria at $\theta = 0$ and $\theta = \pi$. The Jacobian is
= A = \begin{pmatrix}0 & 1\\ -\omega_0^2\cos\theta_0 & -\gamma\end{pmatrix}, \qquad \lambda^2 + \gamma\lambda + \omega_0^2\cos\theta_0 = 0
. Di bawah ($\cos = 1$): jumlah akarnya $-\gamma$, hasil kalinya $\omega_0^2 > 0$, jadi stabil. Di atas ($\cos = -1$): hasil kalinya $-\omega_0^2 < 0$, jadi satu akar positif: titik pelana, nggak stabil untuk $\gamma$ berapa pun. Gesekan nggak bisa menahan bandul terbalik. ¦ Hanging down ($\cos = 1$): the roots sum to $-\gamma$ and multiply to $\omega_0^2 > 0$, so it is stable. Upright ($\cos = -1$): the product is $-\omega_0^2 < 0$, so one root is positive: a saddle, unstable for any $\gamma$. Friction cannot hold an inverted pendulum up.
. Untuk $\gamma = 0$ di bawah, akarnya $\pm j\omega_0$ dan linearisasi diam. Yang memutuskan energinya: ia kekal, jadi bandul berayun terus. ¦ For $\gamma = 0$ hanging down, the roots are $\pm j\omega_0$ and linearisation is silent. Energy decides: it is conserved, so the pendulum keeps swinging.
}
? $\dot x = x - x^3$. Titik setimbang mana yang stabil? ¦ $\dot x = x - x^3$. Which equilibria are stable?
+ $x = \pm1$
- $x = 0$
- Semua ¦ All of them
- Nggak ada ¦ None
^ $f' = 1 - 3x^2$: $+1$ di 0, $-2$ di $\pm1$. ¦ $f' = 1 - 3x^2$: $+1$ at 0, $-2$ at $\pm1$.
? Simpangan diperkecil dari 10% jadi 2%. Galat linearisasi mengecil kira-kira... ¦ The deviation is reduced from 10% to 2%. The linearisation error shrinks by about...
+ 25 kali ¦ 25 times
- 5 kali ¦ 5 times
- 10 kali ¦ 10 times
- Nggak berubah ¦ Not at all
^ Galatnya kuadrat: $5^2$. ¦ The error is quadratic: $5^2$.
? Kenapa kutub listrik motor ($-1987$) boleh dibuang tapi kutub mekaniknya ($-12.7$) nggak? ¦ Why can the motor's electrical pole ($-1987$) be dropped but not its mechanical one ($-12.7$)?
+ Transien cepatnya sudah habis sebelum yang lambat bergerak ¦ Its fast transient is over before the slow one has moved
- Karena $L$ selalu kecil ¦ Because $L$ is always small
- Karena kutub itu nggak stabil ¦ Because that pole is unstable
- Karena arusnya nol ¦ Because the current is zero
^ Tapi kalau loop kontrolnya dibuat secepat ribuan rad/s, kutub itu harus dikembalikan. ¦ But if the control loop is made as fast as thousands of rad/s, the pole must come back.
? Nilai eigen Jacobinya $-3$ dan $0$. Kestabilan titik setimbangnya... ¦ The Jacobian's eigenvalues are $-3$ and $0$. The stability of the equilibrium is...
+ Nggak bisa disimpulkan dari linearisasi ¦ Not decided by linearisation
- Stabil ¦ Stable
- Nggak stabil ¦ Unstable
- Pelana ¦ A saddle
^ Suku orde dua yang menentukan arah dengan nilai eigen nol. ¦ The second-order terms decide the direction with eigenvalue zero.
? Bola melayang dilinearisasi di $x_0 = 5$ mm, bukan 10 mm. Kutub nggak stabilnya... ¦ The floating ball is linearised at $x_0 = 5$ mm instead of 10 mm. Its unstable pole...
+ Naik $\sqrt2$ kali ¦ Grows by $\sqrt2$
- Turun $\sqrt2$ kali ¦ Shrinks by $\sqrt2$
- Naik 2 kali ¦ Doubles
- Tetap ¦ Stays the same
^ $\sqrt{2g/x_0}$. Makin dekat ke magnet, makin susah. ¦ $\sqrt{2g/x_0}$. Closer to the magnet is harder.
? $\dot T = -k(T^4 - T_a^4) + u$, dilinearisasi di $T_0$. Konstanta waktunya... ¦ $\dot T = -k(T^4 - T_a^4) + u$, linearised at $T_0$. Its time constant is...
+ $\frac{1}{4kT_0^3}$
- $\frac{1}{kT_0^4}$
- $\frac{1}{4kT_a^3}$
- $4kT_0^3$
^ $f' = -4kT_0^3$. Benda panas menyesuaikan diri lebih cepat. ¦ $f' = -4kT_0^3$. A hot body settles faster.
`),

lesson('ko-orde-satu', 'ko-model', 'Orde satu, diskrit dan kontinu ¦ First order, discrete and continuous', 'Satu angka λ menentukan apakah loopmu menuju tujuan, berayun, atau meledak. ¦ One number λ decides whether your loop reaches its goal, swings, or explodes.', String.raw`
. Pengendali zaman sekarang adalah program. Ia mengukur, menghitung, memberi perintah, lalu tidur sampai langkah berikutnya. Jadi kita mulai dari waktu diskrit. Drone diberi perintah kecepatan $u$, dan ketinggiannya diukur tiap $T$ detik: ¦ A modern controller is a program. It measures, computes, commands, then sleeps until the next step. So we begin in discrete time. A drone obeys a velocity command $u$, and its height is measured every $T$ seconds:
= y[n+1] = y[n] + T\,u[n], \qquad u[n] = K\,(r - y[n]) \quad\Rightarrow\quad y[n+1] = \underbrace{(1-KT)}_{\lambda}\,y[n] + KT\,r
# Satu akar ¦ One root
{! Rekursi $y[n+1] = \lambda y[n] + b$ menuju satu nilai dari setiap titik awal jika dan hanya jika $|\lambda| < 1$, dan nilainya $y_\infty = \frac{b}{1-\lambda}$. ¦ The recursion $y[n+1] = \lambda y[n] + b$ converges from every starting point if and only if $|\lambda| < 1$, and the limit is $y_\infty = \frac{b}{1-\lambda}$.
. **Asumsi:** $\lambda$ dan $b$ real dan tetap. ¦ **Assumption:** $\lambda$ and $b$ are real and constant.
. Untuk $\lambda \ne 1$ ada satu titik tetap, $y_\infty = \lambda y_\infty + b$. Kurangkan dari rekursinya: galat $e[n] = y[n] - y_\infty$ memenuhi $e[n+1] = \lambda e[n]$, jadi ¦ For $\lambda \ne 1$ there is one fixed point, $y_\infty = \lambda y_\infty + b$. Subtract it from the recursion: the error $e[n] = y[n] - y_\infty$ satisfies $e[n+1] = \lambda e[n]$, so
= e[n] = \lambda^n\,e[0]
. $|\lambda|^n \to 0$ persis saat $|\lambda| < 1$. Untuk $\lambda = 1$, $y$ naik $b$ tiap langkah (atau diam di mana pun kalau $b = 0$), jadi nggak menuju satu nilai. $\blacksquare$ ¦ $|\lambda|^n \to 0$ exactly when $|\lambda| < 1$. For $\lambda = 1$, $y$ grows by $b$ each step (or rests anywhere if $b = 0$), so there is no single limit. $\blacksquare$
. **Batas berlakunya:** $\lambda$ harus tetap. Kalau ia berganti-ganti, yang menentukan adalah hasil kalinya: $2, \tfrac14, 2, \tfrac14, \dots$ konvergen walaupun separuh langkahnya memperbesar galat. ¦ **Where it stops:** $\lambda$ must be constant. If it varies, the product decides: $2, \tfrac14, 2, \tfrac14, \dots$ converges although half the steps enlarge the error.
}
| $\lambda$ | $KT$ | Perilaku ¦ Behaviour
| $0 < \lambda < 1$ | $0 < KT < 1$ | Mendekat pelan ¦ Creeps in
| $\lambda = 0$ | $KT = 1$ | Sampai dalam satu langkah (**deadbeat**) ¦ Arrives in one step (**deadbeat**)
| $-1 < \lambda < 0$ | $1 < KT < 2$ | Melompat bolak-balik, mengecil ¦ Jumps back and forth, shrinking
| $\lambda < -1$ | $KT > 2$ | Melompat bolak-balik, meledak ¦ Jumps back and forth, exploding
& ko-diskrit Ketinggian drone untuk beberapa $KT$, dan versi kontinu $1 - e^{-Kt}$. Lewati 1, lalu 2. ¦ The drone's height for various $KT$, and the continuous version $1 - e^{-Kt}$. Go past 1, then 2.
{= $T = 0.05$ s dan $K = 10$ /s. Berapa langkah sampai galatnya di bawah 1%? Angin menggeser drone 0.2 m/s: berapa galat akhirnya? ¦ $T = 0.05$ s and $K = 10$ /s. How many steps until the error is below 1%? Wind pushes the drone at 0.2 m/s: what error remains?
. $\lambda = 1 - 0.5 = 0.5$. $0.5^n < 0.01$ perlu $n > \frac{\ln100}{\ln2} = 6.64$, jadi 7 langkah, 0.35 s. ¦ $\lambda = 1 - 0.5 = 0.5$. $0.5^n < 0.01$ needs $n > \frac{\ln100}{\ln2} = 6.64$, so 7 steps, 0.35 s.
. Angin menambah $Tw$ tiap langkah: $e[n+1] = \lambda e[n] + Tw$, jadi $e_\infty = \frac{Tw}{1-\lambda} = \frac{w}{K} = 0.02$ m. $T$ hilang: yang melawan gangguan adalah $K$. ¦ Wind adds $Tw$ each step: $e[n+1] = \lambda e[n] + Tw$, so $e_\infty = \frac{Tw}{1-\lambda} = \frac{w}{K} = 0.02$ m. $T$ drops out: what fights the disturbance is $K$.
. Untuk galat 2 mm perlu $K = 100$, dan itu perlu $T < 0.02$ s. **Kecepatan komputasi adalah penguatan.** ¦ An error of 2 mm needs $K = 100$, and that needs $T < 0.02$ s. **Computing speed is gain.**
}
# Ke waktu kontinu ¦ To continuous time
{! Saat $T \to 0$ dengan $K$ tetap, $(1-KT)^{t/T} \to e^{-Kt}$. Jadi loop kontinunya $\dot e = -Ke$, stabil untuk **semua** $K > 0$. ¦ As $T \to 0$ with $K$ fixed, $(1-KT)^{t/T} \to e^{-Kt}$. So the continuous loop is $\dot e = -Ke$, stable for **every** $K > 0$.
. **Asumsi:** $t$ kelipatan $T$, dan $KT < 1$. ¦ **Assumption:** $t$ is a multiple of $T$, and $KT < 1$.
. Ambil logaritma dan pakai $\ln(1-x) = -x - \tfrac{x^2}{2} - \dots$: ¦ Take the logarithm and use $\ln(1-x) = -x - \tfrac{x^2}{2} - \dots$:
= \frac tT\ln(1-KT) = -Kt - \tfrac12K^2Tt - \dots \;\to\; -Kt \qquad\blacksquare
. Suku kedua menunjukkan galatnya: untuk $KT = 0.1$, pangkatnya meleset 5%. Aturan praktis "sampling 10 sampai 20 kali lebih cepat dari konstanta waktu" datang dari sini. ¦ The second term shows the error: for $KT = 0.1$ the exponent is off by 5%. The rule of thumb "sample 10 to 20 times faster than the time constant" comes from here.
. **Batas berlakunya:** "stabil untuk semua $K$" adalah kebohongan dari model yang membuang tunda. Kenyataannya selalu ada $T$. ¦ **Where it stops:** "stable for every $K$" is a lie told by a model without delay. In reality there is always some $T$.
}
. Hubungan umumnya $\lambda = e^{sT}$: kutub kontinu di setengah bidang kiri jadi kutub diskrit di dalam lingkaran satuan, seperti di [Transformasi Z](#/signals/lessons/transformasi-z). ¦ The general link is $\lambda = e^{sT}$: continuous poles in the left half-plane become discrete poles inside the unit circle, as in [The Z-transform](#/signals/lessons/transformasi-z).
# Terlambat satu langkah ¦ One step late
{= Di program sungguhan, perintah yang dihitung dari pengukuran sekarang baru keluar di langkah berikutnya: $y[n+1] = y[n] + KT(r - y[n-1])$. Berapa $KT$ yang masih stabil, dan mana yang paling cepat? ¦ In a real program, the command computed from this measurement only goes out at the next step: $y[n+1] = y[n] + KT(r - y[n-1])$. Which $KT$ is still stable, and which is fastest?
. Coba $e[n] = z^n$: $z^2 - z + KT = 0$, jadi $z = \tfrac12 \pm \tfrac12\sqrt{1-4KT}$. ¦ Try $e[n] = z^n$: $z^2 - z + KT = 0$, so $z = \tfrac12 \pm \tfrac12\sqrt{1-4KT}$.
. Untuk $KT > \tfrac14$ akarnya kompleks dengan $|z|^2 = KT$ (hasil kali akar). Stabil sampai $KT = 1$, **separuh** dari batas tanpa tunda. ¦ For $KT > \tfrac14$ the roots are complex with $|z|^2 = KT$ (the product of the roots). Stable up to $KT = 1$, **half** the limit without delay.
. Paling cepat di $KT = \tfrac14$, akar kembar $\tfrac12$. Lebih besar dari itu $|z| = \sqrt{KT}$ naik, lebih kecil dari itu akar yang besar mendekati 1. Satu langkah tunda mengubah penguatan terbaik dari 1 jadi 0.25. ¦ Fastest at $KT = \tfrac14$, a double root $\tfrac12$. Above that $|z| = \sqrt{KT}$ grows, below it the larger root approaches 1. One step of delay moves the best gain from 1 to 0.25.
}
# Tantangan ¦ Challenges
{ Pemanas orde satu $\dot y = -ay + u$, dengan $u$ ditahan selama $T$, $u[n] = -Ky[n]$. Cari $K$ terbesar yang stabil, tepat, tanpa aproksimasi Euler. ¦ A first-order heater $\dot y = -ay + u$, with $u$ held for $T$, $u[n] = -Ky[n]$. Find the largest stable $K$ exactly, without Euler's approximation.
. Selama satu langkah $u$ tetap, jadi $y[n+1] = Ey[n] + \frac{1-E}{a}u[n]$ dengan $E = e^{-aT}$. Maka $\lambda = E - \frac{K(1-E)}{a}$. ¦ During a step $u$ is constant, so $y[n+1] = Ey[n] + \frac{1-E}{a}u[n]$ with $E = e^{-aT}$. Hence $\lambda = E - \frac{K(1-E)}{a}$.
. $\lambda > -1$ memberi $K < a\,\frac{1+E}{1-E} = a\coth\frac{aT}{2}$. ¦ $\lambda > -1$ gives $K < a\,\frac{1+E}{1-E} = a\coth\frac{aT}{2}$.
. **Cek:** untuk $aT \ll 1$, $\coth x \approx \frac1x$, jadi $K < \frac2T$, sama dengan drone. Untuk $aT \gg 1$, $K < a$: sistemnya sudah tenang di antara sampel, dan yang tersisa cuma penguatan statis $\frac Ka$ yang harus di bawah 1. ¦ **Check:** for $aT \ll 1$, $\coth x \approx \frac1x$, so $K < \frac2T$, the same as the drone. For $aT \gg 1$, $K < a$: the plant has settled between samples, and all that is left is a static gain $\frac Ka$ that must stay below 1.
}
{ Untuk meredam derau, kamu memakai rata-rata dua pengukuran: $u = -K\,\frac{y[n]+y[n-1]}{2}$. Berapa batas $KT$-nya sekarang, dan apa harganya? ¦ To reduce noise you use the average of two measurements: $u = -K\,\frac{y[n]+y[n-1]}{2}$. What is the limit on $KT$ now, and what is the price?
. Dengan $k = KT$: $z^2 - (1-\tfrac k2)z + \tfrac k2 = 0$. Syarat dua akar di dalam lingkaran satuan untuk $z^2 + bz + c$: $c < 1$, $1 + b + c > 0$, $1 - b + c > 0$. ¦ With $k = KT$: $z^2 - (1-\tfrac k2)z + \tfrac k2 = 0$. The conditions for both roots of $z^2 + bz + c$ to lie inside the unit circle: $c < 1$, $1 + b + c > 0$, $1 - b + c > 0$.
. $\tfrac k2 < 1$; $1 + b + c = k > 0$; $1 - b + c = 2 > 0$. Jadi batasnya tetap $k < 2$! ¦ $\tfrac k2 < 1$; $1 + b + c = k > 0$; $1 - b + c = 2 > 0$. So the limit is still $k < 2$!
. Harganya kecepatan. Akar kembar saat $(1-\tfrac k2)^2 = 2k$, yaitu $k = 6 - 4\sqrt2 = 0.343$, dengan $z = \tfrac12(1-\tfrac k2) = \sqrt2 - 1 = 0.414$. Tanpa rata-rata, $k = 1$ memberi $z = 0$. ¦ The price is speed. A double root occurs when $(1-\tfrac k2)^2 = 2k$, i.e. $k = 6 - 4\sqrt2 = 0.343$, with $z = \tfrac12(1-\tfrac k2) = \sqrt2 - 1 = 0.414$. Without averaging, $k = 1$ gives $z = 0$.
}
{ (Putnam 2018, B2) Untuk $n \ge 1$, $f_n(z) = n + (n-1)z + (n-2)z^2 + \dots + z^{n-1}$. Buktikan $f_n$ nggak punya akar di cakram satuan tertutup $|z| \le 1$. Apa artinya untuk sebuah filter? ¦ (Putnam 2018, B2) For $n \ge 1$, $f_n(z) = n + (n-1)z + (n-2)z^2 + \dots + z^{n-1}$. Prove that $f_n$ has no roots in the closed unit disk $|z| \le 1$. What does it mean for a filter?
. Kalikan dengan $1 - z$ supaya hampir semuanya saling hapus: ¦ Multiply by $1 - z$ so that almost everything cancels:
= (1-z)f_n(z) = n - (z + z^2 + \dots + z^n)
. Kalau $f_n(z) = 0$ dengan $|z| \le 1$, maka $z + \dots + z^n = n$. Padahal $|z + \dots + z^n| \le n$, dan sama dengan $n$ hanya kalau setiap suku tepat 1, yaitu $z = 1$. Tapi $f_n(1) = \frac{n(n+1)}{2} \ne 0$. Kontradiksi. $\blacksquare$ ¦ If $f_n(z) = 0$ with $|z| \le 1$, then $z + \dots + z^n = n$. But $|z + \dots + z^n| \le n$, with equality only if every term is exactly 1, i.e. $z = 1$. Yet $f_n(1) = \frac{n(n+1)}{2} \ne 0$. Contradiction. $\blacksquare$
. Dalam $z^{-1}$: rekursi $n\,y[k] + (n-1)y[k-1] + \dots + y[k-n+1] = x[k]$ punya semua kutub di **dalam** lingkaran satuan. Jadi ia stabil untuk $n$ berapa pun, tanpa menghitung satu akar pun. Sumber: [Putnam 2018 B2](https://wiki.artofproblemsolving.com/wiki/index.php/2018_Putnam_B_Problems/Problem_2). ¦ In $z^{-1}$: the recursion $n\,y[k] + (n-1)y[k-1] + \dots + y[k-n+1] = x[k]$ has all its poles **inside** the unit circle. So it is stable for any $n$, without computing a single root. Source: [Putnam 2018 B2](https://wiki.artofproblemsolving.com/wiki/index.php/2018_Putnam_B_Problems/Problem_2).
}
? $y[n+1] = -0.8y[n] + 9$. Nilai akhirnya? ¦ $y[n+1] = -0.8y[n] + 9$. The final value?
+ 5
- 45
- 9
- Nggak ada, karena berayun ¦ None, because it swings
^ $\frac{9}{1.8} = 5$. Ia berayun, tapi mengecil. ¦ $\frac{9}{1.8} = 5$. It swings, but shrinks.
? $T = 10$ ms, sistem $y[n+1] = y[n] + Tu[n]$. $K$ terbesar yang stabil? ¦ $T = 10$ ms, plant $y[n+1] = y[n] + Tu[n]$. The largest stable $K$?
+ 200 /s
- 100 /s
- 20 /s
- Nggak terbatas ¦ Unlimited
^ $KT < 2$.
? Mana yang paling cepat menghilangkan galat? ¦ Which removes the error fastest?
+ $\lambda = 0.1$
- $\lambda = 0.9$
- $\lambda = -0.5$
- $\lambda = -1.1$
^ Yang penting $|\lambda|$ paling kecil. ¦ What matters is the smallest $|\lambda|$.
? Loop dengan $|\lambda| = 0.9$. Berapa langkah sampai galat jadi sekitar sepersepuluh? ¦ A loop with $|\lambda| = 0.9$. About how many steps until the error is a tenth?
+ 22
- 9
- 10
- 44
^ $\frac{\ln10}{-\ln0.9} = 21.9$.
? Satu langkah tunda di loop integrator membuat $KT$ terbesar... ¦ One step of delay in the integrator loop makes the largest $KT$...
+ Turun dari 2 jadi 1 ¦ Fall from 2 to 1
- Turun dari 2 jadi 0.25 ¦ Fall from 2 to 0.25
- Naik dari 1 jadi 2 ¦ Rise from 1 to 2
- Tetap 2 ¦ Stay at 2
^ $|z|^2 = KT < 1$. Angka 0.25 adalah yang tercepat, bukan batas stabil. ¦ $|z|^2 = KT < 1$. The 0.25 is the fastest, not the stability limit.
? Kutub kontinu $s = -20$ disampel tiap 50 ms. Kutub diskritnya? ¦ A continuous pole $s = -20$ is sampled every 50 ms. The discrete pole?
+ $e^{-1} = 0.368$
- $0$
- $-1$
- $e^{-20}$
^ $\lambda = e^{sT}$. Euler akan memberi $1 - 1 = 0$, jauh meleset. ¦ $\lambda = e^{sT}$. Euler would give $1 - 1 = 0$, far off.
`),

lesson('ko-orde-dua', 'ko-model', 'Orde dua dan nilai eigen ¦ Second order and eigenvalues', 'Lonjakan, waktu tunak, dan kecepatan, semuanya dibaca dari letak dua kutub. ¦ Overshoot, settling time and speed, all read from where two poles sit.', String.raw`
. Kendalikan posisi motor dengan $u = K(r-y)$ dan kamu dapat orde dua. Hampir semua loop yang baik, setinggi apa pun ordenya, berperilaku seperti ini: ¦ Control a motor's position with $u = K(r-y)$ and you get second order. Almost every good loop, whatever its order, behaves like this:
= T(s) = \frac{\omega_n^2}{s^2 + 2\zeta\omega_ns + \omega_n^2}, \qquad s = -\zeta\omega_n \pm j\omega_d, \quad \omega_d = \omega_n\sqrt{1-\zeta^2}
. $\omega_n$ jarak kutub dari titik asal, dan $\zeta = \cos\theta$ dengan $\theta$ sudutnya dari sumbu real negatif. Jarak menentukan **kecepatan**, sudut menentukan **bentuk**. ¦ $\omega_n$ is the distance of the poles from the origin, and $\zeta = \cos\theta$, with $\theta$ their angle from the negative real axis. Distance sets the **speed**, angle sets the **shape**.
. Dalam bentuk matriks, dengan keadaan $(y, \dot y)$, kutub itu adalah nilai eigen dari $A = \begin{pmatrix}0&1\\-\omega_n^2&-2\zeta\omega_n\end{pmatrix}$: jumlahnya $\mathrm{tr}A$, hasil kalinya $\det A$. ¦ In matrix form, with state $(y, \dot y)$, the poles are the eigenvalues of $A = \begin{pmatrix}0&1\\-\omega_n^2&-2\zeta\omega_n\end{pmatrix}$: their sum is $\mathrm{tr}A$, their product $\det A$.
# Lonjakan ¦ Overshoot
{! Untuk $0 < \zeta < 1$, respons tangganya memuncak di $t_p = \frac{\pi}{\omega_d}$ dengan lonjakan $M_p = e^{-\pi\zeta/\sqrt{1-\zeta^2}}$, yang hanya bergantung pada $\zeta$. ¦ For $0 < \zeta < 1$ the step response peaks at $t_p = \frac{\pi}{\omega_d}$ with overshoot $M_p = e^{-\pi\zeta/\sqrt{1-\zeta^2}}$, which depends on $\zeta$ alone.
. **Asumsi:** tepat dua kutub, tanpa nol, mulai dari diam. ¦ **Assumption:** exactly two poles, no zeros, starting at rest.
. Turunan respons tangga adalah respons impuls, $h(t) = \frac{\omega_n^2}{\omega_d}e^{-\zeta\omega_nt}\sin\omega_dt$. Nol pertamanya setelah $t = 0$ di $\omega_dt = \pi$, dan sebelum itu $h > 0$: jadi di situlah puncaknya. ¦ The derivative of the step response is the impulse response, $h(t) = \frac{\omega_n^2}{\omega_d}e^{-\zeta\omega_nt}\sin\omega_dt$. Its first zero after $t = 0$ is at $\omega_dt = \pi$, and before that $h > 0$: so that is the peak.
. Respons tangganya, dengan $\sigma = \zeta\omega_n$: ¦ The step response, with $\sigma = \zeta\omega_n$:
= y(t) = 1 - e^{-\sigma t}\left(\cos\omega_dt + \frac{\sigma}{\omega_d}\sin\omega_dt\right)
. Di $\omega_dt = \pi$: $\cos = -1$, $\sin = 0$, jadi $y = 1 + e^{-\sigma\pi/\omega_d}$. Dan $\frac{\sigma}{\omega_d} = \frac{\zeta}{\sqrt{1-\zeta^2}}$. $\blacksquare$ ¦ At $\omega_dt = \pi$: $\cos = -1$, $\sin = 0$, so $y = 1 + e^{-\sigma\pi/\omega_d}$. And $\frac{\sigma}{\omega_d} = \frac{\zeta}{\sqrt{1-\zeta^2}}$. $\blacksquare$
. **Batas berlakunya:** nol di fungsi alih menambah lonjakan, dan kutub ketiga menguranginya. Untuk $\zeta \ge 1$ nggak ada lonjakan. ¦ **Where it stops:** a zero in the transfer function adds overshoot, and a third pole reduces it. For $\zeta \ge 1$ there is none.
}
| $\zeta$ | Lonjakan ¦ Overshoot | Kesan ¦ Feel
| 0.2 | 53% | Berdengung ¦ Rings
| 0.4 | 25% | Lincah ¦ Lively
| 0.5 | 16% | Umum dipakai ¦ Common
| 0.7 | 4.6% | Pilihan aman ¦ Safe choice
| 1 | 0% | Tanpa ayunan ¦ No swing
. **Waktu tunak** (masuk dan tinggal di dalam 2%): selubungnya $e^{-\sigma t}$, jadi $t_s \approx \frac{\ln50}{\sigma} \approx \frac4\sigma$. Yang menentukan hanya bagian **real** kutub. ¦ **Settling time** (enter and stay within 2%): the envelope is $e^{-\sigma t}$, so $t_s \approx \frac{\ln50}{\sigma} \approx \frac4\sigma$. Only the **real** part of the poles matters.
& ko-dua-kutub Respons tangga dengan $\omega_n = 1$, dan selubungnya. Geser $\zeta$. ¦ The step response with $\omega_n = 1$, and its envelope. Move $\zeta$.
{= Posisi motor: $P = \frac{250}{s(s+12.5)}$. Cari lonjakan dan waktu tunak untuk $K = 1$, lalu $K$ untuk $\zeta = 0.7$. ¦ A motor's position: $P = \frac{250}{s(s+12.5)}$. Find the overshoot and settling time for $K = 1$, then the $K$ for $\zeta = 0.7$.
. Loop tertutup: $s^2 + 12.5s + 250K$. Untuk $K = 1$: $\omega_n = 15.8$, $\zeta = \frac{12.5}{2\cdot15.8} = 0.395$, lonjakan 25.9%, puncak di $\frac{\pi}{14.5} = 0.216$ s, $t_s \approx \frac{4}{6.25} = 0.64$ s (simulasinya 0.53 s, karena selubung adalah batas atas). ¦ Closed loop: $s^2 + 12.5s + 250K$. For $K = 1$: $\omega_n = 15.8$, $\zeta = \frac{12.5}{2\cdot15.8} = 0.395$, overshoot 25.9%, peak at $\frac{\pi}{14.5} = 0.216$ s, $t_s \approx \frac{4}{6.25} = 0.64$ s (simulated 0.53 s, because the envelope is an upper bound).
. Untuk $\zeta = 0.7$: $\omega_n = \frac{12.5}{1.4} = 8.93$ dan $K = \frac{8.93^2}{250} = 0.319$. ¦ For $\zeta = 0.7$: $\omega_n = \frac{12.5}{1.4} = 8.93$ and $K = \frac{8.93^2}{250} = 0.319$.
. Lihat jumlah kutubnya: selalu $-12.5$. Mengubah $K$ menggeser kutub naik turun, tapi $\sigma$ dan waktu tunaknya **tetap**. Untuk lebih cepat kamu butuh suku turunan. ¦ Look at the sum of the poles: always $-12.5$. Changing $K$ moves the poles up and down, but $\sigma$ and the settling time **stay**. To go faster you need a derivative term.
}
{= Dari osiloskop: lonjakan 16% di $t = 0.2$ s. Di mana kutubnya? ¦ From an oscilloscope: 16% overshoot at $t = 0.2$ s. Where are the poles?
. Balik rumusnya: $\zeta = \frac{-\ln M_p}{\sqrt{\pi^2 + \ln^2M_p}} = \frac{1.833}{\sqrt{9.870+3.358}} = 0.504$. ¦ Invert the formula: $\zeta = \frac{-\ln M_p}{\sqrt{\pi^2 + \ln^2M_p}} = \frac{1.833}{\sqrt{9.870+3.358}} = 0.504$.
. $\omega_d = \frac{\pi}{0.2} = 15.7$ dan $\omega_n = \frac{15.7}{\sqrt{1-0.254}} = 18.2$. Kutubnya $-9.16 \pm 15.7j$. Dua angka dari layar sudah cukup untuk mengenali sistemnya. ¦ $\omega_d = \frac{\pi}{0.2} = 15.7$ and $\omega_n = \frac{15.7}{\sqrt{1-0.254}} = 18.2$. The poles are $-9.16 \pm 15.7j$. Two numbers from the screen identify the system.
}
# Kutub yang dominan ¦ Dominant poles
{! Tambahkan kutub ketiga di $-p$: $T_3 = T\cdot\frac{p}{s+p}$. Selisih respons tangganya dari $T$ paling besar $\frac{\max|h|}{p}$, dengan $h$ respons impuls $T$. ¦ Add a third pole at $-p$: $T_3 = T\cdot\frac{p}{s+p}$. Its step response differs from that of $T$ by at most $\frac{\max|h|}{p}$, with $h$ the impulse response of $T$.
. **Asumsi:** $T$ stabil dan mulai dari diam. ¦ **Assumption:** $T$ is stable and starts at rest.
. Keluarannya $y_3 = y * pe^{-pt}$, rata-rata berbobot dari masa lalu $y$. Bobotnya $pe^{-p\tau}$ berjumlah 1, jadi (dengan $y = 0$ untuk $t<0$) ¦ The output is $y_3 = y * pe^{-pt}$, a weighted average of the past of $y$. The weights $pe^{-p\tau}$ add to 1, so (with $y = 0$ for $t<0$)
= |y(t) - y_3(t)| \le \int_0^\infty pe^{-p\tau}\,|y(t) - y(t-\tau)|\,d\tau \le \max|h|\int_0^\infty pe^{-p\tau}\,\tau\,d\tau = \frac{\max|h|}{p} \qquad\blacksquare
. $\max|h|$ sekitar $0.5\omega_n$ untuk redaman sedang. Jadi kutub 10 kali lebih jauh mengubah responsnya paling banyak sekitar 5%. ¦ $\max|h|$ is about $0.5\omega_n$ for medium damping. So a pole 10 times further out changes the response by at most about 5%.
. **Batas berlakunya:** kutub itu tetap menambah fase di dalam loop. Kalau penguatannya dinaikkan, kutub yang "bisa diabaikan" itulah yang membuatnya berayun. ¦ **Where it stops:** the pole still adds phase inside the loop. Raise the gain, and the "negligible" pole is the one that makes it swing.
}
# Tantangan ¦ Challenges
{ Tambahkan nol: $T_z = T(s)\left(1 + \frac sz\right)$. Tunjukkan bahwa untuk $z > 0$ lonjakannya bertambah, dan untuk nol di kanan ($z < 0$) keluarannya **pasti** bergerak ke arah yang salah dulu. ¦ Add a zero: $T_z = T(s)\left(1 + \frac sz\right)$. Show that for $z > 0$ the overshoot grows, and that for a right-half-plane zero ($z < 0$) the output **must** first go the wrong way.
. $y_z = y + \frac{1}{z}\dot y$. Di puncak $y$, $\dot y = 0$, jadi $y_z(t_p) = y(t_p)$. Sesaat sebelum itu $\dot y > 0$, jadi $y_z > y$: puncak $y_z$ datang lebih awal dan lebih tinggi. ¦ $y_z = y + \frac{1}{z}\dot y$. At the peak of $y$, $\dot y = 0$, so $y_z(t_p) = y(t_p)$. Just before it $\dot y > 0$, so $y_z > y$: the peak of $y_z$ comes earlier and is higher.
. Untuk nol di $s = q > 0$: $Y_z(q) = \int_0^\infty y_z(t)e^{-qt}dt = T_z(q)\cdot\frac1q = 0$. Fungsi yang integral berbobot positifnya nol harus negatif di suatu tempat, dan karena ia berakhir di $+1$, bagian negatifnya datang dulu. $\blacksquare$ ¦ For a zero at $s = q > 0$: $Y_z(q) = \int_0^\infty y_z(t)e^{-qt}dt = T_z(q)\cdot\frac1q = 0$. A function whose positively weighted integral is zero must be negative somewhere, and since it ends at $+1$, the negative part comes first. $\blacksquare$
. Argumen kedua berlaku untuk **setiap** loop tertutup, karena umpan balik nggak bisa memindahkan nol. Konverter boost dan pesawat yang naik punya nol seperti ini. ¦ The second argument holds for **every** closed loop, because feedback cannot move zeros. Boost converters and climbing aircraft have such zeros.
}
{ Berapa $\zeta$ yang membuat waktu tunak 5% paling singkat untuk $\omega_n$ tetap? ¦ Which $\zeta$ gives the shortest 5% settling time for a fixed $\omega_n$?
. $\zeta$ besar mendekat pelan, $\zeta$ kecil berayun. Yang terbaik saat lonjakannya **tepat** 5%: puncak pertama menyentuh batas pita dan nggak pernah keluar. ¦ A large $\zeta$ creeps, a small one swings. The best is when the overshoot is **exactly** 5%: the first peak touches the edge of the band and never leaves it.
. $\zeta = \frac{\ln20}{\sqrt{\pi^2+\ln^220}} = \frac{2.996}{4.341} = 0.690$. Itu asal angka "0.7" yang ada di mana-mana. Sedikit di bawah nilai ini puncaknya keluar dan waktu tunaknya **melompat** naik. ¦ $\zeta = \frac{\ln20}{\sqrt{\pi^2+\ln^220}} = \frac{2.996}{4.341} = 0.690$. That is the origin of the "0.7" you see everywhere. Slightly below this value the peak leaves the band and the settling time **jumps** up.
}
{ Tambahkan umpan balik kecepatan, $u = K(r-y) - K_d\dot y$. Tunjukkan kamu bisa menaruh kedua kutub di mana saja, lalu pilih $K$ dan $K_d$ untuk $\sigma = 20$ dan $\zeta = 0.7$ di motor tadi. ¦ Add velocity feedback, $u = K(r-y) - K_d\dot y$. Show you can place both poles anywhere, then choose $K$ and $K_d$ for $\sigma = 20$ and $\zeta = 0.7$ on the same motor.
. $s^2 + (12.5 + 250K_d)s + 250K$. Dua koefisien, masing-masing diatur satu penguatan, jadi jumlah dan hasil kali akarnya bebas. ¦ $s^2 + (12.5 + 250K_d)s + 250K$. Two coefficients, each set by its own gain, so the sum and product of the roots are free.
. $\omega_n = \frac{20}{0.7} = 28.6$. $250K = 816$, $K = 3.27$. $12.5 + 250K_d = 40$, $K_d = 0.11$. ¦ $\omega_n = \frac{20}{0.7} = 28.6$. $250K = 816$, $K = 3.27$. $12.5 + 250K_d = 40$, $K_d = 0.11$.
. Perhatikan penguatannya 10 kali lipat dari sebelumnya untuk 3.2 kali lebih cepat. Usaha naik seperti **kuadrat** kecepatan. ¦ Note the gain is 10 times what it was for 3.2 times the speed. Effort grows like the **square** of the speed.
}
? Kutub di $-3 \pm 4j$. Berapa $\omega_n$ dan $\zeta$? ¦ Poles at $-3 \pm 4j$. What are $\omega_n$ and $\zeta$?
+ 5; 0.6
- 4; 0.75
- 5; 0.8
- 3; 0.6
^ $\sqrt{9+16} = 5$ dan $\frac35$. ¦ $\sqrt{9+16} = 5$ and $\frac35$.
? Kutub A di $-2 \pm 2j$, kutub B di $-4 \pm 4j$. Bandingkan. ¦ Poles A at $-2 \pm 2j$, poles B at $-4 \pm 4j$. Compare.
+ Lonjakan sama, B dua kali lebih cepat ¦ Same overshoot, B twice as fast
- B melonjak lebih tinggi ¦ B overshoots more
- A lebih cepat ¦ A is faster
- Waktu tunaknya sama ¦ Same settling time
^ Sudutnya sama, jaraknya dua kali. ¦ Same angle, twice the distance.
? Di $s^2 + 10s + K$, $K$ dinaikkan dari 50 ke 200. Waktu tunaknya... ¦ In $s^2 + 10s + K$, $K$ rises from 50 to 200. The settling time...
+ Hampir tetap ¦ Hardly changes
- Jadi seperempat ¦ Becomes a quarter
- Jadi setengah ¦ Halves
- Jadi dua kali ¦ Doubles
^ $\sigma = 5$ di keduanya. Yang berubah lonjakan dan frekuensi ayunannya. ¦ $\sigma = 5$ in both. What changes is the overshoot and the swing frequency.
? $\mathrm{tr}A = -4$ dan $\det A = 3$. Responsnya... ¦ $\mathrm{tr}A = -4$ and $\det A = 3$. The response...
+ Stabil tanpa ayunan ¦ Is stable without swinging
- Stabil dan berayun ¦ Is stable and swings
- Nggak stabil ¦ Is unstable
- Berayun terus ¦ Swings forever
^ $\lambda^2 + 4\lambda + 3$: akar $-1$ dan $-3$. ¦ $\lambda^2 + 4\lambda + 3$: roots $-1$ and $-3$.
? Kutub loop: $-1 \pm j$, $-15$, $-40$. Untuk memperkirakan responsnya, kamu boleh memakai... ¦ Loop poles: $-1 \pm j$, $-15$, $-40$. To estimate the response you may use...
+ Hanya $-1 \pm j$ ¦ Only $-1 \pm j$
- Hanya $-40$ ¦ Only $-40$
- Rata-rata semuanya ¦ The average of all
- Keempatnya, nggak ada yang bisa dibuang ¦ All four, none can be dropped
^ Yang lambat mendominasi. Sisanya hilang dalam sepersepuluh waktu itu. ¦ The slow ones dominate. The rest are gone in a tenth of the time.
? Pesawat mulai turun sebentar sebelum naik setelah kemudinya ditarik. Itu tanda... ¦ An aircraft dips briefly before climbing when the stick is pulled. That is a sign of...
+ Nol di setengah bidang kanan ¦ A right-half-plane zero
- Kutub di setengah bidang kanan ¦ A right-half-plane pole
- Redaman terlalu kecil ¦ Too little damping
- Integrator di loop ¦ An integrator in the loop
^ Gaya di ekor mendorong ke bawah lebih dulu. Nggak ada pengendali yang bisa menghapusnya. ¦ The force at the tail pushes down first. No controller can remove it.
`),

lesson('ko-galat', 'ko-model', 'Galat tunak ¦ Steady-state error', 'Seberapa tepat loopmu setelah semua ayunan reda, dan kenapa integrator nggak bisa ditipu. ¦ How exact your loop is once all the swinging has died, and why an integrator cannot be fooled.', String.raw`
. Setelah transien habis, tinggal satu pertanyaan: masih meleset berapa? Alatnya teorema nilai akhir, yang dibuktikan di [Transformasi Laplace](#/signals/lessons/laplace-dua-sisi): kalau semua kutub $sE(s)$ ada di kiri, ¦ Once the transient is gone one question remains: how far off are we? The tool is the final value theorem, proved in [The Laplace transform](#/signals/lessons/laplace-dua-sisi): if all poles of $sE(s)$ are on the left,
= e_\infty = \lim_{s\to0}s\,E(s) = \lim_{s\to0}\frac{s\,R(s)}{1+L(s)}
# Tipe sistem ¦ System type
{! Tulis $L(s) = \frac{K_0}{s^N}\,g(s)$ dengan $g(0) = 1$. $N$ disebut **tipe**. Untuk loop stabil dan $r = \frac{t^k}{k!}$: galatnya nol kalau $N > k$, berhingga kalau $N = k$, dan tumbuh terus kalau $N < k$. ¦ Write $L(s) = \frac{K_0}{s^N}\,g(s)$ with $g(0) = 1$. $N$ is called the **type**. For a stable loop and $r = \frac{t^k}{k!}$: the error is zero if $N > k$, finite if $N = k$, and grows without limit if $N < k$.
. **Asumsi:** loop tertutupnya stabil. Tanpa itu nggak ada keadaan tunak. ¦ **Assumption:** the closed loop is stable. Without that there is no steady state.
. $R = \frac{1}{s^{k+1}}$, jadi ¦ $R = \frac{1}{s^{k+1}}$, so
= sE = \frac{1}{s^k}\cdot\frac{s^N}{s^N + K_0g(s)}
. Untuk $N > k$ limitnya nol. Untuk $N = k > 0$ limitnya $\frac{1}{K_0}$, dan untuk $N = k = 0$ limitnya $\frac{1}{1+K_0}$. Untuk $N < k$ ekspresinya punya kutub di 0: $e$ tumbuh seperti $t^{k-N}$. $\blacksquare$ ¦ For $N > k$ the limit is zero. For $N = k > 0$ it is $\frac{1}{K_0}$, and for $N = k = 0$ it is $\frac{1}{1+K_0}$. For $N < k$ the expression has a pole at 0: $e$ grows like $t^{k-N}$. $\blacksquare$
. **Batas berlakunya:** ini galat terhadap **perintah**. Untuk gangguan, hanya integrator yang letaknya **sebelum** titik masuk gangguan yang dihitung. ¦ **Where it stops:** this is the error to a **command**. For disturbances, only integrators located **before** the point where the disturbance enters count.
}
| Tipe ¦ Type | Tangga ¦ Step $1$ | Ramp $t$ | Parabola $\frac{t^2}{2}$
| 0 | $\frac{1}{1+K_p}$ | $\infty$ | $\infty$
| 1 | 0 | $\frac{1}{K_v}$ | $\infty$
| 2 | 0 | 0 | $\frac{1}{K_a}$
. dengan $K_p = L(0)$, $K_v = \lim sL(s)$, $K_a = \lim s^2L(s)$. ¦ with $K_p = L(0)$, $K_v = \lim sL(s)$, $K_a = \lim s^2L(s)$.
{= Antena $P = \frac{1}{s(s+2)}$ mengikuti satelit yang bergerak 0.5°/s. Galatnya harus di bawah 0.05°. Pilih $K$ dan lihat harganya. ¦ An antenna $P = \frac{1}{s(s+2)}$ follows a satellite moving at 0.5°/s. The error must be below 0.05°. Choose $K$ and look at the price.
. Tipe 1 dengan $K_v = \frac K2$. Galatnya $\frac{0.5}{K_v} \le 0.05$ perlu $K_v = 10$, jadi $K = 20$. ¦ Type 1 with $K_v = \frac K2$. The error $\frac{0.5}{K_v} \le 0.05$ needs $K_v = 10$, so $K = 20$.
. Loop tertutup $s^2 + 2s + 20$: $\zeta = \frac{1}{\sqrt{20}} = 0.224$, lonjakan 49%. Ketelitian dan redaman saling berebut. Jalan keluarnya ada di [Lead dan lag](#/signals/lessons/ko-kompensasi). ¦ Closed loop $s^2 + 2s + 20$: $\zeta = \frac{1}{\sqrt{20}} = 0.224$, overshoot 49%. Accuracy and damping compete. The way out is in [Lead and lag](#/signals/lessons/ko-kompensasi).
}
& ko-ramp Galat antena terhadap ramp $0.5°$/s. Naikkan $K$: galat akhirnya turun, tapi ayunannya menjadi-jadi. ¦ The antenna's error to a $0.5°$/s ramp. Raise $K$: the final error falls, but it swings more and more.
# Integrator nggak bisa ditipu ¦ An integrator cannot be fooled
{! Kalau pengendalinya memuat $K_i\int e\,dt$ dan loopnya menuju keadaan tunak, maka $e_\infty = 0$, berapa pun $P$, bahkan kalau $P$ nonlinear. ¦ If the controller contains $K_i\int e\,dt$ and the loop reaches a steady state, then $e_\infty = 0$, whatever $P$ is, even if $P$ is nonlinear.
. **Asumsi:** semua sinyal menuju nilai tetap, termasuk $u$ dan keadaan integratornya $z = \int e\,dt$. Perintah dan gangguannya konstan. ¦ **Assumption:** all signals settle to constants, including $u$ and the integrator state $z = \int e\,dt$. The command and disturbance are constant.
. $z$ konstan berarti $\dot z = e = 0$. $\blacksquare$ Itu seluruh buktinya: satu-satunya masukan yang membuat integrator diam adalah nol. ¦ $z$ constant means $\dot z = e = 0$. $\blacksquare$ That is the whole proof: the only input that keeps an integrator still is zero.
. **Batas berlakunya:** kata "menuju keadaan tunak" memuat semua kerjanya. Integrator menggeser fase $-90°$ dan bisa merusak kestabilan, dan kalau aktuatornya jenuh, keadaan tunak itu nggak pernah tercapai. ¦ **Where it stops:** the words "reaches a steady state" carry all the weight. An integrator shifts phase by $-90°$ and can destroy stability, and if the actuator saturates the steady state is never reached.
}
{= Angin memberi torsi setara $d = 1$ di masukan antena dengan $C = 20$. Berapa galatnya? Antena itu punya integrator, jadi kenapa nggak nol? ¦ Wind applies a torque worth $d = 1$ at the input of the antenna with $C = 20$. What is the error? The antenna has an integrator, so why isn't it zero?
= \frac{E}{D} = \frac{-P}{1+PC} = \frac{-1}{s^2+2s+20} \;\to\; -\frac{1}{20} = -0.05°
. Integratornya ada di $P$, **setelah** gangguan. Yang diam di keadaan tunak adalah masukannya, $u + d = 0$, jadi pengendali harus mengeluarkan $-1$, dan pengendali proporsional butuh galat untuk itu. ¦ The integrator is in $P$, **after** the disturbance. What rests at steady state is its input, $u + d = 0$, so the controller must put out $-1$, and a proportional controller needs an error to do so.
. Dengan $C = 20 + \frac{K_i}{s}$ galatnya nol. $s^3 + 2s^2 + 20s + K_i$ stabil untuk $K_i < 40$ (syaratnya di [Kriteria Routh](#/signals/lessons/ko-routh)). ¦ With $C = 20 + \frac{K_i}{s}$ the error is zero. $s^3 + 2s^2 + 20s + K_i$ is stable for $K_i < 40$ (the condition is in [Routh's criterion](#/signals/lessons/ko-routh)).
}
{! Loop stabil tipe 2 **selalu** melonjak terhadap tangga, siapa pun yang menalanya: $\int_0^\infty e\,dt = 0$. ¦ A stable type-2 loop **always** overshoots a step, whoever tunes it: $\int_0^\infty e\,dt = 0$.
. **Asumsi:** $r = 1$, mulai dari diam, loop stabil. ¦ **Assumption:** $r = 1$, starting at rest, stable loop.
. Integral $e$ adalah $E(0)$, karena $E(s) = \int_0^\infty e\,e^{-st}dt$. Dengan dua integrator di $L$: ¦ The integral of $e$ is $E(0)$, because $E(s) = \int_0^\infty e\,e^{-st}dt$. With two integrators in $L$:
= E(0) = \lim_{s\to0}\frac1s\cdot\frac{s^2}{s^2+K_0g(s)} = 0
. $e$ mulai dari $+1$. Supaya luasnya nol, ia harus negatif di suatu waktu: $y > r$. $\blacksquare$ Untuk tipe 1 luasnya $\frac{1}{K_v}$, positif, jadi lonjakan bisa dihindari. ¦ $e$ starts at $+1$. For its area to be zero it must be negative at some time: $y > r$. $\blacksquare$ For type 1 the area is $\frac{1}{K_v}$, positive, so overshoot can be avoided.
. **Batas berlakunya:** itu untuk tangga lewat loop. Kalau perintahnya dihaluskan dulu sebelum masuk loop, lonjakannya bisa hilang. ¦ **Where it stops:** that is for a step through the loop. If the command is smoothed before entering the loop, the overshoot can vanish.
}
# Tantangan ¦ Challenges
{ (Truxal) Loop tipe 1 punya kutub tertutup $p_i$ dan nol tertutup $z_i$. Buktikan $\frac{1}{K_v} = \sum\frac{1}{z_i} - \sum\frac{1}{p_i}$. ¦ (Truxal) A type-1 loop has closed-loop poles $p_i$ and zeros $z_i$. Prove $\frac{1}{K_v} = \sum\frac{1}{z_i} - \sum\frac{1}{p_i}$.
. $T(0) = 1$. $E = (1-T)R$, jadi untuk ramp $e_\infty = \lim\frac{1-T(s)}{s} = -T'(0)$. Dan $T'(0) = \frac{T'(0)}{T(0)} = (\ln T)'(0)$. ¦ $T(0) = 1$. $E = (1-T)R$, so for a ramp $e_\infty = \lim\frac{1-T(s)}{s} = -T'(0)$. And $T'(0) = \frac{T'(0)}{T(0)} = (\ln T)'(0)$.
= \ln T = c + \sum\ln(s-z_i) - \sum\ln(s-p_i) \;\Rightarrow\; (\ln T)'(0) = -\sum\frac1{z_i} + \sum\frac{1}{p_i} \qquad\blacksquare
. **Cek** dengan $s^2+2s+20$: $-\sum\frac1p = -\frac{p_1+p_2}{p_1p_2} = \frac{2}{20} = 0.1$ ✓. Jadi galat ramp yang kecil tanpa nol berarti kutub yang jauh. Sebuah nol di dekat titik asal di kiri membuat galatnya kecil dengan murah, dan lag memakai trik itu. ¦ **Check** with $s^2+2s+20$: $-\sum\frac1p = -\frac{p_1+p_2}{p_1p_2} = \frac{2}{20} = 0.1$ ✓. So a small ramp error without zeros means distant poles. A left-half-plane zero near the origin makes the error small cheaply, and lag uses that trick.
}
{ $P$ punya kutub nggak stabil di $p > 0$. Buktikan bahwa untuk pengendali stabilisasi apa pun, $\int_0^\infty e(t)e^{-pt}dt = 0$ untuk masukan tangga. Apa artinya? ¦ $P$ has an unstable pole at $p > 0$. Prove that for any stabilising controller, $\int_0^\infty e(t)e^{-pt}dt = 0$ for a step input. What does it mean?
. $E(s) = \frac{1}{s(1+L)}$. $L$ punya kutub di $p$, jadi $\frac{1}{1+L}$ punya **nol** di $p$, dan $E(p) = 0$. Karena loopnya stabil, integral Laplace konvergen di $s = p$, jadi integral itu memang $E(p)$. $\blacksquare$ ¦ $E(s) = \frac{1}{s(1+L)}$. $L$ has a pole at $p$, so $\frac{1}{1+L}$ has a **zero** at $p$, and $E(p) = 0$. Because the loop is stable, the Laplace integral converges at $s = p$, so that integral is indeed $E(p)$. $\blacksquare$
. $e$ mulai positif, jadi harus ada bagian negatif: **setiap** loop yang menstabilkan sistem nggak stabil pasti melonjak. Makin lambat loopnya dibanding $p$, makin parah, karena bobot $e^{-pt}$ mengecilkan bagian yang datang belakangan. ¦ $e$ starts positive, so there must be a negative part: **every** loop that stabilises an unstable plant overshoots. The slower the loop compared with $p$, the worse, because the weight $e^{-pt}$ shrinks whatever comes late.
}
{ Loop tipe 1 punya $K_v = 10$. Gangguan sinus 0.1 rad/s dengan amplitudo 1 masuk di **keluaran**. Perkirakan sisanya, lalu jelaskan cara menghapusnya sampai nol. ¦ A type-1 loop has $K_v = 10$. A 0.1 rad/s sine disturbance of amplitude 1 enters at the **output**. Estimate what is left, then explain how to remove it entirely.
. Di frekuensi rendah $L \approx \frac{K_v}{s}$, jadi $|S(j0.1)| \approx \frac{1}{|1 + \frac{10}{0.1j}|} \approx \frac{1}{100}$. Sisanya sekitar 1%. ¦ At low frequency $L \approx \frac{K_v}{s}$, so $|S(j0.1)| \approx \frac{1}{|1 + \frac{10}{0.1j}|} \approx \frac{1}{100}$. About 1% is left.
. Integrator menghapus konstanta karena $\frac1s$ punya penguatan tak hingga di $\omega = 0$. Jadi untuk sinus di $\omega_0$, taruh $\frac{1}{s^2+\omega_0^2}$ di pengendali: $L(j\omega_0) = \infty$ dan $S = 0$ tepat di sana. Aturan umumnya **prinsip model internal**: untuk menolak suatu sinyal, pengendali harus memuat pembangkit sinyal itu. ¦ An integrator removes constants because $\frac1s$ has infinite gain at $\omega = 0$. So for a sine at $\omega_0$ put $\frac{1}{s^2+\omega_0^2}$ into the controller: $L(j\omega_0) = \infty$ and $S = 0$ exactly there. The general rule is the **internal model principle**: to reject a signal, the controller must contain its generator.
}
? $L = \frac{40}{(s+2)(s+5)}$. Galat tunak untuk tangga satuan? ¦ $L = \frac{40}{(s+2)(s+5)}$. The steady error to a unit step?
+ 0.2
- 0
- 0.25
- 0.025
^ $K_p = 4$, jadi $\frac15$. ¦ $K_p = 4$, so $\frac15$.
? $L = \frac{6(s+1)}{s^2(s+3)}$. Galat terhadap $r = t$? ¦ $L = \frac{6(s+1)}{s^2(s+3)}$. The error to $r = t$?
+ 0
- 0.5
- 2
- Tak hingga ¦ Infinite
^ Tipe 2. Galat 0.5 adalah untuk $\frac{t^2}{2}$. ¦ Type 2. An error of 0.5 is for $\frac{t^2}{2}$.
? Pemanas dikendalikan PI. Jendela dibuka dan panas yang hilang naik. Setelah tenang, suhunya... ¦ A heater has PI control. A window is opened and more heat is lost. Once settled, the temperature is...
+ Tepat di setelan ¦ Exactly at the setpoint
- Sedikit di bawah setelan ¦ A little below the setpoint
- Sedikit di atas setelan ¦ A little above the setpoint
- Bergantung pada $K_i$ ¦ Dependent on $K_i$
^ Selama pemanasnya nggak jenuh. $K_i$ hanya menentukan berapa lama. ¦ As long as the heater is not saturated. $K_i$ only decides how long it takes.
? Rumus memberi $e_\infty = 0.01$ untuk $L = \frac{99}{(s+1)^3}$. Kenyataannya... ¦ The formula gives $e_\infty = 0.01$ for $L = \frac{99}{(s+1)^3}$. In reality...
+ Loopnya nggak stabil, jadi angkanya nggak berarti ¦ The loop is unstable, so the number means nothing
- Galatnya 0.01 ¦ The error is 0.01
- Galatnya 0 ¦ The error is 0
- Galatnya 1 ¦ The error is 1
^ $\frac{K}{(s+1)^3}$ stabil hanya untuk $K < 8$. Teorema nilai akhir nggak pernah memperingatkanmu. ¦ $\frac{K}{(s+1)^3}$ is stable only for $K < 8$. The final value theorem never warns you.
? Loop tipe 2 yang stabil diberi tangga. Luas total $\int e\,dt$... ¦ A stable type-2 loop is given a step. The total area $\int e\,dt$ is...
+ 0
- $\frac{1}{K_a}$
- 1
- Selalu positif ¦ Always positive
^ $E(0) = 0$.
? Untuk menghapus dengung 50 Hz dari sebuah loop, pengendalinya sebaiknya memuat... ¦ To remove 50 Hz hum from a loop, the controller should contain...
+ $\frac{1}{s^2+(100\pi)^2}$
- $\frac{1}{s+100\pi}$
- $\frac{1}{s}$
- $s^2 + (100\pi)^2$
^ Model internal: pembangkit sinus 50 Hz, penguatan tak hingga tepat di sana. ¦ Internal model: a 50 Hz sine generator, with infinite gain exactly there.
`),

lesson('ko-pid', 'ko-model', 'PID', 'Masa kini, masa lalu, masa depan: tiga suku yang menjalankan sebagian besar industri, dan cara mereka gagal. ¦ Present, past, future: three terms that run most of industry, and how they fail.', String.raw`
= u = K_p\,e + K_i\int_0^te\,d\tau + K_d\,\frac{de}{dt} \qquad C(s) = K_p + \frac{K_i}{s} + K_ds
. Suku $P$ bereaksi pada galat sekarang, $I$ mengingat galat yang lalu, dan $D$ meramal: $e + T_d\dot e$ adalah perkiraan $e$ sejauh $T_d$ detik ke depan. ¦ The $P$ term reacts to the present error, $I$ remembers past error, and $D$ predicts: $e + T_d\dot e$ is an estimate of $e$ a time $T_d$ ahead.
# Tiap suku memindahkan satu koefisien ¦ Each term moves one coefficient
{! Untuk $P = \frac{b}{s(s+a)}$, PID bisa menaruh ketiga kutub tertutup di mana saja, dan ketiga penguatannya ditentukan secara tunggal. ¦ For $P = \frac{b}{s(s+a)}$, PID can put the three closed-loop poles anywhere, and the three gains are determined uniquely.
. **Asumsi:** kutubnya datang real atau berpasangan konjugat, $b \ne 0$, dan turunannya ideal. ¦ **Assumption:** the poles are real or in conjugate pairs, $b \ne 0$, and the derivative is ideal.
. $1 + PC = 0$ dikalikan $s^2(s+a)$: ¦ $1 + PC = 0$ times $s^2(s+a)$:
= s^3 + (a + bK_d)\,s^2 + bK_p\,s + bK_i = 0
. Tiap penguatan muncul di tepat satu koefisien. Polinom yang diinginkan $s^3 + c_2s^2 + c_1s + c_0$ dicapai dengan $K_d = \frac{c_2-a}{b}$, $K_p = \frac{c_1}{b}$, $K_i = \frac{c_0}{b}$, dan nggak ada pilihan lain. $\blacksquare$ ¦ Each gain appears in exactly one coefficient. The wanted polynomial $s^3 + c_2s^2 + c_1s + c_0$ is reached with $K_d = \frac{c_2-a}{b}$, $K_p = \frac{c_1}{b}$, $K_i = \frac{c_0}{b}$, and no other choice. $\blacksquare$
. **Batas berlakunya:** untuk sistem orde tiga ke atas ada lebih banyak kutub daripada penguatan, dan PID nggak cukup untuk menaruh semuanya. Selain itu kutubnya bebas, tapi **nol**-nya ikut terbawa. ¦ **Where it stops:** plants of third order and up have more poles than PID has gains, and it cannot place them all. And while the poles are free, the **zeros** come along uninvited.
}
. Dari koefisiennya terbaca peran tiap suku: $K_d$ menambah redaman (jumlah kutub), $K_p$ kekakuan, dan $K_i$ menghapus galat sambil mendorong ke arah nggak stabil. Seberapa jauh dorongannya boleh: ¦ The coefficients show each term's role: $K_d$ adds damping (the sum of the poles), $K_p$ stiffness, and $K_i$ removes error while pushing towards instability. How far it may push:
{! Dengan $a + bK_d > 0$ dan $K_p > 0$, loopnya stabil jika dan hanya jika $0 < K_i < (a + bK_d)K_p$. ¦ With $a + bK_d > 0$ and $K_p > 0$, the loop is stable if and only if $0 < K_i < (a + bK_d)K_p$.
. **Asumsi:** sama seperti di atas, $b > 0$. ¦ **Assumption:** as above, $b > 0$.
. Akar bergerak kontinu terhadap $K_i$, jadi jumlah akar di kanan hanya bisa berubah kalau ada akar lewat sumbu $j\omega$. Masukkan $s = j\omega$ dan pisahkan: ¦ Roots move continuously with $K_i$, so the number on the right can change only when a root crosses the $j\omega$ axis. Put in $s = j\omega$ and separate:
= \omega\,(bK_p - \omega^2) = 0, \qquad bK_i = (a+bK_d)\,\omega^2
. Jadi penyeberangan hanya di $K_i = 0$ ($\omega = 0$) dan $K_i = (a+bK_d)K_p$ ($\omega^2 = bK_p$). Di antaranya jumlahnya tetap. ¦ So crossings happen only at $K_i = 0$ ($\omega = 0$) and $K_i = (a+bK_d)K_p$ ($\omega^2 = bK_p$). In between the number is constant.
. Untuk $K_i$ kecil positif: dua akar di dekat akar $s^2 + (a+bK_d)s + bK_p$, di kiri, dan satu di $s \approx -\frac{K_i}{K_p}$, juga di kiri. Jadi stabil di seluruh selang itu. Di bawah 0 akar kecil itu pindah ke kanan. Di atas batas atas, jumlah ketiga akar tetap $-(a+bK_d)$ sementara hasil kalinya terus membesar, dan dua akar yang menyeberang di $\pm j\sqrt{bK_p}$ nggak punya titik lain untuk kembali. $\blacksquare$ ¦ For small positive $K_i$: two roots near those of $s^2 + (a+bK_d)s + bK_p$, on the left, and one at $s \approx -\frac{K_i}{K_p}$, also on the left. So it is stable on the whole interval. Below 0 that small root moves right. Above the upper limit the three roots still sum to $-(a+bK_d)$ while their product keeps growing, and the two that crossed at $\pm j\sqrt{bK_p}$ have no other place to come back. $\blacksquare$
. **Batas berlakunya:** batas atasnya datang tanpa tunda dan tanpa saturasi. Di alat sungguhan mulailah dari sepersepuluhnya. ¦ **Where it stops:** the upper limit assumes no delay and no saturation. On real hardware start at a tenth of it.
}
{= Motor tadi, $P = \frac{250}{s(s+12.5)}$: taruh kutubnya di $-20$ dan $-15 \pm 15j$. ¦ The same motor, $P = \frac{250}{s(s+12.5)}$: put the poles at $-20$ and $-15 \pm 15j$.
. $(s+20)(s^2+30s+450) = s^3 + 50s^2 + 1050s + 9000$. ¦ $(s+20)(s^2+30s+450) = s^3 + 50s^2 + 1050s + 9000$.
= K_d = \frac{50-12.5}{250} = 0.15, \quad K_p = \frac{1050}{250} = 4.2, \quad K_i = \frac{9000}{250} = 36
. Dari $\zeta = 0.707$ kamu berharap lonjakan 4%, tapi simulasinya memberi **21%**. Penyebabnya dua nol dari pengendali, $0.15s^2 + 4.2s + 36 = 0$. Obatnya: beri $P$ dan $D$ hanya $-y$, bukan $e$. Kutubnya sama, nolnya hilang, dan tangganya naik tanpa lonjakan besar. ¦ With $\zeta = 0.707$ you expect 4% overshoot, but simulation gives **21%**. The cause is the controller's two zeros, $0.15s^2 + 4.2s + 36 = 0$. The cure: give $P$ and $D$ only $-y$ instead of $e$. The poles are the same, the zeros vanish, and the step rises without a large overshoot.
}
& ko-pid-grafik Motor dengan PID itu. Geser bobot setelan $\beta$ (bagian $r$ yang masuk ke suku $P$, sedangkan $D$ hanya melihat $y$). ¦ The motor with that PID. Move the setpoint weight $\beta$ (the share of $r$ that enters the $P$ term, while $D$ sees only $y$).
# Menala tanpa model ¦ Tuning without a model
. **Ziegler-Nichols (1942):** matikan $I$ dan $D$, naikkan $K_p$ sampai loopnya berayun tetap. Catat penguatan itu, $K_u$, dan periodenya, $T_u$. Lalu $K_p = 0.6K_u$, $T_i = \frac{T_u}{2}$, $T_d = \frac{T_u}{8}$, dengan $K_i = \frac{K_p}{T_i}$ dan $K_d = K_pT_d$. ¦ **Ziegler-Nichols (1942):** switch off $I$ and $D$, raise $K_p$ until the loop swings steadily. Note that gain, $K_u$, and its period, $T_u$. Then $K_p = 0.6K_u$, $T_i = \frac{T_u}{2}$, $T_d = \frac{T_u}{8}$, with $K_i = \frac{K_p}{T_i}$ and $K_d = K_pT_d$.
{= $P = \frac{1}{(s+1)^3}$. Cari penguatan Ziegler-Nichols dan nilai hasilnya. ¦ $P = \frac{1}{(s+1)^3}$. Find the Ziegler-Nichols gains and judge the result.
. Fasenya $-180°$ di $\omega = \sqrt3$, dan di sana $|P| = \frac18$: $K_u = 8$, $T_u = \frac{2\pi}{\sqrt3} = 3.63$ s. ¦ Its phase is $-180°$ at $\omega = \sqrt3$, where $|P| = \frac18$: $K_u = 8$, $T_u = \frac{2\pi}{\sqrt3} = 3.63$ s.
. $K_p = 4.8$, $T_i = 1.81$ s, $T_d = 0.453$ s, jadi $K_i = 2.65$ dan $K_d = 2.18$. Simulasi: lonjakan **41%**. ¦ $K_p = 4.8$, $T_i = 1.81$ s, $T_d = 0.453$ s, so $K_i = 2.65$ and $K_d = 2.18$. Simulated overshoot: **41%**.
. Aturan ini memang dirancang untuk menolak gangguan dengan cepat, bukan untuk tangga yang halus. Pakai sebagai **titik awal**: dengan $K_p$ dan $K_d$ dibagi 2 dan $K_i$ dibagi 4, lonjakannya tinggal 4.7%. ¦ The rule was designed to reject disturbances fast, not for smooth steps. Use it as a **starting point**: with $K_p$ and $K_d$ halved and $K_i$ quartered, the overshoot is only 4.7%.
}
# Integrator yang kekenyangan ¦ The overfed integrator
. Aktuator punya batas. Saat ia jenuh, galatnya tetap ada, dan integrator terus menumpuk. Begitu $y$ sampai ke tujuan, tumpukan itu harus dihabiskan dulu dengan galat yang **negatif**, jadi keluarannya melonjak lama. Ini **windup**. ¦ An actuator has limits. While it is saturated the error remains, and the integrator keeps piling up. When $y$ reaches the goal, that pile must first be used up by a **negative** error, so the output overshoots for long. This is **windup**.
@ pid-windup PID dengan anti-windup: selisih antara $u$ yang diminta dan yang diberikan ikut masuk ke integrator. ¦ PID with anti-windup: the difference between the wanted and the delivered $u$ is fed to the integrator.
$ windup.py
> windup
. Sistem yang sama, penguatan yang sama. Batas aktuator menaikkan lonjakan dari 7% jadi 19% dan waktu tunaknya lebih dari tiga kali. Satu baris anti-windup mengembalikannya. ¦ The same plant, the same gains. The actuator's limit raises the overshoot from 7% to 19% and more than triples the settling time. One line of anti-windup restores it.
# Tantangan ¦ Challenges
{ Turunan dihitung dari selisih dua sampel, $\frac{y[n]-y[n-1]}{T}$, dan tiap sampel berderau dengan simpangan baku $\sigma$. Berapa derau di suku $D$, dan kenapa sampling yang lebih cepat memperburuknya? ¦ The derivative is the difference of two samples, $\frac{y[n]-y[n-1]}{T}$, and each sample has noise of standard deviation $\sigma$. How noisy is the $D$ term, and why does faster sampling make it worse?
. Dua derau yang nggak berkorelasi: ragamnya $\frac{2\sigma^2}{T^2}$, simpangannya $\frac{\sqrt2\,\sigma}{T}K_d$. Dengan $\sigma = 0.001$, $T = 1$ ms, $K_d = 0.15$: 0.21, padahal suku $P$ hanya berderau $4.2\cdot0.001$. ¦ Two uncorrelated noises: variance $\frac{2\sigma^2}{T^2}$, deviation $\frac{\sqrt2\,\sigma}{T}K_d$. With $\sigma = 0.001$, $T = 1$ ms, $K_d = 0.15$: 0.21, while the $P$ term has only $4.2\cdot0.001$.
. Sinyalnya berubah sebanding $T$, deraunya nggak. Obatnya low-pass: $\frac{K_ds}{1+T_fs}$ dengan $T_f \approx \frac{T_d}{10}$. Penguatan frekuensi tingginya terbatas di $\frac{K_d}{T_f}$, berapa pun $T$. ¦ The signal changes in proportion to $T$, the noise does not. The cure is a low-pass: $\frac{K_ds}{1+T_fs}$ with $T_f \approx \frac{T_d}{10}$. Its high-frequency gain is limited to $\frac{K_d}{T_f}$, whatever $T$ is.
}
{ Untuk $P = \frac{b}{s+a}$, orang sering memilih PI dengan $\frac{K_i}{K_p} = a$ supaya kutub $P$ hilang. Hitung respons terhadap perintah **dan** terhadap gangguan di masukan $P$. Kapan ide ini buruk? ¦ For $P = \frac{b}{s+a}$ people often choose PI with $\frac{K_i}{K_p} = a$ so that the pole of $P$ cancels. Work out the response to a command **and** to a disturbance at the input of $P$. When is this a bad idea?
. $L = \frac{K_p(s+a)}{s}\cdot\frac{b}{s+a} = \frac{bK_p}{s}$, jadi $T = \frac{bK_p}{s+bK_p}$: orde satu yang bersih. ¦ $L = \frac{K_p(s+a)}{s}\cdot\frac{b}{s+a} = \frac{bK_p}{s}$, so $T = \frac{bK_p}{s+bK_p}$: clean first order.
. Tapi $\frac{Y}{D} = \frac{P}{1+L} = \frac{bs}{(s+a)(s+bK_p)}$. Kutub $-a$ **masih ada**. Kalau $a$ kecil (oven dengan konstanta waktu satu jam), gangguan meluruh selama satu jam walaupun perintah diikuti dalam satu menit. ¦ But $\frac{Y}{D} = \frac{P}{1+L} = \frac{bs}{(s+a)(s+bK_p)}$. The pole $-a$ **is still there**. If $a$ is small (an oven with a one-hour time constant), disturbances take an hour to die although commands are followed in a minute.
. Untuk sistem lambat, pakai $\frac{K_i}{K_p}$ yang jauh lebih besar dari $a$ dan haluskan perintahnya. Kutub yang dibatalkan nggak hilang, cuma nggak terlihat dari satu arah. ¦ For slow plants use a $\frac{K_i}{K_p}$ much larger than $a$ and smooth the command instead. A cancelled pole is not gone, only invisible from one side.
}
{ Tulis PID dalam bentuk **inkremental** $\Delta u[n] = u[n]-u[n-1]$ dan tunjukkan kenapa bentuk itu anti-windup dengan sendirinya. ¦ Write PID in **incremental** form $\Delta u[n] = u[n]-u[n-1]$ and show why that form is anti-windup by itself.
= \Delta u[n] = K_p(e[n]-e[n-1]) + K_iT\,e[n] + \frac{K_d}{T}\left(e[n]-2e[n-1]+e[n-2]\right)
. Integratornya sekarang adalah $u$ sendiri: $u[n] = \mathrm{sat}(u[n-1] + \Delta u[n])$. Karena yang disimpan nilai yang **sudah dipotong**, nggak ada yang bisa menumpuk. Begitu $e$ berkurang, $u$ langsung bisa turun. ¦ The integrator is now $u$ itself: $u[n] = \mathrm{sat}(u[n-1] + \Delta u[n])$. Since the stored value is the **clipped** one, nothing can pile up. As soon as $e$ shrinks, $u$ can come down.
. Bonusnya: pindah dari mode manual ke otomatis nggak membuat lompatan, karena $u[n-1]$ apa pun jadi titik awal yang sah. Harganya: tanpa suku $I$, bentuk ini nggak punya ingatan tentang nilai $u$ yang benar. ¦ A bonus: switching from manual to automatic causes no jump, because any $u[n-1]$ is a valid starting point. The price: without an $I$ term this form has no memory of the right level of $u$.
}
? Suku mana yang menghapus galat tunak akibat gangguan konstan? ¦ Which term removes the steady error from a constant disturbance?
+ I
- P
- D
- P dan D bersama ¦ P and D together
^ Hanya integrator yang bisa mengeluarkan nilai bukan nol dengan masukan nol. ¦ Only an integrator can put out a non-zero value with zero input.
? Loop berayun dengan lonjakan besar tapi galat tunaknya nol. Langkah pertama yang masuk akal? ¦ A loop swings with a large overshoot but has zero steady error. A sensible first step?
+ Naikkan $K_d$ atau turunkan $K_i$ ¦ Raise $K_d$ or lower $K_i$
- Naikkan $K_i$ ¦ Raise $K_i$
- Naikkan $K_p$ banyak ¦ Raise $K_p$ a lot
- Hapus $K_d$ ¦ Remove $K_d$
^ $K_d$ menambah redaman, $K_i$ menguranginya. ¦ $K_d$ adds damping, $K_i$ takes it away.
? $P = \frac{2}{s(s+3)}$, $K_p = 5$, $K_d = 1$. $K_i$ terbesar yang stabil? ¦ $P = \frac{2}{s(s+3)}$, $K_p = 5$, $K_d = 1$. The largest stable $K_i$?
+ 25
- 15
- 50
- 10
^ $(3+2)\cdot5$.
? Setelan melompat dan $D$ dihitung dari $e$. Apa yang terjadi di $u$? ¦ The setpoint jumps and $D$ is computed from $e$. What happens to $u$?
+ Sentakan besar sesaat ¦ A large momentary kick
- Nggak ada ¦ Nothing
- $u$ turun pelan ¦ $u$ falls slowly
- $u$ berayun terus ¦ $u$ swings forever
^ Turunan tangga adalah impuls. Hitung $D$ dari $-y$ dan sentakannya hilang. ¦ The derivative of a step is an impulse. Compute $D$ from $-y$ and the kick is gone.
? Windup hanya muncul kalau ada... ¦ Windup appears only when there is...
+ Suku $I$ dan aktuator yang jenuh ¦ An $I$ term and a saturating actuator
- Suku $D$ dan derau ¦ A $D$ term and noise
- Sistem yang nggak stabil ¦ An unstable plant
- Tunda ¦ Delay
^ Tanpa saturasi model linearnya berlaku, tanpa $I$ nggak ada yang menumpuk. ¦ Without saturation the linear model holds, without $I$ nothing piles up.
? Loop berayun tetap di $K_p = 20$ dengan periode 0.8 s. $K_p$ dan $T_i$ menurut Ziegler-Nichols untuk PID? ¦ A loop swings steadily at $K_p = 20$ with period 0.8 s. $K_p$ and $T_i$ by Ziegler-Nichols for PID?
+ 12; 0.4 s
- 12; 0.1 s
- 10; 0.8 s
- 20; 0.4 s
^ $0.6K_u$ dan $\frac{T_u}{2}$. ¦ $0.6K_u$ and $\frac{T_u}{2}$.
`),
];
