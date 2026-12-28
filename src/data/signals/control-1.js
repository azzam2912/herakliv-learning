// Modelling and control, part 1: models, pole positions, steady error, PID. Notation: ../notation.js.
// Second calculations for exams and practice are in tests/control.js.
import { lesson } from '../notation.js';

export const CONTROL_MODEL = [
lesson('ko-umpan-balik', 'ko-model', 'Kenapa umpan balik ¦ Why feedback', 'Bab ini menjelaskan apa yang didapat dan apa yang dibayar kalau sebuah sistem mengukur keluarannya sendiri dan memperbaikinya. ¦ This chapter explains what is gained and what is paid when a system measures its own output and corrects it.', String.raw`
. Kamu ingin sebuah mobil melaju dengan 25 m/s. Cara yang pertama: hitung gaya yang dibutuhkan dari massa mobil dan hambatan udaranya, lalu setel gasnya sekali saja. Cara ini sebaik pengetahuanmu tentang mobil itu, dan ia gagal begitu jalannya menanjak. Cara yang kedua: ukur kecepatannya terus-menerus, dan tekan gas sebanding dengan kekurangannya. Cara ini tidak perlu tahu bahwa ada tanjakan. ¦ You want a car to run at 25 m/s. The first way: work out the force needed from the car’s mass and its air drag, then set the throttle once. This way is as good as your knowledge of the car, and it fails as soon as the road climbs. The second way: measure the speed all the time, and press the throttle in proportion to the shortfall. This way need not know that there is a hill.
: Loop terbuka ¦ Open loop :: Pengendalian tanpa mengukur hasilnya. Perintahnya dihitung hanya dari model sistem. ¦ Control without measuring the result. The command is computed from a model of the system only.
: Loop tertutup (umpan balik) ¦ Closed loop (feedback) :: Pengendalian yang mengukur keluaran, membandingkannya dengan tujuan, dan menghitung perintah dari selisihnya. ¦ Control that measures the output, compares it with the goal, and computes the command from the difference.
. Deretan bab tentang kontrol ini membahas apa yang didapat dan apa yang dibayar oleh cara yang kedua. Di gambar berikut semua bagiannya diberi nama. ¦ This series of chapters on control is about what the second way gains and what it costs. The following picture names all its parts.
@ loop-kontrol Loop kontrol dengan pengendali $C$, sistem $P$, gangguan $d$ dan derau sensor $n$. ¦ A control loop with controller $C$, plant $P$, disturbance $d$ and sensor noise $n$.
| Simbol ¦ Symbol | Nama dan arti ¦ Name and meaning | Contoh di mobil ¦ In the car |
| $r$ | Acuan: nilai yang diinginkan ¦ Reference: the wanted value | 25 m/s |
| $y$ | Keluaran: nilai yang sebenarnya ¦ Output: the actual value | Kecepatan mobil ¦ The car’s speed |
| $e$ | Galat: acuan dikurangi hasil ukur ¦ Error: the reference minus the measurement | Kekurangan kecepatan ¦ The shortfall in speed |
| $u$ | Perintah ke sistem ¦ Command to the plant | Gaya dorong mesin ¦ The driving force |
| $C$ | Pengendali: menghitung $u$ dari $e$ ¦ Controller: computes $u$ from $e$ | Program di komputer mobil ¦ The program in the car’s computer |
| $P$ | Sistem yang dikendalikan (plant) ¦ The system being controlled (plant) | Mobilnya sendiri ¦ The car itself |
| $d$ | Gangguan yang masuk bersama $u$ ¦ Disturbance that enters together with $u$ | Tanjakan ¦ The hill |
| $n$ | Derau sensor ¦ Sensor noise | Kesalahan spidometer ¦ The error of the speedometer |
. $P$ dan $C$ kita tulis sebagai [fungsi alih](#/signals/lessons/laplace-dua-sisi), yaitu perbandingan transformasi Laplace keluaran dan masukannya. Di bab [umpan balik](#/signals/lessons/umpan-balik) kita sudah menurunkan rumus Black untuk satu masukan. Sekarang kita masukkan **semua** sinyal sekaligus. Dari gambar terbaca $y = P(u + d)$ dan $u = C(r - y - n)$. Selesaikan untuk $y$, dengan $L = PC$: ¦ We write $P$ and $C$ as [transfer functions](#/signals/lessons/laplace-dua-sisi), the ratio of the Laplace transforms of output and input. In the chapter on [feedback](#/signals/lessons/umpan-balik) we derived Black’s formula for one input. Now we put in **all** the signals at once. From the picture we read $y = P(u + d)$ and $u = C(r - y - n)$. Solve for $y$, with $L = PC$:
= y = \underbrace{\frac{L}{1+L}}_{T}\,r \;+\; \frac{P}{1+L}\,d \;-\; \frac{L}{1+L}\,n
: Penguatan loop $L$ ¦ Loop gain $L$ :: Hasil kali $PC$ dari semua penguatan yang dilewati sinyal dalam satu putaran di dalam loop. ¦ The product $PC$ of all the gains a signal passes in one trip around the loop.
# Dua fungsi yang menentukan segalanya ¦ The two functions that decide everything
: Kepekaan $S$ ¦ Sensitivity $S$ :: $S = \frac{1}{1+L}$. Ia menentukan seberapa besar gangguan dan kesalahan model yang tersisa di keluaran. ¦ $S = \frac{1}{1+L}$. It decides how much of a disturbance or a model error remains at the output.
: Kepekaan pelengkap $T$ ¦ Complementary sensitivity $T$ :: $T = \frac{L}{1+L}$, yaitu fungsi alih dari acuan ke keluaran. Idealnya ia sama dengan 1. ¦ $T = \frac{L}{1+L}$, the transfer function from the reference to the output. Ideally it equals 1.
{! $S = \frac{1}{1+L}$ dan $T = \frac{L}{1+L}$ memenuhi $S + T = 1$, dan kesalahan relatif $T$ adalah $S$ kali kesalahan relatif $P$: $\frac{dT/T}{dP/P} = S$. ¦ $S = \frac{1}{1+L}$ and $T = \frac{L}{1+L}$ satisfy $S + T = 1$, and the relative error of $T$ is $S$ times the relative error of $P$: $\frac{dT/T}{dP/P} = S$.
. **Asumsi:** $P$ dan $C$ linear dan tidak berubah terhadap waktu, loopnya stabil, dan perubahan $P$ kecil. ¦ **Assumptions:** $P$ and $C$ are linear and time invariant, the loop is stable, and the change in $P$ is small.
. **Langkah 1: jumlahnya.** $\frac{1}{1+L} + \frac{L}{1+L} = \frac{1+L}{1+L} = 1$. ¦ **Step 1: the sum.** $\frac{1}{1+L} + \frac{L}{1+L} = \frac{1+L}{1+L} = 1$.
. **Langkah 2: kepekaannya.** Turunkan $T = \frac{PC}{1+PC}$ terhadap $P$ dengan aturan hasil bagi, lalu kalikan dengan $\frac PT$ supaya menjadi perbandingan kesalahan relatif: ¦ **Step 2: the sensitivity.** Differentiate $T = \frac{PC}{1+PC}$ with respect to $P$ using the quotient rule, then multiply by $\frac PT$ to get a ratio of relative errors:
= \frac{dT}{dP} = \frac{C}{(1+PC)^2} \quad\Rightarrow\quad \frac{dT}{dP}\cdot\frac{P}{T} = \frac{PC}{(1+PC)^2}\cdot\frac{1+PC}{PC} = \frac{1}{1+PC} = S \qquad\blacksquare
. **Artinya.** Kalau $L = 99$, kesalahan 10% pada model mobil hanya menjadi 0.1% di hasilnya. Untuk perubahan yang **besar** dari $P$ ke $P'$ ada juga rumus yang tepat: $\frac{T'-T}{T'} = S\,\frac{P'-P}{P'}$, dengan $S$ dari sistem yang lama. ¦ **What it means.** If $L = 99$, a 10% error in the model of the car becomes only 0.1% in the result. For a **large** change from $P$ to $P'$ there is also an exact formula: $\frac{T'-T}{T'} = S\,\frac{P'-P}{P'}$, with $S$ taken from the old system.
. **Batas berlakunya:** di satu frekuensi yang sama $S$ dan $T$ tidak bisa sama-sama kecil. $S$ yang kecil menolak gangguan, $T$ yang kecil menolak derau sensor. Jalan keluarnya adalah membagi menurut frekuensi. Kecilkan $S$ di frekuensi rendah, tempat perintah dan gangguan berada. Kecilkan $T$ di frekuensi tinggi, tempat derau berada. ¦ **Where it stops:** at one and the same frequency $S$ and $T$ cannot both be small. A small $S$ rejects disturbances, a small $T$ rejects sensor noise. The way out is to divide the work by frequency. Make $S$ small at low frequencies, where commands and disturbances live. Make $T$ small at high frequencies, where the noise lives.
}
| Yang kamu inginkan ¦ What you want | Yang harus kecil ¦ What must be small | Syarat pada $L$ ¦ Condition on $L$ |
| Mengikuti acuan ¦ Following the reference | $S$ | $\lvert L\rvert \gg 1$ |
| Menahan gangguan ¦ Resisting disturbances | $PS$ | $\lvert C\rvert \gg 1$ |
| Menahan perubahan $P$ ¦ Resisting changes in $P$ | $S$ | $\lvert L\rvert \gg 1$ |
| Mengabaikan derau sensor ¦ Ignoring sensor noise | $T$ | $\lvert L\rvert \ll 1$ |
{= Sebuah mobil bermassa 1200 kg punya hambatan $b = 60$ N·s/m, jadi $P = \frac{1}{1200s+60}$ dari gaya ke kecepatan. Mobil itu masuk tanjakan 4%. Bandingkan loop terbuka dengan loop tertutup $C = K = 1200$ N per m/s, yang ditambahkan di atas gaya untuk jalan datar, 1500 N. ¦ A car of mass 1200 kg has drag $b = 60$ N·s/m, so $P = \frac{1}{1200s+60}$ from force to speed. The car enters a 4% slope. Compare open loop with a closed loop $C = K = 1200$ N per m/s, added on top of the force for a flat road, 1500 N.
. **Gangguannya.** Tanjakan menarik mobil ke belakang dengan $1200\cdot9.8\cdot0.04 = 470.4$ N. ¦ **The disturbance.** The slope pulls the car back with $1200\cdot9.8\cdot0.04 = 470.4$ N.
. **Loop terbuka.** Kecepatannya turun $\frac{470.4}{60} = 7.84$ m/s, dengan konstanta waktu $\frac{1200}{60} = 20$ s. Jadi dari 25 menjadi 17 m/s. ¦ **Open loop.** The speed falls by $\frac{470.4}{60} = 7.84$ m/s, with time constant $\frac{1200}{60} = 20$ s. So it goes from 25 to 17 m/s.
. **Loop tertutup.** Fungsi alih dari gangguan adalah $\frac{P}{1+PK} = \frac{1}{1200s + 1260}$. Kecepatannya hanya turun $\frac{470.4}{1260} = 0.373$ m/s, dengan konstanta waktu 0.95 s. Itu 21 kali lebih kecil, karena $1 + L(0) = 1 + \frac{1200}{60} = 21$. ¦ **Closed loop.** The transfer function from the disturbance is $\frac{P}{1+PK} = \frac{1}{1200s + 1260}$. The speed falls by only $\frac{470.4}{1260} = 0.373$ m/s, with time constant 0.95 s. That is 21 times smaller, because $1 + L(0) = 1 + \frac{1200}{60} = 21$.
. **Harganya.** Kekurangan 5 m/s meminta gaya $6000$ N, dan di 25 m/s itu daya 150 kW. Penguatan selalu dibatasi oleh **aktuator**, yaitu alat yang mewujudkan perintahnya, di sini mesin. ¦ **The price.** A shortfall of 5 m/s asks for a force of $6000$ N, which at 25 m/s is a power of 150 kW. Gain is always limited by the **actuator**, the device that carries out the command, here the engine.
}
& ko-mobil Kecepatan mobil saat jalan mulai menanjak di detik ke-5. Geser $K$ mulai dari 0, yaitu loop terbuka. ¦ The speed of the car when the road starts climbing at 5 s. Move $K$ up from 0, which is open loop.
# Umpan balik meluruskan yang bengkok ¦ Feedback straightens what is bent
. Tidak ada aktuator yang benar-benar linear. Katup yang dibuka dua kali lebih lebar tidak mengalirkan air dua kali lebih banyak. Umpan balik memperbaiki hal ini juga. ¦ No actuator is truly linear. A valve opened twice as wide does not pass twice as much water. Feedback repairs this too.
{! Misalkan aktuatornya nonlinear, $y = f(u)$ dengan $m \le f'(u) \le M$, $m > 0$, dan $u = K(r-y)$. Maka kemiringan $r \to y$ selalu di antara $\frac{Km}{1+Km}$ dan $\frac{KM}{1+KM}$. ¦ Let the actuator be nonlinear, $y = f(u)$ with $m \le f'(u) \le M$, $m > 0$, and $u = K(r-y)$. Then the slope of $r \to y$ always lies between $\frac{Km}{1+Km}$ and $\frac{KM}{1+KM}$.
. **Asumsi:** $f$ punya turunan, dan perubahannya cukup lambat sehingga dinamikanya boleh diabaikan. ¦ **Assumptions:** $f$ has a derivative, and the changes are slow enough that its dynamics may be ignored.
. **Langkah 1: turunkan loopnya.** Turunkan $y = f(K(r-y))$ terhadap $r$ dengan aturan rantai: ¦ **Step 1: differentiate the loop.** Differentiate $y = f(K(r-y))$ with respect to $r$ using the chain rule:
= y' = f'(u)\,K\,(1 - y') \quad\Rightarrow\quad y' = \frac{Kf'(u)}{1+Kf'(u)}
. **Langkah 2: pakai kemonotonan.** Fungsi $x \mapsto \frac{Kx}{1+Kx}$ selalu naik, jadi batas untuk $f'$ langsung menjadi batas untuk $y'$. $\blacksquare$ ¦ **Step 2: use monotonicity.** The function $x \mapsto \frac{Kx}{1+Kx}$ always increases, so bounds on $f'$ turn directly into bounds on $y'$. $\blacksquare$
. **Artinya.** Untuk $K$ yang besar kedua batasnya mendekati 1. Hubungan dari acuan ke keluaran menjadi hampir lurus, walaupun aktuatornya bengkok. ¦ **What it means.** For large $K$ both bounds approach 1. The relation from reference to output becomes almost straight, although the actuator is bent.
. **Batas berlakunya:** begitu aktuatornya **jenuh**, artinya sudah di batas kemampuannya, $f' = 0$. Batas bawahnya menjadi nol, dan umpan balik tidak menolong lagi. Itu dibahas di bab [PID](#/signals/lessons/ko-pid). ¦ **Where it stops:** once the actuator **saturates**, meaning it is at the limit of what it can do, $f' = 0$. The lower bound becomes zero, and feedback no longer helps. That is discussed in the chapter on [PID](#/signals/lessons/ko-pid).
}
{= Sebuah katup dengan kemiringan yang berubah antara 0.2 dan 1 dipasang di loop dengan $K = 100$. Seberapa lurus hasilnya? Apa yang terjadi kalau sensornya salah 2%? ¦ A valve whose slope varies between 0.2 and 1 is put in a loop with $K = 100$. How straight is the result? What happens if the sensor is off by 2%?
. **Kelurusannya.** Kemiringannya di antara $\frac{20}{21} = 0.952$ dan $\frac{100}{101} = 0.990$. Perbandingan 5 : 1 menjadi 1.04 : 1. ¦ **The straightness.** The slope lies between $\frac{20}{21} = 0.952$ and $\frac{100}{101} = 0.990$. A ratio of 5 : 1 becomes 1.04 : 1.
. **Kesalahan sensor.** Sensor yang membaca $1.02y$ membuat loop menyamakan $1.02y$ dengan $r$. Jadi $y$ meleset hampir 2% penuh. ¦ **The sensor error.** A sensor that reads $1.02y$ makes the loop match $1.02y$ to $r$. So $y$ is off by almost the full 2%.
. **Artinya.** Loop mempercayai sensornya. **Ketelitian sistem tidak pernah melebihi ketelitian sensornya**. ¦ **What it means.** The loop trusts its sensor. **The system is never more accurate than its sensor**.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula | Artinya ¦ Meaning |
| Penguatan loop ¦ Loop gain | $L = PC$ | Penguatan sekali putaran ¦ The gain of one trip around |
| Kepekaan ¦ Sensitivity | $S = \frac{1}{1+L}$ | Sisa gangguan dan kesalahan model ¦ What is left of disturbances and model errors |
| Kepekaan pelengkap ¦ Complementary sensitivity | $T = \frac{L}{1+L}$ | Dari acuan, dan dari derau sensor, ke keluaran ¦ From the reference, and from sensor noise, to the output |
| Hubungan keduanya ¦ How they are related | $S + T = 1$ | Tidak bisa sama-sama kecil ¦ They cannot both be small |
# Tantangan ¦ Challenges
{ **Dua loop kecil atau satu loop besar?** Kamu punya dua tahap penguat, masing-masing $100 \pm 10\%$, dan butuh penguatan total sekitar 100. Mana yang lebih teliti: umpan balik di setiap tahap, atau satu umpan balik di sekeliling keduanya? ¦ **Two small loops or one big loop?** You have two amplifier stages, each $100 \pm 10\%$, and need a total gain near 100. Which is more accurate: feedback around each stage, or one feedback loop around both?
. **Per tahap.** Setiap tahap dibuat berpenguatan 10, jadi $1 + L = 10$ dan kesalahannya $\frac{10\%}{10} = 1\%$. Kedua tahap bersama memberi 2%. ¦ **Per stage.** Each stage is set to a gain of 10, so $1 + L = 10$ and its error is $\frac{10\%}{10} = 1\%$. The two stages together give 2%.
. **Satu loop.** Penguatan depannya $10^4 \pm 20\%$ dan dibuat menjadi 100, jadi $1 + L = 100$ dan kesalahannya 0.2%. Itu sepuluh kali lebih baik dengan komponen yang sama. ¦ **One loop.** The forward gain is $10^4 \pm 20\%$ and is set to 100, so $1 + L = 100$ and the error is 0.2%. That is ten times better with the same parts.
. **Harganya.** Dua tahap di dalam satu loop membawa dua kali geseran fase, dan itu mengancam kestabilan. Batasnya dihitung di bab [Bode dan margin](#/signals/lessons/ko-margin). ¦ **The price.** Two stages inside one loop bring twice the phase shift, and that threatens stability. The limit is worked out in the chapter on [Bode and margins](#/signals/lessons/ko-margin).
}
{ **Gangguan di tengah.** Sebuah gangguan $d$ masuk di antara dua tahap: $y = P_2(P_1Ke + d)$. Buktikan bahwa untuk meredamnya hanya penguatan **sebelum** titik masuknya yang berguna. ¦ **A disturbance in the middle.** A disturbance $d$ enters between two stages: $y = P_2(P_1Ke + d)$. Prove that only the gain **before** its entry point helps to suppress it.
. **Langkah 1: selesaikan loopnya.** Ambil $r = 0$, jadi $e = -y$. Maka $y(1 + P_1P_2K) = P_2d$, dan ¦ **Step 1: solve the loop.** Take $r = 0$, so $e = -y$. Then $y(1 + P_1P_2K) = P_2d$, and
= \frac{y}{d} = \frac{P_2}{1+P_1P_2K} \approx \frac{1}{P_1K} \quad (|L| \gg 1)
. **Langkah 2: baca hasilnya.** $P_2$ hilang. Menaikkan $P_2$ menaikkan penguatan loop, tetapi juga menaikkan gangguannya, dan keduanya saling menghapus. $\blacksquare$ ¦ **Step 2: read the result.** $P_2$ is gone. Raising $P_2$ raises the loop gain, but it also raises the disturbance, and the two cancel. $\blacksquare$
. **Artinya.** Karena itu tahap pertama sebuah penguat harus yang paling bersih, dan integrator pengendali ditaruh sebelum tempat masuknya gangguan. ¦ **What it means.** That is why the first stage of an amplifier must be the cleanest, and why the integrator of a controller is placed before the point where the disturbance enters.
}
{ **Membela loop terbuka.** Seseorang mengusulkan loop terbuka $C = \frac{1}{P}$ yang disetel sempurna: "Galatnya nol, jadi umpan balik tidak perlu." Di mana argumennya gagal, dan kapan ia benar? ¦ **In defence of open loop.** Someone proposes a perfectly tuned open loop $C = \frac{1}{P}$: "The error is zero, so feedback is not needed." Where does the argument fail, and when is it right?
. **Kegagalan 1: kesalahan model.** Di loop terbuka $\frac{dT/T}{dP/P} = 1$. Setiap persen kesalahan model menjadi satu persen galat. ¦ **Failure 1: model error.** In open loop $\frac{dT/T}{dP/P} = 1$. Each percent of model error becomes one percent of output error.
. **Kegagalan 2: gangguan.** $d$ diteruskan utuh sebagai $Pd$. ¦ **Failure 2: disturbances.** $d$ passes through whole, as $Pd$.
. **Kegagalan 3: sistem yang tidak stabil.** Kalau $P$ punya kutub di setengah bidang kanan, pembatalannya tidak pernah tepat, dan keadaan di dalamnya membesar tanpa batas. ¦ **Failure 3: unstable plants.** If $P$ has a pole in the right half-plane, the cancellation is never exact, and the state inside grows without bound.
. **Kapan ia benar.** Loop terbuka cukup kalau modelnya baik, tidak ada gangguan, dan sensornya mahal atau berderau. Motor langkah di printer bekerja begitu. Yang terbaik biasanya **gabungan**. **Umpan maju** memberi sebagian besar $u$ dari model, dan umpan balik membereskan sisanya. Gaya jalan datar 1500 N di contoh mobil adalah umpan maju. ¦ **When it is right.** Open loop is enough when the model is good, there is no disturbance, and the sensor is costly or noisy. Stepper motors in printers work this way. The best is usually **both**. **Feedforward** supplies most of $u$ from the model, and feedback cleans up the rest. The flat-road force of 1500 N in the car example is feedforward.
}
? Di frekuensi rendah $L = 49$. Penguatan $P$ turun 10%. Kira-kira berapa perubahan $T$? ¦ At low frequency $L = 49$. The gain of $P$ falls by 10%. By about how much does $T$ change?
+ 0.2%
- 10%
- 2%
- 0.02%
^ $S = \frac1{50}$, jadi perubahannya $\frac{10\%}{50}$. ¦ $S = \frac1{50}$, so the change is $\frac{10\%}{50}$.
? Apa yang terjadi pada derau sensor di frekuensi dengan $|L| \gg 1$? ¦ What happens to sensor noise at frequencies where $|L| \gg 1$?
+ Muncul utuh di keluaran ¦ It appears in full at the output
- Ditekan sebesar $1 + L$ ¦ It is suppressed by $1 + L$
- Dikuatkan sebesar $L$ ¦ It is amplified by $L$
- Hanya muncul di galat ¦ It appears only in the error
^ Koefisiennya $-T \approx -1$. Loop mengira derau itu gerakan yang sungguhan dan mengikutinya. ¦ Its coefficient is $-T \approx -1$. The loop takes the noise for real motion and follows it.
? Mengapa $S$ dan $T$ tidak bisa sama-sama 0.1 di satu frekuensi? ¦ Why can’t $S$ and $T$ both be 0.1 at one frequency?
+ Karena $S + T = 1$ ¦ Because $S + T = 1$
- Karena loopnya menjadi tidak stabil ¦ Because the loop becomes unstable
- Karena aktuatornya jenuh ¦ Because the actuator saturates
- Bisa, asal $C$ cukup rumit ¦ They can, if $C$ is complicated enough
^ Itu identitas aljabar yang berlaku untuk $C$ apa pun. ¦ It is an algebraic identity that holds for any $C$.
? Sebuah loop dengan $K$ sangat besar memakai termometer yang selalu membaca 1 °C terlalu tinggi. Bagaimana suhu yang sebenarnya? ¦ A loop with very large $K$ uses a thermometer that always reads 1 °C too high. What is the true temperature like?
+ Hampir 1 °C terlalu rendah ¦ Almost 1 °C too low
- Tepat di nilai acuan ¦ Exactly at the reference
- 1 °C terlalu tinggi ¦ 1 °C too high
- $\frac{1}{1+K}$ °C terlalu rendah ¦ $\frac{1}{1+K}$ °C too low
^ Loop membuat **bacaannya** benar. Kesalahan sensor tidak ditekan. ¦ The loop makes the **reading** right. Sensor errors are not suppressed.
? Umpan balik proporsional $K$ dipasang di $P = \frac{1}{s+1}$. Selain memperkecil galat, apa akibat $K$ yang besar? ¦ Proportional feedback $K$ is put around $P = \frac{1}{s+1}$. Besides shrinking the error, what does a large $K$ do?
+ Membuat loopnya lebih cepat ¦ It makes the loop faster
- Membuat loopnya lebih lambat ¦ It makes the loop slower
- Membuat loopnya berayun ¦ It makes the loop oscillate
- Tidak mengubah kecepatannya ¦ It leaves the speed unchanged
^ Kutubnya pindah dari $-1$ ke $-(1+K)$. ¦ The pole moves from $-1$ to $-(1+K)$.
? Sebuah gangguan masuk tepat di keluaran $y$, setelah $P$. Apa fungsi alihnya ke $y$? ¦ A disturbance enters right at the output $y$, after $P$. What is its transfer function to $y$?
+ $S$
- $T$
- $PS$
- $1$
^ $y = d - Ly$, jadi $y = \frac{d}{1+L}$. ¦ $y = d - Ly$, so $y = \frac{d}{1+L}$.
`),

lesson('ko-linearisasi', 'ko-model', 'Pemodelan dan linearisasi ¦ Modelling and linearisation', 'Bab ini menjelaskan cara membuat model dari hukum fisika, dan mengapa teori linear tetap berguna untuk benda yang tidak linear. ¦ This chapter explains how to build a model from physical laws, and why linear theory is still useful for things that are not linear.', String.raw`
. Untuk merancang sebuah pengendali kita butuh persamaan yang mengatakan bagaimana sistemnya bergerak. Persamaan itu datang dari hukum fisika: hukum Newton untuk massa, hukum Kirchhoff untuk rangkaian, dan kekekalan energi untuk panas. ¦ To design a controller we need equations that say how the system moves. These equations come from physical laws: Newton’s law for masses, Kirchhoff’s laws for circuits, and conservation of energy for heat.
: Keadaan $x$ ¦ State $x$ :: Kumpulan besaran yang harus diketahui sekarang supaya gerakan selanjutnya bisa dihitung. Biasanya itu besaran yang menyimpan energi atau materi: posisi, kecepatan, arus induktor, suhu. ¦ The set of quantities that must be known now in order to compute the motion that follows. Usually these are quantities that store energy or matter: position, velocity, inductor current, temperature.
. Dengan masukan $u$, model selalu bisa ditulis sebagai persamaan orde satu untuk keadaannya. Titik di atas huruf berarti turunan terhadap waktu: ¦ With input $u$, the model can always be written as a first-order equation for the state. A dot over a letter means a derivative with respect to time:
= \dot x = f(x, u)
# Motor DC ¦ The DC motor
. Motor arus searah adalah contoh yang akan sering kita pakai. Di dalamnya ada dua cerita, satu listrik dan satu mekanik, yang terhubung oleh magnetnya. Arus $i$ memberi torsi $K_mi$. Putaran dengan kecepatan sudut $\omega$ memberi **tegangan balik** $K_m\omega$, karena kumparan yang berputar di medan magnet juga bekerja sebagai generator. ¦ The direct-current motor is an example we will use often. It contains two stories, one electrical and one mechanical, linked by its magnet. A current $i$ gives a torque $K_mi$. Rotation at angular velocity $\omega$ gives a **back voltage** $K_m\omega$, because a coil turning in a magnetic field also works as a generator.
. Konstanta $K_m$ di kedua rumus itu sama. Daya listrik yang hilang di tegangan balik, $K_m\omega\cdot i$, muncul sebagai daya mekanik, torsi kali kecepatan sudut, $K_mi\cdot\omega$. Sekarang tulis hukum Newton untuk putaran dan hukum Kirchhoff untuk kumparannya: ¦ The constant $K_m$ is the same in both formulas. The electrical power lost in the back voltage, $K_m\omega\cdot i$, appears as mechanical power, torque times angular velocity, $K_mi\cdot\omega$. Now write Newton’s law for the rotation and Kirchhoff’s law for the coil:
= J\dot\omega = K_mi - b\omega \qquad L\,\dot i = V - Ri - K_m\omega
. Di sini $J$ adalah momen inersia rotor, $b$ gesekannya, $V$ tegangan yang diberikan, dan $R$ dan $L$ hambatan dan induktansi kumparan. Keadaannya $x = (\omega, i)$. ¦ Here $J$ is the moment of inertia of the rotor, $b$ its friction, $V$ the applied voltage, and $R$ and $L$ the resistance and inductance of the coil. The state is $x = (\omega, i)$.
{= Sebuah motor kecil punya $R = 2$ Ω, $L = 1$ mH, $K_m = 0.05$ N·m/A, $J = 10^{-4}$ kg·m² dan $b = 10^{-5}$ N·m·s. Cari fungsi alih dari $V$ ke $\omega$, lalu sederhanakan. ¦ A small motor has $R = 2$ Ω, $L = 1$ mH, $K_m = 0.05$ N·m/A, $J = 10^{-4}$ kg·m² and $b = 10^{-5}$ N·m·s. Find the transfer function from $V$ to $\omega$, then simplify it.
. **Fungsi alihnya.** Ganti turunan dengan $s$ di kedua persamaan, dan hilangkan $i$: ¦ **The transfer function.** Replace derivatives by $s$ in both equations, and eliminate $i$:
= \frac{\Omega}{V} = \frac{K_m}{(Ls+R)(Js+b) + K_m^2}
. **Sederhanakan.** Kutubnya $-12.7$ dan $-1987$ rad/s. Yang kedua datang dari $L/R = 0.5$ ms dan 157 kali lebih cepat. Transiennya habis sebelum motornya sempat bergerak, jadi $L$ boleh dibuang: ¦ **Simplify.** The poles are $-12.7$ and $-1987$ rad/s. The second comes from $L/R = 0.5$ ms and is 157 times faster. Its transient is over before the motor has had time to move, so $L$ may be dropped:
= \frac{\Omega}{V} \approx \frac{K_m}{RJs + Rb + K_m^2} = \frac{19.8}{0.0794s + 1}
. **Artinya.** $K_m^2 = 0.0025$ jauh lebih besar dari $Rb = 0.00002$. Jadi yang mengerem motor ini adalah tegangan baliknya, bukan gesekannya. Motor DC punya umpan balik bawaan. ¦ **What it means.** $K_m^2 = 0.0025$ is far larger than $Rb = 0.00002$. So what brakes this motor is its back voltage, not its friction. A DC motor has built-in feedback.
}
# Linearisasi ¦ Linearisation
. Persamaan motor kebetulan linear. Kebanyakan benda tidak begitu: gaya magnet sebanding dengan kuadrat arus, dan gravitasi pada bandul sebanding dengan $\sin\theta$. Tetapi pengendali biasanya menjaga sistem di dekat **satu** titik kerja, dan di dekat satu titik setiap kurva yang mulus tampak lurus. ¦ The motor’s equations happen to be linear. Most things are not: magnetic force is proportional to the square of the current, and gravity on a pendulum to $\sin\theta$. But a controller usually keeps a system near **one** operating point, and near one point every smooth curve looks straight.
: Titik setimbang ¦ Equilibrium :: Pasangan $(x_0, u_0)$ dengan $f(x_0, u_0) = 0$. Kalau sistem mulai di sana, ia diam di sana. ¦ A pair $(x_0, u_0)$ with $f(x_0, u_0) = 0$. If the system starts there, it stays there.
: Linearisasi ¦ Linearisation :: Mengganti $f$ di sekitar titik setimbang dengan suku pertama deret Taylornya. ¦ Replacing $f$ near an equilibrium by the first term of its Taylor series.
. Tulis $x = x_0 + \delta x$ dan $u = u_0 + \delta u$, dengan $\delta x$ dan $\delta u$ simpangan yang kecil. Deret Taylor memberi ¦ Write $x = x_0 + \delta x$ and $u = u_0 + \delta u$, with $\delta x$ and $\delta u$ small deviations. The Taylor series gives
= \delta\dot x = A\,\delta x + B\,\delta u, \qquad A = \frac{\partial f}{\partial x}\Big|_{0}, \quad B = \frac{\partial f}{\partial u}\Big|_{0}
. $A$ adalah [matriks Jacobi](#/math/lessons/mv-lipat). Baris ke-$i$ berisi turunan $f_i$ terhadap setiap keadaan. Dua bukti berikut menjawab dua pertanyaan: seberapa besar kesalahannya, dan apakah kestabilan model yang linear itu bisa dipercaya. ¦ $A$ is the [Jacobian matrix](#/math/lessons/mv-lipat). Row $i$ holds the derivatives of $f_i$ with respect to each state. The next two proofs answer two questions: how large is the error, and can the stability of the linear model be trusted?
{! Kalau $|f''| \le M$ di selang yang dilewati, galat dari membuang suku-suku yang lebih tinggi paling besar $\frac{M}{2}\delta x^2$. ¦ If $|f''| \le M$ on the interval visited, dropping the higher terms makes an error of at most $\frac{M}{2}\delta x^2$.
. **Asumsi:** hanya ada satu keadaan, $f$ punya turunan kedua yang kontinu, dan $f(x_0) = 0$. ¦ **Assumptions:** there is only one state, $f$ has a continuous second derivative, and $f(x_0) = 0$.
. **Bukti.** Menurut [teorema Taylor dengan sisa](#/math/lessons/ka-aproksimasi) ada $\xi$ di antara $x_0$ dan $x_0 + \delta x$ sehingga $f(x_0+\delta x) = f'(x_0)\delta x + \tfrac12f''(\xi)\delta x^2$. Jadi $|f - f'(x_0)\delta x| \le \frac M2\delta x^2$. $\blacksquare$ ¦ **Proof.** By [Taylor’s theorem with remainder](#/math/lessons/ka-aproksimasi) there is a $\xi$ between $x_0$ and $x_0 + \delta x$ with $f(x_0+\delta x) = f'(x_0)\delta x + \tfrac12f''(\xi)\delta x^2$. So $|f - f'(x_0)\delta x| \le \frac M2\delta x^2$. $\blacksquare$
. **Artinya.** Galatnya kuadrat: simpangan yang setengahnya memberi galat yang seperempatnya. ¦ **What it means.** The error is quadratic: half the deviation gives a quarter of the error.
. **Batas berlakunya:** ini janji tentang $f$, bukan tentang $x(t)$ untuk waktu yang lama. Di dekat titik yang tidak stabil simpangannya tumbuh, dan modelnya akhirnya tidak berlaku lagi. ¦ **Where it stops:** this is a promise about $f$, not about $x(t)$ over long times. Near an unstable point the deviation grows, and in the end the model no longer applies.
}
{! (Lyapunov) Kalau $f'(x_0) = -a < 0$ dan $|f''| \le M$, setiap simpangan awal $|\delta x| < \frac aM$ meluruh ke nol, paling lambat seperti $e^{-at/2}$. ¦ (Lyapunov) If $f'(x_0) = -a < 0$ and $|f''| \le M$, every initial deviation $|\delta x| < \frac aM$ decays to zero, at least as fast as $e^{-at/2}$.
. **Asumsi:** satu keadaan, dan masukannya ditahan di $u_0$. ¦ **Assumptions:** one state, and the input is held at $u_0$.
. **Langkah 1: pilih sebuah "energi".** Ambil $V = \tfrac12\delta x^2$. Ia tidak pernah negatif, dan nol hanya di titik setimbang. Turunkan terhadap waktu dan pakai bukti sebelumnya: ¦ **Step 1: choose an "energy".** Take $V = \tfrac12\delta x^2$. It is never negative, and zero only at the equilibrium. Differentiate it with respect to time and use the previous proof:
= \dot V = \delta x\,f(x_0+\delta x) \le -a\,\delta x^2 + \tfrac M2|\delta x|^3 = -\delta x^2\left(a - \tfrac M2|\delta x|\right)
. **Langkah 2: energinya turun.** Selama $|\delta x| \le \frac aM$, kurungnya paling kecil $\frac a2$, jadi $\dot V \le -aV$. Karena $V$ turun, $|\delta x|$ tidak pernah keluar dari selang itu. ¦ **Step 2: the energy falls.** While $|\delta x| \le \frac aM$, the bracket is at least $\frac a2$, so $\dot V \le -aV$. Since $V$ falls, $|\delta x|$ never leaves that interval.
. **Langkah 3: kecepatannya.** Dari $V \le V(0)e^{-at}$ didapat $|\delta x| \le |\delta x(0)|e^{-at/2}$. $\blacksquare$ ¦ **Step 3: the rate.** From $V \le V(0)e^{-at}$ we get $|\delta x| \le |\delta x(0)|e^{-at/2}$. $\blacksquare$
. **Artinya.** Kestabilan model yang linear menjamin kestabilan sistem yang sebenarnya, asalkan simpangannya cukup kecil. Untuk banyak keadaan pernyataannya sama. Kalau semua [nilai eigen](#/math/lessons/la-eigen) $A$ punya bagian real yang negatif, titiknya stabil untuk simpangan yang cukup kecil. Kalau ada satu yang positif, titiknya tidak stabil. ¦ **What it means.** Stability of the linear model guarantees stability of the real system, provided the deviation is small enough. For several states the statement is the same. If all [eigenvalues](#/math/lessons/la-eigen) of $A$ have negative real part, the point is stable for small enough deviations. If one is positive, the point is unstable.
. **Batas berlakunya:** kalau $f'(x_0) = 0$, linearisasi **tidak memutuskan apa pun**. $\dot x = -x^3$ stabil dan $\dot x = +x^3$ membesar tanpa batas, padahal keduanya punya $A = 0$. ¦ **Where it stops:** if $f'(x_0) = 0$, linearisation decides **nothing**. $\dot x = -x^3$ is stable and $\dot x = +x^3$ grows without bound, yet both have $A = 0$.
}
{= Sebuah bola besi $m = 50$ g melayang di bawah elektromagnet. Gaya tariknya $k\frac{i^2}{x^2}$, dengan $x$ jarak bola di bawah magnet dan $i$ arusnya. Titik kerjanya $x_0 = 10$ mm dan $i_0 = 1$ A. Seberapa tidak stabil bola itu? ¦ An iron ball of $m = 50$ g floats under an electromagnet. The pull is $k\frac{i^2}{x^2}$, with $x$ the distance of the ball below the magnet and $i$ the current. The operating point is $x_0 = 10$ mm and $i_0 = 1$ A. How unstable is the ball?
. **Titik setimbang.** $k\frac{i_0^2}{x_0^2} = mg$, jadi $k = 0.05\cdot9.8\cdot10^{-4} = 4.9\times10^{-5}$ N·m²/A². ¦ **The equilibrium.** $k\frac{i_0^2}{x_0^2} = mg$, so $k = 0.05\cdot9.8\cdot10^{-4} = 4.9\times10^{-5}$ N·m²/A².
. **Linearisasi.** Hukum Newton memberi $\ddot x = g - \frac{k\,i^2}{m\,x^2}$. Turunkan terhadap $x$ dan $i$ di titik kerja, dan pakai syarat setimbangnya. Maka $k$ dan $m$ hilang: ¦ **Linearise.** Newton’s law gives $\ddot x = g - \frac{k\,i^2}{m\,x^2}$. Differentiate with respect to $x$ and $i$ at the operating point, and use the condition of balance. Then $k$ and $m$ drop out:
= \delta\ddot x = \frac{2g}{x_0}\,\delta x - \frac{2g}{i_0}\,\delta i = 1960\,\delta x - 19.6\,\delta i
. **Kutubnya.** Kutubnya $\pm\sqrt{1960} = \pm44.3$ rad/s. Yang positif berarti simpangannya menjadi dua kali lipat setiap $\frac{\ln2}{44.3} = 15.7$ ms. ¦ **The poles.** The poles are $\pm\sqrt{1960} = \pm44.3$ rad/s. The positive one means that a deviation doubles every $\frac{\ln2}{44.3} = 15.7$ ms.
. **Artinya.** Pengendalinya harus jauh lebih cepat dari itu. Loopnya dirancang di bab [umpan balik keadaan](#/signals/lessons/ko-umpan-keadaan). ¦ **What it means.** The controller must be much faster than that. The loop is designed in the chapter on [state feedback](#/signals/lessons/ko-umpan-keadaan).
}
. Gambar berikut membandingkan bandul yang sebenarnya dengan modelnya yang linear, yang memakai $\sin\theta \approx \theta$. Di sini $\omega_0 = \sqrt{g/\ell}$ adalah frekuensi ayunan kecilnya. ¦ The following picture compares the real pendulum with its linear model, which uses $\sin\theta \approx \theta$. Here $\omega_0 = \sqrt{g/\ell}$ is the frequency of its small swings.
& ko-linear Sebuah bandul dilepas dari sudut tertentu: model penuh $\ddot\theta = -\omega_0^2\sin\theta$ dan versi linearnya. Naikkan sudutnya. ¦ A pendulum released from an angle: the full model $\ddot\theta = -\omega_0^2\sin\theta$ and its linear version. Raise the angle.
# Ringkasan ¦ Summary
| Langkah ¦ Step | Isi ¦ Content |
| Model ¦ The model | $\dot x = f(x,u)$ dari hukum fisika ¦ $\dot x = f(x,u)$ from physical laws |
| Titik setimbang ¦ The equilibrium | $f(x_0,u_0) = 0$ |
| Linearisasi ¦ The linearisation | $\delta\dot x = A\,\delta x + B\,\delta u$ dengan $A$, $B$ turunan di titik itu ¦ $\delta\dot x = A\,\delta x + B\,\delta u$ with $A$, $B$ the derivatives at that point |
| Galat ¦ The error | Paling besar $\frac M2\delta x^2$ ¦ At most $\frac M2\delta x^2$ |
| Kestabilan ¦ Stability | Semua nilai eigen $A$ di kiri: stabil di dekat titik itu ¦ All eigenvalues of $A$ on the left: stable near that point |
| Bagian real nol ¦ Zero real part | Linearisasi tidak memutuskan ¦ Linearisation does not decide |
# Tantangan ¦ Challenges
{ **Tangki yang bocor.** Sebuah tangki dengan luas penampang $A$ diisi dengan aliran $q$ dan bocor sebesar $c\sqrt h$, dengan $h$ tinggi airnya. Buktikan bahwa konstanta waktunya dua kali volume dibagi aliran, berapa pun $c$. ¦ **The leaking tank.** A tank with cross-section $A$ is filled at the rate $q$ and leaks $c\sqrt h$, with $h$ the height of the water. Prove that its time constant is twice the volume divided by the flow, whatever $c$ is.
. **Langkah 1: modelnya.** Volumenya $Ah$, jadi $A\dot h = q - c\sqrt h$. Titik setimbangnya $q_0 = c\sqrt{h_0}$. ¦ **Step 1: the model.** The volume is $Ah$, so $A\dot h = q - c\sqrt h$. The equilibrium is $q_0 = c\sqrt{h_0}$.
. **Langkah 2: linearisasi.** $A\,\delta\dot h = \delta q - \frac{c}{2\sqrt{h_0}}\delta h$. Konstanta waktunya $A$ dibagi koefisien $\delta h$: ¦ **Step 2: linearise.** $A\,\delta\dot h = \delta q - \frac{c}{2\sqrt{h_0}}\delta h$. The time constant is $A$ divided by the coefficient of $\delta h$:
= \tau = \frac{2A\sqrt{h_0}}{c} = \frac{2Ah_0}{c\sqrt{h_0}} = \frac{2V_0}{q_0} \qquad\blacksquare
. **Artinya.** Tangki yang isinya sama dengan aliran selama satu jam butuh dua jam untuk satu konstanta waktu. Angka 2 datang dari akar kuadratnya. Untuk bocor yang linear angkanya 1. ¦ **What it means.** A tank that holds one hour of flow needs two hours for one time constant. The 2 comes from the square root. For a linear leak it would be 1.
}
{ **Beban berdaya tetap.** Regulator switching menarik **daya tetap** $P$. Arusnya $\frac Pv$, jadi tegangan $v$ yang turun justru menaikkan arusnya. Ia dipasok dari sumber $V$ lewat hambatan $R$, dengan kapasitor $C$ di masukannya. Kapan titik kerjanya stabil? ¦ **A constant-power load.** A switching regulator draws **constant power** $P$. Its current is $\frac Pv$, so a falling voltage $v$ actually raises the current. It is fed from a source $V$ through a resistance $R$, with a capacitor $C$ at its input. When is its operating point stable?
. **Langkah 1: linearisasi.** $C\dot v = \frac{V-v}{R} - \frac Pv$. Turunannya di titik kerja $f' = \frac1C\left(-\frac1R + \frac{P}{v_0^2}\right)$. Beban ini berperilaku seperti hambatan yang **negatif**, $-\frac{v_0^2}{P}$. ¦ **Step 1: linearise.** $C\dot v = \frac{V-v}{R} - \frac Pv$. The derivative at the operating point is $f' = \frac1C\left(-\frac1R + \frac{P}{v_0^2}\right)$. This load behaves like a **negative** resistance, $-\frac{v_0^2}{P}$.
. **Langkah 2: syaratnya.** Titiknya stabil kalau $f' < 0$, yaitu $v_0^2 > PR$. Syarat setimbang memberi $v_0(V - v_0) = PR$. Jadi kita butuh $v_0 > V - v_0$, yaitu $v_0 > \frac V2$. ¦ **Step 2: the condition.** The point is stable if $f' < 0$, that is, $v_0^2 > PR$. Balance gives $v_0(V - v_0) = PR$. So we need $v_0 > V - v_0$, that is, $v_0 > \frac V2$.
. **Artinya.** Dari dua titik setimbang, yang atas stabil dan yang bawah tidak. Keduanya bertemu di $P = \frac{V^2}{4R}$. Di atas daya itu tidak ada titik setimbang sama sekali, dan tegangannya **runtuh**. Jaringan listrik bisa padam dengan cara ini. ¦ **What it means.** Of the two equilibria the upper is stable and the lower is not. They meet at $P = \frac{V^2}{4R}$. Above that power there is no equilibrium at all, and the voltage **collapses**. Power grids can black out in this way.
}
{ **Bandul tegak dan bandul gantung.** Sebuah bandul dengan gesekan $\gamma$ dan torsi $u$ memenuhi $\ddot\theta = -\omega_0^2\sin\theta - \gamma\dot\theta + u$. Cari kedua titik setimbangnya untuk $u = 0$ dan nilai eigennya. Apa kesimpulannya? ¦ **Upright and hanging.** A pendulum with friction $\gamma$ and torque $u$ obeys $\ddot\theta = -\omega_0^2\sin\theta - \gamma\dot\theta + u$. Find its two equilibria for $u = 0$ and their eigenvalues. What do you conclude?
. **Langkah 1: matriksnya.** Keadaannya $(\theta, \dot\theta)$. Titik setimbangnya $\theta = 0$ dan $\theta = \pi$. Matriks Jacobi dan persamaan nilai eigennya ¦ **Step 1: the matrix.** The state is $(\theta, \dot\theta)$. The equilibria are $\theta = 0$ and $\theta = \pi$. The Jacobian and its eigenvalue equation are
= A = \begin{pmatrix}0 & 1\\ -\omega_0^2\cos\theta_0 & -\gamma\end{pmatrix}, \qquad \lambda^2 + \gamma\lambda + \omega_0^2\cos\theta_0 = 0
. **Langkah 2: bandul menggantung** ($\cos\theta_0 = 1$). Jumlah akarnya $-\gamma$ dan hasil kalinya $\omega_0^2 > 0$, jadi titiknya stabil. ¦ **Step 2: hanging down** ($\cos\theta_0 = 1$). The roots add up to $-\gamma$ and multiply to $\omega_0^2 > 0$, so the point is stable.
. **Langkah 3: bandul tegak** ($\cos\theta_0 = -1$). Hasil kalinya $-\omega_0^2 < 0$, jadi satu akarnya positif. Titik seperti ini disebut **titik pelana**, dan ia tidak stabil untuk $\gamma$ berapa pun. Gesekan tidak bisa menahan bandul terbalik. ¦ **Step 3: upright** ($\cos\theta_0 = -1$). The product is $-\omega_0^2 < 0$, so one root is positive. Such a point is called a **saddle**, and it is unstable for any $\gamma$. Friction cannot hold an inverted pendulum up.
. **Kasus batas.** Untuk $\gamma = 0$ dan bandul yang menggantung, akarnya $\pm j\omega_0$ dan linearisasi tidak memutuskan. Yang memutuskan adalah energinya. Energi itu kekal, jadi bandulnya berayun terus. ¦ **A borderline case.** For $\gamma = 0$ and a hanging pendulum the roots are $\pm j\omega_0$ and linearisation does not decide. The energy decides. It is conserved, so the pendulum keeps swinging.
}
? Titik setimbang mana dari $\dot x = x - x^3$ yang stabil? ¦ Which equilibria of $\dot x = x - x^3$ are stable?
+ $x = \pm1$
- $x = 0$
- Ketiganya ¦ All three
- Tidak ada satu pun ¦ None of them
^ $f' = 1 - 3x^2$ bernilai $+1$ di 0 dan $-2$ di $\pm1$. ¦ $f' = 1 - 3x^2$ equals $+1$ at 0 and $-2$ at $\pm1$.
? Simpangan diperkecil dari 10% menjadi 2%. Kira-kira berapa kali galat linearisasinya mengecil? ¦ The deviation is reduced from 10% to 2%. By about what factor does the linearisation error shrink?
+ 25 kali ¦ 25 times
- 5 kali ¦ 5 times
- 10 kali ¦ 10 times
- Tidak berubah ¦ It does not change
^ Galatnya sebanding dengan kuadrat simpangannya, jadi $5^2$. ¦ The error is proportional to the square of the deviation, so $5^2$.
? Mengapa kutub listrik motor ($-1987$) boleh dibuang, tetapi kutub mekaniknya ($-12.7$) tidak? ¦ Why may the motor’s electrical pole ($-1987$) be dropped, but not its mechanical one ($-12.7$)?
+ Transien cepatnya sudah habis sebelum yang lambat bergerak ¦ Its fast transient is over before the slow one has moved
- Karena $L$ selalu kecil di semua motor ¦ Because $L$ is always small in every motor
- Karena kutub itu tidak stabil ¦ Because that pole is unstable
- Karena arusnya selalu nol ¦ Because the current is always zero
^ Tetapi kalau loop kontrolnya dibuat secepat ribuan rad/s, kutub itu harus dimasukkan lagi. ¦ But if the control loop is made as fast as thousands of rad/s, that pole must be put back.
? Nilai eigen matriks Jacobinya $-3$ dan $0$. Apa yang bisa dikatakan tentang kestabilan titik setimbangnya? ¦ The eigenvalues of the Jacobian are $-3$ and $0$. What can be said about the stability of the equilibrium?
+ Tidak bisa disimpulkan dari linearisasi ¦ It cannot be decided by linearisation
- Titik itu pasti stabil ¦ The point is certainly stable
- Titik itu pasti tidak stabil ¦ The point is certainly unstable
- Titik itu titik pelana ¦ The point is a saddle
^ Suku orde dua yang menentukan arah dengan nilai eigen nol. ¦ The second-order terms decide what happens in the direction with eigenvalue zero.
? Bola melayang dilinearisasi di $x_0 = 5$ mm, bukan 10 mm. Bagaimana kutub tidak stabilnya berubah? ¦ The floating ball is linearised at $x_0 = 5$ mm instead of 10 mm. How does its unstable pole change?
+ Naik $\sqrt2$ kali ¦ It grows by $\sqrt2$
- Turun $\sqrt2$ kali ¦ It shrinks by $\sqrt2$
- Naik 2 kali ¦ It doubles
- Tetap sama ¦ It stays the same
^ Kutubnya $\sqrt{2g/x_0}$. Makin dekat ke magnet, makin sulit menahannya. ¦ The pole is $\sqrt{2g/x_0}$. The closer to the magnet, the harder it is to hold.
? Persamaan $\dot T = -k(T^4 - T_a^4) + u$ dilinearisasi di $T_0$. Berapa konstanta waktunya? ¦ The equation $\dot T = -k(T^4 - T_a^4) + u$ is linearised at $T_0$. What is its time constant?
+ $\frac{1}{4kT_0^3}$
- $\frac{1}{kT_0^4}$
- $\frac{1}{4kT_a^3}$
- $4kT_0^3$
^ $f' = -4kT_0^3$. Benda yang panas menyesuaikan diri lebih cepat. ¦ $f' = -4kT_0^3$. A hot body settles faster.
`),

lesson('ko-orde-satu', 'ko-model', 'Orde satu, diskrit dan kontinu ¦ First order, discrete and continuous', 'Bab ini menjelaskan bagaimana satu bilangan λ menentukan apakah sebuah loop menuju tujuannya, berayun, atau membesar tanpa batas. ¦ This chapter explains how a single number λ decides whether a loop reaches its goal, swings, or grows without bound.', String.raw`
. Pengendali zaman sekarang hampir selalu sebuah program. Ia mengukur, menghitung, memberi perintah, lalu menunggu sampai langkah berikutnya. Jadi waktunya berjalan dalam langkah-langkah sepanjang $T$ detik, dan kita mulai dari waktu diskrit. Bilangan $n = 0, 1, 2, \dots$ menghitung langkahnya. ¦ A modern controller is almost always a program. It measures, computes, gives a command, then waits until the next step. So its time advances in steps of $T$ seconds, and we begin in discrete time. The number $n = 0, 1, 2, \dots$ counts the steps.
. Contohnya sebuah drone yang harus terbang di ketinggian $r$. Perintahnya $u$ adalah kecepatan naik, dan ketinggiannya $y$ diukur di setiap langkah. Pengendalinya proporsional dengan penguatan $K$: makin jauh dari tujuan, makin cepat ia naik. Kita masukkan perintah itu ke gerakannya: ¦ The example is a drone that must fly at height $r$. The command $u$ is its climbing speed, and its height $y$ is measured at every step. The controller is proportional with gain $K$: the further from the goal, the faster it climbs. We put that command into the motion:
= y[n+1] = y[n] + T\,u[n], \qquad u[n] = K\,(r - y[n]) \quad\Rightarrow\quad y[n+1] = \underbrace{(1-KT)}_{\lambda}\,y[n] + KT\,r
. Seluruh perilaku loop ini tersimpan dalam satu bilangan, $\lambda = 1 - KT$. ¦ All the behaviour of this loop is contained in one number, $\lambda = 1 - KT$.
# Satu akar ¦ One root
: Rekursi orde satu ¦ First-order recursion :: Persamaan $y[n+1] = \lambda y[n] + b$, yang menghitung nilai berikutnya hanya dari nilai sekarang. $\lambda$ adalah **kutubnya**. ¦ An equation $y[n+1] = \lambda y[n] + b$ that computes the next value from the present value only. $\lambda$ is its **pole**.
{! Rekursi $y[n+1] = \lambda y[n] + b$ menuju satu nilai dari setiap titik awal jika dan hanya jika $|\lambda| < 1$, dan nilainya $y_\infty = \frac{b}{1-\lambda}$. ¦ The recursion $y[n+1] = \lambda y[n] + b$ converges from every starting point if and only if $|\lambda| < 1$, and the limit is $y_\infty = \frac{b}{1-\lambda}$.
. **Asumsi:** $\lambda$ dan $b$ real dan tetap. ¦ **Assumptions:** $\lambda$ and $b$ are real and constant.
. **Langkah 1: cari titik diamnya.** Untuk $\lambda \ne 1$ ada tepat satu nilai yang memenuhi $y_\infty = \lambda y_\infty + b$, yaitu $\frac{b}{1-\lambda}$. ¦ **Step 1: find the resting point.** For $\lambda \ne 1$ exactly one value satisfies $y_\infty = \lambda y_\infty + b$, namely $\frac{b}{1-\lambda}$.
. **Langkah 2: lihat galatnya.** Kurangkan persamaan itu dari rekursinya. Galat $e[n] = y[n] - y_\infty$ memenuhi $e[n+1] = \lambda e[n]$, jadi ¦ **Step 2: look at the error.** Subtract that equation from the recursion. The error $e[n] = y[n] - y_\infty$ satisfies $e[n+1] = \lambda e[n]$, so
= e[n] = \lambda^n\,e[0]
. **Langkah 3: kapan ia hilang.** $|\lambda|^n \to 0$ tepat saat $|\lambda| < 1$. Untuk $\lambda = 1$ nilai $y$ naik sebesar $b$ di setiap langkah, atau diam di mana pun kalau $b = 0$, jadi ia tidak menuju satu nilai. $\blacksquare$ ¦ **Step 3: when it vanishes.** $|\lambda|^n \to 0$ exactly when $|\lambda| < 1$. For $\lambda = 1$ the value $y$ grows by $b$ at each step, or rests anywhere if $b = 0$, so there is no single limit. $\blacksquare$
. **Artinya.** Setiap langkah mengalikan galat dengan $\lambda$. Makin kecil $|\lambda|$, makin cepat galatnya habis. ¦ **What it means.** Each step multiplies the error by $\lambda$. The smaller $|\lambda|$, the faster the error is gone.
. **Batas berlakunya:** $\lambda$ harus tetap. Kalau ia berganti-ganti, yang menentukan adalah hasil kalinya. Misalnya $2, \tfrac14, 2, \tfrac14, \dots$ konvergen, walaupun separuh langkahnya memperbesar galat. ¦ **Where it stops:** $\lambda$ must be constant. If it varies, the product decides. For example $2, \tfrac14, 2, \tfrac14, \dots$ converges, although half the steps enlarge the error.
}
. Untuk drone kita mendapat empat macam perilaku: ¦ For the drone we get four kinds of behaviour:
| $\lambda$ | $KT$ | Perilaku ¦ Behaviour |
| $0 < \lambda < 1$ | $0 < KT < 1$ | Mendekat perlahan dari satu sisi ¦ Approaches slowly from one side |
| $\lambda = 0$ | $KT = 1$ | Sampai dalam satu langkah (**deadbeat**) ¦ Arrives in one step (**deadbeat**) |
| $-1 < \lambda < 0$ | $1 < KT < 2$ | Melompat bolak-balik dan mengecil ¦ Jumps back and forth, shrinking |
| $\lambda < -1$ | $KT > 2$ | Melompat bolak-balik dan membesar ¦ Jumps back and forth, growing |
& ko-diskrit Ketinggian drone untuk beberapa $KT$, dan versi kontinunya, $1 - e^{-Kt}$. Lewati 1, lalu 2. ¦ The height of the drone for various $KT$, and the continuous version, $1 - e^{-Kt}$. Go past 1, then past 2.
{= Drone itu memakai $T = 0.05$ s dan $K = 10$ /s. Berapa langkah sampai galatnya di bawah 1%? Lalu angin menggeser drone dengan 0.2 m/s. Berapa galat akhirnya? ¦ The drone uses $T = 0.05$ s and $K = 10$ /s. How many steps until the error is below 1%? Then the wind pushes the drone at 0.2 m/s. What error remains?
. **Banyaknya langkah.** $\lambda = 1 - 0.5 = 0.5$. Syarat $0.5^n < 0.01$ perlu $n > \frac{\ln100}{\ln2} = 6.64$, jadi 7 langkah, atau 0.35 s. ¦ **The number of steps.** $\lambda = 1 - 0.5 = 0.5$. The condition $0.5^n < 0.01$ needs $n > \frac{\ln100}{\ln2} = 6.64$, so 7 steps, or 0.35 s.
. **Angin.** Angin dengan kecepatan $w$ menambah $Tw$ di setiap langkah: $e[n+1] = \lambda e[n] + Tw$. Jadi $e_\infty = \frac{Tw}{1-\lambda} = \frac{w}{K} = 0.02$ m. $T$ hilang dari hasilnya. Yang melawan gangguan adalah $K$. ¦ **The wind.** Wind of speed $w$ adds $Tw$ at each step: $e[n+1] = \lambda e[n] + Tw$. So $e_\infty = \frac{Tw}{1-\lambda} = \frac{w}{K} = 0.02$ m. $T$ drops out of the result. What fights the disturbance is $K$.
. **Artinya.** Untuk galat 2 mm kita butuh $K = 100$, dan supaya stabil itu butuh $T < 0.02$ s. Program yang lebih cepat mengizinkan penguatan yang lebih besar. ¦ **What it means.** For an error of 2 mm we need $K = 100$, and for stability that needs $T < 0.02$ s. A faster program allows a larger gain.
}
# Ke waktu kontinu ¦ To continuous time
. Apa yang terjadi kalau programnya berjalan makin cepat? Langkahnya makin pendek dan makin banyak, dan loopnya mendekati sebuah persamaan diferensial. ¦ What happens if the program runs faster and faster? The steps become shorter and more numerous, and the loop approaches a differential equation.
{! Saat $T \to 0$ dengan $K$ tetap, $(1-KT)^{t/T} \to e^{-Kt}$. Jadi loop kontinunya $\dot e = -Ke$, yang stabil untuk **semua** $K > 0$. ¦ As $T \to 0$ with $K$ fixed, $(1-KT)^{t/T} \to e^{-Kt}$. So the continuous loop is $\dot e = -Ke$, which is stable for **every** $K > 0$.
. **Asumsi:** $t$ kelipatan $T$, dan $KT < 1$. ¦ **Assumptions:** $t$ is a multiple of $T$, and $KT < 1$.
. **Bukti.** Setelah waktu $t$ sudah lewat $\frac tT$ langkah. Ambil logaritma dan pakai $\ln(1-x) = -x - \tfrac{x^2}{2} - \dots$: ¦ **Proof.** After a time $t$, $\frac tT$ steps have passed. Take the logarithm and use $\ln(1-x) = -x - \tfrac{x^2}{2} - \dots$:
= \frac tT\ln(1-KT) = -Kt - \tfrac12K^2Tt - \dots \;\to\; -Kt \qquad\blacksquare
. **Artinya.** Suku kedua menunjukkan kesalahannya. Untuk $KT = 0.1$ pangkatnya meleset 5%. Dari sinilah aturan praktis "ambil 10 sampai 20 sampel per konstanta waktu". ¦ **What it means.** The second term shows the error. For $KT = 0.1$ the exponent is off by 5%. This is where the rule of thumb "take 10 to 20 samples per time constant" comes from.
. **Batas berlakunya:** kalimat "stabil untuk semua $K$" hanya benar untuk model yang membuang tundanya. Di alat sungguhan selalu ada $T$ yang bukan nol. ¦ **Where it stops:** the phrase "stable for every $K$" is true only for a model that leaves out the delay. In a real device there is always some nonzero $T$.
}
. Hubungan umumnya $\lambda = e^{sT}$, dengan $s$ kutub kontinunya. Kutub kontinu di setengah bidang kiri menjadi kutub diskrit di dalam lingkaran satuan, seperti di bab [transformasi Z](#/signals/lessons/transformasi-z). ¦ The general link is $\lambda = e^{sT}$, with $s$ the continuous pole. Continuous poles in the left half-plane become discrete poles inside the unit circle, as in the chapter on [the Z-transform](#/signals/lessons/transformasi-z).
# Terlambat satu langkah ¦ One step late
{= Di program sungguhan, perintah yang dihitung dari pengukuran sekarang baru keluar di langkah berikutnya, jadi $y[n+1] = y[n] + KT(r - y[n-1])$. Berapa $KT$ yang masih stabil, dan mana yang paling cepat? ¦ In a real program, the command computed from the present measurement only goes out at the next step, so $y[n+1] = y[n] + KT(r - y[n-1])$. Which $KT$ is still stable, and which is fastest?
. **Cari kutubnya.** Masukkan $e[n] = z^n$ ke rekursi untuk galatnya. Didapat $z^2 - z + KT = 0$, jadi $z = \tfrac12 \pm \tfrac12\sqrt{1-4KT}$. ¦ **Find the poles.** Put $e[n] = z^n$ into the recursion for the error. This gives $z^2 - z + KT = 0$, so $z = \tfrac12 \pm \tfrac12\sqrt{1-4KT}$.
. **Batas stabil.** Untuk $KT > \tfrac14$ akarnya kompleks, dan $|z|^2 = KT$, karena itu hasil kali kedua akarnya. Jadi loopnya stabil sampai $KT = 1$, **separuh** dari batas tanpa tunda. ¦ **The stability limit.** For $KT > \tfrac14$ the roots are complex, and $|z|^2 = KT$, because that is the product of the two roots. So the loop is stable up to $KT = 1$, **half** the limit without delay.
. **Yang paling cepat.** Itu di $KT = \tfrac14$, dengan akar kembar $\tfrac12$. Di atasnya $|z| = \sqrt{KT}$ naik, dan di bawahnya akar yang lebih besar mendekati 1. ¦ **The fastest.** That is at $KT = \tfrac14$, with a double root $\tfrac12$. Above it $|z| = \sqrt{KT}$ grows, and below it the larger root approaches 1.
. **Artinya.** Satu langkah tunda menurunkan nilai $KT$ terbaik dari 1 menjadi 0.25. ¦ **What it means.** One step of delay lowers the best value of $KT$ from 1 to 0.25.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Hasil ¦ Result |
| Rekursi ¦ The recursion | $y[n+1] = \lambda y[n] + b$ |
| Nilai akhir ¦ Final value | $\frac{b}{1-\lambda}$ |
| Syarat stabil ¦ Stability condition | $\lvert\lambda\rvert < 1$ |
| Drone ¦ The drone | $\lambda = 1 - KT$, stabil untuk $KT < 2$ ¦ $\lambda = 1 - KT$, stable for $KT < 2$ |
| Dengan satu langkah tunda ¦ With one step of delay | Stabil untuk $KT < 1$ ¦ Stable for $KT < 1$ |
| Ke waktu kontinu ¦ To continuous time | $\lambda = e^{sT}$ |
# Tantangan ¦ Challenges
{ **Batas yang tepat untuk pemanas.** Sebuah pemanas orde satu memenuhi $\dot y = -ay + u$. Perintahnya $u[n] = -Ky[n]$ ditahan selama $T$. Cari $K$ terbesar yang stabil, dengan tepat, tanpa pendekatan Euler. ¦ **The exact limit for a heater.** A first-order heater obeys $\dot y = -ay + u$. Its command $u[n] = -Ky[n]$ is held for a time $T$. Find the largest stable $K$ exactly, without Euler’s approximation.
. **Langkah 1: selesaikan satu langkah.** Selama satu langkah $u$ tetap, jadi $y[n+1] = Ey[n] + \frac{1-E}{a}u[n]$ dengan $E = e^{-aT}$. Maka $\lambda = E - \frac{K(1-E)}{a}$. ¦ **Step 1: solve one step.** During a step $u$ is constant, so $y[n+1] = Ey[n] + \frac{1-E}{a}u[n]$ with $E = e^{-aT}$. Hence $\lambda = E - \frac{K(1-E)}{a}$.
. **Langkah 2: syarat stabil.** $\lambda > -1$ memberi $K < a\,\frac{1+E}{1-E} = a\coth\frac{aT}{2}$. ¦ **Step 2: the stability condition.** $\lambda > -1$ gives $K < a\,\frac{1+E}{1-E} = a\coth\frac{aT}{2}$.
. **Pemeriksaan.** Untuk $aT \ll 1$ berlaku $\coth x \approx \frac1x$, jadi $K < \frac2T$, sama dengan drone. Untuk $aT \gg 1$ didapat $K < a$. Sistemnya sudah tenang di antara dua sampel, dan yang tersisa hanya penguatan statis $\frac Ka$ yang harus di bawah 1. ¦ **Check.** For $aT \ll 1$ we have $\coth x \approx \frac1x$, so $K < \frac2T$, the same as for the drone. For $aT \gg 1$ we get $K < a$. The plant has settled between two samples, and all that is left is a static gain $\frac Ka$ that must stay below 1.
}
{ **Merata-ratakan pengukuran.** Untuk meredam derau kamu memakai rata-rata dua pengukuran: $u = -K\,\frac{y[n]+y[n-1]}{2}$. Berapa batas $KT$-nya sekarang, dan apa harganya? ¦ **Averaging the measurements.** To reduce noise you use the average of two measurements: $u = -K\,\frac{y[n]+y[n-1]}{2}$. What is the limit on $KT$ now, and what is the price?
. **Langkah 1: polinomnya.** Dengan $k = KT$: $z^2 - (1-\tfrac k2)z + \tfrac k2 = 0$. Kedua akar $z^2 + bz + c$ ada di dalam lingkaran satuan kalau $c < 1$, $1 + b + c > 0$ dan $1 - b + c > 0$. ¦ **Step 1: the polynomial.** With $k = KT$: $z^2 - (1-\tfrac k2)z + \tfrac k2 = 0$. Both roots of $z^2 + bz + c$ lie inside the unit circle if $c < 1$, $1 + b + c > 0$ and $1 - b + c > 0$.
. **Langkah 2: periksa ketiganya.** $\tfrac k2 < 1$, lalu $1 + b + c = k > 0$, dan $1 - b + c = 2 > 0$. Jadi batasnya tetap $k < 2$. ¦ **Step 2: check all three.** $\tfrac k2 < 1$, then $1 + b + c = k > 0$, and $1 - b + c = 2 > 0$. So the limit is still $k < 2$.
. **Harganya.** Yang dibayar adalah kecepatan. Akar kembar terjadi saat $(1-\tfrac k2)^2 = 2k$, yaitu $k = 6 - 4\sqrt2 = 0.343$, dengan $z = \tfrac12(1-\tfrac k2) = \sqrt2 - 1 = 0.414$. Tanpa rata-rata, $k = 1$ memberi $z = 0$. ¦ **The price.** What is paid is speed. A double root occurs when $(1-\tfrac k2)^2 = 2k$, that is, $k = 6 - 4\sqrt2 = 0.343$, with $z = \tfrac12(1-\tfrac k2) = \sqrt2 - 1 = 0.414$. Without averaging, $k = 1$ gives $z = 0$.
}
{ **Akar di luar cakram (Putnam 2018, B2).** Untuk bilangan bulat $n \ge 1$ didefinisikan polinom $f_n(z) = n + (n-1)z + (n-2)z^2 + \dots + z^{n-1}$. Buktikan bahwa $f_n$ tidak punya akar di cakram satuan tertutup, yaitu himpunan bilangan kompleks dengan $|z| \le 1$. Pertanyaan tambahan dari kami: apa artinya untuk sebuah filter? ¦ **Roots outside the disk (Putnam 2018, B2).** For a whole number $n \ge 1$ define the polynomial $f_n(z) = n + (n-1)z + (n-2)z^2 + \dots + z^{n-1}$. Prove that $f_n$ has no roots in the closed unit disk, the set of complex numbers with $|z| \le 1$. A question added by us: what does it mean for a filter?
. **Langkah 1: kalikan dengan $1 - z$.** Setiap pangkat $z$ dari 1 sampai $n$ muncul dua kali dengan koefisien yang selisihnya satu, jadi ¦ **Step 1: multiply by $1 - z$.** Each power of $z$ from 1 to $n$ occurs twice, with coefficients that differ by one, so
= (1-z)f_n(z) = n - (z + z^2 + \dots + z^n)
. **Langkah 2: andaikan ada akar.** Kalau $f_n(z) = 0$ dengan $|z| \le 1$, maka $z + \dots + z^n = n$. Padahal $|z + \dots + z^n| \le |z| + \dots + |z|^n \le n$. Kesamaan hanya terjadi kalau setiap suku tepat 1, jadi $z = 1$. ¦ **Step 2: suppose there is a root.** If $f_n(z) = 0$ with $|z| \le 1$, then $z + \dots + z^n = n$. But $|z + \dots + z^n| \le |z| + \dots + |z|^n \le n$. Equality holds only if every term is exactly 1, so $z = 1$.
. **Langkah 3: kontradiksi.** $f_n(1) = n + (n-1) + \dots + 1 = \frac{n(n+1)}{2} \ne 0$. Jadi tidak ada akar di cakram itu. $\blacksquare$ ¦ **Step 3: a contradiction.** $f_n(1) = n + (n-1) + \dots + 1 = \frac{n(n+1)}{2} \ne 0$. So there is no root in the disk. $\blacksquare$
. **Untuk filter.** Baca $z$ sebagai $z^{-1}$. Rekursi $n\,y[k] + (n-1)y[k-1] + \dots + y[k-n+1] = x[k]$ punya semua kutubnya di **dalam** lingkaran satuan. Jadi ia stabil untuk $n$ berapa pun, dan kita tidak perlu menghitung satu akar pun. Sumber: [Putnam 2018 B2](https://wiki.artofproblemsolving.com/wiki/index.php/2018_Putnam_B_Problems/Problem_2). ¦ **For a filter.** Read $z$ as $z^{-1}$. The recursion $n\,y[k] + (n-1)y[k-1] + \dots + y[k-n+1] = x[k]$ has all its poles **inside** the unit circle. So it is stable for any $n$, and we need not compute a single root. Source: [Putnam 2018 B2](https://wiki.artofproblemsolving.com/wiki/index.php/2018_Putnam_B_Problems/Problem_2).
}
? Ke mana $y[n+1] = -0.8y[n] + 9$ akhirnya menuju? ¦ To what value does $y[n+1] = -0.8y[n] + 9$ finally go?
+ 5
- 45
- 9
- Tidak ke mana pun, karena ia berayun ¦ To no value, because it swings
^ $\frac{9}{1.8} = 5$. Ia memang berayun, tetapi ayunannya mengecil karena $|\lambda| = 0.8 < 1$. ¦ $\frac{9}{1.8} = 5$. It does swing, but the swings shrink because $|\lambda| = 0.8 < 1$.
? Sistemnya $y[n+1] = y[n] + Tu[n]$ dengan $T = 10$ ms. Berapa $K$ terbesar yang stabil? ¦ The plant is $y[n+1] = y[n] + Tu[n]$ with $T = 10$ ms. What is the largest stable $K$?
+ 200 /s
- 100 /s
- 20 /s
- Tidak ada batasnya ¦ There is no limit
^ Syaratnya $KT < 2$. ¦ The condition is $KT < 2$.
? Mana yang paling cepat menghilangkan galat? ¦ Which one removes the error fastest?
+ $\lambda = 0.1$
- $\lambda = 0.9$
- $\lambda = -0.5$
- $\lambda = -1.1$
^ Yang menentukan adalah $|\lambda|$ yang paling kecil. Tandanya hanya menentukan apakah ia berayun. ¦ What matters is the smallest $|\lambda|$. The sign only decides whether it swings.
? Sebuah loop punya $|\lambda| = 0.9$. Kira-kira berapa langkah sampai galatnya tinggal sepersepuluh? ¦ A loop has $|\lambda| = 0.9$. After about how many steps is the error down to a tenth?
+ 22
- 9
- 10
- 44
^ $\frac{\ln10}{-\ln0.9} = 21.9$.
? Apa akibat satu langkah tunda pada batas $KT$ di loop integrator? ¦ What does one step of delay do to the limit on $KT$ in the integrator loop?
+ Turun dari 2 menjadi 1 ¦ It falls from 2 to 1
- Turun dari 2 menjadi 0.25 ¦ It falls from 2 to 0.25
- Naik dari 1 menjadi 2 ¦ It rises from 1 to 2
- Tetap 2 ¦ It stays at 2
^ $|z|^2 = KT < 1$. Angka 0.25 adalah nilai yang tercepat, bukan batas stabilnya. ¦ $|z|^2 = KT < 1$. The 0.25 is the fastest value, not the stability limit.
? Sebuah kutub kontinu $s = -20$ diambil sampelnya setiap 50 ms. Berapa kutub diskritnya? ¦ A continuous pole $s = -20$ is sampled every 50 ms. What is the discrete pole?
+ $e^{-1} = 0.368$
- $0$
- $-1$
- $e^{-20}$
^ $\lambda = e^{sT}$. Pendekatan Euler akan memberi $1 - 1 = 0$, yang jauh meleset. ¦ $\lambda = e^{sT}$. Euler’s approximation would give $1 - 1 = 0$, which is far off.
`),

lesson('ko-orde-dua', 'ko-model', 'Orde dua dan nilai eigen ¦ Second order and eigenvalues', 'Bab ini menjelaskan cara membaca lonjakan, waktu tunak dan kecepatan sebuah loop dari letak dua kutubnya. ¦ This chapter explains how to read the overshoot, settling time and speed of a loop from the position of its two poles.', String.raw`
. Loop orde satu hanya bisa mendekat. Loop yang punya **massa** bisa melewati tujuannya lalu kembali, seperti bandul. Kalau kamu mengendalikan posisi sebuah motor dengan $u = K(r-y)$, kamu mendapat orde dua: perintahnya mengubah percepatan, dan posisi adalah percepatan yang diintegralkan dua kali. Hampir semua loop yang baik, setinggi apa pun ordenya, berperilaku mirip dengan ini: ¦ A first-order loop can only approach. A loop that has **mass** can pass its goal and come back, like a pendulum. If you control the position of a motor with $u = K(r-y)$, you get second order: the command changes the acceleration, and position is acceleration integrated twice. Almost every good loop, whatever its order, behaves much like this:
= T(s) = \frac{\omega_n^2}{s^2 + 2\zeta\omega_ns + \omega_n^2}, \qquad s = -\zeta\omega_n \pm j\omega_d, \quad \omega_d = \omega_n\sqrt{1-\zeta^2}
: Frekuensi alami $\omega_n$ ¦ Natural frequency $\omega_n$ :: Jarak kutub dari titik asal. Ia menentukan **kecepatan** responsnya. ¦ The distance of the poles from the origin. It sets the **speed** of the response.
: Rasio redaman $\zeta$ ¦ Damping ratio $\zeta$ :: $\zeta = \cos\theta$, dengan $\theta$ sudut kutub dari sumbu real yang negatif. Ia menentukan **bentuk** responsnya. ¦ $\zeta = \cos\theta$, with $\theta$ the angle of the poles from the negative real axis. It sets the **shape** of the response.
. Kedua besaran ini sudah muncul di [rangkaian RLC](#/circuits/lessons/orde-dua). Dalam bentuk matriks, dengan keadaan $(y, \dot y)$, kutubnya adalah [nilai eigen](#/math/lessons/la-eigen) dari $A = \begin{pmatrix}0&1\\-\omega_n^2&-2\zeta\omega_n\end{pmatrix}$. Jumlah kutubnya adalah $\mathrm{tr}A$, yaitu jumlah diagonalnya, dan hasil kalinya $\det A$. ¦ Both quantities already appeared in the [RLC circuit](#/circuits/lessons/orde-dua). In matrix form, with state $(y, \dot y)$, the poles are the [eigenvalues](#/math/lessons/la-eigen) of $A = \begin{pmatrix}0&1\\-\omega_n^2&-2\zeta\omega_n\end{pmatrix}$. The sum of the poles is $\mathrm{tr}A$, the sum of its diagonal, and their product is $\det A$.
# Lonjakan ¦ Overshoot
: Respons tangga ¦ Step response :: Keluaran saat acuannya melompat dari 0 ke 1. ¦ The output when the reference jumps from 0 to 1.
: Lonjakan $M_p$ ¦ Overshoot $M_p$ :: Seberapa jauh puncak respons tangga melewati nilai akhirnya, sebagai bagian dari nilai akhir itu. ¦ How far the peak of the step response goes past its final value, as a fraction of that final value.
{! Untuk $0 < \zeta < 1$, respons tangganya memuncak di $t_p = \frac{\pi}{\omega_d}$ dengan lonjakan $M_p = e^{-\pi\zeta/\sqrt{1-\zeta^2}}$, yang hanya bergantung pada $\zeta$. ¦ For $0 < \zeta < 1$ the step response peaks at $t_p = \frac{\pi}{\omega_d}$ with overshoot $M_p = e^{-\pi\zeta/\sqrt{1-\zeta^2}}$, which depends on $\zeta$ alone.
. **Asumsi:** ada tepat dua kutub dan tidak ada nol, dan sistemnya mulai dari diam. ¦ **Assumptions:** there are exactly two poles and no zeros, and the system starts at rest.
. **Langkah 1: cari waktu puncaknya.** Turunan respons tangga adalah respons impuls, $h(t) = \frac{\omega_n^2}{\omega_d}e^{-\zeta\omega_nt}\sin\omega_dt$. Nol pertamanya setelah $t = 0$ ada di $\omega_dt = \pi$, dan sebelum itu $h > 0$. Jadi di situlah puncaknya. ¦ **Step 1: find the time of the peak.** The derivative of the step response is the impulse response, $h(t) = \frac{\omega_n^2}{\omega_d}e^{-\zeta\omega_nt}\sin\omega_dt$. Its first zero after $t = 0$ is at $\omega_dt = \pi$, and before that $h > 0$. So that is where the peak is.
. **Langkah 2: respons tangganya.** Tulis $\sigma = \zeta\omega_n$, yaitu jarak kutub dari sumbu imajiner: ¦ **Step 2: the step response.** Write $\sigma = \zeta\omega_n$, the distance of the poles from the imaginary axis:
= y(t) = 1 - e^{-\sigma t}\left(\cos\omega_dt + \frac{\sigma}{\omega_d}\sin\omega_dt\right)
. **Langkah 3: masukkan puncaknya.** Di $\omega_dt = \pi$ berlaku $\cos = -1$ dan $\sin = 0$, jadi $y = 1 + e^{-\sigma\pi/\omega_d}$. Dan $\frac{\sigma}{\omega_d} = \frac{\zeta}{\sqrt{1-\zeta^2}}$. $\blacksquare$ ¦ **Step 3: insert the peak.** At $\omega_dt = \pi$ we have $\cos = -1$ and $\sin = 0$, so $y = 1 + e^{-\sigma\pi/\omega_d}$. And $\frac{\sigma}{\omega_d} = \frac{\zeta}{\sqrt{1-\zeta^2}}$. $\blacksquare$
. **Artinya.** $\omega_n$ tidak muncul. Dua loop dengan sudut kutub yang sama punya bentuk respons yang sama. Yang satu hanya lebih cepat. ¦ **What it means.** $\omega_n$ does not appear. Two loops with the same pole angle have the same shape of response. One is merely faster.
. **Batas berlakunya:** sebuah nol di fungsi alih menambah lonjakan, dan kutub ketiga menguranginya. Untuk $\zeta \ge 1$ tidak ada lonjakan. ¦ **Where it stops:** a zero in the transfer function adds overshoot, and a third pole reduces it. For $\zeta \ge 1$ there is no overshoot.
}
| $\zeta$ | Lonjakan ¦ Overshoot | Kesan ¦ Impression |
| 0.2 | 53% | Berayun lama ¦ Rings for a long time |
| 0.4 | 25% | Lincah ¦ Lively |
| 0.5 | 16% | Umum dipakai ¦ Commonly used |
| 0.7 | 4.6% | Pilihan yang aman ¦ A safe choice |
| 1 | 0% | Tidak berayun ¦ Does not swing |
: Waktu tunak $t_s$ ¦ Settling time $t_s$ :: Waktu sampai keluarannya masuk ke dalam pita 2% di sekitar nilai akhir dan tidak keluar lagi. ¦ The time until the output enters a band of 2% around the final value and does not leave it again.
. Ayunannya dibatasi oleh selubung $e^{-\sigma t}$. Selubung itu turun ke 2% saat $t_s \approx \frac{\ln50}{\sigma} \approx \frac4\sigma$. Jadi waktu tunak hanya ditentukan oleh bagian **real** kutubnya. ¦ The swings are bounded by the envelope $e^{-\sigma t}$. That envelope falls to 2% at $t_s \approx \frac{\ln50}{\sigma} \approx \frac4\sigma$. So the settling time is set only by the **real** part of the poles.
& ko-dua-kutub Respons tangga dengan $\omega_n = 1$, dan selubungnya. Geser $\zeta$. ¦ The step response with $\omega_n = 1$, and its envelope. Move $\zeta$.
{= Posisi sebuah motor mengikuti $P = \frac{250}{s(s+12.5)}$. Cari lonjakan dan waktu tunaknya untuk $K = 1$, lalu cari $K$ yang memberi $\zeta = 0.7$. ¦ The position of a motor follows $P = \frac{250}{s(s+12.5)}$. Find the overshoot and settling time for $K = 1$, then find the $K$ that gives $\zeta = 0.7$.
. **Loop tertutup.** Penyebutnya $s^2 + 12.5s + 250K$. Bandingkan dengan $s^2 + 2\zeta\omega_ns + \omega_n^2$. ¦ **Closed loop.** Its denominator is $s^2 + 12.5s + 250K$. Compare with $s^2 + 2\zeta\omega_ns + \omega_n^2$.
. **Untuk $K = 1$.** $\omega_n = 15.8$ rad/s dan $\zeta = \frac{12.5}{2\cdot15.8} = 0.395$. Lonjakannya 25.9%, puncaknya di $\frac{\pi}{14.5} = 0.216$ s, dan $t_s \approx \frac{4}{6.25} = 0.64$ s. Simulasinya memberi 0.53 s, karena selubung hanyalah batas atas. ¦ **For $K = 1$.** $\omega_n = 15.8$ rad/s and $\zeta = \frac{12.5}{2\cdot15.8} = 0.395$. The overshoot is 25.9%, the peak is at $\frac{\pi}{14.5} = 0.216$ s, and $t_s \approx \frac{4}{6.25} = 0.64$ s. Simulation gives 0.53 s, because the envelope is only an upper bound.
. **Untuk $\zeta = 0.7$.** $\omega_n = \frac{12.5}{1.4} = 8.93$ rad/s dan $K = \frac{8.93^2}{250} = 0.319$. ¦ **For $\zeta = 0.7$.** $\omega_n = \frac{12.5}{1.4} = 8.93$ rad/s and $K = \frac{8.93^2}{250} = 0.319$.
. **Artinya.** Jumlah kutubnya selalu $-12.5$. Mengubah $K$ hanya menggeser kutub ke atas dan ke bawah, sedangkan $\sigma$ dan waktu tunaknya **tetap**. Untuk loop yang lebih cepat kamu butuh suku turunan. ¦ **What it means.** The sum of the poles is always $-12.5$. Changing $K$ only moves the poles up and down, while $\sigma$ and the settling time **stay the same**. For a faster loop you need a derivative term.
}
{= Osiloskop menunjukkan lonjakan 16% di $t = 0.2$ s. Di mana kutub sistemnya? ¦ An oscilloscope shows a 16% overshoot at $t = 0.2$ s. Where are the poles of the system?
. **Rasio redaman.** Balik rumus lonjakannya: $\zeta = \frac{-\ln M_p}{\sqrt{\pi^2 + \ln^2M_p}} = \frac{1.833}{\sqrt{9.870+3.358}} = 0.504$. ¦ **The damping ratio.** Invert the overshoot formula: $\zeta = \frac{-\ln M_p}{\sqrt{\pi^2 + \ln^2M_p}} = \frac{1.833}{\sqrt{9.870+3.358}} = 0.504$.
. **Frekuensinya.** $\omega_d = \frac{\pi}{0.2} = 15.7$ rad/s dan $\omega_n = \frac{15.7}{\sqrt{1-0.254}} = 18.2$ rad/s. Kutubnya $-9.16 \pm 15.7j$. ¦ **The frequency.** $\omega_d = \frac{\pi}{0.2} = 15.7$ rad/s and $\omega_n = \frac{15.7}{\sqrt{1-0.254}} = 18.2$ rad/s. The poles are $-9.16 \pm 15.7j$.
. **Artinya.** Dua angka dari layar sudah cukup untuk mengenali sistemnya. ¦ **What it means.** Two numbers from the screen are enough to identify the system.
}
# Kutub yang dominan ¦ Dominant poles
. Sistem sungguhan punya lebih dari dua kutub. Kapan kutub yang lain boleh diabaikan? ¦ Real systems have more than two poles. When may the others be ignored?
{! Tambahkan kutub ketiga di $-p$: $T_3 = T\cdot\frac{p}{s+p}$. Selisih respons tangganya dari $T$ paling besar $\frac{\max|h|}{p}$, dengan $h$ respons impuls $T$. ¦ Add a third pole at $-p$: $T_3 = T\cdot\frac{p}{s+p}$. Its step response differs from that of $T$ by at most $\frac{\max|h|}{p}$, with $h$ the impulse response of $T$.
. **Asumsi:** $T$ stabil dan mulai dari diam. ¦ **Assumptions:** $T$ is stable and starts at rest.
. **Langkah 1: kutub sebagai rata-rata.** Keluarannya $y_3 = y * pe^{-pt}$, yaitu rata-rata berbobot dari masa lalu $y$. Bobotnya $pe^{-p\tau}$ berjumlah 1, dan $y = 0$ untuk $t<0$. ¦ **Step 1: a pole as an average.** The output is $y_3 = y * pe^{-pt}$, a weighted average of the past of $y$. The weights $pe^{-p\tau}$ add up to 1, and $y = 0$ for $t<0$.
. **Langkah 2: batasi selisihnya.** Dalam waktu $\tau$ nilai $y$ berubah paling banyak $\tau\max|h|$, karena $h$ adalah turunan $y$: ¦ **Step 2: bound the difference.** In a time $\tau$ the value of $y$ changes by at most $\tau\max|h|$, because $h$ is the derivative of $y$:
= |y(t) - y_3(t)| \le \int_0^\infty pe^{-p\tau}\,|y(t) - y(t-\tau)|\,d\tau \le \max|h|\int_0^\infty pe^{-p\tau}\,\tau\,d\tau = \frac{\max|h|}{p} \qquad\blacksquare
. **Artinya.** Untuk redaman sedang $\max|h|$ kira-kira $0.5\omega_n$. Jadi kutub yang 10 kali lebih jauh mengubah responsnya paling banyak sekitar 5%. Kutub yang paling dekat dengan sumbu imajiner disebut kutub **dominan**. ¦ **What it means.** For medium damping $\max|h|$ is about $0.5\omega_n$. So a pole 10 times further out changes the response by at most about 5%. The poles closest to the imaginary axis are called **dominant**.
. **Batas berlakunya:** kutub yang jauh itu tetap menambah geseran fase di dalam loop. Kalau penguatannya dinaikkan, justru kutub yang "bisa diabaikan" itulah yang membuat loopnya berayun. ¦ **Where it stops:** the distant pole still adds phase shift inside the loop. If the gain is raised, it is exactly the "negligible" pole that makes the loop swing.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula | Ditentukan oleh ¦ Set by |
| Waktu puncak ¦ Peak time | $t_p = \frac{\pi}{\omega_d}$ | Bagian imajiner kutub ¦ The imaginary part of the poles |
| Lonjakan ¦ Overshoot | $M_p = e^{-\pi\zeta/\sqrt{1-\zeta^2}}$ | Sudut kutub ¦ The angle of the poles |
| Waktu tunak ¦ Settling time | $t_s \approx \frac4\sigma$ | Bagian real kutub ¦ The real part of the poles |
| Kutub ketiga di $-p$ ¦ A third pole at $-p$ | Selisih $\le \frac{\max\lvert h\rvert}{p}$ ¦ Difference $\le \frac{\max\lvert h\rvert}{p}$ | Jaraknya ¦ Its distance |
# Tantangan ¦ Challenges
{ **Menambahkan nol.** Tambahkan sebuah nol: $T_z = T(s)\left(1 + \frac sz\right)$. Tunjukkan bahwa untuk $z > 0$ lonjakannya bertambah. Tunjukkan juga bahwa untuk nol di setengah bidang kanan ($z < 0$) keluarannya **pasti** bergerak ke arah yang salah dulu. ¦ **Adding a zero.** Add a zero: $T_z = T(s)\left(1 + \frac sz\right)$. Show that for $z > 0$ the overshoot grows. Also show that for a zero in the right half-plane ($z < 0$) the output **must** first go the wrong way.
. **Langkah 1: nol di kiri.** Perkalian dengan $s$ berarti turunan, jadi $y_z = y + \frac{1}{z}\dot y$. Di puncak $y$ berlaku $\dot y = 0$, jadi $y_z(t_p) = y(t_p)$. Sesaat sebelum itu $\dot y > 0$, jadi $y_z > y$. Puncak $y_z$ datang lebih awal dan lebih tinggi. ¦ **Step 1: a zero on the left.** Multiplication by $s$ means a derivative, so $y_z = y + \frac{1}{z}\dot y$. At the peak of $y$ we have $\dot y = 0$, so $y_z(t_p) = y(t_p)$. Just before it $\dot y > 0$, so $y_z > y$. The peak of $y_z$ comes earlier and is higher.
. **Langkah 2: nol di kanan.** Misalkan nolnya di $s = q > 0$. Maka $Y_z(q) = \int_0^\infty y_z(t)e^{-qt}dt = T_z(q)\cdot\frac1q = 0$. Fungsi yang integralnya dengan bobot positif sama dengan nol harus negatif di suatu tempat. $\blacksquare$ ¦ **Step 2: a zero on the right.** Let the zero be at $s = q > 0$. Then $Y_z(q) = \int_0^\infty y_z(t)e^{-qt}dt = T_z(q)\cdot\frac1q = 0$. A function whose integral with positive weights is zero must be negative somewhere. $\blacksquare$
. **Artinya.** Langkah kedua berlaku untuk **setiap** loop tertutup, karena umpan balik tidak bisa memindahkan nol. Konverter boost dan pesawat yang akan naik punya nol seperti ini. ¦ **What it means.** The second step holds for **every** closed loop, because feedback cannot move zeros. Boost converters and aircraft about to climb have such zeros.
}
{ **Dari mana angka 0.7?** Untuk $\omega_n$ yang tetap, $\zeta$ berapa yang membuat waktu tunak 5% paling singkat? ¦ **Where does 0.7 come from?** For a fixed $\omega_n$, which $\zeta$ gives the shortest 5% settling time?
. **Langkah 1: tawar-menawarnya.** $\zeta$ yang besar mendekat terlalu pelan, dan $\zeta$ yang kecil berayun. Yang terbaik adalah saat lonjakannya **tepat** 5%. Puncak pertamanya menyentuh tepi pita dan tidak pernah keluar. ¦ **Step 1: the trade-off.** A large $\zeta$ approaches too slowly, and a small one swings. The best is when the overshoot is **exactly** 5%. The first peak touches the edge of the band and never leaves it.
. **Langkah 2: hitung.** $\zeta = \frac{\ln20}{\sqrt{\pi^2+\ln^220}} = \frac{2.996}{4.341} = 0.690$. ¦ **Step 2: compute.** $\zeta = \frac{\ln20}{\sqrt{\pi^2+\ln^220}} = \frac{2.996}{4.341} = 0.690$.
. **Artinya.** Itu asal angka "0.7" yang sering disarankan. Sedikit di bawah nilai ini puncaknya keluar dari pita, dan waktu tunaknya **melompat** naik. ¦ **What it means.** That is the origin of the often recommended "0.7". Slightly below this value the peak leaves the band, and the settling time **jumps** up.
}
{ **Menaruh kedua kutub.** Tambahkan umpan balik kecepatan, $u = K(r-y) - K_d\dot y$. Tunjukkan bahwa kamu bisa menaruh kedua kutub di mana saja. Lalu pilih $K$ dan $K_d$ supaya $\sigma = 20$ dan $\zeta = 0.7$ untuk motor tadi. ¦ **Placing both poles.** Add velocity feedback, $u = K(r-y) - K_d\dot y$. Show that you can place both poles anywhere. Then choose $K$ and $K_d$ so that $\sigma = 20$ and $\zeta = 0.7$ for the same motor.
. **Langkah 1: polinomnya.** Loop tertutupnya $s^2 + (12.5 + 250K_d)s + 250K$. Ada dua koefisien, dan masing-masing diatur oleh satu penguatan. Jadi jumlah dan hasil kali akarnya bebas dipilih. ¦ **Step 1: the polynomial.** The closed loop is $s^2 + (12.5 + 250K_d)s + 250K$. There are two coefficients, and each is set by its own gain. So the sum and the product of the roots can be chosen freely.
. **Langkah 2: angkanya.** $\omega_n = \frac{20}{0.7} = 28.6$ rad/s. Dari $250K = 816$ didapat $K = 3.27$, dan dari $12.5 + 250K_d = 40$ didapat $K_d = 0.11$. ¦ **Step 2: the numbers.** $\omega_n = \frac{20}{0.7} = 28.6$ rad/s. From $250K = 816$ we get $K = 3.27$, and from $12.5 + 250K_d = 40$ we get $K_d = 0.11$.
. **Artinya.** Penguatannya 10 kali lipat dari 0.319 untuk loop yang 3.2 kali lebih cepat. Usaha yang dibutuhkan naik seperti **kuadrat** kecepatannya. ¦ **What it means.** The gain is 10 times the earlier 0.319 for a loop that is 3.2 times faster. The effort needed grows like the **square** of the speed.
}
? Kutub sebuah loop ada di $-3 \pm 4j$. Berapa $\omega_n$ dan $\zeta$? ¦ The poles of a loop are at $-3 \pm 4j$. What are $\omega_n$ and $\zeta$?
+ 5; 0.6
- 4; 0.75
- 5; 0.8
- 3; 0.6
^ $\omega_n = \sqrt{9+16} = 5$ dan $\zeta = \frac35$. ¦ $\omega_n = \sqrt{9+16} = 5$ and $\zeta = \frac35$.
? Loop A punya kutub di $-2 \pm 2j$, dan loop B di $-4 \pm 4j$. Mana perbandingan yang benar? ¦ Loop A has poles at $-2 \pm 2j$, and loop B at $-4 \pm 4j$. Which comparison is right?
+ Lonjakannya sama, dan B dua kali lebih cepat ¦ The overshoot is the same, and B is twice as fast
- B melonjak lebih tinggi ¦ B overshoots more
- A lebih cepat ¦ A is faster
- Waktu tunaknya sama ¦ The settling times are equal
^ Sudut kutubnya sama, dan jaraknya dua kali lipat. ¦ The angle of the poles is the same, and the distance is twice as large.
? Di $s^2 + 10s + K$, nilai $K$ dinaikkan dari 50 ke 200. Apa yang terjadi pada waktu tunaknya? ¦ In $s^2 + 10s + K$ the value of $K$ rises from 50 to 200. What happens to the settling time?
+ Hampir tidak berubah ¦ It hardly changes
- Menjadi seperempatnya ¦ It becomes a quarter
- Menjadi setengahnya ¦ It halves
- Menjadi dua kali ¦ It doubles
^ $\sigma = 5$ di kedua kasus. Yang berubah adalah lonjakan dan frekuensi ayunannya. ¦ $\sigma = 5$ in both cases. What changes is the overshoot and the frequency of the swings.
? Diketahui $\mathrm{tr}A = -4$ dan $\det A = 3$. Bagaimana responsnya? ¦ Given $\mathrm{tr}A = -4$ and $\det A = 3$. What is the response like?
+ Stabil dan tidak berayun ¦ Stable and not swinging
- Stabil dan berayun ¦ Stable and swinging
- Tidak stabil ¦ Unstable
- Berayun terus-menerus ¦ Swinging forever
^ $\lambda^2 + 4\lambda + 3 = 0$ punya akar $-1$ dan $-3$. ¦ $\lambda^2 + 4\lambda + 3 = 0$ has the roots $-1$ and $-3$.
? Kutub sebuah loop adalah $-1 \pm j$, $-15$ dan $-40$. Kutub mana yang cukup untuk memperkirakan responsnya? ¦ The poles of a loop are $-1 \pm j$, $-15$ and $-40$. Which poles are enough to estimate the response?
+ Hanya $-1 \pm j$ ¦ Only $-1 \pm j$
- Hanya $-40$ ¦ Only $-40$
- Rata-rata dari semuanya ¦ The average of all of them
- Keempatnya, karena tidak ada yang boleh dibuang ¦ All four, because none may be dropped
^ Kutub yang lambat mendominasi. Transien yang lain habis dalam sepersepuluh waktu itu. ¦ The slow poles dominate. The other transients are gone in a tenth of the time.
? Sebuah pesawat turun sebentar sebelum naik setelah kemudinya ditarik. Tanda apakah itu? ¦ An aircraft dips briefly before climbing after the stick is pulled. What is that a sign of?
+ Nol di setengah bidang kanan ¦ A zero in the right half-plane
- Kutub di setengah bidang kanan ¦ A pole in the right half-plane
- Redaman yang terlalu kecil ¦ Too little damping
- Integrator di dalam loop ¦ An integrator in the loop
^ Gaya di ekor mendorong pesawat ke bawah lebih dulu. Tidak ada pengendali yang bisa menghapusnya. ¦ The force at the tail pushes the aircraft down first. No controller can remove that.
`),

lesson('ko-galat', 'ko-model', 'Galat tunak ¦ Steady-state error', 'Bab ini menjelaskan seberapa tepat sebuah loop setelah semua ayunannya reda, dan mengapa integrator menghapus galat dengan pasti. ¦ This chapter explains how exact a loop is once all its swings have died, and why an integrator removes the error with certainty.', String.raw`
. Sebuah antena harus menunjuk ke satelit. Setelah ayunannya reda, tinggal satu pertanyaan: masih meleset berapa? Kesalahan yang tersisa itu bisa dihitung tanpa menyelesaikan persamaan diferensialnya. ¦ An antenna must point at a satellite. Once its swings have died, one question remains: how far off is it still? That remaining error can be computed without solving the differential equation.
: Galat tunak $e_\infty$ ¦ Steady-state error $e_\infty$ :: Nilai $e(t) = r(t) - y(t)$ setelah semua transien habis, $t \to \infty$. ¦ The value of $e(t) = r(t) - y(t)$ after all transients are gone, $t \to \infty$.
. Alatnya adalah teorema nilai akhir, yang dibuktikan di bab [transformasi Laplace](#/signals/lessons/laplace-dua-sisi). Kalau semua kutub $sE(s)$ ada di setengah bidang kiri, maka ¦ The tool is the final value theorem, proved in the chapter on [the Laplace transform](#/signals/lessons/laplace-dua-sisi). If all poles of $sE(s)$ are in the left half-plane, then
= e_\infty = \lim_{s\to0}s\,E(s) = \lim_{s\to0}\frac{s\,R(s)}{1+L(s)}
. Di sini $E = \frac{R}{1+L}$, seperti di bab [umpan balik](#/signals/lessons/ko-umpan-balik), dan $L = PC$ penguatan loopnya. ¦ Here $E = \frac{R}{1+L}$, as in the chapter on [feedback](#/signals/lessons/ko-umpan-balik), and $L = PC$ is the loop gain.
# Tipe sistem ¦ System type
. Yang menentukan galat tunak adalah perilaku $L$ di dekat $s = 0$, yaitu di frekuensi yang sangat rendah. Di sana setiap integrator memberi satu faktor $\frac1s$. ¦ What decides the steady-state error is the behaviour of $L$ near $s = 0$, that is, at very low frequencies. There every integrator contributes one factor $\frac1s$.
: Tipe sistem $N$ ¦ System type $N$ :: Banyaknya integrator di dalam loop. Tulis $L(s) = \frac{K_0}{s^N}\,g(s)$ dengan $g(0) = 1$. ¦ The number of integrators in the loop. Write $L(s) = \frac{K_0}{s^N}\,g(s)$ with $g(0) = 1$.
{! Untuk loop stabil dengan $L(s) = \frac{K_0}{s^N}g(s)$, $g(0) = 1$, dan acuan $r = \frac{t^k}{k!}$: galatnya nol kalau $N > k$, berhingga kalau $N = k$, dan tumbuh terus kalau $N < k$. ¦ For a stable loop with $L(s) = \frac{K_0}{s^N}g(s)$, $g(0) = 1$, and reference $r = \frac{t^k}{k!}$: the error is zero if $N > k$, finite if $N = k$, and grows without limit if $N < k$.
. **Asumsi:** loop tertutupnya stabil. Tanpa itu tidak ada keadaan tunak. ¦ **Assumption:** the closed loop is stable. Without that there is no steady state.
. **Langkah 1: masukkan acuannya.** Transformasinya $R = \frac{1}{s^{k+1}}$, jadi ¦ **Step 1: insert the reference.** Its transform is $R = \frac{1}{s^{k+1}}$, so
= sE = \frac{1}{s^k}\cdot\frac{s^N}{s^N + K_0g(s)}
. **Langkah 2: ambil limitnya.** Untuk $N > k$ limitnya nol. Untuk $N = k > 0$ limitnya $\frac{1}{K_0}$, dan untuk $N = k = 0$ limitnya $\frac{1}{1+K_0}$. Untuk $N < k$ masih ada kutub di 0, dan $e$ tumbuh seperti $t^{k-N}$. $\blacksquare$ ¦ **Step 2: take the limit.** For $N > k$ the limit is zero. For $N = k > 0$ it is $\frac{1}{K_0}$, and for $N = k = 0$ it is $\frac{1}{1+K_0}$. For $N < k$ a pole at 0 remains, and $e$ grows like $t^{k-N}$. $\blacksquare$
. **Artinya.** Untuk mengikuti acuan yang bergerak makin rumit kita butuh makin banyak integrator. ¦ **What it means.** To follow a reference that moves in a more complicated way we need more integrators.
. **Batas berlakunya:** ini galat terhadap **acuan**. Untuk gangguan, yang dihitung hanya integrator yang letaknya **sebelum** titik masuk gangguan itu. ¦ **Where it stops:** this is the error to a **reference**. For disturbances, only integrators located **before** the point where the disturbance enters count.
}
| Tipe ¦ Type | Tangga ¦ Step $1$ | Ramp $t$ | Parabola $\frac{t^2}{2}$ |
| 0 | $\frac{1}{1+K_p}$ | $\infty$ | $\infty$ |
| 1 | 0 | $\frac{1}{K_v}$ | $\infty$ |
| 2 | 0 | 0 | $\frac{1}{K_a}$ |
. Ketiga konstanta di tabel punya nama: konstanta galat posisi $K_p = L(0)$, konstanta galat kecepatan $K_v = \lim_{s\to0} sL(s)$, dan konstanta galat percepatan $K_a = \lim_{s\to0} s^2L(s)$. **Ramp** adalah acuan yang naik dengan kecepatan tetap. ¦ The three constants in the table have names: the position error constant $K_p = L(0)$, the velocity error constant $K_v = \lim_{s\to0} sL(s)$, and the acceleration error constant $K_a = \lim_{s\to0} s^2L(s)$. A **ramp** is a reference that rises at constant speed.
{= Sebuah antena $P = \frac{1}{s(s+2)}$ mengikuti satelit yang bergerak 0.5°/s. Galatnya harus di bawah 0.05°. Pilih penguatan $K$ dan lihat harganya. ¦ An antenna $P = \frac{1}{s(s+2)}$ follows a satellite that moves at 0.5°/s. The error must be below 0.05°. Choose the gain $K$ and look at the price.
. **Pilih $K$.** Ada satu integrator, jadi tipenya 1, dengan $K_v = \frac K2$. Syarat $\frac{0.5}{K_v} \le 0.05$ perlu $K_v = 10$, jadi $K = 20$. ¦ **Choose $K$.** There is one integrator, so the type is 1, with $K_v = \frac K2$. The condition $\frac{0.5}{K_v} \le 0.05$ needs $K_v = 10$, so $K = 20$.
. **Lihat harganya.** Loop tertutupnya $s^2 + 2s + 20$. Rasio redamannya $\zeta = \frac{1}{\sqrt{20}} = 0.224$, jadi lonjakannya 49%. ¦ **Look at the price.** The closed loop is $s^2 + 2s + 20$. Its damping ratio is $\zeta = \frac{1}{\sqrt{20}} = 0.224$, so the overshoot is 49%.
. **Artinya.** Ketelitian dan redaman saling berebut. Jalan keluarnya ada di bab [lead dan lag](#/signals/lessons/ko-kompensasi). ¦ **What it means.** Accuracy and damping compete. The way out is in the chapter on [lead and lag](#/signals/lessons/ko-kompensasi).
}
& ko-ramp Galat antena terhadap ramp $0.5°$/s. Naikkan $K$: galat akhirnya turun, tetapi ayunannya makin besar. ¦ The error of the antenna to a $0.5°$/s ramp. Raise $K$: the final error falls, but the swings become larger.
# Integrator tidak bisa ditipu ¦ An integrator cannot be fooled
. Teorema berikut lebih kuat dari tabel tadi. Ia tidak butuh fungsi alih, dan berlaku juga untuk sistem yang tidak linear. ¦ The following theorem is stronger than the table. It needs no transfer function, and also holds for systems that are not linear.
{! Kalau pengendalinya memuat $K_i\int e\,dt$ dan loopnya menuju keadaan tunak, maka $e_\infty = 0$, berapa pun $P$, bahkan kalau $P$ nonlinear. ¦ If the controller contains $K_i\int e\,dt$ and the loop reaches a steady state, then $e_\infty = 0$, whatever $P$ is, even if $P$ is nonlinear.
. **Asumsi:** semua sinyal menuju nilai yang tetap, termasuk $u$ dan keadaan integratornya $z = \int e\,dt$. Acuan dan gangguannya konstan. ¦ **Assumptions:** all signals settle to constants, including $u$ and the state of the integrator, $z = \int e\,dt$. The reference and the disturbance are constant.
. **Bukti.** Kalau $z$ konstan, maka $\dot z = e = 0$. $\blacksquare$ ¦ **Proof.** If $z$ is constant, then $\dot z = e = 0$. $\blacksquare$
. **Artinya.** Satu-satunya masukan yang membuat sebuah integrator diam adalah nol. Selama masih ada galat, ia terus mengubah perintahnya. ¦ **What it means.** The only input that keeps an integrator still is zero. As long as there is any error, it goes on changing the command.
. **Batas berlakunya:** seluruh kesulitannya ada di kata "menuju keadaan tunak". Integrator menggeser fase $-90°$ dan bisa merusak kestabilan. Kalau aktuatornya jenuh, keadaan tunak itu tidak pernah tercapai. ¦ **Where it stops:** the whole difficulty lies in the words "reaches a steady state". An integrator shifts the phase by $-90°$ and can destroy stability. If the actuator saturates, that steady state is never reached.
}
{= Angin memberi torsi setara $d = 1$ di masukan antena dengan $C = 20$. Berapa galatnya? Antena itu punya integrator, jadi mengapa galatnya tidak nol? ¦ Wind applies a torque worth $d = 1$ at the input of the antenna with $C = 20$. What is the error? The antenna has an integrator, so why is the error not zero?
. **Hitung.** Fungsi alih dari gangguan ke galat adalah ¦ **Compute.** The transfer function from the disturbance to the error is
= \frac{E}{D} = \frac{-P}{1+PC} = \frac{-1}{s^2+2s+20} \;\to\; -\frac{1}{20} = -0.05°
. **Mengapa tidak nol.** Integratornya ada di $P$, **setelah** gangguan. Yang diam di keadaan tunak adalah masukan integrator itu, $u + d = 0$. Jadi pengendali harus mengeluarkan $-1$, dan pengendali proporsional butuh galat untuk itu. ¦ **Why it is not zero.** The integrator is in $P$, **after** the disturbance. What rests at steady state is the input of that integrator, $u + d = 0$. So the controller must put out $-1$, and a proportional controller needs an error to do so.
. **Obatnya.** Dengan $C = 20 + \frac{K_i}{s}$ galatnya nol. Polinomnya $s^3 + 2s^2 + 20s + K_i$, yang stabil untuk $0 < K_i < 40$. Syarat itu diturunkan di bab [kriteria Routh](#/signals/lessons/ko-routh). ¦ **The cure.** With $C = 20 + \frac{K_i}{s}$ the error is zero. The polynomial is $s^3 + 2s^2 + 20s + K_i$, which is stable for $0 < K_i < 40$. That condition is derived in the chapter on [Routh’s criterion](#/signals/lessons/ko-routh).
}
{! Loop stabil tipe 2 **selalu** melonjak terhadap tangga, siapa pun yang menalanya: $\int_0^\infty e\,dt = 0$. ¦ A stable type-2 loop **always** overshoots a step, whoever tunes it: $\int_0^\infty e\,dt = 0$.
. **Asumsi:** $r = 1$, loopnya mulai dari diam, dan loopnya stabil. ¦ **Assumptions:** $r = 1$, the loop starts at rest, and the loop is stable.
. **Langkah 1: luas sebagai nilai Laplace.** Karena $E(s) = \int_0^\infty e\,e^{-st}dt$, integral dari $e$ adalah $E(0)$. Dengan dua integrator di $L$: ¦ **Step 1: area as a Laplace value.** Because $E(s) = \int_0^\infty e\,e^{-st}dt$, the integral of $e$ is $E(0)$. With two integrators in $L$:
= E(0) = \lim_{s\to0}\frac1s\cdot\frac{s^2}{s^2+K_0g(s)} = 0
. **Langkah 2: tandanya.** $e$ mulai dari $+1$. Supaya luas totalnya nol, ia harus negatif pada suatu waktu, dan di sana $y > r$. $\blacksquare$ ¦ **Step 2: the sign.** $e$ starts at $+1$. For its total area to be zero it must be negative at some time, and there $y > r$. $\blacksquare$
. **Artinya.** Ada sifat loop yang tidak bisa diperbaiki dengan menala. Untuk tipe 1 luasnya $\frac{1}{K_v}$, yang positif, jadi di sana lonjakan bisa dihindari. ¦ **What it means.** Some properties of a loop cannot be repaired by tuning. For type 1 the area is $\frac{1}{K_v}$, which is positive, so there overshoot can be avoided.
. **Batas berlakunya:** ini untuk tangga yang langsung masuk ke loop. Kalau acuannya dihaluskan dulu sebelum masuk, lonjakannya bisa hilang. ¦ **Where it stops:** this is for a step that enters the loop directly. If the reference is smoothed before entering, the overshoot can vanish.
}
# Ringkasan ¦ Summary
| Pertanyaan ¦ Question | Jawaban ¦ Answer |
| Galat terhadap tangga ¦ Error to a step | $\frac{1}{1+K_p}$ untuk tipe 0, nol untuk tipe 1 ke atas ¦ $\frac{1}{1+K_p}$ for type 0, zero for type 1 and up |
| Galat terhadap ramp ¦ Error to a ramp | $\frac{1}{K_v}$ untuk tipe 1, nol untuk tipe 2 ¦ $\frac{1}{K_v}$ for type 1, zero for type 2 |
| Galat akibat gangguan konstan ¦ Error from a constant disturbance | Nol kalau ada integrator **sebelum** gangguan ¦ Zero if there is an integrator **before** the disturbance |
| Tipe 2 dan tangga ¦ Type 2 and a step | $\int_0^\infty e\,dt = 0$, jadi pasti melonjak ¦ $\int_0^\infty e\,dt = 0$, so it must overshoot |
# Tantangan ¦ Challenges
{ **Rumus Truxal.** Sebuah loop tipe 1 punya kutub tertutup $p_i$ dan nol tertutup $z_i$. Buktikan bahwa $\frac{1}{K_v} = \sum\frac{1}{z_i} - \sum\frac{1}{p_i}$. ¦ **Truxal’s formula.** A type-1 loop has closed-loop poles $p_i$ and closed-loop zeros $z_i$. Prove that $\frac{1}{K_v} = \sum\frac{1}{z_i} - \sum\frac{1}{p_i}$.
. **Langkah 1: galat ramp sebagai turunan.** Untuk tipe 1 berlaku $T(0) = 1$. Karena $E = (1-T)R$, galat ramp-nya $e_\infty = \lim\frac{1-T(s)}{s} = -T'(0)$. Dan $T'(0) = \frac{T'(0)}{T(0)} = (\ln T)'(0)$. ¦ **Step 1: the ramp error as a derivative.** For type 1 we have $T(0) = 1$. Because $E = (1-T)R$, the ramp error is $e_\infty = \lim\frac{1-T(s)}{s} = -T'(0)$. And $T'(0) = \frac{T'(0)}{T(0)} = (\ln T)'(0)$.
. **Langkah 2: uraikan logaritmanya.** Logaritma mengubah hasil kali menjadi jumlah: ¦ **Step 2: expand the logarithm.** The logarithm turns products into sums:
= \ln T = c + \sum\ln(s-z_i) - \sum\ln(s-p_i) \;\Rightarrow\; (\ln T)'(0) = -\sum\frac1{z_i} + \sum\frac{1}{p_i} \qquad\blacksquare
. **Pemeriksaan** dengan $s^2+2s+20$: $-\sum\frac1p = -\frac{p_1+p_2}{p_1p_2} = \frac{2}{20} = 0.1$ ✓. ¦ **Check** with $s^2+2s+20$: $-\sum\frac1p = -\frac{p_1+p_2}{p_1p_2} = \frac{2}{20} = 0.1$ ✓.
. **Artinya.** Tanpa nol, galat ramp yang kecil butuh kutub yang jauh. Sebuah nol di kiri, dekat titik asal, membuat galatnya kecil dengan murah. Kompensator lag memakai cara itu. ¦ **What it means.** Without zeros, a small ramp error needs distant poles. A zero on the left, near the origin, makes the error small cheaply. A lag compensator uses this.
}
{ **Sistem yang tidak stabil selalu melonjak.** $P$ punya kutub tidak stabil di $p > 0$. Buktikan bahwa untuk pengendali apa pun yang menstabilkannya, $\int_0^\infty e(t)e^{-pt}dt = 0$ untuk masukan tangga. Apa artinya? ¦ **An unstable plant always overshoots.** $P$ has an unstable pole at $p > 0$. Prove that for any controller that stabilises it, $\int_0^\infty e(t)e^{-pt}dt = 0$ for a step input. What does it mean?
. **Bukti.** $E(s) = \frac{1}{s(1+L)}$. $L$ punya kutub di $p$, jadi $\frac{1}{1+L}$ punya **nol** di $p$, dan $E(p) = 0$. Karena loopnya stabil, integral Laplace konvergen di $s = p$, jadi integral itu memang $E(p)$. $\blacksquare$ ¦ **Proof.** $E(s) = \frac{1}{s(1+L)}$. $L$ has a pole at $p$, so $\frac{1}{1+L}$ has a **zero** at $p$, and $E(p) = 0$. Because the loop is stable, the Laplace integral converges at $s = p$, so that integral is indeed $E(p)$. $\blacksquare$
. **Artinya.** $e$ mulai positif, jadi harus ada bagian yang negatif. **Setiap** loop yang menstabilkan sistem yang tidak stabil pasti melonjak. Makin lambat loopnya dibanding $p$, makin parah, karena bobot $e^{-pt}$ mengecilkan bagian yang datang belakangan. ¦ **What it means.** $e$ starts positive, so there must be a negative part. **Every** loop that stabilises an unstable plant overshoots. The slower the loop compared with $p$, the worse it is, because the weight $e^{-pt}$ shrinks whatever comes late.
}
{ **Menghapus sinus.** Sebuah loop tipe 1 punya $K_v = 10$. Gangguan sinus 0.1 rad/s dengan amplitudo 1 masuk di **keluaran**. Perkirakan sisanya, lalu jelaskan cara menghapusnya sampai nol. ¦ **Removing a sine.** A type-1 loop has $K_v = 10$. A sine disturbance of 0.1 rad/s with amplitude 1 enters at the **output**. Estimate what is left of it, then explain how to remove it entirely.
. **Langkah 1: sisanya.** Di frekuensi rendah $L \approx \frac{K_v}{s}$, jadi $|S(j0.1)| \approx \frac{1}{|1 + \frac{10}{0.1j}|} \approx \frac{1}{100}$. Yang tersisa sekitar 1%. ¦ **Step 1: what is left.** At low frequency $L \approx \frac{K_v}{s}$, so $|S(j0.1)| \approx \frac{1}{|1 + \frac{10}{0.1j}|} \approx \frac{1}{100}$. About 1% is left.
. **Langkah 2: menghapusnya.** Integrator menghapus konstanta karena penguatan $\frac1s$ tak hingga di $\omega = 0$. Jadi untuk sinus di $\omega_0$ taruh $\frac{1}{s^2+\omega_0^2}$ di pengendalinya. Maka $L(j\omega_0) = \infty$, dan $S = 0$ tepat di sana. ¦ **Step 2: removing it.** An integrator removes constants because the gain of $\frac1s$ is infinite at $\omega = 0$. So for a sine at $\omega_0$ put $\frac{1}{s^2+\omega_0^2}$ into the controller. Then $L(j\omega_0) = \infty$, and $S = 0$ exactly there.
. **Artinya.** Aturan umumnya disebut **prinsip model internal**: untuk menolak suatu sinyal, pengendali harus memuat pembangkit sinyal itu. ¦ **What it means.** The general rule is called the **internal model principle**: to reject a signal, the controller must contain a generator of that signal.
}
? $L = \frac{40}{(s+2)(s+5)}$. Berapa galat tunaknya untuk tangga satuan? ¦ $L = \frac{40}{(s+2)(s+5)}$. What is the steady-state error to a unit step?
+ 0.2
- 0
- 0.25
- 0.025
^ $K_p = L(0) = 4$, jadi galatnya $\frac15$. ¦ $K_p = L(0) = 4$, so the error is $\frac15$.
? $L = \frac{6(s+1)}{s^2(s+3)}$ dan loopnya stabil. Berapa galatnya terhadap $r = t$? ¦ $L = \frac{6(s+1)}{s^2(s+3)}$ and the loop is stable. What is the error to $r = t$?
+ 0
- 0.5
- 2
- Tak hingga ¦ Infinite
^ Tipenya 2, jadi ramp diikuti tanpa galat. Galat 0.5 adalah untuk $\frac{t^2}{2}$. ¦ The type is 2, so a ramp is followed without error. An error of 0.5 is for $\frac{t^2}{2}$.
? Sebuah pemanas memakai pengendali dengan suku proporsional dan integral. Jendela dibuka, dan panas yang hilang bertambah. Bagaimana suhunya setelah tenang? ¦ A heater uses a controller with a proportional and an integral term. A window is opened, and more heat is lost. What is the temperature once it has settled?
+ Tepat di nilai acuan ¦ Exactly at the setpoint
- Sedikit di bawah nilai acuan ¦ A little below the setpoint
- Sedikit di atas nilai acuan ¦ A little above the setpoint
- Bergantung pada nilai $K_i$ ¦ Dependent on the value of $K_i$
^ Itu berlaku selama pemanasnya tidak jenuh. $K_i$ hanya menentukan berapa lama waktunya. ¦ This holds as long as the heater does not saturate. $K_i$ only decides how long it takes.
? Rumusnya memberi $e_\infty = 0.01$ untuk $L = \frac{99}{(s+1)^3}$. Apa yang terjadi sebenarnya? ¦ The formula gives $e_\infty = 0.01$ for $L = \frac{99}{(s+1)^3}$. What happens in reality?
+ Loopnya tidak stabil, jadi angka itu tidak berarti ¦ The loop is unstable, so that number means nothing
- Galatnya memang 0.01 ¦ The error is indeed 0.01
- Galatnya 0 ¦ The error is 0
- Galatnya 1 ¦ The error is 1
^ $\frac{K}{(s+1)^3}$ hanya stabil untuk $K < 8$. Teorema nilai akhir tidak pernah memperingatkanmu tentang itu. ¦ $\frac{K}{(s+1)^3}$ is stable only for $K < 8$. The final value theorem never warns you about that.
? Sebuah loop tipe 2 yang stabil diberi tangga. Berapa luas total $\int e\,dt$? ¦ A stable type-2 loop is given a step. What is the total area $\int e\,dt$?
+ 0
- $\frac{1}{K_a}$
- 1
- Selalu positif, tetapi nilainya bergantung pada penalaan ¦ Always positive, but its value depends on the tuning
^ $\int_0^\infty e\,dt = E(0) = 0$.
? Kamu ingin menghapus dengung 50 Hz dari sebuah loop. Apa yang sebaiknya ada di pengendalinya? ¦ You want to remove 50 Hz hum from a loop. What should the controller contain?
+ $\frac{1}{s^2+(100\pi)^2}$
- $\frac{1}{s+100\pi}$
- $\frac{1}{s}$
- $s^2 + (100\pi)^2$
^ Menurut prinsip model internal: pembangkit sinus 50 Hz, yang penguatannya tak hingga tepat di sana. ¦ By the internal model principle: a generator of a 50 Hz sine, whose gain is infinite exactly there.
`),

lesson('ko-pid', 'ko-model', 'PID', 'Bab ini menjelaskan pengendali dengan tiga suku yang menjalankan sebagian besar industri, cara menalanya, dan cara ia gagal. ¦ This chapter explains the three-term controller that runs most of industry, how to tune it, and how it fails.', String.raw`
. Bayangkan kamu mengatur suhu air pancuran. Kalau airnya terlalu dingin, kamu memutar keran sebanding dengan kekurangannya. Kalau setelah lama airnya masih sedikit terlalu dingin, kamu memutar sedikit lagi. Kalau suhunya naik dengan cepat, kamu mulai memutar balik sebelum airnya terlalu panas. Ketiga kebiasaan itu adalah ketiga suku pengendali PID. ¦ Imagine you are adjusting the temperature of a shower. If the water is too cold, you turn the tap in proportion to what is missing. If after a while it is still slightly too cold, you turn it a little more. If the temperature rises quickly, you start turning back before the water gets too hot. These three habits are the three terms of a PID controller.
: Pengendali PID ¦ PID controller :: Pengendali yang perintahnya jumlah dari tiga suku: sebanding dengan galat (P, proporsional), dengan integral galat (I), dan dengan turunan galat (D). ¦ A controller whose command is the sum of three terms: proportional to the error (P), to the integral of the error (I), and to the derivative of the error (D).
= u = K_p\,e + K_i\int_0^te\,d\tau + K_d\,\frac{de}{dt} \qquad C(s) = K_p + \frac{K_i}{s} + K_ds
. Suku P bereaksi pada galat yang **sekarang**. Suku I mengingat galat yang **lalu**. Suku D meramalkan galat yang **akan datang**: dengan $T_d = \frac{K_d}{K_p}$, jumlah $e + T_d\dot e$ adalah perkiraan $e$ sejauh $T_d$ detik ke depan. ¦ The P term reacts to the **present** error. The I term remembers **past** error. The D term predicts **future** error: with $T_d = \frac{K_d}{K_p}$, the sum $e + T_d\dot e$ is an estimate of $e$ a time $T_d$ ahead.
# Tiap suku memindahkan satu koefisien ¦ Each term moves one coefficient
. Untuk memahami peran setiap suku, kita pasang PID pada motor posisi dari [bab orde dua](#/signals/lessons/ko-orde-dua) dan lihat polinom loop tertutupnya. ¦ To understand the role of each term, we put a PID on the position motor of the [chapter on second order](#/signals/lessons/ko-orde-dua) and look at the closed-loop polynomial.
{! Untuk $P = \frac{b}{s(s+a)}$, PID bisa menaruh ketiga kutub tertutup di mana saja, dan ketiga penguatannya ditentukan secara tunggal. ¦ For $P = \frac{b}{s(s+a)}$, PID can put the three closed-loop poles anywhere, and the three gains are determined uniquely.
. **Asumsi:** kutub yang diinginkan real atau berpasangan konjugat, $b \ne 0$, dan turunannya ideal. ¦ **Assumptions:** the wanted poles are real or in conjugate pairs, $b \ne 0$, and the derivative is ideal.
. **Langkah 1: polinomnya.** Kalikan $1 + PC = 0$ dengan $s^2(s+a)$: ¦ **Step 1: the polynomial.** Multiply $1 + PC = 0$ by $s^2(s+a)$:
= s^3 + (a + bK_d)\,s^2 + bK_p\,s + bK_i = 0
. **Langkah 2: samakan koefisiennya.** Setiap penguatan muncul di tepat satu koefisien. Polinom yang diinginkan, $s^3 + c_2s^2 + c_1s + c_0$, dicapai dengan $K_d = \frac{c_2-a}{b}$, $K_p = \frac{c_1}{b}$ dan $K_i = \frac{c_0}{b}$, dan tidak ada pilihan lain. $\blacksquare$ ¦ **Step 2: match the coefficients.** Each gain appears in exactly one coefficient. The wanted polynomial, $s^3 + c_2s^2 + c_1s + c_0$, is reached with $K_d = \frac{c_2-a}{b}$, $K_p = \frac{c_1}{b}$ and $K_i = \frac{c_0}{b}$, and there is no other choice. $\blacksquare$
. **Artinya.** Peran setiap suku terbaca dari koefisiennya. $K_d$ menambah redaman, karena ia mengatur jumlah kutub. $K_p$ mengatur kekakuan, seperti konstanta pegas. $K_i$ menghapus galat, tetapi juga mendorong loop ke arah tidak stabil. ¦ **What it means.** The role of each term can be read from its coefficient. $K_d$ adds damping, because it sets the sum of the poles. $K_p$ sets the stiffness, like a spring constant. $K_i$ removes error, but it also pushes the loop towards instability.
. **Batas berlakunya:** sistem orde tiga ke atas punya lebih banyak kutub daripada penguatan PID, jadi tidak semuanya bisa ditaruh. Selain itu kutubnya memang bebas, tetapi **nol** dari pengendali ikut masuk ke loop tertutup. ¦ **Where it stops:** plants of third order and up have more poles than PID has gains, so not all of them can be placed. And while the poles are free, the **zeros** of the controller also enter the closed loop.
}
. Seberapa besar $K_i$ boleh dipilih? ¦ How large may $K_i$ be chosen?
{! Dengan $a + bK_d > 0$ dan $K_p > 0$, loopnya stabil jika dan hanya jika $0 < K_i < (a + bK_d)K_p$. ¦ With $a + bK_d > 0$ and $K_p > 0$, the loop is stable if and only if $0 < K_i < (a + bK_d)K_p$.
. **Asumsi:** sama seperti di atas, dengan $b > 0$. ¦ **Assumptions:** as above, with $b > 0$.
. **Langkah 1: cari tempat penyeberangannya.** Akar bergerak kontinu terhadap $K_i$. Jadi banyaknya akar di kanan hanya bisa berubah kalau ada akar yang melewati sumbu $j\omega$. Masukkan $s = j\omega$ dan pisahkan bagian imajiner dan bagian realnya: ¦ **Step 1: find the crossings.** Roots move continuously with $K_i$. So the number of roots on the right can change only when a root crosses the $j\omega$ axis. Put in $s = j\omega$ and separate the imaginary and the real part:
= \omega\,(bK_p - \omega^2) = 0, \qquad bK_i = (a+bK_d)\,\omega^2
. Jadi penyeberangan hanya terjadi di $K_i = 0$ (dengan $\omega = 0$) dan di $K_i = (a+bK_d)K_p$ (dengan $\omega^2 = bK_p$). Di antaranya banyaknya akar di kanan tetap. ¦ So crossings happen only at $K_i = 0$ (with $\omega = 0$) and at $K_i = (a+bK_d)K_p$ (with $\omega^2 = bK_p$). In between, the number of roots on the right is constant.
. **Langkah 2: periksa satu titik di setiap selang.** Untuk $K_i$ positif yang kecil, dua akar ada di dekat akar $s^2 + (a+bK_d)s + bK_p$, yang di kiri, dan satu di $s \approx -\frac{K_i}{K_p}$, juga di kiri. Jadi loopnya stabil di seluruh selang itu. Untuk $K_i < 0$ akar yang kecil itu pindah ke kanan. ¦ **Step 2: check one point in each interval.** For small positive $K_i$, two roots are near the roots of $s^2 + (a+bK_d)s + bK_p$, which are on the left, and one is at $s \approx -\frac{K_i}{K_p}$, also on the left. So the loop is stable on that whole interval. For $K_i < 0$ that small root moves to the right.
. **Langkah 3: di atas batas atas.** Jumlah ketiga akar tetap $-(a+bK_d)$, sedangkan hasil kalinya terus membesar. Dua akar yang menyeberang di $\pm j\sqrt{bK_p}$ tidak punya titik lain untuk kembali ke kiri. $\blacksquare$ ¦ **Step 3: above the upper limit.** The three roots still add up to $-(a+bK_d)$, while their product keeps growing. The two roots that crossed at $\pm j\sqrt{bK_p}$ have no other place to come back to the left. $\blacksquare$
. **Artinya.** Makin besar redaman dan kekakuannya, makin banyak suku integral yang bisa ditanggung. ¦ **What it means.** The more damping and stiffness there is, the more integral action the loop can bear.
. **Batas berlakunya:** batas atas itu menganggap tidak ada tunda dan tidak ada saturasi. Di alat sungguhan mulailah dari sepersepuluhnya. ¦ **Where it stops:** that upper limit assumes no delay and no saturation. On real hardware start at a tenth of it.
}
{= Untuk motor tadi, $P = \frac{250}{s(s+12.5)}$, taruh kutubnya di $-20$ dan $-15 \pm 15j$. ¦ For the same motor, $P = \frac{250}{s(s+12.5)}$, put the poles at $-20$ and $-15 \pm 15j$.
. **Polinomnya.** $(s+20)(s^2+30s+450) = s^3 + 50s^2 + 1050s + 9000$. ¦ **The polynomial.** $(s+20)(s^2+30s+450) = s^3 + 50s^2 + 1050s + 9000$.
. **Penguatannya.** Dengan $a = 12.5$ dan $b = 250$: ¦ **The gains.** With $a = 12.5$ and $b = 250$:
= K_d = \frac{50-12.5}{250} = 0.15, \quad K_p = \frac{1050}{250} = 4.2, \quad K_i = \frac{9000}{250} = 36
. **Lonjakannya.** Dari $\zeta = 0.707$ kamu mengharapkan lonjakan 4%, tetapi simulasinya memberi **21%**. Penyebabnya adalah dua nol dari pengendali, yaitu akar $0.15s^2 + 4.2s + 36 = 0$. ¦ **The overshoot.** With $\zeta = 0.707$ you expect 4% overshoot, but simulation gives **21%**. The cause is the two zeros of the controller, the roots of $0.15s^2 + 4.2s + 36 = 0$.
. **Obatnya.** Berikan $-y$ saja ke suku P dan D, bukan $e$. Kutubnya tetap sama, nolnya hilang, dan keluarannya naik tanpa lonjakan yang besar. ¦ **The cure.** Give only $-y$ to the P and D terms, instead of $e$. The poles stay the same, the zeros vanish, and the output rises without a large overshoot.
}
& ko-pid-grafik Motor dengan PID itu. Geser bobot acuan $\beta$, yaitu bagian $r$ yang masuk ke suku P. Suku D hanya melihat $y$. ¦ The motor with that PID. Move the setpoint weight $\beta$, the share of $r$ that enters the P term. The D term sees only $y$.
# Menala tanpa model ¦ Tuning without a model
. Sering kali tidak ada model sistemnya. **Aturan Ziegler-Nichols** (1942) memakai sebuah percobaan. Matikan I dan D, lalu naikkan $K_p$ sampai loopnya berayun tetap. Catat penguatan itu, $K_u$, dan periode ayunannya, $T_u$. Aturannya lalu ¦ Often there is no model of the plant. The **Ziegler-Nichols rule** (1942) uses an experiment. Switch off I and D, then raise $K_p$ until the loop swings steadily. Note that gain, $K_u$, and the period of the swing, $T_u$. The rule is then
= K_p = 0.6K_u, \qquad T_i = \frac{T_u}{2}, \qquad T_d = \frac{T_u}{8}
. dengan waktu integral $T_i$ dan waktu turunan $T_d$ yang menentukan $K_i = \frac{K_p}{T_i}$ dan $K_d = K_pT_d$. ¦ with the integral time $T_i$ and the derivative time $T_d$ that set $K_i = \frac{K_p}{T_i}$ and $K_d = K_pT_d$.
{= $P = \frac{1}{(s+1)^3}$. Cari penguatan menurut Ziegler-Nichols dan nilailah hasilnya. ¦ $P = \frac{1}{(s+1)^3}$. Find the Ziegler-Nichols gains and judge the result.
. **Percobaannya.** Loop berayun tetap di frekuensi dengan fase $-180°$. Setiap faktor harus memberi $-60°$, jadi $\omega = \sqrt3$. Di sana $|P| = \frac18$, jadi $K_u = 8$ dan $T_u = \frac{2\pi}{\sqrt3} = 3.63$ s. ¦ **The experiment.** The loop swings steadily at the frequency where the phase is $-180°$. Each factor must give $-60°$, so $\omega = \sqrt3$. There $|P| = \frac18$, so $K_u = 8$ and $T_u = \frac{2\pi}{\sqrt3} = 3.63$ s.
. **Penguatannya.** $K_p = 4.8$, $T_i = 1.81$ s dan $T_d = 0.453$ s, jadi $K_i = 2.65$ dan $K_d = 2.18$. Simulasinya memberi lonjakan **41%**. ¦ **The gains.** $K_p = 4.8$, $T_i = 1.81$ s and $T_d = 0.453$ s, so $K_i = 2.65$ and $K_d = 2.18$. The simulated overshoot is **41%**.
. **Artinya.** Aturan ini memang dirancang untuk menolak gangguan dengan cepat, bukan untuk respons tangga yang halus. Pakailah sebagai **titik awal**. Dengan $K_p$ dan $K_d$ dibagi 2 dan $K_i$ dibagi 4, lonjakannya tinggal 4.7%. ¦ **What it means.** The rule was designed to reject disturbances fast, not to give a smooth step response. Use it as a **starting point**. With $K_p$ and $K_d$ divided by 2 and $K_i$ divided by 4, the overshoot is only 4.7%.
}
# Integrator yang kekenyangan ¦ The overfed integrator
. Setiap aktuator punya batas. Saat ia jenuh, galatnya tetap ada, dan integratornya terus menumpuk. Begitu $y$ sampai ke tujuan, tumpukan itu harus dihabiskan dulu dengan galat yang **negatif**. Jadi keluarannya melonjak lama. ¦ Every actuator has limits. While it is saturated the error remains, and the integrator keeps piling up. Once $y$ reaches the goal, that pile must first be used up by a **negative** error. So the output overshoots for a long time.
: Windup ¦ Integrator windup :: Penumpukan integrator selama aktuatornya jenuh. ¦ The piling up of the integrator while the actuator is saturated.
: Anti-windup ¦ Anti-windup scheme :: Cara apa pun yang menghentikan penumpukan itu, misalnya dengan mengembalikan selisih antara $u$ yang diminta dan $u$ yang benar-benar diberikan ke integrator. ¦ Any scheme that stops this piling up, for example by feeding the difference between the wanted $u$ and the $u$ actually delivered back to the integrator.
@ pid-windup PID dengan anti-windup: selisih antara $u$ yang diminta dan yang diberikan ikut masuk ke integrator. ¦ PID with anti-windup: the difference between the wanted and the delivered $u$ is also fed to the integrator.
. Program berikut mensimulasikan sistem dan penguatan yang sama tiga kali: tanpa batas aktuator, dengan batas, dan dengan batas serta anti-windup. ¦ The following program simulates the same plant and the same gains three times: without an actuator limit, with a limit, and with a limit plus anti-windup.
$ windup.py
> windup
. Batas aktuator menaikkan lonjakan dari 7% menjadi 19%, dan waktu tunaknya menjadi lebih dari tiga kali. Satu baris anti-windup mengembalikannya. ¦ The limit of the actuator raises the overshoot from 7% to 19%, and more than triples the settling time. One line of anti-windup restores it.
# Ringkasan ¦ Summary
| Suku ¦ Term | Melihat ¦ Looks at | Gunanya ¦ What it is for | Bahayanya ¦ Its danger |
| P | Galat sekarang ¦ The present error | Kekakuan dan kecepatan ¦ Stiffness and speed | Lonjakan ¦ Overshoot |
| I | Galat yang lalu ¦ Past error | Galat tunak nol ¦ Zero steady-state error | Tidak stabil, dan windup ¦ Instability, and windup |
| D | Perubahan galat ¦ The change of the error | Redaman ¦ Damping | Memperbesar derau ¦ Amplifies noise |
# Tantangan ¦ Challenges
{ **Derau di suku D.** Turunan dihitung dari selisih dua sampel, $\frac{y[n]-y[n-1]}{T}$, dan setiap sampel berderau dengan simpangan baku $\sigma$. Berapa derau di suku D, dan mengapa sampling yang lebih cepat memperburuknya? ¦ **Noise in the D term.** The derivative is computed from the difference of two samples, $\frac{y[n]-y[n-1]}{T}$, and each sample has noise of standard deviation $\sigma$. How noisy is the D term, and why does faster sampling make it worse?
. **Langkah 1: hitung.** Kedua derau tidak berkorelasi, jadi ragamnya dijumlahkan: $\frac{2\sigma^2}{T^2}$. Simpangan baku di suku D adalah $\frac{\sqrt2\,\sigma}{T}K_d$. Dengan $\sigma = 0.001$, $T = 1$ ms dan $K_d = 0.15$ didapat 0.21, padahal suku P hanya berderau $4.2\cdot0.001$. ¦ **Step 1: compute.** The two noises are uncorrelated, so their variances add: $\frac{2\sigma^2}{T^2}$. The standard deviation in the D term is $\frac{\sqrt2\,\sigma}{T}K_d$. With $\sigma = 0.001$, $T = 1$ ms and $K_d = 0.15$ this is 0.21, while the P term has only $4.2\cdot0.001$.
. **Langkah 2: mengapa.** Selisih sinyalnya sebanding dengan $T$, tetapi selisih deraunya tidak. ¦ **Step 2: why.** The difference of the signal is proportional to $T$, but the difference of the noise is not.
. **Obatnya** adalah low-pass: $\frac{K_ds}{1+T_fs}$ dengan $T_f \approx \frac{T_d}{10}$. Penguatannya di frekuensi tinggi terbatas di $\frac{K_d}{T_f}$, berapa pun $T$. ¦ **The cure** is a low-pass: $\frac{K_ds}{1+T_fs}$ with $T_f \approx \frac{T_d}{10}$. Its gain at high frequency is limited to $\frac{K_d}{T_f}$, whatever $T$ is.
}
{ **Membatalkan kutub.** Untuk $P = \frac{b}{s+a}$ orang sering memilih PI dengan $\frac{K_i}{K_p} = a$, supaya kutub $P$ hilang. Hitung respons terhadap acuan **dan** terhadap gangguan di masukan $P$. Kapan gagasan ini buruk? ¦ **Cancelling a pole.** For $P = \frac{b}{s+a}$ people often choose PI with $\frac{K_i}{K_p} = a$, so that the pole of $P$ disappears. Work out the response to a reference **and** to a disturbance at the input of $P$. When is this a bad idea?
. **Langkah 1: terhadap acuan.** $L = \frac{K_p(s+a)}{s}\cdot\frac{b}{s+a} = \frac{bK_p}{s}$, jadi $T = \frac{bK_p}{s+bK_p}$. Itu orde satu yang bersih. ¦ **Step 1: to the reference.** $L = \frac{K_p(s+a)}{s}\cdot\frac{b}{s+a} = \frac{bK_p}{s}$, so $T = \frac{bK_p}{s+bK_p}$. That is clean first order.
. **Langkah 2: terhadap gangguan.** $\frac{Y}{D} = \frac{P}{1+L} = \frac{bs}{(s+a)(s+bK_p)}$. Kutub $-a$ **masih ada**. Kalau $a$ kecil, misalnya di oven dengan konstanta waktu satu jam, gangguan meluruh selama satu jam walaupun acuannya diikuti dalam satu menit. ¦ **Step 2: to the disturbance.** $\frac{Y}{D} = \frac{P}{1+L} = \frac{bs}{(s+a)(s+bK_p)}$. The pole $-a$ **is still there**. If $a$ is small, as in an oven with a one-hour time constant, disturbances take an hour to die although the reference is followed within a minute.
. **Artinya.** Untuk sistem yang lambat pakai $\frac{K_i}{K_p}$ yang jauh lebih besar dari $a$, dan haluskan acuannya. Kutub yang dibatalkan tidak hilang. Ia hanya tidak terlihat dari satu arah. ¦ **What it means.** For slow plants use a $\frac{K_i}{K_p}$ much larger than $a$, and smooth the reference. A cancelled pole is not gone. It is only invisible from one side.
}
{ **PID inkremental.** Tulis PID dalam bentuk **inkremental**, $\Delta u[n] = u[n]-u[n-1]$, dan tunjukkan mengapa bentuk itu bebas windup dengan sendirinya. ¦ **Incremental PID.** Write PID in **incremental** form, $\Delta u[n] = u[n]-u[n-1]$, and show why that form is free of windup by itself.
. **Langkah 1: kurangkan dua langkah.** Integralnya tinggal satu suku: ¦ **Step 1: subtract two steps.** Of the integral only one term remains:
= \Delta u[n] = K_p(e[n]-e[n-1]) + K_iT\,e[n] + \frac{K_d}{T}\left(e[n]-2e[n-1]+e[n-2]\right)
. **Langkah 2: potong setelah menjumlahkan.** Integratornya sekarang adalah $u$ sendiri: $u[n] = \mathrm{sat}(u[n-1] + \Delta u[n])$, dengan $\mathrm{sat}$ pemotongan di batas aktuator. Yang disimpan adalah nilai yang **sudah dipotong**, jadi tidak ada yang bisa menumpuk. Begitu $e$ berkurang, $u$ langsung bisa turun. ¦ **Step 2: clip after adding.** The integrator is now $u$ itself: $u[n] = \mathrm{sat}(u[n-1] + \Delta u[n])$, with $\mathrm{sat}$ the clipping at the limits of the actuator. The stored value is the **clipped** one, so nothing can pile up. As soon as $e$ shrinks, $u$ can come down.
. **Artinya.** Keuntungan lainnya: pindah dari mode manual ke otomatis tidak membuat lompatan, karena $u[n-1]$ berapa pun adalah titik awal yang sah. Harganya: tanpa suku I bentuk ini tidak ingat berapa $u$ yang benar. ¦ **What it means.** Another advantage: switching from manual to automatic causes no jump, because any $u[n-1]$ is a valid starting point. The price: without an I term this form has no memory of the right level of $u$.
}
? Suku mana yang menghapus galat tunak akibat gangguan yang konstan? ¦ Which term removes the steady-state error caused by a constant disturbance?
+ I
- P
- D
- P dan D bersama-sama ¦ P and D together
^ Hanya integrator yang bisa mengeluarkan nilai yang bukan nol dengan masukan nol. ¦ Only an integrator can put out a nonzero value with zero input.
? Sebuah loop berayun dengan lonjakan besar, tetapi galat tunaknya nol. Apa langkah pertama yang masuk akal? ¦ A loop swings with a large overshoot but has zero steady-state error. What is a sensible first step?
+ Menaikkan $K_d$ atau menurunkan $K_i$ ¦ Raising $K_d$ or lowering $K_i$
- Menaikkan $K_i$ ¦ Raising $K_i$
- Menaikkan $K_p$ banyak-banyak ¦ Raising $K_p$ a lot
- Menghapus $K_d$ ¦ Removing $K_d$
^ $K_d$ menambah redaman, dan $K_i$ menguranginya. ¦ $K_d$ adds damping, and $K_i$ takes it away.
? $P = \frac{2}{s(s+3)}$, $K_p = 5$ dan $K_d = 1$. Berapa $K_i$ terbesar yang stabil? ¦ $P = \frac{2}{s(s+3)}$, $K_p = 5$ and $K_d = 1$. What is the largest stable $K_i$?
+ 25
- 15
- 50
- 10
^ Batasnya $(a + bK_d)K_p = (3+2)\cdot5$. ¦ The limit is $(a + bK_d)K_p = (3+2)\cdot5$.
? Acuannya melompat, dan suku D dihitung dari $e$. Apa yang terjadi pada $u$? ¦ The reference jumps, and the D term is computed from $e$. What happens to $u$?
+ Ada sentakan besar sesaat ¦ There is a large momentary kick
- Tidak terjadi apa-apa ¦ Nothing happens
- $u$ turun perlahan ¦ $u$ falls slowly
- $u$ berayun terus-menerus ¦ $u$ swings forever
^ Turunan sebuah tangga adalah impuls. Hitung D dari $-y$, dan sentakannya hilang. ¦ The derivative of a step is an impulse. Compute D from $-y$, and the kick is gone.
? Apa yang harus ada supaya windup bisa muncul? ¦ What must be present for windup to appear?
+ Suku I dan aktuator yang jenuh ¦ An I term and a saturating actuator
- Suku D dan derau sensor ¦ A D term and sensor noise
- Sistem yang tidak stabil ¦ An unstable plant
- Tunda di dalam loop ¦ A delay in the loop
^ Tanpa saturasi model linearnya berlaku, dan tanpa suku I tidak ada yang menumpuk. ¦ Without saturation the linear model holds, and without an I term nothing piles up.
? Sebuah loop berayun tetap di $K_p = 20$ dengan periode 0.8 s. Berapa $K_p$ dan $T_i$ untuk PID menurut Ziegler-Nichols? ¦ A loop swings steadily at $K_p = 20$ with a period of 0.8 s. What are $K_p$ and $T_i$ for a PID by Ziegler-Nichols?
+ 12; 0.4 s
- 12; 0.1 s
- 10; 0.8 s
- 20; 0.4 s
^ $K_p = 0.6K_u$ dan $T_i = \frac{T_u}{2}$. ¦ $K_p = 0.6K_u$ and $T_i = \frac{T_u}{2}$.
`),
];
