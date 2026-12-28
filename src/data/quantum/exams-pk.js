// Exam problems of quantum platforms; format in ../circuits/exam.js. Numbers inside the solutions are computed
// here too. tests/platforms.js works out every answer a second way.
import { exam, part, r } from '../circuits/exam.js';
import { descend, odmr, warm } from './graphs-pk.js';
import { h2 } from './graphs-qs.js';

const { PI, acos, cos, exp, log, log10, sqrt } = Math;
const [H, KB, QE, C, E0, U] = [6.62607015e-34, 1.380649e-23, 1.602176634e-19, 299792458, 8.8541878128e-12, 1.66053907e-27];
const HB = H / (2 * PI); const deg = PI / 180;
const f = (x, d = 3) => String(Number(x.toPrecision(d)));
/** A number as LaTeX with a power of ten. */
const pw = (x, d = 3) => { const [m, e] = x.toExponential(d - 1).split('e'); return `${m}\\times10^{${Number(e)}}`; };

// 1: counting
const [laser2, fock2] = [(1 - exp(-1.4)) ** 2, 1 - 2 * 0.65 ** 4 + 0.3 ** 4]; const casimir = PI ** 2 * HB * C / 240;
// 2: a gravitational wave detector
const kG = (2 * PI) / 1064e-9; const nG = (2e5 * 0.01 * 1064e-9) / (H * C); const dL = 1 / (2 * kG * sqrt(nG)); const vG = 0.92 * 0.1 + 0.08; const nStd = 40 / (4 * HB * kG * kG * 0.01);
// 3: a quantum dot
const gDot = 150 / 4800; const twoLaser = 1 - exp(-0.2) * 1.2; const twoDot = (gDot * 0.04) / 2;
// 4: pairs
const partner = 1 / (1 / 775 - 1 / 1530); const sHom = (2 * PI * C * 8e-9) / (1550e-9) ** 2 / (2 * sqrt(2 * log(2))); const wHom = ((2 * sqrt(log(2))) / sHom) * C * 1e6;
// 5: decoys over 100 km
const [eta, Y0] = [0.0015, 2e-6]; const gain = (mu) => Y0 + 1 - exp(-eta * mu); const wrong = (Y0 / 2 + 0.015 * (gain(0.5) - Y0)) / gain(0.5);
const y1 = 12.5 * (gain(0.1) * exp(0.1) - gain(0.5) * exp(0.5) * 0.04 - 0.96 * Y0); const one = y1 * 0.5 * exp(-0.5); const keyBit = (one * (1 - h2(0.016)) - 1.16 * gain(0.5) * h2(wrong)) / 2;
const reach = 50 * log10(0.15 / ((Y0 * 0.39) / 0.095));
// 6: a compass in diamond; the two lines are rounded as in the question
const [l1, l2] = odmr(28.03 * 6, 40 * deg).map((x) => Number(x.toFixed(2))); const G2 = (l1 * l1 + l2 * l2 - l1 * l2 - 2870 ** 2) / 3;
const low = -(l1 + l2) / 3; const product = low * (low + l1) * (low + l2); const c2 = ((3 * product / 2870 + (2 * 2870 ** 2) / 9) / G2 + 1) / 3;
const nv = 0.02 * 2.5e7; const etaNV = exp(0.5) / (2 * PI * 28.03e9 * 0.02 * sqrt(nv * 0.3e-6)); const proton = (2e-7 * 1.4106e-26) / 1e-24;
// 7: designing a transmon
const Ic = (15.625e9 * H * 2 * PI) / (H / (2 * QE)); const Rn = (PI * 180e-6) / (2 * Ic); const flux = acos((4.6 / 5) ** 2) / PI; const chi = (6.4 / -1.7) * (-0.2 / -1.9); const zz = 18 * (1 / 120 + 1 / 280);
// 8: an ytterbium trap
const mY = 170.936 * U; const wY = 2 * PI * 3e6; const qY = (2 * sqrt(2) * 3) / 40; const VY = (qY * mY * 4e-8 * (2 * PI * 4e7) ** 2) / (2 * QE); const off = (QE * 50) / (mY * wY * wY);
const ld = ((2 * PI) / 369.5e-9) * sqrt(HB / (2 * mY * wY)); const ell = (QE * QE / (4 * PI * E0 * mY * (2 * PI * 5e5) ** 2)) ** (1 / 3);
// 9: a readout line at 7 GHz
const chain = descend(7e9, [[10, 4], [100, 0.1], [1000, 0.01]]); const hot = descend(7e9, [[10, 4], [100, 0.1], [1000, 0.06]]); const hemt = (KB * 3) / (H * 7e9); const effR = (0.7 * 0.5) / (1 + hemt / 100); const photons = 2.6297 ** 2 / (2 * effR);
// 10: the cloud
const flip = 0.94 ** 2; const kept = 0.8 * ((15 / 8) * exp(-0.1) - (5 / 4) * exp(-0.3) + (3 / 8) * exp(-0.5)); const g10 = (1 + 0.0025) / 0.995;

export const PK_LIGHT_EXAMS = [
  exam('pk-x-hitung', 'pk-mode', 40, ['Empat foton dan detektor yang tidak sempurna', 'Four photons and an imperfect detector'],
    [r`Seorang peneliti membandingkan tiga jenis cahaya. Cahaya pertama berisi **tepat 4 foton** di setiap pulsa. Cahaya kedua berasal dari laser, sehingga jumlah fotonnya mengikuti sebaran Poisson. Cahaya ketiga adalah cahaya panas di dalam satu mode, dengan sebaran $P(n)=\frac{\bar n^n}{(1+\bar n)^{n+1}}$. Di sini $\bar n$ rata-rata jumlah foton.

Setiap foton sampai dan terdeteksi dengan peluang $\eta$, tidak bergantung pada foton yang lain. Bilangan $\eta$ disebut efisiensi.

Untuk menghitung peluangnya kita memakai **fungsi pembangkit** $G(s)=\left\langle(1-s)^n\right\rangle$, yaitu rata-rata dari $(1-s)^n$ atas sebaran jumlah fotonnya. Kalau setiap foton terdeteksi dengan peluang $s$, $(1-s)^n$ adalah peluang bahwa tidak satu pun dari $n$ foton terdeteksi. Ukuran korelasi foton didefinisikan sebagai $g^{(2)}(0)=\frac{\langle n(n-1)\rangle}{\langle n\rangle^2}$.

Bagian (f) membahas sifat lain dari medan yang sama, yaitu energi hampanya.`, r`A researcher compares three kinds of light. The first holds **exactly 4 photons** in each pulse. The second comes from a laser, so its number of photons follows a Poisson distribution. The third is thermal light in a single mode, with the distribution $P(n)=\frac{\bar n^n}{(1+\bar n)^{n+1}}$. Here $\bar n$ is the mean number of photons.

Every photon arrives and is detected with the probability $\eta$, independently of the others. The number $\eta$ is called the efficiency.

To calculate the probabilities we use the **generating function** $G(s)=\left\langle(1-s)^n\right\rangle$, the mean of $(1-s)^n$ over the distribution of the number of photons. If every photon is detected with the probability $s$, $(1-s)^n$ is the probability that none of $n$ photons is detected. The measure of photon correlation is defined as $g^{(2)}(0)=\frac{\langle n(n-1)\rangle}{\langle n\rangle^2}$.

Part (f) treats another property of the same field, its vacuum energy.`],
    {}, [r`Peluang tidak ada klik sama sekali adalah $G(\eta)$. Peluang bahwa dua detektor keduanya klik adalah $1-P(\text{1 diam})-P(\text{2 diam})+P(\text{keduanya diam})$, karena kejadian "keduanya diam" dikurangi dua kali.`, r`The probability of no click at all is $G(\eta)$. The probability that two detectors both click is $1-P(\text{1 silent})-P(\text{2 silent})+P(\text{both silent})$, because the event "both silent" was subtracted twice.`],
    part([r`Pulsa berisi tepat 4 foton, dan $\eta=0.7$. Berapa peluang bahwa tepat 2 foton terdeteksi?`, r`The pulse holds exactly 4 photons, and $\eta=0.7$. What is the probability that exactly 2 photons are detected?`], '', 6 * 0.49 * 0.09, [r`Setiap foton adalah satu percobaan dengan peluang berhasil 0.7, jadi jumlah yang terdeteksi mengikuti sebaran binomial. Ada $\binom42=6$ cara memilih kedua foton yang terdeteksi:

$$\binom42\,0.7^2\,0.3^2=6\cdot0.49\cdot0.09=0.265$$`, r`Every photon is one trial with the probability of success 0.7, so the number detected follows a binomial distribution. There are $\binom42=6$ ways to choose the two photons that are detected:

$$\binom42\,0.7^2\,0.3^2=6\cdot0.49\cdot0.09=0.265$$`]),
    part([r`Berapa $g^{(2)}(0)$ dari foton-foton yang terdeteksi di bagian (a)?`, r`What is the $g^{(2)}(0)$ of the photons detected in part (a)?`], '', 0.75, [r`Untuk $n$ foton yang masing-masing terdeteksi dengan peluang $\eta$, jumlah pasangan yang terdeteksi rata-rata $\eta^2$ kali jumlah pasangan semula, dan jumlah fotonnya $\eta$ kali semula. Jadi

$$g^{(2)}(0)=\frac{\eta^2\langle n(n-1)\rangle}{(\eta\langle n\rangle)^2}=\frac{\langle n(n-1)\rangle}{\langle n\rangle^2}$$

Kehilangan foton tidak mengubah $g^{(2)}$. Dengan $n=4$ hasilnya $\frac{4\cdot3}{4^2}=0.75$.`, r`If each of $n$ photons is detected with the probability $\eta$, the number of detected pairs is on average $\eta^2$ times the original number of pairs, and the number of photons is $\eta$ times the original one. So

$$g^{(2)}(0)=\frac{\eta^2\langle n(n-1)\rangle}{(\eta\langle n\rangle)^2}=\frac{\langle n(n-1)\rangle}{\langle n\rangle^2}$$

Losing photons does not change $g^{(2)}$. For $n=4$ the result is $\frac{4\cdot3}{4^2}=0.75$.`], 0),
    part([r`Cahaya panas di satu mode punya rata-rata $\bar n=2$ foton, dan $\eta=0.5$. Berapa peluang bahwa tidak ada klik?`, r`Thermal light in one mode has a mean of $\bar n=2$ photons, and $\eta=0.5$. What is the probability of no click?`], '', 0.5, [r`Hitung dahulu fungsi pembangkitnya. Itu sebuah deret geometri dengan rasio $x=\frac{\bar n(1-s)}{1+\bar n}$:

$$G(s)=\frac1{1+\bar n}\sum_{n=0}^\infty x^n=\frac1{1+\bar n}\cdot\frac1{1-x}=\frac1{1+\bar ns}$$

Dengan $\bar n=2$ dan $s=0.5$ hasilnya $\frac1{1+1}=0.5$. Untuk laser dengan rata-rata yang sama peluangnya $e^{-1}=0.37$. Cahaya panas lebih sering kosong, karena fotonnya datang bergerombol.`, r`First calculate the generating function. It is a geometric series with the ratio $x=\frac{\bar n(1-s)}{1+\bar n}$:

$$G(s)=\frac1{1+\bar n}\sum_{n=0}^\infty x^n=\frac1{1+\bar n}\cdot\frac1{1-x}=\frac1{1+\bar ns}$$

With $\bar n=2$ and $s=0.5$ the result is $\frac1{1+1}=0.5$. For a laser with the same mean the probability is $e^{-1}=0.37$. Thermal light is empty more often, because its photons come in bunches.`], 0),
    part([r`Pulsa laser dengan rata-rata 4 foton dibagi oleh pembagi berkas 50:50 ke dua detektor. Setiap detektor punya $\eta=0.7$ dan hanya bisa menunjukkan "klik" atau "diam", tanpa menghitung fotonnya. Berapa peluang bahwa keduanya klik?`, r`A laser pulse with 4 photons on average is divided by a 50:50 beam splitter onto two detectors. Each detector has $\eta=0.7$ and can only show "click" or "silent", without counting the photons. What is the probability that both click?`], '', laser2, [r`Kalau cahaya laser dibagi, jumlah foton di kedua keluarannya tetap mengikuti sebaran Poisson, dan keduanya saling bebas. Rata-rata yang terdeteksi di masing-masing sisi $4\cdot\frac12\cdot0.7=1.4$.

Peluang sebuah detektor klik adalah $1-e^{-1.4}$. Jadi peluang bahwa keduanya klik

$$\left(1-e^{-1.4}\right)^2=${f(laser2)}$$`, r`When laser light is divided, the number of photons in each output still follows a Poisson distribution, and the two are independent. The mean number detected on each side is $4\cdot\frac12\cdot0.7=1.4$.

The probability that one detector clicks is $1-e^{-1.4}$. So the probability that both click is

$$\left(1-e^{-1.4}\right)^2=${f(laser2)}$$`]),
    part([r`Berapa peluang di bagian (d) kalau pulsanya berisi tepat 4 foton?`, r`What is the probability of part (d) if the pulse holds exactly 4 photons?`], '', fock2, [r`Sekarang kedua sisinya tidak saling bebas: kalau semua foton ada di satu sisi, sisi yang lain kosong. Kita pakai rumus di petunjuk dengan $G(s)=(1-s)^4$.

Sebuah foton terdeteksi di detektor 1 dengan peluang $\frac12\cdot0.7=0.35$. Peluang detektor 1 diam $0.65^4=0.1785$, begitu juga detektor 2. Peluang keduanya diam $0.3^4=0.0081$. Jadi

$$1-2\cdot0.1785+0.0081=${f(fock2)}$$

Ini lebih besar daripada untuk laser. Pulsa laser kadang-kadang hanya berisi sedikit foton, sedangkan di sini selalu ada empat.`, r`Now the two sides are not independent: if all photons are on one side, the other is empty. We use the formula of the hint with $G(s)=(1-s)^4$.

A photon is detected in detector 1 with the probability $\frac12\cdot0.7=0.35$. The probability that detector 1 is silent is $0.65^4=0.1785$, and the same for detector 2. The probability that both are silent is $0.3^4=0.0081$. So

$$1-2\cdot0.1785+0.0081=${f(fock2)}$$

This is larger than for the laser. A laser pulse sometimes holds only a few photons, while here there are always four.`]),
    part([r`Setiap mode medan punya energi hampa $\frac12hf$, juga kalau tidak ada foton. Di antara dua pelat logam sejajar hanya mode tertentu yang muat, sehingga energi hampanya bergantung pada jarak pelat $d$. Akibatnya kedua pelat saling menarik dengan tekanan $\frac{\pi^2\hbar c}{240\,d^4}$. Ini **efek Casimir**, dan rumusnya kita pakai tanpa bukti. Pada jarak berapa, dalam nm, tekanan itu sama dengan tekanan udara, $1.013\times10^5$ Pa?`, r`Every mode of the field has the vacuum energy $\frac12hf$, even if there are no photons. Between two parallel metal plates only certain modes fit, so the vacuum energy depends on the distance $d$ of the plates. As a result the plates attract each other with the pressure $\frac{\pi^2\hbar c}{240\,d^4}$. This is the **Casimir effect**, and we use its formula without proof. At what distance, in nm, does this pressure equal the pressure of the air, $1.013\times10^5$ Pa?`], '', (casimir / 1.013e5) ** 0.25 * 1e9, [r`Hitung dahulu tetapan di depannya: $\frac{\pi^2\hbar c}{240}=${pw(casimir)}$ N m². Samakan tekanannya dan selesaikan untuk $d$:

$$d=\left(\frac{${pw(casimir)}}{1.013\times10^5}\right)^{1/4}=${pw((casimir / 1.013e5) ** 0.25)}\text{ m}$$

Itu ${f((casimir / 1.013e5) ** 0.25 * 1e9)} nm. Karena tekanannya sebanding dengan $\frac1{d^4}$, pada jarak 100 nm ia sudah 7800 kali lebih lemah.`, r`First calculate the constant in front: $\frac{\pi^2\hbar c}{240}=${pw(casimir)}$ N m². Set the pressures equal and solve for $d$:

$$d=\left(\frac{${pw(casimir)}}{1.013\times10^5}\right)^{1/4}=${pw((casimir / 1.013e5) ** 0.25)}\text{ m}$$

This is ${f((casimir / 1.013e5) ** 0.25 * 1e9)} nm. As the pressure is proportional to $\frac1{d^4}$, at a distance of 100 nm it is already 7800 times weaker.`])),

  exam('pk-x-lengan', 'pk-sensor', 45, ['Cermin 40 kilogram', 'A 40-kilogram mirror'],
    [r`Gelombang gravitasi yang lewat mengubah jarak di antara dua cermin sedikit sekali. Perubahan relatifnya, $\frac{\delta L}L$, disebut **regangan**. Soal ini membahas model sederhana dari sebuah detektornya.

Cahaya laser dengan panjang gelombang $\lambda=1064$ nm dan daya $P=200$ kW berjalan sepanjang lengan $L=4.00$ km, memantul satu kali di cermin ujung, lalu kembali. Fasenya dibandingkan dengan berkas lain yang tidak berubah. Satu bacaan berlangsung selama $\tau=10$ ms. Massa cerminnya $m=40$ kg, dan cermin itu bisa bergerak bebas.

Kalau foton-fotonnya saling bebas, galat fase dari $N$ foton adalah $\delta\varphi=\frac1{\sqrt N}$. Ini disebut derau tembak. Bilangan gelombangnya $k=\frac{2\pi}\lambda$.

Derau itu bisa diperkecil dengan **cahaya terperas**, yaitu medan yang varians salah satu kuadraturnya $V$ kali varians hampa, dengan $V<1$. "Perasan 10 dB" berarti $V=10^{-10/10}=0.1$.`, r`A passing gravitational wave changes the distance between two mirrors by a tiny amount. The relative change, $\frac{\delta L}L$, is called the **strain**. This problem treats a simple model of a detector for it.

Laser light with the wavelength $\lambda=1064$ nm and the power $P=200$ kW travels along an arm of length $L=4.00$ km, is reflected once by the mirror at the end, and returns. Its phase is compared with that of another beam that does not change. One reading lasts $\tau=10$ ms. The mass of the mirror is $m=40$ kg, and it can move freely.

If the photons are independent, the phase error from $N$ photons is $\delta\varphi=\frac1{\sqrt N}$. This is called shot noise. The wave number is $k=\frac{2\pi}\lambda$.

This noise can be reduced with **squeezed light**, a field in which the variance of one quadrature is $V$ times the vacuum variance, with $V<1$. "Squeezing by 10 dB" means $V=10^{-10/10}=0.1$.`],
    {}, [r`Kalau cerminnya bergeser $\delta L$, lintasan cahaya bertambah $2\,\delta L$, jadi fasenya bertambah $2k\,\delta L$. Kalau cahaya terperas melewati jalur dengan efisiensi $\eta$, bagian yang hilang diganti dengan hampa biasa, dan variansnya menjadi $\eta V+1-\eta$.`, r`If the mirror moves by $\delta L$, the path of the light grows by $2\,\delta L$, so its phase grows by $2k\,\delta L$. If squeezed light passes a path with the efficiency $\eta$, the part that is lost is replaced by ordinary vacuum, and the variance becomes $\eta V+1-\eta$.`],
    part([r`Berapa foton $N$ yang ada di dalam satu bacaan, dalam satuan $10^{21}$?`, r`How many photons $N$ are in one reading, in units of $10^{21}$?`], '', nG / 1e21, [r`Energi yang sampai selama satu bacaan $P\tau=2000$ J, dan setiap foton membawa $\frac{hc}\lambda=1.87\times10^{-19}$ J. Jadi

$$N=\frac{P\tau\lambda}{hc}=${pw(nG)}$$`, r`The energy arriving during one reading is $P\tau=2000$ J, and every photon carries $\frac{hc}\lambda=1.87\times10^{-19}$ J. So

$$N=\frac{P\tau\lambda}{hc}=${pw(nG)}$$`]),
    part([r`Berapa geseran cermin terkecil $\delta L$ yang bisa dibedakan dari derau tembak, dalam satuan $10^{-18}$ m?`, r`What is the smallest shift $\delta L$ of the mirror that can be told from shot noise, in units of $10^{-18}$ m?`], '', dL * 1e18, [r`Fase karena geserannya harus sebesar galat fasenya: $2k\,\delta L=\frac1{\sqrt N}$. Dengan $k=\frac{2\pi}\lambda$ didapat

$$\delta L=\frac\lambda{4\pi\sqrt N}=${pw(dL)}\text{ m}$$

Itu kira-kira seribu kali lebih kecil daripada sebuah proton.`, r`The phase from the shift must be as large as the phase error: $2k\,\delta L=\frac1{\sqrt N}$. With $k=\frac{2\pi}\lambda$ we get

$$\delta L=\frac\lambda{4\pi\sqrt N}=${pw(dL)}\text{ m}$$

This is about a thousand times smaller than a proton.`]),
    part([r`Regangan $\frac{\delta L}L$ berapa yang sesuai dengan geseran itu, dalam satuan $10^{-22}$?`, r`Which strain $\frac{\delta L}L$ corresponds to this shift, in units of $10^{-22}$?`], '', dL / 4000 * 1e22, [r`Bagi dengan panjang lengannya:

$$\frac{\delta L}L=\frac{${pw(dL)}}{4000}=${pw(dL / 4000)}$$

Gelombang gravitasi pertama yang diamati, pada tahun 2015, punya regangan sekitar $10^{-21}$.`, r`Divide by the length of the arm:

$$\frac{\delta L}L=\frac{${pw(dL)}}{4000}=${pw(dL / 4000)}$$

The first gravitational wave observed, in 2015, had a strain of about $10^{-21}$.`]),
    part([r`Hampa terperas 10 dB dimasukkan ke lubang pembagi berkas yang biasanya kosong. Efisiensi seluruh jalurnya 92%. Berapa dB perasan yang tersisa di detektor?`, r`Vacuum squeezed by 10 dB is sent into the port of the beam splitter that is usually empty. The efficiency of the whole path is 92%. How many dB of squeezing are left at the detector?`], 'dB', -10 * log10(vG), [r`Bagian yang hilang, 8%, diganti dengan hampa biasa yang bervarians 1:

$$V'=0.92\cdot0.1+0.08=0.172$$

Dalam desibel $-10\log_{10}0.172=${f(-10 * log10(vG))}$ dB. Kehilangan 8% saja sudah menghilangkan lebih dari 2 dB.`, r`The lost part, 8%, is replaced by ordinary vacuum with the variance 1:

$$V'=0.92\cdot0.1+0.08=0.172$$

In decibels this is $-10\log_{10}0.172=${f(-10 * log10(vG))}$ dB. A loss of only 8% already removes more than 2 dB.`]),
    part([r`Berapa kali daya lasernya harus dinaikkan supaya perbaikannya sama dengan perasan yang tersisa di bagian (d)?`, r`By what factor would the laser power have to be raised to give the same improvement as the squeezing left in part (d)?`], '', 1 / vG, [r`Varians fasenya sebanding dengan $\frac VN$, dan $N$ sebanding dengan dayanya. Jadi mengecilkan $V$ menjadi 0.172 sama gunanya dengan menaikkan daya $\frac1{0.172}=${f(1 / vG)}$ kali. Tanpa perasan diperlukan lebih dari 1 MW.`, r`The variance of the phase is proportional to $\frac VN$, and $N$ to the power. So reducing $V$ to 0.172 is worth as much as raising the power $\frac1{0.172}=${f(1 / vG)}$ times. Without squeezing more than 1 MW would be needed.`]),
    part([r`Setiap foton yang memantul mendorong cerminnya dengan momentum $2\hbar k$. Karena jumlah foton berubah-ubah sebesar $\sqrt N$, cermin mendapat kecepatan acak $\frac{2\hbar k\sqrt N}m$, dan setelah waktu $\tau$ bergeser kira-kira $\frac{2\hbar k\sqrt N\,\tau}m$. Tanpa perasan, pada daya berapa, dalam MW, geseran acak ini sama besar dengan derau tembak di bagian (b)?`, r`Every reflected photon pushes the mirror with the momentum $2\hbar k$. As the number of photons varies by $\sqrt N$, the mirror receives a random velocity $\frac{2\hbar k\sqrt N}m$, and after the time $\tau$ it has moved by about $\frac{2\hbar k\sqrt N\,\tau}m$. Without squeezing, at what power, in MW, is this random shift as large as the shot noise of part (b)?`], '', nStd * H * C / 1064e-9 / 0.01 / 1e6, [r`Samakan keduanya dan selesaikan untuk $N$:

$$\frac1{2k\sqrt N}=\frac{2\hbar k\sqrt N\,\tau}m\quad\Rightarrow\quad N=\frac m{4\hbar k^2\tau}=${pw(nStd)}$$

Dayanya $P=\frac{Nhc}{\lambda\tau}=${f(nStd * H * C / 1064e-9 / 0.01 / 1e6)}$ MW. Di atas daya ini menambah cahaya justru memperburuk pengukurannya. Ini **batas kuantum standar**.

Karena $P\propto\frac1{\tau^2}$, untuk gelombang yang lebih lambat, yang memerlukan $\tau$ lebih panjang, batas itu tercapai pada daya yang jauh lebih kecil.`, r`Set the two equal and solve for $N$:

$$\frac1{2k\sqrt N}=\frac{2\hbar k\sqrt N\,\tau}m\quad\Rightarrow\quad N=\frac m{4\hbar k^2\tau}=${pw(nStd)}$$

The power is $P=\frac{Nhc}{\lambda\tau}=${f(nStd * H * C / 1064e-9 / 0.01 / 1e6)}$ MW. Above this power more light makes the measurement worse. This is the **standard quantum limit**.

Since $P\propto\frac1{\tau^2}$, for slower waves, which need a longer $\tau$, the limit is reached at a much lower power.`])),

  exam('pk-x-titik', 'pk-tunggal', 40, ['Foton dari sebuah titik kuantum', 'Photons from a quantum dot'],
    [r`**Titik kuantum** adalah butiran semikonduktor yang begitu kecil sehingga tingkat energinya terpisah-pisah, seperti pada sebuah atom. Setelah dirangsang oleh pulsa laser yang pendek ia memancarkan satu foton.

Di percobaan ini pulsanya datang 80 juta kali per detik. Fotonnya dibagi oleh pembagi berkas 50:50 ke dua detektor, dan komputer membuat histogram dari selisih waktu $\tau$ di antara klik kedua detektor. Histogram itu berisi deretan puncak. Setiap puncak samping, yang berasal dari dua pulsa yang **berbeda**, berisi 4800 klik. Puncak di $\tau=0$, yang berasal dari satu pulsa yang sama, hanya berisi 150 klik.

Rata-rata $\bar n=0.20$ foton per pulsa sampai ke seratnya. Ukuran korelasinya $g^{(2)}(0)=\frac{\langle n(n-1)\rangle}{\langle n\rangle^2}$, dengan $n$ jumlah foton di satu pulsa.`, r`A **quantum dot** is a grain of semiconductor so small that its energy levels are separate, as in an atom. After being excited by a short laser pulse it emits one photon.

In this experiment the pulses come 80 million times per second. The photons are divided by a 50:50 beam splitter onto two detectors, and a computer makes a histogram of the time difference $\tau$ between the clicks of the two detectors. This histogram consists of a row of peaks. Every side peak, which comes from two **different** pulses, holds 4800 clicks. The peak at $\tau=0$, which comes from one and the same pulse, holds only 150 clicks.

On average $\bar n=0.20$ photons per pulse reach the fibre. The measure of correlation is $g^{(2)}(0)=\frac{\langle n(n-1)\rangle}{\langle n\rangle^2}$, with $n$ the number of photons in one pulse.`],
    {}, [r`Foton dari pulsa yang berbeda saling bebas, jadi puncak sampingnya sebanding dengan $\langle n\rangle^2$ dan menjadi pembanding. Tulis $P_k$ untuk peluang bahwa sebuah pulsa berisi $k$ foton. Lalu $\langle n(n-1)\rangle=2P_2+6P_3+\cdots$.`, r`Photons from different pulses are independent, so the side peaks are proportional to $\langle n\rangle^2$ and serve as the reference. Write $P_k$ for the probability that a pulse holds $k$ photons. Then $\langle n(n-1)\rangle=2P_2+6P_3+\cdots$.`],
    part([r`Berapa $g^{(2)}(0)$?`, r`What is $g^{(2)}(0)$?`], '', gDot, [r`Puncak tengahnya sebanding dengan $\langle n(n-1)\rangle$, dan puncak sampingnya dengan $\langle n\rangle^2$, dengan faktor yang sama. Jadi

$$g^{(2)}(0)=\frac{150}{4800}=0.0313$$

Laser akan memberi 1. Nilai di bawah 0.5 menunjukkan bahwa sebagian besar cahayanya berasal dari satu pemancar.`, r`The central peak is proportional to $\langle n(n-1)\rangle$, and the side peaks to $\langle n\rangle^2$, with the same factor. So

$$g^{(2)}(0)=\frac{150}{4800}=0.0313$$

A laser would give 1. A value below 0.5 shows that most of the light comes from a single emitter.`]),
    part([r`Misalkan titik kuantumnya sendiri sempurna, dan semua klik di puncak tengah disebabkan oleh cahaya latar yang acak. Berapa persen cahayanya yang berasal dari latar?`, r`Suppose that the quantum dot itself is perfect, and that all clicks in the central peak are caused by random background light. What percentage of the light comes from the background?`], '%', (1 - sqrt(1 - gDot)) * 100, [r`Tulis $\rho$ untuk bagian cahaya yang berasal dari titik kuantumnya. Dua foton dari titik itu tidak pernah datang bersama. Semua pasangan yang lain, yang berisi paling sedikit satu foton latar, muncul seperti pada cahaya acak. Jadi

$$g^{(2)}(0)=1-\rho^2=0.03125$$

Itu memberi $\rho=${f(sqrt(1 - gDot), 4)}$, dan latarnya ${f((1 - sqrt(1 - gDot)) * 100)}% dari cahayanya.`, r`Write $\rho$ for the fraction of the light that comes from the quantum dot. Two photons from the dot never come together. All other pairs, which contain at least one background photon, appear as in random light. So

$$g^{(2)}(0)=1-\rho^2=0.03125$$

This gives $\rho=${f(sqrt(1 - gDot), 4)}$, and the background is ${f((1 - sqrt(1 - gDot)) * 100)}% of the light.`]),
    part([r`Berapa peluang **terbesar** yang mungkin bahwa sebuah pulsa berisi dua foton atau lebih, dalam satuan $10^{-4}$?`, r`What is the **largest** possible probability that a pulse holds two or more photons, in units of $10^{-4}$?`], '', twoDot * 1e4, [r`Untuk setiap $n\ge2$ berlaku $\frac{n(n-1)}2\ge1$. Jadi

$$P(n\ge2)\le\left\langle\frac{n(n-1)}2\right\rangle=\frac{g^{(2)}(0)\,\bar n^2}2=\frac{0.03125\cdot0.04}2=${pw(twoDot)}$$

Batas ini berlaku tanpa mengetahui sebaran fotonnya. Karena itu $g^{(2)}(0)$ berguna untuk pengiriman kunci.`, r`For every $n\ge2$ we have $\frac{n(n-1)}2\ge1$. So

$$P(n\ge2)\le\left\langle\frac{n(n-1)}2\right\rangle=\frac{g^{(2)}(0)\,\bar n^2}2=\frac{0.03125\cdot0.04}2=${pw(twoDot)}$$

This bound holds without knowing the distribution of the photons. That is why $g^{(2)}(0)$ is useful for sending keys.`]),
    part([r`Sebuah laser diredupkan sampai rata-ratanya juga 0.20 foton per pulsa. Berapa kali lebih sering ia mengirim dua foton atau lebih, dibandingkan dengan batas di bagian (c)?`, r`A laser is dimmed until its mean is also 0.20 photons per pulse. How many times more often does it send two or more photons, compared with the bound of part (c)?`], '', twoLaser / twoDot, [r`Untuk sebaran Poisson $P(n\ge2)=1-P_0-P_1$:

$$1-e^{-0.2}(1+0.2)=${f(twoLaser)}$$

Dibagi dengan $${pw(twoDot)}$ hasilnya ${f(twoLaser / twoDot)} kali.`, r`For a Poisson distribution $P(n\ge2)=1-P_0-P_1$:

$$1-e^{-0.2}(1+0.2)=${f(twoLaser)}$$

Divided by $${pw(twoDot)}$ this is ${f(twoLaser / twoDot)} times.`]),
    part([r`Sekarang lasernya menyala terus. Ia merangsang titik kuantum dari keadaan dasar dengan laju $W=\frac\Gamma2$, dan keadaan terangsangnya meluruh dengan laju $\Gamma$, sesuai dengan umur rata-rata $\frac1\Gamma=0.80$ ns. Setelah sebuah foton terdeteksi, titik itu pasti ada di keadaan dasar, sehingga $g^{(2)}(\tau)=1-e^{-(\Gamma+W)\tau}$. Setelah berapa ps $g^{(2)}(\tau)=\frac12$?`, r`Now the laser stays on. It excites the quantum dot from its ground state at the rate $W=\frac\Gamma2$, and the excited state decays at the rate $\Gamma$, corresponding to the mean lifetime $\frac1\Gamma=0.80$ ns. After a photon has been detected, the dot is certainly in its ground state, so $g^{(2)}(\tau)=1-e^{-(\Gamma+W)\tau}$. After how many ps is $g^{(2)}(\tau)=\frac12$?`], '', log(2) / 1.875 * 1000, [r`Jumlah lajunya $\Gamma+W=\frac{1.5}{0.80\text{ ns}}=1.875$ per ns. Dari $e^{-(\Gamma+W)\tau}=\frac12$ didapat

$$\tau=\frac{\ln2}{1.875}\text{ ns}=${f(log(2) / 1.875 * 1000)}\text{ ps}$$

Detektornya harus bisa membedakan waktu yang lebih pendek dari ini. Kalau tidak, lembahnya terlihat lebih dangkal daripada yang sebenarnya.`, r`The sum of the rates is $\Gamma+W=\frac{1.5}{0.80\text{ ns}}=1.875$ per ns. From $e^{-(\Gamma+W)\tau}=\frac12$ we get

$$\tau=\frac{\ln2}{1.875}\text{ ns}=${f(log(2) / 1.875 * 1000)}\text{ ps}$$

The detectors must be able to resolve times shorter than this. Otherwise the dip looks shallower than it really is.`]),
    part([r`Berapa juta foton per detik yang dipancarkan titik kuantum di bagian (e)?`, r`How many million photons per second does the quantum dot of part (e) emit?`], '', 1250 / 3, [r`Tulis $p$ untuk peluang bahwa titik itu terangsang. Di keadaan tunak yang naik sama banyak dengan yang turun: $W(1-p)=\Gamma p$, jadi

$$p=\frac W{\Gamma+W}=\frac13$$

Laju pancarannya $\Gamma p=1.25\cdot\frac13$ per ns, yaitu 417 juta per detik. Sekuat apa pun lasernya, lajunya tidak bisa melebihi $\Gamma$.`, r`Write $p$ for the probability that the dot is excited. In the steady state as many go up as come down: $W(1-p)=\Gamma p$, so

$$p=\frac W{\Gamma+W}=\frac13$$

The rate of emission is $\Gamma p=1.25\cdot\frac13$ per ns, which is 417 million per second. However strong the laser, the rate cannot exceed $\Gamma$.`])),

  exam('pk-x-kembar', 'pk-kembar', 45, ['Tiga foton di pembagi berkas', 'Three photons on a beam splitter'],
    [r`Sebuah kristal nonlinear disinari laser dengan panjang gelombang 775 nm. Sesekali satu foton laser pecah menjadi dua foton di sekitar 1550 nm, yang kita sebut foton kembar. Energinya kekal, jadi energi kedua foton kembar bersama-sama sama dengan energi foton lasernya.

Kedua foton itu lalu dikirim ke sebuah pembagi berkas 50:50 yang tidak menyerap cahaya. Tulis $a^\dagger$ dan $b^\dagger$ untuk operator yang menambah satu foton di kedua masukan, dan $c^\dagger$, $d^\dagger$ untuk kedua keluaran. Pembagi berkas mengganti $a^\dagger\to\frac{c^\dagger+d^\dagger}{\sqrt2}$ dan $b^\dagger\to\frac{c^\dagger-d^\dagger}{\sqrt2}$.

Kalau kedua foton itu tidak sepenuhnya sama, misalnya karena datang pada waktu yang sedikit berbeda, kesamaannya diukur dengan **tumpang tindih** $v$, dari 0 sampai 1. Peluang bahwa keduanya keluar terpisah adalah $\frac{1-v}2$.`, r`A nonlinear crystal is lit by a laser with the wavelength 775 nm. Now and then one laser photon splits into two photons near 1550 nm, which we call twins. Energy is conserved, so the energies of the two twins add up to that of the laser photon.

The two photons are then sent to a 50:50 beam splitter that does not absorb light. Write $a^\dagger$ and $b^\dagger$ for the operators that add a photon in the two inputs, and $c^\dagger$, $d^\dagger$ for the two outputs. The beam splitter replaces $a^\dagger\to\frac{c^\dagger+d^\dagger}{\sqrt2}$ and $b^\dagger\to\frac{c^\dagger-d^\dagger}{\sqrt2}$.

If the two photons are not entirely equal, for example because they arrive at slightly different times, their likeness is measured by the **overlap** $v$, from 0 to 1. The probability that they leave separately is $\frac{1-v}2$.`],
    {}, [r`Tulis keadaan masuk dengan $m$ dan $n$ foton sebagai $\frac{(a^\dagger)^m(b^\dagger)^n}{\sqrt{m!\,n!}}|0\rangle$. Ganti operatornya, kalikan, lalu pakai $(c^\dagger)^k|0\rangle=\sqrt{k!}\,|k\rangle$.`, r`Write the input state with $m$ and $n$ photons as $\frac{(a^\dagger)^m(b^\dagger)^n}{\sqrt{m!\,n!}}|0\rangle$. Replace the operators, multiply out, then use $(c^\dagger)^k|0\rangle=\sqrt{k!}\,|k\rangle$.`],
    part([r`Satu foton keluar dari kristal dengan panjang gelombang 1530 nm. Berapa panjang gelombang kembarannya, dalam nm?`, r`One photon leaves the crystal with the wavelength 1530 nm. What is the wavelength of its twin, in nm?`], '', partner, [r`Energi sebuah foton $\frac{hc}\lambda$, jadi kekekalan energi memberi

$$\frac1{775}=\frac1{1530}+\frac1\lambda$$

Hasilnya $\lambda=${f(partner, 5)}$ nm.`, r`The energy of a photon is $\frac{hc}\lambda$, so the conservation of energy gives

$$\frac1{775}=\frac1{1530}+\frac1\lambda$$

The result is $\lambda=${f(partner, 5)}$ nm.`], 0.002),
    part([r`Seorang peneliti menggeser waktu datang salah satu foton, dan menghitung klik di mana kedua foton keluar terpisah. Kalau selisih waktunya besar terhitung 1200. Kalau selisihnya nol, di dasar lembah, terhitung 84. Berapa tumpang tindih $v$ kedua foton di dasar lembah itu?`, r`A researcher shifts the arrival time of one of the photons, and counts the clicks in which the two leave separately. For a large time difference the count is 1200. For no difference, at the bottom of the dip, it is 84. What is the overlap $v$ of the two photons at the bottom of the dip?`], '', 0.93, [r`Jauh dari lembah kedua foton tidak tumpang tindih, jadi $v=0$ dan peluangnya $\frac12$. Di dasar lembah peluangnya $\frac{1-v}2$. Perbandingannya

$$1-v=\frac{84}{1200}=0.07$$

jadi $v=0.93$.`, r`Far from the dip the two photons do not overlap, so $v=0$ and the probability is $\frac12$. At the bottom of the dip it is $\frac{1-v}2$. Their ratio is

$$1-v=\frac{84}{1200}=0.07$$

so $v=0.93$.`]),
    part([r`Sebelum pembagi berkas ada saringan di 1550 nm yang meneruskan cahaya selebar 8 nm. Lebar ini diukur pada setengah tinggi (FWHM), dan bentuknya Gauss. Untuk spektrum dengan simpangan baku $\sigma$ (dalam frekuensi sudut) tumpang tindihnya $v=e^{-\sigma^2\tau^2}$, dengan $\tau$ selisih waktu datangnya. Berapa lebar penuh lembahnya pada setengah kedalaman, dinyatakan sebagai selisih lintasan dalam µm?`, r`In front of the beam splitter is a filter at 1550 nm that passes light over a width of 8 nm. This width is measured at half height (FWHM), and its shape is Gaussian. For a spectrum with the standard deviation $\sigma$ (in angular frequency) the overlap is $v=e^{-\sigma^2\tau^2}$, with $\tau$ the difference in arrival time. What is the full width of the dip at half its depth, given as a path difference in µm?`], '', wHom, [r`**Langkah 1: lebar spektrumnya.** Dari $\omega=\frac{2\pi c}\lambda$ didapat $\Delta\omega=\frac{2\pi c\,\Delta\lambda}{\lambda^2}$. Untuk Gauss FWHM sama dengan $2\sqrt{2\ln2}=2.355$ kali simpangan bakunya:

$$\sigma=\frac{2\pi c\,\Delta\lambda}{2.355\,\lambda^2}=${pw(sHom)}\text{ rad/s}$$

**Langkah 2: lebar lembahnya.** Kedalamannya setengah kalau $e^{-\sigma^2\tau^2}=\frac12$, jadi $\tau=\pm\frac{\sqrt{\ln2}}\sigma$. Lebar penuhnya, dikalikan $c$:

$$c\cdot\frac{2\sqrt{\ln2}}\sigma=${f(wHom)}\text{ µm}$$

Jadi waktu datang kedua foton bisa dibandingkan sampai sepersekian pikodetik, dengan detektor yang jauh lebih lambat.`, r`**Step 1: the width of the spectrum.** From $\omega=\frac{2\pi c}\lambda$ we get $\Delta\omega=\frac{2\pi c\,\Delta\lambda}{\lambda^2}$. For a Gaussian the FWHM is $2\sqrt{2\ln2}=2.355$ times the standard deviation:

$$\sigma=\frac{2\pi c\,\Delta\lambda}{2.355\,\lambda^2}=${pw(sHom)}\text{ rad/s}$$

**Step 2: the width of the dip.** The depth is a half if $e^{-\sigma^2\tau^2}=\frac12$, so $\tau=\pm\frac{\sqrt{\ln2}}\sigma$. The full width, times $c$:

$$c\cdot\frac{2\sqrt{\ln2}}\sigma=${f(wHom)}\text{ µm}$$

So the arrival times of the two photons can be compared to a fraction of a picosecond, with detectors that are much slower.`]),
    part([r`Dua foton yang sama persis masuk dari sisi yang **sama**. Berapa peluang bahwa keduanya keluar terpisah?`, r`Two exactly equal photons enter from the **same** side. What is the probability that they leave separately?`], '', 0.5, [r`Keadaan masuknya $\frac{(a^\dagger)^2}{\sqrt2}|0\rangle$. Ganti $a^\dagger$:

$$\frac{(c^\dagger+d^\dagger)^2}{2\sqrt2}=\frac{(c^\dagger)^2+2c^\dagger d^\dagger+(d^\dagger)^2}{2\sqrt2}$$

Suku $c^\dagger d^\dagger$ punya amplitudo $\frac2{2\sqrt2}=\frac1{\sqrt2}$, jadi peluangnya $\frac12$. Itu sama seperti dua lemparan koin. Dari sisi yang sama tidak ada interferensi di antara kedua foton.`, r`The input state is $\frac{(a^\dagger)^2}{\sqrt2}|0\rangle$. Replace $a^\dagger$:

$$\frac{(c^\dagger+d^\dagger)^2}{2\sqrt2}=\frac{(c^\dagger)^2+2c^\dagger d^\dagger+(d^\dagger)^2}{2\sqrt2}$$

The term $c^\dagger d^\dagger$ has the amplitude $\frac2{2\sqrt2}=\frac1{\sqrt2}$, so the probability is $\frac12$. This is the same as for two tosses of a coin. From the same side there is no interference between the two photons.`], 0),
    part([r`Dua foton masuk di satu sisi dan **satu** foton di sisi yang lain. Ketiganya sama persis. Berapa peluang bahwa ketiganya keluar lewat sisi yang sama?`, r`Two photons enter on one side and **one** on the other. All three are exactly equal. What is the probability that all three leave on the same side?`], '', 0.75, [r`Keadaan masuknya $\frac{(a^\dagger)^2b^\dagger}{\sqrt2}|0\rangle$. Tulis $c$ dan $d$ untuk operator keluarannya, supaya lebih pendek:

$$\frac{(c+d)^2(c-d)}{\sqrt2\cdot2\sqrt2}=\frac{c^3+c^2d-cd^2-d^3}4$$

Karena $c^3|0\rangle=\sqrt{3!}\,|3\rangle$, peluang bahwa ketiganya di $c$ adalah $\frac{3!}{16}=\frac38$. Untuk $d$ sama. Jumlahnya $\frac34$.

Untuk tiga koin yang saling bebas peluangnya hanya $\frac14$. Foton yang sama cenderung keluar bersama.`, r`The input state is $\frac{(a^\dagger)^2b^\dagger}{\sqrt2}|0\rangle$. Write $c$ and $d$ for the output operators, to be shorter:

$$\frac{(c+d)^2(c-d)}{\sqrt2\cdot2\sqrt2}=\frac{c^3+c^2d-cd^2-d^3}4$$

Since $c^3|0\rangle=\sqrt{3!}\,|3\rangle$, the probability that all three are in $c$ is $\frac{3!}{16}=\frac38$. For $d$ it is the same. The sum is $\frac34$.

For three independent coins the probability is only $\frac14$. Equal photons tend to leave together.`], 0),
    part([r`Satu foton masuk di setiap sisi. Kedua keluarannya lalu menuju pembagi berkas 50:50 yang kedua. Lengan yang satu memberi fase $\varphi=30°$ lebih besar **per foton** daripada yang lain. Berapa peluang bahwa di akhir kedua foton keluar terpisah?`, r`One photon enters on each side. The two outputs then go to a second 50:50 beam splitter. One arm gives a phase that is $\varphi=30°$ larger **per photon** than the other. What is the probability that at the end the two photons leave separately?`], '', 0.75, [r`**Langkah 1.** Setelah pembagi berkas pertama $\frac{(c+d)(c-d)}2=\frac{c^2-d^2}2$, yaitu $\frac{|2,0\rangle-|0,2\rangle}{\sqrt2}$. Kedua foton selalu ada di lengan yang sama.

**Langkah 2.** Di lengan kedua ada dua foton, jadi fasenya dua kali: $\frac{|2,0\rangle-e^{2i\varphi}|0,2\rangle}{\sqrt2}$.

**Langkah 3.** Menurut (d), di pembagi berkas kedua $|2,0\rangle$ memberi $|1,1\rangle$ dengan amplitudo $\frac1{\sqrt2}$. Untuk $|0,2\rangle$ amplitudonya $-\frac1{\sqrt2}$, karena $(c-d)^2$ berisi $-2cd$. Jadi

$$P=\left\lvert\frac{1+e^{2i\varphi}}2\right\rvert^2=\cos^2\varphi=0.75$$

Untuk satu foton hasilnya $\cos^2\frac\varphi2$. Jadi pola untuk pasangan foton dua kali lebih rapat, dan lebih peka terhadap fase.`, r`**Step 1.** After the first beam splitter we have $\frac{(c+d)(c-d)}2=\frac{c^2-d^2}2$, which is $\frac{|2,0\rangle-|0,2\rangle}{\sqrt2}$. The two photons are always in the same arm.

**Step 2.** In the second arm there are two photons, so the phase counts twice: $\frac{|2,0\rangle-e^{2i\varphi}|0,2\rangle}{\sqrt2}$.

**Step 3.** By (d), at the second beam splitter $|2,0\rangle$ gives $|1,1\rangle$ with the amplitude $\frac1{\sqrt2}$. For $|0,2\rangle$ the amplitude is $-\frac1{\sqrt2}$, because $(c-d)^2$ contains $-2cd$. So

$$P=\left\lvert\frac{1+e^{2i\varphi}}2\right\rvert^2=\cos^2\varphi=0.75$$

For one photon the result is $\cos^2\frac\varphi2$. So the fringes for photon pairs are twice as dense, and more sensitive to the phase.`])),

  exam('pk-x-serat', 'pk-bb84', 50, ['Kunci lewat 100 kilometer', 'A key over 100 kilometres'],
    [r`Alice dan Bob membuat kunci rahasia dengan protokol BB84 lewat serat sepanjang 100 km. Seratnya kehilangan 0.20 dB per km. Detektor Bob berefisiensi 15%. Selain itu, detektornya klik sendiri tanpa foton dengan peluang $Y_0=2\times10^{-6}$ per pulsa. Dari foton yang sampai, 1.5% memberi bit yang salah.

Alice tidak punya sumber foton tunggal. Ia memakai laser yang diredupkan, dengan sebaran Poisson. Pulsa biasa berisi rata-rata $\mu=0.5$ foton. Kadang-kadang ia mengirim **pulsa umpan** dengan $\nu=0.1$, supaya penyadap yang menahan pulsa berfoton satu ketahuan.

Tulis $\eta$ untuk peluang bahwa satu foton sampai dan terdeteksi, dan $Y_n$ untuk peluang klik kalau pulsanya berisi $n$ foton. Peluang klik untuk pulsa dengan rata-rata $\mu$ kira-kira $Q_\mu=Y_0+1-e^{-\eta\mu}$. Bagian klik yang bitnya salah disebut **QBER**, $E_\mu$.

Klik dari pulsa berfoton satu punya peluang $Q_1=Y_1\mu e^{-\mu}$, dan bagian yang salah di antaranya $e_1$. Hanya klik itu yang aman. Dengan entropi biner $h(x)=-x\log_2x-(1-x)\log_2(1-x)$, kunci yang dihasilkan per pulsa adalah

$$R=\frac12\left[Q_1\left(1-h(e_1)\right)-1.16\,Q_\mu h(E_\mu)\right]$$

Faktor $\frac12$ berasal dari pulsa yang basisnya cocok. Bilangan 1.16 adalah ongkos koreksi galat dibandingkan dengan batas Shannon.`, r`Alice and Bob make a secret key with the BB84 protocol over a fibre 100 km long. The fibre loses 0.20 dB per km. Bob's detectors have an efficiency of 15%. They also click by themselves, without a photon, with the probability $Y_0=2\times10^{-6}$ per pulse. Of the photons that arrive, 1.5% give the wrong bit.

Alice has no source of single photons. She uses a dimmed laser, with a Poisson distribution. An ordinary pulse holds $\mu=0.5$ photons on average. Now and then she sends a **decoy pulse** with $\nu=0.1$, so that an eavesdropper who holds back the pulses with one photon is noticed.

Write $\eta$ for the probability that a single photon arrives and is detected, and $Y_n$ for the probability of a click if the pulse holds $n$ photons. The probability of a click for pulses with the mean $\mu$ is about $Q_\mu=Y_0+1-e^{-\eta\mu}$. The fraction of clicks with a wrong bit is called the **QBER**, $E_\mu$.

Clicks from pulses with one photon have the probability $Q_1=Y_1\mu e^{-\mu}$, and a fraction $e_1$ of them is wrong. Only these clicks are secure. With the binary entropy $h(x)=-x\log_2x-(1-x)\log_2(1-x)$, the key produced per pulse is

$$R=\frac12\left[Q_1\left(1-h(e_1)\right)-1.16\,Q_\mu h(E_\mu)\right]$$

The factor $\frac12$ comes from the pulses with matching bases. The number 1.16 is the cost of error correction compared with Shannon's limit.`],
    {}, [r`Klik palsu tidak membawa informasi, jadi salah di separuh kasusnya. Batas bawah $Y_1$ dari kedua kuat cahaya dibuktikan di materinya: $Y_1\ge\frac\mu{\mu\nu-\nu^2}\left[Q_\nu e^\nu-\frac{\nu^2}{\mu^2}Q_\mu e^\mu-\frac{\mu^2-\nu^2}{\mu^2}Y_0\right]$.`, r`False clicks carry no information, so they are wrong half of the time. The lower bound on $Y_1$ from the two strengths is proved in the lesson: $Y_1\ge\frac\mu{\mu\nu-\nu^2}\left[Q_\nu e^\nu-\frac{\nu^2}{\mu^2}Q_\mu e^\mu-\frac{\mu^2-\nu^2}{\mu^2}Y_0\right]$.`],
    part([r`Berapa peluang $\eta$ bahwa satu foton sampai dan terdeteksi, dalam persen?`, r`What is the probability $\eta$ that a single photon arrives and is detected, in percent?`], '%', 0.15, [r`Kehilangan di seratnya $100\cdot0.20=20$ dB, jadi yang sampai $10^{-20/10}=0.01$. Kalikan dengan efisiensi detektornya:

$$\eta=0.01\cdot0.15=0.0015=0.15\%$$`, r`The loss in the fibre is $100\cdot0.20=20$ dB, so $10^{-20/10}=0.01$ arrives. Multiply by the efficiency of the detector:

$$\eta=0.01\cdot0.15=0.0015=0.15\%$$`], 0),
    part([r`Berapa QBER $E_\mu$ untuk pulsa biasa, dalam persen?`, r`What is the QBER $E_\mu$ of the ordinary pulses, in percent?`], '%', wrong * 100, [r`Peluang kliknya $Q_\mu=2\times10^{-6}+1-e^{-0.00075}=${pw(gain(0.5), 4)}$. Klik yang salah berasal dari dua sumber: setengah dari klik palsu, dan 1.5% dari klik karena foton:

$$E_\mu=\frac{10^{-6}+0.015\cdot${pw(gain(0.5) - Y0, 4)}}{${pw(gain(0.5), 4)}}=${f(wrong * 100)}\%$$`, r`The probability of a click is $Q_\mu=2\times10^{-6}+1-e^{-0.00075}=${pw(gain(0.5), 4)}$. Wrong clicks have two sources: half of the false clicks, and 1.5% of the clicks from photons:

$$E_\mu=\frac{10^{-6}+0.015\cdot${pw(gain(0.5) - Y0, 4)}}{${pw(gain(0.5), 4)}}=${f(wrong * 100)}\%$$`]),
    part([r`Berapa batas bawah untuk $Y_1$ yang didapat dari kedua kuat cahaya itu, dalam satuan $10^{-3}$?`, r`What lower bound on $Y_1$ follows from these two strengths, in units of $10^{-3}$?`], '', y1 * 1e3, [r`Untuk umpannya $Q_\nu=${pw(gain(0.1), 4)}$. Faktor di depannya $\frac{0.5}{0.05-0.01}=12.5$, dan $\frac{\nu^2}{\mu^2}=0.04$. Jadi

$$Y_1\ge12.5\left[Q_\nu e^{0.1}-0.04\,Q_\mu e^{0.5}-0.96\,Y_0\right]=${pw(y1)}$$

Nilai yang sebenarnya $\eta+Y_0=1.502\times10^{-3}$. Jadi dengan satu jenis umpan saja batasnya hanya 3% terlalu rendah.`, r`For the decoys $Q_\nu=${pw(gain(0.1), 4)}$. The factor in front is $\frac{0.5}{0.05-0.01}=12.5$, and $\frac{\nu^2}{\mu^2}=0.04$. So

$$Y_1\ge12.5\left[Q_\nu e^{0.1}-0.04\,Q_\mu e^{0.5}-0.96\,Y_0\right]=${pw(y1)}$$

The true value is $\eta+Y_0=1.502\times10^{-3}$. So with a single kind of decoy the bound is only 3% too low.`]),
    part([r`Galat dari pulsa berfoton satu $e_1=1.6\%$, dan Alice mengirim 1 miliar pulsa per detik. Pakai batas dari (c). Berapa kbit kunci yang dihasilkan per detik?`, r`The error of the pulses with one photon is $e_1=1.6\%$, and Alice sends 1 billion pulses per second. Use the bound of (c). How many kbit of key are produced per second?`], '', keyBit * 1e6, [r`**Bagian yang aman.** $Q_1=Y_1\cdot0.5\,e^{-0.5}=${pw(one)}$, dan $h(0.016)=${f(h2(0.016))}$.

**Koreksi galat.** $h(E_\mu)=${f(h2(wrong))}$.

Masukkan ke rumusnya:

$$R=\frac12\left[${pw(one)}\cdot${f(1 - h2(0.016))}-1.16\cdot${pw(gain(0.5), 4)}\cdot${f(h2(wrong))}\right]=${pw(keyBit)}$$

Dikalikan $10^9$ pulsa per detik itu ${f(keyBit * 1e6)} kbit/s. Itu cukup untuk mengganti kunci AES-256 ratusan kali per detik.`, r`**The secure part.** $Q_1=Y_1\cdot0.5\,e^{-0.5}=${pw(one)}$, and $h(0.016)=${f(h2(0.016))}$.

**Error correction.** $h(E_\mu)=${f(h2(wrong))}$.

Insert these into the formula:

$$R=\frac12\left[${pw(one)}\cdot${f(1 - h2(0.016))}-1.16\cdot${pw(gain(0.5), 4)}\cdot${f(h2(wrong))}\right]=${pw(keyBit)}$$

Times $10^9$ pulses per second this is ${f(keyBit * 1e6)} kbit/s. That is enough to change an AES-256 key hundreds of times per second.`]),
    part([r`Sekarang Alice punya sumber foton tunggal yang sempurna. Kunci hanya bisa dibuat kalau QBER-nya di bawah 11%. Pada jarak berapa km QBER-nya mencapai 11%, dengan detektor yang sama?`, r`Now Alice has a perfect source of single photons. A key can be made only if the QBER is below 11%. At what distance in km does the QBER reach 11%, with the same detectors?`], '', reach, [r`Tulis $t$ untuk peluang bahwa foton sampai dan terdeteksi. Seperti di (b)

$$\frac{\frac12Y_0+0.015\,t}{Y_0+t}=0.11\quad\Rightarrow\quad t=\frac{0.39}{0.095}\,Y_0=${pw(Y0 * 0.39 / 0.095)}$$

Untuk serat sepanjang $L$ km $t=0.15\cdot10^{-0.02L}$. Jadi

$$L=50\log_{10}\frac{0.15}{${pw(Y0 * 0.39 / 0.095)}}=${f(reach)}\text{ km}$$

Yang membatasi jaraknya bukan kehilangan foton itu sendiri. Kehilangan hanya membuat kuncinya lambat. Batasnya tercapai kalau foton yang sampai sudah sejarang klik palsunya.`, r`Write $t$ for the probability that a photon arrives and is detected. As in (b)

$$\frac{\frac12Y_0+0.015\,t}{Y_0+t}=0.11\quad\Rightarrow\quad t=\frac{0.39}{0.095}\,Y_0=${pw(Y0 * 0.39 / 0.095)}$$

For a fibre of $L$ km $t=0.15\cdot10^{-0.02L}$. So

$$L=50\log_{10}\frac{0.15}{${pw(Y0 * 0.39 / 0.095)}}=${f(reach)}\text{ km}$$

What limits the distance is not the loss of photons itself. Loss only makes the key slow. The limit is reached when arriving photons are about as rare as false clicks.`]),
    part([r`Klik palsunya dibuat 100 kali lebih jarang. Berapa km jarak di bagian (e) bertambah?`, r`False clicks are made 100 times rarer. By how many km does the distance of part (e) grow?`], '', 100, [r`$t$ di batasnya sebanding dengan $Y_0$, jadi juga boleh 100 kali lebih kecil. Itu 20 dB kehilangan tambahan. Dengan 0.20 dB per km hasilnya tepat 100 km.`, r`The value of $t$ at the limit is proportional to $Y_0$, so it may also be 100 times smaller. This is 20 dB of additional loss. At 0.20 dB per km the result is exactly 100 km.`], 0)),
];

export const PK_MATTER_EXAMS = [
  exam('pk-x-kompas', 'pk-nv', 50, ['Kompas sebesar atom', 'A compass the size of an atom'],
    [r`Pusat NV adalah cacat di dalam berlian yang punya spin 1. Energinya, dibagi dengan $h$, adalah $\frac Hh=D\,S_z^2+\gamma\,\mathbf B\cdot\mathbf S$. Sumbu $z$ adalah sumbu cacatnya, $D=2870$ MHz, dan $\gamma=28.03$ GHz/T. Medan $\mathbf B$ membuat sudut $\theta$ dengan sumbu itu.

Spinnya disiapkan di keadaan $m=0$. Kalau gelombang mikro dengan frekuensi yang tepat memindahkannya ke salah satu dari kedua tingkat yang lain, cahaya merahnya meredup. Pada satu pusat NV terlihat dua frekuensi seperti itu:

$$f_1=${l1}\text{ MHz},\qquad f_2=${l2}\text{ MHz}$$

Untuk bagian (c) dan (d) medan yang kecil diukur dengan cara Ramsey. Spin berputar bebas selama waktu $\tau$, lalu dibaca. Satu bacaan memberi rata-rata $\bar n$ foton. Kontrasnya turun terhadap waktu sebagai $C=C_0e^{-\tau/T_2^*}$. Kalau pengukuran itu diulang terus selama waktu $T$, medan terkecil yang terlihat $\frac{\eta_B}{\sqrt T}$, dengan $\eta_B=\frac1{2\pi\gamma C\sqrt{\bar n\,\tau}}$.`, r`An NV centre is a defect in diamond that has a spin 1. Its energy, divided by $h$, is $\frac Hh=D\,S_z^2+\gamma\,\mathbf B\cdot\mathbf S$. The $z$ axis is the axis of the defect, $D=2870$ MHz, and $\gamma=28.03$ GHz/T. The field $\mathbf B$ makes the angle $\theta$ with this axis.

The spin is prepared in the state $m=0$. When microwaves of the right frequency move it to one of the two other levels, its red light dims. For one NV centre two such frequencies are seen:

$$f_1=${l1}\text{ MHz},\qquad f_2=${l2}\text{ MHz}$$

For parts (c) and (d) a small field is measured by the Ramsey method. The spin turns freely for the time $\tau$, and is then read. One reading gives $\bar n$ photons on average. The contrast falls with time as $C=C_0e^{-\tau/T_2^*}$. If this measurement is repeated continuously for the time $T$, the smallest field that is seen is $\frac{\eta_B}{\sqrt T}$, with $\eta_B=\frac1{2\pi\gamma C\sqrt{\bar n\,\tau}}$.`],
    {}, [r`Kurangi $\frac23D$ dari energinya, supaya jumlah ketiga tingkatnya nol. Lalu tingkat-tingkat itu $\lambda_1=-\frac{f_1+f_2}3$, $\lambda_2=\lambda_1+f_1$, dan $\lambda_3=\lambda_1+f_2$. Hasil kalinya sama dengan determinan matriksnya: $\lambda_1\lambda_2\lambda_3=-\frac{2D^3}{27}+\frac{D(\gamma B)^2(3\cos^2\theta-1)}3$.`, r`Subtract $\frac23D$ from the energy, so that the three levels add up to zero. Then these levels are $\lambda_1=-\frac{f_1+f_2}3$, $\lambda_2=\lambda_1+f_1$ and $\lambda_3=\lambda_1+f_2$. Their product equals the determinant of the matrix: $\lambda_1\lambda_2\lambda_3=-\frac{2D^3}{27}+\frac{D(\gamma B)^2(3\cos^2\theta-1)}3$.`],
    part([r`Berapa kuat medannya, dalam mT?`, r`What is the strength of the field, in mT?`], '', sqrt(G2) / 28.03, [r`Untuk arah medan mana pun berlaku $f_1^2+f_2^2-f_1f_2=D^2+3(\gamma B)^2$, seperti dibuktikan di materinya. Jadi

$$\gamma B=\sqrt{\frac{f_1^2+f_2^2-f_1f_2-D^2}3}=${f(sqrt(G2), 4)}\text{ MHz}$$

Dibagi dengan 28.03 MHz per mT hasilnya ${f(sqrt(G2) / 28.03)} mT.`, r`For any direction of the field $f_1^2+f_2^2-f_1f_2=D^2+3(\gamma B)^2$ holds, as is proved in the lesson. So

$$\gamma B=\sqrt{\frac{f_1^2+f_2^2-f_1f_2-D^2}3}=${f(sqrt(G2), 4)}\text{ MHz}$$

Divided by 28.03 MHz per mT the result is ${f(sqrt(G2) / 28.03)} mT.`]),
    part([r`Berapa sudut $\theta$ di antara medan dan sumbu NV, dalam derajat? Hitung **tanpa** menganggap medannya lemah.`, r`What is the angle $\theta$ between the field and the NV axis, in degrees? Calculate it **without** assuming a weak field.`], '°', acos(sqrt(c2)) / deg, [r`**Langkah 1.** Ketiga tingkatnya $${f(low, 6)}$, $${f(low + l1, 5)}$, dan $${f(low + l2, 5)}$ MHz. Jumlahnya memang nol.

**Langkah 2.** Kalikan ketiganya dan pakai rumus determinannya, yang diselesaikan untuk $\cos^2\theta$:

$$\cos^2\theta=\frac13\left[1+\frac{3\lambda_1\lambda_2\lambda_3/D+\frac29D^2}{(\gamma B)^2}\right]=${f(c2)}$$

Jadi $\theta=${f(acos(sqrt(c2)) / deg)}°$. Karena yang muncul hanya $\cos^2\theta$, satu pusat NV tidak bisa membedakan medan ke depan dari medan ke belakang.`, r`**Step 1.** The three levels are $${f(low, 6)}$, $${f(low + l1, 5)}$ and $${f(low + l2, 5)}$ MHz. Their sum is indeed zero.

**Step 2.** Multiply the three and use the formula of the determinant, solved for $\cos^2\theta$:

$$\cos^2\theta=\frac13\left[1+\frac{3\lambda_1\lambda_2\lambda_3/D+\frac29D^2}{(\gamma B)^2}\right]=${f(c2)}$$

So $\theta=${f(acos(sqrt(c2)) / deg)}°$. As only $\cos^2\theta$ appears, one NV centre cannot tell a field pointing forwards from one pointing backwards.`]),
    part([r`$T_2^*=0.60$ µs. Untuk $\tau$ berapa, dalam µs, $\eta_B$ paling kecil?`, r`$T_2^*=0.60$ µs. For which $\tau$, in µs, is $\eta_B$ smallest?`], '', 0.3, [r`$\eta_B$ sebanding dengan $\frac{e^{\tau/T_2^*}}{\sqrt\tau}$. Di minimumnya turunan dari logaritmanya nol:

$$\frac d{d\tau}\left(\frac\tau{T_2^*}-\frac12\ln\tau\right)=\frac1{T_2^*}-\frac1{2\tau}=0$$

Jadi $\tau=\frac{T_2^*}2=0.30$ µs. Waktu yang lebih panjang mengumpulkan lebih banyak fase, tetapi kontrasnya turun lebih cepat.`, r`$\eta_B$ is proportional to $\frac{e^{\tau/T_2^*}}{\sqrt\tau}$. At the minimum the derivative of its logarithm is zero:

$$\frac d{d\tau}\left(\frac\tau{T_2^*}-\frac12\ln\tau\right)=\frac1{T_2^*}-\frac1{2\tau}=0$$

So $\tau=\frac{T_2^*}2=0.30$ µs. A longer time collects more phase, but the contrast falls faster.`], 0.01),
    part([r`Sebuah kubus berlian dengan sisi 10 µm berisi $10^{17}$ pusat NV per cm³. Hanya seperempatnya punya sumbu ke arah yang dipakai. $C_0=0.02$, dan setiap pusat NV memberi rata-rata 0.02 foton per bacaan. Berapa $\eta_B$ dengan $\tau$ terbaik dari (c), dalam nT/√Hz?`, r`A cube of diamond with a side of 10 µm holds $10^{17}$ NV centres per cm³. Only a quarter of them have their axis in the direction used. $C_0=0.02$, and every NV centre gives 0.02 photons per reading on average. What is $\eta_B$ for the best $\tau$ of (c), in nT/√Hz?`], '', etaNV * 1e9, [r`**Jumlah fotonnya.** Volume kubusnya $(10^{-3}\text{ cm})^3=10^{-9}$ cm³. Jadi ada $10^{17}\cdot10^{-9}\cdot\frac14=2.5\times10^7$ pusat NV yang berguna, dan $\bar n=0.02\cdot2.5\times10^7=5\times10^5$.

**Kepekaannya.** Di $\tau=\frac{T_2^*}2$ kontrasnya $C=C_0e^{-1/2}$, jadi

$$\eta_B=\frac{\sqrt e}{2\pi\gamma C_0\sqrt{\bar n\,\tau}}=${pw(etaNV)}\text{ T/√Hz}$$

Itu ${f(etaNV * 1e9)} nT/√Hz.`, r`**The number of photons.** The volume of the cube is $(10^{-3}\text{ cm})^3=10^{-9}$ cm³. So there are $10^{17}\cdot10^{-9}\cdot\frac14=2.5\times10^7$ useful NV centres, and $\bar n=0.02\cdot2.5\times10^7=5\times10^5$.

**The sensitivity.** At $\tau=\frac{T_2^*}2$ the contrast is $C=C_0e^{-1/2}$, so

$$\eta_B=\frac{\sqrt e}{2\pi\gamma C_0\sqrt{\bar n\,\tau}}=${pw(etaNV)}\text{ T/√Hz}$$

This is ${f(etaNV * 1e9)} nT/√Hz.`]),
    part([r`Sebuah proton berperilaku seperti magnet kecil dengan momen $\mu=1.41\times10^{-26}$ J/T. Medan di sumbunya, pada jarak $r$, adalah $\frac{\mu_0}{4\pi}\cdot\frac{2\mu}{r^3}$. Berapa medannya pada jarak 10 nm, dalam nT?`, r`A proton behaves like a small magnet with the moment $\mu=1.41\times10^{-26}$ J/T. The field on its axis, at the distance $r$, is $\frac{\mu_0}{4\pi}\cdot\frac{2\mu}{r^3}$. What is the field at the distance 10 nm, in nT?`], '', proton * 1e9, [r`Dengan $\frac{\mu_0}{4\pi}=10^{-7}$ T m/A dan $r^3=10^{-24}$ m³:

$$B=10^{-7}\cdot\frac{2\cdot1.41\times10^{-26}}{10^{-24}}=${pw(proton)}\text{ T}=${f(proton * 1e9)}\text{ nT}$$`, r`With $\frac{\mu_0}{4\pi}=10^{-7}$ T m/A and $r^3=10^{-24}$ m³:

$$B=10^{-7}\cdot\frac{2\cdot1.41\times10^{-26}}{10^{-24}}=${pw(proton)}\text{ T}=${f(proton * 1e9)}\text{ nT}$$`]),
    part([r`Satu pusat NV di dekat permukaan diukur dengan gema, dan punya $\eta_B=10$ nT/√Hz. Berapa detik pengukuran yang diperlukan supaya medan proton di (e) tiga kali lebih besar dari deraunya?`, r`One NV centre near the surface is measured with echoes, and has $\eta_B=10$ nT/√Hz. How many seconds of measurement are needed for the field of the proton in (e) to be three times its noise?`], 's', (30 / (proton * 1e9)) ** 2, [r`Setelah waktu $T$ deraunya $\frac{\eta_B}{\sqrt T}$, dan itu harus sama dengan $\frac B3$:

$$T=\left(\frac{3\cdot10}{${f(proton * 1e9)}}\right)^2=${f((30 / (proton * 1e9)) ** 2)}\text{ s}$$

Jadi satu proton bisa terlihat dalam waktu sekitar dua menit. Pada jarak 20 nm medannya 8 kali lebih kecil, jadi waktunya 64 kali lebih lama. Karena itu pusat NV-nya harus sangat dekat dengan permukaan.`, r`After the time $T$ the noise is $\frac{\eta_B}{\sqrt T}$, and this must equal $\frac B3$:

$$T=\left(\frac{3\cdot10}{${f(proton * 1e9)}}\right)^2=${f((30 / (proton * 1e9)) ** 2)}\text{ s}$$

So a single proton can be seen in about two minutes. At 20 nm the field is 8 times weaker, so the time is 64 times longer. That is why the NV centre must be very close to the surface.`])),

  exam('pk-x-transmon', 'pk-transmon', 50, ['Dari frekuensi ke hambatan', 'From a frequency to a resistance'],
    [r`Kamu diminta merancang sebuah transmon dengan frekuensi $f_{01}=4.80$ GHz. Transmon adalah sambungan Josephson dengan energi $E_J$ yang dipasang paralel dengan sebuah kapasitor. Energi untuk menambahkan satu elektron ke kapasitor itu $E_C$, dan di sini $\frac{E_C}h=200$ MHz.

Pakai rumus pendekatan $hf_{01}=\sqrt{8E_JE_C}-E_C$. Perpindahan dari tingkat 1 ke tingkat 2 punya frekuensi yang lebih rendah sebesar $\frac{E_C}h$, jadi anharmonisitasnya $\alpha=-200$ MHz.

Sambungannya dibuat dari aluminium, dengan celah energi $\Delta_s=180$ µeV. Arus terbesar yang bisa lewat tanpa tegangan $I_c$. Berlaku $E_J=\frac{\Phi_0I_c}{2\pi}$, dengan $\Phi_0=\frac h{2e}$ kuantum fluks. Rumus Ambegaokar dan Baratoff menghubungkan $I_c$ dengan hambatan $R_n$ sambungan itu di suhu ruangan: $I_cR_n=\frac{\pi\Delta_s}{2e}$.`, r`You are asked to design a transmon with the frequency $f_{01}=4.80$ GHz. A transmon is a Josephson junction with the energy $E_J$ in parallel with a capacitor. The energy needed to add one electron to this capacitor is $E_C$, and here $\frac{E_C}h=200$ MHz.

Use the approximate formula $hf_{01}=\sqrt{8E_JE_C}-E_C$. The transition from level 1 to level 2 has a frequency lower by $\frac{E_C}h$, so the anharmonicity is $\alpha=-200$ MHz.

The junction is made of aluminium, with the energy gap $\Delta_s=180$ µeV. The largest current that can pass without a voltage is $I_c$. We have $E_J=\frac{\Phi_0I_c}{2\pi}$, with $\Phi_0=\frac h{2e}$ the flux quantum. The formula of Ambegaokar and Baratoff relates $I_c$ to the resistance $R_n$ of the junction at room temperature: $I_cR_n=\frac{\pi\Delta_s}{2e}$.`],
    {}, [r`Balikkan rumus-rumus itu satu per satu: dari $f_{01}$ ke $E_J$, ke $I_c$, lalu ke $R_n$. Untuk bagian (f): keadaan $|11\rangle$ didorong oleh $|20\rangle$ dan $|02\rangle$ dengan elemen matriks $\sqrt2\,g$. Pergeseran $|01\rangle$ dan $|10\rangle$ karena satu sama lain berlawanan, jadi jumlahnya nol.`, r`Invert the formulas one by one: from $f_{01}$ to $E_J$, to $I_c$, then to $R_n$. For part (f): the state $|11\rangle$ is pushed by $|20\rangle$ and $|02\rangle$ with the matrix element $\sqrt2\,g$. The shifts of $|01\rangle$ and $|10\rangle$ caused by each other are opposite, so their sum is zero.`],
    part([r`Berapa $\frac{E_J}h$, dalam GHz?`, r`What is $\frac{E_J}h$, in GHz?`], '', 15.625, [r`Dari rumusnya $\sqrt{8E_JE_C}=h(4.80+0.20)$ GHz. Kuadratkan dan bagi:

$$\frac{E_J}h=\frac{5.00^2}{8\cdot0.200}=15.6\text{ GHz}$$

Perbandingan $\frac{E_J}{E_C}=78$ memang jauh lebih besar dari 1, seperti yang diperlukan sebuah transmon.`, r`From the formula $\sqrt{8E_JE_C}=h(4.80+0.20)$ GHz. Square it and divide:

$$\frac{E_J}h=\frac{5.00^2}{8\cdot0.200}=15.6\text{ GHz}$$

The ratio $\frac{E_J}{E_C}=78$ is indeed much larger than 1, as a transmon needs.`]),
    part([r`Berapa hambatan $R_n$ sambungannya di suhu ruangan, dalam kΩ?`, r`What is the resistance $R_n$ of the junction at room temperature, in kΩ?`], '', Rn / 1000, [r`**Arusnya.** $I_c=\frac{2\pi E_J}{\Phi_0}=${f(Ic * 1e9)}$ nA.

**Hambatannya.** $\frac{\Delta_s}e=180$ µV, jadi

$$R_n=\frac{\pi\cdot180\text{ µV}}{2I_c}=${f(Rn / 1000)}\text{ kΩ}$$

Hambatan ini bisa diukur dalam beberapa detik dengan alat ukur biasa. Dengan begitu chip yang salah ketahuan sebelum didinginkan, yang memakan waktu beberapa hari.`, r`**The current.** $I_c=\frac{2\pi E_J}{\Phi_0}=${f(Ic * 1e9)}$ nA.

**The resistance.** $\frac{\Delta_s}e=180$ µV, so

$$R_n=\frac{\pi\cdot180\text{ µV}}{2I_c}=${f(Rn / 1000)}\text{ kΩ}$$

This resistance can be measured in a few seconds with an ordinary meter. In this way a faulty chip is found before it is cooled, which takes days.`]),
    part([r`Sambungannya diganti dengan sebuah SQUID simetris, yaitu lingkaran dengan dua sambungan yang sama. Jumlah energi kedua sambungan itu sama dengan $E_J$ di (a), dan dengan fluks $\Phi$ di dalam lingkarannya $E_J(\Phi)=E_J\left\lvert\cos\frac{\pi\Phi}{\Phi_0}\right\rvert$. Untuk $\frac\Phi{\Phi_0}$ berapa frekuensi qubitnya turun ke 4.40 GHz?`, r`The junction is replaced by a symmetric SQUID, a loop with two equal junctions. The sum of the energies of the two junctions equals the $E_J$ of (a), and with a flux $\Phi$ in the loop $E_J(\Phi)=E_J\left\lvert\cos\frac{\pi\Phi}{\Phi_0}\right\rvert$. For which $\frac\Phi{\Phi_0}$ does the frequency of the qubit fall to 4.40 GHz?`], '', flux, [r`Akar $\sqrt{8E_JE_C}$ harus turun dari 5.00 ke 4.60 GHz:

$$5.00\sqrt{\cos\frac{\pi\Phi}{\Phi_0}}=4.60\quad\Rightarrow\quad\cos\frac{\pi\Phi}{\Phi_0}=0.92^2=0.8464$$

Jadi $\frac\Phi{\Phi_0}=${f(flux)}$.`, r`The root $\sqrt{8E_JE_C}$ must fall from 5.00 to 4.60 GHz:

$$5.00\sqrt{\cos\frac{\pi\Phi}{\Phi_0}}=4.60\quad\Rightarrow\quad\cos\frac{\pi\Phi}{\Phi_0}=0.92^2=0.8464$$

So $\frac\Phi{\Phi_0}=${f(flux)}$.`]),
    part([r`Untuk membaca qubitnya (di 4.80 GHz) dipasang sebuah resonator dengan frekuensi 6.50 GHz dan kopling $\frac g{2\pi}=80$ MHz. Frekuensi resonator bergeser $\pm\chi$ menurut keadaan qubit, dengan $\chi=\frac{g^2}\Delta\cdot\frac\alpha{\Delta+\alpha}$ dan $\Delta=\omega_q-\omega_r$. Berapa $\frac{\lvert\chi\rvert}{2\pi}$, dalam kHz?`, r`To read the qubit (at 4.80 GHz) a resonator is attached, with the frequency 6.50 GHz and the coupling $\frac g{2\pi}=80$ MHz. The frequency of the resonator shifts by $\pm\chi$ according to the state of the qubit, with $\chi=\frac{g^2}\Delta\cdot\frac\alpha{\Delta+\alpha}$ and $\Delta=\omega_q-\omega_r$. What is $\frac{\lvert\chi\rvert}{2\pi}$, in kHz?`], '', -chi * 1000, [r`Beda frekuensinya $\frac\Delta{2\pi}=4.80-6.50=-1.70$ GHz. Jadi $\frac{g^2}\Delta=\frac{80^2}{-1700}=-3.76$ MHz, dan

$$\frac\chi{2\pi}=-3.76\cdot\frac{-0.2}{-1.9}=${f(chi)}\text{ MHz}$$

yaitu ${f(-chi * 1000)} kHz tanpa tandanya.`, r`The difference in frequency is $\frac\Delta{2\pi}=4.80-6.50=-1.70$ GHz. So $\frac{g^2}\Delta=\frac{80^2}{-1700}=-3.76$ MHz, and

$$\frac\chi{2\pi}=-3.76\cdot\frac{-0.2}{-1.9}=${f(chi)}\text{ MHz}$$

which is ${f(-chi * 1000)} kHz without its sign.`]),
    part([r`Rumus untuk $\chi$ hanya berlaku kalau jumlah foton di resonator jauh di bawah $n_c=\frac{\Delta^2}{4g^2}$. Berapa $n_c$?`, r`The formula for $\chi$ only holds if the number of photons in the resonator is far below $n_c=\frac{\Delta^2}{4g^2}$. What is $n_c$?`], '', 1.7 ** 2 / (4 * 0.0064), [r`$$n_c=\frac{1.70^2}{4\cdot0.080^2}=113$$

Pada jumlah foton ini koplingnya, $2g\sqrt n$, sama besar dengan $\lvert\Delta\rvert$. Lalu keadaan qubit dan resonator bercampur kuat, dan koplingnya bukan lagi gangguan yang kecil. Jadi sinyal pembacaan tidak bisa dibuat sekuat yang kita mau.`, r`$$n_c=\frac{1.70^2}{4\cdot0.080^2}=113$$

At this number of photons the coupling, $2g\sqrt n$, is as large as $\lvert\Delta\rvert$. Then the states of qubit and resonator mix strongly, and the coupling is no longer a small perturbation. So the readout signal cannot be made as strong as we like.`]),
    part([r`Transmon tetangganya punya frekuensi yang berbeda 80 MHz, dan $\alpha$ yang sama. Di antara keduanya ada kopling sisa yang tidak diinginkan, sebesar $\frac g{2\pi}=3.0$ MHz. Karena itu energi $|11\rangle$ tidak lagi sama dengan jumlah energi $|01\rangle$ dan $|10\rangle$. Berapa selisihnya, dalam kHz?`, r`The neighbouring transmon has a frequency that differs by 80 MHz, and the same $\alpha$. Between the two there is an unwanted leftover coupling of $\frac g{2\pi}=3.0$ MHz. Because of this the energy of $|11\rangle$ is no longer the sum of the energies of $|01\rangle$ and $|10\rangle$. What is the difference, in kHz?`], '', zz * 1000, [r`**Jarak energinya.** Di $|20\rangle$ dan $|02\rangle$ satu kuantum berpindah ke qubit yang lain. Energinya terhadap $|11\rangle$ adalah $\pm80-200$ MHz, jadi $-120$ dan $-280$ MHz. Keduanya di **bawah** $|11\rangle$.

**Pergeserannya.** Tingkat yang lebih rendah mendorong $|11\rangle$ ke atas. Menurut teori gangguan orde kedua, dengan elemen matriks $\sqrt2\,g$:

$$2\cdot3.0^2\left(\frac1{120}+\frac1{280}\right)=${f(zz)}\text{ MHz}$$

Itu ${f(zz * 1000)} kHz. Selama gerbang 40 ns ini memberi fase $2\pi\cdot0.214\cdot0.040=0.054$ rad yang tidak diminta. Gangguan ini disebut **bisikan silang ZZ** di antara tetangga.`, r`**The energy distances.** In $|20\rangle$ and $|02\rangle$ one quantum has moved to the other qubit. Their energy relative to $|11\rangle$ is $\pm80-200$ MHz, so $-120$ and $-280$ MHz. Both are **below** $|11\rangle$.

**The shift.** Lower levels push $|11\rangle$ upwards. By second-order perturbation theory, with the matrix element $\sqrt2\,g$:

$$2\cdot3.0^2\left(\frac1{120}+\frac1{280}\right)=${f(zz)}\text{ MHz}$$

This is ${f(zz * 1000)} kHz. During a gate of 40 ns it gives a phase of $2\pi\cdot0.214\cdot0.040=0.054$ rad that nobody asked for. This disturbance is called **ZZ crosstalk** between neighbours.`])),

  exam('pk-x-perangkap', 'pk-ion', 50, ['Merancang perangkap iterbium', 'Designing an ytterbium trap'],
    [r`Sebuah ion $^{171}$Yb$^+$, dengan massa $m=170.94$ u dan muatan $e$, ditahan di sebuah perangkap Paul. Tegangan $V\cos\Omega t$ di elektrodenya berayun dengan $\frac\Omega{2\pi}=40$ MHz, dan jarak dari pusat ke elektrodenya $r_0=0.20$ mm.

Di arah melintang ion bergerak lambat seperti di dalam osilator dengan frekuensi sudut $\omega=\frac{q\Omega}{2\sqrt2}$, dengan $q=\frac{2eV}{mr_0^2\Omega^2}$. Rumus ini berlaku untuk $q$ yang kecil, dan ionnya hanya terjebak kalau $q<0.908$. Selain gerak lambat itu, ion yang berada di jarak $X$ dari pusat bergetar cepat dengan frekuensi $\Omega$ dan amplitudo $\frac q2X$.

Perancangnya ingin $\frac\omega{2\pi}=3.0$ MHz. Di sepanjang sumbu perangkap ion ditahan oleh medan tetap, yang membuat osilator dengan $\frac{\omega_z}{2\pi}=0.50$ MHz.`, r`An ion $^{171}$Yb$^+$, with the mass $m=170.94$ u and the charge $e$, is held in a Paul trap. The voltage $V\cos\Omega t$ on its electrodes oscillates with $\frac\Omega{2\pi}=40$ MHz, and the distance from the centre to the electrodes is $r_0=0.20$ mm.

In the transverse direction the ion moves slowly as in an oscillator with the angular frequency $\omega=\frac{q\Omega}{2\sqrt2}$, with $q=\frac{2eV}{mr_0^2\Omega^2}$. This formula holds for small $q$, and the ion is trapped only if $q<0.908$. Besides this slow motion, an ion at the distance $X$ from the centre trembles fast with the frequency $\Omega$ and the amplitude $\frac q2X$.

The designer wants $\frac\omega{2\pi}=3.0$ MHz. Along the axis of the trap the ion is held by a static field, which makes an oscillator with $\frac{\omega_z}{2\pi}=0.50$ MHz.`],
    {}, [r`Mulailah dari frekuensi yang diminta, dan cari $q$ lalu $V$. Untuk tiga ion di sumbunya: ion tengah berada di 0 dan ion luar di $\pm d$. Setiap ion luar ditolak oleh **dua** ion yang lain, pada jarak $d$ dan $2d$.`, r`Start from the frequency wanted, and find $q$ and then $V$. For three ions on the axis: the middle ion is at 0 and the outer ones at $\pm d$. Every outer ion is repelled by the **two** others, at the distances $d$ and $2d$.`],
    part([r`Berapa $q$ yang diperlukan?`, r`Which $q$ is needed?`], '', qY, [r`Dari $\omega=\frac{q\Omega}{2\sqrt2}$ didapat

$$q=2\sqrt2\,\frac\omega\Omega=2\sqrt2\cdot\frac{3.0}{40}=${f(qY)}$$

Itu jauh di bawah batas 0.908, jadi ionnya terjebak dan rumus pendekatannya boleh dipakai.`, r`From $\omega=\frac{q\Omega}{2\sqrt2}$ we get

$$q=2\sqrt2\,\frac\omega\Omega=2\sqrt2\cdot\frac{3.0}{40}=${f(qY)}$$

This is far below the limit of 0.908, so the ion is trapped and the approximate formula may be used.`]),
    part([r`Berapa amplitudo tegangan $V$ yang diperlukan?`, r`Which amplitude $V$ of the voltage is needed?`], 'V', VY, [r`Selesaikan definisi $q$ untuk $V$. Massanya $m=170.94\cdot1.6605\times10^{-27}=${pw(mY)}$ kg:

$$V=\frac{qmr_0^2\Omega^2}{2e}=${f(VY)}\text{ V}$$`, r`Solve the definition of $q$ for $V$. The mass is $m=170.94\cdot1.6605\times10^{-27}=${pw(mY)}$ kg:

$$V=\frac{qmr_0^2\Omega^2}{2e}=${f(VY)}\text{ V}$$`]),
    part([r`Muatan yang tersisa di permukaan sebuah elektrode membuat medan listrik tetap sebesar 50 V/m di arah melintang. Berapa nm ion itu bergeser dari pusat?`, r`Charge left on the surface of an electrode makes a static electric field of 50 V/m in the transverse direction. By how many nm is the ion shifted from the centre?`], '', off * 1e9, [r`Di posisi barunya gaya listrik sama besar dengan gaya balik osilatornya: $eE=m\omega^2X$. Jadi

$$X=\frac{eE}{m\omega^2}=${f(off * 1e9)}\text{ nm}$$`, r`At its new position the electric force equals the restoring force of the oscillator: $eE=m\omega^2X$. So

$$X=\frac{eE}{m\omega^2}=${f(off * 1e9)}\text{ nm}$$`]),
    part([r`Karena bergeser, ion itu terus bergetar dengan frekuensi $\Omega$. Berapa amplitudo getaran cepat itu, dalam nm?`, r`Because it is shifted, the ion keeps trembling with the frequency $\Omega$. What is the amplitude of this fast motion, in nm?`], '', off * qY / 2 * 1e9, [r`$$\xi=\frac q2X=\frac{${f(qY)}}2\cdot${f(off * 1e9)}=${f(off * qY / 2 * 1e9)}\text{ nm}$$

Getaran ini dipaksa oleh tegangannya, jadi pendinginan tidak menghilangkannya. Karena itu setiap perangkap punya elektrode tambahan, yang tegangannya disetel sampai medan yang tidak diinginkan itu terhapus.`, r`$$\xi=\frac q2X=\frac{${f(qY)}}2\cdot${f(off * 1e9)}=${f(off * qY / 2 * 1e9)}\text{ nm}$$

This motion is forced by the voltage, so cooling does not remove it. That is why every trap has additional electrodes, whose voltages are adjusted until the unwanted field is cancelled.`]),
    part([r`Parameter Lamb-Dicke $\eta=\frac{2\pi}\lambda\sqrt{\frac\hbar{2m\omega}}$ membandingkan lebar gelombang ion dengan panjang gelombang cahaya. Berapa $\eta$ untuk cahaya 369.5 nm dan getaran 3.0 MHz?`, r`The Lamb-Dicke parameter $\eta=\frac{2\pi}\lambda\sqrt{\frac\hbar{2m\omega}}$ compares the width of the ion's wave with the wavelength of the light. What is $\eta$ for light of 369.5 nm and the vibration of 3.0 MHz?`], '', ld, [r`Lebar gelombang ion di keadaan dasarnya $\sqrt{\frac\hbar{2m\omega}}=${f(sqrt(HB / (2 * mY * wY)) * 1e9)}$ nm. Jadi

$$\eta=\frac{2\pi}{369.5}\cdot${f(sqrt(HB / (2 * mY * wY)) * 1e9)}=${f(ld)}$$

Karena $\eta\ll1$, sebuah foton jarang mengubah getaran ionnya.`, r`The width of the ion's wave in its ground state is $\sqrt{\frac\hbar{2m\omega}}=${f(sqrt(HB / (2 * mY * wY)) * 1e9)}$ nm. So

$$\eta=\frac{2\pi}{369.5}\cdot${f(sqrt(HB / (2 * mY * wY)) * 1e9)}=${f(ld)}$$

As $\eta\ll1$, a photon rarely changes the vibration of the ion.`]),
    part([r`Tiga ion berbaris di sumbu perangkapnya. Berapa jarak $d$ di antara tetangga, dalam µm?`, r`Three ions line up on the axis of the trap. What is the distance $d$ between neighbours, in µm?`], '', ell * 1.25 ** (1 / 3) * 1e6, [r`Untuk ion luar gaya perangkap mengimbangi tolakan dari ion tengah (jarak $d$) dan dari ion luar yang lain (jarak $2d$):

$$m\omega_z^2d=\frac{e^2}{4\pi\varepsilon_0}\left(\frac1{d^2}+\frac1{4d^2}\right)\quad\Rightarrow\quad d^3=\frac54\cdot\frac{e^2}{4\pi\varepsilon_0m\omega_z^2}$$

Hasilnya $d=${f(ell * 1.25 ** (1 / 3) * 1e6)}$ µm. Jarak itu cukup besar untuk menyinari setiap ion dengan lasernya sendiri.`, r`For an outer ion the force of the trap balances the repulsion from the middle ion (distance $d$) and from the other outer ion (distance $2d$):

$$m\omega_z^2d=\frac{e^2}{4\pi\varepsilon_0}\left(\frac1{d^2}+\frac1{4d^2}\right)\quad\Rightarrow\quad d^3=\frac54\cdot\frac{e^2}{4\pi\varepsilon_0m\omega_z^2}$$

The result is $d=${f(ell * 1.25 ** (1 / 3) * 1e6)}$ µm. This is far enough to light every ion with its own laser.`]),
    part([r`Di salah satu cara bergetar di sepanjang sumbu, kedua ion luar bergerak bersama ke satu arah, dan ion tengah ke arah yang berlawanan. Berapa frekuensinya, dalam MHz?`, r`In one of the ways to vibrate along the axis, the two outer ions move together in one direction, and the middle ion in the opposite one. What is its frequency, in MHz?`], '', 0.5 * sqrt(5.8), [r`**Langkah 1: pegasnya.** Kalau jarak dua ion berubah sedikit, tolakannya berubah seperti sebuah pegas dengan tetapan $\frac{2e^2}{4\pi\varepsilon_0d^3}$. Dari (f) nilainya untuk dua tetangga $\frac85m\omega_z^2$. Pegas di antara kedua ion luar tidak berperan, karena jaraknya tetap.

**Langkah 2: polanya.** Pusat massanya diam, jadi kalau ion luar bergeser $u$, ion tengah bergeser $-2u$. Jarak ion luar ke ion tengah berubah $3u$.

**Langkah 3: frekuensinya.** Gaya pada ion luar $-m\omega_z^2u-\frac85m\omega_z^2\cdot3u=-\frac{29}5m\omega_z^2u$. Jadi

$$f=0.50\sqrt{\tfrac{29}5}=1.20\text{ MHz}$$`, r`**Step 1: the springs.** If the distance of two ions changes slightly, their repulsion changes like a spring with the constant $\frac{2e^2}{4\pi\varepsilon_0d^3}$. By (f) this is $\frac85m\omega_z^2$ for two neighbours. The spring between the outer ions plays no part, as their distance stays the same.

**Step 2: the pattern.** The centre of mass is at rest, so if the outer ions move by $u$, the middle ion moves by $-2u$. The distance from an outer ion to the middle one changes by $3u$.

**Step 3: the frequency.** The force on an outer ion is $-m\omega_z^2u-\frac85m\omega_z^2\cdot3u=-\frac{29}5m\omega_z^2u$. So

$$f=0.50\sqrt{\tfrac{29}5}=1.20\text{ MHz}$$`])),
];

export const PK_MACHINE_EXAMS = [
  exam('pk-x-kulkas', 'pk-kabel', 45, ['Membaca qubit di 7 GHz', 'Reading a qubit at 7 GHz'],
    [r`Sebuah qubit superkonduktor dibaca lewat resonatornya dengan gelombang mikro 7.0 GHz. Sinyalnya dibuat di suhu ruangan, 300 K, dan turun ke dasar kulkas lewat tiga peredam.

| Tahap | Suhu | Peredaman |
| 1 | 4 K | 10 dB |
| 2 | 100 mK | 20 dB |
| 3 | 10 mK | 30 dB |

Peredam yang membagi daya dengan $A$ dan bersuhu $T$ mengubah derau $n$ foton menjadi $\frac nA+\left(1-\frac1A\right)n_T$, dengan $n_T=\frac1{e^{hf/k_BT}-1}$. Derau yang masuk di atas adalah derau panas pada 300 K.

Balasan dari resonator melewati kabel dingin yang menghilangkan 30% dayanya. Lalu ia masuk ke penguat parametrik yang ideal, dengan penguatan 20 dB dan derau tambahan 0.5 foton. Setelah itu ia masuk ke penguat transistor (HEMT) dengan suhu derau 3.0 K, yang setara dengan $\frac{k_BT}{hf}$ foton. Semua derau dihitung di masukan penguatnya.

**Efisiensi pembacaan** adalah bagian sinyal yang selamat dikalikan $\frac{0.5}{\text{derau total di masukan penguat pertama}}$. Setengah foton adalah derau hampa, yang selalu ada di sinyalnya.`, r`A superconducting qubit is read through its resonator with microwaves of 7.0 GHz. The signal is made at room temperature, 300 K, and goes down to the bottom of the refrigerator through three attenuators.

| Stage | Temperature | Attenuation |
| 1 | 4 K | 10 dB |
| 2 | 100 mK | 20 dB |
| 3 | 10 mK | 30 dB |

An attenuator that divides the power by $A$ and has the temperature $T$ turns a noise of $n$ photons into $\frac nA+\left(1-\frac1A\right)n_T$, with $n_T=\frac1{e^{hf/k_BT}-1}$. The noise that enters at the top is thermal noise at 300 K.

The reply from the resonator passes a cold cable that loses 30% of its power. Then it enters an ideal parametric amplifier, with a gain of 20 dB and an added noise of 0.5 photons. After that it enters a transistor amplifier (HEMT) with the noise temperature 3.0 K, which equals $\frac{k_BT}{hf}$ photons. All noise is counted at the input of its amplifier.

The **efficiency of the readout** is the fraction of the signal that survives, times $\frac{0.5}{\text{total noise at the input of the first amplifier}}$. Half a photon is the vacuum noise, which is always present in the signal.`],
    {}, [r`Kerjakan rumus peredamnya tahap demi tahap, dari atas ke bawah. Derau dari penguat kedua dibagi dengan penguatan yang pertama.`, r`Apply the formula of the attenuator stage by stage, from the top down. The noise of the second amplifier is divided by the gain of the first.`],
    part([r`Berapa foton derau yang sampai ke resonator, dalam satuan $10^{-3}$?`, r`How many noise photons reach the resonator, in units of $10^{-3}$?`], '', chain * 1e3, [r`Pada 300 K ada $n_T=${f(warm(7e9, 300), 4)}$ foton. Peredamnya membagi dengan 10, 100, dan 1000.

Setelah tahap 1: $\frac{${f(warm(7e9, 300), 4)}}{10}+0.9\cdot${f(warm(7e9, 4))}=${f(descend(7e9, [[10, 4]]))}$.

Setelah tahap 2: $\frac{${f(descend(7e9, [[10, 4]]))}}{100}+0.99\cdot${f(warm(7e9, 0.1))}=${f(descend(7e9, [[10, 4], [100, 0.1]]))}$.

Setelah tahap 3: dibagi 1000, dan peredam pada 10 mK hampir tidak menambah apa-apa. Hasilnya $${pw(chain)}$.`, r`At 300 K there are $n_T=${f(warm(7e9, 300), 4)}$ photons. The attenuators divide by 10, 100 and 1000.

After stage 1: $\frac{${f(warm(7e9, 300), 4)}}{10}+0.9\cdot${f(warm(7e9, 4))}=${f(descend(7e9, [[10, 4]]))}$.

After stage 2: $\frac{${f(descend(7e9, [[10, 4]]))}}{100}+0.99\cdot${f(warm(7e9, 0.1))}=${f(descend(7e9, [[10, 4], [100, 0.1]]))}$.

After stage 3: divided by 1000, and an attenuator at 10 mK adds almost nothing. The result is $${pw(chain)}$.`]),
    part([r`Peredam yang terakhir ternyata dipanaskan oleh daya sinyalnya sampai 60 mK. Berapa foton derau sekarang, dalam satuan $10^{-3}$?`, r`The last attenuator turns out to be heated by the power of the signal to 60 mK. How many noise photons are there now, in units of $10^{-3}$?`], '', hot * 1e3, [r`Sekarang peredam itu sendiri memancarkan $n_T(60\text{ mK})=${pw(warm(7e9, 0.06))}$ foton. Ditambah sisa dari tahap di atasnya, $${pw(chain)}$, hasilnya $${pw(hot)}$.

Hampir semuanya berasal dari peredam terakhir. Jadi menambah peredaman di situ tidak menolong lagi. Yang diperlukan adalah pendinginan yang lebih baik.`, r`Now the attenuator itself emits $n_T(60\text{ mK})=${pw(warm(7e9, 0.06))}$ photons. With the rest from the stages above, $${pw(chain)}$, the result is $${pw(hot)}$.

Almost all of it comes from the last attenuator. So more attenuation there no longer helps. What is needed is better cooling.`]),
    part([r`Seorang peneliti melaporkan derau sebesar $\bar n=10^{-3}$ foton. Suhu berapa yang sesuai dengan itu, dalam mK?`, r`A researcher reports a noise of $\bar n=10^{-3}$ photons. Which temperature corresponds to this, in mK?`], '', H * 7e9 / (KB * log(1001)) * 1000, [r`Balikkan rumus $n_T$ untuk mendapat suhunya:

$$T=\frac{hf}{k_B\ln\left(1+\frac1{\bar n}\right)}=${f(H * 7e9 / (KB * log(1001)) * 1000)}\text{ mK}$$

Suhu ini terdengar tinggi dibandingkan dengan 10 mK. Tetapi suhu hanya bergantung pada logaritma dari $\bar n$, dan resonatornya kosong di 99.9% waktunya.`, r`Invert the formula of $n_T$ to get the temperature:

$$T=\frac{hf}{k_B\ln\left(1+\frac1{\bar n}\right)}=${f(H * 7e9 / (KB * log(1001)) * 1000)}\text{ mK}$$

This temperature sounds high compared with 10 mK. But the temperature depends only on the logarithm of $\bar n$, and the resonator is empty 99.9% of the time.`]),
    part([r`Berapa efisiensi seluruh pembacaannya, dalam persen?`, r`What is the efficiency of the whole readout, in percent?`], '%', effR * 100, [r`Derau HEMT $\frac{k_B\cdot3.0}{hf}=${f(hemt)}$ foton. Dilihat dari masukan penguat pertama itu dibagi 100. Derau totalnya di situ setengah foton dari hampa, setengah foton dari penguat parametrik, dan ${f(hemt / 100)} dari HEMT:

$$0.7\cdot\frac{0.5}{0.5+0.5+${f(hemt / 100)}}=${f(effR)}$$

Jadi ${f(effR * 100)}%.`, r`The noise of the HEMT is $\frac{k_B\cdot3.0}{hf}=${f(hemt)}$ photons. Seen from the input of the first amplifier this is divided by 100. The total noise there is half a photon from the vacuum, half a photon from the parametric amplifier, and ${f(hemt / 100)} from the HEMT:

$$0.7\cdot\frac{0.5}{0.5+0.5+${f(hemt / 100)}}=${f(effR)}$$

So ${f(effR * 100)}%.`]),
    part([r`Pembacaannya harus membedakan medan $+\beta$ dari $-\beta$, dengan energi $\lvert\beta\rvert^2$ foton. Peluang salahnya $\frac12\operatorname{erfc}\sqrt{2\eta\lvert\beta\rvert^2}$, dengan $\eta$ efisiensi dari (d). Berapa foton $\lvert\beta\rvert^2$ yang diperlukan supaya peluang salahnya $10^{-4}$? Diketahui $\operatorname{erfc}(2.630)=2\times10^{-4}$.`, r`The readout must tell the field $+\beta$ from $-\beta$, with an energy of $\lvert\beta\rvert^2$ photons. The probability of error is $\frac12\operatorname{erfc}\sqrt{2\eta\lvert\beta\rvert^2}$, with $\eta$ the efficiency of (d). How many photons $\lvert\beta\rvert^2$ are needed for a probability of error of $10^{-4}$? Given: $\operatorname{erfc}(2.630)=2\times10^{-4}$.`], '', photons, [r`Yang di bawah akar harus sama dengan $2.630^2=6.92$:

$$\lvert\beta\rvert^2=\frac{2.630^2}{2\cdot${f(effR)}}=${f(photons)}$$`, r`What is under the root must equal $2.630^2=6.92$:

$$\lvert\beta\rvert^2=\frac{2.630^2}{2\cdot${f(effR)}}=${f(photons)}$$`]),
    part([r`Penguat parametriknya dipindahkan ke **depan** kabel dingin yang menghilangkan 30% dayanya. Kabel itu sendiri menambahkan $0.3\cdot\frac12$ foton derau hampa. Berapa persen efisiensinya sekarang?`, r`The parametric amplifier is moved to **before** the cold cable that loses 30% of the power. This cable itself adds $0.3\cdot\frac12$ photons of vacuum noise. What percentage is the efficiency now?`], '%', 50 / (1 + (0.3 * 0.5 + hemt) / 70), [r`Sekarang seluruh sinyal sampai di penguat pertama, jadi faktor 0.7 tidak ada lagi. Dari masukan sampai HEMT dayanya dikalikan $100\cdot0.7=70$. Derau yang ditambahkan setelah penguat itu 0.15 foton dari kabel dan ${f(hemt)} dari HEMT, dan keduanya dibagi 70:

$$\frac{0.5}{1+\frac{0.15+${f(hemt)}}{70}}=${f(0.5 / (1 + (0.15 + hemt) / 70))}$$

Jadi ${f(50 / (1 + (0.15 + hemt) / 70))}%, hampir setinggi batas 50% untuk penguat yang memperlakukan semua fase dengan cara yang sama. Kehilangan daya **sebelum** penguat sangat merugikan, dan setelahnya hampir tidak berpengaruh.`, r`Now the whole signal arrives at the first amplifier, so the factor 0.7 is gone. From the input to the HEMT the power is multiplied by $100\cdot0.7=70$. The noise added after the amplifier is 0.15 photons from the cable and ${f(hemt)} from the HEMT, and both are divided by 70:

$$\frac{0.5}{1+\frac{0.15+${f(hemt)}}{70}}=${f(0.5 / (1 + (0.15 + hemt) / 70))}$$

So ${f(50 / (1 + (0.15 + hemt) / 70))}%, close to the limit of 50% for an amplifier that treats all phases in the same way. Losing power **before** the amplifier does great harm, and after it almost none.`])),

  exam('pk-x-awan', 'pk-awan', 45, ['Membayar galat dengan ulangan', 'Paying for errors with repetitions'],
    [r`Kamu menjalankan sebuah rangkaian dengan dua qubit di komputer kuantum lewat internet, dan ingin mengetahui $\langle ZZ\rangle$. Ini rata-rata dari hasil kali kedua hasil ukur, kalau 0 dihitung sebagai $+1$ dan 1 sebagai $-1$. Setiap hasil ukur terbaca terbalik dengan peluang 3%. Peluang itu sama untuk 0 dan 1, dan kedua qubit saling bebas.

Gerbangnya juga berderau. Untuk mengurangi pengaruhnya kamu memakai **ekstrapolasi ke derau nol**: rangkaiannya dijalankan dengan derau yang sengaja dibuat $\lambda_1,\lambda_2,\dots$ kali lebih besar, dan hasilnya digabungkan sebagai $\sum_jc_jE(\lambda_j)$ dengan

$$c_j=\prod_{i\ne j}\frac{\lambda_i}{\lambda_i-\lambda_j}$$

Dengan $n$ ulangan varians dari rata-rata sebuah hasil $\pm1$ adalah $\frac{1-E^2}n$.`, r`You run a circuit with two qubits on a quantum computer over the internet, and want to know $\langle ZZ\rangle$. This is the mean of the product of the two measured results, if 0 counts as $+1$ and 1 as $-1$. Every result is misread with the probability 3%. This probability is the same for 0 and 1, and the two qubits are independent.

The gates are noisy too. To reduce the effect you use **zero-noise extrapolation**: the circuit is run with the noise deliberately made $\lambda_1,\lambda_2,\dots$ times larger, and the results are combined as $\sum_jc_jE(\lambda_j)$ with

$$c_j=\prod_{i\ne j}\frac{\lambda_i}{\lambda_i-\lambda_j}$$

With $n$ repetitions the variance of the mean of a result $\pm1$ is $\frac{1-E^2}n$.`],
    {}, [r`Kalau sebuah hasil terbalik dengan peluang $e$, rata-rata $\langle Z\rangle$ dikalikan $(1-e)-e=1-2e$. Untuk hasil kali dua qubit faktornya dikuadratkan.`, r`If a result is flipped with the probability $e$, the mean $\langle Z\rangle$ is multiplied by $(1-e)-e=1-2e$. For the product of two qubits the factor is squared.`],
    part([r`Terbaca $\langle ZZ\rangle=0.620$. Berapa nilai yang sebenarnya, setelah kesalahan pembacaannya dikoreksi?`, r`What is read is $\langle ZZ\rangle=0.620$. What is the true value, once the readout errors are corrected?`], '', 0.62 / flip, [r`Setiap qubit memberi faktor $1-2\cdot0.03=0.94$, jadi yang terbaca $0.94^2=0.8836$ kali nilai yang sebenarnya:

$$\langle ZZ\rangle=\frac{0.620}{0.8836}=${f(0.62 / flip)}$$`, r`Every qubit gives the factor $1-2\cdot0.03=0.94$, so what is read is $0.94^2=0.8836$ times the true value:

$$\langle ZZ\rangle=\frac{0.620}{0.8836}=${f(0.62 / flip)}$$`]),
    part([r`Pengukuran itu memakai 10 000 ulangan. Berapa galat statistik (simpangan baku) dari nilai yang sudah dikoreksi?`, r`This measurement used 10,000 repetitions. What is the statistical error (standard deviation) of the corrected value?`], '', sqrt(1 - 0.62 ** 2) / 100 / flip, [r`Galat dari nilai yang terbaca

$$\sqrt{\frac{1-0.620^2}{10\,000}}=${f(sqrt(1 - 0.62 ** 2) / 100)}$$

Karena nilai itu dibagi 0.8836, galatnya juga: $${f(sqrt(1 - 0.62 ** 2) / 100 / flip)}$. Koreksinya menghilangkan kesalahan sistematis, tetapi membesarkan galat statistiknya.`, r`The error of the value that is read is

$$\sqrt{\frac{1-0.620^2}{10\,000}}=${f(sqrt(1 - 0.62 ** 2) / 100)}$$

As this value is divided by 0.8836, so is its error: $${f(sqrt(1 - 0.62 ** 2) / 100 / flip)}$. The correction removes the systematic error, but enlarges the statistical one.`]),
    part([r`Ekstrapolasinya memakai $\lambda=1$, 3, dan 5. Berapa koefisien $c_1$ untuk $\lambda=1$?`, r`The extrapolation uses $\lambda=1$, 3 and 5. What is the coefficient $c_1$ for $\lambda=1$?`], '', 1.875, [r`$$c_1=\frac3{3-1}\cdot\frac5{5-1}=\frac32\cdot\frac54=\frac{15}8=1.875$$

Dengan cara yang sama $c_3=\frac1{1-3}\cdot\frac5{5-3}=-\frac54$ dan $c_5=\frac1{1-5}\cdot\frac3{3-5}=\frac38$. Jumlahnya 1, seperti seharusnya: kalau $E$ tidak bergantung pada derau, hasilnya harus tetap $E$.`, r`$$c_1=\frac3{3-1}\cdot\frac5{5-1}=\frac32\cdot\frac54=\frac{15}8=1.875$$

In the same way $c_3=\frac1{1-3}\cdot\frac5{5-3}=-\frac54$ and $c_5=\frac1{1-5}\cdot\frac3{3-5}=\frac38$. Their sum is 1, as it should be: if $E$ does not depend on the noise, the result must stay $E$.`], 0),
    part([r`Ulangannya dibagi dengan cara terbaik di antara ketiga titik itu. Berapa kali lebih banyak ulangan yang diperlukan dibandingkan dengan mengukur di $\lambda=1$ saja, untuk galat statistik yang sama? Anggap varians per ulangan sama di ketiga titik.`, r`The repetitions are divided in the best way among these three points. How many times more repetitions are needed than when measuring only at $\lambda=1$, for the same statistical error? Take the variance per repetition to be the same at all three points.`], '', 12.25, [r`Kalau titik $j$ mendapat $n_j$ ulangan, variansnya sebanding dengan $\sum\frac{c_j^2}{n_j}$. Menurut Cauchy-Schwarz, dengan $\sum n_j=n$, nilai terkecilnya $\frac1n\left(\sum\lvert c_j\rvert\right)^2$. Itu tercapai kalau $n_j$ sebanding dengan $\lvert c_j\rvert$. Jadi

$$\left(\frac{15}8+\frac{10}8+\frac38\right)^2=3.5^2=12.25$$

Kalau ulangannya dibagi rata hasilnya $3\sum c_j^2=15.7$.`, r`If point $j$ receives $n_j$ repetitions, the variance is proportional to $\sum\frac{c_j^2}{n_j}$. By Cauchy-Schwarz, with $\sum n_j=n$, its smallest value is $\frac1n\left(\sum\lvert c_j\rvert\right)^2$. This is reached if $n_j$ is proportional to $\lvert c_j\rvert$. So

$$\left(\frac{15}8+\frac{10}8+\frac38\right)^2=3.5^2=12.25$$

With an even division the result is $3\sum c_j^2=15.7$.`], 0),
    part([r`Misalkan hasilnya sebenarnya bergantung pada derau sebagai $E(\lambda)=0.8\,e^{-0.1\lambda}$. Berapa selisih hasil ekstrapolasi itu dari nilai yang benar, 0.8, dalam satuan $10^{-4}$ (tanpa tanda)?`, r`Suppose that the result really depends on the noise as $E(\lambda)=0.8\,e^{-0.1\lambda}$. By how much does this extrapolation differ from the true value, 0.8, in units of $10^{-4}$ (without a sign)?`], '', (0.8 - kept) * 1e4, [r`Masukkan ketiga titiknya:

$$0.8\left(\frac{15}8e^{-0.1}-\frac54e^{-0.3}+\frac38e^{-0.5}\right)=${f(kept, 5)}$$

Selisihnya $${pw(0.8 - kept)}$. Kita bisa memeriksa besarnya: suku pertama yang tidak hilang adalah suku $\lambda^3$, dengan ukuran $0.8\cdot\frac{0.1^3}6\cdot(1\cdot3\cdot5)=2\times10^{-3}$. Itu cocok.

Tanpa ekstrapolasi selisihnya $0.8(1-e^{-0.1})=0.076$, jadi lebih dari 40 kali lebih besar.`, r`Insert the three points:

$$0.8\left(\frac{15}8e^{-0.1}-\frac54e^{-0.3}+\frac38e^{-0.5}\right)=${f(kept, 5)}$$

The difference is $${pw(0.8 - kept)}$. We can check its size: the first term that does not vanish is the $\lambda^3$ term, of size $0.8\cdot\frac{0.1^3}6\cdot(1\cdot3\cdot5)=2\times10^{-3}$. This fits.

Without extrapolation the difference is $0.8(1-e^{-0.1})=0.076$, so more than 40 times larger.`], 0.01),
    part([r`Cara yang lain menghapus derau sepenuhnya dengan bobot negatif. Untuk derau depolarisasi satu qubit dengan peluang $p$ setiap gerbang membesarkan hasilnya dengan faktor $\gamma=\frac{1+p/2}{1-p}$, sehingga $G$ gerbang memerlukan $\gamma^{2G}$ kali lebih banyak ulangan. Berapa faktor itu untuk 120 gerbang dengan $p=0.5\%$?`, r`Another method cancels the noise completely with negative weights. For depolarising noise on one qubit with the probability $p$ every gate enlarges the result by the factor $\gamma=\frac{1+p/2}{1-p}$, so that $G$ gates need $\gamma^{2G}$ times more repetitions. What is this factor for 120 gates with $p=0.5\%$?`], '', g10 ** 240, [r`$$\gamma=\frac{1.0025}{0.995}=${f(g10, 6)},\qquad\gamma^{240}=${f(g10 ** 240)}$$

Itu masih bisa dibayar. Tetapi untuk 1200 gerbang faktornya $6.7\times10^7$. Mitigasi hanya menunda pertumbuhan eksponensial ini. Untuk rangkaian yang panjang diperlukan koreksi galat.`, r`$$\gamma=\frac{1.0025}{0.995}=${f(g10, 6)},\qquad\gamma^{240}=${f(g10 ** 240)}$$

This is still affordable. But for 1200 gates the factor is $6.7\times10^7$. Mitigation only postpones this exponential growth. Long circuits need error correction.`])),
];

// Olympiad: a ring trap and slowing atoms
const mCa = 39.9626 * U; const [ring, lam0] = [1e-3, 1.5e-10]; const wR = sqrt((QE * lam0) / (4 * E0 * ring * ring * mCa)); const kR = sqrt(2) * wR; const wOsc = 2 * PI * 12e6; const wantZ = 2 * PI * 0.6e6;
const swing = (sqrt(2 * (kR ** 2 + wantZ ** 2)) * wOsc) / kR ** 2; const kUV = (2 * PI) / 397e-9;
const mRb = 86.9092 * U; const lRb = 780.24e-9; const kick = H / lRb / mRb; const gRb = 2 * PI * 6.07e6;
const src = (name, url) => ({ source: { name, url } });

export const PK_OLYMPIAD = [
  exam('ku-x-cincin', 'pk-ion', 60, ['Cincin yang menjebak ion', 'A ring that traps an ion'],
    [r`Soal ini membahas dua alat yang diperlukan untuk komputer kuantum dari ion: sebuah perangkap, dan pendinginan dengan laser.

**Perangkapnya.** Sebuah cincin tipis berjari-jari $R=1.00$ mm bermuatan positif yang tersebar merata, dengan rapat muatan garis $\lambda_0=1.50\times10^{-10}$ C/m. Sebuah ion $^{40}$Ca$^+$, dengan massa $m=39.96$ u dan muatan $e$, berada di dekat pusatnya. Pusat cincin adalah titik nol, sumbu $z$ tegak lurus terhadap bidang cincin, dan $x$, $y$ ada di dalam bidangnya. Simpangan ion dari pusat jauh lebih kecil dari $R$, jadi kita hanya memakai suku pertama dalam $\frac xR$, $\frac yR$, dan $\frac zR$.

Mulai bagian (d) muatan cincinnya berayun terhadap waktu: $\lambda=\lambda_0+u\cos\Omega t$. Kehilangan energi karena radiasi diabaikan. Persamaan geraknya di sepanjang sumbu bisa ditulis sebagai

$$\ddot z=\left(k^2+a\,\Omega^2\cos\Omega t\right)z$$

Di sini $a\ll1$ dan $\Omega\gg k$. Geraknya dipisahkan menjadi $z=p(t)+q(t)$. Bagian $p$ berubah lambat, dan $q$ adalah getaran cepat yang kecil dengan rata-rata nol.

**Pendinginannya.** Mulai bagian (f) ion disinari laser dengan panjang gelombang 397 nm dari kedua sisi sumbunya. Keadaan terangsangnya punya umur rata-rata $\tau=7.1$ ns, dan sesudahnya ion memancarkan foton ke arah $+z$ atau $-z$ dengan peluang yang sama. Lasernya disetel sedikit di bawah garis serapannya. Di situ laju serapan $s$ naik secara linear terhadap frekuensi sudut yang dilihat ion, dengan kemiringan $\alpha=\frac{ds}{d\omega}$ untuk setiap berkas. Kecepatan ion jauh lebih kecil dari kecepatan cahaya.`, r`This problem treats two devices needed for a quantum computer made of ions: a trap, and cooling with lasers.

**The trap.** A thin ring of radius $R=1.00$ mm carries a positive charge spread evenly, with the line charge density $\lambda_0=1.50\times10^{-10}$ C/m. An ion $^{40}$Ca$^+$, with the mass $m=39.96$ u and the charge $e$, is near its centre. The centre of the ring is the origin, the $z$ axis is perpendicular to the plane of the ring, and $x$, $y$ lie in this plane. The displacement of the ion from the centre is much smaller than $R$, so we only use the first terms in $\frac xR$, $\frac yR$ and $\frac zR$.

From part (d) on, the charge of the ring oscillates in time: $\lambda=\lambda_0+u\cos\Omega t$. The loss of energy by radiation is neglected. The equation of motion along the axis can be written as

$$\ddot z=\left(k^2+a\,\Omega^2\cos\Omega t\right)z$$

Here $a\ll1$ and $\Omega\gg k$. The motion is separated into $z=p(t)+q(t)$. The part $p$ changes slowly, and $q$ is a small, fast tremble with the mean zero.

**The cooling.** From part (f) on, the ion is lit by lasers with the wavelength 397 nm from both sides along the axis. Its excited state has the mean lifetime $\tau=7.1$ ns, after which the ion emits a photon in the direction $+z$ or $-z$ with equal probability. The lasers are tuned slightly below the absorption line. There the rate of absorption $s$ rises linearly with the angular frequency seen by the ion, with the slope $\alpha=\frac{ds}{d\omega}$ for each beam. The velocity of the ion is much smaller than the speed of light.`],
    src(r`IPhO 2024, soal 2 (ditulis ulang, angka diganti; suhu di bagian (f) ditambahkan)`, 'https://www.ipho2024.ir/en/exams/T2/T2-English_Official.pdf'),
    [r`Medan di sumbu cincin bisa dijumlahkan langsung. Medan di arah $x$ dan $y$ lalu didapat dari $\nabla\cdot\mathbf E=0$, karena di dekat pusat tidak ada muatan lain. Untuk muatan yang berayun, cari dahulu $q$ dengan menganggap $p$ tetap, lalu rata-ratakan gayanya. Untuk pendinginan, hitung momentum yang diterima per detik dari kedua berkas.`, r`The field on the axis of the ring can be summed directly. The field along $x$ and $y$ then follows from $\nabla\cdot\mathbf E=0$, because there are no other charges near the centre. For the oscillating charge, first find $q$ by taking $p$ as constant, then average the force. For the cooling, calculate the momentum received per second from the two beams.`],
    part([r`Tentukan medan listrik di dekat pusat cincin. Berapa besarnya di sumbu, 10 µm dari pusat, dalam V/m?`, r`Determine the electric field near the centre of the ring. How large is it on the axis, 10 µm from the centre, in V/m?`], '', lam0 * 1e-5 / (2 * E0 * ring * ring), [r`**Di sumbu.** Muatan seluruh cincin $2\pi R\lambda_0$, dan semuanya berjarak $\sqrt{R^2+z^2}$. Komponen yang sejajar bidang saling menghapus, dan yang tersisa komponen $z$:

$$E_z=\frac1{4\pi\varepsilon_0}\cdot\frac{2\pi R\lambda_0\,z}{(R^2+z^2)^{3/2}}\approx\frac{\lambda_0z}{2\varepsilon_0R^2}$$

Bilangannya ${f(lam0 * 1e-5 / (2 * E0 * ring * ring))} V/m, menjauhi pusat.

**Di dalam bidang.** Karena simetri $E_x=-bx$ dan $E_y=-by$ dengan $b$ yang sama. Syarat $\nabla\cdot\mathbf E=0$ memberi $b=\frac{\lambda_0}{4\varepsilon_0R^2}$. Jadi

$$\mathbf E=\frac{\lambda_0}{4\varepsilon_0R^2}(-x,\,-y,\,2z)$$`, r`**On the axis.** The charge of the whole ring is $2\pi R\lambda_0$, and all of it is at the distance $\sqrt{R^2+z^2}$. The components parallel to the plane cancel, and the $z$ component is left:

$$E_z=\frac1{4\pi\varepsilon_0}\cdot\frac{2\pi R\lambda_0\,z}{(R^2+z^2)^{3/2}}\approx\frac{\lambda_0z}{2\varepsilon_0R^2}$$

The number is ${f(lam0 * 1e-5 / (2 * E0 * ring * ring))} V/m, pointing away from the centre.

**In the plane.** By symmetry $E_x=-bx$ and $E_y=-by$ with the same $b$. The condition $\nabla\cdot\mathbf E=0$ gives $b=\frac{\lambda_0}{4\varepsilon_0R^2}$. So

$$\mathbf E=\frac{\lambda_0}{4\varepsilon_0R^2}(-x,\,-y,\,2z)$$`]),
    part([r`Ke arah mana ion itu bisa bergetar di sekitar pusat, dan berapa frekuensi $f$ getarannya, dalam kHz?`, r`In which directions can the ion vibrate about the centre, and what is the frequency $f$ of this vibration, in kHz?`], '', wR / (2 * PI) / 1000, [r`Menurut (a) gayanya mengarah ke pusat hanya untuk simpangan di dalam bidang cincin. Di situ $m\ddot x=-\frac{e\lambda_0}{4\varepsilon_0R^2}x$, jadi

$$\omega_x=\sqrt{\frac{e\lambda_0}{4\varepsilon_0R^2m}}=${pw(wR)}\text{ rad/s}$$

Frekuensinya $\frac{\omega_x}{2\pi}=${f(wR / 2 / PI / 1000)}$ kHz.`, r`By (a) the force points to the centre only for displacements in the plane of the ring. There $m\ddot x=-\frac{e\lambda_0}{4\varepsilon_0R^2}x$, so

$$\omega_x=\sqrt{\frac{e\lambda_0}{4\varepsilon_0R^2m}}=${pw(wR)}\text{ rad/s}$$

The frequency is $\frac{\omega_x}{2\pi}=${f(wR / 2 / PI / 1000)}$ kHz.`]),
    part([r`Di sepanjang sumbu ion malah terdorong menjauh, dengan $\ddot z=k^2z$. Dalam berapa ns sebuah simpangan kecil tumbuh $e=2.718$ kali?`, r`Along the axis the ion is pushed away instead, with $\ddot z=k^2z$. In how many ns does a small displacement grow by a factor of $e=2.718$?`], '', 1e9 / kR, [r`Gaya di sumbu dua kali lebih besar daripada di bidang, dan berlawanan tanda. Jadi

$$k=\sqrt{\frac{e\lambda_0}{2\varepsilon_0R^2m}}=\sqrt2\,\omega_x=${pw(kR)}\text{ per detik}$$

Solusi yang tumbuh $z\propto e^{kt}$, jadi waktunya $\frac1k=${f(1e9 / kR)}$ ns. Tanpa perbaikan ionnya hilang dalam waktu kurang dari satu mikrodetik.`, r`The force on the axis is twice as large as in the plane, and of opposite sign. So

$$k=\sqrt{\frac{e\lambda_0}{2\varepsilon_0R^2m}}=\sqrt2\,\omega_x=${pw(kR)}\text{ per second}$$

The growing solution is $z\propto e^{kt}$, so the time is $\frac1k=${f(1e9 / kR)}$ ns. Without a remedy the ion is lost within a microsecond.`]),
    part([r`Sekarang muatannya $\lambda_0+u\cos\Omega t$. Amplitudo $u$ disetel sehingga $a=0.050$ untuk setiap $\Omega$. Cari persamaan gerak untuk $p$, dan berapa $\frac\Omega{2\pi}$ terkecil, dalam MHz, supaya ion juga terjebak di sepanjang sumbunya.`, r`Now the charge is $\lambda_0+u\cos\Omega t$. The amplitude $u$ is adjusted so that $a=0.050$ for every $\Omega$. Find the equation of motion for $p$, and the smallest $\frac\Omega{2\pi}$, in MHz, for which the ion is also trapped along the axis.`], '', sqrt(2) * kR / 0.05 / (2 * PI) / 1e6, [r`**Langkah 1: parameternya.** Gaya sebanding dengan $\lambda$, jadi $a\,\Omega^2=\frac{k^2u}{\lambda_0}$.

**Langkah 2: getaran cepat.** Karena $q\ll p$ dan $a\Omega^2\gg k^2$, suku terbesar untuk bagian cepat $\ddot q\approx a\,\Omega^2\cos(\Omega t)\,p$. Selama satu getaran $p$ hampir tetap. Solusi yang kecil dan rata-ratanya nol adalah

$$q=-a\,p\cos\Omega t$$

**Langkah 3: rata-ratakan.** Rata-rata dari $a\,\Omega^2\cos(\Omega t)\,(p+q)$ adalah $-a^2\Omega^2\langle\cos^2\Omega t\rangle p=-\frac{a^2\Omega^2}2p$. Jadi

$$\ddot p=\left(k^2-\frac{a^2\Omega^2}2\right)p$$

**Langkah 4: syaratnya.** Ion terjebak kalau tanda di dalam kurung negatif, jadi $\Omega>\frac{\sqrt2\,k}a$. Itu ${f(sqrt(2) * kR / 0.05 / (2 * PI) / 1e6)} MHz.`, r`**Step 1: the parameter.** The force is proportional to $\lambda$, so $a\,\Omega^2=\frac{k^2u}{\lambda_0}$.

**Step 2: the fast tremble.** As $q\ll p$ and $a\Omega^2\gg k^2$, the largest term for the fast part is $\ddot q\approx a\,\Omega^2\cos(\Omega t)\,p$. During one tremble $p$ is almost constant. The solution that is small and has the mean zero is

$$q=-a\,p\cos\Omega t$$

**Step 3: average.** The mean of $a\,\Omega^2\cos(\Omega t)\,(p+q)$ is $-a^2\Omega^2\langle\cos^2\Omega t\rangle p=-\frac{a^2\Omega^2}2p$. So

$$\ddot p=\left(k^2-\frac{a^2\Omega^2}2\right)p$$

**Step 4: the condition.** The ion is trapped if the bracket is negative, so $\Omega>\frac{\sqrt2\,k}a$. This is ${f(sqrt(2) * kR / 0.05 / (2 * PI) / 1e6)} MHz.`]),
    part([r`Dipilih $\frac\Omega{2\pi}=12.0$ MHz. Berapa $\frac u{\lambda_0}$ supaya gerak lambat di sepanjang sumbu punya frekuensi 600 kHz? Pakai persamaan untuk $p$ dari (d).`, r`We choose $\frac\Omega{2\pi}=12.0$ MHz. Which $\frac u{\lambda_0}$ makes the frequency of the slow motion along the axis 600 kHz? Use the equation for $p$ from (d).`], '', swing, [r`Tulis $\omega_z=2\pi\cdot600$ kHz. Menurut (d) $\omega_z^2=\frac{a^2\Omega^2}2-k^2$, jadi $a\,\Omega=\sqrt{2(k^2+\omega_z^2)}$. Dengan $a=\frac{k^2u}{\lambda_0\Omega^2}$:

$$\frac u{\lambda_0}=\frac{\Omega\sqrt{2(k^2+\omega_z^2)}}{k^2}=${f(swing)}$$

Jadi muatan yang berayun jauh lebih besar daripada muatan yang tetap. Untuk nilai ini $a=${f(sqrt(2 * (kR ** 2 + wantZ ** 2)) / wOsc)}$, yang memang masih kecil.`, r`Write $\omega_z=2\pi\cdot600$ kHz. By (d) $\omega_z^2=\frac{a^2\Omega^2}2-k^2$, so $a\,\Omega=\sqrt{2(k^2+\omega_z^2)}$. With $a=\frac{k^2u}{\lambda_0\Omega^2}$:

$$\frac u{\lambda_0}=\frac{\Omega\sqrt{2(k^2+\omega_z^2)}}{k^2}=${f(swing)}$$

So the oscillating charge is much larger than the constant one. For this value $a=${f(sqrt(2 * (kR ** 2 + wantZ ** 2)) / wOsc)}$, which is indeed still small.`]),
    part([r`Karena umurnya $\tau$, garis serapannya punya lebar $\Gamma=\frac1\tau$. Suhu terendah yang bisa dicapai dengan cara ini adalah batas Doppler, $k_BT=\frac{\hbar\Gamma}2$. Berapa simpangan baku posisi ion di sumbunya pada suhu itu, dalam nm? Pakai getaran 600 kHz dari (e).`, r`Because of its lifetime $\tau$, the absorption line has the width $\Gamma=\frac1\tau$. The lowest temperature that can be reached in this way is the Doppler limit, $k_BT=\frac{\hbar\Gamma}2$. What is the standard deviation of the position of the ion along the axis at this temperature, in nm? Use the vibration of 600 kHz from (e).`], '', sqrt(HB / (2 * 7.1e-9) / (mCa * wantZ ** 2)) * 1e9, [r`**Suhunya.** Lebar $\Gamma=\frac1\tau$ berasal dari ketidakpastian energi dan waktu. $T=\frac\hbar{2k_B\tau}=${f(HB / (2 * 7.1e-9 * KB) * 1000)}$ mK.

**Posisinya.** Menurut asas ekuipartisi energi potensial rata-ratanya $\frac12k_BT$:

$$\frac12m\omega_z^2\langle z^2\rangle=\frac12k_BT\quad\Rightarrow\quad\sqrt{\langle z^2\rangle}=${f(sqrt(HB / (2 * 7.1e-9) / (mCa * wantZ ** 2)) * 1e9)}\text{ nm}$$

Itu lebih kecil dari panjang gelombang lasernya.`, r`**The temperature.** The width $\Gamma=\frac1\tau$ comes from the uncertainty of energy and time. $T=\frac\hbar{2k_B\tau}=${f(HB / (2 * 7.1e-9 * KB) * 1000)}$ mK.

**The position.** By the equipartition theorem the mean potential energy is $\frac12k_BT$:

$$\frac12m\omega_z^2\langle z^2\rangle=\frac12k_BT\quad\Rightarrow\quad\sqrt{\langle z^2\rangle}=${f(sqrt(HB / (2 * 7.1e-9) / (mCa * wantZ ** 2)) * 1e9)}\text{ nm}$$

This is smaller than the wavelength of the laser.`]),
    part([r`Misalkan $\alpha=1.00$. Cari gaya rata-rata dari kedua berkas pada ion yang bergerak dengan kecepatan $v$. Dalam berapa µs gaya itu saja mengecilkan kecepatannya $e$ kali?`, r`Let $\alpha=1.00$. Find the mean force of the two beams on an ion that moves with the velocity $v$. In how many µs does this force alone reduce the velocity by a factor of $e$?`], '', mCa / (2 * HB * kUV ** 2) * 1e6, [r`**Langkah 1: kedua lajunya.** Tulis $\kappa=\frac{2\pi}{397\text{ nm}}$ untuk bilangan gelombang cahayanya. Karena efek Doppler ion melihat berkas dari depan dengan frekuensi yang lebih tinggi sebesar $\kappa v$, dan berkas dari belakang lebih rendah sebesar $\kappa v$. Laju serapannya $s\pm\alpha\kappa v$.

**Langkah 2: gayanya.** Setiap foton yang diserap memberi momentum $\hbar\kappa$. Foton yang dipancarkan rata-rata tidak memberi apa-apa. Jadi

$$F=-\hbar\kappa\left[(s+\alpha\kappa v)-(s-\alpha\kappa v)\right]=-2\hbar\kappa^2\alpha\,v$$

**Langkah 3: waktunya.** $m\dot v=F$ memberi $v\propto e^{-t/t_0}$ dengan

$$t_0=\frac m{2\hbar\kappa^2\alpha}=${f(mCa / (2 * HB * kUV ** 2) * 1e6)}\text{ µs}$$`, r`**Step 1: the two rates.** Write $\kappa=\frac{2\pi}{397\text{ nm}}$ for the wave number of the light. Because of the Doppler effect the ion sees the beam from the front with a frequency higher by $\kappa v$, and the one from behind lower by $\kappa v$. The rates of absorption are $s\pm\alpha\kappa v$.

**Step 2: the force.** Every absorbed photon gives the momentum $\hbar\kappa$. The emitted photons give nothing on average. So

$$F=-\hbar\kappa\left[(s+\alpha\kappa v)-(s-\alpha\kappa v)\right]=-2\hbar\kappa^2\alpha\,v$$

**Step 3: the time.** $m\dot v=F$ gives $v\propto e^{-t/t_0}$ with

$$t_0=\frac m{2\hbar\kappa^2\alpha}=${f(mCa / (2 * HB * kUV ** 2) * 1e6)}\text{ µs}$$`]),
    part([r`Foton-foton itu juga memanaskan ion. Anggap ion yang hampir diam menyerap satu foton dari salah satu sisi dan memancarkannya kembali ke arah acak, satu kali setiap waktu $\tau$. Samakan daya yang masuk ini dengan daya yang diambil oleh gaya di (g). Berapa suhu ion, dalam µK, untuk $\alpha=4.00$?`, r`The photons also heat the ion. Suppose that an ion almost at rest absorbs one photon from either side and emits it again in a random direction, once in every time $\tau$. Set the power entering in this way equal to the power removed by the force of (g). What is the temperature of the ion, in µK, for $\alpha=4.00$?`], '', HB / (8 * 7.1e-9 * KB) * 1e6, [r`**Daya masuk.** Setelah menyerap dan memancarkan, momentum ion $0$ atau $2\hbar\kappa$ (ke depan atau ke belakang), masing-masing dengan peluang $\frac12$. Energi rata-rata yang diterima $\frac12\cdot\frac{(2\hbar\kappa)^2}{2m}=\frac{\hbar^2\kappa^2}m$, jadi dayanya $\frac{\hbar^2\kappa^2}{m\tau}$.

**Daya keluar.** Gaya gesekan mengambil $-Fv$, rata-ratanya $2\hbar\kappa^2\alpha\langle v^2\rangle$.

**Kesetimbangan.** Samakan keduanya: $m\langle v^2\rangle=\frac\hbar{2\alpha\tau}$. Untuk gerak di satu arah $\frac12m\langle v^2\rangle=\frac12k_BT$, jadi

$$T=\frac\hbar{2\alpha\tau k_B}=${f(HB / (8 * 7.1e-9 * KB) * 1e6)}\text{ µK}$$

Massa ion dan panjang gelombangnya tidak muncul. Untuk $\alpha=1$ kita mendapat kembali batas Doppler di (f). Kemiringan sebesar 4 dipakai di soal aslinya. Untuk garis serapan yang biasa kemiringannya tidak bisa sebesar itu, jadi batas di (f) yang berlaku.`, r`**Power in.** After absorbing and emitting, the momentum of the ion is $0$ or $2\hbar\kappa$ (forwards or backwards), each with the probability $\frac12$. The mean energy received is $\frac12\cdot\frac{(2\hbar\kappa)^2}{2m}=\frac{\hbar^2\kappa^2}m$, so the power is $\frac{\hbar^2\kappa^2}{m\tau}$.

**Power out.** The friction force removes $-Fv$, with the mean $2\hbar\kappa^2\alpha\langle v^2\rangle$.

**The balance.** Set the two equal: $m\langle v^2\rangle=\frac\hbar{2\alpha\tau}$. For motion in one direction $\frac12m\langle v^2\rangle=\frac12k_BT$, so

$$T=\frac\hbar{2\alpha\tau k_B}=${f(HB / (8 * 7.1e-9 * KB) * 1e6)}\text{ µK}$$

The mass of the ion and the wavelength do not appear. For $\alpha=1$ we get back the Doppler limit of (f). The slope of 4 is the one used in the original problem. An ordinary absorption line cannot be that steep, so the limit of (f) applies to it.`])),

  exam('ku-x-molase', 'pk-ion', 55, ['Menghentikan atom dengan cahaya', 'Stopping atoms with light'],
    [r`Cahaya bisa dipakai untuk memperlambat atom. Soal ini mengikuti sebuah atom $^{87}$Rb, dengan massa $m=86.91$ u, yang bergerak dengan kecepatan $v$ berlawanan arah dengan sebuah berkas laser.

Atom itu punya dua tingkat energi, dengan selisih $\hbar\omega_0$ yang sesuai dengan panjang gelombang $\lambda=780.24$ nm. Lebar garisnya $\frac\Gamma{2\pi}=6.07$ MHz. Lasernya disetel 100 MHz **di bawah** garis itu. Tulis $k=\frac{2\pi}\lambda$ untuk bilangan gelombangnya. Setiap foton membawa momentum $\hbar k$.

Satu **siklus** terdiri dari dua langkah. Mula-mula atom di keadaan dasar menyerap satu foton laser. Lalu ia memancarkan satu foton secara spontan, ke depan atau ke belakang dengan peluang yang sama. Kecepatan atom jauh lebih kecil dari kecepatan cahaya, dan momentum satu foton jauh lebih kecil dari momentum atomnya. Karena itu kita hanya memakai koreksi orde pertama.

Untuk cahaya yang lemah laju siklusnya $R$ sebanding dengan $\frac1{1+4\delta^2/\Gamma^2}$, dengan $\delta$ selisih frekuensi yang dilihat atom dan garisnya (dalam frekuensi sudut). Untuk cahaya yang sangat kuat atomnya terangsang selama separuh dari waktunya, jadi laju siklusnya paling besar $\frac\Gamma2$.

Dari bagian (f) atom berada di antara **dua** berkas yang berlawanan arah dengan frekuensi yang sama. Susunan ini disebut **molase optik**.`, r`Light can be used to slow atoms. This problem follows an atom of $^{87}$Rb, with the mass $m=86.91$ u, that moves with the velocity $v$ against a laser beam.

The atom has two energy levels, whose difference $\hbar\omega_0$ corresponds to the wavelength $\lambda=780.24$ nm. The width of the line is $\frac\Gamma{2\pi}=6.07$ MHz. The laser is tuned 100 MHz **below** this line. Write $k=\frac{2\pi}\lambda$ for the wave number. Every photon carries the momentum $\hbar k$.

One **cycle** consists of two steps. First the atom in its ground state absorbs one laser photon. Then it emits one photon spontaneously, forwards or backwards with equal probability. The velocity of the atom is much smaller than the speed of light, and the momentum of a photon much smaller than that of the atom. So we only use first-order corrections.

For weak light the rate of cycles $R$ is proportional to $\frac1{1+4\delta^2/\Gamma^2}$, with $\delta$ the difference between the frequency seen by the atom and the line (as an angular frequency). For very strong light the atom is excited half of the time, so the rate of cycles is at most $\frac\Gamma2$.

From part (f) on, the atom is between **two** opposite beams of the same frequency. This arrangement is called **optical molasses**.`],
    src(r`IPhO 2009, soal 2 (ditulis ulang, angka diganti; (c), (d), (e), dan (g) ditambahkan)`, 'https://noic.com.br/wp-content/uploads/2023/05/IPhO-2009-Ingles.pdf'),
    [r`Atom yang bergerak menuju laser melihat frekuensi yang lebih tinggi sebesar $\frac v\lambda$. Dalam satu siklus momentum rata-rata atom berkurang $\hbar k$, karena pancarannya rata-rata tidak memberi momentum. Untuk (g) pakai batas Doppler untuk $\delta$ sembarang: $k_BT=\frac{\hbar\Gamma}4\left(\frac\Gamma{2\lvert\delta\rvert}+\frac{2\lvert\delta\rvert}\Gamma\right)$.`, r`An atom moving towards the laser sees a frequency higher by $\frac v\lambda$. In one cycle the mean momentum of the atom falls by $\hbar k$, because the emission gives no momentum on average. For (g) use the Doppler limit for any $\delta$: $k_BT=\frac{\hbar\Gamma}4\left(\frac\Gamma{2\lvert\delta\rvert}+\frac{2\lvert\delta\rvert}\Gamma\right)$.`],
    part([r`Atom dengan kecepatan berapa yang tepat beresonansi dengan lasernya?`, r`For which velocity is the atom exactly in resonance with the laser?`], 'm/s', 1e8 * lRb, [r`Di dalam kerangka atom frekuensi lasernya $\omega_L\left(1+\frac vc\right)$. Resonansi terjadi kalau itu sama dengan $\omega_0$. Jadi pergeseran Dopplernya harus tepat menutup selisih 100 MHz:

$$\frac v\lambda=100\text{ MHz}\quad\Rightarrow\quad v=10^8\cdot780.24\times10^{-9}=78.0\text{ m/s}$$`, r`In the frame of the atom the frequency of the laser is $\omega_L\left(1+\frac vc\right)$. There is resonance if this equals $\omega_0$. So the Doppler shift must exactly make up for the difference of 100 MHz:

$$\frac v\lambda=100\text{ MHz}\quad\Rightarrow\quad v=10^8\cdot780.24\times10^{-9}=78.0\text{ m/s}$$`]),
    part([r`Berapa kecepatan atom berkurang rata-rata dalam satu siklus, dalam mm/s?`, r`By how much does the velocity of the atom fall on average in one cycle, in mm/s?`], '', kick * 1000, [r`**Penyerapan.** Foton datang dari depan, jadi momentum atom turun dari $mv$ ke $mv-\hbar k$.

**Pancaran.** Foton yang keluar membawa momentum $+\hbar k$ atau $-\hbar k$ dengan peluang yang sama. Rata-ratanya nol, sampai orde pertama.

Jadi per siklus $\Delta p=-\hbar k$, dan

$$\Delta v=\frac{\hbar k}m=\frac h{m\lambda}=${f(kick * 1000)}\text{ mm/s}$$

Untuk berkas yang datang dari belakang tandanya terbalik, dan atomnya menjadi lebih cepat.`, r`**Absorption.** The photon comes from the front, so the momentum of the atom falls from $mv$ to $mv-\hbar k$.

**Emission.** The emitted photon carries the momentum $+\hbar k$ or $-\hbar k$ with equal probability. Its mean is zero, at first order.

So per cycle $\Delta p=-\hbar k$, and

$$\Delta v=\frac{\hbar k}m=\frac h{m\lambda}=${f(kick * 1000)}\text{ mm/s}$$

For a beam coming from behind the sign is reversed, and the atom becomes faster.`]),
    part([r`Atom keluar dari oven dengan 300 m/s, dan frekuensi lasernya terus disesuaikan supaya tetap beresonansi. Berapa siklus yang diperlukan untuk menghentikannya, dalam ribuan?`, r`An atom leaves an oven with 300 m/s, and the frequency of the laser is continually adjusted to stay in resonance. How many cycles are needed to stop it, in thousands?`], '', 300 / kick / 1000, [r`Setiap siklus mengambil bagian yang sama, jadi

$$\frac{300}{${pw(kick)}}=51\,000$$

siklus. Karena jumlahnya sangat besar, dorongan acak dari foton yang dipancarkan hampir merata.`, r`Every cycle takes the same amount, so it needs

$$\frac{300}{${pw(kick)}}=51\,000$$

cycles. As the number is so large, the random pushes of the emitted photons almost average out.`]),
    part([r`Cahayanya sangat kuat, dan tetap beresonansi. Berapa jarak terpendek untuk menghentikan atom dari 300 m/s, dalam cm?`, r`The light is very strong, and stays in resonance. What is the shortest distance for stopping the atom from 300 m/s, in cm?`], '', 9e4 / (kick * gRb) * 100, [r`Laju siklus terbesar $\frac\Gamma2=1.91\times10^7$ per detik, jadi perlambatannya

$$a=\frac{\hbar k}m\cdot\frac\Gamma2=${pw(kick * gRb / 2)}\text{ m/s}^2$$

Itu 11 000 kali percepatan gravitasi. Jarak hentinya $\frac{v^2}{2a}=${f(9e4 / (kick * gRb) * 100)}$ cm.`, r`The largest rate of cycles is $\frac\Gamma2=1.91\times10^7$ per second, so the deceleration is

$$a=\frac{\hbar k}m\cdot\frac\Gamma2=${pw(kick * gRb / 2)}\text{ m/s}^2$$

This is 11,000 times the acceleration of gravity. The stopping distance is $\frac{v^2}{2a}=${f(9e4 / (kick * gRb) * 100)}$ cm.`]),
    part([r`Sekarang frekuensi lasernya **tidak** disesuaikan, dan cahayanya lemah. Atom yang tadinya beresonansi melambat dari 78.0 ke 60.0 m/s. Berapa persen dari gaya semula yang tersisa?`, r`Now the frequency of the laser is **not** adjusted, and the light is weak. An atom that was in resonance slows from 78.0 to 60.0 m/s. What percentage of the original force is left?`], '%', 100 / (1 + 4 * ((1e8 - 60 / lRb) / 6.07e6) ** 2), [r`Pada 60.0 m/s pergeseran Dopplernya $\frac{60}{0.78024}=${f(60 / 0.78024)}$ MHz, jadi atom melihat laser yang masih ${f(100 - 60 / 0.78024)} MHz di bawah garisnya. Dalam satuan lebar garis itu $\frac{\lvert\delta\rvert}\Gamma=\frac{${f(100 - 60 / 0.78024)}}{6.07}=3.80$, dan

$$\frac1{1+4\cdot3.80^2}=${f(1 / (1 + 4 * ((1e8 - 60 / lRb) / 6.07e6) ** 2))}$$

Jadi hanya ${f(100 / (1 + 4 * ((1e8 - 60 / lRb) / 6.07e6) ** 2))}% yang tersisa. Atom itu keluar dari resonansi, dan hampir tidak melambat lagi. Karena itu frekuensi laser diubah terus, atau garis atomnya digeser dengan medan magnet yang berubah di sepanjang lintasannya.`, r`At 60.0 m/s the Doppler shift is $\frac{60}{0.78024}=${f(60 / 0.78024)}$ MHz, so the atom sees a laser that is still ${f(100 - 60 / 0.78024)} MHz below its line. In units of the linewidth this is $\frac{\lvert\delta\rvert}\Gamma=\frac{${f(100 - 60 / 0.78024)}}{6.07}=3.80$, and

$$\frac1{1+4\cdot3.80^2}=${f(1 / (1 + 4 * ((1e8 - 60 / lRb) / 6.07e6) ** 2))}$$

So only ${f(100 / (1 + 4 * ((1e8 - 60 / lRb) / 6.07e6) ** 2))}% is left. The atom has left the resonance, and hardly slows any more. That is why the frequency of the laser is swept, or the line of the atom is shifted with a magnetic field that changes along its path.`]),
    part([r`Di antara dua berkas yang berlawanan, gaya pada atom yang lambat adalah $-\beta v$. Tunjukkan bahwa $\beta>0$ kalau kedua laser disetel di bawah garisnya. Diketahui $\frac m\beta=40.0$ µs. Setelah berapa µs suhu gasnya turun 1000 kali, kalau dorongan acaknya diabaikan?`, r`Between two opposite beams the force on a slow atom is $-\beta v$. Show that $\beta>0$ if both lasers are tuned below the line. Given: $\frac m\beta=40.0$ µs. After how many µs has the temperature of the gas fallen 1000 times, if the random pushes are neglected?`], '', 20 * log(1000), [r`**Tandanya.** Berkas dari depan terlihat dengan selisih $\delta+kv$, dan dari belakang dengan $\delta-kv$. Gayanya

$$F=-\hbar k\left[R(\delta+kv)-R(\delta-kv)\right]\approx-2\hbar k^2R'(\delta)\,v$$

Di bawah garisnya ($\delta<0$) laju $R$ naik terhadap frekuensi, jadi $R'>0$ dan $\beta=2\hbar k^2R'>0$. Di atas garisnya atom malah dipercepat, dan di $\delta=0$ gayanya nol. Untuk atom yang bergerak ke arah sebaliknya syaratnya sama.

**Suhunya.** $m\dot v=-\beta v$ memberi $v\propto e^{-\beta t/m}$. Suhu sebanding dengan $v^2$, jadi $T=T_0e^{-2\beta t/m}$. Untuk faktor 1000:

$$t=\frac m{2\beta}\ln1000=20.0\cdot6.91=138\text{ µs}$$`, r`**The sign.** The beam from the front is seen with the difference $\delta+kv$, and the one from behind with $\delta-kv$. The force is

$$F=-\hbar k\left[R(\delta+kv)-R(\delta-kv)\right]\approx-2\hbar k^2R'(\delta)\,v$$

Below the line ($\delta<0$) the rate $R$ rises with frequency, so $R'>0$ and $\beta=2\hbar k^2R'>0$. Above the line the atom is accelerated instead, and at $\delta=0$ the force is zero. For an atom moving in the opposite direction the condition is the same.

**The temperature.** $m\dot v=-\beta v$ gives $v\propto e^{-\beta t/m}$. The temperature is proportional to $v^2$, so $T=T_0e^{-2\beta t/m}$. For a factor of 1000:

$$t=\frac m{2\beta}\ln1000=20.0\cdot6.91=138\text{ µs}$$`]),
    part([r`Menurut (f) suhunya seolah-olah bisa turun sampai nol. Dorongan acak dari foton mencegahnya. Berapa suhu terendah kalau kedua laser disetel di $\delta=-\Gamma$, dalam µK?`, r`By (f) the temperature could seemingly fall to zero. The random pushes of the photons prevent this. What is the lowest temperature if both lasers are tuned to $\delta=-\Gamma$, in µK?`], '', HB * gRb * 0.625 / KB * 1e6, [r`Masukkan $\frac{2\lvert\delta\rvert}\Gamma=2$ ke rumus di petunjuk:

$$k_BT=\frac{\hbar\Gamma}4\left(\frac12+2\right)=0.625\,\hbar\Gamma$$

Itu ${f(HB * gRb * 0.625 / KB * 1e6)} µK. Yang terbaik adalah $\delta=-\frac\Gamma2$, dengan 146 µK, jadi pilihan ini 25% lebih panas.`, r`Insert $\frac{2\lvert\delta\rvert}\Gamma=2$ into the formula of the hint:

$$k_BT=\frac{\hbar\Gamma}4\left(\frac12+2\right)=0.625\,\hbar\Gamma$$

This is ${f(HB * gRb * 0.625 / KB * 1e6)} µK. The best choice is $\delta=-\frac\Gamma2$, with 146 µK, so this one is 25% hotter.`]),
    part([r`Kembali ke satu berkas dan atom yang beresonansi di (a). Berapa energi kinetik atom itu berkurang rata-rata dalam satu siklus, dalam µeV? Ke mana energi itu pergi?`, r`Return to the single beam and the resonant atom of (a). By how much does the kinetic energy of this atom fall on average in one cycle, in µeV? Where does this energy go?`], '', H * 1e8 / QE * 1e6, [r`Sampai orde pertama $\Delta E=v\,\Delta p=-\hbar kv$. Dengan $kv=2\pi\cdot100$ MHz dari (a):

$$\lvert\Delta E\rvert=h\cdot100\text{ MHz}=${pw(H * 1e8)}\text{ J}=${f(H * 1e8 / QE * 1e6)}\text{ µeV}$$

**Ke mana perginya.** Atom menyerap foton dengan energi $\hbar\omega_L$. Di dalam kerangkanya sendiri ia memancarkan $\hbar\omega_0$, dan dilihat dari laboratorium rata-ratanya juga $\hbar\omega_0$, karena pergeseran Doppler ke depan dan ke belakang saling menghapus. Jadi cahaya yang keluar punya energi lebih besar dari cahaya yang masuk sebesar $\hbar(\omega_0-\omega_L)=h\cdot100$ MHz. Selisih itu diambil dari gerak atomnya.`, r`At first order $\Delta E=v\,\Delta p=-\hbar kv$. With $kv=2\pi\cdot100$ MHz from (a):

$$\lvert\Delta E\rvert=h\cdot100\text{ MHz}=${pw(H * 1e8)}\text{ J}=${f(H * 1e8 / QE * 1e6)}\text{ µeV}$$

**Where it goes.** The atom absorbs a photon of energy $\hbar\omega_L$. In its own frame it emits $\hbar\omega_0$, and seen from the laboratory the mean is also $\hbar\omega_0$, because the Doppler shifts forwards and backwards cancel. So the light that leaves has more energy than the light that enters, by $\hbar(\omega_0-\omega_L)=h\cdot100$ MHz. This difference is taken from the motion of the atom.`])),
];
