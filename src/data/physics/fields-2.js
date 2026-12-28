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

lesson('eg-resonator', 'eg-saluran', 'Resonator dan kopling ¦ Resonators and coupling', 'Q adalah berapa radian energi bertahan. Kopling yang tepat membuat pantulannya hilang. ¦ Q is how many radians the energy survives. The right coupling makes the reflection vanish.', String.raw`
. Potong saluran transmisi, pantulkan di kedua ujungnya, dan energinya terjebak di frekuensi tertentu saja. Setiap osilator, filter, dan jam di dunia memakai benda seperti ini. ¦ Cut a transmission line, reflect at both ends, and the energy is trapped at certain frequencies only. Every oscillator, filter and clock in the world uses something like this.
# Q dari energi ¦ Q from energy
= Q = \frac{\omega W}{P} = \frac{\omega\,(W_e + W_m)}{P}
{! Energi resonator bebas meluruh $W = W_0e^{-\omega_0t/Q}$, dan lebar setengah dayanya $\Delta\omega = \frac{\omega_0}{Q}$. ¦ The energy of a free resonator decays as $W = W_0e^{-\omega_0t/Q}$, and its half-power width is $\Delta\omega = \frac{\omega_0}{Q}$.
. **Asumsi:** rugi kecil ($Q \gg 1$), sebanding dengan energinya, dan mode lain jauh. ¦ **Assumption:** small loss ($Q \gg 1$), proportional to the energy, with other modes far away.
. $\frac{dW}{dt} = -P = -\frac{\omega_0}{Q}W$. Amplitudonya $a = a_0e^{j\omega_0t - \omega_0t/2Q}$. ¦ $\frac{dW}{dt} = -P = -\frac{\omega_0}{Q}W$. The amplitude is $a = a_0e^{j\omega_0t - \omega_0t/2Q}$.
. Didorong di $\omega$: $\dot a = \left(j\omega_0 - \frac{\omega_0}{2Q}\right)a + se^{j\omega t}$ memberi $|a|^2 = \frac{|s|^2}{(\omega-\omega_0)^2 + (\omega_0/2Q)^2}$. Setengahnya di $\omega - \omega_0 = \pm\frac{\omega_0}{2Q}$. $\blacksquare$ ¦ Driven at $\omega$: $\dot a = \left(j\omega_0 - \frac{\omega_0}{2Q}\right)a + se^{j\omega t}$ gives $|a|^2 = \frac{|s|^2}{(\omega-\omega_0)^2 + (\omega_0/2Q)^2}$. Half of it at $\omega - \omega_0 = \pm\frac{\omega_0}{2Q}$. $\blacksquare$
. Lonceng yang lama berdenging pasti berpita sempit. Itu transformasi Fourier dari peluruhannya, nggak bisa ditawar. ¦ A bell that rings for long must have a narrow band. That is the Fourier transform of its decay, and not negotiable.
. **Batas berlakunya:** Q bukan milik benda saja, tapi milik benda **dan** semua yang tersambung padanya. ¦ **Where it stops:** Q does not belong to an object alone, but to the object **and** everything connected to it.
}
{= Kabel koaksial ($\varepsilon_r = 2.25$, rugi 0.2 dB/m di 1 GHz) dipotong sepanjang $\frac\lambda2$ dan dihubung singkat di kedua ujung. Q-nya? ¦ A coaxial cable ($\varepsilon_r = 2.25$, 0.2 dB/m of loss at 1 GHz) is cut to $\frac\lambda2$ and shorted at both ends. Its Q?
. Gelombang di dalam berjalan dengan $v$ dan dayanya meluruh $e^{-2\alpha z}$, jadi $\frac{P}{W} = 2\alpha v$ dan $Q = \frac{\omega}{2\alpha v} = \frac{\beta}{2\alpha}$. ¦ The waves inside travel at $v$ and their power decays as $e^{-2\alpha z}$, so $\frac{P}{W} = 2\alpha v$ and $Q = \frac{\omega}{2\alpha v} = \frac{\beta}{2\alpha}$.
. $\alpha = \frac{0.2}{8.686} = 0.0230$ Np/m, $\beta = \frac{2\pi\cdot1.5}{0.3} = 31.4$ rad/m: $Q = 683$, dan ujung singkatnya kita anggap sempurna. LC biasa di 1 GHz hanya mencapai 50. ¦ $\alpha = \frac{0.2}{8.686} = 0.0230$ Np/m, $\beta = \frac{2\pi\cdot1.5}{0.3} = 31.4$ rad/m: $Q = 683$, taking the shorts as perfect. An ordinary LC at 1 GHz reaches only 50.
}
# Kopling ¦ Coupling
{! Resonator dengan $Q_0$ (rugi dalam) dan $Q_e$ (bocor ke saluran) memantulkan $\Gamma = \frac{\beta-1}{\beta+1}$ di resonansi, dengan $\beta = \frac{Q_0}{Q_e}$. Di $\beta = 1$ (**kopling kritis**) semua daya masuk. ¦ A resonator with $Q_0$ (inner loss) and $Q_e$ (leak into the line) reflects $\Gamma = \frac{\beta-1}{\beta+1}$ at resonance, with $\beta = \frac{Q_0}{Q_e}$. At $\beta = 1$ (**critical coupling**) all the power enters.
. **Asumsi:** satu saluran masuk, kopling lemah, gelombang masuk $s_+$ dinormalkan supaya $|s_+|^2$ daya. ¦ **Assumption:** one input line, weak coupling, an incoming wave $s_+$ normalised so that $|s_+|^2$ is power.
. Kebocoran ke saluran: $|s_-|^2 = \frac{\omega_0}{Q_e}|a|^2$ kalau nggak ada yang masuk. Pembalikan waktu dan kekekalan energi memaksa kopling masuknya sama besar: $\dot a = \left(j\omega_0 - \frac{\omega_0}{2Q_0} - \frac{\omega_0}{2Q_e}\right)a + \sqrt{\frac{\omega_0}{Q_e}}s_+$ dan $s_- = -s_+ + \sqrt{\frac{\omega_0}{Q_e}}a$. ¦ The leak into the line is $|s_-|^2 = \frac{\omega_0}{Q_e}|a|^2$ when nothing comes in. Time reversal and conservation of energy force an equal coupling inwards: $\dot a = \left(j\omega_0 - \frac{\omega_0}{2Q_0} - \frac{\omega_0}{2Q_e}\right)a + \sqrt{\frac{\omega_0}{Q_e}}s_+$ and $s_- = -s_+ + \sqrt{\frac{\omega_0}{Q_e}}a$.
. Tunak di $\omega_0$: $a = \frac{2\sqrt{\omega_0/Q_e}}{\omega_0(1/Q_0+1/Q_e)}s_+$, jadi $\Gamma = -1 + \frac{2/Q_e}{1/Q_0+1/Q_e} = \frac{\beta-1}{\beta+1}$. $\blacksquare$ ¦ Steady at $\omega_0$: $a = \frac{2\sqrt{\omega_0/Q_e}}{\omega_0(1/Q_0+1/Q_e)}s_+$, so $\Gamma = -1 + \frac{2/Q_e}{1/Q_0+1/Q_e} = \frac{\beta-1}{\beta+1}$. $\blacksquare$
. Kenapa hilang? Pantulan langsung $-s_+$ dan kebocoran dari dalam berlawanan fase, dan di $\beta = 1$ sama besar. ¦ Why does it vanish? The direct reflection $-s_+$ and the leak from inside have opposite phase, and at $\beta = 1$ equal size.
. **Batas berlakunya:** $|\Gamma|$ saja nggak bisa membedakan $\beta$ dari $\frac1\beta$. Fasenya yang membedakan: di bagan Smith, resonator yang terkopel lebih melingkari pusat. ¦ **Where it stops:** $|\Gamma|$ alone cannot tell $\beta$ from $\frac1\beta$. The phase can: on the Smith chart an over-coupled resonator circles the centre.
}
& eg-resonansi Daya yang dipantulkan dan energi yang tersimpan di sekitar resonansi. Geser koplingnya. ¦ Power reflected and energy stored around resonance. Move the coupling.
{= Rongga 10 GHz memantulkan 4% daya di resonansi, dan lebar setengah daya energinya 4 MHz. Ia terkopel kurang. $Q_0$ dan $Q_e$? ¦ A 10 GHz cavity reflects 4% of the power at resonance, and the half-power width of its energy is 4 MHz. It is under-coupled. $Q_0$ and $Q_e$?
. $\Gamma = -0.2$, jadi $\beta = \frac{0.8}{1.2} = 0.667$. $Q_L = \frac{10\,000}{4} = 2500$, dan $\frac{1}{Q_L} = \frac{1}{Q_0}(1+\beta)$: $Q_0 = 4167$, $Q_e = 6250$. ¦ $\Gamma = -0.2$, so $\beta = \frac{0.8}{1.2} = 0.667$. $Q_L = \frac{10\,000}{4} = 2500$, and $\frac{1}{Q_L} = \frac{1}{Q_0}(1+\beta)$: $Q_0 = 4167$, $Q_e = 6250$.
}
# Tantangan ¦ Challenges
{ Rongga di atas ($Q_0 = 4167$) diberi 1 W. Kopling mana yang menyimpan energi terbanyak, dan berapa? Berapa amplitudo medan di dalam dibanding gelombang masuk? ¦ The cavity above ($Q_0 = 4167$) receives 1 W. Which coupling stores the most energy, and how much? How does the field inside compare with the incoming wave?
. Daya yang masuk $1 - \Gamma^2 = \frac{4\beta}{(1+\beta)^2}$ semuanya terbakar di dalam: $W = \frac{Q_0}{\omega_0}\cdot\frac{4\beta}{(1+\beta)^2}P$, paling besar di $\beta = 1$: $\frac{4167}{2\pi\cdot10^{10}} = 66$ nJ. ¦ The power that enters, $1 - \Gamma^2 = \frac{4\beta}{(1+\beta)^2}$, is all burnt inside: $W = \frac{Q_0}{\omega_0}\cdot\frac{4\beta}{(1+\beta)^2}P$, greatest at $\beta = 1$: $\frac{4167}{2\pi\cdot10^{10}} = 66$ nJ.
. Dayanya berputar $\frac{\omega W}{P} \sim Q$ kali lebih besar di dalam. Akselerator partikel dan pemanas microwave hidup dari itu. ¦ Inside, the circulating power is $\sim Q$ times larger. Particle accelerators and microwave heating live on that.
}
{ Dua resonator identik terkopel lemah: $\dot a_1 = j\omega_0a_1 + j\kappa a_2$, $\dot a_2 = j\omega_0a_2 + j\kappa a_1$. Cari frekuensi barunya, dan buktikan energi yang mulai di 1 pindah seluruhnya ke 2 dalam waktu $\frac{\pi}{2\kappa}$. ¦ Two identical resonators are weakly coupled: $\dot a_1 = j\omega_0a_1 + j\kappa a_2$, $\dot a_2 = j\omega_0a_2 + j\kappa a_1$. Find the new frequencies, and prove that energy starting in 1 moves entirely to 2 in a time $\frac{\pi}{2\kappa}$.
. $a_\pm = a_1 \pm a_2$ memenuhi $\dot a_\pm = j(\omega_0\pm\kappa)a_\pm$: frekuensinya $\omega_0 \pm \kappa$. ¦ $a_\pm = a_1 \pm a_2$ obey $\dot a_\pm = j(\omega_0\pm\kappa)a_\pm$: the frequencies are $\omega_0 \pm \kappa$.
. Mulai dari $a_1 = 1$: $a_1 = e^{j\omega_0t}\cos\kappa t$, $a_2 = je^{j\omega_0t}\sin\kappa t$. $\blacksquare$ Bandul kembar, filter gelombang mikro, coupler serat, dan atom yang berbagi elektron semuanya persamaan ini. ¦ Starting from $a_1 = 1$: $a_1 = e^{j\omega_0t}\cos\kappa t$, $a_2 = je^{j\omega_0t}\sin\kappa t$. $\blacksquare$ Twin pendulums, microwave filters, fibre couplers and atoms that share an electron are all this equation.
}
{ (Fabry-Perot) Dua cermin $R = 0.999$ berjarak 10 cm. Cari jarak antar resonansi, lebar garisnya, dan Q di 1550 nm. ¦ (Fabry–Perot) Two mirrors of $R = 0.999$ stand 10 cm apart. Find the spacing of the resonances, the linewidth, and the Q at 1550 nm.
. Jarak antar mode $\frac{c}{2L} = 1.5$ GHz. Tiap bolak-balik energinya hilang $2(1-R) = 0.2\%$, jadi umurnya $\tau = \frac{2L/c}{0.002} = 334$ ns dan $\Delta f = \frac{1}{2\pi\tau} = 0.48$ MHz. ¦ Mode spacing $\frac{c}{2L} = 1.5$ GHz. Each round trip loses $2(1-R) = 0.2\%$ of the energy, so the lifetime is $\tau = \frac{2L/c}{0.002} = 334$ ns and $\Delta f = \frac{1}{2\pi\tau} = 0.48$ MHz.
. $Q = \frac{193.4\ \text{THz}}{0.477\ \text{MHz}} = 4.1\cdot10^8$. Perbandingan jarak dan lebar, 3140, namanya finesse. ¦ $Q = \frac{193.4\ \text{THz}}{0.477\ \text{MHz}} = 4.1\cdot10^8$. The ratio of spacing to width, 3140, is called the finesse.
}
? $Q = 1000$ di 1 GHz. Energinya turun ke $\frac1e$ dalam? ¦ $Q = 1000$ at 1 GHz. The energy falls to $\frac1e$ in?
+ 159 ns
- 1 µs
- 1 ns
- 318 ns
^ $\frac{Q}{\omega}$. Amplitudonya dua kali lebih lama. ¦ $\frac{Q}{\omega}$. The amplitude takes twice as long.
? $Q_0 = 3000$, $Q_e = 1500$. $Q_L$?
+ 1000
- 4500
- 2250
- 1500
^ Kebalikannya dijumlahkan. ¦ The reciprocals add.
? Koplingnya kritis. Dibanding resonator lepas, lebar pitanya? ¦ Coupling is critical. Compared with the free resonator, the bandwidth is?
+ 2 kali ¦ 2 times
- Sama ¦ The same
- Setengah ¦ Half
- 4 kali ¦ 4 times
^ $Q_L = \frac{Q_0}{2}$.
? Pantulan di resonansi nol. Ke mana dayanya? ¦ The reflection at resonance is zero. Where does the power go?
+ Jadi panas di dalam resonator ¦ Into heat inside the resonator
- Terus menumpuk ¦ It keeps piling up
- Kembali ke sumber ¦ Back to the source
- Menghilang ¦ It vanishes
^ Keadaan tunak: yang masuk sama dengan yang terbakar. ¦ Steady state: what enters equals what burns.
? Saluran $\frac\lambda2$ berujung singkat beresonansi di 1 GHz. Resonansi berikutnya? ¦ A $\frac\lambda2$ line shorted at both ends resonates at 1 GHz. The next resonance?
+ 2 GHz
- 3 GHz
- 1.5 GHz
- 4 GHz
^ Kelipatan bulat dari $\frac\lambda2$. ¦ Whole multiples of $\frac\lambda2$.
? Dua resonator 100 MHz terkopel terbelah menjadi 99 dan 101 MHz. Energi pindah penuh tiap? ¦ Two coupled 100 MHz resonators split into 99 and 101 MHz. Energy moves across completely in?
+ 250 ns
- 500 ns
- 1 µs
- 10 ns
^ $\kappa = 2\pi\cdot1$ MHz, $\frac{\pi}{2\kappa}$. ¦ $\kappa = 2\pi\cdot1$ MHz, and $\frac{\pi}{2\kappa}$.
`),

lesson('eg-pandu', 'eg-saluran', 'Pandu gelombang ¦ Waveguides', 'Pipa logam kosong tanpa kabel kedua membawa megawatt, asal frekuensinya cukup tinggi. ¦ A hollow metal pipe with no second wire carries megawatts, provided the frequency is high enough.', String.raw`
. Di 10 GHz koaksial panas dan rapuh. Buang konduktor dalamnya. Apa masih ada yang lewat? ¦ At 10 GHz a coax runs hot and breaks down. Throw away its inner conductor. Does anything still get through?
# Mode ¦ Modes
{! Pandu persegi panjang $a\times b$ punya mode TE dan TM dengan frekuensi potong $f_{mn} = \frac c2\sqrt{\left(\frac ma\right)^2 + \left(\frac nb\right)^2}$. Di atasnya $\beta = \frac{\omega}{c}\sqrt{1 - \frac{f_{mn}^2}{f^2}}$, di bawahnya gelombang nggak merambat. ¦ A rectangular guide $a\times b$ has TE and TM modes with cutoff $f_{mn} = \frac c2\sqrt{\left(\frac ma\right)^2 + \left(\frac nb\right)^2}$. Above it $\beta = \frac{\omega}{c}\sqrt{1 - \frac{f_{mn}^2}{f^2}}$, below it no wave travels.
. **Asumsi:** dinding konduktor sempurna, isinya udara, penampangnya tetap. ¦ **Assumption:** perfectly conducting walls, filled with air, constant cross-section.
. Untuk TE, $E_z = 0$ dan $H_z$ memenuhi $\left(\partial_x^2 + \partial_y^2 + \frac{\omega^2}{c^2} - \beta^2\right)H_z = 0$. Dinding menuntut $E_t = 0$, yang di sini berarti $\frac{\partial H_z}{\partial n} = 0$. ¦ For TE, $E_z = 0$ and $H_z$ obeys $\left(\partial_x^2 + \partial_y^2 + \frac{\omega^2}{c^2} - \beta^2\right)H_z = 0$. The walls demand $E_t = 0$, which here means $\frac{\partial H_z}{\partial n} = 0$.
. Pisahkan variabel: $H_z = H_0\cos\frac{m\pi x}{a}\cos\frac{n\pi y}{b}$, jadi $\beta^2 = \frac{\omega^2}{c^2} - \left(\frac{m\pi}{a}\right)^2 - \left(\frac{n\pi}{b}\right)^2$. TM sama dengan $\sin\cdot\sin$ untuk $E_z$, jadi $m, n \ge 1$. $\blacksquare$ ¦ Separate variables: $H_z = H_0\cos\frac{m\pi x}{a}\cos\frac{n\pi y}{b}$, so $\beta^2 = \frac{\omega^2}{c^2} - \left(\frac{m\pi}{a}\right)^2 - \left(\frac{n\pi}{b}\right)^2$. TM is the same with $\sin\cdot\sin$ for $E_z$, so $m, n \ge 1$. $\blacksquare$
. Mode terendah TE₁₀: $\vec E$ tegak, $\sin\frac{\pi x}{a}$ melintang, $f_c = \frac{c}{2a}$. ¦ The lowest mode, TE₁₀: $\vec E$ upright, $\sin\frac{\pi x}{a}$ across, $f_c = \frac{c}{2a}$.
. **Batas berlakunya:** di antara potongan pertama dan kedua hanya satu mode yang hidup. Di atasnya beberapa mode berjalan dengan kecepatan berbeda dan sinyalnya kacau, jadi pandu selalu dipakai di jendela itu. ¦ **Where it stops:** between the first and second cutoff only one mode lives. Above it several modes run at different speeds and scramble the signal, so guides are always used in that window.
}
{! Kecepatan fase dan grup memenuhi $v_pv_g = c^2$, dan energinya berjalan dengan $v_g = c\sqrt{1 - \frac{f_c^2}{f^2}}$. ¦ Phase and group velocity satisfy $v_pv_g = c^2$, and the energy travels at $v_g = c\sqrt{1 - \frac{f_c^2}{f^2}}$.
. **Asumsi:** satu mode, pita sempit. ¦ **Assumption:** one mode, a narrow band.
. $\omega^2 = \omega_c^2 + c^2\beta^2$, bentuk yang sama dengan plasma, jadi buktinya sama. $\blacksquare$ ¦ $\omega^2 = \omega_c^2 + c^2\beta^2$, the same form as for a plasma, so the same proof. $\blacksquare$
. **Gambarnya:** TE₁₀ adalah dua gelombang bidang yang memantul zigzag di antara dinding, dengan sudut $\cos\theta = \frac{f_c}{f}$ terhadap normal dinding. Keduanya berjalan dengan $c$, tapi maju hanya $c\sin\theta = v_g$. Di potongan mereka memantul tegak lurus dan nggak ke mana-mana. ¦ **The picture:** TE₁₀ is two plane waves zigzagging between the walls at an angle $\cos\theta = \frac{f_c}{f}$ to the wall's normal. Both travel at $c$, but forwards only $c\sin\theta = v_g$. At cutoff they bounce straight across and go nowhere.
. **Batas berlakunya:** dekat potongan $v_g$ berubah cepat dengan $f$, jadi pulsa lebar melebar. ¦ **Where it stops:** near cutoff $v_g$ changes rapidly with $f$, so broadband pulses spread.
}
& eg-mode Frekuensi terhadap $\beta$ untuk tiga mode pertama pandu setinggi $\frac a2$. Geser lebarnya $a$. ¦ Frequency against $\beta$ for the first three modes of a guide of height $\frac a2$. Move the width $a$.
{= WR-90: $22.86\times10.16$ mm. Pita satu modenya, dan panjang gelombang serta $v_g$ di 10 GHz? ¦ WR-90: $22.86\times10.16$ mm. Its single-mode band, and the wavelength and $v_g$ at 10 GHz?
. TE₁₀ 6.56 GHz, TE₂₀ 13.1 GHz, TE₀₁ 14.8 GHz. Pitanya resmi 8.2 sampai 12.4 GHz, menjauh dari kedua tepi. ¦ TE₁₀ 6.56 GHz, TE₂₀ 13.1 GHz, TE₀₁ 14.8 GHz. The official band is 8.2 to 12.4 GHz, clear of both edges.
. $\sqrt{1 - 0.6557^2} = 0.755$: $\lambda_g = \frac{29.98}{0.755} = 39.7$ mm, $v_g = 0.755c$. ¦ $\sqrt{1 - 0.6557^2} = 0.755$: $\lambda_g = \frac{29.98}{0.755} = 39.7$ mm, $v_g = 0.755c$.
}
{= Kotak logam punya lubang ventilasi $10\times10$ mm sedalam 30 mm. Berapa dB kebocoran 2.4 GHz diredam? ¦ A metal box has $10\times10$ mm ventilation holes 30 mm deep. By how many dB is a 2.4 GHz leak reduced?
. $f_c = 15$ GHz, jauh di atas: $\alpha = \frac\pi a\sqrt{1 - \frac{f^2}{f_c^2}} = 310$ Np/m $= 2.69$ dB/mm. 30 mm memberi 81 dB, sementara udaranya lewat bebas. ¦ $f_c = 15$ GHz, far above: $\alpha = \frac\pi a\sqrt{1 - \frac{f^2}{f_c^2}} = 310$ Np/m $= 2.69$ dB/mm. 30 mm gives 81 dB, while air passes freely.
}
# Tantangan ¦ Challenges
{ Buktikan pipa berongga (satu konduktor) nggak bisa membawa gelombang TEM. ¦ Prove that a hollow pipe (a single conductor) cannot carry a TEM wave.
. Untuk TEM, medan di penampang elektrostatik: $\nabla_t^2\phi = 0$ dengan $\phi$ sama di seluruh dinding (satu konduktor). Dari [keunikan](#/physics/lessons/eg-laplace), $\phi$ konstan, jadi $\vec E = 0$. $\blacksquare$ ¦ For TEM the cross-section field is electrostatic: $\nabla_t^2\phi = 0$ with $\phi$ equal over the whole wall (one conductor). By [uniqueness](#/physics/lessons/eg-laplace) $\phi$ is constant, so $\vec E = 0$. $\blacksquare$
. Dua konduktor terpisah membolehkan $\phi$ berbeda. Itulah kenapa koaksial bekerja sampai DC dan pipa nggak. ¦ Two separate conductors allow different $\phi$. That is why coax works down to DC and a pipe does not.
}
{ Berapa daya terbesar WR-90 di 10 GHz sebelum udaranya jebol (3 MV/m)? Rata-rata daya TE₁₀: $P = \frac{E_0^2ab}{4\eta_{TE}}$ dengan $\eta_{TE} = \frac{\eta_0}{\sqrt{1-f_c^2/f^2}}$. Turunkan faktor 4-nya. ¦ What is the greatest power of WR-90 at 10 GHz before air breaks down (3 MV/m)? The average power of TE₁₀ is $P = \frac{E_0^2ab}{4\eta_{TE}}$ with $\eta_{TE} = \frac{\eta_0}{\sqrt{1-f_c^2/f^2}}$. Derive the factor 4.
. $\frac{E_0^2\sin^2(\pi x/a)}{2\eta_{TE}}$ dirata-rata di $x$ memberi satu $\frac12$ lagi. $\blacksquare$ ¦ Averaging $\frac{E_0^2\sin^2(\pi x/a)}{2\eta_{TE}}$ over $x$ gives another $\frac12$. $\blacksquare$
. $\eta_{TE} = 499$ Ω, $P = \frac{9\cdot10^{12}\cdot2.32\cdot10^{-4}}{4\cdot499} = 1.05$ MW, lewat pipa selebar jempol. ¦ $\eta_{TE} = 499$ Ω, $P = \frac{9\cdot10^{12}\cdot2.32\cdot10^{-4}}{4\cdot499} = 1.05$ MW, through a pipe as wide as a thumb.
}
{ Pulsa berisi 8 dan 12 GHz masuk WR-90 sepanjang 10 m. Selisih waktu tibanya? ¦ A pulse holding 8 and 12 GHz enters 10 m of WR-90. The difference in arrival time?
. $t = \frac{L}{c\sqrt{1-f_c^2/f^2}}$: 58.2 ns dan 39.8 ns. Selisih 18.4 ns, dan yang tinggi tiba dulu. Koaksial nggak punya masalah ini. ¦ $t = \frac{L}{c\sqrt{1-f_c^2/f^2}}$: 58.2 ns and 39.8 ns. A difference of 18.4 ns, and the high one arrives first. Coax does not have this problem.
}
? $a = 5$ cm. Frekuensi potong TE₁₀? ¦ $a = 5$ cm. The TE₁₀ cutoff?
+ 3 GHz
- 6 GHz
- 1.5 GHz
- 30 GHz
^ $\frac{c}{2a}$.
? Kenapa biasanya $b \approx \frac a2$? ¦ Why is $b \approx \frac a2$ usual?
+ Daya terbesar tanpa mempersempit pita satu mode ¦ The most power without narrowing the single-mode band
- Supaya TEM bisa lewat ¦ So that TEM can pass
- Supaya frekuensi potongnya turun ¦ To lower the cutoff
- Supaya mudah dibuat ¦ Because it is easy to make
^ Untuk $b < \frac a2$, TE₂₀ tetap yang kedua. ¦ For $b < \frac a2$, TE₂₀ is still the second mode.
? Di dekat frekuensi potong dari atas, $v_p$ dan $v_g$? ¦ Just above cutoff, $v_p$ and $v_g$?
+ $v_p \to \infty$, $v_g \to 0$
- $v_p \to 0$, $v_g \to \infty$
- Keduanya $\to c$ ¦ Both $\to c$
- Keduanya $\to 0$ ¦ Both $\to 0$
^ Hasil kalinya selalu $c^2$. ¦ Their product is always $c^2$.
? $f = 2f_c$. $\lambda_g$ dibanding $\lambda_0$? ¦ $f = 2f_c$. $\lambda_g$ compared with $\lambda_0$?
+ 1.15 kali ¦ 1.15 times
- 0.87 kali ¦ 0.87 times
- 2 kali ¦ 2 times
- Sama ¦ The same
^ $\frac{1}{\sqrt{1-1/4}}$.
? Diisi dielektrik $\varepsilon_r = 4$, frekuensi potongnya? ¦ Filled with a dielectric $\varepsilon_r = 4$, the cutoff becomes?
+ $\frac12$ kali ¦ $\frac12$ times
- $\frac14$ kali ¦ $\frac14$ times
- 2 kali ¦ 2 times
- Tetap ¦ Unchanged
^ $c$ diganti $\frac c2$. ¦ $c$ becomes $\frac c2$.
? TM₁₀ di pandu persegi panjang? ¦ TM₁₀ in a rectangular guide?
+ Nggak ada ¦ Does not exist
- Mode terendah ¦ Is the lowest mode
- Sama dengan TE₁₀ ¦ Equals TE₁₀
- Hanya ada kalau $a = b$ ¦ Exists only if $a = b$
^ $\sin0 = 0$ di mana-mana. ¦ $\sin0 = 0$ everywhere.
`),

lesson('eg-rongga', 'eg-saluran', 'Rongga resonansi ¦ Cavity resonators', 'Tutup pandu gelombang di kedua ujung, hitung modenya, dan kamu sampai di radiasi benda hitam. ¦ Close a waveguide at both ends, count its modes, and you arrive at black-body radiation.', String.raw`
. Kotak logam tertutup hanya mau berdering di frekuensi tertentu. Untuk oven microwave itu gangguan, untuk akselerator itu inti alatnya, dan untuk Planck itu awal mekanika kuantum. ¦ A closed metal box will only ring at certain frequencies. To a microwave oven that is a nuisance, to an accelerator it is the heart of the machine, and to Planck it was the start of quantum mechanics.
# Frekuensi dan jumlahnya ¦ Frequencies and how many
{! Kotak $a\times b\times d$ beresonansi di $f_{mnp} = \frac c2\sqrt{\left(\frac ma\right)^2 + \left(\frac nb\right)^2 + \left(\frac pd\right)^2}$, dan banyaknya mode di bawah $f$ mendekati $N(f) = \frac{8\pi Vf^3}{3c^3}$. ¦ A box $a\times b\times d$ resonates at $f_{mnp} = \frac c2\sqrt{\left(\frac ma\right)^2 + \left(\frac nb\right)^2 + \left(\frac pd\right)^2}$, and the number of modes below $f$ approaches $N(f) = \frac{8\pi Vf^3}{3c^3}$.
. **Asumsi:** dinding sempurna, dan untuk hitungannya ukuran kotak jauh lebih besar dari $\lambda$. ¦ **Assumption:** perfect walls, and for the count a box much larger than $\lambda$.
. Tutup pandu di $z = 0, d$: gelombang maju dan mundur harus membentuk simpul, jadi $\beta d = p\pi$. Masukkan ke $\beta^2 = \frac{\omega^2}{c^2} - \dots$ ¦ Close a guide at $z = 0, d$: forward and backward waves must form nodes, so $\beta d = p\pi$. Put that into $\beta^2 = \frac{\omega^2}{c^2} - \dots$
. Titik $\left(\frac ma, \frac nb, \frac pd\right)$ membentuk kisi dengan satu titik per volume $\frac1V$. Yang $f_{mnp} < f$ ada di seperdelapan bola berjari-jari $\frac{2f}{c}$: $\frac18\cdot\frac43\pi\left(\frac{2f}{c}\right)^3V$. Kali dua untuk TE dan TM. $\blacksquare$ ¦ The points $\left(\frac ma, \frac nb, \frac pd\right)$ form a lattice with one point per volume $\frac1V$. Those with $f_{mnp} < f$ fill an eighth of a ball of radius $\frac{2f}{c}$: $\frac18\cdot\frac43\pi\left(\frac{2f}{c}\right)^3V$. Twice that for TE and TM. $\blacksquare$
. Kepadatannya $\frac{dN}{df} = \frac{8\pi Vf^2}{c^3}$. Ini juga jumlah keadaan foton dan, dengan $E$ sebagai ganti $f$, elektron di logam. ¦ The density is $\frac{dN}{df} = \frac{8\pi Vf^2}{c^3}$. It also counts states of photons and, with $E$ in place of $f$, of electrons in a metal.
. **Batas berlakunya:** untuk beberapa mode pertama hitung satu per satu. Hanya rata-ratanya yang nggak peduli bentuk kotaknya. ¦ **Where it stops:** count the first few modes one by one. Only the average does not care about the shape of the box.
}
& eg-hitung Jumlah mode kotak $1 : 0.8 : b$ terhadap frekuensi, dibanding rumus $\frac{8\pi Vf^3}{3c^3}$. ¦ The number of modes of a $1 : 0.8 : b$ box against frequency, compared with $\frac{8\pi Vf^3}{3c^3}$.
{= Oven microwave $33\times33\times20$ cm. Berapa mode ada di $2.45 \pm 0.05$ GHz? Kenapa ada piring putar? ¦ A microwave oven of $33\times33\times20$ cm. How many modes lie in $2.45 \pm 0.05$ GHz? Why is there a turntable?
. $\frac{8\pi\cdot0.0218\cdot(2.45\cdot10^9)^2}{c^3}\cdot10^8 \approx 12$ mode. Yang teraduk hanya beberapa, dan tiap mode punya simpul dingin tiap $\frac\lambda2 = 6$ cm. Piringnya membawa makanan melewati simpul-simpul itu. ¦ $\frac{8\pi\cdot0.0218\cdot(2.45\cdot10^9)^2}{c^3}\cdot10^8 \approx 12$ modes. Only a few are excited, and each has cold nodes every $\frac\lambda2 = 6$ cm. The turntable carries the food through them.
}
# Q dari dinding ¦ Q from the walls
{! Mode TE₁₀₁ di kubus logam bersisi $a$ punya $Q = \frac{\sqrt2\pi}{6}\cdot\frac{\eta_0}{R_s} = 0.740\frac{\eta_0}{R_s}$. ¦ The TE₁₀₁ mode of a metal cube of side $a$ has $Q = \frac{\sqrt2\pi}{6}\cdot\frac{\eta_0}{R_s} = 0.740\frac{\eta_0}{R_s}$.
. **Asumsi:** rugi dinding $\frac12R_s|H_t|^2$ per luas dengan medan kotak sempurna (perturbasi). ¦ **Assumption:** wall loss $\frac12R_s|H_t|^2$ per area with the fields of a perfect box (perturbation).
. $E_y = E_0\sin\frac{\pi x}{a}\sin\frac{\pi z}{a}$. Faraday: $H_x$ dan $H_z$ beramplitudo $H_1 = \frac{E_0\pi}{\omega\mu_0a} = \frac{E_0}{\sqrt2\eta_0}$ (karena $\frac{\omega}{c} = \frac{\sqrt2\pi}{a}$), berbentuk $\sin\frac{\pi x}{a}\cos\frac{\pi z}{a}$ dan $\cos\frac{\pi x}{a}\sin\frac{\pi z}{a}$. ¦ $E_y = E_0\sin\frac{\pi x}{a}\sin\frac{\pi z}{a}$. Faraday: $H_x$ and $H_z$ have amplitude $H_1 = \frac{E_0\pi}{\omega\mu_0a} = \frac{E_0}{\sqrt2\eta_0}$ (since $\frac{\omega}{c} = \frac{\sqrt2\pi}{a}$), shaped like $\sin\frac{\pi x}{a}\cos\frac{\pi z}{a}$ and $\cos\frac{\pi x}{a}\sin\frac{\pi z}{a}$.
. Energi (puncak listriknya): $W = \frac{\varepsilon_0}{2}E_0^2\cdot\frac{a^3}{4}$. ¦ Energy (its electric peak): $W = \frac{\varepsilon_0}{2}E_0^2\cdot\frac{a^3}{4}$.
. Rugi. Empat dinding tegak: medan sejajarnya $H_1\sin$, rata-rata kuadratnya $\frac12$: $4\cdot\frac{a^2}{2}H_1^2$. Lantai dan langit: $H_x^2 + H_z^2$ rata-ratanya $\frac14+\frac14$: $2\cdot\frac{a^2}{2}H_1^2$. Totalnya $P = \frac{R_s}{2}\cdot3a^2H_1^2 = \frac{3R_sa^2E_0^2}{4\eta_0^2}$. ¦ Loss. Four upright walls: tangential field $H_1\sin$, mean square $\frac12$: $4\cdot\frac{a^2}{2}H_1^2$. Floor and ceiling: $H_x^2 + H_z^2$ averages $\frac14+\frac14$: $2\cdot\frac{a^2}{2}H_1^2$. In total $P = \frac{R_s}{2}\cdot3a^2H_1^2 = \frac{3R_sa^2E_0^2}{4\eta_0^2}$.
= Q = \frac{\omega W}{P} = \frac{\sqrt2\pi c}{a}\cdot\frac{\varepsilon_0a^3}{8}\cdot\frac{4\eta_0^2}{3R_sa^2} = \frac{\sqrt2\pi}{6}\frac{\eta_0}{R_s} \qquad\blacksquare
. Secara umum $Q \sim \frac{\text{volume}}{\text{luas}\cdot\delta}$: energi di volume, rugi di kulit. ¦ In general $Q \sim \frac{\text{volume}}{\text{area}\cdot\delta}$: energy in the volume, loss in the skin.
. **Batas berlakunya:** kekasaran permukaan yang sebanding $\delta$ (1 µm) menurunkan Q sampai setengahnya, jadi rongga bagus dipoles. ¦ **Where it stops:** roughness comparable with $\delta$ (1 µm) lowers Q by up to a half, so good cavities are polished.
}
{= Kubus tembaga 3 cm. Frekuensi dan Q-nya? ¦ A 3 cm copper cube. Its frequency and Q?
. $f = \frac{c}{\sqrt2a} = 7.07$ GHz. $R_s = \sqrt{\frac{\pi f\mu_0}{\sigma}} = 21.6$ mΩ: $Q = 12\,900$. Niobium superkonduktor di akselerator mencapai $10^{10}$: ia berdering sekitar satu detik. ¦ $f = \frac{c}{\sqrt2a} = 7.07$ GHz. $R_s = \sqrt{\frac{\pi f\mu_0}{\sigma}} = 21.6$ mΩ: $Q = 12\,900$. Superconducting niobium in accelerators reaches $10^{10}$: it rings for about a second.
}
# Tantangan ¦ Challenges
{ (Menuju Planck) Beri tiap mode energi rata-rata $k_BT$ dan hitung energi per volume per frekuensi di kotak bersuhu $T$. Apa yang salah, dan apa yang diganti Planck? ¦ (Towards Planck) Give each mode an average energy $k_BT$ and find the energy per volume per frequency in a box at temperature $T$. What goes wrong, and what did Planck change?
. $u(f) = \frac{8\pi f^2}{c^3}k_BT$, yang totalnya tak hingga: tiap oven akan memancarkan sinar X. ¦ $u(f) = \frac{8\pi f^2}{c^3}k_BT$, whose total is infinite: every oven would shine X-rays.
. Planck: energi mode hanya kelipatan $hf$. Rata-ratanya $\frac{\sum nhfe^{-nhf/kT}}{\sum e^{-nhf/kT}} = \frac{hf}{e^{hf/kT}-1}$, sama dengan $k_BT$ untuk $f$ kecil dan mati untuk $f$ besar. $\blacksquare$ Hitungan modenya nggak berubah sama sekali. ¦ Planck: a mode's energy comes only in multiples of $hf$. The average is $\frac{\sum nhfe^{-nhf/kT}}{\sum e^{-nhf/kT}} = \frac{hf}{e^{hf/kT}-1}$, equal to $k_BT$ for small $f$ and dead for large $f$. $\blacksquare$ The counting of modes does not change at all.
}
{ (Resonansi Schumann) Bumi dan ionosfernya adalah rongga berbentuk kulit bola tipis. Buktikan $f_l = \frac{c}{2\pi R}\sqrt{l(l+1)}$ dan hitung $f_1$ untuk $R = 6371$ km. ¦ (Schumann resonances) The Earth and its ionosphere are a cavity shaped like a thin spherical shell. Prove that $f_l = \frac{c}{2\pi R}\sqrt{l(l+1)}$ and work out $f_1$ for $R = 6371$ km.
. Kulitnya jauh lebih tipis dari $\lambda$, jadi $E_r$ nggak bergantung pada $r$ dan persamaan gelombangnya hanya di permukaan bola: $\nabla^2_{bola}E_r = -\frac{\omega^2}{c^2}E_r$. Nilai eigen Laplacian di bola berjari-jari $R$ adalah $-\frac{l(l+1)}{R^2}$ (sama dengan [momentum sudut](#/quantum/lessons/ku-hidrogen)). $\blacksquare$ ¦ The shell is much thinner than $\lambda$, so $E_r$ does not depend on $r$ and the wave equation lives on the sphere only: $\nabla^2_{sphere}E_r = -\frac{\omega^2}{c^2}E_r$. The Laplacian on a sphere of radius $R$ has eigenvalues $-\frac{l(l+1)}{R^2}$ (the same as for [angular momentum](#/quantum/lessons/ku-hidrogen)). $\blacksquare$
. $f_1 = 7.49\sqrt2 = 10.6$ Hz. Yang terukur 7.8 Hz: ionosfernya konduktor yang buruk, jadi gelombangnya lebih lambat. Petir di seluruh dunia yang membunyikannya. ¦ $f_1 = 7.49\sqrt2 = 10.6$ Hz. The measured value is 7.8 Hz: the ionosphere is a poor conductor, so the wave is slower. Lightning all over the world rings it.
}
{ (Perturbasi) Manik dielektrik kecil bervolume $v$ ditaruh di tempat $\vec E$ paling besar di kubus TE₁₀₁. Buktikan $\frac{\Delta f}{f} \approx -\frac{3(\varepsilon_r-1)}{\varepsilon_r+2}\cdot\frac{2v}{V}$, lalu jelaskan gunanya. ¦ (Perturbation) A small dielectric bead of volume $v$ is placed where $\vec E$ is greatest in the TE₁₀₁ cube. Prove that $\frac{\Delta f}{f} \approx -\frac{3(\varepsilon_r-1)}{\varepsilon_r+2}\cdot\frac{2v}{V}$, and say what it is good for.
. Untuk osilator tanpa rugi, $\frac Wf$ tetap saat diubah perlahan (invarian adiabatik), jadi $\frac{\Delta f}{f} = \frac{\Delta W}{W}$. ¦ For a lossless oscillator $\frac Wf$ stays fixed under slow change (an adiabatic invariant), so $\frac{\Delta f}{f} = \frac{\Delta W}{W}$.
. Kerja untuk memasukkan bola dengan dipol $p = 3\varepsilon_0v\frac{\varepsilon_r-1}{\varepsilon_r+2}E$ ke medan $E$: $-\frac12pE$, dirata-rata waktu $-\frac14pE_0$. Energinya $W = \frac{\varepsilon_0E_0^2V}{8}$. ¦ The work to bring in a sphere with dipole $p = 3\varepsilon_0v\frac{\varepsilon_r-1}{\varepsilon_r+2}E$ in a field $E$: $-\frac12pE$, or $-\frac14pE_0$ averaged over time. The energy is $W = \frac{\varepsilon_0E_0^2V}{8}$.
= \frac{\Delta f}{f} = -\frac{\frac34\varepsilon_0v\frac{\varepsilon_r-1}{\varepsilon_r+2}E_0^2}{\frac18\varepsilon_0E_0^2V} = -\frac{6v}{V}\cdot\frac{\varepsilon_r-1}{\varepsilon_r+2} \qquad\blacksquare
. Tarik manik di benang sepanjang rongga dan catat frekuensinya: kamu dapat peta $E^2$ di dalam kotak tertutup tanpa memasukkan kabel. ¦ Pull a bead on a thread through the cavity and record the frequency: you get a map of $E^2$ inside a closed box without putting in a wire.
}
? Kotak dikecilkan jadi setengah di semua sisi. Frekuensinya? ¦ A box is halved in every dimension. Its frequencies?
+ 2 kali ¦ 2 times
- 8 kali ¦ 8 times
- $\frac12$ kali ¦ $\frac12$ times
- Tetap ¦ Unchanged
^ Maxwell nggak punya skala panjang sendiri. ¦ Maxwell has no length scale of its own.
? Di frekuensi dua kali, kepadatan modenya? ¦ At twice the frequency, the density of modes is?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- 8 kali ¦ 8 times
- Tetap ¦ Unchanged
^ $\propto f^2$. Jumlah totalnya 8 kali. ¦ $\propto f^2$. The total count is 8 times.
? Rongga yang sama dari logam dengan $\sigma$ 4 kali lebih besar. Q? ¦ The same cavity in a metal with 4 times the $\sigma$. Its Q?
+ 2 kali ¦ 2 times
- 4 kali ¦ 4 times
- $\frac12$ kali ¦ $\frac12$ times
- Tetap ¦ Unchanged
^ $R_s \propto \frac{1}{\sqrt\sigma}$.
? Mode terendah kotak dengan $b < a < d$? ¦ The lowest mode of a box with $b < a < d$?
+ TE₁₀₁
- TM₁₁₁
- TE₀₁₁
- TE₁₁₁
^ Indeks nol di sisi terpendek. ¦ The zero index goes with the shortest side.
? Kapan energi di rongga seluruhnya magnetis? ¦ When is the energy in a cavity all magnetic?
+ Dua kali tiap periode ¦ Twice per period
- Nggak pernah ¦ Never
- Selalu ¦ Always
- Hanya kalau ada rugi ¦ Only with loss
^ $\vec E$ dan $\vec H$ berbeda fase $90°$, seperti LC. ¦ $\vec E$ and $\vec H$ are $90°$ apart, as in an LC circuit.
? Bola logam kecil ditaruh di tempat $\vec H$ besar dan $\vec E \approx 0$. Frekuensinya? ¦ A small metal ball sits where $\vec H$ is large and $\vec E \approx 0$. The frequency?
+ Naik ¦ Rises
- Turun ¦ Falls
- Tetap ¦ Stays
- Terbelah dua ¦ Splits in two
^ Ia mengusir medan magnet: kerja positif, seperti mengurangi induktansi. ¦ It expels the magnetic field: positive work, like lowering an inductance.
`),
];
