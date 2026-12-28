// Olympiad problems of the circuit lessons, second half. Format and rules as in exams-3.js.
import { dots, el, exam, part, r, w } from './exam.js';

const { PI, sqrt, exp, log, asin, cos, sin, hypot } = Math;
const e0 = 8.8541878e-12; const mu0 = 4e-7 * PI;
const src = (name, url) => ({ source: { name, url } });
const usapho = (year, no, url) => src(`USAPhO ${year}, ${no}`, `https://aapt.org/physicsteam/${url}`);

/** Bridge rectifier with a smoothing capacitor: [ripple, peak current], exact for ideal threshold diodes. */
const rectifier = (() => {
  const [V, drop, om, tau, R] = [12, 1.4, 100 * PI, 0.1, 100];
  const bisect = (f, a, b) => { const s = f(a) > 0; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (f(m) > 0 === s) a = m; else b = m; } return a; };
  const off = bisect((t) => V * om * cos(om * t) + (V * sin(om * t) - drop) / tau, 0.004, 0.0055); // the diodes let go
  const v = (t) => (V * sin(om * off) - drop) * exp(-(t - off) / tau);
  const on = bisect((t) => v(t) - (V * sin(om * (t - 0.01)) - drop), 0.0105, 0.0149);
  return { ripple: V - drop - v(on), peak: (tau / R) * V * om * cos(om * (on - 0.01)) + v(on) / R };
})();
const reader = { L: 1 / ((2 * PI * 150e6) ** 2 * 0.5e-12) };
const readout = (() => { const x = 2 * PI * 150e6 * 200e3 * 0.5e-12; const re = 200e3 / (1 + x * x); const im = 2 * PI * 150e6 * reader.L - re * x; const d = hypot(re + 50, im) ** 2; return { re, gamma: hypot(1 + (re * re - 2500 + im * im) / d, (100 * im) / d) }; })();
const spike = 0.8e-6 * log(16) + (40e-6 / 14) * log(3.1);

export const OLYMPIAD_2 = [
  exam('ol-opamp', 'op-amp', 45, ['Tiga rangkaian op-amp', 'Three op-amp circuits'],
    [r`Sebuah op-amp punya masukan $+$ dengan tegangan $V_+$, masukan $-$ dengan tegangan $V_-$, dan keluaran $V_o$. Kedua masukan tidak menarik arus. Keluarannya bersifat seperti sumber tegangan ideal dengan
$$V_o=G\,(V_+-V_-)$$
dan $G$ adalah bilangan positif yang besar. Semua tegangan diukur terhadap ground. Kalau sebuah pertanyaan menyebut op-amp **ideal**, ambillah batas $G\to\infty$. Kalau nilai $G$ diberikan, hitunglah dengan nilai itu.

**Rangkaian 1.** Masukan sinyal $V_{in}$ terhubung ke $+$. Resistor 15 kΩ menghubungkan keluaran dengan $-$, dan resistor 1 kΩ menghubungkan $-$ dengan ground.

**Rangkaian 2.** Tegangan $V_1$ terhubung ke $-$ lewat sebuah resistor $R$, dan resistor $R$ lain menghubungkan keluaran dengan $-$. Tegangan $V_2$ terhubung ke $+$ lewat resistor $R$, dan resistor $R$ keempat menghubungkan $+$ dengan ground.

**Rangkaian 3.** Masukan $+$ terhubung ke ground. Sinyal $V_{in}(t)$ masuk ke $-$ lewat kapasitor $C=100$ nF, dan resistor $R=10$ kΩ menghubungkan keluaran dengan $-$.

Soal aslinya meminta $\frac{V_o}{V_{in}}$ rangkaian 1, serta rumus keluaran rangkaian 2 dan 3 untuk op-amp ideal. Kami memberinya angka, dan menambahkan akibat dari $G$ yang terbatas, resistor yang tidak tepat, dan pertukaran $R$ dengan $C$.`,
    r`An op-amp has a $+$ input at voltage $V_+$, a $-$ input at voltage $V_-$, and an output $V_o$. The two inputs draw no current. The output behaves like an ideal voltage source with
$$V_o=G\,(V_+-V_-)$$
where $G$ is a large positive number. All voltages are measured from ground. Where a question calls the op-amp **ideal**, take the limit $G\to\infty$. Where a value of $G$ is given, compute with that value.

**Circuit 1.** The signal input $V_{in}$ is connected to $+$. A 15 kΩ resistor joins the output to $-$, and a 1 kΩ resistor joins $-$ to ground.

**Circuit 2.** The voltage $V_1$ is connected to $-$ through a resistor $R$, and another resistor $R$ joins the output to $-$. The voltage $V_2$ is connected to $+$ through a resistor $R$, and a fourth resistor $R$ joins $+$ to ground.

**Circuit 3.** The $+$ input is connected to ground. The signal $V_{in}(t)$ enters $-$ through a capacitor $C=100$ nF, and a resistor $R=10$ kΩ joins the output to $-$.

The original asks for $\frac{V_o}{V_{in}}$ of circuit 1, and for the output formulas of circuits 2 and 3 with an ideal op-amp. We have given it numbers and added the effects of a finite $G$, of an inexact resistor, and of exchanging $R$ and $C$.`],
    usapho(2016, 'A2', 'upload/USAPhO-2016-Solutions.pdf'),
    [r`Aturan $V_+=V_-$ berlaku untuk op-amp ideal dengan umpan balik negatif. Kalau $G$ diberikan, jangan pakai aturan itu. Tulis $V_o=G(V_+-V_-)$ dan nyatakan $V_-$ dengan $V_o$.`, r`The rule $V_+=V_-$ holds for an ideal op-amp with negative feedback. If $G$ is given, do not use it. Write $V_o=G(V_+-V_-)$ and express $V_-$ through $V_o$.`],
    part([r`**Rangkaian 1** dengan $G=1000$. Berapa $\frac{V_o}{V_{in}}$, dengan 4 angka?`, r`**Circuit 1** with $G=1000$. What is $\frac{V_o}{V_{in}}$, to 4 digits?`], '', 1 / (1 / 1000 + 1 / 16), [r`Masukan $-$ tidak menarik arus, jadi kedua resistor membentuk pembagi tegangan: $V_-=\frac1{15+1}V_o=\frac{V_o}{16}$. Masukkan ke persamaan op-amp:
$$V_o=G\left(V_{in}-\frac{V_o}{16}\right)\quad\Rightarrow\quad\frac{V_o}{V_{in}}=\frac1{\frac1G+\frac1{16}}=15.75$$

Untuk $G\to\infty$ hasilnya 16, yaitu $1+\frac{15}1$. Dengan $G=1000$ hasilnya 1,6% lebih kecil.`, r`The $-$ input draws no current, so the two resistors form a voltage divider: $V_-=\frac1{15+1}V_o=\frac{V_o}{16}$. Insert this into the op-amp equation:
$$V_o=G\left(V_{in}-\frac{V_o}{16}\right)\quad\Rightarrow\quad\frac{V_o}{V_{in}}=\frac1{\frac1G+\frac1{16}}=15.75$$

For $G\to\infty$ the result is 16, namely $1+\frac{15}1$. With $G=1000$ it is 1.6% smaller.`], 0.004),
    part([r`**Rangkaian 2**, ideal, dengan keempat resistor sama besar. Berapa $V_o$ untuk $V_1=2$ V dan $V_2=3.5$ V?`, r`**Circuit 2**, ideal, with all four resistors equal. What is $V_o$ for $V_1=2$ V and $V_2=3.5$ V?`], 'V', 1.5, [r`Di $+$ ada pembagi tegangan dengan dua resistor sama: $V_+=\frac{V_2}2$. Di $-$ tidak ada arus yang masuk ke op-amp, jadi arus lewat kedua resistornya sama: $\frac{V_1-V_-}R=\frac{V_--V_o}R$, atau $V_o=2V_--V_1$.

Umpan baliknya negatif dan op-ampnya ideal, jadi $V_-=V_+=\frac{V_2}2$. Hasilnya
$$V_o=V_2-V_1=1.5\ \text{V}$$
Rangkaian ini mengurangkan.`, r`At $+$ there is a voltage divider of two equal resistors: $V_+=\frac{V_2}2$. At $-$ no current enters the op-amp, so both its resistors carry the same current: $\frac{V_1-V_-}R=\frac{V_--V_o}R$, or $V_o=2V_--V_1$.

The feedback is negative and the op-amp ideal, so $V_-=V_+=\frac{V_2}2$. The result is
$$V_o=V_2-V_1=1.5\ \text{V}$$
The circuit subtracts.`]),
    part([r`**Rangkaian 2**, ideal, tetapi resistor dari $+$ ke ground 5% terlalu besar. Berapa $V_o$ untuk tegangan masukan yang sama?`, r`**Circuit 2**, ideal, but the resistor from $+$ to ground is 5% too large. What is $V_o$ for the same input voltages?`], 'V', (2 * 3.5 * 1.05) / 2.05 - 2, [r`Hanya pembagi tegangan di $+$ yang berubah: $V_+=3.5\cdot\frac{1.05}{1+1.05}=1.793$ V. Persamaan di $-$ tetap $V_o=2V_--V_1$ dengan $V_-=V_+$:
$$V_o=2\cdot1.793-2=1.585\ \text{V}$$

Kesalahannya 85 mV. Besarnya sebanding dengan $V_2$, bukan dengan selisih $V_2-V_1$. Jadi selisih kecil di antara dua tegangan besar akan terukur salah.`, r`Only the voltage divider at $+$ changes: $V_+=3.5\cdot\frac{1.05}{1+1.05}=1.793$ V. The equation at $-$ is still $V_o=2V_--V_1$ with $V_-=V_+$:
$$V_o=2\cdot1.793-2=1.585\ \text{V}$$

The error is 85 mV. It is proportional to $V_2$, not to the difference $V_2-V_1$. So a small difference between two large voltages would be measured wrongly.`], 0.01),
    part([r`**Rangkaian 3**, ideal. Masukannya gelombang segitiga antara $-2$ V dan $+2$ V dengan frekuensi 100 Hz. Bentuk apa keluarannya, dan berapa amplitudonya?`, r`**Circuit 3**, ideal. The input is a triangle wave between $-2$ V and $+2$ V at 100 Hz. What shape is the output, and what is its amplitude?`], 'V', 0.8, [r`Karena $+$ di ground, $V_-=0$. Arus lewat kapasitor $C\frac{dV_{in}}{dt}$ seluruhnya terus lewat $R$ ke keluaran:
$$V_o=-RC\,\frac{dV_{in}}{dt}$$
Rangkaian ini menurunkan masukannya terhadap waktu.

Segitiga itu naik 4 V dalam setengah periode, 5 ms, jadi lerengnya $\pm800$ V/s. Dengan $RC=10^4\cdot10^{-7}=1$ ms, keluarannya gelombang kotak $\mp0.8$ V.`, r`As $+$ is at ground, $V_-=0$. The current through the capacitor, $C\frac{dV_{in}}{dt}$, all continues through $R$ to the output:
$$V_o=-RC\,\frac{dV_{in}}{dt}$$
The circuit differentiates its input with respect to time.

The triangle rises by 4 V in half a period, 5 ms, so its slope is $\pm800$ V/s. With $RC=10^4\cdot10^{-7}=1$ ms the output is a square wave of $\mp0.8$ V.`]),
    part([r`**Rangkaian 3** dengan $G=1000$ dan masukan sinus. Pada frekuensi berapa amplitudo keluarannya tinggal $\frac1{\sqrt2}$ dari keluaran rangkaian yang ideal?`, r`**Circuit 3** with $G=1000$ and a sine input. At what frequency has the output amplitude fallen to $\frac1{\sqrt2}$ of that of the ideal circuit?`], 'Hz', 1001 / (2 * PI * 1e-3), [r`**Langkah 1.** Untuk sinus, $V_o=-GV_-$, jadi $V_-=-\frac{V_o}G$. KCL di $-$ dengan $s=j\omega$:
$$sC(V_{in}-V_-)=\frac{V_--V_o}R$$

**Langkah 2.** Masukkan $V_-$ dan selesaikan:
$$\frac{V_o}{V_{in}}=\frac{-sRC}{1+\frac{1+sRC}G}$$
Pembilangnya adalah hasil ideal. Penyebutnya $\frac{G+1+sRC}G$, dan panjangnya $\sqrt2$ kali nilai frekuensi rendah kalau $\omega RC=G+1$.

**Langkah 3.** $f=\frac{1001}{2\pi\cdot10^{-3}}=159$ kHz. Di atas frekuensi itu penguatannya tidak bisa melewati $G$.`, r`**Step 1.** For a sine, $V_o=-GV_-$, so $V_-=-\frac{V_o}G$. KCL at $-$ with $s=j\omega$:
$$sC(V_{in}-V_-)=\frac{V_--V_o}R$$

**Step 2.** Insert $V_-$ and solve:
$$\frac{V_o}{V_{in}}=\frac{-sRC}{1+\frac{1+sRC}G}$$
The numerator is the ideal result. The denominator is $\frac{G+1+sRC}G$, whose length is $\sqrt2$ times its low-frequency value when $\omega RC=G+1$.

**Step 3.** $f=\frac{1001}{2\pi\cdot10^{-3}}=159$ kHz. Above that frequency the gain cannot exceed $G$.`]),
    part([r`$R$ dan $C$ pada **rangkaian 3** ditukar tempatnya. Op-ampnya ideal dan kapasitornya mula-mula kosong. Masukannya melompat dari 0 ke 1 V. Berapa keluarannya 2 ms kemudian?`, r`$R$ and $C$ in **circuit 3** change places. The op-amp is ideal and the capacitor is empty at first. The input jumps from 0 to 1 V. What is the output 2 ms later?`], 'V', -2, [r`Sekarang arus lewat $R$ adalah $\frac{V_{in}}R$, dan seluruhnya mengisi kapasitor antara $-$ dan keluaran. Karena $V_-=0$, tegangan kapasitor itu $-V_o$:
$$V_o=-\frac1{RC}\int V_{in}\,dt=-\frac{1\ \text{V}\cdot2\ \text{ms}}{1\ \text{ms}}=-2\ \text{V}$$
Rangkaian ini mengintegralkan masukannya.`, r`Now the current through $R$ is $\frac{V_{in}}R$, and all of it charges the capacitor between $-$ and the output. As $V_-=0$, the voltage of that capacitor is $-V_o$:
$$V_o=-\frac1{RC}\int V_{in}\,dt=-\frac{1\ \text{V}\cdot2\ \text{ms}}{1\ \text{ms}}=-2\ \text{V}$$
The circuit integrates its input.`])),

  exam('ol-saklar-lc', 'kondisi-awal', 50, ['Saklar yang ditutup saat arus terbesar', 'A switch closed at peak current'],
    [r`Dua kapasitor dan dua induktor ideal dihubungkan menjadi satu loop: kapasitor $2C$, induktor $L$, induktor $2L$, lalu kapasitor $C$, dan kembali ke awal. Sebuah saklar terpasang di antara titik tengah, yaitu sambungan kedua induktor, dan sambungan kedua kapasitor. Lihat gambar. Mula-mula saklar itu **terbuka**.

Kapasitor $2C$ mula-mula bermuatan $q_0$, dan kapasitor $C$ kosong. Pada $t=0$ arusnya nol, lalu muatan mulai mengalir lewat kedua induktor, yang selama saklar terbuka dilewati arus yang sama.

Tepat pada saat arus itu untuk pertama kali mencapai nilai terbesarnya, saklar **ditutup**, dan sejak itu tetap tertutup. Saklarnya tidak punya hambatan, jadi loopnya sekarang terbagi menjadi dua loop yang bergerak sendiri-sendiri: $2C$ dengan $L$, dan $C$ dengan $2L$. Arus lewat saklar adalah selisih arus kedua induktor.

**Data:** $C=1$ µF, $L=2$ mH, $q_0=6$ µC. Tidak ada hambatan di mana pun.

Soal aslinya hanya meminta arus terbesar lewat saklar, yaitu bagian (d). Bagian (a) sampai (c) menuntun ke sana, dan bagian (e) adalah tambahan kami.`,
    r`Two ideal capacitors and two ideal inductors are connected into one loop: a capacitor $2C$, an inductor $L$, an inductor $2L$, then a capacitor $C$, and back to the start. A switch is fitted between the middle point, where the two inductors meet, and the point where the two capacitors meet. See the drawing. At first the switch is **open**.

The capacitor $2C$ starts with the charge $q_0$, and the capacitor $C$ is empty. At $t=0$ the current is zero, and then charge begins to flow through both inductors, which carry the same current while the switch is open.

Exactly when that current reaches its greatest value for the first time, the switch is **closed**, and it remains closed. It has no resistance, so the loop is now divided into two loops that move independently: $2C$ with $L$, and $C$ with $2L$. The current through the switch is the difference of the two inductor currents.

**Data:** $C=1$ µF, $L=2$ mH, $q_0=6$ µC. There is no resistance anywhere.

The original asks only for the greatest current through the switch, which is part (d). Parts (a) to (c) lead up to it, and part (e) is our addition.`],
    { ...src('IPhO 2014, T1 C', 'https://ipho.physics.bme.hu/pdfs/ipho_probs/2014/ipho2014_theo_sol1.pdf'),
      els: [el('C', [0, 0], [0, 2.6], '2C'), el('L', [0, 0], [3, 0], 'L'), el('L', [3, 0], [6, 0], '2L'), el('C', [6, 0], [6, 2.6], 'C'), el('S', [3, 0], [3, 2.6], 'S'), ...w([0, 2.6], [6, 2.6]), ...dots([3, 0], [3, 2.6])] },
    [r`Saat arusnya terbesar, $\frac{dI}{dt}=0$, jadi tidak ada tegangan pada kedua induktor. Sesudah saklar ditutup, hitung frekuensi sudut kedua loop: keduanya sama.`, r`When the current is greatest, $\frac{dI}{dt}=0$, so there is no voltage across either inductor. After the switch is closed, compute the angular frequencies of the two loops: they are equal.`],
    part([r`Berapa tegangan pada setiap kapasitor ketika arusnya mencapai nilai terbesar?`, r`What is the voltage on each capacitor when the current reaches its greatest value?`], 'V', 2, [r`Pada saat itu $\frac{dI}{dt}=0$, jadi tegangan kedua induktor nol. KVL sepanjang loop lalu berarti tegangan kedua kapasitor sama besar dan saling melawan. Sebut nilainya $U$.

Muatan yang meninggalkan $2C$ semuanya sampai di $C$, jadi jumlahnya tetap:
$$2CU+CU=q_0\quad\Rightarrow\quad U=\frac{q_0}{3C}=\frac{6\ \text{µC}}{3\ \text{µF}}=2\ \text{V}$$`, r`At that moment $\frac{dI}{dt}=0$, so both inductor voltages are zero. KVL around the loop then says that the two capacitor voltages are equal and oppose each other. Call the value $U$.

All the charge that leaves $2C$ arrives on $C$, so the sum is conserved:
$$2CU+CU=q_0\quad\Rightarrow\quad U=\frac{q_0}{3C}=\frac{6\ \text{µC}}{3\ \text{µF}}=2\ \text{V}$$`]),
    part([r`Berapa arus $I_0$ pada saat itu?`, r`What is the current $I_0$ at that moment?`], 'A', 6e-6 / (3 * sqrt(4e-9)), [r`Energi awalnya $\frac{q_0^2}{2\cdot2C}$. Pada saat arus terbesar energinya terbagi di kedua kapasitor dan kedua induktor:
$$\frac{q_0^2}{4C}=\frac12(2C+C)U^2+\frac12(L+2L)I_0^2$$

Masukkan $U=\frac{q_0}{3C}$: $\frac{q_0^2}{4C}-\frac{q_0^2}{6C}=\frac{q_0^2}{12C}=\frac32LI_0^2$. Jadi
$$I_0=\frac{q_0}{3\sqrt{2LC}}=\frac{6\times10^{-6}}{3\sqrt{4\times10^{-9}}}=31.6\ \text{mA}$$`, r`The initial energy is $\frac{q_0^2}{2\cdot2C}$. At peak current it is shared by both capacitors and both inductors:
$$\frac{q_0^2}{4C}=\frac12(2C+C)U^2+\frac12(L+2L)I_0^2$$

Insert $U=\frac{q_0}{3C}$: $\frac{q_0^2}{4C}-\frac{q_0^2}{6C}=\frac{q_0^2}{12C}=\frac32LI_0^2$. So
$$I_0=\frac{q_0}{3\sqrt{2LC}}=\frac{6\times10^{-6}}{3\sqrt{4\times10^{-9}}}=31.6\ \text{mA}$$`]),
    part([r`Berapa arus terbesar di induktor $L$ setelah saklar ditutup?`, r`What is the greatest current in the inductor $L$ after the switch has been closed?`], 'A', (sqrt(5) * 6e-6) / (3 * sqrt(4e-9)), [r`**Langkah 1.** Kedua loop punya frekuensi sudut yang sama, karena $L\cdot2C=2L\cdot C$: $\omega=\frac1{\sqrt{2LC}}$.

**Langkah 2.** Pada saat saklar ditutup (sebut itu $t=0$), arus di $L$ adalah $I_0$, dan tegangan $U$ dari $2C$ masih mendorong ke arah arus itu: $L\frac{dI_1}{dt}=U$. Gerak harmonis dengan nilai awal dan laju awal itu adalah
$$I_1=I_0\cos\omega t+\frac U{\omega L}\sin\omega t$$

**Langkah 3.** $\frac U{\omega L}=\frac{q_0}{3C}\cdot\frac{\sqrt{2LC}}L=\frac{2q_0}{3\sqrt{2LC}}=2I_0$. Jadi amplitudonya $I_0\sqrt{1^2+2^2}=\sqrt5\,I_0=70.7$ mA.`, r`**Step 1.** Both loops have the same angular frequency, as $L\cdot2C=2L\cdot C$: $\omega=\frac1{\sqrt{2LC}}$.

**Step 2.** When the switch closes (call this $t=0$), the current in $L$ is $I_0$, and the voltage $U$ of $2C$ still pushes in the direction of that current: $L\frac{dI_1}{dt}=U$. The harmonic motion with that initial value and initial rate is
$$I_1=I_0\cos\omega t+\frac U{\omega L}\sin\omega t$$

**Step 3.** $\frac U{\omega L}=\frac{q_0}{3C}\cdot\frac{\sqrt{2LC}}L=\frac{2q_0}{3\sqrt{2LC}}=2I_0$. So the amplitude is $I_0\sqrt{1^2+2^2}=\sqrt5\,I_0=70.7$ mA.`]),
    part([r`Berapa arus terbesar yang lewat saklar?`, r`What is the greatest current through the switch?`], 'A', 6e-6 / sqrt(4e-9), [r`Di loop kanan, tegangan $U$ dari $C$ menahan arusnya: $2L\frac{dI_2}{dt}=-U$. Dengan cara yang sama
$$I_2=I_0\cos\omega t-\frac U{2\omega L}\sin\omega t=I_0(\cos\omega t-\sin\omega t)$$

Arus saklarnya adalah selisihnya:
$$I_1-I_2=3I_0\sin\omega t$$
Nilai terbesarnya $3I_0=\frac{q_0}{\sqrt{2LC}}=94.9$ mA.

**Pengamatan.** Nilainya $\omega q_0$. Kalau saklarnya ditutup pada saat lain, amplitudo ini tetap sama.`, r`In the right loop the voltage $U$ of $C$ holds the current back: $2L\frac{dI_2}{dt}=-U$. In the same way
$$I_2=I_0\cos\omega t-\frac U{2\omega L}\sin\omega t=I_0(\cos\omega t-\sin\omega t)$$

The switch current is the difference:
$$I_1-I_2=3I_0\sin\omega t$$
Its greatest value is $3I_0=\frac{q_0}{\sqrt{2LC}}=94.9$ mA.

**Observation.** This is $\omega q_0$. If the switch is closed at another moment, the amplitude is the same.`]),
    part([r`Berapa persen energi total yang selanjutnya tertahan di loop $2C$ dengan $L$?`, r`What percentage of the total energy stays from then on in the loop of $2C$ and $L$?`], '%', 500 / 9, [r`Energi sebuah loop sama dengan energi induktornya saat arusnya terbesar. Loop kiri: $\frac12L(\sqrt5I_0)^2=\frac52LI_0^2$. Loop kanan, dengan amplitudo $\sqrt2I_0$: $\frac12\cdot2L\cdot2I_0^2=2LI_0^2$.

Bagian loop kiri $\frac{2.5}{4.5}=55.6\%$. Jumlahnya $\frac92LI_0^2=\frac{q_0^2}{4C}$, sama dengan energi awal, seperti seharusnya.`, r`The energy of a loop equals that of its inductor at peak current. Left loop: $\frac12L(\sqrt5I_0)^2=\frac52LI_0^2$. Right loop, with amplitude $\sqrt2I_0$: $\frac12\cdot2L\cdot2I_0^2=2LI_0^2$.

The share of the left loop is $\frac{2.5}{4.5}=55.6\%$. The sum is $\frac92LI_0^2=\frac{q_0^2}{4C}$, the initial energy, as it should be.`])),

  exam('ol-magnet', 'kondisi-awal', 50, ['Magnet superkonduktor dan saklarnya', 'A superconducting magnet and its switch'],
    [r`Kumparan yang dililit dari kawat superkonduktor direndam dalam helium cair. Hambatannya tepat nol, jadi arus yang sudah mengalir di dalamnya tidak menimbulkan panas. Kita menggambarkannya sebagai induktor ideal $L=8$ H, dengan arus $I_1$.

Paralel dengan magnet itu terpasang sebuah **saklar superkonduktor**: sepotong pendek kawat superkonduktor dengan pemanas kecil. Kalau pemanasnya mati, kawat itu superkonduktor dan hambatannya $r=0$. Kalau pemanasnya menyala, kawat itu menjadi penghantar biasa dengan $r=4$ Ω. Perubahannya terjadi seketika. Arus lewat saklar disebut $I_2$. Dalam keadaan panas, saklar itu tidak boleh dilewati lebih dari 0,5 A, supaya tidak rusak.

Keduanya diberi arus $I=I_1+I_2$ dari luar. Pada bagian (a) sampai (c) sumbernya catu daya 3 V dengan resistor seri 6 Ω. Mula-mula catunya sudah menyala, saklar dingin, dan $I_1=0$, jadi seluruh arus $\frac36=0.5$ A lewat saklar. Pada $t=0$ pemanasnya dinyalakan.

**Mode persisten** berarti saklarnya dingin dan arus berputar lewat magnet dan saklar tanpa sumber luar, $I=0$. Pada bagian (d) dan (e) magnet yang sama berada dalam mode persisten dengan $I_1=20$ A, dan arus luar $I$ bisa diatur sesuka kita.

Soal aslinya meminta grafik arus terhadap waktu untuk empat keadaan: arus luar yang naik turun, penyalaan seperti di (a), penurunan arus dari 20 A ke nol, dan kenaikannya dari 20 A ke 30 A. Di sini kami meminta angka-angka yang diperlukan untuk menggambar grafik itu. Bagian (c) dan (f) adalah tambahan kami.`,
    r`A coil wound from superconducting wire is immersed in liquid helium. Its resistance is exactly zero, so a current that flows in it produces no heat. We describe it as an ideal inductor $L=8$ H with current $I_1$.

In parallel with the magnet is a **superconducting switch**: a short piece of superconducting wire with a small heater. With the heater off, this wire is superconducting and its resistance is $r=0$. With the heater on, it becomes an ordinary conductor with $r=4$ Ω. The change happens at once. The current through the switch is called $I_2$. When hot, the switch must carry no more than 0.5 A, or it will be damaged.

The two are fed with a current $I=I_1+I_2$ from outside. In parts (a) to (c) the source is a 3 V supply with a series resistor of 6 Ω. At first the supply is already on, the switch is cold, and $I_1=0$, so the whole current $\frac36=0.5$ A passes through the switch. At $t=0$ the heater is switched on.

**Persistent mode** means that the switch is cold and a current circulates through magnet and switch without an outside source, $I=0$. In parts (d) and (e) the same magnet is in persistent mode with $I_1=20$ A, and the outside current $I$ can be set as we please.

The original asks for graphs of the currents against time in four cases: an outside current that goes up and down, switching on as in (a), lowering the current from 20 A to zero, and raising it from 20 A to 30 A. Here we ask for the numbers needed to draw such graphs. Parts (c) and (f) are our additions.`],
    { ...src('IPhO 1994, no. 2', 'https://martin.hi.is/raunvis/ipho_problems/ipho_1994_T2-P.pdf'), netlist: 'V1 s 0 3\nR1 s a 6\nR2 a 0 4\nL1 a 0 8',
      els: [el('V', [0, 0], [0, 2.6], 'V_1', '3 V'), el('R', [0, 0], [3, 0], 'R_1', '6 Ω'), el('R', [3, 0], [3, 2.6], 'R_2', '4 Ω'), ...w([3, 0], [6, 0]), el('L', [6, 0], [6, 2.6], 'L_1', '8 H'), ...w([0, 2.6], [6, 2.6]), ...dots([3, 0], [3, 2.6])] },
    [r`Tegangan magnet sama dengan tegangan saklar: $L\frac{dI_1}{dt}=rI_2$. Kalau saklarnya dingin, $r=0$, jadi arus magnet tidak bisa berubah, apa pun yang dilakukan arus luar. Kalau saklarnya panas, arus magnet berubah dengan laju yang ditentukan oleh $I_2$.`, r`The voltage of the magnet equals that of the switch: $L\frac{dI_1}{dt}=rI_2$. If the switch is cold, $r=0$, so the magnet current cannot change, whatever the outside current does. If the switch is hot, the magnet current changes at a rate set by $I_2$.`],
    part([r`Berapa arus dari catu daya tepat setelah pemanas dinyalakan?`, r`What is the current from the supply just after the heater is switched on?`], 'A', 0.3, [r`Arus induktor tidak bisa melompat, jadi $I_1$ masih nol. Seluruh arus lewat saklar, yang sekarang berhambatan 4 Ω:
$$I=\frac3{6+4}=0.3\ \text{A}$$
Arus itu melompat turun dari 0,5 A.`, r`The current of an inductor cannot jump, so $I_1$ is still zero. All the current passes through the switch, which now has 4 Ω:
$$I=\frac3{6+4}=0.3\ \text{A}$$
It jumps down from 0.5 A.`]),
    part([r`Berapa lama sampai arus magnet mencapai 95% dari nilai akhirnya?`, r`How long does it take the magnet current to reach 95% of its final value?`], 's', (10 / 3) * log(20), [r`**Nilai akhir.** Setelah lama, arus magnet tetap, jadi tegangannya nol dan $I_2=0$. Seluruh arus $\frac36=0.5$ A lewat magnet.

**Konstanta waktu.** Dilihat dari magnet, dengan catu diganti hubung singkat, 6 Ω dan 4 Ω paralel: $R_{th}=2.4$ Ω. Jadi $\tau=\frac L{R_{th}}=\frac8{2.4}=3.33$ s.

**Waktu.** $I_1=0.5(1-e^{-t/\tau})$ mencapai 95% kalau $e^{-t/\tau}=0.05$: $t=\tau\ln20=9.99$ s.`, r`**Final value.** After a long time the magnet current is constant, so its voltage is zero and $I_2=0$. The whole current $\frac36=0.5$ A passes through the magnet.

**Time constant.** Seen from the magnet, with the supply replaced by a short, 6 Ω and 4 Ω are in parallel: $R_{th}=2.4$ Ω. So $\tau=\frac L{R_{th}}=\frac8{2.4}=3.33$ s.

**Time.** $I_1=0.5(1-e^{-t/\tau})$ reaches 95% when $e^{-t/\tau}=0.05$: $t=\tau\ln20=9.99$ s.`]),
    part([r`Berapa panas total yang dilepas saklar ke helium cair selama proses itu, sampai arusnya berhenti berubah?`, r`How much heat does the switch release into the liquid helium during that process, until the currents stop changing?`], 'J', 0.6, [r`Arus saklarnya $I_2=0.3e^{-t/\tau}$, mulai dari nilai di bagian (a) dan berakhir di nol. Panasnya
$$\int_0^\infty4I_2^2\,dt=4\cdot0.09\cdot\frac\tau2=0.36\cdot1.667=0.6\ \text{J}$$
Itu cukup untuk menguapkan sekitar 0,2 mL helium cair.`, r`The switch current is $I_2=0.3e^{-t/\tau}$, starting at the value of part (a) and ending at zero. The heat is
$$\int_0^\infty4I_2^2\,dt=4\cdot0.09\cdot\frac\tau2=0.36\cdot1.667=0.6\ \text{J}$$
That is enough to boil off about 0.2 mL of liquid helium.`]),
    part([r`Magnetnya dalam mode persisten dengan 20 A. Arusnya harus diturunkan menjadi nol tanpa merusak saklar. Berapa waktu paling singkat yang diperlukan selama saklarnya panas?`, r`The magnet is in persistent mode at 20 A. Its current must be brought to zero without damaging the switch. What is the shortest time needed while the switch is hot?`], 's', 80, [r`**Langkah 1.** Dalam mode persisten arus 20 A mengalir juga lewat saklar, $I_2=-20$ A. Kalau dipanaskan sekarang, saklarnya rusak. Jadi naikkan dulu arus luar sampai $I=20$ A selama saklarnya masih dingin. Arus magnet tidak berubah, dan $I_2$ menjadi nol.

**Langkah 2.** Panaskan saklarnya. Lalu atur arus luar supaya $I_2=I-I_1=-0.5$ A terus-menerus. Laju perubahan arus magnet
$$\left|\frac{dI_1}{dt}\right|=\frac{r|I_2|}L=\frac{4\cdot0.5}8=0.25\ \text{A/s}$$

**Langkah 3.** Dari 20 A ke nol diperlukan $\frac{20}{0.25}=80$ s. Selama itu arus luar turun lurus bersama arus magnet, 0,5 A di bawahnya. Setelah itu saklarnya boleh didinginkan.`, r`**Step 1.** In persistent mode the 20 A also flow through the switch, $I_2=-20$ A. Heating it now would destroy it. So first raise the outside current to $I=20$ A while the switch is still cold. The magnet current does not change, and $I_2$ becomes zero.

**Step 2.** Heat the switch. Then control the outside current so that $I_2=I-I_1=-0.5$ A all the time. The rate of change of the magnet current is
$$\left|\frac{dI_1}{dt}\right|=\frac{r|I_2|}L=\frac{4\cdot0.5}8=0.25\ \text{A/s}$$

**Step 3.** From 20 A to zero takes $\frac{20}{0.25}=80$ s. During that time the outside current falls in a straight line along with the magnet current, 0.5 A below it. Afterwards the switch may be cooled.`]),
    part([r`Dari mode persisten 20 A, magnetnya harus dibawa ke mode persisten 30 A. Berapa waktu paling singkat selama saklarnya panas?`, r`From persistent mode at 20 A the magnet must be brought to persistent mode at 30 A. What is the shortest time while the switch is hot?`], 's', 40, [r`Caranya sama. Naikkan arus luar menjadi 20 A dengan saklar dingin, lalu panaskan. Kali ini jaga $I_2=+0.5$ A, jadi arus luar 0,5 A **di atas** arus magnet. Arus magnet naik 0,25 A/s, dan kenaikan 10 A memerlukan 40 s.

Sesudah itu samakan arus luar dengan 30 A supaya $I_2=0$, dinginkan saklarnya, dan turunkan arus luar perlahan ke nol. Arus 30 A sekarang berputar lewat saklar yang dingin.`, r`The method is the same. Raise the outside current to 20 A with the switch cold, then heat it. This time keep $I_2=+0.5$ A, so the outside current is 0.5 A **above** the magnet current. The magnet current rises by 0.25 A/s, and a rise of 10 A takes 40 s.

Then set the outside current to 30 A so that $I_2=0$, cool the switch, and slowly lower the outside current to zero. The 30 A now circulate through the cold switch.`]),
    part([r`Dalam kenyataan, sambungan kawat di dalam loop persisten masih punya hambatan $10^{-10}$ Ω. Berapa lama sampai arusnya berkurang 0,1%?`, r`In reality the wire joints in the persistent loop still have a resistance of $10^{-10}$ Ω. How long does it take the current to fall by 0.1%?`], 's', -8e10 * log(0.999), [r`Arusnya meluruh dengan $\tau=\frac8{10^{-10}}=8\times10^{10}$ s. Dari $e^{-t/\tau}=0.999$ diperoleh $t=-\tau\ln0.999=8.0\times10^7$ s, sekitar 2,5 tahun. Karena itu magnet MRI bisa menyala bertahun-tahun tanpa catu daya.`, r`The current decays with $\tau=\frac8{10^{-10}}=8\times10^{10}$ s. From $e^{-t/\tau}=0.999$ follows $t=-\tau\ln0.999=8.0\times10^7$ s, about 2.5 years. That is why MRI magnets can stay on for years without a supply.`])),

  exam('ol-osilasi-termal', 'umpan-balik', 55, ['Osilasi termal sebuah resistor', 'Thermal oscillations of a resistor'],
    [r`Hambatan sebuah resistor kecil bergantung pada suhunya $T$. Di bawah suhu kritis $T_c$ hambatannya $R_1$, dan di atas $T_c$ hambatannya $R_2$, yang jauh lebih besar. Perubahannya terjadi mendadak tepat di $T_c$.

Resistor itu melepas panas ke sekelilingnya, yang bersuhu tetap $T_0$, dengan daya $P=\alpha(T-T_0)$. Kapasitas panasnya sangat kecil. Jadi suhunya selalu menyesuaikan diri seketika, sampai panas yang dilepas sama dengan daya listrik $I^2R$ yang diterimanya.

Resistor itu dihubungkan seri dengan induktor $L$ dan sumber tegangan tetap $V$. Untuk tegangan yang sangat kecil resistornya tetap dingin, dan untuk tegangan yang sangat besar ia tetap panas. Di antaranya ada rentang tegangan tempat rangkaian ini tidak pernah tenang: suhunya naik turun terus-menerus.

**Data:** $R_1=2$ Ω, $R_2=32$ Ω, $\alpha=0.01$ W/K, $T_c-T_0=10$ K, dan $L=40$ mH.

Soal aslinya meminta kedua tegangan batas, perbandingan suhu tertinggi dan terendah terhadap $T_0$, dan periode osilasi untuk $V=\sqrt{V_1V_2}$. Bagian (e) adalah tambahan kami.`,
    r`The resistance of a small resistor depends on its temperature $T$. Below a critical temperature $T_c$ it is $R_1$, and above $T_c$ it is $R_2$, which is much larger. The change is abrupt, exactly at $T_c$.

The resistor gives off heat to its surroundings, which are at a fixed temperature $T_0$, with the power $P=\alpha(T-T_0)$. Its heat capacity is very small. So its temperature always adjusts at once, until the heat given off equals the electrical power $I^2R$ it receives.

The resistor is connected in series with an inductor $L$ and a constant voltage source $V$. At very small voltages the resistor stays cold, and at very large voltages it stays hot. In between there is a range of voltages for which the circuit never settles: the temperature keeps going up and down.

**Data:** $R_1=2$ Ω, $R_2=32$ Ω, $\alpha=0.01$ W/K, $T_c-T_0=10$ K and $L=40$ mH.

The original asks for the two limiting voltages, for the ratio of the highest and lowest temperatures above $T_0$, and for the period of the oscillation at $V=\sqrt{V_1V_2}$. Part (e) is our addition.`],
    src('EuPhO 2022, T2', 'https://ipho.physics.bme.hu/pdfs/eupho_probs/2022/T.pdf'),
    [r`Arus tidak bisa melompat karena ada induktor, tetapi hambatan dan suhunya bisa. Cari arus $I_a$ yang membuat keadaan dingin tepat mencapai $T_c$, dan arus $I_b$ yang membuat keadaan panas tepat turun ke $T_c$.`, r`The current cannot jump because of the inductor, but the resistance and the temperature can. Find the current $I_a$ at which the cold state just reaches $T_c$, and the current $I_b$ at which the hot state just falls to $T_c$.`],
    part([r`Di atas tegangan $V_1$ berapa osilasinya mulai?`, r`Above what voltage $V_1$ does the oscillation begin?`], 'V', sqrt(0.2), [r`Misalkan resistornya dingin dan semuanya tenang. Arusnya $\frac V{R_1}$ dan dayanya $\frac{V^2}{R_1}$. Keadaan ini hanya mungkin kalau suhunya di bawah $T_c$:
$$\frac{V^2}{R_1}<\alpha(T_c-T_0)=0.1\ \text{W}$$

Batasnya $V_1=\sqrt{0.1\cdot2}=0.447$ V. Di atasnya keadaan dingin tidak bisa bertahan.`, r`Suppose the resistor is cold and everything is at rest. The current is $\frac V{R_1}$ and the power $\frac{V^2}{R_1}$. This state is possible only if the temperature is below $T_c$:
$$\frac{V^2}{R_1}<\alpha(T_c-T_0)=0.1\ \text{W}$$

The limit is $V_1=\sqrt{0.1\cdot2}=0.447$ V. Above it the cold state cannot last.`]),
    part([r`Di atas tegangan $V_2$ berapa osilasinya berhenti lagi?`, r`Above what voltage $V_2$ does the oscillation stop again?`], 'V', sqrt(3.2), [r`Keadaan panas yang tenang punya daya $\frac{V^2}{R_2}$, dan hanya mungkin kalau suhunya di atas $T_c$: $\frac{V^2}{R_2}>0.1$ W. Jadi $V_2=\sqrt{0.1\cdot32}=1.79$ V.

Karena $R_2>R_1$, $V_2>V_1$. Di antara keduanya tidak ada satu pun keadaan tenang yang mungkin.`, r`The hot state at rest has the power $\frac{V^2}{R_2}$, and is possible only if the temperature is above $T_c$: $\frac{V^2}{R_2}>0.1$ W. So $V_2=\sqrt{0.1\cdot32}=1.79$ V.

As $R_2>R_1$, $V_2>V_1$. Between them neither state at rest is possible.`]),
    part([r`Selama osilasi, berapa kelvin suhu tertingginya di atas $T_0$?`, r`During the oscillation, how many kelvin is the highest temperature above $T_0$?`], '', 160, [r`**Langkah 1.** Dalam keadaan dingin arusnya naik menuju $\frac V{R_1}$. Resistor beralih menjadi panas ketika $I_a^2R_1=0.1$ W.

**Langkah 2.** Sesaat sesudah itu arusnya masih $I_a$ karena ada induktor, tetapi hambatannya sudah $R_2$. Dayanya melompat menjadi $I_a^2R_2=0.1\cdot\frac{R_2}{R_1}=1.6$ W, jadi suhunya $\frac{1.6}{0.01}=160$ K di atas $T_0$. Sesudah itu arusnya turun, jadi inilah suhu tertingginya.

**Langkah 3.** Lompatan sebaliknya serupa: suhu terendahnya $10\cdot\frac{R_1}{R_2}=0.625$ K di atas $T_0$. Perbandingan yang diminta soal asli adalah $\left(\frac{R_2}{R_1}\right)^2=256$.`, r`**Step 1.** In the cold state the current rises towards $\frac V{R_1}$. The resistor turns hot when $I_a^2R_1=0.1$ W.

**Step 2.** A moment later the current is still $I_a$ because of the inductor, but the resistance is already $R_2$. The power jumps to $I_a^2R_2=0.1\cdot\frac{R_2}{R_1}=1.6$ W, so the temperature is $\frac{1.6}{0.01}=160$ K above $T_0$. After that the current falls, so this is the highest temperature.

**Step 3.** The reverse jump is alike: the lowest temperature is $10\cdot\frac{R_1}{R_2}=0.625$ K above $T_0$. The ratio asked for in the original is $\left(\frac{R_2}{R_1}\right)^2=256$.`]),
    part([r`Berapa periode osilasinya untuk $V=\sqrt{V_1V_2}$?`, r`What is the period of the oscillation for $V=\sqrt{V_1V_2}$?`], 's', 0.02 * (log(1.75) + log(7) / 16), [r`**Langkah 1.** Nyatakan semua arus dalam satuan $I_a=\sqrt{\frac{0.1}2}$. Arus peralihan kembali ke dingin adalah $I_b=\sqrt{\frac{0.1}{32}}=\frac14I_a$. Tegangannya $V=\sqrt{0.447\cdot1.79}=0.894$ V, jadi arus akhir keadaan dingin $\frac V{R_1}=2I_a$, dan arus akhir keadaan panas $\frac V{R_2}=\frac18I_a$.

**Langkah 2.** Dalam setiap keadaan arusnya mendekati nilai akhirnya secara eksponensial dengan $\tau=\frac LR$. Waktu dari satu nilai ke nilai lain adalah $\tau\ln\frac{\text{jarak awal}}{\text{jarak akhir}}$, dengan jarak dihitung ke nilai akhir itu.

**Dingin**, dari $\frac14$ ke 1, menuju 2: $t_1=\frac L{R_1}\ln\frac{2-1/4}{2-1}=20\ \text{ms}\cdot\ln1.75=11.19$ ms.

**Panas**, dari 1 ke $\frac14$, menuju $\frac18$: $t_2=\frac L{R_2}\ln\frac{1-1/8}{1/4-1/8}=1.25\ \text{ms}\cdot\ln7=2.43$ ms.

**Langkah 3.** Jumlahnya 13,6 ms.`, r`**Step 1.** Express all currents in units of $I_a=\sqrt{\frac{0.1}2}$. The current at which it turns cold again is $I_b=\sqrt{\frac{0.1}{32}}=\frac14I_a$. The voltage is $V=\sqrt{0.447\cdot1.79}=0.894$ V, so the final current of the cold state is $\frac V{R_1}=2I_a$, and that of the hot state $\frac V{R_2}=\frac18I_a$.

**Step 2.** In each state the current approaches its final value exponentially with $\tau=\frac LR$. The time from one value to another is $\tau\ln\frac{\text{first distance}}{\text{last distance}}$, distances being measured to that final value.

**Cold**, from $\frac14$ to 1, heading for 2: $t_1=\frac L{R_1}\ln\frac{2-1/4}{2-1}=20\ \text{ms}\cdot\ln1.75=11.19$ ms.

**Hot**, from 1 to $\frac14$, heading for $\frac18$: $t_2=\frac L{R_2}\ln\frac{1-1/8}{1/4-1/8}=1.25\ \text{ms}\cdot\ln7=2.43$ ms.

**Step 3.** Together 13.6 ms.`]),
    part([r`Berapa persen dari waktu itu resistornya panas?`, r`For what percentage of that time is the resistor hot?`], '%', (100 * log(7) / 16) / (log(1.75) + log(7) / 16), [r`Dari bagian (d): $\frac{t_2}{t_1+t_2}=\frac{2.43}{13.6}=17.9\%$.

Osilasi ini terjadi karena resistornya beralih naik dan turun pada arus yang berbeda, sedangkan induktor menunda perubahan arusnya. Osilator semacam ini disebut **osilator relaksasi**.`, r`From part (d): $\frac{t_2}{t_1+t_2}=\frac{2.43}{13.6}=17.9\%$.

The oscillation arises because the resistor switches up and down at different currents, while the inductor delays the change of the current. Such an oscillator is called a **relaxation oscillator**.`])),

  exam('ol-neuristor', 'nonlinear', 60, ['Pemancar radio dan neuron dari satu elemen', 'A radio transmitter and a neuron from one element'],
    [r`Elemen X, sebuah tiristor, punya hubungan arus dan tegangan yang tidak lazim. Hubungan itu terdiri dari tiga garis lurus:

**Cabang mati**: hambatannya 10 Ω, dan berlaku untuk tegangan 0 sampai 10 V. **Cabang nyala**: hambatannya 1 Ω, dan berlaku untuk tegangan di atas 4 V. **Cabang antara** menghubungkan ujung keduanya, dari titik (1 A, 10 V) ke titik (4 A, 4 V). Di cabang ini tegangannya **turun** kalau arusnya naik: $U=2\ \Omega\cdot(6\ \text{A}-I)$.

X dihubungkan ke sumber tegangan $E$ lewat resistor $R=4$ Ω.

**Pemancar.** Sebuah kapasitor $C=1$ µF dipasang paralel dengan X. Tegangan X sekarang tidak bisa melompat, tetapi arusnya bisa. Kalau X berada di cabang mati dan tegangannya mencapai 10 V, ia melompat ke cabang nyala. Di sana ia tetap sampai tegangannya turun ke 4 V, lalu melompat kembali ke cabang mati. Lompatannya seketika. Untuk $E$ yang tepat rangkaian ini berosilasi terus-menerus, dan bisa memancarkan gelombang radio.

**Neuron.** Dengan $E$ yang sedikit lebih kecil rangkaian yang sama diam. Kalau tegangan sumbernya dinaikkan sebentar, X bisa menyala satu kali lalu kembali diam, seperti sel saraf yang menembakkan satu denyut. Rangkaian seperti ini disebut **neuristor**.

Soal aslinya mencakup titik kerja dan kestabilannya, periode, daya, panjang antena, dan syarat neuristor. Angka $R$ dan $E$ di sini berbeda. Bagian (b) adalah tambahan kami.`,
    r`Element X, a thyristor, has an unusual relation between current and voltage. It consists of three straight lines:

**Off branch**: its resistance is 10 Ω, valid for voltages from 0 to 10 V. **On branch**: its resistance is 1 Ω, valid for voltages above 4 V. The **middle branch** joins their ends, from the point (1 A, 10 V) to the point (4 A, 4 V). On this branch the voltage **falls** when the current rises: $U=2\ \Omega\cdot(6\ \text{A}-I)$.

X is connected to a voltage source $E$ through a resistor $R=4$ Ω.

**Transmitter.** A capacitor $C=1$ µF is connected in parallel with X. The voltage of X can now not jump, but its current can. If X is on the off branch and its voltage reaches 10 V, it jumps to the on branch. There it stays until its voltage has fallen to 4 V, and then it jumps back to the off branch. The jumps are instantaneous. For a suitable $E$ this circuit oscillates for ever, and can send out radio waves.

**Neuron.** With a slightly smaller $E$ the same circuit is at rest. If the source voltage is raised for a moment, X may switch on once and then return to rest, like a nerve cell that fires a single pulse. Such a circuit is called a **neuristor**.

The original covers the operating point and its stability, the period, the power, the length of the antenna, and the condition for a neuristor. The numbers for $R$ and $E$ are different here. Part (b) is our addition.`],
    { ...src('IPhO 2016, T2', 'https://ipho.physics.bme.hu/pdfs/ipho_probs/2016/T2_solution_marking_scheme.pdf'),
      els: [el('V', [0, 0], [0, 2.6], 'E'), el('R', [0, 0], [3, 0], 'R', '4 Ω'), el('C', [3, 0], [3, 2.6], 'C', '1 µF'), ...w([3, 0], [6, 0]), el('box', [6, 0], [6, 2.6], 'X'), ...w([0, 2.6], [6, 2.6]), ...dots([3, 0], [3, 2.6])] },
    [r`Titik kerja tanpa kapasitor adalah perpotongan garis beban $U=E-IR$ dengan kurva X. Dengan kapasitor, setiap cabang adalah rangkaian $RC$ biasa yang menuju tegangan akhirnya sendiri. Tanyakan apakah batas lompatannya tercapai sebelum tegangan akhir itu.`, r`The operating point without the capacitor is where the load line $U=E-IR$ crosses the curve of X. With the capacitor, each branch is an ordinary $RC$ circuit heading for its own final voltage. Ask whether the jump level is reached before that final voltage.`],
    part([r`Tanpa kapasitor dan dengan $E=18$ V: berapa arus di titik kerjanya, yang terletak di cabang antara?`, r`Without the capacitor and with $E=18$ V: what is the current at the operating point, which lies on the middle branch?`], 'A', 3, [r`Samakan garis beban dengan cabang antara:
$$18-4I=2(6-I)\quad\Rightarrow\quad6=2I\quad\Rightarrow\quad I=3\ \text{A}$$
Tegangannya $U=6$ V, di antara 4 V dan 10 V, jadi titik itu memang ada di cabang antara.

**Apakah stabil?** Di setiap rangkaian ada sedikit induktansi seri $L_s$. Dengan $L_s\frac{dI}{dt}=E-IR-U(I)=6-2I$, arus di atas 3 A berkurang dan arus di bawah 3 A bertambah. Jadi titik kerjanya stabil. Dengan kapasitor paralel keadaannya berbeda, seperti di bagian berikutnya.`, r`Equate the load line and the middle branch:
$$18-4I=2(6-I)\quad\Rightarrow\quad6=2I\quad\Rightarrow\quad I=3\ \text{A}$$
The voltage is $U=6$ V, between 4 V and 10 V, so the point does lie on the middle branch.

**Is it stable?** Every circuit has some series inductance $L_s$. With $L_s\frac{dI}{dt}=E-IR-U(I)=6-2I$, a current above 3 A decreases and one below 3 A increases. So the operating point is stable. With a parallel capacitor things are different, as the next parts show.`]),
    part([r`Dengan kapasitor: di atas $E$ berapa rangkaiannya mulai berosilasi?`, r`With the capacitor: above what $E$ does the circuit begin to oscillate?`], 'V', 14, [r`Di cabang mati, tegangannya menuju nilai pembagi tegangan $\frac{10}{10+4}E$. Supaya X bisa menyala, nilai itu harus melewati 10 V: $E>14$ V.

Di cabang nyala, tegangannya menuju $\frac1{1+4}E$. Supaya X bisa mati lagi, nilai itu harus di bawah 4 V: $E<20$ V. Jadi osilasinya ada untuk $14\ \text{V}<E<20\ \text{V}$.`, r`On the off branch the voltage heads for the voltage-divider value $\frac{10}{10+4}E$. For X to switch on, this must exceed 10 V: $E>14$ V.

On the on branch the voltage heads for $\frac1{1+4}E$. For X to switch off again, this must be below 4 V: $E<20$ V. So there is oscillation for $14\ \text{V}<E<20\ \text{V}$.`]),
    part([r`$E=18$ V. Berapa lama X berada di cabang nyala dalam setiap periode?`, r`$E=18$ V. How long does X spend on the on branch in each period?`], 's', 0.8e-6 * log(16), [r`Dilihat dari kapasitor, hambatannya $4\parallel1=0.8$ Ω, jadi $\tau=0.8$ µs. Tegangan akhirnya $\frac{18}5=3.6$ V. Tegangannya turun dari 10 V ke 4 V:
$$t_{on}=\tau\ln\frac{10-3.6}{4-3.6}=0.8\ln16=2.22\ \text{µs}$$`, r`Seen from the capacitor the resistance is $4\parallel1=0.8$ Ω, so $\tau=0.8$ µs. The final voltage is $\frac{18}5=3.6$ V. The voltage falls from 10 V to 4 V:
$$t_{on}=\tau\ln\frac{10-3.6}{4-3.6}=0.8\ln16=2.22\ \text{µs}$$`]),
    part([r`$E=18$ V. Berapa frekuensi osilasinya?`, r`$E=18$ V. What is the frequency of the oscillation?`], 'Hz', 1 / spike, [r`Di cabang mati hambatannya $4\parallel10=\frac{40}{14}=2.857$ Ω, jadi $\tau=2.857$ µs, dan tegangan akhirnya $\frac{10}{14}\cdot18=12.86$ V. Tegangannya naik dari 4 V ke 10 V:
$$t_{off}=2.857\ln\frac{12.86-4}{12.86-10}=3.23\ \text{µs}$$

Periodenya $2.22+3.23=5.45$ µs, jadi frekuensinya 183 kHz.`, r`On the off branch the resistance is $4\parallel10=\frac{40}{14}=2.857$ Ω, so $\tau=2.857$ µs, and the final voltage is $\frac{10}{14}\cdot18=12.86$ V. The voltage rises from 4 V to 10 V:
$$t_{off}=2.857\ln\frac{12.86-4}{12.86-10}=3.23\ \text{µs}$$

The period is $2.22+3.23=5.45$ µs, so the frequency is 183 kHz.`]),
    part([r`$E=18$ V. Berapa daya rata-rata yang dibuang X, kalau hanya waktu di cabang nyala yang dihitung?`, r`$E=18$ V. What average power does X dissipate, counting only the time on the on branch?`], 'W', (12.96 * 0.8e-6 * log(16) + 46.08 * 0.8e-6 * (15 / 16) + 40.96 * 0.4e-6 * (1 - 1 / 256)) / spike, [r`**Langkah 1.** Selama menyala, $U=3.6+6.4e^{-t/\tau}$ dan dayanya $\frac{U^2}{1\ \Omega}$. Kuadratkan dan integralkan suku demi suku. Pada akhir $t_{on}$ nilai $e^{-t/\tau}$ adalah $\frac1{16}$:
$$W=12.96\,t_{on}+46.08\,\tau\left(1-\tfrac1{16}\right)+20.48\,\tau\left(1-\tfrac1{256}\right)=28.7+34.6+16.3=79.6\ \text{µJ}$$

**Langkah 2.** Bagi dengan periodenya: $\frac{79.6}{5.45}=14.6$ W.

Mengabaikan cabang mati itu wajar: di sana dayanya $\frac{U^2}{10}$, paling banyak 10 W dan rata-rata sekitar 6 W. Soal aslinya juga hanya meminta taksiran.`, r`**Step 1.** While on, $U=3.6+6.4e^{-t/\tau}$ and the power is $\frac{U^2}{1\ \Omega}$. Square it and integrate term by term. At the end of $t_{on}$ the value of $e^{-t/\tau}$ is $\frac1{16}$:
$$W=12.96\,t_{on}+46.08\,\tau\left(1-\tfrac1{16}\right)+20.48\,\tau\left(1-\tfrac1{256}\right)=28.7+34.6+16.3=79.6\ \text{µJ}$$

**Step 2.** Divide by the period: $\frac{79.6}{5.45}=14.6$ W.

Leaving out the off branch is an estimate: the power there is $\frac{U^2}{10}$, at most 10 W and about 6 W on average. The original also asks only for an estimate.`]),
    part([r`Tegangan X menggerakkan sebuah antena. Antena bekerja paling baik kalau panjangnya seperempat panjang gelombang. Berapa meter panjangnya ($c=3.00\times10^8$ m/s)? Jawab dengan angkanya saja.`, r`The voltage of X drives an antenna. The antenna works best if its length is a quarter of the wavelength. How many metres long is it ($c=3.00\times10^8$ m/s)? Give the number only.`], '', (3e8 * spike) / 4, [r`Panjang gelombangnya $\lambda=cT=3\times10^8\cdot5.45\times10^{-6}=1636$ m. Seperempatnya 409 m.`, r`The wavelength is $\lambda=cT=3\times10^8\cdot5.45\times10^{-6}=1636$ m. A quarter of it is 409 m.`]),
    part([r`**Neuron.** $E=12$ V sudah lama terpasang, dan rangkaiannya diam. Lalu $E$ dinaikkan menjadi 18 V selama selang waktu yang singkat dan dikembalikan ke 12 V. Berapa selang paling singkat supaya X menyala satu kali?`, r`**Neuron.** $E=12$ V has been applied for a long time, and the circuit is at rest. Then $E$ is raised to 18 V for a short time and returned to 12 V. What is the shortest time for which X switches on once?`], 's', (40e-6 / 14) * log(1.5), [r`**Langkah 1.** Dalam keadaan diam X ada di cabang mati, dengan tegangan $\frac{10}{14}\cdot12=8.571$ V.

**Langkah 2.** Selama $E=18$ V tegangannya naik menuju 12,857 V dengan $\tau=2.857$ µs. Ia mencapai 10 V setelah
$$t=2.857\ln\frac{12.857-8.571}{12.857-10}=2.857\ln1.5=1.16\ \text{µs}$$

**Langkah 3.** Kalau denyutnya lebih singkat, tegangannya hanya kembali ke 8,571 V. Kalau lebih lama, X menyala dan melewati satu putaran penuh, lalu diam lagi karena $E=12$ V di bawah batas 14 V. Jadi tanggapannya penuh atau tidak ada sama sekali, seperti pada sel saraf.`, r`**Step 1.** At rest X is on the off branch, at the voltage $\frac{10}{14}\cdot12=8.571$ V.

**Step 2.** While $E=18$ V the voltage rises towards 12.857 V with $\tau=2.857$ µs. It reaches 10 V after
$$t=2.857\ln\frac{12.857-8.571}{12.857-10}=2.857\ln1.5=1.16\ \text{µs}$$

**Step 3.** If the pulse is shorter, the voltage just returns to 8.571 V. If it is longer, X switches on and goes through one full round, then rests again because $E=12$ V is below the limit of 14 V. So the response is full or none at all, as in a nerve cell.`])),

  exam('ol-penyearah', 'nonlinear', 45, ['Penyearah jembatan', 'The bridge rectifier'],
    [r`Penyearah mengubah tegangan yang berganti arah menjadi tegangan yang selalu searah. Di sini dipakai empat dioda yang disusun sebagai **jembatan**. Kalau tegangan sumber positif, arusnya lewat dua dioda dan beban. Kalau negatif, arusnya lewat dua dioda yang lain, tetapi melewati beban ke arah yang **sama**. Jadi setiap saat paling banyak dua dioda menghantar, dan keduanya seri dengan beban.

Pada suhu rendah dioda bisa digambarkan secara sederhana: ia tidak menghantar sama sekali selama tegangannya di bawah $V_0=0.7$ V, dan ketika menghantar tegangannya tepat $V_0$, berapa pun arusnya.

Sumbernya memberi $v_s=12\sin(100\pi t)$ V tanpa hambatan dalam, dan bebannya resistor $R=100$ Ω. Pada bagian (a) dan (b) hanya itu isi rangkaiannya. Pada bagian (c) dan (d) sebuah kapasitor $C=1000$ µF dipasang paralel dengan beban, dan rangkaiannya sudah lama menyala.

Soal aslinya meminta sketsa kurva dioda, sketsa tegangan beban tanpa kapasitor, dan sketsanya dengan kapasitor, dengan angka-angka yang lain. Di sini kami meminta angka-angka utama dari sketsa itu.`,
    r`A rectifier turns a voltage that changes direction into one that always has the same direction. Here four diodes are used, arranged as a **bridge**. When the source voltage is positive, the current passes through two of the diodes and the load. When it is negative, the current passes through the other two, but through the load in the **same** direction. So at any time at most two diodes conduct, and both are in series with the load.

At low temperature a diode can be described simply: it does not conduct at all while its voltage is below $V_0=0.7$ V, and when it conducts its voltage is exactly $V_0$, whatever the current.

The source supplies $v_s=12\sin(100\pi t)$ V without internal resistance, and the load is a resistor $R=100$ Ω. In parts (a) and (b) that is the whole circuit. In parts (c) and (d) a capacitor $C=1000$ µF is connected in parallel with the load, and the circuit has been running for a long time.

The original asks for a sketch of the diode curve, a sketch of the load voltage without the capacitor, and one with the capacitor, with other numbers. Here we ask for the main numbers of those sketches.`],
    usapho(2018, 'A2', 'upload/USAPhO-2018-Solutions.pdf'),
    [r`Dua dioda selalu seri dengan beban, jadi bebannya mendapat $|v_s|-1.4$ V selama nilai itu positif. Dengan kapasitor, dioda berhenti menghantar ketika arusnya sendiri menjadi nol, bukan tepat di puncak tegangan.`, r`Two diodes are always in series with the load, so the load gets $|v_s|-1.4$ V as long as this is positive. With a capacitor, the diodes stop conducting when their own current becomes zero, not exactly at the voltage peak.`],
    part([r`Tanpa kapasitor: selama berapa persen dari waktu ada arus di beban?`, r`Without the capacitor: for what percentage of the time is there a current in the load?`], '%', 100 * (1 - (2 / PI) * asin(1.4 / 12)), [r`Arus mengalir kalau $|v_s|>1.4$ V. Dalam seperempat periode pertama, dengan sudut $\theta=100\pi t$ dari 0 sampai $\frac\pi2$, itu mulai pada $\theta_0=\arcsin\frac{1.4}{12}=0.1169$ rad. Karena simetris, bagiannya sama di setiap seperempat periode:
$$1-\frac{\theta_0}{\pi/2}=1-0.0744=92.6\%$$`, r`Current flows when $|v_s|>1.4$ V. In the first quarter period, with the angle $\theta=100\pi t$ from 0 to $\frac\pi2$, this begins at $\theta_0=\arcsin\frac{1.4}{12}=0.1169$ rad. By symmetry the share is the same in every quarter period:
$$1-\frac{\theta_0}{\pi/2}=1-0.0744=92.6\%$$`]),
    part([r`Tanpa kapasitor: berapa tegangan rata-rata pada beban?`, r`Without the capacitor: what is the average voltage across the load?`], 'V', (2 / PI) * (12 * cos(asin(1.4 / 12)) - 1.4 * (PI / 2 - asin(1.4 / 12))), [r`Tegangan bebannya $12\sin\theta-1.4$ dari $\theta_0$ sampai $\frac\pi2$, dan nol sebelumnya. Rata-ratakan atas seperempat periode:
$$\frac2\pi\int_{\theta_0}^{\pi/2}(12\sin\theta-1.4)\,d\theta=\frac2\pi\left[12\cos\theta_0-1.4\left(\frac\pi2-\theta_0\right)\right]=6.29\ \text{V}$$

Menghitung $\frac{2\cdot12}\pi-1.4=6.24$ V tidak tepat, karena cara itu ikut mengurangkan 1,4 V pada waktu diodanya mati.`, r`The load voltage is $12\sin\theta-1.4$ from $\theta_0$ to $\frac\pi2$, and zero before that. Average over a quarter period:
$$\frac2\pi\int_{\theta_0}^{\pi/2}(12\sin\theta-1.4)\,d\theta=\frac2\pi\left[12\cos\theta_0-1.4\left(\frac\pi2-\theta_0\right)\right]=6.29\ \text{V}$$

Taking $\frac{2\cdot12}\pi-1.4=6.24$ V is not right, as it also subtracts 1.4 V while the diodes are off.`], 0.004),
    part([r`Dengan kapasitor: berapa riaknya, yaitu selisih antara tegangan beban tertinggi dan terendah?`, r`With the capacitor: what is the ripple, that is, the difference between the highest and lowest load voltage?`], 'V', rectifier.ripple, [r`**Taksiran.** Tegangan tertingginya $12-1.4=10.6$ V. Setelah itu kapasitor mengosong lewat beban dengan $\tau=RC=100$ ms selama paling lama setengah periode, 10 ms. Turunnya kira-kira $10.6\cdot\frac{10}{100}=1.06$ V.

**Lebih teliti.** Diodanya mati sesaat setelah puncak, ketika $C\frac{dv}{dt}=-\frac vR$, yaitu ketika lereng sinus sama dengan laju pengosongan. Sejak itu $v$ meluruh sebagai $e^{-t/\tau}$. Diodanya menghantar lagi ketika $v$ bertemu dengan $12|\sin100\pi t|-1.4$ dari setengah gelombang berikutnya. Persamaan ini diselesaikan secara numerik: pertemuannya sekitar 1,2 ms sebelum puncak, dengan $v=9.71$ V. Riaknya $10.6-9.71=0.89$ V.`, r`**Estimate.** The highest voltage is $12-1.4=10.6$ V. After that the capacitor discharges through the load with $\tau=RC=100$ ms for at most half a period, 10 ms. The drop is about $10.6\cdot\frac{10}{100}=1.06$ V.

**More precisely.** The diodes turn off just after the peak, when $C\frac{dv}{dt}=-\frac vR$, that is when the slope of the sine equals the rate of discharge. From then on $v$ decays as $e^{-t/\tau}$. The diodes conduct again when $v$ meets $12|\sin100\pi t|-1.4$ of the next half wave. This equation is solved numerically: they meet about 1.2 ms before the peak, at $v=9.71$ V. The ripple is $10.6-9.71=0.89$ V.`]),
    part([r`Dengan kapasitor: berapa arus terbesar yang lewat setiap dioda?`, r`With the capacitor: what is the greatest current through each diode?`], 'A', rectifier.peak, [r`Selama menghantar, arus diodanya sama dengan arus kapasitor ditambah arus beban, $i=C\frac{dv}{dt}+\frac vR$. $\frac{dv}{dt}=12\cdot100\pi\cos(100\pi t)$ paling besar pada saat dioda baru mulai menghantar, karena sesudahnya kurvanya mendatar menuju puncak.

Dengan saat dari bagian (c), arus kapasitornya sekitar 1,4 A dan arus bebannya 0,1 A, jadi totalnya sekitar 1,5 A. Itu 14 kali arus rata-rata beban, karena muatan satu setengah periode harus masuk dalam waktu yang singkat di dekat puncak.`, r`While conducting, the diode current equals the capacitor current plus the load current, $i=C\frac{dv}{dt}+\frac vR$. $\frac{dv}{dt}=12\cdot100\pi\cos(100\pi t)$ is greatest at the moment conduction begins, as the curve flattens afterwards towards the peak.

With the moment from part (c), the capacitor current is about 1.4 A and the load current 0.1 A, so the total is about 1.5 A. That is 14 times the average load current, because the charge for a whole half period has to enter in a short time near the peak.`])),

  exam('ol-reflektometri', 'saluran-transmisi', 60, ['Membaca qubit dari pantulan gelombang', 'Reading a qubit from a reflected wave'],
    [r`Komputer kuantum dari silikon menyimpan informasinya dalam spin satu elektron. Untuk membacanya dipakai **transistor satu elektron** (SET) di dekatnya. Bergantung pada keadaan qubit, SET itu bersifat seperti resistor $R=200$ kΩ (keadaan **ON**) atau seperti rangkaian terbuka (keadaan **OFF**). Tugasnya adalah membedakan kedua keadaan itu dengan cepat, lewat kabel yang panjang.

Kabelnya **koaksial**: kawat dalam berjari-jari $a$ dan selubung berjari-jari $b$, dengan isolator berpermitivitas relatif $\varepsilon_r=2.25$ di antaranya. Permeabilitasnya sama dengan vakum. Kapasitansi dan induktansinya per meter
$$C'=\frac{2\pi\varepsilon_0\varepsilon_r}{\ln\frac ba}\qquad L'=\frac{\mu_0}{2\pi}\ln\frac ba$$
Gelombang di dalamnya merambat dengan kecepatan $\frac1{\sqrt{L'C'}}$, dan impedansi karakteristiknya $Z_0=\sqrt{\frac{L'}{C'}}=50$ Ω.

Kita mengirim gelombang sinus 150 MHz ke ujung kabel. Kalau di ujungnya ada impedansi $Z$, gelombang yang kembali adalah $\Gamma$ kali gelombang yang datang, dengan
$$\Gamma=\frac{Z-Z_0}{Z+Z_0}$$
$\Gamma$ adalah bilangan kompleks. Kedua keadaan SET bisa dibedakan kalau $|\Gamma_{ON}-\Gamma_{OFF}|$ cukup besar dibandingkan derau.

Di dekat SET selalu ada kapasitansi liar 0,5 pF ke ground, yang paralel dengan SET. Kapasitansi itu diabaikan pada bagian (d) dan diperhitungkan pada bagian (e) sampai (g).

Soal aslinya jauh lebih panjang. Soal itu juga membahas penurunan $C'$ dan $L'$, kawat di atas bidang ground, fisika di dalam SET, dan transistor dengan satu kaki. Yang dibahas di sini adalah bagian tentang kabel dan pembacaannya (A, C, dan E), dengan angka-angka yang lain.`,
    r`A silicon quantum computer keeps its information in the spin of a single electron. To read it, a **single-electron transistor** (SET) is placed nearby. Depending on the state of the qubit, the SET behaves like a resistor $R=200$ kΩ (the **ON** state) or like an open circuit (the **OFF** state). The task is to tell the two apart quickly, through a long cable.

The cable is **coaxial**: an inner wire of radius $a$ and a shield of radius $b$, with an insulator of relative permittivity $\varepsilon_r=2.25$ between them. Its permeability is that of vacuum. Its capacitance and inductance per metre are
$$C'=\frac{2\pi\varepsilon_0\varepsilon_r}{\ln\frac ba}\qquad L'=\frac{\mu_0}{2\pi}\ln\frac ba$$
Waves in it travel at the speed $\frac1{\sqrt{L'C'}}$, and its characteristic impedance is $Z_0=\sqrt{\frac{L'}{C'}}=50$ Ω.

We send a 150 MHz sine wave to the end of the cable. If there is an impedance $Z$ at the end, the returning wave is $\Gamma$ times the arriving wave, with
$$\Gamma=\frac{Z-Z_0}{Z+Z_0}$$
$\Gamma$ is a complex number. The two states of the SET can be told apart if $|\Gamma_{ON}-\Gamma_{OFF}|$ is large enough compared with the noise.

Near the SET there is always a stray capacitance of 0.5 pF to ground, in parallel with the SET. It is ignored in part (d) and taken into account in parts (e) to (g).

The original is much longer. It also treats the derivation of $C'$ and $L'$, a wire above a ground plane, the physics inside the SET, and a transistor with a single lead. What is covered here are the sections on the cable and the readout (A, C and E), with other numbers.`],
    src('APhO 2019, T1', 'https://apho2019.asi.edu.au/wp-content/uploads/APhO-2019-Proceedings.pdf'),
    [r`Tanpa komponen tambahan, 200 kΩ dan rangkaian terbuka sama-sama terlihat hampir tak berhingga dibandingkan 50 Ω. Induktor seri yang beresonansi dengan kapasitansi liar mengubah impedansinya menjadi nilai yang sebanding dengan 50 Ω.`, r`Without extra components, 200 kΩ and an open circuit both look almost infinite next to 50 Ω. A series inductor that resonates with the stray capacitance turns the impedance into something comparable to 50 Ω.`],
    part([r`Berapa kecepatan gelombang di dalam kabel, dalam m/s? Jawab dengan angkanya saja.`, r`What is the speed of the wave in the cable, in m/s? Give the number only.`], '', 1 / (1.5 * sqrt(mu0 * e0)), [r`Kalikan kedua rumus: $\ln\frac ba$ saling coret, $L'C'=\mu_0\varepsilon_0\varepsilon_r$. Jadi
$$v=\frac1{\sqrt{\mu_0\varepsilon_0\varepsilon_r}}=\frac c{\sqrt{2.25}}=\frac{3.00\times10^8}{1.5}=2.00\times10^8\ \text{m/s}$$
Kecepatannya tidak bergantung pada ukuran kabel.`, r`Multiply the two formulas: $\ln\frac ba$ cancels, $L'C'=\mu_0\varepsilon_0\varepsilon_r$. So
$$v=\frac1{\sqrt{\mu_0\varepsilon_0\varepsilon_r}}=\frac c{\sqrt{2.25}}=\frac{3.00\times10^8}{1.5}=2.00\times10^8\ \text{m/s}$$
The speed does not depend on the size of the cable.`]),
    part([r`Berapa perbandingan $\frac ba$ supaya $Z_0=50$ Ω?`, r`What ratio $\frac ba$ gives $Z_0=50$ Ω?`], '', exp((50 * 1.5 * 2 * PI) / sqrt(mu0 / e0)), [r`Bagi kedua rumus dan ambil akarnya:
$$Z_0=\sqrt{\frac{L'}{C'}}=\frac1{2\pi}\sqrt{\frac{\mu_0}{\varepsilon_0\varepsilon_r}}\,\ln\frac ba=\frac{59.96}{1.5}\ln\frac ba$$

Jadi $\ln\frac ba=\frac{50\cdot1.5}{59.96}=1.251$ dan $\frac ba=3.49$.`, r`Divide the two formulas and take the root:
$$Z_0=\sqrt{\frac{L'}{C'}}=\frac1{2\pi}\sqrt{\frac{\mu_0}{\varepsilon_0\varepsilon_r}}\,\ln\frac ba=\frac{59.96}{1.5}\ln\frac ba$$

So $\ln\frac ba=\frac{50\cdot1.5}{59.96}=1.251$ and $\frac ba=3.49$.`]),
    part([r`Berapa kapasitansi kabel itu sepanjang 1 m?`, r`What is the capacitance of 1 m of this cable?`], 'F', (1.5 * sqrt(mu0 * e0)) / 50, [r`Dari $v=\frac1{\sqrt{L'C'}}$ dan $Z_0=\sqrt{\frac{L'}{C'}}$ diperoleh $vZ_0=\frac1{C'}$. Jadi
$$C'=\frac1{2.00\times10^8\cdot50}=100\ \text{pF/m}$$

Ini 200 kali kapasitansi liar di dekat SET. Kalau kabelnya diperlakukan sebagai kapasitor biasa, SET-nya tidak akan terlihat. Karena itu dipakai gelombang.`, r`From $v=\frac1{\sqrt{L'C'}}$ and $Z_0=\sqrt{\frac{L'}{C'}}$ follows $vZ_0=\frac1{C'}$. So
$$C'=\frac1{2.00\times10^8\cdot50}=100\ \text{pF/m}$$

That is 200 times the stray capacitance near the SET. If the cable were treated as an ordinary capacitor, the SET would be invisible. That is why waves are used.`]),
    part([r`SET dipasang langsung di ujung kabel, dan kapasitansi liarnya diabaikan. Berapa $|\Gamma_{ON}-\Gamma_{OFF}|$?`, r`The SET is connected directly to the end of the cable, and the stray capacitance is ignored. What is $|\Gamma_{ON}-\Gamma_{OFF}|$?`], '', 100 / 200050, [r`OFF berarti $Z=\infty$, jadi $\Gamma_{OFF}=1$. ON berarti $Z=R$:
$$1-\Gamma_{ON}=1-\frac{R-Z_0}{R+Z_0}=\frac{2Z_0}{R+Z_0}=\frac{100}{200\,050}=5.0\times10^{-4}$$
Perbedaan sekecil ini tenggelam dalam derau.`, r`OFF means $Z=\infty$, so $\Gamma_{OFF}=1$. ON means $Z=R$:
$$1-\Gamma_{ON}=1-\frac{R-Z_0}{R+Z_0}=\frac{2Z_0}{R+Z_0}=\frac{100}{200\,050}=5.0\times10^{-4}$$
Such a small difference drowns in the noise.`]),
    part([r`Sekarang sebuah induktor $L$ dipasang **seri** di antara ujung kabel dan SET, dan kapasitansi liarnya diperhitungkan. $L$ dipilih supaya beresonansi dengan kapasitansi itu pada 150 MHz dalam keadaan OFF. Berapa $L$?`, r`Now an inductor $L$ is inserted **in series** between the end of the cable and the SET, and the stray capacitance is taken into account. $L$ is chosen to resonate with that capacitance at 150 MHz in the OFF state. What is $L$?`], 'H', reader.L, [r`Dalam keadaan OFF yang tersisa hanya $L$ seri dengan $C=0.5$ pF, dengan impedansi $j\left(\omega L-\frac1{\omega C}\right)$. Resonansi berarti nilainya nol:
$$L=\frac1{\omega^2C}=\frac1{(2\pi\cdot150\times10^6)^2\cdot0.5\times10^{-12}}=2.25\ \text{µH}$$

Maka $Z_{OFF}=0$ dan $\Gamma_{OFF}=-1$.`, r`In the OFF state only $L$ in series with $C=0.5$ pF remains, with impedance $j\left(\omega L-\frac1{\omega C}\right)$. Resonance means that it is zero:
$$L=\frac1{\omega^2C}=\frac1{(2\pi\cdot150\times10^6)^2\cdot0.5\times10^{-12}}=2.25\ \text{µH}$$

Then $Z_{OFF}=0$ and $\Gamma_{OFF}=-1$.`]),
    part([r`Dengan induktor itu, berapa bagian real impedansi di ujung kabel dalam keadaan ON?`, r`With that inductor, what is the real part of the impedance at the end of the cable in the ON state?`], 'Ω', readout.re, [r`Dalam keadaan ON, $R$ paralel dengan $C$:
$$\frac R{1+j\omega RC}=\frac{R(1-j\omega RC)}{1+(\omega RC)^2}$$

Induktor hanya menambah bagian imajiner, jadi bagian realnya $\frac R{1+(\omega RC)^2}$. Dengan $\omega RC=2\pi\cdot150\times10^6\cdot2\times10^5\cdot0.5\times10^{-12}=94.2$ hasilnya $\frac{200\,000}{8884}=22.5$ Ω.

Bagian imajinernya hampir habis dihapus oleh induktor. Jadi resonansi mengubah 200 kΩ menjadi hambatan yang sebanding dengan 50 Ω.`, r`In the ON state $R$ is in parallel with $C$:
$$\frac R{1+j\omega RC}=\frac{R(1-j\omega RC)}{1+(\omega RC)^2}$$

The inductor only adds an imaginary part, so the real part is $\frac R{1+(\omega RC)^2}$. With $\omega RC=2\pi\cdot150\times10^6\cdot2\times10^5\cdot0.5\times10^{-12}=94.2$ this is $\frac{200\,000}{8884}=22.5$ Ω.

The imaginary part is almost entirely cancelled by the inductor. So the resonance turns 200 kΩ into a resistance comparable to 50 Ω.`]),
    part([r`Berapa $|\Gamma_{ON}-\Gamma_{OFF}|$ sekarang?`, r`What is $|\Gamma_{ON}-\Gamma_{OFF}|$ now?`], '', readout.gamma, [r`$$\Gamma_{ON}\approx\frac{22.5-50}{22.5+50}=-0.38\qquad\Gamma_{OFF}=-1$$
Selisihnya 0,62. Itu lebih dari 1200 kali hasil bagian (d), hanya dengan menambahkan satu induktor.`, r`$$\Gamma_{ON}\approx\frac{22.5-50}{22.5+50}=-0.38\qquad\Gamma_{OFF}=-1$$
The difference is 0.62. That is more than 1200 times the result of part (d), just from adding one inductor.`])),
];
