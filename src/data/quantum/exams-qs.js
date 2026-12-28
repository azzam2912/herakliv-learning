// Exam problems of the quantum engineering lessons; format in ../circuits/exam.js. Numbers inside the solutions
// are computed here too. tests/qsystems.js works out every answer a second way.
import { exam, part, r } from '../circuits/exam.js';
import { h2, keyRate, majority } from './graphs-qs.js';

const { PI, acos, asin, atan, ceil, cos, exp, floor, hypot, log, log2, sin, sqrt } = Math;
const deg = PI / 180;
const f = (x, d = 3) => String(Number(x.toPrecision(d)));
const root = (g, a, b) => { const up = g(a) < 0; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if ((g(m) < 0) === up) a = m; else b = m; } return (a + b) / 2; };
/** Standard normal tail, by Simpson's rule. */
const tail = (x) => { const n = 400; const d = 9 / n; let s = 0; for (let i = 0; i <= n; i++) s += (i % n ? (i % 2 ? 4 : 2) : 1) * exp(-((x + i * d) ** 2) / 2); return (s * d) / 3 / sqrt(2 * PI); };
const MK = 47.99243; // h/k_B in mK per GHz

const warm = exp((MK * 5) / 60);
const arrow = [0.454, -0.398, 0.48]; const size = hypot(...arrow);
const spin = 2 * acos(cos(PI / 8) ** 2) / deg;
const steps = (() => { let n = 2; while (cos(PI / (2 * n)) ** (2 * n) < 0.9) n++; return n; })();
const [c35, s35, c25, s25] = [cos(35 * deg), sin(35 * deg), cos(25 * deg), sin(25 * deg)];
const EJ = 5.02 ** 2 / 1.76;
const lag = 4 * atan(1.6) / deg;
const readError = (t) => tail(sqrt(t / 80)) + t / 80000;
const readBest = root((t) => exp(-t / 160) / (2 * sqrt(2 * PI * t * 80)) - 1 / 80000, 200, 3000) ;
const T1 = 45 / log(2); const Tphi = 1 / (1 / 50 - 1 / (2 * T1));
const lengthAt = (t) => hypot(exp(-t / 50), 1 - exp(-t / T1));
const dip = root((t) => -exp((-2 * t) / 50) / 50 + ((1 - exp(-t / T1)) * exp(-t / T1)) / T1, 5, 60);
const pRef = (0.29 / 0.472) ** 0.01; const pX = (0.24 / 0.472) ** 0.01; const rX = (1 - pX / pRef) / 2;
const decay = 0.5 - (exp(-0.03 / 100) + 2 * exp(-0.03 / 80)) / 6;
const over = acos(1 - 3 * (rX - decay));
const eta80 = 0.2 * 10 ** -1.6; const Q80 = (0.5e-6 + 0.01 * eta80) / (1e-6 + eta80);
const theta = asin(2 ** -10);
const reach = root((L) => keyRate(L, 1e-6), 50, 400);

export const QS_QUBIT_EXAMS = [
  exam('qs-x-ruang', 'qs-ruang', 30, ['Menandingi superkomputer', 'Taking on a supercomputer'],
    [r`Keadaan $n$ qubit ditulis dengan $2^n$ amplitudo. Superkomputer yang meniru sebuah komputer kuantum harus menyimpan semua amplitudo itu. Soal ini membandingkan keduanya.

**Superkomputernya.** Memorinya $10^{15}$ byte, dan ia memindahkan $10^{16}$ byte per detik antara memori dan prosesor. Setiap amplitudo disimpan dalam 8 byte. Satu gerbang satu qubit mengubah semua amplitudo, jadi setiap amplitudo harus dibaca sekali **dan** ditulis sekali. Waktu untuk menghitungnya sendiri diabaikan.

**Chip kuantumnya.** Qubitnya punya frekuensi $f=5$ GHz, jadi selisih energi antara $|1\rangle$ dan $|0\rangle$ adalah $hf$. Satu gerbang memakan 20 ns. Chipnya hanya sedingin $T=60$ mK. Karena itu setiap qubit punya peluang $P_1$ untuk mulai di $|1\rangle$, bukan di $|0\rangle$, dengan perbandingan Boltzmann $\frac{P_1}{P_0}=e^{-hf/k_BT}$. Pakai $\frac h{k_B}=47.99$ mK/GHz.`,
      r`The state of $n$ qubits is written with $2^n$ amplitudes. A supercomputer that imitates a quantum computer has to store all these amplitudes. This problem compares the two.

**The supercomputer.** Its memory is $10^{15}$ bytes, and it moves $10^{16}$ bytes per second between memory and processor. Each amplitude is stored in 8 bytes. A one-qubit gate changes all amplitudes, so every amplitude must be read once **and** written once. The time for the arithmetic itself is neglected.

**The quantum chip.** Its qubits have the frequency $f=5$ GHz, so the energy difference between $|1\rangle$ and $|0\rangle$ is $hf$. One gate takes 20 ns. The chip only gets as cold as $T=60$ mK. Each qubit therefore has a probability $P_1$ of starting in $|1\rangle$ instead of $|0\rangle$, with the Boltzmann ratio $\frac{P_1}{P_0}=e^{-hf/k_BT}$. Use $\frac h{k_B}=47.99$ mK/GHz.`], {},
    [r`Untuk bagian (b), hitung dahulu jumlah byte seluruh keadaan, lalu kalikan dua. Untuk (f), ingat batas dari bab ini: peluang membaca dengan benar satu dari $N$ pesan paling besar $\frac dN$, dengan $d$ dimensi ruang keadaannya.`, r`For part (b), first work out the number of bytes of the whole state, then multiply by two. For (f), remember the bound of this chapter: the probability of reading one of $N$ messages correctly is at most $\frac dN$, where $d$ is the dimension of the state space.`],
    part([r`Berapa jumlah qubit terbesar yang keadaannya muat di memori superkomputer itu?`, r`What is the largest number of qubits whose state fits in the memory of the supercomputer?`], '', floor(log2(1e15 / 8)), [r`Keadaan $n$ qubit memerlukan $8\cdot2^n$ byte. Syaratnya $8\cdot2^n\le10^{15}$, jadi $n\le\log_2\frac{10^{15}}8=${f(log2(1e15 / 8), 4)}$. Bilangan bulat terbesar yang memenuhinya adalah 46.`, r`The state of $n$ qubits needs $8\cdot2^n$ bytes. The condition is $8\cdot2^n\le10^{15}$, so $n\le\log_2\frac{10^{15}}8=${f(log2(1e15 / 8), 4)}$. The largest integer that satisfies it is 46.`], 0),
    part([r`Untuk jumlah qubit dari (a), berapa lama superkomputer itu mengerjakan satu gerbang satu qubit?`, r`For the number of qubits of (a), how long does the supercomputer take for one one-qubit gate?`], 's', (2 * 8 * 2 ** 46) / 1e16, [r`Seluruh keadaan berisi $8\cdot2^{46}$ byte, dan semuanya dibaca dan ditulis. Waktunya

$$\frac{2\cdot8\cdot2^{46}}{10^{16}}=${f((16 * 2 ** 46) / 1e16)}\text{ s}$$

Chip kuantumnya memerlukan 20 ns untuk gerbang yang sama.`, r`The whole state has $8\cdot2^{46}$ bytes, and all of them are read and written. The time is

$$\frac{2\cdot8\cdot2^{46}}{10^{16}}=${f((16 * 2 ** 46) / 1e16)}\text{ s}$$

The quantum chip needs 20 ns for the same gate.`]),
    part([r`Sebuah rangkaian punya 20 lapis, dan setiap lapis berisi satu gerbang satu qubit pada setiap qubit. Superkomputernya mengerjakan gerbang itu satu per satu. Berapa lama seluruh simulasinya?`, r`A circuit has 20 layers, and each layer contains one one-qubit gate on every qubit. The supercomputer does these gates one after the other. How long does the whole simulation take?`], 's', (20 * 46 * 16 * 2 ** 46) / 1e16, [r`Ada $20\cdot46=920$ gerbang. Dikalikan dengan hasil (b), waktunya ${f((920 * 16 * 2 ** 46) / 1e16)} s.`, r`There are $20\cdot46=920$ gates. Multiplied by the result of (b), the time is ${f((920 * 16 * 2 ** 46) / 1e16)} s.`]),
    part([r`Sekarang chip kuantumnya, dengan 46 qubit juga. Rata-rata berapa qubit yang mulai di $|1\rangle$ karena panas?`, r`Now the quantum chip, also with 46 qubits. How many qubits start in $|1\rangle$ on average because of heat?`], '', 46 / (1 + warm), [r`**Peluang untuk satu qubit.** $\frac{hf}{k_BT}=\frac{47.99\cdot5}{60}=${f(log(warm))}$. Dari $P_0+P_1=1$ dan perbandingan Boltzmann, $P_1=\frac1{1+e^{hf/k_BT}}=${f(100 / (1 + warm))}\%$.

**Untuk semua qubit.** Rata-ratanya $46P_1=${f(46 / (1 + warm))}$.`, r`**The probability for one qubit.** $\frac{hf}{k_BT}=\frac{47.99\cdot5}{60}=${f(log(warm))}$. From $P_0+P_1=1$ and the Boltzmann ratio, $P_1=\frac1{1+e^{hf/k_BT}}=${f(100 / (1 + warm))}\%$.

**For all qubits.** The mean is $46P_1=${f(46 / (1 + warm))}$.`]),
    part([r`Berapa peluang bahwa semua 46 qubit mulai di $|0\rangle$?`, r`What is the probability that all 46 qubits start in $|0\rangle$?`], '%', 100 * (1 + 1 / warm) ** -46, [r`Qubit-qubitnya tidak saling bergantung, jadi peluangnya $(1-P_1)^{46}=${f(100 * (1 + 1 / warm) ** -46)}\%$.

Lebih dari setengah percobaannya sudah salah sebelum gerbang yang pertama. Obatnya adalah **reset aktif**: setiap qubit diukur dahulu, dan dibalik kalau hasilnya 1.`, r`The qubits are independent, so the probability is $(1-P_1)^{46}=${f(100 * (1 + 1 / warm) ** -46)}\%$.

More than half of the runs are wrong before the first gate. The cure is **active reset**: every qubit is measured first, and flipped if the result is 1.`]),
    part([r`Seseorang memilih satu dari 20 pesan secara acak, menyimpannya di keadaan 3 qubit, lalu orang lain mengukur ketiga qubit itu untuk mengetahui pesannya. Berapa peluang terbesar bahwa ia mendapat pesan yang benar?`, r`Somebody picks one of 20 messages at random and stores it in the state of 3 qubits. Another person then measures the three qubits to find out the message. What is the largest possible probability of getting the right message?`], '', 0.4, [r`Tiga qubit punya ruang keadaan dengan dimensi $d=2^3=8$, dan ada $N=20$ pesan. Batasnya $\frac dN=\frac8{20}=0.4$.

Dengan 3 bit biasa hasilnya sama: 8 pesan bisa dibedakan, dan 12 yang lain tidak. Walaupun keadaan qubitnya kontinu, yang bisa dibaca darinya tidak lebih banyak.`, r`Three qubits have a state space of dimension $d=2^3=8$, and there are $N=20$ messages. The bound is $\frac dN=\frac8{20}=0.4$.

With 3 ordinary bits the result is the same: 8 messages can be told apart, and the other 12 cannot. Although the state of the qubits is continuous, no more can be read from it.`])),

  exam('qs-x-bloch', 'qs-bloch', 30, ['Mencari panahnya', 'Finding the arrow'],
    [r`Sebuah alat menyiapkan qubit, selalu dengan cara yang sama. Kita ingin mengetahui vektor Bloch-nya, $\mathbf r=(r_x,r_y,r_z)$. Satu qubit hanya bisa diukur sekali, jadi alat itu dijalankan 12 000 kali. Mencari sebuah keadaan dengan cara ini disebut **tomografi**.

Qubit-qubitnya dibagi menjadi tiga kelompok yang masing-masing berisi 4000. Kelompok pertama diukur di sumbu $x$, yang kedua di sumbu $y$, dan yang ketiga di sumbu $z$. Setiap pengukuran memberi $+1$ atau $-1$. Jumlah hasil $+1$:

| Sumbu | $x$ | $y$ | $z$ |
| Hasil $+1$ | 2908 | 1204 | 2960 |

Untuk pengukuran di sepanjang sebuah arah $\mathbf n$ dengan panjang 1, peluang hasil $+1$ adalah $P=\frac{1+\mathbf n\cdot\mathbf r}2$. Rumus ini juga berlaku kalau panahnya lebih pendek dari 1, yaitu kalau alatnya bising. Kecuali di bagian (e), anggap perbandingan yang terukur sama dengan peluangnya.`,
      r`A device prepares qubits, always in the same way. We want to know their Bloch vector, $\mathbf r=(r_x,r_y,r_z)$. One qubit can be measured only once, so the device is run 12 000 times. Finding a state in this way is called **tomography**.

The qubits are divided into three groups of 4000. The first group is measured along the $x$ axis, the second along $y$, and the third along $z$. Every measurement gives $+1$ or $-1$. The numbers of results $+1$ are:

| Axis | $x$ | $y$ | $z$ |
| Results $+1$ | 2908 | 1204 | 2960 |

For a measurement along a direction $\mathbf n$ of length 1, the probability of the result $+1$ is $P=\frac{1+\mathbf n\cdot\mathbf r}2$. This formula also holds if the arrow is shorter than 1, that is, if the device is noisy. Except in part (e), take the measured fractions to be equal to the probabilities.`], {},
    [r`Untuk pengukuran di sepanjang sebuah sumbu, rumusnya menjadi $r=2P-1$. Untuk (f), pikirkan ke mana putaran 90° mengelilingi $y$ membawa sumbu $x$ dan $z$.`, r`For a measurement along an axis, the formula becomes $r=2P-1$. For (f), think about where a turn of 90° about $y$ takes the $x$ and $z$ axes.`],
    part([r`Berapa $r_x$?`, r`What is $r_x$?`], '', 0.454, [r`Perbandingan hasil $+1$ di sumbu $x$ adalah $P=\frac{2908}{4000}=0.727$, jadi $r_x=2P-1=0.454$.

Dengan cara yang sama $r_y=2\cdot0.301-1=-0.398$ dan $r_z=2\cdot0.74-1=0.48$.`, r`The fraction of results $+1$ along $x$ is $P=\frac{2908}{4000}=0.727$, so $r_x=2P-1=0.454$.

In the same way $r_y=2\cdot0.301-1=-0.398$ and $r_z=2\cdot0.74-1=0.48$.`]),
    part([r`Berapa panjang panahnya, $|\mathbf r|$?`, r`What is the length of the arrow, $|\mathbf r|$?`], '', size, [r`$|\mathbf r|=\sqrt{0.454^2+0.398^2+0.48^2}=${f(size)}$.

Panjangnya kurang dari 1. Jadi alatnya tidak menghasilkan keadaan yang murni.`, r`$|\mathbf r|=\sqrt{0.454^2+0.398^2+0.48^2}=${f(size)}$.

The length is below 1. So the device does not produce a pure state.`]),
    part([r`Berapa sudut $\theta$ antara panah itu dan sumbu $z$ positif?`, r`What is the angle $\theta$ between this arrow and the positive $z$ axis?`], '°', acos(0.48 / size) / deg, [r`Komponen $z$ sebuah vektor adalah panjangnya kali $\cos\theta$. Jadi $\cos\theta=\frac{0.48}{${f(size)}}$ dan $\theta=${f(acos(0.48 / size) / deg)}^\circ$.`, r`The $z$ component of a vector is its length times $\cos\theta$. So $\cos\theta=\frac{0.48}{${f(size)}}$ and $\theta=${f(acos(0.48 / size) / deg)}^\circ$.`]),
    part([r`Sekarang arah ukurnya $\mathbf n$ boleh dipilih bebas. Berapa peluang terbesar untuk hasil $+1$?`, r`Now the direction of measurement $\mathbf n$ may be chosen freely. What is the largest probability of the result $+1$?`], '', (1 + size) / 2, [r`$\mathbf n\cdot\mathbf r$ paling besar kalau $\mathbf n$ searah dengan panahnya, dan nilainya lalu $|\mathbf r|$. Peluangnya $\frac{1+${f(size)}}2=${f((1 + size) / 2)}$.

Untuk keadaan murni nilainya 1: selalu ada satu arah dengan hasil yang pasti.`, r`$\mathbf n\cdot\mathbf r$ is largest when $\mathbf n$ points along the arrow, and is then $|\mathbf r|$. The probability is $\frac{1+${f(size)}}2=${f((1 + size) / 2)}$.

For a pure state it would be 1: there is always one direction with a certain result.`]),
    part([r`Nilai $r_x$ dari (a) hanya taksiran, karena jumlah pengukurannya terbatas. Berapa simpangan baku taksiran itu?`, r`The value of $r_x$ from (a) is only an estimate, because the number of measurements is limited. What is the standard error of this estimate?`], '', sqrt((1 - 0.454 ** 2) / 4000), [r`Perbandingan hasil $+1$ dari $N=4000$ pengukuran punya simpangan baku $\sqrt{\frac{P(1-P)}N}$. Karena $r_x=2P-1$, simpangannya dua kali lebih besar:

$$2\sqrt{\frac{P(1-P)}{4000}}=\sqrt{\frac{1-r_x^2}{4000}}=${f(sqrt((1 - 0.454 ** 2) / 4000))}$$

Langkah terakhir memakai $4P(1-P)=1-r_x^2$.`, r`The fraction of results $+1$ in $N=4000$ measurements has the standard error $\sqrt{\frac{P(1-P)}N}$. As $r_x=2P-1$, its error is twice as large:

$$2\sqrt{\frac{P(1-P)}{4000}}=\sqrt{\frac{1-r_x^2}{4000}}=${f(sqrt((1 - 0.454 ** 2) / 4000))}$$

The last step uses $4P(1-P)=1-r_x^2$.`]),
    part([r`Sebelum diukur, qubitnya diputar 90° mengelilingi sumbu $y$, sehingga sumbu $z$ dibawa ke sumbu $x$. Lalu qubit itu diukur di sumbu $z$. Berapa peluang mendapat $|0\rangle$, yaitu hasil $+1$?`, r`Before it is measured, the qubit is turned by 90° about the $y$ axis, so that the $z$ axis is taken to the $x$ axis. Then the qubit is measured along $z$. What is the probability of getting $|0\rangle$, that is, the result $+1$?`], '', 0.273, [r`Putaran itu membawa sumbu $z$ ke $x$, dan sumbu $x$ ke $-z$. Komponen $z$ yang baru karena itu $r_z'=-r_x=-0.454$. Peluangnya $\frac{1-0.454}2=0.273$.

Jadi mengukur $z$ setelah putaran sama dengan mengukur $x$ sebelumnya, dengan tanda terbalik. Mesin yang sebenarnya hanya bisa mengukur di sumbu $z$, dan beginilah cara mereka mengukur sumbu yang lain.`, r`The turn takes the $z$ axis to $x$, and the $x$ axis to $-z$. The new $z$ component is therefore $r_z'=-r_x=-0.454$. The probability is $\frac{1-0.454}2=0.273$.

So measuring $z$ after the turn is the same as measuring $x$ before it, with the sign reversed. Real machines can only measure along $z$, and this is how they measure the other axes.`])),

  exam('qs-x-gerbang', 'qs-gerbang', 35, ['Menyusun gerbang', 'Assembling gates'],
    [r`Sebuah mesin hanya bisa mengerjakan beberapa gerbang satu qubit: $H$, $T$, $S$, $\sqrt X$, dan $R_z(\varphi)$ dengan sudut berapa pun. Semua gerbang lain harus disusun darinya. Setiap gerbang adalah sebuah putaran vektor Bloch:

| Gerbang | Sumbu putar | Sudut |
| $H$ | $\frac{x+z}{\sqrt2}$ | 180° |
| $T$ | $z$ | 45° |
| $S$ | $z$ | 90° |
| $\sqrt X$ | $x$ | 90° |
| $R_z(\varphi)$ | $z$ | $\varphi$ |

Tulisan $TH$ berarti $H$ dikerjakan dahulu, lalu $T$. Dua putaran yang berurutan, dengan sudut $\alpha$ dan $\beta$ dan sumbu $\mathbf m$ dan $\mathbf n$, bersama-sama menjadi satu putaran dengan sudut $\Theta$:

$$\cos\frac\Theta2=\cos\frac\alpha2\cos\frac\beta2-\sin\frac\alpha2\sin\frac\beta2\,\mathbf m\cdot\mathbf n$$

Kalau $\cos\frac\Theta2$ negatif, pakai nilai mutlaknya. Itu putaran yang sama, dilihat dari ujung sumbu yang lain, sehingga sudutnya selalu antara 0 dan 180°.`,
      r`A machine can only do a few one-qubit gates: $H$, $T$, $S$, $\sqrt X$, and $R_z(\varphi)$ with any angle. All other gates must be assembled from these. Every gate is a rotation of the Bloch vector:

| Gate | Axis | Angle |
| $H$ | $\frac{x+z}{\sqrt2}$ | 180° |
| $T$ | $z$ | 45° |
| $S$ | $z$ | 90° |
| $\sqrt X$ | $x$ | 90° |
| $R_z(\varphi)$ | $z$ | $\varphi$ |

The notation $TH$ means that $H$ is done first, then $T$. Two rotations in a row, with the angles $\alpha$ and $\beta$ and the axes $\mathbf m$ and $\mathbf n$, together make one rotation by the angle $\Theta$:

$$\cos\frac\Theta2=\cos\frac\alpha2\cos\frac\beta2-\sin\frac\alpha2\sin\frac\beta2\,\mathbf m\cdot\mathbf n$$

If $\cos\frac\Theta2$ is negative, use its absolute value. This is the same rotation, seen from the other end of the axis, so that the angle is always between 0 and 180°.`], {},
    [r`Sumbu $H$ dan sumbu $z$ membentuk sudut 45°, jadi $\mathbf m\cdot\mathbf n=\frac1{\sqrt2}$. Untuk (c), ikuti panahnya gerbang demi gerbang. Untuk (d), hanya nilai mutlak elemen matriksnya yang diperlukan.`, r`The axis of $H$ and the $z$ axis make an angle of 45°, so $\mathbf m\cdot\mathbf n=\frac1{\sqrt2}$. For (c), follow the arrow gate by gate. For (d), only the absolute values of the matrix elements are needed.`],
    part([r`Gerbang $TH$ sebuah putaran juga. Berapa derajat sudutnya?`, r`The gate $TH$ is a rotation too. What is its angle in degrees?`], '°', 2 * acos(sin(PI / 8) / sqrt(2)) / deg, [r`Untuk $H$: $\alpha=180^\circ$, jadi $\cos\frac\alpha2=0$ dan $\sin\frac\alpha2=1$. Untuk $T$: $\frac\beta2=22.5^\circ$. Suku pertama di rumusnya hilang:

$$\left|\cos\frac\Theta2\right|=\frac{\sin22.5^\circ}{\sqrt2}=0.2706$$

Jadi $\Theta=${f(2 * acos(sin(PI / 8) / sqrt(2)) / deg, 4)}^\circ$.`, r`For $H$: $\alpha=180^\circ$, so $\cos\frac\alpha2=0$ and $\sin\frac\alpha2=1$. For $T$: $\frac\beta2=22.5^\circ$. The first term of the formula disappears:

$$\left|\cos\frac\Theta2\right|=\frac{\sin22.5^\circ}{\sqrt2}=0.2706$$

So $\Theta=${f(2 * acos(sin(PI / 8) / sqrt(2)) / deg, 4)}^\circ$.`]),
    part([r`Gerbang $SH$ diulang beberapa kali. Berapa kali paling sedikit supaya setiap keadaan kembali ke semula, kalau fase bersama tidak dihitung?`, r`The gate $SH$ is repeated several times. How many times, at the least, until every state is back where it started, not counting an overall phase?`], '', 3, [r`Dengan cara yang sama $\left|\cos\frac\Theta2\right|=\frac{\sin45^\circ}{\sqrt2}=\frac12$, jadi $\Theta=120^\circ$. Tiga putaran sebesar 120° menjadi satu putaran penuh. Jawabannya 3.`, r`In the same way $\left|\cos\frac\Theta2\right|=\frac{\sin45^\circ}{\sqrt2}=\frac12$, so $\Theta=120^\circ$. Three rotations by 120° make one full turn. The answer is 3.`], 0),
    part([r`Sebuah qubit mulai di $|0\rangle$. Berturut-turut dikerjakan $\sqrt X$, $R_z(50^\circ)$, dan $\sqrt X$ lagi. Berapa peluang membaca $|1\rangle$?`, r`A qubit starts in $|0\rangle$. Then $\sqrt X$, $R_z(50^\circ)$ and again $\sqrt X$ are applied. What is the probability of reading $|1\rangle$?`], '', (1 + cos(50 * deg)) / 2, [r`**Gerbang pertama.** Panahnya mulai di $(0,0,1)$. Putaran 90° mengelilingi $x$ membawanya ke $(0,-1,0)$.

**Gerbang kedua.** Putaran 50° mengelilingi $z$ membawanya ke $(\sin50^\circ,-\cos50^\circ,0)$.

**Gerbang ketiga.** Putaran mengelilingi $x$ membawa $y$ ke $z$, jadi $r_z=-\cos50^\circ$.

**Peluangnya.** $P_1=\frac{1-r_z}2=\frac{1+\cos50^\circ}2=${f((1 + cos(50 * deg)) / 2)}$. Sudut di gerbang $R_z$ karena itu mengatur hasil bacaannya, walaupun $R_z$ sendiri tidak mengubah peluang apa pun.`, r`**The first gate.** The arrow starts at $(0,0,1)$. A turn by 90° about $x$ takes it to $(0,-1,0)$.

**The second gate.** A turn by 50° about $z$ takes it to $(\sin50^\circ,-\cos50^\circ,0)$.

**The third gate.** The turn about $x$ takes $y$ to $z$, so $r_z=-\cos50^\circ$.

**The probability.** $P_1=\frac{1-r_z}2=\frac{1+\cos50^\circ}2=${f((1 + cos(50 * deg)) / 2)}$. So the angle of the gate $R_z$ controls the reading, although $R_z$ alone does not change any probability.`]),
    part([r`Setiap gerbang satu qubit bisa ditulis $U=e^{i\alpha}R_z(\beta)R_y(\gamma)R_z(\delta)$. Berapa $\gamma$, antara 0 dan 180°, untuk $U=\begin{bmatrix}0.6&-0.8e^{i70^\circ}\\0.8&0.6e^{i70^\circ}\end{bmatrix}$?`, r`Every one-qubit gate can be written as $U=e^{i\alpha}R_z(\beta)R_y(\gamma)R_z(\delta)$. What is $\gamma$, between 0 and 180°, for $U=\begin{bmatrix}0.6&-0.8e^{i70^\circ}\\0.8&0.6e^{i70^\circ}\end{bmatrix}$?`], '°', 2 * acos(0.6) / deg, [r`Gerbang $R_z$ dan fase $e^{i\alpha}$ hanya mengubah fase elemen matriksnya. Nilai mutlaknya berasal dari $R_y(\gamma)$, dengan $\cos\frac\gamma2$ di kiri atas. Jadi $\cos\frac\gamma2=0.6$, dan $\gamma=${f(2 * acos(0.6) / deg, 4)}^\circ$.

Sudut yang lain didapat dari fase elemennya: $\beta=0$, $\delta=70^\circ$, dan $\alpha=35^\circ$.`, r`The gates $R_z$ and the phase $e^{i\alpha}$ change only the phases of the matrix elements. Their absolute values come from $R_y(\gamma)$, with $\cos\frac\gamma2$ in the top left corner. So $\cos\frac\gamma2=0.6$, and $\gamma=${f(2 * acos(0.6) / deg, 4)}^\circ$.

The other angles follow from the phases of the elements: $\beta=0$, $\delta=70^\circ$ and $\alpha=35^\circ$.`]),
    part([r`Di mesin ini setiap gerbang satu qubit ditulis dengan dua $\sqrt X$ dan beberapa $R_z$. Setiap $\sqrt X$ gagal dengan peluang $3\times10^{-4}$, tidak bergantung pada yang lain. $R_z$ dikerjakan dengan menggeser fase pulsa berikutnya, jadi tidak pernah gagal. Berapa peluang bahwa 500 gerbang sembarang pada satu qubit tidak satu pun gagal?`, r`On this machine every one-qubit gate is written with two $\sqrt X$ and some $R_z$. Each $\sqrt X$ fails with the probability $3\times10^{-4}$, independently of the others. $R_z$ is done by shifting the phase of the following pulses, so it never fails. What is the probability that none of 500 arbitrary gates on one qubit fails?`], '', (1 - 3e-4) ** 1000, [r`Ada $2\cdot500=1000$ gerbang $\sqrt X$, dan semuanya harus berhasil: $(1-0.0003)^{1000}=${f((1 - 3e-4) ** 1000)}$.`, r`There are $2\cdot500=1000$ gates $\sqrt X$, and all must succeed: $(1-0.0003)^{1000}=${f((1 - 3e-4) ** 1000)}$.`]),
    part([r`Gerbang $THTH$ adalah putaran sebesar 62.7994° mengelilingi sebuah sumbu yang tetap. Gerbang itu diulang 23 kali. Berapa derajat selisih sudut totalnya dari kelipatan 360° yang terdekat?`, r`The gate $THTH$ is a rotation by 62.7994° about a fixed axis. It is repeated 23 times. By how many degrees does the total angle differ from the nearest multiple of 360°?`], '°', 23 * spin - 1440, [r`$23\cdot62.7994^\circ=1444.39^\circ$, dan $4\cdot360^\circ=1440^\circ$. Selisihnya ${f(23 * spin - 1440)}°.

Dari gerbang yang memutar jauh kita mendapat putaran yang kecil. Sudut 62.7994° bukan pecahan rasional dari 360°, jadi dengan mengulang cukup sering setiap sudut bisa didekati sedekat yang kita mau. Karena itu $H$ dan $T$ cukup untuk semua gerbang satu qubit.`, r`$23\cdot62.7994^\circ=1444.39^\circ$, and $4\cdot360^\circ=1440^\circ$. The difference is ${f(23 * spin - 1440)}°.

From gates that turn far we have obtained a small rotation. The angle 62.7994° is not a rational fraction of 360°, so by repeating often enough every angle can be approached as closely as we like. This is why $H$ and $T$ are enough for all one-qubit gates.`])),

  exam('qs-x-aturan', 'qs-aturan', 30, ['Menuntun qubit dengan mengukurnya', 'Leading a qubit by measuring it'],
    [r`Pengukuran mengubah keadaan sebuah qubit. Setelah hasil $+1$ di sepanjang sebuah sumbu, panah Bloch-nya menunjuk ke sumbu itu. Jadi pengukuran bisa dipakai untuk **menuntun** sebuah qubit.

Semua sumbu ukur di bagian (a) sampai (c) berada di satu bidang yang memuat sumbu $z$. Setiap sumbu disebut dengan sudutnya dari $z$, jadi $|0\rangle$ ada di 0° dan $|1\rangle$ di 180°. Kalau panah yang murni membentuk sudut $\Theta$ dengan sumbu ukurnya, peluang hasil $+1$ adalah $\cos^2\frac\Theta2$.

Kalau sebuah pengukuran dilakukan tetapi hasilnya tidak dilihat, kita harus merata-ratakan kedua kemungkinannya. Panahnya lalu menjadi **proyeksi** panah lama pada sumbu ukurnya, jadi panjangnya dikalikan $\cos\Theta$.`,
      r`A measurement changes the state of a qubit. After the result $+1$ along an axis, its Bloch arrow points along that axis. So measurements can be used to **lead** a qubit.

All axes of measurement in parts (a) to (c) lie in one plane that contains the $z$ axis. Each axis is named by its angle from $z$, so $|0\rangle$ is at 0° and $|1\rangle$ at 180°. If a pure arrow makes the angle $\Theta$ with the axis of measurement, the probability of the result $+1$ is $\cos^2\frac\Theta2$.

If a measurement is made but its result is not looked at, we have to average over the two possibilities. The arrow then becomes the **projection** of the old arrow onto the axis of measurement, so its length is multiplied by $\cos\Theta$.`], {},
    [r`Untuk panah yang lebih pendek dari 1 pakai $P=\frac{1+\mathbf n\cdot\mathbf r}2$. Bagian (c) tidak punya rumus tertutup: mulai dengan taksiran $\cos x\approx1-\frac{x^2}2$, lalu periksa bilangan bulat di dekatnya.`, r`For an arrow shorter than 1 use $P=\frac{1+\mathbf n\cdot\mathbf r}2$. Part (c) has no closed formula: start with the estimate $\cos x\approx1-\frac{x^2}2$, then check the integers nearby.`],
    part([r`Sebuah qubit di $|0\rangle$ diukur berturut-turut di sumbu 40°, 80°, dan 120°. Berapa peluang bahwa ketiga hasilnya $+1$?`, r`A qubit in $|0\rangle$ is measured along the axes at 40°, 80° and 120°, one after the other. What is the probability that all three results are $+1$?`], '', cos(20 * deg) ** 6, [r`Setelah setiap hasil $+1$ panahnya berada di sumbu yang baru saja diukur. Jadi setiap pengukuran berjarak $\Theta=40^\circ$ dari panahnya, dengan peluang $\cos^220^\circ$. Untuk ketiganya: $\cos^620^\circ=${f(cos(20 * deg) ** 6)}$.

Kalau qubitnya langsung diukur di 120°, peluangnya hanya $\cos^260^\circ=0.25$. Dua pengukuran di tengah menuntunnya ke sana.`, r`After each result $+1$ the arrow lies along the axis just measured. So every measurement is at $\Theta=40^\circ$ from the arrow, with the probability $\cos^220^\circ$. For all three: $\cos^620^\circ=${f(cos(20 * deg) ** 6)}$.

If the qubit is measured at 120° directly, the probability is only $\cos^260^\circ=0.25$. The two measurements in between lead it there.`]),
    part([r`Percobaannya sama, tetapi tidak ada yang melihat hasil di 40° dan 80°. Berapa peluang bahwa hasil di 120° adalah $+1$?`, r`The experiment is the same, but nobody looks at the results at 40° and 80°. What is the probability that the result at 120° is $+1$?`], '', (1 + cos(40 * deg) ** 3) / 2, [r`Setiap pengukuran yang tidak dilihat memendekkan panahnya $\cos40^\circ$ kali. Setelah dua pengukuran panjangnya $\cos^240^\circ$, di sumbu 80°. Proyeksinya pada sumbu 120° adalah $\cos^340^\circ=${f(cos(40 * deg) ** 3)}$. Peluangnya

$$\frac{1+${f(cos(40 * deg) ** 3)}}2=${f((1 + cos(40 * deg) ** 3) / 2)}$$

Nilai ini lebih besar dari (a), karena sekarang jalan yang melewati hasil $-1$ juga dihitung.`, r`Every measurement that is not looked at shortens the arrow by the factor $\cos40^\circ$. After two measurements its length is $\cos^240^\circ$, along the axis at 80°. Its projection onto the axis at 120° is $\cos^340^\circ=${f(cos(40 * deg) ** 3)}$. The probability is

$$\frac{1+${f(cos(40 * deg) ** 3)}}2=${f((1 + cos(40 * deg) ** 3) / 2)}$$

This is larger than (a), because the routes with results $-1$ now count as well.`]),
    part([r`Sebuah qubit dituntun dari $|0\rangle$ ke $|1\rangle$ dengan $N$ pengukuran, di sumbu $\frac{180^\circ}N$, $2\cdot\frac{180^\circ}N$, dan seterusnya sampai 180°. Berapa $N$ terkecil supaya semua hasilnya $+1$ dengan peluang paling sedikit 90%?`, r`A qubit is led from $|0\rangle$ to $|1\rangle$ by $N$ measurements, along the axes $\frac{180^\circ}N$, $2\cdot\frac{180^\circ}N$, and so on up to 180°. What is the smallest $N$ for which all results are $+1$ with a probability of at least 90%?`], '', steps, [r`Setiap langkah berjarak $\Theta=\frac{180^\circ}N$, jadi peluang semuanya $+1$ adalah $\cos^{2N}\frac{90^\circ}N$.

**Taksiran.** Untuk $N$ besar $\cos^{2N}\frac\pi{2N}\approx1-\frac{\pi^2}{4N}$. Supaya nilainya 0.9 diperlukan $N\approx25$.

**Nilai tepatnya.** Dengan mencoba bilangan bulat di sekitarnya, $N$ terkecil yang memenuhi syaratnya adalah ${steps}.

Kalau $N$ terus diperbesar, peluangnya mendekati 1. Dengan pengukuran yang cukup rapat qubitnya bisa dibawa ke mana saja.`, r`Every step is $\Theta=\frac{180^\circ}N$ wide, so the probability that all results are $+1$ is $\cos^{2N}\frac{90^\circ}N$.

**An estimate.** For large $N$, $\cos^{2N}\frac\pi{2N}\approx1-\frac{\pi^2}{4N}$. For this to be 0.9 we need $N\approx25$.

**The exact value.** Trying the integers nearby, the smallest $N$ that satisfies the condition is ${steps}.

If $N$ is made larger still, the probability approaches 1. With measurements close enough together a qubit can be taken anywhere.`], 0),
    part([r`Dari 900 qubit yang disiapkan dengan cara yang sama dan diukur di sumbu $z$, 315 memberi bit 1. Berapa simpangan baku dari taksiran $P_1$?`, r`Of 900 qubits prepared in the same way and measured along $z$, 315 give the bit 1. What is the standard error of the estimate of $P_1$?`], '%', 100 * sqrt((0.35 * 0.65) / 900), [r`Taksirannya $P_1=\frac{315}{900}=0.35$. Simpangan bakunya $\sqrt{\frac{P_1(1-P_1)}N}=\sqrt{\frac{0.35\cdot0.65}{900}}=${f(100 * sqrt((0.35 * 0.65) / 900))}\%$.`, r`The estimate is $P_1=\frac{315}{900}=0.35$. Its standard error is $\sqrt{\frac{P_1(1-P_1)}N}=\sqrt{\frac{0.35\cdot0.65}{900}}=${f(100 * sqrt((0.35 * 0.65) / 900))}\%$.`]),
    part([r`Sebuah qubit yang bising punya panah dengan panjang $|\mathbf r|=0.9$. Variansi sebuah pengukuran adalah rata-rata kuadrat hasilnya dikurangi kuadrat rata-ratanya. Berapa jumlah variansi dari pengukuran $X$, $Y$, dan $Z$?`, r`A noisy qubit has an arrow of length $|\mathbf r|=0.9$. The variance of a measurement is the mean of the square of its results minus the square of their mean. What is the sum of the variances of measurements of $X$, $Y$ and $Z$?`], '', 3 - 0.81, [r`Semua hasilnya $\pm1$, jadi rata-rata kuadratnya 1. Rata-rata hasil $X$ adalah $r_x$, jadi variansinya $1-r_x^2$, dan begitu juga untuk $Y$ dan $Z$. Jumlahnya

$$3-(r_x^2+r_y^2+r_z^2)=3-0.81=2.19$$

Untuk keadaan murni jumlahnya 2. Ketiga hasil karena itu tidak pernah bisa pasti sekaligus.`, r`All results are $\pm1$, so the mean of their square is 1. The mean result of $X$ is $r_x$, so its variance is $1-r_x^2$, and likewise for $Y$ and $Z$. The sum is

$$3-(r_x^2+r_y^2+r_z^2)=3-0.81=2.19$$

For a pure state the sum is 2. So the three results can never all be certain at once.`]),
    part([r`Menyalin sebuah qubit dengan sempurna itu mustahil, tetapi menyalin dengan kasar bisa. Mesin penyalin terbaik menghasilkan dua salinan, dan panah setiap salinan searah dengan panah aslinya tetapi $\eta$ kali lebih pendek. Kemiripan setiap salinan dengan keadaan murni yang asli adalah $\frac56$. Berapa $\eta$?`, r`It is impossible to copy a qubit perfectly, but a rough copy is possible. The best copying machine produces two copies, and the arrow of each copy points along the original arrow but is shorter by a factor $\eta$. The likeness of each copy to the original pure state is $\frac56$. What is $\eta$?`], '', 2 / 3, [r`Kemiripannya adalah peluang bahwa salinan itu memberi $+1$ di sepanjang panah yang asli: $\frac{1+\eta}2$. Dari $\frac{1+\eta}2=\frac56$ didapat $\eta=\frac23$.

Bandingkan dengan mengukur qubitnya dan membuat salinan sesuai hasilnya. Kemiripannya rata-rata $\frac23$, yang berarti $\eta=\frac13$.`, r`The likeness is the probability that the copy gives $+1$ along the original arrow: $\frac{1+\eta}2$. From $\frac{1+\eta}2=\frac56$ we get $\eta=\frac23$.

Compare this with measuring the qubit and making copies according to the result. The likeness is then $\frac23$ on average, which means $\eta=\frac13$.`])),

  exam('qs-x-dua', 'qs-dua', 35, ['Rangkaian dua qubit', 'A two-qubit circuit'],
    [r`Dua qubit mulai di $|00\rangle$. Bit yang pertama milik qubit 1, dan yang kedua milik qubit 2. Rangkaiannya terdiri dari tiga gerbang, berturut-turut:

Pertama, $R_y(70^\circ)$ pada qubit 1. Kedua, sebuah CNOT dengan qubit 1 sebagai kendali dan qubit 2 sebagai sasaran. Ketiga, $R_y(50^\circ)$ pada qubit 2.

Gerbang $R_y(\gamma)$ adalah putaran mengelilingi sumbu $y$:

$$R_y(\gamma)|0\rangle=\cos\frac\gamma2|0\rangle+\sin\frac\gamma2|1\rangle,\qquad R_y(\gamma)|1\rangle=-\sin\frac\gamma2|0\rangle+\cos\frac\gamma2|1\rangle$$

Untuk keadaan $a|00\rangle+b|01\rangle+c|10\rangle+d|11\rangle$ kuatnya keterbelitan diukur dengan $C=2|ad-bc|$. Nilainya 0 untuk hasil kali, dan 1 untuk keterbelitan yang penuh. Gerbang pada satu qubit saja tidak mengubahnya. Bagian (a) sampai (d) adalah tentang rangkaian ini, sedangkan (e) dan (f) berdiri sendiri.`,
      r`Two qubits start in $|00\rangle$. The first bit belongs to qubit 1, and the second to qubit 2. The circuit consists of three gates, in this order:

First, $R_y(70^\circ)$ on qubit 1. Second, a CNOT with qubit 1 as control and qubit 2 as target. Third, $R_y(50^\circ)$ on qubit 2.

The gate $R_y(\gamma)$ is a rotation about the $y$ axis:

$$R_y(\gamma)|0\rangle=\cos\frac\gamma2|0\rangle+\sin\frac\gamma2|1\rangle,\qquad R_y(\gamma)|1\rangle=-\sin\frac\gamma2|0\rangle+\cos\frac\gamma2|1\rangle$$

For a state $a|00\rangle+b|01\rangle+c|10\rangle+d|11\rangle$ the strength of the entanglement is measured by $C=2|ad-bc|$. It is 0 for a product, and 1 for full entanglement. Gates on a single qubit do not change it. Parts (a) to (d) are about this circuit, while (e) and (f) stand on their own.`], {},
    [r`Setelah CNOT keadaannya $\cos35^\circ|00\rangle+\sin35^\circ|11\rangle$. Kerjakan gerbang ketiga pada bit kedua dari setiap suku.`, r`After the CNOT the state is $\cos35^\circ|00\rangle+\sin35^\circ|11\rangle$. Apply the third gate to the second bit of each term.`],
    part([r`Berapa $C$ di akhir rangkaian?`, r`What is $C$ at the end of the circuit?`], '', sin(70 * deg), [r`Setelah CNOT $a=\cos35^\circ$, $d=\sin35^\circ$, dan $b=c=0$. Jadi $C=2\cos35^\circ\sin35^\circ=\sin70^\circ=0.940$.

Gerbang ketiga hanya bekerja pada qubit 2, jadi $C$ tidak berubah.`, r`After the CNOT $a=\cos35^\circ$, $d=\sin35^\circ$ and $b=c=0$. So $C=2\cos35^\circ\sin35^\circ=\sin70^\circ=0.940$.

The third gate acts only on qubit 2, so $C$ does not change.`]),
    part([r`Di akhir rangkaian kedua qubit diukur. Berapa peluang hasil 11?`, r`At the end of the circuit both qubits are measured. What is the probability of the result 11?`], '', (s35 * c25) ** 2, [r`Hasil 11 hanya bisa berasal dari suku $\sin35^\circ|11\rangle$. Gerbang ketiga mengubah bit keduanya menjadi $-\sin25^\circ|0\rangle+\cos25^\circ|1\rangle$. Amplitudo untuk 11 karena itu $\sin35^\circ\cos25^\circ$, dan peluangnya $(\sin35^\circ\cos25^\circ)^2=${f((s35 * c25) ** 2)}$.`, r`The result 11 can only come from the term $\sin35^\circ|11\rangle$. The third gate turns its second bit into $-\sin25^\circ|0\rangle+\cos25^\circ|1\rangle$. The amplitude of 11 is therefore $\sin35^\circ\cos25^\circ$, and its probability $(\sin35^\circ\cos25^\circ)^2=${f((s35 * c25) ** 2)}$.`]),
    part([r`Berapa peluang bahwa qubit 2 memberi 1, apa pun hasil qubit 1?`, r`What is the probability that qubit 2 gives 1, whatever the result of qubit 1 is?`], '', (s35 * c25) ** 2 + (c35 * s25) ** 2, [r`Ada dua hasil yang memenuhi: 11 dan 01. Amplitudo untuk 01 berasal dari suku $\cos35^\circ|00\rangle$, dan nilainya $\cos35^\circ\sin25^\circ$. Kedua peluangnya dijumlahkan:

$$(\sin35^\circ\cos25^\circ)^2+(\cos35^\circ\sin25^\circ)^2=${f((s35 * c25) ** 2 + (c35 * s25) ** 2)}$$`, r`Two results qualify: 11 and 01. The amplitude of 01 comes from the term $\cos35^\circ|00\rangle$, and is $\cos35^\circ\sin25^\circ$. The two probabilities add:

$$(\sin35^\circ\cos25^\circ)^2+(\cos35^\circ\sin25^\circ)^2=${f((s35 * c25) ** 2 + (c35 * s25) ** 2)}$$`]),
    part([r`Qubit 2 diukur dahulu, dan hasilnya 1. Berapa peluang bahwa qubit 1 juga memberi 1?`, r`Qubit 2 is measured first, and gives 1. What is the probability that qubit 1 gives 1 as well?`], '', (s35 * c25) ** 2 / ((s35 * c25) ** 2 + (c35 * s25) ** 2), [r`Ini peluang bersyarat: peluang 11 dibagi peluang bahwa qubit 2 memberi 1. Dari (b) dan (c) hasilnya ${f((s35 * c25) ** 2 / ((s35 * c25) ** 2 + (c35 * s25) ** 2))}.

Tanpa mengetahui hasil qubit 2 peluangnya $\sin^235^\circ=0.329$. Mengukur satu qubit karena itu mengubah apa yang kita ketahui tentang qubit yang lain.`, r`This is a conditional probability: that of 11 divided by the probability that qubit 2 gives 1. From (b) and (c) the result is ${f((s35 * c25) ** 2 / ((s35 * c25) ** 2 + (c35 * s25) ** 2))}.

Without knowing the result of qubit 2 the probability is $\sin^235^\circ=0.329$. So measuring one qubit changes what we know about the other.`]),
    part([r`Di percobaan yang lain kedua qubit masing-masing disiapkan di $R_y(60^\circ)|0\rangle$. Lalu dikerjakan sebuah CZ, yang membalik tanda suku $|11\rangle$ saja. Berapa $C$ sesudahnya?`, r`In another experiment both qubits are prepared in $R_y(60^\circ)|0\rangle$. Then a CZ is applied, which reverses the sign of the term $|11\rangle$ only. What is $C$ afterwards?`], '', 0.75, [r`Tulis $k=\cos30^\circ$ dan $s=\sin30^\circ$. Sebelum CZ amplitudonya $k^2$, $ks$, $ks$, dan $s^2$. Sesudahnya yang terakhir menjadi $-s^2$. Maka

$$C=2|k^2(-s^2)-(ks)(ks)|=4k^2s^2=\sin^260^\circ=0.75$$

Keterbelitannya penuh kalau kedua qubit mulai di khatulistiwa bola Bloch, yaitu dengan sudut 90°.`, r`Write $k=\cos30^\circ$ and $s=\sin30^\circ$. Before the CZ the amplitudes are $k^2$, $ks$, $ks$ and $s^2$. Afterwards the last one is $-s^2$. Hence

$$C=2|k^2(-s^2)-(ks)(ks)|=4k^2s^2=\sin^260^\circ=0.75$$

The entanglement is full if both qubits start on the equator of the Bloch sphere, that is, with an angle of 90°.`]),
    part([r`Di sebuah chip gerbang dua qubit hanya bisa dikerjakan di antara qubit yang bertetangga. Untuk mendekatkan dua qubit tertentu diperlukan 5 gerbang SWAP. Setiap SWAP terdiri dari tiga CNOT, dan setiap CNOT gagal dengan peluang 0.7%. Berapa peluang bahwa tidak ada yang gagal?`, r`On a chip two-qubit gates can only be done between neighbouring qubits. To bring two particular qubits together takes 5 SWAP gates. Each SWAP consists of three CNOTs, and each CNOT fails with a probability of 0.7%. What is the probability that none fails?`], '', 0.993 ** 15, [r`Ada $5\cdot3=15$ CNOT, dan semuanya harus berhasil: $0.993^{15}=${f(0.993 ** 15)}$. Jadi sebelum gerbang yang sebenarnya dimulai, 10% dari percobaannya sudah rusak.`, r`There are $5\cdot3=15$ CNOTs, and all must succeed: $0.993^{15}=${f(0.993 ** 15)}$. So before the actual gate begins, 10% of the runs are already spoiled.`])),
];

export const QS_CONTROL_EXAMS = [
  exam('qs-x-lc', 'qs-lc', 35, ['Merancang qubit dan pembacanya', 'Designing a qubit and its reader'],
    [r`Kamu merancang sebuah transmon, yaitu qubit yang terbuat dari kapasitor $C$ dan sebuah sambungan Josephson. Dua energi menentukan sifatnya. **Energi muatan** $E_C=\frac{e^2}{2C}$ berasal dari kapasitornya. **Energi Josephson** $E_J$ berasal dari sambungannya, dan sebanding dengan luas sambungan itu. Kalau $E_J$ jauh lebih besar dari $E_C$, frekuensi kedua perpindahan yang terendah adalah, sampai orde pertama,

$$hf_{01}=\sqrt{8E_JE_C}-E_C,\qquad hf_{12}=hf_{01}-E_C$$

Untuk fase yang kecil sambungan Josephson bekerja seperti sebuah induktor dengan $L_J=\left(\frac\hbar{2e}\right)^2\frac1{E_J}$.

**Rancangannya.** Qubitnya harus punya $f_{01}=4.80$ GHz dan $\frac{E_C}h=220$ MHz. Ia dibaca oleh sebuah resonator LC dengan $f_r=7.00$ GHz dan impedansi $Z=\sqrt{\frac LC}=50$ Ω.

**Konstanta.** $e=1.602\times10^{-19}$ C dan $h=6.626\times10^{-34}$ J·s.`,
      r`You are designing a transmon, a qubit made of a capacitor $C$ and a Josephson junction. Two energies decide its properties. The **charging energy** $E_C=\frac{e^2}{2C}$ comes from the capacitor. The **Josephson energy** $E_J$ comes from the junction, and is proportional to its area. If $E_J$ is much larger than $E_C$, the frequencies of the two lowest transitions are, to first order,

$$hf_{01}=\sqrt{8E_JE_C}-E_C,\qquad hf_{12}=hf_{01}-E_C$$

For a small phase a Josephson junction works like an inductor with $L_J=\left(\frac\hbar{2e}\right)^2\frac1{E_J}$.

**The design.** The qubit must have $f_{01}=4.80$ GHz and $\frac{E_C}h=220$ MHz. It is read by an LC resonator with $f_r=7.00$ GHz and the impedance $Z=\sqrt{\frac LC}=50$ Ω.

**Constants.** $e=1.602\times10^{-19}$ C and $h=6.626\times10^{-34}$ J·s.`], {},
    [r`Bagi semua energi dengan $h$, sehingga semuanya menjadi frekuensi. Untuk (e), di keadaan dasar sebuah osilator setengah dari energi $\frac12hf_r$ berada di kapasitornya, jadi $\frac12C_rV_0^2=\frac14hf_r$.`, r`Divide all energies by $h$, so that all of them become frequencies. For (e), in the ground state of an oscillator half of the energy $\frac12hf_r$ is in its capacitor, so $\frac12C_rV_0^2=\frac14hf_r$.`],
    part([r`Berapa $\frac{E_J}h$ yang diperlukan, dalam **GHz**?`, r`What $\frac{E_J}h$ is needed, in **GHz**?`], '', EJ, [r`Dari rumus $f_{01}$, dengan semua besaran dalam GHz: $\sqrt{8E_JE_C}=4.80+0.22=5.02$. Kuadratkan dan bagi dengan $8E_C=1.76$:

$$\frac{E_J}h=\frac{5.02^2}{1.76}=${f(EJ, 4)}\text{ GHz}$$

Perbandingannya $\frac{E_J}{E_C}=65$. Itu cukup besar supaya muatan yang berkeliaran di dekat chip tidak menggeser frekuensinya.`, r`From the formula for $f_{01}$, with everything in GHz: $\sqrt{8E_JE_C}=4.80+0.22=5.02$. Square this and divide by $8E_C=1.76$:

$$\frac{E_J}h=\frac{5.02^2}{1.76}=${f(EJ, 4)}\text{ GHz}$$

The ratio is $\frac{E_J}{E_C}=65$. This is large enough that stray charges near the chip do not shift the frequency.`]),
    part([r`Berapa kapasitansi $C$ qubitnya?`, r`What is the capacitance $C$ of the qubit?`], 'F', 1.602177e-19 ** 2 / (2 * 6.62607e-34 * 0.22e9), [r`Dari $E_C=\frac{e^2}{2C}$: $C=\frac{e^2}{2E_C}$, dengan $E_C=h\cdot220$ MHz. Hasilnya $${f(1e15 * 1.602177e-19 ** 2 / (2 * 6.62607e-34 * 0.22e9))}$ fF, yaitu $${f(1e15 * 1.602177e-19 ** 2 / (2 * 6.62607e-34 * 0.22e9))}\times10^{-15}$ F.`, r`From $E_C=\frac{e^2}{2C}$: $C=\frac{e^2}{2E_C}$, with $E_C=h\cdot220$ MHz. The result is $${f(1e15 * 1.602177e-19 ** 2 / (2 * 6.62607e-34 * 0.22e9))}$ fF, that is, $${f(1e15 * 1.602177e-19 ** 2 / (2 * 6.62607e-34 * 0.22e9))}\times10^{-15}$ F.`]),
    part([r`Berapa induktansi $L_J$ dari sambungannya?`, r`What is the inductance $L_J$ of the junction?`], 'H', 6.62607e-34 / (16 * PI ** 2 * 1.602177e-19 ** 2 * EJ * 1e9), [r`$$L_J=\frac{\hbar^2}{4e^2E_J}=${f(1e9 * 6.62607e-34 / (16 * PI ** 2 * 1.602177e-19 ** 2 * EJ * 1e9))}\text{ nH}$$

Di sini $E_J=h\cdot${f(EJ, 4)}$ GHz. Sambungannya hanya seluas sepersekian µm². Sebuah kumparan dengan induktansi yang sama akan jauh lebih besar.`, r`$$L_J=\frac{\hbar^2}{4e^2E_J}=${f(1e9 * 6.62607e-34 / (16 * PI ** 2 * 1.602177e-19 ** 2 * EJ * 1e9))}\text{ nH}$$

Here $E_J=h\cdot${f(EJ, 4)}$ GHz. The junction has an area of only a fraction of a µm². A coil with the same inductance would be far larger.`]),
    part([r`Berapa $f_{12}$, frekuensi perpindahan dari tingkat 1 ke tingkat 2, dalam **GHz**?`, r`What is $f_{12}$, the frequency of the transition from level 1 to level 2, in **GHz**?`], '', 4.58, [r`$f_{12}=f_{01}-\frac{E_C}h=4.80-0.22=4.58$.

Karena $f_{12}$ berbeda dari $f_{01}$, sebuah pulsa di 4.80 GHz hanya menggerakkan kedua tingkat terbawah. Itulah yang membuat rangkaian ini bisa dipakai sebagai qubit.`, r`$f_{12}=f_{01}-\frac{E_C}h=4.80-0.22=4.58$.

As $f_{12}$ differs from $f_{01}$, a pulse at 4.80 GHz moves only the lowest two levels. This is what makes the circuit usable as a qubit.`]),
    part([r`Sekarang resonator pembacanya. Berapa **tegangan nol-titik** $V_0$, yaitu akar rata-rata kuadrat tegangan kapasitornya di keadaan dasar?`, r`Now the resonator for reading. What is its **zero-point voltage** $V_0$, the root mean square of the voltage on its capacitor in the ground state?`], 'V', sqrt((6.62607e-34 / 2) * 7e9 * 2 * PI * 7e9 * 50), [r`**Kapasitansinya.** Dari $\omega=\frac1{\sqrt{LC}}$ dan $Z=\sqrt{\frac LC}$ didapat $C_r=\frac1{\omega Z}=${f(1e15 / (2 * PI * 7e9 * 50))}$ fF.

**Tegangannya.** Dari $\frac12C_rV_0^2=\frac14hf_r$ didapat $V_0=\sqrt{\frac{hf_r}{2C_r}}=${f(1e6 * sqrt((6.62607e-34 / 2) * 7e9 * 2 * PI * 7e9 * 50))}$ µV. Tegangan ini ada walaupun resonatornya tidak berisi foton, dan melaluinya qubit dan resonator saling merasakan.`, r`**Its capacitance.** From $\omega=\frac1{\sqrt{LC}}$ and $Z=\sqrt{\frac LC}$ we get $C_r=\frac1{\omega Z}=${f(1e15 / (2 * PI * 7e9 * 50))}$ fF.

**The voltage.** From $\frac12C_rV_0^2=\frac14hf_r$ we get $V_0=\sqrt{\frac{hf_r}{2C_r}}=${f(1e6 * sqrt((6.62607e-34 / 2) * 7e9 * 2 * PI * 7e9 * 50))}$ µV. This voltage is present even if the resonator holds no photons, and through it the qubit and the resonator feel each other.`]),
    part([r`Untuk membaca, resonatornya diisi dengan sebuah keadaan koheren. Jumlah fotonnya mengikuti sebaran Poisson dengan rata-rata 5. Berapa peluang ia berisi tepat 5 foton?`, r`For reading, the resonator is filled with a coherent state. Its number of photons follows a Poisson distribution with the mean 5. What is the probability that it holds exactly 5 photons?`], '', (exp(-5) * 3125) / 120, [r`Sebaran Poisson dengan rata-rata $\mu$ memberi $P(n)=e^{-\mu}\frac{\mu^n}{n!}$. Untuk $\mu=n=5$: $e^{-5}\frac{5^5}{5!}=${f((exp(-5) * 3125) / 120)}$.`, r`A Poisson distribution with the mean $\mu$ gives $P(n)=e^{-\mu}\frac{\mu^n}{n!}$. For $\mu=n=5$: $e^{-5}\frac{5^5}{5!}=${f((exp(-5) * 3125) / 120)}$.`])),

  exam('qs-x-ukur', 'qs-ukur', 40, ['Membaca secepat mungkin', 'Reading as fast as possible'],
    [r`Sebuah qubit dibaca melalui resonator di sebelahnya. Frekuensi resonator itu bergeser sedikit, ke atas atau ke bawah, tergantung keadaan qubitnya. Kita mengirim sebuah gelombang ke resonator dan mengukur fase pantulannya.

**Datanya.** Frekuensi qubit dan resonator berjarak $\frac\Delta{2\pi}=1.60$ GHz. Kuat hubungan keduanya $\frac g{2\pi}=80$ MHz, dan lebar resonatornya $\frac\kappa{2\pi}=5.0$ MHz. Pergeseran frekuensi resonatornya $\pm\chi$, dengan $\chi=\frac{g^2}\Delta$. Gelombang dikirim tepat di tengah kedua frekuensi itu. Pantulannya lalu punya fase $\pm2\arctan\frac{2\chi}\kappa$.

**Dua jenis galat.** Sinyalnya bercampur derau, dan dirata-ratakan selama waktu $t$. Setelah $t=\tau=80$ ns jarak antara kedua hasil rata-ratanya sudah dua kali simpangan baku deraunya. Untuk waktu $t$ peluang salah karena derau adalah $Q\left(\sqrt{\frac t\tau}\right)$, dengan $Q(x)$ peluang bahwa sebuah bilangan acak normal baku lebih besar dari $x$. Selain itu, qubit di $|1\rangle$ bisa jatuh ke $|0\rangle$ selama dibaca. Umurnya $T_1=40$ µs, dan ini menambah galat sekitar $\frac t{2T_1}$ untuk $|1\rangle$.`,
      r`A qubit is read through a resonator next to it. The frequency of this resonator shifts slightly, up or down, depending on the state of the qubit. We send a wave to the resonator and measure the phase of the reflection.

**The data.** The frequencies of qubit and resonator are $\frac\Delta{2\pi}=1.60$ GHz apart. The strength of their coupling is $\frac g{2\pi}=80$ MHz, and the resonator has the width $\frac\kappa{2\pi}=5.0$ MHz. The shift of the resonator frequency is $\pm\chi$, with $\chi=\frac{g^2}\Delta$. The wave is sent exactly in the middle of the two frequencies. Its reflection then has the phase $\pm2\arctan\frac{2\chi}\kappa$.

**Two kinds of error.** The signal is mixed with noise, and is averaged over a time $t$. After $t=\tau=80$ ns the distance between the two mean results is already twice the standard deviation of the noise. For a time $t$ the probability of an error from noise is $Q\left(\sqrt{\frac t\tau}\right)$, where $Q(x)$ is the probability that a standard normal random number is larger than $x$. In addition, a qubit in $|1\rangle$ can fall to $|0\rangle$ while it is read. Its lifetime is $T_1=40$ µs, and this adds an error of about $\frac t{2T_1}$ for $|1\rangle$.`], {},
    [r`Untuk (e), jumlahkan kedua galatnya dan cari waktu ketika turunannya nol. Turunan $Q(x)$ adalah $-\frac{e^{-x^2/2}}{\sqrt{2\pi}}$. Untuk (f), pakai batas Helstrom dari bab ini.`, r`For (e), add the two errors and find the time at which the derivative is zero. The derivative of $Q(x)$ is $-\frac{e^{-x^2/2}}{\sqrt{2\pi}}$. For (f), use the Helstrom bound of this chapter.`],
    part([r`Berapa pergeseran frekuensinya, $\frac\chi{2\pi}$?`, r`What is the frequency shift, $\frac\chi{2\pi}$?`], 'Hz', 4e6, [r`$\frac\chi{2\pi}=\frac{(g/2\pi)^2}{\Delta/2\pi}=\frac{80^2}{1600}=4.0$ MHz.`, r`$\frac\chi{2\pi}=\frac{(g/2\pi)^2}{\Delta/2\pi}=\frac{80^2}{1600}=4.0$ MHz.`]),
    part([r`Berapa selisih fase pantulan antara $|0\rangle$ dan $|1\rangle$? Tuliskan selisihnya apa adanya, tanpa mengurangkan 360°.`, r`What is the difference in phase of the reflection between $|0\rangle$ and $|1\rangle$? State the difference as it is, without subtracting 360°.`], '°', lag, [r`Kedua fasenya $\pm2\arctan\frac{2\chi}\kappa$, jadi selisihnya $4\arctan\frac{2\cdot4.0}{5.0}=4\arctan1.6=${f(lag, 4)}^\circ$.

Yang terbaik adalah 180°, karena kedua pantulannya lalu berlawanan. Itu dicapai kalau $2\chi=\kappa$. Di sini resonatornya sedikit terlalu sempit.`, r`The two phases are $\pm2\arctan\frac{2\chi}\kappa$, so their difference is $4\arctan\frac{2\cdot4.0}{5.0}=4\arctan1.6=${f(lag, 4)}^\circ$.

The best value is 180°, because the two reflections are then opposite. This is reached when $2\chi=\kappa$. Here the resonator is slightly too narrow.`]),
    part([r`Berapa peluang salah karena derau kalau pembacaannya berlangsung 600 ns?`, r`What is the probability of an error from noise if the reading lasts 600 ns?`], '%', 100 * tail(sqrt(7.5)), [r`$\sqrt{\frac t\tau}=\sqrt{\frac{600}{80}}=${f(sqrt(7.5))}$. Dari tabel sebaran normal, $Q(${f(sqrt(7.5))})=${f(100 * tail(sqrt(7.5)))}\%$.`, r`$\sqrt{\frac t\tau}=\sqrt{\frac{600}{80}}=${f(sqrt(7.5))}$. From a table of the normal distribution, $Q(${f(sqrt(7.5))})=${f(100 * tail(sqrt(7.5)))}\%$.`]),
    part([r`Berapa galat seluruhnya untuk qubit di $|1\rangle$ setelah 600 ns?`, r`What is the total error for a qubit in $|1\rangle$ after 600 ns?`], '%', 100 * readError(600), [r`Tambahkan galat karena jatuh: $\frac t{2T_1}=\frac{0.6}{80}=0.75\%$. Jumlahnya ${f(100 * readError(600))}%.

Sekarang jatuhnya qubit yang mendominasi. Jadi 600 ns terlalu lama.`, r`Add the error from falling: $\frac t{2T_1}=\frac{0.6}{80}=0.75\%$. The sum is ${f(100 * readError(600))}%.

Falling is now the larger part. So 600 ns is too long.`]),
    part([r`Berapa lama pembacaan yang memberi galat seluruhnya terkecil untuk $|1\rangle$? Selesaikan persamaannya secara numerik.`, r`Which reading time gives the smallest total error for $|1\rangle$? Solve the equation numerically.`], 's', readBest * 1e-9, [r`**Syaratnya.** Turunan $Q\left(\sqrt{\frac t\tau}\right)+\frac t{2T_1}$ harus nol. Dengan aturan rantai:

$$\frac{e^{-t/2\tau}}{2\sqrt{2\pi t\tau}}=\frac1{2T_1}$$

**Penyelesaiannya.** Secara numerik $t=${f(readBest)}$ ns, dan galatnya di sana ${f(100 * readError(readBest))}%.`, r`**The condition.** The derivative of $Q\left(\sqrt{\frac t\tau}\right)+\frac t{2T_1}$ must be zero. By the chain rule:

$$\frac{e^{-t/2\tau}}{2\sqrt{2\pi t\tau}}=\frac1{2T_1}$$

**The solution.** Numerically $t=${f(readBest)}$ ns, and the error there is ${f(100 * readError(readBest))}%.`]),
    part([r`Dua keadaan koheren dengan amplitudo $\alpha=+0.6$ dan $\alpha=-0.6$ sama mungkinnya. Kuadrat tumpang tindih dua keadaan koheren adalah $|\langle\beta|\alpha\rangle|^2=e^{-|\alpha-\beta|^2}$. Berapa peluang salah terkecil ketika membedakannya, dengan alat apa pun?`, r`Two coherent states with the amplitudes $\alpha=+0.6$ and $\alpha=-0.6$ are equally likely. The squared overlap of two coherent states is $|\langle\beta|\alpha\rangle|^2=e^{-|\alpha-\beta|^2}$. What is the smallest probability of error in telling them apart, with any instrument?`], '%', 50 * (1 - sqrt(1 - exp(-1.44))), [r`**Tumpang tindihnya.** Jarak keduanya 1.2, jadi $|\langle\beta|\alpha\rangle|^2=e^{-1.2^2}=${f(exp(-1.44))}$.

**Batas Helstrom.** Peluang salah terkecil adalah

$$\frac12\left(1-\sqrt{1-|\langle\beta|\alpha\rangle|^2}\right)=\frac12\left(1-\sqrt{1-${f(exp(-1.44))}}\right)=${f(50 * (1 - sqrt(1 - exp(-1.44))))}\%$$

Sinyal yang berisi kurang dari satu foton karena itu tidak pernah bisa dibaca dengan pasti.`, r`**The overlap.** The two are 1.2 apart, so $|\langle\beta|\alpha\rangle|^2=e^{-1.2^2}=${f(exp(-1.44))}$.

**The Helstrom bound.** The smallest probability of error is

$$\frac12\left(1-\sqrt{1-|\langle\beta|\alpha\rangle|^2}\right)=\frac12\left(1-\sqrt{1-${f(exp(-1.44))}}\right)=${f(50 * (1 - sqrt(1 - exp(-1.44))))}\%$$

So a signal of less than one photon can never be read with certainty.`])),

  exam('qs-x-rabi', 'qs-rabi', 35, ['Hari pertama kalibrasi', 'The first day of calibration'],
    [r`Sebuah qubit yang baru dibuat harus dikalibrasi: kita harus mengetahui seberapa kuat dan seberapa lama pulsanya. Qubit mulai di $|0\rangle$. Sebuah generator mengirim pulsa selama waktu $t$, lalu qubitnya diukur. Peluang mendapat $|1\rangle$ adalah

$$P_1=\frac{\Omega^2}{W^2}\sin^2\frac{Wt}2,\qquad W=\sqrt{\Omega^2+\delta^2}$$

Di sini $\Omega$ frekuensi Rabi, yang sebanding dengan amplitudo pulsanya. Bilangan $\delta$ adalah selisih antara frekuensi generator dan frekuensi qubit, sebagai frekuensi sudut.

**Hasil pengukurannya.** Kalau generatornya tepat di frekuensi qubit, $\delta=0$, peluang $P_1$ berayun terhadap $t$ dengan periode 64 ns. Kalau frekuensi generatornya digeser tetapi amplitudonya tetap, periodenya menjadi 48 ns.`,
      r`A newly made qubit has to be calibrated: we have to find out how strong and how long its pulses must be. The qubit starts in $|0\rangle$. A generator sends a pulse for the time $t$, and then the qubit is measured. The probability of $|1\rangle$ is

$$P_1=\frac{\Omega^2}{W^2}\sin^2\frac{Wt}2,\qquad W=\sqrt{\Omega^2+\delta^2}$$

Here $\Omega$ is the Rabi frequency, which is proportional to the amplitude of the pulse. The number $\delta$ is the difference between the frequencies of the generator and the qubit, as an angular frequency.

**The results.** If the generator is exactly at the qubit frequency, $\delta=0$, the probability $P_1$ oscillates with $t$ with a period of 64 ns. If the frequency of the generator is shifted at the same amplitude, the period becomes 48 ns.`], {},
    [r`$\sin^2\frac{Wt}2=\frac{1-\cos Wt}2$ berayun dengan frekuensi sudut $W$, jadi periodenya $\frac{2\pi}W$. Untuk (f), rumus Ramsey dari bab ini adalah $P_1=\frac{1+\cos\delta T}2$.`, r`$\sin^2\frac{Wt}2=\frac{1-\cos Wt}2$ oscillates with the angular frequency $W$, so its period is $\frac{2\pi}W$. For (f), the Ramsey formula of this chapter is $P_1=\frac{1+\cos\delta T}2$.`],
    part([r`Berapa lama sebuah pulsa $\pi$, yaitu pulsa yang membawa $|0\rangle$ tepat ke $|1\rangle$, kalau $\delta=0$?`, r`How long is a $\pi$ pulse, that is, a pulse that takes $|0\rangle$ exactly to $|1\rangle$, if $\delta=0$?`], 's', 32e-9, [r`$P_1$ mencapai 1 untuk pertama kali setelah setengah periode, yaitu 32 ns.`, r`$P_1$ reaches 1 for the first time after half a period, that is, 32 ns.`]),
    part([r`Seberapa jauh frekuensi generatornya digeser, $\frac\delta{2\pi}$?`, r`By how much was the frequency of the generator shifted, $\frac\delta{2\pi}$?`], 'Hz', 1e9 * sqrt(1 / 48 ** 2 - 1 / 64 ** 2), [r`Dari kedua periodenya: $\frac\Omega{2\pi}=\frac1{64\text{ ns}}=15.63$ MHz dan $\frac W{2\pi}=\frac1{48\text{ ns}}=20.83$ MHz. Karena $W^2=\Omega^2+\delta^2$,

$$\frac\delta{2\pi}=\sqrt{20.83^2-15.63^2}=${f(1e3 * sqrt(1 / 48 ** 2 - 1 / 64 ** 2))}\text{ MHz}$$`, r`From the two periods: $\frac\Omega{2\pi}=\frac1{64\text{ ns}}=15.63$ MHz and $\frac W{2\pi}=\frac1{48\text{ ns}}=20.83$ MHz. As $W^2=\Omega^2+\delta^2$,

$$\frac\delta{2\pi}=\sqrt{20.83^2-15.63^2}=${f(1e3 * sqrt(1 / 48 ** 2 - 1 / 64 ** 2))}\text{ MHz}$$`]),
    part([r`Berapa nilai $P_1$ terbesar yang bisa dicapai dengan generator yang digeser itu?`, r`What is the largest $P_1$ that can be reached with the shifted generator?`], '', 0.5625, [r`Sinusnya paling besar 1, jadi $P_1$ paling besar $\frac{\Omega^2}{W^2}=\left(\frac{48}{64}\right)^2=0.5625$.`, r`The sine is at most 1, so $P_1$ is at most $\frac{\Omega^2}{W^2}=\left(\frac{48}{64}\right)^2=0.5625$.`]),
    part([r`Generatornya dikembalikan ke $\delta=0$, tetapi amplitudonya 3% terlalu besar. Sebuah pulsa $\pi$ dikirim dengan lama dari (a). Berapa peluang bahwa qubitnya **tidak** berakhir di $|1\rangle$?`, r`The generator is set back to $\delta=0$, but its amplitude is 3% too large. A $\pi$ pulse is sent with the length of (a). What is the probability that the qubit does **not** end in $|1\rangle$?`], '%', 100 * sin(0.015 * PI) ** 2, [r`Sudut putarnya $1.03\cdot180^\circ$, jadi kelebihan $0.03\pi$ radian. Panahnya meleset sebesar sudut itu dari kutub bawah, dan peluang salahnya $\sin^2\frac{0.03\pi}2=\sin^2(0.015\pi)=${f(100 * sin(0.015 * PI) ** 2)}\%$.`, r`The angle of rotation is $1.03\cdot180^\circ$, so $0.03\pi$ radians too much. The arrow misses the south pole by this angle, and the probability of error is $\sin^2\frac{0.03\pi}2=\sin^2(0.015\pi)=${f(100 * sin(0.015 * PI) ** 2)}\%$.`]),
    part([r`Pulsa tunggal itu diganti oleh sebuah **pulsa komposit**: 90° mengelilingi $x$, 180° mengelilingi $y$, lalu 90° mengelilingi $x$. Semua sudutnya sama-sama 3% terlalu besar. Berapa peluang salahnya, dalam **bagian per sejuta**?`, r`The single pulse is replaced by a **composite pulse**: 90° about $x$, 180° about $y$, then 90° about $x$. All its angles are too large by the same 3%. What is the probability of error, in **parts per million**?`], '', 1e6 * sin(0.015 * PI) ** 4, [r`Menurut bab ini, urutan itu mengubah peluang salah dari $\sin^2\frac\epsilon2$ menjadi $\sin^4\frac\epsilon2$, dengan $\epsilon$ kelebihan sudut sebuah pulsa 180°. Di sini

$$\sin^4(0.015\pi)=${f(1e6 * sin(0.015 * PI) ** 4)}\times10^{-6}$$

Harganya adalah pulsa yang dua kali lebih lama, sehingga qubitnya lebih lama terkena derau.`, r`By this chapter, the sequence changes the probability of error from $\sin^2\frac\epsilon2$ to $\sin^4\frac\epsilon2$, where $\epsilon$ is the extra angle of a 180° pulse. Here

$$\sin^4(0.015\pi)=${f(1e6 * sin(0.015 * PI) ** 4)}\times10^{-6}$$

The price is a pulse twice as long, so that the qubit is exposed to noise for longer.`]),
    part([r`Untuk mengukur frekuensinya dengan teliti dipakai cara Ramsey: pulsa $\frac\pi2$, menunggu selama $T=12$ µs, lalu pulsa $\frac\pi2$ lagi. Hasilnya $P_1=0.80$. Berapa pergeseran $\frac\delta{2\pi}$ terkecil yang cocok dengan hasil itu?`, r`To measure the frequency accurately, Ramsey's method is used: a $\frac\pi2$ pulse, a wait of $T=12$ µs, then another $\frac\pi2$ pulse. The result is $P_1=0.80$. What is the smallest shift $\frac\delta{2\pi}$ that agrees with this result?`], 'Hz', acos(0.6) / (2 * PI * 12e-6), [r`Dari $\frac{1+\cos\delta T}2=0.80$ didapat $\cos\delta T=0.6$, dan sudut terkecilnya $\delta T=0.927$ rad. Jadi $\frac\delta{2\pi}=\frac{0.927}{2\pi\cdot12\text{ µs}}=${f(acos(0.6) / (2 * PI * 12e-3))}$ kHz.

Kosinusnya berulang, jadi pergeseran yang berbeda kelipatan $\frac1T=83$ kHz memberi hasil yang sama. Karena itu orang mulai dengan $T$ yang pendek, lalu memperpanjangnya sedikit demi sedikit.`, r`From $\frac{1+\cos\delta T}2=0.80$ we get $\cos\delta T=0.6$, and the smallest angle is $\delta T=0.927$ rad. So $\frac\delta{2\pi}=\frac{0.927}{2\pi\cdot12\text{ µs}}=${f(acos(0.6) / (2 * PI * 12e-3))}$ kHz.

The cosine repeats, so shifts that differ by multiples of $\frac1T=83$ kHz give the same result. This is why one starts with a short $T$ and then lengthens it little by little.`])),
];

export const QS_NOISE_EXAMS = [
  exam('qs-x-redam', 'qs-redam', 40, ['Riwayat sebuah qubit', 'The life of a qubit'],
    [r`Sebuah qubit terganggu oleh lingkungannya dengan dua cara. Pertama, ia bisa jatuh dari $|1\rangle$ ke $|0\rangle$. Peluang ia masih di $|1\rangle$ setelah waktu $t$ adalah $e^{-t/T_1}$. Kedua, komponen mendatar vektor Bloch-nya menyusut seperti $e^{-t/T_2}$. Bagian penyusutan yang tidak berasal dari jatuhnya qubit disebut pemudaran murni, dengan waktu $T_\varphi$:

$$\frac1{T_2}=\frac1{2T_1}+\frac1{T_\varphi}$$

**Hasil pengukurannya.** Qubit yang disiapkan di $|1\rangle$ masih di sana dengan peluang $\frac12$ setelah 45 µs. Pengukuran lain memberi $T_2=50$ µs.

Di bagian (a) sampai (e) lingkungannya dianggap dingin, jadi qubit tidak pernah naik dari $|0\rangle$. Qubit yang mulai di $|+\rangle$, dengan vektor Bloch $(1,0,0)$, lalu punya $r_x=e^{-t/T_2}$ dan $r_z=1-e^{-t/T_1}$. Di (f) lingkungannya sedikit hangat.`,
      r`A qubit is disturbed by its environment in two ways. First, it can fall from $|1\rangle$ to $|0\rangle$. The probability that it is still in $|1\rangle$ after the time $t$ is $e^{-t/T_1}$. Second, the horizontal component of its Bloch vector shrinks like $e^{-t/T_2}$. The part of the shrinking that does not come from the qubit falling is called pure dephasing, with the time $T_\varphi$:

$$\frac1{T_2}=\frac1{2T_1}+\frac1{T_\varphi}$$

**The measurements.** A qubit prepared in $|1\rangle$ is still there with probability $\frac12$ after 45 µs. Another measurement gives $T_2=50$ µs.

In parts (a) to (e) the environment is taken to be cold, so the qubit never rises from $|0\rangle$. A qubit that starts in $|+\rangle$, with the Bloch vector $(1,0,0)$, then has $r_x=e^{-t/T_2}$ and $r_z=1-e^{-t/T_1}$. In (f) the environment is slightly warm.`], {},
    [r`Untuk (d), panah yang paling pendek punya $r_x^2+r_z^2$ yang paling kecil. Untuk (e), balik fase dengan peluang $p$ mengalikan $r_x$ dengan $1-2p$.`, r`For (d), the shortest arrow has the smallest $r_x^2+r_z^2$. For (e), a phase flip with probability $p$ multiplies $r_x$ by $1-2p$.`],
    part([r`Berapa $T_1$?`, r`What is $T_1$?`], 's', T1 * 1e-6, [r`$e^{-45/T_1}=\frac12$, jadi $T_1=\frac{45}{\ln2}=${f(T1)}$ µs. Waktu paruh dan $T_1$ karena itu tidak sama.`, r`$e^{-45/T_1}=\frac12$, so $T_1=\frac{45}{\ln2}=${f(T1)}$ µs. So the half-life and $T_1$ are not the same.`]),
    part([r`Berapa waktu pemudaran murninya, $T_\varphi$?`, r`What is the time of pure dephasing, $T_\varphi$?`], 's', Tphi * 1e-6, [r`Dari hubungan di soal, $\frac1{T_\varphi}=\frac1{T_2}-\frac1{2T_1}$:

$$T_\varphi=\left(\frac1{50}-\frac1{2\cdot${f(T1)}}\right)^{-1}=${f(Tphi)}\text{ µs}$$`, r`From the relation in the problem, $\frac1{T_\varphi}=\frac1{T_2}-\frac1{2T_1}$:

$$T_\varphi=\left(\frac1{50}-\frac1{2\cdot${f(T1)}}\right)^{-1}=${f(Tphi)}\text{ µs}$$`]),
    part([r`Qubitnya mulai di $|+\rangle$. Berapa panjang vektor Bloch-nya setelah 30 µs?`, r`The qubit starts in $|+\rangle$. How long is its Bloch vector after 30 µs?`], '', lengthAt(30), [r`$r_x=e^{-30/50}=${f(exp(-0.6))}$ dan $r_z=1-e^{-30/${f(T1)}}=${f(1 - exp(-30 / T1))}$. Panjangnya $\sqrt{r_x^2+r_z^2}=${f(lengthAt(30))}$.`, r`$r_x=e^{-30/50}=${f(exp(-0.6))}$ and $r_z=1-e^{-30/${f(T1)}}=${f(1 - exp(-30 / T1))}$. The length is $\sqrt{r_x^2+r_z^2}=${f(lengthAt(30))}$.`]),
    part([r`Panah itu mula-mula memendek, lalu memanjang lagi. Kapan panahnya paling pendek? Selesaikan secara numerik.`, r`The arrow first gets shorter, and then longer again. When is it shortest? Solve numerically.`], 's', dip * 1e-6, [r`Turunan $r_x^2+r_z^2$ harus nol. Setelah dibagi dua:

$$-\frac{e^{-2t/T_2}}{T_2}+\frac{\left(1-e^{-t/T_1}\right)e^{-t/T_1}}{T_1}=0$$

Penyelesaian numeriknya $t=${f(dip)}$ µs, dan panjangnya di sana ${f(lengthAt(dip))}. Pada saat itu qubitnya paling tidak murni, jadi paling kuat berkaitan dengan lingkungannya. Sesudahnya ia mendekati $|0\rangle$, yang murni lagi.`, r`The derivative of $r_x^2+r_z^2$ must be zero. Divided by two:

$$-\frac{e^{-2t/T_2}}{T_2}+\frac{\left(1-e^{-t/T_1}\right)e^{-t/T_1}}{T_1}=0$$

The numerical solution is $t=${f(dip)}$ µs, where the length is ${f(lengthAt(dip))}. At that moment the qubit is least pure, so most strongly linked to its environment. Afterwards it approaches $|0\rangle$, which is pure again.`]),
    part([r`Pemudaran murni selama 1.0 µs mengalikan $r_x$ dan $r_y$ dengan $e^{-t/T_\varphi}$. Akibatnya sama dengan sebuah gerbang $Z$ yang terjadi dengan peluang $p$. Berapa $p$?`, r`Pure dephasing during 1.0 µs multiplies $r_x$ and $r_y$ by $e^{-t/T_\varphi}$. The effect is the same as that of a gate $Z$ which happens with probability $p$. What is $p$?`], '%', 50 * (1 - exp(-1 / Tphi)), [r`Samakan kedua faktornya: $1-2p=e^{-1/${f(Tphi)}}$. Jadi $p=\frac12\left(1-e^{-1/${f(Tphi)}}\right)=${f(50 * (1 - exp(-1 / Tphi)))}\%$.`, r`Equate the two factors: $1-2p=e^{-1/${f(Tphi)}}$. So $p=\frac12\left(1-e^{-1/${f(Tphi)}}\right)=${f(50 * (1 - exp(-1 / Tphi)))}\%$.`]),
    part([r`Setelah waktu yang sangat lama ternyata masih 1.5% dari qubitnya di $|1\rangle$. Frekuensi qubitnya 5.0 GHz, dan $\frac h{k_B}=47.99$ mK/GHz. Suhu berapa, dalam **mK**, yang sesuai dengan perbandingan itu?`, r`After a very long time it turns out that 1.5% of the qubits are still in $|1\rangle$. The qubit frequency is 5.0 GHz, and $\frac h{k_B}=47.99$ mK/GHz. Which temperature, in **mK**, corresponds to this ratio?`], '', (MK * 5) / log(985 / 15), [r`Di kesetimbangan $\frac{P_1}{P_0}=e^{-hf/k_BT}$, jadi $\frac{hf}{k_BT}=\ln\frac{0.985}{0.015}=4.18$. Maka $T=\frac{47.99\cdot5.0}{4.18}=${f((MK * 5) / log(985 / 15))}$ mK.

Suhu ini disebut suhu efektif qubitnya. Biasanya ia lebih tinggi dari suhu kulkasnya.`, r`In equilibrium $\frac{P_1}{P_0}=e^{-hf/k_BT}$, so $\frac{hf}{k_BT}=\ln\frac{0.985}{0.015}=4.18$. Hence $T=\frac{47.99\cdot5.0}{4.18}=${f((MK * 5) / log(985 / 15))}$ mK.

This is called the effective temperature of the qubit. It is usually higher than the temperature of the refrigerator.`])),

  exam('qs-x-belit', 'qs-belit', 40, ['Pasangan yang tidak sempurna', 'Imperfect pairs'],
    [r`Sebuah sumber seharusnya membuat pasangan Bell $|\Phi\rangle=\frac{|00\rangle+|11\rangle}{\sqrt2}$. Karena derau, sebagian pasangannya sepenuhnya acak. Matriks rapat yang keluar adalah

$$\rho=v\,|\Phi\rangle\langle\Phi|+(1-v)\,\frac14,\qquad v=0.9$$

Di sini $\frac14$ berarti seperempat kali matriks identitas $4\times4$: kedua qubitnya acak dan tidak berkaitan. Qubit pertama diberikan kepada Alice, dan yang kedua kepada Bob.

**Uji Bell.** Alice mengukur di arah dengan sudut $a$ atau $a'$ dari sumbu $z$, dan Bob dengan sudut $b$ atau $b'$, semuanya di bidang $xz$. Hasilnya $\pm1$. Untuk pasangan yang sempurna rata-rata hasil kalinya $\langle AB\rangle=\cos(a-b)$. Bagian yang acak tidak memberi korelasi, jadi di sini $\langle AB\rangle=0.9\cos(a-b)$. Mereka menghitung

$$S=\langle AB\rangle+\langle AB'\rangle+\langle A'B\rangle-\langle A'B'\rangle$$

Hasil yang ditentukan oleh kesepakatan sebelumnya selalu memenuhi $|S|\le2$. Bagian (f) adalah tentang pasangan yang lain.`,
      r`A source is supposed to make Bell pairs $|\Phi\rangle=\frac{|00\rangle+|11\rangle}{\sqrt2}$. Because of noise, some of its pairs are completely random. The density matrix that comes out is

$$\rho=v\,|\Phi\rangle\langle\Phi|+(1-v)\,\frac14,\qquad v=0.9$$

Here $\frac14$ means a quarter times the $4\times4$ identity matrix: both qubits are random and not linked. The first qubit is given to Alice, and the second to Bob.

**The Bell test.** Alice measures along a direction at the angle $a$ or $a'$ from the $z$ axis, and Bob at the angle $b$ or $b'$, all in the $xz$ plane. The results are $\pm1$. For a perfect pair the mean of their product is $\langle AB\rangle=\cos(a-b)$. The random part gives no correlation, so here $\langle AB\rangle=0.9\cos(a-b)$. They calculate

$$S=\langle AB\rangle+\langle AB'\rangle+\langle A'B\rangle-\langle A'B'\rangle$$

Results fixed by an agreement made beforehand always satisfy $|S|\le2$. Part (f) is about a different pair.`], {},
    [r`Untuk pasangan yang sempurna nilai $S$ terbesar adalah $2\sqrt2$. Untuk (d), pikirkan penyambungan itu sebagai teleportasi: dengan peluang $v$ qubitnya sampai dengan utuh, dan kalau tidak, ia menjadi acak.`, r`For a perfect pair the largest $S$ is $2\sqrt2$. For (d), think of the joining as teleportation: with the probability $v$ the qubit arrives intact, and otherwise it becomes random.`],
    part([r`Berapa nilai $S$ terbesar yang bisa dicapai dengan pasangan dari sumber ini?`, r`What is the largest value of $S$ that can be reached with pairs from this source?`], '', 1.8 * sqrt(2), [r`Setiap korelasinya 0.9 kali korelasi pasangan yang sempurna, jadi $S$ juga: $0.9\cdot2\sqrt2=${f(1.8 * sqrt(2))}$.`, r`Every correlation is 0.9 times that of a perfect pair, so $S$ is too: $0.9\cdot2\sqrt2=${f(1.8 * sqrt(2))}$.`]),
    part([r`Alice memakai $a=0$ dan $a'=90^\circ$. Sudut yang terbaik untuk Bob adalah $\pm45^\circ$, tetapi alatnya salah dipasang di $b=30^\circ$ dan $b'=-30^\circ$. Berapa $S$?`, r`Alice uses $a=0$ and $a'=90^\circ$. The best angles for Bob are $\pm45^\circ$, but his instrument has been mounted wrongly at $b=30^\circ$ and $b'=-30^\circ$. What is $S$?`], '', 1.8 * (cos(30 * deg) + 0.5), [r`Keempat selisih sudutnya $-30^\circ$, $30^\circ$, $60^\circ$, dan $120^\circ$. Jadi

$$S=0.9\left(\cos30^\circ+\cos30^\circ+\cos60^\circ-\cos120^\circ\right)=0.9\left(2\cos30^\circ+1\right)=${f(1.8 * (cos(30 * deg) + 0.5))}$$

Nilainya masih di atas 2, jadi ujinya tetap berhasil.`, r`The four differences of angle are $-30^\circ$, $30^\circ$, $60^\circ$ and $120^\circ$. So

$$S=0.9\left(\cos30^\circ+\cos30^\circ+\cos60^\circ-\cos120^\circ\right)=0.9\left(2\cos30^\circ+1\right)=${f(1.8 * (cos(30 * deg) + 0.5))}$$

This is still above 2, so the test still succeeds.`]),
    part([r`Pasangan ini dipakai untuk meneleportasikan sebuah qubit di keadaan murni yang tidak dikenal. Berapa kemiripan rata-rata antara hasilnya dan keadaan aslinya?`, r`The pair is used to teleport a qubit in an unknown pure state. What is the average likeness between the result and the original state?`], '', 0.95, [r`Dengan bobot 0.9 keadaannya sampai dengan sempurna, dengan kemiripan 1. Dengan bobot 0.1 qubit Bob acak, dengan kemiripan $\frac12$. Rata-ratanya $0.9+0.1\cdot\frac12=0.95$.`, r`With the weight 0.9 the state arrives perfectly, with likeness 1. With the weight 0.1 Bob's qubit is random, with likeness $\frac12$. The mean is $0.9+0.1\cdot\frac12=0.95$.`]),
    part([r`Sebuah stasiun berada di antara Alice dan Bob. Alice membagi satu pasangan dengan stasiun itu, dan stasiun itu satu pasangan lain dengan Bob. Stasiun mengukur kedua qubitnya bersama-sama di basis Bell dan memberitahukan hasilnya. Sesudah itu qubit Alice dan qubit Bob menjadi terbelit, dan Bob mengoreksi qubitnya. Berapa $S$ terbesar untuk pasangan yang jauh ini?`, r`A station lies between Alice and Bob. Alice shares one pair with the station, and the station another pair with Bob. The station measures its two qubits together in the Bell basis and announces the result. After this the qubits of Alice and Bob are entangled, and Bob corrects his qubit. What is the largest $S$ for this distant pair?`], '', 1.62 * sqrt(2), [r`Pengukuran itu meneleportasikan qubit stasiun dari pasangan pertama ke Bob, dengan memakai pasangan kedua. Pasangan yang jauh hanya sempurna kalau kedua pasangannya baik, jadi $v=0.9^2=0.81$. Kalau tidak, hasilnya acak. Maka $S=0.81\cdot2\sqrt2=${f(1.62 * sqrt(2))}$.`, r`The measurement teleports the station's qubit of the first pair to Bob, using the second pair. The distant pair is only perfect if both pairs are good, so $v=0.9^2=0.81$. Otherwise the result is random. Hence $S=0.81\cdot2\sqrt2=${f(1.62 * sqrt(2))}$.`]),
    part([r`Dengan lebih banyak stasiun, beberapa pasangan bisa disambung berurutan. Berapa pasangan paling banyak yang bisa disambung supaya $S$ masih bisa lebih besar dari 2?`, r`With more stations, several pairs can be joined in a row. How many pairs can be joined at most so that $S$ can still be above 2?`], '', 3, [r`Dengan $n$ pasangan $v=0.9^n$. Syaratnya $0.9^n\cdot2\sqrt2>2$, jadi $0.9^n>\frac1{\sqrt2}$ dan $n<\frac{\ln\sqrt2}{-\ln0.9}=3.29$. Paling banyak 3.

Karena itu stasiun pengulang tidak bisa hanya menyambung. Mereka juga harus **memurnikan** pasangannya, yaitu membuat satu pasangan yang baik dari beberapa pasangan yang buruk.`, r`With $n$ pairs $v=0.9^n$. The condition is $0.9^n\cdot2\sqrt2>2$, so $0.9^n>\frac1{\sqrt2}$ and $n<\frac{\ln\sqrt2}{-\ln0.9}=3.29$. At most 3.

This is why repeater stations cannot just join pairs. They must also **purify** them, that is, make one good pair out of several bad ones.`], 0),
    part([r`Dua sistem yang masing-masing punya tiga tingkat berada di keadaan $\sqrt{0.5}|00\rangle+\sqrt{0.3}|11\rangle+\sqrt{0.2}|22\rangle$. Berapa entropi keterbelitannya, dalam **bit**?`, r`Two systems with three levels each are in the state $\sqrt{0.5}|00\rangle+\sqrt{0.3}|11\rangle+\sqrt{0.2}|22\rangle$. What is their entropy of entanglement, in **bits**?`], '', -0.5 * log2(0.5) - 0.3 * log2(0.3) - 0.2 * log2(0.2), [r`Keadaannya sudah dalam bentuk Schmidt, dengan $\lambda=0.5$, $0.3$, dan $0.2$. Entropinya

$$-0.5\log_20.5-0.3\log_20.3-0.2\log_20.2=${f(-0.5 * log2(0.5) - 0.3 * log2(0.3) - 0.2 * log2(0.2))}$$

Sepasang qubit paling banyak punya 1 bit. Dengan tiga tingkat batasnya $\log_23=1.58$ bit.`, r`The state is already in Schmidt form, with $\lambda=0.5$, $0.3$ and $0.2$. The entropy is

$$-0.5\log_20.5-0.3\log_20.3-0.2\log_20.2=${f(-0.5 * log2(0.5) - 0.3 * log2(0.3) - 0.2 * log2(0.2))}$$

A pair of qubits has at most 1 bit. With three levels the limit is $\log_23=1.58$ bits.`])),

  exam('qs-x-patok', 'qs-patok', 45, ['Dari mana galatnya?', 'Where does the error come from?'],
    [r`Galat gerbang sebuah qubit diukur dengan **benchmarking acak**. Qubit mulai di $|0\rangle$, melewati $m$ gerbang acak dan satu gerbang yang membatalkan semuanya, lalu diukur. Peluang rata-rata ia kembali ke $|0\rangle$ adalah $P(m)=A+Bp^m$, dan galat rata-rata per gerbang $\frac{1-p}2$.

Di percobaan yang kedua gerbang $X$ disisipkan setelah setiap gerbang acak. Lajunya lalu $p_G$, dan galat gerbang $X$ sendiri $r_X=\frac12\left(1-\frac{p_G}p\right)$.

| | $P(1)$ | $P(101)$ |
| Tanpa sisipan | 0.972 | 0.790 |
| Dengan $X$ disisipkan | 0.972 | 0.740 |

Di kedua percobaan $A=0.5$. Pulsa untuk $X$ berlangsung $t=30$ ns. Qubitnya punya $T_1=100$ µs dan $T_2=80$ µs. Peluruhan itu sendiri memberi galat $\frac t6\left(\frac1{T_1}+\frac2{T_2}\right)$, kalau $t$ pendek.

Anggap sisa galatnya berasal dari pulsa yang memutar terlalu jauh sebesar $\epsilon$. Galat rata-rata sebuah putaran yang meleset seperti itu adalah $\frac{1-\cos\epsilon}3$, dan kedua sumber galatnya dijumlahkan.`,
      r`The gate error of a qubit is measured by **randomised benchmarking**. The qubit starts in $|0\rangle$, passes through $m$ random gates and one gate that undoes them all, and is then measured. The average probability that it is back in $|0\rangle$ is $P(m)=A+Bp^m$, and the average error per gate is $\frac{1-p}2$.

In a second experiment the gate $X$ is inserted after every random gate. The rate is then $p_G$, and the error of the gate $X$ alone is $r_X=\frac12\left(1-\frac{p_G}p\right)$.

| | $P(1)$ | $P(101)$ |
| Without insertion | 0.972 | 0.790 |
| With $X$ inserted | 0.972 | 0.740 |

In both experiments $A=0.5$. The pulse for $X$ lasts $t=30$ ns. The qubit has $T_1=100$ µs and $T_2=80$ µs. This decay alone gives an error of $\frac t6\left(\frac1{T_1}+\frac2{T_2}\right)$, if $t$ is short.

Assume that the rest of the error comes from the pulse turning too far by $\epsilon$. The average error of such a rotation is $\frac{1-\cos\epsilon}3$, and the two sources of error add.`], {},
    [r`Bilangan $B$ hilang kalau kamu membagi $P(101)-A$ dengan $P(1)-A$. Hasilnya $p^{100}$. Simpan cukup banyak angka di belakang koma, karena $p$ sangat dekat dengan 1.`, r`The number $B$ disappears if you divide $P(101)-A$ by $P(1)-A$. The result is $p^{100}$. Keep enough decimals, because $p$ is very close to 1.`],
    part([r`Berapa galat rata-rata per gerbang acak?`, r`What is the average error per random gate?`], '%', 50 * (1 - pRef), [r`$p^{100}=\frac{0.790-0.5}{0.972-0.5}=\frac{0.290}{0.472}$, jadi $p=\left(\frac{0.290}{0.472}\right)^{1/100}=${f(pRef, 5)}$. Galatnya $\frac{1-p}2=${f(50 * (1 - pRef))}\%$.`, r`$p^{100}=\frac{0.790-0.5}{0.972-0.5}=\frac{0.290}{0.472}$, so $p=\left(\frac{0.290}{0.472}\right)^{1/100}=${f(pRef, 5)}$. The error is $\frac{1-p}2=${f(50 * (1 - pRef))}\%$.`]),
    part([r`Berapa galat gerbang $X$ sendiri, $r_X$?`, r`What is the error of the gate $X$ alone, $r_X$?`], '%', 100 * rX, [r`Dengan cara yang sama $p_G=\left(\frac{0.240}{0.472}\right)^{1/100}=${f(pX, 5)}$. Maka $r_X=\frac12\left(1-\frac{p_G}p\right)=${f(100 * rX)}\%$.`, r`In the same way $p_G=\left(\frac{0.240}{0.472}\right)^{1/100}=${f(pX, 5)}$. Hence $r_X=\frac12\left(1-\frac{p_G}p\right)=${f(100 * rX)}\%$.`]),
    part([r`Berapa bagian dari galat itu, dalam persen seperti di (b), yang berasal dari $T_1$ dan $T_2$?`, r`How much of this error, in percent as in (b), comes from $T_1$ and $T_2$?`], '%', 100 * decay, [r`Dengan $t=0.03$ µs:

$$\frac{0.03}6\left(\frac1{100}+\frac2{80}\right)=${f(100 * decay)}\%$$

Itu hanya sekitar seperlima dari $r_X$. Jadi masalah utamanya ada di kalibrasi pulsanya, bukan di bahan qubitnya.`, r`With $t=0.03$ µs:

$$\frac{0.03}6\left(\frac1{100}+\frac2{80}\right)=${f(100 * decay)}\%$$

This is only about a fifth of $r_X$. So the main problem is the calibration of the pulse, not the material of the qubit.`]),
    part([r`Berapa kelebihan sudut $\epsilon$ yang menjelaskan sisa galatnya?`, r`Which extra angle $\epsilon$ explains the rest of the error?`], '°', over / deg, [r`Sisa galatnya $r_X$ dikurangi hasil (c), dan nilainya harus $\frac{1-\cos\epsilon}3$. Jadi $\cos\epsilon=1-3(${f(rX)}-${f(decay)})$ dan $\epsilon=${f(over / deg)}^\circ$.`, r`The rest is $r_X$ minus the result of (c), and must equal $\frac{1-\cos\epsilon}3$. So $\cos\epsilon=1-3(${f(rX)}-${f(decay)})$ and $\epsilon=${f(over / deg)}^\circ$.`]),
    part([r`Sudut putar sebanding dengan amplitudo pulsanya, dan $X$ adalah putaran 180°. Berapa persen amplitudonya harus dikoreksi?`, r`The angle of rotation is proportional to the amplitude of the pulse, and $X$ is a rotation by 180°. By what percentage must the amplitude be corrected?`], '%', over / deg / 1.8, [r`$\frac\epsilon{180^\circ}=\frac{${f(over / deg)}}{180}=${f(over / deg / 1.8)}\%$.

Arah koreksinya tidak bisa diketahui dari percobaan ini. Galatnya bergantung pada $\cos\epsilon$, yang sama untuk putaran yang terlalu jauh dan yang kurang jauh.`, r`$\frac\epsilon{180^\circ}=\frac{${f(over / deg)}}{180}=${f(over / deg / 1.8)}\%$.

The direction of the correction cannot be found from this experiment. The error depends on $\cos\epsilon$, which is the same for turning too far and not far enough.`]),
    part([r`Tanpa koreksi, gerbang $X$ yang sama dikerjakan $N$ kali berturut-turut. Untuk keadaan awal yang terburuk peluang salah karena kelebihan sudutnya saja adalah $\sin^2\frac{N\epsilon}2$. Berapa $N$ terkecil supaya peluang itu paling sedikit 10%?`, r`Without correction, the same gate $X$ is applied $N$ times in a row. For the worst starting state the probability of error from the extra angle alone is $\sin^2\frac{N\epsilon}2$. What is the smallest $N$ for which this probability is at least 10%?`], '', ceil((2 * asin(sqrt(0.1))) / over), [r`$\sin^2\frac{N\epsilon}2=0.1$ memberi $\frac{N\epsilon}2=\arcsin\sqrt{0.1}=18.4^\circ$, jadi $N=${f((2 * asin(sqrt(0.1))) / over, 4)}$. Bilangan bulat berikutnya adalah ${ceil((2 * asin(sqrt(0.1))) / over)}.

Galat yang searah menumpuk dengan cepat. Karena itu deretan gerbang yang sama justru cara yang baik untuk mengukur $\epsilon$ dengan teliti.`, r`$\sin^2\frac{N\epsilon}2=0.1$ gives $\frac{N\epsilon}2=\arcsin\sqrt{0.1}=18.4^\circ$, so $N=${f((2 * asin(sqrt(0.1))) / over, 4)}$. The next integer is ${ceil((2 * asin(sqrt(0.1))) / over)}.

Errors in the same direction pile up fast. This is why a row of identical gates is a good way to measure $\epsilon$ accurately.`], 0)),
];

export const QS_USE_EXAMS = [
  exam('qs-x-kunci', 'qs-kunci', 35, ['Kunci untuk dua kota', 'A key for two cities'],
    [r`Dua kota dihubungkan oleh serat optik sepanjang $L=80$ km. Melaluinya mereka membuat sebuah kunci rahasia dengan protokol BB84. Setiap pulsa membawa satu foton, dan bit yang basisnya tidak cocok dibuang.

**Alatnya.** Seratnya kehilangan 0.2 dB per km. Sumbernya mengirim $10^9$ foton tunggal per detik. Detektornya menangkap 20% dari foton yang sampai. Detektor juga berbunyi tanpa foton dengan peluang $Y_0=10^{-6}$ per pulsa, dan bunyi seperti itu memberi bit yang acak. Optiknya tidak sempurna, jadi 1% dari foton yang tertangkap memberi bit yang salah.

**Rumusnya.** Sebut $\eta$ peluang bahwa sebuah foton sampai dan tertangkap. Laju galatnya, yaitu bagian bit yang salah, dan laju kunci yang aman per pulsa adalah

$$Q=\frac{\frac12Y_0+0.01\,\eta}{Y_0+\eta},\qquad R=\frac12(Y_0+\eta)\left[1-2h(Q)\right]$$

dengan $h(Q)=-Q\log_2Q-(1-Q)\log_2(1-Q)$. Kuncinya aman hanya kalau $Q<11.0\%$. Eve adalah orang yang mencoba menyadap.`,
      r`Two cities are joined by an optical fibre of length $L=80$ km. Through it they make a secret key with the BB84 protocol. Every pulse carries one photon, and bits whose bases do not match are thrown away.

**The equipment.** The fibre loses 0.2 dB per km. The source sends $10^9$ single photons per second. The detectors catch 20% of the photons that arrive. They also click without a photon with the probability $Y_0=10^{-6}$ per pulse, and such a click gives a random bit. The optics are not perfect, so 1% of the photons caught give a wrong bit.

**The formulas.** Let $\eta$ be the probability that a photon arrives and is caught. The error rate, that is, the fraction of wrong bits, and the secure key rate per pulse are

$$Q=\frac{\frac12Y_0+0.01\,\eta}{Y_0+\eta},\qquad R=\frac12(Y_0+\eta)\left[1-2h(Q)\right]$$

with $h(Q)=-Q\log_2Q-(1-Q)\log_2(1-Q)$. The key is secure only if $Q<11.0\%$. Eve is the person who tries to eavesdrop.`], {},
    [r`Kerugian sebesar $x$ dB berarti dayanya dikalikan $10^{-x/10}$. Untuk (d), menyadap sebuah foton dengan mengukur dan mengirim ulang menimbulkan galat dengan peluang $\frac14$. Untuk (g), cari dahulu $\eta$ yang memberi $Q=11.0\%$.`, r`A loss of $x$ dB means that the power is multiplied by $10^{-x/10}$. For (d), intercepting a photon by measuring and resending causes an error with the probability $\frac14$. For (g), first find the $\eta$ that gives $Q=11.0\%$.`],
    part([r`Berapa peluang $\eta$ bahwa sebuah foton sampai dan tertangkap?`, r`What is the probability $\eta$ that a photon arrives and is caught?`], '', eta80, [r`Kerugian seratnya $0.2\cdot80=16$ dB, jadi $10^{-1.6}$ dari fotonnya sampai. Dikalikan dengan 20% dari detektornya: $\eta=0.2\cdot10^{-1.6}=${f(eta80)}$.`, r`The loss of the fibre is $0.2\cdot80=16$ dB, so $10^{-1.6}$ of the photons arrive. Multiplied by the 20% of the detectors: $\eta=0.2\cdot10^{-1.6}=${f(eta80)}$.`]),
    part([r`Berapa laju galat $Q$ kalau tidak ada penyadap?`, r`What is the error rate $Q$ if there is no eavesdropper?`], '%', 100 * Q80, [r`$Q=\frac{0.5\cdot10^{-6}+0.01\cdot${f(eta80)}}{10^{-6}+${f(eta80)}}=${f(100 * Q80, 4)}\%$. Di jarak ini hitungan gelapnya hampir tidak berpengaruh.`, r`$Q=\frac{0.5\cdot10^{-6}+0.01\cdot${f(eta80)}}{10^{-6}+${f(eta80)}}=${f(100 * Q80, 4)}\%$. At this distance the dark counts hardly matter.`]),
    part([r`Berapa laju kunci yang aman, dalam **Mbit/s**?`, r`What is the secure key rate, in **Mbit/s**?`], '', 1000 * keyRate(80, 1e-6), [r`$h(Q)=${f(h2(Q80))}$, jadi $R=\frac12\cdot${f(eta80)}\cdot(1-2\cdot${f(h2(Q80))})=${f(keyRate(80, 1e-6))}$ per pulsa. Dikalikan $10^9$ pulsa per detik: ${f(1000 * keyRate(80, 1e-6))} Mbit/s.`, r`$h(Q)=${f(h2(Q80))}$, so $R=\frac12\cdot${f(eta80)}\cdot(1-2\cdot${f(h2(Q80))})=${f(keyRate(80, 1e-6))}$ per pulse. Multiplied by $10^9$ pulses per second: ${f(1000 * keyRate(80, 1e-6))} Mbit/s.`]),
    part([r`Pada suatu hari terukur $Q=3.5\%$. Anggap selisihnya dari 1% seluruhnya berasal dari Eve, yang mengukur sebagian foton di basis acak dan mengirim ulang hasilnya. Berapa persen foton yang ia sadap?`, r`One day $Q=3.5\%$ is measured. Assume that the excess over 1% comes entirely from Eve, who measures some of the photons in a random basis and resends her result. What percentage of the photons does she intercept?`], '%', 10, [r`Kalau ia menyadap sebagian $f$ dari fotonnya, galat tambahannya $\frac f4$. Dari $\frac f4=2.5\%$ didapat $f=10\%$.`, r`If she intercepts a fraction $f$ of the photons, the additional error is $\frac f4$. From $\frac f4=2.5\%$ we get $f=10\%$.`]),
    part([r`Alice dan Bob tidak tahu cara Eve menyadap, jadi mereka memakai rumus umumnya. Dengan $Q=3.5\%$, berapa persen dari bit yang basisnya cocok bisa dijadikan kunci yang aman?`, r`Alice and Bob do not know how Eve eavesdrops, so they use the general formula. With $Q=3.5\%$, what percentage of the bits with matching bases can be turned into a secure key?`], '%', 100 * (1 - 2 * h2(0.035)), [r`$h(0.035)=${f(h2(0.035))}$, jadi bagian yang aman $1-2h(0.035)=${f(100 * (1 - 2 * h2(0.035)))}\%$.`, r`$h(0.035)=${f(h2(0.035))}$, so the secure part is $1-2h(0.035)=${f(100 * (1 - 2 * h2(0.035)))}\%$.`]),
    part([r`Misalkan Eve menyadap **semua** foton, dan alatnya sempurna. Berapa bit uji yang harus dibandingkan paling sedikit supaya peluang ia tidak ketahuan kurang dari $10^{-9}$?`, r`Suppose that Eve intercepts **every** photon, and that the equipment is perfect. How many test bits must be compared, at the least, so that the probability of her not being noticed is below $10^{-9}$?`], '', 73, [r`Setiap bit uji cocok dengan peluang $\frac34$. Syaratnya $0.75^n<10^{-9}$, jadi $n>\frac{9\ln10}{-\ln0.75}=72.04$. Diperlukan 73 bit.`, r`Each test bit agrees with the probability $\frac34$. The condition is $0.75^n<10^{-9}$, so $n>\frac{9\ln10}{-\ln0.75}=72.04$. It takes 73 bits.`], 0),
    part([r`Dengan alat yang sama tetapi serat yang lebih panjang, berapa jarak terjauh yang masih memberi kunci yang aman, dalam **km**?`, r`With the same equipment but a longer fibre, what is the greatest distance that still gives a secure key, in **km**?`], '', reach, [r`**Syaratnya.** Kuncinya habis di $Q=0.110$. Dari $\frac12Y_0+0.01\eta=0.110(Y_0+\eta)$ didapat $\eta=\frac{0.39}{0.10}Y_0=3.9\times10^{-6}$.

**Jaraknya.** $0.2\cdot10^{-0.02L}=3.9\times10^{-6}$ memberi $L=${f(reach)}$ km. Di sana hitungan gelapnya sudah sebanding dengan sinyalnya.`, r`**The condition.** The key runs out at $Q=0.110$. From $\frac12Y_0+0.01\eta=0.110(Y_0+\eta)$ we get $\eta=\frac{0.39}{0.10}Y_0=3.9\times10^{-6}$.

**The distance.** $0.2\cdot10^{-0.02L}=3.9\times10^{-6}$ gives $L=${f(reach)}$ km. There the dark counts have become comparable to the signal.`])),

  exam('qs-x-algoritma', 'qs-algoritma', 35, ['Seberapa cepat Grover?', 'How fast is Grover?'],
    [r`Kamu mencari sebuah jawaban di antara $N=2^{20}$ kemungkinan. Kamu hanya bisa memeriksa apakah sebuah kemungkinan benar. Algoritma Grover mulai dari superposisi merata dan mengulang satu langkah, yang berisi satu panggilan orakel. Kalau $M$ dari kemungkinan itu benar, peluang mendapat jawaban yang benar setelah $k$ langkah adalah

$$P=\sin^2\left((2k+1)\vartheta\right),\qquad\sin\vartheta=\sqrt{\frac MN}$$

Komputer biasa memeriksa kemungkinannya satu per satu. Untuk $M=1$ ia memerlukan rata-rata $\frac N2$ pemeriksaan.

Bagian (e) dan (f) tidak memakai $N=2^{20}$.`,
      r`You are looking for an answer among $N=2^{20}$ possibilities. All you can do is check whether a possibility is right. Grover's algorithm starts from an even superposition and repeats one step, which contains one call to the oracle. If $M$ of the possibilities are right, the probability of a right answer after $k$ steps is

$$P=\sin^2\left((2k+1)\vartheta\right),\qquad\sin\vartheta=\sqrt{\frac MN}$$

An ordinary computer checks the possibilities one by one. For $M=1$ it needs $\frac N2$ checks on average.

Parts (e) and (f) do not use $N=2^{20}$.`], {},
    [r`Untuk $M=1$ $\sin\vartheta=2^{-10}$. Peluangnya paling besar kalau $(2k+1)\vartheta$ sedekat mungkin dengan 90°. Untuk (c), kalau setiap percobaan berhasil dengan peluang $P$, rata-rata diperlukan $\frac1P$ percobaan.`, r`For $M=1$, $\sin\vartheta=2^{-10}$. The probability is largest when $(2k+1)\vartheta$ is as close as possible to 90°. For (c), if each attempt succeeds with the probability $P$, it takes $\frac1P$ attempts on average.`],
    part([r`Hanya ada satu jawaban yang benar. Berapa jumlah langkah yang terbaik?`, r`There is only one right answer. What is the best number of steps?`], '', Math.round(PI / (4 * theta) - 0.5), [r`Dari $(2k+1)\vartheta=\frac\pi2$ didapat $k=\frac\pi{4\vartheta}-\frac12=${f(PI / (4 * theta) - 0.5, 5)}$. Bilangan bulat yang terdekat ${Math.round(PI / (4 * theta) - 0.5)}.

Komputer biasa memerlukan rata-rata sekitar setengah juta pemeriksaan.`, r`From $(2k+1)\vartheta=\frac\pi2$ we get $k=\frac\pi{4\vartheta}-\frac12=${f(PI / (4 * theta) - 0.5, 5)}$. The nearest integer is ${Math.round(PI / (4 * theta) - 0.5)}.

An ordinary computer needs about half a million checks on average.`], 0),
    part([r`Mesinnya terlalu bising untuk rangkaian yang panjang, dan hanya bisa menjalankan 400 langkah. Berapa peluang mendapat jawaban yang benar?`, r`The machine is too noisy for long circuits, and can only run 400 steps. What is the probability of getting the right answer?`], '', sin(801 * theta) ** 2, [r`Dengan $k=400$: $2k+1=801$, dan $P=\sin^2(801\vartheta)=${f(sin(801 * theta) ** 2)}$.`, r`With $k=400$: $2k+1=801$, and $P=\sin^2(801\vartheta)=${f(sin(801 * theta) ** 2)}$.`]),
    part([r`Percobaan 400 langkah itu diulang dari awal, dan jawabannya diperiksa setiap kali, sampai berhasil. Berapa langkah seluruhnya, rata-rata?`, r`This run of 400 steps is repeated from the start, and its answer checked each time, until it succeeds. How many steps does this take in total, on average?`], '', 400 / sin(801 * theta) ** 2, [r`Rata-rata diperlukan $\frac1P$ percobaan, masing-masing 400 langkah: $\frac{400}{${f(sin(801 * theta) ** 2)}}=${f(400 / sin(801 * theta) ** 2)}$.

Jumlahnya hampir sama dengan di (a), padahal rangkaiannya hanya setengah panjangnya. Untuk mesin yang bising ini pilihan yang lebih baik.`, r`On average it takes $\frac1P$ attempts of 400 steps each: $\frac{400}{${f(sin(801 * theta) ** 2)}}=${f(400 / sin(801 * theta) ** 2)}$.

This is almost the same as in (a), although the circuit is only half as long. For a noisy machine this is the better choice.`]),
    part([r`Ternyata ada **empat** jawaban yang benar, tetapi kamu tidak mengetahuinya dan tetap menjalankan 804 langkah. Berapa peluang mendapat salah satunya, dalam **bagian per sejuta**?`, r`It turns out that there are **four** right answers, but you do not know this and still run 804 steps. What is the probability of getting one of them, in **parts per million**?`], '', 1e6 * sin(1609 * asin(2 ** -9)) ** 2, [r`Sekarang $\sin\vartheta=\sqrt{\frac4N}=2^{-9}$, jadi sudutnya kira-kira dua kali lebih besar. Setelah 804 langkah $1609\,\vartheta=${f((1609 * asin(2 ** -9)) / deg, 5)}^\circ$, hampir tepat setengah putaran. Peluangnya hanya ${f(1e6 * sin(1609 * asin(2 ** -9)) ** 2)} bagian per sejuta.

Dengan lebih banyak jawaban yang benar hasilnya justru lebih buruk, karena puncaknya sudah terlewati. Kalau $M$ tidak diketahui, orang memakai jumlah langkah yang dipilih acak.`, r`Now $\sin\vartheta=\sqrt{\frac4N}=2^{-9}$, so the angle is about twice as large. After 804 steps $1609\,\vartheta=${f((1609 * asin(2 ** -9)) / deg, 5)}^\circ$, almost exactly half a turn. The probability is only ${f(1e6 * sin(1609 * asin(2 ** -9)) ** 2)} parts per million.

With more right answers the result is actually worse, because the peak has been passed. If $M$ is not known, one uses numbers of steps chosen at random.`]),
    part([r`Satu panggilan orakel di mesin kuantum $10^5$ kali lebih lama dari satu pemeriksaan di komputer biasa. Untuk $M=1$ Grover memerlukan $\frac\pi4\sqrt N$ panggilan, dan komputer biasa $\frac N2$ pemeriksaan. Di atas $N$ berapa Grover lebih cepat?`, r`One call to the oracle on a quantum machine takes $10^5$ times as long as one check on an ordinary computer. For $M=1$ Grover needs $\frac\pi4\sqrt N$ calls, and the ordinary computer $\frac N2$ checks. Above which $N$ is Grover faster?`], '', (PI / 2) ** 2 * 1e10, [r`Samakan kedua waktunya: $10^5\cdot\frac\pi4\sqrt N=\frac N2$. Bagi dengan $\sqrt N$: $\sqrt N=\frac\pi2\cdot10^5$, jadi $N=${f((PI / 2) ** 2 * 10)}\times10^9$.`, r`Equate the two times: $10^5\cdot\frac\pi4\sqrt N=\frac N2$. Divide by $\sqrt N$: $\sqrt N=\frac\pi2\cdot10^5$, so $N=${f((PI / 2) ** 2 * 10)}\times10^9$.`]),
    part([r`Soal Deutsch-Jozsa dikerjakan dengan komputer biasa: sebuah fungsi yang konstan atau seimbang dicoba pada 12 masukan acak. Fungsinya ternyata seimbang, jadi setiap percobaan memberi 0 atau 1 dengan peluang sama. Berapa peluang bahwa ke-12 nilainya sama semua, sehingga kita salah menyimpulkan bahwa fungsinya konstan? Jawab dalam **bagian per sejuta**.`, r`The Deutsch-Jozsa problem is done on an ordinary computer: a function that is constant or balanced is tried on 12 random inputs. The function is in fact balanced, so each trial gives 0 or 1 with equal probability. What is the probability that all 12 values are equal, so that we wrongly conclude that the function is constant? Answer in **parts per million**.`], '', 1e6 / 2048, [r`Semuanya 0 punya peluang $2^{-12}$, dan begitu juga semuanya 1. Jumlahnya $2^{-11}=${f(1e6 / 2048)}\times10^{-6}$. Kalau galat sekecil itu diterima, komputer biasa menyelesaikan soal ini dengan mudah.`, r`All 0 has the probability $2^{-12}$, and so has all 1. The sum is $2^{-11}=${f(1e6 / 2048)}\times10^{-6}$. If such a small error is accepted, an ordinary computer solves this problem easily.`])),

  exam('qs-x-koreksi', 'qs-koreksi', 40, ['Berapa mahal satu qubit yang bagus?', 'What does one good qubit cost?'],
    [r`Sebuah kode menyimpan satu qubit logis di banyak qubit fisik. Soal ini memeriksa apa yang didapat dan berapa harganya.

**Kode pengulangan** dengan $n$ qubit menyimpan $\alpha|0\ldots0\rangle+\beta|1\ldots1\rangle$. Ia membandingkan qubit yang bertetangga dan mengikuti mayoritasnya. Galat $X$ diperbaiki selama kurang dari setengah qubitnya terbalik. Terhadap galat $Z$ ia tidak melindungi: satu $Z$ di qubit mana pun menjadi $Z$ pada qubit logisnya, dan dua $Z$ saling menghapus. Bagian (a) sampai (c) adalah tentang kode ini.

**Kode permukaan** dengan jarak $d$, yang selalu ganjil, memakai $2d^2-1$ qubit fisik per qubit logis. Kalau galat gerbangnya $p$, galat logis per putaran kira-kira

$$p_L=0.1\left(\frac p{1\%}\right)^{(d+1)/2}$$

Bagian (d) sampai (f) adalah tentang kode ini. Semua galat di soal ini tidak saling bergantung, dan sindromnya dibaca dengan sempurna.`,
      r`A code stores one logical qubit in many physical qubits. This problem examines what is gained and what it costs.

**The repetition code** with $n$ qubits stores $\alpha|0\ldots0\rangle+\beta|1\ldots1\rangle$. It compares neighbouring qubits and follows the majority. Errors $X$ are repaired as long as fewer than half of the qubits are flipped. Against errors $Z$ it gives no protection: one $Z$ on any qubit becomes a $Z$ on the logical qubit, and two $Z$ cancel. Parts (a) to (c) are about this code.

**The surface code** of distance $d$, which is always odd, uses $2d^2-1$ physical qubits per logical qubit. If the gate error is $p$, the logical error per cycle is roughly

$$p_L=0.1\left(\frac p{1\%}\right)^{(d+1)/2}$$

Parts (d) to (f) are about this code. All errors in this problem are independent, and the syndrome is read perfectly.`], {},
    [r`Untuk (b), kode itu gagal kalau jumlah $Z$-nya **ganjil**. Peluang jumlah yang ganjil dari $n$ kejadian dengan peluang $q$ adalah $\frac{1-(1-2q)^n}2$. Untuk (c), tulis putarannya sebagai kombinasi dari identitas dan $X$.`, r`For (b), the code fails if the number of $Z$ is **odd**. The probability of an odd number among $n$ events of probability $q$ is $\frac{1-(1-2q)^n}2$. For (c), write the rotation as a combination of the identity and $X$.`],
    part([r`Kode pengulangannya punya $n=5$ qubit, dan setiap qubit terbalik ($X$) dengan peluang $p=2\%$. Berapa peluang qubit logisnya terbalik setelah koreksi, dalam **bagian per sejuta**?`, r`The repetition code has $n=5$ qubits, and each qubit is flipped ($X$) with the probability $p=2\%$. What is the probability that the logical qubit is flipped after the correction, in **parts per million**?`], '', 1e6 * majority(5, 0.02), [r`Kodenya gagal kalau tiga, empat, atau lima qubit terbalik. Ada 10 cara memilih tiga qubit, dan 5 cara memilih empat:

$$10p^3(1-p)^2+5p^4(1-p)+p^5=${f(1e6 * majority(5, 0.02))}\times10^{-6}$$`, r`The code fails if three, four or five qubits are flipped. There are 10 ways to choose three qubits, and 5 ways to choose four:

$$10p^3(1-p)^2+5p^4(1-p)+p^5=${f(1e6 * majority(5, 0.02))}\times10^{-6}$$`]),
    part([r`Setiap qubit dari kode lima qubit itu juga terkena $Z$ dengan peluang 0.3%. Berapa peluang bahwa qubit logisnya terkena $Z$?`, r`Each qubit of this five-qubit code is also hit by a $Z$ with the probability 0.3%. What is the probability that the logical qubit is hit by a $Z$?`], '%', 50 * (1 - 0.994 ** 5), [r`Dua $Z$ saling menghapus, jadi yang merusak adalah jumlah yang ganjil: $\frac{1-(1-2\cdot0.003)^5}2=${f(50 * (1 - 0.994 ** 5))}\%$.

Itu hampir lima kali galat satu qubit, dan jauh lebih besar dari galat $X$ di (a). Kode ini hanya menjaga dari satu jenis galat, dan memperburuk jenis yang lain.`, r`Two $Z$ cancel, so it is an odd number that does damage: $\frac{1-(1-2\cdot0.003)^5}2=${f(50 * (1 - 0.994 ** 5))}\%$.

This is almost five times the error of one qubit, and far larger than the error $X$ in (a). This code guards only against one kind of error, and makes the other kind worse.`]),
    part([r`Di sebuah kode pengulangan dengan tiga qubit satu qubit diputar 6° terlalu jauh mengelilingi sumbu $x$. Lalu sindromnya diukur. Berapa peluang bahwa sindrom itu melaporkan sebuah galat?`, r`In a repetition code with three qubits one qubit is turned 6° too far about the $x$ axis. Then the syndrome is measured. What is the probability that the syndrome reports an error?`], '%', 100 * sin(3 * deg) ** 2, [r`Putaran sebesar 6° mengelilingi $x$ adalah $\cos3^\circ\cdot1-i\sin3^\circ\,X$. Pengukuran sindrom memilih salah satunya: "tidak ada galat" dengan peluang $\cos^23^\circ$, atau $X$ yang penuh dengan peluang $\sin^23^\circ=${f(100 * sin(3 * deg) ** 2)}\%$.

Kalau galatnya dilaporkan, ia diperbaiki. Kalau tidak dilaporkan, qubitnya memang sudah kembali ke tempatnya. Di kedua kasus keadaan akhirnya tepat.`, r`A rotation by 6° about $x$ is $\cos3^\circ\cdot1-i\sin3^\circ\,X$. Measuring the syndrome picks one of the two: "no error" with the probability $\cos^23^\circ$, or a full $X$ with the probability $\sin^23^\circ=${f(100 * sin(3 * deg) ** 2)}\%$.

If the error is reported, it is repaired. If it is not reported, the qubit is already back in its place. In both cases the final state is exact.`]),
    part([r`Sekarang kode permukaan, dengan galat gerbang $p=0.15\%$. Berapa $d$ terkecil supaya $p_L\le10^{-10}$?`, r`Now the surface code, with a gate error of $p=0.15\%$. What is the smallest $d$ for which $p_L\le10^{-10}$?`], '', 21, [r`Syaratnya $0.1\cdot0.15^{(d+1)/2}\le10^{-10}$, jadi $\frac{d+1}2\ge\frac{\ln10^{-9}}{\ln0.15}=${f(log(1e-9) / log(0.15), 4)}$. Karena $d$ ganjil, $\frac{d+1}2$ bilangan bulat, jadi nilainya 11 dan $d=21$.`, r`The condition is $0.1\cdot0.15^{(d+1)/2}\le10^{-10}$, so $\frac{d+1}2\ge\frac{\ln10^{-9}}{\ln0.15}=${f(log(1e-9) / log(0.15), 4)}$. As $d$ is odd, $\frac{d+1}2$ is an integer, so it is 11 and $d=21$.`], 0),
    part([r`Berapa qubit fisik yang diperlukan untuk 100 qubit logis dengan jarak dari (d)?`, r`How many physical qubits are needed for 100 logical qubits with the distance of (d)?`], '', 88100, [r`Setiap qubit logis memerlukan $2\cdot21^2-1=881$ qubit fisik. Untuk 100 qubit logis: $88\,100$.`, r`Every logical qubit needs $2\cdot21^2-1=881$ physical qubits. For 100 logical qubits: $88\,100$.`], 0),
    part([r`Sebuah percobaan melaporkan galat logis 0.143% per putaran di $d=7$. Setiap kali $d$ bertambah 2, galatnya turun 2.14 kali. Kalau kecenderungan itu berlanjut, berapa $d$ terkecil yang memberi galat paling besar $10^{-6}$?`, r`An experiment reports a logical error of 0.143% per cycle at $d=7$. Each time $d$ grows by 2, the error falls by a factor of 2.14. If this trend continues, what is the smallest $d$ that gives an error of at most $10^{-6}$?`], '', 27, [r`Galatnya harus turun $\frac{0.00143}{10^{-6}}=1430$ kali. Jumlah langkahnya $\frac{\ln1430}{\ln2.14}=${f(log(1430) / log(2.14))}$, jadi diperlukan 10 langkah. Maka $d=7+2\cdot10=27$, dengan $2\cdot27^2-1=1457$ qubit fisik.`, r`The error must fall by a factor of $\frac{0.00143}{10^{-6}}=1430$. The number of steps is $\frac{\ln1430}{\ln2.14}=${f(log(1430) / log(2.14))}$, so 10 steps are needed. Hence $d=7+2\cdot10=27$, with $2\cdot27^2-1=1457$ physical qubits.`], 0)),
];
