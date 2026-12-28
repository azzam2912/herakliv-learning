// Electromagnetics, part 2: waves in lossy matter, reflection, transmission lines, resonators, waveguides, cavities. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const GUIDED = [
lesson('eg-rugi', 'eg-gelombang', 'Media rugi-rugi dan plasma ¦ Lossy media and plasma', 'Bab ini menjelaskan apa yang terjadi dengan gelombang di bahan yang menghantar listrik, dari logam dan air laut sampai lapisan plasma di atas atmosfer. ¦ This chapter explains what happens to waves in materials that conduct electricity, from metals and seawater to the plasma layer above the atmosphere.', String.raw`
. Ponsel di dalam kotak logam tidak menerima sinyal, dan radio tidak terdengar di dalam laut. Sebaliknya, siaran radio AM di malam hari bisa sampai ke negara lain karena memantul di lapisan atas atmosfer. Ketiganya mengikuti dari satu hal: di bahan itu ada muatan yang bisa bergerak dan menanggapi gelombang. ¦ A phone inside a metal box receives no signal, and radio cannot be heard under the sea. On the other hand, AM broadcasts at night can reach other countries because they bounce off a high layer of the atmosphere. All three follow from one fact: these materials contain charges that can move and respond to the wave.
# Permitivitas kompleks ¦ Complex permittivity
. Di bahan dengan konduktivitas $\sigma$ medan menggerakkan muatan dan menimbulkan arus $\sigma\vec E$. Dalam bentuk [fasor](#/physics/lessons/eg-maxwell) hukum Ampère-Maxwell menjadi $\nabla\times\vec H = \sigma\vec E + j\omega\varepsilon\vec E$. Kedua suku di kanan bisa digabung menjadi satu. ¦ In a material of conductivity $\sigma$ the field moves charges and produces a current $\sigma\vec E$. In [phasor](#/physics/lessons/eg-maxwell) form the Ampère–Maxwell law becomes $\nabla\times\vec H = \sigma\vec E + j\omega\varepsilon\vec E$. The two terms on the right can be combined into one.
: Permitivitas kompleks $\varepsilon_c$ ¦ Complex permittivity $\varepsilon_c$ :: $\varepsilon_c = \varepsilon - j\frac\sigma\omega$, sehingga $\nabla\times\vec H = j\omega\varepsilon_c\vec E$. Bagian imajinernya menyatakan energi yang berubah menjadi panas. ¦ $\varepsilon_c = \varepsilon - j\frac\sigma\omega$, so that $\nabla\times\vec H = j\omega\varepsilon_c\vec E$. Its imaginary part expresses the energy that turns into heat.
. Persamaannya kini sebentuk dengan yang di bahan tanpa rugi. Semua hasil dari [bab gelombang bidang](#/physics/lessons/eg-bidang) tetap berlaku, asalkan $\varepsilon$ diganti dengan $\varepsilon_c$. Bilangan gelombangnya menjadi kompleks: ¦ The equation now has the same form as in a lossless material. All results of the [chapter on plane waves](#/physics/lessons/eg-bidang) remain valid, provided $\varepsilon$ is replaced by $\varepsilon_c$. The wave number becomes complex:
= jk = \alpha + j\beta = j\omega\sqrt{\mu\varepsilon_c}
: Tetapan redaman $\alpha$ dan tetapan fase $\beta$ ¦ Attenuation constant $\alpha$ and phase constant $\beta$ :: gelombang sepanjang $z$ berubah sebagai $e^{-\alpha z}e^{-j\beta z}$. $\alpha$ menentukan seberapa cepat amplitudonya mengecil, dan $\beta=\frac{2\pi}\lambda$ seberapa cepat fasenya berputar. ¦ a wave along $z$ varies as $e^{-\alpha z}e^{-j\beta z}$. $\alpha$ sets how fast its amplitude shrinks, and $\beta=\frac{2\pi}\lambda$ how fast its phase turns.
. Amplitudo sering dinyatakan dalam neper (Np) atau desibel (dB). Redaman sebesar 1 Np berarti mengecil $e$ kali, dan 1 Np = 8.686 dB. ¦ Amplitudes are often given in nepers (Np) or decibels (dB). An attenuation of 1 Np means shrinking by a factor $e$, and 1 Np = 8.686 dB.
# Konduktor yang baik ¦ Good conductors
: Konduktor yang baik ¦ Good conductor :: bahan dengan $\sigma\gg\omega\varepsilon$, sehingga arus biasa jauh lebih besar dari arus perpindahan. Syarat ini bergantung pada frekuensi. ¦ a material with $\sigma\gg\omega\varepsilon$, so that the ordinary current is much larger than the displacement current. The condition depends on frequency.
{! Kalau $\sigma \gg \omega\varepsilon$, maka $\alpha = \beta = \frac1\delta$ dengan **kedalaman kulit** $\delta = \sqrt{\frac{2}{\omega\mu\sigma}}$, dan impedansinya $\eta = (1+j)R_s$ dengan **resistansi permukaan** $R_s = \frac{1}{\sigma\delta}$. ¦ If $\sigma \gg \omega\varepsilon$, then $\alpha = \beta = \frac1\delta$ with the **skin depth** $\delta = \sqrt{\frac{2}{\omega\mu\sigma}}$, and the impedance is $\eta = (1+j)R_s$ with the **surface resistance** $R_s = \frac{1}{\sigma\delta}$.
. **Asumsi:** hukum Ohm berlaku pada frekuensi itu, dan bahannya jauh lebih tebal dari $\delta$. ¦ **Assumption:** Ohm's law holds at that frequency, and the material is much thicker than $\delta$.
. **Langkah 1: bilangan gelombangnya.** $\varepsilon_c\approx-j\frac\sigma\omega$, jadi $jk = \sqrt{j\omega\mu\cdot j\omega\varepsilon_c} \approx \sqrt{j\omega\mu\sigma}$. Karena $\sqrt j = \frac{1+j}{\sqrt2}$, hasilnya $jk = (1+j)\sqrt{\frac{\omega\mu\sigma}{2}}=\frac{1+j}\delta$. ¦ **Step 1: the wave number.** $\varepsilon_c\approx-j\frac\sigma\omega$, so $jk = \sqrt{j\omega\mu\cdot j\omega\varepsilon_c} \approx \sqrt{j\omega\mu\sigma}$. Since $\sqrt j = \frac{1+j}{\sqrt2}$, this gives $jk = (1+j)\sqrt{\frac{\omega\mu\sigma}{2}}=\frac{1+j}\delta$.
. **Langkah 2: impedansinya.** $\eta =\sqrt{\frac\mu{\varepsilon_c}}= \sqrt{\frac{j\omega\mu}{\sigma}} = (1+j)\sqrt{\frac{\omega\mu}{2\sigma}} = \frac{1+j}{\sigma\delta}$. $\blacksquare$ ¦ **Step 2: the impedance.** $\eta =\sqrt{\frac\mu{\varepsilon_c}}= \sqrt{\frac{j\omega\mu}{\sigma}} = (1+j)\sqrt{\frac{\omega\mu}{2\sigma}} = \frac{1+j}{\sigma\delta}$. $\blacksquare$
. **Artinya.** Setiap jarak $\delta$ medannya mengecil $e$ kali, dan arusnya hanya mengalir di lapisan setebal kira-kira $\delta$ di permukaan. $R_s$ adalah hambatan lapisan setebal itu, diukur dari satu sisi sebuah persegi ke sisi di seberangnya. ¦ **What it means.** Over every distance $\delta$ the field shrinks by a factor $e$, and current flows only in a layer about $\delta$ thick at the surface. $R_s$ is the resistance of a layer that thick, measured from one side of a square to the opposite side.
. **Rugi di dinding logam.** Kalau medan magnet di permukaan logam punya amplitudo $H_t$, panas yang timbul per luas $\frac12R_s|H_t|^2$. Rumus ini akan dipakai untuk saluran, pandu gelombang dan rongga. ¦ **Loss in a metal wall.** If the magnetic field at the surface of a metal has amplitude $H_t$, the heat produced per area is $\frac12R_s|H_t|^2$. This formula will be used for lines, waveguides and cavities.
. **Batas berlakunya:** di logam yang sangat murni dan sangat dingin jarak antara dua tumbukan elektron lebih panjang dari $\delta$, sehingga hukum Ohm tidak berlaku lagi. Pada frekuensi cahaya tampak logam lebih mirip plasma, yang dibahas di bawah ini. ¦ **Where it stops:** in very pure and very cold metals the distance between two collisions of an electron is longer than $\delta$, so Ohm's law no longer holds. At the frequencies of visible light a metal is more like a plasma, which is discussed below.
}
& eg-kulit Medan yang masuk ke tembaga pada satu saat, terhadap kedalaman. Geser fasenya: gelombangnya hampir habis sebelum menempuh satu panjang gelombang. ¦ The field entering copper at one moment, against depth. Move the phase: the wave has almost died out before it completes one wavelength.
{= Sebuah pelindung aluminium setebal 0.5 mm punya $\sigma = 3.77\cdot10^7$ S/m. Berapa dB pelindung itu meredam gelombang 1 MHz yang datang dari jauh? ¦ An aluminium shield 0.5 mm thick has $\sigma = 3.77\cdot10^7$ S/m. By how many dB does it weaken a 1 MHz wave arriving from far away?
. **Penyerapan.** $\delta = 82$ µm, jadi di dalam logam gelombangnya melemah $8.686\cdot\frac{500}{82} = 53$ dB. ¦ **Absorption.** $\delta = 82$ µm, so inside the metal the wave weakens by $8.686\cdot\frac{500}{82} = 53$ dB.
. **Pantulan.** $R_s = 0.32$ mΩ dan $|\eta| =\sqrt2R_s= 0.46$ mΩ, jauh lebih kecil dari $\eta_0$. Bagian medan yang lolos di kedua permukaan bersama-sama $\frac{4|\eta|}{\eta_0} = 4.9\cdot10^{-6}$, yaitu 106 dB. Rumus pantulannya dibuktikan di [bab berikutnya](#/physics/lessons/eg-fresnel). ¦ **Reflection.** $R_s = 0.32$ mΩ and $|\eta| =\sqrt2R_s= 0.46$ mΩ, far smaller than $\eta_0$. The fraction of the field that passes the two surfaces together is $\frac{4|\eta|}{\eta_0} = 4.9\cdot10^{-6}$, or 106 dB. The formula for the reflection is proved in the [next chapter](#/physics/lessons/eg-fresnel).
. **Artinya.** Totalnya 159 dB, jauh lebih dari cukup. Pelindung yang nyata bocor lewat celah dan sambungannya, dan hampir tidak pernah lewat logamnya. ¦ **What it means.** The total is 159 dB, far more than enough. Real shields leak through their gaps and joints, and almost never through the metal.
}
# Plasma ¦ Plasma
: Plasma sebagai bahan ¦ Plasma as a material :: gas yang sebagian atomnya kehilangan elektron, sehingga berisi elektron bebas dan ion positif. Matahari, petir, dan lapisan atas atmosfer yang disebut **ionosfer** adalah plasma. ¦ a gas in which some atoms have lost electrons, so that it contains free electrons and positive ions. The Sun, lightning, and the upper layer of the atmosphere called the **ionosphere** are plasmas.
{! Gas elektron bebas dengan $n$ elektron per m³ punya $\varepsilon = \varepsilon_0\left(1 - \frac{\omega_p^2}{\omega^2}\right)$ dengan **frekuensi plasma** $\omega_p^2 = \frac{ne^2}{m\varepsilon_0}$. Di bawah $\omega_p$ gelombang tidak bisa merambat. Di atasnya $v_pv_g = c^2$, dengan $v_p$ kecepatan fase dan $v_g$ kecepatan grup. ¦ A gas of free electrons with $n$ electrons per m³ has $\varepsilon = \varepsilon_0\left(1 - \frac{\omega_p^2}{\omega^2}\right)$ with the **plasma frequency** $\omega_p^2 = \frac{ne^2}{m\varepsilon_0}$. Below $\omega_p$ waves cannot propagate. Above it $v_pv_g = c^2$, with $v_p$ the phase velocity and $v_g$ the group velocity.
. **Asumsi:** elektron tidak bertumbukan, ionnya diam, dan tidak ada medan magnet dari luar. $m$ dan $-e$ adalah massa dan muatan elektron. ¦ **Assumption:** the electrons do not collide, the ions are at rest, and there is no external magnetic field. $m$ and $-e$ are the mass and charge of the electron.
. **Langkah 1: gerak elektron.** $m\ddot{\vec x} = -e\vec E$, dan untuk medan sinus $\ddot{\vec x}=-\omega^2\vec x$. Jadi $\vec x = \frac{e\vec E}{m\omega^2}$. ¦ **Step 1: motion of the electrons.** $m\ddot{\vec x} = -e\vec E$, and for a sinusoidal field $\ddot{\vec x}=-\omega^2\vec x$. So $\vec x = \frac{e\vec E}{m\omega^2}$.
. **Langkah 2: permitivitasnya.** Geseran itu memberi momen dipol per volume $\vec P = -ne\vec x = -\frac{ne^2}{m\omega^2}\vec E$. Masukkan ke $\vec D = \varepsilon_0\vec E + \vec P$, dan rumus $\varepsilon$ didapat. ¦ **Step 2: the permittivity.** This displacement gives a dipole moment per volume $\vec P = -ne\vec x = -\frac{ne^2}{m\omega^2}\vec E$. Put it into $\vec D = \varepsilon_0\vec E + \vec P$, and the formula for $\varepsilon$ follows.
. **Langkah 3: syarat merambat.** $k^2 = \omega^2\mu_0\varepsilon$ memberi $\omega^2 = \omega_p^2 + c^2k^2$. Untuk $\omega < \omega_p$ nilai $k$ imajiner, jadi medannya meluruh dan tidak merambat. Karena tidak ada tumbukan tidak ada energi yang hilang, sehingga seluruh dayanya dipantulkan. ¦ **Step 3: the condition to propagate.** $k^2 = \omega^2\mu_0\varepsilon$ gives $\omega^2 = \omega_p^2 + c^2k^2$. For $\omega < \omega_p$, $k$ is imaginary, so the field decays and does not propagate. Without collisions no energy is lost, so all of the power is reflected.
. **Langkah 4: kecepatannya.** Turunkan hubungan itu: $2\omega\,d\omega = 2c^2k\,dk$. Jadi $\frac\omega k\cdot\frac{d\omega}{dk} = c^2$. $\blacksquare$ ¦ **Step 4: the velocities.** Differentiate that relation: $2\omega\,d\omega = 2c^2k\,dk$. So $\frac\omega k\cdot\frac{d\omega}{dk} = c^2$. $\blacksquare$
. **Artinya.** **Kecepatan fase** $v_p=\frac\omega k$ adalah laju puncak gelombang, dan di plasma lebih besar dari $c$. **Kecepatan grup** $v_g=\frac{d\omega}{dk}$ adalah laju sebuah paket gelombang, dan selalu lebih kecil dari $c$. ¦ **What it means.** The **phase velocity** $v_p=\frac\omega k$ is the speed of the crests, and in a plasma it exceeds $c$. The **group velocity** $v_g=\frac{d\omega}{dk}$ is the speed of a wave packet, and is always below $c$.
. **Batas berlakunya:** $v_p > c$ tidak melanggar relativitas. Puncak gelombang yang terus-menerus sama tidak membawa informasi. Informasi baru berjalan paling cepat bersama awal sinyalnya, tepat dengan laju $c$. ¦ **Where it stops:** $v_p > c$ does not violate relativity. The crests of a wave that goes on unchanged carry no information. New information travels at most as fast as the very front of the signal, exactly at $c$.
}
{= Di malam hari ionosfer punya $n = 10^{12}$ elektron per m³. Mengapa radio AM (1 MHz) bisa terdengar di negara lain, sedangkan radio FM (100 MHz) tidak? ¦ At night the ionosphere has $n = 10^{12}$ electrons per m³. Why can AM radio (1 MHz) be heard in another country, while FM radio (100 MHz) cannot?
. **Frekuensi plasmanya.** $f_p = \frac{1}{2\pi}\sqrt{\frac{ne^2}{m\varepsilon_0}} = 9.0$ MHz. ¦ **The plasma frequency.** $f_p = \frac{1}{2\pi}\sqrt{\frac{ne^2}{m\varepsilon_0}} = 9.0$ MHz.
. **AM dan FM.** 1 MHz jauh di bawahnya, jadi dipantulkan kembali ke Bumi. 100 MHz jauh di atasnya, dengan indeks bias $\sqrt{1 - 0.0081} = 0.996$, sehingga lolos ke angkasa. ¦ **AM and FM.** 1 MHz is far below it, so it is reflected back to Earth. 100 MHz is far above it, with refractive index $\sqrt{1 - 0.0081} = 0.996$, so it escapes into space.
. **Kalau datang miring.** Gelombang yang datang dengan sudut $\theta$ dari vertikal dipantulkan kalau $f\cos\theta < f_p$. Karena itu radio amatir bisa menjangkau jarak jauh dengan frekuensi di atas $f_p$. ¦ **When it arrives at a slant.** A wave arriving at an angle $\theta$ from the vertical is reflected if $f\cos\theta < f_p$. That is why radio amateurs can reach far with frequencies above $f_p$.
}
# Ringkasan ¦ Summary
| Besaran atau hasil ¦ Quantity or result | Rumus ¦ Formula |
| Permitivitas kompleks ¦ Complex permittivity | $\varepsilon-j\frac\sigma\omega$ |
| Kedalaman kulit ¦ Skin depth | $\delta=\sqrt{\frac2{\omega\mu\sigma}}$ |
| Resistansi permukaan ¦ Surface resistance | $R_s=\frac1{\sigma\delta}$ |
| Rugi di dinding logam per luas ¦ Loss in a metal wall per area | $\frac12R_s\lvert H_t\rvert^2$ |
| Frekuensi plasma ¦ Plasma frequency | $\omega_p=\sqrt{\frac{ne^2}{m\varepsilon_0}}$ |
| Hubungan $\omega$ dan $k$ di plasma ¦ Relation of $\omega$ and $k$ in a plasma | $\omega^2=\omega_p^2+c^2k^2$ |
# Tantangan ¦ Challenges
{ **Radio untuk kapal selam.** Sebuah kapal selam mendengarkan siaran 10 kHz. Air laut punya $\sigma = 4$ S/m. Pada kedalaman berapa sinyalnya sudah turun 60 dB? Mengapa tidak memakai 1 MHz saja? ¦ **Radio for submarines.** A submarine listens to a transmission at 10 kHz. Seawater has $\sigma = 4$ S/m. At what depth has the signal fallen by 60 dB? Why not simply use 1 MHz?
. **Pada 10 kHz.** $\delta = \sqrt{\frac{2}{2\pi\cdot10^4\cdot4\pi\cdot10^{-7}\cdot4}} = 2.52$ m. Turun 60 dB membutuhkan $\frac{60}{8.686}\delta=6.9\delta = 17$ m. ¦ **At 10 kHz.** $\delta = \sqrt{\frac{2}{2\pi\cdot10^4\cdot4\pi\cdot10^{-7}\cdot4}} = 2.52$ m. A fall of 60 dB takes $\frac{60}{8.686}\delta=6.9\delta = 17$ m.
. **Pada 1 MHz.** $\delta$ sepuluh kali lebih kecil, jadi kedalamannya hanya 1.7 m. ¦ **At 1 MHz.** $\delta$ is ten times smaller, so the depth is only 1.7 m.
. **Yang dilakukan angkatan laut.** Mereka turun sampai 76 Hz, dengan $\delta = 29$ m. Antenanya sepanjang puluhan kilometer, dan yang terkirim hanya beberapa bit per menit. ¦ **What navies did.** They went down to 76 Hz, with $\delta = 29$ m. The antennas were tens of kilometres long, and only a few bits per minute could be sent.
}
{ **Galat GPS dari ionosfer.** Jumlah elektron sepanjang jalan sinyal adalah $N = \int n\,ds$ per m². Buktikan bahwa sinyal dengan frekuensi $f$ jauh di atas $f_p$ terlambat $\Delta t = \frac{40.3N}{cf^2}$, dalam satuan SI. Berapa meter galat jaraknya pada 1575 MHz untuk $N = 10^{17}$, dan bagaimana pengukuran di dua frekuensi menghapusnya? ¦ **GPS error from the ionosphere.** The number of electrons along the path of a signal is $N = \int n\,ds$ per m². Prove that a signal at frequency $f$ far above $f_p$ is late by $\Delta t = \frac{40.3N}{cf^2}$, in SI units. How many metres of error is this at 1575 MHz for $N = 10^{17}$, and how does measuring at two frequencies remove it?
. **Bukti.** $v_g = c\sqrt{1 - \frac{f_p^2}{f^2}}$, jadi $\frac{1}{v_g} \approx \frac1c\left(1 + \frac{f_p^2}{2f^2}\right)$. Dengan $f_p^2 = \frac{ne^2}{4\pi^2m\varepsilon_0} = 80.6n$, integral suku kedua sepanjang jalannya memberi $\frac{40.3N}{cf^2}$. $\blacksquare$ ¦ **Proof.** $v_g = c\sqrt{1 - \frac{f_p^2}{f^2}}$, so $\frac{1}{v_g} \approx \frac1c\left(1 + \frac{f_p^2}{2f^2}\right)$. With $f_p^2 = \frac{ne^2}{4\pi^2m\varepsilon_0} = 80.6n$, integrating the second term along the path gives $\frac{40.3N}{cf^2}$. $\blacksquare$
. **Hasil.** $c\Delta t=\frac{40.3\cdot10^{17}}{(1.575\cdot10^9)^2} = 1.62$ m. ¦ **Result.** $c\Delta t=\frac{40.3\cdot10^{17}}{(1.575\cdot10^9)^2} = 1.62$ m.
. **Dua frekuensi.** Waktu tibanya $t_i = t_0 + \frac{K}{f_i^2}$, dengan $K$ sama untuk keduanya. Dua pengukuran memberi dua persamaan untuk $t_0$ dan $K$, jadi waktu tanpa ionosfer bisa dihitung. ¦ **Two frequencies.** The arrival times are $t_i = t_0 + \frac{K}{f_i^2}$, with the same $K$ for both. Two measurements give two equations for $t_0$ and $K$, so the time without the ionosphere can be computed.
}
{ **Kawat Litz.** Sebuah kawat tembaga berdiameter 1 mm punya $\sigma = 5.96\cdot10^7$ S/m. Berapa hambatannya per meter untuk arus searah dan pada 10 MHz? Buktikan bahwa untuk luas tembaga yang sama $m$ kawat halus yang terpisah lebih baik daripada satu kawat tebal, dan sebutkan syaratnya. ¦ **Litz wire.** A copper wire of 1 mm diameter has $\sigma = 5.96\cdot10^7$ S/m. What is its resistance per metre for direct current and at 10 MHz? Prove that for the same copper area $m$ separate fine wires are better than one thick wire, and state the condition.
. **Arus searah.** $\frac{1}{\sigma\pi r^2} = 21.4$ mΩ. ¦ **Direct current.** The resistance per metre is $\frac{1}{\sigma\pi r^2} = 21.4$ mΩ.
. **Pada 10 MHz.** $\delta = 20.6$ µm, jadi arusnya hanya memakai cincin setebal itu: $\frac{1}{\sigma\cdot2\pi r\delta} = 259$ mΩ, dua belas kali lebih besar. ¦ **At 10 MHz.** $\delta = 20.6$ µm, so the current uses only a ring that thick: $\frac{1}{\sigma\cdot2\pi r\delta} = 259$ mΩ, twelve times more.
. **Banyak kawat halus.** $m$ kawat berjari-jari $\frac{r}{\sqrt m}$ punya luas total yang sama, tetapi keliling totalnya $\sqrt m\cdot2\pi r$. Jadi hambatannya $\sqrt m$ kali lebih kecil. $\blacksquare$ ¦ **Many fine wires.** $m$ wires of radius $\frac{r}{\sqrt m}$ have the same total area, but their total circumference is $\sqrt m\cdot2\pi r$. So the resistance is $\sqrt m$ times smaller. $\blacksquare$
. **Syaratnya.** Setiap kawat masih harus lebih tebal dari $\delta$, dan arusnya harus terbagi rata. Untuk itu kawatnya disekat satu sama lain dan dianyam, supaya masing-masing bergantian berada di luar. Tanpa anyaman medan kawat-kawat tetangganya mendorong arus ke luar lagi. ¦ **The condition.** Each wire must still be thicker than $\delta$, and the current must be shared evenly. For this the wires are insulated from each other and woven, so that each takes its turn on the outside. Without weaving, the field of the neighbouring wires pushes the current outwards again.
}
? Berapa sisa amplitudo medan setelah tiga kedalaman kulit? ¦ How much of the field amplitude is left after three skin depths?
+ 5%
- 33%
- 0.25%
- 14%
^ Sisanya $e^{-3}$. Untuk dayanya $e^{-6}$, yaitu 0.25%. ¦ What is left is $e^{-3}$. For the power it is $e^{-6}$, or 0.25%.
? Berapa beda fase antara $\vec E$ dan $\vec H$ di konduktor yang baik? ¦ What is the phase difference between $\vec E$ and $\vec H$ in a good conductor?
+ $45°$
- $0°$
- $90°$
- $180°$
^ $\eta = (1+j)R_s$ punya sudut fase $45°$, dan $\vec H$ yang tertinggal. ¦ $\eta = (1+j)R_s$ has a phase angle of $45°$, and it is $\vec H$ that lags.
? Bagaimana resistansi permukaan $R_s$ bergantung pada frekuensi? ¦ How does the surface resistance $R_s$ depend on frequency?
+ Sebanding dengan $\sqrt f$ ¦ Proportional to $\sqrt f$
- Sebanding dengan $f$ ¦ Proportional to $f$
- Sebanding dengan $\frac{1}{\sqrt f}$ ¦ Proportional to $\frac{1}{\sqrt f}$
- Tidak bergantung pada frekuensi ¦ It does not depend on frequency
^ $R_s=\frac{1}{\sigma\delta}$, dan $\delta$ sebanding dengan $\frac1{\sqrt f}$. ¦ $R_s=\frac{1}{\sigma\delta}$, and $\delta$ is proportional to $\frac1{\sqrt f}$.
? Kerapatan elektron sebuah plasma naik 4 kali. Menjadi berapa kali frekuensi plasmanya? ¦ The electron density of a plasma rises by a factor of 4. By what factor does its plasma frequency rise?
+ 2 kali ¦ 2 times
- 4 kali ¦ 4 times
- 16 kali ¦ 16 times
- $\frac12$ kali ¦ $\frac12$ times
^ $\omega_p$ sebanding dengan $\sqrt n$. ¦ $\omega_p$ is proportional to $\sqrt n$.
? Sebuah gelombang dengan $f = 0.5f_p$ datang ke plasma yang tebal dan tanpa tumbukan. Apa yang terjadi dengan dayanya? ¦ A wave with $f = 0.5f_p$ arrives at a thick plasma without collisions. What happens to its power?
+ Seluruhnya dipantulkan ¦ All of it is reflected
- Seluruhnya diserap ¦ All of it is absorbed
- Seluruhnya diteruskan ¦ All of it is transmitted
- Separuh dipantulkan dan separuh diteruskan ¦ Half is reflected and half transmitted
^ Medannya masuk sedikit, tetapi $\eta$ imajiner sehingga aliran energi rata-ratanya nol. ¦ The field enters a little way, but $\eta$ is imaginary, so the average energy flow is zero.
? Kabut tidak menahan radar 3 GHz, sedangkan lembaran tembaga setipis kertas menahannya. Besaran apa yang terutama membedakan keduanya? ¦ Fog does not stop a 3 GHz radar, while a sheet of copper as thin as paper does. Which quantity mainly distinguishes them?
+ Perbandingan $\frac{\sigma}{\omega\varepsilon}$ ¦ The ratio $\frac{\sigma}{\omega\varepsilon}$
- Massa jenisnya ¦ Their density
- Warnanya ¦ Their colour
- Suhunya ¦ Their temperature
^ Untuk tembaga perbandingan itu sekitar $10^8$. ¦ For copper that ratio is about $10^8$.
`),

lesson('eg-fresnel', 'eg-gelombang', 'Pantulan dan pembiasan ¦ Reflection and refraction', 'Bab ini menurunkan hukum Snellius dan bagian cahaya yang memantul di batas dua bahan bening, termasuk sudut Brewster dan pantulan total. ¦ This chapter derives Snell’s law and the share of light reflected at the boundary of two clear materials, including Brewster’s angle and total reflection.', String.raw`
. Kaca jendela memantulkan sebagian cahaya dan meneruskan sisanya. Kalau kita melihatnya sangat miring, pantulannya jauh lebih kuat. Berapa tepatnya bagian yang memantul, dan ke arah mana sisanya berjalan? Jawabannya mengikuti dari [syarat batas](#/physics/lessons/eg-batas) saja. ¦ A window pane reflects part of the light and transmits the rest. Seen at a very shallow angle, the reflection is much stronger. Exactly what share is reflected, and in which direction does the rest travel? The answer follows from the [boundary conditions](#/physics/lessons/eg-batas) alone.
# Susunan dan istilah ¦ The arrangement and its terms
. Gelombang datang dari bahan dengan indeks bias $n_1$ ke bahan dengan indeks bias $n_2$. Batasnya bidang datar. Semua sudut diukur dari **normal**, yaitu garis tegak lurus batas itu: $\theta_1$ untuk gelombang datang, $\theta_r$ untuk gelombang pantul, dan $\theta_2$ untuk gelombang bias, yang masuk ke bahan kedua. ¦ A wave arrives from a material of refractive index $n_1$ at one of index $n_2$. The boundary is a plane. All angles are measured from the **normal**, the line perpendicular to the boundary: $\theta_1$ for the incident wave, $\theta_r$ for the reflected wave, and $\theta_2$ for the refracted wave, which enters the second material.
: Bidang datang ¦ Plane of incidence :: bidang yang memuat arah gelombang datang dan normal. ¦ the plane that contains the direction of the incident wave and the normal.
: Polarisasi $s$ dan $p$ ¦ Polarisations $s$ and $p$ :: pada polarisasi $s$ medan $\vec E$ tegak lurus bidang datang, dan pada polarisasi $p$ sejajar dengannya. Setiap gelombang adalah jumlah keduanya. ¦ in $s$ polarisation the field $\vec E$ is perpendicular to the plane of incidence, and in $p$ polarisation it lies in that plane. Every wave is a sum of the two.
: Koefisien pantul $r$ dan pantulan daya $R$ ¦ Reflection coefficient $r$ and reflectance $R$ :: $r$ adalah perbandingan amplitudo gelombang pantul dan gelombang datang, dan $R=|r|^2$ bagian daya yang memantul. Untuk gelombang bias amplitudonya diberikan oleh $t$. ¦ $r$ is the ratio of the amplitudes of the reflected and the incident wave, and $R=|r|^2$ the share of the power that is reflected. For the refracted wave the amplitude ratio is $t$.
# Koefisien Fresnel ¦ The Fresnel coefficients
{! Di batas datar berlaku $\theta_r = \theta_1$ dan **hukum Snellius** $n_1\sin\theta_1 = n_2\sin\theta_2$. Koefisien pantulnya untuk polarisasi $s$ dan $p$ diberikan oleh dua rumus di bawah ini. ¦ At a flat boundary $\theta_r = \theta_1$ and **Snell's law** $n_1\sin\theta_1 = n_2\sin\theta_2$ hold. The reflection coefficients for $s$ and $p$ polarisation are given by the two formulas below.
= r_s = \frac{n_1\cos\theta_1 - n_2\cos\theta_2}{n_1\cos\theta_1 + n_2\cos\theta_2}, \qquad r_p = \frac{n_2\cos\theta_1 - n_1\cos\theta_2}{n_2\cos\theta_1 + n_1\cos\theta_2}
. **Asumsi:** kedua bahan linear dan tidak magnetik ($\mu=\mu_0$), batasnya rata dan tajam, dan tidak ada muatan atau arus bebas di sana. ¦ **Assumption:** both materials are linear and non-magnetic ($\mu=\mu_0$), the boundary is flat and sharp, and there is no free charge or current on it.
. **Langkah 1: fasenya harus cocok.** Ambil $x$ sepanjang batas. Syarat batas harus dipenuhi di **setiap** titik $x$, dan ini hanya mungkin kalau faktor $e^{-jk_xx}$ ketiga gelombang sama: $k_1\sin\theta_1 = k_1\sin\theta_r = k_2\sin\theta_2$. Karena $k$ sebanding dengan $n$, kedua hukum arah didapat. ¦ **Step 1: the phases must match.** Take $x$ along the boundary. The boundary conditions must hold at **every** point $x$, which is possible only if the factors $e^{-jk_xx}$ of the three waves are equal: $k_1\sin\theta_1 = k_1\sin\theta_r = k_2\sin\theta_2$. Since $k$ is proportional to $n$, both laws for the directions follow.
. **Langkah 2: polarisasi $s$.** $\vec E$ seluruhnya sejajar batas dan kontinu: $1 + r = t$. $H_t$ juga kontinu: $\frac{\cos\theta_1}{\eta_1}(1 - r) = \frac{\cos\theta_2}{\eta_2}t$. Karena $\frac1\eta$ sebanding dengan $n$, kedua persamaan ini memberi $r_s$. ¦ **Step 2: $s$ polarisation.** $\vec E$ lies wholly along the boundary and is continuous: $1 + r = t$. $H_t$ is continuous too: $\frac{\cos\theta_1}{\eta_1}(1 - r) = \frac{\cos\theta_2}{\eta_2}t$. Since $\frac1\eta$ is proportional to $n$, these two equations give $r_s$.
. **Langkah 3: polarisasi $p$.** Sekarang $\vec H$ yang seluruhnya sejajar batas, jadi peran $\vec E$ dan $\vec H$ bertukar. $\frac{\cos\theta}{\eta}$ diganti dengan $\eta\cos\theta$, dan $r_p$ didapat dengan cara yang sama. $\blacksquare$ ¦ **Step 3: $p$ polarisation.** Now it is $\vec H$ that lies wholly along the boundary, so $\vec E$ and $\vec H$ swap roles. $\frac{\cos\theta}{\eta}$ is replaced by $\eta\cos\theta$, and $r_p$ follows in the same way. $\blacksquare$
. **Tentang tanda.** Tanda $r_p$ bergantung pada arah yang dipilih sebagai positif untuk gelombang pantul. Di sini itulah medan $\vec H$, dan sebagian buku memakai tanda yang berlawanan. Nilai $R = |r|^2$ sama di semua buku. ¦ **About the sign.** The sign of $r_p$ depends on which direction is taken as positive for the reflected wave. Here it refers to the field $\vec H$, and some books use the opposite sign. The value $R = |r|^2$ is the same in all books.
. **Batas berlakunya:** batas yang kasar menghamburkan cahaya ke segala arah. Batas yang indeksnya berubah perlahan sepanjang jarak lebih dari $\lambda$ hampir tidak memantulkan apa-apa. Permukaan mata ngengat bekerja seperti itu. ¦ **Where it stops:** a rough boundary scatters light in all directions. A boundary whose index changes gradually over more than $\lambda$ reflects almost nothing. The surface of a moth's eye works like that.
}
{= Cahaya datang dari udara ke kaca dengan $n = 1.5$. Berapa persen dayanya yang memantul pada sudut datang $0°$ dan $60°$? ¦ Light arrives from air at glass with $n = 1.5$. What percentage of its power is reflected at angles of incidence of $0°$ and $60°$?
. **Tegak lurus.** Kedua polarisasi memberi $R=\left(\frac{1-1.5}{1+1.5}\right)^2 = 4\%$. ¦ **Head on.** Both polarisations give $R=\left(\frac{1-1.5}{1+1.5}\right)^2 = 4\%$.
. **Pada $60°$.** $n_2\cos\theta_2 = \sqrt{n_2^2-\sin^2\theta_1}=\sqrt{2.25 - 0.75} = 1.225$. Jadi $R_s = \left(\frac{0.5-1.225}{1.725}\right)^2 = 17.7\%$, dan dengan $\cos\theta_2=0.816$ didapat $R_p = 0.18\%$. ¦ **At $60°$.** $n_2\cos\theta_2 = \sqrt{n_2^2-\sin^2\theta_1}=\sqrt{2.25 - 0.75} = 1.225$. So $R_s = \left(\frac{0.5-1.225}{1.725}\right)^2 = 17.7\%$, and with $\cos\theta_2=0.816$ we get $R_p = 0.18\%$.
. **Artinya.** Silau dari jalan yang basah hampir seluruhnya berpolarisasi $s$, yaitu mendatar. Kacamata polaroid menahan tepat polarisasi itu. ¦ **What it means.** Glare from a wet road is almost entirely $s$ polarised, that is, horizontal. Polaroid sunglasses block exactly that polarisation.
}
& eg-fresnel-kurva Bagian daya yang memantul terhadap sudut datang, untuk kedua polarisasi. Geser $\frac{n_2}{n_1}$ ke bawah 1, dan pantulan total muncul. ¦ The share of power reflected against the angle of incidence, for both polarisations. Move $\frac{n_2}{n_1}$ below 1, and total reflection appears.
# Dua sudut istimewa ¦ Two special angles
: Sudut Brewster $\theta_B$ ¦ Brewster's angle $\theta_B$ :: sudut datang yang membuat polarisasi $p$ tidak memantul sama sekali. ¦ the angle of incidence at which $p$ polarisation is not reflected at all.
: Sudut kritis $\theta_c$ ¦ Critical angle $\theta_c$ :: sudut datang yang di atasnya seluruh daya memantul. Ini hanya ada kalau $n_1>n_2$. ¦ the angle of incidence above which all of the power is reflected. It exists only if $n_1>n_2$.
{! $r_p = 0$ tepat di sudut Brewster, $\tan\theta_B = \frac{n_2}{n_1}$. Kalau $n_1 > n_2$, di atas $\sin\theta_c = \frac{n_2}{n_1}$ seluruh dayanya memantul, tetapi medannya tetap masuk ke bahan kedua dan mengecil $e$ kali setiap $d = \frac{\lambda_0}{2\pi\sqrt{n_1^2\sin^2\theta_1 - n_2^2}}$. ¦ $r_p = 0$ exactly at Brewster's angle, $\tan\theta_B = \frac{n_2}{n_1}$. If $n_1 > n_2$, above $\sin\theta_c = \frac{n_2}{n_1}$ all of the power is reflected, yet the field still enters the second material and shrinks by $e$ over every $d = \frac{\lambda_0}{2\pi\sqrt{n_1^2\sin^2\theta_1 - n_2^2}}$.
. **Asumsi:** seperti di atas, dan bahan keduanya cukup tebal. $\lambda_0$ adalah panjang gelombang di ruang hampa. ¦ **Assumption:** as above, with a thick enough second material. $\lambda_0$ is the wavelength in empty space.
. **Langkah 1: sudut Brewster.** $r_p = 0$ berarti $n_2\cos\theta_1 = n_1\cos\theta_2$. Kalikan dengan hukum Snellius: $\sin\theta_1\cos\theta_1 = \sin\theta_2\cos\theta_2$, yaitu $\sin2\theta_1 = \sin2\theta_2$. Kedua sudutnya berbeda, jadi $\theta_1 + \theta_2 = 90°$. Hukum Snellius lalu memberi $n_1\sin\theta_1 = n_2\cos\theta_1$. ¦ **Step 1: Brewster's angle.** $r_p = 0$ means $n_2\cos\theta_1 = n_1\cos\theta_2$. Multiply with Snell's law: $\sin\theta_1\cos\theta_1 = \sin\theta_2\cos\theta_2$, that is, $\sin2\theta_1 = \sin2\theta_2$. The angles differ, so $\theta_1 + \theta_2 = 90°$. Snell's law then gives $n_1\sin\theta_1 = n_2\cos\theta_1$.
. **Langkah 2: di atas sudut kritis.** Komponen $\vec k$ yang tegak lurus batas di bahan kedua adalah $\frac{2\pi}{\lambda_0}\sqrt{n_2^2 - n_1^2\sin^2\theta_1}$, dan isi akarnya negatif. Medannya menjadi $e^{-z/d}$. ¦ **Step 2: above the critical angle.** The component of $\vec k$ perpendicular to the boundary in the second material is $\frac{2\pi}{\lambda_0}\sqrt{n_2^2 - n_1^2\sin^2\theta_1}$, and the root is of a negative number. The field becomes $e^{-z/d}$.
. **Langkah 3: dayanya.** $\cos\theta_2$ kini imajiner, jadi $r$ berbentuk $\frac{a - jb}{a + jb}$ dengan $a$ dan $b$ real. Besarnya tepat 1. $\blacksquare$ ¦ **Step 3: the power.** $\cos\theta_2$ is now imaginary, so $r$ has the form $\frac{a - jb}{a + jb}$ with real $a$ and $b$. Its size is exactly 1. $\blacksquare$
. **Batas berlakunya:** kalau sepotong kaca lain didekatkan sampai jaraknya sekitar $d$, sebagian cahaya melompati celah di antaranya. Ini gejala yang sama dengan [penerowongan](#/quantum/lessons/ku-terobos) di mekanika kuantum. ¦ **Where it stops:** if another piece of glass is brought within about $d$, part of the light jumps across the gap. This is the same phenomenon as [tunnelling](#/quantum/lessons/ku-terobos) in quantum mechanics.
}
. Medan yang mengecil di bahan kedua itu disebut **gelombang evanesen**. ¦ That shrinking field in the second material is called an **evanescent wave**.
{= Cahaya laser 633 nm mengenai permukaan dalam sebuah prisma kaca ($n = 1.5$) dengan sudut $45°$. Apakah pantulannya total, dan sejauh mana medannya mencapai udara? ¦ Laser light of 633 nm hits the inner surface of a glass prism ($n = 1.5$) at $45°$. Is the reflection total, and how far into the air does the field reach?
. **Sudut kritisnya.** $\sin\theta_c=\frac1{1.5}$, jadi $\theta_c = 41.8°$. Karena $45°$ lebih besar, pantulannya total. ¦ **The critical angle.** $\sin\theta_c=\frac1{1.5}$, so $\theta_c = 41.8°$. Since $45°$ is larger, the reflection is total.
. **Jangkauannya.** $d = \frac{633}{2\pi\sqrt{1.125 - 1}} = 285$ nm. ¦ **The reach.** $d = \frac{633}{2\pi\sqrt{1.125 - 1}} = 285$ nm.
. **Pemakaiannya.** Pemindai sidik jari optik memakai lapisan ini. Garis sidik jari menyentuhnya dan mengganggu pantulan, sedangkan lekukan di antaranya tidak. ¦ **Its use.** Optical fingerprint readers use this layer. The ridges of a fingerprint touch it and disturb the reflection, while the valleys between them do not.
}
# Ringkasan ¦ Summary
| Hasil ¦ Result | Rumus ¦ Formula |
| Hukum Snellius ¦ Snell's law | $n_1\sin\theta_1=n_2\sin\theta_2$ |
| Pantulan pada arah tegak lurus ¦ Reflection head on | $r=\frac{n_1-n_2}{n_1+n_2}$ |
| Sudut Brewster ¦ Brewster's angle | $\tan\theta_B=\frac{n_2}{n_1}$ |
| Sudut kritis ¦ Critical angle | $\sin\theta_c=\frac{n_2}{n_1}$ |
| Daya yang diteruskan ¦ Transmitted power | $1-R$ |
# Tantangan ¦ Challenges
{ **Cermin Bragg.** $N$ pasang lapisan disusun di atas alas berindeks 1, di udara. Setiap lapisan setebal seperempat panjang gelombang di bahannya, dengan indeks $n_H$ dan $n_L$ bergantian. Buktikan bahwa $R = \left(\frac{1 - q}{1 + q}\right)^2$ dengan $q = \left(\frac{n_H}{n_L}\right)^{2N}$. Berapa $1 - R$ untuk $N = 10$, $n_H = 2.3$ dan $n_L = 1.46$? ¦ **The Bragg mirror.** $N$ pairs of layers are stacked on a base of index 1, in air. Each layer is a quarter of the wavelength in its material thick, with indices $n_H$ and $n_L$ in turn. Prove that $R = \left(\frac{1 - q}{1 + q}\right)^2$ with $q = \left(\frac{n_H}{n_L}\right)^{2N}$. What is $1 - R$ for $N = 10$, $n_H = 2.3$ and $n_L = 1.46$?
. **Satu lapisan.** Lapisan $\frac\lambda4$ mengubah impedansi $\eta_L$ di belakangnya menjadi $\frac{\eta^2}{\eta_L}$, seperti dibuktikan untuk saluran di [bab ini](#/physics/lessons/eg-tl-frekuensi). Tulis impedansi sebagai $\frac{\eta_0}Y$, dengan $Y$ indeks yang terlihat: $Y \to \frac{n^2}{Y}$. ¦ **One layer.** A $\frac\lambda4$ layer turns the impedance $\eta_L$ behind it into $\frac{\eta^2}{\eta_L}$, as proved for lines in [this chapter](#/physics/lessons/eg-tl-frekuensi). Write impedances as $\frac{\eta_0}Y$, with $Y$ the index that is seen: $Y \to \frac{n^2}{Y}$.
. **$N$ pasang.** Satu pasang mengubah $Y$ menjadi $\left(\frac{n_H}{n_L}\right)^2Y$. Mulai dari $Y = 1$ hasilnya $q$ setelah $N$ pasang, dan $r = \frac{1-q}{1+q}$. $\blacksquare$ ¦ **$N$ pairs.** One pair turns $Y$ into $\left(\frac{n_H}{n_L}\right)^2Y$. Starting from $Y = 1$ the result after $N$ pairs is $q$, and $r = \frac{1-q}{1+q}$. $\blacksquare$
. **Hasil.** $q = 1.575^{20} = 8860$, jadi $1 - R \approx \frac4q = 0.045\%$. Cermin perak kehilangan 2 sampai 5%. Cermin laser dibuat dengan cara ini, dan hanya bekerja baik di sekitar satu warna. ¦ **Result.** $q = 1.575^{20} = 8860$, so $1 - R \approx \frac4q = 0.045\%$. A silver mirror loses 2 to 5%. Laser mirrors are made this way, and work well only around one colour.
}
{ **Penyerap radar.** Selembar tipis bahan dengan hambatan $R_\square$ per persegi dipasang pada jarak $\frac\lambda4$ di depan pelat logam. Berapa $R_\square$ supaya gelombang yang datang tegak lurus **tidak memantul sama sekali**? Mengapa jaraknya harus $\frac\lambda4$? ¦ **A radar absorber.** A thin sheet with resistance $R_\square$ per square is placed $\frac\lambda4$ in front of a metal plate. Which $R_\square$ makes a wave arriving head on **not reflect at all**? Why must the distance be $\frac\lambda4$?
. **Logam dari jarak $\frac\lambda4$.** Logam punya $\eta = 0$. Lewat jarak seperempat gelombang impedansinya tampak tak hingga, sebab di sana medan listrik gelombang berdirinya paling besar. ¦ **Metal seen from $\frac\lambda4$.** The metal has $\eta = 0$. Across a quarter wavelength its impedance appears infinite, because the electric field of the standing wave is largest there.
. **Lembarannya.** Lembaran itu paralel dengan impedansi yang tak hingga, jadi yang terlihat hanya $R_\square$. $r = \frac{R_\square - \eta_0}{R_\square + \eta_0}$ nol untuk $R_\square = 377$ Ω. $\blacksquare$ ¦ **The sheet.** The sheet is in parallel with an infinite impedance, so only $R_\square$ is seen. $r = \frac{R_\square - \eta_0}{R_\square + \eta_0}$ is zero for $R_\square = 377$ Ω. $\blacksquare$
. **Kenapa tidak ditempel di logam.** Tepat di permukaan logam $E = 0$, jadi lembaran itu tidak menerima medan dan tidak bisa menyerap energi. ¦ **Why it is not glued to the metal.** Right at the metal surface $E = 0$, so the sheet would feel no field and could absorb no energy.
}
{ **Tumpukan kaca.** Cahaya yang tidak terpolarisasi lewat di 10 lembar kaca ($n = 1.5$) pada sudut Brewster. Hitung derajat polarisasinya, yaitu selisih daya $p$ dan $s$ dibagi jumlahnya. Abaikan pantulan yang berulang. ¦ **A stack of glass.** Unpolarised light passes through 10 sheets of glass ($n = 1.5$) at Brewster's angle. Find its degree of polarisation, the difference of the $p$ and $s$ powers divided by their sum. Ignore repeated reflections.
. **Satu permukaan.** Polarisasi $p$ lolos seluruhnya. Di sudut Brewster $\cos\theta_1 = \frac{1}{\sqrt{1+n^2}}$ dan $n\cos\theta_2 = \frac{n^2}{\sqrt{1+n^2}}$, jadi $r_s = -\frac{n^2-1}{n^2+1}$ dan $R_s = 14.8\%$. ¦ **One surface.** $p$ polarisation passes completely. At Brewster's angle $\cos\theta_1 = \frac{1}{\sqrt{1+n^2}}$ and $n\cos\theta_2 = \frac{n^2}{\sqrt{1+n^2}}$, so $r_s = -\frac{n^2-1}{n^2+1}$ and $R_s = 14.8\%$.
. **Dua puluh permukaan.** Dari polarisasi $s$ tersisa $0.852^{20} = 4.1\%$. Derajat polarisasinya $\frac{1 - 0.041}{1 + 0.041} = 92\%$. Pantulan berulang membuat nilai sebenarnya lebih rendah. ¦ **Twenty surfaces.** Of $s$ polarisation $0.852^{20} = 4.1\%$ is left. The degree of polarisation is $\frac{1 - 0.041}{1 + 0.041} = 92\%$. Repeated reflections make the true value lower.
}
? Dari syarat apa hukum Snellius mengikuti? ¦ From which condition does Snell's law follow?
+ Fase ketiga gelombang harus cocok di sepanjang batas ¦ The phases of the three waves must match along the boundary
- Besar $\vec E$ harus kontinu di batas ¦ The size of $\vec E$ must be continuous at the boundary
- Energi harus kekal ¦ Energy must be conserved
- Polarisasi gelombangnya harus tertentu ¦ The wave must have a certain polarisation
^ Karena itu hukumnya sama untuk polarisasi $s$ dan $p$. ¦ That is why the law is the same for $s$ and $p$ polarisation.
? Berapa sudut Brewster untuk cahaya dari udara ke air dengan $n = 1.33$? ¦ What is Brewster's angle for light going from air to water with $n = 1.33$?
+ $53.1°$
- $48.8°$
- $36.9°$
- $45°$
^ $\theta_B=\arctan1.33$. ¦ $\theta_B=\arctan1.33$.
? Sebuah gelombang di udara memantul pada kaca dengan arah tegak lurus. Apa yang terjadi dengan $\vec E$ gelombang pantulnya? ¦ A wave in air reflects off glass head on. What happens to $\vec E$ of the reflected wave?
+ Tandanya berbalik ¦ Its sign is reversed
- Tandanya tetap ¦ Its sign is kept
- Arahnya berputar $90°$ ¦ It is turned by $90°$
- Besarnya menjadi nol ¦ It becomes zero
^ $r = \frac{1-1.5}{1+1.5}$ negatif. ¦ $r = \frac{1-1.5}{1+1.5}$ is negative.
? Intan punya $n = 2.42$. Berapa sudut kritisnya terhadap udara? ¦ Diamond has $n = 2.42$. What is its critical angle to air?
+ $24.4°$
- $41.8°$
- $67.5°$
- $65.6°$
^ $\arcsin\frac{1}{2.42}$. Karena sudutnya kecil, sebagian besar cahaya memantul berkali-kali di dalam sebelum keluar, dan intan tampak berkilau. ¦ $\arcsin\frac{1}{2.42}$. Because the angle is small, most light is reflected many times inside before it leaves, and the diamond sparkles.
? Gelombang radio datang tegak lurus dari udara ke permukaan laut, yang berperilaku hampir seperti logam. Berapa besar $\vec H$ di permukaan? ¦ Radio waves arrive head on from air at the surface of the sea, which behaves almost like a metal. How large is $\vec H$ at the surface?
+ Hampir dua kali $\vec H$ gelombang datang ¦ Almost twice the $\vec H$ of the incident wave
- Hampir nol ¦ Almost zero
- Sama dengan $\vec H$ gelombang datang ¦ Equal to the $\vec H$ of the incident wave
- Setengah dari $\vec H$ gelombang datang ¦ Half the $\vec H$ of the incident wave
^ $\vec E$ di permukaan hampir nol karena pantulannya berbalik tanda, sehingga $\vec H$ gelombang pantul justru searah. ¦ $\vec E$ at the surface is almost zero because its reflection changes sign, so the reflected $\vec H$ points the same way as the incident one.
? Apakah bagian daya yang diteruskan sama dengan $|t|^2$? ¦ Is the share of power transmitted equal to $|t|^2$?
+ Tidak, bagiannya $\frac{n_2\cos\theta_2}{n_1\cos\theta_1}|t|^2$ ¦ No, the share is $\frac{n_2\cos\theta_2}{n_1\cos\theta_1}|t|^2$
- Ya, selalu ¦ Yes, always
- Ya, tetapi hanya untuk polarisasi $p$ ¦ Yes, but only for $p$ polarisation
- Ya, tetapi hanya di sudut Brewster ¦ Yes, but only at Brewster's angle
^ Di bahan kedua lebar berkas dan $\eta$ berbeda. Cara yang paling aman adalah memakai $1 - R$. ¦ In the second material the width of the beam and $\eta$ are different. The safest way is to use $1 - R$.
`),

lesson('eg-tl-waktu', 'eg-saluran', 'Saluran transmisi di ranah waktu ¦ Transmission lines in the time domain', 'Bab ini menurunkan persamaan saluran transmisi dari medan, lalu mengikuti pantulan sebuah langkah tegangan yang berjalan bolak-balik di kabel. ¦ This chapter derives the equations of a transmission line from the fields, then follows the reflections of a voltage step going back and forth along a cable.', String.raw`
. Sebuah sakelar dinyalakan di satu ujung kabel sepanjang 1 m. Sinyal membutuhkan sekitar 5 ns untuk sampai ke ujung lain. Selama itu sumbernya **tidak bisa mengetahui** beban apa yang terpasang di sana. Jadi berapa arus yang dikirimnya? Hukum Ohm untuk beban itu belum berlaku, dan jawabannya ada di kabel itu sendiri. ¦ A switch is turned on at one end of a cable 1 m long. The signal takes about 5 ns to reach the other end. During that time the source **cannot know** which load is connected there. So how much current does it send? Ohm's law for the load does not apply yet, and the answer lies in the cable itself.
. Dasarnya sudah dibahas di [bab saluran transmisi](#/circuits/lessons/saluran-transmisi) di jalur rangkaian. Di sini persamaannya dibuktikan dari medan, dan kasus yang lebih sulit dikerjakan. ¦ The basics were covered in the [chapter on transmission lines](#/circuits/lessons/saluran-transmisi) of the circuits track. Here the equations are proved from the fields, and harder cases are worked out.
# Persamaan telegraf ¦ The telegraph equations
: Saluran transmisi ¦ Transmission line :: dua konduktor sejajar yang bentuk penampangnya tetap, misalnya kabel koaksial. $L$ dan $C$ di bab ini adalah induktansi dan kapasitansi **per meter**. ¦ two parallel conductors whose cross-section stays the same, for example a coaxial cable. In this chapter $L$ and $C$ are the inductance and capacitance **per metre**.
: Gelombang TEM ¦ TEM wave :: gelombang yang $\vec E$ dan $\vec H$-nya sama-sama tegak lurus arah jalannya (transverse electromagnetic). ¦ a wave whose $\vec E$ and $\vec H$ are both perpendicular to its direction of travel (transverse electromagnetic).
{! Dua konduktor sejajar dengan penampang tetap bisa membawa gelombang TEM yang memenuhi $\frac{\partial V}{\partial z} = -L\frac{\partial I}{\partial t}$ dan $\frac{\partial I}{\partial z} = -C\frac{\partial V}{\partial t}$, dan **selalu** berlaku $LC = \mu\varepsilon$. ¦ Two parallel conductors of constant cross-section can carry a TEM wave satisfying $\frac{\partial V}{\partial z} = -L\frac{\partial I}{\partial t}$ and $\frac{\partial I}{\partial z} = -C\frac{\partial V}{\partial t}$, and **always** $LC = \mu\varepsilon$.
. **Asumsi:** konduktornya sempurna, isolatornya sama di seluruh penampang, dan $E_z = H_z = 0$ dengan $z$ arah kabel. ¦ **Assumption:** the conductors are perfect, the insulator is the same over the whole cross-section, and $E_z = H_z = 0$ with $z$ along the cable.
. **Langkah 1: tegangannya terdefinisi.** Karena $H_z = 0$ tidak ada fluks magnet yang menembus penampang. Di setiap penampang $\vec E$ jadi memenuhi persamaan medan yang statis. Karena itu tegangan $V(z,t)$ antara kedua konduktor punya arti yang jelas. ¦ **Step 1: the voltage is well defined.** Since $H_z = 0$, no magnetic flux passes through the cross-section. In each cross-section $\vec E$ therefore satisfies the equations of a static field. So the voltage $V(z,t)$ between the two conductors has a clear meaning.
. **Langkah 2: dua persamaan.** Pakai hukum Faraday pada persegi panjang selebar $dz$ di antara konduktor: $V(z+dz) - V(z) = -\frac{\partial}{\partial t}(LI\,dz)$. Pakai kekekalan muatan pada sepotong konduktor: $I(z+dz) - I(z) = -\frac{\partial}{\partial t}(CV\,dz)$. ¦ **Step 2: two equations.** Use Faraday's law on a rectangle of width $dz$ between the conductors: $V(z+dz) - V(z) = -\frac{\partial}{\partial t}(LI\,dz)$. Use the conservation of charge on a piece of conductor: $I(z+dz) - I(z) = -\frac{\partial}{\partial t}(CV\,dz)$.
. **Langkah 3: lajunya.** Medan TEM memenuhi persamaan gelombang bidang, jadi berjalan dengan $\frac{1}{\sqrt{\mu\varepsilon}}$. Kedua persamaan di atas memberi $\frac{1}{\sqrt{LC}}$. Keduanya laju gelombang yang sama, jadi $LC=\mu\varepsilon$. $\blacksquare$ ¦ **Step 3: the speed.** The TEM field satisfies the plane-wave equation, so it travels at $\frac{1}{\sqrt{\mu\varepsilon}}$. The two equations above give $\frac{1}{\sqrt{LC}}$. Both are the speed of the same wave, so $LC=\mu\varepsilon$. $\blacksquare$
. **Batas berlakunya:** jalur di papan rangkaian (mikrostrip) punya udara di atasnya dan bahan papan di bawahnya, jadi gelombangnya tidak tepat TEM. Di sana dipakai nilai antara, $\varepsilon_{eff}$, yang mulai bergantung pada frekuensi di atas beberapa GHz. ¦ **Where it stops:** a trace on a circuit board (microstrip) has air above it and board material below, so its wave is not exactly TEM. There one uses an intermediate value, $\varepsilon_{eff}$, which starts to depend on frequency above a few GHz.
}
. Penyelesaiannya adalah jumlah dua gelombang, $V = f(z - vt) + g(z + vt)$, satu ke kanan dan satu ke kiri. Arusnya $I = \frac{1}{Z_0}(f - g)$. ¦ The solution is a sum of two waves, $V = f(z - vt) + g(z + vt)$, one to the right and one to the left. The current is $I = \frac{1}{Z_0}(f - g)$.
: Impedansi karakteristik $Z_0$ ¦ Characteristic impedance $Z_0$ :: perbandingan tegangan dan arus di satu gelombang yang berjalan, $Z_0 = \sqrt{\frac LC}$. Inilah yang dirasakan sumber selama belum ada pantulan yang kembali. ¦ the ratio of voltage to current in a single travelling wave, $Z_0 = \sqrt{\frac LC}$. This is what the source feels until a reflection comes back.
# Pantulan dan diagramnya ¦ Reflections and their diagram
: Koefisien pantul $\Gamma$ ¦ Reflection coefficient $\Gamma$ :: perbandingan gelombang tegangan yang kembali dan yang datang di sebuah hambatan $R$ di ujung saluran, $\Gamma = \frac{R-Z_0}{R+Z_0}$. Untuk beban ditulis $\Gamma_L$, dan untuk sumber $\Gamma_s$. ¦ the ratio of the returning to the arriving voltage wave at a resistance $R$ at the end of a line, $\Gamma = \frac{R-Z_0}{R+Z_0}$. For the load it is written $\Gamma_L$, and for the source $\Gamma_s$.
. Rumus ini mengikuti dari syarat di ujung saluran. Di sana $V=V_++V_-$ dan $I=\frac{V_+-V_-}{Z_0}$, dengan $V_+$ gelombang datang dan $V_-$ gelombang pantul, dan hambatannya menuntut $V=RI$. ¦ This formula follows from the condition at the end of the line. There $V=V_++V_-$ and $I=\frac{V_+-V_-}{Z_0}$, with $V_+$ the arriving and $V_-$ the reflected wave, and the resistor demands $V=RI$.
{! Sumber dengan tegangan $V_s$ dan hambatan $R_s$ dihubungkan ke beban $R_L$ lewat sebuah saluran. Jumlah semua pantulannya tepat memberi pembagi tegangan biasa, $V_s\frac{R_L}{R_s+R_L}$, berapa pun $Z_0$. ¦ A source of voltage $V_s$ and resistance $R_s$ is connected to a load $R_L$ through a line. The sum of all reflections gives exactly the ordinary voltage divider, $V_s\frac{R_L}{R_s+R_L}$, whatever $Z_0$ is.
. **Asumsi:** salurannya tanpa rugi, dan tegangannya dinyalakan lalu dibiarkan menyala. ¦ **Assumption:** the line has no loss, and the voltage is switched on and left on.
. **Langkah 1: gelombang pertama.** Sumbernya merasakan $Z_0$, jadi gelombang pertama $V_1 = V_s\frac{Z_0}{R_s+Z_0}$. ¦ **Step 1: the first wave.** The source feels $Z_0$, so the first wave is $V_1 = V_s\frac{Z_0}{R_s+Z_0}$.
. **Langkah 2: jumlahkan.** Setiap kali sebuah gelombang sampai, tegangan beban bertambah $(1+\Gamma_L)$ kali gelombang itu. Setiap perjalanan bolak-balik mengalikan gelombangnya dengan $\Gamma_L\Gamma_s$. Ini deret geometri: ¦ **Step 2: add up.** Every time a wave arrives, the load voltage grows by $(1+\Gamma_L)$ times that wave. Every round trip multiplies the wave by $\Gamma_L\Gamma_s$. This is a geometric series:
= V_L = V_1(1+\Gamma_L)\sum_{n=0}^\infty(\Gamma_L\Gamma_s)^n = \frac{V_1(1+\Gamma_L)}{1-\Gamma_L\Gamma_s}
. **Langkah 3: sederhanakan.** $1+\Gamma_L = \frac{2R_L}{R_L+Z_0}$ dan $1 - \Gamma_L\Gamma_s = \frac{2Z_0(R_L+R_s)}{(R_L+Z_0)(R_s+Z_0)}$. Setelah dibagi, semua $Z_0$ hilang, dan hasilnya $V_s\frac{R_L}{R_s+R_L}$. $\blacksquare$ ¦ **Step 3: simplify.** $1+\Gamma_L = \frac{2R_L}{R_L+Z_0}$ and $1 - \Gamma_L\Gamma_s = \frac{2Z_0(R_L+R_s)}{(R_L+Z_0)(R_s+Z_0)}$. After dividing, every $Z_0$ cancels, and the result is $V_s\frac{R_L}{R_s+R_L}$. $\blacksquare$
. **Artinya.** Teori rangkaian biasa memberi keadaan akhirnya, dan salurannya hanya menentukan bagaimana keadaan itu dicapai. ¦ **What it means.** Ordinary circuit theory gives the final state, and the line only determines how that state is reached.
. **Batas berlakunya:** gerbang logika tidak punya $R_s$ yang tetap. Untuk beban atau sumber yang tidak linear dipakai cara grafis (diagram Bergeron) atau simulator. ¦ **Where it stops:** a logic gate has no fixed $R_s$. For loads or sources that are not linear one uses a graphical method (the Bergeron diagram) or a simulator.
}
. Pantulannya biasa dicatat di **diagram pantulan**, yaitu gambar dengan posisi mendatar dan waktu ke bawah, tempat setiap gelombang menjadi garis miring yang membawa nilainya. ¦ The reflections are usually recorded in a **lattice diagram**, a drawing with position across and time downwards, in which every wave is a slanted line labelled with its value.
{= Sebuah driver 3.3 V dengan $R_s = 20$ Ω mengirim sinyal lewat jalur 50 Ω yang waktu tempuhnya 1 ns. Penerimanya masukan CMOS, yang hampir tidak menarik arus. Bagaimana tegangan di penerima berubah? ¦ A 3.3 V driver with $R_s = 20$ Ω sends a signal along a 50 Ω trace with a travel time of 1 ns. The receiver is a CMOS input, which draws almost no current. How does the voltage at the receiver change?
. **Datanya.** $V_1 = 3.3\cdot\frac{50}{70} = 2.36$ V. Penerimanya seperti ujung terbuka, jadi $\Gamma_L = 1$. Di sumber $\Gamma_s =\frac{20-50}{20+50}= -\frac37$. ¦ **The data.** $V_1 = 3.3\cdot\frac{50}{70} = 2.36$ V. The receiver is like an open end, so $\Gamma_L = 1$. At the source $\Gamma_s =\frac{20-50}{20+50}= -\frac37$.
. **Urutannya.** Setelah 1 ns tegangannya $2V_1=$ **4.71 V**. Setelah 3 ns $4.71(1 - \frac37) = 2.69$ V, dan setelah 5 ns 3.56 V. Selanjutnya perlahan menuju 3.3 V. ¦ **The sequence.** After 1 ns the voltage is $2V_1=$ **4.71 V**. After 3 ns it is $4.71(1 - \frac37) = 2.69$ V, and after 5 ns 3.56 V. From then on it slowly approaches 3.3 V.
. **Bahayanya.** Puncak pertama bisa merusak masukan penerima, dan lembah sesudahnya bisa terbaca sebagai nol. ¦ **The danger.** The first peak can damage the input of the receiver, and the dip after it can be read as a zero.
. **Obatnya.** Pasang resistor 30 Ω di sumber. Sekarang $\Gamma_s = 0$: gelombang setengah tegangan berangkat, menjadi dua kali di ujung, dan tidak ada pantulan lagi. ¦ **The cure.** Place a 30 Ω resistor at the source. Now $\Gamma_s = 0$: a wave of half the voltage leaves, doubles at the end, and there are no further reflections.
}
& eg-pantul Tegangan di beban setelah langkah 1 V dengan $R_s = 20$ Ω dan $Z_0 = 50$ Ω. Geser bebannya: di 50 Ω pantulannya hilang. ¦ The voltage at the load after a 1 V step with $R_s = 20$ Ω and $Z_0 = 50$ Ω. Move the load: at 50 Ω the reflections vanish.
{= Sebuah jalur 50 Ω berujung pada masukan dengan kapasitansi 2 pF. Bagaimana bentuk tegangannya, dan berapa tundaannya? ¦ A 50 Ω line ends in an input with a capacitance of 2 pF. What is the shape of the voltage, and what is the delay?
. **Rangkaian pengganti.** Dari $V = V_+ + V_-$ dan $I = \frac{V_+-V_-}{Z_0}$ didapat $V = 2V_+ - Z_0I$. Jadi bagi **beban apa pun** saluran itu tampak seperti sumber $2V_+$ dengan hambatan seri $Z_0$. ¦ **An equivalent circuit.** From $V = V_+ + V_-$ and $I = \frac{V_+-V_-}{Z_0}$ we get $V = 2V_+ - Z_0I$. So to **any load** the line looks like a source $2V_+$ with a series resistance $Z_0$.
. **Pengisiannya.** Kapasitornya terisi seperti di [rangkaian RC](#/circuits/lessons/transien): $V_L = 2V_+\left(1 - e^{-t/\tau}\right)$ dengan $\tau = Z_0C = 100$ ps. ¦ **The charging.** The capacitor charges as in an [RC circuit](#/circuits/lessons/transien): $V_L = 2V_+\left(1 - e^{-t/\tau}\right)$ with $\tau = Z_0C = 100$ ps.
. **Tundaannya.** Setengah tegangan akhir tercapai $\tau\ln2 = 69$ ps lebih lambat. ¦ **The delay.** Half of the final voltage is reached $\tau\ln2 = 69$ ps later.
}
# Ringkasan ¦ Summary
| Besaran atau hasil ¦ Quantity or result | Rumus ¦ Formula |
| Laju gelombang ¦ Speed of the wave | $v=\frac1{\sqrt{LC}}=\frac1{\sqrt{\mu\varepsilon}}$ |
| Impedansi karakteristik ¦ Characteristic impedance | $Z_0=\sqrt{\frac LC}$ |
| Koefisien pantul ¦ Reflection coefficient | $\Gamma=\frac{R-Z_0}{R+Z_0}$ |
| Gelombang pertama ¦ First wave | $V_s\frac{Z_0}{R_s+Z_0}$ |
| Saluran dilihat dari beban ¦ The line as seen by the load | sumber $2V_+$ dengan hambatan $Z_0$ ¦ a source $2V_+$ with resistance $Z_0$ |
# Tantangan ¦ Challenges
{ **Pembuat pulsa.** Sebuah kabel yang ujung jauhnya terbuka punya waktu tempuh $T$ dan sudah terisi sampai tegangan $V$. Ujung lainnya lalu dihubungkan ke beban $Z_0$. Buktikan bahwa bebannya menerima pulsa kotak setinggi $\frac V2$ selama tepat $2T$, dan periksa energinya. ¦ **A pulse generator.** A cable whose far end is open has travel time $T$ and has been charged to a voltage $V$. Its other end is then connected to a load $Z_0$. Prove that the load receives a square pulse of height $\frac V2$ lasting exactly $2T$, and check the energy.
. **Dua gelombang.** Kabel yang terisi dengan arus nol sama dengan dua gelombang $\frac V2$ yang berjalan berlawanan arah. Gelombang yang menuju beban masuk seluruhnya, sebab bebannya cocok. Gelombang yang lain memantul utuh di ujung terbuka dan menyusul. ¦ **Two waves.** A charged cable with zero current equals two waves of $\frac V2$ travelling in opposite directions. The wave going towards the load enters it completely, because the load is matched. The other reflects whole at the open end and follows.
. **Lamanya.** Gelombang pertama habis setelah $T$ dan yang kedua setelah $2T$. Selama itu beban menerima $\frac V2$, dan sesudahnya kabel kosong. $\blacksquare$ ¦ **The duration.** The first wave is used up after $T$ and the second after $2T$. During that time the load receives $\frac V2$, and afterwards the cable is empty. $\blacksquare$
. **Energinya.** Di beban $\frac{(V/2)^2}{Z_0}\cdot2T = \frac{V^2T}{2Z_0}$. Kapasitansi total kabel $\frac{T}{Z_0}$, jadi energi awalnya $\frac12\cdot\frac T{Z_0}V^2$, sama besar. Pemancar radar yang pertama memakai cara ini. ¦ **The energy.** In the load it is $\frac{(V/2)^2}{Z_0}\cdot2T = \frac{V^2T}{2Z_0}$. The total capacitance of the cable is $\frac{T}{Z_0}$, so the initial energy is $\frac12\cdot\frac T{Z_0}V^2$, the same. The first radar transmitters used this method.
}
{ **Mengukur dengan pantulan.** Sebuah via, yaitu lubang berlapis logam di papan rangkaian, berada di tengah jalur 50 Ω dan berperilaku seperti kapasitor kecil $C$ ke tanah. Sebuah langkah 1 V lewat. Buktikan bahwa luas lekukan tegangan yang dipantulkannya $-\frac{Z_0C}{2}$ V·s, secepat apa pun langkah itu naik. Lekukan yang terukur 5 mV·ns. Berapa $C$? ¦ **Measuring by reflection.** A via, a metal-plated hole in a circuit board, sits in the middle of a 50 Ω line and acts like a small capacitor $C$ to ground. A step of 1 V passes. Prove that the area of the voltage dip it reflects is $-\frac{Z_0C}{2}$ V·s, however fast the step rises. The measured dip is 5 mV·ns. What is $C$?
. **Di via.** $V = V_+ + V_-$. Arus yang datang terbagi ke kapasitor dan ke saluran sesudahnya: $\frac{V_+-V_-}{Z_0} = \frac{V}{Z_0} + C\dot V$. Jadi $V_- = -\frac{Z_0C}{2}\dot V$. ¦ **At the via.** $V = V_+ + V_-$. The arriving current splits between the capacitor and the line beyond it: $\frac{V_+-V_-}{Z_0} = \frac{V}{Z_0} + C\dot V$. So $V_- = -\frac{Z_0C}{2}\dot V$.
. **Luasnya.** Integralkan dari $V=0$ sampai $V = 1$ volt: $\int V_-dt = -\frac{Z_0C}{2}$. $\blacksquare$ ¦ **The area.** Integrate from $V=0$ to $V = 1$ volt: $\int V_-dt = -\frac{Z_0C}{2}$. $\blacksquare$
. **Hasil.** $C = \frac{2\cdot5\cdot10^{-12}}{50} = 0.2$ pF. Alatnya disebut reflektometer. Alat ini juga menemukan letak kabel yang putus, dari waktu pantulannya: jarak $= \frac{vt}{2}$. ¦ **Result.** $C = \frac{2\cdot5\cdot10^{-12}}{50} = 0.2$ pF. The instrument is called a time-domain reflectometer. It also finds where a cable is broken, from the time of the reflection: distance $= \frac{vt}{2}$.
}
{ **Syarat Heaviside.** Saluran yang nyata punya hambatan $R$ di konduktornya dan konduktansi $G$ di isolatornya, keduanya per meter. Buktikan bahwa sebuah pulsa mempertahankan bentuknya, dan hanya mengecil, kalau $\frac RL = \frac GC$. ¦ **Heaviside's condition.** A real line has a resistance $R$ in its conductors and a conductance $G$ in its insulator, both per metre. Prove that a pulse keeps its shape, and only shrinks, if $\frac RL = \frac GC$.
. **Persamaannya.** $\frac{\partial V}{\partial z} = -\left(L\frac\partial{\partial t} + R\right)I$ dan $\frac{\partial I}{\partial z} = -\left(C\frac\partial{\partial t} + G\right)V$. Dengan $\frac RL = \frac GC = a$ keduanya bergabung menjadi $\frac{\partial^2V}{\partial z^2} = LC\left(\frac\partial{\partial t} + a\right)^2V$. ¦ **The equations.** $\frac{\partial V}{\partial z} = -\left(L\frac\partial{\partial t} + R\right)I$ and $\frac{\partial I}{\partial z} = -\left(C\frac\partial{\partial t} + G\right)V$. With $\frac RL = \frac GC = a$ they combine into $\frac{\partial^2V}{\partial z^2} = LC\left(\frac\partial{\partial t} + a\right)^2V$.
. **Penyelesaiannya.** Tulis $V = e^{-at}W$. Maka $W$ memenuhi persamaan gelombang biasa, jadi bentuknya tetap. $\blacksquare$ ¦ **The solution.** Write $V = e^{-at}W$. Then $W$ satisfies the ordinary wave equation, so its shape is kept. $\blacksquare$
. **Dalam sejarah.** Di kabel telepon $\frac RL$ jauh lebih besar dari $\frac GC$. Heaviside menyarankan untuk **menambah** induktansi, dan sarannya mula-mula ditolak. Kemudian Pupin memasang kumparan secara berkala di sepanjang kabel, dan telepon jarak jauh menjadi mungkin. ¦ **In history.** In telephone cables $\frac RL$ is much larger than $\frac GC$. Heaviside advised **adding** inductance, and his advice was rejected at first. Later Pupin placed coils at regular distances along the cable, and long-distance telephony became possible.
}
? Sebuah ohmmeter dihubungkan ke kabel 50 Ω yang sangat panjang. Berapa nilai yang dirasakannya sebelum ada pantulan yang kembali? ¦ An ohmmeter is connected to a very long 50 Ω cable. What value does it feel before any reflection returns?
+ 50 Ω
- 0 Ω
- Tak hingga ¦ Infinite
- Bergantung pada panjang kabel ¦ It depends on the length of the cable
^ Energinya tidak menjadi panas, tetapi berjalan pergi di sepanjang kabel. ¦ The energy does not become heat, but travels away along the cable.
? Ujung sebuah saluran dihubung singkat. Berapa koefisien pantul tegangannya? ¦ The end of a line is shorted. What is its voltage reflection coefficient?
+ $-1$
- $+1$
- 0
- $-\frac12$
^ Di ujung yang dihubung singkat tegangannya harus nol, jadi $V_-=-V_+$. ¦ At a shorted end the voltage must be zero, so $V_-=-V_+$.
? Sebuah saluran punya $L = 250$ nH/m dan $C = 100$ pF/m. Berapa $Z_0$ dan laju gelombangnya? ¦ A line has $L = 250$ nH/m and $C = 100$ pF/m. What are its $Z_0$ and wave speed?
+ 50 Ω, $2\cdot10^8$ m/s
- 50 Ω, $3\cdot10^8$ m/s
- 2.5 kΩ, $2\cdot10^8$ m/s
- 0.02 Ω, $4\cdot10^{16}$ m/s
^ $Z_0=\sqrt{\frac LC}$ dan $v=\frac{1}{\sqrt{LC}}$. ¦ $Z_0=\sqrt{\frac LC}$ and $v=\frac{1}{\sqrt{LC}}$.
? Untuk susunan mana resistor seri di sumber cocok dipakai? ¦ For which arrangement is a series resistor at the source suitable?
+ Satu penerima di ujung saluran ¦ One receiver at the end of the line
- Banyak penerima di sepanjang saluran ¦ Many receivers along the line
- Beban yang dihubung singkat ¦ A shorted load
- Semua susunan ¦ Every arrangement
^ Penerima di tengah hanya melihat setengah tegangan sampai pantulannya kembali. ¦ A receiver in the middle sees only half the voltage until the reflection comes back.
? Sebuah jalur 10 cm di papan rangkaian punya $v = 1.5\cdot10^8$ m/s, dan sinyalnya naik dalam 5 ns. Apakah jalur ini perlu dianggap sebagai saluran transmisi? ¦ A 10 cm trace on a circuit board has $v = 1.5\cdot10^8$ m/s, and its signal rises in 5 ns. Must this trace be treated as a transmission line?
+ Tidak, sebab perjalanan bolak-baliknya hanya 1.3 ns ¦ No, because the round trip takes only 1.3 ns
- Ya, setiap jalur harus dianggap begitu ¦ Yes, every trace must be
- Ya, sebab frekuensinya di atas 1 MHz ¦ Yes, because the frequency is above 1 MHz
- Hanya kalau arusnya besar ¦ Only if the current is large
^ Pantulan-pantulannya sudah selesai selagi sinyalnya masih naik. ¦ The reflections are over while the signal is still rising.
? Beban sebuah saluran adalah induktor murni. Berapa tegangan beban tepat saat langkah tegangan tiba, dan berapa lama sesudahnya? ¦ The load of a line is a pure inductor. What is the load voltage just as a voltage step arrives, and what is it long afterwards?
+ $2V_+$, kemudian 0 ¦ $2V_+$, then 0
- 0, kemudian $2V_+$ ¦ 0, then $2V_+$
- Selalu $V_+$ ¦ Always $V_+$
- Selalu 0 ¦ It is always 0
^ Arus di induktor tidak bisa berubah mendadak, jadi mula-mula seperti ujung terbuka. Akhirnya induktor itu seperti hubung singkat. ¦ The current in an inductor cannot change suddenly, so at first it is like an open end. In the end the inductor is like a short.
`),

lesson('eg-tl-frekuensi', 'eg-saluran', 'Saluran di ranah frekuensi dan bagan Smith ¦ Lines in the frequency domain and the Smith chart', 'Bab ini menjelaskan bagaimana saluran transmisi mengubah impedansi sebuah beban pada satu frekuensi, dan bagaimana bagan Smith dipakai untuk mencocokkannya. ¦ This chapter explains how a transmission line changes the impedance of a load at a single frequency, and how the Smith chart is used to match it.', String.raw`
. Sebuah antena 100 Ω dihubungkan ke pemancar lewat kabel 50 Ω. Pemancar itu bisa merasakan 100 Ω, 25 Ω, atau bahkan sebuah induktor, bergantung pada panjang kabelnya. Untuk gelombang sinus pengaruh ini bisa dihitung dengan satu bilangan kompleks saja. ¦ A 100 Ω antenna is connected to a transmitter through a 50 Ω cable. The transmitter may feel 100 Ω, 25 Ω, or even an inductor, depending on the length of the cable. For a sine wave this effect can be computed with a single complex number.
# Impedansi yang berubah dengan jarak ¦ Impedance that changes with distance
. Seperti di [bab sebelumnya](#/physics/lessons/eg-tl-waktu), di saluran ada gelombang datang dan gelombang pantul. Pada satu frekuensi keduanya ditulis sebagai [fasor](#/circuits/lessons/fasor), dan $\beta = \frac{2\pi}{\lambda}$ adalah fase per meter. Untuk beban $Z_L$ yang kompleks koefisien pantulnya $\Gamma = \frac{Z_L-Z_0}{Z_L+Z_0}$. ¦ As in the [previous chapter](#/physics/lessons/eg-tl-waktu), the line carries an incident and a reflected wave. At a single frequency both are written as [phasors](#/circuits/lessons/fasor), and $\beta = \frac{2\pi}{\lambda}$ is the phase per metre. For a complex load $Z_L$ the reflection coefficient is $\Gamma = \frac{Z_L-Z_0}{Z_L+Z_0}$.
{! Beban $Z_L$ yang dilihat lewat saluran $Z_0$ sepanjang $\ell$ tampak sebagai $Z_{in} = Z_0\frac{Z_L + jZ_0\tan\beta\ell}{Z_0 + jZ_L\tan\beta\ell}$. ¦ A load $Z_L$ seen through a line $Z_0$ of length $\ell$ appears as $Z_{in} = Z_0\frac{Z_L + jZ_0\tan\beta\ell}{Z_0 + jZ_L\tan\beta\ell}$.
. **Asumsi:** salurannya tanpa rugi, dan semua besaran sudah berayun tetap dengan satu frekuensi. ¦ **Assumption:** the line has no loss, and everything has settled into oscillation at a single frequency.
. **Langkah 1: tegangan dan arus.** Pada jarak $\ell$ dari beban $V = V_+(e^{j\beta\ell} + \Gamma e^{-j\beta\ell})$ dan $I = \frac{V_+}{Z_0}(e^{j\beta\ell} - \Gamma e^{-j\beta\ell})$. ¦ **Step 1: voltage and current.** At distance $\ell$ from the load $V = V_+(e^{j\beta\ell} + \Gamma e^{-j\beta\ell})$ and $I = \frac{V_+}{Z_0}(e^{j\beta\ell} - \Gamma e^{-j\beta\ell})$.
. **Langkah 2: bagi.** Masukkan $\Gamma$, kalikan pembilang dan penyebut dengan $Z_L + Z_0$, dan kumpulkan $e^{j\beta\ell} \pm e^{-j\beta\ell}$ menjadi $2\cos\beta\ell$ dan $2j\sin\beta\ell$: $\frac{Z_{in}}{Z_0} = \frac{Z_L\cos\beta\ell + jZ_0\sin\beta\ell}{Z_0\cos\beta\ell + jZ_L\sin\beta\ell}$. Bagi dengan $\cos\beta\ell$. $\blacksquare$ ¦ **Step 2: divide.** Insert $\Gamma$, multiply top and bottom by $Z_L + Z_0$, and gather $e^{j\beta\ell} \pm e^{-j\beta\ell}$ into $2\cos\beta\ell$ and $2j\sin\beta\ell$: $\frac{Z_{in}}{Z_0} = \frac{Z_L\cos\beta\ell + jZ_0\sin\beta\ell}{Z_0\cos\beta\ell + jZ_L\sin\beta\ell}$. Divide by $\cos\beta\ell$. $\blacksquare$
. **Batas berlakunya:** kalau ada rugi, $j\beta$ diganti dengan $\alpha + j\beta$ dan $\tan$ menjadi $\tanh$. Kabel yang ruginya sangat besar tampak seperti $Z_0$, apa pun bebannya, sebab pantulannya habis sebelum kembali. ¦ **Where it stops:** with loss, $j\beta$ is replaced by $\alpha + j\beta$ and $\tan$ by $\tanh$. A cable with very large loss looks like $Z_0$ whatever its load, because the reflection dies out before it returns.
}
. Tiga kasus khusus sering dipakai: ¦ Three special cases are used often:
* $\ell = \frac\lambda2$: $Z_{in}=Z_L$, jadi impedansinya tidak berubah. ¦ $\ell = \frac\lambda2$: $Z_{in}=Z_L$, so the impedance is unchanged.
* $\ell = \frac\lambda4$: $Z_{in}=\frac{Z_0^2}{Z_L}$. Potongan ini disebut **trafo seperempat gelombang**. ¦ $\ell = \frac\lambda4$: $Z_{in}=\frac{Z_0^2}{Z_L}$. Such a piece is called a **quarter-wave transformer**.
* Ujungnya dihubung singkat: $Z_{in}=jZ_0\tan\beta\ell$. Dengan memilih panjangnya, kita mendapat induktor atau kapasitor dengan nilai yang diinginkan. ¦ A shorted end: $Z_{in}=jZ_0\tan\beta\ell$. By choosing the length we obtain an inductor or capacitor of any value we like.
: VSWR ¦ Voltage standing wave ratio :: perbandingan tegangan terbesar dan terkecil di sepanjang saluran, $\frac{1+|\Gamma|}{1-|\Gamma|}$. Nilai 1 berarti tidak ada pantulan. ¦ the ratio of the largest to the smallest voltage along the line (VSWR), $\frac{1+|\Gamma|}{1-|\Gamma|}$. A value of 1 means no reflection.
. Bagian daya yang sampai ke beban adalah $1 - |\Gamma|^2$. ¦ The share of the power that reaches the load is $1 - |\Gamma|^2$.
& eg-berdiri Besar tegangan dan arus di sepanjang saluran 50 Ω, dihitung dari beban di sebelah kiri. Geser hambatan bebannya: di 50 Ω kedua garisnya menjadi rata. ¦ The size of voltage and current along a 50 Ω line, counted from the load at the left. Move the load resistance: at 50 Ω both lines become flat.
# Bagan Smith ¦ The Smith chart
. Rumus $Z_{in}$ di atas tidak mudah dibayangkan. Untuk $\Gamma$ keadaannya jauh lebih sederhana: besarnya tetap di sepanjang saluran, dan hanya sudutnya yang berputar. Karena itu impedansi digambar di bidang $\Gamma$. ¦ The formula for $Z_{in}$ above is hard to picture. For $\Gamma$ things are much simpler: its size stays the same along the line, and only its angle turns. So impedances are drawn in the plane of $\Gamma$.
: Impedansi ternormalkan ¦ Normalised impedance :: $z = \frac{Z}{Z_0} = r + jx$, tanpa satuan. ¦ $z = \frac{Z}{Z_0} = r + jx$, without a unit.
: Bagan Smith ¦ Smith chart :: gambar bidang $\Gamma$ dengan garis-garis $r$ tetap dan $x$ tetap, sehingga $z$ dan $\Gamma$ bisa dibaca dari titik yang sama. ¦ a drawing of the plane of $\Gamma$ with the lines of constant $r$ and constant $x$, so that $z$ and $\Gamma$ can be read from the same point.
{! Hubungan $\Gamma = \frac{z-1}{z+1}$ memetakan semua $z$ dengan $r \ge 0$ ke dalam lingkaran berjari-jari 1. Garis $r$ tetap menjadi lingkaran berpusat di $\frac{r}{r+1}$ dengan jari-jari $\frac{1}{r+1}$. Bergeser sejauh $\ell$ menuju sumber berarti memutar $\Gamma$ searah jarum jam sebesar $2\beta\ell$. ¦ The relation $\Gamma = \frac{z-1}{z+1}$ maps every $z$ with $r \ge 0$ into the circle of radius 1. Lines of constant $r$ become circles centred at $\frac{r}{r+1}$ with radius $\frac{1}{r+1}$. Moving a distance $\ell$ towards the source means turning $\Gamma$ clockwise by $2\beta\ell$.
. **Asumsi:** $Z_0$ real, dan salurannya tanpa rugi. ¦ **Assumption:** $Z_0$ is real, and the line has no loss.
. **Langkah 1: lingkarannya.** Hitung jarak $\Gamma$ dari pusat itu: $\Gamma - \frac{r}{r+1} = \frac{(z-1)(r+1) - r(z+1)}{(z+1)(r+1)} = \frac{z - 2r - 1}{(z+1)(r+1)}$. ¦ **Step 1: the circles.** Compute the distance of $\Gamma$ from that centre: $\Gamma - \frac{r}{r+1} = \frac{(z-1)(r+1) - r(z+1)}{(z+1)(r+1)} = \frac{z - 2r - 1}{(z+1)(r+1)}$.
. **Langkah 2: besarnya.** Dengan $z = r + jx$ pembilangnya $-(r+1) + jx$, dan $z + 1 = (r+1) + jx$. Besar keduanya sama, jadi jaraknya selalu $\frac{1}{r+1}$. ¦ **Step 2: its size.** With $z = r + jx$ the numerator is $-(r+1) + jx$, and $z + 1 = (r+1) + jx$. These have the same size, so the distance is always $\frac{1}{r+1}$.
. **Langkah 3: putarannya.** Dari bukti pertama perbandingan gelombang pantul dan gelombang datang di jarak $\ell$ adalah $\Gamma e^{-2j\beta\ell}$. $\blacksquare$ ¦ **Step 3: the turning.** From the first proof the ratio of reflected to incident wave at distance $\ell$ is $\Gamma e^{-2j\beta\ell}$. $\blacksquare$
. **Artinya.** Satu putaran penuh sama dengan $\frac\lambda2$. Titik di seberang $z$ adalah $\frac1z$, jadi bagan yang sama juga dipakai untuk **admitansi** $y=\frac1z$. ¦ **What it means.** One full turn corresponds to $\frac\lambda2$. The point opposite $z$ is $\frac1z$, so the same chart also serves for the **admittance** $y=\frac1z$.
. **Batas berlakunya:** satu titik hanya berlaku untuk satu frekuensi. Beban yang nyata menggambar sebuah kurva kalau frekuensinya diubah, dan rancangan yang baik mengumpulkan seluruh kurva di dekat pusat. ¦ **Where it stops:** one point is valid for one frequency only. A real load draws a curve as the frequency changes, and a good design gathers the whole curve near the centre.
}
& eg-smith Beban $25 + j50$ Ω di saluran 50 Ω. Geser jaraknya: titiknya berputar di lingkaran dengan $|\Gamma|$ tetap, dan memotong lingkaran $r = 1$ dua kali di setiap putaran. ¦ A load of $25 + j50$ Ω on a 50 Ω line. Move the distance: the point turns on a circle of constant $|\Gamma|$, and crosses the circle $r = 1$ twice in every turn.
{= Sebuah beban $25 + j50$ Ω terpasang di saluran 50 Ω. Berapa $\Gamma$, VSWR, dan bagian daya yang sampai? ¦ A load of $25 + j50$ Ω is connected to a 50 Ω line. What are $\Gamma$, the VSWR, and the share of power delivered?
. **Koefisien pantulnya.** $z = 0.5 + j$, jadi $\Gamma = \frac{-0.5+j}{1.5+j} = 0.620\angle82.9°$. ¦ **The reflection coefficient.** $z = 0.5 + j$, so $\Gamma = \frac{-0.5+j}{1.5+j} = 0.620\angle82.9°$.
. **Hasilnya.** VSWR $= \frac{1.620}{0.380}=4.27$, dan dayanya $1 - 0.385 = 61.5\%$. ¦ **The results.** The VSWR is $\frac{1.620}{0.380}=4.27$, and the share of power is $1 - 0.385 = 61.5\%$.
}
: Pencocokan impedansi ¦ Impedance matching :: memasang rangkaian di antara beban dan saluran sehingga tidak ada pantulan ke sumber, $\Gamma=0$. ¦ placing a circuit between load and line so that nothing is reflected to the source, $\Gamma=0$.
{= Cocokkan beban tadi dengan satu trafo seperempat gelombang. Di mana letaknya, dan berapa impedansinya? ¦ Match the load above with one quarter-wave transformer. Where is it placed, and what is its impedance?
. **Cari tempat yang real.** Trafo ini hanya bisa mengubah hambatan menjadi hambatan. Bergeserlah dari beban sampai $\Gamma$ real dan positif: $\frac{82.9°}{720°}\lambda = 0.115\lambda$, sebab satu panjang gelombang memutar $\Gamma$ sebesar $720°$. Di sana $Z = 50\cdot4.27 = 213$ Ω. ¦ **Find a real place.** This transformer can only turn a resistance into a resistance. Move from the load until $\Gamma$ is real and positive: $\frac{82.9°}{720°}\lambda = 0.115\lambda$, because one wavelength turns $\Gamma$ by $720°$. There $Z = 50\cdot4.27 = 213$ Ω.
. **Trafonya.** Dari $\frac{Z_T^2}{213}=50$ didapat $Z_T = \sqrt{50\cdot213} = 103$ Ω, sepanjang $\frac\lambda4$. ¦ **The transformer.** From $\frac{Z_T^2}{213}=50$ we get $Z_T = \sqrt{50\cdot213} = 103$ Ω, with a length of $\frac\lambda4$.
}
# Ringkasan ¦ Summary
| Hasil ¦ Result | Rumus ¦ Formula |
| Impedansi lewat saluran ¦ Impedance through a line | $Z_0\frac{Z_L+jZ_0\tan\beta\ell}{Z_0+jZ_L\tan\beta\ell}$ |
| Trafo seperempat gelombang ¦ Quarter-wave transformer | $\frac{Z_0^2}{Z_L}$ |
| Saluran berujung singkat ¦ Shorted line | $jZ_0\tan\beta\ell$ |
| Perbandingan gelombang berdiri ¦ Standing wave ratio | $\frac{1+\lvert\Gamma\rvert}{1-\lvert\Gamma\rvert}$ |
| Daya yang sampai ¦ Power delivered | $1-\lvert\Gamma\rvert^2$ |
| Putaran di bagan Smith ¦ Turning on the Smith chart | $2\beta\ell$, satu putaran tiap $\frac\lambda2$ ¦ $2\beta\ell$, one turn every $\frac\lambda2$ |
# Tantangan ¦ Challenges
{ **Pencocokan dengan satu stub.** Stub adalah potongan saluran pendek yang dipasang di samping saluran utama. Cocokkan beban $25 + j50$ Ω ke saluran 50 Ω dengan satu stub 50 Ω berujung singkat yang dipasang **paralel**. Cari jarak $d$ dari beban dan panjang stub $\ell$ yang terpendek. ¦ **Matching with a single stub.** A stub is a short piece of line attached to the side of the main line. Match a load of $25 + j50$ Ω to a 50 Ω line with one shorted 50 Ω stub in **parallel**. Find the shortest distance $d$ from the load and stub length $\ell$.
. **Pakai admitansi.** Komponen paralel dijumlahkan sebagai admitansi. Untuk admitansi koefisiennya $\Gamma_y = -\Gamma = 0.620\angle{-97.1°}$. ¦ **Use admittance.** Parallel components add as admittances. For admittance the coefficient is $\Gamma_y = -\Gamma = 0.620\angle{-97.1°}$.
. **Letaknya.** Kita mencari tempat dengan $y = 1 + jb$. Di sana $\Gamma_y = \frac{-jb}{2+jb}$, jadi $|b| = \frac{2|\Gamma|}{\sqrt{1-|\Gamma|^2}} = 1.58$, pada sudut $\mp(90° + 38.3°)$. Dari $-97.1°$ searah jarum jam ke $-128.3°$ hanya $31.2°$, jadi $d = 0.0433\lambda$ dan $b = +1.58$. ¦ **Its place.** We look for a place with $y = 1 + jb$. There $\Gamma_y = \frac{-jb}{2+jb}$, so $|b| = \frac{2|\Gamma|}{\sqrt{1-|\Gamma|^2}} = 1.58$, at the angle $\mp(90° + 38.3°)$. From $-97.1°$ clockwise to $-128.3°$ is only $31.2°$, so $d = 0.0433\lambda$ and $b = +1.58$.
. **Panjang stubnya.** Stub harus memberi $-j1.58 = -j\cot\beta\ell$, jadi $\beta\ell = 32.3°$ dan $\ell = 0.0898\lambda$. ¦ **The length of the stub.** The stub must provide $-j1.58 = -j\cot\beta\ell$, so $\beta\ell = 32.3°$ and $\ell = 0.0898\lambda$.
. **Ukurannya.** Pada 2.4 GHz di papan rangkaian ($\lambda = 7$ cm) ini hanya 3 mm dan 6 mm jalur tembaga, tanpa komponen tambahan. ¦ **Its size.** At 2.4 GHz on a circuit board ($\lambda = 7$ cm) this is only 3 mm and 6 mm of copper trace, without any extra component.
}
{ **Mengapa 77 Ω?** Redaman kabel koaksial berisi udara karena hambatan konduktornya adalah $\alpha = \frac{R_s}{4\pi Z_0}\left(\frac1a + \frac1b\right)$, dengan $a$ dan $b$ jari-jari inti dan selubung dan $R_s$ [resistansi permukaan](#/physics/lessons/eg-rugi). Untuk $b$ yang tetap cari $Z_0$ yang membuat redamannya paling kecil. ¦ **Why 77 Ω?** The attenuation of an air-filled coaxial cable due to its conductors is $\alpha = \frac{R_s}{4\pi Z_0}\left(\frac1a + \frac1b\right)$, with $a$ and $b$ the radii of core and shield and $R_s$ the [surface resistance](#/physics/lessons/eg-rugi). For fixed $b$ find the $Z_0$ that makes the attenuation smallest.
. **Satu variabel.** Dengan $x = \frac ba$ berlaku $Z_0=60\ln x$ Ω dan $\alpha \propto \frac{1+x}{\ln x}$. ¦ **One variable.** With $x = \frac ba$ we have $Z_0=60\ln x$ Ω and $\alpha \propto \frac{1+x}{\ln x}$.
. **Minimumnya.** Turunannya nol kalau $\ln x = 1 + \frac1x$. Penyelesaian numeriknya $x = 3.59$, jadi $Z_0 = 60\ln3.59 = 76.7$ Ω. $\blacksquare$ ¦ **The minimum.** The derivative is zero when $\ln x = 1 + \frac1x$. Solved numerically $x = 3.59$, so $Z_0 = 60\ln3.59 = 76.7$ Ω. $\blacksquare$
. **Artinya.** Kabel televisi 75 Ω dipilih untuk rugi yang kecil. Kabel 50 Ω berada di antara nilai ini dan 30 Ω, yang membawa daya terbesar menurut [bab aliran energi](#/physics/lessons/eg-poynting). ¦ **What it means.** Television cable of 75 Ω was chosen for low loss. The 50 Ω cable lies between this value and 30 Ω, which carries the most power according to the [chapter on energy flow](#/physics/lessons/eg-poynting).
}
{ **Mengukur beban dari gelombang berdiri.** Di saluran 50 Ω terukur VSWR 3, dan minimum tegangan yang pertama berada $0.1\lambda$ dari beban. Berapa impedansi beban itu? ¦ **Finding a load from its standing wave.** On a 50 Ω line a VSWR of 3 is measured, and the first voltage minimum lies $0.1\lambda$ from the load. What is the impedance of the load?
. **Mulai dari minimum.** Di sana impedansinya real dan terkecil, $\frac{Z_0}{3}$. Untuk **kembali** ke beban sejauh $\beta d = 36°$ kita memakai rumus yang sama dengan $j$ diganti $-j$: ¦ **Start at the minimum.** There the impedance is real and smallest, $\frac{Z_0}{3}$. To go **back** to the load by $\beta d = 36°$ we use the same formula with $j$ replaced by $-j$:
= z_L = \frac{\frac13 - j\tan36°}{1 - j\frac13\tan36°} = 0.481 - j0.610
. **Hasil.** $Z_L = 24.1 - j30.5$ Ω. Sebelum ada alat ukur modern, insinyur menggeser sebuah probe di sepanjang celah saluran dan melakukan perhitungan ini. ¦ **Result.** $Z_L = 24.1 - j30.5$ Ω. Before modern instruments, engineers slid a probe along a slot in the line and did this calculation.
}
? Beban 100 Ω dilihat lewat saluran 50 Ω sepanjang $\frac\lambda4$. Berapa impedansi yang tampak? ¦ A 100 Ω load is seen through a 50 Ω line $\frac\lambda4$ long. What impedance appears?
+ 25 Ω
- 100 Ω
- 50 Ω
- 200 Ω
^ $\frac{Z_0^2}{Z_L}=\frac{50^2}{100}$ Ω. ¦ $\frac{Z_0^2}{Z_L}=\frac{50^2}{100}$ Ω.
? Apa arti titik pusat bagan Smith? ¦ What does the centre of the Smith chart mean?
+ Bebannya cocok dengan saluran ¦ The load is matched to the line
- Ujungnya dihubung singkat ¦ The end is shorted
- Ujungnya terbuka ¦ The end is open
- Bebannya reaktif murni ¦ The load is purely reactive
^ Di pusat $\Gamma = 0$, jadi tidak ada pantulan. ¦ At the centre $\Gamma = 0$, so nothing is reflected.
? Di mana letak beban yang reaktif murni di bagan Smith? ¦ Where do purely reactive loads lie on the Smith chart?
+ Di tepi lingkaran berjari-jari 1 ¦ On the edge of the circle of radius 1
- Di sumbu real ¦ On the real axis
- Di titik pusat ¦ At the centre
- Di luar bagan ¦ Outside the chart
^ Beban seperti itu tidak menyerap daya, jadi $|\Gamma| = 1$. ¦ Such a load absorbs no power, so $|\Gamma| = 1$.
? Sebuah beban punya $|\Gamma| = 0.1$. Berapa bagian daya yang dipantulkan? ¦ A load has $|\Gamma| = 0.1$. What share of the power is reflected?
+ 1%
- 10%
- 20%
- 0.1%
^ Bagiannya $|\Gamma|^2=0.01$. Dalam desibel ini disebut return loss 20 dB. ¦ The share is $|\Gamma|^2=0.01$. In decibels this is called a return loss of 20 dB.
? Seperti komponen apa saluran berujung singkat sepanjang $\frac\lambda8$? ¦ Which component is a shorted line $\frac\lambda8$ long like?
+ Induktor dengan impedansi $jZ_0$ ¦ An inductor of impedance $jZ_0$
- Kapasitor dengan impedansi $-jZ_0$ ¦ A capacitor of impedance $-jZ_0$
- Resistor sebesar $Z_0$ ¦ A resistor of $Z_0$
- Hubung singkat ¦ A short circuit
^ $\beta\ell=45°$ dan $\tan45° = 1$. ¦ Here $\beta\ell=45°$ and $\tan45° = 1$.
? Berapa jarak antara dua minimum tegangan yang bertetangga di sebuah saluran? ¦ What is the distance between two neighbouring voltage minima on a line?
+ $\frac\lambda2$
- $\lambda$
- $\frac\lambda4$
- Bergantung pada bebannya ¦ It depends on the load
^ $\Gamma e^{-2j\beta\ell}$ berputar penuh setiap $\frac\lambda2$. ¦ $\Gamma e^{-2j\beta\ell}$ makes a full turn every $\frac\lambda2$.
`),

lesson('eg-resonator', 'eg-saluran', 'Resonator dan kopling ¦ Resonators and coupling', 'Bab ini menjelaskan resonator, yaitu benda yang menyimpan energi yang berayun, dan bagaimana energi itu keluar masuk lewat sebuah saluran. ¦ This chapter explains resonators, objects that store oscillating energy, and how that energy gets in and out through a line.', String.raw`
. Pukul sebuah gelas anggur, dan ia berdenging di satu nada selama beberapa saat. Potong saluran transmisi dan buat gelombangnya memantul di kedua ujung, dan hal yang sama terjadi: energi terjebak hanya di frekuensi tertentu. Osilator, filter dan jam elektronik semuanya bergantung pada benda seperti ini. ¦ Tap a wine glass, and it rings at one note for a while. Cut a transmission line and let the wave reflect at both ends, and the same thing happens: energy is trapped at certain frequencies only. Oscillators, filters and electronic clocks all depend on objects like this.
: Resonator ¦ Resonator :: benda atau rangkaian yang energinya bisa berayun bolak-balik antara dua bentuk, misalnya listrik dan magnet, pada frekuensi yang tertentu. Setiap frekuensi dengan pola medannya disebut satu **mode**. ¦ an object or circuit whose energy can swing back and forth between two forms, for example electric and magnetic, at definite frequencies. Each frequency with its field pattern is called a **mode**.
# Q dari energi ¦ Q from energy
. Tidak ada resonator yang berayun selamanya. Seberapa lama ia bertahan dinyatakan oleh satu bilangan tanpa satuan. ¦ No resonator swings for ever. How long it lasts is expressed by one number without a unit.
: Faktor kualitas $Q$ ¦ Quality factor $Q$ :: $\omega$ kali energi yang tersimpan dibagi daya yang hilang. $W_e$ dan $W_m$ adalah energi listrik dan magnetnya, dan $P$ daya yang hilang. ¦ $\omega$ times the stored energy divided by the power lost. $W_e$ and $W_m$ are its electric and magnetic energies, and $P$ is the power lost.
= Q = \frac{\omega W}{P} = \frac{\omega\,(W_e + W_m)}{P}
{! Energi resonator yang dibiarkan bebas meluruh sebagai $W = W_0e^{-\omega_0t/Q}$, dan lebar setengah dayanya, kalau ia didorong dari luar, adalah $\Delta\omega = \frac{\omega_0}{Q}$. ¦ The energy of a resonator left to itself decays as $W = W_0e^{-\omega_0t/Q}$, and its half-power width, when it is driven from outside, is $\Delta\omega = \frac{\omega_0}{Q}$.
. **Asumsi:** ruginya kecil ($Q \gg 1$) dan sebanding dengan energinya, dan mode lain berada jauh dari $\omega_0$. ¦ **Assumption:** the loss is small ($Q \gg 1$) and proportional to the energy, and other modes lie far from $\omega_0$.
. **Langkah 1: peluruhannya.** Energi berkurang sebesar daya yang hilang: $\frac{dW}{dt} = -P = -\frac{\omega_0}{Q}W$. Penyelesaiannya eksponensial. Energi sebanding dengan kuadrat amplitudo $a$, jadi $a = a_0e^{j\omega_0t - \omega_0t/2Q}$. ¦ **Step 1: the decay.** Energy falls by the power lost: $\frac{dW}{dt} = -P = -\frac{\omega_0}{Q}W$. The solution is an exponential. Energy is proportional to the square of the amplitude $a$, so $a = a_0e^{j\omega_0t - \omega_0t/2Q}$.
. **Langkah 2: didorong dari luar.** Dengan dorongan $se^{j\omega t}$ persamaannya $\dot a = \left(j\omega_0 - \frac{\omega_0}{2Q}\right)a + se^{j\omega t}$. Keadaan tunaknya memenuhi $|a|^2 = \frac{|s|^2}{(\omega-\omega_0)^2 + (\omega_0/2Q)^2}$. ¦ **Step 2: driven from outside.** With a drive $se^{j\omega t}$ the equation is $\dot a = \left(j\omega_0 - \frac{\omega_0}{2Q}\right)a + se^{j\omega t}$. The steady state satisfies $|a|^2 = \frac{|s|^2}{(\omega-\omega_0)^2 + (\omega_0/2Q)^2}$.
. **Langkah 3: lebarnya.** Nilai ini turun menjadi setengah puncaknya di $\omega - \omega_0 = \pm\frac{\omega_0}{2Q}$, jadi lebar seluruhnya $\frac{\omega_0}Q$. $\blacksquare$ ¦ **Step 3: the width.** This falls to half its peak at $\omega - \omega_0 = \pm\frac{\omega_0}{2Q}$, so the full width is $\frac{\omega_0}Q$. $\blacksquare$
. **Artinya.** Resonator yang berdenging lama pasti berpita sempit. Kedua sifat itu dihubungkan oleh [transformasi Fourier](#/signals/lessons/transformasi-fourier), jadi tidak bisa diatur sendiri-sendiri. ¦ **What it means.** A resonator that rings for long must have a narrow band. The two properties are tied by the [Fourier transform](#/signals/lessons/transformasi-fourier), so they cannot be set separately.
. **Batas berlakunya:** $Q$ bukan sifat bendanya saja, tetapi sifat benda itu bersama semua yang tersambung padanya. Bagian berikutnya menghitung pengaruh sambungan itu. ¦ **Where it stops:** $Q$ is not a property of the object alone, but of the object together with everything connected to it. The next section computes the effect of that connection.
}
{= Sebuah kabel koaksial ($\varepsilon_r = 2.25$, rugi 0.2 dB/m di 1 GHz) dipotong sepanjang $\frac\lambda2$ dan dihubung singkat di kedua ujung. Berapa $Q$-nya? ¦ A coaxial cable ($\varepsilon_r = 2.25$, 0.2 dB/m of loss at 1 GHz) is cut to $\frac\lambda2$ and shorted at both ends. What is its $Q$?
. **Rumus umum.** Gelombang di dalamnya berjalan dengan laju $v$, dan dayanya meluruh sebagai $e^{-2\alpha z}$. Jadi $\frac{P}{W} = 2\alpha v$, dan $Q = \frac{\omega}{2\alpha v} = \frac{\beta}{2\alpha}$. ¦ **General formula.** The waves inside travel at speed $v$, and their power decays as $e^{-2\alpha z}$. So $\frac{P}{W} = 2\alpha v$, and $Q = \frac{\omega}{2\alpha v} = \frac{\beta}{2\alpha}$.
. **Hasil.** $\alpha = \frac{0.2}{8.686} = 0.0230$ Np/m dan $\beta = \frac{2\pi\cdot1.5}{0.3} = 31.4$ rad/m, jadi $Q = 683$. Di sini ujung singkatnya dianggap sempurna. ¦ **Result.** $\alpha = \frac{0.2}{8.686} = 0.0230$ Np/m and $\beta = \frac{2\pi\cdot1.5}{0.3} = 31.4$ rad/m, so $Q = 683$. Here the shorted ends are taken as perfect.
. **Pembanding.** Rangkaian kumparan dan kapasitor biasa di 1 GHz hanya mencapai $Q$ sekitar 50. ¦ **For comparison.** An ordinary circuit of coil and capacitor at 1 GHz reaches a $Q$ of only about 50.
}
# Kopling ¦ Coupling
. Untuk memakai sebuah resonator kita harus menghubungkannya ke saluran, misalnya lewat lubang atau kapasitor kecil. Lewat hubungan itu energi bisa masuk, tetapi juga bocor keluar. ¦ To use a resonator we must connect it to a line, for example through a hole or a small capacitor. Through that connection energy can enter, but it also leaks out.
: $Q_0$, $Q_e$ dan $Q_L$ ¦ The three values $Q_0$, $Q_e$ and $Q_L$ :: $Q_0$ dihitung dari rugi di dalam resonator, $Q_e$ dari kebocoran ke saluran, dan $Q_L$ dari keduanya bersama. Daya yang hilang dijumlahkan, jadi $\frac1{Q_L}=\frac1{Q_0}+\frac1{Q_e}$. ¦ $Q_0$ is computed from the loss inside the resonator, $Q_e$ from the leak into the line, and $Q_L$ from both together. The lost powers add, so $\frac1{Q_L}=\frac1{Q_0}+\frac1{Q_e}$.
: Koefisien kopling $\beta$ ¦ Coupling coefficient $\beta$ :: $\beta = \frac{Q_0}{Q_e}$. Kalau $\beta<1$ resonatornya terkopel kurang, dan kalau $\beta>1$ terkopel lebih. Jangan tertukar dengan tetapan fase, yang hurufnya sama. ¦ $\beta = \frac{Q_0}{Q_e}$. If $\beta<1$ the resonator is under-coupled, and if $\beta>1$ over-coupled. Do not confuse it with the phase constant, which has the same letter.
{! Resonator dengan $Q_0$ dan $Q_e$ memantulkan $\Gamma = \frac{\beta-1}{\beta+1}$ di resonansi, dengan $\beta = \frac{Q_0}{Q_e}$. Di $\beta = 1$ (**kopling kritis**) seluruh dayanya masuk. ¦ A resonator with $Q_0$ and $Q_e$ reflects $\Gamma = \frac{\beta-1}{\beta+1}$ at resonance, with $\beta = \frac{Q_0}{Q_e}$. At $\beta = 1$ (**critical coupling**) all of the power enters.
. **Asumsi:** hanya ada satu saluran, dan koplingnya lemah. Gelombang masuk $s_+$ dan keluar $s_-$ diberi ukuran sehingga $|s_\pm|^2$ adalah dayanya, dan $|a|^2$ adalah energi yang tersimpan. ¦ **Assumption:** there is only one line, and the coupling is weak. The incoming wave $s_+$ and outgoing wave $s_-$ are scaled so that $|s_\pm|^2$ is their power, and $|a|^2$ is the stored energy.
. **Langkah 1: kebocorannya.** Kalau tidak ada gelombang yang masuk, daya yang keluar $|s_-|^2 = \frac{\omega_0}{Q_e}|a|^2$, menurut arti $Q_e$. ¦ **Step 1: the leak.** When no wave comes in, the outgoing power is $|s_-|^2 = \frac{\omega_0}{Q_e}|a|^2$, by the meaning of $Q_e$.
. **Langkah 2: koplingnya sama ke dua arah.** Kalau waktu diputar balik, gelombang yang bocor menjadi gelombang yang masuk. Bersama kekekalan energi ini memaksa kopling masuknya sama besar: $\dot a = \left(j\omega_0 - \frac{\omega_0}{2Q_0} - \frac{\omega_0}{2Q_e}\right)a + \sqrt{\frac{\omega_0}{Q_e}}s_+$ dan $s_- = -s_+ + \sqrt{\frac{\omega_0}{Q_e}}a$. ¦ **Step 2: coupling is equal both ways.** If time is reversed, the leaking wave becomes an incoming one. With conservation of energy this forces an equal coupling inwards: $\dot a = \left(j\omega_0 - \frac{\omega_0}{2Q_0} - \frac{\omega_0}{2Q_e}\right)a + \sqrt{\frac{\omega_0}{Q_e}}s_+$ and $s_- = -s_+ + \sqrt{\frac{\omega_0}{Q_e}}a$.
. **Langkah 3: keadaan tunak di $\omega_0$.** $a = \frac{2\sqrt{\omega_0/Q_e}}{\omega_0(1/Q_0+1/Q_e)}s_+$, jadi $\Gamma=\frac{s_-}{s_+} = -1 + \frac{2/Q_e}{1/Q_0+1/Q_e} = \frac{\beta-1}{\beta+1}$. $\blacksquare$ ¦ **Step 3: the steady state at $\omega_0$.** $a = \frac{2\sqrt{\omega_0/Q_e}}{\omega_0(1/Q_0+1/Q_e)}s_+$, so $\Gamma=\frac{s_-}{s_+} = -1 + \frac{2/Q_e}{1/Q_0+1/Q_e} = \frac{\beta-1}{\beta+1}$. $\blacksquare$
. **Artinya.** Gelombang yang kembali adalah jumlah dua gelombang: pantulan langsung $-s_+$ dan kebocoran dari dalam. Fasenya berlawanan, dan di $\beta = 1$ besarnya sama, sehingga keduanya saling menghapus. ¦ **What it means.** The returning wave is the sum of two waves: the direct reflection $-s_+$ and the leak from inside. Their phases are opposite, and at $\beta = 1$ their sizes are equal, so they cancel.
. **Batas berlakunya:** dari $|\Gamma|$ saja $\beta$ dan $\frac1\beta$ tidak bisa dibedakan. Fasenya yang membedakan: di [bagan Smith](#/physics/lessons/eg-tl-frekuensi) kurva resonator yang terkopel lebih melingkari pusat. ¦ **Where it stops:** from $|\Gamma|$ alone $\beta$ and $\frac1\beta$ cannot be told apart. The phase tells them apart: on the [Smith chart](#/physics/lessons/eg-tl-frekuensi) the curve of an over-coupled resonator encircles the centre.
}
& eg-resonansi Daya yang dipantulkan dan energi yang tersimpan di sekitar resonansi. Geser koplingnya. ¦ The power reflected and the energy stored around resonance. Move the coupling.
{= Sebuah rongga 10 GHz memantulkan 4% daya di resonansi. Lebar setengah daya energinya 4 MHz, dan ia terkopel kurang. Berapa $Q_0$ dan $Q_e$? ¦ A 10 GHz cavity reflects 4% of the power at resonance. The half-power width of its energy is 4 MHz, and it is under-coupled. What are $Q_0$ and $Q_e$?
. **Koplingnya.** $\Gamma^2=0.04$, dan karena terkopel kurang $\Gamma = -0.2$. Jadi $\beta =\frac{1+\Gamma}{1-\Gamma}= \frac{0.8}{1.2} = 0.667$. ¦ **The coupling.** $\Gamma^2=0.04$, and since it is under-coupled $\Gamma = -0.2$. So $\beta =\frac{1+\Gamma}{1-\Gamma}= \frac{0.8}{1.2} = 0.667$.
. **Kedua nilai $Q$.** Lebar yang terukur memberi $Q_L = \frac{10\,000}{4} = 2500$. Dari $\frac{1}{Q_L} = \frac{1}{Q_0}(1+\beta)$ didapat $Q_0 = 4167$ dan $Q_e=\frac{Q_0}\beta = 6250$. ¦ **Both values of $Q$.** The measured width gives $Q_L = \frac{10\,000}{4} = 2500$. From $\frac{1}{Q_L} = \frac{1}{Q_0}(1+\beta)$ we get $Q_0 = 4167$ and $Q_e=\frac{Q_0}\beta = 6250$.
}
# Ringkasan ¦ Summary
| Besaran atau hasil ¦ Quantity or result | Rumus ¦ Formula |
| Faktor kualitas ¦ Quality factor | $Q=\frac{\omega W}P$ |
| Umur energi ¦ Lifetime of the energy | $\frac Q{\omega_0}$ |
| Lebar setengah daya ¦ Half-power width | $\Delta\omega=\frac{\omega_0}Q$ |
| $Q$ yang terukur ¦ The measured $Q$ | $\frac1{Q_L}=\frac1{Q_0}+\frac1{Q_e}$ |
| Pantulan di resonansi ¦ Reflection at resonance | $\Gamma=\frac{\beta-1}{\beta+1}$, $\beta=\frac{Q_0}{Q_e}$ |
| Resonator dari potongan saluran ¦ Resonator from a piece of line | $Q=\frac\beta{2\alpha}$, dengan $\beta$ tetapan fase ¦ $Q=\frac\beta{2\alpha}$, with $\beta$ the phase constant |
# Tantangan ¦ Challenges
{ **Energi terbanyak.** Rongga pada contoh di atas ($Q_0 = 4167$, 10 GHz) diberi 1 W. Kopling mana yang menyimpan energi terbanyak, dan berapa energinya? Berapa kali lebih besar daya yang beredar di dalam? ¦ **The most energy.** The cavity of the example above ($Q_0 = 4167$, 10 GHz) receives 1 W. Which coupling stores the most energy, and how much is it? How much larger is the power circulating inside?
. **Rumusnya.** Bagian daya yang masuk $1 - \Gamma^2 = \frac{4\beta}{(1+\beta)^2}$, dan semuanya menjadi panas di dalam. Jadi $W = \frac{Q_0}{\omega_0}\cdot\frac{4\beta}{(1+\beta)^2}P$, yang paling besar di $\beta = 1$. ¦ **The formula.** The share of power that enters is $1 - \Gamma^2 = \frac{4\beta}{(1+\beta)^2}$, and all of it turns into heat inside. So $W = \frac{Q_0}{\omega_0}\cdot\frac{4\beta}{(1+\beta)^2}P$, which is greatest at $\beta = 1$.
. **Hasil.** $W=\frac{4167}{2\pi\cdot10^{10}} = 66$ nJ. ¦ **Result.** The stored energy is $W=\frac{4167}{2\pi\cdot10^{10}} = 66$ nJ.
. **Daya di dalam.** Daya yang beredar kira-kira $Q$ kali lebih besar dari daya yang masuk. Akselerator partikel dan pemanas gelombang mikro memanfaatkan hal ini. ¦ **Power inside.** The circulating power is about $Q$ times larger than the power entering. Particle accelerators and microwave heaters make use of this.
}
{ **Dua resonator.** Dua resonator yang sama terkopel lemah: $\dot a_1 = j\omega_0a_1 + j\kappa a_2$ dan $\dot a_2 = j\omega_0a_2 + j\kappa a_1$, dengan $\kappa$ kuatnya kopling. Cari kedua frekuensi barunya, dan buktikan bahwa energi yang mulai di resonator 1 pindah seluruhnya ke resonator 2 dalam waktu $\frac{\pi}{2\kappa}$. ¦ **Two resonators.** Two identical resonators are weakly coupled: $\dot a_1 = j\omega_0a_1 + j\kappa a_2$ and $\dot a_2 = j\omega_0a_2 + j\kappa a_1$, with $\kappa$ the strength of the coupling. Find the two new frequencies, and prove that energy starting in resonator 1 moves entirely to resonator 2 in a time $\frac{\pi}{2\kappa}$.
. **Frekuensinya.** Jumlah dan selisihnya, $a_\pm = a_1 \pm a_2$, memenuhi $\dot a_\pm = j(\omega_0\pm\kappa)a_\pm$. Jadi frekuensinya $\omega_0 \pm \kappa$. ¦ **The frequencies.** The sum and difference, $a_\pm = a_1 \pm a_2$, satisfy $\dot a_\pm = j(\omega_0\pm\kappa)a_\pm$. So the frequencies are $\omega_0 \pm \kappa$.
. **Perpindahannya.** Mulai dari $a_1 = 1$ dan $a_2=0$ didapat $a_1 = e^{j\omega_0t}\cos\kappa t$ dan $a_2 = je^{j\omega_0t}\sin\kappa t$. Di $\kappa t=\frac\pi2$ seluruh energinya ada di resonator 2. $\blacksquare$ ¦ **The transfer.** Starting from $a_1 = 1$ and $a_2=0$ we get $a_1 = e^{j\omega_0t}\cos\kappa t$ and $a_2 = je^{j\omega_0t}\sin\kappa t$. At $\kappa t=\frac\pi2$ all of the energy is in resonator 2. $\blacksquare$
. **Di mana lagi.** Dua bandul yang terhubung pegas, filter gelombang mikro, serat optik yang berdekatan, dan dua atom yang berbagi elektron semuanya memenuhi persamaan ini. ¦ **Where else.** Two pendulums joined by a spring, microwave filters, neighbouring optical fibres, and two atoms sharing an electron all obey this equation.
}
{ **Resonator Fabry-Perot.** Dua cermin dengan $R = 0.999$ berjarak 10 cm, dan cahaya memantul bolak-balik di antaranya. Cari jarak antara dua resonansi, lebar garisnya, dan $Q$ di 1550 nm. ¦ **The Fabry–Perot resonator.** Two mirrors with $R = 0.999$ stand 10 cm apart, and light bounces between them. Find the spacing of the resonances, the linewidth, and the $Q$ at 1550 nm.
. **Jarak resonansinya.** Bolak-baliknya $2L$ harus kelipatan bulat dari $\lambda$, jadi jarak frekuensinya $\frac{c}{2L} = 1.5$ GHz. ¦ **The spacing.** The round trip $2L$ must be a whole multiple of $\lambda$, so the spacing in frequency is $\frac{c}{2L} = 1.5$ GHz.
. **Lebar garisnya.** Setiap bolak-balik energinya hilang $2(1-R) = 0.2\%$, jadi umurnya $\tau = \frac{2L/c}{0.002} = 334$ ns dan $\Delta f = \frac{1}{2\pi\tau} = 0.48$ MHz. ¦ **The linewidth.** Each round trip loses $2(1-R) = 0.2\%$ of the energy, so the lifetime is $\tau = \frac{2L/c}{0.002} = 334$ ns and $\Delta f = \frac{1}{2\pi\tau} = 0.48$ MHz.
. **Faktor kualitasnya.** $Q = \frac{193.4\ \text{THz}}{0.477\ \text{MHz}} = 4.1\cdot10^8$. Perbandingan jarak dan lebar garis, di sini 3140, disebut **finesse**. ¦ **The quality factor.** $Q = \frac{193.4\ \text{THz}}{0.477\ \text{MHz}} = 4.1\cdot10^8$. The ratio of spacing to linewidth, here 3140, is called the **finesse**.
}
? Sebuah resonator 1 GHz punya $Q = 1000$. Dalam berapa lama energinya turun menjadi $\frac1e$? ¦ A 1 GHz resonator has $Q = 1000$. How long does its energy take to fall to $\frac1e$?
+ 159 ns
- 1 µs
- 1 ns
- 318 ns
^ Umurnya $\frac{Q}{\omega}$. Amplitudonya membutuhkan waktu dua kali lebih lama. ¦ The lifetime is $\frac{Q}{\omega}$. The amplitude takes twice as long.
? Sebuah resonator punya $Q_0 = 3000$ dan $Q_e = 1500$. Berapa $Q_L$? ¦ A resonator has $Q_0 = 3000$ and $Q_e = 1500$. What is $Q_L$?
+ 1000
- 4500
- 2250
- 1500
^ Yang dijumlahkan adalah kebalikannya. ¦ It is the reciprocals that add.
? Sebuah resonator terkopel kritis. Berapa lebar pitanya dibandingkan resonator yang tidak tersambung? ¦ A resonator is critically coupled. How does its bandwidth compare with that of the unconnected resonator?
+ 2 kali ¦ 2 times
- Sama ¦ The same
- Setengah ¦ Half
- 4 kali ¦ 4 times
^ Di sini $Q_e=Q_0$, jadi $Q_L = \frac{Q_0}{2}$. ¦ Here $Q_e=Q_0$, so $Q_L = \frac{Q_0}{2}$.
? Pantulan sebuah resonator nol di resonansi. Ke mana perginya daya yang masuk? ¦ The reflection of a resonator is zero at resonance. Where does the incoming power go?
+ Menjadi panas di dalam resonator ¦ Into heat inside the resonator
- Terus menumpuk di dalam ¦ It keeps piling up inside
- Kembali ke sumber ¦ Back to the source
- Menghilang tanpa bekas ¦ It vanishes without trace
^ Ini keadaan tunak, jadi daya yang masuk sama dengan daya yang menjadi panas. ¦ This is a steady state, so the power entering equals the power turned into heat.
? Sebuah saluran $\frac\lambda2$ yang dihubung singkat di kedua ujungnya beresonansi di 1 GHz. Di mana resonansi berikutnya? ¦ A $\frac\lambda2$ line shorted at both ends resonates at 1 GHz. Where is the next resonance?
+ 2 GHz
- 3 GHz
- 1.5 GHz
- 4 GHz
^ Panjangnya harus kelipatan bulat dari $\frac\lambda2$. ¦ Its length must be a whole multiple of $\frac\lambda2$.
? Dua resonator 100 MHz yang terkopel punya dua frekuensi, 99 dan 101 MHz. Dalam berapa lama energinya pindah seluruhnya? ¦ Two coupled 100 MHz resonators have two frequencies, 99 and 101 MHz. How long does the energy take to move across completely?
+ 250 ns
- 500 ns
- 1 µs
- 10 ns
^ $\kappa = 2\pi\cdot1$ MHz, dan waktunya $\frac{\pi}{2\kappa}$. ¦ $\kappa = 2\pi\cdot1$ MHz, and the time is $\frac{\pi}{2\kappa}$.
`),

lesson('eg-pandu', 'eg-saluran', 'Pandu gelombang ¦ Waveguides', 'Bab ini menjelaskan bagaimana gelombang berjalan di dalam pipa logam kosong, dan mengapa ia hanya bisa lewat di atas frekuensi tertentu. ¦ This chapter explains how waves travel inside a hollow metal pipe, and why they can pass only above a certain frequency.', String.raw`
. Pada 10 GHz kabel koaksial menjadi panas, terutama di konduktor dalamnya yang tipis, dan isolatornya tidak tahan daya yang besar. Bagaimana kalau konduktor dalam itu dibuang, sehingga hanya tersisa pipa kosong? Masih adakah gelombang yang bisa lewat? ¦ At 10 GHz a coaxial cable gets hot, mainly in its thin inner conductor, and its insulator cannot stand large powers. What if we remove that inner conductor, so that only a hollow pipe is left? Can any wave still get through?
: Pandu gelombang ¦ Waveguide :: pipa logam, biasanya berpenampang persegi panjang, yang menuntun gelombang di dalamnya. Lebarnya $a$ (arah $x$) dan tingginya $b$ (arah $y$), dan gelombangnya berjalan ke arah $z$. ¦ a metal pipe, usually of rectangular cross-section, that guides waves inside it. Its width is $a$ (along $x$) and its height $b$ (along $y$), and the wave travels along $z$.
# Mode ¦ Modes
. Di dalam pipa medannya harus memenuhi syarat batas di keempat dinding. Hanya pola-pola tertentu yang bisa. ¦ Inside the pipe the field must satisfy the boundary conditions at all four walls. Only certain patterns can.
: Mode TE dan TM ¦ TE and TM modes :: pada mode TE (transverse electric) $E_z=0$, dan pada mode TM (transverse magnetic) $H_z=0$. Dua angka di belakangnya, misalnya TE₁₀, menghitung setengah gelombang di arah $x$ dan $y$. ¦ in a TE (transverse electric) mode $E_z=0$, and in a TM (transverse magnetic) mode $H_z=0$. The two numbers after it, for example TE₁₀, count the half waves along $x$ and $y$.
: Frekuensi potong ¦ Cutoff frequency :: frekuensi terendah yang bisa merambat dengan sebuah mode. ¦ the lowest frequency that can propagate in a given mode.
{! Pandu persegi panjang $a\times b$ punya mode TE dan TM dengan frekuensi potong $f_{mn} = \frac c2\sqrt{\left(\frac ma\right)^2 + \left(\frac nb\right)^2}$. Di atasnya $\beta = \frac{\omega}{c}\sqrt{1 - \frac{f_{mn}^2}{f^2}}$, dan di bawahnya gelombang tidak merambat. ¦ A rectangular guide $a\times b$ has TE and TM modes with cutoff frequency $f_{mn} = \frac c2\sqrt{\left(\frac ma\right)^2 + \left(\frac nb\right)^2}$. Above it $\beta = \frac{\omega}{c}\sqrt{1 - \frac{f_{mn}^2}{f^2}}$, and below it no wave propagates.
. **Asumsi:** dindingnya konduktor sempurna, isinya udara, dan penampangnya sama di seluruh panjangnya. Gelombangnya berubah sepanjang $z$ sebagai $e^{-j\beta z}$. ¦ **Assumption:** the walls are perfect conductors, the inside is air, and the cross-section is the same along the whole length. The wave varies along $z$ as $e^{-j\beta z}$.
. **Langkah 1: persamaan dan syarat batasnya.** Untuk TE berlaku $\left(\partial_x^2 + \partial_y^2 + \frac{\omega^2}{c^2} - \beta^2\right)H_z = 0$. Dinding menuntut $E_t = 0$, yang di sini berarti turunan $H_z$ tegak lurus dinding nol: $\frac{\partial H_z}{\partial n} = 0$. ¦ **Step 1: the equation and its boundary condition.** For TE we have $\left(\partial_x^2 + \partial_y^2 + \frac{\omega^2}{c^2} - \beta^2\right)H_z = 0$. The walls demand $E_t = 0$, which here means that the derivative of $H_z$ perpendicular to the wall is zero: $\frac{\partial H_z}{\partial n} = 0$.
. **Langkah 2: pisahkan variabelnya.** Yang memenuhi syarat di semua dinding adalah $H_z = H_0\cos\frac{m\pi x}{a}\cos\frac{n\pi y}{b}$. Masukkan ke persamaan: $\beta^2 = \frac{\omega^2}{c^2} - \left(\frac{m\pi}{a}\right)^2 - \left(\frac{n\pi}{b}\right)^2$. ¦ **Step 2: separate the variables.** What satisfies the condition at all walls is $H_z = H_0\cos\frac{m\pi x}{a}\cos\frac{n\pi y}{b}$. Put it into the equation: $\beta^2 = \frac{\omega^2}{c^2} - \left(\frac{m\pi}{a}\right)^2 - \left(\frac{n\pi}{b}\right)^2$.
. **Langkah 3: mode TM.** Di sini $E_z=0$ di dinding, jadi kosinus diganti dengan sinus, dan $m, n \ge 1$. Persamaan untuk $\beta$ sama. Nilainya nol tepat di $f_{mn}$, dan di bawahnya $\beta$ imajiner sehingga medannya meluruh. $\blacksquare$ ¦ **Step 3: TM modes.** Here $E_z=0$ at the walls, so the cosines become sines, and $m, n \ge 1$. The equation for $\beta$ is the same. It is zero exactly at $f_{mn}$, and below that $\beta$ is imaginary, so the field decays. $\blacksquare$
. **Mode terendah.** Kalau $a>b$, yang pertama hidup adalah TE₁₀. Medan listriknya tegak, besarnya berubah sebagai $\sin\frac{\pi x}{a}$ di arah lebar, dan $f_c = \frac{c}{2a}$. ¦ **The lowest mode.** If $a>b$, the first to live is TE₁₀. Its electric field is upright, its size varies as $\sin\frac{\pi x}{a}$ across the width, and $f_c = \frac{c}{2a}$.
. **Batas berlakunya:** hanya di antara frekuensi potong pertama dan kedua ada tepat satu mode. Di atasnya beberapa mode berjalan dengan kecepatan yang berbeda dan mengacaukan sinyal. Karena itu pandu gelombang selalu dipakai di jendela satu mode itu. ¦ **Where it stops:** only between the first and second cutoff is there exactly one mode. Above it several modes travel at different speeds and distort the signal. That is why waveguides are always used in that single-mode window.
}
{! Kecepatan fase dan kecepatan grup memenuhi $v_pv_g = c^2$, dan energinya berjalan dengan $v_g = c\sqrt{1 - \frac{f_c^2}{f^2}}$. ¦ The phase velocity and the group velocity satisfy $v_pv_g = c^2$, and the energy travels at $v_g = c\sqrt{1 - \frac{f_c^2}{f^2}}$.
. **Asumsi:** satu mode, dan sinyalnya berpita sempit. ¦ **Assumption:** a single mode, and a signal of narrow bandwidth.
. **Bukti.** Hasil di atas bisa ditulis $\omega^2 = \omega_c^2 + c^2\beta^2$. Bentuknya sama dengan hubungan di [plasma](#/physics/lessons/eg-rugi). Turunkan: $2\omega\,d\omega=2c^2\beta\,d\beta$, jadi $\frac\omega\beta\cdot\frac{d\omega}{d\beta}=c^2$. Dengan $v_p=\frac\omega\beta=\frac{c}{\sqrt{1-f_c^2/f^2}}$ rumus $v_g$ didapat. $\blacksquare$ ¦ **Proof.** The result above can be written $\omega^2 = \omega_c^2 + c^2\beta^2$. It has the same form as the relation in a [plasma](#/physics/lessons/eg-rugi). Differentiate: $2\omega\,d\omega=2c^2\beta\,d\beta$, so $\frac\omega\beta\cdot\frac{d\omega}{d\beta}=c^2$. With $v_p=\frac\omega\beta=\frac{c}{\sqrt{1-f_c^2/f^2}}$ the formula for $v_g$ follows. $\blacksquare$
. **Gambarannya.** TE₁₀ adalah jumlah dua gelombang bidang yang memantul zigzag di antara kedua dinding samping, dengan sudut $\cos\theta = \frac{f_c}{f}$ terhadap normal dinding. Keduanya berjalan dengan $c$, tetapi maju hanya dengan $c\sin\theta = v_g$. Tepat di frekuensi potong keduanya memantul tegak lurus dan tidak maju sama sekali. ¦ **The picture.** TE₁₀ is the sum of two plane waves zigzagging between the two side walls, at an angle $\cos\theta = \frac{f_c}{f}$ to the normal of the wall. Both travel at $c$, but move forwards only at $c\sin\theta = v_g$. Exactly at cutoff they bounce straight across and do not advance at all.
. **Batas berlakunya:** di dekat frekuensi potong $v_g$ berubah cepat dengan $f$, sehingga pulsa dengan pita lebar melebar di perjalanan. ¦ **Where it stops:** near cutoff $v_g$ changes rapidly with $f$, so pulses of wide bandwidth spread on the way.
}
& eg-mode Frekuensi terhadap $\beta$ untuk tiga mode pertama sebuah pandu setinggi $\frac a2$. Geser lebarnya $a$. ¦ Frequency against $\beta$ for the first three modes of a guide of height $\frac a2$. Move the width $a$.
: Panjang gelombang pandu $\lambda_g$ ¦ Guide wavelength $\lambda_g$ :: jarak antara dua puncak di sepanjang pandu, $\lambda_g=\frac{2\pi}\beta$. Nilainya selalu lebih panjang dari $\lambda_0$, panjang gelombang di ruang bebas. ¦ the distance between two crests along the guide, $\lambda_g=\frac{2\pi}\beta$. It is always longer than $\lambda_0$, the wavelength in free space.
{= Pandu standar WR-90 berukuran $22.86\times10.16$ mm. Berapa pita satu modenya, dan berapa $\lambda_g$ dan $v_g$ di 10 GHz? ¦ The standard guide WR-90 measures $22.86\times10.16$ mm. What is its single-mode band, and what are $\lambda_g$ and $v_g$ at 10 GHz?
. **Frekuensi potongnya.** TE₁₀ 6.56 GHz, TE₂₀ 13.1 GHz, dan TE₀₁ 14.8 GHz. Pita resminya 8.2 sampai 12.4 GHz, cukup jauh dari kedua tepi. ¦ **The cutoffs.** TE₁₀ 6.56 GHz, TE₂₀ 13.1 GHz, and TE₀₁ 14.8 GHz. The official band is 8.2 to 12.4 GHz, well clear of both edges.
. **Di 10 GHz.** $\sqrt{1 - 0.6557^2} = 0.755$, jadi $\lambda_g = \frac{29.98}{0.755} = 39.7$ mm dan $v_g = 0.755c$. ¦ **At 10 GHz.** $\sqrt{1 - 0.6557^2} = 0.755$, so $\lambda_g = \frac{29.98}{0.755} = 39.7$ mm and $v_g = 0.755c$.
}
{= Sebuah kotak logam punya lubang ventilasi $10\times10$ mm sedalam 30 mm. Berapa dB kebocoran 2.4 GHz diredam? ¦ A metal box has $10\times10$ mm ventilation holes 30 mm deep. By how many dB is a 2.4 GHz leak reduced?
. **Setiap lubang adalah pandu.** $f_c = 15$ GHz, jauh di atas 2.4 GHz, jadi medannya meluruh dengan $\alpha = \frac\pi a\sqrt{1 - \frac{f^2}{f_c^2}} = 310$ Np/m $= 2.69$ dB/mm. ¦ **Each hole is a waveguide.** $f_c = 15$ GHz, far above 2.4 GHz, so the field decays with $\alpha = \frac\pi a\sqrt{1 - \frac{f^2}{f_c^2}} = 310$ Np/m $= 2.69$ dB/mm.
. **Hasil.** Sepanjang 30 mm redamannya 81 dB, sedangkan udara tetap lewat dengan bebas. ¦ **Result.** Over 30 mm the attenuation is 81 dB, while air still passes freely.
}
# Ringkasan ¦ Summary
| Besaran atau hasil ¦ Quantity or result | Rumus ¦ Formula |
| Frekuensi potong ¦ Cutoff frequency | $f_{mn}=\frac c2\sqrt{\left(\frac ma\right)^2+\left(\frac nb\right)^2}$ |
| Mode terendah ¦ Lowest mode | TE₁₀, $f_c=\frac c{2a}$ ¦ TE₁₀ with $f_c=\frac c{2a}$ |
| Tetapan fase ¦ Phase constant | $\beta=\frac\omega c\sqrt{1-\frac{f_c^2}{f^2}}$ |
| Kecepatan energi ¦ Speed of the energy | $v_g=c\sqrt{1-\frac{f_c^2}{f^2}}$ |
| Hubungan kedua kecepatan ¦ Relation of the two velocities | $v_pv_g=c^2$ |
| Panjang gelombang pandu ¦ Guide wavelength | $\lambda_g=\frac{\lambda_0}{\sqrt{1-f_c^2/f^2}}$ |
# Tantangan ¦ Challenges
{ **Tidak ada TEM.** Buktikan bahwa pipa berongga, yang hanya punya satu konduktor, tidak bisa membawa gelombang TEM. ¦ **No TEM.** Prove that a hollow pipe, which has a single conductor, cannot carry a TEM wave.
. **Bukti.** Untuk TEM medan di setiap penampang bersifat elektrostatik: $\nabla_t^2\phi = 0$, dengan $\phi$ sama di seluruh dinding karena konduktornya hanya satu. Fungsi $\phi$ yang konstan memenuhi semua syarat ini. Menurut [keunikan](#/physics/lessons/eg-laplace) itulah satu-satunya, jadi $\vec E = 0$. $\blacksquare$ ¦ **Proof.** For TEM the field in each cross-section is electrostatic: $\nabla_t^2\phi = 0$, with $\phi$ equal over the whole wall because there is only one conductor. A constant $\phi$ satisfies all these conditions. By [uniqueness](#/physics/lessons/eg-laplace) it is the only one, so $\vec E = 0$. $\blacksquare$
. **Dengan dua konduktor.** Dua konduktor yang terpisah boleh punya $\phi$ yang berbeda. Karena itu kabel koaksial bekerja sampai arus searah, dan pipa tidak. ¦ **With two conductors.** Two separate conductors may have different $\phi$. That is why coaxial cable works down to direct current, and a pipe does not.
}
{ **Daya terbesar.** Berapa daya terbesar yang bisa dibawa WR-90 di 10 GHz sebelum udaranya jebol pada 3 MV/m? Daya rata-rata TE₁₀ adalah $P = \frac{E_0^2ab}{4\eta_{TE}}$ dengan $\eta_{TE} = \frac{\eta_0}{\sqrt{1-f_c^2/f^2}}$. Turunkan juga faktor 4 di rumus itu. ¦ **The greatest power.** What is the greatest power WR-90 can carry at 10 GHz before its air breaks down at 3 MV/m? The average power of TE₁₀ is $P = \frac{E_0^2ab}{4\eta_{TE}}$ with $\eta_{TE} = \frac{\eta_0}{\sqrt{1-f_c^2/f^2}}$. Derive the factor 4 in that formula too.
. **Faktor 4.** Daya rata-rata per luas adalah $\frac{E_0^2\sin^2(\pi x/a)}{2\eta_{TE}}$, dengan satu $\frac12$ dari rata-rata waktu. Rata-rata $\sin^2$ di sepanjang $x$ memberi $\frac12$ yang kedua. $\blacksquare$ ¦ **The factor 4.** The average power per area is $\frac{E_0^2\sin^2(\pi x/a)}{2\eta_{TE}}$, with one $\frac12$ from averaging over time. Averaging $\sin^2$ over $x$ gives the second $\frac12$. $\blacksquare$
. **Hasil.** $\eta_{TE} = 499$ Ω, jadi $P = \frac{9\cdot10^{12}\cdot2.32\cdot10^{-4}}{4\cdot499} = 1.05$ MW, lewat pipa selebar jempol. ¦ **Result.** $\eta_{TE} = 499$ Ω, so $P = \frac{9\cdot10^{12}\cdot2.32\cdot10^{-4}}{4\cdot499} = 1.05$ MW, through a pipe as wide as a thumb.
}
{ **Waktu tiba yang berbeda.** Sebuah pulsa berisi frekuensi 8 dan 12 GHz masuk ke WR-90 sepanjang 10 m. Berapa selisih waktu tiba kedua frekuensi itu? ¦ **Different arrival times.** A pulse containing the frequencies 8 and 12 GHz enters 10 m of WR-90. What is the difference in arrival time of the two frequencies?
. **Hasil.** Waktu tempuhnya $t =\frac L{v_g}= \frac{L}{c\sqrt{1-f_c^2/f^2}}$, yaitu 58.2 ns dan 39.8 ns. Selisihnya 18.4 ns, dan frekuensi yang tinggi tiba lebih dulu. ¦ **Result.** The travel time is $t =\frac L{v_g}= \frac{L}{c\sqrt{1-f_c^2/f^2}}$, that is, 58.2 ns and 39.8 ns. The difference is 18.4 ns, and the higher frequency arrives first.
. **Pembanding.** Di kabel koaksial yang ideal semua frekuensi berjalan sama cepat, jadi masalah ini tidak ada. ¦ **For comparison.** In an ideal coaxial cable all frequencies travel equally fast, so this problem does not exist.
}
? Sebuah pandu gelombang punya lebar $a = 5$ cm. Berapa frekuensi potong TE₁₀? ¦ A waveguide has width $a = 5$ cm. What is the cutoff frequency of TE₁₀?
+ 3 GHz
- 6 GHz
- 1.5 GHz
- 30 GHz
^ Pakai $f_c=\frac{c}{2a}$. ¦ Use $f_c=\frac{c}{2a}$.
? Mengapa biasanya dipilih $b \approx \frac a2$? ¦ Why is $b \approx \frac a2$ usually chosen?
+ Daya terbesar tanpa mempersempit pita satu mode ¦ The most power without narrowing the single-mode band
- Supaya gelombang TEM bisa lewat ¦ So that TEM waves can pass
- Supaya frekuensi potong TE₁₀ turun ¦ To lower the cutoff of TE₁₀
- Supaya pipanya lebih mudah dibuat ¦ Because the pipe is easier to make
^ Untuk $b < \frac a2$ mode yang kedua tetap TE₂₀, jadi pitanya tidak bertambah lebar tetapi dayanya berkurang. ¦ For $b < \frac a2$ the second mode is still TE₂₀, so the band does not get wider but the power falls.
? Frekuensinya mendekati frekuensi potong dari atas. Apa yang terjadi dengan $v_p$ dan $v_g$? ¦ The frequency approaches cutoff from above. What happens to $v_p$ and $v_g$?
+ $v_p \to \infty$, $v_g \to 0$
- $v_p \to 0$, $v_g \to \infty$
- Keduanya $\to c$ ¦ Both $\to c$
- Keduanya $\to 0$ ¦ Both $\to 0$
^ Hasil kalinya selalu $c^2$. ¦ Their product is always $c^2$.
? Sebuah pandu dipakai di $f = 2f_c$. Berapa kali $\lambda_0$ panjang gelombang $\lambda_g$? ¦ A guide is used at $f = 2f_c$. How many times $\lambda_0$ is the wavelength $\lambda_g$?
+ 1.15 kali ¦ 1.15 times
- 0.87 kali ¦ 0.87 times
- 2 kali ¦ 2 times
- Sama ¦ The same
^ Perbandingannya $\frac{1}{\sqrt{1-1/4}}$. ¦ The ratio is $\frac{1}{\sqrt{1-1/4}}$.
? Sebuah pandu diisi dielektrik dengan $\varepsilon_r = 4$. Menjadi berapa kali frekuensi potongnya? ¦ A guide is filled with a dielectric of $\varepsilon_r = 4$. By what factor does its cutoff frequency change?
+ $\frac12$ kali ¦ $\frac12$ times
- $\frac14$ kali ¦ $\frac14$ times
- 2 kali ¦ 2 times
- Tetap ¦ Unchanged
^ Laju cahaya di dalamnya menjadi $\frac c2$. ¦ The speed of light inside becomes $\frac c2$.
? Apa yang benar tentang mode TM₁₀ di pandu persegi panjang? ¦ What is true of the mode TM₁₀ in a rectangular guide?
+ Mode itu tidak ada ¦ It does not exist
- Mode itu yang terendah ¦ It is the lowest mode
- Mode itu sama dengan TE₁₀ ¦ It equals TE₁₀
- Mode itu hanya ada kalau $a = b$ ¦ It exists only if $a = b$
^ Dengan $n=0$ sinusnya nol di mana-mana, jadi tidak ada medan yang tersisa. ¦ With $n=0$ the sine is zero everywhere, so no field is left.
`),

lesson('eg-rongga', 'eg-saluran', 'Rongga resonansi ¦ Cavity resonators', 'Bab ini menutup pandu gelombang di kedua ujungnya, menghitung banyaknya mode di dalam kotak, dan menunjukkan bagaimana hitungan itu sampai pada radiasi benda hitam. ¦ This chapter closes a waveguide at both ends, counts the modes in a box, and shows how that count leads to black-body radiation.', String.raw`
. Kotak logam yang tertutup hanya bisa berayun di frekuensi tertentu, seperti pipa organ. Di oven gelombang mikro hal ini mengganggu, karena makanan menjadi panas tidak merata. Di akselerator partikel inilah inti alatnya. Bagi Planck, hitungan frekuensi-frekuensi itu menjadi awal mekanika kuantum. ¦ A closed metal box can oscillate only at certain frequencies, like an organ pipe. In a microwave oven this is a nuisance, because food heats unevenly. In a particle accelerator it is the heart of the machine. For Planck, counting those frequencies was the beginning of quantum mechanics.
: Rongga resonansi ¦ Cavity resonator :: ruang kosong yang seluruhnya dikelilingi logam, tempat gelombang memantul dan membentuk gelombang berdiri. Rongga adalah [resonator](#/physics/lessons/eg-resonator) dengan sangat banyak mode. ¦ an empty space wholly surrounded by metal, in which waves reflect and form standing waves. A cavity is a [resonator](#/physics/lessons/eg-resonator) with very many modes.
# Frekuensi dan jumlahnya ¦ Frequencies and how many
{! Kotak $a\times b\times d$ bervolume $V$ beresonansi di $f_{mnp} = \frac c2\sqrt{\left(\frac ma\right)^2 + \left(\frac nb\right)^2 + \left(\frac pd\right)^2}$, dan banyaknya mode di bawah $f$ mendekati $N(f) = \frac{8\pi Vf^3}{3c^3}$. ¦ A box $a\times b\times d$ of volume $V$ resonates at $f_{mnp} = \frac c2\sqrt{\left(\frac ma\right)^2 + \left(\frac nb\right)^2 + \left(\frac pd\right)^2}$, and the number of modes below $f$ approaches $N(f) = \frac{8\pi Vf^3}{3c^3}$.
. **Asumsi:** dindingnya sempurna. Untuk hitungan jumlahnya, ukuran kotak jauh lebih besar dari $\lambda$. ¦ **Assumption:** perfect walls. For the count, the box is much larger than $\lambda$.
. **Langkah 1: tutup pandunya.** Pasang dinding di $z = 0$ dan $z=d$. Gelombang yang maju dan yang mundur harus membentuk gelombang berdiri dengan simpul di kedua dinding, jadi $\beta d = p\pi$. Masukkan ke $\beta^2 = \frac{\omega^2}{c^2} - \left(\frac{m\pi}a\right)^2-\left(\frac{n\pi}b\right)^2$ dari [bab pandu gelombang](#/physics/lessons/eg-pandu), dan $f_{mnp}$ didapat. ¦ **Step 1: close the guide.** Put walls at $z = 0$ and $z=d$. The forward and backward waves must form a standing wave with nodes at both walls, so $\beta d = p\pi$. Put this into $\beta^2 = \frac{\omega^2}{c^2} - \left(\frac{m\pi}a\right)^2-\left(\frac{n\pi}b\right)^2$ from the [chapter on waveguides](#/physics/lessons/eg-pandu), and $f_{mnp}$ follows.
. **Langkah 2: gambarkan sebagai titik.** Titik-titik $\left(\frac ma, \frac nb, \frac pd\right)$ membentuk kisi dengan satu titik per volume $\frac1V$. Yang memenuhi $f_{mnp} < f$ berada di seperdelapan bola berjari-jari $\frac{2f}{c}$. ¦ **Step 2: picture them as points.** The points $\left(\frac ma, \frac nb, \frac pd\right)$ form a lattice with one point per volume $\frac1V$. Those with $f_{mnp} < f$ lie in an eighth of a ball of radius $\frac{2f}{c}$.
. **Langkah 3: hitung.** Banyaknya $\frac18\cdot\frac43\pi\left(\frac{2f}{c}\right)^3V$, dikali dua karena setiap titik mewakili satu mode TE dan satu mode TM. $\blacksquare$ ¦ **Step 3: count.** Their number is $\frac18\cdot\frac43\pi\left(\frac{2f}{c}\right)^3V$, times two because each point stands for one TE and one TM mode. $\blacksquare$
. **Artinya.** Banyaknya mode per frekuensi, disebut **kerapatan mode**, adalah $\frac{dN}{df} = \frac{8\pi Vf^2}{c^3}$. Hitungan yang sama memberi banyaknya keadaan foton, dan dengan energi sebagai pengganti $f$ juga keadaan elektron di logam. ¦ **What it means.** The number of modes per frequency, called the **density of modes**, is $\frac{dN}{df} = \frac{8\pi Vf^2}{c^3}$. The same count gives the number of photon states, and with energy in place of $f$ also the electron states in a metal.
. **Batas berlakunya:** beberapa mode pertama harus dihitung satu per satu. Hanya jumlah rata-ratanya di frekuensi tinggi yang tidak bergantung pada bentuk kotak. ¦ **Where it stops:** the first few modes must be counted one by one. Only the average number at high frequency does not depend on the shape of the box.
}
& eg-hitung Banyaknya mode kotak $1 : 0.8 : b$ terhadap frekuensi, dibandingkan dengan rumus $\frac{8\pi Vf^3}{3c^3}$. ¦ The number of modes of a $1 : 0.8 : b$ box against frequency, compared with the formula $\frac{8\pi Vf^3}{3c^3}$.
{= Sebuah oven gelombang mikro berukuran $33\times33\times20$ cm. Berapa mode ada di $2.45 \pm 0.05$ GHz? Mengapa ada piring yang berputar? ¦ A microwave oven measures $33\times33\times20$ cm. How many modes lie in $2.45 \pm 0.05$ GHz? Why does it have a turntable?
. **Banyaknya.** Volumenya 0.0218 m³ dan lebar pitanya $10^8$ Hz, jadi $\frac{8\pi\cdot0.0218\cdot(2.45\cdot10^9)^2}{c^3}\cdot10^8 \approx 12$ mode. ¦ **Their number.** The volume is 0.0218 m³ and the bandwidth $10^8$ Hz, so $\frac{8\pi\cdot0.0218\cdot(2.45\cdot10^9)^2}{c^3}\cdot10^8 \approx 12$ modes.
. **Piringnya.** Hanya beberapa mode yang benar-benar hidup. Setiap mode punya simpul yang dingin setiap $\frac\lambda2 = 6$ cm, dan piring itu membawa makanan melewati simpul-simpulnya. ¦ **The turntable.** Only a few of the modes are really excited. Each has cold nodes every $\frac\lambda2 = 6$ cm, and the turntable carries the food through them.
}
# Q dari dinding ¦ Q from the walls
. Dinding yang nyata punya resistansi permukaan $R_s$, jadi arus di dalamnya menghasilkan panas. Dengan rumus rugi dari [bab media rugi-rugi](#/physics/lessons/eg-rugi) kita bisa menghitung $Q$ sebuah rongga dengan tepat. ¦ Real walls have a surface resistance $R_s$, so the current in them produces heat. With the loss formula of the [chapter on lossy media](#/physics/lessons/eg-rugi) we can compute the $Q$ of a cavity exactly.
{! Mode TE₁₀₁ di kubus logam bersisi $a$ punya $Q = \frac{\sqrt2\pi}{6}\cdot\frac{\eta_0}{R_s} = 0.740\frac{\eta_0}{R_s}$. ¦ The TE₁₀₁ mode of a metal cube of side $a$ has $Q = \frac{\sqrt2\pi}{6}\cdot\frac{\eta_0}{R_s} = 0.740\frac{\eta_0}{R_s}$.
. **Asumsi:** ruginya kecil. Karena itu dayanya boleh dihitung sebagai $\frac12R_s|H_t|^2$ per luas dengan medan dari kotak yang sempurna. ¦ **Assumption:** the loss is small. So the power may be computed as $\frac12R_s|H_t|^2$ per area with the fields of a perfect box.
. **Langkah 1: medannya.** $E_y = E_0\sin\frac{\pi x}{a}\sin\frac{\pi z}{a}$. Hukum Faraday memberi $H_x$ dan $H_z$, berbentuk $\sin\frac{\pi x}{a}\cos\frac{\pi z}{a}$ dan $\cos\frac{\pi x}{a}\sin\frac{\pi z}{a}$, dengan amplitudo $H_1 = \frac{E_0\pi}{\omega\mu_0a} = \frac{E_0}{\sqrt2\eta_0}$. Langkah terakhir memakai $\frac{\omega}{c} = \frac{\sqrt2\pi}{a}$. ¦ **Step 1: the fields.** $E_y = E_0\sin\frac{\pi x}{a}\sin\frac{\pi z}{a}$. Faraday's law gives $H_x$ and $H_z$, shaped like $\sin\frac{\pi x}{a}\cos\frac{\pi z}{a}$ and $\cos\frac{\pi x}{a}\sin\frac{\pi z}{a}$, with amplitude $H_1 = \frac{E_0\pi}{\omega\mu_0a} = \frac{E_0}{\sqrt2\eta_0}$. The last step uses $\frac{\omega}{c} = \frac{\sqrt2\pi}{a}$.
. **Langkah 2: energinya.** Saat medan listriknya paling besar semua energinya listrik: $W = \frac{\varepsilon_0}{2}E_0^2\cdot\frac{a^3}{4}$. Faktor $\frac14$ berasal dari rata-rata kedua $\sin^2$. ¦ **Step 2: the energy.** When the electric field is greatest all of the energy is electric: $W = \frac{\varepsilon_0}{2}E_0^2\cdot\frac{a^3}{4}$. The factor $\frac14$ comes from averaging the two $\sin^2$.
. **Langkah 3: empat dinding tegak.** Medan sejajarnya $H_1\sin$, dengan rata-rata kuadrat $\frac12$. Jumlahnya $4\cdot\frac{a^2}{2}H_1^2$. ¦ **Step 3: the four upright walls.** The tangential field is $H_1\sin$, with mean square $\frac12$. Their total is $4\cdot\frac{a^2}{2}H_1^2$.
. **Langkah 4: lantai dan langit-langit.** Rata-rata $H_x^2 + H_z^2$ adalah $\left(\frac14+\frac14\right)H_1^2$, jadi jumlahnya $2\cdot\frac{a^2}{2}H_1^2$. Seluruhnya $P = \frac{R_s}{2}\cdot3a^2H_1^2 = \frac{3R_sa^2E_0^2}{4\eta_0^2}$. ¦ **Step 4: floor and ceiling.** The average of $H_x^2 + H_z^2$ is $\left(\frac14+\frac14\right)H_1^2$, so their total is $2\cdot\frac{a^2}{2}H_1^2$. Altogether $P = \frac{R_s}{2}\cdot3a^2H_1^2 = \frac{3R_sa^2E_0^2}{4\eta_0^2}$.
. **Langkah 5: bagi.** Dengan $\omega=\frac{\sqrt2\pi c}a$ dan $c\varepsilon_0\eta_0=1$: ¦ **Step 5: divide.** With $\omega=\frac{\sqrt2\pi c}a$ and $c\varepsilon_0\eta_0=1$:
= Q = \frac{\omega W}{P} = \frac{\sqrt2\pi c}{a}\cdot\frac{\varepsilon_0a^3}{8}\cdot\frac{4\eta_0^2}{3R_sa^2} = \frac{\sqrt2\pi}{6}\frac{\eta_0}{R_s} \qquad\blacksquare
. **Artinya.** Energi tersimpan di seluruh volume, sedangkan ruginya hanya di kulit dinding setebal $\delta$. Secara umum $Q$ kira-kira sebesar volume dibagi (luas dinding kali $\delta$). ¦ **What it means.** Energy is stored in the whole volume, while the loss is only in the skin of the walls, $\delta$ thick. In general $Q$ is roughly the volume divided by (wall area times $\delta$).
. **Batas berlakunya:** dinding yang kasar, dengan tonjolan setinggi $\delta$ (sekitar 1 µm), menurunkan $Q$ sampai setengahnya. Karena itu rongga yang baik dipoles. ¦ **Where it stops:** rough walls, with bumps as high as $\delta$ (about 1 µm), lower $Q$ by up to a half. That is why good cavities are polished.
}
{= Berapa frekuensi dan $Q$ sebuah kubus tembaga bersisi 3 cm? ¦ What are the frequency and $Q$ of a copper cube with 3 cm sides?
. **Frekuensinya.** $f = \frac{c}{\sqrt2a} = 7.07$ GHz. ¦ **The frequency.** For TE₁₀₁ it is $f = \frac{c}{\sqrt2a} = 7.07$ GHz.
. **Faktor kualitasnya.** $R_s = \sqrt{\frac{\pi f\mu_0}{\sigma}} = 21.6$ mΩ, jadi $Q = 12\,900$. ¦ **The quality factor.** $R_s = \sqrt{\frac{\pi f\mu_0}{\sigma}} = 21.6$ mΩ, so $Q = 12\,900$.
. **Pembanding.** Rongga niobium superkonduktor di akselerator mencapai $10^{10}$ dan berdering sekitar satu detik. ¦ **For comparison.** Superconducting niobium cavities in accelerators reach $10^{10}$ and ring for about a second.
}
# Ringkasan ¦ Summary
| Hasil ¦ Result | Rumus ¦ Formula |
| Frekuensi resonansi ¦ Resonant frequencies | $f_{mnp}=\frac c2\sqrt{\left(\frac ma\right)^2+\left(\frac nb\right)^2+\left(\frac pd\right)^2}$ |
| Banyaknya mode di bawah $f$ ¦ Number of modes below $f$ | $\frac{8\pi Vf^3}{3c^3}$ |
| Kerapatan mode ¦ Density of modes | $\frac{8\pi Vf^2}{c^3}$ |
| Kubus dengan TE₁₀₁ ¦ A cube in TE₁₀₁ | $f=\frac c{\sqrt2a}$, $Q=0.740\frac{\eta_0}{R_s}$ ¦ $f=\frac c{\sqrt2a}$ and $Q=0.740\frac{\eta_0}{R_s}$ |
# Tantangan ¦ Challenges
{ **Menuju Planck.** Menurut fisika klasik setiap mode di kotak bersuhu $T$ punya energi rata-rata $k_BT$, dengan $k_B$ tetapan Boltzmann. Hitung energi per volume per frekuensi. Apa yang salah, dan apa yang diubah Planck? ¦ **Towards Planck.** In classical physics every mode in a box at temperature $T$ has an average energy $k_BT$, with $k_B$ Boltzmann's constant. Find the energy per volume per frequency. What goes wrong, and what did Planck change?
. **Hasil klasik.** Kerapatan mode per volume kali $k_BT$ adalah $u(f) = \frac{8\pi f^2}{c^3}k_BT$. Jumlahnya untuk semua frekuensi tak hingga, jadi setiap oven yang panas akan memancarkan sinar X. ¦ **The classical result.** The density of modes per volume times $k_BT$ is $u(f) = \frac{8\pi f^2}{c^3}k_BT$. Its sum over all frequencies is infinite, so every hot oven would shine with X-rays.
. **Perubahan Planck.** Energi satu mode hanya boleh kelipatan bulat dari $hf$, dengan $h$ tetapan Planck. Rata-ratanya menjadi $\frac{\sum nhfe^{-nhf/k_BT}}{\sum e^{-nhf/k_BT}} = \frac{hf}{e^{hf/k_BT}-1}$. $\blacksquare$ ¦ **Planck's change.** The energy of a mode may only be a whole multiple of $hf$, with $h$ Planck's constant. The average becomes $\frac{\sum nhfe^{-nhf/k_BT}}{\sum e^{-nhf/k_BT}} = \frac{hf}{e^{hf/k_BT}-1}$. $\blacksquare$
. **Artinya.** Untuk $f$ kecil nilainya kembali $k_BT$, dan untuk $f$ besar hampir nol, sehingga jumlahnya berhingga. Hitungan banyaknya mode tidak berubah sama sekali. ¦ **What it means.** For small $f$ this is again $k_BT$, and for large $f$ it is almost zero, so the sum is finite. The count of modes does not change at all.
}
{ **Resonansi Schumann.** Bumi dan ionosfernya bersama-sama membentuk rongga berupa kulit bola yang tipis. Buktikan $f_l = \frac{c}{2\pi R}\sqrt{l(l+1)}$ untuk $l=1,2,\dots$, dan hitung $f_1$ untuk $R = 6371$ km. ¦ **Schumann resonances.** The Earth and its ionosphere together form a cavity shaped like a thin spherical shell. Prove that $f_l = \frac{c}{2\pi R}\sqrt{l(l+1)}$ for $l=1,2,\dots$, and compute $f_1$ for $R = 6371$ km.
. **Persamaannya.** Kulitnya jauh lebih tipis dari $\lambda$, jadi $E_r$ tidak bergantung pada $r$. Persamaan gelombangnya hanya berlaku di permukaan bola: $\nabla^2_{S}E_r = -\frac{\omega^2}{c^2}E_r$. ¦ **The equation.** The shell is much thinner than $\lambda$, so $E_r$ does not depend on $r$. The wave equation then lives on the sphere only: $\nabla^2_{S}E_r = -\frac{\omega^2}{c^2}E_r$.
. **Nilai eigennya.** Laplacian di bola berjari-jari $R$ punya nilai eigen $-\frac{l(l+1)}{R^2}$, sama seperti untuk [momentum sudut](#/quantum/lessons/ku-hidrogen). Jadi $\omega=\frac cR\sqrt{l(l+1)}$. $\blacksquare$ ¦ **The eigenvalues.** The Laplacian on a sphere of radius $R$ has eigenvalues $-\frac{l(l+1)}{R^2}$, the same as for [angular momentum](#/quantum/lessons/ku-hidrogen). So $\omega=\frac cR\sqrt{l(l+1)}$. $\blacksquare$
. **Hasil.** $f_1 = 7.49\sqrt2 = 10.6$ Hz. Yang terukur 7.8 Hz, sebab ionosfer bukan konduktor yang baik dan gelombangnya berjalan lebih lambat. Petir di seluruh dunia yang membuat rongga ini berayun. ¦ **Result.** $f_1 = 7.49\sqrt2 = 10.6$ Hz. The measured value is 7.8 Hz, because the ionosphere is not a good conductor and the wave travels more slowly. Lightning all over the world keeps this cavity oscillating.
}
{ **Manik di dalam rongga.** Sebuah manik dielektrik kecil bervolume $v$ ditaruh di tempat $\vec E$ paling besar di kubus TE₁₀₁. Buktikan $\frac{\Delta f}{f} \approx -\frac{3(\varepsilon_r-1)}{\varepsilon_r+2}\cdot\frac{2v}{V}$, lalu jelaskan gunanya. ¦ **A bead in the cavity.** A small dielectric bead of volume $v$ is placed where $\vec E$ is greatest in the TE₁₀₁ cube. Prove that $\frac{\Delta f}{f} \approx -\frac{3(\varepsilon_r-1)}{\varepsilon_r+2}\cdot\frac{2v}{V}$, and say what this is good for.
. **Hukum yang dipakai.** Kalau osilator tanpa rugi diubah perlahan, $\frac Wf$ tetap. Besaran seperti itu disebut invarian adiabatik. Jadi $\frac{\Delta f}{f} = \frac{\Delta W}{W}$. ¦ **The law used.** If a lossless oscillator is changed slowly, $\frac Wf$ stays the same. Such a quantity is called an adiabatic invariant. So $\frac{\Delta f}{f} = \frac{\Delta W}{W}$.
. **Kerja untuk memasukkan manik.** Bola di medan $E$ punya momen dipol $p = 3\varepsilon_0v\frac{\varepsilon_r-1}{\varepsilon_r+2}E$. Kerjanya $-\frac12pE$, dan rata-ratanya terhadap waktu $-\frac14p_0E_0$, dengan $p_0$ amplitudo $p$. Energi rongganya $W = \frac{\varepsilon_0E_0^2V}{8}$. ¦ **The work to insert the bead.** A sphere in a field $E$ has dipole moment $p = 3\varepsilon_0v\frac{\varepsilon_r-1}{\varepsilon_r+2}E$. The work is $-\frac12pE$, which averages over time to $-\frac14p_0E_0$, with $p_0$ the amplitude of $p$. The energy of the cavity is $W = \frac{\varepsilon_0E_0^2V}{8}$.
= \frac{\Delta f}{f} = -\frac{\frac34\varepsilon_0v\frac{\varepsilon_r-1}{\varepsilon_r+2}E_0^2}{\frac18\varepsilon_0E_0^2V} = -\frac{6v}{V}\cdot\frac{\varepsilon_r-1}{\varepsilon_r+2} \qquad\blacksquare
. **Gunanya.** Tarik manik itu dengan benang melewati rongga dan catat frekuensinya. Hasilnya peta $E^2$ di dalam kotak yang tertutup, tanpa memasukkan kabel. ¦ **Its use.** Pull the bead through the cavity on a thread and record the frequency. The result is a map of $E^2$ inside a closed box, without putting in a wire.
}
? Semua sisi sebuah kotak dikecilkan menjadi setengah. Menjadi berapa kali frekuensi resonansinya? ¦ All sides of a box are halved. By what factor do its resonant frequencies change?
+ 2 kali ¦ 2 times
- 8 kali ¦ 8 times
- $\frac12$ kali ¦ $\frac12$ times
- Tetap ¦ Unchanged
^ Persamaan Maxwell tidak punya skala panjang sendiri, jadi panjang gelombangnya ikut mengecil menjadi setengah. ¦ Maxwell's equations have no length scale of their own, so the wavelengths shrink by half as well.
? Frekuensinya dijadikan dua kali. Menjadi berapa kali kerapatan modenya? ¦ The frequency is doubled. By what factor does the density of modes change?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- 8 kali ¦ 8 times
- Tetap ¦ Unchanged
^ Kerapatannya sebanding dengan $f^2$. Jumlah seluruh mode di bawah $f$ menjadi 8 kali. ¦ The density is proportional to $f^2$. The total number of modes below $f$ becomes 8 times.
? Rongga yang sama dibuat dari logam dengan $\sigma$ 4 kali lebih besar. Menjadi berapa kali $Q$-nya? ¦ The same cavity is made of a metal with 4 times the $\sigma$. By what factor does its $Q$ change?
+ 2 kali ¦ 2 times
- 4 kali ¦ 4 times
- $\frac12$ kali ¦ $\frac12$ times
- Tetap ¦ Unchanged
^ $Q$ sebanding dengan $\frac1{R_s}$, dan $R_s$ sebanding dengan $\frac{1}{\sqrt\sigma}$. ¦ $Q$ is proportional to $\frac1{R_s}$, and $R_s$ to $\frac{1}{\sqrt\sigma}$.
? Sebuah kotak punya $b < a < d$. Apa mode terendahnya? ¦ A box has $b < a < d$. What is its lowest mode?
+ TE₁₀₁
- TM₁₁₁
- TE₀₁₁
- TE₁₁₁
^ Indeks nol dipasangkan dengan sisi yang terpendek, yaitu $b$. ¦ The zero index goes with the shortest side, which is $b$.
? Kapan energi di rongga seluruhnya magnetik? ¦ When is the energy in a cavity entirely magnetic?
+ Dua kali setiap periode ¦ Twice in every period
- Tidak pernah ¦ Never
- Selalu ¦ Always
- Hanya kalau ada rugi ¦ Only if there is loss
^ $\vec E$ dan $\vec H$ berbeda fase $90°$, seperti tegangan dan arus di rangkaian LC. ¦ $\vec E$ and $\vec H$ are $90°$ apart in phase, like voltage and current in an LC circuit.
? Sebuah bola logam kecil ditaruh di tempat $\vec H$ besar dan $\vec E \approx 0$. Apa yang terjadi dengan frekuensi rongganya? ¦ A small metal ball is placed where $\vec H$ is large and $\vec E \approx 0$. What happens to the frequency of the cavity?
+ Naik ¦ It rises
- Turun ¦ It falls
- Tetap ¦ It stays the same
- Terbelah menjadi dua ¦ It splits in two
^ Bola itu mendesak medan magnet keluar. Kerjanya positif, sama seperti memperkecil sebuah induktansi. ¦ The ball pushes the magnetic field out. The work is positive, just like making an inductance smaller.
`),
];
