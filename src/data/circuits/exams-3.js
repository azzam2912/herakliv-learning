// Olympiad problems of the circuit lessons, first half (the rest is in exams-4.js). Each is told in full in our own
// words: setup, assumptions, all data and every part, with a link to the source. A blank line starts a new paragraph.
import { dots, el, exam, part, r, w } from './exam.js';

const { PI, sqrt, exp, log, atan } = Math;
const e0 = 8.8541878e-12; const mu0 = 4e-7 * PI; const sigma = 5.670374e-8;
const src = (name, url) => ({ source: { name, url } });
const usapho = (year, no, url) => src(`USAPhO ${year}, ${no}`, `https://aapt.org/physicsteam/${url}`);
const deg = PI / 180;

/** Resonance through three readings near the peak: 1/V² is a parabola in ω. Returns [f0, Q]. */
const parabola = (() => {
  const pts = [[4900, 2.333], [5000, 5.072], [5100, 2.537]].map(([f, v]) => [f, 1 / v ** 2]);
  const [[a, A], [b, B], [c, C]] = pts;
  const k = ((C - B) / (c - b) - (B - A) / (b - a)) / (c - a); // coefficient of f²
  const m = (B - A) / (b - a) - k * (a + b);
  const f0 = -m / (2 * k);
  const low = B - k * (b - f0) ** 2;
  return [f0, (f0 / 2) * sqrt(k / low)];
})();

export const OLYMPIAD_1 = [
  exam('ol-tangga', 'ohm-seri-paralel', 35, ['Tangga resistor yang tidak ada habisnya', 'A ladder of resistors without end'],
    [r`Sebuah rangkaian tersusun dari tingkat-tingkat yang berulang ke kanan tanpa akhir, seperti tangga yang direbahkan. Rel bawahnya adalah ground. Satu tingkat terdiri dari dua resistor: resistor seri $R_1$ yang menghubungkan simpul di rel atas dengan simpul berikutnya di sebelah kanan, lalu resistor $R_2$ dari simpul berikutnya itu ke ground.

Terminal masukan berada di ujung kiri, antara simpul pertama dan ground. **Hambatan masukan** adalah perbandingan antara tegangan yang dipasang pada terminal itu dan arus yang masuk.

Pada soal aslinya semua resistor sama besar, dan yang ditanyakan adalah hambatan masukannya. Itulah bagian (a), di sini dengan $R_1=R_2=10$ Ω. Bagian (b) sampai (e) adalah tambahan kami. Di sana $R_1=10$ Ω dan $R_2=40$ Ω, kecuali kalau disebutkan lain.

Semua resistor ideal, dan kabel penghubungnya tidak punya hambatan.`,
    r`A circuit is made of sections that repeat to the right without end, like a ladder lying on its side. Its lower rail is ground. One section consists of two resistors: a series resistor $R_1$ that joins a node on the upper rail to the next node on the right, and then a resistor $R_2$ from that next node to ground.

The input terminals are at the left end, between the first node and ground. The **input resistance** is the ratio of the voltage applied to these terminals to the current that enters.

In the original problem all resistors are equal, and the question is the input resistance. That is part (a), here with $R_1=R_2=10$ Ω. Parts (b) to (e) are our additions. There $R_1=10$ Ω and $R_2=40$ Ω unless stated otherwise.

All resistors are ideal, and the connecting wires have no resistance.`],
    src('IPhO 1967, no. 2', 'https://martin.hi.is/raunvis/ipho_problems/ipho_1967_T2-S.pdf'),
    [r`Lepaskan tingkat pertama dan lihat apa yang tersisa. Karena tangganya tidak ada habisnya, sisanya adalah tangga yang sama persis. Pada bagian (e) sisanya adalah tangga yang sama, tetapi semua hambatannya dua kali lipat.`, r`Take off the first section and look at what remains. As the ladder has no end, what remains is exactly the same ladder. In part (e) it is the same ladder with every resistance doubled.`],
    part([r`Misalkan $R_1=R_2=10$ Ω. Berapa hambatan masukan tangga itu?`, r`Let $R_1=R_2=10$ Ω. What is the input resistance of the ladder?`], 'Ω', 5 * (1 + sqrt(5)), [r`Sebut hambatan masukannya $x$. Lepaskan tingkat pertama: yang tersisa tetap tangga tak berhingga yang sama, jadi hambatannya juga $x$. Sisa itu paralel dengan $R_2$, dan gabungannya seri dengan $R_1$:
$$x=R_1+\frac{R_2x}{R_2+x}$$

Untuk $R_1=R_2=r$, kalikan dengan $r+x$: $x^2-rx-r^2=0$. Akarnya $x=\frac r2(1\pm\sqrt5)$. Hambatan harus positif, jadi
$$x=\frac r2(1+\sqrt5)=16.2\ \Omega$$

Bilangan $\frac{1+\sqrt5}2=1.618$ adalah rasio emas.`, r`Call the input resistance $x$. Take off the first section: what remains is still the same infinite ladder, so its resistance is also $x$. It is in parallel with $R_2$, and the combination is in series with $R_1$:
$$x=R_1+\frac{R_2x}{R_2+x}$$

For $R_1=R_2=r$, multiply by $r+x$: $x^2-rx-r^2=0$. The roots are $x=\frac r2(1\pm\sqrt5)$. A resistance must be positive, so
$$x=\frac r2(1+\sqrt5)=16.2\ \Omega$$

The number $\frac{1+\sqrt5}2=1.618$ is the golden ratio.`]),
    part([r`Sekarang $R_1=10$ Ω dan $R_2=40$ Ω. Berapa hambatan masukannya?`, r`Now $R_1=10$ Ω and $R_2=40$ Ω. What is the input resistance?`], 'Ω', 5 + sqrt(425), [r`Persamaan dari bagian (a) menjadi $x=10+\frac{40x}{40+x}$. Kalikan dengan $40+x$ dan rapikan: $x^2-10x-400=0$. Akar positifnya $x=5+\sqrt{425}=25.6$ Ω.`, r`The equation of part (a) becomes $x=10+\frac{40x}{40+x}$. Multiply by $40+x$ and tidy up: $x^2-10x-400=0$. The positive root is $x=5+\sqrt{425}=25.6$ Ω.`]),
    part([r`Masukan tangga pada bagian (b) diberi tegangan tetap. Simpul setelah tingkat ke berapa yang pertama kali bertegangan kurang dari 1% tegangan masukan?`, r`A constant voltage is applied to the input of the ladder of part (b). After which section is the node voltage below 1% of the input voltage for the first time?`], '', 10, [r`Arus masuknya $\frac vx$, jadi tegangan setelah $R_1$ pertama adalah $v\,\frac{x-R_1}x$. Dari simpul itu tangganya terlihat sama lagi, jadi setiap tingkat mengalikan tegangan dengan faktor yang sama:
$$k=\frac{x-10}x=0.6096$$

Setelah $n$ tingkat tegangannya $k^nv$. Syarat $k^n<0.01$ memberi $n>\frac{\ln100}{-\ln0.6096}=9.30$. Jadi jawabannya tingkat ke-10.`, r`The input current is $\frac vx$, so the voltage after the first $R_1$ is $v\,\frac{x-R_1}x$. From that node the ladder looks the same again, so every section multiplies the voltage by the same factor:
$$k=\frac{x-10}x=0.6096$$

After $n$ sections the voltage is $k^nv$. The condition $k^n<0.01$ gives $n>\frac{\ln100}{-\ln0.6096}=9.30$. So the answer is the 10th section.`], 0),
    part([r`Tangga pada bagian (b) dipotong setelah $n$ tingkat, dan ujung kanannya dibiarkan terbuka. Berapa $n$ terkecil supaya hambatan masukannya paling banyak 1% di atas nilai tangga yang tidak berakhir?`, r`The ladder of part (b) is cut after $n$ sections, and its right end is left open. What is the smallest $n$ for which its input resistance is at most 1% above that of the endless ladder?`], '', 6, [r`Hitung dari ujung kanan. Satu tingkat dengan ujung terbuka punya $R^{(1)}=10+40=50$ Ω. Menambahkan satu tingkat di depannya memberi $R^{(n+1)}=10+\frac{40R^{(n)}}{40+R^{(n)}}$.

Hasilnya berturut-turut 50; 32,2; 27,8; 26,4; 25,92; dan **25,73** Ω. Batas 1% ada di $1.01\cdot25.62=25.87$ Ω, dan nilai pertama di bawahnya adalah yang ke-6.

Selisihnya dari nilai akhir mengecil dengan faktor sekitar $k^2=0.372$ di setiap tingkat. Pengaruh ujung yang terpotong harus berjalan dari ujung sampai masukan, dan diperkecil baik pada tegangan maupun pada arusnya.`, r`Compute from the right end. One section with an open end has $R^{(1)}=10+40=50$ Ω. Adding a section in front gives $R^{(n+1)}=10+\frac{40R^{(n)}}{40+R^{(n)}}$.

The results are 50, 32.2, 27.8, 26.4, 25.92 and **25.73** Ω. The 1% limit is $1.01\cdot25.62=25.87$ Ω, and the first value below it is the 6th.

The distance from the final value shrinks by a factor of about $k^2=0.372$ per section. The effect of the cut end has to travel from the end to the input, and is reduced both in voltage and in current.`], 0),
    part([r`Sekarang setiap tingkat punya resistor yang dua kali lebih besar daripada tingkat sebelumnya: $(R_1,R_2)=(10,40)$ Ω, lalu $(20,80)$ Ω, lalu $(40,160)$ Ω, dan seterusnya tanpa akhir. Berapa hambatan masukannya?`, r`Now every section has resistors twice as large as those of the section before: $(R_1,R_2)=(10,40)$ Ω, then $(20,80)$ Ω, then $(40,160)$ Ω, and so on without end. What is the input resistance?`], 'Ω', 15 + sqrt(425), [r`Sebut hambatan masukannya $x$. Setelah tingkat pertama dilepas, sisanya adalah tangga yang sama dengan semua hambatan dikali 2. Hambatan masukan sebanding dengan skala itu, jadi sisanya $2x$:
$$x=10+\frac{40\cdot2x}{40+2x}$$

Rapikan: $x^2-30x-200=0$, dengan akar positif $x=15+\sqrt{425}=35.6$ Ω.`, r`Call the input resistance $x$. After the first section is taken off, the rest is the same ladder with every resistance multiplied by 2. The input resistance scales with that factor, so the rest is $2x$:
$$x=10+\frac{40\cdot2x}{40+2x}$$

Tidy up: $x^2-30x-200=0$, with positive root $x=15+\sqrt{425}=35.6$ Ω.`])),

  exam('ol-norton', 'thevenin-norton', 30, ['Dua alat ukur pada satu kotak', 'Two meters on one box'],
    [r`Sebuah sumber arus ideal $I_1=9$ mA mengalirkan arus ke rel atas sebuah rangkaian. Dari rel atas ke rel bawah ada dua cabang.

Cabang kiri terdiri dari $R_1=4$ kΩ di atas dan $R_2=2$ kΩ di bawah. Titik di antara keduanya terhubung ke terminal A lewat resistor $R_5=6$ kΩ. Cabang kanan terdiri dari $R_3=2$ kΩ di atas dan $R_4=4$ kΩ di bawah. Titik di antara keduanya terhubung langsung ke terminal B. Rel bawah kembali ke sumber arus.

Kita memasang alat ukur di antara A dan B. **Voltmeter ideal** punya hambatan tak berhingga, jadi tidak dilewati arus. **Amperemeter ideal** punya hambatan nol, jadi A dan B bertegangan sama selama ia terpasang. Semua jawaban diminta sebagai besarnya saja, tanpa tanda.

Soal aslinya menanyakan bacaan kedua alat ukur dan rangkaian penggantinya. Bagian (d) dan (e) adalah tambahan kami.`,
    r`An ideal current source $I_1=9$ mA sends current into the upper rail of a circuit. From the upper to the lower rail there are two branches.

The left branch consists of $R_1=4$ kΩ on top and $R_2=2$ kΩ below. The point between them is connected to terminal A through a resistor $R_5=6$ kΩ. The right branch consists of $R_3=2$ kΩ on top and $R_4=4$ kΩ below. The point between them is connected directly to terminal B. The lower rail returns to the current source.

We connect a meter between A and B. An **ideal voltmeter** has infinite resistance, so no current passes through it. An **ideal ammeter** has zero resistance, so A and B are at the same voltage while it is connected. All answers are asked for as magnitudes, without a sign.

The original problem asks for the readings of the two meters and for the equivalent circuit. Parts (d) and (e) are our additions.`],
    { ...usapho(2015, 'A2', 'upload/USAPhO-2015-Solutions.pdf'), netlist: 'I1 0 t 9m\nR1 t p 4k\nR2 p 0 2k\nR3 t B 2k\nR4 B 0 4k\nR5 p A 6k\nR6 A B 100meg',
      els: [el('I', [0, 4.4], [0, 0], 'I_1', '9 mA'), ...w([0, 0], [5.6, 0]), el('R', [2, 0], [2, 2.2], 'R_1', '4 kΩ'), el('R', [2, 2.2], [2, 4.4], 'R_2', '2 kΩ'), el('R', [5.6, 0], [5.6, 2.2], 'R_3', '2 kΩ'), el('R', [5.6, 2.2], [5.6, 4.4], 'R_4', '4 kΩ'), ...w([0, 4.4], [5.6, 4.4]), el('R', [2, 2.2], [4, 2.2], 'R_5', '6 kΩ'), { k: 'term', at: [4, 2.2], t: 'A' }, ...w([5.6, 2.2], [6.6, 2.2]), { k: 'term', at: [6.6, 2.2], t: 'B' }, ...dots([2, 0], [2, 2.2], [5.6, 2.2], [2, 4.4])] },
    [r`Rangkaiannya punya simetri: kalau kiri ditukar dengan kanan dan sekaligus atas dengan bawah, resistornya kembali ke nilai yang sama. Untuk bagian (b), pakai simetri itu untuk menghubungkan arus-arus di kedua cabang.`, r`The circuit has a symmetry: if left and right are swapped and at the same time top and bottom, the resistors return to the same values. For part (b), use this symmetry to relate the currents in the two branches.`],
    part([r`Voltmeter ideal dipasang di antara A dan B. Berapa bacaannya?`, r`An ideal voltmeter is connected between A and B. What does it read?`], 'V', 9, [r`Tidak ada arus lewat voltmeter, jadi tidak ada arus lewat $R_5$ dan terminal A bertegangan sama dengan titik tengah cabang kiri.

Setiap cabang berhambatan total $4+2=6$ kΩ, jadi arus 9 mA terbagi rata menjadi 4,5 mA. Terhadap rel bawah:
$$V_A=4.5\ \text{mA}\cdot2\ \text{kΩ}=9\ \text{V}\qquad V_B=4.5\ \text{mA}\cdot4\ \text{kΩ}=18\ \text{V}$$

Selisihnya 9 V.`, r`No current passes through the voltmeter, hence none through $R_5$, and terminal A is at the voltage of the middle of the left branch.

Each branch has a total of $4+2=6$ kΩ, so the 9 mA divide equally into 4.5 mA. Relative to the lower rail:
$$V_A=4.5\ \text{mA}\cdot2\ \text{kΩ}=9\ \text{V}\qquad V_B=4.5\ \text{mA}\cdot4\ \text{kΩ}=18\ \text{V}$$

The difference is 9 V.`]),
    part([r`Voltmeternya diganti amperemeter ideal. Berapa bacaannya?`, r`The voltmeter is replaced by an ideal ammeter. What does it read?`], 'A', 1e-3, [r`Sebut arus lewat amperemeter $i$, mengalir dari B ke A dan terus lewat $R_5$ ke titik tengah kiri. Sebut arus di resistor 2 kΩ $I_2$ dan arus di resistor 4 kΩ $I_4$. Karena simetri, kedua resistor 2 kΩ dilewati arus yang sama, dan kedua resistor 4 kΩ juga.

**KCL di rel atas:** $I_2+I_4=9$ mA.

**KCL di titik tengah kanan:** arus $I_2$ datang dari $R_3$, dan pecah menjadi $I_4$ lewat $R_4$ dan $i$ lewat amperemeter: $I_2=I_4+i$.

**KVL pada loop bawah** ($R_4$, lalu $R_2$, lalu $R_5$): $4I_4=2I_2+6i$.

Masukkan $I_2=I_4+i$ ke persamaan terakhir: $4I_4=2I_4+8i$, jadi $I_4=4i$ dan $I_2=5i$. Dari KCL di rel atas $9i=9$ mA, jadi $i=1$ mA.`, r`Call the current through the ammeter $i$, flowing from B to A and on through $R_5$ to the left middle point. Call the current in a 2 kΩ resistor $I_2$ and that in a 4 kΩ resistor $I_4$. By symmetry both 2 kΩ resistors carry the same current, and so do both 4 kΩ resistors.

**KCL at the upper rail:** $I_2+I_4=9$ mA.

**KCL at the right middle point:** the current $I_2$ arrives through $R_3$ and splits into $I_4$ through $R_4$ and $i$ through the ammeter: $I_2=I_4+i$.

**KVL around the lower loop** ($R_4$, then $R_2$, then $R_5$): $4I_4=2I_2+6i$.

Put $I_2=I_4+i$ into the last equation: $4I_4=2I_4+8i$, so $I_4=4i$ and $I_2=5i$. KCL at the upper rail gives $9i=9$ mA, so $i=1$ mA.`]),
    part([r`Rangkaian di antara A dan B diganti dengan rangkaian Norton: satu sumber arus paralel dengan satu hambatan $R_N$. Berapa $R_N$?`, r`The circuit between A and B is replaced by its Norton equivalent: one current source in parallel with one resistance $R_N$. What is $R_N$?`], 'Ω', 9000, [r`Rangkaian pengganti harus memberi bacaan yang sama. Saat terminalnya terbuka, tegangannya $I_NR_N=9$ V. Saat dihubung singkat, arusnya $I_N=1$ mA. Jadi $R_N=\frac{9\ \text{V}}{1\ \text{mA}}=9$ kΩ.

**Pemeriksaan.** Matikan sumber arusnya, artinya bukalah cabangnya. Dari A ke B arus uji melewati $R_5=6$ kΩ, lalu dua jalan yang paralel: $R_1$ dan $R_3$ lewat rel atas (6 kΩ), atau $R_2$ dan $R_4$ lewat rel bawah (6 kΩ). Totalnya $6+3=9$ kΩ, cocok.`, r`The equivalent circuit must give the same readings. With open terminals its voltage is $I_NR_N=9$ V. Shorted, its current is $I_N=1$ mA. So $R_N=\frac{9\ \text{V}}{1\ \text{mA}}=9$ kΩ.

**Check.** Turn the current source off, that is, open its branch. From A to B a test current passes $R_5=6$ kΩ and then two parallel paths: $R_1$ and $R_3$ through the upper rail (6 kΩ), or $R_2$ and $R_4$ through the lower rail (6 kΩ). The total is $6+3=9$ kΩ, which agrees.`]),
    part([r`Voltmeter sungguhan punya hambatan dalam 81 kΩ. Berapa bacaannya di antara A dan B?`, r`A real voltmeter has an internal resistance of 81 kΩ. What does it read between A and B?`], 'V', 8.1, [r`Pakai rangkaian Thévenin: 9 V seri dengan 9 kΩ. Voltmeternya membentuk pembagi tegangan dengan hambatan itu:
$$9\cdot\frac{81}{81+9}=8.1\ \text{V}$$

Alat ukurnya sendiri mengubah tegangan yang diukur sebesar 10%.`, r`Use the Thévenin circuit: 9 V in series with 9 kΩ. The voltmeter forms a voltage divider with that resistance:
$$9\cdot\frac{81}{81+9}=8.1\ \text{V}$$

The meter itself changes the voltage it measures by 10%.`], 0.01),
    part([r`Berapa daya terbesar yang bisa diambil oleh sebuah resistor yang dipasang di antara A dan B?`, r`What is the greatest power that a resistor connected between A and B can draw?`], 'W', 81 / 36e3, [r`Dayanya paling besar kalau resistornya sama dengan hambatan Thévenin, 9 kΩ. Saat itu ia mendapat setengah dari 9 V:
$$P=\frac{V_{th}^2}{4R_{th}}=\frac{81}{36\,000}=2.25\ \text{mW}$$`, r`The power is greatest if the resistor equals the Thévenin resistance, 9 kΩ. It then receives half of the 9 V:
$$P=\frac{V_{th}^2}{4R_{th}}=\frac{81}{36\,000}=2.25\ \text{mW}$$`])),

  exam('ol-cangkang', 'transien', 40, ['Muatan yang merambat menembus cangkang', 'Charge that creeps through a shell'],
    [r`Sebuah cangkang bola yang tebal, dengan jari-jari dalam $a$ dan jari-jari luar $b$, terbuat dari bahan yang sedikit menghantar listrik. Hambatan jenisnya $\rho$. Bahan itu tidak terpolarisasi, jadi permitivitasnya sama dengan permitivitas vakum, $\varepsilon_0=8.854\times10^{-12}$ F/m.

Di pusatnya, di dalam rongga, terdapat muatan titik $q_0$ yang tidak bisa bergerak. Pada saat $t=0$ cangkangnya netral di mana-mana, termasuk di permukaan dalam dan permukaan luarnya. Medan listrik dari $q_0$ kemudian mendorong arus di dalam bahan, sehingga muatan berkumpul di kedua permukaan.

Tebal cangkangnya **tidak** boleh dianggap kecil. Pengaruh medan magnet dan radiasi diabaikan. Di luar cangkang tidak ada muatan lain.

**Data:** $q_0=2$ nC, $a=2$ cm, $b=3$ cm, dan $\rho=10^{10}$ Ω·m.

Soal aslinya meminta muatan di permukaan luar sebagai fungsi waktu. Itulah isi bagian (a) dan (b). Bagian (c) sampai (f) adalah tambahan kami.`,
    r`A thick spherical shell with inner radius $a$ and outer radius $b$ is made of a material that conducts electricity slightly. Its resistivity is $\rho$. The material does not become polarised, so its permittivity equals that of vacuum, $\varepsilon_0=8.854\times10^{-12}$ F/m.

At its centre, inside the cavity, sits a point charge $q_0$ that cannot move. At time $t=0$ the shell is neutral everywhere, including its inner and outer surfaces. The electric field of $q_0$ then drives a current in the material, so that charge collects on both surfaces.

The thickness of the shell may **not** be assumed small. Magnetic effects and radiation are ignored. There is no other charge outside the shell.

**Data:** $q_0=2$ nC, $a=2$ cm, $b=3$ cm and $\rho=10^{10}$ Ω·m.

The original problem asks for the charge on the outer surface as a function of time. This is the content of parts (a) and (b). Parts (c) to (f) are our additions.`],
    usapho(2010, 'A2', '2019/upload/USAPhO-2010-Solutions.pdf'),
    [r`Ambil permukaan bola berjari-jari $r$ di dalam bahan. Tulis hukum Gauss untuk medannya dan hukum Ohm dalam bentuk $E=\rho J$, dengan $J$ arus per satuan luas. Lihat apa yang terjadi dengan $r$.`, r`Take a spherical surface of radius $r$ inside the material. Write Gauss's law for the field and Ohm's law in the form $E=\rho J$, with $J$ the current per unit area. See what happens to $r$.`],
    part([r`Tunjukkan bahwa muatan di permukaan luar mendekati nilai akhirnya secara eksponensial. Berapa konstanta waktunya?`, r`Show that the charge on the outer surface approaches its final value exponentially. What is the time constant?`], 's', e0 * 1e10, [r`**Langkah 1.** Misalkan pada saat $t$ muatan $Q$ sudah sampai di permukaan luar. Cangkangnya netral secara keseluruhan, jadi permukaan dalamnya bermuatan $-Q$. Di dalam bahan sendiri tidak ada muatan yang menumpuk, karena arus yang masuk dan keluar setiap lapisan sama.

**Langkah 2.** Hukum Gauss pada bola berjari-jari $r$ di dalam bahan: muatan di dalamnya $q_0-Q$, jadi
$$E=\frac{q_0-Q}{4\pi\varepsilon_0r^2}$$

**Langkah 3.** Rapat arusnya $J=\frac E\rho$, dan arus total yang menembus bola itu $4\pi r^2J$. Arus itulah yang menambah $Q$:
$$\frac{dQ}{dt}=4\pi r^2\,\frac E\rho=\frac{q_0-Q}{\varepsilon_0\rho}$$

Jari-jari $r$ saling coret. Persamaan ini berarti $q_0-Q$ meluruh dengan konstanta waktu $\tau=\varepsilon_0\rho$, dan karena $Q(0)=0$:
$$Q(t)=q_0\left(1-e^{-t/\varepsilon_0\rho}\right)$$

**Langkah 4.** $\tau=8.854\times10^{-12}\cdot10^{10}=88.5$ ms. Ukuran dan bentuk cangkangnya tidak berpengaruh.`, r`**Step 1.** Suppose that at time $t$ a charge $Q$ has reached the outer surface. The shell as a whole is neutral, so its inner surface carries $-Q$. Within the material itself no charge piles up, because the currents entering and leaving every layer are equal.

**Step 2.** Gauss's law on a sphere of radius $r$ inside the material: the enclosed charge is $q_0-Q$, so
$$E=\frac{q_0-Q}{4\pi\varepsilon_0r^2}$$

**Step 3.** The current density is $J=\frac E\rho$, and the total current through that sphere is $4\pi r^2J$. This is the current that increases $Q$:
$$\frac{dQ}{dt}=4\pi r^2\,\frac E\rho=\frac{q_0-Q}{\varepsilon_0\rho}$$

The radius $r$ cancels. The equation says that $q_0-Q$ decays with the time constant $\tau=\varepsilon_0\rho$, and as $Q(0)=0$:
$$Q(t)=q_0\left(1-e^{-t/\varepsilon_0\rho}\right)$$

**Step 4.** $\tau=8.854\times10^{-12}\cdot10^{10}=88.5$ ms. The size and shape of the shell have no influence.`]),
    part([r`Berapa muatan di permukaan luar pada $t=100$ ms, dalam nanocoulomb? Jawab dengan angkanya saja.`, r`What is the charge on the outer surface at $t=100$ ms, in nanocoulombs? Give the number only.`], '', 2 * (1 - exp(-0.1 / (e0 * 1e10))), [r`Masukkan ke hasil bagian (a): $Q=2\left(1-e^{-100/88.5}\right)=2(1-0.323)=1.35$ nC.

Setelah waktu yang sangat lama $Q=q_0$, dan medan di dalam bahan menjadi nol, seperti seharusnya di dalam penghantar yang setimbang.`, r`Insert into the result of part (a): $Q=2\left(1-e^{-100/88.5}\right)=2(1-0.323)=1.35$ nC.

After a very long time $Q=q_0$, and the field inside the material becomes zero, as it must be inside a conductor in equilibrium.`]),
    part([r`Berapa arus total yang menembus bahan tepat setelah $t=0$?`, r`What is the total current through the material just after $t=0$?`], 'A', 2e-9 / (e0 * 1e10), [r`Pada $t=0$, $Q=0$, jadi $I=\frac{dQ}{dt}=\frac{q_0}{\varepsilon_0\rho}=\frac{2\times10^{-9}}{0.0885}=22.6$ nA.`, r`At $t=0$, $Q=0$, so $I=\frac{dQ}{dt}=\frac{q_0}{\varepsilon_0\rho}=\frac{2\times10^{-9}}{0.0885}=22.6$ nA.`]),
    part([r`Berapa hambatan cangkang itu untuk arus yang mengalir dari permukaan dalam ke permukaan luar?`, r`What is the resistance of the shell for a current flowing from its inner to its outer surface?`], 'Ω', (1e10 / (4 * PI)) * (50 - 100 / 3), [r`Lapisan tipis setebal $dr$ pada jari-jari $r$ punya luas $4\pi r^2$, jadi hambatannya $\frac{\rho\,dr}{4\pi r^2}$. Semua lapisan seri, jadi jumlahkan:
$$R=\int_a^b\frac{\rho\,dr}{4\pi r^2}=\frac\rho{4\pi}\left(\frac1a-\frac1b\right)=\frac{10^{10}}{4\pi}(50-33.3)=13.3\ \text{GΩ}$$

Kapasitansi antara kedua permukaannya $C=4\pi\varepsilon_0\left(\frac1a-\frac1b\right)^{-1}=6.68$ pF, dan $RC=\varepsilon_0\rho$, sesuai dengan bagian (a).`, r`A thin layer of thickness $dr$ at radius $r$ has the area $4\pi r^2$, so its resistance is $\frac{\rho\,dr}{4\pi r^2}$. All layers are in series, so add them up:
$$R=\int_a^b\frac{\rho\,dr}{4\pi r^2}=\frac\rho{4\pi}\left(\frac1a-\frac1b\right)=\frac{10^{10}}{4\pi}(50-33.3)=13.3\ \text{GΩ}$$

The capacitance between the two surfaces is $C=4\pi\varepsilon_0\left(\frac1a-\frac1b\right)^{-1}=6.68$ pF, and $RC=\varepsilon_0\rho$, in agreement with part (a).`]),
    part([r`Berapa panas total yang timbul di dalam bahan dari $t=0$ sampai semuanya berhenti?`, r`How much heat is produced in the material in total from $t=0$ until everything has stopped?`], 'J', (4e-18 / (8 * PI * e0)) * (50 - 100 / 3), [r`Daya yang terbuang adalah $I^2R$ dengan $I=\frac{q_0}\tau e^{-t/\tau}$. Integralkan dari 0 sampai tak berhingga:
$$W=\frac{q_0^2R}{\tau^2}\int_0^\infty e^{-2t/\tau}dt=\frac{q_0^2R}{2\tau}=\frac{q_0^2}{8\pi\varepsilon_0}\left(\frac1a-\frac1b\right)=300\ \text{nJ}$$

Hambatan jenisnya hilang dari jawaban. Alasannya, energi medan yang mula-mula tersimpan di antara $r=a$ dan $r=b$ tepat sebesar itu, dan pada akhirnya medan di sana nol. $\rho$ hanya menentukan seberapa cepat energi itu menjadi panas.`, r`The power dissipated is $I^2R$ with $I=\frac{q_0}\tau e^{-t/\tau}$. Integrate from 0 to infinity:
$$W=\frac{q_0^2R}{\tau^2}\int_0^\infty e^{-2t/\tau}dt=\frac{q_0^2R}{2\tau}=\frac{q_0^2}{8\pi\varepsilon_0}\left(\frac1a-\frac1b\right)=300\ \text{nJ}$$

The resistivity drops out. The reason is that the field energy stored at first between $r=a$ and $r=b$ is exactly this much, and in the end the field there is zero. $\rho$ only decides how fast that energy turns into heat.`]),
    part([r`Kapan setengah dari panas itu sudah timbul?`, r`When has half of that heat been produced?`], 's', (e0 * 1e10 * log(2)) / 2, [r`Panas yang timbul sampai saat $t$ adalah $W\left(1-e^{-2t/\tau}\right)$, karena dayanya sebanding dengan $e^{-2t/\tau}$. Samakan dengan $\frac W2$: $t=\frac\tau2\ln2=30.7$ ms.

Setengah **muatan** baru berpindah pada $\tau\ln2=61.4$ ms, dua kali lebih lambat.`, r`The heat produced up to time $t$ is $W\left(1-e^{-2t/\tau}\right)$, as the power is proportional to $e^{-2t/\tau}$. Set this equal to $\frac W2$: $t=\frac\tau2\ln2=30.7$ ms.

Half of the **charge** has moved only at $\tau\ln2=61.4$ ms, twice as late.`])),

  exam('ol-poynting', 'maxwell-kirchhoff', 55, ['Lewat mana energi masuk?', 'Which way does the energy enter?'],
    [r`Medan listrik $\mathbf E$ dan medan magnet $\mathbf B$ yang membentuk sudut membawa energi. Daya per satuan luas yang dibawanya, beserta arahnya, dinyatakan oleh **vektor Poynting**
$$\mathbf S=\frac1{\mu_0}\,\mathbf E\times\mathbf B$$
dengan $\mu_0=4\pi\times10^{-7}$ T·m/A. Soal ini memeriksa pernyataan itu dalam empat keadaan. Di setiap keadaan, hitung dulu dayanya dengan cara biasa, lalu bandingkan dengan aliran $\mathbf S$ lewat permukaan yang menyelubunginya.

**Keadaan 1: batang bermuatan.** Batang isolator panjang berjari-jari $R=1$ cm bermuatan merata dengan rapat $\rho_q=5\times10^{-6}$ C/m³. Batang itu bergerak dengan laju $v=20$ m/s sepanjang sumbunya sendiri, searah dengan medan listrik luar yang seragam $E=10^5$ V/m.

**Keadaan 2: kapasitor.** Kapasitor terdiri dari dua keping bundar berjari-jari $R=5$ cm yang berjarak $d=2$ mm, dengan udara di antaranya. Kapasitor itu kosong pada $t=0$ dan diisi dengan arus tetap $I=10$ mA. Medan di luar pinggir keping diabaikan.

**Keadaan 3: solenoid.** Solenoid sepanjang $\ell=20$ cm dan berjari-jari $R=2$ cm punya 500 lilitan. Arusnya naik dengan laju tetap $\frac{dI}{dt}=50$ A/s. Medannya dianggap seragam di dalam dan nol di luar.

**Keadaan 4: kawat sekring.** Kawat tipis berhambatan jenis $\rho=100$ nΩ·m dilewati arus $I$. Kawat itu hanya melepas panas lewat radiasi, seperti benda hitam: daya per luas $\sigma T^4$ dengan $\sigma=5.67\times10^{-8}$ W/(m²·K⁴). Radiasi dari sekelilingnya diabaikan. Sekring putus kalau suhunya mencapai 600 K.

Keadaan 1 sampai 3 berasal dari USAPhO 2013, dan keadaan 4 dari USAPhO 2010. Bagian (e) adalah tambahan kami.`,
    r`An electric field $\mathbf E$ and a magnetic field $\mathbf B$ at an angle to each other carry energy. The power per unit area that they carry, with its direction, is given by the **Poynting vector**
$$\mathbf S=\frac1{\mu_0}\,\mathbf E\times\mathbf B$$
with $\mu_0=4\pi\times10^{-7}$ T·m/A. This problem tests the statement in four situations. In each, first find the power in the ordinary way, then compare it with the flow of $\mathbf S$ through the surface that encloses it.

**Situation 1: a charged rod.** A long insulating rod of radius $R=1$ cm is charged uniformly with density $\rho_q=5\times10^{-6}$ C/m³. It moves at the speed $v=20$ m/s along its own axis, in the direction of a uniform external electric field $E=10^5$ V/m.

**Situation 2: a capacitor.** A capacitor consists of two round plates of radius $R=5$ cm at a distance $d=2$ mm, with air between them. It is empty at $t=0$ and is charged by a constant current $I=10$ mA. The field beyond the edge of the plates is ignored.

**Situation 3: a solenoid.** A solenoid of length $\ell=20$ cm and radius $R=2$ cm has 500 turns. Its current rises at the constant rate $\frac{dI}{dt}=50$ A/s. The field is taken as uniform inside and zero outside.

**Situation 4: a fuse wire.** A thin wire of resistivity $\rho=100$ nΩ·m carries a current $I$. It loses heat only by radiation, as a black body: power per area $\sigma T^4$ with $\sigma=5.67\times10^{-8}$ W/(m²·K⁴). Radiation from its surroundings is ignored. The fuse breaks when its temperature reaches 600 K.

Situations 1 to 3 come from USAPhO 2013, and situation 4 from USAPhO 2010. Part (e) is our addition.`],
    { source: { name: 'USAPhO 2013, B2; 2010, B2', url: 'https://aapt.org/physicsteam/2019/upload/USAPhO-2013-Solutions.pdf' } },
    [r`Medan magnet di sekitar arus lurus, dan di sekitar arus perpindahan, didapat dari hukum Ampère pada lingkaran. Medan listrik di sekitar fluks yang berubah didapat dari hukum Faraday pada lingkaran. Periksa arah $\mathbf S$: dalam keempat keadaan ia mengarah masuk dari **samping**.`, r`The magnetic field around a straight current, and around a displacement current, follows from Ampère's law on a circle. The electric field around a changing flux follows from Faraday's law on a circle. Check the direction of $\mathbf S$: in all four situations it points inward from the **side**.`],
    part([r`**Keadaan 1.** Berapa daya yang diberikan medan listrik kepada setiap meter batang?`, r`**Situation 1.** What power does the electric field give to each metre of the rod?`], 'W', PI * 1e-4 * 5e-6 * 1e5 * 20, [r`Satu meter batang bermuatan $\pi R^2\rho_q$. Gayanya $\pi R^2\rho_qE$, dan dayanya gaya kali laju:
$$P=\pi R^2\rho_qEv=\pi\cdot10^{-4}\cdot5\times10^{-6}\cdot10^5\cdot20=3.14\ \text{mW}$$

**Bandingkan dengan $\mathbf S$.** Batang yang bergerak adalah arus $\pi R^2\rho_qv$, jadi di permukaannya $B=\frac{\mu_0\pi R^2\rho_qv}{2\pi R}=\frac12\mu_0R\rho_qv$. $\mathbf E$ dan $\mathbf B$ tegak lurus, jadi $S=\frac{EB}{\mu_0}=\frac12R\rho_qvE$, mengarah masuk. Kalikan dengan luas permukaan samping per meter, $2\pi R$: hasilnya $\pi R^2\rho_qvE$, sama.`, r`One metre of the rod carries the charge $\pi R^2\rho_q$. The force on it is $\pi R^2\rho_qE$, and the power is force times speed:
$$P=\pi R^2\rho_qEv=\pi\cdot10^{-4}\cdot5\times10^{-6}\cdot10^5\cdot20=3.14\ \text{mW}$$

**Compare with $\mathbf S$.** The moving rod is a current $\pi R^2\rho_qv$, so at its surface $B=\frac{\mu_0\pi R^2\rho_qv}{2\pi R}=\frac12\mu_0R\rho_qv$. $\mathbf E$ and $\mathbf B$ are perpendicular, so $S=\frac{EB}{\mu_0}=\frac12R\rho_qvE$, pointing inward. Multiply by the side area per metre, $2\pi R$: the result is $\pi R^2\rho_qvE$, the same.`]),
    part([r`**Keadaan 2.** Berapa tegangan kapasitor pada $t=1$ µs?`, r`**Situation 2.** What is the voltage of the capacitor at $t=1$ µs?`], 'V', 1e-8 / ((e0 * PI * 0.0025) / 0.002), [r`Kapasitansinya $C=\frac{\varepsilon_0\pi R^2}d=34.8$ pF. Muatannya $It=10^{-8}$ C, jadi $V=\frac{It}C=288$ V.`, r`The capacitance is $C=\frac{\varepsilon_0\pi R^2}d=34.8$ pF. The charge is $It=10^{-8}$ C, so $V=\frac{It}C=288$ V.`]),
    part([r`**Keadaan 2.** Ambil silinder khayal berjari-jari $r=2.5$ cm di antara kedua keping, sesumbu dengan keping. Berapa daya yang masuk lewat sisi silinder itu pada $t=1$ µs?`, r`**Situation 2.** Take an imaginary cylinder of radius $r=2.5$ cm between the plates, on their axis. How much power enters through the side of that cylinder at $t=1$ µs?`], 'W', (1e-2 * 1e-8) / ((e0 * PI * 0.0025) / 0.002) / 4, [r`**Langkah 1.** Medan listriknya $E=\frac Vd$. Arus perpindahan tersebar merata di seluruh keping, jadi yang lewat di dalam jari-jari $r$ adalah $I\frac{r^2}{R^2}$. Hukum Ampère memberi $B=\frac{\mu_0Ir}{2\pi R^2}$.

**Langkah 2.** $S=\frac{EB}{\mu_0}$, dan luas sisi silinder $2\pi rd$:
$$P=\frac Vd\cdot\frac{Ir}{2\pi R^2}\cdot2\pi rd=VI\,\frac{r^2}{R^2}=\frac{2.88}4=0.719\ \text{W}$$

**Perbandingan.** Daya seluruh kapasitor adalah $VI=2.88$ W. Medannya seragam, jadi bagian energi di dalam silinder adalah $\frac{r^2}{R^2}=\frac14$. Cocok. Energinya datang dari samping, bukan lewat kabel di tengah.`, r`**Step 1.** The electric field is $E=\frac Vd$. The displacement current is spread evenly over the plates, so $I\frac{r^2}{R^2}$ of it lies within the radius $r$. Ampère's law gives $B=\frac{\mu_0Ir}{2\pi R^2}$.

**Step 2.** $S=\frac{EB}{\mu_0}$, and the side of the cylinder has the area $2\pi rd$:
$$P=\frac Vd\cdot\frac{Ir}{2\pi R^2}\cdot2\pi rd=VI\,\frac{r^2}{R^2}=\frac{2.88}4=0.719\ \text{W}$$

**Comparison.** The power into the whole capacitor is $VI=2.88$ W. The field is uniform, so the share of the energy inside the cylinder is $\frac{r^2}{R^2}=\frac14$. It agrees. The energy comes from the side, not along the wire in the middle.`]),
    part([r`**Keadaan 3.** Berapa daya yang masuk ke medan magnet solenoid pada saat arusnya 2 A?`, r`**Situation 3.** How much power flows into the magnetic field of the solenoid at the moment its current is 2 A?`], 'W', ((mu0 * 25e4 * PI * 4e-4) / 0.2) * 100, [r`Induktansinya $L=\frac{\mu_0N^2\pi R^2}\ell=1.97$ mH. Energinya $\frac12LI^2$, jadi dayanya $LI\frac{dI}{dt}=1.97\ \text{mH}\cdot2\cdot50=0.197$ W.

**Bandingkan dengan $\mathbf S$.** Dengan $n=\frac N\ell$ lilitan per meter, $B=\mu_0nI$. Hukum Faraday pada lingkaran berjari-jari $R$ memberi $E\cdot2\pi R=\pi R^2\mu_0n\frac{dI}{dt}$, jadi $E=\frac12\mu_0nR\frac{dI}{dt}$. Kalikan $\frac{EB}{\mu_0}$ dengan luas $2\pi R\ell$: hasilnya $\mu_0n^2\pi R^2\ell\,I\frac{dI}{dt}=LI\frac{dI}{dt}$, sama.`, r`The inductance is $L=\frac{\mu_0N^2\pi R^2}\ell=1.97$ mH. The energy is $\frac12LI^2$, so the power is $LI\frac{dI}{dt}=1.97\ \text{mH}\cdot2\cdot50=0.197$ W.

**Compare with $\mathbf S$.** With $n=\frac N\ell$ turns per metre, $B=\mu_0nI$. Faraday's law on a circle of radius $R$ gives $E\cdot2\pi R=\pi R^2\mu_0n\frac{dI}{dt}$, so $E=\frac12\mu_0nR\frac{dI}{dt}$. Multiply $\frac{EB}{\mu_0}$ by the area $2\pi R\ell$: the result is $\mu_0n^2\pi R^2\ell\,I\frac{dI}{dt}=LI\frac{dI}{dt}$, the same.`]),
    part([r`**Keadaan 3.** Kabel sebuah voltmeter dilingkarkan **satu kali** di luar solenoid itu. Berapa bacaannya?`, r`**Situation 3.** The lead of a voltmeter is led **once** around the outside of that solenoid. What does it read?`], 'V', mu0 * 2500 * PI * 4e-4 * 50, [r`Fluks di dalam lingkaran kabel hanyalah fluks solenoid, $\mu_0nI\pi R^2$, karena di luar solenoid $B=0$. Hukum Faraday:
$$V=\mu_0n\pi R^2\frac{dI}{dt}=4\pi\times10^{-7}\cdot2500\cdot1.257\times10^{-3}\cdot50=197\ \text{µV}$$

Besar kecilnya lingkaran kabel tidak berpengaruh. Kabelnya sendiri tidak pernah menyentuh medan magnet, tetapi yang menentukan adalah fluks yang dilingkarinya.`, r`The flux inside the loop of the lead is only that of the solenoid, $\mu_0nI\pi R^2$, as $B=0$ outside. Faraday's law:
$$V=\mu_0n\pi R^2\frac{dI}{dt}=4\pi\times10^{-7}\cdot2500\cdot1.257\times10^{-3}\cdot50=197\ \text{µV}$$

The size of the loop does not matter. The lead itself never touches the magnetic field, but what counts is the flux it encloses.`]),
    part([r`**Keadaan 4.** Berapa **diameter dalam mm** yang membuat sekring putus pada arus 2 A?`, r`**Situation 4.** What **diameter in mm** makes the fuse break at a current of 2 A?`], '', 2000 * ((4 * 1e-7) / (2 * PI ** 2 * sigma * 600 ** 4)) ** (1 / 3), [r`**Langkah 1.** Medan listrik sepanjang kawat $E=\rho J=\frac{I\rho}{\pi r^2}$, dan medan magnet di permukaannya $B=\frac{\mu_0I}{2\pi r}$. Jadi
$$S=\frac{EB}{\mu_0}=\frac{I^2\rho}{2\pi^2r^3}$$
mengarah masuk. Ini sama dengan $I^2R$ kawat dibagi luas permukaannya.

**Langkah 2.** Saat suhunya tetap, daya yang masuk per luas sama dengan yang dipancarkan, $\sigma T^4$:
$$r=\left(\frac{I^2\rho}{2\pi^2\sigma T^4}\right)^{1/3}=\left(\frac{4\cdot10^{-7}}{2\pi^2\cdot5.67\times10^{-8}\cdot600^4}\right)^{1/3}=0.140\ \text{mm}$$

Diameternya 0,280 mm. Panjang kawatnya tidak berpengaruh.`, r`**Step 1.** The electric field along the wire is $E=\rho J=\frac{I\rho}{\pi r^2}$, and the magnetic field at its surface $B=\frac{\mu_0I}{2\pi r}$. So
$$S=\frac{EB}{\mu_0}=\frac{I^2\rho}{2\pi^2r^3}$$
pointing inward. This equals $I^2R$ of the wire divided by its surface area.

**Step 2.** At constant temperature the power entering per area equals that radiated, $\sigma T^4$:
$$r=\left(\frac{I^2\rho}{2\pi^2\sigma T^4}\right)^{1/3}=\left(\frac{4\cdot10^{-7}}{2\pi^2\cdot5.67\times10^{-8}\cdot600^4}\right)^{1/3}=0.140\ \text{mm}$$

The diameter is 0.280 mm. The length of the wire does not matter.`])),

  exam('ol-bola-solenoida', 'orde-dua', 45, ['Osilator dari kawat dan dua bola', 'An oscillator made of a wire and two spheres'],
    [r`Seutas kawat tipis dengan panjang total $D$ dililit menjadi solenoid ramping sepanjang $\ell$, satu lapis dan rapat, dengan $\ell\ll D$. Di masing-masing ujungnya dipasang bola logam berjari-jari $R$, dengan $R\ll\ell$. Mula-mula tidak ada arus, dan kedua bola bermuatan $Q$ dan $-Q$. Lalu sistemnya dibiarkan.

Muatan mengalir lewat kawat dari satu bola ke bola yang lain, melewati titik seimbang, lalu kembali. Kita memodelkannya sebagai rangkaian $LC$. Untuk itu anggap:

Kedua bola begitu berjauhan sehingga masing-masing punya potensial seperti bola yang sendirian. Medan di dalam solenoid seragam. Kapasitansi di antara lilitan-lilitannya diabaikan, walaupun dalam kenyataan nilainya tidak kecil. Hambatan kawat juga diabaikan, kecuali pada bagian (e).

**Data:** $D=100$ m, $\ell=40$ cm, $R=2$ cm, $\varepsilon_0=8.854\times10^{-12}$ F/m, dan $\mu_0=4\pi\times10^{-7}$ H/m.

Soal aslinya meminta frekuensi sudut dalam huruf (bagian a sampai c), lalu taksiran jumlah ayunan sebelum setengah energinya hilang sebagai radiasi. Karena taksiran radiasi hanya sampai orde besarnya, kami menggantinya dengan peredaman oleh hambatan pada bagian (e). Bagian (d) juga tambahan kami.`,
    r`A thin wire of total length $D$ is wound into a slender solenoid of length $\ell$, in one close layer, with $\ell\ll D$. A metal sphere of radius $R$ is attached to each end, with $R\ll\ell$. At first there is no current, and the spheres carry charges $Q$ and $-Q$. Then the system is left alone.

Charge flows through the wire from one sphere to the other, overshoots the balance point, and returns. We model this as an $LC$ circuit. For that, assume:

The spheres are so far apart that each has the potential of a sphere standing alone. The field inside the solenoid is uniform. The capacitance between its turns is ignored, although in reality it is not small. The resistance of the wire is ignored too, except in part (e).

**Data:** $D=100$ m, $\ell=40$ cm, $R=2$ cm, $\varepsilon_0=8.854\times10^{-12}$ F/m and $\mu_0=4\pi\times10^{-7}$ H/m.

The original asks for the angular frequency in letters (parts a to c), and then for an estimate of the number of swings before half the energy is lost as radiation. As the radiation estimate holds only to an order of magnitude, we replace it by damping through resistance in part (e). Part (d) is our addition too.`],
    usapho(2024, 'A1', 'upload/2024-USAPhO-Exam_solutions.pdf'),
    [r`Jari-jari solenoid tidak diberikan karena tidak diperlukan. Tulis induktansinya dengan jumlah lilitan $N$ dan jari-jari $a$, lalu pakai panjang kawat $D=2\pi aN$.`, r`The radius of the solenoid is not given because it is not needed. Write the inductance with the number of turns $N$ and the radius $a$, then use the wire length $D=2\pi aN$.`],
    part([r`Berapa kapasitansi $C$ antara kedua bola? (Kapasitansi berarti $Q$ dibagi beda potensial kedua bola.)`, r`What is the capacitance $C$ between the spheres? (Capacitance means $Q$ divided by the potential difference between the spheres.)`], 'F', 2 * PI * e0 * 0.02, [r`Bola yang sendirian dengan muatan $Q$ punya potensial $\frac Q{4\pi\varepsilon_0R}$, dan yang bermuatan $-Q$ punya $-\frac Q{4\pi\varepsilon_0R}$. Bedanya $\frac Q{2\pi\varepsilon_0R}$, jadi
$$C=2\pi\varepsilon_0R=1.11\ \text{pF}$$`, r`A sphere standing alone with charge $Q$ has the potential $\frac Q{4\pi\varepsilon_0R}$, and that with $-Q$ has $-\frac Q{4\pi\varepsilon_0R}$. The difference is $\frac Q{2\pi\varepsilon_0R}$, so
$$C=2\pi\varepsilon_0R=1.11\ \text{pF}$$`]),
    part([r`Berapa induktansi $L$ solenoidnya?`, r`What is the inductance $L$ of the solenoid?`], 'H', (mu0 * 1e4) / (4 * PI * 0.4), [r`Solenoid dengan $N$ lilitan berjari-jari $a$ punya $L=\frac{\mu_0N^2\pi a^2}\ell$. Panjang kawatnya $D=2\pi aN$, jadi $N^2a^2=\frac{D^2}{4\pi^2}$, dan jari-jarinya hilang:
$$L=\frac{\mu_0D^2}{4\pi\ell}=\frac{10^{-7}\cdot10^4}{0.4}=2.5\ \text{mH}$$`, r`A solenoid of $N$ turns of radius $a$ has $L=\frac{\mu_0N^2\pi a^2}\ell$. The wire length is $D=2\pi aN$, so $N^2a^2=\frac{D^2}{4\pi^2}$, and the radius disappears:
$$L=\frac{\mu_0D^2}{4\pi\ell}=\frac{10^{-7}\cdot10^4}{0.4}=2.5\ \text{mH}$$`]),
    part([r`Berapa frekuensi ayunannya, dalam hertz?`, r`What is the frequency of the oscillation, in hertz?`], 'Hz', 1 / (2 * PI * sqrt(((mu0 * 1e4) / (4 * PI * 0.4)) * 2 * PI * e0 * 0.02)), [r`Frekuensi sudut rangkaian $LC$ adalah $\omega=\frac1{\sqrt{LC}}$. Masukkan kedua hasil di atas dan pakai $\mu_0\varepsilon_0=\frac1{c^2}$:
$$\omega=\frac cD\sqrt{\frac{2\ell}R}=1.90\times10^7\ \text{rad/s}\qquad f=\frac\omega{2\pi}=3.02\ \text{MHz}$$

**Pemeriksaan model.** Panjang gelombang pada frekuensi itu $\frac cf=99$ m, jauh lebih besar daripada alat sepanjang 40 cm. Jadi alat itu boleh diperlakukan sebagai rangkaian.`, r`The angular frequency of an $LC$ circuit is $\omega=\frac1{\sqrt{LC}}$. Insert the two results above and use $\mu_0\varepsilon_0=\frac1{c^2}$:
$$\omega=\frac cD\sqrt{\frac{2\ell}R}=1.90\times10^7\ \text{rad/s}\qquad f=\frac\omega{2\pi}=3.02\ \text{MHz}$$

**Check of the model.** The wavelength at this frequency is $\frac cf=99$ m, far larger than the 40 cm device. So the device may be treated as a circuit.`]),
    part([r`Beda potensial awal kedua bola 2 kV. Berapa arus terbesar di dalam kawat?`, r`The initial potential difference between the spheres is 2 kV. What is the largest current in the wire?`], 'A', 2000 * sqrt((2 * PI * e0 * 0.02) / 2.5e-3), [r`Arusnya paling besar ketika seluruh energi ada di induktor: $\frac12LI^2=\frac12CV^2$. Jadi
$$I=V\sqrt{\frac CL}=\frac{2000}{47.4\ \text{kΩ}}=42.2\ \text{mA}$$`, r`The current is largest when all the energy is in the inductor: $\frac12LI^2=\frac12CV^2$. So
$$I=V\sqrt{\frac CL}=\frac{2000}{47.4\ \text{kΩ}}=42.2\ \text{mA}$$`]),
    part([r`Pada frekuensi ini kawatnya ternyata punya hambatan 40 Ω. Setelah berapa ayunan penuh setengah energinya hilang?`, r`At this frequency the wire turns out to have a resistance of 40 Ω. After how many full swings is half of the energy lost?`], '', (sqrt(2.5e-3 / (2 * PI * e0 * 0.02)) / 40) * log(2) / (2 * PI), [r`Faktor kualitas rangkaian seri adalah $Q=\frac1R\sqrt{\frac LC}=\frac{47\,400}{40}=1185$. Dalam satu ayunan energinya berkurang dengan faktor $e^{-2\pi/Q}$, jadi setelah $n$ ayunan tersisa $e^{-2\pi n/Q}$. Samakan dengan $\frac12$:
$$n=\frac{Q\ln2}{2\pi}=131$$

Radiasi belum dihitung. Soal aslinya menunjukkan bahwa radiasi kecil selama kawatnya cukup panjang, yaitu $D\gg\sqrt{\frac{\ell^3}R}$.`, r`The quality factor of a series circuit is $Q=\frac1R\sqrt{\frac LC}=\frac{47\,400}{40}=1185$. In one swing the energy falls by the factor $e^{-2\pi/Q}$, so after $n$ swings $e^{-2\pi n/Q}$ is left. Set this equal to $\frac12$:
$$n=\frac{Q\ln2}{2\pi}=131$$

Radiation has not been counted. The original problem shows that it is small as long as the wire is long enough, namely $D\gg\sqrt{\frac{\ell^3}R}$.`])),

  exam('ol-mengukur-q', 'bode', 60, ['Mengukur faktor kualitas', 'Measuring a quality factor'],
    [r`Sebuah kapasitor $C$, induktor $L$, dan hambatan kecil $R$ dihubungkan seri. Frekuensi resonansinya $\omega_0=\frac1{\sqrt{LC}}$ dan **faktor kualitasnya** $Q=\frac1R\sqrt{\frac LC}$. Faktor kualitas yang besar berarti peredamannya lemah. Dalam seluruh soal ini $Q\gg1$. Empat orang mengukurnya dengan cara yang berbeda.

**Alice** tidak memakai sumber. Ia memberi kapasitor muatan $q$, lalu menutup rangkaiannya tanpa arus awal. Pada saat berikutnya arusnya nol, muatannya $-q(1-\delta)$.

**Bob** dan **Charles** memasang sumber sinus dengan amplitudo tetap $V_0$ dan mengukur amplitudo tegangan **kapasitor** setelah keadaannya tetap:
$$V_C=\frac{V_0}{\sqrt{\left(1-\frac{\omega^2}{\omega_0^2}\right)^2+\left(\frac\omega{\omega_0Q}\right)^2}}$$

Rangkaian Bob punya $L=10$ mH. Ia membaca 50,0 mV pada frekuensi yang sangat rendah, 4,00 V pada puncaknya, dan 50,0 mV lagi pada tepat 2000 Hz. Karena $Q$ besar, puncaknya boleh dianggap tepat di $\omega_0$.

Charles memakai rangkaian lain. Ia tidak tahu $V_0$ dan hanya mengukur di dekat resonansi:

| Frekuensi | 4900 Hz | 5000 Hz | 5100 Hz |
| $V_C$ | 2,333 V | 5,072 V | 2,537 V |

**Dana** memakai rangkaian Bob, tetapi mengukur tegangan **resistor**.

Soal aslinya meminta $\delta$ dalam huruf, nilai $Q$ dan $\omega_0$ dari data Bob dan data Charles, dan rumus penguatan untuk resistor. Angka-angkanya kami ganti. Bagian (c) adalah tambahan kami.`,
    r`A capacitor $C$, an inductor $L$ and a small resistance $R$ are connected in series. The resonant frequency is $\omega_0=\frac1{\sqrt{LC}}$ and the **quality factor** $Q=\frac1R\sqrt{\frac LC}$. A large quality factor means weak damping. Throughout this problem $Q\gg1$. Four people measure it in different ways.

**Alice** uses no source. She gives the capacitor a charge $q$ and closes the circuit with no initial current. The next time the current is zero, the charge is $-q(1-\delta)$.

**Bob** and **Charles** connect a sine source of fixed amplitude $V_0$ and measure the amplitude of the **capacitor** voltage in the steady state:
$$V_C=\frac{V_0}{\sqrt{\left(1-\frac{\omega^2}{\omega_0^2}\right)^2+\left(\frac\omega{\omega_0Q}\right)^2}}$$

Bob's circuit has $L=10$ mH. He reads 50.0 mV at a very low frequency, 4.00 V at the peak, and 50.0 mV again at exactly 2000 Hz. As $Q$ is large, the peak may be taken to lie exactly at $\omega_0$.

Charles uses another circuit. He does not know $V_0$ and measures only near resonance:

| Frequency | 4900 Hz | 5000 Hz | 5100 Hz |
| $V_C$ | 2.333 V | 5.072 V | 2.537 V |

**Dana** uses Bob's circuit but measures the voltage of the **resistor**.

The original asks for $\delta$ in letters, for $Q$ and $\omega_0$ from Bob's data and from Charles's data, and for the formula of the gain across the resistor. We have changed the numbers. Part (c) is our addition.`],
    usapho(2024, 'B3', 'upload/2024-USAPhO-Exam_solutions.pdf'),
    [r`Untuk data Bob, tulis $x=\frac\omega{\omega_0}$ dan masukkan ketiga bacaannya satu per satu. Untuk data Charles, di dekat resonansi $1-x^2\approx2(1-x)$. Maka $\frac1{V_C^2}$ menjadi fungsi kuadrat dari frekuensi, dan tiga titik menentukan sebuah parabola.`, r`For Bob's data, write $x=\frac\omega{\omega_0}$ and insert the three readings one by one. For Charles's data, near resonance $1-x^2\approx2(1-x)$. Then $\frac1{V_C^2}$ is a quadratic function of frequency, and three points determine a parabola.`],
    part([r`**Bob.** Berapa $Q$?`, r`**Bob.** What is $Q$?`], '', 80, [r`Pada frekuensi sangat rendah $x=0$, dan rumusnya memberi $V_C=V_0$. Jadi $V_0=50.0$ mV.

Pada resonansi $x=1$, dan rumusnya memberi $V_C=QV_0$. Jadi $Q=\frac{4.00}{0.0500}=80$. Nilai frekuensinya bahkan tidak perlu diketahui.`, r`At a very low frequency $x=0$, and the formula gives $V_C=V_0$. So $V_0=50.0$ mV.

At resonance $x=1$, and the formula gives $V_C=QV_0$. So $Q=\frac{4.00}{0.0500}=80$. The value of the frequency is not even needed.`]),
    part([r`**Bob.** Berapa frekuensi resonansinya $f_0=\frac{\omega_0}{2\pi}$, dengan 4 angka?`, r`**Bob.** What is the resonant frequency $f_0=\frac{\omega_0}{2\pi}$, to 4 digits?`], 'Hz', 2000 / sqrt(2 - 1 / 6400), [r`Pada 2000 Hz $V_C=V_0$ lagi, jadi yang di bawah akar harus 1:
$$(1-x^2)^2+\frac{x^2}{Q^2}=1\quad\Rightarrow\quad x^2=2-\frac1{Q^2}$$

Suku $\frac1{Q^2}$ sangat kecil, jadi $x=\sqrt2$ dan $f_0=\frac{2000}{\sqrt2}=1414$ Hz. Pengukuran jauh dari puncak ini teliti, karena di sana kurvanya curam, sedangkan di puncak kurvanya datar.`, r`At 2000 Hz $V_C=V_0$ again, so the expression under the root must be 1:
$$(1-x^2)^2+\frac{x^2}{Q^2}=1\quad\Rightarrow\quad x^2=2-\frac1{Q^2}$$

The term $\frac1{Q^2}$ is tiny, so $x=\sqrt2$ and $f_0=\frac{2000}{\sqrt2}=1414$ Hz. This measurement far from the peak is precise because the curve is steep there, whereas it is flat at the peak.`], 0.002),
    part([r`**Bob.** Berapa hambatan $R$ dalam rangkaiannya?`, r`**Bob.** What is the resistance $R$ in his circuit?`], 'Ω', (2 * PI * (2000 / sqrt(2)) * 0.01) / 80, [r`Dari $Q=\frac1R\sqrt{\frac LC}$ dan $\sqrt{\frac LC}=\omega_0L$:
$$R=\frac{\omega_0L}Q=\frac{2\pi\cdot1414\cdot0.01}{80}=1.11\ \Omega$$`, r`From $Q=\frac1R\sqrt{\frac LC}$ and $\sqrt{\frac LC}=\omega_0L$:
$$R=\frac{\omega_0L}Q=\frac{2\pi\cdot1414\cdot0.01}{80}=1.11\ \Omega$$`]),
    part([r`**Alice** memakai rangkaian Bob. Berapa persen $\delta$ yang ia dapat?`, r`**Alice** uses Bob's circuit. What percentage does she find for $\delta$?`], '%', 100 * (1 - exp(-PI / sqrt(4 * 6400 - 1))), [r`Muatannya berayun dengan amplitudo yang mengecil sebagai $e^{-\alpha t}$, dengan $\alpha=\frac R{2L}=\frac{\omega_0}{2Q}$. Arusnya nol lagi setelah setengah ayunan, $t=\frac\pi{\omega_0}$ (untuk $Q$ besar). Jadi
$$1-\delta=e^{-\pi/2Q}\quad\Rightarrow\quad\delta\approx\frac\pi{2Q}=1.96\%$$

Tanpa penghampiran di langkah terakhir hasilnya 1,94%.`, r`The charge swings with an amplitude that shrinks as $e^{-\alpha t}$, with $\alpha=\frac R{2L}=\frac{\omega_0}{2Q}$. The current is zero again after half a swing, $t=\frac\pi{\omega_0}$ (for large $Q$). So
$$1-\delta=e^{-\pi/2Q}\quad\Rightarrow\quad\delta\approx\frac\pi{2Q}=1.96\%$$

Without the approximation in the last step it is 1.94%.`]),
    part([r`**Charles.** Berapa frekuensi resonansi rangkaiannya, dengan 4 angka?`, r`**Charles.** What is the resonant frequency of his circuit, to 4 digits?`], 'Hz', parabola[0], [r`**Langkah 1.** Di dekat resonansi $1-x^2=(1-x)(1+x)\approx2(1-x)$, dan di suku kedua $x\approx1$. Maka
$$\frac1{V_C^2}\approx\frac1{V_0^2}\left[\frac{4(f-f_0)^2}{f_0^2}+\frac1{Q^2}\right]$$
Ini parabola terhadap $f$ dengan titik terendah di $f_0$: $\frac1{V_C^2}=A(f-f_0)^2+B$.

**Langkah 2.** Hitung $y=\frac1{V_C^2}$: 0,18373; 0,03887; dan 0,15537 (dalam V⁻²). Tulis $u=f-5000$ Hz. Dari titik $u=\pm100$ Hz dan $u=0$:
$$A=\frac{0.18373+0.15537-2\cdot0.03887}{2\cdot100^2}=1.307\times10^{-5}\qquad\text{lereng}=\frac{0.15537-0.18373}{200}=-1.418\times10^{-4}$$

**Langkah 3.** Titik terendahnya di $u=\frac{1.418\times10^{-4}}{2A}=5.4$ Hz. Jadi $f_0=5005$ Hz. Tanpa hampiran pada langkah 1 hasilnya 5007 Hz.`, r`**Step 1.** Near resonance $1-x^2=(1-x)(1+x)\approx2(1-x)$, and $x\approx1$ in the second term. Then
$$\frac1{V_C^2}\approx\frac1{V_0^2}\left[\frac{4(f-f_0)^2}{f_0^2}+\frac1{Q^2}\right]$$
This is a parabola in $f$ with its lowest point at $f_0$: $\frac1{V_C^2}=A(f-f_0)^2+B$.

**Step 2.** Compute $y=\frac1{V_C^2}$: 0.18373, 0.03887 and 0.15537 (in V⁻²). Write $u=f-5000$ Hz. From the points $u=\pm100$ Hz and $u=0$:
$$A=\frac{0.18373+0.15537-2\cdot0.03887}{2\cdot100^2}=1.307\times10^{-5}\qquad\text{slope}=\frac{0.15537-0.18373}{200}=-1.418\times10^{-4}$$

**Step 3.** The lowest point is at $u=\frac{1.418\times10^{-4}}{2A}=5.4$ Hz. So $f_0=5005$ Hz. Without the approximation of step 1 it is 5007 Hz.`], 0.0006),
    part([r`**Charles.** Berapa $Q$ rangkaiannya?`, r`**Charles.** What is the $Q$ of his circuit?`], '', parabola[1], [r`Nilai terendah parabolanya $B=0.03887-A\cdot5.43^2=0.03849$ V⁻². Dari rumus di bagian sebelumnya $A=\frac4{V_0^2f_0^2}$ dan $B=\frac1{V_0^2Q^2}$. Bagi keduanya, supaya $V_0$ yang tidak diketahui hilang:
$$\frac AB=\frac{4Q^2}{f_0^2}\quad\Rightarrow\quad Q=\frac{f_0}2\sqrt{\frac AB}=\frac{5005}2\sqrt{\frac{1.307\times10^{-5}}{0.03849}}=46.1$$`, r`The lowest value of the parabola is $B=0.03887-A\cdot5.43^2=0.03849$ V⁻². From the formula of the previous part $A=\frac4{V_0^2f_0^2}$ and $B=\frac1{V_0^2Q^2}$. Divide the two so that the unknown $V_0$ disappears:
$$\frac AB=\frac{4Q^2}{f_0^2}\quad\Rightarrow\quad Q=\frac{f_0}2\sqrt{\frac AB}=\frac{5005}2\sqrt{\frac{1.307\times10^{-5}}{0.03849}}=46.1$$`], 0.02),
    part([r`**Dana.** Berapa lebar pita $-3$ dB tegangan resistor, dalam hertz?`, r`**Dana.** What is the $-3$ dB bandwidth of the resistor voltage, in hertz?`], 'Hz', 2000 / sqrt(2) / 80, [r`Tegangan resistor adalah $V_0\frac R{|Z|}$ dengan $Z=R+j\omega L+\frac1{j\omega C}$. Bagi dengan $R$:
$$\frac{V_R}{V_0}=\frac1{\sqrt{1+Q^2\left(x-\frac1x\right)^2}}$$

Nilainya $\frac1{\sqrt2}$ kalau $Q\left(x-\frac1x\right)=\pm1$. Kedua penyelesaiannya berjarak tepat $\frac1Q$, jadi lebar pitanya $\frac{f_0}Q=\frac{1414}{80}=17.7$ Hz.`, r`The resistor voltage is $V_0\frac R{|Z|}$ with $Z=R+j\omega L+\frac1{j\omega C}$. Divide by $R$:
$$\frac{V_R}{V_0}=\frac1{\sqrt{1+Q^2\left(x-\frac1x\right)^2}}$$

It equals $\frac1{\sqrt2}$ when $Q\left(x-\frac1x\right)=\pm1$. The two solutions are exactly $\frac1Q$ apart, so the bandwidth is $\frac{f_0}Q=\frac{1414}{80}=17.7$ Hz.`]),
    part([r`**Dana.** Berapa bagian dari nilai puncak yang tersisa pada frekuensi 1% di atas $f_0$?`, r`**Dana.** What fraction of the peak value is left at a frequency 1% above $f_0$?`], '', 1 / sqrt(1 + 6400 * (1.01 - 1 / 1.01) ** 2), [r`$x-\frac1x=1.01-\frac1{1.01}=0.0199$, jadi
$$\frac1{\sqrt{1+(80\cdot0.0199)^2}}=\frac1{\sqrt{1+1.592^2}}=0.532$$

Untuk $Q$ yang besar, tegangan resistor kecil di mana-mana kecuali di pita sempit di sekitar $f_0$. Jadi rangkaian ini adalah filter band-pass.`, r`$x-\frac1x=1.01-\frac1{1.01}=0.0199$, so
$$\frac1{\sqrt{1+(80\cdot0.0199)^2}}=\frac1{\sqrt{1+1.592^2}}=0.532$$

For large $Q$ the resistor voltage is small everywhere except in a narrow band around $f_0$. So the circuit is a band-pass filter.`])),

  exam('ol-jaringan', 'daya-kompleks', 50, ['Kabel listrik, petani, dan pabrik', 'A power line, a farmer and a factory'],
    [r`Sebuah kabel udara mengirim listrik dari pembangkit ke kota. Tegangannya sinus dengan frekuensi 50 Hz. Tegangan di sisi kota dijaga tetap 275 kV (nilai efektif), dan kota itu memakai daya rata-rata 300 MW.

Kabelnya terbuat dari aluminium dengan hambatan jenis $2.8\times10^{-8}$ Ω·m, berdiameter 3 cm, dan sepanjang 200 km. Kita hanya memperhitungkan satu penghantar. Penghantar baliknya jauh dan tidak dihitung. Kapasitansi dan induktansi antara kabel dan tanah juga diabaikan.

**Bagian pertama.** Mula-mula beban kota bersifat seperti resistor murni.

**Pabrik.** Kemudian sebuah pabrik menyalakan motor-motor besar. Pengaruhnya sama dengan induktor $L=0.6$ H yang dipasang **paralel** dengan resistor kota. Daya rata-rata yang dipakai tetap 300 MW, karena induktor tidak memakai daya rata-rata.

**Petani.** Seorang petani ingin mengambil energi dari kabel itu tanpa menyentuhnya. Ia membuat loop kawat persegi panjang dengan $N$ lilitan yang berdiri tegak tepat di bawah kabel, dan bidangnya memuat arah kabel. Sisi mendatarnya sepanjang $b=50$ m sejajar kabel. Kabel lurus dan mendatar pada ketinggian $h=30$ m. Sisi bawah loop terletak di tanah, dan sisi atasnya pada ketinggian 4 m, jadi jaraknya dari kabel 26 m.

Soal aslinya memakai angka jaringan Amerika dan juga menanyakan apakah rugi kabel naik, turun, atau tetap setelah motornya menyala. Bagian (f) adalah tambahan kami.`,
    r`An overhead cable carries electricity from a power station to a town. The voltage is a sine of frequency 50 Hz. At the town it is kept at a fixed 275 kV (effective value), and the town uses an average power of 300 MW.

The cable is made of aluminium with resistivity $2.8\times10^{-8}$ Ω·m, has a diameter of 3 cm, and is 200 km long. We consider only one conductor. The return conductor is far away and is not counted. Capacitance and inductance between the cable and the ground are ignored as well.

**First part.** At first the load of the town behaves like a pure resistor.

**The factory.** Then a factory switches on large motors. Their effect is that of an inductor $L=0.6$ H connected **in parallel** with the resistor of the town. The average power used remains 300 MW, because an inductor uses no average power.

**The farmer.** A farmer wants to take energy from the cable without touching it. They build a rectangular wire loop of $N$ turns that stands upright directly below the cable, its plane containing the direction of the cable. Its horizontal sides, of length $b=50$ m, are parallel to the cable. The cable is straight and horizontal at a height $h=30$ m. The lower side of the loop lies on the ground and the upper side at a height of 4 m, hence 26 m from the cable.

The original uses the figures of an American line and also asks whether the loss in the cable rises, falls or stays the same once the motors run. Part (f) is our addition.`],
    usapho(2011, 'B1', '2019/upload/USAPhO-2011-Solutions.pdf'),
    [r`Arus di resistor sefase dengan tegangan, dan arus di induktor terlambat 90°. Dua arus yang berbeda fase 90° dijumlahkan seperti sisi segitiga siku-siku. Untuk petani, pakai medan magnet kawat lurus dan jumlahkan fluksnya dari jarak 26 m sampai 30 m.`, r`The current in the resistor is in phase with the voltage, and that in the inductor lags by 90°. Two currents 90° apart in phase add like the sides of a right triangle. For the farmer, use the magnetic field of a straight wire and add up the flux from a distance of 26 m to 30 m.`],
    part([r`Berapa arus efektif di kabel ketika bebannya resistor murni?`, r`What is the effective current in the cable when the load is a pure resistor?`], 'A', 3e8 / 275e3, [r`Untuk resistor, daya rata-ratanya $P=V_{rms}I_{rms}$. Jadi $I_{rms}=\frac{300\times10^6}{275\times10^3}=1091$ A.`, r`For a resistor the average power is $P=V_{rms}I_{rms}$. So $I_{rms}=\frac{300\times10^6}{275\times10^3}=1091$ A.`]),
    part([r`Berapa daya yang hilang sebagai panas di dalam kabel saat itu?`, r`How much power is then lost as heat in the cable?`], 'W', (3e8 / 275e3) ** 2 * ((2.8e-8 * 2e5) / (PI * 0.015 ** 2)), [r`Hambatan kabelnya $R=\frac{\rho\ell}A=\frac{2.8\times10^{-8}\cdot2\times10^5}{\pi\cdot0.015^2}=7.92$ Ω. Rugi dayanya
$$P=I_{rms}^2R=1091^2\cdot7.92=9.43\ \text{MW}$$
Ini 3,1% dari daya yang dikirim.`, r`The resistance of the cable is $R=\frac{\rho\ell}A=\frac{2.8\times10^{-8}\cdot2\times10^5}{\pi\cdot0.015^2}=7.92$ Ω. The loss is
$$P=I_{rms}^2R=1091^2\cdot7.92=9.43\ \text{MW}$$
This is 3.1% of the power delivered.`]),
    part([r`Berapa rugi daya di kabel setelah pabriknya menyala?`, r`What is the loss in the cable once the factory is running?`], 'W', ((3e8 / 275e3) ** 2 + (275e3 / (60 * PI)) ** 2) * ((2.8e-8 * 2e5) / (PI * 0.015 ** 2)), [r`Reaktansi induktornya $\omega L=2\pi\cdot50\cdot0.6=188.5$ Ω, jadi arus efektifnya $I_L=\frac{275\,000}{188.5}=1459$ A. Arus ini terlambat 90° dari arus resistor, jadi
$$I^2=1091^2+1459^2=1822^2$$

Rugi dayanya $1822^2\cdot7.92=26.3$ MW, hampir 3 kali semula. Jadi ruginya **naik**, padahal daya yang berguna tetap 300 MW. Arus induktor hanya memindahkan energi bolak-balik, tetapi kabelnya tetap menjadi panas karenanya.`, r`The reactance of the inductor is $\omega L=2\pi\cdot50\cdot0.6=188.5$ Ω, so its effective current is $I_L=\frac{275\,000}{188.5}=1459$ A. This current lags that of the resistor by 90°, so
$$I^2=1091^2+1459^2=1822^2$$

The loss is $1822^2\cdot7.92=26.3$ MW, almost 3 times as much as before. So the loss **rises**, although the useful power is still 300 MW. The inductor current only moves energy back and forth, but it heats the cable all the same.`]),
    part([r`Kapasitor sebesar apa yang harus dipasang paralel dengan beban supaya rugi kabelnya kembali seperti semula?`, r`What capacitor must be connected in parallel with the load so that the loss in the cable returns to its first value?`], 'F', 1 / ((100 * PI) ** 2 * 0.6), [r`Arus kapasitor mendahului tegangan 90°, jadi berlawanan dengan arus induktor. Keduanya saling menghapus kalau sama besar: $\omega CV=\frac V{\omega L}$. Jadi
$$C=\frac1{\omega^2L}=\frac1{(314.2)^2\cdot0.6}=16.9\ \text{µF}$$

Kapasitor itu harus dipasang di sisi **beban**. Kalau dipasang di pembangkit, arus bolak-baliknya tetap harus melewati kabel.`, r`The capacitor current leads the voltage by 90°, so it is opposite to the inductor current. The two cancel if they are equal: $\omega CV=\frac V{\omega L}$. So
$$C=\frac1{\omega^2L}=\frac1{(314.2)^2\cdot0.6}=16.9\ \text{µF}$$

The capacitor must sit at the **load**. At the power station it would not help, as the current going back and forth would still have to pass through the cable.`]),
    part([r`Petani ingin tegangan 230 V (efektif) dari loopnya, dengan arus kabel seperti pada bagian (a). Berapa lilitan $N$ yang ia perlukan?`, r`The farmer wants 230 V (effective) from the loop, with the cable current of part (a). How many turns $N$ do they need?`], '', 230 / (4e-7 * PI * 50 * 50 * log(30 / 26) * (3e8 / 275e3)), [r`**Langkah 1.** Medan pada jarak $r$ dari kabel lurus $B=\frac{\mu_0I}{2\pi r}$, dan arahnya tegak lurus bidang loop. Itu sebabnya loop yang berdiri tegak di bawah kabel memberi hasil terbaik.

**Langkah 2.** Fluks lewat satu lilitan: $\Phi=\int_{26}^{30}\frac{\mu_0I}{2\pi r}\,b\,dr=\frac{\mu_0Ib}{2\pi}\ln\frac{30}{26}$.

**Langkah 3.** Untuk sinus, tegangan efektifnya $N\omega\Phi_{rms}$. Dengan $\omega=2\pi f$:
$$V=N\mu_0fbI_{rms}\ln\frac{30}{26}=N\cdot4\pi\times10^{-7}\cdot50\cdot50\cdot1091\cdot0.1431=0.490\,N\ \text{V}$$

Jadi $N=\frac{230}{0.490}=469$ lilitan, yang memerlukan sekitar 51 km kawat. Energi yang diambil berasal dari pembangkit, jadi ini pencurian listrik.`, r`**Step 1.** The field at a distance $r$ from a straight cable is $B=\frac{\mu_0I}{2\pi r}$, and it is perpendicular to the plane of the loop. That is why an upright loop below the cable works best.

**Step 2.** The flux through one turn is $\Phi=\int_{26}^{30}\frac{\mu_0I}{2\pi r}\,b\,dr=\frac{\mu_0Ib}{2\pi}\ln\frac{30}{26}$.

**Step 3.** For a sine the effective voltage is $N\omega\Phi_{rms}$. With $\omega=2\pi f$:
$$V=N\mu_0fbI_{rms}\ln\frac{30}{26}=N\cdot4\pi\times10^{-7}\cdot50\cdot50\cdot1091\cdot0.1431=0.490\,N\ \text{V}$$

So $N=\frac{230}{0.490}=469$ turns, which takes about 51 km of wire. The energy taken comes from the power station, so this is theft of electricity.`]),
    part([r`Kembali ke beban resistor murni. Berapa rugi kabelnya kalau tegangannya dinaikkan menjadi 500 kV untuk daya yang sama?`, r`Back to the pure resistor. What is the loss in the cable if the voltage is raised to 500 kV for the same power?`], 'W', 600 ** 2 * ((2.8e-8 * 2e5) / (PI * 0.015 ** 2)), [r`Arusnya turun menjadi $\frac{300\times10^6}{500\times10^3}=600$ A, jadi ruginya $600^2\cdot7.92=2.85$ MW. Ruginya sebanding dengan $\frac1{V^2}$. Itulah sebabnya listrik dikirim dengan tegangan yang sangat tinggi.`, r`The current falls to $\frac{300\times10^6}{500\times10^3}=600$ A, so the loss is $600^2\cdot7.92=2.85$ MW. The loss is proportional to $\frac1{V^2}$. That is why electricity is sent at very high voltage.`])),

  exam('ol-filter-empat', 'fasor', 45, ['Filter dari empat komponen', 'A filter from four components'],
    [r`Di meja tersedia dua resistor 10 kΩ, dua kapasitor 10 nF, dan dua induktor 160 mH tanpa inti besi yang hambatannya boleh diabaikan. Kamu diminta merangkai **empat** di antaranya menjadi filter dengan sifat berikut.

Perbandingan amplitudo $\frac{U_{out}}{U_{in}}$ mendekati 1 pada frekuensi yang sangat rendah dan yang sangat tinggi, dan mencapai nilai terkecil di sebuah frekuensi $f_0$ di antaranya. Tepat di $f_0$ keluaran dan masukannya sefase.

Sumbernya tidak punya hambatan dalam, dan bebannya punya impedansi tak berhingga, jadi tidak menarik arus.

Salah satu jawabannya ditunjukkan di gambar. Lengan serinya, dari masukan ke keluaran, terdiri dari satu resistor $R$ **paralel** dengan satu kapasitor $C$. Lengan ke ground terdiri dari satu resistor $R$ **seri** dengan satu kapasitor $C$.

Soal aslinya meminta sebanyak mungkin susunan yang memenuhi syarat, dan untuk setiap susunan $f_0$ serta $\frac{U_{out}}{U_{in}}$ di sana. Itulah bagian (a), (b), dan (e). Bagian (c) dan (d) adalah tambahan kami.`,
    r`On the bench there are two 10 kΩ resistors, two 10 nF capacitors, and two 160 mH inductors without iron cores, whose resistance can be neglected. You are asked to combine **four** of these into a filter with the following properties.

The amplitude ratio $\frac{U_{out}}{U_{in}}$ approaches 1 at very low and at very high frequencies, and reaches its smallest value at some frequency $f_0$ in between. Exactly at $f_0$ output and input are in phase.

The source has no internal resistance, and the load has infinite impedance, so it draws no current.

One of the answers is shown in the drawing. Its series arm, from input to output, is one resistor $R$ **in parallel** with one capacitor $C$. Its arm to ground is one resistor $R$ **in series** with one capacitor $C$.

The original asks for as many arrangements as possible that meet the conditions, and for each of them $f_0$ and $\frac{U_{out}}{U_{in}}$ there. These are parts (a), (b) and (e). Parts (c) and (d) are our additions.`],
    { ...src('IPhO 1984, no. 3', 'https://martin.hi.is/raunvis/ipho_problems/ipho_1984_T3-S.pdf'), netlist: 'V1 in 0 1\nR1 in out 10k\nC1 in out 10n\nR2 out m 10k\nC2 m 0 10n', omega: 1e4,
      els: [el('AC', [0, 0.8], [0, 4.4], 'V_1', '1 V'), ...w([0, 0.8], [1.6, 0.8]), ...w([1.6, 0], [1.6, 1.6]), el('R', [1.6, 0], [4.2, 0], 'R_1', '10 kΩ'), el('C', [1.6, 1.6], [4.2, 1.6], 'C_1', '10 nF'), ...w([4.2, 0], [4.2, 1.6]), ...w([4.2, 0.8], [6.6, 0.8]), el('R', [5.4, 0.8], [5.4, 2.6], 'R_2', '10 kΩ'), el('C', [5.4, 2.6], [5.4, 4.4], 'C_2', '10 nF'), ...w([0, 4.4], [6.6, 4.4]), { k: 'term', at: [6.6, 0.8], t: 'out' }, { k: 'term', at: [6.6, 4.4] }, ...dots([1.6, 0.8], [4.2, 0.8], [5.4, 0.8], [5.4, 4.4])] },
    [r`Rangkaiannya pembagi tegangan dari dua impedansi. Tulis $x=\omega RC$ dan $u=x-\frac1x$. Setelah dirapikan, fungsi alihnya hanya bergantung pada $u$.`, r`The circuit is a voltage divider of two impedances. Write $x=\omega RC$ and $u=x-\frac1x$. After tidying up, the transfer function depends only on $u$.`],
    part([r`Pada frekuensi $f_0$ berapa keluarannya paling kecil?`, r`At what frequency $f_0$ is the output smallest?`], 'Hz', 1e4 / (2 * PI), [r`**Langkah 1.** Tulis $x=\omega RC$. Impedansi lengan serinya $Z_1=\frac R{1+jx}$, dan lengan ke ground $Z_2=R+\frac1{j\omega C}=R\,\frac{1+jx}{jx}$.

**Langkah 2.** Pembagi tegangan memberi
$$H=\frac{Z_2}{Z_1+Z_2}=\frac{(1+jx)^2}{(1+jx)^2+jx}$$

**Langkah 3.** $(1+jx)^2=1-x^2+2jx$. Bagi pembilang dan penyebut dengan $jx$, dan pakai $\frac{1-x^2}{jx}=j\left(x-\frac1x\right)=ju$:
$$H=\frac{2+ju}{3+ju}\qquad|H|^2=\frac{4+u^2}{9+u^2}=1-\frac5{9+u^2}$$

**Langkah 4.** $|H|$ paling kecil kalau $u=0$, yaitu $x=1$. Jadi $f_0=\frac1{2\pi RC}=1.59$ kHz.`, r`**Step 1.** Write $x=\omega RC$. The series arm has the impedance $Z_1=\frac R{1+jx}$, and the arm to ground $Z_2=R+\frac1{j\omega C}=R\,\frac{1+jx}{jx}$.

**Step 2.** The voltage divider gives
$$H=\frac{Z_2}{Z_1+Z_2}=\frac{(1+jx)^2}{(1+jx)^2+jx}$$

**Step 3.** $(1+jx)^2=1-x^2+2jx$. Divide numerator and denominator by $jx$, and use $\frac{1-x^2}{jx}=j\left(x-\frac1x\right)=ju$:
$$H=\frac{2+ju}{3+ju}\qquad|H|^2=\frac{4+u^2}{9+u^2}=1-\frac5{9+u^2}$$

**Step 4.** $|H|$ is smallest for $u=0$, that is $x=1$. So $f_0=\frac1{2\pi RC}=1.59$ kHz.`]),
    part([r`Berapa $\frac{U_{out}}{U_{in}}$ pada $f_0$?`, r`What is $\frac{U_{out}}{U_{in}}$ at $f_0$?`], '', 2 / 3, [r`Untuk $u=0$ hasilnya $H=\frac23$. Bilangan ini real dan positif, jadi keluarannya memang sefase dengan masukan. Untuk frekuensi yang sangat rendah atau sangat tinggi, $|u|$ menjadi sangat besar dan $H\to1$, seperti yang diminta.`, r`For $u=0$ we get $H=\frac23$. This number is real and positive, so the output is indeed in phase with the input. At very low or very high frequencies $|u|$ becomes very large and $H\to1$, as required.`]),
    part([r`Di frekuensi lain keluaran dan masukannya tidak sefase. Berapa derajat beda fase terbesarnya?`, r`At other frequencies output and input are not in phase. What is the largest phase difference, in degrees?`], '°', (atan(sqrt(6) / 2) - atan(sqrt(6) / 3)) / deg, [r`Sudut $H$ adalah $\varphi=\arctan\frac u2-\arctan\frac u3$. Turunannya terhadap $u$ nol kalau
$$\frac2{4+u^2}=\frac3{9+u^2}\quad\Rightarrow\quad18+2u^2=12+3u^2\quad\Rightarrow\quad u^2=6$$

Jadi $\varphi=\arctan\frac{\sqrt6}2-\arctan\frac{\sqrt6}3=50.77°-39.23°=11.5°$.`, r`The angle of $H$ is $\varphi=\arctan\frac u2-\arctan\frac u3$. Its derivative with respect to $u$ is zero when
$$\frac2{4+u^2}=\frac3{9+u^2}\quad\Rightarrow\quad18+2u^2=12+3u^2\quad\Rightarrow\quad u^2=6$$

So $\varphi=\arctan\frac{\sqrt6}2-\arctan\frac{\sqrt6}3=50.77°-39.23°=11.5°$.`]),
    part([r`Pada frekuensi berapa, di atas $f_0$, beda fase terbesar itu terjadi?`, r`At what frequency above $f_0$ does this largest phase difference occur?`], 'Hz', ((sqrt(6) + sqrt(10)) / 2) * (1e4 / (2 * PI)), [r`Dari $u=x-\frac1x=\sqrt6$ diperoleh $x^2-\sqrt6\,x-1=0$, dengan akar positif $x=\frac{\sqrt6+\sqrt{10}}2=2.806$. Jadi $f=2.806f_0=4.47$ kHz.

Di bawah $f_0$ ada titik yang sepadan pada $\frac{f_0}{2.806}$, dengan beda fase yang berlawanan tanda.`, r`From $u=x-\frac1x=\sqrt6$ follows $x^2-\sqrt6\,x-1=0$, with the positive root $x=\frac{\sqrt6+\sqrt{10}}2=2.806$. So $f=2.806f_0=4.47$ kHz.

Below $f_0$ there is a matching point at $\frac{f_0}{2.806}$, with a phase difference of the opposite sign.`]),
    part([r`Susunan lain: kedua kapasitor diganti dengan kedua induktor 160 mH, di tempat yang sama. Berapa $f_0$ sekarang?`, r`Another arrangement: both capacitors are replaced by the two 160 mH inductors, in the same places. What is $f_0$ now?`], 'Hz', 1e4 / (2 * PI * 0.16), [r`Tulis $y=\frac{\omega L}R$. Lengan serinya $\frac{jyR}{1+jy}$ dan lengan ke ground $R(1+jy)$. Maka
$$H=\frac{(1+jy)^2}{(1+jy)^2+jy}$$
yang bentuknya sama persis dengan sebelumnya, dengan $y$ menggantikan $x$. Jadi nilai terkecilnya juga $\frac23$, pada $y=1$:
$$f_0=\frac R{2\pi L}=9.95\ \text{kHz}$$

Susunan ini dan susunan aslinya adalah dua jawaban soal IPhO. Jawaban lainnya diperoleh dengan menukar tempat kedua lengan dan mencampur $L$ dengan $C$, lalu memeriksa syaratnya satu per satu.`, r`Write $y=\frac{\omega L}R$. The series arm is $\frac{jyR}{1+jy}$ and the arm to ground $R(1+jy)$. Then
$$H=\frac{(1+jy)^2}{(1+jy)^2+jy}$$
which has exactly the same form as before, with $y$ in place of $x$. So the smallest value is again $\frac23$, at $y=1$:
$$f_0=\frac R{2\pi L}=9.95\ \text{kHz}$$

This arrangement and the first one are two answers to the IPhO problem. Others are found by exchanging the arms and mixing $L$ with $C$, and checking the conditions one by one.`])),
];
