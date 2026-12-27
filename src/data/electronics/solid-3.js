// Solid-state circuits, part 3: translinear circuits, bandgap references, stored charge and switching, noise and distortion.
// Notation: ../notation.js. V_t = 25.85 mV (thermal voltage).
import { lesson } from '../notation.js';

export const SOLID_SPECIAL = [
lesson('ss-translinear', 'ss-khusus', 'Loop translinear ¦ Translinear loops', 'Menjumlah logaritma berarti mengalikan arus, tanpa suhu dan tanpa satu resistor pun. ¦ Adding logarithms means multiplying currents, with no temperature and not one resistor.', String.raw`
. $V_{BE} = V_t\ln\frac{I_C}{I_s}$. Kalau beberapa $V_{BE}$ membentuk lingkaran, jumlahnya nol, dan logaritma mengubah jumlah itu jadi perkalian arus. ¦ $V_{BE} = V_t\ln\frac{I_C}{I_s}$. When several $V_{BE}$ form a closed loop they add to zero, and the logarithm turns that sum into a product of currents.
. Soal perkalian kecilnya sudah muncul di [rangkaian nonlinear](#/electronics/lessons/an-nonlinear). Di sini hukum umumnya. ¦ A small product problem already appeared in [nonlinear circuits](#/electronics/lessons/an-nonlinear). Here is the general law.
# Hukumnya ¦ The law
{! Di loop tertutup sambungan basis-emitor dengan jumlah searah jarum jam (CW) dan berlawanan (CCW) yang sama, $\prod_{CW}\frac{I_C}{A} = \prod_{CCW}\frac{I_C}{A}$, dengan $A$ luas emitor. ¦ In a closed loop of base-emitter junctions with as many clockwise (CW) as counterclockwise (CCW), $\prod_{CW}\frac{I_C}{A} = \prod_{CCW}\frac{I_C}{A}$, with $A$ the emitter areas.
. **Asumsi:** suhu semua sambungan sama, $\beta$ besar, tanpa resistansi basis dan emitor. ¦ **Assumption:** all junctions at one temperature, large $\beta$, no base or emitter resistance.
. $\sum_{CW}V_t\ln\frac{I_C}{AJ_s} = \sum_{CCW}V_t\ln\frac{I_C}{AJ_s}$. Bagi $V_t$, pangkatkan $e$. Karena jumlahnya sama, $J_s$ muncul sama banyak di kedua sisi dan hilang. $\blacksquare$ ¦ $\sum_{CW}V_t\ln\frac{I_C}{AJ_s} = \sum_{CCW}V_t\ln\frac{I_C}{AJ_s}$. Divide by $V_t$ and exponentiate. With equal numbers, $J_s$ appears equally often on both sides and drops out. $\blacksquare$
. $V_t$ hilang karena suhunya sama, $J_s$ hilang karena jumlahnya sama. Dua kebetulan yang dirancang. ¦ $V_t$ drops out because the temperature is shared, $J_s$ because the numbers match. Two coincidences, both by design.
. **Batas berlakunya:** galat offset 1 mV di loop menjadi galat 4% di hasil kali, karena $e^{1/25.85} = 1.04$. ¦ **Where it stops:** a 1 mV offset in the loop becomes a 4% error in the product, because $e^{1/25.85} = 1.04$.
}
{= Loop dengan $I_1, I_2$ (CW) dan dua transistor yang sama-sama membawa $I_o$ (CCW). Apa fungsinya? Coba 100 µA dan 400 µA. ¦ A loop with $I_1, I_2$ (CW) and two transistors that both carry $I_o$ (CCW). What does it compute? Try 100 µA and 400 µA.
. $I_o^2 = I_1I_2$: rata-rata geometris, 200 µA. Dengan $I_2$ tetap jadilah akar kuadrat. ¦ $I_o^2 = I_1I_2$: the geometric mean, 200 µA. With $I_2$ fixed it is a square root.
}
{= (Panjang vektor) Dua transistor berarus $x$, lawannya membawa $I_o + y$ dan $I_o - y$. Cari $I_o$ untuk $x = 3$, $y = 4$ (dalam 100 µA). ¦ (Length of a vector) Two transistors carry $x$, the opposing ones carry $I_o + y$ and $I_o - y$. Find $I_o$ for $x = 3$, $y = 4$ (in units of 100 µA).
. $x^2 = I_o^2 - y^2$: $I_o = \sqrt{x^2+y^2} = 5$, jadi 500 µA. Empat transistor menghitung Pythagoras dalam beberapa nanodetik. ¦ $x^2 = I_o^2 - y^2$: $I_o = \sqrt{x^2+y^2} = 5$, that is 500 µA. Four transistors do Pythagoras in a few nanoseconds.
}
# Pengali yang tepat ¦ An exact multiplier
{! Kalau tegangan masukan pasangan diferensial dibuat oleh dua dioda berarus $\frac{(1\pm x)I_X}{2}$, arus keluarannya terbagi $\frac{(1\pm x)I_Y}{2}$, **tepat** untuk semua $|x| < 1$. ¦ If the input voltage of a differential pair is made by two diodes carrying $\frac{(1\pm x)I_X}{2}$, its output current splits as $\frac{(1\pm x)I_Y}{2}$, **exactly** for all $|x| < 1$.
. **Asumsi:** hukum translinear di atas, luas sama. ¦ **Assumption:** the translinear law above, equal areas.
. Loop dioda-dioda-pasangan: $\frac{1+x}{1-x} = \frac{I_{C1}}{I_{C2}}$, dan $I_{C1} + I_{C2} = I_Y$. Satu-satunya solusinya $I_{C1} = \frac{(1+x)I_Y}{2}$. $\blacksquare$ ¦ The loop of diodes and pair: $\frac{1+x}{1-x} = \frac{I_{C1}}{I_{C2}}$, and $I_{C1} + I_{C2} = I_Y$. The only solution is $I_{C1} = \frac{(1+x)I_Y}{2}$. $\blacksquare$
. Dioda menghitung $\text{artanh}$, pasangan menghitung $\tanh$. Selisih keluarannya $xI_Y$: sebuah hasil kali. Dua pasangan bersilang memberi pengali empat kuadran, sel Gilbert. ¦ The diodes compute $\text{artanh}$, the pair computes $\tanh$. The output difference is $xI_Y$: a product. Two cross-coupled pairs give the four-quadrant multiplier, the Gilbert cell.
. **Batas berlakunya:** kelengkungan kembali lewat hambatan emitor: $r_e = 1$ Ω di 2 mA sudah 2 mV. ¦ **Where it stops:** curvature returns through emitter resistance: $r_e = 1$ Ω at 2 mA is already 2 mV.
}
& ss-gilbert Pembagian arus pasangan diferensial terhadap masukannya, tanpa dan dengan dioda pralinearisasi. Geser hambatan emitornya. ¦ Current split of a differential pair against its input, without and with predistortion diodes. Move the emitter resistance.
# Tantangan ¦ Challenges
{ (Arus basis) Pada loop rata-rata geometris tiap transistor kehilangan arus basis $\frac{I}{\beta}$ sehingga galat tiap faktor paling besar $\epsilon = \frac1\beta$. Buktikan galat relatif $I_o$ paling besar $2\epsilon$, dan jelaskan kenapa galat luas emitor bukan distorsi. ¦ (Base currents) In the geometric mean loop each transistor loses its base current $\frac I\beta$, so each factor is off by at most $\epsilon = \frac1\beta$. Prove that the relative error of $I_o$ is at most $2\epsilon$, and explain why emitter area errors are not distortion.
. $2\ln I_o = \ln I_1 + \ln I_2$ ditambah empat galat $\le\epsilon$: $\frac{4\epsilon}{2}$. $\blacksquare$ ¦ $2\ln I_o = \ln I_1 + \ln I_2$ plus four errors $\le\epsilon$: $\frac{4\epsilon}{2}$. $\blacksquare$
. Luas hanya mengalikan hasilnya dengan tetapan $\sqrt{\frac{A_3A_4}{A_1A_2}}$, sama untuk semua sinyal. ¦ Areas only multiply the result by a constant $\sqrt{\frac{A_3A_4}{A_1A_2}}$, the same for every signal.
}
{ (Kelas AB) Diode-bias tahap keluaran memberi loop $I_NI_P = I_Q^2$, dan bebannya $I_N - I_P = I_L$. Cari $I_N$, dan hitung arus terkecil transistor yang "mati" untuk $I_Q = 1$ mA, $I_L = 10$ mA. ¦ (Class AB) The diode bias of an output stage makes a loop $I_NI_P = I_Q^2$, and its load has $I_N - I_P = I_L$. Find $I_N$, and the smaller current, of the transistor that is "off", for $I_Q = 1$ mA, $I_L = 10$ mA.
. $I_N = \frac{I_L}{2} + \sqrt{\frac{I_L^2}{4} + I_Q^2} = 10.1$ mA, $I_P = 0.099$ mA. Ia nggak pernah tepat nol, jadi nggak ada sudut di penyilangan. ¦ $I_N = \frac{I_L}{2} + \sqrt{\frac{I_L^2}{4} + I_Q^2} = 10.1$ mA, $I_P = 0.099$ mA. It never quite reaches zero, so there is no corner at the crossover.
}
{ (Filter domain log) Kapasitor $C$ di basis transistor keluaran, dengan loop $I_{in}I_0 = I_o(I_0 + I_{cap})$. Buktikan $I_o$ adalah versi low-pass **linear** dari $I_{in}$, dan cari frekuensi sudutnya untuk $I_0 = 10$ µA, $C = 10$ pF. ¦ (Log-domain filter) A capacitor $C$ at the base of the output transistor, with the loop $I_{in}I_0 = I_o(I_0 + I_{cap})$. Prove that $I_o$ is a **linear** low-pass version of $I_{in}$, and find its corner for $I_0 = 10$ µA, $C = 10$ pF.
. $I_{cap} = C\dot V_{BE} = CV_t\frac{\dot I_o}{I_o}$. Substitusi: $I_{in} = I_o + \frac{CV_t}{I_0}\dot I_o$. $\blacksquare$ $\frac{I_0}{2\pi CV_t} = 6.2$ MHz, disetel dengan arus. ¦ $I_{cap} = C\dot V_{BE} = CV_t\frac{\dot I_o}{I_o}$. Substitute: $I_{in} = I_o + \frac{CV_t}{I_0}\dot I_o$. $\blacksquare$ $\frac{I_0}{2\pi CV_t} = 6.2$ MHz, tuned by a current.
. Setiap tegangan di dalamnya nonlinear, tapi dari arus ke arus linear sempurna. ¦ Every voltage inside is nonlinear, yet from current to current it is perfectly linear.
}
? $I_1 = 9$, $I_2 = 4$ µA. Rata-rata geometrisnya? ¦ $I_1 = 9$, $I_2 = 4$ µA. The geometric mean?
+ 6 µA
- 6.5 µA
- 36 µA
- 13 µA
^ $\sqrt{36}$.
? Suhu seluruh loop naik 50 K. Hasil kalinya? ¦ The whole loop warms by 50 K. Its product?
+ Tetap ¦ Unchanged
- Naik 17% ¦ Rises by 17%
- Turun 17% ¦ Falls by 17%
- Dua kali ¦ Doubles
^ $V_t$ dan $J_s$ hilang dari persamaan. ¦ $V_t$ and $J_s$ drop out.
? Loop dengan 3 sambungan CW dan 1 CCW? ¦ A loop with 3 CW and 1 CCW junctions?
+ $J_s$ nggak hilang, hasilnya bergantung suhu ¦ $J_s$ stays, so the result depends on temperature
- Tetap bebas suhu ¦ Still temperature free
- Menghitung pangkat tiga dengan tepat ¦ Computes an exact cube
- Mustahil dibuat ¦ Impossible to build
^ Sisanya $J_s^2$. ¦ $J_s^2$ is left over.
? Tanpa dioda pralinearisasi, keluaran pasangan sebanding dengan? ¦ Without predistortion diodes the output of the pair follows?
+ $\tanh\frac{v}{2V_t}$
- $v$
- $v^2$
- $\ln v$
^ Linear hanya untuk $v \ll 2V_t$. ¦ Linear only for $v \ll 2V_t$.
? Offset 0.5 mV di loop. Galatnya sekitar? ¦ A 0.5 mV offset in the loop. The error is about?
+ 2%
- 0.5%
- 10%
- 50%
^ $\frac{0.5}{25.85}$.
? MOSFET di subthreshold bisa dipakai di loop ini karena? ¦ MOSFETs in subthreshold work in such loops because?
+ Arusnya eksponensial terhadap $V_{GS}$ ¦ Their current is exponential in $V_{GS}$
- Arusnya kuadratik ¦ Their current is quadratic
- Gerbangnya berarus ¦ Their gate carries current
- Nggak bisa ¦ They do not work
^ Dengan $nV_t$ di tempat $V_t$. ¦ With $nV_t$ in place of $V_t$.
`),

lesson('ss-bandgap', 'ss-khusus', 'Acuan bandgap, dengan teliti ¦ Bandgap references, carefully', 'Kenapa angkanya selalu dekat 1.2 V, dan kelengkungan yang tersisa setelah kemiringannya nol. ¦ Why the number is always near 1.2 V, and the curvature left once the slope is zero.', String.raw`
. Di [regulator](#/electronics/lessons/an-regulator) kamu sudah menjumlahkan $V_{BE}$ yang turun dan $V_t$ yang naik. Di sana $V_{BE}$ dianggap garis lurus. Sebenarnya bukan. ¦ In [regulators](#/electronics/lessons/an-regulator) you already added a falling $V_{BE}$ to a rising $V_t$. There $V_{BE}$ was a straight line. It is not.
# Bentuk sebenarnya ¦ The true shape
{! $V_{BE}(T) = V_{G0} - (V_{G0} - V_{BE0})\frac{T}{T_0} - (\eta - x)\frac{kT}{q}\ln\frac{T}{T_0}$, kalau $I_s \propto T^\eta e^{-qV_{G0}/kT}$ dan $I_C \propto T^x$. ¦ $V_{BE}(T) = V_{G0} - (V_{G0} - V_{BE0})\frac{T}{T_0} - (\eta - x)\frac{kT}{q}\ln\frac{T}{T_0}$, if $I_s \propto T^\eta e^{-qV_{G0}/kT}$ and $I_C \propto T^x$.
. **Asumsi:** $V_{G0} \approx 1.205$ V adalah ekstrapolasi linear celah pita ke 0 K, $\eta \approx 3.8$. ¦ **Assumption:** $V_{G0} \approx 1.205$ V is the band gap extrapolated linearly to 0 K, $\eta \approx 3.8$.
. $V_{BE} = \frac{kT}{q}\ln\frac{I_C}{I_s}$. Kurangkan $\frac{T}{T_0}V_{BE0}$, tetapan awalnya hilang: ¦ $V_{BE} = \frac{kT}{q}\ln\frac{I_C}{I_s}$. Subtract $\frac{T}{T_0}V_{BE0}$ and the prefactors vanish:
= V_{BE} - \frac{T}{T_0}V_{BE0} = \frac{kT}{q}\left[(x-\eta)\ln\frac{T}{T_0} + \frac{qV_{G0}}{kT} - \frac{qV_{G0}}{kT_0}\right] \qquad\blacksquare
. Baca satu per satu: tetapan, garis lurus, lalu lengkungan $T\ln T$ yang nggak bisa dihapus oleh tegangan PTAT mana pun. ¦ Read it term by term: a constant, a straight line, then a $T\ln T$ curve that no PTAT voltage can cancel.
. **Batas berlakunya:** celah pitanya sendiri sedikit melengkung di suhu rendah. ¦ **Where it stops:** the gap itself bends slightly at low temperature.
}
{! (Tegangan ajaib) Kalau $V_{ref} = V_{BE} + K\,V_t$ dibuat datar di $T_0$, nilainya di sana **pasti** $V_{G0} + (\eta - x)V_{t0}$, apa pun ukuran transistor dan arusnya. ¦ (The magic voltage) If $V_{ref} = V_{BE} + K\,V_t$ is made flat at $T_0$, its value there **must** be $V_{G0} + (\eta - x)V_{t0}$, whatever the transistor size and current.
. **Asumsi:** bentuk $V_{BE}(T)$ di atas. ¦ **Assumption:** the shape of $V_{BE}(T)$ above.
. Turunan di $T_0$: $-\frac{V_{G0} - V_{BE0}}{T_0} - (\eta-x)\frac{V_{t0}}{T_0} + K\frac{V_{t0}}{T_0} = 0$, jadi $KV_{t0} = V_{G0} - V_{BE0} + (\eta-x)V_{t0}$. Tambahkan $V_{BE0}$. $\blacksquare$ ¦ The slope at $T_0$: $-\frac{V_{G0} - V_{BE0}}{T_0} - (\eta-x)\frac{V_{t0}}{T_0} + K\frac{V_{t0}}{T_0} = 0$, so $KV_{t0} = V_{G0} - V_{BE0} + (\eta-x)V_{t0}$. Add $V_{BE0}$. $\blacksquare$
. Akibat praktisnya besar: pabrik cukup menyetel **tegangan** di satu suhu, dan kemiringannya ikut benar. ¦ The practical consequence is large: the factory trims the **voltage** at one temperature, and the slope comes out right with it.
. **Batas berlakunya:** itu hanya benar kalau galatnya dari sebaran $V_{BE}$. Offset op-amp punya kemiringannya sendiri. ¦ **Where it stops:** this holds only when the error comes from the spread of $V_{BE}$. Op-amp offset has a slope of its own.
}
{= $V_{BE0} = 0.65$ V, $x = 1$, $\eta = 3.8$, $T_0 = 300$ K. $V_{ref}$, $K$, dan simpangannya di −40 °C dan 125 °C? ¦ $V_{BE0} = 0.65$ V, $x = 1$, $\eta = 3.8$, $T_0 = 300$ K. $V_{ref}$, $K$, and the deviation at −40 °C and 125 °C?
. $V_{ref} = 1.205 + 2.8\cdot0.02585 = 1.277$ V, $K = \frac{1.277 - 0.65}{0.02585} = 24.3$. ¦ $V_{ref} = 1.205 + 2.8\cdot0.02585 = 1.277$ V, $K = \frac{1.277 - 0.65}{0.02585} = 24.3$.
. $\Delta V = 2.8\,V_{t0}\left(\frac{T}{T_0} - 1 - \frac{T}{T_0}\ln\frac{T}{T_0}\right)$: −2.0 mV di 233 K, −3.5 mV di 398 K. Rata-rata 17 ppm/K, sudah bagus untuk lima transistor. ¦ $\Delta V = 2.8\,V_{t0}\left(\frac{T}{T_0} - 1 - \frac{T}{T_0}\ln\frac{T}{T_0}\right)$: −2.0 mV at 233 K, −3.5 mV at 398 K. On average 17 ppm/K, already good for five transistors.
}
& ss-lengkung $V_{ref}$ terhadap suhu, dalam mV dari nilainya di 300 K. Geser galat setelan $K$. ¦ $V_{ref}$ against temperature, in mV from its value at 300 K. Move the trim error of $K$.
# Sel Brokaw ¦ The Brokaw cell
. Q1 dan Q2 berbasis sama. Op-amp memaksa arusnya sama, dan emitor Q2 $n$ kali lebih luas dengan $R_1$ di bawahnya. Kedua arus turun lewat $R_2$. ¦ Q1 and Q2 share a base. An op-amp forces equal currents, and Q2 has $n$ times the emitter area with $R_1$ below it. Both currents go down through $R_2$.
@ skema/ssBrokaw $R_1$ menahan $\Delta V_{BE}$, $R_2$ membawa arus dua kali lipat. Acuannya ada di basis. ¦ $R_1$ holds $\Delta V_{BE}$, $R_2$ carries twice the current. The reference sits at the base.
= V_{ref} = V_{BE1} + \frac{2R_2}{R_1}V_t\ln n
{= $n = 8$, arus tiap sisi 50 µA, dan $K = 24.3$. Berapa $R_1$ dan $R_2$? ¦ $n = 8$, 50 µA per side, and $K = 24.3$. What are $R_1$ and $R_2$?
. $R_1 = \frac{25.85\cdot2.079}{50\ \mu\text{A}} = 1.075$ kΩ. $\frac{2R_2}{R_1} = \frac{24.3}{2.079} = 11.7$: $R_2 = 6.28$ kΩ. Hanya **rasio** resistor yang menentukan tegangannya. ¦ $R_1 = \frac{25.85\cdot2.079}{50\ \mu\text{A}} = 1.075$ kΩ. $\frac{2R_2}{R_1} = \frac{24.3}{2.079} = 11.7$: $R_2 = 6.28$ kΩ. Only the **ratio** of resistors sets the voltage.
}
# Tantangan ¦ Challenges
{ (Offset) Offset $V_{os}$ menambah $\Delta V_{BE}$. Berapa galat $V_{ref}$ per mV untuk $n = 8$, $K = 24.3$? Kenapa $n = 64$ nggak menolong delapan kali? ¦ (Offset) An offset $V_{os}$ adds to $\Delta V_{BE}$. How large is the error of $V_{ref}$ per mV for $n = 8$, $K = 24.3$? Why does $n = 64$ not help eightfold?
. Pengalinya $\frac{K}{\ln n} = 11.7$: 1 mV jadi 11.7 mV, hampir 1%. Di $n = 64$ pengalinya 5.8, karena $\ln n$ hanya dua kali. ¦ The multiplier is $\frac{K}{\ln n} = 11.7$: 1 mV becomes 11.7 mV, nearly 1%. At $n = 64$ it is 5.8, because $\ln n$ only doubles.
}
{ (Di bawah 1 V) Chip modern bercatu 0.9 V. Ganti penjumlahan tegangan dengan arus: $I = \frac{V_{BE}}{R_A} + \frac{V_t\ln n}{R_B}$ masuk ke $R_C$. Cari syarat datarnya dan rancang keluaran 0.6 V dengan $n = 8$, $R_B = 10$ kΩ. ¦ (Below 1 V) A modern chip runs from 0.9 V. Replace the sum of voltages by one of currents: $I = \frac{V_{BE}}{R_A} + \frac{V_t\ln n}{R_B}$ into $R_C$. Find the condition for flatness and design a 0.6 V output with $n = 8$, $R_B = 10$ kΩ.
. $V_o = \frac{R_C}{R_A}\left(V_{BE} + \frac{R_A}{R_B}V_t\ln n\right)$: kurungnya bandgap biasa. $R_A = \frac{24.27}{2.079}R_B = 117$ kΩ, dan $R_C = \frac{0.6}{1.277}R_A = 54.8$ kΩ. $\blacksquare$ ¦ $V_o = \frac{R_C}{R_A}\left(V_{BE} + \frac{R_A}{R_B}V_t\ln n\right)$: the bracket is an ordinary bandgap. $R_A = \frac{24.27}{2.079}R_B = 117$ kΩ, and $R_C = \frac{0.6}{1.277}R_A = 54.8$ kΩ. $\blacksquare$
}
{ (Termometer) $\Delta V_{BE}$ dari **satu** transistor yang bergantian diberi arus $I$ dan $16I$. Berapa µV per kelvin, dan ralat suhunya kalau rasio arus meleset 0.5%? Kenapa cara ini nggak perlu kalibrasi $I_s$? ¦ (A thermometer) $\Delta V_{BE}$ from **one** transistor carrying $I$ and $16I$ in turn. How many µV per kelvin, and what temperature error if the current ratio is off by 0.5%? Why does this need no calibration of $I_s$?
. $\frac kq\ln16 = 239$ µV/K. $\frac{\Delta T}{T} = \frac{0.005}{\ln16} = 0.18\%$, 0.54 K di 300 K. $I_s$ transistor yang sama menghapus dirinya sendiri. $\blacksquare$ ¦ $\frac kq\ln16 = 239$ µV/K. $\frac{\Delta T}{T} = \frac{0.005}{\ln16} = 0.18\%$, 0.54 K at 300 K. The $I_s$ of the same transistor cancels itself. $\blacksquare$
}
? Kenapa keluarannya dekat celah pita silikon? ¦ Why is the output close to the band gap of silicon?
+ Kemiringan nol memaksa $V_{BE} + KV_t$ ke ekstrapolasi 0 K ¦ Zero slope forces $V_{BE} + KV_t$ to the 0 K extrapolation
- Karena catunya 1.2 V ¦ Because the supply is 1.2 V
- Kebetulan nilai resistor ¦ A coincidence of resistor values
- Karena $\beta$ ¦ Because of $\beta$
^ Di 0 K suku PTAT-nya nol. ¦ At 0 K the PTAT term is zero.
? $K$ terlalu besar. $V_{ref}$ terhadap suhu? ¦ $K$ is too large. $V_{ref}$ against temperature?
+ Naik ¦ Rises
- Turun ¦ Falls
- Datar ¦ Flat
- Berosilasi ¦ Oscillates
^ Bagian PTAT menang. ¦ The PTAT part wins.
? $\Delta V_{BE}$ untuk $n = 8$ di 300 K? ¦ $\Delta V_{BE}$ for $n = 8$ at 300 K?
+ 53.8 mV
- 25.85 mV
- 207 mV
- 6.7 mV
^ $V_t\ln8$.
? Sisa setelah kemiringan dinolkan berbentuk? ¦ What remains once the slope is nulled has the shape of?
+ Bukit, turun di kedua ujung ¦ A hill, falling at both ends
- Garis lurus ¦ A straight line
- Lembah, naik di kedua ujung ¦ A valley, rising at both ends
- Sinus ¦ A sine
^ $-T\ln T$ cekung. ¦ $-T\ln T$ is concave.
? Semua resistor chip meleset +15% **bersama**. $V_{ref}$? ¦ All resistors on the chip are off by +15% **together**. $V_{ref}$?
+ Hampir nggak berubah ¦ Hardly changes
- Naik 15% ¦ Rises 15%
- Turun 15% ¦ Falls 15%
- Naik 30% ¦ Rises 30%
^ Rasio tetap. Hanya arusnya turun, dan $V_{BE}$ bergeser $V_t\ln1.15$, 3.6 mV. ¦ The ratio stays. Only the current falls, moving $V_{BE}$ by $V_t\ln1.15$, 3.6 mV.
? Arus kolektor PTAT ($x = 1$) dibanding tetap ($x = 0$) membuat kelengkungan? ¦ A PTAT collector current ($x = 1$) instead of a constant one ($x = 0$) makes the curvature?
+ Lebih kecil ¦ Smaller
- Lebih besar ¦ Larger
- Sama ¦ The same
- Nol ¦ Zero
^ $\eta - x$: 2.8 lawan 3.8. ¦ $\eta - x$: 2.8 against 3.8.
`),

lesson('ss-muatan', 'ss-khusus', 'Muatan tersimpan dan pensaklaran ¦ Stored charge and switching', 'BJT yang jenuh nggak bisa langsung mati, dan sejarah gerbang logika adalah sejarah menghindarinya. ¦ A saturated BJT cannot switch off at once, and the history of logic gates is the history of avoiding that.', String.raw`
. Model sinyal kecil nggak berlaku saat transistor pindah dari mati ke jenuh. Yang tetap berlaku adalah hitungan muatan. ¦ Small-signal models fail when a transistor goes from off to saturated. What still holds is the bookkeeping of charge.
. Fisika muatan basisnya ada di [BJT](#/electronics/lessons/dv-bjt). ¦ The physics of the base charge is in [the BJT](#/electronics/lessons/dv-bjt).
# Persamaan kendali muatan ¦ The charge control equation
= \frac{dQ}{dt} = i_B - \frac{Q}{\tau}, \qquad i_C = \frac{Q}{\tau_F}\ \text{(aktif)}, \qquad \beta = \frac{\tau}{\tau_F}
. Arus basis mengisi ember yang bocor. Arus kolektor hanya membaca isinya, sampai rangkaian luar membatasinya di $I_{C,sat}$. Kelebihan isinya adalah **muatan jenuh**. ¦ Base current fills a leaking bucket. Collector current just reads its level, until the outside circuit limits it to $I_{C,sat}$. The excess is the **saturation charge**.
{! Transistor jenuh dengan arus basis $I_{B1}$ yang tiba-tiba dibalik jadi $-I_{B2}$ tetap menghantar penuh selama $t_s = \tau\ln\frac{I_{B1} + I_{B2}}{I_{C,sat}/\beta + I_{B2}}$. ¦ A saturated transistor whose base current $I_{B1}$ suddenly reverses to $-I_{B2}$ keeps conducting fully for $t_s = \tau\ln\frac{I_{B1} + I_{B2}}{I_{C,sat}/\beta + I_{B2}}$.
. **Asumsi:** satu konstanta waktu $\tau$ baik saat aktif maupun jenuh, kapasitansi sambungan diabaikan, dan saklar sudah lama menyala. ¦ **Assumption:** one time constant $\tau$ both active and saturated, junction capacitances ignored, and a switch that has been on for long.
. Awalnya $Q = \tau I_{B1}$, tujuannya $-\tau I_{B2}$: $Q = \tau\left[-I_{B2} + (I_{B1} + I_{B2})e^{-t/\tau}\right]$. Jenuhnya selesai saat $\frac{Q}{\tau_F} = I_{C,sat}$, yaitu $Q = \frac{\tau I_{C,sat}}{\beta}$. $\blacksquare$ ¦ It starts at $Q = \tau I_{B1}$ and heads for $-\tau I_{B2}$: $Q = \tau\left[-I_{B2} + (I_{B1} + I_{B2})e^{-t/\tau}\right]$. Saturation ends when $\frac{Q}{\tau_F} = I_{C,sat}$, that is $Q = \frac{\tau I_{C,sat}}{\beta}$. $\blacksquare$
. **Batas berlakunya:** di transistor nyata $\tau$ saat jenuh berbeda dari saat aktif, karena sambungan kolektor ikut menyuntik muatan ke daerah kolektor. ¦ **Where it stops:** in a real transistor $\tau$ in saturation differs from the active one, because the collector junction injects charge into the collector region too.
}
{= $\tau = 500$ ns, $\beta = 50$, $I_{C,sat} = 10$ mA, $I_{B1} = 1$ mA. Waktu simpan dengan $I_{B2} = 1$ mA, dan kalau basisnya hanya dilepas? ¦ $\tau = 500$ ns, $\beta = 50$, $I_{C,sat} = 10$ mA, $I_{B1} = 1$ mA. The storage time with $I_{B2} = 1$ mA, and if the base is simply left open?
. $500\ln\frac{2}{1.2} = 255$ ns. Dilepas: $500\ln\frac{1}{0.2} = 805$ ns. Hampir satu mikrodetik transistor itu mengabaikan perintahmu. ¦ $500\ln\frac{2}{1.2} = 255$ ns. Left open: $500\ln\frac{1}{0.2} = 805$ ns. For nearly a microsecond that transistor ignores your order.
}
{! Kapasitor $C$ paralel dengan resistor basis $R_B$ menghapus muatan itu dalam sekejap kalau $C\,\Delta V = Q$, dan dengan $C = \frac{\tau}{R_B}$ arus kolektor mengikuti masukan **tanpa** ekor. ¦ A capacitor $C$ across the base resistor $R_B$ removes that charge at once if $C\,\Delta V = Q$, and with $C = \frac{\tau}{R_B}$ the collector current follows the input with **no** tail.
. **Asumsi:** $V_{BE}$ tetap, sumber tegangan tanpa hambatan. ¦ **Assumption:** constant $V_{BE}$, a voltage source without resistance.
. $i_B = \frac{v}{R_B} + C\dot v$ dengan $v$ tegangan di $R_B$. Di domain $s$: $Q = \frac{\tau}{1+s\tau}\cdot\frac{1 + sR_BC}{R_B}v$. Pole dan zero saling hapus di $R_BC = \tau$. $\blacksquare$ ¦ $i_B = \frac{v}{R_B} + C\dot v$ with $v$ the voltage across $R_B$. In the $s$ domain: $Q = \frac{\tau}{1+s\tau}\cdot\frac{1 + sR_BC}{R_B}v$. Pole and zero cancel at $R_BC = \tau$. $\blacksquare$
. **Batas berlakunya:** arus lonjakannya dibatasi sumber dan hambatan basis. Terlalu besar $C$-nya malah membuat muatan baru. ¦ **Where it stops:** the surge is limited by the source and the base resistance. Too large a $C$ just creates new charge.
}
& ss-simpan Arus kolektor setelah basisnya dimatikan. Geser arus basis balik $I_{B2}$. ¦ Collector current after the base is switched off. Move the reverse base current $I_{B2}$.
# Dari TTL ke ECL ¦ From TTL to ECL
| Keluarga ¦ Family | Akalnya ¦ The trick | Tundaan ¦ Delay
| TTL | Transistor masukan menyedot muatan basis ¦ The input transistor sucks out the base charge | ≈ 10 ns
| Schottky TTL | Dioda 0.3 V dari basis ke kolektor: nggak pernah jenuh ¦ A 0.3 V diode from base to collector: never saturates | ≈ 3 ns
| ECL | Pasangan diferensial memindahkan arus tetap ¦ A differential pair steers a constant current | < 1 ns
{= (Dioda penjepit) Basis 0.75 V, dioda Schottky 0.35 V ke kolektor. $V_{CE}$-nya berapa, dan ke mana arus basis yang berlebih? ¦ (The clamp) The base is at 0.75 V, with a 0.35 V Schottky diode to the collector. What is $V_{CE}$, and where does the excess base current go?
. $V_{CE} = 0.40$ V, lebih tinggi dari $V_{CE,sat} \approx 0.2$ V. Sambungan kolektor hanya maju 0.35 V, jadi hampir nggak menyuntik. Kelebihan arusnya lewat dioda, langsung ke kolektor. ¦ $V_{CE} = 0.40$ V, above $V_{CE,sat} \approx 0.2$ V. The collector junction is only 0.35 V forward, so it hardly injects. The excess goes through the diode, straight to the collector.
}
{= (ECL) Ekor 4 mA, beban 220 Ω. Ayunannya, dan sisa arus di sisi yang mati kalau masukannya berbeda 0.4 V? ¦ (ECL) A 4 mA tail, 220 Ω loads. The swing, and the current left on the off side when the inputs differ by 0.4 V?
. 0.88 V. Sisanya $\frac{4\ \text{mA}}{1 + e^{400/25.85}} = 0.76$ nA. Ayunan kecil, arus tetap, nggak ada yang jenuh, dan dayanya terbuang terus-menerus: itu sebabnya CMOS menang. ¦ 0.88 V. The remainder is $\frac{4\ \text{mA}}{1 + e^{400/25.85}} = 0.76$ nA. A small swing, constant current, nothing saturated, and power burnt all the time: that is why CMOS won.
}
# Tantangan ¦ Challenges
{ (Menyala) Dari mati, buktikan waktu sampai jenuh $t_r = \tau\ln\frac{1}{1 - 1/m}$ dengan $m = \frac{\beta I_{B1}}{I_{C,sat}}$ faktor penggerak berlebih. Lalu buktikan untuk $m$ besar $t_r \approx \frac\tau m$, dan $t_s$ (basis dilepas) $= \tau\ln m$. Apa komprominya? ¦ (Turning on) From off, prove that the time to saturation is $t_r = \tau\ln\frac{1}{1 - 1/m}$ with $m = \frac{\beta I_{B1}}{I_{C,sat}}$ the overdrive factor. Then prove that for large $m$ $t_r \approx \frac\tau m$, while $t_s$ (base left open) $= \tau\ln m$. What is the compromise?
. $Q = \tau I_{B1}(1 - e^{-t/\tau}) = \frac{\tau I_{C,sat}}{\beta}$. Lalu $-\ln(1-\frac1m) \approx \frac1m$, dan $t_s$ dari rumus dengan $I_{B2} = 0$. $\blacksquare$ ¦ $Q = \tau I_{B1}(1 - e^{-t/\tau}) = \frac{\tau I_{C,sat}}{\beta}$. Then $-\ln(1-\frac1m) \approx \frac1m$, and $t_s$ follows with $I_{B2} = 0$. $\blacksquare$
. Digerakkan lebih keras, ia menyala lebih cepat dan mati lebih lambat. Kapasitor percepatan memberi keduanya: keras hanya saat berpindah. ¦ Driven harder, it turns on sooner and off later. The speed-up capacitor gives both: hard only during the change.
}
{ (Turunnya) Setelah jenuh berakhir, buktikan arus kolektor turun ke nol dalam $t_f = \tau\ln\left(1 + \frac{I_{C,sat}}{\beta I_{B2}}\right)$. Hitung untuk contoh di atas, dan tunjukkan total mematikannya $\tau\ln\left(1 + \frac{I_{B1}}{I_{B2}}\right)$. ¦ (The fall) After saturation ends, prove that the collector current falls to zero in $t_f = \tau\ln\left(1 + \frac{I_{C,sat}}{\beta I_{B2}}\right)$. Evaluate for the example above, and show that turning off takes $\tau\ln\left(1 + \frac{I_{B1}}{I_{B2}}\right)$ in total.
. Dari $Q = \tau\frac{I_{C,sat}}{\beta}$ menuju $-\tau I_{B2}$, nol di $\ln\frac{I_{C,sat}/\beta + I_{B2}}{I_{B2}}$. $\blacksquare$ $500\ln1.2 = 91$ ns. Jumlahnya $500\ln2 = 347$ ns: $I_{C,sat}$ hilang dari totalnya. ¦ From $Q = \tau\frac{I_{C,sat}}{\beta}$ towards $-\tau I_{B2}$, zero at $\ln\frac{I_{C,sat}/\beta + I_{B2}}{I_{B2}}$. $\blacksquare$ $500\ln1.2 = 91$ ns. The sum is $500\ln2 = 347$ ns: $I_{C,sat}$ drops out of the total.
}
{ (Daya terbuang) Saklar mematikan 10 A dari 400 V. Selama $t_f = 100$ ns arus turun lurus sementara tegangannya sudah penuh. Buktikan energi per pemutusan $\frac12VIt_f$ dan hitung dayanya di 50 kHz. Kenapa waktu simpan sendiri nggak memanaskan? ¦ (Lost power) A switch turns off 10 A from 400 V. During $t_f = 100$ ns the current falls linearly while the voltage is already full. Prove that the energy per turn-off is $\frac12VIt_f$ and find the power at 50 kHz. Why does storage time itself not heat it?
. $\int_0^{t_f}VI\left(1 - \frac{t}{t_f}\right)dt = \frac12VIt_f = 0.2$ mJ. $\blacksquare$ 10 W. Selama $t_s$ tegangannya masih rendah. Tapi $t_s$ yang berubah-ubah mengacaukan pewaktuan, dan dua saklar bisa menyala bersama. ¦ $\int_0^{t_f}VI\left(1 - \frac{t}{t_f}\right)dt = \frac12VIt_f = 0.2$ mJ. $\blacksquare$ 10 W. During $t_s$ the voltage is still low. But a varying $t_s$ upsets the timing, and two switches can end up on together.
}
? $I_{B1}$ digandakan, basis lalu dilepas. Waktu simpannya? ¦ $I_{B1}$ doubles, then the base is left open. The storage time?
+ Bertambah $\tau\ln2$ ¦ Grows by $\tau\ln2$
- Dua kali ¦ Doubles
- Tetap ¦ Unchanged
- Setengah ¦ Halves
^ $\tau\ln\frac{\beta I_{B1}}{I_{C,sat}}$.
? $Q = \tau I_B$ di keadaan tunak berarti? ¦ $Q = \tau I_B$ in the steady state means?
+ Arus basis tepat mengganti yang berekombinasi ¦ Base current exactly replaces what recombines
- Muatannya terus bertambah ¦ The charge keeps growing
- Kolektornya mati ¦ The collector is off
- $\beta = 1$
^ $\frac{dQ}{dt} = 0$.
? Kenapa MOSFET daya nggak punya waktu simpan seperti ini? ¦ Why has a power MOSFET no such storage time?
+ Nggak ada pembawa minoritas yang disimpan ¦ No minority carriers are stored
- Gerbangnya tebal ¦ Its gate is thick
- Tegangannya rendah ¦ Its voltage is low
- $\beta$-nya besar ¦ Its $\beta$ is large
^ Yang tersisa hanya mengisi kapasitansi gerbang. ¦ All that is left is charging gate capacitance.
? $\tau = 100$ ns, $R_B = 10$ kΩ. Kapasitor percepatan yang tepat? ¦ $\tau = 100$ ns, $R_B = 10$ kΩ. The right speed-up capacitor?
+ 10 pF
- 100 pF
- 1 nF
- 1 pF
^ $\frac{\tau}{R_B}$.
? Dioda Schottky mencegah jenuh dengan? ¦ The Schottky diode prevents saturation by?
+ Menahan sambungan basis-kolektor di bawah 0.5 V ¦ Holding the base-collector junction below 0.5 V
- Menambah $\beta$ ¦ Raising $\beta$
- Menurunkan catu ¦ Lowering the supply
- Menyimpan muatannya ¦ Storing the charge itself
^ Dan dioda Schottky sendiri nggak menyimpan pembawa minoritas. ¦ And the Schottky diode itself stores no minority carriers.
? ECL cepat karena? ¦ ECL is fast because?
+ Transistornya nggak pernah jenuh dan ayunannya kecil ¦ Its transistors never saturate and its swing is small
- Catunya tinggi ¦ Its supply is high
- Dayanya rendah ¦ Its power is low
- Memakai MOSFET ¦ It uses MOSFETs
^ Harganya arus yang mengalir terus. ¦ The price is a current that always flows.
`),

lesson('ss-derau', 'ss-khusus', 'Merancang untuk derau dan distorsi ¦ Designing for noise and distortion', 'Lantai dan langit-langit sinyalmu, dan arus kolektor yang paling cocok untuk sumbermu. ¦ The floor and the ceiling of your signal, and the collector current that suits your source.', String.raw`
. [Derau](#/circuits/lessons/derau) menetapkan sinyal terkecil, distorsi yang terbesar. Di antara keduanya ada **rentang dinamis**, dan arus bias menggeser kedua ujungnya. ¦ [Noise](#/circuits/lessons/derau) sets the smallest signal, distortion the largest. Between them lies the **dynamic range**, and bias current moves both ends.
# Arus yang cocok ¦ The matching current
{! Penguat dengan derau $e_n$ dan $i_n$ (nggak berkorelasi) punya angka derau terkecil di $R_s = \frac{e_n}{i_n}$, yaitu $F_{min} = 1 + \frac{e_ni_n}{2kT}$. ¦ An amplifier with uncorrelated noise $e_n$ and $i_n$ has its lowest noise figure at $R_s = \frac{e_n}{i_n}$, namely $F_{min} = 1 + \frac{e_ni_n}{2kT}$.
. **Asumsi:** sumbernya resistif, dan $R_s$ boleh diubah dengan transformator tanpa rugi. ¦ **Assumption:** a resistive source, with $R_s$ changed by a lossless transformer.
. $F = 1 + \frac{e_n^2 + i_n^2R_s^2}{4kTR_s}$. Rata-rata aritmetik dan geometrik: $\frac{e_n^2}{R_s} + i_n^2R_s \ge 2e_ni_n$, sama saat keduanya sama. $\blacksquare$ ¦ $F = 1 + \frac{e_n^2 + i_n^2R_s^2}{4kTR_s}$. Arithmetic and geometric means: $\frac{e_n^2}{R_s} + i_n^2R_s \ge 2e_ni_n$, equal when the two terms match. $\blacksquare$
. **Batas berlakunya:** menambah **resistor** supaya $R_s$ "cocok" selalu memperburuk. $F$ mengecil hanya karena deraunya sendiri ikut dihitung sebagai sumber. ¦ **Where it stops:** adding a **resistor** to make $R_s$ "match" always makes things worse. $F$ falls only because its own noise is then counted as the source's.
}
{! Untuk BJT, arus terbaik adalah $I_C = \frac{V_t\sqrt\beta}{R_s}$, dan di sana $F = 1 + \frac{1}{\sqrt\beta}$, apa pun $R_s$. ¦ For a BJT the best current is $I_C = \frac{V_t\sqrt\beta}{R_s}$, and there $F = 1 + \frac{1}{\sqrt\beta}$, whatever $R_s$.
. **Asumsi:** hambatan basis dan derau $\frac1f$ diabaikan, begitu juga korelasi kecil $e_n$ dan $i_n$ (suku $\frac1\beta$ di $F$). ¦ **Assumption:** base resistance and $\frac1f$ noise ignored, and so is the small correlation of $e_n$ and $i_n$ (a term $\frac1\beta$ in $F$).
. $e_n^2 = \frac{2qI_C}{g_m^2} = \frac{2kTV_t}{I_C}$ dan $i_n^2 = \frac{2qI_C}{\beta}$. Kalikan: $e_ni_n = \frac{2kT}{\sqrt\beta}$, arusnya hilang. Bagi: $\frac{e_n}{i_n} = \frac{V_t\sqrt\beta}{I_C}$. $\blacksquare$ ¦ $e_n^2 = \frac{2qI_C}{g_m^2} = \frac{2kTV_t}{I_C}$ and $i_n^2 = \frac{2qI_C}{\beta}$. Multiply: $e_ni_n = \frac{2kT}{\sqrt\beta}$, and the current is gone. Divide: $\frac{e_n}{i_n} = \frac{V_t\sqrt\beta}{I_C}$. $\blacksquare$
. **Batas berlakunya:** untuk sumber kecil $r_b$ yang menentukan. Preamp kumparan bergerak memakai banyak transistor paralel justru untuk itu. ¦ **Where it stops:** for small sources $r_b$ decides. Moving-coil preamps put many transistors in parallel for just that reason.
}
{= $\beta = 200$, sumber 1 kΩ. Arus dan angka derau terbaik? Kalau dipakai 4 mA? ¦ $\beta = 200$, a 1 kΩ source. The best current and noise figure? And with 4 mA?
. $I_C = \frac{25.85\ \text{mV}\cdot14.1}{1\ \text{k}\Omega} = 366$ µA, $F = 1.071$, **0.30 dB**. ¦ $I_C = \frac{25.85\ \text{mV}\cdot14.1}{1\ \text{k}\Omega} = 366$ µA, $F = 1.071$, **0.30 dB**.
. Di 4 mA, 10.9 kali terlalu besar: $F = 1 + \frac{0.0707}{2}\left(10.9 + \frac{1}{10.9}\right) = 1.39$, 1.4 dB. Lembahnya landai: salah dua kali hanya jadi 0.37 dB. ¦ At 4 mA, 10.9 times too much: $F = 1 + \frac{0.0707}{2}\left(10.9 + \frac{1}{10.9}\right) = 1.39$, 1.4 dB. The valley is shallow: off by a factor of two costs only 0.37 dB.
}
& ss-nf Angka derau BJT terhadap arus kolektornya untuk tiga hambatan sumber. Geser $\beta$. ¦ BJT noise figure against collector current for three source resistances. Move $\beta$.
# Lengkungan yang tersisa ¦ The curvature that remains
{! Pasangan diferensial BJT dengan masukan $A\cos\omega t$ punya $HD_3 = \frac{A^2}{48V_t^2}$, dan titik potong orde tiganya $A_{IP3} = 4V_t = 103$ mV. ¦ A BJT differential pair with input $A\cos\omega t$ has $HD_3 = \frac{A^2}{48V_t^2}$, and its third-order intercept is $A_{IP3} = 4V_t = 103$ mV.
. **Asumsi:** pasangan seimbang, $A \ll 2V_t$. ¦ **Assumption:** a balanced pair, $A \ll 2V_t$.
. $\tanh x = x - \frac{x^3}{3} + \dots$ dengan $x = \frac{v}{2V_t}$. $\cos^3 = \frac{3\cos + \cos3\omega t}{4}$: $HD_3 = \frac13\cdot\frac14\cdot\frac{A^2}{4V_t^2}$. ¦ $\tanh x = x - \frac{x^3}{3} + \dots$ with $x = \frac{v}{2V_t}$. $\cos^3 = \frac{3\cos + \cos3\omega t}{4}$: $HD_3 = \frac13\cdot\frac14\cdot\frac{A^2}{4V_t^2}$.
. Dua nada beramplitudo $A$: $(\cos a + \cos b)^3$ berisi $\frac34\cos(2a - b)$, tiga kali lebih besar. $IM_3 = \frac{A^2}{16V_t^2}$, dan ekstrapolasinya mencapai 1 di $4V_t$. $\blacksquare$ ¦ Two tones of amplitude $A$: $(\cos a + \cos b)^3$ holds $\frac34\cos(2a - b)$, three times larger. $IM_3 = \frac{A^2}{16V_t^2}$, and its extrapolation reaches 1 at $4V_t$. $\blacksquare$
. Nada ketiga bisa disaring. $2a - b$ jatuh **tepat di sebelah** sinyalmu dan nggak bisa. ¦ The third harmonic can be filtered out. $2a - b$ falls **right beside** your signal and cannot.
. **Batas berlakunya:** jauh sebelum $4V_t$ deretnya sudah gagal. Titik potong itu ekstrapolasi, bukan titik kerja. ¦ **Where it stops:** the series fails long before $4V_t$. The intercept is an extrapolation, not an operating point.
}
{= Amplitudo berapa yang memberi $HD_3 = 1\%$? Dan $HD_3$ di 10 mV? ¦ Which amplitude gives $HD_3 = 1\%$? And $HD_3$ at 10 mV?
. $A = V_t\sqrt{0.48} = 17.9$ mV. Di 10 mV: 0.31%. Pasangan BJT hanya linear untuk milivolt, dan umpan balik op-amplah yang membuat masukannya sekecil itu. ¦ $A = V_t\sqrt{0.48} = 17.9$ mV. At 10 mV: 0.31%. A BJT pair is linear for millivolts only, and it is op-amp feedback that keeps its input that small.
}
& ss-im3 Sinyal dan IM₃ terhadap amplitudo masukan, relatif ke 1 V. Geser derau setara masukannya. ¦ Signal and IM₃ against input amplitude, relative to 1 V. Move the equivalent input noise.
# Tantangan ¦ Challenges
{ (Rentang dinamis) Buktikan rentang bebas gangguan, dari lantai derau sampai IM₃ menyentuh lantai yang sama, adalah $\frac23(P_{IP3} - P_n)$ dalam dB. Hitung untuk $A_{IP3} = 103$ mV dan derau 10 µV. ¦ (Dynamic range) Prove that the spurious-free range, from the noise floor to where IM₃ touches that same floor, is $\frac23(P_{IP3} - P_n)$ in dB. Evaluate for $A_{IP3} = 103$ mV and 10 µV of noise.
. IM₃ setara masukan naik 3 dB per dB: $3P - 2P_{IP3} = P_n$, jadi $P = \frac{P_n + 2P_{IP3}}{3}$ dan $P - P_n = \frac23(P_{IP3} - P_n)$. $\blacksquare$ $\frac23\cdot80.3 = 53.5$ dB. ¦ Input-referred IM₃ rises 3 dB per dB: $3P - 2P_{IP3} = P_n$, so $P = \frac{P_n + 2P_{IP3}}{3}$ and $P - P_n = \frac23(P_{IP3} - P_n)$. $\blacksquare$ $\frac23\cdot80.3 = 53.5$ dB.
}
{ (Degenerasi) Resistor $R_E$ di tiap emitor dengan $T = g_mR_E$. Buktikan $HD_3$ pada masukan yang sama turun $(1+T)^3$ kali di orde terendah. Berapa kali derau masukannya naik untuk $T = 4$ ($r_b$ dan arus basis diabaikan)? ¦ (Degeneration) A resistor $R_E$ in each emitter, with $T = g_mR_E$. Prove that $HD_3$ at the same input falls by $(1+T)^3$ to lowest order. By how much does the input noise rise for $T = 4$ ($r_b$ and base current ignored)?
. $i = a_1u + a_3u^3$ dengan $u = v - R'i$, $a_1R' = T$. Orde 1: $i_1 = \frac{a_1v}{1+T}$. Orde 3: $i_3(1+T) = a_3\left(\frac{v}{1+T}\right)^3$. Rasionya $\frac{a_3v^2}{a_1(1+T)^3}$. $\blacksquare$ ¦ $i = a_1u + a_3u^3$ with $u = v - R'i$, $a_1R' = T$. Order 1: $i_1 = \frac{a_1v}{1+T}$. Order 3: $i_3(1+T) = a_3\left(\frac{v}{1+T}\right)^3$. The ratio is $\frac{a_3v^2}{a_1(1+T)^3}$. $\blacksquare$
. Daya derau tiap sisi dari $\frac{2kT_a}{g_m}$ jadi $\frac{2kT_a}{g_m} + 4kT_aR_E$: $1 + 2T = 9$ kali, tegangannya 3 kali. Distorsinya 125 kali lebih kecil. ($T_a$: suhu.) ¦ Noise power per side goes from $\frac{2kT_a}{g_m}$ to $\frac{2kT_a}{g_m} + 4kT_aR_E$: $1 + 2T = 9$ times, 3 times in voltage. The distortion is 125 times less. ($T_a$: temperature.)
}
{ (Tanpa orde tiga) BJT tunggal dengan $R_E$: $V_{BE} = V_t\ln\frac{I}{I_s}$. Buktikan koefisien orde tiga arus terhadap $v$ nol tepat di $g_mR_E = \frac12$. ¦ (No third order) A single BJT with $R_E$: $V_{BE} = V_t\ln\frac{I}{I_s}$. Prove that the third-order coefficient of current against $v$ is zero at exactly $g_mR_E = \frac12$.
. Misalkan $y = \frac{i}{I_C}$: $\frac{v}{V_t} = \ln(1+y) + Ty = (1+T)y - \frac{y^2}{2} + \frac{y^3}{3} - \dots$. Balikkan deretnya: koefisien $y$ orde tiga sebanding $2b_2^2 - b_1b_3 = \frac{2}{4} - \frac{1+T}{3}$. Nol di $T = \frac12$. $\blacksquare$ ¦ Let $y = \frac{i}{I_C}$: $\frac{v}{V_t} = \ln(1+y) + Ty = (1+T)y - \frac{y^2}{2} + \frac{y^3}{3} - \dots$. Invert the series: the third-order coefficient of $y$ is proportional to $2b_2^2 - b_1b_3 = \frac{2}{4} - \frac{1+T}{3}$. Zero at $T = \frac12$. $\blacksquare$
. Perancang radio memakainya, dengan tegangan 12.9 mV di $R_E$. Orde kelimanya tetap ada. ¦ Radio designers use it, with 12.9 mV across $R_E$. The fifth order is still there.
}
? Sumber 100 Ω, $\beta = 100$. Arus derau terbaik? ¦ A 100 Ω source, $\beta = 100$. The lowest-noise current?
+ 2.6 mA
- 0.26 mA
- 26 µA
- 26 mA
^ $\frac{25.85\cdot10}{100}$ mA.
? Amplitudo naik 10 dB. IM₃ relatif ke sinyal? ¦ Amplitude goes up 10 dB. IM₃ relative to the signal?
+ Naik 20 dB ¦ Rises 20 dB
- Naik 10 dB ¦ Rises 10 dB
- Naik 30 dB ¦ Rises 30 dB
- Tetap ¦ Unchanged
^ IM₃ naik 30, sinyalnya 10. ¦ IM₃ rises 30, the signal 10.
? Pasangan diferensial seimbang hampir nggak punya $HD_2$ karena? ¦ A balanced differential pair has almost no $HD_2$ because?
+ $\tanh$ ganjil ¦ $\tanh$ is odd
- Umpan baliknya kuat ¦ Its feedback is strong
- Arusnya kecil ¦ Its current is small
- $\beta$ besar ¦ $\beta$ is large
^ Yang ganjil nggak punya suku kuadrat. Ketidakseimbangan mengembalikannya. ¦ An odd function has no square term. Imbalance brings it back.
? Untuk sumber 10 MΩ, masukan yang cocok? ¦ For a 10 MΩ source, which input fits?
+ FET
- BJT di 1 mA ¦ A BJT at 1 mA
- BJT di 10 mA ¦ A BJT at 10 mA
- Basis bersama ¦ Common base
^ Arus optimal BJT-nya puluhan nA, sedangkan derau arus FET hampir nol. ¦ The optimum BJT current is tens of nA, while a FET has almost no current noise.
? Empat transistor paralel, arus **total** tetap. Derau dari $r_b$? ¦ Four transistors in parallel, the same **total** current. The noise voltage of $r_b$?
+ Setengah ¦ Halves
- Tetap ¦ Unchanged
- Dua kali ¦ Doubles
- Seperempat ¦ A quarter
^ $r_b$ efektif seperempat, tegangannya $\sqrt{}$ dari itu. ¦ The effective $r_b$ is a quarter, its voltage the $\sqrt{}$ of that.
? Nada 900 dan 901 MHz. IM₃ muncul di? ¦ Tones at 900 and 901 MHz. IM₃ appears at?
+ 899 dan 902 MHz ¦ 899 and 902 MHz
- 1 MHz
- 1801 MHz
- 2700 MHz saja ¦ 2700 MHz only
^ $2a - b$ dan $2b - a$. ¦ $2a - b$ and $2b - a$.
`),
];
