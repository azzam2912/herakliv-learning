// Analogue electronics, part three: nonlinear op-amp circuits, oscillators, regulators, layout and sensors. Line notation of ../notation.js.
import { lesson } from '../notation.js';

export const ANALOG_SYSTEMS = [
lesson('an-nonlinear', 'an-sistem', 'Rangkaian op-amp nonlinear ¦ Nonlinear op-amp circuits', 'Bab ini menunjukkan rangkaian op-amp yang sengaja tidak linear, yaitu penyearah presisi, penguat logaritma, dan pembanding dengan histeresis. ¦ This chapter shows op-amp circuits that are nonlinear on purpose: the precision rectifier, the logarithmic amplifier and the comparator with hysteresis.', String.raw`
. Bab-bab sebelumnya memakai umpan balik supaya sebuah penguat menjadi selinear mungkin. Banyak tugas justru memerlukan hubungan yang tidak linear. Voltmeter AC memerlukan nilai mutlak, pengukur suara memerlukan logaritma, dan pembaca sinyal digital memerlukan keputusan ya atau tidak. ¦ Earlier chapters used feedback to make an amplifier as linear as possible. Many tasks need a relation that is not linear at all. An AC voltmeter needs an absolute value, a sound meter needs a logarithm, and a digital receiver needs a yes-or-no decision.
. Dua cara membuatnya dibahas di sini. **Umpan balik negatif** lewat komponen nonlinear memindahkan kurva komponen itu ke keluaran rangkaiannya. **Umpan balik positif** membuat rangkaian yang keluarannya hanya punya dua nilai, dan yang mengingat nilai terakhirnya. ¦ Two ways of doing this are covered here. **Negative feedback** through a nonlinear component transfers the curve of that component to the output of the circuit. **Positive feedback** makes a circuit whose output has only two values and which remembers the last one.
: Umpan balik negatif dan positif ¦ Negative and positive feedback :: umpan balik negatif mengembalikan keluaran ke masukan $-$, sehingga simpangan dilawan. Umpan balik positif mengembalikannya ke masukan $+$, sehingga simpangan diperbesar. ¦ negative feedback returns the output to the $-$ input, so a deviation is opposed. Positive feedback returns it to the $+$ input, so a deviation is enlarged.
# Penyearah presisi ¦ The precision rectifier
. [Dioda](#/electronics/lessons/an-catu) biasa memerlukan sekitar 0.7 V sebelum menghantar. Sinyal beramplitudo 0.1 V karena itu tidak bisa disearahkan olehnya. Penyelesaiannya adalah memasang dioda itu di dalam loop umpan balik sebuah op-amp. ¦ An ordinary [diode](#/electronics/lessons/an-catu) needs about 0.7 V before it conducts. It therefore cannot rectify a signal of amplitude 0.1 V. The solution is to place the diode inside the feedback loop of an op-amp.
@ skema/anPresisi Penyearah presisi. Diodanya berada di dalam loop, sehingga op-amp menaikkan keluarannya sendiri sekitar 0.7 V di atas tegangan yang diinginkan. ¦ A precision rectifier. The diode is inside the loop, so the op-amp raises its own output by about 0.7 V above the wanted voltage.
{! Dioda di dalam loop op-amp dengan penguatan $A$ mulai menghantar pada tegangan masukan $\frac{V_D}{A}$, bukan $V_D$. ¦ A diode inside the loop of an op-amp with gain $A$ starts to conduct at an input voltage of $\frac{V_D}{A}$, not $V_D$.
. **Asumsi:** dioda yang menghantar punya tegangan tetap $V_D$, op-ampnya linear, dan keluaran $v_o$ (setelah dioda) dikembalikan ke masukan $-$. ¦ **Assumption:** a conducting diode has a constant voltage $V_D$, the op-amp is linear, and the output $v_o$ (after the diode) is returned to the $-$ input.
. **Langkah 1: tulis persamaan loopnya.** Keluaran op-amp $A(v_i-v_o)$, dan setelah dioda berkurang $V_D$: $v_o=A(v_i-v_o)-V_D$. ¦ **Step 1: write the loop equation.** The output of the op-amp is $A(v_i-v_o)$, and the diode takes away $V_D$: $v_o=A(v_i-v_o)-V_D$.
. **Langkah 2: selesaikan.** $v_o=\frac{A}{1+A}\left(v_i-\frac{V_D}{A}\right)$. Nilainya positif begitu $v_i$ melebihi $\frac{V_D}A$. $\blacksquare$ ¦ **Step 2: solve.** $v_o=\frac{A}{1+A}\left(v_i-\frac{V_D}{A}\right)$. This is positive as soon as $v_i$ exceeds $\frac{V_D}A$. $\blacksquare$
. **Artinya.** Dengan $A=10^5$ ambangnya hanya 7 µV. Umpan balik membagi kekurangan dioda dengan penguatan loopnya. ¦ **What it means.** With $A=10^5$ the threshold is only 7 µV. Feedback divides the diode's flaw by the loop gain.
. **Batas berlakunya:** kalau masukannya negatif, diodanya mati dan loopnya terputus. Keluaran op-amp lalu turun sampai batas catunya. Untuk kembali bekerja ia harus menempuh lebih dari 12 V dengan [laju ayunannya](#/electronics/lessons/an-opamp). Pada 0.5 V/µs, 12.7 V memerlukan 25 µs. ¦ **Where it stops:** if the input is negative, the diode is off and the loop is open. The output of the op-amp then drops to its supply limit. To work again it has to cover more than 12 V at its [slew rate](#/electronics/lessons/an-opamp). At 0.5 V/µs, 12.7 V takes 25 µs.
}
. Rangkaian yang lebih baik memakai penguat membalik dengan dua dioda. Dioda kedua menutup loopnya saat masukannya berlawanan tanda, sehingga op-ampnya tidak pernah sampai ke batas catunya. ¦ A better circuit uses an inverting amplifier with two diodes. The second diode closes the loop when the input has the opposite sign, so the op-amp never reaches its supply limit.
# Penguat logaritma ¦ The logarithmic amplifier
. Intensitas suara dan cahaya bisa berubah sejuta kali lipat. Pengukur untuk rentang sebesar itu memerlukan keluaran yang sebanding dengan **logaritma** masukannya. Kurva transistor bipolar sudah berbentuk seperti itu: $V_{BE}=V_t\ln\frac{I_C}{I_S}$. ¦ The intensity of sound and light can vary a millionfold. A meter for so wide a range needs an output proportional to the **logarithm** of its input. The curve of a bipolar transistor already has that form: $V_{BE}=V_t\ln\frac{I_C}{I_S}$.
. Pasang sebuah transistor di jalur umpan balik penguat membalik. Arus masukannya $\frac{v_i}R$ harus mengalir lewat transistor itu, dan keluarannya menjadi $-V_{BE}$: ¦ Put a transistor in the feedback path of an inverting amplifier. The input current $\frac{v_i}R$ has to flow through that transistor, and the output becomes $-V_{BE}$:
= v_o=-V_t\ln\frac{v_i}{RI_S}
{= Sebuah penguat logaritma punya $R=10$ kΩ dan $I_S=10^{-14}$ A. Berapa keluarannya untuk masukan 1 V dan 1 mV? ¦ A logarithmic amplifier has $R=10$ kΩ and $I_S=10^{-14}$ A. What is its output for inputs of 1 V and 1 mV?
. **Untuk 1 V.** Arusnya 100 µA, sehingga $v_o=-25.85\ \text{mV}\cdot\ln10^{10}=-0.595$ V. ¦ **For 1 V.** The current is 100 µA, so $v_o=-25.85\ \text{mV}\cdot\ln10^{10}=-0.595$ V.
. **Untuk 1 mV.** Arusnya 100 nA, sehingga $v_o=-0.417$ V. ¦ **For 1 mV.** The current is 100 nA, so $v_o=-0.417$ V.
. **Artinya.** Masukan yang berubah seribu kali hanya mengubah keluarannya 179 mV. Setiap kelipatan sepuluh, yang disebut satu dekade, memberi $V_t\ln10=59.5$ mV. ¦ **What it means.** A thousandfold change of the input changes the output by only 179 mV. Each factor of ten, called a decade, gives $V_t\ln10=59.5$ mV.
}
. Rangkaian ini masih sangat peka terhadap suhu, karena $I_S$ menjadi dua kali setiap beberapa kelvin. Cara mengatasinya adalah memakai transistor kedua yang sama dengan arus acuan $I_2$, lalu mengurangkan kedua keluarannya. Yang tersisa $V_t\ln\frac{I_1}{I_2}$, tanpa $I_S$. Faktor $V_t$ masih naik 0.33% per kelvin, dan itu dikompensasi dengan resistor yang nilainya berubah dengan suhu. ¦ This circuit is still very sensitive to temperature, because $I_S$ doubles every few kelvin. The remedy is to use a second, identical transistor with a reference current $I_2$ and to subtract the two outputs. What remains is $V_t\ln\frac{I_1}{I_2}$, without $I_S$. The factor $V_t$ still rises by 0.33% per kelvin, which is compensated with a resistor whose value changes with temperature.
# Pembanding dan Schmitt trigger ¦ Comparators and the Schmitt trigger
: Pembanding ¦ Comparator :: rangkaian yang keluarannya hanya tinggi atau rendah, menurut masukan mana yang lebih besar. ¦ a circuit whose output is only high or low, depending on which input is larger.
. Op-amp tanpa umpan balik sudah bekerja sebagai pembanding. Akan tetapi sinyal sungguhan membawa derau. Kalau sinyalnya melewati ambang dengan perlahan, deraunya membuat masukannya naik dan turun melewati ambang itu berkali-kali. Keluarannya ikut berpindah berkali-kali. ¦ An op-amp without feedback already works as a comparator. But a real signal carries noise. If the signal passes the threshold slowly, the noise makes the input cross that threshold up and down many times. The output then switches many times too.
. Penyelesaiannya adalah memakai dua ambang yang berbeda, satu untuk naik dan satu untuk turun. ¦ The solution is to use two different thresholds, one for rising and one for falling.
: Schmitt trigger ¦ Schmitt trigger :: pembanding dengan umpan balik positif, yang ambangnya bergeser setiap kali keluarannya berpindah. ¦ a comparator with positive feedback, whose threshold moves every time its output switches.
: Histeresis ¦ Hysteresis :: jarak di antara kedua ambang itu. ¦ the distance between those two thresholds.
@ skema/anSchmitt Schmitt trigger membalik. Umpan baliknya masuk ke masukan **positif** lewat pembagi $R_1$ dan $R_2$. ¦ An inverting Schmitt trigger. Its feedback enters the **positive** input through the divider $R_1$ and $R_2$.
{! Dengan keluaran $\pm V_s$ dan $\beta=\frac{R_1}{R_1+R_2}$, kedua ambangnya $\pm\beta V_s$. Derau yang nilai puncak ke puncaknya kurang dari $2\beta V_s$ tidak bisa membuat keluarannya berpindah dua kali untuk satu lintasan sinyal. ¦ With outputs $\pm V_s$ and $\beta=\frac{R_1}{R_1+R_2}$, the two thresholds are $\pm\beta V_s$. Noise whose peak-to-peak value is below $2\beta V_s$ cannot make the output switch twice for one passage of the signal.
. **Asumsi:** pembandingnya ideal. Masukannya sinyal yang naik terus ditambah derau. ¦ **Assumption:** the comparator is ideal. The input is a steadily rising signal plus noise.
. **Langkah 1: ambangnya.** Masukan $+$ berada di $v_+=\beta v_o$. Selama keluarannya $+V_s$, ambangnya $\beta V_s$. Keluarannya berpindah ke $-V_s$ begitu $v_i$ melebihi ambang itu. ¦ **Step 1: the thresholds.** The $+$ input sits at $v_+=\beta v_o$. While the output is $+V_s$, the threshold is $\beta V_s$. The output switches to $-V_s$ as soon as $v_i$ exceeds it.
. **Langkah 2: ambangnya bergeser.** Sekarang ambangnya $-\beta V_s$. Untuk berpindah kembali, masukannya harus **turun** sebanyak $2\beta V_s$. ¦ **Step 2: the threshold moves.** Now the threshold is $-\beta V_s$. To switch back, the input would have to **fall** by $2\beta V_s$.
. **Langkah 3: deraunya.** Sinyalnya hanya naik, sehingga penurunan itu harus berasal dari derau saja. Kalau nilai puncak ke puncak deraunya kurang dari $2\beta V_s$, itu tidak mungkin. $\blacksquare$ ¦ **Step 3: the noise.** The signal only rises, so that fall would have to come from the noise alone. If its peak-to-peak value is below $2\beta V_s$, that is impossible. $\blacksquare$
. **Artinya.** Rangkaian ini mengingat keadaan terakhirnya. Di antara kedua ambang, keluarannya bergantung pada apa yang terjadi sebelumnya. ¦ **What it means.** The circuit remembers its last state. Between the two thresholds, its output depends on what happened before.
. **Batas berlakunya:** histeresis menggeser saat perpindahannya. Untuk pengukuran waktu atau fase, pergeseran itu adalah galat. ¦ **Where it stops:** hysteresis shifts the moment of switching. For measurements of time or phase, that shift is an error.
}
& an-schmitt Sinyal yang berderau dan keluaran Schmitt trigger. Kecilkan histeresisnya sampai keluarannya mulai berpindah berkali-kali. ¦ A noisy signal and the output of the Schmitt trigger. Reduce the hysteresis until the output starts to switch repeatedly.
{= Sebuah Schmitt trigger punya keluaran $\pm12$ V, $R_1=10$ kΩ, dan $R_2=100$ kΩ. Berapa kedua ambang dan histeresisnya? ¦ A Schmitt trigger has outputs $\pm12$ V, $R_1=10$ kΩ and $R_2=100$ kΩ. What are its two thresholds and its hysteresis?
. **Ambangnya.** $\beta=\frac{10}{110}=\frac1{11}$, sehingga ambangnya $\pm\frac{12}{11}=\pm1.09$ V. ¦ **The thresholds.** $\beta=\frac{10}{110}=\frac1{11}$, so the thresholds are $\pm\frac{12}{11}=\pm1.09$ V.
. **Histeresisnya** adalah jarak keduanya, 2.18 V. ¦ **The hysteresis** is the distance between them, 2.18 V.
}
# Ringkasan ¦ Summary
| Rangkaian ¦ Circuit | Umpan balik ¦ Feedback | Hasil ¦ Result |
| Penyearah presisi ¦ Precision rectifier | negatif, lewat dioda ¦ negative, through a diode | ambang $\frac{V_D}A$ ¦ threshold $\frac{V_D}A$ |
| Penguat logaritma ¦ Logarithmic amplifier | negatif, lewat transistor ¦ negative, through a transistor | $-V_t\ln\frac{v_i}{RI_S}$ |
| Schmitt trigger | positif, lewat pembagi ¦ positive, through a divider | ambang $\pm\beta V_s$ ¦ thresholds $\pm\beta V_s$ |
# Tantangan ¦ Challenges
{ Rancang Schmitt trigger membalik dari catu tunggal 5 V, dengan keluaran 0 atau 5 V dan ambang 2 V dan 3 V. ¦ Design an inverting Schmitt trigger from a single 5 V supply, with an output of 0 or 5 V and thresholds of 2 V and 3 V.
. **Langkah 1: rangkaiannya.** Pasang tiga resistor ke masukan $+$: $R_a$ ke 5 V, $R_b$ ke ground, dan $R_f$ ke keluaran. Dengan konduktansi $G=\frac1R$ dan jumlahnya $\Sigma=G_a+G_b+G_f$, hukum arus memberi $v_+=\frac{5G_a+v_oG_f}{\Sigma}$. ¦ **Step 1: the circuit.** Connect three resistors to the $+$ input: $R_a$ to 5 V, $R_b$ to ground and $R_f$ to the output. With conductances $G=\frac1R$ and their sum $\Sigma=G_a+G_b+G_f$, the current law gives $v_+=\frac{5G_a+v_oG_f}{\Sigma}$.
. **Langkah 2: selisih ambangnya.** Kalau $v_o$ berubah 5 V, ambangnya harus berubah 1 V: $\frac{5G_f}\Sigma=1$, sehingga $G_f=\frac\Sigma5$. ¦ **Step 2: the difference of the thresholds.** When $v_o$ changes by 5 V, the threshold must change by 1 V: $\frac{5G_f}\Sigma=1$, so $G_f=\frac\Sigma5$.
. **Langkah 3: ambang bawahnya.** Untuk $v_o=0$: $\frac{5G_a}\Sigma=2$, sehingga $G_a=\frac{2\Sigma}5$. Sisanya $G_b=\frac{2\Sigma}5$. ¦ **Step 3: the lower threshold.** For $v_o=0$: $\frac{5G_a}\Sigma=2$, so $G_a=\frac{2\Sigma}5$. What remains is $G_b=\frac{2\Sigma}5$.
. **Hasilnya.** Perbandingannya dipenuhi misalnya oleh $R_a=R_b=10$ kΩ dan $R_f=20$ kΩ. ¦ **The result.** These ratios are met for example by $R_a=R_b=10$ kΩ and $R_f=20$ kΩ.
}
{ Empat transistor disusun sehingga $V_{BE}$ keempatnya membentuk satu loop tertutup. Buat rangkaian yang menghitung $I_o=\frac{I_1I_2}{I_3}$, dan jelaskan mengapa hasilnya tidak bergantung pada suhu. ¦ Four transistors are arranged so that their $V_{BE}$ form one closed loop. Make a circuit that computes $I_o=\frac{I_1I_2}{I_3}$, and explain why the result does not depend on temperature.
. **Langkah 1: susun loopnya.** Buat dua $V_{BE}$ searah dan dua berlawanan: $V_{BE1}+V_{BE2}=V_{BE3}+V_{BEo}$. ¦ **Step 1: arrange the loop.** Make two $V_{BE}$ point one way and two the other: $V_{BE1}+V_{BE2}=V_{BE3}+V_{BEo}$.
. **Langkah 2: masukkan kurvanya.** Dengan $V_{BE}=V_t\ln\frac I{I_S}$, loopnya menjadi $V_t\ln\frac{I_1I_2}{I_S^2}=V_t\ln\frac{I_3I_o}{I_S^2}$. ¦ **Step 2: insert the curve.** With $V_{BE}=V_t\ln\frac I{I_S}$, the loop becomes $V_t\ln\frac{I_1I_2}{I_S^2}=V_t\ln\frac{I_3I_o}{I_S^2}$.
. **Langkah 3: sederhanakan.** $V_t$ dan $I_S$ muncul sama di kedua ruas dan tercoret, sehingga $I_1I_2=I_3I_o$. Kedua besaran itulah satu-satunya yang bergantung pada suhu. $\blacksquare$ ¦ **Step 3: simplify.** $V_t$ and $I_S$ appear equally on both sides and cancel, so $I_1I_2=I_3I_o$. Those were the only two quantities that depend on temperature. $\blacksquare$
. **Kegunaannya.** Ini disebut prinsip [translinear](#/electronics/lessons/ss-translinear). Dengan $I_1=I_2$ rangkaiannya mengkuadratkan, dan dengan $I_3=I_o$ ia menarik akar. ¦ **Its use.** This is called the [translinear](#/electronics/lessons/ss-translinear) principle. With $I_1=I_2$ the circuit squares, and with $I_3=I_o$ it takes a square root.
}
{ Pada **detektor puncak**, sebuah penyearah presisi mengisi kapasitor $C$ yang lalu menahan nilai puncaknya. Sinyalnya sinus 1 kHz, $C=100$ nF, dan op-ampnya bisa memberi paling banyak 10 mA. Berapa amplitudo terbesar yang masih bisa diikutinya? Berapa resistor $R$ yang sejajar dengan $C$ supaya tegangannya turun paling banyak 1% per periode? ¦ In a **peak detector**, a precision rectifier charges a capacitor $C$ that then holds the peak value. The signal is a 1 kHz sine, $C=100$ nF, and the op-amp can supply at most 10 mA. What is the largest amplitude it can follow? Which resistor $R$ in parallel with $C$ lets the voltage fall by at most 1% per period?
. **Langkah 1: amplitudonya.** Arus kapasitornya paling besar $2\pi fCA$, dan nilainya harus paling banyak 10 mA. Jadi $A\le15.9$ V. ¦ **Step 1: the amplitude.** The capacitor current is at most $2\pi fCA$, which must not exceed 10 mA. So $A\le15.9$ V.
. **Langkah 2: resistornya.** Penurunan relatifnya selama satu periode kira-kira $\frac T{RC}$. Dari $\frac{1\ \text{ms}}{RC}\le0.01$ didapat $R\ge1$ MΩ. ¦ **Step 2: the resistor.** The relative fall in one period is about $\frac T{RC}$. From $\frac{1\ \text{ms}}{RC}\le0.01$ we get $R\ge1$ MΩ.
. **Harganya.** Kalau amplitudonya tiba-tiba mengecil, detektor ini memerlukan waktu sekitar $RC=0.1$ s untuk menunjukkannya. ¦ **The price.** If the amplitude suddenly drops, this detector needs about $RC=0.1$ s to show it.
}
? Ke masukan mana umpan balik sebuah Schmitt trigger disambungkan? ¦ To which input is the feedback of a Schmitt trigger connected?
+ Ke masukan positif ¦ To the positive input
- Ke masukan negatif ¦ To the negative input
- Ke kedua masukan sama besar ¦ To both inputs equally
- Tidak ada umpan balik ¦ There is no feedback
^ Umpan balik positif memperbesar simpangan, sehingga keluarannya punya dua keadaan yang stabil. ¦ Positive feedback enlarges deviations, which gives the output two stable states.
? Mengapa penyearah presisi dengan satu dioda gagal pada frekuensi tinggi? ¦ Why does a precision rectifier with one diode fail at high frequency?
+ Karena op-ampnya harus kembali dulu dari batas catunya ¦ Because the op-amp first has to return from its supply limit
- Karena arus bias op-ampnya ¦ Because of the op-amp's bias current
- Karena tegangan offset op-ampnya ¦ Because of the op-amp's offset voltage
- Karena hambatan masukannya kecil ¦ Because its input resistance is low
^ Selama masukannya negatif loopnya terputus. Perjalanan kembali lebih dari 12 V itu dibatasi laju ayunan. ¦ While the input is negative the loop is open. The way back, over more than 12 V, is limited by the slew rate.
? Masukan sebuah penguat logaritma naik 10 kali. Berapa perubahan besar keluarannya? ¦ The input of a logarithmic amplifier rises tenfold. By how much does the size of its output change?
+ Sekitar 60 mV ¦ By about 60 mV
- Sekitar 26 mV ¦ By about 26 mV
- Menjadi 10 kali ¦ It becomes 10 times larger
- Sekitar 0.7 V ¦ By about 0.7 V
^ $V_t\ln10=59.5$ mV, berapa pun nilai awalnya. ¦ $V_t\ln10=59.5$ mV, whatever the starting value.
? Sebuah sinyal punya derau 80 mV puncak ke puncak. Histeresis mana yang aman? ¦ A signal has 80 mV of peak-to-peak noise. Which hysteresis is safe?
+ 150 mV
- 40 mV
- 0
- 10 mV
^ Histeresisnya harus lebih besar daripada nilai puncak ke puncak deraunya. ¦ The hysteresis has to exceed the peak-to-peak value of the noise.
? Mengapa untuk membandingkan tegangan dipakai pembanding khusus, bukan op-amp biasa? ¦ Why is a dedicated comparator used to compare voltages instead of an ordinary op-amp?
+ Karena op-amp lambat kembali dari batas catunya ¦ Because an op-amp is slow to return from its supply limit
- Karena op-amp tidak punya dua masukan ¦ Because an op-amp does not have two inputs
- Karena pembanding punya penguatan 1 ¦ Because a comparator has a gain of 1
- Karena op-amp tidak bekerja tanpa kapasitor luar ¦ Because an op-amp does not work without an external capacitor
^ Di dalam op-amp ada kapasitor kompensasi yang menjaga kestabilannya, dan kapasitor itu membuatnya lambat. Pembanding tidak memerlukannya. ¦ An op-amp contains a compensation capacitor that keeps it stable, and that capacitor makes it slow. A comparator does not need one.
? Sebuah Schmitt trigger punya keluaran $\pm10$ V dan harus punya ambang $\pm2$ V. Berapa $\frac{R_2}{R_1}$? ¦ A Schmitt trigger has outputs $\pm10$ V and must have thresholds $\pm2$ V. What is $\frac{R_2}{R_1}$?
+ 4
- 5
- 0.2
- 10
^ Diperlukan $\beta=\frac{R_1}{R_1+R_2}=\frac15$, sehingga $R_2=4R_1$. ¦ We need $\beta=\frac{R_1}{R_1+R_2}=\frac15$, so $R_2=4R_1$.
`),
lesson('an-osilator', 'an-sistem', 'Osilator dan pewaktu ¦ Oscillators and timers', 'Bab ini menjelaskan bagaimana sebuah rangkaian menghasilkan sinyal berulang tanpa masukan, dari syarat Barkhausen sampai pewaktu 555. ¦ This chapter explains how a circuit produces a repeating signal without an input, from the Barkhausen condition to the 555 timer.', String.raw`
. Jam, radio, dan komputer memerlukan sinyal yang berulang dengan teratur. Catu dayanya hanya memberi tegangan tetap. Dari mana asal sinyal yang berulang itu? ¦ Clocks, radios and computers need a signal that repeats regularly. Their supply gives only a constant voltage. Where does the repeating signal come from?
: Osilator ¦ Oscillator :: rangkaian yang menghasilkan sinyal berulang tanpa sinyal masukan. Energinya diambil dari catu daya. ¦ a circuit that produces a repeating signal without an input signal. Its energy comes from the supply.
. Ada dua golongan osilator. **Osilator linear** adalah penguat yang keluarannya dikembalikan ke masukannya lewat jaringan yang memilih satu frekuensi. Keluarannya sinus. **Osilator relaksasi** mengisi dan mengosongkan sebuah kapasitor bergantian di antara dua ambang. Keluarannya gelombang kotak atau segitiga. ¦ There are two kinds of oscillator. A **linear oscillator** is an amplifier whose output returns to its input through a network that selects one frequency. Its output is a sine. A **relaxation oscillator** charges and discharges a capacitor in turn between two thresholds. Its output is a square or triangle wave.
# Syarat Barkhausen ¦ The Barkhausen condition
: Penguatan loop $L$ ¦ Loop gain $L$ :: perbandingan sinyal setelah sekali mengelilingi loop terhadap sinyal awalnya, $L=A\beta$. Di sini $A$ penguatan penguatnya, dan $\beta$ bagian keluaran yang dikembalikan ke masukan. Keduanya bisa bergantung pada frekuensi. ¦ the ratio of a signal after one trip around the loop to the original signal, $L=A\beta$. Here $A$ is the gain of the amplifier and $\beta$ the share of the output returned to the input. Both may depend on frequency.
{! Sebuah loop dengan umpan balik positif bisa mempertahankan osilasi pada frekuensi sudut $\omega_0$ hanya kalau $L(j\omega_0)=1$. Artinya besarnya 1 dan fasenya kelipatan 360°. ¦ A loop with positive feedback can sustain an oscillation at angular frequency $\omega_0$ only if $L(j\omega_0)=1$. That means a magnitude of 1 and a phase that is a multiple of 360°.
. **Asumsi:** loopnya linear, sifatnya tidak berubah dengan waktu, dan tidak ada sinyal masukan. ¦ **Assumption:** the loop is linear, its properties do not change with time, and there is no input signal.
. **Langkah 1.** Misalkan keluarannya $Ve^{j\omega_0t}$. Setelah sekali mengelilingi loop, sinyal ini menjadi $L(j\omega_0)Ve^{j\omega_0t}$. ¦ **Step 1.** Let the output be $Ve^{j\omega_0t}$. After one trip around the loop this signal becomes $L(j\omega_0)Ve^{j\omega_0t}$.
. **Langkah 2.** Karena tidak ada masukan lain, hasilnya harus sama dengan sinyal semula: $\left(1-L(j\omega_0)\right)V=0$. Osilasinya ada kalau $V\ne0$, sehingga $L(j\omega_0)=1$. $\blacksquare$ ¦ **Step 2.** Since there is no other input, the result must equal the original signal: $\left(1-L(j\omega_0)\right)V=0$. The oscillation exists if $V\ne0$, so $L(j\omega_0)=1$. $\blacksquare$
. **Artinya.** Syarat fase menentukan **frekuensinya**, dan syarat besar menentukan **penguatan** yang diperlukan. ¦ **What it means.** The phase condition sets the **frequency**, and the magnitude condition sets the **gain** that is needed.
. **Batas berlakunya:** ini syarat **perlu** untuk osilasi yang tepat bertahan. Supaya osilasi tumbuh dari derau, kutub loop tertutupnya harus berada di bidang kanan, artinya punya bagian real positif. Ada loop dengan $|L|>1$ pada fase 360° yang tetap stabil. Karena itu kestabilan diperiksa dengan [cara di bab umpan balik](#/circuits/lessons/umpan-balik). ¦ **Where it stops:** this is a **necessary** condition for an oscillation that just sustains itself. For an oscillation to grow out of noise, the closed-loop poles must lie in the right half-plane, which means that they have a positive real part. Some loops with $|L|>1$ at a phase of 360° are still stable. Stability is therefore checked with the [methods of the feedback chapter](#/circuits/lessons/umpan-balik).
}
# Jembatan Wien ¦ The Wien bridge
. Osilator sinus yang paling dikenal memakai dua resistor $R$ dan dua kapasitor $C$ yang sama. Satu pasang dipasang seri dari keluaran ke masukan $+$, dan pasangan lain dipasang sejajar dari masukan $+$ ke ground. Pada frekuensi rendah kapasitor seri menahan sinyalnya, dan pada frekuensi tinggi kapasitor sejajar menghubungsingkatnya. Hanya di tengahnya sinyal lewat dengan baik. ¦ The best-known sine oscillator uses two equal resistors $R$ and two equal capacitors $C$. One pair is in series from the output to the $+$ input, and the other is in parallel from the $+$ input to ground. At low frequency the series capacitor blocks the signal, and at high frequency the parallel capacitor shorts it. Only in between does the signal pass well.
@ skema/anWien Osilator jembatan Wien. Jaringan RC seri dan sejajar memilih frekuensinya, dan $R_f$ dan $R_1$ memberi penguatan 3. ¦ A Wien bridge oscillator. The series and parallel RC networks select the frequency, and $R_f$ and $R_1$ set a gain of 3.
{! Jaringan Wien meneruskan tepat $\frac13$ dari sinyalnya dengan fase nol pada $\omega_0=\frac1{RC}$. Dengan penguatan $K$, amplitudo osilasinya berubah dengan laju eksponensial $\frac{K-3}{2RC}$. ¦ The Wien network passes exactly $\frac13$ of the signal with zero phase at $\omega_0=\frac1{RC}$. With a gain $K$, the amplitude of the oscillation changes at the exponential rate $\frac{K-3}{2RC}$.
. **Asumsi:** op-ampnya ideal dan memberi penguatan $K=1+\frac{R_f}{R_1}$. ¦ **Assumption:** the op-amp is ideal and gives a gain $K=1+\frac{R_f}{R_1}$.
. **Langkah 1: fungsi transfernya.** Jaringannya pembagi tegangan dengan impedansi seri $R+\frac1{sC}$ dan impedansi sejajar $\frac R{1+sRC}$. Dengan $x=sRC$ hasilnya $\beta=\frac{x}{x^2+3x+1}$. ¦ **Step 1: the transfer function.** The network is a voltage divider with a series impedance $R+\frac1{sC}$ and a parallel impedance $\frac R{1+sRC}$. With $x=sRC$ the result is $\beta=\frac{x}{x^2+3x+1}$.
. **Langkah 2: fase nol.** Pada $\omega_0=\frac1{RC}$, $x=j$ dan $x^2+1=0$. Yang tersisa $\frac j{3j}=\frac13$, bilangan real. ¦ **Step 2: zero phase.** At $\omega_0=\frac1{RC}$, $x=j$ and $x^2+1=0$. What remains is $\frac j{3j}=\frac13$, a real number.
. **Langkah 3: laju tumbuhnya.** Kutub loop tertutupnya memenuhi $1-K\beta=0$, yaitu $x^2+(3-K)x+1=0$. Bagian real akarnya $\frac{K-3}2$, dan dalam $s$ itu $\frac{K-3}{2RC}$. $\blacksquare$ ¦ **Step 3: the growth rate.** The closed-loop poles satisfy $1-K\beta=0$, which is $x^2+(3-K)x+1=0$. The real part of the roots is $\frac{K-3}2$, and in terms of $s$ that is $\frac{K-3}{2RC}$. $\blacksquare$
. **Artinya.** Dengan $K>3$ osilasinya tumbuh, dengan $K<3$ mati, dan hanya pada $K=3$ amplitudonya tetap. ¦ **What it means.** With $K>3$ the oscillation grows, with $K<3$ it dies out, and only at $K=3$ is its amplitude constant.
. **Batas berlakunya:** tidak ada resistor yang memberi tepat 3. Karena itu penguatannya harus turun sendiri kalau amplitudonya naik. Caranya memakai lampu pijar, FET, atau dioda di jaringan penguatannya. ¦ **Where it stops:** no resistor gives exactly 3. The gain must therefore fall by itself as the amplitude rises. This is done with a light bulb, a FET or diodes in the gain network.
}
{= Sebuah osilator Wien punya $R=10$ kΩ, $C=15.9$ nF, dan $K=3.1$. Berapa frekuensinya? Berapa lama sampai derau 1 µV tumbuh menjadi 1 V? ¦ A Wien oscillator has $R=10$ kΩ, $C=15.9$ nF and $K=3.1$. What is its frequency? How long until noise of 1 µV has grown to 1 V?
. **Frekuensinya.** $f=\frac1{2\pi RC}=1.00$ kHz. ¦ **The frequency.** $f=\frac1{2\pi RC}=1.00$ kHz.
. **Waktu tumbuhnya.** Konstanta waktunya $\frac{2RC}{K-3}=\frac{2\cdot0.159\ \text{ms}}{0.1}=3.18$ ms. Tumbuh sejuta kali memerlukan $\ln10^6=13.8$ konstanta waktu, yaitu 44 ms. ¦ **The time to grow.** The time constant is $\frac{2RC}{K-3}=\frac{2\cdot0.159\ \text{ms}}{0.1}=3.18$ ms. Growing a millionfold takes $\ln10^6=13.8$ time constants, which is 44 ms.
. **Artinya.** Dengan $K=3.001$ sinusnya lebih murni, tetapi diperlukan 4.4 detik untuk mulai. ¦ **What it means.** With $K=3.001$ the sine is purer, but it takes 4.4 seconds to start.
}
# Multivibrator ¦ The multivibrator
. Osilator relaksasi yang paling mudah adalah [Schmitt trigger](#/electronics/lessons/an-nonlinear) membalik dengan resistor $R$ dari keluaran ke masukannya, dan kapasitor $C$ dari masukan itu ke ground. Selama keluarannya tinggi, kapasitornya terisi naik. Begitu tegangannya mencapai ambang atas, keluarannya berpindah ke rendah, dan kapasitornya mulai turun. ¦ The simplest relaxation oscillator is an inverting [Schmitt trigger](#/electronics/lessons/an-nonlinear) with a resistor $R$ from its output to its input and a capacitor $C$ from that input to ground. While the output is high, the capacitor charges upwards. As soon as its voltage reaches the upper threshold, the output switches low, and the capacitor starts to fall.
{! Periodenya $T=2RC\ln\frac{1+\beta}{1-\beta}$, dengan $\pm\beta V_s$ kedua ambangnya. Tegangan catunya tidak berpengaruh. ¦ Its period is $T=2RC\ln\frac{1+\beta}{1-\beta}$, with $\pm\beta V_s$ the two thresholds. The supply voltage has no effect.
. **Asumsi:** keluarannya simetris, $\pm V_s$, dan pembandingnya tidak punya tunda. ¦ **Assumption:** the outputs are symmetric, $\pm V_s$, and the comparator has no delay.
. **Langkah 1: tegangan kapasitornya.** Ia mulai di $-\beta V_s$ dan menuju $+V_s$: $v=V_s-(1+\beta)V_se^{-t/RC}$. ¦ **Step 1: the capacitor voltage.** It starts at $-\beta V_s$ and heads for $+V_s$: $v=V_s-(1+\beta)V_se^{-t/RC}$.
. **Langkah 2: saat mencapai ambang.** $v=\beta V_s$ memberi $e^{t/RC}=\frac{1+\beta}{1-\beta}$. Tegangan $V_s$ tercoret. ¦ **Step 2: when it reaches the threshold.** $v=\beta V_s$ gives $e^{t/RC}=\frac{1+\beta}{1-\beta}$. The voltage $V_s$ cancels.
. **Langkah 3: satu periode.** Setengah periode yang lain sama lamanya, sehingga waktunya dikalikan dua. $\blacksquare$ ¦ **Step 3: a full period.** The other half takes the same time, so the time is doubled. $\blacksquare$
. **Artinya.** Tegangan yang lebih tinggi mengisi kapasitornya lebih cepat, tetapi ambangnya juga lebih jauh. Kedua akibat itu saling meniadakan. ¦ **What it means.** A higher voltage charges the capacitor faster, but the threshold is farther away too. The two effects cancel.
. **Batas berlakunya:** kalau $\beta$ mendekati 1, tegangannya mendekati ambang hampir mendatar. Sedikit derau lalu menggeser saat perpindahannya cukup jauh. Karena itu dipilih $\beta$ sekitar 0.3 sampai 0.5. ¦ **Where it stops:** as $\beta$ approaches 1, the voltage nears the threshold almost horizontally. A little noise then shifts the moment of switching considerably. That is why $\beta$ is chosen around 0.3 to 0.5.
}
& an-astabil Tegangan kapasitor dan keluaran multivibrator. Geser β dan bandingkan periodenya. ¦ Capacitor voltage and output of the multivibrator. Move β and compare the period.
# Pewaktu 555 ¦ The 555 timer
. Chip 555 adalah multivibrator siap pakai. Isinya dua pembanding dengan ambang $\frac13V_{CC}$ dan $\frac23V_{CC}$, sebuah flip-flop yang mengingat keadaannya, dan sebuah transistor yang mengosongkan kapasitor. Kapasitornya diisi lewat $R_1+R_2$ dan dikosongkan lewat $R_2$ saja. ¦ The 555 chip is a ready-made multivibrator. It contains two comparators with thresholds $\frac13V_{CC}$ and $\frac23V_{CC}$, a flip-flop that remembers the state, and a transistor that discharges the capacitor. The capacitor charges through $R_1+R_2$ and discharges through $R_2$ alone.
: Siklus kerja $D$ ¦ Duty cycle $D$ :: bagian periode selama keluarannya tinggi. ¦ the share of the period during which the output is high.
. Saat terisi, jarak ke tujuannya turun dari $\frac23V_{CC}$ menjadi $\frac13V_{CC}$, yaitu separuhnya. Itu memerlukan $\ln2$ konstanta waktu. Saat dikosongkan berlaku hal yang sama. Jadi: ¦ While charging, the distance to its target drops from $\frac23V_{CC}$ to $\frac13V_{CC}$, which is half. That takes $\ln2$ time constants. The same holds while discharging. So:
= T=\ln2\,(R_1+2R_2)C,\qquad D=\frac{R_1+R_2}{R_1+2R_2}
{= Sebuah 555 punya $R_1=1$ kΩ, $R_2=10$ kΩ, dan $C=100$ nF. Berapa frekuensi dan siklus kerjanya? ¦ A 555 has $R_1=1$ kΩ, $R_2=10$ kΩ and $C=100$ nF. What are its frequency and duty cycle?
. **Frekuensinya.** $T=0.693\cdot21\ \text k\Omega\cdot100\ \text{nF}=1.456$ ms, sehingga $f=687$ Hz. ¦ **The frequency.** $T=0.693\cdot21\ \text k\Omega\cdot100\ \text{nF}=1.456$ ms, so $f=687$ Hz.
. **Siklus kerjanya.** $D=\frac{11}{21}=52\%$. Nilainya selalu di atas 50%, karena pengisiannya lewat hambatan yang lebih besar. ¦ **The duty cycle.** $D=\frac{11}{21}=52\%$. It is always above 50%, because charging goes through the larger resistance.
}
# Ringkasan ¦ Summary
| Osilator ¦ Oscillator | Frekuensi atau periode ¦ Frequency or period | Syarat ¦ Condition |
| Jembatan Wien ¦ Wien bridge | $f=\frac1{2\pi RC}$ | penguatan 3 ¦ gain of 3 |
| Geser fase ¦ Phase shift | $f=\frac1{2\pi\sqrt6RC}$ | penguatan $-29$ ¦ gain of $-29$ |
| Multivibrator | $T=2RC\ln\frac{1+\beta}{1-\beta}$ | umpan balik positif ¦ positive feedback |
| 555 | $T=\ln2\,(R_1+2R_2)C$ | ambang $\frac13$ dan $\frac23V_{CC}$ ¦ thresholds $\frac13$ and $\frac23V_{CC}$ |
# Tantangan ¦ Challenges
{ Pada **osilator geser fase**, keluaran penguat membalik dikembalikan ke masukannya lewat tiga tahap RC yang sama. Di setiap tahap, sinyalnya lewat kapasitor $C$ dan sebuah resistor $R$ menghubungkan simpul setelahnya ke ground. Buktikan bahwa $\omega_0=\frac1{\sqrt6RC}$ dan bahwa besar penguatannya harus 29. ¦ In a **phase-shift oscillator** the output of an inverting amplifier returns to its input through three equal RC stages. In each stage the signal passes a capacitor $C$, and a resistor $R$ connects the node after it to ground. Prove that $\omega_0=\frac1{\sqrt6RC}$ and that the size of the gain must be 29.
. **Langkah 1: mulai dari ujungnya.** Sebut tegangan simpul terakhir $v$, dan $y=\frac1{sRC}$. Arus di resistor terakhir $\frac vR$ lewat kapasitor terakhir, sehingga simpul sebelumnya di $v(1+y)$. ¦ **Step 1: start from the end.** Call the last node voltage $v$, and $y=\frac1{sRC}$. The current $\frac vR$ in the last resistor flows through the last capacitor, so the node before it is at $v(1+y)$.
. **Langkah 2: ulangi dua kali.** Arus di kapasitor kedua, dalam satuan $\frac vR$, adalah $1+(1+y)=2+y$. Simpul pertama berada di $v(1+3y+y^2)$. Arus di kapasitor pertama $3+4y+y^2$. Jadi masukan jaringannya ¦ **Step 2: repeat twice.** The current in the second capacitor, in units of $\frac vR$, is $1+(1+y)=2+y$. The first node is at $v(1+3y+y^2)$. The current in the first capacitor is $3+4y+y^2$. So the input of the network is
= \frac{v_i}{v}=1+6y+5y^2+y^3
. **Langkah 3: syarat fasenya.** Dengan $s=j\omega$, $y=-ja$ dan $a=\frac1{\omega RC}$. Bagian imajinernya $-6a+a^3$, yang nol saat $a^2=6$. ¦ **Step 3: the phase condition.** With $s=j\omega$, $y=-ja$ and $a=\frac1{\omega RC}$. The imaginary part is $-6a+a^3$, which vanishes when $a^2=6$.
. **Langkah 4: penguatannya.** Bagian realnya $1-5\cdot6=-29$. Jaringannya meneruskan $-\frac1{29}$, sehingga penguatnya harus memberi $-29$. $\blacksquare$ ¦ **Step 4: the gain.** The real part is $1-5\cdot6=-29$. The network passes $-\frac1{29}$, so the amplifier must supply $-29$. $\blacksquare$
}
{ Resistor pengisi pada multivibrator diganti dengan sumber arus tetap $I$, yang arahnya dibalik oleh keluarannya. Seperti apa bentuk tegangan kapasitornya, dan berapa periodenya untuk ambang $\pm V_1$? ¦ The charging resistor of the multivibrator is replaced by a constant current source $I$ whose direction is reversed by the output. What shape does the capacitor voltage have, and what is its period for thresholds $\pm V_1$?
. **Bentuknya.** Arus yang tetap memberi kemiringan yang tetap, $\frac IC$, sehingga tegangannya segitiga. ¦ **The shape.** A constant current gives a constant slope, $\frac IC$, so the voltage is a triangle.
. **Periodenya.** Dalam satu periode ia menempuh $4V_1$: $T=\frac{4CV_1}{I}$. ¦ **The period.** In one period it covers $4V_1$: $T=\frac{4CV_1}{I}$.
. **Kegunaannya.** Frekuensinya sebanding **lurus** dengan $I$. Kalau arus itu diatur oleh sebuah tegangan, rangkaiannya menjadi osilator terkendali tegangan. ¦ **Its use.** The frequency is **linear** in $I$. If a voltage sets that current, the circuit becomes a voltage-controlled oscillator.
}
{ Faktor kualitas $Q$ menyatakan seberapa tajam sebuah jaringan memilih frekuensinya. Di dekat resonansi, fasenya berubah kira-kira $\phi\approx-2Q\frac{\Delta f}f$. Kristal kuarsa punya $Q\approx10^5$, dan jembatan Wien $Q=\frac13$. Kalau penguatnya menambah fase 1°, berapa pergeseran frekuensi keduanya? ¦ The quality factor $Q$ says how sharply a network selects its frequency. Near resonance its phase changes by about $\phi\approx-2Q\frac{\Delta f}f$. A quartz crystal has $Q\approx10^5$, and a Wien bridge $Q=\frac13$. If the amplifier adds 1° of phase, by how much does the frequency of each shift?
. **Langkah 1.** Fase total loopnya harus tetap nol, sehingga jaringannya harus memberi $-1°=-0.01745$ rad. Jadi $\frac{\Delta f}f=\frac{0.01745}{2Q}$. ¦ **Step 1.** The total phase of the loop must stay zero, so the network must supply $-1°=-0.01745$ rad. Hence $\frac{\Delta f}f=\frac{0.01745}{2Q}$.
. **Langkah 2.** Untuk kristal hasilnya 0.087 ppm (seperjuta), dan untuk jembatan Wien 2.6%. ¦ **Step 2.** For the crystal this is 0.087 ppm (parts per million), and for the Wien bridge 2.6%.
. **Artinya.** Inilah alasan jam memakai kristal. Osilasi yang berasal dari komponen yang sifatnya sendiri nonlinear dibahas di [soal IPhO 2016](#/circuits/exam/ol-neuristor). ¦ **What it means.** This is why clocks use crystals. Oscillation that comes from a component with a nonlinear characteristic of its own is treated in the [IPhO 2016 problem](#/circuits/exam/ol-neuristor).
}
? Berapa penguatan yang diperlukan sebuah osilator jembatan Wien? ¦ What gain does a Wien bridge oscillator need?
+ 3
- 1
- 29
- $\frac13$
^ Jaringannya hanya meneruskan sepertiga sinyalnya, sehingga penguatnya harus mengembalikannya tiga kali. ¦ The network passes only a third of the signal, so the amplifier has to restore it threefold.
? Penguatan sebuah osilator Wien ternyata 2.9. Apa yang terjadi? ¦ The gain of a Wien oscillator turns out to be 2.9. What happens?
+ Osilasinya mati ¦ The oscillation dies out
- Osilasinya tumbuh ¦ The oscillation grows
- Frekuensinya menjadi dua kali ¦ The frequency doubles
- Keluarannya menjadi gelombang kotak ¦ The output becomes a square wave
^ Laju tumbuhnya $\frac{K-3}{2RC}$ negatif untuk $K=2.9$. ¦ The growth rate $\frac{K-3}{2RC}$ is negative for $K=2.9$.
? Catu sebuah 555 dinaikkan dari 5 ke 10 V. Apa yang terjadi dengan frekuensinya? ¦ The supply of a 555 is raised from 5 to 10 V. What happens to its frequency?
+ Frekuensinya hampir tidak berubah ¦ The frequency hardly changes
- Frekuensinya menjadi dua kali ¦ The frequency doubles
- Frekuensinya menjadi separuh ¦ The frequency halves
- Frekuensinya menjadi nol ¦ The frequency becomes zero
^ Ambang dan laju pengisiannya sama-sama sebanding dengan catunya. ¦ The thresholds and the charging rate are both proportional to the supply.
? Sebuah multivibrator punya $\beta=0.5$. Berapa periodenya? ¦ A multivibrator has $\beta=0.5$. What is its period?
+ $2.2RC$
- $RC$
- $0.69RC$
- $6.28RC$
^ $2RC\ln\frac{1.5}{0.5}=2RC\ln3=2.2RC$. ¦ $2RC\ln\frac{1.5}{0.5}=2RC\ln3=2.2RC$.
? Apa fungsi lampu pijar di dalam sebuah osilator Wien? ¦ What does a light bulb do inside a Wien oscillator?
+ Menjaga amplitudonya tetap ¦ It keeps the amplitude constant
- Memilih frekuensinya ¦ It selects the frequency
- Menunjukkan bahwa osilatornya hidup ¦ It shows that the oscillator is on
- Menurunkan derau op-ampnya ¦ It lowers the noise of the op-amp
^ Hambatannya naik kalau makin panas. Amplitudo yang besar memanaskannya dan menurunkan penguatannya. ¦ Its resistance rises as it warms. A large amplitude heats it and lowers the gain.
? Dari mana osilasi mulai kalau sebuah osilator tidak punya masukan? ¦ How does the oscillation start if an oscillator has no input?
+ Dari derau dan kejutan saat catunya dinyalakan ¦ From noise and the transient when the supply is switched on
- Dari tegangan catu yang bergetar ¦ From a supply voltage that vibrates
- Dari sentuhan tangan ¦ From the touch of a hand
- Dari kapasitor bypass ¦ From the bypass capacitor
^ Derau berisi semua frekuensi. Frekuensi yang memenuhi syarat loopnya tumbuh secara eksponensial. ¦ Noise contains all frequencies. The one that meets the loop condition grows exponentially.
`),
lesson('an-regulator', 'an-sistem', 'Regulator dan penguat daya ¦ Regulators and power', 'Bab ini menjelaskan regulator tegangan linear, yaitu acuannya yang tidak bergantung pada suhu, kestabilan loopnya, dan cara menghitung panasnya. ¦ This chapter explains the linear voltage regulator: its temperature-independent reference, the stability of its loop, and how to compute its heat.', String.raw`
. Bab [catu daya](#/electronics/lessons/an-catu) menghasilkan tegangan searah yang masih punya riak dan yang turun kalau bebannya membesar. Sebuah prosesor atau sensor memerlukan tegangan yang tetap, misalnya 3.3 V, dengan simpangan paling banyak beberapa persen. Rangkaian yang menyediakannya disebut regulator. ¦ The chapter on [power supplies](#/electronics/lessons/an-catu) produced a direct voltage that still has ripple and that falls when the load grows. A processor or sensor needs a steady voltage, for example 3.3 V, within a few percent. The circuit that provides it is called a regulator.
: Regulator linear ¦ Linear regulator :: rangkaian yang memasang sebuah transistor seri di antara masukan dan beban, dan mengatur transistor itu dengan umpan balik supaya tegangan keluarannya tetap. ¦ a circuit that places a transistor in series between input and load, and controls that transistor with feedback so that the output voltage stays constant.
: Tegangan acuan $V_{ref}$ ¦ Reference voltage $V_{ref}$ :: tegangan tetap yang teliti, yang dipakai sebagai pembanding untuk keluarannya. ¦ a precise constant voltage used as a comparison for the output.
@ skema/anRegulator Regulator linear. Isinya tegangan acuan, penguat galat yang membandingkan, transistor seri yang membawa arus beban, dan pembagi umpan balik $R_1$ dan $R_2$. ¦ A linear regulator. It contains a reference voltage, an error amplifier that compares, a series transistor that carries the load current, and a feedback divider $R_1$ and $R_2$.
. Rangkaian ini adalah penguat tak membalik yang masukannya $V_{ref}$. Umpan balik juga membagi hambatan keluarannya dengan penguatan loopnya, sehingga keluarannya hampir tidak turun saat bebannya membesar. Di rumus berikut $r_o$ hambatan keluaran tanpa umpan balik, dan $A\beta$ penguatan loopnya: ¦ This circuit is a non-inverting amplifier with $V_{ref}$ as its input. Feedback also divides its output resistance by the loop gain, so the output hardly falls when the load grows. In the formulas below, $r_o$ is the output resistance without feedback, and $A\beta$ the loop gain:
= V_o=V_{ref}\left(1+\frac{R_1}{R_2}\right),\qquad R_{out}=\frac{r_o}{1+A\beta}
. Tiga pertanyaan menentukan mutunya. Seberapa tetap acuannya? Apakah loopnya stabil? Dan ke mana panasnya pergi? Ketiganya dibahas berurutan. ¦ Three questions decide its quality. How steady is its reference? Is its loop stable? And where does its heat go? They are treated in turn.
# Acuan celah pita ¦ The bandgap reference
. Hampir semua sifat silikon berubah dengan suhu. Caranya membuat tegangan yang tetap adalah **menjumlahkan** dua tegangan, yang satu turun dan yang lain naik dengan suhu, supaya perubahannya saling meniadakan. ¦ Almost every property of silicon changes with temperature. The way to make a steady voltage is to **add** two voltages, one that falls and one that rises with temperature, so that their changes cancel.
. Tegangan yang turun adalah $V_{BE}$ sebuah transistor bipolar, sekitar 2 mV per kelvin. Tegangan yang naik adalah selisih $V_{BE}$ dua transistor yang rapat arusnya berbeda $n$ kali, $\Delta V_{BE}=V_t\ln n$ dengan $V_t=\frac{kT}q$. Rapat arus adalah arus per luas emitor. Selisih ini sebanding dengan suhu mutlak $T$. ¦ The voltage that falls is the $V_{BE}$ of a bipolar transistor, by about 2 mV per kelvin. The voltage that rises is the difference in $V_{BE}$ of two transistors whose current densities differ by a factor $n$, $\Delta V_{BE}=V_t\ln n$ with $V_t=\frac{kT}q$. Current density is current per emitter area. This difference is proportional to the absolute temperature $T$.
: Celah pita ¦ Bandgap :: energi terkecil yang diperlukan untuk melepaskan sebuah elektron dari ikatannya di dalam kristal. Untuk silikon, dibagi muatan elektron, nilainya sekitar 1.2 V kalau diperpanjang lurus sampai suhu nol mutlak. ¦ the smallest energy needed to free an electron from its bond in a crystal. For silicon, divided by the electron charge, it is about 1.2 V when extended in a straight line to absolute zero.
{! Jumlah $V_{BE}+K\Delta V_{BE}$ tidak berubah dengan suhu, sampai orde pertama, kalau $K\ln n\cdot\frac{k}{q}=2$ mV/K. Nilainya lalu mendekati celah pita silikon, sekitar 1.2 V. ¦ The sum $V_{BE}+K\Delta V_{BE}$ does not change with temperature, to first order, if $K\ln n\cdot\frac{k}{q}=2$ mV/K. Its value is then close to the bandgap of silicon, about 1.2 V.
. **Asumsi:** $V_{BE}$ turun lurus sebesar 2 mV per kelvin, dan kedua transistornya bersuhu sama. ¦ **Assumption:** $V_{BE}$ falls in a straight line by 2 mV per kelvin, and both transistors are at the same temperature.
. **Langkah 1: kemiringan suku kedua.** $\frac d{dT}\left(K\frac{kT}q\ln n\right)=K\frac kq\ln n$, yang tetap dan positif. Pilih $K$ supaya nilainya 2 mV/K. Kemiringan totalnya lalu nol. ¦ **Step 1: the slope of the second term.** $\frac d{dT}\left(K\frac{kT}q\ln n\right)=K\frac kq\ln n$, which is constant and positive. Choose $K$ so that it equals 2 mV/K. The total slope is then zero.
. **Langkah 2: nilainya.** Kalau garis $V_{BE}$ diperpanjang sampai $T=0$, ia memotong di $V_{G0}\approx1.2$ V. Di sana suku keduanya nol, karena sebanding dengan $T$. Jumlah yang mendatar punya nilai yang sama di semua suhu, sehingga nilainya $V_{G0}$. $\blacksquare$ ¦ **Step 2: its value.** If the line of $V_{BE}$ is extended to $T=0$, it ends at $V_{G0}\approx1.2$ V. There the second term is zero, because it is proportional to $T$. A flat sum has the same value at every temperature, so its value is $V_{G0}$. $\blacksquare$
. **Artinya.** Nilai acuannya berasal dari sifat silikon itu sendiri, bukan dari ukuran komponennya. Karena itu ia hampir sama di semua chip. ¦ **What it means.** The value of the reference comes from a property of silicon itself, not from the size of the components. It is therefore nearly the same on every chip.
. **Batas berlakunya:** kurva $V_{BE}$ sebenarnya sedikit melengkung. Karena itu masih ada variasi beberapa milivolt di antara −40 dan 125 °C. ¦ **Where it stops:** the curve of $V_{BE}$ is really slightly bent. A variation of a few millivolts therefore remains between −40 and 125 °C.
}
{= Sebuah acuan memakai $n=8$, dan $V_{BE}=0.65$ V pada 300 K. Berapa $K$ yang diperlukan, dan berapa tegangan acuannya? ¦ A reference uses $n=8$, with $V_{BE}=0.65$ V at 300 K. What $K$ is needed, and what is the reference voltage?
. **Kemiringannya.** $\Delta V_{BE}=25.85\ln8=53.8$ mV pada 300 K, sehingga kemiringannya $\frac{53.8}{300}=0.179$ mV/K. Jadi $K=\frac2{0.179}=11.2$. ¦ **The slope.** $\Delta V_{BE}=25.85\ln8=53.8$ mV at 300 K, so its slope is $\frac{53.8}{300}=0.179$ mV/K. So $K=\frac2{0.179}=11.2$.
. **Nilainya.** $0.65+11.2\cdot0.0538=1.25$ V. ¦ **The value.** $0.65+11.2\cdot0.0538=1.25$ V.
}
# Kestabilan loopnya ¦ The stability of the loop
. Beban sebuah regulator hampir selalu punya kapasitor besar supaya tegangannya tidak bergoyang. Kapasitor itu, bersama hambatan beban $R_L$, menambah satu [kutub](#/electronics/lessons/dv-frekuensi) pada $\frac1{2\pi R_{L}C}$. Penguat galatnya punya kutub sendiri. Setiap kutub menambah ketertinggalan fase sampai 90°. Dengan dua kutub dan penguatan loop yang besar, loopnya hampir berosilasi. ¦ The load of a regulator almost always has a large capacitor to keep the voltage from shaking. Together with the load resistance $R_L$ it adds a [pole](#/electronics/lessons/dv-frekuensi) at $\frac1{2\pi R_{L}C}$. The error amplifier has a pole of its own. Each pole adds up to 90° of phase lag. With two poles and a large loop gain, the loop is close to oscillating.
. [ESR](#/electronics/lessons/an-komponen) kapasitor itu ternyata menolong. Di atas $\frac1{2\pi R_{ESR}C}$ kapasitornya tampak sebagai resistor, sehingga fasenya kembali. Dalam istilah fungsi transfer, ESR memberi sebuah nol. ¦ The [ESR](#/electronics/lessons/an-komponen) of that capacitor turns out to help. Above $\frac1{2\pi R_{ESR}C}$ the capacitor looks like a resistor, so phase is recovered. In terms of the transfer function, the ESR provides a zero.
. Karena itu lembar data regulator lama mensyaratkan ESR **paling sedikit**. Kapasitor keramik dengan ESR yang sangat kecil bisa membuat regulator seperti itu berosilasi. Dasar teorinya ada di bab [umpan balik dan kestabilan](#/circuits/lessons/umpan-balik). ¦ This is why the data sheets of older regulators require a **minimum** ESR. A ceramic capacitor with a very small ESR can make such a regulator oscillate. The theory behind it is in the chapter on [feedback and stability](#/circuits/lessons/umpan-balik).
# Panas ¦ Heat
. Transistor serinya menahan selisih tegangan $V_i-V_o$ sambil mengalirkan seluruh arus beban $I$. Daya $(V_i-V_o)I$ menjadi panas. Panas itu harus mengalir dari chip ke udara. ¦ The series transistor holds the voltage difference $V_i-V_o$ while carrying the full load current $I$. The power $(V_i-V_o)I$ turns to heat. That heat has to flow from the chip to the air.
: Hambatan panas $\theta$ ¦ Thermal resistance $\theta$ :: kenaikan suhu per watt panas yang mengalir, dalam K/W. Rumusnya sama dengan hukum Ohm: beda suhu $=P\theta$, dengan daya $P$ berperan sebagai arus dan suhu sebagai tegangan. ¦ the rise in temperature per watt of heat flowing, in K/W. Its formula is like Ohm's law: temperature difference $=P\theta$, with the power $P$ in the role of current and temperature in that of voltage.
. Jalur panasnya punya tiga hambatan yang terpasang seri: dari sambungan (junction) transistor ke bungkusnya, $\theta_{jc}$; dari bungkus ke pendingin, $\theta_{cs}$; dan dari pendingin ke udara, $\theta_{sa}$. Dengan suhu udara $T_a$, suhu sambungannya: ¦ The heat path has three resistances in series: from the transistor's junction to its case, $\theta_{jc}$; from the case to the heat sink, $\theta_{cs}$; and from the heat sink to the air, $\theta_{sa}$. With an air temperature $T_a$, the junction temperature is:
= T_j=T_a+P(\theta_{jc}+\theta_{cs}+\theta_{sa})
. Kadang daya itu sendiri naik dengan suhu. Pemanasan lalu menambah panas, yang menambah pemanasan lagi. Kapan hal ini berhenti sendiri? ¦ Sometimes the power itself rises with temperature. Warming then adds heat, which adds more warming. When does this stop by itself?
{! Kalau daya $P$ naik dengan suhu $T$, titik kerja termalnya stabil hanya kalau $\theta\frac{dP}{dT}<1$. ¦ If the power $P$ rises with temperature $T$, a thermal operating point is stable only if $\theta\frac{dP}{dT}<1$.
. **Asumsi:** seluruh benda bersuhu sama dan punya satu kapasitas panas $C_\theta$, dan $P$ fungsi yang mulus dari $T$. ¦ **Assumption:** the whole body has one temperature and one heat capacity $C_\theta$, and $P$ is a smooth function of $T$.
. **Langkah 1: neraca panasnya.** Panas yang tersimpan sama dengan panas yang dihasilkan dikurangi panas yang dibuang: $C_\theta\frac{dT}{dt}=P(T)-\frac{T-T_a}\theta$. ¦ **Step 1: the heat balance.** The heat stored equals the heat produced less the heat removed: $C_\theta\frac{dT}{dt}=P(T)-\frac{T-T_a}\theta$.
. **Langkah 2: simpangan kecil.** Di titik setimbang ruas kanannya nol. Untuk simpangan kecil $\delta$ darinya, $C_\theta\frac{d\delta}{dt}=\left(\frac{dP}{dT}-\frac1\theta\right)\delta$. ¦ **Step 2: a small deviation.** At equilibrium the right-hand side is zero. For a small deviation $\delta$ from it, $C_\theta\frac{d\delta}{dt}=\left(\frac{dP}{dT}-\frac1\theta\right)\delta$.
. **Langkah 3: syaratnya.** Simpangan itu mengecil hanya kalau isi kurungnya negatif, yaitu $\theta\frac{dP}{dT}<1$. $\blacksquare$ ¦ **Step 3: the condition.** The deviation shrinks only if the bracket is negative, which is $\theta\frac{dP}{dT}<1$. $\blacksquare$
. **Artinya.** Panas yang dibuang harus naik lebih cepat dengan suhu daripada panas yang dihasilkan. Kalau tidak, suhunya naik terus sampai transistornya rusak. ¦ **What it means.** The heat removed must rise faster with temperature than the heat produced. Otherwise the temperature keeps rising until the transistor is destroyed.
. **Batas berlakunya:** sebagian chip bisa jauh lebih panas daripada rata-ratanya. Transistor bipolar daya bisa membentuk titik panas walaupun menurut rumus ini aman. ¦ **Where it stops:** part of a chip can be much hotter than its average. A power bipolar transistor can form a hot spot even though this formula calls it safe.
}
& an-panas Panas yang dihasilkan (melengkung) dan yang dibuang (lurus) terhadap suhu. Geser hambatan panasnya. Kedua titik potongnya bertemu lalu hilang, dan setelah itu tidak ada lagi titik kerja yang stabil. ¦ Heat produced (curved) and heat removed (straight) against temperature. Slide the thermal resistance. The two crossings meet and vanish, and after that no stable operating point is left.
{= Sebuah regulator mengubah 12 V menjadi 5 V pada 1 A. Jumlah $\theta_{jc}+\theta_{cs}$ adalah 4 K/W, udaranya 50 °C, dan sambungannya boleh paling panas 125 °C. Pendingin seperti apa yang diperlukan? ¦ A regulator turns 12 V into 5 V at 1 A. The sum $\theta_{jc}+\theta_{cs}$ is 4 K/W, the air is at 50 °C, and the junction may reach at most 125 °C. Which heat sink is needed?
. **Panasnya.** $P=(12-5)\cdot1=7$ W. ¦ **The heat.** $P=(12-5)\cdot1=7$ W.
. **Pendinginnya.** Hambatan panas totalnya paling banyak $\frac{125-50}7=10.7$ K/W, sehingga pendinginnya paling banyak 6.7 K/W. ¦ **The heat sink.** The total thermal resistance may be at most $\frac{125-50}7=10.7$ K/W, so that of the heat sink at most 6.7 K/W.
. **Efisiensinya** $\frac5{12}=42\%$, dan tidak bisa lebih baik dengan regulator linear apa pun. ¦ **The efficiency** is $\frac5{12}=42\%$, and no linear regulator can do better.
}
# Ringkasan ¦ Summary
| Pertanyaan ¦ Question | Rumus ¦ Formula | Contoh ¦ Example |
| Tegangan keluaran ¦ Output voltage | $V_{ref}\left(1+\frac{R_1}{R_2}\right)$ | 1.25 V dikali 4 memberi 5 V ¦ 1.25 V times 4 gives 5 V |
| Acuan ¦ Reference | $V_{BE}+K\Delta V_{BE}$ | 1.25 V |
| Panas ¦ Heat | $(V_i-V_o)I$ | 7 W |
| Suhu sambungan ¦ Junction temperature | $T_a+P\theta$ | paling panas 125 °C ¦ at most 125 °C |
| Efisiensi terbesar ¦ Largest efficiency | $\frac{V_o}{V_i}$ | 42% |
# Tantangan ¦ Challenges
{ Buktikan bahwa efisiensi regulator linear tidak pernah melebihi $\frac{V_o}{V_i}$. Pada **konverter buck**, sebuah saklar menyambungkan induktor bergantian ke $V_i$ selama bagian $D$ dari periode $T$, dan ke ground selama sisanya. Tunjukkan bahwa konverter buck ideal melewati batas tadi, dan cari $D$-nya. ¦ Prove that the efficiency of a linear regulator never exceeds $\frac{V_o}{V_i}$. In a **buck converter**, a switch connects an inductor to $V_i$ during a share $D$ of the period $T$, and to ground for the rest. Show that an ideal buck converter beats that limit, and find $D$.
. **Langkah 1: regulator linear.** Transistornya terpasang seri, sehingga arus masukannya paling sedikit sebesar arus keluarannya: $\eta\le\frac{V_oI}{V_iI}=\frac{V_o}{V_i}$. $\blacksquare$ ¦ **Step 1: the linear regulator.** Its transistor is in series, so the input current is at least the output current: $\eta\le\frac{V_oI}{V_iI}=\frac{V_o}{V_i}$. $\blacksquare$
. **Langkah 2: konverter buck.** Dalam keadaan tunak, arus induktornya kembali ke nilai semula setiap periode. Jadi rata-rata tegangannya nol: $(V_i-V_o)DT=V_o(1-D)T$, sehingga $V_o=DV_i$. ¦ **Step 2: the buck converter.** In steady state the inductor current returns to its starting value every period. So its average voltage is zero: $(V_i-V_o)DT=V_o(1-D)T$, giving $V_o=DV_i$.
. **Langkah 3: efisiensinya.** Saklar ideal tidak pernah menahan tegangan dan mengalirkan arus pada saat yang sama, sehingga tidak ada panas dan efisiensinya 100%. Arus rata-rata dari masukannya $DI$, lebih kecil daripada arus bebannya. ¦ **Step 3: its efficiency.** An ideal switch never holds a voltage and carries a current at the same time, so there is no heat and the efficiency is 100%. The average input current is $DI$, smaller than the load current.
}
{ Hambatan nyala sebuah MOSFET naik dengan suhu: $R_{on}=R_0(1+\alpha\Delta T)$, dengan $R_0=10$ mΩ, $\alpha=0.7\%$ per kelvin, dan $\Delta T$ kenaikan suhunya terhadap udara. Arusnya tetap 20 A, dan $\theta=20$ K/W ke udara. Berapa suhunya naik, dan pada arus berapa ia lepas kendali? ¦ The on-resistance of a MOSFET rises with temperature: $R_{on}=R_0(1+\alpha\Delta T)$, with $R_0=10$ mΩ, $\alpha=0.7\%$ per kelvin, and $\Delta T$ its temperature rise above the air. The current is a constant 20 A, and $\theta=20$ K/W to the air. How much does it warm up, and at which current does it run away?
. **Langkah 1: persamaannya.** $\Delta T=\theta I^2R_0(1+\alpha\Delta T)$. Tanpa $\alpha$ hasilnya $\theta I^2R_0=80$ K. ¦ **Step 1: the equation.** $\Delta T=\theta I^2R_0(1+\alpha\Delta T)$. Without $\alpha$ this would give $\theta I^2R_0=80$ K.
. **Langkah 2: selesaikan.** $\Delta T=\frac{80}{1-0.007\cdot80}=182$ K. Itu terlalu panas, padahal taksiran tanpa $\alpha$ tampak aman. ¦ **Step 2: solve.** $\Delta T=\frac{80}{1-0.007\cdot80}=182$ K. That is too hot, although the estimate without $\alpha$ looked safe.
. **Langkah 3: lepas kendali.** Penyebutnya nol saat $\alpha\theta I^2R_0=1$, yaitu $I=26.7$ A. ¦ **Step 3: runaway.** The denominator vanishes when $\alpha\theta I^2R_0=1$, at $I=26.7$ A.
}
{ Arus beban sebuah regulator tiba-tiba naik 1 A, dan loopnya memerlukan 5 µs untuk bereaksi. Berapa kapasitansi dan ESR kapasitor keluarannya supaya tegangannya turun paling banyak 50 mV? ¦ The load current of a regulator suddenly rises by 1 A, and its loop takes 5 µs to react. Which capacitance and ESR must its output capacitor have so that the voltage falls by at most 50 mV?
. **Langkah 1: penurunannya.** Selama loopnya belum bereaksi, kapasitornya memberi seluruh arus tambahan. Tegangannya turun karena ESR dan karena muatannya berkurang: $\Delta V=I\left(R_{ESR}+\frac tC\right)$. ¦ **Step 1: the dip.** Until the loop reacts, the capacitor supplies all of the extra current. The voltage falls because of the ESR and because the charge decreases: $\Delta V=I\left(R_{ESR}+\frac tC\right)$.
. **Langkah 2: bagi rata.** Beri masing-masing 25 mV: ESR paling banyak 25 mΩ, dan $C=\frac{1\ \text A\cdot5\ \mu\text s}{25\ \text{mV}}=200$ µF. ¦ **Step 2: split it evenly.** Give each 25 mV: an ESR of at most 25 mΩ, and $C=\frac{1\ \text A\cdot5\ \mu\text s}{25\ \text{mV}}=200$ µF.
. **Artinya.** Loop yang dua kali lebih cepat hanya memerlukan separuh kapasitansinya. ¦ **What it means.** A loop twice as fast needs only half the capacitance.
}
? Sebuah regulator linear mengubah 9 V menjadi 3.3 V. Berapa efisiensi terbaiknya? ¦ A linear regulator turns 9 V into 3.3 V. What is its best possible efficiency?
+ 37%
- 63%
- 90%
- 100%
^ Efisiensinya paling besar $\frac{V_o}{V_i}=\frac{3.3}9$. ¦ The efficiency is at most $\frac{V_o}{V_i}=\frac{3.3}9$.
? Dua tegangan apa yang dijumlahkan di dalam acuan celah pita? ¦ Which two voltages are added in a bandgap reference?
+ Tegangan yang turun dan tegangan yang naik dengan suhu ¦ A voltage that falls and one that rises with temperature
- Tegangan dua dioda zener ¦ The voltages of two zener diodes
- Dua $V_{BE}$ yang sama besar ¦ Two equal values of $V_{BE}$
- Tegangan catu dan tegangan ground ¦ The supply voltage and the ground voltage
^ $V_{BE}$ turun dan $K\Delta V_{BE}$ naik, sehingga jumlahnya hampir tetap. ¦ $V_{BE}$ falls and $K\Delta V_{BE}$ rises, so their sum is nearly constant.
? Sebuah transistor membuang 3 W lewat $\theta=20$ K/W ke udara 40 °C. Berapa suhu sambungannya? ¦ A transistor sheds 3 W through $\theta=20$ K/W into air at 40 °C. What is its junction temperature?
+ 100 °C
- 60 °C
- 43 °C
- 180 °C
^ $T_a+P\theta=40+3\cdot20$. ¦ $T_a+P\theta=40+3\cdot20$.
? Mengapa kapasitor keramik ber-ESR rendah bisa membuat regulator lama berosilasi? ¦ Why can a ceramic capacitor with a low ESR make an old regulator oscillate?
+ Karena nol dari ESR-nya pindah ke frekuensi yang terlalu tinggi ¦ Because the zero from its ESR moves to too high a frequency
- Karena kapasitansinya menjadi nol ¦ Because its capacitance becomes zero
- Karena arus bebannya menjadi terlalu kecil ¦ Because the load current becomes too small
- Karena tegangan acuannya rusak ¦ Because the reference voltage breaks down
^ Nol itu seharusnya mengembalikan fase yang hilang akibat kedua kutubnya. ¦ That zero was supposed to restore the phase lost to the two poles.
? Sebuah konverter buck ideal mengubah 12 V menjadi 3 V untuk beban 4 A. Berapa arus masukan rata-ratanya? ¦ An ideal buck converter turns 12 V into 3 V for a 4 A load. What is its average input current?
+ 1 A
- 4 A
- 16 A
- 3 A
^ Daya masuk sama dengan daya keluar: $12\cdot1=3\cdot4$ W. ¦ Power in equals power out: $12\cdot1=3\cdot4$ W.
? Pada suatu titik kerja, $\theta\frac{dP}{dT}=1.2$. Apa yang terjadi? ¦ At some operating point, $\theta\frac{dP}{dT}=1.2$. What happens?
+ Suhunya naik terus dan lepas kendali ¦ The temperature keeps rising and runs away
- Suhunya stabil ¦ The temperature is stable
- Suhunya berosilasi ¦ The temperature oscillates
- Dayanya tidak bergantung pada suhu ¦ The power does not depend on temperature
^ Syarat stabilnya $\theta\frac{dP}{dT}<1$. Di sini panas yang dihasilkan naik lebih cepat daripada yang dibuang. ¦ The condition for stability is $\theta\frac{dP}{dT}<1$. Here the heat produced rises faster than the heat removed.
`),
lesson('an-papan', 'an-sistem', 'Tata letak, ground, dan sensor ¦ Layout, ground and sensors', 'Bab ini membahas gangguan yang tidak terlihat di skema, yaitu kopling antar jalur dan ground bersama, lalu cara membaca sinyal sensor yang kecil dengan penguat instrumentasi. ¦ This chapter covers disturbances that a schematic does not show, coupling between traces and shared grounds, and then how to read small sensor signals with an instrumentation amplifier.', String.raw`
. Sebuah skema menganggap kabelnya sempurna. Semua titik di satu garis dianggap bertegangan sama, dan dua garis yang tidak bersentuhan dianggap tidak saling memengaruhi. Pada papan rangkaian sungguhan, keduanya tidak benar. ¦ A schematic treats its wires as perfect. All points on one line are taken to have the same voltage, and two lines that do not touch are taken not to affect each other. On a real circuit board, neither is true.
. Dua jalur tembaga yang berdampingan membentuk kapasitor kecil. Setiap arus yang mengalir berkeliling membentuk loop yang menghasilkan medan magnet. Dan setiap jalur, termasuk jalur ground, punya hambatan dan induktansi. Untuk sinyal beberapa volt, semua ini jarang terasa. Untuk sinyal sensor beberapa milivolt, inilah yang menentukan apakah pengukurannya berhasil. ¦ Two copper traces side by side form a small capacitor. Every current that flows around forms a loop that creates a magnetic field. And every trace, the ground trace included, has resistance and inductance. For signals of a few volts this is rarely noticeable. For sensor signals of a few millivolts it decides whether the measurement succeeds.
# Kopling kapasitif dan induktif ¦ Capacitive and inductive coupling
: Kopling ¦ Coupling :: masuknya sinyal dari satu rangkaian (**sumber**) ke rangkaian lain (**korban**) tanpa sambungan yang disengaja. ¦ the transfer of a signal from one circuit (the **source**) to another (the **victim**) without an intended connection.
: Kapasitansi bersama $C_m$ ¦ Mutual capacitance $C_m$ :: kapasitansi di antara jalur sumber dan jalur korban. ¦ the capacitance between the source trace and the victim trace.
: Induktansi bersama $M$ ¦ Mutual inductance $M$ :: tegangan yang ditimbulkan di loop korban per laju perubahan arus di loop sumber. ¦ the voltage created in the victim loop per rate of change of the current in the source loop.
{! Kopling kapasitif ke jalur korban berhambatan $R$ memberi gangguan $v=RC_m\frac{dV}{dt}$. Kopling induktif memberi $v=M\frac{dI}{dt}$, yang tidak bergantung pada $R$. ¦ Capacitive coupling into a victim trace of resistance $R$ gives a disturbance $v=RC_m\frac{dV}{dt}$. Inductive coupling gives $v=M\frac{dI}{dt}$, which does not depend on $R$.
. **Asumsi:** koplingnya lemah, artinya $\omega RC_m\ll1$, sehingga korban tidak memengaruhi sumbernya. Jalurnya juga pendek dibandingkan panjang gelombang sinyalnya. ¦ **Assumption:** the coupling is weak, meaning $\omega RC_m\ll1$, so the victim does not affect the source. The traces are also short compared with the wavelength of the signal.
. **Langkah 1: kapasitif.** Arus lewat $C_m$ adalah $C_m\frac{d(V-v)}{dt}$. Karena $v$ jauh lebih kecil daripada $V$, arusnya hampir $C_m\frac{dV}{dt}$. Arus ini mengalir lewat $R$ ke ground dan menimbulkan $v=RC_m\frac{dV}{dt}$. ¦ **Step 1: capacitive.** The current through $C_m$ is $C_m\frac{d(V-v)}{dt}$. Since $v$ is much smaller than $V$, it is nearly $C_m\frac{dV}{dt}$. This current flows through $R$ to ground and creates $v=RC_m\frac{dV}{dt}$.
. **Langkah 2: induktif.** Menurut hukum Faraday, medan magnet yang berubah menimbulkan tegangan di dalam loop korban, terpasang **seri** dengannya. Besarnya $M\frac{dI}{dt}$, dan hambatan korban tidak muncul. $\blacksquare$ ¦ **Step 2: inductive.** By Faraday's law, a changing magnetic field creates a voltage inside the victim loop, in **series** with it. Its size is $M\frac{dI}{dt}$, and the victim's resistance does not appear. $\blacksquare$
. **Artinya.** Ini juga cara membedakan keduanya. Kecilkan hambatan korban. Kalau gangguannya ikut mengecil, koplingnya kapasitif. Kalau tetap, koplingnya induktif. ¦ **What it means.** This is also how to tell the two apart. Lower the resistance of the victim. If the disturbance shrinks as well, the coupling is capacitive. If it stays, the coupling is inductive.
. **Batas berlakunya:** kalau $\omega RC_m$ mendekati 1, $C_m$ dan kapasitansi korban membentuk pembagi tegangan. Gangguannya lalu tidak lagi sebanding dengan $R$. ¦ **Where it stops:** when $\omega RC_m$ approaches 1, $C_m$ and the capacitance of the victim form a voltage divider. The disturbance is then no longer proportional to $R$.
}
| Sifat ¦ Property | Kapasitif ¦ Capacitive | Induktif ¦ Inductive |
| Penyebabnya ¦ Cause | tegangan yang berubah cepat ¦ a fast-changing voltage | arus yang berubah cepat ¦ a fast-changing current |
| Cara menguranginya ¦ How to reduce it | jarak, pelindung yang disambung ke ground, hambatan korban yang kecil ¦ distance, a shield connected to ground, a small victim resistance | loop yang kecil, kabel yang dipilin ¦ small loops, twisted wires |
{= Sebuah jalur clock dengan laju 1 V/ns punya $C_m=1$ pF ke jalur korban berhambatan 50 Ω. Arus yang berubah 20 mA/ns punya $M=5$ nH ke loop korban yang sama. Mana gangguan yang lebih besar? ¦ A clock trace changing at 1 V/ns has $C_m=1$ pF to a victim trace of 50 Ω. A current changing at 20 mA/ns has $M=5$ nH to the same victim loop. Which disturbance is larger?
. **Kapasitif.** $50\cdot10^{-12}\cdot10^9=0.05$ V, yaitu 50 mV. ¦ **Capacitive.** $50\cdot10^{-12}\cdot10^9=0.05$ V, which is 50 mV.
. **Induktif.** $5\cdot10^{-9}\cdot2\cdot10^7=0.1$ V, yaitu 100 mV. ¦ **Inductive.** $5\cdot10^{-9}\cdot2\cdot10^7=0.1$ V, which is 100 mV.
. **Artinya.** Pada rangkaian berhambatan kecil biasanya kopling induktif yang lebih besar. Pada masukan berhambatan 1 MΩ, kopling kapasitif jauh lebih parah. ¦ **What it means.** In low-resistance circuits inductive coupling usually dominates. At an input with a resistance of 1 MΩ, capacitive coupling is far worse.
}
# Ground yang dipakai bersama ¦ Shared ground
. Simbol ground di skema menyatakan satu titik bertegangan nol. Di papan, ground adalah tembaga yang punya hambatan dan induktansi. Kalau dua rangkaian memakai jalur ground yang sama, arus rangkaian yang satu menggeser tegangan ground rangkaian yang lain. ¦ The ground symbol in a schematic stands for one point at zero volts. On a board, ground is copper with resistance and inductance. If two circuits share a ground trace, the current of one shifts the ground voltage of the other.
. Dua contoh menunjukkan besarnya. Jalur dengan induktansi 10 nH yang arusnya berubah 50 mA dalam 2 ns bergeser $L\frac{dI}{dt}=0.25$ V. Jalur berhambatan 20 mΩ yang dilewati arus motor 2 A bergeser 40 mV. Kalau sebuah sensor memakai jalur itu juga, pergeserannya masuk ke hasil ukurnya. Karena itu arus besar dan sinyal kecil diberi jalur balik yang terpisah. ¦ Two examples show the size. A trace with 10 nH of inductance whose current changes by 50 mA in 2 ns shifts by $L\frac{dI}{dt}=0.25$ V. A 20 mΩ trace that carries 2 A of motor current shifts by 40 mV. If a sensor uses that trace too, the shift enters its reading. Large currents and small signals are therefore given separate return paths.
: Arus balik ¦ Return current :: arus yang mengalir kembali ke sumbernya lewat ground. Setiap arus sinyal punya arus balik yang sama besar. ¦ the current that flows back to its source through ground. Every signal current has an equal return current.
. Arus balik memilih jalan dengan impedansi yang terkecil. Untuk arus tetap itu jalan dengan hambatan terkecil. Di atas sekitar 100 kHz itu jalan dengan induktansi terkecil, yaitu loop yang terkecil, tepat di bawah jalur sinyalnya. Jadi lembaran ground jangan dipotong di bawah jalur yang cepat, karena arus baliknya lalu harus memutar dan loopnya membesar. ¦ Return current takes the path of least impedance. For constant current that is the path of least resistance. Above about 100 kHz it is the path of least inductance, which is the smallest loop, right under the signal trace. So a ground plane must not be cut underneath a fast trace, because the return current then has to go around and the loop grows.
# Penguat instrumentasi ¦ The instrumentation amplifier
. Banyak sensor memberi **selisih** tegangan beberapa milivolt di antara dua kabel yang keduanya berada pada tegangan beberapa volt. Penguatnya harus menguatkan selisih itu dan mengabaikan tegangan bersamanya. Bab [pasangan diferensial](#/electronics/lessons/dv-diferensial) menamai kedua bagian ini diferensial dan common-mode, dan ukuran mutunya CMRR. ¦ Many sensors give a **difference** of a few millivolts between two wires that are both at several volts. The amplifier must amplify that difference and ignore the common voltage. The chapter on [differential pairs](#/electronics/lessons/dv-diferensial) named these two parts differential and common-mode, and the measure of quality CMRR.
: Penguat beda ¦ Difference amplifier :: satu op-amp dengan empat resistor yang keluarannya $K(v_1-v_2)$, asalkan perbandingan kedua pasang resistornya tepat sama. ¦ one op-amp with four resistors whose output is $K(v_1-v_2)$, provided the ratios of the two resistor pairs are exactly equal.
: Penguat instrumentasi ¦ Instrumentation amplifier :: penguat beda yang didahului dua op-amp, sehingga hambatan masukannya sangat besar dan penguatannya diatur oleh satu resistor $R_G$. ¦ a difference amplifier preceded by two op-amps, which gives it a very high input resistance and a gain set by a single resistor $R_G$.
@ skema/anInstrumen Penguat instrumentasi dengan tiga op-amp. Satu resistor $R_G$ mengatur penguatannya. ¦ An instrumentation amplifier with three op-amps. One resistor $R_G$ sets the gain.
{! Tahap pertama punya penguatan diferensial $1+\frac{2R}{R_G}$ dan penguatan common-mode tepat 1, berapa pun toleransi resistornya. Penguat beda berpenguatan $K$ dengan resistor bertoleransi $\delta$ punya CMRR terburuk sekitar $\frac{1+K}{4\delta}$. ¦ The first stage has a differential gain of $1+\frac{2R}{R_G}$ and a common-mode gain of exactly 1, whatever the tolerance of its resistors. A difference amplifier of gain $K$ with resistors of tolerance $\delta$ has a worst-case CMRR of about $\frac{1+K}{4\delta}$.
. **Asumsi:** op-ampnya ideal, dan $\delta\ll1$. ¦ **Assumption:** the op-amps are ideal, and $\delta\ll1$.
. **Langkah 1: selisih di tahap pertama.** Umpan balik membuat kedua ujung $R_G$ berada di $v_1$ dan $v_2$. Arus $\frac{v_1-v_2}{R_G}$ mengalir lewat $R_G$ dan kedua resistor $R$, sehingga selisih kedua keluarannya $(v_1-v_2)\frac{R_G+2R}{R_G}$. ¦ **Step 1: the difference in the first stage.** Feedback puts the two ends of $R_G$ at $v_1$ and $v_2$. A current $\frac{v_1-v_2}{R_G}$ flows through $R_G$ and both resistors $R$, so the two outputs differ by $(v_1-v_2)\frac{R_G+2R}{R_G}$.
. **Langkah 2: tegangan bersama di tahap pertama.** Kalau $v_1=v_2$, tidak ada arus di resistor mana pun, dan kedua keluarannya sama dengan masukannya. Penguatannya 1, dan nilai resistornya tidak berpengaruh. ¦ **Step 2: the common voltage in the first stage.** If $v_1=v_2$, no current flows in any resistor, and both outputs equal the input. The gain is 1, and the resistor values do not matter.
. **Langkah 3: penguat bedanya.** Dengan $R_1,R_2$ di sisi masukan $-$ dan $R_3,R_4$ di sisi masukan $+$, penguatan common-mode-nya $A_c=\frac{R_4}{R_3+R_4}\left(1+\frac{R_2}{R_1}\right)-\frac{R_2}{R_1}$. Nilainya nol kalau kedua perbandingannya sama. Kalau keempatnya menyimpang ke arah terburuk, $A_c\approx\frac{4\delta K}{1+K}$. ¦ **Step 3: the difference amplifier.** With $R_1,R_2$ on the side of the $-$ input and $R_3,R_4$ on that of the $+$ input, its common-mode gain is $A_c=\frac{R_4}{R_3+R_4}\left(1+\frac{R_2}{R_1}\right)-\frac{R_2}{R_1}$. This is zero if the two ratios are equal. If all four deviate in the worst direction, $A_c\approx\frac{4\delta K}{1+K}$.
. **Langkah 4: CMRR-nya.** Bagi penguatan diferensial $K$ dengan $A_c$. $\blacksquare$ ¦ **Step 4: its CMRR.** Divide the differential gain $K$ by $A_c$. $\blacksquare$
. **Artinya.** Tahap pertama menguatkan selisihnya tetapi tidak tegangan bersamanya. Jadi seluruh penguatan tahap pertama ikut mengalikan CMRR-nya. ¦ **What it means.** The first stage amplifies the difference but not the common voltage. So the whole gain of the first stage multiplies the CMRR.
. **Batas berlakunya:** kalau hambatan kedua kabel sumbernya berbeda, sebagian tegangan bersama sudah berubah menjadi selisih **sebelum** penguatnya. Tidak ada penguat yang bisa memperbaiki hal itu. ¦ **Where it stops:** if the resistances of the two source wires differ, part of the common voltage has already become a difference **before** the amplifier. No amplifier can repair that.
}
{= Sebuah penguat instrumentasi punya $R=25$ kΩ dan $R_G=500$ Ω. Penguat bedanya punya $K=1$ dari resistor 0.1%. Berapa penguatan dan CMRR-nya? ¦ An instrumentation amplifier has $R=25$ kΩ and $R_G=500$ Ω. Its difference amplifier has $K=1$ from 0.1% resistors. What are its gain and CMRR?
. **Penguatannya.** $1+\frac{2\cdot25000}{500}=101$. ¦ **The gain.** $1+\frac{2\cdot25000}{500}=101$.
. **CMRR penguat bedanya.** $\frac2{4\cdot0.001}=500$, atau 54 dB. ¦ **The CMRR of the difference amplifier.** $\frac2{4\cdot0.001}=500$, or 54 dB.
. **CMRR totalnya.** $500\cdot101=50\,500$, atau 94 dB. ¦ **The total CMRR.** $500\cdot101=50\,500$, or 94 dB.
}
# Jembatan sensor ¦ Sensor bridges
: Strain gauge ¦ Strain gauge :: sensor regangan berupa kawat tipis yang hambatannya naik kalau ditarik. Regangan adalah perubahan panjang relatif, dan 1 µε berarti sepersejuta. ¦ a strain sensor in the form of a thin wire whose resistance rises when it is stretched. Strain is the relative change in length, and 1 µε means one millionth.
. Regangan sebesar 1000 µε hanya mengubah hambatan strain gauge 350 Ω sekitar 0.2%. Mengukur 350.7 Ω di samping 350 Ω secara langsung sulit. Jembatan Wheatstone mengurangkan bagian yang tetap, sehingga yang tersisa hanya perubahannya. ¦ A strain of 1000 µε changes the resistance of a 350 Ω strain gauge by only about 0.2%. Measuring 350.7 Ω against 350 Ω directly is hard. A Wheatstone bridge subtracts the constant part, so that only the change remains.
: Jembatan Wheatstone ¦ Wheatstone bridge :: dua pembagi tegangan yang dicatu bersama. Keluarannya selisih tegangan kedua titik tengahnya, dan nol kalau semua hambatannya sama. ¦ two voltage dividers fed from one supply. The output is the difference between their two midpoints, and is zero if all resistances are equal.
. Untuk tegangan catu $V$ dan perubahan hambatan relatif $x$, satu sensor memberi $v_1$. Kalau keempat lengannya sensor, dua bertambah dan dua berkurang, hasilnya $v_4$: ¦ For a supply voltage $V$ and a relative change in resistance $x$, one sensor gives $v_1$. If all four arms are sensors, two increasing and two decreasing, the result is $v_4$:
= v_1=V\frac{x}{4+2x},\qquad v_4=Vx
. Dengan catu 5 V dan $x=0.2\%$, satu sensor memberi 2.498 mV, sedikit tidak linear. Empat sensor memberi 10 mV dan tepat linear. Perubahan karena suhu juga saling meniadakan, karena mengenai keempat lengannya sama besar. ¦ With a 5 V supply and $x=0.2\%$, one sensor gives 2.498 mV, slightly nonlinear. Four sensors give 10 mV and are exactly linear. Changes due to temperature also cancel, because they affect all four arms equally.
& an-jembatan Keluaran jembatan dengan satu dan dengan empat sensor aktif, sampai perubahan yang besar. Geser tegangan catunya. ¦ Bridge output with one and with four active sensors, up to large changes. Slide the supply voltage.
# Ringkasan ¦ Summary
| Konsep ¦ Concept | Rumus ¦ Formula |
| Kopling kapasitif ¦ Capacitive coupling | $RC_m\frac{dV}{dt}$ |
| Kopling induktif ¦ Inductive coupling | $M\frac{dI}{dt}$ |
| Penguatan instrumentasi ¦ Instrumentation gain | $1+\frac{2R}{R_G}$ |
| CMRR penguat beda terburuk ¦ Worst CMRR of a difference amplifier | $\frac{1+K}{4\delta}$ |
| Jembatan dengan empat sensor ¦ Bridge with four sensors | $Vx$ |
# Tantangan ¦ Challenges
{ Dua elektrode EKG punya hambatan 10 kΩ dan 15 kΩ. Tubuh pasiennya membawa tegangan bersama 1 V dari jaringan listrik 50 Hz. Setiap masukan penguatnya punya kapasitansi 20 pF ke ground. Berapa bagian gangguan itu yang muncul sebagai selisih? ¦ Two ECG electrodes have resistances of 10 kΩ and 15 kΩ. The patient's body carries a common voltage of 1 V from the 50 Hz mains. Each amplifier input has a capacitance of 20 pF to ground. How much of that disturbance appears as a difference?
. **Langkah 1: impedansinya.** 20 pF pada 50 Hz punya impedansi $\frac1{2\pi\cdot50\cdot20\ \text p}=159$ MΩ. ¦ **Step 1: the impedance.** 20 pF at 50 Hz has an impedance of $\frac1{2\pi\cdot50\cdot20\ \text p}=159$ MΩ.
. **Langkah 2: kedua pembaginya.** Setiap elektrode dan kapasitansi masukannya membentuk pembagi tegangan. Keduanya berbeda karena hambatan elektrodenya berbeda 5 kΩ: $\frac{5\ \text k\Omega}{159\ \text M\Omega}\cdot1\ \text V=31$ µV. ¦ **Step 2: the two dividers.** Each electrode and its input capacitance form a voltage divider. The two differ because the electrode resistances differ by 5 kΩ: $\frac{5\ \text k\Omega}{159\ \text M\Omega}\cdot1\ \text V=31$ µV.
. **Artinya.** Sinyal EKG sekitar 1 mV, jadi gangguannya 3% sebelum penguatnya bekerja. Kabel berpelindung menambah kapasitansinya menjadi sekitar 200 pF, dan gangguannya menjadi 0.3 mV. ¦ **What it means.** An ECG signal is about 1 mV, so the disturbance is 3% before the amplifier has done anything. A shielded cable raises the capacitance to about 200 pF, and the disturbance to 0.3 mV.
. **Penyelesaiannya.** Pelindung kabelnya digerakkan dengan tegangan bersama itu sendiri. Kapasitansinya lalu tidak punya beda tegangan, sehingga tidak ada arus yang lewat. ¦ **The solution.** The shield of the cable is driven at the common voltage itself. Its capacitance then has no voltage across it, so no current flows.
}
{ Buktikan bahwa jembatan dengan satu sensor paling peka kalau kedua hambatan di cabang sensornya sama, untuk tegangan catu yang tetap. ¦ Prove that a bridge with one sensor is most sensitive when the two resistances in the sensor's branch are equal, for a fixed supply voltage.
. **Langkah 1.** Hanya satu cabang yang memuat sensornya. Titik tengahnya $v=V\frac{R}{R+R_1}$, dengan $R$ sensornya dan $R_1$ pasangannya. ¦ **Step 1.** Only one branch contains the sensor. Its midpoint is $v=V\frac{R}{R+R_1}$, with $R$ the sensor and $R_1$ its partner.
. **Langkah 2.** Perubahan $v$ per perubahan relatif $R$ adalah $R\frac{dv}{dR}=V\frac{RR_1}{(R+R_1)^2}=V\,k(1-k)$, dengan $k=\frac R{R+R_1}$. ¦ **Step 2.** The change of $v$ per relative change of $R$ is $R\frac{dv}{dR}=V\frac{RR_1}{(R+R_1)^2}=V\,k(1-k)$, with $k=\frac R{R+R_1}$.
. **Langkah 3.** Hasil kali $k(1-k)$ paling besar pada $k=\frac12$, yaitu $R=R_1$. Nilainya $\frac V4$. $\blacksquare$ ¦ **Step 3.** The product $k(1-k)$ is largest at $k=\frac12$, where $R=R_1$. Its value is $\frac V4$. $\blacksquare$
. **Cabang yang lain** hanya memberi tegangan pembanding. Ia dibuat sama supaya keluaran jembatannya nol saat tidak ada regangan. ¦ **The other branch** only supplies a comparison voltage. It is made equal so that the bridge output is zero without strain.
}
{ Kabel sebuah sensor panjangnya 1 m, dan kedua kawatnya berjarak 1 cm. Kabel itu berada di medan magnet jaringan listrik sebesar 10 µT pada 50 Hz. Berapa tegangan yang ditimbulkan, dan apa akibatnya kalau kedua kawat itu dipilin? ¦ The cable of a sensor is 1 m long, with its two wires 1 cm apart. It lies in a mains magnetic field of 10 µT at 50 Hz. What voltage is created, and what changes if the two wires are twisted?
. **Langkah 1: tegangannya.** Luas loopnya $A=1\cdot0.01=0.01$ m². Hukum Faraday memberi puncak $\omega BA=314\cdot10^{-5}\cdot0.01=31$ µV. ¦ **Step 1: the voltage.** The loop area is $A=1\cdot0.01=0.01$ m². Faraday's law gives a peak of $\omega BA=314\cdot10^{-5}\cdot0.01=31$ µV.
. **Langkah 2: bandingkan.** Sebuah termokopel memberi sekitar 41 µV per kelvin, sehingga gangguannya setara dengan hampir 1 K. ¦ **Step 2: compare.** A thermocouple gives about 41 µV per kelvin, so the disturbance is equivalent to almost 1 K.
. **Langkah 3: kabel yang dipilin.** Setiap pilinan membalik arah luasnya, sehingga tegangan di loop yang bersebelahan berlawanan tanda dan saling meniadakan. Yang tersisa paling banyak satu loop kecil. ¦ **Step 3: twisted wires.** Each twist reverses the direction of the area, so the voltages of neighbouring loops have opposite signs and cancel. At most one small loop remains.
}
? Hambatan sebuah jalur korban diturunkan sepuluh kali, tetapi gangguannya **tidak berubah**. Jenis kopling apa ini? ¦ The resistance of a victim trace is lowered tenfold, but the disturbance does **not change**. What kind of coupling is this?
+ Kopling induktif ¦ Inductive coupling
- Kopling kapasitif ¦ Capacitive coupling
- Kopling lewat cahaya ¦ Optical coupling
- Tidak ada kopling sama sekali ¦ No coupling at all
^ Gangguan induktif $M\frac{dI}{dt}$ tidak memuat $R$, sedangkan yang kapasitif sebanding dengan $R$. ¦ The inductive disturbance $M\frac{dI}{dt}$ does not contain $R$, while the capacitive one is proportional to $R$.
? Sebuah penguat instrumentasi punya $R=10$ kΩ dan $R_G=1$ kΩ. Berapa penguatan tahap pertamanya? ¦ An instrumentation amplifier has $R=10$ kΩ and $R_G=1$ kΩ. What is the gain of its first stage?
+ 21
- 11
- 20
- 10
^ $1+\frac{2R}{R_G}=1+20$. ¦ $1+\frac{2R}{R_G}=1+20$.
? Sebuah penguat beda dengan $K=1$ dibuat dari resistor 1%. Berapa CMRR terburuknya? ¦ A difference amplifier with $K=1$ is built from 1% resistors. What is its worst-case CMRR?
+ 34 dB
- 100 dB
- 80 dB
- 0 dB
^ $\frac{1+K}{4\delta}=\frac{2}{0.04}=50$, yaitu 34 dB. ¦ $\frac{1+K}{4\delta}=\frac{2}{0.04}=50$, which is 34 dB.
? Lewat mana arus balik berfrekuensi tinggi mengalir di sebuah lembaran ground? ¦ Where does high-frequency return current flow in a ground plane?
+ Tepat di bawah jalur sinyalnya ¦ Right under its signal trace
- Lewat garis lurus yang terpendek ¦ Along the shortest straight line
- Merata di seluruh papan ¦ Evenly over the whole board
- Lewat tepi papan ¦ Along the edge of the board
^ Di sana loopnya paling kecil, sehingga induktansinya juga paling kecil. ¦ The loop is smallest there, so its inductance is smallest too.
? Bagaimana kepekaan jembatan dengan empat strain gauge aktif dibandingkan dengan satu? ¦ How does the sensitivity of a bridge with four active strain gauges compare with one?
+ Empat kali lebih peka, dan linear ¦ Four times as sensitive, and linear
- Dua kali lebih peka ¦ Twice as sensitive
- Sama peka ¦ Equally sensitive
- Seperempat kali lebih peka ¦ A quarter as sensitive
^ Empat sensor memberi $Vx$, sedangkan satu sensor sekitar $\frac{Vx}4$. ¦ Four sensors give $Vx$, while one gives about $\frac{Vx}4$.
? Gangguan apa yang terutama dikurangi dengan memilin sepasang kabel? ¦ Which disturbance is mainly reduced by twisting a pair of wires?
+ Kopling magnetik ¦ Magnetic coupling
- Hambatan kabelnya ¦ The resistance of the wires
- Derau termal ¦ Thermal noise
- Tegangan offset penguatnya ¦ The offset voltage of the amplifier
^ Tegangan di loop-loop yang bersebelahan berlawanan tanda, sehingga saling meniadakan. ¦ The voltages of neighbouring loops have opposite signs, so they cancel.
`),
];
