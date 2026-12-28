// Exam and olympiad problems of the quantum track; format in ../circuits/exam.js.
// tests/quantum.test.js works out every answer a second way.
import { exam, part, r } from '../circuits/exam.js';
import { QS_CONTROL_EXAMS, QS_NOISE_EXAMS, QS_QUBIT_EXAMS, QS_USE_EXAMS } from './exams-qs.js';
import { QC_BASE_EXAMS, QC_CODE_EXAMS, QC_PERIOD_EXAMS, QC_SEARCH_EXAMS } from './exams-qc.js';
import { PK_LIGHT_EXAMS, PK_MACHINE_EXAMS, PK_MATTER_EXAMS, PK_OLYMPIAD } from './exams-pk.js';
import { SP_MOTION_EXAMS, SP_PAIR_EXAMS, SP_STATE_EXAMS } from './exams-sp.js';
import { levels } from './graphs.js';

const { PI, acos, asin, atan, cos, exp, log, sin, sinh, sqrt, tan } = Math;
const deg = PI / 180;
const HC = 1239.842; // eV nm
const HB = 0.6582120; // eV fs
const C = 0.03809982; // ħ²/2m of an electron, eV nm²
const RY = 13.605693; // eV
const V1 = 0.5930970; // speed of a 1 eV electron, nm/fs
const [h, hbar, MN, eV] = [6.626070e-34, 1.0545718e-34, 1.674927e-27, 1.602177e-19];
const src = (name, url) => ({ source: { name, url } });
const root = (f, a, b) => { for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; } return (a + b) / 2; };

const phiLate = cos(70 * deg);
const laps = (goal) => { let n = 1; while (cos(PI / (2 * n)) ** (2 * n) < goal) n++; return n; };
const compton = 0.1 + 0.00242631;
const v50 = V1 * sqrt(50);
const t50 = 1e8 / v50; // fs for 10 cm
const drop = (hbar ** 2 / (MN ** 2 * 9.81)) ** (1 / 3);
const wide = (n) => { const s = (a) => sin(a * PI) / (a * PI); return (2 / sqrt(3)) * (s(1 - n / 3) - s(1 + n / 3)) / 2; };
const well = { w: 0.8, V: 3, z: 0.4 * sqrt(3 / C) };
const WELL = levels(well.z).map((z) => C * (z / 0.4) ** 2);
const alpha = 2 * sqrt(C);
const k0 = alpha / (2 * C);
const [kp, km] = [1, -1].map((s) => root((k) => k - k0 * (1 + s * exp(-k * 0.5)), 1e-3, 3 * k0));
const muCO = 12 * 15.9949146 / 27.9949146 * 1.6605391e-27;
const wCO = 0.2657 * eV / hbar;
const wLC = 1 / sqrt(20e-9 * 60e-15);
const T5 = (a) => { const K = sqrt(3 / C); return 1 / (1 + 25 * sinh(K * a) ** 2 / 24); };

const WAVES = [
  exam('ku-x-amplitudo', 'ku-amplitudo', 25, ['Tiga celah', 'Three slits'],
    [r`Elektron ditembakkan satu per satu ke sebuah penghalang dengan tiga celah yang sama lebar dan berjarak sama. Di belakangnya ada layar. Untuk mencapai sebuah titik di layar, elektron bisa melewati celah atas, tengah, atau bawah. Setiap jalan punya sebuah amplitudo, yaitu bilangan kompleks.

Besar ketiga amplitudo itu dianggap sama. Fasenya berbeda karena panjang jalannya berbeda: antara dua celah yang bersebelahan beda fasenya $\varphi$, dan nilainya bergantung pada titik di layar yang dipilih.

Intensitas di sini berarti peluang elektron sampai di titik itu, dibandingkan dengan peluang kalau hanya satu celah yang terbuka. Jadi satu celah memberi intensitas 1.`, r`Electrons are fired one at a time at a barrier with three slits of equal width and equal spacing. Behind it is a screen. To reach a point on the screen an electron can pass the upper, the middle or the lower slit. Each way has an amplitude, a complex number.

The three amplitudes are taken to be equally large. Their phases differ because the paths have different lengths: between two neighbouring slits the phase difference is $\varphi$, and its value depends on the chosen point of the screen.

Intensity here means the probability that the electron arrives at that point, compared with the probability when only one slit is open. So one slit gives intensity 1.`], {},
    [r`Pilih fase celah tengah nol. Amplitudo totalnya menjadi $e^{-i\varphi}+1+e^{i\varphi}=1+2\cos\varphi$.`, r`Choose the phase of the middle slit to be zero. The total amplitude becomes $e^{-i\varphi}+1+e^{i\varphi}=1+2\cos\varphi$.`],
    part([r`Berapa intensitas terbesar yang bisa muncul di layar?`, r`What is the largest intensity that can appear on the screen?`], '', 9, [r`Kalau elektron bisa sampai lewat beberapa jalan yang tidak bisa dibedakan, amplitudonya dijumlahkan dulu, baru dikuadratkan: $I=(1+2\cos\varphi)^2$. Nilainya paling besar di $\varphi=0$, yaitu $3^2=9$. Menjumlahkan peluang hanya akan memberi 3.`, r`When the electron can arrive in several ways that cannot be told apart, the amplitudes are added first and then squared: $I=(1+2\cos\varphi)^2$. This is largest at $\varphi=0$, where it is $3^2=9$. Adding probabilities would only give 3.`], 0),
    part([r`Berapa $\varphi$ positif terkecil, dalam derajat, yang membuat titik itu gelap total?`, r`What is the smallest positive $\varphi$, in degrees, that makes the point completely dark?`], '°', 120, [r`Gelap total berarti $1+2\cos\varphi=0$, jadi $\cos\varphi=-\frac12$ dan $\varphi=120°$. Kalau ketiga amplitudo digambar sebagai anak panah, mereka membentuk segitiga sama sisi dan jumlahnya nol.`, r`Complete darkness means $1+2\cos\varphi=0$, so $\cos\varphi=-\frac12$ and $\varphi=120°$. Drawn as arrows, the three amplitudes form an equilateral triangle, and their sum is zero.`]),
    part([r`Berapa intensitas di titik dengan $\varphi=70°$?`, r`What is the intensity at the point where $\varphi=70°$?`], '', (1 + 2 * phiLate) ** 2, [r`$I=(1+2\cos70°)^2=(1.684)^2=2.836$.

Dari rumus yang sama ada hal menarik. Kalau $P_{12}$ berarti peluang dengan celah 1 dan 2 terbuka, dan seterusnya, maka $P_{123}=P_{12}+P_{13}+P_{23}-P_1-P_2-P_3$. Jadi tiga celah tidak menghasilkan interferensi jenis baru selain interferensi antarpasangan. Percobaan pada tahun 2010 mengujinya dan cocok.`, r`$I=(1+2\cos70°)^2=(1.684)^2=2.836$.

The same formula says something interesting. If $P_{12}$ is the probability with slits 1 and 2 open, and so on, then $P_{123}=P_{12}+P_{13}+P_{23}-P_1-P_2-P_3$. So three slits produce no new kind of interference beyond that between pairs. An experiment in 2010 tested this and agreed.`]),
    part([r`Sebuah lapisan tipis dipasang di celah **tengah**, dan membalik tanda amplitudonya tanpa mengubah besarnya. Berapa intensitas di $\varphi=0$ sekarang?`, r`A thin layer is placed on the **middle** slit, and flips the sign of its amplitude without changing its size. What is the intensity at $\varphi=0$ now?`], '', 1, [r`Amplitudonya $1-1+1=1$, jadi intensitasnya 1. Titik yang tadinya paling terang sekarang sembilan kali lebih redup, padahal tidak ada elektron yang diserap.`, r`The amplitude is $1-1+1=1$, so the intensity is 1. The point that was brightest is now nine times dimmer, although no electron is absorbed.`], 0),
    part([r`Lapisan itu dilepas. Sebagai gantinya dipasang sebuah penanda di celah tengah, yang mencatat setiap elektron yang lewat di sana tanpa membelokkannya. Berapa intensitas di $\varphi=0$?`, r`The layer is removed. Instead a marker is placed at the middle slit, which records every electron that passes there without deflecting it. What is the intensity at $\varphi=0$?`], '', 5, [r`Sekarang ada dua kejadian yang bisa dibedakan. Pada yang pertama penandanya menyala: elektron lewat tengah, dengan peluang $|1|^2=1$. Pada yang kedua penandanya diam: elektron lewat salah satu celah tepi, tetapi kita tidak tahu yang mana, jadi amplitudo keduanya dijumlahkan, $|1+1|^2=4$.

Peluang kejadian yang bisa dibedakan dijumlahkan: $1+4=5$.`, r`Now there are two events that can be told apart. In the first the marker fires: the electron passed the middle, with probability $|1|^2=1$. In the second the marker stays silent: the electron passed one of the outer slits, but we do not know which, so those two amplitudes add, $|1+1|^2=4$.

The probabilities of distinguishable events are added: $1+4=5$.`], 0),
    part([r`Berapa kontras pola di layar dengan penanda itu terpasang? Kontras berarti $\frac{I_{maks}-I_{min}}{I_{maks}+I_{min}}$.`, r`What is the contrast of the pattern on the screen with that marker in place? Contrast means $\frac{I_{max}-I_{min}}{I_{max}+I_{min}}$.`], '', 2 / 3, [r`Untuk $\varphi$ umum kedua celah tepi memberi $|e^{-i\varphi}+e^{i\varphi}|^2=4\cos^2\varphi$, jadi $I=1+4\cos^2\varphi$. Nilainya berubah antara 1 dan 5, dan kontrasnya $\frac{5-1}{5+1}=\frac23$. Tanpa penanda kontrasnya 1.`, r`For general $\varphi$ the two outer slits give $|e^{-i\varphi}+e^{i\varphi}|^2=4\cos^2\varphi$, so $I=1+4\cos^2\varphi$. It varies between 1 and 5, and the contrast is $\frac{5-1}{5+1}=\frac23$. Without the marker the contrast is 1.`])),

  exam('ku-x-interferometer', 'ku-interferometer', 30, ['Interferometer yang bocor', 'A leaking interferometer'],
    [r`Sebuah interferometer Mach-Zehnder membagi jalan sebuah foton menjadi dua, jalur atas dan jalur bawah, lalu menggabungkannya lagi. Kedua pembagi berkasnya membagi 50:50. Alat ini mula-mula disetel supaya semua foton sampai di detektor 0 dan tidak ada yang sampai di detektor 1. Beda fase kedua jalur, $\varphi$, dihitung dari keadaan itu.

Kemudian sebuah filter dipasang di jalur bawah. Foton yang masuk ke filter lolos dengan peluang 36%, dan kalau tidak lolos ia diserap.

Dua bagian terakhir memakai alat yang lain: foton dibuat berputar beberapa kali, dan sebuah bom yang meledak kalau menyerap satu foton menggantikan filternya.`, r`A Mach-Zehnder interferometer divides the way of a photon into two, an upper and a lower route, and then combines them again. Both of its beam splitters divide 50:50. At first the device is set so that every photon reaches detector 0 and none reaches detector 1. The phase difference of the routes, $\varphi$, is counted from that setting.

Then a filter is placed in the lower route. A photon entering the filter passes with probability 36%, and otherwise it is absorbed.

The last two parts use another device: the photon is made to go round several times, and a bomb that explodes when it absorbs one photon takes the place of the filter.`], {},
    [r`Peluang adalah kuadrat amplitudo, jadi filternya mengalikan **amplitudo** dengan $\sqrt{0.36}=0.6$. Amplitudo di detektor 0 menjadi $\frac12(1+0.6e^{i\varphi})$, dan di detektor 1 $\frac12(1-0.6e^{i\varphi})$.`, r`A probability is the square of an amplitude, so the filter multiplies the **amplitude** by $\sqrt{0.36}=0.6$. The amplitude at detector 0 becomes $\frac12(1+0.6e^{i\varphi})$, and at detector 1 $\frac12(1-0.6e^{i\varphi})$.`],
    part([r`Berapa peluang bahwa fotonnya diserap oleh filter?`, r`What is the probability that the photon is absorbed by the filter?`], '', 0.32, [r`Peluang berada di jalur bawah $\frac12$, dan peluang diserap di sana $1-0.36=0.64$. Hasil kalinya 0.32.`, r`The probability of being in the lower route is $\frac12$, and the probability of being absorbed there is $1-0.36=0.64$. Their product is 0.32.`]),
    part([r`Berapa peluang bahwa fotonnya sampai di detektor 0 kalau $\varphi=0$?`, r`What is the probability that the photon reaches detector 0 when $\varphi=0$?`], '', 0.64, [r`Amplitudonya $\frac12(1+0.6)=0.8$, jadi peluangnya 0.64.

Periksa jumlahnya. Di detektor 1 amplitudonya $\frac12(1-0.6)=0.2$ dengan peluang 0.04. Bersama yang diserap: $0.64+0.04+0.32=1$.`, r`The amplitude is $\frac12(1+0.6)=0.8$, so the probability is 0.64.

Check the total. At detector 1 the amplitude is $\frac12(1-0.6)=0.2$ with probability 0.04. With the absorbed part: $0.64+0.04+0.32=1$.`]),
    part([r`Sekarang $\varphi$ diubah perlahan. Berapa kontras pola di detektor 0? Kontras berarti $\frac{P_{maks}-P_{min}}{P_{maks}+P_{min}}$.`, r`Now $\varphi$ is changed slowly. What is the contrast of the pattern at detector 0? Contrast means $\frac{P_{max}-P_{min}}{P_{max}+P_{min}}$.`], '', 15 / 17, [r`Peluangnya paling besar 0.64, di $\varphi=0$, dan paling kecil $\left(\frac{1-0.6}2\right)^2=0.04$, di $\varphi=180°$. Kontrasnya $\frac{0.60}{0.68}=0.882$.

Filternya membuang 64% foton di jalur itu, tetapi polanya hampir tidak terganggu. Sebabnya kontras bergantung pada amplitudo, yang hanya turun menjadi 0.6.`, r`The probability is largest at $\varphi=0$, 0.64, and smallest at $\varphi=180°$, $\left(\frac{1-0.6}2\right)^2=0.04$. The contrast is $\frac{0.60}{0.68}=0.882$.

The filter discards 64% of the photons in that route, but the pattern hardly suffers. The reason is that the contrast depends on the amplitude, which only falls to 0.6.`]),
    part([r`Filternya diganti bom. Dalam alat yang baru, foton mulai di jalur aman dan berputar 10 kali. Di setiap putaran sebuah pembagi berkas memutar keadaannya sebesar $\frac\pi{20}$ ke arah jalur bom, sehingga amplitudo untuk tetap di jalur aman adalah $\cos\frac\pi{20}$. Kalau foton masuk ke jalur bom, bomnya meledak. Berapa peluang bahwa bomnya tidak meledak sampai putaran ke-10 selesai?`, r`The filter is replaced by a bomb. In the new device the photon starts in the safe route and goes round 10 times. On each lap a beam splitter rotates its state by $\frac\pi{20}$ towards the bomb route, so that the amplitude for staying in the safe route is $\cos\frac\pi{20}$. If the photon enters the bomb route, the bomb explodes. What is the probability that the bomb has not exploded when lap 10 is complete?`], '', cos(PI / 20) ** 20, [r`Bom itu mengukur di setiap putaran apakah foton ada di jalurnya. Kalau tidak meledak, foton pasti di jalur aman, dan keadaannya kembali ke awal. Peluang selamat satu putaran $\cos^2\frac\pi{20}=\cos^29°$.

Untuk 10 putaran peluangnya dikalikan: $\cos^{20}9°=0.781$. Tanpa bom, sepuluh putaran kecil itu akan menjumlah menjadi $90°$ dan memindahkan fotonnya seluruhnya. Jadi foton yang masih di jalur aman memberi tahu bahwa ada bom, tanpa meledakkannya.`, r`On each lap the bomb measures whether the photon is in its route. If it does not explode, the photon is certainly in the safe route, and its state is back where it began. The probability of surviving one lap is $\cos^2\frac\pi{20}=\cos^29°$.

For 10 laps the probabilities multiply: $\cos^{20}9°=0.781$. Without a bomb the ten small rotations would add up to $90°$ and move the photon over completely. So a photon still in the safe route tells us that there is a bomb, without setting it off.`]),
    part([r`Dengan $N$ putaran, setiap putarannya sebesar $\frac\pi{2N}$. Berapa $N$ paling sedikit supaya bomnya selamat dengan peluang lebih dari 95%?`, r`With $N$ laps, each one rotates by $\frac\pi{2N}$. What is the smallest $N$ for which the bomb survives with a probability of more than 95%?`], '', laps(0.95), [r`Peluangnya $\cos^{2N}\frac\pi{2N}$. Untuk sudut kecil $\cos^2x\approx1-x^2$, jadi hasilnya kira-kira $1-N\left(\frac\pi{2N}\right)^2=1-\frac{\pi^2}{4N}$. Syarat 95% memberi $N\approx\frac{\pi^2}{4\cdot0.05}\approx49$.

Hampiran ini tidak cukup untuk memastikan bilangan bulatnya, jadi hitung rumus lengkapnya: untuk $N=48$ nilainya masih di bawah 0.95, dan untuk $N=49$ sudah di atasnya.`, r`The probability is $\cos^{2N}\frac\pi{2N}$. For small angles $\cos^2x\approx1-x^2$, so it is about $1-N\left(\frac\pi{2N}\right)^2=1-\frac{\pi^2}{4N}$. The condition of 95% gives $N\approx\frac{\pi^2}{4\cdot0.05}\approx49$.

This approximation is not enough to be sure of the integer, so evaluate the full formula: for $N=48$ it is still below 0.95, and for $N=49$ it is above.`], 0)),

  exam('ku-x-foton', 'ku-foton', 30, ['Cahaya sebagai partikel, elektron sebagai gelombang', 'Light as particles, electrons as waves'],
    [r`Soal ini mengumpulkan percobaan yang menunjukkan bahwa cahaya datang dalam foton dan bahwa elektron punya panjang gelombang. Kedua bagian pertama tentang efek fotolistrik, dua berikutnya tentang hamburan Compton, lalu difraksi elektron pada kristal, dan terakhir cahaya yang sangat redup.

Simbolnya: $h$ tetapan Planck, $c$ kecepatan cahaya, $m_e$ massa elektron, dan $W$ fungsi kerja, yaitu energi terkecil untuk melepaskan elektron dari sebuah logam. Pakai $hc=1239.8$ eV nm dan $\frac h{m_ec}=0.002426$ nm.`, r`This problem collects experiments showing that light comes in photons and that electrons have a wavelength. The first two parts are about the photoelectric effect, the next two about Compton scattering, then comes the diffraction of electrons by a crystal, and last some very faint light.

The symbols: $h$ is Planck's constant, $c$ the speed of light, $m_e$ the mass of the electron, and $W$ the work function, the least energy that releases an electron from a metal. Use $hc=1239.8$ eV nm and $\frac h{m_ec}=0.002426$ nm.`], {},
    [r`Efek fotolistrik: $K=\frac{hc}\lambda-W$. Compton: $\lambda'-\lambda=\frac h{m_ec}(1-\cos\theta)$. Untuk elektron lambat $\lambda=\frac h{\sqrt{2m_eE}}=\frac{1.226\ \text{nm}}{\sqrt{E/\text{eV}}}$.`, r`The photoelectric effect: $K=\frac{hc}\lambda-W$. Compton: $\lambda'-\lambda=\frac h{m_ec}(1-\cos\theta)$. For slow electrons $\lambda=\frac h{\sqrt{2m_eE}}=\frac{1.226\ \text{nm}}{\sqrt{E/\text{eV}}}$.`],
    part([r`Fungsi kerja sesium $W=2.14$ eV. Berapa panjang gelombang terbesar, dalam nm, yang masih bisa melepaskan elektron darinya?`, r`The work function of caesium is $W=2.14$ eV. What is the longest wavelength, in nm, that can still release electrons from it?`], '', HC / 2.14, [r`Satu foton melepaskan satu elektron, jadi energinya harus paling sedikit $W$: $\frac{hc}\lambda\ge W$. Batasnya $\lambda=\frac{hc}W=\frac{1239.8}{2.14}=579$ nm, cahaya kuning.`, r`One photon releases one electron, so its energy must be at least $W$: $\frac{hc}\lambda\ge W$. The limit is $\lambda=\frac{hc}W=\frac{1239.8}{2.14}=579$ nm, yellow light.`]),
    part([r`Sesium itu disinari cahaya 350 nm. Berapa kecepatan elektron tercepat yang keluar?`, r`That caesium is lit with light of 350 nm. What is the speed of the fastest electrons that come out?`], 'm/s', V1 * sqrt(HC / 350 - 2.14) * 1e6, [r`Energi fotonnya $\frac{1239.8}{350}=3.542$ eV, jadi energi kinetik terbesarnya $K=3.542-2.14=1.402$ eV.

Dari $K=\frac12m_ev^2$, elektron 1 eV bergerak dengan $5.93\times10^5$ m/s, dan $v$ sebanding dengan $\sqrt K$. Jadi $v=5.93\times10^5\sqrt{1.402}=7.02\times10^5$ m/s.`, r`The photon energy is $\frac{1239.8}{350}=3.542$ eV, so the largest kinetic energy is $K=3.542-2.14=1.402$ eV.

From $K=\frac12m_ev^2$ an electron of 1 eV moves at $5.93\times10^5$ m/s, and $v$ is proportional to $\sqrt K$. So $v=5.93\times10^5\sqrt{1.402}=7.02\times10^5$ m/s.`]),
    part([r`Foton sinar-X dengan panjang gelombang 0.1000 nm menumbuk elektron yang diam dan terhambur $90°$ dari arah datangnya. Berapa energi yang diterima elektron, dalam eV?`, r`An X-ray photon of wavelength 0.1000 nm hits an electron at rest and is scattered by $90°$ from its incoming direction. What energy does the electron receive, in eV?`], '', HC / 0.1 - HC / compton, [r`Untuk $90°$ panjang gelombangnya bertambah tepat $\frac h{m_ec}$, jadi $\lambda'=0.10243$ nm. Energi yang hilang dari foton diterima elektron:

$$K=\frac{hc}\lambda-\frac{hc}{\lambda'}=12398-12105=294\ \text{eV}$$`, r`At $90°$ the wavelength grows by exactly $\frac h{m_ec}$, so $\lambda'=0.10243$ nm. The energy lost by the photon goes to the electron:

$$K=\frac{hc}\lambda-\frac{hc}{\lambda'}=12398-12105=294\ \text{eV}$$`]),
    part([r`Ke arah mana elektron itu terpental? Berikan sudutnya terhadap arah datang foton, dalam derajat.`, r`In which direction does that electron recoil? Give its angle from the incoming direction of the photon, in degrees.`], '°', atan(0.1 / compton) / deg, [r`Momentum foton $\frac h\lambda$. Sebelumnya semua momentum ke depan, $\frac h\lambda$. Sesudahnya foton membawa $\frac h{\lambda'}$ ke samping. Jadi elektron harus membawa $\frac h\lambda$ ke depan dan $\frac h{\lambda'}$ ke samping yang berlawanan.

$\tan\phi=\frac{h/\lambda'}{h/\lambda}=\frac\lambda{\lambda'}=0.976$, sehingga $\phi=44.3°$.`, r`The momentum of a photon is $\frac h\lambda$. Before, all the momentum was forward, $\frac h\lambda$. Afterwards the photon carries $\frac h{\lambda'}$ sideways. So the electron must carry $\frac h\lambda$ forward and $\frac h{\lambda'}$ to the opposite side.

$\tan\phi=\frac{h/\lambda'}{h/\lambda}=\frac\lambda{\lambda'}=0.976$, hence $\phi=44.3°$.`]),
    part([r`Elektron berenergi 200 eV mengenai kristal dengan bidang-bidang atom berjarak $d=0.200$ nm. Pantulan dari bidang yang bersebelahan saling menguatkan untuk pertama kali kalau $2d\sin\theta=\lambda$, dengan $\theta$ sudut antara berkas dan bidangnya. Berapa $\theta$, dalam derajat?`, r`Electrons of energy 200 eV hit a crystal whose planes of atoms are $d=0.200$ nm apart. Reflections from neighbouring planes reinforce for the first time when $2d\sin\theta=\lambda$, with $\theta$ the angle between the beam and the planes. What is $\theta$, in degrees?`], '°', asin(1.226426 / sqrt(200) / 0.4) / deg, [r`Panjang gelombang elektronnya $\lambda=\frac{1.226}{\sqrt{200}}=0.0867$ nm. Lalu $\sin\theta=\frac\lambda{2d}=\frac{0.0867}{0.400}=0.217$, jadi $\theta=12.5°$.`, r`The wavelength of the electrons is $\lambda=\frac{1.226}{\sqrt{200}}=0.0867$ nm. Then $\sin\theta=\frac\lambda{2d}=\frac{0.0867}{0.400}=0.217$, so $\theta=12.5°$.`]),
    part([r`Penunjuk laser 5 mW dengan panjang gelombang 633 nm menyinari dua celah, dan jalan dari laser ke layar 3 m. Cahayanya dilemahkan sampai rata-rata hanya ada satu foton di jalan itu. Berapa perbandingan daya sesudah dan sebelum dilemahkan?`, r`A 5 mW laser pointer of wavelength 633 nm lights two slits, and the path from the laser to the screen is 3 m. The light is weakened until on average there is only one photon in that path. What is the ratio of the power after to the power before?`], '', HC / 633 * eV * 299792458 / 3 / 0.005, [r`Satu foton menempuh 3 m dalam $\frac{3}{3\times10^8}=10$ ns. Supaya rata-rata ada satu foton di jalan itu, harus datang satu foton setiap 10 ns.

Energi satu foton $\frac{1239.8}{633}=1.96$ eV $=3.14\times10^{-19}$ J, jadi dayanya $3.14\times10^{-11}$ W. Dibagi 5 mW hasilnya $6.27\times10^{-9}$.

Dalam percobaan seperti ini pola interferensinya tetap muncul, foton demi foton. Jadi setiap foton berinterferensi dengan dirinya sendiri.`, r`A photon travels 3 m in $\frac{3}{3\times10^8}=10$ ns. For one photon on average in that path, one photon must arrive every 10 ns.

The energy of one photon is $\frac{1239.8}{633}=1.96$ eV $=3.14\times10^{-19}$ J, so the power is $3.14\times10^{-11}$ W. Divided by 5 mW this is $6.27\times10^{-9}$.

In experiments like this the interference pattern still builds up, photon by photon. So each photon interferes with itself.`])),

  exam('ku-x-schrodinger', 'ku-schrodinger', 30, ['Dari gelombang ke potensial', 'From the wave to the potential'],
    [r`Biasanya potensialnya diketahui dan fungsi gelombangnya dicari. Di sini kebalikannya. Sebuah elektron berada dalam keadaan dengan energi pasti $E$, dan fungsi gelombangnya

$$\psi(x)=\frac N{\cosh(x/a)},\qquad a=0.200\ \text{nm}$$

dengan $N$ tetapan normalisasi. Potensialnya $V(x)$ belum diketahui, tetapi diketahui bahwa $V\to0$ di tempat jauh.

Fungsi $\cosh u=\frac{e^u+e^{-u}}2$ punya nilai terkecil 1 di $u=0$. Jadi $\psi$ berbentuk lonceng. Untuk elektron $\frac{\hbar^2}{2m}=0.0381$ eV nm².`, r`Usually the potential is known and the wave function is sought. Here it is the other way round. An electron is in a state of definite energy $E$, and its wave function is

$$\psi(x)=\frac N{\cosh(x/a)},\qquad a=0.200\ \text{nm}$$

with $N$ the normalisation constant. The potential $V(x)$ is not known, except that $V\to0$ far away.

The function $\cosh u=\frac{e^u+e^{-u}}2$ has its smallest value 1 at $u=0$. So $\psi$ is bell-shaped. For an electron $\frac{\hbar^2}{2m}=0.0381$ eV nm².`], {},
    [r`Dari persamaan Schrödinger $V-E=\frac{\hbar^2}{2m}\frac{\psi''}\psi$. Untuk fungsi ini $\frac{\psi''}\psi=\frac1{a^2}\left(1-\frac2{\cosh^2(x/a)}\right)$.`, r`From Schrödinger's equation $V-E=\frac{\hbar^2}{2m}\frac{\psi''}\psi$. For this function $\frac{\psi''}\psi=\frac1{a^2}\left(1-\frac2{\cosh^2(x/a)}\right)$.`],
    part([r`Berapa energi $E$, dalam eV?`, r`What is the energy $E$, in eV?`], '', -C / 0.04, [r`Dengan $u=\frac xa$, turunan pertama $\psi'=-\frac1a\tanh u\,\psi$, dan turunan kedua $\psi''=\frac1{a^2}\left(\tanh^2u-\frac1{\cosh^2u}\right)\psi=\frac1{a^2}\left(1-\frac2{\cosh^2u}\right)\psi$.

Di tempat jauh $\frac1{\cosh^2u}\to0$ dan $V\to0$. Persamaannya tinggal $-E=\frac{\hbar^2}{2ma^2}$, jadi $E=-\frac{0.0381}{0.04}=-0.952$ eV. Energinya negatif, sesuai dengan keadaan terikat.`, r`With $u=\frac xa$, the first derivative is $\psi'=-\frac1a\tanh u\,\psi$, and the second $\psi''=\frac1{a^2}\left(\tanh^2u-\frac1{\cosh^2u}\right)\psi=\frac1{a^2}\left(1-\frac2{\cosh^2u}\right)\psi$.

Far away $\frac1{\cosh^2u}\to0$ and $V\to0$. The equation reduces to $-E=\frac{\hbar^2}{2ma^2}$, so $E=-\frac{0.0381}{0.04}=-0.952$ eV. It is negative, as it should be for a bound state.`]),
    part([r`Berapa nilai potensial di tengah, $V(0)$, dalam eV?`, r`What is the value of the potential in the middle, $V(0)$, in eV?`], '', -2 * C / 0.04, [r`Masukkan $E$ kembali: $V=E+\frac{\hbar^2}{2ma^2}\left(1-\frac2{\cosh^2u}\right)=-\frac{\hbar^2}{ma^2}\cdot\frac1{\cosh^2(x/a)}$. Ini sebuah sumur dengan tepi yang halus.

Di tengah $V(0)=-\frac{\hbar^2}{ma^2}$, dua kali $E$: $-1.905$ eV.`, r`Insert $E$ again: $V=E+\frac{\hbar^2}{2ma^2}\left(1-\frac2{\cosh^2u}\right)=-\frac{\hbar^2}{ma^2}\cdot\frac1{\cosh^2(x/a)}$. This is a well with smooth edges.

In the middle $V(0)=-\frac{\hbar^2}{ma^2}$, twice $E$: $-1.905$ eV.`]),
    part([r`Sebuah partikel klasik dengan energi yang sama akan bergerak bolak-balik di sumur itu. Di $x$ positif berapa ia berbalik, dalam nm?`, r`A classical particle of the same energy would move back and forth in this well. At which positive $x$ does it turn back, in nm?`], '', 0.2 * Math.acosh(sqrt(2)), [r`Ia berbalik di tempat energi kinetiknya habis, $V(x)=E$. Dari $\frac{\hbar^2}{ma^2\cosh^2u}=\frac{\hbar^2}{2ma^2}$ diperoleh $\cosh^2u=2$, jadi $u=0.8814$ dan $x=0.176$ nm.`, r`It turns back where its kinetic energy is used up, $V(x)=E$. From $\frac{\hbar^2}{ma^2\cosh^2u}=\frac{\hbar^2}{2ma^2}$ we get $\cosh^2u=2$, so $u=0.8814$ and $x=0.176$ nm.`]),
    part([r`Berapa peluang menemukan elektron itu di luar kedua titik balik tersebut?`, r`What is the probability of finding the electron beyond those two turning points?`], '', 1 - sqrt(0.5), [r`Peluangnya sebanding dengan $\int\frac{du}{\cosh^2u}=\tanh u$. Seluruh garis memberi $1-(-1)=2$, dan daerah di antara titik balik memberi $2\tanh0.8814$.

Karena $\tanh^2u=1-\frac1{\cosh^2u}=\frac12$ di titik balik, peluang di dalam $\frac1{\sqrt2}=0.707$ dan di luar 0.293.`, r`The probability is proportional to $\int\frac{du}{\cosh^2u}=\tanh u$. The whole line gives $1-(-1)=2$, and the region between the turning points gives $2\tanh0.8814$.

As $\tanh^2u=1-\frac1{\cosh^2u}=\frac12$ at the turning point, the probability inside is $\frac1{\sqrt2}=0.707$ and outside 0.293.`]),
    part([r`Berapa rata-rata energi kinetik elektron itu, $\langle T\rangle$, dalam eV?`, r`What is the mean kinetic energy of the electron, $\langle T\rangle$, in eV?`], '', C / 0.04 / 3, [r`$\langle T\rangle=\frac{\hbar^2}{2m}\int\psi'^2dx$. Normalisasi memberi $N^2\cdot2a=1$, dan $\psi'^2=\frac{N^2}{a^2}\cdot\frac{\tanh^2u}{\cosh^2u}$. Jadi

$$\langle T\rangle=\frac{\hbar^2}{2ma^2}\cdot\frac12\int_{-\infty}^\infty\frac{\tanh^2u}{\cosh^2u}\,du=\frac{\hbar^2}{2ma^2}\cdot\frac12\cdot\frac23=0.317\ \text{eV}$$

Integralnya $\frac{\tanh^3u}3$ di antara kedua ujung. Rata-rata energi potensialnya $E-\langle T\rangle=-1.270$ eV.`, r`$\langle T\rangle=\frac{\hbar^2}{2m}\int\psi'^2dx$. Normalisation gives $N^2\cdot2a=1$, and $\psi'^2=\frac{N^2}{a^2}\cdot\frac{\tanh^2u}{\cosh^2u}$. So

$$\langle T\rangle=\frac{\hbar^2}{2ma^2}\cdot\frac12\int_{-\infty}^\infty\frac{\tanh^2u}{\cosh^2u}\,du=\frac{\hbar^2}{2ma^2}\cdot\frac12\cdot\frac23=0.317\ \text{eV}$$

The integral is $\frac{\tanh^3u}3$ between the two ends. The mean potential energy is $E-\langle T\rangle=-1.270$ eV.`])),

  exam('ku-x-peluang', 'ku-peluang', 35, ['Menormalkan, mengalir, bocor', 'Normalising, flowing, leaking'],
    [r`Soal ini punya tiga bagian yang berdiri sendiri.

**Bagian (a) sampai (c).** Sebuah partikel di garis punya $\psi=Nx\,e^{-x^2/2b^2}$ untuk $x>0$ dan $\psi=0$ untuk $x<0$, dengan $b$ sebuah panjang dan $N$ tetapan normalisasi.

**Bagian (d) dan (e).** Sebuah partikel bebas punya $\psi=A\left(3e^{ikx}+i\,e^{-ikx}\right)$, jadi gelombang ke kanan dan gelombang ke kiri yang lebih lemah. $A$ sebuah tetapan dan $m$ massa partikelnya.

**Bagian (f).** Partikel yang bisa meluruh digambarkan dengan potensial kompleks $V-\frac{i\Gamma}2$, dengan $V$ real dan $\Gamma=2.00$ µeV.`, r`This problem has three independent sections.

**Parts (a) to (c).** A particle on a line has $\psi=Nx\,e^{-x^2/2b^2}$ for $x>0$ and $\psi=0$ for $x<0$, with $b$ a length and $N$ the normalisation constant.

**Parts (d) and (e).** A free particle has $\psi=A\left(3e^{ikx}+i\,e^{-ikx}\right)$, a wave to the right and a weaker wave to the left. $A$ is a constant and $m$ the mass of the particle.

**Part (f).** A particle that can decay is described by the complex potential $V-\frac{i\Gamma}2$, with $V$ real and $\Gamma=2.00$ µeV.`], {},
    [r`$\int_0^\infty x^2e^{-x^2/b^2}dx=\frac{\sqrt\pi}4b^3$, $\int_0^\infty x^3e^{-x^2/b^2}dx=\frac{b^4}2$, $\int_0^\infty x^4e^{-x^2/b^2}dx=\frac{3\sqrt\pi}8b^5$. Arusnya $J=\frac\hbar m\mathrm{Im}(\bar\psi\psi')$.`, r`$\int_0^\infty x^2e^{-x^2/b^2}dx=\frac{\sqrt\pi}4b^3$, $\int_0^\infty x^3e^{-x^2/b^2}dx=\frac{b^4}2$, $\int_0^\infty x^4e^{-x^2/b^2}dx=\frac{3\sqrt\pi}8b^5$. The current is $J=\frac\hbar m\mathrm{Im}(\bar\psi\psi')$.`],
    part([r`Berapa nilai $N^2b^3$ supaya $\psi$ ternormalkan?`, r`What must $N^2b^3$ be for $\psi$ to be normalised?`], '', 4 / sqrt(PI), [r`Syaratnya $N^2\int_0^\infty x^2e^{-x^2/b^2}dx=N^2\frac{\sqrt\pi}4b^3=1$. Jadi $N^2b^3=\frac4{\sqrt\pi}=2.257$.`, r`The condition is $N^2\int_0^\infty x^2e^{-x^2/b^2}dx=N^2\frac{\sqrt\pi}4b^3=1$. So $N^2b^3=\frac4{\sqrt\pi}=2.257$.`]),
    part([r`Berapa rata-rata posisinya, dinyatakan sebagai $\frac{\langle x\rangle}b$?`, r`What is the mean position, expressed as $\frac{\langle x\rangle}b$?`], '', 2 / sqrt(PI), [r`$\langle x\rangle=N^2\int_0^\infty x^3e^{-x^2/b^2}dx=N^2\frac{b^4}2$. Dibagi $b$: $\frac4{\sqrt\pi}\cdot\frac12=1.128$. Nilai ini sedikit di kanan puncak $|\psi|^2$, yang ada di $x=b$.`, r`$\langle x\rangle=N^2\int_0^\infty x^3e^{-x^2/b^2}dx=N^2\frac{b^4}2$. Divided by $b$: $\frac4{\sqrt\pi}\cdot\frac12=1.128$. This is a little to the right of the peak of $|\psi|^2$, which is at $x=b$.`]),
    part([r`Berapa ketidakpastian posisinya, dinyatakan sebagai $\frac{\Delta x}b$?`, r`What is the uncertainty of the position, expressed as $\frac{\Delta x}b$?`], '', sqrt(1.5 - 4 / PI), [r`$\langle x^2\rangle=N^2\cdot\frac{3\sqrt\pi}8b^5=\frac32b^2$. Lalu $\frac{\Delta x}b=\sqrt{\frac32-\frac4\pi}=\sqrt{1.5-1.2732}=0.476$.`, r`$\langle x^2\rangle=N^2\cdot\frac{3\sqrt\pi}8b^5=\frac32b^2$. Then $\frac{\Delta x}b=\sqrt{\frac32-\frac4\pi}=\sqrt{1.5-1.2732}=0.476$.`]),
    part([r`Untuk partikel bebas itu $|\psi|^2$ berubah-ubah di sepanjang garis. Berapa perbandingan nilai terbesarnya dan nilai terkecilnya?`, r`For the free particle $|\psi|^2$ varies along the line. What is the ratio of its largest to its smallest value?`], '', 4, [r`Di tempat kedua gelombang sefase modulusnya $|A|(3+1)$, dan di tempat keduanya berlawanan fase $|A|(3-1)$. Perbandingan kuadratnya $\left(\frac42\right)^2=4$. Faktor $i$ hanya menggeser letak puncak-puncaknya.`, r`Where the two waves are in phase the modulus is $|A|(3+1)$, and where they are opposite $|A|(3-1)$. The ratio of the squares is $\left(\frac42\right)^2=4$. The factor $i$ only shifts the positions of the peaks.`]),
    part([r`Berapa arus peluangnya $J$, dalam satuan $\frac{\hbar k}m|A|^2$?`, r`What is its probability current $J$, in units of $\frac{\hbar k}m|A|^2$?`], '', 8, [r`Untuk $\psi=ae^{ikx}+be^{-ikx}$ suku silangnya tidak menyumbang, dan $J=\frac{\hbar k}m(|a|^2-|b|^2)$. Di sini $|3|^2-|i|^2=9-1=8$. Arusnya sama di setiap titik, walaupun $|\psi|^2$ naik turun.`, r`For $\psi=ae^{ikx}+be^{-ikx}$ the cross terms contribute nothing, and $J=\frac{\hbar k}m(|a|^2-|b|^2)$. Here $|3|^2-|i|^2=9-1=8$. The current is the same at every point, although $|\psi|^2$ goes up and down.`], 0),
    part([r`Setelah berapa lama 90% partikel yang bisa meluruh itu sudah hilang?`, r`After how long have 90% of the decaying particles gone?`], 's', log(10) * HB * 1e-15 / 2e-6, [r`Dengan potensial kompleks persamaan kontinuitasnya mendapat suku tambahan: $\dot\rho+J'=-\frac\Gamma\hbar\rho$. Diintegralkan atas seluruh garis, peluang totalnya memenuhi $\dot P=-\frac\Gamma\hbar P$, jadi $P=e^{-\Gamma t/\hbar}$.

Syaratnya $P=0.1$, sehingga $t=\frac{\hbar\ln10}\Gamma=\frac{2.303\cdot6.58\times10^{-16}}{2\times10^{-6}}=7.58\times10^{-10}$ s, atau 0.758 ns.`, r`With a complex potential the continuity equation gets an extra term: $\dot\rho+J'=-\frac\Gamma\hbar\rho$. Integrated over the whole line, the total probability obeys $\dot P=-\frac\Gamma\hbar P$, so $P=e^{-\Gamma t/\hbar}$.

The condition is $P=0.1$, hence $t=\frac{\hbar\ln10}\Gamma=\frac{2.303\cdot6.58\times10^{-16}}{2\times10^{-6}}=7.58\times10^{-10}$ s, or 0.758 ns.`])),

  exam('ku-x-paket', 'ku-paket', 30, ['Pulsa elektron di mikroskop cepat', 'Electron pulses in an ultrafast microscope'],
    [r`Sebuah mikroskop elektron cepat merekam gerak atom dengan pulsa-pulsa elektron yang sangat singkat. Makin singkat pulsanya di sampel, makin tajam rekamannya.

Setiap elektron punya energi rata-rata 50.0 eV. Di sumbernya keadaannya sebuah paket Gauss dengan lebar $\sigma=\Delta x=5.00$ nm sepanjang arah gerak, dan lebarnya saat itu paling kecil. Elektron itu terbang bebas sejauh 10.0 cm ke sampel. Tolakan antara elektron yang berbeda diabaikan.

Lama pulsa di sampel didefinisikan sebagai $\frac{\Delta x}v$, dengan $v$ kecepatan paketnya.`, r`An ultrafast electron microscope records the motion of atoms with very short pulses of electrons. The shorter the pulse at the sample, the sharper the recording.

Each electron has a mean energy of 50.0 eV. At the source its state is a Gaussian packet of width $\sigma=\Delta x=5.00$ nm along the direction of motion, and at that moment its width is smallest. The electron flies freely over 10.0 cm to the sample. The repulsion between different electrons is neglected.

The duration of the pulse at the sample is defined as $\frac{\Delta x}v$, with $v$ the velocity of the packet.`], {},
    [r`Lebar paket Gauss bebas: $\Delta x(t)=\sqrt{\sigma^2+\left(\frac{\hbar t}{2m\sigma}\right)^2}$. Untuk elektron $\frac\hbar{2m}=0.05788$ nm²/fs, dan elektron 1 eV bergerak 0.593 nm/fs.`, r`The width of a free Gaussian packet: $\Delta x(t)=\sqrt{\sigma^2+\left(\frac{\hbar t}{2m\sigma}\right)^2}$. For an electron $\frac\hbar{2m}=0.05788$ nm²/fs, and a 1 eV electron moves at 0.593 nm/fs.`],
    part([r`Berapa lama elektron itu terbang dari sumber ke sampel?`, r`How long does the electron fly from the source to the sample?`], 's', t50 * 1e-15, [r`Paketnya bergerak dengan kecepatan grup, yaitu kecepatan partikelnya. Karena $v\propto\sqrt E$, $v=0.593\sqrt{50}=4.19$ nm/fs. Jaraknya $10^8$ nm, jadi $t=\frac{10^8}{4.19}=2.38\times10^7$ fs $=23.8$ ns.`, r`The packet moves with the group velocity, the velocity of the particle. As $v\propto\sqrt E$, $v=0.593\sqrt{50}=4.19$ nm/fs. The distance is $10^8$ nm, so $t=\frac{10^8}{4.19}=2.38\times10^7$ fs $=23.8$ ns.`]),
    part([r`Berapa lebar paketnya $\Delta x$ ketika sampai di sampel, dalam µm?`, r`What is the width $\Delta x$ of the packet when it reaches the sample, in µm?`], '', sqrt(25 + (C / HB * t50 / 5) ** 2) / 1000, [r`Suku pelebarannya $\frac{\hbar t}{2m\sigma}=\frac{0.05788\cdot2.38\times10^7}5=2.76\times10^5$ nm. Dibandingkan nilai ini, lebar awal 5 nm bisa diabaikan. Jadi $\Delta x=276$ µm.`, r`The spreading term is $\frac{\hbar t}{2m\sigma}=\frac{0.05788\cdot2.38\times10^7}5=2.76\times10^5$ nm. Compared with this the initial width of 5 nm can be neglected. So $\Delta x=276$ µm.`]),
    part([r`Berapa lama pulsa itu di sampel?`, r`What is the duration of the pulse at the sample?`], 's', C / HB * t50 / 5 / v50 * 1e-15, [r`$\frac{2.76\times10^5\text{ nm}}{4.19\text{ nm/fs}}=6.6\times10^4$ fs $=66$ ps. Di sumbernya pulsa itu hanya $\frac5{4.19}=1.2$ fs.`, r`$\frac{2.76\times10^5\text{ nm}}{4.19\text{ nm/fs}}=6.6\times10^4$ fs $=66$ ps. At the source the pulse was only $\frac5{4.19}=1.2$ fs long.`]),
    part([r`Lebar awal $\sigma$ boleh dipilih. Berapa $\sigma$, dalam µm, yang memberi lebar **terkecil** di sampel?`, r`The initial width $\sigma$ may be chosen. What $\sigma$, in µm, gives the **smallest** width at the sample?`], '', sqrt(C / HB * t50) / 1000, [r`Tulis $q=\frac{\hbar t}{2m}$. Yang harus diperkecil adalah $\sigma^2+\frac{q^2}{\sigma^2}$. Menurut ketaksamaan $u+v\ge2\sqrt{uv}$ nilai terkecilnya $2q$, yang tercapai kalau kedua suku sama, $\sigma^2=q$.

Jadi $\sigma=\sqrt{0.05788\cdot2.38\times10^7}=1174$ nm $=1.17$ µm. Di sampel lebarnya $\sqrt2$ kali itu, 1.66 µm.`, r`Write $q=\frac{\hbar t}{2m}$. We must minimise $\sigma^2+\frac{q^2}{\sigma^2}$. By the inequality $u+v\ge2\sqrt{uv}$ its smallest value is $2q$, reached when the two terms are equal, $\sigma^2=q$.

So $\sigma=\sqrt{0.05788\cdot2.38\times10^7}=1174$ nm $=1.17$ µm. At the sample the width is $\sqrt2$ times that, 1.66 µm.`]),
    part([r`Lebar awalnya kembali 5.00 nm, tetapi energinya dinaikkan menjadi 200 eV. Lama pulsa di sampel menjadi berapa kali nilai sebelumnya?`, r`The initial width is 5.00 nm again, but the energy is raised to 200 eV. By what factor does the duration of the pulse at the sample change?`], '', 0.25, [r`Energi empat kali lipat berarti kecepatan dua kali lipat. Waktu terbangnya menjadi setengah, dan karena lebar di sampel sebanding dengan $t$, lebarnya juga setengah. Paket itu lalu lewat dua kali lebih cepat. Lama pulsanya menjadi $\frac12\cdot\frac12=\frac14$.`, r`Four times the energy means twice the velocity. The time of flight halves, and as the width at the sample is proportional to $t$, the width halves too. The packet then passes twice as fast. The duration becomes $\frac12\cdot\frac12=\frac14$.`]),
    part([r`Berapa kecepatan fase riak-riak di dalam paket 50 eV itu?`, r`What is the phase velocity of the ripples inside the 50 eV packet?`], 'm/s', v50 / 2 * 1e6, [r`Untuk partikel bebas $\omega=\frac{\hbar k^2}{2m}$, jadi kecepatan fasenya $\frac\omega k=\frac{\hbar k}{2m}=\frac v2=2.10\times10^6$ m/s. Riaknya berjalan lebih lambat daripada paketnya, jadi terhadap paket mereka bergerak mundur.`, r`For a free particle $\omega=\frac{\hbar k^2}{2m}$, so the phase velocity is $\frac\omega k=\frac{\hbar k}{2m}=\frac v2=2.10\times10^6$ m/s. The ripples travel more slowly than the packet, so relative to it they move backwards.`])),
];

const FORMAL = [
  exam('ku-x-momentum', 'ku-momentum', 35, ['Fungsi segitiga di ruang momentum', 'A triangle in momentum space'],
    [r`Sebuah partikel bermassa $m$ di garis punya fungsi gelombang berbentuk segitiga,

$$\psi(x)=N\left(1-\frac{|x|}a\right)\ \text{untuk}\ |x|<a$$

dan nol di luar. Di sini $a$ setengah lebar alasnya dan $N$ tetapan normalisasi. Fungsi gelombang momentumnya, yang diperoleh dengan transformasi Fourier, adalah

$$\phi(k)=\frac{Na}{\sqrt{2\pi}}\left(\frac{\sin(ka/2)}{ka/2}\right)^2$$

dan $|\phi(k)|^2$ adalah kerapatan peluang untuk bilangan gelombang $k$, dengan momentum $p=\hbar k$.`, r`A particle of mass $m$ on a line has a wave function in the shape of a triangle,

$$\psi(x)=N\left(1-\frac{|x|}a\right)\ \text{for}\ |x|<a$$

and zero outside. Here $a$ is half the width of its base and $N$ the normalisation constant. Its momentum wave function, obtained by the Fourier transform, is

$$\phi(k)=\frac{Na}{\sqrt{2\pi}}\left(\frac{\sin(ka/2)}{ka/2}\right)^2$$

and $|\phi(k)|^2$ is the probability density for the wavenumber $k$, with momentum $p=\hbar k$.`], {},
    [r`Untuk $\langle p^2\rangle$ tidak perlu mengintegralkan $\phi$: pakai $\langle p^2\rangle=\hbar^2\int|\psi'|^2dx$.`, r`For $\langle p^2\rangle$ there is no need to integrate $\phi$: use $\langle p^2\rangle=\hbar^2\int|\psi'|^2dx$.`],
    part([r`Berapa $N^2a$ supaya $\psi$ ternormalkan?`, r`What must $N^2a$ be for $\psi$ to be normalised?`], '', 1.5, [r`Dengan $u=\frac{|x|}a$ dan simetri: $2N^2a\int_0^1(1-u)^2du=\frac23N^2a=1$. Jadi $N^2a=\frac32$.`, r`With $u=\frac{|x|}a$ and symmetry: $2N^2a\int_0^1(1-u)^2du=\frac23N^2a=1$. So $N^2a=\frac32$.`]),
    part([r`Berapa kerapatan peluang untuk momentum nol, dinyatakan sebagai $\frac{|\phi(0)|^2}a$?`, r`What is the probability density for zero momentum, expressed as $\frac{|\phi(0)|^2}a$?`], '', 3 / (4 * PI), [r`Untuk $k\to0$, $\frac{\sin(ka/2)}{ka/2}\to1$, jadi $|\phi(0)|^2=\frac{N^2a^2}{2\pi}$. Dibagi $a$: $\frac{N^2a}{2\pi}=\frac3{4\pi}=0.239$.`, r`For $k\to0$, $\frac{\sin(ka/2)}{ka/2}\to1$, so $|\phi(0)|^2=\frac{N^2a^2}{2\pi}$. Divided by $a$: $\frac{N^2a}{2\pi}=\frac3{4\pi}=0.239$.`]),
    part([r`Berapa ketidakpastian posisinya, dinyatakan sebagai $\frac{\Delta x}a$?`, r`What is the uncertainty of the position, expressed as $\frac{\Delta x}a$?`], '', sqrt(0.1), [r`Karena simetri $\langle x\rangle=0$. Lalu $\frac{\langle x^2\rangle}{a^2}=2N^2a\int_0^1u^2(1-u)^2du=3\cdot\frac1{30}=\frac1{10}$, dan akarnya 0.316.`, r`By symmetry $\langle x\rangle=0$. Then $\frac{\langle x^2\rangle}{a^2}=2N^2a\int_0^1u^2(1-u)^2du=3\cdot\frac1{30}=\frac1{10}$, and its root is 0.316.`]),
    part([r`Berapa hasil kali ketidakpastiannya, dinyatakan sebagai $\frac{\Delta x\,\Delta p}\hbar$?`, r`What is the product of the uncertainties, expressed as $\frac{\Delta x\,\Delta p}\hbar$?`], '', sqrt(0.3), [r`$\psi$ real, jadi $\langle p\rangle=0$. Kemiringannya $\pm\frac Na$ di sepanjang $2a$, jadi $\langle p^2\rangle=\hbar^2\frac{N^2}{a^2}\cdot2a=\frac{2N^2a\,\hbar^2}{a^2}=\frac{3\hbar^2}{a^2}$.

Hasil kalinya $\sqrt{\frac1{10}\cdot3}=0.548$. Batas terkecilnya 0.5, jadi segitiga ini hanya 10% di atasnya.`, r`$\psi$ is real, so $\langle p\rangle=0$. Its slope is $\pm\frac Na$ along a length $2a$, so $\langle p^2\rangle=\hbar^2\frac{N^2}{a^2}\cdot2a=\frac{2N^2a\,\hbar^2}{a^2}=\frac{3\hbar^2}{a^2}$.

The product is $\sqrt{\frac1{10}\cdot3}=0.548$. The smallest possible value is 0.5, so this triangle is only 10% above it.`]),
    part([r`Fungsi $\psi$ dikalikan dengan $e^{5ix/a}$. Berapa $\langle p^2\rangle$ sekarang, dalam satuan $\frac{\hbar^2}{a^2}$?`, r`The function $\psi$ is multiplied by $e^{5ix/a}$. What is $\langle p^2\rangle$ now, in units of $\frac{\hbar^2}{a^2}$?`], '', 28, [r`Faktor $e^{iqx}$ menaikkan setiap momentum sebesar $\hbar q$, di sini $\frac{5\hbar}a$. Rata-ratanya menjadi $\langle p\rangle=\frac{5\hbar}a$, sedangkan sebarannya tetap, $(\Delta p)^2=\frac{3\hbar^2}{a^2}$. Jadi $\langle p^2\rangle=\langle p\rangle^2+(\Delta p)^2=25+3=28$.`, r`The factor $e^{iqx}$ raises every momentum by $\hbar q$, here $\frac{5\hbar}a$. The mean becomes $\langle p\rangle=\frac{5\hbar}a$, while the spread stays the same, $(\Delta p)^2=\frac{3\hbar^2}{a^2}$. So $\langle p^2\rangle=\langle p\rangle^2+(\Delta p)^2=25+3=28$.`]),
    part([r`Keadaan yang semula, tanpa faktor itu, dibiarkan bergerak bebas. Setelah waktu yang lama $\Delta x$ tumbuh sebanding dengan $t$. Dengan laju berapa, dalam satuan $\frac\hbar{ma}$?`, r`The original state, without that factor, is left to move freely. After a long time $\Delta x$ grows in proportion to $t$. At what rate, in units of $\frac\hbar{ma}$?`], '', sqrt(3), [r`Setelah lama, posisi setiap partikel ditentukan oleh kecepatannya, $x\approx\frac pmt$. Karena itu $\Delta x\to\frac{\Delta p}mt$. Dengan $\Delta p=\sqrt3\frac\hbar a$ lajunya $\sqrt3=1.732$.`, r`After a long time the position of each particle is set by its velocity, $x\approx\frac pmt$. Therefore $\Delta x\to\frac{\Delta p}mt$. With $\Delta p=\sqrt3\frac\hbar a$ the rate is $\sqrt3=1.732$.`])),

  exam('ku-x-hermitian', 'ku-hermitian', 35, ['Elektron di tiga tapak', 'An electron on three sites'],
    [r`Sebuah molekul lurus punya tiga tapak yang bisa ditempati satu elektron. Keadaannya ditulis sebagai vektor dengan tiga komponen, yaitu amplitudo untuk berada di tapak 1, 2, dan 3. Elektron itu bisa berpindah ke tapak yang bersebelahan, dan Hamiltoniannya

$$\hat H=E_0\begin{bmatrix}0&1&0\\1&0&1\\0&1&0\end{bmatrix}$$

dengan $E_0>0$ energi yang menentukan seberapa mudah ia berpindah. Pada $t=0$ elektronnya ada di tapak 1.

Bagian terakhir tentang sistem yang lain: sebuah sumur tak hingga yang tiba-tiba dilebarkan.`, r`A straight molecule has three sites that one electron can occupy. Its state is written as a vector of three components, the amplitudes for being on site 1, 2 and 3. The electron can move to a neighbouring site, and its Hamiltonian is

$$\hat H=E_0\begin{bmatrix}0&1&0\\1&0&1\\0&1&0\end{bmatrix}$$

with $E_0>0$ the energy that sets how easily it moves. At $t=0$ the electron is on site 1.

The last part concerns another system: an infinite well that is suddenly widened.`], {},
    [r`Nilai eigennya $0$ dan $\pm\sqrt2E_0$. Vektor eigennya $\frac1{\sqrt2}(1,0,-1)$ untuk 0 dan $\frac12(1,\pm\sqrt2,1)$ untuk $\pm\sqrt2E_0$.`, r`The eigenvalues are $0$ and $\pm\sqrt2E_0$. The eigenvectors are $\frac1{\sqrt2}(1,0,-1)$ for 0 and $\frac12(1,\pm\sqrt2,1)$ for $\pm\sqrt2E_0$.`],
    part([r`Energi elektron diukur pada $t=0$. Berapa peluang hasilnya $\sqrt2E_0$?`, r`The energy of the electron is measured at $t=0$. What is the probability of the result $\sqrt2E_0$?`], '', 0.25, [r`Peluangnya kuadrat modulus hasil kali dalam keadaan $(1,0,0)$ dengan vektor eigen $\frac12(1,\sqrt2,1)$. Hasil kali dalamnya $\frac12$, jadi peluangnya $\frac14$. Untuk hasil 0 peluangnya $\frac12$ dan untuk $-\sqrt2E_0$ $\frac14$, sehingga jumlahnya 1.`, r`The probability is the squared modulus of the inner product of the state $(1,0,0)$ with the eigenvector $\frac12(1,\sqrt2,1)$. The inner product is $\frac12$, so the probability is $\frac14$. For the result 0 it is $\frac12$ and for $-\sqrt2E_0$ $\frac14$, which add up to 1.`]),
    part([r`Berapa ketidakpastian energinya $\Delta E$, dalam satuan $E_0$?`, r`What is the uncertainty of its energy, $\Delta E$, in units of $E_0$?`], '', 1, [r`$\langle H\rangle$ adalah elemen pertama di diagonal, yaitu 0. $\langle H^2\rangle=\lVert\hat H\psi\rVert^2$, dan $\hat H(1,0,0)=E_0(0,1,0)$, jadi $\langle H^2\rangle=E_0^2$ dan $\Delta E=E_0$.

Periksa dengan peluangnya: $\frac14\cdot2+\frac14\cdot2+\frac12\cdot0=1$.`, r`$\langle H\rangle$ is the first element on the diagonal, which is 0. $\langle H^2\rangle=\lVert\hat H\psi\rVert^2$, and $\hat H(1,0,0)=E_0(0,1,0)$, so $\langle H^2\rangle=E_0^2$ and $\Delta E=E_0$.

Check with the probabilities: $\frac14\cdot2+\frac14\cdot2+\frac12\cdot0=1$.`]),
    part([r`Pengukuran energi itu memberi hasil 0. Segera sesudahnya posisi elektron diukur. Berapa peluang menemukannya di tapak 3?`, r`That measurement of the energy gives the result 0. Immediately afterwards the position of the electron is measured. What is the probability of finding it on site 3?`], '', 0.5, [r`Sesudah hasil 0 keadaannya menjadi vektor eigennya, $\frac1{\sqrt2}(1,0,-1)$. Amplitudo di tapak 3 adalah $-\frac1{\sqrt2}$, jadi peluangnya $\frac12$. Sebelum pengukuran peluang itu nol. Mengukur energi mengubah keadaannya.`, r`After the result 0 the state is the eigenvector, $\frac1{\sqrt2}(1,0,-1)$. The amplitude on site 3 is $-\frac1{\sqrt2}$, so the probability is $\frac12$. Before the measurement it was zero. Measuring the energy changes the state.`]),
    part([r`Sekarang tidak ada pengukuran. Kapan elektronnya untuk pertama kali pasti ada di tapak 3? Jawab dalam satuan $\frac\hbar{E_0}$.`, r`Now nothing is measured. When is the electron for the first time certain to be on site 3? Answer in units of $\frac\hbar{E_0}$.`], '', PI / sqrt(2), [r`Uraikan keadaan awalnya: $\frac1{\sqrt2}$ dari vektor untuk 0 dan $\frac12$ dari masing-masing vektor untuk $\pm\sqrt2E_0$. Beri setiap suku fasenya, lalu ambil komponen ketiga, dengan $t$ dalam $\frac\hbar{E_0}$:

$$c_3=-\frac12+\frac14e^{-i\sqrt2t}+\frac14e^{i\sqrt2t}=\frac12\left(\cos\sqrt2t-1\right)$$

Besarnya 1 untuk pertama kali kalau $\cos\sqrt2t=-1$, jadi $t=\frac\pi{\sqrt2}=2.221$. Elektronnya pindah seluruhnya dari satu ujung ke ujung lain.`, r`Expand the initial state: $\frac1{\sqrt2}$ of the vector for 0 and $\frac12$ of each of the vectors for $\pm\sqrt2E_0$. Give each term its phase and take the third component, with $t$ in $\frac\hbar{E_0}$:

$$c_3=-\frac12+\frac14e^{-i\sqrt2t}+\frac14e^{i\sqrt2t}=\frac12\left(\cos\sqrt2t-1\right)$$

Its size is 1 for the first time when $\cos\sqrt2t=-1$, so $t=\frac\pi{\sqrt2}=2.221$. The electron has moved completely from one end to the other.`]),
    part([r`Berapa peluang terbesar menemukan elektron di tapak 2 selama perpindahan itu?`, r`What is the largest probability of finding the electron on site 2 during that transfer?`], '', 0.5, [r`Komponen kedua dari uraian yang sama adalah $\frac{\sqrt2}4\left(e^{-i\sqrt2t}-e^{i\sqrt2t}\right)=-\frac i{\sqrt2}\sin\sqrt2t$. Kuadrat modulusnya $\frac12\sin^2\sqrt2t$, paling besar $\frac12$, di tengah waktu perpindahannya.`, r`The second component of the same expansion is $\frac{\sqrt2}4\left(e^{-i\sqrt2t}-e^{i\sqrt2t}\right)=-\frac i{\sqrt2}\sin\sqrt2t$. Its squared modulus is $\frac12\sin^2\sqrt2t$, at most $\frac12$, halfway through the transfer.`]),
    part([r`Sistem lain: sebuah partikel ada di keadaan dasar sumur tak hingga selebar $a$. Dinding kanannya tiba-tiba dipindahkan sehingga lebarnya menjadi $3a$. Berapa peluang menemukan partikel itu di keadaan dasar sumur yang baru?`, r`Another system: a particle is in the ground state of an infinite well of width $a$. Its right wall is suddenly moved so that the width becomes $3a$. What is the probability of finding the particle in the ground state of the new well?`], '', wide(1) ** 2, [r`Karena perubahannya mendadak, $\psi$ tidak sempat berubah: tetap $\sqrt{\frac2a}\sin\frac{\pi x}a$ untuk $0<x<a$ dan nol di sisanya. Keadaan dasar yang baru $\sqrt{\frac2{3a}}\sin\frac{\pi x}{3a}$. Hasil kali dalamnya

$$c_1=\frac2{\sqrt3a}\int_0^a\sin\frac{\pi x}a\sin\frac{\pi x}{3a}\,dx$$

Dengan $\sin A\sin B=\frac12[\cos(A-B)-\cos(A+B)]$ integral itu memberi $c_1=\frac1{\sqrt3\pi}\left(\frac{\sin120°}{2/3}-\frac{\sin240°}{4/3}\right)=0.358$. Kuadratnya 0.128.`, r`As the change is sudden, $\psi$ has no time to change: it is still $\sqrt{\frac2a}\sin\frac{\pi x}a$ for $0<x<a$ and zero elsewhere. The new ground state is $\sqrt{\frac2{3a}}\sin\frac{\pi x}{3a}$. The inner product is

$$c_1=\frac2{\sqrt3a}\int_0^a\sin\frac{\pi x}a\sin\frac{\pi x}{3a}\,dx$$

With $\sin A\sin B=\frac12[\cos(A-B)-\cos(A+B)]$ this integral gives $c_1=\frac1{\sqrt3\pi}\left(\frac{\sin120°}{2/3}-\frac{\sin240°}{4/3}\right)=0.358$. Its square is 0.128.`])),

  exam('ku-x-ketidakpastian', 'ku-ketidakpastian', 30, ['Menaksir tanpa menyelesaikan', 'Estimating without solving'],
    [r`Prinsip ketidakpastian sering cukup untuk menaksir besar sebuah sistem kuantum tanpa menyelesaikan persamaan Schrödinger.

**Bagian (a) sampai (c).** Sebuah neutron dengan massa $m=1.675\times10^{-27}$ kg berada di atas cermin datar yang memantulkannya dengan sempurna. Gravitasi, $g=9.81$ m/s², menariknya ke bawah. Kalau neutron itu tinggal di dalam ketinggian $z$, momentumnya sekitar $\frac\hbar z$, sehingga energinya kira-kira

$$E(z)=\frac{\hbar^2}{2mz^2}+mgz$$

Taksir keadaan dasarnya dengan mencari nilai terkecil fungsi ini.

**Bagian (d) sampai (f)** berdiri sendiri, dan setiap bagian membawa datanya sendiri.`, r`The uncertainty principle is often enough to estimate the size of a quantum system without solving Schrödinger's equation.

**Parts (a) to (c).** A neutron of mass $m=1.675\times10^{-27}$ kg is above a flat mirror that reflects it perfectly. Gravity, $g=9.81$ m/s², pulls it down. If the neutron stays within a height $z$, its momentum is about $\frac\hbar z$, so its energy is roughly

$$E(z)=\frac{\hbar^2}{2mz^2}+mgz$$

Estimate its ground state by finding the smallest value of this function.

**Parts (d) to (f)** stand alone, and each brings its own data.`], {},
    [r`Di titik terendah turunannya nol: $\frac{\hbar^2}{mz^3}=mg$.`, r`At the lowest point the derivative is zero: $\frac{\hbar^2}{mz^3}=mg$.`],
    part([r`Berapa ketinggian khas $z$ neutron itu, dalam µm?`, r`What is the typical height $z$ of the neutron, in µm?`], '', drop * 1e6, [r`$E'(z)=-\frac{\hbar^2}{mz^3}+mg=0$ memberi $z=\left(\frac{\hbar^2}{m^2g}\right)^{1/3}=7.39$ µm. Ukuran ini lebih besar daripada banyak bakteri, jadi efek kuantumnya bisa diamati dengan alat mekanis.`, r`$E'(z)=-\frac{\hbar^2}{mz^3}+mg=0$ gives $z=\left(\frac{\hbar^2}{m^2g}\right)^{1/3}=7.39$ µm. This is larger than many bacteria, so the quantum effect can be observed with a mechanical device.`]),
    part([r`Berapa taksiran energinya, dalam peV ($10^{-12}$ eV)?`, r`What is the estimated energy, in peV ($10^{-12}$ eV)?`], '', 1.5 * MN * 9.81 * drop / eV * 1e12, [r`Di titik terendah $\frac{\hbar^2}{mz^2}=mgz$, jadi suku kinetiknya $\frac12mgz$ dan $E=\frac32mgz=1.14$ peV. Penyelesaian tepat memberi 1.41 peV, jadi taksirannya meleset 20%.`, r`At the lowest point $\frac{\hbar^2}{mz^2}=mgz$, so the kinetic term is $\frac12mgz$ and $E=\frac32mgz=1.14$ peV. The exact solution gives 1.41 peV, so the estimate is off by 20%.`]),
    part([r`Neutronnya diganti atom yang 87 kali lebih berat. Berapa kali lebih kecil ketinggian khasnya?`, r`The neutron is replaced by an atom 87 times heavier. By what factor is its typical height smaller?`], '', 87 ** (2 / 3), [r`Dari rumus bagian pertama $z\propto m^{-2/3}$, jadi faktornya $87^{2/3}=19.6$.`, r`From the formula of the first part $z\propto m^{-2/3}$, so the factor is $87^{2/3}=19.6$.`]),
    part([r`Sebuah atom yang tereksitasi meluruh dengan umur rata-rata $\tau=1.60$ ns. Energi cahayanya tersebar dengan lebar $\Gamma=\frac\hbar\tau$. Berapa lebar garisnya sebagai frekuensi, $\frac\Gamma h$?`, r`An excited atom decays with a mean lifetime $\tau=1.60$ ns. The energy of its light is spread with the width $\Gamma=\frac\hbar\tau$. What is the width of the line as a frequency, $\frac\Gamma h$?`], 'Hz', 1 / (2 * PI * 1.6e-9), [r`$\frac\Gamma h=\frac\hbar{h\tau}=\frac1{2\pi\tau}=\frac1{2\pi\cdot1.6\times10^{-9}}=99.5$ MHz.`, r`$\frac\Gamma h=\frac\hbar{h\tau}=\frac1{2\pi\tau}=\frac1{2\pi\cdot1.6\times10^{-9}}=99.5$ MHz.`]),
    part([r`Sebuah partikel di garis punya $\psi=Nx\,e^{-x^2/4\sigma^2}$, dengan $\sigma$ sebuah panjang. Berapa $\frac{\Delta x\,\Delta p}\hbar$?`, r`A particle on a line has $\psi=Nx\,e^{-x^2/4\sigma^2}$, with $\sigma$ a length. What is $\frac{\Delta x\,\Delta p}\hbar$?`], '', 1.5, [r`Karena simetri $\langle x\rangle=\langle p\rangle=0$. Dengan rata-rata Gauss $\langle x^2\rangle_G=\sigma^2$ dan $\langle x^4\rangle_G=3\sigma^4$ diperoleh $\langle x^2\rangle=\frac{\langle x^4\rangle_G}{\langle x^2\rangle_G}=3\sigma^2$.

Untuk momentum, $\psi'=N\left(1-\frac{x^2}{2\sigma^2}\right)e^{-x^2/4\sigma^2}$, jadi $\langle p^2\rangle=\hbar^2\,\frac{1-1+\frac34}{\sigma^2}=\frac{3\hbar^2}{4\sigma^2}$. Hasil kalinya $\sqrt{3\cdot\frac34}=\frac32$. Ini keadaan pertama di atas keadaan dasar osilator harmonik.`, r`By symmetry $\langle x\rangle=\langle p\rangle=0$. With the Gaussian means $\langle x^2\rangle_G=\sigma^2$ and $\langle x^4\rangle_G=3\sigma^4$ we get $\langle x^2\rangle=\frac{\langle x^4\rangle_G}{\langle x^2\rangle_G}=3\sigma^2$.

For the momentum, $\psi'=N\left(1-\frac{x^2}{2\sigma^2}\right)e^{-x^2/4\sigma^2}$, so $\langle p^2\rangle=\hbar^2\,\frac{1-1+\frac34}{\sigma^2}=\frac{3\hbar^2}{4\sigma^2}$. The product is $\sqrt{3\cdot\frac34}=\frac32$. This is the first state above the ground state of a harmonic oscillator.`]),
    part([r`Sebuah pulsa laser berbentuk Gauss dengan panjang gelombang tengah 800 nm punya $\Delta t=2.00$ fs, yaitu simpangan baku $|E(t)|^2$ dengan $E$ medan listriknya. Berapa simpangan baku terkecil yang mungkin untuk panjang gelombangnya, dalam nm?`, r`A Gaussian laser pulse with central wavelength 800 nm has $\Delta t=2.00$ fs, the standard deviation of $|E(t)|^2$ with $E$ its electric field. What is the smallest possible standard deviation of its wavelength, in nm?`], '', 800 ** 2 / (2 * PI * 299.792458 * 4), [r`Waktu dan frekuensi sudut berhubungan lewat transformasi Fourier, sama seperti $x$ dan $k$. Jadi $\Delta t\,\Delta\omega\ge\frac12$, dan $\Delta\omega\ge\frac1{2\cdot2}=0.25$ rad/fs.

Dari $\omega=\frac{2\pi c}\lambda$ perubahan kecilnya $\Delta\lambda=\frac{\lambda^2}{2\pi c}\Delta\omega$. Dengan $c=299.8$ nm/fs: $\frac{800^2}{2\pi\cdot299.8}\cdot0.25=85$ nm. Pulsa sesingkat ini mengandung banyak warna.`, r`Time and angular frequency are related by a Fourier transform, just like $x$ and $k$. So $\Delta t\,\Delta\omega\ge\frac12$, and $\Delta\omega\ge\frac1{2\cdot2}=0.25$ rad/fs.

From $\omega=\frac{2\pi c}\lambda$ a small change is $\Delta\lambda=\frac{\lambda^2}{2\pi c}\Delta\omega$. With $c=299.8$ nm/fs: $\frac{800^2}{2\pi\cdot299.8}\cdot0.25=85$ nm. A pulse this short contains many colours.`])),

  exam('ku-x-stasioner', 'ku-stasioner', 30, ['Superposisi di kotak', 'A superposition in a box'],
    [r`Sebuah elektron terkurung di sumur tak hingga dengan lebar $a=1.00$ nm, dari $x=0$ sampai $x=a$. Keadaan energinya $\psi_n=\sqrt{\frac2a}\sin\frac{n\pi x}a$ dengan energi $E_n=n^2E_1$, dan $E_1=0.376$ eV.

Pada $t=0$ elektronnya berada dalam superposisi

$$\Psi=\frac1{\sqrt5}\left(\psi_1+2\psi_3\right)$$

dan sesudah itu ia tidak diganggu.`, r`An electron is confined in an infinite well of width $a=1.00$ nm, from $x=0$ to $x=a$. Its energy states are $\psi_n=\sqrt{\frac2a}\sin\frac{n\pi x}a$ with energies $E_n=n^2E_1$, and $E_1=0.376$ eV.

At $t=0$ the electron is in the superposition

$$\Psi=\frac1{\sqrt5}\left(\psi_1+2\psi_3\right)$$

and afterwards it is left alone.`], {},
    [r`Setiap suku mendapat fase $e^{-iE_nt/\hbar}$. Di tengah kotak $\psi_1=\sqrt{\frac2a}$ dan $\psi_3=-\sqrt{\frac2a}$.`, r`Each term acquires the phase $e^{-iE_nt/\hbar}$. In the middle of the box $\psi_1=\sqrt{\frac2a}$ and $\psi_3=-\sqrt{\frac2a}$.`],
    part([r`Berapa rata-rata energinya, dinyatakan sebagai $\frac{\langle E\rangle}{E_1}$?`, r`What is its mean energy, expressed as $\frac{\langle E\rangle}{E_1}$?`], '', 7.4, [r`Peluang mendapat $E_1$ adalah $\frac15$ dan peluang mendapat $E_3=9E_1$ adalah $\frac45$. Rata-ratanya $\frac{1+4\cdot9}5=7.4$. Satu pengukuran hanya bisa memberi 1 atau 9, tidak pernah 7.4.`, r`The probability of $E_1$ is $\frac15$ and that of $E_3=9E_1$ is $\frac45$. The mean is $\frac{1+4\cdot9}5=7.4$. A single measurement can only give 1 or 9, never 7.4.`]),
    part([r`Berapa ketidakpastian energinya, dinyatakan sebagai $\frac{\Delta E}{E_1}$?`, r`What is the uncertainty of its energy, expressed as $\frac{\Delta E}{E_1}$?`], '', 3.2, [r`$\frac{\langle E^2\rangle}{E_1^2}=\frac{1+4\cdot81}5=65$. Lalu $\frac{\Delta E}{E_1}=\sqrt{65-7.4^2}=\sqrt{10.24}=3.2$.`, r`$\frac{\langle E^2\rangle}{E_1^2}=\frac{1+4\cdot81}5=65$. Then $\frac{\Delta E}{E_1}=\sqrt{65-7.4^2}=\sqrt{10.24}=3.2$.`]),
    part([r`Dengan periode berapa $|\Psi(x,t)|^2$ berulang?`, r`With what period does $|\Psi(x,t)|^2$ repeat?`], 's', 2 * PI * HB / (8 * C * PI * PI) * 1e-15, [r`Yang bisa dilihat hanya beda fase kedua suku, $\frac{(E_3-E_1)t}\hbar$. Beda itu bertambah $2\pi$ setelah $T=\frac h{E_3-E_1}=\frac h{8E_1}=\frac{4.136\text{ eV fs}}{3.008\text{ eV}}=1.375$ fs.`, r`Only the phase difference of the two terms can be seen, $\frac{(E_3-E_1)t}\hbar$. It grows by $2\pi$ after $T=\frac h{E_3-E_1}=\frac h{8E_1}=\frac{4.136\text{ eV fs}}{3.008\text{ eV}}=1.375$ fs.`]),
    part([r`Berapa $a|\Psi|^2$ di tengah kotak pada $t=0$?`, r`What is $a|\Psi|^2$ in the middle of the box at $t=0$?`], '', 0.4, [r`$\Psi=\frac1{\sqrt5}\sqrt{\frac2a}(1-2)$, jadi $a|\Psi|^2=\frac25\cdot1=0.4$. Kedua suku berlawanan tanda di sana.`, r`$\Psi=\frac1{\sqrt5}\sqrt{\frac2a}(1-2)$, so $a|\Psi|^2=\frac25\cdot1=0.4$. The two terms have opposite signs there.`]),
    part([r`Berapa nilainya setengah periode kemudian?`, r`What is it half a period later?`], '', 3.6, [r`Setelah setengah periode beda fasenya $\pi$, jadi tanda relatifnya berbalik: $\frac25(1+2)^2=3.6$, sembilan kali lebih besar.

Kedua keadaan simetris terhadap tengah kotak, jadi $\langle x\rangle$ tetap di tengah. Yang bergerak adalah bentuknya: peluangnya bergantian berkumpul di tengah dan menyebar.`, r`After half a period the phase difference is $\pi$, so the relative sign has flipped: $\frac25(1+2)^2=3.6$, nine times larger.

Both states are symmetric about the middle of the box, so $\langle x\rangle$ stays in the middle. What moves is the shape: the probability gathers in the middle and spreads out in turn.`]),
    part([r`Pada saat $t$ peluang menemukan elektron itu masih dalam keadaan awalnya adalah $|\langle\Psi(0),\Psi(t)\rangle|^2$. Berapa nilai terkecilnya?`, r`At time $t$ the probability of finding the electron still in its initial state is $|\langle\Psi(0),\Psi(t)\rangle|^2$. What is its smallest value?`], '', 0.36, [r`Karena $\psi_1$ dan $\psi_3$ ortogonal, hasil kali dalamnya $\frac15e^{-iE_1t/\hbar}+\frac45e^{-iE_3t/\hbar}$. Modulusnya paling kecil kalau kedua suku berlawanan fase: $\frac45-\frac15=\frac35$. Kuadratnya 0.36, jadi elektronnya tidak pernah sepenuhnya meninggalkan keadaan awalnya.`, r`As $\psi_1$ and $\psi_3$ are orthogonal, the inner product is $\frac15e^{-iE_1t/\hbar}+\frac45e^{-iE_3t/\hbar}$. Its modulus is smallest when the two terms are in opposite phase: $\frac45-\frac15=\frac35$. The square is 0.36, so the electron never leaves its initial state completely.`])),
];

const BOUND = [
  exam('ku-x-sumur', 'ku-sumur', 40, ['Merancang sumur kuantum', 'Designing a quantum well'],
    [r`Sebuah lapisan semikonduktor yang tipis mengurung elektron seperti sebuah sumur. Modelnya sumur berhingga: potensialnya nol di dalam lapisan setebal 0.800 nm dan $V_0=3.00$ eV di luar. Energi dihitung dari **dasar** sumur, jadi elektron terikat kalau $E<3.00$ eV. Untuk elektron di sini $\frac{\hbar^2}{2m}=0.0381$ eV nm².

Karena sumurnya simetris, setiap keadaan terikat berupa fungsi genap atau fungsi ganjil terhadap tengah sumur. Pakai setengah lebar $b=0.400$ nm dan bilangan tanpa satuan $z=kb$, dengan $k$ bilangan gelombang di dalam sumur, $E=\frac{\hbar^2k^2}{2m}$.

Persamaan untuk $z$ tidak punya penyelesaian dalam rumus tertutup. Selesaikan secara numerik, misalnya dengan membagi dua selang berulang kali.`, r`A thin layer of semiconductor confines an electron like a well. The model is a finite well: the potential is zero inside the layer, which is 0.800 nm thick, and $V_0=3.00$ eV outside. Energies are counted from the **bottom** of the well, so the electron is bound when $E<3.00$ eV. For the electron here $\frac{\hbar^2}{2m}=0.0381$ eV nm².

As the well is symmetric, every bound state is either an even or an odd function about the middle of the well. Use the half width $b=0.400$ nm and the dimensionless number $z=kb$, with $k$ the wavenumber inside the well, $E=\frac{\hbar^2k^2}{2m}$.

The equations for $z$ have no solution in closed form. Solve them numerically, for example by halving an interval again and again.`], {},
    [r`Tulis $z_0=b\sqrt{\frac{V_0}{\hbar^2/2m}}=0.4\sqrt{\frac{3}{0.0381}}=3.549$. Keadaan genap: $z\tan z=\sqrt{z_0^2-z^2}$. Keadaan ganjil: $-z\cot z=\sqrt{z_0^2-z^2}$. Energinya $E=0.0381\frac{z^2}{0.16}$ eV.`, r`Write $z_0=b\sqrt{\frac{V_0}{\hbar^2/2m}}=0.4\sqrt{\frac{3}{0.0381}}=3.549$. Even states: $z\tan z=\sqrt{z_0^2-z^2}$. Odd states: $-z\cot z=\sqrt{z_0^2-z^2}$. The energy is $E=0.0381\frac{z^2}{0.16}$ eV.`],
    part([r`Berapa jumlah keadaan terikat di sumur itu?`, r`How many bound states does the well have?`], '', 3, [r`Kedua persamaan itu berasal dari syarat bahwa $\psi$ dan $\psi'$ bersambung di tepi. Kalau digambar, sisi kanannya seperempat lingkaran berjari-jari $z_0$, dan sisi kirinya cabang-cabang kurva yang mulai di $z=0,\frac\pi2,\pi,\dots$ Setiap cabang yang mulai sebelum $z_0$ memotong lingkaran tepat sekali.

Jadi jumlahnya $\lceil\frac{z_0}{\pi/2}\rceil=\lceil\frac{3.549}{1.571}\rceil=\lceil2.26\rceil=3$.`, r`The two equations come from the condition that $\psi$ and $\psi'$ are continuous at the edge. In a drawing the right side is a quarter circle of radius $z_0$, and the left side consists of branches starting at $z=0,\frac\pi2,\pi,\dots$ Each branch that starts before $z_0$ crosses the circle exactly once.

So the number is $\lceil\frac{z_0}{\pi/2}\rceil=\lceil\frac{3.549}{1.571}\rceil=\lceil2.26\rceil=3$.`], 0),
    part([r`Berapa energi keadaan terendah, $E_1$, dalam eV?`, r`What is the energy of the lowest state, $E_1$, in eV?`], '', WELL[0], [r`Keadaan terendah genap, dengan $z$ antara 0 dan $\frac\pi2$. Penyelesaian numerik $z\tan z=\sqrt{12.60-z^2}$ memberi $z=1.220$, jadi $E_1=0.0381\cdot\frac{1.220^2}{0.16}=0.354$ eV.

Sumur tak hingga dengan lebar yang sama akan memberi 0.588 eV. Di sumur berhingga gelombangnya bocor ke luar, jadi ia lebih lebar dan energinya lebih rendah.`, r`The lowest state is even, with $z$ between 0 and $\frac\pi2$. Solving $z\tan z=\sqrt{12.60-z^2}$ numerically gives $z=1.220$, so $E_1=0.0381\cdot\frac{1.220^2}{0.16}=0.354$ eV.

An infinite well of the same width would give 0.588 eV. In the finite well the wave leaks out, so it is wider and its energy is lower.`]),
    part([r`Berapa energi keadaan ketiga, $E_3$, dalam eV?`, r`What is the energy of the third state, $E_3$, in eV?`], '', WELL[2], [r`Keadaan ketiga genap lagi, dengan $z$ antara $\pi$ dan $z_0$. Persamaan yang sama memberi $z=3.416$ dan $E_3=2.78$ eV. Elektron di sini hampir lepas: ia hanya kurang 0.22 eV untuk keluar.`, r`The third state is even again, with $z$ between $\pi$ and $z_0$. The same equation gives $z=3.416$ and $E_3=2.78$ eV. The electron is barely bound here: it lacks only 0.22 eV to get out.`]),
    part([r`Elektron di keadaan terendah menyerap satu foton dan naik ke keadaan kedua. Berapa panjang gelombang cahayanya, dalam nm?`, r`An electron in the lowest state absorbs one photon and rises to the second state. What is the wavelength of the light, in nm?`], '', HC / (WELL[1] - WELL[0]), [r`Keadaan kedua ganjil: $-z\cot z=\sqrt{12.60-z^2}$ memberi $z=2.399$ dan $E_2=1.371$ eV. Energi foton sama dengan selisihnya, $1.371-0.354=1.016$ eV, jadi $\lambda=\frac{hc}{E_2-E_1}=\frac{1239.8}{1.016}=1220$ nm, inframerah. Mengubah tebal lapisan mengubah panjang gelombang ini.`, r`The second state is odd: $-z\cot z=\sqrt{12.60-z^2}$ gives $z=2.399$ and $E_2=1.371$ eV. The photon energy equals the difference, $1.371-0.354=1.016$ eV, so $\lambda=\frac{hc}{E_2-E_1}=\frac{1239.8}{1.016}=1220$ nm, in the infrared. Changing the thickness of the layer changes this wavelength.`]),
    part([r`Di luar sumur $\psi$ meluruh seperti $e^{-\kappa|x|}$. Berapa panjang bocornya $\frac1\kappa$ untuk keadaan ketiga, dalam nm?`, r`Outside the well $\psi$ decays like $e^{-\kappa|x|}$. What is the leakage length $\frac1\kappa$ of the third state, in nm?`], '', sqrt(C / (3 - WELL[2])), [r`Di luar berlaku $\frac{\hbar^2\kappa^2}{2m}=V_0-E$, jadi $\frac1\kappa=\sqrt{\frac{\hbar^2/2m}{V_0-E_3}}=\sqrt{\frac{0.0381}{3-2.779}}=0.415$ nm. Itu lebih dari separuh lebar sumurnya.`, r`Outside, $\frac{\hbar^2\kappa^2}{2m}=V_0-E$, so $\frac1\kappa=\sqrt{\frac{\hbar^2/2m}{V_0-E_3}}=\sqrt{\frac{0.0381}{3-2.779}}=0.415$ nm. That is more than half the width of the well.`]),
    part([r`Kedalaman sumur tetap 3.00 eV, tetapi sumurnya boleh dilebarkan. Berapa lebar terkecil supaya muncul keadaan terikat keempat, dalam nm?`, r`The depth of the well stays 3.00 eV, but the well may be widened. What is the smallest width at which a fourth bound state appears, in nm?`], '', 3 * PI / sqrt(3 / C), [r`Cabang keempat mulai di $z=\frac{3\pi}2$, jadi keadaan keempat muncul ketika $z_0=\frac{3\pi}2$. Karena $z_0=\frac w2\sqrt{\frac{V_0}{\hbar^2/2m}}$ dengan $w$ lebarnya, $w=\frac{3\pi}{\sqrt{3/0.0381}}=1.062$ nm.`, r`The fourth branch starts at $z=\frac{3\pi}2$, so the fourth state appears when $z_0=\frac{3\pi}2$. As $z_0=\frac w2\sqrt{\frac{V_0}{\hbar^2/2m}}$ with $w$ the width, $w=\frac{3\pi}{\sqrt{3/0.0381}}=1.062$ nm.`])),

  exam('ku-x-delta', 'ku-delta', 35, ['Molekul dari dua delta', 'A molecule from two deltas'],
    [r`Potensial delta $V(x)=-\alpha\,\delta(x)$ adalah model untuk sumur yang sangat sempit dan sangat dalam. Besaran $\alpha>0$ disebut kekuatannya. Satu delta mengikat elektron dalam tepat satu keadaan, yaitu $\psi=\sqrt{\kappa_0}\,e^{-\kappa_0|x|}$.

Dalam soal ini satu delta dianggap sebagai satu "atom", dan energi ikat elektronnya 1.00 eV. Kemudian delta kembarannya ditaruh sejauh $d=0.500$ nm. Kedua delta bersama-sama menjadi model sebuah molekul, dengan satu elektron yang dimiliki bersama.

Energi ikat berarti $|E|$, energi yang diperlukan untuk melepaskan elektron. Untuk elektron $\frac{\hbar^2}{2m}=0.0381$ eV nm².`, r`The delta potential $V(x)=-\alpha\,\delta(x)$ is a model for a very narrow and very deep well. The quantity $\alpha>0$ is called its strength. One delta binds an electron in exactly one state, $\psi=\sqrt{\kappa_0}\,e^{-\kappa_0|x|}$.

In this problem one delta is regarded as one "atom", and the binding energy of its electron is 1.00 eV. Then a twin delta is placed $d=0.500$ nm away. The two deltas together are a model of a molecule, with one electron shared between them.

The binding energy is $|E|$, the energy needed to release the electron. For an electron $\frac{\hbar^2}{2m}=0.0381$ eV nm².`], {},
    [r`Untuk satu delta $\kappa_0=\sqrt{\frac{1}{0.0381}}=5.123$ nm⁻¹. Untuk dua delta $\kappa=\kappa_0(1\pm e^{-\kappa d})$, dengan tanda tambah untuk keadaan genap dan tanda kurang untuk keadaan ganjil. Masukkan tebakan di kanan berulang kali; hasilnya cepat mendekati satu nilai.`, r`For one delta $\kappa_0=\sqrt{\frac{1}{0.0381}}=5.123$ nm⁻¹. For two deltas $\kappa=\kappa_0(1\pm e^{-\kappa d})$, with the plus sign for the even state and the minus sign for the odd one. Insert a guess on the right repeatedly; the result quickly approaches one value.`],
    part([r`Berapa kekuatan $\alpha$ satu delta, dalam eV nm?`, r`What is the strength $\alpha$ of one delta, in eV nm?`], '', alpha, [r`Di titik delta kemiringan $\psi$ melompat: $\psi'(0^+)-\psi'(0^-)=-\frac{2m\alpha}{\hbar^2}\psi(0)$. Untuk $e^{-\kappa_0|x|}$ lompatannya $-2\kappa_0$, jadi $\kappa_0=\frac{m\alpha}{\hbar^2}$ dan $|E|=\frac{\hbar^2\kappa_0^2}{2m}=\frac{\alpha^2}{4(\hbar^2/2m)}$.

Dengan $|E|=1$ eV: $\alpha=2\sqrt{0.0381}=0.390$ eV nm.`, r`At the delta the slope of $\psi$ jumps: $\psi'(0^+)-\psi'(0^-)=-\frac{2m\alpha}{\hbar^2}\psi(0)$. For $e^{-\kappa_0|x|}$ the jump is $-2\kappa_0$, so $\kappa_0=\frac{m\alpha}{\hbar^2}$ and $|E|=\frac{\hbar^2\kappa_0^2}{2m}=\frac{\alpha^2}{4(\hbar^2/2m)}$.

With $|E|=1$ eV: $\alpha=2\sqrt{0.0381}=0.390$ eV nm.`]),
    part([r`Untuk satu delta, berapa peluang menemukan elektron dalam jarak $\frac1{\kappa_0}$ darinya?`, r`For one delta, what is the probability of finding the electron within a distance $\frac1{\kappa_0}$ of it?`], '', 1 - exp(-2), [r`Kerapatan peluangnya $\kappa_0e^{-2\kappa_0|x|}$. Kedua sisinya sama, jadi $2\kappa_0\int_0^{1/\kappa_0}e^{-2\kappa_0x}dx=1-e^{-2}=0.865$.`, r`The probability density is $\kappa_0e^{-2\kappa_0|x|}$. The two sides are equal, so $2\kappa_0\int_0^{1/\kappa_0}e^{-2\kappa_0x}dx=1-e^{-2}=0.865$.`]),
    part([r`Berapa energi ikat keadaan genap molekul itu, dalam eV?`, r`What is the binding energy of the molecule's even state, in eV?`], '', C * kp * kp, [r`Di luar kedua delta $\psi$ meluruh, dan di antaranya $\psi\propto\cosh\kappa x$ dengan $x$ dihitung dari tengah. Syarat lompatan di delta memberi $\kappa=\kappa_0(1+e^{-\kappa d})$.

Mulai dari $\kappa=5.123$, substitusi berulang menuju $\kappa_+=5.458$ nm⁻¹. Energi ikatnya $0.0381\cdot5.458^2=1.135$ eV, lebih besar daripada satu delta. Elektron menjadi lebih terikat kalau dimiliki bersama, dan itulah yang mengikat molekulnya.`, r`Outside the two deltas $\psi$ decays, and between them $\psi\propto\cosh\kappa x$ with $x$ counted from the middle. The jump condition at a delta gives $\kappa=\kappa_0(1+e^{-\kappa d})$.

Starting from $\kappa=5.123$, repeated substitution leads to $\kappa_+=5.458$ nm⁻¹. The binding energy is $0.0381\cdot5.458^2=1.135$ eV, more than for one delta. The electron is bound more strongly when it is shared, and this is what holds the molecule together.`]),
    part([r`Berapa energi ikat keadaan ganjilnya, dalam eV?`, r`What is the binding energy of the odd state, in eV?`], '', C * km * km, [r`Di antara kedua delta sekarang $\psi\propto\sinh\kappa x$, dan syaratnya $\kappa=\kappa_0(1-e^{-\kappa d})$. Penyelesaiannya $\kappa_-=4.613$ nm⁻¹, jadi energi ikatnya $0.0381\cdot4.613^2=0.811$ eV, lebih kecil daripada satu delta. Dalam kimia keadaan seperti ini disebut orbital antiikatan, karena elektron di sana melemahkan ikatannya.`, r`Between the deltas we now have $\psi\propto\sinh\kappa x$, and the condition is $\kappa=\kappa_0(1-e^{-\kappa d})$. Its solution is $\kappa_-=4.613$ nm⁻¹, so the binding energy is $0.0381\cdot4.613^2=0.811$ eV, less than for one delta. In chemistry such a state is called an antibonding orbital, because an electron in it weakens the bond.`]),
    part([r`Elektronnya ditaruh di dekat delta kiri. Setelah berapa lama ia berada di dekat delta kanan?`, r`The electron is placed near the left delta. After how long is it near the right delta?`], 's', PI * HB / (C * (kp * kp - km * km)) * 1e-15, [r`Keadaan "di kiri" kira-kira $\frac{1}{\sqrt2}(\psi_+-\psi_-)$, karena di kanan kedua fungsi itu saling meniadakan. Keadaan "di kanan" $\frac1{\sqrt2}(\psi_++\psi_-)$.

Beda fase kedua suku tumbuh sebagai $\frac{\Delta E\,t}\hbar$ dengan $\Delta E=1.135-0.811=0.324$ eV. Tanda relatifnya berbalik ketika beda itu $\pi$: $t=\frac{h}{2\Delta E}=\frac{4.136}{2\cdot0.324}=6.38$ fs.`, r`The state "on the left" is about $\frac{1}{\sqrt2}(\psi_+-\psi_-)$, because on the right these two functions cancel. The state "on the right" is $\frac1{\sqrt2}(\psi_++\psi_-)$.

The phase difference of the two terms grows as $\frac{\Delta E\,t}\hbar$ with $\Delta E=1.135-0.811=0.324$ eV. The relative sign has flipped when it reaches $\pi$: $t=\frac{h}{2\Delta E}=\frac{4.136}{2\cdot0.324}=6.38$ fs.`]),
    part([r`Kedua delta didekatkan. Di bawah jarak $d$ berapa keadaan ganjilnya tidak ada lagi, dalam nm?`, r`The two deltas are brought closer. Below which distance $d$ does the odd state no longer exist, in nm?`], '', 1 / k0, [r`Persamaan $\kappa=\kappa_0(1-e^{-\kappa d})$ selalu punya penyelesaian $\kappa=0$, yang bukan keadaan terikat. Sisi kanannya mulai dengan kemiringan $\kappa_0d$ dan kemudian melengkung ke bawah. Ia hanya memotong garis $\kappa$ sekali lagi kalau $\kappa_0d>1$.

Jadi batasnya $d=\frac1{\kappa_0}=\frac{1}{5.123}=0.195$ nm.`, r`The equation $\kappa=\kappa_0(1-e^{-\kappa d})$ always has the solution $\kappa=0$, which is not a bound state. Its right side starts with slope $\kappa_0d$ and then bends down. It crosses the line $\kappa$ once more only when $\kappa_0d>1$.

So the limit is $d=\frac1{\kappa_0}=\frac{1}{5.123}=0.195$ nm.`])),

  exam('ku-x-osilator', 'ku-osilator', 35, ['Dari molekul ke qubit', 'From molecule to qubit'],
    [r`Osilator harmonik muncul di banyak sistem. Energinya selalu $\left(n+\frac12\right)\hbar\omega$ dengan $n=0,1,2,\dots$, dan $n$ disebut jumlah kuanta.

**Bagian (a) dan (b).** Kedua atom molekul karbon monoksida, CO, bergetar seperti dua massa pada sebuah pegas. Molekul itu menyerap foton berenergi 0.2657 eV, yang menaikkan getarannya satu tingkat. Massa atomnya 12.000 u dan 15.995 u, dengan $1\text{ u}=1.6605\times10^{-27}$ kg.

**Bagian (c) dan (d).** Sebuah osilator umum dengan massa $m$ dan frekuensi sudut $\omega$.

**Bagian (e) dan (f).** Sebuah rangkaian superkonduktor dengan induktor $L=20.0$ nH dan kapasitor $C=60.0$ fF, seperti yang dipakai dalam komputer kuantum. Muatannya bergetar, dan rangkaian itu juga osilator harmonik dengan $\omega=\frac1{\sqrt{LC}}$.`, r`The harmonic oscillator appears in many systems. Its energy is always $\left(n+\frac12\right)\hbar\omega$ with $n=0,1,2,\dots$, and $n$ is called the number of quanta.

**Parts (a) and (b).** The two atoms of the carbon monoxide molecule, CO, vibrate like two masses on a spring. The molecule absorbs photons of energy 0.2657 eV, which raise its vibration by one level. The atomic masses are 12.000 u and 15.995 u, with $1\text{ u}=1.6605\times10^{-27}$ kg.

**Parts (c) and (d).** A general oscillator with mass $m$ and angular frequency $\omega$.

**Parts (e) and (f).** A superconducting circuit with an inductor $L=20.0$ nH and a capacitor $C=60.0$ fF, like those used in quantum computers. Its charge oscillates, and the circuit too is a harmonic oscillator, with $\omega=\frac1{\sqrt{LC}}$.`], {},
    [r`Untuk dua massa pakai massa tereduksi $\mu=\frac{m_1m_2}{m_1+m_2}$. Posisinya $\hat x=\sqrt{\frac{\hbar}{2m\omega}}(\hat a+\hat a^\dagger)$. Untuk pangkat empat: $\langle x^4\rangle=\lVert\hat x^2\psi\rVert^2$.`, r`For two masses use the reduced mass $\mu=\frac{m_1m_2}{m_1+m_2}$. The position is $\hat x=\sqrt{\frac{\hbar}{2m\omega}}(\hat a+\hat a^\dagger)$. For the fourth power: $\langle x^4\rangle=\lVert\hat x^2\psi\rVert^2$.`],
    part([r`Berapa kekakuan ikatan CO, yaitu tetapan pegasnya $k$, dalam N/m?`, r`What is the stiffness of the CO bond, that is its spring constant $k$, in N/m?`], '', muCO * wCO ** 2, [r`Dari energi foton $\omega=\frac{0.2657\text{ eV}}\hbar=4.037\times10^{14}$ rad/s. Massa tereduksinya $\mu=\frac{12.000\cdot15.995}{27.995}=6.856$ u.

Karena $\omega=\sqrt{\frac k\mu}$, $k=\mu\omega^2=1855$ N/m. Ini kira-kira empat kali kekakuan HCl, sesuai dengan ikatan rangkap tiga di CO.`, r`From the photon energy $\omega=\frac{0.2657\text{ eV}}\hbar=4.037\times10^{14}$ rad/s. The reduced mass is $\mu=\frac{12.000\cdot15.995}{27.995}=6.856$ u.

As $\omega=\sqrt{\frac k\mu}$, $k=\mu\omega^2=1855$ N/m. This is about four times the stiffness of HCl, in keeping with the triple bond of CO.`]),
    part([r`Berapa simpangan baku panjang ikatan itu, $\Delta x$, di keadaan dasar, dalam pm?`, r`What is the standard deviation $\Delta x$ of the length of that bond in the ground state, in pm?`], '', sqrt(hbar / (2 * muCO * wCO)) * 1e12, [r`Di keadaan dasar $\langle x^2\rangle=\frac\hbar{2\mu\omega}$, jadi $\Delta x=\sqrt{\frac{\hbar}{2\mu\omega}}=3.39$ pm, sekitar 3% dari panjang ikatannya. Getaran titik nol ini tidak hilang bahkan di suhu nol.`, r`In the ground state $\langle x^2\rangle=\frac\hbar{2\mu\omega}$, so $\Delta x=\sqrt{\frac{\hbar}{2\mu\omega}}=3.39$ pm, about 3% of the length of the bond. This zero-point vibration does not vanish even at zero temperature.`]),
    part([r`Untuk osilator umum, berapa $\langle x^4\rangle$ di keadaan dasar, dalam satuan $\left(\frac{\hbar}{m\omega}\right)^2$?`, r`For a general oscillator, what is $\langle x^4\rangle$ in the ground state, in units of $\left(\frac{\hbar}{m\omega}\right)^2$?`], '', 0.75, [r`Operator $\hat a^\dagger$ menaikkan dan $\hat a$ menurunkan: $\hat a^\dagger\psi_n=\sqrt{n+1}\,\psi_{n+1}$ dan $\hat a\psi_n=\sqrt n\,\psi_{n-1}$. Jadi $(\hat a+\hat a^\dagger)\psi_0=\psi_1$, dan $(\hat a+\hat a^\dagger)\psi_1=\psi_0+\sqrt2\,\psi_2$.

Panjang kuadrat vektor terakhir $1+2=3$. Karena $\hat x^2$ membawa faktor $\frac\hbar{2m\omega}$, kuadratnya memberi $\frac14$, dan $\langle x^4\rangle=\frac34$.`, r`The operator $\hat a^\dagger$ raises and $\hat a$ lowers: $\hat a^\dagger\psi_n=\sqrt{n+1}\,\psi_{n+1}$ and $\hat a\psi_n=\sqrt n\,\psi_{n-1}$. So $(\hat a+\hat a^\dagger)\psi_0=\psi_1$, and $(\hat a+\hat a^\dagger)\psi_1=\psi_0+\sqrt2\,\psi_2$.

The squared length of the last vector is $1+2=3$. As $\hat x^2$ carries the factor $\frac\hbar{2m\omega}$, its square gives $\frac14$, and $\langle x^4\rangle=\frac34$.`]),
    part([r`Osilator itu sekarang dalam keadaan koheren dengan rata-rata jumlah kuanta $\langle n\rangle=2.5$. Berapa peluang mendapat tepat 3 kuanta kalau energinya diukur?`, r`That oscillator is now in a coherent state with mean number of quanta $\langle n\rangle=2.5$. What is the probability of finding exactly 3 quanta when its energy is measured?`], '', exp(-2.5) * 2.5 ** 3 / 6, [r`Di keadaan koheren jumlah kuantanya mengikuti sebaran Poisson, $P_n=e^{-\langle n\rangle}\frac{\langle n\rangle^n}{n!}$. Untuk $n=3$: $e^{-2.5}\frac{2.5^3}{3!}=0.214$.`, r`In a coherent state the number of quanta follows the Poisson distribution, $P_n=e^{-\langle n\rangle}\frac{\langle n\rangle^n}{n!}$. For $n=3$: $e^{-2.5}\frac{2.5^3}{3!}=0.214$.`]),
    part([r`Panas mengacaukan rangkaian superkonduktor itu kalau $k_BT$ sebanding dengan $\hbar\omega$. Berapa suhu $\frac{\hbar\omega}{k_B}$, dalam K?`, r`Heat disturbs the superconducting circuit when $k_BT$ is comparable with $\hbar\omega$. What is the temperature $\frac{\hbar\omega}{k_B}$, in K?`], '', hbar * wLC / 1.380649e-23, [r`$\omega=\frac{1}{\sqrt{LC}}=\frac1{\sqrt{20\times10^{-9}\cdot60\times10^{-15}}}=2.887\times10^{10}$ rad/s, yaitu $f=4.59$ GHz. Suhunya $\frac{\hbar\omega}{k_B}=0.2205$ K. Supaya rangkaiannya tinggal di keadaan dasar, pendinginnya harus bekerja jauh di bawah ini.`, r`$\omega=\frac{1}{\sqrt{LC}}=\frac1{\sqrt{20\times10^{-9}\cdot60\times10^{-15}}}=2.887\times10^{10}$ rad/s, or $f=4.59$ GHz. The temperature is $\frac{\hbar\omega}{k_B}=0.2205$ K. To keep the circuit in its ground state, the refrigerator must work far below this.`]),
    part([r`Rangkaian itu di keadaan dasarnya. Berapa tegangan efektif (akar rata-rata kuadrat) di kapasitornya?`, r`The circuit is in its ground state. What is the rms voltage on its capacitor?`], 'V', sqrt(hbar * wLC / (2 * 60e-15)), [r`Energi keadaan dasar $\frac12\hbar\omega$ terbagi rata: setengahnya di kapasitor, setengahnya di induktor. Jadi $\frac12C\langle V^2\rangle=\frac14\hbar\omega$ dan $\sqrt{\langle V^2\rangle}=\sqrt{\frac{\hbar\omega}{2C}}=5.04$ µV. Rata-rata tegangannya sendiri nol.`, r`The ground-state energy $\frac12\hbar\omega$ is shared equally: half in the capacitor, half in the inductor. So $\frac12C\langle V^2\rangle=\frac14\hbar\omega$ and $\sqrt{\langle V^2\rangle}=\sqrt{\frac{\hbar\omega}{2C}}=5.04$ µV. The mean voltage itself is zero.`])),
];

const SCATTER = [
  exam('ku-x-terobos', 'ku-terobos', 35, ['Tembok 5 eV', 'A 5 eV wall'],
    [r`Sebuah berkas elektron dengan energi $E$ datang dari kiri dan bertemu tembok potensial persegi: $V=V_0=5.00$ eV untuk $0<x<a$, dan $V=0$ di luarnya. Mula-mula tebalnya $a=0.300$ nm. Peluang tembus $T$ adalah bagian elektron yang sampai di sebelah kanan, dan peluang pantul $R$ adalah bagian yang kembali, sehingga $T+R=1$.

Dua bagian terakhir memakai **tangga** potensial: $V=0$ untuk $x<0$ dan $V=5.00$ eV untuk semua $x>0$, tanpa sisi lain.

Untuk elektron $\frac{\hbar^2}{2m}=0.0381$ eV nm². Pakai rumus tepat, bukan hampiran untuk tembok tebal.`, r`A beam of electrons with energy $E$ comes from the left and meets a square potential wall: $V=V_0=5.00$ eV for $0<x<a$, and $V=0$ outside. At first its thickness is $a=0.300$ nm. The transmission probability $T$ is the fraction of electrons that arrive on the right, and the reflection probability $R$ is the fraction that return, so $T+R=1$.

The last two parts use a potential **step**: $V=0$ for $x<0$ and $V=5.00$ eV for all $x>0$, with no far side.

For an electron $\frac{\hbar^2}{2m}=0.0381$ eV nm². Use the exact formula, not the approximation for a thick wall.`], {},
    [r`Untuk $E<V_0$: $\frac1T=1+\frac{V_0^2\sinh^2\kappa a}{4E(V_0-E)}$ dengan $\kappa=\sqrt{\frac{V_0-E}{0.0381}}$. Di $E=V_0$ ambil limit $\frac{\sinh^2\kappa a}{V_0-E}\to\frac{2ma^2}{\hbar^2}$. Di atas tembok $\sinh\kappa a$ menjadi $\sin k_2a$ dengan $k_2=\sqrt{\frac{E-V_0}{0.0381}}$.`, r`For $E<V_0$: $\frac1T=1+\frac{V_0^2\sinh^2\kappa a}{4E(V_0-E)}$ with $\kappa=\sqrt{\frac{V_0-E}{0.0381}}$. At $E=V_0$ take the limit $\frac{\sinh^2\kappa a}{V_0-E}\to\frac{2ma^2}{\hbar^2}$. Above the wall $\sinh\kappa a$ becomes $\sin k_2a$ with $k_2=\sqrt{\frac{E-V_0}{0.0381}}$.`],
    part([r`Berapa $T$ untuk elektron dengan $E=2.00$ eV?`, r`What is $T$ for electrons with $E=2.00$ eV?`], '', T5(0.3), [r`$\kappa=\sqrt{\frac{3}{0.0381}}=8.874$ nm⁻¹, jadi $\kappa a=2.662$ dan $\sinh^2\kappa a=50.8$. Faktor di depannya $\frac{25}{4\cdot2\cdot3}=\frac{25}{24}$.

$\frac1T=1+\frac{25}{24}\cdot50.8=53.9$, sehingga $T=0.0185$. Partikel klasik dengan energi ini selalu terpantul.`, r`$\kappa=\sqrt{\frac{3}{0.0381}}=8.874$ nm⁻¹, so $\kappa a=2.662$ and $\sinh^2\kappa a=50.8$. The factor in front is $\frac{25}{4\cdot2\cdot3}=\frac{25}{24}$.

$\frac1T=1+\frac{25}{24}\cdot50.8=53.9$, hence $T=0.0185$. A classical particle of this energy is always reflected.`]),
    part([r`Temboknya ditebalkan menjadi 0.600 nm, dan energinya tetap 2.00 eV. Berapa $T$ sekarang?`, r`The wall is thickened to 0.600 nm, and the energy is still 2.00 eV. What is $T$ now?`], '', T5(0.6), [r`Sekarang $\kappa a=5.324$, dan rumus yang sama memberi $T=9.12\times10^{-5}$. Tebalnya dua kali lipat, tetapi $T$ menjadi kira-kira dua ratus kali lebih kecil, karena $T$ turun secara eksponensial dengan tebalnya, kira-kira seperti $e^{-2\kappa a}$.`, r`Now $\kappa a=5.324$, and the same formula gives $T=9.12\times10^{-5}$. The thickness doubled, but $T$ became about two hundred times smaller, because $T$ falls exponentially with the thickness, roughly like $e^{-2\kappa a}$.`]),
    part([r`Temboknya kembali 0.300 nm. Berapa $T$ kalau $E=5.00$ eV, tepat sama dengan tinggi tembok?`, r`The wall is 0.300 nm again. What is $T$ when $E=5.00$ eV, exactly equal to the height of the wall?`], '', 1 / (1 + 5 * 0.09 / (4 * C)), [r`Untuk $\kappa\to0$ berlaku $\sinh\kappa a\to\kappa a$, jadi $\frac{\sinh^2\kappa a}{V_0-E}\to\frac{\kappa^2a^2}{V_0-E}=\frac{a^2}{0.0381}$. Maka

$$\frac1T=1+\frac{V_0}4\cdot\frac{a^2}{0.0381}=1+\frac54\cdot\frac{0.09}{0.0381}=3.953$$

dan $T=0.253$. Untuk partikel klasik kasus ini tepat di batas antara selalu lewat dan selalu terpantul.`, r`For $\kappa\to0$ we have $\sinh\kappa a\to\kappa a$, so $\frac{\sinh^2\kappa a}{V_0-E}\to\frac{\kappa^2a^2}{V_0-E}=\frac{a^2}{0.0381}$. Then

$$\frac1T=1+\frac{V_0}4\cdot\frac{a^2}{0.0381}=1+\frac54\cdot\frac{0.09}{0.0381}=3.953$$

and $T=0.253$. For a classical particle this case is exactly on the border between always passing and always being reflected.`]),
    part([r`Berapa energi terendah, dalam eV, yang membuat semua elektron menembus tembok 0.300 nm itu, $T=1$?`, r`What is the lowest energy, in eV, at which all electrons pass that 0.300 nm wall, $T=1$?`], '', 5 + C * (PI / 0.3) ** 2, [r`Di atas tembok $\frac1T=1+\frac{V_0^2\sin^2k_2a}{4E(E-V_0)}$. Ini sama dengan 1 kalau $\sin k_2a=0$, untuk pertama kali di $k_2a=\pi$. Pantulan dari kedua tepi tembok saat itu saling meniadakan.

$E=5+0.0381\left(\frac{\pi}{0.3}\right)^2=9.18$ eV.`, r`Above the wall $\frac1T=1+\frac{V_0^2\sin^2k_2a}{4E(E-V_0)}$. This equals 1 when $\sin k_2a=0$, for the first time at $k_2a=\pi$. The reflections from the two edges of the wall then cancel.

$E=5+0.0381\left(\frac{\pi}{0.3}\right)^2=9.18$ eV.`]),
    part([r`Elektron dengan $E=6.25$ eV datang dari kiri ke **tangga** setinggi 5.00 eV. Bagian berapa yang terpantul?`, r`Electrons with $E=6.25$ eV come from the left to the 5.00 eV **step**. What fraction is reflected?`], '', ((1 - sqrt(0.2)) / (1 + sqrt(0.2))) ** 2, [r`Di tangga $\psi$ dan $\psi'$ bersambung, dan itu memberi $R=\left(\frac{k-k_2}{k+k_2}\right)^2$. Bilangan gelombangnya sebanding dengan akar energi kinetik: $\frac{k_2}k=\sqrt{\frac{1.25}{6.25}}=0.447$.

$R=\left(\frac{1-0.447}{1+0.447}\right)^2=0.146$. Elektronnya punya cukup energi, tetapi sebagian tetap terpantul.`, r`At the step $\psi$ and $\psi'$ are continuous, which gives $R=\left(\frac{k-k_2}{k+k_2}\right)^2$. The wavenumbers are proportional to the root of the kinetic energy: $\frac{k_2}k=\sqrt{\frac{1.25}{6.25}}=0.447$.

$R=\left(\frac{1-0.447}{1+0.447}\right)^2=0.146$. The electrons have enough energy, yet some are reflected.`]),
    part([r`Sekarang elektron dengan energi total yang sama datang dari kanan, jadi ia turun dari tangga itu. Bagian berapa yang terpantul?`, r`Now electrons with the same total energy come from the right, so they go down the step. What fraction is reflected?`], '', ((1 - sqrt(0.2)) / (1 + sqrt(0.2))) ** 2, [r`Menukar arah berarti menukar $k$ dan $k_2$. Amplitudo pantulnya $\frac{k_2-k}{k_2+k}$ hanya berganti tanda, dan kuadratnya sama, 0.146.

Jadi elektron juga terpantul dari turunan, sesuatu yang tidak pernah terjadi pada bola. Hal yang sama berlaku untuk gelombang di sambungan dua saluran transmisi.`, r`Reversing the direction means exchanging $k$ and $k_2$. The reflection amplitude $\frac{k_2-k}{k_2+k}$ only changes sign, and its square is the same, 0.146.

So electrons are reflected even from a drop, which never happens to a ball. The same holds for waves at the junction of two transmission lines.`])),

  exam('ku-x-resonansi', 'ku-resonansi', 40, ['Membaca potensial dari luar', 'Reading a potential from outside'],
    [r`Sebuah dinding tak hingga berada di $x=0$, jadi $\psi(0)=0$. Di dekatnya, untuk $0<x<a$, ada sebuah potensial. Gelombang datang dari kanan dan selalu dipantulkan seluruhnya. Satu-satunya jejak potensial itu di tempat jauh adalah **pergeseran fase** $\delta$: di luar $\psi\propto\sin(kx+\delta)$, sedangkan tanpa potensial $\psi\propto\sin kx$.

**Bagian (a) dan (b).** Potensialnya sumur sedalam $V_0$ di $0<x<a$, dengan kekuatan $z_0=\frac{a\sqrt{2mV_0}}\hbar=5.00$.

**Bagian (c) dan (d).** Potensialnya pagar delta di $x=a$, yaitu $\frac{\hbar^2\beta}{2m}\delta(x-a)$ dengan $\beta a=10$. Di dalam pagar $\psi=A\sin kx$, kalau amplitudo gelombang di luar dibuat 1.

**Bagian (e) dan (f).** Di dekat energi $E_r$ ada resonansi selebar $\Gamma=0.500$ meV, dengan $\tan\delta=\frac{\Gamma/2}{E_r-E}$. Tunda waktu paketnya $\Delta t=2\hbar\frac{d\delta}{dE}$.`, r`An infinite wall is at $x=0$, so $\psi(0)=0$. Next to it, for $0<x<a$, there is some potential. Waves come from the right and are always reflected completely. The only trace of the potential far away is the **phase shift** $\delta$: outside $\psi\propto\sin(kx+\delta)$, while without a potential $\psi\propto\sin kx$.

**Parts (a) and (b).** The potential is a well of depth $V_0$ in $0<x<a$, with strength $z_0=\frac{a\sqrt{2mV_0}}\hbar=5.00$.

**Parts (c) and (d).** The potential is a delta fence at $x=a$, namely $\frac{\hbar^2\beta}{2m}\delta(x-a)$ with $\beta a=10$. Inside the fence $\psi=A\sin kx$, when the wave outside is given amplitude 1.

**Parts (e) and (f).** Near the energy $E_r$ there is a resonance of width $\Gamma=0.500$ meV, with $\tan\delta=\frac{\Gamma/2}{E_r-E}$. The time delay of a packet is $\Delta t=2\hbar\frac{d\delta}{dE}$.`], {},
    [r`Di sumur di sebelah dinding, keadaan terikat baru muncul setiap kali $z_0$ melewati $\frac\pi2,\frac{3\pi}2,\dots$ Untuk pagar, syarat lompatan memberi $k\cot(ka+\delta)=k\cot ka+\beta$.`, r`In a well next to a wall, a new bound state appears whenever $z_0$ passes $\frac\pi2,\frac{3\pi}2,\dots$ For the fence the jump condition gives $k\cot(ka+\delta)=k\cot ka+\beta$.`],
    part([r`Untuk sumur itu, berapa $\frac{\delta(0)-\delta(\infty)}{\pi}$, yaitu perubahan total fasenya dari energi sangat tinggi ke energi nol?`, r`For the well, what is $\frac{\delta(0)-\delta(\infty)}{\pi}$, the total change of the phase from very high energy to zero energy?`], '', 2, [r`Teorema Levinson mengatakan bahwa perubahan itu sama dengan jumlah keadaan terikat. Karena $\frac{3\pi}2=4.71<5<\frac{5\pi}2=7.85$, ada dua keadaan terikat, jadi jawabannya 2. Hamburan dari luar "menghitung" keadaan yang tidak pernah bisa keluar.`, r`Levinson's theorem says that this change equals the number of bound states. As $\frac{3\pi}2=4.71<5<\frac{5\pi}2=7.85$, there are two bound states, so the answer is 2. Scattering from outside "counts" states that can never get out.`], 0),
    part([r`Berapa panjang hamburan sumur itu, dinyatakan sebagai $\frac{a_s}a$? Panjang hamburan $a_s$ adalah titik tempat garis lurus di luar, pada energi hampir nol, memotong sumbu $x$.`, r`What is the scattering length of the well, expressed as $\frac{a_s}a$? The scattering length $a_s$ is the point where the straight line outside, at almost zero energy, crosses the $x$ axis.`], '', 1 - tan(5) / 5, [r`Pada energi nol $\psi=\sin\frac{z_0x}a$ di dalam. Di luar $\psi''=0$, jadi $\psi$ garis lurus. Di $x=a$ nilai $\frac\psi{\psi'}=\frac{a\tan z_0}{z_0}$, dan garis lurus itu nol di $a_s=a-\frac\psi{\psi'}$. Jadi $\frac{a_s}a=1-\frac{\tan z_0}{z_0}$.

$1-\frac{\tan5}5=1-\frac{-3.381}{5}=1.676$. Bagi gelombang yang sangat lambat sumur ini terlihat seperti bola keras dengan jari-jari $1.676a$, lebih **besar** daripada ukurannya sendiri.`, r`At zero energy $\psi=\sin\frac{z_0x}a$ inside. Outside $\psi''=0$, so $\psi$ is a straight line. At $x=a$ the value of $\frac\psi{\psi'}$ is $\frac{a\tan z_0}{z_0}$, and the straight line is zero at $a_s=a-\frac\psi{\psi'}$. So $\frac{a_s}a=1-\frac{\tan z_0}{z_0}$.

$1-\frac{\tan5}5=1-\frac{-3.381}{5}=1.676$. To a very slow wave this well looks like a hard ball of radius $1.676a$, **larger** than its own size.`]),
    part([r`Untuk pagar delta, berapa intensitas di dalamnya, $A^2$, kalau $ka=\frac\pi2$?`, r`For the delta fence, what is the intensity inside, $A^2$, when $ka=\frac\pi2$?`], '', 1 / (1 + (20 / PI) ** 2), [r`Di pagar $\psi$ bersambung dan kemiringannya melompat sebesar $\beta\psi$. Tepat di luar pagar jadi $\psi=A\sin ka$ dan $\psi'=A(k\cos ka+\beta\sin ka)$. Amplitudo di luar 1 berarti $\psi^2+\frac{\psi'^2}{k^2}=1$.

Dengan $ka=\frac\pi2$: $A^2\left(1+\frac{\beta^2}{k^2}\right)=1$. Karena $\frac\beta k=\frac{10}{\pi/2}=6.37$, $A^2=0.0241$. Jauh dari resonansi hampir tidak ada gelombang yang masuk.`, r`At the fence $\psi$ is continuous and its slope jumps by $\beta\psi$. Just outside the fence therefore $\psi=A\sin ka$ and $\psi'=A(k\cos ka+\beta\sin ka)$. Amplitude 1 outside means $\psi^2+\frac{\psi'^2}{k^2}=1$.

With $ka=\frac\pi2$: $A^2\left(1+\frac{\beta^2}{k^2}\right)=1$. As $\frac\beta k=\frac{10}{\pi/2}=6.37$, $A^2=0.0241$. Far from resonance almost no wave gets in.`]),
    part([r`Berapa pergeseran fase $\delta$ di titik itu, dalam derajat? Berikan nilai antara $-90°$ dan $90°$.`, r`What is the phase shift $\delta$ at that point, in degrees? Give the value between $-90°$ and $90°$.`], '°', atan(PI / 20) / deg - 90, [r`Karena $\cot\frac\pi2=0$, syaratnya menjadi $k\cot(ka+\delta)=\beta$, jadi $\tan(ka+\delta)=\frac k\beta=0.157$ dan $ka+\delta=8.93°$. Maka $\delta=8.93°-90°=-81.1°$.

Dinding keras di $x=a$ akan memberi tepat $-90°$. Pagarnya hampir seperti itu.`, r`As $\cot\frac\pi2=0$, the condition becomes $k\cot(ka+\delta)=\beta$, so $\tan(ka+\delta)=\frac k\beta=0.157$ and $ka+\delta=8.93°$. Hence $\delta=8.93°-90°=-81.1°$.

A hard wall at $x=a$ would give exactly $-90°$. The fence is almost like that.`]),
    part([r`Berapa tunda waktu sebuah paket yang energinya tepat di puncak resonansi, $E=E_r$?`, r`What is the time delay of a packet whose energy is exactly at the peak of the resonance, $E=E_r$?`], 's', 4 * HB * 1e-15 / 0.5e-3, [r`Dari $\tan\delta=\frac{\Gamma/2}{E_r-E}$ turunannya $\frac{d\delta}{dE}=\frac{\Gamma/2}{(E-E_r)^2+(\Gamma/2)^2}$. Di puncak nilainya $\frac2\Gamma$, jadi

$$\Delta t=\frac{4\hbar}\Gamma=\frac{4\cdot6.58\times10^{-16}}{5\times10^{-4}}=5.27\ \text{ps}$$

Selama itu partikelnya terjebak di dalam.`, r`From $\tan\delta=\frac{\Gamma/2}{E_r-E}$ the derivative is $\frac{d\delta}{dE}=\frac{\Gamma/2}{(E-E_r)^2+(\Gamma/2)^2}$. At the peak it is $\frac2\Gamma$, so

$$\Delta t=\frac{4\hbar}\Gamma=\frac{4\cdot6.58\times10^{-16}}{5\times10^{-4}}=5.27\ \text{ps}$$

For that long the particle is trapped inside.`]),
    part([r`Energi paketnya sekarang 0.500 meV dari puncak. Tundanya menjadi berapa bagian dari tunda di puncak?`, r`The energy of the packet is now 0.500 meV away from the peak. What fraction of the delay at the peak remains?`], '', 0.2, [r`Rumus tadi dibagi nilainya di puncak memberi $\frac{(\Gamma/2)^2}{(\Gamma/2)^2+(E-E_r)^2}$. Di sini $E-E_r=\Gamma$, jadi hasilnya $\frac{1/4}{1/4+1}=\frac15$.`, r`The formula above divided by its value at the peak gives $\frac{(\Gamma/2)^2}{(\Gamma/2)^2+(E-E_r)^2}$. Here $E-E_r=\Gamma$, so the result is $\frac{1/4}{1/4+1}=\frac15$.`])),

  exam('ku-x-hidrogen', 'ku-hidrogen', 35, ['Atom besar, atom aneh', 'Big atoms, strange atoms'],
    [r`Atom hidrogen terdiri dari satu elektron dan satu proton. Tingkat energinya $E_n=-\frac{13.606\ \text{eV}}{n^2}$ dengan $n=1,2,3,\dots$, dan ukurannya ditentukan oleh jari-jari Bohr $a_0=0.0529$ nm.

Peluang menemukan elektron di jarak antara $r$ dan $r+dr$ adalah $|u(r)|^2dr$, dengan $u$ fungsi radial. Untuk keadaan 1s ($n=1,\ell=0$) $u\propto r\,e^{-r/a_0}$, dan untuk 2p ($n=2,\ell=1$) $u\propto r^2e^{-r/2a_0}$. Bilangan $\ell$ menentukan besar momentum sudut, $|\mathbf L|=\hbar\sqrt{\ell(\ell+1)}$, dan komponennya $L_z=m\hbar$ dengan $m=-\ell,\dots,\ell$.

Dua dari bagian-bagian ini tentang atom yang tidak biasa: hidrogen di ruang antarbintang dengan $n$ sekitar 100, dan positronium, yaitu elektron yang terikat dengan positron. Positron punya massa yang sama dengan elektron dan muatan yang berlawanan.`, r`A hydrogen atom consists of one electron and one proton. Its energy levels are $E_n=-\frac{13.606\ \text{eV}}{n^2}$ with $n=1,2,3,\dots$, and its size is set by the Bohr radius $a_0=0.0529$ nm.

The probability of finding the electron at a distance between $r$ and $r+dr$ is $|u(r)|^2dr$, with $u$ the radial function. For the 1s state ($n=1,\ell=0$) $u\propto r\,e^{-r/a_0}$, and for 2p ($n=2,\ell=1$) $u\propto r^2e^{-r/2a_0}$. The number $\ell$ sets the size of the angular momentum, $|\mathbf L|=\hbar\sqrt{\ell(\ell+1)}$, and its component is $L_z=m\hbar$ with $m=-\ell,\dots,\ell$.

Two of the parts are about unusual atoms: hydrogen in interstellar space with $n$ around 100, and positronium, an electron bound to a positron. A positron has the same mass as an electron and the opposite charge.`], {},
    [r`Kalau massa kedua partikel sebanding, ganti $m_e$ dengan massa tereduksi $\mu=\frac{m_1m_2}{m_1+m_2}$. Energinya sebanding dengan $\mu$, dan jari-jarinya sebanding dengan $\frac1\mu$.`, r`When the masses of the two particles are comparable, replace $m_e$ by the reduced mass $\mu=\frac{m_1m_2}{m_1+m_2}$. The energy is proportional to $\mu$, and the radius to $\frac1\mu$.`],
    part([r`Pada jarak berapa dari inti elektron 2p paling mungkin ditemukan, dalam satuan $a_0$?`, r`At what distance from the nucleus is a 2p electron most likely to be found, in units of $a_0$?`], '', 4, [r`Yang dicari adalah puncak $|u|^2\propto r^4e^{-r/a_0}$. Turunannya nol kalau $\frac4r=\frac1{a_0}$, jadi $r=4a_0$. Nilai ini sama dengan jari-jari Bohr untuk $n=2$, $n^2a_0$.`, r`We want the peak of $|u|^2\propto r^4e^{-r/a_0}$. Its derivative is zero when $\frac4r=\frac1{a_0}$, so $r=4a_0$. This equals Bohr's radius for $n=2$, $n^2a_0$.`]),
    part([r`Berapa rata-rata jarak elektron 2p dari inti, $\langle r\rangle$, dalam satuan $a_0$?`, r`What is the mean distance of a 2p electron from the nucleus, $\langle r\rangle$, in units of $a_0$?`], '', 5, [r`Dengan $r$ dalam $a_0$ dan $\int_0^\infty r^pe^{-r}dr=p!$: $\langle r\rangle=\frac{\int r^5e^{-r}dr}{\int r^4e^{-r}dr}=\frac{5!}{4!}=5$. Rata-ratanya lebih besar daripada jarak yang paling mungkin karena sebarannya punya ekor panjang ke luar.`, r`With $r$ in $a_0$ and $\int_0^\infty r^pe^{-r}dr=p!$: $\langle r\rangle=\frac{\int r^5e^{-r}dr}{\int r^4e^{-r}dr}=\frac{5!}{4!}=5$. The mean exceeds the most likely distance because the distribution has a long tail outwards.`]),
    part([r`Elektron di keadaan dengan $\ell=2$. Berapa sudut terkecil yang mungkin antara $\mathbf L$ dan sumbu $z$, dalam derajat?`, r`An electron is in a state with $\ell=2$. What is the smallest possible angle between $\mathbf L$ and the $z$ axis, in degrees?`], '°', acos(2 / sqrt(6)) / deg, [r`Sudutnya memenuhi $\cos\theta=\frac{L_z}{|\mathbf L|}=\frac m{\sqrt{\ell(\ell+1)}}$. Nilai terbesar $m$ adalah $\ell=2$, jadi $\cos\theta=\frac{2}{\sqrt6}$ dan $\theta=35.3°$. $\mathbf L$ tidak pernah tepat searah dengan $z$, karena itu akan berarti $L_x$ dan $L_y$ sama-sama pasti nol.`, r`The angle obeys $\cos\theta=\frac{L_z}{|\mathbf L|}=\frac m{\sqrt{\ell(\ell+1)}}$. The largest $m$ is $\ell=2$, so $\cos\theta=\frac{2}{\sqrt6}$ and $\theta=35.3°$. $\mathbf L$ never points exactly along $z$, because that would mean that $L_x$ and $L_y$ are both certain to be zero.`]),
    part([r`Sebuah atom hidrogen di ruang antarbintang turun dari $n=101$ ke $n=100$. Berapa panjang gelombang yang dipancarkannya, dalam cm?`, r`A hydrogen atom in interstellar space drops from $n=101$ to $n=100$. What wavelength does it emit, in cm?`], '', HC / (RY * (1e-4 - 1 / 10201)) * 1e-7, [r`$\Delta E=13.606\left(\frac1{100^2}-\frac1{101^2}\right)=2.681\times10^{-5}$ eV. Panjang gelombangnya $\frac{hc}{\Delta E}=\frac{1239.8\text{ eV nm}}{2.681\times10^{-5}\text{ eV}}=4.62\times10^7$ nm $=4.62$ cm.

Ini gelombang radio, dan teleskop radio memang mengamati garis-garis seperti ini. Atomnya sendiri berdiameter sekitar $2\cdot100^2a_0\approx1$ µm.`, r`$\Delta E=13.606\left(\frac1{100^2}-\frac1{101^2}\right)=2.681\times10^{-5}$ eV. The wavelength is $\frac{hc}{\Delta E}=\frac{1239.8\text{ eV nm}}{2.681\times10^{-5}\text{ eV}}=4.62\times10^7$ nm $=4.62$ cm.

This is a radio wave, and radio telescopes do observe lines like this. The atom itself is about $2\cdot100^2a_0\approx1$ µm across.`]),
    part([r`Berapa panjang gelombang yang dipancarkan positronium ketika turun dari $n=2$ ke $n=1$, dalam nm?`, r`What wavelength does positronium emit when it drops from $n=2$ to $n=1$, in nm?`], '', HC / (RY / 2 * 0.75), [r`Kedua massanya sama, jadi $\mu=\frac{m_e}2$ dan semua energi menjadi setengah energi hidrogen. $\Delta E=\frac{13.606}2\left(1-\frac14\right)=5.10$ eV, sehingga $\lambda=\frac{1239.8}{5.10}=243$ nm.`, r`The two masses are equal, so $\mu=\frac{m_e}2$ and all energies are half those of hydrogen. $\Delta E=\frac{13.606}2\left(1-\frac14\right)=5.10$ eV, hence $\lambda=\frac{1239.8}{5.10}=243$ nm.`]),
    part([r`Berapa peluang menemukan elektron 1s hidrogen lebih jauh daripada $2a_0$ dari inti?`, r`What is the probability of finding the 1s electron of hydrogen farther than $2a_0$ from the nucleus?`], '', 13 * exp(-4), [r`Fungsi yang ternormalkan memberi $|u|^2=\frac4{a_0^3}r^2e^{-2r/a_0}$. Dengan integral parsial, peluang di luar $xa_0$ adalah $e^{-2x}(1+2x+2x^2)$. Untuk $x=2$: $13e^{-4}=0.238$.

Partikel klasik dengan energi $-13.6$ eV tidak bisa lebih jauh daripada $2a_0$, karena di sana seluruh energinya sudah energi potensial. Jadi elektron berada di daerah terlarang hampir seperempat waktunya.`, r`The normalised function gives $|u|^2=\frac4{a_0^3}r^2e^{-2r/a_0}$. Integrating by parts, the probability beyond $xa_0$ is $e^{-2x}(1+2x+2x^2)$. For $x=2$: $13e^{-4}=0.238$.

A classical particle with energy $-13.6$ eV cannot go farther than $2a_0$, because there all its energy is potential energy. So the electron is found in the forbidden region almost a quarter of the time.`])),
];

const [H60, G] = [60e-6, 9.81];
const flat = (n) => (9 * h * h * n * n / (32 * MN * MN * G)) ** (1 / 3);
const E1 = MN * G * flat(1);
const cow = 9.80 * MN * MN / (h * h);
const heat = (a) => a * a * exp(a) / (exp(a) - 1) ** 2;
const AREA = 2 * 0.036 ** 2 * tan(22.1 * deg);

const OLYMPIAD = [
  exam('ku-x-neutron', 'ku-delta', 45, ['Neutron yang memantul di cermin', 'Neutrons bouncing on a mirror'],
    [r`Sebuah bola yang dilepaskan di atas lantai yang sempurna memantul terus, dan secara klasik tinggi pantulannya boleh berapa saja. Untuk neutron di medan gravitasi bumi, mekanika kuantum hanya mengizinkan tinggi-tinggi tertentu. Hal itu diukur pada tahun 2002 di Institut Laue-Langevin di Grenoble.

**Alatnya.** Sebuah cermin neutron yang datar terletak mendatar di $z=0$. Neutron yang jatuh di atasnya memantul secara elastis: komponen vertikal kecepatannya berbalik tanpa berkurang. Sejajar dengan cermin, setinggi $H$ di atasnya, ada pelat penyerap. Setiap neutron yang menyentuh pelat itu hilang. Cermin dan pelat sama panjang, $L$. Di ujung celah antara keduanya sebuah detektor menghitung neutron yang keluar.

**Berkasnya.** Neutron sangat lambat masuk ke celah lewat sebuah lubang. Semuanya punya kecepatan mendatar $v_x=8.00$ m/s, dan kecepatan itu tidak berubah. Kecepatan vertikalnya $v_z$ kecil dan boleh ke atas atau ke bawah. Gerak vertikal dan gerak mendatar tidak saling mempengaruhi.

**Data.** Massa neutron $M=1.675\times10^{-27}$ kg, $g=9.81$ m/s², $h=6.626\times10^{-34}$ J s, dan $1\text{ eV}=1.602\times10^{-19}$ J. Kecuali disebut lain, $H=60.0$ µm.

Bagian (a) sampai (c) memakai mekanika klasik. Mulai bagian (d) gerak vertikalnya diperlakukan secara kuantum, dengan **syarat Bohr-Sommerfeld**: untuk gerak periodik, momentum yang diintegralkan sepanjang satu putaran penuh harus kelipatan $h$,

$$\oint p_z\,dz=nh,\qquad n=1,2,3,\dots$$`, r`A ball dropped onto a perfect floor bounces for ever, and classically the height of its bounce can have any value. For a neutron in the gravity of the earth, quantum mechanics allows only certain heights. This was measured in 2002 at the Institut Laue-Langevin in Grenoble.

**The device.** A flat neutron mirror lies horizontally at $z=0$. Neutrons falling on it bounce elastically: the vertical component of their velocity is reversed without loss. Parallel to the mirror, at a height $H$ above it, is an absorbing plate. Every neutron that touches the plate is lost. Mirror and plate have the same length $L$. At the end of the gap between them a detector counts the neutrons that come out.

**The beam.** Very slow neutrons enter the gap through an opening. All of them have the horizontal velocity $v_x=8.00$ m/s, which does not change. Their vertical velocity $v_z$ is small and may point up or down. The vertical and the horizontal motion do not influence each other.

**Data.** The neutron mass is $M=1.675\times10^{-27}$ kg, $g=9.81$ m/s², $h=6.626\times10^{-34}$ J s, and $1\text{ eV}=1.602\times10^{-19}$ J. Unless stated otherwise, $H=60.0$ µm.

Parts (a) to (c) use classical mechanics. From part (d) on the vertical motion is treated quantum mechanically, with the **Bohr-Sommerfeld condition**: for a periodic motion, the momentum integrated over one complete round must be a multiple of $h$,

$$\oint p_z\,dz=nh,\qquad n=1,2,3,\dots$$`],
    src(r`IPhO 2005, soal 3 (angka diganti)`, 'https://martin.hi.is/raunvis/ipho_problems/ipho_2005_T3-P.pdf'),
    [r`Neutron yang puncak lintasannya di ketinggian $H_n$ punya $p_z=\pm M\sqrt{2g(H_n-z)}$. Satu putaran naik dari 0 ke $H_n$ dan turun lagi, jadi $\oint p_zdz=2\int_0^{H_n}M\sqrt{2g(H_n-z)}\,dz=\frac{4M\sqrt{2g}}{3}H_n^{3/2}$.`, r`A neutron whose path peaks at the height $H_n$ has $p_z=\pm M\sqrt{2g(H_n-z)}$. One round goes up from 0 to $H_n$ and down again, so $\oint p_zdz=2\int_0^{H_n}M\sqrt{2g(H_n-z)}\,dz=\frac{4M\sqrt{2g}}{3}H_n^{3/2}$.`],
    part([r`Hanya neutron yang tidak pernah mencapai pelat yang sampai di detektor, kalau celahnya cukup panjang. Tentukan rentang $v_z$ yang selamat untuk neutron yang masuk di ketinggian $z$. Berapa batas atasnya untuk neutron yang masuk tepat di permukaan cermin, $z=0$?`, r`Only neutrons that never reach the plate arrive at the detector, if the gap is long enough. Find the range of $v_z$ that survives for a neutron entering at the height $z$. What is its upper limit for a neutron entering right at the surface of the mirror, $z=0$?`], 'm/s', sqrt(2 * G * H60), [r`Energi vertikal $\frac12Mv_z^2+Mgz$ kekal, juga saat memantul. Neutron tidak mencapai pelat kalau energi itu lebih kecil daripada $MgH$. Jadi

$$-\sqrt{2g(H-z)}<v_z<\sqrt{2g(H-z)}$$

Arah awalnya tidak penting, karena neutron yang turun akan memantul dan naik dengan energi yang sama. Untuk $z=0$ batasnya $\sqrt{2gH}=\sqrt{2\cdot9.81\cdot60\times10^{-6}}=0.0343$ m/s.`, r`The vertical energy $\frac12Mv_z^2+Mgz$ is conserved, also in a bounce. The neutron does not reach the plate if this energy is less than $MgH$. So

$$-\sqrt{2g(H-z)}<v_z<\sqrt{2g(H-z)}$$

The initial direction does not matter, because a neutron going down bounces and rises with the same energy. For $z=0$ the limit is $\sqrt{2gH}=\sqrt{2\cdot9.81\cdot60\times10^{-6}}=0.0343$ m/s.`]),
    part([r`Neutron di luar rentang itu harus benar-benar sudah terserap sebelum sampai di ujung. Berapa panjang celah terkecil $L_c$ yang menjaminnya untuk semua neutron, dalam cm?`, r`Neutrons outside that range must really have been absorbed before they reach the end. What is the smallest length $L_c$ of the gap that guarantees this for all neutrons, in cm?`], '', 2 * 8 * sqrt(2 * H60 / G) * 100, [r`Kita mencari neutron yang paling lama bertahan padahal akan terserap. Energi vertikalnya sedikit di atas $MgH$, supaya geraknya selambat mungkin, dan ia masuk tepat di bawah pelat dengan $v_z$ kecil ke bawah.

Neutron itu jatuh dari $H$ ke cermin selama $\sqrt{\frac{2H}g}$, memantul, dan naik ke pelat selama waktu yang sama. Jadi waktunya $2\sqrt{\frac{2H}g}=7.00$ ms, dan $L_c=2v_x\sqrt{\frac{2H}g}=8.00\cdot0.00700=0.0560$ m $=5.60$ cm.`, r`We look for the neutron that lasts longest although it is bound to be absorbed. Its vertical energy is just above $MgH$, so that it moves as slowly as possible, and it enters right below the plate with a small $v_z$ downwards.

It falls from $H$ to the mirror in $\sqrt{\frac{2H}g}$, bounces, and rises to the plate in the same time. So the time is $2\sqrt{\frac{2H}g}=7.00$ ms, and $L_c=2v_x\sqrt{\frac{2H}g}=8.00\cdot0.00700=0.0560$ m $=5.60$ cm.`]),
    part([r`Sekarang $L>L_c$, dan $N(H)$ adalah jumlah neutron yang sampai di detektor setiap detik. Anggap neutron masuk merata di semua ketinggian $z$ dan semua $v_z$: jumlahnya per detik, per satuan kecepatan vertikal, dan per satuan ketinggian adalah tetapan $\rho$. Tentukan rumus klasik $N(H)$. Berapa perbandingan $\frac{N(60\text{ µm})}{N(20\text{ µm})}$?`, r`Now $L>L_c$, and $N(H)$ is the number of neutrons that arrive at the detector per second. Suppose that neutrons enter uniformly at all heights $z$ and all $v_z$: their number per second, per unit of vertical velocity and per unit of height is the constant $\rho$. Find the classical formula for $N(H)$. What is the ratio $\frac{N(60\text{ µm})}{N(20\text{ µm})}$?`], '', 3 ** 1.5, [r`Di ketinggian $z$ rentang kecepatan yang selamat selebar $2\sqrt{2g(H-z)}$. Jumlahkan atas semua ketinggian:

$$N(H)=\rho\int_0^H2\sqrt{2g(H-z)}\,dz=\frac43\rho\sqrt{2g}\,H^{3/2}$$

Jadi perbandingannya $3^{3/2}=5.20$. Secara klasik $N$ tumbuh dengan mulus dari $H=0$.`, r`At the height $z$ the surviving range of velocities is $2\sqrt{2g(H-z)}$ wide. Sum over all heights:

$$N(H)=\rho\int_0^H2\sqrt{2g(H-z)}\,dz=\frac43\rho\sqrt{2g}\,H^{3/2}$$

So the ratio is $3^{3/2}=5.20$. Classically $N$ grows smoothly from $H=0$.`]),
    part([r`Sekarang pakai syarat Bohr-Sommerfeld. Tentukan ketinggian pantul $H_n$ yang diizinkan dan energinya $E_n=MgH_n$. Berapa ketinggian terkecil $H_1$, dalam µm?`, r`Now use the Bohr-Sommerfeld condition. Find the allowed bounce heights $H_n$ and their energies $E_n=MgH_n$. What is the smallest height $H_1$, in µm?`], '', flat(1) * 1e6, [r`Syaratnya $\frac{4M\sqrt{2g}}3H_n^{3/2}=nh$. Selesaikan untuk $H_n$:

$$H_n=\left(\frac{9h^2}{32M^2g}\right)^{1/3}n^{2/3},\qquad E_n=MgH_n$$

Dengan angkanya $H_1=16.5$ µm. Di bawah ketinggian pelat ini tidak ada neutron yang lolos, berlawanan dengan rumus klasik di bagian (c). Itulah yang diamati pada tahun 2002.`, r`The condition is $\frac{4M\sqrt{2g}}3H_n^{3/2}=nh$. Solve for $H_n$:

$$H_n=\left(\frac{9h^2}{32M^2g}\right)^{1/3}n^{2/3},\qquad E_n=MgH_n$$

With the numbers $H_1=16.5$ µm. Below this height of the plate no neutron gets through, contrary to the classical formula of part (c). That is what was observed in 2002.`]),
    part([r`(Tambahan) Berapa tingkat yang muat di bawah pelat setinggi 60.0 µm?`, r`(Extra) How many levels fit below a plate at the height 60.0 µm?`], '', 6, [r`Syaratnya $H_n=H_1n^{2/3}\le60$ µm, jadi $n\le\left(\frac{60}{16.5}\right)^{3/2}=6.9$. Karena $n$ bulat, ada enam tingkat.`, r`The condition is $H_n=H_1n^{2/3}\le60$ µm, so $n\le\left(\frac{60}{16.5}\right)^{3/2}=6.9$. As $n$ is an integer, there are six levels.`], 0),
    part([r`Berapa energi tingkat pertama, $E_1$, dalam peV ($10^{-12}$ eV)?`, r`What is the energy of the first level, $E_1$, in peV ($10^{-12}$ eV)?`], '', E1 / eV * 1e12, [r`$E_1=MgH_1=1.675\times10^{-27}\cdot9.81\cdot16.5\times10^{-6}=2.71\times10^{-31}$ J $=1.69$ peV. Energi ikat elektron di hidrogen kira-kira $10^{13}$ kali lebih besar.`, r`$E_1=MgH_1=1.675\times10^{-27}\cdot9.81\cdot16.5\times10^{-6}=2.71\times10^{-31}$ J $=1.69$ peV. The binding energy of the electron in hydrogen is about $10^{13}$ times larger.`]),
    part([r`Supaya kenaikan tajam pertama $N(H)$ di dekat $H_1$ bisa terlihat, energinya harus tertentu dengan ketelitian yang lebih baik daripada $E_1$. Neutron hanya berada di celah selama waktu yang terbatas, jadi hubungan $\Delta E\,\Delta t\ge\hbar$ membatasi ketelitian itu. Pakai $\Delta E=E_1$ dan taksir panjang celah terkecil $L_q$, dalam mm.`, r`For the first sharp rise of $N(H)$ near $H_1$ to be visible, the energy must be defined more precisely than $E_1$. The neutron is in the gap only for a limited time, so the relation $\Delta E\,\Delta t\ge\hbar$ limits that precision. Use $\Delta E=E_1$ and estimate the smallest length $L_q$ of the gap, in mm.`], '', 8 * hbar / E1 * 1000, [r`Waktu terbang terkecilnya $t_q=\frac\hbar{E_1}=\frac{1.055\times10^{-34}}{2.71\times10^{-31}}=0.39$ ms, dan $L_q=v_xt_q=3.11$ mm. Ini jauh lebih pendek daripada $L_c$ di bagian (b), jadi yang menentukan panjang alatnya adalah syarat klasik.`, r`The shortest time of flight is $t_q=\frac\hbar{E_1}=\frac{1.055\times10^{-34}}{2.71\times10^{-31}}=0.39$ ms, and $L_q=v_xt_q=3.11$ mm. This is much shorter than $L_c$ of part (b), so it is the classical condition that sets the length of the device.`])),

  exam('ku-x-gravitasi', 'ku-interferometer', 50, ['Gravitasi menggeser fase', 'Gravity shifts a phase'],
    [r`Pada tahun 1975 Colella, Overhauser, dan Werner menunjukkan bahwa gravitasi menggeser fase gelombang neutron. Soal ini menganalisis percobaan mereka.

**Interferometernya.** Berkas neutron sejajar datang lewat pintu masuk dan bertemu tiga lempeng kristal yang sejajar dan berjarak sama. Lempeng pertama sebuah pembagi berkas: ia membagi gelombang menjadi dua berkas yang sama kuat. Lempeng kedua bekerja sebagai cermin bagi kedua berkas. Di lempeng ketiga, pembagi berkas lagi, kedua berkas bertemu dan berinterferensi. Dari sana neutron keluar lewat pintu keluar 1 atau pintu keluar 2.

**Geometrinya.** Kedua jalur mengelilingi sebuah belah ketupat. Jarak dua lempeng yang bersebelahan $a$, dan kedua berkas di dalam alat membentuk sudut $\theta$ dengan garis tegak lurus lempeng. Dua sisi belah ketupat sejajar dengan arah datang.

**Memiringkannya.** Seluruh alat bisa diputar sejauh $\phi$ dari bidang mendatar, dengan sumbu putar sepanjang berkas yang datang. Ketika $\phi\ne0$, salah satu sisi yang sejajar dengan arah datang lebih tinggi daripada sisi seberangnya, jadi neutron di sana lebih lambat.

Pembagi berkas dan cerminnya ideal, dan di $\phi=0$ semua neutron keluar lewat pintu 1. Panjang gelombang $\lambda$ diukur di dalam berkas yang datang. **Panjang jalan optis** sebuah jalur berarti panjangnya dibagi panjang gelombang, jadi jumlah gelombang di sepanjang jalur itu.

**Data.** $g=9.80$ m/s², massa neutron $M=1.675\times10^{-27}$ kg, dan $h=6.626\times10^{-34}$ J s. Di bagian (b) sampai (d) luas belah ketupatnya $A=10.0$ cm² dan $\lambda=0.150$ nm.`, r`In 1975 Colella, Overhauser and Werner showed that gravity shifts the phase of a neutron wave. This problem analyses their experiment.

**The interferometer.** A parallel beam of neutrons comes in through the entrance and meets three parallel crystal slabs, equally spaced. The first slab is a beam splitter: it divides the wave into two beams of equal strength. The second slab acts as a mirror for both beams. At the third slab, a beam splitter again, the two beams meet and interfere. From there the neutrons leave through exit 1 or exit 2.

**The geometry.** The two routes enclose a rhombus. Neighbouring slabs are a distance $a$ apart, and both beams inside the device make the angle $\theta$ with the perpendicular to the slabs. Two sides of the rhombus are parallel to the incoming direction.

**Tilting it.** The whole device can be turned by $\phi$ from the horizontal plane, about an axis along the incoming beam. When $\phi\ne0$, one of the sides parallel to the incoming direction is higher than the opposite one, so the neutrons there are slower.

The beam splitters and mirrors are ideal, and at $\phi=0$ all neutrons leave through exit 1. The wavelength $\lambda$ is measured in the incoming beam. The **optical path length** of a route means its length divided by the wavelength, so the number of waves along it.

**Data.** $g=9.80$ m/s², the neutron mass $M=1.675\times10^{-27}$ kg, and $h=6.626\times10^{-34}$ J s. In parts (b) to (d) the area of the rhombus is $A=10.0$ cm² and $\lambda=0.150$ nm.`],
    src(r`IPhO 2006, soal 1 (sebagian angka diganti)`, 'https://martin.hi.is/raunvis/ipho_problems/ipho_2006_T1-P.pdf'),
    [r`Di jalur yang lebih tinggi $\Delta z$ energinya kekal: $\frac{h^2}{2M\lambda'^2}=\frac{h^2}{2M\lambda^2}-Mg\Delta z$. Koreksinya sangat kecil, jadi pakai $(1+x)^{1/2}\approx1+\frac x2$. Hanya kedua sisi yang mendatar yang memberi beda fase.`, r`On the route higher by $\Delta z$ the energy is conserved: $\frac{h^2}{2M\lambda'^2}=\frac{h^2}{2M\lambda^2}-Mg\Delta z$. The correction is tiny, so use $(1+x)^{1/2}\approx1+\frac x2$. Only the two level sides contribute a phase difference.`],
    part([r`(Tambahan) Berapa energi kinetik neutron dengan $\lambda=0.150$ nm, dalam meV?`, r`(Extra) What is the kinetic energy of neutrons with $\lambda=0.150$ nm, in meV?`], '', h * h / (2 * MN * 2.25e-20) / eV * 1000, [r`Dengan $p=\frac h\lambda$: $\frac{p^2}{2M}=\frac{h^2}{2M\lambda^2}=5.82\times10^{-21}$ J $=36.4$ meV. Ini sebanding dengan $k_BT$ di suhu ruang, 25 meV.`, r`With $p=\frac h\lambda$: $\frac{p^2}{2M}=\frac{h^2}{2M\lambda^2}=5.82\times10^{-21}$ J $=36.4$ meV. This is comparable with $k_BT$ at room temperature, 25 meV.`]),
    part([r`Tentukan beda panjang jalan optis kedua jalur, $\Delta N$, dinyatakan dalam $A$, $\lambda$, $\phi$, dan besaran $V=\frac{h^2}{gM^2}$. Berapa nilainya untuk $\phi=90°$?`, r`Find the difference $\Delta N$ in optical path length between the two routes, in terms of $A$, $\lambda$, $\phi$ and the quantity $V=\frac{h^2}{gM^2}$. What is its value at $\phi=90°$?`], '', cow * 1.5e-10 * 1e-3, [r`**Langkah 1: panjang gelombang di atas.** Dari kekekalan energi $\frac1{\lambda'}=\frac1\lambda\sqrt{1-\frac{2gM^2\lambda^2\Delta z}{h^2}}\approx\frac1\lambda-\frac{gM^2\lambda\Delta z}{h^2}$.

**Langkah 2: jumlah gelombang.** Kedua sisi yang miring sama bagi kedua jalur, jadi pengaruhnya saling meniadakan. Sisi mendatar punya panjang $s$, dan sisi yang satu lebih tinggi $\Delta z=D\sin\phi$, dengan $D$ jarak kedua sisi itu. Jadi $\Delta N=s\left(\frac1\lambda-\frac1{\lambda'}\right)=\frac{gM^2}{h^2}\lambda\,sD\sin\phi$.

**Langkah 3: luas.** Hasil kali $sD$ adalah luas belah ketupatnya, jadi

$$\Delta N=\frac{\lambda A}V\sin\phi$$

$V=\frac{h^2}{gM^2}=1.597\times10^{-14}$ m³, dan $\frac{\lambda A}V=\frac{1.5\times10^{-13}}{1.597\times10^{-14}}=9.39$.`, r`**Step 1: the wavelength above.** By conservation of energy $\frac1{\lambda'}=\frac1\lambda\sqrt{1-\frac{2gM^2\lambda^2\Delta z}{h^2}}\approx\frac1\lambda-\frac{gM^2\lambda\Delta z}{h^2}$.

**Step 2: the number of waves.** The two sloping sides are the same for both routes, so their effects cancel. A level side has length $s$, and one of them is higher by $\Delta z=D\sin\phi$, with $D$ the distance between them. So $\Delta N=s\left(\frac1\lambda-\frac1{\lambda'}\right)=\frac{gM^2}{h^2}\lambda\,sD\sin\phi$.

**Step 3: the area.** The product $sD$ is the area of the rhombus, so

$$\Delta N=\frac{\lambda A}V\sin\phi$$

$V=\frac{h^2}{gM^2}=1.597\times10^{-14}$ m³, and $\frac{\lambda A}V=\frac{1.5\times10^{-13}}{1.597\times10^{-14}}=9.39$.`]),
    part([r`Satu siklus berarti pintu keluar 1 berubah dari terang ke gelap dan kembali terang. Berapa siklus yang terjadi kalau $\phi$ dinaikkan dari $-90°$ ke $90°$?`, r`One cycle means that exit 1 goes from bright to dark and back to bright. How many cycles occur when $\phi$ is increased from $-90°$ to $90°$?`], '', 2 * cow * 1.5e-13, [r`Setiap kali $\Delta N$ berubah satu, terjadi satu siklus. $\Delta N$ berjalan dari $-9.39$ ke $+9.39$, jadi ada $\frac{2\lambda A}V=18.8$ siklus.

Efeknya besar walaupun energinya kecil: beda energi gravitasi di antara dua sisi yang berjarak 3 cm hanya sekitar 3 neV, sepersepuluh juta energi kinetiknya.`, r`Each time $\Delta N$ changes by one, one cycle occurs. $\Delta N$ runs from $-9.39$ to $+9.39$, so there are $\frac{2\lambda A}V=18.8$ cycles.

The effect is large although the energy is small: the difference in gravitational energy between two sides 3 cm apart is only about 3 neV, a ten-millionth of the kinetic energy.`]),
    part([r`(Tambahan) Mulai dari mendatar, berapa sudut terkecil $\phi$ yang membuat pintu keluar 1 gelap, dalam derajat?`, r`(Extra) Starting from level, what is the smallest angle $\phi$ that makes exit 1 dark, in degrees?`], '°', asin(0.5 / (cow * 1.5e-13)) / deg, [r`Pintu 1 gelap kalau kedua jalur berbeda setengah gelombang, $\Delta N=\frac12$. Jadi $\sin\phi=\frac{0.5}{9.39}$ dan $\phi=3.05°$.`, r`Exit 1 is dark when the two routes differ by half a wave, $\Delta N=\frac12$. So $\sin\phi=\frac{0.5}{9.39}$ and $\phi=3.05°$.`]),
    part([r`Interferometer lain memakai $\lambda=0.180$ nm dan menunjukkan 25.0 siklus dari $-90°$ ke $90°$. Berapa luas $A$ belah ketupatnya, dalam cm²?`, r`Another interferometer uses $\lambda=0.180$ nm and shows 25.0 cycles from $-90°$ to $90°$. What is the area $A$ of its rhombus, in cm²?`], '', 25 / (2 * cow * 1.8e-10) * 1e4, [r`Dari $\frac{2\lambda A}V=25$ diperoleh $A=\frac{25V}{2\lambda}=\frac{25\cdot1.597\times10^{-14}}{2\cdot1.8\times10^{-10}}=1.11\times10^{-3}$ m² $=11.1$ cm².`, r`From $\frac{2\lambda A}V=25$ we get $A=\frac{25V}{2\lambda}=\frac{25\cdot1.597\times10^{-14}}{2\cdot1.8\times10^{-10}}=1.11\times10^{-3}$ m² $=11.1$ cm².`]),
    part([r`Di salah satu percobaan $a=3.600$ cm dan $\theta=22.10°$. Nyatakan luas $A$ dalam $a$ dan $\theta$, lalu hitung nilainya dalam cm².`, r`In one experiment $a=3.600$ cm and $\theta=22.10°$. Express the area $A$ in terms of $a$ and $\theta$, and evaluate it in cm².`], '', AREA * 1e4, [r`Setiap sisi belah ketupat menyeberangi jarak $a$ dengan sudut $\theta$, jadi panjangnya $s=\frac a{\cos\theta}$. Sudut di antara dua sisi yang bersebelahan $2\theta$, sehingga jarak dua sisi yang sejajar $D=s\sin2\theta=2a\sin\theta$. Jadi

$$A=sD=2a^2\tan\theta=2\cdot3.600^2\cdot\tan22.10°=10.53\ \text{cm}^2$$`, r`Each side of the rhombus crosses the distance $a$ at the angle $\theta$, so its length is $s=\frac a{\cos\theta}$. The angle between neighbouring sides is $2\theta$, hence the distance between parallel sides is $D=s\sin2\theta=2a\sin\theta$. So

$$A=sD=2a^2\tan\theta=2\cdot3.600^2\cdot\tan22.10°=10.53\ \text{cm}^2$$`]),
    part([r`Alat dari bagian (f) dimiringkan. Nyatakan ketinggian pintu keluar 1 di atas bidang mendatar yang memuat sumbu putarnya dalam $a$, $\theta$, dan $\phi$. Berapa nilainya untuk $\phi=30.0°$, dalam cm?`, r`The device of part (f) is tilted. Express the height of exit 1 above the horizontal plane containing the axis of rotation in terms of $a$, $\theta$ and $\phi$. What is its value for $\phi=30.0°$, in cm?`], '', 7.2 * sin(22.1 * deg) * 0.5, [r`Sumbu putarnya berimpit dengan sisi yang sejajar arah datang. Pintu keluar 1 ada di sisi seberangnya, sejauh $D=2a\sin\theta$ dari sumbu. Kalau bidangnya miring $\phi$, ketinggiannya $D\sin\phi=2a\sin\theta\sin\phi=7.200\cdot0.3762\cdot0.5=1.354$ cm.`, r`The axis of rotation coincides with the side along the incoming direction. Exit 1 is on the opposite side, at the distance $D=2a\sin\theta$ from the axis. When the plane is tilted by $\phi$, its height is $D\sin\phi=2a\sin\theta\sin\phi=7.200\cdot0.3762\cdot0.5=1.354$ cm.`]),
    part([r`Dengan alat dari bagian (f) teramati 19.00 siklus dari $\phi=-90°$ ke $\phi=90°$. Berapa panjang gelombang $\lambda$ neutronnya, dalam nm?`, r`With the device of part (f), 19.00 cycles are observed from $\phi=-90°$ to $\phi=90°$. What is the wavelength $\lambda$ of the neutrons, in nm?`], '', 19 / (2 * cow * AREA) * 1e9, [r`$\lambda=\frac{19V}{2A}=\frac{19\cdot1.597\times10^{-14}}{2\cdot1.053\times10^{-3}}=1.44\times10^{-10}$ m $=0.144$ nm. Jadi cukup menghitung siklus untuk mengukur panjang gelombangnya.`, r`$\lambda=\frac{19V}{2A}=\frac{19\cdot1.597\times10^{-14}}{2\cdot1.053\times10^{-3}}=1.44\times10^{-10}$ m $=0.144$ nm. So counting cycles is enough to measure the wavelength.`])),

  exam('ku-x-teleskop', 'ku-ketidakpastian', 45, ['Teleskop dan satu foton', 'A telescope and one photon'],
    [r`Seberapa tajam sebuah teleskop bisa melihat biasanya dijelaskan dengan difraksi. Soal ini mencapai hasil yang serupa dengan cara lain: cahaya dianggap sebagai partikel, dan yang dipakai hanya prinsip ketidakpastian.

**Modelnya.** Foton bergerak lurus dan mematuhi hukum pemantulan. Sebuah foton dengan panjang gelombang $\lambda$ datang dari bintang yang jauh dan jatuh di cermin teleskop. Cerminnya berpenampang lingkaran dengan jari-jari $R$ dan jarak fokus $f\gg R$. Arah foton itu hampir sejajar dengan sumbu cermin, dengan ketidakpastian kecil $\Delta\theta$. Cermin memantulkannya ke satu piksel kamera di bidang fokus.

Foton-foton yang sejajar dipusatkan ke piksel yang sama, di mana pun mereka mengenai cermin. Karena itu piksel yang menyala hanya memberi tahu arah foton, bukan tempat ia mengenai cermin. Untuk tempat itu setiap bagian cermin yang luasnya sama punya peluang yang sama.

Semua sudut di soal ini kecil, jadi $\sin\theta\approx\theta$ dalam radian. Simpangan baku sebuah besaran $q$ adalah $\Delta q=\sqrt{\langle q^2\rangle-\langle q\rangle^2}$.

Soal aslinya memakai jarak $r$ dari pusat cermin (bagian (a), (f), dan (g)). Bagian (b) sampai (e) adalah tambahan, dan memakai posisi $x$ sepanjang satu garis tengah.`, r`How sharply a telescope can see is usually explained by diffraction. This problem reaches a similar result in another way: light is regarded as particles, and only the uncertainty principle is used.

**The model.** Photons move in straight lines and obey the law of reflection. A photon of wavelength $\lambda$ comes from a distant star and lands on the mirror of a telescope. The mirror has a circular cross-section of radius $R$ and a focal length $f\gg R$. The direction of the photon is almost parallel to the axis of the mirror, with a small uncertainty $\Delta\theta$. The mirror sends it to one pixel of the camera in the focal plane.

Parallel photons are focused onto the same pixel, wherever they strike the mirror. So the pixel that lights up tells us only the direction of the photon, not the place where it struck the mirror. For that place, every part of the mirror of equal area has equal probability.

All angles in this problem are small, so $\sin\theta\approx\theta$ in radians. The standard deviation of a quantity $q$ is $\Delta q=\sqrt{\langle q^2\rangle-\langle q\rangle^2}$.

The original problem uses the distance $r$ from the centre of the mirror (parts (a), (f) and (g)). Parts (b) to (e) are extra, and use the position $x$ along one diameter.`],
    src(r`USAPhO 2018, soal B2 (ditulis ulang dan ditambah)`, 'https://www.aapt.org/physicsteam/upload/USAPhO-2018-Solutions.pdf'),
    [r`Peluang mengenai cincin antara $r$ dan $r+dr$ adalah $\frac{2\pi r\,dr}{\pi R^2}$. Sepanjang satu sumbu $\langle x^2\rangle=\frac12\langle r^2\rangle$. Ketidakpastian arah berasal dari momentum ke samping: $\Delta\theta=\frac{\Delta p}p$ dengan $p=\frac h\lambda$.`, r`The probability of striking the ring between $r$ and $r+dr$ is $\frac{2\pi r\,dr}{\pi R^2}$. Along one axis $\langle x^2\rangle=\frac12\langle r^2\rangle$. The uncertainty of the direction comes from the sideways momentum: $\Delta\theta=\frac{\Delta p}p$ with $p=\frac h\lambda$.`],
    part([r`Berapa simpangan baku $\Delta r$ dari jarak antara pusat cermin dan tempat foton mengenainya? Jawab sebagai $\frac{\Delta r}R$.`, r`What is the standard deviation $\Delta r$ of the distance between the centre of the mirror and the place where the photon strikes it? Answer as $\frac{\Delta r}R$.`], '', 1 / sqrt(18), [r`Rata-ratanya dihitung dengan peluang cincin:

$$\langle r\rangle=\int_0^Rr\,\frac{2r\,dr}{R^2}=\frac23R,\qquad\langle r^2\rangle=\int_0^Rr^2\,\frac{2r\,dr}{R^2}=\frac12R^2$$

Jadi $\frac{\Delta r}R=\sqrt{\frac12-\frac49}=\frac{1}{\sqrt{18}}=0.236$.`, r`The means follow from the probability of a ring:

$$\langle r\rangle=\int_0^Rr\,\frac{2r\,dr}{R^2}=\frac23R,\qquad\langle r^2\rangle=\int_0^Rr^2\,\frac{2r\,dr}{R^2}=\frac12R^2$$

So $\frac{\Delta r}R=\sqrt{\frac12-\frac49}=\frac{1}{\sqrt{18}}=0.236$.`]),
    part([r`(Tambahan) Berapa simpangan baku posisinya sepanjang satu garis tengah, $\frac{\Delta x}R$?`, r`(Extra) What is the standard deviation of its position along one diameter, $\frac{\Delta x}R$?`], '', 0.5, [r`Karena simetri $\langle x\rangle=0$ dan $\langle x^2\rangle=\langle y^2\rangle=\frac12\langle r^2\rangle=\frac{R^2}4$. Jadi $\Delta x=\frac R2$.`, r`By symmetry $\langle x\rangle=0$ and $\langle x^2\rangle=\langle y^2\rangle=\frac12\langle r^2\rangle=\frac{R^2}4$. So $\Delta x=\frac R2$.`]),
    part([r`(Tambahan) Pakai $\Delta x\,\Delta p_x\ge\frac\hbar2$. Berapa batas bawah $\Delta\theta_x$ untuk teleskop James Webb ($R=3.25$ m) di $\lambda=2.00$ µm, dalam µrad?`, r`(Extra) Use $\Delta x\,\Delta p_x\ge\frac\hbar2$. What is the lower bound on $\Delta\theta_x$ for the James Webb telescope ($R=3.25$ m) at $\lambda=2.00$ µm, in µrad?`], '', 2e-6 / (2 * PI * 3.25) * 1e6, [r`$\Delta p_x\ge\frac{\hbar}{2\Delta x}=\frac\hbar R$. Dibagi $p=\frac h\lambda$: $\Delta\theta_x\ge\frac{\hbar\lambda}{hR}=\frac{\lambda}{2\pi R}=0.0979$ µrad.`, r`$\Delta p_x\ge\frac{\hbar}{2\Delta x}=\frac\hbar R$. Divided by $p=\frac h\lambda$: $\Delta\theta_x\ge\frac{\hbar\lambda}{hR}=\frac{\lambda}{2\pi R}=0.0979$ µrad.`]),
    part([r`(Tambahan) Kriteria Rayleigh, yang berasal dari difraksi, mengatakan bahwa dua bintang masih bisa dibedakan kalau jarak sudutnya $\frac{1.22\lambda}{2R}$. Berapa kali batas dari bagian (c) nilai itu?`, r`(Extra) Rayleigh's criterion, which comes from diffraction, says that two stars can still be told apart when they are $\frac{1.22\lambda}{2R}$ apart in angle. How many times the bound of part (c) is that?`], '', 1.22 * PI, [r`$\frac{1.22\lambda}{2R}\cdot\frac{2\pi R}\lambda=1.22\pi=3.83$. Batas ketidakpastian hanya tercapai oleh gelombang berbentuk Gauss. Gelombang yang dipotong oleh tepi cermin yang tajam jauh dari bentuk itu, jadi sebaran sudutnya lebih besar.`, r`$\frac{1.22\lambda}{2R}\cdot\frac{2\pi R}\lambda=1.22\pi=3.83$. The uncertainty bound is reached only by a Gaussian wave. A wave cut off by the sharp edge of the mirror is far from that shape, so its spread of angles is larger.`]),
    part([r`(Tambahan) Alpha Centauri A berjarak $4.0\times10^{16}$ m, dan jari-jarinya $7.0\times10^8$ m. Berapa $R$ terkecil supaya batas $\Delta\theta_x$ lebih kecil daripada jari-jari sudut bintang itu di $\lambda=500$ nm, dalam m?`, r`(Extra) Alpha Centauri A is $4.0\times10^{16}$ m away, and its radius is $7.0\times10^8$ m. What is the smallest $R$ for which the bound on $\Delta\theta_x$ is below the angular radius of that star at $\lambda=500$ nm, in m?`], '', 5e-7 / (2 * PI * 7e8 / 4e16), [r`Jari-jari sudutnya $\frac{7.0\times10^8}{4.0\times10^{16}}=1.75\times10^{-8}$ rad. Dari $\frac\lambda{2\pi R}<1.75\times10^{-8}$: $R>\frac{5\times10^{-7}}{2\pi\cdot1.75\times10^{-8}}=4.55$ m.`, r`Its angular radius is $\frac{7.0\times10^8}{4.0\times10^{16}}=1.75\times10^{-8}$ rad. From $\frac\lambda{2\pi R}<1.75\times10^{-8}$: $R>\frac{5\times10^{-7}}{2\pi\cdot1.75\times10^{-8}}=4.55$ m.`]),
    part([r`Sekarang pakai jarak dari pusat seperti di soal aslinya: $\Delta r\,\Delta p_r\ge\frac\hbar2$, dengan $p_r$ komponen momentum ke arah luar. Nyatakan batas bawah $\Delta\theta$ dalam $\lambda$ dan $R$. Berapa nilainya untuk teleskop di bagian (c), dalam µrad?`, r`Now use the distance from the centre, as in the original problem: $\Delta r\,\Delta p_r\ge\frac\hbar2$, with $p_r$ the outward component of the momentum. Express the lower bound on $\Delta\theta$ in terms of $\lambda$ and $R$. What is its value for the telescope of part (c), in µrad?`], '', sqrt(18) * 2e-6 / (4 * PI * 3.25) * 1e6, [r`$\Delta p_r\ge\frac\hbar{2\Delta r}=\frac{\sqrt{18}\,\hbar}{2R}$, jadi

$$\Delta\theta\ge\frac{\Delta p_r}p=\frac{\sqrt{18}}{4\pi}\cdot\frac\lambda R=0.338\,\frac\lambda R$$

Di sini 0.208 µrad. Batas ini dua kali lebih besar daripada batas dengan $x$ karena $r$ kurang tersebar daripada $x$. Keduanya sebanding dengan $\frac\lambda R$, dan itu inti hasilnya.`, r`$\Delta p_r\ge\frac\hbar{2\Delta r}=\frac{\sqrt{18}\,\hbar}{2R}$, so

$$\Delta\theta\ge\frac{\Delta p_r}p=\frac{\sqrt{18}}{4\pi}\cdot\frac\lambda R=0.338\,\frac\lambda R$$

Here this is 0.208 µrad. The bound is twice the one with $x$ because $r$ is spread less than $x$. Both are proportional to $\frac\lambda R$, which is the essence of the result.`]),
    part([r`Kita ingin tahu dengan peluang besar apakah satu foton dari Alpha Centauri A (data di bagian (e)) datang dari belahan kiri atau belahan kanan bintang itu. Untuk itu $\Delta\theta$ harus jauh lebih kecil daripada jari-jari sudutnya. Berapa $R$, dalam m, yang membuat batas dari bagian (f) tepat sama dengan jari-jari sudut itu?`, r`We want to know with high probability whether one photon from Alpha Centauri A (data in part (e)) came from the left or the right half of that star. For this $\Delta\theta$ must be much smaller than its angular radius. What $R$, in m, makes the bound of part (f) exactly equal to that angular radius?`], '', sqrt(18) * 5e-7 / (4 * PI * 1.75e-8), [r`$R=\frac{\sqrt{18}}{4\pi}\cdot\frac{\lambda}{1.75\times10^{-8}}=0.338\cdot28.6\text{ m}=9.65$ m.

Teleskopnya harus jauh lebih besar daripada ini, jadi berpuluh-puluh meter. Tidak ada cermin tunggal sebesar itu. Untuk melihat permukaan bintang, cahaya dari beberapa teleskop yang berjauhan digabungkan.`, r`$R=\frac{\sqrt{18}}{4\pi}\cdot\frac{\lambda}{1.75\times10^{-8}}=0.338\cdot28.6\text{ m}=9.65$ m.

The telescope must be much larger than this, so tens of metres. No single mirror is that big. To see the surface of a star, the light of several telescopes far apart is combined.`])),

  exam('ku-x-einstein', 'ku-osilator', 55, ['Panas di benda padat', 'Heat in a solid'],
    [r`Kapasitas panas pada volume tetap, $C_V=\frac{dU}{dT}$, mengatakan berapa energi yang diperlukan untuk menghangatkan sebuah benda satu derajat. Fisika klasik memberi $C_V=3Nk_B$ untuk setiap benda padat dengan $N$ atom: setiap atom bisa bergetar ke tiga arah, dan setiap arah menyimpan rata-rata $k_BT$. Kenyataannya intan di suhu ruang jauh di bawah nilai itu.

**Model Einstein (bagian (a) sampai (f)).** Kristal dengan $N$ atom dianggap sebagai $3N$ osilator harmonik yang terpisah, semuanya dengan frekuensi sudut $\omega$ yang sama. Setiap osilator hanya bisa menyimpan energi dalam kelipatan bulat $\hbar\omega$, di atas energi titik nol $\frac12\hbar\omega$. Misalkan seluruh kristal punya $m$ kuanta, jadi energi termalnya $E=\hbar\omega m$. Kalau $m$ dan $N$ besar, entropinya $S$ mengikuti jumlah cara membagikan $m$ kuanta:

$$\frac S{k_B}=(3N+m)\ln(3N+m)-m\ln m+\text{tetapan}$$

Suhunya ditentukan oleh hukum pertama, $dE=T\,dS$. Tulis $\alpha=\frac{\hbar\omega}{k_BT}$. Untuk intan $\frac{\hbar\omega}{k_B}=1320$ K.

**Piston padat (bagian (g) dan (h)).** Bagian ini berdiri sendiri dan memakai fisika klasik. Sebuah silinder tegak berisi gas ideal monoatomik dengan $N$ atom. Gas itu ditutup oleh piston yang bisa bergerak tanpa gesekan. Pistonnya sendiri benda padat klasik yang juga terdiri dari $N$ atom, jadi kapasitas panasnya $3Nk_B$. Massa gasnya bisa diabaikan, dan di atas piston hampa udara. Tidak ada panas yang bertukar dengan sekelilingnya, tetapi gas dan piston selalu bersuhu sama. Dalam keseimbangan tinggi kolom gasnya $h$ dan tekanannya $P_0$.`, r`The heat capacity at constant volume, $C_V=\frac{dU}{dT}$, says how much energy is needed to warm a body by one degree. Classical physics gives $C_V=3Nk_B$ for every solid of $N$ atoms: each atom can vibrate in three directions, and each direction stores $k_BT$ on average. In reality diamond at room temperature is far below that value.

**The Einstein model (parts (a) to (f)).** A crystal of $N$ atoms is regarded as $3N$ separate harmonic oscillators, all with the same angular frequency $\omega$. Each oscillator can store energy only in whole multiples of $\hbar\omega$, above its zero-point energy $\frac12\hbar\omega$. Let the whole crystal have $m$ quanta, so that its thermal energy is $E=\hbar\omega m$. When $m$ and $N$ are large, its entropy $S$ follows from the number of ways to distribute $m$ quanta:

$$\frac S{k_B}=(3N+m)\ln(3N+m)-m\ln m+\text{constant}$$

The temperature is fixed by the first law, $dE=T\,dS$. Write $\alpha=\frac{\hbar\omega}{k_BT}$. For diamond $\frac{\hbar\omega}{k_B}=1320$ K.

**A solid piston (parts (g) and (h)).** This section stands alone and uses classical physics. A vertical cylinder holds a monatomic ideal gas of $N$ atoms. The gas is closed off by a piston that can move without friction. The piston itself is a classical solid that also consists of $N$ atoms, so its heat capacity is $3Nk_B$. The mass of the gas can be neglected, and above the piston is a vacuum. No heat is exchanged with the surroundings, but the gas and the piston always have the same temperature. In equilibrium the height of the gas column is $h$ and its pressure is $P_0$.`],
    src(r`USAPhO 2024, soal B2 (ditulis ulang dan ditambah)`, 'https://www.aapt.org/physicsteam/upload/2024-USAPhO-Exam_solutions.pdf'),
    [r`Turunkan $S$ terhadap $m$: $\frac1{k_B}\frac{dS}{dm}=\ln\frac{3N+m}m$, dan samakan dengan $\frac{\hbar\omega}{k_BT}$. Untuk piston: energi dalam totalnya $\frac32Nk_BT+3Nk_BT$, dan $dU=-P\,dV$.`, r`Differentiate $S$ with respect to $m$: $\frac1{k_B}\frac{dS}{dm}=\ln\frac{3N+m}m$, and set it equal to $\frac{\hbar\omega}{k_BT}$. For the piston: the total internal energy is $\frac32Nk_BT+3Nk_BT$, and $dU=-P\,dV$.`],
    part([r`Nyatakan $m$ dalam $N$ dan $\alpha$. Berapa rata-rata jumlah kuanta per osilator, $\langle n\rangle=\frac m{3N}$, untuk intan di 300 K?`, r`Express $m$ in terms of $N$ and $\alpha$. What is the mean number of quanta per oscillator, $\langle n\rangle=\frac m{3N}$, for diamond at 300 K?`], '', 1 / (exp(4.4) - 1), [r`Dari $dE=T\,dS$ dan $dE=\hbar\omega\,dm$ diperoleh $\frac{\hbar\omega}{k_BT}=\frac1{k_B}\frac{dS}{dm}$. Turunan entropinya $\ln(3N+m)+1-\ln m-1=\ln\frac{3N+m}m$. Jadi

$$e^\alpha=1+\frac{3N}m,\qquad m=\frac{3N}{e^\alpha-1}$$

Untuk intan $\alpha=\frac{1320}{300}=4.4$, sehingga $\langle n\rangle=\frac{1}{81.45-1}=0.01243$. Hanya sekitar satu dari 80 osilator yang bergetar di atas keadaan dasarnya.`, r`From $dE=T\,dS$ and $dE=\hbar\omega\,dm$ we get $\frac{\hbar\omega}{k_BT}=\frac1{k_B}\frac{dS}{dm}$. The derivative of the entropy is $\ln(3N+m)+1-\ln m-1=\ln\frac{3N+m}m$. So

$$e^\alpha=1+\frac{3N}m,\qquad m=\frac{3N}{e^\alpha-1}$$

For diamond $\alpha=\frac{1320}{300}=4.4$, hence $\langle n\rangle=\frac{1}{81.45-1}=0.01243$. Only about one oscillator in 80 vibrates above its ground state.`]),
    part([r`Tentukan $C_V$. Berapa $\frac{C_V}{3Nk_B}$ untuk intan di 300 K?`, r`Find $C_V$. What is $\frac{C_V}{3Nk_B}$ for diamond at 300 K?`], '', heat(4.4), [r`$U=\hbar\omega\frac{3N}{e^\alpha-1}$ ditambah energi titik nol, yang tidak bergantung pada $T$. Dengan aturan rantai dan $\frac{d\alpha}{dT}=-\frac\alpha T$:

$$C_V=\frac{dU}{dT}=3N\hbar\omega\cdot\frac{e^\alpha}{(e^\alpha-1)^2}\cdot\frac\alpha T=3Nk_B\frac{\alpha^2e^\alpha}{(e^\alpha-1)^2}$$

Untuk $\alpha=4.4$ hasilnya $\frac{4.4^2\cdot81.45}{80.45^2}=0.244$, jadi hanya seperempat nilai klasiknya. Einstein menjelaskan hal ini pada tahun 1907.`, r`$U=\hbar\omega\frac{3N}{e^\alpha-1}$ plus the zero-point energy, which does not depend on $T$. By the chain rule and $\frac{d\alpha}{dT}=-\frac\alpha T$:

$$C_V=\frac{dU}{dT}=3N\hbar\omega\cdot\frac{e^\alpha}{(e^\alpha-1)^2}\cdot\frac\alpha T=3Nk_B\frac{\alpha^2e^\alpha}{(e^\alpha-1)^2}$$

For $\alpha=4.4$ this is $\frac{4.4^2\cdot81.45}{80.45^2}=0.244$, only a quarter of the classical value. Einstein explained this in 1907.`]),
    part([r`Di suhu tinggi berlaku $\frac{C_V}{3Nk_B}\approx1-\frac{\alpha^2}{12}$ (bagian (f) menurunkannya). Di suhu berapa $C_V$ intan mencapai 90% nilai klasiknya menurut hampiran ini, dalam K?`, r`At high temperature $\frac{C_V}{3Nk_B}\approx1-\frac{\alpha^2}{12}$ (part (f) derives it). At what temperature does the $C_V$ of diamond reach 90% of its classical value by this approximation, in K?`], '', 1320 / sqrt(1.2), [r`$\frac{\alpha^2}{12}=0.1$ memberi $\alpha=\sqrt{1.2}=1.095$, jadi $T=\frac{1320}{1.095}=1205$ K.`, r`$\frac{\alpha^2}{12}=0.1$ gives $\alpha=\sqrt{1.2}=1.095$, so $T=\frac{1320}{1.095}=1205$ K.`]),
    part([r`(Tambahan) Untuk timbal $\frac{\hbar\omega}{k_B}=70$ K. Berapa $\frac{C_V}{3Nk_B}$ di 300 K?`, r`(Extra) For lead $\frac{\hbar\omega}{k_B}=70$ K. What is $\frac{C_V}{3Nk_B}$ at 300 K?`], '', heat(70 / 300), [r`$\alpha=\frac{70}{300}=0.2333$, jadi $1-\frac{0.2333^2}{12}=0.9955$. Atom timbal berat dan ikatannya lunak, sehingga $\omega$ kecil. Karena itu timbal sudah berperilaku klasik di suhu ruang.`, r`$\alpha=\frac{70}{300}=0.2333$, so $1-\frac{0.2333^2}{12}=0.9955$. Lead atoms are heavy and their bonds are soft, so $\omega$ is small. That is why lead already behaves classically at room temperature.`]),
    part([r`(Tambahan) Berapa $\alpha$ yang membuat energi termal per osilator sama dengan energi titik nolnya, $\frac12\hbar\omega$?`, r`(Extra) What $\alpha$ makes the thermal energy per oscillator equal to its zero-point energy, $\frac12\hbar\omega$?`], '', log(3), [r`Syaratnya $\frac{1}{e^\alpha-1}=\frac12$, jadi $e^\alpha=3$ dan $\alpha=\ln3=1.099$. Untuk intan itu berarti 1202 K. Di bawah suhu itu sebagian besar getarannya getaran titik nol.`, r`The condition is $\frac{1}{e^\alpha-1}=\frac12$, so $e^\alpha=3$ and $\alpha=\ln3=1.099$. For diamond that means 1202 K. Below that temperature most of its vibration is zero-point motion.`]),
    part([r`Hampiri $m$ untuk $\alpha\ll1$ sampai suku yang sebanding dengan $\alpha$. Tunjukkan bahwa $C_V\approx3Nk_B\left(1+b\,\alpha^n\right)$. Berapa $b$?`, r`Approximate $m$ for $\alpha\ll1$ up to the term proportional to $\alpha$. Show that $C_V\approx3Nk_B\left(1+b\,\alpha^n\right)$. What is $b$?`], '', -1 / 12, [r`**Langkah 1: deretnya.** $e^\alpha-1=\alpha\left(1+\frac\alpha2+\frac{\alpha^2}6+\cdots\right)$. Kebalikannya, dengan $\frac1{1+x}\approx1-x+x^2$ dan suku sampai $\alpha^2$ di dalam kurung:

$$m=\frac{3N}\alpha\left(1-\frac\alpha2-\frac{\alpha^2}6+\frac{\alpha^2}4\right)=3N\left(\frac1\alpha-\frac12+\frac\alpha{12}\right)$$

**Langkah 2: energinya.** Ganti $\alpha=\frac{\hbar\omega}{k_BT}$: $E=\hbar\omega m=3N\left(k_BT-\frac{\hbar\omega}2+\frac{(\hbar\omega)^2}{12k_BT}\right)$.

**Langkah 3: turunannya.** $C_V=\frac{dE}{dT}=3Nk_B\left(1-\frac{\alpha^2}{12}\right)$. Jadi $n=2$ dan $b=-\frac1{12}=-0.0833$.`, r`**Step 1: the series.** $e^\alpha-1=\alpha\left(1+\frac\alpha2+\frac{\alpha^2}6+\cdots\right)$. Its inverse, with $\frac1{1+x}\approx1-x+x^2$ and terms up to $\alpha^2$ in the bracket:

$$m=\frac{3N}\alpha\left(1-\frac\alpha2-\frac{\alpha^2}6+\frac{\alpha^2}4\right)=3N\left(\frac1\alpha-\frac12+\frac\alpha{12}\right)$$

**Step 2: the energy.** Insert $\alpha=\frac{\hbar\omega}{k_BT}$: $E=\hbar\omega m=3N\left(k_BT-\frac{\hbar\omega}2+\frac{(\hbar\omega)^2}{12k_BT}\right)$.

**Step 3: the derivative.** $C_V=\frac{dE}{dT}=3Nk_B\left(1-\frac{\alpha^2}{12}\right)$. So $n=2$ and $b=-\frac1{12}=-0.0833$.`]),
    part([r`Untuk silinder dengan piston padat, tekanan gas $P$ berubah kalau tinggi kolomnya berubah. Berapa $\frac{h}{P_0}\cdot\frac{dP}{dh}$ di titik keseimbangan?`, r`For the cylinder with the solid piston, the pressure $P$ of the gas changes when the height of the column changes. What is $\frac{h}{P_0}\cdot\frac{dP}{dh}$ at the equilibrium point?`], '', -11 / 9, [r`Energi dalam gas dan piston bersama $U=\left(\frac32+3\right)Nk_BT=\frac92Nk_BT$. Tidak ada panas yang masuk, jadi $dU=-P\,dV$. Dengan $PV=Nk_BT$ ruas kirinya $\frac92\,d(PV)$:

$$\frac92\left(P\,dV+V\,dP\right)=-P\,dV$$

Jadi

$$\frac{dP}{dV}=-\frac{11}9\cdot\frac PV$$

Volumenya sebanding dengan $h$, jadi $\frac h{P_0}\frac{dP}{dh}=-\frac{11}9=-1.22$. Tanpa piston yang ikut menyimpan panas nilainya $-\frac53$.`, r`The internal energy of gas and piston together is $U=\left(\frac32+3\right)Nk_BT=\frac92Nk_BT$. No heat enters, so $dU=-P\,dV$. With $PV=Nk_BT$ the left side is $\frac92\,d(PV)$:

$$\frac92\left(P\,dV+V\,dP\right)=-P\,dV$$

So

$$\frac{dP}{dV}=-\frac{11}9\cdot\frac PV$$

The volume is proportional to $h$, so $\frac h{P_0}\frac{dP}{dh}=-\frac{11}9=-1.22$. Without a piston that shares the heat it would be $-\frac53$.`]),
    part([r`Pistonnya digeser sedikit lalu dilepaskan. Nyatakan frekuensi sudut getaran kecilnya dalam $h$ dan $g$. Berapa nilainya untuk $h=0.500$ m dan $g=9.80$ m/s², dalam rad/s?`, r`The piston is displaced a little and released. Express the angular frequency of its small oscillations in terms of $h$ and $g$. What is its value for $h=0.500$ m and $g=9.80$ m/s², in rad/s?`], '', sqrt(11 * 9.8 / (9 * 0.5)), [r`Misalkan massa pistonnya $M$ dan luasnya $S$. Dalam keseimbangan $P_0S=Mg$. Kalau pistonnya naik sejauh kecil $y$, tekanannya berubah $\frac{dP}{dh}y=-\frac{11}9\frac{P_0}hy$, jadi

$$M\ddot y=-\frac{11}9\cdot\frac{P_0S}h\,y=-\frac{11}9\cdot\frac{Mg}h\,y$$

Ini persamaan osilator dengan $\omega=\sqrt{\frac{11g}{9h}}=\sqrt{\frac{11\cdot9.80}{9\cdot0.500}}=4.89$ rad/s. Massa dan luas pistonnya tidak berpengaruh.`, r`Let the mass of the piston be $M$ and its area $S$. In equilibrium $P_0S=Mg$. When the piston rises by a small $y$, the pressure changes by $\frac{dP}{dh}y=-\frac{11}9\frac{P_0}hy$, so

$$M\ddot y=-\frac{11}9\cdot\frac{P_0S}h\,y=-\frac{11}9\cdot\frac{Mg}h\,y$$

This is the equation of an oscillator with $\omega=\sqrt{\frac{11g}{9h}}=\sqrt{\frac{11\cdot9.80}{9\cdot0.500}}=4.89$ rad/s. The mass and area of the piston do not matter.`])),
];

export const QUANTUM_EXAM_TOPICS = [
  { id: 'ku-gelombang', items: WAVES }, { id: 'ku-formal', items: FORMAL }, { id: 'ku-terikat', items: BOUND },
  { id: 'ku-hamburan', items: SCATTER }, { id: 'sp-keadaan', items: SP_STATE_EXAMS }, { id: 'sp-gerak', items: SP_MOTION_EXAMS }, { id: 'sp-gabung', items: SP_PAIR_EXAMS },
  { id: 'qs-qubit', items: QS_QUBIT_EXAMS }, { id: 'qs-kendali', items: QS_CONTROL_EXAMS },
  { id: 'qs-derau', items: QS_NOISE_EXAMS }, { id: 'qs-guna', items: QS_USE_EXAMS },
  { id: 'qc-dasar', items: QC_BASE_EXAMS }, { id: 'qc-periode', items: QC_PERIOD_EXAMS }, { id: 'qc-cari', items: QC_SEARCH_EXAMS }, { id: 'qc-kode', items: QC_CODE_EXAMS },
  { id: 'pk-cahaya', items: PK_LIGHT_EXAMS }, { id: 'pk-benda', items: PK_MATTER_EXAMS }, { id: 'pk-mesin', items: PK_MACHINE_EXAMS },
  { id: 'ku-olimpiade', items: [...OLYMPIAD, ...PK_OLYMPIAD] },
];
