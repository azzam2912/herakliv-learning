// Analogue electronics, part three: nonlinear op-amp circuits, oscillators, regulators, layout and sensors. Line notation of ../notation.js.
import { lesson } from '../notation.js';

export const ANALOG_SYSTEMS = [
lesson('an-nonlinear', 'an-sistem', 'Rangkaian op-amp nonlinear ¦ Nonlinear op-amp circuits', 'Dioda tanpa 0.7 V, logaritma dari satu transistor, dan pembanding yang nggak ragu-ragu. ¦ Diodes without the 0.7 V, a logarithm from one transistor, and a comparator that never dithers.', String.raw`
. Umpan balik bisa menyembunyikan cacat sebuah komponen, atau justru memakai kurvanya. Umpan balik **positif** membuat sesuatu yang lain lagi: rangkaian yang punya ingatan. ¦ Feedback can hide a part's flaws, or put its curve to use. **Positive** feedback makes something else again: a circuit with a memory.
# Penyearah presisi ¦ The precision rectifier
@ skema/anPresisi Dioda di dalam loop umpan balik. Op-amp menaikkan keluarannya sendiri 0.7 V lebih tinggi. ¦ A diode inside the feedback loop. The op-amp raises its own output 0.7 V higher.
{! Dioda di dalam loop dengan penguatan $A$ punya ambang efektif $\frac{V_D}{1+A}$, bukan $V_D$. ¦ A diode inside a loop of gain $A$ has an effective threshold of $\frac{V_D}{1+A}$ instead of $V_D$.
. **Asumsi:** dioda menyala dengan tegangan $V_D$, op-amp linear, keluaran $v_o$ kembali ke masukan $-$. ¦ **Assumption:** the diode conducts at a voltage $V_D$, the op-amp is linear, and the output $v_o$ returns to the $-$ input.
. $v_o=A(v_i-v_o)-V_D$, jadi $v_o=\frac{A}{1+A}\left(v_i-\frac{V_D}{A}\right)$. Keluarannya positif mulai $v_i=\frac{V_D}A\approx\frac{V_D}{1+A}$. $\blacksquare$ ¦ $v_o=A(v_i-v_o)-V_D$, so $v_o=\frac{A}{1+A}\left(v_i-\frac{V_D}{A}\right)$. The output is positive from $v_i=\frac{V_D}A\approx\frac{V_D}{1+A}$ on. $\blacksquare$
. Dengan $A=10^5$ itu 7 µV. ¦ With $A=10^5$ that is 7 µV.
. **Batas berlakunya:** saat masukannya negatif loop terputus dan op-amp jenuh di catu bawah. Untuk kembali ia harus menempuh belasan volt dengan slew rate: 12.7 V pada 0.5 V/µs butuh 25 µs. ¦ **Where it stops:** with a negative input the loop opens and the op-amp saturates at the lower supply. To return it must cover many volts at its slew rate: 12.7 V at 0.5 V/µs takes 25 µs.
}
. Versi yang lebih baik memakai dua dioda pada rangkaian membalik, supaya loop selalu tertutup dan op-amp nggak pernah jenuh. ¦ A better version uses two diodes in an inverting circuit, so the loop is always closed and the op-amp never saturates.
# Penguat log ¦ The log amplifier
. Taruh transistor di jalur umpan balik. Arus masuknya $\frac{v_i}R$, dan transistornya menjawab dengan $V_{BE}$: ¦ Put a transistor in the feedback path. The input current is $\frac{v_i}R$, and the transistor answers with a $V_{BE}$:
= v_o=-V_t\ln\frac{v_i}{RI_S}
{= $R=10$ kΩ, $I_S=10^{-14}$ A. Berapa keluarannya untuk 1 V dan 1 mV? ¦ $R=10$ kΩ, $I_S=10^{-14}$ A. What is the output for 1 V and for 1 mV?
. 100 µA: $-0.595$ V. 100 nA: $-0.417$ V. Tiga dekade masukan jadi 179 mV: 59.5 mV per dekade. ¦ 100 µA: $-0.595$ V. 100 nA: $-0.417$ V. Three decades of input become 179 mV: 59.5 mV per decade.
. Tapi $I_S$ berlipat dua tiap beberapa kelvin. Obatnya: kurangkan log dari arus acuan lewat transistor kembar, jadi $V_t\ln\frac{I_1}{I_2}$. Sisa $V_t\propto T$ dibayar dengan resistor peka suhu, 0.33% per kelvin. ¦ But $I_S$ doubles every few kelvin. The cure: subtract the log of a reference current through a matched transistor, leaving $V_t\ln\frac{I_1}{I_2}$. The remaining $V_t\propto T$ is paid off with a temperature-dependent resistor, 0.33% per kelvin.
}
# Schmitt trigger ¦ The Schmitt trigger
@ skema/anSchmitt Schmitt trigger membalik. Umpan baliknya ke masukan **positif**. ¦ An inverting Schmitt trigger. Its feedback goes to the **positive** input.
{! Dengan keluaran $\pm V_s$ dan $\beta=\frac{R_1}{R_1+R_2}$, ambangnya $\pm\beta V_s$. Derau dengan puncak ke puncak di bawah $2\beta V_s$ nggak pernah membuatnya berpindah dua kali. ¦ With outputs $\pm V_s$ and $\beta=\frac{R_1}{R_1+R_2}$, the thresholds are $\pm\beta V_s$. Noise with a peak-to-peak value below $2\beta V_s$ never makes it switch twice.
. **Asumsi:** pembanding ideal, masukan = sinyal yang naik terus ditambah derau. ¦ **Assumption:** an ideal comparator; the input is a steadily rising signal plus noise.
. $v_+=\beta v_o$. Saat keluaran $+V_s$ ia berpindah ketika $v_i>\beta V_s$. Sekarang ambangnya langsung melompat ke $-\beta V_s$. Untuk kembali, masukan harus **turun** $2\beta V_s$ dari titik pindahnya. Sinyalnya hanya naik, jadi deraulah yang harus melakukannya. $\blacksquare$ ¦ $v_+=\beta v_o$. With the output at $+V_s$ it switches when $v_i>\beta V_s$. The threshold then jumps at once to $-\beta V_s$. To return, the input must **fall** by $2\beta V_s$ from the switching point. The signal only rises, so the noise would have to do that. $\blacksquare$
. **Batas berlakunya:** histeresis menggeser waktu perpindahan. Untuk mengukur fase, geseran itu galat. ¦ **Where it stops:** hysteresis shifts the moment of switching. For measuring phase that shift is an error.
}
& an-schmitt Sinyal berderau dan keluaran Schmitt. Kecilkan histeresisnya sampai keluarannya mulai berkedip. ¦ A noisy signal and the Schmitt output. Reduce the hysteresis until the output begins to flicker.
{= Keluaran $\pm12$ V, $R_1=10$ kΩ, $R_2=100$ kΩ. Berapa ambangnya? ¦ Outputs $\pm12$ V, $R_1=10$ kΩ, $R_2=100$ kΩ. What are the thresholds?
. $\beta=\frac1{11}$: $\pm1.09$ V, histeresis 2.18 V. ¦ $\beta=\frac1{11}$: $\pm1.09$ V, a hysteresis of 2.18 V.
}
# Tantangan ¦ Challenges
{ Rancang Schmitt trigger membalik dari catu tunggal 5 V (keluaran 0 atau 5 V) dengan ambang 2 V dan 3 V. ¦ Design an inverting Schmitt trigger from a single 5 V supply (output 0 or 5 V) with thresholds of 2 V and 3 V.
. Tiga resistor ke $v_+$: $R_a$ ke 5 V, $R_b$ ke ground, $R_f$ ke keluaran. $v_+=\frac{5G_a+v_oG_f}{G_a+G_b+G_f}$. ¦ Three resistors to $v_+$: $R_a$ to 5 V, $R_b$ to ground, $R_f$ to the output. $v_+=\frac{5G_a+v_oG_f}{G_a+G_b+G_f}$.
. Selisih ambang: $\frac{5G_f}{\Sigma}=1$, jadi $G_f=\frac\Sigma5$. Ambang bawah: $\frac{5G_a}\Sigma=2$, jadi $G_a=\frac{2\Sigma}5$, dan $G_b=\frac{2\Sigma}5$. Misalnya $R_a=R_b=10$ kΩ, $R_f=20$ kΩ. ¦ Threshold difference: $\frac{5G_f}{\Sigma}=1$, so $G_f=\frac\Sigma5$. Lower threshold: $\frac{5G_a}\Sigma=2$, so $G_a=\frac{2\Sigma}5$, and $G_b=\frac{2\Sigma}5$. For example $R_a=R_b=10$ kΩ, $R_f=20$ kΩ.
}
{ Dengan empat transistor dan aturan $\sum V_{BE}$, buat rangkaian yang menghitung $I_o=\frac{I_1I_2}{I_3}$. Kenapa hasilnya nggak bergantung pada suhu? ¦ With four transistors and the $\sum V_{BE}$ rule, build a circuit that computes $I_o=\frac{I_1I_2}{I_3}$. Why does it not depend on temperature?
. Susun loop: $V_{BE1}+V_{BE2}=V_{BE3}+V_{BEo}$. Karena $V_{BE}=V_t\ln\frac I{I_S}$: $\ln I_1I_2=\ln I_3I_o$. $V_t$ dan $I_S$ hilang di kedua sisi (prinsip translinear). $\blacksquare$ ¦ Arrange a loop: $V_{BE1}+V_{BE2}=V_{BE3}+V_{BEo}$. As $V_{BE}=V_t\ln\frac I{I_S}$: $\ln I_1I_2=\ln I_3I_o$. $V_t$ and $I_S$ cancel on both sides (the translinear principle). $\blacksquare$
. Dengan $I_1=I_2$ ia mengkuadratkan. Dengan $I_3=I_o$ ia mengambil akar. ¦ With $I_1=I_2$ it squares. With $I_3=I_o$ it takes a square root.
}
{ Detektor puncak: penyearah presisi mengisi $C$. Untuk sinus 1 kHz, kapasitor 100 nF, dan op-amp yang bisa memberi 10 mA, berapa amplitudo terbesar yang masih bisa dikejar, dan berapa $R$ pembuangnya supaya turun paling banyak 1% per periode? ¦ A peak detector: a precision rectifier charges $C$. For a 1 kHz sine, a 100 nF capacitor and an op-amp that can supply 10 mA, what is the largest amplitude it can follow, and which bleed $R$ lets it droop at most 1% per period?
. Arusnya $C\,2\pi fA\le10$ mA: $A\le15.9$ V. Penurunan: $\frac{1\ \text{ms}}{RC}\le0.01$, jadi $R\ge1$ MΩ. ¦ The current is $C\,2\pi fA\le10$ mA: $A\le15.9$ V. Droop: $\frac{1\ \text{ms}}{RC}\le0.01$, so $R\ge1$ MΩ.
. Sebaliknya, kalau amplitudonya turun mendadak, butuh $RC=0.1$ s untuk menyadarinya. ¦ In exchange, if the amplitude drops suddenly it takes $RC=0.1$ s to notice.
}
? Umpan balik Schmitt trigger pergi ke masukan ¦ A Schmitt trigger's feedback goes to the
+ Positif ¦ Positive input
- Negatif ¦ Negative input
- Keduanya sama besar ¦ Both inputs equally
- Nggak ada umpan balik ¦ Neither: there is no feedback
^ Itu yang memberi dua keadaan stabil. ¦ That is what gives it two stable states.
? Penyearah presisi gagal di frekuensi tinggi terutama karena ¦ A precision rectifier fails at high frequency mainly because of
+ Op-amp harus keluar dari jenuh ¦ The op-amp has to leave saturation
- Arus bias ¦ Bias current
- Offset
- Hambatan masukannya kecil ¦ Its low input resistance
^ Perjalanan belasan volt itu dibatasi slew rate. ¦ That trip of many volts is limited by the slew rate.
? Masukan penguat log naik 10 kali. Keluarannya berubah ¦ A log amplifier's input rises tenfold. Its output changes by
+ 60 mV
- 26 mV
- 10 kali ¦ A factor of 10
- 0.7 V
^ $V_t\ln10$.
? Derau 80 mV puncak ke puncak. Histeresis yang aman ¦ Noise of 80 mV peak to peak. A safe hysteresis
+ 150 mV
- 40 mV
- 0
- 10 mV
^ Harus lebih dari derau puncak ke puncaknya. ¦ It must exceed the peak-to-peak noise.
? Kenapa pembanding khusus dipakai, bukan op-amp biasa? ¦ Why use a dedicated comparator instead of an op-amp?
+ Op-amp lambat keluar dari jenuh ¦ An op-amp leaves saturation slowly
- Op-amp nggak punya dua masukan ¦ An op-amp lacks two inputs
- Pembanding punya penguatan 1 ¦ A comparator has a gain of 1
- Op-amp nggak bisa dipakai tanpa kapasitor ¦ An op-amp cannot work without a capacitor
^ Kapasitor kompensasinya membuat ia lambat. ¦ Its compensation capacitor makes it slow.
? Keluaran $\pm10$ V, ambang yang diinginkan $\pm2$ V. $\frac{R_2}{R_1}$? ¦ Outputs $\pm10$ V, wanted thresholds $\pm2$ V. $\frac{R_2}{R_1}$?
+ 4
- 5
- 0.2
- 10
^ $\beta=\frac15$, jadi $R_2=4R_1$. ¦ $\beta=\frac15$, so $R_2=4R_1$.
`),
lesson('an-osilator', 'an-sistem', 'Osilator dan pewaktu ¦ Oscillators and timers', 'Syarat Barkhausen, jembatan Wien, multivibrator, dan 555. ¦ The Barkhausen condition, the Wien bridge, the multivibrator and the 555.', String.raw`
. Osilator adalah penguat yang masukannya keluarannya sendiri. Ada dua keluarga: yang linear memilih frekuensi dengan fase, yang relaksasi mengisi dan mengosongkan kapasitor di antara dua ambang. ¦ An oscillator is an amplifier fed by its own output. There are two families: linear ones choose a frequency by phase, relaxation oscillators charge and discharge a capacitor between two thresholds.
# Syarat Barkhausen ¦ The Barkhausen condition
{! Loop dengan penguatan loop $L(s)=A\beta(s)$ (umpan balik positif) punya osilasi yang bertahan di $\omega_0$ hanya kalau $L(j\omega_0)=1$: besarnya 1 dan fasenya kelipatan 360°. ¦ A loop with loop gain $L(s)=A\beta(s)$ (positive feedback) sustains an oscillation at $\omega_0$ only if $L(j\omega_0)=1$: magnitude 1 and phase a multiple of 360°.
. **Asumsi:** loop linear dan nggak berubah terhadap waktu, tanpa masukan. ¦ **Assumption:** a linear, time-invariant loop without input.
. Keluaran $Ve^{j\omega_0t}$ setelah sekali putar jadi $L(j\omega_0)Ve^{j\omega_0t}$, dan harus sama dengan dirinya. Jadi $\left(1-L(j\omega_0)\right)V=0$ dengan $V\ne0$. $\blacksquare$ ¦ An output $Ve^{j\omega_0t}$ comes back after one trip as $L(j\omega_0)Ve^{j\omega_0t}$ and must equal itself. So $\left(1-L(j\omega_0)\right)V=0$ with $V\ne0$. $\blacksquare$
. **Batas berlakunya:** ini syarat **perlu**, untuk osilasi yang tepat bertahan. Supaya osilasi tumbuh dari derau, pole loop tertutup harus di kanan. Banyak loop punya $|L|>1$ di fase 360° dan tetap stabil; periksa dengan Nyquist. ¦ **Where it stops:** this is a **necessary** condition for an oscillation that just sustains itself. To grow out of noise, closed-loop poles must lie in the right half-plane. Many loops have $|L|>1$ at 360° and are still stable; check with Nyquist.
}
# Jembatan Wien ¦ The Wien bridge
@ skema/anWien Osilator jembatan Wien. RC seri dan paralel memilih frekuensi, $R_f$ dan $R_1$ memberi penguatan 3. ¦ A Wien bridge oscillator. Series and parallel RC choose the frequency, $R_f$ and $R_1$ set a gain of 3.
{! Untuk $R$ dan $C$ yang sama, jaringan Wien meneruskan $\frac13$ dengan fase nol di $\omega_0=\frac1{RC}$. Dengan penguatan $K$ amplitudonya berubah dengan laju $\frac{K-3}{2RC}$. ¦ With equal $R$ and $C$ the Wien network passes $\frac13$ at zero phase at $\omega_0=\frac1{RC}$. With a gain $K$ the amplitude changes at a rate $\frac{K-3}{2RC}$.
. **Asumsi:** op-amp ideal dengan penguatan $K=1+\frac{R_f}{R_1}$. ¦ **Assumption:** an ideal op-amp with gain $K=1+\frac{R_f}{R_1}$.
. Dengan $x=sRC$: $\beta=\frac{x}{x^2+3x+1}$. Di $x=j$: $\frac j{3j}=\frac13$. ¦ With $x=sRC$: $\beta=\frac{x}{x^2+3x+1}$. At $x=j$: $\frac j{3j}=\frac13$.
. $1-K\beta=0$ memberi $x^2+(3-K)x+1=0$, jadi bagian real pole-nya $\frac{K-3}{2RC}$. $\blacksquare$ ¦ $1-K\beta=0$ gives $x^2+(3-K)x+1=0$, so the poles have real part $\frac{K-3}{2RC}$. $\blacksquare$
. **Batas berlakunya:** nggak ada resistor yang memberi tepat 3. Penguatan harus turun saat amplitudo naik: lampu pijar, FET, atau dioda. ¦ **Where it stops:** no resistor gives exactly 3. The gain must fall as the amplitude rises: with a light bulb, a FET or diodes.
}
{= $R=10$ kΩ, $C=15.9$ nF, $K=3.1$. Berapa frekuensinya, dan berapa lama dari derau 1 µV sampai 1 V? ¦ $R=10$ kΩ, $C=15.9$ nF, $K=3.1$. What is its frequency, and how long from 1 µV of noise to 1 V?
. 1.00 kHz. Konstanta waktu tumbuhnya $\frac{2RC}{0.1}=3.18$ ms, dan $\ln10^6=13.8$ kalinya 44 ms. ¦ 1.00 kHz. The growth time constant is $\frac{2RC}{0.1}=3.18$ ms, and $\ln10^6=13.8$ times that is 44 ms.
. Dengan $K=3.001$ butuh 4.4 detik. Osilator yang sangat bersih sangat lambat menyala. ¦ With $K=3.001$ it takes 4.4 seconds. A very clean oscillator is very slow to start.
}
# Multivibrator ¦ The multivibrator
. [Schmitt trigger](#/electronics/lessons/an-nonlinear) membalik, dengan RC dari keluaran ke masukannya. Kapasitor mengejar keluaran, dan tiap kali hampir sampai, keluarannya berpindah. ¦ An inverting [Schmitt trigger](#/electronics/lessons/an-nonlinear) with an RC from its output to its input. The capacitor chases the output, and whenever it gets close, the output flips.
{! Periodenya $T=2RC\ln\frac{1+\beta}{1-\beta}$, tanpa bergantung pada tegangan catu. ¦ Its period is $T=2RC\ln\frac{1+\beta}{1-\beta}$, independent of the supply voltage.
. **Asumsi:** keluaran simetris $\pm V_s$, pembanding tanpa tunda. ¦ **Assumption:** symmetric outputs $\pm V_s$ and a comparator without delay.
. Dari $-\beta V_s$ kapasitor menuju $+V_s$: $v=V_s-(1+\beta)V_se^{-t/RC}$. Ia sampai di $\beta V_s$ saat $e^{t/RC}=\frac{1+\beta}{1-\beta}$. Setengah periode lainnya sama. $\blacksquare$ ¦ From $-\beta V_s$ the capacitor heads for $+V_s$: $v=V_s-(1+\beta)V_se^{-t/RC}$. It reaches $\beta V_s$ when $e^{t/RC}=\frac{1+\beta}{1-\beta}$. The other half is the same. $\blacksquare$
. **Batas berlakunya:** kalau $\beta\to1$ kapasitor mendekati ambangnya hampir mendatar, dan sedikit derau menggeser waktunya banyak. Pilih $\beta$ sekitar 0.3 sampai 0.5. ¦ **Where it stops:** as $\beta\to1$ the capacitor nears its threshold almost horizontally, and a little noise shifts the timing a lot. Choose $\beta$ around 0.3 to 0.5.
}
& an-astabil Tegangan kapasitor dan keluaran multivibrator. Geser β dan bandingkan periodenya. ¦ Capacitor voltage and output of the multivibrator. Move β and compare the period.
# Pewaktu 555 ¦ The 555 timer
. Dua pembanding di $\frac13$ dan $\frac23V_{CC}$, satu flip-flop, satu transistor pembuang. Kapasitor naik lewat $R_1+R_2$ dan turun lewat $R_2$: ¦ Two comparators at $\frac13$ and $\frac23V_{CC}$, a flip-flop, and a discharge transistor. The capacitor rises through $R_1+R_2$ and falls through $R_2$:
= T=\ln2\,(R_1+2R_2)C,\qquad\text{duty}=\frac{R_1+R_2}{R_1+2R_2}
{= $R_1=1$ kΩ, $R_2=10$ kΩ, $C=100$ nF. ¦ $R_1=1$ kΩ, $R_2=10$ kΩ, $C=100$ nF.
. $T=0.693\cdot21\ \text k\cdot100\ \text n=1.456$ ms: 687 Hz, duty 52%. Ambangnya sebanding $V_{CC}$, dan laju pengisiannya juga, jadi catunya hilang dari rumus. ¦ $T=0.693\cdot21\ \text k\cdot100\ \text n=1.456$ ms: 687 Hz, 52% duty. The thresholds are proportional to $V_{CC}$, and so is the charging rate, so the supply drops out.
}
# Tantangan ¦ Challenges
{ Osilator geser fase: tiga tahap RC lolos tinggi yang sama lalu penguat membalik. Buktikan $\omega_0=\frac1{\sqrt6RC}$ dan penguatannya harus 29. ¦ A phase-shift oscillator: three equal RC high-pass stages and an inverting amplifier. Prove $\omega_0=\frac1{\sqrt6RC}$ and that the gain must be 29.
. Dengan $y=\frac1{sRC}$ tangga itu memberi $\frac{v_i}{v_o}=1+6y+5y^2+y^3$ (kerjakan dari ujung: arus dan tegangan tiap simpul). ¦ With $y=\frac1{sRC}$ the ladder gives $\frac{v_i}{v_o}=1+6y+5y^2+y^3$ (work back from the end: current and voltage at each node).
. $y=-ja$ dengan $a=\frac1{\omega RC}$: bagian imajiner $-6a+a^3=0$, jadi $a^2=6$. Bagian real: $1-5\cdot6=-29$. Jadi $\frac{v_o}{v_i}=-\frac1{29}$. $\blacksquare$ ¦ $y=-ja$ with $a=\frac1{\omega RC}$: the imaginary part $-6a+a^3=0$, so $a^2=6$. The real part: $1-5\cdot6=-29$. So $\frac{v_o}{v_i}=-\frac1{29}$. $\blacksquare$
}
{ Kapasitor pada multivibrator diganti sumber arus tetap yang dibalik oleh keluarannya. Bentuk gelombangnya apa, dan apa periodenya untuk ambang $\pm V_1$? ¦ The multivibrator's RC is replaced by a constant current source reversed by the output. What waveform results, and what is its period for thresholds $\pm V_1$?
. Segitiga dengan kemiringan $\frac IC$: $T=\frac{4CV_1}{I}$. Frekuensinya **linear** terhadap $I$, jadi ini osilator terkendali tegangan. ¦ A triangle with slope $\frac IC$: $T=\frac{4CV_1}{I}$. Its frequency is **linear** in $I$, so this is a voltage-controlled oscillator.
}
{ Kristal kuarsa punya $Q\approx10^5$, osilator RC punya $Q$ efektif sekitar $\frac13$. Kalau penguatnya menambah fase 1°, berapa frekuensi masing-masing bergeser? ¦ A quartz crystal has $Q\approx10^5$, an RC oscillator an effective $Q$ of about $\frac13$. If the amplifier adds 1° of phase, how much does each shift in frequency?
. Di dekat resonansi $\phi\approx-2Q\frac{\Delta f}f$. $1°=0.01745$ rad, jadi $\frac{\Delta f}f=\frac{0.01745}{2Q}$: kristal 0.087 ppm, jembatan Wien ($Q=\frac13$) 2.6%. ¦ Near resonance $\phi\approx-2Q\frac{\Delta f}f$. $1°=0.01745$ rad, so $\frac{\Delta f}f=\frac{0.01745}{2Q}$: the crystal 0.087 ppm, the Wien bridge ($Q=\frac13$) 2.6%.
. Itu alasan jam memakai kristal. Kalau elemennya sendiri nonlinear, osilasinya jadi cerita lain: lihat [soal IPhO 2016](#/circuits/exam/ol-neuristor). ¦ That is why clocks use crystals. If the element itself is nonlinear, oscillation is another story: see the [IPhO 2016 problem](#/circuits/exam/ol-neuristor).
}
? Pada jembatan Wien, penguatan yang dibutuhkan ¦ A Wien bridge needs a gain of
+ 3
- 1
- 29
- $\frac13$
^ Jaringannya meneruskan sepertiga. ¦ The network passes a third.
? Penguatannya 2.9. Yang terjadi ¦ The gain is 2.9. What happens
+ Osilasi mati ¦ The oscillation dies out
- Osilasi tumbuh ¦ The oscillation grows
- Frekuensinya jadi dua kali ¦ The frequency doubles
- Keluarannya persegi ¦ The output becomes square
^ $K-3<0$.
? Catu 555 naik dari 5 ke 10 V. Frekuensinya ¦ A 555's supply goes from 5 to 10 V. Its frequency
+ Hampir tetap ¦ Hardly changes
- Dua kali ¦ Doubles
- Separuh ¦ Halves
- Jadi nol ¦ Becomes zero
^ Ambang dan laju pengisian naik bersama. ¦ Thresholds and charging rate rise together.
? Multivibrator dengan $\beta=0.5$. Periodenya? ¦ A multivibrator with $\beta=0.5$. Its period?
+ $2.2RC$
- $RC$
- $0.69RC$
- $6.28RC$
^ $2\ln3$.
? Fungsi lampu pijar di osilator Wien ¦ What a light bulb does in a Wien oscillator
+ Menstabilkan amplitudo ¦ Stabilises the amplitude
- Memilih frekuensi ¦ Selects the frequency
- Menunjukkan osilatornya hidup ¦ Shows the oscillator is on
- Menurunkan derau op-amp ¦ Lowers op-amp noise
^ Hambatannya naik saat makin panas, jadi penguatannya turun. ¦ Its resistance rises as it warms, so the gain falls.
? Dari mana osilator mulai, kalau masukannya nol? ¦ How does an oscillator start with zero input?
+ Dari derau dan kejutan saat dinyalakan ¦ From noise and the switch-on transient
- Dari tegangan catu yang bergetar ¦ From a vibrating supply
- Harus disentuh dulu ¦ It must be touched first
- Dari kapasitor bypass ¦ From the bypass capacitor
^ Setelah itu tumbuh eksponensial. ¦ It then grows exponentially.
`),
lesson('an-regulator', 'an-sistem', 'Regulator dan penguat daya ¦ Regulators and power', 'Acuan yang nggak bergantung suhu, loop yang harus stabil, dan ke mana panasnya pergi. ¦ A reference that ignores temperature, a loop that must be stable, and where the heat goes.', String.raw`
. Regulator linear adalah penguat umpan balik yang masukannya tegangan acuan. Tiga pertanyaan menentukan apakah ia bagus: seberapa tetap acuannya, seberapa stabil loopnya, dan apakah ia bisa membuang panasnya. ¦ A linear regulator is a feedback amplifier whose input is a reference voltage. Three questions decide whether it is any good: how steady its reference is, how stable its loop, and whether it can shed its heat.
@ skema/anRegulator Regulator linear: acuan, penguat galat, transistor seri, dan pembagi umpan balik. ¦ A linear regulator: reference, error amplifier, pass transistor and feedback divider.
= V_o=V_{ref}\left(1+\frac{R_1}{R_2}\right),\qquad R_{out}=\frac{r_o}{1+A\beta}
# Acuan celah pita ¦ The bandgap reference
{! Jumlah $V_{BE}+K\Delta V_{BE}$, dengan $\Delta V_{BE}=V_t\ln n$ dari dua transistor dengan rapat arus berbanding $n$, nggak bergantung pada suhu di orde pertama kalau $K\ln n\cdot\frac{k}{q}=2$ mV/K. Nilainya mendekati celah pita silikon, 1.2 V. ¦ The sum $V_{BE}+K\Delta V_{BE}$, with $\Delta V_{BE}=V_t\ln n$ from two transistors whose current densities differ by $n$, does not depend on temperature to first order if $K\ln n\cdot\frac{k}{q}=2$ mV/K. Its value comes out near the bandgap of silicon, 1.2 V.
. **Asumsi:** $V_{BE}$ turun lurus 2 mV/K, dan kedua transistor sama panas. ¦ **Assumption:** $V_{BE}$ falls linearly at 2 mV/K, and the transistors are equally warm.
. $\frac d{dT}K\frac{kT}q\ln n=K\frac kq\ln n$, tetap dan positif. Samakan dengan 2 mV/K. ¦ $\frac d{dT}K\frac{kT}q\ln n=K\frac kq\ln n$, constant and positive. Set it to 2 mV/K.
. $V_{BE}$ yang diperpanjang lurus ke $T=0$ memotong di $V_{G0}\approx1.2$ V, dan suku kedua nol di sana. Jumlah yang datar punya nilai yang sama di semua suhu, jadi nilainya $V_{G0}$. $\blacksquare$ ¦ $V_{BE}$ extended in a straight line to $T=0$ hits $V_{G0}\approx1.2$ V, where the second term is zero. A flat sum has the same value at every temperature, so its value is $V_{G0}$. $\blacksquare$
. **Batas berlakunya:** $V_{BE}$ sedikit melengkung. Sisa variasinya beberapa milivolt antara −40 dan 125 °C. ¦ **Where it stops:** $V_{BE}$ curves slightly. A few millivolts of variation remain between −40 and 125 °C.
}
{= $n=8$, $V_{BE}=0.65$ V di 300 K. Berapa $K$, dan berapa acuannya? ¦ $n=8$, $V_{BE}=0.65$ V at 300 K. What is $K$, and what is the reference?
. $\Delta V_{BE}=25.85\ln8=53.8$ mV, dengan kemiringan 0.179 mV/K. $K=\frac2{0.179}=11.2$. ¦ $\Delta V_{BE}=25.85\ln8=53.8$ mV, with a slope of 0.179 mV/K. $K=\frac2{0.179}=11.2$.
. $0.65+11.2\cdot0.0538=1.25$ V. ¦ $0.65+11.2\cdot0.0538=1.25$ V.
}
# Loop yang harus stabil ¦ A loop that must be stable
. Beban regulator membawa kapasitor besar. Kapasitor itu menambah pole di $\frac1{2\pi R_{L}C}$, penguat galatnya punya pole sendiri. Dua pole di dalam satu loop dengan penguatan tinggi hampir pasti berdering. ¦ A regulator's load brings a large capacitor. It adds a pole at $\frac1{2\pi R_{L}C}$, and the error amplifier has a pole of its own. Two poles in one high-gain loop will almost certainly ring.
. ESR kapasitor memberi nol di $\frac1{2\pi R_{ESR}C}$ yang mengembalikan fase. Karena itu lembar data regulator lama mensyaratkan ESR **minimal**. Kapasitor keramik yang "lebih baik" bisa membuatnya berosilasi. Dasarnya ada di [umpan balik dan kestabilan](#/circuits/lessons/umpan-balik). ¦ The capacitor's ESR gives a zero at $\frac1{2\pi R_{ESR}C}$ that restores phase. That is why data sheets of older regulators demand a **minimum** ESR. A "better" ceramic capacitor can make them oscillate. The background is in [feedback and stability](#/circuits/lessons/umpan-balik).
# Panas ¦ Heat
. Panas mengalir seperti arus: daya $P$ lewat hambatan panas $\theta$ (K/W) memberi beda suhu $P\theta$. ¦ Heat flows like current: a power $P$ through a thermal resistance $\theta$ (K/W) gives a temperature difference $P\theta$.
= T_j=T_a+P(\theta_{jc}+\theta_{cs}+\theta_{sa})
{! Kalau daya naik terhadap suhu, titik kerja termal stabil hanya kalau $\theta\frac{dP}{dT}<1$. ¦ If power rises with temperature, a thermal operating point is stable only if $\theta\frac{dP}{dT}<1$.
. **Asumsi:** satu kapasitas panas $C_\theta$, dan $P$ fungsi mulus dari $T$. ¦ **Assumption:** a single heat capacity $C_\theta$, and $P$ a smooth function of $T$.
. $C_\theta\frac{dT}{dt}=P(T)-\frac{T-T_a}\theta$. Simpangan kecil $\delta$ dari titik setimbang memenuhi $C_\theta\dot\delta=\left(P'-\frac1\theta\right)\delta$, dan mengecil hanya kalau kurungnya negatif. $\blacksquare$ ¦ $C_\theta\frac{dT}{dt}=P(T)-\frac{T-T_a}\theta$. A small deviation $\delta$ from equilibrium obeys $C_\theta\dot\delta=\left(P'-\frac1\theta\right)\delta$, and shrinks only if the bracket is negative. $\blacksquare$
. **Batas berlakunya:** bagian dalam chip bisa lebih panas dari rata-ratanya. BJT daya bisa membentuk titik panas walaupun rumus ini bilang aman. ¦ **Where it stops:** parts of a chip can be hotter than its average. A power BJT can form a hot spot even when this formula calls it safe.
}
& an-panas Panas yang dihasilkan (melengkung) dan yang dibuang (lurus). Geser hambatan panasnya: kedua titik potong bertemu lalu hilang. ¦ Heat produced (curved) and removed (straight). Move the thermal resistance: the two crossings meet and vanish.
{= Regulator 12 V ke 5 V, 1 A, $\theta_{jc}+\theta_{cs}=4$ K/W, udara 50 °C, sambungan maksimal 125 °C. Pendingin berapa? ¦ A regulator from 12 V to 5 V at 1 A, $\theta_{jc}+\theta_{cs}=4$ K/W, 50 °C air, junction at most 125 °C. Which heat sink?
. $P=7$ W, jadi totalnya $\frac{75}7=10.7$ K/W dan pendinginnya paling banyak 6.7 K/W. Efisiensinya $\frac5{12}=42\%$, apa pun rangkaiannya. ¦ $P=7$ W, so the total is $\frac{75}7=10.7$ K/W and the heat sink at most 6.7 K/W. Its efficiency is $\frac5{12}=42\%$, whatever the circuit.
}
# Tantangan ¦ Challenges
{ Tunjukkan efisiensi regulator linear nggak pernah melebihi $\frac{V_o}{V_i}$. Lalu tunjukkan konverter buck ideal melewati batas itu, dan berapa duty cycle-nya. ¦ Show that a linear regulator's efficiency never exceeds $\frac{V_o}{V_i}$. Then show that an ideal buck converter beats that limit, and find its duty cycle.
. Transistornya seri: arus masuk $\ge$ arus keluar, jadi $\eta\le\frac{V_oI}{V_iI}$. $\blacksquare$ ¦ The transistor is in series: input current $\ge$ output current, so $\eta\le\frac{V_oI}{V_iI}$. $\blacksquare$
. Buck: di keadaan tunak rata-rata tegangan induktor nol: $(V_i-V_o)DT=V_o(1-D)T$, jadi $V_o=DV_i$. Nggak ada komponen yang menahan tegangan dan arus bersamaan, jadi idealnya 100%, dengan arus masuk rata-rata $DI$. ¦ Buck: in steady state the inductor's average voltage is zero: $(V_i-V_o)DT=V_o(1-D)T$, so $V_o=DV_i$. No component holds voltage and current at once, so ideally 100%, with an average input current of $DI$.
}
{ Resistor MOSFET $R_{on}=R_0(1+\alpha\Delta T)$, $\alpha=0.7\%$/K dialiri arus tetap 20 A, $R_0=10$ mΩ, $\theta=20$ K/W ke udara. Berapa suhunya naik, dan pada arus berapa ia lepas kendali? ¦ A MOSFET with $R_{on}=R_0(1+\alpha\Delta T)$, $\alpha=0.7\%$/K carries a constant 20 A, $R_0=10$ mΩ, $\theta=20$ K/W to air. How much does it warm, and at which current does it run away?
. $\Delta T=\theta I^2R_0(1+\alpha\Delta T)$, jadi $\Delta T=\frac{80}{1-0.007\cdot80}=182$ K. Terlalu panas, padahal hitungan tanpa $\alpha$ memberi 80 K. ¦ $\Delta T=\theta I^2R_0(1+\alpha\Delta T)$, so $\Delta T=\frac{80}{1-0.007\cdot80}=182$ K. Too hot, although the estimate without $\alpha$ gave 80 K.
. Lepas kendali saat $\alpha\theta I^2R_0=1$: $I=26.7$ A. ¦ Runaway when $\alpha\theta I^2R_0=1$: $I=26.7$ A.
}
{ Beban regulator melompat 1 A. Loopnya butuh 5 µs untuk bereaksi. Berapa kapasitor dan ESR supaya keluarannya turun paling banyak 50 mV? ¦ A regulator's load jumps by 1 A. Its loop takes 5 µs to react. Which capacitor and ESR keep the dip below 50 mV?
. Selama itu kapasitor menanggung semuanya: $\Delta V=I\left(R_{ESR}+\frac tC\right)$. Bagi rata: ESR 25 mΩ dan $C=\frac{5\ \mu}{25\ \text m}=200$ µF. ¦ Meanwhile the capacitor carries everything: $\Delta V=I\left(R_{ESR}+\frac tC\right)$. Split it evenly: 25 mΩ of ESR and $C=\frac{5\ \mu}{25\ \text m}=200$ µF.
. Loop yang dua kali lebih cepat menghemat separuh kapasitornya. ¦ A loop twice as fast saves half the capacitor.
}
? Regulator linear 9 V ke 3.3 V. Efisiensi terbaiknya? ¦ A linear regulator from 9 V to 3.3 V. Its best efficiency?
+ 37%
- 63%
- 90%
- 100%
^ $\frac{3.3}9$.
? Acuan celah pita menjumlahkan ¦ A bandgap reference adds
+ Suku yang turun dan suku yang naik terhadap suhu ¦ A term that falls and a term that rises with temperature
- Dua zener ¦ Two zeners
- Dua $V_{BE}$ yang sama ¦ Two equal $V_{BE}$
- Tegangan catu dan ground ¦ The supply and ground
^ $V_{BE}$ dan $K\Delta V_{BE}$. ¦ $V_{BE}$ and $K\Delta V_{BE}$.
? 3 W lewat $\theta=20$ K/W di udara 40 °C. Suhu sambungannya? ¦ 3 W through $\theta=20$ K/W in 40 °C air. The junction temperature?
+ 100 °C
- 60 °C
- 43 °C
- 180 °C
^ $40+60$.
? Kapasitor keramik ber-ESR rendah membuat sebuah LDO lama berosilasi karena ¦ A low-ESR ceramic makes an old LDO oscillate because
+ Nol dari ESR pindah terlalu tinggi ¦ The ESR zero moves too high
- Kapasitansinya jadi nol ¦ Its capacitance becomes zero
- Arusnya jadi terlalu kecil ¦ Its current becomes too small
- Acuannya rusak ¦ The reference breaks
^ Fase yang dulu dikembalikan nol itu sekarang hilang. ¦ The phase that zero used to restore is gone.
? Buck ideal 12 V ke 3 V, beban 4 A. Arus masuk rata-ratanya? ¦ An ideal buck from 12 V to 3 V with a 4 A load. The average input current?
+ 1 A
- 4 A
- 16 A
- 3 A
^ Daya masuk sama dengan daya keluar. ¦ Power in equals power out.
? $\theta\frac{dP}{dT}=1.2$. Titik kerjanya ¦ $\theta\frac{dP}{dT}=1.2$. The operating point is
+ Lepas kendali ¦ Running away
- Stabil ¦ Stable
- Berosilasi ¦ Oscillating
- Nggak bergantung suhu ¦ Independent of temperature
^ Panas yang dibuat naik lebih cepat dari yang dibuang. ¦ Heat is made faster than it is removed.
`),
lesson('an-papan', 'an-sistem', 'Tata letak, ground, dan sensor ¦ Layout, ground and sensors', 'Sinyal milivolt di papan yang ribut: kopling, ground bersama, dan penguat instrumentasi. ¦ Millivolt signals on a noisy board: coupling, shared grounds and the instrumentation amplifier.', String.raw`
. Skema yang benar bisa gagal sebagai papan. Setiap dua jalur adalah kapasitor, setiap loop adalah lilitan trafo, dan "ground" adalah sepotong tembaga dengan hambatan. ¦ A correct schematic can fail as a board. Any two traces are a capacitor, any loop is a transformer winding, and "ground" is a piece of copper with resistance.
# Dua jenis kopling ¦ Two kinds of coupling
{! Untuk jalur korban berhambatan $R$ dan $\omega RC_m\ll1$, kopling kapasitif memberi $v=RC_m\frac{dV}{dt}$. Kopling induktif memberi $v=M\frac{dI}{dt}$ yang nggak bergantung pada $R$. ¦ For a victim of resistance $R$ with $\omega RC_m\ll1$, capacitive coupling gives $v=RC_m\frac{dV}{dt}$. Inductive coupling gives $v=M\frac{dI}{dt}$, independent of $R$.
. **Asumsi:** kopling lemah, jadi korban nggak memengaruhi sumbernya, dan jalurnya pendek dibanding panjang gelombang. ¦ **Assumption:** weak coupling, so the victim does not affect the source, and traces short against the wavelength.
. Kapasitif: arus $C_m\frac{d(V-v)}{dt}\approx C_m\frac{dV}{dt}$ mengalir ke $R$ ke ground. Induktif: hukum Faraday di loop korban, tegangan **seri** sebesar $M\frac{dI}{dt}$. $\blacksquare$ ¦ Capacitive: a current $C_m\frac{d(V-v)}{dt}\approx C_m\frac{dV}{dt}$ flows through $R$ to ground. Inductive: Faraday's law in the victim loop, a **series** voltage $M\frac{dI}{dt}$. $\blacksquare$
. Itu sekaligus cara membedakannya: kecilkan hambatan korban. Kalau gangguannya hilang, koplingnya kapasitif. ¦ That is also how to tell them apart: lower the victim's resistance. If the interference disappears, the coupling was capacitive.
. **Batas berlakunya:** kalau $\omega RC_m$ mendekati 1, gangguannya jadi pembagi kapasitif, nggak lagi sebanding $R$. ¦ **Where it stops:** as $\omega RC_m$ nears 1 the interference becomes a capacitive divider, no longer proportional to $R$.
}
| | Kapasitif ¦ Capacitive | Induktif ¦ Inductive |
| Sumbernya ¦ Source | tegangan yang cepat ¦ fast voltage | arus yang cepat ¦ fast current |
| Obatnya ¦ Cure | jarak, pelindung yang di-ground, R kecil ¦ distance, a grounded shield, small R | loop kecil, kabel dipilin ¦ small loops, twisted wires |
{= Jalur clock 1 V/ns berjarak 1 pF dari jalur 50 Ω, dan arus 20 mA/ns punya $M=5$ nH ke loop korban. Mana yang lebih buruk? ¦ A clock at 1 V/ns couples through 1 pF to a 50 Ω trace, and a current of 20 mA/ns has $M=5$ nH to the victim loop. Which is worse?
. Kapasitif: $50\cdot10^{-12}\cdot10^9=50$ mV. Induktif: $5\cdot10^{-9}\cdot2\cdot10^7=100$ mV. Di rangkaian berhambatan rendah induktif yang menang. Di masukan 1 MΩ yang kapasitif jauh lebih parah. ¦ Capacitive: $50\cdot10^{-12}\cdot10^9=50$ mV. Inductive: $5\cdot10^{-9}\cdot2\cdot10^7=100$ mV. In low-resistance circuits the inductive one wins. At a 1 MΩ input the capacitive one is far worse.
}
# Ground bersama ¦ Shared ground
. Jalur ground 10 nH yang dilewati 50 mA dalam 2 ns naik 0.25 V. Jalur 20 mΩ yang dilewati arus motor 2 A naik 40 mV. Kalau sensor memakai jalur yang sama, tegangan itu masuk ke pengukuran. ¦ A 10 nH ground trace carrying 50 mA in 2 ns rises by 0.25 V. A 20 mΩ trace carrying 2 A of motor current rises by 40 mV. If a sensor shares that trace, the voltage enters the measurement.
. Arus balik mencari jalan berimpedansi terkecil: di DC yang hambatannya kecil, di atas sekitar 100 kHz yang loop-nya kecil, tepat di bawah jalur sinyalnya. Karena itu bidang ground jangan dibelah di bawah jalur cepat. ¦ Return current takes the path of least impedance: least resistance at DC, the smallest loop above about 100 kHz, right under its signal trace. So never cut a ground plane under a fast trace.
# Penguat instrumentasi ¦ The instrumentation amplifier
@ skema/anInstrumen Penguat instrumentasi tiga op-amp. Satu resistor $R_G$ mengatur penguatannya. ¦ The three op-amp instrumentation amplifier. One resistor $R_G$ sets the gain.
{! Tahap pertama punya penguatan beda $1+\frac{2R}{R_G}$ dan penguatan bersama tepat 1, berapa pun toleransi resistornya. Penguat beda dengan penguatan $K$ dari resistor bertoleransi $\delta$ punya CMRR paling buruk $\approx\frac{1+K}{4\delta}$. ¦ The first stage has a differential gain $1+\frac{2R}{R_G}$ and a common-mode gain of exactly 1, whatever the resistor tolerances. A difference amplifier of gain $K$ from resistors of tolerance $\delta$ has a worst-case CMRR of $\approx\frac{1+K}{4\delta}$.
. **Asumsi:** op-amp ideal, $\delta\ll1$. ¦ **Assumption:** ideal op-amps, $\delta\ll1$.
. Tahap pertama: di kedua ujung $R_G$ ada $v_1$ dan $v_2$, jadi arus $\frac{v_1-v_2}{R_G}$ lewat ketiga resistor, dan selisih keluarannya $(v_1-v_2)\frac{R_G+2R}{R_G}$. Kalau $v_1=v_2$ arusnya nol dan keluarannya $v_1$: penguatan 1, tanpa resistor. ¦ First stage: $v_1$ and $v_2$ appear at the ends of $R_G$, so a current $\frac{v_1-v_2}{R_G}$ flows through all three resistors, and the outputs differ by $(v_1-v_2)\frac{R_G+2R}{R_G}$. If $v_1=v_2$ the current is zero and the outputs are $v_1$: gain 1, with no resistor involved.
. Penguat beda: $A_c=\frac{R_4}{R_3+R_4}\left(1+\frac{R_2}{R_1}\right)-\frac{R_2}{R_1}$. Dengan keempatnya meleset ke arah terburuk, $A_c\approx\frac{4\delta K}{1+K}$. Bagi $K$ dengan itu. $\blacksquare$ ¦ Difference amplifier: $A_c=\frac{R_4}{R_3+R_4}\left(1+\frac{R_2}{R_1}\right)-\frac{R_2}{R_1}$. With all four off in the worst direction, $A_c\approx\frac{4\delta K}{1+K}$. Divide $K$ by that. $\blacksquare$
. Jadi seluruh penguatan tahap pertama menambah CMRR gratis. ¦ So all the gain of the first stage adds to the CMRR for free.
. **Batas berlakunya:** hambatan sumber yang nggak sama mengubah tegangan bersama jadi tegangan beda **sebelum** penguatnya. Nggak ada penguat yang bisa memperbaikinya. ¦ **Where it stops:** unequal source resistances turn common-mode into differential voltage **before** the amplifier. No amplifier can repair that.
}
{= $R=25$ kΩ, $R_G=500$ Ω, lalu penguat beda $K=1$ dari resistor 0.1%. Berapa penguatan dan CMRR-nya? ¦ $R=25$ kΩ, $R_G=500$ Ω, then a difference amplifier with $K=1$ from 0.1% resistors. What are its gain and CMRR?
. Penguatan 101. CMRR tahap kedua $\frac2{0.004}=500$ (54 dB), dikali 101: 50 500 atau 94 dB. ¦ Gain 101. The second stage has a CMRR of $\frac2{0.004}=500$ (54 dB), times 101: 50 500 or 94 dB.
}
# Jembatan sensor ¦ Sensor bridges
. Regangan 1000 µε mengubah strain gauge 350 Ω sebesar 0.2%. Jembatan Wheatstone mengurangkan yang 99.8% sisanya. Dengan catu $V$ dan perubahan relatif $x$: ¦ A strain of 1000 µε changes a 350 Ω strain gauge by 0.2%. The Wheatstone bridge subtracts the other 99.8%. With supply $V$ and relative change $x$:
= v=V\frac{x}{4+2x}\ \text{(satu aktif / one active)},\qquad v=Vx\ \text{(empat aktif / four active)}
. Satu gauge aktif di 5 V: 2.498 mV, sedikit nonlinear. Empat aktif: 10 mV, tepat linear, dan pemuaian karena suhu saling hapus. ¦ One active gauge at 5 V: 2.498 mV, slightly nonlinear. Four active: 10 mV, exactly linear, and thermal expansion cancels.
& an-jembatan Keluaran jembatan dengan satu dan empat sensor aktif, sampai perubahan yang besar. Geser tegangan catunya. ¦ Bridge output with one and with four active sensors, up to large changes. Move the supply voltage.
# Tantangan ¦ Challenges
{ Elektrode EKG punya hambatan 10 kΩ dan 15 kΩ, badan membawa 1 V tegangan jala-jala 50 Hz bersama. Masukan penguat punya 20 pF ke ground. Berapa gangguan yang muncul sebagai sinyal beda? ¦ ECG electrodes have resistances of 10 kΩ and 15 kΩ, and the body carries 1 V of common 50 Hz mains. Each amplifier input has 20 pF to ground. How much shows up as a differential signal?
. Impedansi 20 pF di 50 Hz: 159 MΩ. Selisih pembaginya $\frac{5\ \text k}{159\ \text M}=31$ µV. Sinyal EKG 1 mV, jadi 3%, sebelum penguat ikut campur. ¦ The impedance of 20 pF at 50 Hz: 159 MΩ. The dividers differ by $\frac{5\ \text k}{159\ \text M}=31$ µV. An ECG is 1 mV, so 3%, before the amplifier has any say.
. Dengan kabel berpelindung 200 pF jadi 0.3 mV. Karena itu pelindungnya **digerakkan** dengan tegangan bersama, supaya kapasitansinya nggak dialiri arus. ¦ With a shielded cable of 200 pF it becomes 0.3 mV. That is why the shield is **driven** at the common-mode voltage, so no current flows in its capacitance.
}
{ Buktikan jembatan dengan satu sensor paling peka saat keempat lengannya sama, untuk tegangan catu tetap. ¦ Prove that a bridge with one sensor is most sensitive when its four arms are equal, for a fixed supply voltage.
. Hanya satu cabang yang memuat sensornya: $v=V\frac{R}{R+R_1}$, jadi $R\frac{dv}{dR}=V\frac{RR_1}{(R+R_1)^2}=V\,k(1-k)$ dengan $k=\frac R{R+R_1}$. Terbesar di $k=\frac12$, yaitu $\frac V4$. $\blacksquare$ ¦ Only one branch holds the sensor: $v=V\frac{R}{R+R_1}$, so $R\frac{dv}{dR}=V\frac{RR_1}{(R+R_1)^2}=V\,k(1-k)$ with $k=\frac R{R+R_1}$. It is largest at $k=\frac12$, giving $\frac V4$. $\blacksquare$
. Cabang lainnya hanya memberi tegangan pembanding. Ia dibuat sama supaya jembatannya seimbang di nol. ¦ The other branch only supplies a comparison voltage. It is made equal so that the bridge balances at zero.
}
{ Kabel sensor sepanjang 1 m, jarak kedua kawatnya 1 cm, ada di medan magnet jala-jala 10 µT, 50 Hz. Berapa tegangan yang diinduksi, dan apa yang dilakukan memilin kabelnya? ¦ A sensor cable is 1 m long with its two wires 1 cm apart, in a 10 µT mains field at 50 Hz. What voltage is induced, and what does twisting the wires do?
. $\omega BA=314\cdot10^{-5}\cdot0.01=31$ µV puncak. Sebanding dengan sinyal termokopel untuk 1 K (41 µV). ¦ $\omega BA=314\cdot10^{-5}\cdot0.01=31$ µV peak. Comparable with a thermocouple signal for 1 K (41 µV).
. Tiap pilinan membalik arah luasnya, jadi fluks loop yang bersebelahan saling hapus. Yang tersisa paling banyak satu loop kecil. ¦ Each twist reverses the direction of the area, so the fluxes of neighbouring loops cancel. At most one small loop remains.
}
? Hambatan korban diturunkan sepuluh kali dan gangguannya **tetap**. Koplingnya ¦ The victim's resistance is lowered tenfold and the interference **stays**. The coupling is
+ Induktif ¦ Inductive
- Kapasitif ¦ Capacitive
- Lewat cahaya ¦ Optical
- Nggak ada ¦ Absent
^ $M\frac{dI}{dt}$ nggak mengandung $R$. ¦ $M\frac{dI}{dt}$ does not contain $R$.
? Penguatan instrumentasi dengan $R=10$ kΩ, $R_G=1$ kΩ? ¦ Instrumentation gain with $R=10$ kΩ, $R_G=1$ kΩ?
+ 21
- 11
- 20
- 10
^ $1+\frac{2R}{R_G}$.
? Penguat beda $K=1$ dengan resistor 1%. CMRR terburuknya ¦ A difference amplifier with $K=1$ from 1% resistors. The worst CMRR
+ 34 dB
- 100 dB
- 80 dB
- 0 dB
^ $\frac{2}{0.04}=50$.
? Arus balik frekuensi tinggi di bidang ground mengalir ¦ High-frequency return current in a ground plane flows
+ Tepat di bawah jalur sinyal ¦ Right under the signal trace
- Lewat garis lurus terpendek ¦ Along the shortest straight line
- Merata di seluruh papan ¦ Evenly over the board
- Lewat tepi papan ¦ Along the edge of the board
^ Loop terkecil berarti induktansi terkecil. ¦ The smallest loop means the least inductance.
? Jembatan dengan empat gauge aktif dibanding satu ¦ A bridge with four active gauges against one
+ Empat kali lebih peka dan linear ¦ Four times as sensitive, and linear
- Dua kali lebih peka ¦ Twice as sensitive
- Sama peka ¦ Equally sensitive
- Seperempatnya ¦ A quarter as sensitive
^ $Vx$ melawan $\frac{Vx}4$. ¦ $Vx$ against $\frac{Vx}4$.
? Memilin sepasang kabel terutama mengurangi ¦ Twisting a pair of wires mainly reduces
+ Kopling magnetik ¦ Magnetic coupling
- Hambatan kabel ¦ Wire resistance
- Derau termal ¦ Thermal noise
- Tegangan offset ¦ Offset voltage
^ Luas loop yang bersebelahan saling hapus. ¦ The areas of neighbouring loops cancel.
`),
];
