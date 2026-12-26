// Analogue electronics, part two: output stages, current mirrors, FET switches, real op-amps. Line notation of ../notation.js.
import { lesson } from '../notation.js';

export const ANALOG_STAGES = [
lesson('an-keluaran', 'an-tahap', 'Pengikut dan tahap keluaran ¦ Followers and output stages', 'Menggerakkan speaker tanpa membakar transistornya: kelas A, B, dan AB. ¦ Driving a speaker without burning the transistors: classes A, B and AB.', String.raw`
. Penguat tegangan yang bagus nggak bisa menggerakkan speaker 8 Ω. Tahap terakhir nggak perlu menguatkan tegangan. Tugasnya memberi arus besar, dengan distorsi kecil, dan nggak meleleh. ¦ A good voltage amplifier cannot drive an 8 Ω speaker. The last stage does not need voltage gain. Its job is to supply a large current, with little distortion, without melting.
# Kelas A: selalu menyala ¦ Class A: always on
. Pengikut emitor dengan sumber arus $I$ di bawahnya, catu $\pm V$. Keluaran bisa turun hanya sejauh $IR_L$, karena saat itu transistornya mati dan seluruh arus beban diambil sumber arus. ¦ An emitter follower with a current source $I$ below it, supplies $\pm V$. The output can only fall by $IR_L$, because there the transistor is off and the current source takes all the load current.
{! Efisiensi pengikut kelas A dengan sumber arus paling besar 25%, untuk keluaran sinus. ¦ The efficiency of a class A follower with a current source is at most 25% for a sine output.
. **Asumsi:** catu $\pm V$, tegangan jenuh diabaikan, amplitudo $A\le V$ dan $A\le IR_L$. ¦ **Assumption:** supplies $\pm V$, saturation voltages neglected, amplitude $A\le V$ and $A\le IR_L$.
. Arus rata-rata dari kedua catu $I$, berapa pun sinyalnya: $P_s=2VI$. Daya keluarannya $\frac{A^2}{2R_L}$. Jadi $\eta=\frac{A^2}{4VIR_L}=\frac14\cdot\frac A{IR_L}\cdot\frac AV\le\frac14$. $\blacksquare$ ¦ The average current from both supplies is $I$ whatever the signal: $P_s=2VI$. The output power is $\frac{A^2}{2R_L}$. So $\eta=\frac{A^2}{4VIR_L}=\frac14\cdot\frac A{IR_L}\cdot\frac AV\le\frac14$. $\blacksquare$
. Panas terbesarnya justru saat **diam**: seluruh $2VI$. ¦ Its worst heat comes in **silence**: all of $2VI$.
. **Batas berlakunya:** dengan trafo atau induktor sebagai beban DC batasnya naik jadi 50%, karena ayunannya bisa melewati catu. ¦ **Where it stops:** with a transformer or inductor carrying the DC the limit rises to 50%, because the swing can exceed the supply.
}
# Kelas B: bergantian ¦ Class B: taking turns
@ skema/anDorongTarik Pengikut dorong-tarik: Q1 memberi arus di setengah gelombang positif, Q2 menariknya di setengah yang negatif. ¦ A push-pull follower: Q1 supplies current in the positive half, Q2 pulls it in the negative half.
{! Kelas B punya efisiensi $\eta=\frac\pi4\frac AV\le78.5\%$, dan panas total terbesarnya $\frac{2V^2}{\pi^2R_L}$, di amplitudo $A=\frac{2V}\pi$. ¦ Class B has an efficiency $\eta=\frac\pi4\frac AV\le78.5\%$, and its largest total heat is $\frac{2V^2}{\pi^2R_L}$, at an amplitude $A=\frac{2V}\pi$.
. **Asumsi:** tiap transistor menghantar tepat setengah periode, tanpa arus diam, beban resistor, sinyal sinus. ¦ **Assumption:** each transistor conducts for exactly half a period, no idle current, a resistive load, a sine signal.
. Tiap catu memberi setengah sinus dengan rata-rata $\frac{A}{\pi R_L}$: $P_s=\frac{2VA}{\pi R_L}$. Bagi $\frac{A^2}{2R_L}$ dengan itu: $\frac\pi4\frac AV$. ¦ Each supply gives a half sine with average $\frac{A}{\pi R_L}$: $P_s=\frac{2VA}{\pi R_L}$. Divide $\frac{A^2}{2R_L}$ by it: $\frac\pi4\frac AV$.
. Panasnya $P_s-P_o=\frac{2VA}{\pi R_L}-\frac{A^2}{2R_L}$, parabola terhadap $A$ dengan puncak di $\frac{2V}\pi$. Substitusi: $\frac{2V^2}{\pi^2R_L}$, 40.5% dari daya keluaran maksimum. $\blacksquare$ ¦ The heat is $P_s-P_o=\frac{2VA}{\pi R_L}-\frac{A^2}{2R_L}$, a parabola in $A$ with its top at $\frac{2V}\pi$. Substitute: $\frac{2V^2}{\pi^2R_L}$, 40.5% of the maximum output power. $\blacksquare$
. **Batas berlakunya:** speaker sungguhan reaktif. Saat arus dan tegangannya berbeda fase, panas transistornya bisa dua kali lebih besar. ¦ **Where it stops:** real speakers are reactive. With current and voltage out of phase the transistors can run twice as hot.
}
{= Catu $\pm15$ V, beban 8 Ω. Berapa daya keluaran terbesar, panasnya di sana, dan panas terburuknya? ¦ Supplies of $\pm15$ V, an 8 Ω load. What is the largest output power, the heat there, and the worst heat?
. $\frac{225}{16}=14.1$ W dari catu 17.9 W, jadi panasnya 3.8 W. Terburuk di amplitudo 9.5 V: 5.7 W, 2.85 W per transistor. ¦ $\frac{225}{16}=14.1$ W out of 17.9 W supplied, so 3.8 W of heat. The worst is at an amplitude of 9.5 V: 5.7 W, or 2.85 W per transistor.
. Kelas A untuk daya yang sama: $I=1.9$ A dan 56 W panas saat diam. ¦ Class A for the same power: $I=1.9$ A and 56 W of heat in silence.
}
# Distorsi silang ¦ Crossover distortion
. Kelas B punya zona mati: selama $|v_i|<V_{BE}$ kedua transistor mati. Sinyal pelan yang paling menderita, dan telinga justru paling peka di sana. ¦ Class B has a dead zone: while $|v_i|<V_{BE}$ both transistors are off. Quiet signals suffer most, and that is where the ear is most sensitive.
& an-silang Keluaran kelas B dengan zona mati 0.6 V. Kecilkan amplitudonya dan lihat distorsinya membesar. ¦ Class B output with a 0.6 V dead zone. Lower the amplitude and watch distortion grow.
{= Amplitudo 5 V, zona mati 0.6 V. Berapa lama keluarannya nol, dan berapa distorsinya? ¦ 5 V amplitude, a 0.6 V dead zone. For how long is the output zero, and how much is the distortion?
. $\frac{2}{\pi}\arcsin\frac{0.6}5=7.7\%$ dari waktu. Fourier memberi amplitudo dasar 4.24 V dan distorsi total 7.6%. Di amplitudo 1 V distorsinya 47%. ¦ $\frac{2}{\pi}\arcsin\frac{0.6}5=7.7\%$ of the time. Fourier gives a fundamental of 4.24 V and 7.6% total distortion. At a 1 V amplitude the distortion is 47%.
}
. **Kelas AB** memberi arus diam kecil lewat dua dioda atau pengali $V_{BE}$, jadi keduanya sedikit menyala di dekat nol. **Umpan balik** membagi sisanya dengan penguatan loop. ¦ **Class AB** gives a small idle current through two diodes or a $V_{BE}$ multiplier, so both are slightly on near zero. **Feedback** divides what remains by the loop gain.
# Tantangan ¦ Challenges
{ Transistor kelas AB yang memanas menarik arus lebih besar, yang membuatnya lebih panas. Turunkan syarat supaya nggak lepas kendali. ¦ A class AB transistor that warms up draws more current, which heats it further. Derive the condition for it not to run away.
. Panas $P=VI_C$, suhu $T=T_a+\theta P$. Naik 1 K menaikkan arus $g_m'\cdot2$ mV, dengan $g_m'=\frac{g_m}{1+g_mR_E}$, jadi panas naik $V\cdot g_m'\cdot2\text{ mV}$ dan suhunya naik lagi $\theta$ kalinya. Stabil kalau $\theta V g_m'\cdot2\ \text{mV/K}<1$. ¦ Heat $P=VI_C$, temperature $T=T_a+\theta P$. One kelvin more raises the current by $g_m'\cdot2$ mV with $g_m'=\frac{g_m}{1+g_mR_E}$, so the heat rises by $V\cdot g_m'\cdot2\text{ mV}$ and the temperature by $\theta$ times that. Stable if $\theta V g_m'\cdot2\ \text{mV/K}<1$.
. Untuk $V=15$ V, $\theta=10$ K/W: $g_m'<3.3$ S, jadi $R_E>0.3$ Ω cukup untuk arus berapa pun, karena $g_m'<\frac1{R_E}$. Itu sebabnya selalu ada resistor kecil di emitor. ¦ For $V=15$ V, $\theta=10$ K/W: $g_m'<3.3$ S, so $R_E>0.3$ Ω is enough at any current, because $g_m'<\frac1{R_E}$. That is why there is always a small resistor in the emitter.
}
{ Rancang pengali $V_{BE}$: satu transistor dan dua resistor yang memberi 1.3 V tetap. Buktikan ia mengikuti suhu dengan benar. ¦ Design a $V_{BE}$ multiplier: one transistor and two resistors giving a steady 1.3 V. Prove it follows temperature correctly.
. $R_2$ di antara basis dan emitor, $R_1$ di antara kolektor dan basis. Arus $\frac{V_{BE}}{R_2}$ lewat keduanya (arus basis diabaikan): $V_{CE}=V_{BE}\left(1+\frac{R_1}{R_2}\right)$. Untuk 1.3 V dengan $V_{BE}=0.65$: $R_1=R_2$. ¦ $R_2$ between base and emitter, $R_1$ between collector and base. A current $\frac{V_{BE}}{R_2}$ flows in both (base current neglected): $V_{CE}=V_{BE}\left(1+\frac{R_1}{R_2}\right)$. For 1.3 V with $V_{BE}=0.65$: $R_1=R_2$.
. Suhunya: $\frac{dV_{CE}}{dT}=-2\cdot2$ mV/K, sama dengan dua $V_{BE}$ yang harus ia bias. Karena itu transistor ini ditempel di pendingin yang sama. $\blacksquare$ ¦ Temperature: $\frac{dV_{CE}}{dT}=-2\cdot2$ mV/K, the same as the two $V_{BE}$ it has to bias. That is why this transistor is bolted to the same heat sink. $\blacksquare$
}
{ Untuk gelombang **kotak** beramplitudo $A$, berapa efisiensi kelas B? Kenapa penguat kelas D bisa mendekati 100%? ¦ For a **square** wave of amplitude $A$, what is the efficiency of class B? Why can a class D amplifier approach 100%?
. Catu memberi arus tetap $\frac A{R_L}$: $P_s=\frac{VA}{R_L}$, $P_o=\frac{A^2}{R_L}$, jadi $\eta=\frac AV$. Saat $A=V$ efisiensinya 100%: transistornya hanya penuh nyala atau penuh mati. ¦ The supplies give a constant $\frac A{R_L}$: $P_s=\frac{VA}{R_L}$, $P_o=\frac{A^2}{R_L}$, so $\eta=\frac AV$. At $A=V$ it is 100%: the transistors are only ever fully on or fully off.
. Kelas D memakai persis itu: gelombang kotak cepat yang lebarnya mengikuti sinyal, lalu filter LC mengambil rata-ratanya. ¦ Class D uses exactly that: a fast square wave whose width follows the signal, with an LC filter taking the average.
}
? Efisiensi terbesar kelas B untuk sinus? ¦ The largest class B efficiency for a sine?
+ 78.5%
- 25%
- 50%
- 100%
^ $\frac\pi4$.
? Penguat kelas B paling panas saat ¦ A class B amplifier is hottest at
+ Amplitudo sekitar 64% dari catu ¦ An amplitude of about 64% of the supply
- Amplitudo penuh ¦ Full amplitude
- Diam ¦ Silence
- Amplitudo 10% ¦ An amplitude of 10%
^ $\frac2\pi V$.
? Dan kelas A? ¦ And class A?
+ Diam ¦ Silence
- Amplitudo penuh ¦ Full amplitude
- Amplitudo 64% ¦ An amplitude of 64%
- Panasnya selalu nol ¦ Its heat is always zero
^ Dayanya dari catu tetap, dan nggak ada yang pergi ke beban. ¦ The supply power is constant and none of it goes to the load.
? Distorsi silang paling terasa pada ¦ Crossover distortion is worst for
+ Sinyal kecil ¦ Small signals
- Sinyal besar ¦ Large signals
- Frekuensi nol ¦ Zero frequency
- Beban yang ringan ¦ Light loads
^ Zona matinya tetap, jadi bagiannya membesar. ¦ The dead zone is fixed, so its share grows.
? Fungsi resistor 0.3 Ω di emitor transistor daya ¦ The job of the 0.3 Ω resistor in a power transistor's emitter
+ Mencegah lepas kendali termal ¦ Preventing thermal runaway
- Menaikkan penguatan tegangan ¦ Raising the voltage gain
- Menyaring riak ¦ Filtering ripple
- Melindungi speaker dari DC ¦ Protecting the speaker from DC
^ Umpan balik lokal membatasi $g_m'$. ¦ Local feedback limits $g_m'$.
? Puncak arus beban 2 A, $\beta=50$. Arus basis yang harus disediakan tahap sebelumnya? ¦ A 2 A load peak with $\beta=50$. The base current the previous stage must supply?
+ 39 mA
- 100 A
- 2 mA
- 0.4 mA
^ $\frac2{51}$. Karena itu ada pasangan Darlington. ¦ $\frac2{51}$. Hence the Darlington pair.
`),
lesson('an-cermin', 'an-tahap', 'Cermin arus ¦ Current mirrors', 'Menyalin arus, dan empat sumber galatnya: β, Early, ketidakcocokan, dan suhu. ¦ Copying a current, and its four sources of error: β, Early, mismatch and temperature.', String.raw`
. Resistor itu mahal di dalam chip dan bias pembagi memakan tegangan. Cermin arus menyelesaikan keduanya: satu arus acuan disalin ke mana-mana. Beban aktif, [pasangan diferensial](#/electronics/lessons/dv-diferensial), dan hampir semua op-amp dibangun darinya. ¦ Resistors are expensive on a chip and divider bias eats voltage. The current mirror solves both: one reference current is copied everywhere. Active loads, [differential pairs](#/electronics/lessons/dv-diferensial) and nearly every op-amp are built from it.
@ skema/anCermin Cermin arus sederhana. Q1 mengubah arus acuan jadi $V_{BE}$, Q2 mengubahnya kembali. ¦ The simple current mirror. Q1 turns the reference current into a $V_{BE}$, Q2 turns it back.
# Galat dari arus basis ¦ The base current error
{! Cermin sederhana memberi $\frac{I_o}{I_{ref}}=\frac1{1+2/\beta}$. Cermin Wilson memberi $\frac{I_o}{I_{ref}}=\frac{\beta^2+2\beta}{\beta^2+2\beta+2}\approx1-\frac2{\beta^2}$. ¦ The simple mirror gives $\frac{I_o}{I_{ref}}=\frac1{1+2/\beta}$. The Wilson mirror gives $\frac{I_o}{I_{ref}}=\frac{\beta^2+2\beta}{\beta^2+2\beta+2}\approx1-\frac2{\beta^2}$.
. **Asumsi:** transistor identik dengan $\beta$ sama, efek Early diabaikan. ¦ **Assumption:** identical transistors with equal $\beta$, no Early effect.
. Sederhana: $V_{BE}$ sama, jadi kedua arus kolektor $I$. Acuannya memberi $I$ ditambah dua arus basis: $I_{ref}=I+\frac{2I}\beta$. ¦ Simple: $V_{BE}$ is shared, so both collector currents are $I$. The reference supplies $I$ plus two base currents: $I_{ref}=I+\frac{2I}\beta$.
. Wilson: Q3 di atas Q2 membawa keluaran. Cermin di bawahnya punya arus kolektor $I$ di kedua sisi, jadi emitor Q3 memberi $I\left(1+\frac2\beta\right)$. Maka $I_o=\frac{\beta}{\beta+1}I\left(1+\frac2\beta\right)=I\frac{\beta+2}{\beta+1}$, dan $I_{ref}=I+\frac{I_o}\beta$. Bagi keduanya. $\blacksquare$ ¦ Wilson: Q3 on top of Q2 carries the output. The mirror below has collector current $I$ on both sides, so Q3's emitter supplies $I\left(1+\frac2\beta\right)$. Hence $I_o=\frac{\beta}{\beta+1}I\left(1+\frac2\beta\right)=I\frac{\beta+2}{\beta+1}$, and $I_{ref}=I+\frac{I_o}\beta$. Divide the two. $\blacksquare$
. **Batas berlakunya:** untuk MOS arus gerbangnya nol, jadi galat ini nggak ada sama sekali. ¦ **Where it stops:** a MOS gate draws no current, so there this error does not exist at all.
}
{= $\beta=100$. Berapa galat kedua cermin itu? ¦ $\beta=100$. How large is the error of each mirror?
. Sederhana: $\frac1{1.02}=0.980$, kurang 2%. Wilson: 0.9998, kurang 0.02%. Satu transistor tambahan memperbaiki seratus kali. ¦ Simple: $\frac1{1.02}=0.980$, 2% low. Wilson: 0.9998, 0.02% low. One more transistor makes it a hundred times better.
}
# Galat dari efek Early ¦ The Early effect error
. Q1 selalu di $V_{CE}=0.7$ V, Q2 di tegangan keluaran. Rasionya $\frac{1+V_o/V_A}{1+0.7/V_A}$: di 10 V dengan $V_A=60$ V kelebihannya 15%. Hambatan keluarannya hanya $r_o$. ¦ Q1 always sits at $V_{CE}=0.7$ V, Q2 at the output voltage. The ratio is $\frac{1+V_o/V_A}{1+0.7/V_A}$: at 10 V with $V_A=60$ V it is 15% too high. The output resistance is only $r_o$.
& an-cermin Arus keluaran terhadap tegangan keluaran: cermin sederhana dan kaskode. Geser tegangan Early. ¦ Output current against output voltage: the simple mirror and the cascode. Move the Early voltage.
# Arus kecil: cermin Widlar ¦ Small currents: the Widlar mirror
{! Dengan resistor $R_E$ di emitor Q2 saja: $I_oR_E=V_t\ln\frac{I_{ref}}{I_o}$, dan hambatan keluarannya $\approx r_o\left(1+\ln\frac{I_{ref}}{I_o}\right)$. ¦ With a resistor $R_E$ in the emitter of Q2 only: $I_oR_E=V_t\ln\frac{I_{ref}}{I_o}$, and the output resistance is $\approx r_o\left(1+\ln\frac{I_{ref}}{I_o}\right)$.
. **Asumsi:** transistor identik, $\beta$ besar, suhu sama. ¦ **Assumption:** identical transistors, large $\beta$, equal temperature.
. KVL di loop basis: $V_{BE1}=V_{BE2}+I_oR_E$, dan $V_{BE1}-V_{BE2}=V_t\ln\frac{I_{ref}}{I_o}$ karena $I_S$ saling hapus. ¦ KVL around the bases: $V_{BE1}=V_{BE2}+I_oR_E$, and $V_{BE1}-V_{BE2}=V_t\ln\frac{I_{ref}}{I_o}$ because $I_S$ cancels.
. Hambatan keluaran dengan degenerasi emitor $r_o(1+g_mR_E)$ untuk $R_E\ll r_\pi$, dan $g_mR_E=\frac{I_oR_E}{V_t}=\ln\frac{I_{ref}}{I_o}$. $\blacksquare$ ¦ The output resistance with emitter degeneration is $r_o(1+g_mR_E)$ for $R_E\ll r_\pi$, and $g_mR_E=\frac{I_oR_E}{V_t}=\ln\frac{I_{ref}}{I_o}$. $\blacksquare$
. **Batas berlakunya:** kalau $R_E$ sebanding $r_\pi$, ganti $R_E$ dengan $R_E\parallel r_\pi$ di rumus hambatannya. ¦ **Where it stops:** once $R_E$ is comparable with $r_\pi$, replace $R_E$ by $R_E\parallel r_\pi$ in the resistance formula.
}
{= Buat 20 µA dari acuan 1 mA, dengan $V_A=60$ V. ¦ Make 20 µA from a 1 mA reference, with $V_A=60$ V.
. $R_E=\frac{25.85\ \text{mV}\cdot\ln50}{20\ \mu\text A}=5.06$ kΩ. Resistor biasa untuk 20 µA dari 10 V butuh 465 kΩ. ¦ $R_E=\frac{25.85\ \text{mV}\cdot\ln50}{20\ \mu\text A}=5.06$ kΩ. A plain resistor for 20 µA from 10 V would be 465 kΩ.
. $r_o=3$ MΩ, jadi $R_{out}=3\cdot(1+3.91)=14.7$ MΩ. ¦ $r_o=3$ MΩ, so $R_{out}=3\cdot(1+3.91)=14.7$ MΩ.
}
# Ketidakcocokan ¦ Mismatch
. Selisih $V_{BE}$ 1 mV antara dua transistor mengubah arusnya $e^{1/25.85}-1=3.9\%$. Resistor emitor di **kedua** sisi yang menahan $V_R$ menurunkannya jadi $\frac{1\ \text{mV}}{V_R+V_t}$: dengan 200 mV tinggal 0.44%. ¦ A 1 mV difference in $V_{BE}$ between two transistors changes the current by $e^{1/25.85}-1=3.9\%$. Emitter resistors on **both** sides that hold $V_R$ reduce that to $\frac{1\ \text{mV}}{V_R+V_t}$: with 200 mV only 0.44% is left.
. Untuk MOS aturannya $\frac{2\Delta V_T}{V_{ov}}$: cermin yang akurat memakai $V_{ov}$ besar, kebalikan dari penguat yang hemat. ¦ For MOS the rule is $\frac{2\Delta V_T}{V_{ov}}$: an accurate mirror uses a large $V_{ov}$, the opposite of an efficient amplifier.
# Tantangan ¦ Challenges
{ Satu acuan menyuplai $N$ keluaran yang sama. Turunkan galatnya, lalu perbaiki dengan satu transistor pembantu yang memberi arus basisnya. ¦ One reference feeds $N$ equal outputs. Derive the error, then fix it with a helper transistor supplying the base currents.
. Ada $N+1$ basis: $\frac{I_o}{I_{ref}}=\frac1{1+(N+1)/\beta}$. Dengan $N=10$, $\beta=100$: 0.90. ¦ There are $N+1$ bases: $\frac{I_o}{I_{ref}}=\frac1{1+(N+1)/\beta}$. With $N=10$, $\beta=100$: 0.90.
. Pembantu (basis di kolektor Q1, emitor ke basis bersama) hanya mengambil $\frac{(N+1)I}{\beta(\beta+1)}$ dari acuan: galatnya jadi 0.11%. $\blacksquare$ ¦ The helper (base at Q1's collector, emitter to the shared bases) only takes $\frac{(N+1)I}{\beta(\beta+1)}$ from the reference: the error becomes 0.11%. $\blacksquare$
}
{ Dua cermin Widlar bisa saling memberi acuan, jadi arusnya nggak bergantung pada catu. Tunjukkan bahwa rangkaian itu punya **dua** keadaan setimbang, dan apa akibatnya. ¦ A Widlar mirror and a plain mirror can feed each other, so the current no longer depends on the supply. Show that this circuit has **two** equilibrium states, and what follows.
. Cermin PNP memaksa $I_1=I_2=I$, pasangan NPN dengan perbandingan luas $n$ memaksa $IR=V_t\ln n$. Hasilnya $I=\frac{V_t\ln n}R$, tanpa $V_{CC}$. ¦ The PNP mirror forces $I_1=I_2=I$, the NPN pair with area ratio $n$ forces $IR=V_t\ln n$. The result is $I=\frac{V_t\ln n}R$, without $V_{CC}$.
. Tapi $I=0$ juga memenuhi kedua cermin. Tanpa rangkaian penyala, chip bisa tidur selamanya saat dinyalakan. Arus ini sebanding suhu mutlak, dan itulah separuh dari [acuan celah pita](#/electronics/lessons/an-regulator). ¦ But $I=0$ satisfies both mirrors too. Without a start-up circuit the chip may sleep forever after power-on. The current is proportional to absolute temperature, which is one half of the [bandgap reference](#/electronics/lessons/an-regulator).
}
{ Kaskode MOS punya $R_{out}\approx g_mr_o^2$, tapi butuh tegangan. Berapa tegangan keluaran terkecil kalau gerbang kaskode dibias dari dua transistor yang ditumpuk, dan berapa kalau biasnya dibuat pas? ¦ A MOS cascode has $R_{out}\approx g_mr_o^2$, but needs voltage. What is its lowest output voltage when the cascode gate is biased from two stacked transistors, and what if the bias is made just right?
. Ditumpuk: gerbang kaskode di $2(V_T+V_{ov})$, source-nya di $V_T+V_{ov}$, jadi keluarannya minimal $V_T+2V_{ov}$. Untuk 0.4 dan 0.2 V: 0.8 V. ¦ Stacked: the cascode gate is at $2(V_T+V_{ov})$, its source at $V_T+V_{ov}$, so the output needs at least $V_T+2V_{ov}$. For 0.4 and 0.2 V: 0.8 V.
. Pas: gerbang di $V_T+2V_{ov}$ menaruh drain bawah tepat di $V_{ov}$, dan minimalnya $2V_{ov}=0.4$ V. Di chip 1 V bedanya antara jalan dan nggak. ¦ Just right: a gate at $V_T+2V_{ov}$ puts the lower drain exactly at $V_{ov}$, and the minimum is $2V_{ov}=0.4$ V. On a 1 V chip that decides whether it works.
}
? Cermin sederhana dengan $\beta=50$. Arus keluarannya ¦ A simple mirror with $\beta=50$. Its output current is
+ 4% lebih kecil dari acuan ¦ 4% below the reference
- 2% lebih kecil dari acuan ¦ 2% below the reference
- 50 kali acuan ¦ 50 times the reference
- Sama persis ¦ Exactly equal
^ $\frac1{1+2/50}=0.962$.
? Kenapa kedua transistornya harus berdekatan di chip? ¦ Why must the two transistors sit close together on the chip?
+ Supaya suhu dan sifatnya sama ¦ So temperature and properties are equal
- Supaya kapasitansinya besar ¦ So capacitance is large
- Supaya $\beta$-nya jadi tak hingga ¦ So $\beta$ becomes infinite
- Supaya nggak perlu catu ¦ So no supply is needed
^ 2 mV per kelvin adalah 8% arus. ¦ 2 mV per kelvin is 8% of the current.
? Kelebihan kaskode ¦ The benefit of a cascode
+ Hambatan keluaran jauh lebih besar ¦ A far larger output resistance
- Tegangan keluaran minimum lebih kecil ¦ A smaller minimum output voltage
- Lebih sedikit transistor ¦ Fewer transistors
- Arus acuan nggak perlu ¦ No reference current needed
^ Transistor bawahnya hampir nggak merasakan ayunan keluaran. ¦ The lower transistor hardly feels the output swing.
? Cermin Widlar 1 mA ke 10 µA. $I_oR_E$? ¦ A Widlar mirror from 1 mA to 10 µA. $I_oR_E$?
+ 119 mV
- 26 mV
- 700 mV
- 1 V
^ $25.85\ln100$.
? Q2 dibuat tiga kali luas Q1. Keluarannya ¦ Q2 has three times the area of Q1. The output is
+ Tiga kali acuan ¦ Three times the reference
- Sepertiga acuan ¦ A third of the reference
- Sama ¦ Equal
- Sembilan kali ¦ Nine times
^ $I_S$ sebanding luas. ¦ $I_S$ is proportional to area.
? Cermin MOS yang akurat memilih $V_{ov}$ ¦ An accurate MOS mirror chooses $V_{ov}$
+ Besar ¦ Large
- Kecil ¦ Small
- Nol ¦ Zero
- Negatif ¦ Negative
^ Galatnya $\frac{2\Delta V_T}{V_{ov}}$. ¦ The error is $\frac{2\Delta V_T}{V_{ov}}$.
`),
lesson('an-saklar', 'an-tahap', 'FET sebagai saklar ¦ The FET as a switch', 'Mengambil sampel, memilih kanal, dan memindahkan daya: hambatan nyala melawan muatan gerbang. ¦ Sampling, multiplexing and switching power: on-resistance against gate charge.', String.raw`
. MOSFET yang menyala adalah resistor kecil, yang mati hampir terbuka. Saklar ini bisa disuruh sinyal, jutaan kali per detik. Ketidaksempurnaannya ada tiga: hambatan nyala, muatan yang tertinggal, dan bocor. ¦ A MOSFET that is on is a small resistor; off, it is nearly open. A signal can operate this switch millions of times a second. It has three flaws: on-resistance, charge left behind, and leakage.
# Sample and hold ¦ Sample and hold
@ skema/anSampel Saklar NMOS mengisi $C_H$ saat $\phi$ tinggi. Setelah mati, pengikut membaca tegangan yang tertinggal. ¦ An NMOS switch charges $C_H$ while $\phi$ is high. Once off, the follower reads the voltage left behind.
{! Supaya galat pengisian di bawah setengah LSB pada resolusi $n$ bit, waktu sampelnya minimal $(n+1)R_{on}C_H\ln2$. ¦ To keep the settling error under half an LSB at a resolution of $n$ bits, the sampling time must be at least $(n+1)R_{on}C_H\ln2$.
. **Asumsi:** kasus terburuk, loncatan sebesar skala penuh $V_{FS}$, dan $R_{on}$ tetap selama pengisian. ¦ **Assumption:** the worst case, a step of the full scale $V_{FS}$, with $R_{on}$ constant while charging.
. Sisa galatnya $V_{FS}e^{-t/RC}$, dan harus $\le\frac12\frac{V_{FS}}{2^n}=V_{FS}2^{-(n+1)}$. Ambil logaritma. $\blacksquare$ ¦ The remaining error is $V_{FS}e^{-t/RC}$, and must be $\le\frac12\frac{V_{FS}}{2^n}=V_{FS}2^{-(n+1)}$. Take the logarithm. $\blacksquare$
. Tiap bit tambahan menuntut 0.69 konstanta waktu lagi. ¦ Every extra bit costs another 0.69 time constants.
. **Batas berlakunya:** $R_{on}=\frac1{k(V_G-v-V_T)}$ membesar saat masukan mendekati $V_G-V_T$, dan di sana pengisiannya nggak pernah selesai. ¦ **Where it stops:** $R_{on}=\frac1{k(V_G-v-V_T)}$ grows as the input nears $V_G-V_T$, and there charging never finishes.
}
{= 12 bit, $R_{on}=100$ Ω, $C_H=1$ nF, skala 4 V. Berapa waktu sampelnya? Setelah itu bocor 1 nA selama 1 ms. Masih akurat? ¦ 12 bits, $R_{on}=100$ Ω, $C_H=1$ nF, 4 V full scale. How long must it sample? Then 1 nA leaks for 1 ms. Is it still accurate?
. $13\ln2\cdot100$ ns $=0.90$ µs. Turunnya $\frac{It}C=1$ mV, sama dengan satu LSB ($\frac4{4096}=0.98$ mV). Nggak, harus dibaca dalam setengah milidetik. ¦ $13\ln2\cdot100$ ns $=0.90$ µs. The droop is $\frac{It}C=1$ mV, one LSB ($\frac4{4096}=0.98$ mV). No: it must be read within half a millisecond.
}
& an-tahan Masukan (putus-putus) dan tegangan di kapasitor. Geser hambatan nyala dan lihat kapan ia gagal mengejar. ¦ The input (dashed) and the capacitor voltage. Move the on-resistance and see when it fails to follow.
# Muatan yang tertinggal ¦ Charge left behind
. Saat menyala kanal menyimpan $Q=WLC_{ox}V_{ov}$. Saat dimatikan kira-kira separuhnya terlempar ke $C_H$: $\Delta V=-\frac{Q}{2C_H}$. Saklar 10 µm × 0.5 µm dengan 5 fF/µm² dan $V_{ov}=1.5$ V melempar 19 fC: 19 mV di 1 pF. ¦ When on, the channel holds $Q=WLC_{ox}V_{ov}$. On switching off roughly half is thrown onto $C_H$: $\Delta V=-\frac{Q}{2C_H}$. A 10 µm × 0.5 µm switch with 5 fF/µm² and $V_{ov}=1.5$ V throws 19 fC: 19 mV on 1 pF.
. Karena $R_{on}$ sebanding $\frac{1}{W}$ dan $Q$ sebanding $W$, hasil kalinya tetap: $R_{on}Q=\frac{L^2}\mu$. Saklar yang cepat **pasti** lebih kotor. ¦ Because $R_{on}$ goes as $\frac1W$ and $Q$ as $W$, their product is fixed: $R_{on}Q=\frac{L^2}\mu$. A fast switch is **necessarily** dirtier.
# Saklar daya ¦ Power switches
{! Untuk arus efektif $I$, frekuensi $f$, dan tegangan gerbang $V_G$, dengan $R_{on}Q_g=F$ tetap untuk satu teknologi, rugi hantar ditambah rugi gerbang terkecil adalah $2I\sqrt{FV_Gf}$, saat keduanya sama besar. ¦ For an RMS current $I$, frequency $f$ and gate voltage $V_G$, with $R_{on}Q_g=F$ fixed for a technology, the smallest sum of conduction and gate loss is $2I\sqrt{FV_Gf}$, when the two are equal.
. **Asumsi:** hanya dua rugi itu, dan transistornya boleh dibuat selebar apa pun. ¦ **Assumption:** only those two losses, and a transistor of any width available.
. $P=\frac{I^2F}{Q_g}+Q_gV_Gf$. Untuk bilangan positif $a+b\ge2\sqrt{ab}$, dan hasil kali kedua suku itu $I^2FV_Gf$ nggak bergantung pada $Q_g$. Sama dengan saat $Q_g=I\sqrt{\frac F{V_Gf}}$. $\blacksquare$ ¦ $P=\frac{I^2F}{Q_g}+Q_gV_Gf$. For positive numbers $a+b\ge2\sqrt{ab}$, and the product of the two terms, $I^2FV_Gf$, does not depend on $Q_g$. Equality at $Q_g=I\sqrt{\frac F{V_Gf}}$. $\blacksquare$
. **Batas berlakunya:** saat berpindah, tegangan dan arus sempat besar bersamaan: tambahan $\frac12VI(t_r+t_f)f$, yang sering paling besar. ¦ **Where it stops:** while switching, voltage and current are large at the same time: an extra $\frac12VI(t_r+t_f)f$, often the largest part.
}
{= Konverter 12 V, 10 A, 500 kHz, gerbang 10 V, $F=40$ mΩ·nC. Transistor mana yang terbaik? ¦ A 12 V, 10 A, 500 kHz converter, 10 V gate drive, $F=40$ mΩ·nC. Which transistor is best?
. $Q_g=10\sqrt{\frac{4\cdot10^{-11}}{5\cdot10^6}}=28$ nC, jadi $R_{on}=1.4$ mΩ. Ruginya $2\cdot0.141=0.28$ W. ¦ $Q_g=10\sqrt{\frac{4\cdot10^{-11}}{5\cdot10^6}}=28$ nC, so $R_{on}=1.4$ mΩ. The loss is $2\cdot0.141=0.28$ W.
. Kalau tiap perpindahan 10 ns, tambahannya $\frac12\cdot12\cdot10\cdot20\,\text n\cdot5\cdot10^5=0.6$ W. Dua kali lebih besar: penggerak gerbang yang kuat lebih penting dari $R_{on}$ yang kecil. ¦ If each transition takes 10 ns, that adds $\frac12\cdot12\cdot10\cdot20\,\text n\cdot5\cdot10^5=0.6$ W. Twice as much: a strong gate driver matters more than a small $R_{on}$.
}
# Tantangan ¦ Challenges
{ Gerbang transmisi: NMOS dan PMOS sejajar dengan $k$ dan $|V_T|$ yang sama. Tunjukkan hambatan nyalanya **tetap** selama keduanya menyala. ¦ A transmission gate: NMOS and PMOS in parallel with equal $k$ and $|V_T|$. Show its on-resistance is **constant** while both conduct.
. $G=k(V_{DD}-v-V_T)+k(v-V_T)=k(V_{DD}-2V_T)$. Suku $v$ hilang. $\blacksquare$ Di dekat kedua ujung hanya satu yang menyala, tapi yang itu justru sedang kuat-kuatnya. ¦ $G=k(V_{DD}-v-V_T)+k(v-V_T)=k(V_{DD}-2V_T)$. The $v$ drops out. $\blacksquare$ Near either end only one conducts, but that one is then at its strongest.
. Efek badan merusak keindahan ini, dan di $V_{DD}<2V_T$ ada celah di tengah tempat dua-duanya mati. ¦ The body effect spoils the beauty, and with $V_{DD}<2V_T$ there is a gap in the middle where both are off.
}
{ MOSFET daya punya $C_{gd}$. Kenapa tegangan gerbang berhenti naik di tengah penyalaan (dataran Miller), dan berapa lama? ¦ A power MOSFET has $C_{gd}$. Why does the gate voltage stop rising halfway through turn-on (the Miller plateau), and for how long?
. Selama drain turun, arus drain sudah penuh dan $V_{GS}$ harus tetap di $V_T+V_{ov}(I)$. Semua arus penggerak $I_G$ habis untuk $C_{gd}$: $\frac{dV_D}{dt}=-\frac{I_G}{C_{gd}}$, selama $\frac{Q_{gd}}{I_G}$. ¦ While the drain falls, the drain current is already full and $V_{GS}$ must stay at $V_T+V_{ov}(I)$. All the drive current $I_G$ goes into $C_{gd}$: $\frac{dV_D}{dt}=-\frac{I_G}{C_{gd}}$, for a time $\frac{Q_{gd}}{I_G}$.
. Untuk 10 nC dan 1 A: 10 ns. Di dataran inilah rugi perpindahan terjadi. ¦ For 10 nC and 1 A: 10 ns. The switching loss happens on this plateau.
}
{ Multiplekser 8 kanal: tiap saklar punya $R_{on}=100$ Ω dan 5 pF ke keluaran bersama, sumbernya 1 kΩ. Berapa kapasitansi yang harus digerakkan, dan berapa lama pindah kanal untuk 16 bit? ¦ An 8-channel multiplexer: each switch has $R_{on}=100$ Ω and 5 pF to the shared output, sources are 1 kΩ. What capacitance must be driven, and how long does a channel change take at 16 bits?
. Kedelapan saklar menempel di keluaran: 40 pF. $\tau=1.1\ \text{k}\cdot40\ \text p=44$ ns, dan $17\ln2\cdot44=0.52$ µs. ¦ All eight switches hang on the output: 40 pF. $\tau=1.1\ \text{k}\cdot40\ \text p=44$ ns, and $17\ln2\cdot44=0.52$ µs.
. Pohon biner (4 pasang, lalu 2, lalu 1) hanya punya beberapa saklar per simpul, tapi $R_{on}$-nya seri. ¦ A binary tree (four pairs, then two, then one) has only a few switches per node, but puts their $R_{on}$ in series.
}
? Menambah satu bit resolusi menambah waktu sampel sebanyak ¦ One more bit of resolution adds a sampling time of
+ $0.69RC$
- Dua kali lipat ¦ Twice as much
- $RC/2$
- Nol ¦ Nothing
^ $RC\ln2$.
? Saklar dibuat dua kali lebih lebar. Muatan yang dilemparnya ¦ The switch is made twice as wide. The charge it throws
+ Dua kali ¦ Doubles
- Separuh ¦ Halves
- Tetap ¦ Stays the same
- Empat kali ¦ Becomes four times larger
^ $Q=WLC_{ox}V_{ov}$.
? Kenapa NMOS sendirian buruk untuk meneruskan tegangan dekat $V_{DD}$? ¦ Why is an NMOS alone poor at passing voltages near $V_{DD}$?
+ $V_{GS}-V_T$ habis ¦ $V_{GS}-V_T$ runs out
- Mobilitasnya turun jadi nol ¦ Its mobility drops to zero
- Dioda badannya menyala ¦ Its body diode turns on
- Oksidanya jebol ¦ Its oxide breaks down
^ Ia berhenti di $V_{DD}-V_T$. ¦ It stops at $V_{DD}-V_T$.
? $C_H$ dibuat sepuluh kali lebih besar. Yang **memburuk**? ¦ $C_H$ is made ten times larger. What gets **worse**?
+ Waktu sampel ¦ Sampling time
- Penurunan karena bocor ¦ Droop from leakage
- Galat injeksi muatan ¦ Charge injection error
- Derau kT/C ¦ kT/C noise
^ $R_{on}C_H$.
? Di titik terbaik transistor daya, rugi hantar dibanding rugi gerbang ¦ At a power transistor's best size, conduction loss against gate loss is
+ Sama besar ¦ Equal
- Dua kali ¦ Twice as large
- Nol ¦ Zero
- Sepuluh kali ¦ Ten times as large
^ AM-GM: jumlah terkecil saat kedua suku sama. ¦ AM-GM: the sum is smallest when the terms are equal.
? Frekuensi konverter naik empat kali. Rugi terbaik (hantar + gerbang) ¦ A converter's frequency rises four times. The best loss (conduction + gate)
+ Dua kali ¦ Doubles
- Empat kali ¦ Becomes four times larger
- Tetap ¦ Stays the same
- Separuh ¦ Halves
^ Sebanding $\sqrt f$. ¦ It goes as $\sqrt f$.
`),
lesson('an-opamp', 'an-tahap', 'Op-amp nyata ¦ Real op-amps', 'Anggaran galat: penguatan terbatas, offset, arus bias, dan kecepatan. ¦ The error budget: finite gain, offset, bias current and speed.', String.raw`
. [Aturan emas](#/circuits/lessons/op-amp) bilang $v_+=v_-$ dan nggak ada arus masuk. Op-amp sungguhan meleset sedikit di keduanya. Materi ini menghitung seberapa sedikit, dan apakah itu cukup untuk rancanganmu. ¦ The [golden rules](#/circuits/lessons/op-amp) say $v_+=v_-$ and no input current. A real op-amp misses both by a little. This lesson works out how little, and whether that is good enough for your design.
| Besaran ¦ Quantity | Murah ¦ Cheap | Presisi ¦ Precision | Masukan FET ¦ FET input |
| $V_{OS}$ | 2 mV | 25 µV | 1 mV |
| $I_B$ | 50 nA | 1 nA | 10 pA |
| $A_0$ | $10^5$ | $10^7$ | $10^5$ |
| $f_u$ | 1 MHz | 1 MHz | 10 MHz |
. Angka khas, bukan satu produk tertentu. Selalu baca lembar datanya. ¦ These are typical numbers, not one product. Always read the data sheet.
# Semua galat lewat pintu yang sama ¦ All errors go through one door
{! Untuk penguat membalik maupun tak membalik, galat yang setara dengan tegangan $e$ di masukan $+$ muncul di keluaran sebagai $e\,G_n$, dengan **penguatan derau** $G_n=1+\frac{R_2}{R_1}$. Penguatan terbatas memberi galat relatif $\frac{G_n/A}{1+G_n/A}$. ¦ For inverting and non-inverting amplifiers alike, an error equivalent to a voltage $e$ at the $+$ input appears at the output as $e\,G_n$, with the **noise gain** $G_n=1+\frac{R_2}{R_1}$. Finite gain gives a relative error $\frac{G_n/A}{1+G_n/A}$.
. **Asumsi:** op-amp linear dengan penguatan $A$, arus masukan nol, $R_2$ umpan balik dan $R_1$ ke masukan atau ground. ¦ **Assumption:** a linear op-amp of gain $A$, no input current, feedback $R_2$ and $R_1$ to the input or ground.
. Matikan masukan: $R_1$ ke ground pada kedua rangkaian, jadi rangkaiannya **sama**. $v_o=A\left(e-\frac{v_o}{G_n}\right)$, maka $v_o=\frac{G_ne}{1+G_n/A}$. ¦ Turn off the input: $R_1$ goes to ground in both circuits, so they are the **same** circuit. $v_o=A\left(e-\frac{v_o}{G_n}\right)$, so $v_o=\frac{G_ne}{1+G_n/A}$.
. Pembagi $\frac1{1+G_n/A}$ juga mengalikan sinyalnya di kedua rangkaian. Kurangnya dari 1 adalah $\frac{G_n/A}{1+G_n/A}$. $\blacksquare$ ¦ The factor $\frac1{1+G_n/A}$ multiplies the signal in both circuits too. Its shortfall from 1 is $\frac{G_n/A}{1+G_n/A}$. $\blacksquare$
. **Batas berlakunya:** $A$ turun sejak beberapa hertz. Galat 0.01% di DC bisa jadi 1% di 1 kHz. ¦ **Where it stops:** $A$ falls from a few hertz upwards. A 0.01% error at DC can be 1% at 1 kHz.
}
{= Op-amp murah ($A_0=10^5$, 2 mV) dipakai untuk penguatan 1000. Berapa galat penguatan dan offset keluarannya? ¦ A cheap op-amp ($A_0=10^5$, 2 mV) is used for a gain of 1000. What are the gain error and output offset?
. $\frac{1000}{10^5}=1\%$: penguatannya 990. Offsetnya $1000\cdot2$ mV $=2$ V. Untuk sinyal termokopel 1 mV, offsetnya dua kali lebih besar dari sinyal. ¦ $\frac{1000}{10^5}=1\%$: the gain is 990. The offset is $1000\cdot2$ mV $=2$ V. For a 1 mV thermocouple signal, the offset is twice the signal.
}
# Arus bias ¦ Bias current
{! Resistor $R_3=R_1\parallel R_2$ seri dengan masukan $+$ menghilangkan pengaruh arus bias yang sama di kedua masukan. Sisanya $R_2I_{OS}$. ¦ A resistor $R_3=R_1\parallel R_2$ in series with the $+$ input removes the effect of equal bias currents. What remains is $R_2I_{OS}$.
. **Asumsi:** arus DC $I_+$, $I_-$ masuk ke op-amp ideal, sinyal dimatikan. ¦ **Assumption:** DC currents $I_+$, $I_-$ into an otherwise ideal op-amp, signal off.
. $v_+=-I_+R_3=v_-$. KCL di masukan $-$: $\frac{v_o-v_-}{R_2}=I_-+\frac{v_-}{R_1}$, jadi $v_o=I_-R_2-I_+R_3\left(1+\frac{R_2}{R_1}\right)$. ¦ $v_+=-I_+R_3=v_-$. KCL at the $-$ input: $\frac{v_o-v_-}{R_2}=I_-+\frac{v_-}{R_1}$, so $v_o=I_-R_2-I_+R_3\left(1+\frac{R_2}{R_1}\right)$.
. Dengan $R_3=\frac{R_1R_2}{R_1+R_2}$ suku kedua jadi $I_+R_2$. Yang tinggal $(I_--I_+)R_2=R_2I_{OS}$. $\blacksquare$ ¦ With $R_3=\frac{R_1R_2}{R_1+R_2}$ the second term becomes $I_+R_2$. What remains is $(I_--I_+)R_2=R_2I_{OS}$. $\blacksquare$
. **Batas berlakunya:** op-amp FET punya $I_B$ dan $I_{OS}$ yang sama kecilnya. Di sana $R_3$ hanya menambah derau. ¦ **Where it stops:** a FET op-amp has $I_B$ and $I_{OS}$ of the same tiny size. There $R_3$ only adds noise.
}
# Kecepatan ¦ Speed
. Dua batas yang berbeda. Untuk sinyal **kecil**: lebar pita $\frac{f_u}{G_n}$. Untuk sinyal **besar**: slew rate, $2\pi fA\le SR$. Yang lebih kecil yang menang. ¦ There are two different limits. For **small** signals: a bandwidth of $\frac{f_u}{G_n}$. For **large** ones: slew rate, $2\pi fA\le SR$. The smaller wins.
& an-galat Penguatan loop terbuka dan tertutup. Geser penguatannya: jarak di antara kedua garis adalah penguatan loop, persediaan ketelitianmu. ¦ Open-loop and closed-loop gain. Move the gain: the distance between the lines is the loop gain, your reserve of accuracy.
{= $f_u=1$ MHz, $SR=0.5$ V/µs, penguatan 10, keluaran 10 V puncak. Sampai frekuensi berapa? ¦ $f_u=1$ MHz, $SR=0.5$ V/µs, a gain of 10, 10 V peak output. Up to which frequency?
. Sinyal kecil: 100 kHz. Slew: $\frac{5\cdot10^5}{2\pi\cdot10}=8$ kHz. Untuk keluaran 10 V slew rate dua belas kali lebih ketat. Keduanya bertemu di amplitudo 0.8 V. ¦ Small signal: 100 kHz. Slew: $\frac{5\cdot10^5}{2\pi\cdot10}=8$ kHz. At 10 V output the slew rate is twelve times stricter. They meet at an amplitude of 0.8 V.
}
# Anggaran galat ¦ The error budget
. Tulis semua galat sebagai tegangan di masukan, lalu jumlahkan. Contoh untuk penguat 100 kali dari sumber 10 kΩ dan sinyal 10 mV: ¦ Write every error as a voltage at the input and add them up. An example for a gain of 100 from a 10 kΩ source with a 10 mV signal:
| Sumber ¦ Source | Hitungan ¦ Calculation | Di masukan ¦ At the input |
| $V_{OS}$ 25 µV | langsung ¦ directly | 25 µV |
| Drift 0.5 µV/K, 40 K | $0.5\cdot40$ | 20 µV |
| $I_B$ 1 nA di 10 kΩ ¦ $I_B$ 1 nA in 10 kΩ | $I_BR_s$ | 10 µV |
| $A_0=10^6$ | $10\ \text{mV}\cdot10^{-4}$ | 1 µV |
| Jumlah ¦ Total | | 56 µV = 0.56% |
. Yang terbesar yang diperbaiki dulu. Di sini mengganti op-amp dengan $A_0$ lebih besar nggak ada gunanya. ¦ Fix the largest first. Here an op-amp with a larger $A_0$ would do nothing.
# Tantangan ¦ Challenges
{ Integrator dengan $R=100$ kΩ, $C=1$ µF, op-amp $V_{OS}=2$ mV dan $I_B=50$ nA. Masukannya di ground. Berapa lama sampai keluarannya jenuh di 12 V? Bagaimana memperbaikinya? ¦ An integrator with $R=100$ kΩ, $C=1$ µF, op-amp $V_{OS}=2$ mV and $I_B=50$ nA. Its input is grounded. How long until the output saturates at 12 V? How do you fix it?
. Arus ke kapasitor paling buruk $\frac{2\ \text{mV}}{100\ \text k}+50\ \text{nA}=70$ nA: 70 mV per detik, jadi 171 detik. ¦ The worst capacitor current is $\frac{2\ \text{mV}}{100\ \text k}+50\ \text{nA}=70$ nA: 70 mV per second, so 171 seconds.
. Resistor besar sejajar $C$ membatasi penguatan DC (10 MΩ memberi 0.7 V tetap), dengan harga: di bawah $\frac1{2\pi R_FC}=16$ mHz ia bukan integrator lagi. ¦ A large resistor across $C$ limits the DC gain (10 MΩ gives a steady 0.7 V), at a price: below $\frac1{2\pi R_FC}=16$ mHz it is no longer an integrator.
}
{ Penguatan 1000 dari op-amp 1 MHz: bandingkan satu tahap dengan tiga tahap penguatan 10. Berapa lebar pitanya? ¦ A gain of 1000 from 1 MHz op-amps: compare one stage with three stages of 10. What are the bandwidths?
. Satu tahap: 1 kHz. Tiga tahap: masing-masing 100 kHz, bersama $100\sqrt{2^{1/3}-1}=51$ kHz. Lima puluh kali lebih lebar. ¦ One stage: 1 kHz. Three stages: 100 kHz each, together $100\sqrt{2^{1/3}-1}=51$ kHz. Fifty times wider.
. Offsetnya hampir sama: tahap pertama yang menentukan, $1000V_{OS}$, tahap kedua hanya menambah $100V_{OS}$. ¦ The offset is almost the same: the first stage dominates with $1000V_{OS}$, the second adds only $100V_{OS}$.
}
{ Penguat membalik $-1$ dan pengikut memakai op-amp yang sama. Kenapa lebar pita pengikut dua kali lebih besar? ¦ An inverting amplifier of $-1$ and a follower use the same op-amp. Why does the follower have twice the bandwidth?
. Yang menentukan penguatan **derau**, bukan penguatan sinyal: $G_n=2$ untuk pembalik, 1 untuk pengikut. Jadi $\frac{f_u}2$ melawan $f_u$. $\blacksquare$ ¦ What counts is the **noise** gain, not the signal gain: $G_n=2$ for the inverter, 1 for the follower. So $\frac{f_u}2$ against $f_u$. $\blacksquare$
. Hal yang sama terjadi pada penjumlah: tiap masukan tambahan memperkecil $R_1$ dan menurunkan lebar pita semua masukan. ¦ The same happens in a summing amplifier: every extra input lowers $R_1$ and with it the bandwidth of all inputs.
}
? Penguatan $-50$. Penguatan deraunya? ¦ A gain of $-50$. Its noise gain?
+ 51
- 50
- 49
- 1
^ $1+\frac{R_2}{R_1}$.
? $A_0=10^5$, penguatan derau 100. Galat DC-nya? ¦ $A_0=10^5$, noise gain 100. The DC error?
+ 0.1%
- 1%
- 10%
- 0.001%
^ $\frac{100}{10^5}$.
? Sumbernya 10 MΩ (elektrode pH). Op-amp yang dipilih ¦ The source is 10 MΩ (a pH electrode). The op-amp to choose
+ Masukan FET ¦ FET input
- Yang $V_{OS}$-nya paling kecil ¦ The one with the smallest $V_{OS}$
- Yang paling cepat ¦ The fastest
- Yang slew rate-nya terbesar ¦ The one with the largest slew rate
^ 1 nA sudah memberi 10 mV. ¦ 1 nA already gives 10 mV.
? Keluaran sinus berubah jadi segitiga saat amplitudonya dinaikkan. Penyebabnya ¦ A sine output turns into a triangle as its amplitude grows. The cause
+ Slew rate
- Offset
- Arus bias ¦ Bias current
- Penguatan DC terbatas ¦ Finite DC gain
^ Kemiringannya sudah mentok. ¦ The slope has hit its limit.
? Fungsi $R_3=R_1\parallel R_2$ di masukan $+$ ¦ The purpose of $R_3=R_1\parallel R_2$ at the $+$ input
+ Membatalkan pengaruh arus bias ¦ Cancelling the effect of bias current
- Menaikkan lebar pita ¦ Raising the bandwidth
- Menghilangkan $V_{OS}$ ¦ Removing $V_{OS}$
- Menurunkan derau ¦ Lowering the noise
^ Yang tersisa hanya selisihnya, $I_{OS}$. ¦ Only the difference $I_{OS}$ remains.
? Penguatan 20 dari op-amp 4 MHz. Lebar pitanya? ¦ A gain of 20 from a 4 MHz op-amp. The bandwidth?
+ 200 kHz
- 4 MHz
- 80 MHz
- 20 kHz
^ $\frac{4\ \text{MHz}}{20}$.
`),
];
