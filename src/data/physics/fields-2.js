// Electromagnetics, part 2: waves in lossy matter, reflection, transmission lines, resonators, waveguides, cavities. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const GUIDED = [
lesson('eg-rugi', 'eg-gelombang', 'Media rugi-rugi dan plasma ¦ Lossy media and plasma', 'Satu bilangan kompleks menjelaskan pelindung ponsel, kapal selam yang tuli, dan radio AM yang memantul di langit malam. ¦ One complex number explains phone shields, deaf submarines and AM radio bouncing off the night sky.', String.raw`
. Di konduktor, medan menggerakkan muatan dan muatan membakar energi. Dalam fasor semuanya masuk ke satu huruf: $\nabla\times\vec H = \sigma\vec E + j\omega\varepsilon\vec E = j\omega\varepsilon_c\vec E$. ¦ In a conductor the field moves charges and the charges burn energy. In phasors all of that goes into one letter: $\nabla\times\vec H = \sigma\vec E + j\omega\varepsilon\vec E = j\omega\varepsilon_c\vec E$.
= \varepsilon_c = \varepsilon - j\frac\sigma\omega, \qquad jk = \alpha + j\beta = j\omega\sqrt{\mu\varepsilon_c}
. Semua hasil gelombang bidang tetap berlaku, dengan $k$ dan $\eta$ kompleks. $\alpha$ meredam, $\beta$ memutar fase. ¦ Every plane-wave result still holds, with complex $k$ and $\eta$. $\alpha$ damps, $\beta$ turns the phase.
# Konduktor yang baik ¦ Good conductors
{! Kalau $\sigma \gg \omega\varepsilon$, maka $\alpha = \beta = \frac1\delta$ dengan $\delta = \sqrt{\frac{2}{\omega\mu\sigma}}$, dan $\eta = (1+j)R_s$ dengan $R_s = \frac{1}{\sigma\delta}$. ¦ If $\sigma \gg \omega\varepsilon$, then $\alpha = \beta = \frac1\delta$ with $\delta = \sqrt{\frac{2}{\omega\mu\sigma}}$, and $\eta = (1+j)R_s$ with $R_s = \frac{1}{\sigma\delta}$.
. **Asumsi:** hukum Ohm berlaku pada frekuensi itu, dan bahannya jauh lebih tebal dari $\delta$. ¦ **Assumption:** Ohm's law holds at that frequency, and the material is much thicker than $\delta$.
. $jk = \sqrt{j\omega\mu\cdot j\omega\varepsilon_c} \approx \sqrt{j\omega\mu\sigma}$, dan $\sqrt j = \frac{1+j}{\sqrt2}$, jadi $jk = (1+j)\sqrt{\frac{\omega\mu\sigma}{2}}$. ¦ Here $jk = \sqrt{j\omega\mu\cdot j\omega\varepsilon_c} \approx \sqrt{j\omega\mu\sigma}$, and $\sqrt j = \frac{1+j}{\sqrt2}$, so $jk = (1+j)\sqrt{\frac{\omega\mu\sigma}{2}}$.
. $\eta = \sqrt{\frac{j\omega\mu}{\sigma}} = (1+j)\sqrt{\frac{\omega\mu}{2\sigma}} = \frac{1+j}{\sigma\delta}$. $\blacksquare$ ¦ Likewise $\eta = \sqrt{\frac{j\omega\mu}{\sigma}} = (1+j)\sqrt{\frac{\omega\mu}{2\sigma}} = \frac{1+j}{\sigma\delta}$. $\blacksquare$
. $R_s$ persis resistansi lapisan setebal $\delta$ per persegi. Rugi tiap luas dinding logam: $\frac12R_s|H_t|^2$. Rumus ini dipakai di semua saluran, pandu gelombang, dan rongga nanti. ¦ $R_s$ is just the resistance per square of a layer $\delta$ thick. The loss per area of a metal wall is $\frac12R_s|H_t|^2$. Every line, waveguide and cavity later on uses it.
. **Batas berlakunya:** di logam dingin yang sangat murni jarak bebas elektron melebihi $\delta$ (efek kulit anomali), dan di cahaya tampak logam lebih mirip plasma. ¦ **Where it stops:** in very pure cold metal the electrons' free path exceeds $\delta$ (the anomalous skin effect), and in visible light a metal is more like a plasma.
}
& eg-kulit Medan yang masuk ke tembaga pada satu saat. Geser fasenya: gelombangnya mati sebelum sempat satu panjang gelombang. ¦ The field entering copper at one instant. Move the phase: the wave dies before completing one wavelength.
{= Pelindung aluminium 0.5 mm ($\sigma = 3.77\cdot10^7$ S/m) di 1 MHz. Berapa dB ia meredam gelombang jauh? ¦ A 0.5 mm aluminium shield ($\sigma = 3.77\cdot10^7$ S/m) at 1 MHz. By how many dB does it weaken a distant wave?
. $\delta = 82$ µm, jadi penyerapannya $8.686\cdot\frac{500}{82} = 53$ dB. ¦ $\delta = 82$ µm, so absorption is $8.686\cdot\frac{500}{82} = 53$ dB.
. Pantulan di kedua permukaan: $R_s = 0.32$ mΩ, $|\eta| = 0.46$ mΩ, dan medan yang lolos kedua batas $\frac{4|\eta|}{\eta_0} = 4.9\cdot10^{-6}$, yaitu 106 dB. Totalnya 159 dB: foil dapur cukup untuk pelindung apa pun. **Yang bocor selalu celahnya.** ¦ Reflection at both faces: $R_s = 0.32$ mΩ, $|\eta| = 0.46$ mΩ, and the field that passes both is $\frac{4|\eta|}{\eta_0} = 4.9\cdot10^{-6}$, or 106 dB. In total 159 dB: kitchen foil would do for any shield. **What leaks is always the gaps.**
}
# Plasma ¦ Plasma
{! Gas elektron bebas berkerapatan $n$ punya $\varepsilon = \varepsilon_0\left(1 - \frac{\omega_p^2}{\omega^2}\right)$ dengan $\omega_p^2 = \frac{ne^2}{m\varepsilon_0}$. Di bawah $\omega_p$ gelombang nggak bisa lewat. Di atasnya $v_pv_g = c^2$. ¦ A gas of free electrons of density $n$ has $\varepsilon = \varepsilon_0\left(1 - \frac{\omega_p^2}{\omega^2}\right)$ with $\omega_p^2 = \frac{ne^2}{m\varepsilon_0}$. Below $\omega_p$ waves cannot pass. Above it $v_pv_g = c^2$.
. **Asumsi:** tumbukan diabaikan, ionnya diam, tanpa medan magnet luar. ¦ **Assumption:** no collisions, ions at rest, no external magnetic field.
. $m\ddot{\vec x} = -e\vec E$ memberi $\vec x = \frac{e\vec E}{m\omega^2}$ dan $\vec P = -ne\vec x = -\frac{ne^2}{m\omega^2}\vec E$. Jadi $\vec D = \varepsilon_0\vec E + \vec P$ seperti yang ditulis. ¦ $m\ddot{\vec x} = -e\vec E$ gives $\vec x = \frac{e\vec E}{m\omega^2}$ and $\vec P = -ne\vec x = -\frac{ne^2}{m\omega^2}\vec E$. So $\vec D = \varepsilon_0\vec E + \vec P$ is as stated.
. $k^2 = \omega^2\mu_0\varepsilon$ memberi $\omega^2 = \omega_p^2 + c^2k^2$. Untuk $\omega < \omega_p$, $k$ imajiner: medan mati, dan karena nggak ada rugi, semuanya dipantulkan. ¦ $k^2 = \omega^2\mu_0\varepsilon$ gives $\omega^2 = \omega_p^2 + c^2k^2$. For $\omega < \omega_p$, $k$ is imaginary: the field dies, and since nothing is lost, everything is reflected.
. Turunkan: $2\omega\,d\omega = 2c^2k\,dk$, jadi $\frac\omega k\cdot\frac{d\omega}{dk} = c^2$. $\blacksquare$ ¦ Differentiate: $2\omega\,d\omega = 2c^2k\,dk$, so $\frac\omega k\cdot\frac{d\omega}{dk} = c^2$. $\blacksquare$
. **Batas berlakunya:** $v_p > c$ nggak melanggar relativitas: puncak gelombang tunak nggak membawa kabar. Kabar berjalan paling cepat dengan muka sinyalnya, tepat $c$. ¦ **Where it stops:** $v_p > c$ does not break relativity: the crests of a steady wave carry no news. News travels at most at the speed of the signal's front, exactly $c$.
}
{= Ionosfer malam punya $n = 10^{12}$ /m³. Kenapa radio AM (1 MHz) terdengar dari negara lain dan FM (100 MHz) nggak? ¦ The night ionosphere has $n = 10^{12}$ /m³. Why can AM radio (1 MHz) be heard from another country and FM (100 MHz) not?
. $f_p = \frac{1}{2\pi}\sqrt{\frac{ne^2}{m\varepsilon_0}} = 9.0$ MHz. AM jauh di bawahnya dan dipantulkan. FM di atasnya dan lolos ke angkasa: $n = \sqrt{1 - 0.0081} = 0.996$. ¦ $f_p = \frac{1}{2\pi}\sqrt{\frac{ne^2}{m\varepsilon_0}} = 9.0$ MHz. AM is far below it and is reflected. FM is above it and escapes into space: $n = \sqrt{1 - 0.0081} = 0.996$.
. Datang miring dengan sudut $\theta$ dari vertikal, syaratnya $f\cos\theta < f_p$. Radio amatir memilih frekuensinya dengan rumus itu tiap malam. ¦ Arriving at an angle $\theta$ from the vertical the condition is $f\cos\theta < f_p$. Radio amateurs choose their frequency with that formula every night.
}
# Tantangan ¦ Challenges
{ Kapal selam mendengar siaran 10 kHz. Air laut: $\sigma = 4$ S/m. Sedalam apa sinyalnya sudah turun 60 dB? Kenapa nggak pakai 1 MHz saja? ¦ A submarine listens to a 10 kHz transmission. Seawater: $\sigma = 4$ S/m. At what depth is the signal down by 60 dB? Why not simply use 1 MHz?
. $\delta = \sqrt{\frac{2}{2\pi\cdot10^4\cdot4\pi\cdot10^{-7}\cdot4}} = 2.52$ m. 60 dB $= 6.9\delta = 17$ m. ¦ $\delta = \sqrt{\frac{2}{2\pi\cdot10^4\cdot4\pi\cdot10^{-7}\cdot4}} = 2.52$ m. 60 dB $= 6.9\delta = 17$ m.
. Di 1 MHz $\delta$ sepuluh kali lebih kecil: 1.7 m. Angkatan laut malah turun ke 76 Hz ($\delta = 29$ m), dengan antena puluhan kilometer dan beberapa bit per menit. ¦ At 1 MHz $\delta$ is ten times smaller: 1.7 m. Navies went down to 76 Hz instead ($\delta = 29$ m), with antennas tens of kilometres long and a few bits per minute.
}
{ (GPS) Isi elektron sepanjang jalan adalah $N = \int n\,ds$ (per m²). Buktikan sinyal di frekuensi $f$ terlambat $\Delta t = \frac{40.3N}{cf^2}$ (SI). Berapa meter galatnya di 1575 MHz untuk $N = 10^{17}$, dan bagaimana dua frekuensi menghapusnya? ¦ (GPS) The electron content along the path is $N = \int n\,ds$ (per m²). Prove that a signal at frequency $f$ is late by $\Delta t = \frac{40.3N}{cf^2}$ (SI). How many metres of error is that at 1575 MHz for $N = 10^{17}$, and how do two frequencies remove it?
. $v_g = c\sqrt{1 - \frac{f_p^2}{f^2}}$, jadi $\frac{1}{v_g} \approx \frac1c\left(1 + \frac{f_p^2}{2f^2}\right)$. Dengan $f_p^2 = \frac{ne^2}{4\pi^2m\varepsilon_0} = 80.6n$: integralkan. $\blacksquare$ ¦ $v_g = c\sqrt{1 - \frac{f_p^2}{f^2}}$, so $\frac{1}{v_g} \approx \frac1c\left(1 + \frac{f_p^2}{2f^2}\right)$. With $f_p^2 = \frac{ne^2}{4\pi^2m\varepsilon_0} = 80.6n$: integrate. $\blacksquare$
. $\frac{40.3\cdot10^{17}}{(1.575\cdot10^9)^2} = 1.62$ m. Ukur waktu tiba $t_1, t_2$ di dua frekuensi: $t_i = t_0 + \frac{K}{f_i^2}$, dua persamaan, dua yang nggak diketahui. ¦ $\frac{40.3\cdot10^{17}}{(1.575\cdot10^9)^2} = 1.62$ m. Measure arrival times $t_1, t_2$ at two frequencies: $t_i = t_0 + \frac{K}{f_i^2}$, two equations, two unknowns.
}
{ Kawat tembaga berdiameter 1 mm ($\sigma = 5.96\cdot10^7$ S/m). Resistansi per meternya di DC dan di 10 MHz? Buktikan bahwa untuk luas penampang tembaga yang sama, $m$ kawat halus terpisah lebih baik daripada satu, dan sebut syaratnya. ¦ A copper wire of 1 mm diameter ($\sigma = 5.96\cdot10^7$ S/m). Its resistance per metre at DC and at 10 MHz? Prove that for the same copper area $m$ separate fine wires beat one, and state the condition.
. DC: $\frac{1}{\sigma\pi r^2} = 21.4$ mΩ. Di 10 MHz $\delta = 20.6$ µm: $\frac{1}{\sigma\cdot2\pi r\delta} = 259$ mΩ, dua belas kali lebih besar. ¦ DC: $\frac{1}{\sigma\pi r^2} = 21.4$ mΩ. At 10 MHz $\delta = 20.6$ µm: $\frac{1}{\sigma\cdot2\pi r\delta} = 259$ mΩ, twelve times more.
. $m$ kawat berjari-jari $\frac{r}{\sqrt m}$ punya keliling total $\sqrt m\cdot2\pi r$, jadi resistansinya $\sqrt m$ kali lebih kecil. $\blacksquare$ Syaratnya arus terbagi rata, jadi kawatnya harus dianyam supaya masing-masing bergantian di luar (kawat Litz). Tanpa anyaman, medan tetangganya mendorong arus keluar lagi. ¦ $m$ wires of radius $\frac{r}{\sqrt m}$ have a total circumference $\sqrt m\cdot2\pi r$, so the resistance is $\sqrt m$ times lower. $\blacksquare$ The condition is an even split of current, so the strands must be woven to take turns on the outside (Litz wire). Without weaving, the field of the neighbours pushes the current outwards again.
}
? Setelah tiga kedalaman kulit, amplitudo medannya tinggal? ¦ After three skin depths the field amplitude is down to?
+ 5%
- 33%
- 0.25%
- 14%
^ $e^{-3}$. Dayanya $e^{-6}$. ¦ $e^{-3}$. The power is $e^{-6}$.
? Di konduktor yang baik, $\vec H$ tertinggal dari $\vec E$ sebesar? ¦ In a good conductor $\vec H$ lags $\vec E$ by?
+ $45°$
- $0°$
- $90°$
- $180°$
^ Fase $\eta = (1+j)R_s$. ¦ The phase of $\eta = (1+j)R_s$.
? $R_s$ berubah dengan frekuensi seperti? ¦ $R_s$ changes with frequency as?
+ $\sqrt f$
- $f$
- $\frac{1}{\sqrt f}$
- Tetap ¦ Constant
^ $\frac{1}{\sigma\delta}$.
? Kerapatan elektron naik 4 kali. Frekuensi plasmanya? ¦ The electron density rises 4 times. The plasma frequency?
+ 2 kali ¦ 2 times
- 4 kali ¦ 4 times
- 16 kali ¦ 16 times
- $\frac12$ kali ¦ $\frac12$ times
^ $\omega_p \propto \sqrt n$.
? Gelombang di $f = 0.5f_p$ masuk plasma tebal tanpa tumbukan. Dayanya? ¦ A wave at $f = 0.5f_p$ enters thick collisionless plasma. Its power is?
+ Dipantulkan semuanya ¦ All reflected
- Diserap semuanya ¦ All absorbed
- Diteruskan semuanya ¦ All transmitted
- Separuh-separuh ¦ Split in half
^ Medannya masuk sedikit, tapi $\bar S = 0$ karena $\eta$ imajiner. ¦ The field enters a little, but $\bar S = 0$ since $\eta$ is imaginary.
? Kabut nggak menghalangi radar 3 GHz, tembaga setipis kertas menghalanginya. Bedanya terutama? ¦ Fog does not stop a 3 GHz radar, copper as thin as paper does. The main difference?
+ $\frac{\sigma}{\omega\varepsilon}$
- Kerapatan massa ¦ The mass density
- Warna ¦ The colour
- Suhunya ¦ The temperature
^ Untuk tembaga nilainya $10^8$. ¦ For copper it is $10^8$.
`),

lesson('eg-fresnel', 'eg-gelombang', 'Pantulan dan pembiasan ¦ Reflection and refraction', 'Empat syarat batas, dan keluarlah hukum Snellius, silau di aspal, dan cermin yang lebih baik dari perak. ¦ Four boundary conditions, and out come Snell\'s law, glare on the road, and mirrors better than silver.', String.raw`
. Gelombang datang dengan sudut $\theta_1$ ke batas dua bahan bening. Sebagian memantul, sebagian lewat. Syarat di batas menentukan semuanya, tanpa satu pun asumsi tambahan. ¦ A wave arrives at an angle $\theta_1$ on the boundary of two clear materials. Some reflects, some passes. The boundary conditions fix everything, without one extra assumption.
# Koefisien Fresnel ¦ The Fresnel coefficients
{! Fase yang cocok di seluruh batas memaksa $\theta_r = \theta_1$ dan $n_1\sin\theta_1 = n_2\sin\theta_2$. Untuk $\vec E$ tegak lurus bidang datang ($s$) dan sejajar bidang datang ($p$): ¦ Matching phase along the whole boundary forces $\theta_r = \theta_1$ and $n_1\sin\theta_1 = n_2\sin\theta_2$. For $\vec E$ perpendicular ($s$) and parallel ($p$) to the plane of incidence:
= r_s = \frac{n_1\cos\theta_1 - n_2\cos\theta_2}{n_1\cos\theta_1 + n_2\cos\theta_2}, \qquad r_p = \frac{n_2\cos\theta_1 - n_1\cos\theta_2}{n_2\cos\theta_1 + n_1\cos\theta_2}
. **Asumsi:** bahan linear nonmagnetik, batas rata dan tajam, tanpa muatan atau arus bebas. ¦ **Assumption:** linear, non-magnetic materials, a flat sharp boundary, no free charge or current.
. Syarat batas harus benar di **setiap** titik $x$ di permukaan. Itu hanya mungkin kalau ketiga $e^{-jk_xx}$ sama: $k_1\sin\theta_1 = k_1\sin\theta_r = k_2\sin\theta_2$. ¦ The boundary conditions must hold at **every** point $x$ of the surface. That is possible only if all three $e^{-jk_xx}$ agree: $k_1\sin\theta_1 = k_1\sin\theta_r = k_2\sin\theta_2$.
. Untuk $s$: $E_t$ kontinu memberi $1 + r = t$. $H_t$ kontinu memberi $\frac{\cos\theta_1}{\eta_1}(1 - r) = \frac{\cos\theta_2}{\eta_2}t$, dengan $\frac1\eta \propto n$. Selesaikan. Untuk $p$ peran $\vec E$ dan $\vec H$ bertukar, jadi $\frac{\cos\theta}{\eta}$ diganti $\eta\cos\theta$. $\blacksquare$ ¦ For $s$: continuous $E_t$ gives $1 + r = t$. Continuous $H_t$ gives $\frac{\cos\theta_1}{\eta_1}(1 - r) = \frac{\cos\theta_2}{\eta_2}t$, with $\frac1\eta \propto n$. Solve. For $p$ the roles of $\vec E$ and $\vec H$ swap, so $\frac{\cos\theta}{\eta}$ becomes $\eta\cos\theta$. $\blacksquare$
. (Tanda $r_p$ di sini untuk komponen sejajar permukaan dibalik; buku lain memakai tanda berlawanan. $R = |r|^2$ sama di semua buku.) ¦ (The sign of $r_p$ here is a convention; other books use the opposite one. $R = |r|^2$ is the same in all of them.)
. **Batas berlakunya:** batas yang kasar atau berubah perlahan dalam jarak lebih dari $\lambda$ nggak memantul begini. Mata ngengat memakai itu supaya nggak berkilat. ¦ **Where it stops:** a rough boundary, or one that changes gradually over more than $\lambda$, does not reflect like this. A moth's eye uses that to avoid glinting.
}
{= Cahaya dari udara ke kaca ($n = 1.5$). Berapa persen yang memantul di sudut $0°$ dan $60°$? ¦ Light goes from air into glass ($n = 1.5$). What percentage reflects at $0°$ and at $60°$?
. Tegak lurus: $\left(\frac{0.5}{2.5}\right)^2 = 4\%$. ¦ Head on: $\left(\frac{0.5}{2.5}\right)^2 = 4\%$.
. Di $60°$, $n_2\cos\theta_2 = \sqrt{2.25 - 0.75} = 1.225$: $R_s = \left(\frac{0.5-1.225}{1.725}\right)^2 = 17.7\%$, $R_p = 0.18\%$. Silau di aspal hampir seluruhnya $s$, dan kacamata polaroid membuang tepat itu. ¦ At $60°$, $n_2\cos\theta_2 = \sqrt{2.25 - 0.75} = 1.225$: $R_s = \left(\frac{0.5-1.225}{1.725}\right)^2 = 17.7\%$, $R_p = 0.18\%$. Glare from the road is almost all $s$, and polaroid glasses remove exactly that.
}
& eg-fresnel-kurva Bagian daya yang memantul terhadap sudut datang. Geser $\frac{n_2}{n_1}$ ke bawah 1 dan pantulan total muncul. ¦ The share of power reflected against the angle of incidence. Move $\frac{n_2}{n_1}$ below 1 and total reflection appears.
# Dua sudut istimewa ¦ Two special angles
{! $r_p = 0$ tepat di sudut Brewster, $\tan\theta_B = \frac{n_2}{n_1}$. Kalau $n_1 > n_2$, di atas $\sin\theta_c = \frac{n_2}{n_1}$ semua daya memantul, tapi medannya tetap masuk sedalam $d = \frac{\lambda_0}{2\pi\sqrt{n_1^2\sin^2\theta_1 - n_2^2}}$. ¦ $r_p = 0$ exactly at Brewster's angle, $\tan\theta_B = \frac{n_2}{n_1}$. If $n_1 > n_2$, above $\sin\theta_c = \frac{n_2}{n_1}$ all the power reflects, yet the field still enters to a depth $d = \frac{\lambda_0}{2\pi\sqrt{n_1^2\sin^2\theta_1 - n_2^2}}$.
. **Asumsi:** sama seperti sebelumnya, bahan kedua cukup tebal. ¦ **Assumption:** as before, with a thick second material.
. $r_p = 0$: $n_2\cos\theta_1 = n_1\cos\theta_2$. Kalikan dengan Snellius: $\sin\theta_1\cos\theta_1 = \sin\theta_2\cos\theta_2$, jadi $\sin2\theta_1 = \sin2\theta_2$ dan $\theta_1 + \theta_2 = 90°$. Lalu $n_1\sin\theta_1 = n_2\cos\theta_1$. ¦ $r_p = 0$: $n_2\cos\theta_1 = n_1\cos\theta_2$. Multiply with Snell: $\sin\theta_1\cos\theta_1 = \sin\theta_2\cos\theta_2$, so $\sin2\theta_1 = \sin2\theta_2$ and $\theta_1 + \theta_2 = 90°$. Then $n_1\sin\theta_1 = n_2\cos\theta_1$.
. Di atas $\theta_c$: $k_{z2} = \frac{2\pi}{\lambda_0}\sqrt{n_2^2 - n_1^2\sin^2\theta_1}$ imajiner. Medannya $e^{-z/d}$, dan $r$ berbentuk $\frac{a - jb}{a + jb}$ dengan $a, b$ real, jadi $|r| = 1$. $\blacksquare$ ¦ Above $\theta_c$: $k_{z2} = \frac{2\pi}{\lambda_0}\sqrt{n_2^2 - n_1^2\sin^2\theta_1}$ is imaginary. The field goes as $e^{-z/d}$, and $r$ has the form $\frac{a - jb}{a + jb}$ with real $a, b$, so $|r| = 1$. $\blacksquare$
. **Batas berlakunya:** dekatkan kaca lain sampai jaraknya sekitar $d$ dan cahayanya melompati celah: penerowongan yang sama persis dengan di [mekanika kuantum](#/quantum/lessons/ku-terobos). ¦ **Where it stops:** bring another piece of glass within about $d$ and the light jumps the gap: the very same tunnelling as in [quantum mechanics](#/quantum/lessons/ku-terobos).
}
{= Prisma kaca $n = 1.5$ memantulkan laser 633 nm di $45°$. Total? Seberapa dalam medannya keluar? ¦ A glass prism with $n = 1.5$ reflects a 633 nm laser at $45°$. Totally? How far out does the field reach?
. $\theta_c = 41.8° < 45°$, jadi pantulannya total. $d = \frac{633}{2\pi\sqrt{1.125 - 1}} = 285$ nm. ¦ $\theta_c = 41.8° < 45°$, so the reflection is total. $d = \frac{633}{2\pi\sqrt{1.125 - 1}} = 285$ nm.
. Alur sidik jarimu menyentuh lapisan setebal itu dan lembahnya nggak: begitulah pemindai sidik jari optik melihat. ¦ The ridges of a fingerprint touch that layer and the valleys do not: that is how an optical fingerprint reader sees.
}
# Tantangan ¦ Challenges
{ (Cermin Bragg) $N$ pasang lapisan $\frac\lambda4$ dengan indeks $n_H$ dan $n_L$, di udara, di atas alas berindeks 1. Buktikan $R = \left(\frac{1 - q}{1 + q}\right)^2$ dengan $q = \left(\frac{n_H}{n_L}\right)^{2N}$. Berapa $1 - R$ untuk $N = 10$, $n_H = 2.3$, $n_L = 1.46$? ¦ (The Bragg mirror) $N$ pairs of $\frac\lambda4$ layers with indices $n_H$ and $n_L$, in air, on a base of index 1. Prove that $R = \left(\frac{1 - q}{1 + q}\right)^2$ with $q = \left(\frac{n_H}{n_L}\right)^{2N}$. What is $1 - R$ for $N = 10$, $n_H = 2.3$, $n_L = 1.46$?
. Lapisan $\frac\lambda4$ berindeks $n$ mengubah beban $\eta_L$ menjadi $\frac{\eta^2}{\eta_L}$, atau dalam indeks: $Y \to \frac{n^2}{Y}$. Satu pasang: $Y \to \left(\frac{n_H}{n_L}\right)^2Y$. Mulai dari $Y = 1$, setelah $N$ pasang $Y = q$, dan $r = \frac{1-Y}{1+Y}$. $\blacksquare$ ¦ A $\frac\lambda4$ layer of index $n$ turns a load $\eta_L$ into $\frac{\eta^2}{\eta_L}$, or in terms of index $Y \to \frac{n^2}{Y}$. One pair: $Y \to \left(\frac{n_H}{n_L}\right)^2Y$. Starting from $Y = 1$, after $N$ pairs $Y = q$, and $r = \frac{1-Y}{1+Y}$. $\blacksquare$
. $q = 1.575^{20} = 8860$, $1 - R \approx \frac4q = 0.045\%$. Perak kehilangan 2 sampai 5%. Cermin laser selalu begini, dan hanya bagus di sekitar satu warna. ¦ $q = 1.575^{20} = 8860$, $1 - R \approx \frac4q = 0.045\%$. Silver loses 2 to 5%. Laser mirrors are always made this way, and are good only around one colour.
}
{ (Penyerap radar Salisbury) Selembar bahan resistif tipis dipasang $\frac\lambda4$ di depan logam. Berapa resistansi per perseginya supaya **nggak ada** yang memantul? Kenapa harus $\frac\lambda4$? ¦ (The Salisbury screen) A thin resistive sheet is placed $\frac\lambda4$ in front of metal. Which resistance per square makes the reflection **vanish**? Why $\frac\lambda4$?
. Logam ($\eta = 0$) dilihat dari jarak $\frac\lambda4$ tampak tak hingga: medan listriknya maksimum di sana. Lembaran $R_\square$ paralel dengan tak hingga adalah $R_\square$ saja, dan $r = \frac{R_\square - \eta_0}{R_\square + \eta_0} = 0$ untuk $R_\square = 377$ Ω. $\blacksquare$ ¦ Metal ($\eta = 0$) seen from $\frac\lambda4$ away looks infinite: the electric field peaks there. A sheet $R_\square$ in parallel with infinity is just $R_\square$, and $r = \frac{R_\square - \eta_0}{R_\square + \eta_0} = 0$ for $R_\square = 377$ Ω. $\blacksquare$
. Ditempel langsung di logam ia nggak berguna: di sana $E = 0$, jadi nggak ada yang bisa membakar energinya. ¦ Glued straight onto the metal it is useless: there $E = 0$, so nothing can burn the energy.
}
{ Tumpuk 10 kaca ($n = 1.5$) di sudut Brewster. Hitung polarisasi cahaya yang lolos, dengan mengabaikan pantulan ganda. ¦ Stack 10 glass plates ($n = 1.5$) at Brewster's angle. Work out the polarisation of the light that passes, ignoring multiple reflections.
. $p$ lolos 100%. Untuk $s$ di sudut Brewster $r_s = -\frac{n^2-1}{n^2+1}$: karena $\cos\theta_1 = \frac{1}{\sqrt{1+n^2}}$ dan $n\cos\theta_2 = \frac{n^2}{\sqrt{1+n^2}}$. $R_s = 14.8\%$. ¦ $p$ passes 100%. For $s$ at Brewster's angle $r_s = -\frac{n^2-1}{n^2+1}$: since $\cos\theta_1 = \frac{1}{\sqrt{1+n^2}}$ and $n\cos\theta_2 = \frac{n^2}{\sqrt{1+n^2}}$. $R_s = 14.8\%$.
. Dua puluh permukaan: $0.852^{20} = 4.1\%$. Derajat polarisasi $\frac{1 - 0.041}{1 + 0.041} = 92\%$. (Pantulan ganda menurunkannya.) ¦ Twenty surfaces: $0.852^{20} = 4.1\%$. The degree of polarisation is $\frac{1 - 0.041}{1 + 0.041} = 92\%$. (Multiple reflections lower it.)
}
? Yang menentukan hukum Snellius? ¦ What decides Snell's law?
+ Fase harus cocok di sepanjang batas ¦ Phase must match along the boundary
- Besar $E$ harus kontinu ¦ The size of $E$ must be continuous
- Kekekalan energi ¦ Conservation of energy
- Jenis polarisasinya ¦ The type of polarisation
^ Itu sebabnya hukumnya sama untuk $s$ dan $p$. ¦ That is why it is the same for $s$ and $p$.
? Sudut Brewster air ($n = 1.33$) dari udara? ¦ Brewster's angle of water ($n = 1.33$) from air?
+ $53.1°$
- $48.8°$
- $36.9°$
- $45°$
^ $\arctan1.33$.
? Gelombang memantul dari udara ke kaca, tegak lurus. $\vec E$ pantulannya? ¦ A wave reflects off glass from air, head on. Its reflected $\vec E$?
+ Berbalik tanda ¦ Changes sign
- Searah ¦ Keeps its sign
- Berputar $90°$ ¦ Turns by $90°$
- Nol ¦ Is zero
^ $r = \frac{1-1.5}{2.5} < 0$.
? Intan $n = 2.42$. Sudut kritis ke udara? ¦ Diamond has $n = 2.42$. Its critical angle to air?
+ $24.4°$
- $41.8°$
- $67.5°$
- $65.6°$
^ $\arcsin\frac{1}{2.42}$. Hampir semua cahaya terperangkap dan keluar lewat atas: kilaunya. ¦ $\arcsin\frac{1}{2.42}$. Most light is trapped and leaves through the top: its sparkle.
? Gelombang radio dari udara tegak lurus ke laut (mirip logam). $\vec H$ di permukaan? ¦ Radio waves fall straight onto the sea (nearly a metal). $\vec H$ at the surface?
+ Hampir 2 kali gelombang datang ¦ Almost twice the incident wave
- Hampir nol ¦ Almost zero
- Sama ¦ Equal to it
- Setengahnya ¦ Half of it
^ $E$ hampir nol, $H$ dua kali. ¦ $E$ nearly zero, $H$ doubled.
? $T = |t|^2$ untuk daya yang lewat? ¦ Is $T = |t|^2$ the transmitted power?
+ Salah, $T = \frac{n_2\cos\theta_2}{n_1\cos\theta_1}|t|^2$ ¦ No, $T = \frac{n_2\cos\theta_2}{n_1\cos\theta_1}|t|^2$
- Benar selalu ¦ Always
- Benar hanya untuk $p$ ¦ Only for $p$
- Benar hanya di sudut Brewster ¦ Only at Brewster's angle
^ Berkasnya berubah lebar dan $\eta$ berubah. Paling aman: $T = 1 - R$. ¦ The beam changes width and $\eta$ changes. Safest: $T = 1 - R$.
`),

lesson('eg-tl-waktu', 'eg-saluran', 'Saluran transmisi di ranah waktu ¦ Transmission lines in the time domain', 'Tegangan yang belum tahu ada apa di ujung kabel, dan diagram pantulan yang menghitungnya. ¦ A voltage that does not yet know what is at the end of the cable, and the lattice diagram that keeps count.', String.raw`
. Tekan saklar di ujung kabel 1 m. Selama 5 ns sumbernya **nggak bisa tahu** bebannya apa. Lalu berapa arus yang ia kirim? Dasarnya ada di [Saluran transmisi](#/circuits/lessons/saluran-transmisi); di sini kita buktikan dari medan dan kerjakan kasus yang susah. ¦ Flip a switch at one end of a 1 m cable. For 5 ns the source **cannot know** what the load is. So how much current does it send? The basics are in [Transmission lines](#/circuits/lessons/saluran-transmisi); here we prove them from the fields and do the hard cases.
# Persamaan telegraf ¦ The telegraph equations
{! Dua konduktor sejajar dengan penampang tetap mendukung gelombang TEM yang memenuhi $\frac{\partial V}{\partial z} = -L\frac{\partial I}{\partial t}$ dan $\frac{\partial I}{\partial z} = -C\frac{\partial V}{\partial t}$, dan **selalu** $LC = \mu\varepsilon$. ¦ Two parallel conductors of constant cross-section support a TEM wave obeying $\frac{\partial V}{\partial z} = -L\frac{\partial I}{\partial t}$ and $\frac{\partial I}{\partial z} = -C\frac{\partial V}{\partial t}$, and **always** $LC = \mu\varepsilon$.
. **Asumsi:** konduktor sempurna, dielektrik seragam di seluruh penampang, $E_z = H_z = 0$. ¦ **Assumption:** perfect conductors, a uniform dielectric over the whole cross-section, $E_z = H_z = 0$.
. Karena $H_z = 0$, di tiap penampang $\nabla_t\times\vec E = 0$ dan $\nabla_t\cdot\vec E = 0$: persis masalah elektrostatik. Jadi $V$ di antara konduktor terdefinisi, dan $\vec E(x,y,z,t) = \vec e(x,y)V(z,t)$. ¦ Since $H_z = 0$, in each cross-section $\nabla_t\times\vec E = 0$ and $\nabla_t\cdot\vec E = 0$: exactly an electrostatic problem. So the voltage $V$ between the conductors is well defined, and $\vec E(x,y,z,t) = \vec e(x,y)V(z,t)$.
. Faraday pada persegi tipis $dz$ di antara konduktor: $V(z+dz) - V(z) = -\frac{\partial}{\partial t}(LI\,dz)$. Kekekalan muatan pada sepotong konduktor: $I(z+dz) - I(z) = -\frac{\partial}{\partial t}(CV\,dz)$. ¦ Faraday on a thin rectangle $dz$ between the conductors: $V(z+dz) - V(z) = -\frac{\partial}{\partial t}(LI\,dz)$. Conservation of charge on a piece of conductor: $I(z+dz) - I(z) = -\frac{\partial}{\partial t}(CV\,dz)$.
. Medan TEM memenuhi persamaan gelombang bidang, jadi berjalan dengan $\frac{1}{\sqrt{\mu\varepsilon}}$. Persamaan telegraf memberi $\frac{1}{\sqrt{LC}}$. Keduanya harus sama. $\blacksquare$ ¦ The TEM field obeys the plane-wave equation, so it travels at $\frac{1}{\sqrt{\mu\varepsilon}}$. The telegraph equations give $\frac{1}{\sqrt{LC}}$. They must agree. $\blacksquare$
. Solusinya $V = f(z - vt) + g(z + vt)$, $I = \frac{1}{Z_0}(f - g)$, $Z_0 = \sqrt{\frac LC}$. ¦ The solution is $V = f(z - vt) + g(z + vt)$, $I = \frac{1}{Z_0}(f - g)$, $Z_0 = \sqrt{\frac LC}$.
. **Batas berlakunya:** jalur di PCB (mikrostrip) punya udara di atas dan FR4 di bawah, jadi nggak persis TEM. Dipakai $\varepsilon_{eff}$ di antaranya, dan di atas beberapa GHz ia mulai berubah dengan frekuensi. ¦ **Where it stops:** a PCB trace (microstrip) has air above and FR4 below, so it is not exactly TEM. One uses an $\varepsilon_{eff}$ in between, and above a few GHz it starts to vary with frequency.
}
# Diagram pantulan ¦ The lattice diagram
{! Untuk sumber $V_s$, $R_s$ dan beban resistif $R_L$, deret pantulan berjumlah tepat ke pembagi tegangan biasa $V_s\frac{R_L}{R_s+R_L}$, berapa pun $Z_0$. ¦ For a source $V_s$, $R_s$ and a resistive load $R_L$ the series of reflections adds up exactly to the ordinary voltage divider $V_s\frac{R_L}{R_s+R_L}$, whatever $Z_0$ is.
. **Asumsi:** saluran tanpa rugi, langkah tegangan yang dibiarkan menyala. ¦ **Assumption:** a lossless line, a voltage step that stays on.
. Gelombang pertama $V_1 = V_s\frac{Z_0}{R_s+Z_0}$. Tiap sampai di beban, $V_L$ bertambah $(1+\Gamma_L)$ kali gelombangnya; tiap bolak-balik gelombangnya dikali $\Gamma_L\Gamma_s$: ¦ The first wave is $V_1 = V_s\frac{Z_0}{R_s+Z_0}$. Each arrival adds $(1+\Gamma_L)$ times the wave to $V_L$; each round trip multiplies the wave by $\Gamma_L\Gamma_s$:
= V_L = V_1(1+\Gamma_L)\sum_{n=0}^\infty(\Gamma_L\Gamma_s)^n = \frac{V_1(1+\Gamma_L)}{1-\Gamma_L\Gamma_s}
. Masukkan $\Gamma = \frac{R-Z_0}{R+Z_0}$: $1+\Gamma_L = \frac{2R_L}{R_L+Z_0}$ dan $1 - \Gamma_L\Gamma_s = \frac{2Z_0(R_L+R_s)}{(R_L+Z_0)(R_s+Z_0)}$. Hasil baginya $V_s\frac{R_L}{R_s+R_L}$. $\blacksquare$ ¦ Put in $\Gamma = \frac{R-Z_0}{R+Z_0}$: $1+\Gamma_L = \frac{2R_L}{R_L+Z_0}$ and $1 - \Gamma_L\Gamma_s = \frac{2Z_0(R_L+R_s)}{(R_L+Z_0)(R_s+Z_0)}$. The quotient is $V_s\frac{R_L}{R_s+R_L}$. $\blacksquare$
. **Batas berlakunya:** gerbang logika nggak punya $R_s$ tetap. Untuk beban nonlinear, $\Gamma$ diganti cara grafis (diagram Bergeron) atau simulator. ¦ **Where it stops:** a logic gate has no fixed $R_s$. For nonlinear loads $\Gamma$ is replaced by a graphical method (the Bergeron diagram) or a simulator.
}
{= Driver 3.3 V dengan $R_s = 20$ Ω, jalur 50 Ω sepanjang 1 ns, penerima CMOS (terbuka). Tegangan di penerima? ¦ A 3.3 V driver with $R_s = 20$ Ω, a 50 Ω trace 1 ns long, a CMOS receiver (open). The voltage at the receiver?
. $V_1 = 3.3\cdot\frac{50}{70} = 2.36$ V, $\Gamma_L = 1$, $\Gamma_s = -\frac37$. ¦ $V_1 = 3.3\cdot\frac{50}{70} = 2.36$ V, $\Gamma_L = 1$, $\Gamma_s = -\frac37$.
. Setelah 1 ns: **4.71 V**. Setelah 3 ns: $4.71(1 - \frac37) = 2.69$ V. Setelah 5 ns: 3.56 V. Lalu perlahan ke 3.3 V. Lonjakan pertama bisa merusak masukan, lembahnya bisa terbaca nol kalau ambangnya tinggi. ¦ After 1 ns: **4.71 V**. After 3 ns: $4.71(1 - \frac37) = 2.69$ V. After 5 ns: 3.56 V. Then slowly to 3.3 V. The first peak can damage the input, and the dip can be read as a zero if the threshold is high.
. Obatnya satu resistor 30 Ω di sumber: $\Gamma_s = 0$, gelombang setengah berangkat, dobel di ujung, dan selesai. ¦ The cure is one 30 Ω resistor at the source: $\Gamma_s = 0$, a half-size wave leaves, doubles at the end, and that is that.
}
& eg-pantul Tegangan di beban setelah langkah 1 V, $R_s = 20$ Ω, $Z_0 = 50$ Ω. Geser bebannya. ¦ The voltage at the load after a 1 V step, $R_s = 20$ Ω, $Z_0 = 50$ Ω. Move the load.
{= Jalur 50 Ω berujung pada masukan 2 pF. Bentuk tegangannya, dan tundanya? ¦ A 50 Ω line ends in a 2 pF input. The shape of its voltage, and its delay?
. Setengah kiri rangkaian (gelombang datang $V_+$) setara Thévenin $2V_+$ dengan $Z_0$: itu berlaku untuk **beban apa pun**, karena $V = V_+ + V_-$ dan $I = \frac{V_+-V_-}{Z_0}$ memberi $V = 2V_+ - Z_0I$. ¦ The left part of the circuit (an incident wave $V_+$) is a Thévenin source $2V_+$ behind $Z_0$: that holds for **any load**, since $V = V_+ + V_-$ and $I = \frac{V_+-V_-}{Z_0}$ give $V = 2V_+ - Z_0I$.
. Jadi $V_L = 2V_+\left(1 - e^{-t/\tau}\right)$, $\tau = Z_0C = 100$ ps, dan titik setengahnya terlambat $\tau\ln2 = 69$ ps. ¦ So $V_L = 2V_+\left(1 - e^{-t/\tau}\right)$, $\tau = Z_0C = 100$ ps, and the half point is late by $\tau\ln2 = 69$ ps.
}
# Tantangan ¦ Challenges
{ (Generator pulsa) Kabel terbuka sepanjang $T$ diisi sampai $V$, lalu dihubungkan ke beban $Z_0$. Buktikan bebannya menerima pulsa kotak $\frac V2$ selama tepat $2T$, dan energinya cocok. ¦ (A pulse generator) An open cable of length $T$ is charged to $V$, then connected to a load $Z_0$. Prove that the load receives a square pulse of $\frac V2$ lasting exactly $2T$, and that the energy checks.
. Kabel terisi adalah dua gelombang $\frac V2$ yang berjalan berlawanan. Yang ke kanan langsung masuk ke beban yang cocok. Yang ke kiri memantul utuh di ujung terbuka dan menyusul. Beban melihat $\frac V2$ selama $2T$, lalu kabelnya kosong. $\blacksquare$ ¦ A charged cable is two waves of $\frac V2$ travelling in opposite directions. The one going right enters the matched load at once. The one going left reflects whole at the open end and follows. The load sees $\frac V2$ for $2T$, then the cable is empty. $\blacksquare$
. Energi: $\frac{V^2}{4Z_0}\cdot2T = \frac{V^2T}{2Z_0} = \frac12C_{tot}V^2$, karena $C_{tot} = \frac{T}{Z_0}$. ✓ Pemancar radar pertama bekerja begini. ¦ Energy: $\frac{V^2}{4Z_0}\cdot2T = \frac{V^2T}{2Z_0} = \frac12C_{tot}V^2$, since $C_{tot} = \frac{T}{Z_0}$. ✓ The first radar transmitters worked like this.
}
{ (Reflektometer) Sebuah via di tengah jalur 50 Ω berperilaku seperti kapasitor kecil $C$ ke tanah. Langkah 1 V lewat. Buktikan luas lekukan pantulannya $-\frac{Z_0C}{2}$ (V·s), berapa pun naiknya langkah itu. Pantulannya 5 mV·ns: berapa $C$? ¦ (Time-domain reflectometry) A via in the middle of a 50 Ω line acts like a small capacitor $C$ to ground. A 1 V step passes. Prove that the area of its reflected dip is $-\frac{Z_0C}{2}$ (V·s), however fast the step rises. The dip is 5 mV·ns: what is $C$?
. Di via: $V = V_+ + V_-$ dan arusnya $\frac{V_+-V_-}{Z_0} = \frac{V}{Z_0} + C\dot V$, jadi $V_- = -\frac{Z_0C}{2}\dot V$. Integralkan dari awal sampai $V = 1$: $\int V_-dt = -\frac{Z_0C}{2}$. $\blacksquare$ ¦ At the via: $V = V_+ + V_-$ and the current is $\frac{V_+-V_-}{Z_0} = \frac{V}{Z_0} + C\dot V$, so $V_- = -\frac{Z_0C}{2}\dot V$. Integrate from the start until $V = 1$: $\int V_-dt = -\frac{Z_0C}{2}$. $\blacksquare$
. $C = \frac{2\cdot5\cdot10^{-12}}{50} = 0.2$ pF. Alat ini juga menemukan letak kabel putus: jarak $= \frac{vt}{2}$. ¦ $C = \frac{2\cdot5\cdot10^{-12}}{50} = 0.2$ pF. The same instrument locates a broken cable: distance $= \frac{vt}{2}$.
}
{ (Syarat Heaviside) Saluran nyata punya $R$ dan $G$ per meter. Buktikan bentuk pulsa tetap utuh (hanya mengecil) kalau $\frac RL = \frac GC$. ¦ (Heaviside's condition) A real line has $R$ and $G$ per metre. Prove that a pulse keeps its shape (and only shrinks) if $\frac RL = \frac GC$.
. $V_z = -(L\partial_t + R)I$ dan $I_z = -(C\partial_t + G)V$. Dengan $\frac RL = \frac GC = a$: $V_{zz} = LC(\partial_t + a)^2V$. Tulis $V = e^{-at}W$: $W_{zz} = LCW_{tt}$, gelombang murni. $\blacksquare$ ¦ $V_z = -(L\partial_t + R)I$ and $I_z = -(C\partial_t + G)V$. With $\frac RL = \frac GC = a$: $V_{zz} = LC(\partial_t + a)^2V$. Write $V = e^{-at}W$: $W_{zz} = LCW_{tt}$, a pure wave. $\blacksquare$
. Kabel telepon punya $\frac RL \gg \frac GC$. Heaviside menyarankan **menambah** induktansi, orang menertawakannya, lalu Pupin memasang kumparan tiap mil dan telepon jarak jauh lahir. ¦ Telephone cable has $\frac RL \gg \frac GC$. Heaviside advised **adding** inductance, people laughed, then Pupin placed coils every mile and long-distance telephony was born.
}
? Kabel 50 Ω tanpa ujung dilihat ohmmeter sesaat setelah dipasang sebagai? ¦ An endless 50 Ω cable looks to an ohmmeter, just after connecting, like?
+ 50 Ω
- 0 Ω
- Tak hingga ¦ Infinite
- Bergantung panjangnya ¦ It depends on the length
^ Energinya nggak jadi panas, ia pergi. ¦ The energy does not become heat, it leaves.
? Ujung dihubung singkat. Pantulan tegangannya? ¦ The end is shorted. The voltage reflection?
+ $-1$
- $+1$
- 0
- $-\frac12$
^ $V = 0$ di sana. ¦ $V = 0$ there.
? $L = 250$ nH/m, $C = 100$ pF/m. $Z_0$ dan $v$? ¦ $L = 250$ nH/m, $C = 100$ pF/m. $Z_0$ and $v$?
+ 50 Ω, $2\cdot10^8$ m/s
- 50 Ω, $3\cdot10^8$ m/s
- 2.5 kΩ, $2\cdot10^8$ m/s
- 0.02 Ω, $4\cdot10^{16}$ m/s
^ $\sqrt{\frac LC}$ dan $\frac{1}{\sqrt{LC}}$. ¦ $\sqrt{\frac LC}$ and $\frac{1}{\sqrt{LC}}$.
? Terminasi seri di sumber cocok untuk? ¦ Series termination at the source suits?
+ Satu penerima di ujung ¦ One receiver at the end
- Banyak penerima di sepanjang jalur ¦ Many receivers along the line
- Beban yang dihubung singkat ¦ A shorted load
- Semua kasus ¦ Every case
^ Penerima di tengah melihat setengah tegangan selama perjalanan pulang. ¦ A receiver in the middle sees half the voltage during the return trip.
? Jalur 10 cm di FR4 ($v = 1.5\cdot10^8$ m/s), waktu naik 5 ns. Perlu dianggap saluran transmisi? ¦ A 10 cm trace on FR4 ($v = 1.5\cdot10^8$ m/s), 5 ns rise time. Must it be treated as a transmission line?
+ Nggak, bolak-baliknya cuma 1.3 ns ¦ No, the round trip is only 1.3 ns
- Ya, selalu ¦ Yes, always
- Ya, karena di atas 1 MHz ¦ Yes, being above 1 MHz
- Hanya kalau arusnya besar ¦ Only for large currents
^ Pantulannya habis selama tepi masih naik. ¦ The reflections finish while the edge is still rising.
? Beban induktor murni. Tegangan bebannya tepat saat langkah tiba dan lama setelahnya? ¦ A purely inductive load. Its voltage just as a step arrives, and long after?
+ $2V_+$, lalu 0 ¦ $2V_+$, then 0
- 0, lalu $2V_+$ ¦ 0, then $2V_+$
- $V_+$ terus ¦ Always $V_+$
- 0 terus ¦ Always 0
^ Mula-mula seperti terbuka, akhirnya seperti hubung singkat. ¦ First like an open, finally like a short.
`),

lesson('eg-tl-frekuensi', 'eg-saluran', 'Saluran di ranah frekuensi dan bagan Smith ¦ Lines in the frequency domain and the Smith chart', 'Sepotong kabel mengubah resistor jadi induktor. Bagan Smith membuat itu jadi memutar lingkaran. ¦ A piece of cable turns a resistor into an inductor. The Smith chart turns that into spinning a circle.', String.raw`
. Dengan sinus, gelombang maju dan mundur diam di tempat relatif satu sama lain. Yang tersisa satu angka kompleks: $\Gamma$. ¦ With a sine the forward and backward waves stand still relative to each other. What is left is one complex number: $\Gamma$.
# Impedansi yang berubah dengan jarak ¦ Impedance that changes with distance
{! Beban $Z_L$ dilihat lewat saluran $Z_0$ sepanjang $\ell$ tampak seperti $Z_{in} = Z_0\frac{Z_L + jZ_0\tan\beta\ell}{Z_0 + jZ_L\tan\beta\ell}$. ¦ A load $Z_L$ seen through a line $Z_0$ of length $\ell$ looks like $Z_{in} = Z_0\frac{Z_L + jZ_0\tan\beta\ell}{Z_0 + jZ_L\tan\beta\ell}$.
. **Asumsi:** saluran tanpa rugi, keadaan tunak sinus, $\beta = \frac{2\pi}{\lambda}$. ¦ **Assumption:** a lossless line, sinusoidal steady state, $\beta = \frac{2\pi}{\lambda}$.
. Pada jarak $\ell$ dari beban: $V = V_+(e^{j\beta\ell} + \Gamma e^{-j\beta\ell})$, $I = \frac{V_+}{Z_0}(e^{j\beta\ell} - \Gamma e^{-j\beta\ell})$, dengan $\Gamma = \frac{Z_L-Z_0}{Z_L+Z_0}$. ¦ At a distance $\ell$ from the load: $V = V_+(e^{j\beta\ell} + \Gamma e^{-j\beta\ell})$, $I = \frac{V_+}{Z_0}(e^{j\beta\ell} - \Gamma e^{-j\beta\ell})$, with $\Gamma = \frac{Z_L-Z_0}{Z_L+Z_0}$.
. Bagi keduanya, kalikan dengan $Z_L + Z_0$, dan kumpulkan $e^{j\beta\ell} \pm e^{-j\beta\ell}$ menjadi $2\cos$ dan $2j\sin$: $\frac{Z_{in}}{Z_0} = \frac{Z_L\cos\beta\ell + jZ_0\sin\beta\ell}{Z_0\cos\beta\ell + jZ_L\sin\beta\ell}$. $\blacksquare$ ¦ Divide them, multiply by $Z_L + Z_0$, and gather $e^{j\beta\ell} \pm e^{-j\beta\ell}$ into $2\cos$ and $2j\sin$: $\frac{Z_{in}}{Z_0} = \frac{Z_L\cos\beta\ell + jZ_0\sin\beta\ell}{Z_0\cos\beta\ell + jZ_L\sin\beta\ell}$. $\blacksquare$
. Kasus istimewa: $\ell = \frac\lambda2$ nggak mengubah apa-apa; $\ell = \frac\lambda4$ memberi $\frac{Z_0^2}{Z_L}$; ujung singkat memberi $jZ_0\tan\beta\ell$, induktor atau kapasitor sesukamu. ¦ Special cases: $\ell = \frac\lambda2$ changes nothing; $\ell = \frac\lambda4$ gives $\frac{Z_0^2}{Z_L}$; a shorted end gives $jZ_0\tan\beta\ell$, an inductor or capacitor at will.
. **Batas berlakunya:** dengan rugi, ganti $j\beta$ dengan $\alpha + j\beta$ dan $\tan$ jadi $\tanh$. Kabel yang sangat rugi tampak seperti $Z_0$ apa pun bebannya. ¦ **Where it stops:** with loss replace $j\beta$ by $\alpha + j\beta$ and $\tan$ by $\tanh$. A very lossy cable looks like $Z_0$ whatever its load.
}
. Besar tegangan di sepanjang saluran naik turun antara $1 + |\Gamma|$ dan $1 - |\Gamma|$. Perbandingannya **VSWR** $= \frac{1+|\Gamma|}{1-|\Gamma|}$, dan daya yang sampai $1 - |\Gamma|^2$. ¦ The voltage along the line swings between $1 + |\Gamma|$ and $1 - |\Gamma|$. The ratio is the **VSWR** $= \frac{1+|\Gamma|}{1-|\Gamma|}$, and the share of power delivered is $1 - |\Gamma|^2$.
& eg-berdiri Besar tegangan dan arus di sepanjang saluran 50 Ω dari beban (kiri). Geser resistansi bebannya. ¦ The size of voltage and current along a 50 Ω line, starting at the load (left). Move the load resistance.
# Bagan Smith ¦ The Smith chart
{! Peta $\Gamma = \frac{z-1}{z+1}$ mengubah setengah bidang $\mathrm{Re}\,z \ge 0$ menjadi cakram satuan. Garis $r$ tetap menjadi lingkaran berpusat di $\frac{r}{r+1}$ dengan jari-jari $\frac{1}{r+1}$. Berjalan $\ell$ menuju sumber adalah memutar $\Gamma$ searah jarum jam sebesar $2\beta\ell$. ¦ The map $\Gamma = \frac{z-1}{z+1}$ turns the half-plane $\mathrm{Re}\,z \ge 0$ into the unit disc. Lines of constant $r$ become circles centred at $\frac{r}{r+1}$ of radius $\frac{1}{r+1}$. Moving $\ell$ towards the source is turning $\Gamma$ clockwise by $2\beta\ell$.
. **Asumsi:** $z = \frac{Z}{Z_0} = r + jx$ dengan $Z_0$ real. ¦ **Assumption:** $z = \frac{Z}{Z_0} = r + jx$ with real $Z_0$.
. Hitung langsung jaraknya ke pusat yang diklaim: $\Gamma - \frac{r}{r+1} = \frac{(z-1)(r+1) - r(z+1)}{(z+1)(r+1)} = \frac{z - 2r - 1}{(z+1)(r+1)}$. Dengan $z = r + jx$ pembilangnya $-(r+1) + jx$ dan $z + 1 = (r+1) + jx$: besarnya sama, jadi jaraknya $\frac{1}{r+1}$. ¦ Compute the distance to the claimed centre: $\Gamma - \frac{r}{r+1} = \frac{(z-1)(r+1) - r(z+1)}{(z+1)(r+1)} = \frac{z - 2r - 1}{(z+1)(r+1)}$. With $z = r + jx$ the numerator is $-(r+1) + jx$ and $z + 1 = (r+1) + jx$: equal in size, so the distance is $\frac{1}{r+1}$.
. $\Gamma(\ell) = \Gamma e^{-2j\beta\ell}$ dari bukti pertama. $\blacksquare$ ¦ $\Gamma(\ell) = \Gamma e^{-2j\beta\ell}$ from the first proof. $\blacksquare$
. Satu putaran penuh adalah $\frac\lambda2$. Seberang titik $z$ adalah $\frac1z$, jadi bagan yang sama juga membaca admitansi. ¦ One full turn is $\frac\lambda2$. The point opposite $z$ is $\frac1z$, so the same chart also reads admittance.
. **Batas berlakunya:** satu titik per frekuensi. Beban nyata menggambar kurva saat frekuensinya disapu, dan rancangan yang bagus membuat seluruh kurvanya mengumpul di tengah. ¦ **Where it stops:** it is one point per frequency. A real load draws a curve as frequency sweeps, and a good design gathers the whole curve near the centre.
}
& eg-smith Beban $25 + j50$ Ω di saluran 50 Ω. Geser jaraknya: titiknya berputar di lingkaran $|\Gamma|$ tetap, dan memotong lingkaran $r = 1$ dua kali. ¦ A $25 + j50$ Ω load on a 50 Ω line. Move the distance: the point turns on a circle of constant $|\Gamma|$ and crosses the circle $r = 1$ twice.
{= Beban $25 + j50$ Ω di 50 Ω. Hitung $\Gamma$, VSWR, dan daya yang sampai. ¦ A load of $25 + j50$ Ω on 50 Ω. Find $\Gamma$, the VSWR and the power delivered.
. $z = 0.5 + j$: $\Gamma = \frac{-0.5+j}{1.5+j} = 0.620\angle82.9°$. VSWR $= 4.27$. Dayanya $1 - 0.385 = 61.5\%$. ¦ $z = 0.5 + j$: $\Gamma = \frac{-0.5+j}{1.5+j} = 0.620\angle82.9°$. VSWR $= 4.27$. The power is $1 - 0.385 = 61.5\%$.
}
{= Cocokkan beban itu dengan satu potong saluran $\frac\lambda4$. Di mana dan berapa impedansinya? ¦ Match that load with one $\frac\lambda4$ section. Where, and of which impedance?
. Berjalan sampai $\Gamma$ real positif: $\frac{82.9°}{720°}\lambda = 0.115\lambda$. Di sana $Z = 50\cdot4.27 = 213$ Ω, real. ¦ Move until $\Gamma$ is real and positive: $\frac{82.9°}{720°}\lambda = 0.115\lambda$. There $Z = 50\cdot4.27 = 213$ Ω, real.
. Pasang $Z_T = \sqrt{50\cdot213} = 103$ Ω sepanjang $\frac\lambda4$. ¦ Insert $Z_T = \sqrt{50\cdot213} = 103$ Ω, $\frac\lambda4$ long.
}
# Tantangan ¦ Challenges
{ (Satu stub) Cocokkan $25 + j50$ Ω dengan satu stub ujung singkat 50 Ω yang dipasang **paralel**. Cari jarak $d$ dan panjang $\ell$ yang terpendek. ¦ (A single stub) Match $25 + j50$ Ω with one shorted 50 Ω stub in **parallel**. Find the shortest distance $d$ and length $\ell$.
. Pakai admitansi: $\Gamma_y = -\Gamma = 0.620\angle{-97.1°}$. Di lingkaran $g = 1$, $y = 1 + jb$: $\Gamma_y = \frac{-jb}{2+jb}$, jadi $|b| = \frac{2|\Gamma|}{\sqrt{1-|\Gamma|^2}} = 1.58$, di sudut $\mp(90° + 38.3°)$. ¦ Use admittance: $\Gamma_y = -\Gamma = 0.620\angle{-97.1°}$. On the circle $g = 1$, $y = 1 + jb$: $\Gamma_y = \frac{-jb}{2+jb}$, so $|b| = \frac{2|\Gamma|}{\sqrt{1-|\Gamma|^2}} = 1.58$, at the angle $\mp(90° + 38.3°)$.
. Dari $-97.1°$ searah jarum jam ke $-128.3°$: $31.2°$, jadi $d = 0.0433\lambda$ dan $b = +1.58$. ¦ From $-97.1°$ clockwise to $-128.3°$: $31.2°$, so $d = 0.0433\lambda$ and $b = +1.58$.
. Stub harus memberi $-j1.58 = -j\cot\beta\ell$: $\beta\ell = 32.3°$, $\ell = 0.0898\lambda$. Di 2.4 GHz di PCB ($\lambda = 7$ cm) itu 3 mm dan 6 mm tembaga: tanpa satu komponen pun. ¦ The stub must give $-j1.58 = -j\cot\beta\ell$: $\beta\ell = 32.3°$, $\ell = 0.0898\lambda$. At 2.4 GHz on a PCB ($\lambda = 7$ cm) that is 3 mm and 6 mm of copper: not a single component.
}
{ (Kenapa 77 Ω?) Redaman koaksial udara dari rugi konduktor $\alpha = \frac{R_s}{4\pi Z_0}\left(\frac1a + \frac1b\right)$. Untuk $b$ tetap, cari $Z_0$ yang membuatnya paling kecil. ¦ (Why 77 Ω?) The conductor loss of an air coax is $\alpha = \frac{R_s}{4\pi Z_0}\left(\frac1a + \frac1b\right)$. For fixed $b$, find the $Z_0$ that makes it smallest.
. Dengan $x = \frac ba$: $\alpha \propto \frac{1+x}{\ln x}$. Turunannya nol kalau $\ln x = 1 + \frac1x$: $x = 3.59$, $Z_0 = 60\ln3.59 = 76.7$ Ω. $\blacksquare$ ¦ With $x = \frac ba$: $\alpha \propto \frac{1+x}{\ln x}$. Its derivative vanishes when $\ln x = 1 + \frac1x$: $x = 3.59$, $Z_0 = 60\ln3.59 = 76.7$ Ω. $\blacksquare$
. Kabel TV 75 Ω mementingkan rugi. Kabel 50 Ω berada di antara ini dan 30 Ω yang terkuat (materi [Aliran energi](#/physics/lessons/eg-poynting)). ¦ TV cable at 75 Ω cares about loss. The 50 Ω cable lies between this and the 30 Ω that carries the most power (lesson [Energy flow](#/physics/lessons/eg-poynting)).
}
{ (Mengukur tanpa ohmmeter) Di saluran 50 Ω kamu mengukur VSWR 3 dan minimum tegangan pertama $0.1\lambda$ dari beban. Berapa bebannya? ¦ (Measuring without an ohmmeter) On a 50 Ω line you measure a VSWR of 3 and the first voltage minimum $0.1\lambda$ from the load. What is the load?
. Di minimum impedansinya real, $\frac{Z_0}{3}$. Berjalan **mundur** ke beban sejauh $\beta d = 36°$ (ganti $j$ dengan $-j$): ¦ At a minimum the impedance is real, $\frac{Z_0}{3}$. Walk **back** to the load by $\beta d = 36°$ (replace $j$ by $-j$):
= z_L = \frac{\frac13 - j\tan36°}{1 - j\frac13\tan36°} = 0.481 - j0.610
. $Z_L = 24.1 - j30.5$ Ω. Sebelum ada penganalisis jaringan, insinyur gelombang mikro menggeser probe di celah saluran dan menghitung persis ini. ¦ $Z_L = 24.1 - j30.5$ Ω. Before network analysers, microwave engineers slid a probe along a slotted line and computed exactly this.
}
? Beban 100 Ω lewat $\frac\lambda4$ saluran 50 Ω tampak sebagai? ¦ A 100 Ω load through $\frac\lambda4$ of 50 Ω line looks like?
+ 25 Ω
- 100 Ω
- 50 Ω
- 200 Ω
^ $\frac{50^2}{100}$.
? Pusat bagan Smith berarti? ¦ The centre of the Smith chart means?
+ Cocok ¦ Matched
- Hubung singkat ¦ A short
- Terbuka ¦ An open
- Reaktif murni ¦ Purely reactive
^ $\Gamma = 0$.
? Beban reaktif murni ada di mana? ¦ Where do purely reactive loads lie?
+ Di tepi lingkaran satuan ¦ On the edge of the unit circle
- Di sumbu real ¦ On the real axis
- Di pusat ¦ At the centre
- Di luar bagan ¦ Outside the chart
^ $|\Gamma| = 1$: semua dayanya kembali. ¦ $|\Gamma| = 1$: all the power comes back.
? $|\Gamma| = 0.1$. Daya yang hilang karena nggak cocok? ¦ $|\Gamma| = 0.1$. The power lost to mismatch?
+ 1%
- 10%
- 20%
- 0.1%
^ $|\Gamma|^2$. Return loss 20 dB.
? Saluran ujung singkat sepanjang $\frac\lambda8$ berperilaku seperti? ¦ A shorted line $\frac\lambda8$ long acts like?
+ Induktor, $jZ_0$ ¦ An inductor, $jZ_0$
- Kapasitor, $-jZ_0$ ¦ A capacitor, $-jZ_0$
- Resistor $Z_0$ ¦ A resistor $Z_0$
- Hubung singkat ¦ A short
^ $\tan45° = 1$.
? Jarak antara dua minimum tegangan bertetangga? ¦ The distance between neighbouring voltage minima?
+ $\frac\lambda2$
- $\lambda$
- $\frac\lambda4$
- Bergantung beban ¦ It depends on the load
^ $\Gamma e^{-2j\beta\ell}$ berputar penuh tiap $\frac\lambda2$. ¦ $\Gamma e^{-2j\beta\ell}$ makes a full turn every $\frac\lambda2$.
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
