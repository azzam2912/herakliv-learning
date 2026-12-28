// Analogue electronics, part two: output stages, current mirrors, FET switches, real op-amps. Line notation of ../notation.js.
import { lesson } from '../notation.js';

export const ANALOG_STAGES = [
lesson('an-keluaran', 'an-tahap', 'Pengikut dan tahap keluaran ¦ Followers and output stages', 'Bab ini membahas tahap terakhir sebuah penguat, menghitung efisiensi dan panas kelas A, B, dan AB, lalu menjelaskan asal distorsi silang. ¦ This chapter covers the last stage of an amplifier, computes the efficiency and heat of classes A, B and AB, then explains where crossover distortion comes from.', String.raw`
. Bab [emitor bersama](#/electronics/lessons/an-emitor) menghasilkan penguatan tegangan yang besar. Akan tetapi hambatan keluarannya beberapa kΩ, sehingga tegangannya hilang begitu disambungkan ke speaker yang hanya 8 Ω. ¦ The chapter on the [common-emitter stage](#/electronics/lessons/an-emitor) produced a large voltage gain. Its output resistance, however, is several kΩ, so the voltage collapses as soon as it is connected to a speaker of only 8 Ω.
. Tahap terakhir sebuah penguat karena itu punya tugas yang berbeda. Ia tidak perlu menguatkan tegangan. Ia harus memberi arus yang besar tanpa mengubah bentuk sinyalnya, dan tanpa menjadi terlalu panas. ¦ The last stage of an amplifier therefore has a different job. It need not amplify voltage. It must supply a large current without changing the shape of the signal, and without getting too hot.
: Pengikut emitor ¦ Emitter follower :: penguat dengan masukan di basis dan keluaran di emitor. Tegangan emitor mengikuti tegangan basis, hanya sekitar 0.7 V lebih rendah. Penguatan tegangannya hampir 1, dan arusnya dikuatkan $\beta+1$ kali. ¦ an amplifier with its input at the base and its output at the emitter. The emitter voltage follows the base voltage, only about 0.7 V lower. Its voltage gain is almost 1, and it amplifies the current $\beta+1$ times.
: Efisiensi $\eta$ ¦ Efficiency $\eta$ :: daya yang sampai ke beban dibagi daya yang diambil dari catu, $\eta=\frac{P_o}{P_s}$. Sisanya menjadi panas di transistor. ¦ the power that reaches the load divided by the power taken from the supply, $\eta=\frac{P_o}{P_s}$. The rest becomes heat in the transistors.
. Tahap keluaran dibagi ke dalam **kelas** menurut berapa lama setiap transistornya menghantar selama satu periode sinyal. ¦ Output stages are divided into **classes** by how long each transistor conducts during one period of the signal.
: Kelas A ¦ Class A :: transistornya menghantar sepanjang periode. ¦ the transistor conducts during the whole period.
: Kelas B ¦ Class B :: dua transistor bergantian, masing-masing menghantar tepat setengah periode. ¦ two transistors take turns, each conducting for exactly half the period.
: Kelas AB ¦ Class AB :: seperti kelas B, tetapi keduanya sedikit menghantar di sekitar nol. ¦ like class B, but both conduct slightly around zero.
. Di seluruh bab ini catunya $+V$ dan $-V$, bebannya resistor $R_L$, dan $A$ adalah amplitudo tegangan keluarannya. ¦ Throughout this chapter the supplies are $+V$ and $-V$, the load is a resistor $R_L$, and $A$ is the amplitude of the output voltage.
# Kelas A ¦ Class A
. Rangkaiannya sebuah pengikut emitor dengan sumber arus $I$ dari emitor ke $-V$. Saat keluarannya naik, transistor memberi arus ke beban. Saat keluarannya turun, sumber aruslah yang menarik arus dari beban, dan ia tidak bisa menarik lebih dari $I$. Jadi keluarannya tidak bisa lebih rendah daripada $-IR_L$. ¦ The circuit is an emitter follower with a current source $I$ from the emitter to $-V$. When the output rises, the transistor supplies current to the load. When the output falls, it is the current source that draws current from the load, and it cannot draw more than $I$. So the output cannot go below $-IR_L$.
{! Efisiensi pengikut kelas A dengan sumber arus paling besar 25% untuk keluaran berbentuk sinus. ¦ The efficiency of a class A follower with a current source is at most 25% for a sine output.
. **Asumsi:** catunya $\pm V$, tegangan jenuh transistor diabaikan, dan amplitudonya memenuhi $A\le V$ dan $A\le IR_L$. ¦ **Assumption:** the supplies are $\pm V$, saturation voltages are neglected, and the amplitude satisfies $A\le V$ and $A\le IR_L$.
. **Langkah 1: daya dari catu.** Sumber arusnya selalu menarik $I$ dari catu negatif. Arus rata-rata dari catu positif juga $I$, karena rata-rata arus beban sebuah sinus nol. Jadi $P_s=2VI$, berapa pun sinyalnya. ¦ **Step 1: the supply power.** The current source always draws $I$ from the negative supply. The average current from the positive supply is $I$ too, because the average load current of a sine is zero. So $P_s=2VI$, whatever the signal.
. **Langkah 2: daya di beban.** Untuk sinus beramplitudo $A$, $P_o=\frac{A^2}{2R_L}$. ¦ **Step 2: the load power.** For a sine of amplitude $A$, $P_o=\frac{A^2}{2R_L}$.
. **Langkah 3: bagi keduanya.** ¦ **Step 3: divide the two.**
= \eta=\frac{A^2}{4VIR_L}=\frac14\cdot\frac A{IR_L}\cdot\frac AV\le\frac14\qquad\blacksquare
. **Artinya.** Paling sedikit tiga perempat dayanya menjadi panas. Panas terbesarnya terjadi justru saat **tidak ada sinyal**, karena seluruh $2VI$ tinggal di transistor dan sumber arusnya. ¦ **What it means.** At least three quarters of the power turns to heat. The greatest heat occurs when there is **no signal**, because then all of $2VI$ stays in the transistor and the current source.
. **Batas berlakunya:** kalau arus tetapnya dialirkan lewat trafo atau induktor, batasnya naik menjadi 50%, karena ayunan keluarannya bisa melewati tegangan catu. ¦ **Where it stops:** if the constant current flows through a transformer or inductor, the limit rises to 50%, because the output swing can then exceed the supply voltage.
}
# Kelas B ¦ Class B
. Boros sekali kalau transistornya harus menghantar juga saat tidak ada sinyal. Kelas B memakai dua transistor. NPN memberi arus ke beban saat keluarannya positif, dan PNP menarik arus dari beban saat keluarannya negatif. Tanpa sinyal, keduanya mati. ¦ It is very wasteful to have a transistor conduct even when there is no signal. Class B uses two transistors. An NPN supplies current to the load while the output is positive, and a PNP draws current from the load while it is negative. Without a signal, both are off.
@ skema/anDorongTarik Pengikut dorong-tarik (push-pull). Q1 memberi arus selama setengah gelombang positif, dan Q2 menariknya selama setengah gelombang negatif. ¦ A push-pull follower. Q1 supplies current during the positive half wave, and Q2 draws it during the negative half wave.
{! Efisiensi kelas B adalah $\eta=\frac\pi4\frac AV$, paling besar 78.5%. Panas total terbesarnya $\frac{2V^2}{\pi^2R_L}$, yang terjadi pada amplitudo $A=\frac{2V}\pi$. ¦ The efficiency of class B is $\eta=\frac\pi4\frac AV$, at most 78.5%. Its largest total heat is $\frac{2V^2}{\pi^2R_L}$, which occurs at an amplitude $A=\frac{2V}\pi$.
. **Asumsi:** setiap transistor menghantar tepat setengah periode, tidak ada arus diam, bebannya resistor, dan sinyalnya sinus. ¦ **Assumption:** each transistor conducts for exactly half a period, there is no idle current, the load is a resistor, and the signal is a sine.
. **Langkah 1: daya dari catu.** Setiap catu memberi arus berbentuk setengah sinus dengan puncak $\frac A{R_L}$. Rata-rata bentuk itu selama satu periode adalah $\frac1\pi$ dari puncaknya. Untuk dua catu, $P_s=\frac{2VA}{\pi R_L}$. ¦ **Step 1: the supply power.** Each supply delivers a half-sine current with peak $\frac A{R_L}$. The average of that shape over one period is $\frac1\pi$ of its peak. For two supplies, $P_s=\frac{2VA}{\pi R_L}$.
. **Langkah 2: efisiensinya.** Bagi $P_o=\frac{A^2}{2R_L}$ dengan $P_s$. Hasilnya $\frac\pi4\frac AV$, dan $A\le V$. ¦ **Step 2: the efficiency.** Divide $P_o=\frac{A^2}{2R_L}$ by $P_s$. The result is $\frac\pi4\frac AV$, with $A\le V$.
. **Langkah 3: panasnya.** $P_s-P_o=\frac{2VA}{\pi R_L}-\frac{A^2}{2R_L}$ adalah parabola terhadap $A$. Turunannya nol pada $A=\frac{2V}\pi$, dan nilainya di sana $\frac{2V^2}{\pi^2R_L}$. $\blacksquare$ ¦ **Step 3: the heat.** $P_s-P_o=\frac{2VA}{\pi R_L}-\frac{A^2}{2R_L}$ is a parabola in $A$. Its derivative vanishes at $A=\frac{2V}\pi$, where the value is $\frac{2V^2}{\pi^2R_L}$. $\blacksquare$
. **Artinya.** Penguat kelas B paling panas pada sekitar 64% dari amplitudo penuh, bukan pada daya penuh. Panas itu 40.5% dari daya keluaran terbesarnya, dan terbagi di dua transistor. ¦ **What it means.** A class B amplifier is hottest at about 64% of full amplitude, not at full power. That heat is 40.5% of its largest output power, shared by two transistors.
. **Batas berlakunya:** speaker sungguhan bukan resistor murni. Kalau arus dan tegangannya berbeda fase, panas transistornya bisa dua kali lebih besar. ¦ **Where it stops:** a real speaker is not a pure resistor. If its current and voltage are out of phase, the transistors can become twice as hot.
}
{= Sebuah penguat kelas B punya catu $\pm15$ V dan beban 8 Ω. Berapa daya keluaran terbesarnya, panasnya pada daya itu, dan panas terburuknya? Bandingkan dengan kelas A. ¦ A class B amplifier has supplies of $\pm15$ V and an 8 Ω load. What is its largest output power, the heat at that power, and its worst-case heat? Compare with class A.
. **Pada daya penuh.** $P_o=\frac{15^2}{2\cdot8}=14.1$ W. Catunya memberi $\frac{2\cdot15\cdot15}{\pi\cdot8}=17.9$ W, sehingga panasnya 3.8 W. ¦ **At full power.** $P_o=\frac{15^2}{2\cdot8}=14.1$ W. The supply delivers $\frac{2\cdot15\cdot15}{\pi\cdot8}=17.9$ W, so the heat is 3.8 W.
. **Terburuk.** Pada amplitudo $\frac{2\cdot15}\pi=9.5$ V panasnya $\frac{2\cdot225}{\pi^2\cdot8}=5.7$ W, yaitu 2.85 W per transistor. ¦ **The worst case.** At an amplitude of $\frac{2\cdot15}\pi=9.5$ V the heat is $\frac{2\cdot225}{\pi^2\cdot8}=5.7$ W, or 2.85 W per transistor.
. **Kelas A** untuk daya keluaran yang sama memerlukan $I=\frac{15}8=1.9$ A, dan menghasilkan panas 56 W saat tidak ada sinyal. ¦ **Class A** for the same output power needs $I=\frac{15}8=1.9$ A and produces 56 W of heat when there is no signal.
}
# Distorsi silang ¦ Crossover distortion
. Kelas B punya satu kelemahan. Transistor baru menghantar kalau tegangan basis-emitornya sekitar 0.6 V. Jadi selama masukannya berada di antara $-0.6$ dan $+0.6$ V, kedua transistornya mati dan keluarannya nol. ¦ Class B has one weakness. A transistor starts to conduct only when its base-emitter voltage is about 0.6 V. So while the input lies between $-0.6$ and $+0.6$ V, both transistors are off and the output is zero.
: Distorsi silang ¦ Crossover distortion :: perubahan bentuk sinyal di sekitar nol, saat tugas berpindah dari satu transistor ke transistor yang lain. Rentang masukan saat keduanya mati disebut **zona mati**. ¦ the change in signal shape around zero, where the work passes from one transistor to the other. The range of inputs for which both are off is called the **dead zone**.
. Lebar zona mati ini tetap. Untuk sinyal yang kecil bagiannya besar, sehingga suara yang pelan paling rusak, padahal di situlah telinga paling peka. ¦ The width of this dead zone is fixed. For a small signal it is a large share, so quiet sounds suffer most, and that is just where the ear is most sensitive.
& an-silang Keluaran kelas B dengan zona mati 0.6 V. Kecilkan amplitudonya dan perhatikan distorsinya membesar. ¦ Class B output with a 0.6 V dead zone. Lower the amplitude and watch the distortion grow.
{= Masukannya sinus beramplitudo 5 V, dan zona matinya 0.6 V. Berapa bagian waktu keluarannya nol, dan berapa distorsinya? ¦ The input is a sine of amplitude 5 V, and the dead zone is 0.6 V. For what share of the time is the output zero, and how large is the distortion?
. **Waktunya.** Sinus berada di antara $-0.6$ dan $0.6$ V selama $\frac{2}{\pi}\arcsin\frac{0.6}5=7.7\%$ dari waktu. ¦ **The time.** The sine lies between $-0.6$ and $0.6$ V for $\frac{2}{\pi}\arcsin\frac{0.6}5=7.7\%$ of the time.
. **Distorsinya.** Analisis Fourier memisahkan keluarannya menjadi bagian dasar dan harmoniknya. Amplitudo dasarnya 4.24 V, dan semua harmonik bersama-sama 7.6% darinya. Untuk masukan beramplitudo 1 V nilainya 47%. ¦ **The distortion.** Fourier analysis separates the output into its fundamental and its harmonics. The fundamental has an amplitude of 4.24 V, and all harmonics together are 7.6% of it. For an input of amplitude 1 V the figure is 47%.
}
. **Kelas AB** memperbaikinya dengan memasang tegangan tetap sekitar 1.3 V di antara kedua basis, misalnya dari dua dioda. Kedua transistornya lalu sedikit menghantar di sekitar nol, sehingga zona matinya hilang. [Umpan balik](#/circuits/lessons/umpan-balik) di seluruh penguat mengecilkan sisa distorsinya lagi. ¦ **Class AB** repairs this by applying a constant voltage of about 1.3 V between the two bases, for example from two diodes. Both transistors then conduct slightly around zero, and the dead zone disappears. [Feedback](#/circuits/lessons/umpan-balik) around the whole amplifier shrinks the remaining distortion further.
# Ringkasan ¦ Summary
| Kelas ¦ Class | Masa hantar ¦ Conduction | Efisiensi terbesar (sinus) ¦ Largest efficiency (sine) | Paling panas ¦ Hottest |
| A | seluruh periode ¦ whole period | 25% | tanpa sinyal ¦ without a signal |
| B | setengah periode ¦ half a period | 78.5% | pada $A=\frac{2V}\pi$ ¦ at $A=\frac{2V}\pi$ |
| AB | sedikit lebih dari setengah ¦ slightly more than half | sedikit di bawah B ¦ slightly below B | hampir sama dengan B ¦ nearly the same as B |
# Tantangan ¦ Challenges
{ Transistor kelas AB yang memanas menarik arus lebih besar, dan arus itu membuatnya lebih panas lagi. Kalau ini berlanjut tanpa henti, transistornya rusak. Keadaan ini disebut **lepas kendali termal**. Turunkan syarat supaya tidak terjadi. Hambatan panasnya $\theta$ (kelvin per watt), catunya $V$, dan ada resistor $R_E$ di emitor. ¦ A class AB transistor that warms up draws more current, and that current heats it further. If this continues without end, the transistor is destroyed. This is called **thermal runaway**. Derive the condition that prevents it. The thermal resistance is $\theta$ (kelvin per watt), the supply is $V$, and there is a resistor $R_E$ in the emitter.
. **Langkah 1: akibat 1 K lebih panas.** $V_{BE}$ yang diperlukan turun 2 mV. Arusnya naik $g_m'\cdot2$ mV, dengan $g_m'=\frac{g_m}{1+g_mR_E}$ transkonduktansi yang sudah dikurangi oleh $R_E$. ¦ **Step 1: the effect of 1 K more.** The required $V_{BE}$ falls by 2 mV. The current rises by $g_m'\cdot2$ mV, with $g_m'=\frac{g_m}{1+g_mR_E}$ the transconductance as reduced by $R_E$.
. **Langkah 2: akibatnya terhadap suhu.** Panasnya naik sebesar $V$ kali kenaikan arus itu, dan suhunya naik lagi sebesar $\theta$ kali kenaikan panasnya. ¦ **Step 2: the effect on temperature.** The heat rises by $V$ times that increase in current, and the temperature rises again by $\theta$ times the extra heat.
. **Langkah 3: syaratnya.** Kenaikan kedua harus lebih kecil daripada 1 K yang memulainya: $\theta Vg_m'\cdot2\ \text{mV/K}<1$. ¦ **Step 3: the condition.** The second rise must be smaller than the 1 K that started it: $\theta Vg_m'\cdot2\ \text{mV/K}<1$.
. **Langkah 4: angkanya.** Untuk $V=15$ V dan $\theta=10$ K/W syaratnya $g_m'<3.3$ S. Karena $g_m'<\frac1{R_E}$ untuk arus berapa pun, $R_E=0.3$ Ω sudah cukup. Itulah sebabnya selalu ada resistor kecil di emitor transistor daya. ¦ **Step 4: the numbers.** For $V=15$ V and $\theta=10$ K/W the condition is $g_m'<3.3$ S. Since $g_m'<\frac1{R_E}$ at any current, $R_E=0.3$ Ω is enough. That is why there is always a small resistor in the emitter of a power transistor.
}
{ Rancang **pengali $V_{BE}$**, yaitu rangkaian dari satu transistor dan dua resistor yang memberi tegangan tetap 1.3 V untuk membias kelas AB. Buktikan bahwa tegangannya berubah dengan suhu tepat seperti yang diperlukan. ¦ Design a **$V_{BE}$ multiplier**, a circuit of one transistor and two resistors that gives a constant 1.3 V to bias class AB. Prove that its voltage changes with temperature exactly as needed.
. **Langkah 1: rangkaiannya.** Pasang $R_2$ di antara basis dan emitor, dan $R_1$ di antara kolektor dan basis. ¦ **Step 1: the circuit.** Put $R_2$ between base and emitter, and $R_1$ between collector and base.
. **Langkah 2: tegangannya.** Arus lewat $R_2$ adalah $\frac{V_{BE}}{R_2}$. Kalau arus basisnya diabaikan, arus yang sama mengalir lewat $R_1$, sehingga $V_{CE}=V_{BE}\left(1+\frac{R_1}{R_2}\right)$. Untuk 1.3 V dengan $V_{BE}=0.65$ V kita pilih $R_1=R_2$. ¦ **Step 2: the voltage.** The current through $R_2$ is $\frac{V_{BE}}{R_2}$. If the base current is neglected, the same current flows through $R_1$, so $V_{CE}=V_{BE}\left(1+\frac{R_1}{R_2}\right)$. For 1.3 V with $V_{BE}=0.65$ V we choose $R_1=R_2$.
. **Langkah 3: suhunya.** $\frac{dV_{CE}}{dT}=2\cdot(-2)$ mV/K. Dua transistor keluaran yang harus dibiasnya juga memerlukan $2\cdot2$ mV lebih sedikit setiap kelvin. $\blacksquare$ ¦ **Step 3: the temperature.** $\frac{dV_{CE}}{dT}=2\cdot(-2)$ mV/K. The two output transistors it has to bias also need $2\cdot2$ mV less per kelvin. $\blacksquare$
. **Dalam praktik** transistor pengali ini ditempelkan di pendingin yang sama dengan transistor keluarannya, supaya suhunya sama. ¦ **In practice** the multiplier transistor is mounted on the same heat sink as the output transistors, so that their temperatures are equal.
}
{ Berapa efisiensi kelas B untuk gelombang **kotak** beramplitudo $A$? Mengapa penguat kelas D bisa mendekati 100%? ¦ What is the efficiency of class B for a **square** wave of amplitude $A$? Why can a class D amplifier approach 100%?
. **Langkah 1.** Untuk gelombang kotak, arus dari catu tetap sebesar $\frac A{R_L}$, sehingga $P_s=\frac{VA}{R_L}$ dan $P_o=\frac{A^2}{R_L}$. Efisiensinya $\eta=\frac AV$. ¦ **Step 1.** For a square wave the supply current is constant at $\frac A{R_L}$, so $P_s=\frac{VA}{R_L}$ and $P_o=\frac{A^2}{R_L}$. The efficiency is $\eta=\frac AV$.
. **Langkah 2.** Untuk $A=V$ efisiensinya 100%. Transistornya hanya menyala penuh, dengan tegangan nol, atau mati penuh, dengan arus nol. Pada keduanya hasil kali tegangan dan arusnya nol. ¦ **Step 2.** For $A=V$ the efficiency is 100%. The transistors are only ever fully on, with zero voltage, or fully off, with zero current. In both cases the product of voltage and current is zero.
. **Kelas D** memanfaatkan hal ini. Keluarannya gelombang kotak yang cepat, dengan lebar pulsa yang mengikuti sinyalnya. Sebuah filter LC lalu mengambil rata-ratanya. ¦ **Class D** exploits this. Its output is a fast square wave whose pulse width follows the signal. An LC filter then takes the average.
}
? Berapa efisiensi terbesar kelas B untuk sinyal sinus? ¦ What is the largest efficiency of class B for a sine signal?
+ 78.5%
- 25%
- 50%
- 100%
^ Efisiensinya $\frac\pi4\frac AV$, dan paling besar $\frac\pi4$ saat $A=V$. ¦ The efficiency is $\frac\pi4\frac AV$, at most $\frac\pi4$ when $A=V$.
? Pada keadaan apa penguat kelas B paling panas? ¦ In which condition is a class B amplifier hottest?
+ Pada amplitudo sekitar 64% dari catunya ¦ At an amplitude of about 64% of the supply
- Pada amplitudo penuh ¦ At full amplitude
- Saat tidak ada sinyal ¦ When there is no signal
- Pada amplitudo 10% dari catunya ¦ At an amplitude of 10% of the supply
^ Panasnya memuncak pada $A=\frac2\pi V$. ¦ The heat peaks at $A=\frac2\pi V$.
? Pada keadaan apa penguat kelas A paling panas? ¦ In which condition is a class A amplifier hottest?
+ Saat tidak ada sinyal ¦ When there is no signal
- Pada amplitudo penuh ¦ At full amplitude
- Pada amplitudo 64% dari catunya ¦ At an amplitude of 64% of the supply
- Panasnya selalu nol ¦ Its heat is always zero
^ Daya dari catunya tetap, dan tanpa sinyal tidak ada yang pergi ke beban. ¦ Its supply power is constant, and without a signal none of it goes to the load.
? Untuk sinyal seperti apa distorsi silang paling terasa? ¦ For which kind of signal is crossover distortion worst?
+ Untuk sinyal yang kecil ¦ For small signals
- Untuk sinyal yang besar ¦ For large signals
- Untuk sinyal berfrekuensi nol ¦ For signals of zero frequency
- Untuk beban yang ringan ¦ For light loads
^ Lebar zona matinya tetap, sehingga bagiannya membesar kalau amplitudonya mengecil. ¦ The width of the dead zone is fixed, so its share grows as the amplitude shrinks.
? Apa fungsi resistor 0.3 Ω di emitor sebuah transistor daya? ¦ What is the purpose of a 0.3 Ω resistor in the emitter of a power transistor?
+ Mencegah lepas kendali termal ¦ To prevent thermal runaway
- Menaikkan penguatan tegangan ¦ To raise the voltage gain
- Menyaring riak dari catu ¦ To filter the ripple of the supply
- Melindungi speaker dari arus tetap ¦ To protect the speaker from constant current
^ Resistor itu membatasi transkonduktansinya, sehingga kenaikan suhu hanya sedikit menambah arus. ¦ The resistor limits the transconductance, so a rise in temperature adds only a little current.
? Arus beban sebuah pengikut emitor memuncak pada 2 A, dan $\beta=50$. Berapa arus basis yang harus diberikan tahap sebelumnya? ¦ The load current of an emitter follower peaks at 2 A, and $\beta=50$. What base current must the previous stage supply?
+ 39 mA
- 100 A
- 2 mA
- 0.4 mA
^ $\frac2{\beta+1}=\frac2{51}$ A. Karena arus sebesar itu masih berat, sering dipakai dua transistor bertingkat yang disebut pasangan Darlington. ¦ $\frac2{\beta+1}=\frac2{51}$ A. As that is still a lot, two cascaded transistors called a Darlington pair are often used.
`),
lesson('an-cermin', 'an-tahap', 'Cermin arus ¦ Current mirrors', 'Bab ini menjelaskan cara menyalin arus dengan dua transistor, dan menghitung empat sumber galatnya, yaitu arus basis, efek Early, ketidakcocokan, dan suhu. ¦ This chapter explains how two transistors copy a current, and computes its four sources of error: base current, the Early effect, mismatch and temperature.', String.raw`
. Setiap transistor di sebuah penguat memerlukan arus [bias](#/electronics/lessons/an-bias). Pada papan rangkaian, setiap transistor bisa diberi empat resistor sendiri. Di dalam chip cara itu buruk, karena resistor memakan luas yang besar dan nilainya tidak teliti. ¦ Every transistor in an amplifier needs a [bias](#/electronics/lessons/an-bias) current. On a circuit board each transistor can have four resistors of its own. On a chip that is a bad method, because resistors take a lot of area and their values are imprecise.
. Sebaliknya, chip punya satu kelebihan: dua transistor yang berdampingan hampir **sama persis** dan bersuhu sama. Kelebihan ini dipakai untuk membuat satu arus acuan yang teliti, lalu menyalinnya ke semua tempat yang memerlukannya. ¦ A chip has one advantage in return: two transistors side by side are almost **identical** and at the same temperature. That advantage is used to make one precise reference current and copy it to every place that needs it.
: Cermin arus ¦ Current mirror :: rangkaian yang keluarannya mengalirkan arus sebesar arus di masukannya, berapa pun tegangan keluarannya. ¦ a circuit whose output carries a current equal to the current at its input, whatever the output voltage.
: Arus acuan $I_{ref}$ ¦ Reference current $I_{ref}$ :: arus masukan sebuah cermin. Salinannya ditulis $I_o$. ¦ the input current of a mirror. The copy is written $I_o$.
. Prinsipnya sebagai berikut. Transistor Q1 punya basis yang disambung ke kolektornya, sehingga arus $I_{ref}$ menghasilkan tegangan $V_{BE}$ yang sesuai dengan arus itu. Tegangan yang sama dipasang ke basis Q2. Karena $I_C=I_Se^{V_{BE}/V_t}$ dan $I_S$ keduanya sama, Q2 mengalirkan arus yang sama. ¦ The principle is as follows. Transistor Q1 has its base tied to its collector, so the current $I_{ref}$ produces the $V_{BE}$ that belongs to that current. The same voltage is applied to the base of Q2. Since $I_C=I_Se^{V_{BE}/V_t}$ and both have the same $I_S$, Q2 carries the same current.
@ skema/anCermin Cermin arus sederhana. Q1 mengubah arus acuan menjadi $V_{BE}$, dan Q2 mengubahnya kembali menjadi arus. ¦ The simple current mirror. Q1 turns the reference current into a $V_{BE}$, and Q2 turns it back into a current.
. Q2 yang luasnya tiga kali luas Q1 punya $I_S$ tiga kali lebih besar, sehingga arusnya tiga kali arus acuan. Jadi cermin juga bisa mengalikan arus dengan bilangan yang tetap. ¦ A Q2 with three times the area of Q1 has three times the $I_S$, so its current is three times the reference. A mirror can therefore also multiply a current by a fixed number.
# Galat dari arus basis ¦ Error from the base current
. Arus acuan harus memberi arus kolektor Q1 **dan** arus basis kedua transistor. Karena itu salinannya sedikit terlalu kecil. Cermin Wilson memperbaikinya dengan transistor ketiga, Q3, yang dipasang di atas Q2. Keluarannya diambil dari kolektor Q3, dan basis Q3 disambung ke masukannya. ¦ The reference current has to supply the collector current of Q1 **and** the base currents of both transistors. That makes the copy slightly too small. The Wilson mirror improves on this with a third transistor, Q3, placed on top of Q2. The output is taken from the collector of Q3, and its base is connected to the input.
{! Cermin sederhana memberi $\frac{I_o}{I_{ref}}=\frac1{1+2/\beta}$. Cermin Wilson memberi $\frac{I_o}{I_{ref}}=\frac{\beta^2+2\beta}{\beta^2+2\beta+2}\approx1-\frac2{\beta^2}$. ¦ The simple mirror gives $\frac{I_o}{I_{ref}}=\frac1{1+2/\beta}$. The Wilson mirror gives $\frac{I_o}{I_{ref}}=\frac{\beta^2+2\beta}{\beta^2+2\beta+2}\approx1-\frac2{\beta^2}$.
. **Asumsi:** semua transistor identik dengan $\beta$ yang sama, dan efek Early diabaikan. ¦ **Assumption:** all transistors are identical with the same $\beta$, and the Early effect is neglected.
. **Langkah 1: cermin sederhana.** $V_{BE}$ keduanya sama, sehingga kedua arus kolektornya sama, sebut $I$. Arus acuannya memberi $I$ ditambah dua arus basis: $I_{ref}=I+\frac{2I}\beta$. Keluarannya $I_o=I$. ¦ **Step 1: the simple mirror.** The two share one $V_{BE}$, so both collector currents are equal, say $I$. The reference supplies $I$ plus two base currents: $I_{ref}=I+\frac{2I}\beta$. The output is $I_o=I$.
. **Langkah 2: emitor Q3 pada cermin Wilson.** Di bawah Q3 ada cermin sederhana. Emitor Q3 memberi satu arus kolektor $I$ dan kedua arus basisnya, jadi $I\left(1+\frac2\beta\right)$. ¦ **Step 2: the emitter of Q3 in the Wilson mirror.** Below Q3 sits a simple mirror. The emitter of Q3 supplies one collector current $I$ and both base currents, so $I\left(1+\frac2\beta\right)$.
. **Langkah 3: keluaran dan masukannya.** Arus kolektor Q3 adalah $\frac\beta{\beta+1}$ kali arus emitornya, sehingga $I_o=I\frac{\beta+2}{\beta+1}$. Masukannya memberi arus kolektor sisi yang lain dan arus basis Q3: $I_{ref}=I+\frac{I_o}\beta$. Bagi keduanya. $\blacksquare$ ¦ **Step 3: its output and input.** The collector current of Q3 is $\frac\beta{\beta+1}$ times its emitter current, so $I_o=I\frac{\beta+2}{\beta+1}$. The input supplies the collector current of the other side and the base current of Q3: $I_{ref}=I+\frac{I_o}\beta$. Divide the two. $\blacksquare$
. **Artinya.** Pada cermin Wilson, arus basis yang hilang di satu sisi hampir tepat sama dengan yang hilang di sisi lain. ¦ **What it means.** In the Wilson mirror the base current lost on one side is almost exactly equal to that lost on the other.
. **Batas berlakunya:** gerbang MOSFET tidak menarik arus, sehingga galat ini tidak ada pada cermin MOS. ¦ **Where it stops:** the gate of a MOSFET draws no current, so MOS mirrors do not have this error at all.
}
{= Berapa galat kedua cermin itu untuk $\beta=100$? ¦ How large is the error of each mirror for $\beta=100$?
. **Cermin sederhana.** $\frac1{1.02}=0.980$, jadi keluarannya 2% terlalu kecil. ¦ **The simple mirror.** $\frac1{1.02}=0.980$, so its output is 2% too small.
. **Cermin Wilson.** $\frac{10200}{10202}=0.9998$, jadi 0.02% terlalu kecil. Satu transistor tambahan mengurangi galatnya seratus kali. ¦ **The Wilson mirror.** $\frac{10200}{10202}=0.9998$, so 0.02% too small. One extra transistor reduces the error a hundredfold.
}
# Galat dari efek Early ¦ Error from the Early effect
. Karena [efek Early](#/electronics/lessons/dv-bjt), arus kolektor naik sedikit dengan tegangan kolektor-emitornya. Q1 selalu berada pada $V_{CE}=0.7$ V, sedangkan Q2 pada tegangan keluaran $V_o$. Perbandingan arusnya $\frac{1+V_o/V_A}{1+0.7/V_A}$. Pada $V_o=10$ V dengan tegangan Early $V_A=60$ V, salinannya 15% terlalu besar. ¦ Because of the [Early effect](#/electronics/lessons/dv-bjt), the collector current rises slightly with the collector-emitter voltage. Q1 always sits at $V_{CE}=0.7$ V, whereas Q2 sits at the output voltage $V_o$. The ratio of currents is $\frac{1+V_o/V_A}{1+0.7/V_A}$. At $V_o=10$ V with an Early voltage of $V_A=60$ V, the copy is 15% too large.
. Dengan kata lain, hambatan keluaran cermin sederhana hanya $r_o=\frac{V_A}{I_o}$. Sumber arus yang ideal punya hambatan tak hingga. ¦ In other words, the output resistance of a simple mirror is only $r_o=\frac{V_A}{I_o}$. An ideal current source has infinite resistance.
: Cermin kaskode ¦ Cascode mirror :: cermin dengan transistor kedua di atas transistor keluarannya. Transistor atas menahan tegangan kolektor transistor bawah supaya hampir tetap, sehingga hambatan keluarannya jauh lebih besar. ¦ a mirror with a second transistor on top of its output transistor. The upper transistor holds the collector voltage of the lower one almost constant, which makes the output resistance far larger.
& an-cermin Arus keluaran terhadap tegangan keluaran untuk cermin sederhana dan cermin kaskode. Geser tegangan Early-nya. ¦ Output current against output voltage for the simple mirror and the cascode mirror. Slide the Early voltage.
# Cermin Widlar untuk arus kecil ¦ The Widlar mirror for small currents
. Penguat sering memerlukan arus beberapa µA. Dari catu 10 V, itu memerlukan resistor ratusan kΩ, yang terlalu besar untuk chip. Cermin Widlar membuatnya dengan resistor beberapa kΩ saja, yaitu $R_E$ yang dipasang di emitor Q2 saja. ¦ Amplifiers often need a current of a few µA. From a 10 V supply that takes a resistor of hundreds of kΩ, too large for a chip. The Widlar mirror does it with a resistor of only a few kΩ, $R_E$, placed in the emitter of Q2 only.
{! Pada cermin Widlar, $I_oR_E=V_t\ln\frac{I_{ref}}{I_o}$, dan hambatan keluarannya $\approx r_o\left(1+\ln\frac{I_{ref}}{I_o}\right)$. ¦ In a Widlar mirror, $I_oR_E=V_t\ln\frac{I_{ref}}{I_o}$, and its output resistance is $\approx r_o\left(1+\ln\frac{I_{ref}}{I_o}\right)$.
. **Asumsi:** transistornya identik dan bersuhu sama, dan $\beta$-nya besar. ¦ **Assumption:** the transistors are identical and at the same temperature, and $\beta$ is large.
. **Langkah 1: hukum tegangan di loop basis.** $V_{BE1}=V_{BE2}+I_oR_E$. ¦ **Step 1: the voltage law around the base loop.** $V_{BE1}=V_{BE2}+I_oR_E$.
. **Langkah 2: selisih kedua $V_{BE}$.** Karena $V_{BE}=V_t\ln\frac{I_C}{I_S}$, selisihnya $V_t\ln\frac{I_{ref}}{I_o}$. Arus $I_S$ hilang karena keduanya sama. ¦ **Step 2: the difference of the two $V_{BE}$.** Since $V_{BE}=V_t\ln\frac{I_C}{I_S}$, the difference is $V_t\ln\frac{I_{ref}}{I_o}$. The current $I_S$ cancels because both are equal.
. **Langkah 3: hambatan keluarannya.** Resistor di emitor memberi umpan balik yang menaikkan hambatan keluarannya menjadi $r_o(1+g_mR_E)$, kalau $R_E\ll r_\pi$. Di sini $g_mR_E=\frac{I_oR_E}{V_t}=\ln\frac{I_{ref}}{I_o}$. $\blacksquare$ ¦ **Step 3: the output resistance.** The emitter resistor gives feedback that raises the output resistance to $r_o(1+g_mR_E)$, if $R_E\ll r_\pi$. Here $g_mR_E=\frac{I_oR_E}{V_t}=\ln\frac{I_{ref}}{I_o}$. $\blacksquare$
. **Artinya.** Logaritma tumbuh sangat lambat. Karena itu perbandingan arus yang besar hanya memerlukan tegangan sekitar seratus milivolt di resistornya. ¦ **What it means.** A logarithm grows very slowly. That is why a large ratio of currents needs only about a hundred millivolts across the resistor.
. **Batas berlakunya:** kalau $R_E$ sebanding dengan $r_\pi$, ganti $R_E$ dengan $R_E\parallel r_\pi$ di rumus hambatannya. ¦ **Where it stops:** if $R_E$ is comparable with $r_\pi$, replace $R_E$ by $R_E\parallel r_\pi$ in the resistance formula.
}
{= Buat arus 20 µA dari acuan 1 mA, dengan $V_A=60$ V. Berapa $R_E$ dan hambatan keluarannya? ¦ Make a current of 20 µA from a 1 mA reference, with $V_A=60$ V. What are $R_E$ and the output resistance?
. **Resistornya.** $R_E=\frac{25.85\ \text{mV}\cdot\ln50}{20\ \mu\text A}=5.06$ kΩ. Tanpa cara ini diperlukan 465 kΩ dari catu 10 V. ¦ **The resistor.** $R_E=\frac{25.85\ \text{mV}\cdot\ln50}{20\ \mu\text A}=5.06$ kΩ. Without this method 465 kΩ would be needed from a 10 V supply.
. **Hambatan keluarannya.** $r_o=\frac{60}{20\ \mu\text A}=3$ MΩ, sehingga $R_{out}=3\cdot(1+3.91)=14.7$ MΩ. ¦ **The output resistance.** $r_o=\frac{60}{20\ \mu\text A}=3$ MΩ, so $R_{out}=3\cdot(1+3.91)=14.7$ MΩ.
}
# Galat dari ketidakcocokan ¦ Error from mismatch
. Dua transistor tidak pernah benar-benar sama. Kalau $V_{BE}$ yang diperlukan keduanya berbeda 1 mV, arusnya berbeda $e^{1/25.85}-1=3.9\%$. ¦ Two transistors are never truly identical. If the $V_{BE}$ they need differs by 1 mV, their currents differ by $e^{1/25.85}-1=3.9\%$.
. Resistor yang sama di emitor **kedua** transistor menguranginya. Kalau tegangan di setiap resistor $V_R$, galatnya menjadi $\frac{1\ \text{mV}}{V_R+V_t}$. Dengan $V_R=200$ mV yang tersisa hanya 0.44%. ¦ Equal resistors in the emitters of **both** transistors reduce it. With a voltage $V_R$ across each resistor, the error becomes $\frac{1\ \text{mV}}{V_R+V_t}$. With $V_R=200$ mV only 0.44% is left.
. Untuk cermin MOS, selisih tegangan ambang $\Delta V_T$ memberi galat relatif $\frac{2\Delta V_T}{V_{ov}}$. Jadi cermin yang teliti memakai overdrive $V_{ov}$ yang **besar**. Ini kebalikan dari penguat yang hemat, yang memakai $V_{ov}$ kecil. ¦ For a MOS mirror, a difference $\Delta V_T$ in threshold voltage gives a relative error of $\frac{2\Delta V_T}{V_{ov}}$. An accurate mirror therefore uses a **large** overdrive $V_{ov}$. This is the opposite of an efficient amplifier, which uses a small $V_{ov}$.
# Ringkasan ¦ Summary
| Sumber galat ¦ Source of error | Besarnya ¦ Size | Cara menguranginya ¦ How to reduce it |
| Arus basis ¦ Base current | $\frac2\beta$ | cermin Wilson, transistor pembantu, atau MOS ¦ a Wilson mirror, a helper transistor, or MOS |
| Efek Early ¦ Early effect | $\approx\frac{V_o-0.7}{V_A}$ | kaskode ¦ a cascode |
| Ketidakcocokan ¦ Mismatch | 3.9% per mV | resistor emitor, atau $V_{ov}$ besar pada MOS ¦ emitter resistors, or a large $V_{ov}$ for MOS |
| Beda suhu ¦ Temperature difference | sekitar 8% per kelvin ¦ about 8% per kelvin | pasang berdekatan ¦ place them close together |
# Tantangan ¦ Challenges
{ Satu acuan menyuplai $N$ transistor keluaran yang sama. Turunkan galatnya akibat arus basis. Lalu perbaiki dengan satu transistor pembantu yang memberi semua arus basis itu. ¦ One reference feeds $N$ equal output transistors. Derive the error caused by the base currents. Then improve it with one helper transistor that supplies all of those base currents.
. **Langkah 1: tanpa pembantu.** Ada $N+1$ basis, sehingga $\frac{I_o}{I_{ref}}=\frac1{1+(N+1)/\beta}$. Untuk $N=10$ dan $\beta=100$ hasilnya 0.90, jadi 10% terlalu kecil. ¦ **Step 1: without the helper.** There are $N+1$ bases, so $\frac{I_o}{I_{ref}}=\frac1{1+(N+1)/\beta}$. For $N=10$ and $\beta=100$ this is 0.90, so 10% too small.
. **Langkah 2: dengan pembantu.** Basis transistor pembantu disambung ke kolektor Q1, dan emitornya ke semua basis. Ia memberi arus $\frac{(N+1)I}\beta$, tetapi hanya mengambil $\frac{(N+1)I}{\beta(\beta+1)}$ dari acuannya. ¦ **Step 2: with the helper.** The base of the helper goes to the collector of Q1, and its emitter to all the bases. It supplies a current $\frac{(N+1)I}\beta$ but takes only $\frac{(N+1)I}{\beta(\beta+1)}$ from the reference.
. **Langkah 3: hasilnya.** Galatnya menjadi $\frac{11}{100\cdot101}=0.11\%$. $\blacksquare$ ¦ **Step 3: the result.** The error becomes $\frac{11}{100\cdot101}=0.11\%$. $\blacksquare$
}
{ Sebuah cermin PNP memaksa dua arus sama besar, $I_1=I_2=I$. Kedua arus itu masuk ke cermin Widlar NPN, dengan luas Q2 $n$ kali luas Q1. Jadi setiap cermin memberi acuan kepada yang lain. Hitung arusnya, tunjukkan bahwa rangkaian ini punya **dua** keadaan setimbang, dan jelaskan akibatnya. ¦ A PNP mirror forces two currents to be equal, $I_1=I_2=I$. Both currents enter an NPN Widlar mirror in which Q2 has $n$ times the area of Q1. So each mirror gives the other its reference. Find the current, show that this circuit has **two** equilibrium states, and explain the consequence.
. **Langkah 1: arusnya.** Karena $I_S$ transistor kedua $n$ kali lebih besar, selisih $V_{BE}$ pada arus yang sama adalah $V_t\ln n$. Jadi $IR=V_t\ln n$, dan $I=\frac{V_t\ln n}R$. Tegangan catu tidak muncul. ¦ **Step 1: the current.** Since the second transistor has $n$ times the $I_S$, the difference in $V_{BE}$ at equal currents is $V_t\ln n$. So $IR=V_t\ln n$, and $I=\frac{V_t\ln n}R$. The supply voltage does not appear.
. **Langkah 2: keadaan yang kedua.** $I=0$ juga memenuhi kedua cermin, karena salinan arus nol adalah nol. ¦ **Step 2: the second state.** $I=0$ also satisfies both mirrors, because a copy of zero current is zero.
. **Akibatnya.** Saat catunya dinyalakan, rangkaian ini bisa tetap mati selamanya. Karena itu harus ada rangkaian penyala yang memberi sedikit arus di awal. ¦ **The consequence.** When the supply is switched on, the circuit may stay off forever. It therefore needs a start-up circuit that injects a little current at the beginning.
. **Kegunaannya.** Arus ini sebanding dengan suhu mutlak, karena $V_t$ sebanding dengannya. Sifat itu dipakai di [acuan celah pita](#/electronics/lessons/an-regulator). ¦ **Its use.** This current is proportional to absolute temperature, because $V_t$ is. That property is used in the [bandgap reference](#/electronics/lessons/an-regulator).
}
{ Cermin kaskode MOS punya hambatan keluaran $R_{out}\approx g_mr_o^2$, tetapi memerlukan tegangan yang lebih besar. Setiap transistor punya $V_T=0.4$ V dan $V_{ov}=0.2$ V. Berapa tegangan keluaran terkecilnya kalau gerbang kaskodenya dibias dari dua transistor yang ditumpuk, dan berapa kalau tegangan gerbangnya dibuat tepat? ¦ A MOS cascode mirror has an output resistance $R_{out}\approx g_mr_o^2$ but needs more voltage. Each transistor has $V_T=0.4$ V and $V_{ov}=0.2$ V. What is its lowest output voltage if the cascode gate is biased from two stacked transistors, and what if the gate voltage is made just right?
. **Langkah 1: dua transistor ditumpuk.** Setiap transistor yang gerbangnya disambung ke drain memerlukan $V_T+V_{ov}$, sehingga gerbang kaskodenya di $2(V_T+V_{ov})$. Source-nya $V_T+V_{ov}$ lebih rendah, yaitu di $V_T+V_{ov}$. ¦ **Step 1: two stacked transistors.** Each transistor with its gate tied to its drain needs $V_T+V_{ov}$, so the cascode gate is at $2(V_T+V_{ov})$. Its source is $V_T+V_{ov}$ lower, at $V_T+V_{ov}$.
. **Langkah 2: keluaran terkecilnya.** Transistor kaskodenya memerlukan $V_{ov}$ lagi supaya tetap di saturasi, sehingga keluarannya paling rendah $V_T+2V_{ov}=0.8$ V. ¦ **Step 2: its lowest output.** The cascode transistor needs another $V_{ov}$ to stay in saturation, so the output is at least $V_T+2V_{ov}=0.8$ V.
. **Langkah 3: bias yang tepat.** Drain transistor bawah hanya perlu $V_{ov}$. Itu dicapai dengan gerbang kaskode di $V_T+2V_{ov}$. Keluaran terkecilnya menjadi $2V_{ov}=0.4$ V. ¦ **Step 3: the right bias.** The drain of the lower transistor only needs $V_{ov}$. That is achieved with the cascode gate at $V_T+2V_{ov}$. The lowest output becomes $2V_{ov}=0.4$ V.
. **Artinya.** Pada chip dengan catu 1 V, selisih 0.4 V itu menentukan apakah rangkaiannya bisa bekerja. ¦ **What it means.** On a chip with a 1 V supply, that difference of 0.4 V decides whether the circuit can work at all.
}
? Sebuah cermin sederhana dibuat dari transistor dengan $\beta=50$. Berapa arus keluarannya? ¦ A simple mirror is made of transistors with $\beta=50$. What is its output current?
+ Sekitar 4% lebih kecil daripada acuannya ¦ About 4% below the reference
- Sekitar 2% lebih kecil daripada acuannya ¦ About 2% below the reference
- 50 kali acuannya ¦ 50 times the reference
- Sama persis dengan acuannya ¦ Exactly equal to the reference
^ $\frac1{1+2/50}=0.962$, karena acuannya harus memberi dua arus basis. ¦ $\frac1{1+2/50}=0.962$, because the reference has to supply two base currents.
? Mengapa kedua transistor sebuah cermin harus dipasang berdekatan di chip? ¦ Why must the two transistors of a mirror sit close together on the chip?
+ Supaya suhu dan sifatnya sama ¦ So that their temperature and properties are equal
- Supaya kapasitansinya menjadi besar ¦ So that their capacitance becomes large
- Supaya $\beta$-nya menjadi tak hingga ¦ So that their $\beta$ becomes infinite
- Supaya tidak memerlukan catu daya ¦ So that no supply is needed
^ Beda suhu 1 K setara dengan 2 mV pada $V_{BE}$, yang mengubah arusnya sekitar 8%. ¦ A temperature difference of 1 K is equivalent to 2 mV in $V_{BE}$, which changes the current by about 8%.
? Apa kelebihan utama cermin kaskode? ¦ What is the main benefit of a cascode mirror?
+ Hambatan keluarannya jauh lebih besar ¦ Its output resistance is far larger
- Tegangan keluaran terkecilnya lebih rendah ¦ Its smallest output voltage is lower
- Transistor yang diperlukan lebih sedikit ¦ It needs fewer transistors
- Ia tidak memerlukan arus acuan ¦ It needs no reference current
^ Transistor bawahnya hampir tidak merasakan perubahan tegangan keluaran, karena ditahan oleh transistor atas. ¦ The lower transistor hardly feels changes in the output voltage, because the upper one holds it.
? Sebuah cermin Widlar membuat 10 µA dari 1 mA. Berapa tegangan di resistor emitornya, $I_oR_E$? ¦ A Widlar mirror makes 10 µA from 1 mA. What is the voltage across its emitter resistor, $I_oR_E$?
+ 119 mV
- 26 mV
- 700 mV
- 1 V
^ $V_t\ln\frac{I_{ref}}{I_o}=25.85\ln100=119$ mV. ¦ $V_t\ln\frac{I_{ref}}{I_o}=25.85\ln100=119$ mV.
? Luas Q2 dibuat tiga kali luas Q1. Berapa arus keluaran cerminnya? ¦ Q2 is given three times the area of Q1. What is the output current of the mirror?
+ Tiga kali acuannya ¦ Three times the reference
- Sepertiga acuannya ¦ A third of the reference
- Sama dengan acuannya ¦ Equal to the reference
- Sembilan kali acuannya ¦ Nine times the reference
^ $I_S$ sebanding dengan luas emitornya, dan $V_{BE}$ keduanya sama. ¦ $I_S$ is proportional to the emitter area, and both share the same $V_{BE}$.
? Overdrive $V_{ov}$ seperti apa yang dipilih untuk cermin MOS yang teliti? ¦ What overdrive $V_{ov}$ is chosen for an accurate MOS mirror?
+ $V_{ov}$ yang besar ¦ A large $V_{ov}$
- $V_{ov}$ yang kecil ¦ A small $V_{ov}$
- $V_{ov}$ yang nol ¦ A $V_{ov}$ of zero
- $V_{ov}$ yang negatif ¦ A negative $V_{ov}$
^ Galat akibat selisih tegangan ambang adalah $\frac{2\Delta V_T}{V_{ov}}$. ¦ The error from a difference in threshold voltage is $\frac{2\Delta V_T}{V_{ov}}$.
`),
lesson('an-saklar', 'an-tahap', 'FET sebagai saklar ¦ The FET as a switch', 'Bab ini membahas MOSFET sebagai saklar untuk mengambil sampel tegangan dan untuk memindahkan daya, serta pertukaran antara hambatan nyala dan muatan gerbangnya. ¦ This chapter covers the MOSFET as a switch for sampling a voltage and for switching power, and the trade-off between its on-resistance and its gate charge.', String.raw`
. Sampai sekarang [MOSFET](#/electronics/lessons/dv-mosfet) dipakai sebagai sumber arus yang dikendalikan tegangan. Ada kegunaan lain yang sama pentingnya. MOSFET yang gerbangnya diberi tegangan tinggi adalah hambatan yang kecil, dan MOSFET yang gerbangnya di 0 V hampir terbuka. Jadi ia adalah saklar yang dikendalikan sinyal, dan bisa berpindah jutaan kali setiap detik. ¦ So far the [MOSFET](#/electronics/lessons/dv-mosfet) has served as a current source controlled by a voltage. It has another use that is just as important. A MOSFET with a high voltage on its gate is a small resistance, and one with its gate at 0 V is nearly open. It is a switch controlled by a signal, able to switch millions of times a second.
. Saklar ini tidak sempurna. Ada tiga kekurangan yang harus dihitung. ¦ The switch is not perfect. Three flaws have to be taken into account.
: Hambatan nyala $R_{on}$ ¦ On-resistance $R_{on}$ :: hambatan di antara drain dan source saat transistornya menyala penuh. Untuk tegangan drain yang kecil, $R_{on}=\frac1{k(V_G-v-V_T)}$, dengan $k=\mu C_{ox}\frac WL$, $V_G$ tegangan gerbang, dan $v$ tegangan sinyal yang dilewatkan. ¦ the resistance between drain and source when the transistor is fully on. For a small drain voltage, $R_{on}=\frac1{k(V_G-v-V_T)}$, with $k=\mu C_{ox}\frac WL$, $V_G$ the gate voltage and $v$ the voltage of the signal being passed.
: Injeksi muatan ¦ Charge injection :: muatan kanal yang terlempar ke rangkaian di sekitarnya saat saklarnya dimatikan. ¦ channel charge that is thrown onto the surrounding circuit when the switch is turned off.
: Arus bocor ¦ Leakage current :: arus kecil yang tetap mengalir saat saklarnya mati. ¦ the small current that still flows when the switch is off.
# Mengambil dan menahan sampel ¦ Sampling and holding
. Pengubah analog ke digital memerlukan waktu untuk mengubah sebuah tegangan menjadi bilangan. Selama itu tegangannya tidak boleh berubah. Rangkaian berikut mengambil nilai sesaat sinyalnya dan menyimpannya di kapasitor. ¦ An analogue-to-digital converter needs time to turn a voltage into a number. During that time the voltage must not change. The following circuit takes the momentary value of the signal and stores it on a capacitor.
: Sample and hold ¦ Sample and hold :: rangkaian yang bergantian mengikuti sinyal (sample) dan menahan nilai terakhirnya (hold). ¦ a circuit that alternately follows a signal (sample) and keeps its last value (hold).
: LSB ¦ LSB :: least significant bit, yaitu langkah terkecil sebuah pengubah $n$ bit. Untuk rentang penuh $V_{FS}$ besarnya $\frac{V_{FS}}{2^n}$. ¦ least significant bit, the smallest step of an $n$-bit converter. For a full scale of $V_{FS}$ it is $\frac{V_{FS}}{2^n}$.
@ skema/anSampel Saklar NMOS mengisi $C_H$ selama sinyal clock $\phi$ tinggi. Setelah saklarnya mati, sebuah pengikut membaca tegangan yang tertinggal tanpa mengosongkan kapasitornya. ¦ An NMOS switch charges $C_H$ while the clock signal $\phi$ is high. Once the switch is off, a follower reads the remaining voltage without discharging the capacitor.
. Kapasitornya diisi lewat $R_{on}$, sehingga tegangannya mendekati sinyal secara eksponensial. Berapa lama kita harus menunggu? ¦ The capacitor is charged through $R_{on}$, so its voltage approaches the signal exponentially. How long do we have to wait?
{! Supaya galat pengisiannya kurang dari setengah LSB pada resolusi $n$ bit, waktu sampelnya paling sedikit $(n+1)R_{on}C_H\ln2$. ¦ To keep the settling error below half an LSB at a resolution of $n$ bits, the sampling time must be at least $(n+1)R_{on}C_H\ln2$.
. **Asumsi:** ini kasus terburuk, yaitu tegangannya harus melompat sebesar rentang penuh $V_{FS}$. Hambatan $R_{on}$ dianggap tetap selama pengisian. ¦ **Assumption:** this is the worst case, in which the voltage must jump by the full scale $V_{FS}$. The resistance $R_{on}$ is taken as constant while charging.
. **Langkah 1: sisa galatnya.** Setelah waktu $t$, selisihnya terhadap sinyal tinggal $V_{FS}e^{-t/(R_{on}C_H)}$. ¦ **Step 1: the remaining error.** After a time $t$, the difference from the signal is $V_{FS}e^{-t/(R_{on}C_H)}$.
. **Langkah 2: syaratnya.** Sisa itu harus paling besar $\frac12\frac{V_{FS}}{2^n}=V_{FS}2^{-(n+1)}$. Ambil logaritma kedua ruas. $\blacksquare$ ¦ **Step 2: the condition.** That remainder must be at most $\frac12\frac{V_{FS}}{2^n}=V_{FS}2^{-(n+1)}$. Take the logarithm of both sides. $\blacksquare$
. **Artinya.** Setiap bit tambahan memerlukan $\ln2=0.69$ konstanta waktu lagi. ¦ **What it means.** Every additional bit takes another $\ln2=0.69$ time constants.
. **Batas berlakunya:** $R_{on}$ membesar kalau tegangan sinyalnya mendekati $V_G-V_T$. Di sana saklarnya hampir mati, dan pengisiannya tidak pernah selesai. ¦ **Where it stops:** $R_{on}$ grows as the signal voltage nears $V_G-V_T$. There the switch is almost off, and charging never finishes.
}
{= Sebuah pengubah 12 bit dengan rentang penuh 4 V memakai $R_{on}=100$ Ω dan $C_H=1$ nF. Berapa waktu sampelnya? Setelah itu arus bocor 1 nA mengosongkan kapasitornya selama 1 ms. Apakah hasilnya masih teliti? ¦ A 12-bit converter with a 4 V full scale uses $R_{on}=100$ Ω and $C_H=1$ nF. What sampling time does it need? Afterwards a leakage current of 1 nA discharges the capacitor for 1 ms. Is the result still accurate?
. **Waktu sampelnya.** Konstanta waktunya 100 ns, sehingga $13\ln2\cdot100\ \text{ns}=0.90$ µs. ¦ **The sampling time.** The time constant is 100 ns, so $13\ln2\cdot100\ \text{ns}=0.90$ µs.
. **Penurunan selama menahan.** $\Delta V=\frac{It}{C_H}=\frac{10^{-9}\cdot10^{-3}}{10^{-9}}=1$ mV. Satu LSB adalah $\frac4{4096}=0.98$ mV. ¦ **The droop while holding.** $\Delta V=\frac{It}{C_H}=\frac{10^{-9}\cdot10^{-3}}{10^{-9}}=1$ mV. One LSB is $\frac4{4096}=0.98$ mV.
. **Kesimpulannya.** Tegangannya sudah turun satu LSB, sehingga tidak teliti lagi. Supaya galatnya kurang dari setengah LSB, tegangannya harus dibaca dalam setengah milidetik. ¦ **The conclusion.** The voltage has dropped by one LSB, so it is no longer accurate. To keep the error below half an LSB it must be read within half a millisecond.
}
& an-tahan Masukan (garis putus-putus) dan tegangan di kapasitor. Geser hambatan nyalanya dan perhatikan kapan tegangan kapasitor tidak sempat mengejar masukannya. ¦ The input (dashed) and the voltage on the capacitor. Slide the on-resistance and see when the capacitor voltage fails to catch up with the input.
# Injeksi muatan ¦ Charge injection
. Selama menyala, kanal transistornya menyimpan muatan $Q=WLC_{ox}V_{ov}$. Saat saklarnya dimatikan, muatan itu harus pergi. Kira-kira separuhnya masuk ke sumber sinyal dan separuhnya ke $C_H$, sehingga tegangannya bergeser sebesar $\Delta V=-\frac{Q}{2C_H}$. ¦ While on, the channel of the transistor holds a charge $Q=WLC_{ox}V_{ov}$. When the switch turns off, that charge has to leave. Roughly half goes to the signal source and half to $C_H$, shifting its voltage by $\Delta V=-\frac{Q}{2C_H}$.
. Contohnya saklar 10 µm × 0.5 µm dengan $C_{ox}=5$ fF/µm² dan $V_{ov}=1.5$ V. Muatan kanalnya 37.5 fC, dan sekitar 19 fC masuk ke $C_H$. Untuk $C_H=1$ pF itu pergeseran 19 mV. ¦ An example is a switch of 10 µm × 0.5 µm with $C_{ox}=5$ fF/µm² and $V_{ov}=1.5$ V. Its channel charge is 37.5 fC, of which about 19 fC goes onto $C_H$. For $C_H=1$ pF that is a shift of 19 mV.
. Bisakah kita memakai saklar yang lebih lebar supaya lebih cepat? Hambatannya sebanding dengan $\frac1W$, tetapi muatannya sebanding dengan $W$. Hasil kalinya, $R_{on}Q=\frac{L^2}\mu$, tidak bergantung pada lebarnya. Jadi saklar yang lebih cepat pasti melempar muatan yang lebih banyak. ¦ Can we use a wider switch to make it faster? Its resistance goes as $\frac1W$, but its charge goes as $W$. The product, $R_{on}Q=\frac{L^2}\mu$, does not depend on the width. So a faster switch necessarily throws more charge.
# Saklar daya ¦ Power switches
. Di pengubah daya, transistor menyambungkan dan memutuskan arus beberapa ampere ratusan ribu kali setiap detik. Yang dihitung di sini adalah panasnya. ¦ In a power converter, a transistor connects and disconnects currents of several amperes hundreds of thousands of times a second. What counts here is its heat.
: Rugi hantar ¦ Conduction loss :: panas $I^2R_{on}$ selama saklarnya menyala, dengan $I$ nilai RMS arusnya. ¦ the heat $I^2R_{on}$ while the switch is on, with $I$ the RMS value of its current.
: Muatan gerbang $Q_g$ ¦ Gate charge $Q_g$ :: muatan yang harus dimasukkan ke gerbang untuk menyalakan saklarnya. ¦ the charge that must be put into the gate to turn the switch on.
: Rugi gerbang ¦ Gate loss :: daya $Q_gV_Gf$ untuk mengisi dan mengosongkan gerbang $f$ kali setiap detik pada tegangan $V_G$. ¦ the power $Q_gV_Gf$ needed to charge and discharge the gate $f$ times a second at a voltage $V_G$.
. Transistor yang lebih lebar punya $R_{on}$ yang lebih kecil dan $Q_g$ yang lebih besar. Hasil kali $F=R_{on}Q_g$ hampir tetap untuk satu teknologi dan dipakai sebagai ukuran mutunya. ¦ A wider transistor has a smaller $R_{on}$ and a larger $Q_g$. The product $F=R_{on}Q_g$ is nearly constant for one technology and serves as a measure of its quality.
{! Jumlah rugi hantar dan rugi gerbang paling kecil sebesar $2I\sqrt{FV_Gf}$, dan tercapai saat keduanya sama besar. ¦ The sum of conduction loss and gate loss is at least $2I\sqrt{FV_Gf}$, reached when the two are equal.
. **Asumsi:** hanya kedua rugi itu yang ada, $F$ tetap, dan transistornya boleh dibuat selebar apa pun. ¦ **Assumption:** only those two losses exist, $F$ is constant, and the transistor may be made of any width.
. **Langkah 1: tulis dalam satu peubah.** Dengan $R_{on}=\frac F{Q_g}$ ruginya $P=\frac{I^2F}{Q_g}+Q_gV_Gf$. ¦ **Step 1: write it in one variable.** With $R_{on}=\frac F{Q_g}$ the loss is $P=\frac{I^2F}{Q_g}+Q_gV_Gf$.
. **Langkah 2: pakai ketaksamaan rata-rata.** Untuk bilangan positif, $a+b\ge2\sqrt{ab}$, dan sama kalau $a=b$. Hasil kali kedua suku di atas $I^2FV_Gf$, yang tidak bergantung pada $Q_g$. Jadi $P\ge2I\sqrt{FV_Gf}$. ¦ **Step 2: use the inequality of means.** For positive numbers, $a+b\ge2\sqrt{ab}$, with equality when $a=b$. The product of the two terms above is $I^2FV_Gf$, which does not depend on $Q_g$. So $P\ge2I\sqrt{FV_Gf}$.
. **Langkah 3: ukuran terbaiknya.** Kedua suku sama saat $Q_g=I\sqrt{\frac F{V_Gf}}$. $\blacksquare$ ¦ **Step 3: the best size.** The two terms are equal at $Q_g=I\sqrt{\frac F{V_Gf}}$. $\blacksquare$
. **Artinya.** Transistor dengan $R_{on}$ yang paling kecil belum tentu yang terbaik. Pada frekuensi tinggi muatan gerbangnya bisa merugikan lebih banyak daripada hambatannya. ¦ **What it means.** The transistor with the smallest $R_{on}$ is not necessarily the best. At high frequency its gate charge may cost more than its resistance.
. **Batas berlakunya:** selama berpindah, tegangan dan arusnya sempat besar bersamaan. Ini menambah rugi $\frac12VI(t_r+t_f)f$, dengan $t_r$ dan $t_f$ lama kedua perpindahannya. Bagian ini sering yang terbesar. ¦ **Where it stops:** during a transition, voltage and current are large at the same time. That adds a loss of $\frac12VI(t_r+t_f)f$, with $t_r$ and $t_f$ the durations of the two transitions. This part is often the largest.
}
{= Sebuah konverter bekerja dengan 12 V, arus 10 A, dan frekuensi 500 kHz. Gerbangnya digerakkan dengan 10 V, dan teknologinya punya $F=40$ mΩ·nC. Transistor seperti apa yang terbaik, dan berapa ruginya? ¦ A converter works with 12 V, a current of 10 A and a frequency of 500 kHz. Its gates are driven with 10 V, and the technology has $F=40$ mΩ·nC. Which transistor is best, and what is its loss?
. **Ukuran terbaiknya.** $Q_g=10\sqrt{\frac{4\cdot10^{-11}}{10\cdot5\cdot10^5}}=28$ nC, sehingga $R_{on}=\frac{40}{28}=1.4$ mΩ. ¦ **The best size.** $Q_g=10\sqrt{\frac{4\cdot10^{-11}}{10\cdot5\cdot10^5}}=28$ nC, so $R_{on}=\frac{40}{28}=1.4$ mΩ.
. **Ruginya.** Setiap bagian 0.141 W, dan jumlahnya 0.28 W. ¦ **The loss.** Each part is 0.141 W, and together they are 0.28 W.
. **Rugi perpindahannya.** Kalau setiap perpindahan memerlukan 10 ns, tambahannya $\frac12\cdot12\cdot10\cdot20\,\text n\cdot5\cdot10^5=0.6$ W. Itu dua kali lebih besar daripada kedua rugi yang lain. Jadi penggerak gerbang yang kuat, yang mempercepat perpindahannya, lebih penting daripada $R_{on}$ yang lebih kecil. ¦ **The switching loss.** If each transition takes 10 ns, that adds $\frac12\cdot12\cdot10\cdot20\,\text n\cdot5\cdot10^5=0.6$ W. This is twice the other two losses. So a strong gate driver, which speeds up the transitions, matters more than a smaller $R_{on}$.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula | Dipengaruhi lebar $W$ ¦ Effect of the width $W$ |
| Hambatan nyala ¦ On-resistance | $\frac1{k(V_G-v-V_T)}$ | sebanding dengan $\frac1W$ ¦ goes as $\frac1W$ |
| Muatan kanal ¦ Channel charge | $WLC_{ox}V_{ov}$ | sebanding dengan $W$ ¦ goes as $W$ |
| Waktu sampel ¦ Sampling time | $(n+1)R_{on}C_H\ln2$ | sebanding dengan $\frac1W$ ¦ goes as $\frac1W$ |
| Rugi daya terkecil ¦ Smallest power loss | $2I\sqrt{FV_Gf}$ | tercapai di satu lebar tertentu ¦ reached at one particular width |
# Tantangan ¦ Challenges
{ Sebuah **gerbang transmisi** adalah NMOS dan PMOS yang dipasang sejajar, dengan gerbang NMOS di $V_{DD}$ dan gerbang PMOS di 0. Keduanya punya $k$ dan $|V_T|$ yang sama. Tunjukkan bahwa hambatan nyalanya **tidak bergantung** pada tegangan sinyal $v$ selama keduanya menyala. ¦ A **transmission gate** is an NMOS and a PMOS in parallel, with the NMOS gate at $V_{DD}$ and the PMOS gate at 0. Both have the same $k$ and $|V_T|$. Show that its on-resistance does **not depend** on the signal voltage $v$ while both conduct.
. **Langkah 1.** Konduktansi keduanya dijumlahkan. NMOS punya overdrive $V_{DD}-v-V_T$, dan PMOS punya $v-V_T$. ¦ **Step 1.** The conductances add. The NMOS has an overdrive of $V_{DD}-v-V_T$, and the PMOS of $v-V_T$.
. **Langkah 2.** $G=k(V_{DD}-v-V_T)+k(v-V_T)=k(V_{DD}-2V_T)$. Tegangan $v$ hilang. $\blacksquare$ ¦ **Step 2.** $G=k(V_{DD}-v-V_T)+k(v-V_T)=k(V_{DD}-2V_T)$. The voltage $v$ drops out. $\blacksquare$
. **Di dekat kedua ujung** hanya satu transistor yang menyala, tetapi di sana overdrive transistor itu paling besar. ¦ **Near either end** only one transistor conducts, but there its overdrive is at its largest.
. **Batasnya.** Efek badan membuat $V_T$ berubah dengan $v$, sehingga hambatannya tidak persis tetap. Kalau $V_{DD}<2V_T$, ada rentang di tengah saat keduanya mati. ¦ **The limits.** The body effect makes $V_T$ change with $v$, so the resistance is not exactly constant. If $V_{DD}<2V_T$, there is a range in the middle where both are off.
}
{ Saat MOSFET daya dinyalakan, tegangan gerbangnya naik, lalu **berhenti** di tengah jalan selama beberapa nanodetik sebelum naik lagi. Bagian yang datar ini disebut dataran Miller. Jelaskan sebabnya, dan hitung lamanya untuk muatan $Q_{gd}=10$ nC dan arus penggerak 1 A. ¦ When a power MOSFET is turned on, its gate voltage rises, then **stops** halfway for several nanoseconds before rising again. This flat part is called the Miller plateau. Explain it, and find its length for a charge $Q_{gd}=10$ nC and a drive current of 1 A.
. **Langkah 1: mengapa berhenti.** Sebelum drain mulai turun, transistornya sudah mengalirkan seluruh arus beban $I$. Selama drainnya turun, arus itu tidak berubah, sehingga $V_{GS}$ harus tetap di $V_T+V_{ov}(I)$. ¦ **Step 1: why it stops.** Before the drain starts to fall, the transistor already carries the full load current $I$. While the drain falls, that current does not change, so $V_{GS}$ must stay at $V_T+V_{ov}(I)$.
. **Langkah 2: ke mana arus penggeraknya.** Karena $V_{GS}$ tetap, $C_{gs}$ tidak menarik arus. Semua arus $I_G$ masuk ke $C_{gd}$, sehingga $\frac{dV_D}{dt}=-\frac{I_G}{C_{gd}}$. ¦ **Step 2: where the drive current goes.** Since $V_{GS}$ is constant, $C_{gs}$ draws no current. All of $I_G$ goes into $C_{gd}$, so $\frac{dV_D}{dt}=-\frac{I_G}{C_{gd}}$.
. **Langkah 3: lamanya.** $\frac{Q_{gd}}{I_G}=\frac{10\ \text{nC}}{1\ \text A}=10$ ns. Selama dataran inilah rugi perpindahannya terjadi, karena tegangan dan arusnya sama-sama besar. ¦ **Step 3: its length.** $\frac{Q_{gd}}{I_G}=\frac{10\ \text{nC}}{1\ \text A}=10$ ns. The switching loss occurs during this plateau, because voltage and current are both large.
}
{ Sebuah multiplekser 8 kanal memilih satu dari delapan sinyal. Setiap saklarnya punya $R_{on}=100$ Ω dan menambah 5 pF ke keluaran bersama. Hambatan sumbernya 1 kΩ. Berapa kapasitansi yang harus digerakkan, dan berapa lama setelah pindah kanal sampai keluarannya teliti pada 16 bit? ¦ An 8-channel multiplexer selects one of eight signals. Each of its switches has $R_{on}=100$ Ω and adds 5 pF to the shared output. The source resistance is 1 kΩ. What capacitance must be driven, and how long after a channel change is the output accurate to 16 bits?
. **Langkah 1: kapasitansinya.** Semua saklar tersambung ke keluaran, juga yang mati. Jadi kapasitansinya $8\cdot5=40$ pF. ¦ **Step 1: the capacitance.** All switches are connected to the output, including those that are off. So the capacitance is $8\cdot5=40$ pF.
. **Langkah 2: waktunya.** $\tau=1.1\ \text{k}\Omega\cdot40\ \text{pF}=44$ ns, sehingga diperlukan $17\ln2\cdot44=0.52$ µs. ¦ **Step 2: the time.** $\tau=1.1\ \text{k}\Omega\cdot40\ \text{pF}=44$ ns, so $17\ln2\cdot44=0.52$ µs is needed.
. **Cara lain.** Saklarnya bisa disusun sebagai pohon biner: empat pasang, lalu dua, lalu satu. Setiap simpul lalu hanya punya beberapa saklar, tetapi tiga $R_{on}$ terpasang seri di jalur sinyalnya. ¦ **Another way.** The switches can be arranged as a binary tree: four pairs, then two, then one. Each node then has only a few switches, but three $R_{on}$ lie in series in the signal path.
}
? Resolusi sebuah pengubah dinaikkan satu bit. Berapa waktu sampel yang harus ditambahkan? ¦ The resolution of a converter is raised by one bit. How much sampling time must be added?
+ $0.69RC$
- $RC/2$
- $2RC$
- Nol ¦ Zero
^ Setiap bit tambahan memerlukan galat yang separuhnya, dan itu tercapai dalam $RC\ln2$. ¦ Each extra bit requires half the error, which is reached in $RC\ln2$.
? Sebuah saklar dibuat dua kali lebih lebar. Apa yang terjadi dengan muatan yang dilemparnya saat dimatikan? ¦ A switch is made twice as wide. What happens to the charge it throws when it is turned off?
+ Muatannya menjadi dua kali ¦ The charge doubles
- Muatannya menjadi separuh ¦ The charge halves
- Muatannya tidak berubah ¦ The charge does not change
- Muatannya menjadi empat kali ¦ The charge becomes four times larger
^ $Q=WLC_{ox}V_{ov}$ sebanding dengan $W$. ¦ $Q=WLC_{ox}V_{ov}$ is proportional to $W$.
? Mengapa satu NMOS saja buruk untuk meneruskan tegangan yang mendekati $V_{DD}$? ¦ Why is an NMOS alone poor at passing voltages close to $V_{DD}$?
+ Karena overdrive-nya, $V_{GS}-V_T$, habis ¦ Because its overdrive, $V_{GS}-V_T$, runs out
- Karena mobilitas elektronnya turun menjadi nol ¦ Because its electron mobility drops to zero
- Karena dioda badannya menyala ¦ Because its body diode turns on
- Karena oksida gerbangnya jebol ¦ Because its gate oxide breaks down
^ Source-nya ikut naik bersama sinyalnya, sehingga transistornya berhenti menghantar di $V_{DD}-V_T$. ¦ Its source rises along with the signal, so the transistor stops conducting at $V_{DD}-V_T$.
? Kapasitor penahan $C_H$ dibuat sepuluh kali lebih besar. Apa yang menjadi **lebih buruk**? ¦ The hold capacitor $C_H$ is made ten times larger. What becomes **worse**?
+ Waktu sampelnya ¦ The sampling time
- Penurunan tegangan akibat arus bocor ¦ The droop caused by leakage
- Galat akibat injeksi muatan ¦ The error from charge injection
- Derau termalnya ¦ Its thermal noise
^ Waktu sampelnya sebanding dengan $R_{on}C_H$. Ketiga hal yang lain membaik dengan kapasitor yang lebih besar. ¦ The sampling time goes as $R_{on}C_H$. The other three improve with a larger capacitor.
? Sebuah transistor daya dipilih pada ukuran terbaiknya. Bagaimana perbandingan rugi hantar dan rugi gerbangnya? ¦ A power transistor is chosen at its best size. How do its conduction loss and gate loss compare?
+ Keduanya sama besar ¦ The two are equal
- Rugi hantarnya dua kali rugi gerbang ¦ The conduction loss is twice the gate loss
- Rugi hantarnya nol ¦ The conduction loss is zero
- Rugi hantarnya sepuluh kali rugi gerbang ¦ The conduction loss is ten times the gate loss
^ Hasil kali kedua rugi itu tetap, sehingga jumlahnya paling kecil saat keduanya sama. ¦ The product of the two losses is fixed, so their sum is smallest when they are equal.
? Frekuensi sebuah konverter dinaikkan empat kali, dan transistornya dipilih ulang. Apa yang terjadi dengan jumlah rugi hantar dan rugi gerbang terkecilnya? ¦ The frequency of a converter is raised fourfold, and its transistor is chosen anew. What happens to the smallest sum of conduction and gate loss?
+ Jumlahnya menjadi dua kali ¦ The sum doubles
- Jumlahnya menjadi empat kali ¦ The sum becomes four times larger
- Jumlahnya tidak berubah ¦ The sum does not change
- Jumlahnya menjadi separuh ¦ The sum halves
^ $2I\sqrt{FV_Gf}$ sebanding dengan $\sqrt f$. ¦ $2I\sqrt{FV_Gf}$ goes as $\sqrt f$.
`),
lesson('an-opamp', 'an-tahap', 'Op-amp nyata ¦ Real op-amps', 'Bab ini menghitung akibat ketidaksempurnaan op-amp sungguhan, yaitu penguatan yang terbatas, offset, arus bias, dan kecepatan, lalu menyusunnya menjadi anggaran galat. ¦ This chapter computes the effects of the imperfections of real op-amps, which are finite gain, offset, bias current and speed, then combines them into an error budget.', String.raw`
. Rangkaian dengan [op-amp](#/circuits/lessons/op-amp) biasanya dihitung dengan dua aturan. Umpan balik membuat kedua masukannya sama, $v_+=v_-$, dan tidak ada arus yang masuk ke masukannya. Dengan dua aturan itu, penguatan rangkaiannya hanya ditentukan oleh resistornya. ¦ Circuits with an [op-amp](#/circuits/lessons/op-amp) are usually worked out with two rules. Feedback makes both inputs equal, $v_+=v_-$, and no current flows into the inputs. With those two rules, the gain of the circuit is set by its resistors alone.
. Op-amp sungguhan sedikit menyimpang dari keduanya. Bab ini menghitung seberapa besar akibatnya di keluaran, supaya kita bisa memutuskan apakah sebuah op-amp cukup baik untuk suatu rancangan. ¦ A real op-amp departs slightly from both. This chapter computes how large the effect at the output is, so that we can decide whether an op-amp is good enough for a design.
: Penguatan loop terbuka $A_0$ ¦ Open-loop gain $A_0$ :: penguatan op-amp itu sendiri pada frekuensi rendah, tanpa umpan balik. Op-amp ideal punya $A_0$ tak hingga. ¦ the gain of the op-amp itself at low frequency, without feedback. An ideal op-amp has infinite $A_0$.
: Tegangan offset $V_{OS}$ ¦ Offset voltage $V_{OS}$ :: tegangan kecil yang harus dipasang di antara kedua masukan supaya keluarannya tepat nol. Asalnya adalah kedua transistor masukan yang tidak persis sama. ¦ the small voltage that must be applied between the inputs to make the output exactly zero. It comes from input transistors that are not exactly alike.
: Arus bias $I_B$ ¦ Bias current $I_B$ :: arus tetap yang masuk ke setiap masukan, misalnya arus basis transistor masukannya. Selisih arus kedua masukan disebut **arus offset** $I_{OS}$. ¦ the constant current that flows into each input, for example the base current of its input transistors. The difference between the currents of the two inputs is called the **offset current** $I_{OS}$.
: Frekuensi penguatan satu $f_u$ ¦ Unity-gain frequency $f_u$ :: frekuensi saat penguatan loop terbukanya sudah turun menjadi 1. Di bawahnya penguatan itu kira-kira $\frac{f_u}f$. ¦ the frequency at which the open-loop gain has dropped to 1. Below it that gain is roughly $\frac{f_u}f$.
: Laju ayunan $SR$ ¦ Slew rate $SR$ :: laju perubahan tegangan keluaran yang paling cepat, dalam volt per mikrodetik. ¦ the fastest rate of change of the output voltage, in volts per microsecond.
| Besaran ¦ Quantity | Op-amp murah ¦ Cheap op-amp | Op-amp presisi ¦ Precision op-amp | Masukan FET ¦ FET input |
| $V_{OS}$ | 2 mV | 25 µV | 1 mV |
| $I_B$ | 50 nA | 1 nA | 10 pA |
| $A_0$ | $10^5$ | $10^7$ | $10^5$ |
| $f_u$ | 1 MHz | 1 MHz | 10 MHz |
. Angka di tabel adalah nilai khas setiap golongan, bukan nilai satu produk tertentu. Untuk rancangan yang sebenarnya, pakai angka di lembar data komponennya. ¦ The figures in the table are typical of each group, not of one particular product. For an actual design, use the figures in the data sheet of the component.
# Penguatan derau ¦ Noise gain
. Semua ketidaksempurnaan tadi bisa ditulis sebagai sebuah tegangan kecil $e$ di masukan $+$. Kalau kita tahu berapa kali tegangan itu dikuatkan, semua galatnya bisa dihitung dengan cara yang sama. ¦ All the imperfections above can be written as a small voltage $e$ at the $+$ input. If we know how many times that voltage is amplified, all errors can be computed in the same way.
: Penguatan derau $G_n$ ¦ Noise gain $G_n$ :: penguatan dari masukan $+$ op-amp ke keluaran, $G_n=1+\frac{R_2}{R_1}$, dengan $R_2$ resistor umpan balik dan $R_1$ resistor dari masukan $-$ ke ground atau ke sumber sinyal. ¦ the gain from the $+$ input of the op-amp to the output, $G_n=1+\frac{R_2}{R_1}$, with $R_2$ the feedback resistor and $R_1$ the resistor from the $-$ input to ground or to the signal source.
{! Pada penguat membalik maupun tak membalik, galat setara $e$ di masukan $+$ muncul di keluaran sebagai $e\,G_n$. Penguatan yang terbatas, $A$, membuat penguatan rangkaiannya terlalu kecil sebesar bagian $\frac{G_n/A}{1+G_n/A}$. ¦ In inverting and non-inverting amplifiers alike, an error equivalent to $e$ at the $+$ input appears at the output as $e\,G_n$. A finite gain $A$ makes the gain of the circuit too small by a fraction $\frac{G_n/A}{1+G_n/A}$.
. **Asumsi:** op-ampnya linear dengan penguatan $A$, dan tidak ada arus masukan. ¦ **Assumption:** the op-amp is linear with gain $A$, and draws no input current.
. **Langkah 1: matikan sinyalnya.** Pada kedua rangkaian, $R_1$ lalu tersambung ke ground. Jadi untuk galatnya, keduanya adalah rangkaian yang **sama**. ¦ **Step 1: turn off the signal.** In both circuits $R_1$ then goes to ground. So as far as the error is concerned, they are the **same** circuit.
. **Langkah 2: hitung keluarannya.** Masukan $-$ mendapat bagian $\frac{v_o}{G_n}$ dari keluarannya lewat pembagi tegangan. Maka $v_o=A\left(e-\frac{v_o}{G_n}\right)$, dan $v_o=\frac{G_ne}{1+G_n/A}$. ¦ **Step 2: compute the output.** The $-$ input receives a share $\frac{v_o}{G_n}$ of the output through the voltage divider. So $v_o=A\left(e-\frac{v_o}{G_n}\right)$, and $v_o=\frac{G_ne}{1+G_n/A}$.
. **Langkah 3: penguatan yang terbatas.** Faktor $\frac1{1+G_n/A}$ yang sama juga mengalikan sinyalnya pada kedua rangkaian. Kekurangannya dari 1 adalah $\frac{G_n/A}{1+G_n/A}$. $\blacksquare$ ¦ **Step 3: the finite gain.** The same factor $\frac1{1+G_n/A}$ also multiplies the signal in both circuits. It falls short of 1 by $\frac{G_n/A}{1+G_n/A}$. $\blacksquare$
. **Artinya.** Yang menentukan ketelitian adalah perbandingan $\frac A{G_n}$, yang disebut **penguatan loop**. Penguatan loop 1000 berarti galat sekitar 0.1%. ¦ **What it means.** Accuracy is set by the ratio $\frac A{G_n}$, called the **loop gain**. A loop gain of 1000 means an error of about 0.1%.
. **Batas berlakunya:** $A$ sudah mulai turun pada beberapa hertz. Galat 0.01% untuk tegangan tetap bisa menjadi 1% pada 1 kHz. ¦ **Where it stops:** $A$ already starts to fall at a few hertz. An error of 0.01% for a constant voltage can be 1% at 1 kHz.
}
{= Sebuah op-amp murah dengan $A_0=10^5$ dan $V_{OS}=2$ mV dipakai untuk penguatan 1000. Berapa galat penguatannya, dan berapa offset di keluarannya? ¦ A cheap op-amp with $A_0=10^5$ and $V_{OS}=2$ mV is used for a gain of 1000. What is the gain error, and how large is the offset at the output?
. **Penguatannya.** $\frac{G_n}{A_0}=\frac{1000}{10^5}=1\%$, sehingga penguatan yang sebenarnya sekitar 990. ¦ **The gain.** $\frac{G_n}{A_0}=\frac{1000}{10^5}=1\%$, so the actual gain is about 990.
. **Offsetnya.** $1000\cdot2$ mV $=2$ V. ¦ **The offset.** $1000\cdot2$ mV $=2$ V.
. **Artinya.** Termokopel, yaitu sensor suhu dari dua logam, memberi sinyal sekitar 1 mV. Dengan op-amp ini offsetnya dua kali lebih besar daripada sinyal itu. ¦ **What it means.** A thermocouple, a temperature sensor made of two metals, gives a signal of about 1 mV. With this op-amp the offset is twice as large as that signal.
}
# Akibat arus bias ¦ The effect of bias current
. Arus bias mengalir lewat resistor di sekitar op-amp dan menimbulkan tegangan di sana. Kalau arus kedua masukannya sama, akibatnya bisa dihilangkan dengan satu resistor tambahan. ¦ Bias current flows through the resistors around the op-amp and creates a voltage across them. If both inputs draw the same current, one extra resistor can cancel the effect.
{! Resistor $R_3=R_1\parallel R_2$ yang dipasang seri dengan masukan $+$ menghilangkan akibat arus bias yang sama di kedua masukan. Yang tersisa di keluaran adalah $R_2I_{OS}$. ¦ A resistor $R_3=R_1\parallel R_2$ in series with the $+$ input cancels the effect of equal bias currents in both inputs. What remains at the output is $R_2I_{OS}$.
. **Asumsi:** arus tetap $I_+$ dan $I_-$ masuk ke op-amp yang selain itu ideal, dan sinyalnya dimatikan. ¦ **Assumption:** constant currents $I_+$ and $I_-$ flow into an op-amp that is otherwise ideal, and the signal is turned off.
. **Langkah 1: masukan $+$.** Arus $I_+$ mengalir lewat $R_3$, sehingga $v_+=-I_+R_3$. Umpan balik membuat $v_-$ sama dengan itu. ¦ **Step 1: the $+$ input.** The current $I_+$ flows through $R_3$, so $v_+=-I_+R_3$. Feedback makes $v_-$ equal to that.
. **Langkah 2: hukum arus di masukan $-$.** $\frac{v_o-v_-}{R_2}=I_-+\frac{v_-}{R_1}$, sehingga $v_o=I_-R_2-I_+R_3\left(1+\frac{R_2}{R_1}\right)$. ¦ **Step 2: the current law at the $-$ input.** $\frac{v_o-v_-}{R_2}=I_-+\frac{v_-}{R_1}$, so $v_o=I_-R_2-I_+R_3\left(1+\frac{R_2}{R_1}\right)$.
. **Langkah 3: pilih $R_3$.** Dengan $R_3=\frac{R_1R_2}{R_1+R_2}$ suku kedua menjadi $I_+R_2$. Yang tersisa $(I_--I_+)R_2$, yang besarnya $R_2I_{OS}$. $\blacksquare$ ¦ **Step 3: choose $R_3$.** With $R_3=\frac{R_1R_2}{R_1+R_2}$ the second term becomes $I_+R_2$. What remains is $(I_--I_+)R_2$, of size $R_2I_{OS}$. $\blacksquare$
. **Artinya.** Kedua masukan harus melihat hambatan yang sama. Kesalahan yang sama di kedua sisi lalu saling meniadakan. ¦ **What it means.** Both inputs must see the same resistance. Equal errors on the two sides then cancel.
. **Batas berlakunya:** pada op-amp dengan masukan FET, $I_{OS}$ sama kecilnya dengan $I_B$, sehingga tidak ada yang bisa dihilangkan. Di sana $R_3$ hanya menambah derau. ¦ **Where it stops:** in an op-amp with FET inputs $I_{OS}$ is as tiny as $I_B$, so there is nothing to cancel. There $R_3$ only adds noise.
}
# Dua batas kecepatan ¦ Two limits on speed
. Sebuah penguat op-amp punya dua batas kecepatan yang berbeda sebabnya. ¦ An op-amp circuit has two limits on its speed, with different causes.
. **Untuk sinyal yang kecil** batasnya adalah lebar pita. Penguatan loop terbukanya $\frac{f_u}f$, dan rangkaiannya kehilangan ketelitian saat nilai itu sama dengan $G_n$. Jadi lebar pitanya $\frac{f_u}{G_n}$. ¦ **For small signals** the limit is the bandwidth. The open-loop gain is $\frac{f_u}f$, and the circuit loses its accuracy when that equals $G_n$. So the bandwidth is $\frac{f_u}{G_n}$.
. **Untuk sinyal yang besar** batasnya adalah laju ayunan. Sinus beramplitudo $A$ berubah paling cepat saat melewati nol, dengan laju $2\pi fA$. Laju itu tidak boleh melebihi $SR$. Kalau melebihi, keluarannya berubah menjadi segitiga. ¦ **For large signals** the limit is the slew rate. A sine of amplitude $A$ changes fastest as it crosses zero, at a rate of $2\pi fA$. That rate must not exceed $SR$. If it does, the output turns into a triangle.
& an-galat Penguatan loop terbuka dan penguatan rangkaiannya terhadap frekuensi. Geser penguatannya. Jarak di antara kedua garis adalah penguatan loop, yang menentukan ketelitiannya. ¦ The open-loop gain and the gain of the circuit against frequency. Slide the gain. The distance between the two lines is the loop gain, which sets the accuracy.
{= Sebuah op-amp punya $f_u=1$ MHz dan $SR=0.5$ V/µs. Ia dipakai pada penguatan 10 dengan keluaran beramplitudo 10 V. Sampai frekuensi berapa ia bisa dipakai? ¦ An op-amp has $f_u=1$ MHz and $SR=0.5$ V/µs. It is used at a gain of 10 with an output amplitude of 10 V. Up to which frequency can it be used?
. **Lebar pitanya.** $\frac{1\ \text{MHz}}{10}=100$ kHz. ¦ **The bandwidth.** $\frac{1\ \text{MHz}}{10}=100$ kHz.
. **Laju ayunannya.** $f=\frac{SR}{2\pi A}=\frac{5\cdot10^5}{2\pi\cdot10}=8$ kHz. Batas inilah yang lebih ketat. ¦ **The slew rate.** $f=\frac{SR}{2\pi A}=\frac{5\cdot10^5}{2\pi\cdot10}=8$ kHz. This is the stricter limit.
. **Artinya.** Kedua batas itu sama untuk amplitudo 0.8 V. Di atas amplitudo itu laju ayunan yang menentukan. ¦ **What it means.** The two limits are equal at an amplitude of 0.8 V. Above that amplitude the slew rate decides.
}
# Anggaran galat ¦ The error budget
. Untuk membandingkan semua galat, tulis setiap galat sebagai tegangan di masukan, lalu jumlahkan. Daftar seperti ini disebut anggaran galat. ¦ To compare all errors, write each of them as a voltage at the input and add them up. Such a list is called an error budget.
. Contoh berikut untuk penguat dengan penguatan 100, sumber dengan hambatan dalam 10 kΩ, dan sinyal 10 mV. Offset sebuah op-amp juga bergeser dengan suhu. Pergeseran itu disebut drift. ¦ The example below is for an amplifier with a gain of 100, a source with an internal resistance of 10 kΩ, and a signal of 10 mV. The offset of an op-amp also moves with temperature. That movement is called drift.
| Sumber galat ¦ Source of error | Hitungan ¦ Calculation | Di masukan ¦ At the input |
| $V_{OS}$ sebesar 25 µV ¦ $V_{OS}$ of 25 µV | langsung ¦ directly | 25 µV |
| Drift 0.5 µV/K selama 40 K ¦ Drift of 0.5 µV/K over 40 K | $0.5\cdot40$ | 20 µV |
| $I_B$ 1 nA di 10 kΩ ¦ $I_B$ of 1 nA in 10 kΩ | $I_BR_s$ | 10 µV |
| $A_0=10^6$ | $10\ \text{mV}\cdot10^{-4}$ | 1 µV |
| Jumlah ¦ Total | | 56 µV, yaitu 0.56% dari 10 mV ¦ 56 µV, which is 0.56% of 10 mV |
. Anggaran ini menunjukkan apa yang harus diperbaiki lebih dulu, yaitu galat yang paling besar. Di contoh ini op-amp dengan $A_0$ yang lebih besar tidak akan menolong sama sekali. ¦ The budget shows what to improve first, which is the largest error. In this example an op-amp with a larger $A_0$ would not help at all.
# Ringkasan ¦ Summary
| Ketidaksempurnaan ¦ Imperfection | Akibat di keluaran ¦ Effect at the output |
| Offset | $G_nV_{OS}$ |
| Arus bias, dengan $R_3$ ¦ Bias current, with $R_3$ | $R_2I_{OS}$ |
| Penguatan terbatas ¦ Finite gain | galat relatif $\approx\frac{G_n}{A}$ ¦ relative error $\approx\frac{G_n}{A}$ |
| Lebar pita ¦ Bandwidth | $\frac{f_u}{G_n}$ |
| Laju ayunan ¦ Slew rate | $f\le\frac{SR}{2\pi A}$ |
# Tantangan ¦ Challenges
{ Sebuah integrator memakai $R=100$ kΩ di masukannya dan $C=1$ µF sebagai umpan balik. Op-ampnya punya $V_{OS}=2$ mV dan $I_B=50$ nA. Masukannya di ground. Berapa lama sampai keluarannya mencapai batasnya, 12 V? Bagaimana memperbaikinya? ¦ An integrator uses $R=100$ kΩ at its input and $C=1$ µF as feedback. Its op-amp has $V_{OS}=2$ mV and $I_B=50$ nA. The input is grounded. How long until the output reaches its limit of 12 V? How can this be improved?
. **Langkah 1: arus ke kapasitornya.** Offsetnya jatuh di $R$ dan memberi $\frac{2\ \text{mV}}{100\ \text k\Omega}=20$ nA. Ditambah arus bias, dalam keadaan terburuk jumlahnya 70 nA. ¦ **Step 1: the current into the capacitor.** The offset falls across $R$ and gives $\frac{2\ \text{mV}}{100\ \text k\Omega}=20$ nA. With the bias current added, the worst case is 70 nA.
. **Langkah 2: waktunya.** Keluarannya berubah $\frac{70\ \text{nA}}{1\ \mu\text F}=70$ mV setiap detik, sehingga 12 V tercapai dalam 171 detik. ¦ **Step 2: the time.** The output changes by $\frac{70\ \text{nA}}{1\ \mu\text F}=70$ mV every second, so 12 V is reached in 171 seconds.
. **Langkah 3: perbaikannya.** Resistor besar $R_F$ yang sejajar dengan $C$ memberi jalan bagi arus itu. Dengan 10 MΩ keluarannya berhenti di $70\ \text{nA}\cdot10\ \text M\Omega=0.7$ V. Harganya, di bawah $\frac1{2\pi R_FC}=16$ mHz rangkaiannya tidak lagi mengintegralkan. ¦ **Step 3: the improvement.** A large resistor $R_F$ in parallel with $C$ gives that current a path. With 10 MΩ the output stops at $70\ \text{nA}\cdot10\ \text M\Omega=0.7$ V. The price is that below $\frac1{2\pi R_FC}=16$ mHz the circuit no longer integrates.
}
{ Kita memerlukan penguatan 1000 dari op-amp dengan $f_u=1$ MHz. Bandingkan satu tahap dengan tiga tahap yang masing-masing berpenguatan 10. Berapa lebar pita dan offset keluaran keduanya? ¦ We need a gain of 1000 from op-amps with $f_u=1$ MHz. Compare one stage with three stages of gain 10 each. What are their bandwidths and output offsets?
. **Langkah 1: lebar pitanya.** Satu tahap memberi $\frac{1\ \text{MHz}}{1000}=1$ kHz. Setiap tahap berpenguatan 10 punya 100 kHz, dan tiga tahap bersama-sama $100\sqrt{2^{1/3}-1}=51$ kHz. Rumus ini diturunkan di bab [respons frekuensi](#/electronics/lessons/dv-frekuensi). ¦ **Step 1: the bandwidths.** One stage gives $\frac{1\ \text{MHz}}{1000}=1$ kHz. Each stage of gain 10 has 100 kHz, and three together have $100\sqrt{2^{1/3}-1}=51$ kHz. The formula is derived in the chapter on [frequency response](#/electronics/lessons/dv-frekuensi).
. **Langkah 2: offsetnya.** Offset tahap pertama dikuatkan 1000 kali, tahap kedua 100 kali, dan tahap ketiga 10 kali. Jumlahnya paling besar $1110V_{OS}$, hampir sama dengan $1000V_{OS}$ untuk satu tahap. ¦ **Step 2: the offsets.** The offset of the first stage is amplified 1000 times, that of the second 100 times and of the third 10 times. The sum is at most $1110V_{OS}$, almost the same as $1000V_{OS}$ for one stage.
. **Artinya.** Tiga tahap memberi lebar pita sekitar lima puluh kali lebih besar dengan offset yang hampir sama. ¦ **What it means.** Three stages give about fifty times the bandwidth with almost the same offset.
}
{ Penguat membalik dengan penguatan $-1$ dan pengikut tegangan dengan penguatan $+1$ memakai op-amp yang sama. Mengapa lebar pita pengikutnya dua kali lebih besar? ¦ An inverting amplifier with a gain of $-1$ and a voltage follower with a gain of $+1$ use the same op-amp. Why does the follower have twice the bandwidth?
. **Langkah 1.** Lebar pitanya ditentukan oleh penguatan **derau**, bukan penguatan sinyalnya. Pada penguat membalik $R_1=R_2$, sehingga $G_n=1+1=2$. Pada pengikut seluruh keluarannya kembali ke masukan, sehingga $G_n=1$. ¦ **Step 1.** The bandwidth is set by the **noise** gain, not by the signal gain. In the inverting amplifier $R_1=R_2$, so $G_n=1+1=2$. In the follower the whole output returns to the input, so $G_n=1$.
. **Langkah 2.** Lebar pitanya $\frac{f_u}2$ dan $f_u$. $\blacksquare$ ¦ **Step 2.** The bandwidths are $\frac{f_u}2$ and $f_u$. $\blacksquare$
. **Akibat lain.** Pada penguat penjumlah, setiap masukan tambahan terpasang sejajar dan mengecilkan $R_1$. Penguatan deraunya naik, dan lebar pita untuk semua masukannya turun. ¦ **Another consequence.** In a summing amplifier every extra input is in parallel and lowers $R_1$. The noise gain rises, and the bandwidth of all inputs falls.
}
? Sebuah penguat membalik punya penguatan $-50$. Berapa penguatan deraunya? ¦ An inverting amplifier has a gain of $-50$. What is its noise gain?
+ 51
- 50
- 49
- 1
^ $G_n=1+\frac{R_2}{R_1}=1+50$. ¦ $G_n=1+\frac{R_2}{R_1}=1+50$.
? Sebuah op-amp dengan $A_0=10^5$ dipakai dengan penguatan derau 100. Berapa galat penguatannya untuk tegangan tetap? ¦ An op-amp with $A_0=10^5$ is used with a noise gain of 100. What is its gain error for a constant voltage?
+ 0.1%
- 1%
- 10%
- 0.001%
^ $\frac{G_n}{A_0}=\frac{100}{10^5}=0.1\%$. ¦ $\frac{G_n}{A_0}=\frac{100}{10^5}=0.1\%$.
? Sebuah elektrode pH punya hambatan dalam 10 MΩ. Op-amp seperti apa yang cocok untuk menguatkan sinyalnya? ¦ A pH electrode has an internal resistance of 10 MΩ. What kind of op-amp suits its signal?
+ Op-amp dengan masukan FET ¦ An op-amp with FET inputs
- Op-amp dengan $V_{OS}$ paling kecil ¦ The op-amp with the smallest $V_{OS}$
- Op-amp yang paling cepat ¦ The fastest op-amp
- Op-amp dengan laju ayunan terbesar ¦ The op-amp with the largest slew rate
^ Arus bias 1 nA di 10 MΩ sudah memberi galat 10 mV, sehingga arus biasnya harus sangat kecil. ¦ A bias current of 1 nA in 10 MΩ already gives an error of 10 mV, so the bias current must be very small.
? Keluaran sebuah penguat berbentuk sinus, tetapi berubah menjadi segitiga saat amplitudonya dinaikkan. Apa penyebabnya? ¦ The output of an amplifier is a sine but turns into a triangle when its amplitude is raised. What is the cause?
+ Laju ayunannya terbatas ¦ Its limited slew rate
- Tegangan offsetnya ¦ Its offset voltage
- Arus biasnya ¦ Its bias current
- Penguatan loop terbukanya yang terbatas ¦ Its finite open-loop gain
^ Kemiringan keluarannya sudah mencapai nilai terbesar yang mungkin, sehingga tetap di sana. ¦ The slope of the output has reached its largest possible value and stays there.
? Apa tujuan resistor $R_3=R_1\parallel R_2$ di masukan $+$? ¦ What is the purpose of a resistor $R_3=R_1\parallel R_2$ at the $+$ input?
+ Menghilangkan akibat arus bias yang sama di kedua masukan ¦ To cancel the effect of equal bias currents in both inputs
- Menaikkan lebar pitanya ¦ To raise the bandwidth
- Menghilangkan $V_{OS}$ ¦ To remove $V_{OS}$
- Menurunkan deraunya ¦ To lower the noise
^ Kedua masukannya lalu melihat hambatan yang sama. Yang tersisa hanya akibat selisih arusnya, $I_{OS}$. ¦ Both inputs then see the same resistance. Only the effect of the difference in current, $I_{OS}$, remains.
? Sebuah op-amp dengan $f_u=4$ MHz dipakai sebagai penguat tak membalik dengan penguatan 20. Berapa lebar pitanya? ¦ An op-amp with $f_u=4$ MHz is used as a non-inverting amplifier with a gain of 20. What is its bandwidth?
+ 200 kHz
- 4 MHz
- 80 MHz
- 20 kHz
^ $\frac{f_u}{G_n}=\frac{4\ \text{MHz}}{20}$. ¦ $\frac{f_u}{G_n}=\frac{4\ \text{MHz}}{20}$.
`),
];
