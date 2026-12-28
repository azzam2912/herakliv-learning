// Exam problems on solid-state circuits; format in ../circuits/exam.js, checks in tests/solid.js. V_t = 25.85 mV.
import { exam, part, r } from '../circuits/exam.js';

const { PI, atan, exp, log, log10, sqrt } = Math;
const VT = 0.02585;
const DEG = 180 / PI;
const HEAT = [r`$V_t=25.85$ mV.`, r`$V_t=25.85$ mV.`];
const par = (a, b) => (a * b) / (a + b);

const implant = 2 * PI * 40e3 * 20e-12;
const wiper = sqrt(0.1);
const tail741 = 14.185e-6;
const lidar = sqrt((2 * PI * 1e9) / (20e3 * 4e-12));

export const SOLID_CORE_EXAMS = [
  exam('ss-x-model', 'ss-model', 40, ['Penguat di dalam tubuh', 'An amplifier inside the body'],
    [r`Penguat yang ditanam di kepala merekam sinyal otak dan harus hidup bertahun-tahun dari baterai kecil. Karena itu arusnya harus sesedikit mungkin. Hasil kali penguatan dan lebar pitanya (GBW) harus 40 kHz dengan beban $C_L=20$ pF. Untuk penguat satu tahap $GBW=\frac{g_m}{2\pi C_L}$.

Transistor masukannya MOSFET dengan faktor kemiringan $n=1.35$ dan $\mu C_{ox}=250$ µA/V². Tingkat inversi dinyatakan dengan koefisien $IC=\frac I{I_S}$, dengan $I_S=2n\mu C_{ox}V_t^2\frac WL$. Di bawah sekitar 0.1 transistor bekerja di inversi lemah, dan di atas 10 di inversi kuat. Perancangnya memilih $IC=0.1$.

Satu rumus berlaku untuk semua tingkat inversi:

$$I=I_S\ln^2\left(1+e^{\frac{V_{GS}-V_T}{2nV_t}}\right),\qquad\frac{g_m}I=\frac{1-e^{-\sqrt{IC}}}{nV_t\sqrt{IC}}$$`,
    r`An amplifier implanted in the head records brain signals and has to live for years on a small battery. Its current must therefore be as small as possible. The product of its gain and bandwidth (GBW) has to be 40 kHz with a load of $C_L=20$ pF. For a single-stage amplifier $GBW=\frac{g_m}{2\pi C_L}$.

Its input transistors are MOSFETs with a slope factor $n=1.35$ and $\mu C_{ox}=250$ µA/V². The level of inversion is expressed by the coefficient $IC=\frac I{I_S}$, with $I_S=2n\mu C_{ox}V_t^2\frac WL$. Below about 0.1 a transistor works in weak inversion, and above 10 in strong inversion. The designer chooses $IC=0.1$.

One formula covers all levels of inversion:

$$I=I_S\ln^2\left(1+e^{\frac{V_{GS}-V_T}{2nV_t}}\right),\qquad\frac{g_m}I=\frac{1-e^{-\sqrt{IC}}}{nV_t\sqrt{IC}}$$`], {}, HEAT,
    part([r`Berapa $g_m$ yang diperlukan, dalam µS?`, r`What $g_m$ is needed, in µS?`], '', implant * 1e6, [r`$g_m=2\pi\cdot GBW\cdot C_L=2\pi\cdot40\ \text{kHz}\cdot20\ \text{pF}=5.03$ µS.`, r`$g_m=2\pi\cdot GBW\cdot C_L=2\pi\cdot40\ \text{kHz}\cdot20\ \text{pF}=5.03$ µS.`]),
    part([r`Berapa arus setiap transistor masukannya?`, r`What is the current of each input transistor?`], 'A', (implant * 1.35 * VT * wiper) / (1 - exp(-wiper)), [r`Dengan $\sqrt{IC}=0.316$: $\frac{g_m}I=\frac{1-e^{-0.316}}{1.35\cdot0.02585\cdot0.316}=24.6$ /V. Jadi $I=\frac{5.03\ \mu\text S}{24.6}=205$ nA.`, r`With $\sqrt{IC}=0.316$: $\frac{g_m}I=\frac{1-e^{-0.316}}{1.35\cdot0.02585\cdot0.316}=24.6$ /V. So $I=\frac{5.03\ \mu\text S}{24.6}=205$ nA.`]),
    part([r`Berapa perbandingan $\frac WL$ transistor itu?`, r`What is the ratio $\frac WL$ of that transistor?`], '', 4.5363, [r`Untuk $\frac WL=1$ nilai $I_S=2n\mu C_{ox}V_t^2=0.451$ µA. Karena $I=IC\cdot I_S$, $\frac WL=\frac{0.205}{0.1\cdot0.451}=4.5$.`, r`For $\frac WL=1$ the value of $I_S$ is $2n\mu C_{ox}V_t^2=0.451$ µA. Since $I=IC\cdot I_S$, $\frac WL=\frac{0.205}{0.1\cdot0.451}=4.5$.`]),
    part([r`Berapa $V_{GS}-V_T$ transistor itu?`, r`What is $V_{GS}-V_T$ of that transistor?`], 'V', 2 * 1.35 * VT * log(exp(wiper) - 1), [r`Dari rumus arusnya $\sqrt{IC}=\ln\left(1+e^{(V_{GS}-V_T)/2nV_t}\right)$, sehingga $V_{GS}-V_T=2nV_t\ln\left(e^{\sqrt{0.1}}-1\right)=-69$ mV. Transistornya bekerja di bawah ambang.`, r`From the current formula $\sqrt{IC}=\ln\left(1+e^{(V_{GS}-V_T)/2nV_t}\right)$, so $V_{GS}-V_T=2nV_t\ln\left(e^{\sqrt{0.1}}-1\right)=-69$ mV. The transistor works below threshold.`]),
    part([r`Dua transistor seperti itu membentuk pasangan masukan di catu 2.5 V. Berapa dayanya?`, r`Two such transistors form the input pair on a 2.5 V supply. What is their power?`], 'W', 1.02305e-6, [r`$2\cdot205\ \text{nA}\cdot2.5\ \text V=1.02$ µW.`, r`$2\cdot205\ \text{nA}\cdot2.5\ \text V=1.02$ µW.`]),
    part([r`Arus berapa yang diperlukan transistor bipolar untuk $g_m$ yang sama?`, r`What current does a bipolar transistor need for the same $g_m$?`], 'A', implant * VT, [r`Untuk transistor bipolar $g_m=\frac{I_C}{V_t}$, sehingga $I_C=5.03\ \mu\text S\cdot25.85\ \text{mV}=130$ nA. Ini lebih sedikit, tetapi arus basisnya akan mengalir lewat elektroda di otak. Karena itu penguat seperti ini tetap memakai MOSFET.`, r`For a bipolar transistor $g_m=\frac{I_C}{V_t}$, so $I_C=5.03\ \mu\text S\cdot25.85\ \text{mV}=130$ nA. This is less, but its base current would flow through the electrode in the brain. That is why such amplifiers still use MOSFETs.`])),
  exam('ss-x-kaskode', 'ss-kaskode', 45, ['Tiga cara menahan arus', 'Three ways to hold a current'],
    [r`Sumber arus yang baik punya hambatan keluaran yang besar: arusnya hampir tidak berubah kalau tegangannya berubah. Soal ini membandingkan beberapa cara mencapainya.

Transistor bipolarnya bekerja di 0.5 mA dengan $\beta=120$ dan tegangan Early $V_A=60$ V. MOSFET-nya punya $g_m=1$ mS dan $r_o=40$ kΩ, dan efek badannya diabaikan.

Semua cara itu memakai satu hal yang sama: ada hambatan $R$ di bawah source atau emitor. Kalau arus keluarannya naik, tegangan di $R$ naik juga, dan itu mengurangi $V_{GS}$ atau $V_{BE}$. Untuk MOSFET hambatan keluarannya menjadi

$$R_{out}=r_o+(1+g_mr_o)R$$

Untuk transistor bipolar rumusnya sama, dengan $R\parallel r_\pi$ di tempat $R$, karena sebagian arus lewat basisnya. Kaskode adalah susunan yang memakai transistor lain sebagai $R$ itu.`,
    r`A good current source has a large output resistance: its current hardly changes when its voltage does. This problem compares several ways to achieve that.

The bipolar transistors work at 0.5 mA with $\beta=120$ and an Early voltage $V_A=60$ V. The MOSFETs have $g_m=1$ mS and $r_o=40$ kΩ, and their body effect is neglected.

All these ways use the same idea: there is a resistance $R$ below the source or emitter. If the output current rises, so does the voltage across $R$, and that reduces $V_{GS}$ or $V_{BE}$. For a MOSFET the output resistance becomes

$$R_{out}=r_o+(1+g_mr_o)R$$

For a bipolar transistor the formula is the same with $R\parallel r_\pi$ in place of $R$, because part of the current goes through its base. A cascode is an arrangement that uses another transistor as this $R$.`], {}, HEAT,
    part([r`Sebuah transistor bipolar punya resistor emitor 1 kΩ, dan basisnya dijaga di tegangan tetap. Berapa hambatan keluarannya?`, r`A bipolar transistor has a 1 kΩ emitter resistor, and its base is held at a fixed voltage. What is its output resistance?`], 'Ω', 2.1198e6, [r`$g_m=\frac{0.5}{25.85}=19.3$ mS, $r_o=\frac{60}{0.5\ \text{mA}}=120$ kΩ, dan $r_\pi=\frac{120}{19.3\ \text{mS}}=6.20$ kΩ. Jadi $1\parallel6.20=0.861$ kΩ, $g_mr_o=2321$, dan $R_{out}=120+2322\cdot0.861=2120$ kΩ.`, r`$g_m=\frac{0.5}{25.85}=19.3$ mS, $r_o=\frac{60}{0.5\ \text{mA}}=120$ kΩ, and $r_\pi=\frac{120}{19.3\ \text{mS}}=6.20$ kΩ. So $1\parallel6.20=0.861$ kΩ, $g_mr_o=2321$, and $R_{out}=120+2322\cdot0.861=2120$ kΩ.`]),
    part([r`Resistornya diganti transistor bipolar kedua yang sama, sehingga terbentuk kaskode. Berapa hambatan keluarannya?`, r`The resistor is replaced by a second equal bipolar transistor, which forms a cascode. What is its output resistance?`], 'Ω', 13.818e6, [r`Sekarang $R=r_o=120$ kΩ, dan $120\parallel6.20=5.90$ kΩ. $R_{out}=120+2322\cdot5.90\ \text{kΩ}=13.8$ MΩ.

Batas atasnya $\beta r_o=14.4$ MΩ, karena $R\parallel r_\pi$ tidak bisa melebihi $r_\pi$. Transistor bipolar ketiga hampir tidak berguna lagi.`, r`Now $R=r_o=120$ kΩ, and $120\parallel6.20=5.90$ kΩ. $R_{out}=120+2322\cdot5.90\ \text{kΩ}=13.8$ MΩ.

The upper limit is $\beta r_o=14.4$ MΩ, because $R\parallel r_\pi$ cannot exceed $r_\pi$. A third bipolar transistor would be of little use.`]),
    part([r`Kaskode bipolar itu dipakai sebagai penguat: sinyalnya masuk ke basis transistor bawah, dan bebannya sumber arus ideal. Berapa besar penguatannya, kalau arus basis transistor atas ikut dihitung?`, r`That bipolar cascode serves as an amplifier: the signal enters the base of the lower transistor, and the load is an ideal current source. What is the size of its gain, if the base current of the upper transistor is included?`], '', 264950, [r`Arus sinyal $g_mv$ dari transistor bawah terbagi. Sebagian kecil hilang lewat $r_o$ transistor bawah dan $r_\pi$ transistor atas, dan 0.991 bagian sampai ke keluaran. Penguatannya $0.991\cdot g_mR_{out}=0.991\cdot267\,270=2.65\cdot10^5$.`, r`The signal current $g_mv$ of the lower transistor divides. A small part is lost through the lower transistor's $r_o$ and the upper one's $r_\pi$, and a fraction of 0.991 reaches the output. The gain is $0.991\cdot g_mR_{out}=0.991\cdot267\,270=2.65\cdot10^5$.`]),
    part([r`Tiga MOSFET ditumpuk, masing-masing dengan gerbang di tegangan tetap. Berapa hambatan keluaran tumpukan itu?`, r`Three MOSFETs are stacked, each with its gate at a fixed voltage. What is the output resistance of the stack?`], 'Ω', 68.92e6, [r`Rumusnya dipakai dua kali. Dua transistor memberi $40+41\cdot40=1680$ kΩ, dan yang ketiga $40+41\cdot1680=68\,920$ kΩ. MOSFET tidak punya arus gerbang, sehingga setiap lapis mengalikan hambatannya sekitar $g_mr_o$ kali.`, r`The formula is used twice. Two transistors give $40+41\cdot40=1680$ kΩ, and the third $40+41\cdot1680=68\,920$ kΩ. MOSFETs have no gate current, so every layer multiplies the resistance by about $g_mr_o$.`]),
    part([r`Sekarang hanya ada **dua** MOSFET, tetapi sebuah penguat pembantu dengan penguatan 50 mengukur source transistor atas dan menggerakkan gerbangnya ke arah yang berlawanan. Berapa hambatan keluarannya?`, r`Now there are only **two** MOSFETs, but a helper amplifier with a gain of 50 measures the source of the upper transistor and drives its gate in the opposite direction. What is the output resistance?`], 'Ω', 40e3 + (1 + 40 * 51) * 40e3, [r`Kalau source-nya naik $v$, gerbangnya turun $50v$, sehingga $V_{GS}$ berubah $51v$. Transistor atas bekerja seolah-olah $g_m$-nya 51 kali lebih besar: $R_{out}=40+(1+40\cdot51)\cdot40=81\,680$ kΩ. Itu lebih besar daripada tumpukan tiga transistor, dan tidak memerlukan tegangan tambahan.`, r`If the source rises by $v$, the gate falls by $50v$, so $V_{GS}$ changes by $51v$. The upper transistor acts as if its $g_m$ were 51 times larger: $R_{out}=40+(1+40\cdot51)\cdot40=81\,680$ kΩ. That is more than the stack of three, and it needs no additional voltage.`])),
  exam('ss-x-oct', 'ss-oct', 45, ['Seberapa baik taksirannya?', 'How good is the estimate?'],
    [r`Metode konstanta waktu hubung terbuka menaksir lebar pita sebuah penguat tanpa menghitung fungsi transfernya. Untuk setiap kapasitor kita cari hambatan yang dilihatnya saat kapasitor lain dilepas, lalu $f\approx\frac1{2\pi\sum\tau}$. Soal ini membandingkan taksiran itu dengan nilai yang tepat.

Penguatnya emitor bersama dengan transistor bipolar di $I_C=2$ mA dan $\beta=120$. Efek Early dan hambatan basisnya diabaikan. Sinyalnya datang dari sumber dengan $R_s=600$ Ω. Kapasitansinya:

| Kapasitor | Di antara | Nilai |
| $C_\pi$ | basis dan emitor (ground) | 30 pF |
| $C_\mu$ | basis dan kolektor | 1.5 pF |
| $C_L$ | kolektor dan ground | 8 pF |

Hambatan di kolektornya $R_L=2$ kΩ. Hambatan $r_\pi=\frac\beta{g_m}$ ada di antara basis dan ground.`,
    r`The method of open-circuit time constants estimates the bandwidth of an amplifier without finding its transfer function. For every capacitor we find the resistance it sees while the others are removed, and then $f\approx\frac1{2\pi\sum\tau}$. This problem compares the estimate with the exact value.

The amplifier is a common-emitter stage with a bipolar transistor at $I_C=2$ mA and $\beta=120$. Its Early effect and base resistance are neglected. The signal comes from a source with $R_s=600$ Ω. The capacitances are:

| Capacitor | Between | Value |
| $C_\pi$ | base and emitter (ground) | 30 pF |
| $C_\mu$ | base and collector | 1.5 pF |
| $C_L$ | collector and ground | 8 pF |

The resistance at the collector is $R_L=2$ kΩ. The resistance $r_\pi=\frac\beta{g_m}$ lies between the base and ground.`], {}, HEAT,
    part([r`Berapa hambatan yang dilihat $C_\mu$?`, r`What resistance does $C_\mu$ see?`], 'Ω', 69378, [r`$g_m=\frac2{25.85}=77.4$ mS dan $r_\pi=1551$ Ω, sehingga hambatan di basis $R_0=600\parallel1551=433$ Ω.

Arus uji $i$ masuk ke basis dan keluar dari kolektor. Tegangan basisnya $iR_0$, dan kolektornya $-(i+g_miR_0)R_L$. Selisihnya memberi $R_0+R_L+g_mR_0R_L=69.4$ kΩ.`, r`$g_m=\frac2{25.85}=77.4$ mS and $r_\pi=1551$ Ω, so the resistance at the base is $R_0=600\parallel1551=433$ Ω.

A test current $i$ enters the base and leaves the collector. The base voltage is $iR_0$, and the collector is at $-(i+g_miR_0)R_L$. The difference gives $R_0+R_L+g_mR_0R_L=69.4$ kΩ.`]),
    part([r`Berapa jumlah ketiga konstanta waktunya?`, r`What is the sum of the three time constants?`], 's', 133.05e-9, [r`$C_\pi R_0=13.0$ ns, $C_\mu\cdot69.4\ \text{kΩ}=104.1$ ns, dan $C_LR_L=16.0$ ns. Jumlahnya 133 ns. Kapasitor terkecil, $C_\mu$, menyumbang 78%.`, r`$C_\pi R_0=13.0$ ns, $C_\mu\cdot69.4\ \text{kΩ}=104.1$ ns and $C_LR_L=16.0$ ns. The sum is 133 ns. The smallest capacitor, $C_\mu$, contributes 78%.`]),
    part([r`Berapa taksiran lebar pitanya?`, r`What is the estimated bandwidth?`], 'Hz', 1.1962e6, [r`$f=\frac1{2\pi\cdot133\ \text{ns}}=1.20$ MHz.`, r`$f=\frac1{2\pi\cdot133\ \text{ns}}=1.20$ MHz.`]),
    part([r`Berapa lebar pita −3 dB yang **tepat** dari fungsi transfer lengkapnya?`, r`What is the **exact** −3 dB bandwidth from the complete transfer function?`], 'Hz', 1.2139e6, [r`Penyebutnya $1+b_1s+b_2s^2$ dengan $b_1=133$ ns, yaitu jumlah tadi, dan

$$b_2=R_0R_L\left(C_\pi C_\mu+C_\pi C_L+C_\mu C_L\right)=2.58\cdot10^{-16}\ \text s^2$$

Pole pertamanya di dekat $\frac1{b_1-b_2/b_1}$ dan yang kedua jauh lebih tinggi. Titik −3 dB-nya di 1.214 MHz. Taksirannya hanya 1.5% terlalu kecil, karena satu pole jauh lebih rendah daripada yang lain.`, r`The denominator is $1+b_1s+b_2s^2$ with $b_1=133$ ns, the sum found above, and

$$b_2=R_0R_L\left(C_\pi C_\mu+C_\pi C_L+C_\mu C_L\right)=2.58\cdot10^{-16}\ \text s^2$$

The first pole lies near $\frac1{b_1-b_2/b_1}$ and the second much higher. The −3 dB point is at 1.214 MHz. The estimate is only 1.5% too low, because one pole is far below the other.`]),
    part([r`Sebuah transistor kaskode yang sama dipasang di antara kolektor dan beban. Kolektor transistor bawah sekarang hanya melihat $\frac1{g_m}$. $C_\mu$ kaskode menambah 1.5 pF ke $C_L$, dan $C_\pi$-nya menambah 30 pF di emitornya. Berapa taksiran lebar pitanya sekarang?`, r`An equal cascode transistor is placed between the collector and the load. The collector of the lower transistor now sees only $\frac1{g_m}$. The cascode's $C_\mu$ adds 1.5 pF to $C_L$, and its $C_\pi$ adds 30 pF at its emitter. What is the estimated bandwidth now?`], 'Hz', 1 / (2 * PI * 33.67e-9),
      [r`Dengan $\frac1{g_m}=12.9$ Ω di tempat $R_L$, $C_\mu$ melihat $R_0+\frac1{g_m}+R_0=879$ Ω. Keempat konstanta waktunya:

| Kapasitor | Hambatan | $\tau$ |
| $C_\pi$ | 433 Ω | 13.0 ns |
| $C_\mu$ | 879 Ω | 1.32 ns |
| $C_\pi$ kaskode | 12.9 Ω | 0.39 ns |
| $C_L$ dan $C_\mu$ kaskode | 2 kΩ | 19.0 ns |

Jumlahnya 33.7 ns, sehingga $f=4.73$ MHz: empat kali lebih lebar dengan penguatan yang hampir sama.`, r`With $\frac1{g_m}=12.9$ Ω in place of $R_L$, $C_\mu$ sees $R_0+\frac1{g_m}+R_0=879$ Ω. The four time constants are:

| Capacitor | Resistance | $\tau$ |
| $C_\pi$ | 433 Ω | 13.0 ns |
| $C_\mu$ | 879 Ω | 1.32 ns |
| $C_\pi$ of the cascode | 12.9 Ω | 0.39 ns |
| $C_L$ and $C_\mu$ of the cascode | 2 kΩ | 19.0 ns |

They add up to 33.7 ns, so $f=4.73$ MHz: four times as wide with nearly the same gain.`])),
  exam('ss-x-sct', 'ss-sct', 40, ['Membagi mikrofarad', 'Sharing microfarads'],
    [r`Kapasitor kopling dan bypass memotong frekuensi rendah sebuah penguat. Metode konstanta waktu hubung singkat menaksir batas bawah pitanya: untuk setiap kapasitor kita cari hambatan $R_i$ yang dilihatnya saat kapasitor lain dihubung singkat, lalu $\omega_L\approx\sum\frac1{R_iC_i}$.

Penguatnya emitor bersama di $I_C=0.5$ mA dengan $\beta=200$ dan tanpa efek Early. Sinyal dari sumber dengan hambatan 2 kΩ masuk lewat $C_1$ ke basis. Kedua resistor bias di basis bersama-sama 30 kΩ. Emitornya punya $R_E=2.2$ kΩ ke ground, paralel dengan $C_E$. Kolektornya punya $R_C=10$ kΩ ke catu, dan $C_2$ meneruskan sinyalnya ke beban 20 kΩ.

Batas bawah $f_L$ harus 50 Hz. Kita ingin mencapainya dengan jumlah kapasitansi $C_1+C_E+C_2$ yang sekecil mungkin.`,
    r`Coupling and bypass capacitors cut off the low frequencies of an amplifier. The method of short-circuit time constants estimates the lower limit of the band: for every capacitor we find the resistance $R_i$ it sees while the others are short-circuited, and then $\omega_L\approx\sum\frac1{R_iC_i}$.

The amplifier is a common-emitter stage at $I_C=0.5$ mA with $\beta=200$ and no Early effect. The signal from a source with a resistance of 2 kΩ enters the base through $C_1$. The two bias resistors at the base together amount to 30 kΩ. The emitter has $R_E=2.2$ kΩ to ground, in parallel with $C_E$. The collector has $R_C=10$ kΩ to the supply, and $C_2$ passes the signal on to a load of 20 kΩ.

The lower limit $f_L$ has to be 50 Hz. We want to reach it with the smallest possible total capacitance $C_1+C_E+C_2$.`], {},
    [r`$V_t=25.85$ mV. Untuk jumlah terkecil dengan $\sum\frac1{R_iC_i}$ yang tetap, setiap $C_i$ harus sebanding dengan $\frac1{\sqrt{R_i}}$.`, r`$V_t=25.85$ mV. For the smallest sum at a fixed $\sum\frac1{R_iC_i}$, every $C_i$ has to be proportional to $\frac1{\sqrt{R_i}}$.`],
    part([r`Berapa hambatan yang dilihat kapasitor masukan $C_1$?`, r`What resistance does the input capacitor $C_1$ see?`], 'Ω', 2e3 + par(30e3, 10340), [r`$C_E$ dihubung singkat, sehingga emitornya di ground dan basisnya melihat $r_\pi=\frac{200\cdot25.85}{0.5}=10.34$ kΩ. Jadi $R_1=2+30\parallel10.34=9.69$ kΩ.`, r`$C_E$ is short-circuited, so the emitter is grounded and the base sees $r_\pi=\frac{200\cdot25.85}{0.5}=10.34$ kΩ. So $R_1=2+30\parallel10.34=9.69$ kΩ.`]),
    part([r`Berapa hambatan yang dilihat kapasitor bypass $C_E$?`, r`What resistance does the bypass capacitor $C_E$ see?`], 'Ω', 59.138, [r`Hambatan sumber dan biasnya $2\parallel30=1.875$ kΩ. Dilihat dari emitor, hambatan di basis dibagi $\beta+1$: $\frac{10.34+1.875}{201}=60.8$ Ω. Paralel dengan 2.2 kΩ hasilnya 59.1 Ω.`, r`The source and bias resistances give $2\parallel30=1.875$ kΩ. Seen from the emitter, the resistance at the base is divided by $\beta+1$: $\frac{10.34+1.875}{201}=60.8$ Ω. In parallel with 2.2 kΩ this is 59.1 Ω.`]),
    part([r`Berapa jumlah kapasitansi terkecil yang memenuhi syarat itu?`, r`What is the smallest total capacitance that meets the requirement?`], 'F', 67.823e-6, [r`$C_2$ melihat $10+20=30$ kΩ. Dengan $C_i=\frac k{\sqrt{R_i}}$ syaratnya $\omega_L=\frac1k\sum\frac1{\sqrt{R_i}}$, sehingga

$$\sum C_i=\frac1{\omega_L}\left(\sum\frac1{\sqrt{R_i}}\right)^2=\frac{(0.01016+0.13004+0.00577)^2}{2\pi\cdot50}=67.8\ \mu\text F$$`, r`$C_2$ sees $10+20=30$ kΩ. With $C_i=\frac k{\sqrt{R_i}}$ the condition is $\omega_L=\frac1k\sum\frac1{\sqrt{R_i}}$, so

$$\sum C_i=\frac1{\omega_L}\left(\sum\frac1{\sqrt{R_i}}\right)^2=\frac{(0.01016+0.13004+0.00577)^2}{2\pi\cdot50}=67.8\ \mu\text F$$`]),
    part([r`Berapa $C_E$ dalam pembagian terbaik itu?`, r`How large is $C_E$ in that best division?`], 'F', 60.42e-6, [r`Bagiannya $\frac{0.13004}{0.14597}=89\%$ dari jumlahnya, yaitu 60.4 µF. Kapasitor yang melihat hambatan terkecil memerlukan kapasitansi terbesar.`, r`Its share is $\frac{0.13004}{0.14597}=89\%$ of the sum, which is 60.4 µF. The capacitor that sees the smallest resistance needs the largest capacitance.`]),
    part([r`Berapa besar penguatan dari sumber ke beban di tengah pita, saat semua kapasitornya bekerja sebagai hubung singkat?`, r`What is the size of the gain from source to load at midband, where all capacitors act as short circuits?`], '', 102.33, [r`Ekuivalen Thévenin di basis adalah $\frac{30}{32}$ dari tegangan sumber dengan hambatan 1.875 kΩ. Bebannya $10\parallel20=6.667$ kΩ, sehingga penguatannya $\frac{30}{32}\cdot\frac{200\cdot6.667}{10.34+1.875}=102$.`, r`The Thévenin equivalent at the base is $\frac{30}{32}$ of the source voltage with a resistance of 1.875 kΩ. The load is $10\parallel20=6.667$ kΩ, so the gain is $\frac{30}{32}\cdot\frac{200\cdot6.667}{10.34+1.875}=102$.`]),
    part([r`$C_E$ lepas dari papannya. Berapa besar penguatannya sekarang?`, r`$C_E$ falls off the board. What is the size of the gain now?`], '', (30 / 32 * 200 * 6666.6667) / (12215 + 201 * 2200), [r`Arus emitornya sekarang lewat $R_E$, sehingga penyebutnya bertambah $(\beta+1)R_E=442$ kΩ. Penguatannya $\frac{30}{32}\cdot\frac{200\cdot6.667}{12.2+442}=2.75$, tidak jauh dari taksiran $\frac{6.67}{2.2}$.`, r`The emitter current now passes $R_E$, so the denominator grows by $(\beta+1)R_E=442$ kΩ. The gain is $\frac{30}{32}\cdot\frac{200\cdot6.667}{12.2+442}=2.75$, not far from the estimate $\frac{6.67}{2.2}$.`])),
];

export const SOLID_OPAMP_EXAMS = [
  exam('ss-x-bias', 'ss-bias', 40, ['Arus dari dirinya sendiri', 'A current from itself'],
    [r`Rangkaian bias sendiri membuat arus yang hampir tidak bergantung pada catunya. Di bagian bawah ada dua transistor npn dengan basis yang disatukan. Luas emitor yang kedua 10 kali yang pertama, dan emitornya punya resistor $R$ ke ground. Di bagian atas sebuah cermin arus memaksa arus keduanya sama.

Karena arusnya sama dan luasnya berbeda, $V_{BE}$ keduanya berbeda sebesar $V_t\ln10$, dan selisih itu jatuh di $R$. Jadi $I=\frac{V_t\ln10}R$. Hambatannya $R=600$ Ω di 300 K, dan naik 1500 ppm per kelvin (1 ppm = $10^{-6}$).

Penguatan loop adalah perubahan relatif arus setelah satu putaran penuh, dibagi perubahan relatif yang memulainya. Kalau nilainya di bawah 1, titik kerjanya stabil.

Dua bagian terakhir memakai versi MOS dengan hukum kuadrat, $I=\frac k2V_{ov}^2$. Transistor keduanya 9 kali lebih lebar, dan $R=1.5$ kΩ.`,
    r`A self-biased circuit makes a current that hardly depends on its supply. In the lower part there are two npn transistors with their bases joined. The emitter area of the second is 10 times that of the first, and its emitter has a resistor $R$ to ground. In the upper part a current mirror forces both currents to be equal.

Since the currents are equal and the areas differ, the two $V_{BE}$ differ by $V_t\ln10$, and this difference falls across $R$. So $I=\frac{V_t\ln10}R$. The resistance is $R=600$ Ω at 300 K, and rises by 1500 ppm per kelvin (1 ppm = $10^{-6}$).

The loop gain is the relative change of the current after one full trip around, divided by the relative change that started it. If it is below 1, the operating point is stable.

The last two parts use a MOS version with the square law, $I=\frac k2V_{ov}^2$. Its second transistor is 9 times wider, and $R=1.5$ kΩ.`], {}, [r`$V_t=25.85$ mV di 300 K, dan nilainya sebanding dengan suhu mutlak $T$.`, r`$V_t=25.85$ mV at 300 K, and it is proportional to the absolute temperature $T$.`],
    part([r`Berapa arusnya di 300 K?`, r`What is the current at 300 K?`], 'A', (VT * log(10)) / 600, [r`$I=\frac{V_t\ln10}R=\frac{25.85\ \text{mV}\cdot2.303}{600\ \Omega}=99.2$ µA.`, r`$I=\frac{V_t\ln10}R=\frac{25.85\ \text{mV}\cdot2.303}{600\ \Omega}=99.2$ µA.`]),
    part([r`Berapa arusnya di 350 K?`, r`What is the current at 350 K?`], 'A', (VT * (350 / 300) * log(10)) / 645, [r`$V_t$ naik $\frac{350}{300}=1.167$ kali, dan $R$ naik $50\cdot0.0015=7.5\%$ menjadi 645 Ω. Arusnya $\frac{30.16\cdot2.303}{645}=107.7$ µA.`, r`$V_t$ rises by a factor $\frac{350}{300}=1.167$, and $R$ by $50\cdot0.0015=7.5\%$ to 645 Ω. The current is $\frac{30.16\cdot2.303}{645}=107.7$ µA.`]),
    part([r`Transistor cermin atasnya punya tegangan Early 100 V. Catunya naik 2 V, dan seluruhnya jatuh di salah satu transistor cermin itu. Berapa persen arusnya naik, dalam pendekatan orde satu?`, r`The transistors of the upper mirror have an Early voltage of 100 V. The supply rises by 2 V, all of it across one of those transistors. By how many percent does the current rise, to first order?`], '%', 2 / log(10), [r`Perbandingan arus cerminnya berubah $\frac2{100}=2\%$, sehingga $I=\frac{V_t}R\ln(10\cdot1.02)$. Perubahan relatifnya $\frac{0.02}{\ln10}=0.87\%$.`, r`The ratio of the mirror changes by $\frac2{100}=2\%$, so $I=\frac{V_t}R\ln(10\cdot1.02)$. The relative change is $\frac{0.02}{\ln10}=0.87\%$.`]),
    part([r`Berapa penguatan loop di titik kerja itu?`, r`What is the loop gain at that operating point?`], '', 1 / (1 + log(10)), [r`Kalau arus di transistor pertama naik sebagian kecil $x$, tegangan basisnya naik $V_tx$. Transistor kedua punya $R$ di emitornya, sehingga arusnya naik $\frac{x}{1+g_mR}$. Di sini $g_mR=\frac{IR}{V_t}=\ln10$. Cerminnya meneruskan perubahan itu, sehingga penguatan loopnya $\frac1{1+\ln10}=0.303$. Titik kerjanya stabil.`, r`If the current in the first transistor rises by a small fraction $x$, its base voltage rises by $V_tx$. The second transistor has $R$ at its emitter, so its current rises by $\frac{x}{1+g_mR}$. Here $g_mR=\frac{IR}{V_t}=\ln10$. The mirror passes this change on, so the loop gain is $\frac1{1+\ln10}=0.303$. The operating point is stable.`]),
    part([r`Berapa $g_m$ transistor pertama di versi MOS, dalam mS?`, r`What is the $g_m$ of the first transistor in the MOS version, in mS?`], '', 8 / 9, [r`Transistor kedua 9 kali lebih lebar, sehingga $V_{ov}$-nya sepertiga: $IR=V_{ov}\left(1-\frac13\right)$. Karena $g_m=\frac{2I}{V_{ov}}$, hasilnya $g_m=\frac2R\left(1-\frac13\right)=0.889$ mS. Nilai ini hanya bergantung pada $R$, tidak pada transistornya.`, r`The second transistor is 9 times wider, so its $V_{ov}$ is a third: $IR=V_{ov}\left(1-\frac13\right)$. Since $g_m=\frac{2I}{V_{ov}}$, we get $g_m=\frac2R\left(1-\frac13\right)=0.889$ mS. This depends only on $R$, not on the transistors.`]),
    part([r`Berapa arus versi MOS itu kalau $k=4$ mA/V² untuk transistor pertama?`, r`What is the current of the MOS version if $k=4$ mA/V² for the first transistor?`], 'A', (8 / 9) ** 2 / 8 * 1e-3, [r`$g_m=kV_{ov}$ dan $I=\frac k2V_{ov}^2$, sehingga $I=\frac{g_m^2}{2k}=\frac{0.889^2}8=98.8$ µA.`, r`$g_m=kV_{ov}$ and $I=\frac k2V_{ov}^2$, so $I=\frac{g_m^2}{2k}=\frac{0.889^2}8=98.8$ µA.`])),
  exam('ss-x-741', 'ss-741', 45, ['741 di catu ±5 V', 'The 741 on ±5 V'],
    [r`Op-amp 741 dirancang untuk catu ±15 V. Soal ini menghitung apa yang terjadi kalau catunya hanya ±5 V.

Arus acuannya mengalir dari catu positif ke catu negatif lewat dua sambungan basis-emitor, masing-masing 0.7 V, dan sebuah resistor 39 kΩ. Dari arus itu sebuah cermin Widlar dengan resistor emitor 5 kΩ membuat arus ekor $I$ untuk tahap masukan.

Tahap masukannya mengubah selisih tegangan masukan menjadi arus dengan transkonduktansi $G_{m1}=\frac I{4V_t}$. Arus itu mengalir ke kapasitor kompensasi $C_c=30$ pF. Karena itu frekuensi penguatan satunya $f_u=\frac{G_{m1}}{2\pi C_c}$, dan slew rate-nya $\frac I{C_c}$. Pada ±15 V arus ekornya sekitar 19 µA dan $f_u$ sekitar 1 MHz.`,
    r`The 741 op-amp was designed for supplies of ±15 V. This problem works out what happens when they are only ±5 V.

Its reference current flows from the positive to the negative supply through two base-emitter junctions of 0.7 V each and a 39 kΩ resistor. From this current a Widlar mirror with a 5 kΩ emitter resistor makes the tail current $I$ of the input stage.

The input stage turns the input voltage difference into a current with a transconductance $G_{m1}=\frac I{4V_t}$. This current flows into the compensation capacitor $C_c=30$ pF. The unity-gain frequency is therefore $f_u=\frac{G_{m1}}{2\pi C_c}$, and the slew rate $\frac I{C_c}$. On ±15 V the tail current is about 19 µA and $f_u$ about 1 MHz.`], {}, HEAT,
    part([r`Berapa arus acuannya di catu ±5 V?`, r`What is the reference current on ±5 V?`], 'A', 8.6 / 39e3, [r`$\frac{10-1.4}{39\ \text{kΩ}}=221$ µA. Pada ±15 V nilainya 733 µA.`, r`$\frac{10-1.4}{39\ \text{kΩ}}=221$ µA. On ±15 V it is 733 µA.`]),
    part([r`Berapa arus ekor $I$ dari cermin Widlar itu?`, r`What is the tail current $I$ from the Widlar mirror?`], 'A', tail741, [r`Selisih $V_{BE}$ jatuh di resistor 5 kΩ: $5000\,I=V_t\ln\frac{220.5\ \mu\text A}I$. Mulai dari $I=15$ µA dan hitung berulang, hasilnya menetap di 14.2 µA. Arus acuannya turun 70%, tetapi arus ekornya hanya 25%, karena logaritmanya.`, r`The difference in $V_{BE}$ falls across the 5 kΩ resistor: $5000\,I=V_t\ln\frac{220.5\ \mu\text A}I$. Starting from $I=15$ µA and repeating, the result settles at 14.2 µA. The reference current falls by 70% but the tail current by only 25%, thanks to the logarithm.`]),
    part([r`Berapa frekuensi penguatan satu $f_u$ sekarang?`, r`What is the unity-gain frequency $f_u$ now?`], 'Hz', tail741 / (4 * VT) / (2 * PI * 30e-12), [r`$G_{m1}=\frac{14.2\ \mu\text A}{4\cdot25.85\ \text{mV}}=137$ µS, sehingga $f_u=\frac{137\ \mu\text S}{2\pi\cdot30\ \text{pF}}=728$ kHz.`, r`$G_{m1}=\frac{14.2\ \mu\text A}{4\cdot25.85\ \text{mV}}=137$ µS, so $f_u=\frac{137\ \mu\text S}{2\pi\cdot30\ \text{pF}}=728$ kHz.`]),
    part([r`Berapa amplitudo terbesar sebuah sinus 20 kHz yang masih bisa diikuti keluarannya tanpa dibatasi slew rate?`, r`What is the largest amplitude of a 20 kHz sine that the output can follow without being limited by the slew rate?`], 'V', tail741 / 30e-12 / (2 * PI * 20e3), [r`$SR=\frac{14.2\ \mu\text A}{30\ \text{pF}}=0.473$ V/µs. Kemiringan terbesar sinusnya $2\pi fA$, sehingga $A=\frac{0.473\cdot10^6}{2\pi\cdot20\,000}=3.76$ V. Untuk audio di catu ±5 V ini masih cukup.`, r`$SR=\frac{14.2\ \mu\text A}{30\ \text{pF}}=0.473$ V/µs. The steepest slope of the sine is $2\pi fA$, so $A=\frac{0.473\cdot10^6}{2\pi\cdot20\,000}=3.76$ V. For audio on ±5 V this is still enough.`]),
    part([r`Dengan $C_c$ berapa $f_u$ kembali menjadi 1 MHz?`, r`With what $C_c$ does $f_u$ return to 1 MHz?`], 'F', tail741 / (4 * VT) / (2 * PI * 1e6), [r`$C_c=\frac{G_{m1}}{2\pi f_u}=\frac{137\ \mu\text S}{2\pi\cdot10^6}=21.8$ pF.`, r`$C_c=\frac{G_{m1}}{2\pi f_u}=\frac{137\ \mu\text S}{2\pi\cdot10^6}=21.8$ pF.`]),
    part([r`Pole kedua op-ampnya dianggap tetap di 3 MHz. Berapa margin fase op-amp itu sebagai pengikut tegangan, dihitung di 1 MHz?`, r`The second pole of the op-amp is assumed to stay at 3 MHz. What is the phase margin of the op-amp as a voltage follower, evaluated at 1 MHz?`], '°', 90 - DEG * atan(1 / 3), [r`Pole pertama menggeser fasenya 90°, dan yang kedua $\arctan\frac13=18.4°$. Marginnya $180°-90°-18.4°=71.6°$.`, r`The first pole shifts the phase by 90°, and the second by $\arctan\frac13=18.4°$. The margin is $180°-90°-18.4°=71.6°$.`])),
  exam('ss-x-kompensasi', 'ss-kompensasi', 45, ['Zero yang dipindah-pindah', 'A zero on the move'],
    [r`Op-amp dua tahap distabilkan dengan kapasitor $C_c$ di antara masukan dan keluaran tahap keduanya. Transkonduktansi tahap pertama $g_{m1}$ dan tahap kedua $g_{m2}=4$ mS. Di sini $C_c=2$ pF dan bebannya $C_L=6$ pF. Frekuensi penguatan satunya $f_u=\frac{g_{m1}}{2\pi C_c}=40$ MHz.

Penguatannya punya tiga hal yang penting untuk kestabilan: pole pertama di frekuensi yang sangat rendah, pole kedua di $p_2=\frac{g_{m2}}{C_L}$ (pendekatan), dan sebuah zero. Zero itu muncul karena sinyal juga bisa menembus langsung lewat $C_c$. Letaknya di $\frac{g_{m2}}{C_c}$ di setengah bidang kanan, sehingga ia mengurangi fase seperti sebuah pole.

Sebuah resistor $R_z$ yang seri dengan $C_c$ memindahkan zero itu ke

$$s_z=\frac1{C_c\left(\frac1{g_{m2}}-R_z\right)}$$

Op-ampnya dipakai sebagai pengikut, sehingga margin fasenya dihitung di $f_u$. Perubahan besar penguatan karena $p_2$ dan zero diabaikan.`,
    r`A two-stage op-amp is stabilised with a capacitor $C_c$ between the input and output of its second stage. The transconductance of the first stage is $g_{m1}$ and that of the second $g_{m2}=4$ mS. Here $C_c=2$ pF and the load is $C_L=6$ pF. The unity-gain frequency is $f_u=\frac{g_{m1}}{2\pi C_c}=40$ MHz.

Three features of the gain matter for stability: a first pole at a very low frequency, a second pole at $p_2=\frac{g_{m2}}{C_L}$ (an approximation), and a zero. The zero arises because the signal can also pass straight through $C_c$. It lies at $\frac{g_{m2}}{C_c}$ in the right half-plane, so it takes away phase as a pole does.

A resistor $R_z$ in series with $C_c$ moves that zero to

$$s_z=\frac1{C_c\left(\frac1{g_{m2}}-R_z\right)}$$

The op-amp is used as a follower, so its phase margin is evaluated at $f_u$. The change in the size of the gain due to $p_2$ and the zero is neglected.`], {}, [r`Sebuah zero di setengah bidang kiri menambah fase sebesar $\arctan\frac{\omega}{\lvert s_z\rvert}$, dan di setengah bidang kanan menguranginya sebanyak itu.`, r`A zero in the left half-plane adds a phase of $\arctan\frac{\omega}{\lvert s_z\rvert}$, and one in the right half-plane takes away as much.`],
    part([r`Berapa $g_{m1}$, dalam mS?`, r`What is $g_{m1}$, in mS?`], '', 2 * PI * 40e6 * 2e-12 * 1e3, [r`$g_{m1}=2\pi f_uC_c=2\pi\cdot40\ \text{MHz}\cdot2\ \text{pF}=0.503$ mS.`, r`$g_{m1}=2\pi f_uC_c=2\pi\cdot40\ \text{MHz}\cdot2\ \text{pF}=0.503$ mS.`]),
    part([r`Pada frekuensi berapa zero itu tanpa $R_z$?`, r`At what frequency is the zero without $R_z$?`], 'Hz', 4e-3 / 2e-12 / 2 / PI, [r`$\frac{g_{m2}}{2\pi C_c}=\frac{4\ \text{mS}}{2\pi\cdot2\ \text{pF}}=318$ MHz.`, r`$\frac{g_{m2}}{2\pi C_c}=\frac{4\ \text{mS}}{2\pi\cdot2\ \text{pF}}=318$ MHz.`]),
    part([r`Berapa margin fasenya tanpa $R_z$?`, r`What is the phase margin without $R_z$?`], '°', 90 - DEG * (atan(2 * PI * 40e6 * 1.5e-9) + atan(2 * PI * 40e6 * 0.5e-9)), [r`$p_2$ ada di $\frac{4\ \text{mS}}{2\pi\cdot6\ \text{pF}}=106$ MHz dan mengurangi $\arctan\frac{40}{106}=20.7°$. Zeronya mengurangi $\arctan\frac{40}{318}=7.2°$. Marginnya $90°-20.7°-7.2°=62.2°$.`, r`$p_2$ is at $\frac{4\ \text{mS}}{2\pi\cdot6\ \text{pF}}=106$ MHz and takes away $\arctan\frac{40}{106}=20.7°$. The zero takes away $\arctan\frac{40}{318}=7.2°$. The margin is $90°-20.7°-7.2°=62.2°$.`]),
    part([r`$R_z$ berapa yang mengirim zero itu ke tak hingga, sehingga akibatnya hilang?`, r`What $R_z$ sends the zero to infinity, so that its effect disappears?`], 'Ω', 250, [r`Penyebut $s_z$ harus nol: $R_z=\frac1{g_{m2}}=250$ Ω.`, r`The denominator of $s_z$ must be zero: $R_z=\frac1{g_{m2}}=250$ Ω.`]),
    part([r`$R_z$ berapa yang meletakkan zero itu di setengah bidang kiri, **tepat di atas** $p_2$, sehingga keduanya saling menghapus?`, r`What $R_z$ places the zero in the left half-plane, **exactly on top of** $p_2$, so that the two cancel?`], 'Ω', 1000, [r`Kita perlu $C_c\left(R_z-\frac1{g_{m2}}\right)=\frac{C_L}{g_{m2}}$, sehingga $R_z=\frac1{g_{m2}}\left(1+\frac{C_L}{C_c}\right)=250\cdot4=1$ kΩ.`, r`We need $C_c\left(R_z-\frac1{g_{m2}}\right)=\frac{C_L}{g_{m2}}$, so $R_z=\frac1{g_{m2}}\left(1+\frac{C_L}{C_c}\right)=250\cdot4=1$ kΩ.`]),
    part([r`$R_z$ itu dipasang, tetapi bebannya ternyata 9 pF. Berapa margin fasenya sekarang?`, r`That $R_z$ is installed, but the load turns out to be 9 pF. What is the phase margin now?`], '°', 90 - DEG * (atan(2 * PI * 40e6 * 2.25e-9) - atan(2 * PI * 40e6 * 1.5e-9)), [r`$p_2$ turun ke 70.7 MHz dan mengurangi 29.5°, sedangkan zeronya tetap di 106 MHz dan menambah 20.7°. Marginnya $90°-29.5°+20.7°=81.2°$.

Fasenya masih bagus. Tetapi pole dan zero yang berdekatan meninggalkan bagian kecil di keluaran yang menetap dengan lambat.`, r`$p_2$ falls to 70.7 MHz and takes away 29.5°, while the zero stays at 106 MHz and adds 20.7°. The margin is $90°-29.5°+20.7°=81.2°$.

The phase is still good. But a pole and zero close together leave a small part of the output that settles slowly.`])),
  exam('ss-x-rancang', 'ss-kompensasi', 60, ['Op-amp dari lembar kosong', 'An op-amp from a blank sheet'],
    [r`Kita merancang op-amp CMOS dua tahap dari persyaratannya:

| Persyaratan | Nilai |
| frekuensi penguatan satu $f_u$ | 20 MHz |
| beban $C_L$ | 5 pF |
| slew rate $SR$ | 20 V/µs |
| margin fase sebagai pengikut | 60° |
| catu | 1.2 V |

Tahap pertamanya pasangan diferensial dengan arus ekor $I_0$ dan cermin arus sebagai beban. Tahap keduanya satu transistor dengan arus $I_2$. Kapasitor kompensasinya kita pilih $C_c=\frac{C_L}4$, dan zeronya dihapus dengan sebuah resistor, sehingga hanya pole kedua $p_2=\frac{g_{m2}}{C_L}$ yang mengurangi margin fasenya.

Semua transistor mengikuti hukum kuadrat, $g_m=\frac{2I}{V_{ov}}$. Berlaku juga $f_u=\frac{g_{m1}}{2\pi C_c}$ dan $SR=\frac{I_0}{C_c}$.`,
    r`We design a two-stage CMOS op-amp from its requirements:

| Requirement | Value |
| unity-gain frequency $f_u$ | 20 MHz |
| load $C_L$ | 5 pF |
| slew rate $SR$ | 20 V/µs |
| phase margin as a follower | 60° |
| supply | 1.2 V |

Its first stage is a differential pair with a tail current $I_0$ and a current mirror as its load. Its second stage is one transistor with a current $I_2$. For the compensation capacitor we choose $C_c=\frac{C_L}4$, and the zero is removed with a resistor, so that only the second pole $p_2=\frac{g_{m2}}{C_L}$ reduces the phase margin.

All transistors follow the square law, $g_m=\frac{2I}{V_{ov}}$. We also have $f_u=\frac{g_{m1}}{2\pi C_c}$ and $SR=\frac{I_0}{C_c}$.`], {}, [r`Derau termal setiap MOSFET, dinyatakan sebagai tegangan di gerbangnya, punya kerapatan $\overline{v^2}=\frac{4kT\cdot2/3}{g_m}$ dengan $T=300$ K dan $k=1.381\cdot10^{-23}$ J/K.`, r`The thermal noise of every MOSFET, expressed as a voltage at its gate, has a density $\overline{v^2}=\frac{4kT\cdot2/3}{g_m}$ with $T=300$ K and $k=1.381\cdot10^{-23}$ J/K.`],
    part([r`Berapa $g_{m1}$ yang diperlukan, dalam µS?`, r`What $g_{m1}$ is needed, in µS?`], '', 157.08, [r`$C_c=1.25$ pF, sehingga $g_{m1}=2\pi f_uC_c=2\pi\cdot20\ \text{MHz}\cdot1.25\ \text{pF}=157$ µS.`, r`$C_c=1.25$ pF, so $g_{m1}=2\pi f_uC_c=2\pi\cdot20\ \text{MHz}\cdot1.25\ \text{pF}=157$ µS.`]),
    part([r`Berapa arus ekor $I_0$ yang diperlukan?`, r`What tail current $I_0$ is needed?`], 'A', 25e-6, [r`$I_0=SR\cdot C_c=20\cdot10^6\cdot1.25\ \text{pF}=25$ µA.`, r`$I_0=SR\cdot C_c=20\cdot10^6\cdot1.25\ \text{pF}=25$ µA.`]),
    part([r`Berapa $V_{ov}$ transistor masukannya?`, r`What is the $V_{ov}$ of the input transistors?`], 'V', 1 / (2 * PI), [r`Setiap transistor membawa $\frac{I_0}2$, sehingga $V_{ov}=\frac{I_0}{g_{m1}}=\frac{SR}{2\pi f_u}=0.159$ V. $C_c$ hilang dari rumusnya: $f_u$ dan slew rate sudah menentukan $V_{ov}$.`, r`Each transistor carries $\frac{I_0}2$, so $V_{ov}=\frac{I_0}{g_{m1}}=\frac{SR}{2\pi f_u}=0.159$ V. $C_c$ drops out: $f_u$ and the slew rate already determine $V_{ov}$.`]),
    part([r`Berapa $g_{m2}$ yang diperlukan, dalam mS?`, r`What $g_{m2}$ is needed, in mS?`], '', sqrt(3) * 2 * PI * 20e6 * 5e-12 * 1e3, [r`Pole kedua boleh mengurangi 30°: $\arctan\frac{\omega_u}{p_2}=30°$, sehingga $p_2=\omega_u\tan60°$. Jadi $g_{m2}=\sqrt3\,\omega_uC_L=1.09$ mS.`, r`The second pole may take away 30°: $\arctan\frac{\omega_u}{p_2}=30°$, so $p_2=\omega_u\tan60°$. Thus $g_{m2}=\sqrt3\,\omega_uC_L=1.09$ mS.`]),
    part([r`Transistor tahap kedua punya $V_{ov}$ yang sama dengan pasangan masukannya. Berapa daya total kedua tahap?`, r`The transistor of the second stage has the same $V_{ov}$ as the input pair. What is the total power of both stages?`], 'W', 133.92e-6, [r`$I_2=\frac{g_{m2}V_{ov}}2=86.6$ µA. Dayanya $(25+86.6)\cdot1.2=134$ µW, dan 78% dari itu dipakai tahap kedua untuk menggerakkan bebannya.`, r`$I_2=\frac{g_{m2}V_{ov}}2=86.6$ µA. The power is $(25+86.6)\cdot1.2=134$ µW, and 78% of it goes to the second stage to drive the load.`]),
    part([r`Kedua transistor cermin di tahap pertama punya $g_m$ yang sama dengan pasangan masukannya. Berapa derau termal op-amp itu setara masukan, dalam nV/√Hz?`, r`The two mirror transistors of the first stage have the same $g_m$ as the input pair. What is the thermal noise of the op-amp referred to its input, in nV/√Hz?`], '', 16.773, [r`Keempat transistor menyumbang sama banyak, dan kuadratnya dijumlahkan: $\sqrt{4\cdot\frac{8kT}{3g_{m1}}}=16.8$ nV/√Hz.`, r`All four transistors contribute equally, and their squares add: $\sqrt{4\cdot\frac{8kT}{3g_{m1}}}=16.8$ nV/√Hz.`])),
  exam('ss-x-tia', 'ss-tia', 45, ['Mata sebuah lidar', "A lidar's eye"],
    [r`Lidar mengukur jarak dengan mengirim pulsa cahaya yang singkat dan mencatat kapan pantulannya kembali. Pantulan itu mengenai fotodioda, yang mengubah cahaya menjadi arus kecil. Penguat transimpedansi mengubah arus itu menjadi tegangan.

Penguat ini sebuah op-amp dengan resistor $R_F=20$ kΩ di antara keluaran dan masukan $-$, tempat fotodiodanya terhubung. Kapasitansi total di masukan itu, dari dioda dan op-amp, adalah $C_T=4$ pF. Penguatan op-ampnya $\frac{f_u}f$ dengan $f_u=1$ GHz, dan derau tegangan di masukannya $e_n=2$ nV/√Hz.

Dengan kapasitor kecil $C_F$ yang paralel dengan $R_F$ perbandingan keluaran terhadap arus menjadi

$$\frac{v_o}i=\frac{-R_F}{1+s\left(R_FC_F+\frac1{\omega_u}\right)+\frac{s^2}{\omega_0^2}},\qquad\omega_0=\sqrt{\frac{\omega_u}{R_FC_T}}$$

dengan $\omega_u=2\pi f_u$. $C_F$ dianggap jauh lebih kecil daripada $C_T$. Nilainya dipilih supaya $Q=\frac1{\sqrt2}$; lebar pita −3 dB-nya saat itu tepat $\omega_0$.`,
    r`A lidar measures distances by sending a short pulse of light and noting when its reflection returns. The reflection strikes a photodiode, which turns light into a small current. A transimpedance amplifier turns that current into a voltage.

This amplifier is an op-amp with a resistor $R_F=20$ kΩ between its output and its $-$ input, to which the photodiode is connected. The total capacitance at that input, from the diode and the op-amp, is $C_T=4$ pF. The gain of the op-amp is $\frac{f_u}f$ with $f_u=1$ GHz, and the voltage noise at its input $e_n=2$ nV/√Hz.

With a small capacitor $C_F$ in parallel with $R_F$, the ratio of output to current becomes

$$\frac{v_o}i=\frac{-R_F}{1+s\left(R_FC_F+\frac1{\omega_u}\right)+\frac{s^2}{\omega_0^2}},\qquad\omega_0=\sqrt{\frac{\omega_u}{R_FC_T}}$$

with $\omega_u=2\pi f_u$. $C_F$ is taken to be much smaller than $C_T$. It is chosen for $Q=\frac1{\sqrt2}$; the −3 dB bandwidth is then exactly $\omega_0$.`], {}, [r`$T=300$ K. Untuk deraunya, jumlahkan dari 0 sampai lebar pitanya seolah-olah pitanya berakhir dengan tajam. $e_n$ mendorong arus $e_n\omega C_T$ lewat kapasitansi masukan; bagian $\frac{e_n}{R_F}$ diabaikan.`, r`$T=300$ K. For the noise, integrate from 0 up to the bandwidth as if the band ended sharply. $e_n$ drives a current $e_n\omega C_T$ through the input capacitance; the part $\frac{e_n}{R_F}$ is neglected.`],
    part([r`Berapa lebar pita penguat itu?`, r`What is the bandwidth of the amplifier?`], 'Hz', lidar / (2 * PI), [r`$f_0=\sqrt{\frac{f_u}{2\pi R_FC_T}}=\sqrt{\frac{10^9}{2\pi\cdot20\ \text{kΩ}\cdot4\ \text{pF}}}=44.6$ MHz.`, r`$f_0=\sqrt{\frac{f_u}{2\pi R_FC_T}}=\sqrt{\frac{10^9}{2\pi\cdot20\ \text{kΩ}\cdot4\ \text{pF}}}=44.6$ MHz.`]),
    part([r`Berapa $C_F$ yang diperlukan, dalam fF?`, r`What $C_F$ is needed, in fF?`], '', ((Math.SQRT2 / lidar - 1 / (2 * PI * 1e9)) / 20e3) * 1e15, [r`Koefisien $s$ harus $\frac1{Q\omega_0}=\frac{\sqrt2}{\omega_0}$. Jadi $C_F=\frac1{R_F}\left(\frac{\sqrt2}{\omega_0}-\frac1{\omega_u}\right)=244$ fF.`, r`The coefficient of $s$ must be $\frac1{Q\omega_0}=\frac{\sqrt2}{\omega_0}$. So $C_F=\frac1{R_F}\left(\frac{\sqrt2}{\omega_0}-\frac1{\omega_u}\right)=244$ fF.`]),
    part([r`Berapa $Q$-nya kalau $C_F$ lupa dipasang?`, r`What is $Q$ if $C_F$ is forgotten?`], '', (2 * PI * 1e9) / lidar, [r`Tanpa $C_F$ koefisiennya hanya $\frac1{\omega_u}$, sehingga $Q=\frac{\omega_u}{\omega_0}=\frac{1000}{44.6}=22$. Setiap pulsa akan diikuti getaran yang panjang.`, r`Without $C_F$ the coefficient is only $\frac1{\omega_u}$, so $Q=\frac{\omega_u}{\omega_0}=\frac{1000}{44.6}=22$. Every pulse would be followed by a long ringing.`]),
    part([r`Berapa nilai RMS derau arus yang berasal dari $R_F$?`, r`What is the RMS value of the current noise due to $R_F$?`], 'A', 6.0793e-9, [r`$\sqrt{\frac{4kT}{R_F}B}$ dengan $B=44.6$ MHz memberi 6.08 nA.`, r`$\sqrt{\frac{4kT}{R_F}B}$ with $B=44.6$ MHz gives 6.08 nA.`]),
    part([r`Berapa nilai RMS derau arus totalnya, setara masukan?`, r`What is the RMS value of the total current noise, referred to the input?`], 'A', 10.568e-9, [r`Mengintegralkan $(e_n2\pi fC_T)^2$ dari 0 sampai $B$ memberi $2\pi e_nC_T\sqrt{\frac{B^3}3}=8.64$ nA. Kedua derau itu saling bebas, sehingga totalnya $\sqrt{6.08^2+8.64^2}=10.6$ nA.`, r`Integrating $(e_n2\pi fC_T)^2$ from 0 to $B$ gives $2\pi e_nC_T\sqrt{\frac{B^3}3}=8.64$ nA. The two noises are independent, so the total is $\sqrt{6.08^2+8.64^2}=10.6$ nA.`]),
    part([r`Fotodiodanya memberi 0.5 A untuk setiap watt cahaya. Puncak pulsanya harus 10 kali derau itu supaya dikenali. Berapa daya puncak pulsa cahaya terlemah, dalam µW?`, r`The photodiode delivers 0.5 A for every watt of light. The peak of a pulse has to be 10 times that noise to be recognised. What is the peak power of the weakest light pulse, in µW?`], '', 0.21137, [r`Arusnya harus 106 nA, sehingga dayanya $\frac{106\ \text{nA}}{0.5\ \text{A/W}}=0.211$ µW.`, r`The current must be 106 nA, so the power is $\frac{106\ \text{nA}}{0.5\ \text{A/W}}=0.211$ µW.`])),
];

export const SOLID_SPECIAL_EXAMS = [
  exam('ss-x-translinear', 'ss-translinear', 40, ['Berhitung dengan arus', 'Arithmetic with currents'],
    [r`Prinsip translinear memakai sifat eksponensial transistor bipolar untuk berhitung. Sambungan-sambungan basis-emitor disusun dalam sebuah loop tertutup, sebagian menghadap searah jarum jam dan sebagian berlawanan, dengan jumlah yang sama. Karena jumlah tegangan di sekeliling loop nol dan $V_{BE}=V_t\ln\frac I{I_SA}$, hasil kali rapat arus di kedua arah harus sama:

$$\prod_{\text{CW}}\frac{I}{A}=\prod_{\text{CCW}}\frac{I}{A}$$

$A$ adalah luas emitor relatif, dan CW berarti searah jarum jam, CCW berlawanan. Suhunya hilang dari hasilnya.

Di soal ini semua transistor sama kecuali kalau disebut lain, dan arus basisnya diabaikan. "Loop $a,b$ lawan $c,d$" berarti dua transistor dengan arus $a$ dan $b$ menghadap ke satu arah, dan dua dengan arus $c$ dan $d$ ke arah lain.`,
    r`The translinear principle uses the exponential law of bipolar transistors to do arithmetic. Base-emitter junctions are arranged in a closed loop, some facing clockwise and an equal number counterclockwise. Because the voltages around the loop add up to zero and $V_{BE}=V_t\ln\frac I{I_SA}$, the products of the current densities in the two directions must be equal:

$$\prod_{\text{CW}}\frac{I}{A}=\prod_{\text{CCW}}\frac{I}{A}$$

$A$ is the relative emitter area, CW means clockwise and CCW counterclockwise. Temperature drops out of the result.

In this problem all transistors are equal unless stated otherwise, and base currents are neglected. "A loop of $a,b$ against $c,d$" means two transistors with currents $a$ and $b$ facing one way, and two with currents $c$ and $d$ facing the other.`], {}, HEAT,
    part([r`Sebuah loop $I_1,I_2$ lawan $I_o,I_o$ punya $I_1=80$ µA dan $I_2=180$ µA. Salah satu transistor keluarannya punya luas dua kali lipat. Berapa $I_o$?`, r`A loop of $I_1,I_2$ against $I_o,I_o$ has $I_1=80$ µA and $I_2=180$ µA. One of the output transistors has twice the area. What is $I_o$?`], 'A', sqrt(2 * 80 * 180) * 1e-6, [r`$I_1I_2=I_o\cdot\frac{I_o}2$, sehingga $I_o=\sqrt{2\cdot80\cdot180}=170$ µA. Loop ini menghitung akar dari hasil kali.`, r`$I_1I_2=I_o\cdot\frac{I_o}2$, so $I_o=\sqrt{2\cdot80\cdot180}=170$ µA. This loop calculates the square root of a product.`]),
    part([r`Loop lain adalah $x,x$ lawan $I_o+y,\ I_o-y$ dengan $x=120$ µA dan $y=50$ µA. Berapa $I_o$?`, r`Another loop is $x,x$ against $I_o+y,\ I_o-y$ with $x=120$ µA and $y=50$ µA. What is $I_o$?`], 'A', 130e-6, [r`$x^2=(I_o+y)(I_o-y)=I_o^2-y^2$, sehingga $I_o=\sqrt{x^2+y^2}=\sqrt{120^2+50^2}=130$ µA. Loop ini menghitung panjang sebuah vektor.`, r`$x^2=(I_o+y)(I_o-y)=I_o^2-y^2$, so $I_o=\sqrt{x^2+y^2}=\sqrt{120^2+50^2}=130$ µA. This loop calculates the length of a vector.`]),
    part([r`Tahap keluaran kelas AB juga sebuah loop translinear: arus kedua transistornya $I_a$ dan $I_b$ memenuhi $I_aI_b=I_Q^2$, dengan $I_Q=2$ mA arus diamnya. Bebannya menarik 5 mA. Berapa arus transistor yang lebih banyak bekerja?`, r`A class AB output stage is a translinear loop as well: the currents $I_a$ and $I_b$ of its two transistors satisfy $I_aI_b=I_Q^2$, with $I_Q=2$ mA its resting current. The load draws 5 mA. What is the current of the transistor that does most of the work?`], 'A', (2.5 + sqrt(10.25)) * 1e-3, [r`$I_a-I_b=5$ mA dan $I_aI_b=4$ mA² memberi $I_a^2-5I_a-4=0$, sehingga $I_a=2.5+\sqrt{2.5^2+2^2}=5.70$ mA. Transistor lainnya masih membawa 0.70 mA dan tidak pernah mati.`, r`$I_a-I_b=5$ mA and $I_aI_b=4$ mA² give $I_a^2-5I_a-4=0$, so $I_a=2.5+\sqrt{2.5^2+2^2}=5.70$ mA. The other transistor still carries 0.70 mA and never turns off.`]),
    part([r`Transistor di sebuah loop tidak persis sama, sehingga muncul tegangan offset 0.8 mV di loop itu. Berapa persen hasil kalinya meleset?`, r`The transistors of a loop are not exactly equal, so an offset voltage of 0.8 mV appears in the loop. By how many percent is its product off?`], '%', (exp(0.8 / 25.85) - 1) * 100, [r`Offset $V$ mengalikan salah satu sisi dengan $e^{V/V_t}=e^{0.8/25.85}=1.0314$. Galatnya 3.1%.`, r`An offset $V$ multiplies one side by $e^{V/V_t}=e^{0.8/25.85}=1.0314$. The error is 3.1%.`]),
    part([r`Filter domain log memakai loop translinear dan sebuah kapasitor $C=5$ pF. Frekuensi potongnya diatur dengan arus: $\omega=\frac{I_0}{CV_t}$. Arus $I_0$ berapa yang diperlukan untuk memotong di 1 MHz?`, r`A log-domain filter uses translinear loops and a capacitor $C=5$ pF. Its cutoff frequency is set by a current: $\omega=\frac{I_0}{CV_t}$. What current $I_0$ is needed to cut off at 1 MHz?`], 'A', 2 * PI * 1e6 * 5e-12 * VT, [r`$I_0=2\pi\cdot10^6\cdot5\ \text{pF}\cdot25.85\ \text{mV}=0.812$ µA.`, r`$I_0=2\pi\cdot10^6\cdot5\ \text{pF}\cdot25.85\ \text{mV}=0.812$ µA.`]),
    part([r`Pasangan diferensial bipolar mengeluarkan arus relatif $\tanh\frac v{2V_t}$. Dioda di depannya bisa membuat hasilnya tepat linear, tetapi di sini dioda itu lupa dipasang. Masukannya $v=2V_tx$ dengan $x=0.6$. Berapa persen keluarannya di bawah garis lurus $x$?`, r`A bipolar differential pair delivers a relative current $\tanh\frac v{2V_t}$. Diodes in front of it can make the result exactly linear, but here they have been forgotten. The input is $v=2V_tx$ with $x=0.6$. By how many percent is the output below the straight line $x$?`], '%', (1 - Math.tanh(0.6) / 0.6) * 100, [r`$\tanh0.6=0.537$, dan $1-\frac{0.537}{0.6}=10.5\%$.`, r`$\tanh0.6=0.537$, and $1-\frac{0.537}{0.6}=10.5\%$.`])),
  exam('ss-x-bandgap', 'ss-bandgap', 45, ['Acuan untuk ADC', 'A reference for an ADC'],
    [r`Pengubah analog ke digital (ADC) membandingkan sinyalnya dengan tegangan acuan, sehingga acuan itu tidak boleh berubah dengan suhu. Acuan celah pita menjumlahkan $V_{BE}$, yang turun dengan suhu, dan kelipatan $V_t$, yang naik: $V_{ref}=V_{BE1}+KV_t$.

Di sel Brokaw dua transistor dengan luas emitor 1 dan $n=24$ membawa arus yang sama, 20 µA masing-masing. Selisih $V_{BE}$ keduanya, $V_t\ln24$, jatuh di $R_1$. Arus kedua transistor bersama-sama mengalir lewat $R_2$, sehingga $K=2\frac{R_2}{R_1}\ln n$. Sebuah op-amp menjaga kedua arusnya sama. Di 300 K $V_{BE1}=0.70$ V.

Menurut teorinya $V_{BE}$ mengikuti suhu lewat celah pita silikon $V_{G0}=1.205$ V dan sebuah tetapan $\eta-x=2.6$. Kalau kemiringannya dibuat nol di $T_0=300$ K,

$$V_{ref}(T)=V_{G0}+(\eta-x)V_{t0}\frac T{T_0}\left(1-\ln\frac T{T_0}\right)$$

dengan $V_{t0}$ nilai $V_t$ di $T_0$.`,
    r`An analogue-to-digital converter (ADC) compares its signal with a reference voltage, so that reference must not change with temperature. A bandgap reference adds $V_{BE}$, which falls with temperature, and a multiple of $V_t$, which rises: $V_{ref}=V_{BE1}+KV_t$.

In a Brokaw cell two transistors with emitter areas 1 and $n=24$ carry equal currents of 20 µA each. The difference of their $V_{BE}$, $V_t\ln24$, falls across $R_1$. The currents of both transistors together flow through $R_2$, so $K=2\frac{R_2}{R_1}\ln n$. An op-amp keeps the two currents equal. At 300 K $V_{BE1}=0.70$ V.

According to theory $V_{BE}$ follows the temperature through the band gap of silicon, $V_{G0}=1.205$ V, and a constant $\eta-x=2.6$. If the slope is made zero at $T_0=300$ K,

$$V_{ref}(T)=V_{G0}+(\eta-x)V_{t0}\frac T{T_0}\left(1-\ln\frac T{T_0}\right)$$

with $V_{t0}$ the value of $V_t$ at $T_0$.`], {}, [r`$V_{t0}=25.85$ mV.`, r`$V_{t0}=25.85$ mV.`],
    part([r`Berapa $V_{ref}$ di 300 K?`, r`What is $V_{ref}$ at 300 K?`], 'V', 1.205 + 2.6 * VT, [r`Di $T=T_0$ logaritmanya nol: $V_{ref}=1.205+2.6\cdot0.02585=1.272$ V.`, r`At $T=T_0$ the logarithm is zero: $V_{ref}=1.205+2.6\cdot0.02585=1.272$ V.`]),
    part([r`Berapa $R_1$?`, r`What is $R_1$?`], 'Ω', (VT * log(24)) / 20e-6, [r`$R_1=\frac{V_t\ln24}{20\ \mu\text A}=\frac{82.2\ \text{mV}}{20\ \mu\text A}=4.11$ kΩ.`, r`$R_1=\frac{V_t\ln24}{20\ \mu\text A}=\frac{82.2\ \text{mV}}{20\ \mu\text A}=4.11$ kΩ.`]),
    part([r`Berapa perbandingan $\frac{R_2}{R_1}$ yang diperlukan?`, r`What ratio $\frac{R_2}{R_1}$ is needed?`], '', 3.4826, [r`$K=\frac{V_{ref}-V_{BE1}}{V_t}=\frac{1.2722-0.70}{0.02585}=22.1$. Lalu $\frac{R_2}{R_1}=\frac K{2\ln24}=3.48$.`, r`$K=\frac{V_{ref}-V_{BE1}}{V_t}=\frac{1.2722-0.70}{0.02585}=22.1$. Then $\frac{R_2}{R_1}=\frac K{2\ln24}=3.48$.`]),
    part([r`Op-ampnya punya offset 0.5 mV, yang langsung ditambahkan ke selisih $V_{BE}$. Berapa galat $V_{ref}$ yang timbul?`, r`The op-amp has an offset of 0.5 mV, which adds directly to the difference of the $V_{BE}$. What error of $V_{ref}$ results?`], 'V', 3.4826e-3, [r`Selisih $V_{BE}$ diperkuat $\frac K{\ln n}=\frac{22.1}{3.18}=6.97$ kali, dan offsetnya juga: $6.97\cdot0.5=3.48$ mV.`, r`The difference of the $V_{BE}$ is amplified by $\frac K{\ln n}=\frac{22.1}{3.18}=6.97$, and so is the offset: $6.97\cdot0.5=3.48$ mV.`]),
    part([r`Berapa simpangan $V_{ref}$ di 358 K dari nilainya di 300 K, dengan tandanya?`, r`By how much does $V_{ref}$ at 358 K deviate from its value at 300 K, with its sign?`], 'V', -1.1822e-3, [r`$\frac T{T_0}=1.1933$. Simpangannya $2.6V_{t0}\left(\frac T{T_0}-1-\frac T{T_0}\ln\frac T{T_0}\right)=67.2\ \text{mV}\cdot(0.1933-0.2109)=-1.18$ mV. Sisa ini berbentuk lengkung dan tidak bisa dihapus dengan kemiringan.`, r`$\frac T{T_0}=1.1933$. The deviation is $2.6V_{t0}\left(\frac T{T_0}-1-\frac T{T_0}\ln\frac T{T_0}\right)=67.2\ \text{mV}\cdot(0.1933-0.2109)=-1.18$ mV. This remainder is curved and cannot be removed by a slope.`]),
    part([r`Misalkan semua galat lain nol, dan skala penuh ADC-nya sama dengan $V_{ref}$. Paling banyak berapa bit ADC itu supaya setengah LSB masih lebih besar daripada simpangan tadi?`, r`Suppose all other errors are zero, and the full scale of the ADC equals $V_{ref}$. At most how many bits may the ADC have so that half an LSB is still larger than that deviation?`], '', 9, [r`Setengah LSB adalah $\frac{V_{ref}}{2^{N+1}}$. Syaratnya $2^{N+1}<\frac{1272}{1.18}=1076$, sehingga $N+1\le10$ dan $N=9$.`, r`Half an LSB is $\frac{V_{ref}}{2^{N+1}}$. The condition is $2^{N+1}<\frac{1272}{1.18}=1076$, so $N+1\le10$ and $N=9$.`], 0)),
  exam('ss-x-muatan', 'ss-muatan', 40, ['Saklar yang malas', 'A lazy switch'],
    [r`Transistor bipolar yang dipakai sebagai saklar tidak mati seketika. Selama menyala basisnya menyimpan muatan $Q$, dan muatan itu harus pergi dulu. Model muatan menyatakan bahwa arus basis mengisi muatan itu dan rekombinasi menghabiskannya:

$$i_B=\frac{dQ}{dt}+\frac Q\tau$$

dengan $\tau=200$ ns. Selama transistornya belum jenuh, arus kolektornya $i_C=\beta\frac Q\tau$ dengan $\beta=80$. Rangkaian di kolektornya membatasi arus itu ke $I_{C,sat}=40$ mA. Kalau $Q$ lebih besar daripada yang diperlukan untuk arus ini, transistornya jenuh, dan kelebihan muatannya hanya memperlambat saat dimatikan.

Transistor itu dinyalakan dengan arus basis $I_{B1}=2$ mA dan dimatikan dengan menarik $-3$ mA dari basisnya. Kapasitansi sambungannya diabaikan.`,
    r`A bipolar transistor used as a switch does not turn off at once. While it is on, its base stores a charge $Q$, and that charge has to leave first. The charge model says that the base current fills this charge and recombination uses it up:

$$i_B=\frac{dQ}{dt}+\frac Q\tau$$

with $\tau=200$ ns. As long as the transistor is not saturated, its collector current is $i_C=\beta\frac Q\tau$ with $\beta=80$. The circuit at its collector limits that current to $I_{C,sat}=40$ mA. If $Q$ is larger than this current requires, the transistor is saturated, and the excess charge only slows down the turn-off.

The transistor is turned on with a base current $I_{B1}=2$ mA and turned off by pulling $-3$ mA out of its base. Junction capacitances are neglected.`], {}, [r`Untuk $i_B$ yang tetap $\frac Q\tau$ menuju $i_B$ secara eksponensial dengan tetapan waktu $\tau$.`, r`For a constant $i_B$, $\frac Q\tau$ approaches $i_B$ exponentially with the time constant $\tau$.`],
    part([r`Transistornya mulai dari keadaan mati. Berapa lama sampai ia jenuh?`, r`The transistor starts from its off state. How long does it take to saturate?`], 's', 200e-9 * log(4 / 3), [r`Untuk 40 mA cukup $\frac Q\tau=\frac{40}{80}=0.5$ mA, seperempat dari arus basisnya. Dari $2(1-e^{-t/\tau})=0.5$ didapat $t=\tau\ln\frac43=57.5$ ns.`, r`For 40 mA, $\frac Q\tau=\frac{40}{80}=0.5$ mA is enough, a quarter of the base current. From $2(1-e^{-t/\tau})=0.5$ we get $t=\tau\ln\frac43=57.5$ ns.`]),
    part([r`Setelah lama menyala, transistornya dimatikan. Berapa lama arus kolektornya masih tetap 40 mA (waktu simpan)?`, r`After a long time on, the transistor is turned off. How long does the collector current still stay at 40 mA (the storage time)?`], 's', 200e-9 * log(5 / 3.5), [r`$\frac Q\tau$ mulai dari 2 mA dan menuju $-3$ mA. Transistornya keluar dari kejenuhan di 0.5 mA: $t=\tau\ln\frac{2+3}{0.5+3}=71.3$ ns.`, r`$\frac Q\tau$ starts at 2 mA and heads for $-3$ mA. The transistor leaves saturation at 0.5 mA: $t=\tau\ln\frac{2+3}{0.5+3}=71.3$ ns.`]),
    part([r`Berapa lama sesudah itu arus kolektornya turun ke nol?`, r`How long after that does the collector current take to fall to zero?`], 's', 200e-9 * log(3.5 / 3), [r`$\frac Q\tau$ turun dari 0.5 mA ke nol: $t=\tau\ln\frac{0.5+3}3=30.8$ ns.`, r`$\frac Q\tau$ falls from 0.5 mA to zero: $t=\tau\ln\frac{0.5+3}3=30.8$ ns.`]),
    part([r`Berapa waktu simpannya kalau basisnya hanya dilepas, tanpa ditarik arus?`, r`What is the storage time if the base is simply left open, with no current pulled out?`], 's', 200e-9 * log(4), [r`Sekarang hanya rekombinasi yang bekerja, dan tujuannya 0: $t=\tau\ln\frac2{0.5}=277$ ns. Itu hampir empat kali lebih lama.`, r`Now only recombination is at work, and the goal is 0: $t=\tau\ln\frac2{0.5}=277$ ns. That is almost four times as long.`]),
    part([r`Mulai dari keadaan mati, transistornya dinyalakan hanya 40 ns, lalu ditarik $-3$ mA. Berapa arus kolektor tertinggi yang dicapainya?`, r`Starting from its off state, the transistor is turned on for only 40 ns and then pulled with $-3$ mA. What is the highest collector current it reaches?`], 'A', 80 * 2e-3 * (1 - exp(-0.2)), [r`40 ns lebih singkat daripada 57.5 ns, sehingga ia belum jenuh: $i_C=\beta I_{B1}(1-e^{-40/200})=160\cdot0.181=29$ mA. Karena tidak ada kelebihan muatan, tidak ada waktu simpan sama sekali.`, r`40 ns is shorter than 57.5 ns, so it is not yet saturated: $i_C=\beta I_{B1}(1-e^{-40/200})=160\cdot0.181=29$ mA. Since there is no excess charge, there is no storage time at all.`]),
    part([r`Basisnya digerakkan lewat resistor $R_B=2.2$ kΩ. Kapasitor yang paralel dengan $R_B$ bisa memasok muatan basisnya seketika. Berapa kapasitansi yang tepat, dalam pF?`, r`The base is driven through a resistor $R_B=2.2$ kΩ. A capacitor in parallel with $R_B$ can supply the base charge at once. What is the right capacitance, in pF?`], '', 200 / 2.2, [r`Dalam keadaan tetap $Q=I_B\tau$, dan tegangan di $R_B$ adalah $I_BR_B$. Kapasitornya harus memberi muatan yang sama dengan tegangan itu: $CI_BR_B=I_B\tau$, sehingga $C=\frac\tau{R_B}=\frac{200\ \text{ns}}{2.2\ \text{kΩ}}=90.9$ pF.`, r`In the steady state $Q=I_B\tau$, and the voltage across $R_B$ is $I_BR_B$. The capacitor must deliver the same charge with that voltage: $CI_BR_B=I_B\tau$, so $C=\frac\tau{R_B}=\frac{200\ \text{ns}}{2.2\ \text{kΩ}}=90.9$ pF.`])),
  exam('ss-x-derau', 'ss-derau', 45, ['Dari jarum ke piringan', 'From stylus to record'],
    [r`Jarum pemutar piringan hitam jenis kumparan bergerak menghasilkan sinyal yang sangat kecil dari hambatan sumber hanya $R_s=40$ Ω. Karena itu derau transistor pertama sangat penting.

Transistor bipolar dengan $\beta=400$ punya dua sumber derau. Arus kolektornya memberi derau tegangan $e_n^2=2kT\frac{V_t}{I_C}$ per hertz, yang mengecil kalau arusnya besar. Arus basisnya memberi derau arus $i_n^2=2q\frac{I_C}\beta$ per hertz, yang membesar dengan arus. Hambatan basis $r_b$ menambah derau termal seperti resistor biasa, $4kTr_b$.

Faktor derau $F$ adalah derau total dibagi derau sumbernya sendiri, $4kTR_s$. Angka derau adalah $10\log_{10}F$. Tanpa $r_b$

$$F=1+\frac{V_t}{2I_CR_s}+\frac{I_CR_s}{2\beta V_t}$$

Tahap berikutnya pasangan diferensial bipolar dengan keluaran yang sebanding dengan $\tanh\frac v{2V_t}$. Harmonik ketiganya relatif terhadap dasarnya disebut $HD_3$.`,
    r`The moving-coil cartridge of a record player delivers a very small signal from a source resistance of only $R_s=40$ Ω. The noise of the first transistor is therefore very important.

A bipolar transistor with $\beta=400$ has two sources of noise. Its collector current gives a voltage noise $e_n^2=2kT\frac{V_t}{I_C}$ per hertz, which shrinks as the current grows. Its base current gives a current noise $i_n^2=2q\frac{I_C}\beta$ per hertz, which grows with the current. The base resistance $r_b$ adds thermal noise like any resistor, $4kTr_b$.

The noise factor $F$ is the total noise divided by the noise of the source itself, $4kTR_s$. The noise figure is $10\log_{10}F$. Without $r_b$

$$F=1+\frac{V_t}{2I_CR_s}+\frac{I_CR_s}{2\beta V_t}$$

The next stage is a bipolar differential pair whose output is proportional to $\tanh\frac v{2V_t}$. Its third harmonic relative to the fundamental is called $HD_3$.`], {}, [r`$V_t=25.85$ mV. Derau $\frac1f$ diabaikan.`, r`$V_t=25.85$ mV. The $\frac1f$ noise is neglected.`],
    part([r`Pada arus kolektor berapa deraunya paling kecil, kalau hambatan basisnya diabaikan?`, r`At what collector current is the noise the smallest, neglecting the base resistance?`], 'A', (VT * 20) / 40, [r`Jumlah kedua suku $F$ paling kecil kalau keduanya sama: $\frac{V_t}{2I_CR_s}=\frac{I_CR_s}{2\beta V_t}$. Jadi $I_C=\frac{V_t\sqrt\beta}{R_s}=\frac{25.85\cdot20}{40}=12.9$ mA.`, r`The sum of the two terms of $F$ is smallest when they are equal: $\frac{V_t}{2I_CR_s}=\frac{I_CR_s}{2\beta V_t}$. So $I_C=\frac{V_t\sqrt\beta}{R_s}=\frac{25.85\cdot20}{40}=12.9$ mA.`]),
    part([r`Berapa angka deraunya pada arus itu?`, r`What is the noise figure at that current?`], 'dB', 10 * log10(1.05), [r`Setiap suku bernilai $\frac1{2\sqrt\beta}$, sehingga $F=1+\frac1{\sqrt\beta}=1.05$, yaitu 0.21 dB.`, r`Each term equals $\frac1{2\sqrt\beta}$, so $F=1+\frac1{\sqrt\beta}=1.05$, which is 0.21 dB.`]),
    part([r`Hambatan basis transistor itu ternyata $r_b=10$ Ω. Berapa angka deraunya sekarang? Abaikan tegangan $i_nr_b$.`, r`The base resistance of that transistor turns out to be $r_b=10$ Ω. What is the noise figure now? Neglect the voltage $i_nr_b$.`], 'dB', 10 * log10(1.3), [r`Derau termalnya menambah $\frac{r_b}{R_s}=\frac{10}{40}$: $F=1.05+0.25=1.30$, yaitu 1.14 dB. Hambatan basisnya jauh lebih merugikan daripada derau transistornya sendiri.`, r`Its thermal noise adds $\frac{r_b}{R_s}=\frac{10}{40}$: $F=1.05+0.25=1.30$, which is 1.14 dB. The base resistance does far more harm than the transistor's own noise.`]),
    part([r`Beberapa transistor yang sama dipasang paralel dengan arus total yang tetap, sehingga $r_b$ gabungannya mengecil. Paling sedikit berapa transistor supaya angka deraunya paling besar 0.4 dB?`, r`Several equal transistors are placed in parallel at the same total current, so that their combined $r_b$ becomes smaller. At least how many transistors keep the noise figure at 0.4 dB or less?`], '', 6, [r`0.4 dB berarti $F=1.0965$. Jadi $1.05+\frac{0.25}N\le1.0965$, sehingga $N\ge5.4$ dan diperlukan 6 transistor.`, r`0.4 dB means $F=1.0965$. So $1.05+\frac{0.25}N\le1.0965$, which gives $N\ge5.4$, and 6 transistors are needed.`], 0),
    part([r`Berapa $HD_3$ pasangan diferensial berikutnya untuk masukan dengan amplitudo 5 mV?`, r`What is the $HD_3$ of the differential pair that follows, for an input amplitude of 5 mV?`], '%', (25 / (48 * 25.85 ** 2)) * 100, [r`$\tanh x\approx x-\frac{x^3}3$ dengan $x=\frac A{2V_t}\cos\omega t$, dan $\cos^3$ mengandung $\frac14\cos3\omega t$. Jadi $HD_3=\frac1{12}\left(\frac A{2V_t}\right)^2=\frac{A^2}{48V_t^2}=0.078\%$.`, r`$\tanh x\approx x-\frac{x^3}3$ with $x=\frac A{2V_t}\cos\omega t$, and $\cos^3$ contains $\frac14\cos3\omega t$. So $HD_3=\frac1{12}\left(\frac A{2V_t}\right)^2=\frac{A^2}{48V_t^2}=0.078\%$.`]),
    part([r`Dua nada dengan amplitudo sama masuk ke pasangan itu. Hasil campuran orde ketiganya $\frac{A^2}{16V_t^2}$ relatif terhadap setiap nada, dan deraunya di masukan setara 2 µV. Rentang bebas gangguan adalah perbandingan nada dan derau saat hasil campurannya tepat setinggi derau. Berapa rentang itu, dalam dB?`, r`Two tones of equal amplitude enter the pair. Their third-order mixing product is $\frac{A^2}{16V_t^2}$ relative to each tone, and the noise is equivalent to 2 µV at the input. The spurious-free range is the ratio of tone to noise when the mixing product is exactly as large as the noise. What is this range, in dB?`], 'dB', (2 / 3) * 20 * log10((4 * VT) / 2e-6), [r`Hasil campurannya setara dengan masukan $A\cdot\frac{A^2}{(4V_t)^2}$. Disamakan dengan derau $v_n$: $A=\left(16V_t^2v_n\right)^{1/3}$. Maka $\frac A{v_n}=\left(\frac{4V_t}{v_n}\right)^{2/3}$, yaitu $\frac23\cdot20\log_{10}\frac{103.4\ \text{mV}}{2\ \mu\text V}=62.8$ dB.`, r`The mixing product is equivalent to an input of $A\cdot\frac{A^2}{(4V_t)^2}$. Setting it equal to the noise $v_n$: $A=\left(16V_t^2v_n\right)^{1/3}$. Then $\frac A{v_n}=\left(\frac{4V_t}{v_n}\right)^{2/3}$, which is $\frac23\cdot20\log_{10}\frac{103.4\ \text{mV}}{2\ \mu\text V}=62.8$ dB.`])),
];
